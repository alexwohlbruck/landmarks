/**
 * St. Engelbert, Cologne-Riehl: the round brick church by Dominikus Böhm,
 * 1930-32. Eight bays stand in a circle; each ends in a parabola of brick with
 * a round window, and from each a vault under grey metal runs back to the
 * middle, where a copper crown stands. A raised forecourt with broad stairs
 * leads to the door; a lower choir, a sacristy, a wing and a slim bell tower
 * are joined to the round.
 *
 * Frame: +x from the entrance to the choir, +y to the bell tower, origin in
 * the middle of the round; bearing 308.8. y = 0 is 44.5 m above sea level,
 * the garden lies at about 0.5, the street before the stairs at 1.5, the
 * forecourt and the church floor at 4.0 (the finished model is 0.2 higher, as
 * the map sets its foot at 44.3 m).
 *
 * Measured. From the NRW surface model at 0.5 m (DOM): centre and turn (least
 * squares on the eightfold pattern), the crowns (25.8 in the middle, 20.3 at
 * the wall) and valleys of the vaults along the radius, the directions of
 * crowns and valleys (the bays towards entrance and choir are wider, 52
 * degrees against 42.6), the forecourt and stairs, both vaults of the choir,
 * the flat roofs, the tower (40.9). From OpenStreetMap: the plan of the round,
 * sacristy, wing, porch and tower. From two photos with a solved camera: the
 * curve of the entrance parabola, round window, doors, beam ends, the
 * spouts and the side walls of the stairs; from others the tower's openings.
 * Estimated: the curve of the seven other bays (the same rise over their own
 * width), sizes of the tower openings (within 0.1 m), the crown, lamps,
 * rails, joints of the roof sheets (fewer than in reality).
 * Invented, no open photo shows that side: the windows of the sacristy, of
 * the wing towards the garden and the large side window of the choir. Its
 * vault over that window is measured.
 * Left out: brick bond, plaque, flagpoles, notice board, bollards, the
 * garden wall along the street, the reliefs beside the church. The parish
 * house, the covered walk to it and the parish buildings behind the wing are
 * their own buildings.
 *
 * Photos (Wikimedia Commons):
 * - 2011 St. Engelbert (Köln-Riehl), Chris06, CC BY-SA 4.0
 * - 2026-01-02-Engelbert Köln-061309, Superbass, CC BY-SA 4.0
 * - Koeln Riehl St Engelbert Campanile, ... Dach, ... mit Treppenaufgang,
 *   ... suedost, Doppelklecks, CC BY-SA 4.0
 * - Köln-Riehl, St. Engelbert (Außenansicht) (1) to (4), Cmcmcm1, CC BY-SA 4.0
 * - St. Engelbert Köln - Eingang (7589-91), St. Engelbert Köln - Eingang und
 *   Glockenturm (7586-88), St. Engelbert Köln, Raimond Spekking, CC BY-SA 4.0
 * - Sankt Engelbert in Köln-Riehl, Rehgina, CC BY-SA 4.0
 * Geobasis NRW: DOM/DGM, DOP, LoD2, dl-de/zero-2-0.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { annulus, post, wall } from './cologne-st-severin'

const DEG = Math.PI / 180
const R = 15.85 // outside of the round wall
const FLOOR = 4.0 // the forecourt and the church floor
const LIFT = 0.2 // see the end of `build`
const RISE = 12.4 // from the foot of a valley at the wall to the crown of the parabola beside it
/** The eight bays: direction of the crown and half the width, in degrees. The entrance (180) and the choir (0) are wider. */
const BAYS: [number, number][] = [[0, 26], [47.3, 21.3], [90, 21.4], [132.7, 21.3], [180, 26], [227.3, 21.3], [270, 21.4], [312.7, 21.3]]
const VALLEYS = [26, 68.6, 111.4, 154, 206, 248.6, 291.4]
const ridge = (r: number) => 25.85 - 0.25 * r - 0.0066 * r * r
const drop = (r: number) => RISE * (r / R) ** 2.75

/** A piece of the round wall, exactly on its circle. */
const drum = (r: number, a0: number, a1: number): Facet => {
  const w = r * (a1 - a0) * DEG, g = (s: number) => a0 * DEG + s / r
  return { w, round: true, l: () => 0, r: () => w, n: (s: number): V3 => [Math.cos(g(s)), Math.sin(g(s)), 0], at: (s: number, z: number, d: number): V3 => [(r + d) * Math.cos(g(s)), (r + d) * Math.sin(g(s)), z] } as Facet
}

export function build(hi: boolean) {
  const brick = new Part(), metal = new Part(), stone = new Part(), copper = new Part(), dark = new Part(), glass = new Part()
  const S = (a: number, b: number) => (hi ? a : b)
  /** A smooth sheet through a grid of points, seen from the side where u x v points. */
  const sheet = (p: Part, nu: number, nv: number, at: (u: number, v: number) => V3) => {
    const n = (u: number, v: number): V3 => {
      const e = 1e-3, q = (a: number) => Math.max(0, Math.min(1, a)), A = at(q(u + e), v), B = at(q(u - e), v), C = at(u, q(v + e)), D = at(u, q(v - e))
      const x = A.map((k, i) => k - B[i]), y = C.map((k, i) => k - D[i]), c: V3 = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...c)
      return l < 1e-12 ? [0, 0, 1] : (c.map((k) => k / l) as V3)
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const c = ([[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]] as XY[]).map(([a, b]): XY => [a / nu, b / nv]), P = c.map(([a, b]) => at(a, b)), N = c.map(([a, b]) => n(a, b))
      K.tri(p, P[0], P[1], P[2], [N[0], N[1], N[2]]); K.tri(p, P[0], P[2], P[3], [N[0], N[2], N[3]])
    }
  }
  /** A round wall from z0 to a curved top with convex holes, cut into upright strips at every corner of a hole. */
  const strips = (p: Part, f: Facet, z0: number, top: (s: number) => number, holes: Contour[], n: number) => {
    const X = [...Array.from({ length: n + 1 }, (_, i) => (f.w * i) / n), ...holes.flat().map((c) => c[0])].sort((a, b) => a - b).filter((s, i, a) => !i || s - a[i - 1] > 1e-4)
    const span = (h: Contour, s: number): XY | null => { // lowest and highest point of a hole at s
      let a = 1e9, b = -1e9
      h.forEach((u, i) => { const v = h[(i + 1) % h.length], lo = Math.min(u[0], v[0]), up = Math.max(u[0], v[0]); if (s < lo - 1e-4 || s > up + 1e-4) return; const zs = up - lo < 1e-4 ? [u[1], v[1]] : [u[1] + ((v[1] - u[1]) * (s - u[0])) / (v[0] - u[0])]; a = Math.min(a, ...zs); b = Math.max(b, ...zs) })
      return b < a ? null : [a, b]
    }
    const put = (s0: number, s1: number, a0: number, a1: number, b0: number, b1: number) => { const N0 = f.n(s0), N1 = f.n(s1), A = f.at(s0, a0, 0), B = f.at(s1, a1, 0), C = f.at(s1, b1, 0), D = f.at(s0, b0, 0); K.tri(p, A, B, C, [N0, N1, N1]); K.tri(p, A, C, D, [N0, N1, N0]) }
    for (let i = 0; i + 1 < X.length; i++) {
      const s0 = X[i], s1 = X[i + 1], m = (s0 + s1) / 2, in_ = holes.filter((h) => span(h, m)).sort((a, b) => span(a, m)![0] - span(b, m)![0]); let a0 = z0, a1 = z0
      for (const h of in_) { const e = 2e-4, u = span(h, s0 + e)!, v = span(h, s1 - e)!; put(s0, s1, a0, a1, u[0], v[0]); a0 = u[1]; a1 = v[1] }
      put(s0, s1, a0, a1, top(s0), top(s1))
    }
  }
  /** The metal edge of a vault: a band `h` wide along its curve, turned back under to the wall. */
  const verge = (n: number, at: (i: number) => { o: V3; i: V3; back: V3 }) => {
    for (let k = 0; k < n; k++) { const a = at(k), b = at(k + 1); K.quad(metal, a.i, b.i, b.o, a.o); K.quad(metal, a.back, b.back, b.i, a.i) }
  }
  /** Glass set back in a hole; returns the hole. */
  const pane = (f: Facet, c: Contour, d = -0.25, p: Part = glass, rim: Part = brick): Contour => { K.reveal(rim, f, c, 0, c, d); K.fill(p, f, c, d); return c }

  /** One of the big round windows: white rings and spokes before dark glass. */
  const rose = (f: Facet, c: number, z: number, r: number): Contour => {
    const o = K.roundel(c, z, r, S(28, 10)), D = -0.22
    if (!hi) { // a white plate with four lights and the middle
      const q = (a: number, k: number): XY => [c + k * r * Math.cos(a), z + k * r * Math.sin(a)], L: Contour[] = [K.roundel(c, z, r * 0.33, 6)]
      for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.09, b = a + Math.PI / 2 - 0.18; L.push([q(a, 0.52), q(a, 0.9), q((a + b) / 2, 0.9), q(b, 0.9), q(b, 0.52), q((a + b) / 2, 0.5)]) }
      K.reveal(brick, f, o, 0, o, -0.12); K.plate(metal, f, o, L, -0.12); for (const l of L) K.plate(glass, f, l, [], -0.12); return o
    }
    K.reveal(brick, f, o, 0, o, D); for (let i = 0; i < 28; i++) { const a = o[i], b = o[(i + 1) % 28]; K.tri(glass, f.at(c, z, D), f.at(...a, D), f.at(...b, D)) }
    const e = D + 0.12, turn = (k: number, a: number, b: number, w: number) => { const u = Math.cos(k), v = Math.sin(k); K.bar(metal, f, [c + a * u + (w / 2) * v, z + a * v - (w / 2) * u], [c + b * u + (w / 2) * v, z + b * v - (w / 2) * u], w, D, e, 'e') }
    annulus(metal, f, c, z, r - 0.13, r - 0.005, D, e, 28); annulus(metal, f, c, z, r * 0.755, r * 0.8, D, e, 24); annulus(metal, f, c, z, r * 0.38, r * 0.45, D, e, 20)
    for (let i = 0; i < 8; i++) turn((i * Math.PI) / 4, i % 2 ? r * 0.44 : 0, r - 0.1, 0.07)
    for (let i = 0; i < 24; i++) if (i % 3) turn((i * Math.PI) / 12, r * 0.79, r - 0.1, 0.05)
    return o
  }

  // ======================================================================== the eight bays
  const zr = (r: number, t: number) => ridge(r) - drop(r) * t * t
  for (const [c, h] of BAYS) {
    const f = drum(R, c - h, c + h), m = f.w / 2, crown = (s: number) => zr(R, (s - m) / m), holes: Contour[] = []
    if (c) holes.push(rose(f, m, 17.88, 1.42))
    if (c === 180) { // the entrance: one tall door in a stone frame, a lower one on either side, four beam ends above
      const door = K.rect(m - 1.02, m + 1.02, FLOOR - 0.1, 6.95), ds = [-4.05, 4.05].map((q) => K.rect(m + q - 0.5, m + q + 0.5, FLOOR - 0.1, 6.35))
      K.reveal(stone, f, door, 0, door, -0.55); K.fill(copper, f, door, -0.55); holes.push(door)
      for (const q of ds) { K.reveal(brick, f, q, 0, q, -0.2); K.fill(copper, f, q, -0.2); holes.push(q) }
      for (const q of [-1.3, 1.02]) K.bar(stone, f, [m + q, FLOOR], [m + q + 0.28, FLOOR], 3.2, -0.1, 0.18)
      K.bar(stone, f, [m - 1.3, 6.95], [m + 1.3, 6.95], 0.27, -0.1, 0.18); K.bar(copper, f, [m - 1.1, 7.2], [m + 1.1, 7.2], 0.1, -0.05, 0.3)
      if (hi) { K.bar(dark, f, [m - 0.035, FLOOR], [m + 0.035, FLOOR], 2.95, -0.55, -0.47); for (const q of [-0.18, 0.14]) K.bar(dark, f, [m + q, 5.05], [m + q + 0.05, 5.05], 0.5, -0.55, -0.42) }
      for (const q of [-1.92, -0.64, 0.64, 1.92]) K.bar(stone, f, [m + q - 0.14, 8.15], [m + q + 0.14, 8.15], 0.56, -0.05, 0.95)
    }
    strips(brick, f, 0, (s) => crown(s) - 0.08, holes, S(26, 12))
    const at = (r: number, t: number): V3 => [r * Math.cos((c + t * h) * DEG), r * Math.sin((c + t * h) * DEG), zr(r, t)]
    const rr = [0, 0.06, 0.14, 0.24, 0.34, 0.44, 0.54, 0.63, 0.72, 0.8, 0.88, 0.94, 1], radii = (hi ? rr : [0, 0.16, 0.36, 0.56, 0.74, 0.88, 1]).map((k) => k * (R + 0.15)), nr = radii.length - 1
    const rad = (u: number) => { const k = Math.min(nr - 1e-9, Math.max(0, u * nr)), i = Math.floor(k); return radii[i] + (radii[i + 1] - radii[i]) * (k - i) }
    sheet(metal, nr, S(22, 12), (u, v) => at(Math.max(rad(u), 1e-4), 2 * v - 1))
    // the edge
    const nv = S(22, 12), rim = (i: number) => {
      const t = (2 * i) / nv - 1, s = m + t * m, sl = (-2 * drop(R) * t) / m, l = Math.hypot(1, sl), w = S(0.2, 0.26), g = drum(R + 0.15, c - h, c + h), k = (R + 0.15) / R
      const p = Math.max(0, Math.min(f.w, s + (sl / l) * w)); return { o: at(R + 0.15, t), i: g.at(p * k, zr(R + 0.15, t) - w / l, 0), back: f.at(p, zr(R + 0.15, t) - w / l, -0.06) }
    }
    verge(nv, rim)
    if (hi) { // the short joints between them, staggered from course to course
      const T = [-0.88, -0.74, -0.6, -0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45, 0.6, 0.74, 0.88], up = (r: number, t: number, z: number): V3 => { const p = at(r, t); return [p[0], p[1], p[2] + z] }
      for (let j = 0; j + 1 < T.length; j++) for (let r = 15.2 - (j % 2) * 0.8; r > 5.4 + 4 * Math.max(Math.abs(T[j]), Math.abs(T[j + 1])); r -= 1.6) { const a = T[j], b = T[j + 1], w = 0.03; K.quad(metal, up(r - w, a, -0.01), up(r, a, 0.04), up(r, b, 0.04), up(r - w, b, -0.01)); K.quad(metal, up(r, a, 0.04), up(r + w, a, -0.01), up(r + w, b, -0.01), up(r, b, 0.04)) }
    }
    if (hi) for (const t of [-0.88, -0.74, -0.6, -0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45, 0.6, 0.74, 0.88]) { // the long seams of the metal sheets
      const rs = [0.24, 0.34, 0.44, 0.54, 0.63, 0.72, 0.8, 0.88, 0.94, 1].map((k) => k * (R + 0.15)).filter((r) => r > 3.4 + 4 * Math.abs(t)), w = 0.03
      const e = (r: number, q: number, up: number): V3 => { const d = (q / r / DEG) / h, z = zr(r, t + d); return [r * Math.cos((c + (t + d) * h) * DEG), r * Math.sin((c + (t + d) * h) * DEG), z + up] }
      for (let i = 0; i + 1 < rs.length; i++) { const a = [e(rs[i], -w, -0.01), e(rs[i], 0, 0.045), e(rs[i], w, -0.01)], b = [e(rs[i + 1], -w, -0.01), e(rs[i + 1], 0, 0.045), e(rs[i + 1], w, -0.01)]; K.quad(metal, a[0], b[0], b[1], a[1]); K.quad(metal, a[1], b[1], b[2], a[2]) }
    }
  }
  // the gutters in the valleys, and the piers with their spouts
  for (const a of VALLEYS) {
    const u: V3 = [Math.cos(a * DEG), Math.sin(a * DEG), 0], at = (r: number, s: number, z: number): V3 => [u[0] * r - u[1] * s, u[1] * r + u[0] * s, z]
    if (hi) { const rs = [3, 5, 7, 9, 10.5, 12, 13.2, 14.2, 15.1, R + 0.1], z = (r: number) => zr(r, 1) + Math.min(0.4, (drop(r) * 2 * 0.24) / (0.37 * r)) ; for (let i = 0; i + 1 < rs.length; i++) K.quad(metal, at(rs[i], 0.24, z(rs[i])), at(rs[i], -0.24, z(rs[i])), at(rs[i + 1], -0.24, z(rs[i + 1])), at(rs[i + 1], 0.24, z(rs[i + 1]))) }
    const box = (r0: number, r1: number, w0: number, w1: number, z: [number, number, number, number], p: Part) => { // z: bottom inside, bottom outside, top inside, top outside
      const lo = [at(r0, w0, z[0]), at(r0, -w0, z[0]), at(r1, -w1, z[1]), at(r1, w1, z[1])], up = [at(r0, w0, z[2]), at(r0, -w0, z[2]), at(r1, -w1, z[3]), at(r1, w1, z[3])]
      p.loft([lo, up]); p.cap(up, true); p.cap(lo, false)
    }
    box(R - 0.5, 17.0, 0.42, 0.42, [0, 0, 7.5, 7.5], brick)
    box(R - 0.42, 17.75, 0.58, 0.56, [7.3, 7.55, 8.45, 7.85], metal)
    if (hi) for (const e of [-1, 1]) { const q = (r: number, s: number, z: number) => at(r, e * s, z), top = (r: number) => 8.45 - ((r - R + 0.5) * 0.6) / 2.4, A = [q(R - 0.4, 0.58, top(R - 0.4) - 0.02), q(17.75, 0.56, top(17.75) - 0.02), q(17.75, 0.4, top(17.75) - 0.02), q(R - 0.4, 0.4, top(R - 0.4) - 0.02)], B = A.map(([x, y, z]): V3 => [x, y, z + 0.16]); if (e < 0) { A.reverse(); B.reverse() } metal.loft(e > 0 ? [A.slice().reverse(), B.slice().reverse()] : [A.slice().reverse(), B.slice().reverse()]); metal.cap(B.slice().reverse(), true) }
  }
  { // the crown of St. Engelbert on the middle of the roof
    post(metal, 0, 0, [[1.05, 25.4], [1.05, 25.88], [0.3, 25.98]], 0, S(16, 8))
    post(copper, 0, 0, [[0.07, 25.9], [0.07, 27.0]], 0, S(6, 4)); post(copper, 0, 0, [[0, 26.99], [0.3, 27.0], [0.38, 27.55], [0, 27.56]].map(([a, b]): [number, number] => [Math.max(a, 1e-7), b]), 0, S(10, 6))
    for (let i = 0; i < S(10, 5); i++) { const a = (i * 2 * Math.PI) / S(10, 5), t = S(0.035, 0.05), p = (r: number, z: number, k: number, l: number): V3 => [Math.cos(a) * (r + k) - Math.sin(a) * l, Math.sin(a) * (r + k) + Math.cos(a) * l, z]; const lo = [p(0.33, 27.4, -t, -t), p(0.33, 27.4, t, -t), p(0.33, 27.4, t, t), p(0.33, 27.4, -t, t)], up = [p(0.5, 28.3, -t, -t), p(0.5, 28.3, t, -t), p(0.5, 28.3, t, t), p(0.5, 28.3, -t, t)]; copper.loft([lo, up]); copper.cap(up, true) }
    post(copper, 0, 0, [[0.045, 27.5], [0.045, 28.6], [0.17, 28.8], [1e-7, 29.05]], 0, S(6, 4))
  }

  // ======================================================================== the choir
  const flat = (pts: XY[], z: number, holes: (f: Facet, i: number) => Contour[] = () => [], skip: number[] = []) => { // a flat-roofed block with a metal edge
    K.walls(pts, true).forEach((f, i) => { if (!skip.includes(i)) K.plate(brick, f, K.whole(f, 0, z), holes(f, i)) }); K.plate(stone, { w: 1, round: false, l: () => 0, r: () => 1, n: () => [0, 0, 1], at: (x: number, y: number, d: number): V3 => [x, y, z + d] } as Facet, pts, [], 0)
    K.moulding(metal, pts, true, [[0, z - 0.2], [0.09, z - 0.2], [0.09, z + 0.1], [-0.2, z + 0.1], [-0.2, z]])
  }
  {
    const x1 = 23.4, BOX = 8.75, k = 0.36, y0 = 0.35, top = 17.75, H = Math.sqrt((top - BOX + 0.1) / k), z = (y: number) => top - k * (y - y0) ** 2, n = S(24, 10)
    // the main vault
    sheet(metal, S(4, 1), n, (u, v) => { const y = y0 + (2 * v - 1) * H; return [14.4 + u * (x1 + 0.15 - 14.4), y, z(y)] })
    const end = wall(x1, -6.6, x1, 7.6), arch: Contour = Array.from({ length: n + 1 }, (_, i): XY => { const y = y0 + H - (2 * H * i) / n; return [y + 6.6, Math.max(BOX, z(y) - 0.08)] })
    K.plate(brick, end, [[0, 0], [end.w, 0], [end.w, BOX], ...arch, [0, BOX]].filter((p, i, a) => { const q = a[(i + 1) % a.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.02 }) as Contour)
    verge(n, (i) => { const y = y0 - H + (2 * H * i) / n, sl = 2 * k * (y - y0), l = Math.hypot(1, sl), w = 0.2; return { o: [x1 + 0.15, y, z(y)], i: [x1 + 0.15, y - (sl / l) * w, z(y) - w / l], back: [x1 - 0.05, y - (sl / l) * w, z(y) - w / l] } })
    // the smaller vault across it, over the side window
    const cx = 19.15, kk = (y: number) => 0.2 + (0.45 * (y - 4)) / 3.55, zt = (y: number) => 14.15 - 0.34 * (y - 4), hw = (y: number) => Math.min(4.2, Math.sqrt((zt(y) - BOX + 0.1) / kk(y))), Y0 = 3.9, Y1 = 7.75, zz = (x: number, y: number) => zt(y) - kk(y) * (x - cx) ** 2
    sheet(metal, S(5, 2), n, (u, v) => { const y = Y0 + u * (Y1 - Y0), x = cx - (2 * v - 1) * hw(y); return [x, y, zz(x, y)] })
    const side = wall(x1, 7.6, 14, 7.6), hy = hw(7.6), bow: Contour = Array.from({ length: n + 1 }, (_, i): XY => { const x = cx - hy + (2 * hy * i) / n; return [x1 - x, Math.max(BOX, zz(x, 7.6) - 0.08)] })
    const win = pane(side, K.arch(x1 - cx, 2.6, 4.6, 10.2, S(14, 6)), -0.35)
    K.plate(brick, side, [[0, 0], [side.w, 0], [side.w, BOX], ...bow, [0, BOX]], [win])
    if (hi) { for (const q of [-0.45, 0.45]) K.bar(metal, side, [x1 - cx + q - 0.03, 4.6], [x1 - cx + q + 0.03, 4.6], 6.7, -0.35, -0.27); for (let q = 5.8; q < 11; q += 1.1) K.bar(metal, side, [x1 - cx - 1.2, q], [x1 - cx + 1.2, q], 0.06, -0.35, -0.27) }
    verge(n, (i) => { const x = cx + hy - (2 * hy * i) / n, sl = 2 * kk(Y1) * (x - cx), l = Math.hypot(1, sl), w = 0.2, q = zz(x, Y1); return { o: [x, Y1, q], i: [x - (sl / l) * w, Y1, q - w / l], back: [x - (sl / l) * w, 7.55, q - w / l] } })
    K.block(metal, x1 - 0.1, x1 + 0.16, y0 - H - 0.12, y0 - H + 0.4, 8.5, BOX) // the foot of its edge
    // the flat corners between the vaults
    K.block(metal, 13.5, x1 + 0.06, 4.6, 7.66, BOX - 0.12, BOX + 0.04)
    // the sacristy on the other side, an L
    const row = (f: Facet, cs: number[]): Contour[] => cs.flatMap((c) => [2.0, 5.6].map((q) => pane(f, K.rect(c - 0.45, c + 0.45, q, q + 1.4), -0.18)))
    flat([[10.6, -9.6], [11.3, -10.45], [17.3, -10.5], [17.2, -21.55], [22.65, -21.7], [x1 - 0.02, -6.6], [x1 - 0.4, -4], [13, -4]], 8.95, (f, i) => (i === 2 ? row(f, [2.2, 4.7, 7.2, 9.4]) : i === 4 ? row(f, [2, 4.5, 7, 9.5, 12]) : []))
  }

  // ======================================================================== bell tower and the low wing that ties it to the church
  {
    const x0 = -12.65, x1 = -6.6, y0 = 25.4, y1 = 29.55, T = 40.2, P: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    K.walls(P, true).forEach((f, i) => {
      const n = i % 2 ? 2 : 4, hs: Contour[] = []
      for (let a = 0; a < n; a++) for (let b = 0; b < 4; b++) {
        const c = f.w / 2 + (a - (n - 1) / 2) * 1.1, z = 34.0 + b * 1.28, o = K.arch(c, 0.74, z, z + 0.74, S(8, 3)); hs.push(pane(f, o, S(-0.28, -0.1), dark))
      }
      if (i === 3) for (const z of [29.9, 25.0]) { const o = K.arch(f.w / 2, 0.72, z, z + 0.8, S(8, 3)); hs.push(pane(f, o, -0.2)); if (hi) K.bar(metal, f, [f.w / 2 - 0.03, z], [f.w / 2 + 0.03, z], 1.15, -0.2, -0.13) }
      K.plate(brick, f, K.whole(f, 0, T), hs)
    })
    K.moulding(copper, P, true, [[0, T - 0.12], [0.14, T - 0.12], [0.14, T + 0.14]])
    { const o = 0.14, z = T + 0.14, A: V3[] = [[x0 - o, y0 - o, z], [x1 + o, y0 - o, z], [x1 + o, y1 + o, z], [x0 - o, y1 + o, z]], a: V3 = [x0 + 2.1, 27.47, 40.95], b: V3 = [x1 - 2.1, 27.47, 40.95]; K.quad(copper, A[0], A[1], b, a); K.quad(copper, A[2], A[3], a, b); K.tri(copper, A[1], A[2], b); K.tri(copper, A[3], A[0], a) }
    K.finialCross(metal, -9.62, 27.47, 40.8, 1.35, 1.1, S(0.07, 0.12), 'y')
    // the wing
    const W: XY[] = [[-3.4, 15], [3.65, 15], [3.75, 30.95], [-3.55, 30.9], [-3.55, 29.8], [-6.45, 29.75], [-6.45, 29.3], [-7, 29.3], [-7, 25.6], [-6.45, 25.6], [-6.45, 24.95], [-3.4, 24.85]]
    flat(W, 6.85, (f, i) => (i === 11 ? [2.2, 4.2, 6.2].map((c) => { const o = K.arch(c, 0.72, 4.3, 5.35, S(8, 3)); pane(f, o, -0.2); if (hi) { K.bar(metal, f, [c - 0.03, 4.3], [c + 0.03, 4.3], 1.38, -0.2, -0.13); K.bar(metal, f, [c - 0.34, 5.0], [c + 0.34, 5.0], 0.05, -0.2, -0.13) } return o }) : i === 1 ? [4, 7, 10, 13].map((c) => pane(f, K.rect(c - 0.6, c + 0.6, 4.1, 5.5), -0.2)) : []))
  }
  { // the small porch on the other side
    const P: XY[] = [[-1.8, -17.7], [2.0, -17.7], [2.0, -14.5], [-1.8, -14.5]]
    flat(P, 6.8, (f, i) => (i === 0 ? [pane(f, K.rect(2.3, 3.0, 5.4, 6.4), -0.2)] : []))
    K.roofSlab(metal, [[-2.05, -17.95, 7.0], [2.25, -17.95, 7.0], [2.25, -14.9, 7.0], [-2.05, -14.9, 7.0]], 0.14)
  }

  // ======================================================================== the raised forecourt and its stairs
  {
    const X = -22.0, W = 7.0, n = 15, h = (FLOOR - 1.55) / n, t = 5.05 / n
    K.block(stone, X, -14.6, -W, W, 0.07, FLOOR)
    for (let i = 1; i < n; i++) { // each step down to the ground
      const a = X - i * t, z = FLOOR - i * h; K.quad(stone, [a, -W, z], [a + t, -W, z], [a + t, W, z], [a, W, z]); K.quad(stone, [a, W, z - (i === n - 1 ? z : h)], [a, -W, z - (i === n - 1 ? z : h)], [a, -W, z], [a, W, z])
    }
    K.quad(stone, [X, W, FLOOR - h], [X, -W, FLOOR - h], [X, -W, FLOOR], [X, W, FLOOR])
    for (const e of [-1, 1]) { // the brick walls on either side, stepping down with the stairs
      const q: XY[] = [[-29, 0], [-14.2, 0], [-14.2, 5.1], [-22.4, 5.1], [-26.2, 3.4], [-29, 3.4]], a = e * W, b = e * (W + 0.42), lo = Math.min(a, b), up = Math.max(a, b)
      const F = wall(-29, lo, -14.2, lo), G = wall(-14.2, up, -29, up); K.plate(brick, F, q.map(([x, z]): XY => [x + 29, z])); K.plate(brick, G, q.map(([x, z]): XY => [-14.2 - x, z]).reverse())
      for (const i of [2, 3, 4, 5]) { const [x, z] = q[i], [u, v] = q[(i + 1) % 6]; K.quad(brick, [x, lo, z], [x, up, z], [u, up, v], [u, lo, v]) }
      if (!hi) continue
      for (const y of [e * (W - 0.09), e * (W - 1.1)]) { // handrails
        const R0 = y === e * (W - 0.09) ? 0.95 : 0.95, A: V3 = [-21.9, y, FLOOR + R0], B: V3 = [-27, y, 1.55 + R0], bar = (p: V3, r: V3) => { const c = (v: V3): V3[] => [[v[0], v[1] - 0.03, v[2] - 0.03], [v[0], v[1] + 0.03, v[2] - 0.03], [v[0], v[1] + 0.03, v[2] + 0.03], [v[0], v[1] - 0.03, v[2] + 0.03]]; const P = c(p), Q = c(r); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad(metal, P[i], P[j], Q[j], Q[i]) } K.quad(metal, Q[0], Q[1], Q[2], Q[3]); K.quad(metal, P[3], P[2], P[1], P[0]) }
        bar(B, A); if (y !== e * (W - 0.09)) for (const k of [0, 1 / 3, 2 / 3, 1]) { const x = A[0] + (B[0] - A[0]) * k, i = Math.max(0, Math.ceil((X - x) / t - 1e-6)); post(metal, x - (k ? 0 : -0.1), y, [[0.03, FLOOR - Math.min(i, n - 1) * h - 0.03], [0.03, A[2] + (B[2] - A[2]) * k]]) }
      }
      for (const x of [-22.0, -27.6]) { const z = x > -23 ? 5.05 : 3.35, y = e * (W + 0.21); post(metal, x, y, [[0.05, z], [0.05, z + 1.9], [0.16, z + 1.95], [0.19, z + 3.0], [0.05, z + 3.05]], 0, 8) } // lamps
    }
  }

  // the map stands the model a little lower than 44.5 m: everything but the feet goes up by that much
  for (const p of [brick, metal, stone, copper, dark, glass]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.1) p.pos[i] += LIFT

  return [
    { part: brick, material: finish('red-brown-brick', 0x8f6f60) },
    { part: metal, material: finish('grey-metal-roof', 0xb1b9be) },
    { part: stone, material: finish('stone-and-concrete', 0x969082) },
    { part: copper, material: finish('green-copper', 0x86a294) },
    { part: dark, material: finish('dark-openings', 0x4d4a49) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-engelbert.glb', 6450, 246e3], [true, 'cologne-st-engelbert.detail.glb', 38000, 1.43e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Engelbert', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
