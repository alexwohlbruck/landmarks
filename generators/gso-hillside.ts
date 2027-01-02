/**
 * Hillside, the Julian Price House, 301 Fisher Park Circle, Greensboro, North Carolina:
 * a long Tudor Revival house of 1928-29 by Charles C. Hartmann. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/gso-hillside.ts
 *
 * Writes the low and the detail model. Exports the roof helpers that
 * gso-latham-baker-house.ts builds with too.
 * Frame: x east, y north (bearing 0), metres; z is read above 229.86 m and the model's
 * y = 0 is z = BASE, the lowest ground, at the north-east corner. The south wing is turned
 * 21 degrees west of north, the middle faces east, the north wall faces 8 degrees north of east.
 *
 * PLAN: OSM way/876636812 is a plain 10 x 32 m strip laid over the middle of the house, so
 *   the plan comes from NC OneMap orthophotos (2010, 2012-15, 2016-19, latest) and from the
 *   camera fit below. The orthophotos show the roofs leaning up to 4 m apart; the model
 *   stands between them, +/- 1 m.
 * HEIGHTS: no lidar covers the town and none are published. Five photos (H1 H3 H7 H8 H10)
 *   were solved together on 28 shared corners, most within 5 px; shapes between them are
 *   good to about 0.2 m, heights above the ground to about 0.5 m. Above the front lawn
 *   (z 4.9): eaves 5.1 to 5.5, ridges 9.3, north chimney 9.6, stair tower 9.
 *   Windows, timbers, the tower's roof vents and the porch are read off the same photos.
 * FACTS (National Register nomination, C. V. Brown and S. Cowart, 1979, GF0019.pdf):
 *   Hartmann's design of 1928, built 1929; red-brown rough brick with herringbone and
 *   basketweave panels; dark timbers with tan stucco; steel casements; polygonal stair
 *   tower of three storeys; two sculpted chimneys; porte cochere at the rear entrance.
 * MATERIALS: the roof is brown and purple clay shingle tile in every photo, not slate. The front shows no stone.
 * UNSEEN: the whole west side. Its two gabled wings and two dormers are in the orthophotos;
 *   their walls are plain brick, and heights there follow the front. The north slope is
 *   under trees in every year: its far edge is an estimate.
 * ESTIMATED: chimney depths, the porch's inside, the part of the front behind the big cedar
 *   (one lower window, repeated from its neighbours).
 * LEFT OUT: the brick patterns, bolts, hinges and most glazing bars, the pots' mouldings, the
 *   gas meter, planting, garden steps and the terrace.
 * NIGHT: only the windows glow; no photo shows the house after dark.
 * METAL: none. The gutters are copper gone green, which is matt.
 *
 * PHOTOS (evidence): Warren LeMay, CC0 (11 Oct 2019), commons.wikimedia.org/wiki/File:
 *   Hillside_Mansion,_Fisher_Park,_Greensboro,_NC_(...).jpg: 48987479803 (H1), 48987480838 (H3),
 *   48988039596 (H7), 48988234107 (H8), 48988235212 (H10); Rhpotter, CC BY-SA 3.0:
 *   Hillside_(Greensboro,_North_Carolina)_1.jpg. Aerials: NC OneMap, free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { plate } from './gso-woolworth'
import type { Pt } from './lettering'
import type { Part, V3 } from './mesh'
import { finish } from './palette'

/** A flat convex polygon turned to face `to`. */
export function poly(p: Part, q: V3[], to: V3) {
  const [a, b, c] = q, u = [0, 1, 2].map((i) => b[i] - a[i]), v = [0, 1, 2].map((i) => c[i] - a[i])
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const r = n[0] * to[0] + n[1] * to[1] + n[2] * to[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < r.length - 1; i++) p.tri(r[0], r[i], r[i + 1])
}
export type RoofSpec = { s: [number, number]; d: [number, number]; z: [number, number]; ridge: [number, number]; hip?: [number, number]; open?: [boolean, boolean]; t?: number }
/**
 * A pitched roof along a wall's line: eaves at depth d[0] (front) and d[1] (back) and
 * heights z, a ridge at [depth, height], and how far each end leans in (0 is a gable).
 * An `open` end meets another roof and has no edge. `edge` is the fascia, `under` the closed soffit.
 */
export function pitched(k: Kit, w: Wall, r: RoofSpec, tile: string, edge: string, under: string) {
  const P = k.parts, [a, b] = r.s, [f, g] = r.d, [zf, zg] = r.z, [rd, rz] = r.ridge, [h0, h1] = r.hip ?? [0, 0], t = r.t ?? 0.2, [x0, x1] = r.open ?? [false, false], up: V3 = [0, 0, 1]
  const F0 = w.p(a, zf, f), F1 = w.p(b, zf, f), G0 = w.p(a, zg, g), G1 = w.p(b, zg, g), R0 = w.p(a + h0, rz, rd), R1 = w.p(b - h1, rz, rd)
  const lo = (p: V3): V3 => [p[0], p[1], p[2] - t], dir = (s: number, d: number): V3 => { const o = w.p(0, 0), q = w.p(s, 0, d); return [q[0] - o[0], q[1] - o[1], 0] }
  poly(P[tile], [F0, F1, R1, R0], up); poly(P[tile], [G0, G1, R1, R0], up)
  if (h0) poly(P[tile], [F0, G0, R0], up); if (h1) poly(P[tile], [F1, G1, R1], up)
  for (const [p, q, n] of [[F0, F1, dir(0, 1)], [G0, G1, dir(0, -1)], ...(x0 ? [] : [[F0, h0 ? G0 : R0, dir(-1, 0)]]), ...(x1 ? [] : [[F1, h1 ? G1 : R1, dir(1, 0)]]), ...(h0 || x0 ? [] : [[R0, G0, dir(-1, 0)]]), ...(h1 || x1 ? [] : [[R1, G1, dir(1, 0)]])] as [V3, V3, V3][]) poly(P[edge], [lo(p), lo(q), q, p], n)
  if (h0 || h1) poly(P[under], [F0, F1, G1, G0].map(lo), [0, 0, -1])
  else { poly(P[under], [F0, F1, R1, R0].map(lo), [0, 0, -1]); poly(P[under], [G0, G1, R1, R0].map(lo), [0, 0, -1]) }
}

const BASE = 3.2
/** The fitted frame stands 0.4 m west and 0.5 m north of the mean of the four orthophotos. */
const SHIFT: XY = [0.4, -0.5]
/** The south wing's axes: s runs north along it, d out to the front. */
const A: XY = [-0.358, 0.934], N: XY = [0.934, 0.358]
const S = (s: number, d: number): XY => [s * A[0] + d * N[0], s * A[1] + d * N[1]]

function build(D: boolean) {
  const base = {
    brick: finish('rough-brick', 0x9f8378), tile: finish('brown-shingle-tile', 0x84706f), timber: finish('dark-timber', 0x565f69),
    stucco: finish('stucco', 0xe9e6dc), window: { name: 'window', color: 0x57646c, roughness: 0.35 }, copper: finish('green-gutter', 0x7fa396),
  }
  const k = new Kit(D ? { ...base, pattern: finish('patterned-brick', 0xad8f80), pot: finish('chimney-pot', 0xb5705a), door: finish('door', 0x4a4f57), screen: finish('porch-screen', 0x6a6864), chimney: finish('weathered-brick', 0x8d7c74) } : base, 'brick', D)
  if (!D) Object.assign(k.parts, { pattern: k.parts.brick, pot: k.parts.brick, door: k.parts.timber, screen: k.parts.timber, chimney: k.parts.brick })
  const P = k.parts
  const W = (a: XY, b: XY) => k.wall(a, b)
  const roof = (w: Wall, r: RoofSpec) => pitched(k, w, r, 'tile', 'timber', 'timber')
  const gutter = (w: Wall, a: number, b: number, z: number, d: number) => { if (D) w.block('copper', a, b, z - 0.12, z + 0.02, d - 0.02, d + 0.1, true); else w.rect('copper', a, b, z - 0.16, z + 0.02, d + 0.03) }
  /** A timber drawn on a wall from one point to another. */
  const beam = (w: Wall, a: Pt, b: Pt, t = 0.17, d = 0.04) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * t / 2, z = ((b[0] - a[0]) / l) * t / 2
    plate(P.timber, w, [[a[0] - x, a[1] - z], [b[0] - x, b[1] - z], [b[0] + x, b[1] + z], [a[0] + x, a[1] + z]], d)
  }
  const bar = (w: Wall, a: number, b: number, z0: number, z1: number, d = 0.045) => w.rect('timber', a, b, z0, z1, d)
  /** A casement: dark frame, glass, and in the detail model its bars. */
  const sash = (w: Wall, a: number, b: number, z0: number, z1: number, cols = 2, rows = 3, d = 0, m = 'timber') => {
    const f = D ? 0.09 : 0
    if (D) w.block(m, a - f, b + f, z0 - f, z1 + f, d, d + 0.06, true)
    w.rect('window', a, b, z0, z1, d + 0.075)
    if (!D) return
    for (let i = 1; i < cols; i++) { const s = a + ((b - a) * i) / cols; w.rect(m, s - 0.025, s + 0.025, z0, z1, d + 0.09) }
    for (let i = 1; i < rows; i++) { const z = z0 + ((z1 - z0) * i) / rows; w.rect(m, a, b, z - 0.02, z + 0.02, d + 0.088) }
  }
  /** Sloping boards along a gable's edges, `out` in front of its wall. */
  const barge = (w: Wall, pts: Pt[], out: number, t = 0.3) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; plate(P.timber, w, [a, b, [b[0], b[1] - t], [a[0], a[1] - t]], out) } }
  const body = (r: XY[], z1: number, m = 'brick') => k.ring(r).forEach((w) => w.rect(m, 0, w.L, BASE, z1))

  // ---- South wing: hipped main part with three dormers, and a lower gabled end.
  const RD = -2.3, sf = W(S(0, 0.7), S(1, 0.7)), axis = W(S(0, 0), S(1, 0)), off = 20
  const at = (t: number) => t - off // positions along the front as measured from s = -20
  body([S(-14.9, -5.3), S(-14.9, 0.7), S(-3, 0.7), S(-3, -5.3)], 10.3)
  // Its ridge runs on into the middle's; the wedge between them closes the bend at the back.
  roof(axis, { s: [-15.3, -0.97], d: [1.1, -5.7], z: [9.94, 9.94], ridge: [RD, 14.3], hip: [2.4, 0], open: [false, true] })
  { const [a, b] = [S(-0.97, -5.7), S(-0.97, RD)]; poly(P.tile, [[...a, 9.94], [...b, 14.3], [-5.05, -1.73, 10.3]], [0, 0, 1]); poly(P.timber, [[...a, 9.74], [...a, 9.94], [-5.05, -1.73, 10.3], [-5.05, -1.73, 10.1]], [-1, 0, 0]) }
  const dormers = [5.92, 9.57, 13.3].map(at)
  // Timber storey: a sill beam, posts and braces, brick panels between.
  sf.rect('pattern', at(5.05), at(14.1), 8.7, 9.8, 0.02)
  bar(sf, at(5.05), at(14.1), 8.42, 8.75)
  for (const [i, c] of dormers.entries()) {
    if (i < 2) {
      const m = c + 1.83
      for (const e of [-1, 1]) { beam(sf, [m + e * 0.32, 8.7], [m + e * 0.32, 9.8], 0.18); beam(sf, [m + e * 0.4, 8.75], [m + e * 0.95, 9.8], 0.17) }
      if (D) { sf.block('copper', m - 0.05, m + 0.05, 8.35, 9.9, 0, 0.12); gutter(axis, c + 0.95, c + 2.72, 9.96, 1.1) }
    }
    // The dormer: its face runs up from the wall into a small gable.
    const h = 0.72, z = 10.55, pk = 11.55
    sf.rect('timber', c - h, c + h, 8.7, z, 0.06); plate(P.stucco, sf, [[c - h, z], [c + h, z], [c, pk - 0.1]], 0.05)
    for (const e of [-1, 0, 1]) beam(sf, [c, z], [c + e * 0.42, z + (e ? 0.5 : 0.85)], 0.13, 0.07)
    bar(sf, c - h, c + h, z - 0.18, z + 0.06, 0.07)
    sash(sf, c - 0.45, c + 0.45, 8.86, 10.27, 3, 4, 0.06)
    for (const e of [-1, 1]) {
      sf.cross('timber', c + e * h, 9.9, z, -1, 0.06, e > 0)
      const f = 0.3, b = (q: number) => 0.4 - (q - 9.94) / 1.25, foot = z - 0.2
      const q: V3[] = [sf.p(c + e * 0.97, foot, f), sf.p(c, pk + 0.15, f), sf.p(c, pk + 0.15, b(pk + 0.15)), sf.p(c + e * 0.97, foot, b(foot))]
      poly(P.tile, q, [0, 0, 1]); if (D) poly(P.timber, q.map(([x, y, u]): V3 => [x, y, u - 0.1]), [0, 0, -1])
    }
    barge(sf, [[c - 0.97, 10.35], [c, pk + 0.15], [c + 0.97, 10.35]], 0.31, 0.24)
  }
  if (!D) gutter(axis, -14.9, -6, 9.96, 1.1)
  // Bay window under its own strip of roof.
  {
    const w = W(S(0, 1.4), S(1, 1.4)), a = at(7.1), b = at(12.15)
    body([S(a, 0.7), S(a, 1.4), S(b, 1.4), S(b, 0.7)], 7.3)
    w.rect('timber', a, b, 5, 7.3, 0.02)
    for (const [p, q, e] of [[a + 0.12, a + 0.62, 1], [b - 0.62, b - 0.12, -1]] as number[][]) { w.rect('stucco', p, q, 5.45, 7.12, 0.05); beam(w, e > 0 ? [p + 0.08, 7.05] : [q - 0.08, 7.05], e > 0 ? [q - 0.06, 5.5] : [p + 0.06, 5.5], 0.17, 0.07) }
    sash(w, a + 0.85, b - 0.85, 5.2, 7.05, 8, 3, 0.02)
    const o = 0.2, q = [w.p(a - o, 7.35, 0.3), w.p(b + o, 7.35, 0.3), w.p(b + o, 8.38, -0.7), w.p(a - o, 8.38, -0.7)]
    poly(P.tile, q, [0, 0, 1]); poly(P.timber, q.map(([x, y, z]): V3 => [x, y, z - 0.16]), [0, 0, -1]); w.rect('timber', a - o, b + o, 7.19, 7.35, 0.3)
    for (const [s, f] of [[a - o, false], [b + o, true]] as [number, boolean][]) { const t: V3[] = [w.p(s, 7.2, 0.3), w.p(s, 7.35, 0.3), w.p(s, 8.38, -0.7), w.p(s, 7.2, -0.7)]; poly(P.tile, t, [A[0] * (f ? 1 : -1), A[1] * (f ? 1 : -1), 0]) }
    gutter(w, a - o, b + o, 7.36, 0.3)
  }
  // The lower end, its gable to the south and its back slope long.
  {
    const LR = -0.9, z = 8.44, top = 11.7
    body([S(-18.6, -5.1), S(-18.6, 1.9), S(-14.5, 1.9), S(-14.5, -5.1)], 8.5)
    const g = W(S(-18.6, -5.3), S(-18.6, 1.9)), p = (d: number) => d + 5.3
    plate(P.pattern, g, [[p(-5.1), 8.4], [p(1.9), 8.4], [p(1.9), 8.75], [p(LR), top - 0.15], [p(-5.1), 8.65]], 0)
    plate(P.stucco, g, [[p(-2.6), 10], [p(0.55), 10], [p(LR), 11.4]], 0.03)
    bar(g, 0.3, g.L, 8.28, 8.55); beam(g, [p(-2.7), 9.98], [p(0.65), 9.98], 0.22, 0.05)
    for (const d of [-4.1, -2.6, -0.55, 0.95]) beam(g, [p(d), 8.5], [p(d), d < -3 ? 9.2 : d > 0.4 ? 9.55 : 9.9], 0.18)
    for (const e of [-0.5, 0, 0.5]) beam(g, [p(LR + e), 10], [p(LR + e), e ? 10.9 : 11.3], 0.16, 0.05)
    sash(g, p(-0.35), p(0.7), 8.75, 9.8, 3, 3); sash(g, p(0.05), p(0.85), 5.9, 6.95, 3, 2)
    roof(axis, { s: [-19, -13.2], d: [2.3, -5.6], z: [z, z], ridge: [LR, top] })
    barge(g, [[p(-5.6), z - 0.02], [p(LR), top], [p(2.3), z - 0.02]], 0.42, 0.34); gutter(axis, -19, -14.9, z + 0.02, 2.3)
    // Its long flat-topped dormer.
    const f = W(S(0, 1.4), S(1, 1.4)), a = at(2.4), b = at(4.45)
    f.rect('timber', a, b, 8.75, 9.95); sash(f, a + 0.6, b - 0.1, 8.95, 9.8, 4, 2, 0.01); f.rect('stucco', a + 0.1, a + 0.4, 9, 9.75, 0.02)
    for (const [s, e] of [[a, false], [b, true]] as [number, boolean][]) poly(P.stucco, [f.p(s, 8.9, 0), f.p(s, 9.95, 0), f.p(s, 9.95, -0.9)], [A[0] * (e ? 1 : -1), A[1] * (e ? 1 : -1), 0])
    const q = [f.p(a - 0.15, 9.9, 0.25), f.p(b + 0.15, 9.9, 0.25), f.p(b + 0.15, 10.9, -1.67), f.p(a - 0.15, 10.9, -1.67)]
    poly(P.tile, q, [0, 0, 1]); f.rect('timber', a - 0.15, b + 0.15, 9.74, 9.9, 0.25)
    for (const [s, e] of [[a - 0.15, false], [b + 0.15, true]] as [number, boolean][]) poly(P.tile, [f.p(s, 9.74, 0.25), f.p(s, 9.9, 0.25), f.p(s, 10.9, -1.67), f.p(s, 10.6, -1.67)], [A[0] * (e ? 1 : -1), A[1] * (e ? 1 : -1), 0])
    gutter(f, a - 0.15, b + 0.15, 9.92, 0.25)
  }
  // Screened porch with a flat roof on dark posts.
  {
    const r = [S(-18.5, 1.8), S(-18.5, 5.1), S(-12.5, 5.1), S(-12.5, 0.7)], o = [S(-18.8, 1.8), S(-18.8, 5.4), S(-12.2, 5.4), S(-12.2, 0.7)]
    k.ring(r).slice(0, 3).forEach((w, i) => {
      w.rect('brick', 0, w.L, BASE, 4.95); w.rect('screen', 0, w.L, 4.95, 6.6)
      for (const s of i === 1 ? [0, 0.5, 3.25, 3.75, w.L - 0.3] : [w.L * (i ? 0 : 1) - (i ? 0 : 0.3), w.L / 2]) w.block('timber', s, s + 0.3, 4.6, 6.6, 0, 0.1)
      if (D) { w.rect('timber', 0, w.L, 4.95, 5.07, 0.03); w.rect('timber', 0, w.L, 5.65, 5.7, 0.03) }
    })
    k.box(o, 6.55, 7.15, 'timber', 'stucco', true)
    if (D) { const w = W(S(0, 5.4), S(1, 5.4)); for (const s of [-18.6, -18.1, -15.3, -14.8, -12.6]) w.block('timber', s, s + 0.25, 6.9, 7.12, 0, 0.5, true) }
  }
  // South chimney outside the back wall, with three pots.
  const stack = (r: XY[], z0: number, z1: number, pots: [XY, number][]) => {
    const v = (q: XY[], z: number) => q.map(([x, y]) => [x, y, z] as V3)
    P.chimney.loft([v(r, z0), v(r, z1 - 0.3), v(k.inset(r, -0.07), z1 - 0.22), v(k.inset(r, -0.02), z1)]); P.chimney.cap(v(k.inset(r, -0.02), z1), true)
    for (const [[x, y], h] of pots) { const n = D ? 8 : 4, ring = (u: number, z: number) => Array.from({ length: n }, (_, i): V3 => { const a = ((i + 0.5) / n) * 2 * Math.PI; return [x + u * Math.cos(a), y + u * Math.sin(a), z] }); P.pot.loft(D ? [ring(0.17, z1), ring(0.14, z1 + h * 0.75), ring(0.18, z1 + h * 0.8), ring(0.17, z1 + h)] : [ring(0.2, z1), ring(0.18, z1 + h)]); P.pot.cap(ring(0.17, z1 + h), true) }
  }
  stack([S(-12.1, -6.5), S(-12.1, -5.2), S(-10.3, -5.2), S(-10.3, -6.5)], BASE, 15.4, [-11.75, -11.2, -10.65].map((s) => [S(s, -5.85), 0.85]))

  // ---- Stair tower: half of an octagon under a steep roof.
  {
    const C: XY = [0.87, -3.55], pt = (r: number, a: number): XY => [C[0] + r * Math.cos((a * Math.PI) / 180), C[1] + r * Math.sin((a * Math.PI) / 180)]
    const ang = [-88, -42, 5, 42, 87, 135, 200], R = 2.3, ring = ang.map((a) => pt(R, a)), eave = ang.map((a) => pt(R + 0.36, a)), walls = k.ring(ring)
    walls.slice(0, 5).forEach((w) => w.rect('brick', 0, w.L, BASE, 10.2))
    const wins = [[8.2, 9.9, 0.42], [7.55, 9.9, 0.55], [6.9, 9.9, 0.45]]
    wins.forEach(([z0, z1, b], i) => { const w = walls[i + 1], m = w.L / 2; sash(w, m - b / 2, m + b / 2, z0, z1, 2, 5); if (D && i === 1) sash(w, m - 0.14, m + 0.14, 5.65, 6.15, 1, 1) })
    eave.forEach((a, i) => {
      const b = eave[(i + 1) % eave.length], w = W(a, b); poly(P.tile, [[...a, 10.15], [...b, 10.15], [...C, 13.9]], [0, 0, 1]); if (i > 4) return
      w.rect('timber', 0, w.L, 9.95, 10.15); gutter(w, 0, w.L, 10.17, 0)
      if (i > 0 && i < 4) {
        // Louvred roof vents, one to a face.
        const m = w.L / 2, z0 = 11, d = -0.62; w.rect('timber', m - 0.17, m + 0.17, z0, z0 + 0.5, d); plate(P.timber, w, [[m - 0.17, z0 + 0.5], [m + 0.17, z0 + 0.5], [m, z0 + 0.78]], d)
        if (D) for (const z of [0.12, 0.26, 0.4]) w.rect('door', m - 0.1, m + 0.1, z0 + z - 0.04, z0 + z + 0.04, d + 0.02)
        for (const e of [-1, 1]) { poly(P.tile, [w.p(m + e * 0.27, z0 + 0.42, d + 0.08), w.p(m, z0 + 0.88, d + 0.08), w.p(m, z0 + 0.88, -1.2), w.p(m + e * 0.27, z0 + 0.42, -1)], [0, 0, 1]); w.cross('timber', m + e * 0.17, z0, z0 + 0.5, -1, d, e > 0) }
      }
    })
    poly(P.timber, eave.map(([x, y]): V3 => [x, y, 9.95]), [0, 0, -1])
    if (D) for (const a of ang.slice(1, 5)) { const [x, y] = pt(R + 0.02, a); k.box([[x - 0.05, y - 0.05], [x + 0.05, y - 0.05], [x + 0.05, y + 0.05], [x - 0.05, y + 0.05]], 4.9, 9.95, 'copper') }
  }

  // ---- The middle, facing east. y on its front is t - 1.
  const X = 1.1, cf = W([X, -1], [X, 11]), long = W([0, 0], [0, 1])
  const RX = -1.8, RZ = 14.3
  {
    const w = W([X, -4], [X, 10.3]); w.rect('brick', 3, 4.75, 7.6, 10.4); w.rect('brick', 4.75, w.L, BASE, 10.4)
    k.ring([[-4.7, 10.9], [-4.7, -4], [X, -4], [X, 10.9]]).slice(0, 2).forEach((v) => v.rect('brick', 0, v.L, BASE, 10.15))
    // The front slope stops at the wall behind the gables; the back one runs through.
    poly(P.tile, [[1.45, -1.73, 10.45], [1.45, 0.6, 10.45], [X, 1.15, 10.86], [RX, 1.15, RZ], [RX, -1.73, RZ]], [0, 0, 1]); poly(P.tile, [[X, 1.15, 10.86], [X, 10.9, 10.86], [RX, 10.9, RZ], [RX, 1.15, RZ]], [0, 0, 1])
    long.rect('timber', -1.73, 0.6, 10.25, 10.45, 1.45); long.level('timber', -1.73, 0.6, 10.25, X, 1.45, false)
    poly(P.tile, [[-5.05, -1.73, 10.3], [-5.05, 10.9, 10.3], [RX, 10.9, RZ], [RX, -1.73, RZ]], [0, 0, 1])
    const back = W([-5.05, 10.9], [-5.05, -1.73]); back.rect('timber', 0, back.L, 10.1, 10.3); back.level('timber', 0, back.L, 10.1, -0.35, 0, false)
    // Entrance in a shallow arched recess, a timbered window over it.
    const b = cf.out(-0.6); b.rect('brick', -0.8, 1.75, BASE, 7.6); cf.cross('brick', 1.75, BASE, 7.6, -0.6, 0, false); cf.level('brick', -0.8, 1.75, 7.1, -0.6, 0, false); cf.rect('brick', -0.8, 0, 7.1, 7.6)
    cf.rect('timber', 10.9, 11.95, 10, 10.87, -0.01)
    const arch: Pt[] = [[0, 7.1], ...(D ? [[0.3, 7.22], [0.87, 7.32], [1.45, 7.22]] as Pt[] : [[0.87, 7.32] as Pt]), [1.75, 7.1], [1.75, 7.65], [0, 7.65]]; plate(P.pattern, cf, arch, 0)
    b.rect('door', 0.15, 1.2, 4.9, 6.6, 0.05); if (D) { sash(b, 0.4, 0.95, 5.85, 6.1, 4, 1, 0.03, 'door'); for (const z of [5.5, 6.3]) b.rect('stucco', 0.22, 0.8, z, z + 0.06, 0.07) }
    cf.rect('brick', -0.8, 0, 7.6, 10.4); cf.rect('pattern', 0, 1.75, 8.45, 10.3, 0.02); bar(cf, 0, 1.75, 8.28, 8.5); bar(cf, 1.55, 1.75, 8.3, 10.35); beam(cf, [1.2, 8.5], [1.45, 10], 0.16)
    sash(cf, 0.12, 1.02, 8.65, 10.02, 3, 4, 0.02); if (D) cf.block('timber', -0.05, 1.2, 8.2, 8.5, 0, 0.35, true)
    gutter(long, -1, 0.7, 10.47, 1.45)
  }
  // First gable: three windows over three, patterned brick and timbers above.
  const G1 = 4.85
  {
    plate(P.pattern, cf, [[1.75, 10.1], [7.95, 10.1], [7.95, 10.35], [G1, 13.8], [1.75, 10.35]], 0.02)
    bar(cf, 1.75, 7.95, 10.08, 10.4); bar(cf, 2.65, 7.05, 11.35, 11.58)
    for (const e of [-1, 1]) { beam(cf, [G1 + e * 0.38, 10.4], [G1 + e * 0.38, 13.3]); beam(cf, [G1 + e * 1.25, 10.4], [G1 + e * 1.25, 12.35], 0.2); beam(cf, [G1 + e * 2.12, 10.4], [G1 + e * 2.12, 11.4], 0.2) }
    sash(cf, G1 - 0.24, G1 + 0.24, 11.75, 12.8, 2, 4, 0.03)
    for (const c of [3.0, 4.68, 6.4]) { sash(cf, c - 0.45, c + 0.45, 8.62, 10.02, 3, 4); sash(cf, c - 0.47, c + 0.47, 5.25, 6.92, 3, 5); if (D) for (const [z, t] of [[8.36, 0.14], [6.99, 0.2]]) cf.rect('pattern', c - 0.6, c + 0.6, z, z + t, 0.02) }
    const g = W([0, G1 - 1], [1, G1 - 1]) // its ridge runs back to the west
    roof(g, { s: [-2.2, X + 0.4], d: [3.25, -3.25], z: [10.35, 10.35], ridge: [0, 14.05] })
    barge(cf, [[G1 - 3.25, 10.35], [G1, 14.05], [G1 + 3.25, 10.35]], 0.42, 0.34)
  }
  // Second gable, half hidden behind the first, its top hipped back.
  {
    const c = 7.55, h = 4.0, foot = 9.4, m = (13 - foot) / 3, HZ = 12.95
    const edge = (z: number) => c + h - (z - foot) / m
    cf.rect('pattern', 7.95, 11.15, 7.05, 10.1, 0.02)
    plate(P.stucco, cf, [[7, 10.3], [edge(10.3) - 0.2, 10.3], [edge(HZ) - 0.1, HZ - 0.1], [6.5, HZ - 0.1], [6.5, 12]], 0.01)
    bar(cf, 7.95, 11.0, 10.05, 10.32); bar(cf, 7.95, 11.15, 8.2, 8.48); bar(cf, 7.95, 11.15, 6.8, 7.05)
    for (const [s, a, b] of [[8.03, 4.7, 10.1], [11.05, 4.7, 9.7], [8.65, 8.4, 10.1], [9.95, 4.7, 11.1], [8.55, 10.3, 12.8], [7.9, 11, 12.8]]) beam(cf, [s, a], [s, b], 0.2)
    beam(cf, [10.05, 8.5], [10.85, 9.9]); beam(cf, [8.7, 10.35], [9.35, 11.8]); beam(cf, [10.1, 5], [10.85, 6.8])
    sash(cf, 8.82, 9.78, 8.65, 9.98, 3, 4, 0.02); sash(cf, 7.12, 7.6, 11.7, 12.5, 2, 3, 0.02)
    cf.rect('timber', 8.1, 9.95, 4.7, 6.8, 0.03)
    sash(cf, 8.2, 9.85, 6.45, 6.72, 4, 1, 0.03); for (const [a, b] of [[8.2, 8.48], [8.65, 9.4], [9.57, 9.85]]) sash(cf, a, b, 5.05, 6.32, a === 8.65 ? 3 : 1, 4, 0.03)
    // Roof: two slopes and the small hip over the gable.
    const e = X + 0.4, r = 14.3, half = (13 - foot) / m, q = c - 1, top = HZ + 0.1, w = h - half
    const y0 = q - h, y1 = q + h
    poly(P.tile, [[e, y1, foot], [e, q + w, top], [RX + 1.2, q, r], [RX, q, r], [-4.4, y1, foot]], [0, 0, 1])
    poly(P.tile, [[e, q - w, top], [RX + 1.2, q, r], [RX, q, r], [RX, 5.17, 12.55], [e, 5.17, 12.55]], [0, 0, 1])
    poly(P.tile, [[e, q - w, top], [e, q + w, top], [RX + 1.2, q, r]], [0, 0, 1]); cf.rect('timber', q + 1 - w, q + 1 + w, top - 0.2, top, 0.4)
    barge(cf, [[q + 1 + w, top], [q + 1 + h, foot]], 0.41, 0.34); poly(P.timber, [[X, q + w, top - 0.2], [e, q + w, top - 0.2], [e, y1, foot - 0.2], [X, y1, foot - 0.2]], [0, 0, -1]); poly(P.timber, [[X, q - w, top - 0.2], [e, q - w, top - 0.2], [e, q + w, top - 0.2], [X, q + w, top - 0.2]], [0, 0, -1])
    gutter(cf, q + 1 - w, q + 1 + w, top + 0.02, 0.4)
  }
  // Rounded corner between the middle and the north wall.
  {
    const r: XY[] = [[X, 10.1], [1.5, 10.75], [1.62, 11.45], [1.45, 12.1], [0.8, 12.75]], o: XY[] = [[X + 0.3, 9.9], [1.85, 10.6], [2.0, 11.45], [1.8, 12.25], [1.1, 13.05]], q: XY = [-0.4, 11.4]
    for (let i = 0; i < 4; i++) {
      const w = W(r[i], r[i + 1]), v = W(o[i], o[i + 1]), m = w.L / 2
      w.rect('brick', 0, w.L, BASE, 9.6); w.rect('stucco', 0, w.L, 9.6, 10.75); bar(w, 0, w.L, 9.4, 9.65); bar(w, m - 0.08, m + 0.08, 9.6, 10.75); beam(w, [0.06, 10.7], [m - 0.1, 9.7], 0.13); beam(w, [w.L - 0.06, 10.7], [m + 0.1, 9.7], 0.13)
      if (i === 0 || i === 3) sash(w, m - 0.11, m + 0.11, 7.15, 8.65, 1, 4)
      if (i === 1) w.rect('door', 0.05, w.L - 0.02, BASE, 5, 0.03)
      poly(P.tile, [[...o[i], 10.9], [...o[i + 1], 10.9], [...q, 12.35]], [0, 0, 1]); v.rect('timber', 0, v.L, 10.7, 10.9); gutter(v, 0, v.L, 10.92, 0)
      poly(P.timber, [[...o[i], 10.7], [...o[i + 1], 10.7], [...r[i + 1], 10.7], [...r[i], 10.7]], [0, 0, -1])
    }
  }

  // ---- North end: a tall wall with the great chimney under a long sloping roof.
  {
    const w = W([1.2, 10], [-0.384, 20.886]), at2 = (s: number, z: number, d: number) => w.p(s, z, d)
    const rake: Pt[] = [[2.6, BASE], [10.75, BASE], [10.75, 7], [9.75, 9.35], [2.6, 10]]
    plate(P.brick, w, rake, 0); plate(P.stucco, w, [[2.6, 7.75], [10.4, 7.75], [9.75, 9.35], [7, 9.6], [2.6, 10]], 0.02)
    bar(w, 2.6, 10.45, 7.55, 7.82); bar(w, 7, 9.7, 9.25, 9.62)
    for (const s of [2.75, 3.95, 6.12, 6.98, 7.85, 8.7, 9.45]) beam(w, [s, 7.8], [s, s < 7 ? 9.85 : 9.4], 0.18)
    for (const [a, b] of [[7.1, 7.75], [9.35, 8.85]]) beam(w, [a, 7.85], [b, 9.3], 0.17)
    for (const [a, b] of [[3.1, 3.8], [6.22, 6.88]]) { sash(w, a, b, 8.55, 9.75, 2, 2, 0.03); bar(w, a - 0.1, b + 0.1, 8.28, 8.5, 0.05) }
    sash(w, 3.2, 3.9, 5.9, 7.3, 3, 4); sash(w, 6.3, 6.95, 6.2, 7.25, 3, 3); sash(w, 7.15, 7.8, 6.2, 7.25, 3, 3)
    if (D) for (const a of [1.6, 3.2]) w.rect('screen', a, a + 0.85, 4.2, 4.6, a > 2 ? 0.03 : 0.5)
    beam(w, [9.72, 9.45], [10.85, 6.85], 0.32, 0.12)
    // Low lean-to along the foot, and the chimney rising out of it.
    const l = w.out(1); l.rect('brick', 4.3, 10.75, BASE, 5.1); w.cross('brick', 4.3, BASE, 5.3, 0, 1, false); w.cross('brick', 10.75, BASE, 5.9, 0, 1, true)
    const q = [at2(4.15, 5.15, 1.25), at2(11, 5.15, 1.25), at2(11, 5.95, 0), at2(4.15, 5.95, 0)]; poly(P.tile, q, [0, 0, 1]); l.rect('timber', 4.15, 11, 4.95, 5.15, 0.25); w.level('timber', 4.15, 11, 4.95, 1, 1.25, false); gutter(l, 6.6, 11, 5.17, 0.25)
    w.cross('timber', 4.15, 4.95, 5.95, 0, 1.25, false)
    for (const s of [9.45, 9.95, 10.45]) sash(l, s - 0.1, s + 0.1, 4.0, 4.65, 1, 1)
    const c = (s: number, d: number): XY => { const p = w.p(s, 0, d); return [p[0], p[1]] }
    stack([c(4.2, 0.75), c(6.0, 0.75), c(6.0, -0.55), c(4.2, -0.55)], 5.0, 14.5, [[c(4.5, 0.3), 0.65], [c(4.95, 0.3), 0.65], [c(5.35, 0.3), 0.35], [c(5.75, 0.3), 0.35]])
    // Roof: a hip over the wall, the long north slope and the back slope.
    const ap: V3 = [RX, 10.9, RZ], R2: V3 = [-2, 15.1, 13.4], F0 = at2(2.3, 10.1, 0.35), F1 = at2(9.75, 9.6, 0.35), F2 = at2(11, 6.7, 0.35), M: V3 = [-4.5, 19, 7.3], Q: V3 = [-7.4, 19.6, 6.9], T: V3 = [-5.05, 10.9, 10.3]
    for (const t of [[[X, 10.9, 10.86] as V3, F0, ap], [F0, R2, ap], [F0, F1, R2], [F1, F2, M], [F1, M, R2], [M, Q, R2], [Q, ap, R2], [Q, T, ap]]) poly(P.tile, t, [0, 0, 1])
    for (const [a, b, n] of [[F0, F1, [1, 0, 0]], [F1, F2, [1, 0, 0]], [F2, M, [0, 1, 0]], [M, Q, [0, 1, 0]], [Q, T, [-1, -0.4, 0]]] as [V3, V3, V3][]) poly(P.timber, [a, b, [b[0], b[1], b[2] - 0.2], [a[0], a[1], a[2] - 0.2]], n)
    const low = (p: V3): V3 => [p[0], p[1], p[2] - 0.2]; for (const t of [[F0, F1, R2], [F1, F2, M], [F1, M, R2], [M, Q, R2], [Q, T, ap]]) poly(P.timber, t.map(low), [0, 0, -1])
    gutter(w, 2.3, 4.2, 10.12, 0.35); gutter(w, 6.0, 7.1, 9.88, 0.35)
    const E = w.p(10.75, 0, 0), b: XY[] = [[E[0], E[1]], [-4.4, 18.7], [-7, 19.2], [-3.9, 11.6]], h = [6.7, 7.2, 6.9, 10]
    for (let i = 0; i < 3; i++) { const v = W(b[i], b[i + 1]); P.brick.quad(v.p(0, BASE), v.p(v.L, BASE), v.p(v.L, h[i + 1]), v.p(0, h[i])) }
  }

  // ---- The back, from the orthophotos only: two plain gabled wings and two dormers.
  const wing = (w: Wall, s0: number, s1: number, half: number, eave: number, ridge: number) => {
    // s runs outwards from the house along the wing's own axis.
    const p = (s: number, d: number): XY => { const q = w.p(s, 0, d); return [q[0], q[1]] }, r = [p(s1, half), p(s1, -half), p(s0, -half), p(s0, half)], b = k.ring(r)
    b[0].rect('brick', 0, b[0].L, BASE, eave); b[1].rect('brick', 0, b[1].L, BASE, eave); b[3].rect('brick', 0, b[3].L, BASE, eave)
    const g = b[0]; plate(P.pattern, g, [[0, eave], [g.L, eave], [g.L / 2, ridge - 0.25]], 0); bar(g, 0, g.L, eave - 0.1, eave + 0.16)
    if (Math.abs(g.n[0] * w.u[0] + g.n[1] * w.u[1] - 1) > 0.01) throw new Error('wing end faces the wrong way')
    roof(w, { s: [s0, s1 + 0.3], d: [half + 0.35, -half - 0.35], z: [eave, eave], ridge: [0, ridge] })
  }
  wing(W(S(-3.7, 0), S(-3.7, -1)), 4.5, 9.2, 1.8, 9.3, 12); wing(W([0, 10.3], [-1, 10.3]), 3.5, 7.2, 2.1, 9.4, 12.4)
  for (const y of [0.1, 4.4]) {
    const w = W([-4.2, y + 0.65], [-4.2, y - 0.65]), sl = (z: number) => -(z - 10.3) / 1.262 + 0.85; w.rect('timber', 0, 1.3, 10.9, 12); plate(P.timber, w, [[0, 12], [1.3, 12], [0.65, 12.65]], 0); if (D) sash(w, 0.3, 1, 11.35, 12, 2, 2)
    for (const e of [-1, 1]) { w.cross('timber', 0.65 + e * 0.65, 10.9, 12, sl(12), 0, e > 0); poly(P.tile, [w.p(0.65 + e * 0.85, 11.85, 0.2), w.p(0.65, 12.72, 0.2), w.p(0.65, 12.72, sl(12.72)), w.p(0.65 + e * 0.85, 11.85, sl(11.85))], [0, 0, 1]) }
  }
  for (const p of new Set(Object.values(P))) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += SHIFT[0]; p.pos[i + 1] -= BASE; p.pos[i + 2] -= SHIFT[1] }
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-hillside', `gso-hillside${d ? '.detail' : ''}.glb`, 0, 0)
