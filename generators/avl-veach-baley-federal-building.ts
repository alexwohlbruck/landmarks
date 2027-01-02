/**
 * Veach-Baley Federal Building (1995), 151 Patton Avenue, Asheville —
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-veach-baley-federal-building.ts   (writes the low and the detail GLB)
 *
 * The newer half of the Veach-Baley Federal Complex (H. Rept. 104-416), home of
 * NOAA's climate data centre. The 1930 courthouse beside it is its own model.
 *   https://www.govinfo.gov/content/pkg/CRPT-104hrpt416/html/CRPT-104hrpt416.htm
 *
 * Map frame: x, y, z up, metres; catalog bearing 345.49. -y is Patton Avenue,
 * +y the upper plaza, +x Otis Street. Anchor = centroid of OSM way/378466720.
 *
 * What makes it recognisable: a 120 m bar of pale pink granite with a flat top;
 * tall two-storey windows under a row of short ones, 23 bays; grey granite
 * bands; double-width glass at street level; a square portal with three slots
 * standing in front of a wall of glass; the saw-toothed north-east corner; a
 * low green hipped roof set back on a white clerestory.
 *
 * Evidence
 * - OSM way/378466720 for the plan, saw-tooth included.
 * - Lidar NC_Phase5_Buncombe_2017, 0.5 m grid (it sits 1.7 m south of OSM).
 *   y = 0 is 5.6 m over the grid's lowest point, the ground at the south-west
 *   corner. Measured: parapet, clerestory, hip slopes and ridge, roof plant,
 *   portal (17 m wide, 1.7 m deep), landing, planter walls, the block on the
 *   north plaza, the street rising 6 m from west to east.
 * - Window grid: photo of the south and east fronts rectified on the lidar
 *   corners. 5.04 m pitch, storey bands to about 0.2 m. North front from the
 *   panorama: same grid, a six-bay glass wall in the middle.
 *
 * Photos (evidence)
 *  - Veach-Baley Federal Building 2024, Antony-22, CC BY-SA 4.0 (south, east)
 *    https://commons.wikimedia.org/wiki/File:Veach-Baley_Federal_Building_2024.jpg
 *  - National Climatic Data Center - panoramio, Will Thomas, CC BY-SA 3.0 (north)
 *    https://commons.wikimedia.org/wiki/File:National_Climatic_Data_Center_-_panoramio.jpg
 *  - USGS NAIP aerial, public domain. No commercial imagery.
 *
 * Doubts: no open photo shows the west end or the saw-tooth close up: both
 * carry the same window grid, which is an estimate. The block on the north
 * plaza is known from lidar only and is plain. Albert Paley's sculpture
 * "Passage" on the plaza is a separate work and is not modelled. Tenants'
 * signs are left out.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'avl-veach-baley-federal-building'
type P2 = [number, number]
type R4 = [number, number, number, number]
/** A convex polygon facing `n`. */
function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** A box [x0, x1, y0, y1] between two heights, its top edge chamfered by `c`. */
function box(p: Part, [x0, x1, y0, y1]: R4, z0: number, z1: number, c = 0, bottom = false) {
  const ring = (i: number, z: number): V3[] => [[x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z]]
  p.loft(c ? [ring(0, z0), ring(0, z1 - c), ring(c, z1)] : [ring(0, z0), ring(0, z1)])
  p.cap(ring(c, z1), true)
  if (bottom) p.cap(ring(0, z0), false)
}
/** A wall from a to b, its outside on the right of a->b. */
type Wall = { a: P2; b: P2 }
const span = (w: Wall) => Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1])
/** A panel u0..u1, z0..z1 standing `d` proud of the wall, with sides back to `from` when it is thick. */
function panel(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, from = d) {
  const L = span(w), ex = (w.b[0] - w.a[0]) / L, ey = (w.b[1] - w.a[1]) / L
  const at = (u: number, z: number, o: number): V3 => [w.a[0] + ex * u + ey * o, w.a[1] + ey * u - ex * o, z]
  face(p, [at(u0, z0, d), at(u1, z0, d), at(u1, z1, d), at(u0, z1, d)], [ey, -ex, 0])
  if (d - from < 0.02) return
  face(p, [at(u0, z0, from), at(u0, z0, d), at(u0, z1, d), at(u0, z1, from)], [-ex, -ey, 0])
  face(p, [at(u1, z0, from), at(u1, z0, d), at(u1, z1, d), at(u1, z1, from)], [ex, ey, 0])
  face(p, [at(u0, z1, from), at(u1, z1, from), at(u1, z1, d), at(u0, z1, d)], [0, 0, 1])
  face(p, [at(u0, z0, from), at(u1, z0, from), at(u1, z0, d), at(u0, z0, d)], [0, 0, -1])
}
/** The ring moved inward by `d` (outward when negative), corners mitred. */
const inset = (ring: P2[], d: number): P2[] => ring.map((p, i) => {
  const k = ring.length, a = ring[(i + k - 1) % k], b = ring[(i + 1) % k]
  const n = (q: P2, r: P2): P2 => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [-(r[1] - q[1]) / l, (r[0] - q[0]) / l] }
  const u = n(a, p), v = n(p, b), s = d / (1 + u[0] * v[0] + u[1] * v[1])
  return [p[0] + (u[0] + v[0]) * s, p[1] + (u[1] + v[1]) * s]
})
const at = (r: P2[], z: number): V3[] => r.map((p) => [p[0], p[1], z])

const G = 5.6 // lidar height of y = 0
const h = (z: number) => z - G
const W = -56.05, E = 64.03, S = -15.12, N = 16.78
const PLAN: P2[] = [[W, S], [E, S], [E, 1.93], [54.49, 1.93], [54.49, 6.75], [44.48, 6.75], [44.48, 11.8], [34.9, 11.8], [34.9, N], [W, N]]
const TOP = h(32.7), PITCH = 5.04, MID = 4 // the middle bay's x
const bay = (k: number) => MID + PITCH * k
const PORTAL = bay(-1), HALF = 1.25
// storeys: [sill, head]
const UPPER: P2 = [h(28.75), h(31.3)], TALL: P2 = [h(19.1), h(26.75)], BASE = h(16.7)
/** The pavement along Patton Avenue. */
const street = (x: number) => h(6 + ((x - W) / (E - W)) * 6.3)

function build(det: boolean) {
  const m = { granite: new Part(), band: new Part(), window: new Part(), patina: new Part(), trim: new Part(), entrance: new Part() }
  // ---- the bar, its coping and its flat roof
  const lip = 0.45
  m.granite.loft([at(PLAN, 0), at(PLAN, TOP - 0.45)])
  m.band.loft([at(PLAN, TOP - 0.45), at(inset(PLAN, -0.08), TOP - 0.45), at(inset(PLAN, -0.08), TOP - 0.12), at(inset(PLAN, 0.04), TOP), at(inset(PLAN, lip), TOP), at(inset(PLAN, lip), TOP - 0.3)])
  for (const [x0, x1, y1] of [[W, 34.9, N], [34.9, 44.48, 11.8], [44.48, 54.49, 6.75], [54.49, E, 1.93]])
    face(m.trim, at([[x0 === W ? x0 + lip : x0 - lip, S + lip], [x1 - lip, S + lip], [x1 - lip, y1 - lip], [x0 === W ? x0 + lip : x0 - lip, y1 - lip]], TOP - 0.3), [0, 0, 1])
  // grey granite bands under the top storey and over the street storey
  for (const [z0, z1] of [[h(28.1), h(28.5)], [h(17.3), h(18.2)]])
    m.band.loft([at(PLAN, z0), at(inset(PLAN, -0.07), z0), at(inset(PLAN, -0.07), z1), at(PLAN, z1)])

  // ---- windows
  const pane = (w: Wall, c: number, z0: number, z1: number, half = HALF) => {
    panel(m.window, w, c - half, c + half, z0, z1, 0.05)
  }
  const bars = (w: Wall, u0: number, u1: number, z0: number, z1: number, cols: number, rows: number[], d = 0.08) => {
    if (!det) return
    for (let i = 1; i < cols; i++) { const u = u0 + ((u1 - u0) * i) / cols; panel(m.trim, w, u - 0.05, u + 0.05, z0, z1, d) }
    for (const z of rows) if (z > z0 + 0.4 && z < z1 - 0.3) panel(m.trim, w, u0, u1, z - 0.05, z + 0.05, d)
  }
  /** One bay of the upper storeys. */
  const upper = (w: Wall, c: number, tall = true) => {
    pane(w, c, ...UPPER)
    if (tall) pane(w, c, ...TALL)
    if (!det) return
    panel(m.band, w, c - HALF, c + HALF, UPPER[0] + 0.95, UPPER[0] + 1.03, 0.08)
    if (tall) for (const z of [h(22.1), h(25.1)]) panel(m.band, w, c - HALF, c + HALF, z, z + 0.08, 0.08)
  }
  const south: Wall = { a: [W, S], b: [E, S] }, east: Wall = { a: [E, S], b: [E, 1.93] }, north: Wall = { a: [34.9, N], b: [W, N] }, west: Wall = { a: [W, N], b: [W, S] }
  for (let k = -11; k <= 11; k++) upper(south, bay(k) - W, k < -3 || k > 1)
  // the double-width street windows, sills stepping up with the hill
  for (const k of [-10.5, -8.5, -6.5, -4.5, 2.5, 4.5, 6.5, 8.5, 10.5]) {
    const c = bay(k) - W, half = PITCH / 2 + HALF, z0 = street(bay(k) + half) + 0.5
    pane(south, c, z0, BASE, half)
    bars(south, c - half, c + half, z0, BASE, 4, [BASE - 1.6, BASE - 3.2, BASE - 4.8, BASE - 6.4, BASE - 8])
  }
  for (let i = 0; i < 3; i++) { const c = 3.9 + 5 * i; upper(east, c); pane(east, c, h(12.9), BASE); bars(east, c - HALF, c + HALF, h(12.9), BASE, 1, [BASE - 1.6]) }
  for (let k = -11; k <= 5; k++) {
    const c = 34.9 - bay(k)
    upper(north, c, k < -3 || k > 2)
    pane(north, c, h(14.9), BASE)
  }
  { // the glass wall over the plaza
    const u0 = 34.9 - bay(2) - HALF - 0.2, u1 = 34.9 - bay(-3) + HALF + 0.2
    panel(m.window, north, u0, u1, ...TALL, 0.05); bars(north, u0, u1, ...TALL, 12, [h(22.1), h(25.1)])
  }
  for (let i = 0; i < 6; i++) upper(west, 15.95 + PITCH * (i - 2.5))
  for (const i of [-1, 0, 1]) { const c = 15.95 + 2 * PITCH * i, half = PITCH / 2 + HALF; pane(west, c, h(8.4), BASE, half); bars(west, c - half, c + half, h(8.4), BASE, 4, [BASE - 1.6, BASE - 3.2, BASE - 4.8, BASE - 6.4]) }
  // the saw-tooth: one bay to each short side, two to each long one
  for (let i = 2; i < 8; i++) {
    const w: Wall = { a: PLAN[i], b: PLAN[i + 1] }, L = span(w)
    for (const c of L > 7 ? [L / 2 - PITCH / 2, L / 2 + PITCH / 2] : [L / 2]) { upper(w, c); pane(w, c, h(14.9), BASE) }
  }

  // ---- the entrance: a wall of glass with the portal standing before it
  const g = 9.45, land = h(9.6), deep = S - 1.7, pw = 8.6, slab = h(22.9), top = h(24.25)
  const gu = PORTAL - W
  panel(m.window, south, gu - g, gu + g, land, h(27.3), 0.12, 0)
  bars(south, gu - g, gu + g, h(24.3), h(27.3), 8, [h(25.8)], 0.15)
  const cuts = [-1, 0, 1].map((i) => PORTAL + PITCH * i), o = 1.15
  const edges = [PORTAL - pw, ...cuts.flatMap((c) => [c - o, c + o]), PORTAL + pw]
  for (let i = 0; i < 8; i += 2) box(m.granite, [edges[i], edges[i + 1], deep, S], 0, slab)
  box(m.granite, [PORTAL - pw, PORTAL + pw, deep, S], slab, top, 0.12, true)
  for (const c of cuts) {
    box(m.granite, [c - o, c + o, deep, S], h(16.6), h(19.2), 0, true)
    panel(m.entrance, south, c - W - o, c - W + o, land, land + 2.8, 0.18)
    if (det) { panel(m.trim, south, c - W - 0.05, c - W + 0.05, land, land + 2.8, 0.24); panel(m.trim, south, c - W - o, c - W + o, land + 2.8, land + 2.95, 0.24) }
    // the small keystone blocks over the slots
    if (det) panel(m.band, { a: [W, deep], b: [E, deep] }, c - W - 0.25, c - W + 0.25, h(23.2), h(23.8), 0.05)
  }
  { // the grey band runs round the portal
    const q: P2[] = [[PORTAL - pw, deep], [PORTAL + pw, deep], [PORTAL + pw, S], [PORTAL - pw, S]]
    for (const i of [0, 1, 3]) { const w: Wall = { a: q[i], b: q[(i + 1) % 4] }; panel(m.band, w, i === 0 ? -0.07 : 0, span(w) + (i === 0 ? 0.07 : 0), h(17.3), h(18.2), 0.07, 0) }
  }
  if (det) for (const x of [bay(1.5), bay(-3.5)]) panel(m.band, south, x - W - 0.12, x - W + 0.12, street(x), TOP - 0.45, 0.09)
  if (det) for (const x of [PORTAL + 10.9, PORTAL - 10.9]) panel(m.band, south, x - W - 0.1, x - W + 0.1, street(x), h(28.1), 0.09)
  // landing, steps and planter walls
  box(m.trim, [PORTAL - 11.6, PORTAL + 10.4, S - 2.9, S], 0, land)
  const steps = det ? 3 : 2 // they die into the pavement as the street climbs
  for (let i = 0; i < steps; i++) box(m.trim, [PORTAL - 11.6, PORTAL + 8 - ((i + 1) * 12) / steps, S - 2.9 - ((i + 1) * 1.6) / steps, S - 2.9 - (i * 1.6) / steps], 0, land - ((i + 1) * 1.05) / steps)
  box(m.granite, [-16.2, -12.6, S - 4.9, S], 0, h(10.55), 0.12); box(m.granite, [9.4, 13.6, S - 4.6, S], 0, h(10.55), 0.12)

  // ---- the block on the north plaza
  box(m.granite, [-7.3, 5.6, N - 0.1, 23.6], 0, h(19.6), 0.12)
  panel(m.window, { a: [5.6, 23.6], b: [-7.3, 23.6] }, 0.8, 12.1, h(14.5), h(18.4), 0.05)
  bars({ a: [5.6, 23.6], b: [-7.3, 23.6] }, 0.8, 12.1, h(14.5), h(18.4), 5, [h(16.9)])

  // ---- the green hip on its white clerestory
  const q: P2[] = [[-35.4, -9.2], [35.5, -9.2], [35.5, 10.1], [-35.4, 10.1]], eave = h(34.95), ridge = h(39.15)
  m.trim.loft([at(q, TOP - 0.3), at(q, eave)])
  const o1 = inset(q, -0.35), r: P2[] = [[-27.7, -0.75], [27.8, -0.75], [27.8, 1.65], [-27.7, 1.65]]
  m.patina.loft([at(q, eave), at(o1, eave), at(o1, eave + 0.25), at(r, ridge)])
  box(m.trim, [-27.4, 27.5, -0.45, 1.35], ridge - 0.1, h(39.45), 0.08)
  m.patina.cap(at(r, ridge), true)
  for (let i = 0; i < 4; i++) { // clerestory windows, every second bay
    const w: Wall = { a: q[i], b: q[(i + 1) % 4] }, L = span(w), n = i % 2 ? 2 : 7
    for (let j = 0; j < n; j++) { const c = (L * (j + 0.5)) / n; panel(m.window, w, c - 1.2, c + 1.2, TOP + 0.5, eave - 0.35, 0.05) }
  }
  if (det) { // standing seams, sparser than the real ones
    const seam = (a: V3, b: V3, sx: number, sy: number, n: V3) => {
      const t = 0.07, u = 0.1, up = (p: V3, s: number): V3 => [p[0] + sx * t * s, p[1] + sy * t * s, p[2]], hi = (p: V3): V3 => [p[0], p[1], p[2] + u]
      face(m.patina, [up(a, -1), up(b, -1), hi(b), hi(a)], [n[0] - sx, n[1] - sy, 0.6]); face(m.patina, [up(a, 1), up(b, 1), hi(b), hi(a)], [n[0] + sx, n[1] + sy, 0.6])
    }
    const z = eave + 0.25
    for (let i = 1; i < 28; i++) {
      const x = o1[0][0] + ((o1[1][0] - o1[0][0]) * i) / 28
      for (const [y0, y1, s] of [[o1[0][1], r[0][1], -1], [o1[2][1], r[2][1], 1]]) {
        const f = Math.min(1, (x - o1[0][0]) / (r[0][0] - o1[0][0]), (o1[1][0] - x) / (o1[1][0] - r[1][0]))
        seam([x, y0, z], [x, y0 + (y1 - y0) * f, z + (ridge - z) * f], 1, 0, [0, s * 0.4, 0])
      }
    }
  }
  // roof plant east of the hip
  box(m.trim, [36.2, 44.2, -6, 6.6], TOP - 0.3, h(33.8), 0.1); box(m.trim, [37.4, 43.6, -1.6, 2.6], h(33.7), h(37.6), 0.12)

  return writeGlb(ID, [
    { part: m.granite, material: finish('pink-granite', 0xe2d6cc) },
    { part: m.band, material: finish('grey-granite', 0xb5b0ad) },
    { part: m.window, material: { ...PALETTE.window, color: 0x5f8494 } },
    { part: m.patina, material: { ...PALETTE.patina, color: 0x8fb3ae } },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xf1ebe0 } },
    { part: m.entrance, material: { ...PALETTE.entrance, color: 0x8d949a } },
  ])
}

for (const det of [false, true]) await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url), build(det))
