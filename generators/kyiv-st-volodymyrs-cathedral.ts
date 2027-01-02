/**
 * St Volodymyr's Cathedral, Kyiv (1862-82): neo-Byzantine, yellow rusticated walls with white stucco, six blue domes with
 * gold stars round one gilded dome. Coarse and detail model from one set of measures; planes, lathes, crosses and the
 * writer come from kyiv-saint-sophia-cathedral.ts.
 *
 * Frame: origin at the centroid of the OSM outline, 30.5087803 E 50.4449546 N, bearing 12.9. In the code +y runs to the
 * apses ("north"), the main portal looks to -y, +x is the east side. Heights in the code are over the real forecourt;
 * LIFT is added at the end.
 *
 * LIFT 3.5: the forecourt is nearly level in the photos, but the map's ground (Mapterhorn) climbs from the lowest point at
 * the main portal to 4.2 m at the east portal. The church stands on its own granite plinth, drawn down to y = 0, so that
 * the sill of the east door clears the drawn ground; at the south front about 3 m of extra plinth shows. The five steps
 * of the east portal would lie under the drawn ground there and are one landing.
 *
 * Published: 49 m to the tip of the main cross (Wikidata Q1417441); architects and years (Ukrainian Wikipedia).
 * Measured: plan from the OSM outline and its 150 parts (ODbL), checked against the straight-down photo. Levels up to the
 * gables from two rectified photos (front and west side) with cameras fitted to three photos; about 8 px left over, or
 * 0.3 m. Domes from the same cameras and the distant view from the east; between the gables and the published 49 m the
 * photo heights (45 to 47 m for the tip) were stretched, so levels up there are good to about 1 m.
 * OSM's heights (main dome 44 m, blue domes 35.5 m, without crosses) agree with that.
 * Estimated: depth of reveals and relief, the bells, the chamber behind them, the two side windows of the main apse (one
 * is photographed), the medallion frieze of the apses (seen at a slant only).
 * Not photographed straight on: the north (apse) side. It rests on the OSM plan, the slanting photo of February 2025 and
 * the small bird's-eye view from the east.
 * Simplified: the carved archivolts are rows of leaves, the joints round the arches are left out, the icon over the portals is a
 * plain dark panel. Left out: wall lanterns, basement vent, wires, electrical boxes, door notices.
 * State: photos of December 2024 and February 2025 show the building whole and without scaffolding. The domes are bright blue.
 *
 * Night: white stucco and yellow walls floodlit from the ledges, domes and windows dark (two night photos).
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - Володимирський собор, вид зі сторони входу.jpg, Роман Наумов, CC BY-SA 4.0 (2017, front: main source)
 *  - Володимирський собор, вид збоку.jpg, Роман Наумов, CC BY-SA 4.0 (2017, west side)
 *  - Володимирський собор, вид в перспективі.jpg, Роман Наумов, CC BY-SA 4.0 (2017, south-west corner)
 *  - Володимирський Собор з висоти.jpg, KyivMax, CC BY-SA 4.0 (2021, from the air, south-east)
 *  - Володимирський кафедральний собор восени вид зверху на дах собору.jpg, Wavemeart, CC BY-SA 4.0 (2021, straight down)
 *  - Володимирський собор м.Київ.jpg, Valchuk Taisiia, CC BY-SA 4.0 (2025, east side and apses)
 *  - Володимирський собор 21.12.2024.jpg, Maryokhrimenko, CC BY-SA 4.0 (2024, front, newest state)
 *  - Володимирський собор, вид з пташиного польту.jpg, Ivan Sedlovskyi, CC BY-SA 4.0 (2017, far view from the east)
 *  - Украина, Киев - Владимирский собор 07.jpg (domes and stars)
 *  - Володимирський собор з архітектурною підсвіткою, вид в перспективі.jpg, Роман Наумов, CC BY-SA 4.0 (night)
 *  - Володимирський собор вночі.jpg, Олексій Карпенко, CC BY-SA 4.0 (2016, night)
 */
import earcut from 'earcut'
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block, curve, domeCross, lathe, mould, ngon, on, plane, plate, raise, save, thin, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 3.5
const YELLOW = finish('plaster-yellow', 0xf0c04a), WHITE = finish('stucco-white', 0xf5f2ea), ROOF = finish('roof-sheet', 0xbdbfbd, 0.8)
const BLUE = finish('dome-blue', 0x3d72b8, 0.6), LEAF = finish('gold-leaf', 0xe3b04a, 0.26, 1), GRANITE = finish('plinth-granite', 0xaca69d)
const LEAD = finish('cap-lead', 0x6d6d68, 0.8), BRONZE = finish('door-bronze', 0x57504a, 0.6), IRON = finish('iron-dark', 0x3c3e40)
const GLASS = { name: 'glass', color: 0x48545d, roughness: 0.3 }

export type P2 = [number, number]
const X = 13.65, S = -21.74, N = 20.4 // the walls

/** z of a polyline at u. */
export const at = (l: P2[], u: number) => {
  for (let i = 0; i < l.length - 1; i++) if (u <= l[i + 1][0] + 1e-9) { const [a, b] = [l[i], l[i + 1]], t = b[0] - a[0] < 1e-9 ? 1 : (u - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, t)) }
  return l[l.length - 1][1]
}
export const arc = (c: number, z: number, r: number, n: number, a0 = Math.PI, a1 = 0): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [c + r * Math.cos(a), z + r * Math.sin(a)] as P2 })
/** A plane moved along itself and outward. */
export const shift = (P: Plane, u: number, d = 0): Plane => ({ ...P, o: on(P, u, 0, d) })

/** A quad and a triangle with a normal at every corner: round shapes, and fewer vertices. */
export const soft = (p: Part, q: V3[], n: V3[]) => { const m = n.map((v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] as V3 }); for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, [m[0], m[i], m[i + 1]]) }
/** A direction in a wall plane: along, up, out. */
export const dir = (P: Plane, u: number, z: number, d: number): V3 => [P.u[0] * u + P.n[0] * d, P.u[1] * u + P.n[1] * d, z]

export type Light = { u: number; w: number; sill: number; top: number; flat?: boolean; fill?: Part; depth?: number; rev?: Part; bars?: Part; fr?: [number, number] }
export const head = (h: Light, n: number): P2[] => (h.flat ? [[h.u - h.w / 2, h.top], [h.u + h.w / 2, h.top]] : arc(h.u, h.top - h.w / 2, h.w / 2, n))

/**
 * `fr` [width, height]: a splayed frame that rises from the wall to the edge of the opening; the reveal starts on top of it.
 * A wall sheet with a shaped top and real round-headed openings: wall, reveals, fill. `rim` closes the top and both ends
 * back to that depth, `foot` also the underside.
 */
export function sheet(p: Part, P: Plane, top: P2[], z0: number, lights: Light[], o: { rim?: number; foot?: boolean; seg?: number } = {}) {
  const hs = lights.map((h) => ({ h, hi: head(h, o.seg ?? 6) })), a = top[0][0], b = top[top.length - 1][0]
  // the face: its outline, with openings that stand on its foot cut into the lower edge and the others as holes
  const flat = (l: P2[], q: Part, d: number, holes: P2[][] = []) => {
    const all = [l, ...holes].flat(), at2: number[] = []; let k = l.length; for (const h of holes) { at2.push(k); k += h.length }
    const t = earcut(all.flat(), at2)
    for (let i = 0; i < t.length; i += 3) { const [A, B, C] = [all[t[i]], all[t[i + 1]], all[t[i + 2]]], w = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (Math.abs(w) < 1e-7) continue; const [b, c] = w > 0 ? [B, C] : [C, B]; q.tri(on(P, ...A, d), on(P, ...b, d), on(P, ...c, d)) }
  }
  const ring = ({ h, hi }: { h: Light; hi: P2[] }, z = -99): P2[] => [[h.u - h.w / 2, Math.max(z, h.sill)], ...hi, [h.u + h.w / 2, Math.max(z, h.sill)]], low = hs.filter(({ h }) => h.sill <= z0 + 1e-4).sort((x, y) => x.h.u - y.h.u)
  const edge = top.filter((q, i) => { const a = top[i - 1], b = top[i + 1]; return !a || !b || Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) > 1e-5 })
  flat([[a, z0], ...low.flatMap((x) => ring(x, z0)), [b, z0], ...[...edge].reverse()], p, 0, hs.filter(({ h }) => h.sill > z0 + 1e-4).map((x) => ring(x)))
  for (const x of hs) {
    const { h, hi } = x, D = h.depth ?? 0.3, r = h.rev ?? p, O = h.fr?.[1] ?? 0
    if (h.fill) flat(ring(x), h.fill, -D)
    if (D) { const sp = h.top - h.w / 2, nn = hi.map(([x, z]) => (h.flat ? dir(P, 0, -1, 0) : dir(P, h.u - x, sp - z, 0))); for (let i = 0; i < hi.length - 1; i++) soft(r, [on(P, ...hi[i], -D), on(P, ...hi[i + 1], -D), on(P, ...hi[i + 1], O), on(P, ...hi[i], O)], [nn[i], nn[i + 1], nn[i + 1], nn[i]]) }
  }
  for (const { h, hi } of hs) {
    if (h.depth === 0) continue // a plain hole
    const D = h.depth ?? 0.3, r = h.rev ?? p, l = h.u - h.w / 2, k = h.u + h.w / 2, s = hi[0][1], O = h.fr?.[1] ?? 0
    if (h.sill > z0 + 1e-4) r.quad(on(P, l, h.sill, O), on(P, k, h.sill, O), on(P, k, h.sill, -D), on(P, l, h.sill, -D))
    r.quad(on(P, l, h.sill, O), on(P, l, h.sill, -D), on(P, l, s, -D), on(P, l, s, O)); r.quad(on(P, k, h.sill, -D), on(P, k, h.sill, O), on(P, k, s, O), on(P, k, s, -D))
    if (h.fr) {
      const g = h.fr[0], a: P2[] = [[l, h.sill], ...hi, [k, h.sill]], b: P2[] = [[l - g, h.sill - g], ...hi.map(([x, z]) => [h.u + (x - h.u) * (1 + (2 * g) / h.w), s + (z - s) * (1 + (2 * g) / h.w)] as P2), [k + g, h.sill - g]]
      const nn = a.map(([x], i) => (i === 0 || i === a.length - 1 ? dir(P, Math.sign(x - h.u) * O, 0, g) : dir(P, ((x - h.u) * 2 * O) / h.w, ((a[i][1] - s) * 2 * O) / h.w, g)))
      for (let i = 0; i < a.length - 1; i++) soft(r, [on(P, ...b[i]), on(P, ...a[i], O), on(P, ...a[i + 1], O), on(P, ...b[i + 1])], [nn[i], nn[i], nn[i + 1], nn[i + 1]])
      const e = a.length - 1; r.quad(on(P, ...b[e]), on(P, ...a[e], O), on(P, ...a[0], O), on(P, ...b[0]))
    }
    if (h.bars && h.fill) { // glazing bars: ridges on the glass
      const e = 0.035, d0 = -D, d1 = -D + 0.07, B = h.bars, rows = h.top > 23 ? 0 : 1
      B.quad(on(P, h.u - e, h.sill, d0), on(P, h.u, h.sill, d1), on(P, h.u, h.top, d1), on(P, h.u - e, h.top, d0)); B.quad(on(P, h.u, h.sill, d1), on(P, h.u + e, h.sill, d0), on(P, h.u + e, h.top, d0), on(P, h.u, h.top, d1))
      for (let i = 1; i <= rows; i++) { const z = h.sill + ((s - 0.06 - h.sill) * i) / rows; B.quad(on(P, l, z - e, d0), on(P, k, z - e, d0), on(P, k, z, d1), on(P, l, z, d1)); B.quad(on(P, l, z, d1), on(P, k, z, d1), on(P, k, z + e, d0), on(P, l, z + e, d0)) }
    }
  }
  if (o.rim) {
    const R = -o.rim, za = top[0][1], zb = top[top.length - 1][1]
    for (let i = 0; i < top.length - 1; i++) p.quad(on(P, ...top[i]), on(P, ...top[i + 1]), on(P, ...top[i + 1], R), on(P, ...top[i], R))
    p.quad(on(P, a, z0, R), on(P, a, z0), on(P, a, za), on(P, a, za, R)); p.quad(on(P, b, z0), on(P, b, z0, R), on(P, b, zb, R), on(P, b, zb))
    if (o.foot) p.quad(on(P, a, z0, R), on(P, b, z0, R), on(P, b, z0), on(P, a, z0))
  }
}

/** A raised band between two lines with the same number of points (outer, inner), with closed edges and ends. */
export function band(p: Part, P: Plane, out: P2[], inn: P2[], d0: number, d1: number, fine = true) {
  const n = out.length - 1, q = (a: V3, b: V3, c: V3, d: V3) => p.quad(a, b, c, d)
  const nn = out.map((_, i) => { const a = out[Math.max(0, i - 1)], b = out[Math.min(n, i + 1)]; return dir(P, a[1] - b[1], b[0] - a[0], 0) })
  for (let i = 0; i < n; i++) {
    q(on(P, ...inn[i], d1), on(P, ...inn[i + 1], d1), on(P, ...out[i + 1], d1), on(P, ...out[i], d1))
    soft(p, [on(P, ...out[i], d1), on(P, ...out[i + 1], d1), on(P, ...out[i + 1], d0), on(P, ...out[i], d0)], [nn[i], nn[i + 1], nn[i + 1], nn[i]])
    soft(p, [on(P, ...inn[i], d0), on(P, ...inn[i + 1], d0), on(P, ...inn[i + 1], d1), on(P, ...inn[i], d1)], [nn[i], nn[i + 1], nn[i + 1], nn[i]].map((v) => [-v[0], -v[1], -v[2]] as V3))
  }
  if (!fine) return
  q(on(P, ...inn[0], d0), on(P, ...inn[0], d1), on(P, ...out[0], d1), on(P, ...out[0], d0)); q(on(P, ...inn[n], d1), on(P, ...inn[n], d0), on(P, ...out[n], d0), on(P, ...out[n], d1))
}
/** An arch ring on its jambs, down to `foot`. */
export const archRing = (p: Part, P: Plane, c: number, z: number, r0: number, r1: number, foot: number, d0: number, d1: number, n: number) => {
  const f = (r: number): P2[] => (foot < z - 0.01 ? [[c - r, foot], ...arc(c, z, r, n), [c + r, foot]] : arc(c, z, r, n))
  band(p, P, f(r1), f(r0), d0, d1)
}
/** Mouldings or courses along an open line of plan points, its outside on the right hand; corners mitred. */
export function girdle(p: Part, pts: P2[], steps: P2[]) {
  const e = pts.slice(1).map((b, i) => { const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
  const off = (i: number, o: number, z: number): V3 => { const m = e[Math.max(0, i - 1)], k = e[Math.min(e.length - 1, i)], d = 1 + m[0] * k[0] + m[1] * k[1]; return [pts[i][0] + ((m[0] + k[0]) * o) / d, pts[i][1] + ((m[1] + k[1]) * o) / d, z] }
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < steps.length - 1; k++) p.quad(off(i, ...steps[k]), off(i + 1, ...steps[k]), off(i + 1, ...steps[k + 1]), off(i, ...steps[k + 1]))
}
/** The profile of a rusticated wall: courses about 1.4 m high (half the real number), each leaning back under the foot of the next: a shadow line at two faces a course. */
export const courses = (z0: number, z1: number, fine: boolean, h = 1.45): P2[] => {
  if (!fine) return [[0, z0], [0, z1]]
  const n = Math.max(1, Math.round((z1 - z0) / h)), o: P2[] = [[0, z0]]
  for (let i = 1; i < n; i++) { const z = z0 + ((z1 - z0) * i) / n; o.push([-0.08, z - 0.03], [0, z + 0.03]) }
  return [...o, [0, z1]]
}
/** Part of a turned solid, for the apses: smooth round the axis. */
function turned(p: Part, c: P2, prof: P2[], a0: number, a1: number, n: number, smooth = false) {
  const nn = prof.slice(1).map((b, k) => { const a = prof[k], dr = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dr, dz) || 1; return [dz / l, -dr / l] })
  for (let i = 0; i < n; i++) {
    const A = a0 + ((a1 - a0) * i) / n, B = a0 + ((a1 - a0) * (i + 1)) / n, pt = (k: number, a: number): V3 => [c[0] + prof[k][0] * Math.cos(a), c[1] + prof[k][0] * Math.sin(a), prof[k][1]]
    for (let k = 0; k < prof.length - 1; k++) {
      const nr = (j: number, a: number): V3 => { const m = smooth && nn[j] ? (j === k ? nn[Math.max(0, k - 1)] : nn[Math.min(nn.length - 1, j)]) : nn[k], x = m[0] + nn[k][0], z = m[1] + nn[k][1], l = Math.hypot(x, z) || 1; return [(x / l) * Math.cos(a), (x / l) * Math.sin(a), z / l] }
      if (prof[k][0] > 1e-4) p.tri(pt(k, A), pt(k, B), pt(k + 1, B), undefined, undefined, undefined, [nr(k, A), nr(k, B), nr(k + 1, B)])
      if (prof[k + 1][0] > 1e-4) p.tri(pt(k, A), pt(k + 1, B), pt(k + 1, A), undefined, undefined, undefined, [nr(k, A), nr(k + 1, B), nr(k + 1, A)])
    }
  }
}
/** A small raised leaf or boss. */
export const stud = (p: Part, P: Plane, u: number, z: number, ru: number, rz: number, d: number, h: number, a = 0) => {
  const c = Math.cos(a), s = Math.sin(a), q = [[ru, 0], [0, rz], [-ru, 0], [0, -rz]].map(([x, y]) => on(P, u + x * c - y * s, z + x * s + y * c, d)), t = on(P, u, z, d + h)
  const nn = [[ru, 0], [0, rz], [-ru, 0], [0, -rz]].map(([x, y]) => dir(P, (x * c - y * s) * h, (x * s + y * c) * h, ru * ru))
  for (let i = 0; i < 4; i++) soft(p, [q[i], q[(i + 1) % 4], t], [nn[i], nn[(i + 1) % 4], P.n])
}

export function cathedral(fine: boolean) {
  const Y = new Part(), W = new Part(), R = new Part(), B = new Part(), AU = new Part(), GL = new Part()
  const GR = fine ? new Part() : R, LD = fine ? new Part() : R, BZ = fine ? new Part() : GL, FE = fine ? new Part() : GL
  const seg = fine ? 4 : 2, bars = fine ? FE : undefined

  const FRIEZE: P2[] = fine ? [[0, 11.3], [0.12, 11.34], [0.12, 12.4], [0.42, 12.66], [0.42, 12.98], [0, 13.12]] : [[0, 11.3], [0.14, 11.35], [0.4, 12.7], [0.4, 13], [0, 13.12]]
  const STRING: P2[] = fine ? [[0, 8.12], [0.1, 8.16], [0.1, 8.76], [0, 8.84]] : [[0, 8.12], [0.1, 8.14], [0.1, 8.8], [0, 8.84]]
  const PLINTH: P2[] = [[0.16, -LIFT], [0.16, 0.85], [0, 0.95]]
  const LEDGE: P2[] = [[0, 4.1], [0.2, 4.26], [0.2, 4.4], [0, 4.5]]
  /** The teeth of the white fringe under the frieze, along a straight stretch of wall. */
  const fringe = (P: Plane, a: number, b: number) => {
    if (!fine) return
    const n = Math.max(1, Math.round((b - a) / 1)), s = (b - a) / n
    for (let i = 0; i < n; i++) { const u = a + s * (i + 0.5), k = s * 0.44, A = on(P, u - k, 11.36), C = on(P, u + k, 11.36), T = on(P, u, 10.94), F = on(P, u, 11.36, 0.14); W.tri(A, T, F); W.tri(T, C, F) }
  }

  // ===== buttresses: steps of a pier, each with its ledge, the lower and the upper one under a small lead dome
  /** Plan line round a pier of width w standing o off the plane at u. */
  let bk = -0.3 // how far a pier runs back into the wall: further at the corners
  const round = (P: Plane, u: number, w: number, o: number, back = bk): P2[] => ([[u - w / 2, back], [u - w / 2, o], [u + w / 2, o], [u + w / 2, back]] as P2[]).map(([a, d]) => { const v = on(P, a, 0, d); return [v[0], v[1]] })
  const lid = (p: Part, P: Plane, u: number, w: number, o: number, z: number) => p.quad(on(P, u - w / 2, z, o), on(P, u + w / 2, z, o), on(P, u + w / 2, z, bk), on(P, u - w / 2, z, bk))
  const cap = (P: Plane, u: number, w: number, o: number, z: number) => { // ledge and lead dome
    if (!fine) { const q = round(P, u, w + 0.3, o + 0.15).map((v) => [v[0], v[1], z - 0.2] as V3), t = on(P, u, z + 0.6, o - w / 2); for (const i of [0, 1, 2, 3]) LD.tri(q[i], q[(i + 1) % 4], t); LD.cap(q, false); return }
    girdle(Y, round(P, u, w, o), [[0, z - 0.34], [0.18, z - 0.08]]); girdle(LD, round(P, u, w, o), [[0.18, z - 0.08], [0.18, z]]); lid(LD, P, u, w + 0.36, o + 0.18, z)
    const c = on(P, u, 0, o - w / 2 + 0.06), r = w * 0.55
    lathe(LD, [c[0], c[1]], [[r, z - 0.02], [r, z + 0.3], [r * 0.74, z + 0.8], [0, z + 1.12]], 6, true)
  }
  const pier = (P: Plane, u: number, oA: number, oB: number, oM = 0) => {
    const w = 1.76, A = round(P, u, w, oA), b = round(P, u, w, oB)
    if (!fine) { // the same steps, without their ledges
      girdle(GR, A, [[0.1, -LIFT], [0.1, 0.9], [-0.01, 0.96]]); girdle(Y, A, [[0, 0.95], [0, 6.6]]); cap(P, u, w, oA, 6.74)
      if (oM) { const m = round(P, u, w, oM); girdle(Y, m, [[0, 4.5], [0, 9.5]]); R.quad(on(P, u - w / 2, 9.5, oM), on(P, u + w / 2, 9.5, oM), on(P, u + w / 2, 10.3, oB), on(P, u - w / 2, 10.3, oB)); const e = w / 2; R.tri(on(P, u - e, 9.5, oB), on(P, u - e, 9.5, oM), on(P, u - e, 10.3, oB)); R.tri(on(P, u + e, 9.5, oM), on(P, u + e, 9.5, oB), on(P, u + e, 10.3, oB)) }
      girdle(Y, b, [[0, 6.3], [0, 11.3]]); girdle(W, b, [[-0.01, 11.28], [0.3, 12.95], [-0.01, 13.06]]); girdle(Y, b, [[0, 13], [0, 16.6]]); cap(P, u, w, oB, 16.74); return
    }
    girdle(GR, A, PLINTH); girdle(Y, A, courses(0.95, 4.1, fine)); girdle(Y, A, LEDGE.slice(0, 3)); girdle(LD, A, LEDGE.slice(2)); girdle(Y, A, courses(4.5, 6.4, fine)); cap(P, u, w, oA, 6.74)
    const F = shift(P, u, oA)
    { // the cross in its stepped frame
      const k = (s: number, t: number): P2[] => [[-s, -t], [-t, -t], [-t, -s], [t, -s], [t, -t], [s, -t], [s, t], [t, t], [t, s], [-t, s], [-t, t], [-s, t]].map(([a, c]) => [a, 5.42 + c] as P2)
      plate(W, F, k(0.56, 0.36), 0, 0.09); stud(Y, F, 0, 5.42, 0.36, 0.36, 0.09, 0.08)
    }
    if (oM) { // the middle step at the porches, under a lean-to
      const m = round(P, u, w, oM); girdle(Y, m, courses(4.5, 9.3, fine)); girdle(W, m, STRING); girdle(LD, m, [[0, 9.3], [0.16, 9.4], [0.16, 9.5]])
      const e = w / 2 + 0.16; R.quad(on(P, u - e, 9.5, oM + 0.16), on(P, u + e, 9.5, oM + 0.16), on(P, u + e, 10.3, oB), on(P, u - e, 10.3, oB))
      R.tri(on(P, u - e, 9.5, oB), on(P, u - e, 9.5, oM + 0.16), on(P, u - e, 10.3, oB)); R.tri(on(P, u + e, 9.5, oM + 0.16), on(P, u + e, 9.5, oB), on(P, u + e, 10.3, oB))
    }
    girdle(Y, b, courses(4.5, 11.3, fine)); if (!oM) girdle(W, b, STRING); girdle(W, b, FRIEZE); fringe(shift(P, u, oB), -w / 2, w / 2)
    const c = round(P, u, w - 0.2, oB - 0.12)
    girdle(Y, b, [[0, 13.1], [0, 14.2]]); girdle(LD, b, [[0, 14.2], [0.16, 14.3], [0.16, 14.4], [-0.12, 14.52]]); girdle(Y, c, courses(14.5, 16.4, fine)); cap(P, u, w - 0.2, oB - 0.12, 16.74)
  }

  // ===== the walls: bays with their windows, gables over them
  const small = (c: number) => arc(c, 15.9, 4.6, fine ? 8 : 3, Math.PI / 2 + 0.85, Math.PI / 2 - 0.85), big = (c: number) => arc(c, 18.2, 6.25, fine ? 16 : 6)
  type Bay = { c: number; big?: boolean; low?: boolean }
  /** The lower group: two lights under one double arch. */
  const lower = (c: number): Light[] => [-0.9, 0.9].map((k) => ({ u: c + k, w: 1.02, sill: 4.72, top: 9.3, fill: GL, depth: 0.3, rev: W, bars, fr: fine ? [0.16, 0.1] : undefined }))
  const twin = (c: number, r: number, z: number, n: number): P2[] => { const a = Math.acos(-0.9 / r), l = arc(c - 0.9, z, r, n, Math.PI, Math.PI - a); return [...l, ...l.slice(0, -1).reverse().map(([u, v]) => [2 * c - u, v] as P2)] }
  const column = (P: Plane, u: number, z0: number, z1: number, r: number, d: number) => { const q = on(P, u, 0, d); lathe(W, [q[0], q[1]], [[r * 1.3, z0], [r * 0.95, z1 - 0.5], [r * 1.7, z1], [0, z1 + 0.05]], 5, true) }
  const facade = (P: Plane, a: number, b: number, bays: Bay[], spans: P2[]) => {
    girdle(GR, [on(P, a, 0), on(P, b, 0)].map((v) => [v[0], v[1]] as P2), PLINTH)
    // the top line: the upper outline of all gables
    const arcs = bays.map((y) => (y.big ? big(y.c) : small(y.c))), us = [a, b, ...arcs.flatMap((l) => l.flatMap(([u]) => [u, u - 0.01, u + 0.01]))].filter((u) => u >= a && u <= b).sort((x, y) => x - y)
    const line = us.map((u) => [u, Math.max(18.8, ...arcs.map((l) => (u < l[0][0] || u > l[l.length - 1][0] ? 0 : at(l, u) + 0.06)))] as P2)
    const niches: Light[] = bays.map((y) => (y.big ? { u: y.c, w: 9, sill: 13.1, top: 22.5, depth: 0.42 } : { u: y.c, w: 4.5, sill: 13.1, top: 18.7, depth: 0.42 }))
    sheet(Y, P, line, 13, fine ? niches : [], { seg: 8 })
    // the stretches of lower wall: courses, and plain sheets round the windows
    for (const [v0, v1] of spans) {
      const u0 = v0 > a + 0.05 ? v0 - 0.12 : v0, u1 = v1 < b - 0.05 ? v1 + 0.12 : v1 // on behind the piers, whose courses lean back
      const g = (x: number, y: number, z0: number, z1: number) => { if (y - x > 0.02) girdle(Y, [on(P, x, 0), on(P, y, 0)].map((v) => [v[0], v[1]] as P2), courses(z0, z1, fine)) }
      const ln = [on(P, u0, 0), on(P, u1, 0)].map((v) => [v[0], v[1]] as P2), w = bays.find((y) => y.low && y.c > u0 && y.c < u1)
      if (fine) g(u0, u1, 0.95, 4.1); if (fine) { girdle(Y, ln, LEDGE.slice(0, 3)); girdle(LD, ln, LEDGE.slice(2)) }; girdle(W, ln, FRIEZE); fringe(P, v0, v1)
      if (!w) { g(u0, u1, fine ? 4.1 : 0.95, 11.3); girdle(W, ln, STRING); continue }
      const c = w.c, h = 1.95
      if (!fine) { g(u0, u1, fine ? 4.1 : 0.95, 11.3); sheet(W, shift(P, 0, 0.14), [[c - 2.1, 9.2], [c - 0.9, 10.4], [c, 9.9], [c + 0.9, 10.4], [c + 2.1, 9.2]], 4.5, []); for (const l of lower(c)) sheet(GL, shift(P, 0, 0.21), head(l, 3), l.sill, []); continue }
      g(u0, c - h, 4.1, 11.3); g(c + h, u1, 4.1, 11.3); for (const [x, y] of [[u0, c - h], [c + h, u1]]) girdle(W, [on(P, x, 0), on(P, y, 0)].map((v) => [v[0], v[1]] as P2), STRING)
      sheet(Y, P, [[c - h, 11.3], [c + h, 11.3]], 4.1, [{ u: c, w: 3.4, sill: 4.55, top: 9.35, flat: true, depth: 0 }])
      const tw = twin(c, 1.36, 9.2, 5)
      sheet(W, shift(P, 0, 0.16), [[c - 1.8, 9.2], ...tw.filter(([u]) => Math.abs(u - c) < 1.8), [c + 1.8, 9.2]], 4.5, lower(c).map((l) => ({ ...l, depth: 0.42 })), { rim: 0.16, seg })
      // the hood: a wider double arch on short shoulders
      for (const m of [-1, 1]) block(W, P, c + m * 2.04 - 0.22, c + m * 2.04 + 0.22, 8.5, 9.2, 0, 0.26)
      column(P, c, 4.5, 8.72, 0.17, 0.24); block(W, P, c - 0.34, c + 0.34, 8.7, 8.9, 0.1, 0.5)
      for (let i = 0; i < 4; i++) for (const m of [-1, 1]) { const t = (Math.PI * (i + 0.7)) / 5; stud(W, P, c + m * (0.9 + 1.06 * Math.cos(t)), 9.2 + 1.06 * Math.sin(t), 0.2, 0.3, 0.16, 0.13, t) }
    }
    for (const y of bays) {
      const c = y.c, K = shift(P, 0, fine ? -0.42 : 0.02)
      if (y.big) {
        const L: Light[] = [{ u: c, w: 1.42, sill: 14.2, top: 19.85 }, ...[-2.15, 2.15].map((k) => ({ u: c + k, w: 1.05, sill: 14.2, top: 18.65 }))].map((l) => ({ ...l, fill: GL, depth: 0.26, rev: W, bars }))
        const top = [[c - 3.5, 18], ...arc(c, 18, 3.5, fine ? 10 : 4).slice(1, -1), [c + 3.5, 18]] as P2[]
        if (fine) { sheet(Y, K, arc(c, 18, 4.56, 10), 13.1, [{ u: c, w: 5.6, sill: 14, top: 19.9, flat: true, depth: 0 }]); sheet(W, shift(K, 0, 0.14), top, 13.1, L.map((l) => ({ ...l, depth: 0.38, fr: [0.24, 0.13] as [number, number] })), { rim: 0.14, seg: 5 }) }
        else { sheet(W, shift(P, 0, 0.1), top, 13.1, [], { rim: 0.1 }); for (const l of L) sheet(GL, shift(P, 0, 0.17), head(l, 4), l.sill, []) }
        if (fine) {
          for (const m of [-1, 1]) { column(K, c + m * 1.17, 14.05, 18.05, 0.2, 0.26); block(W, K, c + m * 1.17 - 0.38, c + m * 1.17 + 0.38, 13.1, 14.05, 0.1, 0.5); column(K, c + m * 3.05, 14.05, 18.05, 0.13, 0.2) }
          // yellow fields of the lunette, the small medallion, the chequered arch of white blocks
          for (const [x, z] of [[0.45, 1.3], [1.84, 2.69]] as P2[]) band(Y, K, arc(c, 18, 3.22, 3, Math.PI - x, Math.PI - z), arc(c, 18, 3.0, 3, Math.PI - x, Math.PI - z), 0.14, 0.2)
          stud(Y, K, c, 20.72, 0.3, 0.3, 0.14, 0.1)
          for (let i = 0; i < 11; i++) { const t = (Math.PI * (i + 0.5)) / 11, e = 0.08; band(W, K, arc(c, 18, 4.25, 1, t + e, t - e), arc(c, 18, 3.88, 1, t + e, t - e), 0, 0.1) }
          for (const m of [-1, 1]) for (let i = 0; i < 3; i++) block(W, K, c + m * 4.06 - 0.19, c + m * 4.06 + 0.19, 13.7 + i * 1.4, 13.7 + i * 1.4 + 0.65, 0, 0.1)
        }
        // the carved archivolt, and the corbels it ends on
        const e = fine ? 14 : 6, o = arc(c, 18.15, 6.2, e), i = arc(c, 18.15, 5.05, e)
        band(W, P, fine ? [[c - 5.95, 17.35], ...o, [c + 5.95, 17.35]] : o, fine ? [[c - 5.45, 17.35], ...i, [c + 5.45, 17.35]] : i, 0, 0.42)
        if (fine) for (let k = 0; k < 17; k++) { const t = (Math.PI * (k + 0.5)) / 17; stud(W, P, c + 5.6 * Math.cos(t), 18.15 + 5.6 * Math.sin(t), 0.34, 0.4, 0.42, 0.16, t) }
      } else {
        const L: Light[] = [-0.88, 0.88].map((k) => ({ u: c + k, w: 0.95, sill: 13.95, top: 16.65, fill: GL, depth: 0.26, rev: W, bars })), top = arc(c, 16.2, 1.82, fine ? 8 : 4)
        if (fine) { sheet(Y, K, arc(c, 16.45, 2.3, 8), 13.1, [{ u: c, w: 3.1, sill: 13.8, top: 16.8, flat: true, depth: 0 }]); sheet(W, shift(K, 0, 0.14), top, 13.1, L.map((l) => ({ ...l, depth: 0.38, fr: [0.2, 0.12] as [number, number] })), { rim: 0.14, seg }) }
        else { sheet(W, shift(P, 0, 0.1), top, 13.1, [], { rim: 0.1 }); for (const l of L) sheet(GL, shift(P, 0, 0.17), head(l, 3), l.sill, []) }
        if (fine) {
          column(K, c, 13.85, 16.15, 0.15, 0.24); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, e = a + Math.PI / 4, f = (t: number, k: number, d: number) => on(K, c + k * Math.cos(t), 17.35 + k * Math.sin(t), d); W.tri(f(a, 0.46, 0.14), f(e, 0.46, 0.14), f(e, 0.36, 0.26)); W.tri(f(a, 0.46, 0.14), f(e, 0.36, 0.26), f(a, 0.36, 0.26)); W.tri(f(a, 0.36, 0.26), f(e, 0.36, 0.26), on(K, c, 17.35, 0.15)) }
        }
        const k = fine ? 8 : 3, us = Array.from({ length: k + 1 }, (_, i) => -3.42 + (6.84 * i) / k), ou = us.map((u) => [c + u, 15.9 + Math.sqrt(4.5 * 4.5 - u * u)] as P2), inn = us.map((u) => [c + u, 15.45 + Math.sqrt(3.81 * 3.81 - u * u)] as P2)
        band(W, P, ou, inn, 0, 0.34)
        if (fine) for (let i = 0; i < 8; i++) { const u = -2.9 + (5.8 * i) / 7, zo = 15.9 + Math.sqrt(20.25 - u * u), zi = 15.45 + Math.sqrt(14.52 - u * u); stud(W, P, c + u, zi + (zo - zi) * 0.36, 0.2, (zo - zi) * 0.3, 0.34, 0.11, -u / 5); stud(W, P, c + u + 0.2, zi + (zo - zi) * 0.78, 0.13, 0.17, 0.34, 0.09) }
      }
    }
  }
  /** A barrel roof over a gable: smooth sheet, its edge and the underside of its overhang. */
  const barrel = (P: Plane, pts: P2[], c: P2, d1: number, d0: number) => {
    const nr = (q: P2): V3 => { const a = q[0] - c[0], b = q[1] - c[1], l = Math.hypot(a, b); return [(P.u[0] * a) / l, (P.u[1] * a) / l, b / l] }
    if (c[1] < 17) for (const m of [0, pts.length - 1]) { // the low ends of a small roof, down into the deck
      const a = pts[m], l = Math.hypot(a[0] - c[0], a[1] - c[1]), A: P2 = [a[0] + ((a[0] - c[0]) / l) * 0.16, a[1] + ((a[1] - c[1]) / l) * 0.16], q = [on(P, A[0], 18.6, d0), on(P, A[0], 18.6, d1), on(P, ...A, d1), on(P, ...A, d0)] as [V3, V3, V3, V3]
      m ? R.quad(q[1], q[0], q[3], q[2]) : R.quad(...q)
      const i0 = on(P, a[0], 18.6, d1), i1 = on(P, ...a, d1), j0 = on(P, a[0], 18.6, -0.2), j1 = on(P, ...a, -0.2) // and their front and inner edge
      if (m) { R.quad(i0, q[1], q[2], i1); R.quad(j0, i0, i1, j1) } else { R.quad(q[1], i0, i1, q[2]); R.quad(i0, j0, j1, i1) }
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]], up = (q: P2): P2 => { const v = [q[0] - c[0], q[1] - c[1]], l = Math.hypot(v[0], v[1]); return [q[0] + (v[0] / l) * 0.16, q[1] + (v[1] / l) * 0.16] }, A = up(a), C = up(b)
      R.tri(on(P, ...A, d1), on(P, ...C, d1), on(P, ...C, d0), undefined, undefined, undefined, [nr(a), nr(b), nr(b)]); R.tri(on(P, ...A, d1), on(P, ...C, d0), on(P, ...A, d0), undefined, undefined, undefined, [nr(a), nr(b), nr(a)])
      R.quad(on(P, ...a, d1), on(P, ...b, d1), on(P, ...C, d1), on(P, ...A, d1)); R.quad(on(P, ...a, 0), on(P, ...b, 0), on(P, ...b, d1), on(P, ...a, d1))
      if (d0 < -30) { R.quad(on(P, ...b, d0), on(P, ...a, d0), on(P, ...A, d0), on(P, ...C, d0)); R.quad(on(P, ...a, d0), on(P, ...b, d0), on(P, ...b, d0 + 0.5), on(P, ...a, d0 + 0.5)) }
    }
  }
  const south = { ...plane([-X, S, 0], [X, S, 0]), o: [0, S, 0] as V3 }, east = { ...plane([X, S, 0], [X, N, 0]), o: [X, 0, 0] as V3 }, west = { ...plane([-X, N, 0], [-X, S, 0]), o: [-X, 0, 0] as V3 }, north = { ...plane([X, N, 0], [-X, N, 0]), o: [0, N, 0] as V3 }
  const side: Bay[] = [{ c: -17.4, low: true }, { c: -10.75, low: true }, { c: -3.65, low: true }, { c: 5.9, big: true }, { c: 15.75, low: true }]
  const spans: P2[] = [[S, -15.38], [-13.62, -8.08], [-6.32, -0.63], [1.13, 10.67], [12.43, N]], flip = (l: P2[]) => l.map(([a, b]) => [-b, -a] as P2).reverse()
  facade(south, -X, X, [{ c: -9.55, low: true }, { c: 0, big: true }, { c: 9.55, low: true }], [[-X, -6.53], [-4.77, 4.77], [6.53, X]])
  facade(east, S, N, side, spans)
  facade(west, -N, -S, side.map((b) => ({ ...b, c: -b.c })).reverse(), flip(spans))
  { // the apse end: plain wall behind the apses, with the gable of the nave
    const T: P2[] = [[-X, 18.8], [-6.25, 18.8], ...big(0).filter((q) => q[1] > 18.8).map(([u, z]) => [u, z + 0.06] as P2), [6.25, 18.8], [X, 18.8]]
    sheet(Y, north, T, 13, []); for (const m of [-1, 1]) { const l = [on(north, m > 0 ? 12.3 : -X, 0), on(north, m > 0 ? X : -12.3, 0)].map((v) => [v[0], v[1]] as P2); girdle(GR, l, PLINTH); girdle(Y, l, courses(0.95, 11.3, fine)); girdle(W, l, FRIEZE) }
  }
  barrel(south, big(0), [0, 18.2], 0.55, S - N - 0.35); for (const c of [-9.55, 9.55]) barrel(south, small(c), [c, 15.9], 0.5, -7.5)
  for (const P of [east, west]) for (const b of side) { const c = P === east ? b.c : -b.c; b.big ? barrel(P, big(c), [c, 18.2], 0.55, -X) : barrel(P, small(c), [c, 15.9], 0.5, -8) }
  // the flat deck between the barrels, kept clear of the three great niches
  const deck = (x0: number, x1: number, y0: number, y1: number) => R.quad([x0, y0, 18.78], [x1, y0, 18.78], [x1, y1, 18.78], [x0, y1, 18.78])
  deck(-X + 1, X - 1, S + 1, N); for (const m of [-1, 1]) { const q = (a: number, b: number, y0: number, y1: number) => deck(Math.min(m * a, m * b), Math.max(m * a, m * b), y0, y1); q(4.8, X, S, S + 1); q(X - 1, X, S + 1, 1.1); q(X - 1, X, 10.7, N) }
  if (fine) for (const x of [-1, 1]) for (const y of [S, N]) { const a = x < 0 ? -X - 0.57 : X - 0.99, t = y < 0 ? S - 0.57 : N - 0.99, r = (z: number): V3[] => [[a, t, z], [a + 1.56, t, z], [a + 1.56, t + 1.56, z], [a, t + 1.56, z]]; W.loft([r(18.45), r(18.72)]); W.cap(r(18.45), false); R.loft([r(18.72), r(18.94)]); R.cap(r(18.94), true) }

  for (const u of [-14.5, -7.2]) { pier(east, u, 3.2, 2); pier(west, -u, 3.2, 2) }
  for (const [x, y] of [[-1, S], [1, S], [1, N], [-1, N]] as P2[]) { const s = Math.SQRT1_2, n: V3 = [x * s, y < 0 ? -s : s, 0]; bk = -1.2; pier({ o: [x * X, y, 0], n, u: [-n[1], n[0], 0] }, 0, 3.15, 1.9); bk = -0.3 }
  if (fine) for (const [P, u] of [[south, -6.25], [south, 6.25], [south, -13.2], [south, 13.2], ...[-20.9, -14, -7.05, -0.3, 12.2].flatMap((u) => [[east, u], [west, -u]])] as [Plane, number][]) { // rainwater pipes: hopper, pipe, shoe
    const q = on(P, u, 0, 0.56); lathe(R, [q[0], q[1]], [[0.1, 1.0], [0.1, 18], [0.24, 18.6], [0, 18.65]], 4, true)
  }

  // ===== the three porches
  const porch = (P: Plane, main: boolean, landing = false) => {
    for (const m of [-1, 1]) pier(P, m * 5.65, 5.85, 2, 3.95)
    const F = shift(P, 0, 7), H = 4.75, n = fine ? 7 : 2, pl = (l: P2[]): P2[] => l.map(([u, d]) => { const v = on(P, u, 0, d); return [v[0], v[1]] })
    const top: P2[] = [[-H, 6.45], [-2.95, 7.85], [2.95, 7.85], [H, 6.45]], door: Light = { u: 0, w: 2.9, sill: 0.85, top: 5.75, depth: 0.75, fill: BZ }
    girdle(GR, pl([[-H, -0.2], [-H, 7], [H, 7], [H, -0.2]]), PLINTH)
    sheet(Y, F, top, fine ? 4.1 : 0.85, [door], { seg: n }); if (fine) for (const l of [[[-H, -0.2], [-H, 7], [-1.5, 7]], [[1.5, 7], [H, 7], [H, -0.2]]] as P2[][]) girdle(Y, pl(l), courses(0.85, 4.1, fine))
    if (!fine) { // one shell: front, flanks, roof, body and dome
      const q = (u: number, z: number, d: number) => on(P, u, z, d), e = 6.95
      for (const m of [-1, 1]) girdle(Y, pl(m < 0 ? [[-H, -0.2], [-H, 7]] : [[H, 7], [H, -0.2]]), [[0, 0.95], [0, 6.45]])
      R.quad(q(-H, 6.45, e), q(-2.95, 7.85, e), q(-2.95, 7.85, 0), q(-H, 6.45, 0)); R.quad(q(-2.95, 7.85, e), q(2.95, 7.85, e), q(2.95, 7.85, 0), q(-2.95, 7.85, 0)); R.quad(q(2.95, 7.85, e), q(H, 6.45, e), q(H, 6.45, 0), q(2.95, 7.85, 0))
      const bd = pl([[-3.75, -0.2], [-3.75, 4.9], [-1.65, 6.9], [1.65, 6.9], [3.75, 4.9], [3.75, -0.2]]); girdle(W, bd, [[0, 7.7], [0.25, 9.85], [-0.3, 9.95]]); const c = on(P, 0, 0, 2.95); lathe(R, [c[0], c[1]], [[4.2, 9.85], [2.7, 11.6], [0, 12.35]], 8, true)
      plate(W, F, [[-1.15, 7.1], [1.15, 7.1], [1.15, 9.5], [0, 10.5], [-1.15, 9.5]], -0.3, 0.3); GL.quad(on(F, -0.35, 7.6, 0.37), on(F, 0.35, 7.6, 0.37), on(F, 0.35, 9.1, 0.37), on(F, -0.35, 9.1, 0.37))
      archRing(W, F, 0, 4.3, 1.45, 1.85, 0.85, 0, 0.12, 3)
      girdle(GR, pl([[-3.1, 6.9], [-3.1, 9], [3.1, 9], [3.1, 6.9]]), [[0, -LIFT], [0, landing ? 0.85 : 0.45]]); { const z = landing ? 0.85 : 0.45; GR.quad(q(-3.1, z, 9), q(3.1, z, 9), q(3.1, z, 7), q(-3.1, z, 7)); GR.quad(q(-1.5, 0.9, 7.1), q(1.5, 0.9, 7.1), q(1.5, 0.9, 6.2), q(-1.5, 0.9, 6.2)) }; return
    }
    for (const m of [-1, 1]) { // the flanks and the sloping shoulders with their coping and hat
      const e = m * H, a: P2 = [m * 2.95, 7.85]; girdle(Y, pl(m < 0 ? [[e, -0.2], [e, 7]] : [[e, 7], [e, -0.2]]), courses(4.1, 6.45, fine))
      const q = (u: number, z: number, d: number) => on(P, u, z, d), L: [V3, V3, V3, V3] = [q(e + m * 0.12, 6.4, 7), q(a[0], 7.94, 7), q(a[0], 7.94, 0), q(e + m * 0.12, 6.4, 0)]
      R.quad(...(m < 0 ? L : ([L[1], L[0], L[3], L[2]] as [V3, V3, V3, V3]))); R.quad(...((m < 0 ? [q(a[0], 7.94, 7), q(0, 7.94, 7), q(0, 7.94, 0), q(a[0], 7.94, 0)] : [q(0, 7.94, 7), q(a[0], 7.94, 7), q(a[0], 7.94, 0), q(0, 7.94, 0)]) as [V3, V3, V3, V3]))
      band(W, F, m < 0 ? [[-H - 0.12, 6.4], [-2.95, 7.94], [-1.62, 7.94]] : [[1.62, 7.94], [2.95, 7.94], [H + 0.12, 6.4]], m < 0 ? [[-H - 0.12, 6.1], [-2.83, 7.64], [-1.62, 7.64]] : [[1.62, 7.64], [2.83, 7.64], [H + 0.12, 6.1]], 0, 0.16)
      const hat = (o: number, z: number): V3[] => (m < 0 ? [[-3.25 - o, 7.22], [-1.85 + o, 7.22], [-1.85 + o, 5.6 - o], [-3.25 - o, 5.6 - o]] : [[1.85 - o, 7.22], [3.25 + o, 7.22], [3.25 + o, 5.6 - o], [1.85 - o, 5.6 - o]]).map(([u, d]) => on(P, u, z, d))
      R.loft([hat(0, 7.9), hat(0, 8.02)]); R.cap(hat(0, 7.9), false); const ap = on(P, m * 2.55, 8.5, 6.5); hat(0, 8.02).forEach((v, i, l) => R.tri(v, l[(i + 1) % 4], ap))
    }
    // the body behind, its cornice and low dome
    const body = pl([[-3.75, -0.2], [-3.75, 4.9], [-1.65, 7.0], [1.65, 7.0], [3.75, 4.9], [3.75, -0.2]])
    girdle(Y, body, courses(7.85, 9.2, fine)); girdle(W, body, [[0, 9.05], [0.1, 9.1], [0.1, 9.5], [0.34, 9.72], [0.34, 9.9]]); girdle(R, body, [[0.34, 9.9], [0.34, 9.98], [-0.35, 10.15]])
    { const r = pl([[-3.4, -0.2], [-3.4, 4.75], [-1.5, 6.65], [1.5, 6.65], [3.4, 4.75], [3.4, -0.2]]).map((v) => [v[0], v[1], 10.14] as V3); R.cap(r, true); const c = on(P, 0, 0, 2.95); lathe(R, [c[0], c[1]], [[3.55, 10.05], [3.2, 11], [2, 11.95], [0, 12.35]], 12, true) }
    // the white gablet with the icon
    const G: P2[] = [[-0.62, 7.05], [0.62, 7.05], [0.62, 7.75], [0.9, 7.75], [0.9, 8.25], [1.18, 8.25], [1.18, 9.55], [0, 10.55], [-1.18, 9.55], [-1.18, 8.25], [-0.9, 8.25], [-0.9, 7.75], [-0.62, 7.75]]
    plate(W, F, G, -0.3, 0.3); { const r = (d: number): V3[] => [on(F, -1.42, 9.42, d), on(F, 0, 10.62, d), on(F, 1.42, 9.42, d)]; const a = r(0.42), b = r(-2.2), u = (v: V3): V3 => [v[0], v[1], v[2] + 0.16]; for (const i of [0, 1]) { R.quad(u(a[i]), u(a[i + 1]), u(b[i + 1]), u(b[i])); R.quad(a[i], a[i + 1], u(a[i + 1]), u(a[i])); R.quad(a[i + 1], a[i], b[i], b[i + 1]) } for (const [i, k] of [[0, 1], [2, 0]]) { const q: [V3, V3, V3, V3] = [b[i], a[i], u(a[i]), u(b[i])]; k ? R.quad(...q) : R.quad(q[1], q[0], q[3], q[2]) } }
    { const ic: Light = { u: 0, w: 0.62, sill: 7.5, top: 9.15 }; sheet(BZ, shift(F, 0, 0.37), head(ic, 4), ic.sill, [], { rim: 0.07, foot: true }) }
    // the doorway: plain jambs at the ends of the courses
    for (const u of [-1.455, 1.455]) block(Y, F, Math.min(u, u * 1.11), Math.max(u, u * 1.11), 0.85, 4.1, -0.15, 0.05)
    for (const l of [[[-H, 5.8], [-H, 7], [-1.46, 7], [-1.46, 6.9]], [[1.46, 6.9], [1.46, 7], [H, 7], [H, 5.8]]] as P2[][]) { girdle(Y, pl(l), [[0, 4.1], [0.2, 4.26], [0.2, 4.4]]); girdle(LD, pl(l), LEDGE.slice(2)) }
    {
      archRing(W, F, 0, 4.3, 1.45, 1.66, 4.3, 0, 0.14, 7)
      if (main) { archRing(BZ, F, 0, 4.3, 1.72, 2.2, 4.3, 0, 0.1, 9); for (let i = 0; i < 13; i++) { const t = (Math.PI * (i + 0.5)) / 13; stud(AU, F, 1.96 * Math.cos(t), 4.3 + 1.96 * Math.sin(t), 0.09, 0.17, 0.1, 0.07, t) } }
      else for (let i = 0; i < 11; i++) if (i % 2 === 0) { const t = (Math.PI * (i + 0.5)) / 11, e = 0.1; band(W, F, arc(0, 4.3, 2.15, 1, t + e, t - e), arc(0, 4.3, 1.68, 1, t + e, t - e), 0, 0.1) }
      for (const m of [-1, 1]) { const u = m * 1.78, q = on(F, u, 0, 0.1); lathe(W, [q[0], q[1]], [[0.24, 1.75], [0.16, 2.05], [0.16, 3.5], [0.28, 4.0], [0, 4.05]], 6, true); block(GR, F, u - 0.24, u + 0.24, 0.95, 1.75, 0, 0.3) }
      const E = shift(F, 0, -0.75), door2 = main ? 0.02 : 0 // leaves with their panels, tympanum with the cross
      block(BZ, E, -1.5, 1.5, 4.05, 4.25, 0, 0.14); block(BZ, E, -0.06, 0.06, 0.9, 4.05, 0, 0.12)
      for (const m of [-1, 1]) for (const k of [0.4, 1.06]) for (let i = 0; i < 3; i++) { const z = 1.02 + i * 1.0, u = m * k; plate(BZ, E, [[u - 0.26, z], [u + 0.26, z], [u + 0.26, z + 0.88], [u - 0.26, z + 0.88]], 0, 0.07 + door2); stud(AU, E, u, z + 0.44, 0.08, 0.08, 0.07 + door2, 0.05) }
      if (main) { plate(AU, E, [[-0.07, 4.35], [0.07, 4.35], [0.07, 4.85], [0.5, 4.85], [0.5, 4.99], [0.07, 4.99], [0.07, 5.5], [-0.07, 5.5], [-0.07, 4.99], [-0.5, 4.99], [-0.5, 4.85], [-0.07, 4.85]], 0, 0.1) }
      else for (let i = 1; i < 6; i++) { const t = (Math.PI * i) / 6; stud(AU, E, 0.95 * Math.cos(t), 4.35 + 0.95 * Math.sin(t), 0.16, 0.28, 0, 0.08, t) }
    }
    // five steps up to the door, on a granite block down to the drawn ground
    const ns = landing ? 1 : 5; for (let i = 0; i < ns; i++) { const z = 0.85 - (0.85 * (i + 0)) / ns, d = landing ? 9.5 : 7.5 + i / 2, w = 3.05; girdle(GR, pl([[-w - i * 0.07, 6.9], [-w - i * 0.07, d], [w + i * 0.07, d], [w + i * 0.07, 6.9]]), [[0, i === ns - 1 ? -LIFT : z - 0.85 / ns], [0, z]]); const o = i * 0.07; GR.quad(on(P, -w - o, z, d), on(P, w + o, z, d), on(P, w + o, z, 6.25), on(P, -w - o, z, 6.25)) }
    if (main) for (const m of [-1, 1]) { // the small side doors in the outer piers, with their own steps
      const Q = m < 0 ? plane(on(P, -6.53, 0, 0), on(P, -6.53, 0, 6)) : plane(on(P, 6.53, 0, 6), on(P, 6.53, 0, 0)), u = m < 0 ? 2.4 : 3.6
      { archRing(Y, Q, u, 3.05, 0.5, 0.7, 0.9, 0, 0.12, 2) ; block(BZ, Q, u - 0.5, u + 0.5, 0.85, 3.05, 0, 0.08); for (const z of [1.1, 2.05]) for (const k of [-0.24, 0.24]) plate(BZ, Q, [[u + k - 0.18, z], [u + k + 0.18, z], [u + k + 0.18, z + 0.8], [u + k - 0.18, z + 0.8]], 0.08, 0.13); for (let i = 0; i < 4; i++) { const z = 0.85 - i * 0.21, o = 0.75 + i * 0.3, ring = ([[u - o, 0], [u - o, o], [u + o, o], [u + o, 0]] as P2[]).map(([a, d]) => { const v = on(Q, a, 0, d); return [v[0], v[1]] as P2 }); girdle(GR, ring, [[0, i === 3 ? -LIFT : z - 0.21], [0, z]]); GR.cap(ring.map((v) => [v[0], v[1], z] as V3), true) } }
    }
  }
  porch(south, true); porch(shift(east, 5.93), false, true); porch(shift(west, -5.93), false)

  // ===== the apses
  const apse = (c: P2, r: number, main: boolean) => {
    const n = fine ? (main ? 14 : 8) : main ? 6 : 3, A = main ? 0 : -0.02, Z = Math.PI + (main ? 0 : 0.02), T = (p: Part, l: P2[], smooth = false) => turned(p, c, l.map(([o, z]) => [r + o, z]), A, Z, n, smooth), t = main ? 18 : 16.9
    if (!fine) { T(GR, [[0.1, -LIFT], [0.1, 0.9], [-0.01, 0.96]]); T(Y, [[0, 0.95], [0, 11.3]]); T(W, [[-0.01, 11.28], [0.3, 12.95], [-0.12, 13.06]]); T(Y, [[-0.1, 13], [-0.1, t - 0.7]]); T(W, [[-0.11, t - 0.75], [0.22, t], [-0.07, t + 0.06]]) } else {
    T(GR, PLINTH); T(Y, courses(0.95, 4.1, fine)); T(Y, LEDGE.slice(0, 3)); T(LD, LEDGE.slice(2)); T(Y, courses(4.5, 11.3, fine)); T(W, STRING); T(W, [...FRIEZE.slice(0, -1), [-0.11, 13.13]])
    T(Y, [[-0.1, 13.05], [-0.1, 13.9]]); T(W, main ? [[-0.1, 13.9], [0, 13.95], [0, 15.95], [0.16, 16], [0.16, 16.2], [-0.1, 16.3]] : [[-0.1, 14.3], [0.06, 14.35], [0.06, 14.95], [-0.1, 15]])
    if (!main) T(Y, [[-0.1, 13.9], [-0.1, 14.3]]); T(Y, main ? [[-0.1, 16.3], [-0.1, 17.3]] : [[-0.1, 15], [-0.1, 16.3]])
    T(W, [[-0.1, t - 0.7], [0.06, t - 0.62], [0.06, t - 0.35], [0.22, t - 0.25], [0.22, t - 0.08]]); T(R, [[0.22, t - 0.08], [0.22, t], [-0.05, t + 0.05]]) }
    const h = main ? 6.1 : 2.7, k = fine ? 5 : 2; turned(R, c, Array.from({ length: k + 1 }, (_, i) => { const a = (Math.PI / 2) * (i / k); return [(r - 0.05) * Math.cos(a), t + 0.05 + h * Math.sin(a)] as P2 }), A, Z, n, true)
    { const l = Array.from({ length: 2 * k + 1 }, (_, i) => { const a = (Math.PI * i) / (2 * k); return [c[0] + (r - 0.06) * Math.cos(a), c[1] + 0.02, t + 0.05 + h * Math.sin(a)] as V3 }); for (let i = 1; i < 2 * k; i++) R.tri(l[0], l[i], l[i + 1]) } // the straight back of the conch
    if (fine) for (let i = 0; i < (main ? 26 : 12); i++) { const a = (Math.PI * (i + 0.5)) / (main ? 26 : 12), m: V3 = [Math.cos(a), Math.sin(a), 0], P: Plane = { o: [c[0] + r * m[0], c[1] + r * m[1], 0], n: m, u: [-m[1], m[0], 0] }; fringe(P, -0.31, 0.31) }
    if (!main) return
    for (let i = 0; i < (fine ? 9 : 5); i++) { // yellow medallions and panels in the white frieze
      const a = (Math.PI * (i + 0.5)) / (fine ? 9 : 5), m: V3 = [Math.cos(a), Math.sin(a), 0], P: Plane = { o: [c[0] + r * m[0], c[1] + r * m[1], 0], n: m, u: [-m[1], m[0], 0] }
      if (!fine) { W.quad(on(P, -0.55, 14.2, 0.08), on(P, 0.55, 14.2, 0.08), on(P, 0.55, 15.6, 0.08), on(P, -0.55, 15.6, 0.08)); continue }
      if (i % 2) plate(Y, P, arc(0, 14.95, 0.6, 10, 0, 2 * Math.PI).slice(0, -1), -0.05, 0.08); else plate(Y, P, [[-0.7, 14.4], [0.7, 14.4], [0.7, 15.5], [-0.7, 15.5]], -0.1, 0.08)
      if (i % 2) stud(W, P, 0, 14.95, 0.3, 0.3, 0.08, 0.08)
    }
    for (const a of [Math.PI / 2 - 0.95, Math.PI / 2, Math.PI / 2 + 0.95]) {
      const m: V3 = [Math.cos(a), Math.sin(a), 0], P: Plane = { o: [c[0] + r * m[0], c[1] + r * m[1], 0], n: m, u: [-m[1], m[0], 0] }, l: Light = { u: 0, w: 1.1, sill: 4.75, top: 9.3, fill: GL, depth: 0.1, bars }
      sheet(W, shift(P, 0, 0.24), arc(0, 9.0, 0.98, fine ? 8 : 2), 4.5, fine ? [l] : [], { rim: fine ? 0.4 : 1.1, seg }); if (!fine) sheet(GL, shift(P, 0, 0.31), head(l, 3), l.sill, [])
    }
  }
  apse([0, N - 0.2], 6.75, true); apse([-9.5, N - 0.25], 3.02, false); apse([9.5, N - 0.25], 3.02, false)

  // ===== the domes
  const C8 = Math.cos(Math.PI / 8)
  /** Roof vaults from the gablets on the faces of a drum back to the dome behind them. */
  const vaults = (p: Part, P: Plane, line: P2[], out: number, D: number, prof: P2[], n: number) => {
    const back = (q: P2): V3 => { let r = prof[prof.length - 1][0]; for (let i = 0; i < prof.length - 1; i++) if (q[1] <= prof[i + 1][1]) { const t = Math.max(0, (q[1] - prof[i][1]) / (prof[i + 1][1] - prof[i][1])); r = prof[i][0] + (prof[i + 1][0] - prof[i][0]) * t; break } const d = (r - 0.06) * Math.cos(Math.PI / n), m = d * Math.tan(Math.PI / n); return on(P, Math.max(-m, Math.min(m, q[0])), q[1], d - D) }
    for (let i = 0; i < line.length - 1; i++) { const a = line[i], b = line[i + 1], A = on(P, ...a, out), C = on(P, ...b, out); p.quad(A, C, back(b), back(a)) }
  }
  /** Gold stars on the gores of a blue dome. */
  const stars = (c: P2, prof: P2[], n: number, rows: [number, number][]) => {
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n, rad: V3 = [Math.cos(a), Math.sin(a), 0], u: V3 = [-rad[1], rad[0], 0]
      for (const [z, k] of fine ? rows : rows.filter((_, j) => j % 2 === 0)) {
        let j = 0; while (j < prof.length - 2 && prof[j + 1][1] < z) j++
        const [p0, p1] = [prof[j], prof[j + 1]], t = (z - p0[1]) / (p1[1] - p0[1]), cs = Math.cos(Math.PI / n), r = (p0[0] + (p1[0] - p0[0]) * t) * cs, dr = (p1[0] - p0[0]) * cs, dz = p1[1] - p0[1], l = Math.hypot(dr, dz)
        const v: V3 = [(rad[0] * dr) / l, (rad[1] * dr) / l, dz / l], nn: V3 = [(rad[0] * dz) / l, (rad[1] * dz) / l, -dr / l], half = r * Math.tan(Math.PI / n) * 0.8
        for (let q = 0; q < k; q++) {
          const s = k === 1 ? 0 : -half + (2 * half * q) / (k - 1), o: V3 = [c[0] + rad[0] * r + u[0] * s, c[1] + rad[1] * r + u[1] * s, z], pt = (x: number, y: number, h: number): V3 => [0, 1, 2].map((m) => o[m] + u[m] * x + v[m] * y + nn[m] * h) as V3
          const m = 4, R0 = fine ? 0.25 : 0.28, ring = Array.from({ length: m }, (_, e) => { const w = (e * 2 * Math.PI) / m; return pt(R0 * Math.cos(w), R0 * Math.sin(w), fine ? 0.03 : 0.08) })
          if (fine) { const tip = pt(0, 0, 0.09), nq = ring.map((e) => e.map((x, j) => (x - o[j]) * 0.5 + nn[j] * 0.12) as V3); ring.forEach((e, w) => soft(AU, [e, ring[(w + 1) % m], tip], [nq[w], nq[(w + 1) % m], nn])) } else AU.quad(ring[0], ring[1], ring[2], ring[3])
        }
      }
    }
  }
  const finial = (c: P2, r: number, z: number, ball: number, rb: number, tip: number) => {
    const h = ball - z
    lathe(AU, c, fine ? [[r, z - 0.06], [r * 1.12, z + h * 0.1], [r * 0.75, z + h * 0.18], [r * 0.4, z + h * 0.5], [r * 0.22, ball]] : [[r * 1.05, z - 0.05], [r * 0.25, ball]], fine ? 6 : 4, true)
    domeCross(AU, c, ball, tip, rb, { yaw: 0, fine: fine && tip > 40, span: 0.95 })
    if (fine && tip > 40) { // the narrow sides of the rays of the great cross, left open by the helper
      const H = tip - ball, w = Math.max(0.06, H * 0.026) * 1.3, R0 = (0.95 * H) / 2 * 0.75, mid = tip - H * 0.34, p = (x: number, z2: number, y = 0): V3 => [c[0] + x, c[1] + y, z2]
      for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4 + (i % 2 ? 0.12 : -0.12), T = p(R0 * Math.cos(a), mid + R0 * Math.sin(a)); for (const e of [-1, 1]) { const x = -w * e * Math.sin(a), z2 = mid + w * e * Math.cos(a), A = p(x, z2, -0.03), C = p(x, z2, 0.03); e > 0 ? AU.tri(A, T, C) : AU.tri(C, T, A) } }
    }
  }
  type Drum = { c: P2; n: number; R: number; base: number; foot: number; yellow: number; sill: number; wtop: number; w: number; spring: number; prof: P2[]; gold?: boolean; fin: [number, number, number, number, number]; rows?: [number, number][] }
  const drum = (s: Drum) => {
    const { c, n, R: rr } = s, cs = Math.cos(Math.PI / n), D = rr * cs, h = rr * Math.sin(Math.PI / n), ring = ngon(c, rr, n, 0), M = s.gold ? AU : B, pr = s.gold ? s.prof : fine ? s.prof : thin(s.prof, 4)
    mould(Y, ring.map((v) => [v[0], v[1]] as P2), courses(s.base, s.yellow, false)); if (s.yellow < s.foot) mould(W, ring.map((v) => [v[0], v[1]] as P2), fine ? [[-0.05, s.yellow - 0.01], [0.02, s.yellow], [0.02, s.foot], [-0.05, s.foot + 0.01]] : [[0, s.yellow], [0, s.foot]])
    if (fine) mould(W, ring.map((v) => [v[0], v[1]] as P2), [[0.02, s.foot], [0.26, s.foot + 0.3], [0.26, s.foot + 0.42], [0, s.foot + 0.52]])
    for (let i = 0; i < n; i++) {
      const a = ring[i], b = ring[(i + 1) % n], P0 = plane(a, b), P: Plane = { ...P0, o: on(P0, h, 0) }, e = 0.3, ho = h + e * Math.tan(Math.PI / n), k = fine ? 5 : 2
      const L: Light = { u: 0, w: s.w, sill: s.sill, top: s.wtop, fill: GL, depth: 0.28, rev: W, bars, fr: [0.24, 0.1] }
      sheet(fine ? Y : W, P, arc(0, s.spring, h, k), fine ? s.foot + 0.3 : s.foot, fine ? [L] : [], { seg: 3 }); if (!fine) { const g = s.w / 2; GL.quad(on(P, -g, L.sill, 0.07), on(P, g, L.sill, 0.07), on(P, g, L.top - 0.2, 0.07), on(P, -g, L.top - 0.2, 0.07)) }
      if (fine) { const o = arc(0, s.spring, ho, k), q = arc(0, s.spring, h - 0.45, k); for (let j = 0; j < k; j++) { W.quad(on(P, ...q[j], e), on(P, ...q[j + 1], e), on(P, ...o[j + 1], e), on(P, ...o[j], e)); W.quad(on(P, ...q[j], 0), on(P, ...q[j + 1], 0), on(P, ...q[j + 1], e), on(P, ...q[j], e)) } }
      vaults(M, P, arc(0, s.spring, fine ? ho : h, k), fine ? e : 0, D, pr, n); if (!fine) continue
      // the column on the corner, its capital and the corbel under it
      const m = Math.hypot(a[0] - c[0], a[1] - c[1]), q: P2 = [a[0] + ((a[0] - c[0]) / m) * 0.08, a[1] + ((a[1] - c[1]) / m) * 0.08], z = s.foot + 0.42, t = s.spring
      lathe(W, q, [[0.05, s.foot - 0.55], [0.34, s.foot + 0.15], [0.24, t - 0.7], [0.56, t - 0.02], [0, t + 0.12]], 4, true)
    }
    lathe(M, c, pr, n); M.cap(ngon(c, pr[pr.length - 1][0], n, pr[pr.length - 1][1]), true)
    if (s.rows) stars(c, pr, n, s.rows); finial(c, ...s.fin)
  }
  for (const c of [[-8.35, -3.1], [8.35, -3.1], [8.35, 14.8], [-8.35, 14.8]] as P2[]) drum({ c, n: 8, R: 3.95, base: 18.5, yellow: 23.1, foot: 23.1, sill: 24.0, wtop: 29.2, w: 1.15, spring: 28.45, prof: [...((fine ? [[3.45, 28.2], [3.5, 29.25], [3.92, 29.7]] : [[3.9, 28.4], [3.94, 29.6]]) as P2[]), [3.8, 30.8], [3.3, 32], [2.4, 33], [1.45, 33.65], [0.72, 33.95]], fin: [0.72, 33.95, 36.25, 0.4, 38.8], rows: fine ? [[30.55, 3], [31.5, 2], [32.35, 2]] : [[31, 1]] })
  drum({ c: [0, 5.8], n: 12, R: 5.75, base: 22, yellow: 28.2, foot: 29.2, sill: 30.3, wtop: 36.5, w: 1.25, spring: 35.55, gold: true, prof: fine ? [[5.15, 35.3], [5.2, 36.5], [5.72, 36.95], [5.55, 37.3], [5.35, 37.5], [5.3, 38.6], [4.9, 39.8], [4.05, 41], [2.9, 41.9], [1.3, 42.6]] : [[5.7, 35.5], [5.6, 37.4], [5.1, 39.5], [3.5, 41.5], [1.3, 42.6]], fin: [1.25, 42.6, 45.7, 0.5, 49] })

  // the two belfries: arcaded ring, open bell stage, zigzag eaves
  const inner = (P: Plane, D: number, t: number): Plane => { const q = on(P, 0, 0, -t); void D; return { o: q, u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] } }
  for (const c of [[-8.4, -16.3], [8.4, -16.3]] as P2[]) {
    const r1 = 3.85, r2 = 3.65, xy = (r: number) => ngon(c, r, 8, 0).map((v) => [v[0], v[1]] as P2), sf = Math.sin(Math.PI / 8)
    mould(Y, xy(r1), [[0, 18.5], [0, 20.7]]); mould(W, xy(r1), fine ? [[0, 20.7], [0.1, 20.8], [0.1, 20.95], [0, 21]] : [[0, 20.7], [0.25, 22.7]])
    if (fine) mould(W, xy(r1), [[0, 22.05], [0.1, 22.1], [0.3, 22.45], [0.3, 22.6]]); mould(LD, xy(r1), [[0.3, 22.6], [0.3, 22.7], [-0.25, 22.85]])
    const A = ngon(c, r1, 8, 0), E = ngon(c, r2, 8, 0), h1 = r1 * sf, h = r2 * sf, t = 0.5, hi = (r2 * C8 - t) * Math.tan(Math.PI / 8)
    const prof: P2[] = [[3.5, 26.5], [3.58, 27.4], [3.3, 28.7], [2.5, 29.75], [1.5, 30.45], [0.66, 30.8]], pr = fine ? prof : thin(prof, 4)
    for (let i = 0; i < 8; i++) {
      const Pa = plane(A[i], A[(i + 1) % 8]), P1 = shift(Pa, h1), Pe = plane(E[i], E[(i + 1) % 8]), P = shift(Pe, h), line: P2[] = [[-h, 26.55], [0, 27.35], [h, 26.55]]
      if (fine) { // niches with white rims (three for the real four) on every side of the ring
        const g = (2 * h1) / 3, N3: Light[] = [0, 1, 2].map((k) => ({ u: -h1 + g * (k + 0.5), w: 0.5, sill: 21.1, top: 21.85, fill: Y, depth: 0.14, rev: W, fr: [0.1, 0.07] })); sheet(Y, P1, [[-h1, 22.05], [h1, 22.05]], 21, N3, { seg: 2 })
      }
      const L: Light = { u: 0, w: 1.7, sill: 22.8, top: 26.25, depth: t / 2 }
      if (!fine) { sheet(Y, P, line, 22.7, []); GL.quad(on(P, -0.78, 22.8, 0.07), on(P, 0.78, 22.8, 0.07), on(P, 0.78, 25.9, 0.07), on(P, -0.78, 25.9, 0.07)) } else {
        sheet(Y, P, line, 22.8, [L], { seg: 4 }); sheet(LD, inner(P, 0, t), [[-hi, 26.6], [hi, 26.6]], 22.8, [L], { seg: 4 })
        // the white tympanum with its two little arches
        const Ty = shift(P, 0, -0.16); for (const [a, b] of [[-0.85, -0.73], [-0.07, 0.07], [0.73, 0.85]]) W.quad(on(Ty, a, 25.2, -0.12), on(Ty, b, 25.2, -0.12), on(Ty, b, 25.2), on(Ty, a, 25.2)); sheet(W, Ty, arc(0, 25.4, 0.85, 4), 25.2, [-0.4, 0.4].map((u) => ({ u, w: 0.66, sill: 25.2, top: 25.6, depth: 0.12 })), { seg: 2 }); { const J: Plane = { o: on(Ty, 0, 0, -0.12), u: [-Ty.u[0], -Ty.u[1], 0], n: [-Ty.n[0], -Ty.n[1], 0] }; sheet(W, J, arc(0, 25.4, 0.85, 4), 25.2, [-0.4, 0.4].map((u) => ({ u, w: 0.66, sill: 25.2, top: 25.6, depth: 0 })), { seg: 2 }) }
        for (const z of [23.5]) { const G = shift(P, 0, -0.24); block(FE, G, -0.85, 0.85, z, z + 0.07, -0.03, 0.06, true); FE.quad(on(G, 0.85, z, -0.03), on(G, -0.85, z, -0.03), on(G, -0.85, z + 0.07, -0.03), on(G, 0.85, z + 0.07, -0.03)) }
      }
      const e = fine ? 0.42 : 0.05, ho = h + e * Math.tan(Math.PI / 8), zz = (d: number, k: number): P2[] => [[-k, 26.55 + d], [0, 27.35 + d], [k, 26.55 + d]]
      { const o = zz(0, ho), q = zz(-0.36, ho), b = e, b0 = e; for (const j of [0, 1]) { W.quad(on(P, ...q[j], b0), on(P, ...q[j + 1], b0), on(P, ...o[j + 1], b), on(P, ...o[j], b)); if (fine) { const w = zz(-0.36, h); W.quad(on(P, ...w[j], 0), on(P, ...w[j + 1], 0), on(P, ...q[j + 1], b), on(P, ...q[j], b)) } } }; if (fine) for (let k = 0; k < 5; k++) { const u = -h + ((k + 0.5) * 2 * h) / 5, z = 27.35 - (Math.abs(u) / h) * 0.8 - 0.36; W.tri(on(P, u - 0.17, z + 0.02, 0.02), on(P, u, z - 0.3, 0.02), on(P, u + 0.17, z + 0.02, 0.2)) }
      vaults(B, P, zz(0, ho), e, r2 * C8, pr, 8)
    }
    lathe(B, c, pr, 8); B.cap(ngon(c, pr[pr.length - 1][0], 8, pr[pr.length - 1][1]), true); stars(c, pr, 8, fine ? [[28, 3], [28.9, 2], [29.65, 2]] : [[28.5, 1]]); finial(c, 0.66, 30.8, 32.7, 0.36, 34.7)
    if (fine) { const r = (r2 * C8 - t) / C8; LD.cap(ngon(c, r2 + 0.02, 8, 22.8), true); LD.cap(ngon(c, r, 8, 26.6), false); const Q: Plane = { o: [c[0], c[1], 0], u: [1, 0, 0], n: [0, -1, 0] }; block(FE, Q, -2.9, 2.9, 25.5, 25.7, -0.1, 0.1); FE.quad(on(Q, 2.9, 25.5, -0.1), on(Q, -2.9, 25.5, -0.1), on(Q, -2.9, 25.7, -0.1), on(Q, 2.9, 25.7, -0.1))
      for (const [x, s] of [[-1.2, 0.75], [0.1, 1.15], [1.35, 0.6]]) lathe(BZ, [c[0] + x, c[1]], [[0, 25.5 - 1.15 * s], [0.55 * s, 25.5 - 1.15 * s], [0.3 * s, 25.5 - 0.5 * s], [0, 25.55]], 7, true) }
  }

  raise([...new Set([Y, W, R, B, AU, GL, GR, LD, BZ, FE])], LIFT)
  // floodlights stand on the ledges: strongest on the stucco and low on the walls, hardly any over the gables
  const wash = (k: number) => (p: V3, n: V3) => { const z = p[1] - LIFT; return (z < 0.9 ? 0.35 : z < 25 ? 1 : 0.7) * k * (n[2] < -0.5 ? 0.9 : 1 - 0.75 * Math.max(0, n[2])) }
  const list: { part: Part; material: MaterialSpec }[] = [{ part: Y, material: { ...YELLOW, floodlight: wash(0.95) } }, { part: W, material: { ...WHITE, floodlight: wash(1) } }, { part: R, material: ROOF }, { part: B, material: BLUE }, { part: AU, material: LEAF }, { part: GL, material: GLASS }]
  if (fine) list.push({ part: GR, material: { ...GRANITE, floodlight: wash(0.6) } }, { part: LD, material: LEAD }, { part: BZ, material: BRONZE }, { part: FE, material: IRON })
  return list
}

if (import.meta.main) for (const fine of [false, true]) {
  const l = cathedral(fine)
  if (process.env.RAW) { const { writeGlb } = await import('./mesh'), u = l.filter((p) => p.part.triangles), g = writeGlb('raw', u); await Bun.write(`${process.env.RAW}${fine ? '.detail' : ''}.glb`, g); console.log(fine, u.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '), u.reduce((s, p) => s + p.part.triangles, 0), g.length) } // a quick look without the closing step
  else save('kyiv-st-volodymyrs-cathedral', 'St Volodymyr\'s Cathedral', l, fine)
}
