/**
 * Saint Andrew's Church, Kyiv (Bartolomeo Rastrelli, 1747-1762): turquoise and white Baroque church with a teal dome,
 * four corner towers and gold ornament, on a stylobate building at the edge of the hill, with its long outside stair.
 * Coarse and detail model from one set of measures.
 *
 * SOURCES. Outline and parts: OpenStreetMap way/63112440, 514034317, 533494431 and their building:part ways (ODbL; about
 * 4.7 % larger than the published length, scaled by 0.955). Published (https://en.wikipedia.org/wiki/St_Andrew%27s_Church,_Kyiv):
 * height 50 m, length 31.7 m, width 20.4 m, two-storey stylobate, architect and dates. Wikidata Q167321 gives 46 m; the photos
 * agree with 50 m from the terrace to the top of the cross.
 * Photos (Wikimedia Commons; cameras of the first seven solved together, 1-3 pixels off):
 *  - "Андріївська церква, вид зверху" and "... вид зверху на дах церкви", Wavemeart, 2021, CC BY-SA 4.0 (aerial, above)
 *  - "Андріївська церква на Андріївському узвозі, Поділ, Київ", Yuri369, 2022, CC BY-SA 4.0 (stair, south)
 *  - "Андріївська церква, вид зі східної сторони", Fatbool, 2011, CC BY-SA 4.0 (chancel, east; terrace then under repair)
 *  - "St. Andrew's Church, South View" and "... West View", Andrew Milligan sumo, CC BY 2.0
 *  - "Kyiv - Andriivska church in the spring morning", Віктор Полянко, 2024, CC BY-SA 4.0 (from afar)
 *  - "Андріївська церква на Подолі", Волтарс, 2026, CC BY-SA 4.0 (present state; no lasting damage seen)
 *  - "Kyiv-Saint Andrew's church at night in November 2024", Galvm, CC BY-SA 4.0 (floodlight)
 *
 * MEASURED in those photos, metres over the terrace: every height and width of the church, towers, drum, dome, terrace edge,
 * stair (three flights, landings at -3.05 and -6.1) and the windows of the stylobate building; good to about 0.2 m, the
 * stylobate's lower windows and the low wing to about 0.4 m. ESTIMATED: depth of mouldings and reveals, sizes of the gold
 * ornament, step counts, the slope of the grass (about 44 degrees), lamps. SIMPLIFIED: the gold cartouches are plain bosses,
 * the garlands on the tower feet are missing, the balusters wider apart than real. LEFT OUT: the fence round the mound, benches,
 * street lamps below, wires and pipes on the church, a protective film seen on photos of 2026.
 *
 * GROUND. The map's terrain (Mapterhorn) lacks the mound the church stands on and lies up to 13 m too low on its north and
 * east side, so the mound is part of the model, as grass, and runs down into the terrain on all sides (TERRAIN below is the
 * terrain's own grid). y = 0 is the lowest ground under it. FLOOR is the lift: it puts the walk in front of the street
 * facade (10 m under the terrace, y = 10.5) and the foot of the stair (y = 11.1) at the drawn street. Below them plain base
 * walls run down to y = 0. The grass is cut off where it meets the drawn ground, with a wall from the cut down to y = 0.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { block, box, curve, domeCross, lathe, on, plane, plate, raise, save, thin, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

export type P2 = [number, number]
const FLOOR = 20.5 // the church's terrace over y = 0 (see the header)
const Y0 = 4.1 // y = 0 in the terrain table below

const WHITE = finish('plaster-white', 0xf3f0e8), TURQ = finish('plaster-turquoise', 0x86d3cc), GREEN = finish('roof-green', 0x4f8a62, 0.8), TEAL = finish('dome-teal', 0x226459, 0.6)
const GOLD = finish('gold-leaf', 0xe0ab45, 0.27, 1), DOOR = finish('door-oak', 0x6b4a38), PAVE = finish('terrace-paving', 0xcbb6a0, 0.9), IRON = finish('iron-dark', 0x4a4c50), GREY = finish('base-grey', 0xa3a4a3, 0.9)
const GRASS = finish('grass', 0x8fae6b, 0.95), STEP = finish('granite-brown', 0x57443f)

type M = { W: Part; Q: Part; G: Part; D: Part; A: Part; GL: Part; DR: Part; PV: Part; IR: Part; B: Part; GR: Part; ST: Part }

// ---------------------------------------------------------------------------- small tools

/** Outward unit normal (right of travel) between two points. */
export const nrm = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }

/** The path moved `o` outward, mitred. */
export function offset(path: P2[], o: number, shut: boolean): P2[] {
  const n = path.length
  return path.map((c, i) => {
    const a = shut || i > 0 ? path[(i + n - 1) % n] : null, b = shut || i < n - 1 ? path[(i + 1) % n] : null
    const m = a ? nrm(a, c) : nrm(c, b!), k = b ? nrm(c, b) : m, d = Math.max(0.35, 1 + m[0] * k[0] + m[1] * k[1])
    return [c[0] + ((m[0] + k[0]) * o) / d, c[1] + ((m[1] + k[1]) * o) / d]
  })
}

/** A moulding [out, z] swept along a path that keeps the building on its left; `dz` lifts single points of the path. */
export function sweep(p: Part, path: P2[], prof: P2[], shut = false, dz?: number[]) {
  const rows = prof.map(([o, z]) => offset(path, o, shut).map((c, i) => [c[0], c[1], z + (dz?.[i] ?? 0)] as V3)), n = path.length
  for (let i = 0; i < (shut ? n : n - 1); i++) for (let k = 0; k < prof.length - 1; k++) {
    const j = (i + 1) % n, h = shut || i > 0 ? (i + n - 1) % n : i, l = shut || j < n - 1 ? (j + 1) % n : j, f = nrm(path[i], path[j]), near = (a: P2, b: P2): P2 => { if (a === b) return f; const g = nrm(a, b); return g[0] * f[0] + g[1] * f[1] > 0.8 ? [f[0] + g[0], f[1] + g[1]] : f }
    const e = near(path[h], path[i]), g = near(path[j], path[l]), dr = prof[k + 1][0] - prof[k][0], dh = prof[k + 1][1] - prof[k][1], N = (q: P2): V3 => { const w = Math.hypot(...q); return [(q[0] / w) * dh, (q[1] / w) * dh, -dr] }
    if (e === f && g === f) p.quad(rows[k][i], rows[k][j], rows[k + 1][j], rows[k + 1][i])
    else soft(p, [rows[k][i], rows[k][j], rows[k + 1][j], rows[k + 1][i]], [N(e), N(g), N(g), N(e)])
  }
  if (!shut) for (const e of [0, n - 1]) { // flat ends
    const c = path[e], r = rows.map((q) => q[e])
    for (let k = 0; k < r.length - 1; k++) {
      const a: V3 = [c[0], c[1], r[k][2]], b: V3 = [c[0], c[1], r[k + 1][2]]
      if (e) { p.tri(r[k], a, r[k + 1]); p.tri(a, b, r[k + 1]) } else { p.tri(a, r[k], r[k + 1]); p.tri(a, r[k + 1], b) }
    }
  }
}

/** A box whose plan is any convex counter-clockwise ring. */
export function prism(p: Part, ring: P2[], z0: number, z1: number, top = true, foot = false) {
  const r = (z: number) => ring.map((c) => [c[0], c[1], z] as V3)
  p.loft([r(z0), r(z1)]); if (top) p.cap(r(z1), true); if (foot) p.cap(r(z0), false)
}

/** A frame turned to a direction: r runs along `a` (radians), u to its left. */
export const turned = (c: P2, a: number) => (u: number, r: number): P2 => [c[0] + r * Math.cos(a) - u * Math.sin(a), c[1] + r * Math.sin(a) + u * Math.cos(a)]

const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
/** A triangle or a quad with a normal at each corner, so that small round things look round. */
export const soft = (p: Part, c: V3[], n: V3[]) => { for (let i = 1; i + 1 < c.length; i++) p.tri(c[0], c[i], c[i + 1], undefined, undefined, undefined, [unit(n[0]), unit(n[i]), unit(n[i + 1])]) }
/** A direction on a plane: along it, up, out of it. */
const dir = (P: Plane, u: number, z: number, d: number): V3 => [P.u[0] * u + P.n[0] * d, P.u[1] * u + P.n[1] * d, z]

/** A gold lump on a plane: a rounded, pointed boss standing from d0 to d1. */
export function lump(p: Part, P: Plane, u: number, z: number, w: number, h: number, d0: number, d1: number, n = 6) {
  const q = Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + (i * 2 * Math.PI) / n; return [Math.cos(a), Math.sin(a)] as P2 }), at = (e: P2) => on(P, u + (w / 2) * e[0], z + (h / 2) * e[1], d0)
  for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n]; soft(p, [at(a), at(b), on(P, u, z, d1)], [dir(P, a[0], a[1], 0.5), dir(P, b[0], b[1], 0.5), dir(P, 0, 0, 1)]) }
}

/** A loft shaded smoothly up its height but with crisp corners round its plan. */
export function flow(p: Part, rings: V3[][]) {
  const n = rings[0].length, K = rings.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, N = rings.map((_, k) => { const a = rings[Math.max(0, k - 1)], b = rings[Math.min(K - 1, k + 1)], e = [0, 1, 2].map((q) => rings[k][j][q] - rings[k][i][q]), g = [0, 1, 2].map((q) => b[i][q] + b[j][q] - a[i][q] - a[j][q]); return [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]] as V3 })
    for (let k = 0; k < K - 1; k++) soft(p, [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]], [N[k], N[k], N[k + 1], N[k + 1]])
  }
}

/** A strip between two rows of points (seen from outside: first row below, left to right), shaded as one curved surface. */
export function skin(p: Part, lo: V3[], hi: V3[]) {
  const f = lo.slice(1).map((_, i) => { const a = lo[i], b = lo[i + 1], c = hi[i], d = hi[i + 1], x = [0, 1, 2].map((k) => b[k] + d[k] - a[k] - c[k]), y = [0, 1, 2].map((k) => c[k] + d[k] - a[k] - b[k]); return unit([x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]) })
  const N = lo.map((_, i) => { const a = f[Math.max(0, i - 1)], b = f[Math.min(f.length - 1, i)]; return [a[0] + b[0], a[1] + b[1], a[2] + b[2]] as V3 })
  for (let i = 0; i < f.length; i++) soft(p, [lo[i], lo[i + 1], hi[i + 1], hi[i]], [N[i], N[i + 1], N[i + 1], N[i]])
}

/** A flat lid over a star-shaped ring round a centre. */
export const lid = (p: Part, c: P2, r: V3[]) => r.forEach((a, i) => p.tri([...c, a[2]] as V3, a, r[(i + 1) % r.length]))

/** A gold wreath round a window: a rounded ring, highest in its middle, both edges on the wall. */
export function wreath(p: Part, P: Plane, u: number, z: number, r0: number, r1: number, d: number, n: number, wob = 0, kz = 1) {
  const row = (r: number, d: number, k: number) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n, e = r + (i % 2 ? wob : 0), c = Math.cos(a), t = Math.sin(a); return { p: on(P, u + e * c, z + e * t * kz, d), n: dir(P, k * c, k * t, 0.5) } })
  const rows = [row(r0, 0, -0.8), row((r0 + r1) / 2, d, 0), row(r1, 0, 0.8)]
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, c = [rows[k][i], rows[k + 1][i], rows[k + 1][j], rows[k][j]]; soft(p, c.map((e) => e.p), c.map((e) => e.n)) }
}

/** A raised ring between two outlines of the same length, counter-clockwise seen from outside. */
export function band(p: Part, P: Plane, inn: P2[], out: P2[], d0: number, d1: number, shut = true, din = d0) {
  const n = inn.length
  for (let i = 0; i < (shut ? n : n - 1); i++) {
    const j = (i + 1) % n
    p.quad(on(P, ...inn[i], d1), on(P, ...out[i], d1), on(P, ...out[j], d1), on(P, ...inn[j], d1))
    p.quad(on(P, ...out[i], d0), on(P, ...out[j], d0), on(P, ...out[j], d1), on(P, ...out[i], d1))
    p.quad(on(P, ...inn[j], din), on(P, ...inn[i], din), on(P, ...inn[i], d1), on(P, ...inn[j], d1))
  }
  if (!shut) for (const [i, f] of [[0, 1], [n - 1, 0]]) { const q: [V3, V3, V3, V3] = [on(P, ...inn[i], d0), on(P, ...out[i], d0), on(P, ...out[i], d1), on(P, ...inn[i], d1)]; f ? p.quad(...q) : p.quad(q[1], q[0], q[3], q[2]) }
}
export const circle = (u: number, z: number, r: number, n: number, wob = 0): P2[] => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n, k = r + (i % 2 ? wob : 0); return [u + k * Math.cos(a), z + k * Math.sin(a)] as P2 })
export const arc = (u: number, half: number, foot: number, rise: number, n: number): P2[] => { const R = (half * half + rise * rise) / (2 * rise), t = Math.asin(Math.min(1, half / R)); return Array.from({ length: n + 1 }, (_, i) => { const a = -t + (2 * t * i) / n; return [u + R * Math.sin(a), foot + rise - R + R * Math.cos(a)] as P2 }) }

// ---------------------------------------------------------------------------- the church's walls

const EAVE = 14.45, OUT = 0.8 // top and reach of the main cornice

/** A pilaster on its pedestal: shaft w wide at u, with its gold capital and the white block over it in the frieze. */
function pilaster(m: M, P: Plane, u: number, w: number, fine: boolean, foot = 0) {
  const W = m.W, h = w / 2
  if (!fine) { block(W, P, u - h, u + h, foot, 11.2, 0, 0.26, false); capital(m.A, P, u, w, fine); return }
  block(W, P, u - h, u + h, 4.3, 11.2, 0, 0.26, false)
  block(W, P, u - h - 0.16, u + h + 0.16, foot, 4.3, 0, 0.42)
  { block(W, P, u - h - 0.26, u + h + 0.26, 3.5, 3.85, 0, 0.55) }
  capital(m.A, P, u, w, fine)
  block(W, P, u - h - 0.05, u + h + 0.05, 12.12, 13.94, 0, 0.54, false)
}
/** A gold capital on a plane: a flared bell, in the detail model with leaves and corner scrolls. */
function capital(p: Part, P: Plane, u: number, w: number, fine: boolean, z0 = 11.15, z1 = 12.09, d = 0.26) {
  const k = z1 - z0, e = k * 0.17, rows: [number, number, number][] = fine ? [[0.02, 0.05, z0], [0.05, 0.09, z0 + k * 0.62], [e, e * 1.3, z0 + k * 0.88], [e, e * 1.3, z1]] : [[0.02, 0.08, z0], [e, e * 1.3, z1]]
  const R = ([s, o, z]: [number, number, number]): V3[] => [on(P, u - w / 2 - s, z, 0), on(P, u - w / 2 - s, z, d + o), on(P, u + w / 2 + s, z, d + o), on(P, u + w / 2 + s, z, 0)]
  const q = rows.map(R), side = (a: number, b: number) => { for (let i = 0; i < q.length - 1; i++) p.quad(q[i][a], q[i][b], q[i + 1][b], q[i + 1][a]) }
  const at = on(P, u, 0, 0), open = [[5.9, -15.8], [6.55, 10.7]].some(([x, y]) => Math.abs(Math.abs(at[0]) - x) < 0.3 && Math.abs(at[1] - y) < 0.3) // from afar only those at free corners show their sides
  side(1, 2); if (fine || open) { side(0, 1); side(2, 3) }
  const t = q[q.length - 1], f = q[0]; p.quad(t[0], t[1], t[2], t[3])
  if (!fine) return
  p.quad(f[3], f[2], f[1], f[0])
  if (w < 0.8) return
  const n = w > 1.2 ? 3 : 2; for (let i = 0; i < n; i++) lump(p, P, u - w / 2 + ((i + 0.5) * w) / n, z0 + k * 0.33, (w / n) * 0.92, k * 0.62, d + 0.05, d + 0.05 + k * 0.17, 4)
  for (const s of [-1, 1]) lump(p, P, u + s * (w / 2 - k * 0.08), z0 + k * 0.76, k * 0.44, k * 0.44, d + 0.07, d + 0.09 + k * 0.24, 4)
}

/** One bay: arched window (or the portal, or a blind niche) under its hood, and the round window in its gold wreath. */
function bay(m: M, P: Plane, u0: number, u1: number, u: number, kind: 'window' | 'door' | 'blind', fine: boolean, kz = 1) {
  const { W, Q, A } = m, dark = m.IR, w = kind === 'door' ? 2.3 : 2, sill = kind === 'door' ? (fine ? 0.32 : 0) : 1.95, top = 6.1
  const arch: Hole = { u, w, sill, top, head: 'round', fill: kind === 'door' ? m.DR : kind === 'blind' ? Q : m.GL, depth: kind === 'blind' ? 0.14 : 0.42, frame: { w: 0.42, out: 0.2, part: W }, bars: kind === 'window' ? { v: 2, h: 3, part: dark } : undefined }
  if (!fine && kind === 'blind') arch.fill = undefined
  wall(Q, P, u0, u1, 0, 7, [arch], fine, 5)
  wall(Q, P, u0, u1, 7, EAVE - 0.3, [{ u, w: 1.9, sill: 10.1 - 0.95 * kz, top: 10.1 + 0.95 * kz, head: 'oval', fill: m.GL, depth: 0.32, frame: { w: 0.2, out: 0.16, part: W } }], fine, 8)
  if (!fine) {
    plate(W, P, [[u - 1.8, 7.1], [u + 1.8, 7.1], [u + 1.2, 7.8], [u, 8.15], [u - 1.2, 7.8]], 0, 0.3)
    wreath(A, P, u, 10.1, 0.95, 1.65, 0.25, 6, 0, kz)
    return
  }
  if (kind === 'door') { // panelled leaves, a meeting stile and a fanlight bar
    block(dark, P, u - 1.1, u + 1.1, 4.75, 4.95, -0.42, -0.3); block(m.DR, P, u - 0.06, u + 0.06, sill, 4.75, -0.42, -0.3)
    for (const s of [-1, 1]) for (const [a, b] of [[0.5, 1.5], [1.75, 3], [3.25, 4.5]]) block(m.DR, P, u + s * 0.58 - 0.36, u + s * 0.58 + 0.36, a, b, -0.42, -0.34)
  }
  // scrolled sides, the panel over the arch, the curved hood and its cartouche
  for (const s of [-1, 1]) {
    const q = ([[1.42, sill], [1.85, sill], [2.0, 5.2], [1.72, 5.95], [1.62, 7.2], [1.3, 7.2], [1.42, 6.2]] as P2[]).map(([a, z]) => [u + s * a, z] as P2)
    plate(W, P, s > 0 ? q : [...q].reverse(), 0, 0.3)
  }
  plate(W, P, [[u + 1.42, 6.2], [u + 1.3, 7.2], [u - 1.3, 7.2], [u - 1.42, 6.2], [u - 1.1, 6.45], [u - 0.5, 6.62], [u + 0.5, 6.62], [u + 1.1, 6.45]], 0, 0.14)
  const hood = arc(u, 1.8, 7.2, 0.72, 8); band(W, P, hood.map(([a, z]) => [a, z] as P2).reverse(), hood.map(([a, z]) => [u + (a - u) * 1.12, z + 0.3] as P2).reverse(), 0, 0.5, false)
  plate(W, P, [...hood].reverse().concat([[u - 1.8, 7.2]]).slice(0, 9), 0, 0.12)
  lump(A, P, u, 7.45, 0.8, 0.95, 0.1, 0.4); for (const s of [-1, 1]) lump(A, P, u + s * 0.42, 7.55, 0.5, 0.5, 0.1, 0.3, 4)
  // the wreath
  wreath(A, P, u, 10.1, 1.16, 1.5, 0.28, 20, 0.12, kz)
  for (const a of [0.35, 1.1, 2.04, 2.79, 3.5, 4.2, 5.22, 5.92]) lump(A, P, u + 1.5 * Math.cos(a), 10.1 + 1.55 * kz * Math.sin(a), 0.62, 0.62, 0, 0.36, 5)
  const g = (1 - kz) * 1.2 // the crest sits lower on the smaller windows
  plate(A, P, ([[1.15, 11.55], [1.0, 11.95], [0.45, 12.1], [0.3, 12.55], [0, 12.85], [-0.3, 12.55], [-0.45, 12.1], [-1.0, 11.95], [-1.15, 11.55], [-0.6, 11.35], [0.6, 11.35]] as P2[]).map(([a, z]) => [u + a, z - g] as P2), 0, 0.3)
  lump(A, P, u, 12.0 - g, 0.9, 1.2, 0.3, 0.55); lump(A, P, u, 8.7 + g * 0.6, 0.7, 0.7, 0, 0.36)
}

/** The main entablature along a path, architrave to cornice. */
function entablature(m: M, path: P2[], fine: boolean) {
  if (!fine) { sweep(m.W, path, [[0, 13.35], [OUT * 0.9, 14.05], [OUT, EAVE]]); return }
  sweep(m.W, path, [[0, 12.1], [0.3, 12.12], [0.4, 12.72], [0, 12.76]])
  sweep(m.W, path, [[0, 13.45], [0.62, 13.95], [0.62, 14.18], [OUT, 14.32], [OUT, EAVE]])
}

// ---------------------------------------------------------------------------- gold, onions, dome

/** Ribs up an onion: strings of gold beads, from afar a gold ridge. */
function beadRibs(p: Part, at: P2, prof: P2[], w: number, fine: boolean, phase: number, step: number) {
  const K = prof.length, nm = prof.map((_, k) => { const a = prof[Math.max(0, k - 1)], b = prof[Math.min(K - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] as P2 })
  for (let i = 0; i < 8; i++) {
    const a = phase + (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a), pt = (r: number, z: number, t: number): V3 => [at[0] + r * c - t * s, at[1] + r * s + t * c, z], dr = (r: number, z: number, t: number): V3 => [r * c - t * s, r * s + t * c, z]
    const g = w * 0.6, h = w * 0.6
    if (!fine) for (let k = 0; k < K - 1; k++) {
      const R = (e: number, t: number, o: number) => pt(prof[e][0] + nm[e][0] * o, prof[e][1] + nm[e][1] * o, t), N = (e: number, t: number) => dr(nm[e][0], nm[e][1], t)
      soft(p, [R(k, -g, -0.07), R(k, 0, h), R(k + 1, 0, h), R(k + 1, -g, -0.07)], [N(k, -1), N(k, 0), N(k + 1, 0), N(k + 1, -1)])
      soft(p, [R(k, 0, h), R(k, g, -0.07), R(k + 1, g, -0.07), R(k + 1, 0, h)], [N(k, 0), N(k, 1), N(k + 1, 1), N(k + 1, 0)])
    }
    if (!fine) continue
    let left = step * 0.5
    for (let k = 0; k < K - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], L = Math.hypot(r1 - r0, z1 - z0), nx = (z1 - z0) / L, nz = (r0 - r1) / L, b = w * 0.62, e0 = w * 0.74
      for (; left < L; left += step) {
        const t = left / L, r = r0 + (r1 - r0) * t + nx * b * 0.2, z = z0 + (z1 - z0) * t + nz * b * 0.2
        const q: [V3, V3][] = [[-nz * e0, nx * e0, -e0], [-nz * e0, nx * e0, e0], [nz * e0, -nx * e0, e0], [nz * e0, -nx * e0, -e0]].map(([x, y, e]) => [pt(r + x - nx * b * 0.35, z + y - nz * b * 0.35, e), dr(x + nx * b * 0.4, y + nz * b * 0.4, e)])
        for (let e = 0; e < 4; e++) { const [u, v] = [q[(e + 1) % 4], q[e]]; soft(p, [u[0], v[0], pt(r + nx * b, z + nz * b, 0)], [u[1], v[1], dr(nx, nz, 0)]) }
      }
      left -= L
    }
  }
}

/** The fluted gold bowl under an onion. */
function gadroons(p: Part, at: P2, rows: P2[], n: number) {
  for (let i = 0; i < n; i++) for (let k = 0; k < rows.length - 1; k++) for (const [e0, e1] of [[0, 0.5], [0.5, 1]]) {
    const c = [[k, e0], [k, e1], [k + 1, e1], [k + 1, e0]].map(([q, e]) => { const a = ((i + e) * 2 * Math.PI) / n, r = rows[q][0] * (q === rows.length - 1 ? 0.95 : e === 0.5 ? 1.05 : 0.93); return { p: [at[0] + r * Math.cos(a), at[1] + r * Math.sin(a), rows[q][1]] as V3, n: [Math.cos(a), Math.sin(a), e === 0.5 ? -0.35 : -1.2] as V3 } })
    soft(p, c.map((x) => x.p), c.map((x) => x.n))
  }
}

/** An onion with ribs, bowl, collar, ball and cross; `f` its size and `z` its foot. */
function onion(m: M, at: P2, prof: P2[], bowl: P2[], neck: P2[], ball: [number, number], top: number, fine: boolean, rib: number, phase: number) {
  const big = prof[0][0] > 2, s = fine ? prof : thin(prof, big ? 6 : 5)
  lathe(m.D, at, fine ? [[s[0][0] * 0.8, s[0][1] + 0.01] as P2, ...s] : s, fine ? 16 : big ? 8 : 6, true, phase)
  beadRibs(m.A, at, fine ? s : thin(prof, big ? 4 : 2), rib, fine, phase, rib * 1.9)
  if (fine) gadroons(m.A, at, bowl, big ? 18 : 12); else lathe(m.A, at, [bowl[0], bowl[bowl.length - 1]], big ? 8 : 6, true, phase)
  lathe(m.A, at, neck, fine ? 10 : 4, true, phase)
  domeCross(m.A, at, ball[1], top, ball[0], { yaw: 0.0, fine, span: 0.72 })
  if (fine) { // close the edges of the cross's rays, which the helper leaves as two sheets
    const P = plane([...at, 0] as V3, [at[0] + 1, at[1], 0]), h = top - ball[1], S = 0.36 * h, w = Math.max(0.06, h * 0.026), mid = top - h * 0.34
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4 + (i % 2 ? 0.12 : -0.12), R = S * 0.75, q = (e: number, d: number) => on(P, w * 1.3 * e * -Math.sin(a), mid + w * 1.3 * e * Math.cos(a), d), B = on(P, R * Math.cos(a), mid + R * Math.sin(a))
      m.A.tri(B, q(-1, 0.03), q(-1, -0.03)); m.A.tri(q(1, 0.03), B, q(1, -0.03))
    }
  }
}

function tower(m: M, c: P2, fine: boolean) {
  const { W, Q, A, D } = m
  // the flared foot: four buttresses under the columns, on the plan's own axes, round a square core
  const star = (R: number, h: number, d: number, z: number): V3[] => { const o: V3[] = []; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, F = turned(c, a); for (const [u, r] of [[-h, R], [h, R]]) { const q = F(u, r); o.push([q[0], q[1], z]) } const g = turned(c, a + Math.PI / 4)(0, d); o.push([g[0], g[1], z]) } return o }
  if (!fine) { // from afar: a star-shaped shaft whose points are the columns, with a gold band for the capitals
    const st8 = (R: number, d: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => { const q = turned(c, (i * Math.PI) / 4)(0, i % 2 ? d : R); return [q[0], q[1], z] })
    flow(W, [st8(2.3, 1.7, 14.3), st8(2.1, 1.5, 18.4)]); lid(W, c, st8(2.1, 1.5, 18.4)); W.loft([st8(1.92, 1.15, 18.4), st8(1.88, 1.15, 22.6)]); A.loft([st8(1.88, 1.15, 22.6), st8(2.15, 1.3, 23.5)])
    for (let i = 0; i < 4; i++) { const F = turned(c, Math.PI / 4 + (i * Math.PI) / 2), P = plane([...F(-0.42, 1.1), 0] as V3, [...F(0.42, 1.1), 0] as V3); block(Q, P, 0, 0.84, 19.2, 22.3, 0, 0.12, false) }
    W.loft([st8(2.15, 1.3, 23.5), st8(2.5, 1.5, 24.7)]); flow(D, [st8(2.5, 1.5, 24.7), st8(1.4, 1.2, 25.7), st8(0.95, 0.94, 27.45)])
    onion(m, c, [[1.42, 28.0], [1.48, 28.5], [1.05, 29.65], [0.5, 31.0], [0.36, 32.75]], [[0.84, 27.42], [1.44, 28.05]], [[0.5, 32.6], [0.2, 33.6]], [0.46, 33.96], 37.1, fine, 0.21, 0)
    return
  }
  flow(W, [star(2.12, 0.62, 1.62, 14.3), star(2.06, 0.6, 1.58, 15.7), star(1.75, 0.54, 1.42, 17.3), star(2.02, 0.56, 1.55, 18.1)]); flow(W, [star(2.02, 0.56, 1.55, 18.1), star(2.02, 0.56, 1.55, 18.45)]); W.loft([star(2.02, 0.56, 1.55, 18.45), star(1.6, 0.5, 1.2, 18.5)]); lid(W, c, star(1.6, 0.5, 1.2, 18.5))
  for (let i = 0; i < 4; i++) { // the core's faces look between the columns
    const a = Math.PI / 4 + (i * Math.PI) / 2, F = turned(c, a), p0 = F(-1.08, 1.08), p1 = F(1.08, 1.08), P = plane([...p0, 0] as V3, [...p1, 0] as V3)
    {
      W.quad(on(P, 0, 18.3), on(P, 2.16, 18.3), on(P, 2.16, 23.6), on(P, 0, 23.6)); block(Q, P, 0.6, 1.56, 19.3, 22.4, 0, 0.07, false); block(W, P, 0.8, 1.36, 19.5, 22.1, 0.07, 0.15)
      lump(A, P, 1.08, 23.0, 0.75, 0.8, 0, 0.26)
    }
    const q = turned(c, (i * Math.PI) / 2)(0, 1.62)
    lathe(W, q, [[0.4, 18.45], [0.3, 18.78], [0.25, 22.62]], 8, true)
    lathe(A, q, [[0.24, 22.6], [0.37, 22.95], [0.54, 23.5], [0.3, 23.53]], 8, true, Math.PI / 8)
  }
  W.loft([star(1.35, 0.42, 1.12, 23.45), star(2.02, 0.44, 1.2, 23.5), star(2.02, 0.44, 1.2, 24.1)]); flow(W, [star(2.02, 0.44, 1.2, 24.1), star(2.14, 0.5, 1.3, 24.2), star(2.42, 0.6, 1.5, 24.66)])
  D.loft([star(2.42, 0.6, 1.5, 24.66), star(2.5, 0.62, 1.56, 24.72), star(2.5, 0.62, 1.56, 24.8)]); flow(D, [star(2.5, 0.62, 1.56, 24.8), star(1.75, 0.55, 1.35, 25.3), star(1.3, 0.48, 1.18, 25.95), star(1.02, 0.42, 1.0, 26.7), star(0.96, 0.4, 0.94, 27.4)]); lid(D, c, star(0.96, 0.4, 0.94, 27.4))
  onion(m, c, [[1.46, 27.85], [1.57, 28.25], [1.53, 28.75], [1.33, 29.25], [1.02, 29.68], [0.7, 30.05], [0.49, 30.6], [0.39, 31.5], [0.34, 32.75]], [[0.86, 27.38], [1.26, 27.5], [1.46, 27.85]], [[0.36, 32.5], [0.55, 32.72], [0.24, 33.1], [0.2, 33.6]], [0.46, 33.96], 37.1, fine, 0.21, 0)
}

/** The columned corner under a tower, standing out diagonally. */
function pod(m: M, c: P2, ang: number, fine: boolean) {
  const { W, Q, G, A } = m, F = turned(c, ang), ring = (q: P2[]) => q.map(([u, r]) => F(u, r)) // from the right-hand side round to the left: counter-clockwise from above
  const B = -3.2 // how far it runs into the church
  const plan = (w: number, f: number, a: number, b: number): P2[] => ring([[-w, B], [-w, a], [-f, a], [-f, b], [f, b], [f, a], [w, a], [w, B]])
  // the stepped pedestal
const ped = (e: number, z0: number, z1: number, foot = false) => { prism(W, ring([[-2.72 - e, B], [-2.72 - e, 1.4 + e], [2.72 + e, 1.4 + e], [2.72 + e, B]]), z0, z1, true, foot); prism(W, ring([[-1.35 - e, 1], [-1.35 - e, 2.62 + e], [1.35 + e, 2.62 + e], [1.35 + e, 1]]), z0, z1, true, foot) }
  if (fine) { ped(0, 0, 3.7); ped(0.16, 3.7, 4.0, true) } else ped(0.05, 0, 4.0)
  // the white core behind the columns
  const core = plan(1.5, 0.95, 0.95, 1.25), n = core.length
  for (let i = 0; i < n - 1; i++) W.quad([...core[i], 3.9] as V3, [...core[i + 1], 3.9] as V3, [...core[i + 1], 13.6] as V3, [...core[i], 13.6] as V3)
  for (const [u, r] of ([[-0.65, 1.85], [0.65, 1.85], [-1.98, 0.5], [-1.98, -0.78], [1.98, 0.5], [1.98, -0.78]] as P2[]).filter((_, i) => fine || i % 2 === 0 || i < 2)) {
    const q = F(u, r)
    lathe(W, q, fine ? [[0.56, 4.0], [0.43, 4.45], [0.36, 11.2]] : [[0.46, 4.0], [0.4, 11.2]], fine ? 8 : 4, true)
    lathe(A, q, fine ? [[0.35, 11.15], [0.52, 11.35], [0.44, 11.6], [0.72, 12.12], [0.36, 12.16]] : [[0.27, 11.12], [0.5, 12.1]], fine ? 8 : 4, true, ang + Math.PI / 4)
  }
  // entablature on the same broken plan, and its flat roof
  const TOP = EAVE - 0.07 // a little under the arms' cornice, which crosses it
  const e = plan(2.45, 1.15, 1.0, 2.32)
  const under = (...k: number[]) => W.cap(k.map((i) => [...e[i], 12.1] as V3), false)
  under(0, 1, 6, 7); under(2, 3, 4, 5)
  if (fine) {
    for (let i = 0; i < n - 1; i++) Q.quad([...e[i], 12.7] as V3, [...e[i + 1], 12.7] as V3, [...e[i + 1], 13.5] as V3, [...e[i], 13.5] as V3)
    sweep(W, e, [[0, 12.1], [0.12, 12.12], [0.12, 12.72], [0, 12.76]]); sweep(W, e, [[0, 13.45], [0.45, 13.95], [0.45, 14.18], [0.62, 14.32], [0.62, TOP]])
  } else sweep(W, e, [[0, 12.1], [0, 13.5], [0.62, TOP]])
  const t = offset(e, 0.62, false), T = (i: number, z = TOP): V3 => [t[i][0], t[i][1], z]
  G.quad(T(0), T(1), T(6), T(7)); G.quad(T(2), T(3), T(4), T(5))
  // three small curved gables: outward and to both sides
  for (const [o, d, w, back] of [[F(0, 0), ang, 1.62, 0], [F(0, -0.13), ang + Math.PI / 2, 1.5, 0], [F(0, -0.13), ang - Math.PI / 2, 1.5, 0]] as [P2, number, number, number][]) {
    const reach = d === ang ? 2.86 : 2.98, H = turned(o, d), P = plane([...H(-w, reach), 0] as V3, [...H(w, reach), 0] as V3)
    const a = arc(w, w, TOP - 0.02, 1.0, fine ? 7 : 3)
    vault(m, P, a, reach - back, fine ? 0.24 : 0, fine)
  }
}

/** A curved gable on a plane: white rim over a white field, and its roof running `deep` back. Corners go round the arc left to right. */
function vault(m: M, P: Plane, a: P2[], deep: number, rim: number, fine: boolean) {
  const n = a.length - 1, foot = a[0][1], mid = (a[0][0] + a[n][0]) / 2
  skin(m.G, a.map((e) => on(P, ...e, 0)), a.map((e) => on(P, ...e, -deep)))
  for (let i = 0; i < n; i++) {
    const [p, q] = [a[i], a[i + 1]]
    if (!fine) { m.W.tri(on(P, ...p, 0), on(P, mid, foot), on(P, ...q, 0)); continue }
    const s = (e: P2): P2 => [mid + (e[0] - mid) * (1 - rim / (a[n][0] - mid)), foot + (e[1] - foot) * (1 - rim * 0.95)]
    const [p1, q1] = [s(p), s(q)]
    m.W.quad(on(P, ...p1, 0), on(P, ...q1, 0), on(P, ...q, 0), on(P, ...p, 0)); m.W.tri(on(P, ...p1, -0.22), on(P, mid, foot, -0.22), on(P, ...q1, -0.22))
  }
  if (fine) { const r = a.map((e) => [mid + (e[0] - mid) * (1 - rim / (a[n][0] - mid)), foot + (e[1] - foot) * (1 - rim * 0.95)] as P2).reverse(); skin(m.W, r.map((e) => on(P, ...e, 0)), r.map((e) => on(P, ...e, -0.22))) }
}

/** The great gold shield on a gable. */
function shield(m: M, P: Plane, u: number, z: number, d: number, fine: boolean) {
  const A = m.A
  if (!fine) { plate(A, P, [[u - 0.7, z], [u + 0.7, z], [u + 1.3, z + 1.5], [u + 0.7, z + 2.5], [u, z + 3], [u - 0.7, z + 2.5], [u - 1.3, z + 1.5]], d - 0.35, d + 0.15); return }
  const half: P2[] = [[0, z], [0.75, z + 0.1], [0.95, z + 0.55], [1.38, z + 0.8], [1.2, z + 1.25], [1.42, z + 1.75], [0.95, z + 2.05], [0.75, z + 2.3], [0, z + 2.35]]
  plate(A, P, [...half.map(([a, h]) => [u + a, h] as P2), ...half.slice(1, -1).reverse().map(([a, h]) => [u - a, h] as P2)], d - 0.3, d + 0.12)
  lump(A, P, u, z + 1.2, 1.3, 1.5, d + 0.12, d + 0.5, 10)
  for (const s of [-1, 1]) for (const [a, h] of [[1.0, 0.4], [1.2, 1.0], [1.15, 1.6], [0.72, 2.12]]) { lump(A, P, u + s * a, z + h, 0.55, 0.6, d + 0.12, d + 0.36, 5); A.cap(Array.from({ length: 5 }, (_, i) => { const f = Math.PI / 2 + (i * 2 * Math.PI) / 5; return on(P, u + s * a + 0.275 * Math.cos(f), z + h + 0.3 * Math.sin(f), d + 0.12) }), false) }
  const c = on(P, u, 0, d - 0.08) // the crown
  lathe(A, [c[0], c[1]], [[0.3, z + 2.3], [0.62, z + 2.36], [0.56, z + 2.6], [0.66, z + 2.85], [0.3, z + 3.15], [0.08, z + 3.25], [0.12, z + 3.4], [0, z + 3.5]], 8, true)
}

// ---------------------------------------------------------------------------- the four arms

const G2 = 4.35, RISE = 2.6 // half-width and rise of the great gables

/** Roof of an arm: from the front's outline to a gently vaulted cross-section `back` metres behind it, on to the drum. */
function armRoof(m: M, P: Plane, mid: number, half: number, front: number, back: number, end: number, fine: boolean) {
  const n = fine ? 11 : 4, a = arc(0, G2, EAVE + 0.05, RISE, n), us = [-half, -(half + G2) / 2, ...a.map((q) => q[0]), (half + G2) / 2, half]
  const fz = [EAVE, EAVE + 0.02, ...a.map((q) => q[1]), EAVE + 0.02, EAVE], h = EAVE + RISE + 0.05
  const bz = us.map((u) => EAVE + (h - EAVE) * Math.pow(Math.max(0, Math.cos((Math.abs(u) / half) * (Math.PI / 2))), 0.85))
  const pt = (i: number, z: number, d: number) => on(P, mid + us[i], z, d)
  const row = (z: number[], d: number) => us.map((_, i) => pt(i, z[i], d))
  for (const i of [0, 1, us.length - 3, us.length - 2]) m.W.quad(pt(i, EAVE, front), pt(i + 1, EAVE, front), pt(i + 1, fz[i + 1], front), pt(i, fz[i] + 0.001, front))
  skin(m.G, row(fz, front), row(bz, -back)); skin(m.G, row(bz, -back), row(bz, -end))
}

/** The great curved gable over a front: turquoise field, white arch, thin roof edge. `line` maps u to a place on the front. */
function gable(m: M, at: (u: number, z: number, d: number) => V3, a: P2[], fine: boolean, reach: number) {
  const n = a.length - 1, rim = fine ? 0.62 : 0.7, foot = a[0][1], s = (e: P2): P2 => [e[0] * (1 - rim / G2), foot + (e[1] - foot) * (1 - rim / RISE)]
  for (let i = 0; i < n; i++) {
    const [p, q] = [a[i], a[i + 1]], [p1, q1] = [s(p), s(q)]
    m.Q.quad(at(p1[0], foot - 0.05, 0), at(q1[0], foot - 0.05, 0), at(...q1, 0), at(...p1, 0))
    m.W.quad(at(...p1, 0), at(...q1, 0), at(...q1, 0.1), at(...p1, 0.1))
  }
  const row = (t: number, d: number) => a.map((e) => { const q = s(e); return at(q[0] + (e[0] - q[0]) * t, q[1] + (e[1] - q[1]) * t, d) })
  if (fine) { skin(m.W, row(0, 0.1), row(0.5, 0.24)); skin(m.W, row(0.5, 0.24), row(1, reach)) } else skin(m.W, row(0, 0.1), row(1, reach))
}

/** The flat ledge on the cornice: in front of the roof's edge, and in front of the gable's field. */
function ledge(m: M, P: Plane, mid: number, half: number) {
  m.W.quad(on(P, mid - half, EAVE, OUT), on(P, mid + half, EAVE, OUT), on(P, mid + half, EAVE, 0.64), on(P, mid - half, EAVE, 0.64))
  m.W.quad(on(P, mid - G2, EAVE, 0.64), on(P, mid + G2, EAVE, 0.64), on(P, mid + G2, EAVE, 0), on(P, mid - G2, EAVE, 0))
}

function church(m: M, fine: boolean) {
  const { W, Q, G, D, A } = m
  // ---- north-west and south-east arms
  for (const s of [-1, 1]) {
    const c: P2[] = s < 0 ? [[-6.5, 6.55], [-10.6, 6.55], [-10.6, -6.55], [-6.5, -6.55]] : [[6.5, -6.55], [10.6, -6.55], [10.6, 6.55], [6.5, 6.55]]
    const P = plane([...c[1], 0] as V3, [...c[2], 0] as V3)
    bay(m, P, 0, 13.1, 6.55, 'window', fine)
    for (const [i, j] of [[0, 1], [2, 3]]) { const S = plane([...c[i], 0] as V3, [...c[j], 0] as V3); wall(Q, S, 0, 4.1, 0, EAVE - 0.3, [], false) }
    for (const [u, w] of [[-5.85, 1.1], [-3.45, 1.55], [3.45, 1.55], [5.85, 1.1]]) pilaster(m, P, 6.55 + u, w, fine)
    entablature(m, c, fine)
    const a = arc(0, G2, EAVE + 0.05, RISE, fine ? 11 : 4)
    gable(m, (u, z, d) => on(P, 6.55 + u, z, d), a, fine, 0.64)
    armRoof(m, P, 6.55, 7.35, 0.64, 2.4, 6, fine)
    // the flat ledge between the cornice's edge and the gable
    ledge(m, P, 6.55, 7.35)
    shield(m, P, 6.55, EAVE - 0.1, 0.62, fine)
  }
  // ---- south-west arm with the portal
  {
    const c: P2[] = [[-6.5, -6.4], [-6.5, -15.8], [6.5, -15.8], [6.5, -6.4]], P = plane([...c[1], 0] as V3, [...c[2], 0] as V3)
    bay(m, P, 0, 13, 6.5, 'door', fine)
    for (const [u, w] of [[-5.9, 1.1], [-3.45, 1.55], [3.45, 1.55], [5.9, 1.1]]) pilaster(m, P, 6.5 + u, w, fine)
    for (const [i, j] of [[0, 1], [2, 3]]) {
      const S = plane([...c[i], 0] as V3, [...c[j], 0] as V3), at = (y: number) => (i === 0 ? -6.4 - y : y + 15.8)
      bay(m, S, 0, 9.4, at(-12.05), 'window', fine)
      pilaster(m, S, at(-15.2), 1.1, fine); pilaster(m, S, at(-14.1 + 0.02), 0.78, fine)
    }
    entablature(m, c, fine)
    const a = arc(0, G2, EAVE + 0.05, RISE, fine ? 11 : 4)
    gable(m, (u, z, d) => on(P, 6.5 + u, z, d), a, fine, 0.64)
    armRoof(m, P, 6.5, 7.3, 0.64, 3.4, 12, fine)
    ledge(m, P, 6.5, 7.3)
    shield(m, P, 6.5, EAVE - 0.1, 0.62, fine)
    if (fine) { box(m.PV, -1.9, 1.9, -17.6, -15.8, 0, 0.16, 'z-'); box(m.PV, -1.6, 1.6, -17.1, -15.8, 0.16, 0.32, 'z-') }
  }
  // ---- north-east arm: straight sides and the oval chancel
  {
    for (const s of [-1, 1]) {
      const c: P2[] = s > 0 ? [[6.5, 6.4], [6.5, 11.3], [5.2, 11.3]] : [[-5.2, 11.3], [-6.5, 11.3], [-6.5, 6.4]]
      for (let i = 0; i < 2; i++) { const S = plane([...c[i], 0] as V3, [...c[i + 1], 0] as V3); wall(Q, S, 0, Math.hypot(c[i + 1][0] - c[i][0], c[i + 1][1] - c[i][1]), 0, EAVE - 0.3, [], false) }
      const S = s > 0 ? plane([6.5, 6.4, 0], [6.5, 11.3, 0]) : plane([-6.5, 11.3, 0], [-6.5, 6.4, 0]); pilaster(m, S, s > 0 ? 4.3 : 0.6, 1.0, fine)
      entablature(m, c, fine)
      const o = ([[5.0, 12.1], [5.0, 5], [7.3, 5], [7.3, 12.1]] as P2[]).map(([x, y]) => [x * s, y, x > 6 ? EAVE : EAVE + 0.06] as V3); G.cap(o, s > 0); if (fine) W.cap(o.map(([x, y]) => [x, y, EAVE - 0.06] as V3), s < 0)
    }
    const E = (d: number): P2 => { const f = (d * Math.PI) / 180; return [5.25 * Math.sin(f), 11.1 + 4.3 * Math.cos(f)] }
    const right = fine ? [11, 22, 27.5, 38, 41, 66, 80, 90] : [11, 22, 41, 66, 80, 90], ds = [...right.slice().reverse(), ...right.map((d) => -d)], path = ds.map(E)
    for (let i = 0; i < path.length - 1; i++) {
      const P = plane([...path[i], 0] as V3, [...path[i + 1], 0] as V3), L = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]), d = Math.abs(ds[i] + ds[i + 1]) / 2
      if (d < 1 || (d > 50 && d < 56)) { const k = 0.7, N = { ...P, u: P.u.map((e) => e * k) as V3 }; bay(m, N, 0, L / k, L / 2 / k, d < 1 ? 'blind' : 'window', fine, 0.82) } // the bays of the chancel are narrower
      else wall(Q, P, 0, L, 0, EAVE - 0.3, [], false)
      if (d > 15 && d < 18) pilaster(m, P, L / 2, Math.min(1.05, L), fine)
      if (d > 31 && d < 33) pilaster(m, P, L / 2, Math.min(1.05, L), fine)
      if (d > 72 && d < 74) pilaster(m, P, L / 2, Math.min(1.0, L), fine)
    }
    entablature(m, path, fine)
    // the gable follows the oval, its arch rising to the middle
    const n = fine ? 16 : 6, half = 5.0, w = arc(0, half, EAVE + 0.05, RISE, n)
    const place = (u: number, z: number, d: number): V3 => { const s = Math.max(-0.999, Math.min(0.999, u / 5.25)), c = Math.sqrt(1 - s * s), nx = s / 5.25, ny = c / 4.3, l = Math.hypot(nx, ny); return [u + (nx / l) * d, 11.1 + 4.3 * c + (ny / l) * d, z] }
    gable(m, (u, z, d) => place(-u, z, d), w, fine, 0.64)
    const eave = (d: number) => offset(path, OUT, false).map((c) => [c[0], c[1], EAVE] as V3)[d]
    for (let i = 0; i < path.length - 1; i++) { const q = offset(path, -0.35, false); W.quad(eave(i), eave(i + 1), [...q[i + 1], EAVE] as V3, [...q[i], EAVE] as V3) }
    for (let i = 0; i < n; i++) { const [p, q] = [w[i], w[i + 1]], a = place(-p[0], p[1], 0.64), b = place(-q[0], q[1], 0.64); G.quad(a, b, [b[0], 4.5, q[1] + 0.02], [a[0], 4.5, p[1] + 0.02]); if (fine && (i === 0 || i === n - 1)) { const [e, z] = i ? [b, q[1]] : [a, p[1]], lo = (c: V3): V3 => [c[0], c[1], EAVE - 0.04], g: V3 = [e[0], 4.5, z + 0.02]; i ? G.quad(lo(e), lo(g), g, e) : G.quad(lo(g), lo(e), e, g) } }
    const P = plane([7, 15.46, 0], [-7, 15.46, 0]); shield(m, P, 7, EAVE - 0.1, 0.62, fine)
  }
  // ---- corners with their towers
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { const c: P2[] = [[9.12 * sx, 9.12 * sy]]; pod(m, c[0], Math.atan2(sy, sx), fine); tower(m, c[0], fine) }

  // ---- the drum: eight windows, pairs of pilasters between them, two wavy cornices
  const R = 6.88, az = (d: number): P2 => [R * Math.cos((d * Math.PI) / 180), R * Math.sin((d * Math.PI) / 180)], vs: P2[] = [], up: number[] = [], wn = fine ? 3 : 2
  for (let i = 0; i < 8; i++) {
    const c = i * 45, a = az(c - 13), b = az(c + 13), P = plane([...a, 0] as V3, [...b, 0] as V3), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    wall(Q, P, 0, L, 15, 25.1, [{ u: L / 2, w: 1.75, sill: 19.45, top: 22.2, fill: m.GL, depth: 0.4, frame: { w: 0.4, out: 0.18, part: W }, bars: { v: 2, h: 3, part: m.IR } }], fine, 3)
    if (fine) {
      block(W, P, 0.25, L - 0.25, 19.1, 19.4, 0, 0.34)
      for (const s of [-1, 1]) lump(W, P, L / 2 + s * 1.28, 21.2, 0.34, 0.8, 0.14, 0.42, 4)
      lump(A, P, L / 2, 22.75, 0.8, 0.95, 0.1, 0.42); lump(A, P, L / 2, 24.55, 1.0, 1.1, 0.0, 0.75)
    }
    for (const [e, f] of fine ? [[13, 22.5], [22.5, 32]] : [[13, 32]]) {
      const p = az(c + e), q = az(c + f), S = plane([...p, 0] as V3, [...q, 0] as V3), l = Math.hypot(q[0] - p[0], q[1] - p[1])
      wall(Q, S, 0, l, 15, 25.1, [], false)
      const u = l / 2, h = fine ? 0.36 : 0.8
      block(W, S, u - h, u + h, 19.2, 22.55, 0, 0.18, false); if (fine) capital(A, S, u, 0.72, true, 22.5, 23.25, 0.18)
    }
    for (let k = 0; k <= wn; k++) { const t = k / wn, x = 2 * t - 1; vs.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); up.push(0.5 * Math.max(0, 1 - x * x)) }
    vs.push(az(c + 22.5)); up.push(0)
  }
  sweep(W, vs, fine ? [[0.2, 15.02], [0.2, 18.95], [0.32, 19.02], [0.32, 19.2], [0, 19.24]] : [[0.25, 15.02], [0.25, 19.2], [0, 19.24]], true)
  if (fine) sweep(W, vs, [[0, 23.22], [0.16, 23.45], [0.38, 23.7], [0.38, 23.88], [0, 23.94]], true, up)
  sweep(W, vs, fine ? [[0, 24.3], [0.2, 24.5], [0.5, 24.68], [0.5, 24.86], [0.66, 25.06]] : [[0, 23.9], [0.62, 24.85], [0.66, 25.06]], true, up)
  sweep(D, vs, [[0.66, 25.06], [-0.5, 25.6]], true, up)
  const dome: P2[] = [[6.85, 25.2], [6.7, 26.1], [6.46, 27.0], [6.08, 28.15], [5.3, 30.0], [4.2, 31.95], [3.2, 33.35], [2.15, 34.4]], dc = curve(dome, 2)
  lathe(D, [0, 0], fine ? thin(dc, 10) : thin(dc, 5), fine ? 30 : 16, true)
  // lucarnes over the windows
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4, F = turned([0, 0], t), P = plane([...F(-1.5, 6.92), 0] as V3, [...F(1.5, 6.92), 0] as V3)
    const topAt = (u: number) => { const x = Math.abs(u - 1.5); return x < 0.95 ? 28.75 + Math.sqrt(Math.max(0, 1 - (x / 0.95) ** 2)) * 0.62 : 28.75 - (x - 0.95) * 0.25 }
    const us = fine ? [0, 0.55, 0.9, 1.5, 2.1, 2.45, 3] : [0, 0.75, 2.25, 3]
    if (fine) wall(W, P, 0, 3, 25.2, topAt, [{ u: 1.5, w: 1.6, sill: 26.5, top: 28.1, head: 'oval', fill: m.GL, depth: 0.2 }], true, 8)
    else { for (let k = 0; k < us.length - 1; k++) W.quad(on(P, us[k], 25.2), on(P, us[k + 1], 25.2), on(P, us[k + 1], topAt(us[k + 1])), on(P, us[k], topAt(us[k]))); wreath(A, P, 1.5, 27.3, 0.75, 1.4, 0.2, 6); const q = circle(1.5, 27.3, 0.8, 8); for (let k = 1; k < 7; k++) m.GL.tri(on(P, ...q[0], 0.07), on(P, ...q[k], 0.07), on(P, ...q[k + 1], 0.07)) }
    for (const [u, s] of [[0, 1], [3, 0]]) { const q: [V3, V3, V3, V3] = [on(P, u, 25.2, -3), on(P, u, 25.2, 0), on(P, u, topAt(u) + 0.152, 0), on(P, u, topAt(u) + 0.275, -3)]; s ? W.quad(...q) : W.quad(q[1], q[0], q[3], q[2]) }
    for (let k = 0; k < us.length - 1; k++) { // the roof: an edge standing out, its top running back into the dome
      const [a, b] = [us[k], us[k + 1]], w = (u: number) => u, za = topAt(a), zb = topAt(b)
      D.quad(on(P, w(a), za + 0.14, 0.3), on(P, w(b), zb + 0.14, 0.3), on(P, w(b), zb + 0.3, -3.6), on(P, w(a), za + 0.3, -3.6))
      if (fine) { W.quad(on(P, a, za - 0.22, 0), on(P, b, zb - 0.22, 0), on(P, w(b), zb + 0.02, 0.3), on(P, w(a), za + 0.02, 0.3)); D.quad(on(P, w(a), za + 0.02, 0.3), on(P, w(b), zb + 0.02, 0.3), on(P, w(b), zb + 0.14, 0.3), on(P, w(a), za + 0.14, 0.3)) }
      else D.quad(on(P, a, za - 0.05, 0), on(P, b, zb - 0.05, 0), on(P, w(b), zb + 0.14, 0.3), on(P, w(a), za + 0.14, 0.3))
    }
    if (fine) {
      wreath(A, P, 1.5, 27.3, 0.84, 1.14, 0.24, 16, 0.1)
      for (const [a, f] of [[0, 1], [3, 0]]) { const z = topAt(a), q: V3[] = [on(P, a, z - 0.22, 0), on(P, a, z + 0.02, 0.3), on(P, a, z + 0.14, 0.3), on(P, a, z + 0.16, 0)]; D.cap(q, !!f) }
      for (const s of [-1, 1]) { lump(A, P, 1.5 + s * 1.12, 27.9, 0.55, 0.95, 0, 0.34); lump(A, P, 1.5 + s * 1.2, 26.9, 0.5, 0.9, 0, 0.3); lump(A, P, 1.5 + s * 0.55, 28.55, 0.6, 0.5, 0, 0.34, 5) }
      lump(A, P, 1.5, 28.75, 0.75, 0.8, 0, 0.45)
    }
    // the garland on the dome between two lucarnes, on a raised rib
    const g = t + Math.PI / 8, H = turned([0, 0], g), rib = thin(dc, fine ? 10 : 5)
    for (let k = 0; k < rib.length - 1; k++) {
      const [r0, z0] = rib[k], [r1, z1] = rib[k + 1], w0 = 0.12 + r0 * 0.07, w1 = 0.12 + r1 * 0.07, q = (u: number, r: number, z: number): V3 => [...H(u, r), z] as V3
      if (!fine) { const e = (v: number): V3 => [...H(v, 1), 0.6] as V3; soft(A, [q(-w0, r0 - 0.12, z0), q(0, r0 + 0.2, z0), q(0, r1 + 0.18, z1 + 0.06), q(-w1, r1 - 0.12, z1)], [e(-1), e(0), e(0), e(-1)]); soft(A, [q(0, r0 + 0.2, z0), q(w0, r0 - 0.12, z0), q(w1, r1 - 0.12, z1), q(0, r1 + 0.18, z1 + 0.06)], [e(0), e(1), e(1), e(0)]); continue }
      D.quad(q(-w0, r0 + 0.1, z0 + 0.03), q(w0, r0 + 0.1, z0 + 0.03), q(w1, r1 + 0.1, z1 + 0.05), q(-w1, r1 + 0.1, z1 + 0.05))
      D.quad(q(-w0, r0 - 0.15, z0), q(-w0, r0 + 0.1, z0 + 0.03), q(-w1, r1 + 0.1, z1 + 0.05), q(-w1, r1 - 0.15, z1)); D.quad(q(w0, r0 + 0.1, z0 + 0.03), q(w0, r0 - 0.15, z0), q(w1, r1 - 0.15, z1), q(w1, r1 + 0.1, z1 + 0.05))
    }
    if (fine) {
      const zs = [25.95, 26.8, 27.55, 28.3, 29.05, 29.8, 30.55, 31.3, 32.0, 32.7], ws = [1.05, 0.7, 0.62, 0.42, 0.6, 0.4, 0.55, 0.36, 0.48, 0.3]
      zs.forEach((z, k) => {
        let j = 0; while (j < dc.length - 2 && dc[j + 1][1] < z) j++
        const [r0, z0] = dc[j], [r1, z1] = dc[j + 1], r = r0 + ((r1 - r0) * (z - z0)) / (z1 - z0), L = Math.hypot(r1 - r0, z1 - z0), nx = (z1 - z0) / L, nz = (r0 - r1) / L, h = k ? 0.42 : 0.62, w = ws[k] / 2
        const q = (u: number, a: number, o: number): V3 => [...H(u, r + nx * o - nz * a), z + nz * o + nx * a] as V3, rg = Array.from({ length: 6 }, (_, e) => { const f = Math.PI / 2 + (e * Math.PI) / 3; return q(w * Math.cos(f), h * Math.sin(f), 0.09) }), tip = q(0, 0, k ? 0.34 : 0.45)
        const no = (f: number): V3 => [...H(Math.cos(f), nx * 0.5 - nz * Math.sin(f)), nz * 0.5 + nx * Math.sin(f)] as V3
        rg.forEach((e, y) => { const f = Math.PI / 2 + (y * Math.PI) / 3; soft(A, [e, rg[(y + 1) % 6], tip], [no(f), no(f + Math.PI / 3), [...H(0, nx), nz] as V3]) })
      })
    }
  }
  // the neck and the great onion
  lathe(D, [0, 0], fine ? [[2.1, 34.32], [2.36, 34.4], [2.36, 34.55], [1.95, 34.7], [1.72, 34.95], [1.7, 35.3], [1.88, 35.42], [1.7, 35.5], [1.3, 35.52]] : [[2.3, 34.4], [1.75, 34.8], [1.75, 35.5]], fine ? 24 : 8, true)
  if (fine) for (let i = 0; i < 8; i++) { const F = turned([0, 0], Math.PI / 8 + (i * Math.PI) / 4), P = plane([...F(-0.5, 1.78), 0] as V3, [...F(0.5, 1.78), 0] as V3); lump(A, P, 0.5, 35.0, 0.62, 0.62, 0, 0.3); }
  onion(m, [0, 0], [[2.84, 35.95], [3.05, 36.55], [3.02, 37.25], [2.82, 37.95], [2.5, 38.6], [2.05, 39.25], [1.45, 39.85], [0.98, 40.45], [0.74, 41.2], [0.62, 42.2], [0.56, 43.4]], [[1.66, 35.35], [2.42, 35.5], [2.84, 35.95]], [[0.62, 43.3], [0.86, 43.45], [0.78, 43.75], [0.42, 44.0], [0.3, 44.85]], [0.62, 45.32], 50.03, fine, 0.33, Math.PI / 8)
}

// ---------------------------------------------------------------------------- terrace, stylobate building, stair

const BASE = -10 // the walk in front of the stylobate building
const WALLS: P2[] = [[-17.5, -24.1], [17.5, -24.1], [17.7, 10.9], [0.25, 21.6], [-17.1, 13.5]]
// The stair: s along it from the pillar at its head, n across it, to the right going down is negative.
const SO: P2 = [20.9, -12.0], SD: P2 = [0.937, -0.349]
const st = (s: number, n: number): P2 => [SO[0] + SD[0] * s - SD[1] * n * 1, SO[1] + SD[1] * s + SD[0] * n]
const TREAD: [number, number, number, number, number][] = [[0.5, 8.7, 0, -3.05, 13], [12.2, 19.4, -3.05, -6.1, 13], [22.8, 28.2, -6.1, -8.4, 11]]
const deck = (s: number) => { for (const [a, b, z0, z1] of TREAD) if (s <= b) return s <= a ? z0 : z0 + ((z1 - z0) * (s - a)) / (b - a); return -8.4 }

/** A white pillar of the balustrade with its dark cap and urn. */
function pillar(m: M, c: P2, a: number, w: number, d: number, z: number, h: number, fine: boolean) {
  const F = turned(c, a), ring = (e: number, y: number): V3[] => ([[d / 2 + e, -w / 2 - e], [d / 2 + e, w / 2 + e], [-d / 2 - e, w / 2 + e], [-d / 2 - e, -w / 2 - e]] as P2[]).map(([r, u]) => [...F(u, r), y] as V3)
  if (!fine) { m.W.loft([ring(-0.12, z - 0.4), ring(-0.12, z + h + 0.3)]); m.W.cap(ring(-0.12, z + h + 0.3), true); return }
  m.W.loft([ring(0, z - 0.4), ring(0, z + h - 0.24), ring(0.15, z + h)])
  m.IR.loft([ring(0.15, z + h), ring(0.18, z + h + 0.07), ring(-0.2, z + h + 0.26)]); m.IR.cap(ring(-0.2, z + h + 0.26), true)
  lathe(m.IR, c, [[0.1, z + h + 0.2], [0.28, z + h + 0.5], [0.1, z + h + 0.74], [0, z + h + 1.0]], 5, true)
  { // its turquoise panel
    const P = plane([...F(-w / 2, d / 2), 0] as V3, [...F(w / 2, d / 2), 0] as V3)
    plate(m.Q, P, [[w * 0.22, z + 0.32], [w * 0.78, z + 0.32], [w * 0.78, z + h - 0.4], [w * 0.22, z + h - 0.4]], 0, 0.07)
  }
}

/** An iron railing between two points that may slope: rails and slim balusters. */
export function railing(p: Part, a: V3, b: V3, h = 0.95, gap = 1) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), P = plane(a, b), z = (u: number) => a[2] + ((b[2] - a[2]) * u) / L
  const bar = (u0: number, u1: number, y0: number, y1: number, d: number) => {
    const c = (u: number, y: number, e: number) => on(P, u, z(u) + y, e)
    if (u1 - u0 < 0.5) { const e = [c(u0, 0, d), c(u1, 0, d), c((u0 + u1) / 2, 0, -d)]; const m = c((u0 + u1) / 2, 0, -d / 3); for (let k = 0; k < 3; k++) { const a = e[k], b = e[(k + 1) % 3], n = (q: V3): V3 => [q[0] - m[0], q[1] - m[1], 0], t = (q: V3, y: number): V3 => [q[0], q[1], q[2] + y]; soft(p, [t(a, y0), t(b, y0), t(b, y1), t(a, y1)], [n(a), n(b), n(b), n(a)]) } return }
    p.quad(c(u0, y0, d), c(u1, y0, d), c(u1, y1, d), c(u0, y1, d)); p.quad(c(u1, y0, -d), c(u0, y0, -d), c(u0, y1, -d), c(u1, y1, -d))
    p.quad(c(u0, y1, d), c(u1, y1, d), c(u1, y1, -d), c(u0, y1, -d)); p.quad(c(u0, y0, -d), c(u1, y0, -d), c(u1, y0, d), c(u0, y0, d))
  }
  bar(0, L, h - 0.08, h, 0.05); bar(0, L, 0.1, 0.17, 0.04)
  const n = Math.max(1, Math.round(L / gap)); for (let i = 0; i < n; i++) { const u = ((i + 0.5) * L) / n; bar(u - 0.035, u + 0.035, 0.17, h - 0.08, 0.035) }
}

/** A window of the stylobate building; `z` its sill, `blind` those that are only painted niches. */
const small = (m: M, u: number, z: number, h: number, blind = false): Hole => ({ u, w: 1.15, sill: z, top: z + h, head: 'flat', fill: blind ? m.Q : m.GL, depth: blind ? 0.12 : 0.4, frame: { w: 0.24, out: 0.12, part: m.W }, bars: blind ? undefined : { v: 1, h: 2, part: m.IR } })
function dressing(m: M, P: Plane, u: number, sill: number, top: number, shell: boolean) {
  block(m.W, P, u - 0.95, u + 0.95, sill - 0.16, sill, 0, 0.24)
  if (shell) plate(m.W, P, [[u - 0.7, sill - 0.16], [u - 0.45, sill - 0.5], [u + 0.45, sill - 0.5], [u + 0.7, sill - 0.16]].reverse() as P2[], 0, 0.1)
  if (shell) { block(m.W, P, u - 0.95, u + 0.95, top + 0.24, top + 0.42, 0, 0.26); const a = arc(u, 0.52, top + 0.42, 0.5, 6); plate(m.W, P, [...a].reverse(), 0, 0.2); for (let i = 0; i < 3; i++) { const t = (Math.PI * (i + 0.5)) / 3; lump(m.W, P, u + 0.3 * Math.cos(t), top + 0.5 + 0.28 * Math.sin(t), 0.18, 0.4, 0.2, 0.3, 4) } }
  else plate(m.W, P, [[u - 0.2, top + 0.1], [u + 0.2, top + 0.1], [u + 0.28, top + 0.62], [u - 0.28, top + 0.62]], 0, 0.24)
}
/** Rusticated white strips. */
function rustic(m: M, P: Plane, u0: number, u1: number, z0: number, z1: number, fine: boolean) {
  if (!fine) { block(m.W, P, u0, u1, z0, z1, 0, 0.16, false); return }
  block(m.W, P, u0, u1, z0, z1, 0, 0.1, false)
  const n = Math.round((z1 - z0) / 1.7); for (let i = 0; i < n; i++) { const a = z0 + ((z1 - z0) * i) / n; block(m.W, P, u0, u1, a + 0.05, a + (z1 - z0) / n - 0.05, 0.1, 0.19) }
}

function stylobate(m: M, fine: boolean) {
  const { W, Q, B, PV, IR, G } = m, F0 = -FLOOR
  const side = (i: number) => plane([...WALLS[i], 0] as V3, [...WALLS[(i + 1) % 5], 0] as V3), len2 = (i: number) => Math.hypot(WALLS[(i + 1) % 5][0] - WALLS[i][0], WALLS[(i + 1) % 5][1] - WALLS[i][1])
  // ---- the two-storey front on the descent
  const F = side(0), xs = [5.1, 8.1, 11.4, 14.6], U = (x: number) => x + 17.5
  const upper = [0, ...xs, ...xs.map((x) => -x)].map((x) => small(m, U(x), -4.85, 1.95)), lower: Hole[] = [...xs, ...xs.map((x) => -x)].map((x) => small(m, U(x), -9.15, 1.95))
  wall(Q, F, 0, 35, -6, -0.6, upper, fine); wall(Q, F, 0, 35, BASE, -6, [...lower, { u: U(0), w: 1.35, sill: BASE, top: -7.1, head: 'flat', fill: m.DR, depth: 0.4, frame: { w: 0.26, out: 0.14, part: W } }], fine)
  for (const [a, b] of [[0, 1.6], [33.4, 35], [U(-3.5), U(-2.1)], [U(2.1), U(3.5)]]) rustic(m, F, a, b, BASE, -1.8, fine)
  block(W, F, 0, 35, BASE, BASE + 0.35, 0, fine ? 0.3 : 0.24)
  if (fine) for (const u of [1.95, 10.95, 24.05, 33.05]) block(IR, F, u - 0.07, u + 0.07, BASE, -0.75, 0, 0.16, false)
  // ---- its two ends
  const N = side(4), S = side(1), nl = len2(4), Nend = 9.1
  wall(Q, N, nl - Nend, nl, BASE, -0.6, fine ? [small(m, nl - 6.7, -4.85, 1.95), small(m, nl - 3.8, -4.85, 1.95)] : [small(m, nl - 6.7, -4.85, 1.95), small(m, nl - 3.8, -4.85, 1.95)], fine)
  if (fine) for (const u of [nl - 6.7, nl - 3.8]) { band(W, N, [[u - 0.6, -9.3], [u + 0.6, -9.3], [u + 0.6, -7.3], [u - 0.6, -7.3]], [[u - 0.84, -9.5], [u + 0.84, -9.5], [u + 0.84, -7.05], [u - 0.84, -7.05]], 0, 0.12); dressing(m, N, u, -4.85, -2.9, true) }
  rustic(m, N, nl - 1.6, nl, BASE, -1.8, fine)
  wall(Q, N, 0, nl - Nend, F0, -0.6, [], false)
  wall(Q, S, 0, 9.2, BASE, -0.6, fine ? [small(m, 3.4, -4.85, 1.95, true), small(m, 6.4, -4.85, 1.95, true)] : [], fine)
  rustic(m, S, 0, 1.6, BASE, -1.8, fine)
  W.quad(on(S, 9.2, F0), on(S, 35, F0), on(S, 35, -0.6), on(S, 9.2, -0.6))
  if (fine) { for (const u of [3.4, 6.4]) dressing(m, S, u, -4.85, -2.9, true); for (const x of [0, ...xs, ...xs.map((x) => -x)]) { dressing(m, F, U(x), -4.85, -2.9, true); if (x) dressing(m, F, U(x), -9.15, -7.2, false) } block(W, F, U(0) - 1.05, U(0) + 1.05, -6.84, -6.62, 0, 0.34) }
  for (const i of [2, 3]) W.quad(on(side(i), 0, F0), on(side(i), len2(i), F0), on(side(i), len2(i), -0.6), on(side(i), 0, -0.6))
  // the grey base under the street front, and the walk with its retaining wall
  B.quad(on(F, 0, F0), on(F, 35, F0), on(F, 35, BASE), on(F, 0, BASE)); B.quad(on(N, nl - Nend, F0), on(N, nl, F0), on(N, nl, BASE), on(N, nl - Nend, BASE)); B.quad(on(S, 0, F0), on(S, 9.2, F0), on(S, 9.2, BASE), on(S, 0, BASE))
  box(B, -18.1, 17.5, -26.9, -24.1, F0, BASE - 0.3, 'z-z+'); box(fine ? PV : W, -18.3, 17.5, -27.1, -24.1, BASE - 0.3, BASE)
  if (fine) { railing(IR, [-18.15, -26.95, BASE], [17.2, -26.95, BASE], 0.95, 1); railing(IR, [-18.15, -24.3, BASE], [-18.15, -26.9, BASE], 0.95, 0.6) }
  // ---- cornice, floor, balustrade
  sweep(W, WALLS, fine ? [[0, -1.85], [0.1, -1.8], [0.1, -1.45], [0.2, -1.4], [0.3, -1.05], [0.62, -0.75], [0.62, -0.5]] : [[0, -1.7], [0.2, -1.5], [0.64, -0.5]], true)
  sweep(IR, WALLS, fine ? [[0.62, -0.5], [0.74, -0.5], [0.74, -0.4], [0.02, 0]] : [], true)
  if (!fine) sweep(W, WALLS, [[0.64, -0.5], [0.64, -0.36], [0, 0]], true)
  PV.cap(offset(WALLS, 0.02, true).map((c) => [c[0], c[1], 0] as V3), true)
  const pil = (a: P2, b: P2, m0: number) => {
    const n = fine ? m0 : Math.ceil(m0 / 2), from = 0, to = n
    const an = Math.atan2(...(nrm(a, b).slice().reverse() as P2)), L = Math.hypot(b[0] - a[0], b[1] - a[1]), at = (t: number): P2 => [a[0] + ((b[0] - a[0]) * t) / n, a[1] + ((b[1] - a[1]) * t) / n], cut = 0.75 / (L / n)
    for (let i = from; i <= to; i++) { if (i < n) pillar(m, at(i), an, 1.3, 0.75, 0, 0.98, fine); if (fine && i < to) railing(IR, [...at(i + cut), 0] as V3, [...at(i + 1 - cut), 0] as V3) }
  }
  const e = offset(WALLS, 0.1, true)
  pil(e[0], e[1], 5); pil(e[2], e[3], 3); pil(e[3], e[4], 3); pil(e[4], e[0], 5)
  pil([17.6, -7.9], e[2], 3) // the south-east side, from the stair on
  pillar(m, e[1], 0, 0.95, 0.95, 0, 0.98, fine); if (fine) railing(IR, [17.6, -23.4, 0], [17.6, -15.6, 0])
  pillar(m, [17.55, -14.8], 0, 1.3, 0.8, 0, 0.98, fine)

  // ---- the stair
  const D = fine ? IR : W, X = m.ST, wide = 3.05, C: [number, number][] = [[0, 0], [0.5, 0], [8.7, 0], [12.2, 0], [19.4, 0], [22.8, 0], [28.2, 0], [30.2, 0]]
  const up: P2[] = [[17.35, -8.1], [17.35, -15.1], st(0.5, -wide), st(0.5, wide)]; PV.cap(up.map((c) => [c[0], c[1], 0] as V3), true)
  for (const [a, b, z0, z1, n0] of TREAD) {
    if (!fine) { X.quad([...st(a, -wide), z0] as V3, [...st(b, -wide), z1] as V3, [...st(b, wide), z1] as V3, [...st(a, wide), z0] as V3); continue }
    const n = n0
    for (let i = 0; i < n; i++) {
      const s0 = a + ((b - a) * i) / n, s1 = a + ((b - a) * (i + 1)) / n, y0 = z0 + ((z1 - z0) * i) / n, y1 = z0 + ((z1 - z0) * (i + 1)) / n, q = (s: number, k: number, z: number): V3 => [...st(s, k), z] as V3
      X.quad(q(s0, -wide, y1), q(s0, wide, y1), q(s0, wide, y0), q(s0, -wide, y0)); X.quad(q(s0, -wide, y1), q(s1, -wide, y1), q(s1, wide, y1), q(s0, wide, y1))
    }
  }
  for (const [a, b, z] of [[8.7, 12.2, -3.05], [19.4, 22.8, -6.1], [28.2, 30.4, -8.4]]) X.quad([...st(a, -wide), z] as V3, [...st(b, -wide), z] as V3, [...st(b, wide), z] as V3, [...st(a, wide), z] as V3)
  for (const k of [-1, 1]) { // the cheeks, stepping with the flights
    const inn = k * wide, out = k * 4.35, start = k < 0 ? -2.6 : -3.0, H = (s: number) => (s < 0.5 ? 0 : deck(s)) + 0.22
    const line = [start, ...C.slice(1).map((c) => c[0])]
    for (let i = 0; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]], q = (s: number, n: number, z: number): V3 => (k > 0 && s === start ? [17.5, Math.abs(n) > 4 ? Math.abs(n) - 11.7 : -8.12, z] : [...st(s, n), z]) as V3, f = (p: Part, x: [V3, V3, V3, V3]) => (k > 0 ? p.quad(...x) : p.quad(x[1], x[0], x[3], x[2]))
      f(k < 0 ? Q : W, [q(b, out, F0), q(a, out, F0), q(a, out, H(a) - (fine ? 0.1 : 0)), q(b, out, H(b) - (fine ? 0.1 : 0))]) // outer face
      if (i || a > 0) f(W, [q(a, inn, H(a) - 0.6), q(b, inn, H(b) - 0.6), q(b, inn, H(b)), q(a, inn, H(a))]); else f(W, [q(a, inn, -0.05), q(b, inn, -0.05), q(b, inn, H(b)), q(a, inn, H(a))])
      if (!fine) { f(D, [q(a, inn, H(a)), q(b, inn, H(b)), q(b, out, H(b)), q(a, out, H(a))]); continue }
      const o = out + k * 0.08; f(D, [q(a, inn, H(a)), q(b, inn, H(b)), q(b, o, H(b)), q(a, o, H(a))]); f(D, [q(b, o, H(b) - 0.14), q(a, o, H(a) - 0.14), q(a, o, H(a)), q(b, o, H(b))])
      f(D, [q(a, out, H(a) - 0.14), q(a, o, H(a) - 0.14), q(b, o, H(b) - 0.14), q(b, out, H(b) - 0.14)])
    }
    const an = Math.atan2(SD[1], SD[0]), mid = k * 3.7
    for (const s of [0, 9.0, 11.9, 19.7, 22.5]) pillar(m, st(s, mid), an, 1.05, 1.05, deck(s) + 0.2, 1.05, fine)
    if (fine) {
      for (const [a, b] of [[0.65, 8.35], [12.55, 19.05], [23.15, 28.2]]) railing(IR, [...st(a, mid), H(Math.max(a, 0.5))] as V3, [...st(b, mid), H(b)] as V3)
      for (const [a, b] of [[9.6, 11.3], [20.3, 21.9]]) railing(IR, [...st(a, mid), H(a)] as V3, [...st(b, mid), H(b)] as V3)
      if (k > 0) railing(IR, [18.4, -7.8, 0.2], [...st(-0.7, mid), 0.2] as V3)
      if (k < 0) { // white strips on the street side of the stair wall
        const P = plane([...st(0, out), 0] as V3, [...st(30, out), 0] as V3); for (const s of [9.0, 11.9, 19.7, 22.5]) block(W, P, s - 0.45, s + 0.45, BASE, deck(s) - 0.25, 0, 0.18)
        const q = arc(24.9, 0.7, -8.3, 0.7, 6); plate(m.DR, P, [[25.6, BASE], ...[...q].reverse(), [24.2, BASE]] as P2[], 0, 0.1)
      }
      for (const s of [9.9, 21.1]) if (k > 0) { const c = st(s, 4.35 + 0.0), z = deck(s) + 0.2; lathe(IR, c, [[0.16, z], [0.16, z + 0.5], [0.07, z + 0.7], [0.05, z + 3.9]], 6, true); lathe(IR, c, [[0.05, z + 4.75], [0.3, z + 4.55], [0.3, z + 4.5], [0.0, z + 4.48]].reverse() as P2[], 6, true); lathe(m.GL, c, [[0, z + 3.85], [0.14, z + 3.9], [0.22, z + 4.45], [0, z + 4.5]], 6, true) }
    }
    // the gate pillars at the foot
    const g = st(29.5, k * 3.75), T = turned(g, an), r = (h: number, z: number): V3[] => ([[h, -h], [h, h], [-h, h], [-h, -h]] as P2[]).map(([a, b]) => [...T(b, a), z] as V3)
    if (fine) { W.loft([r(0.95, F0), r(0.95, -8.0), r(0.8, -7.9), r(0.8, -6.45), r(1.02, -6.25), r(1.02, -6.1)]); IR.loft([r(1.02, -6.1), r(1.08, -6.08), r(1.08, -6.0), r(0.25, -5.72)]); IR.cap(r(0.25, -5.72), true) } else { W.loft([r(0.95, F0), r(0.95, -6.2)]); W.loft([r(1.05, -6.2), r(0.25, -5.7)]); W.cap(r(0.25, -5.7), true); W.cap(r(1.05, -6.2), false) }
    if (fine) { lathe(IR, g, [[0.2, -5.75], [0.16, -5.6], [0.36, -5.35], [0.34, -5.15], [0.1, -5.0], [0, -4.7]], 8, true); for (let i = 0; i < 4; i++) { const A = turned(g, an + (i * Math.PI) / 2), P = plane([...A(-0.8, 0.8), 0] as V3, [...A(0.8, 0.8), 0] as V3); plate(Q, P, [[0.4, -7.5], [1.2, -7.5], [1.2, -6.8], [0.4, -6.8]], 0, 0.07) } }
  }
  // the last steps, a flat curve in front of the gate
  const fan = (r: number, z: number): V3[] => { const o: V3[] = [[...st(30.3, -wide - r * 0.5), z] as V3]; for (let i = 0; i <= (fine ? 12 : 5); i++) { const a = -Math.PI / 2 + (Math.PI * i) / (fine ? 12 : 5); o.push([...st(30.4 + r * Math.cos(a), (wide + r * 0.5) * Math.sin(a)), z] as V3) } o.push([...st(30.3, wide + r * 0.5), z] as V3); return o.filter((p, i) => i === 0 || Math.hypot(p[0] - o[i - 1][0], p[1] - o[i - 1][1]) > 0.02) }
  for (let i = 0; i < (fine ? 5 : 2); i++) { const n = fine ? 5 : 2, z = -8.4 - (1.0 * i) / n, r = 1.0 + (2.0 * i) / (n - 1), a = fan(r, z); X.cap(a, true); X.loft([fan(r, i === n - 1 ? F0 : z - 1 / n), a]) }

  // ---- the low wing between the front and the stair
  const a: P2[] = [[17.5, -23.1], [29.9, -23.1], [29.9, -19.4]], w0 = plane([...a[0], 0] as V3, [...a[1], 0] as V3), w1 = plane([...a[1], 0] as V3, [...a[2], 0] as V3)
  const hs = [2.3, 5.9, 9.6].map((u) => ({ ...small(m, u, -9.0, 1.7), w: 1.25 }))
  wall(Q, w0, 0, 12.4, BASE, -6.45, hs, fine); wall(Q, w1, 0, 3.7, BASE, -6.45, [{ ...small(m, 1.7, -9.7, 2.5), w: 1.1, fill: m.DR, bars: undefined }], fine)
  B.quad(on(w0, 0, F0), on(w0, 12.4, F0), on(w0, 12.4, BASE), on(w0, 0, BASE)); B.quad(on(w1, 0, F0), on(w1, 3.7, F0), on(w1, 3.7, BASE), on(w1, 0, BASE))
  for (const u of fine ? [0.45, 4.1, 7.75, 11.95] : [11.95]) block(W, w0, u - 0.42, u + 0.42, BASE, -6.9, 0, 0.14, false)
  block(W, w1, 0.03, 0.87, BASE, -6.9, 0, 0.14, false)
  sweep(W, a, fine ? [[0, -7], [0.1, -6.95], [0.14, -6.75], [0.34, -6.55], [0.34, -6.42]] : [[0, -6.9], [0.34, -6.42]])
  const r: V3[] = [[17.5, -23.54, -6.42], [30.34, -23.54, -6.42], [30.34, -19.35, -6.42], [28.6, -19.1, -5.15], [17.5, -15.0, -5.05]]
  G.quad(r[0], r[1], r[3], r[4]); G.tri(r[1], r[2], r[3])
  if (fine) { sweep(G, [[17.55, -23.1], [29.9, -23.1], [29.9, -19.35]], [[0.3, -6.5], [0.44, -6.5], [0.44, -6.42]]) }
}

// ---------------------------------------------------------------------------- the grass mound

// The map's ground in this frame (Mapterhorn, metres over 162.52 m): rows y = 60 to -60, columns x = -60 to 60, every 10 m.
const TERRAIN = [
  [0, 0.7, 1.1, 1.3, 1.5, 1.7, 2.2, 3.2, 4.5, 6.2, 8.2, 10.1, 11.4], [1.7, 2.2, 2.6, 3, 3.2, 3.4, 3.7, 4.4, 5.5, 6.9, 8.7, 10.7, 12.3], [2.7, 3.1, 3.8, 4.6, 5.1, 5.4, 5.7, 6.1, 6.9, 7.9, 9.5, 11.5, 13.1],
  [2.9, 3.6, 4.7, 6, 7, 7.8, 8.1, 8.2, 8.8, 9.7, 10.9, 12.6, 14.1], [2.6, 3.6, 5.1, 6.9, 8.6, 9.9, 10.5, 10.6, 11, 11.4, 12.3, 13.8, 15.4], [1.9, 3.2, 5, 7.4, 9.6, 11.4, 12.4, 12.6, 12.8, 13, 13.6, 14.7, 16.2],
  [1.3, 2.8, 4.7, 7.1, 9.7, 11.8, 13.3, 13.9, 14.1, 14.1, 14.4, 15.2, 16.6], [1, 2.4, 4.3, 6.6, 9.1, 11.4, 13.2, 14.2, 14.4, 14.5, 14.6, 15.3, 16.6], [1, 2.4, 4.2, 6.4, 8.8, 10.8, 12.7, 14.1, 14.5, 14.5, 14.7, 15.3, 16.5],
  [1.5, 2.9, 4.7, 6.9, 9.1, 10.9, 12.6, 13.9, 14.8, 15, 15.1, 15.6, 16.4], [2.6, 4.1, 5.9, 8, 9.9, 11.7, 13.4, 14.5, 15.3, 15.7, 16, 16.3, 16.8],
]
const ground = (x: number, y: number) => {
  const i = Math.max(0, Math.min(11.999, (x + 60) / 10)), j = Math.max(0, Math.min(9.999, (60 - y) / 10)), a = Math.floor(i), b = Math.floor(j), u = i - a, v = j - b, T = TERRAIN
  return (T[b][a] * (1 - u) + T[b][a + 1] * u) * (1 - v) + (T[b + 1][a] * (1 - u) + T[b + 1][a + 1] * u) * v - Y0 - FLOOR
}
// where the grass meets the walls: x, y, height over the terrace
const MEETS: V3[] = [[-17.4, -20.5, -10.4], [-17.4, -17, -9.4], [-17.35, -12, -6.8], [-17.3, -7, -4.6], [-17.25, -3.7, -3], [-17.2, 1, -2.3], [-17.1, 13.5, -1.6], [0.25, 21.6, -1.6], [17.7, 10.9, -1.5], [17.6, -6.8, -1.5], [21.9, -7.4, -1.8], [30.5, -10.5, -4.6], [42.8, -15.1, -7.8], [49.2, -17.4, -9.6]]
const SLOPE = 0.96

function mound(m: M, fine: boolean) {
  const pts: V3[] = []
  for (let i = 0; i < MEETS.length - 1; i++) { const [a, b] = [MEETS[i], MEETS[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.2); for (let k = 0; k < n; k++) pts.push([0, 1, 2].map((q) => a[q] + ((b[q] - a[q]) * k) / n) as V3) }
  pts.push(MEETS[MEETS.length - 1])
  const inside = (x: number, y: number, ring: P2[], e: number) => ring.every((a, i) => { const b = ring[(i + 1) % ring.length], n = nrm(a, b); return (x - a[0]) * n[0] + (y - a[1]) * n[1] < -e })
  const stairRing: P2[] = [st(-3.5, -9), st(33, -9), st(33, 3.4), st(-3.5, 3.4)]
  const high = (x: number, y: number) => { let h = -99; for (const p of pts) h = Math.max(h, p[2] - SLOPE * Math.max(0, Math.hypot(x - p[0], y - p[1]) - 0.7)); return h }
  const S = 8, N = 12, H: number[][] = [], out = (x: number, y: number) => !inside(x, y, WALLS, 1.2) && !inside(x, y, stairRing, 0.6)
  for (let i = -N; i <= N; i++) { H.push([]); for (let j = -N; j <= N; j++) H[i + N].push(high(i * S, j * S)) }
  const show = (i: number, j: number) => { // a cell is drawn where some of it is open to the sky and over the map's ground
    const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]
    if (i < -N || j < -N || i >= N || j >= N) return false
    return c.some(([a, b]) => out(a * S, b * S)) && c.some(([a, b]) => H[a + N][b + N] > ground(a * S, b * S) - 0.05) && !c.every(([a, b]) => b * S < -21 || (a * S > 20 && !out(a * S, b * S)))
  }
  const v = (i: number, j: number, z?: number): V3 => [i * S, j * S, z ?? Math.max(-FLOOR, H[i + N][j + N])]
  const h = (i: number, j: number) => high(i * S, j * S), up = (i: number, j: number): V3 => [h(i - 1, j) - h(i + 1, j), h(i, j - 1) - h(i, j + 1), 2 * S]
  // Each cell is cut off where it dips under the map's ground, and a wall goes straight down from the cut and from open edges.
  type C = { p: V3; n: V3; f: number; wall: boolean } // `wall`: the edge that starts here is open
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) if (show(i, j)) {
    const at = (a: number, b: number, wall: boolean): C => { const p = v(a, b); return { p, n: unit(up(a, b)), f: Math.min(p[2] - ground(p[0], p[1]), 42.5 - p[1]), wall } }
    const c = [at(i, j, !show(i, j - 1)), at(i + 1, j, !show(i + 1, j)), at(i + 1, j + 1, !show(i, j + 1)), at(i, j + 1, !show(i - 1, j))]
    for (const t of [[c[0], c[1], { ...c[2], wall: false }], [{ ...c[0], wall: false }, c[2], c[3]]]) {
      const ring: C[] = []
      t.forEach((a, k) => {
        const b = t[(k + 1) % 3], w = a.f / (a.f - b.f), mix = (x: V3, y: V3) => x.map((e, q) => e + (y[q] - e) * w) as V3
        if (a.f >= 0) ring.push({ ...a })
        if (a.f >= 0 !== b.f >= 0) ring.push({ p: mix(a.p, b.p), n: mix(a.n, b.n), f: 0, wall: a.f >= 0 ? true : a.wall })
      })
      if (ring.length < 3) continue
      soft(m.GR, ring.map((e) => e.p), ring.map((e) => e.n))
      ring.forEach((a, k) => { const b = ring[(k + 1) % ring.length]; if (a.wall) m.GR.quad([a.p[0], a.p[1], -FLOOR], [b.p[0], b.p[1], -FLOOR], b.p, a.p) })
    }
  }
}

// ----------------------------------------------------------------------------

export function model(fine: boolean) {
  const W = new Part(), G = new Part(), GL = new Part(), one = (p: Part) => (fine ? new Part() : p)
  const m: M = { W, Q: new Part(), G, D: one(G), A: new Part(), GL, DR: one(GL), PV: one(W), IR: one(W), B: one(W), GR: new Part(), ST: one(W) }
  church(m, fine); stylobate(m, fine); mound(m, fine)
  raise([...new Set(Object.values(m))], FLOOR)
  const wash = (k: number) => (p: V3, n: V3) => (p[2] < FLOOR - 0.3 ? 0.12 : n[2] < -0.5 ? k * 0.5 : k * (1 - 0.45 * Math.max(0, n[2])))
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: W, material: { ...WHITE, floodlight: wash(0.55) } }, { part: m.Q, material: { ...TURQ, floodlight: wash(0.5) } }, { part: G, material: fine ? GREEN : TEAL },
    { part: m.A, material: { ...GOLD, floodlight: wash(0.4) } }, { part: GL, material: { ...PALETTE.window, name: 'glass' } }, { part: m.GR, material: GRASS },
  ]
  if (fine) list.push({ part: m.D, material: TEAL }, { part: m.DR, material: DOOR }, { part: m.PV, material: PAVE }, { part: m.IR, material: IRON }, { part: m.B, material: GREY }, { part: m.ST, material: STEP })
  return list
}

if (import.meta.main) for (const fine of process.argv[2] ? [process.argv[2] === 'detail'] : [false, true]) save('kyiv-st-andrews-church', "Saint Andrew's Church", model(fine), fine)
