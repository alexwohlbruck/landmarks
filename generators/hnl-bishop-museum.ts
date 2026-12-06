/**
 * Bishop Museum, Hawaiian Hall and the Main Building it is joined to (Polynesian
 * Hall, 1889-94, its tower and the link with the arched porch; Hawaiian Hall,
 * 1898-1903), Bernice Street, Kalihi, Honolulu: Richardsonian Romanesque in
 * dark blue-grey basalt with grey metal roofs. Original procedural geometry,
 * CC0-1.0, no textures.
 * bun generators/hnl-bishop-museum.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the building's own axes: catalog bearing 73.1 (the
 * outline's walls run at 73.1 / 163.1 degrees). Model +x (163.1, south-
 * south-east) is the front on the Great Lawn, which HABS calls north-east;
 * Hawaiian Hall is the +y end, Polynesian Hall the -y end.
 * Anchor = area centroid of OSM way/832411386: -157.8709391, 21.3332221.
 *
 * Identity, in order: Hawaiian Hall, a tall dark stone block of three storeys
 * over a basement with a corbelled cornice, a hipped grey metal roof with a
 * flat railed deck and stepped stone dormer gables (two on the lawn end, two
 * on each long side); Polynesian Hall's tower block on the lawn with a steep
 * gable before a pyramid roof and the double-arched entrance porch at its
 * foot; the lower hipped link between them; Polynesian Hall's hipped body
 * and its gabled south pavilion behind.
 *
 * Evidence
 * - OSM way/832411386 (building=civic, "Hawaiian Hall", 15 nodes, 1413 m²):
 *   one outline round the whole Main Building. The museum grounds are
 *   way/360437606 (tourism=museum), not a building. Freestanding and not
 *   modelled: the Castle Building (way/832411389, 8 m west), way/360437611
 *   (3-5 m north, unnamed), the Jabulka Pavilion (way/832411385) and Bishop
 *   Hall (way/360437601), Paki Hall (way/360437598).
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, flown 2020), 0.5 m grid, read in the
 *   model frame (about 3.5 m off OSM along y, which is followed). Above the
 *   lawn-side ground (about 24.3 m abs.; the ground rises 1 m to the back):
 *   Hawaiian Hall's eaves about 12.6, its flat roof deck 17.6 over 22 x 8 m,
 *   a skylight 18.6; the tower's apex 18.8; Polynesian Hall's ridge 16.1,
 *   eaves about 10.5; the link 14.0; the south pavilion about 10.5.
 * - HABS HI-26 photographs (Jack E. Boucher, 1966): front, porch, south-east
 *   and north-west elevations, for the arrangement, bays and gables. Colours
 *   from the colour photos: basalt #4f4a47, dressed trim #6c645d, light grey metal roof
 *   #a4a6a3 (HABS 4-1, 4-2), dark wood #4a3527.
 *
 * Photos (all evidence):
 *  - HABS HI,2-HONLU,4-1 to 4-5 (Bishop Museum, Main Building), public domain
 *  - Cliff from Arlington, Virginia, "Bernice Pauahi Bishop Museum
 *    (2853435305)", CC BY 2.0
 *  - Joel Bradshaw, "BPBishopMuseum-Hawaiianhall-frontend.JPG", public domain
 *
 * Estimated: window counts and sizes, the gables' sizes, the porch, the
 * tower's footprint inside the outline, the split between the halls (OSM
 * has no parts), and the -x end of Hawaiian Hall (drawn like the lawn end).
 * The roofs are standing-seam metal in every photo, not red tile.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, inset, onWall, walls, type XY } from './chi-aon-center'

const ID = 'hnl-bishop-museum'
const ANCHOR: [number, number] = [21.3332221, -157.8709391]
const BEARING = 73.1

type Mat = { wall: Part; trim: Part; roof: Part; win: Part; wood: Part }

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

/** A hipped roof on rectangle x0..x1, y0..y1: eaves ze, top zr, pitch k; a flat deck or a ridge on top. */
function hip(m: Mat, x0: number, y0: number, x1: number, y1: number, ze: number, zr: number, k: number, oh = 0.4) {
  const w = x1 - x0, h = y1 - y0
  const d = Math.min((zr - ze) / k, Math.min(w, h) / 2 - 0.001), zt = ze + d * k
  const O = rect(x0 - oh, y0 - oh, x1 + oh, y1 + oh), I = rect(x0 + d, y0 + d, x1 - d, y1 - d), zo = ze - oh * k
  for (let i = 0; i < 4; i++) {
    const a = O[i], b = O[(i + 1) % 4], c = I[(i + 1) % 4], e = I[i]
    const n: V3 = [b[1] - a[1], a[0] - b[0], 0], l = Math.hypot(n[0], n[1])
    face(m.roof, [[a[0], a[1], zo], [b[0], b[1], zo], [c[0], c[1], zt], [e[0], e[1], zt]], [(n[0] / l) * k, (n[1] / l) * k, 1])
    face(m.trim, [[a[0], a[1], zo - 0.01], [b[0], b[1], zo - 0.01], [c[0], c[1], zt - 0.3], [e[0], e[1], zt - 0.3]], [-n[0], -n[1], -1])
  }
  if (d < Math.min(w, h) / 2 - 0.01) face(m.roof, I.map(([x, y]) => [x, y, zt] as V3), [0, 0, 1])
  return I
}
/** A stepped stone dormer gable on wall a→b at s (width wd): eaves ze to apex zt, roofed back d metres. */
function dormer(m: Mat, a: XY, b: XY, s: number, wd: number, ze: number, zt: number, d: number, det: boolean) {
  const { P, n, u } = onWall(a, b)
  const h = wd / 2, step = 0.45
  const pts: V3[] = [P(s - h, ze - 0.8, 0.02), P(s + h, ze - 0.8, 0.02), P(s + h, ze + 0.5, 0.02)]
  pts.push(P(s + h - step, ze + 0.5, 0.02))
  pts.push(P(s, zt, 0.02))
  pts.push(P(s - h + step, ze + 0.5, 0.02))
  pts.push(P(s - h, ze + 0.5, 0.02))
  face(m.wall, pts, [n[0], n[1], 0])
  // the coping on the rakes
  for (const t of [-1, 1]) {
    const e0 = P(s + t * (h - step), ze + 0.5, 0.06), e1 = P(s, zt, 0.06)
    face(m.trim, [e0, e1, [e1[0], e1[1], e1[2] + 0.3], [e0[0], e0[1], e0[2] + 0.3]], [n[0], n[1], 0])
    // the roof behind
    const r0 = P(s + t * (h - step), ze + 0.5, 0), r1 = P(s, zt, 0)
    const back = (q: V3): V3 => [q[0] - n[0] * d, q[1] - n[1] * d, q[2]]
    face(m.roof, [r0, back(r0), back(r1), r1], [t * u[0], t * u[1], 1.2])
  }
  // windows: a pair below, a round one in the gable
  for (const dd of [-0.55, 0.55]) pane(m.win, a, b, s + dd - 0.35, s + dd + 0.35, ze - 0.4, ze + 0.5, 0.05)
  if (det) {
    const c: V3[] = []
    for (let i = 0; i < 8; i++) { const t = (2 * Math.PI * i) / 8; c.push(P(s + 0.32 * Math.cos(t), (ze + zt) / 2 + 0.55 + 0.32 * Math.sin(t), 0.05)) }
    face(m.win, c, [n[0], n[1], 0])
  }
}
/** Windows in bays along wall a→b, floors given by [sill, head]; pairs of panes with a mullion. */
function bays(m: Mat, a: XY, b: XY, n: number, floors: [number, number][], wd: number, det: boolean, skip: (s: number) => boolean = () => false) {
  const { L } = onWall(a, b)
  for (let i = 0; i < n; i++) {
    const s = (L * (i + 0.5)) / n
    if (skip(s)) continue
    for (const [z0, z1] of floors) {
      pane(m.win, a, b, s - wd / 2, s + wd / 2, z0, z1)
      if (det) {
        pane(m.trim, a, b, s - wd / 2 - 0.12, s + wd / 2 + 0.12, z0 - 0.18, z0, 0.08)
        pane(m.trim, a, b, s - 0.05, s + 0.05, z0, z1, 0.07)
      }
    }
  }
}

// ---- heights above the lawn-side ground (lidar) ----
const Z0 = -1.6 // the ground rises a metre to the back: walls run below it
const HH_E = 12.6, HH_TOP = 17.6
const LINK_E = 10.5, LINK_TOP = 14.0
const PH_E = 10.5, PH_TOP = 16.1
const TW_E = 14.0, TW_TOP = 18.8
const PV_E = 7.6, PV_TOP = 10.5
// ---- plan (OSM) ----
const HX0 = -15.24, HX1 = 17.05, HY0 = 4.6, HY1 = 22.9 // Hawaiian Hall
const LX1 = 11.72 // the link's lawn front, y -4.62..4.6
const PX0 = -15.3, PX1 = 15.2, PY0 = -24.5 // Polynesian Hall
const TX0 = 5.2, TY0 = -15.5, TY1 = -4.62 // the tower block's wing (to the lawn front PX1)
const QX0 = 7.4, QY0 = -13.6, QY1 = -5.4 // the tower itself

function hawaiian(m: Mat, det: boolean) {
  walls(m.wall, rect(HX0, HY0, HX1, HY1), Z0, HH_E)
  walls(m.trim, rect(HX0 - 0.1, HY0 - 0.1, HX1 + 0.1, HY1 + 0.1), Z0, 0.4)
  walls(m.trim, rect(HX0 - 0.3, HY0 - 0.3, HX1 + 0.3, HY1 + 0.3), HH_E - 0.7, HH_E)
  cap(m.trim, rect(HX0 - 0.3, HY0 - 0.3, HX1 + 0.3, HY1 + 0.3), HH_E - 0.7, false)
  if (det) walls(m.trim, rect(HX0 - 0.08, HY0 - 0.08, HX1 + 0.08, HY1 + 0.08), 1.9, 2.1)
  const I = hip(m, HX0, HY0, HX1, HY1, HH_E, HH_TOP, 1.0, 0.45)
  // the railing round the deck, the skylight
  if (det) walls(m.trim, inset(I, 0.15), HH_TOP, HH_TOP + 0.9)
  box(m.win, -4, 11.6, HH_TOP, 8, 14.2, HH_TOP + 1.0, 'b')
  // windows: basement, three floors; the lawn end has three bays, the long sides six
  const F: [number, number][] = [[0.5, 1.5], [2.6, 4.9], [5.9, 8.3], [9.2, 11.3]]
  const lawn: [XY, XY] = [[HX1, HY0], [HX1, HY1]], back: [XY, XY] = [[HX0, HY1], [HX0, HY0]]
  const north: [XY, XY] = [[HX1, HY1], [HX0, HY1]], southS: [XY, XY] = [[HX0, HY0], [HX1, HY0]]
  bays(m, ...lawn, 3, F, 1.6, det)
  bays(m, ...back, 3, F, 1.6, det)
  bays(m, ...north, 6, F, 1.5, det)
  bays(m, ...southS, 6, F.slice(2), 1.5, det, (s) => s < LX1 - HX0 + 0.5 && s > 0) // over the link's roof only the top floors
  // the dormer gables
  for (const [a, b] of [lawn, back]) for (const s of [4.6, 13.7]) dormer(m, a, b, s, 6.0, HH_E, HH_E + 4.2, 3.0, det)
  for (const s of [4.2, 28.1]) dormer(m, ...north, s, 6.0, HH_E, HH_E + 4.2, 3.0, det)
}

function link(m: Mat, det: boolean) {
  walls(m.wall, rect(PX0, TY1, LX1, HY0), Z0, LINK_E)
  walls(m.trim, rect(PX0 - 0.2, TY1 + 0.07, LX1 + 0.2, HY0 - 0.07), LINK_E - 0.5, LINK_E)
  hip(m, PX0, TY1, LX1, HY0, LINK_E, LINK_TOP, 0.9, 0.35)
  const F: [number, number][] = [[2.4, 4.6], [5.8, 8.6]]
  bays(m, [LX1, TY1], [LX1, HY0], 3, F, 1.2, det)
  bays(m, [PX0, HY0], [PX0, TY1], 3, F, 1.2, det)
}

function polynesian(m: Mat, det: boolean) {
  // the main body, west of the tower block and the pavilion
  walls(m.wall, rect(PX0, PY0, TX0, TY1), Z0, PH_E)
  walls(m.trim, rect(PX0 - 0.25, PY0 - 0.25, TX0 - 0.07, TY1 - 0.07), PH_E - 0.5, PH_E)
  hip(m, PX0, PY0, TX0, TY1, PH_E, PH_TOP, 1.0, 0.4)
  const F: [number, number][] = [[2.2, 4.4], [5.6, 8.4]]
  for (const [a, b, n] of [[[PX0, TY1], [PX0, PY0], 4], [[PX0, PY0], [TX0, PY0], 4]] as [XY, XY, number][]) {
    const { L } = onWall(a, b)
    for (let i = 0; i < n; i++) {
      const s = (L * (i + 0.5)) / n
      for (const [z0, z1] of F) { arch(m.win, a, b, s - 0.55, 0.8, z0, z1 - 0.4, 0.04, det ? 6 : 2); arch(m.win, a, b, s + 0.55, 0.8, z0, z1 - 0.4, 0.04, det ? 6 : 2) }
    }
  }
  // the gabled south pavilion behind the tower
  const pa: XY = [TX0, PY0], pb: XY = [PX1, PY0]
  walls(m.wall, rect(TX0, PY0, PX1, TY0), Z0, PV_E)
  face(m.wall, [[TX0, PY0, PV_E], [PX1, PY0, PV_E], [(TX0 + PX1) / 2, PY0, PV_TOP]], [0, -1, 0])
  const k = (PV_TOP - PV_E) / ((PX1 - TX0) / 2)
  for (const s of [-1, 1]) {
    const xe = s < 0 ? TX0 - 0.35 : PX1 + 0.35, xc = (TX0 + PX1) / 2
    face(m.roof, [[xe, PY0 - 0.35, PV_E - 0.35 * k], [xe, TY0, PV_E - 0.35 * k], [xc, TY0, PV_TOP], [xc, PY0 - 0.35, PV_TOP]], [s * k, 0, 1])
  }
  for (const d of [-1.5, 0, 1.5]) arch(m.wood, pa, pb, (PX1 - TX0) / 2 + d, 1.0, 4.6, 6.8, 0.04, det ? 6 : 2)
  for (const d of [-2.5, 2.5]) arch(m.win, pa, pb, (PX1 - TX0) / 2 + d, 1.0, 1.4, 3.4, 0.04, det ? 6 : 2)
  bays(m, [PX1, PY0], [PX1, TY0], 2, [[1.4, 3.6], [4.4, 6.4]], 1.0, det)
}

function tower(m: Mat, det: boolean) {
  walls(m.wall, rect(TX0, TY0, PX1, TY1), Z0, LINK_E)
  walls(m.trim, rect(TX0 + 0.07, TY0 - 0.2, PX1 + 0.2, TY1 - 0.07), LINK_E - 0.5, LINK_E)
  hip(m, TX0, TY0, PX1, TY1, LINK_E, LINK_TOP, 0.9, 0.35)
  const r = rect(QX0, QY0, PX1, QY1), xc = (QX0 + PX1) / 2, yc = (QY0 + QY1) / 2
  walls(m.wall, r, Z0, TW_E)
  walls(m.trim, inset(r, -0.25), TW_E - 0.5, TW_E)
  // the pyramid roof
  const E = inset(r, -0.3)
  for (let i = 0; i < 4; i++) {
    const a = E[i], b = E[(i + 1) % 4]
    face(m.roof, [[a[0], a[1], TW_E - 0.3], [b[0], b[1], TW_E - 0.3], [xc, yc, TW_TOP]], [b[1] - a[1], a[0] - b[0], 1.5])
  }
  // the steep gable on the lawn face, stepped at the shoulders, with a tall window group
  const la: XY = [PX1, QY0], lb: XY = [PX1, QY1], { L } = onWall(la, lb)
  const g = [[0, TW_E - 0.5], [L, TW_E - 0.5], [L, TW_E + 0.6], [L - 0.6, TW_E + 0.6], [L / 2, TW_TOP - 1.2], [0.6, TW_E + 0.6], [0, TW_E + 0.6]]
  const { P, n } = onWall(la, lb)
  face(m.wall, g.map(([s, z]) => P(s, z, 0.3)), [n[0], n[1], 0])
  for (const t of [-1, 1]) { const e0 = P(t < 0 ? 0.6 : L - 0.6, TW_E + 0.6, 0.34), e1 = P(L / 2, TW_TOP - 1.2, 0.34); face(m.trim, [e0, e1, [e1[0], e1[1], e1[2] + 0.35], [e0[0], e0[1], e0[2] + 0.35]], [n[0], n[1], 0]) }
  box(m.wall, PX1, QY0, Z0, PX1 + 0.3, QY1, TW_E - 0.5, 'bw')
  for (let i = 0; i < 4; i++) for (const [z0, z1] of [[5.6, 9.6], [10.4, 12.4]] as [number, number][]) pane(m.win, la, lb, L / 2 - 1.5 + i * 1.0 - 0.38, L / 2 - 1.5 + i * 1.0 + 0.38, z0, z1, 0.34)
  if (det) for (let i = 0; i < 3; i++) pane(m.win, la, lb, L / 2 - 1.0 + i - 0.3, L / 2 - 1.0 + i + 0.3, TW_E + 0.5, TW_E + 1.9, 0.34)
  // the double-arched entrance porch at its foot
  const x0 = PX1 + 0.3, x1 = PX1 + 1.9, y0 = yc - 3.6, y1 = yc + 3.6
  box(m.wall, x0, y0, Z0, x1, y1, 4.6, 'bw')
  box(m.trim, x0 - 0.1, y0 - 0.15, 4.6, x1 + 0.15, y1 + 0.15, 4.95, 'bw')
  for (const d of [-1.75, 1.75]) arch(m.wood, [x1, y0], [x1, y1], 3.6 + d, 2.6, 0, 2.3, 0.13, det ? 8 : 3)
  if (det) for (const d of [-1.75, 1.75]) arch(m.trim, [x1, y0], [x1, y1], 3.6 + d, 3.2, 0.4, 2.2, 0.06, 8)
  box(m.trim, x1, y0 + 0.6, Z0, x1 + 1.2, y1 - 0.6, 0.3, 'bw') // the steps
  // the other faces
  bays(m, [QX0, QY1], [QX0, QY0], 1, [[11.0, 12.6]], 1.2, det)
  bays(m, [PX1, TY0], [PX1, QY0], 1, [[2.4, 4.6], [5.8, 8.6]], 0.9, det)
}

function build(det: boolean): Mat {
  const m: Mat = { wall: new Part(), trim: new Part(), roof: new Part(), win: new Part(), wood: new Part() }
  hawaiian(m, det)
  link(m, det)
  polynesian(m, det)
  tower(m, det)
  return m
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: finish('bm-basalt', 0x4f4a47) },
    { part: m.trim, material: finish('bm-dressed-basalt', 0x6c645d) },
    { part: m.roof, material: finish('bm-metal-roof', 0xa4a6a3, 0.5) },
    { part: m.win, material: PALETTE.window },
    { part: m.wood, material: finish('bm-dark-wood', 0x4a3527) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Bishop Museum, Hawaiian Hall', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: TW_TOP,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
