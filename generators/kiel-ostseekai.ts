/**
 * Ostseekai, Kiel: the cruise terminal in its two joined parts, with the long walkway and the shore power substation under its north end. Terminal 27 (2007), a rounded glass triangle; terminal 28 (2020, eins:eins architekten
 *   with Ladwig), two rounded storeys between champagne metal ribbons with a terrace on the lower one. Procedural geometry, CC0-1.0.
 *
 * Frame: x east, y north, z up, metres; z over 2.05 m NHN, the ground of the state's building model. FOOT becomes y = 0.
 *
 * Published: terminal 28 finished June 2020, two storeys, ribbon facade in champagne and dark grey metal, viewing terrace one third roofed.
 * Measured: plan from OSM, LoD2 and the orthophoto; roof heights from LoD2; the glazing grid, canopy, doors and sign of terminal 27 from two photos of
 *   2017; terminal 28's ribbons, glass, terrace, rails and link from a photo taken off a ship; the roof from that, a second one and the orthophoto.
 * Substation: plan and the 5.42 m of its low part from OSM and LoD2; the block's plan from the orthophoto, its height from counting equal bands in
 *   photos of 2021 (six and nine) and from its shadow. Its quay and north walls are in no open photo found; the same bands run on there.
 * Estimated: the walkway's section and height (its girder rests just over the substation's parapet in photos of 2021; eave 8.7 m, between that, 8.9, and its shadow, 8.5), the inner walls of
 *   the roofed terrace, the posts between walkway and substation, terminal 28's street side at the ground (hidden in every photo found), all depths.
 *
 * Left out: the public stair to the terrace (its place is in no open source found), the movable gangways with their round heads, a covered ramp
 *   beside the walkway's north end (seen only from above), ships, tents, fences, flags, bollards, quay equipment.
 *
 *   The substation's walls are perforated all over: left out, only the joints are drawn. Its coloured light discs change and are left out too.
 *
 * Night: the substation's badge and name are light displays in the 2021 photos (white-blue). The halls are lit from inside in the 2019 photos; nothing is floodlit. The port's badge on terminal 27 is a dark board here, blue and yellow in reality.
 *
 * Photos (Wikimedia Commons), for proportions, colours and the signs: the list is in the placement's references.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (DOP20, LoD2). Outline: OpenStreetMap contributors, ODbL. Ground: Mapterhorn.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'kiel-ostseekai', FOOT = -0.6
type P2 = [number, number]
type Place = (s: number, z: number, w: number) => V3
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** A convex polygon facing `out`. */
function poly(p: Part, q: V3[], out: V3) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const w = dot(c, out) < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < w.length; i++) if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) > 1e-6) p.tri(w[0], w[i], w[i + 1])
}
function body(p: Part, rings: V3[][], caps: [boolean, boolean] = [true, true]) {
  const n = rings[0].length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
    poly(p, q, sub(mid(q), mid([...rings[k], ...rings[k + 1]])))
  }
  const a = rings[0], b = rings[rings.length - 1]
  if (caps[0]) poly(p, a, sub(mid(a), mid(rings[1]))); if (caps[1]) poly(p, b, sub(mid(b), mid(rings[rings.length - 2])))
}
/** A block on a wall: open at the back, `back` closes it. */
const box = (p: Part, at: Place, s0: number, s1: number, z0: number, z1: number, w0: number, w1: number, back = false) => body(p, [w0, w1].map((w) => [at(s0, z0, w), at(s1, z0, w), at(s1, z1, w), at(s0, z1, w)]), [back, true])
/** A glazing bar: front and both flanks, its ends run into the frame. */
function bar(p: Part, at: Place, s0: number, s1: number, z0: number, z1: number, w0: number, w1: number) {
  const up = z1 - z0 > s1 - s0, q = (s: number, z: number, w: number) => at(s, z, w), n = sub(at(0, 0, 1), at(0, 0, 0))
  poly(p, [q(s0, z0, w1), q(s1, z0, w1), q(s1, z1, w1), q(s0, z1, w1)], n)
  for (const e of [0, 1]) if (up) { const s = e ? s1 : s0; poly(p, [q(s, z0, w0), q(s, z0, w1), q(s, z1, w1), q(s, z1, w0)], sub(at(e ? 1 : -1, 0, 0), at(0, 0, 0))) } else { const z = e ? z1 : z0; poly(p, [q(s0, z, w0), q(s1, z, w0), q(s1, z, w1), q(s0, z, w1)], [0, 0, e ? 1 : -1]) }
}
/** An upright or level square bar between two points. */
function beam(p: Part, a: V3, b: V3, r: number, h = r, caps: [boolean, boolean] = [false, false]) {
  const d = sub(b, a), l = len(d), u: V3 = [d[0] / l, d[1] / l, d[2] / l], s0 = Math.abs(u[2]) > 0.95 ? ([1, 0, 0] as V3) : ([-u[1], u[0], 0] as V3), k = Math.hypot(...s0), s: V3 = [s0[0] / k, s0[1] / k, s0[2] / k], t = cross(u, s)
  body(p, [a, b].map((c) => [[-r, -h], [r, -h], [r, h], [-r, h]].map(([x, y]) => plus(plus(c, s, x), t, y))), caps)
}
/** Triangles of a simple polygon that runs counter-clockwise. */
function ears(r: P2[]): number[][] {
  const o: number[][] = [], id = r.map((_, i) => i), ar = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (id.length > 3) {
    let best = -1, q = -1
    for (let i = 0; i < id.length; i++) {
      const [a, b, c] = [id[(i + id.length - 1) % id.length], id[i], id[(i + 1) % id.length]], A = r[a], B = r[b], C = r[c], s = ar(A, B, C)
      if (s <= 1e-9 || id.some((k) => k !== a && k !== b && k !== c && ar(A, B, r[k]) >= -1e-9 && ar(B, C, r[k]) >= -1e-9 && ar(C, A, r[k]) >= -1e-9)) continue
      const m = s / Math.max(Math.hypot(C[0] - A[0], C[1] - A[1]), Math.hypot(B[0] - A[0], B[1] - A[1]), Math.hypot(C[0] - B[0], C[1] - B[1])) ** 2
      if (m > q) { q = m; best = i }
    }
    if (best < 0) throw new Error('no ear left')
    o.push([id[(best + id.length - 1) % id.length], id[best], id[(best + 1) % id.length]]); id.splice(best, 1)
  }
  return [...o, id]
}
const cap = (p: Part, r: P2[], z: number, n: V3) => { for (const t of ears(r)) poly(p, t.map((i) => [...r[i], z] as V3), n) }
/** The walls of a plan between two heights, seen from outside (or from within). */
function fence(p: Part, r: P2[], z0: number, z1: number, inward = false, open = false) {
  for (let i = 0; i + (open ? 1 : 0) < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], k = inward ? -1 : 1; poly(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [(b[1] - a[1]) * k, (a[0] - b[0]) * k, 0]) }
}
const ringCap = (p: Part, a: P2[], b: P2[], z: number, n: V3, open = false) => { for (let i = 0; i + (open ? 1 : 0) < a.length; i++) { const j = (i + 1) % a.length; poly(p, [[...a[i], z], [...a[j], z], [...b[j], z], [...b[i], z]], n) } }
type Corner = [number, number, number]
const meet = (a: P2, u: P2, b: P2, v: P2): P2 => { const k = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return [a[0] + u[0] * k, a[1] + u[1] * k] }
/** A plan (counter-clockwise corners with radii) moved in by `d`, its corners rounded in `n` steps. */
function plan(c: Corner[], d: number, n: number): P2[] {
  const m = c.length, dir = c.map((a, i): P2 => { const b = c[(i + 1) % m], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] })
  return c.flatMap(([x, y, r], i) => {
    const u = dir[(i + m - 1) % m], v = dir[i], turn = u[0] * v[1] - u[1] * v[0], q = meet([x - u[1] * d, y + u[0] * d], u, [x - v[1] * d, y + v[0] * d], v)
    if (!r) return [q]
    const R = Math.max(0.2, turn > 0 ? r - d : r + d), t = (R * Math.abs(turn)) / (1 + u[0] * v[0] + u[1] * v[1]), s = turn > 0 ? 1 : -1, o: P2 = [q[0] - u[0] * t - u[1] * R * s, q[1] - u[1] * t + u[0] * R * s]
    const p0: P2 = [q[0] - u[0] * t, q[1] - u[1] * t], a = Math.atan2(p0[1] - o[1], p0[0] - o[0]), w = Math.asin(Math.max(-1, Math.min(1, turn))), sweep = u[0] * v[0] + u[1] * v[1] < 0 ? s * Math.PI - w : w
    return Array.from({ length: n + 1 }, (_, k): P2 => [o[0] + R * Math.cos(a + (sweep * k) / n), o[1] + R * Math.sin(a + (sweep * k) / n)])
  })
}
/** The axes of the wall from a to b (a plan's edge): s along it, w out of it. */
function face(a: P2, b: P2): { at: Place; l: number } { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { l, at: (s, z, w) => [a[0] + u[0] * s + u[1] * w, a[1] + u[1] * s - u[0] * w, z] } }
/** Bars every `step` along a plan's line, each turned with the wall. */
function along(r: P2[], step: number, f: (at: Place, i: number) => void, open = false) {
  const m = r.length - (open ? 1 : 0), L = r.map((a, i) => { const b = r[(i + 1) % r.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]) }).slice(0, m), sum = L.reduce((a, b) => a + b, 0), n = Math.round(sum / step)
  let k = 0, s = 0
  for (let i = 0; i < n; i++) { const x = ((i + 0.5) * sum) / n; while (x > s + L[k] && k < m - 1) { s += L[k]; k++ } const g = face(r[k], r[(k + 1) % r.length]); f((u, z, w) => g.at(x - s + u, z, w), i) }
}
const inside = (q: P2, r: P2[]) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > q[1] !== r[j][1] > q[1] && q[0] < ((r[j][0] - r[i][0]) * (q[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c }

/** Bold letters in strokes: O S T E K A I W L C M P R F. */
function words(p: Part, text: string, fine: boolean, depth: number, place: Place) {
  const n = fine ? 5 : 2, O = (q: Pen, open: boolean) => { q.moveTo([0.52, open ? 0.7 : 0.5]); if (open) q.cubicTo([0.5, 1], [0.1, 1], [0.1, 0.62], n).lineTo([0.1, 0.38]).cubicTo([0.1, 0], [0.5, 0], [0.52, 0.3], n); else q.lineTo([0.52, 0.66]).cubicTo([0.52, 1.0], [0.1, 1.0], [0.1, 0.66], n).lineTo([0.1, 0.34]).cubicTo([0.1, 0], [0.52, 0], [0.52, 0.34], n).lineTo([0.52, 0.5]) }
  const P = (q: Pen) => { q.moveTo([0.09, 0]).lineTo([0.09, 0.91]).lineTo([0.3, 0.91]).cubicTo([0.58, 0.91], [0.58, 0.42], [0.3, 0.42], n).lineTo([0.1, 0.42]) }
  const g: Record<string, [number, (q: Pen) => void]> = {
    O: [0.62, (q) => O(q, false)], C: [0.6, (q) => O(q, true)],
    S: [0.58, (q) => { q.moveTo([0.5, 0.74]).cubicTo([0.46, 1.0], [0.08, 0.98], [0.09, 0.72], n).cubicTo([0.1, 0.46], [0.5, 0.56], [0.5, 0.28], n).cubicTo([0.48, 0.02], [0.1, 0.0], [0.07, 0.26], n) }],
    T: [0.56, (q) => { q.moveTo([0, 0.91]).lineTo([0.56, 0.91]); q.moveTo([0.28, 0]).lineTo([0.28, 0.9]) }],
    E: [0.5, (q) => { q.moveTo([0.48, 0.91]).lineTo([0.09, 0.91]).lineTo([0.09, 0.09]).lineTo([0.48, 0.09]); q.moveTo([0.1, 0.5]).lineTo([0.44, 0.5]) }],
    F: [0.48, (q) => { q.moveTo([0.48, 0.91]).lineTo([0.09, 0.91]).lineTo([0.09, 0]); q.moveTo([0.1, 0.48]).lineTo([0.43, 0.48]) }],
    L: [0.46, (q) => { q.moveTo([0.09, 1]).lineTo([0.09, 0.09]).lineTo([0.46, 0.09]) }],
    K: [0.6, (q) => { q.moveTo([0.09, 0]).lineTo([0.09, 1]); q.moveTo([0.52, 0.98]).lineTo([0.14, 0.5]).lineTo([0.54, 0.02]) }],
    A: [0.66, (q) => { q.moveTo([0.08, 0]).lineTo([0.33, 0.94]).lineTo([0.58, 0]); q.moveTo([0.17, 0.26]).lineTo([0.49, 0.26]) }],
    I: [0.18, (q) => { q.moveTo([0.09, 0]).lineTo([0.09, 1]) }],
    W: [0.94, (q) => { q.moveTo([0.08, 1]).lineTo([0.26, 0.06]).lineTo([0.47, 0.92]).lineTo([0.68, 0.06]).lineTo([0.86, 1]) }],
    M: [0.76, (q) => { q.moveTo([0.09, 0]).lineTo([0.09, 0.94]).lineTo([0.38, 0.3]).lineTo([0.67, 0.94]).lineTo([0.67, 0]) }],
    P: [0.56, P], R: [0.58, (q) => { P(q); q.moveTo([0.3, 0.42]).lineTo([0.5, 0]) }],
  }
  const w = [...text].reduce((a, ch) => a + (ch === ' ' ? 0.3 : g[ch][0] + 0.11), -0.11); let x = 0
  for (const ch of text) { if (ch === ' ') { x += 0.3; continue } const q = new Pen(); g[ch][1](q); strokes(p, q.translate(x).paths, { width: 0.18, depth, back: depth > 0.2, place: (a, b, d) => place(a / w, b, d) }); x += g[ch][0] + 0.11 }
}

// ---- plans, metres from the anchor
const T27: P2[] = [[-8.6, -8.2], [-55.3, -36], [-57.9, -39.8], [-58.5, -43.5], [-57.5, -47.1], [-33.5, -86.5], [-31.7, -88.1], [-29.9, -88.4], [-27.4, -88], [-25.3, -86.4], [13.3, -11.7], [14.1, -10.1], [14, -7.2], [12.9, -4.3], [10.6, -2.1], [7.8, -0.9], [3.5, -1.4]]
const ROOF: Corner[] = [[-11.05, 10.2, 3], [32.1, 23.3, 5.5], [41.1, 41, 3.5], [-6.2, 66.05, 3], [-20.8, 41.8, 4]]
const UPPER: Corner[] = [[-11.05, 10.2, 3], [17.9, 19, 1.5], [22.6, 31.3, 0], [28.1, 42, 0], [37.6, 34.1, 0], [41.1, 41, 3.5], [-6.2, 66.05, 3], [-20.8, 41.8, 4]].map((c, i) => (i === 3 ? [27.3, 40.4, 0] : c) as Corner)
const LOWER: Corner[] = [[12.6, -10, 0], [14.05, -7.2, 0], [10.95, 16.2, 4.5], [32.75, 22.85, 6.5], [45.2, 47.4, 5], [2.2, 72, 1.6], [-1.6, 74, 0], [-6.9, 65.2, 0], [-20.8, 41.8, 4], [-7.25, -2.4, 3], [-9.4, -10.5, 0]]
const LINK: Corner[] = [[-9.6, -10.6, 0], [9, -4.4, 0], [7.8, -0.75, 0], [-3.4, 0.1, 2.2], [-6.4, 11.4, 2.2], [-1.5, 13.4, 0], [-2, 16, 0], [-12.75, 16, 0], [-7.25, -2.4, 3]]
const NORTH: Corner[] = [[-1.4, 60.8, 0], [-2.3, 65.9, 4], [7.4, 81.2, 0], [4, 83.3, 0], [-7.9, 64, 0], [-8, 61, 0]]
// the substation (LoD2, OSM) and its raised block (orthophoto), whose street walls run on from the lower ones
const YARD: Corner[] = [[68.4, 223.2, 2.2], [82.2, 205.7, 1.8], [99.8, 235.3, 1.8], [90.7, 241.2, 1.8]], TOWER: Corner[] = [YARD[0], [75.6, 214.07, 1.7], [84.4, 227.8, 1.7], [78.52, 231.37, 1.7]]
const WALL = 5.42, DECK = 4.95, ROW = 0.71, CROWN = 11.6
const EAVE = 9.2, TOP = 9.8, FLOOR = 6.22, BAND = 6.42, SOF = 4.35, SOFF = 8.75, RIM = 10.8, STRIP = 9.6
const GRID = [1.4, 2.8, 3.55, 4.95, 6.3, 7.75]

function terminal(fine: boolean) {
  const cham = new Part(), pale = new Part(), grey = new Part(), dark = new Part(), glass = new Part(), red = new Part(), light = new Part()
  const N = fine ? 10 : 3, slab = (p: Part, r: P2[], z0: number, z1: number, low = true, high = true) => { fence(p, r, z0, z1); if (low) cap(p, r, z0, DOWN); if (high) cap(p, r, z1, UP) }

  /** Raised letters; from afar only their faces. */
  const sign = (text: string, depth: number, place: Place, out: V3) => {
    if (fine) return words(pale, text, true, depth, place)
    const t = new Part(); words(t, text, false, depth, place)
    for (let i = 0; i < t.pos.length; i += 9) { const [a, b, c] = [0, 3, 6].map((k): V3 => [t.pos[i + k], -t.pos[i + k + 2], t.pos[i + k + 1]]), n = cross(sub(b, a), sub(c, a)); if (dot(n, out) > 0.9 * len(n)) pale.tri(a, b, c) }
  }

  // ---- terminal 27: a glazed triangle under a thin metal roof
  const wall = (i: number) => face(T27[i], T27[(i + 1) % T27.length])
  const n27 = T27.length, fills: Record<number, number> = { 0: 19, 4: 15, 9: 29 }
  for (let i = 0; i < n27; i++) {
    const { at, l } = wall(i), n = fills[i] ?? 1, w = l / n, joined = i >= 12
    const put = (p: Part, a: number, b: number, z0: number, z1: number) => poly(p, [at(a, z0, 0), at(b, z0, 0), at(b, z1, 0), at(a, z1, 0)], sub(at(0, 0, 1), at(0, 0, 0)))
    // the red walls inside show through the panes at the west corner
    if (i === 0) { const x = l - 5.5 * w; put(red, x, l, FOOT, 7.75); put(glass, 0, x, FOOT, EAVE + 0.1); put(glass, x, l, 7.75, EAVE + 0.1) }
    else if (i === 4) { const x = 6 * w; put(red, 0, x, FOOT, 4.95); put(glass, 0, x, 4.95, EAVE + 0.1); put(glass, x, l, FOOT, EAVE + 0.1) }
    else put(glass, 0, l, FOOT, EAVE + 0.1)
    // glazing bars
    const h = fine ? 0.045 : 0.07, lo = joined ? BAND - 0.3 : FOOT
    for (let k = 0; k < n; k++) if (fine || n === 1 || k % 2 === 0) bar(pale, at, k * w - h, k * w + h, lo, EAVE + 0.05, -0.05, 0.12)
    for (const z of GRID) if (z > lo && !(joined && z === 6.3) && (fine || z === 2.8 || z === 4.95 || z === 7.75)) { const q = z === 4.95 ? 0.13 : h; bar(pale, at, -0.03, l + 0.03, z - q, z + q, -0.05, 0.1) }
    // the pale parapet above the terrace
    if (i >= 12) box(pale, at, i === 12 ? 0 : -0.02, l + 0.02, BAND - 0.4, 7.1, 0, 0.18)
  }
  const out27 = plan(T27.map((e) => [...e, 0] as Corner), -0.2, 1)
  slab(pale, out27, EAVE, TOP, true, true)
  // the dark field with its greeting, vents, skylights
  const FIELD: P2[] = [[-33.5, -66.6], [-37.4, -66.3], [-36.1, -62.7], [-41.3, -58.2], [-49.4, -53.3], [-54, -46.8], [-52, -38], [-14, -15.6], [-10.4, -14.6], [-5.5, -18.2]]
  { const f = [...FIELD]; const ar = f.reduce((a, e, i) => { const b = f[(i + 1) % f.length]; return a + e[0] * b[1] - b[0] * e[1] }, 0); if (ar < 0) f.reverse(); slab(dark, f, TOP - 0.05, TOP + 0.1, false) }
  { const u: P2 = [0.46, 0.888]; for (const [t, a, w] of [['WELCOME TO', [-31.6, -44.6], 22.4], ['PORT OF KIEL', [-27.6, -46.6], 22.4]] as [string, P2, number][]) sign(t, 0.1, (s, v, d) => [a[0] + u[0] * s * w - u[1] * v * 1.95, a[1] + u[1] * s * w + u[0] * v * 1.95, TOP + 0.09 + d], UP) }
  const R = (x: number, y: number): P2 => [(x - 550) * 0.13, (650 - y) * 0.13], onField = (q: P2) => (inside(q, FIELD) ? TOP + 0.08 : TOP - 0.02)
  const CYL = [[470, 800], [545, 810], [568, 770], [500, 890], [460, 975], [415, 1050], [372, 1138], [335, 1215], [420, 890], [393, 950], [305, 1000], [350, 1025], [215, 1065], [302, 1115]].map(([x, y]) => R(x, y))
  const pole = (p: Part, c: P2, r: number, z0: number, z1: number, n: number, top = true) => { const q = Array.from({ length: n }, (_, i): P2 => [c[0] + r * Math.cos((2 * Math.PI * i) / n), c[1] + r * Math.sin((2 * Math.PI * i) / n)]); for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n], m = (e: P2): V3 => [(e[0] - c[0]) / r, (e[1] - c[1]) / r, 0]; p.tri([...a, z0], [...b, z0], [...b, z1], undefined, undefined, undefined, [m(a), m(b), m(b)]); p.tri([...a, z0], [...b, z1], [...a, z1], undefined, undefined, undefined, [m(a), m(b), m(a)]) } if (top) poly(p, q.map((e) => [...e, z1] as V3), UP) }
  CYL.forEach((c, i) => { if (!fine && i > 2) return; const z = onField(c); if (fine) { box(grey, (s, t, w) => [c[0] + s, c[1] + t, w], -0.5, 0.5, -0.5, 0.5, z, z + 0.45); pole(grey, c, 0.5, z + 0.44, z + 1.05, 16, false); pole(dark, c, 0.43, z + 1.04, z + 1.14, 16); pole(grey, c, 0.62, z + 1.13, z + 1.28, 16); { const q = Array.from({ length: 16 }, (_, k): V3 => [c[0] + 0.62 * Math.cos((Math.PI * k) / 8), c[1] + 0.62 * Math.sin((Math.PI * k) / 8), z + 1.13]); poly(grey, q, DOWN) } { const q = (r: number) => Array.from({ length: 16 }, (_, k): P2 => [c[0] + r * Math.cos((Math.PI * k) / 8), c[1] + r * Math.sin((Math.PI * k) / 8)]); ringCap(grey, q(0.5), q(0.4), z + 1.05, UP) } } else pole(grey, c, 0.55, z, z + 1.2, 6) })
  for (const [i, ss] of [[0, [6, 12, 18.5, 25, 31.5]], [4, [11, 17.5, 24, 30.5, 37]]] as [number, number[]][]) for (const s of fine ? ss : ss.filter((_, k) => k % 2 === 0)) { const { at } = wall(i), g: Place = (a, t, w) => at(s + a, w, t - 2.1); if (fine) box(grey, g, -0.45, 0.45, -0.45, 0.45, TOP - 0.02, TOP + 0.4); body(grey, [[0.5, fine ? 0.4 : -0.02], [0.72, 0.75]].map(([r, z]) => [g(-r, -r, TOP + z), g(r, -r, TOP + z), g(r, r, TOP + z), g(-r, r, TOP + z)]), [fine, true]) }
  for (const [x, y] of [[465, 1018], [367, 1200], [276, 1272]]) { const c = R(x, y), g: Place = (a, t, w) => [c[0] + 0.46 * a - 0.888 * t, c[1] + 0.888 * a + 0.46 * t, w]; box(grey, g, -1.35, 1.35, -1, 1, TOP - 0.02, TOP + 0.22); body(pale, [[1.2, 0.85, 0.22], [1.05, 0.7, 0.42], [0.6, 0.35, 0.55]].map(([a, b, z]) => [g(-a, -b, TOP + z), g(a, -b, TOP + z), g(a, b, TOP + z), g(-a, b, TOP + z)]), [false, true]) }

  // the glass canopies before both street fronts
  function canopy(i: number, s0: number, s1: number, d0: number, d1: number, z: number, posts: number) {
    const { at } = wall(i)
    if (fine) { const n = Math.round((s1 - s0) / 0.62); for (let k = 0; k < n; k++) { const s = s0 + ((k + 0.5) * (s1 - s0)) / n; body(pale, [d0, d1].map((d) => [[-0.24, -0.02], [0.22, 0.1], [0.24, 0.15], [-0.22, 0.03]].map(([a, b]) => at(s + a, z + b, d)))) } } else box(pale, (s, d, w) => at(s, w, d), s0, s1, d0, d1, z, z + 0.12, true)
    for (const d of fine ? [d0 + 0.35, d1 - 0.35] : [d1 - 0.35]) box(grey, (s, e, w) => at(s, w, e), s0, s1, d - 0.07, d + 0.07, z - 0.24, z - (fine ? 0.09 : -0.01), true)
    for (let k = 0; k < posts; k++) { const s = s0 + 0.3 + ((s1 - s0 - 0.6) * k) / (posts - 1), v = (a: number, d: number, y: number) => at(s + a, y, d); body(grey, [FOOT, z - 0.1].map((y) => [v(-0.1, d1 - 0.75, y), v(0.1, d1 - 0.75, y), v(0.1, d1 - 0.5, y), v(-0.1, d1 - 0.5, y)]), [false, true]); if (fine) body(grey, [0.02, d1].map((d) => [v(-0.06, d, z - 0.42), v(0.06, d, z - 0.42), v(0.06, d, z - 0.1), v(-0.06, d, z - 0.1)]), [true, true]) }
  }
  canopy(4, 3.16, 40.65, 0.5, 3.4, 4.3, 7); canopy(0, wall(0).l - 47.8, wall(0).l - 6.6, 0.5, 4, 4.4, 8)
  // doors: white frames standing out of the glass
  function doors(i: number, s: number, w = 2.3, h = 2.6) {
    const { at } = wall(i), d = 0.32; if (!fine) { box(pale, at, s, s + w, FOOT, h, 0, 0.2); for (const x of [s + 0.18, s + w / 2 + 0.06]) box(glass, at, x, x + w / 2 - 0.24, FOOT + 0.06, h - 0.18, 0.19, 0.27); return }
    for (const [a, b, z0, z1] of [[s, s + 0.14, FOOT, h], [s + w - 0.14, s + w, FOOT, h], [s + 0.14, s + w - 0.14, h - 0.16, h]]) box(pale, at, a, b, z0, z1, 0, d)
    box(glass, at, s + 0.13, s + w - 0.13, FOOT, h - 0.15, 0, 0.19); bar(pale, at, s + w / 2 - 0.07, s + w / 2 + 0.07, FOOT, h - 0.1, 0.17, 0.27)
    if (fine) for (const e of [-1, 1]) bar(dark, at, s + w / 2 + e * 0.2 - 0.025, s + w / 2 + e * 0.2 + 0.025, 0.9, 1.9, 0.17, 0.29)
  }
  for (const k of [4, 6, 8, 10]) doors(4, (k * wall(4).l) / 15 + 0.35); for (const k of [6, 9, 12]) doors(0, (k * wall(0).l) / 19 + 0.3)
  // the name and the port's badge beside the west corner
  function badge(at: Place, s: number, z: number, w: number, h: number) { box(dark, at, s, s + w, z, z + h, 0, 0.32); const c: P2 = [s + w / 2, z + h * 0.6], r = w * 0.4; petals(at, c, r, 0.31, 0.39); if (fine) words(pale, 'PORT OF KIEL', false, 0.07, (u, v, d) => at(s + 0.18 + u * (w - 0.36), z + 0.2 + v * 0.22, 0.31 + d)) }
  function petals(at: Place, c: P2, r: number, w0: number, w1: number, p = pale, flat = false) { const f = (k: number, a: number): P2 => [c[0] + r * k * Math.cos((a * Math.PI) / 180), c[1] + r * k * Math.sin((a * Math.PI) / 180)]; for (let k = 0; k < 5; k++) { const a = 54 + 72 * k; const g = (w: number) => [f(1, a - 25), f(1, a + 25), f(0.68, a + 32), f(0.36, a), f(0.68, a - 32)].map((q) => at(...q, w)); if (flat) poly(p, g(w1), sub(at(0, 0, 1), at(0, 0, 0))); else body(p, [w0, w1].map(g), [false, true]) } }
  { const a = wall(4).at, b = wall(0).at, l = wall(0).l; badge(a, 0.4, 5.1, 2.1, 2.9); badge(b, l - 14.1, 5.1, 2.1, 2.9); for (const [f, s] of [[a, 3.2], [b, l - 11.2]] as [Place, number][]) { sign('OSTSEEKAI', fine ? 0.24 : 0.06, (u, v, d) => f(s + u * 10 + v * 0.28, 5.12 + v * 1.4, (fine ? 0.2 : 0.14) + d), sub(f(0, 0, 1), f(0, 0, 0))); if (fine) for (const y of [5.47, 6.15]) bar(grey, f, s + 0.1, s + 10.1, y - 0.04, y + 0.04, 0.02, 0.21) } }
  // the steel stair on the quay side, from the upper floor's south door
  { const { at } = wall(9), s1 = 26, zt = 4.95, w0 = 0.55, w1 = 2.1, st = (s: number, z: number, w: number) => at(s, z, w), deck = (a: number, za: number, b: number, zb: number) => { body(grey, [[a, za], [b, zb]].map(([s, z]) => [st(s, z - 0.2, w0), st(s, z - 0.2, w1), st(s, z, w1), st(s, z, w0)])); for (const w of [w0 + 0.03, w1 - 0.03]) { for (const h of fine ? [0.35, 0.7, 1.05] : [1.05]) beam(grey, st(a, za + h, w), st(b, zb + h, w), 0.03); const n = Math.max(2, Math.round(Math.abs(b - a))); if (fine) for (let k = 0; k <= n; k++) { const s = a + ((b - a) * (k * 0.98 + 0.01)) / n * (n / n), z = za + ((zb - za) * (s - a)) / (b - a); beam(grey, st(s, z - 0.15, w), st(s, z + 1.06, w), 0.03) } } }
    box(grey, at, s1 - 2.4, s1, zt - 0.2, zt, 0, w0 + 0.02, true); deck(s1 - 2.6, zt, s1, zt); deck(s1 - 6.8, 2.5, s1 - 2.6, zt); deck(s1 - 8, 2.5, s1 - 6.8, 2.5); deck(s1 - 11.8, 0.3, s1 - 8, 2.5); box(grey, (s, z, w) => at(s, z, w), s1 - 11.8, s1 - 11.45, FOOT, 0.32, w0, w1, true); for (const s of [s1 - 0.3, s1 - 2.7, s1 - 7.4]) for (const w of [w0 + 0.12, w1 - 0.12]) { if (!fine && (w < 1 || s === s1 - 2.7)) continue; const z = s > s1 - 4 ? zt : 2.5; beam(grey, st(s, FOOT, w), st(s, z - 0.15, w), 0.09) }
    box(dark, at, s1 - 2, s1 - 0.8, zt, 7.1, 0, 0.16); box(dark, at, s1 + 6, s1 + 8.6, FOOT, 2.7, 0, 0.16) }

  // ---- terminal 28: dark glass between two metal ribbons
  const lowG = plan(LOWER, 0.4, N), lowO = plan(LOWER, 0, N), lowI = plan(LOWER, 0.32, N)
  fence(glass, lowG, FOOT, SOF + 0.05); fence(cham, lowO, SOF, BAND); ringCap(cham, lowO, lowG, SOF, DOWN); ringCap(cham, lowO, lowI, BAND, UP); fence(cham, lowI, FLOOR, BAND, true); cap(grey, lowI, FLOOR, UP)
  const up = fine ? 0.04 : 0.07
  along(lowG, fine ? 2.95 : 5.9, (at) => { const q = at(0, 0, 0.6); if (!inside([q[0], q[1]], T27)) bar(dark, at, -up, up, FOOT, SOF + 0.03, -0.05, 0.1) })
  { const q: P2[] = [[17.9, 19.2], [31.6, 23.4], [37.7, 34.4], [27.7, 40.8], [22.2, 31.5]]; body(dark, [FLOOR - 0.02, FLOOR + 0.07].map((z) => q.map((e) => [...e, z] as V3)), [false, true]) } // the paving under the roof lies in deep shade
  // the gate on the quay side
  { const e = plan(LOWER, 0.4, 1), k = LOWER.slice(0, 3).reduce((a, c) => a + (c[2] ? 2 : 1), 0) + 1, { at, l } = face(e[k], e[k + 1]); box(dark, at, l * 0.55, l * 0.55 + 4.2, FOOT, 3.7, 0, 0.17) }
  // upper storey and the two links
  const U = plan(UPPER, 0.45, N), KG = plan(LINK, 0.4, N), NG = plan(NORTH, 0.4, N), RO = plan(ROOF, 0, N), RI = plan(ROOF, 0.4, N)
  const clad = (r: P2[], hide: P2[][], step: number) => { fence(glass, r, FLOOR - 0.12, SOFF + 0.05); along(r, step, (at) => { const q = at(0, 0, 0.3); if (!hide.some((h) => inside([q[0], q[1]], h))) bar(dark, at, -up, up, FLOOR, SOFF + 0.03, -0.05, 0.1) }) }
  clad(U, [KG, NG], fine ? 1.5 : 6); clad(KG, [U, T27], fine ? 1.5 : 6); clad(NG, [U], fine ? 1.5 : 6)
  if (fine) for (const r of [U, KG, NG]) for (const [z0, z1] of [[FLOOR + 0.02, FLOOR + 0.14], [7.25, 7.31]]) for (let i = 0; i < r.length; i++) { const { at, l } = face(r[i], r[(i + 1) % r.length]); if (l > 0.02) bar(dark, at, 0, l, z0, z1, -0.05, 0.08) }
  fence(cham, RO, SOFF, RIM); cap(dark, RO, SOFF, DOWN); ringCap(cham, RO, RI, RIM, UP); fence(cham, RI, 10.3, RIM, true); cap(grey, RI, 10.3, UP)
  for (const L of [LINK, NORTH]) { const o = plan(L, 0, N), i = plan(L, 0.3, N); fence(cham, o, SOFF, STRIP); cap(dark, o, SOFF, DOWN); ringCap(cham, o, i, STRIP, UP); fence(cham, i, STRIP - 0.3, STRIP, true); cap(grey, i, STRIP - 0.3, UP) }
  // the north link's floor past the terrace, on dark posts
  { const o = plan(NORTH, 0, N); fence(cham, o, 5.4, FLOOR - 0.1); cap(dark, o, 5.4, DOWN); ringCap(cham, o, NG, FLOOR - 0.1, UP) }
  const post = (x: number, y: number, r: number, z1: number) => beam(dark, [x, y, FOOT], [x, y, z1], r)
  post(4.6, 78.9, 0.22, 5.45); post(2.6, 80.2, 0.22, 5.45)
  // where the new ground floor meets the old glass on the quay side
  beam(dark, [13.9, -7.2, FOOT], [13.9, -7.2, SOF + 0.1], 0.24, 0.24, [true, true])
  // metal joints
  if (fine) { for (const [r, a, b, s, hide] of [[lowO, SOF, BAND, 5.6, [T27]], [RO, SOFF, RIM, 5.4, [plan(LINK, 0, N), plan(NORTH, 0, N)]]] as [P2[], number, number, number, P2[][]][]) along(r, s, (at) => { const q = at(0, 0, 0.2); if (!hide.some((h) => inside([q[0], q[1]], h))) bar(grey, at, -0.02, 0.02, a + 0.02, b - 0.02, -0.02, 0.06) }) }
  // the terrace's railing
  { const r = plan(LOWER, 0.62, N), stop = LOWER.slice(0, 5).reduce((k, c) => k + (c[2] ? N + 1 : 1), 0), line: P2[] = r.slice(1, stop + 1 + Math.round(N * 0.7))
    line[0] = [13.2, -3.9]
    for (let i = 0; i + 1 < line.length; i++) { beam(dark, [...line[i], 7.4], [...line[i + 1], 7.4], 0.035); if (fine) beam(dark, [...line[i], 6.42], [...line[i + 1], 6.42], 0.02) }
    along(line, fine ? 0.42 : 9, (at, i) => { const h = fine ? (i % 8 ? 0.016 : 0.05) : 0.05; if (fine && i % 8) { bar(dark, at, -h, h, 6.42, 7.39, -h, h); bar(dark, (s, z, w) => at(-s, z, -w), -h, h, 6.42, 7.39, -h, h) } else beam(dark, at(0, FLOOR, 0), at(0, 7.42, 0), h) }, true) }
  if (fine) for (let k = 0; k < 6; k++) { const s = 6 + k * 4.4; beam(dark, [36.5 - s * 0.883, 47.6 + s * 0.469, FLOOR], [36.5 - s * 0.883, 47.6 + s * 0.469, FLOOR + 1], 0.06, 0.06, [false, true]) } // low lights before the glass
  // columns of the roofed terrace, the badge on its end wall
  for (const [x, y] of [[29.6, 24.6], [34.4, 31.6]]) beam(dark, [x, y, FLOOR], [x, y, SOFF], 0.2)
  if (fine) { const { at, l } = face([27.3, 40.4], [37.6, 34.1]); petals((s, z, w) => at(s, z, w - 0.45), [l * 0.3, 7.7], 0.55, -0.02, 0.17) }
  // on its roof
  for (const [x, y] of [[470, 347], [548, 245], [613, 278], [680, 312], [742, 348], [645, 380], [707, 410], [610, 440]]) { const c = R(x, y), g: Place = (a, t, w) => [c[0] + 0.883 * a + 0.469 * t, c[1] - 0.469 * a + 0.883 * t, w]; if (fine) box(dark, g, -0.7, 0.7, -0.7, 0.7, 10.28, 10.7); body(pale, (fine ? [[0.8, 10.66], [0.8, 10.82], [0.4, 10.92]] : [[0.8, 10.28], [0.8, 10.85]]).map(([r, z]) => [g(-r, -r, z), g(r, -r, z), g(r, r, z), g(-r, r, z)]), [fine, true]) }
  for (const [x, y] of [[499, 340], [508, 350], [497, 418], [510, 402]].slice(0, fine ? 4 : 2)) { const c = R(x, y); box(grey, (a, t, w) => [c[0] + a, c[1] + t, w], -0.5, 0.5, -0.35, 0.35, 10.28, 11) }

  // ---- the glazed passenger bridge from terminal 27, up to the movable gangway
  { const a: P2 = [11.27, -11.2], { at, l } = face([22.6, -17.2], a), W = 3.2, f: Place = (s, z, w) => at(s, z, w), g: Place = (s, z, w) => at(s, z, w) // s from its outer end to the building
    const ring = (s0: number, s1: number, d: number, z0: number, z1: number, p: Part, caps: [boolean, boolean]) => body(p, [s0, s1].map((s) => [f(s, z0, d), f(s, z0, -W - d), f(s, z1, -W - d), f(s, z1, d)]), caps)
    ring(0, l, 0, 5.3, 5.75, grey, [true, true]); ring(0.05, l, -0.1, 5.7, 8.5, glass, [true, false]); ring(-0.15, l, 0.12, 8.45, 8.7, pale, [true, true]); if (fine) for (let k = 0; k < 14; k++) ring(0.1 + k * (l / 18), 0.35 + k * (l / 18), 0.06, 8.65, 8.77, pale, [true, true])
    for (const q of [f, ((s, z, w) => f(l - s, z, -W - w)) as Place]) { for (let k = 0; k <= 5; k++) { const s = 0.2 + ((l - 0.4) * k) / 5; bar(grey, q, s - 0.05, s + 0.05, 5.7, 8.5, -0.15, 0.02) } if (fine) bar(grey, q, 0.2, l - 0.2, 6.75, 6.81, -0.15, 0) }
    for (const w of [-0.5, -W + 0.5]) { beam(grey, g(3.4, 5.35, w), g(1.7, FOOT, w), 0.16); beam(grey, g(4.2, 5.35, w), g(5.9, FOOT, w), 0.16) } }

  // ---- the long walkway to the north berth
  { const J: P2 = [3.4, 83.4], u: P2 = [0.521, 0.8535], W = 3.55, END = 172, q = (s: number, t: number, z: number): V3 => [J[0] + u[0] * s + u[1] * t, J[1] + u[1] * s - u[0] * t, z], roof = (t: number) => 8.7 - 0.09 * t, DK = 6.35, BAY = 15.92, LOW = 5.5, HEAD = 162.4
    const run = (p: Part, s0: number, s1: number, t0: number, t1: number, z0: (t: number) => number, z1: (t: number) => number, caps: [boolean, boolean] = [true, true]) => body(p, [s0, s1].map((s) => [q(s, t0, z0(t0)), q(s, t1, z0(t1)), q(s, t1, z1(t1)), q(s, t0, z1(t0))]), caps), k = (z: number) => () => z
    run(grey, 0, END, 0, W, k(5.95), k(DK)); run(grey, 0.1, END - 0.1, 0.3, W - 0.3, k(LOW), k(5.97)); run(glass, 0.05, END - 0.05, 0.14, W - 0.14, k(DK - 0.1), (t) => roof(t) - 0.15); run(grey, -0.1, END + 0.15, -0.22, W + 0.22, (t) => roof(t) - 0.2, (t) => roof(t) - 0.04); run(dark, 0, HEAD, -0.12, W + 0.12, (t) => roof(t) - 0.06, (t) => roof(t) + 0.06); run(pale, HEAD - 0.05, END + 0.25, -0.3, W + 0.4, (t) => roof(t) - 0.12, (t) => roof(t) + 0.12)
    for (let s = 2.35; s < END; s += fine ? BAY / 3 : BAY) for (const e of [0, 1]) { const f: Place = (a, z, w) => q(s + a, e ? W - 0.14 + w : 0.14 - w, z); bar(grey, f, -0.09, 0.09, DK - 0.05, roof(e * W) - 0.15, -0.03, 0.12) }
    if (fine) for (const e of [0, 1]) for (const z of [DK + 0.4, DK + 0.75, DK + 1.1]) { const f: Place = (a, y, w) => q(a, e ? W - 0.14 + w : 0.14 - w, y); bar(grey, f, 0.1, END - 0.1, z - 0.025, z + 0.025, -0.03, 0.07) }
    if (fine) for (let i = 0; i < 10; i++) run(pale, 2.27 + i * BAY, 2.43 + i * BAY, -0.3, W + 0.3, (t) => roof(t), (t) => roof(t) + 0.14)
    for (let i = 0; i <= 8; i++) { const s = 2.35 + i * BAY, h = 1.6, foot = (e: number, t: number) => q(s + e * h, t, FOOT)
      for (const e of [-1, 1]) for (const t of [0.2, W - 0.2]) beam(grey, foot(e, t), q(s + e * h, t, 6), 0.15)
      for (const t of fine ? [0.2, W - 0.2] : [W / 2]) for (const [z0, z1] of fine ? [[0, 2.6], [2.6, 5.35]] : [[0, 5.35]]) { if (fine) for (const e of [-1, 1]) beam(grey, q(s + e * h, t, z0 + 0.1), q(s, t, z1 - 0.1), 0.07, 0.07, [false, true]); else beam(grey, q(s - h, t, z0 + 0.1), q(s + h, t, z1), 0.09); if (fine) beam(grey, q(s - h, t, z1 - 0.1), q(s + h, t, z1 - 0.1), 0.08) }
      if (fine) for (const e of [-1, 1]) beam(grey, q(s + e * h, 0.2, 2.5), q(s + e * h, W - 0.2, 2.5), 0.07) }
    // a stair on its street side: down to the north, back again beside the first flight
    const flight = (t0: number, t1: number, l: [number, number][]) => l.slice(1).forEach(([b, zb], i) => { const [a, za] = l[i]; body(grey, [[a, za], [b, zb]].map(([s, z]) => [q(s, t0, z - 0.22), q(s, t1, z - 0.22), q(s, t1, z), q(s, t0, z)]))
      const n = Math.max(1, Math.round(Math.abs(b - a) / 1.2)); for (const t of t1 > 0 || !fine ? [t0 + 0.04] : [t0 + 0.04, t1 - 0.04]) { for (const h of fine ? [0.55, 1.05] : [1.05]) beam(grey, q(a, t, za + h), q(b, t, zb + h), 0.03); if (fine) for (let k = 0; k <= n; k++) { const f = 0.02 + (0.96 * k) / n; beam(grey, q(a + (b - a) * f, t, za + (zb - za) * f - 0.1), q(a + (b - a) * f, t, za + (zb - za) * f + 1.06), 0.025) } } })
    flight(-1.4, 0.03, [[18.6, DK - 0.02], [20, DK - 0.02], [25.2, 3.2], [26.8, 3.2]]); flight(-3, -1.55, [[26.8, 3.2], [25.2, 3.2], [20.4, 0.15]]); body(grey, [3, 3.14].map((z) => [q(25.2, -1.6, z), q(26.8, -1.6, z), q(26.8, -1.35, z), q(25.2, -1.35, z)]))
    body(grey, [FOOT, 0.17].map((z) => [q(20.1, -3, z), q(20.5, -3, z), q(20.5, -1.55, z), q(20.1, -1.55, z)]))
    for (const [s, t, z] of [[18.8, -1.25, DK - 0.1], [25.4, -2.8, 3.1], [26.6, -2.8, 3.1], [26.6, -0.1, 3.1]].slice(0, fine ? 4 : 2)) beam(grey, q(s, t, FOOT), q(s, t, z), 0.09)
    // over the substation it stands on short posts on the roof
    for (const s of [150.5, 164.9]) for (const t of fine ? [0.7, 2.5] : [1.6]) beam(grey, q(s, t, DECK - 0.02), q(s, t, LOW + 0.02), 0.12) }

  // ---- the shore power substation under the walkway's north end: perforated metal in level bands on a concrete plinth
  { const M = fine ? 8 : 2, out = plan(YARD, 0, M), inn = plan(YARD, 0.45, M), base = plan(YARD, 0.1, M), hi = plan(TOWER, 0, M), hin = plan(TOWER, 0.4, M), P = WALL - 6 * ROW
    fence(grey, base, FOOT, P + 0.02); fence(cham, out, P, WALL); ringCap(cham, out, base, P, DOWN); ringCap(cham, out, inn, WALL, UP); fence(cham, inn, DECK, WALL, true); cap(red, inn, DECK, UP)
    // the raised block carries on the two street walls
    const flush = (a: P2, b: P2) => [a, b].every((e) => out.some((c, i) => { const d = out[(i + 1) % out.length], l = Math.hypot(d[0] - c[0], d[1] - c[1]), x = ((e[0] - c[0]) * (d[0] - c[0]) + (e[1] - c[1]) * (d[1] - c[1])) / l; return x > -0.01 && x < l + 0.01 && Math.abs((e[0] - c[0]) * (d[1] - c[1]) - (e[1] - c[1]) * (d[0] - c[0])) / l < 0.02 }))
    for (let i = 0; i < hi.length; i++) { const a = hi[i], b = hi[(i + 1) % hi.length]; fence(cham, [a, b], flush(a, b) ? WALL : DECK - 0.02, CROWN, false, true) }
    ringCap(cham, hi, hin, CROWN, UP); fence(cham, hin, CROWN - 0.45, CROWN, true); cap(dark, hin, CROWN - 0.45, UP)
    // the white grid over the coolers, laid along the walkway
    { const o: P2 = [78, 222.5], u: P2 = [0.54, 0.8417], g = plan(TOWER, 0.35, 1), step = fine ? 0.72 : 3, h = fine ? 0.13 : 0.3
      for (const [d, z] of [[u, CROWN - 0.12], [[-u[1], u[0]] as P2, CROWN - 0.15]] as [P2, number][]) { const n: P2 = [-d[1], d[0]]; for (let k = -14; k <= 14; k++) { const c: P2 = [o[0] + n[0] * k * step, o[1] + n[1] * k * step]; let lo = -99, hh = 99
        for (let i = 0; i < g.length; i++) { const a = g[i], b = g[(i + 1) % g.length], m: P2 = [a[1] - b[1], b[0] - a[0]], v = m[0] * d[0] + m[1] * d[1], w = m[0] * (a[0] - c[0]) + m[1] * (a[1] - c[1]); if (Math.abs(v) < 1e-9) { if (w > 0) hh = -99 } else if (v > 0) lo = Math.max(lo, w / v); else hh = Math.min(hh, w / v) }
        if (hh - lo < 0.8) continue; const e = (s: number, a: number, w: number): V3 => [c[0] + d[0] * s + n[0] * a, c[1] + d[1] * s + n[1] * a, w]; poly(pale, [e(lo, -h, z), e(hh, -h, z), e(hh, h, z), e(lo, h, z)], UP); for (const a of [-h, h]) poly(pale, [e(lo, a, CROWN - 0.47), e(hh, a, CROWN - 0.47), e(hh, a, z), e(lo, a, z)], [n[0] * a, n[1] * a, 0]) } } }
    // joints between the bands, the upright ones staggered
    if (fine) for (const [r, z0, n] of [[out, P, 6], [hi, WALL, 12]] as [P2[], number, number][]) for (let k = 0; k <= n; k++) { const z = z0 + k * ROW; if (z > CROWN - 0.1 || (r === out && k === 6)) continue
      for (let i = 0; i < r.length; i++) { const { at, l } = face(r[i], r[(i + 1) % r.length]); bar(dark, at, 0, l, z - 0.025, z + 0.025, -0.09, 0.08) }
      along(r, 3.1, (at, i) => { if ((i + k) % 2 && !(r === hi && k === 3)) bar(dark, at, -0.02, 0.02, z + 0.02, Math.min(z + ROW, r === out ? WALL : CROWN) - 0.02, -0.09, 0.08) }) }
    // the port's badge and name, a light display behind the holes: a light here, pale by day
    for (const [a, b, s] of [[YARD[0], YARD[1], 5.2], [YARD[3], YARD[0], -5.6]] as [Corner, Corner, number][]) { const f = face([a[0], a[1]], [b[0], b[1]]), x = s > 0 ? s : f.l + s; petals(f.at, [x, 9.85], 1.35, -0.02, 0.16, light, !fine); if (fine) words(light, 'PORT OF KIEL', true, 0.17, (u, v, d) => f.at(x - 2.4 + u * 4.8, 7.65 + v * 0.5, d)) }
    // a light path from the block to the walkway, vents, lightning rods
    { const q: P2[] = [[82.35, 224.8], [81.4, 222.9], [87, 219.8], [88.2, 221.6]]; body(pale, [DECK - 0.02, DECK + 0.09].map((z) => q.map((e) => [...e, z] as V3)), [false, true]) }
    if (fine) for (const [x, y] of [[685, 455], [875, 297], [995, 370], [1103, 437], [475, 1030]]) pole(pale, [79.9 + (390 + x / 3 - 550) * 0.0818, 215 + (550 - 170 - y / 3) * 0.0818], 0.22, DECK - 0.02, DECK + 0.35, 10)
    const rod = (x: number, y: number, z: number, h: number) => { beam(grey, [x, y, z], [x, y, z + h], fine ? 0.045 : 0.06, fine ? 0.045 : 0.06, [false, fine]); if (fine) beam(grey, [x, y, z + h - 0.05], [x, y, z + h * 1.7], 0.018, 0.018, [false, true]) }
    { const c = plan(TOWER, 0.2, 2); for (let i = 0; i < 4; i++) rod(...c[i * 3 + 1], CROWN - 0.02, 1.35) } }

  for (const p of [cham, pale, grey, dark, glass, red, light]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] - FOOT) // slanting feet end level
  return [
    { part: cham, material: finish('ostseekai-champagne', 0xb3afa6, 0.55) as MaterialSpec },
    { part: pale, material: finish('ostseekai-pale', 0xdcddda, 0.65) as MaterialSpec },
    { part: grey, material: finish('ostseekai-grey', 0x95989c, 0.8) as MaterialSpec },
    { part: dark, material: finish('ostseekai-dark', 0x3d434d, 0.7) as MaterialSpec },
    { part: glass, material: { ...PALETTE.window, color: 0x486169 } as MaterialSpec },
    { part: red, material: finish('ostseekai-red', 0x7a5c52, 0.9) as MaterialSpec },
    { part: light, material: { name: 'neon-lantern-display', color: 0xdfe6f0, roughness: 0.6 } as MaterialSpec },
  ].filter((e) => e.part.triangles)
}

for (const fine of [false, true]) {
  const parts = terminal(fine), lim = fine ? [40000, 1.5e6] : [5000, 249000]
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0), bytes = writeGlb(ID, parts).length, add = tris < lim[0] ? closeUp(parts, roomFor(tris, lim[0], bytes, lim[1])) : 0
  const o = writeGlb(ID, parts); writeFileSync(`models/${ID}${fine ? '.detail' : ''}.glb`, o)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', o.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
}
