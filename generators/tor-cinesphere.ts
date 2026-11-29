/**
 * Cinesphere, Ontario Place, Toronto (1971, Eberhard Zeidler with Craig,
 * Zeidler and Strong; the first permanent IMAX theatre) — original
 * procedural geometry, CC0-1.0.  bun generators/tor-cinesphere.ts
 *
 * Frame: x east, y north, z up, metres; origin at the anchor on the ground;
 * bearing 0 (the dome is round). Anchor = area centroid of OSM
 * way/188989522: -79.4181730, 43.6277561.
 *
 * Identity (from the photos):
 *  1. A great sphere cut off below its middle, standing on the water's edge.
 *  2. Its bold white triangulated frame over silver-grey panels.
 *  3. At night, a light at every node of the frame (c3).
 *
 * Geometry:
 *  - plan: OSM way/188989522, a circle of radius 18.6 m (the sphere's
 *    widest girth, as the aerial-traced outline shows it).
 *  - height: OSM says 25 m. c1 (from across the lagoon, nearly level)
 *    gives the base chord as 0.84 of the widest width, so the sphere is cut
 *    0.54 R below its centre: centre 9.4 m up, top 28 m. Taken as 28 m
 *    (measured; OSM's 25 is likely the shoulder). The City of Toronto 3D
 *    Massing has no polygon here.
 *  - frame: an icosahedral geodesic of frequency 4 (struts about 5 m). The
 *    real dome is a finer triodetic lattice of diamonds (about 3.3 m); it
 *    is drawn coarser and bolder so it reads at phone size.
 *  - ground: Mapterhorn z15 0.0-0.8 m across the footprint; elevation 0.
 *    A dark plinth ring at the foot (c1).
 *
 * Colours: the frame a cool white (c1); the panels a pale silver (c1: the skin reads nearly white), pulled to the
 * palette's lightness; the plinth dark grey.
 * Night: lamps at the frame's nodes (`lamp`, c3); the frame is floodlit
 * faintly.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  c1 "OntarioPlaceCinesphere.jpg", Raysonho @ Open Grid Scheduler / Grid
 *     Engine, CC0 — from the west across the lagoon, about 2017.
 *     https://commons.wikimedia.org/wiki/File:OntarioPlaceCinesphere.jpg
 *  c2 "August 2012 Ontario Place Cinesphere From Water (7730091520).jpg",
 *     George Socka, CC BY 2.0 — from the marina, far off.
 *     https://commons.wikimedia.org/wiki/File:August_2012_Ontario_Place_Cinesphere_From_Water_(7730091520).jpg
 *  c3 "Cinesphere.jpg", Perryfunny51, CC BY-SA 3.0 — at night, lit nodes.
 *     https://commons.wikimedia.org/wiki/File:Cinesphere.jpg
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the height (above); the lattice is a geodesic stand-in for the
 * real diamond pattern; the entrance and lobby to the east are a separate
 * OSM building (way/889959049) the map draws, so the model has no door.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { smoothWall, type XY } from './atl-flatiron-building'

const frame = new Part(), skin = new Part(), lamp = new Part(), base = new Part()

const R = 18.6, ZC = 9.4, FREQ = 4, INSET = 0.7, RECESS = 0.3

// ── An icosahedral geodesic sphere, one vertex at the top ──
const t = (1 + Math.sqrt(5)) / 2
let ico: V3[] = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]]
const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
// turn so vertex 0 points up (+z): rotate about x so (−1, t, 0) … simpler:
// swap axes (x, y, z) → (x, z, y) and then tilt so [0] lies on +z.
const unit = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
{
  const a = unit(ico[0]), ang = Math.acos(a[1]) // angle from +y
  const ax = unit([a[2], 0, -a[0]]) // axis = a × y
  const rot = (v: V3): V3 => {
    const c = Math.cos(ang), s = Math.sin(ang), d = ax[0] * v[0] + ax[1] * v[1] + ax[2] * v[2]
    const cr: V3 = [ax[1] * v[2] - ax[2] * v[1], ax[2] * v[0] - ax[0] * v[2], ax[0] * v[1] - ax[1] * v[0]]
    return [v[0] * c + cr[0] * s + ax[0] * d * (1 - c), v[1] * c + cr[1] * s + ax[1] * d * (1 - c), v[2] * c + cr[2] * s + ax[2] * d * (1 - c)]
  }
  ico = ico.map((v) => { const r = rot(unit(v)); return [r[0], -r[2], r[1]] as V3 }) // y up → z up
}
const tris: [V3, V3, V3][] = []
for (const [i, j, k] of F) {
  const A = ico[i], B = ico[j], C = ico[k]
  const P = (a: number, b: number): V3 => {
    const c = FREQ - a - b
    return unit([(A[0] * c + B[0] * a + C[0] * b) / FREQ, (A[1] * c + B[1] * a + C[1] * b) / FREQ, (A[2] * c + B[2] * a + C[2] * b) / FREQ])
  }
  for (let a = 0; a < FREQ; a++) for (let b = 0; b < FREQ - a; b++) {
    tris.push([P(a, b), P(a + 1, b), P(a, b + 1)])
    if (a + b < FREQ - 1) tris.push([P(a + 1, b), P(a + 1, b + 1), P(a, b + 1)])
  }
}
const world = (v: V3, r = R): V3 => [v[0] * r, v[1] * r, ZC + v[2] * r]

/** Clip a convex polygon to z ≥ 0 and fan it out, wound to face `out`. */
function emit(p: Part, pts: V3[], out: V3) {
  const res: V3[] = []
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    if (a[2] >= 0) res.push(a)
    if ((a[2] >= 0) !== (b[2] >= 0)) {
      const s = a[2] / (a[2] - b[2])
      res.push([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, 0])
    }
  }
  if (res.length < 3) return
  const n = [(res[1][1] - res[0][1]) * (res[2][2] - res[0][2]) - (res[1][2] - res[0][2]) * (res[2][1] - res[0][1]), (res[1][2] - res[0][2]) * (res[2][0] - res[0][0]) - (res[1][0] - res[0][0]) * (res[2][2] - res[0][2]), (res[1][0] - res[0][0]) * (res[2][1] - res[0][1]) - (res[1][1] - res[0][1]) * (res[2][0] - res[0][0])]
  const q = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? res.reverse() : res
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}

// ── Panels in recess, the frame as a bevelled border round each ──
const nodes = new Map<string, V3>()
for (const tr of tris) {
  const c = unit([(tr[0][0] + tr[1][0] + tr[2][0]) / 3, (tr[0][1] + tr[1][1] + tr[2][1]) / 3, (tr[0][2] + tr[1][2] + tr[2][2]) / 3])
  if (ZC + c[2] * R < -1.5 && tr.every((v) => ZC + v[2] * R < 0)) continue
  const outer = tr.map((v) => world(v))
  const cen = world(c, R)
  const inner = outer.map((v) => {
    const w: V3 = [cen[0] + (v[0] - cen[0]) * INSET, cen[1] + (v[1] - cen[1]) * INSET, cen[2] + (v[2] - cen[2]) * INSET]
    const d = Math.hypot(w[0], w[1], w[2] - ZC), k = (d - RECESS) / d
    return [w[0] * k, w[1] * k, ZC + (w[2] - ZC) * k] as V3
  })
  const out: V3 = [c[0], c[1], c[2]]
  emit(skin, inner, out)
  for (let i = 0; i < 3; i++) emit(frame, [outer[i], outer[(i + 1) % 3], inner[(i + 1) % 3], inner[i]], out)
  for (const v of tr) if (ZC + v[2] * R > 1.0) nodes.set(v.map((x) => x.toFixed(4)).join(','), v)
}

// ── Lamps at the nodes: small beads standing just off the frame ──
for (const v of nodes.values()) {
  const c = world(v, R + 0.15), r = 0.4
  const ax: V3[] = [[r, 0, 0], [-r, 0, 0], [0, r, 0], [0, -r, 0], [0, 0, r], [0, 0, -r]]
  const P = (i: number): V3 => [c[0] + ax[i][0], c[1] + ax[i][1], c[2] + ax[i][2]]
  for (const [a, b] of [[0, 2], [2, 1], [1, 3], [3, 0]]) {
    emit(lamp, [P(a), P(b), P(4)], [ax[a][0] + ax[b][0], ax[a][1] + ax[b][1], r])
    emit(lamp, [P(b), P(a), P(5)], [ax[a][0] + ax[b][0], ax[a][1] + ax[b][1], -r])
  }
}

// ── The dark plinth ring at the foot ──
{
  const rb = Math.sqrt(R * R - ZC * ZC) + 0.25
  const ring: XY[] = Array.from({ length: 32 }, (_, i) => [rb * Math.cos((i / 32) * Math.PI * 2), rb * Math.sin((i / 32) * Math.PI * 2)] as XY)
  smoothWall(base, ring, 0, 1.1)
  const inner = ring.map(([x, y]) => [x * 0.97, y * 0.97] as XY)
  for (let i = 0; i < 32; i++) {
    const j = (i + 1) % 32
    base.quad([ring[i][0], ring[i][1], 1.1], [ring[j][0], ring[j][1], 1.1], [inner[j][0], inner[j][1], 1.1], [inner[i][0], inner[i][1], 1.1])
  }
}

const { save } = await import('./atl-flatiron-building')
await save('tor-cinesphere', 'Cinesphere', [
  { part: frame, material: { ...finish('cin-frame', 0xf4f3ee), floodlight: (p: V3) => (p[2] < 14 ? 0.35 : 0.15) } },
  { part: skin, material: finish('cin-panel', 0xc9d0d6) },
  { part: base, material: finish('cin-plinth', 0x5d636b) },
  { part: lamp, material: { name: 'lamp', color: 0xe8e4da, roughness: 0.6 } },
], { anchor: [43.6277561, -79.418173], bearing: 0 }, 5000)
