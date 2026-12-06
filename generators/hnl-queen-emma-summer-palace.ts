/**
 * Queen Emma Summer Palace (Hānaiakamalama), 2913 Pali Highway, Nuʻuanu,
 * Honolulu (built in the late 1840s by John G. Lewis; Queen Emma's summer
 * home to 1885; the Edinburgh Room added at the back in 1869) — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-queen-emma-summer-palace.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the house's own axes: catalog bearing 54 (model
 * +y, the back of the house, faces north-east, mauka). Model -y is the
 * columned lanai on the drive (south-west, makai); -x is the Ewa side
 * (north-west). The origin is the middle of the main roof.
 *
 * Identity, in order: the white clapboard house under one dark pyramid
 * roof that also covers the full-width front lanai; the six fluted white
 * columns; the central double door with sidelights and transom between
 * four tall shuttered French windows with green louvred shutters; the
 * stuccoed base with the steps up from the drive; the lower gabled
 * Edinburgh Room at the back, its ridge running into the main roof.
 *
 * Evidence
 * - OSM: node/367803927 only. There is no building outline anywhere near
 *   the house, so nothing is replaced. The model stands centred on the node.
 * - HABS HI-17 measured drawings (1967): sheet 1 (site plan, north arrow:
 *   the back faces about 53 degrees), sheet 2 (floor plan: lanai 10'-4 1/2"
 *   deep, the house 40'-4 1/2" deep and 51'-2 1/2" wide, the Edinburgh Room
 *   22'-9" deep and 40'-2" long, set 5'-1" in from the Ewa side; six columns
 *   1'-10" thick at 7'-11" to 8'-2" clear), sheet 4 (makai and Ewa
 *   elevations at 3/16" = 1'-0": floor 0.85 m over the drive (1.0 in the
 *   model; the back sits into the rise, as the house is cut into it), eaves 4.4 m
 *   over the floor, the pyramid 4.3 m more; the Edinburgh Room's eaves 4.3
 *   and ridge 6.1 over the floor; window and door sizes).
 * - Lidar (HI_NOAAMauiOahu_2_B20) is almost all tree canopy here (12-25 m)
 *   and does not show the house; it was used only for the slope.
 * - Colours from the photos: white clapboard #f1efe6, trim #fbfaf6, dark
 *   shingle roof #5d4e47, green shutters #2f6a4f, lava-rock and stucco base band #77716b.
 *
 * Photos and drawings (all evidence):
 *  - HABS HI-17 (HABS HI,2-HONLU,24-), sheets 1, 2 and 4, and photos 1-3,
 *    public domain
 *  - Cliff, "Queen Emma Summer Palace.jpg", CC BY 2.0
 *  - Daderot, "Queen Emma Summer Palace (Hanaiakamalama), Honolulu,
 *    Hawaii.JPG", CC BY-SA 3.0
 *  - PaulT (Gunther Tschuch), "HI Oahu Queen Emma Summer P5-P7", CC BY-SA 4.0
 *
 * Left out: the modern additions at the back (apartment, sheds, not
 * detailed by HABS either), the sunken garden, railings.
 * Doubts: the position rests on the OSM node, which may sit a few metres
 * off the house; the bearing comes from the HABS north arrows.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, lathe, onWall, walls, type XY } from './chi-aon-center'

const ID = 'hnl-queen-emma-summer-palace'
const ANCHOR: [number, number] = [21.3358254, -157.8394682]
const BEARING = 54

type Mat = { wall: Part; trim: Part; roof: Part; shutter: Part; win: Part; base: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, skip = 'b') {
  const c = rect(x0, y0, x1, y1)
  for (let i = 0; i < 4; i++) {
    if (skip.includes('senw'[i])) continue
    const a = c[i], b = c[(i + 1) % 4]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
  if (!skip.includes('t')) face(p, c.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (!skip.includes('b')) face(p, c.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
function pane(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.04) {
  const { P, n } = onWall(a, b)
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
}
/** A pointed (equilateral) lancet as one flat panel: sill z0, springing zs, width wd. */
function lancet(p: Part, a: XY, b: XY, s: number, wd: number, z0: number, zs: number, out = 0.04, seg = 3) {
  const { P, n } = onWall(a, b)
  const h = wd / 2, pts: V3[] = [P(s - h, z0, out), P(s + h, z0, out)]
  for (let i = 0; i < seg; i++) { const t = (Math.PI / 3) * (i / seg); pts.push(P(s - h + wd * Math.cos(t), zs + wd * Math.sin(t), out)) }
  pts.push(P(s, zs + wd * Math.sin(Math.PI / 3), out))
  for (let i = seg - 1; i >= 0; i--) { const t = (Math.PI / 3) * (i / seg); pts.push(P(s + h - wd * Math.cos(t), zs + wd * Math.sin(t), out)) }
  face(p, pts, [n[0], n[1], 0])
}
/** A round-headed opening as one flat panel. */
function arch(p: Part, a: XY, b: XY, s: number, wd: number, z0: number, zs: number, out = 0.04, seg = 6) {
  const { P, n } = onWall(a, b)
  const pts: V3[] = [P(s - wd / 2, z0, out), P(s + wd / 2, z0, out)]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; pts.push(P(s + (wd / 2) * Math.cos(t), zs + (wd / 2) * Math.sin(t), out)) }
  face(p, pts, [n[0], n[1], 0])
}
/** A box standing out from wall a→b: s0..s1 along, depth d out, z0..z1. */
function wbox(p: Part, a: XY, b: XY, s0: number, s1: number, d: number, z0: number, z1: number, top = true) {
  const { P, u, n } = onWall(a, b)
  const A = P(s0, 0), B = P(s1, 0), C = P(s1, 0, d), D = P(s0, 0, d)
  const q = (x: V3, y: V3, nn: V3) => face(p, [[x[0], x[1], z0], [y[0], y[1], z0], [y[0], y[1], z1], [x[0], x[1], z1]], nn)
  q(D, C, [n[0], n[1], 0]); q(A, D, [-u[0], -u[1], 0]); q(C, B, [u[0], u[1], 0])
  if (top) face(p, [[A[0], A[1], z1], [B[0], B[1], z1], [C[0], C[1], z1], [D[0], D[1], z1]], [0, 0, 1])
}
/** One wall face a→b (outward to the right), z0..z1. */
function seg(p: Part, a: XY, b: XY, z0: number, z1: number) {
  p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
}
/** A closed prism on any convex ring, outward faces found from the centroid. */
function prism(p: Part, r: XY[], z0: number, z1: number, top = true) {
  const cx = r.reduce((t, q) => t + q[0], 0) / r.length, cy = r.reduce((t, q) => t + q[1], 0) / r.length
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [mx, my, 0])
  }
  if (top) face(p, r.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
}

// ---- heights above the drive at the front (HABS sheet 4) ----
const Z0 = -0.4 // the base starts just under the front ground; at the back the house sits into the rise
const FLOOR = 1.0 // HABS: 0.85 over the drive; the back wall runs under the drawn ground, which rises 1.5 m
const EAVE = FLOOR + 4.45, APEX = FLOOR + 8.75
const W_EAVE = FLOOR + 4.2, W_RIDGE = FLOOR + 5.7
// ---- plan (HABS sheet 2) ----
const HX = 7.8 // half the width, 51'-2 1/2"
const YF = -7.74, YB = 7.74 // the column line and the back wall
const YW = YF + 3.16 // the front wall behind the lanai
const WX0 = -HX + 1.6, WX1 = -HX + 14.1, WY1 = YB + 6.93 // the Edinburgh Room
const COLS = [0.28, 3.25, 6.3, 9.27, 12.28, 15.26].map((c) => -HX + c)

/** A tall French window: the opening, its green louvred shutters folded back either side. */
function french(m: Mat, a: XY, b: XY, s: number, det: boolean, wd = 1.42, hgt = 2.5) {
  pane(m.win, a, b, s - wd / 2, s + wd / 2, FLOOR, FLOOR + hgt, 0.07)
  pane(m.shutter, a, b, s - wd / 2 - 0.72, s - wd / 2 - 0.02, FLOOR + 0.02, FLOOR + hgt, 0.13)
  pane(m.shutter, a, b, s + wd / 2 + 0.02, s + wd / 2 + 0.72, FLOOR + 0.02, FLOOR + hgt, 0.13)
  if (det) {
    pane(m.trim, a, b, s - wd / 2 - 0.1, s + wd / 2 + 0.1, FLOOR + hgt, FLOOR + hgt + 0.18, 0.13)
    pane(m.shutter, a, b, s - 0.03, s + 0.03, FLOOR, FLOOR + hgt, 0.13)
  }
}

function house(m: Mat, det: boolean) {
  // the body, its stucco base, the lanai floor and steps
  walls(m.wall, rect(-HX, YW, HX, YB), FLOOR, EAVE)
  walls(m.base, rect(-HX, YF, HX, YB), Z0, FLOOR)
  cap(m.trim, rect(-HX, YF, HX, YW), FLOOR, true)
  if (det) walls(m.trim, rect(-HX - 0.05, YF - 0.05, HX + 0.05, YB + 0.05), FLOOR - 0.15, FLOOR)
  for (let i = 0; i < 4; i++) box(m.base, -1.4, YF - 0.33 * (i + 1), Z0, 1.4, YF - 0.33 * i, FLOOR - 0.25 * (i + 1) + 0.02, 'bn')
  // the corner boards and the frieze under the eaves
  for (const [x, y] of rect(-HX, YW, HX, YB)) box(m.trim, x - 0.09, y - 0.09, FLOOR, x + 0.09, y + 0.09, EAVE, 'b')
  walls(m.trim, rect(-HX - 0.06, YW - 0.06, HX + 0.06, YB + 0.06), EAVE - 0.45, EAVE)
  // the lanai's entablature over the columns and the soffit
  box(m.trim, -HX - 0.15, YF - 0.15, EAVE - 0.45, HX + 0.15, YW, EAVE, 'bn')
  face(m.trim, rect(-HX, YF, HX, YW).map(([x, y]) => [x, y, EAVE - 0.45] as V3), [0, 0, -1])
  for (const x of COLS) {
    if (det) {
      lathe(m.trim, x, YF + 0.33, [[0.36, FLOOR], [0.36, FLOOR + 0.25], [0.28, FLOOR + 0.3], [0.25, EAVE - 0.8], [0.3, EAVE - 0.65], [0.36, EAVE - 0.55], [0.36, EAVE - 0.45]], 12)
    } else {
      lathe(m.trim, x, YF + 0.33, [[0.28, FLOOR], [0.25, EAVE - 0.6], [0.34, EAVE - 0.45]], 6)
    }
  }
  // the front: the door with sidelights and transom, four French windows
  const fa: XY = [-HX, YW], fb: XY = [HX, YW]
  pane(m.trim, fa, fb, HX - 1.3, HX + 1.3, FLOOR, FLOOR + 3.35, 0.07)
  pane(m.shutter, fa, fb, HX - 0.7, HX + 0.7, FLOOR, FLOOR + 2.55, 0.14)
  pane(m.win, fa, fb, HX - 1.12, HX - 0.8, FLOOR + 0.3, FLOOR + 2.55, 0.14)
  pane(m.win, fa, fb, HX + 0.8, HX + 1.12, FLOOR + 0.3, FLOOR + 2.55, 0.14)
  pane(m.win, fa, fb, HX - 1.12, HX + 1.12, FLOOR + 2.7, FLOOR + 3.2, 0.14)
  for (const x of [-6.21, -3.73, 3.48, 6.02]) french(m, fa, fb, HX + x, det)
  // the sides: three French windows each; the back
  const ewa: XY[] = [[-HX, YB], [-HX, YW]], ewaL = YB - YW
  for (const s of [ewaL * 0.22, ewaL * 0.5, ewaL * 0.78]) french(m, ewa[0], ewa[1], s, det)
  const se: XY[] = [[HX, YW], [HX, YB]]
  for (const s of [ewaL * 0.22, ewaL * 0.5, ewaL * 0.78]) french(m, se[0], se[1], s, det)
  const ba: XY = [HX, YB], bb: XY = [-HX, YB]
  french(m, ba, bb, 0.9, det, 1.2)
  french(m, ba, bb, 2 * HX - 0.9, det, 1.2)
  // the pyramid roof over house and lanai, with its fascia
  const oh = 0.55, k = (APEX - EAVE) / HX, E = rect(-HX - oh, YF - oh, HX + oh, YB + oh), ze = EAVE - oh * k
  for (let i = 0; i < 4; i++) {
    const a = E[i], b = E[(i + 1) % 4]
    face(m.roof, [[a[0], a[1], ze], [b[0], b[1], ze], [0, 0, APEX]], [b[1] - a[1], a[0] - b[0], 2])
  }
  walls(m.trim, E, ze - 0.22, ze)
  face(m.trim, E.map(([x, y]) => [x, y, ze - 0.22] as V3), [0, 0, -1])
}

function edinburgh(m: Mat, det: boolean) {
  walls(m.wall, rect(WX0, YB, WX1, WY1), FLOOR, W_EAVE)
  walls(m.base, rect(WX0, YB, WX1, WY1), Z0, FLOOR)
  walls(m.trim, rect(WX0 - 0.05, YB + 0.07, WX1 + 0.05, WY1 + 0.05), W_EAVE - 0.35, W_EAVE)
  const yc = (YB + WY1) / 2, half = (WY1 - YB) / 2
  face(m.wall, [[WX0, YB, W_EAVE], [WX0, WY1, W_EAVE], [WX0, yc, W_RIDGE]], [-1, 0, 0])
  face(m.wall, [[WX1, YB, W_EAVE], [WX1, WY1, W_EAVE], [WX1, yc, W_RIDGE]], [1, 0, 0])
  const k = (W_RIDGE - W_EAVE) / half, oh = 0.35
  // the ridge runs along x; the front slope tucks under the main roof's eaves
  for (const s of [-1, 1]) {
    const ye = s < 0 ? YB : WY1 + oh
    face(m.roof, [[WX0 - oh, ye, W_EAVE - (s < 0 ? 0 : oh * k)], [WX1 + oh, ye, W_EAVE - (s < 0 ? 0 : oh * k)], [WX1 + oh, yc, W_RIDGE], [WX0 - oh, yc, W_RIDGE]], [0, s * k, 1])
  }
  // five French doors on the back, the canopy over the back door
  const ra: XY = [WX1, WY1], rb: XY = [WX0, WY1], L = WX1 - WX0
  for (let i = 0; i < 5; i++) french(m, ra, rb, (L * (i + 0.5)) / 5, det, 1.1)
  box(m.roof, WX0 + L / 2 - 1.4, WY1, FLOOR + 2.8, WX0 + L / 2 + 1.4, WY1 + 1.2, FLOOR + 2.95, 'b')
  // (the back steps and landing are under the map's terrain, which stands higher here than the real ground)
}

function build(det: boolean): Mat {
  const m: Mat = { wall: new Part(), trim: new Part(), roof: new Part(), shutter: new Part(), win: new Part(), base: new Part() }
  house(m, det)
  edinburgh(m, det)
  return m
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: finish('qe-clapboard', 0xf1efe6) },
    { part: m.trim, material: finish('qe-trim', 0xfbfaf6) },
    { part: m.roof, material: finish('qe-shingle', 0x5d4e47) },
    { part: m.shutter, material: finish('qe-green-shutter', 0x2f6a4f) },
    { part: m.win, material: PALETTE.window },
    { part: m.base, material: finish('qe-lava-stucco-base', 0x77716b) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Queen Emma Summer Palace', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: APEX,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
