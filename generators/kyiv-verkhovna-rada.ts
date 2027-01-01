/**
 * Verkhovna Rada, Kyiv: Ukraine's parliament. A neoclassical block of light granite over a dark ground floor, 1936-39 by
 * Volodymyr Zabolotny, with six columns to the square and a glass dome over the chamber; the half-round rear with its
 * court was added in 1948-52. The four bronze groups by Valentyn Znoba have stood by the front since 1985.
 *
 * Frame: x right and y into the building as seen from the square, z up from the square's paving, metres. The placement
 * turns the model by 311 degrees. The plan is drawn symmetrical about its long axis (the real one differs by up to 0.3 m).
 *
 * EVIDENCE (Wikimedia Commons)
 *  [H] "View from Hotel to football field", Jyri Moisio, CC BY 3.0: front, south-west side, roof and dome from above
 *  [D] "1 Купол ВРУ", Волтарс, 2025, CC BY-SA 4.0: dome, mast, flag and the medallion today
 *  [S] "Pechersk 28 09 13 444", Wadco2, 2013, CC BY-SA 3.0: the south-west side front
 *  [P] "Будівдя Верховної Ради України" and [E] "Будівля Верховної Ради України", Волтарс, 2012, CC BY-SA 4.0: front; east corner
 *  [R] "Кут палацу", Ksu Shmalko, 2020, CC BY-SA 4.0: the half-round rear from the north-east
 *  [B] "Вход в Верховную раду", Стоялов Максим, 2018, CC BY-SA 4.0: a door and a column foot
 *  [N] "Constitution square Kiev night1", Аимаина хикари, 2015, CC0: the dome at night
 *  OSM relation 2530104 and way 452454466 (ODbL): plan, court, dome's place and width
 *
 * FROM OSM: every outer wall, the court, the dome's circle.
 * MEASURED in [H] with a camera fitted to the plan, about 0.1-0.2 m: cornice, parapets, columns, windows, niches, drum,
 * mast, roof steps; the side front checked against [S].
 * COUNTED: 6 free columns and 7 bays; 9 bays and 8 engaged columns on each side; 8 broad ribs, 11 fine bars between them.
 * ESTIMATED: 20 window axes round the rear (their spacing is measured, the count is not), the windows between the rear
 * risalits and the curve, which of the portico's ground-floor openings are doors, height of the cross bars in the dome.
 * NOT SEEN: the rear's west and middle part at eye level (continues the part in [R]); the walls of the inner court
 * (left plain, without windows); the ground floor of the north-east side (copies the south-west side).
 *
 * LEFT OUT: flagpoles and lamps of the square, fences, aerials, satellite dishes, lightning rods, drainpipes, lettering.
 * SIMPLER than real: no joints between the granite slabs; the bronze figures are plain bodies in the right places and
 * postures; drapes and capitals have fewer folds and leaves.
 *
 * NIGHT, after [N]: only the dome shines, lit from inside. It was green on that evening; here it glows in its own grey-green. By day a "window" would mirror a blue sky; the real panes are dull grey-green.
 *
 * LIFT: the map's ground has a false hump under the building, up to 6 m above the square at the sides. LIFT is a
 * compromise: the ground floor sinks about 1 m into the hump in the middle of the south-west side, so that less bare base
 * shows under the front. The base below the paving is light grey, so it does not read as part of the dark ground floor.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block, lathe, on, plane, plate, raise, save, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 4.5, B = -LIFT
const STONE = finish('granite-light', 0xe9e5dc), DARK = finish('labradorite', 0x5b5c5e), TIN = finish('roof-tin', 0xb4bbc2), GOLD = finish('gold-leaf', 0xe3b04a, 0.3, 1)
const OAK = finish('oak', 0xa8743c), BRONZE = finish('bronze-dark', 0x4a4f4d, 0.6), STEEL = finish('steel-grey', 0x7d868c), BLUE = finish('flag-blue', 0x2f62b5), YELLOW = finish('flag-yellow', 0xf6cf3a)
const GLASS = { name: 'glass', color: 0x59656d, roughness: 0.35 }, DOME = { name: 'neon-dome', color: 0x8b958d, roughness: 0.6 }

type P2 = [number, number]
type K = { C: Part; D: Part; R: Part; GL: Part; W: Part; A: Part; O: Part; Z: Part; S: Part; U: Part; Y: Part }
const KEYS = ['C', 'D', 'R', 'GL', 'W', 'A', 'O', 'Z', 'S', 'U', 'Y'] as const
const kit = (fine: boolean): K => {
  const k = Object.fromEntries(KEYS.map((n) => [n, new Part()])) as K
  if (!fine) { k.O = k.A; k.Z = k.D; k.S = k.R; k.U = k.GL; k.Y = k.A }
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
// ---------------------------------------------------------------- heights
const CAP = 13.25, COR = 14.74, LOW = 16.56, HIGH = 18, BAND = 5.0, FLOOR = 1.0
const DC: P2 = [0, -9.2] // the dome's axis
const RC = 39.4, RO = 22.2, RI = 11.9 // the rear's half-round: centre, outer wall, court

// ---------------------------------------------------------------- windows
type Row = { s: number; t: number; w: number; door?: boolean }
const UP: Row = { s: 10.05, t: 12.95, w: 1.45 }, MID: Row = { s: 5.25, t: 8.15, w: 1.45 }, GR: Row = { s: 1.85, t: 3.55, w: 1.3 }, DOOR: Row = { s: 0.8, t: 3.95, w: 1.5, door: true }
/** One storey of wall: real openings with the oak sash set back, or (low model) panels on the wall. */
function storey(k: K, p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, us: number[], r: Row | ((u: number) => Row), fine: boolean) {
  const R = typeof r === 'function' ? r : () => r
  const holes: Hole[] = us.map((u) => { const q = R(u); return { u, w: q.w, sill: q.s, top: q.t, head: 'flat', fill: q.door ? k.O : k.GL, depth: q.door ? 0.3 : 0.36 } })
  wall(p, P, u0, u1, z0, z1, holes, fine)
  if (!fine) return
  for (const u of us) {
    const q = R(u), a = u - q.w / 2, b = u + q.w / 2, d = -0.27, f = 0.11
    if (q.door) { // two leaves with round bosses, panelled light over them
      for (const e of [-1, 1]) { const m = u + e * q.w * 0.25; for (let i = 0; i < 4; i++) { const z = q.s + 0.4 + i * 0.62; plate(k.Z, P, Array.from({ length: 6 }, (_, j) => [m + 0.2 * Math.cos((j * Math.PI) / 3), z + 0.2 * Math.sin((j * Math.PI) / 3)] as P2), -0.3, -0.2) } }
      block(k.Z, P, a, b, q.t - 0.52, q.t - 0.44, -0.3, -0.22); block(k.Z, P, u - 0.03, u + 0.03, q.s, q.t - 0.5, -0.3, -0.22, false)
      continue
    }
    const sash = (x0: number, x1: number, y0: number, y1: number) => pane(k.O, P, x0, x1, y0, y1, d)
    sash(a, a + f, q.s, q.t); sash(b - f, b, q.s, q.t); sash(a + f, b - f, q.s, q.s + f); sash(a + f, b - f, q.t - f, q.t)
    const tr = q.t - (q.t - q.s) * 0.3; sash(a + f, b - f, tr - 0.05, tr + 0.05)
    if (p === k.C) block(k.C, P, a - 0.12, b + 0.12, q.s - 0.2, q.s - 0.02, 0, 0.1)
    else { for (const [v, w] of [[a - 0.2, a], [b, b + 0.2]]) { const y = q.s - 0.15; block(k.D, P, v, w, y, q.t, 0, 0.09, false); k.D.quad(on(P, v, y, 0), on(P, w, y, 0), on(P, w, y, 0.09), on(P, v, y, 0.09)) } block(k.D, P, a - 0.2, b + 0.2, q.t, q.t + 0.2, 0, 0.09) }
  }
}
/** Three storeys of windows over the dark ground floor. */
function front(k: K, P: Plane, u0: number, u1: number, us: number[], fine: boolean, ground: Row | ((u: number) => Row) = GR, top = CAP) {
  storey(k, k.D, P, u0, u1, B, BAND, us, ground, fine)
  storey(k, k.C, P, u0, u1, BAND, 9, us, MID, fine); storey(k, k.C, P, u0, u1, 9, top, us, UP, fine)
  if (fine) block(k.D, P, u0, u1, BAND - 0.18, BAND, 0, 0.07)
}

// ---------------------------------------------------------------- orders
/** Leaves of a capital on a round or flat core: pointed wedges bending outwards. */
function leaf(p: Part, c: P2, a: number, r: number, z: number, w: number, h: number, o: number) {
  const q = (t: number, e: number, y: number): V3 => [c[0] + Math.cos(a) * t - Math.sin(a) * e, c[1] + Math.sin(a) * t + Math.cos(a) * e, y]
  const A = q(r, -w / 2, z), D = q(r, w / 2, z), T = q(r + o, 0, z + h), C = q(r - 0.02, 0, z + h + 0.02)
  p.tri(A, D, T); p.tri(D, C, T); p.tri(C, A, T)
}
/** A fluted column with its leafy capital; `n` is where it looks. */
function column(k: K, c: P2, z0: number, r: number, fine: boolean, n: P2, half = false) {
  const t = Math.atan2(n[1], n[0]), cz = CAP - 1.3, P = plane([c[0], c[1], 0], [c[0] - n[1], c[1] + n[0], 0]), w = r * 1.28
  block(k.C, P, -w, w, CAP - 0.16, CAP, -w, w)
  if (!fine) { lathe(k.C, c, [[r, z0], [r * 0.9, cz], [r * 1.35, CAP - 0.16]], 6, true, t); return }
  const N = 24, ring = (q: number, z: number): V3[] => Array.from({ length: N }, (_, i) => { const a = t + ((i - 0.5) * 2 * Math.PI) / N, e = i % 2 ? q : q * 0.91; return [c[0] + e * Math.cos(a), c[1] + e * Math.sin(a), z] })
  k.C.loft([ring(r, z0 + 0.3), ring(r * 0.88, cz)])
  lathe(k.D, c, [[r * 1.22, z0 - 0.02], [r * 1.22, z0 + 0.2], [r * 0.98, z0 + 0.32]], 10, true, t)
  lathe(k.C, c, [[r * 0.86, cz - 0.02], [r * 0.99, cz + 0.06], [r * 0.85, cz + 0.16], [r * 1.18, CAP - 0.16]], 10, true, t)
  for (let i = 0; i < 8; i++) { const a = t + (i * Math.PI) / 4; if (half && Math.cos(a - t) < -0.1) continue; leaf(k.C, c, a, r * 0.84, cz + 0.12, 0.34, 0.4, 0.22); leaf(k.C, c, a + Math.PI / 8, r * 0.85, cz + 0.42, 0.36, 0.42, 0.28) }
  for (const e of [-3, -1, 1, 3]) { const a = t + (e * Math.PI) / 4; if (half && Math.abs(e) > 1) continue; leaf(k.C, c, a, r * 0.9, cz + 0.72, 0.4, 0.38, r * 0.72) }
}
/** A flat pilaster with two rows of leaves. */
function pilaster(k: K, P: Plane, u: number, w: number, z0: number, fine: boolean, leaves = true, d = 0.14) {
  if (!fine) { pane(k.C, P, u - w / 2, u + w / 2, z0, CAP, 0.07); return }
  block(k.C, P, u - w / 2, u + w / 2, z0, CAP, 0, d, false); k.C.quad(on(P, u - w / 2, z0, 0), on(P, u + w / 2, z0, 0), on(P, u + w / 2, z0, d), on(P, u - w / 2, z0, d))
  if (!leaves) return
  const cz = CAP - 1.15; block(k.C, P, u - w / 2 - 0.07, u + w / 2 + 0.07, CAP - 0.14, CAP, 0, d + 0.12); block(k.C, P, u - w / 2 - 0.04, u + w / 2 + 0.04, cz - 0.12, cz, 0, d + 0.06)
  const a = Math.atan2(P.n[1], P.n[0])
  for (const [n, z, o] of [[2, cz, 0], [3, cz + 0.45, 0]] as P3[]) for (let i = 0; i < n; i++) { const q = on(P, u + ((i + 0.5) / n - 0.5) * w, 0, d + o); leaf(k.C, [q[0], q[1]], a, 0, z, w / n, 0.45, 0.2) }
}
type P3 = [number, number, number]

// ---------------------------------------------------------------- cornice and parapets
const CORNICE = (fine: boolean): P2[] => fine ? [[0, CAP], [0.05, CAP + 0.03], [0.05, CAP + 0.42], [0.11, CAP + 0.46], [0.11, CAP + 0.86], [0.3, CAP + 1.02], [0.36, CAP + 1.16], [0.68, CAP + 1.22], [0.76, COR]] : [[0, CAP], [0.05, CAP + 1], [0.72, COR]]
function cornice(k: K, path: P2[], fine: boolean) { band(k.C, path, CORNICE(fine), false); band(k.R, path, [[0.76 - (fine ? 0 : 0.04), COR], [-0.4, COR + 0.2]], false) }
/** A parapet along a path: outer face, coping, and the inner face down to the roof at `zi`. */
function parapet(k: K, path: P2[], z0: number, z1: number, zi: number, fine: boolean, ends = true, w = 0.35) {
  if (fine) { band(k.C, path, [[0, z0], [0, z1 - 0.1]], false); band(k.R, path, [[0, z1 - 0.1], [0.07, z1 - 0.1], [0.07, z1], [-w - 0.05, z1], [-w - 0.05, z1 - 0.1], [-w, z1 - 0.1]], ends); band(k.C, path, [[-w, z1 - 0.1], [-w, zi]], false) }
  else { band(k.C, path, [[0, z0], [0, z1]], false); band(k.R, path, [[0, z1], [-w, z1]], false); band(k.C, path, [[-w, z1], [-w, zi]], false) }
}
/** The round shield with the trident between draped flags, on a parapet; its middle at u. */
function medallion(k: K, P: Plane, u: number, fine: boolean) {
  const z = 17.3, n = fine ? 20 : 12, c = (r: number): P2[] => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) * 2 * Math.PI) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })
  plate(k.C, P, c(fine ? 1.78 : 2), -0.35, 0.3)
  if (fine) { const a = c(1.78), b = c(2.0); for (let i = 0; i < n; i++) { const j = (i + 1) % n; k.C.quad(on(P, ...a[i], 0.42), on(P, ...b[i], 0.42), on(P, ...b[j], 0.42), on(P, ...a[j], 0.42)); k.C.quad(on(P, ...b[i], 0.42), on(P, ...b[i], -0.35), on(P, ...b[j], -0.35), on(P, ...b[j], 0.42)); k.C.quad(on(P, ...a[i], 0.3), on(P, ...a[i], 0.42), on(P, ...a[j], 0.42), on(P, ...a[j], 0.3)) } }
  const bk = c(2); for (let i = 1; i < n - 1; i++) k.C.tri(on(P, ...bk[0], -0.35), on(P, ...bk[i + 1], -0.35), on(P, ...bk[i], -0.35))
  const S = (q: P2[], e: number) => q.map(([x, y]) => [u + x * e, z + y] as P2)
  if (!fine) { for (const e of [-1, 1]) plate(k.C, P, S([[1.7, 0.2], [1.6, -1.5], [2.8, -1.85], [4.3, -1.3], [4.9, 0.5], [3.4, 0.45]], e), 0, 0.2); plate(k.C, P, S([[-0.75, 1.0], [-0.75, -0.7], [0, -1.15], [0.75, -0.7], [0.75, 1.0]], 1), 0.3, 0.42); return }
  // shield with a raised rim and the trident on it
  plate(k.C, P, S([[-0.82, 1.1], [-0.82, -0.75], [0, -1.25], [0.82, -0.75], [0.82, 1.1]], 1), 0.3, 0.38)
  const T = (q: P2[]) => plate(k.C, P, S(q, 1), 0.38, 0.5)
  T([[-0.09, -0.85], [0.09, -0.85], [0.09, 0.3], [0.03, 0.9], [-0.03, 0.9], [-0.09, 0.3]])
  for (const e of [-1, 1]) { T(([[0.62, 0.95], [0.5, 0.75], [0.45, -0.05], [0.28, -0.2], [0.34, -0.35], [0.62, -0.25]] as P2[]).map(([x, y]) => [x * e, y])); T(([[0.09, -0.4], [0.62, -0.42], [0.62, -0.55], [0.09, -0.56]] as P2[]).map(([x, y]) => [x * e, y])) }
  // three drapes each side, each a few folds
  for (const e of [-1, 1]) for (const [x0, x1, b, d] of [[1.55, 2.75, 1.45, 0.26], [2.5, 3.9, 2.3, 0.2], [3.7, 5.0, 3.1, 0.14]] as [number, number, number, number][]) {
    // folds: depth runs in a zigzag across the cloth, so they take the light; closed at the top, the hem and the outer edge
    const m = 4, row = (v: number): V3[] => { const o = d + (Math.round(v * m) % 2 ? 0.13 : 0); return ([[x0 + (x1 - x0) * v, 0.55 - 0.15 * v, o], [x0 - 0.1 + (x1 - x0) * v * 0.95, -0.7 - 0.25 * (1 - v), o], [b - 0.35 + 1.05 * v, -1.9 + 0.35 * v, o * 0.8]] as V3[]) }
    const Q = (...q: V3[]) => { const r = q.map(([x, y, o]) => on(P, u + x * e, z + y, o)) as [V3, V3, V3, V3]; if (e > 0) k.C.quad(...r); else k.C.quad(r[3], r[2], r[1], r[0]) }, w0 = (q: V3): V3 => [q[0], q[1], 0]
    for (let i = 0; i < m; i++) { const a = row(i / m), c1 = row((i + 1) / m); Q(a[1], c1[1], c1[0], a[0]); Q(a[2], c1[2], c1[1], a[1]); Q(w0(a[2]), w0(c1[2]), c1[2], a[2]); Q(a[0], c1[0], w0(c1[0]), w0(a[0])) }
    const r = row(1); Q(r[1], w0(r[1]), w0(r[0]), r[0]); Q(r[2], w0(r[2]), w0(r[1]), r[1])
    const q = on(P, u + e * (x1 + 0.03), 0, 0.12); lathe(k.C, [q[0], q[1]], [[0.06, z - 0.75], [0.11, z - 0.6], [0.06, z - 0.2], [0, z - 0.15]], 4, true)
  }
}

// ---------------------------------------------------------------- half of the building
const arcP = (r: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i * Math.PI) / 2 / n; return [r * Math.cos(a), RC + r * Math.sin(a)] as P2 })
function half(k: K, fine: boolean) {
  const X = { c: 12.65, f: 24, n: 25.95, m: 23.2, r: 25.9, a: 23.9, b: RO }
  const curveO = arcP(RO, 10)
  // ---- portico: back wall, floor and steps, side of the corner block
  const BW = pl([0, -42.4], [X.c, -42.4])
  storey(k, k.D, BW, 1.8, X.c, FLOOR - 0.1, BAND, [3.6, 7.2, 10.85], (u) => u < 4 ? { s: FLOOR + 0.05, t: 4.1, w: 1.5, door: true } : GR, fine)
  storey(k, k.C, BW, 1.8, X.c, BAND, 9, [3.6, 7.2, 10.85], MID, fine); storey(k, k.C, BW, 1.8, X.c, 9, CAP, [3.6, 7.2, 10.85], UP, fine)
  for (const u of [1.8, 5.4, 9.03]) pilaster(k, BW, u, 0.9, BAND, fine, false, 0.1)
  const IS = pl([X.c, -42.4], [X.c, -47.4]); pane(k.D, IS, 0, 3.2, B, BAND, 0); pane(k.C, IS, 3.2, 5, 0.14, BAND, 0); pane(k.D, IS, 3.2, 5, B, 0.14, 0); pane(k.C, IS, 0, 5, BAND, CAP, 0)
  if (fine) block(k.D, IS, 0, 3.2, BAND - 0.18, BAND, 0, 0.07)
  k.C.quad([0, -42.4, CAP], [X.c, -42.4, CAP], [X.c, -45, CAP], [0, -45, CAP])
  for (const x of [1.8, 5.4, 9.05]) column(k, [x, -44.45], FLOOR, 0.6, fine, [0, -1])
  const ns = fine ? 7 : 3
  k.S.quad([0, -45.6, FLOOR], [X.c, -45.6, FLOOR], [X.c, -42.4, FLOOR], [0, -42.4, FLOOR])
  for (let i = 0; i < ns; i++) { const z = FLOOR * (1 - i / ns), y = -45.6 - (i * 2.45) / ns, y2 = y - 2.45 / ns, zb = i === ns - 1 ? B : FLOOR * (1 - (i + 1) / ns); (i === ns - 1 ? k.D : k.S).quad([0, y, zb], [X.c, y, zb], [X.c, y, z], [0, y, z]); if (i < ns - 1) k.S.quad([0, y2, zb], [X.c, y2, zb], [X.c, y, zb], [0, y, zb]) }
  // ---- corner block: front with its niche
  const CF = pl([X.c, -47.4], [X.f, -47.4]), n0 = 3.15, n1 = 7.65, nm = (n0 + n1) / 2, lc = X.f - X.c
  for (const [a, b] of [[0, n0], [n1, lc]]) { pane(k.C, CF, a, b, 0.5, CAP, 0); block(k.D, CF, a, b, B, 0.5, 0, 0.12) }
  const jamb = (u: number, out: boolean) => { const a = on(CF, u, 0, 0), b = on(CF, u, 0, -1.25); const J = out ? pl([a[0], a[1]], [b[0], b[1]]) : pl([b[0], b[1]], [a[0], a[1]]); pane(k.D, J, 0, 1.25, B, BAND + 0.5, 0); pane(k.C, J, 0, 1.25, BAND + 0.5, CAP, 0) }
  jamb(n0, true); jamb(n1, false)
  k.C.quad(on(CF, n0, CAP, -1.25), on(CF, n1, CAP, -1.25), on(CF, n1, CAP, 0), on(CF, n0, CAP, 0))
  const NB = pl([X.c, -46.15], [X.f, -46.15]), wn = nm
  storey(k, k.D, NB, n0, n1, 0.4, BAND + 0.5, [wn], { s: 0.62, t: 3.9, w: 1.5, door: true }, fine)
  storey(k, k.C, NB, n0, n1, BAND + 0.5, 9.2, [wn], { s: 5.86, t: 8.6, w: 1.5 }, fine); storey(k, k.C, NB, n0, n1, 9.2, CAP, [wn], { s: 10.4, t: 13.1, w: 1.5 }, fine)
  if (fine) { block(k.D, NB, wn - 1.15, wn - 0.75, 0.6, 4.3, 0, 0.16); block(k.D, NB, wn + 0.75, wn + 1.15, 0.6, 4.3, 0, 0.16); block(k.D, NB, wn - 1.15, wn + 1.15, 3.9, 4.45, 0, 0.2) }
  for (const u of [n0 + 0.66, n1 - 0.66]) { const q = on(CF, u, 0, -0.62); column(k, [q[0], q[1]], 0.6, 0.56, fine, [0, -1]) }
  for (let i = 0; i < (fine ? 4 : 1); i++) { const d = fine ? -0.05 + i * 0.35 : 0.6; block(k.D, CF, n0 + (i ? -0.1 : 0), n1 + (i ? 0.1 : 0), i && fine ? B : B, 0.6 - i * 0.15, i ? 0 : -1.25, d) }
  // ---- sides
  const S1 = pl([X.f, -47.4], [X.f, -32.9]); front(k, S1, 2.6, 12.9, [4.3, 11.1], fine); for (const [a, b] of [[0, 2.6], [12.9, 14.5]]) { pane(k.C, S1, a, b, 0.5, CAP, 0); pane(k.D, S1, a, b, B, 0.5, 0) }
  const S2 = pl([X.f, -32.9], [X.n, -32.9]); pane(k.D, S2, 0, X.n - X.f, B, BAND, 0); pane(k.C, S2, 0, X.n - X.f, BAND, CAP, 0)
  const risalit = (x: number, y0: number, y1: number) => {
    const P = pl([x, y0], [x, y1]), l = y1 - y0, a = 1.75, b = l - 1.75, d = 0.6, Q = pl([x - d, y0], [x - d, y1])
    for (const [u, v] of [[0, a], [b, l]]) { pane(k.C, P, u, v, 0.5, CAP, 0); pane(k.D, P, u, v, B, 0.5, 0) }
    const J = (u: number, o: boolean) => { const p = on(P, u, 0, 0), q = on(P, u, 0, -d), T = o ? pl([p[0], p[1]], [q[0], q[1]]) : pl([q[0], q[1]], [p[0], p[1]]); pane(k.C, T, 0, d, 0.5, CAP, 0); pane(k.D, T, 0, d, B, 0.5, 0) }
    J(a, true); J(b, false); k.C.quad(on(P, a, CAP, -d), on(P, b, CAP, -d), on(P, b, CAP, 0), on(P, a, CAP, 0))
    front(k, Q, a, b, [l / 2], fine)
    for (const u of [a + 0.5, b - 0.5]) pilaster(k, Q, u, 0.9, BAND, fine, true, 0.25)
  }
  risalit(X.n, -32.9, -24.9); risalit(X.r, 6.8, 14.9)
  // the long middle with its engaged columns
  const mx = X.m - 0.45, MP = pl([mx, -24.9], [mx, 6.8]), step = 31.7 / 9, us = Array.from({ length: 9 }, (_, i) => step * (i + 0.5))
  front(k, MP, 0, 31.7, us, fine, (u) => (Math.abs(u - 15.85) < 0.1 ? DOOR : GR))
  k.C.quad(on(MP, 0, CAP, 0), on(MP, 31.7, CAP, 0), on(MP, 31.7, CAP, 0.45), on(MP, 0, CAP, 0.45))
  for (let i = 1; i < 9; i++) { const q = on(MP, step * i, 0, 0.18); column(k, [q[0], q[1]], 0.84, 0.52, fine, [1, 0], true); block(k.D, MP, step * i - 0.68, step * i + 0.68, B, 0.84, 0, 0.85) }
  block(k.D, MP, 15.85 - 1.02, 15.85 + 1.02, B, 0.78, 0, 1.0)
  for (const [y, x0, x1, up] of [[-24.9, mx, X.n, true], [6.8, mx, X.r, false], [14.9, X.a, X.r, true], [29.5, X.b, X.a, true]] as [number, number, number, boolean][]) { const P = up ? pl([x1, y], [x0, y]) : pl([x0, y], [x1, y]); pane(k.C, P, 0, x1 - x0, 0.5, CAP, 0); pane(k.D, P, 0, x1 - x0, B, 0.5, 0) }
  // behind the rear risalits, and the half-round
  const A = pl([X.a, 14.9], [X.a, 29.5]), D = pl([X.b, 29.5], [X.b, RC]); front(k, A, 0, 14.6, [1.9, 5.5, 9.1, 12.7], fine); for (const u of [3.7, 7.3, 10.9]) pilaster(k, A, u, 1.1, BAND, fine)
  front(k, D, 0, RC - 29.5, [1.65, 4.95, 8.25], fine); for (const u of [3.3, 6.6]) pilaster(k, D, u, 1.1, BAND, fine)
  for (let i = 0; i < 10; i++) { const P = pl(curveO[i], curveO[i + 1]), l = dist(curveO[i], curveO[i + 1]); front(k, P, 0, l, [l / 2], fine); for (const [a, b] of [[0, 0.55], [l - 0.55, l]]) pilaster(k, P, (a + b) / 2, 0.55, BAND, fine) }
  // ---- cornice, parapets
  const co: P2[] = [[0, -45], [X.c, -45], [X.c, -47.4], [X.f, -47.4], [X.f, -32.9], [X.n, -32.9], [X.n, -24.9], [X.m, -24.9], [X.m, 6.8], [X.r, 6.8], [X.r, 14.9], [X.a, 14.9], [X.a, 29.5], [X.b, 29.5], ...curveO, [-0.02, RC + RO]]
  cornice(k, co, fine)
  const zr = 15.9, H: P2[] = [[0, -44.9], [16.4, -44.9], [16.4, -32.6], [22.95, -32.6], [22.95, 14], [0, 14]], R0 = COR + 0.05
  parapet(k, H, R0, HIGH, 17.1, fine, false)
  parapet(k, [[X.c, -44.9], [X.c, -47.4], [X.f, -47.4], [X.f, -32.9], [X.n, -32.9], [X.n, -24.9], [22.95, -24.9]], R0, LOW, zr, fine)
  parapet(k, [[22.95, 6.8], [X.r, 6.8], [X.r, 14.9], [X.a, 14.9], [X.a, 29.5], [X.b, 29.5], ...curveO, [-0.02, RC + RO]], R0, LOW, 15.3, fine)
  // ---- roofs
  const flat = (x0: number, x1: number, y0: number, y1: number, z: number) => k.R.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z])
  flat(X.c, X.f, -47.4, -44.9, zr); flat(16.4, X.f, -44.9, -32.6, zr); flat(22.95, X.n, -32.6, -24.9, zr); flat(22.95, X.r, 6.8, 14, zr)
  const c0: P2[] = [[0, 16.7], [11.9, 16.7], [11.9, 21.4], [8.9, 21.4], [8.9, 27.7], [11.9, 27.7], [11.9, 29.5], ...arcP(RI, 10)]
  flat(0, X.r, 14, 16.7, zr); flat(11.9, X.a, 16.7, 21.4, zr); flat(8.9, X.a, 21.4, 27.7, zr); flat(11.9, X.a, 27.7, 29.5, zr)
  flat(17.3, X.b, 29.5, RC, 15.35); const na = 10, ri = arcP(17.3, na), ro = arcP(RO, na), rc = arcP(RI, na), zt = 16.3
  k.C.quad([X.b, 29.5, 15.3], [17.3, 29.5, 15.3], [17.3, 29.5, zr], [X.b, 29.5, zr]) // step down to the walkway
  k.C.quad([11.9, 29.5, zr - 0.1], [17.3, 29.5, zr - 0.1], [17.3, 29.5, zt], [11.9, 29.5, zt]); k.C.quad([17.3, 29.5, 15.3], [17.3, RC, 15.3], [17.3, RC, zt], [17.3, 29.5, zt]); flat(11.9, 17.3, 29.5, RC, zt)
  for (let i = 0; i < na; i++) { const q = (r: P2[], j: number, z: number): V3 => [...r[j], z]; k.R.quad(q(ri, i, 15.35), q(ro, i, 15.35), q(ro, i + 1, 15.35), q(ri, i + 1, 15.35)); k.C.quad(q(ri, i, 15.3), q(ri, i + 1, 15.3), q(ri, i + 1, zt), q(ri, i, zt)); k.R.quad(q(rc, i, zt), q(ri, i, zt), q(ri, i + 1, zt), q(rc, i + 1, zt)) }
  // the court: walls seen from inside, a ledge, its floor
  const ct = c0.slice().reverse(); for (let i = 0; i < ct.length - 1; i++) { const a = ct[i], b = ct[i + 1], y = Math.max(a[1], b[1]), top = y > 29.5 ? zt : zr; const P = pl(a, b); pane(k.C, P, 0, dist(a, b), 0.5, top, 0) }
  const fl = c0.map((q) => [...q, 0.5] as V3); k.D.cap([...fl, [0, RC + RI, 0.5]].filter((q, i, l) => i === 0 || Math.hypot(q[0] - l[i - 1][0], q[1] - l[i - 1][1]) > 0.02) as V3[], true)
  // the tin roof climbing to the drum
  const hole = 13.2, at = (a: number): V3 => [DC[0] + hole * Math.cos(a), DC[1] + hole * Math.sin(a), 18.25], HI = out(H, -0.3), ang = (q: P2) => Math.atan2(q[1] - DC[1], q[0] - DC[0])
  const hit = (a: number): V3 => { let best = 1e9; for (let i = 0; i < HI.length - 1; i++) { const [p, q] = [HI[i], HI[i + 1]], d: P2 = [Math.cos(a), Math.sin(a)], e: P2 = [q[0] - p[0], q[1] - p[1]], det = d[0] * e[1] - d[1] * e[0]; if (Math.abs(det) < 1e-9) continue; const w: P2 = [p[0] - DC[0], p[1] - DC[1]], t = (w[0] * e[1] - w[1] * e[0]) / det, s = (w[0] * d[1] - w[1] * d[0]) / det; if (t > 0 && s > -1e-6 && s < 1 + 1e-6) best = Math.min(best, t) } return [DC[0] + best * Math.cos(a), DC[1] + best * Math.sin(a), 17.15] }
  const as = [...new Set([...Array.from({ length: 9 }, (_, i) => -Math.PI / 2 + (i * Math.PI) / 8), ...HI.slice(1, -1).map(ang)].map((a) => +a.toFixed(5)))].sort((a, b) => a - b)
  for (let i = 0; i < as.length - 1; i++) { const a = at(as[i]), b = at(as[i + 1]), e = 1e-5; k.R.quad(a, hit(as[i] + e), hit(as[i + 1] - e), b) }
}

// ---------------------------------------------------------------- dome
const DR = 11.9, DZ = 19.7, DH = 9.05, TOPZ = 27.75
const domeR = (z: number) => DR * Math.sqrt(Math.max(0, 1 - ((z - DZ) / DH) ** 2))
function dome(k: K, fine: boolean) {
  // drum clad in tin, with its hatches
  lathe(k.R, DC, fine ? [[13.3, 18.15], [12.75, 18.35], [12.55, 19.3], [12.55, 19.5], [12.3, 19.62], [11.7, DZ + 0.06]] : [[13.3, 18.15], [12.6, 19.5], [11.7, DZ + 0.06]], fine ? 48 : 24, true)
  // the glass: nine rows of panes up to the tin cap
  const m = fine ? 7 : 4, a1 = Math.asin((TOPZ - DZ) / DH), prof: P2[] = Array.from({ length: m + 1 }, (_, i) => { const t = (a1 * i) / m; return [DR * Math.cos(t), DZ + DH * Math.sin(t)] })
  const N = fine ? 48 : 32, turn = Math.PI / N
  lathe(k.W, DC, prof, N, true, turn)
  const pt = (r: number, z: number, a: number): V3 => [DC[0] + r * Math.cos(a), DC[1] + r * Math.sin(a), z]
  // a rib up the glass: a flat band `w` wide standing `h` off it; sharp = a fine bar, two faces
  const nrm = (i: number): P2 => { const t = (a1 * i) / m, x = Math.cos(t) / DR, y = Math.sin(t) / DH, l = Math.hypot(x, y); return [x / l, y / l] }
  const rib = (p: Part, a: number, w: number, h: number, sharp: boolean) => {
    const q = (i: number, e: number, o: number): V3 => { const [r, z] = prof[i], n = nrm(i), c = pt(r + n[0] * o, z + n[1] * o, a); return [c[0] - Math.sin(a) * e, c[1] + Math.cos(a) * e, c[2]] }
    for (let i = 0; i < m; i++) {
      if (sharp) { p.quad(q(i, -w, -0.02), q(i, 0, h), q(i + 1, 0, h), q(i + 1, -w, -0.02)); p.quad(q(i, 0, h), q(i, w, -0.02), q(i + 1, w, -0.02), q(i + 1, 0, h)); continue }
      p.quad(q(i, -w, h), q(i, w, h), q(i + 1, w, h), q(i + 1, -w, h)); p.quad(q(i, -w, -0.1), q(i, -w, h), q(i + 1, -w, h), q(i + 1, -w, -0.1)); p.quad(q(i, w, h), q(i, w, -0.1), q(i + 1, w, -0.1), q(i + 1, w, h))
    }
  }
  for (let j = 0; j < 8; j++) {
    const a = ((j + 0.5) * Math.PI) / 4; rib(k.R, a, fine ? 0.36 : 0.42, 0.14, false)
    const nb = fine ? 11 : 3; for (let i = 1; i <= nb; i++) rib(k.S, a + (i * Math.PI) / 4 / (nb + 1), fine ? 0.045 : 0.07, fine ? 0.1 : 0.12, true)
  }
  if (fine) for (let i = 1; i < m; i++) { const [r, z] = prof[i], n = nrm(i), e = 0.045, at = (o: number, d: number, x: number) => pt(r - n[1] * d + n[0] * o, z + n[0] * d + n[1] * o, x); for (let j = 0; j < N; j++) { const a = ((j + 0.0) * 2 * Math.PI) / N, b = ((j + 1) * 2 * Math.PI) / N; k.S.quad(at(-0.01, -e, a), at(-0.01, -e, b), at(0.07, 0, b), at(0.07, 0, a)); k.S.quad(at(0.07, 0, a), at(0.07, 0, b), at(-0.01, e, b), at(-0.01, e, a)) } }
  // tin cap, platform and the gilded railing round the mast's foot
  const r1 = domeR(TOPZ)
  lathe(k.R, DC, fine ? [[r1 - 0.1, TOPZ - 0.1], [r1 + 0.12, TOPZ - 0.02], [r1 + 0.08, TOPZ + 0.1], [4.2, 28.28], [3, 28.55], [2.95, 28.62], [3.0, 28.72], [2.4, 28.85], [1.65, 28.95], [1.65, 29.12], [0, 29.16]] : [[r1 + 0.1, TOPZ - 0.05], [3, 28.6], [1.6, 29.0], [0, 29.16]], fine ? 32 : 16, true)
  const M: P2[] = fine ? [[0.95, 29.1], [0.9, 29.5], [0.6, 29.7], [0.66, 29.95], [0.4, 30.15], [0.5, 30.5], [0.42, 30.85], [0.25, 31.1], [0.3, 31.25], [0.22, 31.35], [0.1, 38.2], [0.17, 38.35], [0, 38.6]] : [[0.9, 29.1], [0.45, 30.6], [0.2, 31.3], [0.1, 38.3], [0, 38.6]]
  lathe(k.A, DC, M, fine ? 12 : 5, true)
  if (fine) {
    const n = 20, R = (r: number, z: number, i: number) => pt(r, z, (i * 2 * Math.PI) / n)
    for (let i = 0; i < n; i++) for (const [r, z, w] of [[1.5, 30.05, 0.06], [1.22, 29.2, 0.05]]) { k.A.quad(R(r + w, z - w, i), R(r + w, z - w, i + 1), R(r + w, z + w, i + 1), R(r + w, z + w, i)); k.A.quad(R(r + w, z + w, i), R(r + w, z + w, i + 1), R(r - w, z + w, i + 1), R(r - w, z + w, i)); k.A.quad(R(r - w, z - w, i + 1), R(r - w, z - w, i), R(r - w, z + w, i), R(r - w, z + w, i + 1)); k.A.quad(R(r - w, z - w, i), R(r - w, z - w, i + 1), R(r + w, z - w, i + 1), R(r + w, z - w, i)) }
    for (let i = 0; i < n; i++) { const a = ((i + 0.5) * 2 * Math.PI) / n; limb(k.A, pt(1.22, 29.22, a), pt(1.4, 29.6, a), 0.03, 0.03, 3); limb(k.A, pt(1.4, 29.6, a), pt(1.5, 30.0, a), 0.03, 0.03, 3) }
  } else lathe(k.A, DC, [[1.15, 29.05], [1.5, 30.05], [1.0, 30.05]], 10, true)
  // the flag, blue over yellow, blowing to the right
  const fz = 34.6, fh = 3.1, L = 4.1, nf = fine ? 8 : 2, w = (t: number) => Math.sin(t * 7) * 0.28 * t, drop = (t: number) => -0.9 * t * t, F = (t: number, v: number, e: number): V3 => [DC[0] + 0.08 + t * L * 0.94, DC[1] + w(t) + e, fz + v * fh + drop(t)]
  for (const [p, v0, v1] of [[k.Y, 0, 0.5], [k.U, 0.5, 1]] as [Part, number, number][]) {
    for (let i = 0; i < nf; i++) { const a = i / nf, b = (i + 1) / nf, e = 0.04; p.quad(F(a, v0, -e), F(b, v0, -e), F(b, v1, -e), F(a, v1, -e)); p.quad(F(b, v0, e), F(a, v0, e), F(a, v1, e), F(b, v1, e)); v0 ? p.quad(F(a, v1, -e), F(b, v1, -e), F(b, v1, e), F(a, v1, e)) : p.quad(F(a, v0, e), F(b, v0, e), F(b, v0, -e), F(a, v0, -e)) }
    p.quad(F(1, v0, -0.04), F(1, v0, 0.04), F(1, v1, 0.04), F(1, v1, -0.04)); p.quad(F(0, v0, 0.04), F(0, v0, -0.04), F(0, v1, -0.04), F(0, v1, 0.04))
  }
  // the curved service ladder, at the place it has in the photo of 2025
  if (fine) {
    const a = -Math.PI / 2 - 0.76, nl = 8, zs = Array.from({ length: nl + 1 }, (_, i) => { const t = (i / nl) * 1.28; return t }), q = (i: number, e: number, o: number): V3 => { const t = zs[i], x = Math.cos(t) / DR, y = Math.sin(t) / DH, l = Math.hypot(x, y), c = pt(DR * Math.cos(t) + (x / l) * o, DZ + DH * Math.sin(t) + (y / l) * o, a); return [c[0] - Math.sin(a) * e, c[1] + Math.cos(a) * e, c[2]] }
    for (let i = 0; i < nl; i++) for (const e of [-0.32, 0.32]) { limb(k.S, q(i, e, 0.25), q(i + 1, e, 0.25), 0.045, 0.045, 3); limb(k.S, q(i, e, 0.95), q(i + 1, e, 0.95), 0.035, 0.035, 3); limb(k.S, q(i, e, 0.25), q(i + 1, e, 0.95), 0.025, 0.025, 3) }
    for (let i = 0; i <= nl; i++) { limb(k.S, q(i, -0.34, 0.25), q(i, 0.34, 0.25), 0.04, 0.04, 3); for (const e of [-0.32, 0.32]) limb(k.S, q(i, e, -0.05), q(i, e, 0.97), 0.035, 0.035, 3) }
  }
}

// ---------------------------------------------------------------- figures
/** One standing or sitting figure in a long coat; hands given as offsets from its shoulders. */
function person(p: Part, x: number, y: number, z: number, h: number, o: { sit?: boolean; lh?: V3; rh?: V3; look?: number }, fine: boolean) {
  const s = h / 1.8, c = Math.cos(o.look ?? 0), e = Math.sin(o.look ?? 0), q = (a: number, b: number, d: number): V3 => [x + (a * c - b * e) * s, y + (a * e + b * c) * s, z + d * s], n = fine ? 6 : 4
  const hip = o.sit ? 0.55 : 0.95
  if (o.sit) { limb(p, q(0, 0.12, 0.3), q(0, 0.1, 0.5), 0.34 * s, 0.32 * s, n); if (fine) for (const d of [-0.13, 0.13]) { limb(p, q(d, 0, 0.55), q(d * 1.3, -0.5, 0.52), 0.13 * s, 0.1 * s, 4); limb(p, q(d * 1.3, -0.5, 0.5), q(d * 1.3, -0.52, 0.05), 0.1 * s, 0.08 * s, 4) } else limb(p, q(0, -0.1, 0.5), q(0, -0.5, 0.1), 0.22 * s, 0.16 * s, n) }
  else { limb(p, q(0, 0, 0.05), q(0, 0, hip), 0.26 * s, 0.2 * s, n); if (fine) for (const d of [-0.12, 0.12]) limb(p, q(d, -0.1, 0.05), q(d, -0.03, 0.8), 0.13 * s, 0.14 * s, 4) }
  limb(p, q(0, 0.02, hip), q(0, 0, hip + 0.45), 0.2 * s, 0.25 * s, n)
  const hd = q(0, -0.03, hip + 0.78); lathe(p, [hd[0], hd[1]], fine ? [[0, hd[2] - 0.15 * s], [0.09 * s, hd[2] - 0.1 * s], [0.115 * s, hd[2] + 0.01 * s], [0.08 * s, hd[2] + 0.11 * s], [0, hd[2] + 0.15 * s]] : [[0, hd[2] - 0.2 * s], [0.13 * s, hd[2]], [0, hd[2] + 0.15 * s]], fine ? 7 : 4, true)
  if (!fine) return
  limb(p, q(0, 0, hip + 0.45), q(0, -0.01, hip + 0.68), 0.12 * s, 0.07 * s, 6)
  for (const [d, a] of [[-1, o.lh ?? [-0.12, -0.12, -0.55]], [1, o.rh ?? [0.12, -0.12, -0.55]]] as [number, V3][]) { const S = q(d * 0.25, 0, hip + 0.47), E = q(d * 0.25 + a[0] * 0.5 + d * 0.06, a[1] * 0.35, hip + 0.47 + a[2] * 0.5), F = q(d * 0.25 + a[0], a[1], hip + 0.47 + a[2]); limb(p, S, E, 0.095 * s, 0.075 * s, 4); limb(p, E, F, 0.075 * s, 0.055 * s, 4) }
}
/** The four bronze groups on their dark pedestals beside the steps and the niches. */
function groups(k: K, fine: boolean) {
  const y = -48.55
  for (const [x, w] of [[-22.3, 1.15], [-13.75, 1.2], [13.75, 1.2], [22.3, 1.15]]) { prism(k.D, rect(x - w, x + w, y - 0.95, -47.4), B, 0.85); if (fine) prism(k.D, rect(x - w - 0.15, x + w + 0.15, y - 1.1, -47.4), B, 0.3) }
  const z = 0.85, P = k.Z
  person(P, -22.0, y + 0.1, z, 2.75, { rh: [0.35, -0.25, 0.25], lh: [-0.1, -0.25, -0.4] }, fine); person(P, -22.95, y - 0.1, z, 2.3, { sit: true, look: -0.3 }, fine)
  person(P, -14.1, y + 0.15, z, 2.85, { rh: [0.15, -0.3, -0.35] }, fine); person(P, -13.1, y, z, 2.3, { look: 0.35, lh: [-0.2, -0.25, -0.2] }, fine)
  person(P, 13.95, y + 0.3, z + 0.3, 2.85, { lh: [-0.35, -0.3, -0.1] }, fine); person(P, 13.35, y - 0.25, z, 2.4, { sit: true, look: -0.2, rh: [0.2, -0.35, -0.2] }, fine)
  person(P, 21.95, y + 0.1, z, 2.85, { rh: [0.2, -0.3, -0.25] }, fine); person(P, 22.95, y, z, 1.95, { look: 0.3 }, fine)
}

// ---------------------------------------------------------------- the middle and the roof's small things
function middle(k: K, fine: boolean) {
  // the portico's middle bay lies on the axis
  const BW = pl([-1.8, -42.4], [1.8, -42.4])
  storey(k, k.D, BW, 0, 3.6, FLOOR - 0.1, BAND, [1.8], { s: FLOOR + 0.05, t: 4.1, w: 1.5, door: true }, fine)
  storey(k, k.C, BW, 0, 3.6, BAND, 9, [1.8], MID, fine); storey(k, k.C, BW, 0, 3.6, 9, CAP, [1.8], UP, fine)
  medallion(k, pl([-6, -44.9], [6, -44.9]), 6, fine)
  medallion(k, pl([22.95, -15], [22.95, -3]), 6, fine); medallion(k, pl([-22.95, -3], [-22.95, -15]), 6, fine)
  // chimneys and hoods, from [H]
  const ch = (x: number, y: number, z0: number, z1: number, s: number) => { prism(k.C, rect(x - s, x + s, y - s, y + s), z0, z1 - 0.12); prism(k.R, rect(x - s - 0.1, x + s + 0.1, y - s - 0.1, y + s + 0.1), z1 - 0.12, z1, true) }
  for (const [x, y] of fine ? [[-13.6, -39.2], [-12.3, -39.9], [-11, -38.2], [-7, -41.5], [-4.6, -41.4], [-14, 3.5], [-13.8, 0.4], [13, -39], [14.6, -36.5], [17.5, -27], [18.5, -23.5], [19, 2], [15, 6]] : [[-12.3, -39.5], [-14, 2], [14, -38], [18, -25]]) ch(x, y, 17, 18.75, 0.38)
  ch(-10, 9, 17, 19.1, 1.1); ch(9, 9.5, 17, 18.9, 0.9)
  // the row of cooling units on the rear roof
  for (const [a0, a1] of [[1.37, 1.86], [0.86, 1.34]]) for (let i = 0; i < (fine ? 6 : 2); i++) { const n = fine ? 6 : 2, a = a0 + ((a1 - a0) * (i + 0.5)) / n, r = 19.9, P = pl([r * Math.cos(a) + Math.sin(a) * 0, RC + r * Math.sin(a)], [r * Math.cos(a) - Math.sin(a), RC + r * Math.sin(a) + Math.cos(a)]), w = fine ? 0.72 : 2.3
    prism(k.R, ([[0.55, -w], [0.55, w], [-0.55, w], [-0.55, -w]] as P2[]).map(([o, t]): P2 => [(r + o) * Math.cos(a) - t * Math.sin(a), RC + (r + o) * Math.sin(a) + t * Math.cos(a)]), 15.3, 17.0); if (fine) { const c = on(P, 0, 0, 0); lathe(k.S, [c[0], c[1]], [[0.42, 16.95], [0.42, 17.15], [0, 17.15]], 6, true) } }
  // hatches in the drum
  if (fine) for (const a of [-2.3, -0.9, 0.7, 2.4]) { const c: P2 = [DC[0] + 12.45 * Math.cos(a), DC[1] + 12.45 * Math.sin(a)], P = pl([c[0] + Math.sin(a) * 0.45, c[1] - Math.cos(a) * 0.45], [c[0] - Math.sin(a) * 0.45, c[1] + Math.cos(a) * 0.45]); block(k.S, P, 0, 0.9, 18.5, 19.25, -0.2, 0.32) }
}

/** Moves everything of the dark stone below the paving (z 0) into the light grey part, cutting the faces that cross it. */
function plinth(from: Part, to: Part) {
  const src = { pos: from.pos, nrm: from.nrm, uv: from.uv }
  from.pos = []; from.nrm = []; from.uv = []
  const cut = (a: V3, b: V3): V3 => { const [l, h] = a[2] < b[2] ? [a, b] : [b, a], t = -l[2] / (h[2] - l[2]); return [l[0] + (h[0] - l[0]) * t, l[1] + (h[1] - l[1]) * t, 0] }
  for (let i = 0; i < src.pos.length; i += 9) {
    const v = [0, 3, 6].map((j): V3 => [src.pos[i + j], -src.pos[i + j + 2], src.pos[i + j + 1]]), e = 1e-6
    if (v.every((p) => p[2] >= -e)) { from.pos.push(...src.pos.slice(i, i + 9)); from.nrm.push(...src.nrm.slice(i, i + 9)); from.uv.push(...src.uv.slice((i / 9) * 6, (i / 9) * 6 + 6)); continue }
    for (const [part, keep] of [[from, 1], [to, -1]] as [Part, number][]) {
      const q: V3[] = []
      v.forEach((a, j) => { const b = v[(j + 1) % 3]; if (a[2] * keep >= -e) q.push(a); if ((a[2] > e && b[2] < -e) || (a[2] < -e && b[2] > e)) q.push(cut(a, b)) })
      if (q.some((p) => p[2] * keep > e)) for (let j = 1; j + 1 < q.length; j++) part.tri(q[0], q[j], q[j + 1])
    }
  }
}

export function model(fine: boolean) {
  const h = kit(fine), k = kit(fine), cx = 0.6 // the axis lies 0.6 m right of the anchor
  half(h, fine); dome(k, fine); groups(k, fine); middle(k, fine)
  const w = kit(fine)
  add(h, w, (x, y, z) => [x + cx, y, z], false); add(h, w, (x, y, z) => [cx - x, y, z], true); add(k, w, (x, y, z) => [x + cx, y, z], false)
  plinth(w.D, w.R)
  raise([...new Set(KEYS.map((n) => w[n]))], LIFT)
  const list: { part: Part; material: MaterialSpec }[] = [{ part: w.C, material: STONE }, { part: w.D, material: DARK }, { part: w.R, material: TIN }, { part: w.GL, material: GLASS }, { part: w.W, material: DOME }, { part: w.A, material: GOLD }]
  if (fine) list.push({ part: w.O, material: OAK }, { part: w.Z, material: BRONZE }, { part: w.S, material: STEEL }, { part: w.U, material: BLUE }, { part: w.Y, material: YELLOW })
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-verkhovna-rada', 'Verkhovna Rada', model(fine), fine)
