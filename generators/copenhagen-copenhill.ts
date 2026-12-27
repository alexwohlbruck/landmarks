/**
 * CopenHill / Amager Bakke, Copenhagen — procedural, CC0-1.0, no textures.
 * Writes the low model and the detail model.
 * bun generators/copenhagen-copenhill.ts
 *
 * BIG's waste-to-energy plant of 2017 with a ski run on its roof (2019): the
 * run starts at an 85 m summit, falls along the building, turns at the low
 * end and comes back down a second, lower wing to the ground. The walls are
 * stacked aluminium boxes in a chequer with glazing between them; a folded
 * climbing wall stands at the west corner and the chimney hangs off the
 * short end.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 327.6 deg: +x is the low end (compass 57.6), +y the harbour side. Anchor
 * 12.620555, 55.684807, the outline's centroid. The tables below are metres
 * east and north of 12.6205, 55.68475, height over the pavement.
 *
 * Evidence
 * - OSM way/429610236 (outline), way/553936099 (chimney, 53-126 m), parts
 *   662898356, 662898357 (walled plant decks on the slope), 668833220 (summit
 *   deck), 1091006782 and 1097062687 (the lower wing and the low end), and the
 *   roof's piste, path, wall and lift ways: the whole plan.
 * - Published: building 85 m; climbing wall 85 x 10 m (designboom,
 *   "world's tallest climbing wall"); chimney 124 m (CTBUH, "CopenHill");
 *   facade boxes 1.2 x 3.3 m (Dezeen, 8 October 2019).
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Bob Collowân, "Amager Bakke (aerial view)", CC BY-SA 4.0 — from the air, south-south-east: roof, yard side, heights.
 *     https://commons.wikimedia.org/wiki/File:Amager_Bakke_(aerial_view).jpg
 *   - kallerna, "Amager Bakke Copenhagen 1", CC BY-SA 4.0 — from across the harbour, north: rims, inner wall, climbing wall.
 *     https://commons.wikimedia.org/wiki/File:Amager_Bakke_Copenhagen_1.jpg
 *   - Cabstarcz, "COPENHILL", CC BY-SA 4.0 — from the west.
 *     https://commons.wikimedia.org/wiki/File:COPENHILL.jpg
 *   - News Oresund, "2019-11-27 Amager Bakke Copenhagen Hill (49141385262)", CC BY 2.0 — from the south-west.
 *     https://commons.wikimedia.org/wiki/File:2019-11-27_Amager_Bakke_Copenhagen_Hill_(49141385262).png
 *   - News Oresund, "2019-11-27 Amager Bakke Copenhagen Hill (49141384872)", CC BY 2.0 — the climbing wall and chimney from below.
 *     https://commons.wikimedia.org/wiki/File:2019-11-27_Amager_Bakke_Copenhagen_Hill_(49141384872).png
 *   - Orf3us, "Amager Bakke", CC BY-SA 4.0 — the west corner before the climbing wall.
 *     https://commons.wikimedia.org/wiki/File:Amager_Bakke.jpg
 *   - News Oresund, "2019-11-27 Amager Bakke Copenhagen Hill (49141383237)", CC BY 2.0 — the wall over the lower run.
 *     https://commons.wikimedia.org/wiki/File:2019-11-27_Amager_Bakke_Copenhagen_Hill_(49141383237).png
 *   - Kallerna, "Amager Bakke 2", CC BY-SA 4.0 — the low corner of the wall, sheds and lift, at dusk.
 *     https://commons.wikimedia.org/wiki/File:Amager_Bakke_2.jpg
 *   - Reinhard Kraasch, "RK 2508 2160631 Kopenhagen Amager Bakke", CC BY-SA 4.0 — the lower run from its foot.
 *     https://commons.wikimedia.org/wiki/File:RK_2508_2160631_Kopenhagen_Amager_Bakke.jpg
 *   - Creative1222, "Copenhill top 3", CC BY-SA 4.0 — the lift station and shed at the low end.
 *     https://commons.wikimedia.org/wiki/File:Copenhill_top_3.jpg
 *   - flöschen, "Industriell-urbaner Skilift (51494010355)", CC BY 2.0 — the stair and retaining wall on the south-east edge.
 *     https://commons.wikimedia.org/wiki/File:Industriell-urbaner_Skilift_(51494010355).jpg
 *   - Cabstarcz, "COPENHILL 7", CC BY-SA 4.0 — the summit terrace.
 *     https://commons.wikimedia.org/wiki/File:COPENHILL_7.jpg
 *   - kallerna, "Copenhill 2", CC BY-SA 4.0 — the aluminium boxes close up.
 *     https://commons.wikimedia.org/wiki/File:Copenhill_2.jpg
 *   - Reinhard Kraasch, "RK 2508 2160632 Kopenhagen Amager Bakke", CC BY-SA 4.0 — the chimney from below.
 *     https://commons.wikimedia.org/wiki/File:RK_2508_2160632_Kopenhagen_Amager_Bakke.jpg
 *   - Panek, "Amager Bakke night", CC BY-SA 4.0 — at night, from the west.
 *     https://commons.wikimedia.org/wiki/File:Amager_Bakke_night.jpg
 *
 * Measured, by fitting a camera to the OSM corners and the 124 m chimney in
 * the aerial (3 px error, and it returns 53 m for the chimney's foot and 85 m
 * for the summit) and in the harbour view (2 px): the height of every rim,
 * the foot of the cladding, the concrete panel and doors on the yard side,
 * the edges of the climbing wall. Good to about 1.5 m.
 *
 * Estimated: the roof between its rims (taken straight across), the bounds
 * of turf and planting (from OSM's piste), the summit deck's levels, the
 * retaining wall's height, lift pylons 8 m, the folds of the climbing wall.
 *
 * Simplified: the boxes are drawn 1.5 times life size in the detail model
 * and 2.2 times in the low one, at their real proportions, so the chequer
 * does not shimmer. Trees and shrubs are left to the map, which has the
 * roof's woods from OSM. No fences, light masts, lift cable or holds.
 *
 * One building: the plant's boiler hall, turbine hall, tipping hall, offices
 * and stack are one connected volume. The pump house (way/477484647), the
 * hot-water tank and the Amagerværket blocks to the north-east stand apart,
 * joined only by pipes, and are not included; nor is the lorry ramp on the
 * yard side, which the map's terrain already shows.
 *
 * Doubts: OSM gives 126 m for the chimney and 62-67 m for the plant decks,
 * which measure about 60-63. The window colour varies on the real facade
 * (clear, white and dark panels) and is one colour here. The low annex
 * against the yard side's concrete wall is left out.
 *
 * Ground: heights are above the pavement. The map's terrain has a false dip
 * of about 1.4 m running under the plant, so the walls go 1.7 m further down
 * (FOOT) and the model is 125.7 m tall with the chimney at 124 over the
 * pavement; elevation 0. The run's last stretch is an earth bank outside the
 * outline that the terrain does show, about 4-5 m high where the building
 * ends, and the wing's end is built to it.
 *
 * Night: the 2024 photo shows the harbour side glowing through the chequer;
 * a dusk photo shows the chimney's head lit white (its red beacons are not
 * drawn).
 */
import { Part, type V3, cross, sub } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, face, ngon, ship, turned, up } from './copenhagen-rosenborg'

/** Depth of the foot below the pavement (see "Ground" above). */
const FOOT = 1.7
/** Offsets in metres east and north of 12.6205, 55.68475, turned into the model frame. */
const TURN = (32.4 * Math.PI) / 180, CX = 6.36, CY = 3.54
const m = ([e, n]: XY): XY => [e * Math.cos(TURN) + n * Math.sin(TURN) - CX, -e * Math.sin(TURN) + n * Math.cos(TURN) - CY]

/** A vertex of the facade: plan, top of the wall, foot of the cladding, and the foot after a step. */
type Stop = { p: XY; top: number; foot: number; next?: number }
const S = (e: number, n: number, top: number, foot: number, next?: number): Stop => ({ p: m([e, n]), top, foot, next })

/**
 * The whole facade as one ribbon, counter-clockwise: the tall wall over the
 * ski run, the climbing-wall corner, the chimney end, the yard side, the low
 * end, and the wall under the run back down to the ground.
 */
const RIBBON: Stop[] = [
  S(57.6, 37.6, 27.8, 26.8), S(47.5, 43.8, 30.9, 24.6), S(41, 48, 33, 22.6), S(37, 50.2, 34.4, 21.4), S(30.4, 50.3, 36.4, 20.2),
  S(0, 31.3, 48.4, 14), S(-20, 19, 56, 9.3), S(-33.4, 10.8, 61.7, 5.8, 2.6), S(-65.8, -11.4, 75.4, 2.6), S(-73.5, -16, 78.5, 2.6),
  S(-85.4, -22.9, 82.6, 2.6), S(-89.7, -24.9, 84.2, 2.6), S(-95.6, -29.6, 85.6, 2.6), S(-99.2, -33.1, 86, 2.6), S(-99.8, -36.4, 85.9, 2.6), S(-99.1, -40.3, 85.5, 2.6),
  S(-95.2, -49, 84.6, 2.6), S(-92, -53.8, 83.5, 2.6), S(-82, -68.5, 80.2, 2.6), S(-75.4, -78.9, 77, 2.6), S(-70, -83, 74.8, 2.6),
  S(-64.2, -83.9, 72.8, 2.6, 10.5), S(-57.3, -80, 70.6, 10.5), S(-51.1, -76.2, 69.2, 10.5), S(-29.1, -62.2, 64.7, 10.5, 27.5), S(12.2, -36, 55, 27.5, 10.8),
  S(48.6, -12.8, 45, 11), S(83.9, 9.6, 34.9, 10.8), S(93, 15.3, 31.7, 10.6, 5.8), S(98.5, 18.9, 30, 5.6), S(101.3, 26.2, 28.2, 5.6), S(98.4, 33.9, 26.4, 5.8, 6.4),
  S(80, 63, 23.4, 7.4), S(61.4, 92.2, 20.6, 8.4, 0.6), S(58.8, 95.4, 20.3, 0.6), S(55.3, 96.5, 20.1, 0.6), S(51.2, 96.6, 19.9, 0.6),
  S(38.2, 89, 19.5, 0.6), S(17.4, 74.1, 17.4, 0.6), S(-3.5, 59.2, 13.4, 0.6), S(-24.3, 44.3, 9, 0.6), S(-45.1, 29.4, 5, 0.6),
]
const N = RIBBON.length

class Ribbon {
  u = [0]; n: XY[] = []
  constructor(public v: Stop[]) {
    const nn = v.slice(1).map((b, i) => {
      const a = v[i], l = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1])
      this.u.push(this.u[i] + l)
      return [(b.p[1] - a.p[1]) / l, -(b.p[0] - a.p[0]) / l] as XY
    })
    v.forEach((_, i) => {
      const a = nn[Math.max(0, i - 1)], b = nn[Math.min(nn.length - 1, i)], k = 1 + a[0] * b[0] + a[1] * b[1]
      this.n.push([(a[0] + b[0]) / k, (a[1] + b[1]) / k])
    })
  }
  /** A point on segment i at distance u along the ribbon, d out from the wall. */
  at(i: number, u: number, z: number, d = 0): V3 {
    const t = (u - this.u[i]) / (this.u[i + 1] - this.u[i]), a = this.v[i].p, b = this.v[i + 1].p, p = this.n[i], q = this.n[i + 1]
    return [a[0] + (b[0] - a[0]) * t + (p[0] + (q[0] - p[0]) * t) * d, a[1] + (b[1] - a[1]) * t + (p[1] + (q[1] - p[1]) * t) * d, z]
  }
  out(i: number): V3 { return [this.n[i][0] + this.n[i + 1][0], this.n[i][1] + this.n[i + 1][1], 0] }
  seg(u: number) { let i = 0; while (i < this.v.length - 2 && this.u[i + 1] < u) i++; return i }
}
/** Clip a convex polygon to f(p) >= 0. */
function clip(pts: XY[], f: (p: XY) => number): XY[] {
  const out: XY[] = []
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if (fa * fb < 0) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  })
  return out
}
const area = (p: XY[]) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)) / 2

function build(detail: boolean) {
  const alu = new Part(), win = new Part(), turf = new Part(), grass = new Part(), pale = new Part(), dark = new Part()
  const R = new Ribbon(RIBBON)

  // ---------------------------------------------------------------- facade
  // Real bricks are 3.3 x 1.2 m on a 6 m pitch; drawn larger, at the same proportions.
  const k = detail ? 1.5 : 2.2
  const P = 6 * k, B = 3.45 * k, H = 1.28 * k
  for (let i = 0; i < N - 1; i++) {
    const a = R.v[i], b = R.v[i + 1], u0 = R.u[i], u1 = R.u[i + 1], f0 = a.next ?? a.foot, f1 = b.foot
    const line = (z0: number, z1: number) => (u: number) => z0 + ((z1 - z0) * (u - u0)) / (u1 - u0)
    const top = line(a.top, b.top), foot = line(f0, f1), o = R.out(i)
    const wall = (p: Part, lo: (u: number) => number, hi: (u: number) => number, d = 0) =>
      face(p, [R.at(i, u0, lo(u0), d), R.at(i, u1, lo(u1), d), R.at(i, u1, hi(u1), d), R.at(i, u0, hi(u0), d)], o)
    wall(detail ? win : alu, foot, top)
    if (i >= 7) wall(i >= 19 + 2 && i < 33 ? pale : dark, () => -FOOT, foot)
    const cut = (r: XY[]) => [
      (q: XY) => q[0] - u0, (q: XY) => u1 - q[0], (q: XY) => q[1] - foot(q[0]), (q: XY) => top(q[0]) - (detail ? 0 : 0.7) - q[1],
    ].reduce(clip, r)
    const zlo = Math.min(f0, f1), zhi = Math.max(a.top, b.top)
    for (let r = Math.floor(zlo / H); r * H < zhi; r++) {
      const off = r % 2 ? P / 2 : 0
      for (let c = Math.floor((u0 - off) / P) - 1; c * P + off < u1; c++) {
        const s = c * P + off
        if (!detail) {
          const w = cut([[s + B, r * H], [s + P, r * H], [s + P, (r + 1) * H], [s + B, (r + 1) * H]])
          if (w.length > 2 && area(w) > 2) face(win, w.map(([u, z]) => R.at(i, u, z, 0.05)), o)
          continue
        }
        const w = cut([[s, r * H], [s + B, r * H], [s + B, (r + 1) * H], [s, (r + 1) * H]])
        if (w.length < 3 || area(w) < 0.25) continue
        // Each box leans out towards its top edge, as the real ones do.
        const D = ([u, z]: XY) => R.at(i, u, z, 0.45 + 0.4 * ((z - r * H) / H))
        face(alu, w.map(D), o)
        w.forEach((q, j) => {
          const t = w[(j + 1) % w.length], e = 1e-6
          if ((Math.abs(q[0] - u0) < e && Math.abs(t[0] - u0) < e && i > 0) || (Math.abs(q[0] - u1) < e && Math.abs(t[0] - u1) < e && i < N - 2)) return
          alu.quad(R.at(i, q[0], q[1]), R.at(i, t[0], t[1]), D(t), D(q))
        })
      }
    }
    // The rim: a coping along the slope, and the parapet's back.
    const d1 = detail ? 0.9 : 0.12, d0 = -0.7, h = 0.35
    face(alu, [R.at(i, u0, a.top, d1), R.at(i, u1, b.top, d1), R.at(i, u1, b.top, d0), R.at(i, u0, a.top, d0)], [0, 0, 1])
    if (detail) {
      face(alu, [R.at(i, u0, a.top, d1), R.at(i, u1, b.top, d1), R.at(i, u1, b.top - h, d1), R.at(i, u0, a.top - h, d1)], o)
      face(alu, [R.at(i, u0, a.top - h, d1), R.at(i, u1, b.top - h, d1), R.at(i, u1, b.top - h, 0), R.at(i, u0, a.top - h, 0)], [0, 0, -1])
    }
    face(alu, [R.at(i, u0, a.top, d0), R.at(i, u1, b.top, d0), R.at(i, u1, b.top - 1.6, d0), R.at(i, u0, a.top - 1.6, d0)], [-o[0], -o[1], 0])
  }
  // The end of the run, where it meets the ground.
  { const a = m([-45.1, 29.4]), b = m([-33.4, 10.8]); face(pale, [[...a, -FOOT], [...b, -FOOT], [...b, 5.6], [...a, 4]], [-1, 0, 0]) }

  // ---------------------------------------------------------------- the roof
  type P3 = [number, number, number]
  const tris: [Part, V3, V3, V3][] = []
  const w3 = ([e, n, z]: P3): V3 => [...m([e, n]), z]
  const t3 = (p: Part, a: V3, b: V3, c: V3) => { const g = cross(sub(b, a), sub(c, a)); if (Math.hypot(...g) > 1e-4) tris.push(g[2] > 0 ? [p, a, b, c] : [p, a, c, b]) }
  const mix = (a: P3, b: P3, t: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  // Ribs across the run, outer edge to inner edge, from the summit round the
  // low end and down to the ground; e, a, b, c are the fractions where the
  // edge stair, the turf and the inner path begin and end.
  type Rib = { o: P3; i: P3; e: number; a: number; b: number; c: number }
  const rib = (o: P3, i: P3, e: number, a: number, b: number, c: number): Rib => ({ o, i, e, a, b, c })
  const ribs: Rib[] = [
    rib([-51.1, -76.2, 68.2], [-58.4, -6.4, 71.3], 0.05, 0.22, 0.38, 0.95),
    rib([-29.1, -62.2, 63.7], [-46, 2.2, 66], 0.05, 0.22, 0.6, 0.95),
    rib([-10, -50.1, 59.3], [-33.4, 10.8, 60.7], 0.05, 0.22, 0.66, 0.95),
    rib([12.2, -36, 54], [-14, 22.7, 52.8], 0.05, 0.22, 0.68, 0.95),
    rib([32, -23.4, 48.6], [8, 36.3, 44.3], 0.05, 0.22, 0.68, 0.95),
    rib([52, -10.6, 43], [30.4, 50.3, 35.4], 0.05, 0.22, 0.68, 0.95),
    rib([69, 0.1, 38.2], [43, 46.7, 31.2], 0.06, 0.24, 0.74, 0.94),
    rib([83.9, 9.6, 33.9], [57.6, 37.6, 26.8], 0.07, 0.26, 0.86, 0.94),
    rib([98.5, 18.9, 29], [57.6, 37.6, 26.8], 0.07, 0.24, 0.86, 0.94),
    rib([101.3, 26.2, 27.2], [57.6, 37.6, 26.8], 0.07, 0.24, 0.86, 0.94),
    rib([98.4, 33.9, 25.4], [57.6, 37.6, 26.8], 0.07, 0.24, 0.86, 0.94),
    rib([80, 63, 22.4], [57.6, 37.6, 26.8], 0.08, 0.26, 0.84, 0.93),
    rib([61.4, 92.2, 19.6], [51, 41.8, 25.1], 0.06, 0.3, 0.78, 0.94),
    rib([51.2, 96.6, 18.9], [41, 48, 22.4], 0.06, 0.24, 0.76, 0.93),
    rib([38.2, 89, 18.5], [30.4, 50.3, 20], 0.12, 0.2, 0.76, 0.92),
    rib([17.4, 74.1, 16.4], [12, 38.9, 16], 0.13, 0.2, 0.78, 0.91),
    rib([-3.5, 59.2, 12.4], [-4, 28.8, 12.9], 0.13, 0.2, 0.8, 0.9),
    rib([-24.3, 44.3, 8], [-20, 19, 9.1], 0.14, 0.2, 0.82, 0.9),
    rib([-45.1, 29.4, 4], [-33.4, 10.8, 5.6], 0.16, 0.2, 0.84, 0.9),
  ]
  const fine = detail ? 3 : 1
  for (let j = 0; j < ribs.length - 1; j++) for (let q = 0; q < fine; q++) {
    const row = (t: number) => {
      const A = ribs[j], B2 = ribs[j + 1], L = (x: number, y: number) => x + (y - x) * t
      const o = mix(A.o, B2.o, t), i = mix(A.i, B2.i, t)
      return [0, L(A.e, B2.e), L(A.a, B2.a), L(A.b, B2.b), L(A.c, B2.c), 1].map((f) => w3(mix(o, i, f)))
    }
    const a = row(q / fine), b = row((q + 1) / fine), mats = [pale, grass, turf, grass, pale]
    // On the low part the outer lane is the covered carpet lift.
    if (j >= 14) mats[0] = dark
    mats.forEach((p, s) => { t3(p, a[s], a[s + 1], b[s + 1]); t3(p, a[s], b[s + 1], b[s]) })
  }
  // The summit: the terrace, and the deck a storey higher around the west corner.
  const rimZ = (z: number) => z - 1
  const terrace: P3[] = [
    [-56.5, -24.5, 70.5], [-79.8, -36.8, 77], [-81.8, -39.5, 77.2], [-80.9, -45.5, 77.4], [-70.3, -61.2, 76.4], [-82, -68.5, rimZ(80.2)], [-75.4, -78.9, rimZ(77)],
    [-70, -83, rimZ(74.8)], [-64.2, -83.9, rimZ(72.8)], [-57.3, -80, rimZ(70.6)], [-51.1, -76.2, 68.2],
  ]
  const tc = w3([-63.5, -57, 73])
  terrace.forEach((a, i) => {
    const b = terrace[(i + 1) % terrace.length], A = w3(a), B2 = w3(b)
    if (i >= 5 && i <= 9) { // planting along the rim
      const f = (p: V3): V3 => [p[0] + (tc[0] - p[0]) * 0.3, p[1] + (tc[1] - p[1]) * 0.3, p[2] + (tc[2] - p[2]) * 0.3]
      t3(grass, A, B2, f(B2)); t3(grass, A, f(B2), f(A)); t3(pale, f(A), f(B2), tc)
    } else t3(i === 10 ? grass : pale, A, B2, tc)
  })
  const deck: P3[] = [
    [-56.5, -24.5, 70.5], [-58.4, -6.4, 71.3], [-65.8, -11.4, 74.4], [-73.5, -16, 77.5], [-85.4, -22.9, 81.6], [-89.7, -24.9, 83.2], [-95.6, -29.6, 84.6], [-99.2, -33.1, 85], [-99.8, -36.4, 84.9],
    [-99.1, -40.3, 84.5], [-95.2, -49, 83.6], [-92, -53.8, 82.5], [-82, -68.5, 79.2], [-70.3, -61.2, 78.2], [-80.9, -45.5, 82.6], [-81.8, -39.5, 83], [-79.8, -36.8, 82.4],
  ]
  const dc = w3([-88, -40, 84])
  deck.forEach((a, i) => {
    const b = deck[(i + 1) % deck.length], A = w3(a), B2 = w3(b)
    if (i >= 1 && i <= 11) { // the path along the rim
      const f = (p: V3): V3 => { const t = Math.min(0.5, 3.2 / Math.hypot(p[0] - dc[0], p[1] - dc[1])); return [p[0] + (dc[0] - p[0]) * t, p[1] + (dc[1] - p[1]) * t, p[2] + (dc[2] - p[2]) * t] }
      t3(pale, A, B2, f(B2)); t3(pale, A, f(B2), f(A)); t3(grass, f(A), f(B2), dc)
    } else t3(grass, A, B2, dc)
  })
  // The deck's concrete front over the terrace, with the café's glazing in it.
  const front: [P3, number][] = [[[-56.5, -24.5, 70.5], 70.5], [[-79.8, -36.8, 82.4], 77], [[-81.8, -39.5, 83], 77.2], [[-80.9, -45.5, 82.6], 77.4], [[-70.3, -61.2, 78.2], 76.4], [[-82, -68.5, 79.2], 79.2]]
  for (let i = 0; i < front.length - 1; i++) {
    const [a, za] = front[i], [b, zb] = front[i + 1], p = m([a[0], a[1]]), q = m([b[0], b[1]])
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), o: V3 = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l, 0]
    if (i === 4) { o[0] = -o[0]; o[1] = -o[1] }
    const at = (t: number, z: number, d = 0): V3 => [p[0] + (q[0] - p[0]) * t + o[0] * d, p[1] + (q[1] - p[1]) * t + o[1] * d, z]
    const lo = (t: number) => za - 0.3 + (zb - za) * t, hi = (t: number) => a[2] + (b[2] - a[2]) * t
    // Outwards is towards the terrace centre, whichever way the edge runs.
    const s = (tc[0] - p[0]) * o[0] + (tc[1] - p[1]) * o[1] < 0 ? -1 : 1
    face(pale, [at(0, lo(0)), at(1, lo(1)), at(1, hi(1)), at(0, hi(0))], [o[0] * s, o[1] * s, 0])
    if (i === 0 || i === 3) {
      const [t0, t1] = i === 0 ? [0.72, 0.96] : [0.05, 0.42]
      face(win, [at(t0, lo(t0) + 0.5, 0.06 * s), at(t1, lo(t1) + 0.5, 0.06 * s), at(t1, hi(t1) - 1.1, 0.06 * s), at(t0, hi(t0) - 1.1, 0.06 * s)], [o[0] * s, o[1] * s, 0])
    }
  }
  // The retaining wall above the south-east stair, with the planted bank behind it.
  const edgeZ = (x: number) => { const a = m([-51.1, -76.2])[0], b = m([83.9, 9.6])[0]; return 68.2 + ((33.9 - 68.2) * (x - a)) / (b - a) }
  const bank = [[-55, -72.3, 0.6], [-48, -67.6, 3.4], [-38, -60.8, 4.2], [-26, -52.7, 3.6], [-11, -42.6, 2], [4.2, -32.4, 0]].map(([e, n, h]) => [...m([e, n]), h] as P3)
  for (let i = 0; i < bank.length - 1; i++) {
    const [a, b] = [bank[i], bank[i + 1]], z = (p: P3) => edgeZ(p[0])
    face(pale, [[a[0], a[1], z(a) - 1], [b[0], b[1], z(b) - 1], [b[0], b[1], z(b) + b[2]], [a[0], a[1], z(a) + a[2]]], [0, -1, 0])
    const back = (p: P3): V3 => [p[0] + 1, p[1] + 9, z(p) + 0.1]
    t3(grass, [a[0], a[1], z(a) + a[2]], [b[0], b[1], z(b) + b[2]], back(b)); t3(grass, [a[0], a[1], z(a) + a[2]], back(b), back(a))
    if (i === 0) face(grass, [[a[0], a[1], z(a) - 1], [a[0], a[1], z(a) + a[2]], back(a)], [-1, 0, 0])
  }
  // Shade the ground as one smooth surface.
  const sum = new Map<string, V3>(), key = (p: V3) => p.map((x) => Math.round(x * 50)).join()
  for (const [, a, b, c] of tris) {
    const g = cross(sub(b, a), sub(c, a))
    for (const p of [a, b, c]) { const s = sum.get(key(p)) ?? [0, 0, 0]; sum.set(key(p), [s[0] + g[0], s[1] + g[1], s[2] + g[2]]) }
  }
  const nrm = (p: V3): V3 => { const s = sum.get(key(p))!, l = Math.hypot(...s); return [s[0] / l, s[1] / l, s[2] / l] }
  for (const [p, a, b, c] of tris) p.tri(a, b, c, undefined, undefined, undefined, [nrm(a), nrm(b), nrm(c)])

  // ---------------------------------------------------------------- on the roof
  // The two walled plant decks in the slope ("Solvæggen" is the upper one).
  for (const [pts, z] of [
    [[[-13.1, 5.5], [-11.4, 9.3], [-12.4, 11.6], [-16.1, 11.4], [-23.9, 9.1], [-27.5, 5.2], [-30.7, -2.8], [-28.8, -6.7], [-26.4, -7.3], [-17.8, -3.4]], 63],
    [[[0, -29.9], [-3.4, -22.7], [-11.5, -29.2], [-9.6, -32.5]], 60.4],
  ] as [XY[], number][]) {
    let r = pts.map(m)
    if (r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) < 0) r = r.reverse()
    const c: XY = [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length]
    const inner = r.map(([x, y]) => [x + (c[0] - x) * 0.12, y + (c[1] - y) * 0.12] as XY)
    pale.loft([up(r, z - 13), up(r, z), up(inner, z), up(inner, z - 1.2)])
    dark.cap(up(inner, z - 1.2), true)
  }
  const box = (p: Part, e: number, n: number, lx: number, ly: number, z0: number, z1: number, turn = 0) => {
    const [x, y] = m([e, n]), c = Math.cos(turn), s = Math.sin(turn)
    const r = ([[-lx, -ly], [lx, -ly], [lx, ly], [-lx, ly]] as XY[]).map(([a, b]) => [x + (a * c - b * s) / 2, y + (a * s + b * c) / 2] as XY)
    p.loft([up(r, z0), up(r, z1)]); p.cap(up(r, z1), true)
  }
  box(pale, -88.6, -28.2, 8.5, 3.2, 81, 86.8, -0.08) // lift head on the west rim
  box(pale, 82.4, 22.1, 5, 3, 29, 34.8)
  if (detail) {
    box(dark, 40.5, 45.2, 5, 3, 29, 36)
    // The button lift: three pylons with cross-arms, and a wheel at each end.
    for (const [e, n, z] of [[-27, -51.5, 61], [8, -29.6, 53.5], [60, 2.9, 38.5]] as P3[]) {
      box(dark, e, n, 0.7, 0.7, z - 3, z + 8); box(dark, e, n, 0.7, 4, z + 7.6, z + 8.3)
      for (const s of [-1.6, 1.6]) box(dark, e - s * 0.536, n + s * 0.844, 2.4, 0.5, z + 8.2, z + 8.7)
    }
    for (const [e, n, z] of [[90, 21.8, 31], [-49.8, -65.9, 67.5]] as P3[]) {
      box(dark, e, n, 0.9, 0.9, z - 3, z + 3.4); turned(dark, ...m([e, n]), [[z + 3.4, 0.3], [z + 3.4, 1.9], [z + 3.9, 1.9], [z + 3.9, 0.3]], 10)
    }
  }

  // ---------------------------------------------------------------- climbing wall
  {
    const u0 = R.u[10], u1 = R.u[12] + 1.2, at = (u: number, z: number, d: number) => R.at(R.seg(u), u, z, d)
    // Height, how far the folded left edge stands out, and where the fold runs.
    const rows: [number, number, number, number][] = [
      [2.4, 1.2, 0.45, 1.6], [12, 1.2, 0.7, 4], [22, 1.2, 0.2, 2], [25, 3.2, 0.4, 2.4], [38, 1.2, 0.65, 4.2], [44, 1.2, 0.15, 1.8], [47, 3.4, 0.35, 2.6], [59, 1.4, 0.7, 4.4], [66, 2.6, 0.3, 2], [76, 1.2, 0.65, 3.4], [85.2, 1.2, 0.5, 1.6],
    ]
    const ring = rows.map(([z, d, f, g]) => {
      const lip = Math.min(z, 85.2)
      return [at(u0, lip - (z > 80 ? 2.4 : 0), 0), at(u0, lip - (z > 80 ? 2.4 : 0), d), at(u0 + (u1 - u0) * f, lip - (z > 80 ? 1.2 : 0), g), at(u1, lip, 1.2), at(u1, lip, 0)]
    })
    const o: V3 = [R.n[11][0], R.n[11][1], 0]
    for (let r = 0; r < ring.length - 1; r++) for (let c = 0; c < 4; c++) {
      const [a, b, d, e] = [ring[r][c], ring[r][c + 1], ring[r + 1][c + 1], ring[r + 1][c]]
      const side: V3 = c === 0 ? [R.at(10, u0, 0)[0] - R.at(10, u0 + 1, 0)[0], R.at(10, u0, 0)[1] - R.at(10, u0 + 1, 0)[1], 0] : c === 3 ? [R.at(12, u1, 0)[0] - R.at(12, u1 - 1, 0)[0], R.at(12, u1, 0)[1] - R.at(12, u1 - 1, 0)[1], 0] : o
      if ((r + c) % 2) { face(pale, [a, b, d], side); face(pale, [a, d, e], side) } else { face(pale, [a, b, e], side); face(pale, [b, d, e], side) }
    }
    const l = ring[ring.length - 1], f = ring[0]
    face(pale, l, [0, 0, 1]); face(pale, f, [0, 0, -1])
  }

  // ---------------------------------------------------------------- chimney
  {
    const [x, y] = m([-97.9, -51.8]), n = detail ? 24 : 14
    turned(pale, x, y, [[53, 3.75], [112, 3.75], [121, 3.75]], n, true)
    dark.cap(up(ngon(x, y, 3.75, n), 53), false); dark.cap(up(ngon(x, y, 3.75, n), 121), true)
    for (const a of [0.4, 2.5, 4.6]) {
      const fx = x + 1.7 * Math.cos(a), fy = y + 1.7 * Math.sin(a)
      turned(dark, fx, fy, [[121, 1.2], [124, 1.2]], detail ? 12 : 6, true); dark.cap(up(ngon(fx, fy, 1.2, detail ? 12 : 6), 124), true)
    }
    if (detail) for (const z of [60, 76]) box(dark, -95.6, -50.7, 5, 1.2, z, z + 1)
  }

  // ---------------------------------------------------------------- doors
  const at0 = R.u[23] // the yard side, measured from its west end
  const panel = (p: Part, u: number, w: number, z0: number, z1: number, d = 0.08) => {
    for (let i = R.seg(u + 0.01); i < N - 1 && R.u[i] < u + w; i++) {
      const a = Math.max(u, R.u[i]), b = Math.min(u + w, R.u[i + 1])
      face(p, [R.at(i, a, z0, d), R.at(i, b, z0, d), R.at(i, b, z1, d), R.at(i, a, z1, d)], R.out(i))
    }
  }
  for (const [u, w, z] of [[-5, 7, 8], [7, 4, 7.4], [11.6, 4.8, 7.2], [17, 4.6, 6.8], [22, 4.6, 6.6], [31, 5, 7.6]]) panel(dark, at0 + u, w, 0.2, z)
  panel(dark, at0 + 97, 8, 0.2, 6.5)
  for (const [u, w] of [[157.6, 4.6], [164.6, 4.6]]) panel(dark, at0 + u, w, 5.4, 10) // tipping-hall gates at the head of the lorry ramp
  if (detail) panel(win, at0 + 47, 12, 22.6, 25.2)
  const ne = R.u[31]
  panel(dark, ne + 4, 6, 0.4, 4); panel(dark, ne + 31, 8, 0.4, 3.6)
  panel(win, R.u[11] - 1, 7, 0.1, 2.5, 0.1) // the entrance under the climbing wall

  // y = 0 at the foot.
  for (const p of [alu, win, turf, grass, pale, dark]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT
  return [
    { part: alu, material: finish('aluminium', 0xb4b5b2) },
    { part: win, material: PALETTE.window },
    { part: turf, material: finish('ski-turf', 0x6ba181) },
    { part: grass, material: finish('grass', 0x93a673) },
    { part: pale, material: { ...finish('concrete', 0xd3d4d0), floodlight: ([, , z]: V3) => (z > 112 ? Math.min(1, (z - 112) / 8) * 0.9 : 0) } },
    { part: dark, material: finish('steel-grey', 0x7b848a) },
  ]
}

const extras = { title: 'CopenHill (Amager Bakke), Copenhagen', generator: 'generators/copenhagen-copenhill.ts' }
if (import.meta.main) {
  ship('copenhagen-copenhill', 'copenhagen-copenhill', build(false), extras, 6500, 250_000)
  ship('copenhagen-copenhill', 'copenhagen-copenhill.detail', build(true), extras, 40_000, 1_500_000)
}
