/**
 * St. Peter, Rantum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-peter.ts
 *
 * The thatched church of Rantum: a low brick nave under a steep
 * thatched roof with a heather ridge; a cross gable on either side with a tall
 * triangle of leaded glass between white legs; a pointed window up the west
 * gable; and a round hood over the north portal with a carved tympanum. The
 * thatch helpers here also serve its bell frame, sylt-st-peter-glockenstuhl.ts;
 * the wall comes from sylt-st-thomas.ts.
 *
 * Frame: bearing 1 (the ridge is x), origin 8.2912 54.8472. Heights in the code
 * are above 5.3 m NHN; LIFT puts them over the lowest terrain.
 *
 * Sources
 *  - Surface model bDOM20, terrain DGM1, LoD2 building model, aerial:
 *    (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - OSM way/40644246 (ODbL), identity and thatch; Wikidata Q65595733.
 * - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *   Hans G. Oberlack, CC BY-SA 4.0: Kirche Rantum 2015 NW, 2018 N, 2018
 *   Nordportal, 2018 Glockenstuhl, 2015 Interior E (.jpg each)
 *   St. Peter, Rantum (Sylt).jpg, Till Niermann, CC BY-SA 3.0 (after the new
 *   thatch of 2018; the state modelled)
 *
 * Measured: roof sections, ridges, eaves (surface model); walls, windows, portal,
 *   cross gable fronts (three photos by camera fit, about 0.3 m).
 * Estimated: thickness of the thatch, depths; the round east window's size and
 *   height, known only from an interior photo.
 * Doubts: no photo of the outside from the south or east. The south cross gable
 *   repeats the north one (the surface model and the interior show it); the
 *   south wall stays plain. The year of building was not found in an open source, so none is given.
 * Left out: lightning rods, brick courses, the window's exact leading, posters.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type Face, flat, type Layer, outline, poly, rect, relief, stroke, WHITE, write } from './sylt-st-severin'
import { type Hole, wall } from './sylt-st-thomas'

export const THATCH = finish('thatch', 0x9a8d7c), HEATHER = finish('dark-heather', 0x6b5d52)
export type DZ = [number, number]

/** Points along a smooth line through `p` (Catmull-Rom), n to a stretch. */
export function smooth(p: DZ[], n: number): DZ[] {
  const out: DZ[] = [], q = (i: number): DZ => (i < 0 ? [-p[1][0], p[1][1]] : p[Math.min(i, p.length - 1)])
  for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]
    out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)) as DZ)
  }
  return [...out, p[p.length - 1]]
}
/**
 * A thatched roof: half its section (distance from the ridge's line, height), mirrored and drawn out along `place`'s
 * first direction from a to b, `t` thick, with a rounded eave, an underside and closed verges.
 */
export function thatch(part: Part, place: (along: number, d: number, z: number) => V3, a: number, b: number, half: DZ[], t: number, round = 2) {
  const full: DZ[] = [...half.slice(1).reverse().map(([d, z]) => [-d, z] as DZ), ...half], n = full.length
  const nrm = full.map((_, i): DZ => { const p = full[Math.max(0, i - 1)], q = full[Math.min(n - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l] })
  // the thick eave: a flat half ellipse from the top's end to the underside's
  const turn = (i: number, s: number): { p: DZ; n: DZ }[] => {
    const c: DZ = [full[i][0] - (nrm[i][0] * t) / 2, full[i][1] - (nrm[i][1] * t) / 2]
    return Array.from({ length: round * 2 - 1 }, (_, k) => { const g = (s * Math.PI * (k + 1)) / (round * 2), o = 0.5 * Math.sin(g), v: DZ = [nrm[i][0] * Math.cos(g) + nrm[i][1] * o, -nrm[i][0] * o + nrm[i][1] * Math.cos(g)]; return { p: [c[0] + (v[0] * t) / 2, c[1] + (v[1] * t) / 2], n: v } })
  }
  const under = full.map(([d, z], i) => ({ p: [d - nrm[i][0] * t, z - nrm[i][1] * t] as DZ, n: [-nrm[i][0], -nrm[i][1]] as DZ }))
  const loop = [...full.map((p, i) => ({ p, n: nrm[i] })), ...turn(n - 1, 1), ...under.slice().reverse(), ...turn(0, -1).reverse()]
  const O = place(0, 0, 0), dir = (d: number, z: number): V3 => { const q = place(0, d, z); return [q[0] - O[0], q[1] - O[1], q[2] - O[2]] }
  loop.forEach((u, i) => {
    const v = loop[(i + 1) % loop.length], N = dir(...u.n), K = dir(...v.n), A = place(a, ...u.p), B = place(b, ...u.p), C = place(b, ...v.p), D = place(a, ...v.p)
    part.tri(A, B, C, undefined, undefined, undefined, [N, N, K]); part.tri(A, C, D, undefined, undefined, undefined, [N, K, K])
  })
  const out = place(1, 0, 0), e = [out[0] - O[0], out[1] - O[1], out[2] - O[2]]
  for (const [w, s] of [[a, -1], [b, 1]]) {
    const o = e.map((v) => v * s) as V3
    for (let i = 0; i < n - 1; i++) poly(part, [place(w, ...full[i]), place(w, ...full[i + 1]), place(w, ...under[i + 1].p), place(w, ...under[i].p)], o)
    for (const [i, s2] of [[n - 1, 1], [0, -1]]) poly(part, [place(w, ...full[i]), ...turn(i, s2).map((q) => place(w, ...q.p)), place(w, ...under[i].p)], o)
  }
}
/** The height of a half section's line at distance d. */
export const along = (p: DZ[], d: number) => { const x = Math.abs(d); for (let i = 0; i < p.length - 1; i++) if (x <= p[i + 1][0]) return p[i][1] + ((x - p[i][0]) / (p[i + 1][0] - p[i][0])) * (p[i + 1][1] - p[i][1]); return p[p.length - 1][1] }

/** Heights below are above 5.3 m NHN; the lowest terrain, y = 0, is this much lower. */
const LIFT = 0.15
const Y = 0.12 // the main ridge
const X0 = -9.8, X1 = 8.6, HALF = 4.73 // the nave's walls
const TX = 4.93, TY = 5.37 // the cross gables' ridge, and their fronts' distance from the main ridge
const MAIN: DZ[] = [[0, 10.1], [0.4, 10.02], [0.8, 9.75], [1.2, 9.32], [1.75, 8.62], [2.5, 7.62], [3.4, 6.42], [4.2, 5.35], [4.8, 4.62], [5.4, 4.05], [5.95, 3.68]]
const CROSS: DZ[] = [[0, 9.05], [0.32, 8.95], [0.62, 8.5], [0.95, 7.75], [1.3, 6.85], [1.85, 5.55], [2.45, 4.4], [2.85, 3.68], [3.16, 3.18]]

function build(detail: boolean): Layer[] {
  const reed = new Part(), brick = new Part(), white = new Part(), glass = new Part(), dark = new Part(), green = new Part()
  const k = detail ? 3 : 1, up = (p: V3): V3 => [p[0], p[1], p[2] + LIFT]
  const M = (a: number, d: number, z: number): V3 => up([a, Y + d, z]), C = (a: number, d: number, z: number): V3 => up([TX + d, Y + a, z])
  const main = smooth(MAIN, k), cross = smooth(CROSS, k), T = 0.4
  // The main roof stops at the cross gables' feet; between them only its top runs on, down to the valleys
  const CUT = 2.82
  thatch(reed, M, -10.3, TX - CUT, main, T, detail ? 3 : 1); thatch(reed, M, TX + CUT, 8.95, main, T, detail ? 3 : 1)
  {
    const nu = detail ? 20 : 10, nd = detail ? 12 : 6
    const stop = (u: number) => { const z = along(cross, u) - 0.2; let d = 0; while (d < 5.9 && along(main, d) > z) d += 0.01; return d }
    const at = (i: number, j: number, q: number): [V3, V3] => {
      const u = -CUT + (2 * CUT * i) / nu, d = (stop(u) * j) / nd, e = 0.12, g = (along(main, d + e) - along(main, Math.max(0, d - e))) / (d < e ? d + e : 2 * e), l = Math.hypot(g, 1)
      return [M(TX + u, q * d, along(main, d)), j ? [0, (-g * q) / l, 1 / l] : [0, 0, 1]]
    }
    for (const q of [-1, 1]) for (let i = 0; i < nu; i++) for (let j = 0; j < nd; j++) {
      const [a, b, c, e] = [at(i, j, q), at(i + 1, j, q), at(i + 1, j + 1, q), at(i, j + 1, q)]
      reed.tri(a[0], b[0], c[0], undefined, undefined, undefined, [a[1], b[1], c[1]]); reed.tri(a[0], c[0], e[0], undefined, undefined, undefined, [a[1], c[1], e[1]])
    }
  }
  thatch(reed, C, -6.2, 6.2, cross, T, detail ? 3 : 1)
  // heather sods on the ridges
  const sod = (p: DZ[], w: number): DZ[] => [0, 0.5, 1].map((q) => [q * w, along(p, q * w) + 0.17 - q * q * 0.1] as DZ)
  thatch(dark, M, -9.9, 8.6, smooth(sod(main, 0.5), k), 0.3, detail ? 2 : 1)
  for (const s of [-1, 1]) thatch(dark, C, s > 0 ? 1.0 : -5.85, s > 0 ? 5.85 : -1.0, smooth(sod(cross, 0.4), k), 0.3, detail ? 2 : 1)

  const ground = (f: Face): Face => (u, z, q) => { const p = f(u, z === 0 ? -LIFT : z, q); return [p[0], p[1], p[2] + LIFT] }
  /** The thatch's underside at distance d from the ridge: walls end inside the thatch. */
  const under = (p: DZ[], d: number) => {
    const i = Math.max(1, p.findIndex((q) => q[0] >= Math.abs(d) - 1e-6)), g = Math.atan2(p[i - 1][1] - p[i][1], p[i][0] - p[i - 1][0])
    return along(p, d) - (T / Math.cos(g)) * 0.6
  }
  const bar = (f: Face, d: number, a: DZ, b: DZ, w = 0.07) => stroke(dark, (u, z, q = 0) => f(u, z, d + q), a, b, w, 0.07, 0.02)
  const steps = main.map((q) => q[0]).filter((q) => q < HALF)

  // ---- the gable walls
  const W = ground(flat(X0, Y, 0, -1)), E = ground(flat(X1, Y, 0, 1)) // u from the ridge's line
  {
    // West: a tall pointed window in a white field that runs up into the gable
    const w = 0.875, lo = 1.1, sh = 7.0, tip = 8.05, d = 0.2, f: Face = (u, z, q) => W(u - HALF, z, q)
    const holes: Hole[] = [{ u: [HALF - w, HALF], lo: [lo, lo], hi: [sh, tip], depth: d, fill: glass, reveal: white, open: { end: 1, shift: 0 } }, { u: [HALF, HALF + w], lo: [lo, lo], hi: [tip, sh], depth: d, fill: glass, reveal: white, open: { end: 0, shift: 0 } }]
    // brick below and beside, the white field from the shoulders up
    const field = 0.99, top = (u: number) => under(main, u - HALF)
    const cuts = [...steps.flatMap((q) => [HALF - q, HALF + q]), HALF - field, HALF + field]
    wall(brick, f, 2 * HALF, top, holes, cuts)
    const lines = [...steps.filter((q) => q < field), field], ring = (z: number) => z
    for (const s of [-1, 1]) for (let i = 0; i < lines.length - 1; i++) {
      const [a, b] = [lines[i], lines[i + 1]], low = (q: number) => (q < w ? tip - ((tip - sh) * q) / w + 0.02 : sh)
      const mids = a < w && b > w ? [[a, w], [w, b]] : [[a, b]]
      for (const [p, q] of mids) relief(white, W, [[s * p, ring(p < w ? low(p) : sh - 0.15)], [s * q, ring(p < w ? low(q) : sh - 0.15)], [s * q, top(HALF + q)], [s * p, top(HALF + p)]], 0.07, 0.0)
    }
    relief(white, W, rect(-w, w, 0.3, lo - 0.06), 0.07, 0)
    // leaded in a running pattern of upright and lying panes
    const rows = detail ? [1.62, 2.25, 2.9, 3.55, 4.2, 4.85, 5.5, 6.1] : [2.3, 3.5, 4.7, 5.9]
    for (const z of [...rows, sh]) bar(W, d, [-w, z], [w, z])
    if (detail) {
      [lo, ...rows].forEach((z, i) => { const up2 = [...rows, sh][i]; for (const x of i % 3 === 0 ? [-0.55, 0.55] : [-0.29, 0.29]) bar(W, d, [x, z], [x, up2]) })
      for (const s of [-1, 1]) { bar(W, d, [s * (w - 0.03), lo], [s * (w - 0.03), sh]); bar(W, d, [s * (w - 0.03), sh], [0, tip - 0.05]) }
      bar(W, d, [-w, lo + 0.03], [w, lo + 0.03])
      relief(dark, W, rect(-1.62, -1.45, 4.55, 4.7), 0.4)
    }
  }
  {
    // East: brick with a round window high over the altar, divided by a cross (seen only from inside)
    const r = 1.02, z = 5.6, d = 0.2, n = detail ? 16 : 10, pts = Array.from({ length: n + 1 }, (_, i): DZ => { const a = Math.PI - (Math.PI * i) / n; return [r * Math.cos(a), r * Math.sin(a)] })
    const holes: Hole[] = pts.slice(1).map((q, i) => ({ u: [HALF + pts[i][0], HALF + q[0]], lo: [z - pts[i][1], z - q[1]], hi: [z + pts[i][1], z + q[1]], depth: d, fill: glass, reveal: brick, open: { end: 2 as const, shift: 0 } }))
    wall(brick, (u, h, q) => E(u - HALF, h, q), 2 * HALF, (u) => under(main, u - HALF), holes, steps.flatMap((q) => [HALF - q, HALF + q]))
    bar(E, d, [0, z - r + 0.03], [0, z + r - 0.03], 0.12); bar(E, d, [-r + 0.03, z], [r - 0.03, z], 0.12)
  }

  // ---- the long walls, and the white frames of the cross gables standing out of them
  for (const s of [-1, 1]) {
    const F = ground(flat(TX, Y + s * HALF, -s, 0)), G = ground(flat(TX, Y + s * TY, -s, 0)) // u from the cross ridge
    const a = Math.min(s * (TX - X0), s * (TX - X1)), b = Math.max(s * (TX - X0), s * (TX - X1))
    wall(brick, (u, z, q) => F(u + a, z, q), b - a, () => under(main, HALF))
    // the A of white concrete: straight legs under the thatch, a tall triangle of glass between
    const O0 = 3.8, OT = 9.0, slope = (OT - 0) / O0, I = 0.275, tip = 8.5, base = 1.22, d = 0.34, legAt = (u: number) => OT - Math.abs(u) * slope, inner = (tip - 0) * I
    const f: Face = (u, z, q) => G(u - O0, z, q)
    const holes: Hole[] = [{ u: [O0 - inner, O0], lo: [0, 0], hi: [0.001, tip], depth: d, fill: glass, reveal: white, open: { end: 1, shift: 0 } }, { u: [O0, O0 + inner], lo: [0, 0], hi: [tip, 0.001], depth: d, fill: glass, reveal: white, open: { end: 0, shift: 0 } }]
    wall(white, f, 2 * O0, (u) => Math.max(0.001, legAt(u - O0)), holes, [O0])
    // the legs' outer sides, back to the wall
    for (const q of [-1, 1]) { const A = (u: number, z: number, e: number) => G(q * u, z, e), dep = TY - HALF + 0.05; poly(white, [A(O0, 0, 0), A(0.6, legAt(0.6), 0), A(0.6, legAt(0.6), dep), A(O0, 0, dep)], [-s * q, 0, 0.3]); poly(white, [A(O0, 0, dep), A(0.6, legAt(0.6), dep), A(0.6, 0, dep)], [0, -s, 0]) }
    // brick apron under the glass
    const at = (z: number) => (tip - z) * I - 0.02
    relief(brick, (u, z, q = 0) => G(u, z, d + q), [[-at(0), 0], [at(0), 0], [at(base), base], [-at(base), base]], 0.2, 0)
    const rows = detail ? [1.95, 2.65, 3.35, 4.05, 4.75, 5.45, 6.2, 7.0] : [2.4, 3.7, 5.0, 6.4]
    for (const z of rows) bar(G, d, [-at(z), z], [at(z), z], detail ? 0.07 : 0.11)
    if (detail) {
      [base, ...rows].forEach((z, i) => { const t = [...rows, tip][i]; if (i < 8) for (const x of i % 2 ? [0.45] : [-0.3, 0.55]) { const w = at(t) * 0.95; bar(G, d, [x * w * 1.05, z], [x * w * 1.05, t]) } })
      for (const q of [-1, 1]) bar(G, d, [q * at(base), base], [0, tip - 0.1], 0.07)
      bar(G, d, [-at(base), base + 0.04], [at(base), base + 0.04], 0.08)
    }
  }

  // ---- the portal: a round copper hood through the eave, a carved tympanum and green copper doors
  {
    const P = ground(flat(-5.67, Y + HALF, -1, 0)), R = 1.42, r = 1.16, z0 = 2.92, front = 1.92, n = detail ? 14 : 8
    const back = -0.1, S: Face = (u, z, q = 0) => P(u, z, q)
    const p = (rad: number, i: number): DZ => { const a = (Math.PI * i) / n; return [rad * Math.cos(a), z0 + rad * Math.sin(a)] }
    const out = [[R, 0], ...Array.from({ length: n + 1 }, (_, i) => p(R, i)), [-R, 0]] as DZ[], inn = [[r, 0], ...Array.from({ length: n + 1 }, (_, i) => p(r, i)), [-r, 0]] as DZ[]
    for (let i = 0; i < out.length - 1; i++) {
      dark.quad(S(...out[i], -front), S(...out[i + 1], -front), S(...inn[i + 1], -front), S(...inn[i], -front))
      dark.quad(S(...out[i], back + 0.2), S(...out[i + 1], back + 0.2), S(...out[i + 1], -front), S(...out[i], -front))
      dark.quad(S(...inn[i + 1], back), S(...inn[i], back), S(...inn[i], -front), S(...inn[i + 1], -front))
    }
    // tympanum and the white frame, set back in the hood
    const N: Face = (u, z, q = 0) => P(u, z, q - front + 0.42), sill = 0.42, dw = 0.98, dh = 2.62, dd = 0.75
    const arc = Array.from({ length: n + 1 }, (_, i) => p(r, i)), lintel = z0
    white.cap(arc.map((q) => N(...q, 0)), true)
    white.quad(N(-r, dh), N(r, dh), N(r, lintel), N(-r, lintel))
    for (const q of [-1, 1]) {
      const [x0, x1] = q < 0 ? [-r, -dw] : [dw, r]
      white.quad(N(x0, 0), N(x1, 0), N(x1, dh), N(x0, dh))
      poly(white, [N(q * dw, 0), N(q * dw, dh), N(q * dw, dh, dd), N(q * dw, 0, dd)], [q, 0, 0]) // towards the opening
    }
    poly(white, [N(-dw, dh), N(dw, dh), N(dw, dh, dd), N(-dw, dh, dd)], [0, 0, -1])
    poly(brick, [N(-r, sill, -0.42), N(r, sill, -0.42), N(r, sill, dd), N(-r, sill, dd)], [0, 0, 1])
    poly(brick, [N(-r, 0, -0.42), N(r, 0, -0.42), N(r, sill, -0.42), N(-r, sill, -0.42)], [0, 1, 0])
    green.quad(N(-dw, 0, dd), N(dw, 0, dd), N(dw, dh, dd), N(-dw, dh, dd))
    if (detail) {
      const D: Face = (u, z, q = 0) => N(u, z, dd + q)
      relief(green, D, rect(-0.94, -0.03, sill + 0.04, dh - 0.05), 0.07); relief(green, D, rect(0.03, 0.94, sill + 0.04, dh - 0.05), 0.07)
      for (const q of [-0.16, 0.16]) relief(dark, D, outline(q, 0.16, 1.25, 1.65, 'round', 6), 0.14)
      // the relief of Christ and Peter on the water: a leaning figure, a hand held out, waves
      relief(white, N, [[-0.58, z0 + 0.12], [-0.12, z0 + 0.12], [0.12, z0 + 0.55], [0.06, z0 + 0.78], [-0.22, z0 + 0.72]], 0.1, 0)
      relief(white, N, outline(0.1, 0.28, z0 + 0.72, z0 + 1.04, 'round', 8), 0.14, 0)
      stroke(white, N, [0.0, z0 + 0.6], [0.42, z0 + 0.34], 0.16, 0.15, 0)
      relief(white, N, outline(0.56, 0.26, z0 + 0.22, z0 + 0.56, 'round', 8), 0.1, 0)
      stroke(white, N, [-0.95, z0 + 0.1], [0.95, z0 + 0.1], 0.1, 0.06, 0)
    }
    // pierced brickwork beside it
    const grid = (F: Face, u0: number, u1: number, a: number, b: number, nu: number, nz: number) => {
      if (!detail) return
      for (let i = 0; i < nu; i++) for (let j = 0; j < nz; j++) if ((i + j) % 2 === 0) { const u = u0 + ((u1 - u0) * (i + 0.5)) / nu, z = a + ((b - a) * (j + 0.5)) / nz; relief(dark, F, rect(u - 0.05, u + 0.05, z - 0.05, z + 0.05), 0.06) }
    }
    grid(P, 1.83, 3.05, 1.88, 2.72, 11, 8)
    grid(W, -2.85, -2.0, 1.7, 2.65, 7, 10)
  }
  return [
    { part: reed, material: THATCH }, { part: brick, material: finish('brick', 0xb5705a) }, { part: white, material: WHITE },
    { part: glass, material: PALETTE.window }, { part: dark, material: HEATHER }, { part: green, material: finish('copper-green', 0x4f8574) },
  ]
}
if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-peter', 'St. Peter, Rantum', detail, build(detail), { bearing: 1, elevation: 0, height: 10.4 })
