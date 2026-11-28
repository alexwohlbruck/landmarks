/**
 * Science World (the Expo Centre of Expo 86; Bruno Freschi), Vancouver —
 * procedural, CC0-1.0.
 * bun generators/van-science-world.ts
 *
 * The silver geodesic sphere standing on its podium at the head of False
 * Creek: a frequency-5 geodesic whose every triangle carries a low
 * triangular pyramid, as the real skin of small pyramids does; the red
 * ring the sphere sits in; the red-and-white Expo podium round it and the
 * lower east wing; and at night the lights on the sphere's vertices.
 *
 * Frame: x east, y north, z up, metres (bearing 0). Origin at the area
 * centroid of the OSM outline way/37084312, on the pier deck (Mapterhorn
 * reads it flat, 1.5–1.9 m, over the whole footprint).
 *
 * Evidence
 *  - OSM: way/37084312 (building=civic, Q1391769) and its parts
 *    way/363224098 (the podium, height 10), way/363224097 (the east wing,
 *    14), way/363224099 (the red ring under the sphere, 10–15, colour
 *    #BA3434) and way/363224101 (the sphere, a 20 m radius circle, 15–48).
 *  - Heights: City of Vancouver building footprints 2009 (City 2009 lidar;
 *    Contains information licensed under the Open Government Licence –
 *    Vancouver), building 133851: the sphere's top 45.1 m over its ground,
 *    the podium's roof 12.8 m, the east wing's 13.5 m. MEASURED.
 *  - The sphere: 40 m across (the OSM circle); its top at 45 m (lidar), so
 *    its centre is 25 m up and its lowest fifth is hidden in the podium, as
 *    photo 1 shows (the visible part 0.77–0.8 of the diameter); the facets'
 *    pyramids stand 1.3 m proud, a little bolder than the real ones. Frequency 5 (500
 *    facets, 252 vertices, those above the podium lit) keeps the file in
 *    the 250 KB budget; the real sphere has finer facets and more lights,
 *    so the low model draws them at about half their real density.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "Science World, Vancouver, south view 20240901 3.jpg", DXR, CC BY-SA
 *       4.0: the sphere on its podium from the creek.
 *    2. "Science World, Vancouver, west view 20240901 1.jpg", DXR, CC BY-SA
 *       4.0: the west front, the glazed podium.
 *    3. "Science World, Vancouver, southeast view 20240901 5.jpg", DXR, CC
 *       BY-SA 4.0: the east wing's grey panels.
 *    4. "Science World in Vancouver during 2026 FIFA World Cup.jpg", Quintin
 *       Soloviev, CC BY 4.0: aerial, the plan, the roofs (the sphere wrapped
 *       for the World Cup; its form only).
 *    5. "The Telus World of Science (2666520215).jpg", Kenny Louie, CC BY
 *       2.0 (night): the lights on the sphere's vertices.
 *    6. "Vancouver - Science World from False Creek 01.jpg", Joe Mabel, CC
 *       BY-SA 4.0: the podium's glazing and red frame.
 *  Elevation 0.
 *
 * Doubts: the outer tubular space frame round the skin, the masts and cables
 * on the podium roof and the podium's coloured panels are left out or
 * simplified; the podium's glazing is drawn as one band per wall.
 *
 * Night: the sphere's vertices are `lamp` points; the podium glazing is
 * `window`.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { prism } from './berlin-chancellery'
import { ccw, type XY } from './berlin-kit'
import { bead } from './bridge-kit'
import { PALETTE, finish } from './palette'
import clipping from 'polygon-clipping'

const WING: XY[] = [[15.28, 41.27], [9.22, 44.89], [-0.69, 28.54], [4.97, 24.24], [2.35, 20.00], [-8.35, 26.84], [-19.05, 28.38], [-30.37, 26.95], [-29.76, 24.13], [-35.47, 21.41], [-36.18, 22.12], [-42.36, 17.40], [-47.24, 10.79], [-50.45, 2.63], [-51.28, -5.88], [-50.09, -15.32], [-46.52, -23.95], [-42.00, -29.97], [-36.18, -35.06], [-35.47, -33.63], [-28.33, -36.47], [-28.92, -39.07], [-19.29, -40.49], [-8.11, -38.60], [1.52, -33.17], [8.21, -26.85], [12.59, -18.04], [17.46, -19.58], [16.27, -22.88], [35.18, -31.74], [38.14, -24.62], [22.15, -19.42], [23.31, -16.11], [18.55, -14.70], [19.70, -11.51], [20.10, -5.77], [19.45, 1.00], [17.91, 7.00], [14.95, 13.52], [11.48, 18.24], [8.91, 21.30], [5.96, 23.86], [9.17, 27.56], [6.47, 29.59]]
const EAST: XY[] = [[45.37, -27.22], [38.14, -24.62], [22.15, -19.42], [23.31, -16.11], [18.55, -14.70], [19.70, -11.51], [20.10, -5.77], [19.45, 1.00], [17.91, 7.00], [14.95, 13.52], [11.48, 18.24], [8.91, 21.30], [5.96, 23.86], [9.17, 27.56], [6.47, 29.59], [15.28, 41.27], [21.55, 50.70], [30.25, 43.07], [29.04, 41.67], [35.51, 33.83], [41.37, 24.40], [45.01, 15.15], [43.19, 14.15], [45.21, 4.90], [47.24, 5.31], [48.65, -5.53], [48.25, -15.98], [46.74, -21.90]]
const RING: XY[] = [[-33.04, -10.10], [-31.12, -14.37], [-27.93, -17.82], [-23.79, -20.08], [-18.94, -20.92], [-14.08, -20.11], [-9.76, -17.74], [-6.48, -14.08], [-4.61, -9.56], [-4.36, -4.66], [-5.76, 0.03], [-8.65, 4.00], [-12.70, 6.78], [-17.24, 8.05], [-21.95, 7.82], [-26.34, 6.12], [-29.96, 3.11], [-32.43, -0.87], [-33.49, -5.44]]
const DOME: XY[] = [[-5.50, -20.67], [-2.91, -17.63], [-0.97, -14.15], [0.22, -10.34], [0.62, -6.39], [0.22, -2.43], [-0.90, 1.23], [-2.71, 4.62], [-5.14, 7.59], [-8.09, 10.06], [-11.46, 11.90], [-15.14, 13.08], [-18.96, 13.53], [-22.81, 13.24], [-26.53, 12.23], [-29.98, 10.53], [-33.04, 8.21], [-35.60, 5.35], [-37.56, 2.05], [-38.84, -1.56], [-39.41, -5.35], [-39.24, -9.17], [-38.33, -12.89], [-36.64, -16.50], [-34.26, -19.71], [-31.29, -22.37], [-27.84, -24.41], [-24.06, -25.71], [-20.08, -26.25], [-16.09, -25.98], [-12.22, -24.93], [-8.64, -23.14]]

const silver = new Part(), red = new Part(), white = new Part(), win = new Part(), roofP = new Part(), lamp = new Part()

// ---- The podium -----------------------------------------------------------------------------
const PODIUM = 12.8, EAST_H = 13.5
const closed = (r: XY[]) => [...r, r[0]]
const wing = (clipping.difference([closed(WING)] as any, [closed(EAST)] as any) as unknown as XY[][][]).map((p) => p[0].slice(0, -1) as XY[])
for (const r of wing) prism(red, roofP, r, 0, PODIUM)
prism(white, roofP, EAST, 0, EAST_H)
/** A glazed band on each wall longer than 6 m: the podium's glazing (photos 2 and 6). */
function glazing(r: XY[], z0: number, z1: number) {
  const c = ccw(r)
  for (let i = 0; i < c.length; i++) {
    const a = c[i], b = c[(i + 1) % c.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 6) continue
    const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = uy, ny = -ux, d = 0.05, m = 1.0
    const P = (s: number, z: number): V3 => [a[0] + ux * s + nx * d, a[1] + uy * s + ny * d, z]
    win.quad(P(m, z0), P(L - m, z0), P(L - m, z1), P(m, z1))
  }
}
for (const r of wing) glazing(r, 3.0, 9.6)
glazing(EAST, 2.5, 5.5)
// A white cornice band along the podium's top.
for (const r of wing) {
  const c = ccw(r)
  for (let i = 0; i < c.length; i++) {
    const a = c[i], b = c[(i + 1) % c.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1) continue
    const nx = (b[1] - a[1]) / L * 0.06, ny = -(b[0] - a[0]) / L * 0.06
    white.quad([a[0] + nx, a[1] + ny, PODIUM - 1.6], [b[0] + nx, b[1] + ny, PODIUM - 1.6], [b[0] + nx, b[1] + ny, PODIUM], [a[0] + nx, a[1] + ny, PODIUM])
  }
}
// The red ring the sphere sits in.
prism(red, red, RING, PODIUM, 15.0)

// ---- The geodesic sphere --------------------------------------------------------------------
const C: V3 = [-19.5, -6.1, 25.0], R = 20.0, FREQ = 5
const t = (1 + Math.sqrt(5)) / 2
const IV: V3[] = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]]
const IF = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
const unit = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
const onSphere = (v: V3): V3 => { const u = unit(v); return [C[0] + R * u[0], C[1] + R * u[1], C[2] + R * u[2]] }
const verts = new Map<string, V3>()
const key = (p: V3) => p.map((v) => v.toFixed(3)).join(',')
const LOW = PODIUM + 0.5                 // faces wholly below the podium's roof are left out
for (const [ia, ib, ic] of IF) {
  // Rotate the icosahedron so a vertex points up: z-up axis along vertex 0.
  const rot = (v: V3): V3 => { const s = Math.atan2(1, t); const c = Math.cos(s), n = Math.sin(s); return [v[0], v[1] * c - v[2] * n, v[1] * n + v[2] * c] }
  const A = rot(IV[ia]), B = rot(IV[ib]), Cc = rot(IV[ic])
  const P = (i: number, j: number): V3 => {
    const k = FREQ - i - j
    return onSphere([(A[0] * k + B[0] * i + Cc[0] * j) / FREQ, (A[1] * k + B[1] * i + Cc[1] * j) / FREQ, (A[2] * k + B[2] * i + Cc[2] * j) / FREQ])
  }
  const facet = (a: V3, b: V3, c: V3) => {
    if (Math.max(a[2], b[2], c[2]) < LOW) return
    for (const p of [a, b, c]) if (p[2] > LOW) verts.set(key(p), p)
    // A low triangular pyramid on the facet, its apex pushed out from the centroid.
    const m: V3 = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3]
    const u = unit([m[0] - C[0], m[1] - C[1], m[2] - C[2]]), h = 1.3
    const apex: V3 = [m[0] + u[0] * h, m[1] + u[1] * h, m[2] + u[2] * h]
    for (const [p, q] of [[a, b], [b, c], [c, a]] as [V3, V3][]) {
      const n = unit([(p[0] + q[0] + apex[0]) / 3 - C[0], (p[1] + q[1] + apex[1]) / 3 - C[1], (p[2] + q[2] + apex[2]) / 3 - C[2]])
      silver.tri(p, q, apex, undefined, undefined, undefined, [n, n, n])
    }
  }
  for (let i = 0; i < FREQ; i++) for (let j = 0; i + j < FREQ; j++) {
    facet(P(i, j), P(i + 1, j), P(i, j + 1))
    if (i + j + 1 < FREQ) facet(P(i + 1, j), P(i + 1, j + 1), P(i, j + 1))
  }
}
// The lights: a small bead at every vertex.
for (const p of verts.values()) {
  const u = unit([p[0] - C[0], p[1] - C[1], p[2] - C[2]])
  bead(lamp, [p[0] + u[0] * 0.35, p[1] + u[1] * 0.35, p[2] + u[2] * 0.35], 0.4, true)
}

const parts = [
  { part: silver, material: finish('geodesic-silver', 0xc9ced3, 0.4) },
  { part: red, material: finish('expo-red', 0xc0453f) },
  { part: white, material: PALETTE.trim },
  { part: win, material: PALETTE.window },
  { part: roofP, material: PALETTE.roof },
  { part: lamp, material: { name: 'lamp', color: 0xd9dbdc } },
]
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
if (tris > 6500) throw new Error(`${tris} triangles, over 6500`)
const glb = writeGlb('Science World', parts, { license: 'CC0-1.0', bearing: 0, elevation: 0 })
await Bun.write(new URL('../models/van-science-world.glb', import.meta.url), glb)
console.log(`van-science-world.glb: ${tris} triangles, ${glb.length} bytes, ${verts.size} lights`)
