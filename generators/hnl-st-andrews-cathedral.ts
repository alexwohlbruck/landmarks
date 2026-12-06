/**
 * The Cathedral Church of Saint Andrew, Queen Emma Square, Honolulu (begun
 * 1867, French Gothic Revival in sandstone; the Great West Window wall of
 * stained glass 1958) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-st-andrews-cathedral.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the cathedral's own axes: catalog bearing 59.3
 * (the nave's long walls run at 59.3 / 239.3 degrees). Model -y is the
 * Great West Window front (west-south-west), +y the apse; -x (north-north-
 * west) is the side with the bell tower, the cloister walk, Davies Hall and
 * the wing with the round end, which OSM draws as one building with the
 * cathedral.
 * Anchor = area centroid of OSM way/305088795: -157.8572700, 21.3099473.
 *
 * Identity, in order: the west front, a steep gable of dark stained glass
 * in a bronze grid between two square stone piers; the buff sandstone nave
 * with a clerestory of small lancets over lean-to aisles, under a steep
 * grey-brown metal roof; the tall square bell tower on the north side near
 * the east end, with paired belfry lancets, octagonal corner turrets and a
 * battlemented parapet; the polygonal apse, a low ambulatory with paired
 * lancets under a lean-to round an upper polygon with a conical roof. Then
 * the low cloister walk on the north side, Davies Hall's long gable and the
 * wing with its polygonal west bay (seen from Queen Emma Street).
 *
 * Evidence
 * - OSM way/305088795 (building=church, 41 nodes, 1549 m²) and its
 *   building:part way/1066216193 (Davies Hall, 1 level). Kennedy Hall
 *   (relation 11268910) and the school buildings stand apart and are not
 *   modelled.
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, flown 2020), 0.5 m grid, read in
 *   the model frame (about 2 m off OSM, which is followed). Above the
 *   ground (about 9.1 m abs.): aisle eaves 5.6 rising to 7.8, clerestory
 *   eaves 11.0, nave ridge 15.6 (a 45-degree roof on a 9.6 m nave);
 *   tower roof 27.3, corners 29.6; ambulatory eaves 6.2, the apse roof
 *   falling from the ridge from about 3.5 m short of the outline's end;
 *   Davies Hall eaves 5.1, ridge 8.7; the round-ended wing and the block
 *   east of Davies Hall eaves 4.7, ridges 6.5; cloister walk 3.4 / 4.7;
 *   vestry 4.4. The west porch reads 2-3 m.
 * - Photos (below) for the arrangement, windows, piers and colours: buff
 *   sandstone #cbbd9c, coping #ddd0b0, grey-brown standing-seam roof
 *   #74665e, bronze #5a534b, the great window's dark glass #34404a.
 *
 * Photos (all evidence):
 *  - Farragutful, "Cathedral Church of Saint Andrew - Honolulu 01-06",
 *    CC BY-SA 4.0
 *  - Cliff from Arlington, Virginia, "Cathedral Church of Saint Andrew"
 *    (2853710377, 2853710597, 2854544694) and "Front of Cathedral Church of
 *    Saint Andrew", CC BY 2.0
 *  - The Eloquent Peasant, "Cathedral of Saint Andrew.jpg", CC BY-SA 4.0
 *  - Xpixupload, "Honolulu's St. Andrew's Cathedral, from the Ewa side",
 *    public domain
 *
 * Estimated: window sizes and counts, the bay rhythm, the tower's stages
 * and turrets (from photos against the lidar heights), the porch gables on
 * the aisles (not in OSM), the cloister arcade and the halls' windows.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { cap, inset, lathe, onWall, walls, type XY } from './chi-aon-center'

const ID = 'hnl-st-andrews-cathedral'
const ANCHOR: [number, number] = [21.3099473, -157.85727]
const BEARING = 59.3

type Mat = { stone: Part; coping: Part; roof: Part; win: Part; great: Part; bronze: Part }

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
/** A gabled block: walls z0..ze, ridge zr along x or y, overhang oh. */
function gable(m: Mat, x0: number, y0: number, x1: number, y1: number, z0: number, ze: number, zr: number, alongY: boolean, oh = 0.3, ends = 'ab') {
  walls(m.stone, rect(x0, y0, x1, y1), z0, ze)
  const k = alongY ? (zr - ze) / ((x1 - x0) / 2) : (zr - ze) / ((y1 - y0) / 2)
  const zo = ze - oh * k
  if (alongY) {
    const xc = (x0 + x1) / 2
    if (ends.includes('a')) face(m.stone, [[x0, y0, ze], [x1, y0, ze], [xc, y0, zr]], [0, -1, 0])
    if (ends.includes('b')) face(m.stone, [[x0, y1, ze], [x1, y1, ze], [xc, y1, zr]], [0, 1, 0])
    for (const s of [-1, 1]) {
      const xe = s < 0 ? x0 - oh : x1 + oh
      const pts: V3[] = [[xe, y0 - oh, zo], [xe, y1 + oh, zo], [xc, y1 + oh, zr + 0.02], [xc, y0 - oh, zr + 0.02]]
      face(m.roof, pts, [s * k, 0, 1]); face(m.roof, pts.map(([x, y, z]) => [x, y, z - 0.08] as V3), [-s * k, 0, -1])
    }
  } else {
    const yc = (y0 + y1) / 2
    if (ends.includes('a')) face(m.stone, [[x0, y0, ze], [x0, y1, ze], [x0, yc, zr]], [-1, 0, 0])
    if (ends.includes('b')) face(m.stone, [[x1, y0, ze], [x1, y1, ze], [x1, yc, zr]], [1, 0, 0])
    for (const s of [-1, 1]) {
      const ye = s < 0 ? y0 - oh : y1 + oh
      const pts: V3[] = [[x0 - oh, ye, zo], [x1 + oh, ye, zo], [x1 + oh, yc, zr + 0.02], [x0 - oh, yc, zr + 0.02]]
      face(m.roof, pts, [0, s * k, 1]); face(m.roof, pts.map(([x, y, z]) => [x, y, z - 0.08] as V3), [0, -s * k, -1])
    }
  }
}

// ---- heights above the ground (lidar) ----
const Z0 = -1.0 // the walls run below the ground: the drawn terrain varies by a metre
const AISLE_E = 5.6, AISLE_T = 7.8
const CLER = 11.0, RIDGE = 15.6
const AMB_E = 6.2
const T_ROOF = 27.3, T_PAR = 28.3, T_TUR = 29.6
// ---- plan (OSM) ----
const AX0 = 3.5, AX1 = 21.8 // the aisles' outer walls
const CX0 = AX0 + 4.45, CX1 = AX1 - 4.4, XC = (CX0 + CX1) / 2 // the clerestory walls
const YW = -26.1 // the west front
const YS = 12 // the apse ring is closed across the nave here (hidden)
const APSE: XY[] = [[AX1, YS], [AX1, 17.86], [20.03, 23.09], [15.11, 26.58], [9.98, 26.72], [5.02, 23.26], [3.12, 17.81], [AX0, YS]]
const INNER = inset(APSE, 4.4)
const TX0 = -4.7, TX1 = 3.1, TY0 = 5.6, TY1 = 12.5 // the tower
const BAYS = 10, BAY = (17.6 - YW) / BAYS
const PORCH = [YW + BAY * 1.0, YW + BAY * 2.0] // the gabled porches on the aisles

function nave(m: Mat, det: boolean) {
  const yE1 = INNER[1][1], yE0 = INNER[6][1], yA = (yE0 + yE1) / 2
  // the aisles: outer walls, west ends, lean-to roofs
  for (const s of [-1, 1]) {
    const xo = s < 0 ? AX0 : AX1, xi = s < 0 ? CX0 : CX1, ye = s < 0 ? 17.81 : 17.86, yi = s < 0 ? yE0 : yE1
    const a: XY = s < 0 ? [xo, ye] : [xo, YW], b: XY = s < 0 ? [xo, YW] : [xo, ye]
    seg(m.stone, a, b, Z0, AISLE_E)
    face(m.stone, [[xo, YW, Z0], [xi, YW, Z0], [xi, YW, AISLE_T], [xo, YW, AISLE_E]], [0, -1, 0])
    const oh = 0.35, k = (AISLE_T - AISLE_E) / Math.abs(xi - xo), xe = xo + s * oh
    const pts: V3[] = [[xe, YW - oh, AISLE_E - oh * k], [xe, ye, AISLE_E - oh * k], [xi, yi, AISLE_T + 0.05], [xi, YW - oh, AISLE_T + 0.05]]
    face(m.roof, pts, [s * k, 0, 1]); face(m.roof, pts.map(([x, y, z]) => [x, y, z - 0.08] as V3), [-s * k, 0, -1])
    // the clerestory wall over the aisle roof
    const c0: XY = s < 0 ? [xi, yi] : [xi, YW], c1: XY = s < 0 ? [xi, YW] : [xi, yi]
    seg(m.stone, c0, c1, AISLE_T - 0.3, CLER)
    // windows: aisle lancets and buttresses, clerestory triplets
    const L = onWall(a, b).L
    for (let i = 0; i < BAYS; i++) {
      const y = YW + BAY * (i + 0.5)
      const sa = s < 0 ? ye - y : y - YW
      const sc = s < 0 ? yi - y : y - YW
      if (i === 1) {
        // the gabled porch: pointed door, gable over the aisle eaves
        const y0 = PORCH[0] + 0.3, y1 = PORCH[1] - 0.3, yc = (y0 + y1) / 2
        lancet(m.bronze, a, b, sa, 1.6, 0, 2.4, 0.12, det ? 4 : 2) // proud of the plinth band
        face(m.stone, [[xo, y0, AISLE_E], [xo, y1, AISLE_E], [xo, yc, 8.4]], [s, 0, 0])
        const kk = (8.4 - AISLE_E) / ((y1 - y0) / 2)
        for (const t of [-1, 1]) {
          const yy = t < 0 ? y0 - 0.25 : y1 + 0.25
          const q: V3[] = [[xo + s * 0.25, yy, AISLE_E - 0.25 * kk], [xi, yy, AISLE_E - 0.25 * kk], [xi, yc, 8.42], [xo + s * 0.25, yc, 8.42]]
          face(m.roof, q, [0, t * kk, 1])
        }
        if (det) lancet(m.win, a, b, sa, 0.5, 5.9, 6.6, 0.04, 3)
      } else if (sa < L - 0.5 && !(s < 0 && y > -2.2 && y < 13)) {
        lancet(m.win, a, b, sa, 1.0, 1.4, 3.5, 0.04, det ? 4 : 2)
        if (det) for (const d of [-0.25, 0.25]) pane(m.coping, a, b, sa + d - 0.03, sa + d + 0.03, 1.4, 3.6, 0.12)
      }
      for (const d of [-0.9, 0, 0.9]) lancet(m.win, c0, c1, sc + d, 0.5, 8.3, 9.4, 0.04, det ? 3 : 1)
      if (det) pane(m.coping, c0, c1, sc - 1.35, sc + 1.35, 8.15, 8.3, 0.08)
      // buttresses between the bays
      if (i > 0 && !(s < 0 && YW + BAY * i > -2 && YW + BAY * i < 13)) {
        const sb = s < 0 ? ye - (YW + BAY * i) : BAY * i
        wbox(m.stone, a, b, sb - 0.35, sb + 0.35, 0.55, Z0, 4.6)
        if (det) wbox(m.coping, a, b, sb - 0.4, sb + 0.4, 0.6, 4.6, 4.8)
      }
    }
    if (det) {
      seg(m.coping, s < 0 ? [xo - 0.08, ye] : [xo + 0.08, YW - 0.08], s < 0 ? [xo - 0.08, YW - 0.08] : [xo + 0.08, ye], AISLE_E - 0.3, AISLE_E)
      seg(m.coping, s < 0 ? [xo - 0.06, ye] : [xo + 0.06, YW], s < 0 ? [xo - 0.06, YW] : [xo + 0.06, ye], Z0, 0.5)
    }
  }
  // the nave roof, running into the apse's cone at yA
  const oh = 0.35, k = (RIDGE - CLER) / (XC - CX0)
  for (const s of [-1, 1]) {
    const xe = s < 0 ? CX0 - oh : CX1 + oh, ye = s < 0 ? INNER[6][1] : INNER[1][1]
    const pts: V3[] = [[xe, YW - 0.45, CLER - oh * k], [xe, ye, CLER - oh * k], [XC, yA, RIDGE + 0.02], [XC, YW - 0.45, RIDGE + 0.02]]
    face(m.roof, pts, [s * k, 0, 1]); face(m.roof, pts.map(([x, y, z]) => [x, y, z - 0.08] as V3), [-s * k, 0, -1])
  }
  if (det) for (const s of [-1, 1]) seg(m.coping, s < 0 ? [CX0 - 0.1, INNER[6][1]] : [CX1 + 0.1, YW], s < 0 ? [CX0 - 0.1, YW] : [CX1 + 0.1, INNER[1][1]], CLER - 0.3, CLER)
  return yA
}

function apse(m: Mat, det: boolean, yA: number) {
  // the ambulatory: walls on the outline, a lean-to up to the upper polygon
  for (let i = 1; i < 6; i++) {
    const a = APSE[i], b = APSE[i + 1], ia = INNER[i], ib = INNER[i + 1]
    seg(m.stone, a, b, Z0, AMB_E)
    const oA = inset([APSE[i - 1], a, b, APSE[(i + 2) % APSE.length]], -0.35)
    face(m.roof, [[oA[1][0], oA[1][1], AMB_E - 0.2], [oA[2][0], oA[2][1], AMB_E - 0.2], [ib[0], ib[1], 8.05], [ia[0], ia[1], 8.05]], [0, 0, 1])
    // paired lancets under a hood, buttresses at the angles
    const { L } = onWall(a, b)
    for (const d of [-0.55, 0.55]) lancet(m.win, a, b, L / 2 + d, 0.8, 1.6, 3.6, 0.12, det ? 4 : 2) // in front of the hood
    if (det) {
      lancet(m.coping, a, b, L / 2, 2.6, 1.45, 3.45, 0.06, 4)
      wbox(m.stone, a, b, -0.35, 0.35, 0.55, Z0, 4.8)
    }
    // the upper polygon with one lancet a face
    seg(m.stone, ia, ib, 7.6, CLER)
    lancet(m.win, ia, ib, onWall(ia, ib).L / 2, 0.55, 8.6, 9.7, 0.04, det ? 3 : 1)
    face(m.roof, [[ia[0] + (ia[0] - XC) * 0.07, ia[1] + (ia[1] - yA) * 0.07, CLER - 0.3], [ib[0] + (ib[0] - XC) * 0.07, ib[1] + (ib[1] - yA) * 0.07, CLER - 0.3], [XC, yA, RIDGE + 0.02]], [0, 0, 1])
  }
  if (det) wbox(m.stone, APSE[1], APSE[2], -0.35, 0.35, 0.55, Z0, 4.8)
}

function westFront(m: Mat, det: boolean) {
  const y = YW - 0.25
  // the glass gable between the piers
  face(m.great, [[CX0, y, Z0], [CX1, y, Z0], [CX1, y, CLER], [XC, y, RIDGE], [CX0, y, CLER]], [0, -1, 0])
  // its bronze grid: mullions, transoms and the raking frame
  const nm = 10, w = (CX1 - CX0) / nm
  for (let i = 0; i <= nm; i++) {
    const x = CX0 + w * i, top = CLER + (RIDGE - CLER) * (1 - Math.abs(x - XC) / (XC - CX0))
    const t = i === 0 || i === nm ? 0.22 : 0.07
    if (t) box(m.bronze, x - t, y - 0.12, 3.1, x + t, y, top, 'bt')
  }
  for (const z of det ? [3.1, 5.0, 7.0, 9.0, 11.0] : [3.1, 7.0]) box(m.bronze, CX0, y - 0.12, z - 0.08, CX1, y, z + 0.08, 'b')
  if (det) box(m.bronze, CX0, y - 0.18, 3.1, CX1, y, 4.2, 'b') // the band of carved apostles
  for (const s of [-1, 1]) {
    const x1 = s < 0 ? CX0 : CX1
    face(m.bronze, [[x1, y - 0.15, CLER], [XC, y - 0.15, RIDGE], [XC, y - 0.15, RIDGE + 0.35], [x1, y - 0.15, CLER + 0.35]], [0, -1, 0])
  }
  // the cross
  box(m.bronze, XC - 0.08, y - 0.1, RIDGE + 0.3, XC + 0.08, y + 0.06, RIDGE + 2.0, 'b')
  box(m.bronze, XC - 0.55, y - 0.1, RIDGE + 1.25, XC + 0.55, y + 0.06, RIDGE + 1.4, 'b')
  // the square stone piers either side, to above the clerestory eaves
  for (const [x0, x1] of [[CX0 - 1.4, CX0], [CX1, CX1 + 1.4]]) {
    box(m.stone, x0, YW - 0.6, Z0, x1, YW + 1.0, 11.8, 'bn')
    box(m.coping, x0 - 0.08, YW - 0.68, 11.8, x1 + 0.08, YW + 1.0, 12.15, 'bn')
  }
  // the low glazed porch with the doors
  const P0 = 8.03, P1 = 16.95, PY = -28.6
  box(m.great, P0, PY, Z0, P1, YW, 3.0, 'bnt')
  box(m.bronze, P0 - 0.1, PY - 0.1, 3.0, P1 + 0.1, YW - 0.25, 3.35, 'bn')
  pane(m.bronze, [P0, PY], [P1, PY], (P1 - P0) / 2 - 1.3, (P1 - P0) / 2 + 1.3, 0, 2.6, 0.03)
  if (det) for (const x of [P0 + 1.5, P0 + 3.0, P1 - 3.0, P1 - 1.5]) box(m.bronze, x - 0.06, PY - 0.06, 0, x + 0.06, PY, 3.0, 'bnt')
}

function tower(m: Mat, det: boolean) {
  const r = rect(TX0, TY0, TX1, TY1)
  walls(m.stone, r, Z0, T_ROOF)
  // the parapet with its battlements, the flat roof inside
  const po = inset(r, -0.15), pi = inset(r, 0.45)
  walls(m.stone, po, T_ROOF - 0.6, T_PAR - 0.5)
  if (det) {
    walls(m.stone, [...pi].reverse(), T_ROOF, T_PAR - 0.5)
    for (let i = 0; i < 4; i++) face(m.coping, [[po[i][0], po[i][1], T_PAR - 0.5], [po[(i + 1) % 4][0], po[(i + 1) % 4][1], T_PAR - 0.5], [pi[(i + 1) % 4][0], pi[(i + 1) % 4][1], T_PAR - 0.5], [pi[i][0], pi[i][1], T_PAR - 0.5]], [0, 0, 1])
    cap(m.roof, pi, T_ROOF)
    for (let i = 0; i < 4; i++) {
      const a = po[i], b = po[(i + 1) % 4], { L, P } = onWall(a, b)
      const n = Math.round(L / 1.1)
      for (let j = 1; j < n - 1; j += 2) {
        const s0 = (L * j) / n, s1 = (L * (j + 1)) / n
        prism(m.stone, [P(s0, 0), P(s1, 0), P(s1, 0, -0.6), P(s0, 0, -0.6)].map(([x, y]) => [x, y] as XY), T_PAR - 0.5, T_PAR)
      }
    }
  } else cap(m.coping, po, T_PAR - 0.5)
  walls(m.coping, inset(r, -0.1), 16.6, 17.0)
  walls(m.coping, inset(r, -0.08), 9.8, 10.1)
  // a lancet a face below, paired tall belfry lancets above
  for (let i = 0; i < 4; i++) {
    const a = r[i], b = r[(i + 1) % 4], { L } = onWall(a, b)
    if (i !== 1) for (const d of [-0.5, 0.5]) lancet(m.win, a, b, L / 2 + d, 0.6, 11.4, 13.8, 0.04, det ? 3 : 1)
    for (const d of [-1.05, 1.05]) {
      lancet(m.bronze, a, b, L / 2 + d, 1.15, 18.2, 23.6, 0.04, det ? 4 : 2)
      if (det) pane(m.coping, a, b, L / 2 + d - 0.04, L / 2 + d + 0.04, 18.2, 24.4, 0.12)
    }
  }
  // octagonal corner turrets on buttresses
  for (const [x, y] of r) {
    const sx = x < 0 ? -1 : 1, sy = y < 9 ? -1 : 1
    box(m.stone, x - 0.75 + sx * 0.35, y - 0.75 + sy * 0.35, Z0, x + 0.75 + sx * 0.35, y + 0.75 + sy * 0.35, 15.0, 'b')
    const cx = x + sx * 0.25, cy = y + sy * 0.25
    if (det) {
      lathe(m.stone, cx, cy, [[0.85, 15.0], [0.85, T_TUR - 0.6], [1.0, T_TUR - 0.6], [1.0, T_TUR]], 8, Math.PI / 8)
      lathe(m.coping, cx, cy, [[1.0, T_TUR], [0.6, T_TUR + 0.01], [0.01, T_TUR + 0.6]], 8, Math.PI / 8)
    } else {
      lathe(m.stone, cx, cy, [[0.85, 15.0], [0.85, T_TUR], [0.01, T_TUR + 0.6]], 8, Math.PI / 8)
    }
  }
}

function north(m: Mat, det: boolean) {
  // the vestry between the tower and the cloister
  box(m.stone, -2.8, 1.65, Z0, AX0, TY0, 4.4, 'ben') // its north face is inside the tower
  cap(m.roof, rect(-2.6, 1.85, AX0, TY0), 4.45)
  box(m.coping, -2.85, 1.6, 4.1, AX0, TY0, 4.6, 'bent')
  lancet(m.win, [-2.8, TY0], [-2.8, 1.65], 1.95, 0.7, 1.3, 2.7, 0.04, det ? 3 : 1)
  // the cloister walk: an arcade under a low gable
  const CW0 = -17.6, CY0 = -1.5, CY1 = 1.65
  gable(m, CW0, CY0, AX0, CY1, Z0, 3.4, 4.7, false, 0.35, '')
  for (const [a, b] of [[[CW0, CY0], [AX0, CY0]], [[AX0, CY1], [CW0, CY1]]] as [XY, XY][]) {
    const L = onWall(a, b).L, n = Math.floor(L / 2.6)
    for (let j = 0; j < n; j++) arch(m.bronze, a, b, (L * (j + 0.5)) / n, 1.7, 0, 1.9, 0.04, det ? 6 : 2)
  }
  // Davies Hall: a long gable along y, a porch at its west end
  const D0 = -26.8, D1 = -17.6, DY0 = -14.7, DY1 = 14.3
  gable(m, D0, DY0, D1, DY1, Z0, 5.1, 8.7, true, 0.35)
  for (const [a, b] of [[[D1, DY0], [D1, DY1]], [[D0, DY1], [D0, DY0]]] as [XY, XY][]) {
    const L = onWall(a, b).L
    for (let j = 0; j < 7; j++) {
      const s = (L * (j + 0.5)) / 7
      const y = a[1] + ((b[1] - a[1]) * s) / L
      if (a[0] === D1 ? y > -2.2 && y < 8.2 : y > -1.8 && y < 8.9) continue // the cloister and the wings
      for (const d of [-0.35, 0.35]) lancet(m.win, a, b, s + d, 0.5, 1.5, 3.4, 0.04, det ? 3 : 1)
    }
  }
  for (const [a, b] of [[[D0, DY0], [D1, DY0]], [[D1, DY1], [D0, DY1]]] as [XY, XY][]) {
    for (const d of [-0.9, 0.9]) lancet(m.win, a, b, 4.6 + d, 0.9, 3.0, 5.0, 0.04, det ? 3 : 1)
  }
  gable(m, -23.7, -16.76, -20.9, DY0, Z0, 3.0, 4.4, true, 0.2, 'a')
  lancet(m.bronze, [-23.7, -16.76], [-20.9, -16.76], 1.4, 1.3, 0, 1.9, 0.04, det ? 3 : 1)
  // the block east of Davies Hall, gabled along x
  gable(m, D1, 1.65, -11.8, 7.7, Z0, 4.7, 6.4, false, 0.3, 'b')
  for (const d of [-0.5, 0.5]) lancet(m.win, [-11.8, 1.65], [-11.8, 7.7], 3.0 + d, 0.6, 1.5, 3.3, 0.04, det ? 3 : 1)
  // the wing west of Davies Hall, gabled along x, its polygonal west bay
  const WX = -38.8
  gable(m, WX, -1.31, D0, 8.41, Z0, 4.7, 6.5, false, 0.3, 'a')
  for (const [a, b] of [[[D0, -1.31], [WX, -1.31]].reverse(), [[D0, 8.41], [WX, 8.41]]] as [XY, XY][]) {
    const L = onWall(a, b).L
    for (let j = 0; j < 4; j++) lancet(m.win, a, b, (L * (j + 0.5)) / 4, 0.7, 1.4, 3.1, 0.04, det ? 3 : 1)
  }
  lancet(m.win, [WX, 8.41], [WX, -1.31], 4.86, 0.5, 4.3, 5.1, 0.04, det ? 3 : 1)
  const BAY: XY[] = [[WX, 1.03], [-40.59, 1.02], [-42.59, 2.63], [-43.52, 4.19], [-43.48, 5.33], [-42.65, 7.08], [-40.81, 8.41], [WX, 8.41]]
  // (the ring runs clockwise: walk it backwards for outward faces)
  const ring = [...BAY].reverse()
  walls(m.stone, ring.slice(0, ring.length), Z0, 3.6)
  const apex: V3 = [WX + 0.2, 4.72, 4.9]
  const eav = inset(ring, -0.3)
  for (let i = 0; i < ring.length - 1; i++) {
    face(m.roof, [[eav[i][0], eav[i][1], 3.45], [eav[i + 1][0], eav[i + 1][1], 3.45], apex], [0, 0, 1])
    const a = ring[i], b = ring[i + 1], { L } = onWall(a, b)
    if (L > 1.5) lancet(m.win, a, b, L / 2, 0.7, 1.2, 2.6, 0.04, det ? 3 : 1)
  }
}

function build(det: boolean): Mat {
  const m: Mat = { stone: new Part(), coping: new Part(), roof: new Part(), win: new Part(), great: new Part(), bronze: new Part() }
  const yA = nave(m, det)
  apse(m, det, yA)
  westFront(m, det)
  tower(m, det)
  north(m, det)
  return m
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.stone, material: finish('sac-sandstone', 0xcbbd9c) },
    { part: m.coping, material: finish('sac-coping', 0xddd0b0) },
    { part: m.roof, material: finish('sac-metal-roof', 0x74665e, 0.6) },
    { part: m.win, material: PALETTE.window },
    { part: m.great, material: windowVariant(2, 0x34404a) },
    { part: m.bronze, material: finish('sac-bronze', 0x5a534b, 0.6) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb("St Andrew's Cathedral", parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: T_TUR + 0.6,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
