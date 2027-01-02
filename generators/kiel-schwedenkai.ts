/**
 * Schwedenkai, Kiel (2010, KSP Jürgen Engel): the ferry terminal whose nine office storeys lean out over the street like a ship's bow, on a long
 * podium that runs over the lorry lanes, with the fixed passenger bridge to the berth, procedural geometry, CC0-1.0.
 *
 * Frame: x east, y north, z up, metres. In this file s runs along the tower to the south-east, t across it to the north-east (the water), z over
 *   1.32 m NHN, the ground of the state's building model. FOOT, just under the lowest ground (the bridge's feet), becomes y = 0.
 *
 * Published: opened October 2010, about 46 m high, nine office storeys (de.wikipedia, KSP).
 * Measured: plan from OSM, LoD2 and the orthophoto; both slopes, storeys, bands, windows, stair and signs from three photos of 2025, their cameras
 *   solved together on the building's corners (within 0.5 m); the bridge from LoD2, orthophoto and one of the photos up to 80 m from the building.
 * Estimated: the bridge's height beyond that (level at LoD2's 17.3 m), the columns' middle row, the cabins between the lanes, all depths.
 *
 * Left out: the telescopic gangway and its tower on the quay (movable), the ships, lane signs, fences, flags, furniture on the terrace, the sign
 *   gantry over the lorry lanes, vehicles.
 *
 * Night: a photo of December 2020 shows single lit storeys and the two roof signs; nothing is floodlit. The port's badge is white here, gold in reality.
 *
 * Photos (Wikimedia Commons), for proportions, colours and the signs: the list is in the placement's references.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (DOP20, LoD2). Outline: OpenStreetMap contributors, ODbL. Ground: Mapterhorn.
 */
import { writeFileSync } from 'node:fs'
import { lettering } from './block-letters'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'kiel-schwedenkai', FOOT = -0.2, D = Math.PI / 180
type P2 = [number, number]
type Place = (s: number, z: number, w: number) => V3
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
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
const block = (p: Part, at: Place, q: P2[], w0: number, w1: number) => body(p, [q.map(([s, z]) => at(s, z, w0)), q.map(([s, z]) => at(s, z, w1))], [false, true])
const box = (p: Part, at: Place, s0: number, s1: number, z0: number, z1: number, w0: number, w1: number) => block(p, at, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], w0, w1)
/** A raised band between two lines of equal length; `sides` names the lines whose flank is open to view. */
function band(p: Part, at: Place, a: P2[], b: P2[], w0: number, w1: number, open = false, sides = 'ab', ends = true) {
  const side = (e: P2, f: P2, from: P2[]) => { const m = mid(from.map((q) => at(...q, w0))); poly(p, [at(...e, w0), at(...f, w0), at(...f, w1), at(...e, w1)], sub(mid([at(...e, w0), at(...f, w0)]), m)) }
  for (let i = 0; i + (open ? 1 : 0) < a.length; i++) {
    const j = (i + 1) % a.length, q = [a[i], a[j], b[j], b[i]]
    poly(p, q.map((e) => at(...e, w1)), sub(at(a[i][0], 0, 1), at(a[i][0], 0, 0)))
    if (sides.includes('a')) side(a[i], a[j], q); if (sides.includes('b')) side(b[i], b[j], q)
    if (open && ends && !i) side(a[0], b[0], q); if (open && ends && j === a.length - 1) side(a[j], b[j], q)
  }
}
/** A glazing bar: its ends run into the frame and stay open. */
function strut(p: Part, at: Place, s0: number, s1: number, z0: number, z1: number, w0: number, w1: number) {
  if (z1 - z0 > s1 - s0) band(p, at, [[s0, z0], [s0, z1]], [[s1, z0], [s1, z1]], w0, w1, true, 'ab', false); else band(p, at, [[s0, z0], [s1, z0]], [[s0, z1], [s1, z1]], w0, w1, true, 'ab', false)
}

/** The building's axes to the map. */
const L = (s: number, t: number, z: number): V3 => [s * 0.62716 + t * 0.77889, -s * 0.77889 + t * 0.62716, z]
const slope = (s0: number, z0: number, s1: number, z1: number) => (z: number) => s0 + ((z - z0) * (s1 - s0)) / (z1 - z0)
/** A prism between two heights whose plan may shift with height. */
const prism = (p: Part, plan: (z: number) => P2[], z0: number, z1: number, caps: [boolean, boolean] = [true, true]) => body(p, [z0, z1].map((z) => plan(z).map(([s, t]) => L(s, t, z))), caps)
const slab = (p: Part, s0: number, s1: number, t0: number, t1: number, z0: number, z1: number, caps: [boolean, boolean] = [true, true]) => prism(p, () => [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], z0, z1, caps)
function pole(p: Part, s: number, t: number, r: number, z0: number, z1: number, n: number) {
  const q = (i: number, z: number) => L(s + r * Math.cos((2 * Math.PI * i) / n), t + r * Math.sin((2 * Math.PI * i) / n), z), m = (i: number) => sub(L(Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n), 0), [0, 0, 0])
  // s to t turns counter-clockwise seen from above
  for (let i = 0; i < n; i++) { p.tri(q(i, z0), q(i + 1, z0), q(i + 1, z1), undefined, undefined, undefined, [m(i), m(i + 1), m(i + 1)]); p.tri(q(i, z0), q(i + 1, z1), q(i, z1), undefined, undefined, undefined, [m(i), m(i + 1), m(i)]) }
}
/** A flat wall with square openings [s0, s1, z0, z1], in the wall's own axes. */
function wall(p: Part, at: Place, edge: (z: number) => P2, z0: number, z1: number, holes: number[][]) {
  const zs = [...new Set([z0, z1, ...holes.flatMap((h) => [h[2], h[3]])])].sort((a, b) => a - b), out = sub(at(0, 0, 1), at(0, 0, 0))
  for (let i = 0; i + 1 < zs.length; i++) {
    const a = zs[i], b = zs[i + 1], row = holes.filter((h) => h[2] < b && h[3] > a).sort((x, y) => x[0] - y[0]), l: ((z: number) => number)[] = [(z) => edge(z)[0], ...row.flatMap((h) => [() => h[0], () => h[1]]), (z) => edge(z)[1]]
    for (let k = 0; k < l.length; k += 2) poly(p, [at(l[k](a), a, 0), at(l[k + 1](a), a, 0), at(l[k + 1](b), b, 0), at(l[k](b), b, 0)], out)
  }
}

// ---- measures
const NE = 12.75, SWT = -7.55, TOP = 43.66, ROOF = 43.25, EAVE = 42.4, BASE = 12.1, POD = 13.7, DECK = 13.25, PITCH = 3.15, UND = 6.8, SILL = 8.2
const nn = slope(-20.43, 11.54, -29.44, 43.66), ss = slope(21.43, 13.59, 13.74, 43.66), ee = slope(48.64, 6.81, 51.5, 13.94)
const A: P2 = [-16.5, -32.35], B: P2 = [51.5, -7], AB = Math.hypot(B[0] - A[0], B[1] - A[1]), dir: P2 = [(B[0] - A[0]) / AB, (B[1] - A[1]) / AB]
/** t of the podium's slanting south-west edge, moved in by `d`. */
const sw = (s: number, d = 0) => A[1] + ((s - A[0]) * dir[1]) / dir[0] + d / dir[0]

// the walls' own axes: across, up, out
const ne: Place = (s, z, w) => L(s, NE + w, z), south: Place = (s, z, w) => L(s + w * dir[1], sw(s) - w * dir[0], z), west: Place = (t, z, w) => L(A[0] - w, t, z), bow: Place = (t, z, w) => L(nn(z) - w, t, z)
// the same for lettering, reading from left to right
const neR: Place = (u, z, w) => ne(-u, z, w), southR = south, westR: Place = (u, z, w) => west(-u, z, w)

/** The ferry line's name: bold, slanting, rounded letters. */
function stena(p: Part, flag: Part, white: Part, at: Place, u: number, z: number, h: number, fine: boolean, line: boolean, name = true) {
  const w = h * 1.95, y = z - h * 0.1, H = h * 1.15 // the flag, white-edged and slightly waving
  const wave = (k: number) => 0.05 * h * Math.sin(k * 6.283), n = fine ? 8 : 2, e = 0.09 * h
  const strip = (q: Part, a: number, b: number, lo: number, hi: number, d: number) => { for (let i = 0; i < n; i++) { const x = a + ((b - a) * i) / n, x1 = a + ((b - a) * (i + 1)) / n; band(q, at, [[x, lo + wave((x - u) / w)], [x1, lo + wave((x1 - u) / w)]], [[x, hi + wave((x - u) / w)], [x1, hi + wave((x1 - u) / w)]], -0.02, d, true, 'ab', false) } }
  strip(white, u, u + w, y, y + H, 0.12); band(white, at, [[u, y], [u, y + H]], [[u + 0.01, y], [u + 0.01, y + H]], -0.02, 0.12, true, 'a', false); band(white, at, [[u + w, y], [u + w, y + H]], [[u + w - 0.01, y], [u + w - 0.01, y + H]], -0.02, 0.12, true, 'a', false)
  strip(flag, u + e, u + w - e, y + e, y + H - e, 0.18)
  const S = new Pen(), c = 0.27; S.moveTo([0.5, 0.78]).cubicTo([0.42, 1.06], [0.02, 1.04], [0.04, 0.74], fine ? 6 : 2).cubicTo([0.06, 0.5], [0.52, 0.56], [0.5, 0.27], fine ? 6 : 2).cubicTo([0.48, -0.06], [0.06, -0.04], [0, 0.24], fine ? 6 : 2)
  strokes(white, S.paths, { width: 0.2, depth: 0.09, place: (a, b, d) => at(u + w / 2 + (a - c) * H * 0.62, y + H * 0.2 + b * H * 0.6, 0.17 + d) })
  const g: Record<string, () => [number, Pen]> = {
    S: () => { const q = new Pen(); q.moveTo([0.56, 0.8]).cubicTo([0.46, 1.03], [0.05, 1.02], [0.08, 0.72], fine ? 6 : 2).cubicTo([0.1, 0.48], [0.56, 0.54], [0.54, 0.28], fine ? 6 : 2).cubicTo([0.5, 0.0], [0.1, 0.0], [0.02, 0.2], fine ? 6 : 2); return [0.72, q] },
    t: () => { const q = new Pen(); q.moveTo([0.16, 0.95]).lineTo([0.16, 0.2]).quadTo([0.18, 0.07], [0.36, 0.09], fine ? 4 : 1); q.moveTo([0, 0.66]).lineTo([0.36, 0.66]); return [0.44, q] },
    e: () => { const q = new Pen(); q.moveTo([0.08, 0.38]).lineTo([0.48, 0.38]).cubicTo([0.5, 0.76], [0.08, 0.76], [0.07, 0.38], fine ? 6 : 2).cubicTo([0.07, 0.02], [0.4, 0.02], [0.48, 0.18], fine ? 6 : 2); return [0.62, q] },
    n: () => { const q = new Pen(); q.moveTo([0.09, 0]).lineTo([0.09, 0.7]); q.moveTo([0.1, 0.46]).cubicTo([0.16, 0.74], [0.48, 0.74], [0.47, 0.42], fine ? 5 : 2).lineTo([0.47, 0]); return [0.63, q] },
    a: () => { const q = new Pen(); q.moveTo([0.09, 0.56]).cubicTo([0.14, 0.72], [0.45, 0.74], [0.45, 0.46], fine ? 5 : 2).lineTo([0.45, 0]); q.moveTo([0.44, 0.4]).cubicTo([0.1, 0.42], [0.02, 0.3], [0.08, 0.17], fine ? 5 : 2).cubicTo([0.14, 0.02], [0.4, 0.06], [0.44, 0.24], fine ? 5 : 2); return [0.62, q] },
    L: () => { const q = new Pen(); q.moveTo([0.1, 0.98]).lineTo([0.1, 0.09]).lineTo([0.52, 0.09]); return [0.6, q] },
    i: () => { const q = new Pen(); q.moveTo([0.09, 0]).lineTo([0.09, 0.7]); q.moveTo([0.09, 0.82]).lineTo([0.09, 0.99]); return [0.25, q] },
  }
  const x0 = u + w + h * 0.45, put = (a: number, b: number, d: number) => at(x0 + (a + b * 0.2) * h * 1.02, z + b * h, d)
  if (!name) return
  let x = 0; for (const ch of 'Stena Line') { if (ch === ' ') { x += 0.1; continue } const [adv, pen] = g[ch](); strokes(p, pen.translate(x).paths, { width: 0.19, depth: 0.16, place: put }); x += adv }
  if (line) band(flag, put as Place, [[-0.05, -0.2], [x, -0.2]], [[-0.05, -0.1], [x, -0.1]], 0, 0.1, true) // the red line under the name
}
/** SCHWEDENKAI in few strokes, for afar; the letters stand as in block-letters. */
const SPARE: P2[][] = (() => {
  const g: [number, P2[][]][] = [[0.5, [[[0.46, 0.8], [0.25, 0.92], [0.08, 0.72], [0.42, 0.3], [0.25, 0.08], [0.04, 0.2]]]], [0.53, [[[0.5, 0.75], [0.27, 0.92], [0.08, 0.7], [0.08, 0.3], [0.27, 0.08], [0.5, 0.25]]]], [0.54, [[[0.08, 0], [0.08, 1]], [[0.46, 0], [0.46, 1]], [[0.08, 0.5], [0.46, 0.5]]]], [0.92, [[[0.08, 1], [0.25, 0.04], [0.46, 0.96], [0.68, 0.04], [0.86, 1]]]], [0.44, []], [0.54, [[[0.08, 0.08], [0.3, 0.08], [0.46, 0.3], [0.46, 0.7], [0.3, 0.92], [0.08, 0.92], [0.08, 0.08]]]], [0.44, []], [0.54, [[[0.08, 0], [0.08, 0.96], [0.46, 0.04], [0.46, 1]]]], [0.55, [[[0.08, 0], [0.08, 1]], [[0.46, 1], [0.12, 0.5], [0.46, 0]]]], [0.6, [[[0.06, 0], [0.3, 0.96], [0.54, 0]], [[0.16, 0.28], [0.44, 0.28]]]], [0.17, [[[0.08, 0], [0.08, 1]]]]]
  const E: P2[][] = [[[0.44, 0.92], [0.08, 0.92], [0.08, 0.08], [0.44, 0.08]], [[0.08, 0.5], [0.4, 0.5]]]
  const gap = (6.62 - g.reduce((a, e) => a + e[0], 0)) / 10; let u = 0
  return g.flatMap(([w, l]) => { const o = (l.length ? l : E).map((q) => q.map(([a, b]): P2 => [a + u, b])); u += w + gap; return o })
})()
/** The port's badge: a blue board, five petals, the name. */
function badge(board: Part, white: Part, back: Part, at: Place, u: number, z: number, W: number, H: number, fine: boolean) {
  box(board, at, u, u + W, z, z + H, 0, 0.25); body(back, [-0.25, 0].map((w) => [at(u, z, w), at(u + W, z, w), at(u + W, z + H, w), at(u, z + H, w)]), [true, false])
  const c: P2 = [u + W / 2, z + H * 0.6], R = W * 0.42, f = (r: number, a: number): P2 => [c[0] + R * r * Math.cos(a * D), c[1] + R * r * Math.sin(a * D)]
  for (let k = 0; k < 5; k++) { const a = 54 + 72 * k; block(white, at, [f(1, a - 25), f(1, a + 25), f(0.68, a + 32), f(0.36, a), f(0.68, a - 32)], 0.24, 0.32) }
  if (!fine) return
  const q = new Pen(), t = (x: number, ...l: P2[]) => { q.moveTo([l[0][0] + x, l[0][1]]); for (const e of l.slice(1)) q.lineTo([e[0] + x, e[1]]) }
  const O = (x: number) => q.circle([x + 0.36, 0.5], 0.33, 0.45, 10), P = (x: number) => { t(x, [0.08, 0], [0.08, 0.94], [0.38, 0.94], [0.5, 0.82], [0.5, 0.58], [0.38, 0.46], [0.08, 0.46]) }
  P(0); O(0.62); P(1.5); t(1.5, [0.3, 0.46], [0.5, 0]); t(2.12, [0.3, 0], [0.3, 0.94]); t(2.12, [0, 0.94], [0.6, 0.94]); O(3.1); t(3.98, [0.08, 0], [0.08, 0.94], [0.5, 0.94]); t(3.98, [0.08, 0.5], [0.44, 0.5])
  t(4.9, [0.08, 0], [0.08, 0.94]); t(4.9, [0.5, 0.94], [0.12, 0.47], [0.52, 0]); t(5.54, [0.08, 0], [0.08, 0.94]); t(5.8, [0.5, 0.94], [0.08, 0.94], [0.08, 0.06], [0.5, 0.06]); t(5.8, [0.08, 0.5], [0.44, 0.5]); t(6.42, [0.08, 0.94], [0.08, 0.06], [0.48, 0.06])
  const k = (W * 0.78) / 6.95; strokes(white, q.paths, { width: 0.17, depth: 0.07, place: (a, b, d) => at(u + W * 0.11 + a * k, z + H * 0.075 + b * k, 0.24 + d) })
}

function terminal(fine: boolean) {
  const white = new Part(), grey = new Part(), dark = new Part(), glass = new Part(), blue = new Part(), red = new Part()
  /** An opening's four sides, a raised frame all round and the glass set back. */
  function window(at: Place, [a, b, z0, z1]: number[], side: Part, frame: Part, d = 0.2, t = 0.07) {
    const o: P2[] = [[a, z0], [b, z0], [b, z1], [a, z1]], i: P2[] = [[a + t, z0 + t], [b - t, z0 + t], [b - t, z1 - t], [a + t, z1 - t]], m = at((a + b) / 2, (z0 + z1) / 2, -d / 2)
    if (fine) for (let k = 0; k < 4; k++) { const q = [at(...o[k], 0), at(...o[(k + 1) % 4], 0), at(...o[(k + 1) % 4], -d), at(...o[k], -d)]; poly(side, q, sub(m, mid(q))) }
    if (fine) { band(frame, at, o, i, -d, -d + 0.08, false, 'b'); poly(glass, o.map((e) => at(...e, -d)), sub(at(0, 0, 1), at(0, 0, 0))) } else poly(glass, o.map((e) => at(...e, 0)), sub(at(0, 0, 1), at(0, 0, 0)))
  }

  // ---- the tower: a glazed body, spandrels round three of its sides, grey posts on its two inclined corners
  const plan = (d: number, n = 1): ((z: number) => P2[]) => (z) => [[nn(z) + n, SWT + d], [ss(z) - d, SWT + d], [ss(z) - d, NE - d], [nn(z) + n, NE - d]]
  prism(glass, plan(0.42), DECK - 0.05, EAVE + 0.1, [false, false])
  const rows = Array.from({ length: 9 }, (_, k) => EAVE - 0.3 - k * PITCH) // the panes' tops
  prism(dark, plan(0.34, 1.2), rows[0], EAVE + 0.05)
  rows.forEach((top, k) => {
    const lo = k === 8 ? DECK - 0.05 : rows[k + 1], hi = top - (k === 8 ? 2.65 : 2.05)
    prism(grey, plan(0.27, 1.2), lo + (k === 8 || !fine ? 0 : 0.13), hi - 0.13)
    if (k < 8 && fine) prism(dark, plan(0.2, 1.2), lo, lo + 0.13); prism(dark, plan(0.2, 1.2), hi - 0.13, hi)
  })
  for (const [a, b] of [[SWT + 0.12, SWT + 0.95], [NE - 0.95, NE - 0.12]]) prism(grey, (z) => [[ss(z) - 1.05, a], [ss(z) - 0.12, a], [ss(z) - 0.12, b], [ss(z) - 1.05, b]], DECK - 0.05, EAVE + 0.05, [false, false])
  for (const t of [0.55, 4.65]) prism(grey, (z) => [[ss(z) - 0.8, t - 0.24], [ss(z) - 0.12, t - 0.24], [ss(z) - 0.12, t + 0.24], [ss(z) - 0.8, t + 0.24]], DECK, EAVE + 0.05, [false, false])
  // glazing bars: upright on the long sides, along the slope on the end
  const bar = fine ? 0.04 : 0.06, seg = fine ? rows.map((z, k) => [z - (k === 8 ? 2.65 : 2.05), z]) : [[DECK, rows[0]]]
  for (let s = -26.6; s < 20.5; s += fine ? 2.08 : 4.16) for (const e of [1, -1]) {
    const f: Place = (x, z, w) => L(x, e > 0 ? NE + w : SWT - w, z), hi = Math.min(EAVE, s > 13.4 ? 13.59 + (s + 0.9 - 21.43) / ((13.74 - 21.43) / 30.07) : EAVE), lo = Math.max(DECK, s < -19.2 ? 11.54 + (s - 1.4 + 20.43) / (-9.01 / 32.12) : DECK)
    for (const [z0, z1] of seg) if (Math.min(hi, z1) - Math.max(lo, z0) > 0.3) strut(dark, f, s - bar, s + bar, Math.max(lo, z0), Math.min(hi, z1), -0.5, -0.33)
  }
  const cols = [[SWT + 0.95, 0.31, 5], [0.79, 4.41, 3], [4.89, NE - 0.95, 5]]
  for (const [a, b, m] of cols) for (let i = 1; i < m; i++) if (fine || i % 2) { const t = a + ((b - a) * i) / m, f: Place = (x, z, w) => L(ss(z) + w, x, z); for (const [z0, z1] of seg) strut(dark, f, t - bar, t + bar, z0, z1, -0.5, -0.33) }
  // the white frame: the leaning end wall with its sixteen windows, the band under the roof
  const holes = [-0.75, 5.4].flatMap((t) => Array.from({ length: 8 }, (_, k) => { const z = 41.45 - k * 3.26; return [t - 0.73, t + 0.73, z - 1.6, z] }))
  wall(white, bow, () => [SWT, NE], BASE, EAVE, holes); for (const h of holes) window(bow, h, white, dark, 0.22)
  const edge = (z: number): P2[] => [[nn(z), z], [nn(z) + 1.5, z]]
  for (const [f, out, z0] of [[(s: number, z: number, w: number) => ne(s, z, w), 1, BASE], [(s: number, z: number, w: number) => L(s, SWT - w, z), -1, BASE]] as [Place, number, number][]) {
    const q = [...edge(z0), ...edge(EAVE).reverse()]; poly(white, q.map((e) => f(...e, 0)), L(0, out, 0))
    poly(white, [f(nn(z0) + 1.5, z0, 0), f(nn(EAVE) + 1.5, EAVE, 0), f(nn(EAVE) + 1.5, EAVE, -0.5), f(nn(z0) + 1.5, z0, -0.5)], L(1, 0, 0))
  }
  const rim = (d: number) => (z: number): P2[] => [[nn(z) + d, SWT + d], [ss(z) - d, SWT + d], [ss(z) - d, NE - d], [nn(z) + d, NE - d]]
  prism(white, rim(0), EAVE, TOP, [true, false])
  const ringTop = (outer: P2[], inner: P2[], z: number) => { for (let i = 0; i < outer.length; i++) { const j = (i + 1) % outer.length; poly(white, [L(...outer[i], z), L(...outer[j], z), L(...inner[j], z), L(...inner[i], z)], [0, 0, 1]) } }
  const lining = (q: P2[], z0: number, z1: number) => { const c = q.reduce((a, e): P2 => [a[0] + e[0] / q.length, a[1] + e[1] / q.length], [0, 0] as P2); for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], n: P2 = [-(b[1] - a[1]), b[0] - a[0]], g = n[0] * (c[0] - a[0]) + n[1] * (c[1] - a[1]) > 0 ? 1 : -1; poly(white, [L(...a, z0), L(...b, z0), L(...b, z1), L(...a, z1)], L(n[0] * g, n[1] * g, 0)) } }
  { const o = rim(0)(TOP), i = rim(0.45)(TOP); ringTop(o, i, TOP); lining(i, ROOF, TOP); poly(white, i.map((e) => L(...e, ROOF)), [0, 0, 1]) }

  // ---- on the roof: plant room, coolers, the walkway for the window cleaners' cradle, signs
  const BOX = [-16, 6.3, -1.75, 6.05]
  slab(grey, BOX[0], BOX[1], BOX[2], BOX[3], ROOF, 46.75, [false, true]); slab(dark, BOX[0] - 0.08, BOX[1] + 0.08, BOX[2] - 0.08, BOX[3] + 0.08, 46.75, 46.95)
  if (fine) for (let z = ROOF + 0.35; z < 46.5; z += 0.42) slab(grey, BOX[0] - 0.05, BOX[1] + 0.05, BOX[2] - 0.05, BOX[3] + 0.05, z, z + 0.2) // corrugated cladding
  for (const t of [-1.6, 3.6]) { slab(grey, -24.8, -17.8, t, t + 2.4, fine ? ROOF + 0.5 : ROOF, ROOF + 1.6); if (fine) for (const s of [-24.4, -18.6]) slab(dark, s, s + 0.3, t + 0.2, t + 2.2, ROOF, ROOF + 0.5); if (fine) for (let k = 0; k < 6; k++) for (const u of [0.65, 1.75]) pole(dark, -24.2 + k * 1.16, t + u, 0.42, ROOF + 1.6, ROOF + 1.68, 12); if (fine) for (let k = 0; k < 6; k++) for (const u of [0.65, 1.75]) poly(dark, Array.from({ length: 12 }, (_, i) => L(-24.2 + k * 1.16 + 0.42 * Math.cos(i * 30 * D), t + u + 0.42 * Math.sin(i * 30 * D), ROOF + 1.68)), [0, 0, 1]) }
  slab(grey, -26, -24.9, 1, 2.6, ROOF, ROOF + 1.3)
  // the cleaners' cradle: rails, carriage, jib
  if (fine) for (const [a, b, c, d] of [[-21, 11, 9.7, 9.95], [-21, 11, -5, -4.75], [10.75, 11, -4.75, 9.7]]) slab(dark, a, b, c, d, ROOF, ROOF + 0.12, [false, true])
  slab(grey, 9.7, 11.6, 2.2, 4.6, ROOF, ROOF + 2.4); slab(white, 8.1, 9.7, 2.6, 4.2, ROOF + 1.1, ROOF + 1.9); slab(grey, 10.4, 10.9, -3.6, 2.2, ROOF + 1.7, ROOF + 2.1); slab(grey, 10.4, 10.9, -4, -3.6, ROOF, ROOF + 3.4); slab(grey, 10.4, 12.2, -3.9, -3.7, ROOF + 3.3, ROOF + 3.5)
  pole(dark, 4.6, 5, 0.06, 46.95, 49.2, fine ? 8 : 4); slab(dark, 4.2, 5, 4.95, 5.05, 48.8, 48.9)
  const boxNE: Place = (u, z, w) => L(-u, BOX[3] + (fine ? 0.05 : 0) + w, z), boxSW: Place = (u, z, w) => L(u, BOX[2] - (fine ? 0.05 : 0) - w, z)
  stena(blue, red, white, boxNE, -3.9, 45.35, 1.4, fine, true); stena(blue, red, white, boxSW, -8.2, 45.0, 1.4, fine, true)
  const bn: Place = (u, z, w) => boxNE(u, z, w + 0.4), bs: Place = (u, z, w) => boxSW(u, z, w + 0.4)
  badge(blue, white, grey, bn, 12.05, 45.3, 3.5, 4.35, fine); badge(blue, white, grey, bs, -14.5, 45.1, 3.4, 4.35, fine)

  // ---- the podium's roof slab: a white band all round
  const pod = (d: number) => (z: number): P2[] => [[A[0] + d, sw(A[0] + d, d)], [ee(z) - d, sw(ee(z) - d, d)], [ee(z) - d, NE - d], [nn(POD) + 1.4, NE - d], [nn(POD) + 1.4, SWT + 0.45], [A[0] + d, SWT + 0.45]]
  { const o = pod(0), i = pod(0.4)
    const side = (a: number, b: number) => { const q = [L(...o(BASE)[a], BASE), L(...o(BASE)[b], BASE), L(...o(POD)[b], POD), L(...o(POD)[a], POD)]; return q }
    poly(white, side(0, 1), L(0, -1, 0)); poly(white, side(1, 2), L(1, 0, 0)); poly(white, side(2, 3), L(0, 1, 0)); poly(white, side(0, 5), L(-1, 0, 0))
    // its underside, seen from the lanes only at the edges
    poly(white, pod(0)(BASE).slice(0, 3).concat([[A[0], NE]]).map((e) => L(...e, BASE)), [0, 0, -1]); poly(white, [[nn(BASE), SWT], [A[0], SWT], [A[0], NE], [nn(BASE), NE]].map((e) => L(e[0], e[1], BASE)), [0, 0, -1])
    const P = o(POD), I = i(POD), G: [number, number][] = [[0, 1], [1, 2]]
    for (const [a, b] of G) poly(white, [L(...P[a], POD), L(...P[b], POD), L(...I[b], POD), L(...I[a], POD)], [0, 0, 1])
    // the rim stops at the tower: north-east beside its end, west beside its long side
    const sN = ss(POD) - 0.3; poly(white, [L(...P[2], POD), L(sN, NE, POD), L(sN, NE - 0.4, POD), L(...I[2], POD)], [0, 0, 1]); poly(white, [L(nn(POD) + 1.4, NE, POD), L(sN, NE, POD), L(sN, NE - 0.45, POD), L(nn(POD) + 1.4, NE - 0.45, POD)], [0, 0, 1]); poly(white, [L(...P[0], POD), L(...I[0], POD), L(A[0] + 0.4, SWT, POD), L(A[0], SWT, POD)], [0, 0, 1])
    const inner: [P2, P2, V3][] = [[I[0], I[1], L(0, 1, 0)], [I[1], I[2], L(-1, 0, 0)], [I[2], [sN, NE - 0.4], L(0, -1, 0)], [I[0], [A[0] + 0.4, SWT], L(1, 0, 0)]]
    for (const [a, b, n] of inner) poly(white, [L(...a, DECK), L(...b, DECK), L(...b, POD), L(...a, POD)], n)
    // gravel, and the dark deck of the terrace round the tower's foot
    const g = (q: P2[], p: Part, z: number) => poly(p, q.map((e) => L(...e, z)), [0, 0, 1])
    const T = 28.8, m = SWT - 2.7, x0 = 1.8
    g([I[0], [x0, sw(x0, 0.4)], [x0, SWT + 0.5], [A[0] + 0.4, SWT + 0.5]], grey, DECK); g([[x0, sw(x0, 0.4)], [T, sw(T, 0.4)], [T, m], [x0, m]], grey, DECK); g([[T, sw(T, 0.4)], [45.8, sw(45.8, 0.4)], [45.8, 9.2], [T, 9.2]], grey, DECK)
    for (const q of [[x0, 21.35, m, SWT + 0.5], [21.35, T, m, NE - 0.4], [T, 45.8, 9.2, NE - 0.4]]) slab(dark, q[0], q[1], q[2], q[3], DECK - 0.05, DECK + 0.07, [false, true])
    prism(dark, () => [[45.8, sw(45.8, 0.4)], [I[1][0], I[1][1]], [I[2][0], NE - 0.4], [45.8, NE - 0.4]], DECK - 0.05, DECK + 0.07, [false, true])
    // railings round the deck
    const rail = (a: P2, b: P2) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / (fine ? 1.6 : 14))), u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], bar = (z: number, h: number) => prism(dark, () => [[a[0] - u[1] * h, a[1] + u[0] * h], [b[0] - u[1] * h, b[1] + u[0] * h], [b[0] + u[1] * h, b[1] - u[0] * h], [a[0] + u[1] * h, a[1] - u[0] * h]], z, z + 2 * h); bar(DECK + 1.1, 0.035); if (fine) { bar(DECK + 0.4, 0.015); bar(DECK + 0.75, 0.015) } for (let i = 0; i < n + (fine ? 1 : 0); i++) { const s = a[0] + ((b[0] - a[0]) * i) / n, t = a[1] + ((b[1] - a[1]) * i) / n; slab(dark, s - 0.03, s + 0.03, t - 0.03, t + 0.03, DECK + 0.02, DECK + 1.12) } }
    rail([x0, SWT - 0.1], [x0, m]); rail([x0, m], [T, m]); rail([T, m], [T, 9.2]); rail([T, 9.2], [45.8, 9.2]); rail([45.8, 9.2], [45.8, sw(45.8, 0.5)])
    for (const [s, t] of [[12.1, -14], [31.4, -3.1], [31.4, 4.8], [38, 4.7], [38.1, -3.1]]) { if (fine) slab(grey, s - 0.9, s + 0.9, t - 0.9, t + 0.9, DECK, DECK + 0.55, [false, false]); slab(white, s - 1, s + 1, t - 1, t + 1, fine ? DECK + 0.5 : DECK, DECK + 0.85, [fine, true]) }
    slab(white, -8.4, -4, -16.3, -14.9, DECK + 0.2, DECK + 1.1); slab(dark, -8.2, -4.2, -16.1, -15.1, DECK, DECK + 0.2, [false, false]); slab(white, -11.4, -9.8, -16.6, -15.4, DECK, DECK + 1)
    pole(grey, 0.4, SWT - 1.4, 0.45, DECK, DECK + 2.6, fine ? 12 : 6); pole(grey, -0.7, SWT - 1.4, 0.45, DECK, DECK + 2.6, fine ? 12 : 6); slab(grey, -1.3, 1, SWT - 1.9, SWT + 0.3, DECK + 2.3, DECK + 2.8)
  }
  // the white porch of the terrace door in the glazed slope
  { const s0 = 19.6, s1 = 21.9, t0 = 0.9, t1 = 4.2, z1 = 16.7; slab(white, s0, s1, t0, t0 + 0.35, DECK + 0.07, z1); slab(white, s0, s1, t1 - 0.35, t1, DECK + 0.07, z1); slab(white, s0, s1, t0 + 0.35, t1 - 0.35, z1 - 0.4, z1)
    const f: Place = (t, z, w) => L(s1 - 0.35 + w, t, z); poly(glass, [[t0 + 0.35, DECK], [t1 - 0.35, DECK], [t1 - 0.35, z1 - 0.4], [t0 + 0.35, z1 - 0.4]].map((e) => f(e[0], e[1], 0)), L(1, 0, 0)); strut(dark, f, 2.49, 2.61, DECK, z1 - 0.35, -0.02, 0.07) }

  // ---- the hall over the lanes: glass between two white bands, its end leaning out
  const hall = (z: number): P2[] => [[8, sw(8, 0.45)], [ee(z) - 0.45, sw(ee(z) - 0.45, 0.45)], [ee(z) - 0.45, NE - 0.45], [8, NE - 0.45]]
  prism(glass, hall, SILL - 0.05, BASE + 0.05, [false, false])
  const low = (z: number): P2[] => [[14, sw(14)], [ee(z), sw(ee(z))], [ee(z), NE], [14, NE]]; prism(white, low, UND, SILL)
  prism(white, (z) => [[ee(z) - 1.75, 9.4], [ee(z), 9.4], [ee(z), NE], [ee(z) - 1.75, NE]], SILL, BASE, [false, false]); prism(white, (z) => [[ee(z) - 2.1, sw(ee(z) - 2.1)], [ee(z), sw(ee(z))], [ee(z), -3.6], [ee(z) - 2.1, -3.6]], SILL, BASE, [false, false])
  const zs = [1, 2, 3].map((k) => SILL + ((BASE - SILL) * k) / 4), hb = fine ? 0.045 : 0.07
  const front: [Place, number, number, number][] = [[ne, 9.2, 47.4, 21], [south, 15.2, 47.2, 17]]
  for (const [f, a, b, n] of front) { for (const z of fine ? zs : [zs[1]]) strut(grey, f, a - 0.6, b + 0.2, z - hb, z + hb, -0.5, -0.33); for (let i = 1; i < n; i++) if (fine || i % 2) { const s = a + ((b - a) * i) / n; strut(grey, f, s - hb, s + hb, SILL, BASE, -0.5, fine ? -0.3 : -0.33) } }
  { const f: Place = (t, z, w) => L(ee(z) + w, t, z); for (const z of fine ? zs : [zs[1]]) strut(grey, f, -3.6, 9.4, z - hb, z + hb, -0.5, -0.33); for (let i = 1; i < 7; i++) if (fine || i % 2) { const t = -3.6 + (13 * i) / 7; strut(grey, f, t - hb, t + hb, SILL, BASE, -0.5, fine ? -0.3 : -0.33) } }

  // ---- the building under it: grey walls to the street and the yard, a glazed corner to the south-west
  const W = -0.35, wneP: Place = (s, z, w) => ne(s, z, W + w), up = Array.from({ length: 11 }, (_, k) => 7.1 - k * 2.07), wh = [...up.map((s) => [s - 0.55, s + 0.55, 5, 6.6]), ...up.filter((_, k) => fine || k !== 5).map((s, k) => [s - 0.55, s + 0.55, k % 4 === 2 ? 0.95 : 1.7, 3.2]), [0.7, 3.9, 9.3, 11]]
  wall(grey, wneP, (z) => [A[0], z < 7.6 ? 15.9 : 8.6], FOOT, 7.6, wh.slice(0, -1)); wall(grey, wneP, () => [A[0], 8.6], 7.6, BASE, wh.slice(-1)); for (const h of wh) window(wneP, h, grey, dark)
  poly(grey, [L(8.6, NE + W, 7.6), L(8.6, NE + W, BASE), L(8.6, NE - 1.2, BASE), L(8.6, NE - 1.2, 7.6)], L(1, 0, 0))
  const wn: Place = (t, z, w) => west(t, z, W + 0.35 + w)
  wall(grey, wn, () => [-6.9, NE + W], FOOT, BASE, [[-5.4, -2.4, 0.9, 3.5]])
  poly(grey, [L(15.9, NE + W, FOOT), L(15.9, sw(15.9, 0.5), FOOT), L(15.9, sw(15.9, 0.5), UND), L(15.9, NE + W, UND)], L(1, 0, 0)); poly(grey, [L(A[0], -6.9, FOOT), L(A[0], -6.9, BASE), L(A[0] + 1, -6.9, BASE), L(A[0] + 1, -6.9, FOOT)], L(0, -1, 0))
  // white portals: the two street doors, the ends of the wall beside the lanes
  function portal(f: Place, a: number, b: number, z1: number, d0: number, d1: number) {
    box(white, f, a, a + 0.45, FOOT, z1, d0, d1); box(white, f, b - 0.45, b, FOOT, z1, d0, d1); box(white, f, a + 0.45, b - 0.45, z1 - 0.5, z1, d0, d1)
    poly(white, [f(a + 0.45, z1 - 0.5, d1), f(b - 0.45, z1 - 0.5, d1), f(b - 0.45, z1 - 0.5, d0), f(a + 0.45, z1 - 0.5, d0)], [0, 0, -1])
    poly(glass, [f(a + 0.45, FOOT, d0 + 0.12), f(b - 0.45, FOOT, d0 + 0.12), f(b - 0.45, z1 - 0.5, d0 + 0.12), f(a + 0.45, z1 - 0.5, d0 + 0.12)], sub(f(0, 0, 1), f(0, 0, 0)))
    const c = (a + b) / 2; strut(dark, f, c - 0.06, c + 0.06, FOOT, z1 - 0.45, d0 + 0.08, d0 + 0.2); strut(dark, f, a + 0.4, b - 0.4, z1 - 1.25, z1 - 1.12, d0 + 0.08, d0 + 0.18)
  }
  portal(wn, -5.75, -2.05, 3.9, -0.25, 0.5); portal((t, z, w) => L(-15.7 - w, t, z), -18.6, -15.6, 4.1, 0.22, 1.1)
  slab(white, 14.4, 17.2, NE - 0.7, NE, FOOT, UND, [false, false]); slab(white, 14, 17, sw(14, 0.1), sw(17, 0.7), FOOT, UND, [false, true])
  slab(grey, A[0] + 0.62, A[0] + 1, sw(A[0] + 0.8, 0.27), sw(A[0] + 0.8, 0.65), FOOT, BASE, [false, false])
  // the glazed corner with its level fins
  const gc = (d: number): P2[] => [[A[0] + 0.8 + d, sw(A[0] + 0.8 + d, 0.45 + d)], [14.2, sw(14.2, 0.45 + d)], [14.2, sw(14.2, 4)], [A[0] + 0.8 + d, -6.9]]
  poly(glass, [L(...gc(0)[0], FOOT), L(...gc(0)[1], FOOT), L(...gc(0)[1], BASE), L(...gc(0)[0], BASE)], L(0, -1, 0)); poly(glass, [L(...gc(0)[0], FOOT), L(...gc(0)[3], FOOT), L(...gc(0)[3], BASE), L(...gc(0)[0], BASE)], L(-1, 0, 0))
  const fins = fine ? 11 : 5, gw: Place = (t, z, w) => L(A[0] + 0.8 - w, t, z), tw = gc(0)[0][1], sf: Place = (s, z, w) => south(s, z, w - 0.45)
  for (let k = 1; k <= fins; k++) { const z = 0.7 + ((BASE - 0.7) * k) / (fins + 1); strut(grey, gw, tw - 0.1, -6.9, z - hb, z + hb, -0.03, 0.14); strut(grey, sf, A[0] + 0.85, 6.6, z - hb, z + hb, -0.03, 0.14) }
  for (let i = 1; i < 12; i++) if (fine || i % 3 === 0) { const t = tw + ((-6.9 - tw) * i) / 12; strut(grey, gw, t - hb, t + hb, FOOT, BASE, -0.03, 0.1); const s = A[0] + 0.8 + ((6.4 - A[0] - 0.8) * i) / 12; strut(grey, sf, s - hb, s + hb, FOOT, BASE, -0.03, 0.1) }
  box(grey, sf, 6.4, 14.4, 7.4, BASE + 0.2, -0.1, 0.3); poly(grey, [sf(6.4, 7.4, 0.3), sf(14.4, 7.4, 0.3), sf(14.4, 7.4, -0.1), sf(6.4, 7.4, -0.1)], [0, 0, -1]); box(grey, sf, 6.4, 14.3, FOOT, 7.4, -0.1, 0.1)
  if (fine) { for (const s of [7.9, 12.1]) strut(dark, sf, s - 0.04, s + 0.04, 8.2, 11.4, 0.28, 0.36); strut(dark, sf, 7.9, 12.1, 11.36, 11.44, 0.28, 0.36) }
  box(dark, sf, 12.7, 13.8, 8.3, 10.6, 0.25, 0.36)

  // ---- the lanes under the hall: columns, cabins
  for (const s of [21.9, 28.4, 34.9, 41.4, 47]) for (const t of [NE - 1.1, 1.6, sw(s, 1.3)]) { if (t === 1.6 && (s > 45 || !fine)) continue; pole(grey, s, t, 0.3, FOOT, UND + 0.02, fine ? 16 : 6) }
  for (const s of [24.8, 31.4, 38]) { slab(white, s - 1.1, s + 1.1, -4.4, 1, FOOT, 3.5); if (fine) slab(dark, s - 1.15, s + 1.15, -4.45, 1.05, 3.5, 3.65); if (fine) for (const e of [-1, 1]) { const f: Place = (t, z, w) => L(s + e * (1.1 + w), t, z); box(glass, f, -3.9, -0.9, 1.8, 3, -0.02, 0.05); if (fine) { strut(dark, f, -2.5, -2.4, 1.8, 3, 0, 0.1); box(dark, f, -0.5, 0.5, 0.6, 2.9, -0.02, 0.05) } } }

  // ---- the stair from the terrace past the hall to the yard
  /** A run of stairs or a landing between two solid sides; from a to b along s or t, `deck` its floor at both ends. */
  function flight(at: Place, a: number, b: number, za: number, zb: number, c0: number, c1: number, steps = 0) {
    const th = 0.32, pr = 1, r: V3[][] = [[a, za], [b, zb]].map(([x, z]) => [at(x, z - th, c0), at(x, z - th, c1), at(x, z, c1), at(x, z, c0)])
    if (fine) body(grey, r); for (const [u, v] of fine ? [[c0, c0 + 0.13], [c1 - 0.13, c1]] : [[c0, c1]]) body(grey, [[a, za], [b, zb]].map(([x, z]) => [at(x, z - th - 0.12, u), at(x, z - th - 0.12, v), at(x, z + (fine ? pr : 0.7), v), at(x, z + (fine ? pr : 0.7), u)]))
    if (fine) for (let i = 0; i < steps; i++) { const x0 = a + ((b - a) * i) / steps, x1 = a + ((b - a) * (i + 1)) / steps, z = Math.max(za, zb) - (Math.abs(za - zb) * (za > zb ? i : steps - i - 1)) / steps, q = [[x0, z - 0.4], [x1, z - 0.4], [x1, z], [x0, z]]; body(grey, [q.map((e) => at(e[0], e[1], c0 + 0.12)), q.map((e) => at(e[0], e[1], c1 - 0.12))], [false, false]) }
  }
  const along: Place = (s, z, t) => L(s, t, z), outw: Place = (t, z, s) => L(s, t, z)
  flight(along, 39, 35.2, 13.95, 13.95, NE + 0.05, 15); flight(along, 35.2, 30.1, 13.95, 11.3, NE + 0.05, 15, 15); flight(along, 30.1, 27.2, 11.3, 11.3, NE + 0.05, 15); flight(along, 27.2, 22.6, 11.3, 8.05, NE + 0.05, 15, 18); flight(along, 22.6, 8.6, 8.05, 8.05, NE - 0.45, 15)
  flight(outw, 15, 16.2, 8.05, 8.05, 8.5, 11.9); flight(outw, 16.2, 24.6, 8.05, 4.5, 8.5, 11.9, 20); flight(outw, 24.6, 28.9, 4.5, 4.5, 6.6, 11.9); flight(along, 6.6, 0.7, 4.5, 0.75, 25.7, 28.9, 20)
  slab(grey, 38.6, 39.1, NE - 0.9, 15, DECK, 14.95) // the landing's end on the parapet
  if (fine) for (const [s, t, z] of [[29.8, 14.7, 10.9], [27.5, 14.7, 10.9], [18.5, 14.7, 7.7], [22, 14.7, 7.7]]) if (s > 25) slab(grey, s - 0.1, s + 0.1, NE - 0.05, t, z - 0.25, z); else slab(grey, s - 0.14, s + 0.14, t - 0.28, t, FOOT, z)
  for (const [s, t] of [[7, 25], [11.5, 25], [7, 28.4], [11.5, 28.4]]) slab(grey, s - 0.14, s + 0.14, t - 0.14, t + 0.14, FOOT, 4.2)
  { const f: Place = (s, z, w) => L(s, NE - 0.45 + w, z); box(dark, f, 11.4, 13.6, 8.1, 10.6, -0.02, 0.08) }
  // the white shelter beside it
  slab(white, 12.7, 17.1, 14.6, 25.8, 3.15, 3.33); for (const s of [13, 16.8]) for (const t of fine ? [15, 20.2, 25.4] : [15, 25.4]) slab(dark, s - 0.06, s + 0.06, t - 0.06, t + 0.06, FOOT, 3.17)

  // ---- the fixed passenger bridge
  const roofZ = (t: number) => (t > -73 ? 11.6 + ((t + 17) * (17.25 - 11.6)) / -56 : 17.25), cs = (t: number) => (t > -45 ? 25.4 - ((t + 17) * 3.4) / -28 : 21.95 + ((t + 45) * 0.4) / -150), hw = (t: number) => (t > -45 ? 2.1 - ((t + 17) * 0.3) / -28 : 1.8)
  const END = -193, joints = [-16.2, -45, -73, END], cut = (t: number): V3 => [cs(t), hw(t), roofZ(t)]
  const lay = (p: Part, a: number, b: number, z0: number, z1: number, d: number, caps: [boolean, boolean] = [true, true]) => body(p, [a, b].map((t) => { const [c, h, z] = cut(t), k = h + d; return [L(c - k, t + (c - k - 25) * (t > -18 ? dir[1] / dir[0] : 0), z + z0), L(c + k, t + (c + k - 25) * (t > -18 ? dir[1] / dir[0] : 0), z + z0), L(c + k, t + (c + k - 25) * (t > -18 ? dir[1] / dir[0] : 0), z + z1), L(c - k, t + (c - k - 25) * (t > -18 ? dir[1] / dir[0] : 0), z + z1)] }), caps)
  for (let i = 0; i < 3; i++) { const a = joints[i], b = joints[i + 1], c: [boolean, boolean] = [false, false]; lay(grey, a, b, -3.35, -2.5, 0, c); lay(glass, a, b, -2.55, -0.2, -0.16, c); lay(grey, a, b, -0.22, 0, 0.12, c) }
  // solar panels in fields between the skylights
  const PV = !fine ? [[-33, -45], [-45, -71], [-75, -102], [-104, -131], [-133, -160], [-162, -189]] : [[-33, -40], [-41.5, -45], [-45, -57], [-59, -71], [-75, -87.5], [-89.5, -102], [-104, -116.5], [-118.5, -131], [-133, -145.5], [-147.5, -160], [-162, -174.5], [-176.5, -189]]
  for (const [a, b] of PV) lay(dark, a, b, -0.02, 0.1, -0.35)
  const gap = fine ? 2.95 : 11.8
  for (let t = -20; t > END + 1; t -= gap) for (const e of [-1, 1]) { const g: Place = (x, z, w) => { const [c, h, y] = cut(t); return L(c + e * (h - 0.16 + w), t + x, y + z) }; strut(grey, g, -0.09, 0.09, -2.52, -0.2, -0.05, 0.13) }
  if (fine) for (const e of [-1, 1]) for (const z of [-1.5, -1.95]) for (let i = 0; i < 3; i++) { const q = (t: number, w: number, y: number) => { const [c, h, r] = cut(t); return L(c + e * (h - 0.16 + w), t, r + z + y) }, a = joints[i] - (i ? 0 : 3), b = joints[i + 1]; body(grey, [a, b].map((t) => [q(t, -0.02, -0.03), q(t, 0.07, -0.03), q(t, 0.07, 0.03), q(t, -0.02, 0.03)]), [false, false]) }
  // its trestles, a stair on the first and the fifth, the round head at the berth
  for (const [t, st] of [[-50.7, 1], [-75, 0], [-107, 0], [-137.5, 0], [-164.5, 1]]) {
    const [c, h, y] = cut(t), z = y - 3.35; for (const e of [-1, 1]) slab(grey, c + e * (h - 0.25) - 0.2, c + e * (h - 0.25) + 0.2, t - 0.2, t + 0.2, FOOT, z + 0.02, [false, false])
    slab(grey, c - h, c + h, t - 0.22, t + 0.22, z - 0.45, z + 0.02)
    if (!st || (!fine && t < -60)) continue
    const s0 = c - h - 3, s1 = c - h - 0.1, dk = y - 2.5; for (const q of [t - 1.8, t + 1.8]) slab(grey, s0 - 0.12, s0 + 0.12, q - 0.12, q + 0.12, FOOT, dk + 1.05)
    const n = 4, dz = (dk - 0.5) / n; let y0 = dk
    slab(dark, s0, s1 + 0.05, t - 1.6, t - 0.9, dk - 0.12, dk)
    for (let k = 0; k < n; k++) {
      const f = k % 2 ? -1 : 1, x0 = k % 2 ? s0 : s0 + 1.5, x1 = x0 + 1.4, a = t - f * 1.55, b = t + f * 1.55, zq = y0 - dz
      const g: Place = (v, z, w) => L(w, v, z); body(dark, [[a, y0], [b, zq]].map(([v, u]) => [g(v, Math.max(FOOT, u - 0.25), x0), g(v, Math.max(FOOT, u - 0.25), x1), g(v, u, x1), g(v, u, x0)]))
      if (fine) for (const x of [x0, x1 - 0.05]) body(dark, [[a, y0], [b, zq]].map(([v, u]) => [g(v, u + 0.95, x), g(v, u + 0.95, x + 0.05), g(v, u + 1.02, x + 0.05), g(v, u + 1.02, x)]))
      if (fine) for (const x of [x0, x1 - 0.05]) for (let i = 0; i <= 2; i++) { const v = a + (b - a) * (i / 2) * 0.98 + (b - a) * 0.01, u = y0 + (zq - y0) * ((v - a) / (b - a)); slab(dark, x, x + 0.05, v - 0.025, v + 0.025, u - 0.1, u + 0.97, [false, false]) }
      if (k < n - 1) slab(dark, s0, s1 - 0.05, Math.min(b, b + f * 0.9), Math.max(b, b + f * 0.9), zq - 0.12, zq)
      y0 = zq
    }
  }
  { const [c, , y] = cut(END), t = END - 1.6; slab(white, c - 2.3, c + 2.3, t - 2.2, t + 2.2, y - 3.5, y + 0.25); pole(grey, c, t, 0.95, FOOT, y - 3.48, fine ? 24 : 10); slab(dark, c - 2.35, c + 2.35, t - 2.25, t + 2.25, y + 0.05, y + 0.12) }

  // ---- names on the walls: raised white letters, slanting
  const name = (at: Place, u: number, z: number, h: number, width: number) => { const f: Place = (a, b, d) => at(u + a * width + b * h * 0.18, z + b * h, d); fine ? lettering(white, 'SCHWEDENKAI', 4, 0.16, f) : strokes(white, SPARE, { width: 0.17, depth: 0.16, place: f }) }
  const signNE: Place = (u, z, w) => neR(u, z, W + w), signW: Place = (u, z, w) => westR(u, z, w), glassW: Place = (u, z, w) => L(A[0] + 0.62 - w, -u, z), glassS: Place = (u, z, w) => southR(u, z, w - 0.27)
  name(signNE, 2.8, 9.15, 1.2, 1.96); name(signW, -11.4, 8.95, 1.2, 1.92); name(glassS, -3.5, 10.2, 1.05, 1.44)
  stena(blue, red, white, signNE, 2.8, 7.65, 0.95, fine, false, fine); stena(blue, red, white, glassW, 15.6, 9, 1.25, fine, true, fine); stena(blue, red, white, glassS, -14.4, 10.2, 0.95, fine, true, fine)

  for (const p of [white, grey, dark, glass, blue, red]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= FOOT
  return [
    { part: white, material: finish('schwedenkai-white', 0xe9ebec, 0.6) as MaterialSpec },
    { part: grey, material: finish('schwedenkai-grey', 0xa9a9af, 0.8) as MaterialSpec },
    { part: dark, material: finish('schwedenkai-dark', 0x474c55, 0.7) as MaterialSpec },
    { part: glass, material: { ...PALETTE.window, color: 0x587685 } as MaterialSpec },
    { part: blue, material: finish('neon-schwedenkai-blue', 0x27458f, 0.6) as MaterialSpec },
    { part: red, material: finish('neon-schwedenkai-red', 0xc22a2c, 0.6) as MaterialSpec },
  ].filter((e) => e.part.triangles)
}

for (const fine of [false, true]) {
  const parts = terminal(fine), cap = fine ? [40000, 1.5e6] : [5000, 245000]
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0), bytes = writeGlb(ID, parts).length, add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const o = writeGlb(ID, parts); writeFileSync(`models/${ID}${fine ? '.detail' : ''}.glb`, o)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', o.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
}
