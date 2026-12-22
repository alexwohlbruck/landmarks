/**
 * Mercedes-Benz Museum, Stuttgart (UNStudio, 2006): one continuous ribbon of
 * glass that climbs two turns round a rounded triangular plan between belts of
 * aluminium, with five folded dark trapezoids where belts overlap.
 *
 * Bearing 0, x east, y north, metres; origin at the plan's centroid
 * (48.788176, 9.233926).
 *
 * Measured:
 *  - Plan: OpenStreetMap relation/14292942 (ODbL), smoothed through its corners.
 *  - Roof edge heights, the lower south-west roof, the central triangle: DOM1
 *    and DOP20, LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *    Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de.
 *  - Belts, glass bands and folds: traced in seven photos whose cameras were
 *    solved against that roof line (0.1-0.3 m, up to 0.8 m for the last two):
 *      Gunnar Klack, "2008-05-11-Mercedes-Benz-Museum-Stuttgart.jpg" and
 *        "...-Stuttgart-1.jpg", CC BY-SA 4.0
 *      Alexander Migl, "Exterior of the Mercedes-Benz Museum IMG 3435.jpg", CC BY-SA 4.0
 *      Harald Trelewsky, "Mbm60502.JPG", CC BY-SA 3.0
 *      Vlad Shtelts (Stelz), "Mercedes-Benz Museum - panoramio (3).jpg", CC BY-SA 3.0
 *      Valder137, "Mercedes-Benz-Museum Exterior MBMuse 9June2013 (14983576965).jpg", CC BY 2.0
 *      Silesia711, "Mercedes-Benz-Museum Stuttgart1.jpg", CC BY-SA 4.0
 *    (all https://commons.wikimedia.org/wiki/File:<title>). Colours are theirs too.
 *
 * Estimated or simplified:
 *  - Struts, bars and joints follow the photos' rhythm, not a count; the belts'
 *    lean under the glass and the soffits' depth are read by eye.
 *  - The south-east wall below 5.9 m is not in any photo: plain, inferred.
 *  - Walls run to y = 0; the map's terrain, 0 to 5.7 m, draws plaza and steps.
 *  - Left out: roof antenna, a small dark slot in the south-west roof skin, the
 *    louvres in the tip of the lowest south-east belt, flags, the plaza.
 *  - The hall between museum and sales centre (relation/14292941) is underground;
 *    the sales centre is joined only there and is not part of this model.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, sub, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { Pen, strokes, type Pt } from './lettering'

type P2 = [number, number]
type Node = { t: number; p: V3; n?: V3 }
type Row = Node[]
/** A curve round the building: how far inside the outline, and how high, at t. */
type Curve = { i: (t: number) => number; h: (t: number) => number }

// ---- plan ----------------------------------------------------------------------
const CX = -4.67, CY = -2.66 // centroid in the survey frame below
/** OSM outline, metres east and north of 9.23399, 48.78820, counter-clockwise from the south-east side. */
const OUTLINE: P2[] = ([[28.6, -24.5], [31.4, -22.9], [33.8, -21.1], [36.1, -19.1], [37.9, -16.8], [39.7, -13.2], [40.6, -8.3], [40.6, -5.9], [39.7, -1.1], [38.0, 2.4], [35.8, 5.6], [27.7, 14.0], [17.3, 23.4], [11.6, 27.9], [4.8, 32.7], [-3.1, 37.6], [-6.5, 39.5], [-10.6, 40.8], [-15.1, 41.3], [-19.6, 40.5], [-23.9, 38.7], [-27.6, 35.6], [-29.2, 33.5], [-31.7, 28.4], [-33.4, 23.3], [-35.3, 17.0], [-37.1, 9.5], [-38.7, 1.2], [-39.7, -7.5], [-40.1, -13.7], [-40.3, -23.6], [-40.1, -27.1], [-38.1, -33.0], [-35.4, -36.3], [-31.9, -39.1], [-27.4, -41.5], [-23.1, -42.2], [-18.5, -41.8], [-8.7, -39.7], [0.6, -36.9], [7.8, -34.6], [15.8, -31.1], [23.6, -27.4]] as P2[]).map(([x, y]) => [x - CX, y - CY] as P2)

const dense: P2[] = []
OUTLINE.forEach((_, i) => { // centripetal Catmull-Rom through the corners
  const n = OUTLINE.length, p0 = OUTLINE[(i + n - 1) % n], p1 = OUTLINE[i], p2 = OUTLINE[(i + 1) % n], p3 = OUTLINE[(i + 2) % n]
  const d = (a: P2, b: P2) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])), d1 = d(p0, p1), d2 = d(p1, p2), d3 = d(p2, p3)
  const m = Math.max(2, Math.round(d2 * d2 / 0.3))
  for (let k = 0; k < m; k++) {
    const t = k / m, q = [0, 1].map((c) => {
      const m1 = ((p2[c] - p1[c]) / d2 - (p2[c] - p0[c]) / (d1 + d2) + (p1[c] - p0[c]) / d1) * d2
      const m2 = ((p2[c] - p1[c]) / d2 - (p3[c] - p1[c]) / (d2 + d3) + (p3[c] - p2[c]) / d3) * d2
      return (2 * t ** 3 - 3 * t * t + 1) * p1[c] + (t ** 3 - 2 * t * t + t) * m1 + (3 * t * t - 2 * t ** 3) * p2[c] + (t ** 3 - t * t) * m2
    })
    dense.push([q[0], q[1]])
  }
})
const cum = [0]
dense.forEach((a, i) => { const b = dense[(i + 1) % dense.length]; cum.push(cum[i] + Math.hypot(b[0] - a[0], b[1] - a[1])) })
const LEN = cum[cum.length - 1]
/** Distances below were read off the photos on a perimeter of 258.2 m. */
const P = 258.2
const wrap = (t: number) => ((t % P) + P) % P
const onO = (t: number): P2 => {
  const s = wrap(t) / P * LEN
  let lo = 0, hi = dense.length
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m }
  const a = dense[lo], b = dense[(lo + 1) % dense.length], f = (s - cum[lo]) / (cum[lo + 1] - cum[lo])
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
}
const normal = (t: number): P2 => { const a = onO(t - 0.6), b = onO(t + 0.6), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
const at = (t: number, inset: number, h: number): V3 => { const p = onO(t), n = normal(t); return [p[0] - n[0] * inset, p[1] - n[1] * inset, h] }

// ---- the curves ------------------------------------------------------------------
/** Monotone cubic through [t, value] pairs, flat beyond the ends. */
const curve = (k: P2[]) => {
  const n = k.length, d = k.slice(1).map((b, i) => (b[1] - k[i][1]) / (b[0] - k[i][0]))
  const m = k.map((_, i) => i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]))
  return (t: number) => {
    if (t <= k[0][0]) return k[0][1]
    if (t >= k[n - 1][0]) return k[n - 1][1]
    let i = 0
    while (k[i + 1][0] < t) i++
    const w = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / w
    return (2 * u ** 3 - 3 * u * u + 1) * k[i][1] + (u ** 3 - 2 * u * u + u) * w * m[i] + (3 * u * u - 2 * u ** 3) * k[i + 1][1] + (u ** 3 - u * u) * w * m[i + 1]
  }
}
const E = 515.2 // where the ribbon closes under the roof belt, on the south-east side
const S0 = -37 // where it starts, one and a bit turns lower
/** The one continuous glass ribbon climbs from S0 to E: just over two turns. */
const GB = curve([[-37, 11.2], [-20, 11.5], [-3, 11.9], [8, 12.8], [16, 13.3], [26, 13.6], [35, 13.2], [43, 13], [51, 13], [54, 13.4], [59, 14.4], [68, 15.9], [78, 17.2], [86, 18], [94, 18.4], [100, 18.6], [110, 18.5], [122, 18.2], [132, 17.9], [137, 18], [142, 18.4], [147, 19.1], [156, 20.3], [164, 21.4], [170, 21.8], [176, 21.95], [196, 21.95], [209, 21.7], [217, 21.8], [222, 22], [229, 22.9], [237, 24], [243, 25.3], [248, 26.4], [252, 26.8], [258.2, 27.1],
  [271, 27.4], [284, 27.8], [294, 27.6], [303, 27.4], [308, 27.6], [314, 28.2], [322, 29.1], [330, 30.2], [338, 31.2], [346, 32], [352, 32.3], [358, 32.4], [368, 32.3], [380, 32.1], [390, 31.9], [395, 32], [401, 32.7], [410, 33.6], [418, 34.7], [426, 35.6], [434, 36.2], [443, 36.1], [456, 36.1], [467, 36], [476, 36.1], [480, 36.4], [485, 36.9], [490, 37.5], [497, 38.6], [508, 40.1], [E, 40.95]])
/** Wedge corners of the folded trapezoids: top of the left edge, left tip, right tip, right apex. */
const FOLDS = [[-36.2, -31.5, -10.7, 1.5], [49.8, 53.1, 75, 83], [136, 139.3, 161.5, 169.5], [222.2, 226.7, 247.5, 257.6], [308, 311.3, 333.2, 337.6]]
const GTh = curve([[-31.5, 16.4], [-10.7, 17.8], [-4, 18.2], [2, 18.5], [8, 18.9], [14, 19.4], [20, 20.3], [26, 21], [36, 21.3], [44, 21.4], [48, 21.6], [53.1, 22], [75, 22.8], [81, 23.4], [86, 23.7], [94, 24.2], [103, 24.8], [110, 24.95], [119, 25.4], [128, 25.7], [135, 26.1], [139.3, 26.5], [161.5, 27.2], [166, 27.4], [171, 27.6], [175, 27.8], [184, 28.3], [193, 28.7], [204, 29], [213, 29.5], [220, 30.1], [226.7, 30.8], [247.5, 32.1], [252, 32.3], [258.2, 32.6],
  [266, 33.1], [274, 33.7], [284, 34.6], [294, 34.8], [304, 35.3], [311.3, 36.3], [333.2, 37], [337, 37.3], [346, 37.6], [352, 37.8], [358, 38.2], [364, 38.8], [371, 39.2], [383, 39.6], [394, 40], [406, 40.4], [418, 40.6], [463, 40.6], [473, 40.7], [488, 40.5], [503, 40.6], [E, 40.95]])
/** How far the belt's lower edge turns in: only near the tips, where the soffit runs out. */
const TURN: P2[] = FOLDS.flatMap(([, l, r]) => [[l - 15, 0], [l - 7, 0.75], [l, 2.75], [r, 3.75], [r + 5, 1.9], [r + 12, 0]] as P2[])
const turnIn = curve(TURN.filter((k, i) => i === 0 || k[0] > TURN[i - 1][0]))
const soffit = curve(FOLDS.flatMap(([, l, r]) => [[l - 14, 1.6], [l, 2.75], [r, 3.75], [r + 11, 1.6]] as P2[]).concat([[480, 1.5], [505, 0.9], [E, 0.3]]))
/** Under the thin strip that carries on over each trapezoid. */
const SBh = curve([[-37, 9.7], [-20, 9.8], [-1, 10.2], [8, 10.6], [35, 10.9], [45.5, 11.1]])
const SB1 = curve([[2, 25.4], [20, 26], [36, 26.1], [50, 26.1], [56, 26.7], [64, 27.6], [72, 28.7], [80, 29.6], [89, 30.4], [100, 30.8], [121, 30.5], [136, 30.4], [143, 31.3], [152, 32.1], [160, 33.1], [168, 34], [172.5, 34.5], [190, 34.8], [208, 34.7], [222, 34.7], [232, 36], [240, 37.1], [250, 38.4], [258, 39.3], [E - P + 0.01, 39.3], [262, 40.8], [293, 40.7], [308, 40.5], [318, 40.6], [328, 40.4], [338, 40.2], [347, 40.4], [358, 41], [371, 40.95], [383, 41.2], [398, 41.5], [423, 42], [498, 42], [E, 40.95]])
const SB0 = curve([[-37, 20.4], [-36, 20.4], [-29, 21.5], [-20, 22.9], [-11, 24.3], [0, 25.4], [2, 25.4]])
const under = (t: number) => t < 2 ? SB0(t) : SB1(t)
const CREASE = FOLDS.flatMap(([a, , r, x]) => [[a - 14, 0], [a, 1], [r, 0.9], [x, 0]] as P2[])
const creaseIn = curve(CREASE.filter((k, i) => i === 0 || k[0] > CREASE[i - 1][0]))
/** The lowest belt, one turn under the ribbon's start. */
const Ch = curve([[45.5, 11.1], [53, 11.4], [60, 12], [67, 12.8], [75, 13.6], [83, 14.3], [94, 14.6], [100, 14.7], [110, 14.5], [122, 14.2], [128, 13.7], [135, 12.8], [141, 12], [148, 11.8], [156, 11.9], [164, 12.3], [172, 12.7], [183, 13.2], [192, 13.8], [200, 14.5], [208, 15.1], [215, 15.6], [221, 15.95], [226.7, 16.4]])
const Ci = curve([[211, 0], [219, 0.75], [226.7, 2.75]])
const INh = curve([[45.5, 11.1], [100, 14.8], [128, 13.9], [150, 12.1], [163, 12.05], [171, 12.35], [187, 12.6], [200, 12.6], [206, 12.1], [210, 11.4], [214, 10.4], [218, 9.8], [221.2, 9.7]])
const INi = curve([[45.5, 0.35], [60, 0.7], [100, 1], [125, 1], [145, 0.8], [160, 1.4], [171, 2.3], [202, 2.3], [207, 2], [211, 1.4], [215, 0.6], [219, 0.08], [221.2, 0]])
const FTi = curve([[45.5, 0.35], [60, 1.2], [100, 2.2], [150, 2.2], [171, 2.4], [202, 2.4], [210, 1.9], [221.2, 0]])
const CBh = curve([[-7, 5.9], [0, 6], [20, 6.3], [32, 6.3], [45.5, 5.4]])
/** Outer rim of the roof: level, then down the west side to the low south-west corner. */
const RIM = curve([[0, 47.5], [128, 47.5], [131, 47.4], [136, 46.8], [144, 45.75], [152, 44.75], [160, 43.75], [165, 43.4], [254, 43.4]])
/** Edge of the main roof where it leaves the outline. */
const MAIN: [number, number, number][] = [[128, 0, 0], [131, -33.4, 19.3], [136, -33.7, 14], [144, -33.4, 7], [152, -32.3, 0], [160, -30.6, -6.3], [168, -27.5, -12], [176, -24, -16.5], [184, -20.5, -19.8], [192, -17, -22.4], [200, -13.5, -24.5], [208, -10, -26.1], [216, -6, -27.5], [224, -1, -28.6], [232, 6, -29.1], [240, 12.7, -29], [248, 19.4, -27.7], [254, 0, 0]]
{ const a = at(128, 0, 0), b = at(254, 0, 0); MAIN[0] = [128, a[0] + CX, a[1] + CY]; MAIN[MAIN.length - 1] = [254, b[0] + CX, b[1] + CY] }
const mx = curve(MAIN.map(([t, x]) => [t, x - CX] as P2)), my = curve(MAIN.map(([t, , y]) => [t, y - CY] as P2))
const LT = curve([[46.6, 45.75], [58, 45.8], [70, 45.6], [80, 45.35], [89, 45.1]]), LB = curve([[49, 42.35], [66, 42.4], [80, 42.1]])

export function build(detail: boolean) {
  const skin = new Part(), glass = new Part(), dark = new Part(), shade = new Part(), pale = new Part(), roof = new Part()
  const special = [0, ...FOLDS.flat(), 45.5, 46.6, 80, 84, 128, 131, 251.2, 254, 221.2, 211, 200, 165, 222.6, S0, E].map(wrap)
  const N = detail ? 156 : 78, knots: number[] = []
  for (let k = 0; k < N; k++) { const t = k * P / N; if (!special.some((s) => Math.abs(s - t) < P / N * 0.3 || Math.abs(s - t - P) < P / N * 0.3)) knots.push(t) }
  knots.push(...[...special].sort((a, b) => a - b).filter((s, i, l) => i === 0 || s - l[i - 1] > 0.05)); knots.sort((a, b) => a - b)
  /** The shared columns between t0 and t1, both ends included. */
  const cols = (t0: number, t1: number): number[] => {
    const out = [t0]
    for (let turn = Math.floor(t0 / P); turn <= Math.floor(t1 / P); turn++) for (const k of knots) { const t = k + turn * P; if (t > t0 + 0.06 && t < t1 - 0.06) out.push(t) }
    return [...out, t1]
  }
  const row = (c: Curve, t0: number, t1: number): Row => cols(t0, t1).map((t) => ({ t, p: at(t, c.i(t), c.h(t)) }))
  const tri = (part: Part, a: Node, b: Node, c: Node, smooth: boolean) => {
    const g = cross(sub(b.p, a.p), sub(c.p, a.p))
    if (Math.hypot(g[0], g[1], g[2]) < 2e-3) return
    if (smooth && a.n && b.n && c.n) part.tri(a.p, b.p, c.p, [0, 0], [0, 0], [0, 0], [a.n, b.n, c.n]); else part.tri(a.p, b.p, c.p)
  }
  /** Skin between a lower and an upper row, seen from outside (or from above for an outer and an inner row). */
  const zip = (part: Part, A: Row, B: Row, smooth = false) => {
    if (smooth) { // lean of the face at each corner, from the nearest corner of the other row
      const lean = (r: Row, o: Row, up: number) => r.map((q) => {
        const f = o.reduce((m, c) => Math.abs(c.t - q.t) < Math.abs(m.t - q.t) ? c : m, o[0]), n = normal(q.t)
        const out = ((f.p[0] - q.p[0]) * n[0] + (f.p[1] - q.p[1]) * n[1]) * up, dh = Math.max(0.3, (f.p[2] - q.p[2]) * up), l = Math.hypot(out, dh)
        return { ...q, n: [n[0] * dh / l, n[1] * dh / l, -out / l] as V3 }
      })
      const a = lean(A, B, 1), b = lean(B, A, -1); A = a; B = b
    }
    let i = 0, j = 0
    while (i < A.length - 1 || j < B.length - 1) {
      const na = i < A.length - 1 ? A[i + 1].t : Infinity, nb = j < B.length - 1 ? B[j + 1].t : Infinity
      if (Math.abs(na - nb) < 1e-3) { tri(part, A[i], A[i + 1], B[j + 1], smooth); tri(part, A[i], B[j + 1], B[j], smooth); i++; j++ }
      else if (na < nb) { tri(part, A[i], A[i + 1], B[j], smooth); i++ }
      else { tri(part, A[i], B[j + 1], B[j], smooth); j++ }
    }
  }
  const node = (t: number, inset: number, h: number): Node => ({ t, p: at(t, inset, h) })
  const zero = () => 0

  const outer: Curve = { i: zero, h: GB }, sill: Curve = { i: (t) => 0.3 * Math.min(1, (t - S0) / 3, (E - t) / 3), h: GB }
  const lip: Curve = { i: turnIn, h: GTh }, head: Curve = { i: soffit, h: GTh }
  const strip: Curve = { i: zero, h: under }, inner: Curve = { i: creaseIn, h: under }

  // ---- the glass ribbon -----------------------------------------------------------
  const G0 = row(sill, S0, E), G1 = row(head, FOLDS[0][1], E)
  zip(glass, G0, G1)
  zip(skin, row(outer, S0, E), G0)

  // ---- strips and the folded dark glass under them ---------------------------------
  zip(skin, row(strip, FOLDS[0][0], E - P), row({ i: zero, h: (t) => GB(t + P) }, FOLDS[0][0], E - P), true)
  FOLDS.forEach(([a, l, r, x]) => {
    zip(dark, row(head, l, r), row(inner, a, x))
    zip(shade, row(inner, a, x), row(strip, a, x))
  })
  // ---- belts between the trapezoids, and their soffits -------------------------------
  for (let k = 0; k < FOLDS.length; k++) {
    const r = FOLDS[k][2], x = FOLDS[k][3], next = FOLDS[k + 1]
    const low = row(lip, r, next ? next[1] : E), top = row(inner, x, next ? next[0] : E)
    zip(skin, low, top, true)
    zip(shade, row(head, r, next ? next[1] : E), low)
    if (next) zip(shade, row(inner, next[0] - 14, next[0]), row(strip, next[0] - 14, next[0]))
  }

  // ---- lowest belt, its end sweeping down into the base strip ---------------------------
  const cLip: Curve = { i: Ci, h: Ch }, cIn: Curve = { i: INi, h: INh }, T0 = FOLDS[0][0] + P, TL = FOLDS[0][1] + P, S1 = S0 + P
  const foot = row({ i: Ci, h: Ch }, 45.5, TL)
  zip(skin, row(cLip, 45.5, 200), row(outer, 45.5, 200), true)
  zip(skin, row(strip, 200 - P, T0 - P).map((q) => ({ ...q, t: q.t + P })).map((q) => node(q.t, 0, 20.4)), row(outer, 200, T0), true)
  zip(skin, row(cLip, 200, TL), cols(200, T0).map((t) => node(t, Math.max(0, creaseIn(t - P)), 20.4)), true)
  zip(shade, cols(T0 - 14, T0).map((t) => node(t, Math.max(0, creaseIn(t - P)), 20.4)), cols(T0 - 14, T0).map((t) => node(t, 0, 20.4)))
  const inn = row(cIn, 45.5, S1)
  zip(shade, inn.filter((q) => q.t <= 165.01), foot.filter((q) => q.t <= 165.01))
  zip(skin, [...inn.filter((q) => q.t >= 164.99), { t: S1 + 0.01, p: at(S1, 0, GB(S0)) }], foot.filter((q) => q.t >= 164.99))
  // base strip, running on into the tall belt round the east corner
  const base: Curve = { i: zero, h: SBh }, cBot: Curve = { i: zero, h: CBh }
  zip(skin, row(base, S0, 45.5), row(outer, S0, 45.5), true)
  zip(skin, row(cBot, -7, 45.5), row(base, -1, 45.5), true)

  // ---- base glazing ------------------------------------------------------------------
  const ground = (t0: number, t1: number, i: (t: number) => number) => row({ i, h: zero }, t0, t1)
  const flat = () => 0.35, wall = (part: Part, t0: number, t1: number) => zip(part, ground(t0, t1, FTi), row(cIn, t0, t1))
  wall(dark, 45.5, 165); wall(pale, 165, 211); wall(dark, 211, S1)
  const dIn: Curve = { i: (t) => 0.35 * Math.min(1, (t - S0) / 1.5), h: SBh }
  // blank below the plaza level on the motorway side
  const SEg = 5.9, seTop = row(dIn, S0, -1), seMid = row({ i: dIn.i, h: () => SEg }, S0, -7)
  zip(dark, seMid, seTop); zip(shade, ground(S0, -7, dIn.i), seMid)
  zip(shade, seTop, row(base, S0, -1))
  zip(shade, [node(-7, 0.35, 5.9), node(-6.9, 0, 5.9)], [node(-1, 0.35, SBh(-1)), node(-0.9, 0, SBh(-1))]) // edge of the tall belt
  const eTop = row({ i: flat, h: CBh }, -7, 45.5)
  zip(shade, eTop, row(cBot, -7, 45.5))
  zip(pale, ground(-7, 35.4, flat), row({ i: flat, h: CBh }, -7, 35.4)); zip(dark, ground(35.4, 45.5, flat), row({ i: flat, h: CBh }, 35.4, 45.5))
  shade.quad(at(45.5, 0, 5.4), at(45.5, 0.35, 5.4), at(45.5, 0.35, 11.1), at(45.5, 0, 11.1))

  // ---- roof belt -----------------------------------------------------------------------
  const rim: Curve = { i: zero, h: (t) => t > P ? 47.5 : RIM(t) }, R0 = 254
  const second = (r: Row): Row => r.map((q) => ({ ...q, t: q.t + P }))
  const joint = (t0: number, t1: number): Row => second(cols(t0, t1).map((t) => node(t, 0, under(t + P))))
  // south-east end to the long slot in the north-east side
  zip(skin, row({ i: zero, h: under }, E - P, P + 49).concat([node(P + 49.01, 0, LB(49)), { t: P + 49.02, p: at(46.6, 0, LT(46.6)) }]), row({ i: zero, h: () => 47.5 }, E - P, P + 46.6), true)
  const slotTop = cols(46.6, 89), slotLow = cols(49, 80)
  const lt = second(slotTop.map((t) => node(t, 0, LT(t)))), lb = second(slotLow.map((t) => node(t, 0, LB(t))))
  zip(skin, lt.concat(second(cols(89, 128).slice(1).map((t) => node(t, 0, 45.1)))), second(cols(46.6, 128).map((t) => node(t, 0, 47.5))), true)
  zip(skin, joint(49, 80), lb, true)
  zip(skin, joint(80, 128), [second([node(80, 0, LB(80))])[0], ...lt.filter((q) => q.t >= P + 84 - 0.01), ...second(cols(89, 128).slice(1).map((t) => node(t, 0, 45.1)))], true)
  { // the slot's glass, set back
    const li = second(cols(46.6, 84).map((t) => node(t, 0.8, LT(t)))), bi = second(slotLow.map((t) => node(t, 0.35, LB(t)))), lo = lt.filter((q) => q.t <= P + 84.01)
    zip(glass, bi, li); zip(shade, li, lo); zip(skin, lb, bi)
    shade.quad(lo[0].p, lb[0].p, bi[0].p, li[0].p)
    const z = <T,>(a: T[]) => a[a.length - 1]
    skin.quad(z(lb).p, z(lo).p, z(li).p, z(bi).p)
  }
  zip(skin, joint(128, R0), second(cols(128, R0).map((t) => node(t, 0, RIM(t)))), true)
  // where the main roof's rim comes back to the outline
  zip(skin, [node(R0 + P, 0, under(R0 + P)), node(E, 0, under(E))], [node(R0 + P, 0, 47.5), node(E, 0, 47.5)], true)

  // ---- roof -----------------------------------------------------------------------------
  const M = (t: number): P2 => { const s = wrap(t); if (s <= 128 || s >= 254) return onO(s); return [mx(s), my(s)] }
  const all = [...cols(0, P).slice(0, -1)], mn = (t: number): P2 => { const a = M(t - 0.8), b = M(t + 0.8), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const RW = 1.1, DECK = 47.05
  const ring = (d: number, h: number): Row => [...all, P].map((t) => { const p = M(t), n = mn(t); return { t, p: [p[0] - n[0] * d, p[1] - n[1] * d, h] } })
  const m0 = ring(0, 47.5), m1 = ring(RW, 47.5), m2 = ring(RW, DECK)
  zip(skin, m0, m1); zip(skin, m1, m2)
  const hub: V3 = [2, 4, DECK]
  for (let i = 0; i < m2.length - 1; i++) roof.tri(hub, m2[i].p, m2[i + 1].p)
  // the low south-west corner: rim, terrace, and the skin that climbs to the main roof
  const sw = cols(128, 254), gap = (t: number) => { const a = onO(t), b = M(t); return Math.hypot(a[0] - b[0], a[1] - b[1]) }
  const floor = curve([[128, 47.5], [131, 47.45], [136, 47.1], [144, 46.4], [152, 45.6], [158, 44.6], [165, 42.2], [221.2, 42.2], [222.6, 43.4], [254, 43.4]])
  const toM = (t: number, d: number, h: number): Node => { const a = onO(t), b = M(t), g = gap(t) || 1; return { t, p: [a[0] + (b[0] - a[0]) * d / g, a[1] + (b[1] - a[1]) * d / g, h] } }
  const r0 = sw.map((t) => toM(t, 0, RIM(t))), r1 = sw.map((t) => toM(t, Math.min(1.2, gap(t) * 0.35), RIM(t)))
  const r2 = sw.map((t) => toM(t, Math.min(1.25, gap(t) * 0.36), Math.min(RIM(t), floor(t)))), r3 = sw.map((t) => toM(t, Math.max(gap(t) * 0.5, gap(t) - 2.4), floor(t))), r4 = sw.map((t) => toM(t, gap(t), 47.5))
  zip(skin, r0, r1); zip(skin, r1, r2); zip(skin, r3, r4)
  const split = (r: Row, a: number, b: number) => r.filter((q) => q.t >= a - 0.01 && q.t <= b + 0.01)
  zip(skin, split(r2, 128, 165), split(r3, 128, 165)); zip(roof, split(r2, 165, 222.6), split(r3, 165, 222.6)); zip(skin, split(r2, 222.6, 254), split(r3, 222.6, 254))
  { // the raised three-sided roof over the atrium
    const c: P2[] = ([[7, 10.6], [-8, 7.6], [-21.8, 0.7], [-12.8, -11.9], [1.3, -19.1], [6.4, -6.8]] as P2[]).map(([x, y]) => [x - CX, y - CY]), pts: P2[] = [], n = detail ? 6 : 3
    for (let k = 0; k < 6; k += 2) { const a = c[k], m = c[k + 1], b = c[(k + 2) % 6], q: P2 = [2 * m[0] - (a[0] + b[0]) / 2, 2 * m[1] - (a[1] + b[1]) / 2]; for (let i = 0; i < n; i++) { const t = i / n, s = 1 - t; pts.push([s * s * a[0] + 2 * s * t * q[0] + t * t * b[0], s * s * a[1] + 2 * s * t * q[1] + t * t * b[1]]) } }
    const up = (h: number) => pts.map(([x, y]) => [x, y, h] as V3)
    shade.loft([up(DECK), up(47.95)]); pale.cap(up(47.95), true)
  }

  // ---- struts, glazing bars, louvres --------------------------------------------------------
  /** Point on a row's own straight chords, so applied work follows the facets. */
  const on = (r: Row, t: number): V3 => {
    let i = 0
    while (i < r.length - 2 && r[i + 1].t < t) i++
    const a = r[i], b = r[i + 1], f = Math.min(1, Math.max(0, (t - a.t) / Math.max(1e-6, b.t - a.t)))
    return [0, 1, 2].map((k) => a.p[k] + (b.p[k] - a.p[k]) * f) as V3
  }
  type Skin = (t: number, v: number) => V3
  const between = (A: Row, B: Row): Skin => (t, v) => { const a = on(A, t), b = on(B, t); return [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * v) as V3 }
  const unit = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
  const facing = (f: Skin, t: number, v: number): V3 => {
    const w = Math.min(1, Math.max(0, v)) // a bar may run past the face's edge; unclamped, the normal would flip there
    return unit(cross(sub(f(t + 0.4, w), f(t - 0.4, w)), sub(f(t, Math.min(1, w + 0.1)), f(t, Math.max(0, w - 0.1)))))
  }
  const move = (p: V3, n: V3, d: number): V3 => [p[0] + n[0] * d, p[1] + n[1] * d, p[2] + n[2] * d]
  /** A bar lying on a face from (t0, v0) to (t1, v1), standing `out` proud; just its front when flat. */
  const bar = (part: Part, f: Skin, t0: number, v0: number, t1: number, v1: number, wide: number, out: number, flatOnly = false, upright = true) => {
    const a = f(t0, v0), b = f(t1, v1), n0 = facing(f, t0, v0), n1 = facing(f, t1, v1), ax = unit(sub(b, a))
    const side = (n: V3): V3 => upright ? unit(cross(n, [0, 0, 1])) : unit(cross(n, ax)), s0 = side(n0), s1 = side(n1), h = wide / 2
    const c = (p: V3, n: V3, s: V3, k: number, d: number) => move(move(p, s, -k * h), n, d) // k = 1 on the right as seen
    const LA = c(a, n0, s0, -1, out), RA = c(a, n0, s0, 1, out), LB_ = c(b, n1, s1, -1, out), RB = c(b, n1, s1, 1, out)
    const quad = (p: V3, q: V3, r: V3, w: V3, want: V3) => { const g = cross(sub(q, p), sub(r, p)); if (g[0] * want[0] + g[1] * want[1] + g[2] * want[2] >= 0) part.quad(p, q, r, w); else part.quad(w, r, q, p) }
    quad(LA, RA, RB, LB_, n0)
    if (flatOnly) return
    const la = c(a, n0, s0, -1, -0.17), ra = c(a, n0, s0, 1, -0.1), lb = c(b, n1, s1, -1, -0.1), rb = c(b, n1, s1, 1, -0.1)
    const right = sub(RA, LA), left = sub(LA, RA)
    quad(ra, RA, RB, rb, right); quad(la, LA, LB_, lb, left)
    quad(la, ra, RA, LA, sub(a, b)); quad(lb, rb, RB, LB_, sub(b, a))
  }
  const pitch = P / 78
  const G: Skin = between(G0, G1)
  for (let k = Math.ceil(-31 / pitch); k * pitch < E - 7; k++) {
    const t = k * pitch, lean = k % 2 ? 1.05 : -1.05
    bar(pale, G, t + 0.5 * pitch - lean, 0.03, t + 0.5 * pitch + lean, 0.97, detail ? 0.42 : 0.6, detail ? 0.37 : 0.2, !detail)
    if (detail) bar(shade, G, t, 0.01, t, 0.99, 0.12, 0.2)
  }
  if (detail) {
    for (let i = 0; i < G0.length - 1; i++) { const t0 = G0[i].t, t1 = G0[i + 1].t; if (t0 > -31.4 && t1 < E - 7) bar(shade, G, t0, 0.62, t1, 0.62, 0.09, 0.19, false, false) }
    FOLDS.forEach(([a, l, r, x]) => { // the folded glass: uprights and a zigzag of thin struts
      const A = row(head, l, r), B = row(inner, a, x), n = 7
      const f: Skin = (u, v) => { const p = on(A, l + (r - l) * u), q = on(B, a + (x - a) * u); return [0, 1, 2].map((k) => p[k] + (q[k] - p[k]) * v) as V3 }
      const g: Skin = (t, v) => f(Math.min(1, Math.max(0, t / 20)), v)
      for (let k = 1; k < n; k++) bar(shade, g, k * 20 / n, 0.02, k * 20 / n, 0.97, 0.12, 0.24)
      for (let k = 0; k < n - 1; k++) bar(pale, g, (k + (k % 2 ? 0.92 : 0.08)) * 20 / n, 0.04, (k + (k % 2 ? 0.08 : 0.92)) * 20 / n, 0.95, 0.16, 0.36)
    })
    // louvres in the belts' tapering ends
    for (let k = 0; k < FOLDS.length; k++) {
      const r = k ? FOLDS[k - 1][2] : -40, x = k ? FOLDS[k - 1][3] : -40, [a, l] = FOLDS[k]
      const A = k ? row(lip, r, l) : foot.filter((q) => q.t >= 200 - 0.01).map((q) => ({ ...q, t: q.t - P })), B = k ? row(inner, x, a) : cols(200, T0).map((t) => ({ t: t - P, p: at(t, Math.max(0, creaseIn(t - P)), 20.4) }))
      const f: Skin = (t, v) => { const p = on(A, t), q = on(B, Math.min(t, a) - Math.max(0, t - a) * 0.2); return [0, 1, 2].map((c) => p[c] + (q[c] - p[c]) * v) as V3 }
      if (k) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) bar(shade, f, l - 9.6 + i * 2.15 - j * 0.35, 0.07 + j * 0.055, l - 9.6 + (i + 1) * 2.15 - j * 0.35, 0.07 + j * 0.055, 0.13, 0.12, false, false)
    }
    { const f: Skin = (t, v) => { const p = on(inn, 212 + t), q = on(foot, 213 + t * 1.5); return [0, 1, 2].map((c) => p[c] + (q[c] - p[c]) * v) as V3 }
      for (let j = 0; j < 8; j++) bar(shade, f, 5.2, 0.42 + j * 0.065, 7.6, 0.42 + j * 0.065, 0.13, 0.14, false, false) }
  }
  /** A thin raised line round the outline at height h. */
  const line = (part: Part, t0: number, t1: number, h: (t: number) => number, tall: number, out: number) => {
    const c = cols(t0, t1), lo = c.map((t) => node(t, -out, h(t) - tall / 2)), hi = c.map((t) => node(t, -out, h(t) + tall / 2))
    const bl = c.map((t) => node(t, 0.05, h(t) - tall / 2)), bh = c.map((t) => node(t, 0.05, h(t) + tall / 2)), z = c.length - 1
    zip(part, lo, hi); zip(part, hi, bh); zip(part, bl, lo)
    part.quad(bl[0].p, lo[0].p, hi[0].p, bh[0].p); part.quad(lo[z].p, bl[z].p, bh[z].p, hi[z].p)
  }
  if (detail) {
    for (const [a, b] of [[4, 36], [90, 121], [174, 208], [262, 294], [350, 505]] as [number, number][]) line(shade, a, b, under, 0.09, 0.06)
    line(shade, 62, 207, curve([[62, 13.9], [80, 16], [100, 17.2], [139, 16.6], [156, 16.3], [207, 16.6]]), 0.09, 0.06)
    for (const [a, b, h] of [[19.9, 25.4, 43.4], [37.8, 42.7, 43.4], [35.4, 40.4, 6.6]] as [number, number, number][]) for (let j = 0; j < 4; j++) line(shade, a, b, () => h + j * 0.32, 0.14, 0.06)
  }
  // ---- base: glazing bars, entrance piers, south-west door ---------------------------------------
  const B0 = ground(45.5, S1, FTi), B1 = row(cIn, 45.5, S1), base2: Skin = (t, v) => { const a = on(B0, t), b = on(B1, t), k = (5.9 + v * (b[2] - 5.9)) / b[2]; return [0, 1, 2].map((c) => a[c] + (b[c] - a[c]) * k) as V3 }
  const E0 = ground(-7, 45.5, flat), E1 = row({ i: flat, h: CBh }, -7, 45.5), east = between(E0, E1)
  const step = detail ? 2.35 : 4.7
  for (let t = 166; t < 210.5; t += step) if (!(t > 190 && t < 195.3)) bar(shade, base2, t, 0, t, 1, detail ? 0.16 : 0.3, 0.17, !detail)
  for (let t = 166; t + step < 211.5; t += step) bar(shade, base2, t, 0.45, t + step, 0.45, detail ? 0.14 : 0.25, 0.16, !detail, false)
  for (let t = -5; t < 35; t += detail ? 3.3 : 6.6) bar(shade, east, t, 0.02, t, 1, detail ? 0.16 : 0.3, 0.17, !detail)
  if (detail) { // leaning bars of the dark glazing
    for (let t = 48; t < 86; t += 3.3) bar(shade, base2, t, -0.35, t + 0.9, 1, 0.14, 0.17)
    for (let t = 121.5; t < 164; t += 3.3) bar(shade, base2, t + 0.7, 0, t, 1, 0.14, 0.17)
    for (let t = 213; t < 220; t += 2.3) bar(shade, base2, t, 0, t, 1, 0.14, 0.17)
    const seat = between(seMid, seTop); for (let t = S0 + 2.3; t < -8; t += 2.3) bar(shade, seat, t, 0.01, t, 0.99, 0.14, 0.17)
    for (let t = 40; t < 45; t += 2.4) bar(shade, east, t, 0.3, t, 1, 0.14, 0.17)
  }
  for (const [b, t] of [[89.2, 88.6], [95.4, 94.6], [101, 100.9], [106.6, 106.7], [112.7, 112.9], [118.6, 118.1]] as [number, number][]) bar(shade, base2, b, -0.02, t, 0.99, 0.95, 0.45)
  for (const [a, b] of [[89.2, 95.4], [95.4, 101], [101, 106.6], [106.6, 112.7], [112.7, 118.6]] as [number, number][]) { // the transom over the doors, and door frames
    bar(shade, base2, a + 0.55, 0.42, b - 0.55, 0.42, 0.45, 0.2, false, false)
    if (detail) for (let i = 1; i < 4; i++) bar(shade, base2, a + (b - a) * i / 4, 0, a + (b - a) * i / 4, 0.4, 0.12, 0.12)
  }
  { const d: Skin = (t, v) => base2(t, v * 0.36) // the door on the plaza side
    bar(shade, d, 192.65, 0, 192.65, 1, 5, 0.16)
    if (detail) for (const t of [191.5, 193.8]) bar(dark, d, t, 0.03, t, 0.86, 2.0, 0.24) }
  if (detail) {
    // roof lights and plant on the gravel, from the orthophoto
    for (const [x, y, w, d] of [[-4.2, 11.8, 1.6, 1.4], [17.2, 0.7, 1.7, 1.4], [14.2, -14.6, 1.7, 1.4], [-12.2, -16, 1.5, 1.8], [12.8, 23.4, 1.7, 1.7], [14.6, 22, 1.7, 1.7], [10.1, -1.4, 2.2, 3]] as [number, number, number, number][]) {
      const c = (h: number): V3[] => [[x - w / 2, y - d / 2], [x + w / 2, y - d / 2], [x + w / 2, y + d / 2], [x - w / 2, y + d / 2]].map(([a, b]) => [a - CX, b - CY, h] as V3)
      pale.loft([c(DECK), c(DECK + 0.7)]); pale.cap(c(DECK + 0.7), true)
    }
    // the name, cut in dark letters over the entrance
    const pen = new Pen(), W: Record<string, [number, (x: number) => void]> = {
      M: [1.05, (x) => { pen.moveTo([x + 0.05, 0]).lineTo([x + 0.05, 1]).lineTo([x + 0.45, 0.05]).lineTo([x + 0.85, 1]).lineTo([x + 0.85, 0]) }],
      B: [0.8, (x) => { pen.moveTo([x + 0.05, 0]).lineTo([x + 0.05, 1]).lineTo([x + 0.3, 1]).quadTo([x + 0.55, 0.98], [x + 0.53, 0.76], 2).quadTo([x + 0.5, 0.54], [x + 0.3, 0.53], 2).lineTo([x + 0.1, 0.53]); pen.moveTo([x + 0.3, 0.53]).quadTo([x + 0.63, 0.5], [x + 0.61, 0.26], 2).quadTo([x + 0.6, 0], [x + 0.3, 0], 2).lineTo([x + 0.1, 0]) }],
      e: [0.62, (x) => { pen.moveTo([x + 0.05, 0.36]).lineTo([x + 0.47, 0.36]).quadTo([x + 0.46, 0.65], [x + 0.26, 0.65], 2).quadTo([x + 0.03, 0.64], [x + 0.04, 0.32], 2).quadTo([x + 0.05, 0], [x + 0.28, 0], 2).lineTo([x + 0.46, 0.08]) }],
      r: [0.42, (x) => { pen.moveTo([x + 0.07, 0]).lineTo([x + 0.07, 0.65]); pen.moveTo([x + 0.07, 0.42]).quadTo([x + 0.15, 0.65], [x + 0.36, 0.62], 2) }],
      c: [0.55, (x) => { pen.moveTo([x + 0.44, 0.56]).quadTo([x + 0.05, 0.78], [x + 0.04, 0.32], 3).quadTo([x + 0.06, -0.1], [x + 0.44, 0.09], 3) }],
      d: [0.65, (x) => { pen.moveTo([x + 0.48, 0]).lineTo([x + 0.48, 1]); pen.moveTo([x + 0.48, 0.55]).quadTo([x + 0.04, 0.8], [x + 0.04, 0.32], 3).quadTo([x + 0.05, -0.12], [x + 0.48, 0.12], 3) }],
      s: [0.5, (x) => { pen.moveTo([x + 0.36, 0.58]).quadTo([x + 0.05, 0.75], [x + 0.06, 0.48], 2).lineTo([x + 0.36, 0.22]).quadTo([x + 0.38, -0.08], [x + 0.04, 0.07], 2) }],
      n: [0.65, (x) => { pen.moveTo([x + 0.07, 0]).lineTo([x + 0.07, 0.65]); pen.moveTo([x + 0.07, 0.48]).quadTo([x + 0.48, 0.85], [x + 0.48, 0.42], 3).lineTo([x + 0.48, 0]) }],
      u: [0.65, (x) => { pen.moveTo([x + 0.48, 0.65]).lineTo([x + 0.48, 0]); pen.moveTo([x + 0.07, 0.65]).lineTo([x + 0.07, 0.22]).quadTo([x + 0.08, -0.18], [x + 0.48, 0.16], 3) }],
      m: [0.98, (x) => { pen.moveTo([x + 0.07, 0]).lineTo([x + 0.07, 0.65]); pen.moveTo([x + 0.07, 0.5]).quadTo([x + 0.43, 0.82], [x + 0.43, 0.42], 2).lineTo([x + 0.43, 0]); pen.moveTo([x + 0.43, 0.5]).quadTo([x + 0.8, 0.82], [x + 0.8, 0.42], 2).lineTo([x + 0.8, 0]) }],
      z: [0.55, (x) => { pen.moveTo([x + 0.05, 0.62]).lineTo([x + 0.42, 0.62]).lineTo([x + 0.05, 0.03]).lineTo([x + 0.44, 0.03]) }],
      '-': [0.4, (x) => { pen.moveTo([x + 0.05, 0.34]).lineTo([x + 0.3, 0.34]) }], ' ': [0.4, () => undefined],
    }
    let x = 0
    for (const ch of 'Mercedes-Benz Museum') { W[ch][1](x); x += W[ch][0] }
    const k = 11.2 / x, face = between(row(cLip, 100, 125), row(outer, 100, 125))
    // letters follow the wall's facets, on the lower third of the belt
    strokes(shade, pen.paths as Pt[][], { width: 0.13, depth: 1, place: (u, v, w) => { const t = 107.6 + u * k, p = face(t, 0.27 + v * 0.235), n = normal(t); return [p[0] + n[0] * (w * 0.1 - 0.02), p[1] + n[1] * (w * 0.1 - 0.02), p[2]] } })
  }

  return { skin, glass, dark, shade, pale, roof }
}

if (import.meta.main) {
  const SKIN = finish('brushed-aluminium', 0xcbd0d8, 0.5), SHADE = finish('shaded-metal', 0x7d848c, 0.7), PALE = finish('pale-panel', 0xadbdb6, 0.6), GRAVEL = finish('roof-gravel', 0xb0a598, 0.95)
  for (const detail of [false, true]) {
    const m = build(detail)
    const glb = writeGlb('stuttgart-mercedes-benz-museum', [
      { part: m.skin, material: SKIN }, { part: m.glass, material: windowVariant(2, 0x7b9097) }, { part: m.dark, material: windowVariant(3, 0x4f6066) },
      { part: m.shade, material: SHADE }, { part: m.pale, material: PALE }, { part: m.roof, material: GRAVEL },
    ])
    writeFileSync(new URL(`../models/stuttgart-mercedes-benz-museum${detail ? '.detail' : ''}.glb`, import.meta.url), glb)
  }
}
