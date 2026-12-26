/**
 * McCormick Field (1924, rebuilt in concrete and brick 1991-92), home of the
 * Asheville Tourists, 30 Buchanan Place, Asheville, North Carolina; renamed
 * HomeTrust Park on 14 April 2026 — original procedural geometry, CC0-1.0.
 * bun generators/avl-mccormick-field.ts writes models/avl-mccormick-field.glb
 * (low) and .detail.glb (detail) from one builder. Uses `rake`, `mast`,
 * `railing` and `writeLod` from clt-stadium-kit.ts.
 *
 * STATE MODELLED: May 2022, the latest that open photos show.
 * The ballpark was renovated between September 2024 and April 2026 ($38.5
 * million, EwingCole; reopened 21 April 2026): a wider entry plaza in place of
 * the old entrance arch, a bigger ticket office and team store, a new home
 * clubhouse, a club lounge, a new videoboard, new bullpens. The seating bowl,
 * its canopy and the 36 ft right-field wall are still described by the club
 * and the architect afterwards. No open photo shows any of the new parts, so
 * none is modelled; the arch, known to be demolished, is left out.
 *   https://www.milb.com/asheville/news/asheville-tourists-announce-ballpark-renaming-to-hometrust-park
 *   https://www.bpr.org/growth-development/2026-04-22/new-season-big-changes-at-the-asheville-tourists-newly-named-hometrust-park
 *   https://www.ewingcole.com/project/hometrust-park-renovations-upgrades/
 *   https://publicinput.com/l83420 (City of Asheville project page)
 *   https://en.wikipedia.org/wiki/HomeTrust_Park (dimensions, 36 ft wall)
 *
 * Map frame: x east, y north, z up, metres. Anchor -82.54911 35.58744, bearing
 * 0. Home plate is at the north-west; right field is south, left field east.
 * z in this code = NAVD88 - 631; `writeLod` drops all but the feet by 3.2.
 *
 * Elevation 0, not a sunken bowl: the field (640.4 m) lies about 2.3 m ABOVE
 * the concourse and entrance on its west side (638.1), and 6 m above the lane
 * below the brick retaining wall, where y = 0 is. The hill rises round the
 * other sides. The map's terrain already shows the field level, so no grass,
 * dirt, track or bank is modelled.
 *
 * Identity, in order: the sweeping light-blue canopy on curved concrete ribs
 * round home plate; the towering right-field wall and scoreboard; the red
 * brick grandstand with its piers; navy seats; six light towers; the
 * steep-roofed ticket building.
 *
 * Evidence
 * - OSM: way/916265044 (grandstand) and way/1336835858 (ticket building). The
 *   stadium outline way/582688822 is the whole site, not a building, so it is
 *   not in `replaces`.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017), 0.5 m, moved (-0.8, +1.3)
 *   onto OSM. MEASURED: canopy 17.0 to 20.5, stand back 16.1, front row 10.1,
 *   field 9.1-9.5, right-field wall 20.0 (10.9 m, the published 36 ft),
 *   scoreboard 22, other walls 14-14.8, light towers 34-40, ticket building
 *   10.1-15.6, left-field clubhouse 13.1.
 * - USGS NAIP orthophoto: canopy edge, seat blocks, dugouts, blue pavilions.
 * - Photos (Wikimedia Commons; links in the catalog entry): WillThomas, CC BY
 *   4.0, "Downtown Asheville North Carolina aerial panorama at sunset with
 *   McCormick Field" (18 May 2022), the canopy, brick back, sheds and wall
 *   from the west; Mike Kalasnik, CC BY-SA 2.0, "McCormick Field Asheville,
 *   NC" (2014), the ribs, seats, press box, wall and scoreboard from the
 *   first-base side; Baseball Bugs, public domain (2010), "McCormick Field
 *   entrance", "... from Memorial Stadium", "... light tower".
 *
 * ESTIMATED: the ribs' curve (from the 2014 photo), the south-west pavilion's
 * height, the press box. The advertisements are plain panels. Doubts: the back
 * of the third-base stand and the outside of the outfield wall are
 * unphotographed; what the renovation changed is not shown.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, endWall, mast, mix, panel, prism, quad, railing, rake, wall, writeLod, type Pair, type XY } from './clt-stadium-kit'

const SHIFT = -3.2
type Sec = { f: XY; m: XY; b: XY; o?: XY; i?: XY } // front row, cross aisle, back wall; canopy's outer and inner edge
const SEC: Sec[] = [
  { f: [-72.3, -19.7], m: [-78.3, -19.3], b: [-88.6, -18.6] },
  { f: [-71.5, -9.3], m: [-78, -9], b: [-88.3, -8.6] },
  { f: [-70.6, 0.7], m: [-77.9, 1], b: [-88, 1] },
  { f: [-69.7, 10], m: [-77.7, 10.2], b: [-88.2, 10.5], o: [-93.9, 10.8], i: [-77.6, 10] },
  { f: [-68.6, 20.5], m: [-77.2, 20.8], b: [-87.8, 21.4], o: [-93.4, 21.9], i: [-77.3, 20] },
  { f: [-67.3, 27.5], m: [-76.1, 29.2], b: [-87.1, 31], o: [-92.8, 32.3], i: [-76.3, 28.8] },
  { f: [-65.2, 33.3], m: [-72.8, 37.2], b: [-83.2, 41.4], o: [-88.5, 43.9], i: [-73.2, 37] },
  { f: [-62, 37.6], m: [-67, 43.2], b: [-76, 50.2], o: [-80.4, 54.1], i: [-67.2, 43.4] },
  { f: [-57.5, 40], m: [-60.2, 46.9], b: [-66.9, 56.2], o: [-70.5, 61], i: [-60.2, 47.2] },
  { f: [-52.5, 41], m: [-53, 48.4], b: [-56.7, 59.4], o: [-58.4, 65], i: [-53, 48.8] },
  { f: [-47.5, 40.2], m: [-46, 47.9], b: [-46.2, 59.4], o: [-46.3, 65.1], i: [-46, 48.4] },
  { f: [-40, 38.3], m: [-38, 46], b: [-36.2, 56.2], o: [-34.8, 62.4], i: [-37.8, 46.7] },
  { f: [-29, 35.5], m: [-27.2, 43], b: [-25, 52.6] },
  { f: [-18.1, 32.8], m: [-16.4, 39.8], b: [-14, 49.1] },
]
const ROW1 = 10.1, AISLE = 11.2, BACK = 15.6, WALL = 16.3
/** The outfield wall, from the right-field corner round to left. */
const OUT: XY[] = [[-74.6, -60.4], [-70.8, -64.4], [-64, -66.8], [-57.4, -69.2], [-50.4, -70.3], [-43.5, -70.5], [-37, -70.6], [-24.5, -71.3], [-12, -71.4], [-4, -71.4], [5, -71.2], [15.4, -70], [20.7, -68.3], [25.6, -65.7], [30.3, -62.7], [33.7, -58.2], [36.3, -53.2], [38.8, -48.4], [40.7, -43.5], [43.1, -38.8], [44.6, -33.9], [46.7, -29.1], [47.8, -24], [49.2, -19], [49.8, -13.7], [49.5, -8.4], [48.3, -3.3], [46.7, 1.7], [46.1, 7], [44.5, 12.1]]

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), blue = new Part(), navy = new Part(), roof = new Part(), lamp = new Part()
  const canopy = SEC.filter((s): s is Required<Sec> => !!s.o)
  const n2 = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  const v = (p: XY, z: number): V3 => [p[0], p[1], z]

  // --- the bowl --------------------------------------------------------------
  const lower: Pair[] = SEC.map((s) => ({ f: s.f, b: s.m })), upper: Pair[] = SEC.map((s) => ({ f: mix(s.m, s.b, 0.1), b: mix(s.m, s.b, 0.96) }))
  const inner = (i: number) => i > 0 && i < SEC.length - 1 // stairs between sections, none over the end walls
  rake(lower, ROW1, () => AISLE, () => navy, detail ? 6 : 0, stone, inner, 1.2)
  rake(upper, AISLE + 0.5, () => BACK, () => navy, detail ? 11 : 0, stone, inner, 1.3, () => stone)
  const line = (k: (s: Sec) => XY) => SEC.map(k)
  const deck = (a: XY[], b: XY[], z: number, p: Part) => { for (let i = 0; i < a.length - 1; i++) quad(p, [v(a[i], z), v(a[i + 1], z), v(b[i + 1], z), v(b[i], z)], [0, 0, 1]) }
  deck(line((s) => s.m), upper.map((p) => p.f), AISLE, stone) // the cross aisle, and the upper tier's kerb
  wall(brick, upper.map((p) => p.f), AISLE, () => AISLE + 0.5, 1)
  // the front parapet, set off the first row
  const lip = SEC.map((s) => mix(s.f, s.m, -0.12))
  deck(lip, line((s) => s.f), ROW1, stone)
  const lipIn = SEC.map((s) => mix(s.f, s.m, -0.06))
  wall(brick, lip, 0, () => ROW1 + 0.55, 1); wall(brick, lipIn, ROW1, () => ROW1 + 0.55, -1); deck(lip, lipIn, ROW1 + 0.55, brick)
  // the back wall with its coping, and the ends
  const back = line((s) => s.b), backIn = SEC.map((s) => mix(s.b, s.m, 0.04))
  wall(brick, back, 0, () => WALL - 0.3, -1); wall(blue, back, WALL - 0.3, () => WALL, -1)
  wall(brick, backIn, BACK, () => WALL, 1); deck(backIn, back, WALL, blue)
  if (detail) for (let i = 0; i < 3; i++) panel(stone, SEC[i + 1].b, SEC[i].b, 0.8, 9.2, 14.9, 15.15)
  for (const [i, h] of [[0, [0, -1, 0]], [SEC.length - 1, [1, 0, 0]]] as [number, V3][]) {
    const s = SEC[i], a = mix(s.f, s.m, -0.12), K = (p: XY, z: number) => v(p, z)
    endWall(brick, { f: a, b: s.m }, 0, ROW1 + 0.55, AISLE + 0.6, h)
    quad(brick, [K(s.m, 0), K(s.b, 0), K(s.b, WALL), K(s.m, AISLE + 0.6)], h)
    // the end wall's raked coping and inner face
    const u = n2(i ? SEC[i].b : SEC[1].b, i ? SEC[i - 1].b : SEC[0].b), t = i ? 0.35 : -0.35, I = (p: XY): XY => [p[0] + u[0] * t, p[1] + u[1] * t]
    for (const [p, q, zp, zq] of [[a, s.m, ROW1 + 0.55, AISLE + 0.6], [s.m, s.b, AISLE + 0.6, WALL]] as [XY, XY, number, number][]) {
      quad(stone, [K(p, zp), K(q, zq), K(I(q), zq), K(I(p), zp)], [0, 0, 1])
      quad(brick, [K(I(p), zp - 1.2), K(I(q), zq - 1.2), K(I(q), zq), K(I(p), zp)], [-h[0], -h[1], 0])
    }
  }
  // brick piers up the open back, doors, and the arched way in under the canopy
  const pier = (c: XY, d: XY, w: number, dep: number, z1: number, capPart: Part) => {
    const s: XY = [-d[1], d[0]], P = (a: number, b: number): XY => [c[0] + s[0] * a + d[0] * b, c[1] + s[1] * a + d[1] * b]
    prism([P(-w, -dep), P(w, -dep), P(w, dep), P(-w, dep)], 0, z1, brick, capPart)
  }
  SEC.forEach((s, i) => {
    const d = n2(s.m, s.b)
    if (!s.o) { pier([s.b[0] + d[0] * 0.3, s.b[1] + d[1] * 0.3], d, 0.6, 0.45, WALL - 1.6, stone); if (detail) { const c: XY = [s.b[0] + d[0] * 0.3, s.b[1] + d[1] * 0.3]; prism([[c[0] - 0.07, c[1] - 0.07], [c[0] + 0.07, c[1] - 0.07], [c[0] + 0.07, c[1] + 0.07], [c[0] - 0.07, c[1] + 0.07]], WALL - 1.6, WALL + 5, stone, stone) } }
    if (i < SEC.length - 1) {
      const t = SEC[i + 1], L = Math.hypot(t.b[0] - s.b[0], t.b[1] - s.b[1])
      if (i === 4 || i === 8) panel(navy, t.b, s.b, L / 2 - 1.7, L / 2 + 1.7, 7.1, 12.2, 0.05, true)
      else { panel(navy, t.b, s.b, L * 0.25, L * 0.25 + 1.5, 7.1, 9.5); if (detail) panel(stone, t.b, s.b, L * 0.55, L * 0.55 + 2.4, 9.2, 10.8) }
    }
  })
  // signs along the open back wall
  if (detail) for (const i of [0, 1, 2, 11, 12]) {
    const a = SEC[i + 1].b, b = SEC[i].b, u = n2(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [u[1], -u[0]]
    const P = (s: number, o: number): XY => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o]
    prism([P(L * 0.25, -0.35), P(L * 0.25, -0.2), P(L * 0.72, -0.2), P(L * 0.72, -0.35)].reverse(), WALL, WALL + 1.3, navy, navy)
  }

  // --- the canopy ------------------------------------------------------------
  const rz = (t: number) => (t < 0.28 ? 17 + (t / 0.28) * 1.6 : 18.6 + ((t - 0.28) / 0.72) * 1.9), TH = 0.45
  for (let i = 0; i < canopy.length - 1; i++) {
    const A = canopy[i], B = canopy[i + 1], P = (s: Required<Sec>, t: number, d = 0) => v(mix(s.o, s.i, t), rz(t) + d)
    const out: V3 = [A.o[0] - A.i[0], A.o[1] - A.i[1], 0]
    for (const [a, b] of [[0, 0.28], [0.28, 1]]) {
      quad(blue, [P(A, a), P(B, a), P(B, b), P(A, b)], [0, 0, 1])
      quad(stone, [P(A, a, -TH), P(B, a, -TH), P(B, b, -TH), P(A, b, -TH)], [0, 0, -1])
    }
    quad(blue, [P(A, 0), P(B, 0), P(B, 0, -TH), P(A, 0, -TH)], out)
    quad(blue, [P(A, 1), P(B, 1), P(B, 1, -TH), P(A, 1, -TH)], [-out[0], -out[1], 0])
    if (detail) { // standing seams, every 1.6 m or so, and purlins under
      const L = Math.hypot(B.o[0] - A.o[0], B.o[1] - A.o[1]), k = Math.max(3, Math.round(L / 1.6))
      for (let j = 0; j < k; j++) {
        const M = { o: mix(A.o, B.o, j / k), i: mix(A.i, B.i, j / k) } as Required<Sec>, u = n2(A.o, B.o), w = 0.07
        const Q = (t: number, s: number, h: number): V3 => { const p = P(M, t, h); return [p[0] + u[0] * s, p[1] + u[1] * s, p[2]] }
        for (const [a, b] of [[0, 0.28], [0.28, 1]]) {
          quad(blue, [Q(a, -w, 0), Q(a, 0, 0.13), Q(b, 0, 0.13), Q(b, -w, 0)], [-u[0], -u[1], 1])
          quad(blue, [Q(a, w, 0), Q(a, 0, 0.13), Q(b, 0, 0.13), Q(b, w, 0)], [u[0], u[1], 1])
        }
      }
      for (const t of [0.45, 0.6, 0.75, 0.9]) {
        const a = P(A, t, -TH), b = P(B, t, -TH), a1 = P(A, t + 0.015, -TH), b1 = P(B, t + 0.015, -TH), dn = (p: V3): V3 => [p[0], p[1], p[2] - 0.25]
        quad(stone, [dn(a), dn(b), dn(b1), dn(a1)], [0, 0, -1]); quad(stone, [a, b, dn(b), dn(a)], out); quad(stone, [a1, b1, dn(b1), dn(a1)], [-out[0], -out[1], 0])
      }
    }
  }
  canopy.forEach((s, i) => {
    const D = Math.hypot(s.i[0] - s.o[0], s.i[1] - s.o[1]), d = n2(s.o, s.i), n: XY = [-d[1], d[0]], w = 0.3
    const end = i === 0 || i === canopy.length - 1
    // the slab's open ends
    if (end) for (const [a, b] of [[0, 0.28], [0.28, 1]]) quad(blue, [v(mix(s.o, s.i, a), rz(a) - TH), v(mix(s.o, s.i, b), rz(b) - TH), v(mix(s.o, s.i, b), rz(b)), v(mix(s.o, s.i, a), rz(a))], i ? [1, 0.2, 0] : [0, -1, 0])
    // the rib: up the back wall, curving out to a thin tip over the seats
    const t0 = Math.hypot(s.b[0] - s.o[0], s.b[1] - s.o[1]) / D
    const low: [number, number][] = [[0.03, 16.1], [t0 - 0.03, 16.1], [t0 - 0.02, 12.6], [t0 + 0.04, 12.6], [t0 + 0.08, 14.6], [t0 + 0.15, 16.3], [t0 + 0.25, 17.3], [t0 + 0.4, 18.3], [0.98, rz(0.98) - TH - 0.25]]
    const S = (t: number, z: number, o: number): V3 => [s.o[0] + d[0] * D * t + n[0] * o, s.o[1] + d[1] * D * t + n[1] * o, z]
    for (let k = 0; k < low.length - 1; k++) {
      const [ta, za] = low[k], [tb, zb] = low[k + 1], top = (t: number) => rz(t) - TH + 0.02
      if (Math.abs(tb - ta) > 1e-6) for (const o of [-w, w]) quad(stone, [S(ta, za, o), S(tb, zb, o), S(tb, top(tb), o), S(ta, top(ta), o)], [n[0] * o, n[1] * o, 0])
      const nx = zb - za, nz = -(tb - ta) * D // the underside's normal in the rib's plane
      quad(stone, [S(ta, za, -w), S(tb, zb, -w), S(tb, zb, w), S(ta, za, w)], [d[0] * nx, d[1] * nx, nz])
    }
    quad(stone, [S(0.98, low[8][1], -w), S(0.98, low[8][1], w), S(0.98, rz(0.98) - TH, w), S(0.98, rz(0.98) - TH, -w)], [d[0], d[1], 0])
    quad(stone, [S(0.03, 16.1, -w), S(0.03, 16.1, w), S(0.03, rz(0.03) - TH, w), S(0.03, rz(0.03) - TH, -w)], [-d[0], -d[1], 0])
    // the brick column at the eave, with its concrete head
    const c: XY = [s.o[0] + d[0] * 0.95, s.o[1] + d[1] * 0.95]
    pier(c, d, 0.5, 0.5, 15.2, stone)
    const P = (a: number, b: number): XY => [c[0] + n[0] * a + d[0] * b, c[1] + n[1] * a + d[1] * b]
    prism([P(-0.38, 0.38), P(-0.38, -0.38), P(0.38, -0.38), P(0.38, 0.38)], 15.2, 16.75, stone, null)
  })
  { // the press box, at the top of the seats behind home plate
    const A = SEC[7], B = SEC[8], p = (t: number, k: number): XY => mix(mix(A.b, B.b, t), mix(A.m, B.m, t), k)
    const r: XY[] = [p(0.08, 0.05), p(0.08, 0.36), p(1.0, 0.36), p(1.0, 0.05)]
    prism(r, 13, 16.4, stone, stone)
    const L = Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1])
    if (detail) for (let i = 0; i < 5; i++) panel(navy, r[1], r[2], 0.4 + ((L - 0.8) * i) / 5 + 0.12, 0.4 + ((L - 0.8) * (i + 1)) / 5 - 0.12, 14.5, 15.9)
    else panel(navy, r[1], r[2], 0.5, L - 0.5, 14.5, 15.9)
  }
  // dugouts: blue roofs in front of the parapet
  for (const [a, b, s] of [[[-69.6, 2], [-68.6, 18], 1], [[-41, 38.9], [-24, 34.6], 1]] as [XY, XY, number][]) {
    const u = n2(a, b), n: XY = [u[1] * s, -u[0] * s], P = (p: XY, o: number): XY => [p[0] + n[0] * o, p[1] + n[1] * o]
    prism([P(a, 2.4), P(b, 2.4), P(b, -0.2), P(a, -0.2)], 0, 10.2, stone, null)
    prism([P(a, 2.7), P(b, 2.7), P(b, -0.3), P(a, -0.3)], 10.2, 10.85, blue, blue)
    const f0 = P(a, 2.4), f1 = P(b, 2.4), L = Math.hypot(f1[0] - f0[0], f1[1] - f0[1]) // the dark opening
    panel(navy, f0, f1, 0.4, L - 0.4, 9.45, 10.15)
  }
  if (detail) railing(blue, upper.map((p) => p.f), () => AISLE + 0.4, 5, 0.9)

  // --- the outfield wall ------------------------------------------------------
  const thick = (a: XY, b: XY, z0: number, z1: number, p: Part, top = p, o0 = -0.5, o1 = 0) => { // o along the field side
    const u = n2(a, b), n: XY = [-u[1], u[0]], P = (q: XY, o: number): XY => [q[0] + n[0] * o, q[1] + n[1] * o]
    prism([P(a, o0), P(b, o0), P(b, o1), P(a, o1)], z0, z1, p, top)
    if (z0 > 0) quad(p, [v(P(a, o0), z0), v(P(b, o0), z0), v(P(b, o1), z0), v(P(a, o1), z0)], [0, 0, -1])
  }
  /** A board on the wall's field side. */
  const board = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number) => panel(p, b, a, s0, s1, z0, z1, 0.06)
  OUT.slice(0, -1).forEach((a, i) => {
    const b = OUT[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (i < 6) thick(a, b, 0, 20, blue) // the 36 ft wall
    else thick(a, b, 0, i < 8 ? 14.6 : i === 8 ? 15.4 : 14.2, i >= 9 && i <= 12 ? navy : blue)
    if (i >= 6 && !(i >= 9 && i <= 12)) { // the advertising boards, muted
      const k = Math.max(1, Math.round(L / 5.5)), c = [navy, stone, brick, stone, navy, roof]
      for (let j = 0; j < k; j++) board(c[(i + j) % c.length], a, b, (L * j) / k + 0.25, (L * (j + 1)) / k - 0.25, 9.9, 13.6)
    }
  })
  { // big boards on the tall wall: the wide pale one, and those either side
    board(stone, OUT[2], OUT[3], 0.3, 6.8, 10.6, 19.2)
    board(stone, OUT[3], OUT[4], 0.2, 6.9, 10.6, 19.2)
    if (detail) { panel(brick, OUT[4], OUT[3], 0.8, 6.9, 14, 17.4, 0.12); panel(brick, OUT[3], OUT[2], 0.3, 5.6, 14, 17.4, 0.12) }
    board(stone, OUT[4], OUT[5], 0.6, 6.4, 14.2, 19.4); board(navy, OUT[4], OUT[5], 0.6, 6.4, 10, 13.4)
    board(stone, OUT[1], OUT[2], 1.2, 5.6, 15.2, 19.4); board(brick, OUT[1], OUT[2], 1.2, 5.6, 10, 14.6)
    // the scoreboard, standing over the wall
    const a: XY = [-36.6, -71.6], b: XY = [-12.4, -72.4], L = 24.2
    thick(a, b, 14.6, 22, navy)
    for (const s of [2, 8.7, 15.4, 22]) { const p = mix(a, b, s / L); block(roof, p[0] - 0.2, p[1] - 0.3, p[0] + 0.2, p[1] + 0.1, 0, 14.6) }
    // s runs from the centre-field end
    board(blue, a, b, 0.3, 23.9, 20.4, 21.8)
    board(roof, a, b, 6, 16.4, 16.9, 20)
    board(stone, a, b, 0.5, 5.4, 16.9, 20); board(stone, a, b, 17, 23.7, 16.9, 20)
    board(brick, a, b, 0.5, 9, 14.9, 16.6); board(stone, a, b, 9.5, 23.7, 14.9, 16.6)
    if (detail) for (const z of [17.5, 18.5]) for (let i = 0; i < 9; i++) panel(stone, b, a, 7 + i * 1, 7.55 + i * 1, z, z + 0.6, 0.1)
  }
  { // two boards on posts behind the wall in centre and left-centre
    for (const [a, b, z0, z1] of [[[36.4, -61.2], [42, -51.5], 15, 17.4], [[49, -34], [50.8, -29], 16, 21.4]] as [XY, XY, number, number][]) {
      thick(a, b, z0, z1, navy); for (const t of [0.15, 0.85]) { const p = mix(a, b, t); block(roof, p[0] - 0.15, p[1] - 0.15, p[0] + 0.15, p[1] + 0.15, 0, z0) }
    }
  }
  // foul poles, and the low walls down the lines
  for (const [p, z] of [[[-65.2, -66], 25], [[46, 6.6], 22]] as [XY, number][]) block(stone, p[0] - 0.18, p[1] - 0.18, p[0] + 0.18, p[1] + 0.18, 0, z)
  thick([-16.4, 32.4], [36.6, 21.6], 0, 10.5, brick, stone, -0.4, 0.0); thick([-76.4, -21], [-76, -56.6], 0, 10.4, brick, stone, 0, 0.4)

  // --- the other buildings ------------------------------------------------------
  { // the ticket building: steep dark roofs over cream and brick
    const X0 = -94, X1 = -83, Y0 = -41.6, Y1 = -30.8, R = 15.6, rx = -88.3, W = 11.2, E = 13.4
    prism([[X0 + 0.6, Y0], [X1, Y0], [X1, Y1], [X0 + 0.6, Y1]], 0, 11.2, brick, null)
    for (const [y, s] of [[Y0, -1], [Y1, 1]]) quad(stone, [[X0 + 0.6, y, 11.2], [X1, y, 11.2], [X1, y, E], [rx, y, R - 0.1]], [0, s, 0])
    quad(stone, [[X1, Y0, 11.2], [X1, Y1, 11.2], [X1, Y1, E], [X1, Y0, E]], [1, 0, 0])
    const slab = (a: V3, b: V3, c: V3, d: V3, hint: V3) => { // a roof plane with its thickness, eave a-b
      const dn = (p: V3): V3 => [p[0], p[1], p[2] - 0.3]
      quad(roof, [a, b, c, d], [hint[0], hint[1], 2]); quad(blue, [dn(a), dn(b), dn(c), dn(d)], [-hint[0], -hint[1], -2])
      quad(blue, [a, b, dn(b), dn(a)], hint)
      const s: V3 = [b[0] - a[0], b[1] - a[1], 0]
      quad(blue, [b, c, dn(c), dn(b)], s); quad(blue, [a, d, dn(d), dn(a)], [-s[0], -s[1], 0])
    }
    slab([X0 - 0.3, Y1 + 0.5, W - 0.1], [X0 - 0.3, Y0 - 0.5, W - 0.1], [rx, Y0 - 0.5, R], [rx, Y1 + 0.5, R], [-1, 0, 0])
    slab([X1 + 0.3, Y0 - 0.5, E], [X1 + 0.3, Y1 + 0.5, E], [rx, Y1 + 0.5, R], [rx, Y0 - 0.5, R], [1, 0, 0])
    // the wing towards the street, its gable facing west
    const G = -98.9, ry = -36.2, g0 = -40.3, g1 = -32.2, T = 14.8, V = 12.2
    prism([[G, g0], [X0 + 0.6, g0], [X0 + 0.6, g1], [G, g1]], 0, 10.4, brick, null)
    for (const [y, s] of [[g0, -1], [g1, 1]]) quad(stone, [[G, y, 10.4], [-90, y, 10.4], [-90, y, V], [G, y, V]], [0, s, 0])
    quad(stone, [[G, g0, 10.4], [G, g1, 10.4], [G, g1, V], [G, g0, V]], [-1, 0, 0]); quad(stone, [[G, g0, V], [G, g1, V], [G, ry, T - 0.1], [G, ry, T - 0.1]], [-1, 0, 0])
    slab([G - 0.5, g0 - 0.5, V - 0.2], [rx, g0 - 0.5, V - 0.2], [rx, ry, T], [G - 0.5, ry, T], [0, -1, 0])
    slab([rx, g1 + 0.5, V - 0.2], [G - 0.5, g1 + 0.5, V - 0.2], [G - 0.5, ry, T], [rx, ry, T], [0, 1, 0])
    panel(navy, [G, g1], [G, g0], 2.6, 5.5, 11, 12.6); panel(navy, [G, g1], [G, g0], 1.2, 3.2, 7.4, 9.6); panel(navy, [G, g1], [G, g0], 4.9, 6.9, 7.4, 9.6)
    // the ticket windows' lean-to on the north, and the terrace roof over the field side
    prism([[X0 + 0.8, Y1], [X1, Y1], [X1, -26.6], [X0 + 0.8, -26.6]], 0, 9.8, brick, null)
    slab([X1, -26.0, 10.1], [X0 - 0.1, -26.0, 10.1], [X0 - 0.1, Y1 + 0.1, 11.4], [X1, Y1 + 0.1, 11.4], [0, 1, 0])
    for (const x of [X0 + 0.8, X1]) quad(stone, [[x, Y1, 9.8], [x, -26.6, 9.8], [x, -26.6, 9.95], [x, Y1, 11.1]], [x === X1 ? 1 : -1, 0, 0])
    for (let i = 0; i < 3; i++) panel(navy, [X1, -26.6], [X0 + 0.8, -26.6], 1 + i * 3.1, 3 + i * 3.1, 7.6, 9.4)
    prism([[X1, Y0], [-79.4, Y0], [-79.4, -27.2], [X1, -27.2]], 0, 13.1, stone, null)
    prism([[X1, Y0 - 0.4], [-78.6, Y0 - 0.4], [-78.6, -26.8], [X1, -26.8]], 13.1, 13.5, blue, blue)
    quad(blue, [[X1, Y0 - 0.4, 13.1], [-78.6, Y0 - 0.4, 13.1], [-78.6, -26.8, 13.1], [X1, -26.8, 13.1]], [0, 0, -1])
    for (let i = 0; i < (detail ? 4 : 1); i++) { const w = detail ? 3.2 : 13; panel(navy, [-79.4, Y0], [-79.4, -27.2], 0.7 + i * 3.4, 0.7 + i * 3.4 + w, 10.6, 12.6) }
  }
  { // the concession shed on the brick retaining wall over the lane, bending at the corner
    const o: XY[] = [[-99.6, 32], [-104.9, 18.6], [-102.6, 11]], n: XY[] = [[-96.4, 32.6], [-101.1, 18], [-99.2, 11.6]]
    const rim = [...o, ...[...n].reverse()] // clockwise or not, prism orients it
    prism(rim, 0, 7.9, brick, null)
    for (let i = 0; i < 2; i++) {
      quad(stone, [v(o[i], 7.9), v(o[i + 1], 7.9), v(n[i + 1], 7.9), v(n[i], 7.9)], [0, 0, 1])
      const lo = (p: XY, q: XY): XY => mix(p, q, -0.12), a = lo(o[i], n[i]), b = lo(o[i + 1], n[i + 1]), c = lo(n[i + 1], o[i + 1]), d = lo(n[i], o[i])
      const zo = 9.5, zi = 10.1, dn = 0.3, out: V3 = [a[0] - d[0], a[1] - d[1], 0]
      quad(navy, [v(a, zo), v(b, zo), v(c, zi), v(d, zi)], [0, 0, 1]); quad(navy, [v(a, zo - dn), v(b, zo - dn), v(c, zi - dn), v(d, zi - dn)], [0, 0, -1])
      quad(navy, [v(a, zo), v(b, zo), v(b, zo - dn), v(a, zo - dn)], out); quad(navy, [v(d, zi), v(c, zi), v(c, zi - dn), v(d, zi - dn)], [-out[0], -out[1], 0])
      if (i === 0) quad(navy, [v(a, zo), v(d, zi), v(d, zi - dn), v(a, zo - dn)], [0.3, 1, 0]); else quad(navy, [v(b, zo), v(c, zi), v(c, zi - dn), v(b, zo - dn)], [0.3, -1, 0])
      const k = detail ? (i ? 3 : 5) : i ? 1 : 2
      for (let j = 0; j <= k; j++) for (const l of [o, n]) { const p = mix(mix(l[i], l[i + 1], 0.03 + (0.94 * j) / k), mix((l === o ? n : o)[i], (l === o ? n : o)[i + 1], 0.03 + (0.94 * j) / k), 0.06); block(brick, p[0] - 0.2, p[1] - 0.2, p[0] + 0.2, p[1] + 0.2, 7.9, l === o ? 9.35 : 9.9) }
    }
    // the retaining wall runs on to the entrance
    const w: XY[] = [[-102.6, 11], [-99.2, 5], [-98.4, -3], [-98.9, -12], [-98.6, -22.5]]
    for (let i = 0; i < w.length - 1; i++) thick(w[i], w[i + 1], 0, 7.7, brick, stone, 0, 0.4)
    if (detail) railing(roof, w.map(([x, y]) => [x + 0.2, y] as XY), () => 7.7, 2.5, 1.1)
  }
  // the clubhouse down the left-field line, and the blue-roofed pavilions
  prism([[-13, 46.2], [12, 42.4], [10, 34.2], [-2.4, 35.8], [-2.8, 38.2], [-13, 41.2]].reverse() as XY[], 0, 13.1, stone, roof)
  prism([[12, 42.4], [22, 39.8], [20.4, 31.4], [10, 34.2]].reverse() as XY[], 0, 12.9, stone, roof)
  panel(navy, [-2.4, 35.8], [10, 34.2], 1.8, 4.8, 10, 12.2); panel(navy, [-2.4, 35.8], [10, 34.2], 6.8, 9.8, 10, 12.2); panel(navy, [10, 34.2], [20.4, 31.4], 2.6, 8.2, 10.2, 12.2)
  const tent = (c: XY, w: number, d: number, deg: number, eave: number, peak: number) => {
    const a = (deg * Math.PI) / 180, P = (x: number, y: number): XY => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]
    const r = [P(-w, -d), P(w, -d), P(w, d), P(-w, d)]
    for (let i = 0; i < 4; i++) {
      const p = r[i], q = r[(i + 1) % 4], m: V3 = [(p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1], 0]
      quad(blue, [v(p, eave), v(q, eave), v(c, peak), v(c, peak)], [m[0], m[1], 5]); quad(stone, [v(p, eave - 0.35), v(q, eave - 0.35), v(c, peak - 0.35), v(c, peak - 0.35)], [-m[0], -m[1], -5])
      quad(blue, [v(p, eave), v(q, eave), v(q, eave - 0.35), v(p, eave - 0.35)], m)
      const s = mix(p, c, 0.1), t = mix(mix(p, q, 0.5), c, 0.1)
      for (const e of detail ? [s, t] : [s]) block(roof, e[0] - 0.15, e[1] - 0.15, e[0] + 0.15, e[1] + 0.15, 0, eave)
    }
  }
  tent([31.6, 31], 6.4, 6.4, -12, 12.8, 14.8); tent([-85, -49.4], 6.2, 5.2, -26, 11.8, 14.6)

  // --- the light towers ------------------------------------------------------------
  const HOME: XY = [-20, -15]
  for (const [p, z] of [[[-95.4, 16.4], 39.8], [[-31.3, 59.6], 40.2], [[11.3, 29.4], 35.3], [[-83.8, -43.6], 34.1], [[43.3, -42], 35.4], [[-24.3, -73.6], 35.8]] as [XY, number][]) mast(roof, lamp, p, HOME, 0, z, detail, 6)

  return [
    { part: brick, material: finish('ballpark-brick', 0xb87a66) },
    { part: stone, material: finish('ballpark-concrete', 0xded8cc) },
    { part: blue, material: finish('canopy-blue', 0x7fb4d2) },
    { part: navy, material: finish('seat-navy', 0x566a8c) },
    { part: roof, material: PALETTE.roof },
    { part: lamp, material: finish('lamp', 0xe8ecec) },
  ]
}

if (import.meta.main) for (const detail of [false, true])
  await writeLod('avl-mccormick-field', 'McCormick Field', build(detail), { anchor: [35.58744, -82.54911], bearing: 0 }, detail, SHIFT)
