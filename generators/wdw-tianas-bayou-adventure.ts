/**
 * Tiana's Bayou Adventure, Magic Kingdom, Walt Disney World: procedural, CC0-1.0.
 * bun generators/wdw-tianas-bayou-adventure.ts [low|detail]
 * Writes models/wdw-tianas-bayou-adventure.glb and .detail.glb, with dlr-tianas-bayou-kit.ts.
 *
 * The log flume of 1992, rebuilt from Splash Mountain and opened again on 28 June 2024: a mountain grown over with vines, the
 * drop beside a mill with its wheel, the pond, the Tiana's Foods water tower under its tiara, the rock round the Critter
 * Co-Op shop, which is one with it, and the buildings behind. This is the ride of today: the old tree stump on the summit is gone, and the
 * rock's orange is that of the photographs of March 2025, not the old red.
 *
 * Frame: x east, y north, z up, metres about the catalog's anchor, bearing 0.
 *
 * MEASURED
 * - USGS 3DEP lidar (public domain), FL_Peninsular_FDEM_Orange_2018, before the rebuilding: the rock every 0.5 m (RELIEF), the mill
 *   with its wing, the roofs. The photographs show the same rock under the new planting. The stump is cut off.
 * - Six photographs with a joint camera fit (one to five pixels at 1024 wide, but for two roof corners and one end of the
 *   drop, 17 to 43): the summit of today (21.0 +- 0.6 m over the walk; built 20.3), the lip of the drop and
 *   the water tower: its place to about 1.5 m, its eaves to 0.6 m. 9.8 m down from the tiara's tip ends on the lidar's ground.
 * - OpenStreetMap (ODbL): outlines and the flume. USGS NAIP aerial (public domain), from before the tower: the open flume loop, the pond, the roofs.
 * PUBLISHED: drop 52.5 ft (16 m) at 45 degrees, opening day (Wikipedia); tower 32 ft (9.8 m): https://www.wdwmagic.com/attractions/tianas-bayou-adventure/news/28may2024-how-disney-brought-tianas-water-tower-to-life-at-magic-kingdom.htm
 *
 * ESTIMATED
 * - The crown: a metre of planting over the rock of 2018, and the brow over the tunnel closed, both from the photos.
 * - The level of the open flume loop (lidar, to 0.5 m). The height of the pond (lidar, over water).
 * - The mill's timber front: seen today only through trees; its timbers from 2016, their green paint from March 2025 and from its twin at Disneyland.
 * - The queue house by the railway, in no photo and half under trees: three plain gables. The show building: plain, neutral colour.
 * LETTERING, which goes beyond "Famous signs" in STYLE.md: A CELEBRATION OF FAMILY AND FRIENDS OF NEW ORLEANS on the banner and TIANA'S FOODS on the tower; the low model has TIANA'S only.
 * METAL AND GLASS: none. The tiara is painted white; the tower's roof, the lamps and the weathervanes are dark and matt. The few small windows are drawn as dark openings.
 * LEFT OUT: the made cypresses and their moss, reeds, irises and water lilies (planting), logs and riders, frogs, barrels, fences, lamp posts.
 *   Also the last run-out east of the stone bridge, a channel in the ground, the bridge itself, and the ride's signs on the paths, whose places no source gives.
 * TERRAIN: y = 0 is NAVD88 24.4 m: the lowest ground at the footprint, on which the map stands it, is the empty basin beside the show building (24.7 m), so the
 * walls run down 5 m under the yard and nearly 8 m under the walk in front. The map's terrain does not know the terrace and the pond in front, which stand up to 3 m
 * over it, so the pond is drawn here as a basin, water and all: it is the ride's own trough and no water of the map's.
 * NIGHT: the mountain is floodlit in violet and blue, the tower in amber; a map washes them in their own colours.
 *
 * Photographs:
 * - Tiana's Bayou Adventure, Frontierland, Magic Kingdom Park, Ken Lund, 2025-03-25, CC BY-SA 2.0: https://www.flickr.com/photos/kenlund/54410779611/ (measured: mountain, mill, wheel, tower by daylight)
 * - Tiana's Bayou Adventure, Frontierland, Magic Kingdom Park, Ken Lund, 2025-03-25, CC BY-SA 2.0: https://www.flickr.com/photos/kenlund/54410778851/ (measured: mill, banner, drop, crown, terrace by daylight)
 * - Tiana's Bayou Adventure, Frontierland, Magic Kingdom Park, Ken Lund, 2025-03-25, CC BY-SA 2.0: https://www.flickr.com/photos/kenlund/54410960629/ (front from the run-out)
 * - Tiana's Bayou Adventure (Magic Kingdom) 1, Jeremy Thompson, 2024-11-21, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Tiana%27s_Bayou_Adventure_(Magic_Kingdom)_1.jpg (measured: front in line with the drop, dusk)
 * - Tiana's Bayou Adventure The Magic Kingdom 54164522834, Jeremy Thompson, 2024-11-21, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Tiana%27s_Bayou_Adventure_The_Magic_Kingdom_54164522834.jpg (measured: from Big Thunder Mountain, dusk: north side, tower)
 * - The Magic Kingdom, Jeremy Thompson, 2024-11-21, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54164491348/ (measured: front and tower, dusk)
 * - The Magic Kingdom, Jeremy Thompson, 2024-11-21, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54163334692/ (the tower's back; the tiara stands on the side of the sign)
 * - Splash Mountain, simon17964, 2016-02-13, CC BY 2.0: https://www.flickr.com/photos/simon17964/24627454679/ (Splash Mountain, 2016: measured, the mill and the drop only)
 * - Splash Mountain Magic Kingdom Walt Disney World, Michael Gray, 2007-05-24, CC BY-SA 2.0: https://www.flickr.com/photos/kathika/2452693714/ (Splash Mountain, 2007: the shape of the mill only)
 */
import { finish } from './palette'
import { Part, writeGlb, type V3 } from './mesh'
import { heights, noise, type Relief } from './dlr-big-thunder-rock'
import type { Pt } from './lettering'
import { bar, block, boulder, channel, drop, face, mill, mouth, read, rock, tower, type Place } from './dlr-tianas-bayou-kit'

const fine = (process.argv[2] ?? 'low') === 'detail'

/** In the code, places are metres east and north of -81.5850, 28.4193, and heights are above NAVD88 32.0 m, the walk in front; the output moves to the anchor, and up so that y = 0 is NAVD88 24.4 m, the floor of the empty basin beside the show building. */
const ANCHOR: Pt = [-20, -8], LIFT = 7.6
const Z = (h: number) => h + LIFT

// ---------------------------------------------------------------------------------------------- materials
const stone = new Part(), grey = new Part(), vine = new Part(), wood = new Part(), white = new Part(), pond = new Part()
const grass = fine ? new Part() : vine, bloom = fine ? new Part() : vine, shingle = fine ? new Part() : grey, rust = fine ? new Part() : stone, teal = fine ? new Part() : wood, purple = fine ? new Part() : wood

// ---------------------------------------------------------------------------------------------- the rock
/** The top of the rock every 0.5 m, from the lidar, without trees, the old tree stump, and what is modelled on its own. */
const RELIEF: Relief = { x0: -45.75, y0: -42.75, step: 0.5, nx: 176, ny: 126, base: 0.0, q: 0.1, b64: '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' }
/** The drop, from its lip to where it goes under the pond. */
const LIP: V3 = [-2.8, -17.4, Z(13)], FOOT: V3 = [9, -16.8, Z(1.8)], HALF = 1.0
const ux = 0.999, uy = 0.05
const beside = (t: number, right: number, h: number): V3 => [LIP[0] + ux * t - uy * right, LIP[1] + uy * t + ux * right, Z(h)]
const TOP = heights(RELIEF, -LIFT)
{
  const cut = mouth(LIP, FOOT, HALF, 4.2, 3.4, 5, fine ? 0 : 0.5)
  rock(RELIEF, TOP, {
    h: fine ? 0.5 : 0.8, faces: fine ? 15000 : 2700, out: fine ? 0.6 : 0.8, lip: 0.9, fold: fine ? 0.6 : 0.45, bore: cut,
    weight: ([x, y, z]) => (x > -12 && y < 2 && z > Z(3) ? (fine ? 6 : 5) : x < -26 ? 0.4 : 1),
  }, (c, n, under) => {
    const [x, y, z] = c, q = noise(x * 0.9 + 3, y * 0.9 + z * 0.6), t = x - LIP[0]
    if (t > -5.2 && t < 0.4 && cut(x + n[0] * 0.3, y + n[1] * 0.3, z + n[2] * 0.3) < 0 && z > Z(12.6)) return wood
    // The crown is all vines; below it every ledge is grass, with vines hanging over its edge and the folded rock under them.
    const broad = noise(x * 0.28 + 1, y * 0.28 + 5)
    if (z > Z(15.4) && x > -20 && n[2] > -0.3) return broad > 0.7 ? grass : vine
    if (n[2] > 0.5) return broad < 0.3 || (z > Z(13.6) && x > -20) ? vine : grass
    if (n[2] < -0.35) return stone
    return under < 0.9 + 1.3 * (q - 0.3) || (z > Z(13.6) && x > -20 && q > 0.42) ? vine : stone
  }, fine ? 34 : 50)
}
// Weathered grey rock: round the mouth of the tunnel, under the crown, and at the foot of the drop.
const PILE: [number, number, number, number][] = [
  [0.3, -2.7, 13.6, 1.0], [0.3, 2.7, 13.6, 1.0], [0.1, -2.6, 15.1, 0.9], [0.1, 2.6, 15.1, 0.9], [0.6, -4.4, 13.8, 1.1], [0.8, 4.4, 13.2, 1.0], [-0.4, -4.8, 15.6, 1.0], [0, 1, 16.7, 0.8], [0, -1, 16.7, 0.8],
  [17.4, 2.4, 2.4, 1.2], [18.2, 4, 2.3, 1.1], [16.8, 3.6, 3.4, 1.0],
  ...(fine ? ([[0.8, -3.5, 12.9, 0.7], [0.9, 3.5, 12.6, 0.7], [0.1, -3.6, 14.9, 0.7], [0.2, 3.6, 14.7, 0.7], [16.6, 1.5, 2.3, 0.8], [19, 2.9, 2.1, 0.8], [17.2, 1.3, 2, 0.7], [19.2, 4.7, 2.1, 0.8], [16.7, 2.4, 3.8, 0.7]] as [number, number, number, number][]) : []),
]
// Those about the mouth are seated on the face of the rock, wherever it stands at their height.
PILE.forEach(([t, r, h, s], i) => { let k = t; if (h > 10) { k = 2.2; while (k > -1.5) { const [x, y] = beside(k, r, h); if (read(RELIEF, TOP, x, y) > Z(h)) break; k -= 0.1 } k += 0.35 } boulder(grey, beside(k, r, h), [s * 1.1, s * 1.05, s * 0.75], i + 1, fine && s > 0.85) })
if (fine) for (const [i, [x, y, s]] of ([[2.6, -13.6, 0.6], [4.6, -12.4, 0.6], [6.4, -13.8, 0.55], [1.4, -20.6, 0.6], [11, -11.4, 0.7], [16, -10.8, 0.7], [19.4, -8, 0.8], [18.8, -24, 0.7]] as [number, number, number][]).entries()) boulder(i % 3 === 2 ? vine : bloom, [x, y, read(RELIEF, TOP, x, y) + 0.2], [s, s * 0.9, s * 0.75], i + 40, false)
drop(LIP, FOOT, HALF, { water: white, side: rust }, fine)

// The pond at its foot is a basin held up over the ground around it, and the flume's open loop runs round the mountain above.
block(stone, pond, [[14, -20.8], [24, -21.8], [31, -20.8], [36, -21.2], [38, -17], [38, -9.6], [32, -10.6], [28, -11.1], [22.5, -8.2], [20.2, -10.4], [17.5, -11.8], [13, -12.6], [10, -14.6], [8, -15.4], [8, -18.6], [13, -19.4]], 0, Z(2))
channel([[-26.9, -24.5], [-29.8, -24.3], [-32.4, -22.9], [-33.6, -20.5], [-33.8, -17.6], [-32.1, -14.2], [-22.6, -4.8], [-19.3, -3], [-16.6, -2.4], [0.2, 0.1], [3.1, -0.1], [5, -0.9], [6.6, -2.6], [7.3, -5.5], [6.7, -9.5]], Z(9.5), 0.8, { water: pond, kerb: rust })

// ------------------------------------------------------------------------------------- the mill at the pond
mill({ front: [14.0, -23.4, Z(1.8)], look: [1, 0.07], half: 3.6, depth: 14, ridge: [[0, Z(7.7)], [2, Z(7.6)], [4, Z(8)], [6, Z(8.9)], [8, Z(9.7)], [10, Z(10.5)], [12, Z(11.5)], [14, Z(12.2)]], eaves: [[0, Z(4.2)], [4, Z(5)], [8, Z(6.6)], [14, Z(9)]], banner: [Z(4.05), 5, 0.82] },
  { wall: wood, roof: shingle, frame: teal, vine, bloom: grass, sign: purple, letters: white, dark: wood, edge: teal }, fine)
{
  // Its side wing: a steep roof with the ridge running south.
  const x = 3.3, y0 = -30, y1 = -24, R = Z(9.95), out: V3 = [0, -1, 0]
  for (const [e, h, w] of [[0.6, Z(7.9), 1.0], [6.9, Z(6.4), 6.4]]) {
    const s = Math.sign(e - x), q: V3[] = [[x, y0 - 0.4, R], [e, y0 - 0.4, h], [e, y1, h], [x, y1, R]]
    face(shingle, q, [s * (R - h), 0, Math.abs(e - x)]); face(wood, q.map(([a, b, c]): V3 => [a, b, c - 0.18]), [-s, 0, -1])
    face(teal, [q[0], q[1], [q[1][0], q[1][1], h - 0.3], [q[0][0], q[0][1], R - 0.3]], out)
    face(wood, [[w, y0, 0], [w, y1, 0], [w, y1, h + 0.2], [w, y0, h + 0.2]], [s, 0, 0])
  }
  face(wood, [[1, y0, 0], [6.4, y0, 0], [6.4, y0, Z(6.6)], [x, y0, R - 0.15], [1, y0, Z(8.1)]], out)
  // The overshot wheel and the flume that feeds it, on rough posts.
  const c: V3 = [11.6, -28.7, Z(3.5)], r = 1.4, n = fine ? 16 : 10, P = (i: number, k: number, y: number): V3 => [c[0] + k * Math.cos((i / n) * 2 * Math.PI), c[1] + y, c[2] + k * Math.sin((i / n) * 2 * Math.PI)]
  for (let i = 0; i < n; i++) {
    const m = P(i + 0.5, 1, 0), o: V3 = [m[0] - c[0], 0, m[2] - c[2]], a = 0.72, w = 0.45
    face(rust, [P(i, r * 0.82, -w), P(i + 1, r * 0.82, -w), P(i + 1, r * 0.82, w), P(i, r * 0.82, w)], o)
    for (const s of [-1, 1]) { face(rust, [P(i, r * a, s * w), P(i + 1, r * a, s * w), P(i + 1, r, s * w), P(i, r, s * w)], [0, s, 0]); face(rust, [P(i, r * a, s * w), P(i + 1, r * a, s * w), P(i + 1, r, s * w), P(i, r, s * w)], [0, -s, 0]) }
    if (fine) { face(rust, [P(i, r * 0.8, -w), P(i, r * 0.8, w), P(i, r, w), P(i, r, -w)], [1, 0, 0]); face(rust, [P(i, r * 0.8, -w), P(i, r * 0.8, w), P(i, r, w), P(i, r, -w)], [-1, 0, 0]) }
  }
  for (let i = 0; i < (fine ? 4 : 2); i++) { const k = fine ? i * 2 : i * 2.5; for (const y of fine ? [-0.36, 0.36] : [-0.36]) bar(wood, P(k, r * 0.8, y), P(k + n / 2, r * 0.8, y), 0.13, 0.13, false) }
  bar(wood, [c[0], c[1] - 0.8, c[2]], [c[0], -26.9, c[2]], 0.3)
  const F: [V3, V3][] = [[[3, -31.4, Z(6.6)], [7.4, -30.6, Z(6)]], [[6.8, -30.8, Z(5.75)], [11.2, -28.9, Z(5.2)]]]
  for (const [a, b] of F) { bar(wood, a, b, 0.7, 0.36); for (const t of [0.15, 0.85]) { const p = [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t); bar(wood, [p[0], p[1], 0], [p[0], p[1], p[2] - 0.15], 0.28, 0.28, false) } }
  // Low rubble at the hub.
  if (fine) boulder(grey, [10.6, -29.6, Z(2.3)], [0.6, 0.6, 0.7], 3, false)
}

// ------------------------------------------------------------------------------------------- Tiana's Foods
tower([17.5, -8.9], Z(3.9), 116, { wood, roof: wood, panel: white, letters: white, bars: wood, tiara: white }, fine, true)

// ------------------------------------------------------------------------- the queue house by the railway
{
  const YARD = 0, hall = (a: Pt, b: Pt, half: number, eave: number, ridge: number) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], at: Place = (u, v, w) => [a[0] + d[0] * w - d[1] * u, a[1] + d[1] * w + d[0] * u, v]
    const n = (u: number, w: number): V3 => { const p = at(u, 0, w), o = at(0, 0, 0); return [p[0] - o[0], p[1] - o[1], 0] }, S = half - 0.5
    for (const s of [-1, 1]) {
      const q = [at(0, ridge, -0.5), at(s * half, eave, -0.5), at(s * half, eave, l + 0.5), at(0, ridge, l + 0.5)], o = n(s, 0)
      face(shingle, q, [o[0], o[1], half / (ridge - eave)]); face(wood, q.map(([x, y, z]): V3 => [x, y, z - 0.16]), [-o[0], -o[1], -1]); face(wood, [q[1], q[2], [q[2][0], q[2][1], eave - 0.16], [q[1][0], q[1][1], eave - 0.16]], o)
      face(wood, [at(s * S, YARD, 0), at(s * S, YARD, l), at(s * S, eave, l), at(s * S, eave, 0)], o)
    }
    for (const [w, k] of [[0, -1], [l, 1]]) face(wood, [at(-S, YARD, w), at(S, YARD, w), at(S, eave, w), at(0, ridge - 0.1, w), at(-S, eave, w)], n(0, k))
  }
  hall([-34, 8.8], [-15.6, 8.8], 5.2, Z(3), Z(5.4)); hall([-22.5, 9.5], [-22.5, 22.4], 4.8, Z(3), Z(5.9)); hall([-37.5, -4.8], [-28.6, 6.6], 4.2, Z(2.8), Z(5))
}

// ------------------------------------------------------------------------------- the show building behind
{
  const YARD = 0
  block(grey, grey, [[-88.9, -7], [-58.2, -7.6], [-57.5, -16.9], [-50.2, -16.4], [-51.4, -38], [-86.8, -40.4]], YARD, Z(11.5))
  block(grey, grey, [[-91.3, 26.7], [-88.9, -7], [-62.2, -7.2], [-63, 4.9], [-69.2, 4.5], [-70.7, 28]], YARD, Z(6.9)); block(grey, grey, [[-89.7, 4.6], [-88.9, -7], [-62.2, -7.2], [-63, 4.9]], Z(6.9), Z(11.5))
  block(grey, grey, [[-50.2, -16.4], [-44.6, -16], [-43.9, -24.3], [-50.7, -24.8]], YARD, Z(7.5))
}

// ------------------------------------------------------------------------------------------------ writing
const parts = [stone, grey, vine, wood, white, pond, ...(fine ? [purple, grass, bloom, shingle, rust, teal] : [])]
for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 2] += ANCHOR[1] }
/** The face over the pond is floodlit after dark, and the tower. */
const lit = (p: V3, n: V3) => { const x = p[0] + ANCHOR[0], y = p[1] + ANCHOR[1]; if (x < -14 || y > 2 || p[2] < Z(2)) return 0; return Math.max(0, 0.15 + 0.5 * (n[0] * 0.9 - n[1] * 0.2)) * Math.min(1, (x + 14) / 9) }
const drum = (p: V3) => (Math.hypot(p[0] + ANCHOR[0] - 17.5, p[1] + ANCHOR[1] + 8.9) < 1.5 && p[2] > Z(9.5) ? 0.6 : 0)
const id = 'wdw-tianas-bayou-adventure', glb = writeGlb(id, [
  { part: stone, material: { ...finish('bayou-rock', 0xbd6f47), floodlight: lit } },
  { part: grey, material: { ...finish('boulder', 0xb1aa9d), floodlight: lit } },
  { part: vine, material: { ...finish('vines', 0x67854d), floodlight: lit } },
  { part: wood, material: { ...finish('bayou-wood', 0x6e5140), floodlight: drum } },
  { part: white, material: { ...finish('cascade', 0xeeece4), floodlight: drum } },
  { part: pond, material: finish('pond', 0x7f9189, 0.5) },
  ...(fine ? [
    { part: purple, material: finish('banner-purple', 0x62488a) },
    { part: grass, material: { ...finish('ledge-grass', 0x99a552), floodlight: lit } },
    { part: bloom, material: { ...finish('blossom', 0xc993a6), floodlight: lit } },
    { part: shingle, material: finish('shingle', 0xa1938a) },
    { part: rust, material: finish('flume-orange', 0xb5673c) },
    { part: teal, material: finish('bayou-teal', 0x5d8f7c) },
  ] : []),
])
const file = `models/${id}${fine ? '.detail' : ''}.glb`
await Bun.write(new URL(`../${file}`, import.meta.url), glb)
console.log(file, parts.reduce((s, p) => s + p.triangles, 0), 'triangles', glb.length, 'bytes', parts.map((p) => p.triangles).join(' '))
