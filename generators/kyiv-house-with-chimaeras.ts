/**
 * House with Chimaeras, Kyiv (Будинок з химерами, Bankova Street 10): the house
 * Vladyslav Horodetskyi built for himself in 1901-1903, with concrete animals by
 * Emilio Sala. Three storeys on Bankova Street, six towards the theatre below.
 *
 * FRAME: x to the right seen from Bankova, y to the rear, z up; z 0 is the top of
 * the rock-faced plinth and y 0 the front wall while building. At the end the
 * model moves 16 m forward and up by LIFT. Bearing 306.5.
 *
 * SOURCES
 * - OSM way 23708614 (ODbL). Its front, vestibule and east corner agree with the
 *   plan below to about 0.5 m; its rear 14 m are the walled terrace behind the
 *   house, not the house.
 * - Horodetskyi's own plan of the main floor, "House with Chimaeras (Plan).JPG",
 *   public domain, https://commons.wikimedia.org/wiki/File:House_with_Chimaeras_(Plan).JPG
 *   read at 0.0637 m a pixel from its scale bar (sazhens).
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...).
 *   Six cameras were fitted together to the plan, most points within 0.2 m:
 *   [A] "House with Chimaeras, Kyiv (2019-06-29) 01.jpg" and "... 02.jpg", Oleh Kushch, CC BY-SA 4.0: front, east
 *   [B] "Будинок із химерами 04.jpg", Волтарс, CC BY-SA 4.0, 2019: east
 *   [C] "Pechersk 28 09 13 272.JPG", Wadco2, CC BY-SA 3.0, 2013: south
 *   [D] "Pechersk 28 09 13 704.JPG", Wadco2, CC BY-SA 3.0, 2013: south-west side
 *   [E] "Обратная сторона Дома с химерами.jpg", Mycitykiev, CC BY-SA 4.0, 2015: west
 *   [F] "House with Chimeras. - Pechersk Raion, Kiev. - 28 09 13 687.jpg", Wadco2, CC BY-SA 3.0: rear
 *   Looked at for details and state: "Будинок із химерами сзаду.jpg", Anastasiia
 *   Chu, CC BY-SA 4.0, March 2025 (the rear, unchanged); "Будинок із химерами
 *   (Київ) 02.jpg", Valchuk Taisiia, CC BY-SA 4.0 (roof edge); "House with
 *   Chimaeras (6 levels).JPG" and "... (Side view).JPG", Dima Sergiyenko, CC BY-SA
 *   4.0; "Скульптурний квартет жаб на будинку з химерами (будинок
 *   Городецького).jpg", Волтарс, CC BY-SA 4.0 (frogs); "Elephant on House with
 *   Chimaeras.JPG", Dima Sergiyenko, CC BY-SA 4.0; "Pechersk 28 09 13 268.JPG",
 *   Wadco2, CC BY-SA 3.0 (passage); "PзХимерами.jpg", Kostya Holoborodov, CC
 *   BY-SA 4.0, 2023 (front, unchanged); night: "Підсвічений Будинок з химерами в
 *   Києві вночі.jpg", Vadiko~ruwiki, CC BY-SA 4.0, 2009, and "Будинок з химерами
 *   вночі.jpg", Larmarphoto, CC BY-SA 4.0, 2020.
 *
 * MEASURED from the photos: storeys, windows, columns, cornices, roof edge and
 * every group on it, balconies, rear arch, stair foot (2.6 m under z 0).
 * ESTIMATED: the roof's surface and chimney places (no photo from above), the
 * light well between stair and kitchen wing, the lowest rows of windows, the
 * depth of the terrace behind (7 m from the photos).
 * LEFT OUT: the fence and street lamps, the lioness on her pedestal (a sculpture
 * of its own by the fence), the garden walls west of the terrace, the lowest
 * storey and balcony in the west, which the map's ground hides.
 *
 * GROUND: the house really stands on a drop of 11 m or more; the map's ground
 * falls only 5.5 m from Bankova to the terrace wall. LIFT puts the foot of the front
 * stair on the drawn street, so the lowest rear storey is under the drawn ground.
 *
 * NIGHT: front and east side floodlit, windows dark ("glass").
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { block, curve, lathe, on, plane, plate, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

type P2 = [number, number]
const LIFT = 8.2, Z1 = 13.35, FOOT = -LIFT
const WALL = finish('concrete', 0xb5b0a4), ATTIC = finish('concrete-weathered', 0xa9a396), SCULPT = finish('cast-concrete', 0xc4bfb3)
const GREEN = finish('tile-olive', 0x777861, 0.6), ROCK = finish('rock-face', 0xaba8a3), ROOF = finish('roof-dark', 0x665d59)
const GLASS: MaterialSpec = { name: 'glass', color: 0x58686f, roughness: 0.35 }
const FRAME = finish('sash-brown', 0x604a3e), DOOR = finish('door-oak', 0x5f4334), IRON = finish('iron', 0x4a4b4e)

type M = { W: Part; A: Part; S: Part; G: Part; R: Part; GL: Part; F: Part; D: Part; K: Part; I: Part }
let fine = false

const seg = (a: P2, b: P2) => plane([...a, 0], [...b, 0]), dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const sb = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], ln = (a: V3) => Math.hypot(...a) || 1
const un = (a: V3): V3 => { const l = ln(a); return [a[0] / l, a[1] / l, a[2] / l] }
const cr = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** A smooth tube along `pts` with a radius at each, closed at both ends (a radius near 0 is a point). */
function tube(p: Part, pts: V3[], r: number[], n: number) {
  const m = pts.length, T = pts.map((_, i) => un(sb(pts[Math.min(m - 1, i + 1)], pts[Math.max(0, i - 1)])))
  let u = un(cr(T[0], Math.abs(T[0][2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]))
  const rings = pts.map((c, i) => {
    const d = u[0] * T[i][0] + u[1] * T[i][1] + u[2] * T[i][2]; u = un([u[0] - d * T[i][0], u[1] - d * T[i][1], u[2] - d * T[i][2]])
    const v = cr(T[i], u)
    return Array.from({ length: n }, (_, k) => { const a = (k * 2 * Math.PI) / n, N: V3 = [0, 1, 2].map((q) => u[q] * Math.cos(a) + v[q] * Math.sin(a)) as V3; return { N, P: [c[0] + N[0] * r[i], c[1] + N[1] * r[i], c[2] + N[2] * r[i]] as V3 } })
  })
  for (let i = 0; i < m - 1; i++) for (let k = 0; k < n; k++) {
    const a = rings[i][k], b = rings[i][(k + 1) % n], c = rings[i + 1][(k + 1) % n], d = rings[i + 1][k]
    if (r[i] > 0.012) p.tri(a.P, b.P, c.P, undefined, undefined, undefined, [a.N, b.N, c.N])
    if (r[i + 1] > 0.012) p.tri(a.P, c.P, d.P, undefined, undefined, undefined, [a.N, c.N, d.N])
  }
  for (const [i, s] of [[0, -1], [m - 1, 1]]) if (r[i] > 0.012) { const N = T[i].map((q) => q * s) as V3, R = rings[i]; for (let k = 1; k < n - 1; k++) p.tri(R[0].P, R[k].P, R[k + 1].P, undefined, undefined, undefined, [N, N, N]) }
}

/** A figure's own frame: u to its left as one looks at it from outside, n outward, z up; `s` scales it. */
type Fr = { at: V3; n: P2; s: number }
const fr = (x: number, y: number, z: number, deg: number, s = 1): Fr => ({ at: [x, y, z], n: [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)], s })
const pt = (f: Fr, u: number, n: number, z: number): V3 => [f.at[0] + (-f.n[1] * u + f.n[0] * n) * f.s, f.at[1] + (f.n[0] * u + f.n[1] * n) * f.s, f.at[2] + z * f.s]
const T = (p: Part, f: Fr, q: V3[], r: number[], k: number) => tube(p, q.map((c) => pt(f, ...c)), r.map((v) => v * f.s), k)
/** An egg: centre, radii along u, n and z. */
function egg(p: Part, f: Fr, c: V3, r: V3, a = fine ? 6 : 4, b = fine ? 3 : 2) {
  const P = (i: number, j: number) => { const t = (i * 2 * Math.PI) / a, h = (-0.5 + j / b) * Math.PI, e: V3 = [Math.cos(t) * Math.cos(h), Math.sin(t) * Math.cos(h), Math.sin(h)], o = pt({ ...f, at: [0, 0, 0], s: 1 }, e[0] / r[0], e[1] / r[1], e[2] / r[2]); return { P: pt(f, c[0] + e[0] * r[0], c[1] + e[1] * r[1], c[2] + e[2] * r[2]), N: un(o) } }
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const [A, B, C, D] = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]; if (j) p.tri(A.P, B.P, C.P, undefined, undefined, undefined, [A.N, B.N, C.N]); if (j < b - 1) p.tri(A.P, C.P, D.P, undefined, undefined, undefined, [A.N, C.N, D.N]) }
}
/** A thin leaf (fluke, ear, wing) from corners in the figure's frame, with a back and a rim. */
function leaf(p: Part, f: Fr, q: V3[], th = 0.08) {
  const P = q.map((c) => pt(f, ...c)), N = un(cr(sb(P[1], P[0]), sb(P[2], P[0]))), h = (th * f.s) / 2, off = (c: V3, k: number): V3 => [c[0] + N[0] * h * k, c[1] + N[1] * h * k, c[2] + N[2] * h * k]
  const F = P.map((c) => off(c, 1)), B = P.map((c) => off(c, -1))
  for (let i = 1; i < P.length - 1; i++) { p.tri(F[0], F[i], F[i + 1]); p.tri(B[0], B[i + 1], B[i]) }
  P.forEach((_, i) => { const j = (i + 1) % P.length; p.quad(B[i], B[j], F[j], F[i]) })
}

/** A raised leaf lying on a surface: a low pyramid over its outline (open behind). */
function chip(p: Part, f: Fr, q: [number, number][], h = 0.07, d = 0) {
  if (q.reduce((t, a, i) => { const b = q[(i + 1) % q.length]; return t + a[0] * b[1] - b[0] * a[1] }, 0) < 0) q = [...q].reverse()
  const m = q.reduce((a, c) => [a[0] + c[0] / q.length, a[1] + c[1] / q.length], [0, 0]), M = pt(f, m[0], d + h, m[1])
  q.forEach((c, i) => { const e = q[(i + 1) % q.length]; p.tri(pt(f, c[0], d, c[1]), pt(f, e[0], d, e[1]), M) })
}

// ------------------------------------------------------------------ the animals

/** A sea monster at a corner: a gaping head with long barbels, its body twisting up to a forked tail `h` above the foot. */
function monster(p: Part, f0: Fr, h0: number, rider = false, barb = 1.6) {
  const s0 = 1.28, f = { ...f0, at: pt(f0, 0, 0.3, -0.05), s: s0 }, h = (h0 + 0.05) / s0, k = fine ? 6 : 3, sw = rider ? -0.5 : 0
  egg(p, f, [0, 0.1, 0.35], [0.95, 0.9, 0.66], fine ? 9 : 5, fine ? 4 : 2)
  const body: V3[] = [[0, 0, 0.5], [-0.3, -0.35, 0.95], [0.2 + sw, -0.5, 1.45], [0.12 + sw, -0.35, h - 0.95], [-0.08 + sw, -0.3, h - 0.5]]
  const r = [0.78, 0.6, 0.38, 0.19, 0.11]
  if (fine) T(p, f, curve3(body, 2), spread(r, 2), 6); else T(p, f, [body[0], body[2], [body[4][0], body[4][1], h]], [0.78, 0.44, 0.005], 4)
  if (fine && !rider) T(p, f, curve3([[0.5, -0.1, 0.45], [0.55, 0.05, 1.0], [-0.1, 0.12, 1.5], [-0.32, -0.25, h - 1.0], [0.02, -0.3, h - 0.55]], 2), spread([0.45, 0.3, 0.2, 0.14, 0.09], 2), 4)
  for (const s of [1, -1]) {
    const o: V3 = [-0.08 + sw, -0.3, h - 0.6]
    if (fine) leaf(p, f, [[o[0], o[1], o[2]], [o[0] + s * 0.3, o[1], o[2] + 0.22], [o[0] + s * 0.55, o[1] + 0.05, o[2] + 0.66], [o[0] + s * 0.16, o[1], o[2] + 0.42]], 0.13)
    T(p, f, fine ? [[s * 0.4, 0.85, 0.3], [s * 0.85, 0.98, 0.12], [s * 1.08, 0.72, -0.3], [s * 0.98, 0.34, -barb * 0.55], [s * 0.6, 0.12, -barb / 1.1]] : [[s * 0.35, 0.8, 0.4], [s * 1.05, 0.7, -0.1], [s * 0.7, 0.15, -barb / 1.1]], fine ? [0.1, 0.14, 0.12, 0.09, 0.005] : [0.14, 0.14, 0.005], 3)
    if (fine) { egg(p, f, [s * 0.56, 0.62, 0.74], [0.19, 0.19, 0.19], 6, 3); leaf(p, f, [[s * 0.75, 0.2, 0.3], [s * 1.25, 0, 0.75], [s * 0.7, -0.2, 0.75]]) }
  }
  if (fine) { T(p, f, [[-0.66, 0.7, 0.16], [0, 1.1, 0.42], [0.66, 0.7, 0.16]], [0.1, 0.2, 0.1], 4); T(p, f, [[-0.58, 0.66, 0.0], [0, 1.0, -0.22], [0.58, 0.66, 0.0]], [0.1, 0.15, 0.1], 4) }
  if (rider) woman(p, f)
}
const curve3 = (q: V3[], n: number): V3[] => { const a = curve(q.map((c) => [c[0], c[2]] as P2), n), b = curve(q.map((c) => [c[1], 0] as P2), n); return a.map((c, i) => [c[0], b[i][0], c[1]]) }
const spread = (r: number[], n: number) => { const o: number[] = []; for (let i = 0; i < r.length - 1; i++) for (let k = 0; k < n; k++) o.push(r[i] + ((r[i + 1] - r[i]) * k) / n); return [...o, r[r.length - 1]] }

/** The mermaid astride the monster's head, leaning out over the corner. */
function woman(p: Part, f: Fr) {
  if (!fine) { T(p, f, [[0.35, 0.3, 0.7], [0.35, 0.6, 2.4]], [0.6, 0.16], 4); return }
  T(p, f, [[0.3, 0.1, 0.75], [0.33, 0.15, 1.1], [0.35, 0.3, 1.5], [0.35, 0.45, 1.85], [0.35, 0.52, 1.98]], [0.5, 0.36, 0.25, 0.27, 0.1], 5)
  egg(p, f, [0.35, 0.62, 2.18], [0.2, 0.23, 0.26], 6, 3); egg(p, f, [0.35, 0.47, 2.24], [0.24, 0.23, 0.25], 5, 3)
  for (const s of [1, -1]) {
    T(p, f, [[0.35 + s * 0.24, 0.45, 1.8], [0.35 + s * 0.46, 0.72, 1.45], [0.35 + s * 0.25, 1.08, 1.1]], [0.11, 0.09, 0.06], 4)
    T(p, f, [[0.35 + s * 0.2, 0.25, 0.85], [0.35 + s * 0.4, 0.85, 0.85], [0.35 + s * 0.5, 0.95, 0.15]], [0.25, 0.19, 0.1], 4)
  }
}
/** A giant's tail standing upright between two corners: a tall spike over a small head. */
function spike(p: Part, f: Fr, h: number) {
  egg(p, f, [0, 0.25, 0.2], [0.55, 0.55, 0.45]); T(p, f, fine ? [[0, 0, 0.2], [0.05, -0.1, 1.2], [-0.03, -0.1, h * 0.55], [0.03, -0.05, h * 0.8], [0.1, 0, h]] : [[0, 0, 0.2], [0, -0.1, h * 0.5], [0.08, 0, h]], fine ? [0.5, 0.42, 0.27, 0.15, 0.005] : [0.5, 0.3, 0.005], fine ? 7 : 4)
  for (const s of [1, -1]) { T(p, f, [[s * 0.3, 0.6, 0.2], [s * 0.7, 0.65, -0.1], [s * 0.8, 0.4, -1.1]], [0.12, 0.12, 0.005], fine ? 5 : 3); if (fine) leaf(p, f, [[0.02, -0.05, h * 0.78], [s * 0.22, -0.05, h * 0.82], [0.08, 0, h * 0.97]], 0.06) }
}
/** A frog squatting on the edge, its snout raised, its webbed feet hanging over. */
function frog(p: Part, f0: Fr, s1 = 1.2) {
  const f = { ...f0, s: s1 }
  if (!fine) { T(p, f, [[0, -0.1, -0.05], [0, 0.25, 1.15]], [0.58, 0.3], 4); return }
  egg(p, f, [0, -0.05, 0.42], [0.45, 0.42, 0.52], 7, 3); T(p, f, [[0, -0.12, 0.82], [0, 0.12, 0.96], [0, 0.4, 1.1], [0, 0.66, 1.14]], [0.33, 0.37, 0.27, 0.01], 6)
  for (const s of [1, -1]) {
    egg(p, f, [s * 0.25, 0.14, 1.29], [0.13, 0.14, 0.14], 5, 2); egg(p, f, [s * 0.46, 0.08, 0.2], [0.18, 0.38, 0.24], 5, 2)
    chip(p, f, [[s * 0.38, 0.15], [s * 0.55, 0.15], [s * 0.7, -0.5], [s * 0.48, -0.66], [s * 0.28, -0.5]], 0.16, 0.24)
  }
}
function bud(p: Part, x: number, y: number, z: number, s = 1) { lathe(p, [x, y], [[0.1 * s, z], [0.25 * s, z + 0.45 * s], [0, z + 1.05 * s]], fine ? 5 : 3, true) }
/** A lily in its wire frame between the frogs, its flower hanging over the panel below. */
function lily(p: Part, f: Fr) {
  egg(p, f, [0, 0.1, 0.75], [0.3, 0.25, 0.55], fine ? 6 : 4, fine ? 4 : 2); if (!fine) return
  for (const s of [1, -1]) T(p, f, [[s * 0.28, 0.25, 0], [s * 0.42, 0.25, 0.7], [s * 0.28, 0.25, 1.45], [0, 0.25, 1.62]], [0.05, 0.05, 0.05, 0.05], 4)
  egg(p, f, [0, 0.42, -0.1], [0.52, 0.32, 0.18], 8, 3); T(p, f, [[0, 0.42, -0.2], [0, 0.34, -0.8], [0, 0.3, -1.15]], [0.06, 0.05, 0.06], 4); egg(p, f, [0, 0.28, -1.3], [0.17, 0.16, 0.26], 6, 3)
}
function rhino(p: Part, f: Fr) {
  T(p, f, fine ? [[0, -0.3, -0.1], [0, 0.25, 0.1], [0, 0.65, 0.12], [0, 1.0, 0.02]] : [[0, -0.3, -0.1], [0, 1.0, 0.05]], fine ? [0.46, 0.42, 0.31, 0.2] : [0.45, 0.22], fine ? 7 : 4)
  T(p, f, fine ? [[0, 0.88, 0.15], [0, 1.02, 0.42], [0, 1.0, 0.72]] : [[0, 0.88, 0.15], [0, 1.02, 0.7]], fine ? [0.14, 0.09, 0.01] : [0.16, 0.01], fine ? 5 : 3); if (!fine) return
  T(p, f, [[0, 0.58, 0.35], [0, 0.66, 0.6]], [0.1, 0.01], 4); for (const s of [1, -1]) { leaf(p, f, [[s * 0.22, 0.1, 0.4], [s * 0.42, 0.05, 0.62], [s * 0.34, 0.0, 0.36]], 0.07); egg(p, f, [s * 0.27, 0.48, 0.28], [0.07, 0.08, 0.06], 5, 2) }
}
function stag(p: Part, f: Fr) {
  T(p, f, [[0, -0.2, 0.15], [0, 0.18, 0.12], [0, 0.42, -0.22]], [0.24, 0.2, 0.09], 5)
  for (const s of [1, -1]) { T(p, f, [[s * 0.1, 0.1, 0.28], [s * 0.3, 0.18, 0.6], [s * 0.34, 0.22, 0.95]], [0.05, 0.045, 0.01], 3); T(p, f, [[s * 0.28, 0.17, 0.55], [s * 0.55, 0.24, 0.78]], [0.045, 0.01], 3); leaf(p, f, [[s * 0.15, 0.1, 0.22], [s * 0.42, 0.1, 0.3], [s * 0.2, 0.06, 0.1]], 0.05) }
}
function elephant(p: Part, f: Fr, trunk = 1.3) {
  egg(p, f, [0, 0.15, 0], [0.34, 0.36, 0.5], fine ? 8 : 5, fine ? 5 : 3)
  T(p, f, fine ? [[0, 0.4, -0.15], [0, 0.52, -0.55], [0.02, 0.42, -0.55 - trunk * 0.5], [0, 0.3, -0.45 - trunk]] : [[0, 0.4, -0.15], [0, 0.3, -0.45 - trunk]], fine ? [0.24, 0.17, 0.12, 0.09] : [0.26, 0.11], fine ? 7 : 4)
  for (const s of [1, -1]) { leaf(p, f, fine ? [[s * 0.25, 0.1, 0.4], [s * 0.78, -0.02, 0.42], [s * 0.72, 0.0, -0.1], [s * 0.3, 0.1, -0.45]] : [[s * 0.2, 0.1, 0.5], [s * 0.9, 0, 0.3], [s * 0.25, 0.1, -0.5]], 0.1); if (fine) T(p, f, [[s * 0.2, 0.45, -0.35], [s * 0.3, 0.72, -0.62], [s * 0.3, 0.95, -0.55]], [0.08, 0.06, 0.01], 5) }
}
/** An artichoke on its group of squatting frogs. */
function artichoke(p: Part, x: number, y: number, z: number, h = 1.85) {
  if (!fine) { lathe(p, [x, y], [[0.5, z], [0.28, z + h * 0.35], [0.44, z + h * 0.55], [0, z + h]], 4, true); return }
  lathe(p, [x, y], [[0.46, z], [0.24, z + h * 0.3], [0.46, z + h * 0.45], [0.42, z + h * 0.62], [0.17, z + h * 0.9], [0, z + h]], 7, true)
  for (let i = 0; i < 4; i++) { const f = fr(x, y, z, 45 + i * 90); egg(p, f, [0, 0.4, 0.24], [0.2, 0.2, 0.27], 5, 2); chip(p, f, [[0, h * 0.34], [0.22, h * 0.5], [0, h * 0.72], [-0.22, h * 0.5]], 0.14, 0.34) }
}
/** A raised cartouche: an oval boss with scrolls, `h` tall, from its top down. */
function cartouche(p: Part, P: Plane, u: number, top: number, h: number) {
  const f = onPlane(P, u, top - h * 0.45, 0), k = h / 3
  const sh: [number, number][] = [[0, 0.5], [0.16, 0.36], [0.3, 0.3], [0.36, 0.08], [0.26, -0.14], [0.12, -0.28], [0, -0.55], [-0.12, -0.28], [-0.26, -0.14], [-0.36, 0.08], [-0.3, 0.3], [-0.16, 0.36]]
  plate(p, P, (fine ? sh : [sh[0], sh[3], sh[6], sh[9]]).map(([a, b]) => [u + a * h * 0.62, top - h * 0.45 + b * h] as [number, number]).reverse(), 0, 0.16); egg(p, f, [0, 0.14, 0], [0.34 * k, 0.24, 0.42 * k], fine ? 9 : 5, fine ? 3 : 2); if (!fine) return
  for (const s of [1, -1]) { T(p, f, [[s * 0.12, 0.2, h * 0.36], [s * 0.5 * k, 0.2, h * 0.26], [s * 0.58 * k, 0.2, 0], [s * 0.3 * k, 0.2, -h * 0.22], [s * 0.06, 0.16, -h * 0.5]], [0.07, 0.13, 0.13, 0.11, 0.04], 4) }
}
const onPlane = (P: Plane, u: number, z: number, d: number, s = 1): Fr => ({ at: on(P, u, z, d), n: [P.n[0], P.n[1]], s })

// ------------------------------------------------------------------ the house

/** One window: centre, width, sill, head; `k` the kind of sash. */
type Win = { u: number; w: number; a: number; b: number; green?: boolean; door?: boolean; deep?: number; plain?: boolean }
/** A wall a to b from `z0` to `z1` with rows of openings; splits itself into storeys. */
function face(m: M, a: P2, b: P2, z0: number, z1: number, wins: Win[], part = m.W) {
  const P = seg(a, b), L = dist(a, b), lv: [number, number][] = []
  for (const w of [...wins].sort((p, q) => p.a - q.a)) { const t = lv[lv.length - 1]; if (t && w.a < t[1] - 1e-6) t[1] = Math.max(t[1], w.b); else lv.push([w.a, w.b]) }
  const cuts = [z0, ...lv.slice(1).map((l, i) => (lv[i][1] + l[0]) / 2), z1]
  for (let i = 0; i < cuts.length - 1; i++) {
    const row = wins.filter((w) => w.a >= cuts[i] - 1e-6 && w.b <= cuts[i + 1] + 1e-6)
    const holes: Hole[] = row.map((w) => ({ u: w.u, w: w.w, sill: w.a, top: w.b, head: 'flat', fill: w.green ? m.G : w.door ? m.D : m.GL, depth: w.deep ?? (w.green ? 0.12 : 0.28) }))
    if (fine || i === 0) wall(part, P, 0, L, cuts[i], fine ? cuts[i + 1] : z1, fine ? holes : wins.map((w) => ({ u: w.u, w: w.w, sill: w.a, top: w.b, head: 'flat', fill: w.green ? m.G : w.door ? m.D : m.GL })), fine)
    if (!fine) break
    for (const w of row) if (!w.green && !w.plain) sash(m, P, w)
  }
  return P
}
/** Brown sashes: a frame round the pane, a transom under the upper third, one or two uprights below it. */
function sash(m: M, P: Plane, w: Win) {
  const D = -(w.deep ?? 0.28), l = w.u - w.w / 2, r = w.u + w.w / 2, t = 0.09, F = m.F, x = D + 0.09
  if (w.door) { for (const s of [0, 1]) for (const k of [0, 1, 2]) block(F, P, l + 0.12 + s * (w.w / 2 - 0.04), l + w.w / 2 - 0.08 + s * (w.w / 2 - 0.04), w.a + 0.3 + k * 1.25, w.a + 1.3 + k * 1.25, D, D + 0.07); return }
  const bar = (u0: number, u1: number, z0: number, z1: number, L: boolean, R: boolean, B: boolean, T: boolean) => {
    const q = (a: V3, b: V3, c: V3, d: V3) => F.quad(a, b, c, d); q(on(P, u0, z0, x), on(P, u1, z0, x), on(P, u1, z1, x), on(P, u0, z1, x))
    if (L) q(on(P, u0, z0, D), on(P, u0, z0, x), on(P, u0, z1, x), on(P, u0, z1, D)); if (R) q(on(P, u1, z0, x), on(P, u1, z0, D), on(P, u1, z1, D), on(P, u1, z1, x))
    if (B) q(on(P, u0, z0, D), on(P, u1, z0, D), on(P, u1, z0, x), on(P, u0, z0, x)); if (T) q(on(P, u0, z1, x), on(P, u1, z1, x), on(P, u1, z1, D), on(P, u0, z1, D))
  }
  const q = w.b - (w.b - w.a) * 0.3, n = w.w > 1.45 ? 2 : 1
  bar(l, l + t, w.a, w.b, false, true, false, false); bar(r - t, r, w.a, w.b, true, false, false, false); bar(l + t, r - t, w.b - t, w.b, false, false, true, false); bar(l + t, r - t, w.a, w.a + t, false, false, false, true); bar(l + t, r - t, q - 0.06, q + 0.06, false, false, true, true)
  for (let i = 1; i <= n; i++) { const u = l + (w.w * i) / (n + 1); bar(u - 0.04, u + 0.04, w.a + t, q - 0.06, true, true, false, false) }
}
/** A string course on a wall: a bevelled moulding. */
function course(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, out: number) {
  const a = (u: number, z: number, d: number) => on(P, u, z, d), h = z1 - z0
  if (!fine) { block(p, P, u0, u1, z0, z1, 0, out); return }
  const q: [number, number][] = [[0, z0], [out * 0.55, z0 + h * 0.3], [out, z0 + h * 0.55], [out, z1], [0, z1 + 0.05]]
  for (let i = 0; i < 4; i++) p.quad(a(u0, q[i][1], q[i][0]), a(u1, q[i][1], q[i][0]), a(u1, q[i + 1][1], q[i + 1][0]), a(u0, q[i + 1][1], q[i + 1][0]))
  for (const [u, s] of [[u0, 1], [u1, 0]]) for (let i = 1; i < 4; i++) s ? p.tri(a(u, ...flip(q[0])), a(u, ...flip(q[i])), a(u, ...flip(q[i + 1]))) : p.tri(a(u, ...flip(q[0])), a(u, ...flip(q[i + 1])), a(u, ...flip(q[i])))
}
const flip = (q: [number, number]): [number, number] => [q[1], q[0]]
/** The roof-edge wall over z 13.35: a slab with its back, slightly proud, with a sunk panel and a moulding under it. */
function attic(m: M, a: P2, b: P2, top: number | [number, number], panels: [number, number][] = [], out = 0.07) {
  if (!fine) out = 0
  const P = seg(a, b), L = dist(a, b), [t0, t1] = typeof top === 'number' ? [top, top] : top, A = m.A, i = -0.45
  const e0 = -out, e1 = L + out, z = fine ? Z1 - 0.05 : Z1
  A.quad(on(P, e0, z, out), on(P, e1, z, out), on(P, e1, t1, out), on(P, e0, t0, out)); A.quad(on(P, e1, z, i), on(P, e0, z, i), on(P, e0, t0, i), on(P, e1, t1, i))
  A.quad(on(P, e0, t0, out), on(P, e1, t1, out), on(P, e1, t1, i), on(P, e0, t0, i)); if (fine) A.quad(on(P, e0, z, i), on(P, e1, z, i), on(P, e1, z, out), on(P, e0, z, out))
  A.quad(on(P, e0, z, i), on(P, e0, z, out), on(P, e0, t0, out), on(P, e0, t0, i)); A.quad(on(P, e1, z, out), on(P, e1, z, i), on(P, e1, t1, i), on(P, e1, t1, out))
  if (!fine) return
  course(m.W, P, 0, L, Z1 - 0.22, Z1 + 0.02, 0.17)
  for (const [u0, u1] of panels) { block(m.W, P, u0, u1, 14.3, 15.35, out, out + 0.07); for (const [x0, x1, y0, y1] of [[u0 - 0.1, u1 + 0.1, 15.35, 15.47], [u0 - 0.1, u1 + 0.1, 14.18, 14.3]]) block(A, P, x0, x1, y0, y1, out, out + 0.14) }
}
/** A pier standing over the roof edge at a corner, to carry a group. */
function pier(m: M, x0: number, x1: number, y0: number, y1: number, top: number) {
  const r = (z: number, e = 0.09): V3[] => [[x0 - e, y0 - e, z], [x1 + e, y0 - e, z], [x1 + e, y1 + e, z], [x0 - e, y1 + e, z]]
  m.A.cap(r(Z1 - 0.04), false); m.A.loft([r(Z1 - 0.04), r(top - 0.12), r(top, 0)]); m.A.cap(r(top, 0), true)
}
/** Rock-faced courses in front of the plinth: blocks with a broken, bulging face. */
function rocks(m: M, a: P2, b: P2, rows: [number, number][], out: number, skip: [number, number][] = []) {
  const P = seg(a, b), L = dist(a, b)
  if (!fine) rows = [[-1.35, 0], [-2.9, -1.42]]
  rows.forEach(([z0, z1], r) => {
    const n = Math.max(1, Math.round(L / (fine ? 1.9 : 6))), e = out * (r ? 1 : 0.85)
    const o = out > 0.25 ? e * 0.7 : 0, cuts: number[] = [-o]; for (let i = 1; i < n; i++) cuts.push((L * (i + (r % 2 ? 0.25 : -0.15))) / n); cuts.push(L + o)
    for (let i = 0; i < n; i++) {
      const u0 = cuts[i] + 0.03, u1 = cuts[i + 1] - 0.03; if (skip.some(([s, t]) => u1 > s && u0 < t)) { for (const [s, t] of skip) { if (u0 < s - 0.2) rock(m.K, P, u0, Math.min(u1, s), z0, z1, e, i); if (u1 > t + 0.2) rock(m.K, P, Math.max(u0, t), u1, z0, z1, e, i) } continue }
      rock(m.K, P, u0, u1, z0, z1, e, i + r * 3)
    }
  })
}
function rock(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, e: number, k: number) {
  const g = Math.min(0.16, (u1 - u0) * 0.2), c = [on(P, u0, z0, 0), on(P, u1, z0, 0), on(P, u1, z1, 0), on(P, u0, z1, 0)], h = z1 - z0
  const w = (i: number) => e * (0.86 + 0.14 * Math.sin(k * 2.7 + i * 1.9)), f = [on(P, u0 + g, z0 + 0.1, w(0)), on(P, u1 - g, z0 + 0.1, w(1)), on(P, u1 - g, z1 - 0.1, w(2)), on(P, u0 + g, z1 - 0.1, w(3))]
  if (!fine) { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(c[i], c[j], f[j], f[i]) } p.quad(f[0], f[1], f[2], f[3]); return }
  const j3 = (a: number) => 0.5 + 0.2 * Math.sin(k * 3.1 + a), g3 = [on(P, u0 + (u1 - u0) * (0.3 + 0.12 * Math.sin(k)), z0 + h * j3(0), e * 1.16), on(P, u1 - (u1 - u0) * (0.3 + 0.1 * Math.cos(k * 2)), z0 + h * j3(2), e * 1.1)]
  const N = (i: number): V3 => un([P.n[0] * 1.3 + P.u[0] * (i === 1 || i === 2 ? 0.5 : -0.5), P.n[1] * 1.3 + P.u[1] * (i === 1 || i === 2 ? 0.5 : -0.5), i > 1 ? 0.5 : -0.5]), M = P.n as V3, t = (a: V3, b: V3, c2: V3, n: V3[]) => p.tri(a, b, c2, undefined, undefined, undefined, n as [V3, V3, V3])
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(c[i], c[j], f[j], f[i]) }
  t(f[0], f[1], g3[1], [N(0), N(1), M]); t(f[0], g3[1], g3[0], [N(0), M, M]); t(f[1], f[2], g3[1], [N(1), N(2), M]); t(f[2], f[3], g3[0], [N(2), N(3), M]); t(f[2], g3[0], g3[1], [N(2), M, M]); t(f[3], f[0], g3[0], [N(3), N(0), M])
}
/** A fluted column on its base with the animals of its capital; `dir` is where it looks. */
function column(m: M, x: number, y: number, dir: number, half = false) {
  const S = m.S, r = 0.53
  if (half) { // a fluted pilaster on the side wall
    const a = (dir * Math.PI) / 180, P: Plane = { o: [x, y, 0], n: [Math.cos(a), Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0] }
    block(m.W, P, -0.45, 0.45, 0, 7.3, -0.1, 0.22); if (fine) { block(m.W, P, -0.55, 0.55, 0, 0.35, 0, 0.34); for (let i = -2; i <= 2; i++) block(S, P, i * 0.17 - 0.05, i * 0.17 + 0.05, 0.6, 6.9, 0.22, 0.29) }
  } else if (!fine) lathe(m.W, [x, y], [[0.66, 0], [0.5, 7.3]], 6, true)
  else {
    lathe(m.W, [x, y], [[0.8, 0], [0.8, 0.14], [0.62, 0.28], [0.68, 0.42], [0.56, 0.52]], 10, true)
    const n = 10, ring = (z: number, R: number): V3[] => Array.from({ length: n * 2 }, (_, i) => { const t = (i * Math.PI) / n; return [x + (i % 2 ? R : R * 0.9) * Math.cos(t), y + (i % 2 ? R : R * 0.9) * Math.sin(t), z] })
    m.W.loft([ring(0.5, 0.56), ring(7.3, 0.48)])
    for (const [z, q] of [[6.0, 0.5], [3.0, 0.53], [0.75, 0.555]]) for (let i = 0; i < n; i++) { const t = ((i + 0.5) * 2 * Math.PI) / n, d = fr(x + (q - 0.05) * Math.cos(t), y + (q - 0.05) * Math.sin(t), z, (t * 180) / Math.PI); if (Math.cos(t - (dir * Math.PI) / 180) > -0.35) chip(m.W, d, [[0, 0], [0.085, 0.3], [0, 0.9], [-0.085, 0.3]], 0.05, 0.04) }
  }
  const f = fr(x, y, 7.2, dir)
  lathe(m.W, [x, y], fine ? [[0.6, 7.25], [0.5, 7.42], [0.78, 8.12], [0.78, 8.3], [0, 8.31]] : [[0.48, 7.25], [0.85, 8.25], [0, 8.3]], fine ? 10 : 5, true)
  if (fine) { stag(S, { ...f, at: pt(f, 0, 0.62, 0.55) }); for (const s of [1, -1]) { egg(S, f, [s * 0.6, 0.42, 0.7], [0.22, 0.32, 0.32], 6, 3) } }
}
/** The leaf cornice along an entablature, with hanging drops. */
function leaves(m: M, P: Plane, u0: number, u1: number, z: number, d: number) {
  course(m.W, P, u0, u1, z, z + 0.34, d + 0.32)
  if (!fine) return
  const n = Math.max(1, Math.round((u1 - u0) / 0.52)); for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / n, f = onPlane(P, u, z, d); chip(m.W, f, [[0, -0.3 - (i % 2) * 0.28], [0.17, -0.02], [0, 0.1], [-0.17, -0.02]], 0.16) }
}

const A0: P2 = [-13.55, 0], B0: P2 = [-2.7, 0], B1: P2 = [-2.7, 3.85], C1: P2 = [1.72, 3.85], C2: P2 = [1.72, 6.6], C3: P2 = [3.25, 8.1], K0: P2 = [9.47, 8.1], K1: P2 = [9.47, 14.6]
const E0: P2 = [13.55, 8.1], E1: P2 = [13.55, 14.6], G0: P2 = [13.5, 19.25], H0: P2 = [13.5, 32.2], J0: P2 = [7.45, 32.2], J1: P2 = [7.45, 31], I1: P2 = [1.75, 31], I0: P2 = [1.75, 32.2], W0: P2 = [-4.5, 32.2], Q0: P2 = [-4.5, 19.4]
const D0: P2 = [-13.25, 16.25], R1: P2 = [-13.25, 7.5], R0: P2 = [-13.55, 7.5]
const BOW: P2[] = [Q0, [-6.2, 19.35], [-7.8, 18.85], [-8.9, 17.9], [-9.5, 16.25]]
const ROWS: [number, number][] = [[0.05, 3.1], [5.1, 8.1], [10.35, 12.7]], DOWN: [number, number][] = [[-4.35, -2.35]]
const rows = (u: number, w: number, r = [...DOWN, ...ROWS]): Win[] => r.map(([a, b]) => ({ u, w, a, b }))

function front(m: M) {
  const { W, S, K } = m, P = seg(A0, B0) // u = x + 13.55
  // two giant piers and the recess between them, 0.85 m deep
  const q0: P2 = [-11.55, 0], q1: P2 = [-4.8, 0], r0: P2 = [-11.55, 0.85], r1: P2 = [-4.8, 0.85]
  face(m, A0, q0, FOOT, Z1, []); face(m, q1, B0, FOOT, Z1, [])
  W.quad([...q0, 0], [...r0, 0], [...r0, Z1], [...q0, Z1]); W.quad([...r1, 0], [...q1, 0], [...q1, Z1], [...r1, Z1])
  W.quad([...r0, Z1], [...r1, Z1], [...q1, Z1], [...q0, Z1]); for (const x of [-9.7, -6.64]) block(K, P, x + 13.55 - 0.85, x + 13.55 + 0.85, FOOT, -0.01, 0, 0.7); if (fine) for (const x of [-9.7, -6.64]) { const Q = seg([x - 0.85, -0.7], [x + 0.85, -0.7]); ROWS3.forEach(([a, b], i) => rock(K, Q, 0.03, 1.67, a, b - 0.02, 0.2 + i * 0.03, i + Math.round(x))) } K.quad([...q0, FOOT], [...q1, FOOT], [...q1, 0], [...q0, 0]); K.quad([...q0, 0], [...q1, 0], [...r1, 0], [...r0, 0])
  const c = 3.38, Pr = face(m, r0, r1, 0, Z1, [{ u: 0.7, w: 0.85, a: 0.05, b: 3.1 }, { u: c, w: 1.15, a: 0.05, b: 3.05 }, { u: 6.05, w: 0.85, a: 0.05, b: 3.1 }, { u: 0.7, w: 0.85, a: 5.05, b: 8.1 }, { u: c, w: 1.6, a: 4.75, b: 8.1 }, { u: 6.05, w: 0.85, a: 5.05, b: 8.1 }, { u: 0.7, w: 0.85, a: 10.3, b: 13.05 }, { u: c, w: 1.7, a: 10.3, b: 13.05 }, { u: 6.05, w: 0.85, a: 10.3, b: 13.05 }])
  // the entablature over the second floor, broken forward over the columns
  block(W, Pr, 0, 6.75, 8.35, 9.75, 0, 0.3); if (fine) course(W, Pr, 0, 6.75, 8.3, 8.5, 0.4)
  leaves(m, Pr, 0, 6.75, 9.55, 0.3)
  for (const u of [1.85, 4.91]) {
    const x = -11.55 + u; column(m, x, 0.15, -90)
    block(W, Pr, u - 0.62, u + 0.62, 8.3, 9.7, 0, 1.15); leaves(m, Pr, u - 0.62, u + 0.62, 9.6, 1.0); block(W, Pr, u - 0.85, u + 0.85, 9.93, 10.22, 0, 1.5)
    rhino(S, fr(x, -0.3, 8.95, -90)); artichoke(S, x, 0.1, 10.2); block(m.G, Pr, u - 0.42, u + 0.42, 10.2, Z1, 0, 0.3, false)
    const b = onPlane(Pr, u, 12.3, 0.3); egg(S, b, [0, 0.1, 0.65], [0.42, 0.4, 0.38], fine ? 7 : 4, fine ? 4 : 2); if (fine) T(S, b, [[0, 0.35, 0.5], [0.1, 0.25, 0], [-0.05, 0.15, -0.55]], [0.2, 0.22, 0.05], 5)
  }
  // portal round the middle window, mouldings at the sides
  block(W, Pr, c - 1.05, c + 1.05, 3.35, 4.1, 0, 0.35); course(W, Pr, c - 1.2, c + 1.2, 4.05, 4.45, 0.6); block(W, Pr, c - 0.95, c + 0.95, 4.45, 4.72, 0, 0.35)
  if (fine) { for (const s of [-1, 1]) { block(W, Pr, c + s * 0.85 - 0.2, c + s * 0.85 + 0.2, 0, 3.4, 0, 0.3); chip(S, onPlane(Pr, c + s * 0.85, 2.9, 0.3), [[-0.16, 0], [0, -0.5], [0.16, 0], [0, 0.5]], 0.13) }
    for (const u of [0.7, 6.05]) { course(W, Pr, u - 0.55, u + 0.55, 3.95, 4.25, 0.16); for (let k = -2; k <= 2; k++) block(W, Pr, u + k * 0.2 - 0.06, u + k * 0.2 + 0.06, 3.5, 3.8, 0, 0.1) }
    for (let k = -3; k <= 3; k++) block(W, Pr, c + k * 0.22 - 0.06, c + k * 0.22 + 0.06, 3.5, 3.85, 0.35, 0.43) }
  for (const u of [0.7, 6.05]) if (fine) block(m.G, Pr, u - 0.45, u + 0.45, 4.5, 4.95, 0, 0.08)
  // the ashlar's joints on the piers
  if (fine) for (const [u0, u1] of [[0, 2], [8.75, 10.85]]) for (let z = 1.9; z < 13; z += 1.9) groove(m, P, u0, u1, z)
  rocks(m, A0, [-2.7, 0], ROWS3.slice(0, 2), 0.45)
  // the return to the narrow middle wall, with olive tiles
  const Pb = face(m, B0, B1, FOOT, Z1, [[0.15, 3.0], [5.0, 8.1], [9.9, 13.1]].map(([a, b]) => ({ u: 2.1, w: 1.55, a, b, green: true }))); rocks(m, [-2.7, 0.3], B1, ROWS3, 0.4)
  if (fine) { course(W, Pb, 1.2, 3.0, 4.3, 4.65, 0.14); leaves(m, Pb, 1.2, 3.0, 9.1, 0); egg(S, onPlane(Pb, 1.75, 0.95, 0), [0, 0, 0], [0.42, 0.16, 0.42], 10, 3) }
  const Pc = face(m, B1, C1, FOOT, Z1, [{ u: 1.55, w: 2.05, a: 0.05, b: 3.2 }, { u: 1.55, w: 2.05, a: 5.1, b: 8.15 }, { u: 1.55, w: 2.05, a: 10.2, b: 13.0 }]); rocks(m, B1, [0.2, 3.85], ROWS3, 0.4)
  leaves(m, Pc, 0.3, 2.9, 9.1, 0); if (fine) { course(W, Pc, 0.3, 2.9, 4.1, 4.4, 0.16); for (let k = -4; k <= 4; k++) block(W, Pc, 1.55 + k * 0.22 - 0.06, 1.55 + k * 0.22 + 0.06, 3.55, 3.85, 0, 0.1) }
  face(m, C1, C2, 9, Z1, []); face(m, C2, C3, 9, Z1, [{ u: 1.07, w: 1.2, a: 10.1, b: 12.6 }])
  face(m, C3, K0, 9, Z1, [{ u: 2.0, w: 1.9, a: 10.1, b: 13.1, green: true }, { u: 4.3, w: 1.6, a: 10.1, b: 13.1, green: true }]); const Pk = face(m, K0, K1, 9, Z1, [])
  if (fine) for (let z = 11.3; z < 13; z += 1.5) groove(m, Pk, 0, 6.5, z)
}
const ROWS3: [number, number][] = [[-0.85, 0], [-1.72, -0.92], [-2.6, -1.79]]
const ROCKROWS: [number, number][] = [[-0.85, 0], [-1.72, -0.92], [-2.6, -1.79], [-3.5, -2.66]]
/** A joint between courses of ashlar: a thin raised line of shadow. */
function groove(m: M, P: Plane, u0: number, u1: number, z: number) { const g = m.W; g.quad(on(P, u0, z - 0.045, 0.0), on(P, u1, z - 0.045, 0.0), on(P, u1, z, 0.035), on(P, u0, z, 0.035)); g.quad(on(P, u0, z, 0.035), on(P, u1, z, 0.035), on(P, u1, z + 0.045, 0.0), on(P, u0, z + 0.045, 0.0)) }

/** The vestibule: half an octagon with five giant columns, the front door and the stair to the street. */
function vestibule(m: M) {
  const { W, S, K } = m, v: P2[] = [[1.25, 3.85], [3.1, 2.25], [5.8, 2.25], [7.6, 4.0], [7.6, 8.1]]
  const zt = 9.55
  const Pa = face(m, v[0], v[1], FOOT, zt, [{ u: 1.2, w: 1.0, a: 0.05, b: 3.1 }, { u: 1.2, w: 1.0, a: 5.25, b: 8.15 }]), Pd = face(m, v[1], v[2], FOOT, zt, [{ u: 1.35, w: 1.45, a: -0.9, b: 3.1, door: true }, { u: 1.35, w: 1.45, a: 5.25, b: 8.15 }])
  const Pe = face(m, v[2], v[3], FOOT, zt, [{ u: 1.25, w: 1.15, a: 0.05, b: 3.1 }, { u: 1.25, w: 1.15, a: 5.25, b: 8.15 }]), Ps = face(m, v[3], v[4], FOOT, zt, [{ u: 1.75, w: 1.5, a: 0.05, b: 3.1, green: true }, { u: 1.75, w: 1.5, a: 5.25, b: 8.15, green: true }])
  const col: [number, number, number][] = [[0.55, 3.45, -125], [2.85, 1.55, -105], [6.02, 1.55, -75], [8.25, 3.6, -45], [8.25, 6.95, 0]]
  for (const [P, c] of [[Pa, 1.2], [Pd, 1.35], [Pe, 1.25], [Ps, 1.75]] as [Plane, number][]) { // portals between the columns
    if (fine) { block(W, P, c - 1.0, c + 1.0, 3.3, 4.05, 0, 0.35); block(W, P, c - 0.9, c + 0.9, 4.45, 4.8, 0, 0.45) } course(W, P, c - 1.1, c + 1.1, fine ? 4.0 : 3.5, 4.45, 0.7)
    if (fine) { for (let k = -3; k <= 3; k++) block(W, P, c + k * 0.22 - 0.06, c + k * 0.22 + 0.06, 3.5, 3.85, 0.35, 0.43); for (const s of [1, -1]) { egg(S, onPlane(P, c + s * 0.72, 5.0, 0.35), [0, 0, 0], [0.28, 0.28, 0.28], 7, 4); block(W, P, c + s * 0.86 - 0.13, c + s * 0.86 + 0.13, P === Pd ? -0.9 : 0, 3.35, 0, 0.3); chip(S, onPlane(P, c + s * 0.86, 2.85, 0.3), [[-0.12, 0], [0, -0.48], [0.12, 0], [0, 0.48]], 0.12) } }
  }
  // entablature: a band over the walls, broken forward over each column
  for (const [P, L] of [[Pa, dist(v[0], v[1])], [Pd, 2.7], [Pe, dist(v[2], v[3])], [Ps, 4.1]] as [Plane, number][]) { block(W, P, -0.1, L + 0.1, 8.35, 10.06, -0.1, 0.4); leaves(m, P, 0, L, 9.5, 0.4); if (fine) { course(W, P, 0, L, 8.3, 8.5, 0.5); rail(m.I, P, 0.5, L - 0.5, 10.06, 0.2, 0.75) } }
  const top: P2[] = [[0.9, 3.85], [3.0, 1.95], [5.9, 1.95], [7.95, 3.9], [7.95, 8.1], [1.2, 8.1]]; m.R.cap(top.map((c) => [...c, 9.995] as V3), true)
  col.forEach(([x, y, d], i) => {
    column(m, x, y, d)
    const a = (d * Math.PI) / 180, n: P2 = [Math.cos(a), Math.sin(a)], t: P2 = [-n[1], n[0]], R = (h: number, z: number, b: number): V3[] => [[-h, h], [-h, -b], [h, -b], [h, h]].map(([p, q]) => [x + t[0] * p + n[0] * q, y + t[1] * p + n[1] * q, z] as V3).reverse()
    const ring = (h: number, z0: number, z1: number, p: Part, b = 1.1) => { const lo = R(h, z0, b), hi = R(h, z1, b); p.loft([lo, hi]); p.cap(lo, false); p.cap(hi, true) }
    if (fine) { ring(0.64, 8.28, 9.6, W); ring(0.92, 9.6, 9.93, W, 1.0); ring(0.8, 9.93, 10.3, W, 0.85) } else ring(0.75, 8.28, 10.3, W)
    rhino(S, fr(x + n[0] * 0.45, y + n[1] * 0.45, 9.0, d)); artichoke(S, x, y, 10.28)
    // its rock-faced pedestal
    const lo = R(1.0, FOOT, 1.0), hi = R(1.0, -0.02, 1.0); K.loft([lo, hi]); K.cap(hi, true)
    if (fine) for (const e of [0, 2, 3]) { const p = hi[e], q = hi[(e + 1) % 4], Q = seg([p[0], p[1]], [q[0], q[1]]); rock(K, Q, 0.02, 1.98, -0.85, -0.03, 0.22, e + i); if (i > 2 || i === 0) { rock(K, Q, 0.02, 1.98, -1.75, -0.92, 0.3, e + i + 2); rock(K, Q, 0.02, 1.98, -2.65, -1.82, 0.3, e + i + 4) } }
  })
  // the stair: a fan of steps from the door's sill to the street
  const n = fine ? 10 : 4, c: P2 = [4.45, 2.4], z0 = -0.92, z1 = -2.63
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), R = 2.0 + t * 3.1, wd = 1.1 + t * 2.3, z = z0 + ((z1 + 0.17 - z0) * i) / (n - 1), zb = i === n - 1 ? FOOT : z0 + ((z1 + 0.17 - z0) * (i + 1)) / (n - 1) - 0.01
    const arc = Array.from({ length: fine ? 9 : 4 }, (_, k) => { const x = -wd + (2 * wd * k) / (fine ? 8 : 3); return [c[0] + x, c[1] - Math.sqrt(R * R - x * x) + 0.35] as P2 }), ring = [...arc, [c[0] + wd, c[1]] as P2, [c[0] - wd, c[1]] as P2]
    W.loft([ring.map((q) => [...q, zb] as V3), ring.map((q) => [...q, z] as V3)]); W.cap(ring.map((q) => [...q, z] as V3), true)
  }
  for (const s of [-1, 1]) { // the cheeks, sloping out, with the fish and frogs on them
    const a: V3 = [c[0] + s * 1.15, 1.2, -0.75], b: V3 = [c[0] + s * 2.55, -0.55, -1.95], w = 0.5, d = un([b[0] - a[0], b[1] - a[1], 0]), o: P2 = [d[1] * w, -d[0] * w]
    const sec = (p: V3, z: number): V3[] => [[p[0] + o[0], p[1] + o[1], z], [p[0] - o[0], p[1] - o[1], z]], [p, q] = [sec(a, a[2]), sec(b, b[2])], [P, Q] = [sec(a, FOOT), sec(b, FOOT)]
    K.quad(p[1], p[0], q[0], q[1]); K.quad(P[0], Q[0], q[0], p[0]); K.quad(Q[1], P[1], p[1], q[1]); K.quad(Q[0], Q[1], q[1], q[0])
    const f = fr(c[0] + s * 1.9, 0.3, -1.3, -90 + s * 38); egg(K, f, [0, -0.3, 0.1], [0.55, 1.0, 0.5]); egg(K, f, [0, 0.95, -0.35], [0.48, 0.5, 0.35])
  }
}
/** An iron rail on thin posts along a wall, `d` in front of it. */
function rail(p: Part, P: Plane, u0: number, u1: number, z: number, d: number, h: number) {
  if (u1 - u0 < 0.3) return
  bar(p, P, u0, u1, z + h - 0.07, z + h, d); bar(p, P, u0, u1, z + 0.1, z + 0.15, d); const n = Math.max(1, Math.round((u1 - u0) / 0.85)); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; const q = [on(P, u - 0.03, z, d), on(P, u + 0.03, z, d), on(P, u + 0.03, z + h - 0.06, d), on(P, u - 0.03, z + h - 0.06, d)] as [V3, V3, V3, V3]; p.quad(...q); p.quad(q[1], q[0], q[3], q[2]) }
}
const bar = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number) => { block(p, P, u0, u1, z0, z1, d - 0.03, d + 0.03); p.quad(on(P, u1, z0, d - 0.03), on(P, u0, z0, d - 0.03), on(P, u0, z1, d - 0.03), on(P, u1, z1, d - 0.03)) }

/** The stair hall on the right, lower, with its great window, dome, eagle and the passage to the yard. */
function stairhall(m: M) {
  const { W, S, K } = m, top = 9.9, a: P2 = [7.6, 8.1]
  // front: the wall around the passage
  const pu: [number, number] = [2.45, 4.75]
  const P = face(m, a, E0, 0.05, top - 0.3, [{ u: 3.5, w: 1.4, a: 0.4, b: 3.4, green: true }, { u: 3.5, w: 1.4, a: 4.5, b: 8.0, green: true }])
  K.quad(on(P, 0, FOOT), on(P, pu[0], FOOT), on(P, pu[0], 0.05), on(P, 0, 0.05)); K.quad(on(P, pu[1], FOOT), on(P, 5.95, FOOT), on(P, 5.95, 0.05), on(P, pu[1], 0.05))
  const d = -2.2, dark = m.R; dark.quad(on(P, pu[0], FOOT, d), on(P, pu[1], FOOT, d), on(P, pu[1], 0.05, d), on(P, pu[0], 0.05, d))
  K.quad(on(P, pu[0], FOOT, 0), on(P, pu[0], FOOT, d), on(P, pu[0], 0.05, d), on(P, pu[0], 0.05, 0)); K.quad(on(P, pu[1], FOOT, d), on(P, pu[1], FOOT, 0), on(P, pu[1], 0.05, 0), on(P, pu[1], 0.05, d)); W.quad(on(P, pu[0], 0.05, d), on(P, pu[1], 0.05, d), on(P, pu[1], 0.05, 0), on(P, pu[0], 0.05, 0))
  rocks(m, [a[0] + 0.9, 8.1], E0, ROCKROWS.slice(0, 3), 0.4, [[pu[0] - 0.9, pu[1] - 0.9]])
  for (const u of [pu[0] - 0.3, pu[1] + 0.3]) elephant(S, onPlane(P, u, -0.5, 0.38), 1.35)
  cartouche(S, P, 3.5, 8.0, 2.6)
  if (fine) { // the trophy with the house's number
    const f = onPlane(P, 3.6, 0.95, 0.1); egg(S, f, [0, 0.1, 0], [0.5, 0.2, 0.5], 12, 3); plate(S, P, [[2.35, 0.1], [4.85, 0.1], [4.6, 0.55], [4.1, 0.95], [3.1, 0.95], [2.6, 0.55]], 0, 0.16)
    for (const s of [-1, 1]) { egg(S, f, [s * 1.1, 0.1, -0.55], [0.3, 0.2, 0.3], 8, 3); for (const t of [0.35, 0.75, 1.15]) T(S, f, [[s * 0.3 * t, 0.06, 0.4], [s * 1.25 * t, 0.1, 1.5 - t * 0.55]], [0.08, 0.05], 4) }
    T(S, f, [[0, 0.06, 0.4], [0, 0.1, 1.35], [0, 0.1, 1.65]], [0.1, 0.13, 0.01], 5)
    for (const u of [-0.15, 0.17]) block(S, P, 3.6 + u - 0.07, 3.6 + u + 0.07, 0.75, 1.2, 0.2, 0.36)
    course(W, P, 2.75, 4.25, 3.95, 4.25, 0.16); for (let z = 1.9; z < 8; z += 1.9) { groove(m, P, 1.1, 2.75, z); groove(m, P, 4.25, 5.95, z) }
  } else plate(S, P, [[2.4, 0.1], [4.8, 0.1], [4.2, 1.3], [3.6, 2.5], [3.0, 1.3]], 0, 0.3)
  // right side with the window over the whole height
  const Pn = face(m, E0, E1, FOOT, top - 0.3, [{ u: 2.6, w: 2.95, a: 1.0, b: 8.1, plain: true }]); rocks(m, E0, E1, ROCKROWS.slice(0, 3), 0.4)
  if (fine) { const x0 = 1.125, x1 = 4.075, D = -0.28; for (const z of [1.0, 3.2, 5.6, 8.0]) block(m.F, Pn, x0, x1, z, z + 0.14, D, D + 0.1); for (const u of [x0, x0 + 0.62, x1 - 0.74, x1 - 0.12]) block(m.F, Pn, u, u + 0.12, 1.1, 8.05, D, D + 0.09, false)
    for (const [z, h] of [[1.1, 2.1], [3.3, 2.3], [5.7, 2.3]]) for (const u of [x0 + 0.37, x1 - 0.37]) for (const s of [1, -1]) { const q = [on(Pn, u - s * 0.24, z + 0.05, D + 0.05), on(Pn, u - s * 0.24 + 0.07, z + 0.05, D + 0.05), on(Pn, u + s * 0.24 + 0.07, z + h, D + 0.05), on(Pn, u + s * 0.24, z + h, D + 0.05)] as [V3, V3, V3, V3]; m.F.quad(...q) }
    groove(m, Pn, 4.2, 6.5, 1.9); groove(m, Pn, 4.2, 6.5, 3.8); groove(m, Pn, 4.2, 6.5, 5.7); course(W, Pn, 0, 6.5, 8.25, 8.5, 0.14); course(W, P, 0, 5.95, 8.25, 8.5, 0.14) }
  for (const [Q, l] of [[P, 5.95], [Pn, 6.5]] as [Plane, number][]) { leaves(m, Q, 0, l, 9.25, 0); course(W, Q, 0, l, 9.55, 9.97, 0.42) }
  const t: V3[] = [[7.6, 7.7, top + 0.05], [13.95, 7.7, top + 0.05], [13.95, 14.6, top + 0.05], [7.6, 14.6, top + 0.05]]; W.cap(t, true); face(m, E1, [9.3, 14.6], FOOT, top + 0.05, []); W.cap(t, false)
  lathe(m.R, [10.55, 11.35], (fine ? [0, 15, 30, 45, 60, 75, 90] : [0, 45, 90]).map((g) => [2.75 * Math.cos((g * Math.PI) / 180), top + 0.35 + 3.3 * Math.sin((g * Math.PI) / 180)] as P2), fine ? 16 : 9, false); if (fine) lathe(m.R, [10.55, 11.35], [[2.9, top], [2.9, top + 0.3], [2.7, top + 0.4]], 16, false)
  // the eagle over the lynx on the corner
  const f = fr(12.3, 8.0, top + 0.05, -62); T(S, f, [[2.3, 0.1, 0.25], [1.1, 0.15, 0.4], [-0.3, 0.2, 0.45], [-1.2, 0.25, 0.3]], [0.16, 0.38, 0.42, 0.3], fine ? 7 : 4); egg(S, f, [-1.5, 0.5, 0.15], [0.33, 0.4, 0.33])
  T(S, f, [[0, 0.05, 0.6], [-0.05, 0.2, 1.3], [-0.1, 0.5, 1.75]], [0.4, 0.34, 0.14], fine ? 7 : 4); egg(S, f, [-0.1, 0.55, 1.8], [0.2, 0.28, 0.21]); T(S, f, [[-0.1, 0.7, 1.82], [-0.12, 0.98, 1.76], [-0.13, 1.02, 1.58]], [0.13, 0.08, 0.01], fine ? 4 : 3)
  for (const s of [1, -1]) { // wings raised, tips spread
    leaf(S, f, [[s * 0.12, 0.15, 0.95], [s * 0.15, 0.15, 1.6], [s * 0.95, 0.0, 2.5], [s * 1.35, -0.1, 2.55], [s * 1.25, -0.05, 1.75]], 0.16); leaf(S, f, [[s * 1.25, -0.05, 1.75], [s * 1.35, -0.1, 2.55], [s * 2.1, -0.3, 2.65], [s * 2.75, -0.45, 2.3], [s * 2.2, -0.3, 2.05], [s * 2.3, -0.3, 1.8]], 0.14)
  }
  if (fine) { T(S, f, [[2.3, 0.1, 0.25], [2.8, 0.1, 0.45], [2.75, 0.1, 1.1]], [0.15, 0.1, 0.03], 5); for (const u of [1.0, -0.9]) T(S, f, [[u, 0.4, 0.3], [u - 0.15, 0.75, 0.02]], [0.18, 0.1], 5) }
  artichoke(S, 13.3, 13.9, top + 0.05, 1.7)
}

/** The side towards the garden (south-west). */
function west(m: M) {
  const { W, S, K } = m, s1: P2 = [-13.55, 5.55], s0: P2 = [-13.55, 1.7]
  face(m, R0, s1, FOOT, Z1, []); face(m, s0, A0, FOOT, Z1, []); face(m, R1, R0, FOOT, Z1, []); rocks(m, [-13.55, 7.5], A0, ROWS3.slice(0, 2), 0.45)
  const r1: P2 = [-13.15, 5.55], r0: P2 = [-13.15, 1.7]; W.quad([...s1, FOOT], [...r1, FOOT], [...r1, Z1], [...s1, Z1]); W.quad([...r0, FOOT], [...s0, FOOT], [...s0, Z1], [...r0, Z1]); W.quad([...r1, Z1], [...r0, Z1], [...s0, Z1], [...s1, Z1])
  const P = face(m, r1, r0, FOOT, Z1, [{ u: 1.92, w: 0.95, a: 0.05, b: 2.7 }, { u: 1.92, w: 1.15, a: 4.5, b: 8.1, green: true }, { u: 1.92, w: 1.15, a: 9.95, b: Z1 - 0.1, green: true }])
  block(W, P, 0, 3.85, 8.35, 9.75, 0, 0.3); leaves(m, P, 0, 3.85, 9.55, 0.3); course(W, P, 1.25, 2.6, 3.75, 4.15, 0.2)
  for (const u of [0.62, 3.23]) { const q = on(P, u, 0, 0.2); column(m, q[0], q[1], 180, true); block(W, P, u - 0.55, u + 0.55, 8.3, 9.9, 0, 0.75); course(W, P, u - 0.7, u + 0.7, 9.85, 10.15, 0.95); rhino(S, fr(q[0] - 0.4, q[1], 8.95, 180)); artichoke(S, q[0] - 0.1, q[1], 10.15, 1.7) }
  // the rock terrace under the recess
  const t: P2[] = [[-13.5, 0.9], [-13.5, 6.6], [-15.2, 6.6], [-15.2, 0.9]], r = (z: number) => t.map((c) => [...c, z] as V3); K.loft([r(FOOT), r(0.01)]); K.cap(r(0.01), true); rocks(m, [-15.2, 6.6], [-15.2, 0.9], ROWS3.slice(0, 2), 0.25); rocks(m, [-13.9, 6.6], [-15.2, 6.6], ROWS3.slice(0, 2), 0.25); rocks(m, [-15.2, 0.9], [-13.9, 0.9], ROWS3.slice(0, 2), 0.25)
  elephant(S, fr(-15.3, 3.75, -0.5, 180), 1.2)
  // windows in threes, then the olive strip between quoins; u = 16.25 - y
  const u = (y: number) => 16.25 - y, mid = face(m, D0, R1, FOOT, Z1, [...[11.35, 9.65, 7.95].flatMap((y) => rows(u(y), 0.82, ROWS)), { u: u(13.8), w: 2.0, a: -0.5, b: 13.2, green: true }])
  if (fine) { for (let k = 1; k < 14; k += 2) for (const s of [-1, 1]) block(W, mid, u(13.8) + s * 1.0 - 0.3, u(13.8) + s * 1.0 + 0.3, -0.5 + k * 0.98, 0.48 + k * 0.98, -0.12, 0.07); for (let k = 0; k < 14; k += 2) for (const s of [-1, 1]) block(W, mid, u(13.8) + s * 1.55 - 0.5, u(13.8) + s * 1.55 + 0.5, -0.5 + k * 0.98, 0.48 + k * 0.98, 0, 0.07) }
  face(m, [BOW[4][0], 16.25], D0, FOOT, Z1, rows(1.7, 0.85))
  // the round dining room with its balconies
  for (let i = 0; i < 4; i++) face(m, BOW[i], BOW[i + 1], FOOT, Z1, rows(dist(BOW[i], BOW[i + 1]) / 2, 0.8))
  const edge: P2[] = [[-4.5, 22.2], [-5.1, 21.75], [-7.2, 21.15], [-8.9, 20.2], [-10.5, 18.7], [-11.3, 17.2], [-11.9, 16.3]]
  for (const z of [10.1, 4.9, -0.3]) {
    const ring = [...edge, [-9.5, 16.25] as P2, [-8.9, 17.85] as P2, [-7.8, 18.8] as P2, [-6.2, 19.3] as P2, [-4.5, 19.35] as P2], fan = (h: number, up: boolean, pull = 1) => { const q = ring.map((c, i) => (i < 7 ? [-6.5 + (c[0] + 6.5) * pull, 17 + (c[1] - 17) * pull, h] : [...c, h + (pull < 1 ? -0.25 : 0)]) as V3); for (const [a, b, c, d] of [[0, 1, 10, 11], [1, 2, 9, 10], [2, 3, 9, 9], [3, 4, 8, 9], [4, 5, 7, 8], [5, 6, 7, 7]]) { const t = [q[a], q[b], q[c], q[d]]; if (up) { m.K.tri(t[0], t[1], t[2]); if (c !== d) m.K.tri(t[0], t[2], t[3]) } else { m.K.tri(t[0], t[2], t[1]); if (c !== d) m.K.tri(t[0], t[3], t[2]) } } return q }
    const hi = fan(z, true), lo = fan(z - 0.3, false); for (let i = 0; i < 6; i++) m.K.quad(lo[i], lo[i + 1], hi[i + 1], hi[i])
    for (let i = 0; i < 6; i++) { const P = seg(edge[i], edge[i + 1]), L = dist(edge[i], edge[i + 1]); if (fine) rail(m.I, P, 0.02, L, z, -0.08, 1.0); else m.I.quad(on(P, 0, z + 0.9, -0.05), on(P, L, z + 0.9, -0.05), on(P, L, z + 1.05, -0.05), on(P, 0, z + 1.05, -0.05)) }
  }
  // the bedroom wall, two olive fields with cartouches; u = 32.2 - y
  const w = (y: number) => 32.2 - y, Pw = face(m, W0, Q0, FOOT, Z1, [...rows(w(29.1), 1.25), ...rows(w(24.75), 0.85), ...rows(w(20.75), 1.1)])
  for (const [y0, y1] of [[25.5, 28.2], [21.6, 24.1]]) { block(m.G, Pw, w(y1), w(y0), 4.1, 13.15, 0, 0.07); cartouche(S, Pw, w((y0 + y1) / 2), 5.7, 3.9) }
  if (fine) { pipe(m.F, Pw, w(29.95)); pipe(m.F, Pw, w(19.6)) }
}
/** A downpipe with its hopper. */
function pipe(p: Part, P: Plane, u: number) { block(p, P, u - 0.08, u + 0.08, FOOT, 14.0, 0, 0.24, false); block(p, P, u - 0.2, u + 0.2, 13.95, 14.45, 0, 0.36) }
/** A half-round shaft at a corner, a lotus hanging at its head and a flame-winged beast at its foot. */
function shaft(m: M, P: Plane, u: number) {
  const q = on(P, u, 0, 0.02), f = onPlane(P, u, 0, 0.3); lathe(m.W, [q[0], q[1]], [[0, -0.42], [0.4, -0.4], [0.4, 13.1], [0, 13.28]], fine ? 8 : 3, true)
  egg(m.S, f, [0, 0.12, 12.75], [0.52, 0.42, 0.2], fine ? 7 : 4, fine ? 3 : 2); if (fine) { T(m.S, f, [[0, 0.3, 12.6], [0.05, 0.25, 11.9], [0, 0.2, 11.5]], [0.14, 0.09, 0.1], 5); egg(m.S, f, [0, 0.2, 11.35], [0.16, 0.16, 0.26], 6, 3) }
  if (fine) egg(m.S, f, [0, 0.12, 0.6], [0.45, 0.4, 0.6]); T(m.S, f, [[0, 0.1, 0.8], [0.15, 0.2, 1.8], [-0.1, 0.1, 3.0]], [0.42, 0.28, 0.005], fine ? 6 : 3); if (fine) { egg(m.S, f, [0.05, 0.45, 0.35], [0.24, 0.24, 0.24], 6, 3); leaf(m.S, f, [[-0.3, 0.2, 1.1], [-0.42, 0.2, 2.1], [0.05, 0.2, 1.5]]) }
}

/** The rear towards the theatre and the kitchen wing on the east. */
function rear(m: M) {
  const { W, S } = m
  const spand = (P: Plane, u: number, w: number) => { for (const [a, b] of [[3.35, 4.75], [8.4, 10.05]]) block(m.G, P, u - w / 2, u + w / 2, a, b, 0, 0.07) }
  const Pi = face(m, I0, W0, FOOT, Z1, rows(3.1, 1.3)), Pj = face(m, H0, J0, FOOT, Z1, rows(3.05, 1.3, ROWS)); spand(Pi, 3.1, 1.35); spand(Pj, 3.05, 1.35)
  for (const P of [Pi, Pj]) for (const u of [0.45, dist(H0, J0) - 0.45]) shaft(m, P, u)
  // the yard's arch
  const arch: [number, number][] = [[1.75, -5.3], [4.35, -5.3], ...[0, 30, 60, 90, 120, 150, 180].map((g) => [3.05 + 1.3 * Math.cos((g * Math.PI) / 180), -3.25 + 1.3 * Math.sin((g * Math.PI) / 180)] as [number, number])]
  plate(m.R, Pj, arch, 0, 0.07); if (fine) { const o = arch.slice(2).map(([u, z]) => [3.05 + (u - 3.05) * 1.16, -3.25 + (z + 3.25) * 1.16] as [number, number]); for (let i = 0; i < 6; i++) plate(W, Pj, [arch[i + 2], o[i], o[i + 1], arch[i + 3]], 0, 0.2); block(W, Pj, 4.35, 4.56, -5.3, -3.25, 0, 0.2); block(W, Pj, 1.54, 1.75, -5.3, -3.25, 0, 0.2) }
  elephant(S, onPlane(Pj, 3.05, -0.55, 0.05), 0.95); elephant(S, onPlane(Pi, 3.1, -0.55, 0.05), 0.95)
  face(m, J0, J1, FOOT, Z1, []); face(m, I1, I0, FOOT, Z1, [])
  const Pm = face(m, J1, I1, FOOT, Z1, [...rows(1.2, 1.1), ...rows(3.05, 1.2), ...rows(4.9, 1.1)])
  for (const u of [2.1, 4.0]) { block(m.G, Pm, u - 0.3, u + 0.3, 9.9, 13.0, 0, 0.07); cartouche(S, Pm, u, 10.3, 2.2) } if (fine) { pipe(m.F, Pm, 0.25); pipe(m.F, Pm, 5.45) }
  // east side of the kitchen wing; u = y - 19.25
  const Pe = face(m, G0, H0, FOOT, Z1, [2.6, 5.3, 8.1].flatMap((u) => rows(u, 0.9))); for (const u of [3.95, 6.7]) cartouche(S, Pe, u, 10.3, 3.4); shaft(m, Pe, 0.45); shaft(m, Pe, 12.5); if (fine) { pipe(m.F, Pe, 1.7); pipe(m.F, Pe, 10.6) }
  // the light well: estimated where the photos do not reach
  const Pf = face(m, [9.0, 19.25], G0, FOOT, Z1, rows(2.15, 0.9, ROWS)); shaft(m, Pf, 4.0)
  face(m, K1, [9.47, 16.7], FOOT, Z1, rows(1.05, 0.9, ROWS)); face(m, [9.47, 16.7], [7.9, 18.5], FOOT, Z1, rows(1.2, 1.1, ROWS)); face(m, [7.9, 18.5], [9.0, 19.25], FOOT, Z1, [])
  lathe(m.A, [7.0, 18.7], fine ? [[1.9, 14], [1.9, 16.4], [2.02, 16.5], [2.02, 16.7]] : [[2, 13.6], [2, 16.7]], fine ? 14 : 8, true); lathe(m.R, [7.0, 18.7], [[fine ? 2.02 : 2, 16.7], [0, 17.1]], fine ? 14 : 8, true)
}

/** The roof edge: attics, piers and every group on them. */
function crown(m: M) {
  const { S, A } = m, top = 16.0
  attic(m, A0, B0, top, [[2.6, 8.5]]); attic(m, B0, B1, top, [[2.1, 3.15]]); attic(m, B1, C1, 15.85, [[0.5, 2.6]]); attic(m, C1, C2, 15.9, []); attic(m, C2, C3, 15.9, [[0.45, 1.7]]); attic(m, C3, K0, top, [[0.5, 2.3], [2.8, 4.4]]); attic(m, K0, K1, top, [[1.9, 4.6]])
  attic(m, R0, A0, top, [[2.0, 5.4]]); attic(m, D0, R1, [15.5, 15.2]); attic(m, [BOW[4][0], 16.25], D0, [15.0, 15.5]); for (let i = 0; i < 4; i++) attic(m, BOW[i], BOW[i + 1], 15.0)
  attic(m, W0, Q0, [15.3, 15.0]); attic(m, I0, W0, 15.45); attic(m, H0, J0, 15.45); attic(m, J1, I1, 14.85); attic(m, J0, J1, 15.3); attic(m, I1, I0, 15.3); attic(m, G0, H0, [15.3, 15.2]); attic(m, [9.0, 19.25], G0, [14.75, 15.3]); attic(m, K1, [9.47, 16.7], 15); attic(m, [9.47, 16.7], [7.9, 18.5], 15); attic(m, [7.9, 18.5], [9.0, 19.25], 15)
  // inner corners, closed from above
  for (const [x, y, z] of [[-2.95, 4.1, 15.8], [1.5, 6.8, 15.85], [3.1, 8.35, 15.85], [7.25, 30.75, 14.8], [2, 30.75, 14.8], [-4.25, 19.15, 14.95], [-9.3, 16, 14.95], [-13, 7.25, 15.2]] as V3[]) A.cap([[x - 0.3, y - 0.3, z], [x + 0.3, y - 0.3, z], [x + 0.3, y + 0.3, z], [x - 0.3, y + 0.3, z]], true)
  // little arches standing on the lower roof edges
  const arcs = (a: P2, b: P2, us: number[], z: number) => { const P = seg(a, b); for (const u of us) { const n = fine ? 6 : 2, q: [number, number][] = [[u - 0.36, z - 0.1], [u + 0.36, z - 0.1], ...Array.from({ length: n + 1 }, (_, i) => [u + 0.36 * Math.cos((i * Math.PI) / n), z + 0.22 + 0.36 * Math.sin((i * Math.PI) / n)] as [number, number])]; plate(A, P, q, -0.3, 0.07); A.cap([...q].reverse().map(([x, y]) => on(P, x, y, -0.3)), true); if (fine) plate(m.R, P, Array.from({ length: 8 }, (_, i) => [u + 0.15 * Math.cos((i * Math.PI) / 4), z + 0.22 + 0.15 * Math.sin((i * Math.PI) / 4)] as [number, number]), 0.07, 0.13) } }
  arcs(W0, Q0, [4.4, 5.25, 6.1, 6.95, 8.7, 9.55, 10.4, 11.25], 15.15); arcs(J1, I1, [1.9, 4.1], 14.85); arcs(G0, H0, [4.0, 4.85, 7.2, 8.05], 15.25)
  // piers and groups: front left, front right, the corner in the middle, right
  pier(m, -13.55, -11.5, 0, 1.9, 16.85); monster(S, fr(-12.55, 0.9, 16.75, -135), 3.95, true, 2.4)
  pier(m, -4.62, -2.7, 0, 1.8, 16.85); monster(S, fr(-3.7, 0.85, 16.75, -45), 3.6, false, 2.1)
  pier(m, 0.0, 1.72, 3.85, 5.6, 16.75); monster(S, fr(0.9, 4.65, 16.65, -50), 3.85)
  pier(m, 7.6, 9.47, 8.1, 10.0, 16.9); monster(S, fr(8.55, 9.0, 16.9, -45), 4.5, true, 1.4)
  pier(m, 7.9, 9.47, 13.1, 14.6, 16.6); monster(S, fr(8.75, 13.7, 16.5, 20), 4.1, true)
  pier(m, -13.55, -11.9, 5.9, 7.5, 16.5); monster(S, fr(-12.7, 6.6, 16.4, 170), 3.6, true)
  spike(S, fr(-2.95, 3.1, 16.0, 0), 5.0); spike(S, fr(2.55, 7.45, 15.95, -45), 5.0)
  // west and rear corners
  monster(S, fr(-12.6, 15.3, 15.45, 135), 3.3); monster(S, fr(12.65, 20.1, 15.3, -45), 3.5, false, 1.9); monster(S, fr(12.6, 31.3, 15.4, 45), 3.7, true); monster(S, fr(8.2, 31.45, 15.4, 90), 3.1); monster(S, fr(1.0, 31.45, 15.4, 90), 3.1); monster(S, fr(-3.6, 31.3, 15.4, 135), 3.8, true)
  for (const x of fine ? [11.3, 10.6, 9.9, 9.2, -0.1, -0.8, -1.5, -2.2] : [10.8, 9.7, -0.6, -1.7]) bud(S, x, 31.98, 15.4, 0.8)
  // frogs, lilies and buds along the street side
  for (const x of [-11.0, -8.85, -7.75, -5.45]) frog(S, fr(x, 0.2, top, -90)); for (const x of [-9.9, -6.65]) lily(S, fr(x, 0.2, top, -90)); if (fine) for (const x of [-10.45, -8.3, -6.1]) bud(S, x, 0.3, top, 1.1)
  for (const x of [-1.85, -0.7]) frog(S, fr(x, 4.05, 15.85, -90)); frog(S, fr(-2.9, 2.05, top, 0)); for (const [x, k] of [[3.95, 1.1], [4.95, 1.2], [6.0, 1.3], [7.1, 1.45]]) frog(S, fr(x, 8.3, top, -90), k); if (fine) for (const x of [4.45, 5.5, 6.58]) bud(S, x, 8.4, top, 1.1)
  frog(S, fr(1.6, 6.2, 15.9, 0)); lily(S, fr(9.3, 12.1, top, 0)); frog(S, fr(9.3, 10.9, top, 0)); frog(S, fr(-13.35, 4.9, top, 180)); frog(S, fr(-13.35, 2.7, top, 180)); lily(S, fr(-13.35, 3.8, top, 180))
  // the nets over two corners
  const net = (x: number, y: number, z: number, d: number, h: number) => { const f = fr(x, y, z, d), N = m.A; if (!fine) { egg(N, f, [0, 0, -h / 2], [0.9, 0.45, h / 2], 6, 2); return } egg(N, f, [0, -0.08, -h * 0.48], [0.85, 0.36, h * 0.5], 9, 4); for (let i = 0; i < 4; i++) { const b = h * (0.42 + i * 0.18), w = 0.92 - i * 0.08; T(N, f, curve3([[-w, 0.0, -0.1 - i * 0.12], [-w * 0.72, 0.28, -b * 0.72], [0, 0.42, -b], [w * 0.72, 0.28, -b * 0.72], [w, 0.0, -0.1 - i * 0.12]], 2), [0.05, 0.08, 0.1, 0.11, 0.12, 0.11, 0.1, 0.08, 0.05], 3) } }
  net(9.45, 8.1, 17.0, -45, 3.1); net(-4.5, 32.2, 15.4, 135, 2.7)
  // the left corner: an anchor's wheel in scrolls, a rope, and the python hanging down the wall
  const f = fr(-13.6, -0.05, 15.0, -135); egg(S, f, [0, -0.1, -0.1], [0.85, 0.42, 1.0], fine ? 9 : 6, fine ? 3 : 2)
  if (fine) { const sp = (c: V3, r0: number, r1: number, turns: number, a0: number, dir: number, t: number) => { const n = Math.round(turns * 9), q = Array.from({ length: n + 1 }, (_, i) => { const g = a0 + (dir * i * turns * 2 * Math.PI) / n, r = r0 + ((r1 - r0) * i) / n; return [c[0] + r * Math.cos(g), c[1] + (0.1 * i) / n, c[2] + r * Math.sin(g)] as V3 }); T(S, f, q, q.map((_, i) => t * (1 - (0.5 * i) / n)), 5) }
    sp([0, 0.28, 0.05], 0.95, 0.2, 1.7, 1.2, -1, 0.16); sp([0.45, 0.3, -1.05], 0.5, 0.12, 1.3, 2.4, 1, 0.13); sp([-0.5, 0.3, -1.05], 0.5, 0.12, 1.3, 0.7, -1, 0.13); egg(S, f, [0, 0.4, 0.05], [0.24, 0.2, 0.24], 6, 3)
    tube(S, [[-12.9, -0.3, 14.3], [-12.6, -0.25, 13.8], [-12.15, -0.22, 13.6], [-11.75, -0.22, 13.85], [-11.5, -0.22, 14.6], [-11.4, -0.2, 15.9]], [0.07, 0.07, 0.07, 0.07, 0.07, 0.07], 4) }
  const py: V3[] = [[-13.5, -0.1, 14.0], [-13.72, -0.15, 12.6], [-13.72, -0.15, 9.6], [-13.75, -0.18, 8.3], [-13.95, -0.25, 7.5], [-14.35, -0.4, 7.35], [-14.75, -0.5, 7.5]]
  tube(S, fine ? py : [py[0], py[2], py[4], py[6]], fine ? [0.2, 0.19, 0.17, 0.15, 0.13, 0.15, 0.05] : [0.22, 0.19, 0.16, 0.08], fine ? 6 : 3)
  // the roof behind the edge, flat with a low hipped middle, and the chimneys
  const R = m.R, z = 14.55, rect = (x0: number, x1: number, y0: number, y1: number) => R.cap([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], true)
  rect(-13.3, -2.78, 0.2, 7.5); rect(-13.0, 9.3, 8.3, 14.6); R.cap([[-2.78, 3.93, z], [1.6, 3.93, z], [1.6, 6.7, z], [3.2, 8.3, z], [-2.78, 8.3, z]], true); R.quad([-13.3, 7.5, z], [-2.78, 7.5, z], [-2.78, 8.3, z], [-13.0, 8.3, z])
  rect(-13.0, 9.2, 14.6, 16.1); R.cap([[9.2, 16.1, z], [9.2, 16.75, z], [7.75, 18.55, z], [7.75, 19.4, z], [-4.7, 19.4, z], ...[...BOW].slice(1).map((c) => [c[0] + 0.15, c[1] - 0.15, z] as V3)], true)
  rect(-4.3, 13.3, 19.4, 30.8); rect(-4.3, 1.55, 30.8, 32.0); rect(7.65, 13.3, 30.8, 32.0)
  const hip = (x0: number, x1: number, y0: number, y1: number, h: number, i: number) => { const a: V3[] = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], b: V3[] = [[x0 + i, y0 + i, z + h], [x1 - i, y0 + i, z + h], [x1 - i, y1 - i, z + h], [x0 + i, y1 - i, z + h]]; R.loft([a, b]); R.cap(b, true) }
  hip(-12.2, 8.6, 9, 15.5, 0.9, 2.6); hip(-3.5, 12.4, 20.6, 30.3, 0.9, 3.2)
  for (const [x, y] of [[-2.6, 24.2], [-3.2, 20.3], [-1.6, 20.3], [6, 23.5]]) { const r = (e: number, h: number): V3[] => [[x - e, y - e * 0.7, h], [x + e, y - e * 0.7, h], [x + e, y + e * 0.7, h], [x - e, y + e * 0.7, h]]; m.W.loft([r(0.6, z), r(0.6, 16.5)]); m.W.cap(r(0.72, 16.5), false); m.W.loft([r(0.72, 16.5), r(0.72, 16.65)]); R.loft([r(0.72, 16.65), r(0.35, 17.05)]); R.cap(r(0.35, 17.05), true) }
}

/** The walled terrace behind the house, over the slope to the theatre. */
function terrace(m: M) {
  const { W, K } = m, x0 = -5.6, x1 = 13.55, y1 = 39.5, deck = -5.3
  const a: P2 = [x1, 31.8], b: P2 = [x1, y1], c: P2 = [x0, y1], d: P2 = [x0, 32.2]
  K.cap([[1.7, 30.95, deck], [7.5, 30.95, deck], [7.5, 32.0, deck], [1.7, 32.0, deck]], true); K.cap([[x0, 32.0, deck], [x1, 32.0, deck], [x1, y1, deck], [x0, y1, deck]], true)
  face(m, d, [-4.5, 32.2], FOOT, deck, [])
  for (const [p, q, t0, t1] of [[a, b, -4.2, -4.2], [b, c, -4.2, -4.2], [c, d, -4.2, -4.2]] as [P2, P2, number, number][]) {
    const P = seg(p, q), L = dist(p, q), i = -0.4
    W.quad(on(P, 0, FOOT), on(P, L, FOOT), on(P, L, t1), on(P, 0, t0)); W.quad(on(P, L, deck, i), on(P, 0, deck, i), on(P, 0, t0, i), on(P, L, t1, i)); W.quad(on(P, 0, t0), on(P, L, t1), on(P, L, t1, i), on(P, 0, t0, i))
    if (p === c) W.quad(on(P, L, FOOT), on(P, L, FOOT, i), on(P, L, t1, i), on(P, L, t1))
    if (fine) { course(W, P, 0, L, -5.2, -4.95, 0.12); block(m.R, P, -0.1, L + 0.1, t0 - 0.02, t0 + 0.1, i - 0.08, 0.1) } else block(m.R, P, -0.1, L + 0.1, t0 - 0.02, t0 + 0.1, i, 0.1)
  }
  for (const [x, y] of [[x1 - 1.3, y1 - 0.35], [x1 - 4.9, y1 - 0.35], [x1 - 11, y1 - 0.35], [x0 + 0.5, y1 - 0.35], [x0 + 0.5, 33]]) { const r = (e: number, z: number): V3[] => [[x - e, y - e, z], [x + e, y - e, z], [x + e, y + e, z], [x - e, y + e, z]]; W.loft([r(0.55, FOOT), r(0.55, -2.95)]); m.R.cap(r(0.68, -2.95), false); m.R.loft([r(0.68, -2.95), r(0.68, -2.82), r(0.1, -2.55)]); m.R.cap(r(0.1, -2.55), true) }
}

export function model(detail: boolean) {
  fine = detail
  const n = () => new Part(), W = n(), S = n(), G = n(), R = n(), GL = n(), K = n(), one = (p: Part) => (fine ? n() : p)
  const m: M = { W, S, G, R, GL, K, A: one(W), F: one(R), D: one(R), I: one(R) }
  let was = 0; const P = [...new Set(Object.values(m))]; for (const f of [front, vestibule, stairhall, west, rear, crown, terrace]) { f(m); const t = P.reduce((a, p) => a + p.triangles, 0); if (process.env.PROF) console.log(f.name, t - was); was = t }
  for (const p of new Set(Object.values(m))) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i + 1] = Math.max(0, p.pos[i + 1] + LIFT); p.pos[i + 2] += 16 }
  // lamps in the street and on the cornices light the front and the east; rear and west stay dark
  const wash = (k: number) => (p: V3, q: V3) => { const y = p[1] + 16, side = Math.max(0, -q[1] * 1.0 + Math.max(0, q[0]) * 0.75), z = p[2] - LIFT; return (y > 21 ? 0.25 : y > 15 ? 0.5 : p[0] < -2 ? 0.75 : 1) * k * Math.min(1, side * 1.1 + 0.12) * (z < -2 ? 0.5 : z > 13 ? 0.8 : 1) }
  const list: { part: Part; material: MaterialSpec }[] = [{ part: W, material: { ...WALL, floodlight: wash(0.9) } }, { part: S, material: { ...SCULPT, floodlight: wash(0.95) } }, { part: G, material: { ...GREEN, floodlight: wash(0.5) } }, { part: R, material: ROOF }, { part: GL, material: GLASS }, { part: K, material: { ...ROCK, floodlight: wash(0.6) } }]
  if (fine) list.push({ part: m.A, material: { ...ATTIC, floodlight: wash(0.85) } }, { part: m.F, material: FRAME }, { part: m.D, material: DOOR }, { part: m.I, material: IRON })
  return list
}

/** The small sculpting kit, for the other Horodetskyi building (kyiv-national-art-museum). Call `detail` first. */
export const sculptor = { detail: (f: boolean) => { fine = f }, seg, tube, T, egg, leaf, chip, fr, pt, curve3, spread, course, onPlane }

if (import.meta.main) for (const f of process.argv[2] ? [process.argv[2] === 'detail'] : [false, true]) {
  const parts = model(f).filter((p) => p.part.triangles), id = 'kyiv-house-with-chimaeras', name = 'House with Chimaeras', tris = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = tris(), size = writeGlb(name, parts).length
  const add = closeUp(parts, roomFor(before, f ? 38000 : 6300, size, f ? 1.46e6 : 242000)), glb = writeGlb(name, parts)
  writeFileSync(join(import.meta.dir, `../models/${id}${f ? '.detail' : ''}.glb`), glb)
  console.log(`${id} ${f ? 'detail' : 'low'}: ${before} + ${add} triangles, ${(size / 1000).toFixed(0)} -> ${(glb.length / 1000).toFixed(0)} KB, ${parts.length} materials`)
}
