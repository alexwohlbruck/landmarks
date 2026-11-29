/**
 * Ripley's Aquarium of Canada, Toronto (2013, B+H Architects / Peckham &
 * Guyton) — original procedural geometry, CC0-1.0.
 * bun generators/tor-ripleys-aquarium.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground (the plaza in front of the entrance). Bearing 0. Anchor =
 * centroid of OSM way/197447638: -79.3861597, 43.6424603. Elevation 0.
 *
 * Identity (photos below):
 *  1. The faceted roof that rises to a sharp, deeply overhanging prow over
 *     the south-west entrance and slopes down toward the east and north-east.
 *                                            (eurocar, antony, kudlacz)
 *  2. The pale grey panel cladding with its scattered dark-grey "pixel"
 *     pattern on the long sloping walls. (The lead's note said blue-green;
 *     every photo shows pale grey and charcoal, so that is what is drawn.)
 *  3. The two-storey glass wall under the prow, the entrance and exit doors,
 *     the broad terrace and stairs down to the plaza.         (eurocar, antony)
 *  4. The white screen pylon standing at the east end of the entrance.
 *
 * Plan: OSM way/197447638 (the roof outline) and its parts
 * way/888530155 and 1103984616-627 turned into the frame. The terrace part
 * (1103984621, 3 m) has its inner edge on the glass wall, so the glass is
 * drawn on that line and the roof outline beyond it is the overhanging
 * prow; the steps are drawn on their OSM parts at OSM's heights (1.5, 3).
 * Heights: City of Toronto 3D Massing 2025 (lidar-derived): the building's
 * top 15.4 m over its own ground, which stands about 2 m over the plaza:
 * the prow drawn at 17 m over the base. OSM: the entrance block 16, the
 * body 12 (over its ground), the terrace 3. The fall of the roof to about
 * 7.5 m at the east and north-east ends is estimated from eurocar and
 * kudlacz (the sloping wall against the doors and people); only the
 * entrance block reaches the top, the sides fall away from it at once
 * (antony). The massing's average (9.3 + 2) agrees.
 * Ground: Mapterhorn here shows the plaza 0-1 m over the base, the streets
 * east and north 2.5-3 m, and partly the building itself (up to 7 m).
 * Colour: cladding #dfe1e2 with pixels #6f767c (eurocar, antony); glass a
 * light reflective grey-blue #a9bfd1; the pylon's screen as a lit `neon`.
 * Left out: the lettering on the fascia, the soffit's ribs.
 *
 * Night: the lobby glass is `window` (it glows), the doors `entrance`, the
 * screen `neon-screen`. The cladding is not floodlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  eurocar "Ripley's Aquarium of Canada, Toronto, Ontario.jpg", EuroCarGT,
 *          CC BY-SA 4.0 (south-west, the entrance and the east slope)
 *  antony  "Ripley's Aquarium Canada 2023.jpg", Antony-22, CC BY-SA 4.0
 *          (south-west, from the CN Tower's base)
 *  kudlacz "Building Ripley's Aquarium of Canada (10823234174).jpg", Peter
 *          Kudlacz, CC BY 2.0 (west, 2013)
 *  bahga   "Ripley's Aquarium of Canada 1.jpg", Sarbjit Bahga, CC BY-SA 4.0
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No look-only sources. No commercial imagery.
 *
 * Doubts: the north and east sides and the roof are not photographed close
 * up; their heights are the slope read from the south-west.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { onWall, rectShape } from './atl-tech-tower'
import { prism, save, type XY } from './atl-flatiron-building'

const clad = new Part(), pix = new Part(), glass = new Part(), door = new Part(), screen = new Part()

// the roof outline (counter-clockwise) and its heights over the base
const O: XY[] = [[24.5, 41.0], [24.0, 42.5], [20.5, 54.8], [0.0, 49.0], [3.1, 38.8], [-2.2, 37.3], [-33.6, 28.2], [-34.5, 28.0], [-43.3, -11.0], [-44.7, -17.3], [-51.8, -30.7], [-41.6, -41.5], [-35.8, -47.7], [-12.7, -39.9], [-5.5, -37.6], [-2.4, -36.7], [3.6, -34.8], [7.0, -33.7], [43.5, -23.6], [49.2, -20.1], [43.4, 16.1], [37.2, 33.3]]
const HO = [6.5, 6.5, 6, 6, 7, 7.5, 8, 8, 9, 11, 16, 17, 17, 17, 14, 12, 10, 9, 5, 5, 5, 6]
// how far each wall's top leans in (the sloping, pixel-clad walls of the east and north)
const LEAN = [0.45, 0.45, 0.45, 0.45, 0.45, 0.45, 0.4, 0.4, 0.3, 0, 0, 0, 0, 0, 0, 0.15, 0.3, 0.45, 0.55, 0.55, 0.55, 0.5]
// the glass line under the prow (the terrace's inner edge), from O[9] round to O[13]
const GL: XY[] = [[-45.0, -21.9], [-43.8, -23.8], [-45.3, -28.1], [-37.0, -36.7], [-30.3, -43.9]]
const HG = [11.5, 13, 15, 17, 17]
const SOFFIT = 3.0, GLASS_SOFFIT = 5.5, TERRACE = 3.0

const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]
/** A quad on a wall a→b (outside to the right), bottom za0/zb0, top za1/zb1. */
function quad(p: Part, a: XY, b: XY, za0: number, zb0: number, za1: number, zb1: number) {
  const A = v3(a, za0), B = v3(b, zb0), C = v3(b, zb1), D = v3(a, za1)
  p.tri(A, B, C)
  p.tri(A, C, D)
}
/** Ear clipping of a simple counter-clockwise polygon: index triangles. */
function earclip(r: XY[]): [number, number, number][] {
  const idx = r.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const i = idx[(k + idx.length - 1) % idx.length], j = idx[k], l = idx[(k + 1) % idx.length]
      if (cr(r[i], r[j], r[l]) <= 1e-9) continue
      const inside = idx.some((m) => m !== i && m !== j && m !== l && cr(r[i], r[j], r[m]) > 0 && cr(r[j], r[l], r[m]) > 0 && cr(r[l], r[i], r[m]) > 0)
      if (inside) continue
      out.push([i, j, l]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}
// a cheap deterministic hash for the pixel pattern
const hash = (a: number, b: number) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s) }

// the tops of the walls: each outline vertex pulled in toward the middle by its lean
const OT: XY[] = O.map(([x, y], i) => { const l = Math.hypot(x, y) || 1, d = LEAN[i] * HO[i]; return [x - (x / l) * d, y - (y / l) * d] as XY })

// ── The roof: a faceted surface over the tops of the walls ──
for (const [i, j, k] of earclip(OT)) clad.tri(v3(OT[i], HO[i]), v3(OT[j], HO[j]), v3(OT[k], HO[k]))
// the pixel pattern carries on over the sloping roof (it is the same cladding): dark cells on each facet's plane
for (const [i, j, k] of earclip(OT)) {
  const A = v3(OT[i], HO[i]), B = v3(OT[j], HO[j]), C = v3(OT[k], HO[k])
  const nx = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), nz = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])
  const zAt = (x: number, y: number) => A[2] - (nx * (x - A[0]) + ny * (y - A[1])) / nz + 0.06
  const cr = (p: XY, q: V3, r: V3) => (r[0] - q[0]) * (p[1] - q[1]) - (r[1] - q[1]) * (p[0] - q[0])
  const inside = (p: XY) => cr(p, A, B) >= 0.3 && cr(p, B, C) >= 0.3 && cr(p, C, A) >= 0.3
  for (let x = Math.floor(Math.min(A[0], B[0], C[0]) / 4.4) * 4.4; x < Math.max(A[0], B[0], C[0]); x += 4.4) for (let y = Math.floor(Math.min(A[1], B[1], C[1]) / 2.2) * 2.2; y < Math.max(A[1], B[1], C[1]); y += 2.2) {
    if (hash(x, y) > 0.24) continue
    const q: XY[] = [[x, y], [x + 4.0, y], [x + 4.0, y + 1.8], [x, y + 1.8]]
    if (!q.every(inside)) continue
    pix.tri(v3(q[0], zAt(...q[0])), v3(q[1], zAt(...q[1])), v3(q[2], zAt(...q[2])))
    pix.tri(v3(q[0], zAt(...q[0])), v3(q[2], zAt(...q[2])), v3(q[3], zAt(...q[3])))
  }
}

// ── The prow: its soffit (rising toward the glass) and its fascia ──
{
  const P: XY[] = [O[9], O[10], O[11], O[12], O[13], ...[...GL].reverse()]
  const HP = [...[9, 10, 11, 12, 13].map((i) => HO[i] - SOFFIT), ...[...HG].reverse().map((h) => h - GLASS_SOFFIT)]
  HP[4] = HO[13] - GLASS_SOFFIT // the glass meets the outline at O[13]
  for (const [i, j, k] of earclip(P)) pix.tri(v3(P[i], HP[i]), v3(P[k], HP[k]), v3(P[j], HP[j]))
  for (let i = 9; i < 13; i++) quad(clad, O[i], O[i + 1], HP[i - 9], i + 1 === 13 ? HO[13] - GLASS_SOFFIT : HP[i - 8], HO[i], HO[i + 1])
}

/** A point on a leaning wall: u along the bottom a→b, z up (to the top edge a'→b'). */
function lean(a: XY, b: XY, at2: XY, bt: XY, ha: number, hb: number, u: number, z: number, off: number): V3 {
  const h = ha + (hb - ha) * u, t = Math.min(1, z / h)
  const bot: XY = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], top: XY = [at2[0] + (bt[0] - at2[0]) * u, at2[1] + (bt[1] - at2[1]) * u]
  // the face normal: outward from the wall
  const ex = b[0] - a[0], ey = b[1] - a[1], L = Math.hypot(ex, ey), n: XY = [ey / L, -ex / L]
  const inward = ((bot[0] - top[0]) * n[0] + (bot[1] - top[1]) * n[1]) / h // horizontal run per metre of rise
  const nz = inward, nl = Math.hypot(1, nz)
  return [bot[0] + (top[0] - bot[0]) * t + (n[0] / nl) * off, bot[1] + (top[1] - bot[1]) * t + (n[1] / nl) * off, z + (nz / nl) * off]
}

// ── The walls: the enclosed ring is the outline with the glass line in place of the prow ──
const E: XY[] = [...O.slice(0, 10), ...GL, ...O.slice(13)]
const ET: XY[] = [...OT.slice(0, 10), ...GL, ...OT.slice(13)]
const HE = [...HO.slice(0, 10), ...HG, ...HO.slice(13)]
for (let i = 0; i < E.length; i++) {
  const j = (i + 1) % E.length, a = E[i], b = E[j], ha = HE[i], hb = HE[j]
  if (i >= 10 && i <= 14) { // the glass wall, from GL[0] round to O[13]
    const gb = j === 15 ? HO[13] - GLASS_SOFFIT : hb - GLASS_SOFFIT
    quad(clad, a, b, 0, 0, TERRACE, TERRACE)
    quad(glass, a, b, TERRACE, TERRACE, ha - GLASS_SOFFIT, gb)
    for (const z of [7.4]) onWall(pix, a, b, rectShape(0, Math.hypot(b[0] - a[0], b[1] - a[1]), z, z + 0.25), 0.1)
    continue
  }
  if (i === 9) { quad(clad, a, b, 0, 0, ha - SOFFIT, hb - GLASS_SOFFIT); continue } // under the prow's west end
  const at2 = ET[i], bt = ET[j]
  clad.tri(v3(a, 0), v3(b, 0), v3(bt, hb))
  clad.tri(v3(a, 0), v3(bt, hb), v3(at2, ha))
  // the pixel pattern: dark panels in a scattered grid, kept under the wall's top
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), cw = 2.6, ch = 1.15
  for (let s = 0.3; s + cw < L - 0.3; s += cw + 0.25) for (let z = 0.6; ; z += ch + 0.2) {
    const u0 = s / L, w = cw * (hash(i * 31 + s, z) < 0.15 ? 0.5 : 1), u1 = (s + w) / L
    if (z + ch > Math.min(ha + (hb - ha) * u0, ha + (hb - ha) * u1) - 0.4) break
    if (hash(i * 31 + s, z) > 0.33 + 0.25 * (z / 12)) continue
    const q = [lean(a, b, at2, bt, ha, hb, u0, z, 0.05), lean(a, b, at2, bt, ha, hb, u1, z, 0.05), lean(a, b, at2, bt, ha, hb, u1, z + ch, 0.05), lean(a, b, at2, bt, ha, hb, u0, z + ch, 0.05)]
    pix.tri(q[0], q[1], q[2]); pix.tri(q[0], q[2], q[3])
  }
}

// ── The glass wall's entrance and exit doors ──
{
  const a = GL[4], b = O[13], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (const s of [4.2, L - 4.4]) {
    onWall(door, a, b, rectShape(s - 2.0, s + 2.0, TERRACE, TERRACE + 3.2), 0.06)
    onWall(pix, a, b, rectShape(s - 2.2, s + 2.2, TERRACE + 3.2, TERRACE + 3.9), 0.07)
  }
}

// ── The terrace and the stairs (OSM parts, at their heights) ──
const ccw = (r: XY[]) => (r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) < 0 ? [...r].reverse() : r)
const TERR: XY[] = [[-2.4, -36.7], [-1.3, -40.0], [-3.1, -40.5], [-34.6, -49.8], [-42.1, -42.0], [-47.2, -28.2], [-45.0, -21.9], [-43.8, -23.8], [-45.3, -28.1], [-37.0, -36.7], [-30.3, -43.9], [-12.7, -39.9], [-5.5, -37.6]]
prism(clad, ccw(TERR), 0, TERRACE, clad, 0.05)
for (const [r, h] of [
  [[[-48.4, -31.9], [-47.2, -28.2], [-42.1, -42.0], [-44.1, -43.3]], 2.25],
  [[[-34.6, -49.8], [-42.1, -42.0], [-44.1, -43.3], [-37.2, -50.5]], 2.25],
  [[[-37.2, -50.5], [-44.1, -43.3], [-48.4, -31.9], [-45.3, -44.1], [-38.7, -50.9]], 1.2],
  [[[-45.3, -44.1], [-38.7, -50.9], [-41.5, -51.7], [-47.8, -45.2]], 0.6],
  [[[-48.4, -31.9], [-45.3, -44.1], [-47.8, -45.2], [-50.0, -35.7]], 0.6],
  [[[-2.4, -36.7], [-1.3, -40.0], [4.7, -38.2], [3.6, -34.8]], 1.5],
] as [XY[], number][]) prism(clad, ccw(r), 0, h, clad, 0.05)

// ── The screen pylon at the east end of the entrance ──
{
  const c: XY = [-7.6, -43.6], t: XY = [0.952, 0.304], n: XY = [0.304, -0.952]
  const rect = (hw: number, hd: number): XY[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [c[0] + t[0] * u * hw + n[0] * v * hd, c[1] + t[1] * u * hw + n[1] * v * hd] as XY)
  prism(clad, rect(0.8, 0.8), 0, 7.6, null, 0)
  prism(clad, rect(3.0, 1.0), 7.6, 13.2, clad, 0.1)
  const a: XY = rect(3.0, 1.0)[0], b: XY = rect(3.0, 1.0)[1]
  onWall(screen, a, b, rectShape(0.35, 5.65, 8.0, 12.8), 0.05)
}

if (process.env.DBG) console.log({ clad: clad.triangles, pix: pix.triangles, glass: glass.triangles, door: door.triangles, screen: screen.triangles })
await save('tor-ripleys-aquarium', "Ripley's Aquarium of Canada", [
  { part: clad, material: finish('rac-cladding', 0xdfe1e2) },
  { part: pix, material: finish('rac-pixel', 0x6f767c) },
  { part: glass, material: { name: 'window', color: 0xa9bfd1, roughness: 0.35 } },
  { part: door, material: PALETTE.entrance },
  { part: screen, material: finish('neon-screen', 0x3d4a5a) },
], { height: 17, anchor: [43.6424603, -79.3861597], bearing: 0 }, 5000)
