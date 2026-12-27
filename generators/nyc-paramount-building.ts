/**
 * The Paramount Building (1501 Broadway, west side of Times Square between 43rd
 * and 44th Streets; 1926-27, Rapp & Rapp; NYC landmark 1988), as it was in May
 * 2026. Procedural, CC0-1.0, no textures.
 *   bun generators/nyc-paramount-building.ts   (writes the low and the detail GLB)
 *
 * What makes it itself:
 * 1. the wedding cake: a 61 m slab stepping back in eight stages to a narrow
 *    clock tower, with stumpy tapering finials on every parapet;
 * 2. four clocks: limestone dials east and west, open bronze rings north and
 *    south, all with twelve lit discs that carry a star each;
 * 3. the glass globe on its green copper drum;
 * 4. the carved arch on Broadway with the bulb-lit "Paramount" over it, and the
 *    Hard Rock Cafe's marquee under it;
 * 5. the setbacks floodlit gold at night.
 *
 * Signs (STYLE.md letters only famous signs; the exception asked for in the
 * sign sweep of December 2026 is a building's own and long-standing signs):
 * - "Paramount": the real script, dark channel letters full of bulbs, traced
 *   from quin (square-on, March 2025) as centre-lines of even weight;
 * - "Hard Rock" in red neon on both headers and the medallion, traced from
 *   hr23; the marquee's screens carry adverts and are blank;
 * - the guitar blade on the 43rd Street corner, with its Hard Rock roundel;
 * - the blade over it and the two on the 44th Street corner: rented screens, blank;
 * - the office entrance's marquee on 43rd Street: "1501" and the script.
 * Left out: shop signs, the three banners on 43rd Street (adverts), BUILDING
 * and 1501 BROADWAY in small letters round the arch.
 *
 * Map frame: x = model east (Broadway), y = model north (44th Street), z up,
 * metres, bearing 29. Anchor: the centroid of OSM way/266149373 (-73.9867022,
 * 40.7572223). Broadway is the x = 30.2 face, 43rd Street y = -30.4. z = 0 is
 * the pavement of Broadway, NAVD88 15.9 m. Replaces the outline, its 14 parts and
 * OSM's plain roof for the marquee (way/1117866997).
 *
 * Measured
 * - Plan and setbacks: OSM's ring and the lidar (USGS NY_NewYorkCity, flown
 *   2014), as approved: 61.5, 68.5, 79, 86, 93, 104, 108, 115.5 and 126.5 m.
 * - From p26 through a camera fitted to those corners (old values in brackets):
 *   the base's cornice 19.3 m (22); window bays, two windows each, 5.4 m apart
 *   (4.2); the arch 6.2 m wide, springing at 11.55 and centred at y -18.2 (5.6,
 *   15.2, -18.5); the script's middle 16.6 m up (19.2) and 7.8 m long; the
 *   marquee 2.95-7.9 m high and 15.6 m long; the 43rd Street blades 20.4-30 and
 *   5.2-15.4 m, standing out diagonally from the corner (the old guitar lay
 *   across it, and its cabinet hung on 43rd Street at 24-38 m).
 * - From scu, scaled by the lidar's stages: the dial's centre 115.2 m (118.6),
 *   7.7 m to its dotted ring; the ring clocks 6.8 m across.
 * Published (Wikipedia, citing the landmark report): roof 391 ft, top 455 ft,
 * dials about 25 ft, globe 19 ft, over 1,000 floodlights.
 * Estimated: the marquee's depth, both corner blades' thickness, the 44th
 * Street blades' lower ends, storeys 3.3 m high, the figure in the ring clocks.
 *
 * Night (td01, td03, April 2018): the wall just above each parapet is washed
 * gold and fades within two storeys; the slab below is only tinted by the
 * square. The clocks' discs, the script's bulbs and the marquee's are lamps
 * (`neon-lantern`), the globe glows as a window does. The hourly red flash is
 * not drawn.
 * Bare metal: none. The globe's frame and the drum are weathered copper, the
 * marquee painted bronze.
 *
 * Photos (Wikimedia Commons; all EVIDENCE):
 * - p26 "1501 Broadway (55284019580).jpg", Ajay Suresh, CC BY 4.0, May 2026.
 * - quin "Paramount Building Ornate Archway and Marquee Sign - 1501 Broadway,
 *   NYC.jpg", Anthony Quintano, CC BY 4.0, March 2025.
 * - scu "Paramount Building via One Times Square.jpg", Scu ba, CC0, 2024.
 * - hr23 "Hard Rock-2023.jpg", Alberto-g-rovi, CC BY 3.0.
 * - clock "Clock on the Paramount Building (4672393664).jpg", Tony Hisgett, CC
 *   BY 2.0; bmk "1501 Broadway rear top.jpg", Beyond My Ken, CC BY-SA 4.0: the
 *   ring clocks, the buttresses, the rear dial.
 * - n13 "NASA Artemis II Crew Visits Times Square Skywalk
 *   (NHQ202604300013).jpg", NASA/Bill Ingalls, public domain, April 2026.
 * - a26 "One Astor Plaza (55283615616).jpg", Ajay Suresh, CC BY 4.0, May 2026.
 * - td01, td03 "43rd St Bway 7th Av td 01/03 - Paramount Building.jpg",
 *   Tdorante10, CC BY-SA 4.0, April 2018 (night).
 * Also used for the approved form: "1501 Broadway, NYC.jpg", "1501 Broadway.jpg".
 *
 * Doubts: the west face and the light court follow OSM and lidar only. The
 * arch's carving is reduced to mouldings and bosses.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, materialLimit } from './palette'
import { Pen, strokes } from './lettering'
import { arc, outlines, type Pt } from './outline-letters'
import { PARAMOUNT_SCRIPT, SCRIPT_U } from './paramount-script'
import { type XY, quadN, inside } from './nyc-570-lexington'
import { bead, box, face, on, wall as line, type Wall } from './nyc-two-times-square-signs'

const BASE = 19.3 // top of the limestone base's cornice
const BROADWAY = 30.2, SOUTH = -30.4, NORTH = 30.45
const BEVEL = 0.45

// ------------------------------------------------------------ plan
type Box = [number, number, number, number, number]
// The outline (OSM, model frame) less the 31 m strip on 44th Street.
const westBlock: XY[] = [
  [-32.43, -20.18], [-29.25, -20.17], [-29.25, 2.18], [-28.03, 7.85], [-28.25, 13.6], [-27.63, 18.58],
  [-32.44, 18.57], [-32.44, NORTH], [-23, NORTH], [-23, 21.5], [1, 21.5], [1, NORTH], [BROADWAY, NORTH],
  [BROADWAY, SOUTH], [-32.44, SOUTH],
]
// The tower block, below its first setback: the whole Broadway half
// except the light court behind the tower (x < 14.4 between the wings).
const slab: XY[] = [[1, NORTH], [1, 13.3], [13, 13.3], [13, -15.05], [8.76, -15.05], [8.76, SOUTH], [BROADWAY, SOUTH], [BROADWAY, NORTH]]
const TX0 = 13, TX1 = 21.5 // the tower's west and east faces (lidar)
const boxes: Box[] = [
  [-23, 21.5, 1, NORTH, 31],
  [1, -28.6, 28.6, 28.6, 68.5],
  [1, -26.6, 26.6, 26.6, 79],
  [1, -24.6, 24.6, 24.6, 86],
  [8, 3.5, 13, 9.5, 89], // a lift bulkhead on the light court
  [3, 13.3, 22.3, 21.3, 93], [9, -21.3, 22.3, -13.3, 93], [TX0, -13.3, 22.3, 13.3, 93],
  [TX0, -16.5, 22, 16.5, 104],
  [TX0, -15, 22, 15, 108],
  [TX0, -12.5, TX1, 12.5, 115.5],
  [TX0, -7.5, TX1, 7.5, 113.5], // the clock stage, continued in limestone above
]
// The 61.5 m outer ring is the slab itself; the setback boxes above are
// clipped to its plan (the light court and the south wing's west edge).
const slabRects: [number, number, number, number][] = [[1, 13.3, BROADWAY, NORTH], [13, -15.05, BROADWAY, 13.3], [8.76, SOUTH, BROADWAY, -15.05]]
const clipToSlab = (b: Box): Box[] => slabRects.flatMap(([x0, y0, x1, y1]) => {
  const c: Box = [Math.max(b[0], x0), Math.max(b[1], y0), Math.min(b[2], x1), Math.min(b[3], y1), b[4]]
  return c[2] - c[0] > 0.01 && c[3] - c[1] > 0.01 ? [c] : []
})
const polys: [number, XY[]][] = [[44, westBlock], [61.5, slab]]
/** The height field's height at a point. */
const heightAt = (x: number, y: number) => Math.max(0,
  ...boxes.flatMap((b) => (b[4] === 89 ? [b] : clipToSlab(b))).map((b) => (x > b[0] && x < b[2] && y > b[1] && y < b[3] ? b[4] : 0)),
  ...polys.map(([z, r]) => (inside([x, y], r) ? z : 0)))

// The bays, centre lines measured on p26 through the fitted camera. Each holds
// two windows, and one wide opening in the base; the arch takes four windows.
const BAYS_Y = [-26.8, -10.2, -4.6, 0.85, 6.3, 11.65, 16.9, 22.2, 27.4], ARCH_Y = -18.2
const PAIRS_Y = [-26.8, -21.15, -15.8, ...BAYS_Y.slice(1)]
const PAIRS_X = [24.5, 19, 13.5, ...Array.from({ length: 7 }, (_, k) => 5.6 - 5.5 * k)]
const CX = (TX0 + TX1) / 2

type Parts = Record<'brick' | 'lime' | 'win' | 'globe' | 'roof' | 'copper' | 'bronze' | 'dark' | 'white' | 'red' | 'screen' | 'wood', Part>

export function build(det: boolean): Parts {
  const P = Object.fromEntries(['brick', 'lime', 'win', 'globe', 'roof', 'copper', 'bronze', 'dark', 'white', 'red', 'screen', 'wood'].map((k) => [k, new Part()])) as Parts
  const { brick, lime, win, globe, roof, copper, bronze, dark, white, red, screen, wood } = P

  // ---------------------------------------------------------- the stepped mass (a height field)
  const bx = boxes.flatMap((b) => (b[4] === 89 ? [b] : clipToSlab(b)))
  const uniq = (v: number[]) => [...new Set(v)].sort((a, b) => a - b)
  const xs = uniq([...bx.flatMap((b) => [b[0], b[2]]), ...polys.flatMap(([, r]) => r.map((p) => p[0]))])
  const ys = uniq([...bx.flatMap((b) => [b[1], b[3]]), ...polys.flatMap(([, r]) => r.map((p) => p[1]))])
  const nx = xs.length - 1, ny = ys.length - 1
  const H = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => heightAt((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2)))
  const h = (i: number, j: number) => H[j]?.[i] ?? 0
  type W = { a: XY; b: XY; lo: number; hi: number }
  const walls: W[] = []
  const add = (a: XY, b: XY, lo: number, hi: number) => {
    if (hi <= lo + 1e-6) return
    const prev = walls.find((w) => w.lo === lo && w.hi === hi && w.b[0] === a[0] && w.b[1] === a[1] &&
      Math.abs((w.b[0] - w.a[0]) * (b[1] - a[1]) - (w.b[1] - w.a[1]) * (b[0] - a[0])) < 1e-9)
    if (prev) prev.b = b; else walls.push({ a, b, lo, hi })
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) add([xs[i], ys[j]], [xs[i + 1], ys[j]], h(i, j - 1), h(i, j))
  for (let j = ny - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) add([xs[i + 1], ys[j + 1]], [xs[i], ys[j + 1]], h(i, j + 1), h(i, j))
  for (let i = nx - 1; i >= 0; i--) for (let j = 0; j < ny; j++) add([xs[i + 1], ys[j]], [xs[i + 1], ys[j + 1]], h(i + 1, j), h(i, j))
  for (let i = 0; i < nx; i++) for (let j = ny - 1; j >= 0; j--) add([xs[i], ys[j + 1]], [xs[i], ys[j]], h(i - 1, j), h(i, j))

  /** A flat pane on a wall. */
  const pane = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, d = 0.05) =>
    face(p, [on(w, s0, z0, d), on(w, s1, z0, d), on(w, s1, z1, d), on(w, s0, z1, d)], [w.u[1], -w.u[0], 0])
  for (const { a, b, lo, hi } of walls) {
    const w = line(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [w.u[1], -w.u[0], 0], top = hi - BEVEL
    const street = lo < 0.01, tower = hi > 108.5
    // The parapets are limestone over the brick; the clock tower is limestone above its frieze.
    const band = hi > 58 ? 1.5 : 0
    const split = Math.max(lo, top - band)
    const strip = (p: Part, z0: number, z1: number) => { if (z1 > z0 + 1e-6) quadN(p, on(w, 0, z0, 0), on(w, L, z0, 0), on(w, L, z1, 0), on(w, 0, z1, 0), [n, n, n, n]) }
    if (street) strip(lime, 0, Math.min(BASE, top))
    strip(brick, street ? BASE : lo, split)
    strip(lime, split, top)
    // the bevelled coping
    const nu: V3 = [n[0] * 0.98, n[1] * 0.98, 0.2]
    quadN(band ? lime : brick, on(w, 0, top, 0), on(w, L, top, 0), on(w, L, hi, -BEVEL), on(w, 0, hi, -BEVEL), [nu, nu, [0, 0, 1], [0, 0, 1]])

    // the windows of this wall, on the bay lines of its street
    const along = Math.abs(n[0]) > 0.5, k = along ? 1 : 0, dir = w.u[k]
    const spots = (list: number[], half: number, margin: number) => list.map((c) => (c - a[k]) * dir).filter((s) => s - half > margin && s + half < L - margin)
    const broadway = along && n[0] > 0 && a[0] > 30
    if (street && L > 4) {
      const open = spots(along ? (broadway ? BAYS_Y : [...BAYS_Y, ARCH_Y]) : PAIRS_X, 1.8, 0.5)
      for (const s of open) {
        pane(win, w, s - 1.8, s + 1.8, 5.5, 14.3)
        pane(win, w, s - 2.1, s + 2.1, 0.6, 4.1)
        if (!det) continue
        // iron spandrels and mullions in front of one tall sheet of glass
        for (const z of [8.05, 11.25]) box(dark, w, s - 1.8, s + 1.8, z, z + 1.05, 0.05, 0.14, 'blr')
        for (const m of [-1.05, 1.05]) box(dark, w, s + m - 0.07, s + m + 0.07, 5.5, 14.3, 0.05, 0.17, 'btu')
        for (const m of [-1.3, 1.3]) pane(win, w, s + m - 0.7, s + m + 0.7, 16.1, 17.8)
        // the carved panels between the attic windows
        if (s + 3.4 < L) box(lime, w, s + 2.35, s + 3.05, 16.1, 17.9, 0, 0.12, 'b')
      }
      // the belt over the shops and the cornice over the base
      const o = 0.02
      if (det) box(lime, w, o, L - o, 4.7, 5.3, 0, 0.18, 'blr')
      if (top > BASE + 1) {
        box(lime, w, 0, L, BASE - 1, BASE, 0, 0.4, 'b')
        if (det) box(lime, w, 0, L, 14.95, 15.2, 0, 0.15, 'blr')
      }
    }
    const from = street ? BASE : lo, to = Math.min(tower && along ? (Math.abs((a[1] + b[1]) / 2) < 6 ? 109 : 108) : 1e9, split) - (band ? 0.2 : 1.2)
    const court = n[0] < -0.9 && a[0] > 1.5 && hi <= 93.01 && a[0] < 14 && L < 10 // the light court is seen in no photo
    if (to - from < 3 || L < 3.2 || court || (lo >= 107 && !along)) continue
    const rows = Math.max(1, Math.round((to - from) / 3.3)), pitch = (to - from) / rows, sill = 0.85
    const cols = spots(along ? PAIRS_Y : PAIRS_X, 2, 0.25)
    if (det) {
      const single = spots((along ? PAIRS_Y : PAIRS_X).flatMap((c) => [c - 1.3, c + 1.3]), 0.7, 0.4)
      for (const s of single) for (let r = 0; r < rows; r++) pane(win, w, s - 0.7, s + 0.7, from + r * pitch + sill, from + r * pitch + sill + Math.min(2.1, pitch - 1))
    } else {
      const groups = Math.max(1, Math.round(rows / 3)), g = (to - from) / groups
      const at = cols.length ? cols : [L / 2]
      for (const s of at) for (let r = 0; r < groups; r++) pane(win, w, s - Math.min(1.75, L / 2 - 0.6), s + Math.min(1.75, L / 2 - 0.6), from + r * g + sill, from + (r + 1) * g - 0.6)
    }
  }
  // the roofs, in as few rectangles as cover each height
  const used = new Set<string>()
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const z = h(i, j)
    if (!z || used.has(`${i},${j}`)) continue
    let e = i + 1
    while (e < nx && h(e, j) === z && !used.has(`${e},${j}`)) e++
    let r = j + 1
    while (r < ny && Array.from({ length: e - i }, (_, k) => i + k).every((k) => h(k, r) === z && !used.has(`${k},${r}`))) r++
    for (let yy = j; yy < r; yy++) for (let xx = i; xx < e; xx++) used.add(`${xx},${yy}`)
    roof.quad([xs[i], ys[j], z - 0.04], [xs[e], ys[j], z - 0.04], [xs[e], ys[r], z - 0.04], [xs[i], ys[r], z - 0.04])
  }

  // ---------------------------------------------------------- finials on the setbacks: stumpy tapering blocks
  const finial = (x: number, y: number, z: number, s: number, hh: number) => {
    const r = (zz: number, d: number): V3[] => [[x - d, y - d, zz], [x + d, y - d, zz], [x + d, y + d, zz], [x - d, y + d, zz]]
    const rings = [r(z - 0.1, s), r(z + hh * 0.35, s), r(z + hh, s * 0.68)]
    lime.loft(det ? rings : [rings[0], rings[2]])
    lime.cap(rings[2], true)
  }
  // Each stage: [south-side west end, y0, x1, y1, height, north-side west end].
  const stages: [number, number, number, number, number, number][] = [
    [8.76, SOUTH, BROADWAY, NORTH, 61.5, 1], [8.76, -28.6, 28.6, 28.6, 68.5, 1], [8.76, -26.6, 26.6, 26.6, 79, 1],
    [8.76, -24.6, 24.6, 24.6, 86, 1], [9, -21.3, 22.3, 21.3, 93, 3], [TX0, -16.5, 22, 16.5, 104, TX0], [TX0, -15, 22, 15, 108, TX0], [TX0, -12.5, TX1, 12.5, 115.5, TX0],
  ]
  for (const [ws, y0, x1, y1, z, wn] of stages) {
    const high = z > 100, s = high ? 0.72 : 0.76, d = s + 0.03, pitch = high ? 7.5 : 8.2, hh = high ? 2.3 : 2
    const pts: XY[] = []
    const run = (a: XY, b: XY) => { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / pitch)); for (let k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]) }
    run([ws + d, y0 + d], [x1 - d, y0 + d]); run([x1 - d, y0 + d], [x1 - d, y1 - d]); run([x1 - d, y1 - d], [wn + d, y1 - d])
    pts.push([wn + d, y1 - d])
    for (const [x, y] of pts) {
      const e = s * 0.98, under = [[-e, -e], [e, -e], [e, e], [-e, e]].map(([p, q]) => heightAt(x + p, y + q))
      if (under.some((v) => v < z - 0.01)) throw new Error(`finial off its roof at ${x.toFixed(1)}, ${y.toFixed(1)}, ${z}`)
      if (under.some((v) => v > z + 0.01)) continue // inside the stage above
      finial(x, y, z, s, hh)
    }
  }

  // ---------------------------------------------------------- scroll buttresses on the 104 m stage
  for (const sy of [1, -1]) for (const x of [TX0 + 1.6, 22 - 1.6]) {
    const yw = sy * 16.5, R = 4.5, w = 0.9, n = det ? 7 : 4
    const prof = Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * Math.PI / 2; return [R * (1 - Math.cos(t)), 103.6 - 10.6 * Math.sin(t) ** 0.9] })
    const Q = (dx: number, k: number): V3 => [x + dx, yw + sy * prof[k][0], prof[k][1]]
    for (let k = 0; k < n; k++) {
      face(lime, [Q(-w, k), Q(w, k), Q(w, k + 1), Q(-w, k + 1)], [0, sy, 0.5])
      for (const sx of [-1, 1]) { const p = Q(sx * w, k), q = Q(sx * w, k + 1); face(lime, [p, q, [q[0], q[1], 93], [p[0], p[1], 93]], [sx, 0, 0]) }
    }
  }

  // ---------------------------------------------------------- the clock tower
  const CD = 7.5, FR = 121.4, CT = 126.5
  const ring4 = (d: number, z: number): V3[] => [[TX0 + d, -CD + d, z], [TX1 - d, -CD + d, z], [TX1 - d, CD - d, z], [TX0 + d, CD - d, z]]
  brick.loft([ring4(0, 113.5), ring4(0, FR)])
  lime.loft([ring4(0, FR), ring4(0.25, FR + 0.5), ring4(0.25, CT - 0.3), ring4(0.55, CT)])
  roof.cap(ring4(0.55, CT), true)
  for (const x of [TX0 + 1.15, TX1 - 1.15]) for (const y of [-CD + 1.15, CD - 1.15]) {
    lime.loft([[0.95, CT - 1.2], [0.95, CT + 1], [1.02, CT + 1.2], [0.7, CT + 2.9]].map(([s, z]) => [[x - s, y - s, z], [x + s, y - s, z], [x + s, y + s, z], [x - s, y + s, z]] as V3[]))
    lime.cap([[x - 0.7, y - 0.7, CT + 2.9], [x + 0.7, y - 0.7, CT + 2.9], [x + 0.7, y + 0.7, CT + 2.9], [x - 0.7, y + 0.7, CT + 2.9]], true)
  }
  const disc = (c: Pt, r: number, n: number) => arc(c, r, r, 90, 90 + 360 - 360 / n, n - 1)
  const star = (c: Pt, r: number): Pt[] => Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.42 : r; return [c[0] + q * Math.cos(a), c[1] + q * Math.sin(a)] })
  const hand = (frac: number, len: number, w: number, tail: number): Pt[] => {
    const a = frac * 2 * Math.PI, u: Pt = [Math.sin(a), Math.cos(a)], v: Pt = [u[1], -u[0]]
    return ([[-tail, 0.7], [-tail, -0.7], [len * 0.55, -1], [len, 0], [len * 0.55, 1]] as Pt[]).map(([s, t]) => [u[0] * s + v[0] * t * w, u[1] * s + v[1] * t * w])
  }
  const TIME = [10 + 10 / 60, 10]
  /** Twelve lit discs with their stars, and the hands. */
  const hours = (w: Wall, z: number, r: number, rd: number, d: number, lens: [number, number]) => {
    const place = (u: number, v: number, e: number) => on(w, u, z + v, d + e)
    for (let k = 0; k < 12; k++) {
      const c: Pt = [r * Math.sin(k * Math.PI / 6), r * Math.cos(k * Math.PI / 6)]
      outlines(white, [{ ring: disc(c, rd, det ? 12 : 8) }], { depth: 0, flat: true, place })
      if (det) outlines(dark, [{ ring: star(c, rd * 0.76) }], { depth: 0.03, flat: true, place })
    }
    outlines(dark, [{ ring: hand(TIME[0] / 12, lens[0], 0.22, 0.7) }], { depth: det ? 0.28 : 0.1, flat: !det, place })
    outlines(dark, [{ ring: hand(TIME[1] / 60, lens[1], 0.16, 0.9) }], { depth: det ? 0.4 : 0.14, flat: !det, place })
  }
  // East and west: the limestone dial in its square panel, the frieze above.
  const DIAL = 115.2, PANEL = 5.2
  for (const sx of [1, -1]) {
    const w = line([sx > 0 ? TX1 : TX0, 0], [sx > 0 ? TX1 : TX0, sx])
    box(lime, w, -PANEL, PANEL, DIAL - PANEL, DIAL + PANEL, 0, 0.12, 'b')
    const place = (u: number, v: number, e: number) => on(w, u, DIAL + v, 0.12 + e)
    if (det) {
      const q = PANEL, i = PANEL - 0.45
      outlines(lime, [{ ring: [[-q, -q], [q, -q], [q, q], [-q, q]], holes: [[[-i, -i], [i, -i], [i, i], [-i, i]]] }], { depth: 0.3, place })
      outlines(lime, [{ ring: disc([0, 0], 4.55, 32) }], { depth: 0.14, place })
      outlines(copper, [{ ring: disc([0, 0], 3.86, 32), holes: [disc([0, 0], 3.7, 32)] }], { depth: 0.17, flat: true, place })
      // the frieze: a wave of roundels
      for (let k = 0; k < 5; k++) outlines(lime, [{ ring: disc([-4 + 2 * k, FR + 2 - DIAL], 0.95, 14), holes: [disc([-4 + 2 * k, FR + 2 - DIAL], 0.6, 14)] }, { ring: disc([-4 + 2 * k, FR + 2 - DIAL], 0.3, 8) }], { depth: 0.05, place })
    } else outlines(copper, [{ ring: disc([0, 0], 3.95, 16), holes: [disc([0, 0], 3.65, 16)] }], { depth: 0.04, flat: true, place })
    hours(w, DIAL, 3.05, 0.52, 0.3, [2.1, 3.3])
  }
  // North and south: the open ring clocks hung in front of the shoulders.
  const RING = 112.5
  for (const sy of [1, -1]) {
    const w = line([CX, sy * 12.5], [CX - sy, sy * 12.5]), nr = det ? 28 : 16, metal = det ? dark : copper
    const place = (u: number, v: number, e: number) => on(w, u, RING + v, 0.35 + e)
    outlines(metal, [{ ring: disc([0, 0], 3.4, nr), holes: [disc([0, 0], 2.3, nr)] }], { depth: 0.18, place })
    hours(w, RING, 2.85, 0.5, 0.56, [1.6, 2.6])
    if (det) {
      // the reclining figure and scrolls inside the ring, as one flat silhouette
      const fig: Pt[] = [[-2.3, 0.15], [-1.7, 0.55], [-0.9, 0.5], [-0.45, 0.95], [-0.1, 1.0], [0.05, 0.6], [0.9, 0.35], [1.7, 0.45], [2.3, 0.1], [2.1, -0.5], [1.5, -0.95], [0.9, -0.7], [0.4, -1.05], [-0.3, -1.1], [-0.9, -0.75], [-1.5, -1.0], [-2.1, -0.55]]
      outlines(bronze, [{ ring: fig }], { depth: 0.12, place })
      for (const a of [30, 150, 270]) { const t = a * Math.PI / 180; box(dark, w, 3.2 * Math.cos(t) - 0.08, 3.2 * Math.cos(t) + 0.08, RING + 3.2 * Math.sin(t) - 0.08, RING + 3.2 * Math.sin(t) + 0.08, 0, 0.35, 'bf') }
    }
  }

  // ---------------------------------------------------------- the drum and the globe
  const round = (r: number, z: number, n: number): V3[] => Array.from({ length: n }, (_, i) => [CX + r * Math.cos((i * 2 * Math.PI) / n), r * Math.sin((i * 2 * Math.PI) / n), z])
  const nd = det ? 24 : 12
  copper.loft([[2.95, CT - 0.05], [2.95, 129.7], [3.3, 129.9], [3.3, 130.2], [2.95, 131.1], [2.15, 131.2], [2.15, 132.6], [2.4, 132.8], [2.05, 133.3]].filter((_, i) => det || ![3, 7].includes(i)).map(([r, z]) => round(r, z, nd)))
  const GR = 2.95, GZ = 135.35, seg = det ? 18 : 12, tiers = det ? [-44, -26, -8, 10, 28, 46, 62] : [-44, -15, 15, 40, 62]
  const at = (i: number, deg: number, r = GR): V3 => { const t = (i * 2 * Math.PI) / seg, p = deg * Math.PI / 180; return [CX + r * Math.cos(p) * Math.cos(t), r * Math.cos(p) * Math.sin(t), GZ + r * Math.sin(p)] }
  for (let j = 0; j < tiers.length - 1; j++) for (let i = 0; i < seg; i++) {
    const p = det ? globe : win
    p.quad(at(i, tiers[j]), at(i + 1, tiers[j]), at(i + 1, tiers[j + 1]), at(i, tiers[j + 1]))
    if (!det) continue
    // the copper glazing bars: one upright and one level strip to each pane
    const g = 0.035, R = GR + 0.03
    dark.quad(at(i - g, tiers[j], R), at(i + g, tiers[j], R), at(i + g, tiers[j + 1], R), at(i - g, tiers[j + 1], R))
    if (j) dark.quad(at(i, tiers[j] - 0.7, R), at(i + 1, tiers[j] - 0.7, R), at(i + 1, tiers[j] + 0.7, R), at(i, tiers[j] + 0.7, R))
  }
  const cap = [[GR * Math.cos(62 * Math.PI / 180) + 0.12, GZ + GR * Math.sin(62 * Math.PI / 180) - 0.05], [1.45, 138.2], [0.9, 138.4]].map(([r, z]) => round(r, z, seg))
  const lid = dark
  lid.loft(cap); lid.cap(cap[2], true)

  // ---------------------------------------------------------- the arch on Broadway and the bulb-lit script over it
  const E = line([BROADWAY, ARCH_Y], [BROADWAY, ARCH_Y + 1])
  {
    const IN = 3.1, OUT = 4.2, SP = 11.55, n = det ? 24 : 10, place = (u: number, v: number, d: number) => on(E, u, v, d)
    outlines(win, [{ ring: [[-IN, 0.6], [IN, 0.6], ...arc([0, SP], IN, IN, 0, 180, n)] }], { depth: 0.05, flat: true, place })
    outlines(lime, [{ ring: [[-OUT, 0], [-IN, 0], ...arc([0, SP], IN, IN, 180, 0, n), [IN, 0], [OUT, 0], ...arc([0, SP + 0.45], OUT, OUT, 0, 180, n)] }], { depth: 0.45, place })
    if (det) {
      // the cartouche on the crown, the carved band's two mouldings, the glazing
      outlines(lime, [{ ring: [[-0.95, 14.75], [0.95, 14.75], [1.25, 15.4], [0.9, 16.2], [0.4, 16.4], [0.25, 16.85], [-0.25, 16.85], [-0.4, 16.4], [-0.9, 16.2], [-1.25, 15.4]] }], { depth: 0.75, place })
      for (const [r, c, t] of [[OUT - 0.02, SP + 0.45, 0.16], [IN + 0.18, SP, 0.16]]) strokes(lime, [[[-r, 5.6], ...arc([0, c], r, r, 180, 0, 24), [r, 5.6]] as Pt[]], { width: t, depth: 0.12, place: (u, v, d) => on(E, u, v, 0.45 + d) })
      for (const s of [-3.65, 3.65]) for (let z = 6; z < 11; z += 1.25) outlines(lime, [{ ring: disc([s, z], 0.33, 8) }], { depth: 0.12, place: (u, v, d) => on(E, u, v, 0.45 + d) })
      for (let k = 1; k < 10; k++) { const t = k * Math.PI / 10; outlines(lime, [{ ring: disc([3.62 * Math.cos(t), SP + 0.2 + 3.62 * Math.sin(t)], 0.36, 8) }], { depth: 0.12, place: (u, v, d) => on(E, u, v, 0.45 + d) }) }
      const bars = new Pen()
      bars.moveTo([-1.85, 0.6]).lineTo([-1.85, SP + 2.45]).moveTo([1.85, 0.6]).lineTo([1.85, SP + 2.45]).moveTo([-IN, 10.05]).lineTo([IN, 10.05])
      for (const u of [-1.1, -0.37, 0.37, 1.1]) bars.moveTo([u, 0.6]).lineTo([u, 10.05])
      for (const u of [-0.75, 0, 0.75]) bars.moveTo([u, SP + 1.6]).lineTo([u, SP + Math.sqrt(IN * IN - u * u)])
      strokes(dark, bars.paths, { width: 0.11, depth: 0.1, place: (u, v, d) => on(E, u, v, 0.05 + d) })
      strokes(dark, [arc([0, SP - 0.15], 1.5, 1.5, -25, 205, 16)], { width: 0.3, depth: 0.16, place: (u, v, d) => on(E, u, v, 0.05 + d) })
      outlines(dark, [{ ring: disc([0, SP - 0.15], 1, 16) }], { depth: 0.12, place: (u, v, d) => on(E, u, v, 0.05 + d) })
    }
    // "Paramount": centre-lines in quin's picture, 2000 px wide for its middle
    // 2600; a steel channel standing on pins, full of bulbs.
    const s = new Pen(), c = det ? 5 : 3
    s.moveTo([190, 293]).cubicTo([240, 300], [220, 365], [150, 360], c).cubicTo([40, 335], [40, 180], [130, 110], c).cubicTo([210, 40], [360, 40], [405, 92], c).cubicTo([480, 170], [450, 260], [325, 292], c)
    s.moveTo([378, 148]).cubicTo([270, 190], [252, 280], [244, 400], c).cubicTo([238, 560], [205, 620], [135, 610], c).cubicTo([60, 595], [65, 510], [122, 528], c)
    s.moveTo([630, 132]).cubicTo([540, 150], [465, 235], [465, 290], c).cubicTo([480, 345], [580, 300], [618, 180], c).moveTo([630, 132]).cubicTo([605, 215], [585, 290], [612, 287], c).quadTo([655, 270], [690, 205], 2)
    s.moveTo([725, 108]).lineTo([682, 272]).moveTo([702, 185]).cubicTo([730, 135], [780, 105], [812, 124], c)
    s.moveTo([950, 96]).cubicTo([850, 105], [765, 180], [765, 235], c).cubicTo([780, 320], [890, 260], [938, 145], c).moveTo([950, 96]).cubicTo([925, 180], [900, 262], [932, 262], c).quadTo([970, 240], [1000, 180], 2)
    s.moveTo([1035, 96]).lineTo([977, 266]).moveTo([1010, 165]).cubicTo([1050, 95], [1125, 85], [1105, 160], c).lineTo([1062, 265]).moveTo([1100, 165]).cubicTo([1140, 100], [1230, 95], [1205, 170], c).cubicTo([1170, 250], [1160, 280], [1240, 250], c)
    s.moveTo([1325, 147]).cubicTo([1230, 150], [1225, 290], [1300, 290], c).cubicTo([1390, 290], [1420, 150], [1325, 147], c)
    s.moveTo([1395, 188]).lineTo([1490, 188]).cubicTo([1440, 260], [1390, 330], [1435, 345], c).cubicTo([1490, 345], [1530, 280], [1570, 222], c).moveTo([1570, 222]).cubicTo([1520, 320], [1500, 365], [1530, 370], c).lineTo([1562, 350])
    s.moveTo([1657, 276]).lineTo([1562, 404]).moveTo([1610, 345]).cubicTo([1670, 290], [1770, 310], [1735, 372], c).cubicTo([1690, 430], [1660, 470], [1715, 470], c).quadTo([1765, 440], [1800, 385], 2)
    s.moveTo([1918, 254]).cubicTo([1830, 380], [1750, 470], [1745, 540], c).cubicTo([1755, 600], [1830, 605], [1845, 580], c).moveTo([1818, 288]).lineTo([1948, 362])
    const K = 0.00445, put = (u: number, v: number, d: number) => on(E, (u - 1005) * K, 16.6 + (360 - v) * K, 0.42 + d)
    if (det) {
      strokes(dark, s.paths, { width: 66, depth: 0.32, place: put, back: true })
      strokes(white, s.paths, { width: 40, depth: 0.02, flat: true, place: (u, v, d) => put(u, v, 0.32 + d) })
    } else {
      strokes(dark, s.paths, { width: 74, depth: 0.05, flat: true, place: put })
      strokes(white, s.paths, { width: 34, depth: 0.12, flat: true, place: put })
    }
  }
  if (det) {
    // the tall doorway between the fifth and sixth bays
    for (const s of [21.7, 26.6]) box(lime, E, s - 0.45, s + 0.45, 0, 8.2, 0, 0.5, 'b')
    box(lime, E, 21, 27.3, 8.2, 9, 0, 0.75, 'b'); box(bronze, E, 22.15, 26.15, 0.4, 8.2, 0.05, 0.25, 'blr')
    for (const m of [23.4, 24.9]) pane(win, E, m - 0.6, m + 0.6, 3.6, 7.8, 0.28)
  }

  // ---------------------------------------------------------- lettering: HARD ROCK's neon, centre-lines from hr23
  const rock = new Pen()
  rock.moveTo([398, 108]).lineTo([432, 88]).lineTo([402, 308]).moveTo([512, 88]).lineTo([474, 312]).moveTo([418, 196]).lineTo([494, 202])
  rock.moveTo([608, 182]).cubicTo([540, 165], [510, 330], [555, 322], 4).cubicTo([590, 310], [602, 230], [608, 182], 4).lineTo([594, 318])
  rock.moveTo([668, 188]).lineTo([646, 332]).moveTo([655, 250]).quadTo([675, 190], [708, 202], 3)
  rock.moveTo([804, 215]).cubicTo([735, 185], [710, 350], [752, 344], 4).cubicTo([785, 335], [795, 280], [804, 215], 4).moveTo([822, 130]).lineTo([790, 352])
  rock.moveTo([882, 172]).lineTo([915, 150]).lineTo([874, 362]).moveTo([915, 150]).cubicTo([1000, 140], [1000, 250], [900, 262], 5).moveTo([925, 262]).cubicTo([950, 330], [920, 420], [975, 430], 4)
  rock.moveTo([1030, 245]).cubicTo([970, 245], [975, 390], [1015, 388], 4).cubicTo([1065, 385], [1075, 250], [1030, 245], 4)
  rock.moveTo([1152, 268]).cubicTo([1095, 235], [1070, 400], [1132, 384], 5)
  rock.moveTo([1214, 184]).lineTo([1176, 392]).moveTo([1196, 325]).cubicTo([1235, 230], [1275, 280], [1212, 330], 4).cubicTo([1235, 380], [1210, 450], [1254, 462], 4)
  const hard = (p: Part, w: Wall, s: number, z: number, d: number, size: number, weight = 38) =>
    strokes(p, rock.paths, { width: weight, depth: 0.08 / size, flat: true, place: (u, v, e) => on(w, s + (u - 826) * size / 860, z + (312 + 0.12 * (u - 440) - v - 105) * size / 860, d + e * size) })

  // ---------------------------------------------------------- the Hard Rock Cafe marquee
  const near = (d: number, y: number): Pt => [BROADWAY + d, y]
  {
    const segs = det ? 12 : 6
    /** A panel hung between two points: an arched screen in a bulb-lined bronze frame under a shaped header. */
    const panel = (a: Pt, b: Pt, z0: number, z1: number, rise: number, hw: number, hz: number) => {
      const w = line(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), T = 1.4
      const up = (s: number) => rise * Math.sin(Math.PI * Math.min(1, Math.max(0, s / L))) ** 1.3
      const strip = (o: number, za: number, zb: number): Pt[] => {
        const st = Array.from({ length: segs + 1 }, (_, i) => o + (L - 2 * o) * i / segs)
        return [...st.map((s) => [s, za + up(s)] as Pt), ...st.reverse().map((s) => [s, zb + up(s)] as Pt)]
      }
      const place = (u: number, v: number, d: number) => on(w, u, v, d)
      const body = det ? bronze : dark
      outlines(body, [{ ring: strip(0, z0, z1) }], { depth: T, place: (u, v, d) => on(w, u, v, d - T) })
      outlines(body, [{ ring: strip(0, z0, z1) }], { depth: 0, flat: true, place: (u, v, d) => on(w, u, v, -T - d) })
      outlines(det ? screen : white, [{ ring: strip(0.32, z0 + 0.32, z1 - 0.32) }], { depth: 0.03, flat: true, place })
      const c = L / 2, hem = (k: number, lift: number): Pt[] => Array.from({ length: segs + 1 }, (_, i) => { const u = c + k * hw * (2 * i / segs - 1); return [u, z1 + up(u) + lift] }), hd: Pt[] = [...hem(1, -0.1), [c + hw, hz - 0.75], [c + hw * 0.45, hz - 0.2], [c, hz], [c - hw * 0.45, hz - 0.2], [c - hw, hz - 0.75]]
      outlines(det ? bronze : dark, [{ ring: hd }], { depth: 0.9, place: (u, v, d) => on(w, u, v, d - 0.9) })
      outlines(det ? bronze : dark, [{ ring: hd }], { depth: 0, flat: true, place: (u, v, d) => on(w, u, v, -0.9 - d) })
      const inner: Pt[] = [...hem(0.88, 0.12), ...hd.slice(segs + 1).map(([u, v]) => [c + (u - c) * 0.88, v - 0.2] as Pt)]
      if (det) {
        outlines(dark, [{ ring: inner }], { depth: 0.03, flat: true, place })
        hard(red, w, c, (z1 + up(c) + hz) / 2 - 0.02, 0.04, hw * 1.1, 46)
        const lamp = (u: number, v: number) => outlines(white, [{ ring: disc([u, v], 0.075, 4) }], { depth: 0.06, flat: true, place })
        for (let i = 0; i <= L / 0.42; i++) { const s = 0.16 + (L - 0.32) * i / Math.floor(L / 0.42); lamp(s, z0 + up(s) + 0.16); lamp(s, z1 + up(s) - 0.16) }
        // the shell on the crest
        outlines(bronze, [{ ring: arc([c, hz - 0.15], 0.6, 0.75, 0, 180, 8) }], { depth: 0.3, place })
      } else outlines(red, [{ ring: inner }], { depth: 0.04, flat: true, place })
    }
    panel(near(1.8, -25.85), near(2.9, -22.85), 2.95, 4.95, 0, 1.15, 6.7)
    panel(near(3.7, -20.85), near(4.2, -11.05), 3.05, 5.05, 1.05, 3.1, 7.9)
    // the medallion between them
    const w = line(near(3.05, -22.75), near(3.6, -20.95)), c = 0.95
    const place = (u: number, v: number, d: number) => on(w, u, v, d), body = det ? bronze : dark
    outlines(body, [{ ring: [[0, 3.2], [0.95, 2.6], [1.9, 3.2], [1.9, 5], [1.5, 5.6], [0.95, 6], [0.4, 5.6], [0, 5]] }], { depth: 1.2, place: (u, v, d) => on(w, u, v, d - 1.2) })
    outlines(det ? dark : red, [{ ring: disc([c, 4.1], 0.72, 16) }], { depth: 0.05, flat: true, place })
    if (det) {
      outlines(white, [{ ring: disc([c, 4.1], 0.4, 16), holes: [disc([c, 4.1], 0.33, 16)] }], { depth: 0.06, flat: true, place })
      hard(white, w, c, 4.1, 0.07, 1.25, 50)
      for (let k = 0; k < 16; k++) outlines(white, [{ ring: disc([c + 0.85 * Math.cos(k * Math.PI / 8), 4.1 + 0.85 * Math.sin(k * Math.PI / 8)], 0.065, 4) }], { depth: 0.05, flat: true, place })
    }
    // the canopy behind the three panels
    const plan: Pt[] = [near(0.02, -25.6), near(1.2, -25.6), near(2.3, -22.6), near(3.1, -20.7), near(3.5, -11.2), near(0.02, -11.2)]
    for (const [z, s] of [[3.25, -1], [4.6, 1]]) outlines(body, [{ ring: plan }], { depth: 0, flat: true, place: (u, v, d) => [u, v, z + s * d] })
    for (const [p, q] of [[plan[0], plan[1]], [plan[4], plan[5]]]) box(body, line(p, q), 0, Math.hypot(q[0] - p[0], q[1] - p[1]), 3.25, 4.6, -0.02, 0, 'btu')
  }

  // ---------------------------------------------------------- the office entrance's marquee on 43rd Street
  if (det) {
    const front = line([-7.5, SOUTH - 2.45], [2.4, SOUTH - 2.45])
    box(bronze, front, 0, 9.9, 3.7, 5.2, -2.45, 0, 'b')
    for (const w of [line([2.4, SOUTH - 2.45], [2.4, SOUTH]), line([-7.5, SOUTH], [-7.5, SOUTH - 2.45]), line([-0.6, SOUTH - 2.45], [2.4, SOUTH - 2.45]), line([-7.5, SOUTH - 2.45], [-4.5, SOUTH - 2.45])]) {
      const L = w.u[1] ? 2.45 : 3, m = (L - 0.7) / (SCRIPT_U[1] - SCRIPT_U[0])
      box(bronze, w, 0.35, L - 0.35, 5.2, 6.1, -0.35, 0, 'u')
      pane(dark, w, 0.2, L - 0.2, 3.9, 5.05, 0.02); pane(dark, w, 0.5, L - 0.5, 5.3, 5.95, 0.02)
      outlines(white, PARAMOUNT_SCRIPT, { depth: 0.04, flat: true, place: (u, v, d) => on(w, 0.35 + (u - SCRIPT_U[0]) * m, 4.35 + v * m, 0.02 + d) })
      const no = new Pen()
      no.moveTo([0, 0.8]).lineTo([0.14, 1]).lineTo([0.14, 0]).moveTo([0.95, 1]).lineTo([0.5, 1]).lineTo([0.46, 0.56]).cubicTo([0.7, 0.72], [1, 0.6], [0.98, 0.3], 4).cubicTo([0.96, 0], [0.6, -0.08], [0.42, 0.14], 4)
      no.circle([1.55, 0.5], 0.27, 0.5, 10).moveTo([2.14, 0.8]).lineTo([2.28, 1]).lineTo([2.28, 0])
      strokes(white, no.paths, { width: 0.17, depth: 0.04, flat: true, place: (u, v, d) => on(w, L / 2 + (u - 1.14) * 0.42, 5.42 + v * 0.42, 0.02 + d) })
      for (let k = 0; k <= 6; k++) for (const z of [3.8, 5.12]) bead(white, on(w, 0.12 + (L - 0.24) * k / 6, z, 0.03), 0.055)
    }
  }

  // ---------------------------------------------------------- the blades on the two Broadway corners
  const f = Math.SQRT1_2
  /** An upright sign standing out diagonally from a corner, a face on either side. */
  const blade = (corner: Pt, dir: Pt, z0: number, z1: number, lit: Part, cutOut: boolean) => {
    const L0 = 0.35, L1 = 3.35, half = 0.4, foot: Pt = [corner[0] + dir[0] * L0, corner[1] + dir[1] * L0], tip: Pt = [corner[0] + dir[0] * L1, corner[1] + dir[1] * L1], L = L1 - L0
    const sides = [line(foot, tip), line(tip, foot)]
    const c = cutOut ? 1 : 0.5
    // the profile, u running from the wall outwards
    const prof: Pt[] = [[0, z0 + c], [0.6, z0], [L - 0.5, z0 + (cutOut ? 0 : 0.6)], [L, z0 + c + 0.3], [L, z1 - 0.5], [L - 0.5, z1], [0.4, z1], [0, z1 - 0.6]]
    sides.forEach((w, i) => {
      const flip = (u: number) => (i ? L - u : u), place = (u: number, v: number, d: number) => on(w, flip(u), v, half + d)
      outlines(det ? bronze : dark, [{ ring: prof }], { depth: 0, flat: true, place })
      const cy = (z0 + z1) / 2, inner = prof.map(([u, v]) => [L / 2 + (u - L / 2) * 0.82, cy + (v - cy) * 0.94] as Pt)
      outlines(lit, [{ ring: inner }], { depth: 0.04, flat: true, place })
    })
    const w = sides[0]
    prof.forEach((p, i) => {
      const q = prof[(i + 1) % prof.length], want: V3 = [w.u[0] * (q[1] - p[1]), w.u[1] * (q[1] - p[1]), -(q[0] - p[0])]
      face(det ? bronze : dark, [on(w, p[0], p[1], half), on(w, q[0], q[1], half), on(w, q[0], q[1], -half), on(w, p[0], p[1], -half)], want)
    })
    for (const z of [z0 + 1.6, z1 - 1.4]) box(det ? bronze : dark, w, -L0 - 0.3, 0.05, z - 0.18, z + 0.18, -0.2, 0.2, 'blr')
    // bulbs up both borders
    if (det) for (const s of sides) for (let z = z0 + 1.2; z < z1 - 0.7; z += 0.55) for (const u of [0.13, L - 0.13]) face(white, [[-1, 0], [0, -1], [1, 0], [0, 1]].map(([a, b]) => on(s, u + a * 0.07, z + b * 0.07, half + 0.03)), [s.u[1], -s.u[0], 0])
    return { sides, L, half }
  }
  const SE: Pt = [BROADWAY, SOUTH], NE: Pt = [BROADWAY, NORTH]
  blade(SE, [f, -f], 20.4, 30, det ? screen : white, true)
  blade(NE, [f, f], 18.9, 27.2, red, false)
  blade(NE, [f, f], 6, 13.5, red, false)
  {
    // the guitar, a single-cutaway body with its neck up, on both faces
    const { sides, L, half } = blade(SE, [f, -f], 5.2, 15.4, dark, false), y0 = 5.75, c = L / 2
    const body: Pt[] = [[-0.2, 0], [0.5, 0.05], [0.98, 0.5], [1.08, 1.15], [0.9, 1.75], [0.72, 2.25], [0.78, 2.8], [0.92, 3.3], [0.85, 3.62], [0.62, 3.35], [0.32, 3.3], [0.2, 3.55], [0.2, 7.2], [0.36, 7.4], [0.4, 8.7], [0, 8.95], [-0.4, 8.7], [-0.36, 7.4], [-0.2, 7.2], [-0.2, 3.75], [-0.62, 3.8], [-0.94, 3.4], [-0.9, 2.8], [-0.72, 2.25], [-0.92, 1.75], [-1.1, 1.15], [-1, 0.5], [-0.6, 0.08]]
    for (const w of sides) {
      const place = (u: number, v: number, d: number) => on(w, c + u, y0 + v, half + 0.05 + d)
      outlines(det ? wood : red, [{ ring: body }], { depth: det ? 0.12 : 0.02, flat: !det, place })
      if (!det) continue
      const over = (u: number, v: number, d: number) => place(u, v, 0.13 + d)
      strokes(red, [body.filter((_, i) => i < 12)], { width: 0.07, depth: 0.05, flat: true, place: over })
      for (const u of [-0.13, -0.045, 0.045, 0.13]) strokes(white, [[[u, 1.75], [u, 8.2]]], { width: 0.035, depth: 0.06, flat: true, place: over })
      for (const v of [2.05, 2.95]) outlines(dark, [{ ring: [[-0.4, v], [0.4, v], [0.4, v + 0.42], [-0.4, v + 0.42]] }], { depth: 0.03, flat: true, place: over })
      outlines(dark, [{ ring: disc([0, 1], 0.62, 16) }], { depth: 0.04, flat: true, place: over })
      strokes(red, [arc([0, 1], 0.62, 0.62, 0, 360, 16)], { width: 0.08, depth: 0.06, flat: true, place: over })
      hard(red, w, c, y0 + 1, half + 0.27, 1.9, 52)
    }
  }
  return P
}

// ------------------------------------------------------------ write
// Floodlights on the setbacks (td01, td03): fixtures behind each parapet wash
// the foot of the wall above in gold, falling off within a storey or two;
// the slab below the first setback is only tinted by the square.
const LEDGES = [61.5, 68.5, 79, 86, 93, 104, 108, 115.5, 126.5, 140]
const lit = (p: V3, n: V3): number => {
  let k = -1
  for (let i = 0; i < LEDGES.length - 1; i++) if (p[2] >= LEDGES[i] - 0.05) k = i
  if (k < 0) return 0
  if (n[2] > 0.8) return 0.2
  return Math.max(0.12, 1 - (p[2] - LEDGES[k]) / 7)
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  // the low model has six materials and its lamps: its flat roofs share the limestone
  if (!det) { m.lime.pos.push(...m.roof.pos); m.lime.nrm.push(...m.roof.nrm); m.lime.uv.push(...m.roof.uv); m.roof.pos.length = 0 }
  const parts = [
    { part: m.brick, material: { ...finish('paramount-brick', 0xd3bd9f), floodlight: lit } },
    { part: m.lime, material: { ...finish('paramount-limestone', 0xcdc6b8), floodlight: lit } },
    { part: m.win, material: PALETTE.window },
    { part: m.globe, material: { name: 'window-2', color: 0x93aba4, roughness: 0.35 } },
    { part: m.roof, material: PALETTE.roof },
    { part: m.copper, material: finish('paramount-copper', 0x82b39e) },
    { part: m.bronze, material: finish('marquee-bronze', 0x7d6655) },
    { part: m.dark, material: finish('sign-frame', 0x4a4f57) },
    { part: m.white, material: finish('neon-lantern', 0xf0ece0) },
    { part: m.red, material: finish('neon-hard-rock', 0xe0432e) },
    { part: m.screen, material: finish('neon-screen-pale', 0xd3d8ee) },
    { part: m.wood, material: finish('guitar-red', 0xa8412f) },
  ].filter((p) => p.part.triangles)
  const id = 'nyc-paramount-building', n = parts.reduce((s, p) => s + p.part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('Paramount Building', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 29, osm: 'way/266149373', height: top })
  console.log(`${id}${det ? '.detail' : ''}: ${n} triangles, ${glb.length} bytes; ${parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  if (n > maxT || glb.length > maxB || parts.length > materialLimit(parts.map((p) => p.material.name), det)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
