/**
 * U-Boot-Ehrenmal Moeltenort, Heikendorf (1930, rebuilt 1938): original procedural geometry, CC0-1.0.
 *
 * Frame: x along the shore to the north-east, y towards the fjord (the front), z up, metres; the pillar's middle is the origin and
 *   model north points to bearing 307.9. z = 0 is 3.35 m above the sea, 0.4 m below the paved forecourt.
 *
 * One model, because everything joins above ground: low walls run from the pillar to both halls, and the walls of the memorial
 *   passage run in a horseshoe from hall to hall (1977 and 2006 photos, state orthophoto, OSM walls way/336066136 and 336066137).
 * Published: pillar 15.30 m, eagle 4.80 m (de.wikipedia; OSM 15.3 and 20.1 m); 115 bronze tablets (105 drawn, at their real spacing); bronze eagle recast in 2001.
 * Measured: plan of halls and roof heights from the state LoD2 model, the horseshoe from OSM and DOP20, ground levels from DGM1. The
 *   pillar's plan, 4.75 x 2.95 m with a rib 0.45 m deep behind it, from two oblique photos (2011, 2014) solved together (OSM draws 3.5 x 3.4 m); the rib from the side view and the orthophoto; its head, emblem and eagle from
 *   Darkone's front view and W. Bulach's side view, scaled by the published heights.
 * Estimated: the passage walls' height (2.0 m, from the orthophoto's shadow and the size of the tablets), the stone-roofed bays along
 *   its inner side (their slabs show in the orthophoto, one pier in two photos), the halls' openings to the passage. No photo shows
 *   an opening on the halls' outer sides or front, so none is drawn. The eagle's feathers are simplified to broad plates.
 * Sunken passage: the real floor lies up to 0.7 m below the lawn; the map's terrain has smoothed most of that away.
 *   The low walls and the halls' floors are drawn up to 0.5 m high, so that they clear the drawn ground behind them.
 * The emblem is the present one, a wreath with a submarine, as in the photos of 2015; the eagle is the plain bird of the photos.
 * Night: the pillar is floodlit from the front, inferred from the two floodlight masts in the photos of 2017.
 * Left out: flags, notice boards, lamp masts, anchor, benches and flower tubs; the bed's planting; a small arched niche on the south hall.
 *
 * Photos (Wikimedia Commons), for proportions and colours only; the full list is in the placement's references:
 *   U-Boot-Ehrenmal Moeltenort 1, 2, 3, 5 - Darkone, CC BY-SA 2.5; 00 4276 U-Boot-Ehrenmal - W. Bulach, CC BY-SA 4.0
 *   U-Boot-Ehrenmal Moeltenort.JPG - Andree Stephan, CC BY 3.0; U-Boot Ehrenmal Moeltenort msu2017-9544 - Matthias Suessen, CC BY-SA 4.0
 *   2017-03-18 U-Boot-Ehrenmal Kiel-Moeltenort - Eduard47, CC BY-SA 4.0; Heikendorf U-Boot Ehrenmal 2015 series - Holger.Ellgaard, CC BY-SA 4.0
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (LoD2, DGM1, DOP20).
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type P2 = [number, number]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
/** The same "random" stone every time. */
const chance = (...n: number[]) => { const s = Math.sin(n.reduce((a, b, i) => a + b * [12.9898, 78.233, 37.719, 4.581][i], 1.7)) * 43758.5453; return s - Math.floor(s) }
function face(p: Part, q: V3[], out: V3, n?: V3[]) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const f = dot(c, out) < 0, w = f ? [...q].reverse() : q, m = n && (f ? [...n].reverse() : n)
  for (let i = 1; i + 1 < w.length; i++) {
    if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) < 1e-7) continue
    p.tri(w[0], w[i], w[i + 1], undefined, undefined, undefined, m && [m[0], m[i], m[i + 1]])
  }
}
/** Rings joined to one closed, faceted (or rounded) body. */
function body(p: Part, rings: V3[][], soft = false) {
  const n = rings[0].length, C = rings.map(mid)
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]], c = mix(C[k], C[k + 1], 0.5), o = (r: number, e: number) => unit(sub(rings[r][e], C[r]))
    face(p, q, sub(mid(q), c), soft ? [o(k, i), o(k, j), o(k + 1, j), o(k + 1, i)] : undefined)
  }
  face(p, rings[0], sub(C[0], C[1])); face(p, rings[rings.length - 1], sub(C[C.length - 1], C[C.length - 2]))
}
function rod(p: Part, a: V3, b: V3, r: number, r2 = r, n = 4) {
  const d = unit(sub(b, a)), u = unit(cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), w = cross(d, u)
  const ring = (o: V3, q: number) => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) / n) * 2 * Math.PI; return plus(plus(o, u, Math.cos(t) * q), w, Math.sin(t) * q) })
  body(p, [ring(a, r), ring(b, r2)])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]; body(p, [r(z0), r(z1)])
}
/** A flat plate of any convex outline, `t` thick along `n`. */
function plate(p: Part, q: V3[], n: V3, t: number) { body(p, [q.map((e) => plus(e, n, -t / 2)), q.map((e) => plus(e, n, t / 2))]) }
/** A rough-faced stone on a wall: its corner on the wall, along and up, and how far it stands out. */
function stone(p: Part, o: V3, along: V3, w: number, h: number, out: V3, d: number, slope = 0.05) {
  const at = (u: number, v: number, k: number): V3 => plus(plus(plus(o, along, u), [0, 0, 1], v), out, k)
  const a = [at(0, 0, 0), at(w, 0, 0), at(w, h, 0), at(0, h, 0)], b = [at(slope, slope, d), at(w - slope, slope, d), at(w - slope, h - slope, d), at(slope, h - slope, d)]
  face(p, b, out); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, q = [a[i], a[j], b[j], b[i]]; face(p, q, plus(sub(mid(q), at(w / 2, h / 2, 0)), out, 0.02)) }
}
/** The four walls of a rectangle, each with its left corner (seen from outside), direction, length and outward normal. */
const sides = (x0: number, x1: number, y0: number, y1: number): { o: P2; a: V3; l: number; n: V3 }[] => [
  { o: [x1, y1], a: [-1, 0, 0], l: x1 - x0, n: [0, 1, 0] }, { o: [x0, y1], a: [0, -1, 0], l: y1 - y0, n: [-1, 0, 0] },
  { o: [x0, y0], a: [1, 0, 0], l: x1 - x0, n: [0, -1, 0] }, { o: [x1, y0], a: [0, 1, 0], l: y1 - y0, n: [1, 0, 0] },
]
const rect = (x0: number, x1: number, y0: number, y1: number, z: number, d = 0): V3[] => [[x0 - d, y0 - d, z], [x1 + d, y0 - d, z], [x1 + d, y1 + d, z], [x0 - d, y1 + d, z]]

// ---- the horseshoe: two straight ends behind the halls and a half circle, all measured from its middle line
const HY = -6.2, BACK = -1.1
type Way = { c: P2; n: P2 }[]
const horseshoe = (n: number): Way => [
  { c: [0, BACK + 0.15], n: [-1, 0] }, ...Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI + (i / n) * Math.PI; return { c: [0, HY] as P2, n: [Math.cos(t), Math.sin(t)] as P2 } }), { c: [0, BACK + 0.15], n: [1, 0] }]
const on = (w: Way[number], r: number, z: number): V3 => [w.c[0] + w.n[0] * r, w.c[1] + w.n[1] * r, z]
/** A cross-section, listed all round as [radius, height], drawn along the way, smooth along its length. */
function sweep(p: Part, way: Way, prof: P2[], skip: number[] = []) {
  const c: P2 = [prof.reduce((s, e) => s + e[0], 0) / prof.length, prof.reduce((s, e) => s + e[1], 0) / prof.length]
  for (let i = 0; i + 1 < way.length; i++) for (let k = 0; k < prof.length; k++) {
    if (skip.includes(k)) continue
    const a = prof[k], b = prof[(k + 1) % prof.length]; let e: P2 = [b[1] - a[1], a[0] - b[0]]; if (e[0] * ((a[0] + b[0]) / 2 - c[0]) + e[1] * ((a[1] + b[1]) / 2 - c[1]) < 0) e = [-e[0], -e[1]]
    const l = Math.hypot(...e), n = (w: Way[number]): V3 => [(w.n[0] * e[0]) / l, (w.n[1] * e[0]) / l, e[1] / l], u = way[i], v = way[i + 1]
    face(p, [on(u, ...a), on(v, ...a), on(v, ...b), on(u, ...b)], unit(plus(n(u), n(v))), [n(u), n(v), n(v), n(u)])
  }
  for (const [e, f] of [[0, 1], [way.length - 1, way.length - 2]]) { const q = prof.map((k) => on(way[e], ...k)); face(p, q, sub(mid(q), mid(prof.map((k) => on(way[f], ...k))))) }
}

function eagle(p: Part, fine: boolean) {
  // Heights above the plinth's top; x to the bird's left (its head is turned that way), y forward.
  const Z = 16.03, n = fine ? 16 : 7, V = (x: number, y: number, z: number): V3 => [x, y + 0.65, Z + z]
  const oval = (x: number, y: number, z: number, rx: number, ry: number, m = n, rough = 0, k = 0, turn = 0): V3[] => Array.from({ length: m }, (_, i) => {
    const t = ((i + (rough ? (k % 2) / 2 : 0)) / m) * 2 * Math.PI, q = 1 + rough * (chance(i, k, 3) - 0.4), a = Math.cos(t) * rx * q, b = Math.sin(t) * ry * q
    return V(x + a * Math.cos(turn) - b * Math.sin(turn), y + a * Math.sin(turn) + b * Math.cos(turn), z)
  })
  // the ball it stands on
  body(p, [[0.6, -0.02], [0.6, 0.1], [0.52, 0.27], [0.36, 0.39], [0.14, 0.44]].map(([r, z]) => oval(0, 0, z, r, r)), true)
  // body, neck and head: a rough skin of feathers
  const spine: [number, number, number, number, number][] = [
    [0, -0.12, 0.98, 0.3, 0.26], [0, -0.1, 1.2, 0.46, 0.4], [0, 0, 1.5, 0.55, 0.41], [0, 0.13, 1.85, 0.6, 0.43], [0, 0.27, 2.2, 0.6, 0.42], [0, 0.4, 2.5, 0.5, 0.42], [0.02, 0.54, 2.75, 0.37, 0.35], [0.03, 0.62, 3.0, 0.32, 0.31], [0.06, 0.66, 3.22, 0.33, 0.3], [0.08, 0.66, 3.4, 0.31, 0.27], [0.08, 0.64, 3.52, 0.2, 0.18], [0.08, 0.63, 3.56, 0.06, 0.06]]
  const full = fine ? spine.flatMap((s, i) => (i + 1 < spine.length && i < 9 ? [s, s.map((v, k) => (v + spine[i + 1][k]) / 2) as typeof s] : [s])) : spine
  body(p, full.map(([x, y, z, a, b], k) => oval(x, y, z, a, b, n, fine ? 0.24 : 0, k)))
  // beak, open, and brow; the head looks to the bird's left and a little forward
  const h: V3 = unit([0.93, 0.37, 0]), s: V3 = [-h[1], h[0], 0], q = (f: number, z: number, w: number): V3[] => [plus(plus(V(0.08, 0.66, z), h, f), s, w), plus(plus(V(0.08, 0.66, z), h, f), s, -w)]
  const wedge = (a: [number, number, number], b: [number, number, number], t: number) => { const A = q(...a), B = q(...b), up = (v: V3[], d: number) => v.map((e) => plus(e, [0, 0, 1], d)); body(p, [[A[0], A[1], up(A, t)[1], up(A, t)[0]], [B[0], B[1], up(B, t * 0.7)[1], up(B, t * 0.7)[0]]]) }
  wedge([0.2, 3.22, 0.13], [0.52, 3.27, 0.09], 0.17); wedge([0.5, 3.27, 0.09], [0.66, 3.14, 0.045], 0.13); wedge([0.63, 3.14, 0.045], [0.66, 2.98, 0.015], 0.09); wedge([0.2, 3.06, 0.11], [0.5, 3.02, 0.05], 0.07)
  if (fine) for (const e of [-1, 1]) rod(p, plus(plus(V(0.08, 0.66, 3.4), h, 0.02), s, e * 0.2), plus(plus(V(0.08, 0.66, 3.37), h, 0.33), s, e * 0.13), 0.075, 0.04, 5)
  // legs in feathers, feet and claws on the ball
  for (const e of [-1, 1]) {
    const m = fine ? 10 : 6
    body(p, [[0.3, 0.22, 0.45, 0.13, 0.14], [0.29, 0.2, 0.62, 0.17, 0.18], [0.28, 0.16, 0.85, 0.23, 0.25], [0.25, 0.1, 1.15, 0.28, 0.3], [0.2, 0.05, 1.5, 0.28, 0.3]].map(([x, y, z, a, b], k) => oval(e * x, y, z, a, b, m, fine ? 0.2 : 0, k)))
    for (const t of fine ? [-0.7, 0, 0.7, 3.1] : [-0.5, 0.5]) { const d: V3 = [Math.sin(t), Math.cos(t), 0], a = V(e * 0.3, 0.22, 0.46), b = plus(V(e * 0.3, 0.22, 0.4), d, 0.24); rod(p, a, b, 0.07, 0.06, fine ? 6 : 4); rod(p, b, plus(V(e * 0.3, 0.22, 0.2), d, 0.32), 0.06, 0.02, fine ? 6 : 4) }
  }
  // tail, spread to the bird's right
  for (let i = 0; i < (fine ? 7 : 4); i++) {
    const t = i / (fine ? 6 : 3), a = V(-0.05 - 0.1 * t, -0.32, 1.55 - 0.04 * i), b = V(-0.02 - 0.95 * t, -1.35 + 0.35 * t, 0.86 - 0.06 * t), d = unit(sub(b, a)), w = unit(cross(d, unit([0.35, -0.35, 0.87]))), nn = unit(cross(w, d)), wd = fine ? 0.12 : 0.18
    plate(p, [plus(a, w, wd * 0.7), plus(a, w, -wd * 0.7), plus(mix(a, b, 0.88), w, -wd), plus(b, w, -wd * 0.4), plus(b, w, wd * 0.4), plus(mix(a, b, 0.88), w, wd)], unit(plus(nn, w, 0.3)), 0.07)
  }
  // wings: feathers fan out from the arm; each lies over the next, so their edges show
  const wing = (shoulder: V3, elbow: V3, wrist: V3, tips: V3[], sx: number) => {
    const bone = (t: number) => (t < 0.45 ? mix(shoulder, elbow, t / 0.45) : mix(elbow, wrist, (t - 0.45) / 0.55)), N = fine ? 15 : 7, F = (u: number) => { const k = u * (tips.length - 1), i = Math.min(tips.length - 2, Math.floor(k)); return mix(tips[i], tips[i + 1], k - i) }
    const feather = (u: number, du: number, long: number, lift: number, t: number) => {
      const r = bone(Math.max(0, 1 - Math.pow(Math.max(0, u - 0.12) / 0.88, 0.9))), g = (v: number) => mix(r, F(Math.min(1, Math.max(0, v))), long), a = g(u - du), b = g(u + du), c = g(u), ax = unit(sub(c, r)), acr = sub(b, a), w = unit(sub(acr, [ax[0] * dot(acr, ax), ax[1] * dot(acr, ax), ax[2] * dot(acr, ax)])), wd = Math.max(0.09, len(acr) / 2)
      let nn = unit(cross(ax, w)); if (nn[0] * sx < 0) nn = [-nn[0], -nn[1], -nn[2]]
      const o = plus(r, nn, lift), e = plus(c, nn, lift), m = mix(o, e, 0.86), k = unit(plus(nn, w, 0.22))
      plate(p, [plus(o, w, wd * 0.55), plus(o, w, -wd * 0.55), plus(m, w, -wd), plus(e, w, -wd * 0.35), plus(e, w, wd * 0.35), plus(m, w, wd)], k, t)
    }
    for (let i = 0; i < N; i++) feather(i / (N - 1), (fine ? 0.62 : 0.6) / (N - 1), 1, 0, 0.07)
    // the shorter coverts on both faces
    const M = fine ? 11 : 4
    for (let i = 0; i < M; i++) { const u = 0.04 + (i / (M - 1)) * 0.94; for (const e of [-1, 1]) feather(u, 0.62 / (M - 1), fine ? 0.55 : 0.5, e * 0.085, 0.08); if (fine) for (const e of [-1, 1]) feather(Math.min(1, u + 0.03), 0.6 / (M - 1), 0.28, e * 0.15, 0.09) }
    const m = fine ? 8 : 5; rod(p, plus(shoulder, unit(sub(shoulder, elbow)), 0.15), elbow, 0.24, 0.21, m); rod(p, elbow, wrist, 0.21, 0.16, m); rod(p, wrist, plus(wrist, unit(sub(tips[0], wrist)), 0.35), 0.16, 0.06, m)
  }
  wing(V(-0.35, 0.1, 2.35), V(-1.0, 0.05, 2.95), V(-1.72, 0.3, 4.15), [V(-2.25, -2.6, 4.45), V(-2.55, -2.75, 4.0), V(-2.72, -2.6, 3.55), V(-2.75, -2.3, 3.1), V(-2.65, -1.95, 2.55), V(-2.42, -1.55, 2.08), V(-2.1, -1.2, 1.74), V(-1.7, -0.95, 1.68), V(-1.25, -0.65, 1.92), V(-0.7, -0.45, 2.25)], -1)
  wing(V(0.35, 0.1, 2.35), V(0.95, 0.05, 2.85), V(1.5, 0.3, 3.75), [V(1.9, -3.0, 3.7), V(2.2, -3.2, 3.3), V(2.38, -3.0, 2.92), V(2.4, -2.6, 2.6), V(2.32, -2.1, 2.22), V(2.12, -1.6, 1.86), V(1.85, -1.2, 1.6), V(1.5, -0.9, 1.56), V(1.1, -0.6, 1.82), V(0.62, -0.42, 2.12)], 1)
}

export function build(fine: boolean) {
  const red = new Part(), dim = new Part(), copper = new Part(), bronze = new Part(), dark = new Part(), hedge = new Part()
  const G = 0.4, TOP = 15.7, SH = 15.1, PX = 2.3, PY = 1.4

  // ---- the pillar: rough courses with a thin double band between them
  const N = 19, H = (SH - G) / N, B = 0.15
  if (fine) {
    body(dim, [rect(-PX, PX, -PY, PY, 0), rect(-PX, PX, -PY, PY, SH - 0.04)])
    for (let c = 0; c < N; c++) for (const [e, s] of sides(-PX, PX, -PY, PY).entries()) {
      const n = e % 2 ? 3 : 4, z = c ? G + c * H + B : 0, h = G + (c + 1) * H - z, shift = c % 2 ? 0.5 : 0
      // stones of one course: broken joints, uneven lengths
      const cuts = [0, ...Array.from({ length: n - (shift ? 0 : 1) }, (_, i) => ((i + 1 - shift) / n + (chance(c, e, i) - 0.5) * 0.09) * s.l), s.l]
      for (let i = 0; i + 1 < cuts.length; i++) {
        const w0 = cuts[i] + (i ? 0.012 : -0.07), w1 = cuts[i + 1] - (i + 2 < cuts.length ? 0.012 : -0.07), o = plus([s.o[0], s.o[1], z], s.a, w0)
        if (e === 0 && c >= N - 4 && w0 > PX - 1.31 && w1 < PX + 1.31) continue // behind the emblem's block
        stone(red, o, s.a, w1 - w0, h, s.n, 0.08 + 0.07 * chance(i, c, e, 5), 0.055)
      }
    }
  } else {
    const r: V3[][] = []
    for (let c = 0; c < N; c++) { const z = c ? G + c * H + B : 0, t = G + (c + 1) * H; r.push(rect(-PX, PX, -PY, PY, z, 0.09), rect(-PX, PX, -PY, PY, t, 0.09)); if (c + 1 < N) r.push(rect(-PX, PX, -PY, PY, t, 0), rect(-PX, PX, -PY, PY, t + B, 0)) }
    for (let k = 0; k + 1 < r.length; k++) { const up = r[k + 1][0][2] - r[k][0][2] > 0.01, inner = up && r[k][0][0] > -PX - 0.01; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, q = [r[k][i], r[k][j], r[k + 1][j], r[k + 1][i]], o: V3 = up ? sub(mid(q), mid([...r[k], ...r[k + 1]])) : [0, 0, r[k][0][0] < r[k + 1][0][0] ? 1 : -1]; face(inner ? dim : red, q, up ? [o[0], o[1], 0] : o) } }
    face(red, r[r.length - 1], [0, 0, 1])
  }
  if (fine) body(red, [rect(-PX, PX, -PY, PY, SH - 0.1, 0.07), rect(-PX, PX, -PY, PY, SH, 0.03)])

  // ---- the head block, standing out in front over three small stones, with the emblem
  const F = PY + 0.38, W = 1.31, Z0 = SH - 2.9, RY = -PY - 0.45 // RY: the back of the rib behind the pillar, as wide as the head block
  body(red, [rect(-W, W, 0, F, Z0 + 0.5), rect(-W, W, 0, F, SH)]); body(red, [rect(-W, W, RY, F, SH - 0.02), rect(-W, W, RY, F, TOP - 0.06), rect(-W + 0.05, W - 0.05, RY + 0.05, F - 0.05, TOP)])
  body(fine ? dim : red, [rect(-W, W, fine ? RY : RY - 0.08, -PY + 0.1, 0), rect(-W, W, fine ? RY : RY - 0.08, -PY + 0.1, SH - 0.1)])
  if (fine) for (let c = 0; c < N; c++) {
    const z = c ? G + c * H + B : 0, h = G + (c + 1) * H - z
    for (let i = 0; i < 2; i++) { const m = c % 2 ? 1.0 : 1.62, a = i ? m : -0.07, b = i ? 2 * W + 0.07 : m - 0.02; stone(red, [-W + a, RY, z], [1, 0, 0], b - a, h, [0, -1, 0], 0.08 + 0.06 * chance(c, i), 0.055) } for (const e of [-1, 1]) stone(red, [e * W, e < 0 ? -PY - 0.07 : RY - 0.07, z], [0, e, 0], 0.45, h, [e, 0, 0], 0.08, 0.04)
  }
  for (const x of [-0.88, 0, 0.88]) box(red, x - 0.39, x + 0.39, PY - 0.1, F - 0.03, Z0, Z0 + 0.55)
  if (fine) {
    const f = (x: number, z: number, w: number, h: number, d: number) => stone(red, [x + w, F, z], [-1, 0, 0], w, h, [0, 1, 0], d, 0.06)
    f(-W, SH + 0.02, 2 * W, 0.56, 0.09); f(-W, Z0 + 0.52, 2 * W, 1.0, 0.09); f(-W, Z0 + 1.54, 0.62, 1.34, 0.08); f(W - 0.62, Z0 + 1.54, 0.62, 1.34, 0.08)
    for (const [e, s] of sides(-W, W, RY, F).entries()) if (e) for (let i = 0; i < 3; i++) stone(red, plus([s.o[0], s.o[1], SH + 0.03], s.a, (i * s.l) / 3 + 0.01), s.a, s.l / 3 - 0.02, 0.5, s.n, 0.07)
  }
  {
    // wreath and submarine, let into the block's face
    const cz = Z0 + 2.21, A = 0.63, C = 0.52, m = fine ? 40 : 11, k = fine ? 8 : 4, d = F + 0.1
    for (let i = 0; i < m; i++) {
      const R = (j: number) => { const t = (j / m) * 2 * Math.PI, w = 0.115 * (fine ? 1 + 0.22 * (j % 2) : 1); return Array.from({ length: k }, (_, e): V3 => { const a = ((e + 0.5) / k) * 2 * Math.PI; return [Math.cos(t) * (A + Math.cos(a) * w), d + Math.sin(a) * w * 1.1, cz + Math.sin(t) * (C + Math.cos(a) * w)] }) }
      const a = R(i), b = R((i + 1) % m), c0 = mid(a), c1 = mid(b); for (let e = 0; e < k; e++) { const g = (e + 1) % k, q = [a[e], a[g], b[g], b[e]]; face(bronze, q, sub(mid(q), mix(c0, c1, 0.5)), fine ? [unit(sub(a[e], c0)), unit(sub(a[g], c0)), unit(sub(b[g], c1)), unit(sub(b[e], c1))] : undefined) }
    }
    const hull: P2[] = [[-0.97, 0.13], [-0.8, -0.02], [-0.55, -0.08], [0.55, -0.08], [0.8, -0.02], [0.97, 0.13]], y0 = F - 0.02, y1 = F + 0.27
    body(bronze, [y0, y1].map((y) => hull.map(([x, z]): V3 => [x, y, cz + z - 0.02])))
    box(bronze, -0.12, 0.12, y0, F + 0.17, cz + 0.08, cz + 0.2); if (fine) { box(bronze, -0.05, 0.07, y0, F + 0.17, cz + 0.18, cz + 0.27); box(bronze, -0.4, 0.4, y0, F + 0.15, cz - 0.14, cz - 0.08) }
  }
  // ---- the eagle on its bronze plinth
  box(bronze, -0.93, 0.93, -0.52, 1.46, TOP - 0.05, 16.03); eagle(bronze, fine)

  // ---- low walls from the pillar to the halls, with a paved top
  const HX0 = 14.5, HX1 = 20.9, HY1 = 4.9
  for (const s of [-1, 1]) {
    const a = Math.min(s * (PX - 0.1), s * (HX0 + 0.1)), b = Math.max(s * (PX - 0.1), s * (HX0 + 0.1))
    body(fine ? dim : red, [rect(a, b, -0.85, 0.94, 0), rect(a, b, -0.85, 0.94, 1.2)]); body(red, [rect(a, b, -0.9, 1.06, 1.2), rect(a, b, -0.9, 1.06, 1.36)])
    if (fine) { const n = 13, l = HX0 - PX - 0.12; for (let i = 0; i < n; i++) stone(red, [s > 0 ? HX0 - 0.03 - (i * l) / n : -PX - 0.12 - (i * l) / n, 0.94, 0], [-1, 0, 0], l / n - 0.025, i % 2 ? 1.16 : 1.18, [0, 1, 0], i % 2 ? 0.065 : 0.1, 0.03) }
    box(hedge, s > 0 ? PX + 0.12 : -HX0 + 0.05, s > 0 ? HX0 - 0.05 : -PX - 0.12, -1.75, -0.9, 0, 2.0)
  }

  // ---- the two halls: closed to the forecourt, open to the passage behind
  for (const s of [-1, 1]) {
    const x0 = s > 0 ? HX0 : -HX1, x1 = s > 0 ? HX1 : -HX0, y0 = BACK, y1 = HY1, cx = (x0 + x1) / 2, OW = 2.1, FL = 1.1, OH = 2.78, core = fine ? dim : red
    const wall = (z0: number, z1: number, d: number, p: Part) => sides(x0 - d, x1 + d, y0 - d, y1 + d).forEach((w, e) => {
      const q = (u0: number, u1: number, a: number, b: number) => face(p, [plus([...w.o, a], w.a, u0), plus([...w.o, a], w.a, u1), plus([...w.o, b], w.a, u1), plus([...w.o, b], w.a, u0)], w.n)
      if (e === 2 && z0 < OH) { const m = w.l / 2; q(0, m - OW, z0, z1); q(m + OW, w.l, z0, z1); if (z1 > OH) q(m - OW, m + OW, OH, z1); if (z0 < FL) q(m - OW, m + OW, z0, FL) } else q(0, w.l, z0, z1)
    })
    wall(0, FL, 0, core); wall(FL, OH, 0, core); wall(OH, 2.9, 0, core)
    // the opening: jambs, lintel and floor run back to a dark end wall
    const I = [[cx - OW, FL], [cx + OW, FL], [cx + OW, OH], [cx - OW, OH]]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, q: V3[] = [[I[i][0], y0, I[i][1]], [I[j][0], y0, I[j][1]], [I[j][0], y0 + 2.4, I[j][1]], [I[i][0], y0 + 2.4, I[i][1]]]; face(i % 2 ? dim : dark, q, sub([cx, y0 + 1.2, 1.6], mid(q))) }
    face(dark, I.map(([x, z]): V3 => [x, y0 + 2.4, z]), [0, -1, 0])
    // cornice and copper roof: a steep skirt, then a low pyramid
    body(red, [rect(x0, x1, y0, y1, 2.84, 0.02), rect(x0, x1, y0, y1, 2.84, 0.12), rect(x0, x1, y0, y1, 3.08, 0.12), rect(x0, x1, y0, y1, 3.12, 0.06)])
    const E = rect(x0, x1, y0, y1, 3.14, 0.2), K = rect(x0, x1, y0, y1, 3.64, -0.1), cy = (y0 + y1) / 2, R0: V3 = [cx - 0.2, cy, 4.05], R1: V3 = [cx + 0.2, cy, 4.05]
    body(copper, [rect(x0, x1, y0, y1, 3.08, 0.2), E, K])
    face(copper, [K[0], K[1], R1, R0], [0, -1, 4]); face(copper, [K[1], K[2], R1], [1, 0, 4]); face(copper, [K[2], K[3], R0, R1], [0, 1, 4]); face(copper, [K[3], K[0], R0], [-1, 0, 4])
    if (fine) {
      // standing seams
      for (let e = 0; e < 4; e++) { const f = (e + 1) % 4, n = 11; for (let i = 0; i <= n; i++) { const a = mix(E[e], E[f], i / n), b = mix(K[e], K[f], i / n); rod(copper, a, b, 0.035); if (i && i < n) { const c = mix(e < 2 ? (e ? R1 : R0) : e === 2 ? R1 : R0, e < 2 ? R1 : R0, i / n), k = Math.min(i, n - i) / (n / 2); rod(copper, b, mix(b, plus(c, [0, 0, 0]), Math.min(1, k)), 0.03, 0.03, 3) } } }
      // walls: thin courses below, a row of large slabs above
      for (const [e, w] of sides(x0, x1, y0, y1).entries()) {
        const put = (z0: number, z1: number, n: number, c: number, d: number) => { const odd = c % 2 ? 0.5 : 0, cuts = [0, ...Array.from({ length: n - (odd ? 0 : 1) }, (_, i) => ((i + 1 - odd) / n + (chance(c, e, i, s) - 0.5) * 0.06) * w.l), w.l]
          for (let i = 0; i + 1 < cuts.length; i++) {
            let a = cuts[i] + (i ? 0.012 : -0.05), b = cuts[i + 1] - (i + 2 < cuts.length ? 0.012 : -0.05); const m = w.l / 2
            for (const [u, v] of e === 2 && z0 < OH ? [[a, Math.min(b, m - OW)], [Math.max(a, m + OW), b]] : [[a, b]]) if (v - u > 0.12) stone(red, plus([...w.o, z0], w.a, u), w.a, v - u, z1 - z0 - 0.02, w.n, d + 0.02 * chance(i, c, e), 0.02)
          } }
        const L = 7, h = 2.05 / L; put(0, 2 * h, 6, 1, 0.062); for (let c = 2; c < L; c++) put(c * h, (c + 1) * h, 6, c, 0.062); put(2.05, 2.84, 4, 8, 0.065)
      }
      rod(copper, [s > 0 ? x1 + 0.16 : x0 - 0.16, y0 + 0.25, 0.3], [s > 0 ? x1 + 0.16 : x0 - 0.16, y0 + 0.25, 3.2], 0.05, 0.05, 6)
    } else sides(x0, x1, y0, y1).forEach((w, e) => { if (e !== 2) stone(red, plus([...w.o, 2.05], w.a, -0.06), w.a, w.l + 0.12, 0.79, w.n, 0.07, 0.02) })
  }

  // ---- the passage: the outer wall with the tablets, a clipped hedge behind it
  const SEG = fine ? 60 : 22, way = horseshoe(SEG), CO = 2.42
  sweep(red, way, [[20.35, 0], [20.35, CO], [20.8, CO], [20.8, 0]], [1, 2, 3]); sweep(red, way, [[20.26, CO], [20.26, CO + 0.14], [20.84, CO + 0.14], [20.84, CO]])
  sweep(hedge, way.map((w, i) => (i && i < way.length - 1 ? w : { ...w, c: [0, BACK - 0.12] as P2 })), [[20.75, 0], [20.75, 2.5], [21.65, 2.5], [21.65, 0]], [0])
  const tablet = (w: Way[number], wr = 20.35) => {
    const t: V3 = [-w.n[1], w.n[0], 0], r = wr, o = (u: number, k: number, z: number): V3 => plus(on(w, r - k, z), t, u), f = (k: number) => [o(-0.29, k, 0.58), o(0.29, k, 0.58), o(0.29, k, 2.3), o(-0.29, k, 2.3)], a = f(-0.05), b = f(0.075), inn: V3 = [-w.n[0], -w.n[1], 0]
    face(dark, b, inn); for (let i = 0; i < 4; i++) { if (!fine && i % 2 === 0) continue; const j = (i + 1) % 4, q = [a[i], a[j], b[j], b[i]]; face(dark, q, sub(mid(q), o(0, 0, 1.44))) }
  }
  const A = 91; for (let i = 0; i < A; i++) {
    // each tablet lies flat on its straight piece of the bend
    const u = ((i + 0.5) / A) * SEG, k = Math.floor(u) + 0.5, t = Math.PI + (k / SEG) * Math.PI, h = Math.PI / SEG / 2, n: P2 = [Math.cos(t), Math.sin(t)], rr = 20.35 * Math.cos(h), off = Math.tan((u - k) * 2 * h) * rr
    tablet({ c: [-n[1] * off, HY + n[0] * off], n }, rr)
  }
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) tablet({ c: [0, HY + 0.36 + i * 0.7], n: [s, 0] })

  // ---- its inner side: a wall, and round the bend bays under heavy stone slabs on piers
  sweep(red, way, [[15.0, 0], [15.0, 1.62], [15.45, 1.62], [15.45, 0]], [3]); sweep(red, way, [[14.95, 1.62], [14.95, 1.76], [15.55, 1.76], [15.55, 1.62]])
  sweep(hedge, way.map((w, i) => (i && i < way.length - 1 ? w : { ...w, c: [0, BACK - 0.02] as P2 })), [[14.15, 0], [14.15, 2.3], [14.98, 2.3], [14.98, 0]], [3])
  const bays = 10, a0 = Math.PI + 0.33, a1 = 2 * Math.PI - 0.33, dir = (t: number): Way[number] => ({ c: [0, HY], n: [Math.cos(t), Math.sin(t)] })
  for (let i = 0; i < bays; i++) { const m = fine ? 4 : 2, t0 = a0 + (i / bays) * (a1 - a0), dt = (a1 - a0) / bays; sweep(red, Array.from({ length: m + 1 }, (_, k) => dir(t0 + (k / m) * dt)), [[15.02, 1.82], [15.02, 2.14], [16.6, 2.14], [16.6, 1.82]]) }
  for (let i = 0; i <= bays; i++) {
    const w = dir(a0 + (i / bays) * (a1 - a0)), t: V3 = [-w.n[1], w.n[0], 0], q = (r0: number, r1: number, h: number, z: number) => [on(w, r0, z), on(w, r1, z)].flatMap((e, k) => [plus(e, t, k ? h : -h), plus(e, t, k ? -h : h)])
    body(red, [q(15.3, 16.62, 0.28, 0), q(15.3, 16.62, 0.28, 1.78)]); body(red, [q(15.1, 16.92, 0.4, 1.74), q(15.06, 16.96, 0.44, 1.82), q(15.06, 16.96, 0.44, 2.15), q(15.14, 16.88, 0.36, 2.21)])
  }
  sweep(red, Array.from({ length: (fine ? 40 : 20) + 1 }, (_, k) => dir(a0 + (k / (fine ? 40 : 20)) * (a1 - a0))), [[15.04, 1.6], [15.04, 1.86], [15.4, 1.86], [15.4, 1.6]], [1, 3])

  // two floodlight masts stand before the pillar, one on each side
  const lit = (p: V3, n: V3) => { if (Math.abs(p[0]) > 3.4 || p[1] < -3.2 || p[1] > 2.6 || (p[2] < 1.2 && Math.abs(p[0]) > 2.5)) return 0; const f = n[1] > 0.5 ? 0.9 : Math.abs(n[0]) > 0.5 ? 0.3 : 0.12; return p[2] > 16 ? f * 0.85 : f }
  return [
    { part: red, material: { ...finish('moeltenort-sandstone', 0x976a5a), floodlight: lit } as MaterialSpec },
    { part: dim, material: { ...finish('moeltenort-sandstone-joints', 0x875e50), floodlight: lit } as MaterialSpec },
    { part: copper, material: finish('moeltenort-copper', 0x8db3a3) as MaterialSpec },
    { part: bronze, material: { ...finish('moeltenort-bronze', 0x6e7f78, 0.75), floodlight: lit } as MaterialSpec },
    { part: dark, material: finish('moeltenort-tablets', 0x34383a, 0.7) as MaterialSpec },
    { part: hedge, material: { name: 'foliage-hedge', color: 0x5d7448, roughness: 0.95 } as MaterialSpec },
  ]
}

if (import.meta.main) for (const fine of [false, true]) {
  const parts = build(fine), id = 'kiel-u-boot-ehrenmal', cap = fine ? [40000, 1.5e6] : [6500, 245000]
  const tris = parts.reduce((s, p) => s + p.part.triangles, 0), bytes = writeGlb(id, parts).length
  const add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const out = writeGlb(id, parts); writeFileSync(`models/${id}${fine ? '.detail' : ''}.glb`, out)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', out.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
}
