/**
 * The signs of the Morgan Stanley Building, 1585 Broadway, Times Square,
 * between 47th and 48th Streets, as in May 2026. Procedural, CC0-1.0.
 *   bun generators/nyc-morgan-stanley-tickers.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. The building stays the map's OSM extrusion,
 * way/42496284 and its parts, of which the signs stand on
 *   way/259903122  the 20 m podium strip along Broadway,
 *   way/259903126  the 20 m podium along 47th Street,
 *   way/259903124  the 40 m setback tier behind them,
 *   way/259899654  the tower's 189 m front bay.
 *
 * THE STATE. The model used to show the signs of 1995 to about 2024: three raked
 * ticker bands, two tall screens, two drums and ten fins spelling 1585.B'WAY.
 * All are gone: Wikipedia ("1585 Broadway") says a Gensler renovation of the
 * lower storeys took the displays away in the mid-2020s, and the newest open
 * photo (m26, 18 May 2026) shows what replaced them, which is modelled now:
 * two loops of black LED panel, one over the other, bent round the corner of
 * 47th Street, with long openings that leave ribbons between, some of them
 * broken into open louvres; and MORGAN STANLEY'S name on the tower's crown.
 *
 * Lettering: STYLE.md letters only famous signs. The exception the user asked
 * for in the sign sweep of December 2026: the building's own name.
 *
 * THE SCREENS ARE DARK because the only open photo of them shows them switched off,
 * during the works. No open photo shows them lit, so neither a colour nor a
 * night glow is invented; look again when one turns up.
 *
 * Frame: x runs north along Broadway, y into the building (west), z up; bearing
 * 286.7. The origin is on the Broadway front of way/42496284, 12 m from its
 * south end; that front is y = 0 from x = -24.2 to 19.9.
 *
 * Measured with a camera fit of m26 to the tower (OSM corners, heights from
 * lidar NY_NewYorkCity of 2014; residuals under 7 px at 2919 px wide; the fitted
 * camera is 5 m from the photo's own GPS). The frame's Broadway face is taken as 1 m
 * outside OSM's front; the roof rail seen through the top opening then comes
 * out at 36.6 m, against 36.5 in the lidar, which checks the heights:
 * - upper loop 21.95-34.8 m: ribbons 34.8-32.4, 29.25-27.1 and 24.25-21.95;
 * - lower loop up to 20.15 m: ribbons 20.15-18.5, 15.35-13.2 and from 10.1
 *   down; openings between, which start where m26 shows them;
 * - louvres: top ribbon next to the corner, second ribbon at the north end,
 *   the lower loop's middle ribbon over half its length (15.8-12.9);
 * - the corner's radius about 4.5 m (traced from the loops' top edges), the
 *   upper loop's north corner rounded too, the lower one's sharp.
 * - the name: 15.1 m long, capitals 2.0 m high, starting 3.5 m from the bay's south
 *   edge, 1.3 m under the top. OSM's front bay stops at 189 m and lidar's at 190.9,
 *   so the name is let down 1.1 m with a strip of its own blue-grey glass,
 *   without which white letters would vanish on the map's pale wall.
 * The map's podium is wider than the fitted loops (55 m, lower), so along Broadway they
 * are stretched to 60.2 m (9%) and 52 m (15%, upper) to go round it, and
 * the lower one splays 2.1 m outward along 47th Street, where OSM's podium
 * steps out.
 * Estimated: the ribbons' depth, the lower loop's foot (8 m; a sidewalk shed
 * hides it), its 47th Street length (26 m) and everything on 48th Street,
 * which no photo shows: plain returns. The shed is left out as temporary.
 * The five columns are seen through the openings; their feet are not.
 *
 * The letters are drawn over m26's sign, rectified through the fitted camera:
 * a plain humanist sans. Bare metal: none; the louvres and columns are painted.
 * Night: nothing here is known to be lit. The crown strip is `glass`, which
 * reflects by day and stays dark.
 *
 * Photos (EVIDENCE):
 * - m26 "1585 Broadway - Morgan Stanley Building (55283615766).jpg", Ajay
 *   Suresh, CC BY 4.0, 18 May 2026: everything above.
 *   https://commons.wikimedia.org/wiki/File:1585_Broadway_-_Morgan_Stanley_Building_(55283615766).jpg
 * - p4 "Morgan Stanley Headquarters (48105951892).jpg", Ajay Suresh, CC BY
 *   2.0, 2019: the signs that are gone.
 *   https://commons.wikimedia.org/wiki/File:Morgan_Stanley_Headquarters_(48105951892).jpg
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'
import type { Pt } from './outline-letters'
import { box, face, on, save, wall } from './nyc-two-times-square-signs'

// ------------------------------------------------------------ the loops
const T = 0.5 // the ribbons' depth
/** A path in plan with its corners rounded, walked with the street on its left; `r[i]` is corner i's radius. */
function rounded(pts: Pt[], r: number[], k: number): { p: Pt[]; knots: number[] } {
  const p: Pt[] = [pts[0]], knots = [0]
  const unit = (a: Pt, b: Pt): Pt => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  for (let i = 1; i < pts.length - 1; i++) {
    const a = unit(pts[i - 1], pts[i]), b = unit(pts[i], pts[i + 1]), turn = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1])))
    if (!r[i]) { p.push(pts[i]); knots.push(p.length - 1); continue }
    const t = r[i] * Math.tan(turn / 2), side = Math.sign(a[0] * b[1] - a[1] * b[0])
    const s: Pt = [pts[i][0] - a[0] * t, pts[i][1] - a[1] * t], c: Pt = [s[0] - a[1] * r[i] * side, s[1] + a[0] * r[i] * side]
    for (let j = 0; j <= k; j++) {
      const q = (side * turn * j) / k, x = s[0] - c[0], y = s[1] - c[1]
      p.push([c[0] + x * Math.cos(q) - y * Math.sin(q), c[1] + x * Math.sin(q) + y * Math.cos(q)])
    }
    knots.push(p.length - 1)
  }
  p.push(pts[pts.length - 1])
  return { p, knots }
}
type Hole = { s0: number; s1: number; z0: number; z1: number }
/** A loop of panel `T` deep along a path, solid from z0 to z1 but for its openings. */
function loop(part: Part, path: Pt[], z0: number, z1: number, holes: Hole[]) {
  const L = [0]
  for (let i = 1; i < path.length; i++) L.push(L[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]))
  const end = L[L.length - 1]
  const uniq = (v: number[]) => [...new Set(v.map((x) => Math.round(x * 1000) / 1000))].sort((a, b) => a - b).filter((x, i, l) => !i || x - l[i - 1] > 0.01)
  const S = uniq([...L, ...holes.flatMap((h) => [h.s0, h.s1])].filter((s) => s >= 0 && s <= end + 1e-3)), Z = uniq([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])])
  /** The street face's point at s, and the back's, mitred at the bends. */
  const nrm = path.slice(1).map((q, i): Pt => { const d = Math.hypot(q[0] - path[i][0], q[1] - path[i][1]); return [(q[1] - path[i][1]) / -d, (q[0] - path[i][0]) / d] })
  const at = (s: number): [Pt, Pt] => {
    let i = L.findIndex((l) => Math.abs(l - s) < 2e-3)
    if (i >= 0) {
      const a = nrm[Math.max(0, i - 1)], b = nrm[Math.min(nrm.length - 1, i)], k = 1 + a[0] * b[0] + a[1] * b[1]
      return [path[i], [path[i][0] + ((a[0] + b[0]) / k) * T, path[i][1] + ((a[1] + b[1]) / k) * T]]
    }
    i = L.findIndex((l) => l > s) - 1
    const t = (s - L[i]) / (L[i + 1] - L[i]), q: Pt = [path[i][0] + (path[i + 1][0] - path[i][0]) * t, path[i][1] + (path[i + 1][1] - path[i][1]) * t]
    return [q, [q[0] + nrm[i][0] * T, q[1] + nrm[i][1] * T]]
  }
  const pts = S.map(at)
  const solid = (i: number, j: number) => {
    if (i < 0 || j < 0 || i >= S.length - 1 || j >= Z.length - 1) return false
    const s = (S[i] + S[i + 1]) / 2, z = (Z[j] + Z[j + 1]) / 2
    return !holes.some((h) => s > h.s0 && s < h.s1 && z > h.z0 && z < h.z1)
  }
  const V = (q: Pt, z: number): V3 => [q[0], q[1], z]
  for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) {
    if (!solid(i, j)) continue
    const [a, A] = pts[i], [b, B] = pts[i + 1], lo = Z[j], hi = Z[j + 1], out: V3 = [a[0] + b[0] - A[0] - B[0], a[1] + b[1] - A[1] - B[1], 0], fwd: V3 = [b[0] - a[0], b[1] - a[1], 0]
    face(part, [V(a, lo), V(b, lo), V(b, hi), V(a, hi)], out)
    face(part, [V(A, lo), V(B, lo), V(B, hi), V(A, hi)], [-out[0], -out[1], 0])
    if (!solid(i, j + 1)) face(part, [V(a, hi), V(b, hi), V(B, hi), V(A, hi)], [0, 0, 1])
    if (!solid(i, j - 1)) face(part, [V(a, lo), V(b, lo), V(B, lo), V(A, lo)], [0, 0, -1])
    if (!solid(i + 1, j)) face(part, [V(b, lo), V(b, hi), V(B, hi), V(B, lo)], fwd)
    if (!solid(i - 1, j)) face(part, [V(a, lo), V(a, hi), V(A, hi), V(A, lo)], [-fwd[0], -fwd[1], 0])
  }
  /** How far along the path a point of it lies. */
  const where = (q: Pt) => {
    let best = Infinity, r = 0
    for (let i = 0; i < path.length - 1; i++) {
      const dx = path[i + 1][0] - path[i][0], dy = path[i + 1][1] - path[i][1], t = Math.max(0, Math.min(1, ((q[0] - path[i][0]) * dx + (q[1] - path[i][1]) * dy) / (dx * dx + dy * dy)))
      const d = Math.hypot(path[i][0] + dx * t - q[0], path[i][1] + dy * t - q[1])
      if (d < best) { best = d; r = L[i] + (L[i + 1] - L[i]) * t }
    }
    return r
  }
  return { end, where }
}

// ------------------------------------------------------------ the name (m26): x from the left in m, then the strokes, one cap (2 m) high
const X = 0.7 // the small letters' height
const oval = (p: Pen, c: number, rx: number) => p.circle([c, X / 2], rx, X / 2, 12)
const NAME: [number, (p: Pen) => unknown][] = [
  [0.1, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.34, 0.06]).lineTo([0.68, 1]).lineTo([0.68, 0])], // M
  [1.89, (p) => oval(p, 0.23, 0.23)], // o
  [3.09, (p) => { p.moveTo([0, 0]).lineTo([0, X]); p.moveTo([0, 0.42]).quadTo([0.04, 0.7], [0.26, X], 4) }], // r
  [3.78, (p) => { oval(p, 0.21, 0.21); p.moveTo([0.42, X]).lineTo([0.42, 0]).cubicTo([0.42, -0.32], [0.08, -0.32], [0.02, -0.16], 6) }], // g
  [5.03, (p) => { p.moveTo([0.04, 0.6]).cubicTo([0.12, 0.78], [0.42, 0.76], [0.42, 0.48], 5).lineTo([0.42, 0]); p.moveTo([0.42, 0.42]).cubicTo([0.2, 0.42], [0, 0.38], [0, 0.19], 4).cubicTo([0, -0.06], [0.34, -0.06], [0.42, 0.16], 5) }], // a
  [6.4, (p) => { p.moveTo([0, 0]).lineTo([0, X]); p.moveTo([0, 0.42]).cubicTo([0.04, 0.8], [0.4, 0.8], [0.4, 0.46], 6).lineTo([0.4, 0]) }], // n
  [7.95, (p) => p.moveTo([0.5, 0.84]).cubicTo([0.4, 1.07], [0.04, 1.07], [0.04, 0.76], 5).cubicTo([0.04, 0.46], [0.54, 0.56], [0.54, 0.26], 5).cubicTo([0.54, -0.07], [0.1, -0.07], [0, 0.17], 5)], // S
  [9.25, (p) => { p.moveTo([0.1, 0.94]).lineTo([0.1, 0.16]).quadTo([0.1, 0], [0.28, 0.01], 4); p.moveTo([0, X]).lineTo([0.28, X]) }], // t
  [10.03, (p) => { p.moveTo([0.04, 0.6]).cubicTo([0.12, 0.78], [0.42, 0.76], [0.42, 0.48], 5).lineTo([0.42, 0]); p.moveTo([0.42, 0.42]).cubicTo([0.2, 0.42], [0, 0.38], [0, 0.19], 4).cubicTo([0, -0.06], [0.34, -0.06], [0.42, 0.16], 5) }], // a
  [11.4, (p) => { p.moveTo([0, 0]).lineTo([0, X]); p.moveTo([0, 0.42]).cubicTo([0.04, 0.8], [0.4, 0.8], [0.4, 0.46], 6).lineTo([0.4, 0]) }], // n
  [12.62, (p) => p.moveTo([0, 0]).lineTo([0, 1])], // l
  [13.1, (p) => p.moveTo([0, 0.38]).lineTo([0.44, 0.38]).cubicTo([0.44, 0.82], [0, 0.82], [0, 0.36], 7).cubicTo([0, -0.08], [0.34, -0.06], [0.43, 0.13], 6)], // e
  [14.22, (p) => { p.moveTo([0, X]).lineTo([0.24, 0.02]); p.moveTo([0.5, X]).lineTo([0.24, 0.02]).quadTo([0.17, -0.25], [0.02, -0.24], 4) }], // y
]

export function build(det: boolean) {
  const led = new Part(), slat = new Part(), steel = new Part(), white = new Part(), crown = new Part()
  const k = det ? 10 : 5

  // ---- the upper loop: from 47th Street round the corner, along Broadway, into 48th
  {
    const { p } = rounded([[-23.42, 23.85], [-27.5, 7.2], [-27.5, -1], [24.5, -1], [24.5, 5.4]], [0, 0, 4.5, 4, 0], k)
    const probe = loop(new Part(), p, 0, 1, []), X1 = (x: number) => probe.where([x, -1]), Y1 = (y: number) => probe.where(y < 7.2 ? [-27.5, y] : [-27.5 + (y - 7.2) * 0.245, y])
    const A = X1(-19.4), N = X1(17.4), W = Y1(5.1), WE = 0
    loop(led, p, 21.95, 34.8, [
      { s0: A, s1: N, z0: 29.25, z1: 32.4 }, { s0: A, s1: N, z0: 24.25, z1: 27.1 },
      { s0: A, s1: X1(-11.5), z0: 32.4, z1: 34.8 }, { s0: X1(12.9), s1: N, z0: 27.1, z1: 29.25 },
      { s0: WE, s1: W, z0: 29.25, z1: 32.4 }, { s0: WE, s1: W, z0: 24.25, z1: 27.1 },
      { s0: WE, s1: Y1(12), z0: 32.4, z1: 34.8 }, { s0: WE, s1: Y1(17.4), z0: 27.1, z1: 29.25 },
    ])
    const B = wall([0, -1], [1, -1]), S = wall([-23.42, 23.85], [-27.5, 7.2]), len = Math.hypot(4.08, 16.65)
    const bars = (w: typeof B, s0: number, s1: number, z0: number, z1: number) => { for (let i = 0; i < 4; i++) { const z = z0 + ((z1 - z0) * (i + 0.5)) / 4; box(slat, w, s0, s1, z - 0.17, z + 0.17, -0.42, -0.08, 'lr') } }
    bars(B, -19.4, -11.5, 32.4, 34.8); bars(B, 12.9, 17.4, 27.1, 29.25)
    bars(S, 0, len - 4.94, 32.4, 34.8); bars(S, 0, len - 10.5, 27.1, 29.25)
  }
  // ---- the lower loop, splayed along 47th Street to clear the map's podium
  {
    const { p } = rounded([[-27.2, 34], [-32.1, 8.1], [-30, -1.2], [30.2, -1.2], [30.2, 5]], [0, 0, 4.5, 0.3, 0], k)
    const probe = loop(new Part(), p, 0, 1, []), X1 = (x: number) => probe.where([x, -1.2]), Y1 = (y: number) => probe.where([-32.1 + ((y - 8.1) * 4.9) / 25.9, y])
    const A = X1(-16.5), N = X1(22.1), W = Y1(9.4)
    loop(led, p, 8, 20.15, [
      { s0: A, s1: N, z0: 15.35, z1: 18.5 }, { s0: A, s1: N, z0: 10.1, z1: 13.2 },
      { s0: A, s1: X1(1.2), z0: 13.2, z1: 15.35 },
      { s0: 0, s1: W, z0: 15.35, z1: 18.5 }, { s0: 0, s1: W, z0: 10.1, z1: 13.2 }, { s0: 0, s1: Y1(16), z0: 18.5, z1: 20.15 },
    ])
    const B = wall([0, -1.2], [1, -1.2]), S = wall([-27.2, 34], [-32.1, 8.1]), len = Math.hypot(4.9, 25.9)
    for (let i = 0; i < 4; i++) box(slat, B, -16.5, 1.2, 13.05 + i * 0.75, 13.3 + i * 0.75, -0.42, -0.08, 'lr')
    for (let i = 0; i < 3; i++) box(slat, S, 0, len - 8.05, 18.65 + i * 0.55, 18.95 + i * 0.55, -0.42, -0.08, 'lr')
  }
  // ---- the columns that carry them, and in the detail model the arms back to the tier
  {
    const B = wall([0, 0], [1, 0])
    for (const x of [-14.8, -6.7, 0.9, 8.6, 15.4]) {
      box(steel, B, x - 0.35, x + 0.35, 0, 33.6, 0.06, 0.48, 'bu')
      if (det) for (const z of [31.2, 26, 22.6]) box(steel, B, x - 0.12, x + 0.12, z - 0.15, z + 0.15, -4.05, 0.06, 'fb')
    }
    if (det) for (const x of [-23.5, 21.5]) for (const z of [33.4, 28.2, 23]) box(steel, B, x - 0.12, x + 0.12, z - 0.15, z + 0.15, -4.05, 0.5, 'fb')
  }
  // ---- the name on the crown
  {
    const C = wall([-4.63, 30.05], [17.12, 25.2]), H = 2.0, Z = 186.15
    box(crown, C, 0.05, 22.23, 184.9, 188.95, 0.05, 0.16, 'b')
    for (const [x, draw] of NAME) {
      const pen = new Pen()
      draw(pen)
      strokes(white, pen.paths, { width: det ? 0.14 : 0.17, depth: 0.2 / H, flat: !det, place: (a, b, w) => on(C, 3.45 + x + a * H, Z + b * H, (det ? 0.17 : 0.08) + w * H) })
    }
  }
  return { led, slat, steel, white, crown }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save('nyc-morgan-stanley-tickers', 'Morgan Stanley Building signs', det, [
    { part: m.led, material: finish('sign-frame', 0x4a4f57, 0.6) },
    { part: m.slat, material: finish('sign-louvre', 0x7f868d) },
    { part: m.steel, material: finish('sign-steel', 0xcfd3d6) },
    { part: m.white, material: finish('sign-white', 0xf3f5f7) },
    { part: m.crown, material: finish('glass-crown', 0x86a6c4, 0.24) },
  ], 286.7)
}
