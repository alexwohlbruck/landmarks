/**
 * Lutherkirche at the Johannapark, Leipzig: a Gothic Revival brick church of
 * 1883-1886 by Julius Zeissig: a cross plan with three-sided ends, a short
 * nave and one tall tower in front of it.
 *
 * Frame: x east along the nave (choir at +x, tower at -x), y north, z up,
 * metres. Origin at 12.3631305, 51.3359830; bearing 49.4, so the tower front
 * looks south-west. The drawn ground rises from 0 at the choir to about 1.5 m
 * at the tower; walls and plinths run down to 0 and doors, steps and plinths
 * have their measured heights, so no LIFT was needed. Steps that the drawn
 * ground would cover are left out.
 *
 * Sources
 * - GeoSN (Landesamt fuer Geobasisinformation Sachsen), dl-de/by-2-0,
 *   https://www.geodaten.sachsen.de/: LoD2, DOM1 and DGM1 (plan, roofs,
 *   ground), orthophoto (roof lines, dormers).
 * - OpenStreetMap contributors, ODbL 1.0, way 42445239, its parts and annexes.
 * - Photos on Wikimedia Commons (the title after https://commons.wikimedia.org/wiki/File:):
 *   Leipzig - Ferdinand-Lasalle-Strasse - Lutherkirche 01, 02, 04, 05, 06, 08, 09 ies.jpg
 *     (spelt with a sharp s) - Frank Vincentz, CC BY-SA 3.0: tower front, sides, portal, tower top
 *   Leipzig Lutherkirche lub 2025-03-22.jpg - Lukas Beck, CC BY 4.0: north-east over the park
 *   Lutherkirche Leipzig Apsis.jpg - DerHHO, CC BY-SA 3.0: choir
 *   Lutherkirche Leipzig Front.jpg - DerHHO, CC BY-SA 3.0: tower front
 *   Lutherkirche Leipzig Turm 1.jpg - DerHHO, CC BY-SA 3.0: clock storey and spire
 *   Lutherkirche, Leipzig.jpg - Florian Koppe, CC BY-SA 3.0: tower and nave
 *   Lutherkirche Leipzig.jpg - Nico Schneidereit, public domain
 *   LutherkircheTypanon.JPG - Concord, CC BY-SA 3.0: portal, mosaic, statues
 * - German Wikipedia, "Lutherkirche (Leipzig)", CC BY-SA 4.0: dates, makers, mosaic.
 * - Bach-Archiv Leipzig, https://www.bach-leipzig.de/de/node/39867: 58 m tower.
 *
 * Published: the tower is 58 m (Bach-Archiv) or 65 m (Wikipedia).
 * Measured: the surface model and fitted photo cameras put the ball at 57.8 m
 * over the ground in front and the rod's tip 62.7 m over y = 0. That bears out
 * 58 m; 65 m is not followed. Plan, roofs and ground are from GeoSN; heights of
 * windows, strings, gables and the clock storey from the fitted cameras.
 * Estimated: depths of reveals and mouldings, parts of the north side and the
 * side porches (mirrored where trees hide them), dormer places (orthophoto
 * and one photo), the statues' bodies.
 * The roofs are red in older photos and dark since; the 2025 photo is followed.
 * Gold: the photos "Lutherkirche 01 ies" and "Turm 1" show ball and cock
 * shining, so they are bare metal. No night photo was found: no floodlight.
 * Simplified or left out: brick patterns and most of the thin dark courses,
 * clock numerals (bars), the mosaic but for its lamb disc, rain pipes, the
 * small pyramid on the annex's west corner. Granite, copper and dark courses
 * share one material (six at most).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { archLine, bar, beam, coneRoof, cullHidden, fill, gableCoping, gableRoof, hook, moulding, ngon, pane, panel, place, plain, plate, pointed, quad, rect, reveal, ribbon, roundel, sink, spire, sq, tri, walls, whole, arch, type Contour, type Facet, type XY } from './leipzig-thomaskirche'
import { turned } from './leipzig-oper'

const ID = 'leipzig-lutherkirche'
// Plan: x along the axis from the tower (-) to the choir (+), y to the left of it, z up, from the crossing.
const W = 6.45, L = 9.45, K = Math.SQRT2 - 1 // the three arms: half width, length to the middle of their eight-sided ends
const R = W + 0.42, ZE = 15.6, ZR = 24.65, SL = (ZR - ZE) / R // eaves and ridge
const XN = -18.4 // the nave's west wall
const TX = -20.75, TH = 3.15 // the tower's middle and half width
const ZS = 6.05 // underside of the stone string that runs round the church

type Parts = { br: Part; st: Part; dk: Part; cu: Part; gl: Part; au: Part }
export const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => { const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]; p.loft([r(z0), r(z1)]); p.cap(r(z1), true); if (z0 > 0) p.cap(r(z0), false) }
const rot = (q: number) => ([x, y]: XY): XY => { const c = [1, 0, -1, 0][(q + 4) % 4], s = [0, 1, 0, -1][(q + 4) % 4]; return [x * c - y * s, x * s + y * c] }

/** A pier on a facet about `c`: `prof` runs up its front as [depth, z, which part the step to the next point takes]. */
export function pier(P: Parts, f: Facet, c: number, w: number, prof: [number, number, ('b' | 's' | 'd' | 'g')?][], base = -0.3) {
  const a = c - w / 2, b = c + w / 2
  for (let k = 0; k < prof.length - 1; k++) {
    const [d0, z0, m] = prof[k], [d1, z1] = prof[k + 1], q = m === 's' ? P.st : m === 'd' || m === 'g' ? P.cu : P.br, s = m === 's' ? P.st : m === 'g' ? P.cu : P.br
    quad(q, f.at(a, z0, d0), f.at(b, z0, d0), f.at(b, z1, d1), f.at(a, z1, d1))
    if (z1 > z0) { quad(s, f.at(b, z0, d0), f.at(b, z0, base), f.at(b, z1, base), f.at(b, z1, d1)); quad(s, f.at(a, z0, base), f.at(a, z0, d0), f.at(a, z1, d1), f.at(a, z1, base)) }
  }
}
/** A facet `w` wide through the plan point p, facing `n`. */
export const facing = (p: XY, n: XY, w: number): Facet => { const l = Math.hypot(...n), u: XY = [-n[1] / l, n[0] / l]; return walls([[p[0] - (u[0] * w) / 2, p[1] - (u[1] * w) / 2], [p[0] + (u[0] * w) / 2, p[1] + (u[1] * w) / 2]])[0] }

/** The big window: two or three lights under a round one, in a stepped pointed recess with a dark hood mould. */
function greatWindow(P: Parts, f: Facet, c: number, hi: boolean, three: boolean, ends: [number, number] | null, sill = 7.35): Contour {
  const out = hi ? pointed(c, 2.66, sill - 0.25, 12.05, 1.5, 6) : pointed(c, 2.3, sill - 0.08, 12.05, 1.42, 2), rz = 12.27, rr = 0.94
  const light = (s: number, w: number, top: number): Contour => pointed(s, w, sill, top - w * 0.72, w * 0.72, hi ? 2 : 1)
  const ls = three ? [light(c - 0.8, 0.46, 11.25), light(c, 0.8, 10.95), light(c + 0.8, 0.46, 11.25)] : [light(c - 0.53, 0.84, 11.1), light(c + 0.53, 0.84, 11.1)]
  const rose = roundel(c, rz, rr, hi ? 16 : 10)
  if (!hi) { panel({ frame: P.st, glass: P.gl }, f, 0, [...ls, rose], out); return [] }
  const D = -0.34, holes = [...ls, rose]
  reveal(P.br, f, out, 0, out, D); plate(P.br, f, out, holes, D)
  for (const h of ls) { const a = h[0][0], b = h[1][0], m = (a + b) / 2; ribbon(P.st, f, [[a - 0.05, sill], ...h.slice(2).map(([s, z]): XY => [s + (s < m - 0.01 ? -0.05 : s > m + 0.01 ? 0.05 : 0), z + 0.02]).reverse(), [b + 0.05, sill]], 0.1, D - 0.02, D + 0.1) }
  ribbon(P.st, f, Array.from({ length: 15 }, (_, i): XY => { const a = (i / 14) * 2 * Math.PI; return [c + (rr + 0.06) * Math.cos(a), rz + (rr + 0.06) * Math.sin(a)] }), 0.12, D - 0.02, D + 0.13)
  for (const h of holes) { reveal(P.st, f, h, D, h, D - 0.2); fill(P.gl, f, h, D - 0.2) }
  const ring: XY[] = Array.from({ length: 11 }, (_, i) => { const a = (i / 10) * 2 * Math.PI; return [c + 0.43 * Math.cos(a), rz + 0.43 * Math.sin(a)] })
  ribbon(P.dk, f, ring, 0.07, D - 0.21, D - 0.12)
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * 2 * Math.PI, q = (r: number): XY => [c + r * Math.cos(a), rz + r * Math.sin(a)]; ribbon(P.dk, f, [q(0.45), q(0.95)], 0.06, D - 0.21, D - 0.13, false, false) }
  for (const z of [9.2]) for (const h of ls) ribbon(P.dk, f, [[h[0][0], z], [h[1][0], z]], 0.06, D - 0.21, D - 0.14, false, false)
  bar(P.br, f, [c - 1.5, sill - 0.5], [c + 1.5, sill - 0.5], 0.24, 0, 0.1) // brick sill
  const hood = archLine(c, 1.62, 12.05, 1.87, 6)
  ribbon(P.cu, f, ends ? [[ends[0], 12.05], ...hood, [ends[1], 12.05]] : hood, 0.16, -0.02, 0.12)
  return out
}

/** A plain pointed lancet cut into the wall. */
function lancet(P: Parts, f: Facet, c: number, w: number, z0: number, top: number, hi: boolean, d = 0, glass = P.gl): Contour {
  const o = pointed(c, w, z0, top - w * 0.7, w * 0.7, hi ? 3 : 1)
  if (!hi) return pane(glass, f, o, d)
  reveal(P.br, f, o, d, o, d - 0.28); fill(glass, f, o, d - 0.28); return o
}

/** The cornice of brick brackets and gutter, and the dark roof's eaves. */
function eaves(P: Parts, pts: XY[], closed: boolean, hi: boolean, skip: (i: number) => boolean = () => false) {
  const on = (i: number) => !skip(i)
  moulding(P.br, pts, closed, hi ? [[0, 14.6], [0.09, 14.68], [0.09, 14.9], [0.16, 14.96], [0.16, 15.14], [0.3, 15.2], [0.3, 15.36]] : [[0, 14.9], [0.3, 15.36]], false, on)
  moulding(P.cu, pts, closed, [[0.28, 15.34], [0.42, 15.4], [0.42, ZE], [0, ZE + 0.02]], false, on)
  if (hi) walls(pts, closed).forEach((f, i) => { if (!on(i)) return; const n = Math.round(f.w / 0.85); for (let k = 0; k < n; k++) { const s = ((k + 0.5) * f.w) / n; bar(P.cu, f, [s - 0.11, 14.98], [s + 0.11, 14.98], 0.16, 0.1, 0.27) } })
}
/** The stone string course at 6 m with its brick dentils. */
function string(P: Parts, pts: XY[], closed: boolean, hi: boolean, z = ZS, only?: (i: number) => boolean) {
  if (!hi) { moulding(P.st, pts, closed, [[0, z], [0.2, z + 0.1], [0, z + 0.4]], false, only); return }
  moulding(P.st, pts, closed, [[0, z], [0.2, z + 0.08], [0.2, z + 0.2]], false, only); moulding(P.cu, pts, closed, [[0.2, z + 0.2], [0, z + 0.42]], false, only)
}
function plinth(P: Parts, pts: XY[], closed: boolean, top: number, only?: (i: number) => boolean, hi = true) {
  if (!hi) { moulding(P.cu, pts, closed, [[0.2, 0], [0.16, top], [0, top + 0.06]], false, only); return }
  moulding(P.cu, pts, closed, [[0.2, 0], [0.2, top - 0.16]], false, only); moulding(P.st, pts, closed, [[0.2, top - 0.16], [0.16, top], [0, top + 0.06]], false, only)
}

/** One of the three arms with its eight-sided end, drawn towards +x and turned by q quarter turns. */
function arm(P: Parts, q: number, hi: boolean) {
  const t = rot(q), k = K * W, pts = ([[W, -W], [L + k, -W], [L + W, -k], [L + W, k], [L + k, W], [W, W]] as XY[]).map(t), F = walls(pts), choir = q === 0
  F.forEach((f, i) => {
    const end = i > 0 && i < 4, c = f.w / 2, holes: Contour[] = []
    if (end) {
      holes.push(greatWindow(P, f, c, hi, choir, [0.25, f.w - 0.25]))
      if (!choir) for (const s of [-1.17, 1.17]) holes.push(lancet(P, f, c + s, 0.62, 3.0, 5.2, hi))
    } else if (hi) { bar(P.cu, f, [0.1, 11.97], [f.w - 0.2, 11.97], 0.16, -0.02, 0.1); bar(P.cu, f, [0.1, 11.1], [f.w - 0.2, 11.1], 0.14, -0.02, 0.07) }
    plate(P.br, f, whole(f, 0, 15.6), holes)
  })
  plinth(P, pts, false, 1.75, undefined, hi); string(P, ([[W - 0.1, -W], [L + k, -W], [L + W, -k], [L + W, k], [L + k, W], [W - 0.1, W]] as XY[]).map(t), false, hi); eaves(P, pts, false, hi)
  // piers on the four corners, leaning in towards the eaves
  for (let i = 1; i < 5; i++) {
    const a = ((i - 2.5) * Math.PI) / 4, n = t([Math.cos(a), Math.sin(a)]), f = facing(pts[i], n, 1.15)
    pier(P, f, f.w / 2, 1.15, hi
      ? [[2.1, 0, 'g'], [2.1, 1.6, 's'], [1.9, 1.78], [1.85, 2.7], [1.78, 2.8], [1.78, 5.95, 's'], [1.96, 6.08, 's'], [1.96, 6.24, 'd'], [1.7, 6.48], [1.55, 7.1], [0.86, 13.1], [0.94, 13.16], [0.94, 13.26], [0.1, 14.8]]
      : [[2.0, 0, 'g'], [1.95, 1.7], [1.78, 6.05, 's'], [1.72, 6.35], [0.9, 13.2], [0.05, 14.8]])
    if (hi) { // dark courses
      for (const z of [3.9]) band(P, f, 0, f.w, z, 1.78, 0.8)
      for (const z of [9.0, 11.5]) { const d = 1.55 - ((z - 7.1) * 0.69) / 6; band(P, f, 0, f.w, z, d, 0.6) }
    }
  }
}
/** Two dark courses across a pier's front and round its corners. */
function band(P: Parts, f: Facet, a: number, b: number, z: number, d: number, back: number) {
  for (const h of [0, 0.3]) {
    const e = 0.06, D = d + e, z1 = z + h + 0.12, A = a - e, B = b + e, o = d - back, v = (s: number, y: number, x: number) => f.at(s, y, x), z0 = z + h
    quad(P.cu, v(A, z0, D), v(B, z0, D), v(B, z1, D), v(A, z1, D)); quad(P.cu, v(B, z0, D), v(B, z0, o), v(B, z1, o), v(B, z1, D)); quad(P.cu, v(A, z0, o), v(A, z0, D), v(A, z1, D), v(A, z1, o))
    quad(P.cu, v(A, z1, D), v(B, z1, D), v(B, z1, d - 0.1), v(A, z1, d - 0.1)); quad(P.cu, v(A, z0, d - 0.1), v(B, z0, d - 0.1), v(B, z0, D), v(A, z0, D))
    for (const [s0, s1] of [[A, a + 0.1], [b - 0.1, B]]) { quad(P.cu, v(s0, z1, d - 0.1), v(s1, z1, d - 0.1), v(s1, z1, o), v(s0, z1, o)); quad(P.cu, v(s0, z0, o), v(s1, z0, o), v(s1, z0, d - 0.1), v(s0, z0, d - 0.1)) }
    quad(P.cu, v(A, z0, o), v(A, z1, o), v(a + 0.02, z1, o), v(a + 0.02, z0, o)); quad(P.cu, v(b - 0.02, z0, o), v(b - 0.02, z1, o), v(B, z1, o), v(B, z0, o))
  }
}

/** A roll of ridge tiles from a to b. */
export function roll(p: Part, a: V3, b: V3, r = 0.13) {
  const u = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...u) || 1, s: V3 = [-u[1] / l, u[0] / l, 0], q = (c: V3): V3[] => [[c[0] - s[0] * r, c[1] - s[1] * r, c[2] - r * 0.6], [c[0], c[1], c[2] + r], [c[0] + s[0] * r, c[1] + s[1] * r, c[2] - r * 0.6]]
  const A = q(a), B = q(b); quad(p, A[1], A[0], B[0], B[1]); quad(p, A[2], A[1], B[1], B[2]); quad(p, A[0], A[2], B[2], B[0]); tri(p, A[0], A[1], A[2]); tri(p, B[2], B[1], B[0])
}
function roofs(P: Parts, hi: boolean) {
  const O: V3 = [0, 0, ZR], at = (q: number, p: XY, z: number): V3 => { const [x, y] = rot(q)(p); return [x, y, z] }, k = K * R
  for (let q = 0; q < 4; q++) {
    if (q === 2) { const a: V3 = [XN + 0.1, 0, ZR]; for (const s of [-1, 1]) { const e: V3 = [XN + 0.1, s * R, ZE], v: V3 = [-R, s * R, ZE]; if (s < 0) quad(P.dk, e, v, O, a); else quad(P.dk, v, e, a, O) } if (hi) roll(P.dk, a, O); continue }
    const A = at(q, [L, 0], ZR), c = ([[R, -R], [L + k, -R], [L + R, -k], [L + R, k], [L + k, R], [R, R]] as XY[]).map((p) => at(q, p, ZE))
    quad(P.dk, c[0], c[1], A, O); for (let i = 1; i < 4; i++) tri(P.dk, c[i], c[i + 1], A); quad(P.dk, c[4], c[5], O, A)
    if (hi) { roll(P.dk, O, A); for (let i = 1; i < 5; i++) roll(P.dk, A, c[i]); const b = at(q, [L, 0], ZR); turned(P.dk, b[0], b[1], [[0.1, ZR], [0.06, ZR + 0.5], [0, ZR + 0.9]], 6) }
  }
  // dormers with steep tiled caps
  const dorm = (x: number, y: number, deg: number, z = 16.85) => { // (x, y) is the middle of its front, deg turns north to where it looks
    const w = new Part(), r = new Part(), g = new Part(), h = 0.37, F = walls([[h, 0], [-h, 0]])[0], o = rect(0.14, 0.6, z + 0.1, z + 0.6)
    plate(w, F, [[0, z - 0.25], [0.74, z - 0.25], [0.74, z + 0.8], [0, z + 0.8]], [hi ? o : pane(g, F, o)]); if (hi) { reveal(w, F, o, 0, o, -0.12); fill(g, F, o, -0.12) }
    for (const s of [-1, 1]) { const a: V3[] = [[s * h, -0.95, z + 0.8], [s * h, 0, z + 0.8], [s * h, 0, z - 0.25], [s * h, -0.95, z - 0.25]]; if (s < 0) quad(w, a[0], a[1], a[2], a[3]); else quad(w, a[3], a[2], a[1], a[0]) }
    const sqr = (q: number, zz: number): V3[] => sq(0, -0.42, q).map(([a, b]): V3 => [a, b, zz]); if (hi) { r.cap(sqr(0.7, z + 0.68), false); r.loft([sqr(0.7, z + 0.68), sqr(0.7, z + 0.73), sqr(0.42, z + 1.05), sqr(0.03, z + 1.85)]) } else coneRoof(r, sqr(0.68, z + 0.68), [0, -0.42, z + 1.95], { closed: true, floor: true })
    if (hi) turned(r, 0, -0.42, [[0.04, z + 1.8], [0.04, z + 1.98], [0.1, z + 2.06], [0, z + 2.16]], 6)
    place(P.dk, r, deg, x, y); place(P.cu, w, deg, x, y); place(P.gl, g, deg, x, y)
  }
  const e = 5.95, u = 4.75, zu = 16.85 + (e - u) * SL
  dorm(9.3, e, 0); dorm(9.3, -e, 180); dorm(L + u, 0, -90, zu); dorm(e, 9.5, -90); dorm(e, -9.5, -90); dorm(0, L + u, 0, zu); dorm(0, -L - u, 180, zu)
  for (const x of [-14.4, -9.4]) { dorm(x, e, 0); dorm(x, -e, 180) }
  box(P.br, 5.7, 6.65, -0.35, 0.35, 23.8, 25.2); box(P.cu, 5.62, 6.73, -0.43, 0.43, 25.2, 25.38)
}

function nave(P: Parts, hi: boolean) {
  for (const s of [-1, 1]) {
    const X = (x: number) => (s < 0 ? x - XN : -W - x), f = walls(s < 0 ? [[XN, -W], [-W, -W]] : [[-W, W], [XN, W]])[0]
    const w = [-15.1, -9.65].map((x) => greatWindow(P, f, X(x), hi, false, null, 8.9))
    plate(P.br, f, whole(f, 0, 15.6), w); eaves(P, s < 0 ? [[XN, -W], [-W, -W]] : [[-W, W], [XN, W]], false, hi)
    pier(P, f, X(-17.97), 1.0, hi ? [[1.35, 0, 'g'], [1.35, 1.7, 's'], [1.25, 1.85], [1.25, 5.95, 's'], [1.4, 6.08, 's'], [1.4, 6.24, 'd'], [1.15, 6.6], [0.9, 13.1], [0.97, 13.16], [0.97, 13.26], [0.1, 14.8]] : [[1.25, 0, 'g'], [1.2, 1.8], [0.95, 13.2], [0.05, 14.8]])
    // the gallery stairs: a low block with a parapet, its door to the west under a pointed head
    const x0 = -17.35, x1 = -13.1, y1 = 10.1, pts: XY[] = s < 0 ? [[x0, -W], [x0, -y1], [x1, -y1], [x1, -W]] : [[x1, W], [x1, y1], [x0, y1], [x0, W]], B = walls(pts), iw = s < 0 ? 0 : 2, a = B[iw], c = s < 0 ? a.w - 1.45 : 1.45
    const head = pointed(c, 1.42, 2.18, 4.5, 1.05, hi ? 5 : 2)
    if (hi) { reveal(P.br, a, head, 0, head, -0.35); fill(P.dk, a, rect(c - 0.71, c + 0.71, 2.18, 4.42), -0.35); const g: Contour = [[c - 0.71, 4.42], ...head.slice(1).filter((v) => v[1] > 4.42), [c - 0.71, 4.5]].slice(0) as Contour; fill(P.gl, a, [[c - 0.71, 4.42], [c + 0.71, 4.42], ...head.slice(2)], -0.35); void g
      bar(P.dk, a, [c - 0.71, 4.36], [c + 0.71, 4.36], 0.12, -0.36, -0.24); bar(P.dk, a, [c - 0.04, 2.2], [c + 0.04, 2.2], 2.16, -0.36, -0.3)
      ribbon(P.cu, a, [[c - 0.98, 4.4], ...archLine(c, 0.98, 4.5, 1.36, 5), [c + 0.98, 4.4]], 0.14, -0.02, 0.08)
      for (const q of [-1, 1]) bar(P.st, a, [c + q * 0.93 - 0.16, 4.12], [c + q * 0.93 + 0.16, 4.12], 0.3, -0.02, 0.1)
    }
    plate(P.br, a, whole(a, 0, 7.45), hi ? [head] : [pane(P.dk, a, head)])
    const o = B[1], slots = [0.95, 1.95].map((q) => lancet(P, o, s < 0 ? q : o.w - q, 0.56, 3.1, 5.2, hi)); plate(P.br, o, whole(o, 0, 7.45), slots); plain(P.br, B[2 - iw], 0, 7.45)
    plinth(P, pts, false, 2.05, (i) => i !== iw, hi); string(P, pts, false, hi)
    { const r = pts.map(([x, y]): V3 => [x, y, 7.45]); if (s < 0) quad(P.dk, r[0], r[1], r[2], r[3]); else quad(P.dk, r[0], r[1], r[2], r[3]) }
    moulding(P.br, pts, false, hi ? [[0, 7.28], [0.08, 7.34], [0.08, 7.55], [-0.28, 7.55], [-0.28, 7.0]] : [[0, 7.44], [0, 7.55], [-0.28, 7.55], [-0.28, 7.0]])
    if (hi) for (const g of [B[iw], B[1]]) { const n = Math.floor((g.w - 0.5) / 0.55); for (let i = 0; i < n; i++) { const q = (g.w - n * 0.55) / 2 + (i + 0.5) * 0.55; bar(P.cu, g, [q - 0.13, 6.72], [q + 0.13, 6.72], 0.34, -0.02, 0.07) } }
    if (hi) { const px = x0 - 0.05, py = s * (y1 + 0.05); box(P.cu, px - 0.28, px + 0.28, py - 0.28, py + 0.28, 0, 2.4); box(P.st, px - 0.24, px + 0.24, py - 0.24, py + 0.24, 2.4, 2.75); turned(P.br, px, py, [[0.17, 2.7], [0.17, 4.1]], 10); turned(P.st, px, py, [[0.17, 4.05], [0.2, 4.15], [0.34, 4.4], [0.34, 4.55], [0, 4.56]], 8) }
    // its steps: full round the corner, a sloped cheek on the church side
    for (let i = 0; i < 6; i++) { const d = 0.35 * (i + 1), y = [s * (W + 1.0), s * (y1 + 0.1 + (hi ? d * 0.75 : d * 0.75))].sort((p, q) => p - q); if (hi || i % 2 === 0) box(P.cu, x0 - d, x0 + 0.1, y[0], y[1], 0, 2.24 - i * 0.175) }
    { const y = s * (W + 1.0), q = [y - 0.17, y + 0.17]; const r = (yy: number): V3[] => [[x0 - 2.35, yy, 0], [x0 + 0.17, yy, 0], [x0 + 0.17, yy, 2.45], [x0 - 0.3, yy, 2.45], [x0 - 2.35, yy, 1.35]], A = r(q[0]), C = r(q[1]); for (let i = 1; i < 4; i++) { tri(P.st, A[0], A[i], A[i + 1]); tri(P.st, C[0], C[i + 1], C[i]) } for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; quad(P.st, A[j], A[i], C[i], C[j]) } }
    // the next bay: a strong pier with a flying buttress over it, and a low hipped block up to the transept
    const pf = walls(s < 0 ? [[x1, -y1], [x1 + 1.1, -y1]] : [[x1 + 1.1, y1], [x1, y1]])[0]
    pier(P, pf, pf.w / 2, 1.1, [[0.95, 0, 'g'], [0.95, 1.9, 's'], [0.75, 2.05], [0.75, 5.95, 's'], [0.9, 6.1, 's'], [0.9, 6.24, 'd'], [0.6, 6.6], [0.5, 8.3, 'd'], [-0.75, 9.3], [-3.7, 9.32]], -3.7)
    { const A = (y: number, z: number, x: number): V3 => [x, s * y, z], xa = x1 + 0.1, xb = x1 + 1.0, top: XY[] = [[10.0, 8.75], [W - 0.1, 13.2]], bot: XY[] = hi ? [[9.9, 7.9], [9.2, 9.35], [8.3, 10.55], [7.3, 11.35], [W - 0.1, 11.75]] : [[9.9, 7.9], [8.5, 10.35], [W - 0.1, 11.75]]
      const ring = [...bot, top[1], top[0]], line = (i: number) => { const y = bot[i][0]; return 13.2 + ((y - W + 0.1) * (8.75 - 13.2)) / (10.1 - W) }
      const face = (x: number, flip: boolean) => { for (let i = 0; i < bot.length - 1; i++) { const a = A(bot[i][0], bot[i][1], x), b = A(bot[i + 1][0], bot[i + 1][1], x), c = A(bot[i + 1][0], line(i + 1), x), d = A(bot[i][0], line(i), x); if (flip) quad(P.br, d, c, b, a); else quad(P.br, a, b, c, d) } }
      face(xa, s < 0); face(xb, s > 0); void ring
      for (let i = 0; i < bot.length - 1; i++) { const a = A(bot[i][0], bot[i][1], xa), b = A(bot[i + 1][0], bot[i + 1][1], xa), c = A(bot[i + 1][0], bot[i + 1][1], xb), d = A(bot[i][0], bot[i][1], xb); if (s > 0) quad(P.br, d, c, b, a); else quad(P.br, a, b, c, d) }
      const e = 0.1, t = [A(10.15, 8.72, xa - e), A(W - 0.1, 13.35, xa - e), A(W - 0.1, 13.35, xb + e), A(10.15, 8.72, xb + e)], u = t.map(([x, y, z]): V3 => [x, y, z - 0.22]); const Q = (a: V3, b: V3, c: V3, d: V3) => (s < 0 ? quad(P.br, a, b, c, d) : quad(P.br, d, c, b, a))
      Q(t[3], t[2], t[1], t[0]); Q(u[0], u[1], u[2], u[3]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Q(t[i], t[j], u[j], u[i]) } }
    const xs = x1 + 1.0, xe = -7.6, lp: XY[] = s < 0 ? [[xs, -y1], [xe, -y1], [xe, -W]] : [[xe, W], [xe, y1], [xs, y1]], lw = walls(lp); lw.forEach((g, i) => { const front = (s < 0) === (i === 0); plate(P.br, g, whole(g, 0, 7.3), front ? [1.5, 2.9].map((q) => lancet(P, g, q, 0.62, 3.1, 5.2, hi)) : []) })
    plinth(P, lp, false, 1.9, undefined, hi); string(P, lp, false, hi)
    { const o2 = 0.25, z0 = 7.3, a: V3 = [xs, s * (y1 + o2), z0], b: V3 = [xe + o2, s * (y1 + o2), z0], c: V3 = [xe + o2, s * W, z0], h: V3 = [xe - 1.6, s * W, 9.9], g: V3 = [xs, s * W, 9.9]; const Q = (m: V3[]) => { const v = s < 0 ? m : m.slice().reverse(); tri(P.cu, v[0], v[1], v[2]); if (v[3]) tri(P.cu, v[0], v[2], v[3]) }
      Q([a, b, h, g]); Q([b, c, h]); moulding(P.cu, lp, false, [[0, z0 - 0.2], [o2, z0 - 0.16], [o2, z0], [0, z0 + 0.02]]) }
  }
  // west gable behind the tower: its coping climbs from the eaves to the shaft
  const g = walls([[XN, W], [XN, -W]])[0], c = W, zt = 24.95, zf = 16.1
  plate(P.br, g, [[0, 0], [g.w, 0], [g.w, zf], [c, zt], [0, zf]])
  { const b = walls([[XN + 0.45, -W], [XN + 0.45, W]])[0]; plate(P.br, b, [[0, zf], [b.w, zf], [c, zt]]) }
  gableCoping(P.cu, g, c, W + 0.5, 15.75, 25.3, 0.3, 0.22); { const r = (s: number): V3[] => [[XN - 0.22, s * (W + 0.5), 15.75], [XN + 0.5, s * (W + 0.5), 15.75], [XN + 0.5, 0, 25.3], [XN - 0.22, 0, 25.3]]; for (const s of [-1, 1]) { const t = r(s), u = t.map(([x, y, z]): V3 => [x, y, z - 0.45]); if (s < 0) { quad(P.cu, t[0], t[1], t[2], t[3]); quad(P.cu, u[3], u[2], u[1], u[0]); quad(P.cu, t[1], u[1], u[2], t[2]) } else { quad(P.cu, t[3], t[2], t[1], t[0]); quad(P.cu, u[0], u[1], u[2], u[3]); quad(P.cu, t[2], u[2], u[1], t[1]) } if (s < 0) quad(P.cu, t[0], u[0], u[1], t[1]); else quad(P.cu, t[1], u[1], u[0], t[0]) } }
  for (const s of [-1, 1]) box(P.cu, XN - 0.09, XN + 0.3, Math.min(s * 6.44, s * 6.86), Math.max(s * 6.44, s * 6.86), 14.8, 15.6)
  for (const s of [-1, 1]) {
    const y = s < 0 ? [[XN, -TH], [XN, -W]] : [[XN, W], [XN, TH]], f = walls(y as XY[])[0], e = s < 0 ? f.w - 0.35 : 0.35
    moulding(P.st, y as XY[], false, [[0, 15.02], [0.25, 15.1], [0.25, 15.24], [0, 15.4]]); if (hi) moulding(P.br, y as XY[], false, [[0, 14.6], [0.14, 14.7], [0.14, 15.05]])
    string(P, y as XY[], false, hi); plinth(P, y as XY[], false, 2.25, undefined, hi)
    pier(P, f, s < 0 ? f.w - 0.47 : 0.47, 0.85, hi ? [[0.95, 0, 'g'], [0.95, 2.1, 's'], [0.8, 2.25], [0.8, 5.95, 's'], [0.95, 6.1, 's'], [0.95, 6.24, 'd'], [0.75, 6.6], [0.7, 12.95], [0.77, 13.0], [0.77, 13.12], [0.05, 14.6]] : [[0.85, 0, 'g'], [0.8, 2.2], [0.7, 13], [0.05, 14.6]]); void e
    if (hi) { bar(P.cu, f, [s < 0 ? 0.4 : 1, 11.97], [s < 0 ? f.w - 1 : f.w - 0.4, 11.97], 0.16, -0.02, 0.1) }
  }
  // the round stair turret on the north side of the tower
  { const cx = -18.75, cy = 4.5, r = 1.2, n = hi ? 16 : 8, pts: XY[] = Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) / n) * 2 * Math.PI; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] }), F = walls(pts, true, true), west = n / 2 - 1
    F.forEach((f, i) => { const holes: Contour[] = []; if (hi && [west - 2, west, west + 2].includes(i)) { const o = rect(0.12, f.w - 0.12, 6.75, 8.35); reveal(P.br, f, o, 0, o, -0.2); fill(P.gl, f, o, -0.2); holes.push(o) } plate(P.br, f, whole(f, 0, 9.0), holes) })
    moulding(P.cu, pts, true, [[0.12, 0], [0.12, 2.1], [0, 2.2]], true); moulding(P.st, pts, true, [[0, 6.05], [0.16, 6.12], [0.16, 6.3], [0, 6.45]], true)
    moulding(P.cu, pts, true, [[0, 8.8], [0.22, 8.9], [0.22, 9.02]], true); coneRoof(P.dk, pts.map(([x, y]): V3 => [cx + (x - cx) * 1.19, cy + (y - cy) * 1.19, 9.02]), [-18.4, 4.3, 11.2], { closed: true, round: true })
    const f = walls([[cx - r - 0.03, cy + 0.62], [cx - r - 0.03, cy - 0.62]])[0], o = pointed(0.62, 0.95, 2.05, 4.25, 0.6, hi ? 4 : 2), w = pointed(0.62, 1.24, 0, 4.25, 0.8, hi ? 4 : 2)
    plate(P.br, f, w, [o], 0); reveal(P.br, f, w, -0.5, w, 0, false); reveal(P.br, f, o, 0, o, -0.16); fill(P.dk, f, o, -0.16)
    for (let i = 0; i < 3; i++) box(P.cu, cx - r - 0.35 - 0.32 * (i + 1), cx - r + 0.3, cy - 0.55, cy + 0.75, 0, 2.11 - i * 0.28) }
}

/** The low rooms in the corners beside the choir: an eight-sided end, a square vestibule with steps, a metal roof. */
function annex(P: Parts, s: number, hi: boolean) {
  const M = (p: XY): XY => [p[0], s * p[1]], raw: XY[] = [[12.2, 6.2], [13.35, 7.0], [14.55, 8.25], [14.55, 9.95], [13.1, 11.35], [11.1, 11.7], [11.1, 15.2], [5.8, 15.2], [5.8, 12.6]]
  const pts = s > 0 ? raw : raw.map(M).reverse(), F = walls(pts), idx = (i: number) => (s > 0 ? i : 7 - i), S = (f: Facet, q: number) => (s > 0 ? q : f.w - q)
  F.forEach((f, j) => {
    const i = idx(j), h: Contour[] = [], c = f.w / 2
    if (i >= 1 && i <= 3) h.push(lancet(P, f, c, 0.62, 3.1, 5.2, hi))
    if (i === 4) { const o = pointed(c, 0.75, 3.2, 4.7, 0.5, hi ? 3 : 1); if (hi) h.push(sink(P.br, f, o, 0, 0.18)) }
    if (i === 5) h.push(lancet(P, f, S(f, 1.35), 0.55, 3.1, 5.2, hi))
    if (i === 6) {
      for (const q of [0.75, 1.95]) h.push(lancet(P, f, S(f, q), 0.42, 3.0, 4.95, hi))
      const d = S(f, 3.85), o = pointed(d, 1.12, 1.45, 4.15, 0.75, hi ? 4 : 2)
      if (hi) { reveal(P.br, f, o, 0, o, -0.35); fill(P.dk, f, rect(d - 0.56, d + 0.56, 1.45, 3.95), -0.35); fill(P.gl, f, [[d - 0.56, 3.95], [d + 0.56, 3.95], ...o.slice(2)], -0.35); bar(P.dk, f, [d - 0.56, 3.9], [d + 0.56, 3.9], 0.1, -0.36, -0.26); h.push(o); ribbon(P.cu, f, [[d - 0.8, 4.0], ...archLine(d, 0.8, 4.15, 1.05, 4), [d + 0.8, 4.0]], 0.12, -0.02, 0.07) } else h.push(pane(P.dk, f, o))
    }
    plate(P.br, f, whole(f, 0, 6.1), h)
  })
  plinth(P, pts, false, 1.7, undefined, hi); moulding(P.br, pts, false, [[0, 5.9], [0.14, 5.98], [0.14, 6.14], [0, 6.14]]); moulding(P.cu, pts, false, [[0.1, 6.12], [0.3, 6.16], [0.3, 6.3], [0, 6.32]])
  for (const [i, a] of [[2, -25], [3, 22], [4, 68]] as const) { const f = facing(M(raw[i]), [Math.cos((a * Math.PI) / 180), s * Math.sin((a * Math.PI) / 180)], 0.62); pier(P, f, 0.31, 0.62, hi ? [[0.85, 0, 'g'], [0.85, 1.6, 's'], [0.66, 1.76], [0.6, 4.7], [0.66, 4.76], [0.0, 5.75]] : [[0.75, 0, 'g'], [0.7, 1.65], [0.65, 4.7], [0, 5.75]]) }
  const f6 = F[idx(6)], out = (i: number): XY => { const a = F[idx(Math.max(0, i - 1))], e = s > 0; const f = i < 8 ? F[idx(i)] : F[idx(7)], q = i < 8 ? (e ? f.at(f.l(0.3), 0, 0.3) : f.at(f.r(0.3), 0, 0.3)) : e ? f.at(f.w, 0, 0.3) : f.at(0, 0, 0.3); void a; return [q[0], q[1]] }
  const E = raw.map((_, i): V3 => [...out(i), 6.32] as V3), A: V3 = [9.0, s * 12.45, 9.65], B: V3 = [12.75, s * 8.75, 9.65], T = (...v: V3[]) => { const f = (a: V3, b: V3, c: V3) => (s > 0 ? tri(P.cu, a, b, c) : tri(P.cu, c, b, a)); f(v[0], v[1], v[2]); if (v[3]) f(v[0], v[2], v[3]) }
  for (let i = 0; i < 4; i++) T(E[i], E[i + 1], B)
  T(E[4], E[5], A, B); T(E[5], E[6], A); T(E[6], E[7], A); T(E[7], E[8], A)
  const c0: V3 = [5.9, s * 12.4, 9.5], c1: V3 = [6.2, s * 6.2, 9.95], c2: V3 = [12.1, s * 6.1, 9.5]; T(E[8], c0, A); T(c0, c1, B, A); T(c1, c2, B); T(c2, E[0], B)
  if (hi) { roll(P.cu, A, B, 0.08); for (const i of [5, 6, 7]) roll(P.cu, E[i], A, 0.07); for (const i of [1, 2, 3, 4]) roll(P.cu, E[i], B, 0.07)
    const seam = (a: V3, b: V3, t: V3, u: V3, n: number) => { for (let i = 1; i < n; i++) { const m = (p: V3, q: V3): V3 => [0, 1, 2].map((k) => p[k] + ((q[k] - p[k]) * i) / n) as V3; roll(P.cu, m(a, b), m(t, u), 0.045) } }; seam(E[4], E[5], B, A, 4); seam(E[6], E[7], A, A, 5); seam(E[5], E[6], A, A, 4) }
  // steps up along the wall to the vestibule door
  const y0 = 15.3, y1 = 16.55, yy = [s * y0, s * y1].sort((a, b) => a - b), n = hi ? 7 : 4
  box(P.cu, 6.3, 8.2, yy[0], yy[1], 0, 1.51); for (let i = 1; i < (s > 0 ? (hi ? 4 : 3) : n); i++) box(P.cu, 8.1, 8.2 + i * (2.45 / n), yy[0], yy[1], 0, 1.51 - (i * 1.25) / n)
  if (hi) { const r = walls(s > 0 ? [[10.7, y1 - 0.14], [6.35, y1 - 0.14]] : [[6.35, -y1 + 0.14], [10.7, -y1 + 0.14]])[0], U = (x: number) => (s > 0 ? 10.7 - x : x - 6.35), line: XY[] = ([[10.6, 1.25], [8.2, 2.4], [6.45, 2.4]] as XY[]).map(([x, z]) => [U(x), z]); ribbon(P.dk, r, s > 0 ? line : line.reverse(), 0.08, -0.08, 0, true); for (const [x, z, t] of [[10.55, 0.3, 1.25], [9.4, 0.8, 1.8], [8.32, 1.3, 2.35], [6.5, 1.4, 2.4]]) beam(P.dk, r, [U(x) - 0.035, z - 0.1], [U(x) + 0.035, z - 0.1], t - z + 0.1, -0.075, -0.005) }
  void f6
}

/** An apostle, `h` high, looking towards -x: long robe, cloak drawn across to one hip, bearded head, one hand at the breast, the other holding a book; `k` mirrors him, `sword` gives him one. */
export function figure(p: Part, x: number, y: number, z: number, h: number, k: number, sword: boolean, hi: boolean) {
  const u = h / 1.95, n = hi ? 16 : 5
  const ring = (hz: number, rx: number, ry: number, ox = 0, oy = 0, fold = 0): V3[] => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 2 * Math.PI, q = hi ? 1 - fold * (i % 2) : 1; return [x + (ox + rx * q * Math.cos(a)) * u, y + (oy * k + ry * q * Math.sin(a)) * u, z + hz * u] })
  const body = hi
    ? [ring(0, 0.23, 0.27, 0, 0, 0.2), ring(0.06, 0.24, 0.27, 0, 0, 0.22), ring(0.4, 0.2, 0.235, -0.02, 0.02, 0.2), ring(0.8, 0.19, 0.235, -0.03, 0.04, 0.14), ring(1.02, 0.17, 0.215, -0.01, 0.03, 0.08), ring(1.25, 0.18, 0.24, -0.02, 0.01, 0.05), ring(1.42, 0.165, 0.255, 0, 0, 0.03), ring(1.52, 0.125, 0.2, 0.01), ring(1.58, 0.075, 0.085, 0.01), ring(1.64, 0.065, 0.065)]
    : [ring(0, 0.25, 0.29), ring(0.95, 0.2, 0.25), ring(1.42, 0.17, 0.3), ring(1.6, 0.07, 0.07)]
  p.loft(body); p.cap(body[0], false)
  const hd = hi ? [ring(1.5, 0.02, 0.03, -0.13), ring(1.58, 0.07, 0.06, -0.085), ring(1.67, 0.11, 0.085, -0.04), ring(1.76, 0.122, 0.096, -0.025), ring(1.85, 0.118, 0.098, -0.01), ring(1.92, 0.08, 0.07), ring(1.95, 0.02, 0.02)] : [ring(1.58, 0.07, 0.07, -0.02), ring(1.76, 0.13, 0.11, -0.02), ring(1.95, 0.03, 0.03)]
  p.loft(hd); p.cap(hd[hd.length - 1], true)
  const limb = (a: V3, b: V3, r: number, q: number, flat = 1) => {
    const P = ([e, f, g]: V3): V3 => [x + e * u, y + f * k * u, z + g * u], A = P(a), B = P(b), d = B.map((v, i) => v - A[i]), l = Math.hypot(...d), w = d.map((v) => v / l), c: number[] = [1, 0, 0], e0 = [w[1] * c[2] - w[2] * c[1], w[2] * c[0] - w[0] * c[2], w[0] * c[1] - w[1] * c[0]], el = Math.hypot(...e0), E = e0.map((v) => v / el), G = [w[1] * E[2] - w[2] * E[1], w[2] * E[0] - w[0] * E[2], w[0] * E[1] - w[1] * E[0]], m = hi ? 7 : 4
    const R2 = (o: V3, t: number): V3[] => Array.from({ length: m }, (_, i): V3 => { const a2 = (i / m) * 2 * Math.PI; return [0, 1, 2].map((j) => o[j] + (E[j] * Math.cos(a2) + G[j] * Math.sin(a2) * flat) * t * u) as V3 }), r0 = R2(A, r), r1 = R2(B, q)
    p.loft([r0, r1]); for (let i = 1; i < m - 1; i++) { tri(p, r1[0], r1[i], r1[i + 1]); tri(p, r0[0], r0[i + 1], r0[i]) }
  }
  if (!hi) return
  limb([0.01, 0.2, 1.46], [0.0, 0.29, 1.12], 0.085, 0.08); limb([0.02, 0.29, 1.15], [-0.22, 0.06, 1.24], 0.08, 0.05) // hand at the breast
  limb([0.01, -0.2, 1.46], [0.03, -0.28, 1.08], 0.085, 0.085); limb([0.05, -0.28, 1.12], [-0.22, -0.2, 0.98], 0.085, 0.05) // and the one with the book
  limb([-0.17, -0.25, 1.0], [-0.24, -0.1, 1.2], 0.1, 0.1, 0.45)
  limb([-0.05, 0.19, 1.44], [-0.13, -0.14, 0.98], 0.085, 0.07, 0.8); limb([-0.13, -0.16, 1.0], [-0.1, 0.2, 0.62], 0.08, 0.1, 0.8); limb([-0.12, 0.17, 0.72], [-0.13, 0.13, 0.1], 0.08, 0.06) // the cloak
  if (sword) { limb([-0.26, 0.12, 1.12], [-0.25, 0.16, 0.06], 0.035, 0.022); limb([-0.26, 0.0, 0.94], [-0.26, 0.27, 0.95], 0.025, 0.025) }
}

function tower(P: Parts, hi: boolean) {
  const sd = sq(TX, 0, TH), F = walls(sd, true) // south, east, north, west
  const U = 2.2 // half width of the recessed fields
  F.forEach((f, i) => {
    const c = TH, west = i === 3, east = i === 1, holes: Contour[] = []
    if (west) holes.push(hi ? pointed(c, 3.36 - 2 * 0.184, 2.15, 4.5, 1.8, 6) : pointed(c, 2.345, 2.15, 4.5, 1.594, 3)) // open where the deep porch runs through
    if (west) { // the closed rose: brown boards in a ring, under a stepped arch
      const o = pointed(c, 2.66, 10.35, 12.0, 1.5, hi ? 6 : 3), r = roundel(c, 11.95, 1.08, hi ? 20 : 10)
      if (hi) {
        reveal(P.br, f, o, 0, o, -0.35); plate(P.br, f, o, [r], -0.35); reveal(P.st, f, r, -0.35, r, -0.5); fill(P.cu, f, r, -0.5)
        const q = (a: number, d: number): XY => [c + d * Math.cos(a), 11.95 + d * Math.sin(a)], cir = (d: number): XY[] => Array.from({ length: 17 }, (_, k) => q((k / 16) * 2 * Math.PI, d))
        ribbon(P.st, f, cir(1.15), 0.14, -0.37, -0.26); ribbon(P.dk, f, cir(0.5), 0.08, -0.52, -0.42); for (let k = 0; k < 8; k++) ribbon(P.dk, f, [q((k / 8) * 2 * Math.PI, 0.52), q((k / 8) * 2 * Math.PI, 1.07)], 0.07, -0.52, -0.43, false, false); for (const k of [0, 1]) ribbon(P.dk, f, [q((k * Math.PI) / 2, 0.5), q((k * Math.PI) / 2 + Math.PI, 0.5)], 0.07, -0.52, -0.43 - k * 0.012, false, false)
        ribbon(P.cu, f, [[c - 1.95, 12.0], ...archLine(c, 1.62, 12.0, 1.87, 6), [c + 1.95, 12.0]], 0.16, -0.02, 0.12); holes.push(o)
      } else { panel({ frame: P.st, glass: P.cu }, f, 0, [r], o) }
    } else if (!east && hi) { bar(P.cu, f, [1.1, 11.97], [5.2, 11.97], 0.16, -0.02, 0.1); for (const q of [-0.85, 0.85]) holes.push(lancet(P, f, c + q, 0.3, 7.3, 9.6, hi, 0, P.dk)) }
    if (!east) for (const q of [-1, 0, 1]) { const o = pointed(c + q * 1.02, 0.4, 17.35, 19.75, 0.28, hi ? 3 : 1); if (hi) { reveal(P.br, f, o, 0, o, -0.35); fill(P.gl, f, o, -0.35); holes.push(o) } else pane(P.dk, f, o) }
    plate(P.br, f, whole(f, 0, 22.4), holes)
    // belfry: two tall louvred openings under round hoods in a sunk field
    const bel = [-0.79, 0.79].map((q) => pointed(c + q, 1.02, 23.05, 28.95, 0.58, hi ? 5 : 2)), lv = (q: number, D: number) => { const o = pointed(c + q, 0.74, 23.8, 28.95, 0.43, hi ? 4 : 2); void o; fill(P.dk, f, pointed(c + q, 1.02, 23.05, 28.95, 0.58, hi ? 5 : 2), D) }
    if (hi) {
      const field: Contour = [[c - U, 28.9], [c - 1.62, 28.9], ...archLine(c - 0.79, 0.83, 28.95, 0.98, 5), ...archLine(c + 0.79, 0.83, 28.95, 0.98, 5).slice(1), [c + 1.62, 28.9], [c + U, 28.9], [c + U, 30.4], [c - U, 30.4]]
      const clean = field.filter((v, k) => { const w = field[(k + 1) % field.length]; return Math.hypot(v[0] - w[0], v[1] - w[1]) > 0.02 })
      reveal(P.dk, f, clean, 0, clean, -0.1); plate(P.br, f, clean, [], -0.1)
      plate(P.br, f, whole(f, 22.4, 31.75), [...bel, clean])
      bel.forEach((o, k) => {
        const s = c + (k ? 0.79 : -0.79); reveal(P.br, f, o, 0, o, -0.5); fill(P.dk, f, o, -0.5)
        quad(P.cu, f.at(s - 0.51, 23.05, 0), f.at(s + 0.51, 23.05, 0), f.at(s + 0.51, 23.85, -0.48), f.at(s - 0.51, 23.85, -0.48)) // tiled sill
        for (let z = 24.05; z < 29.15; z += 0.33) { const hw = z > 28.9 ? 0.3 : 0.38; quad(P.cu, f.at(s - hw, z, -0.36), f.at(s + hw, z, -0.36), f.at(s + hw, z + 0.16, -0.49), f.at(s - hw, z + 0.16, -0.49)); quad(P.cu, f.at(s - hw, z, -0.49), f.at(s + hw, z, -0.49), f.at(s + hw, z, -0.36), f.at(s - hw, z, -0.36)) }
        bar(P.br, f, [s - 0.4, 25.6], [s + 0.4, 25.6], 0.16, -0.5, -0.3)
        ribbon(P.cu, f, archLine(s, 0.69, 28.95, 0.83, 5), 0.13, -0.11, 0.08)
      })
    } else { plain(P.br, f, 22.4, 31.75); for (const q of [-0.79, 0.79]) pane(P.dk, f, pointed(c + q, 0.95, 23.3, 28.95, 0.58, 2)); void lv }
    if (hi) { // corbel table and brackets under the cornice
      const n = 9; for (let k = 0; k < n; k++) { const s = 0.25 + ((k + 0.5) * (f.w - 0.5)) / n, h = (f.w - 0.5) / n / 2; ribbon(P.cu, f, archLine(s, h - 0.06, 30.55, 0.2, 2), 0.12, -0.02, 0.21) }
      moulding(P.br, sd, true, [[0, 30.76], [0.14, 30.8], [0.14, 31.05], [0, 31.05]], false, (j) => j === i)
      const m = 13; for (let k = 0; k < m; k++) { const s = ((k + 0.5) * f.w) / m; bar(P.cu, f, [s - 0.1, 31.1], [s + 0.1, 31.1], 0.24, -0.02, 0.26) }
    }
  })
  moulding(P.br, sd, true, [[0, 31.0], [0.3, 31.36], [0.3, 31.42]]); moulding(P.cu, sd, true, [[0.3, 31.4], [0.42, 31.48], [0.42, 31.62], [0, 31.98]])
  // middle string, with its weathering, round the buttresses too
  plinth(P, sd, true, 2.25, (i) => i !== 3 && i !== 1, hi)
  moulding(P.br, sd, true, hi ? [[0, 14.3], [0.1, 14.4], [0.1, 14.6], [0.22, 14.7], [0.22, 14.95]] : [[0, 14.6], [0.22, 14.9], [0.22, 14.95]], false, (i) => i !== 1); moulding(P.st, sd, true, [[0.2, 14.95], [0.32, 15.02], [0.32, 15.18], [0.24, 15.3]], false, (i) => i !== 1); moulding(P.br, sd, true, [[0.24, 15.3], [0, 16.0]], false, (i) => i !== 1)
  string(P, sd, true, hi, ZS, (i) => i !== 3 && i !== 1)
  F.forEach((f, i) => { if (i === 1) return
    for (const q of [-1, 1]) {
      const c = TH + q * 2.48, D = 0.95, w = 1.0
      pier(P, f, c, w, hi ? [[D, 0], [D, 5.95, 's'], [D + 0.16, 6.08, 's'], [D + 0.16, 6.24, 'd'], [D, 6.5], [D - 0.03, 14.4], [D + 0.1, 14.5], [D + 0.1, 14.95, 's'], [D + 0.24, 15.02, 's'], [D + 0.24, 15.18, 'd'], [D + 0.12, 15.35], [D - 0.14, 16.1], [D - 0.18, 21.6], [D - 0.1, 21.66], [D - 0.1, 21.78, 'd'], [0.02, 23.6]] : [[D + 0.1, 0, 'g'], [D + 0.05, 2.2], [D, 14.95, 's'], [D, 15.3], [D - 0.18, 21.7, 'd'], [0.02, 23.6]])
      if (hi) { for (const z of [7.6, 9.8, 11.97, 13.5]) band(P, f, c - w / 2, c + w / 2, z, D - 0.02, 0.9); for (const z of [17.6, 20.0]) band(P, f, c - w / 2, c + w / 2, z, D - 0.17, 0.7)
        if (i !== 3) for (const z of [4.1]) band(P, f, c - w / 2, c + w / 2, z, D, 0.9) }
      if (hi && i !== 3) pier({ ...P, br: P.cu }, f, c, w + 0.24, [[D + 0.14, 0], [D + 0.14, 2.1, 's'], [D, 2.25]], 0)
    }
  })
  if (hi) for (const [x, y] of sd) { // small shafts on the belfry's corners
    const a = Math.atan2(y, x - TX), cx = x + 0.06 * Math.cos(a), cy = y + 0.06 * Math.sin(a); turned(P.cu, cx, cy, [[0, 28.35], [0.1, 28.45], [0.17, 28.62], [0.28, 28.8], [0.28, 28.92], [0.19, 28.98]], 8); turned(P.br, cx, cy, [[0.18, 28.95], [0.18, 29.6], [0.23, 29.64], [0.23, 29.74], [0.18, 29.78], [0.18, 30.35]], 8); turned(P.cu, cx, cy, [[0.18, 30.3], [0.3, 30.55], [0.3, 30.7], [0, 30.72]], 8) }
  clocks(P, hi); helm(P, hi); portal(P, hi)
}

function clocks(P: Parts, hi: boolean) {
  const h = 3.2, F = walls(sq(TX, 0, h), true)
  F.forEach((f) => {
    const c = h, zc = 34.22
    plate(P.br, f, [[0, 31.7], [f.w, 31.7], [f.w, 34.0], [c + 2.05, 34.0], [c, 38.28], [c - 2.05, 34.0], [0, 34.0]])
    gableCoping(P.cu, f, c, 2.2, 33.95, 38.5, 0.17, 0.2); { const p = f.at(c, 0, 0.0) // the stone flower on the gable
      turned(P.cu, p[0], p[1], hi ? [[0.3, 38.3], [0.26, 38.75], [0.16, 38.85], [0.16, 39.1], [0.3, 39.15], [0.3, 39.25], [0.12, 39.3], [0.12, 40.0], [0.2, 40.15], [0, 40.42]] : [[0.25, 38.3], [0.13, 39], [0, 40.42]], hi ? 8 : 4)
      if (hi) for (const [z, r] of [[39.5, 0.3], [39.9, 0.2]]) for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2, o: V3 = [Math.cos(a), Math.sin(a), 0]; hook(P.cu, [p[0] + o[0] * 0.12, p[1] + o[1] * 0.12, z], o, r) } }
    // dial
    const dial = (r: number, n = hi ? 24 : 10): Contour => Array.from({ length: n }, (_, k): XY => { const a = (k / n) * 2 * Math.PI; return [c + r * Math.cos(a), zc + r * Math.sin(a)] })
    if (hi) { fill(P.dk, f, dial(1.2), 0.1); reveal(P.dk, f, dial(1.2), 0, dial(1.2), 0.1) } fill(P.st, f, dial(1.1), 0.16); reveal(P.st, f, dial(1.1), hi ? 0.1 : 0, dial(1.1), 0.16)
    const q = (a: number, r: number): XY => [c + r * Math.sin(a), zc + r * Math.cos(a)]
    if (hi) { for (let k = 0; k < 12; k++) { const a = (k / 12) * 2 * Math.PI; ribbon(P.dk, f, [q(a, 0.72), q(a, 1.0)], k % 3 ? 0.06 : 0.1, 0.15, 0.225) } ribbon(P.dk, f, [...dial(0.62, 20), dial(0.62, 20)[0]], 0.035, 0.15, 0.22) }
    ribbon(P.dk, f, [q(Math.PI / 3 + 0.05, -0.12), q(Math.PI / 3 + 0.05, 0.55)], hi ? 0.13 : 0.18, 0.15, 0.26); ribbon(P.dk, f, [q(0.06, -0.2), q(0.06, 0.88)], hi ? 0.09 : 0.14, 0.15, 0.3)
  })
  for (const a of [0, 1]) { const b = new Part(); gableRoof(b, -h - 0.1, h + 0.1, -2.15, 2.15, 33.95, 38.2, 'x', 0.16); place(P.cu, b, a * 90, TX, 0) }
  // corner turrets
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = TX + sx * 2.72, y = sy * 2.72, G = walls(sq(x, y, 0.54), true)
    G.forEach((f, i) => { const outer = (i === 0 && sy < 0) || (i === 1 && sx > 0) || (i === 2 && sy > 0) || (i === 3 && sx < 0), o = rect(0.44, 0.64, 32.45, 33.6)
      if (!outer) { plain(P.br, f, 31.75, 34.05); return }
      if (hi) { reveal(P.br, f, o, 0, o, -0.2); fill(P.dk, f, o, -0.2) }
      plate(P.br, f, [[0, 31.75], [1.08, 31.75], [1.08, 34.2], [0.54, 35.3], [0, 34.2]], hi ? [o] : []); if (hi) gableCoping(P.cu, f, 0.54, 0.68, 34.0, 35.35, 0.1, 0.16)
    })
    const g = (k: number, z: number): V3[] => sq(x, y, k).map(([a, b]): V3 => [a, b, z]), rs = [g(0.66, 34.02), g(0.5, 35.9), g(0.16, 39.85)]
    P.cu.cap(rs[0], false); P.cu.loft(hi ? rs : [rs[0], rs[2]]); if (hi) { P.cu.loft([g(0.2, 39.8), g(0.23, 39.95), g(0.1, 40.7)]) } else P.cu.loft([rs[2], g(0.06, 40.75)])
    turned(P.au, x, y, hi ? [[0.08, 40.62], [0.2, 40.72], [0.28, 40.86], [0.28, 40.98], [0.18, 41.12], [0.05, 41.2]] : [[0.08, 40.6], [0.3, 40.92], [0, 41.25]], hi ? 12 : 5); turned(P.au, x, y, hi ? [[0.05, 41.15], [0.03, 43.1], [0.08, 43.15], [0, 43.4]] : [[0.07, 41.15], [0, 43.4]], hi ? 5 : 3)
  }
}

/** The steep eight-sided helm, a ridge over every gable and corner. */
function helm(P: Parts, hi: boolean) {
  const r = (z: number) => 0.1185 * (61.1 - z), ring = (q: number, z: number): V3[] => Array.from({ length: 8 }, (_, i): V3 => { const a = (i * Math.PI) / 4; return [TX + q * Math.cos(a), q * Math.sin(a), z] })
  P.cu.loft([ring(r(34), 34), ring(r(56.5), 56.5)])
  if (hi) for (let i = 0; i < 8; i++) { const a = ring(r(36), 36), b = ring(r(56.4), 56.4), j = (i + 1) % 8; roll(P.cu, a[i], b[i], 0.06); for (const t of [1 / 3, 2 / 3]) { const m = (p: V3, q: V3): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2]]; roll(P.cu, m(a[i], a[j]), m(b[i], b[j]), 0.045) } }
  P.cu.loft(hi ? [ring(0.52, 56.25), ring(0.62, 56.35), ring(0.62, 56.5), ring(0.4, 56.75), ring(0.17, 58.1)] : [ring(0.54, 56.5), ring(0.17, 58.1)]); P.cu.cap(ring(0.17, 58.1), true)
  turned(P.au, TX, 0, hi ? [[0.15, 58.0], [0.3, 58.15], [0.45, 58.45], [0.5, 58.72], [0.42, 58.95], [0.25, 59.1], [0.2, 59.2], [0.24, 59.3], [0.12, 59.45], [0.06, 59.55]] : [[0.15, 58], [0.5, 58.65], [0.06, 59.4]], hi ? 16 : 6)
  turned(P.dk, TX, 0, hi ? [[0.07, 59.4], [0.05, 61.9], [0.03, 62.5]] : [[0.08, 59.3], [0.04, 62.5]], hi ? 6 : 3)
  const f = walls([[TX, 1.2], [TX, -1.2]])[0], q = (a: number, d: number): XY => [1.2 + d * Math.cos(a), 61.0 + d * Math.sin(a)]
  if (hi) { for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 4, d = k ? (k === 2 ? 0.75 : 0.72) : 0.98; ribbon(P.dk, f, [q(a, -d), q(a, d)], 0.075, -0.045 - k * 0.004, 0.045 + k * 0.004, true); for (const e of [-d, d]) { const p = f.at(...q(a, e), 0); turned(P.dk, p[0], p[1], [[0, p[2] - 0.1], [0.1, p[2]], [0, p[2] + 0.1]], 5) } } ribbon(P.dk, f, Array.from({ length: 13 }, (_, k) => q((k / 12) * 2 * Math.PI, 0.42)), 0.075, -0.06, 0.06, true)
    for (const s of [-1, 1]) ribbon(P.dk, f, [[1.2, 59.65], [1.2 + s * 0.3, 59.8], [1.2 + s * 0.42, 60.05]], 0.07, -0.04, 0.04, true)
    const c = walls([[TX - 0.6, 0], [TX + 0.6, 0]])[0], cock: Contour = [[0.45, 62.3], [0.78, 62.32], [1.02, 62.6], [1.08, 62.85], [0.86, 62.72], [0.66, 62.6], [0.48, 62.72], [0.42, 62.95], [0.3, 62.95], [0.22, 62.82], [0.34, 62.6]]; plate(P.au, c, cock, [], 0.05); reveal(P.au, c, cock, -0.05, cock, 0.05); { const b = walls([[TX + 0.6, 0], [TX - 0.6, 0]])[0]; plate(P.au, b, cock.map(([s, z]): XY => [1.2 - s, z]).reverse(), [], 0.05) } }
  else { for (const a of [0, Math.PI / 4, -Math.PI / 4]) ribbon(P.dk, f, [q(a, -0.8), q(a, 0.8)], 0.12, -0.06, 0.06, true); turned(P.au, TX, 0, [[0.05, 62.3], [0.25, 62.6], [0, 62.95]], 4) }
}

/** The west portal between the buttresses: gable, stepped arch, mosaic, two apostles. */
function portal(P: Parts, hi: boolean) {
  const X0 = TX - TH - 1.05, f = walls([[X0, 3.3], [X0, -3.3]])[0], c = 3.3, zs = 4.5, sill = 2.15
  const gab: Contour = [[0, 0], [f.w, 0], [f.w, ZS], [c + 1.95, ZS], [c + 1.95, 6.42], [c, 10.6], [c - 1.95, 6.42], [c - 1.95, ZS], [0, ZS]], A = (w: number, rise: number): Contour => pointed(c, w, sill, zs, rise, hi ? 6 : 3)
  for (const g of [walls([[X0 + 1.1, 3.3], [X0, 3.3]])[0], walls([[X0, -3.3], [X0 + 1.1, -3.3]])[0]]) { plain(P.br, g, 0, ZS) }
  const ring: XY[] = [[X0 + 1.1, 3.3], [X0, 3.3], [X0, -3.3], [X0 + 1.1, -3.3]]
  moulding(P.cu, ring, false, [[0.14, 0], [0.14, 2.1]], false, (i) => i !== 1); moulding(P.st, ring, false, [[0.14, 2.1], [0.14, 2.16], [0, 2.3]], false, (i) => i !== 1)
  for (const [a, b] of [[0, c - 1.61], [c + 1.61, f.w]]) { bar(P.cu, f, [a, 0], [b, 0], 2.1, 0, 0.14); bar(P.st, f, [a, 2.1], [b, 2.1], 0.14, 0, 0.16); bar(P.st, f, [a ? a : b - 0.5, 4.32], [a ? a + 0.5 : b, 4.32], 0.2, -0.02, 0.1) }
  moulding(P.st, ring, false, [[0, ZS], [0.16, ZS + 0.1], [0.16, ZS + 0.22], [-0.3, ZS + 0.5]], false, (i) => i !== 1); for (const [a, b] of [[-0.17, 1.24], [f.w - 1.24, f.w + 0.17]]) { bar(P.st, f, [a, ZS + 0.02], [b, ZS + 0.02], 0.26, -0.9, 0.16); quad(P.st, f.at(a, ZS + 0.28, 0.16), f.at(b, ZS + 0.28, 0.16), f.at(b, ZS + 0.5, -0.2), f.at(a, ZS + 0.5, -0.2)); tri(P.st, f.at(b, ZS + 0.28, 0.16), f.at(b, ZS + 0.28, -0.2), f.at(b, ZS + 0.5, -0.2)); tri(P.st, f.at(a, ZS + 0.28, -0.2), f.at(a, ZS + 0.28, 0.16), f.at(a, ZS + 0.5, -0.2)); quad(P.st, f.at(b, ZS + 0.28, -0.2), f.at(a, ZS + 0.28, -0.2), f.at(a, ZS + 0.5, -0.2), f.at(b, ZS + 0.5, -0.2)) }
  if (hi) {
    const n = 5, dw = (3.36 - 2.44) / n; let e = 0; const o0 = A(3.36, 1.9); plate(P.br, f, gab, [o0])
    for (let i = 0; i < n; i++) { const a = A(3.36 - dw * i, 1.9 - i * 0.05), b = A(3.36 - dw * (i + 1), 1.9 - (i + 1) * 0.05); reveal(P.br, f, a, e, a, e - 0.36); e -= 0.36; plate(i === n - 1 ? P.st : P.br, f, a, [b], e)
      for (const s of [-1, 1]) { const w = (3.36 - dw * i) / 2; bar(P.st, f, s < 0 ? [c - w - 0.02, 4.34] : [c + w - 0.16, 4.34], s < 0 ? [c - w + 0.16, 4.34] : [c + w + 0.02, 4.34], 0.18, e - 0.02, e + 0.3) } }
    // stone frame, door and the mosaic of the lamb
    const fr = A(2.44, 1.65), D = e - 0.16; reveal(P.st, f, fr, e, fr, D)
    const arcTop = (w: number, z: number, h: number, m: number): XY[] => Array.from({ length: m + 1 }, (_, k): XY => { const t = 1 - (2 * k) / m; return [c + w * t, z + h * (1 - t * t)] })
    const door: Contour = [[c - 0.98, sill], [c + 0.98, sill], ...arcTop(0.98, 4.5, 0.32, 6)], ty: Contour = [...arcTop(0.98, 4.8, 0.22, 4).reverse(), ...pointed(c, 1.96, 4.8, 4.82, 1.0, 5).slice(2)]
    const tym = ty.filter((v, k) => { const w = ty[(k + 1) % ty.length]; return Math.hypot(v[0] - w[0], v[1] - w[1]) > 0.03 })
    plate(P.st, f, fr, [door, tym], D); reveal(P.st, f, door, D, door, D - 0.2); plate(P.dk, f, door, [], D - 0.2); reveal(P.dk, f, tym, D, tym, D - 0.08); plate(P.cu, f, tym, [], D - 0.08)
    const disc = (r: number, m: number): Contour => Array.from({ length: m }, (_, k): XY => { const a = (k / m) * 2 * Math.PI; return [c + r * Math.cos(a), 5.37 + r * Math.sin(a)] })
    for (const [p, r, d] of [[P.dk, 0.35, 0.0], [P.st, 0.27, 0.07], [P.gl, 0.19, 0.13]] as [Part, number, number][]) { if (p === P.gl) { const lamb: Contour = [[c - 0.15, 5.27], [c + 0.13, 5.27], [c + 0.14, 5.4], [c - 0.02, 5.42], [c - 0.06, 5.5], [c - 0.15, 5.48], [c - 0.11, 5.38]]; plate(P.br, f, lamb, [], D + 0.12); reveal(P.br, f, lamb, D, lamb, D + 0.12) } else { fill(p, f, disc(r, 16), D - 0.08 + d + 0.06); reveal(p, f, disc(r, 16), D - 0.08, disc(r, 16), D - 0.08 + d + 0.06) } }
    for (const s of [-1, 1]) for (const [x0, x1] of [[0.08, 0.9]]) for (const [z0, z1] of [[2.45, 2.95], [3.1, 3.6], [3.72, 4.35]]) { const a = c + (s < 0 ? -x1 : x0), b = c + (s < 0 ? -x0 : x1), r = rect(a, b, z0, z1); ribbon(P.cu, f, [...r, r[0]], 0.06, D - 0.21, D - 0.13) }
    ribbon(P.cu, f, [[c, sill + 0.02], [c, 4.78]], 0.09, D - 0.21, D - 0.1)
    ribbon(P.cu, f, [[c - 1.95, 4.53], ...archLine(c, 1.95, 4.6, 2.15, 7), [c + 1.95, 4.53]], 0.15, -0.02, 0.1)
    // trefoil relief with roses
    const tre: Contour = Array.from({ length: 24 }, (_, k): XY => { const a = (k / 24) * 2 * Math.PI + Math.PI / 2, r = 0.44 + 0.2 * Math.cos(3 * (a - Math.PI / 2)); return [c + r * Math.cos(a), 8.15 + r * Math.sin(a)] }), tin = tre.map(([s, z]): XY => [c + (s - c) * 0.82, 8.15 + (z - 8.15) * 0.82])
    plate(P.st, f, tre, [tin], 0.14); reveal(P.st, f, tre, 0, tre, 0.14); reveal(P.st, f, tin, 0.14, tin, 0.06); plate(P.cu, f, tin, [], 0.065)
    for (const [s, z, r] of [[0, 8.55, 0.13], [-0.34, 7.96, 0.13], [0.34, 7.96, 0.13], [0, 8.15, 0.17]]) { const o: Contour = Array.from({ length: 7 }, (_, k): XY => [c + s + r * Math.cos((k / 7) * 6.283), z + r * Math.sin((k / 7) * 6.283)]), t = f.at(c + s, z, 0.24); o.forEach((v, k) => tri(P.st, f.at(...v, 0), f.at(...o[(k + 1) % 7], 0), t)) }
  } else { plate(P.br, f, gab, [A(3.36, 1.9)]); const o = A(3.36, 1.9), i = A(2.2, 1.55); reveal(P.br, f, o, 0, i, -1.2); fill(P.st, f, [[c - 1.1, 4.4], [c + 1.1, 4.4], ...i.slice(2)], -1.2); fill(P.dk, f, rect(c - 1.1, c + 1.1, sill, 4.4), -1.2) }
  // gable: stone coping, dark metal roof back to the tower wall
  gableCoping(P.st, f, c, 2.05, 6.2, 10.6, 0.16, 0.14); gableRoof(P.cu, X0 - 0.05, X0 + 1.2, -2.15, 2.15, 6.2, 10.65, 'x', 0.1)
  { const t = X0 - 0.05; turned(P.st, t, 0, hi ? [[0.14, 10.5], [0.1, 10.9], [0.06, 11.0], [0.06, 11.3]] : [[0.12, 10.5], [0.05, 11.3]], hi ? 6 : 3); const v = walls([[t, 0.5], [t, -0.5]])[0]; if (hi) { beam(P.dk, v, [0.42, 11.2], [0.58, 11.2], 0.75, -0.08, 0.08); beam(P.dk, v, [0.16, 11.5], [0.84, 11.5], 0.1, -0.1, 0.1); beam(P.dk, walls([[t - 0.34, 0], [t + 0.34, 0]])[0], [0, 11.505], [0.68, 11.505], 0.09, -0.045, 0.045) } }
  for (const s of [-1, 1]) {
    const y = s * 2.47, xc = X0 - 0.4, v = walls([[X0 - 0.72, y + 0.46], [X0 - 0.72, y - 0.46]])[0]
    if (hi) { turned(P.st, xc, y, [[0, 2.6], [0.12, 2.72], [0.2, 2.95], [0.36, 3.12], [0.36, 3.22], [0.22, 3.34]], 8); turned(P.br, xc, y, [[0.19, 3.3], [0.19, 3.86]], 10); turned(P.st, xc, y, [[0.2, 3.84], [0.34, 4.05], [0.4, 4.08], [0.4, 4.2], [0, 4.21]], 8) } else turned(P.st, xc, y, [[0, 2.6], [0.24, 3.1], [0.24, 3.8], [0.42, 4.1], [0, 4.21]], 4)
    if (hi) box(P.st, xc, X0 + 0.05, y - 0.22, y + 0.22, 2.95, 3.25); box(P.st, xc, X0 + 0.05, y - 0.22, y + 0.22, 3.98, 4.16)
    figure(P.st, xc, y, 4.2, 1.8, s, s > 0, hi)
    // canopy: niche arch under a steep gablet
    const g: Contour = [[0, 6.02], [0.92, 6.02], [0.92, 6.38], [0.46, 7.4], [0, 6.38]]
    if (hi) { const o: Contour = [[0.18, 6.02], [0.74, 6.02], [0.74, 6.28], [0.66, 6.42], [0.62, 6.6], [0.46, 6.74], [0.3, 6.6], [0.26, 6.42], [0.18, 6.28]]
      const out: Contour = [[0, 6.02], ...([o[0], ...o.slice(2).reverse()] as Contour), [0.74, 6.02], [0.92, 6.02], [0.92, 6.38], [0.46, 7.4], [0, 6.38]]; plate(P.st, v, out.filter((p, k) => { const w = out[(k + 1) % out.length]; return Math.hypot(p[0] - w[0], p[1] - w[1]) > 0.01 })); for (let k = 1; k < o.length; k++) { const a = o[k], b = o[(k + 1) % o.length]; quad(P.st, v.at(...b, 0), v.at(...b, -0.72), v.at(...a, -0.72), v.at(...a, 0)) }
      fill(P.st, v, [o[0], o[1], o[2], o[3], o[4], o[5], o[6], o[7], o[8]], -0.68) } else { plate(P.st, v, g) }
    for (const [a, b] of [[0, 1], [1, 2], [4, 0]].filter((_, k) => k > 0 || !hi)) { const p = g[a], q = g[b]; quad(P.st, v.at(...p, 0), v.at(...p, -0.76), v.at(...q, -0.76), v.at(...q, 0)) }
    if (hi) for (const [a, b] of [[0, 0.18], [0.74, 0.92]]) quad(P.st, v.at(a, 6.02, 0), v.at(a, 6.02, -0.76), v.at(b, 6.02, -0.76), v.at(b, 6.02, 0))
    gableRoof(P.dk, X0 - 0.8, X0 + 0.3, y - 0.55, y + 0.55, 6.25, 7.42, 'x', 0.09); turned(P.dk, X0 - 0.55, y, hi ? [[0.05, 7.4], [0.05, 7.62], [0.15, 7.75], [0.17, 7.85], [0.07, 7.95], [0.1, 8.02], [0, 8.12]] : [[0.1, 7.4], [0, 8.1]], hi ? 6 : 3)
  }
  // the broad steps
  for (let i = 0; i < 5; i++) if (hi || i % 2 === 0) box(P.cu, X0 - 0.35 * (i + 1) - 0.1, X0 + (i ? 0.05 : 2), i ? -1.75 - i * 0.42 : -1.55, i ? 1.75 + i * 0.42 : 1.55, 0, 2.22 - i * 0.175)
  for (const s of [-1, 1]) if (hi) { const r = walls([[X0 - 2.1, s * 2.0], [X0 - 0.15, s * 2.0]])[0]; ribbon(P.dk, r, [[0.1, 2.15], [1.8, 3.05]], 0.07, -0.04, 0.04, true); for (const [q, z, t] of [[0.15, 1.2, 2.17], [1.75, 1.95, 3.0]]) beam(P.dk, r, [q - 0.035, z], [q + 0.035, z], t - z, -0.035, 0.035) }
}

function build(hi: boolean) {
  const P: Parts = { br: new Part(), st: new Part(), dk: new Part(), cu: new Part(), gl: new Part(), au: new Part() }
  for (const q of [0, 1, -1]) arm(P, q, hi)
  nave(P, hi); roofs(P, hi); annex(P, 1, hi); annex(P, -1, hi); tower(P, hi)
  if (hi) turned(P.dk, 8.4, 7.1, [[0.16, 9.4], [0.16, 18.6], [0, 18.62]], 8) // the flue of 2024 on the north side
  return [
    { part: P.br, material: finish('red-brick', 0xb27e63) },
    { part: P.st, material: finish('sandstone', 0xd8ccb0) },
    { part: P.dk, material: finish('dark-tile', 0x494b50) },
    { part: P.cu, material: finish('brown-copper', 0x766a5f) },
    { part: P.gl, material: { ...PALETTE.window, color: 0x4a5863 } },
    { part: P.au, material: finish('gold', 0xe8bf5a, 0.25, 1) },
  ]
}

if (import.meta.main) {
  const only = process.env.ONLY, draft = !!process.env.DRAFT
  for (const [hi, file, maxTris, maxBytes] of [[false, `${ID}.glb`, 6400, 239.5e3], [true, `${ID}.detail.glb`, 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.2 : 0.3), b0 = writeGlb(ID, parts).length
    if (!draft) closeUp(parts, roomFor(n(), maxTris, b0, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' } as never); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'drawn,', gone, 'hidden ones out )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
