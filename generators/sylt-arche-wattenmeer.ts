/**
 * Arche Wattenmeer, Hoernum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-arche-wattenmeer.ts
 *
 * Former Catholic church St. Josef, blessed in 1962, since 2013 the Wadden Sea
 * exhibition of the Schutzstation Wattenmeer: a red brick hall under one big
 * roof, its ridge nearer the south wall, a house-shaped concrete window over
 * the entrance, and the station's house joined to it by a low link. State of
 * October 2026.
 *
 * Model frame: x along the ridge (10.03 degrees south of east), y to its left
 * (north), z up, metres; numbers below are in the survey frame (centre 8.2864
 * 54.7632, turned by the same angle) and in metres NHN. Bearing 10.03.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de: end walls and direction (LoD2),
 * ridge heights, roof outline (aerial view, 0.2 m surface model), ground.
 * From photos, by fitting eleven cameras to the measured corners: long walls,
 * eaves, all openings, canopy, signs, dormer, panels (about +-0.15 m).
 * Published (https://de.wikipedia.org/wiki/Arche_Wattenmeer): history.
 * Estimated: depth of recesses, inner sides of link and house.
 * Doubtful: the surface model shows the south eave 1 m higher than every
 * photo; the photos agree with each other and were followed. The west side of
 * the link and the house's north wall are only partly in view.
 * Left out: the wooden play ark, flagpole, sea mark, fences and the bin store,
 * which stand apart; the photo on the banner.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - 20261018_xl_1053-Arche_Wattenmeer.jpg, ..._(42693).jpg, ..._(83592).jpg, Molgreen, CC BY-SA 3.0: south-east, east
 * - 20261018_xl_1139-Arche_Wattenmeer.jpg, ..._(81351).jpg, ..._(47326).jpg, ..._(31079).jpg, ..._(74279).jpg, Molgreen, CC BY-SA 3.0: south-west, south, entrance
 * - 20170410_xl_P1100748-Hoernum-Arche-Wattenmeer.jpg, Molgreen, CC BY-SA 4.0: south-east (position of the corners)
 * - Ehemalige_St.Josefs-Kirche_Hoernum_2018_NE.jpg, ..._2018_SW.jpg, ..._2024_E.jpg, Hans G. Oberlack, CC BY 4.0: north-east, south-west, east
 */
import { Pen, type Pt, strokes } from './lettering'
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type Prof, slab, verge, zAt } from './sylt-rathaus'
import { type Face, type Layer, poly, rect, relief, stroke, type UZ, write } from './sylt-st-severin'
import { type Hole, wall } from './sylt-st-thomas'

/** Survey frame to anchor, and metres NHN to the model's y. */
const CX = 1.6, CY = 3, Z0 = 3.8
/** A wall seen from outside: `u` is the survey coordinate along it (x or y), z in NHN. */
const south = (y: number): Face => (u, z, d = 0) => [u - CX, y - CY + d, z - Z0]
const north = (y: number): Face => (u, z, d = 0) => [-u - CX, y - CY - d, z - Z0] // u = -x
const east = (x: number): Face => (u, z, d = 0) => [x - CX - d, u - CY, z - Z0]
const west = (x: number): Face => (u, z, d = 0) => [x - CX + d, -u - CY, z - Z0] // u = -y

// ---- walls and roofs
const W = { x0: -9.31, x1: 12.57, y0: -10.57, y1: 5.02 }, H = { x0: -12.85, x1: -0.65, y0: 12.5, y1: 21.7 }, K = { x0: -8.57, x1: -3.3 }
const BAY = { y0: -8.97, y1: -1.45, x: 12.71 }
const CH: Prof = [[-11.32, 10.72], [-5.15, 14.28], [5.85, 7.9]]
const HO: Prof = [[12, 7.05], [12.8, 7.6], [17.1, 11.75], [21.4, 7.6], [22.2, 7.05]]
const LI: Prof = [[-9.25, 7.05], [-6, 9.82], [-2.75, 7.05]]
const DO: Prof = [[18.1, 10.78], [21.45, 9.5]]
const DORM = { x0: -9.45, x1: -3.85, y: 21.05 }

type Letter = [number, (p: Pen, serif: boolean) => void]
const feet = (p: Pen, on: boolean, z: number, ...xs: number[]) => { if (on) for (const x of xs) p.moveTo([x - 0.11, z]).lineTo([x + 0.11, z]) }
const arc = (p: Pen, x: number, y: number, rx: number, ry: number, from: number, to: number, n: number) => {
  for (let i = 0; i <= n; i++) { const a = ((from + ((to - from) * i) / n) * Math.PI) / 180, q: Pt = [x + rx * Math.cos(a), y + ry * Math.sin(a)]; if (i) p.lineTo(q); else p.moveTo(q) }
}
/** Roman capitals as centre lines, in cap heights: [width, strokes]. */
const LET: Record<string, Letter> = {
  A: [0.74, (p, s) => { p.moveTo([0.09, 0.04]).lineTo([0.37, 0.98]).lineTo([0.65, 0.04]); p.moveTo([0.2, 0.34]).lineTo([0.54, 0.34]); feet(p, s, 0.04, 0.1, 0.64) }],
  R: [0.66, (p, s) => { p.moveTo([0.13, 0.04]).lineTo([0.13, 0.95]).lineTo([0.3, 0.95]).quadTo([0.52, 0.94], [0.52, 0.73], 3).quadTo([0.52, 0.5], [0.28, 0.49], 3).lineTo([0.18, 0.49]); p.moveTo([0.32, 0.46]).lineTo([0.6, 0.04]); feet(p, s, 0.04, 0.13) }],
  C: [0.72, (p) => { arc(p, 0.4, 0.5, 0.34, 0.46, 45, 315, 9) }],
  H: [0.78, (p, s) => { for (const x of [0.13, 0.65]) p.moveTo([x, 0.04]).lineTo([x, 0.96]); p.moveTo([0.18, 0.51]).lineTo([0.6, 0.51]); feet(p, s, 0.04, 0.13, 0.65); feet(p, s, 0.96, 0.13, 0.65) }],
  E: [0.58, (p) => { p.moveTo([0.52, 0.95]).lineTo([0.13, 0.95]).lineTo([0.13, 0.05]).lineTo([0.54, 0.05]); p.moveTo([0.18, 0.51]).lineTo([0.44, 0.51]) }],
  W: [1.0, (p, s) => { for (const [a, b] of [[0.08, 0.29], [0.5, 0.29], [0.5, 0.71], [0.92, 0.71]]) p.moveTo([a, 0.96]).lineTo([b, 0.03]); feet(p, s, 0.96, 0.08, 0.5, 0.92) }],
  T: [0.64, (p, s) => { p.moveTo([0.04, 0.95]).lineTo([0.6, 0.95]); p.moveTo([0.32, 0.9]).lineTo([0.32, 0.04]); feet(p, s, 0.04, 0.32) }],
  N: [0.78, (p, s) => { p.moveTo([0.13, 0.04]).lineTo([0.13, 0.96]); p.moveTo([0.65, 0]).lineTo([0.65, 0.96]); p.moveTo([0.16, 0.92]).lineTo([0.62, 0.06]); feet(p, s, 0.04, 0.13); feet(p, s, 0.96, 0.65) }],
  M: [0.94, (p, s) => { p.moveTo([0.12, 0.04]).lineTo([0.16, 0.96]); p.moveTo([0.82, 0.04]).lineTo([0.78, 0.96]); p.moveTo([0.2, 0.92]).lineTo([0.47, 0.12]).lineTo([0.74, 0.92]); feet(p, s, 0.04, 0.12, 0.82) }],
  S: [0.54, (p) => { p.moveTo([0.45, 0.76]).quadTo([0.43, 0.95], [0.27, 0.95], 3).quadTo([0.09, 0.95], [0.09, 0.74], 3).quadTo([0.09, 0.6], [0.27, 0.5], 2).quadTo([0.46, 0.4], [0.46, 0.25], 2).quadTo([0.46, 0.05], [0.27, 0.05], 3).quadTo([0.09, 0.05], [0.07, 0.26], 3) }],
  J: [0.36, (p) => { p.moveTo([0.22, 0.96]).lineTo([0.22, 0.05]).quadTo([0.2, -0.15], [0.02, -0.16], 3) }],
  O: [0.78, (p) => { arc(p, 0.39, 0.5, 0.31, 0.46, 0, 360, 14) }],
  F: [0.54, (p) => { p.moveTo([0.5, 0.95]).lineTo([0.13, 0.95]).lineTo([0.13, 0]); p.moveTo([0.18, 0.51]).lineTo([0.42, 0.51]) }],
  '.': [0.2, (p) => { p.moveTo([0.1, 0.02]).lineTo([0.1, 0.14]) }], ' ': [0.34, () => {}],
}
function text(part: Part, F: Face, words: string, u0: number, u1: number, z: number, h: number, weight: number, off: number, thick: number, serif: boolean) {
  const gap = 0.07, total = [...words].reduce((s, c) => s + LET[c][0] + gap, -gap), k = (u1 - u0) / total, pen = new Pen()
  let u = 0
  for (const c of words) { const l = new Pen(); LET[c][1](l, serif); pen.add(l, u); u += LET[c][0] + gap }
  strokes(part, pen.paths as Pt[][], { width: weight, depth: 1, back: off > 0.02, place: (a, b, d) => F(u0 + a * k, z + b * h, -off - d * thick) })
}

export function build(detail: boolean): Layer[] {
  const brick = new Part(), roof = new Part(), trim = new Part(), pale = new Part(), glass = new Part(), blue = new Part()
  const box = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const p = (x: number, y: number, z: number): V3 => [x - CX, y - CY, z - Z0], q = (z: number) => [p(x0, y0, z), p(x1, y0, z), p(x1, y1, z), p(x0, y1, z)], a = q(z0), b = q(z1)
    poly(part, a, [0, 0, -1]); poly(part, b, [0, 0, 1])
    ;([[0, 1, [0, -1, 0]], [1, 2, [1, 0, 0]], [2, 3, [0, 1, 0]], [3, 0, [-1, 0, 0]]] as [number, number, V3][]).forEach(([i, j, n]) => poly(part, [a[i], a[j], b[j], b[i]], n))
  }
  /** A brick wall along F from u0 to u1, its top a little inside the roof. */
  const bricks = (F: Face, u0: number, u1: number, top: (u: number) => number, holes: Hole[] = [], breaks: number[] = []) =>
    wall(brick, (u, z, d) => F(u + u0, z + Z0, d), u1 - u0, (u) => top(u + u0) - Z0, holes.map((h) => ({ ...h, u: [h.u[0] - u0, h.u[1] - u0], lo: [h.lo[0] - Z0, h.lo[1] - Z0], hi: [h.hi[0] - Z0, h.hi[1] - Z0] })), breaks.map((b) => b - u0))
  const hole = (u0: number, u1: number, z0: number, z1: number, fill = glass, depth = 0.16, reveal = brick): Hole => ({ u: [u0, u1], lo: [z0, z0], hi: [z1, z1], depth, fill, reveal })
  /** Frame bars standing on glass that lies `d` deep: round the edge, at the rails and at the posts. */
  const frame = (F: Face, u0: number, u1: number, z0: number, z1: number, d: number, rails: number[] = [], posts: number[] = [], w = 0.08, top: [number, number] = [z1, z1]) => {
    const out = -(d - 0.07), sunk = d + 0.02, at = (u: number) => top[0] + ((top[1] - top[0]) * (u - u0)) / (u1 - u0)
    relief(trim, F, [[u0, z0], [u0 + w, z0], [u0 + w, at(u0 + w)], [u0, at(u0)]], out, sunk); relief(trim, F, [[u1 - w, z0], [u1, z0], [u1, at(u1)], [u1 - w, at(u1 - w)]], out, sunk)
    relief(trim, F, rect(u0 + w, u1 - w, z0, z0 + w), out, sunk); relief(trim, F, [[u0 + w, at(u0 + w) - w], [u1 - w, at(u1 - w) - w], [u1 - w, at(u1 - w)], [u0 + w, at(u0 + w)]], out, sunk)
    for (const z of rails) relief(trim, F, rect(u0 + w, u1 - w, z - 0.05, z + 0.05), out, sunk)
    for (const u of posts) relief(trim, F, rect(u - 0.05, u + 0.05, z0 + w, z1 - w), out, sunk)
  }
  /** Bricks on end over an opening. */
  const soldiers = (F: Face, u0: number, u1: number, z: number, h = 0.24) => {
    if (!detail) return
    const n = Math.max(2, Math.round((u1 - u0) / 0.155)), s = (u1 - u0) / n
    for (let i = 0; i < n; i++) relief(brick, F, rect(u0 + i * s + 0.015, u0 + (i + 1) * s - 0.015, z, z + h), 0.022, 0.01)
  }

  // ------------------------------------------------------------ roofs: slabs, tile courses, boards
  const across = (a: number, c: number, z: number): V3 => [c - CX, a - CY, z - Z0], along = (a: number, c: number, z: number): V3 => [a - CX, c - CY, z - Z0]
  const under = (p: Prof, c: number) => zAt(p, c) - 0.16
  slab(roof, along, CH, () => -10.13, () => 13.4)
  slab(roof, along, HO, () => -13.22, () => -0.3)
  slab(roof, across, LI, () => 2.2, () => 15.3)
  slab(roof, along, DO, () => -9.85, () => -3.5)
  /** Rows of tiles, each lapping 4 cm over the one below. */
  const courses = (M: typeof along, prof: Prof, a0: (c: number) => number, a1: (c: number) => number) => {
    if (!detail) return
    for (let i = 0; i < prof.length - 1; i++) {
      const up = prof[i + 1][1] > prof[i][1], [lo, hi] = up ? [prof[i], prof[i + 1]] : [prof[i + 1], prof[i]], l = Math.hypot(hi[0] - lo[0], hi[1] - lo[1]), n = Math.max(1, Math.round(l / 0.36))
      for (let k = 0; k < n; k++) {
        const c = lo[0] + ((hi[0] - lo[0]) * k) / n, d = lo[0] + ((hi[0] - lo[0]) * (k + 1)) / n, z = zAt(prof, c), y = zAt(prof, d), q = [M(a0(c), c, z + 0.045), M(a1(c), c, z + 0.045), M(a1(d), d, y + 0.004), M(a0(d), d, y + 0.004)]
        const e = M(0, c, 0), f = M(0, d, 0), down: V3 = [e[0] - f[0], e[1] - f[1], 0]
        poly(roof, q, [0, 0, 1]); poly(roof, [q[0], q[1], M(a1(c), c, z - 0.02), M(a0(c), c, z - 0.02)], down)
        for (const [a, s] of [[a0, -1], [a1, 1]] as const) { const o = M(0, c, 0), t = M(s, c, 0); poly(roof, [M(a(c), c, z - 0.01), M(a(c), c, z + 0.045), M(a(d), d, y + 0.004)], [t[0] - o[0], t[1] - o[1], 0]) }
      }
    }
  }
  courses(along, CH, () => -10.13, () => 13.4); courses(along, HO, () => -13.22, () => -0.3); courses(across, LI, () => 2.2, () => 15.3); courses(along, DO, () => -9.85, () => -3.5)
  // ridge tiles
  const ridge = (M: typeof along, a0: number, a1: number, c: number, z: number, s: number) => {
    const p: UZ[] = [[-0.16, 0.03 - 0.16 * s], [-0.08, 0.1], [0.08, 0.1], [0.16, 0.03 - 0.16 * s]]
    for (let i = 0; i < 3; i++) { const q = (a: number, [u, h]: UZ) => M(a, c + u, z + h), o = M(0, c, 0), t = M(0, c + p[i][0] + p[i + 1][0], 0); poly(roof, [q(a0, p[i]), q(a1, p[i]), q(a1, p[i + 1]), q(a0, p[i + 1])], i === 1 ? [0, 0, 1] : [t[0] - o[0], t[1] - o[1], 0.3]) }
    for (const [a, k] of [[a0, -1], [a1, 1]]) { const o = M(0, c, 0), t = M(k, c, 0); poly(roof, p.map(([u, h]) => M(a, c + u, z + h)), [t[0] - o[0], t[1] - o[1], 0]) }
  }
  ridge(along, -10.15, 13.42, -5.15, 14.28, 0.58); ridge(along, -13.24, -0.28, 17.1, 11.75, 0.97); ridge(across, 2.4, 15.1, -6, 9.82, 0.85)
  // slate-blue boards along the gables
  const boards = (x0: number, x1: number, prof: Prof, w: number) => {
    const E = east(x1), O = west(x0)
    for (let i = 0; i < prof.length - 1; i++) { const a = prof[i], b = prof[i + 1]; verge(trim, E, a, b, w); verge(trim, O, [-b[0], b[1]], [-a[0], a[1]], w) }
  }
  boards(-10.13, 13.4, CH, 0.42)
  boards(-13.22, -0.3, HO, 0.3)
  // boxed eaves: a tall board, the soffit back to the wall, a gutter in front
  const eave = (x0: number, x1: number, y: number, wallY: number, z: number, h: number) => {
    const s = Math.sign(wallY - y); box(trim, x0, x1, Math.min(y + s * 0.06, wallY + s * 0.1), Math.max(y + s * 0.06, wallY + s * 0.1), z - 0.12 - h, z - 0.12)
    box(trim, x0 - 0.02, x1 + 0.02, Math.min(y - s * 0.09, y + s * 0.05), Math.max(y - s * 0.09, y + s * 0.05), z - 0.17, z - 0.04)
  }
  eave(-10.08, 13.34, -11.32, W.y0, 10.72, 0.38); eave(-10.08, -9.0, 5.85, W.y1, 7.9, 0.3); eave(-3, 13.34, 5.85, W.y1, 7.9, 0.3)
  eave(-13.17, -9.1, 12, H.y0, 7.05, 0.2); eave(-2.9, -0.35, 12, H.y0, 7.05, 0.2); eave(-13.17, -0.35, 22.2, H.y1, 7.05, 0.2)
  for (const [x, k, inner] of [[-9.25, 1, K.x0], [-2.75, -1, K.x1]]) { box(trim, Math.min(x + k * 0.06, inner + k * 0.1), Math.max(x + k * 0.06, inner + k * 0.1), 5.1, 12.4, 6.73, 6.93); box(trim, Math.min(x - k * 0.09, x + k * 0.05), Math.max(x - k * 0.09, x + k * 0.05), 5.95, 12, 6.88, 7.01) }

  // ------------------------------------------------------------ east front of the church
  const E = east(W.x1), B = east(BAY.x), G = 4.48, topE = (y: number) => under(CH, y)
  bricks(E, W.y0, BAY.y0 + 0.02, topE)
  bricks(E, BAY.y1 - 0.02, W.y1, topE, [hole(0.94, 2.07, 5.27, 6.4), hole(2.64, 3.72, 5.27, 6.4)])
  { // the big window: glass far back behind a frame and three posts of concrete, headed like a gable
    const L = -7.8, R = -2.56, M = -5.17, S = 11.78, A = 13.27, z0 = 7.26, D = 0.42
    bricks(B, BAY.y0, BAY.y1, topE, [
      { u: [L, M], lo: [z0, z0], hi: [S, A], depth: D, fill: glass, reveal: pale, open: { end: 1, shift: 0 } }, { u: [M, R], lo: [z0, z0], hi: [A, S], depth: D, fill: glass, reveal: pale, open: { end: 0, shift: 0 } },
      hole(-6.58, -3.85, G, 6.72, trim, 0.5, pale)], [-5.15])
    for (const [y, s] of [[BAY.y0, -1], [BAY.y1, 1]]) poly(brick, [E(y, Z0, 0.05), B(y, Z0), B(y, topE(y)), E(y, topE(y), 0.05)], [0, s, 0])
    const roofZ = (u: number) => A - ((A - S) * Math.abs(u - M)) / (R - M), t = 0.3
    const conc = (pts: UZ[]) => relief(pale, B, pts, 0.05, D + 0.02)
    conc([[L, z0], [L + 0.32, z0], [L + 0.32, roofZ(L + 0.32)], [L, S]]); conc([[R - 0.32, z0], [R, z0], [R, S], [R - 0.32, roofZ(R - 0.32)]])
    conc([[L + 0.3, roofZ(L + 0.3) - t], [M, A - t], [M, A], [L + 0.3, roofZ(L + 0.3)]]); conc([[M, A - t], [R - 0.3, roofZ(R - 0.3) - t], [R - 0.3, roofZ(R - 0.3)], [M, A]])
    const lights = [[-7.48, -6.69], [-6.27, -5.37], [-4.99, -4.13], [-3.7, -2.87]]
    for (let i = 0; i < 3; i++) { const a = lights[i][1], b = lights[i + 1][0], m = (a + b) / 2, h = (u: number) => roofZ(u) - 0.1; conc(i === 1 ? [[a, z0], [b, z0], [b, h(b)], [M, h(M)], [a, h(a)]] : [[a, z0], [b, z0], [b, h(b)], [m, h(m)], [a, h(a)]]) }
    lights.forEach(([a, b], i) => frame(B, a, b, z0, 12, D, [8.05, 8.84, 9.63, 10.45, 11.26, ...(i === 1 || i === 2 ? [12.05] : [])], [], 0.07, [roofZ(a) - t, roofZ(b) - t]))
    // a course of bricks on end follows the head
    if (detail) for (const [a, za, b, zb] of [[L, S, M, A], [M, A, R, S]]) for (let i = 0; i < 18; i++) {
      const p = (k: number, h: number): UZ => [a + (b - a) * k, za + (zb - za) * k + h]
      relief(brick, B, [p((i + 0.1) / 18, 0.03), p((i + 0.9) / 18, 0.03), p((i + 0.9) / 18, 0.3), p((i + 0.1) / 18, 0.3)], 0.022, 0.01)
    }
    if (detail) { // blue birds and whales on the panes
      const bird = (u: number, z: number, s: number) => { for (const k of [-1, 1]) relief(blue, B, [[u, z - 0.05 * s], [u + 0.3 * k * s, z + 0.24 * s], [u + 0.08 * k * s, z + 0.1 * s], [u, z + 0.08 * s]], 0.055 - D, D - 0.02) }
      for (const [u, z, s] of [[-7.05, 11.45, 0.6], [-7.1, 10.8, 0.9], [-5.8, 12.4, 0.7], [-5.75, 11.65, 0.8], [-5.8, 10.0, 0.7], [-4.55, 11.55, 1], [-4.5, 10.8, 0.7], [-4.5, 10.05, 1], [-3.3, 10.95, 1.1], [-3.3, 9.2, 1], [-7.05, 9.2, 0.5], [-4.5, 8.4, 0.6], [-5.8, 8.45, 0.7]]) bird(u, z, s)
      const whale = (u: number, z: number, s: number) => { relief(blue, B, [[u - 0.36 * s, z + 0.1 * s], [u - 0.2 * s, z - 0.12 * s], [u + 0.2 * s, z - 0.08 * s], [u + 0.36 * s, z + 0.02 * s], [u + 0.1 * s, z + 0.14 * s], [u - 0.2 * s, z + 0.17 * s]], 0.055 - D, D - 0.02) }
      whale(-7.08, 7.65, 0.85); whale(-5.8, 7.66, 1); whale(-3.3, 7.6, 0.6)
    }
    // the doors between white jambs
    relief(pale, B, rect(-6.58, -6.34, G, 6.72), 0.07, 0.52); relief(pale, B, rect(-4.09, -3.85, G, 6.72), 0.07, 0.52)
    for (const [a, b] of [[-6.34, -5.24], [-5.19, -4.09]]) { relief(glass, B, rect(a + 0.16, b - 0.16, 4.8, 6.35), -0.42, 0.52); if (detail) relief(pale, B, rect(b - 0.12, b - 0.08, 5.35, 5.85), -0.38, 0.52) }
  }
  // canopy with the blue name board
  box(trim, 12.6, 13.98, -7.8, -2.62, 6.6, 7.12)
  const C = east(13.98)
  relief(blue, C, rect(-7.87, -2.55, 6.65, 7.06), 0.07, 0.02)
  text(pale, C, 'ARCHE WATTENMEER', -7.32, -3.66, 6.72, 0.29, detail ? 0.062 : 0.07, 0.07, 0.05, detail)
  { const n = detail ? 16 : 8, r = (k: number, a: number): UZ => [-3.2 + k * Math.cos((a * 2 * Math.PI) / n), 6.84 + k * Math.sin((a * 2 * Math.PI) / n)]; for (let i = 0; i < n; i++) relief(pale, C, [r(0.06, i), r(0.14, i), r(0.14, i + 1), r(0.06, i + 1)], 0.12, 0) }
  // small windows, banner, map board, lamp and lettering
  for (const [a, b] of [[0.94, 2.07], [2.64, 3.72]]) { frame(E, a, b, 5.27, 6.4, 0.16); soldiers(E, a - 0.03, b + 0.03, 6.43) }
  relief(trim, E, rect(-0.92, 3.02, 6.92, 7.92), 0.07); relief(blue, E, rect(4.12, 4.68, 5.23, 6.18), 0.07)
  if (detail) {
    relief(glass, E, rect(1.75, 2.9, 7.02, 7.82), 0.13, -0.05); relief(pale, E, rect(-0.7, 1.1, 7.14, 7.24), 0.13, -0.05) // the banner's picture and line of text
    relief(pale, E, rect(4.2, 4.6, 5.45, 6.1), 0.13, -0.05)
    text(trim, B, 'ST. JOSEF', -2.62, -1.62, 5.93, 0.15, 0.03, 0, 0.05, false)
    relief(blue, B, rect(-3.7, -3.4, 5.42, 5.95), 0.05); relief(blue, B, rect(-3.28, -2.76, 5.72, 5.98), 0.05)
    for (const y of [-6.95, -3.5]) { relief(trim, B, rect(y - 0.05, y + 0.05, 6.1, 6.25), 0.16); relief(trim, B, rect(y - 0.13, y + 0.13, 6.25, 6.3), 0.24) }
    relief(pale, E, rect(-1.35, -1.23, 11.0, 11.3), 0.32, 0.02)
  }

  // ------------------------------------------------------------ south wall
  const S = south(W.y0), sz = 10.72
  bricks(S, W.x0, W.x1, () => sz - 0.3, [hole(-8.24, -4.76, 5.2, 9.76, glass, 0.25, pale), hole(-1.65, -0.67, 5.9, 9.72), hole(3.76, 4.72, 5.9, 9.72)])
  relief(trim, S, rect(-8.14, -7.22, 5.26, 9.7), -0.12, 0.27)
  for (const [a, b] of [[-7.22, -6.9], [-6.02, -5.68]]) relief(pale, S, rect(a, b, 5.2, 9.76), 0.04, 0.27)
  for (const r of [rect(-8.24, -8.14, 5.2, 9.76), rect(-4.86, -4.76, 5.2, 9.76), rect(-8.24, -4.76, 9.68, 9.76)]) relief(pale, S, r, 0.04, 0.27)
  for (const [a, b] of [[-6.9, -6.02], [-5.68, -4.86]]) frame(S, a, b, 5.22, 9.68, 0.25, [5.97, 6.72, 7.46, 8.2, 8.94])
  box(pale, -7.74, -7.27, W.y0 - 0.3, W.y0 + 0.2, 8.93, 9.62) // extractor
  for (const [a, b] of [[-1.65, -0.67], [3.76, 4.72]]) { frame(S, a, b, 5.9, 9.72, 0.16, [6.67, 7.44, 8.18, 8.96]); soldiers(S, a - 0.02, b + 0.02, 9.75) }
  soldiers(S, -8.26, -4.74, 9.79)
  // the big poster: a beach crab on wet sand over a blue foot
  relief(trim, S, rect(5.87, 11.36, 6.17, 9.78), 0.05); relief(pale, S, rect(5.95, 11.28, 7.16, 9.7), 0.11, -0.03); relief(blue, S, rect(5.95, 11.28, 6.25, 7.16), 0.11, -0.03)
  relief(blue, S, [[9.9, 7.13], [11.26, 7.13], [11.26, 7.5], [10.9, 7.48], [10.6, 7.26]], 0.165, -0.08)
  {
    const crab = (p: UZ[]) => relief(brick, S, p.map(([u, z]): UZ => [9.1 + u, 8.02 + z]), 0.17, -0.08), line = (a: UZ, b: UZ, w: number) => stroke(brick, S, [9.1 + a[0], 8.02 + a[1]], [9.1 + b[0], 8.02 + b[1]], w, 0.17, -0.08)
    crab([[-0.38, 0.05], [-0.25, -0.3], [0.25, -0.3], [0.42, 0.05], [0.38, 0.32], [0, 0.42], [-0.34, 0.32]])
    for (const k of [-1, 1]) { line([0.35 * k, 0.05], [0.8 * k, 0.12], 0.14); crab([[0.7 * k, 0.05], [1.02 * k, 0.15], [1.2 * k, 0.5], [0.95 * k, 0.32], [0.98 * k, 0.45], [0.78 * k, 0.24]].map((p) => p as UZ)); if (detail) for (const [y, e] of [[-0.12, -0.18], [-0.2, -0.34], [-0.28, -0.46]]) line([0.3 * k, y], [0.85 * k, e], 0.07) }
  }
  if (detail) { text(pale, S, 'ARCHE WATTENMEER', 6.15, 8.6, 6.42, 0.26, 0.045, 0.11, 0.05, false); relief(pale, S, rect(6.15, 8.2, 6.84, 6.9), 0.16, -0.08); relief(pale, S, rect(9.3, 11, 6.94, 7.0), 0.16, -0.08) }

  // ------------------------------------------------------------ west and north walls
  bricks(west(W.x0), -W.y1, -W.y0, (u) => under(CH, -u), [], [5.15])
  const N = north(W.y1)
  bricks(N, -W.x1, -W.x0, () => 7.9 - 0.25, [hole(-8.1, -7.2, G, 6.3, trim, 0.14), hole(-1.26, 1, 6.34, 7.5), hole(2.23, 3.22, G, 6.42, trim, 0.14)])
  frame(N, -1.26, 1, 6.34, 7.5, 0.16, [], [-0.5, 0.24])
  if (detail) { for (const [a, b] of [[-8.1, -7.2], [2.23, 3.22]]) { frame(N, a, b, G, a < 0 ? 6.3 : 6.42, 0.14); relief(pale, N, rect(a + 0.14, a + 0.18, 5.4, 5.6), -0.06, 0.16) } soldiers(N, -1.3, 1.04, 7.42, 0.2) }
  box(trim, 6.25, 9.15, W.y1 - 0.05, 6.22, 6.62, 7)
  for (const x of [6.55, 8.7]) box(trim, x - 0.05, x + 0.05, 6.05, 6.15, 4.1, 6.65)
  // railing beside the car park
  if (detail) { for (let x = 9.0; x < 12.5; x += 0.16) box(trim, x, x + 0.04, 5.6, 5.64, 4.4, 5.3); box(trim, 8.95, 12.5, 5.58, 5.66, 5.3, 5.38); box(trim, 8.95, 12.5, 5.59, 5.65, 4.55, 4.61) }
  // downpipes, drawn thicker than they are
  const pipe = (F: Face, u: number, z1: number, w = detail ? 0.11 : 0.18) => relief(trim, F, rect(u - w / 2, u + w / 2, Z0, z1), 0.13, 0.02)
  pipe(S, 12.3, 10.3); pipe(S, -9.05, 10.3); pipe(N, -12.3, 7.55); pipe(N, 1.42, 7.55)

  // ------------------------------------------------------------ link and house
  bricks(west(K.x0), -H.y0, -W.y1, () => 6.85, [hole(-12.4, -11.85, 5.85, 6.45), hole(-9.65, -8.45, 5.7, 6.55)]); bricks(east(K.x1), W.y1, H.y0, () => 6.85)
  frame(west(K.x0), -9.65, -8.45, 5.7, 6.55, 0.16, [], [-9.05])
  const HE = east(H.x1), HW = west(H.x0), HS = south(H.y0), gable = (y: number) => under(HO, y)
  const up: UZ[] = [[15.62, 16.43], [17.65, 18.43]], down: UZ[] = [[14.2, 16.0], [17.8, 19.55]]
  bricks(HE, H.y0, H.y1, gable, [...up.map(([a, b]) => hole(a, b, 7.9, 9.22)), ...down.map(([a, b]) => hole(a, b, 5.16, 6.55))], [12.8, 17.1, 21.4])
  for (const [a, b] of up) { frame(HE, a, b, 7.9, 9.22, 0.16); soldiers(HE, a - 0.03, b + 0.03, 9.25) }
  for (const [a, b] of down) { frame(HE, a, b, 5.16, 6.55, 0.16, [], [a < 15 ? a + 0.65 : b - 0.68]); soldiers(HE, a - 0.03, b + 0.03, 6.58) }
  relief(trim, HE, rect(15.9, 17.95, 7.14, 7.42), 0.08)
  if (detail) { relief(pale, HE, rect(16, 16.8, 7.25, 7.32), 0.13, -0.05); relief(pale, HE, rect(17.05, 17.85, 7.25, 7.32), 0.13, -0.05); relief(pale, HE, [[16.83, 7.18], [17.02, 7.18], [16.92, 7.4]], 0.13, -0.05) }
  bricks(HW, -H.y1, -H.y0, (u) => gable(-u), [hole(-19.2, -18.4, 7.9, 9.22)], [-21.4, -17.1, -12.8]); frame(HW, -19.2, -18.4, 7.9, 9.22, 0.16)
  bricks(HS, H.x0, K.x0, () => 6.9, [hole(-12.1, -10.2, 4.88, 6.36), hole(-9.77, -9.05, 4.4, 6.36, trim, 0.14)]); frame(HS, -12.1, -10.2, 4.88, 6.36, 0.16, [], [-11.45])
  bricks(HS, K.x1, H.x1, () => 6.9); bricks(north(H.y1), -H.x1, -H.x0, () => 6.9)
  { // dormer to the north, clad in slate, three windows
    const F = north(DORM.y), top = (y: number) => zAt(DO, y) - 0.14, u0 = -DORM.x1, u1 = -DORM.x0
    trim.quad(F(u0, 7.7), F(u1, 7.7), F(u1, top(DORM.y)), F(u0, top(DORM.y)))
    for (const [x, s] of [[DORM.x0, -1], [DORM.x1, 1]]) poly(trim, [[x - CX, DORM.y - CY, 7.7 - Z0], [x - CX, DORM.y - CY, top(DORM.y) - Z0], [x - CX, 18.2 - CY, top(18.2) - Z0], [x - CX, 18.2 - CY, 10.3 - Z0]], [s, 0, 0])
    for (const [a, b] of [[4.32, 5], [5.9, 6.92], [7.8, 8.48]]) { relief(glass, F, rect(a, b, 8.12, 8.98), 0.05); for (const r of [rect(a - 0.08, a, 8.04, 9.06), rect(b, b + 0.08, 8.04, 9.06), rect(a, b, 8.04, 8.12), rect(a, b, 8.98, 9.06)]) relief(trim, F, r, 0.1) }
    box(trim, -9.92, -3.43, 21.38, 21.52, 9.3, 9.46)
  }
  // on the house roof: solar panels on rails, a roof window, a flue
  const slope = (x0: number, x1: number, y0: number, y1: number, lift: number, thick: number, part: Part) => {
    const n: V3 = [0, -0.7, 0.72], P = (x: number, y: number, h: number): V3 => [x - CX + n[0] * h, y - CY + n[1] * h, 11.75 - (17.1 - y) * 0.965 - Z0 + n[2] * h], q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], a = q.map(([x, y]) => P(x, y, lift)), b = q.map(([x, y]) => P(x, y, lift + thick))
    poly(part, b, n); poly(part, a, [0, 0.7, -0.72])
    ;([[0, 1, [0, -1, -1]], [1, 2, [1, 0, 0]], [2, 3, [0, 1, 1]], [3, 0, [-1, 0, 0]]] as [number, number, V3][]).forEach(([i, j, m]) => poly(part, [a[i], a[j], b[j], b[i]], m))
  }
  for (const [x0, n] of [[-11.2, 5], [-5.75, 4]]) for (let i = 0; i < n; i++) { const a = x0 + i * 1.03; slope(a, a + 0.97, 14.95, 16.6, 0.14, 0.1, trim) } // not `window`, which would glow at night
  slope(-11.55, -10.5, 13.55, 14.5, -0.05, 0.17, trim); slope(-11.42, -10.63, 13.67, 14.38, 0.12, 0.05, glass)
  box(trim, -4.3, -4.05, 17.25, 17.5, 11.3, 12.05)
  for (const x of [11.75, 12.1]) box(trim, x - 0.08, x + 0.08, 4.0, 4.16, 8.5, 9.15)
  // vents under the church's ridge
  if (detail) for (let i = 0; i < 20; i++) { const x = -9.6 + i * 1.18; for (const [y, k] of [[-5.75, 0.577], [-4.5, 0.58]]) { const z = 14.28 - Math.abs(y + 5.15) * k; box(trim, x, x + 0.2, y - 0.1, y + 0.1, z - 0.05, z + 0.13) } }

  return ([
    [brick, finish('brick', 0xa46151)], [roof, finish('slate-tile', 0x6f7880)], [trim, finish('slate-blue', 0x4a5964)], [pale, finish('concrete', 0xe2e0d7)], [blue, finish('sign-blue', 0x3f86b8)], [glass, PALETTE.window],
  ] as [Part, Layer['material']][]).map(([part, material]) => ({ part, material }))
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-arche-wattenmeer', 'Arche Wattenmeer, Hörnum', detail, build(detail), { wikidata: 'Q15106716' })
