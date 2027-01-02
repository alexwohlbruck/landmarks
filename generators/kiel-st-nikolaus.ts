/**
 * Propsteikirche St. Nikolaus, Rathausstrasse 5, Kiel (Arnold Gueldenpfennig,
 * 1890-1893; bombed 1943; street front and tower new by Otto Schnittger,
 * 1966/67). Low and detail GLB.
 *
 *   bun generators/kiel-st-nikolaus.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM
 * way/186837066 (ODbL); Wikimedia Commons:
 *   "St. Nikolaus Kiel 2021.jpg", Michael Brandtner, CC BY-SA 4.0 (street corner)
 *   "Iglesia catolica San Nicolas, Kiel, Alemania, 2019-09-10, DD 46.jpg", Diego
 *   Delso, CC BY-SA 4.0 (yard side, square on)
 *   "Kirche St Nikolaus Kiel.jpg", KarleHorn, CC BY 3.0 (apse, 2016)
 *   "Rathausstrasse 1 Kiel St Nikolaus.jpg", Siegbert Brey, CC BY-SA 4.0 (porch, 2015)
 *   Ruediger Stehn, CC BY-SA 2.0: "St. Nikolaus Kiel (02)" (tower head, 2023), "(03)",
 *   "(04)" (north aisle), "Rathausstrasse (14)", "(15)" (tower from the north, 2024).
 *
 * Measured from LoD2: plan, ridge 27.2. Solved from four photos against it (errors of
 * a few pixels): tower plan 6.55 x 7.05, its brick 34.8, cap 36.3 to 38.6, eaves,
 * ridge ends, buttresses, windows, strings. No published height was found; LoD2 has
 * the tower 0.8 m lower. Heights below are above 2.9 m (LoD2's zero); B is taken off
 * at the end.
 * Estimated: depths of recesses, the canopy and stair on the street (seen only from
 * two ends), the flat annex at the back. Invented: the door under that canopy.
 * The porch stands 0.3 m higher than it looks, to stay above the map's terrain,
 * and has five steps where the yard has one, for places where that ground is drawn lower.
 * Colours: Brandtner 2021 and Stehn 2023/24: red brick, cream cornices and tracery,
 * grey slate, light green copper caps.
 *
 * Features: tower of four piers in a pinwheel, parted by louvred slits, each with a
 * cream cornice and a copper cap that rises to the outer corner; steep hipped nave;
 * apse of five sides with tall two-light windows; clerestory and aisles with three-light
 * windows and stepped buttresses; cream cornices; plain street front; white porch.
 * Left out: coloured glass patterns, snow guards, signs, the KirchenKAI (its own building).
 * Night: lit windows only.
 *
 * Frame: x along the nave towards the apse, bearing 43.5, anchor 10.13157 E 54.32251 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type P2, type Face, type Hole, face, faceAB, pt, wall, rect, circle, arch, rise, box, profile, slab, solid, finishModel } from './kiel-nikolaikirche'

const B = 2.8 // the model's y = 0 in LoD2 heights
const XW = -18.8, YS = -8.5, YN = 2.3, YR = -3.1, XC = 13.3, EAVE = 20.08, RIDGE = 27.23 // nave
const AW = -16.7, AS = -13.3, AN = 7.15, AE = 13.4, AEAVE = 12.4, ATOP = 15.1 // aisles
const TW = -17.14, TE = -10.59, TS = 2.16, TN = 9.22, SLIT = 28.2, BRICK = 34.8 // tower
const T = 0.25

/** A path moved `d` to its right, corners mitred. */
function offset(p: P2[], d: number, closed: boolean): P2[] {
  const n = p.length, nrm = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
  return p.map((q, i) => {
    const a = closed || i > 0 ? nrm(p[(i + n - 1) % n], q) : nrm(q, p[i + 1]), b = closed || i < n - 1 ? nrm(q, p[(i + 1) % n]) : a
    const k = d / (1 + a[0] * b[0] + a[1] * b[1])
    return [q[0] + (a[0] + b[0]) * k, q[1] + (a[1] + b[1]) * k]
  })
}
/** A moulding along a path: `prof` in (out, up), from the bottom at the wall to the top. */
function strip(p: Part, path: P2[], prof: P2[], closed = false) {
  const r = prof.map(([d, z]) => offset(path, d, closed).map(([x, y]): V3 => [x, y, z])), n = path.length
  for (let k = 0; k + 1 < r.length; k++) for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n; p.quad(r[k][i], r[k][j], r[k + 1][j], r[k + 1][i]) }
}

function build(detail: boolean) {
  const brick = new Part(), slate = new Part(), cream = new Part(), copper = new Part(), win = new Part(), dark = new Part()
  const K = detail ? 6 : 4
  const light = (ring: P2[]): Hole => ({ ring, depth: 0.1, side: cream, back: win })
  /** A pointed opening set in cream stone, `lights` its panes in the detail model. */
  const stone = (c: number, h: number, z0: number, zs: number, R: number, lights: P2[][]): Hole => detail
    ? { ring: arch(c, h + 0.15, z0 - 0.08, zs, R + 0.15, K), to: arch(c, h, z0, zs, R, K), depth: 0.2, side: (i) => (i === 0 ? dark : brick), back: cream, holes: lights.map(light) }
    : { ring: arch(c, h, z0, zs, R, K), depth: 0, back: cream, holes: lights.map((ring) => ({ ring, depth: 0, back: win })) }
  /** Aisle and clerestory: three lights, the middle one running up into the point. */
  const three = (c: number, h: number, z0: number, zs: number, R: number): Hole => {
    if (!detail) return stone(c, h, z0, zs, R, [arch(c, h - 0.14, z0 + 0.14, zs, R - 0.14, K)])
    const g = h - 0.1, r = R - 0.1, a = (g - 0.1) / 3, m = 2 * a + 0.1, zt = (x: number) => zs + Math.sqrt(Math.max(0, r * r - (x + r - g) ** 2)) - 0.02
    const side = (q: number): P2[] => { const s = zs - 0.25, e = rise(a, 1.4 * a)
      const p: P2[] = [[a + 0.1, s + 0.35], [m - a * 0.45, s + e * 0.93 + 0.08], [m + a * 0.1, s + e + 0.09], [m + a * 0.72, s + e * 0.85 + 0.08], [m + a * 0.72, zt(m + a * 0.72)], [m, zt(m)], [a + 0.1 + (m - a - 0.1) * 0.45, zt(a + 0.1 + (m - a - 0.1) * 0.45)], [a + 0.1, zt(a + 0.1) - 0.06]]
      return q > 0 ? p.map(([x, z]) => [c + x, z]) : p.map(([x, z]): P2 => [c - x, z]).reverse() }
    const top = rise(g, r) - 0.12, sm = zs + 0.3
    return stone(c, h, z0, zs, R, [arch(c, a, z0 + 0.12, sm, ((top - 0.3) ** 2 + a * a) / (2 * a), 4), ...[-1, 1].map((q) => arch(c + q * m, a, z0 + 0.12, zs - 0.25, 1.4 * a, 3)), side(-1), side(1)])
  }
  /** Apse: two lancets under a round light, the head filled with cream stone. */
  const two = (z0: number): Hole => stone(0, 0.8, z0, 17.5, 1.63, detail
    ? [circle(0, 17.42, 0.58, 14), ...[-1, 1].map((q) => arch(q * 0.37, 0.3, z0 + 0.12, 16.25, 0.5, 3))]
    : [circle(0, 17.42, 0.56, 8), arch(0, 0.66, z0 + 0.12, 15.85, 0.8, 2)])
  /** A stepped buttress from `zb` up: stages of [top of the front, depth]. */
  const butt = (f: Face, s: number, w: number, zb: number, stages: P2[], m = 1.2, top = brick) => {
    const r: P2[] = [[-0.05, zb], [stages[0][1], zb]], cap: number[] = []
    stages.forEach(([z, d], i) => { const e = stages[i + 1]?.[1] ?? -0.05; r.push([d, z]); cap.push(r.length - 1); r.push([e, z + (d - e) * m]) })
    profile(brick, f, s - w / 2, s + w / 2, r, (i) => (i === cap[cap.length - 1] ? top : i === 0 || i === r.length - 1 ? null : brick))
    if (detail) stages.forEach(([z, d]) => box(dark, f, s - w / 2 - 0.04, s + w / 2 + 0.04, z - 0.1, z + 0.02, d + 0.06, d - 0.1))
  }

  // ---- nave and apse
  const apse: P2[] = [-90, -54, -18, 18, 54, 90].map((a) => [XC + 5.4 * Math.cos((a * Math.PI) / 180), YR + 5.4 * Math.sin((a * Math.PI) / 180)])
  const plan: P2[] = [[XW, YS], ...apse, [XW, YN]]
  const S = face(0, YS, 0, -1), N = face(0, YN, 0, 1), W = face(XW, 0, -1, 0), top = 19.6
  const bays = [-13.65, -7.2, -0.75, 5.8]
  const niche = (c: number): Hole => ({ ring: arch(c, 0.98, 15.4, 17.45, 1.8, K), depth: 0.13, side: brick, back: brick })
  const upper = (c: number) => three(c, 1.11, 15.4, 17.42, 1.65)
  wall(brick, S, [[XW, B], [-16.5, B], [-16.5, 12], [XC, 12], [XC, top], [XW, top]], [...bays.map(upper), niche(11.1)])
  wall(brick, N, rect(-XC, 10.9, 12, top), [...bays.slice(1).map((c) => upper(-c)), niche(-11.1)])
  wall(brick, N, rect(16.8, -XW, B, top)); wall(brick, W, rect(-YN, -YS, B, top))
  for (let i = 0; i < 5; i++) { const f = faceAB(apse[i], apse[i + 1]), h = Math.hypot(apse[1][0] - apse[0][0], apse[1][1] - apse[0][1]) / 2; wall(brick, f, rect(-h, h, B, top), [two(i === 4 ? 10 : 9.2)]) }
  for (let i = 1; i < 5; i++) { const [x, y] = apse[i], n: P2 = [(x - XC) / 5.4, (y - YR) / 5.4]; butt(face(x - n[0] * 0.15, y - n[1] * 0.15, n[0], n[1]), 0, 0.8, B, [[11, 1.3], [16, 1.05], [18.35, 0.75]]) }
  for (const [f, q] of [[S, 1], [N, -1]] as [Face, number][]) for (const x of [-16.55, -10.6, -4.02, 2.6, 9.3, 12.8]) if (q > 0 || x > -10) butt(f, q * x, 0.86, x < -16 ? 12.4 : 14, [[15.8, 0.85], [18.42, 0.7]], 0.9)
  strip(cream, plan, detail ? [[-0.05, 19.1], [0.16, 19.1], [0.16, 19.38], [0.34, 19.38], [0.34, 20]] : [[-0.05, 19.25], [0.34, 19.38], [0.34, 20]], true)
  const e = offset(plan, 0.42, true).map(([x, y]): V3 => [x, y, EAVE]), rw: V3 = [-17.2, YR, RIDGE], re: V3 = [13, YR, RIDGE]
  slab(slate, [e[0], e[1], re, rw], T, [0]); slab(slate, [e[6], e[7], rw, re], T, [0]); slab(slate, [e[7], e[0], rw], T, [0])
  for (let i = 1; i < 6; i++) slab(slate, [e[i], e[i + 1], re], T, [0])
  if (detail) { // ridge, hips' foot, hatches, pipes
    profile(slate, face(0, YR, 0, -1), rw[0] - 0.05, re[0] + 0.05, [[-0.16, RIDGE - 0.16], [0.16, RIDGE - 0.16], [0, RIDGE + 0.1]])
    const sl = (RIDGE - EAVE) / 5.82
    for (const [x, d] of [[-7.6, 2.4], [5.3, 2.2]]) for (const f of [S, N]) if (f === S || x > 0) { const z = EAVE + sl * (d + 0.42), s = f === S ? x : -x; profile(dark, f, s - 0.3, s + 0.3, [[-d - 0.62, z + 0.62 * sl - 0.1], [-d, z - 0.1], [-d + 0.02, z + 0.12], [-d - 0.6, z + 0.6 * sl + 0.14]]) }
    for (const [f, s, a, b] of [[S, 3.35, 14.5, 19.04], [S, -15.9, 13.5, 19.04], [N, -3.35, 14.5, 19.04], [face(0, AS, 0, -1), 3.35, B, 11.66], [face(0, AS, 0, -1), -9.95, B, 11.66]] as [Face, number, number, number][]) box(dark, f, s - 0.06, s + 0.06, a, b, 0.14)
    for (const f of [S, N]) box(dark, f, f === S ? -16 : -XC, f === S ? XC : 10.5, 15.12, 15.26, 0.07)
  }

  // ---- aisles
  const low = (c: number) => three(c, 1.1, 8, 10.2, 1.34), mould: P2[] = detail ? [[-0.05, 11.72], [0.14, 11.72], [0.14, 11.9], [0.3, 11.9], [0.3, 12.3]] : [[-0.05, 11.8], [0.3, 11.9], [0.3, 12.3]]
  const lancet = (c: number): Hole => ({ ring: arch(c, 0.5, 7.95, 10, 1.05, K), to: arch(c, 0.33, 8.1, 10, 0.88, K), depth: detail ? 0.2 : 0.1, side: (i) => (i === 0 ? dark : brick), back: win })
  const aS = face(0, AS, 0, -1), aN = face(0, AN, 0, 1), foot: P2[] = [[7.6, 0.98], [9.3, 0.9], [10.78, 0.78]]
  wall(brick, aS, rect(AW, AE, B, 11.95), [...bays.slice(1).map(low), lancet(10.95)])
  wall(brick, aN, rect(-AE, -TE + 0.3, B, 11.95), [...bays.slice(1).map((c) => low(-c)), lancet(-10.95)])
  wall(brick, face(AW, 0, -1, 0), rect(-YS - 0.1, -AS, B, 11.95)); wall(brick, face(AE, 0, 1, 0), rect(AS, YS + 0.1, B, 11.95)); wall(cream, face(AE, 0, 1, 0), rect(YN - 0.1, AN, B, 11.95))
  for (const x of [-16.27, -10.6, -4.02, 2.6, 9.4]) { butt(aS, x, 0.86, B, foot, 1.2, dark); if (x > -10) butt(aN, -x, 0.86, B, foot, 1.2, dark) }
  butt(face(AE - 0.1, AS + 0.1, 1, -1), 0, 0.86, B, foot); butt(face(AE - 0.1, AN - 0.1, 1, 1), 0, 0.86, B, foot)
  for (const [f, xs] of [[aS, [-10.2, -4.4, -3.6, 2.2, 3.0, 9.0, 9.8, 13.2]], [aN, [-13.2, -9.8, -9.0, -3.0, -2.2, 3.6, 4.4, 10.8]]] as [Face, number[]][]) for (let i = 0; i < 8; i += 2) detail ? profile(dark, f, xs[i], xs[i + 1], [[-0.05, 7.6], [0.12, 7.6], [0.12, 7.7], [-0.05, 7.88]]) : box(dark, f, xs[i], xs[i + 1], 7.62, 7.8, 0.12)
  { const p: P2[] = [[AW, YS + 0.05], [AW, AS], [AE, AS], [AE, YS + 0.05]], q: P2[] = [[AE, YN - 0.05], [AE, AN], [TE - 0.2, AN]]
    strip(cream, p, mould); strip(cream, q, mould)
    const o = offset(p, 0.4, false).map(([x, y]): V3 => [x, y, AEAVE]), u = offset(q, 0.4, false).map(([x, y]): V3 => [x, y, AEAVE]), y = YS + 0.05, yn = YN - 0.05
    const a: V3 = [-14.9, y, ATOP], b: V3 = [11.8, y, ATOP], c: V3 = [11.8, yn, ATOP], d: V3 = [TE - 0.2, yn, ATOP]
    slab(slate, [o[1], o[2], b, a], T, [0]); slab(slate, [o[0], o[1], a], T, [0]); slab(slate, [o[2], o[3], b], T, [0])
    slab(slate, [u[1], u[2], d, c], T, [0]); slab(slate, [u[0], u[1], c], T, [0]) }

  // ---- tower: one shaft, above it four piers round a dark core
  const slitS: P2 = [-15.27, -14.1], slitE: P2 = [4.33, 5.45]
  const sides: [Face, number, number, number, number, number, Hole[]][] = [
    [face(0, TS, 0, -1), TW, TE, slitS[0], slitS[1], 18, []],
    [face(TE, 0, 1, 0), TS, TN, slitE[0], slitE[1], B, []],
    [face(0, TN, 0, 1), -TE, -TW, -(TW + TE - slitS[0]), -(TW + TE - slitS[1]), B, [{ ring: rect(13.68, 14.2, 8.6, 10.2), depth: detail ? 0.25 : 0, side: brick, back: win }]],
    [face(TW, 0, -1, 0), -TN, -TS, -(TS + TN - slitE[0]), -(TS + TN - slitE[1]), B, [{ ring: rect(-4.3, -2.6, 5.35, 7.5), depth: 0.3, side: brick, back: dark }]]]
  const deep = 0.5, CORE = 37.6
  for (const [f, s0, s1, a, b, z, holes] of sides) {
    wall(brick, f, [[s0, z], [s1, z], [s1, BRICK], [b, BRICK], [b, SLIT], [a, SLIT], [a, BRICK], [s0, BRICK]], holes)
    brick.quad(pt(f, a, SLIT), pt(f, a, SLIT, -deep), pt(f, a, BRICK, -deep), pt(f, a, BRICK)); brick.quad(pt(f, b, SLIT, -deep), pt(f, b, SLIT), pt(f, b, BRICK), pt(f, b, BRICK, -deep))
    dark.quad(pt(f, a, SLIT), pt(f, b, SLIT), pt(f, b, SLIT, -deep), pt(f, a, SLIT, -deep))
    wall(dark, f, rect(a - 0.05, b + 0.05, SLIT - 0.05, BRICK + 0.1), [], -deep)
    if (detail) for (let i = 0; i < 15; i++) { const q = SLIT + 0.35 + i * 0.42; profile(slate, f, a - 0.04, b + 0.04, [[-deep - 0.02, q + 0.16], [-0.14, q], [-0.14, q + 0.05], [-deep - 0.02, q + 0.22]]) }
    box(copper, f, a - 0.03, b + 0.03, BRICK + 0.04, CORE, -0.2, -deep - 0.05)
  }
  { const c = 0.4, r: V3[] = [[TW + c, TS + c, 0], [TE - c, TS + c, 0], [TE - c, TN - c, 0], [TW + c, TN - c, 0]]; copper.cap(r.map(([x, y]): V3 => [x, y, CORE]), true) }
  // each pier: its outer corner, and how far it runs along x and y
  const long = [TE - slitS[1], TN - slitE[1]], short = [slitS[0] - TW, slitE[0] - TS]
  for (const [cx, cy, dx, dy, lx, ly] of [[TE, TS, 1, -1, long[0], short[1]], [TE, TN, 1, 1, short[0], long[1]], [TW, TN, -1, 1, long[0], short[1]], [TW, TS, -1, -1, short[0], long[1]]] as number[][]) {
    /** The pier's plan with its two outer sides moved out by `o`, counter-clockwise. */
    const plan4 = (o: number, z: number | ((u: number, v: number) => number), back = 0): V3[] => {
      const p = ([[1, 1], [0, 1], [0, 0], [1, 0]] as P2[]).map(([u, v]): V3 => [cx + dx * (u ? o : -lx + back), cy + dy * (v ? o : -ly + back), typeof z === 'number' ? z : z(u, v)])
      return dx * dy > 0 ? p : p.reverse()
    }
    solid(cream, detail ? [plan4(0.08, BRICK), plan4(0.08, 35.05), plan4(0.22, 35.05), plan4(0.22, 35.44)] : [plan4(0.2, BRICK), plan4(0.22, 35.44)])
    solid(dark, [plan4(-0.32, 35.4, 0.1), plan4(-0.32, 36.4, 0.1)], false, false)
    solid(copper, [plan4(0.24, 36.27), plan4(0.24, (u, v) => 38.57 - (u ? 0 : 0.45) - (v ? 0 : 0.45))])
    if (detail) for (const [f, l] of [[face(cx, cy + dy * 0.24, 0, dy), lx], [face(cx + dx * 0.24, cy, dx, 0), ly]] as [Face, number][]) { // standing seams
      const n = Math.round(l / 0.55), g = f.u[0] * dx + f.u[1] * dy
      for (let i = 1; i < n; i++) { const s = -g * (l * i) / n; box(copper, f, s - 0.03, s + 0.03, 36.3, 38.54 - (0.45 * i) / n, 0.035) }
    }
  }

  // ---- canopy and stair on the street, against the tower
  { const f = face(TW, 0, -1, 0), x0 = XW - 0.1, w = TW - x0
    box(dark, f, -5.8, -YN + 0.05, 7.75, 8.1, w, -0.05)
    const steps = detail ? 7 : 4, z1 = 5.3, z0 = 4.2, y0 = 3.5, y1 = 5.75
    box(cream, f, -y0, -YN + 0.05, B, z1, w - 0.25, -0.05)
    for (let i = 0; i < steps; i++) { const a = y0 + ((y1 - y0) * i) / steps; box(cream, f, -(a + (y1 - y0) / steps), -a + 0.01, B, z1 - ((z1 - z0) * (i + 1)) / (steps + 1), w - 0.25, -0.05) }
    const g = face(x0 + 0.25, 0, -1, 0), side: P2[] = [[-y1, B], [-YN + 0.1, B], [-YN + 0.1, 6.4], [-y0, 6.4], [-y1, 5.2]] // the parapet
    wall(cream, g, side, [], 0.25); wall(cream, face(x0 + 0.25, 0, 1, 0), side.map(([s, z]): P2 => [-s, z]).reverse())
    for (const i of [2, 3, 4]) { const a = side[i], b = side[(i + 1) % 5]; cream.quad(pt(g, ...a, 0), pt(g, ...b, 0), pt(g, ...b, 0.25), pt(g, ...a, 0.25)) } }

  // ---- the porch in the yard
  { const x0 = -15.8, x1 = -11.25, y = -16, f = face(0, y, 0, -1), fl = 5.98, h = 8.2
    box(dark, f, x0 - 0.05, x1 + 0.05, h, 8.72, 0.1, -2.75)
    box(cream, f, x0 - 0.1, x1 + 0.1, B, fl, 0.35, -2.75)
    for (let i = 1; i <= 5; i++) box(cream, f, x0 - 0.1, x1 + 0.1, B, fl - i * 0.17, 0.35 + i * 0.32, 0.3) // steps, mostly under the map's ground
    for (const q of [0, 1]) { // side walls with a slit of glass
      const x = q ? x1 : x0, g = face(x, y, q ? 1 : -1, 0), slit: Hole = { ring: q ? rect(1.1, 1.5, fl + 0.2, h - 0.25) : rect(-1.5, -1.1, fl + 0.2, h - 0.25), depth: detail ? 0.08 : 0, side: cream, back: win }
      wall(cream, g, q ? rect(0, 2.8, fl - 0.02, h + 0.02) : rect(-2.8, 0, fl - 0.02, h + 0.02), [slit])
      wall(cream, face(q ? x - 0.28 : x + 0.28, y, q ? -1 : 1, 0), q ? rect(-1.3, 0, fl - 0.02, h + 0.02) : rect(0, 1.3, fl - 0.02, h + 0.02))
      box(cream, f, q ? x - 0.28 : x, q ? x : x + 0.28, fl - 0.02, h + 0.02, 0, -0.02)
    }
    wall(dark, f, rect(x0 + 0.2, x1 - 0.2, fl - 0.02, h + 0.02), [], -1.1)
    if (detail) for (const s of [-14.5, -13.55, -12.6]) box(slate, f, s - 0.025, s + 0.025, fl, h, -1.05, -1.12) }

  // ---- the flat annex behind the north aisle
  { const x0 = AE - 0.1, x1 = 25.4, y0 = 2.05, y1 = 7.05, f = face(0, y0, 0, -1), z = 9
    const pane = (s: number, w: number, a: number): Hole => ({ ring: rect(s - w, s + w, a, 8.2), depth: detail ? 0.15 : 0, side: dark, back: win, holes: detail ? [-0.3, 0.3].map((q) => ({ ring: rect(s + q * w - 0.03, s + q * w + 0.03, a + 0.1, 8.1), depth: 0, back: dark })) : [] })
    wall(brick, f, rect(16, x1, B, z), [pane(19.4, 0.55, 6.6), pane(21.4, 0.55, 6.6), pane(23.4, 0.55, 6.6)])
    wall(brick, face(0, y1, 0, 1), rect(-x1, -x0, B, z), [pane(-22.5, 0.8, 7), pane(-18.5, 0.8, 7)]); wall(brick, face(x1, 0, 1, 0), rect(y0, y1, B, z), [pane(4.5, 0.8, 7)])
    solid(dark, [[[x0, y0 - 0.25, 8.75], [x1 + 0.25, y0 - 0.25, 8.75], [x1 + 0.25, y1 + 0.2, 8.75], [x0, y1 + 0.2, 8.75]], [[x0, y0 - 0.25, 9.25], [x1 + 0.25, y0 - 0.25, 9.25], [x1 + 0.25, y1 + 0.2, 9.25], [x0, y1 + 0.2, 9.25]]] as V3[][], false)
    slate.cap([[x0, y0 - 0.25, 9.25], [x1 + 0.25, y0 - 0.25, 9.25], [x1 + 0.25, y1 + 0.2, 9.25], [x0, y1 + 0.2, 9.25]], true) }

  const parts = [
    { part: brick, material: finish('nikolaus-brick', 0xab5b44) },
    { part: slate, material: finish('nikolaus-slate', 0x63676c) },
    { part: cream, material: finish('nikolaus-cream', 0xe2dac2) },
    { part: copper, material: finish('nikolaus-copper', 0x7bae9d) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('nikolaus-dark', 0x4a3e39) },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-st-nikolaus', detail, parts, detail ? 40_000 : 5_000, detail ? 1_490_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
