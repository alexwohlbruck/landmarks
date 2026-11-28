/**
 * Vancouver City Hall, 453 West 12th Avenue, Vancouver (1936; Townley &
 * Matheson) — procedural, CC0-1.0.
 * bun generators/van-city-hall.ts
 *
 * The art deco city hall on the hill above False Creek: a three-storey
 * base, stepped wings rising in two tiers on each side, and the flat-topped
 * tower with its cross-shaped plan (a central slab running north–south
 * through a wider, lower block, so each corner steps back twice), a narrow
 * top stage over shoulders, four red neon clock faces, and tall vertical
 * window strips between stone piers. The grand stair and the George
 * Vancouver statue are on the north side; they and the lawn are the map's.
 *
 * Frame: x east, y north, z up, metres; bearing 1.5 (the outline's long
 * walls). Origin at the area centroid of the OSM outline, z = 0 the lowest
 * map ground under the footprint (Mapterhorn: 3.1 m against ~4.7 m over
 * most of it), so every height below carries a plinth G = 1.6 m.
 *
 * Evidence
 *  - OSM: way/121175909 (building=government, "Vancouver City Hall") with
 *    parts way/318747149 and way/318747152 (outer wings), way/318747150 and
 *    way/318747151 (inner wings), way/318747153 (the tower, with its central
 *    north and south projections), way/318747154 (the tower's centre) and
 *    way/318747155 (the roof box). The parts' plan is used; their height
 *    tags (20–60 m) are too tall against the lidar and photos.
 *  - Heights: City of Vancouver building footprints 2009 (City 2009 lidar;
 *    Contains information licensed under the Open Government Licence –
 *    Vancouver), building 111605: base 15.8, outer wings 21.6/22.1, inner
 *    wings 28.1, tower 46.8, roof box 49.4 m above its ground. MEASURED.
 *    The tower's shoulders 2.7 m under the top, the entrance blocks (21.7
 *    and 25.1) and the clocks' size and height ESTIMATED from photos 1–2,
 *    scaled on the tower's 15.6 m width.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "Vancouver City Hall (5594972510).jpg", popejon2, CC BY 2.0: the
 *       north front, the stair, the wings' tiers, the clock.
 *    2. "Vancouver City Hall (August 2011).jpg", sillygwailo, CC BY 2.0: the
 *       tower from the north, its shoulders, the window strips.
 *    3. "Vancouver City Hall.jpg", Jason Vanderhill, CC BY 2.0: a corner,
 *       showing the tower's stepped re-entrant corners and the wings.
 *    4. "Vancouver City Hall.JPG", Iota 9, CC BY-SA 3.0: from the south-east,
 *       the side face's strips and its lower clock.
 *    5. "Vancouver City Hall (52740849).jpg", Thomas Quine, CC BY 2.0:
 *       at night, the red neon clocks and the floodlit top.
 *  Elevation 0.
 *
 * Doubts: the south front (12th Avenue) is seen in no photo and repeats the
 * north's tiers with a lower entrance block; the entrance blocks' depth is
 * read from OSM's outline, their heights from photo 1 only; the art deco
 * friezes are left out, the cornices drawn as plain bands.
 *
 * Night: windows are `window`, the clocks `neon-clock` (red), the tower's
 * top floodlit (`_FLOODLIGHT`).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { prism } from './berlin-chancellery'
import { faceOf, fpanel, type Face, type XY, ccw } from './berlin-kit'
import { PALETTE, finish } from './palette'

const G = 1.6
const stone = new Part(), trim = new Part(), win = new Part(), roof = new Part(), neon = new Part(), door = new Part()

const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A block with a trim cornice band at its top and a roof. */
function block(r: XY[], z1: number, z0 = 0, lip = 0.6) {
  prism(stone, null, r, z0, z1 - lip)
  prism(trim, roof, r, z1 - lip, z1)
}
/** Faces of a counter-clockwise ring (outward on the right). */
const faces = (r: XY[]): Face[] => { const c = ccw(r); return c.map((a, i) => faceOf(a, c[(i + 1) % c.length])) }
const flen = (f: Face) => Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
/** Evenly spaced window panels across a face, one per bay, over each z band. */
function bays(f: Face, bay: number, w: number, bands: [number, number][], margin = 0.8) {
  const L = flen(f) - 2 * margin
  if (L < w + 0.4) return
  const n = Math.max(1, Math.round(L / bay)), step = L / n
  for (let k = 0; k < n; k++) {
    const s = margin + step * (k + 0.5)
    for (const [z0, z1] of bands) fpanel(win, f, s - w / 2, s + w / 2, z0, z1, 0.05)
  }
}
/** Face of a rect by side: n, s, e, w. */
function side(r: XY[], which: 'n' | 's' | 'e' | 'w'): Face {
  const [x0, y0] = r[0], [x1, y1] = r[2]
  if (which === 'n') return faceOf([x1, y1], [x0, y1])
  if (which === 's') return faceOf([x0, y0], [x1, y0])
  if (which === 'e') return faceOf([x1, y0], [x1, y1])
  return faceOf([x0, y1], [x0, y0])
}

// ---- The base: the OSM outline, three storeys -------------------------------------------------
const OUTLINE: XY[] = [[-30.5, -14.8], [-15.5, -15.2], [-15.5, -12.4], [-8.6, -12.5], [-7.9, -18.6], [-3.6, -18.8], [-2.1, -17.3], [2.5, -17.4], [3.2, -18.9], [7.4, -18.9], [7.5, -12.1], [14.8, -12.0], [14.9, -15.0], [30.2, -14.9], [30.1, -11.8], [34.5, -11.6], [34.6, -8.6], [38.3, -8.6], [38.3, 7.2], [34.7, 7.3], [34.6, 11.7], [30.8, 11.8], [30.6, 15.1], [14.9, 15.1], [14.8, 11.4], [7.8, 11.5], [7.6, 18.2], [3.2, 18.4], [-2.2, 18.4], [-4.6, 18.3], [-8.3, 18.2], [-8.5, 11.7], [-15.5, 11.7], [-15.6, 15.2], [-30.3, 15.2], [-30.3, 11.8], [-34.8, 11.7], [-34.8, 7.2], [-38.4, 7.1], [-38.4, 2.8], [-38.4, 0.3], [-38.5, -2.6], [-38.4, -7.2], [-34.9, -7.3], [-34.8, -11.7], [-30.5, -11.7]]
const BASE = 15.8 + G
block(OUTLINE, BASE, 0, 0.7)
for (const f of faces(OUTLINE)) {
  const L = flen(f)
  // Skip the short returns and the faces the entrance blocks stand on.
  const my = (f.a[1] + f.b[1]) / 2, mx = (f.a[0] + f.b[0]) / 2
  if (L < 3.5 || (Math.abs(mx - 0.2) < 8.6 && Math.abs(my) > 11)) continue
  bays(f, 3.3, 1.5, [[G + 0.9, G + 4.2], [G + 5.4, G + 13.8]], 0.7)
}

// ---- The wings, two tiers each side (symmetric about the tower's axis, x = 0.2) ----------------
const XC = 0.2
for (const e of [-1, 1]) {
  const xs = (a: number, b: number): [number, number] => (e > 0 ? [XC + a, XC + b] : [XC - b, XC - a])
  const [ox0, ox1] = xs(7.8, 30.6), [ix0, ix1] = xs(7.8, 15.8), [px0, px1] = xs(15.8, 30.6)
  // Outer tier: one storey above the base.
  const OW = 22.0 + G, outer = rect(ox0, ox1, -7.0, 7.7)
  block(outer, OW, BASE - 0.7)
  for (const s of ['n', 's'] as const) {
    const f = side(rect(px0, px1, -7.0, 7.7), s)
    bays(f, 2.5, 1.2, [[BASE + 0.4, OW - 1.3]], 0.6)
  }
  bays(side(outer, e > 0 ? 'e' : 'w'), 2.5, 1.2, [[BASE + 0.4, OW - 1.3]], 0.8)
  // Inner tier: tall window strips, two storeys a panel.
  const IW = 28.1 + G, inner = rect(ix0, ix1, -5.9, 7.0)
  block(inner, IW, OW - 0.6)
  for (const s of ['n', 's'] as const) bays(side(inner, s), 2.0, 1.15, [[BASE + 0.4, BASE + 5.4], [BASE + 6.1, IW - 1.4]], 0.6)
}

// ---- The tower: a cross in plan, a narrow top stage on shoulders --------------------------------
const SH = 44.1 + G, TOP = 46.8 + G, BOX = 48.4 + G   // the box lowered from the lidar 49.4, which catches the flagpole base: photo 2 shows it low
const wide = rect(XC - 7.8, XC + 7.8, -6.8, 7.7), slab = rect(XC - 5.8, XC + 5.8, -9.2, 9.8)
block(wide, SH, BASE - 0.7, 0.8)
block(slab, TOP, BASE - 0.7, 0.8)
block(rect(XC - 2.2, XC + 2.4, -5.6, 1.6), BOX, TOP - 0.2, 0.4)
// Four central window strips on the slab's north and south faces, two storeys a panel.
const z0T = 25.6 + G, z1T = 41.2 + G
const tierBands: [number, number][] = []
for (let z = z0T; z + 0.5 < z1T; z += 7.8) tierBands.push([z, Math.min(z + 7.2, z1T)])
for (const s of ['n', 's'] as const) {
  const f = side(slab, s)
  for (const c of [-3.3, -1.1, 1.1, 3.3]) for (const [a, b] of tierBands) fpanel(win, f, 5.8 + c - 0.65, 5.8 + c + 0.65, a, b, 0.05)
  // The single windows in the stepped-back corner bays.
  const fw = side(wide, s), L = flen(fw)
  for (const sc of [1.0, L - 1.0]) for (const [a, b] of tierBands) fpanel(win, fw, sc - 0.45, sc + 0.45, a + 0.5, b - 0.5, 0.05)
}
// The side faces: five strips over the inner wings' roofs.
for (const s of ['e', 'w'] as const) {
  const f = side(wide, s), L = flen(f)
  for (let k = 0; k < 5; k++) {
    const sc = L * (k + 0.5) / 5
    for (const [a, b] of tierBands) if (b > 28.1 + G + 0.4) fpanel(win, f, sc - 0.6, sc + 0.6, Math.max(a, 28.1 + G + 0.4), b, 0.05)
  }
}

// ---- The clocks: twelve red ticks and two hands on each face ------------------------------------
function clock(f: Face, sc: number, zc: number, R: number) {
  const P = (u: number, v: number, d = 0.12) => [...fpanelPt(f, sc + u, zc + v, d)] as V3
  // A pale dial disc behind the ticks.
  const N = 16
  for (let i = 0; i < N; i++) {
    const a0 = (2 * Math.PI * i) / N, a1 = (2 * Math.PI * (i + 1)) / N
    trim.tri(P(0, 0, 0.08), P(R * Math.cos(a0), R * Math.sin(a0), 0.08), P(R * Math.cos(a1), R * Math.sin(a1), 0.08))
  }
  const bar = (a: number, r0: number, r1: number, w: number) => {
    const c = Math.cos(a), s = Math.sin(a), nx = -s * w / 2, ny = c * w / 2
    neon.quad(P(r0 * c - nx, r0 * s - ny), P(r1 * c - nx, r1 * s - ny), P(r1 * c + nx, r1 * s + ny), P(r0 * c + nx, r0 * s + ny))
  }
  for (let h = 0; h < 12; h++) bar((Math.PI * h) / 6, R * 0.68, R * 0.95, h % 3 === 0 ? 0.36 : 0.24)
  bar((Math.PI * 150) / 180, -0.2, R * 0.55, 0.3)    // hour hand at ten
  bar((Math.PI * 30) / 180, -0.2, R * 0.82, 0.24)    // minute hand at ten past
}
const fpanelPt = (f: Face, s: number, z: number, d: number): V3 => {
  const L = flen(f), ux = (f.b[0] - f.a[0]) / L, uy = (f.b[1] - f.a[1]) / L
  return [f.a[0] + ux * s + uy * d, f.a[1] + uy * s - ux * d, z]
}
for (const s of ['n', 's'] as const) clock(side(slab, s), 5.8, 43.7 + G, 1.8)
for (const s of ['e', 'w'] as const) { const f = side(wide, s); clock(f, flen(f) / 2, 42.2 + G, 1.7) }

// ---- The entrance blocks ------------------------------------------------------------------------
// North: a low pavilion across the tower's foot and the taller portal over the doors (photo 1).
const NP = rect(XC - 8.1, XC + 8.1, 7.7, 18.3), NPORT = rect(XC - 5.8, XC + 5.8, 9.8, 18.6)
block(NP, 21.7 + G, BASE - 0.7)
block(NPORT, 25.1 + G, BASE - 0.7, 0.8)
{
  const f = side(NPORT, 'n')
  for (const c of [-3.3, -1.1, 1.1, 3.3]) fpanel(win, f, 5.8 + c - 0.6, 5.8 + c + 0.6, G + 4.6, 21.0 + G, 0.05)
  fpanel(door, f, 5.8 - 3.0, 5.8 + 3.0, G, G + 3.6, 0.05)
  for (const s of ['e', 'w'] as const) {
    const fs = side(NP, s)
    fpanel(win, fs, 2.0, flen(fs) - 2.0, BASE + 0.5, 21.7 + G - 1.4, 0.05)
  }
}
// South (12th Avenue): the base's projection carries a portal of three tall windows.
const SPORT = rect(XC - 5.0, XC + 5.0, -19.1, -12.0)
block(SPORT, 19.5 + G, BASE - 0.7)
{
  const f = side(SPORT, 's')
  for (const c of [-2.4, 0, 2.4]) fpanel(win, f, 5.0 + c - 0.75, 5.0 + c + 0.75, G + 4.4, 17.6 + G, 0.05)
  fpanel(door, f, 5.0 - 3.0, 5.0 + 3.0, G, G + 3.6, 0.05)
}

const floodTop = (p: V3, n: V3) => (p[2] > 44.6 + G && n[2] < 0.9 ? 0.9 : 0)   // the top band only (photo 5)
const parts = [
  { part: stone, material: { ...finish('city-hall-stone', 0xe2dfd6), floodlight: floodTop } },
  { part: trim, material: { ...PALETTE.trim, floodlight: floodTop } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: neon, material: finish('neon-clock', 0xd8433a) },
  { part: door, material: PALETTE.entrance },
]
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
const glb = writeGlb('Vancouver City Hall', parts, { license: 'CC0-1.0', bearing: 1.5, elevation: 0 })
await Bun.write(new URL('../models/van-city-hall.glb', import.meta.url), glb)
console.log(`van-city-hall.glb: ${tris} triangles, ${glb.length} bytes`)
