/**
 * Bell tower of Saint Sophia, Kyiv: four tiers of white stucco on turquoise, built 1699-1706, rebuilt 1744-48 by Johann
 * Gottfried Schaedel, the fourth tier and the gilded dome added 1851-52 by Pavlo Sparro with Fedir Solntsev. Coarse and
 * detail model from one set of measures; dome lantern, walls and mouldings use the helpers of kyiv-saint-sophia-cathedral.ts.
 *
 * Frame: origin at the centroid of the OSM outline, 30.5152758 E 50.4528640 N, bearing 329.6 (the tower stands 5.6
 * degrees off the cathedral). In the code +x is the front to Sophia Square ("east"), -x the yard, +y "north".
 * Heights in the code are over the real pavement; LIFT is added at the end.
 *
 * LIFT 2: the map's ground (Mapterhorn) is 0.3 m at the square and 1.7 to 2 m at the yard side of the tower. The passage
 * floor sits at the high side, on a plain grey base, so that neither gate is buried; to the square about 1.7 m of it shows.
 *
 * Published: 76 m to the tip of the cross; four tiers; years and architects (Ukrainian Wikipedia, "Дзвіниця Софійського собору").
 * Measured: all levels and widths from one far, upright photo of the square front, with its camera fitted to the domes
 * of the cathedral behind (about 5 px left over); the tower came out 75 m tall and was scaled by 1.3 percent to 76. Eaves
 * at 11.65, 26, 36.6 and 47.7 m, widest dome 14.7 m across. Depth from the OSM outline and parts (ODbL), whose lines are
 * the eaves. OSM's tier heights (12, 27, 38, 51) were not used.
 * South front from the night view from above, yard front from the drone view.
 * Estimated: relief depths (piers 0.3 m), chambers behind the arches, the number and place of the bells.
 * Assumed: the north front repeats the south front; no open photo shows it straight on.
 * Simplified: the plant ornament is drawn as rows of lozenges, leaves and scrolls in the photographed fields and rhythm,
 * the saints on tier 3 as plain figures, the painted icons of the lantern as pale panels. The figures of Raphael and
 * Timothy on the yard side are plain like the others. Left out: tile seams of the dome, plaques, wires, flagpole.
 *
 * Night: walls and dome floodlit from masts in the yard (night photo of 2022).
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - Ансамбль Софії Київської 008.jpg, Oleh Martsun, CC BY-SA 4.0 (2021, square front: main source)
 *  - Софія Київська 02.05.2024 01.jpg, 03.jpg, Maryokhrimenko, CC BY-SA 4.0 (2024, square front, ornament)
 *  - Софійський Собор влітку.jpg, KyivMax, CC BY-SA 4.0 (2021, from the air, yard front)
 *  - Софіївський собор осінньої ночі, вид зверху.jpg, Wavemeart, CC BY-SA 4.0 (2022, from the air at night, south front)
 */
import { cross, len, Part, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { baroqueDome, block, box, lathe, mould, on, plane, plate, raise, save, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 2 // the yard over y = 0: the map's ground runs from 0.3 m at the square to 2 m at the yard side
const WHITE = finish('plaster-white', 0xf4f1ea), BLUE = finish('stucco-turquoise', 0x9dcbcd), LEAF = finish('gold-leaf', 0xe3b04a, 0.26, 1)
const METAL = finish('ledge-metal', 0x6f7a76, 0.7), DARK = finish('opening-dark', 0x3a3634), INSIDE = finish('chamber-plaster', 0xcdb8a2)
const ICON = finish('icon-panels', 0xc9bba6), IRON = finish('iron-black', 0x2f3032)

type P2 = [number, number]
/** A tier's plan: half sizes in x and y and the half width of the main faces (equal to the half sizes when square). */
type Plan = { x: number; y: number; mx: number; my: number }

/** A normal leaning from the surface's own towards (a, b) in the surface. */
const tilt = (P: Plane, a: number, b: number): V3 => { const l = Math.hypot(a, b) || 1, k = 1.1 / l, v: V3 = [P.n[0] + P.u[0] * a * k, P.n[1] + P.u[1] * a * k, b * k], m = len(v); return [v[0] / m, v[1] / m, v[2] / m] }
/** A small pyramid standing on a surface: the unit of the stucco. */
const stud = (p: Part, P: Plane, u: number, z: number, ru: number, rz: number, d: number, h = 0.12) => {
  const c = on(P, u, z, d + h), q = [on(P, u + ru, z, d), on(P, u, z + rz, d), on(P, u - ru, z, d), on(P, u, z - rz, d)]
  const m = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => tilt(P, a, b)) // rounded, so that its corners are shared
  for (let i = 0; i < 4; i++) p.tri(q[i], q[(i + 1) % 4], c, undefined, undefined, undefined, [m[i], m[(i + 1) % 4], P.n])
}
/** A scroll or stem: a ridge along a line on a surface. */
const ridge = (p: Part, P: Plane, pts: P2[], w: number, d: number, h = 0.1) => {
  const side = pts.map((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [-y / l, x / l] })
  const k = (i: number) => (i === 0 || i === pts.length - 1 ? 0.25 : 1)
  const L = (i: number, s: number) => on(P, pts[i][0] + side[i][0] * w * s * k(i), pts[i][1] + side[i][1] * w * s * k(i), d), T = (i: number) => on(P, ...pts[i], d + (k(i) < 1 ? 0.01 : h))
  for (let i = 0; i < pts.length - 1; i++) {
    const j = i + 1, N = (q: number, m: number) => tilt(P, side[q][0] * m, side[q][1] * m), f = (a: V3, b: V3, c: V3, na: V3, nb: V3, nc: V3) => p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    f(L(i, -1), L(j, -1), T(j), N(i, -1), N(j, -1), P.n); f(L(i, -1), T(j), T(i), N(i, -1), P.n, P.n)
    f(T(i), T(j), L(j, 1), P.n, P.n, N(j, 1)); f(T(i), L(j, 1), L(i, 1), P.n, N(j, 1), N(i, 1))
  }
}
const curl = (u: number, z: number, r: number, turn: number, s: number, n = 8): P2[] => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), a = turn + s * t * 4.4, q = r * (1 - 0.7 * t); return [u + q * Math.cos(a), z + q * Math.sin(a)] })

/** Corner points of a plan pushed out by o. */
const oct = (q: Plan, o = 0): P2[] => {
  if (q.mx === q.x) return [[q.x + o, -q.y - o], [q.x + o, q.y + o], [-q.x - o, q.y + o], [-q.x - o, -q.y - o]]
  const k = o * 0.45, a = q.my + k, b = q.mx + k, X = q.x + o, Y = q.y + o
  return [[X, -a], [X, a], [b, Y], [-b, Y], [-X, a], [-X, -a], [-b, -Y], [b, -Y]]
}
const at = (r: P2[], z: number): V3[] => r.map(([a, b]) => [a, b, z])

type Side = { P: Plane; h: number; main: boolean; ns: boolean; west: boolean }
/** The faces of a plan, each with its origin in the middle. */
const sides = (q: Plan): Side[] => {
  const c = oct(q)
  return c.map((a, i) => {
    const b = c[(i + 1) % c.length], P = plane([...a, 0], [...b, 0]), h = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    return { P: { ...P, o: on(P, h, 0) }, h, main: Math.abs(P.n[0]) > 0.99 || Math.abs(P.n[1]) > 0.99, ns: Math.abs(P.n[1]) > 0.99, west: P.n[0] < -0.99 }
  })
}
/** The outline with its piers standing `d` forward: `piers` gives [from, to] on each face; a pier that reaches the end wraps the corner. */
const broken = (q: Plan, d: number, piers: (s: Side) => P2[]): P2[] => {
  const S = sides(q), out: P2[] = [], push = (p: P2) => { const l = out[out.length - 1]; if (!l || Math.hypot(l[0] - p[0], l[1] - p[1]) > 1e-3) out.push(p) }
  S.forEach((s) => {
    const list = piers(s), g = (u: number, e: number): P2 => { const v = on(s.P, u, 0, e); return [v[0], v[1]] }, square = q.mx === q.x
    if (!list.some(([a]) => a <= -s.h + 0.01)) push(g(-s.h, 0))
    for (const [a, b] of list) {
      const first = a <= -s.h + 0.01, last = b >= s.h - 0.01
      if (first) push(g(square ? -s.h - d : -s.h, d)); else { push(g(a, 0)); push(g(a, d)) }
      if (last) { if (!square) push(g(s.h, d)) } else { push(g(b, d)); push(g(b, 0)) }
    }
  })
  if (Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < 1e-3) out.pop()
  return out
}

function tower(fine: boolean) {
  const W = new Part(), B = new Part(), AU = new Part(), M = new Part(), DK = new Part(), IN = fine ? new Part() : W, IC = fine ? new Part() : DK, FE = fine ? new Part() : DK, GL = fine ? new Part() : DK
  const T1: Plan = { x: 8.45, y: 9.2, mx: 8.45, my: 9.2 }, T2: Plan = { x: 8.1, y: 8.85, mx: 8.1, my: 8.85 }, T3: Plan = { x: 7.25, y: 8.55, mx: 5.25, my: 6.55 }, T4: Plan = { x: 6.1, y: 7, mx: 3.7, my: 4.6 }
  const D = 0.3 // piers stand this far forward

  /** A blue strip on a pier with a row of stucco: 'vine' lozenges and leaves, 'beads' small husks. */
  const strip = (P: Plane, u: number, w: number, z0: number, z1: number, d: number, kind: 'vine' | 'beads' | 'big' = 'vine') => {
    const r = w / 2, e = 0.07
    if (!fine) { B.quad(on(P, u - r, z0, d + e), on(P, u + r, z0, d + e), on(P, u + r, z1, d + e), on(P, u - r, z1, d + e)); const n = Math.round((z1 - z0) / (kind === 'beads' ? 1.2 : 1.35)), s = (z1 - z0) / n; for (let i = 0; i < n; i++) stud(W, P, u, z0 + s * (i + 0.5), r * (kind === 'big' ? 0.5 : 0.6), s * 0.4, d + e, 0.08); return }
    const k = w * 0.28, poly: P2[] = kind === 'big' ? [[u - r + k, z0], [u + r - k, z0], [u + r, z0 + k], [u + r, z1 - k], [u + r - k, z1], [u - r + k, z1], [u - r, z1 - k], [u - r, z0 + k]] : [[u - r, z0], [u + r, z0], [u + r, z1], [u - r, z1]]
    plate(B, P, poly, d, d + e)
    const step = kind === 'beads' ? 0.55 : kind === 'big' ? 0.98 : 0.85, n = Math.max(2, Math.round((z1 - z0 - 0.3) / step)), s = (z1 - z0 - 0.3) / n
    for (let i = 0; i < n; i++) {
      const z = z0 + 0.15 + s * (i + 0.5)
      if (kind === 'beads') { stud(W, P, u, z, r * 0.6, s * 0.46, d + e, 0.08); continue }
      if (kind === 'big') { for (const m of [-1, 1] as const) { ridge(W, P, curl(u + m * r * 0.46, z, r * 0.42, m > 0 ? Math.PI * 1.15 : -0.15 * Math.PI, -m, 8), 0.06, d + e, 0.08); if (i < n - 1) stud(W, P, u + m * r * 0.62, z + s * 0.5, 0.09, 0.13, d + e, 0.06) } stud(W, P, u, z + s * 0.3, 0.1, s * 0.3, d + e, 0.09); continue }
      stud(W, P, u, z, r * 0.42, s * 0.34, d + e, 0.09)
      for (const m of [-1, 1]) stud(W, P, u + m * r * 0.62, z + s * 0.5 * (i % 2 ? 1 : 1) - (i === n - 1 ? s * 0.15 : 0), r * 0.26, s * 0.2, d + e, 0.07)
    }
  }
  /** A white pier with a small base and head. */
  const pier = (P: Plane, u0: number, u1: number, z0: number, z1: number, d = D) => {
    block(W, P, u0, u1, z0, z1, 0, d, false)
  }
  /** A gabled hood: a triangle on a short cornice, over an opening. */
  const hood = (P: Plane, u: number, r: number, z: number, h: number, d: number) => {
    block(W, P, u - r - 0.08, u + r + 0.08, z - 0.16, z, 0, d + 0.1); plate(W, P, [[u - r, z], [u + r, z], [u, z + h]], 0, d)
    for (const m of [-1, 1]) { const a: P2 = [u + m * (r + 0.12), z], b: P2 = [u, z + h + 0.06], c: P2 = [u, z + h + 0.24], e: P2 = [u + m * (r + 0.12), z + 0.17]; plate(W, P, [a, b, c, e], 0, d + 0.12) }
  }
  /** The blind niche in its frame, with sill and hood. */
  const aedicule = (P: Plane, u: number, r: number, z0: number, z1: number, h: number) => {
    if (!fine) { block(W, P, u - r, u + r, z0, z1, 0, 0.17); plate(W, P, [[u - r - 0.15, z1], [u + r + 0.15, z1], [u, z1 + h + 0.3]], 0, 0.3); return }
    const w = r * 1.1
    wall(W, { ...P, o: on(P, u, 0, 0.2) }, -r, r, z0, z1, [{ u: 0, w, sill: z0 + 0.35, top: z1 - 0.3, fill: W, depth: 0.13 }], true, 5)
    for (const [a, b] of [[u - r, 0], [u + r, 1]]) { const q: [V3, V3, V3, V3] = [on(P, a, z0, 0), on(P, a, z0, 0.2), on(P, a, z1, 0.2), on(P, a, z1, 0)]; b ? W.quad(q[1], q[0], q[3], q[2]) : W.quad(...q) }
    block(W, P, u - r - 0.14, u + r + 0.14, z0 - 0.18, z0, 0, 0.32); hood(P, u, r + 0.05, z1 + 0.16, h, 0.24)
  }
  /** A scrolled cartouche. */
  const cart = (P: Plane, u: number, z: number, r: number, d = 0) => {
    if (!fine) return
    const n = 10, o = (i: number, k: number): P2 => [u + r * 0.42 * k * Math.cos((i * 2 * Math.PI) / n), z + r * 0.55 * k * Math.sin((i * 2 * Math.PI) / n)]
    for (let i = 0; i < n; i++) { const a = o(i, 1), b = o(i + 1, 1), A = o(i, 1.55), C = o(i + 1, 1.55), m = [(a[0] + A[0]) / 2, (a[1] + A[1]) / 2] as P2, q = [(b[0] + C[0]) / 2, (b[1] + C[1]) / 2] as P2; W.quad(on(P, ...m, d + 0.13), on(P, ...A, d), on(P, ...C, d), on(P, ...q, d + 0.13)); W.quad(on(P, ...a, d), on(P, ...m, d + 0.13), on(P, ...q, d + 0.13), on(P, ...b, d)) }
    for (const m of [-1, 1] as const) { ridge(W, P, curl(u + m * r * 0.95, z - r * 0.3, r * 0.42, m > 0 ? Math.PI : 0, m), 0.09, d); ridge(W, P, curl(u + m * r * 0.8, z + r * 0.6, r * 0.34, m > 0 ? Math.PI : 0, m === 1 ? -1 : 1, 5), 0.08, d) }
  }
  /** Tendrils in the two spandrels over an arch. */
  const spandrel = (P: Plane, r: number, z0: number, z1: number, d = 0) => {
    if (!fine) return
    for (const m of [-1, 1] as const) {
      const c = (z0 + z1) / 2, k = (z1 - z0) / 2
      ridge(W, P, curl(m * r * 0.74, c - k * 0.15, k * 0.6, m > 0 ? Math.PI * 0.6 : Math.PI * 0.4, m, 7), 0.1, d)
      ridge(W, P, curl(m * r * 0.34, z1 - k * 0.42, k * 0.36, m > 0 ? Math.PI : 0, m === 1 ? -1 : 1, 6), 0.09, d)
      stud(W, P, m * r * 0.55, z1 - k * 0.3, 0.12, 0.2, d); stud(W, P, m * r * 0.88, z1 - k * 0.35, 0.12, 0.2, d); stud(W, P, m * r * 0.9, z0 + 0.1, 0.11, 0.22, d)
    }
    stud(W, P, 0, z1 - 0.3, 0.3, 0.24, d, 0.14)
  }
  /** Cornice: mouldings that follow the piers, then a metal eave slab rising to the next tier. */
  const cornice = (q: Plan, ring: P2[], z0: number, z1: number, out: number, next: Plan | null, rise: number) => {
    const h = z1 - z0
    if (fine) mould(W, ring, [[0, z0], [out * 0.18, z0 + h * 0.08], [out * 0.18, z0 + h * 0.3], [out * 0.55, z0 + h * 0.52], [out * 0.62, z0 + h * 0.72], [out, z1]]); else mould(W, ring, [[0, z0], [out, z1]])
    const e = oct(q, D + out + 0.06)
    M.cap(at(e, z1), false)
    if (next) { const i = next.mx === next.x || q.mx !== q.x ? oct(next, -0.05) : ([[next.x, -next.y], [next.x, next.y], [-next.x, next.y], [-next.x, -next.y]] as P2[]).map(([a, b]) => [a * 0.99, b * 0.99] as P2); M.loft([at(e, z1), at(e, z1 + 0.1), at(i, z1 + rise)]); M.cap(at(i, z1 + rise), true) }
    return e
  }
  /** A band round the tier that follows the piers. */
  const band = (ring: P2[], s: P2[], p = W) => mould(p, ring, fine ? s : p === W ? [s[0], s[1], s[s.length - 1]] : [s[0], s[s.length - 1]])
  /** Flowers in a row on a frieze. */
  const flowers = (S: Side, z: number, r: number, list: P2[], d: number) => { if (fine) for (const [a, b] of list) { const n = Math.max(1, Math.round((b - a) / 0.75)); for (let i = 0; i < n; i++) stud(W, S.P, a + ((b - a) * (i + 0.5)) / n, z, r, r, d, 0.07) } }
  /** The gaps between piers. */
  const gaps = (h: number, l: P2[]): P2[] => { const o: P2[] = []; let u = -h; for (const [a, b] of l) { if (a > u + 0.05) o.push([u, a]); u = b } if (h > u + 0.05) o.push([u, h]); return o }

  /** A chamber behind open arches: inner walls with the same openings, floor and ceiling. */
  const chamber = (q: Plan, t: number, z0: number, z1: number, hole: (s: Side) => Hole | null) => {
    if (!fine) return
    const i: Plan = { x: q.x - t, y: q.y - t, mx: q.mx === q.x ? q.x - t : q.mx - t * 0.41, my: q.my === q.y ? q.y - t : q.my - t * 0.41 }
    for (const s of sides(i)) { const P: Plane = { o: s.P.o, u: [-s.P.u[0], -s.P.u[1], 0], n: [-s.P.n[0], -s.P.n[1], 0] }, h = hole(s); wall(IN, P, -s.h, s.h, z0, z1, h ? [{ ...h, fill: undefined, frame: undefined, depth: t / 2 }] : [], true, 6) }
    IN.cap(at(oct(i), z0), true); IN.cap(at(oct(i), z1), false)
  }

  // ===== podium and plinth
  const p1 = (s: Side): P2[] => { const h = s.h, k = s.ns ? 5.9 : 6.95; return [[-h, -k], ...(s.ns ? [] : [[-4.15, -2.4], [2.4, 4.15]] as P2[]), [k, h]] }
  const r1 = broken(T1, D, p1), foot = oct(T1, 0.55)
  // the passage runs through the plinth, so this stops at its jambs
  box(M, -foot[0][0], foot[0][0], -foot[1][1], foot[1][1], -LIFT, 0, 'z-')
  for (const y of [-1, 1]) {
    const a = y < 0 ? -foot[1][1] : 1.75, b = y < 0 ? -1.75 : foot[1][1], X = foot[0][0]
    box(DK, -X, X, a, b, 0, 0.42, 'z-z+'); const c = (o: number, z: number): V3[] => { const X1 = X - o, a1 = y < 0 ? a + o : a, b1 = y < 0 ? b : b - o; return [[X1, a1, z], [X1, b1, z], [-X1, b1, z], [-X1, a1, z]] }
    W.loft([c(0.03, 0.42), c(0.05, 0.8), c(0.2, 1.05)]); W.cap(c(0.2, 1.05), true)
  }

  // ===== tier 1: passage and portal east and west, blind arcade north and south
  const gate = (s: Side): Hole => ({ u: 0, w: 3.1, sill: 0, top: s.west ? 4.35 : 4.5, head: s.west ? 'round' : 'ogee', depth: 0.65, frame: { w: 0.34, out: 0.3, part: W } })
  for (const s of sides(T1)) {
    const P = s.P, h = s.h
    if (!s.ns) {
      if (fine) { wall(B, P, -h, h, 0, 7.8, [gate(s), ...[-1, 1].map((m) => ({ u: m * 5.55, w: 0.66, sill: 2.6, top: 3.35, head: 'low' as const, fill: GL, depth: 0.22, frame: { w: 0.2, out: 0.16, part: W } }))], true, 8) } else { wall(W, P, -h, h, 0, 8, [{ ...gate(s), fill: DK }], false) }
      for (const m of [-1, 1]) {
        pier(P, m < 0 ? -h - D : 6.95, m < 0 ? -6.95 : h + D, 0.9, 7.9); strip(P, m * 8.15, 1.4, 1.15, 7.1, D, 'big')
        // the side bay: window, blind niche, window, all on blue
        if (!fine) { B.quad(...([[m * 5.55 - 1.3, 1.2], [m * 5.55 + 1.3, 1.2], [m * 5.55 + 1.3, 7.6], [m * 5.55 - 1.3, 7.6]].map(([u, z]) => on(P, u, z, 0.07)) as [V3, V3, V3, V3])) }
        aedicule(P, m * 5.55, 0.66, 4.1, 6.5, 0.6)
        if (!fine) block(DK, P, m * 5.55 - 0.33, m * 5.55 + 0.33, 2.6, 3.4, 0, 0.15)
        if (fine) for (const [a, z0, z1] of [[4.45, 1.3, 7.4], [6.65, 1.3, 7.4]]) for (let z = z0; z < z1; z += 0.62) stud(W, P, m * a, z + 0.3, 0.17, 0.27, 0, 0.1)
        // portal pilasters, in two steps
        block(W, P, m > 0 ? 2.25 : -4.15, m > 0 ? 4.15 : -2.25, 0.9, 5.6, 0, 0.45, false); strip(P, m * 3.3, 0.72, 1.5, 5.1, 0.45)
        if (fine) { block(W, P, m * 3.3 - 0.62, m * 3.3 + 0.62, 5.25, 5.6, 0.45, 0.62); block(W, P, m * 3.3 - 0.62, m * 3.3 + 0.62, 0.9, 1.35, 0.45, 0.6) }
      }
      // entablature and broken pediment
      if (fine) {
        block(W, P, -4.25, 4.25, 5.6, 5.95, 0, 0.6); block(W, P, -4.5, 4.5, 5.95, 6.25, 0, 0.95)
        for (const m of [-1, 1]) { plate(W, P, [[m * 1.25, 6.25], [m * 4.3, 6.25], [m * 1.25, 7.5]], 0, 0.45); plate(W, P, [[m * 1.1, 7.5], [m * 4.6, 6.25], [m * 4.6, 6.48], [m * 1.1, 7.8]], 0, 0.8); ridge(W, P, curl(m * 2.1, 6.75, 0.33, m > 0 ? Math.PI : 0, m === 1 ? 1 : -1), 0.09, 0.45); stud(W, P, m * 3, 6.55, 0.3, 0.16, 0.45); block(W, P, m * 0.98 - 0.2, m * 0.98 + 0.2, 6.25, 7.9, 0, 0.62) }
        block(W, P, -0.78, 0.78, 6.25, 7.9, 0, 0.35); plate(B, P, [[-0.62, 6.4], [0.62, 6.4], [0.62, 7.35], [0.42, 7.55], [0.42, 7.75], [-0.42, 7.75], [-0.42, 7.55], [-0.62, 7.35]], 0.35, 0.42); hood(P, 0, 1.25, 8.06, 0.42, 0.6)
        spandrel(P, 1.75, 4.45, 5.5)
      } else { block(W, P, -4.4, 4.4, 5.6, 6.3, 0, 0.9); plate(W, P, [[-4.4, 6.3], [4.4, 6.3], [0, 8.2]], 0, 0.6); block(B, P, -0.6, 0.6, 6.4, 7.4, 0.6, 0.67) }
      // over the string course: oculus and small windows on a blue frieze
      const zz = 7.8
      if (fine) {
        wall(B, P, -h, h, zz, 10.2, [{ u: 0, w: 0.9, sill: 8.55, top: 9.45, head: 'oval', fill: GL, depth: 0.25, frame: { w: 0.22, out: 0.12, part: W } }, ...[-1, 1].map((m) => ({ u: m * 5.55, w: 0.72, sill: 8.25, top: 9.1, head: 'low' as const, fill: GL, depth: 0.25, frame: { w: 0.24, out: 0.16, part: W } }))], true, 6)
        for (const m of [-1, 1] as const) { hood(P, m * 5.55, 0.66, 9.5, 0.45, 0.2); pier(P, m < 0 ? -h - D : 6.95, m < 0 ? -6.95 : h + D, zz, 10.2); pier(P, m > 0 ? 2.4 : -4.15, m > 0 ? 4.15 : -2.4, 6.2, 10.2); for (const u of [3.27, 8.2]) { stud(W, P, m * u, 9.1, 0.3, 0.55, D, 0.16); for (const q of [-1, 1]) stud(W, P, m * u + q * 0.45, 9.2, 0.3, 0.35, D, 0.1) } ridge(W, P, curl(m * 1.35, 8.95, 0.55, m > 0 ? Math.PI : 0, m), 0.1, 0); ridge(W, P, curl(m * 2.02, 9.55, 0.3, m > 0 ? Math.PI : 0, m === 1 ? -1 : 1), 0.08, 0); ridge(W, P, curl(m * 1.95, 8.4, 0.24, m > 0 ? Math.PI : 0, m), 0.07, 0); for (const [a, z] of [[1.0, 9.85], [1.5, 9.95], [2.2, 9], [1.55, 8.25], [2.2, 10]]) stud(W, P, m * a, z, 0.1, 0.15, 0, 0.07); ridge(W, P, curl(m * 4.45, 9.1, 0.24, 0, 1, 5), 0.07, 0); ridge(W, P, curl(m * 6.62, 9.1, 0.24, 0, 1, 5), 0.07, 0) }
      } else { wall(W, P, -h, h, 8, 10.2, [-5.55, 5.55, 0].map((u) => ({ u, w: 0.8, sill: 8.3, top: 9.2, head: 'flat' as const, fill: DK })), false); for (const m of [-1, 1]) { pier(P, m < 0 ? -h - D : 6.95, m < 0 ? -6.95 : h + D, 7.9, 10.2); pier(P, m > 0 ? 2.4 : -4.15, m > 0 ? 4.15 : -2.4, 6.25, 10.2); B.quad(on(P, m * 5.55 - 1.3, 9.25, 0.07), on(P, m * 5.55 + 1.3, 9.25, 0.07), on(P, m * 5.55 + 1.3, 10.1, 0.07), on(P, m * 5.55 - 1.3, 10.1, 0.07)) } }
    } else {
      wall(fine ? B : W, P, -h, h, 0, 10.2, [], fine)
      for (const m of [-1, 1]) { pier(P, m < 0 ? -h - D : 5.9, m < 0 ? -5.9 : h + D, 0.9, 10.2); strip(P, m * 7.25, 1.25, 1.4, 7.2, D, 'big'); if (fine) { stud(W, P, m * 7.25, 9.1, 0.32, 0.55, D, 0.16); for (const q of [-1, 1]) stud(W, P, m * 7.25 + q * 0.45, 9.2, 0.3, 0.35, D, 0.1) } }
      if (!fine) { B.quad(on(P, -5.7, 1.3, 0.07), on(P, 5.7, 1.3, 0.07), on(P, 5.7, 7.6, 0.07), on(P, -5.7, 7.6, 0.07)) }
      const us = [-4.4, -1.47, 1.47, 4.4]
      for (const u of us) aedicule(P, u, 0.62, 2.1, 4.4, 0.6)
      if (fine) {
        // the waving moulding over the niches
        const wave: P2[] = []
        for (const u of us) wave.push([u - 1.38, 5.9], [u - 1.05, 5.72], [u - 0.75, 6.05], [u - 0.62, 6.5], [u, 6.95], [u + 0.62, 6.5], [u + 0.75, 6.05], [u + 1.05, 5.72], [u + 1.38, 5.9])
        ridge(W, P, wave, 0.2, 0, 0.2)
        for (const u of us) for (const m of [-1, 1]) { block(W, P, u + m * 0.83 - 0.12, u + m * 0.83 + 0.12, 2.6, 3.6, 0, 0.1); stud(W, P, u + m * 1.2, 4.7, 0.15, 0.4, 0) }
        block(W, P, -5.9, 5.9, 7.55, 7.95, 0, 0.35)
        for (let i = 0; i < 8; i++) { const u = -5.1 + (i * 10.2) / 7; block(W, P, u - 0.38, u + 0.38, 7.95, 9.9, 0, 0.22, false); if (i < 7) for (const z of [8.6, 9.3]) stud(W, P, u + 0.73, z, 0.18, 0.33, 0) }
      } else for (let i = 0; i < 7; i++) block(B, P, -4.72 + i * 1.457, -4.02 + i * 1.457, 8.1, 9.8, 0, 0.07)
    }
  }
  if (fine) { // string course over tier 1 and the passage itself
    for (const s of sides(T1)) if (!s.ns) for (const m of [-1, 1]) block(W, s.P, m < 0 ? -s.h - D - 0.12 : 4.6, m < 0 ? -4.6 : s.h + D + 0.12, 7.85, 8.1, 0, D + 0.14)
    const X = T1.x - 1.3
    for (const y of [-1.9, 1.9]) { const a: V3 = [-X, y, 0], b: V3 = [X, y, 0], c: V3 = [X, y, 5], d: V3 = [-X, y, 5]; y < 0 ? IN.quad(b, a, d, c) : IN.quad(a, b, c, d) }
    IN.quad([-X, -1.9, 5], [-X, 1.9, 5], [X, 1.9, 5], [X, -1.9, 5])
    for (const s of sides(T1)) if (!s.ns) { const P: Plane = { o: on(s.P, 0, 0, -1.3), u: [-s.P.u[0], -s.P.u[1], 0], n: [-s.P.n[0], -s.P.n[1], 0] }; wall(IN, P, -1.9, 1.9, 0, 5, [{ ...gate(s), frame: undefined }], true, 8) }
  }
  cornice(T1, r1, 10.2, 11.65, 0.75, T2, 0.75)

  // ===== tier 2: the great bells
  const p2 = (s: Side): P2[] => (s.ns ? [[-s.h, -5.95], [-3.9, -2.5], [2.5, 3.9], [5.95, s.h]] : [[-s.h, -6.85], [-4.6, -2.35], [2.35, 4.6], [6.85, s.h]]), r2 = broken(T2, D, p2)
  if (fine) mould(W, r2, [[0.32, 11.9], [0.32, 12.75], [0.1, 13.1], [0.1, 13.5], [0, 13.65]]); else mould(W, r2, [[0.3, 11.9], [0, 13.65]])
  const bell = (): Hole => ({ u: 0, w: 2.9, sill: 13.65, top: 21.75, depth: 0.7, frame: { w: 0.32, out: 0.16, part: W } })
  for (const s of sides(T2)) {
    const P = s.P, h = s.h
    if (fine) { wall(W, P, -h, h, 12.2, 13.65, [], true); wall(B, P, -h, h, 13.65, 23.3, [bell()], true, 8) } else wall(W, P, -h, h, 12.2, 23.3, [{ ...bell(), fill: DK }], false)
    for (const [a, b] of p2(s)) { const L = a <= -h + 0.01, R = b >= h - 0.01; pier(P, L ? a - D : a, R ? b + D : b, 13.6, 22.9) }
    for (const m of [-1, 1]) {
      strip(P, m * (s.ns ? 7.1 : 8), 0.95, 13.95, 22.5, D); if (!s.ns) strip(P, m * 3.45, 0.85, 13.95, 22.5, D)
      const c = s.ns ? 4.92 : 5.72, r = s.ns ? 0.75 : 0.98
      if (!fine) { B.quad(on(P, m * c - r, 13.8, 0.07), on(P, m * c + r, 13.8, 0.07), on(P, m * c + r, 22.8, 0.07), on(P, m * c - r, 22.8, 0.07)) }
      if (!s.ns) {
        aedicule(P, m * c, 0.58, 17.9, 21, 0.55)
        if (fine) { const F: Plane = { ...P, o: on(P, m * c, 0) }; plate(W, F, [[-0.8, 15.6], [0.8, 15.6], [0.8, 17.1], [-0.8, 17.1]], 0, 0.12); plate(B, F, [[-0.55, 15.85], [0.55, 15.85], [0.55, 16.85], [-0.55, 16.85]], 0.12, 0.19); cart(P, m * c, 14.75, 0.62); stud(W, P, m * c, 22.35, 0.4, 0.55, 0, 0.18); for (const q of [-1, 1]) for (let z = 18.2; z < 21.3; z += 0.55) stud(W, P, m * c + q * 0.86, z, 0.13, 0.24, 0, 0.08) }
      }
      if (fine) { // slender columns at the arch
        const k: P2 = [on(P, m * 2.05, 0, 0.18)[0], on(P, m * 2.05, 0, 0.18)[1]]
        lathe(W, k, [[0.26, 13.65], [0.26, 14.3], [0.13, 14.5], [0.2, 15.3], [0.14, 15.7], [0.13, 19.6], [0.22, 19.85], [0.26, 20.05], [0, 20.1]], 6, true)
        block(W, P, m * 2.0 - 0.3, m * 2.0 + 0.3, 20.1, 20.35, 0, 0.4)
      }
    }
    if (fine) { spandrel(P, 2.2, 21.5, 23.1); flowers(s, 23.75, 0.2, [[-h + 0.2, h - 0.2]], D + 0.14); rail(P, 1.45, 13.65, 14.85) }
  }
  function rail(P: Plane, r: number, z0: number, z1: number) { // an iron rail of closed bars in the opening
    const bar = (a: number, b: number, c: number, d: number, e = 0.03) => { block(FE, P, a, b, c, d, -0.45 - e, -0.45 + e); FE.quad(on(P, b, c, -0.45 - e), on(P, a, c, -0.45 - e), on(P, a, d, -0.45 - e), on(P, b, d, -0.45 - e)) }
    bar(-r, r, z1 - 0.07, z1, 0.05); bar(-r, r, z0 + 0.12, z0 + 0.18)
    for (let i = 0; i < 9; i++) { const u = -r + ((i + 0.5) * 2 * r) / 9; bar(u - 0.03, u + 0.03, z0 + 0.18, z1 - 0.07, 0.025) }
  }
  chamber(T2, 1.4, 13.65, 23, () => bell())
  if (fine) { // beams with the rows of bells across the chamber
    for (const x of [-2.4, 0, 2.4]) for (const z of [18.9, 17.6]) {
      box(FE, x - 0.12, x + 0.12, -7.5, 7.5, z, z + 0.25)
      for (let i = 0; i < 3; i++) lathe(FE, [x, -1 + i], [[0, z - 0.85], [0.36, z - 0.85], [0.24, z - 0.45], [0.17, z - 0.1], [0, z + 0.02]], 6, true)
    }
  }
  band(r2, [[0, 22.9], [0.14, 22.95], [0.14, 24.75], [0, 24.8]])
  if (fine) for (const s of sides(T2)) for (const [a, b] of gaps(s.h, p2(s))) { block(B, s.P, a + 0.2, b - 0.2, 24.15, 24.6, 0.14, 0.21); for (let u = a + 0.55; u < b - 0.4; u += 0.6) stud(W, s.P, u, 24.38, 0.2, 0.13, 0.21, 0.07) }
  cornice(T2, r2, 24.8, 26, 0.72, T3, 0.85)

  // ===== tier 3
  const p3 = (s: Side): P2[] => (!s.main ? [[-s.h + 0.12, s.h - 0.12]] : s.ns ? [[-3.7, -2.35], [2.35, 3.7]] : [[-4.55, -2.3], [2.3, 4.55]]), r3 = broken(T3, D * 0.8, p3), d3 = D * 0.8
  if (fine) mould(W, r3, [[0.25, 26.2], [0.25, 27.05], [0.08, 27.3], [0, 27.4]]); else mould(W, r3, [[0.25, 26.2], [0, 27.4]])
  for (const s of sides(T3)) {
    const P = s.P, h = s.h
    const hole: Hole[] = !s.main ? [] : [s.ns ? { u: 0, w: 1.35, sill: 29.8, top: 33, fill: DK, depth: 0.8, frame: { w: 0.4, out: 0.16, part: W } } : { u: 0, w: 2.1, sill: 29.9, top: 33, head: 'oval', fill: DK, depth: 0.8, frame: { w: 0.32, out: 0.18, part: W } }]
    if (fine) { wall(W, P, -h, h, 26.5, 27.4, [], true); wall(B, P, -h, h, 27.4, 34.7, hole, true, 8) } else { wall(W, P, -h, h, 26.5, 34.7, [], false); if (s.main) { B.quad(on(P, -2.2, 27.6, 0.07), on(P, 2.2, 27.6, 0.07), on(P, 2.2, 34.3, 0.07), on(P, -2.2, 34.3, 0.07)); wall(W, { ...P, o: on(P, 0, 0, 0.14) }, -0.0001, 0.0001, 28, 28.0001, hole, false) } }
    for (const [a, b] of p3(s)) pier(P, a, b, 27.35, 34.6, d3)
    if (!s.main) for (const m of [-1, 1]) strip(P, m * 0.66, 0.62, 27.9, 34.1, d3, 'beads')
    else for (const m of [-1, 1]) {
      strip(P, m * (s.ns ? 3.02 : 3.42), s.ns ? 0.72 : 0.95, 27.9, 34.1, d3, 'beads')
      if (!s.ns) {
        const c = m * 5.55
        if (!fine) B.quad(on(P, c - 0.8, 27.8, 0.07), on(P, c + 0.8, 27.8, 0.07), on(P, c + 0.8, 34.2, 0.07), on(P, c - 0.8, 34.2, 0.07))
        else { // a standing saint over a cartouche, under a canopy
          block(W, P, c - 0.42, c + 0.42, 30.3, 30.5, 0, 0.3); lathe(W, [on(P, c, 0, 0.12)[0], on(P, c, 0, 0.12)[1]], [[0.33, 30.5], [0.24, 31.2], [0.3, 31.75], [0.1, 32], [0.16, 32.2], [0, 32.42]], 6, true)
          cart(P, c, 29, 0.68); for (const q of [-1, 1] as const) { ridge(W, P, curl(c + q * 0.42, 33.3, 0.33, q > 0 ? Math.PI : 0, q === 1 ? -1 : 1), 0.09, 0); for (let z = 30.6; z < 32.7; z += 0.5) stud(W, P, c + q * 0.72, z, 0.11, 0.2, 0, 0.07) } stud(W, P, c, 33.75, 0.35, 0.3, 0, 0.15)
        }
      }
      if (fine) { // garlands, vases and scrolls round the window
        ridge(W, P, [[m * 0.35, 34.2], [m * 0.95, 33.95], [m * 1.5, 33.7], [m * 1.75, 33], [m * 1.8, 32.1], [m * 1.7, 31.4], [m * 1.85, 30.8]], 0.2, 0, 0.17)
        ridge(W, P, curl(m * 1.45, 28.6, 0.6, m > 0 ? 0 : Math.PI, m, 7), 0.13, 0); ridge(W, P, curl(m * 0.6, 28.55, 0.5, m > 0 ? Math.PI : 0, m === 1 ? -1 : 1, 6), 0.11, 0)
        ridge(W, P, [[m * 0.55, 29.2], [m * 1.2, 29.45], [m * 1.95, 29.35]], 0.12, 0, 0.13); stud(W, P, m * 1.75, 29.95, 0.24, 0.42, 0, 0.16); stud(W, P, m * 1.95, 33.9, 0.2, 0.3, 0)
      }
    }
    if (fine && s.main) { stud(W, P, 0, 34.05, 0.45, 0.4, 0, 0.18); stud(W, P, 0, 27.95, 0.35, 0.35, 0, 0.14) }
    if (fine) flowers(s, 35.35, 0.17, [[-h + 0.2, h - 0.2]], d3 + 0.12)
  }
  { band(r3, [[0, 34.6], [0.12, 34.65], [0.12, 34.95]]); band(r3, [[0.12, 34.95], [0.06, 35], [0.06, 35.65], [0.12, 35.7]], B); mould(W, r3, [[0.12, 35.7], [0, 35.72]]) }
  cornice(T3, r3, 35.7, 36.6, 0.62, T4, 0.7)

  // ===== tier 4
  const p4 = (s: Side): P2[] => (!s.main ? [] : [[-s.h, -s.h + 0.12], [s.ns ? -3.3 : -3.5, -1.8], [1.8, s.ns ? 3.3 : 3.5], [s.h - 0.12, s.h]].slice(1, 3) as P2[]), d4 = 0.2, r4 = broken(T4, d4, p4)
  if (fine) mould(W, r4, [[0.22, 36.8], [0.22, 37.6], [0.06, 37.85], [0, 37.95]]); else mould(W, r4, [[0.22, 36.8], [0, 37.95]])
  const top4 = (): Hole => ({ u: 0, w: 2.3, sill: 39.4, top: 44.2, depth: 0.6, frame: { w: 0.26, out: 0.14, part: W } })
  for (const s of sides(T4)) {
    const P = s.P, h = s.h
    if (fine) { wall(W, P, -h, h, 37.1, 37.95, [], true); wall(s.main ? B : W, P, -h, h, 37.95, 45.9, s.main ? [top4()] : [], true, 8) } else wall(W, P, -h, h, 37.1, 45.9, s.main ? [{ ...top4(), fill: DK }] : [], false)
    if (s.main) {
      for (const m of [-1, 1]) {
        { pier(P, m > 0 ? 1.8 : s.ns ? -3.3 : -3.5, m > 0 ? (s.ns ? 3.3 : 3.5) : -1.8, 37.9, 45.9, d4); block(W, P, m > 0 ? (s.ns ? 3.3 : 3.5) : -h, m > 0 ? h : s.ns ? -3.3 : -3.5, 37.9, 45.9, 0, 0.06, false) }
        strip(P, m * (s.ns ? 2.55 : 2.72), 0.9, 38.5, 45.4, d4); if (!s.ns) strip(P, m * 4.05, 0.46, 38.5, 45.4, 0.06, 'beads')
        if (fine) { const k: P2 = [on(P, m * 1.6, 0, 0.12)[0], on(P, m * 1.6, 0, 0.12)[1]]; lathe(W, k, [[0.17, 38.5], [0.17, 39.2], [0.1, 39.4], [0.1, 42.7], [0.19, 43], [0, 43.05]], 6, true) }
      }
      if (fine) { spandrel(P, 1.65, 44.35, 45.75); block(W, P, -1.35, 1.35, 38.45, 39.2, 0, 0.1); for (const u of [-0.9, -0.3, 0.3, 0.9]) stud(W, P, u, 38.83, 0.22, 0.24, 0.1, 0.07); rail(P, 1.15, 39.4, 40.5) }
    } else if (fine) { // framed panel with the cross between scrolls
      plate(B, P, [[-1.15, 39.6], [1.15, 39.6], [1.15, 45.5], [-1.15, 45.5]], 0, 0.07); plate(W, P, [[-0.92, 39.85], [0.92, 39.85], [0.92, 45.25], [-0.92, 45.25]], 0.07, 0.14); plate(B, P, [[-0.62, 40.1], [0.62, 40.1], [0.62, 45], [-0.62, 45]], 0.14, 0.21)
      block(W, P, -0.06, 0.06, 41.6, 43.5, 0.21, 0.29); block(W, P, -0.42, 0.42, 42.6, 42.72, 0.21, 0.28)
      for (const m of [-1, 1] as const) for (const z of [40.75, 44.3]) ridge(W, P, curl(m * 0.3, z, 0.25, m > 0 ? Math.PI : 0, m), 0.075, 0.21, 0.08)
      plate(B, P, [[-1.15, 38.25], [1.15, 38.25], [1.15, 39.25], [-1.15, 39.25]], 0, 0.07); for (const u of [-0.75, 0, 0.75]) stud(W, P, u, 38.75, 0.28, 0.3, 0.07, 0.08)
    } else B.quad(on(P, -1, 38.6, 0.07), on(P, 1, 38.6, 0.07), on(P, 1, 45.3, 0.07), on(P, -1, 45.3, 0.07))
    if (fine) flowers(s, 46.5, 0.2, [[-h + 0.15, h - 0.15]], d4 + 0.08 - (s.main ? 0 : d4))
  }
  chamber(T4, 1.2, 39.4, 45.8, (s) => (s.main ? top4() : null))
  { band(r4, [[0, 45.85], [0.12, 45.9], [0.12, 46.15]]); band(r4, [[0.12, 46.15], [0.08, 46.2], [0.08, 46.8], [0.12, 46.85], [0, 46.87]], B) }
  const e4 = cornice(T4, r4, 46.85, 47.7, 0.72, null, 0)

  // ===== the gilded dome: an octagon as uneven as the tier, turning regular at the neck
  const reg = (r: number): P2[] => Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 8 + (i * Math.PI) / 4; return [r * Math.cos(a) * 1.04, r * Math.sin(a) * 1.04] })
  const base = oct(T4), ringAt = (r: number, z: number): V3[] => { const k = Math.max(0, Math.min(1, (r - 1.9) / 3.4)), g = reg(r); return base.map(([x, y], i) => [((x * r) / 7) * k + g[i][0] * (1 - k), ((y * r) / 7) * k + g[i][1] * (1 - k), z]) }
  const pro: P2[] = fine ? [[6.6, 48.4], [6.82, 49.6], [7.05, 50.7], [7.28, 51.9], [7.36, 53.2], [7.15, 54.4], [6.5, 55.5], [5.55, 56.3], [4.7, 56.9], [3.85, 57.6], [3.1, 58.5], [2.5, 59.6], [2.08, 60.7], [1.85, 61.6]] : [[6.6, 48.4], [7.36, 53], [6.4, 55.6], [3.7, 57.7], [2.3, 60], [1.85, 61.6]]
  AU.cap(ringAt(...pro[pro.length - 1]), true)
  M.loft([at(e4, 47.7), at(e4, 47.8), ringAt(6.75, 48.5), ringAt(6.3, 48.52)])
  const L = pro.map(([r, z]) => ringAt(r, z)), n = L.length
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8, nr = L.map((_, k) => { const a = L[Math.max(0, k - 1)], b = L[Math.min(n - 1, k + 1)], mid = (q: V3[]): V3 => [(q[i][0] + q[j][0]) / 2, (q[i][1] + q[j][1]) / 2, q[i][2]], v = cross(sub(L[k][j], L[k][i]), sub(mid(b), mid(a))), l = len(v); return [v[0] / l, v[1] / l, v[2] / l] as V3 })
    for (let k = 0; k < n - 1; k++) { AU.tri(L[k][i], L[k][j], L[k + 1][j], undefined, undefined, undefined, [nr[k], nr[k], nr[k + 1]]); AU.tri(L[k][i], L[k + 1][j], L[k + 1][i], undefined, undefined, undefined, [nr[k], nr[k + 1], nr[k + 1]]) }
  }
  baroqueDome({ wall: W, trim: W, roof: M, gold: AU, window: GL, dark: IC }, {
    at: [0, 0], sides: 12, dome: [[1.7, 61.15], [2, 61.5], [1.75, 61.75]], domeMat: 'gold', lantern: { r: 1.63, z0: 61.75, z1: 66.1, eave: 2.18, n: 12 },
    cap: [[1.58, 66.2], [1.62, 66.8], [1.8, 67.7], [1.68, 68.4], [1.3, 68.95], [0.75, 69.6], [0.36, 70.7], [0.12, 72.3]], cross: { ball: 0.32, z: 72.55, top: 76, yaw: Math.PI / 2 },
  }, fine)

  raise([...new Set([W, B, AU, M, DK, IN, IC, FE, GL])], LIFT)
  const wash = (k: number) => (_p: V3, m: V3) => (m[2] < -0.5 ? k * 0.5 : k * (1 - 0.6 * Math.max(0, m[2])))
  const list: { part: Part; material: MaterialSpec }[] = [{ part: W, material: { ...WHITE, floodlight: wash(0.85) } }, { part: B, material: { ...BLUE, floodlight: wash(0.8) } }, { part: AU, material: { ...LEAF, floodlight: wash(0.8) } }, { part: M, material: { ...METAL, floodlight: wash(0.3) } }, { part: DK, material: DARK }]
  if (fine) list.push({ part: IN, material: { ...INSIDE, floodlight: wash(0.4) } }, { part: IC, material: { ...ICON, floodlight: wash(0.7) } }, { part: FE, material: IRON }, { part: GL, material: { ...DARK, name: 'glass', color: 0x4a5258 } })
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-saint-sophia-bell-tower', 'Bell Tower of Saint Sophia', tower(fine), fine)
