/**
 * Hawaiʻi Convention Center, 1801 Kalākaua Avenue, Honolulu (LMN
 * Architects with Wimberly Allison Tong & Goo, 1997) — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/hnl-hawaii-convention-center.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 348: the building's own
 * grid, model +y about NNW along its long side, +x about ENE. Anchor =
 * -157.83661, 21.28967, the OSM point near the middle of the plan.
 *
 * What makes it recognisable: a block of cream concrete and glass a
 * quarter of a kilometre long, its corner on Kalākaua and Atkinson a
 * glass atrium under a field of white tent-like pyramid canopies held on
 * branching white columns; behind it a big exhibit hall under a green
 * hipped roof; a sunken roof garden on the west block and stepped terraces
 * down the east side.
 *
 * Evidence
 * - OSM: the outline way/61720485 (height 40) and its parts: the west
 *   block way/500858348 (27 m), the concourse strip way/500858320
 *   (27-28 m), the hall way/500858318 (32 m) and its hipped roof
 *   way/500858319 (29-42 m), the east terraces way/500858317 (24 m) and
 *   way/500858316 (24-28 m), the low east wing way/500858315 (12 m), and
 *   fourteen pyramidal canopies (27-33 m), way/500858321 to /500858346.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 1 m grid, read in the
 *   model frame. Ground about 1 m over ground_min. Above ground: the west
 *   block 26-28 m with a sunken court at 23 m (x -66..-14, y -34..46);
 *   its west strip with the curved bays only 10-14 m; the concourse
 *   28-30 m; the hall roof rising from 32 m at its eaves to a 42 m ridge
 *   near x 57; the east terraces 22-23 m and 28 m; the low wing 11-15 m;
 *   the canopy peaks 28-31 m. The OSM parts fit the lidar within a few
 *   metres and are used as drawn.
 * - Estimated from the photos against those heights: the canopies 9 m
 *   high over 1.5 m eaves (the lidar misses their thin tips); the atrium glass to 27 m; the branching
 *   columns' fork at about 16 m.
 * - Colours from the photos: cream concrete, blue-green glass, white
 *   canopies and columns, a green hall roof, grey flat roofs.
 *
 * Photos (all evidence):
 *  - Hawaii Convention Center.jpg, Vernon Brown, CC BY 2.0 (the atrium)
 *    https://commons.wikimedia.org/wiki/File:Hawaii_Convention_Center.jpg
 *  - Starr 080305-3266 Hawaii Convention Center.jpg, Forest & Kim Starr,
 *    CC BY 3.0 (canopies and hall roof from above)
 *    https://commons.wikimedia.org/wiki/File:Starr_080305-3266_Hawaii_Convention_Center.jpg
 *  - Aerial View of the Hawaii Convention Center at night (iau0919a).jpg,
 *    David Cornwell / IAU, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Aerial_View_of_the_Hawaii_Convention_Center_at_night_(iau0919a).jpg
 *  - Hawaii Convention Center Roof (7012409255).jpg, Daniel Ramirez,
 *    CC BY 2.0 (the canopies from below)
 *    https://commons.wikimedia.org/wiki/File:Hawaii_Convention_Center_Roof_(7012409255).jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0; the drawn terrain is flat here.
 *
 * Low model: the west block with its roof garden court, the low west
 * strip, the concourse, the hall and its hipped green roof, the east
 * terraces and low wing; the glazed atrium under fourteen glass pyramids
 * framed in bold white eave and hip members (each face a white border
 * round a glass pane), branching white columns along the street front,
 * the porch roof, mullions and transoms on the atrium glass, and four
 * patterned screen panels (a reveal, a cream panel, a coarse lattice of
 * dark diamonds) on the end walls beside the atrium.
 * Detail model adds: denser mullions and transoms, porch posts, window
 * bands on the concourse and the hall, parapets.
 *
 * Left out: the trees, the street-level planting, the Ala Wai.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'

const ID = 'hnl-hawaii-convention-center'
const ANCHOR: [number, number] = [21.28967, -157.83661]
const BEARING = 348

type P2 = [number, number]
const WEST: P2[] = [[-108.3, 76.4], [-108.6, 53.5], [-88, 53.5], [-88, -22.7], [-95.6, -22.7], [-95.0, -69.0], [-88.7, -69.1], [-89.2, -75.7], [-20.1, -75.9], [-19.8, -70.3], [-12.4, -69.7], [-6.8, -63.7], [-6.9, 60], [-74.8, 60], [-85.2, 74.5], [-88.8, 76.6]]
const COURT: P2[] = [[-66, -34], [-14, -34], [-14, 46], [-66, 46]]
const STRIP: P2[] = [[-6.8, -63.7], [7.0, -49.2], [21.9, -64.6], [29.6, -65.8], [30.0, -58.0], [27.5, -52.7], [27.5, 60], [-6.9, 60]]
const ANNEX: P2[] = [[-108.6, 53.5], [-105.0, 53.6], [-105.0, 32.2], [-108.5, 31.2], [-111.8, 29.1], [-113.8, 26.0], [-114.6, 21.3], [-114.1, 17.4], [-112.4, 14.5], [-109.2, 11.0], [-114.8, 10.9], [-115.0, -1.2], [-109.2, -1.1], [-113.8, -5.1], [-115.8, -8.5], [-116.7, -12.0], [-115.9, -16.4], [-113.5, -19.8], [-110.7, -21.5], [-95.6, -22.7], [-88, -22.7], [-88, 53.5]]
const HALL = { x0: 25.5, x1: 89.5, y0: -53.2, y1: 58.0, eave: 31, ridge: 42, rx: 57.5 }
const TERR: P2[] = [[30.2, -52.8], [30.0, -58.0], [32.7, -60.1], [99.5, -60.3], [105.4, -58.6], [110.1, -56.5], [117.2, -48.1], [117.3, -35.1], [117.7, -25.7], [115.0, -25.7], [115.1, -22.6], [110.5, -22.7], [110.6, -10.9], [105.7, -10.9], [106.2, 5.8], [101.4, 5.6], [101.4, 22.6], [97.1, 22.6], [97.3, 39.1], [90.6, 39.1], [91.8, 57.7], [89.5, 57.7], [89.5, -53.2], [30.2, -53.2]]
const LBAND: P2[] = [[85.5, 43.3], [91.0, 43.4], [91.3, -58.5], [42.6, -58.1], [42.3, -53.2], [85.8, -53.2]]
const EAST: P2[] = [[117.3, -37.6], [123.5, -37.7], [123.2, -72.0], [34.6, -72.2], [33.9, -63.8], [26.6, -69.6], [21.9, -64.6], [29.6, -65.8], [32.7, -60.1], [99.5, -60.3], [105.4, -58.6], [110.1, -56.5], [117.2, -48.1]]
const PYR: P2[][] = [[[25.5, 75.9], [36.4, 65.4], [30.7, 58.0], [16.6, 66.9]], [[-10.5, 76.0], [-0.4, 65.9], [-10.1, 56.1], [-20.1, 66.5]], [[-19.6, 84.9], [-10.5, 76.0], [-20.1, 66.5], [-29.5, 75.5]], [[-38.4, 103.0], [-28.9, 93.8], [-38.8, 84.5], [-47.8, 93.3]], [[-56.9, 84.0], [-47.7, 75.4], [-56.5, 66.7], [-65.0, 75.7]], [[-65.0, 75.7], [-56.5, 66.7], [-65.8, 56.3], [-74.8, 64.8]], [[-74.8, 85.1], [-65.0, 75.7], [-74.8, 64.8], [-85.2, 74.5]], [[-47.8, 93.3], [-38.8, 84.5], [-47.7, 75.4], [-56.9, 84.0]], [[-29.5, 75.5], [-20.1, 66.5], [-29.2, 57.2], [-38.5, 66.3]], [[-38.8, 84.5], [-29.5, 75.5], [-38.5, 66.3], [-47.7, 75.4]], [[-28.9, 93.8], [-19.6, 84.9], [-29.5, 75.5], [-38.8, 84.5]], [[-1.9, 84.8], [16.6, 66.9], [-0.4, 65.9], [-10.5, 76.0]], [[16.6, 66.9], [7.5, 57.2], [-0.4, 65.9], [7.5, 75.5]], [[-47.7, 75.4], [-38.5, 66.3], [-47.3, 57.5], [-56.5, 66.7]]]
const ATR = 27, PK = 36

type M = { wall: Part; glass: Part; roof: Part; green: Part; white: Part; grass: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const area = (P: P2[]) => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y }, 0) / 2
const ccw = (P: P2[]) => (area(P) < 0 ? [...P].reverse() : P)
const norm = ([x, y]: P2): P2 => { const l = Math.hypot(x, y) || 1; return [x / l, y / l] }
function offset(P: P2[], d: number): P2[] {
  const n = P.length
  return P.map((p, i) => {
    const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: P2 = [e1[1], -e1[0]], n2: P2 = [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), c = m[0] * n1[0] + m[1] * n1[1]
    return [p[0] + (m[0] * d) / Math.max(c, 0.35), p[1] + (m[1] * d) / Math.max(c, 0.35)]
  })
}
function walls(p: Part, P: P2[], z0: number, z1: number, inward = false) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], s = inward ? -1 : 1
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [s * (b[1] - a[1]), s * (a[0] - b[0]), 0])
  }
}
/** Flat cap by ear clipping; an optional hole is bridged in. */
function cap(p: Part, outer: P2[], z: number, hole?: P2[]) {
  let P = ccw(outer)
  if (hole) {
    const H = [...ccw(hole)].reverse()
    let bi = 0, bj = 0, bd = Infinity
    P.forEach((a, i) => H.forEach((h, j) => { const d = Math.hypot(a[0] - h[0], a[1] - h[1]); if (d < bd) { bd = d; bi = i; bj = j } }))
    const ring = [...H.slice(bj), ...H.slice(0, bj), H[bj]]
    P = [...P.slice(0, bi + 1), ...ring, P[bi], ...P.slice(bi + 1)]
  }
  const idx = P.map((_, i) => i), tris: number[][] = []
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i - 1 + idx.length) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]
      if (cross(P[i0], P[i1], P[i2]) <= 1e-9) continue
      let ok = true
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue
        const q = P[j]
        if ((q[0] === P[i0][0] && q[1] === P[i0][1]) || (q[0] === P[i1][0] && q[1] === P[i1][1]) || (q[0] === P[i2][0] && q[1] === P[i2][1])) continue
        if (cross(P[i0], P[i1], q) >= 0 && cross(P[i1], P[i2], q) >= 0 && cross(P[i2], P[i0], q) >= 0) { ok = false; break }
      }
      if (!ok) continue
      tris.push([i0, i1, i2]); idx.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx)
  for (const t of tris) face(p, t.map((i) => [P[i][0], P[i][1], z] as V3), [0, 0, 1])
}
function prism(m: Part, top: Part, P: P2[], z0: number, z1: number) {
  walls(m, ccw(P), z0, z1)
  cap(top, P, z1)
}

const HALLP: P2[] = [[HALL.x0, HALL.y0], [HALL.x1, HALL.y0], [HALL.x1, HALL.y1], [HALL.x0, HALL.y1]]
function inside([x, y]: P2, P: P2[]) {
  let c = false
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i], b = P[j]
    if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c
  }
  return c
}
/** A rectangular member from a to b, w wide, h deep (no end caps). */
function beam(p: Part, a: V3, b: V3, w: number, h: number) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2])
  const t = d.map((v) => v / L)
  let s = [t[1], -t[0], 0]; const sl = Math.hypot(s[0], s[1]) || 1; s = Math.hypot(s[0], s[1]) < 1e-6 ? [1, 0, 0] : s.map((v) => v / sl)
  const u = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]
  const at = (q: V3, i: number, j: number): V3 => [q[0] + s[0] * i * w / 2 + u[0] * j * h / 2, q[1] + s[1] * i * w / 2 + u[1] * j * h / 2, q[2] + s[2] * i * w / 2 + u[2] * j * h / 2]
  for (const [i0, j0, i1, j1, n] of [[-1, 1, 1, 1, u], [1, 1, 1, -1, s], [1, -1, -1, -1, u.map((v) => -v)], [-1, -1, -1, 1, s.map((v) => -v)]] as [number, number, number, number, number[]][])
    face(p, [at(a, i0, j0), at(a, i1, j1), at(b, i1, j1), at(b, i0, j0)], n as V3)
}
/** A square post centred on x, y. */
function post(p: Part, x: number, y: number, z0: number, z1: number, r: number) {
  walls(p, [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]], z0, z1)
}
/** A screen panel on the wall a->b (outward to its right), from u0 to u1
 *  metres along it and z0 to z1: a grey reveal, the cream panel and a
 *  coarse lattice of dark diamond openings. */
function screen(m: M, a: P2, b: P2, u0: number, u1: number, z0: number, z1: number) {
  const e = norm([b[0] - a[0], b[1] - a[1]]), o: P2 = [e[1], -e[0]]
  const pt = (u: number, z: number, d: number): V3 => [a[0] + e[0] * u + o[0] * d, a[1] + e[1] * u + o[1] * d, z]
  const n: V3 = [o[0], o[1], 0], r = 0.5
  face(m.roof, [pt(u0 - r, z0 - r, 0.04), pt(u1 + r, z0 - r, 0.04), pt(u1 + r, z1 + r, 0.04), pt(u0 - r, z1 + r, 0.04)], n)
  face(m.wall, [pt(u0, z0, 0.08), pt(u1, z0, 0.08), pt(u1, z1, 0.08), pt(u0, z1, 0.08)], n)
  const pu = 2.2, pz = 3.0, nu = Math.max(1, Math.floor((u1 - u0) / pu)), nz = Math.max(1, Math.floor((z1 - z0) / pz))
  const du = (u1 - u0) / nu, dz = (z1 - z0) / nz
  for (let i = 0; i < nu; i++) for (let k = 0; k < nz; k++) {
    const cu = u0 + du * (i + 0.5), cz = z0 + dz * (k + 0.5), hu = du * 0.36, hz = dz * 0.38
    face(m.roof, [pt(cu, cz - hz, 0.12), pt(cu + hu, cz, 0.12), pt(cu, cz + hz, 0.12), pt(cu - hu, cz, 0.12)], n)
  }
}

function build(det: boolean): M {
  const m: M = { wall: new Part(), glass: new Part(), roof: new Part(), green: new Part(), white: new Part(), grass: new Part() }

  // ---- the west block, its sunken roof garden, the low west strip
  walls(m.wall, ccw(WEST), 0, 27)
  cap(m.roof, WEST, 27, COURT)
  walls(m.wall, ccw(COURT), 23, 27, true)
  cap(m.grass, COURT, 23)
  prism(m.wall, m.roof, ANNEX, 0, 12)
  // ---- the concourse strip and its glass band
  prism(m.wall, m.roof, STRIP, 0, 28.5)
  walls(m.glass, offset(ccw(STRIP), 0.03), 18, 26)
  // ---- the exhibit hall and its hipped roof
  {
    const { x0, x1, y0, y1, eave, ridge, rx } = HALL
    const hw = Math.max(rx - x0, x1 - rx), ry0 = y0 + hw * 0.55, ry1 = y1 - hw * 0.55
    walls(m.wall, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 0, eave)
    const A: V3 = [x0, y0, eave], B: V3 = [x1, y0, eave], C: V3 = [x1, y1, eave], D: V3 = [x0, y1, eave]
    const R0: V3 = [rx, ry0, ridge], R1: V3 = [rx, ry1, ridge]
    face(m.green, [A, B, R0], [0, -1, 1]); face(m.green, [C, D, R1], [0, 1, 1])
    face(m.green, [B, C, R1, R0], [1, 0, 1]); face(m.green, [D, A, R0, R1], [-1, 0, 1])
    if (det) for (let z = 8; z < eave - 2; z += 7) walls(m.glass, [[x0 - 0.03, y0 - 0.03], [x1 + 0.03, y0 - 0.03], [x1 + 0.03, y1 + 0.03], [x0 - 0.03, y1 + 0.03]], z, z + 1.2)
  }
  // ---- the east terraces and the low east wing
  prism(m.wall, m.roof, TERR, 0, 23)
  prism(m.wall, m.roof, LBAND, 0, 28)
  // The map fills the ground inside the footprint from the ground just
  // outside, which stands 4-7 m up along the Kapiolani side (Mapterhorn,
  // terrain.ts grid), so the low wing is built 6 m taller than its 12 m to
  // show its full height above that drawn ground instead of half burying.
  prism(m.wall, m.roof, EAST, 0, 18)
  walls(m.glass, offset(ccw(TERR), 0.03), 14, 20)

  // ---- the atrium: glazed prisms to 27 m under fourteen glass pyramids
  // framed in bold white edge members, branching white columns along the
  // street front, a low porch roof, mullions on the glass.
  const others = (self: P2[]) => [WEST, STRIP, ANNEX, TERR, LBAND, EAST, HALLP, ...PYR.filter((q) => q !== self)]
  const cols: P2[] = []
  for (const D of PYR) {
    const P = ccw(D), c: P2 = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length]
    walls(m.glass, P, 0, ATR)
    cap(m.roof, P, ATR - 0.05)
    const E = offset(P, 1.5), top: V3 = [c[0], c[1], PK]
    for (let i = 0; i < E.length; i++) {
      const a = E[i], b = E[(i + 1) % E.length]
      {
        // each face: a white frame border round a glass pane
        const n: V3 = [b[1] - a[1], a[0] - b[0], 2], T: V3[] = [[a[0], a[1], ATR], [b[0], b[1], ATR], top]
        const g = [0, 1, 2].map((k) => (T[0][k] + T[1][k] + T[2][k]) / 3), k = 0.5
        const I = T.map((q) => [g[0] + (q[0] - g[0]) * k, g[1] + (q[1] - g[1]) * k, g[2] + (q[2] - g[2]) * k] as V3)
        face(m.glass, I, n)
        for (let t = 0; t < 3; t++) face(m.white, [T[t], T[(t + 1) % 3], I[(t + 1) % 3], I[t]], n)
      }
      face(m.white, [[a[0], a[1], ATR - 0.02], [b[0], b[1], ATR - 0.02], [c[0], c[1], ATR + 0.8]], [a[1] - b[1], b[0] - a[0], -2])
      // the frame: eave member and hip member
      beam(m.white, [a[0], a[1], ATR + 0.2], [b[0], b[1], ATR + 0.2], 1.0, 0.7)
      beam(m.white, [a[0], a[1], ATR + 0.35], [c[0], c[1], PK + 0.35], 0.9, 0.6)
    }
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], o = norm([b[1] - a[1], a[0] - b[0]])
      const mid: P2 = [(a[0] + b[0]) / 2 + o[0] * 2.5, (a[1] + b[1]) / 2 + o[1] * 2.5]
      if (others(D).some((Q) => inside(mid, Q))) continue // an inner or a back edge
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = norm([b[0] - a[0], b[1] - a[1]])
      // mullions and transoms on the glass, above the porch
      const step = det ? 1.75 : 3.5, nm = Math.max(1, Math.round(L / step))
      for (let k = 1; k < nm; k++) {
        const x = a[0] + (b[0] - a[0]) * k / nm + o[0] * 0.05, y = a[1] + (b[1] - a[1]) * k / nm + o[1] * 0.05
        face(m.white, [[x - e[0] * 0.14, y - e[1] * 0.14, 7.5], [x + e[0] * 0.14, y + e[1] * 0.14, 7.5], [x + e[0] * 0.14, y + e[1] * 0.14, ATR], [x - e[0] * 0.14, y - e[1] * 0.14, ATR]], [o[0], o[1], 0])
      }
      for (const z of det ? [12, 16.5, 21, 25] : [14, 21]) {
        const s: P2[] = [[a[0] + o[0] * 0.06, a[1] + o[1] * 0.06], [b[0] + o[0] * 0.06, b[1] + o[1] * 0.06]]
        face(m.white, [[s[0][0], s[0][1], z], [s[1][0], s[1][1], z], [s[1][0], s[1][1], z + 0.3], [s[0][0], s[0][1], z + 0.3]], [o[0], o[1], 0])
      }
      // the porch roof, 5 m deep at 7 m
      const d = 5, A: V3 = [a[0], a[1], 7], B: V3 = [b[0], b[1], 7], A2: V3 = [a[0] + o[0] * d, a[1] + o[1] * d, 7], B2: V3 = [b[0] + o[0] * d, b[1] + o[1] * d, 7]
      const up = (q: V3): V3 => [q[0], q[1], 7.7]
      face(m.wall, [up(A), up(B), up(B2), up(A2)], [0, 0, 1]); face(m.wall, [A, B, B2, A2], [0, 0, -1])
      face(m.white, [A2, B2, up(B2), up(A2)], [o[0], o[1], 0])
      face(m.wall, [A, A2, up(A2), up(A)], [-e[0], -e[1], 0]); face(m.wall, [B, B2, up(B2), up(B)], [e[0], e[1], 0])
      if (det) for (let k = 0; k <= Math.round(L / 6); k++) {
        const t = k / Math.max(1, Math.round(L / 6)), x = a[0] + (b[0] - a[0]) * t + o[0] * (d - 0.8), y = a[1] + (b[1] - a[1]) * t + o[1] * (d - 0.8)
        post(m.wall, x, y, 0, 7, 0.35)
      }
      // branching columns at the ends of each street edge, under the eave
      for (const j of [i, (i + 1) % P.length]) {
        const q = offset(P, 1.0)[j]
        if (cols.some((r) => Math.hypot(r[0] - q[0], r[1] - q[1]) < 3)) continue
        cols.push(q)
        const fork: V3 = [q[0], q[1], 15]
        post(m.white, q[0], q[1], 0, 15, 0.7)
        const ej = E[j], en = E[(j + 1) % E.length], ep = E[(j - 1 + E.length) % E.length]
        const along = (u: P2, f: number): V3 => [ej[0] + (u[0] - ej[0]) * f, ej[1] + (u[1] - ej[1]) * f, ATR]
        beam(m.white, fork, [ej[0], ej[1], ATR], 1.0, 0.8)
        beam(m.white, fork, along(en, 0.35), 0.8, 0.7)
        beam(m.white, fork, along(ep, 0.35), 0.8, 0.7)
      }
    }
  }
  // ---- patterned concrete screens on the end walls beside the atrium
  const hn: [P2, P2] = [[HALL.x1, HALL.y1], [HALL.x0, HALL.y1]]
  screen(m, hn[0], hn[1], 22, 33, 6, 24)
  screen(m, hn[0], hn[1], 36, 47, 6, 24)
  screen(m, [-88.8, 76.6], [-108.3, 76.4], 2.5, 9, 6, 24)
  screen(m, [-88.8, 76.6], [-108.3, 76.4], 10.5, 17, 6, 24)
  if (det) {
    // parapets
    walls(m.wall, offset(ccw(WEST), 0.0), 27, 28.1)
    walls(m.wall, offset(ccw(TERR), 0.0), 23, 24)
    // a band of windows on the west block's street faces
    walls(m.glass, offset(ccw(WEST), 0.03), 6, 8.5)
  }
  return m
}

const MAXH = 42
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: finish('concrete-cream', 0xe6dfcf) },
    { part: m.glass, material: windowVariant(1, 0x86bcbb) },
    { part: m.roof, material: finish('roof-grey', 0xb7b4ad) },
    { part: m.green, material: finish('roof-green', 0x5e9886) },
    { part: m.white, material: { ...finish('canopy-white', 0xf7f7f3), floodlight: () => 0.7 } },
    { part: m.grass, material: finish('grass-roof', 0x7f9f5e) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Hawaiʻi Convention Center', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
