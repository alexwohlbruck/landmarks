/**
 * Fenway Park, Boston (1912, James E. McLaughlin) — original procedural
 * geometry, CC0-1.0.
 * bun generators/bos-fenway-park.ts → models/bos-fenway-park.glb (the map's
 * model) and models/bos-fenway-park.detail.glb (the same plan and heights
 * with steps, columns, lattice and lettering).
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor, y = 0 at
 * the field. Bearing 0: the plan is drawn north-up. Anchor = the centroid
 * of OSM relation/11188464 (leisure=stadium), -71.0972720, 42.3464607.
 *
 * Rebuilt in December 2026. The first model had the field 12–20 m too wide,
 * a roof over every stand, green towers and one board in the wrong place;
 * all of these were read again from the lidar and the orthophoto.
 *
 * Measured, from USGS 3DEP lidar MA_CentralEastern_1_2021 (2021, 1 m grid;
 * field = ground_min + 1.9) and the NAIP orthophoto: the front row, the deck
 * edges, the back walls and roof edges (table ST), and the heights: club
 * fascia 10.9–12.3, pavilion fascia 14.9–16.5, top row 21, roof 25, press
 * block 28–30.7, right-field deck 11.5–15.6, bleachers 5.3–13.3 (centre)
 * and 2–13.3 (right), Monster top 11.35, its seats 12.3–14.1, brick lift
 * tower 30.6, seven light towers 39.4–41.4, boards 17–29.2 (centre),
 * 16.4–22.6 (left centre), 17.5–23.4 (right centre), 17.6–23.6 (right
 * roof). The mint roof covers the third-base side from N 40 to the press
 * block and the first-base side from there to E 33.4 at its front edge and
 * E 37 at the street; the left-field end and right field are uncovered. The
 * press block between is separate, with a grey and white roof.
 * Published: the Monster 37 ft (11.3 m); the lone red seat is section 42,
 * row 37, seat 21.
 *
 * What shows which year (Wikimedia Commons photos, all EVIDENCE):
 *  - whole plan from the air: "Fenway Park, Boston MA.jpg" (RoastedGarlic2018,
 *    CC BY-SA 4.0, 25 June 2018), checked against JFK91726's view of 26 July
 *    2023 (CC BY-SA 4.0);
 *  - seats, decks, boards, FENWAY PARK over the press box, the pennant row,
 *    the dugout roofs' lettering, the row of numbers over right field: "View of Fenway Park from the press box in July 2022.jpg" and
 *    "View of Fenway Park from the top of the Green Monster.jpg"
 *    (Gatorfan252525, CC BY-SA 4.0, 2022); the numbers' red on white discs:
 *    "Fenwayparkretnumbers.jpg" (Cpharding618, CC BY-SA 3.0, 2008).
 *    Their ORDER (9 4 1 8 27 6 14 45 26 34 42) is not legible in the 2022
 *    photos: it is the order of retirement, INFERRED (in 2008 they hung by
 *    size; the club announced in 2011 that it might change back);
 *  - back of the centre-field board (FENWAY PARK / HOME OF THE / BOSTON RED
 *    SOX, two pairs of socks), Lansdowne Street: "Fenway Park - Lansdowne
 *    Street (54954428668).jpg" (ajay_suresh, CC BY 4.0, 6 November 2025);
 *  - Jersey Street, Gate D, Gate B, Van Ness Street with the numbers 6 14 45
 *    26 34 42: "Fenway Park - Boston 01.jpg" to "10.jpg" (Farragutful,
 *    CC BY-SA 4.0, summer 2025); the stone panel close up: "Fenway Park
 *    exterior, April 12, 2018 (39613672440).jpg" (Daniel Hartwig, CC BY 2.0);
 *  - the scoreboard: "Green Monster.jpg" (Aidan Siegel, CC BY-SA 3.0, 2006);
 *  - the red seat: 'Fenway Parks "Lone Red Seat" (2630316084).jpg' (David,
 *    CC BY 2.0, 2008); blue wooden seats: "Fenway Grandstands.jpg" (Aidan
 *    Siegel, CC BY-SA 3.0); night: "Fenway Park 20-April-2021.jpg"
 *    (Dmoore5556, CC BY-SA 4.0).
 *
 * Estimated: the rows (fewer and deeper than real), the aisles' places (even
 * 9 m bays), the blue grandstand's slope under the deck, column spacing in
 * places, vomitories (seen in 2022, placed by eye), the scoreboard's height
 * on the wall (raised about 1.5 m, since the map's ground rises there), the
 * Jersey Street pavilion's place along the wall, window sizes, roof plant,
 * lamp counts, the poles' heights, Fenway Farms' beds. The scoreboard's
 * slots are left empty; its lettering is simplified and no team is named
 * but BOSTON.
 * Plain on purpose: hanging player and championship banners and the pennant
 * row carry colours only.
 *
 * Left out: the field, bullpen mounds, every sponsor's sign (the frames on
 * the centre board and the Monster stay without them), the WELCOME TO FENWAY
 * PARK banner at Gate D, the numbers hidden by a tree on Van Ness Street, the
 * statues, the CITGO sign, people. No lettering in the seats: none is seen in
 * the 2022, 2023 and 2025 photos.
 * Six materials: the foul poles are pale, not yellow, for want of a seventh.
 *
 * Elevation 0. The streets are 1–4 m above the field on the west and north,
 * so doors there have raised heads and stand partly in the drawn ground.
 * Night: glazing, boards and lamp lenses glow; the lamp banks and the sign
 * over the press box are floodlit.
 */
import { Part, type V3, type MaterialSpec, cross, sub, writeGlb } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { capPoly, ccw, offset, save, type XY } from './atl-tech-tower'

const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const mix = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const at3 = (p: XY, z: number): V3 => [p[0], p[1], z]
const unit = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** A convex face, wound towards `want`; repeated corners are dropped. */
export function face(p: Part, pts: V3[], want: V3) {
  const u = pts.filter((a, i) => { const b = pts[(i + 1) % pts.length]; return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-3 })
  if (u.length < 3) return
  let n = cross(sub(u[1], u[0]), sub(u[2], u[0]))
  if (u.length > 3 && Math.hypot(...n) < 1e-6) n = cross(sub(u[2], u[0]), sub(u[3], u[0]))
  const q = n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0 ? [...u].reverse() : u
  for (let i = 1; i < q.length - 1; i++) {
    const c = cross(sub(q[i], q[0]), sub(q[i + 1], q[0]))
    if (Math.hypot(...c) > 1e-5) p.tri(q[0], q[i], q[i + 1])
  }
}
/** A closed block over any plan ring; `top` null leaves it open. */
export function block(p: Part, ring: XY[], z0: number, z1: number, top: Part | null = p, bottom = false) {
  const r = ccw(ring)
  p.loft([r.map((q) => at3(q, z0)), r.map((q) => at3(q, z1))])
  if (top) capPoly(top, r, z1, true)
  if (bottom) capPoly(p, r, z0, false)
}
/** A parapet: a closed wall of thickness t round the inside of a ring. */
export function parapet(p: Part, ring: XY[], z0: number, z1: number, t = 0.35, skip: number[] = []) {
  const r = ccw(ring), n = r.length, inn = offset(r, -t)
  for (let i = 0; i < n; i++) {
    if (skip.includes(i)) continue
    const j = (i + 1) % n
    block(p, [r[i], r[j], inn[j], inn[i]], z0, z1)
  }
}
/** A box about c, its long side (half a) along `dir`, half b across. */
export function obox(p: Part, c: XY, dir: XY, a: number, b: number, z0: number, z1: number, top: Part | null = p, bottom = true) {
  const u = unit(dir), v: XY = [-u[1], u[0]]
  const k = (s: number, t: number): XY => [c[0] + u[0] * s + v[0] * t, c[1] + u[1] * s + v[1] * t]
  block(p, [k(-a, -b), k(a, -b), k(a, b), k(-a, b)], z0, z1, top, bottom)
}
/** A bar between two points in space: thin ones three-sided, shaded round. */
export function bar(p: Part, a: V3, b: V3, w: number, h = w, ends = false) {
  const d = sub(b, a), l = Math.hypot(...d), t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const s: V3 = Math.abs(t[2]) > 0.95 ? [1, 0, 0] : (() => { const m = Math.hypot(t[0], t[1]); return [-t[1] / m, t[0] / m, 0] as V3 })()
  const r = cross(t, s), n = w <= 0.2 && h <= 0.2 ? 3 : 4
  const C = Array.from({ length: n }, (_, i) => { const g = (i + 0.5) / n * 2 * Math.PI, m = n === 3 ? 0.62 : Math.SQRT1_2; return [Math.cos(g) * m * w, Math.sin(g) * m * h] })
  const k = (q: V3, i: number): V3 => [0, 1, 2].map((e) => q[e] + s[e] * C[i][0] + r[e] * C[i][1]) as V3
  const N = C.map(([x, y]) => { const m = Math.hypot(x, y); return [0, 1, 2].map((e) => (s[e] * x + r[e] * y) / m) as V3 })
  const z = [0, 0]
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    p.tri(k(a, i), k(a, j), k(b, j), z, z, z, [N[i], N[j], N[j]]); p.tri(k(a, i), k(b, j), k(b, i), z, z, z, [N[i], N[j], N[i]])
  }
  if (ends) { face(p, C.map((_, i) => k(a, i)), [-t[0], -t[1], -t[2]]); face(p, C.map((_, i) => k(b, i)), t) }
}

// ── Signs: a flat frame on a wall, lettering, plates ──
/** (u right, v up, w out) → metres. */
export type Frame = (u: number, v: number, w: number) => V3
/** A wall frame: origin at plan point `o` and height z, `right` as the reader sees it, facing the reader. */
export const wallFrame = (o: XY, z: number, right: XY): Frame => { const r = unit(right); return (u, v, w) => [o[0] + r[0] * u + r[1] * w, o[1] + r[1] * u - r[0] * w, z + v] }
/** A frame lying on a flat roof: `right` as the reader sees it. */
export const roofFrame = (o: XY, z: number, right: XY): Frame => { const r = unit(right); return (u, v, w) => [o[0] + r[0] * u - r[1] * v, o[1] + r[1] * u + r[0] * v, z + w] }
export const shift = (f: Frame, w0: number): Frame => (u, v, w) => f(u, v, w + w0)
/** Glazing: drawn as a single face ahead of its frame, without edges. */
export const PANES = new WeakSet<Part>()
/** A flat plate from w0 to w1 over a simple outline. */
export function plate(p: Part, f: Frame, outline: Pt[], w0: number, w1: number, flat0 = PANES.has(p) || w1 - w0 < 0.085) {
  const o = ccw(outline), flat = new Part()
  capPoly(flat, o, 0, true)
  const front = sub(f(0, 0, 1), f(0, 0, 0))
  for (let i = 0; i < flat.pos.length; i += 9) {
    const g = [0, 3, 6].map((k) => f(flat.pos[i + k], -flat.pos[i + k + 2], w1))
    face(p, g, front)
  }
  if (!flat0) o.forEach((a, i) => { const b = o[(i + 1) % o.length], m = sub(f(b[1] - a[1], a[0] - b[0], 0), f(0, 0, 0)); face(p, [f(a[0], a[1], w0), f(b[0], b[1], w0), f(b[0], b[1], w1), f(a[0], a[1], w1)], m) })
}
export const rect = (u0: number, u1: number, v0: number, v1: number): Pt[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
/** A plain sans drawn as centre lines in a box 1 high: [width, lines]. Used where the real sign is a plain sans. */
export const GLYPH: Record<string, [number, number[][]]> = {
  A: [0.72, [[0, 0, 0.36, 1, 0.72, 0], [0.13, 0.34, 0.59, 0.34]]], B: [0.6, [[0, 0, 0, 1, 0.42, 1, 0.56, 0.88, 0.56, 0.64, 0.42, 0.53, 0, 0.53], [0.42, 0.53, 0.6, 0.4, 0.6, 0.13, 0.44, 0, 0, 0]]],
  C: [0.62, [[0.62, 0.82, 0.46, 1, 0.16, 1, 0, 0.82, 0, 0.18, 0.16, 0, 0.46, 0, 0.62, 0.18]]], D: [0.62, [[0, 0, 0, 1, 0.42, 1, 0.62, 0.8, 0.62, 0.2, 0.42, 0, 0, 0]]],
  E: [0.52, [[0.52, 1, 0, 1, 0, 0, 0.52, 0], [0, 0.52, 0.42, 0.52]]], F: [0.52, [[0.52, 1, 0, 1, 0, 0], [0, 0.5, 0.42, 0.5]]],
  G: [0.64, [[0.62, 0.84, 0.46, 1, 0.16, 1, 0, 0.82, 0, 0.18, 0.16, 0, 0.48, 0, 0.64, 0.16, 0.64, 0.46, 0.36, 0.46]]], H: [0.62, [[0, 0, 0, 1], [0.62, 0, 0.62, 1], [0, 0.52, 0.62, 0.52]]],
  I: [0.04, [[0.02, 0, 0.02, 1]]], K: [0.6, [[0, 0, 0, 1], [0.58, 1, 0, 0.42], [0.2, 0.62, 0.6, 0]]], L: [0.5, [[0, 1, 0, 0, 0.5, 0]]], M: [0.76, [[0, 0, 0, 1, 0.38, 0.3, 0.76, 1, 0.76, 0]]],
  N: [0.64, [[0, 0, 0, 1], [0.03, 1, 0.61, 0], [0.64, 0, 0.64, 1]]], O: [0.66, [[0.17, 0, 0, 0.18, 0, 0.82, 0.17, 1, 0.49, 1, 0.66, 0.82, 0.66, 0.18, 0.49, 0, 0.17, 0]]], P: [0.56, [[0, 0, 0, 1, 0.42, 1, 0.56, 0.86, 0.56, 0.6, 0.42, 0.46, 0, 0.46]]],
  R: [0.6, [[0, 0, 0, 1, 0.42, 1, 0.56, 0.86, 0.56, 0.62, 0.42, 0.48, 0, 0.48], [0.3, 0.48, 0.6, 0]]], S: [0.58, [[0.56, 0.84, 0.42, 1, 0.16, 1, 0.02, 0.86, 0.02, 0.66, 0.16, 0.54, 0.42, 0.47, 0.56, 0.35, 0.56, 0.14, 0.42, 0, 0.14, 0, 0, 0.16]]],
  T: [0.6, [[0, 1, 0.6, 1], [0.3, 1, 0.3, 0]]], U: [0.62, [[0, 1, 0, 0.18, 0.16, 0, 0.46, 0, 0.62, 0.18, 0.62, 1]]], W: [0.94, [[0, 1, 0.22, 0, 0.47, 0.86, 0.72, 0, 0.94, 1]]], X: [0.62, [[0, 0, 0.62, 1], [0, 1, 0.62, 0]]], Y: [0.66, [[0, 1, 0.33, 0.5, 0.66, 1], [0.33, 0.5, 0.33, 0]]],
  1: [0.24, [[0, 0.78, 0.13, 0.95], [0.16, 1, 0.16, 0]]], 2: [0.54, [[0, 0.8, 0.14, 1, 0.4, 1, 0.54, 0.84, 0.54, 0.62, 0, 0, 0.54, 0]]], 3: [0.54, [[0, 0.98, 0.52, 1, 0.24, 0.6, 0.44, 0.56, 0.54, 0.4, 0.54, 0.16, 0.4, 0, 0.12, 0, 0, 0.16]]],
  4: [0.58, [[0.42, 0, 0.42, 1], [0.38, 1, 0, 0.3, 0.58, 0.3]]], 5: [0.54, [[0.5, 1, 0.06, 1, 0.02, 0.54, 0.38, 0.6, 0.54, 0.44, 0.54, 0.16, 0.4, 0, 0.12, 0, 0, 0.14]]], 6: [0.54, [[0.5, 0.88, 0.38, 1, 0.14, 1, 0, 0.84, 0, 0.16, 0.14, 0, 0.4, 0, 0.54, 0.16, 0.54, 0.42, 0.4, 0.56, 0, 0.5]]],
  7: [0.54, [[0, 1, 0.54, 1, 0.18, 0]]], 8: [0.54, [[0.14, 0.53, 0.02, 0.66, 0.02, 0.86, 0.14, 1, 0.4, 1, 0.52, 0.86, 0.52, 0.66, 0.4, 0.53, 0.14, 0.53, 0, 0.38, 0, 0.14, 0.14, 0, 0.4, 0, 0.54, 0.14, 0.54, 0.38, 0.4, 0.53]]],
  9: [0.54, [[0.04, 0.12, 0.16, 0, 0.4, 0, 0.54, 0.16, 0.54, 0.84, 0.4, 1, 0.14, 1, 0, 0.84, 0, 0.58, 0.14, 0.44, 0.54, 0.5]]], 0: [0.54, [[0.14, 0, 0, 0.16, 0, 0.84, 0.14, 1, 0.4, 1, 0.54, 0.84, 0.54, 0.16, 0.4, 0, 0.14, 0]]], '-': [0.4, [[0, 0.5, 0.4, 0.5]]], '&': [0.62, [[0.62, 0, 0.1, 0.72, 0.12, 0.92, 0.26, 1, 0.42, 0.9, 0.4, 0.7, 0.04, 0.36, 0.02, 0.14, 0.16, 0, 0.36, 0.02, 0.6, 0.4]]],
}
/** The width of a word at height h. */
export const wordWidth = (s: string, h: number, gap: number, sx = 1) => [...s].reduce((w, c) => w + (c === ' ' ? 0.42 : GLYPH[c][0]) * h * sx + gap * h, -gap * h)
export type TextOpt = { h: number; sw: number; gap?: number; sx?: number; depth?: number; serif?: boolean; align?: 'left' | 'mid'; flat?: boolean }
/** Solid letters on a frame; (u, v) is the baseline's left end or middle. */
export function text(p: Part, f: Frame, s: string, u: number, v: number, o: TextOpt) {
  const gap = o.gap ?? 0.28, sx = o.sx ?? 1, pen = new Pen()
  let x = o.align === 'left' ? u : u - wordWidth(s, o.h, gap, sx) / 2
  for (const c of s) {
    if (c === ' ') { x += (0.42 * sx + gap) * o.h; continue }
    const [w, lines] = GLYPH[c]
    for (const l of lines) { const path: Pt[] = []; for (let i = 0; i < l.length; i += 2) path.push([x + l[i] * o.h * sx, v + l[i + 1] * o.h]); pen.paths.push(path) }
    if (o.serif) { // the flared feet and heads of the club's lettering, as short bars at the free ends of the stems
      const t = o.sw * 0.95
      for (const l of lines) for (const e of [0, l.length - 2]) {
        const ex = l[e], ey = l[e + 1]
        if ((ey === 0 || ey === 1) && 'AFHIKMNPRTXY'.includes(c)) pen.paths.push([[x + ex * o.h * sx - t, v + (ey ? o.h : 0)], [x + ex * o.h * sx + t, v + (ey ? o.h : 0)]])
      }
    }
    x += (w * sx + gap) * o.h
  }
  if (!o.flat) { strokes(p, pen.paths, { width: o.sw, depth: o.depth ?? 0.1, place: f }); return }
  // small letters and the pale rims under two-coloured ones: the front only
  const q = new Part(), n = sub(f(0, 0, 1), f(0, 0, 0))
  strokes(q, pen.paths, { width: o.sw, depth: o.depth ?? 0.1, place: f })
  for (let i = 0; i < q.pos.length; i += 9) if (q.nrm[i] * n[0] - q.nrm[i + 2] * n[1] + q.nrm[i + 1] * n[2] > 0.9) { p.pos.push(...q.pos.slice(i, i + 9)); p.nrm.push(...q.nrm.slice(i, i + 9)); p.uv.push(0, 0, 0, 0, 0, 0) }
}
// The pair of socks, traced from the back of the centre-field board (d. 6 Nov 2025), 1 unit = its height.
const K = (pts: number[][]): Pt[] => pts.map(([x, y]) => [(x - 322) / 208, (600 - y) / 208])
const SOCK_BACK = K([[296, 392], [334, 398], [342, 440], [349, 488], [374, 518], [408, 543], [414, 577], [395, 586], [358, 574], [322, 545], [308, 480], [318, 430]])
const SOCK_FRONT = K([[281, 398], [328, 408], [326, 442], [316, 482], [322, 520], [349, 566], [350, 599], [316, 600], [283, 565], [242, 536], [231, 510], [246, 468], [271, 428]])
const TOES = [K([[383, 552], [406, 543], [413, 577], [394, 585], [381, 580]]), K([[316, 572], [347, 565], [350, 599], [316, 600], [309, 592]]), K([[236, 494], [262, 506], [262, 540], [242, 536], [231, 510]])]
function socks(red: Part, white: Part, f: Frame, u: number, v: number, h: number) {
  const s = (pts: Pt[], g = 0): Pt[] => (g ? offset(ccw(pts) as XY[], g) : pts).map(([a, b]) => [u + a * h, v + b * h] as Pt)
  plate(white, f, s(SOCK_BACK, 0.035), 0, 0.07); plate(white, f, s(SOCK_FRONT, 0.035), 0, 0.14)
  plate(red, f, s(SOCK_BACK), 0.07, 0.21); plate(red, f, s(SOCK_FRONT), 0.14, 0.29)
  TOES.forEach((t, i) => plate(white, f, s(t), i ? 0.29 : 0.21, i ? 0.36 : 0.28))
}

// ── The main stand: one table of stations, from the Monster round home to the right-field corner ──
// F front row, D front edge of the upper deck, R roof's front edge, B back wall, zD the lower bowl's height under D.
type Sta = { F: XY; D: XY; R: XY; B: XY; zD: number }
const ST: Sta[] = ([
  [[-41.6, 68.9], [-41.4, 68.8], [-46.5, 70.0], [-54, 71.5], 4.2], // 0 at the Monster
  [[-42, 60], [-42.9, 60.4], [-49.5, 64.5], [-60, 66], 4.2],
  [[-42, 45], [-53.5, 46], [-58.5, 49.8], [-68, 55.5], 3.9],
  [[-42.3, 37], [-59.2, 39.8], [-62.6, 41.4], [-72, 49], 3.6], // 3 the roof begins
  [[-44, 28.5], [-65.5, 31.5], [-69, 31.8], [-80.5, 38], 3.4],
  [[-51, 22], [-71.2, 24.3], [-75, 22.5], [-87.5, 27.5], 3.2],
  [[-54.5, 17], [-73.2, 15], [-76.3, 14.2], [-88.6, 15], 3.1],
  [[-56, 8], [-74.4, 7], [-77.3, 6.4], [-89.3, 6], 3.0],
  [[-56, -5], [-75.3, -5], [-78.2, -5], [-90, -6], 3.0],
  [[-56, -25], [-75.2, -29.5], [-78.6, -30], [-91.2, -31], 2.7], // 9 the press block begins
  [[-54, -32], [-70.5, -39.5], [-73, -41], [-84, -48], 2.5],
  [[-49.5, -37.5], [-64, -47.8], [-66.5, -50], [-75, -59], 2.4],
  [[-43.5, -40.6], [-55, -55.6], [-57, -58.5], [-63, -69.5], 2.5],
  [[-34, -41], [-43.7, -59.4], [-43.2, -64], [-43.7, -76], 2.8], // 13 the press block ends
  [[-19, -39.6], [-27, -59.6], [-27, -64], [-27, -76.3], 3.0],
  [[-3, -38], [-8, -57.6], [-8, -62.9], [-8, -76], 3.1],
  [[13, -32.6], [10, -54.7], [12, -60.4], [14.5, -73.7], 3.2],
  [[24, -27.6], [28, -49], [33.4, -55], [37, -65.7], 3.3], // 17 the roof ends (E 33.4 at its front, 37 at the street)
  [[31, -25.6], [37, -45.3], [40, -51], [47, -62.2], 3.4],
  [[52, -23.6], [57, -38.8], [60, -44], [67, -55], 3.6],
  [[64, -19.6], [75, -31.2], [78, -36], [88, -47.5], 3.7],
  [[71, -14], [83, -27], [87.5, -31.5], [104.3, -41.7], 3.7], // 21 the corner
  [[74, -8], [87, -16.5], [92.5, -19.5], [110, -28], 3.5],
  [[74.2, -3], [90.3, -7], [96, -7.6], [116.4, -9.6], 3.4],
  [[80, 1.2], [90.2, 3], [96, 4], [113, 6.6], 3.4],
] as [XY, XY, XY, XY, number][]).map(([F, D, R, B, zD]) => ({ F, D, R, B, zD }))
const PRESS0 = 9, PRESS1 = 13, ROOF0 = 3, ROOF1 = 17, CORNER = 21, END = ST.length - 1
const sta = (u: number): Sta => {
  const i = Math.min(END - 1, Math.floor(u + 1e-9)), t = u - i, a = ST[i], b = ST[i + 1]
  return { F: mix(a.F, b.F, t), D: mix(a.D, b.D, t), R: mix(a.R, b.R, t), B: mix(a.B, b.B, t), zD: lerp(a.zD, b.zD, t) }
}
/** A plan point d metres behind the deck's edge, towards the back wall. */
const back0 = (u: number, d: number): XY => { const s = ST[u], o = unit([s.B[0] - s.D[0], s.B[1] - s.D[1]]); return [s.D[0] + o[0] * d, s.D[1] + o[1] * d] }
const back = (u: number, d: number): XY => { const i = Math.min(END - 1, Math.floor(u + 1e-9)); return u - i < 1e-9 ? back0(i, d) : mix(back0(i, d), back0(i + 1, d), u - i) }
const depthOf = (u: number) => { const s = sta(u); return Math.hypot(s.B[0] - s.D[0], s.B[1] - s.D[1]) }

type Bay = { a: number; b: number; aisle: boolean; seat: number }
/** The bays: seat blocks about 8 m wide and aisles 1.1 m, all tiers cut at the same stations. */
function bays(detail: boolean): Bay[] {
  const out: Bay[] = []
  if (!detail) { for (let i = 0; i < END; i++) out.push({ a: i, b: i + 1, aisle: false, seat: i }); return out }
  const M = 40, len: number[] = [0]
  const mid = (u: number) => { const s = sta(u); return mix(s.F, s.D, 0.8) }
  for (let k = 1; k <= END * M; k++) { const p = mid((k - 1) / M), q = mid(k / M); len.push(len[k - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])) }
  const uAt = (l: number) => { let k = 1; while (k < len.length - 1 && len[k] < l) k++; return (k - 1 + (l - len[k - 1]) / (len[k] - len[k - 1])) / M }
  const total = len[len.length - 1], n = Math.round(total / 9)
  const cut: { u: number; aisle: boolean }[] = []
  for (let i = 1; i < n; i++) { const c = (total * i) / n; cut.push({ u: uAt(c - 0.55), aisle: true }, { u: uAt(c + 0.55), aisle: false }) }
  const at: { u: number; aisle: boolean }[] = [{ u: 0, aisle: false }]
  let on = false
  const all = [...cut.map((c) => ({ ...c, st: false })), ...ST.map((_, i) => ({ u: i, aisle: false, st: true }))].sort((x, y) => x.u - y.u)
  for (const c of all) { if (c.u <= 1e-6 || c.u >= END - 1e-6) continue; if (!c.st) on = c.aisle; if (c.u - at[at.length - 1].u < 0.004) { at[at.length - 1].aisle = on; continue } at.push({ u: c.u, aisle: on }) }
  let seat = 0
  at.forEach((c, i) => { if (c.aisle) seat++; out.push({ a: c.u, b: at[i + 1]?.u ?? END, aisle: c.aisle, seat }) })
  return out
}

function build(detail: boolean) {
  const red = new Part(), green = new Part(), mint = new Part(), white = new Part(), slate = new Part(), win = new Part(), lamp = new Part()
  PANES.add(win)
  const BAYS = bays(detail)
  let was = 0
  const mark = (name: string) => { const n = [red, green, mint, white, slate, win, lamp].reduce((a, p) => a + p.triangles, 0); if (process.env.DRAFT && detail) console.log(name, n - was); was = n }
  type Line = (u: number) => XY
  const inn = (b: Bay): V3 => { const m = (b.a + b.b) / 2, s = sta(m); const v = unit([s.F[0] - s.B[0], s.F[1] - s.B[1]]); return [v[0], v[1], 0] }
  const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
  /** A ribbon between two (line, height) pairs over one bay. */
  const rib = (p: Part, b: Bay, l0: Line, z0: (u: number) => number, l1: Line, z1: (u: number) => number, want: V3) =>
    face(p, [at3(l0(b.a), z0(b.a)), at3(l0(b.b), z0(b.b)), at3(l1(b.b), z1(b.b)), at3(l1(b.a), z1(b.a))], want)
  const k = (z: number) => () => z
  /** Steps from line(t=0) to line(t=1): risers and treads. */
  const steps = (p: Part, b: Bay, n: number, line: (t: number) => Line, z: (t: number) => (u: number) => number, first = true) => {
    if (!detail) { rib(p, b, line(0), z(0), line(1), z(1), UP); return }
    for (let i = 0; i < n; i++) {
      const q = p
      if (i || first) rib(q, b, line(i / n), z(i / n), line(i / n), z((i + 1) / n), inn(b))
      rib(q, b, line(i / n), z((i + 1) / n), line((i + 1) / n), z((i + 1) / n), UP)
    }
  }
  const tier = (b: Bay): 'left' | 'roof' | 'press' | 'right' | 'corner' => { const m = (b.a + b.b) / 2; return m < ROOF0 ? 'left' : m > PRESS0 && m < PRESS1 ? 'press' : m < ROOF1 ? 'roof' : m < CORNER ? 'right' : 'corner' }

  // Vomitories in the lower bowl, on the seat blocks where the 2022 photos show them.
  const VOM = new Set([8, 14, 17, 22, 24, 26, 28, 30, 32])
  const LOWN = 7
  let lastStation = -1
  for (const b of BAYS) {
    // flat runs (fascias, glass, decks, roof) are drawn once from station to station, only the seats bay by bay
    const st = Math.floor(b.a + 0.005), whole = st > lastStation ? { ...b, a: st, b: st + 1 } : null
    lastStation = st
    const shell = (p: Part, _: Bay, l0: Line, z0: (u: number) => number, l1: Line, z1: (u: number) => number, want: V3) => { if (whole) rib(p, whole, l0, z0, l1, z1, want) }
    const I = inn(b), O = neg(I), t = tier(b), A = b.aisle ? white : null
    // ── the lower bowl: padded wall, red field boxes, the walkway, red boxes, then the blue grandstand under the deck ──
    const low = (s: number): Line => (u) => { const q = sta(u); return mix(q.F, back(u, 1.4), s) }
    const zl = (s: number) => (u: number) => 1.15 + (sta(u).zD - 1.15) * Math.pow(s, 1.25)
    shell(green, b, low(0), k(0), low(0), k(1.15), I)
    if (detail) { // the wall's rolled top
      const f1: Line = (u) => mix(sta(u).F, sta(u).D, 0.012)
      shell(green, b, low(0), k(1.15), low(0), k(1.4), I); shell(green, b, low(0), k(1.4), f1, k(1.4), UP); shell(green, b, f1, k(1.4), f1, zl(1 / LOWN), O)
    }
    const first = b === BAYS.find((q) => q.seat === b.seat && !q.aisle)
    const vom = detail && VOM.has(b.seat) && !b.aisle && first && Math.hypot(...sub(at3(low(0.7)(b.a), 0), at3(low(0.7)(b.b), 0))) > 2.4
    if (vom) {
      const m0 = lerp(b.a, b.b, 0.32), m1 = lerp(b.a, b.b, 0.68), i0 = 4, i1 = 6
      for (const q of [{ ...b, b: m0 }, { ...b, a: m1 }]) steps(red, q, LOWN, low, zl, false)
      const h = { ...b, a: m0, b: m1 }, zf = (u: number) => zl(i0 / LOWN)(u) - 0.55
      for (let i = 0; i < LOWN; i++) {
        if (i >= i0 && i < i1) continue
        if (i && i !== i1) rib(red, h, low(i / LOWN), zl(i / LOWN), low(i / LOWN), zl((i + 1) / LOWN), I)
        rib(red, h, low(i / LOWN), zl((i + 1) / LOWN), low((i + 1) / LOWN), zl((i + 1) / LOWN), UP)
      }
      // the opening: a dark well with green walls and rails on three sides
      rib(slate, h, low(i0 / LOWN), zf, low(i1 / LOWN), zf, UP)
      rib(green, h, low(i0 / LOWN), zf, low(i0 / LOWN), zl(i0 / LOWN), O)
      const rim = (u: number) => zl(i1 / LOWN)(u) + 0.4
      const wall = (l0: Line, l1: Line, uu: [number, number]) => { // closed low walls
        const [x, y] = uu, p0 = l0(x), p1 = l1(y), d = unit([p1[0] - p0[0], p1[1] - p0[1]]), n: XY = [-d[1] * 0.16, d[0] * 0.16]
        block(green, [[p0[0] - n[0], p0[1] - n[1]], [p1[0] - n[0], p1[1] - n[1]], [p1[0] + n[0], p1[1] + n[1]], [p0[0] + n[0], p0[1] + n[1]]], zf(x) - 0.05, rim((x + y) / 2))
      }
      wall(low(i0 / LOWN), low(i1 / LOWN), [m0, m0]); wall(low(i0 / LOWN), low(i1 / LOWN), [m1, m1]); wall(low(i1 / LOWN), low(i1 / LOWN), [m0, m1])
    } else steps(A ?? red, b, LOWN, low, zl, false)
    const D1 = (u: number) => depthOf(u) - 0.4, blue = (s: number): Line => (u) => back(u, 1.4 + (Math.min(13.5, D1(u)) - 1.4) * s)
    const zb = (s: number) => (u: number) => sta(u).zD + 5.75 * s
    steps(A ?? slate, b, 5, blue, zb)
    const soffit = t === 'right' || t === 'corner' ? 9.7 : 10.9
    shell(slate, b, blue(1), zb(1), blue(1), k(soffit), I)
    const line = (d: number): Line => (u) => back(u, d)

    if (t !== 'right' && t !== 'corner') {
      // ── the club level: green fascia, blue seats, a glass wall ──
      shell(green, b, line(-1), k(10.9), line(-1), k(12.3), I)
      shell(green, b, line(-1), k(10.9), blue(1), k(10.9), DOWN)
      shell(green, b, line(-1), k(12.3), line(-0.8), k(12.3), UP)
      if (detail) shell(green, b, line(-0.8), k(12.3), line(-0.8), k(12.05), O)
      steps(A ?? slate, b, 3, (s) => line(-0.8 + 3.8 * s), (s) => k(detail ? 11.75 + 1.05 * s : 12.3 + 0.5 * s))
      shell(slate, b, line(3), k(12.8), line(3), k(14.9), I)
      // ── the pavilion level ──
      shell(green, b, line(0), k(14.9), line(3), k(14.9), DOWN)
      shell(green, b, line(0), k(14.9), line(0), k(16.5), I)
      shell(green, b, line(0), k(16.5), line(0.2), k(16.5), UP)
      if (detail) shell(green, b, line(0.2), k(16.5), line(0.2), k(16.25), O)
      const z0 = detail ? 15.75 : 16.5
      steps(A ?? red, b, 3, (s) => line(0.2 + 3.8 * s), (s) => k(z0 + (17.75 - z0) * s))
      if (t === 'press') {
        shell(win, b, line(4), k(17.75), line(4), k(18.9), I) // the lounge behind the seats
      } else {
        // the green front of the upper block, open at the aisles as stair portals
        const zs = t === 'left' ? 17.75 : 18.9
        if (zs > 17.75) rib(A ? slate : green, b, line(4), k(17.75), line(4), k(zs), I)
        steps(A ?? red, b, 4, (s) => line(4 + 5 * s), (s) => k(zs - 0.2 * 0 + (21 - zs) * s))
        const dk = t === 'left' ? 21.0 : 17.1
        if (dk < 21) shell(green, b, line(9), k(21), line(9), k(dk), O)
        shell(white, b, line(9), k(dk), (u) => sta(u).B, k(dk), UP)
      }
    } else {
      // ── the right-field roof deck: one tier over the grandstand; green tables at the corner ──
      const co = t === 'corner', zf = co ? 12.7 : 11.5
      shell(green, b, line(0), k(9.7), line(0), k(zf), I)
      shell(green, b, line(0), k(9.7), blue(1), k(9.7), DOWN)
      shell(green, b, line(0), k(zf), line(0.2), k(zf), UP)
      if (detail) shell(green, b, line(0.2), k(zf), line(0.2), k(zf - 0.3), O)
      const top = co ? 15 : 15.6, d1 = co ? 6 : 8
      steps(A ?? (co ? green : red), b, co ? 3 : 6, (s) => line(0.2 + (d1 - 0.2) * s), (s) => k(detail ? zf - 0.6 + (top - zf + 0.6) * s : zf + (top - zf) * s))
      shell(green, b, line(d1), k(top), line(d1), k(13.5), O)
      shell(white, b, line(d1), k(13.5), (u) => sta(u).B, k(13.5), UP)
      // the deck's edge and its underside, over the open concourse
      const B: Line = (u) => sta(u).B
      shell(mint, b, B, k(12.1), B, k(14.5), O); shell(green, b, (u) => back(u, depthOf(u) - 0.3), k(14.5), B, k(14.5), UP)
      shell(green, b, (u) => back(u, depthOf(u) - 0.3), k(13.5), (u) => back(u, depthOf(u) - 0.3), k(14.5), I)
      shell(green, b, blue(1), k(12.1), B, k(12.1), DOWN)
      // the dark back of the concourse
      shell(slate, b, blue(1.02), k(0), blue(1.02), k(12.1), O)
      const tk = (d: number): Line => (u) => back(u, depthOf(u) - d)
      const wall = (p: Part, z0: number, z1: number, d = 0.5) => { shell(p, b, B, k(z0), B, k(z1), O); shell(p, b, tk(d), k(z0), tk(d), k(z1), I); shell(p, b, tk(d), k(z1), B, k(z1), UP); if (z0 > 0) shell(p, b, tk(d), k(z0), B, k(z0), DOWN) }
      wall(red, 0, 5.2)
      wall(mint, 8.3, 9.9)
    }
    // ── the pavilion roof: a flat mint slab on posts ──
    if (t === 'roof') {
      const R: Line = (u) => sta(u).R, B2: Line = (u) => { const q = sta(u); const o = unit([q.B[0] - q.D[0], q.B[1] - q.D[1]]); return [q.B[0] + o[0] * 0.6, q.B[1] + o[1] * 0.6] }
      shell(mint, b, R, k(25), B2, k(25), UP); shell(green, b, R, k(24.2), B2, k(24.2), DOWN)
      shell(green, b, R, k(24.2), R, k(25), I); shell(green, b, B2, k(24.2), B2, k(25), O)
    }
  }

  mark('tiers')
  // ── section ends: every tier closed where it stops ──
  const cap = (u: number, prof: [XY, number][], p: Part, want: V3) => {
    const o = prof[0][0], d = unit([sta(u).B[0] - sta(u).D[0], sta(u).B[1] - sta(u).D[1]]), flat = new Part()
    capPoly(flat, ccw(prof.map(([q, z]) => [(q[0] - o[0]) * d[0] + (q[1] - o[1]) * d[1], z] as XY)), 0, true)
    for (let i = 0; i < flat.pos.length; i += 9) face(p, [0, 3, 6].map((j) => { const s = flat.pos[i + j], z = -flat.pos[i + j + 2]; return [o[0] + d[0] * s, o[1] + d[1] * s, z] as V3 }), want)
  }
  const along = (u: number, s: number): V3 => { const a = sta(Math.max(0, u - 0.05)).D, b = sta(Math.min(END, u + 0.05)).D, v = unit([b[0] - a[0], b[1] - a[1]]); return [v[0] * s, v[1] * s, 0] }
  const bd = (u: number, d: number, z: number): [XY, number] => [back(u, d), z]
  /** The stepped line of a tier, as its end wall must follow it. */
  const sp = (u: number, d0: number, d1: number, z0: number, z1: number, n: number): [XY, number][] => detail
    ? Array.from({ length: n }, (_, i) => [bd(u, lerp(d0, d1, i / n), lerp(z0, z1, (i + 1) / n)), bd(u, lerp(d0, d1, (i + 1) / n), lerp(z0, z1, (i + 1) / n))]).flat() : [bd(u, d0, z0), bd(u, d1, z1)]
  const Z0 = detail ? 15.75 : 16.5
  const upper = (u: number, zs: number, dk: number): [XY, number][] => [bd(u, 0, 14.9), bd(u, 0, 16.5), bd(u, 0.2, 16.5), ...sp(u, 0.2, 4, Z0, 17.75, 3), ...sp(u, 4, 9, zs, 21, 4), bd(u, 9, dk), bd(u, depthOf(u), dk), bd(u, depthOf(u), 14.9)]
  const club = (u: number): [XY, number][] => [bd(u, -1, 10.9), bd(u, -1, 12.3), bd(u, -0.8, 12.3), ...sp(u, -0.8, 3, detail ? 11.75 : 12.3, 12.8, 3), bd(u, 3, 14.9), bd(u, depthOf(u), 14.9), bd(u, depthOf(u), 10.9)]
  const deckR = (u: number, zf: number, top: number, d1: number): [XY, number][] => [bd(u, 0, 9.7), bd(u, 0, zf), bd(u, 0.2, zf), ...sp(u, 0.2, d1, detail ? zf - 0.6 : zf, top, d1 === 6 ? 3 : 6), bd(u, d1, 13.5), bd(u, depthOf(u), 13.5), bd(u, depthOf(u), 9.7)]
  const foot = (u: number, k: number) => { // the lower bowl's side
    const s = sta(u), b = back(u, 1.4), P = (t: number, z: number) => at3(mix(s.F, b, t), z), z = (t: number) => 1.15 + (s.zD - 1.15) * Math.pow(t, 1.25), n = detail ? LOWN : 1
    for (let i = 0; i < n; i++) face(green, [P(i / n, 0), P((i + 1) / n, 0), P((i + 1) / n, z((i + 1) / n)), P(i / n, detail ? z((i + 1) / n) : 1.15)], along(u, k))
    if (detail) face(green, [P(0, 1.1), P(0.012 * 1.1, 1.1), P(0.012 * 1.1, 1.4), P(0, 1.4)], along(u, k))
  }
  { const s = sta(0), e = Math.min(13.5, depthOf(0) - 0.4); foot(0, -1); cap(0, [bd(0, 1.4, 0), ...sp(0, 1.4, e, s.zD, s.zD + 5.75, 5), bd(0, e, 10.9), bd(0, depthOf(0), 10.9), bd(0, depthOf(0), 0)], green, along(0, -1)) } // beside the Monster
  cap(0, upper(0, 17.75, 21), green, along(0, -1)); cap(0, club(0), green, along(0, -1))
  cap(ROOF0, [bd(ROOF0, 4, 17.75), ...sp(ROOF0, 4, 9, 18.9, 21, 4), bd(ROOF0, 9, 17.75)], green, along(ROOF0, -1))
  cap(ROOF0, [bd(ROOF0, 9, 17.1), bd(ROOF0, 9, 21), bd(ROOF0, depthOf(ROOF0), 21), bd(ROOF0, depthOf(ROOF0), 17.1)], green, along(ROOF0, 1))
  cap(ROOF1, upper(ROOF1, 18.9, 17.1), green, along(ROOF1, 1)); cap(ROOF1, club(ROOF1), green, along(ROOF1, 1))
  cap(ROOF1, deckR(ROOF1, 11.5, 15.6, 8), green, along(ROOF1, -1))
  cap(CORNER, deckR(CORNER, 12.7, 15, 6), green, along(CORNER, -1)); cap(CORNER, deckR(CORNER, 11.5, 15.6, 8), green, along(CORNER, 1))
  cap(END, [bd(END, depthOf(END) - 0.3, 13.45), bd(END, depthOf(END) - 0.3, 14.5), bd(END, depthOf(END), 14.5), bd(END, depthOf(END), 13.45)], mint, along(END, 1))
  cap(END, deckR(END, 12.7, 15, 6), green, along(END, 1))
  for (const [u, k] of [[PRESS0, -1], [PRESS1, 1]]) cap(u, [bd(u, 4, 17.05), bd(u, 4, 18.95), bd(u, depthOf(u), 18.95), bd(u, depthOf(u), 17.05)], green, along(u, k)) // under the press block's ends
  { // the lower bowl's end by the bleachers' gap, and the concourse behind it
    const s = sta(END), z = s.zD
    foot(END, 1); cap(END, [bd(END, 1.4, 0), ...sp(END, 1.4, 13.5, z, z + 5.75, 5), bd(END, 13.5, 0)], green, along(END, 1))
    for (const k of [1, -1]) cap(END, [bd(END, 13.4, 0), bd(END, 13.4, 12.1), bd(END, depthOf(END), 12.1), bd(END, depthOf(END), 0)], green, along(END, k))
    cap(ROOF1, [bd(ROOF1, 13.4, 0), bd(ROOF1, 13.4, 12.1), bd(ROOF1, depthOf(ROOF1), 12.1), bd(ROOF1, depthOf(ROOF1), 0)], green, along(ROOF1, 1))
  }
  for (const [u, s] of [[ROOF0, -1], [PRESS0, 1], [PRESS1, -1], [ROOF1, 1]] as [number, number][]) {
    const q = sta(u), o = unit([q.B[0] - q.D[0], q.B[1] - q.D[1]]), e: XY = [q.B[0] + o[0] * 0.6, q.B[1] + o[1] * 0.6]
    face(green, [at3(q.R, 24.2), at3(e, 24.2), at3(e, 25), at3(q.R, 25)], along(u, s))
  }

  // ── posts: under the club level, under the roof ──
  const D0: number[] = []
  { let l = 0, last = -4; for (let j = 0; j <= END * 40; j++) { const u = j / 40, p = sta(u).D, q = sta(Math.min(END, u + 1 / 40)).D; if (l - last >= (detail ? 8.6 : 22) && u > 0.8 && u < END - 0.3) { D0.push(u); last = l } l += Math.hypot(q[0] - p[0], q[1] - p[1]) } }
  const post = (p: Part, c: XY, r: number, z0: number, z1: number) => {
    if (!detail) { block(p, [[c[0] - r, c[1] - r], [c[0] + r, c[1] - r], [c[0] + r, c[1] + r], [c[0] - r, c[1] + r]], z0, z1); return }
    const n = 5, N = Array.from({ length: n }, (_, i): V3 => [Math.cos(i / n * 2 * Math.PI), Math.sin(i / n * 2 * Math.PI), 0]), k = (i: number, z: number): V3 => [c[0] + r * N[i][0], c[1] + r * N[i][1], z], o = [0, 0]
    if (z1 > 15 && z1 !== 24.25 || z1 === 13 || r === 0.24) for (let i = 1; i < n - 1; i++) p.tri(k(0, z1), k(i, z1), k(i + 1, z1))
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.tri(k(i, z0), k(j, z0), k(j, z1), o, o, o, [N[i], N[j], N[j]]); p.tri(k(i, z0), k(j, z1), k(i, z1), o, o, o, [N[i], N[j], N[i]]) }
  }
  for (const u of D0) {
    post(green, back(u, 1.0), 0.32, sta(u).zD - 0.6, u < ROOF1 ? 10.95 : 9.75)
    const roofed = (u > ROOF0 + 0.05 && u < PRESS0 - 0.05) || (u > PRESS1 + 0.05 && u < ROOF1 - 0.05)
    if (roofed) {
      post(green, back(u, 9.6), 0.22, 17.05, 24.25)
      if (detail) {
        post(green, back(u, depthOf(u) - 0.5), 0.22, 17.05, 24.25)
        const a = sta(u).R, e = back(u, depthOf(u) - 0.4), q = mix(a, e, 0.03)
        bar(green, at3(q, 23.95), at3(e, 23.95), 0.3, 0.55, true)
      }
    }
    if (detail && u > ROOF1) post(mint, back(u, depthOf(u) - 0.25), 0.23, 0, 12.15)
  }
  if (detail) { // boxes and vents on the roof, and closed cabins under it (photos of 2018 and 2022)
    for (const u of [4.6, 6.4, 7.6, 13.5, 14.6, 15.6]) { const c = back(u, 11.5), d = along(u, 1); obox(green, c, [d[0], d[1]], 1.6, 1.1, 24.95, 26.3, mint, false) }
    for (const u of [4.3, 5.4, 7, 8.2, 13.6, 14.5, 15.4, 16.3]) { const c = back(u, 12.3), d = along(u, 1); obox(green, c, [d[0], d[1]], 2.6, 1.3, 17.05, 24.25, null, false) }
    // rails along the decks
    for (const [u0, u1, d, z] of [[ROOF0, PRESS0, 14.2, 18.1], [PRESS1, ROOF1, 12, 18.1]] as number[][]) for (let u = u0 + 0.05; u < u1 - 0.1; u += 0.5) { const v = Math.min(u1 - 0.05, u + 0.5); bar(green, at3(back(u, Math.min(d, depthOf(u) - 0.2)), z), at3(back(v, Math.min(d, depthOf(v) - 0.2)), z), 0.12) }
  }
  /** The lower bowl's height at a plan depth, for things standing on it. */

  mark('posts')
  // ── the press and club block behind home: glass front, stepped green parapet, grey roof ──
  {
    const front: XY[] = []
    for (let i = PRESS0; i <= PRESS1; i++) front.push(back(i, 1.0))
    front[0] = [-74.4, -29.8]; front[front.length - 1] = [-43.3, -60.2]
    const S1: XY = [-43.3, -80], S2: XY = [-78.6, -84.6], S3: XY = [-98.34, -34], S4: XY = [-94.6, -29.8]
    // the outer walls stand on the street; inside, the block starts over the pavilion seats
    const inner: XY[] = []
    for (let i = PRESS0; i <= PRESS1; i++) inner.push(sta(i).B)
    block(green, [...inner, S1, S2, S3, S4], 9, 18.9, null)
    block(red, [...inner, S1, S2, S3, S4], 0, 9, null)
    const ring = [...front, S1, S2, S3, S4]
    capPoly(green, ccw(ring), 18.9, false)
    const crest = [28.6, 29.0, 29.6, 29.4, 28.8] // the parapet at the front's corners
    const n = ring.length, cr = ccw(ring)
    block(green, ring, 18.9, 24, null)
    // the sloped white roof along the streets, then the flat dark roof with its plant
    const I1: XY = [-47, -73], I2: XY = [-73.5, -75.5], I3: XY = [-86.5, -38], I4: XY = [-86.5, -31.5]
    face(white, [at3(S1, 24), at3(S2, 24), at3(I2, 28), at3(I1, 28)], UP)
    face(white, [at3(S2, 24), at3(S3, 24), at3(I3, 28), at3(I2, 28)], UP)
    face(white, [at3(S3, 24), at3(S4, 24), at3(I4, 28), at3(I3, 28)], UP)
    capPoly(slate, ccw([...front, I1, I2, I3, I4]), 28, true)
    face(green, [at3(front[0], 24), at3(S4, 24), at3(I4, 28), at3(front[0], 28)], [0, 1, 0])
    face(green, [at3(front[4], 24), at3(S1, 24), at3(I1, 28), at3(front[4], 28)], [1, 0, 0])
    void n; void cr; void crest
    // the front: green band, two rows of glass, green wall with the sign
    const STEP: [number, number, number][] = [[0, 0.5, 28.9], [0.5, 1.2, 29.3], [1.2, 1.7, 29.8], [1.7, 2.5, 30.7], [2.5, 3.2, 30.1], [3.2, 4, 29.6]]
    const fp = (t: number): XY => { const i = Math.min(3, Math.floor(t + 1e-9)); return mix(front[i], front[i + 1], t - i) }
    for (let i = 0; i < 4; i++) {
      const a = front[i], b = front[i + 1], d = unit([b[0] - a[0], b[1] - a[1]]), nn: V3 = [-d[1], d[0], 0], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const P = (s: number, z: number, o = 0): V3 => [a[0] + d[0] * s + nn[0] * o, a[1] + d[1] * s + nn[1] * o, z]
      face(green, [P(0, 24), P(L, 24), P(L, 28), P(0, 28)], nn)
      if (!detail) { face(win, [P(0.4, 20.2, 0.08), P(L - 0.4, 20.2, 0.08), P(L - 0.4, 25.2, 0.08), P(0.4, 25.2, 0.08)], nn); continue }
      const m = Math.round(L / 2.7)
      for (let j = 0; j < m; j++) for (const [z0, z1] of [[19.9, 21.4], [21.65, 23.6], [23.8, 25.2]]) { const s0 = 0.35 + (L - 0.7) * j / m + 0.1, s1 = 0.35 + (L - 0.7) * (j + 1) / m - 0.1; face(win, [P(s0, z0, 0.08), P(s1, z0, 0.08), P(s1, z1, 0.08), P(s0, z1, 0.08)], nn) }
    }
    for (const [t0, t1, z] of STEP) {
      const cuts = [t0, ...[1, 2, 3].filter((c) => c > t0 && c < t1), t1]
      for (let i = 0; i + 1 < cuts.length; i++) { const a = fp(cuts[i]), b = fp(cuts[i + 1]), d = unit([b[0] - a[0], b[1] - a[1]]), w: XY = [d[1] * 0.5, -d[0] * 0.5]; block(green, [a, b, [b[0] + w[0], b[1] + w[1]], [a[0] + w[0], a[1] + w[1]]], 27.95, z) }
    }
    // FENWAY PARK over the glass, white panel and red letters (2016, 2018, 2021, 2022 photos)
    const c = mix(front[1], front[2], 0.93), c2 = mix(front[2], front[3], 0.35), m = mix(c, c2, 0.5)
    const rd: XY = unit([c2[0] - c[0], c2[1] - c[1]]), sr: XY = [-rd[0], -rd[1]] // the reader faces south-west: right is north-west
    void sr
    const w = 11.4, f0 = wallFrame([m[0] - rd[1] * 0.9, m[1] + rd[0] * 0.9], 27.5, [-rd[0], -rd[1]])
    const box = (p: Part, u0: number, u1: number, v0: number, v1: number, a: number, b: number) => { plate(p, shift(f0, a), rect(u0, u1, v0, v1), 0, b - a); face(p, [f0(u0, v0, a), f0(u1, v0, a), f0(u1, v1, a), f0(u0, v1, a)], sub(f0(0, 0, -1), f0(0, 0, 0))) }
    box(white, -w / 2, w / 2, 0, 2.75, -1.2, 0.05)
    if (detail) text(red, shift(f0, 0.05), 'FENWAY PARK', 0, 0.72, { h: 1.2, sw: 0.26, gap: 0.2, sx: 0.9, depth: 0.12 })
    if (detail) { // the row of championship pennants below the sign, plain (their dates are too small to carry)
      const cols = [red, slate, red, red, red, red, slate, slate, slate, slate, red, red, red, red]
      cols.forEach((p, i) => { const t = 0.12 + 3.76 * (i + 0.5) / cols.length, q = fp(t), j = Math.min(3, Math.floor(t)), d = unit([front[j + 1][0] - front[j][0], front[j + 1][1] - front[j][1]]); if (Math.abs(t - Math.round(t)) < 0.06) return; const f = wallFrame([q[0], q[1]], 25.75, [-d[0], -d[1]]); plate(p, f, [[-0.75, 0.05], [0.75, 0.2], [0.55, 0.55], [0.75, 0.95], [-0.75, 1.1]], 0, 0.1) })
      for (const [x, y, a, b, h, p] of [[-59, -66, 2.6, 2, 2.2, white], [-52, -68, 3, 1.5, 1.4, slate], [-66, -58, 3.4, 1.5, 1.8, white], [-74, -48, 2.6, 1.6, 1.8, slate], [-80, -36, 2.4, 1.8, 2, white], [-71, -66, 3, 1.4, 1.5, white]] as [number, number, number, number, number, Part][]) obox(p, [x, y], [0.75, -0.66], a, b, 27.95, 28 + h, p, false)
      // the flagstaff over the sign
      bar(white, [m[0] - 1.5, m[1] - 2, 28], [m[0] - 1.5, m[1] - 2, 38], 0.18, 0.18, true)
    }
    // Gate D: the open steel decks at the corner of Jersey and Van Ness Streets
    const G: XY[] = [[-78.8, -84.9], [-75.6, -94.6], [-50.2, -92.2], [-50.2, -80.2]]
    const g2 = ccw(G)
    for (const z of detail ? [8.6, 12.6, 16.6, 20.6] : [12.6, 20.6]) block(green, G, z - 0.5, z, white, true)
    if (detail) {
      for (let i = 0; i < 4; i++) {
        const a = g2[i], b = g2[(i + 1) % 4]
        if (Math.abs(a[1] - b[1]) < 6 && a[1] > -86) continue
        const L = Math.hypot(a[0] - b[0], a[1] - b[1]), m = Math.max(1, Math.round(L / 6.5))
        for (let j = 0; j < m; j++) { const q = mix(a, b, (j + 0.04) / m); post(green, q, 0.42, 0, 21.75) }
        for (const z of [9.7, 13.7, 17.7, 21.7]) bar(green, at3(a, z), at3(b, z), 0.14)
      }
    } else for (const q of G) post(green, q, 0.5, 0, 20.4)
    block(green, [[-76.6, -82], [-52, -81], [-52, -84.5], [-76.6, -86.5]], 0, 20.2) // the core behind, so the decks read against a wall
    block(slate, [[-76.4, -86.6], [-52.3, -84.6], [-52.3, -85], [-76.4, -87]], 0, 20.2, null)
    // the brick lift tower with its two pale bands
    block(red, [[-50.2, -91.8], [-42.2, -91.8], [-42.2, -81.8], [-50.2, -81.8]], 0, 29.2, null)
    for (const [z0, z1] of [[24.4, 25.5], [28.6, 30.6]]) block(white, [[-50.35, -91.95], [-42.05, -91.95], [-42.05, -81.65], [-50.35, -81.65]], z0, z1, slate, true)
    // the low gate house, the canopy along Van Ness Street
    block(green, [[-76, -95.2], [-73.2, -103.8], [-60.2, -99.2], [-58.6, -94.4]], 0, 5.0, slate)
    block(green, [[-58.2, -99.4], [-35, -91.0], [-36.6, -86.4], [-49.9, -92.0], [-57.4, -94.2]], 7.4, 8.4, white, true)
    if (detail) for (let i = 0; i <= 4; i++) post(green, mix([-57.6, -98.8], [-35.6, -90.8], i / 4), 0.35, 0, 7.5)
    if (detail) sign(wallFrame(mix([-73.2, -103.8], [-60.2, -99.2], 0.5), 5.0, [0.943, 0.334]), 9, 2.3, 'FENWAY PARK', 1.05)
  }
  /** A free-standing white gate sign with red letters; the origin is the middle of its foot. */
  function sign(f: Frame, w: number, h: number, s: string, lh: number) {
    const p = (u: number, v: number, z: number) => f(u, v, z)
    plate(white, f, rect(-w / 2, w / 2, 0, h), 0.02, 0.32)
    face(white, [p(-w / 2, 0, 0.02), p(w / 2, 0, 0.02), p(w / 2, h, 0.02), p(-w / 2, h, 0.02)], sub(p(0, 0, -1), p(0, 0, 0)))
    if (detail) { text(red, shift(f, 0.32), s, 0, h - lh - 0.35, { h: lh, sw: lh * 0.24, gap: 0.2, sx: 0.78, depth: 0.1 }); plate(red, shift(f, 0.32), rect(-w * 0.42, w * 0.42, 0.3, 0.42), 0, 0.08) }
  }

  mark('press')
  // ── the buildings behind the third-base side ──
  const TURF = 13.1
  const Wo: XY[] = [[-102.7, 70.2], [-124.5, 43.3], [-126.4, 37.9], [-98.34, -34]] // the street line on Jersey Street and Brookline Avenue
  {
    const inner: XY[] = []; for (let i = PRESS0; i >= 0; i--) inner.push(sta(i).B)
    const north: XY[] = [[-54, 72.4], [-64.1, 72.4], [-64.1, 70.4]]
    const main = [...Wo, [-94.6, -29.8] as XY, ...inner, ...north]
    block(red, main, 0, TURF, white)
    // upper decks along the back of the pavilion level
    const st: XY[] = [[-64, 70.0], [-76, 63], [-87, 50], [-93, 40.5], [-99.4, 31], [-99.4, 8], [-98.4, -8], [-94.4, -29.6]]
    block(green, [...st, ...inner.slice(0, inner.length)], TURF, 17.1, white)
    { // the left-field end stands to 21 behind the uncovered seats
      const q = [sta(0).B, sta(1).B, sta(2).B, sta(3).B]
      block(green, [q[0], q[1], q[2], q[3], [-74.4, 51.6], [-63, 66.4], [-58, 71.2]], 17.1, 21, white, true)
      if (detail) parapet(green, [q[0], q[1], q[2], q[3], [-74.4, 51.6], [-63, 66.4], [-58, 71.2]], 21, 22, 0.25, [0, 1, 2].map((i) => i))
    }
    if (detail) {
      parapet(red, Wo.concat([[-90, -20], [-70, 60]]), TURF, 14.1, 0.4, [3, 4, 5].map((i) => i))
      block(green, [[-109, 41], [-101, 46.5], [-93.5, 38], [-101, 31.5]], TURF, 16.6, mint) // the mint shed on the deck
      block(slate, [[-100.5, 36], [-94.6, 41], [-90.4, 36.6], [-96, 31.8]], 17.0, 21.6, green, true)
      for (let i = 0; i < 6; i++) { const y = 15.5 - i * 0.5, x = -112.6 + i * 2.2; obox(green, [x + 3.2, y - 8], [0.35, -0.94], 12 - i * 0.6, 0.6, TURF, 13.75, green, false) } // Fenway Farms' beds
      for (const [x, y] of [[-100, 52], [-105, 55], [-96, 56], [-101, 60]]) obox(white, [x, y], [0.7, -0.7], 3.2, 1.1, TURF, 15.4, white, false)
      block(green, [[-120, 41], [-112, 49], [-106, 44], [-112, 30], [-119, 27.5]], TURF - 0.02, TURF + 0.12) // the turfed terrace
    }
    // the corner tower of the Jersey Street front
    const T: XY[] = [[-119.9, 20], [-117.7, 14], [-111, 16.5], [-113.2, 22.5]]
    block(red, T, 0, 18.2, slate)
    if (detail) block(white, offset(ccw(T), 0.15), 17.6, 18.35, slate, true)
  }
  mark('west')
  // ── the Jersey Street front ──
  jersey()
  function jersey() {
    const a: XY = [-126.4, 37.9], b: XY = [-78.6, -84.6], d = unit([b[0] - a[0], b[1] - a[1]]), n: XY = [d[1], -d[0]]
    // the reader stands on the street looking east: his right is south, along the wall
    const f = (s: number, out = 0): Frame => { const g = wallFrame([a[0] + d[0] * s, a[1] + d[1] * s], 0, d); return (u, v, w) => g(u, v, w + out) }
    void n
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const G = 3.1 // the drawn ground at the wall
    const arch = (f0: Frame, w: number, z0: number, zs: number, rise: number): Pt[] => { void f0; const p: Pt[] = [[-w / 2, z0], [w / 2, z0], [w / 2, zs]]; for (let i = 1; i < 8; i++) { const t = Math.PI * i / 8; p.push([w / 2 * Math.cos(t), zs + rise * Math.sin(t)]) } p.push([-w / 2, zs]); return p }
    const W0 = 36, W1 = 57, mid = (W0 + W1) / 2
    // the middle pavilion stands half a metre proud
    const pav = f(0)
    plate(red, pav, rect(W0, W1, 0, 13.4), -0.1, 0.5)
    capPoly(red, [], 0, true)
    plate(white, pav, rect(W0 - 0.1, W1 + 0.1, 13.4, 13.75), -0.6, 0.6)
    { const q = pav, back0 = -0.6; face(white, [q(W0 - 0.1, 13.4, back0), q(W1 + 0.1, 13.4, back0), q(W1 + 0.1, 13.75, back0), q(W0 - 0.1, 13.75, back0)], [-n[0], -n[1], 0]) }
    // the raised stone panel: 1912 / FENWAY PARK
    const pan = (u0: number, u1: number, v0: number, v1: number, w0: number, w1: number, p: Part) => { plate(p, pav, rect(u0, u1, v0, v1), w0, w1); face(p, [pav(u0, v0, w0), pav(u1, v0, w0), pav(u1, v1, w0), pav(u0, v1, w0)], [-n[0], -n[1], 0]) }
    pan(mid - 6, mid + 6, 12.9, 15.6, -0.1, 0.66, white)
    if (detail) {
      pan(mid - 1.5, mid + 1.5, 15.6, 16.1, -0.1, 0.6, white)
      pan(mid - 6.9, mid - 6, 12.9, 15.3, -0.1, 0.8, red); pan(mid + 6, mid + 6.9, 12.9, 15.3, -0.1, 0.8, red)
      text(red, (u, v, w) => pav(u + mid, v, w + 0.66), 'FENWAY PARK', 0, 13.75, { h: 1.05, sw: 0.24, gap: 0.3, sx: 1, depth: 0.12 })
      for (let i = 0; i < 12; i++) { const c = W0 + 1.6 + (W1 - W0 - 3.2) * i / 11; plate(white, pav, [[c - 0.4, 12.35], [c, 12.1], [c + 0.4, 12.35], [c, 12.6]], 0.5, 0.58) }
      plate(red, pav, rect(W0, W1, 11.75, 11.95), 0.5, 0.72)
    }
    const five = [-2, -1, 0, 1, 2].map((i) => mid + i * 3.95)
    const door = (s: number, w: number, o: number) => {
      const g: Frame = (u, v, x) => pav(u + s, v, x + o)
      if (!detail) { plate(green, g, arch(g, w, 0, G + 2.6, 0.9), 0, 0.1); return }
      plate(green, g, rect(-w / 2, w / 2, 0, G + 2.55), 0, 0.12)
      const fan: Pt[] = [[-w / 2, G + 2.6], [w / 2, G + 2.6]]; for (let i = 1; i < 8; i++) { const t = Math.PI * i / 8; fan.push([w / 2 * Math.cos(t), G + 2.6 + 0.9 * Math.sin(t)]) }
      plate(win, g, fan, 0, 0.12)
      plate(white, g, [[-0.22, G + 3.45], [0.22, G + 3.45], [0.34, G + 4.3], [-0.34, G + 4.3]], 0, 0.22)
    }
    const pane = (s: number, w: number, z0: number, z1: number, o: number, m = 1) => {
      const g: Frame = (u, v, x) => pav(u + s, v, x + o)
      if (detail) plate(white, g, rect(-w / 2 - 0.15, w / 2 + 0.15, z0 - 0.15, z1 + 0.15), 0, 0.07)
      for (let i = 0; i < m; i++) plate(win, g, rect(-w / 2 + w * i / m + (i ? 0.07 : 0), -w / 2 + w * (i + 1) / m - (i < m - 1 ? 0.07 : 0), z0, z1), detail ? 0.07 : 0, 0.14)
    }
    for (const s of five) { door(s, 2.8, 0.5); pane(s, 2.9, 7.75, 8.5, 0.5, detail ? 2 : 1); pane(s, 3.0, 9.1, 11.4, 0.5, detail ? 3 : 1) }
    // the wings: arched doors, a small window and a pair of sashes over each
    for (const s of [25.3, 28.6, 31.9, 60.6, 63.9, 67.2]) { door(s, 2.3, 0); pane(s, 2.2, 7.75, 8.45, 0, detail ? 2 : 1); pane(s, 2.2, 9.2, 11.2, 0, detail ? 2 : 1) }
    // the corner house: big arches and tall sashes
    for (const s of [3.6, 8.6, 13.6]) { pane(s, 3.2, 8.6, 11.2, 0, detail ? 2 : 1); const g: Frame = (u, v, x) => pav(u + s, v, x); plate(win, g, arch(g, 3.6, 2.3, G + 2.6, 1.3), 0, 0.1) }
    // south of the wing: brick with square openings below, green steel and glass above
    for (let i = 0; i < 8; i++) {
      const s = 81 + i * 6.6; if (s > L - 3) break
      const g: Frame = (u, v, x) => pav(u + s, v, x)
      plate(green, g, rect(-2.2, 2.2, 0, G + 2.6), 0, 0.12)
      plate(slate, g, rect(-2.3, 2.3, 6.4, 8.3), 0, 0.1)
      plate(win, g, rect(-3.0, 3.0, 9.6, 11.9), 0, 0.1)
      plate(slate, g, rect(-3.05, 3.05, 13.2, 15.2), 0, 0.1); plate(slate, g, rect(-3.05, 3.05, 17, 19), 0, 0.1)
      if (detail) { for (const z of [13.9, 17.7]) plate(green, g, rect(-3.05, 3.05, z, z + 0.14), 0.1, 0.2); plate(green, g, rect(-3.3, 3.3, 5.9, 6.2), 0, 0.5) }
    }
    if (detail) { // the hanging pennants for the league and World Series titles: plain colours
      const cols = [slate, red, red, red, red, slate, slate, slate, slate, red, red, red, red]
      const ss = [mid - 7.9 - 1.98, mid - 5.93, mid - 1.98, mid + 1.98, mid + 5.93, mid + 9.9, 62.25, 65.55, 74.7, 84.3, 90.9, 97.5, 104.1]
      ss.forEach((s, i) => { const o = s > W0 && s < W1 ? 0.55 : 0.05; const c = pav(s, 0, o + 0.75); obox(cols[i], [c[0], c[1]], n, 0.62, 0.07, 7.3, 11.3) })
    }
  }

  mark('jersey')
  // ── the north side: Lansdowne Street behind left field ──
  {
    const f = wallFrame([-64.1, 70.41], 0, [-1, -0.0052]) // the reader looks south: his right is west
    for (let i = 0; i < 5; i++) {
      const c = 4.2 + i * 7.4, g: Frame = (u, v, w) => f(u + c, v, w)
      const p: Pt[] = [[-2.8, 4.7], [2.8, 4.7], [2.8, 6.3]]; for (let j = 1; j < 8; j++) p.push([2.8 * Math.cos(Math.PI * j / 8), 6.3 + 1.5 * Math.sin(Math.PI * j / 8)]); p.push([-2.8, 6.3])
      if (detail) plate(white, g, p.map(([u, v]) => [u * 1.12, v > 5 ? v + 0.35 : v]), 0, 0.08)
      plate(win, g, p, 0.08, 0.16)
      for (const u of detail ? [-1.75, 1.75] : [0]) { const w = detail ? 1.2 : 2.6; if (detail) plate(white, g, rect(u - w - 0.15, u + w + 0.15, 9.2, 12.0), 0, 0.08); plate(win, g, rect(u - w, u + w, 9.35, 11.85), detail ? 0.08 : 0, 0.16) }
    }
  }
  // ── the Green Monster ──
  {
    const X0 = -42, X1 = 32.4, Y = 69.4, TOP = 11.35
    block(green, [[X0, Y], [X1, Y], [X1, 73], [X0, 73]], 0, TOP, green)
    block(detail ? red : green, [[X0 - 0.08, Y - 0.12], [X1 + 0.08, Y - 0.12], [X1 + 0.08, Y + 0.3], [X0 - 0.08, Y + 0.3]], TOP - 0.05, TOP + 0.3, undefined, true) // the red-brown cap rail (2006 and 2022 photos)
    // the seats: three terraces, then the standing deck over the street
    const T: [number, number, number][] = [[70.1, 71.5, 12.3], [71.5, 72.8, 13.2], [72.8, 74.1, 14.1]]
    for (const [y0, , z] of detail ? T : [[70.1, 0, 12.3], [72.0, 0, 13.6]] as [number, number, number][]) block(green, [[X0 + 0.2, y0], [X1 - 0.2, y0], [X1 - 0.2, 74.3], [X0 + 0.2, 74.3]], TOP - 0.05, z, green, true)
    block(green, [[X0, 74.0], [X1, 74.0], [X1, 77], [X0, 77]], 11.6, 13.4, white, true)
    block(green, [[X0, 76.7], [X1, 76.7], [X1, 77], [X0, 77]], 13.35, 14.5)
    if (detail) {
      // aisles, counters and railings of the Monster seats
      for (let i = 0; i <= 9; i++) { const x = X0 + 4 + i * 7.5; for (const [y0, y1, z] of T) block(white, [[x - 0.5, y0 - 0.08], [x + 0.5, y0 - 0.08], [x + 0.5, y1 - 0.05], [x - 0.5, y1 - 0.05]], z - 0.9, z + 0.07) }
      for (let i = 0; i < 9; i++) { const x = X0 + 4.9 + i * 7.5; for (const [y0, , z] of T) { block(green, [[x, y0 + 0.02], [x + 5.7, y0 + 0.02], [x + 5.7, y0 + 0.5], [x, y0 + 0.5]], z + 0.62, z + 0.74, green, true); for (const e of [0.15, 5.55]) bar(green, [x + e, y0 + 0.25, z - 0.02], [x + e, y0 + 0.25, z + 0.65], 0.14) } }
      // struts that carry the deck over the pavement (2025)
      for (let i = 0; i <= 12; i++) { const x = X0 + 1 + i * (X1 - X0 - 2) / 12; bar(green, [x, 72.9, 6.5], [x, 76.5, 11.7], 0.3, 0.45); block(green, [[x - 0.3, 72.9], [x + 0.3, 72.9], [x + 0.3, 73.4], [x - 0.3, 73.4]], 0, 11.7, null) }
      // the wall's panel joints and its ladder
      bar(white, [-18.9, Y - 0.16, 6.9], [-18.9, Y - 0.16, 11.2], 0.09); bar(white, [-18.4, Y - 0.16, 6.9], [-18.4, Y - 0.16, 11.2], 0.09)
      for (let i = 0; i < 8; i++) bar(white, [-18.9, Y - 0.16, 7.1 + i * 0.55], [-18.4, Y - 0.16, 7.1 + i * 0.55], 0.07)
      block(red, [[X0 + 0.1, 72.95], [X1 - 0.1, 72.95], [X1 - 0.1, 73.12], [X0 + 0.1, 73.12]], 0, 6.4)
      for (let i = 0; i < 12; i++) { const x = X0 + 2.2 + i * 6.06; block(i % 3 ? green : slate, [[x, 73.1], [x + 3.4, 73.1], [x + 3.4, 73.24], [x, 73.24]], 0, 5.6) }
    }
    // the manual scoreboard, 32 m of the strip along the wall's foot
    const Z = 1.75, H = 4.85, f = wallFrame([-17.4, Y - 0.02], Z, [1, 0]), B = 31.7
    plate(slate, f, rect(-14.6, 41, 0, H), 0, 0.12)
    plate(slate, f, rect(-24.6, -14.6, 0, H), 0, 0.12)
    const line = (u0: number, u1: number, v0: number, v1: number) => plate(white, f, rect(u0, u1, v0, v1), 0.12, 0.2, true)
    if (!detail) { line(0, B, H - 0.3, H); line(0, B, 0, 0.25); for (const u of [0, 13.2, 22.4, B - 0.3]) line(u, u + 0.3, 0.25, H - 0.3); line(1.5, 11.5, 3.1, 3.8); line(15, 21, 3.1, 3.8); line(24, 30, 3.1, 3.8) }
    else {
      line(-24.6, 41, H - 0.16, H); line(-24.6, 41, 0, 0.12)
      for (const u of [-24.6, -14.6, -9.4, 0, B, 40.84]) line(u, u + 0.16, 0.12, H - 0.16)
      const t = (s: string, u: number, v: number, h: number, o: Partial<TextOpt> = {}) => text(white, shift(f, 0.12), s, u, v, { h, sw: h * 0.17, gap: 0.24, depth: 0.09, flat: true, ...o })
      const slot = (u: number, v: number, w = 0.5, h = 0.56) => plate(green, f, rect(u - w / 2, u + w / 2, v, v + h), 0.12, 0.2, true)
      // the home team's line score: innings, runs, hits, errors; the slots stay empty
      t('FENWAY PARK', 5.6, 3.92, 0.6, { gap: 0.62 })
      for (let i = 0; i < 9; i++) t(String(i + 1), 4.3 + i * 0.62, 3.14, 0.52, { sw: 0.1 })
      t('10', 9.95, 3.14, 0.52, { sw: 0.09, gap: 0.26, sx: 0.8 })
      ;['R', 'H', 'E'].forEach((c, i) => t(c, 11.1 + i * 0.8, 3.14, 0.52, { sw: 0.1 }))
      t('P', 0.75, 3.14, 0.52, { sw: 0.1 })
      for (const v of [2.4, 1.68]) { for (let i = 0; i < 10; i++) slot(4.3 + i * 0.62, v, 0.44, 0.52); for (let i = 0; i < 3; i++) slot(11.1 + i * 0.8, v, 0.5, 0.52); slot(0.75, v, 0.44, 0.52) }
      t('BOSTON', 2.5, 1.7, 0.48, { sw: 0.09, gap: 0.26, sx: 0.8 })
      line(0.3, 13, 1.42, 1.52); line(10.42, 10.52, 0.3, 3.8)
      t('AT BAT', 1.6, 0.82, 0.42, { sw: 0.08, gap: 0.27, sx: 0.8 }); t('BALL', 4.2, 0.82, 0.42, { sw: 0.08, gap: 0.27, sx: 0.8 }); t('STRIKE', 6.6, 0.82, 0.42, { sw: 0.08, gap: 0.27, sx: 0.8 }); t('OUT', 8.8, 0.82, 0.42, { sw: 0.08, gap: 0.27, sx: 0.8 })
      t('H', 9.9, 0.82, 0.42, { sw: 0.09 }); t('E', 11.7, 0.82, 0.42, { sw: 0.09 })
      ;[[3.6, green], [4.2, green], [4.8, green], [6.3, red], [6.9, red], [8.5, red], [9.1, red], [9.9, green], [11.7, green]].forEach(([u, p]) => plate(p as Part, f, Array.from({ length: 8 }, (_, i): Pt => [(u as number) + 0.19 * Math.cos(i * Math.PI / 4), 0.45 + 0.19 * Math.sin(i * Math.PI / 4)]), 0.12, 0.22, true))
      // the two leagues: columns of slots
      t('AMERICAN LEAGUE', 17.7, 3.95, 0.5, { gap: 0.3, sx: 0.85 }); t('NATIONAL LEAGUE', 27.0, 3.95, 0.5, { gap: 0.3, sx: 0.85 })
      const cols: [number, number][] = [[13.4, 17.8], [17.9, 22.3], [22.5, 25.4], [25.5, 28.4], [28.5, 31.5]]
      for (const [u0, u1] of cols) {
        line(u0 - 0.05, u0 + 0.07, 0.3, 3.8)
        const w = u1 - u0; t('P', u0 + 0.45, 3.25, 0.4, { sw: 0.085 }); t('IN', u1 - 1.2, 3.25, 0.4, { sw: 0.085, gap: 0.3 }); t('R', u1 - 0.4, 3.25, 0.4, { sw: 0.085 })
        for (let i = 0; i < 6; i++) { const v = 2.75 - i * 0.44; slot(u0 + 0.45, v, 0.36, 0.34); plate(green, f, rect(u0 + 0.85, u0 + 0.85 + w - 2.6, v, v + 0.34), 0.12, 0.2, true); slot(u1 - 0.4, v, 0.36, 0.34) }
      }
      // the American League East standings: headings and empty slots
      t('AL EAST', -12, 4.0, 0.45, { gap: 0.3 }); t('W', -11.5, 3.3, 0.4); t('L', -10.8, 3.3, 0.4); t('GB', -10, 3.3, 0.36, { gap: 0.14, sx: 0.7 })
      for (let i = 0; i < 5; i++) { const v = 2.6 - i * 0.54; plate(green, f, rect(-14.2, -12.3, v, v + 0.4), 0.12, 0.2, true); slot(-11.5, v, 0.5, 0.4); slot(-10.75, v, 0.5, 0.4); slot(-10, v, 0.5, 0.4) }
    }
  }

  mark('monster')
  // ── the bleachers ──
  /** Rows between a front line and a back line; `lo`/`hi` bound them along the row at each depth. */
  function terrace(o: XY, row: XY, depths: number[], lo: (d: number) => number, hi: (d: number) => number, z: (d: number) => number, aisles: number[], base: number, cut?: { t0: number; t1: number; i0: number; i1: number }[]) {
    const r = unit(row), up: XY = [-r[1], r[0]] // depth runs to the left of the row's direction
    const P = (t: number, d: number, h: number): V3 => [o[0] + r[0] * t + up[0] * d, o[1] + r[1] * t + up[1] * d, h]
    const N = depths.length - 1, F: V3 = [-up[0], -up[1], 0]
    const split = (d0: number, d1: number) => { // seat runs and aisles as [t at d0, t at d1]
      const e: { a: [number, number]; b: [number, number]; w: boolean }[] = []
      let p: [number, number] = [lo(d0), lo(d1)]
      for (const a of detail ? aisles : []) {
        const x: [number, number] = [a - 0.6, a - 0.6], y: [number, number] = [a + 0.6, a + 0.6]
        if (x[0] <= Math.max(lo(d0), lo(d1)) + 0.4 || y[0] >= Math.min(hi(d0), hi(d1)) - 0.4) continue
        e.push({ a: p, b: x, w: false }, { a: x, b: y, w: true }); p = y
      }
      e.push({ a: p, b: [hi(d0), hi(d1)], w: false })
      return e
    }
    for (let i = 0; i < N; i++) {
      const d0 = depths[i], d1 = depths[i + 1], h = detail ? z((d0 + d1) / 2) : z(d0), h1 = detail ? h : z(d1), prev = i ? (detail ? z((depths[i - 1] + d0) / 2) : h) : base
      for (const s of split(d0, d1)) {
        const holes = (cut ?? []).filter((c) => detail && !s.w && i >= c.i0 && i < c.i1 && c.t0 > Math.max(...s.a) && c.t1 < Math.min(...s.b))
        const p = s.w ? white : green
        const parts: { a: [number, number]; b: [number, number]; hole?: boolean }[] = []
        let q = s.a
        for (const c of holes) { parts.push({ a: q, b: [c.t0, c.t0] }, { a: [c.t0, c.t0], b: [c.t1, c.t1], hole: true }); q = [c.t1, c.t1] }
        parts.push({ a: q, b: s.b })
        for (const e of parts) {
          if (e.hole) continue
          face(p, [P(e.a[0], d0, h), P(e.b[0], d0, h), P(e.b[1], d1, h1), P(e.a[1], d1, h1)], UP)
          face(i ? p : green, [P(e.a[0], d0, prev), P(e.b[0], d0, prev), P(e.b[0], d0, h), P(e.a[0], d0, h)], F)
        }
      }
      // the end walls
      face(green, [P(lo(d0), d0, 0), P(lo(d1), d1, 0), P(lo(d1), d1, h1), P(lo(d0), d0, h)], [-r[0], -r[1], 0])
      face(green, [P(hi(d0), d0, 0), P(hi(d1), d1, 0), P(hi(d1), d1, h1), P(hi(d0), d0, h)], [r[0], r[1], 0])
    }
    for (const c of detail ? cut ?? [] : []) {
      const hz = (i: number) => z((depths[i] + depths[i + 1]) / 2), d0 = depths[c.i0], d1 = depths[c.i1], z0 = hz(c.i0) - 1.7, zt = hz(c.i1 - 1)
      face(slate, [P(c.t0, d0, z0), P(c.t1, d0, z0), P(c.t1, d1, z0), P(c.t0, d1, z0)], UP)
      face(slate, [P(c.t0, d1, z0), P(c.t1, d1, z0), P(c.t1, d1, zt), P(c.t0, d1, zt)], F)
      face(green, [P(c.t0, d0, z0), P(c.t1, d0, z0), P(c.t1, d0, hz(c.i0 - 1)), P(c.t0, d0, hz(c.i0 - 1))], [up[0], up[1], 0])
      for (let i = c.i0; i < c.i1; i++) for (const [t, s] of [[c.t0, 1], [c.t1, -1]]) face(green, [P(t, depths[i], z0), P(t, depths[i + 1], z0), P(t, depths[i + 1], hz(i)), P(t, depths[i], hz(i))], [r[0] * s, r[1] * s, 0])
      // its rail
      for (const [a, b] of [[[c.t0, d0], [c.t0, d1]], [[c.t0, d1], [c.t1, d1]], [[c.t1, d1], [c.t1, d0]]]) bar(green, P(a[0], a[1], zt + 0.95), P(b[0], b[1], zt + 0.95), 0.12, 0.12, true)
    }
    { const d = depths[N], h = z(d) + (detail ? 0 : 0); // the back, with a parapet
      face(green, [P(lo(d), d, 0), P(hi(d), d, 0), P(hi(d), d, h + 1), P(lo(d), d, h + 1)], [up[0], up[1], 0])
      face(green, [P(lo(d), d - 0.3, h - 1), P(hi(d), d - 0.3, h - 1), P(hi(d), d - 0.3, h + 1), P(lo(d), d - 0.3, h + 1)], F)
      face(green, [P(lo(d), d - 0.3, h + 1), P(hi(d), d - 0.3, h + 1), P(hi(d), d, h + 1), P(lo(d), d, h + 1)], UP)
      for (const [t, s] of [[lo(d), -1], [hi(d), 1]]) face(green, [P(t, d - 0.3, h - 1), P(t, d, h - 1), P(t, d, h + 1), P(t, d - 0.3, h + 1)], [r[0] * s, r[1] * s, 0]) }
    return P
  }
  const grade = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n)
  {
    // centre field: rows parallel to the line from the Monster's end to the corner of the right-field section
    const o: XY = [32.4, 68.4], e: XY = [83, 38.4], L = Math.hypot(e[0] - o[0], e[1] - o[1]), r = unit([e[0] - o[0], e[1] - o[1]])
    const loc = (p: XY): [number, number] => [(p[0] - o[0]) * r[0] + (p[1] - o[1]) * r[1], -(p[0] - o[0]) * r[1] + (p[1] - o[1]) * r[0]]
    const q1 = loc([103.6, 54.2]), q0 = loc([80.5, 69.6]), D = 25.6, yTop = 69.6
    const lo = (d: number) => { const t = (yTop - o[1] - r[0] * d) / r[1]; return Math.max(0, d < 1 ? 0 : t < 0 ? 0 : t) } // Lansdowne Street cuts the rows off
    const hiE = (d: number) => lerp(L, q1[0], d / q1[1])
    void q0
    const lo2 = (d: number) => { const y0 = o[1] + r[0] * d; return y0 > yTop ? (y0 - yTop) / -r[1] : 0 }
    void lo
    const z = (d: number) => 5.3 + 8.0 * d / D
    const n = 13
    terrace(o, r, detail ? grade(0, D, n) : [0, D * 0.06, D], lo2, (d) => Math.max(lo2(d) + 0.5, hiE(d)), z, [12, 21, 30, 39, 48, 57], 0, [{ t0: 24, t1: 27, i0: 3, i1: 5 }, { t0: 42, t1: 45, i0: 3, i1: 5 }])
    if (detail) { // the centre-field door
      const g = wallFrame([o[0] + r[0] * 30, o[1] + r[1] * 30], 0, r); plate(slate, g, rect(-2, 2, 0, 3.6), 0, 0.1); plate(green, g, rect(-9, -5.5, 0, 3.4), 0, 0.12)
    }
    // right field: rows run from its corner by the centre section to the grandstand's gap
    const O: XY = [80.8, 0.6], C2: XY = [65.8, 46], R = unit([O[0] - C2[0], O[1] - C2[1]]), Lb = Math.hypot(O[0] - C2[0], O[1] - C2[1])
    const lb = (p: XY): [number, number] => [(p[0] - C2[0]) * R[0] + (p[1] - C2[1]) * R[1], -(p[0] - C2[0]) * R[1] + (p[1] - C2[1]) * R[0]]
    const k1 = lb([83, 38.4]), k2 = lb([104, 53.7]), k3 = lb([117, 14.4])
    const DB = Math.min(k2[1], k3[1]) - 0.6
    const loB = (d: number) => d < k1[1] ? lerp(0, k1[0], d / k1[1]) : lerp(k1[0], k2[0], (d - k1[1]) / (k2[1] - k1[1]))
    const hiB = (d: number) => lerp(Lb, k3[0], d / k3[1])
    const zB = (d: number) => 2.0 + 11.3 * d / DB
    const depths = detail ? [...grade(0, k1[1], 6), ...grade(k1[1], DB, 10).slice(1)] : [0, k1[1], DB]
    const Pb = terrace(C2, R, depths, loB, hiB, zB, [-4, 4.5, 13, 21.5, 30, 38.5], 0, [{ t0: 15.6, t1: 18.6, i0: 2, i1: 4 }, { t0: 24.4, t1: 27.4, i0: 2, i1: 4 }, { t0: 33, t1: 36, i0: 2, i1: 4 }])
    // the one red seat: section 42, row 37, 502 ft from home plate
    if (detail) { const i = depths.findIndex((d) => d > 28) - 1, d = (depths[i] + depths[i + 1]) / 2, h = zB(d), p = Pb(27.5, d, h); obox(red, [p[0], p[1]], R, 0.5, 0.42, h - 0.05, h + 0.75) }
    // the bullpens' fences
    const Q: XY[] = [[63.6, 45.4], [60.2, 39.6], [73.6, -1.6], [79.6, 0.2]]
    for (let i = 0; i < 3; i++) { const a = Q[i], b = Q[i + 1], dd = unit([b[0] - a[0], b[1] - a[1]]), w: XY = [-dd[1] * 0.3, dd[0] * 0.3]; block(green, [a, b, [b[0] + w[0], b[1] + w[1]], [a[0] + w[0], a[1] + w[1]]], 0, 1.6) }
    if (detail) { const a: XY = [67, 18.6], b: XY = [75.2, 21.2]; bar(green, at3(a, 0.8), at3(b, 0.8), 0.3, 1.6, true) }
    // the steel under the back of the stands, seen from the east and from Lansdowne Street
    if (detail) for (let i = 0; i < 7; i++) { const p = Pb(lerp(loB(DB) + 1, hiB(DB) - 1, i / 6), DB + 0.35, 0); post(mint, [p[0], p[1]], 0.4, 0, 13); const q = Pb(lerp(loB(DB) + 1, hiB(DB) - 1, i / 6), DB, 0); void q }
  }

  mark('bleachers')
  // ── the video boards (photo of July 2022; heights from the 2021 lidar) ──
  const board = (a: XY, b: XY, z0: number, z1: number, th: number, side: number) => { // side: +1 when the field lies to the left of a→b
    const d = unit([b[0] - a[0], b[1] - a[1]]), n: XY = [-d[1] * side, d[0] * side], c = mix(a, b, 0.5), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    obox(green, [c[0] - n[0] * th / 2, c[1] - n[1] * th / 2], d, L / 2, th / 2, z0, z1, green, true)
    const f = wallFrame(c, z0, [n[1] * -1, n[0]]), fr: Frame = (u, v, w) => { const g = f(u, v, 0); return [g[0] + n[0] * w, g[1] + n[1] * w, g[2]] }
    const H = z1 - z0; plate(win, fr, rect(-L / 2 + 0.45, L / 2 - 0.45, 0.45, H - 0.45), 0, 0.1, false)
    return { fr, c, d, n, L, H }
  }
  { // centre field: the great board, with the club's name on its back
    const a: XY = [77.6, 70.6], b: XY = [103.0, 54.9], z0 = 17, z1 = 29.2
    const m = board(a, b, z0, z1, 1.4, -1), d = m.d, n = m.n
    const at = (s: number, o: number): XY => [a[0] + d[0] * s - n[0] * o, a[1] + d[1] * s - n[1] * o]
    const L = m.L
    block(green, [at(0.6, 1.35), at(5.6, 5), at(L - 5.6, 5), at(L - 0.6, 1.35)], z0 + 0.3, z1 - 0.5, green, true)
    for (const s of [5.4, L - 5.4]) obox(green, at(s, 5.2), d, 0.75, 0.75, 0, z1 - 0.2)
    const back0 = wallFrame(at(L / 2, 5), z0, [-d[0], -d[1]]) // the reader looks south-west: his right is north-west
    if (detail) {
      text(white, back0, 'FENWAY PARK', 0, 9.3, { h: 1.05, sw: 0.18, gap: 0.42, depth: 0.12 })
      text(white, back0, 'HOME OF THE', 0, 7.85, { h: 0.7, sw: 0.13, gap: 0.42, depth: 0.12 })
      for (const [s, v] of [['BOSTON', 4.75], ['RED SOX', 1.75]] as [string, number][]) { text(white, back0, s, 0, v, { h: 2.1, sw: 0.7, gap: 0.5, sx: 0.72, depth: 0.1, serif: true, flat: true }); text(red, shift(back0, 0.1), s, 0, v, { h: 2.1, sw: 0.42, gap: 0.5, sx: 0.72, depth: 0.12, serif: true }) }
      for (const [p, q] of [[at(L - 0.6, 1.35), at(L - 5.6, 5)], [at(5.6, 5), at(0.6, 1.35)]] as [XY, XY][]) socks(red, white, wallFrame(mix(p, q, 0.5), z0, [q[0] - p[0], q[1] - p[1]]), 0, 4.2, 4.6)
      // the frame of the sponsor's sign on top, without the sign
      for (let i = 0; i < 7; i++) { const p = at(6 + (L - 12) * i / 6, 0.7); bar(green, at3(p, z1 - 0.05), at3(p, z1 + 3.4), 0.22, 0.22, true) }
      for (const z of [z1 + 1.2, z1 + 3.2]) bar(green, at3(at(5.8, 0.7), z), at3(at(L - 5.8, 0.7), z), 0.2, 0.2, true)
      for (const s of [4, 10, L - 10, L - 4]) { const p = at(s, 0.7); bar(green, at3(p, 0), at3(p, z0 + 0.1), 0.7) }
      for (let i = 1; i < 4; i++) for (const s of [5.4, L - 5.4]) { const z = z0 + i * 3; bar(green, at3(at(s, 5.2), z), at3(at(s, 1.4), z), 0.2) }
    } else for (const s of [4, L - 4]) obox(green, at(s, 0.7), d, 0.5, 0.5, 8, z0 + 0.1)
  }
  { // left-centre, on the wall between the Monster and the bleachers
    board([36.4, 70.3], [66, 70.3], 16.4, 22.6, 1.1, -1)
    block(green, [[36.4, 70.0], [66.4, 70.0], [66.4, 71.6], [36.4, 71.6]], 0, 12.3, green)
    for (let i = 0; i < (detail ? 5 : 2); i++) { const x = detail ? 38.5 + i * 6.4 : 41 + i * 20; obox(green, [x, 70.9], [1, 0], 0.35, 0.35, 12.2, 16.5) }
    if (detail) { bar(green, [36.4, 70.6, 13.4], [66, 70.6, 13.4], 0.14, 0.14, true); bar(green, [36.4, 71.5, 13.4], [66, 71.5, 13.4], 0.14, 0.14, true) }
  }
  { // right-centre, over the glazed booths behind the bleachers
    const a: XY = [104.2, 48.5], b: XY = [114.0, 18.6], d = unit([b[0] - a[0], b[1] - a[1]]), c = mix(a, b, 0.5), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    obox(green, [c[0] + 1.2 * -d[1], c[1] + 1.2 * d[0]], d, L / 2, 1.1, 12, 17.6, slate, true)
    const m = board(a, b, 17.5, 23.4, 1, -1)
    void m
    const f = wallFrame([c[0] + 0.1 * -d[1], c[1] + 0.1 * d[0]], 12, d), g: Frame = (u, v, w) => { const q = f(u, v, 0); return [q[0] + d[1] * w, q[1] - d[0] * w, q[2]] }
    for (let i = 0; i < (detail ? 9 : 3); i++) { const k0 = detail ? 9 : 3, s = -L / 2 + L * (i + 0.5) / k0; plate(win, g, rect(s - L / k0 / 2 + 0.25, s + L / k0 / 2 - 0.25, 3.2, 5), 0, 0.1) }
    if (detail) for (let i = 0; i <= 8; i++) { const p = mix(a, b, i / 8); bar(mint, at3([p[0] - d[1] * 2.6, p[1] + d[0] * 2.6], 11.8), at3([p[0] - d[1] * 1.2, p[1] + d[0] * 1.2], 23), 0.24, 0.4, true) }
  }
  { // the board on the right-field roof
    const m = board([53.4, -50.2], [68.6, -43.9], 17.6, 23.6, 1, 1)
    for (let i = 0; i < (detail ? 4 : 2); i++) { const p = mix([54.6, -50.2], [67.2, -44.9], i / (detail ? 3 : 1)); obox(green, p, m.d, 0.3, 0.3, 13.4, 17.7) }
    if (detail) for (const s of [0.2, 0.8]) { const p = mix([53.4, -50.6], [68.6, -44.3], s); void p }
  }

  mark('boards')
  // ── the right-field pavilion over the corner, and the green stair tower ──
  {
    const Pv: XY[] = [[103.4, 4.6], [112.2, 4.6], [115.8, -9.6], [105.2, -33.2], [97, -29.4], [102.6, -10]]
    block(green, Pv, 19.2, 20.1, slate, true)
    block(green, [[107.6, 3.6], [111.4, 3.6], [114.8, -9.6], [104.8, -31.8], [102.4, -30.6], [108.6, -10]], 13.45, 19.25, null)
    block(slate, [[106.6, 2.6], [107.7, 2.6], [108.7, -10], [103, -28.8], [102, -28.2], [107.4, -10]], 13.45, 19.25, null)
    for (const q of detail ? [[103.9, 3.8], [103.2, -3], [102.9, -10], [101.4, -16.4], [99.6, -22.8], [97.9, -28.8]] : [[103.9, 3.8], [102.9, -10], [97.9, -28.8]]) post(green, q as XY, 0.24, 13.45, 19.3)
    if (detail) {
      const p: XY = [114.8, -9.6], q: XY = [104.8, -31.8], e = unit([p[0] - q[0], p[1] - q[1]])
      socks(red, white, wallFrame(mix(q, p, 0.62), 14.2, e), 0, 0.2, 3.9) // on the street side (2018 and 2025 photos)
      for (const [x, y] of [[108, 0], [111, -9], [107, -20]]) obox(white, [x, y], [1, 0], 0.7, 0.7, 20.05, 21.3)
    }
    block(mint, [[113.6, 9.6], [120, 11.6], [118.2, 17], [111.9, 15]], 0, 17.2, slate)
    block(green, [[114.8, 6.6], [118.2, 7.8], [117.4, 10.6], [114, 9.6]], 12.2, 13.5, white, true) // the bridge to the pavilion
  }
  mark('rfpav')
  // ── Gate B: the brick wall and its sign on Van Ness Street, the 521 building ──
  {
    const e: XY[] = [[118.8, 8.6], [133.6, -30.2], [138.8, -23.9], [146.3, -14.1], [134.7, 14.2], [132.0, 20.6], [120, 16.6]]
    block(red, e, 0, 9.3, white)
    if (detail) parapet(red, e, 9.25, 10.1, 0.35)
    const a: XY = [104.3, -41.6], b: XY = [133.4, -30.5], d = unit([b[0] - a[0], b[1] - a[1]]), n: XY = [d[1], -d[0]], c = mix(a, b, 0.5), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    obox(red, [c[0] - n[0] * 0.4, c[1] - n[1] * 0.4], d, L / 2, 0.4, 0, 6.0, white, false)
    const f = wallFrame(a, 0, d)
    for (const s of [4, 10.5, 25.5]) plate(green, f, rect(s - 1.9, s + 1.9, 0, 4.7), 0, 0.12)
    sign(wallFrame(mix(a, b, 0.52), 6.0, d), 15.5, 3, 'FENWAY PARK', 1.5)
    // the 521 building's fronts: tall sashes in pale frames
    for (const [p, q] of [[e[1], e[3]], [e[3], e[4]]] as [XY, XY][]) { const g = wallFrame(p, 0, [q[0] - p[0], q[1] - p[1]]), Lq = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.max(1, Math.round(Lq / 5)); if (p === e[1]) { continue } for (let i = 0; i < m; i++) for (const [z0, z1] of [[1.8, 4.3], [5.4, 8.1]]) { const s = Lq * (i + 0.5) / m; if (detail) plate(white, g, rect(s - 1.75, s + 1.75, z0 - 0.2, z1 + 0.2), 0, 0.08); plate(win, g, rect(s - 1.5, s + 1.5, z0, z1), detail ? 0.08 : 0, 0.16) } }
    for (const [p, q] of [[e[1], e[2]], [e[2], e[3]]] as [XY, XY][]) { const g = wallFrame(p, 0, [q[0] - p[0], q[1] - p[1]]), Lq = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.max(1, Math.round(Lq / 5)); for (let i = 0; i < m; i++) for (const [z0, z1] of [[1.8, 4.3], [5.4, 8.1]]) { const s = Lq * (i + 0.5) / m; if (detail) plate(white, g, rect(s - 1.75, s + 1.75, z0 - 0.2, z1 + 0.2), 0, 0.08); plate(win, g, rect(s - 1.5, s + 1.5, z0, z1), detail ? 0.08 : 0, 0.16) } }
  }
  // ── Van Ness Street behind the first-base side ──
  {
    const inner = [PRESS1, 14, 15, 16].map((i) => sta(i).B)
    const st: XY[] = [[14.5, -73.7], [2, -78.2], [-20, -80], [-43.3, -80]]
    block(green, [inner[0], inner[1], inner[2], inner[3], ...st.slice(1)], 9, 17.1, white)
    block(green, [inner[0], inner[1], inner[2], inner[3], ...st.slice(1)], 0, 9, null)
    const V: XY[] = [[-41.9, -80.2], [-41.9, -93.8], [-35, -91.4], [12.6, -74.6], [2, -77.8], [-20, -79.8]]
    block(red, V, 0, 8.8, white)
    if (detail) parapet(red, V, 8.75, 9.6, 0.35, [])
    const a: XY = [-35, -91.4], b: XY = [12.6, -74.6], f = wallFrame(a, 0, [b[0] - a[0], b[1] - a[1]]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = detail ? 9 : 5
    for (let i = 0; i < m; i++) { const s = L * (i + 0.5) / m; if (detail) plate(white, f, rect(s - 1.6, s + 1.6, 5.4, 7.6), 0, 0.08); plate(win, f, rect(s - 1.4, s + 1.4, 5.6, 7.4), detail ? 0.08 : 0, 0.16); if (detail) plate(green, f, rect(s - 1.5, s + 1.5, 0, 3.9), 0, 0.12) }
    // the end wall between the roofed stand and the right-field concourse
    const p = sta(16).B, q = sta(ROOF1).B, d = unit([q[0] - p[0], q[1] - p[1]]), n: XY = [d[1], -d[0]], Lw = Math.hypot(q[0] - p[0], q[1] - p[1]), c = mix(p, q, 0.5)
    obox(green, [c[0] - n[0] * 0.5, c[1] - n[1] * 0.5], d, Lw / 2, 0.5, 5.1, 17.15, green, false)
    obox(red, [c[0] - n[0] * 0.4, c[1] - n[1] * 0.4], d, Lw / 2 + 0.05, 0.55, 0, 5.3, white, false)
    const w = wallFrame([p[0] + n[0] * 0, p[1] + n[1] * 0], 0, d)
    for (let i = 0; i < 4; i++) { const s = Lw * (i + 0.5) / 4; plate(slate, w, rect(s - 2.4, s + 2.4, 6.2, 8.4), 0, 0.1); plate(slate, w, rect(s - 2.4, s + 2.4, 10.2, 12.4), 0, 0.1) }
    if (detail) { // the retired numbers on the street wall, in the order of the 2025 photo: 6 14 45 26 34 42; the others lie behind a tree there and are left out
      const A = sta(19).B, B = sta(CORNER).B, M = sta(20).B
      const nums = ['6', '14', '45', '26', '34', '42']
      nums.forEach((s, i) => { const t = i / 5 * 0.86 + 0.07, two = t < 0.5 ? [A, M, t * 2] as const : [M, B, t * 2 - 1] as const, p0 = mix(two[0], two[1], two[2]), dd = unit([two[1][0] - two[0][0], two[1][1] - two[0][1]]); const f2 = wallFrame(p0, 3.25, dd); text(white, f2, s, 0, 0, { h: 1.5, sw: 0.62, gap: 0.36, depth: 0.09, flat: true }); text(s === '42' ? slate : red, shift(f2, 0.09), s, 0, 0, { h: 1.5, sw: 0.3, gap: 0.36, depth: 0.09, flat: true }); if (i < 5) plate(slate, wallFrame(p0, 1.75, dd), rect(1.6, 4, 0, 1), 0, 0.08) })
      for (let u = 17.4; u < CORNER; u += 0.25) { const q = sta(u).B, dd = along(u, 1), o: XY = unit([q[0] - sta(u).D[0], q[1] - sta(u).D[1]]); obox(Math.round((u - 17.4) * 4) % 2 ? slate : red, [q[0] + o[0] * 0.75, q[1] + o[1] * 0.75], o, 0.6, 0.07, 6.6, 11.4); void dd } // plain player banners
    }
  }

  mark('vanness')
  // ── numbers over the right-field grandstand: 9 4 1 8 27 6 14 45 26 34 42 (order inferred, see header) ──
  if (detail) {
    const nums = ['9', '4', '1', '8', '27', '6', '14', '45', '26', '34', '42']
    nums.forEach((s, i) => {
      const u = 23.55 - i * (23.55 - 21.12) / 10 // from the bleachers' end towards the infield, as read from the field
      const p = sta(u).D, j = Math.floor(u), A = ST[j].D, B = ST[j + 1].D, d = unit([A[0] - B[0], A[1] - B[1]])
      const f = wallFrame(p, 10.35, d)
      plate(white, f, Array.from({ length: 12 }, (_, q): Pt => [0.92 * Math.cos(q * Math.PI / 6), 0.92 + 0.92 * Math.sin(q * Math.PI / 6)]), 0, 0.09)
      text(s === '42' ? slate : red, shift(f, 0.09), s, 0, 0.4, { h: 1.05, sw: 0.24, gap: 0.24, depth: 0.1, sx: s.length > 1 ? 0.8 : 1, flat: true })
    })
  }

  mark('numbers')
  // ── the dugouts, their roofs lettered as in July 2022 ──
  {
    const dug = (c: XY, right: XY, L: number, D: number, word: string, two: boolean) => { // the reader stands in the seats behind, facing the field
      const r = unit(right), up: XY = [-r[1], r[0]], p = (u: number, v: number): XY => [c[0] + r[0] * u + up[0] * v, c[1] + r[1] * u + up[1] * v], z = 1.95
      block(green, [p(-L / 2, -D / 2), p(L / 2, -D / 2), p(L / 2, D / 2), p(-L / 2, D / 2)], 0.6, z, green)
      block(slate, [p(-L / 2 + 0.3, D / 2 - 0.05), p(L / 2 - 0.3, D / 2 - 0.05), p(L / 2 - 0.3, D / 2 + 0.14), p(-L / 2 + 0.3, D / 2 + 0.14)], 0, 1.5)
      const f = roofFrame(c, z, right)
      if (!detail) return
      // the roof's lip, towards the field and at both ends
      for (const [u0, u1, v0, v1] of [[-L / 2, L / 2, D / 2 - 0.18, D / 2 + 0.02], [-L / 2 - 0.02, -L / 2 + 0.18, -D / 2, D / 2 - 0.18], [L / 2 - 0.18, L / 2 + 0.02, -D / 2, D / 2 - 0.18]]) block(green, [p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1)], z - 0.1, z + 0.24, green, true)
      const o = { h: 1.75, sw: 0.62, gap: 0.26, sx: two ? 0.55 : 0.66, serif: true }
      const mid = 1.05
      text(white, f, word, two ? -mid : mid, -0.85, { ...o, depth: 0.08, flat: true }); text(two ? red : green, shift(f, 0.08), word, two ? -mid : mid, -0.85, { ...o, sw: 0.32, depth: 0.09, flat: true })
      socks(red, white, f, two ? L / 2 - 1.1 : -L / 2 + 1.2, -0.95, 1.9)
    }
    dug([-57.7, 4.2], [0, -1], 16.6, 2.9, 'FENWAY PARK', false)
    const q: XY = [-10.9, -40.4]; dug(q, [16.6, 1.5], 17.2, 2.9, 'BOSTON RED SOX', true)
  }

  // ── the foul poles: Pesky's Pole in right, the Fisk Pole on the Monster ──
  for (const [x, y, z0, z1, s] of [[53.2, -23.9, 0, 17.5, 1], [-41.5, 69.0, 0, 24, 1]]) {
    post(white, [x, y], detail ? 0.2 : 0.35, z0, z1)
    if (detail) { const w = unit([x + 41.4, y + 24]), e: XY = [x - w[1] * 0 + 1.1 * (y < 0 ? 0 : 1) * s, y + (y < 0 ? 1.1 : 0)]; bar(white, at3(e, 6), at3(e, z1), 0.1); for (let z = 6; z <= z1; z += 1.6) bar(white, at3([x, y], z), at3(e, z), 0.08) }
  }

  mark('dugouts poles')
  // ── the seven light towers: white lattice, five rows of lamps ──
  const TW: [XY, XY, number, number, number][] = [ // foot, line of the lamp bank, half width, foot height, top
    [[-26.8, 72.6], [1, 0], 5.6, 13.4, 39.4], [[21.4, 72.6], [1, 0], 5.4, 13.4, 41.4], [[-66.6, 52.4], [0.64, 0.77], 7, 17, 41.4],
    [[-87.2, -9.8], [-0.1, 1], 5.6, 24.9, 39.6], [[-25, -71.4], [1, 0.12], 6.2, 24.9, 39.5], [[38.6, -58.2], [0.9, 0.44], 7, 13.4, 41.4], [[100.2, -1.6], [-0.36, 0.93], 7, 13.4, 40.7]]
  const HOME: XY = [-10, 0]
  for (const [c, l, hw, z0, z1] of TW) {
    const u = unit(l); let v: XY = [-u[1], u[0]]; if ((HOME[0] - c[0]) * v[0] + (HOME[1] - c[1]) * v[1] < 0) v = [-v[0], -v[1]]
    const p = (a: number, b: number): XY => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b], zb = z1 - 5.6, foot = z0 < 20
    if (!detail) { obox(white, c, u, 0.9, 0.9, z0 - 0.2, zb); obox(white, p(0, 1.6), u, hw, 0.6, zb, z1); face(lamp, ([[-1, 0.6], [1, 0.6], [1, 5], [-1, 5]] as XY[]).map(([e, g]) => at3(p(e * (hw - 0.6), 2.3), zb + g)), [v[0], v[1], 0]); if (foot) obox(white, c, u, 1.6, 1.6, z0 - 0.2, z0 + 4); continue }
    const w = 1.15, legs: [number, number][] = [[-w, -w], [w, -w], [w, w], [-w, w]], zs = foot ? z0 + 5 : z0
    for (const [a, b] of legs) {
      if (foot) bar(white, at3(p(a * 2.1, b * 2.1), z0 - 0.1), at3(p(a, b), zs), 0.3, 0.3, true)
      bar(white, at3(p(a, b), zs - 0.05), at3(p(a, b), z1), 0.26, 0.26, true)
    }
    const m = Math.round((zb - zs) / 3)
    for (let i = 0; i <= m; i++) {
      const z = lerp(zs, zb, i / m), zn = lerp(zs, zb, (i + 1) / m)
      for (let j = 0; j < 4; j++) { const a = legs[j], b = legs[(j + 1) % 4]; bar(white, at3(p(...a), z), at3(p(...b), z), 0.15); if (i < m) bar(white, at3(p(...(i % 2 ? a : b)), z), at3(p(...(i % 2 ? b : a)), zn), 0.15) }
    }
    if (foot) for (let j = 0; j < 4; j++) { const a = legs[j], b = legs[(j + 1) % 4]; bar(white, at3(p(a[0] * 2.1, a[1] * 2.1), z0), at3(p(...b), zs), 0.2); bar(white, at3(p(a[0] * 2.1, a[1] * 2.1), z0 + 0.1), at3(p(b[0] * 2.1, b[1] * 2.1), z0 + 0.1), 0.24) }
    // the bank: rails, uprights, brackets, lamps
    const rows = 5, y = 1.75
    for (let i = 0; i < rows; i++) {
      const z = zb + 0.35 + i * 1.18
      bar(white, at3(p(-hw, y - 0.35), z), at3(p(hw, y - 0.35), z), 0.16, 0.16, true)
      const nl = Math.round(hw * 2 / 1.6)
      for (let j = 0; j < nl; j++) { // a lamp: a square face towards the field, its housing tapering to the rail
        const a0 = -hw + 0.7 + (2 * hw - 1.4) * j / (nl - 1), q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([e, g]) => at3(p(a0 + e * 0.46, y + 0.3), z + 0.32 + g * 0.42)), e0 = at3(p(a0, y - 0.35), z + 0.2)
        face(white, q, [v[0], v[1], 0])
        face(lamp, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([e, g]) => at3(p(a0 + e * 0.34, y + 0.37), z + 0.32 + g * 0.3)), [v[0], v[1], 0]) // the lens, lit at night
        const n0: V3[] = q.map((c1) => { const m = [c1[0] - e0[0] - v[0] * 0.5, c1[1] - e0[1] - v[1] * 0.5, c1[2] - e0[2]], h = Math.hypot(...m); return [m[0] / h, m[1] / h, m[2] / h] })
        for (let i1 = 0; i1 < 4; i1++) { const j1 = (i1 + 1) % 4, o = [0, 0]; white.tri(q[i1], q[j1], e0, o, o, o, [n0[i1], n0[j1], [-v[0], -v[1], 0]]) }
      }
    }
    for (const a of [-hw, -hw / 2, hw / 2, hw]) bar(white, at3(p(a, y - 0.4), zb), at3(p(a, y - 0.4), z1), 0.18, 0.18, true)
    for (const a of [-1, 1]) { bar(white, at3(p(a * w, w), zb - 3.2), at3(p(a * hw * 0.75, y - 0.4), zb + 0.1), 0.18); for (const z of [zb + 0.2, z1 - 0.3]) bar(white, at3(p(a * w, 0), z), at3(p(a * w, y - 0.3), z), 0.18) }
  }

  mark('towers')
  for (const p of [red, green, mint, white, slate, win, lamp]) { p.pos = p.pos.map((v) => Math.round(v * 1e5) / 1e5 + 0); p.nrm = p.nrm.map((v) => Math.round(v * 2000) / 2000 + 0) }
  // lit at night: the lamp banks, and the white sign over the press box
  const lit = (p: V3) => (p[2] > 33.6 && !(Math.abs(p[0] + 60) < 12 && Math.abs(p[1] + 52) < 12) ? 1 : p[2] > 27.4 && p[2] < 30.3 && Math.hypot(p[0] + 60.5, p[1] + 50) < 9 ? 0.7 : 0)
  if (!detail) green.take(slate) // the low model's six materials: the two dark tones share one
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: red, material: finish('fenway-red', 0xa9463f) },
    { part: green, material: finish('fenway-green', 0x3f7560) },
    { part: mint, material: finish('fenway-mint-roof', 0x7fc4b4) },
    { part: white, material: { ...finish('fenway-white', 0xd2d1ca), floodlight: lit } },
    { part: slate, material: finish('fenway-slate-blue', 0x4a5568) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: FLOODLIGHT },
  ]
  return parts
}

if (import.meta.main) {
  const extras = { height: 41.4, anchor: [42.3464607, -71.097272], bearing: 0 }
  await save('bos-fenway-park', 'Fenway Park', build(false), extras, 6500)
  const fine = build(true), n = fine.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb('Fenway Park', fine, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  console.log(fine.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  if (n > 40000 && !process.env.DRAFT) throw new Error(`Detail triangle budget exceeded: ${n}`)
  if (glb.length > 1460000 && !process.env.DRAFT) throw new Error(`Detail file budget exceeded: ${glb.length}`)
  const path = new URL('../models/bos-fenway-park.detail.glb', import.meta.url).pathname
  await Bun.write(path, glb)
  console.log(`${path}: ${n} triangles, ${glb.length} bytes`)
}
