/**
 * Refectory Church of Saints Anthony and Theodosius with its refectory hall, Kyiv Pechersk Lavra, 1893-1895.
 *
 * Origin: the axis of the great dome, on the ground. +x runs to the altar (azimuth 67), +y to the north side
 * (azimuth 337, the placement's bearing). z = 0 is the paved court at the hall's west front.
 *
 * Sources
 * - Plan: OpenStreetMap relation/9395265 (outline), relation/9395264 (hall), way/676659094 (dome), ODbL.
 * - Wikimedia Commons photos, by which every height and plan offset was measured with ten cameras fitted together:
 *   "Refectory Church dome 2018 G1" (George Chernilevsky, public domain); "Трапезна церква Антонія і Феодосія
 *   Печерських 22" (Oleksandr Malyon, CC BY-SA 4.0); "Київ, Трапезний собор Антонія і Феодосія 20250530 185417
 *   01, 02, 04" (Качуровська, CC BY-SA 4.0); "Трапезна церква (Трапезний собор) святих Антонія і Феодосія
 *   Печерських" (Волтарс, CC BY-SA 4.0); "Refectory Church (Kiev Pechersk Lavra) 20190505" (Suicasmo, CC BY-SA
 *   4.0); "Палата трапезн 01" (Сарапулов, CC BY-SA 4.0); "Київ Трапезна церква Антонія і Феодосія Печерських 1, 3"
 *   (SnizhokAM, CC BY-SA 4.0); "Dormition and Refectory Churches Lavra" (Daniel Kraft, CC BY-SA 3.0); "Кухня
 *   трапезної Верхньої Лаври і бані Трапезної церкви" (Vi Ko, CC BY-SA 4.0); "С колокольни 2" (SergKh78, CC BY-SA
 *   4.0). Night: "Трапезний собор 02" (Kon v ant, CC BY-SA 4.0).
 *
 * Published: dome about 20 m across (board on site; measured here 19.7 m).
 * Measured from the photos, within about 0.2 m: the crosses, domes, cornices, string courses, windows, piers,
 *   hall bays, belfry and chimneys.
 * Estimated: the hall's south wall where the old kitchen hides it, the hall roof's far slope, the depth of the
 *   belfry, the stairs on the south and east, all relief depths.
 * Simplified: the scales on the gilt onions, the lace of the crosses and canopies, the ornament inside panels;
 *   fewer dentils and rosettes than there are; the icons in the lantern are dark panels.
 * Left out: the old kitchen and its link on the south (relation/9395266) and the Annunciation church
 *   (relation/9395267), which are buildings of their own; the fenced grave by the north wall; cameras and wires.
 * In doubt: the rays' order of worn and bright leaf; the south diagonal door, partly hidden in every photo.
 *
 * Night: one night photo shows the church dark but for street lamps, so nothing is floodlit. Only the hall's
 * tall lower windows are named `window` (lit at dusk in "Trapesna1", Laila nav, CC BY-SA 4.0).
 *
 * LIFT: the map's terrain drops 6 m along the building, while the real court is level to the piers and falls
 * about 2 m round the altar. The model's street stands LIFT above y = 0, on a granite foot, so that the steps
 * of the high north-west side are not buried.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block, box, curve, lathe, mould, ngon, on, plane as plane3, plate, raise, save, thin, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 5.5
const WHITE = finish('plaster-white', 0xf4f1eb), GREEN = finish('roof-green', 0x36875a, 0.7), UMBER = finish('roof-umber', 0x5c5250, 0.75), LEAF = finish('gold-leaf', 0xe3b04a, 0.26, 1)
const GRANITE = finish('plinth-granite', 0x9b9890), IRON = finish('iron-dark', 0x4a4746, 0.6), SASH = finish('sash-brown', 0x7c4c3e), WORN = finish('leaf-worn', 0x5b4a38, 0.7)
const GLASS = { name: 'glass', color: 0x3f474f, roughness: 0.35 } as MaterialSpec, WINDOW = { name: 'window', color: 0x64798a, roughness: 0.4 } as MaterialSpec

type P2 = [number, number]
const plane = (a: P2, b: P2) => plane3([...a, 0], [...b, 0])
const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const TAU = Math.PI * 2

// ---- plan, metres from the dome's axis: x to the altar, y to the north
const HX = -40.8, HE = -11.4, HN = 9.5, HS = -8.4, HM = 0.55 // the hall
const PX0 = 2.95, PX1 = 5.75, PY = 12.65, OY = 11, OX = 11, OK = 5.2, FY = 11.65 // piers, octagon, flanks
const CX = 15.5, CY = 10.3, AX = 14.8, AR = 4.4 // chapels, apse
const EAVE = 11.4, TOP = 15.5, STR = 7.6
const PD = 11 - ((OY - OK) / (OX - 4.6)) * (PX1 - 4.6) // where the octagon's slanting side meets a pier

/** The dome from its springing to the lantern's foot. */
const DOME: P2[] = [[9.72, 17.5], [9.6, 18.3], [9.1, 19.35], [8.55, 20.15], [7.85, 21], [6.9, 21.95], [5.5, 22.95], [3.85, 23.7], [1.5, 24.2]]
/** An onion with its neck on a cornice of radius 1.12 at z 0; the ball sits at 3.55, the cross ends at 6.1. */
const ONION: P2[] = [[1.02, 0], [0.9, 0.18], [1.03, 0.6], [1.1, 1.05], [1.02, 1.5], [0.78, 1.92], [0.42, 2.35], [0.2, 2.75], [0.11, 3.3]]

export function church(fine: boolean) {
  const W = new Part(), G = new Part(), U = new Part(), AU = new Part(), WN = new Part(), GR = new Part()
  const GL = fine ? new Part() : U, IR = fine ? new Part() : U, SB = new Part(), WO = fine ? new Part() : U

  /** The back of a block that is seen from behind. */
  const rear = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number) => p.quad(on(P, u1, z0, d), on(P, u0, z0, d), on(P, u0, z1, d), on(P, u1, z1, d))
  // ---- small forms on a wall
  /** A direction in a wall's own terms: along it, up, out of it. */
  const dir = (P: Plane, u: number, z: number, d: number): V3 => { const v: V3 = [P.u[0] * u + P.n[0] * d, P.u[1] * u + P.n[1] * d, z], l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
  /** A quad with a normal at each corner, so that small relief shades softly and its corners are shared. */
  const soft = (p: Part, q: [V3, V3, V3, V3], n: [V3, V3, V3, V3]) => { p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]]) }
  /** A band along a path of its top edge: `h` high, `d` out, with a dark tin cover. */
  const band = (P: Plane, path: P2[], h: number, d: number, tin = true, part = W) => {
    if (!fine) { // one dark line
      for (let i = 0; i < path.length - 1; i++) { const [a, b] = [path[i], path[i + 1]], q = (p: P2, dz: number, e: number) => on(P, p[0], p[1] + dz, e), p = tin ? U : part; p.quad(q(a, -0.12, 0), q(b, -0.12, 0), q(b, 0.07, d), q(a, 0.07, d)); p.quad(q(a, 0.07, d), q(b, 0.07, d), q(b, 0.16, 0), q(a, 0.16, 0)) }
      return
    }
    for (let i = 0; i < path.length - 1; i++) {
      const [a, b] = [path[i], path[i + 1]], q = (p: P2, dz: number, e: number) => on(P, p[0], p[1] + dz, e)
      part.quad(q(a, -h, d), q(b, -h, d), q(b, 0, d), q(a, 0, d)); part.quad(q(a, -h, 0), q(b, -h, 0), q(b, -h, d), q(a, -h, d))
      if (!tin) { part.quad(q(a, 0, d), q(b, 0, d), q(b, 0, 0), q(a, 0, 0)); continue }
      const e = d, t = 0.07
      U.quad(q(a, 0, e), q(b, 0, e), q(b, t, e), q(a, t, e)); U.quad(q(a, t, e), q(b, t, e), q(b, t + 0.06, 0), q(a, t + 0.06, 0))
    }
    for (const [p, s] of [[path[0], 0], [path[path.length - 1], 1]] as const) {
      const c = [on(P, p[0], p[1] - h, 0), on(P, p[0], p[1] - h, d), on(P, p[0], p[1], d), on(P, p[0], p[1], 0)] as [V3, V3, V3, V3]
      s ? part.quad(c[1], c[0], c[3], c[2]) : part.quad(...c)
    }
  }
  /** Points of an arch from left to right. */
  const arc = (u: number, z: number, r: number, n: number, a0 = 0): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI - a0 - ((Math.PI - 2 * a0) * i) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] as P2 })
  /** A raised arch between two radii; `tin`: a dark line along its back. */
  const ring = (P: Plane, u: number, z: number, r0: number, r1: number, d: number, n: number, tin = false, a0 = 0, part = W) => {
    const I = arc(u, z, r0, n, a0), O = arc(u, z, r1, n, a0), T = arc(u, z, r1 + 0.06, n, a0), splay = r1 - r0 < 0.4 || !fine
    const rad = (i: number, k: number, o: number) => { const x = (O[i][0] - u) / r1, y = (O[i][1] - z) / r1; return dir(P, x * k, y * k, o) }
    const strip4 = (p: Part, A: P2[], da: number, B: P2[], db: number, i: number, ka: number, oa: number, kb = ka, ob = oa) => soft(p, [on(P, ...A[i], da), on(P, ...A[i + 1], da), on(P, ...B[i + 1], db), on(P, ...B[i], db)], [rad(i, ka, oa), rad(i + 1, ka, oa), rad(i + 1, kb, ob), rad(i, kb, ob)])
    for (let i = 0; i < n; i++) {
      if (splay) strip4(part, I, 0, O, d, i, -0.5, 1, 0, 1)
      else { strip4(part, I, d, O, d, i, 0, 1); strip4(part, I, 0, I, d, i, -1, 0) }
      if (!tin) strip4(part, O, d, O, 0, i, 1, 0)
      else { strip4(U, O, d, T, d, i, 0, 1); strip4(U, T, d, T, 0, i, 1, 0) }
    }
    if (!splay) for (const [i, s] of [[0, 1], [n, -1]] as const) { const q = [on(P, ...O[i], 0), on(P, ...I[i], 0), on(P, ...I[i], d), on(P, ...O[i], d)] as [V3, V3, V3, V3]; s > 0 ? part.quad(...q) : part.quad(q[1], q[0], q[3], q[2]) }
  }
  /** A square ornament panel: a raised frame round a raised boss. */
  const panel = (P: Plane, u: number, z: number, s: number, h = s) => {
    if (!fine) return
    const o = s / 2, k = h / 2, m = 0.07, d = 0.08, R = (t: number): P2[] => [[t - o, t - k], [o - t, t - k], [o - t, k - t], [t - o, k - t]], O = R(0), M = R(m), I = R(2 * m), q = (p: P2, e: number) => on(P, u + p[0], z + p[1], e)
    const N = (t: number) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => dir(P, x * t, y * t, 1)), no = N(1), nm = N(0), ni = N(-1)
    for (let a = 0; a < 4; a++) { const b = (a + 1) % 4; soft(W, [q(O[a], 0), q(O[b], 0), q(M[b], d), q(M[a], d)], [no[a], no[b], nm[b], nm[a]]); soft(W, [q(M[a], d), q(M[b], d), q(I[b], 0), q(I[a], 0)], [nm[a], nm[b], ni[b], ni[a]]) }
    if (s < 0.7) return
    const g = (Math.min(o, k) - 2 * m) * 0.8, c = on(P, u, z, 0.09), D: P2[] = [[0, -g], [g, 0], [0, g], [-g, 0]]
    for (let a = 0; a < 4; a++) W.tri(q(D[a], 0), q(D[(a + 1) % 4], 0), c)
  }
  const dentils = (P: Plane, u0: number, u1: number, z: number, step = 0.5, h = 0.24, d = 0.16) => {
    if (!fine) return
    const n = Math.max(1, Math.round((u1 - u0) / (step * 2.15))), s = (u1 - u0) / n
    const N = [dir(P, -1, -0.7, 1), dir(P, 1, -0.7, 1), dir(P, 1, 0, 1), dir(P, -1, 0, 1)]
    for (let i = 0; i < n; i++) { const u = u0 + s * (i + 0.5), w = s * 0.25, C: P2[] = [[u - w, z], [u + w, z], [u + w, z + h], [u - w, z + h]], a = C.map((c) => on(P, ...c, 0)), b = C.map((c) => on(P, ...c, d)); for (const [j, k] of [[0, 1], [1, 2], [3, 0]]) soft(W, [a[j], a[k], b[k], b[j]], [N[j], N[k], N[k], N[j]]); soft(W, [b[0], b[1], b[2], b[3]], [N[0], N[1], N[2], N[3]]) }
  }
  const rosettes = (P: Plane, u0: number, u1: number, z: number) => {
    if (!fine) return
    const n = Math.max(1, Math.round((u1 - u0) / 1.4)), s = (u1 - u0) / n
    for (let i = 0; i < n; i++) { const u = u0 + s * (i + 0.5), q = Array.from({ length: 6 }, (_, k) => on(P, u + 0.2 * Math.cos((k * TAU) / 6), z + 0.2 * Math.sin((k * TAU) / 6), 0)), c = on(P, u, z, 0.12), N = q.map((_, k) => dir(P, Math.cos((k * TAU) / 6), Math.sin((k * TAU) / 6), 0.8)); q.forEach((a, k) => W.tri(a, q[(k + 1) % 6], c, undefined, undefined, undefined, [N[k], N[(k + 1) % 6], P.n as V3])) }
  }
  /** Horizontal joints of the lower walls, drawn as thin courses. */
  const courses = (P: Plane, spans: P2[], zs = [5]) => { if (fine) for (const z of zs) for (const [a, b] of spans) if (b - a > 0.1) block(W, P, a, b, z, z + 0.12, 0, 0.09, false) }
  const win = (u: number, w: number, sill: number, top: number, o: Partial<Hole> = {}): Hole => ({ u, w, sill, top, fill: GL, depth: 0.35, bars: fine ? { v: 1, h: 2, part: IR } : undefined, ...o })
  /** A plinth under a wall, its granite foot down to y = 0: it stands `e` out and slopes back at 2.1. */
  const plinth = (P: Plane, u0: number, u1: number, g: number, holes: Hole[] = [], e = 0.16, m0 = e, m1 = e, t0 = 1.85, t1 = 2.2) => {
    const Q: Plane = { ...P, o: on(P, 0, 0, e) }, a = u0 - m0, b = u1 + m1
    wall(W, Q, a, b, g, t0, holes.map((h) => ({ ...h })), fine)
    W.quad(on(P, a, t0, e), on(P, b, t0, e), on(P, u1, t1, 0), on(P, u0, t1, 0))
    block(GR, P, a - 0.04, b + 0.04, -LIFT, g, 0, e + 0.07, fine); if (!fine) GR.quad(on(P, a - 0.04, g, e + 0.07), on(P, b + 0.04, g, e + 0.07), on(P, b + 0.04, g, 0), on(P, a - 0.04, g, 0))
    for (const [u, v, s] of [[a, u0, 1], [b, u1, -1]] as const) { const q = [on(P, u, g, 0), on(P, u, g, e), on(P, u, t0, e), on(P, u, t0, 0)] as [V3, V3, V3, V3]; s > 0 ? W.quad(...q) : W.quad(q[1], q[0], q[3], q[2]); const t = [on(P, u, t0, 0), on(P, u, t0, e), on(P, v, t1, 0)] as [V3, V3, V3]; s > 0 ? W.tri(...t) : W.tri(t[1], t[0], t[2]) }
  }
  /** The string course at the foot of the upper wall, rising in a pointed hood over each window. */
  const hooded = (P: Plane, u0: number, u1: number, z: number, wins: number[], r = 1) => {
    const path: P2[] = [[u0, z]]
    for (const u of wins) { if (!fine) { path.push([u - r, z], [u, z + 0.75], [u + r, z]); continue } path.push([u - r - 0.25, z], [u - r * 0.95, z + 0.14], [u - r * 0.72, z + 0.5], [u - r * 0.34, z + 0.74], [u, z + 0.84], [u + r * 0.34, z + 0.74], [u + r * 0.72, z + 0.5], [u + r * 0.95, z + 0.14], [u + r + 0.25, z]) }
    path.push([u1, z]); band(P, path, 0.42, 0.18)
  }
  /** The cornice of the low walls: rosettes, dentils, mouldings, up to z. */
  const cornice = (P: Plane, u0: number, u1: number, z: number, m0 = 0, m1 = 0, gap?: P2) => {
    for (const [a, b] of gap ? [[u0, gap[0]], [gap[1], u1]] : [[u0, u1]]) { rosettes(P, a + 0.1, b - 0.1, z - 1.05); dentils(P, a, b, z - 0.76) }
    const c: P2[] = fine ? [[0, z - 0.5], [0.18, z - 0.5], [0.2, z - 0.28], [0.42, z]] : [[0, z - 0.6], [0.42, z]]
    const e = (o: number, k: number) => (k ? u1 + o * m1 : u0 - o * m0)
    for (let i = 0; i < c.length - 1; i++) W.quad(on(P, e(c[i][0], 0), c[i][1], c[i][0]), on(P, e(c[i][0], 1), c[i][1], c[i][0]), on(P, e(c[i + 1][0], 1), c[i + 1][1], c[i + 1][0]), on(P, e(c[i + 1][0], 0), c[i + 1][1], c[i + 1][0]))
  }

  // ---- the refectory hall
  const bayLow = (P: Plane, u: number, front: boolean) => {
    if (fine) { ring(P, u, 4.05, 1.02, 1.2, 0.1, 10); ring(P, u, 4.05, 1.5, 2, 0.24, 9, front) } else ring(P, u, 4.05, 1.5, 2, 0.2, 5)
  }
  const pier = (P: Plane, u0: number, u1: number) => {
    const w = u1 - u0, m = (u0 + u1) / 2
    if (fine) { block(W, P, u0, u1, 1.1, 3.6, 0, 0.2, false); W.quad(on(P, u0, 1.1, 0), on(P, u1, 1.1, 0), on(P, u1, 1.1, 0.2), on(P, u0, 1.1, 0.2)) }
    if (!fine) return
    block(W, P, u0 - 0.06, u1 + 0.06, 3.62, 3.98, 0, 0.3); block(U, P, u0 - 0.12, u1 + 0.12, 3.98, 4.08, 0, 0.38)
    if (w > 0.9) for (const z of [1.95, 2.85]) panel({ ...P, o: on(P, 0, 0, 0.2) }, m, z, 0.5)
  }
  /** Upper storey: `wins` [u, width, top], arches over them all, blind ones where `blind`. */
  const bayUp = (P: Plane, us: number[], blind: number[], mid?: number): Hole[] => {
    const hs: Hole[] = []
    us.forEach((u, i) => {
      const big = i === mid, t = big ? 9.95 : 9.5, w = big ? 0.8 : 0.68
      if (!blind.includes(i)) hs.push(win(u, w, 8, t, { depth: 0.16, bars: fine ? { v: 1, h: 2, part: SB } : undefined }))
      if (fine) ring(P, u, t - w / 2 + 0.12, w / 2 + 0.06, big ? 0.72 : 0.56, 0.17, 5, true, 0.12)
    })
    if (fine) { const e = [us[0] - 0.56, ...us.slice(1).map((u, i) => (u + us[i]) / 2), us[us.length - 1] + 0.56]; for (const u of e) { block(W, P, u - 0.12, u + 0.12, 8, 9.12, 0, 0.17, false); block(W, P, u - 0.18, u + 0.18, 9.12, 9.3, 0, 0.23) } block(W, P, e[0] - 0.12, e[e.length - 1] + 0.12, 7.78, 7.98, 0, 0.24) }
    return hs
  }
  const pilaster = (P: Plane, u: number, w = 0.85) => { if (!fine) return; block(W, P, u - w / 2, u + w / 2, 7.45, 10, 0, 0.13); for (const z of [7.95, 8.72, 9.49]) panel({ ...P, o: on(P, 0, 0, 0.13) }, u, z, 0.56) }
  const spandrel = (P: Plane, u: number) => { if (fine) plate(W, P, [[u - 0.42, 6.12], [u, 5.35], [u + 0.42, 6.12]], 0, 0.08) }
  const hallWall = (P: Plane, L: number, lows: { u: number; w: number; sill: number; top: number; fill: Part }[], ups: { us: number[]; blind: number[]; mid?: number }[], pil: number[], ends: [number, number], foot = 0.42) => {
    // plinth, broken by a door
    const door = lows.find((l) => l.sill < 1), lh = lows.map((l) => win(l.u, l.w, l.sill, l.top, { fill: l.fill, depth: 0.3, bars: fine ? (l.sill < 1 ? undefined : { v: 3, h: 3, part: SB }) : undefined }))
    if (door) { plinth(P, 0, door.u - door.w / 2, foot, [], 0.16, ends[0] * 0.16, 0, 0.98, 1.2); plinth(P, door.u + door.w / 2, L, foot, [], 0.16, 0, ends[1] * 0.16, 0.98, 1.2); block(GR, P, door.u - 2, door.u + 2, -LIFT, 0.14, 0, 1.3); block(GR, P, door.u - 1.6, door.u + 1.6, 0.14, 0.3, 0, 0.85) }
    else plinth(P, 0, L, foot, [], 0.16, ends[0] * 0.16, ends[1] * 0.16, 0.98, 1.2)
    wall(W, P, 0, L, door ? 0.3 : 0.98, 7.3, lh, fine, 5)
    const eu = [0, ...lows.flatMap((l) => [l.u - 1.35, l.u + 1.35]), L]
    for (let i = 0; i < eu.length; i += 2) if (eu[i + 1] - eu[i] > 0.4) pier(P, eu[i], eu[i + 1])
    for (const l of lows) { bayLow(P, l.u, L < 10); if (fine && l.sill > 1) block(W, P, l.u - 1.15, l.u + 1.15, l.sill - 0.16, l.sill, 0, 0.16) }
    for (let i = 0; i < eu.length; i += 2) if (eu[i + 1] - eu[i] > 1) spandrel(P, i === 0 ? Math.max(0.75, lows[0].u - 2.35) : i === eu.length - 2 ? Math.min(L - 0.75, lows[lows.length - 1].u + 2.35) : (eu[i] + eu[i + 1]) / 2)
    band(P, [[0, 7.12], [L, 7.12]], 0.5, 0.26)
    wall(W, P, 0, L, 7.12, 11.1, ups.flatMap((b) => bayUp(P, b.us, b.blind, b.mid)), fine)
    for (const u of pil) pilaster(P, u)
    cornice(P, 0, L, 11.1, ends[0] ? 1 : 0, ends[1] ? 1 : 0, ups[0].mid ? [L / 2 - 0.85, L / 2 + 0.85] : undefined)
  }
  const NW = plane([HE, HN], [HX, HN]), LN = HE - HX, bn = [3.35, 7.75, 12.25, 16.75, 21.35, 26.15], big = (u: number) => ({ u, w: 1.9, sill: 1.35, top: 5, fill: WN })
  hallWall(NW, LN, bn.map(big), bn.map((u) => ({ us: [u - 1.13, u, u + 1.13], blind: [1] })), [1.15, 5.55, 10, 14.5, 19.05, 23.75, 28.5], [0, 1])
  // the west front, its middle bay a little forward
  const WP = plane([HX, HN], [HX, HS]), WD = 0.22
  const side = (u0: number, u1: number, c: number, ends: [number, number]) => { const P: Plane = { ...WP, o: on(WP, u0, 0) }, L = u1 - u0, k = c - u0; hallWall(P, L, [{ ...big(k), w: 2 }], [{ us: [k - 1.13, k, k + 1.13], blind: [1] }], [ends[0] ? 0.75 : 0.48, ends[1] ? L - 0.75 : L - 0.48], ends) }
  side(0, 5.72, 3.03, [1, 0]); side(12.2, HN - HS, 14.85, [0, 1])
  { const P: Plane = { ...WP, o: on(WP, 5.72, 0, WD) }, L = 6.48, k = 3.24
    hallWall(P, L, [{ u: k, w: 2.4, sill: 0.3, top: 5.05, fill: IR }], [{ us: [k - 1.12, k, k + 1.12], blind: [], mid: 1 }], [0.55, L - 0.55], [0, 0])
    for (const u of [0, L]) { const q = [on(P, u, -LIFT, -WD), on(P, u, -LIFT, 0), on(P, u, 11.1, 0), on(P, u, 11.1, -WD)] as [V3, V3, V3, V3]; u ? W.quad(q[1], q[0], q[3], q[2]) : W.quad(...q) }
    if (fine) { // door: two leaves with their transom and a scrolled fanlight, a lantern on either side
      const D: Plane = { ...P, o: on(P, 0, 0, -0.3) }
      block(IR, D, k - 0.05, k + 0.05, 0.3, 3.85, 0, 0.1); block(IR, D, k - 1.2, k + 1.2, 3.78, 3.95, 0, 0.14)
      for (const s of [-1, 1]) for (const [a, b] of [[0.5, 1.7], [1.95, 3.55]]) block(IR, D, k + s * 0.6 - 0.42, k + s * 0.6 + 0.42, a, b, 0, 0.07)
      ring(D, k, 3.95, 0.5, 0.6, 0.09, 8, false, 0, SB)
      for (const s of [-1, 1]) lantern(P, k + s * 1.98, 3.3)
    } }
  /** An iron wall lantern on a bracket. */
  function lantern(P: Plane, u: number, z: number, d0 = 0.2) {
    const c = on(P, u, 0, d0 + 0.42)
    block(IR, P, u - 0.05, u + 0.05, z - 0.75, z - 0.15, d0, d0 + 0.08); block(IR, P, u - 0.035, u + 0.035, z - 0.2, z - 0.12, d0, d0 + 0.45)
    lathe(IR, [c[0], c[1]], [[0, z - 0.14], [0.13, z - 0.1], [0.2, z + 0.42]], 6); lathe(IR, [c[0], c[1]], [[0.2, z + 0.42], [0.27, z + 0.46], [0.06, z + 0.72], [0, z + 0.9]], 6)
  }
  // the short south bay beside the church, and the strip that joins the hall to the old kitchen
  const SX = -17.5
  { const P = plane([SX, HS], [HE, HS]); hallWall(P, HE - SX, [big(2.4)], [{ us: [1.9, 3.3], blind: [] }], [], [0, 0]) }
  { const P = plane([HX, HS], [-38.8, HS]); plinth(P, 0, 2, 0.42, [], 0.16, 0.16, 0, 0.98, 1.2); wall(W, P, 0, 2, 0.98, 11.1, [], fine); band(P, [[0, 7.12], [2, 7.12]], 0.5, 0.26); cornice(P, 0, 2, 11.1, 1, 0) } // the short return at the south-west corner
  { const y = -10.9, x0 = -38.8, P1 = plane([x0, HS], [x0, y]), P2_ = plane([x0, y], [SX, y]), P3 = plane([SX, y], [SX, HS])
    for (const [P, L] of [[P1, HS - y], [P2_, SX - x0], [P3, HS - y]] as const) { wall(W, P, 0, L, 0, 10.4, [], fine); block(GR, P, 0, L, -LIFT, 0.1, 0, 0.1, true) }
    if (fine) { band(P1, [[0, 5.9], [HS - y, 5.9]], 0.4, 0.18); block(W, P1, 0, HS - y, 10, 10.4, 0, 0.2) } }

  // ---- hall roof: hipped to the west, dark sheet metal with standing seams, one slope running on over the strip
  { const e = 0.55, z0 = 11.1, t = 0.14, zr = 14.65, a: V3 = [HX - e, HN + e, z0 + t], b: V3 = [HX - e, HS - e, z0 + t], n: V3 = [HE + 0.2, HN + e, z0 + t], s: V3 = [HE + 0.2, HS - e, z0 + t], r0: V3 = [HX + 8.6, HM, zr], r1: V3 = [-10.9, HM, zr], d = (v: V3): V3 => [v[0], v[1], v[2] - t]
    U.quad(a, r0, r1, n); U.tri(b, r0, a); U.quad(b, s, r1, r0)
    for (const [p, q] of [[a, b], [n, a], [b, s]] as const) U.quad(d(p), d(q), q, p)
    U.quad(d(a), d(n), d(s), d(b))
    U.quad([-39.2, HS - 0.4, 11.15], [-39.2, -11.3, 10.4], [SX + 0.4, -11.3, 10.4], [SX + 0.4, HS - 0.4, 11.15])
    U.quad([-39.2, -11.3, 10.28], [SX + 0.4, -11.3, 10.28], [SX + 0.4, -11.3, 10.4], [-39.2, -11.3, 10.4]); U.quad([-39.2, HS, 10.28], [SX + 0.4, HS, 10.28], [SX + 0.4, -11.3, 10.28], [-39.2, -11.3, 10.28])
    for (const [x, k] of [[-39.2, 1], [SX + 0.4, -1]] as const) { const q: [V3, V3, V3, V3] = [[x, HS, 10.28], [x, -11.3, 10.28], [x, -11.3, 10.4], [x, HS, 11.2]]; k > 0 ? U.quad(...q) : U.quad(q[1], q[0], q[3], q[2]) }
    if (fine) { // seams
      const seam = (p: V3, q: V3, w: V3) => { const h = 0.09, o = (v: V3, k: number, z: number): V3 => [v[0] + w[0] * k, v[1] + w[1] * k, v[2] + z]; for (const k of [-1, 1]) { const A = o(p, k * 0.05, 0), B = o(q, k * 0.05, 0), C = o(q, 0, h), D = o(p, 0, h), c = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]); c > 0 ? U.quad(A, B, C, D) : U.quad(B, A, D, C) } }
      for (let x = -40.4; x < -12; x += 2.4) for (const [y, m] of [[HN + e, 1], [HS - e, -1]] as const) { const f = Math.min(1, (x - HX + e) / (8.6 + e)); seam([x, y, z0 + t], [x, y + (HM - y) * f, z0 + t + (zr - z0 - t) * f], [1, 0, 0]); void m }
      for (let y = HS + 0.4; y < HN; y += 2.4) { const f = y > HM ? (HN + e - y) / (HN + e - HM) : (y - HS + e) / (HM - HS + e); seam([HX - e, y, z0 + t], [HX - e + (8.6 + e) * f, y, z0 + t + (zr - z0 - t) * f], [0, 1, 0]) }
    }
    for (const [x, y, h] of [[-12, 5.45, 16.05], [-13, -4.8, 16.15], [-17, -7.9, 15.6]]) { // chimneys
      box(W, x - 0.5, x + 0.5, y - 0.5, y + 0.5, 11.2, h, 'z-z+'); const c = ngon([x, y], 0.99, 4, 0).map((v) => [v[0], v[1]] as P2)
      if (fine) mould(W, [[x - 0.5, y - 0.5], [x + 0.5, y - 0.5], [x + 0.5, y + 0.5], [x - 0.5, y + 0.5]], [[0, h - 0.45], [0.12, h - 0.4], [0.12, h]])
      lathe(U, [x, y], [[0.5, h - 0.01], [0.92, h], [0.92, h + 0.09], [0, h + 0.55]], 4); void c
    } }

  // ---- the belfry on the west front
  { const P: Plane = { ...WP, o: on(WP, HN - HM, 0, 0.1) }, D = 1.7, back: Plane = { o: on(P, 0, 0, -D), u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] }
    const r = 0.85, sp = 13.75
    for (const s of [-1, 1]) { // two shoulders beside the opening
      const a = s < 0 ? -2.95 : r, b = s < 0 ? -r : 2.95
      block(W, P, a, b, 11, 13.2, -D, 0, false); W.quad(on(P, b, 11, -D), on(P, a, 11, -D), on(P, a, 13.2, -D), on(P, b, 13.2, -D))
      if (fine) for (const [z0, z1, o] of [[11.8, 12.05, 0.1], [12.95, 13.2, 0.14]]) { block(W, P, s < 0 ? a - o : a, s < 0 ? b : b + o, z0, z1, -D - o, o); rear(W, P, s < 0 ? a - o : a, s < 0 ? b : b + o, z0, z1, -D - o) }
      const x0 = s < 0 ? -3.2 : 1.9, x1 = s < 0 ? -1.9 : 3.2
      G.quad(on(P, x0, s < 0 ? 13.2 : 13.6, 0.22), on(P, x1, s < 0 ? 13.6 : 13.2, 0.22), on(P, x1, s < 0 ? 13.6 : 13.2, -D - 0.22), on(P, x0, s < 0 ? 13.2 : 13.6, -D - 0.22))
      G.quad(on(P, x0, 13.2, -D - 0.22), on(P, x1, 13.2, -D - 0.22), on(P, x1, 13.2, 0.22), on(P, x0, 13.2, 0.22))
      for (const [Q, f] of [[0.22, 1], [-D - 0.22, -1]]) { const t: [V3, V3, V3] = [on(P, x0, 13.2, Q), on(P, x1, 13.2, Q), on(P, s < 0 ? x1 : x0, 13.6, Q)]; f > 0 ? G.tri(...t) : G.tri(t[1], t[0], t[2]) }
    }
    const up = (Q: Plane) => wall(W, Q, -2.05, 2.05, 13.2, 15.25, [{ u: 0, w: 2 * r, sill: 13.2, top: sp + r }], true, fine ? 5 : 3)
    up(P); up(back)
    for (const s of [-1, 1]) { const q = [on(P, s * 2.05, 13.2, -D), on(P, s * 2.05, 13.2, 0), on(P, s * 2.05, 15.25, 0), on(P, s * 2.05, 15.25, -D)] as [V3, V3, V3, V3]; s < 0 ? W.quad(...q) : W.quad(q[1], q[0], q[3], q[2]) }
    { const n = fine ? 10 : 6, A = arc(0, sp, r, n); A.slice(1).forEach((b, i) => W.quad(on(P, ...A[i], -D), on(P, ...b, -D), on(P, ...b, 0), on(P, ...A[i], 0))); for (const s of [-1, 1]) { const q = [on(P, s * r, 13.2, 0), on(P, s * r, 13.2, -D), on(P, s * r, sp, -D), on(P, s * r, sp, 0)] as [V3, V3, V3, V3]; s < 0 ? W.quad(...q) : W.quad(q[1], q[0], q[3], q[2]) } }
    if (fine) { ring(P, 0, sp, 1.0, 1.32, 0.16, 10); ring(back, 0, sp, 1.0, 1.32, 0.16, 10); ring(P, 0, sp, 1.32, 1.42, 0.24, 10, false, 0, G) } else ring(P, 0, sp, 1.0, 1.35, 0.14, 5)
    const c = on(P, 0, 0, -D / 2), rc = (e: number): P2[] => [[c[0] - D / 2 - e, c[1] - 2.05 - e], [c[0] + D / 2 + e, c[1] - 2.05 - e], [c[0] + D / 2 + e, c[1] + 2.05 + e], [c[0] - D / 2 - e, c[1] + 2.05 + e]]
    mould(W, rc(0), fine ? [[0, 14.85], [0.1, 14.88], [0.1, 15.02], [0.28, 15.27]] : [[0, 15], [0.28, 15.27]])
    const R = (e: number, z: number) => rc(e).map(([x, y]) => [x, y, z] as V3), ap: V3[] = [[c[0] - 0.3, c[1] - 0.3, 16.1], [c[0] + 0.3, c[1] - 0.3, 16.1], [c[0] + 0.3, c[1] + 0.3, 16.1], [c[0] - 0.3, c[1] + 0.3, 16.1]]
    G.cap(R(0.34, 15.27), false); G.loft([R(0.34, 15.27), R(0.34, 15.35), ap]); G.cap(ap, true)
    lathe(G, [c[0], c[1]], fine ? [[0.62, 15.75], [0.5, 16.15], [0.36, 16.3], [0.36, 16.85], [0.62, 17.1], [0.5, 17.15]] : [[0.55, 15.8], [0.38, 16.8], [0.62, 17.1], [0.4, 17.15]], fine ? 8 : 5)
    if (fine) for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8, Q: Plane = { o: [c[0] + 0.33 * Math.cos(a), c[1] + 0.33 * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }; block(IR, Q, -0.06, 0.06, 16.4, 16.75, 0, 0.07) }
    onion([c[0], c[1]], 17.12, 0.52, 20.4)
    // the bell on its green beam
    block(G, P, -r - 0.05, r + 0.05, 13.62, 13.82, -D / 2 - 0.12, -D / 2 + 0.12); lathe(IR, [c[0], c[1]], [[0.42, 12.85], [0.3, 13.05], [0.22, 13.45], [0.06, 13.6], [0.06, 13.7]], fine ? 12 : 6, true); lathe(IR, [c[0], c[1]], [[0, 12.95], [0.42, 12.85]], fine ? 12 : 6)
  }

  // ---- domes' own parts
  /** Eight-armed cross on a ball: upright, long bar, slanting foot bar, trefoil ends. Arms run north-south. */
  function cross8(at: P2, z: number, top: number, k: number) {
    const h = top - z, P: Plane = { o: [at[0], at[1], 0], u: [0, 1, 0], n: [1, 0, 0] }, w = Math.max(0.05, h * 0.024) * (fine ? 1 : 1.35)
    lathe(AU, at, Array.from({ length: fine ? 5 : 3 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / (fine ? 4 : 2); return [Math.max(0, 0.27 * k * Math.cos(a)), z + 0.27 * k * Math.sin(a)] as P2 }), fine ? 8 : 4, true)
    const bar = (a: P2, b: P2) => { const l = dist(a, b), n: P2 = [(-(b[1] - a[1]) / l) * w, ((b[0] - a[0]) / l) * w], q: P2[] = [[a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]]; const f = q.map((p) => on(P, ...p, w)), g = q.map((p) => on(P, ...p, -w)); AU.quad(f[0], f[1], f[2], f[3]); AU.quad(g[1], g[0], g[3], g[2]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (fine || i % 2 === 0 || b[1] - a[1] <= 0 || i === 1) AU.quad(g[i], g[j], f[j], f[i]) } }
    const m = top - h * 0.3, s = h * 0.23
    bar([0, z], [0, top]); bar([-s, m], [s, m]); bar([-s * 0.52, z + h * 0.44], [s * 0.52, z + h * 0.32])
    if (!fine) return
    for (const [u, v] of [[-s, m], [s, m], [0, top]]) for (const [du, dv] of [[Math.sign(u), u ? 0 : 1], [u ? 0 : 1, u ? 1 : 0], [u ? 0 : -1, u ? -1 : 0]]) { // leaves of the trefoils
      const e = h * 0.05, a = u + du * e * 1.2, b = v + dv * e * 1.2, q = [on(P, a + e, b), on(P, a, b + e), on(P, a - e, b), on(P, a, b - e)]
      for (const d of [1, -1]) { const c = on(P, a, b, d * w * 1.5); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; d > 0 ? AU.tri(q[i], q[j], c) : AU.tri(q[j], q[i], c) } }
    }
  }
  /** A gilded onion of scale k whose foot is at z. */
  function onion(at: P2, z: number, k: number, top: number) {
    const p = ONION.map(([r, h]) => [r * k, z + h * k] as P2)
    lathe(AU, at, thin(curve(p, 2), fine ? 9 : 4), fine ? (k > 1.2 ? 18 : 12) : 6, true); cross8(at, z + 3.55 * k, top, k)
  }
  /** A small white eight-sided turret with its onion: foot at z, body radius 0.85 k. */
  const turret = (at: P2, z: number, k: number, top: number, foot: number) => {
    const S = (q: P2[]) => q.map(([r, h]) => [r * k, z + h * k] as P2), t = Math.PI / 8 * 0
    lathe(W, at, fine ? [[1.06 * k, foot], ...S([[1.06, 0.55], [1.2, 0.64], [1.18, 0.78], [0.86, 1.35]])] : [[1.12 * k, foot], ...S([[0.86, 1.35]])], 8, false, t)
    const c = ngon(at, 0.86 * k, 8, 0, t), sd = 2 * 0.86 * k * Math.sin(Math.PI / 8)
    for (let i = 0; i < 8; i++) wall(W, plane3(c[i], c[(i + 1) % 8]), 0, sd, z + 1.3 * k, z + (fine ? 2.75 : 2.9) * k, fine ? [{ u: sd / 2, w: 0.36 * k, sill: z + 1.5 * k, top: z + 2.45 * k, fill: GL, depth: 0.12 }] : [], fine, 3)
    lathe(W, at, fine ? S([[0.86, 2.6], [0.96, 2.72], [0.9, 2.84], [1.14, 3.15]]) : S([[0.86, 2.7], [1.14, 3.15]]), 8, false, t)
    lathe(AU, at, S(fine ? [[1.1, 3.14], [1.17, 3.17], [0.98, 3.28]] : [[1.16, 3.14], [0.85, 3.3]]), fine ? 12 : 8, true)
    onion(at, z + 3.18 * k, k, top)
  }

  // ---- the church's low walls: flanks, chapels, apse
  const S2 = [1, -1] as const
  const face = (a: P2, b: P2, s: number) => (s > 0 ? plane([b[0], b[1]], [a[0], a[1]]) : plane([a[0], -a[1]], [b[0], -b[1]])) // a west of b on the north side
  for (const s of S2) {
    const g = (n: number, so: number) => (s > 0 ? n : so)
    { // the flank towards the hall: a diagonal wall with a door, then one with a window
      const D = face([HE, s > 0 ? HN : -HS], [-9, FY], s), L = dist([HE, s > 0 ? HN : -HS], [-9, FY]), u = L / 2
      plinth(D, 0, u - 0.8, g(0.4, 0.3), [], 0.16, s > 0 ? 0.1 : 0, 0); plinth(D, u + 0.8, L, g(0.4, 0.3), [], 0.16, 0, s > 0 ? 0 : 0.1)
      wall(W, D, 0, L, 0.5, EAVE, [{ u, w: 1.5, sill: 0.5, top: 3.5, fill: IR, depth: 0.4 }], fine, 5)
      if (fine) {
        block(IR, { ...D, o: on(D, 0, 0, -0.4) }, u - 0.04, u + 0.04, 0.5, 2.75, 0, 0.08); block(IR, { ...D, o: on(D, 0, 0, -0.4) }, u - 0.75, u + 0.75, 2.7, 2.82, 0, 0.09)
        for (const k of [-1, 1]) block(W, D, u + k * 0.98 - 0.16, u + k * 0.98 + 0.16, 0.5, 2.8, 0, 0.18); ring(D, u, 2.75, 0.84, 1.14, 0.18, 8)
        // three-lobed gable over the door
        block(W, D, u - 1.15, u + 1.15, 4.4, 4.62, 0, 0.26); block(U, D, u - 1.2, u + 1.2, 4.62, 4.7, 0, 0.34)
        for (const k of [-1, 1]) ring(D, u + k * 0.56, 5.28, 0.3, 0.52, 0.16, 6, true); ring(D, u, 5.75, 0.32, 0.58, 0.18, 8, true, 0.35)
        for (const k of [-1, 0, 1]) block(W, D, u + k * 1.0 - 0.11, u + k * 1.0 + 0.11, 4.7, 5.28, 0, 0.16)
        for (const [a, b] of [[0.35, L - 0.35]]) for (const [z0, z1] of [[8, 9.85]]) { block(W, D, a, b, z0, z0 + 0.1, 0, 0.09); block(W, D, a, b, z1 - 0.1, z1, 0, 0.09); block(W, D, a, a + 0.1, z0 + 0.1, z1 - 0.1, 0, 0.09, false); block(W, D, b - 0.1, b, z0 + 0.1, z1 - 0.1, 0, 0.09, false) }
      }
      band(D, [[0, STR], [L, STR]], 0.42, 0.18); dentils(D, 0, L, STR - 0.64, 0.42, 0.2, 0.13); cornice(D, 0, L, EAVE, s > 0 ? 0.4 : 0, s > 0 ? 0 : 0.4)
      // steps: a wide low flight to the court, a longer one with parapets to the lower yard on the south
      const c = fine ? 1 : 3, n = (s > 0 ? 6 : 15) / c, rise = (s > 0 ? 0.14 : 0.17) * c, run = (s > 0 ? 0.28 : 0.3) * c, w0 = s > 0 ? 1.7 : 1.25, d0 = 1.15
      for (let i = 0; i <= n; i++) { // each step runs down to the ground
        const w = w0 + (s > 0 ? i * 0.26 * c : 0), a = i ? d0 + (i - 1) * run : 0, b = d0 + i * run, z = 0.5 - i * rise
        GR.quad(on(D, u - w, z, b), on(D, u + w, z, b), on(D, u + w, z, a), on(D, u - w, z, a)); GR.quad(on(D, u - w, i < n ? z - rise : -LIFT, b), on(D, u + w, i < n ? z - rise : -LIFT, b), on(D, u + w, z, b), on(D, u - w, z, b))
        for (const k of [-1, 1]) { const x = u + k * w, i0 = s > 0 ? 0 : a, q = [on(D, x, -LIFT, i0), on(D, x, -LIFT, b), on(D, x, z, b), on(D, x, z, i0)] as [V3, V3, V3, V3]; k < 0 ? GR.quad(...q) : GR.quad(q[1], q[0], q[3], q[2]) }
        if (s > 0 && i) for (const k of [-1, 1]) { const x0 = u + k * (w - 0.26 * c), x1 = u + k * w; k > 0 ? GR.quad(on(D, x0, z, a), on(D, x1, z, a), on(D, x1, z, 0), on(D, x0, z, 0)) : GR.quad(on(D, x1, z, a), on(D, x0, z, a), on(D, x0, z, 0), on(D, x1, z, 0)) }
      }
      if (s < 0) for (const k of [-1, 1]) { // white parapets with green covers and posts
        const x0 = u + k * (w0 + 0.18) - 0.18, x1 = x0 + 0.36, e = d0 + n * run, zt = (d: number) => 1.35 - Math.max(0, (d - d0) / run) * rise, ds = [0.2, d0, e]
        for (let i = 0; i < 2; i++) { const [a, b] = [ds[i], ds[i + 1]], z = -LIFT
          W.quad(on(D, x0, z, a), on(D, x0, z, b), on(D, x0, zt(b), b), on(D, x0, zt(a), a)); W.quad(on(D, x1, z, b), on(D, x1, z, a), on(D, x1, zt(a), a), on(D, x1, zt(b), b))
          const o = 0.14; G.quad(on(D, x0 - o, zt(b), b), on(D, x1 + o, zt(b), b), on(D, x1 + o, zt(a), a), on(D, x0 - o, zt(a), a)); for (const [x, q] of [[x0 - o, 1], [x1 + o, -1]]) { const v = [on(D, x, zt(a) - 0.1, a), on(D, x, zt(b) - 0.1, b), on(D, x, zt(b), b), on(D, x, zt(a), a)] as [V3, V3, V3, V3]; q > 0 ? G.quad(...v) : G.quad(v[1], v[0], v[3], v[2]) } }
        for (const d of [e]) { const c = on(D, (x0 + x1) / 2, 0, d), z = zt(d) + 0.25; block(W, D, x0 - 0.07, x1 + 0.07, -LIFT, z, d - 0.25, d + 0.25, false); W.quad(on(D, x1 + 0.07, -LIFT, d - 0.25), on(D, x0 - 0.07, -LIFT, d - 0.25), on(D, x0 - 0.07, z, d - 0.25), on(D, x1 + 0.07, z, d - 0.25)); lathe(G, [c[0], c[1]], [[0.3, z - 0.01], [0.45, z], [0.45, z + 0.07], [0, z + 0.35]], 4, false, Math.atan2(D.n[1], D.n[0])) }
      }
      if (s > 0) { // the iron canopy: a low gable on scrolled brackets, a cross on its peak
        const z = 3.85, w = 1.55, d = 1.75, t = 0.09, pk = z + 0.62, q = (x: number, h: number, e: number) => on(D, u + x, h, e)
        for (const k of [-1, 1]) { const a = (h: number, e: number) => q(k * w, z + h, e), b = (h: number, e: number) => q(0, pk + h, e); k > 0 ? (IR.quad(b(t, d), a(t, d), a(t, 0), b(t, 0)), IR.quad(a(0, d), b(0, d), b(0, 0), a(0, 0)), IR.quad(b(0, d), a(0, d), a(t, d), b(t, d))) : (IR.quad(a(t, d), b(t, d), b(t, 0), a(t, 0)), IR.quad(b(0, d), a(0, d), a(0, 0), b(0, 0)), IR.quad(a(0, d), b(0, d), b(t, d), a(t, d)))
          const e = [a(0, 0), a(0, d), a(t, d), a(t, 0)] as [V3, V3, V3, V3]; k < 0 ? IR.quad(...e) : IR.quad(e[1], e[0], e[3], e[2])
          if (fine) { const B: Plane = { o: q(k * (w - 0.1), 0, 0), u: D.n, n: [-D.u[0] * -1, -D.u[1] * -1, 0] }, N = 5; for (let i = 0; i < N; i++) { const p = (j: number): P2 => { const f = (j / N) * Math.PI / 2; return [1.5 * Math.sin(f), 2.45 + 1.4 * (1 - Math.cos(f))] }, [a0, b0] = [p(i), p(i + 1)]; for (const f of [1, -1]) { const v = [on(B, a0[0], a0[1], 0.03 * f), on(B, b0[0], b0[1], 0.03 * f), on(B, b0[0], b0[1] + 0.1, 0.03 * f), on(B, a0[0], a0[1] + 0.1, 0.03 * f)] as [V3, V3, V3, V3]; f > 0 ? IR.quad(v[1], v[0], v[3], v[2]) : IR.quad(...v); f > 0 ? IR.quad(v[0], v[1], v[2], v[3]) : IR.quad(v[1], v[0], v[3], v[2]) } } } }
        if (fine) { block(IR, D, u - 0.035, u + 0.035, pk, pk + 0.75, d - 0.2, d - 0.13); block(IR, D, u - 0.2, u + 0.2, pk + 0.45, pk + 0.52, d - 0.2, d - 0.13) }
      }
      const F = face([-9, FY], [-PX1, FY], s), l = 9 - PX1, w = s > 0 ? l - 1.55 : 1.55
      plinth(F, 0, l, g(0.35, -0.9), [], 0.16, 0.1, 0.1); wall(W, F, 0, l, 1.85, EAVE, [win(w, 0.95, 4.35, 7.35)], fine)
      courses(F, [[0, w - 0.65], [w + 0.65, l]]); hooded(F, 0, l, STR, [w], 0.85); if (fine) block(IR, F, w - 0.6, w + 0.6, 4.05, 4.3, 0, 0.2)
      cornice(F, 0, l, EAVE, s > 0 ? 0 : 0.4, s > 0 ? 0.4 : 0)
    }
    { // the flank towards the altar
      const F = face([PX1, FY], [8.9, FY], s), l = 8.9 - PX1, w = l / 2, low = g(0.05, -1.75)
      plinth(F, 0, l, low, [], 0.16, 0.1, 0.1); wall(W, F, 0, l, 1.85, EAVE, [win(w, 0.95, 4.35, 7.35)], fine)
      courses(F, [[0, w - 0.65], [w + 0.65, l]]); hooded(F, 0, l, STR, [w], 0.85); if (fine) block(IR, F, w - 0.6, w + 0.6, 4.05, 4.3, 0, 0.2); cornice(F, 0, l, EAVE, s > 0 ? 0.4 : 0, s > 0 ? 0 : 0.4)
      const C = face([8.9, FY], [9.6, CY], s), m = dist([8.9, FY], [9.6, CY])
      plinth(C, 0, m, low, [], 0.16, 0, 0); wall(W, C, 0, m, 1.85, EAVE, [], fine); courses(C, [[0, m]]); band(C, [[0, STR], [m, STR]], 0.42, 0.18); cornice(C, 0, m, EAVE)
      if (fine) for (const [P, a, b] of [[F, 0.4, l - 0.3], [C, 0.3, m - 0.3]] as const) { const z0 = P === F ? 8.75 : 8.1, z1 = 9.9; block(W, P, a, b, z1 - 0.1, z1, 0, 0.09); block(W, P, a, a + 0.1, z0, z1 - 0.1, 0, 0.09); block(W, P, b - 0.1, b, z0, z1 - 0.1, 0, 0.09); if (P === C) block(W, P, a + 0.1, b - 0.1, z0, z0 + 0.1, 0, 0.09) }
      // the chapel: a side wall and an end wall, blind arcades above, corner colonnettes
      const N = face([9.6, CY], [CX, CY], s), n = CX - 9.6, wn = s > 0 ? CX - 12.65 : 12.1 - 9.6, us = [-1.62, -0.54, 0.54, 1.62].map((k) => wn + k), nic = (u: number, f: Part): Hole => ({ u, w: 0.56, sill: 8.05, top: 9.3, fill: f, depth: f === W ? 0.16 : 0.3 })
      plinth(N, 0, n, low, fine && s < 0 ? [{ u: wn, w: 0.8, sill: -1.15, top: 0, head: 'low', fill: GL, depth: 0.25 }] : [], 0.16, 0.14, 0.14)
      wall(W, N, 0, n, 1.85, STR, [win(wn, 1, 4.2, 7.4)], fine); wall(W, N, 0, n, STR, EAVE, fine ? us.map((u) => nic(u, W)) : [], fine)
      courses(N, [[0, wn - 0.65], [wn + 0.65, n]]); hooded(N, 0, n, STR, [wn], 0.95); if (fine) block(IR, N, wn - 0.6, wn + 0.6, 3.9, 4.15, 0, 0.2)
      cornice(N, 0, n, EAVE, s > 0 ? 1 : 0, s > 0 ? 0 : 1)
      const E = s > 0 ? plane([CX, 4.4], [CX, CY]) : plane([CX, -CY], [CX, -4.4]), el = CY - 4.4, ed = s > 0 ? 2.4 : 3.15, eu = [-1.62, -0.54, 0.54, 1.62].map((k) => (s > 0 ? 3.5 : 3) + k * 0.95)
      plinth(E, 0, s > 0 ? el : ed - 0.55, low, [], 0.16, 0, s > 0 ? 0.14 : 0); if (s < 0) plinth(E, ed + 0.55, el, low, [], 0.16, 0, 0)
      wall(W, E, 0, el, s > 0 ? 1.85 : 0.9, STR, [s > 0 ? win(ed, 1, 3.8, 7.1) : { u: ed, w: 1.05, sill: 0.9, top: 3.2, fill: IR, depth: 0.35 }], fine)
      wall(W, E, 0, el, STR, EAVE, fine ? eu.map((u) => nic(u, s > 0 ? W : GL)) : s < 0 ? eu.map((u) => nic(u, GL)) : [], fine)
      courses(E, [[0, ed - 0.7], [ed + 0.7, el]]); hooded(E, 0, el, STR, s > 0 ? [ed] : [], 0.95); cornice(E, 0, el, EAVE, s > 0 ? 0 : 1, s > 0 ? 1 : 0)
      if (fine) for (const z of [2.35, 4.35]) for (const [dx, dy] of [[0.12, -0.3], [-0.3, 0.12]]) lathe(W, [CX + dx, s * (CY + dy)], [[0, z], [0.2, z], [0.13, z + 0.2], [0.13, z + 1.6], [0.2, z + 1.75], [0, z + 1.95]], 6, true)
      if (s < 0) { // the end door: barrel canopy, landing, and a stair that turns on a half landing
        if (fine) { const q = arc(ed, 3.45, 0.95, 8); for (let i = 0; i < 8; i++) { const [a, b] = [q[i], q[i + 1]], t = (p: P2): P2 => [ed + (p[0] - ed) * 0.92, 3.45 + (p[1] - 3.45) * 0.92]; IR.quad(on(E, ...a, 1.35), on(E, ...b, 1.35), on(E, ...b, 0), on(E, ...a, 0)); IR.quad(on(E, ...t(b), 1.35), on(E, ...t(a), 1.35), on(E, ...t(a), 0), on(E, ...t(b), 0)); IR.quad(on(E, ...t(a), 1.35), on(E, ...t(b), 1.35), on(E, ...b, 1.35), on(E, ...a, 1.35)) }
          for (const k of [-1, 1]) block(IR, E, ed + k * 0.9 - 0.05, ed + k * 0.9 + 0.05, 2.9, 3.47, 0, 0.5); block(IR, E, ed - 0.03, ed + 0.03, 4.36, 5.0, 1.2, 1.26); block(IR, E, ed - 0.17, ed + 0.17, 4.7, 4.76, 1.2, 1.26); rear(IR, E, ed - 0.03, ed + 0.03, 4.36, 5.0, 1.2); rear(IR, E, ed - 0.17, ed + 0.17, 4.7, 4.76, 1.2) }
        else block(U, E, ed - 0.95, ed + 0.95, 3.5, 4.2, 0, 1.3)
        const st = (u0: number, u1: number, z: number, d0: number, d1: number) => { block(GR, E, u0, u1, -LIFT, z, d0, d1); if (d0 || u0 < 0) GR.quad(on(E, u1, -LIFT, d0), on(E, u0, -LIFT, d0), on(E, u0, z, d0), on(E, u1, z, d0)) }
        st(ed - 0.83, ed + 0.97, 0.9, 0, 1.45) // landing
        const m1 = 11, z1 = 0.9 - (m1 + 1) * 0.17, q = fine ? 1 : 11; for (let i = q; i <= m1; i++) st(ed - 0.83 - i * 0.27, ed - 0.83 - (i - 1) * 0.27, 0.9 - i * 0.17, 0, 1.45)
        const ue = ed - 0.83 - m1 * 0.27; st(ue - 1.4, ue, z1, 0, 3); const m2 = 18; if (fine) for (let i = 1; i <= m2; i++) if (z1 - i * 0.17 > 1.4 - LIFT) st(ue + (i - 1) * 0.27, ue + i * 0.27, z1 - i * 0.17, 1.55, 3)
        if (fine) { // iron rails
          const post = (u: number, z: number, d: number) => { block(IR, E, u - 0.03, u + 0.03, z, z + 0.95, d - 0.03, d + 0.03, false); IR.quad(on(E, u + 0.03, z, d - 0.03), on(E, u - 0.03, z, d - 0.03), on(E, u - 0.03, z + 0.95, d - 0.03), on(E, u + 0.03, z + 0.95, d - 0.03)) }
          const rail = (u0: number, z0: number, u1: number, z1_: number, d: number) => { for (const h of [0.9]) { const a = (u: number, z: number, o: number, e: number) => on(E, u, z + h + o, d + e), q = 0.035; IR.quad(a(u0, z0, -q, q), a(u1, z1_, -q, q), a(u1, z1_, q, q), a(u0, z0, q, q)); IR.quad(a(u1, z1_, -q, -q), a(u0, z0, -q, -q), a(u0, z0, q, -q), a(u1, z1_, q, -q)); IR.quad(a(u0, z0, q, q), a(u1, z1_, q, q), a(u1, z1_, q, -q), a(u0, z0, q, -q)); IR.quad(a(u0, z0, -q, -q), a(u1, z1_, -q, -q), a(u1, z1_, -q, q), a(u0, z0, -q, q)) } }
          rail(ed - 0.83, 0.9, ed + 0.85, 0.9, 1.4); rail(ue, z1 + 0.1, ed - 0.83, 0.9, 1.4); rail(ue - 1.35, z1, ue, z1, 2.95); rail(ue, z1, ue + 14 * 0.27, z1 - 14 * 0.17, 2.95)
          for (let i = 0; i <= 2; i++) post(ed + 0.85 - i * 0.8, 0.9, 1.4); for (let i = 2; i < m1; i += 2) post(ed - 0.83 - (i - 0.5) * 0.27, 0.9 - i * 0.17, 1.4); for (let i = 0; i < 3; i++) post(ue - 1.35 + i * 0.66, z1, 2.95); for (let i = 1; i < 15; i += 3) post(ue + (i - 0.5) * 0.27, z1 - i * 0.17, 2.95)
          const Q: Plane = { ...E, o: on(E, ue - 1.35, 0, 0), u: E.n, n: [-E.u[0], -E.u[1], 0] }; for (let i = 0; i < 4; i++) { block(IR, Q, 0.2 + i * 0.85, 0.26 + i * 0.85, z1, z1 + 0.95, -0.03, 0.03, false); rear(IR, Q, 0.2 + i * 0.85, 0.26 + i * 0.85, z1, z1 + 0.95, -0.03) } block(IR, Q, 0, 2.98, z1 + 0.87, z1 + 0.94, -0.035, 0.035); rear(IR, Q, 0, 2.98, z1 + 0.87, z1 + 0.94, -0.035)
        }
      }
    }
    { // ---- the tall bay between the piers: three windows under a trefoil hood
      const P = s > 0 ? plane([PX0, OY], [-PX0, OY]) : plane([-PX0, -OY], [PX0, -OY]), c = PX0, L = 2 * PX0
      plinth(P, 0, L, g(0.2, -1), [], 0.16, 0, 0)
      wall(W, P, 0, L, 1.85, STR + 0.3, [], fine); wall(W, P, 0, L, STR + 0.3, TOP, [win(c - 1.95, 0.62, 7.95, 10.4), win(c, 1.08, 7.95, 11.55, { bars: fine ? { v: 1, h: 5, part: IR } : undefined }), win(c + 1.95, 0.62, 7.95, 10.4)], fine, 5)
      band(P, [[0, STR + 0.15], [L, STR + 0.15]], 0.42, 0.3); courses(P, [[0, L]]); if (fine) for (const k of [-1, 1]) block(W, P, c + k * 1.15 - 0.25, c + k * 1.15 + 0.25, 7, 7.35, 0, 0.26)
      if (fine) {
        ring(P, c, 11, 0.72, 0.95, 0.16, 10); ring(P, c, 11.05, 1.12, 1.6, 0.34, 12, true, 0.16); for (const k of [-1, 1]) { ring(P, c + k * 1.95, 10.08, 0.42, 0.88, 0.3, 8, true, 0.06) }
        for (const k of [-1.18, 1.18]) { const q = on(P, c + k, 0, 0.14); lathe(W, [q[0], q[1]], [[0.33, 7.75], [0.33, 8.05], [0.23, 8.15], [0.25, 8.9], [0.3, 8.95], [0.3, 9.05], [0.24, 9.1], [0.22, 9.75], [0.36, 10.05]], 6, true); block(W, P, c + k - 0.36, c + k + 0.36, 10.02, 10.2, 0, 0.44) }
        for (const k of [-1, 1]) { block(W, P, c + k * 2.78 - 0.17, c + k * 2.78 + 0.17, 7.75, 10.1, 0, 0.26); plate(W, P, [[c + k * 1.75, 12.65], [c + k * 2.8, 12.65], [c + k * 2.8, 11.6]], 0, 0.09) }
      } else ring(P, c, 11.05, 1.1, 1.6, 0.25, 6)
      if (s < 0 && fine) { // a cellar door under a small canopy
        const Q: Plane = { ...P, o: on(P, 0, 0, 0.16) }; block(W, Q, 0.9, 4.6, -LIFT, 0.6, 0, 0.7, false); const R: Plane = { ...Q, o: on(Q, 0, 0, 0.7) }; block(IR, R, 2.35, 3.35, -2.2, -0.1, 0, 0.07); for (const u of [1.25, 3.7]) block(IR, R, u, u + 0.6, -0.9, 0.1, 0, 0.07); block(IR, Q, 0.7, 4.8, 0.6, 0.74, 0, 1.15)
      }
    }
    for (const k of S2) { // ---- the four piers
      const mir = k * s > 0, x0 = k > 0 ? PX0 : -PX1, x1 = k > 0 ? PX1 : -PX0, cx = (x0 + x1) / 2, g0 = s > 0 ? (k > 0 ? 0.35 : 0.42) : -1.4
      const sq = (e: number, y0 = 9): P2[] => (s > 0 ? [[x0 - e, y0], [x1 + e, y0], [x1 + e, PY + e], [x0 - e, PY + e]] : [[x0 - e, -PY - e], [x1 + e, -PY - e], [x1 + e, -y0], [x0 - e, -y0]])
      const col = (p: Part, st: [number, number][]) => p.loft(st.map(([e, z]) => sq(e, p === U ? 9.06 : 9).map(([x, y]) => [x, y, z] as V3)))
      col(GR, fine ? [[0.42, -LIFT], [0.42, g0], [0.36, g0]] : [[0.38, -LIFT], [0.36, g0]]); col(W, fine ? [[0.36, g0], [0.36, 1.85], [0.2, 2.2], [0.2, STR - 0.62], [0.28, STR - 0.5], [0.3, STR]] : [[0.36, g0], [0.36, 1.85], [0.2, 2.2], [0.2, STR]])
      col(U, fine ? [[0.3, STR], [0.4, STR], [0.4, STR + 0.1], [0, STR + 0.2]] : [[0.2, STR], [0.36, STR + 0.06], [0, STR + 0.2]])
      col(W, fine ? [[0, STR + 0.15], [0, 11.35], [0.12, 11.45], [0.12, 11.62]] : [[0, STR + 0.15], [0, 11.62]]); col(U, fine ? [[0.12, 11.62], [0.2, 11.62], [0.2, 11.7], [-0.5, 11.78]] : [[0, 11.62], [0.16, 11.68], [-0.45, 11.78]])
      col(W, fine ? [[-0.5, 11.7], [-0.5, 12.75], [-0.1, 12.9], [0, 13], [0, TOP - 0.75]] : [[-0.45, 11.7], [-0.45, 12.75], [0, 13], [0, TOP - 0.75]])
      for (const [xa, xb, y] of [[2.9, 3.6, OY], [5.15, 5.8, PD]]) { const a: P2 = [k * xa, s * y], b: P2 = [k * xb, s * y], P = k * s > 0 ? plane(b, a) : plane(a, b); W.quad(on(P, 0, 11.3), on(P, xb - xa, 11.3), on(P, xb - xa, 13.3), on(P, 0, 13.3)) } // closes the wall behind the balusters
      const fs: [Plane, number, boolean][] = [[s > 0 ? plane([x1, PY], [x0, PY]) : plane([x0, -PY], [x1, -PY]), x1 - x0, false]]
      const yi = 11.4 // the sides, as far as they stand free
      if (s > 0) fs.push([plane([x1, yi], [x1, PY]), PY - yi, true], [plane([x0, PY], [x0, yi]), PY - yi, true]); else fs.push([plane([x1, -PY], [x1, -yi]), PY - yi, true], [plane([x0, -yi], [x0, -PY]), PY - yi, true])
      if (fine) for (const [P, l, sd] of fs) {
        const Q: Plane = { ...P, o: on(P, 0, 0, 0.2) }; courses(Q, [[sd ? 0 : -0.2, sd ? l : l + 0.2]])
        for (const z of [8.75, 10.35]) { panel(P, l / 2, z, sd ? 0.85 : 1.3, 1.3); if (!sd) panel(P, l / 2, z, 0.62) }
        const nq = sd ? 1 : 3; for (let i = 0; i < nq; i++) panel(P, (l * (i + 0.5)) / nq, 13.95, 0.62); dentils(P, 0, l, 14.45, 0.45, 0.22, 0.14)
        for (let i = 0; i < (sd ? 1 : 3); i++) { const q = on(P, sd ? l / 2 : l * (0.14 + 0.36 * i), 0, -0.28); lathe(W, [q[0], q[1]], [[0.28, 11.72], [0.15, 11.92], [0.28, 12.25], [0.13, 12.6], [0.29, 12.95]], 5, true) }
      }
      // the crossed barrels over the pier and the turret on them
      const ax = k * 4.31, ay = s * 11.7, by = s * 11.42, r = 1.25, sp = TOP + 0.14, nn = fine ? 6 : 4, Y1 = 12.95, half = 1.4
      const K: [Plane, number][] = [[s > 0 ? plane([ax + 2, Y1], [ax - 2, Y1]) : plane([ax - 2, -Y1], [ax + 2, -Y1]), 3], [plane([ax + half, by - 2], [ax + half, by + 2]), 2 * half], [plane([ax - half, by + 2], [ax - half, by - 2]), 0]]
      for (const [P, len] of K) {
        const A = arc(2, sp, r, nn), B = arc(2, sp, r + 0.09, nn), I = arc(2, sp, 0.8, nn)
        if (!fine) { for (let i = 0; i < nn; i++) { W.tri(on(P, 2, sp), on(P, ...A[i + 1]), on(P, ...A[i])); if (len) G.quad(on(P, ...A[i]), on(P, ...A[i + 1]), on(P, ...A[i + 1], -len), on(P, ...A[i], -len)) } continue }
        for (let i = 0; i < nn; i++) {
          W.quad(on(P, ...I[i]), on(P, ...I[i + 1]), on(P, ...A[i + 1]), on(P, ...A[i])); W.quad(on(P, ...I[i], -0.16), on(P, ...I[i + 1], -0.16), on(P, ...I[i + 1]), on(P, ...I[i])); W.tri(on(P, 2, sp, -0.16), on(P, ...I[i + 1], -0.16), on(P, ...I[i], -0.16))
          G.quad(on(P, ...A[i], 0.07), on(P, ...A[i + 1], 0.07), on(P, ...B[i + 1], 0.07), on(P, ...B[i], 0.07)); G.quad(on(P, ...A[i], 0), on(P, ...A[i + 1], 0), on(P, ...A[i + 1], 0.07), on(P, ...A[i], 0.07))
          if (len) G.quad(on(P, ...B[i], 0.07), on(P, ...B[i + 1], 0.07), on(P, ...B[i + 1], -len - (len < 3 ? 0.07 : 0)), on(P, ...B[i], -len - (len < 3 ? 0.07 : 0)))
        }
        if (len === 3) for (let i = 0; i < nn; i++) W.tri(on(P, 2, sp, -3), on(P, ...B[i], -3), on(P, ...B[i + 1], -3))
        if (fine) { ring(P, 2, sp, 0.92, 1.05, 0.08, nn); plate(W, { ...P, o: on(P, 0, 0, -0.16) }, arc(2, sp + 0.08, 0.5, 6), 0, 0.09) }
      }
      turret([ax, ay], 16.45, 1, 25.7, 16.2); void mir; void cx
    }
    turret([12.7, s * 7.5], 14.55, 0.74, 21.8, 14.4)
  }
  { // ---- the apse
    const n = fine ? 16 : 8, a0 = -Math.PI / 2, pt = (i: number, r = AR): P2 => [AX + r * Math.cos(a0 + (i * Math.PI) / n), r * Math.sin(a0 + (i * Math.PI) / n)]
    const loft = (p: Part, st: [number, number][]) => { for (let j = 0; j < st.length - 1; j++) for (let i = -1; i <= n; i++) { const q = (k: number, [e, z]: [number, number]): V3 => { const c = k < 0 ? [CX - 1, -AR - e] : k > n ? [CX - 1, AR + e] : pt(k, AR + e); return [c[0], c[1], z] }, m = (k: number): V3 => (k <= 0 ? [0, -1, 0] : k >= n ? [0, 1, 0] : [Math.cos(a0 + (k * Math.PI) / n), Math.sin(a0 + (k * Math.PI) / n), 0]), [A, B, C, D] = [q(i, st[j]), q(i + 1, st[j]), q(i + 1, st[j + 1]), q(i, st[j + 1])]
      if (Math.abs(st[j][0] - st[j + 1][0]) > 0.02) p.quad(A, B, C, D); else { p.tri(A, B, C, undefined, undefined, undefined, [m(i), m(i + 1), m(i + 1)]); p.tri(A, C, D, undefined, undefined, undefined, [m(i), m(i + 1), m(i)]) } } }
    loft(GR, [[0.24, -LIFT], [0.24, -1.8], [0.17, -1.8]]); loft(W, [[0.17, -1.8], [0.17, 1.6], [0, 1.95]])
    // the wall itself, facet by facet, so that windows sit in it
    const step = fine ? 2 : 1, sd = 2 * AR * Math.sin((Math.PI * step) / n / 2), hs = new Set(fine ? [1, 6] : [2, 5])
    loft(W, [[0, 7.3], [0, EAVE]])
    for (let i = 0; i < n; i += step) { const P = plane(pt(i), pt(i + step)), h = hs.has(i / step); if (h || !fine) wall(W, P, 0, sd, 1.9, 7.35, h ? [win(sd / 2, 0.95, 4.15, 6.95)] : [], fine); else for (let j = 0; j < step; j++) { const [A, B] = [pt(i + j), pt(i + j + 1)], m = (p: P2): V3 => [(p[0] - AX) / AR, p[1] / AR, 0]; W.tri([...A, 1.9], [...B, 1.9], [...B, 7.35], undefined, undefined, undefined, [m(A), m(B), m(B)]); W.tri([...A, 1.9], [...B, 7.35], [...A, 7.35], undefined, undefined, undefined, [m(A), m(B), m(A)]) }
      if (fine && h) { const [a, b, c] = [pt(i), pt(i + 1), pt(i + 2)]; W.tri([...a, 1.95], [...b, 1.95], [...c, 1.95]); W.tri([...a, 7.3], [...c, 7.3], [...b, 7.3]) }
      if (fine && !h) courses(P, [[0, sd]]); if (fine && h) { courses(P, [[0, sd / 2 - 0.62], [sd / 2 + 0.62, sd]]); block(IR, P, sd / 2 - 0.6, sd / 2 + 0.6, 3.85, 4.1, 0, 0.2) }
      hooded(P, 0, sd, 7.4, h && fine ? [sd / 2] : [], 0.55) }
    for (const x of S2) { const P = x > 0 ? plane([AX, AR], [CX - 1, AR]) : plane([CX - 1, -AR], [AX, -AR]); wall(W, P, 0, 0.3, 1.9, 7.35, [], fine) }
    for (const k of S2) { const P = k > 0 ? plane([CX, 4.1], [CX, AR]) : plane([CX, -AR], [CX, -4.1]); W.quad(on(P, 0, 1.8), on(P, 0.3, 1.8), on(P, 0.3, EAVE), on(P, 0, EAVE)) } // the corner between chapel and apse
    if (fine) { // the blind middle window, low panels, a cellar window
      const P = plane([AX + AR - 0.03, -1], [AX + AR - 0.03, 1]); ring(P, 1, 6.45, 0.46, 0.66, 0.12, 8); for (const k of [-1, 1]) block(W, P, 1 + k * 0.56 - 0.1, 1 + k * 0.56 + 0.1, 4.2, 6.45, 0, 0.12); block(IR, P, 0.3, 1.7, 3.95, 4.2, 0, 0.25)
      const Q = plane(pt(2, AR + 0.17), pt(4, AR + 0.17)); block(SB, Q, 0.3, 1.35, -1.15, -0.45, 0, 0.1); block(GL, { ...Q, o: on(Q, 0, 0, 0.1) }, 0.4, 0.78, -1.07, -0.53, 0, 0.065); block(GL, { ...Q, o: on(Q, 0, 0, 0.1) }, 0.87, 1.25, -1.07, -0.53, 0, 0.065)
      for (let i = 0; i < n; i++) { const F = plane(pt(i), pt(i + 1)), l = 2 * AR * Math.sin(Math.PI / n / 2); dentils(F, 0, l, EAVE - 0.76, 0.43); rosettes(F, 0, l, EAVE - 1.05); if (i % 4 === 0) block(W, F, 0.1, 0.2, 8.6, 9.8, 0, 0.09); if (i % 4 === 3) block(W, F, l - 0.2, l - 0.1, 8.6, 9.8, 0, 0.09); block(W, F, i % 4 === 0 ? 0.1 : 0, i % 4 === 3 ? l - 0.1 : l, 9.8, 9.9, 0, 0.09) }
    }
    loft(W, fine ? [[0, EAVE - 0.5], [0.18, EAVE - 0.5], [0.2, EAVE - 0.28], [0.42, EAVE]] : [[0, EAVE - 0.6], [0.42, EAVE]])
    // its roof, a low cone up to the turret, running back to the octagon
    const R = (e: number, z: number): V3[] => [[10.5, -AR - e, z], ...Array.from({ length: n + 1 }, (_, i) => [...pt(i, AR + e), z] as V3), [10.5, AR + e, z]], hi: V3[] = [[10.5, -0.9, 14.35], ...Array.from({ length: n + 1 }, (_, i) => [...pt(i, 0.9), 14.35] as V3), [10.5, 0.9, 14.35]]
    G.loft([R(0.42, EAVE), R(0.6, EAVE), R(0.6, EAVE + 0.12), hi]); G.cap(hi, true)
    turret([AX, 0], 13.75, 0.97, 21.8, 13.9)
  }
  // ---- low roofs round the octagon: eave slab, then a slope up to its wall
  { const slope = (p: Part, out: P2[], inn: P2[], zt: number[]) => { // `out` counter-clockwise; one slope per edge
      const o = 0.12, z = EAVE
      for (let i = 0; i < out.length - 1; i++) { const [a, b, c, d] = [out[i], out[i + 1], inn[i + 1], inn[i]]; p.quad([...a, z], [...b, z], [...b, z + o], [...a, z + o]); p.tri([...a, z + o], [...b, z + o], [...c, zt[i + 1]]); if (dist(c, d) > 0.01 || Math.abs(zt[i] - zt[i + 1]) > 0.01) p.tri([...a, z + o], [...c, zt[i + 1]], [...d, zt[i]]); p.quad([...b, z], [...a, z], [...d, z], [...c, z]) } }
    const m = (q: P2[], s: number): P2[] => (s > 0 ? q : q.map(([x, y]) => [x, -y] as P2).reverse()), e = 0.6
    for (const s of S2) {
      const zz = (z: number[]) => (s > 0 ? z : [...z].reverse())
      slope(U, m([[-PX1 + 0.3, FY + e], [-9.2, FY + e], [-11.8, (s > 0 ? HN : -HS) + e], [-12.4, (s > 0 ? HN : -HS) + 0.2]], s), m([[-PX1 + 0.3, 10], [-7, 8.7], [-10.9, 5.2], [-10.9, 3.4]], s), zz([13.2, 13.2, 13.45, 13.9]))
      { const a: V3 = [-12.4, s * ((s > 0 ? HN : -HS) + 0.2), 11.52], b: V3 = [-10.9, s * 3.4, 13.9], q: [V3, V3, V3, V3] = [a, b, [b[0], b[1], 12.9], [a[0], a[1], 10.9]]; U.quad(...q); U.quad(q[1], q[0], q[3], q[2]) }
      { const a: V3 = [9.7, s * (CY + e), 11.52], b: V3 = [8.6, s * 7.3, 13], q: [V3, V3, V3, V3] = [b, a, [a[0], a[1], 11], [b[0], b[1], 12.3]]; s > 0 ? G.quad(...q) : G.quad(q[1], q[0], q[3], q[2]) }
      slope(G, m([[9.6 + 0.1, CY + e], [9.1, FY + e], [PX1 - 0.3, FY + e]], s), m([[8.6, 7.3], [7.4, 8.4], [PX1 - 0.3, 10]], s), zz([13, 13.1, 13.2]))
      slope(G, m([[CX + e, AR - 0.2], [CX + e, CY + e], [9.4, CY + e]], s), m([[14.4, AR - 0.2], [14.2, 9.2], [8.55, 7]], s), zz([12.2, 12.2, 12.85]))
      { const q: V3[] = [[14.4, s * 4.2, 12.2], [14.2, s * 9.2, 12.2], [8.55, s * 7, 12.85], [9.4, s * 4.2, 12.7]]; s > 0 ? G.quad(q[0], q[1], q[2], q[3]) : G.quad(q[3], q[2], q[1], q[0]); const k: [V3, V3, V3, V3] = [q[3], q[0], [14.4, s * 4.2, 11.6], [9.4, s * 4.2, 11.6]]; s > 0 ? G.quad(k[3], k[2], k[1], k[0]) : G.quad(...k) }
      const prof: P2[] = [[3.05, 11.75], [2.98, 12.4], [2.72, 13.2], [2.2, 13.95], [1.5, 14.5], [0.6, 14.85]]
      lathe(G, [12.7, s * 7.5], prof, fine ? 16 : 8, false)
    } }

  if (fine) for (const [x, y, z0] of [[HX - 0.3, HN + 0.3, 0.45], [HX - 0.3, HS - 0.3, 0.45], [HE + 0.12, HN + 0.42, 0.5], [6.18, FY + 0.32, 0.1], [9.55, CY + 0.55, 0.1], [CX + 0.35, 4.15, -1.2], [-6.18, FY + 0.32, 0.4], [6.18, -FY - 0.32, -1.1], [9.55, -CY - 0.55, -1.1], [CX + 0.35, -4.15, -1.2], [-6.18, -FY - 0.32, -0.8]] as const) { // downpipes with their hoppers
    lathe(U, [x, y], [[0, z0], [0.09, z0], [0.09, EAVE - 0.8], [0.2, x < HE ? 11.05 : EAVE - 0.05]], 4, true)
  }

  // ---- the octagon's upper wall and cornice, with the piers' heads
  { const q: P2[] = [[OX, -OK], [OX, OK], [PX1, PD], [PX1, PY], [PX0, PY], [PX0, OY], [-PX0, OY], [-PX0, PY], [-PX1, PY], [-PX1, PD], [-OX, OK], [-OX, -OK], [-PX1, -PD], [-PX1, -PY], [-PX0, -PY], [-PX0, -OY], [PX0, -OY], [PX0, -PY], [PX1, -PY], [PX1, -PD]]
    for (const i of [0, 1, 9, 10, 11, 19]) { const P = plane(q[i], q[(i + 1) % 20]), l = dist(q[i], q[(i + 1) % 20]); wall(W, P, 0, l, 11.2, TOP, [], fine); if (fine) { const k = Math.round(l / 1.2); for (let j = 0; j < k; j++) panel(P, (l * (j + 0.5)) / k, 13.95, 0.62); dentils(P, 0, l, 14.45, 0.45, 0.22, 0.14) } band(P, [[0, 13.35], [l, 13.35]], 0.2, 0.14) }
    for (const i of [5, 15]) { const P = plane(q[i], q[i + 1]), l = 2 * PX0; if (fine) { for (let j = 0; j < 5; j++) panel(P, (l * (j + 0.5)) / 5, 13.95, 0.62); dentils(P, 0, l, 14.45, 0.45, 0.22, 0.14) } band(P, [[0, 13.35], [l, 13.35]], 0.2, 0.14) }
    mould(W, q, fine ? [[0, TOP - 0.8], [0.12, TOP - 0.78], [0.14, TOP - 0.55], [0.3, TOP - 0.45], [0.5, TOP - 0.06]] : [[0, TOP - 0.8], [0.5, TOP - 0.06]]); mould(G, q, [[0.45, TOP - 0.06], [0.62, TOP - 0.06], [0.62, TOP + 0.06]])
    const z = TOP + 0.06, e = 0.62, dl = Math.hypot(PD - OK, OX - PX1), dx = (PD - OK) / dl, dy = (OX - PX1) / dl, dc = dx * OX + dy * OK + e, ky = (dc - dx * (OX + e)) / dy, kx = (dc - dy * (OY + e)) / dx // corners of the eave, right over the gutter's edge
    const o: P2[] = [[OX + e, -ky], [OX + e, ky], [kx, OY + e], [-kx, OY + e], [-OX - e, ky], [-OX - e, -ky], [-kx, -OY - e], [kx, -OY - e]]
    // roof from the eave up to the drum
    const n = fine ? 64 : 32, circ = (i: number): V3 => [9.9 * Math.cos((i * TAU) / n), 9.9 * Math.sin((i * TAU) / n), 16.08], at = (i: number): V3 => { const a = (i * TAU) / n, c = Math.cos(a), s = Math.sin(a); let t = 1e9; o.forEach((p, k) => { const r = o[(k + 1) % 8], nx = r[1] - p[1], ny = p[0] - r[0], d = nx * c + ny * s; if (d > 1e-9) t = Math.min(t, (nx * p[0] + ny * p[1]) / d) }); return [c * t, s * t, z] }
    for (let i = 0; i < n; i++) { G.quad(at(i), at(i + 1), circ(i + 1), circ(i)); const a = Math.atan2(at(i)[1], at(i)[0]); for (const c of o) { const t = (Math.atan2(c[1], c[0]) - a + 2 * TAU) % TAU; if (t > 0.002 && t < TAU / n - 0.002) G.tri(at(i), [...c, z], at(i + 1)) } }
    for (const sx of S2) for (const sy of S2) { const x0 = sx > 0 ? PX0 - e : -PX1 - e, x1 = sx > 0 ? PX1 + e : -PX0 + e, y0 = sy > 0 ? 9.6 : -PY - e, y1 = sy > 0 ? PY + e : -9.6; G.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]) }
  }

  // ---- the drum: 32 windows, each in its own arched gable that cuts into the dome
  { const N = 32, R0 = 9.9, hw = R0 * Math.tan(Math.PI / N), sp = 17.62, kr = fine ? hw - 0.015 : hw
    for (let i = 0; i < N; i++) {
      const a = (i * TAU) / N, P: Plane = { o: [R0 * Math.cos(a), R0 * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }, n = fine ? 6 : 3
      const z = (u: number) => sp + Math.sqrt(Math.max(0, kr * kr - u * u)), A = arc(0, sp, kr, n), B = arc(0, sp, fine ? kr + 0.05 : kr, n)
      if (fine) wall(W, P, -kr, kr, 15.9, z, [{ u: 0, w: 0.76, sill: 16.15, top: 18.02, fill: GL, depth: 0.24, bars: { v: 1, h: 1, part: IR } }], true, 4)
      if (fine) for (const k of [-1, 1]) { const q: P2[] = [[k * kr, sp], ...[1, 2].map((j): P2 => [k * Math.abs(A[j][0]), A[j][1]]), [k * 0.38, z(0.38)]]; for (const j of [1, 2]) k > 0 ? W.tri(on(P, ...q[0]), on(P, ...q[j]), on(P, ...q[j + 1])) : W.tri(on(P, ...q[0]), on(P, ...q[j + 1]), on(P, ...q[j])) }
      else { W.quad(on(P, -kr, 15.9), on(P, kr, 15.9), on(P, kr, sp), on(P, -kr, sp)); for (let j = 1; j < n; j++) W.tri(on(P, ...A[0]), on(P, ...A[j + 1]), on(P, ...A[j])); wall(new Part(), P, -kr, kr, 15.9, 17, [{ u: 0, w: 0.76, sill: 16.15, top: 18.02, fill: U }], false) }
      const back = (q: P2): number => { let r = 9.72; for (let j = 0; j < DOME.length - 1; j++) if (q[1] >= DOME[j][1] && q[1] <= DOME[j + 1][1]) r = DOME[j][0] + ((DOME[j + 1][0] - DOME[j][0]) * (q[1] - DOME[j][1])) / (DOME[j + 1][1] - DOME[j][1]); return Math.min(-0.3, Math.sqrt(Math.max(0, r * r - q[0] * q[0])) - R0 - 0.12) }
      for (let j = 0; j < n; j++) { { const N = (q: P2) => dir(P, q[0], q[1] - sp, 0), [a, b] = [B[j], B[j + 1]], f = fine ? 0.05 : 0; soft(G, [on(P, ...a, f), on(P, ...b, f), on(P, ...b, back(b)), on(P, ...a, back(a))], [N(a), N(b), N(b), N(a)]) }; if (fine) G.quad(on(P, ...A[j]), on(P, ...A[j + 1]), on(P, ...B[j + 1], 0.05), on(P, ...B[j], 0.05)) }
      if (fine) { ring(P, 0, sp, 0.56, 0.74, 0.1, 4) // and the pier to the next window, with its small green cover
        const e = a + Math.PI / N, Q: Plane = { o: [(R0 + 0.02) * Math.cos(e), (R0 + 0.02) * Math.sin(e), 0], u: [-Math.sin(e), Math.cos(e), 0], n: [Math.cos(e), Math.sin(e), 0] }, w = 0.53
        block(W, Q, -w, w, 15.9, 17.28, -0.08, 0.2, false); block(G, Q, -w - 0.03, w + 0.03, 17.28, 17.38, -0.05, 0.3); W.quad(on(Q, -0.05, 17.3, -0.04), on(Q, 0.05, 17.3, -0.04), on(Q, 0.05, 17.72, -0.04), on(Q, -0.05, 17.72, -0.04)) }
    }
    const prof = thin(curve(DOME, 2), fine ? 8 : 5); lathe(G, [0, 0], prof, fine ? 48 : 32, true)
    // gilt rays falling from the lantern: broad ones with swallow tails, a fine line between; much of the leaf has worn off
    const S = prof, up = (r: number): number => { for (let j = 0; j < S.length - 1; j++) if (r <= S[j][0] && r >= S[j + 1][0]) return S[j][1] + ((S[j + 1][1] - S[j][1]) * (S[j][0] - r)) / (S[j][0] - S[j + 1][0]); return 24.2 }
    const sl = (r: number): P2 => { const a = up(r - 0.05), b = up(r + 0.05), n: P2 = [(a - b) / 0.1, 1], l = Math.hypot(...n); return [n[0] / l, n[1] / l] }
    const V = (r: number, a: number, o: number, h: number): V3 => { const n = sl(r), R = r + n[0] * h; return [R * Math.cos(a) - o * Math.sin(a), R * Math.sin(a) + o * Math.cos(a), up(r) + n[1] * h] }
    const M = fine ? 32 : 16, len = [7.4, 5.9, 6.8, 5.5, 7.8, 6.2, 5.4, 7], H = 0.08, D = -0.12
    const strip = (a: number, w0: number, w1: number, r1: number, k: number, tail: boolean, mat: (j: number) => Part) => {
      const rs = [1.45, ...S.map((q) => q[0]).filter((q) => q > 1.5 && q < r1 - 0.15).reverse(), r1], w = (r: number) => w0 + ((w1 - w0) * (r - 1.45)) / (r1 - 1.45)
      for (let j = 0; j < rs.length - 1; j++) { const p = mat(j), [r, q] = [rs[j], rs[j + 1]], v = (R: number, s: number, h = H) => V(R, a, s * w(R), h); p.quad(v(q, -1), v(q, 1), v(r, 1), v(r, -1)); if (fine) { p.quad(v(q, 1, D), v(r, 1, D), v(r, 1), v(q, 1)); p.quad(v(r, -1, D), v(q, -1, D), v(q, -1), v(r, -1)) } }
      const p = mat(rs.length - 2), t = r1 + w1 * 1.6, L = V(r1, a, -w1, H), Rr = V(r1, a, w1, H), m = V(r1 + w1 * 0.5, a, 0, H), dn = (v: V3, r: number, o: number): V3 => (void v, V(r, a, o, D))
      if (!tail) { p.quad(V(r1, a, -w1, D), V(r1, a, w1, D), Rr, L); return }
      const TL = V(t, a, -w1 * 1.1, H), TR = V(t, a, w1 * 1.1, H); p.tri(L, TL, m); p.tri(m, TR, Rr); p.tri(L, m, Rr)
      if (fine) { p.quad(dn(L, r1, -w1), dn(TL, t, -w1 * 1.1), TL, L); p.quad(dn(TL, t, -w1 * 1.1), dn(m, r1 + w1 * 0.5, 0), m, TL); p.quad(dn(m, r1 + w1 * 0.5, 0), dn(TR, t, w1 * 1.1), TR, m); p.quad(dn(TR, t, w1 * 1.1), dn(Rr, r1, w1), Rr, TR) }
    }
    for (let i = 0; i < M; i++) { const a = (i * TAU) / M, l = len[(i * 5) % 8]
      strip(a, 0.1, fine ? 0.27 : 0.34, l, fine ? 3 : 1, true, (j) => (fine && (i * 7 + j * 3) % 10 < 3 ? WO : AU)); if (fine) strip(a + Math.PI / M, 0.03, 0.05, len[(i * 3 + 1) % 8] * 0.93, 2, false, (j) => ((i + j) % 6 === 0 ? WO : AU)) }
  }
  { // ---- the lantern on the great dome: eight arches with painted panels, onion and cross
    const n = 8, c = ngon([0, 0], 1.45, n, 0), sd = 2 * 1.45 * Math.sin(Math.PI / n)
    lathe(W, [0, 0], fine ? [[1.62, 23.8], [1.62, 24.35], [1.72, 24.4], [1.72, 24.5], [1.5, 24.85], [1.45, 24.9]] : [[1.68, 23.8], [1.68, 24.5], [1.45, 24.9]], n)
    for (let i = 0; i < n; i++) { const P = plane3(c[i], c[(i + 1) % n]); wall(W, P, 0, sd, 24.9, 26.85, [{ u: sd / 2, w: 0.66, sill: 25, top: 26.4, fill: GL, depth: 0.2 }], fine, 5); if (fine) { ring(P, sd / 2, 26.07, 0.36, 0.52, 0.13, 7); lathe(W, [c[i][0] * 1.02, c[i][1] * 1.02], [[0.15, 24.9], [0.12, 25.85], [0.19, 26.05], [0, 26.2]], 6, true) } }
    lathe(W, [0, 0], fine ? [[1.45, 26.75], [1.56, 26.85], [1.56, 27], [1.72, 27.33]] : [[1.45, 26.8], [1.72, 27.33]], fine ? 16 : 8, false, fine ? Math.PI / 16 : 0)
    lathe(AU, [0, 0], [[1.65, 27.32], [1.75, 27.34], [1.4, 27.48]], fine ? 16 : 8, true); onion([0, 0], 27.38, 1.47, 35.85)
  }

  const parts: Part[] = [...new Set([W, G, U, AU, GL, WN, GR, IR, SB, WO])]
  raise(parts, LIFT)
  const list: { part: Part; material: MaterialSpec }[] = [{ part: W, material: WHITE }, { part: G, material: GREEN }, { part: U, material: UMBER }, { part: AU, material: LEAF }, { part: WN, material: WINDOW }, { part: GR, material: GRANITE }]
  if (fine) list.push({ part: GL, material: GLASS }, { part: IR, material: IRON }, { part: SB, material: SASH }, { part: WO, material: WORN })
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-lavra-refectory-church', 'Refectory Church of Saints Anthony and Theodosius', church(fine), fine)
