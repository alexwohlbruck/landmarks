/**
 * Altfriesisches Haus, Keitum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-altfriesisches-haus.ts
 *
 * A captain's house of 1739, long home of the teacher and collector C. P.
 * Hansen, a museum since 1908: one long, low Uthland-Frisian house of bare red
 * brick with blue-black doors and white sashes, under a thick thatched roof with
 * steep half hips, a sod ridge and two brick chimneys. On the sea side a pointed
 * thatched gable stands over the round-headed door, with iron letters, a loft
 * hatch and a small round window; iron figures on the west gable read 1739.
 * The first half of this file is a small kit (half-hipped thatch, small-paned
 * windows, iron figures) that sylt-museum.ts imports.
 *
 * Frame: bearing 346.2 (the ridge is x, the sea side with the pointed gable +y),
 * origin at the centre of the walls in the state survey, 8.3727002 54.8956325.
 * The OSM outline lies 1.3 m west and 3.6 m south of the survey, surface model and
 * aerial, while its neighbours' outlines agree with them; the survey is used.
 * Heights in the code are above the ground at the walls, 9.3 m NHN; LIFT puts
 * them over y = 0.
 *
 * Sources
 *  - Surface model bDOM20 (2024), terrain DGM1, LoD2 building model, aerial:
 *    (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 *  - OSM way/120231013 (ODbL), identity; Wikidata Q20170637.
 *  - https://de.wikipedia.org/wiki/Altfriesisches_Haus: 1739, captain's house,
 *    brick and thatch, Hansen, museum since 1908 (its lead also says "since 1640").
 *  - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *    Altes ostfriesisches Haus Sylt (39067483092).jpg, dronepicr, CC BY 2.0: sea side
 *    Altfriesisches Haus Keitum, Sylt@20171229 01.jpg and 02.jpg, Hajotthu, CC BY-SA 3.0: south-west
 *    Am Kliff 13.JPG, BBKurt, CC BY-SA 4.0: south-west, sunlit brick
 *    Gammelfrisisk Hus Kejtum 1.jpg to 3.jpg, Sildi85, CC BY-SA 4.0: north-west, east gable
 *    Lornsengedenktafel Altfriesisches Haus.JPG, Hermann Junghans, CC BY-SA 3.0 de: tablet
 *
 * Measured: walls (LoD2), roof section, ridge (surface model); hips, gable, chimneys
 *   and all openings (five photos solved together for their cameras, about 0.2 m).
 * Estimated: thickness of the thatch, depths, heights on the east gable (scaled from
 *   its windows, as a garden wall hides its foot).
 * Doubts: the north-east corner and the roof at the east end are half hidden by trees.
 * Left out: letters on the two name boards and the tablet, notice stands, lightning
 *   rods, fences, the well, benches. The door is drawn shut.
 */
import { Part, type V3, cross, sub } from './mesh'
import { finish, PALETTE } from './palette'
import { archBand, box, type Face, flat, type Layer, type Opening, rect, relief, stroke, type UZ, wall, WHITE, write } from './sylt-st-severin'
import { along, type DZ, HEATHER, smooth, thatch } from './sylt-st-peter'

// ---------------------------------------------------------------- shared kit
export type Place = (a: number, d: number, z: number) => V3
/** A half hip: from the ridge, `run` in from the edge, down to the height `z` at the edge. */
export type Hip = { run: number; z: number; brow?: { d: number; w: number; h: number } }
export type Hood = {
  a: number; b: number; half: DZ[]; t: number; hips: [Hip | null, Hip | null]
  /** Left open on one side from d on, between a0 and a1 (a gable rises there). */
  cut?: { a0: number; a1: number; side: number; d: number }
  /** Only this side of the ridge is drawn. */
  one?: number
}
/** The top of a thatched roof at a along the ridge and d across it. */
export function top(r: Hood, a: number, d: number): number {
  let z = along(r.half, d)
  r.hips.forEach((h, i) => {
    if (!h) return
    const e = i ? r.b - a : a - r.a, q = Math.min(1, Math.max(0, e / h.run)), peak = r.half[0][1]
    // a little fuller than a plane, as thatch is
    let y = h.z + (peak - h.z) * (q + 0.1 * Math.sin(Math.PI * q))
    if (h.brow) y += h.brow.h * Math.exp(-(((d - h.brow.d) / h.brow.w) ** 4)) * Math.max(0, 1 - q * 2)
    z = e >= h.run ? z : Math.min(z, y)
  })
  return z
}
/** Where a wall at (a, d) ends: inside the thatch. */
export function under(r: Hood, a: number, d: number): number {
  const e = 0.03, D = r.half[r.half.length - 1][0], peak = r.half[0][1]
  // each slope by itself, so that nothing jumps where they meet
  const one = (q: Hood) => {
    const z = top(q, a, d), gx = (top(q, a + e, d) - top(q, a - e, d)) / 2 / e, gy = (top(q, a, d + e) - top(q, a, d - e)) / 2 / e
    return z - r.t * 0.62 * Math.hypot(1, gx, gy)
  }
  return Math.min(one({ ...r, hips: [null, null] }), ...r.hips.map((h, i) => {
    if (!h || (i ? r.b - a : a - r.a) > h.run) return Infinity
    return one({ ...r, half: [[0, peak], [D * 2, peak]], hips: r.hips.map((q, j) => (j === i ? q : null)) as Hood['hips'] })
  }))
}
/**
 * A thick thatched roof with half hips: the top as one smooth skin whose creases follow the hips, a rounded edge all
 * round, and an underside wherever `inside` (of the house) is false.
 */
export function hood(part: Part, M: Place, r: Hood, inside: (a: number, d: number) => boolean, detail: boolean) {
  const nh = detail ? 5 : 2, n1 = detail ? 7 : 2, round = detail ? 3 : 1, D = r.half[r.half.length - 1][0]
  const cols = [r.a, r.b]
  r.hips.forEach((h, i) => { if (h) for (let k = 1; k <= nh; k++) cols.push(i ? r.b - (h.run * k) / nh : r.a + (h.run * k) / nh) })
  if (r.cut) cols.push(r.cut.a0, r.cut.a1)
  cols.sort((p, q) => p - q)
  /** How far from the ridge the hip meets the main slope at a; 0 between the hips. */
  const line = (a: number) => {
    if (!r.hips.some((h, i) => h && (i ? r.b - a : a - r.a) < h.run - 1e-6)) return 0
    const flatTop: Hood = { ...r, hips: r.hips.map((q) => (q ? { ...q, brow: undefined } : null)) as Hood['hips'] }
    let lo = 0, hi = D
    for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (along(r.half, m) > top(flatTop, a, m) + 1e-9) lo = m; else hi = m }
    return lo
  }
  type P = { a: number; d: number; p: V3; n: V3; o: V3; key: string }
  const all = new Map<string, P>()
  const at = (a: number, d: number): P => {
    const key = `${a.toFixed(3)},${(d + 0).toFixed(3)}`.replace('-0.000', '0.000')
    let v = all.get(key)
    if (!v) { v = { a, d, p: M(a, d, top(r, a, d)), n: [0, 0, 0], o: [0, 0, 0], key }; all.set(key, v) }
    return v
  }
  const rows = cols.map((a) => {
    const c = line(a), one = [...Array.from({ length: n1 }, (_, k) => (c * k) / n1), ...r.half.map(([d]) => c + (d / D) * (D - c))]
    if (r.cut) { // a row exactly at the cut
      let best = n1 + 1
      one.forEach((d, k) => { if (k > n1 && k < one.length - 1 && Math.abs(d - r.cut!.d) < Math.abs(one[best] - r.cut!.d)) best = k })
      if (Math.abs(a - r.cut.a0) < 1e-6 || Math.abs(a - r.cut.a1) < 1e-6) one[best] = r.cut.d
    }
    return one
  })
  const cutRow = r.cut ? rows[cols.indexOf(r.cut.a0)].indexOf(r.cut.d) : -1
  const tris: P[][] = [], n = rows[0].length
  for (let i = 0; i < cols.length - 1; i++) for (const s of r.one ? [r.one] : [-1, 1]) for (let j = 0; j < n - 1; j++) {
    const m = (cols[i] + cols[i + 1]) / 2
    if (r.cut && s === r.cut.side && j >= cutRow && m > r.cut.a0 && m < r.cut.a1) continue
    const q = [at(cols[i], s * rows[i][j]), at(cols[i + 1], s * rows[i + 1][j]), at(cols[i + 1], s * rows[i + 1][j + 1]), at(cols[i], s * rows[i][j + 1])]
    for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) {
      const N = cross(sub(t[1].p, t[0].p), sub(t[2].p, t[0].p))
      if (t[0].key === t[1].key || t[1].key === t[2].key || t[0].key === t[2].key || Math.hypot(...N) < 1e-5) continue
      const g = N[2] < 0 ? -1 : 1
      tris.push(g < 0 ? [t[0], t[2], t[1]] : t)
      for (const v of t) for (const k of [0, 1, 2]) v.n[k] += (N[k] * g) / Math.hypot(...N) ** 0.5
    }
  }
  const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
  for (const v of all.values()) v.n = unit(v.n)
  const edges = new Set(tris.flatMap((t) => t.map((v, i) => `${v.key}|${t[(i + 1) % 3].key}`)))
  const rim = tris.flatMap((t) => t.map((v, i) => [v, t[(i + 1) % 3]])).filter(([v, w]) => !edges.has(`${w.key}|${v.key}`))
  for (const [v, w] of rim) { const o = unit(cross(sub(w.p, v.p), [0, 0, 1])); for (const q of [v, w]) for (const k of [0, 1, 2]) q.o[k] += o[k] }
  for (const v of all.values()) { const f = v.o[0] * v.n[0] + v.o[1] * v.n[1] + v.o[2] * v.n[2]; v.o = unit([v.o[0] - v.n[0] * f, v.o[1] - v.n[1] * f, v.o[2] - v.n[2] * f]) }
  const off = (v: P, x: number, y: number): V3 => [0, 1, 2].map((k) => v.p[k] + v.n[k] * x + v.o[k] * y) as V3
  const put = (a: V3, b: V3, c: V3, N: V3[]) => {
    const g = cross(sub(b, a), sub(c, a)), s = [0, 1, 2].reduce((q, k) => q + g[k] * (N[0][k] + N[1][k] + N[2][k]), 0)
    if (Math.hypot(...g) < 1e-7) return
    if (s < 0) part.tri(a, c, b, undefined, undefined, undefined, [N[0], N[2], N[1]] as [V3, V3, V3]); else part.tri(a, b, c, undefined, undefined, undefined, N as [V3, V3, V3])
  }
  // where hip and main slope meet at the edge, rim and underside twist: there both sides are drawn, or one looks through
  const knots = r.hips.flatMap((h, i) => (h ? [-1, 1].map((s) => at(i ? r.b : r.a, s * line(i ? r.b : r.a))) : []))
  const both = (a: V3, b: V3, c: V3, N: V3[], twist: boolean) => { put(a, b, c, N); if (twist) put(a, b, c, N.map((n) => n.map((q) => -q) as V3)) }
  for (const t of tris) {
    put(t[0].p, t[1].p, t[2].p, t.map((v) => v.n))
    if (!t.every((v) => inside(v.a, v.d))) { const b = t.map((v) => off(v, -r.t, 0)); both(b[0], b[1], b[2], t.map((v) => v.n.map((q) => -q) as V3), t.some((v) => knots.includes(v))) }
  }
  const steps = Array.from({ length: round * 2 + 1 }, (_, k) => (Math.PI * k) / (round * 2))
  for (const [v, w] of rim) {
    if (inside(v.a, v.d) && inside(w.a, w.d)) continue
    const ring = (q: P) => steps.map((g) => ({ p: off(q, (Math.cos(g) - 1) * (r.t / 2), Math.sin(g) * r.t * 0.28), n: unit([0, 1, 2].map((k) => q.n[k] * Math.cos(g) + q.o[k] * Math.sin(g)) as V3) }))
    const A = ring(v), B = ring(w), twist = knots.includes(v) || knots.includes(w)
    for (let k = 0; k < steps.length - 1; k++) { both(A[k].p, B[k].p, B[k + 1].p, [A[k].n, B[k].n, B[k + 1].n], twist); both(A[k].p, B[k + 1].p, A[k + 1].p, [A[k].n, B[k + 1].n, A[k + 1].n], twist) }
  }
}
/** The sods that weigh the ridge down: a flat rounded strip `w` wide to each side. */
export function sods(part: Part, M: Place, r: Hood, a: number, b: number, w: number, detail: boolean, up = 0.17) {
  const half = [0, 0.5, 1].map((q) => [q * w, along(r.half, q * w) + up - q * q * up * 0.55] as DZ)
  thatch(part, M, a, b, detail ? smooth(half, 3) : half, 0.3, detail ? 2 : 1)
}
/** Places along a gable wall (u = d + shift, or mirrored) where the roof's line bends. */
export const bends = (r: Hood, a: number, half: number, detail: boolean) => {
  const n = detail ? 40 : 16, out: number[] = []
  for (let i = 0; i <= n; i++) out.push(-half + (2 * half * i) / n)
  // keep only the points where the line really bends
  for (let i = 0; i < n; i++) { // the corner where hip and main slope meet
    let [lo, hi] = [out[i], out[i + 1]]
    const f = (d: number) => under(r, a, d) - under({ ...r, hips: [null, null] }, a, d) > -1e-6
    if (f(lo) !== f(hi)) { for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (f(m) === f(out[i])) lo = m; else hi = m } out.push(lo) }
  }
  out.sort((p, q) => p - q)
  const last = out.length - 1, z = out.map((d) => under(r, a, d))
  return out.filter((_, i) => i === 0 || i === last || Math.abs(z[i - 1] + ((z[i + 1] - z[i - 1]) * (out[i] - out[i - 1])) / (out[i + 1] - out[i - 1]) - z[i]) > (detail ? 0.004 : 0.03))
}
export type Paint = { frame: Part; sash: Part; glass: Part }
/** A small-paned window: dark frame, white sashes. Returns the opening; the woodwork is drawn at once. */
export function pane(F: Face, p: Paint, u0: number, u1: number, z0: number, z1: number, sashes: number, detail: boolean, bars = 2): Opening {
  const D = 0.1, b = 0.058, G: Face = (u, z, d = 0) => F(u, z, D + d), a0 = u0 + b, a1 = u1 - b, c0 = z0 + b, c1 = z1 - b
  // frame: a raised ring lapping over the wall
  for (const [x0, x1, y0, y1] of [[u0, u1, z0, c0], [u0, u1, c1, z1], [u0, a0, c0, c1], [a1, u1, c0, c1]]) relief(p.frame, F, rect(x0, x1, y0, y1), 0.045, 0.1)
  const w = (a1 - a0) / sashes, s = detail ? 0.055 : 0.075
  if (detail) for (let i = 0; i < sashes; i++) {
    const l = a0 + i * w + (i ? 0.025 : 0), r = a0 + (i + 1) * w - (i < sashes - 1 ? 0.025 : 0)
    if (i) relief(p.frame, G, rect(a0 + i * w - 0.03, a0 + i * w + 0.03, c0, c1), 0.1, 0)
    {
      for (const [x0, x1, y0, y1] of [[l, r, c0, c0 + s], [l, r, c1 - s, c1], [l, l + s, c0 + s, c1 - s], [r - s, r, c0 + s, c1 - s]]) relief(p.sash, G, rect(x0, x1, y0, y1), 0.06, 0)
      const m = (l + r) / 2
      relief(p.sash, G, rect(m - 0.018, m + 0.018, c0 + s, c1 - s), 0.045, 0)
      for (let k = 1; k <= bars; k++) { const z = c0 + ((c1 - c0) * k) / (bars + 1); for (const [x0, x1] of [[l + s, m - 0.018], [m + 0.018, r - s]]) relief(p.sash, G, rect(x0, x1, z - 0.018, z + 0.018), 0.045, 0) }
    }
  }
  if (!detail) {
    for (const [y0, y1] of [[c0, c0 + s], [c1 - s, c1]]) relief(p.sash, G, rect(a0, a1, y0, y1), 0.06, 0)
    for (let i = 0; i <= sashes; i++) { const m = i === 0 ? a0 + s / 2 : i === sashes ? a1 - s / 2 : a0 + i * w, h = i % sashes ? s * 0.8 : s / 2; relief(p.sash, G, rect(m - h, m + h, c0 + s, c1 - s), 0.06, 0) }
    if (bars) relief(p.sash, G, rect(a0 + s, a1 - s, (c0 + c1) / 2 - 0.025, (c0 + c1) / 2 + 0.025), 0.04, 0)
  }
  return { u: (u0 + u1) / 2, w: a1 - a0, z0: c0, z1: c1, head: 'flat', fill: p.glass, depth: D, reveal: p.frame }
}
/** An arch of standing bricks, each its own block in the detail model. */
export function voussoirs(part: Part, F: Face, u: number, z: number, ri: number, ro: number, a0: number, a1: number, detail: boolean) {
  if (!detail) return archBand(part, F, u, z, ri, ro, 0.05, 8, a0, a1)
  const n = Math.max(5, Math.round((((a1 - a0) * Math.PI) / 180) * (ri + ro) / 2 / 0.13)), at = (r: number, i: number): UZ => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [u + r * Math.cos(a), z + r * Math.sin(a)] }
  for (let i = 0; i < n; i++) relief(part, F, [at(ri, i + 0.13), at(ro, i + 0.13), at(ro, i + 0.87), at(ri, i + 0.87)], 0.06, 0.01)
}
const GLYPH: Record<string, UZ[][]> = {
  I: [[[0, -0.5], [0, 0.5]], [[-0.1, 0.46], [0.1, 0.46]], [[-0.1, -0.46], [0.1, -0.46]]],
  1: [[[-0.16, 0.36], [0, 0.5], [0, -0.42], [-0.12, -0.5]], [[0, -0.42], [0.14, -0.5]]],
  7: [[[-0.32, 0.36], [-0.26, 0.48], [0.22, 0.46], [0, 0], [0, -0.44], [0.12, -0.36]]],
  3: [[[-0.26, 0.48], [0.24, 0.46], [0, 0.12], [0.2, 0.02], [0.24, -0.26], [0.06, -0.48], [-0.24, -0.4]]],
  9: [[[0.2, 0.26], [0.04, 0.06], [-0.18, 0.12], [-0.2, 0.38], [0, 0.5], [0.18, 0.4], [0.2, 0], [0.06, -0.4], [-0.2, -0.48]]],
  5: [[[0.24, 0.5], [-0.12, 0.46], [-0.16, 0.08], [0.1, 0.12], [0.24, -0.14], [0.08, -0.46], [-0.24, -0.4]]],
  8: [[[0, 0.04], [0.2, 0.2], [0.14, 0.44], [-0.14, 0.44], [-0.2, 0.2], [0, 0.04], [0.24, -0.18], [0.16, -0.46], [-0.16, -0.46], [-0.24, -0.18], [0, 0.04]]],
  4: [[[0.02, 0.5], [-0.3, -0.04], [0.32, -0.04]], [[0.12, 0.2], [0.12, -0.5]]],
  P: [[[-0.16, -0.48], [-0.14, 0.46]], [[-0.24, 0.42], [0.1, 0.48], [0.24, 0.26], [0.1, 0.02], [-0.14, 0]]],
  B: [[[-0.18, -0.48], [-0.16, 0.46]], [[-0.26, 0.42], [0.08, 0.46], [0.16, 0.22], [-0.16, 0.04], [0.22, -0.08], [0.2, -0.38], [-0.18, -0.44]]],
  M: [[[-0.4, -0.3], [-0.36, 0.34], [-0.14, 0.4], [-0.08, -0.2]], [[-0.1, 0.3], [0.12, 0.42], [0.18, -0.2]], [[0.16, 0.3], [0.36, 0.36], [0.4, -0.3]]],
  K: [[[-0.18, -0.48], [-0.16, 0.48]], [[0.22, 0.46], [-0.14, 0.02], [0.24, -0.46]]],
  V: [[[-0.2, 0.44], [0, -0.4], [0.24, 0.48]]],
}
/** A wall anchor of flat iron in the shape of a figure or letter, h high about (u, z). */
export function iron(part: Part, F: Face, c: string, u: number, z: number, h: number, detail: boolean) {
  const w = detail ? 0.055 : 0.08
  let k = 0
  for (const l of GLYPH[c]) for (let i = 0; i < l.length - 1; i++) {
    // each stroke runs half its width past its ends, and overlaps the next at another height
    const [p, q] = [l[i], l[i + 1]], a: UZ = [u + p[0] * h, z + p[1] * h], b: UZ = [u + q[0] * h, z + q[1] * h], s = (w / 2 / Math.hypot(b[0] - a[0], b[1] - a[1])) * 0.8
    stroke(part, F, [a[0] - (b[0] - a[0]) * s, a[1] - (b[1] - a[1]) * s], [b[0] + (b[0] - a[0]) * s, b[1] + (b[1] - a[1]) * s], w, 0.07 + (k++ % 2) * 0.012, 0.02)
  }
}
/** A square brick stack with a corbelled head. */
export function chimney(part: Part, x: number, y: number, w: number, l: number, z0: number, z1: number) {
  const b = (e: number, p: number, q: number, foot = false) => box(part, x - w / 2 - e, x + w / 2 + e, y - l / 2 - e, y + l / 2 + e, p, q, foot)
  b(0.07, z0, z0 + 0.55); b(0, z0 + 0.5, z1 - 0.1); b(0.07, z1 - 0.17, z1, true)
}
/** An upright wall face whose foot, z = 0, stands `lift` lower, at y = 0. */
export const footed = (f: Face, lift: number): Face => (u, z, d) => { const p = f(u, z === 0 ? -lift : z, d); return [p[0], p[1], p[2] + lift] }
export const PAINT = finish('blue-black-paint', 0x46525c)
/** the old, greyed thatch of the Keitum houses, darker than Rantum's new one */
export const REED = finish('thatch', 0x8a8179)

// ---------------------------------------------------------------- the house
const LIFT = 0.3
const X = 10.7, Y = 4.0 // half the walls' length and depth
const MAIN: DZ[] = [[0, 5.82], [0.35, 5.77], [0.85, 5.42], [1.5, 4.93], [2.3, 4.24], [3.0, 3.6], [3.7, 2.98], [4.4, 2.4]]
const GX = -1.62, GW = 1.55, GF = 4.45 // the pointed gable: centre, half width, front edge of its thatch
const GABLE: DZ[] = [[0, 5.74], [0.28, 5.66], [0.62, 5.3], [1.0, 4.78], [1.45, 4.22], [1.9, 3.76], [2.32, 3.42]]

function build(detail: boolean): Layer[] {
  const reed = new Part(), brick = new Part(), white = new Part(), glass = new Part(), dark = new Part(), sod = new Part()
  const T = 0.36, k = detail ? 2 : 1, paint: Paint = { frame: dark, sash: white, glass }
  const M: Place = (a, d, z) => [a, d, z + LIFT], C: Place = (a, d, z) => [GX + d, a, z + LIFT]
  const roof: Hood = {
    a: -X - 0.42, b: X + 0.42, half: smooth(MAIN, k), t: T, cut: { a0: GX - GW + 0.02, a1: GX + GW - 0.02, side: 1, d: Y - 0.35 },
    hips: [{ run: 1.35, z: 3.54, brow: detail ? { d: 0.32, w: 0.5, h: 0.2 } : undefined }, { run: 1.35, z: 3.54, brow: detail ? { d: 0.35, w: 0.6, h: 0.22 } : undefined }],
  }
  hood(reed, M, roof, (a, d) => Math.abs(a) < X - 0.05 && Math.abs(d) < Y - 0.05, detail)
  const gable: Hood = { a: 0.1, b: GF, half: smooth(GABLE, k), t: 0.34, hips: [null, null] }
  hood(reed, C, gable, (a, d) => Math.abs(d) < GW - 0.05 && a < Y - 0.05, detail)
  sods(sod, M, roof, -X + 0.75, X - 0.75, 0.42, detail)

  const F = {
    N: footed(flat(0, Y, -1, 0), LIFT), // u = -x
    S: footed(flat(0, -Y, 1, 0), LIFT), // u = x
    W: footed(flat(-X, 0, 0, -1), LIFT), // u = -y
    E: footed(flat(X, 0, 0, 1), LIFT), // u = y
  }
  const eave = (a: number) => under(roof, a, Y)
  const op = { N: [] as Opening[], S: [] as Opening[], W: [] as Opening[], E: [] as Opening[] }
  const win = (s: keyof typeof op, u0: number, u1: number, z0: number, z1: number, n: number, bars = 2) => op[s].push(pane(F[s], paint, u0, u1, z0, z1, n, detail, bars))
  const door = (s: keyof typeof op, u: number, w: number, z0: number, z1: number, depth: number) => op[s].push({ u, w, z0, z1, head: 'round', n: detail ? 14 : 8, fill: dark, reveal: brick, depth })
  /** A ring of standing bricks round a small round light with a lozenge in it. */
  const light = (s: keyof typeof op, u: number, z: number, r = 0.17) => {
    const n = detail ? 14 : 8, f = F[s]
    voussoirs(brick, f, u, z, r + 0.03, r + 0.21, 0, 360, detail)
    relief(dark, f, Array.from({ length: n }, (_, i): UZ => [u + (r + 0.02) * Math.cos((2 * Math.PI * i) / n), z + (r + 0.02) * Math.sin((2 * Math.PI * i) / n)]), 0.075, 0.03)
    if (detail) for (let i = 0; i < 4; i++) { const p = (j: number): UZ => [u + (r - 0.02) * Math.cos((Math.PI * j) / 2), z + (r - 0.02) * Math.sin((Math.PI * j) / 2)]; stroke(white, f, p(i), p(i + 1), 0.03, 0.13, 0) }
  }

  // ---- the sea side: windows, a cellar light, and the gable over the door
  win('N', -9.45, -7.6, 0.93, 1.86, 3); win('N', -3.7, -3.02, 0.95, 1.86, 1); win('N', -1.82, -0.2, 0.95, 1.86, 3)
  win('N', 4.5, 5.6, 0.98, 1.88, 2); win('N', 6.5, 7.6, 0.98, 1.88, 2); win('N', -8.76, -7.74, 0.12, 0.6, 1, 0)
  iron(dark, F.N, 'I', -4.55, 1.32, 0.45, detail)
  if (detail) voussoirs(brick, F.N, -8.25, -0.35, 1.05, 1.2, 62, 118, detail)
  {
    const u = -GX, f = F.N, R = 0.45, n = detail ? 12 : 8
    // the door: a white fanlight over two leaves, a white carved post between them
    door('N', u, 2 * R, 0.08, 2.55, 0.18)
    const g: Face = (a, z, d = 0) => f(a, z, 0.18 + d), sp = 2.55 - R
    relief(white, g, rect(u - R, u + R, sp - 0.04, sp + 0.05), 0.07, 0)
    archBand(white, g, u, sp + 0.05, R - 0.1, R - 0.03, 0.06, n)
    archBand(white, g, u, sp + 0.05, 0.03, 0.12, 0.07, detail ? 6 : 4)
    for (const a of detail ? [30, 60, 90, 120, 150] : [45, 90, 135]) { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180); stroke(white, g, [u + 0.11 * c, sp + 0.05 + 0.11 * s], [u + (R - 0.09) * c, sp + 0.05 + (R - 0.09) * s], 0.04, 0.05, 0) }
    relief(white, g, [[u - 0.1, 0.12], [u + 0.1, 0.12], [u + 0.07, 0.42], [u - 0.07, 0.42]], 0.1, 0)
    relief(white, g, [[u - 0.06, 0.42], [u + 0.06, 0.42], [u + 0.045, 1.78], [u - 0.045, 1.78]], 0.08, 0)
    if (detail) {
      relief(white, g, rect(u - 0.1, u + 0.1, 0.42, 0.47), 0.11, 0); relief(white, g, rect(u - 0.09, u + 0.09, 1.78, 1.88), 0.11, 0)
      for (const q of [-1, 1]) relief(dark, g, rect(u + q * 0.25 - 0.13, u + q * 0.25 + 0.13, 0.25, 1.75), 0.045, 0)
    }
    voussoirs(brick, f, u, sp, R + 0.03, R + 0.3, 0, 180, detail)
    // loft hatch under its own arch
    op.N.push({ u, w: 0.84, z0: 2.85, z1: 4.05, head: 'round', n: detail ? 12 : 8, fill: dark, reveal: brick, depth: 0.08 })
    voussoirs(brick, f, u, 4.05 - 0.42, 0.45, 0.68, 0, 180, detail)
    if (detail) for (const z of [3.05, 3.55]) relief(dark, (a, h, d = 0) => f(a, h, 0.08 + d), rect(u - 0.38, u + 0.1, z - 0.025, z + 0.025), 0.05, 0)
    light('N', u, 4.72)
    for (const [c, x, z, h] of [['8', -0.68, 2.76, 0.36], ['4', 0.7, 2.76, 0.36], ['M', -0.84, 4.02, 0.3], ['K', 0.84, 4.02, 0.3], ['B', -0.5, 4.76, 0.27], ['P', 0.5, 4.76, 0.27]] as [string, number, number, number][]) iron(dark, f, c, u + x, z, h, detail)
    if (detail) { iron(dark, f, 'P', u - 0.09, 5.16, 0.17, detail); iron(dark, f, 'V', u + 0.09, 5.16, 0.17, detail) }
    for (const q of [-1, 1]) iron(dark, f, 'I', u + q * 0.7, 1.24, 0.5, detail)
    if (detail) { relief(white, f, rect(u + 0.86, u + 1.18, 1.47, 1.55), 0.04); box(brick, GX - 0.6, GX + 0.6, Y - 0.1, Y + 0.3, 0, LIFT + 0.07) }
    const inG = (q: number) => Math.abs(q - u) < GW - 1e-6, rim = gable.half.map((p) => p[0]).filter((d) => d > 0 && d < GW)
    // three stretches: the low wall, the gable, the low wall
    const part3 = (a: number, b: number, t: (q: number) => number, us: number[]) => wall(f, [a, ...us, b], t, [{ part: brick, to: () => 1e6 }], op.N.filter((o) => o.u > a && o.u < b))
    part3(-X, u - GW, (q) => eave(-q), [-X + 1]); part3(u + GW, X, (q) => eave(-q), [X - 1])
    part3(u - GW, u + GW, (q) => (inG(q) ? under(gable, 2, q - u) : under(gable, 2, GW)), [...rim.map((d) => u - d), u, ...rim.map((d) => u + d)].sort((p, q) => p - q))
    // the gable's cheeks, back into the main roof
    for (const q of [-1, 1]) {
      const x = GX + q * GW, z = under(gable, 2, GW), back = 1.6
      const pts: V3[] = [M(x, Y, 1.9), M(x, back, 4.4), M(x, back, z), M(x, Y, z)]
      const c = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])); brick.cap(c[0] * q < 0 ? [...pts].reverse() : pts, true)
    }
  }
  // ---- the garden side
  for (const [a, b, n] of [[-9.8, -8.62, 2], [-7.93, -6.22, 3], [-4.82, -3.63, 2], [-3.19, -2.09, 2], [0.45, 1.57, 2], [2.13, 3.26, 2], [6.22, 7.36, 2], [8.19, 9.32, 2]]) win('S', a, b, 0.92, 1.86, n)
  door('S', -1.1, 0.98, 0.06, 1.93, 0.06)
  if (detail) {
    const g: Face = (a, z, d = 0) => F.S(a, z, 0.06 + d)
    for (const x of [-0.3, 0, 0.3]) relief(dark, g, rect(-1.1 + x - 0.135, -1.1 + x + 0.135, 0.12, 1.45), 0.045, 0)
    archBand(dark, g, -1.1, 1.62, 0.1, 0.16, 0.05, 10, 0, 360)
  }
  wall(F.S, [-X, -X + 1, X - 1, X], eave, [{ part: brick, to: () => 1e6 }], op.S)

  // ---- the west gable: 1 7 3 9, the door under a tall arch, four round lights, the loft hatch
  {
    const f = F.W, u = -0.32
    door('W', u, 0.8, 0.12, 2.06, 0.2)
    const g: Face = (a, z, d = 0) => f(a, z, 0.2 + d)
    relief(dark, g, rect(u - 0.38, u + 0.38, 1.1, 1.17), 0.07, 0); if (detail) relief(dark, g, rect(u - 0.38, u + 0.38, 0.14, 0.24), 0.07, 0)
    voussoirs(brick, f, u, 1.66, 0.43, 0.74, 0, 180, detail)
    for (const x of [-1.5, 0.9]) { light('W', x, 1.98); light('W', x, 3.0) }
    relief(dark, f, rect(u - 0.36, u + 0.36, 2.62, 3.4), 0.07)
    if (detail) for (const x of [-0.17, 0.17]) relief(dark, f, rect(u + x - 0.15, u + x + 0.15, 2.68, 3.4), 0.12)
    iron(dark, f, '7', -1.98, 2.9, 0.5, detail); iron(dark, f, '3', 1.62, 2.9, 0.42, detail); iron(dark, f, '1', -2.9, 1.3, 0.48, detail); iron(dark, f, '9', 2.95, 1.28, 0.44, detail)
    for (const x of [-0.72, 0.72]) iron(dark, f, 'I', u + x, 1.25, 0.5, detail)
    relief(dark, f, rect(-3.3, -2.35, 2.2, 2.55), 0.05); relief(white, f, rect(-3.26, -2.39, 2.24, 2.51), 0.12)
    wall(f, bends(roof, -X, Y, detail).map((d) => d), (q) => under(roof, -X, -q), [{ part: brick, to: () => 1e6 }], op.W)
  }
  // ---- the east gable: two wide windows and the Lornsen tablet between them
  {
    const f = F.E, c = 0.33
    win('E', -2.4, -0.62, 0.93, 1.84, 3); win('E', 1.28, 3.06, 0.93, 1.84, 3); win('E', -0.13, 0.83, 2.98, 3.5, 2, 1)
    if (detail) for (const m of [-1.51, 2.17]) voussoirs(brick, f, m, 0.35, 1.68, 1.86, 57, 123, detail)
    relief(white, f, rect(c - 0.52, c - 0.27, 0.1, 1.98), 0.12); relief(white, f, rect(c + 0.27, c + 0.52, 0.1, 1.98), 0.12)
    relief(white, f, rect(c - 0.27, c + 0.27, 0.1, 1.98), 0.05); relief(white, f, rect(c - 0.75, c + 0.75, 1.98, 2.1), 0.18)
    if (detail) { relief(reed, f, Array.from({ length: 16 }, (_, i): UZ => [c + 0.19 * Math.cos((Math.PI * i) / 8), 0.95 + 0.42 * Math.sin((Math.PI * i) / 8)]), 0.11); box(brick, X - 0.1, X + 0.28, c - 0.62, c + 0.62, 0, LIFT + 0.13) }
    relief(dark, f, rect(1.95, 2.85, 2.42, 2.72), 0.05); relief(white, f, rect(1.99, 2.81, 2.46, 2.68), 0.12)
    wall(f, bends(roof, X, Y, detail), (q) => under(roof, X, q), [{ part: brick, to: () => 1e6 }], op.E)
  }
  chimney(brick, 2.4, 0.08, 0.68, 0.68, LIFT + 5.35, LIFT + 7.3); chimney(brick, -4.2, 0.08, 0.68, 0.68, LIFT + 5.35, LIFT + 7.12)
  return [
    { part: reed, material: REED }, { part: brick, material: finish('brick', 0xa7695a) }, { part: white, material: WHITE },
    { part: glass, material: PALETTE.window }, { part: dark, material: PAINT }, { part: sod, material: HEATHER },
  ]
}
if (import.meta.main) for (const detail of [false, true]) await write('sylt-altfriesisches-haus', 'Altfriesisches Haus, Keitum', detail, build(detail), { bearing: 346.2, elevation: 0, height: 7.6 })
