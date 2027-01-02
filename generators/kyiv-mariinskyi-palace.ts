/**
 * Mariinskyi Palace, Kyiv: the state residence of Ukraine's president. A Baroque palace of a ground floor and a high
 * main floor, 1750-55 after Rastrelli, rebuilt in 1870, with one-storey wings round a court and a stair to the park.
 *
 * Frame: x right and y away from the court, z up from the court's paving, metres; the court opens to the south-west
 * corner of the square, so the placement turns the model by 310.7 degrees. Left and right are as seen from the court.
 *
 * EVIDENCE (Wikimedia Commons; CC BY-SA 4.0)
 *  [S] "Маріїнський палац. Північний фасад", with 3 and 5 of the series, and "Вид з саду. Північний фасад", Волтарс, 2025:
 *      today's colours, the park front, stair, lions
 *  [C] "Маріїнський Палац 01" (court front), "Маріїнський Палац" (court from the air), "Маріїнський Палац 02" (park front), KyivMax, 2021
 *  [F] "Фронтальний ганок", Волтарс, 2019: a court pavilion close up
 *  [M] "Маріїнський палац (Київ) 1", Oleksandr Malyon, 2021: the centre of the court front
 *  [V] "Маріїнський палац 2022" and "2022 1", Сергій Венцеславський, 2022: park side
 *  [W] "Маріїнський палац IMG 2839 stitch", "IMG 5444", "IMG 5452", "Київ Грушевського Михайла вул. 5-а 02", Сарапулов: the wings' fronts to the square
 *  [K] "Кут палацу", Ksu Shmalko, 2020: the north-east corner and the service building
 *  [N] "Маріїнський палац увечері 1", Alexey laa, 2020: the court at night
 *  OSM relation 15053407 (ODbL): plan
 *
 * FROM OSM: every wall in plan; the quadrants' curves are simplified.
 * MEASURED in [C] and [S] with cameras fitted to the plan, about 0.1-0.2 m: floors, eaves, attics, windows, columns,
 * balustrades, stair, gables. Heights of the wings, [W] and [K]: about 0.3 m.
 * COUNTED: 5 windows each side of the centre, 3 in each park recess, 5 on the park risalit, 8 on each park wing, column
 * pairs, 11 windows in the court wings.
 * ESTIMATED: chimneys of the wings, roof slopes, street wings' window spacing, the service building's small windows.
 * NOT SEEN, so copied or plain: the west end of the west park wing (copies the east end), the walls round the small
 * inner garden on the east (plain windows), the outer side of the west court wing and the street wings' backs (plain).
 *
 * LEFT OUT: fences, gates, fountains and flagpoles of the court (they stand apart), lightning rods, drainpipes, cameras.
 * SIMPLER than real: roof balusters stand three to four times as far apart; masks, shells and palms are plain solids;
 * ground-floor windows have straight instead of slightly curved heads; the year on the park gable is a blank tablet.
 * The low model also leaves out the lions, the iron balconies, the pedestals of the rails and the basement's small details.
 *
 * NIGHT, after [N]: white spotlights on the main block's court front only; windows dark, wall lanterns lit.
 *
 * LIFT: the court is level in the photos, but the map's ground falls about 3 m from the main block to the ends of the
 * street wings and climbs about 2 m along the east park wing. LIFT keeps doors and terrace above the ground; the
 * granite plinth runs down to y 0 and shows most at the south ends. The east park wing's basement windows are cut
 * shorter where that ground would cover them.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { block, hipRoof, lathe, on, plane, plate, raise, save, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 3.76, G = -0.15, B = -LIFT
const TEAL = finish('stucco-turquoise', 0x88cdc6), CREAM = finish('stucco-cream', 0xf0d7a8), WHITE = finish('stone-white', 0xf4f2ec), ROOF = finish('roof-tin', 0xb3bac1), BROWN = finish('capital-bronze', 0x66503f)
const GRANITE = finish('granite-grey', 0xa3a29c), WOOD = finish('door-walnut', 0x80543a), SHADE = finish('stucco-cream-shade', 0xb89f78)
const GLASS = { name: 'glass', color: 0x55626c, roughness: 0.35 }

type P2 = [number, number]
type K = { T: Part; C: Part; W: Part; R: Part; B: Part; G: Part; D: Part; S: Part; I: Part; L: Part; H: Part; GL: Part }
const KEYS = ['T', 'C', 'W', 'R', 'B', 'G', 'D', 'S', 'I', 'L', 'H', 'GL'] as const
const kit = (fine: boolean): K => {
  const k = Object.fromEntries(KEYS.map((n) => [n, new Part()])) as K
  k.I = k.B // lanterns and the iron balconies share the capitals' dark brown
  k.S = k.D // the sashes share the doors' brown
  if (!fine) { k.G = k.R; k.D = k.B; k.S = k.B; k.L = k.W; k.H = k.C }
  return k
}
/** Adds `a` to `b` through a mirror (flip) or a shift, keeping the outside outside. */
function add(a: K, b: K, f: (x: number, y: number, z: number) => V3, flip: boolean) {
  const done = new Set<Part>()
  for (const n of KEYS) {
    const s = a[n], t = b[n]
    if (done.has(s)) continue
    done.add(s)
    for (let i = 0; i < s.pos.length; i += 9) {
      const v = [0, 3, 6].map((j) => f(s.pos[i + j], -s.pos[i + j + 2], s.pos[i + j + 1])) as [V3, V3, V3]
      const o = f(0, 0, 0), m = [0, 3, 6].map((j) => { const q = f(s.nrm[i + j], -s.nrm[i + j + 2], s.nrm[i + j + 1]); return [q[0] - o[0], q[1] - o[1], q[2] - o[2]] }) as [V3, V3, V3]
      flip ? t.tri(v[0], v[2], v[1], undefined, undefined, undefined, [m[0], m[2], m[1]]) : t.tri(v[0], v[1], v[2], undefined, undefined, undefined, m)
    }
  }
}

// ---------------------------------------------------------------- shapes
const pl = (a: P2, b: P2) => plane([...a, 0], [...b, 0])
const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const nor = (a: P2, b: P2): P2 => { const l = dist(a, b) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }

/** The path pushed out to its right by `o`, with mitred corners. */
function out(path: P2[], o: number): P2[] {
  const e = path.length - 1, shut = path[0][0] === path[e][0] && path[0][1] === path[e][1]
  return path.map((c, i) => {
    const m = i === 0 && shut ? nor(path[e - 1], path[e]) : nor(path[Math.max(0, i - 1)], path[Math.max(1, i)]), k = i === e && shut ? nor(path[0], path[1]) : nor(path[Math.min(i, e - 1)], path[Math.min(i + 1, e)]), d = 1 + m[0] * k[0] + m[1] * k[1]
    return [c[0] + ((m[0] + k[0]) * o) / d, c[1] + ((m[1] + k[1]) * o) / d]
  })
}
/** A moulding along an open path: steps [out, z] from foot to top, ends closed. */
function band(p: Part, path: P2[], steps: [number, number][], ends = true) {
  const r = steps.map(([o, z]) => out(path, o).map((q) => [...q, z] as V3))
  for (let i = 0; i < path.length - 1; i++) for (let k = 0; k < steps.length - 1; k++) p.quad(r[k][i], r[k][i + 1], r[k + 1][i + 1], r[k + 1][i])
  if (!ends) return
  const n = path.length - 1, zm = (steps[0][1] + steps[steps.length - 1][1]) / 2, s: V3 = [...path[0], zm], e: V3 = [...path[n], zm]
  for (let k = 0; k < steps.length - 1; k++) { p.tri(s, r[k][0], r[k + 1][0]); p.tri(e, r[k + 1][n], r[k][n]) }
}
/** A strip between two edges [u, z] on a plane, standing from d0 to d1, closed on all sides. */
function strip(p: Part, P: Plane, lo: P2[], hi: P2[], d0: number, d1: number, caps = true) {
  for (let i = 0; i < lo.length - 1; i++) {
    const a = lo[i], b = lo[i + 1], c = hi[i + 1], d = hi[i]
    p.quad(on(P, ...a, d1), on(P, ...b, d1), on(P, ...c, d1), on(P, ...d, d1))
    p.quad(on(P, ...d, d1), on(P, ...c, d1), on(P, ...c, d0), on(P, ...d, d0))
    p.quad(on(P, ...a, d0), on(P, ...b, d0), on(P, ...b, d1), on(P, ...a, d1))
  }
  if (!caps) return
  const n = lo.length - 1
  p.quad(on(P, ...lo[0], d0), on(P, ...lo[0], d1), on(P, ...hi[0], d1), on(P, ...hi[0], d0))
  p.quad(on(P, ...lo[n], d1), on(P, ...lo[n], d0), on(P, ...hi[n], d0), on(P, ...hi[n], d1))
}
const pane = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number) => p.quad(on(P, u0, z0, d), on(P, u1, z0, d), on(P, u1, z1, d), on(P, u0, z1, d))
/** A prism over a ring, counter-clockwise, with its top (and foot). */
function prism(p: Part, ring: P2[], z0: number, z1: number, foot = false, top = p) {
  const r = (z: number) => ring.map((q) => [...q, z] as V3)
  p.loft([r(z0), r(z1)]); top.cap(r(z1), true); if (foot) p.cap(r(z0), false)
}
const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A tapered limb from a to b with pointed ends. */
function limb(p: Part, a: V3, b: V3, ra: number, rb: number, n = 6) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]) || 1, w = d.map((v) => v / l) as V3
  const h: V3 = Math.abs(w[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], c = (s: V3, t: V3): V3 => [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]
  let u = c(h, w); const ul = Math.hypot(...u); u = u.map((v) => v / ul) as V3; const v = c(w, u)
  const R = (o: V3, r: number, k: number, i: number): { p: V3; n: V3 } => { const t = (i * 2 * Math.PI) / n, e = [0, 1, 2].map((j) => u[j] * Math.cos(t) + v[j] * Math.sin(t)) as V3; return { p: [0, 1, 2].map((j) => o[j] + w[j] * k + e[j] * r) as V3, n: e } }
  const s: V3 = [0, 1, 2].map((j) => a[j] - w[j] * ra * 0.8) as V3, t: V3 = [0, 1, 2].map((j) => b[j] + w[j] * rb * 0.8) as V3, W = w.map((q) => -q) as V3
  for (let i = 0; i < n; i++) {
    const A = R(a, ra, 0, i), C = R(a, ra, 0, i + 1), D = R(b, rb, 0, i), E = R(b, rb, 0, i + 1)
    p.tri(A.p, C.p, E.p, undefined, undefined, undefined, [A.n, C.n, E.n]); p.tri(A.p, E.p, D.p, undefined, undefined, undefined, [A.n, E.n, D.n])
    p.tri(s, C.p, A.p, undefined, undefined, undefined, [W, C.n, A.n]); p.tri(t, D.p, E.p, undefined, undefined, undefined, [w, D.n, E.n])
  }
}
/** A bar between two points with given heights, `w` half wide; z0/z1 its foot and top at each end. */
function bar(p: Part, a: P2, b: P2, za: P2, zb: P2, w: number, foot = true) {
  const n = nor(a, b), q = (c: P2, s: number, z: number): V3 => [c[0] + n[0] * w * s, c[1] + n[1] * w * s, z]
  p.quad(q(a, 1, za[0]), q(b, 1, zb[0]), q(b, 1, zb[1]), q(a, 1, za[1])); p.quad(q(b, -1, zb[0]), q(a, -1, za[0]), q(a, -1, za[1]), q(b, -1, zb[1]))
  p.quad(q(a, 1, za[1]), q(b, 1, zb[1]), q(b, -1, zb[1]), q(a, -1, za[1]))
  if (foot) p.quad(q(a, -1, za[0]), q(b, -1, zb[0]), q(b, 1, zb[0]), q(a, 1, za[0]))
}

function urn(k: K, at: P2, z: number, s: number, fine: boolean, lid = false) {
  const f: P2[] = !fine ? [[0.1, 0], [0.34, 0.45], [0, 0.7]] : lid ? [[0.16, 0], [0.1, 0.18], [0.34, 0.45], [0.1, 0.8], [0, 0.95]] : [[0.12, 0], [0.35, 0.46], [0, 0.68]]
  lathe(k.W, at, f.map(([r, h]) => [r * s, z + h * s]), fine ? 4 : 3, true)
}
/** A pedestal with a cap; the low model leaves out its cap's edge. */
function post(k: K, at: P2, z0: number, z1: number, h: number, fine: boolean, panels: P2[] = [], cap = true) {
  const r = (o: number) => rect(at[0] - o, at[0] + o, at[1] - o, at[1] + o)
  prism(k.C, r(h), z0, fine && cap ? z1 - 0.14 : z1, false, k.W)
  if (!fine || !cap) return
  prism(k.W, r(h + 0.07), z1 - 0.14, z1, true)
  for (const n of panels) { const c: P2 = [at[0] + n[0] * (h + 0.06), at[1] + n[1] * (h + 0.06)], t: P2 = [-n[1], n[0]], P = pl([c[0] - t[0], c[1] - t[1]], [c[0] + t[0], c[1] + t[1]]); pane(k.T, P, 1 - h * 0.5, 1 + h * 0.5, z0 + (z1 - z0) * 0.28, z1 - 0.34, 0) }
}
/** `curve`: its ends meet another solid, so the low model leaves them open. */
type Bal = { curve?: boolean; gap?: number; posts?: number; h?: number; post?: number; urn?: number; lid?: boolean; round?: boolean; ends?: [boolean, boolean]; z1?: number; rail?: Part }
/** A balustrade from a to b standing on z (z1 at its far end). `posts` counts the pedestals between its ends. */
function balustrade(k: K, a: P2, b: P2, z: number, o: Bal, fine: boolean) {
  const h = o.h ?? 1.2, L = dist(a, b), n = (o.posts ?? 0) + 1, hp = o.post ?? 0.27, z1 = o.z1 ?? z, W = o.rail ?? k.W, at = (t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], zt = (t: number) => z + (z1 - z) * t
  const fr = nor(a, b), ends = o.ends ?? [true, true]
  for (let i = 0; i <= n; i++) {
    if ((i === 0 && !ends[0]) || (i === n && !ends[1])) continue
    if (!fine) continue; const q = at(i / n)
    post(k, q, zt(i / n) - 0.1, zt(i / n) + h + 0.16, hp, fine, o.round ? [fr] : [], !!o.round)
    if (o.urn && fine) urn(k, q, zt(i / n) + h + 0.14, o.urn, fine, o.lid)
  }
  if (!fine) { bar(W, a, b, [z, z + h], [z1, z1 + h], 0.11, false); const n = nor(a, b); if (L > 2.05 && !o.curve) for (const [c, s, y] of [[a, 1, z], [b, -1, z1]] as [P2, number, number][]) W.quad([c[0] - n[0] * 0.11 * s, c[1] - n[1] * 0.11 * s, y], [c[0] + n[0] * 0.11 * s, c[1] + n[1] * 0.11 * s, y], [c[0] + n[0] * 0.11 * s, c[1] + n[1] * 0.11 * s, y + h], [c[0] - n[0] * 0.11 * s, c[1] - n[1] * 0.11 * s, y + h]); return }
  if (!o.round) bar(k.C, a, b, [z - 0.1, z + 0.16], [z1 - 0.1, z1 + 0.16], 0.17, false)
  for (let i = 0; i < n; i++) {
    const t0 = (i * L / n + (i || ends[0] ? hp : 0)) / L, t1 = ((i + 1) * L / n - (i < n - 1 || ends[1] ? hp : 0)) / L, p = at(t0), q = at(t1), za = zt(t0), zb = zt(t1)
    if (o.round) bar(W, p, q, [za, za + 0.16], [zb, zb + 0.16], 0.16); bar(W, p, q, [za + h - 0.16, za + h], [zb + h - 0.16, zb + h], 0.17)
    const l = dist(p, q), m = Math.max(1, Math.round(l / (o.round ? Math.max(0.6, o.gap ?? 0.6) : 1.9)))
    for (let j = 0; j < m; j++) {
      const s = (j + 0.5) / m, c: P2 = [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s], y = za + (zb - za) * s, f = y + 0.12, e = y + h - 0.12
      lathe(W, c, [[0.14, f], [0.09, e]], 3, true, Math.atan2(fr[1], fr[0]))
    }
  }
}
function chimney(k: K, at: P2, z0: number, z1: number, s: number, fine: boolean) {
  const q = (o: number) => rect(at[0] - o, at[0] + o, at[1] - o, at[1] + o)
  if (!fine) { if (s > 0.56 && z1 > 14) prism(k.C, q(s * 0.9), z0, z1, false, k.R); return }
  prism(k.C, q(s * 0.8), z0, z1 - 0.18); prism(k.R, q(s * 0.95), z1 - 0.2, z1, true)
}
/** A column or half-column with a bronze-brown base and Ionic capital. */
function column(k: K, at: P2, z0: number, z1: number, r: number, fine: boolean, n: P2) {
  const a = Math.atan2(n[1], n[0]), c = 0.52
  if (!fine) { const t = a + Math.PI; lathe(k.C, at, [[r * 1.25, z0], [r * 1.15, z1 - c]], 3, true, t); lathe(k.B, at, [[r * 1.3, z1 - c], [r * 1.8, z1 + 0.05]], 3, false, t); return }
  lathe(k.B, at, [[r * 1.5, z0], [r * 1.15, z0 + 0.3]], 4, false, a + Math.PI / 4)
  lathe(k.C, at, [[r * 1.05, z0 + 0.26], [r * 0.9, z1 - c]], 8, true, a)
  const P = plane([at[0], at[1], 0], [at[0] - n[1], at[1] + n[0], 0]), w = r * 1.24
  lathe(k.B, at, [[r * 0.96, z1 - c - 0.02], [r * 1.5, z1 - 0.13]], 8, true, a); block(k.B, P, -w, w, z1 - 0.14, z1, -w, w)
}
function pilaster(k: K, P: Plane, u0: number, u1: number, z0: number, z1: number, fine: boolean, d = 0.14) {
  if (!fine) { pane(k.C, P, u0, u1, z0, z1 - 0.55, 0.07); pane(k.B, P, u0, u1, z1 - 0.55, z1, 0.07); return }
  block(k.C, P, u0, u1, z0 + 0.2, z1 - 0.4, 0, d, false); block(k.B, P, u0 - 0.06, u1 + 0.06, z0, z0 + 0.24, 0, d + 0.1)
  const m = (u0 + u1) / 2, w = (u1 - u0) / 2
  strip(k.B, P, [[m - w * 1.02, z1 - 0.52], [m + w * 1.02, z1 - 0.52]], [[m - w * 1.25, z1], [m + w * 1.25, z1]], 0, d + 0.12)
}
/** Rusticated corner: raised blocks up the wall's end. */
function quoins(k: K, P: Plane, u0: number, u1: number, z0: number, z1: number, fine: boolean, plainQ = false) {
  if (!fine) { pane(k.C, P, u0, u1, z0, z1, 0.07); return }
  if (plainQ) { block(k.C, P, u0, u1, z0, z1, 0, 0.14, false); return }
  const n = Math.max(3, Math.round((z1 - z0) / 1.6)), h = (z1 - z0) / n
  pane(k.C, P, u0, u1, z0, z1, 0.06)
  for (let i = 0; i < n; i++) block(k.C, P, u0, u1, z0 + i * h + 0.05, z0 + (i + 1) * h - 0.05, 0, 0.14)
}

// ---------------------------------------------------------------- windows
type Win = { u: number; kind: 'hood' | 'wing' | 'arch' | 'base' | 'tall' | 'small' | 'court'; blind?: boolean; door?: boolean; sill?: number; plain?: boolean }
const SIZE = { hood: [1.08, 4.6, 7.05], wing: [1.06, 4.55, 6.95], arch: [1.6, 3.75, 8.15], base: [1.1, 0.72, 2.08], tall: [1.06, 0.75, 2.45], small: [0.62, 3.55, 4.05], court: [1.05, 1.65, 3.72] } as const
const arc = (u: number, r: number, z: number, n: number, k = 1): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [u + r * Math.cos(a), z + r * k * Math.sin(a)] })

const raise0 = (q: Win['kind']) => q !== 'hood' && q !== 'arch' && q !== 'small'
/**
 * A storey of wall with its windows and their stucco surrounds. A window is a raised frame with closed sides round a
 * reveal, the glass set back in it; `peak` is how far its head rises in the middle.
 */
function storey(k: K, p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, wins: Win[], fine: boolean) {
  if (!fine) {
    pane(p, P, u0, u1, z0, z1, 0)
    for (const w of wins) {
      const [b, s0, t] = SIZE[w.kind], s = w.sill ?? s0, r = b / 2, u = w.u, gl = w.door ? k.D : w.blind ? k.T : k.GL
      if (w.kind === 'small') { if (!w.blind) pane(gl, P, u - r, u + r, s, t, 0.07); continue }
      if (w.kind === 'arch') {
        const A: P2[] = [[u - r - 0.3, s - 0.1], [u + r + 0.3, s - 0.1], [u + r + 0.3, t - 0.3], [u, t + 0.5], [u - r - 0.3, t - 0.3]], q: P2[] = [[u - r, s], [u + r, s], [u + r, t - r], [u, t], [u - r, t - r]]
        for (let i = 1; i < 4; i++) { k.C.tri(on(P, ...A[0], 0.07), on(P, ...A[i], 0.07), on(P, ...A[i + 1], 0.07)); gl.tri(on(P, ...q[0], 0.14), on(P, ...q[i], 0.14), on(P, ...q[i + 1], 0.14)) }
        plate(k.C, P, [[u - 1.05, t + 0.68], [u + 1.05, t + 0.68], [u, t + 1.35]], 0, 0.25)
        continue
      }
      const low = w.kind === 'base' || w.kind === 'tall'
      if (w.plain) { pane(gl, P, u - r, u + r, s, t, 0.07); continue }
      if (!low) pane(k.C, P, u - r - 0.28, u + r + 0.28, s - 0.3, t + 0.5, 0.07)
      if (w.kind === 'hood') k.C.quad(on(P, u - 0.95, 8.0, 0.14), on(P, u + 0.95, 8.0, 0.14), on(P, u + 0.5, 8.6, 0.14), on(P, u - 0.5, 8.6, 0.14))
      pane(gl, P, u - r, u + r, s, t, low ? 0.07 : 0.14)
    }
    return
  }
  let at = u0
  for (const w of [...wins].sort((a, b) => a.u - b.u)) {
    const [b, s0, t] = SIZE[w.kind], s = w.sill ?? s0, r = b / 2, u = w.u, big = w.kind === 'arch', low = w.kind === 'base' || w.kind === 'tall', small = w.kind === 'small' || !!w.plain
    if (big) { wall(p, P, at, u + r, z0, z1, [{ u, w: b, sill: s, top: t, head: 'round', fill: w.blind ? k.T : k.GL, depth: w.blind ? 0.14 : 0.3, frame: { w: 0.3, out: 0.16, part: k.C } }], true, 4); at = u + r }
    else {
      const l = u - r, e = u + r, raised = !small && raise0(w.kind), D = raised ? 0.07 : -(w.blind ? 0.14 : 0.26), f = low ? 0.16 : 0.27, o = small ? 0 : raised ? (low ? 0.2 : 0.24) : 0.13, pk = 0, gl = w.door ? k.D : w.blind ? k.T : k.GL
      const q = (x: P2, d: number) => on(P, ...x, d), I: P2[] = pk ? [[l, s], [e, s], [e, t - pk], [u, t], [l, t - pk]] : [[l, s], [e, s], [e, t], [l, t]], O: P2[] = pk ? [[l - f, s - f * 0.6], [e + f, s - f * 0.6], [e + f, t - pk + f], [u, t + f], [l - f, t - pk + f]] : [[l - f, s - f], [e + f, s - f], [e + f, t + f], [l - f, t + f]]
      if (!raised) { if (l > at + 1e-4) pane(p, P, at, l, z0, z1, 0); at = e; pane(p, P, l, e, z0, s, 0) }
      if (raised) { /* the wall runs on behind */ } else if (pk) { p.quad(q([l, t - pk], 0), q([u, t], 0), q([u, z1], 0), q([l, z1], 0)); p.quad(q([u, t], 0), q([e, t - pk], 0), q([e, z1], 0), q([u, z1], 0)) } else pane(p, P, l, e, t, z1, 0)
      for (let i = 1; i < I.length - 1; i++) gl.tri(q(I[0], D), q(I[i], D), q(I[i + 1], D))
      for (let i = 0; i < I.length; i++) { const j = (i + 1) % I.length
        p.quad(q(I[i], o), q(I[j], o), q(I[j], D), q(I[i], D)); if (small) continue; k.C.quad(q(O[i], o), q(O[j], o), q(I[j], o), q(I[i], o)); if (i || w.kind !== 'base') k.C.quad(q(O[i], 0), q(O[j], 0), q(O[j], o), q(O[i], o)) }
    }
    if (!w.blind && !small && !w.door) { // glazing bars
      const d = raise0(w.kind) ? 0.14 : -(big ? 0.3 : 0.26) + 0.07, h = t - s
      if (big) for (const x of [-0.27, 0.27]) pane(k.S, P, u + x - 0.035, u + x + 0.035, s, t - 0.1, d); else pane(k.S, P, u - 0.035, u + 0.035, s, t, d)
      for (const y of big ? [0.3, 0.68] : low ? [] : [0.6]) pane(k.S, P, u - r, u + r, s + h * y - 0.04, s + h * y + 0.04, d + 0.004)
    }
    if (low || small) continue
    if (big) {
      // the crest: a gable on two curved legs, a shell or mask under it, and hips beside the springing
      const sp = t - r
      for (const e of [-1, 1]) {
        const x = (v: number) => u + e * v, L: P2[] = [[x(1.2), sp + 0.1], [x(0.72), t + 0.9]], H: P2[] = [[x(1.42), sp + 0.1], [x(0.98), t + 0.9]]
        e < 0 ? strip(k.C, P, [H[0], L[0]], [H[1], L[1]], 0, 0.14, false) : strip(k.C, P, [L[0], H[0]], [L[1], H[1]], 0, 0.14, false)
        plate(k.C, P, [[x(r + 0.28), sp - 1.1], [x(r + 0.52), sp - 1.1], [x(r + 0.6), sp + 0.1], [x(r + 0.28), sp + 0.1]], 0, 0.24)
      }
      const lo: P2[] = [[u - 1.15, t + 0.66], [u, t + 1.22], [u + 1.15, t + 0.66]]
      strip(k.C, P, lo, lo.map(([x, z]) => [x, z + 0.24] as P2), 0, 0.34)
      plate(k.C, P, [[u - 0.2, t + 0.05], [u + 0.2, t + 0.05], [u + 0.6, t + 0.5], [u, t + 1.1], [u - 0.6, t + 0.5]], 0, 0.15)
      plate(k.C, P, [[u - 0.2, t + 0.3], [u, t + 0.12], [u + 0.2, t + 0.3], [u, t + 0.82]], 0.15, 0.36)
      if (s > 4) plate(k.C, P, [[u - 0.45, s - 0.1], [u - 0.25, s - 0.5], [u + 0.25, s - 0.5], [u + 0.45, s - 0.1]], 0, 0.14)
      continue
    }
    // keystone, the lobe under the sill, and on the main front the arched hood
    const ko = raise0(w.kind) ? 0.25 : 0.14; k.C.quad(on(P, u - 0.13, t, ko), on(P, u + 0.13, t, ko), on(P, u + 0.3, t + 0.66, 0.34), on(P, u - 0.3, t + 0.66, 0.34)); k.C.quad(on(P, u - 0.3, t + 0.66, 0.34), on(P, u + 0.3, t + 0.66, 0.34), on(P, u + 0.3, t + 0.66, 0), on(P, u - 0.3, t + 0.66, 0)); for (const e of [-1, 1]) { const q: V3[] = [on(P, u + e * 0.13, t, ko), on(P, u + e * 0.3, t + 0.66, 0), on(P, u + e * 0.3, t + 0.66, 0.34)]; e > 0 ? k.C.tri(q[0], q[1], q[2]) : k.C.tri(q[0], q[2], q[1]) }
    if (w.kind !== 'hood') continue
    pane(k.C, P, u - 0.3, u + 0.3, s - 0.58, s - 0.26, 0.07)
    for (const e of [-1, 1]) pane(k.C, P, u + e * 0.82 - 0.09, u + e * 0.82 + 0.09, t + 0.25, t + 1.05, 0.07)
    const lo: P2[] = [[u - 0.98, t + 0.98], [u - 0.42, t + 1.34], [u + 0.42, t + 1.34], [u + 0.98, t + 0.98]]
    strip(k.C, P, lo, lo.map(([x, z]) => [x, z + 0.22] as P2), 0, 0.3)
  }
  if (u1 > at + 1e-4) pane(p, P, at, u1, z0, z1, 0)
}
/** An oval or round attic window with its hood and garland. */
function bullseye(k: K, P: Plane, u: number, z: number, rx: number, rz: number, fine: boolean, blind: boolean, garland = true) {
  const n = fine ? 8 : 5, ring = (a: number, b: number): P2[] => Array.from({ length: n }, (_, i) => { const t = (i * 2 * Math.PI) / n; return [u + a * Math.cos(t), z + b * Math.sin(t)] })
  const a = ring(rx, rz), b = ring(rx + 0.2, rz + 0.2), c = blind ? k.T : k.GL
  for (let i = 1; i < n - 1; i++) { if (!fine) k.C.tri(on(P, ...b[0], 0.07), on(P, ...b[i], 0.07), on(P, ...b[i + 1], 0.07)); const d = fine ? 0.07 : 0.14; c.tri(on(P, ...a[0], d), on(P, ...a[i], d), on(P, ...a[i + 1], d)) }
  if (!fine) return
  for (let i = 0; i < n; i++) { const j = (i + 1) % n
    k.C.quad(on(P, ...a[i], 0.18), on(P, ...b[i], 0.18), on(P, ...b[j], 0.18), on(P, ...a[j], 0.18)); k.C.quad(on(P, ...b[i], 0.18), on(P, ...b[i], 0), on(P, ...b[j], 0), on(P, ...b[j], 0.18)); k.C.quad(on(P, ...a[i], 0), on(P, ...a[i], 0.18), on(P, ...a[j], 0.18), on(P, ...a[j], 0)) }
  if (!garland) return
  const H = (x: number, y: number): P2[] => [[u - x - 0.14, z + 0.12], ...arc(u, x, z + 0.16, 4, y / x).slice(1, -1), [u + x + 0.14, z + 0.12]]
  strip(k.C, P, H(rx + 0.28, rz + 0.26), H(rx + 0.46, rz + 0.5), 0, 0.26)
  const g = (d: number, w: number): P2[] => [[u - rx - 0.3 - w, z - 0.05], [u - rx * 0.6, z - rz * 1.1 - 0.1 - d], [u + rx * 0.6, z - rz * 1.1 - 0.1 - d], [u + rx + 0.3 + w, z - 0.05]]; strip(k.C, P, g(0.2, 0.16), g(0, 0), 0, 0.14, false)
}
/** A scroll-shaped attic pilaster: thin above, swelling to its foot. */
function scroll(k: K, P: Plane, u: number, w: number, z0: number, z1: number, fine: boolean) {
  if (!fine) { pane(k.C, P, u - w / 2, u + w / 2, z0, z1, 0.08); return }
  const prof: [number, number][] = [[0.42, z0], [0.4, z0 + 0.35], [0.18, z0 + (z1 - z0) * 0.6], [0.24, z1]], a = u - w / 2, b = u + w / 2
  for (let i = 0; i < 3; i++) { const [d0, y0] = prof[i], [d1, y1] = prof[i + 1]
    k.C.quad(on(P, a, y0, d0), on(P, b, y0, d0), on(P, b, y1, d1), on(P, a, y1, d1)); k.C.quad(on(P, a, y0), on(P, a, y0, d0), on(P, a, y1, d1), on(P, a, y1)); k.C.quad(on(P, b, y0, d0), on(P, b, y0), on(P, b, y1), on(P, b, y1, d1)) }
}
function lantern(k: K, P: Plane, u: number, z: number) {
  const c = on(P, u, 0, 0.45), at: P2 = [c[0], c[1]]
  block(k.I, P, u - 0.05, u + 0.05, z - 0.42, z - 0.3, 0, 0.5); lathe(k.L, at, [[0.1, z - 0.3], [0.2, z + 0.24]], 4); lathe(k.I, at, [[0.1, z - 0.3], [0.28, z + 0.22], [0.1, z + 0.44], [0, z + 0.66]].slice(1) as P2[], 4)
}

// ---------------------------------------------------------------- orders and storeys shared by the main block
const L = 3.5, E = 10.25
/** Architrave, turquoise frieze and cornice along a path. */
function entablature(k: K, path: P2[], fine: boolean, e = E, ends = true) {
  if (!fine) { band(k.C, path, [[0.02, e - 0.75], [0.66, e]], ends); return }
  band(k.C, path, [[0, e - 1.38], [0.14, e - 1.3], [0.02, e - 1.06]], ends)
  band(k.T, path, [[0.03, e - 1.1], [0.03, e - 0.68]], ends)
  band(k.C, path, [[0.02, e - 0.7], [0.24, e - 0.48], [0.66, e - 0.2], [0.66, e]], ends)
}
/** The tin flashing that slopes back from a cornice's edge. */
const flash = (k: K, path: P2[], e = E, back = -0.35) => band(k.R, path, [[0.66, e], [back, e + 0.24]], false)
/** The underside of an entablature that breaks forward over columns. */
const soffit = (k: K, P: Plane, u0: number, u1: number, d: number, z: number) => k.C.quad(on(P, u0, z, 0), on(P, u1, z, 0), on(P, u1, z, d), on(P, u0, z, d))

/** The rusticated ground floor along a path; `wins` by segment. */
function base(k: K, path: P2[], wins: Record<number, Win[]>, fine: boolean, o: { plain?: boolean; top?: number; flush?: boolean } = {}) {
  const top = o.top ?? L
  for (let i = 0; i < path.length - 1; i++) {
    const P = pl(path[i], path[i + 1]), l = dist(path[i], path[i + 1]), w = (wins[i] ?? []).sort((a, b) => a.u - b.u)
    storey(k, k.C, P, 0, l, fine && !o.flush ? 0.1 : 0.28, top - 0.6, w, fine)
    if (!fine || o.plain) continue
    const back = path[i][1] > 44 && path[i + 1][1] > 44
    if (l < 1.2) { if (l > 0.5) for (const z of [0.3, 1.38]) block(k.C, P, 0, l, z, z + 0.98, 0, 0.07, false); continue }
    for (const [z0, z1] of back ? [[0.62, 2.08]] : [[0.62, 1.3], [1.4, 2.08], [2.34, 2.52]]) {
      if (z0 > 2.2) { if (w.length && !w[0].door) { block(k.C, P, 0, l, z0, z1, 0, 0.07, false); continue } }
      let u = 0
      for (const q of [...w, null]) {
        const g = q ? SIZE[q.kind][0] / 2 + 0.2 + (q.door ? 0.05 : 0) : 0, e = q ? q.u - g : l
        if (e - u > 0.3) block(k.C, P, u, e, z0, z1, 0, 0.07)
        u = q ? q.u + g : l
      }
    }
  }
  band(k.G, path, fine && !o.flush ? [[0.14, B], [0.14, 0.24], [0, 0.3]] : [[0, B], [0, 0.28]], false)
  band(k.C, path, fine ? [[0, top - 0.66], [0.12, top - 0.58], [0.14, top - 0.34], [0.32, top - 0.1]] : [[0, top - 0.6], [0.32, top - 0.1]], false)
  band(k.R, path, [[0.32, top - 0.1], [-0.14, top + 0.06]], false)
}

// ---------------------------------------------------------------- a corner pavilion, in the place of the one right of the court
const PW = 17.7, PX = 27.9 // its front wall and the axis of its window
function pavilion(k: K, fine: boolean, garden: boolean) {
  const back = garden ? 23.7 : 27.6, X0 = 22.9, X1 = 31.9, pairs: P2[] = [[25.05, 26.8], [29.0, 30.75]]
  // ground floor with the porch under the balcony
  const path: P2[] = [[X0 - 0.1, back], [X0 - 0.1, PW - 0.1], [24.9, PW - 0.1], [24.9, 16.5], [30.9, 16.5], [30.9, PW - 0.1], [X1 + 0.1, PW - 0.1], ...(garden ? [] : [[X1 + 0.1, 42.4]] as P2[])]
  base(k, path, garden ? {} : { 0: [{ u: 3.3, kind: 'base' }] }, fine)
  const FP = pl([26.1, 16.5], [29.7, 16.5])
  if (!garden) {
    if (fine) { block(k.C, FP, 0.95, 2.65, 0.3, 2.95, 0.06, 0.2); door(k, FP, 1.8, 1.25, 0.3, 2.72, 0.2); lantern(k, FP, 0.45, 2.3); lantern(k, FP, 3.15, 2.3) } else { pane(k.B, FP, 1.17, 2.43, 0.3, 2.7, 0.09) }
    step(k, FP, 0.7, 2.9, 0.14, 1.0)
  }
  k.R.quad([24.6, 16.2, L - 0.1], [31.2, 16.2, L - 0.1], [31.2, PW, L + 0.1], [24.6, PW, L + 0.1]); prism(k.C, [[26.05, 16.3], [29.75, 16.3], [29.75, PW], [26.05, PW]], L - 0.1, L + 0.12)
  // upper floor
  const S = pl([X0, back], [X0, PW]), F = pl([X0, PW], [X1, PW]), q = (x: number) => x - X0
  storey(k, k.T, S, 0, back - PW, L - 0.1, E - 0.1, [garden ? { u: back - 21.6, kind: 'hood', blind: true } : { u: 3.3, kind: 'hood' }], fine)
  storey(k, k.T, F, 0, X1 - X0, L - 0.1, E + 0.1, [{ u: q(PX), kind: 'arch' }], fine)
  if (garden) pane(k.T, pl([X1, PW], [X1, 27.5]), 0, 27.5 - PW, 8.6, E, 0)
  const z1 = fine ? E - 1.38 : E - 0.75
  for (const [a, b] of pairs) for (const x of [a + 0.42, b - 0.42]) column(k, [x, 17.38], L, z1, 0.29, fine, [0, -1])
  pilaster(k, F, 0, 0.82, L, z1, fine); pilaster(k, F, X1 - X0 - 0.82, X1 - X0, L, z1, fine); pilaster(k, S, back - PW - 0.9, back - PW, L, z1, fine)
  const p1: P2[] = [[X0, back], [X0, PW], [pairs[0][0], PW], [pairs[0][0], 16.95], [pairs[0][1], 16.95], [pairs[0][1], PW]], p2: P2[] = [[pairs[1][0], PW], [pairs[1][0], 16.95], [pairs[1][1], 16.95], [pairs[1][1], PW], [X1, PW], ...(garden ? [[X1, 27.5]] : [[X1, 42.4]]) as P2[]]
  const whole: P2[] = [...p1.slice(0, 4), ...p2.slice(2)]
  for (const p of fine ? [p1, p2] : [whole]) { entablature(k, p, fine); flash(k, p) }
  if (!fine) { soffit(k, F, q(26.8), q(29.0), PW - 16.95, z1); k.R.quad([24.6, 16.5, E + 0.06], [31.2, 16.5, E + 0.06], [31.2, 18, E + 0.3], [24.6, 18, E + 0.3]) }
  for (const [a, b] of pairs) { soffit(k, F, q(a), q(b), PW - 16.95, z1); k.R.quad([a, 16.9, E + 0.12], [b, 16.9, E + 0.12], [b, PW + 0.3, E + 0.3], [a, PW + 0.3, E + 0.3]) }
  // balcony
  const bz = L + 0.1
  if (!garden) { const o: Bal = { h: 0.86, gap: 0.3, round: true, post: 0.26, urn: 0.85, rail: k.W }; balustrade(k, [26.35, 16.62], [29.45, 16.62], bz, o, fine); if (fine) for (const x of [26.35, 29.45]) bar(k.C, [x, 16.88], [x, PW], [bz, bz + 0.86], [bz, bz + 0.86], 0.12) }
  else if (!fine) { /* the iron balcony is in the detail model only */ }
  else { const r: [P2, P2][] = [[[26.35, PW], [26.35, 16.5]], [[26.35, 16.5], [29.45, 16.5]], [[29.45, 16.5], [29.45, PW]]]; for (const [a, b] of r) { bar(k.I, a, b, [bz + 0.9, bz + 0.98], [bz + 0.9, bz + 0.98], 0.05); if (!fine) continue; bar(k.I, a, b, [bz + 0.08, bz + 0.14], [bz + 0.08, bz + 0.14], 0.04); const n = Math.round(dist(a, b) / 0.3); for (let i = 0; i <= n; i++) { const t = i / n; lathe(k.I, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [[0.04, bz], [0.04, bz + 0.92]], 3) } } }
  k.R.quad([26.6, PW - 0.02, E + 0.06], [29.2, PW - 0.02, E + 0.06], [29.2, PW + 0.4, E + 0.2], [26.6, PW + 0.4, E + 0.2])
  // attic storey
  const a0 = E + 0.1, a1 = 12.3, aY = PW + 0.1, aB = 21.9, A = pl([23.1, aY], [31.7, aY]), AS = pl([23.1, aB], [23.1, aY]), AE = pl([31.7, aY], [31.7, aB]), AN = pl([31.7, aB], [23.1, aB]), w = 8.6, d = aB - aY
  pane(k.T, A, 0, w, a0, a1, 0); pane(k.T, AS, 0, d, a0, a1, 0); pane(k.T, AE, 0, d, a0, a1, 0); pane(k.T, AN, 0, w, a0, a1, 0)
  const ring: P2[] = [[23.1, aB], [23.1, aY], [31.7, aY], [31.7, aB], [23.1, aB]]
  band(k.C, ring, fine ? [[0, a1 - 0.12], [0.3, a1 - 0.02], [0.34, a1 + 0.12], [0.5, a1 + 0.2], [0.5, a1 + 0.3]] : [[0.05, a1 - 0.1], [0.45, a1 + 0.3]], false)
  if (!fine) { const o = [[22.6, aY - 0.5], [32.2, aY - 0.5], [32.2, aB + 0.5], [22.6, aB + 0.5]].map(([x, y]) => [x, y, a1 + 0.3] as V3), c: V3 = [27.4, (aY + aB) / 2, a1 + 0.9]; for (let i = 0; i < 4; i++) k.R.tri(o[i], o[(i + 1) % 4], c) } else hipRoof(k.R, [22.6, 32.2, aY - 0.5, aB + 0.5], a1 + 0.3, [24.4, 30.4, aY + 1.3, aB - 1.3], a1 + 0.72, 0.05)
  const u = (x: number) => x - 23.1
  for (const x of fine ? [25.5, 26.35, 29.45, 30.3] : [25.9, 29.9]) scroll(k, A, u(x), fine ? 0.42 : 0.95, a0 + 0.08, a1, fine)
  if (fine) scroll(k, AS, d - 0.35, 0.42, a0 + 0.08, a1, fine)
  bullseye(k, A, u(PX), 11.3, 0.56, 0.48, fine, false); if (fine) bullseye(k, AS, d / 2, 11.3, 0.42, 0.44, fine, garden, false)
  // its balustrade, the two sweeps and the vases
  const r0 = a1 + 0.42, pz = r0 + 1.55
  if (fine) balustrade(k, [25.5, 18.5], [30.3, 18.5], r0 + 0.1, { h: 1.1, gap: 0.42, round: true, ends: [false, false], post: 0.4 }, fine); else bar(k.W, [25.5, 18.5], [30.3, 18.5], [r0, r0 + 1.3], [r0, r0 + 1.3], 0.13, false)
  for (const [x, e, t] of [[25.5, -1, 23.55], [30.3, 1, 31.25]] as const) {
    if (!fine) { prism(k.C, rect(x - 0.42, x + 0.42, 18.15, 19.0), r0 - 0.1, pz, false, k.W); urn(k, [x, 18.57], pz, 0.95, fine); bar(k.C, [x + e * 0.4, 18.5], [t, 18.5], [r0 - 0.1, r0 + 1.0], [r0 - 0.1, r0 + 0.25], 0.14, false); const q = ([[-e, -0.1], [e, -0.1], [e, 0.25], [-e, 0.25]] as P2[]).map(([v, h]): V3 => [t, 18.5 + v * 0.14, r0 + h]); k.C.quad(q[0], q[1], q[2], q[3]); continue }
    prism(k.C, rect(x - 0.42, x + 0.42, 18.15, 19.0), r0 - 0.25, pz - (fine ? 0.14 : 0), false, fine ? k.C : k.W)
    if (fine) { prism(k.W, rect(x - 0.5, x + 0.5, 18.07, 19.08), pz - 0.14, pz, true); plate(k.T, pl([x - 1, 18.15], [x + 1, 18.15]), [[0.84, r0 + 0.5], [1.16, r0 + 0.5], [1.16, r0 + 1.05], [0.84, r0 + 1.05]], 0, 0.06) }
    urn(k, [x, 18.57], pz, 0.95, fine)
    const P = pl([0, 18.45], [1, 18.45]), xs = [x + e * 0.3, x + e * 0.65, x + e * 1.15, t], zs = [r0 + 1.3, r0 + 0.75, r0 + 0.45, r0 + 0.36]
    let lo: P2[] = xs.map((v) => [v, r0 - 0.25]), hi: P2[] = xs.map((v, i) => [v, zs[i]]); if (e < 0) { lo = lo.reverse(); hi = hi.reverse() }
    strip(k.C, P, lo, hi, -0.25, 0); const Q = pl([1, 18.7], [0, 18.7]); strip(k.C, Q, lo.map(([v, z]) => [1 - v, z] as P2).reverse(), hi.map(([v, z]) => [1 - v, z] as P2).reverse(), -0.01, 0)
    prism(k.C, rect(t - 0.28, t + 0.28, 18.2, 18.8), r0 - 0.3, r0 + 0.5); urn(k, [t, 18.5], r0 + 0.5, 0.9, fine)
  }
}
function door(k: K, P: Plane, u: number, w: number, z0: number, z1: number, d: number) {
  const r = w / 2, m = z0 + (z1 - z0) * 0.48
  for (const s of [-1, 1]) { const a = u + (s < 0 ? -r : 0.03), b = u + (s < 0 ? -0.03 : r); block(k.D, P, a, b, z0, z1, d, d + 0.1); block(k.D, P, a + 0.12, b - 0.12, z0 + 0.2, m - 0.1, d + 0.1, d + 0.16); pane(k.GL, P, a + 0.12, b - 0.12, m, z1 - 0.15, d + 0.17) }
}
const step = (k: K, P: Plane, u0: number, u1: number, z: number, d: number) => block(k.G, P, u0, u1, B, z, 0, d)

const over = (a: P2, b: P2, m = 0.07): [P2, P2] => { const l = dist(a, b), x = ((b[0] - a[0]) * m) / l, y = ((b[1] - a[1]) * m) / l; return [[a[0] - x, a[1] - y], [b[0] + x, b[1] + y]] }
const SY = 55.7 // the terrace's balustrade
// ---------------------------------------------------------------- half of the main block
function half(k: K, fine: boolean) {
  // court front: risalit, five bays, pavilion, flank
  const CF: P2[] = [[0, 23.5], [2.45, 23.5], [2.45, 24.0], [3.35, 24.0], [3.35, 24.8], [4.95, 24.8], [4.95, 24.2], [6.7, 24.2], [6.7, 27.5], [22.8, 27.5]]
  const bays = [0, 1, 2, 3, 4].map((i) => 7.95 + 3.28 * i)
  base(k, CF, { 4: [{ u: 0.8, kind: 'base' }], 8: bays.map((x) => ({ u: x - 6.7, kind: 'base' as const })) }, fine)
  const M = pl([6.6, 27.6], [22.9, 27.6]), R = pl([0, 24.9], [6.6, 24.9])
  storey(k, k.T, M, 0, 16.3, L - 0.1, E - 0.1, bays.map((x) => ({ u: x - 6.6, kind: 'hood' as const })), fine)
  storey(k, k.T, R, 1.2, 6.6, L - 0.1, E + 0.05, [{ u: 4.15, kind: 'hood' }], fine)
  pane(k.T, pl([31.89, 42.4], [31.4, 42.4]), 0, 0.49, 8.5, E + 0.02, 0)
  pane(k.T, pl([6.6, 24.9], [6.6, 27.6]), 0, 2.7, L - 0.1, E, 0)
  const z1 = fine ? E - 1.38 : E - 0.75
  for (const x of [1.95, 2.8]) column(k, [x, 24.42], L, z1, 0.28, fine, [0, -1])
  for (const x of [5.4, 6.2]) column(k, [x, 24.62], L, z1, 0.28, fine, [0, -1])
  const p0: P2[] = [[1.5, 24.9], [1.5, 24.0], [3.25, 24.0], [3.25, 24.9], [4.98, 24.9], [4.98, 24.25], [6.62, 24.25], [6.62, 27.6], [22.9, 27.6]]
  entablature(k, p0, fine); soffit(k, R, 1.5, 3.25, 0.9, z1); soffit(k, R, 4.98, 6.62, 0.65, z1)
  flash(k, p0); k.R.quad([1.5, 23.9, E + 0.1], [3.25, 23.9, E + 0.1], [3.25, 25, E + 0.2], [1.5, 25, E + 0.2]); k.R.quad([4.98, 24.25, E + 0.1], [6.62, 24.25, E + 0.1], [6.62, 25, E + 0.2], [4.98, 25, E + 0.2])
  // attic of the risalit with its scrolls, oval and balustrade
  const A = pl([0, 25.0], [6.5, 25.0]), a0 = E + 0.1, a1 = 12.55
  pane(k.T, A, 0, 6.5, a0, a1, 0)
  const top: P2[] = [[0, 25.0], [6.5, 25.0], [6.5, 40.6], [7.4, 40.6], [7.4, 52.2], [0, 52.2]]
  band(k.C, top, fine ? [[0, a1 - 0.1], [0.28, a1], [0.32, a1 + 0.14], [0.5, a1 + 0.22], [0.5, a1 + 0.34]] : [[0.02, a1 - 0.1], [0.5, a1 + 0.34]], false)
  pane(k.C, pl([6.5, 25.0], [6.5, 40.6]), 0, 15.6, a0 - 0.6, a1, 0); pane(k.C, pl([6.5, 40.6], [7.47, 40.6]), 0, 0.97, a0, a1, 0); pane(k.T, pl([7.47, 40.6], [7.47, 52.2]), 0, 11.6, a0 - 0.6, a1, 0)
  if (fine) { for (const x of [5.42, 6.15]) scroll(k, A, x, 0.44, a0 + 0.06, a1, fine); scroll(k, pl([6.5, 25.0], [6.5, 40]), 0.4, 0.44, a0 + 0.06, a1, fine) } else scroll(k, A, 5.8, 1.1, a0 + 0.06, a1, fine)
  bullseye(k, A, 4.1, 11.35, 0.68, 0.5, fine, false)
  const at = a1 + 0.34
  k.R.quad([2.6, 25.6, at + 0.1], [6.2, 25.6, at + 0.1], [6.2, 27.4, at + 0.1], [2.6, 27.4, at + 0.1])
  const edge = out(top, 0.5), inn = out(top, -0.75)
  for (let i = 0; i < 4; i++) k.R.quad([...edge[i], at], [...edge[i + 1], at], [...inn[i + 1], at + 0.16], [...inn[i], at + 0.16])
  // the gable over the centre and the long roof behind it
  const gz = (x: number) => 15.5 - 0.3 * x, GP = pl([0, 25.15], [6, 25.15])
  const gab: P2[] = [[0, at], [2.85, at], [2.85, gz(2.85) - 0.25], [0, gz(0) - 0.25]]
  plate(k.T, GP, gab, -2.12, 0, k.C)
  if (fine) { strip(k.C, GP, [[0, gz(0) - 0.42], [3.2, gz(3.2) - 0.42]], [[0, gz(0) - 0.06], [3.2, gz(3.2) - 0.06]], -1.95, 0.42, false); k.C.quad([3.2, 24.73, gz(3.2) - 0.42], [3.2, 27.1, gz(3.2) - 0.42], [3.2, 27.1, gz(3.2) - 0.06], [3.2, 24.73, gz(3.2) - 0.06]); block(k.C, GP, 2.2, 2.9, at, 14.45, 0, 0.16); block(k.C, GP, 0, 2.95, at, at + 0.22, 0, 0.14, true) }
  else strip(k.C, GP, [[0, gz(0) - 0.42], [3.2, gz(3.2) - 0.42]], [[0, gz(0) - 0.06], [3.2, gz(3.2) - 0.06]], 0, 0.35)
  k.R.quad([0, 24.68, gz(0)], [3.3, 24.68, gz(3.3)], [3.3, 43.6, gz(3.3)], [0, 45.5, gz(0)]); strip(k.R, pl([0, 24.68], [1, 24.68]), [[0, gz(0) - 0.07], [3.3, gz(3.3) - 0.07]], [[0, gz(0)], [3.3, gz(3.3)]], -2.55, 0)
  k.R.quad([3.3, 24.68, gz(3.3) - 0.08], [3.3, 27.2, gz(3.3) - 0.08], [3.3, 27.2, gz(3.3)], [3.3, 24.68, gz(3.3)]);
  k.R.quad([3.3, 27.2, gz(3.3)], [6.1, 27.2, gz(6.1)], [6.1, 42.4, gz(6.1)], [3.3, 43.6, gz(3.3)]); k.C.quad([2.8, 27.2, at], [6.1, 27.2, at], [6.1, 27.2, gz(6.1)], [2.8, 27.2, gz(2.8)]); k.C.quad([6.1, 27.2, at], [6.1, 40.6, at], [6.1, 40.6, gz(6.1)], [6.1, 27.2, gz(6.1)])
  for (const [a, b] of [[[6.1, 42.4], [3.3, 43.6]], [[3.3, 43.6], [0, 45.5]]] as [P2, P2][]) k.R.quad([...a, at], [...b, at], [...b, gz(b[0])], [...a, gz(a[0])]); k.R.quad([6.1, 40.6, at], [6.1, 42.4, at], [6.1, 42.4, gz(6.1)], [6.1, 40.6, gz(6.1)])
  k.C.quad([31.4, 41, 9.2], [31.4, 45.4, 9.2], [31.4, 45.4, 10.52], [31.4, 41, 10.52]); k.C.quad([31.4, 42.5, 10.28], [31.4, 43.7, 10.28], [32.4, 43.7, 10.28], [32.4, 42.5, 10.28]) // a wall inside the roof, above the park wing
  // the garden part's hipped roof
  k.R.quad([6.9, 40.2, at + 0.1], [6.9, 52.0, at + 0.1], [2.2, 47.4, 15.3], [2.2, 44.5, 15.3]); k.R.quad([6.9, 52.0, at + 0.1], [0, 52.0, at + 0.1], [0, 47.4, 15.3], [2.2, 47.4, 15.3]); k.R.quad([0, 44.5, 15.3], [2.2, 44.5, 15.3], [2.2, 47.4, 15.3], [0, 47.4, 15.3]); k.R.quad([0, 40.2, at + 0.1], [6.9, 40.2, at + 0.1], [2.2, 44.5, 15.3], [0, 44.5, 15.3])
  const ra: Bal = { h: 1.15, gap: 0.55, post: 0.36, urn: 0.85 }
  balustrade(k, [2.9, 25.35], [6.15, 25.35], at + 0.05, { ...ra, gap: 0.45, round: true, ends: [false, true] }, fine)
  balustrade(k, [6.15, 25.35], [6.15, 40.9], at + 0.05, { ...ra, gap: 0.75, posts: 4, ends: [false, true] }, fine)
  balustrade(k, [7.0, 40.9], [7.0, 51.78], at + 0.05, { ...ra, gap: 0.75, posts: 2, ends: [true, true] }, fine)
  // main roof: two arms and the long body, all at one slope
  for (const z of [E + 0.24]) k.R.quad([7.3, 44.4, z + 0.16], [11.95, 44.4, z + 0.16], [11.95, 52.2, z], [7.3, 52.2, z])
  const s = (q: number) => E + 0.04 + q * 0.23
  const body = (x0: number, x1: number, y0: number, y1: number, along: 'x' | 'y', h0: number, h1: number, e = s(0)) => {
    const hw = (along === 'x' ? y1 - y0 : x1 - x0) / 2, zt = e + hw * 0.23, c: V3[] = [[x0, y0, e], [x1, y0, e], [x1, y1, e], [x0, y1, e]]
    const a: V3 = along === 'x' ? [x0 + h0, (y0 + y1) / 2, zt] : [(x0 + x1) / 2, y0 + h0, zt], b: V3 = along === 'x' ? [x1 - h1, (y0 + y1) / 2, zt] : [(x0 + x1) / 2, y1 - h1, zt]
    if (along === 'x') { k.R.quad(c[0], c[1], b, a); k.R.quad(c[2], c[3], a, b); if (h1 > 0) k.R.tri(c[1], c[2], b); if (h0 > 0) k.R.tri(c[3], c[0], a) }
    else { k.R.quad(c[1], c[2], b, a); k.R.quad(c[3], c[0], a, b); if (h0 > 0) k.R.tri(c[0], c[1], a); if (h1 > 0) k.R.tri(c[2], c[3], b) }
  }
  body(6.4, 32.56, 27.3, 46.86, 'x', 0, 9.96); body(22.24, 32.56, 21, 34, 'y', 0, 0); body(21.94, 32.2, 40, 48.6, 'y', 0, 0)
  // balustrade of the court front, set back on the roof
  const bz = E + 0.28
  const bb: Bal = { h: 0.95, gap: 0.72, post: 0.26, urn: 0.62 }
  balustrade(k, [6.9, 28.1], [23.3, 28.1], bz, { ...bb, posts: 4, ends: [false, true] }, fine); balustrade(k, [23.3, 28.1], [23.3, 22.2], bz, { ...bb, ends: [false, true] }, fine)
  // flank of the main block
  const FL = pl([31.9, PW], [31.9, 42.4])
  storey(k, k.T, FL, 0, 42.4 - PW, L - 0.1, E - 0.1, [24.5, 30.6, 33.9, 37.2, 40.3].map((y) => ({ u: y - PW, kind: 'wing' as const, plain: !fine })), fine)
  pilaster(k, FL, 0, 0.9, L, z1, fine); pilaster(k, FL, 9.6, 10.15, L, z1, fine)
  pavilion(k, fine, false)
  const g = kit(fine); pavilion(g, fine, true); add(g, k, (x, y, z) => [x - 0.35, 69.9 - y, z], true)
  // garden side: three bays set back, then the risalit's side
  const gb = [13.5, 17.2, 20.9], GB: P2[] = [[22.65, 46.3], [11.95, 46.3], [11.95, 52.4]]
  base(k, [[22.65, 46.3], [12.05, 46.3], [12.05, 52.4], [7.6, 52.4]], { 0: gb.map((x) => ({ u: 22.65 - x, kind: 'base' as const })) }, fine)
  storey(k, k.T, pl([22.55, 46.2], [11.95, 46.2]), 0, 10.6, L - 0.1, E - 0.1, gb.map((x) => ({ u: 22.55 - x, kind: 'hood' as const })), fine)
  entablature(k, [[22.55, 46.2], [11.95, 46.2], [11.95, 52.3], [10.1, 52.3]], fine, E, false)
  const RS = pl([11.95, 46.2], [11.95, 52.3]), RF = pl([11.95, 52.3], [0, 52.3]), v = (x: number) => 11.95 - x
  storey(k, k.T, RS, 0, 6.1, L - 0.1, E - 0.1, [{ u: 2.35, kind: 'arch', blind: true, sill: 4.6 }], fine)
  storey(k, k.T, RF, 0, 10.65, L - 0.1, E + 0.1, [{ u: v(8.85), kind: 'arch', sill: 4.6 }, { u: v(4.42), kind: 'arch' }], fine)
  pilaster(k, RS, 4.1, 4.85, L, z1, fine); pilaster(k, RS, 5.3, 6.1, L, z1, fine); pilaster(k, RF, 0, 0.75, L, z1, fine); pilaster(k, RF, 1.05, 1.8, L, z1, fine)
  for (const x of [1.75, 2.62, 6.2, 7.07]) column(k, [x, 52.62], L, z1, 0.31, fine, [0, 1])
  const gp: P2[] = [[10.1, 52.3], [7.55, 52.3], [7.55, 53.05], [5.72, 53.05], [5.72, 52.3], [3.1, 52.3], [3.1, 53.05], [1.27, 53.05], [1.27, 52.3]]
  entablature(k, gp, fine); flash(k, [[22.55, 46.2], [11.95, 46.2], [11.95, 52.3], ...gp.slice(1)])
  for (const [a, b] of [[7.55, 5.72], [3.1, 1.27]]) { soffit(k, RF, v(a), v(b), 0.75, z1); k.R.quad([a, 53.1, E + 0.12], [b, 53.1, E + 0.12], [b, 52, E + 0.3], [a, 52, E + 0.3]) }
  // its low side parapet with the concave sweep, then the high attic
  const pz = 11.35, PP = pl([11.75, 52.1], [7.4, 52.1]), sw: P2[] = !fine ? [[0.2, pz], [2.9, pz + 0.3], [4.35, 12.9]] : [[0.2, pz], [1.7, pz + 0.05], [2.9, pz + 0.3], [3.75, pz + 0.85], [4.35, 12.9]]
  strip(k.T, PP, sw.map(([x]) => [x, a0] as P2), sw, -0.3, 0, false); const PQ = pl([7.4, 51.8], [11.75, 51.8]); for (let i = 0; i < sw.length - 1; i++) { const [a, za] = sw[i], [b, zb] = sw[i + 1]; k.C.quad(on(PQ, 4.35 - b, a0), on(PQ, 4.35 - a, a0), on(PQ, 4.35 - a, za), on(PQ, 4.35 - b, zb)) }
  if (fine) { strip(k.C, PP, [[1.9, a0], [4.28, a0]], [[1.9, pz - 0.15], [4.28, pz - 0.15]], 0, 0.07); for (const [a, b] of [[2.05, 2.9], [3.05, 3.35], [3.5, 4.25]]) plate(k.T, PP, [[a, a0 + 0.3], [b, a0 + 0.3], [b, pz - 0.4], [a, pz - 0.4]], 0.07, 0.13); const r = sw.map(([x, z]) => [x, z + 0.02] as P2); strip(k.R, PP, r, r.map(([x, z]) => [x, z + 0.07] as P2), -0.34, 0.08) }
  for (const x of [11.35, 10.35]) { post(k, [x, 51.82], a0 - 0.1, 11.95, 0.4, fine, [[0, 1]]); urn(k, [x, 51.82], 11.93, 0.75, fine) }
  balustrade(k, [11.5, 51.4], [11.5, 46.9], bz, { ...bb, posts: 1, ends: [false, true] }, fine); balustrade(k, [11.5, 46.9], [11.5, 45.7], bz - 0.34, { ...bb, h: 1.29, ends: [false, true] }, fine)
  balustrade(k, [22.05, 45.7], [11.5, 45.7], bz, { ...bb, posts: 2, ends: [true, false] }, fine); balustrade(k, [22.05, 45.7], [22.05, 47.8], bz - 0.34, { ...bb, h: 1.29, ends: [false, true] }, fine)
  const GA = pl([7.4, 52.2], [0, 52.2]), w = (x: number) => 7.4 - x
  pane(k.T, GA, -0.07, 7.4, a0, 12.92, 0)
  k.R.quad([7.9, 52.7, at], [0, 52.7, at], [0, 51.6, at + 0.18], [7.9, 51.6, at + 0.18])
  for (const x of fine ? [7.05, 6.3] : [6.7]) scroll(k, GA, w(x), fine ? 0.48 : 1.1, a0 + 0.06, a1, fine)
  bullseye(k, GA, w(4.42), 11.45, 0.68, 0.52, fine, true)
  balustrade(k, [6.72, 51.78], [2.13, 51.78], at + 0.05, { ...ra, h: 1.3, gap: 0.42, round: true, ends: [false, true] }, fine)
  // terrace, arcade and the stair
  const TY = 56, AP = pl([7.6, TY], [0, TY]), t = (x: number) => 7.6 - x, f0 = L - 0.04
  const arches: Hole[] = [{ u: t(4.4), w: 2.25, sill: 0, top: 2.65, head: 'low', fill: k.H, depth: 3.4 }]
  if (fine) wall(k.C, AP, 0, 6.48, B, L - 0.1, arches, true, 8); else { pane(k.C, AP, 0, 7.6, B, L - 0.1, 0); pane(k.B, AP, t(5.5), t(3.3), G, 2.5, 0.07) }
  if (fine) { // piers, courses and the vaulted passage
    pane(k.GL, AP, t(4.95), t(3.85), 0.72, 2.0, -3.3); block(k.C, AP, t(5.1), t(3.7), 0.6, 0.72, -3.4, -3.2)
    for (const [a, b] of [[7.6, 5.75], [3.05, 1.35]]) { block(k.C, AP, t(a), t(b), G, 0.75, 0, 0.16); for (const z of [0.85, 1.3, 1.75, 2.2]) block(k.C, AP, t(a), t(b), z, z + 0.38, 0, 0.08) }
    strip(k.C, AP, arcLow(t(4.4), 2.25, 2.65, 0.02), arcLow(t(4.4), 2.25, 2.65, 0.26), 0, 0.12); plate(k.C, AP, [[t(4.4) - 0.2, 2.6], [t(4.4) + 0.2, 2.6], [t(4.4) + 0.28, 3.3], [t(4.4) - 0.28, 3.3]], 0, 0.2)
  }
  band(k.C, [[7.6, 52.4], [7.6, TY], [0, TY]].map((q, i) => (i ? q : [7.6, 53.0])) as P2[], fine ? [[0, L - 0.5], [0.2, L - 0.42], [0.26, L - 0.16]] : [[0, L - 0.4], [0.24, L - 0.16]], false)
  prism(k.R, rect(0, 7.86, 52.3, TY + 0.26), L - 0.16, f0)
  const LZ = 1.68, X0 = 7.6, X1 = 11.3, N = 7, T2: P2 = [52.3, TY], T1: P2 = [TY - 0.1, 58.1]
  const C0: P2 = [X1, 53.9], RR = 4.2, na = fine ? 8 : 4, drum: P2[] = [[X1, 53.9 - RR], ...Array.from({ length: na - 1 }, (_, i) => { const a = -Math.PI / 2 + ((i + 1) * Math.PI) / na; return [C0[0] + RR * 0.95 * Math.cos(a), C0[1] + RR * Math.sin(a)] as P2 }), [X1, 53.9 + RR]]
  prism(k.C, drum, B, LZ, false, k.G)
  if (fine) { const wp = [...drum] as P2[]; band(k.C, wp, [[0, LZ - 0.42], [0.18, LZ - 0.34], [0.2, LZ - 0.06], [0, LZ - 0.02]], false); band(k.C, wp, [[0.1, B], [0.1, G + 1.0], [0, G + 1.15]], false); band(k.G, wp, [[0.18, B], [0.18, G + 0.22], [0.1, G + 0.26]], false) }
  // flights: the upper one behind, the lower one in front, both climbing from left to right or back
  const flight = (y0: number, y1: number, xa: number, za: number, xb: number, zb: number) => { // from low a to high b
    const n = fine ? N : 2, e = Math.sign(xb - xa)
    for (let i = 0; i < n; i++) { const a = xa + ((xb - xa) * i) / n, b = xa + ((xb - xa) * (i + 1)) / n, z = za + ((zb - za) * (i + 1)) / n, zp = za + ((zb - za) * i) / n
      const t4: V3[] = [[a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z]]; k.G.cap(e > 0 ? t4 : t4.reverse(), true)
      const r4: V3[] = [[a, y1, zp], [a, y0, zp], [a, y0, z], [a, y1, z]]; e > 0 ? k.G.quad(r4[0], r4[1], r4[2], r4[3]) : k.G.quad(r4[1], r4[0], r4[3], r4[2]) }
    const P = pl([Math.max(xa, xb), y1], [Math.min(xa, xb), y1]), u = (x: number) => Math.max(xa, xb) - x, lo = Math.min(u(xa), u(xb)), hi = Math.max(u(xa), u(xb)), zl = u(xa) < u(xb) ? za : zb, zr = u(xa) < u(xb) ? zb : za
    k.C.quad(on(P, lo, B), on(P, hi, B), on(P, hi, zr + (fine ? 0.3 : 0.95)), on(P, lo, zl + (fine ? 0.3 : 0.95)))
  }
  flight(T2[0], T2[1], X1, LZ, X0, f0 - 0.06); flight(T1[0], T1[1], X0 + 0.1, G, X1, LZ)
  k.C.quad([X0 + 0.1, T1[1], B], [X0 + 0.1, T1[0], B], [X0 + 0.1, T1[0], G], [X0 + 0.1, T1[1], G])
  const sb: Bal = { h: 0.95, gap: 0.42, round: true, post: 0.26, rail: k.W, ends: [false, false] }
  balustrade(k, [X1, SY], [X0, SY], LZ + 0.15, { ...sb, curve: true, z1: f0 + 0.1, ends: [false, true] }, fine); balustrade(k, [X1, 57.8], [X0 + 0.5, 57.8], LZ + 0.15, { ...sb, z1: G + 0.3, ends: [false, true] }, fine)
  const tp = (x: number, y: number, z: number) => { if (!fine && !(x > 7 && y > 55 && y < 56)) return; post(k, [x, y], z - 0.1, z + 1.2, 0.33, fine, [[0, 1]]); urn(k, [x, y], z + 1.18, 0.82, fine, true) }
  for (const x of [7.05, 6.2, 2.62, 1.77]) tp(x, SY, f0)
  tp(X1 + 0.1, SY, LZ); tp(X1 + 0.1, 57.8, LZ); tp(C0[0] + RR * 0.9, 53.9, LZ)
  for (const [a, b] of [[5.87, 2.95]]) balustrade(k, [a, SY], [b, SY], f0, sb, fine)
  const dr = out(drum, -0.22); for (let i = 0; i < na; i++) balustrade(k, ...over(dr[i], dr[i + 1]), LZ, { ...sb, gap: 0.5, curve: true }, fine)
  // pedestal and lion
  const LP: P2 = [6.9, 57.25]
  prism(k.C, rect(LP[0] - 0.82, LP[0] + 0.82, LP[1] - 0.85, LP[1] + 0.85), B, 1.3, false, k.W)
  if (fine) { prism(k.G, rect(LP[0] - 0.95, LP[0] + 0.95, LP[1] - 0.98, LP[1] + 0.98), B, G + 0.25); prism(k.W, rect(LP[0] - 0.92, LP[0] + 0.92, LP[1] - 0.95, LP[1] + 0.95), 1.22, 1.36, true); const Q = pl([LP[0] + 0.82, LP[1] + 0.85], [LP[0] - 0.82, LP[1] + 0.85]); for (const a of [0.14, 0.9]) plate(k.T, Q, [[a, 0.2], [a + 0.6, 0.2], [a + 0.6, 0.95], [a, 0.95]], 0, 0.06) }
  lion(k, LP, 1.34, fine)
}
function arcLow(u: number, w: number, top: number, o: number): P2[] { const r = w / 2; return Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1 - i / 8), s = Math.sin(a); return [u + (r + o) * Math.cos(a), top - (1 - s) * r * 0.45 + o * s] as P2 }) }
/** A seated lion looking to the middle, one paw on a ball. */
function lion(k: K, [x, y]: P2, z: number, fine: boolean) {
  if (!fine) return
  const p = k.W, q = (a: number, b: number, c: number): V3 => [x - a, y + b, z + c], n = fine ? 4 : 3
  if (!fine) { limb(p, q(-0.35, 0, 0.3), q(0.3, 0, 1.15), 0.36, 0.34, n); return }
  limb(p, q(-0.35, 0, 0.3), q(0.1, 0, 0.72), 0.34, 0.3, n); limb(p, q(0.22, 0, 0.95), q(0.34, 0, 1.15), 0.33, 0.26, n)
  limb(p, q(0.45, 0, 1.18), q(0.66, 0, 1.12), 0.18, 0.12, n); limb(p, q(0.24, -0.2, 0.05), q(0.2, -0.16, 0.7), 0.1, 0.13, n); limb(p, q(0.62, 0.18, 0.3), q(0.2, 0.17, 0.66), 0.09, 0.13, n)
  limb(p, q(0.64, 0.18, 0.1), q(0.64, 0.18, 0.12), 0.15, 0.15, n); for (const s of [-1, 1]) { limb(p, q(-0.35, s * 0.24, 0.24), q(-0.05, s * 0.28, 0.22), 0.25, 0.16, n); limb(p, q(-0.1, s * 0.3, 0.07), q(0.2, s * 0.3, 0.07), 0.09, 0.09, n) }
}

// ---------------------------------------------------------------- the middle
function centre(k: K, fine: boolean) {
  const C = pl([-3, 24.9], [3, 24.9]), D = pl([3, 52.3], [-3, 52.3])
  storey(k, k.T, C, 1.8, 4.2, L - 0.1, E + 1.9, [{ u: 3, kind: 'arch' }], fine)
  // main door and its porch
  const FP = pl([-2.45, 23.5], [2.45, 23.5])
  if (fine) { block(k.C, FP, 1.35, 3.55, 0.3, 2.98, 0.06, 0.2); door(k, FP, 2.45, 1.6, 0.3, 2.74, 0.2); lantern(k, FP, 0.75, 2.45); lantern(k, FP, 4.15, 2.45) } else pane(k.B, FP, 1.65, 3.25, 0.3, 2.75, 0.09)
  step(k, FP, 0.9, 4, 0.14, 1.1)
  prism(k.R, rect(-2.5, 2.5, 23.4, 24.95), L - 0.1, L + 0.1); for (const s of [-1, 1]) { for (const [p, q, y] of [[2.4, 3.35, 24.05], [3.35, 4.95, 24.72], [4.95, 6.8, 24.15]]) { const a = s > 0 ? p : -q, b = s > 0 ? q : -p; k.R.quad([a, y, L + 0.02], [b, y, L + 0.02], [b, 25, L + 0.08], [a, 25, L + 0.08]) } }
  balustrade(k, [-2.15, 23.75], [2.15, 23.75], L + 0.1, { h: 0.86, gap: 0.3, round: true, post: 0.27, urn: 0.9 }, fine)
  if (fine) for (const x of [-2.15, 2.15]) bar(k.C, [x, 24.0], [x, 24.9], [L + 0.1, L + 0.96], [L + 0.1, L + 0.96], 0.12)
  // the two segmental gables
  for (const [P, hw, z0, rise, d] of [[C, 3.45, E - 0.28, 1.72, 1.25], [D, 3.3, E - 0.2, 1.66, 1.1]] as [Plane, number, number, number, number][]) {
    const n = fine ? 7 : 4, c = (o: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n, a = t * 0.92; return [3 + (hw - o) * (Math.sin(a) / Math.sin(0.92)), z0 + (rise - o * 0.9) * ((Math.cos(a) - Math.cos(0.92)) / (1 - Math.cos(0.92)))] as P2 })
    if (fine) { strip(k.C, P, c(0.45), c(0.2), 0, d - 0.25); strip(k.C, P, c(0.24), c(0.06), -0.13, d); strip(k.R, P, c(0.08), c(0), -0.13, d + 0.06, false) } else strip(k.C, P, c(0.45), c(0), 0, d, false)
    const back = c(0.3); for (let i = 0; i < n; i++) k.T.quad(on(P, back[i][0], E - 0.9, 0.16), on(P, back[i + 1][0], E - 0.9, 0.16), on(P, ...back[i + 1], 0.16), on(P, ...back[i], 0.16))
    k.T.quad(on(P, back[0][0], E - 0.9, 0), on(P, back[n][0], E - 0.9, 0), on(P, back[n][0], E - 0.9, 0.16), on(P, back[0][0], E - 0.9, 0.16))
  }
  storey(k, k.T, D, 1.7, 4.3, L - 0.1, E + 0.1, [{ u: 3, kind: 'arch' }], fine)
  // court: round window in the gable, two reclining figures with the arms between them
  const GP = pl([-3, 25.15], [3, 25.15]); bullseye(k, GP, 3, 13.95, 0.42, 0.42, fine, false, false)
  figures(k, fine)
  // garden: inscription tablet, garland, cartouche with palm branches, the middle of the balustrade
  const a = pl([1.2, 52.14], [-1.2, 52.14])
  if (fine) {
    strip(k.C, D, [[2.1, 10.35], [2.3, 10.05], [3, 9.85], [3.7, 10.05], [3.9, 10.35]], [[2.1, 10.55], [2.35, 10.25], [3, 10.05], [3.65, 10.25], [3.9, 10.55]], 0.16, 0.3); block(k.C, D, 2.5, 3.5, 10.3, 10.75, 0.16, 0.34)
    k.C.tri(on(a, 1.7, 13.1, 0), on(a, 0.7, 13.1, 0), on(a, 1.2, 13.4, 0)); k.C.quad(on(a, 1.8, 12.75, 0), on(a, 0.6, 12.75, 0), on(a, 0.7, 13.1, 0), on(a, 1.7, 13.1, 0)); plate(k.C, a, [[0.75, 11.9], [1.2, 11.75], [1.65, 11.9], [1.85, 12.5], [1.7, 13.1], [1.2, 13.4], [0.7, 13.1], [0.55, 12.5]], 0, 0.62); plate(k.T, a, [[0.9, 12.25], [1.2, 12.1], [1.5, 12.25], [1.5, 12.85], [1.2, 13.0], [0.9, 12.85]], 0.62, 0.7)
    for (const s of [-1, 1]) { const x = (v: number) => 1.2 + s * v, t = (q: P2[]) => plate(k.C, a, q, 0, 0.5); t([[x(0.55), 11.8], [x(0.8), 11.75], [x(1.15), 12.2], [x(1.45), 13.0], [x(1.1), 12.75], [x(0.85), 12.35]]); t([[x(0.7), 11.75], [x(1.3), 11.6], [x(1.55), 11.95], [x(1.05), 12.05]]) }
  } else plate(k.C, a, [[0.2, 11.8], [2.2, 11.8], [2.5, 12.9], [1.2, 13.4], [-0.1, 12.9]], 0, 0.5)
  balustrade(k, [2.13, 51.78], [-2.13, 51.78], 12.94, { h: 1.3, gap: 0.42, round: true, ends: [false, false], post: 0.36 }, fine)
  // arcade: middle arch with the garden door
  const TY = 56, AP = pl([1.12, TY], [-1.12, TY])
  if (fine) {
    const H: Hole = { u: 1.12, w: 2.25, sill: 0, top: 2.65, head: 'low', fill: k.H, depth: 3.4 }; wall(k.C, AP, -0.005, 2.245, B, L - 0.1, [H], true, 8)
    strip(k.C, AP, arcLow(1.12, 2.25, 2.65, 0.02), arcLow(1.12, 2.25, 2.65, 0.26), 0, 0.12); plate(k.C, AP, [[0.92, 2.6], [1.32, 2.6], [1.4, 3.3], [0.84, 3.3]], 0, 0.2)
    door(k, AP, 1.12, 1.5, 0.03, 2.2, -3.4)
  } else pane(k.B, AP, 0.02, 2.22, G, 2.5, 0.07)
  balustrade(k, [1.5, SY], [-1.5, SY], L - 0.04, { h: 0.95, gap: 0.42, round: true, ends: [false, false] }, fine)
  if (fine) for (const x of [-2.2, 2.2]) lantern(k, pl([x + 1, TY], [x - 1, TY]), 1, 2.45)
  lathe(k.W, [0, 27.2], [[fine ? 0.07 : 0.09, 15.2], [0.05, 21.8]], fine ? 6 : 3)
  lathe(k.W, [0, 27.2], [[0.02, 21.7], [0.13, 21.82], [0, 21.97]], 4)
}
/** The white group on the court gable: two reclining women and the shield between them. */
function figures(k: K, fine: boolean) {
  const p = k.W, y = 23.95, n = fine ? 4 : 3
  const P = pl([-1, y + 0.15], [1, y + 0.15])
  plate(p, P, fine ? [[0.55, 11.75], [1, 11.6], [1.45, 11.75], [1.6, 12.4], [1.45, 13.0], [1, 13.25], [0.55, 13.0], [0.4, 12.4]] : [[0.5, 11.7], [1.5, 11.7], [1.6, 12.6], [1, 13.2], [0.4, 12.6]], -0.5, 0.25)
  plate(p, P, [[1, 11.7], [-0.4, 11.35], [-0.6, 11.6], [0.4, 12.1], [1.6, 12.1], [2.6, 11.6], [2.4, 11.35]], -0.6, 0.05)
  if (fine) { limb(p, [0, y - 0.1, 12.2], [0, y - 0.1, 12.55], 0.28, 0.3, 8); lathe(p, [0, y], [[0.16, 13.1], [0.24, 13.3], [0, 13.55]], 6) }
  for (const s of [-1, 1]) {
    const q = (x: number, d: number, z: number): V3 => [s * x, y + d, z]
    limb(p, q(1.0, 0, 11.95), q(0.92, 0, 12.75), 0.3, 0.25, n); if (fine) limb(p, q(0.84, 0, 13.12), q(0.82, 0, 13.24), 0.17, 0.16, n)
    if (fine) limb(p, q(1.1, -0.12, 11.85), q(1.75, -0.2, 11.85), 0.27, 0.2, n); if (fine) limb(p, q(1.75, -0.2, 11.85), q(2.3, -0.1, 11.2), 0.2, 0.13, n)
    if (!fine) continue
    limb(p, q(1.1, 0.12, 11.78), q(1.8, 0.1, 11.55), 0.24, 0.18, n); limb(p, q(1.8, 0.1, 11.55), q(2.55, 0.05, 10.75), 0.17, 0.1, n)
    limb(p, q(1.1, -0.05, 12.75), q(1.6, -0.12, 12.55), 0.11, 0.09, n); limb(p, q(1.6, -0.12, 12.55), q(2.15, -0.1, 12.7), 0.09, 0.07, n); limb(p, q(0.8, -0.1, 12.72), q(0.45, -0.1, 12.6), 0.1, 0.08, n)
    limb(p, q(1.5, 0.2, 11.9), q(2.1, 0.2, 12.45), 0.12, 0.16, 5)
  }
}

// ---------------------------------------------------------------- the garden wings, 9 m high
function gardenWing(k: K, fine: boolean, east: boolean) {
  const X0 = 31.56, X1 = 58.8, Y0 = 42.4, Y1 = 52.3, W = 9.05, xs = Array.from({ length: 8 }, (_, i) => 33.7 + 3.32 * i)
  const ys = [44.6, 47.35, 50.1], south = (east ? [33.6, 36.85, 40.1, 43.35] : [33.6, 36.85, 40.1, 43.35, 46.6, 49.85, 53.1, 56.35])
  const N = pl([X1, Y1], [X0, Y1]), S = pl([31.9, Y0], [X1, Y0]), O = pl([X1, Y0], [X1, Y1])
  const ring: P2[] = [[31.9, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], foot = out(ring, 0.1); foot[0][0] = 31.9; foot[3][0] = X0 - 0.16
  const sill = (x: number) => 0.75 + (east ? Math.max(0, x - 39) * 0.034 : 0) // the map's ground climbs along the east wing
  base(k, foot as P2[], { 1: [{ u: 47.35 - Y0 + 0.1, kind: 'tall', sill: sill(X1) }], 2: xs.map((x) => ({ u: X1 + 0.1 - x, kind: 'tall' as const, sill: sill(x) })) }, fine, { plain: true, flush: east })
  storey(k, k.T, N, 0, X1 - X0, L - 0.1, W - 0.1, xs.map((x) => ({ u: X1 - x, kind: 'wing' as const })), fine)
  storey(k, k.T, S, 0, X1 - 31.9, L - 0.1, W - 0.1, south.map((x) => ({ u: x - 31.9, kind: 'wing' as const, plain: true })), fine)
  storey(k, k.T, O, 0, Y1 - Y0, L - 0.1, W - 0.1, ys.map((y, i) => ({ u: y - Y0, kind: 'wing' as const, blind: i !== 1 })), fine)
  for (const [P, a, b] of [[N, 0, 0.95], [S, X1 - 31.9 - 0.95, X1 - 31.9], [O, 0, 0.95], [O, Y1 - Y0 - 0.95, Y1 - Y0]] as [Plane, number, number][]) quoins(k, P, a, b, L, W - 1.15, fine)
  if (fine) { band(k.C, ring, [[0, W - 1.18], [0.16, W - 1.06], [0, W - 0.92]], false); band(k.C, ring, [[0, W - 0.52], [0.26, W - 0.34], [0.56, W - 0.14], [0.6, W]], false) } else band(k.C, ring, [[0, W - 0.5], [0.56, W]], false)
  hipRoof(k.R, [X0 - 0.4, X1 + 0.66, Y0 - 0.66, Y1 + 0.66], W, [X0 - 0.4, X1 - 5, 47.3, 47.4], W + 1.35, 0.05)
  const b: Bal = { h: 0.92, gap: 0.72, post: 0.26, urn: 0.62 }, z = W + 0.2
  balustrade(k, [X1 - 0.45, Y1 - 0.45], [X0 + 0.4, Y1 - 0.45], z, { ...b, posts: 7, ends: [true, false] }, fine); balustrade(k, [X1 - 0.45, Y0 + 0.45], [X1 - 0.45, Y1 - 0.45], z, { ...b, posts: 2, ends: [true, false], urn: undefined }, fine)
  balustrade(k, [32.8, Y0 + 0.45], [X1 - 0.45, Y0 + 0.45], z, { ...b, posts: 3, ends: [false, false], urn: undefined }, fine)
  for (const x of [36.5, 43.5, 51]) chimney(k, [x, 47.35 - (x > 40 ? 1.6 : 0)], W + 0.7, W + 3.0, 0.5, fine)
}

// ---------------------------------------------------------------- the wings round the court, one storey
const CE = 5.85
function low(k: K, path: P2[], wins: Record<number, Win[]>, fine: boolean, pl0 = 0.85, e = CE) {
  for (let i = 0; i < path.length - 1; i++) storey(k, k.T, pl(path[i], path[i + 1]), 0, dist(path[i], path[i + 1]), fine ? pl0 - 0.1 : pl0, e - 0.2, wins[i] ?? [], fine)
  band(k.G, path, fine ? [[0.1, B], [0.1, pl0 - 0.08], [0, pl0]] : [[0, B], [0, pl0]], false)
  band(k.C, path, fine ? [[0, e - 1.0], [0.14, e - 0.92], [0.14, e - 0.6], [0.56, e - 0.16], [0.6, e]] : [[0, e - 0.95], [0.1, e - 0.6], [0.56, e]], false)
}
/** A low gable over a door or end bay, standing on the eave. */
function gable(k: K, P: Plane, u0: number, u1: number, z: number, fine: boolean, d = 0.2, t = 1.25) {
  const m = (u0 + u1) / 2
  if (!fine) { const f: P2[] = [[u0, z], [u1, z], [u1, z], [m, z + t], [u0, z]]; k.C.tri(on(P, ...f[0], 0.71), on(P, ...f[1], 0.71), on(P, ...f[3], 0.71)); k.R.quad(on(P, ...f[4], 0.71), on(P, ...f[3], 0.71), on(P, ...f[3], -3.5), on(P, ...f[4], -3.5)); k.R.quad(on(P, ...f[3], 0.71), on(P, ...f[2], 0.71), on(P, ...f[2], -3.5), on(P, ...f[3], -3.5)); return }
  plate(k.C, P, [[u0 + 0.1, z - 0.9], [u1 - 0.1, z - 0.9], [u1 - 0.1, z + 0.05], [m, z + t - 0.1], [u0 + 0.1, z + 0.05]], -0.07, d + 0.25)
  if (fine) { plate(k.T, P, [[u0 + 1.15, z + 0.12], [u1 - 1.15, z + 0.12], [m, z + t - 0.5]], d + 0.25, d + 0.31); block(k.C, P, u0 - 0.1, u1 + 0.1, z - 0.32, z - 0.1, -0.07, d + 0.62) }
  const a: P2[] = [[u0 - 0.15, z - 0.02], [m, z + t - 0.08], [u1 + 0.15, z - 0.02]]; strip(k.C, P, a.map(([x, y]) => [x, y] as P2), a.map(([x, y]) => [x, y + 0.2] as P2), -3.5, d + 0.62); if (fine) strip(k.R, P, a.map(([x, y]) => [x, y + 0.2] as P2), a.map(([x, y]) => [x, y + 0.27] as P2), -3.5, d + 0.66)
}
function courtWing(k: K, fine: boolean, east: boolean) {
  const xi = east ? 40.6 : 39.0, xo = east ? 54.1 : 48.9, yN = 9.5, yS = -30.9, yO = east ? -19.4 : -22.2, sx = east ? 81.3 : 78.2, yW = east ? -34.1 : -31.0
  const inner = Array.from({ length: 11 }, (_, i) => 6.1 - 3.17 * i)
  // inner face, south end, street wing, its back, outer face. Walked with the outside on the right, from the north
  const path: P2[] = [[xi, yN], [xi, yS], ...(east ? [[51.2, yS], [51.2, yW]] as P2[] : []), [sx, yW], [sx, yO], [xo, yO], [xo, yN], [xi, yN]]
  const st = east ? 3 : 1, L0 = sx - (east ? 51.2 : xi), bay = east ? 7 : 5, d0 = east ? 0 : 9.9, d1 = d0 + 4.9, e0 = L0 - 4.9
  const wb = Array.from({ length: bay }, (_, i) => d1 + ((i + 0.5) * (e0 - d1)) / bay)
  const wins: Record<number, Win[]> = { 0: inner.map((y) => ({ u: yN - y, kind: 'court' as const })), [st]: [...(east ? [] : [2.8, 7.2]), ...wb, L0 - 2.45].map((u) => ({ u, kind: 'court' as const })) }
  if (east) wins[1] = [3.2, 7.6].map((u) => ({ u, kind: 'court' as const }))
  const bk = st + 2, bl = sx - xo; if (fine) wins[bk] = Array.from({ length: 6 }, (_, i) => ({ u: ((i + 0.5) * bl) / 6, kind: 'small' as const }))
  const ol = (east ? 3.4 : yN) - yO; wins[bk + 1] = Array.from({ length: east ? 6 : 9 }, (_, i) => ({ u: ((i + 0.5) * ol) / (east ? 6 : 9), kind: 'court' as const, plain: true }))
  low(k, path, wins, fine)
  const PF = pl(path[st], path[st + 1]), PI = pl(path[0], path[1])
  // rusticated corners, end bay and door bay
  quoins(k, PI, 0, 0.9, 0.85, CE - 1, fine); quoins(k, PI, yN - yS - 1.6, yN - yS, 0.85, CE - 1, fine); quoins(k, pl(path[1], path[2]), 0, 1.6, 0.85, CE - 1, fine)
  for (const [a, b] of [[d0, d0 + 1.3], [d1 - 1.3, d1], [e0, e0 + 1.4], [L0 - 1.4, fine ? L0 : L0 - 0.1]]) quoins(k, PF, a, b, 0.85, CE - 1, fine)
  if (fine) quoins(k, pl(path[st + 1], path[st + 2]), 0, 1.2, 0.85, CE - 1, fine, true); quoins(k, pl(path[st + 1], path[st + 2]), yO - yW - 1.2, yO - yW, 0.85, CE - 1, fine, true); quoins(k, pl(path[st + 2], path[st + 3]), 0, 1.4, 0.85, CE - 1, fine, true)
  const dm = (d0 + d1) / 2
  if (fine) { block(k.C, PF, dm - 1.1, dm + 1.1, 0.3, 3.0, 0, 0.14); strip(k.C, PF, arc(dm, 1.0, 3.0, 8, 0.8), arc(dm, 1.28, 3.0, 8, 0.85), 0, 0.3); plate(k.T, PF, arc(dm, 1.0, 3.0, 8, 0.8), 0, 0.12); door(k, PF, dm, 1.45, 0.32, 2.85, 0.14); lantern(k, PF, dm - 1.75, 2.7); lantern(k, PF, dm + 1.75, 2.7) } else { pane(k.C, PF, dm - 1.1, dm + 1.1, 0.3, 3.8, 0.07); pane(k.B, PF, dm - 0.75, dm + 0.75, 0.3, 2.9, 0.14) }
  if (fine) step(k, PF, dm - 1.3, dm + 1.3, 0.3, 0.9)
  gable(k, PF, d0, d1, CE, fine); gable(k, PF, e0, L0, CE, fine)
  // roofs: the court arm and the street arm
  const o = 0.6, ym = (yW + yO) / 2, hx = (xo - xi) / 2 + o, zr = CE + 0.06 + hx * 0.36, hy = (yO - yW) / 2 + o, zs = CE + 0.06 + hy * 0.36, xm = (xi + xo) / 2
  hipRoof(k.R, [xi - o, xo + o, yS - o, yN + o], CE, [xm - 0.05, xm + 0.05, yS - o + hx, yN + o - hx], zr, 0.06)
  const rx = east ? 51.2 - o : xi - o
  hipRoof(k.R, [rx, sx + o, yW - o, yO + o], CE, [rx + hy, sx + o - hy, ym - 0.05, ym + 0.05], zs, 0.06)
  const b: Bal = { h: 0.95, gap: 0.78, post: 0.3, urn: undefined }, z = CE + 0.3, yn = yN + 0.2
  balustrade(k, [xi + 0.55, yn], [xi + 0.55, yS + 0.55], z, { ...b, posts: 9, ends: [true, false] }, fine)
  // the blank attic block on the corner over the square
  const q = rect(xi + 0.3, xi + 0.9, yS + 0.3, yS + 3.2), q2 = rect(xi + 0.9, xi + 3.0, yS + 0.3, yS + 0.9)
  if (fine) for (const r of [q, q2]) { prism(k.C, r, CE + 0.1, 7.45, false, fine ? k.C : k.W) }
  if (fine) { prism(k.W, rect(xi + 0.22, xi + 0.98, yS + 0.22, yS + 3.28), 7.4, 7.5, true); prism(k.W, rect(xi + 0.98, xi + 3.08, yS + 0.22, yS + 0.98), 7.4, 7.5, true); plate(k.T, pl([xi + 0.3, yS + 3.2], [xi + 0.3, yS + 0.3]), [[0.4, 6.6], [2.4, 6.6], [2.4, 7.1], [0.4, 7.1]], 0, 0.06); plate(k.T, pl([xi + 0.3, yS + 0.3], [xi + 3, yS + 0.3]), [[0.5, 6.6], [2.2, 6.6], [2.2, 7.1], [0.5, 7.1]], 0, 0.06) }
  const fy = yW + (east ? 0.55 : 0.65), X = path[st][0]
  if (east) balustrade(k, [xi + 2.7, yS + 0.55], [51.0, yS + 0.55], z, { ...b, posts: 2, ends: [false, true] }, fine); else balustrade(k, [xi + 2.7, fy], [X + d0 - 0.2, fy], z, { ...b, posts: 1, ends: [false, true] }, fine)
  const g0 = X + d1 + 0.2, g1 = X + e0 - 0.2
  balustrade(k, [g0, fy], [g1, fy], z, { ...b, posts: east ? 6 : 5 }, fine)
  for (const y of east ? [-3, -20] : [1, -17]) chimney(k, [xm - 1.2, y], CE + 1.2, CE + 4.2, 0.55, fine)
  for (const f of [0.3, 0.75]) chimney(k, [xo + (sx - xo) * f, ym + 1.2], CE + 1.2, CE + 3.7, 0.5, fine)
}
/** The curved passage between the pavilion and the court wing, with its roof terrace. */
function quadrant(k: K, fine: boolean, east: boolean) {
  const inner: P2[] = east ? [[31.9, 21.9], [37.5, 21.9], [40.0, 20.9], [41.5, 19.3], [42.6, 16.5], [42.7, 9.4]] : [[31.9, 21.2], [34.7, 21.2], [36.2, 20.9], [37.4, 20.1], [38.3, 18.6], [38.8, 16.7], [38.8, 9.4]]
  const outer: P2[] = east ? [[44.7, 9.4], [44.7, 21.5], [43.0, 24.5], [39.7, 26.9], [36.0, 28.7], [31.9, 28.7]] : [[43.3, 9.4], [43.3, 18.6], [42.3, 21.3], [40.7, 23.4], [35.3, 26.7], [31.9, 26.7]]
  if (!fine) for (const q of [inner, outer]) for (let i = q.length - 2; i > 0; i -= 2) q.splice(i, 1)
  const top = 3.35, wl = (q: P2[], ex: P2[] = [], cut = false) => { band(k.C, [...q, ...ex], [[0, 0.1], [0, top - 0.3]], false); band(k.C, q, fine ? [[0, top - 0.4], [0.12, top - 0.34], [0.3, top - 0.14], [0.3, top - 0.04], [0, top - 0.1]] : [[0, top - 0.4], [0.3, top - 0.04], [0, top - 0.1]].slice(0, cut ? 9 : -1) as P2[], cut); band(k.G, [...q, ...ex], [[0.1, B], [0.1, 0.22], [0, 0.3]], false) }
  wl(inner, east ? [] : [[39.3, 9.4]], !east); wl(outer)
  if (fine) for (let i = 0; i < inner.length - 1; i++) { const l = dist(inner[i], inner[i + 1]), P = pl(inner[i], inner[i + 1]); for (let n = l > 4 ? 2 : 1, j = 0; j < n; j++) { const a = (l * j) / n, b = (l * (j + 1)) / n; block(k.C, P, a, a + 0.38, 0.3, 2.9, 0, 0.08, false); if (b - a > 1.9) block(k.C, P, a + 0.62, b - 0.25, 0.7, 2.62, 0, 0.07) } }
  // the terrace: a strip between the two curves
  const a = out(inner, 0.3), c = out(outer, 0.3).reverse(), at = (q: P2[], t: number): P2 => { const L = q.slice(1).map((p, i) => dist(q[i], p)), s = L.reduce((x, y) => x + y, 0) * t; let r = s; for (let i = 0; i < L.length; i++) { if (r <= L[i] + 1e-6) { const f = r / L[i]; return [q[i][0] + (q[i + 1][0] - q[i][0]) * f, q[i][1] + (q[i + 1][1] - q[i][1]) * f] } r -= L[i] } return q[q.length - 1] }
  const ts = (q: P2[]) => { const L = q.slice(1).map((p, i) => dist(q[i], p)), s = L.reduce((x, y) => x + y, 0); let r = 0; return [0, ...L.map((l) => (r += l) / s)] }
  const all = [...new Set([...ts(a), ...ts(c)].map((t) => Math.round(t * 1000) / 1000))].sort((x, y) => x - y)
  for (let i = 0; i < all.length - 1; i++) { const p = at(a, all[i]), q = at(a, all[i + 1]), r = at(c, all[i + 1]), s = at(c, all[i]); k.R.quad([...p, top - 0.04], [...q, top - 0.04], [...r, top - 0.04], [...s, top - 0.04]) }
  const rail = out(inner, -0.45); rail[rail.length - 1][1] -= 0.6
  for (let i = 0; i < rail.length - 1; i++) { const l = dist(rail[i], rail[i + 1]); balustrade(k, ...over(rail[i], rail[i + 1], 0.06), top + 0.05, { h: 1.05, gap: 0.6, post: 0.27, urn: 0.6, posts: l > 4 ? 1 : 0, ends: [l > 1.9 && i > 0, false] }, fine) }
}
/** The service building east of the main block: one storey and a blank attic under a hipped roof. */
function annex(k: K, fine: boolean) {
  const x0 = 48.3, x1 = 59.3, y0 = 3.5, y1 = 42.4, e = 5.1, path: P2[] = [[x0, y1], [x0, 21.5], [44.7, 21.5], [44.7, 9.4]], east: P2[] = [[54.1, y0], [x1, y0], [x1, y1], [58.7, y1]]
  const wins: Win[] = Array.from({ length: 6 }, (_, i) => ({ u: 9.3 + i * 4.05, kind: 'small' as const }))
  low(k, east, { 1: wins }, fine, 0.95, e); low(k, path, { 0: Array.from({ length: fine ? 5 : 0 }, (_, i) => ({ u: 2.5 + i * 4, kind: 'small' as const })) }, fine, 0.6, e)
  const PE = pl(east[1], east[2]), lE = y1 - y0
  if (fine) for (const u of [7.2, 11.3, 15.4, 19.5, 23.6, 27.7, 31.8]) block(k.C, PE, u - 0.3, u + 0.3, 0.9, e - 0.9, 0, 0.1, false)
  for (const u of [3.2, lE - 3.4]) { gable(k, PE, u - 2.5, u + 2.5, e, fine, 0.2, 1.15); if (fine) { strip(k.C, PE, arc(u, 1.1, 3.0, 8, 0.75), arc(u, 1.4, 3.0, 8, 0.8), 0, 0.2); plate(k.T, PE, arc(u, 1.1, 3.0, 8, 0.75), -0.07, 0.14); for (const s of [-1.9, 1.9]) quoins(k, PE, u + s - 0.55, u + s + 0.55, 0.6, e - 0.95, fine, true) } else pane(k.C, PE, u - 2.3, u + 2.3, 0.6, e - 0.9, 0.07) }
  hipRoof(k.R, [x0 - 0.6, x1 + 0.6, y0 - 0.6, y1 + 0.6], e, [x0 + 0.95, x1 - 1.15, y0 + 1.15, y1 + 0.5], e + 0.3, 0.06, false); hipRoof(k.R, [42.5, x0 + 1, y0, 22.1], e, [44.5, x0 + 1, y0, 20], e + 0.55, 0.06)
  const at: P2[] = [[x0 + 0.8, y1], [x0 + 0.8, y0 + 1], [x1 - 1, y0 + 1], [x1 - 1, y1]]
  band(k.C, at, [[0, e + 0.1], [0, 7.0]], false); band(k.C, at, fine ? [[0, 6.75], [0.12, 6.82], [0.4, 7.15], [0.42, 7.25]] : [[0, 6.75], [0.4, 7.25]], false)
  if (fine) { const P = pl(at[2], at[3]); for (let i = 0; i < 6; i++) pane(k.T, P, 5 + i * 4.6, 9 + i * 4.6, 5.95, 6.5, 0.07) }
  hipRoof(k.R, [x0 + 0.38, x1 - 0.58, y0 + 0.58, y1 + 0.02], 7.25, [53.7, 53.8, y0 + 5.5, y1 + 0.01], 9.55, 0.05)
  for (const y of [12, 20, 28]) { const P = pl([x1 - 2.2, y - 0.6], [x1 - 2.2, y + 0.6]); if (fine) { block(k.R, P, 0, 1.2, 7.6, 8.6, -1.6, 0); pane(k.C, P, 0.2, 1.0, 7.95, 8.4, 0.07) } }
}

export function model(fine: boolean) {
  const k = kit(fine), h = kit(fine), c = kit(fine)
  half(h, fine); centre(k, fine)
  add(h, k, (x, y, z) => [x, y, z], false); add(h, k, (x, y, z) => [-x, y, z], true)
  // chimneys of the main roof, from the photos over the court front (the pairs left and right differ)
  for (const [x, y, z] of [[-21.6, 31, 13.9], [-14.2, 33, 14.6], [-9.4, 33, 14.6], [-7.6, 36, 13.9], [8.4, 35, 13.9], [10.1, 33, 14.6], [12.6, 33, 14.6], [20.4, 32, 14.2], [22.2, 32, 14.2], [25.5, 30, 13.6], [-25.5, 30, 13.6], [-26.5, 36, 14.2], [26.5, 38, 14.2]]) chimney(k, [x, y], 11.2, z, 0.58, fine)
  gardenWing(k, fine, true); courtWing(k, fine, true); quadrant(k, fine, true); annex(k, fine)
  for (const f of [gardenWing, courtWing, quadrant]) f(c, fine, false)
  add(c, k, (x, y, z) => [-x, y, z], true)
  const parts = [...new Set(KEYS.map((n) => k[n]))]; raise(parts, LIFT)
  // the spotlights stand before the court front of the main block; the rest keeps no light values, which also saves room
  const near = (p: V3) => Math.abs(p[0]) < 32.6 && p[1] < 29 && p[1] > 16 && p[2] > LIFT - 0.2
  const glow = (p: V3, n: V3) => (near(p) && n[2] < 0.5 && n[1] < 0.5 ? 0.9 - 0.02 * (p[2] - LIFT) : 0)
  const split = (a: Part): [Part, Part] => {
    const o: [Part, Part] = [new Part(), new Part()]
    for (let i = 0; i < a.pos.length; i += 9) { const q = o[[0, 3, 6].every((j) => near([a.pos[i + j], -a.pos[i + j + 2], a.pos[i + j + 1]])) ? 1 : 0]; q.pos.push(...a.pos.slice(i, i + 9)); q.nrm.push(...a.nrm.slice(i, i + 9)); q.uv.push(...a.uv.slice((i / 3) * 2, (i / 3) * 2 + 6)) }
    return o
  }
  const rest: { part: Part; material: MaterialSpec }[] = [{ part: k.W, material: WHITE }, { part: k.R, material: ROOF }, { part: k.B, material: BROWN }, { part: k.GL, material: GLASS }]
  if (!fine) return [{ part: k.T, material: { ...TEAL, floodlight: glow } }, { part: k.C, material: { ...CREAM, floodlight: glow } }, ...rest]
  const [t0, t1] = split(k.T), [c0, c1] = split(k.C)
  const list: { part: Part; material: MaterialSpec }[] = [{ part: t0, material: TEAL }, { part: t1, material: { ...TEAL, name: 'stucco-turquoise-court', floodlight: glow } }, { part: c0, material: CREAM }, { part: c1, material: { ...CREAM, name: 'stucco-cream-court', floodlight: glow } }, ...rest]
  list.push({ part: k.G, material: GRANITE }, { part: k.D, material: WOOD }, { part: k.H, material: SHADE }, { part: k.L, material: FLOODLIGHT })
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-mariinskyi-palace', 'Mariinskyi Palace', model(fine), fine)
