/**
 * National Art Museum of Ukraine, Kyiv (Національний художній музей України,
 * Hrushevskoho Street 6): a Doric temple front in dark concrete, 1897-1904, by
 * Petro Boitsov (sketch) and Vladyslav Horodetskyi, sculptures by Emilio Sala.
 *
 * FRAME: x to the right seen from the front, y into the building, z up; z 0 is
 * the portico's floor and y 0 the front of its entablature while building. At
 * the end the model moves 23 m forward and up by LIFT. Bearing 145.5: the front
 * looks north-west over the garden.
 *
 * SOURCES
 * - OSM way 62805191 (ODbL): outline, 45.75 m wide and 45.4 m deep, symmetric.
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...).
 *   Cameras of [A], [B], [C] and [D] were fitted together to the outline.
 *   [A] "National Art Museum of Ukraine 20190505.jpg", Suicasmo, CC BY-SA 4.0: front
 *   [B] "Музей древності і мистецтв.jpg", Misha Reme, CC BY-SA 4.0, 2019: front
 *   [C] "Pechersk 28 09 13 150.jpg", Wadco2, CC BY-SA 3.0, 2013: north-east side
 *   [D] "Pechersk 28 09 13 112.jpg", Wadco2, CC BY-SA 3.0, 2013: west corner
 *   Details: "Pechersk 28 09 13 149.jpg", Wadco2, CC BY-SA 3.0 (side pavilion,
 *   griffins); "Бічний фасад. Фрагмент.jpg", Gala Agieieva, CC BY-SA 4.0, 2014
 *   (upper windows, meander); "Київ Національний художній музей України 2.jpg",
 *   SnizhokAM, CC BY-SA 4.0, 2019 (lion); night: "2018 - Національний
 *   художній музей України.jpg", Moahim, CC BY-SA 4.0.
 * - "Музей старожитностей і мистецтв.png", the 1898 project by Horodetskyi and
 *   Boitsov, public domain: only to understand the order; the built house
 *   differs (no torches, a lower middle).
 *
 * MEASURED from the photos: columns (six, 3.3 m apart, the middle gap 3.7 m),
 * storeys, windows, entablatures, pediments, side pavilions, attic, steps.
 * ESTIMATED: depth of the side loggias, the raised middle roof behind its front,
 * the height of the rear roofs, and that the south-west side repeats the
 * north-east one (only its front pavilion is seen).
 * NOT SEEN: the rear; it only has the mouldings of the sides, no windows. The
 * griffins on the rear corners are copied from the front ones, one is seen.
 * LEFT OUT: banners, floodlights, garden, retaining wall on the lane.
 *
 * STATE: closed since a blast wave hit it on 24 May 2026 (Ukrinform, 25 May
 * 2026); earlier blasts in October 2022. No free photo since 2019 was found; the
 * model shows it as it stood in 2013-2019, without nets and sandbags.
 *
 * GROUND: the floor is 3.4 m over the garden path. The map's ground falls nearly
 * 5 m from the rear to the front, so LIFT 5 keeps the rear columns clear. The
 * bare base under the real ground is light grey, and the front flight ends a
 * little lower than the real one (3.9 m under the floor) to meet the garden.
 *
 * NIGHT: the front and the lions are floodlit in [Moahim], windows dark
 * ("glass"); the purple light in the porch is left out.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { block, lathe, on, plane, plate, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'
import { sculptor } from './kyiv-house-with-chimaeras'

const { seg, tube, T, egg, leaf, chip, fr, pt, curve3, spread, onPlane } = sculptor
type P2 = [number, number]
type Fr = ReturnType<typeof fr>
const LIFT = 5, FOOT = -LIFT, REAL = -3.4
const WALL = finish('dark-concrete', 0x746d68), TRIM = finish('dark-concrete-mould', 0x817a74), SCULPT = finish('cast-stone', 0xa09b92), PLATE = finish('relief-plate', 0x8a857d), STONE = finish('granite-grey', 0xa9a6a1)
const ROOF = finish('sheet-metal', 0xb4bdc1, 0.6, 0.1), DOOR = finish('door-oak', 0x6b4b30), FRAME = finish('sash-brown', 0x5f524b), BED = finish('relief-ground', 0x5d5652)
const GLASS: MaterialSpec = { name: 'glass', color: 0xa3b1b3, roughness: 0.35 }

type M = { W: Part; T: Part; S: Part; K: Part; R: Part; GL: Part; D: Part; F: Part; B: Part; E: Part }
let fine = false
const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const COLS = [-8.43, -5.15, -1.85, 1.85, 5.15, 8.43], YC = 0.84, AB = 8.31, CAP = 7.6, EAVE = 10.7, TOP = 13.1, X = 22.87, XM = 19.35, YF = 4.43, YB = 14.2, YR = 35.6, YE = 45.4

/** Mouldings along a line of corners (the outside on its right), mitred at the corners; each step is [out, z]. */
function sweep(p: Part, pts: P2[], steps: P2[], closed = false, ends = !closed) {
  const n = pts.length, nrm = (a: P2, b: P2): P2 => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const off = pts.map((c, i): P2 => {
    const m = closed || i ? nrm(pts[(i + n - 1) % n], c) : nrm(c, pts[1]), k = closed || i < n - 1 ? nrm(c, pts[(i + 1) % n]) : m, d = 1 + m[0] * k[0] + m[1] * k[1]
    return [(m[0] + k[0]) / d, (m[1] + k[1]) / d]
  })
  const at = (i: number, [o, z]: P2): V3 => [pts[i][0] + off[i][0] * o, pts[i][1] + off[i][1] * o, z]
  for (let s = 0; s < steps.length - 1; s++) for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n; p.quad(at(i, steps[s]), at(j, steps[s]), at(j, steps[s + 1]), at(i, steps[s + 1])) }
  if (ends) for (const [i, f] of [[0, 1], [n - 1, 0]]) for (let s = 1; s < steps.length - 1; s++) { const t = [at(i, steps[0]), at(i, steps[s]), at(i, steps[s + 1])]; f ? p.tri(t[0], t[1], t[2]) : p.tri(t[0], t[2], t[1]) }
}
const box4 = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const lay = (p: Part, r: P2[], z: number, up = true) => p.cap(r.map((c) => [...c, z] as V3), up)
/** A cornice with its sheet edge. */
function crown(m: M, pts: P2[], st: P2[], closed = false) { const k = st.length - (fine ? 3 : 2); sweep(m.T, pts, st.slice(0, k + 1), closed); sweep(m.R, pts, st.slice(k), closed) }
/** The cornice: a bed mould, a deep drip and a gutter edge. */
const cornice = (z: number, out = 0.9): P2[] => (fine ? [[0, z], [0.14, z + 0.1], [0.2, z + 0.26], [out - 0.18, z + 0.34], [out - 0.18, z + 0.68], [out - 0.06, z + 0.76], [out, z + 1.0], [out, z + 1.08], [-0.25, z + 1.14]] : [[0, z], [out, z + 0.35], [out, z + 1.08], [-0.25, z + 1.14]])

// ------------------------------------------------------------------ parts

/** A Doric column without a base: fluted, a leaf collar at its neck, a cushion and a square slab. */
function column(m: M, x: number, y: number, top: number, r0 = 0.77, r1 = 0.55, n = 16) {
  const h = top - 0.45
  if (!fine) { lathe(m.W, [x, y], [[r0, 0], [r1, h - 0.45], [0.86, h]], 8, true); const a = box4(x - 0.92, x + 0.92, y - 0.92, y + 0.92); lay(m.W, a, h, false); m.W.loft([a.map((c) => [...c, h] as V3), a.map((c) => [...c, top + 0.01] as V3)]); return }
  const ring = (z: number, R: number): V3[] => Array.from({ length: n * 2 }, (_, i) => { const t = (i * Math.PI) / n, q = i % 2 ? R : R * 0.92; return [x + q * Math.cos(t), y + q * Math.sin(t), z] })
  const e = (t: number) => r0 + (r1 - r0) * t + 0.025 * Math.sin(Math.PI * t)
  m.W.loft([ring(0, r0), ring((h - 0.85) * 0.5, e(0.5)), ring(h - 0.85, e(0.94))])
  lathe(m.W, [x, y], [[r1 + 0.03, h - 0.86], [r1, h - 0.45]], 16, true); lathe(m.T, [x, y], [[r1, h - 0.46], [r1 + 0.05, h - 0.42], [r1 + 0.05, h - 0.36], [0.72, h - 0.2], [0.86, h - 0.06], [0.84, h]], 16, true)
  for (let i = 0; i < 12; i++) { const t = ((i + 0.5) * 2 * Math.PI) / 12; chip(m.T, fr(x + r1 * Math.cos(t), y + r1 * Math.sin(t), h - 0.84, (t * 180) / Math.PI), [[-0.08, 0], [0.08, 0], [0.1, 0.3], [0, 0.37], [-0.1, 0.3]], 0.06) }
  const a = box4(x - 0.92, x + 0.92, y - 0.92, y + 0.92); lay(m.W, a, h, false); m.W.loft([a.map((c) => [...c, h] as V3), a.map((c) => [...c, top + 0.01] as V3)])
}
/** The head of a pier: necking, hollow, cap. */
const headed = (p: Part, pts: P2[], closed = false) => sweep(p, pts, fine ? [[0, 6.95], [0.05, 7.0], [0.05, 7.08], [0.12, 7.16], [0.2, 7.34], [0.24, 7.36], [0.24, CAP], [0, CAP + 0.02]] : [[0, 7.0], [0.24, 7.34], [0.24, CAP], [0, CAP + 0.02]], closed)
/** A flat pier on a wall with its head. */
function pier(m: M, P: Plane, u0: number, u1: number, d: number) {
  block(m.W, P, u0, u1, 0, CAP, 0, d, false); const c = (u: number, e: number): P2 => { const q = on(P, u, 0, e); return [q[0], q[1]] }
  headed(m.T, [c(u0, -0.06), c(u0, d), c(u1, d), c(u1, -0.06)])
}
/** A key pattern in relief. */
function meander(m: M, P: Plane, u0: number, u1: number, z0: number, z1: number) {
  if (!fine) return
  const n = Math.max(2, Math.round((u1 - u0) / 0.8)), w = (u1 - u0) / n, t = 0.08, a = z0 + t, c = z1 - t, h = c - a, b = (x0: number, x1: number, e: number, f: number, ends = true) => block(m.T, P, x0, x1, e, f, 0, 0.06, ends)
  b(u0, u1, z0, a); b(u0, u1, c, z1)
  for (let i = 0; i < n; i++) { const u = u0 + i * w, l = a + h * 0.28, k = a + h * 0.58; b(u + w * 0.08, u + w * 0.08 + t, l + t, c, false); b(u + w * 0.08, u + w * 0.62, l, l + t); b(u + w * 0.82, u + w * 0.82 + t, a, k, false); b(u + w * 0.34, u + w * 0.82 + t, k, k + t) }
}
/** A window bay: the opening in its frame, the studded lintel, the key pattern over it. */
function bay(m: M, P: Plane, u: number, w: number, side = 0.3, studs = true) {
  const a = u - w / 2, b = u + w / 2
  if (fine) {
    for (const [x, y] of [[a - side, a - 0.02], [b + 0.02, b + side]]) { block(m.W, P, x, y, 0, 4.5, 0, 0.12); block(m.T, P, x - 0.05, y + 0.05, 4.5, 4.64, 0, 0.18) }
    if (studs) for (let i = -2; i <= 2; i++) egg(m.T, onPlane(P, u + i * w * 0.2, 5.0, 0.0), [0, 0.02, 0], [0.09, 0.07, 0.09], 6, 2)
    block(m.T, P, a - side, b + side, 4.64, 4.76, 0, 0.1)
  }
  sculptor.course(m.T, P, a - side - 0.05, b + side + 0.05, 5.2, 5.5, 0.24); meander(m, P, a - side + 0.34, b + side - 0.34, 5.85, 6.5)
}
/** Sashes: a frame, an upright and two cross bars, as in [A]. */
function sash(m: M, P: Plane, u: number, w: number, a: number, b: number, D = -0.3, panes = 3) {
  if (!fine) return
  const F = m.F, x = D + 0.1, l = u - w / 2, r = u + w / 2, t = 0.08
  const bar = (u0: number, u1: number, z0: number, z1: number, s: string) => {
    F.quad(on(P, u0, z0, x), on(P, u1, z0, x), on(P, u1, z1, x), on(P, u0, z1, x))
    if (s.includes('l')) F.quad(on(P, u0, z0, D), on(P, u0, z0, x), on(P, u0, z1, x), on(P, u0, z1, D)); if (s.includes('r')) F.quad(on(P, u1, z0, x), on(P, u1, z0, D), on(P, u1, z1, D), on(P, u1, z1, x))
    if (s.includes('b')) F.quad(on(P, u0, z0, D), on(P, u1, z0, D), on(P, u1, z0, x), on(P, u0, z0, x)); if (s.includes('t')) F.quad(on(P, u0, z1, x), on(P, u1, z1, x), on(P, u1, z1, D), on(P, u0, z1, D))
  }
  bar(l, l + t, a, b, 'r'); bar(r - t, r, a, b, 'l'); bar(l + t, r - t, a, a + t, 't'); bar(l + t, r - t, b - t, b, 'b')
  const zs = Array.from({ length: panes - 1 }, (_, i) => a + ((b - a) * (i + 1)) / panes); for (const z of zs) bar(l + t, r - t, z - 0.04, z + 0.04, 'tb')
  const c = [a + t - 0.04, ...zs, b - t + 0.04]; for (let i = 0; i < c.length - 1; i++) bar(u - 0.04, u + 0.04, c[i] + 0.04, c[i + 1] - 0.04, 'lr')
}
type Win = { u: number; w: number; a: number; b: number; door?: boolean; panes?: number }
function face(m: M, P: Plane, u0: number, u1: number, z0: number, z1: number, wins: Win[]) {
  const holes: Hole[] = wins.map((w) => ({ u: w.u, w: w.w, sill: w.a, top: w.b, head: 'flat', fill: w.door ? m.D : m.GL, depth: w.door ? 0.45 : 0.3 })); wall(m.W, P, u0, u1, z0, z1, holes, fine)
  for (const w of wins) if (!w.door) sash(m, P, w.u, w.w, w.a, w.b, -0.3, w.panes ?? 3)
}
/** Triglyphs with their drops, and the blocks under the cornice; centres `us`, from `z0` to `z1`. */
function triglyphs(m: M, P: Plane, us: number[], z0: number, z1: number, w = 0.66, drops = 4) {
  for (const u of us) {
    if (!fine) { block(m.T, P, u - w / 2, u + w / 2, z0, z1, 0, 0.1, false); continue }
    for (const s of [-1, 0, 1]) block(m.T, P, u + s * w * 0.34 - w * 0.13, u + s * w * 0.34 + w * 0.13, z0 - 0.035, z1 - 0.08, 0, 0.08, false)
    block(m.T, P, u - w / 2, u + w / 2, z1 - 0.1, z1, 0, 0.11); block(m.T, P, u - w / 2, u + w / 2, z0 - 0.2, z0 - 0.13, 0, 0.1); for (let i = 0; i < drops; i++) block(m.T, P, u - w / 2 + 0.03 + i * (0.66 / drops), u - w / 2 - 0.03 + (i + 1) * (0.62 / drops), z0 - 0.29, z0 - 0.2, 0, 0.09)
  }
}
/** A gable roof's front: the triangle behind, the raking cornice before it. `P` runs along the eave from u0 to u1. */
function pediment(m: M, P: Plane, u0: number, u1: number, z: number, top: number, out: number, back: number) {
  const c = (u0 + u1) / 2, k = (top - z) / (c - u0 + out), e0 = u0 - out, e1 = u1 + out, t = 0.62, q = (u: number) => z + k * (c - Math.abs(u - c) - e0)
  // the sunk triangle and the slab under it
  m.B.tri(on(P, u0, z, 0), on(P, u1, z, 0), on(P, c, q(c) - t, 0))
  for (const s of [0, 1]) {
    const E = s ? e1 : e0, a = (u: number, dz: number, d: number): V3 => on(P, u, q(u) + dz, d), pr: P2[] = fine ? [[0, -t], [0.3, -t], [0.36, -0.42], [out - 0.14, -0.36], [out - 0.14, -0.14], [out, -0.02], [out, 0.06], [-back, 0.1]] : [[0, -t], [out, -0.3], [out, 0.06], [-back, 0.1]]
    const ue = (d: number) => E + 0 * d
    for (let i = 0; i < pr.length - 1; i++) { const p = i >= pr.length - (fine ? 3 : 2) ? m.R : m.T, f = [a(ue(0), pr[i][1], pr[i][0]), a(c, pr[i][1], pr[i][0]), a(c, pr[i + 1][1], pr[i + 1][0]), a(ue(0), pr[i + 1][1], pr[i + 1][0])] as [V3, V3, V3, V3]; s ? p.quad(f[1], f[0], f[3], f[2]) : p.quad(...f) }
    // the closed end at the eave
    const w = pr.slice(0, -1).map(([d, dz]) => on(P, E, z + dz, d)), o = on(P, E, z + 0.06, 0); for (let i = 0; i < w.length - 1; i++) s ? m.T.tri(o, w[i + 1], w[i]) : m.T.tri(o, w[i], w[i + 1])
    const b = [on(P, E, z - 0.08, -back), on(P, E, z - 0.08, 0), a(E, 0.07, 0), a(E, 0.1, -back)] as [V3, V3, V3, V3]; s ? m.R.quad(b[1], b[0], b[3], b[2]) : m.R.quad(...b)
    const i0 = s ? E - 0.4 : E + 0.4, v = [on(P, i0, z - t, 0), on(P, E, z - t, 0), on(P, E, z + 0.06, 0), on(P, i0, z + 0.06, 0)] as [V3, V3, V3, V3]; s ? m.T.quad(v[1], v[0], v[3], v[2]) : m.T.quad(...v)
    const k = [on(P, c, z - 0.08, -back), b[0], b[3], a(c, 0.1, -back)] as [V3, V3, V3, V3]; s ? m.R.quad(k[1], k[0], k[3], k[2]) : m.R.quad(...k)
  }
}

// ------------------------------------------------------------------ figures

/** A seated woman or man, looking along n; `h` is the height of the head. */
function seated(p: Part, f: Fr, turn = 0) {
  T(p, f, fine ? [[0, -0.1, 0.05], [0, 0.0, 0.55], [turn * 0.1, 0.02, 1.0], [turn * 0.14, 0.05, 1.28], [turn * 0.16, 0.08, 1.4]] : [[0, 0, 0], [0, 0.05, 1.45]], fine ? [0.55, 0.36, 0.3, 0.2, 0.09] : [0.55, 0.18], fine ? 7 : 4); egg(p, f, [turn * 0.18, 0.12, 1.56], [0.15, 0.17, 0.2], fine ? 7 : 4, fine ? 4 : 2); if (!fine) return
  for (const s of [1, -1]) { T(p, f, [[s * 0.18, 0.1, 0.5], [s * 0.26, 0.62, 0.55], [s * 0.24, 0.66, 0.0]], [0.22, 0.2, 0.15], 6); T(p, f, [[s * 0.28, 0.05, 1.18], [s * 0.5, 0.18, 0.85], [s * 0.34, 0.5, 0.72]], [0.11, 0.09, 0.06], 5) }
}
/** A reclining figure, its head towards `s`. */
function reclining(p: Part, f: Fr, s: number) {
  T(p, f, fine ? [[s * 0.55, 0.05, 0.95], [s * 0.45, 0.05, 0.6], [s * 0.1, 0.1, 0.26], [-s * 0.5, 0.15, 0.3], [-s * 1.0, 0.12, 0.2], [-s * 1.6, 0.1, 0.1]] : [[s * 0.5, 0, 0.95], [0, 0.1, 0.25], [-s * 1.5, 0.1, 0.1]], fine ? [0.14, 0.27, 0.3, 0.24, 0.17, 0.08] : [0.2, 0.3, 0.08], fine ? 6 : 4)
  egg(p, f, [s * 0.58, 0.1, 1.16], [0.14, 0.16, 0.18], fine ? 6 : 4, fine ? 3 : 2); if (fine) T(p, f, [[s * 0.62, 0.1, 0.85], [s * 0.9, 0.16, 0.5], [s * 0.85, 0.2, 0.08]], [0.1, 0.08, 0.07], 5)
}
/** A dancing figure in low relief on a metope. */
function dancer(p: Part, f: Fr, k: number) {
  const s = k % 2 ? 1 : -1, a = (k % 3) * 0.1
  T(p, f, [[0, 0.02, 0.45], [s * 0.05, 0.03, 0.75], [s * (0.1 + a), 0.03, 0.95]], [0.14, 0.15, 0.08], 5); egg(p, f, [s * (0.16 + a), 0.04, 1.08], [0.09, 0.09, 0.1], 5, 2)
  for (const [x0, z0, x1, z1, x2, z2] of [[-0.04, 0.5, -0.25, 0.32, -0.2, 0.06], [0.06, 0.48, 0.28, 0.4, 0.38, 0.12], [-0.08, 0.86, -0.32, 0.8, -0.4, 1.02], [0.1, 0.86, 0.34, 0.95, 0.3, 1.15 - a]]) T(p, f, [[x0 * s, 0.03, z0], [x1 * s, 0.04, z1], [x2 * s, 0.03, z2]], [0.08, 0.065, 0.04], 4)
}
/** A sitting griffin with a panther's head and raised wings. */
function griffin(p: Part, f: Fr) {
  T(p, f, fine ? [[0, -0.75, 0.3], [0, -0.45, 0.45], [0, -0.05, 0.8], [0, 0.12, 1.15], [0, 0.18, 1.4]] : [[0, -0.7, 0.2], [0, 0, 0.8], [0, 0.18, 1.4]], fine ? [0.26, 0.4, 0.36, 0.27, 0.2] : [0.4, 0.36, 0.2], fine ? 7 : 4); egg(p, f, [0, 0.28, 1.58], [0.22, 0.28, 0.23], fine ? 7 : 4, fine ? 4 : 2)
  if (fine) egg(p, f, [0, 0.52, 1.5], [0.12, 0.13, 0.11], 5, 2)
  for (const s of [1, -1]) {
    T(p, f, fine ? [[s * 0.2, 0.12, 0.85], [s * 0.22, 0.26, 0.4], [s * 0.22, 0.3, 0.06], [s * 0.22, 0.48, 0.04]] : [[s * 0.2, 0.12, 0.85], [s * 0.22, 0.34, 0]], fine ? [0.16, 0.11, 0.1, 0.07] : [0.16, 0.12], fine ? 5 : 3)
    leaf(p, f, fine ? [[s * 0.24, 0.0, 0.7], [s * 0.3, 0.05, 1.05], [s * 0.42, -0.3, 1.5], [s * 0.5, -0.75, 1.72], [s * 0.48, -0.85, 1.3], [s * 0.4, -0.6, 0.85]] : [[s * 0.24, 0, 0.7], [s * 0.42, -0.2, 1.45], [s * 0.5, -0.8, 1.7]], 0.1); if (!fine) continue
    egg(p, f, [s * 0.3, -0.5, 0.24], [0.17, 0.34, 0.24], 5, 3); leaf(p, f, [[s * 0.08, 0.2, 1.74], [s * 0.2, 0.18, 1.72], [s * 0.17, 0.16, 1.94]], 0.07)
  }
}
/** One of the two great lions, sitting, his head turned a little. `t` is the side he looks to. */
function lion(p: Part, f: Fr, t: number) {
  if (!fine) { T(p, f, [[0, -1.2, 0.35], [0, -0.3, 1.0], [0, 0.35, 1.9]], [0.6, 0.78, 0.5], 6); egg(p, f, [t * 0.1, 0.5, 2.15], [0.78, 0.68, 0.85], 7, 4); egg(p, f, [t * 0.25, 1.1, 2.1], [0.34, 0.36, 0.34], 5, 2); for (const s of [1, -1]) T(p, f, [[s * 0.42, 0.35, 1.3], [s * 0.48, 0.85, 0]], [0.32, 0.25], 4); return }
  T(p, f, curve3([[0, -1.45, 0.4], [0, -0.95, 0.75], [0, -0.2, 1.1], [0, 0.3, 1.7], [0, 0.4, 2.1]], 2), spread([0.4, 0.66, 0.72, 0.62, 0.45], 2), 9)
  // the head, turned outwards, its jaws open
  const h = (x: number, y: number, z: number): V3 => { const a = t * 0.55; return [x * Math.cos(a) + y * Math.sin(a), 0.3 + y * Math.cos(a) - x * Math.sin(a), z] }
  egg(p, f, [0, 0.22, 2.1], [0.7, 0.56, 0.84], 9, 5); T(p, f, [h(0, -0.1, 2.5), h(0, 0.35, 2.52), h(0, 0.62, 2.45), h(0, 0.95, 2.36), h(0, 1.02, 2.28)], [0.5, 0.42, 0.33, 0.25, 0.14], 8); T(p, f, [h(0, 0.3, 2.15), h(0, 0.7, 2.05), h(0, 0.92, 1.98)], [0.34, 0.22, 0.12], 6)
  for (const s of [1, -1]) { T(p, f, [h(s * 0.1, 0.72, 2.68), h(s * 0.26, 0.62, 2.68), h(s * 0.36, 0.42, 2.6)], [0.07, 0.1, 0.05], 5); egg(p, f, h(s * 0.15, 0.96, 2.27), [0.13, 0.13, 0.12], 6, 3) }
  for (let i = 0; i < 18; i++) { // the mane: two rows of waving locks from the brow over neck and chest
    const a = ((i % 9) - 4) * 0.62 + (i > 8 ? 0.3 : 0), R = i > 8 ? 0.56 : 0.72, x = Math.sin(a), y = Math.cos(a), b = 0.13 * (i % 2 ? 1 : -1), top = h(x * 0.34, 0.12 - Math.abs(a) * 0.12, i > 8 ? 2.4 : 2.78)
    const q = (r: number, e: number, z: number): V3 => [Math.sin(a + e) * r, 0.18 + Math.cos(a + e) * r * 0.9, z]; void y
    T(p, f, [top, q(R, b, i > 8 ? 1.95 : 2.3), q(R + 0.06, -b, i > 8 ? 1.5 : 1.85), q(R - 0.06, b * 1.4, i > 8 ? 0.95 : 1.4)], [0.14, 0.2, 0.17, 0.03], 5)
  }
  for (const s of [1, -1]) {
    T(p, f, [[s * 0.42, 0.3, 1.45], [s * 0.48, 0.55, 0.8], [s * 0.48, 0.66, 0.2], [s * 0.48, 0.95, 0.14]], [0.34, 0.26, 0.2, 0.17], 7); for (const u of [-0.12, 0, 0.12]) egg(p, f, [s * 0.48 + u, 1.08, 0.11], [0.08, 0.14, 0.11], 5, 2)
    egg(p, f, [s * 0.62, -0.85, 0.62], [0.34, 0.68, 0.6], 8, 4); T(p, f, [[s * 0.72, -0.5, 0.2], [s * 0.74, 0.1, 0.15]], [0.2, 0.17], 6); egg(p, f, h(s * 0.44, 0.12, 2.82), [0.13, 0.1, 0.15], 6, 2)
  }
  T(p, f, curve3([[0, -1.5, 0.3], [t * 0.6, -1.65, 0.12], [t * 1.0, -1.1, 0.1], [t * 1.05, -0.5, 0.16]], 2), spread([0.14, 0.11, 0.1, 0.17], 2), 5)
}

// ------------------------------------------------------------------ the building

/** The blind foot of a wall: its two ledges over the garden, plain foundation under them. */
function plinth(m: M, pts: P2[], closed = false, ledge = true) {
  sweep(m.W, pts, fine && !ledge ? [[0.16, REAL], [0.16, -0.24], [0, -0.16], [0, 0.01]] : fine ? [[0.16, REAL], [0.16, -1.22], [0.1, -1.16], [0.1, -0.24], [0, -0.16], [0, 0.01]] : [[0.12, REAL], [0.12, -0.24], [0, -0.16], [0, 0.01]], closed, false); sweep(m.K, pts, [[fine ? 0.16 : 0.12, FOOT], [fine ? 0.16 : 0.12, REAL]], closed, false)
}
/** Small barred windows of the basement, let into the plinth. */
function cellar(m: M, P: Plane, us: number[], a = -2.45, b = -1.6) {
  for (const u of us) { const d = fine ? 0.16 : 0.12; block(m.GL, P, u - 0.5, u + 0.5, a, b, d, d + 0.06); if (fine) { for (const [x0, x1, y0, y1] of [[-0.6, 0.6, b, b + 0.12], [-0.6, 0.6, a - 0.12, a], [-0.6, -0.5, a, b], [0.5, 0.6, a, b]]) block(m.T, P, u + x0, u + x1, y0, y1, d, d + 0.13); for (const x of [-0.25, 0, 0.25]) block(m.F, P, u + x - 0.02, u + x + 0.02, a, b, d + 0.06, d + 0.1, false) } }
}

/** A front or rear block: corner piers, side loggias with two columns, entablature, side pediments, attic with griffins. */
function wing(m: M, y0: number, y1: number, front: boolean) {
  const cy = (y0 + y1) / 2, r = box4(-X, X, y0, y1)
  plinth(m, r, true, front)
  // entablature all round
  sweep(m.W, r, [[0, CAP], [0, 8.24]], true); sweep(m.T, r, fine ? [[0, 8.24], [0.09, 8.26], [0.09, 8.38], [0, 8.4]] : [[0, 8.24], [0, 8.4]], true); sweep(m.W, r, [[0, 8.4], [0, 9.57]], true); crown(m, r, cornice(9.56), true)
  const o = box4(-X + 0.25, X - 0.25, y0 + 0.25, y1 - 0.25); m.R.loft([o.map((c) => [...c, EAVE - 0.01] as V3), box4(-20.5, 20.5, y0 + 0.5, y1 - 0.5).map((c) => [...c, EAVE + 0.12] as V3)])
  // the attic and its roof
  const a = box4(-20.5, 20.5, y0 + 0.5, y1 - 0.5); sweep(m.W, a, [[0, EAVE - 0.1], [0, 12.35]], true); crown(m, a, fine ? [[0, 12.35], [0.1, 12.42], [0.14, 12.56], [0.4, 12.64], [0.4, 12.86], [0.5, 13.0], [0.5, TOP], [-0.1, TOP + 0.04]] : [[0, 12.35], [0.5, 12.65], [0.5, TOP], [-0.1, TOP + 0.04]], true)
  const t = box4(-20.45, 20.45, y0 + 0.55, y1 - 0.55), i = front ? 0.3 : 1.3, k = front ? 4 : 4.1; m.R.loft([t.map((c) => [...c, TOP + 0.02] as V3), box4(-20.5 + k, 20.5 - k, y0 + 0.5 + k, y1 - 0.5 - k).map((c) => [...c, TOP + i] as V3)]); lay(m.R, box4(-20.5 + k, 20.5 - k, y0 + 0.5 + k, y1 - 0.5 - k), TOP + i)
  for (const s of [-1, 1]) {
    // the corner piers and the loggia between them
    const Q = s < 0 ? plane([-X, y1, 0], [-X, y0, 0]) : plane([X, y0, 0], [X, y1, 0]), L = y1 - y0, p0 = 1.62, p1 = L - 1.62, deep = -2
    for (const [u0, u1] of [[0, p0], [p1, L]]) { face(m, Q, u0, u1, 0, CAP, []) }
    const at = (u: number, d: number): P2 => { const q = on(Q, u, 0, d); return [q[0], q[1]] }
    const P = plane([...at(p0, deep), 0], [...at(p1, deep), 0]), l = p1 - p0, c = l / 2
    face(m, P, 0, l, 0, CAP, [{ u: c - 2.35, w: 1.35, a: 1.25, b: 4.45 }, { u: c, w: 1.6, a: 1.25, b: 4.45 }, { u: c + 2.35, w: 1.35, a: 1.25, b: 4.45 }]); bay(m, P, c, 1.6, 0.2, front); for (const e of [-1, 1]) bay(m, P, c + e * 2.35, 1.3, 0.15, front)
    for (const [u, f] of [[p0, 1], [p1, 0]]) { const q = [on(Q, u, 0, 0), on(Q, u, 0, deep), on(Q, u, CAP, deep), on(Q, u, CAP, 0)] as [V3, V3, V3, V3]; f ? m.W.quad(q[0], q[1], q[2], q[3]) : m.W.quad(q[1], q[0], q[3], q[2]) }
    m.K.quad(on(Q, p0, 0, 0), on(Q, p1, 0, 0), on(Q, p1, 0, deep), on(Q, p0, 0, deep)); m.W.quad(on(Q, p0, CAP, deep), on(Q, p1, CAP, deep), on(Q, p1, CAP, 0), on(Q, p0, CAP, 0))
    for (const e of [-1.45, 1.45]) { const q = on(Q, L / 2 + e, 0, -0.82); column(m, q[0], q[1], CAP, 0.68, 0.5, front ? 16 : 12) }
    headed(m.T, s < 0 ? [[-X, y0 + p0], [-X, y0], [-X + 3.7, y0], [-X + 3.7, y0 + 0.41]].map((c) => c as P2) : [[X - 3.7, y0 + 0.41], [X - 3.7, y0], [X, y0], [X, y0 + p0]].map((c) => c as P2)); if (front) headed(m.T, s < 0 ? [[-XM - 0.1, y1], [-X, y1], [-X, y1 - p0]] : [[X, y1 - p0], [X, y1], [XM + 0.1, y1]])
    else if (s > 0) headed(m.T, [[X, y1 - p0], [X, y1], [-X, y1], [-X, y1 - p0]])
    triglyphs(m, Q, Array.from({ length: 7 }, (_, j) => 0.4 + (j * (L - 0.8)) / 6), 8.4, 9.56, 0.62, front ? 4 : 2)
    pediment(m, Q, 0, L, EAVE - 0.06, 12.15, 0.97, 2.6)
    for (const y of [y0 + 1.1, y1 - 1.1]) { const b = box4(s * 19.95 - 0.55, s * 19.95 + 0.55, y - 0.75, y + 0.75); m.W.loft([b.map((c) => [...c, TOP - 0.05] as V3), b.map((c) => [...c, TOP + 0.22] as V3)]); lay(m.W, b, TOP + 0.22); griffin(m.S, fr(s * 19.9, y, TOP + 0.2, (y < cy) === front ? (front ? -90 : 90) : s < 0 ? 180 : 0, 1.05)) }
  }
}

function front(m: M) {
  const P = plane([-X, YF + 0.35, 0], [X, YF + 0.35, 0]), w = [-18.35, -14.89, -11.42, 11.42, 14.89, 18.35]
  const win: Win[] = [...w, -6.75, -3.42, 3.42, 6.75].map((x) => ({ u: x + X, w: 1.58, a: 1.25, b: 4.45 }))
  face(m, P, 0, 2 * X, 0, CAP, [...win, { u: X, w: 2.2, a: 0.06, b: 4.42, door: true }]); for (const q of win) bay(m, P, q.u, q.w)
  bay(m, P, X, 2.2, 0.3)
  // piers: broad at the corners, slim between the windows, one against the portico
  const Q = plane([-X, YF, 0], [X, YF, 0]); for (const [a, b] of [[0, 3.7], [2 * X - 3.7, 2 * X]]) { face(m, Q, a, b, 0, CAP, []); const s = a ? 0 : 1, u = a || b; const q = [on(Q, u, 0, 0), on(Q, u, 0, -0.35), on(Q, u, CAP, -0.35), on(Q, u, CAP, 0)] as [V3, V3, V3, V3]; s ? m.W.quad(...q) : m.W.quad(q[1], q[0], q[3], q[2]) }
  for (const x of [-16.62, -13.16, 13.16, 16.62]) pier(m, P, x + X - 0.77, x + X + 0.77, 0.35); for (const s of [-1, 1]) pier(m, P, X + s * 9.55 - 0.75, X + s * 9.55 + 0.75, 0.35)
  m.W.quad(on(P, 0, CAP, 0), on(P, 2 * X, CAP, 0), on(P, 2 * X, CAP, 0.35), on(P, 0, CAP, 0.35)); m.K.quad(on(P, 0, 0, 0.35), on(P, 2 * X, 0, 0.35), on(P, 2 * X, 0, 0), on(P, 0, 0, 0))
  const C = plane([-X, YF, 0], [X, YF, 0]); cellar(m, C, w.map((x) => x + X)); cellar(m, plane([X, YF, 0], [X, YB, 0]), [2.4, 4.9, 7.4]); cellar(m, plane([-X, YB, 0], [-X, YF, 0]), [2.4, 4.9, 7.4], -1.95)
  if (fine) { // the door's coffers, the light over it
    const D = -0.45; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { block(m.D, P, X + s * 0.53 - 0.4, X + s * 0.53 + 0.4, 0.2 + i * 0.8, 0.85 + i * 0.8, D, D + 0.08); egg(m.D, onPlane(P, X + s * 0.53, 0.52 + i * 0.8, D + 0.08), [0, 0, 0], [0.16, 0.07, 0.16], 8, 2) }
    block(m.GL, P, X - 0.85, X + 0.85, 3.55, 4.25, D, D + 0.07); block(m.F, P, X - 0.03, X + 0.03, 0.05, 3.4, D, D + 0.1)
    for (const x of [-9.75, 9.75, -20.6, 20.6]) { const u = x + X, d = 0; block(m.R, C, u - 0.07, u + 0.07, FOOT, 9.5, d + 0.24, d + 0.38, false); block(m.R, C, u - 0.17, u + 0.17, 9.3, 9.65, d + 0.1, d + 0.44); block(m.R, C, u - 0.05, u + 0.05, 3, 3.1, 0, d + 0.24); block(m.R, C, u - 0.05, u + 0.05, 6, 6.1, 0, d + 0.24) }
  } else block(m.GL, P, X - 0.85, X + 0.85, 3.45, 4.25, 0.07, 0.14)
}

function portico(m: M) {
  const E = 9.05, line: P2[] = [[-E, YF], [-E, 0], [E, 0], [E, YF]], F = plane([-E, 0, 0], [E, 0, 0]), FZ = 10.36
  for (const x of COLS) column(m, x, YC, AB)
  sweep(m.W, line, [[0, AB], [0, 8.84]]); sweep(m.T, line, fine ? [[0, 8.84], [0.1, 8.86], [0.1, 8.99], [0, 9.01]] : [[0, 8.84], [0, 9.01]]); sweep(m.W, line, [[0, 9.01], [0, FZ]]); sweep(m.T, line, cornice(FZ - 0.02).slice(0, -1).map(([a, z]) => [a, FZ + (z - FZ) * 0.5] as P2))
  lay(m.W, [[-E, 0], [E, 0], [E, YF + 0.36], [-E, YF + 0.36]], AB, false)
  const ts = Array.from({ length: 11 }, (_, i) => E - 8.43 + i * 1.686); triglyphs(m, F, ts, 9.01, FZ, 0.66); for (const s of [0, 1]) triglyphs(m, s ? plane([E, 0, 0], [E, YF, 0]) : plane([-E, YF, 0], [-E, 0, 0]), [0.45, 2.1, 3.7].map((u) => (s ? u : YF - u)), 9.01, FZ, 0.66)
  for (let i = 0; i < 10; i++) { const u = E - 8.43 + (i + 0.5) * 1.686; block(m.E, F, u - 0.46, u + 0.46, 9.14, 10.16, 0, fine ? 0.04 : 0.08); if (fine) dancer(m.S, onPlane(F, u, 9.12, 0.08, 0.88), i) }
  // pediment, its roof running back to the raised middle
  const z = 10.9; lay(m.T, [[-E - 0.9, -0.9], [E + 0.9, -0.9], [E + 0.9, YF], [-E - 0.9, YF]], z + 0.0); pediment(m, F, 0, 2 * E, z, 13.75, 0.98, 10.2)
  // the triumph of the arts, left to right as in [A]: a bearded man lying, a breastplate with shield, a helmeted
  // figure and the veiled Art with sceptre and shield facing each other, a kneeling woman, a fan of palm, a woman lying
  const g = (x: number, s: number, t = 0) => fr(x, -0.06, z - 0.06, -90 + t, s)
  reclining(m.S, g(-4.1, 0.85), 1); seated(m.S, g(-1.25, 1.04, 50), 0); seated(m.S, g(0.45, 1.06, -40), 0); seated(m.S, g(1.72, 0.84, -50), 0); reclining(m.S, g(3.75, 0.88), -1)
  egg(m.S, g(0, 1), [0.72, 0.42, 0.42], [0.4, 0.1, 0.46], fine ? 8 : 6, fine ? 5 : 2); T(m.S, g(-2.35, 1), fine ? [[0.1, 0, 0], [0, 0.05, 0.45], [0.05, 0.05, 0.85], [0.1, 0.05, 1.0]] : [[0, 0, 0], [0, 0, 1]], fine ? [0.3, 0.3, 0.34, 0.12] : [0.35, 0.3], fine ? 8 : 4)
  if (fine) {
    egg(m.S, g(-2.95, 1), [0, -0.02, 0.46], [0.34, 0.1, 0.46], 8, 5); egg(m.S, g(-2.35, 1), [0.08, 0.05, 0.98], [0.22, 0.18, 0.2], 7, 4); T(m.S, g(-2.35, 1), [[0.3, 0.1, 0.8], [0.52, 0.2, 0.45], [0.3, 0.3, 0.2]], [0.14, 0.11, 0.08], 5); egg(m.S, g(-1.25, 1.04, 50), [0, 0.06, 1.64], [0.19, 0.25, 0.18], 7, 3); leaf(m.S, g(-1.25, 1.04, 50), [[0, -0.28, 1.5], [0, 0.2, 1.84], [0, -0.16, 1.92]], 0.09)
    T(m.S, g(0.45, 1.06, -40), [[0, -0.12, 1.68], [0, -0.22, 1.3], [0, -0.26, 0.5]], [0.17, 0.3, 0.42], 7); T(m.S, g(0, 1), [[0.25, 0.2, 1.1], [-0.08, 0.25, 1.05], [-0.16, 0.25, 1.35]], [0.1, 0.07, 0.05], 5)
    for (let i = 0; i < 6; i++) { const a = 1.0 + i * 0.27; T(m.S, g(2.72, 1), [[0, 0, 0.1], [0.45 * Math.cos(a), 0.02, 0.1 + 0.6 * Math.sin(a)], [0.62 * Math.cos(a), 0.05, 0.1 + 0.8 * Math.sin(a)]], [0.05, 0.1, 0.05], 4) }
    for (const [x, q] of [[-0.45, 0.24], [1.15, 0.26], [2.25, 0.24], [-1.95, 0.22]]) egg(m.S, g(x, 1), [0, 0.05, 0.12], [q, 0.16, 0.24], 6, 3)
  }
  // the group on top: a crowned woman with two children, a palmette before her
  const base = box4(-1.15, 1.15, -0.55, 1.1); m.T.loft([base.map((c) => [...c, 13.1] as V3), base.map((c) => [...c, 13.78] as V3)]); lay(m.T, base, 13.78)
  const f = fr(0, 0.45, 13.7, -90, 1.05); seated(m.S, f, 0); if (fine) { lathe(m.S, [0, 0.33], [[0.13, 15.5], [0.19, 15.66], [0, 15.6]], 7, true); T(m.S, f, [[0, 0.5, 0.0], [0, 0.3, 0.5], [0, 0.1, 0.9]], [0.75, 0.6, 0.35], 8) }
  for (const s of [-1, 1]) { const c = fr(s * 0.82, 0.3, 13.72, -90 + s * 25, 0.58); seated(m.S, c, -s) }
  const H = plane([-1, -0.62, 0], [1, -0.62, 0]), pal: P2[] = Array.from({ length: 9 }, (_, i) => { const a = (i * Math.PI) / 8, r = i % 2 ? 0.42 : 0.5; return [1 + r * Math.cos(a), 13.84 + r * 1.2 * Math.sin(a)] }); plate(m.T, H, fine ? pal : pal.filter((_, i) => i % 2 === 0), -0.15, 0.1)
  if (fine) for (let i = 1; i < 8; i++) { const a = (i * Math.PI) / 8; tube(m.S, [on(H, 1, 13.86, 0.12), on(H, 1 + 0.42 * Math.cos(a), 13.84 + 0.5 * Math.sin(a), 0.14)], [0.03, 0.07], 4) }
  for (const s of [-1, 1]) { const c = fr(s * 9.3, -0.2, 11.15, -90, 0.62); egg(m.S, c, [0, 0, 0.35], [0.45, 0.7, 0.42]); egg(m.S, c, [-s * 0.1, 0.45, 0.85], [0.3, 0.32, 0.34]); T(m.S, c, [[s * 0.3, -0.3, 0.4], [s * 0.55, -0.1, 0.95], [s * 0.3, 0.1, 1.3]], [0.16, 0.12, 0.04], fine ? 5 : 3) }
}

/** The broad flight, its blocks and lions. */
function stair(m: M) {
  const K = m.K, W = 8.55, n = fine ? 23 : 8, y0 = -0.1, run = 6.9, drop = 3.9, t = run / n
  lay(K, [[-9.3, y0], [9.3, y0], [9.3, YF + 0.36], [-9.3, YF + 0.36]], 0.0); for (const s of [-1, 1]) { const P = s < 0 ? plane([-9.3, YF, 0], [-9.3, y0, 0]) : plane([9.3, y0, 0], [9.3, YF, 0]); K.quad(on(P, 0, FOOT), on(P, YF - y0, FOOT), on(P, YF - y0, 0), on(P, 0, 0)) }
  for (let i = 0; i < n; i++) { const z = -(drop * (i + 1)) / n, z1 = -(drop * i) / n, ya = y0 - t * i, yb = ya - t; (fine ? m.E : K).quad([-W, ya, z], [W, ya, z], [W, ya, z1], [-W, ya, z1]); K.quad([-W, yb, z], [W, yb, z], [W, ya, z], [-W, ya, z]) }
  const yb = y0 - run, e = -6.1; K.quad([-W, yb, FOOT], [W, yb, FOOT], [W, yb, -drop], [-W, yb, -drop])
  for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const ya = y0 - t * i, yy = ya - t, z = -(drop * (i + 1)) / n; if (yy < e + 0.01) { const q = [[s * W, yy, FOOT], [s * W, Math.min(ya, e), FOOT], [s * W, Math.min(ya, e), z], [s * W, yy, z]] as [V3, V3, V3, V3]; s > 0 ? K.quad(...q) : K.quad(q[1], q[0], q[3], q[2]) } }
  for (const s of [-1, 1]) { // the blocks
    const b = s < 0 ? box4(-11.2, -W, e, y0) : box4(W, 11.2, e, y0), r = (o: number, z: number): V3[] => b.map(([x, y], i) => [x + (i === 0 || i === 3 ? -o : o), y + (i < 2 ? -o : o), z] as V3)
    K.loft([r(0, FOOT), r(0, REAL)]); m.W.loft(fine ? [r(0, REAL), r(0, -0.35), r(0.06, -0.3), r(0.06, -0.08), r(0, -0.02)] : [r(0, REAL), r(0, -0.02)]); lay(m.W, b, -0.02)
    const c = box4(s * 9.87 - 1.0, s * 9.87 + 1.0, -5.6, -2.2); m.S.loft([c.map((q) => [...q, -0.04] as V3), c.map((q) => [...q, 0.14] as V3)]); lay(m.S, c, 0.14); lion(m.S, fr(s * 9.87, -3.95, 0.12, -90 + s * 22, 1.03), s)
  }
}

/** The galleries between the front and rear blocks, with an upper row of windows, and the raised middle. */
function middle(m: M) {
  const ys = [18.55, 21.55, 24.55, 27.5, 30.5]
  for (const s of [-1, 1]) {
    const P = s < 0 ? plane([-XM, YR, 0], [-XM, YB, 0]) : plane([XM, YB, 0], [XM, YR, 0]), L = YR - YB, u = (y: number) => (s < 0 ? YR - y : y - YB), line: P2[] = s < 0 ? [[-XM, YR], [-XM, YB]] : [[XM, YB], [XM, YR]]
    plinth(m, line, false, false); face(m, P, 0, L, 0, 7.6, ys.map((y) => ({ u: u(y), w: 1.2, a: 1.25, b: 4.6 }))); face(m, P, -0.6, L + 0.6, 7.6, 12.0, ys.map((y) => ({ u: u(y), w: 1.1, a: 8.2, b: 10.95 })))
    sweep(m.T, line, fine ? [[0, 7.5], [0.1, 7.56], [0.14, 7.7], [0.32, 7.78], [0.36, 8.02], [0, 8.1]] : [[0, 7.5], [0.34, 7.76], [0, 8.1]], false, false); crown(m, s < 0 ? [[-XM, YR + 0.6], [-XM, YB - 0.6]] : [[XM, YB - 0.6], [XM, YR + 0.6]], cornice(11.98, 0.75)); meander(m, P, 1.2, L - 1.2, 6.25, 6.9)
    for (const e of [-1, 0, 1, 2, 3, 4]) { const y = ys[0] + 1.5 + e * 2.98; block(m.W, P, u(y) - 0.62, u(y) + 0.62, 8.1, 11.05, 0, 0.14, false); block(m.T, P, u(y) - 0.7, u(y) + 0.7, 10.95, 11.15, 0, 0.22); if (fine) egg(m.T, onPlane(P, u(y), 11.6, 0), [0, 0, 0], [0.2, 0.07, 0.2], 8, 2) }
    if (fine) { block(m.T, P, 0, L, 11.18, 11.3, 0, 0.1); for (let z = 0.75; z < 6; z += 0.75) if (z < 1.2 || z > 4.7) block(m.T, P, 0.4, L - 0.4, z, z + 0.05, 0, 0.06, true); for (const e of [0.5, L - 0.5]) { block(m.R, P, e - 0.07, e + 0.07, FOOT, 11.9, 0.38, 0.52, false); block(m.R, P, e - 0.17, e + 0.17, 11.7, 12.05, 0.25, 0.58) } }
  }
  const z = TOP + 0.02, b = box4(-10.25, 10.25, 9.9, 33), a = box4(-10.25, 10.25, 9.9, 33); const y0 = YB - 0.9, y1 = YR + 0.9, e = XM + 0.1, sec: [number, number][] = [[-e, z], [-10.2, z + 0.7], [10.2, z + 0.7], [e, z]], end = (y: number, h?: number) => sec.map(([x, q]) => [x, y, h ?? q] as V3)
  // the low roof over the galleries, closed at both ends where it meets the front and rear roofs
  const A = end(y0), B = end(y1), A0 = end(y0, TOP - 0.3), B0 = end(y1, TOP - 0.3); for (let i = 0; i < 3; i++) { m.R.quad(A[i], A[i + 1], B[i + 1], B[i]); m.R.quad(A0[i], A0[i + 1], A[i + 1], A[i]); m.R.quad(B0[i + 1], B0[i], B[i], B[i + 1]) }
  sweep(m.W, a, [[0, 13], [0, 14.6]], true); crown(m, a, fine ? [[0, 14.6], [0.12, 14.68], [0.16, 14.84], [0.36, 14.9], [0.4, 15.2], [-0.1, 15.24]] : [[0, 14.6], [0.4, 14.9], [0.4, 15.2], [-0.1, 15.24]], true)
  const c = (o: number, h: number) => box4(-10.25 + o, 10.25 - o, 9.9 + o, 33 - o).map((q) => [...q, h] as V3); m.R.loft([c(0.05, 15.22), c(6, 16.4)]); m.R.cap(c(6, 16.4), true)
  // glass roofs over the front rooms, and the chimney left of the middle
  for (const s of [-1, 1]) { const r = box4(s * 13.7 - 2.9, s * 13.7 + 2.9, 6, 12.4).map((q) => [...q, TOP - 0.1] as V3), t = box4(s * 13.7 - 0.3, s * 13.7 + 0.3, 8.4, 10).map((q) => [...q, 15.4] as V3); m.R.loft([r, t]); m.R.cap(t, true); if (fine) for (let i = 0; i < 4; i++) tube(m.T, [r[i], t[i]], [0.08, 0.08], 4) }
  for (const [x, y] of [[-6.4, 12]]) { const r = (o: number, h: number) => box4(x - 0.55 - o, x + 0.55 + o, y - 0.35 - o, y + 0.35 + o).map((q) => [...q, h] as V3); m.W.loft([r(0, 15), r(0, 16.75)]); m.W.cap(r(0.1, 16.75), false); m.W.loft([r(0.1, 16.75), r(0.1, 16.95)]); m.W.cap(r(0.1, 16.95), true) }
}

export function model(detail: boolean) {
  fine = detail; sculptor.detail(detail)
  const n = () => new Part(), W = n(), S = n(), K = n(), R = n(), GL = n(), D = n(), one = (p: Part) => (fine ? n() : p), m: M = { W, T: one(W), S, K, R, GL, D, F: one(W), B: one(W), E: one(S) }
  const P = [...new Set(Object.values(m))]; let was = 0
  for (const [k, f] of Object.entries({ front, portico, stair, middle, wings: (q: M) => { wing(q, YF, YB, true); wing(q, YR, YE, false); const r = plane([X, YE, 0], [-X, YE, 0]); face(q, r, 0, 2 * X, 0, CAP, []); for (const y of [YB, YR]) for (const s of [-1, 1]) { const a: P2 = [s * XM, y], b: P2 = [s * X, y]; face(q, (y === YB) === (s > 0) ? seg(b, a) : seg(a, b), 0, X - XM, 0, CAP, []) } } })) { f(m); const t = P.reduce((a, p) => a + p.triangles, 0); if (process.env.PROF) console.log(k, t - was); was = t }
  for (const p of P) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i + 1] = Math.max(0, p.pos[i + 1] + LIFT); p.pos[i + 2] += 23 }
  // floodlights on the front; the sides catch a little, the rear nothing
  const wash = (k: number) => (p: V3, q: V3) => { const y = p[1] + 23, z = p[2] - LIFT; return k * (y > 16 ? 0.08 : 1) * Math.min(1, 0.1 + Math.max(0, -q[1]) * 0.95 + Math.abs(q[0]) * 0.3) * (z < -0.5 ? 0.45 : 1) }
  const list: { part: Part; material: MaterialSpec }[] = [{ part: W, material: { ...WALL, floodlight: wash(0.95) } }, { part: S, material: { ...SCULPT, floodlight: wash(1) } }, { part: K, material: { ...STONE, floodlight: wash(0.5) } }, { part: R, material: ROOF }, { part: GL, material: GLASS }, { part: D, material: { ...DOOR, floodlight: wash(0.6) } }]
  if (fine) list.push({ part: m.T, material: { ...TRIM, floodlight: wash(0.95) } }, { part: m.F, material: FRAME }, { part: m.B, material: { ...BED, floodlight: wash(0.8) } }, { part: m.E, material: { ...PLATE, floodlight: wash(1) } })
  return list
}

if (import.meta.main) for (const f of process.argv[2] ? [process.argv[2] === 'detail'] : [false, true]) {
  const parts = model(f).filter((p) => p.part.triangles), id = 'kyiv-national-art-museum', name = 'National Art Museum of Ukraine', tris = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = tris(), size = writeGlb(name, parts).length
  const add = closeUp(parts, roomFor(before, f ? 38000 : 6300, size, f ? 1.46e6 : 244000)), glb = writeGlb(name, parts)
  writeFileSync(join(import.meta.dir, `../models/${id}${f ? '.detail' : ''}.glb`), glb)
  console.log(`${id} ${f ? 'detail' : 'low'}: ${before} + ${add} triangles, ${(size / 1000).toFixed(0)} -> ${(glb.length / 1000).toFixed(0)} KB, ${parts.length} materials`)
}
