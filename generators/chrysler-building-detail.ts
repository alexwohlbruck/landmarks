/**
 * Chrysler Building (1930, William Van Alen), Manhattan, close-up model:
 * original procedural geometry, CC0-1.0.
 * Run: bun generators/chrysler-building-detail.ts
 *
 * Same frame, placement, setbacks and heights as `chrysler-building.ts`,
 * which gives their sources. What it adds, read from the photographs listed
 * there (Highsmith's and Shankbone's above all, both public domain):
 * - the shaft window by window: three columns of paired windows between white
 *   piers with grey spandrels, and black-brick bands round the corners with
 *   three windows a storey on the long faces and two on the short ones;
 * - the step ten metres below the eagles, where the corners stop and only
 *   the middle of each face goes on up;
 * - the brick arch of the crown: a tall pair of windows under a round head,
 *   seven storeys of single windows beside it, and two small ones over it;
 * - the seven steel arches with their rolled rims, standing seams fanned
 *   round each arch, and 8, 5, 5, 5, 3, 2 and 1 triangular windows a face,
 *   each in a deep steel V with the lights along its edges;
 * - the eagles' heads with their collars, the winged radiator caps, the
 *   wheel-hub frieze under them and the zigzag frieze one setback down;
 * - the lower floors' windows, the dark granite foot and the two portals.
 *
 * Two shapes differ from the far model, as the photographs show them: the
 * shaft is full width up to 201.5 m (not 185 m), and the first steel arch is
 * 10.2 m wide each side (not 9.5 m).
 * Estimated: the lower floors' bay counts, sizes of single windows, the
 * friezes' spacing, the granite foot, the portals' glazing, the thickness of
 * rims and seams.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { arch, bays, Face, fill, flat, panes, rect, rod, shaded, solid, turn, turned, unit, writeCloser, type Rect, type XY } from './closer-kit'

const brick = new Part(), dark = new Part(), grey = new Part(), granite = new Part(), window = new Part(), roof = new Part()
const steel = new Part(), rims = new Part(), crownGlass = new Part(), tubes = new Part(), entrance = new Part()

const CX = -8.4, CY = 7
const X0 = -22.7, X1 = 6, Y0 = -10.7, Y1 = 24.2
/** The 31st-floor setback, a storey of the shaft, the step at the 61st and the eagles' terrace. */
const SETBACK = 90, UP = 3.717, STEP = SETBACK + 30 * UP, TERRACE = 211.5

// -------------------------------------------------------- lower floors, 0-90 m
type Box = [number, number, number, number, number]
const SHAFT: Box = [X0, Y0, X1, Y1, STEP]
const boxes: Box[] = [
  SHAFT,
  [-40.5, -6.6, 15, 19, 15], [15, 4.7, 19.5, 19, 15], [-40.5, 18.8, 23.3, 37.5, 56], [-40.5, -25.3, 11.6, -16, 56], [-40.5, -16, 12.6, -6.6, 56],
  [-34.8, -19, 12.6, -6.6, 70], [-34.8, 18.8, 17.4, 31.7, 70],
  [-32, -16.5, 14.1, -6.4, 80], [-32, 18.8, 14.7, 29, 80],
  [X0, -13.4, 5.8, Y0, SETBACK], [X0, Y1, 6, 26, SETBACK],
]
const cuts = (i: 0 | 1) => [...new Set(boxes.flatMap((b) => [b[i], b[i + 2]]))].sort((a, b) => a - b)
const xs = cuts(0), ys = cuts(1)
/** The tallest box over a cell of the plan, and its height. */
const over = ys.slice(1).map((y, j) => xs.slice(1).map((x, i) => {
  const mx = (x + xs[i]) / 2, my = (y + ys[j]) / 2
  return boxes.filter((b) => mx > b[0] && mx < b[2] && my > b[1] && my < b[3]).reduce<Box | undefined>((a, b) => (a && a[4] >= b[4] ? a : b), undefined)
}))
const high = (i: number, j: number) => over[j]?.[i]?.[4] ?? 0
type Wall = { a: XY; b: XY; lo: number; hi: number }
const walls: Wall[] = []
function wallAt(a: XY, b: XY, i: number, j: number, lo: number) {
  const hi = high(i, j)
  if (hi <= lo || over[j][i] === SHAFT) return
  const last = walls.find((w) => w.lo === lo && w.hi === hi && w.b[0] === a[0] && w.b[1] === a[1]
    && (w.a[0] === w.b[0]) === (a[0] === b[0]) && Math.sign(w.b[0] - w.a[0]) === Math.sign(b[0] - a[0]) && Math.sign(w.b[1] - w.a[1]) === Math.sign(b[1] - a[1]))
  if (last) last.b = b
  else walls.push({ a, b, lo, hi })
}
const I = xs.slice(1).map((_, i) => i), J = ys.slice(1).map((_, j) => j)
for (const j of J) for (const i of I) wallAt([xs[i], ys[j]], [xs[i + 1], ys[j]], i, j, high(i, j - 1))
for (const j of J) for (const i of [...I].reverse()) wallAt([xs[i + 1], ys[j + 1]], [xs[i], ys[j + 1]], i, j, high(i, j + 1))
for (const i of I) for (const j of J) wallAt([xs[i + 1], ys[j]], [xs[i + 1], ys[j + 1]], i, j, high(i + 1, j))
for (const i of I) for (const j of [...J].reverse()) wallAt([xs[i], ys[j + 1]], [xs[i], ys[j]], i, j, high(i - 1, j))
for (const j of J) for (const i of I) {
  const h = high(i, j)
  if (h && over[j][i] !== SHAFT) fill(roof, rect(xs[i], ys[j], xs[i + 1], ys[j + 1]), h)
}

for (const { a, b, lo, hi } of walls) {
  const f = new Face(a, b), L = f.length, n = Math.max(1, Math.round(L / 3.3)), low = hi < 20
  const zone = (z0: number, z1: number, draw: (z0: number, z1: number) => void) => { const u = Math.max(lo, z0), v = Math.min(hi, z1); if (v - u > 2.4) draw(u, v); else if (v > u) f.wall(brick, { s0: 0, s1: L, z0: u, z1: v }) }
  if (L < 2) { f.wall(brick, { s0: 0, s1: L, z0: lo, z1: hi }); continue }
  const storeys = (z0: number, z1: number) => Math.max(1, Math.round((z1 - z0) / 3.6))
  zone(0, 6.4, (z0, z1) => bays(f, granite, window, { z0, z1, floors: 1, bays: Math.max(1, Math.round(L / 4.6)), pier: 1.3, band: 1.8, depth: 0.5 }))
  zone(6.4, 56, (z0, z1) => bays(f, brick, window, { z0, z1, floors: storeys(z0, z1), bays: n, pier: 1.4, band: 1.55, depth: 0.32, under: false }))
  // Floors 17 to 20 run upwards, the next three across.
  zone(56, 70, (z0, z1) => bays(f, brick, window, { z0, z1, floors: storeys(z0, z1), bays: n, pier: 1.25, band: 1.6, bandDepth: 0.2, bandPart: grey, depth: 0.38, under: false }))
  zone(70, 77.2, (z0, z1) => bays(f, brick, window, { z0, z1, floors: storeys(z0, z1), bays: n, pier: 1.3, band: 1.6, pierPart: dark, depth: 0.32, under: false }))
  zone(77.2, 80, () => 0)
  zone(80, 86.6, (z0, z1) => bays(f, brick, window, { z0, z1, floors: 2, bays: n, pier: 1.3, band: 1.5, pierPart: dark, depth: 0.32, under: false }))
  zone(86.6, 90, () => 0)
  if (hi >= 80 && lo < 77.2 || (hi > 86.6 && lo < 86.6)) {
    // The frieze under the coping: zigzags at the 24th floor, wheel hubs at the 30th.
    const z = hi >= 86.7 ? 86.6 : 77.2, m = Math.max(1, Math.round(L / 2.9)), w = L / m
    f.wall(brick, { s0: 0, s1: L, z0: z, z1: hi })
    for (let k = 0; k < m; k++) {
      const s = (k + 0.5) * w
      if (z === 77.2) for (const [h, d, p] of [[2.3, 0.05, grey], [1.2, 0.1, dark]] as [number, number, Part][])
        p.tri(f.at(s - w / 2 * h / 2.3, z + 0.1, d), f.at(s + w / 2 * h / 2.3, z + 0.1, d), f.at(s, z + 0.1 + h, d), undefined, undefined, undefined, [f.n, f.n, f.n])
      else hub(f, s, z + 1.6)
    }
  }
  f.block(hi === 15 ? granite : brick, { s0: 0, s1: L, z0: hi, z1: hi + (low ? 0.7 : 1) }, -0.45, 0.12, { ends: true, top: true, under: false })
  flat(hi === 15 ? granite : brick, f.at(0.3, hi, -0.45), f.at(L - 0.3, hi, -0.45), f.at(L - 0.3, hi + (low ? 0.7 : 1), -0.45), f.at(0.3, hi + (low ? 0.7 : 1), -0.45), [-f.n[0], -f.n[1], 0])
  if (lo < 56 && hi >= 56) f.block(brick, { s0: -0.15, s1: L + 0.15, z0: 55.2, z1: 55.8 }, 0, 0.25, { ends: true, top: true, under: false })
}
/** A wheel in the 30th-floor frieze: a grey tyre and a steel hub cap. */
function hub(f: Face, s: number, z: number) {
  const at = (r: number, k: number, d: number) => f.at(s + r * Math.cos(k * Math.PI / 5), z + r * Math.sin(k * Math.PI / 5), d)
  for (let k = 0; k < 10; k++) {
    grey.tri(f.at(s, z, 0.05), at(1.15, k, 0.05), at(1.15, k + 1, 0.05), undefined, undefined, undefined, [f.n, f.n, f.n])
    steel.tri(f.at(s, z, 0.35), at(0.55, k, 0.08), at(0.55, k + 1, 0.08), undefined, undefined, undefined, [f.n, f.n, f.n])
  }
}

// ------------------------------------------------------------ the shaft, to 211.5 m
/** Half the width of the part of a face that goes on up past the step. */
const LONG = 9.6, SHORT = 9.4
const shaft = [
  { f: new Face([X0, Y1], [X0, Y0]), mid: Y1 - CY, half: LONG, foot: 15, between: [Y1 - 18.8, Y1 + 6.6] },
  { f: new Face([X0, Y0], [X1, Y0]), mid: CX - X0, half: SHORT, foot: SETBACK, between: [0, X1 - X0] },
  { f: new Face([X1, Y0], [X1, Y1]), mid: CY - Y0, half: LONG, foot: 0, between: [-6.6 - Y0, 18.8 - Y0] },
  { f: new Face([X1, Y1], [X0, Y1]), mid: X1 - CX, half: SHORT, foot: SETBACK, between: [0, X1 - X0] },
]
const LAST = TERRACE - 1.6
for (const { f, mid, half, foot, between } of shaft) {
  const L = f.length, long = half === LONG
  // The middle: a slot from top to bottom for each pair of windows, grey spandrels across it.
  const slots = [-4.9, 0, 4.9].map((c): Rect => ({ s0: mid + c - 1.55, s1: mid + c + 1.55, z0: foot + 0.8, z1: c === 0 && long ? TERRACE : LAST }))
  f.wall(brick, { s0: mid - half, s1: mid + half, z0: foot, z1: TERRACE }, slots)
  for (const r of slots) {
    const below = Math.ceil((SETBACK - r.z0) / UP), z0 = SETBACK - below * UP, floors = below + 32
    f.opening(brick, null, r, 0.5)
    f.glass(window, { ...r, z0, z1: z0 + floors * UP }, -0.5, 2, floors)
    if (r.z1 > z0 + floors * UP) f.panel(grey, { ...r, z0: z0 + floors * UP }, -0.4)
    for (let k = 0; k <= floors; k++) {
      const z = z0 + k * UP, lo = Math.max(r.z0, z - 0.75), hi = Math.min(r.z1, z + 0.75)
      if (hi > lo) f.block(grey, { ...r, z0: lo, z1: hi }, -0.5, -0.28, { ends: false, top: true, under: false })
    }
    const m = (r.s0 + r.s1) / 2
    f.block(brick, { ...r, s0: m - 0.19, s1: m + 0.19 }, -0.5, -0.05, { ends: true, top: false, under: false })
  }
  // The corners: ribbons of windows with black brick between them.
  for (const side of [0, 1]) {
    const [s0, s1] = side ? [mid + half, L] : [0, mid - half], w = s1 - s0, n = long ? 3 : 2, outer = long ? 2.1 : 1.2
    const r: Rect = side ? { s0: s0 + 0.25, s1: s1 - outer, z0: SETBACK, z1: STEP } : { s0: s0 + outer, s1: s1 - 0.25, z0: SETBACK, z1: STEP }
    const lower = side ? [s0, Math.min(s1, between[1])] : [Math.max(s0, between[0]), s1]
    if (foot < SETBACK) {
      // Above the blocks at 80 m the corners stand free.
      f.wall(brick, { s0: lower[0], s1: lower[1], z0: foot, z1: 80 })
      f.wall(brick, { s0, s1, z0: 80, z1: SETBACK })
    }
    if (w < 1) continue
    f.wall(brick, { s0, s1, z0: SETBACK, z1: STEP }, [r])
    f.opening(brick, null, r, 0.4)
    const step = (r.s1 - r.s0 + 0.95) / n
    f.glass(window, { ...r, s0: r.s0 - 0.475, s1: r.s0 - 0.475 + n * step }, -0.4, n, 30)
    for (let i = 1; i < n; i++) { const s = r.s0 - 0.475 + i * step; f.block(dark, { ...r, s0: s - 0.475, s1: s + 0.475 }, -0.4, -0.06, { ends: true, top: false, under: false }) }
    for (let k = 0; k <= 30; k++) {
      const z = SETBACK + k * UP
      f.block(brick, { ...r, z0: Math.max(SETBACK, z - 0.8), z1: Math.min(STEP, z + 0.8) }, -0.4, 0, { ends: false, top: k < 30, under: false })
      // Two thin dark courses a storey run on to the corner.
      if (k < 30) for (const h of [1.05, 2.3]) f.panel(dark, { s0: side ? r.s1 : s0, s1: side ? s1 : r.s0, z0: z + h, z1: z + h + 0.36 }, 0.03)
    }
  }
  // Copings of the terrace, broken where the brick arch goes on up.
  for (const [a, b] of long ? [[mid - half, mid - 7.6], [mid + 7.6, mid + half]] : [[mid - half, mid + half]])
    f.block(brick, { s0: a, s1: b, z0: TERRACE, z1: TERRACE + 0.7 }, -0.4, 0.05, { ends: true, top: true, under: false })
}
// The notches at the four corners above the step, and what carries the crown's corners there.
for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
  const at = (x: number, y: number): XY => [CX + sx * x, CY + sy * y], HX = sx < 0 ? CX - X0 : X1 - CX, HY = sy < 0 ? CY - Y0 : Y1 - CY, B = 12.9
  const box = (x0: number, y0: number, x1: number, y1: number) => { const [a, b] = [at(x0, y0), at(x1, y1)]; return rect(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])) }
  fill(roof, box(SHORT, LONG, HX, HY), STEP)
  const face = (a: XY, b: XY) => { const f = new Face(a, b), out = [f.n[0] * sx, f.n[1] * sy]; return out[0] + out[1] > 0 ? f : new Face(b, a) }
  const side = face(at(SHORT, LONG), at(SHORT, HY)), front = face(at(SHORT, LONG), at(HX, LONG))
  for (const [f, n] of [[side, 3], [front, 2]] as [Face, number][]) {
    const far = f.a[0] === at(SHORT, LONG)[0] && f.a[1] === at(SHORT, LONG)[1], w = 1.35, gap = 0.45, all = n * w + (n - 1) * gap, from = far ? f.length - all - 0.9 : 0.9
    const holes = Array.from({ length: n }, (_, i): Rect => ({ s0: from + i * (w + gap), s1: from + i * (w + gap) + w, z0: STEP + 2.4, z1: STEP + 4.5 }))
    f.wall(brick, { s0: 0, s1: f.length, z0: STEP, z1: TERRACE }, holes)
    for (const h of holes) f.opening(brick, window, h, 0.3)
    f.block(brick, { s0: 0, s1: f.length, z0: TERRACE, z1: TERRACE + 0.7 }, -0.4, 0.05, { ends: true, top: true, under: false })
  }
  // The step's own low edge.
  for (const f of [face(at(HX, LONG), at(HX, HY)), face(at(SHORT, HY), at(HX, HY))]) f.block(brick, { s0: 0, s1: f.length, z0: STEP, z1: STEP + 0.7 }, -0.4, 0.05, { ends: true, top: true, under: false })
  solid(brick, roof, box(SHORT, LONG, B, B), TERRACE - 4, TERRACE, 0)
}
fill(roof, rect(CX - SHORT, Y0, CX + SHORT, Y1), TERRACE)
fill(roof, rect(X0, CY - LONG, CX - SHORT, CY + LONG), TERRACE)
fill(roof, rect(CX + SHORT, CY - LONG, X1, CY + LONG), TERRACE)

// ----------------------------------------------------------------- the crown
/** A point on the crown: which of four faces, along it, out from the axis, up. */
const place = (face: number, s: number, d: number, z: number): V3 => {
  const a = face * Math.PI / 2
  return [CX + s * Math.cos(a) - d * Math.sin(a), CY + s * Math.sin(a) + d * Math.cos(a), z]
}
/** A direction on it, as a unit normal. */
const facing = (face: number, s: number, d: number, z: number): V3 => {
  const a = face * Math.PI / 2, l = Math.hypot(s, d, z)
  return [(s * Math.cos(a) - d * Math.sin(a)) / l, (s * Math.sin(a) + d * Math.cos(a)) / l, z / l]
}
type Along = { s: number; z: number; ns: number; nz: number }
/** Run a moulding along a line on a face; `profile` is (outwards in the face, out of the face), from the front round to the back. */
function sweep(p: Part, face: number, line: Along[], profile: XY[], depth: (z: number) => number) {
  const at = (q: Along, [o, d]: XY) => place(face, q.s + q.ns * o, depth(q.z) + d, q.z + q.nz * o)
  for (let k = 0; k + 1 < profile.length; k++) {
    const [no, nd] = unit(-(profile[k + 1][1] - profile[k][1]), profile[k + 1][0] - profile[k][0])
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]], n = (q: Along) => facing(face, q.ns * no, nd, q.nz * no)
      shaded(p, [at(a, profile[k]), at(b, profile[k]), at(b, profile[k + 1]), at(a, profile[k + 1])], [n(a), n(b), n(b), n(a)])
    }
  }
}
/** Where the crown's walls start to lean in. */
const LEAN = 238.5
/** Up one leg, round an arch and down the other. */
const stilted = (r: number, foot: number, spring: number, steps: number): Along[] => [
  { s: -r, z: foot, ns: -1, nz: 0 }, ...(spring > LEAN + 1 && foot < LEAN ? [{ s: -r, z: LEAN, ns: -1, nz: 0 }] : []),
  ...Array.from({ length: steps + 1 }, (_, i): Along => { const a = Math.PI * (1 - i / steps); return { s: r * Math.cos(a), z: spring + r * Math.sin(a), ns: Math.cos(a), nz: Math.sin(a) } }),
  ...(spring > LEAN + 1 && foot < LEAN ? [{ s: r, z: LEAN, ns: 1, nz: 0 }] : []), { s: r, z: foot, ns: 1, nz: 0 },
]

/** The brick arch on each face, and the seven storeys behind it. */
const R = 6.7, SPRING = 230.55, ROWS = Array.from({ length: 7 }, (_, i) => TERRACE + 0.75 + i * 3.27)
for (let k = 0; k < 4; k++) {
  const d = k % 2 ? 14.35 : 14.9, a = place(k, R, d, 0), b = place(k, -R, d, 0), f = new Face([a[0], a[1]], [b[0], b[1]])
  const top = (s: number) => SPRING + Math.sqrt(Math.max(0, R * R - (s - R) ** 2)), HEAD = 234.2, W = 5.6
  const r = (c: number, w: number, z0: number, z1: number): Rect => ({ s0: R + c - w / 2, s1: R + c + w / 2, z0, z1 })
  const singles = ROWS.flatMap((z) => [-4.2, 4.2].map((c) => r(c, 1.35, z, z + 1.95)))
  const middle = r(0, 3.5, TERRACE, HEAD)
  f.wall(brick, { s0: R - W, s1: R + W, z0: TERRACE, z1: HEAD }, [middle, ...singles])
  for (const h of singles) f.opening(brick, window, h, 0.35)
  // The tall pair goes on from the shaft and ends in a round head.
  arch(f, brick, null, middle, 0.8, 0.5, 12)
  f.glass(window, { ...middle, z0: TERRACE - 0.65, z1: TERRACE - 0.65 + 7 * 3.27 }, -0.5, 2, 7)
  ROWS.slice(1).forEach((z) => f.block(grey, { ...middle, z0: z - 1.3, z1: z }, -0.5, -0.3, { ends: false, top: true, under: false }))
  f.block(brick, { ...middle, s0: R - 0.19, s1: R + 0.19, z1: 233.2 }, -0.5, -0.05, { ends: true, top: false, under: false })
  // Beside and above that, the wall follows the arch.
  const small = [-1.87, 1.87].map((c) => r(c, 1.15, 234.9, 236.1))
  const at = [...new Set([0, 0.3, 0.7, R - W, 2.2, 3.3, ...small.flatMap((h) => [h.s0, h.s1]), R, ...[2.2, 3.3, 0.7, 0.3, 0, R - W].map((s) => 2 * R - s)])].sort((x, y) => x - y)
  for (let i = 0; i + 1 < at.length; i++) {
    const [s0, s1] = [at[i], at[i + 1]], m = (s0 + s1) / 2, hole = small.find((h) => m > h.s0 && m < h.s1), foot = Math.abs(m - R) > W ? TERRACE : HEAD
    if (hole) f.panel(brick, { s0, s1, z0: foot, z1: hole.z0 })
    flat(brick, f.at(s0, hole?.z1 ?? foot), f.at(s1, hole?.z1 ?? foot), f.at(s1, top(s1)), f.at(s0, top(s0)), f.n)
  }
  for (const h of small) f.opening(brick, window, h, 0.35)
  for (const z of ROWS.slice(0, 6)) for (const h of [0.15, 1.45]) for (const s of [0, 2 * R - 1.7]) f.panel(grey, { s0: s, s1: s + 1.7, z0: z + h, z1: z + h + 0.36 }, 0.03)
  // Steel wraps its edge and runs back over the top.
  sweep(steel, k, stilted(R, TERRACE, SPRING, 20), [[0, 0], [0.15, 0.12], [0.5, 0.05], [0.8, -0.35], [0.8, -2.2]], () => d)
}

/**
 * The seven steel arches. Each stands on a face `d` from the axis, which
 * leans in as `lean` says, and is `half` wide each side; heights and widths
 * are the far model's, traced from the Shankbone photograph.
 */
type Tier = { foot: number; top: number; half: number; span: number; lean: [number, number][]; stilted: boolean; fan: number[]; base: number; seams: number; steps: number }
const tiers: Tier[] = [
  { foot: TERRACE, top: 246.8, half: 10.2, span: 10.4, lean: [[TERRACE, 12.8], [238.5, 12.8], [246.8, 11.2]], stilted: true, fan: [-93, -67, -40, -13, 13, 40, 67, 93], base: 2.4, seams: 48, steps: 26 },
  { foot: TERRACE, top: 254.1, half: 11.5, span: 12.5, lean: [[TERRACE, 12.5], [238.5, 12.5], [246.8, 11], [254.1, 10]], stilted: true, fan: [-54, -27, 0, 27, 54], base: 3.2, seams: 44, steps: 26 },
  { foot: 240, top: 261.4, half: 10, span: 10, lean: [[240, 10], [256, 9.8], [261.4, 8]], stilted: false, fan: [-54, -27, 0, 27, 54], base: 3.2, seams: 36, steps: 24 },
  { foot: 257, top: 268.5, half: 7.9, span: 7.9, lean: [[257, 7.9], [263.5, 7.6], [268.5, 6.3]], stilted: false, fan: [-54, -27, 0, 27, 54], base: 2.7, seams: 30, steps: 20 },
  { foot: 264, top: 275.5, half: 5.5, span: 5.5, lean: [[264, 5.5], [275.5, 4.25]], stilted: false, fan: [-32, 0, 32], base: 2.3, seams: 22, steps: 16 },
  { foot: 271, top: 284.5, half: 3.9, span: 3.9, lean: [[271, 3.9], [284.5, 2.4]], stilted: false, fan: [-17, 17], base: 1.6, seams: 12, steps: 14 },
  { foot: 279, top: 295.5, half: 2.2, span: 2.2, lean: [[279, 2.2], [295.5, 0.75]], stilted: false, fan: [0], base: 1.5, seams: 6, steps: 10 },
]
const depthOf = (t: Tier) => (z: number) => {
  const l = t.lean
  for (let i = 1; i < l.length; i++) if (z <= l[i][0]) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * Math.max(0, (z - l[i - 1][0]) / (l[i][0] - l[i - 1][0]))
  return l[l.length - 1][1]
}
const pointed = (t: Tier) => t === tiers[6]
/** Height of an arch `s` from its middle. */
const over0 = (t: Tier, s: number) => {
  const u = Math.min(1, Math.abs(s) / t.half)
  if (t.stilted) return t.top - t.half + Math.sqrt(1 - u * u) * t.half
  return t.foot + (t.top - t.foot) * (pointed(t) ? 1 - u : Math.sqrt(1 - u * u))
}
/** An arch's line with its outward direction, from left to right. */
function outline(t: Tier): Along[] {
  if (t.stilted) return stilted(t.half, t.foot, t.top - t.half, t.steps)
  const at = (i: number): XY => { const s = -t.half * Math.cos(Math.PI * i / t.steps); return [s, over0(t, s)] }
  const line = Array.from({ length: t.steps + 1 }, (_, i): Along => {
    const [s, z] = at(i), [a, b] = [at(Math.max(0, i - 1)), at(Math.min(t.steps, i + 1))], [ns, nz] = unit(-(b[1] - a[1]), b[0] - a[0])
    return { s, z, ns, nz }
  })
  // The fourth arch starts above the shoulder of the third, so it gets legs.
  const under = t === tiers[3] ? over0(tiers[2], t.half) - 0.5 : t.foot
  return under < t.foot ? [{ s: -t.half, z: under, ns: -1, nz: 0 }, ...line, { s: t.half, z: under, ns: 1, nz: 0 }] : line
}
tiers.forEach((t, k) => {
  const front = tiers[k - 1] as Tier | undefined, next = tiers[k + 1] as Tier | undefined, depth = depthOf(t), line = outline(t)
  /** Where the arch in front hides this face. */
  const hidden = (s: number) => front ? (Math.abs(s) < front.half ? over0(front, s) : t.foot) : (Math.abs(s) < 7.4 ? SPRING + Math.sqrt(7.4 ** 2 - s * s) : t.foot)
  const ss = [...new Set([...(t.span > t.half ? [-t.span, t.span] : []), ...line.map((q) => q.s), ...(front ? [-front.half, front.half] : [-7.4, 7.4])])].sort((a, b) => a - b)
  const centre = front ? Math.max(front.foot, front.top - front.half) : SPRING
  for (let f = 0; f < 4; f++) {
    const at = (s: number, z: number, d = 0) => place(f, s, depth(z) + d, z)
    for (let i = 0; i + 1 < ss.length; i++) {
      const [a, b] = [ss[i], ss[i + 1]], m = (a + b) / 2, e = (b - a) * 1e-3
      let lo = [hidden(a + e) - 0.5, hidden(b - e) - 0.5].map((z) => (k === 3 ? z : Math.max(t.foot, z)))
      const hi = [over0(t, a), over0(t, b)]
      if (Math.min(hi[0] - lo[0], hi[1] - lo[1]) < 0 || Math.abs(m) > t.span) continue
      for (const z of [...t.lean.slice(1, -1).map((l) => l[0]), 1e9]) {
        const up = hi.map((h) => Math.min(h, z)), mid = (lo[0] + up[0] + lo[1] + up[1]) / 4
        if (up[0] <= lo[0] && up[1] <= lo[1]) continue
        const n = facing(f, 0, 1, -(depth(mid + 0.2) - depth(mid - 0.2)) / 0.4)
        shaded(steel, [at(a, lo[0]), at(b, lo[1]), at(b, Math.max(lo[1], up[1])), at(a, Math.max(lo[0], up[0]))], [n, n, n, n])
        lo = [Math.max(lo[0], up[0]), Math.max(lo[1], up[1])]
      }
      // The roof behind the arch runs back to the axis, where the four meet;
      // a stilted arch's shoulders only reach the next arch's face. Where the
      // arch is wider than the crown is deep, it would cover the face round the corner.
      const deep = depth((hi[0] + hi[1]) / 2), back = Math.abs(m) > t.half && next ? depthOf(next)(hi[0]) - 0.4 : Math.max(Math.abs(a), Math.abs(b)) > deep - 0.02 ? deep - 0.7 : 0, r = (s: number): V3 => Math.abs(m) > t.half ? [0, 0, 1] : facing(f, s / t.half, 0, 0.25 + (hi[0] + hi[1]) / 2 - t.top + t.half > 0 ? 1 : 0.4)
      shaded(steel, [at(a, hi[0]), at(b, hi[1]), place(f, b, back, hi[1]), place(f, a, back, hi[0])], [r(a), r(b), r(b), r(a)])
    }
    // The rolled rim.
    const w = Math.min(0.45, t.half * 0.12)
    sweep(rims, f, line, [[-w, 0], [-w * 0.8, w * 0.75], [w * 0.5, w * 0.6], [w, -w * 0.5]], depth)

    // Seams and windows fan out round the arch in front.
    const inner = (a: number) => { let r = 0.2; while (r < 14 && centre + r * Math.cos(a) < hidden(r * Math.sin(a)) + 1e-6 && Math.abs(r * Math.sin(a)) < (front?.half ?? 7.4)) r += 0.05; return r + 0.35 }
    const outer = (a: number) => { let r = 0.2; while (r < 30 && centre + r * Math.cos(a) < over0(t, r * Math.sin(a)) && Math.abs(r * Math.sin(a)) < t.half) r += 0.05; return r - w * 0.7 }
    const on = (r: number, a: number, d: number) => at(r * Math.sin(a), centre + r * Math.cos(a), d)
    const glass = t.fan.map((g) => { const a = g * Math.PI / 180, r0 = inner(a), r1 = outer(a); return { a, r0, tip: r0 + (r1 - r0) * 0.7, h: Math.asin(Math.min(0.9, t.base / 2 / r0)) } })
    /** Radii along a ray at which the face changes its lean. */
    const stops = (a: number, from: number, to: number) => [from, ...t.lean.slice(1, -1).map((l) => (l[0] - centre) / Math.cos(a)).filter((r) => r > from + 0.3 && r < to - 0.3), to]
    for (const { a, r0, tip, h } of glass) {
      const n = facing(f, 0, 1, 0), rows = stops(a, r0, tip)
      /** A point of the window: `u` from side to side (-1 to 1), `q` a row. */
      const p = (r: number, u: number, d: number, grow = 1) => on(r, a + u * h * grow * r0 / r * (tip - r) / (tip - r0), d)
      const known = new Map<string, XY>(), key = (v: V3) => v.map((c) => c.toFixed(3)).join()
      const put = (r: number, u: number) => { const v = p(r, u, 0.12); known.set(key(v), [(u + 1) / 2, (r - r0) / (tip - r0)]); return v }
      panes(crownGlass, 1, 1, centre + r0 * Math.cos(a), () => rows.slice(1).forEach((r, i) => shaded(crownGlass, [put(rows[i], -1), put(rows[i], 1), put(r, 1), put(r, -1)], [n, n, n, n])),
        (v) => known.get(key(v)) ?? [0.5, 0.5])
      for (const e of [-1, 1]) rows.slice(1).forEach((r, i) => {
        const last = i === rows.length - 2
        rod(rims, p(i ? rows[i] : r0 - 0.35, e, 0.02, 1.06), last ? on(tip + 0.3, a, 0.02) : p(r, e, 0.02, 1.06), n, 0.24, 0.42)
        rod(tubes, p(rows[i], e, 0.12, 0.76), last ? p(r0 + (tip - r0) * 0.86, e, 0.12, 0.45) : p(r, e, 0.12, 0.76), n, 0.38, 0.1)
      })
    }
    const reach = k === 0 ? 100 : 86
    for (let i = 0; i <= t.seams; i++) {
      const a = (-reach + 2 * reach * i / t.seams) * Math.PI / 180, r0 = inner(a), r1 = outer(a), g = glass.find((q) => Math.abs(q.a - a) < q.h * 1.1)
      const from = g ? g.r0 + (g.tip + 0.2 - g.r0) * (1 - Math.abs(g.a - a) / g.h / 1.1) : r0 - 0.3
      if (r1 - from < 0.7) continue
      seam(f, stops(a, from, r1).map((r) => [r * Math.sin(a), centre + r * Math.cos(a)] as XY), at)
    }
    if (k === 0) {
      // Six storeys of windows in the steel beside the brick arch.
      const d = 12.8, a = place(f, 10, d, 0), b = place(f, -10, d, 0), wall = new Face([a[0], a[1]], [b[0], b[1]])
      for (const z of ROWS.slice(0, 6)) for (const s of [1.35, 18.65]) {
        const r: Rect = { s0: s - 0.55, s1: s + 0.55, z0: z, z1: z + 1.95 }
        wall.glass(window, r, 0.05)
        for (const h of [r.z0 - 0.22, r.z1]) wall.block(rims, { s0: r.s0 - 0.2, s1: r.s1 + 0.2, z0: h, z1: h + 0.22 }, 0, 0.25, { ends: false, top: true, under: false })
      }
    }
  }
})
/** A standing seam along points of a face: two sides meeting in a ridge. */
function seam(f: number, pts: XY[], at: (s: number, z: number, d?: number) => V3) {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = [pts[i], pts[i + 1]], [ts, tz] = unit(b[0] - a[0], b[1] - a[1]), w = 0.09
    for (const e of [-1, 1]) {
      const n = facing(f, tz * e, 0.8, -ts * e), P = (q: XY) => at(q[0] + tz * e * w, q[1] - ts * e * w)
      shaded(steel, [P(a), P(b), at(b[0], b[1], 0.16), at(a[0], a[1], 0.16)], [n, n, n, n])
    }
  }
}
// The needle, eight-sided, from its collar at the last arch.
turned(steel, [CX, CY], [turn(0.95, 293.5, 1, 0.1), turn(0.6, 297, 1, 0.1), turn(0.3, 307, 1, 0.03), turn(0.03, 319, 1, 0.03)], 8, Math.PI / 8)

// --------------------------------------------------------- eagles and radiator caps
/** A loft along a horizontal axis: sections are (forward, half width, underside, top). */
function beast(c: XY, z: number, dir: XY, sections: [number, number, number, number][], scale = 1, part = steel) {
  const at = (u: number, v: number, h: number): V3 => [c[0] + scale * (u * dir[0] - v * dir[1]), c[1] + scale * (u * dir[1] + v * dir[0]), z + scale * h]
  const ring = ([u, w, lo, hi]: [number, number, number, number]) => {
    const h = hi - lo
    return ([[-0.55, 0], [0.55, 0], [1, 0.35], [0.8, 0.8], [0, 1], [-0.8, 0.8], [-1, 0.35]] as XY[]).map(([v, t]) => at(u, v * w, lo + t * h))
  }
  const rings = sections.map(ring), mid = sections.map(([u, , lo, hi]) => at(u, 0, (lo + hi) / 2))
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < 7; i++) {
    const j = (i + 1) % 7, q = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
    const e = [0, 1, 2].map((x) => q[2][x] - q[0][x]), g = [0, 1, 2].map((x) => q[3][x] - q[1][x])
    let n = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]] as V3
    const l = Math.hypot(...n) || 1, out = [0, 1, 2].reduce((s, x) => s + n[x] * (q[0][x] + q[2][x] - mid[k][x] - mid[k + 1][x]), 0)
    n = n.map((v) => v / l * (out < 0 ? -1 : 1)) as V3
    shaded(part, q, [n, n, n, n])
  }
}
const EAGLE: [number, number, number, number][] = [
  [-1.4, 1.05, -2.2, 0.35], [0.5, 0.95, -1.5, 0.5], [1.25, 0.72, -0.75, 0.55], [1.3, 0.92, -0.85, 0.75], [1.7, 0.86, -0.7, 0.78], [1.75, 0.66, -0.5, 0.62],
  [2.5, 0.7, -0.4, 0.95], [3.3, 0.5, -0.25, 0.85], [3.9, 0.22, -0.35, 0.5], [4.15, 0.05, -0.6, -0.1],
]
for (const { f, mid, half } of shaft) for (const side of [-1, 1]) {
  // At the two corners of the part of each face that rises past the step.
  const p = f.at(mid + side * (half - 0.7), 0, -0.7), t = f.along, dir = unit(f.n[0] + t[0] * side, f.n[1] + t[1] * side)
  beast([p[0], p[1]], TERRACE + 0.3, dir, EAGLE, 1.1)
}
for (const [x, y, dx, dy] of [[-24.1, 27.6, -1, 1], [7.4, 27.5, 1, 1], [-24.3, -14.9, -1, -1], [7.3, -15, 1, -1]]) {
  const dir = unit(dx, dy), at = (u: number, v: number, z: number): V3 => [x + u * dir[0] - v * dir[1], y + u * dir[1] + v * dir[0], z]
  beast([x, y], 88, dir, [[-3.2, 1.6, -6, 0.6], [-0.2, 1.3, -1.6, 0.6], [1, 0.9, -0.2, 0.6]], 1, brick)
  turned(steel, [x, y], [turn(1.1, 88.4, 1, 0), turn(1.1, 89, 1, -0.4), turn(1.8, 89.3, 1, 0), turn(1.8, 90.1, 1, 0.6), turn(1.4, 90.5, 1, 0.1), turn(1.3, 91.5, 1, 0.8), turn(0.7, 92.2, 0.6, 1), turn(0, 92.4, 0, 1)], 12)
  for (const v of [-1, 1]) for (const [i, long] of [4.6, 3.9, 3.1].entries())
    rod(rims, at(0.7, v * 1.75, 89.4 + i * 0.75), at(0.7 - long, v * 2.35, 90 + i * 0.95), [-dir[1] * v, dir[0] * v, 0.15], 0.62, 0.3)
}

// ------------------------------------------------------------------- the portals
/** The tall steel and glass front of an entrance, set in dark granite: straight-sided, narrowing to a flat head. */
function portal(a: XY, b: XY) {
  const f = new Face(a, b), L = f.length, m = L / 2, H = 13.4
  const edge = (z: number, w: number) => w - Math.max(0, z - 8.5) * 0.42
  const shape = (w: number, z0: number, z1: number, d: number, p: Part) => {
    const zs = [z0, 8.5, z1]
    for (let i = 0; i < 2; i++) flat(p, f.at(m - edge(zs[i], w), zs[i], d), f.at(m + edge(zs[i], w), zs[i], d), f.at(m + edge(zs[i + 1], w), zs[i + 1], d), f.at(m - edge(zs[i + 1], w), zs[i + 1], d), f.n)
  }
  f.block(granite, { s0: 0, s1: L, z0: 0, z1: H + 1.2 }, 0, 0.35)
  shape(4.6, 0, H, 0.4, rims)
  const pane = (p: Part) => shape(4.1, 0, H - 0.6, 0.46, p)
  panes(window, 4, 4, 0, () => pane(window), (v) => [(f.from(v) - m) / 8.2 * 4 + 2, v[2] / (H - 0.6) * 4])
  f.panel(entrance, { s0: m - 3.9, s1: m + 3.9, z0: 0, z1: 3 }, 0.55)
  for (const s of [-1.35, 1.35]) f.block(rims, { s0: m + s - 0.12, s1: m + s + 0.12, z0: 0, z1: 12.6 }, 0.4, 0.75, { ends: true, top: true, under: false })
  for (const z of [3, 5.6, 8.2, 10.6]) f.block(rims, { s0: m - edge(z, 4.1), s1: m + edge(z, 4.1), z0: z, z1: z + 0.2 }, 0.4, 0.7, { ends: false, top: true, under: false })
  // The zigzag over the doors.
  for (const c of [-2.7, 0, 2.7]) for (const e of [-1, 1]) rod(rims, f.at(m + c + e * 1.2, 3.2, 0.46), f.at(m + c, 5.6, 0.46), f.n, 0.16, 0.2)
}
portal([-40.5, 12.6], [-40.5, -0.6])
portal([-20.6, -25.3], [-7.4, -25.3])

// At night the triangles of the crown are drawn by the lights along their
// edges, and a little light climbs the brick arch from the eagles' terrace.
// Bare metal and its night light as in the far model, so the crown looks the same when the map swaps the two.
const crownLight = (light: number) => ([, , z]: V3) => z > 200 && z < 296 ? light : 0

await writeCloser('chrysler-building', 'Chrysler Building', [
  { part: brick, material: { ...finish('chrysler-brick', 0xe9e6df), floodlight: ([, , z]: V3) => z > TERRACE + 0.7 ? 0.3 * Math.max(0, 1 - (z - TERRACE) / 26) : 0 } },
  { part: dark, material: finish('chrysler-black-brick', 0x55524f) },
  { part: grey, material: finish('chrysler-spandrel', 0xa9abab) },
  { part: granite, material: finish('dark-granite', 0x4c4e52) },
  { part: window, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: steel, material: { ...finish('chrysler-steel', 0xdadee1, 0.3, 1), floodlight: crownLight(0.3) } },
  { part: rims, material: { ...finish('chrysler-steel-rim', 0xf3f5f6, 0.35, 1), floodlight: crownLight(0.75) } },
  { part: crownGlass, material: windowVariant(2, 0x4b565e) },
  { part: tubes, material: finish('neon-crown-white', 0xe9ebe6) },
  { part: entrance, material: { ...PALETTE.window, name: 'entrance' } },
], { anchor: [40.75151, -73.9752851], bearing: 29, height: 319 })
