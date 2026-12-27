/**
 * Busch Stadium (III), St. Louis (MLB, St. Louis Cardinals, opened 2006) —
 * procedural, CC0-1.0, no textures.  bun generators/stl-busch-stadium.ts
 * writes the low model and, from zoom 16 up, the detail model.
 *
 * Map frame: x across the park (first-base side +x), y from home plate
 * toward centre field, z up, metres. Placed at bearing 63°, the line from
 * home plate to the mound in the USGS NAIP orthophoto (home plate at about
 * (-5, -37.5) in this frame, the mound at (-5, -19)). Anchor: the area
 * centroid of the outer way of the stadium outline (building=stadium
 * relation/2511955, outer way/42341545, inner way/102759630 the field).
 *
 * The stands only: grass, infield, warning track, the sloping lawn before the
 * batter's eye and the outfield plazas are the map's. z = 0 is the playing
 * field (133.53 m in the lidar).
 *
 * Elevation: 0. The field is sunk below the streets on three sides, and the
 * map's Mapterhorn terrain already carries that pit. The lidar's bare earth
 * outside the outline, from the field: Spruce Street about 0 to 1 m,
 * Broadway 3 to 6.5 m, Eighth Street 4.5 to 5.5 m, Clark Avenue 7.5 to
 * 8.3 m. The walls run down to the field on every side. The map's ground
 * does not dip quite so far as the real field, so it covers the first rows
 * by up to 1 or 2 m here and there; they stand at their real height.
 *
 * How it is built: one line L, the front edge of the loge deck, is the plan
 * of the whole grandstand: seven straights and the arc behind home plate,
 * measured in the lidar. Every tier is a closed solid swept along the aisle
 * lines that cross L, d metres outward from it:
 *   - lower bowl, from the field wall (OSM inner way) up to a walk at 5.2 m;
 *     on the third-base side its rows run on past the bend of the decks;
 *   - two club balconies (8.5 and 12 m) round home plate, dark glass behind;
 *   - the loge deck from 14.7 m; the upper deck from 22.9 to 27 m; round home
 *     plate and first base a top tier from 29.4 to 35 m on raking concrete,
 *     with an open gap under it; at third base one upper deck to 29.3 m;
 *   - dark slate canopies, 12 m deep, at 40.7 m and (third base) 35.2 m, on
 *     paired ladder columns with arched trusses; none at Gate 3;
 *   - the outer building: brick walls to 28.1 m on the 45° street grid, a
 *     terrace behind them at 27 m (20.5 m at third base), twelve square gate
 *     towers of 32 to 36 m, rounded corners with an open steel ring;
 *   - Gate 3 on Eighth Street: steel front with a truss arch between the two
 *     36 m towers, the club house and the script sign over it;
 *   - the outfield: bleachers, the bullpens left open, the batter's eye with
 *     its rooftop bar, the party deck, the five terraces of the Scoreboard
 *     Patio before the 17 m brick building, the two video boards;
 *   - six light towers, 59.8 m, at the twelve masts in OSM.
 * All heights and plans above are measured (USGS_LPC_MO_StLouis_2017).
 *
 * The detail model adds: seat rows (two or three real rows to a step) cut at
 * the aisles, the dark green seats behind home plate, vomitories, the balcony
 * seats, ribbon boards, the ladders and trusses of the canopies and light
 * towers with lamp rows, mullions and floors in the wall openings, awnings,
 * cornice steps and stone tiles, the frames behind the boards, the birds on
 * their bats and the clock, the retired numbers, and the two signs that
 * belong to the club: "St. Louis Cardinals" over Gate 3 (photo 6 July 2017)
 * and "WORLD CHAMPIONS" with eleven title pennants (photo 10 July 2022, still
 * there 20 February 2025).
 *
 * Left out: all sponsor lettering (the scripts over both boards and on the
 * batter's eye; their plain frames stay), statues, flagpoles, street trees,
 * railings, Ballpark Village across Clark Avenue. No lettering or pattern in
 * the seats: none is seen in the empty stands of 31 March 2014, the NAIP
 * orthophoto or the view of 20 February 2025.
 *
 * Evidence
 * - OSM: relation/2511955 (outer way/42341545, inner way/102759630); light
 *   tower masts node/5839356615, 12054217525–12054217535; gates
 *   node/12054218207 (1), 2611720295 (2), 12054217988 (3), 12054217725 (4),
 *   12054217592 (5), 12054217593 (6).
 * - USGS lidar USGS_LPC_MO_StLouis_2017_LAS_2018 (plan and heights); USGS
 *   NAIP orthophoto (plan, green seats, roof colours); Mapterhorn terrain.
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   "Busch Stadium - Saint Louis, Missouri - March 31, 2014.jpg" and "Busch
 *   Stadium & Surrounding Buildings - Saint Louis, Missouri - March 31,
 *   2014.jpg", Lee Ann Ratledge, CC BY 4.0 (the empty stands, canopies, back
 *   of the boards); "Busch Stadium 2022.jpg" and "Busch Pano 2022.jpg",
 *   Lightmetro, CC BY-SA 4.0 (outfield, boards, birds and clock, numbers);
 *   "Busch Stadium III, St. Louis, third base entrance.jpg" (10 July 2017)
 *   and "Busch Stadium facade, St. Louis Cardinals baseball.jpg" (6 July
 *   2017), Paul.hawke, CC BY-SA 3.0 (Gate 3, walls, script); "View from
 *   Gateway Arch 2025d.jpg", Antony-22, CC BY-SA 4.0 (newest view of the
 *   whole outfield); "Busch Stadium from the Gateway Arch, St. Louis,
 *   September 10, 2017.jpg", HeatherMarieKosur, CC BY-SA 4.0; "Busch Stadium
 *   Panorama (6040385355).jpg", Bryce Edwards, CC BY 2.0 (dusk, lamps lit);
 *   "Tarps Off Section at Busch Stadium in St. Louis, MO 26 Aug 2026 …jpg",
 *   Monowi, CC BY-SA 4.0 (bleachers, patio terraces).
 * Estimated: the openings on Spruce Street, Clark Avenue and Broadway follow
 * the photographed Eighth Street side; the open ring on the west corner; what
 * stands in the dark under the decks; the panel grid of the boards. The long
 * plain board over home plate is known from 2014 only.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { box, prism, quad, rayHit, triangulate, type XY } from './dc-nationals-park'

// ---------------------------------------------------------------------------
// Plan, measured (lidar 2017): L is the front edge of the loge deck, the line
// every tier runs parallel to. d is the distance outward from L.
const Q = Math.SQRT1_2
const add2 = (a: XY, b: XY, k = 1): XY => [a[0] + b[0] * k, a[1] + b[1] * k]
const sub2 = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const len2 = (a: XY) => Math.hypot(a[0], a[1])
const mix = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** Left normal of a → b turned outward (away from the field; L runs left field → home → right field). */
const outN = (a: XY, b: XY): XY => { const e = sub2(b, a), l = len2(e); return [e[1] / l, -e[0] / l] }
const cut = (a: XY, b: XY, c: XY, d: XY): XY => {
  const r = sub2(b, a), s = sub2(d, c), k = r[0] * s[1] - r[1] * s[0], w = sub2(c, a)
  return add2(a, r, (w[0] * s[1] - w[1] * s[0]) / k)
}
/** The 45° street grid of the outer walls: u along (1,1), v along (-1,1). */
const uv = (u: number, v: number): XY => [(u - v) * Q, (u + v) * Q]

const FA: [XY, XY] = [[-67.7, 50.7], [-87.6, 31.5]], FB: [XY, XY] = [[-89.9, 27.7], [-78.2, -21.9]]
const FC: [XY, XY] = [[-74.2, -31.2], [-45, -60]], FG: [XY, XY] = [[43.9, -54.1], [62.9, -34.8]]
const FH: [XY, XY] = [[65, -31.1], [86, 7.4]], FI: [XY, XY] = [[87.8, 13.7], [83.7, 42.1]], FJ: [XY, XY] = [[80, 49], [70.7, 57.7]]
const A0: XY = [-66.9, 51.5], AB = cut(...FA, ...FB), BC = cut(...FB, ...FC), GH = cut(...FG, ...FH), HI = cut(...FH, ...FI), IJ = cut(...FI, ...FJ), J1: XY = [70, 58.4]
const ARC_C: XY = [-3.6, -32.3], ARC_R = 49
const arcAt = (deg: number): XY => [ARC_C[0] + ARC_R * Math.cos((deg * Math.PI) / 180), ARC_C[1] + ARC_R * Math.sin((deg * Math.PI) / 180)]
/** Where the high canopy and the top tier begin on the third-base side. */
const TOP0: XY = [-44.6, -60.6]

/** The field wall: OSM inner way/102759630. */
const FIELD: XY[] = [[-50.0, -15.3], [-56.5, 12.5], [-76.4, 32.0], [-78.4, 39.9], [-61.4, 57.1], [-67.4, 62.9], [-64.0, 66.4], [-53.4, 77.2], [-49.3, 81.5], [-43.3, 75.7], [-17.7, 83.5], [-17.5, 95.5], [-17.2, 102.5], [6.9, 102.4], [6.9, 111.0], [12.5, 111.1], [7.0, 95.6], [6.9, 84.3], [33.4, 75.8], [39.7, 82.2], [54.3, 67.6], [57.8, 64.2], [51.5, 58.0], [65.9, 43.8], [67.5, 33.7], [56.1, 22.0], [56.9, 17.3], [37.7, -17.7], [33.8, -21.7], [30.1, -24.3], [19.0, -35.4], [16.8, -40.1], [12.7, -44.3], [8.8, -47.8], [6.8, -49.1], [5.4, -50.1], [1.9, -51.6], [0.2, -51.9], [-1.6, -52.3], [-5.5, -52.5], [-8.4, -52.2], [-10.4, -51.8], [-11.4, -51.6], [-13.9, -50.6], [-16.8, -48.9], [-19.1, -47.0], [-22.3, -43.9], [-25.9, -40.4], [-25.3, -39.8], [-27.7, -36.2], [-40.5, -23.5], [-42.3, -21.7]]

/** One aisle line of the stand: p on L, m the step outward per metre of d. */
type St = { p: XY; m: XY; low: boolean; dw: number; zw: number; dE: number; big: boolean }
const on = (s: St, d: number): XY => add2(s.p, s.m, d)
const at3 = (p: XY, z: number): V3 => [p[0], p[1], z]

/** The aisle lines round the bowl. `n` sections per straight; the low model keeps the corners only. */
function stations(detail: boolean): { low: St[]; high: St[]; bowlA: St[]; bowlB: St[]; railA: St[]; top: number } {
  const legs: [XY, number][] = [] // point, sections to the next point
  const A1: XY = [-78.2, 40.6]
  const D = detail ? 1 : 0
  legs.push([A0, D ? 2 : 1], [A1, D ? 2 : 1], [AB, D ? 8 : 2], [BC, D ? 5 : 2], [TOP0, 1])
  const nArc = detail ? 9 : 6
  for (let i = 0; i < nArc; i++) legs.push([arcAt(225 + (90 * i) / nArc), 1])
  legs.push([arcAt(315), D ? 6 : 2], [GH, D ? 7 : 2], [HI, D ? 5 : 2], [IJ, D ? 2 : 1], [J1, 0])
  const pts: XY[] = [], big: boolean[] = []
  legs.forEach(([p, n], k) => { pts.push(p); big.push(true); for (let i = 1; i < n; i++) { pts.push(mix(p, legs[k + 1][0], i / n)); big.push(n < 6 || i % 2 === 0) } })
  const nB = outN(AB, BC)
  // On a straight the aisles fan evenly between its two corner lines, so no
  // two of them meet before they reach the field.
  const hs = [BC, arcAt(225)], kC = (() => { const c = outN(BC, TOP0); return 1 / (nB[0] * c[0] + nB[1] * c[1]) })()
  const fan = (a: XY, b: XY, ma?: XY) => {
    const at = (o: XY) => pts.findIndex((p) => p[0] === o[0] && p[1] === o[1]), i = at(a), j = at(b), D = 30
    const A = add2(a, ma ?? out[i].m, -D), B = add2(b, out[j].m, -D)
    for (let k = i + 1; k < j; k++) { const t = len2(sub2(pts[k], a)) / len2(sub2(b, a)), q = mix(A, B, t); out[k].m = [(pts[k][0] - q[0]) / D, (pts[k][1] - q[1]) / D] }
  }
  const out: St[] = pts.map((p, i) => {
    let m: XY
    if (i === 0) m = outN(p, pts[1])
    else if (i === pts.length - 1) m = outN(pts[i - 1], p)
    else {
      const a = outN(pts[i - 1], p), b = outN(p, pts[i + 1]), s: XY = [a[0] + b[0], a[1] + b[1]], l = len2(s), k = (a[0] * s[0] + a[1] * s[1]) / l
      m = [s[0] / l / k, s[1] / l / k]
    }
    return { p, m, low: false, dw: 0, zw: 0, dE: 0, big: big[i] }
  })
  const iB = pts.indexOf(BC), iAB = pts.indexOf(AB), iA1 = pts.indexOf(A1)
  fan(hs[0], hs[1], [nB[0] * kC, nB[1] * kC]); fan(arcAt(315), GH); fan(GH, HI); fan(HI, IJ); fan(IJ, J1)
  for (let k = pts.indexOf(AB) + 1; k < pts.indexOf(BC); k++) out[k].m = nB
  // At Gate 3 the low and the high stand meet on one line, square to third base.
  out[iB].m = nB
  const nC = outN(BC, pts[iB + 1]), k = 1 / (nB[0] * nC[0] + nB[1] * nC[1])
  const highStart: St = { ...out[iB], m: [nB[0] * k, nB[1] * k] }
  for (const s of [...out, highStart]) {
    const l = len2(s.m), dir: XY = [-s.m[0] / l, -s.m[1] / l]
    const from = add2(s.p, s.m, 3 / l)
    const hit = rayHit(FIELD, from, dir)
    s.dw = -(hit - 3) / l
    s.zw = Math.max(bowlZ(s.dw), 0.35)
  }
  // Third base: the rows run on parallel to the deck past its bend, up to the
  // field wall in the corner; under the outfield leg only a shallow bank is left.
  const nX: XY = [...add2(AB, sub2(BC, AB), -9.4 / len2(sub2(BC, AB)))] as XY
  const mk = (p: XY, dw: number): St => ({ p, m: nB, low: true, dw, zw: Math.max(bowlZ(dw), 0.35), dE: 0, big: true })
  const hitB = (p: XY) => 3 - rayHit(FIELD, add2(p, nB, 3), [-nB[0], -nB[1]])
  const bowlB = [mk(nX, hitB(nX)), mk(mix(nX, AB, 0.5), hitB(mix(nX, AB, 0.5))), mk(AB, hitB(AB)), ...out.slice(iAB + 1, iB + 1)]
  const bowlA = out.slice(0, iAB + 1).map((s, i): St => ({ ...s, dE: 7, dw: i <= iA1 ? Math.max(s.dw, -0.6) : -0.3, zw: i <= iA1 ? 2.3 : 2.3 + (2.75 * (i - iA1)) / (iAB - iA1) }))
  const low = out.slice(0, iB + 1), high = [highStart, ...out.slice(iB + 1)]
  return { low, high, bowlA, bowlB, railA: bowlA.slice(0, iA1 + 1), top: high.findIndex((s) => s.p === TOP0) }
}
/** Height of the lower bowl over the field, by distance from L (lidar): 5.2 m at the walk under the deck. */
const bowlZ = (d: number) => (d > -21 ? 5.2 + 0.205 * d : 0.9 + (d + 21) * 0.07)
const rampZ = (s: St, d: number) => {
  if (s.dE > 0.01 || s.zw > bowlZ(s.dw) + 0.5) return lerp(s.zw, 5.2, Math.min(1, Math.max(0, (d - s.dw) / (s.dE - s.dw))))
  return Math.min(5.2, bowlZ(d))
}

type DZ = { d: number; z: number; part: Part }
/**
 * A closed solid swept along the aisle lines: `sec` gives its outline at one
 * line, each point carrying the finish of the edge to the next. Ends capped.
 */
function sweep(run: St[], sec: (s: St, i: number) => DZ[], cap: Part) {
  const S = run.map(sec), N = S[0].length
  const area = S[0].reduce((a, p, i) => { const q = S[0][(i + 1) % N]; return a + p.d * q.z - q.d * p.z }, 0)
  const sg = area > 0 ? 1 : -1
  for (let i = 0; i < run.length - 1; i++) for (let k = 0; k < N; k++) {
    const a = S[i][k], b = S[i][(k + 1) % N], c = S[i + 1][(k + 1) % N], e = S[i + 1][k]
    if (a.z === 0 && b.z === 0) continue // on the ground
    const dd = b.d - a.d || c.d - e.d, dz = b.z - a.z || c.z - e.z
    const m = run[i].m
    quad(a.part, [at3(on(run[i], a.d), a.z), at3(on(run[i], b.d), b.z), at3(on(run[i + 1], c.d), c.z), at3(on(run[i + 1], e.d), e.z)], [m[0] * dz * sg, m[1] * dz * sg, -dd * sg])
  }
  for (const end of [0, run.length - 1]) {
    const s = run[end], pts = S[end].map((p) => [p.d, p.z] as XY)
    const t = sub2(run[end ? end - 1 : 1].p, s.p)
    for (const [i, j, k] of triangulate(pts)) quad(cap, [i, j, k, k].map((q) => at3(on(s, pts[q][0]), pts[q][1])), [-t[0], -t[1], 0])
  }
}

/** A horizontal slab of any plan with all its faces. */
function slab(poly: XY[], z0: number, z1: number, side: Part, top: Part = side, under: Part = side) {
  prism(poly, z0, z1, side, top)
  const ccw = poly.reduce((a, p, i) => { const q = poly[(i + 1) % poly.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0) > 0 ? poly : [...poly].reverse()
  for (const [i, j, k] of triangulate(ccw)) under.tri(at3(ccw[i], z0), at3(ccw[k], z0), at3(ccw[j], z0))
}
const V = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
/**
 * A thin closed box whose corners share one normal each: a third of the bytes
 * of a flat-shaded box, and on members under a metre nobody sees the difference.
 * `ends` false leaves out the two end faces, for members whose ends sit inside others.
 */
function rod(p: Part, c: V3, ax: [V3, V3, V3], h: [number, number, number], ends = true) {
  const F = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
  // the longest axis carries no normal, so long faces stay evenly lit
  const long = h.indexOf(Math.max(...h)), pt = (s: number[]): V3 => V(V(V(c, ax[0], s[0] * h[0]), ax[1], s[1] * h[1]), ax[2], s[2] * h[2])
  const nm = (s: number[]): V3 => V(V(V([0, 0, 0], ax[0], s[0] * (long === 0 ? 0.15 : 1)), ax[1], s[1] * (long === 1 ? 0.15 : 1)), ax[2], s[2] * (long === 2 ? 0.15 : 1))
  for (const f of F) {
    const k = f.findIndex((v) => v !== 0)
    if (!ends && k === long) continue
    const i = (k + 1) % 3, j = (k + 2) % 3
    const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const s = [0, 0, 0]; s[k] = f[k]; s[i] = a; s[j] = b; return s })
    quad(p, C.map(pt), V(V(V([0, 0, 0], ax[0], f[0]), ax[1], f[1]), ax[2], f[2]), C.map(nm))
  }
}
/** A square bar between two points, w wide (across) and h high, closed. */
function bar(p: Part, a: V3, b: V3, w: number, h = w, side: V3 = [0, 0, 1], ends = true) {
  const e = V(b, a, -1), l = Math.hypot(...e), t: V3 = [e[0] / l, e[1] / l, e[2] / l]
  let x: V3 = [t[1] * side[2] - t[2] * side[1], t[2] * side[0] - t[0] * side[2], t[0] * side[1] - t[1] * side[0]]
  const xl = Math.hypot(...x)
  if (!(xl > 1e-6)) throw new Error(`bar: side parallel or no length ${a} ${b}`)
  x = [x[0] / xl, x[1] / xl, x[2] / xl]
  const y: V3 = [x[1] * t[2] - x[2] * t[1], x[2] * t[0] - x[0] * t[2], x[0] * t[1] - x[1] * t[0]]
  rod(p, V(V([0, 0, 0], a, 0.5), b, 0.5), [t, x, y], [l / 2, w / 2, h / 2], ends)
}
const post = (p: Part, a: XY, z0: number, z1: number, w: number, dir: XY, h = w, ends = false) =>
  rod(p, [a[0], a[1], (z0 + z1) / 2], [[dir[0], dir[1], 0], [-dir[1], dir[0], 0], [0, 0, 1]], [w / 2, h / 2, (z1 - z0) / 2], ends)

// ---------------------------------------------------------------------------
type Hole = { u0: number; u1: number; z0: number; z1: number; arch?: boolean }
/**
 * A street wall from p to q (outside on `n`), its openings cut through and
 * set back 0.9 m to dark glass; round heads are real semicircles.
 */
function wall(P: Parts, p: XY, q: XY, n: XY, z0: number, z1: number, holes: Hole[], detail: boolean, skin: Part = P.brick) {
  const L = len2(sub2(q, p)), e: XY = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], N3: V3 = [n[0], n[1], 0]
  const W = (u: number, z: number, o = 0): V3 => [p[0] + e[0] * u + n[0] * o, p[1] + e[1] * u + n[1] * o, z]
  const face = (part: Part, u0: number, u1: number, a: number, b: number, o = 0) => { if (u1 - u0 > 1e-4 && b - a > 1e-4) quad(part, [W(u0, a, o), W(u1, a, o), W(u1, b, o), W(u0, b, o)], N3) }
  const R = -0.8
  let u = 0
  for (const h of [...holes].sort((a, b) => a.u0 - b.u0)) {
    face(skin, u, h.u0, z0, z1)
    face(skin, h.u0, h.u1, z0, h.z0); face(skin, h.u0, h.u1, h.z1, z1)
    const w = h.u1 - h.u0, zs = h.arch ? h.z1 - w / 2 : h.z1
    // reveals and the glass behind
    quad(skin, [W(h.u0, h.z0), W(h.u0, zs), W(h.u0, zs, R), W(h.u0, h.z0, R)], [e[0], e[1], 0])
    quad(skin, [W(h.u1, h.z0), W(h.u1, zs), W(h.u1, zs, R), W(h.u1, h.z0, R)], [-e[0], -e[1], 0])
    quad(P.stone, [W(h.u0, h.z0), W(h.u1, h.z0), W(h.u1, h.z0, R), W(h.u0, h.z0, R)], [0, 0, 1])
    face(P.window, h.u0, h.u1, h.z0, h.z1, R) // full height: the spandrels cover its corners
    if (h.arch) {
      const M = detail ? 10 : 4, c = (h.u0 + h.u1) / 2, r = w / 2, a = (i: number): XY => [c - r * Math.cos((Math.PI * i) / M), zs + r * Math.sin((Math.PI * i) / M)]
      for (let i = 0; i < M; i++) {
        const A = a(i), B = a(i + 1), corner = i < M / 2 ? h.u0 : h.u1
        quad(skin, [W(corner, h.z1), W(A[0], A[1]), W(B[0], B[1]), W(B[0], B[1])], N3)
        quad(skin, [W(A[0], A[1]), W(B[0], B[1]), W(B[0], B[1], R), W(A[0], A[1], R)], [e[0] * (c - (A[0] + B[0]) / 2), e[1] * (c - (A[0] + B[0]) / 2), -1])
      }
      // the two triangles between the crown and the wall above
      quad(skin, [W(h.u0, h.z1), W(c, h.z1), W(c, h.z1), W(h.u0, h.z1)], N3)
    } else quad(skin, [W(h.u0, h.z1), W(h.u1, h.z1), W(h.u1, h.z1, R), W(h.u0, h.z1, R)], [0, 0, -1])
    if (detail) {
      const mid = (h.u0 + h.u1) / 2, hh = h.z1 - h.z0
      const B = (u0: number, u1: number, a: number, b: number, d = 0.55) => rod(P.steel, W((u0 + u1) / 2, (a + b) / 2, R + d / 2 - 0.02), [[e[0], e[1], 0], N3, [0, 0, 1]], [(u1 - u0) / 2, d / 2, (b - a) / 2], false)
      if (w > 5.5) B(mid - 0.22, mid + 0.22, h.z0, h.z1 - 0.02)
      const floors = h.arch ? [0.36, 0.72] : hh > 15 ? [0.28, 0.52, 0.76] : [0.5]
      for (const f of floors) if (h.z0 + hh * f < zs) B(h.u0 + 0.01, h.u1 - 0.01, h.z0 + hh * f - 0.4, h.z0 + hh * f + 0.4, 0.4)
    }
    u = h.u1
  }
  face(skin, u, L, z0, z1)
}

type Parts = { brick: Part; stone: Part; steel: Part; seats: Part; green: Part; window: Part; lamp: Part }
const STEEL_Z = { high: 40.7, low: 35.2 }

function build(detail: boolean) {
  const P: Parts = { brick: new Part(), stone: new Part(), steel: new Part(), seats: new Part(), green: new Part(), window: new Part(), lamp: new Part() }
  const { brick, stone, steel, seats, green, window } = P
  const { low, high, bowlA, bowlB, railA, top } = stations(detail)
  const deck = detail ? stone : seats // the low model paints a whole tier in its seats

  // ---- lower bowl -------------------------------------------------------
  const HOME = (s: St) => s.p[1] < -60 && Math.abs(s.p[0] + 3.6) < 35
  for (const run of [bowlA, bowlB, high]) sweep(run, (s) => {
    const b = Math.max(s.dw + 0.4, Math.min(-21, s.dE - 1)), dE = s.dE
    return [
      { d: s.dw + 0.4, z: 0, part: green }, // field wall, green pads
      { d: s.dw + 0.4, z: s.zw, part: deck },
      { d: b, z: rampZ(s, b), part: deck },
      { d: dE, z: 5.2, part: stone }, // the walk under the deck
      { d: 8.6, z: 5.2, part: stone },
      { d: 8.6, z: 0, part: stone },
    ]
  }, stone)
  // the field wall itself, a padded rail 0.9 m over the first row
  for (const run of [railA, bowlB, high]) sweep(run, (s) => [
    { d: s.dw, z: 0, part: green }, { d: s.dw, z: s.zw + 0.75, part: green }, { d: s.dw + 0.4, z: s.zw + 0.75, part: green }, { d: s.dw + 0.4, z: 0, part: green },
  ], green)

  // ---- decks --------------------------------------------------------------
  // Loge, 14.7 m; behind it the dark concourse; upper deck, 22.9 m.
  const logeB = (s: St, isLow: boolean) => (isLow ? 8.5 : 5)
  const loge = (isLow: boolean) => (s: St): DZ[] => {
    const B = logeB(s, isLow), zB = isLow ? 18.6 : 16.9
    return !detail ? [{ d: 0, z: 13.5, part: green }, { d: 0, z: 14.8, part: seats }, { d: B, z: zB, part: stone }, { d: B, z: 13.5, part: stone }] : [{ d: 0, z: 13.5, part: green }, { d: 0, z: 14.9, part: green }, { d: 0.3, z: 14.9, part: green }, { d: 0.3, z: 14.6, part: deck }, { d: B, z: zB, part: stone }, { d: B, z: 13.5, part: stone }]
  }
  sweep(low, loge(true), stone); sweep(high, loge(false), stone)
  // club wall between the lower bowl and the loge, and the concourse wall over it
  const back = (run: St[], d: number, z0: number, z1: number, part: Part) => {
    for (let i = 0; i < run.length - 1; i++) quad(part, [at3(on(run[i], d), z0), at3(on(run[i + 1], d), z0), at3(on(run[i + 1], d), z1), at3(on(run[i], d), z1)], [-run[i].m[0], -run[i].m[1], 0])
  }
  back(low, 8.5, 5.2, 13.5, window); back(high, 5, 5.2, 13.5, window)
  back(low, 8.5, 18.6, 20.5, window); back(high, 5, 16.9, 21.7, window)
  if (detail) for (const [run, d, z0, z1] of [[low.slice(-3), 8.5, 18.6, 20.5], [high.slice(0, 3), 5, 16.9, 21.7]] as [St[], number, number, number][]) // where the two runs meet the wall is seen from behind too
    for (let i = 0; i < run.length - 1; i++) quad(window, [at3(on(run[i], d), z0), at3(on(run[i + 1], d), z0), at3(on(run[i + 1], d), z1), at3(on(run[i], d), z1)], [run[i].m[0], run[i].m[1], 0])
  // upper deck, high side: solid down to the concourse ceiling
  sweep(high, () => !detail ? [{ d: 3.4, z: 21.7, part: green }, { d: 3.4, z: 23, part: seats }, { d: 10.6, z: 27, part: stone }, { d: 10.6, z: 21.7, part: stone }] : [{ d: 3.4, z: 21.7, part: green }, { d: 3.4, z: 23.1, part: green }, { d: 3.7, z: 23.1, part: green }, { d: 3.7, z: 22.8, part: deck }, { d: 10.6, z: 27, part: stone }, { d: 10.6, z: 21.7, part: stone }], stone)
  /** A raking tier on columns: top surface from (d0,z0) to (d1,z1), 1.1 m thick, stepped concrete below. */
  const raker = (run: St[], d0: number, z0: number, d1: number, z1: number) => sweep(run, () => !detail ? [
    { d: d0, z: z0 - 1.2, part: green }, { d: d0, z: z0 + 0.2, part: seats }, { d: d1 + 0.3, z: z1, part: steel }, { d: d1 + 0.3, z: z1 - 1.3, part: stone }, { d: d0 + 1.2, z: z0 - 1.2, part: stone },
  ] : [
    { d: d0, z: z0 - 1.2, part: green }, { d: d0, z: z0 + 0.3, part: green }, { d: d0 + 0.3, z: z0 + 0.3, part: green }, { d: d0 + 0.3, z: z0, part: deck },
    { d: d1, z: z1, part: steel }, { d: d1 + 0.3, z: z1, part: steel }, { d: d1 + 0.3, z: z1 - 1.3, part: stone }, { d: d0 + 1.2, z: z0 - 1.2, part: stone },
  ], stone)
  raker(low, 9.1, 22.9, 21, 29.3)
  const topRun = high.slice(top)
  raker(topRun, 10.8, 29.4, 21.3, 35)

  // ---- canopies: dark slate, 12 m deep, falling 0.8 m to a gutter -----------
  const canopy = (run: St[], z: number) => sweep(run, () => [
    { d: 11.2, z: z - 0.55, part: steel }, { d: 11.2, z, part: steel }, { d: 21.8, z: z - 0.8, part: steel }, { d: 23.2, z: z - 0.65, part: steel }, { d: 23.2, z: z - 1.25, part: steel },
  ], steel)
  const lowEnd: St[] = [...low.slice(0, -1), { ...low[low.length - 1], p: mix(low[low.length - 1].p, low[low.length - 2].p, detail ? 0.27 : 0.11) }]
  canopy(lowEnd, STEEL_Z.low); canopy(topRun, STEEL_Z.high)
  const frames = (run: St[], z: number, zBase: number) => {
    const D = 22.2, pts = run.map((s) => on(s, D)), cum = [0]
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + len2(sub2(pts[i], pts[i - 1])))
    const T = cum[cum.length - 1], n = Math.round(T / (detail ? 16.6 : 42)), step = (T - 4.4) / n
    const where = (l: number): [XY, XY] => { let i = 1; while (i < pts.length - 1 && cum[i] < l) i++; const t = (l - cum[i - 1]) / (cum[i] - cum[i - 1]); return [mix(pts[i - 1], pts[i], t), outN(pts[i - 1], pts[i])] }
    const zt = z - 0.95 // underside at the column line
    for (let k = 0; k <= n; k++) {
      const c = 2.2 + k * step
      const legs = (detail ? [-1.3, 1.3] : [0]).map((o) => where(c + o))
      for (const [p, m] of legs) {
        post(steel, p, zBase - 0.1, zt + 0.1, detail ? 0.6 : 0.8, m, detail ? 0.6 : 0.8, false)
        // the cantilever under the canopy
        const f = add2(p, m, -10.3), g = add2(p, m, -4.8)
        bar(steel, at3(add2(p, m, -0.2), z - 3.9), at3(f, z - 0.75), detail ? 0.35 : 0.5, 0.45)
        if (detail) bar(steel, at3(g, z - 2.45), at3(add2(p, m, -4.8), z - 0.6), 0.22, 0.22, [m[0], m[1], 0], false)
      }
      if (detail) for (let h = zBase + 3; h < zt - 0.5; h += 2.8) bar(steel, at3(legs[0][0], h), at3(legs[1][0], h), 0.3, 0.3, [0, 0, 1], false)
      if (detail && k < n) { // the arched truss from pair to pair
        const M = 6, a = c + 1.3, b = c + step - 1.3
        const X = (i: number): V3 => { const t = i / M; return at3(where(lerp(a, b, t))[0], zt - 0.45 - 2.3 * (2 * t - 1) ** 2) }
        for (let i = 0; i < M; i++) {
          bar(steel, X(i), X(i + 1), 0.34, 0.34)
          const u = X(i + (i % 2 ? 1 : 0)), o = where(lerp(a, b, (i + (i % 2 ? 0 : 1)) / M))[0]
          if (i === 0 || i === 1 || i === M - 2 || i === M - 1) bar(steel, u, at3(o, zt + 0.05), 0.2, 0.2, [0, 0, 1], false)
        }
      }
    }
  }
  frames(lowEnd, STEEL_Z.low, 20.5); frames(topRun, STEEL_Z.high, 27)

  if (detail) { // the long board over home plate, a plain frame (photo 2014, its advertising left out)
    const h = topRun.filter((s) => Math.abs(s.p[0] + 3.6) < 26 && s.p[1] < -70)
    sweep(h, () => [{ d: 9.7, z: 28, part: steel }, { d: 9.7, z: 31, part: steel }, { d: 10, z: 31, part: steel }, { d: 10, z: 28, part: steel }], steel)
    for (const s of h) { bar(steel, at3(on(s, 9.9), 28.4), at3(on(s, 10.95), 28.6), 0.25); }
  }
  if (detail) seating(P, low, high, topRun, [bowlA, bowlB, high], HOME)

  // ---- the outer building ---------------------------------------------------
  shell(P, low, high, detail)
  outfield(P, bowlA[0], high[high.length - 1], detail)
  lights(P, detail)
  if (!detail) P.steel.take(P.green) // the low model's six materials: the two dark tones share one
  return P
}

/** Seats: two rows to a step, a red wedge on the concrete, cut at the aisles; vomitories, suites. */
function seating(P: Parts, low: St[], high: St[], topRun: St[], bowls: St[][], HOME: (s: St) => boolean) {
  const { stone, steel, seats, green, window, brick } = P
  const wedge = (part: Part, a: St, b: St, d0: number, dep: number, h: number, z: (s: St, d: number, t: number) => number, t0 = 0, t1 = 1, in0 = 0.6, in1 = 0.6) => {
    const A = on(a, d0), B = on(b, d0), L = len2(sub2(B, A))
    const s0 = Math.max(t0, in0 / L), s1 = Math.min(t1, 1 - in1 / L)
    if ((s1 - s0) * L < 1.2) return
    const A2 = on(a, d0 + dep), B2 = on(b, d0 + dep)
    const F = [mix(A, B, s0), mix(A, B, s1)], K = [mix(A2, B2, s0), mix(A2, B2, s1)]
    const zf = [lerp(z(a, d0, 0), z(b, d0, 1), s0), lerp(z(a, d0, 0), z(b, d0, 1), s1)], zb = [lerp(z(a, d0 + dep, 0), z(b, d0 + dep, 1), s0), lerp(z(a, d0 + dep, 0), z(b, d0 + dep, 1), s1)]
    const f0 = at3(F[0], zf[0] - 0.2), f1 = at3(F[1], zf[1] - 0.2), t0_ = at3(F[0], zf[0] + h), t1_ = at3(F[1], zf[1] + h), k0 = at3(K[0], zb[0] - 0.06), k1 = at3(K[1], zb[1] - 0.06)
    quad(part, [f0, f1, t1_, t0_], [-a.m[0], -a.m[1], 0])
    quad(part, [t0_, t1_, k1, k0], [0, 0, 1])
    const e = sub2(B, A)
    if (in0 > 0.01) quad(part, [f0, t0_, k0, k0], [-e[0], -e[1], 0])
    if (in1 > 0.01) quad(part, [f1, t1_, k1, k1], [e[0], e[1], 0])
  }
  // lower bowl, rows parallel to the deck, cut off where the field wall crosses them
  for (const run of bowls) for (let i = 0; i < run.length - 1; i++) {
    const a = run[i], b = run[i + 1], pitch = 1.86
    for (let k = 0; k < 24; k++) {
      const d0 = Math.min(a.dE, b.dE) - 1.35 - k * pitch
      const lim = (s: St) => s.dw + 0.75
      if (d0 < lim(a) && d0 < lim(b)) break
      if (d0 < -20.2 && d0 > -21.9) continue // cross aisle
      let t0 = 0, t1 = 1
      const x = (d0 - lim(a)) / (lim(b) - lim(a))
      if (d0 < lim(a)) t0 = Math.min(1, x + 0.02)
      if (d0 < lim(b)) t1 = Math.max(0, x - 0.02)
      const g = HOME(a) && HOME(b) && d0 < -21.9
      wedge(g ? green : seats, a, b, d0, 1.55, 0.42, (s, d) => rampZ(s, d), t0, t1)
    }
  }
  const tier = (run: St[], d0: number, z0: number, d1: number, z1: number, end: number, everyOther: boolean, skip?: (i: number, d: number) => boolean) => {
    const sl = (z1 - z0) / (d1 - d0), z = (_: St, d: number) => z0 + (d - d0) * sl
    const pitch = 1.72, h = 0.8, dep = Math.min(1.45, (h + 0.05) / sl)
    for (let i = 0; i < run.length - 1;) {
      let j = i + 1
      if (everyOther) while (j < run.length - 1 && !run[j].big) j++
      for (let d = d0 + 0.85; d + dep < end; d += pitch) {
        if (skip?.(i, d)) continue
        // a pair of sections without an aisle between is still two straight strips
        for (let k = i; k < j; k++) wedge(seats, run[k], run[k + 1], d, dep, h, z, 0, 1, k === i ? 0.6 : 0.001, k === j - 1 ? 0.6 : 0.001)
      }
      i = j
    }
  }
  tier(low, 0.3, 14.6, 8.5, 18.6, 8.5, true); tier(high, 0.3, 14.6, 5, 16.9, 5.2, true)
  tier(high, 3.7, 22.8, 10.6, 27, 10.6, true)
  tier(low, 9.4, 22.9, 21, 29.3, 21.1, true)
  tier(topRun, 11.1, 29.4, 21.3, 35, 21.4, true)
  // vomitories: a dark doorway between concrete cheeks, half way up the aisles
  const vom = (run: St[], d: number, z: number) => run.forEach((s, i) => {
    if (i === 0 || i === run.length - 1 || !s.big || i % 2) return
    const l = len2(s.m), m: XY = [s.m[0] / l, s.m[1] / l], c = on(s, d), t: XY = [-m[1], m[0]]
    const ax: [V3, V3, V3] = [[t[0], t[1], 0], [m[0], m[1], 0], [0, 0, 1]]
    box(stone, [c[0], c[1], z + 0.45], ax, [1.25, 1.3, 1.15])
    const f = add2(c, m, -1.3)
    box(window, [f[0], f[1], z + 0.3], ax, [0.75, 0.09, 1.0])
  })
  vom(topRun, 15.2, 31.7); vom(low, 14.2, 25.6)
  // club level and suites between the lower bowl and the loge, home side
  const club = high.slice(0, high.length - 1)
  for (const [d, z0, z1] of [[0.9, 7.8, 8.9], [0.4, 10.9, 12.1]] as const) {
    sweep(club, () => [{ d, z: z0, part: green }, { d, z: z1, part: green }, { d: d + 0.25, z: z1, part: green }, { d: d + 0.25, z: z1 - 0.55, part: stone }, { d: 5.1, z: z1 - 0.2, part: stone }, { d: 5.1, z: z0, part: stone }], stone)
    for (let i = 0; i < club.length - 1; i++) wedge(seats, club[i], club[i + 1], d + 0.75, 1.1, 0.75, () => z1 - 0.45)
  }
  club.forEach((s) => { const l = len2(s.m), m: XY = [s.m[0] / l, s.m[1] / l]; post(steel, on(s, 2.6), 5.1, 13.6, 0.35, m) })
  // left-field corner: seats on under the deck, behind a brick wall
  {
    const last = low[low.length - 1], run = [...low.slice(3, -1), { ...last, p: mix(last.p, low[low.length - 2].p, 0.04) }]
    sweep(run, () => [{ d: 1.8, z: 5.1, part: brick }, { d: 1.8, z: 6.6, part: stone }, { d: 2.1, z: 6.6, part: stone }, { d: 2.1, z: 6.1, part: stone }, { d: 8.4, z: 8.8, part: stone }, { d: 8.4, z: 5.1, part: stone }], brick)
    for (let i = 0; i < run.length - 1; i++) for (let d = 2.6; d < 7; d += 1.72) wedge(seats, run[i], run[i + 1], d, 1.25, 0.6, (_, x) => 6.1 + (x - 2.1) * 0.43)
  }
  // columns between the loge and the deck above
  high.forEach((s, i) => { if (i % 2 === 0 && i && i < high.length - 1) post(steel, on(s, 4.5), 16.6, 21.8, 0.4, [1, 0]) })
  low.forEach((s, i) => { if (i % 2 === 0 && i && i < low.length - 1) post(steel, on(s, 11.6), 20.4, 23.4, 0.5, [1, 0]) })
  // ribbon boards on the fascias (photos 2011, 2022)
  const ribbon = (run: St[], d: number, z0: number, z1: number) => sweep(run, () => [{ d: d - 0.14, z: z0, part: window }, { d: d - 0.14, z: z1, part: window }, { d: d + 0.05, z: z1, part: steel }, { d: d + 0.05, z: z0, part: steel }], steel)
  ribbon(low.slice(5, 11), 0, 13.65, 14.75)
  ribbon(high.slice(high.length - 14, high.length - 4), 0, 13.65, 14.75)
}

// Gate towers, lidar: centre u, v in the 45° grid, half sizes of the shaft, top.
type Tower = { u: number; v: number; h: number; k: number; top: number; street: number; faces: string }
const T = (x: number, y: number, h: number, k: number, top: number, street: number, faces: string): Tower => ({ u: (x + y) * Q, v: (y - x) * Q, h, k, top, street, faces })
const TOWERS: Tower[] = [
  T(-84.2, 75.9, 5.3, 4.8, 33.5, 7.6, 'NEW'), // left-field corner
  T(-134.1, 22.6, 4.6, 5.2, 31.9, 5.8, 'N'), T(-133.8, -15.4, 5.3, 4.6, 31.9, 5.4, 'W'), // Gate 2, Eighth and Clark
  T(-100.6, -48.9, 5.7, 5.5, 35.8, 4.7, 'WS'), T(-72.9, -76.2, 5.7, 5.5, 35.8, 4.7, 'WN'), // Gate 3
  T(-22.2, -125.2, 5.1, 5.8, 31.9, 0.9, 'W'), T(17.4, -124.1, 5.8, 5.1, 31.9, 0.7, 'S'), // home plate
  T(137.6, -2.9, 5.0, 5.4, 31.9, 0.8, 'S'), T(136.9, 35.5, 5.3, 5.0, 31.9, 4.7, 'E'), // first base
  T(88, 84.5, 5.7, 5.5, 35.8, 6, 'EWN'), // right-field corner
  T(87.7, -51.2, 4.3, 4.1, 31.9, 0.5, 'S'), T(63.9, -75.2, 4.3, 4.1, 31.9, 0.3, 'S'), // Spruce Street
]
const NW = 116.2, W = -110.6, SE = -101.4, E = 125.9
const RIM = 28.1, COR = 26.7

function cornice(P: Parts, poly: XY[], z0: number, z1: number, out: number, roof: Part, detail: boolean) {
  // three steps growing outward, closed below, about the centre
  const c: XY = [poly.reduce((s, p) => s + p[0], 0) / poly.length, poly.reduce((s, p) => s + p[1], 0) / poly.length]
  const grow = (o: number) => poly.map((p) => { const d = sub2(p, c), l = len2(d); return add2(c, d, 1 + (o * Math.SQRT2) / l) })
  const h = z1 - z0
  if (!detail) { slab(grow(out), z0 + h * 0.3, z1, P.brick, roof); return }
  slab(grow(out * 0.45), z0, z0 + h * 0.4, P.brick); slab(grow(out), z0 + h * 0.4, z1, P.brick, roof)
}

function shell(P: Parts, low: St[], high: St[], detail: boolean) {
  const { brick, stone, steel, seats, green, window } = P
  const N: Record<string, XY> = { N: [-Q, Q], E: [Q, Q], S: [Q, -Q], W: [-Q, -Q] }
  for (const t of TOWERS) {
    const c = (a: number, b: number): XY => uv(t.u + a * t.h, t.v + b * t.k)
    const sides: [string, XY, XY][] = [['E', c(1, -1), c(1, 1)], ['N', c(1, 1), c(-1, 1)], ['W', c(-1, 1), c(-1, -1)], ['S', c(-1, -1), c(1, -1)]]
    const cap = t.top > 33 ? 2.6 : 2
    for (const [f, p, q] of sides) {
      const L = len2(sub2(q, p)), w = Math.min(4, L * 0.38), hole: Hole[] = t.faces.includes(f) ? [{ u0: L / 2 - w / 2, u1: L / 2 + w / 2, z0: t.street + 3.4, z1: t.top - cap - 3.6, arch: true }] : []
      wall(P, p, q, N[f], 0, t.top - cap * (detail ? 1 : 0.7), hole, detail)
      if (detail && hole.length) { // the square stone tiles by the arch head, the awning over the door
        for (const k of [-1, 1]) { const m = add2(mix(p, q, 0.5), sub2(q, p), (k * (L / 2 - 1.3)) / L); box(stone, [m[0] + N[f][0] * 0.02, m[1] + N[f][1] * 0.02, t.top - cap - 2.6], [[(q[0] - p[0]) / L, (q[1] - p[1]) / L, 0], [N[f][0], N[f][1], 0], [0, 0, 1]], [0.45, 0.1, 0.45], true) }
        if (t.top > 35 && f === 'W') awning(P, mix(p, q, 0.5), N[f], sub2(q, p), 4.4, t.street + 2.9)
      }
    }
    cornice(P, [c(-1, -1), c(1, -1), c(1, 1), c(-1, 1)], t.top - cap, t.top, detail ? 0.7 : 0.6, stone, detail)
  }
  // ---- street walls ---------------------------------------------------------
  const bays = (a: number, b: number, n: number, w: number, z0: number): Hole[] => { const g = (b - a - n * w) / (n - 1 || 1); return Array.from({ length: n }, (_, i) => ({ u0: a + i * (w + g), u1: a + i * (w + g) + w, z0, z1: 24.6 })) }
  const seg = (p: XY, q: XY, n: XY, holes: Hole[], ends = true) => {
    const z1 = COR
    wall(P, p, q, n, 0, z1, holes, detail)
    // cornice and parapet: out over the street, down to the terrace inside
    const e = sub2(q, p), l = len2(e)
    const poly = (a: number, b: number): XY[] => [add2(p, n, a), add2(q, n, a), add2(q, n, b), add2(p, n, b)]
    if (detail) { slab(poly(-1, 0.3), COR, COR + 0.55, brick); slab(poly(-1.0, 0.7), COR + 0.55, RIM, brick, stone) } else slab(poly(-1, 0.6), COR, RIM, brick, stone)
    quad(brick, [at3(add2(p, n, -1), 20.3), at3(add2(q, n, -1), 20.3), at3(add2(q, n, -1), COR), at3(add2(p, n, -1), COR)], [-n[0], -n[1], 0])
    if (ends) for (const [c, k] of [[p, -1], [q, 1]] as [XY, number][]) { // the end reaches 0.4 m past the wall, to the tower beside it; that stub is closed behind
      const E = (d: number, z: number) => at3(add2(c, n, d), z), o: V3 = [(e[0] / l) * k, (e[1] / l) * k, 0]
      quad(brick, [E(0, 0), E(-1.4, 0), E(-1.4, z1), E(0, z1)], o); if (detail) quad(brick, [E(-1, 0), E(-1.4, 0), E(-1.4, z1), E(-1, z1)], [-o[0], -o[1], 0])
    }
    return l
  }
  const [tL, tN, tW, t3n, t3s, tH, tK, tE, tF, tR, tS2, tS1] = TOWERS
  let l = tL.u - tL.h - (tN.u + tN.h)
  seg(uv(tN.u + tN.h, NW), uv(tL.u - tL.h, NW), N.N, bays(3, l - 3, 7, 6.1, 9.2))
  l = tW.v - tW.k - (t3n.v + t3n.k)
  seg(uv(W, tW.v - tW.k), uv(W, t3n.v + t3n.k), N.W, bays(4, l - 4, 3, 7.8, 7))
  l = t3s.v - t3s.k - (tH.v + tH.k)
  seg(uv(W, t3s.v - t3s.k), uv(W, tH.v + tH.k), N.W, bays(10.6, l - 5, 4, 8.2, 5.6))
  seg(uv(tK.u + tK.h, SE), uv(tS1.u - tS1.h, SE), N.S, bays(4, tS1.u - tS1.h - tK.u - tK.h - 3, 5, 8, 3.2))
  seg(uv(tS1.u + tS1.h, SE), uv(tS2.u - tS2.h, SE), N.S, bays(2.4, tS2.u - tS2.h - tS1.u - tS1.h - 2.4, 2, 8, 3.2))
  seg(uv(tS2.u + tS2.h, SE), uv(tE.u - tE.h, SE), N.S, bays(3, tE.u - tE.h - tS2.u - tS2.h - 4, 5, 8, 3.4))
  l = tR.v - tR.k - (tF.v + tF.k)
  seg(uv(E, tF.v + tF.k), uv(E, tR.v - tR.k), N.E, bays(8.4, l - 6.5, 4, 8.2, 8))
  // the rounded corners at the gates, with round-headed openings (photo 2014)
  // and the curved steel arch on their rim
  const W2: XY[] = [uv(tW.u, tW.v + tW.k), [-144.4, -3.6], [-145.7, 4.0], [-143.5, 13.6], uv(tN.u - tN.h, tN.v)].reverse() as XY[]
  const H2: XY[] = [uv(tH.u, tH.v - tH.k), [-10.6, -136.2], [-3.4, -137.4], [4.4, -136.2], uv(tK.u - tK.h, tK.v)]
  const E2: XY[] = [uv(tE.u + tE.h, tE.v), [147.4, 9.2], [148.4, 16.0], [147.0, 23.6], uv(tF.u, tF.v - tF.k)]
  const corner = (pts: XY[], street: number) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1], L = len2(sub2(q, p)), n = outN(q, p), w = Math.min(4.4, L * 0.5)
      const flip: XY = n[0] * (p[0] - 0) + n[1] * (p[1] + 0) < 0 ? [-n[0], -n[1]] : n
      seg(p, q, flip, [{ u0: L / 2 - w / 2, u1: L / 2 + w / 2, z0: street + 4.2, z1: 23.4, arch: true }], false)
      if (detail) {
        awning(P, mix(p, q, 0.5), flip, sub2(q, p), w + 0.4, street + 3.6)
        const a = add2(p, flip, -0.4), b = add2(q, flip, -0.4), up = (z: number) => z
        bar(steel, at3(a, up(31.2)), at3(b, up(31.2)), 0.5); bar(steel, at3(a, up(29.4)), at3(b, up(29.4)), 0.35)
        for (let k = 0; k < 3; k++) { const c = mix(a, b, k / 3), d = mix(a, b, (k + 1) / 3); bar(steel, at3(c, RIM), at3(c, 31.2), 0.35, 0.35, [1, 0, 0]); bar(steel, at3(c, 29.4), at3(d, 31.2), 0.22) }
      } else bar(steel, at3(add2(p, flip, -0.4), 30.6), at3(add2(q, flip, -0.4), 30.6), 0.6, 1.4)
    }
  }
  corner(W2, 5.6); corner(H2, 0.8); corner(E2, 3)

  // ---- terraces: 27 m behind home and first base, 20.5 m behind third -------
  const inside = (n: XY, p: XY): XY => add2(p, n, -0.99)
  const ringH = high.map((s) => on(s, 10.55)), ringL = low.map((s) => on(s, 8.5))
  const gN = uv(t3n.u, t3n.v), gate0 = on(high[0], 10.55)
  // corner fans need an inner line too
  const inset = (pts: XY[]) => pts.map((p) => add2(p, [-(p[0]) / len2(p), -(p[1]) / len2(p)], 0.9) as XY)
  // the same measured square to each facet: past the glass (0.8 m in), short of the wall's back (1 m)
  const insetSq = (pts: XY[], d: number) => pts.map((p, i) => {
    const N = [i - 1, i].filter((k) => k >= 0 && k < pts.length - 1).map((k) => { const n = outN(pts[k], pts[k + 1]); return n[0] * p[0] + n[1] * p[1] > 0 ? [-n[0], -n[1]] as XY : n })
    const m: XY = N.length > 1 ? [N[0][0] + N[1][0], N[0][1] + N[1][1]] : N[0]
    return add2(p, m, d / (m[0] * N[0][0] + m[1] * N[0][1]))
  })
  const lastH = high[high.length - 1], j1 = on(lastH, 23)
  const hi: XY[] = [...ringH, j1, uv(tR.u - tR.h + 0.5, tR.v - tR.k + 1), uv(E - 0.99, tR.v - tR.k + 1),
    uv(E - 0.99, tF.v + 1), ...inset(E2).reverse(), uv(tE.u, SE + 0.99), uv(tK.u, SE + 0.99), ...inset(H2).reverse(), uv(tH.u - tH.h + 0.2, tH.v), uv(tH.u - tH.h + 0.2, tH.v + tH.k - 0.1), uv(W + 0.99, tH.v + tH.k - 0.1), uv(W + 0.99, t3s.v), uv(W + 2.4, t3s.v), uv(W + 2.4, t3n.v), gN]
  const lo: XY[] = [...ringL].reverse()
  const a0 = low[0]
  const lowPoly: XY[] = [...lo, on(a0, 20), uv(tL.u, tL.v - tL.k + 1), uv(tL.u, NW - 0.99), uv(tN.u, NW - 0.99), ...insetSq(W2, 0.97), uv(W + 0.99, tW.v), uv(W + 0.99, t3n.v), gN, on(high[0], 10.55)]
  const cap = (poly: XY[], z: number) => { const ccw = triangulate(poly); const A = poly.reduce((a, p, i) => { const q = poly[(i + 1) % poly.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0); const o = A < 0 ? [...poly].reverse() : poly; void ccw; for (const [i, j, k] of triangulate(o)) stone.tri(at3(o[i], z), at3(o[j], z), at3(o[k], z)) }
  cap(hi, 27); cap(lowPoly, 20.5)
  // walls where the building ends: the step between the terraces and the two ends of the stand
  const face = (part: Part, a: XY, b: XY, z0: number, z1: number, n: XY) => quad(part, [at3(a, z0), at3(b, z0), at3(b, z1), at3(a, z1)], [n[0], n[1], 0])
  const slabWall = (a: XY, b: XY, z0: number, z1: number) => { const n = outN(a, b); slab([a, b, add2(b, n, -0.5), add2(a, n, -0.5)], z0, z1, brick) }
  slabWall(on(high[0], 10.55), gN, 18.4, 26.95)
  slabWall(on(high[0], 5.11), on(high[0], 10.5), 5.25, 21.65)
  const eL: XY = [Q, Q]
  face(brick, on(a0, 8.5), on(a0, 8.6), 5.2, 20.5, eL); face(brick, on(a0, 8.6), on(a0, 20), 0, 20.5, eL); face(brick, on(a0, 20), uv(tL.u, tL.v - tL.k + 1), 0, 20.5, eL)
  const eR: XY = [-Q, Q]
  face(brick, on(lastH, 5), on(lastH, 8.6), 5.2, 21.7, eR); face(brick, on(lastH, 8.6), on(lastH, 10.6), 0, 21.7, eR); face(brick, on(lastH, 10.6), j1, 0, 27, eR); face(brick, j1, uv(tR.u - tR.h + 0.5, tR.v - tR.k + 1), 0, 27, eR)

  // ---- on the terraces (lidar boxes) ------------------------------------------
  const block = (u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, trim = detail, cap = stone) => {
    const p = [uv(u0, v0), uv(u1, v0), uv(u1, v1), uv(u0, v1)]
    prism(p, z0, trim ? z1 - 0.5 : z1, brick, trim ? null : stone); if (trim) slab([uv(u0 - 0.3, v0 - 0.3), uv(u1 + 0.3, v0 - 0.3), uv(u1 + 0.3, v1 + 0.3), uv(u0 - 0.3, v1 + 0.3)], z1 - 0.5, z1, cap)
  }
  block(-66.8, -14.5, SE + 1.3, SE + 7, 26.9, 30.9) // Spruce Street side
  block(-1.6, 19.4, SE + 1.3, SE + 6.6, 26.9, 30.9)
  block(32, 87, SE + 1.3, SE + 7.2, 26.9, 30.9)
  // the club house over Gate 3
  block(-107, -94.5, 9.5, 24.5, 26.9, 30.9, detail, green)
  block(-73, -55, NW - 15, NW - 9, 20.4, 24); block(-70, -16, NW - 8.4, NW - 1.4, 20.4, 24); for (const [a, b] of detail ? [[45, 61], [63, 77]] : [[45, 77]]) block(W + 2, W + 9.5, a, b, 20.4, 24)
  if (detail) {
    for (const [x, y, a, h, k] of [[-3.3, -106.5, 0, 6.4, 1.9], [-18, -105.7, 0.12, 6, 1.9], [12, -105.5, -0.17, 6, 2], [-3, -127, 0, 4.6, 2.9], [110, -11.5, 0.98, 6, 1.9], [121.6, 46.7, -Math.PI / 4, 4.2, 2.4], [136, 15, 1.45, 7, 4.2]] as [number, number, number, number, number][])
      box(brick, [x, y, 28.8], [[Math.cos(a), Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0], [0, 0, 1]], [h, k, 1.9])
    for (const [x, y, a, h, k] of [[-117.5, 7, -1.34, 10.5, 5.6], [-112, -14, -1.34, 5, 3]] as [number, number, number, number, number][])
      box(brick, [x, y, 22.2], [[Math.cos(a), Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0], [0, 0, 1]], [h, k, 1.8])
  }

  // ---- Gate 3: steel front between the towers, truss arch, the script on top ----
  const v0 = t3s.v + t3s.k, v1 = t3n.v - t3n.k, G = v1 - v0, s0 = 4.7
  const g = (k: number, u = W): XY => uv(u, v1 - k * G) // k from the north tower (left as seen from Eighth Street)
  const deep = W + 2.4
  face(window, g(0, deep), g(1, deep), 0, 20.2, N.W); face(brick, g(0, deep), g(1, deep), 20.2, 27, N.W)
  const beam = (za: number, zb: number, o0: number, o1: number, p = steel) => slab([g(0, W + o0), g(1, W + o0), g(1, W + o1), g(0, W + o1)], za, zb, p)
  beam(26.4, RIM, -0.9, 2.5); beam(19.2, 20.6, -0.7, 2.5)
  const cols = detail ? 10 : 4
  for (let i = 0; i <= cols; i++) { const k = 0.012 + (0.976 * i) / cols; post(steel, g(k, W - 0.2), 0, 26.5, detail ? 0.6 : 0.8, N.W) }
  { // the arch
    const rise = 5.8, base = s0 + 6, H = G - 1.2, R = (H * H / 4 + rise * rise) / (2 * rise), M = detail ? 14 : 6, half = Math.asin(H / 2 / R)
    const X = (i: number, r: number): V3 => { const t = -half + (2 * half * i) / M; const p = uv(W - 0.95, (v0 + v1) / 2 - (R + r) * Math.sin(t)); return at3(p, base + rise - R + (R + r) * Math.cos(t)) }
    for (let i = 0; i < M; i++) {
      bar(steel, X(i, 0), X(i + 1, 0), 0.7, 0.5)
      if (detail) { bar(steel, X(i, 1.7), X(i + 1, 1.7), 0.7, 0.5); bar(steel, X(i + (i % 2), 0), X(i + 1 - (i % 2), 1.7), 0.35, 0.3) } else bar(steel, X(i, 1), X(i + 1, 1), 0.7, 2)
    }
  }
  if (detail) {
    // turnstile doors under the arch, and the terrace rail
    for (let i = 0; i < 6; i++) { const k = 0.2 + i * 0.12; box(stone, at3(g(k, deep - 0.12), s0 + 1.7), [[Q, -Q, 0], [Q, Q, 0], [0, 0, 1]], [0.25, 0.15, 1.7], true) }
    // green awnings of the club house
    slab([g(-0.02, W + 6.3), g(0.19, W + 6.3), g(0.19, W + 14), g(-0.02, W + 14)], 29.2, 29.6, green)
    // St. Louis Cardinals, traced from the photo of 6 July 2017, about 19 m long
    const pen = scriptCardinals(), S = 19.6 / 2225
    strokes(seats, pen.paths, { width: 42, depth: 0.45, back: true, place: (x, y, w) => { const p = uv(W + 2.1 - w, (v0 + v1) / 2 - (x - 1197) * S); return at3(p, 29.35 + (485 - y) * S) } })
    const rail = (z: number) => bar(steel, at3(uv(W + 2.35, (v0 + v1) / 2 + 9), z), at3(uv(W + 2.35, (v0 + v1) / 2 - 9), z), 0.3, 0.3)
    rail(29.9); rail(31.1)
    for (let i = 0; i < 6; i++) { const p = uv(W + 2.35, (v0 + v1) / 2 - 8.7 + i * 3.48); bar(steel, at3(p, 26.8), at3(p, 31.2), 0.3, 0.3, [1, 0, 0]) }
  } else {
    slab([g(0.18, W + 1.6), g(0.82, W + 1.6), g(0.82, W + 2.2), g(0.18, W + 2.2)], 29.6, 32, seats)
    for (const k of [0.25, 0.75]) post(steel, g(k, W + 1.9), 27, 29.7, 0.5, N.W)
  }
}

/** A curved canvas awning on a wall: centre of the wall line, outward n. */
function awning(P: Parts, c: XY, n: XY, along: XY, w: number, z: number) {
  const l = len2(along), e: XY = [along[0] / l, along[1] / l]
  const pr: [number, number][] = [[-0.05, 1.5], [0.9, 1.3], [1.6, 0.7], [1.9, 0], [-0.05, 0]]
  const X = (k: number, i: number): V3 => at3(add2(add2(c, e, (k * w) / 2), n, pr[i][0]), z + pr[i][1])
  for (let i = 0; i < 4; i++) { const a = pr[i], b = pr[i + 1]; quad(P.green, [X(-1, i), X(1, i), X(1, i + 1), X(-1, i + 1)], [n[0] * (a[1] - b[1]), n[1] * (a[1] - b[1]), b[0] - a[0]]) }
  for (const k of [-1, 1]) for (let i = 1; i < 4; i++) quad(P.green, [X(k, 0), X(k, i), X(k, i + 1), X(k, i + 1)], [e[0] * k, e[1] * k, 0])
}

/** "St. Louis Cardinals", centre-lines in photo pixels (v is flipped by `place`). */
function scriptCardinals() {
  const pen = new Pen(), L = (...p: Pt[]) => { pen.moveTo(p[0]); for (const q of p.slice(1)) pen.lineTo(q) }
  const O = (x: number, y: number, a: number, b: number) => { const p: Pt[] = []; for (let i = 0; i <= 10; i++) { const t = (2 * Math.PI * i) / 10, dx = a * Math.cos(t), dy = b * Math.sin(t); p.push([x + dx - dy * 0.22, y + dy]) } p[10] = p[0]; L(...p) }
  L([300, 165], [300, 125], [250, 108], [190, 130], [160, 185], [185, 245], [250, 285], [295, 340], [280, 405], [215, 440], [140, 425], [108, 375], [135, 330], [185, 348])
  L([412, 180], [375, 330], [385, 372]); L([342, 252], [445, 250])
  L([440, 362], [482, 362])
  L([700, 190], [712, 140], [672, 118], [620, 155], [585, 240], [560, 345], [542, 432]); L([440, 480], [520, 440], [620, 440], [700, 465], [768, 492])
  O(685, 305, 45, 58)
  L([735, 252], [805, 240], [780, 335], [800, 366], [850, 340], [880, 238]); L([880, 238], [858, 335], [885, 366], [925, 345])
  L([957, 238], [932, 340], [960, 366], [1005, 345], [1068, 238], [1095, 320], [1065, 366], [1015, 358]); L([1065, 366], [1122, 356])
  L([950, 172], [985, 172])
  L([1425, 160], [1432, 115], [1375, 100], [1300, 140], [1245, 230], [1222, 330], [1265, 412], [1350, 438], [1460, 428], [1545, 440])
  O(1388, 305, 40, 58); L([1448, 236], [1425, 335], [1450, 366], [1490, 335], [1530, 240])
  L([1548, 236], [1515, 366]); L([1535, 262], [1610, 238])
  O(1655, 305, 40, 58); L([1738, 160], [1697, 335], [1722, 366], [1765, 335], [1797, 238])
  L([1797, 238], [1768, 335], [1790, 366], [1822, 350]); L([1786, 166], [1822, 166])
  L([1848, 238], [1815, 368]); L([1835, 290], [1862, 246], [1912, 246], [1890, 350], [1945, 352])
  O(1992, 305, 40, 58); L([2058, 236], [2032, 335], [2058, 366], [2100, 330], [2162, 160])
  L([2162, 160], [2115, 335], [2140, 366], [2185, 345], [2250, 236], [2285, 320], [2255, 366], [2200, 358]); L([2255, 366], [2315, 346])
  return pen
}

// ---------------------------------------------------------------------------
/** A block of bleachers: front edge a→b, back edge d→c, solid to the ground. */
function stand(P: Parts, a: XY, b: XY, c: XY, d: XY, zf: number, zb: number, aisles: number, detail: boolean, z0 = 0, side: Part = P.brick, first = 0.12) {
  const { stone, seats } = P
  const f = (p: XY, z: number) => at3(p, z)
  const ctr: XY = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4]
  const faces: [XY, XY, number, number][] = [[a, b, zf, zf], [b, c, zf, zb], [c, d, zb, zb], [d, a, zb, zf]]
  for (const [p, q, zp, zq] of faces) { const n = outN(p, q), m = mix(p, q, 0.5), s = n[0] * (m[0] - ctr[0]) + n[1] * (m[1] - ctr[1]) < 0 ? -1 : 1; quad(side, [f(p, z0), f(q, z0), f(q, zq), f(p, zp)], [n[0] * s, n[1] * s, 0]) }
  if (!detail) quad(seats, [f(a, zf), f(b, zf), f(c, zb), f(d, zb)], [0, 0, 1])
  if (z0 > 0) quad(side, [f(a, z0), f(b, z0), f(c, z0), f(d, z0)], [0, 0, -1])
  if (!detail) return
  const depth = (len2(sub2(d, a)) + len2(sub2(c, b))) / 2, n = Math.max(2, Math.round(depth / 1.75)), rise = (zb - zf) / n, w = Math.min(0.82, 0.5 / rise)
  // the concrete row by row, so that a stand narrowing to one side stays true
  for (let i = 0; i < n; i++) quad(stone, [f(mix(a, d, i / n), lerp(zf, zb, i / n)), f(mix(b, c, i / n), lerp(zf, zb, i / n)), f(mix(b, c, (i + 1) / n), lerp(zf, zb, (i + 1) / n)), f(mix(a, d, (i + 1) / n), lerp(zf, zb, (i + 1) / n))], [0, 0, 1])
  for (let i = 0; i < n; i++) for (let k = 0; k < aisles; k++) {
    const t0 = (i + (i ? 0.12 : first)) / n, t1 = (i + 0.12 + w) / n
    const A = mix(a, d, t0), B = mix(b, c, t0), A2 = mix(a, d, t1), B2 = mix(b, c, t1), L = len2(sub2(B, A)), g = 0.55 / L
    const u0 = k / aisles + g, u1 = (k + 1) / aisles - g
    const za = lerp(zf, zb, t0), zk = lerp(zf, zb, t1) - 0.05
    const F0 = mix(A, B, u0), F1 = mix(A, B, u1), K0 = mix(A2, B2, u0), K1 = mix(A2, B2, u1), h = 0.48
    const nn = outN(A, B), ss = nn[0] * (A[0] - A2[0]) + nn[1] * (A[1] - A2[1]) < 0 ? -1 : 1, e = sub2(B, A)
    quad(seats, [f(F0, za - 0.15), f(F1, za - 0.15), f(F1, za + h), f(F0, za + h)], [nn[0] * ss, nn[1] * ss, 0])
    quad(seats, [f(F0, za + h), f(F1, za + h), f(K1, zk), f(K0, zk)], [0, 0, 1])
    quad(seats, [f(F0, za - 0.15), f(F0, za + h), f(K0, zk), f(K0, zk)], [-e[0], -e[1], 0]); quad(seats, [f(F1, za - 0.15), f(F1, za + h), f(K1, zk), f(K1, zk)], [e[0], e[1], 0])
  }
}
/** A free-standing wall along a line, 0.5 m thick, closed. */
function fence(p: Part, pts: XY[], z0: number, z1: number, t = 0.5) {
  for (let i = 0; i < pts.length - 1; i++) { const n = outN(pts[i], pts[i + 1]); slab([pts[i], pts[i + 1], add2(pts[i + 1], n, t), add2(pts[i], n, t)], z0, z1, p) }
}

function outfield(P: Parts, a0: St, j1: St, detail: boolean) {
  const { brick, stone, steel, seats, green, window } = P
  // field wall across the outfield, 2.2 m, green pads (lidar, photos)
  const wallTop = 2.25
  fence(green, [[-61.2, 57.3], [-43.4, 75.8]], 0, wallTop, -0.4) // left bullpen
  fence(green, [[-43.4, 75.8], [-17.6, 83.7], [6.9, 84.3], [33.6, 75.8]], 0, wallTop + 0.05, -0.5)
  fence(green, [[33.6, 75.8], [51.6, 58]], 0, wallTop, -0.4) // right bullpen
  // left-field corner under the end of the deck
  const pw = on(a0, a0.dw + 0.4)
  stand(P, add2(pw, [0.35, 0.3]), [-61.4, 57.6], [-72, 68.2], [-76.4, 62.8], 2.6, 5.4, 2, detail, 0, green)
  // over the left bullpen, and the big left-field bleachers
  stand(P, [-65.6, 64.5], [-49.8, 81.4], [-55.3, 88.4], [-71.6, 69.8], 4.8, 7.5, 3, detail, 0, green)
  stand(P, [-49.3, 81.9], [-43.5, 76.6], [-54.8, 94.6], [-57.2, 91], 2.4, 8.2, 1, detail, 0, green, 0.6)
  stand(P, [-43.4, 76.4], [-30.4, 80.4], [-42, 100.3], [-54.6, 94.8], 2.1, 8.4, 2, detail, 0, green)
  stand(P, [-30.3, 80.4], [-17.6, 84.3], [-17.6, 101], [-41.8, 100.4], 2.1, 7.2, 2, detail, 0, green)
  // right field: lower bleachers, the stand over the bullpen, the corner
  stand(P, [6.9, 84.9], [33.6, 76.4], [42.6, 85.4], [8.1, 96.2], 2.1, 5.3, 3, detail, 0, green)
  stand(P, [41, 81.2], [57.6, 65], [60, 67.4], [43.4, 83.8], 4.3, 5.3, 3, detail, 0, green)
  const jp = on(j1, j1.dw + 0.4)
  stand(P, [52, 58.4], add2(jp, [-0.25, 0.25]), add2(j1.p, [-0.2, 0.2]), [58.6, 65.2], 2.4, 5.2, 2, detail, 0, green)
  prism([[8.1, 96.2], [42.6, 85.4], [43.4, 83.8], [60, 67.4], [69.9, 58.5], on(j1, 5), [54, 81], [45.8, 87.6], [10, 98.3]], 0, 5.25, stone, stone)
  // upper right-field bleachers, on a brick base, up to a 12 m deck
  const B0: XY = [46, 84.6], B1: XY = [70.8, 62.6], B2: XY = [79.4, 70.6], B3: XY = [54, 93.6]
  stand(P, B0, B1, B2, B3, 6.5, 12, 3, detail)
  prism([B3, B2, [84, 74.6], [58, 98.1]], 0, 12, brick, stone)

  // Scoreboard Patio: five stepped terraces with counters (lidar), the brick
  // building with the retired numbers and four green awnings, 17 m.
  const o: XY = [10, 111], e: XY = [0.957, -0.29], f: XY = [0.29, 0.957] // along the board, away from the field
  const X = (s: number, r: number): XY => add2(add2(o, e, s), f, r - 23.7 + 2.6) // r: distance from the bleacher base line in the lidar section
  const rr = (s0: number, s1: number, r0: number, r1: number): XY[] => [X(s0, r0), X(s1, r0), X(s1, r1), X(s0, r1)]
  const S0 = 3.3, S1 = 40.2
  const terr: [number, number, number][] = [[8, 10.6, 8], [10.6, 12.5, 9], [12.5, 14.6, 10], [14.6, 16.6, 11], [16.6, 20.4, 12]]
  for (const [r0, r1, z] of terr) prism(rr(S0, S1, r0, r1), 0, z, brick, stone)
  const counter = (r: number, z: number) => { for (const [a, b] of detail ? [[S0 + 0.2, 13.6], [15, 27.6], [29, S1 - 0.2]] : [[S0 + 0.2, S1 - 0.2]]) slab(rr(a, b, r, r + 0.5), z - 0.02, z + 0.85, detail ? seats : brick) }
  if (detail) for (const [r, z] of [[8.1, 8], [10.7, 9], [12.6, 10], [14.7, 11], [16.7, 12]]) counter(r, z)
  // the building, its plan from the lidar
  const bA = X(S0, 20.4), bB = X(S1, 20.4)
  const bld: XY[] = [bA, bB, [50.6, 104.2], [23.8, 130.2], [13.2, 118.6]]
  for (let i = 1; i < bld.length; i++) { const p = bld[i], q = bld[(i + 1) % bld.length], n = outN(q, p), L = len2(sub2(q, p)); const nn: XY = n[0] * (p[0] - 27) + n[1] * (p[1] - 112) < 0 ? [-n[0], -n[1]] : n; wall(P, p, q, nn, 0, 16.2, L > 14 ? Array.from({ length: Math.floor(L / (detail ? 7 : 12)) }, (_, k, w = L / Math.floor(L / (detail ? 7 : 12))) => ({ u0: k * w + 1.2, u1: (k + 1) * w - 1.2, z0: 8.4, z1: 13.6 })) : [], detail) }
  wall(P, bA, bB, [-f[0], -f[1]], 11.9, 16.2, detail ? [1.6, 10.6, 19.6, 28.6].map((u) => ({ u0: u, u1: u + 6.6, z0: 12.1, z1: 14.6 })) : [], detail)
  slab(bld.map((p) => add2([27, 112], sub2(p, [27, 112]), 1.012)), 16.2, 17, stone)
  if (detail) {
    for (const u of [4.9, 13.9, 22.9, 31.9]) awning(P, X(S0 + u, 20.4), [-f[0], -f[1]], e, 7.2, 13.3)
  }
  // main board: 36.5 × 12.3 m, open steel frame behind (lidar); no sponsor names
  const face3: [V3, V3, V3] = [[e[0], e[1], 0], [-f[0], -f[1], 0], [0, 0, 1]]
  const mb = (s0: number, s1: number, z0: number, z1: number, r: number, t: number, p: Part) => { const c = X((s0 + s1) / 2, r); box(p, [c[0], c[1], (z0 + z1) / 2], face3, [(s1 - s0) / 2, t / 2, (z1 - z0) / 2], true) }
  mb(3.5, 40, 17.2, 29.5, 20.7, 1, steel)
  const cells: [number, number, number, number][] = detail
    ? [[4, 7.9, 23.6, 29], [4, 7.9, 17.7, 23.2], [8.2, 13.2, 17.7, 29], [13.5, 28.5, 20, 29], [13.5, 28.5, 17.7, 19.7], [28.8, 34.2, 20, 29], [28.8, 34.2, 17.7, 19.7], [34.5, 39.5, 17.7, 29]]
    : [[4.2, 12.8, 17.9, 28.8], [13.4, 28.6, 17.9, 28.8], [29.2, 39.3, 17.9, 28.8]]
  for (const [a, b, c, d] of cells) mb(a, b, c, d, 20.2, 0.24, window)
  const legsM = detail ? [4, 11, 18, 25.5, 32.5, 39.5] : [4, 39.5]
  for (const s of legsM) {
    const p = X(s, 25), q = X(s, 21)
    bar(steel, at3(p, 16.9), at3(p, 29.4), 0.5, 0.5, [1, 0, 0]); bar(steel, at3(q, 29.2), at3(p, 29.2), 0.4)
    if (detail) { bar(steel, at3(q, 17.5), at3(p, 23.2), 0.3); bar(steel, at3(p, 23.2), at3(q, 29), 0.3); bar(steel, at3(q, 23.2), at3(p, 23.2), 0.3) }
  }
  for (const z of detail ? [17.6, 23.2, 29.2] : [29.2]) bar(steel, at3(X(4, 25), z), at3(X(39.5, 25), z), 0.4)
  // the frame on top with the two Cardinals and the clock
  const F = X(0, 21.2)
  const fp = (s: number, z: number): V3 => at3(add2(F, e, s), z)
  bar(steel, fp(9, 33.2), fp(34, 33.2), 0.35); for (const s of detail ? [9, 14, 19, 24.3, 29, 34] : [9, 34]) bar(steel, fp(s, 29.4), fp(s, 33.4), 0.35, 0.35, [1, 0, 0])
  if (detail) { bar(steel, fp(9, 31.2), fp(34, 31.2), 0.25); for (const [a, b] of [[9, 14], [19, 14], [19, 24.3], [29, 24.3], [29, 34]]) bar(steel, fp(a, 29.6), fp(b, 33.1), 0.22) }
  birds(P, (s, z, w) => { const p = add2(add2(X(0, 20.6), e, 21.6 + s), f, -w); return at3(p, z) }, detail)
  if (detail) { // the retired numbers in a row under the board (photo July 2022)
    const nums = ['1', '2', '6', '9', '10', '14', '17', '20', '23', '24', '42', '45', '85'], us = [6.5, 8.05, 9.7, 11.35, 13.5, 15.75, 18.05, 20.6, 23.5, 26.15, 28.8, 31.5, 34]
    nums.forEach((t, i) => [...t].forEach((ch, k) => {
      const q = digit(ch), w = 0.62
      strokes(stone, q, { width: 0.2, depth: 0.12, place: (u, v, d) => { const p = add2(X(us[i] + (k - (t.length - 1) / 2) * 0.86 - w / 2 + u * w, 20.4), f, -d); return at3(p, 15.35 + v * 0.75 - 0.35 + 0.1) } })
    }))
  }

  // second board: 24.4 × 14 m, WORLD CHAMPIONS and eleven title pennants
  const o2: XY = [52.6, 95.6], e2: XY = [0.756, -0.654], f2: XY = [0.654, 0.756]
  const Y = (s: number, r: number): XY => add2(add2(o2, e2, s), f2, r)
  const ax2: [V3, V3, V3] = [[e2[0], e2[1], 0], [-f2[0], -f2[1], 0], [0, 0, 1]]
  const sb = (s0: number, s1: number, z0: number, z1: number, r: number, t: number, p: Part) => { const c = Y((s0 + s1) / 2, r); box(p, [c[0], c[1], (z0 + z1) / 2], ax2, [(s1 - s0) / 2, t / 2, (z1 - z0) / 2], true) }
  sb(0, 24.4, 15.6, 29.5, 0, 1, steel)
  for (const [a, b, c, d] of (detail ? [[0.5, 7.3, 25, 29], [7.6, 16.6, 25, 29], [0.5, 16.6, 20.3, 24.7], [16.9, 23.9, 20.3, 29], [0.5, 23.9, 18, 20]] : [[0.6, 16.4, 18.4, 28.9], [17, 23.8, 18.4, 28.9]]) as [number, number, number, number][]) sb(a, b, c, d, -0.5, 0.24, window)
  if (detail) sb(0.5, 23.9, 15.9, 17.7, -0.5, 0.24, seats)
  for (const s of detail ? [0.5, 6.4, 12.2, 18, 23.9] : [0.6, 23.8]) {
    const p = Y(s, 5), q = Y(s, 0.2)
    bar(steel, at3(q, 11.8), at3(q, 15.8), 0.6, 0.6, [1, 0, 0]); bar(steel, at3(p, 6), at3(p, 29.4), 0.5, 0.5, [1, 0, 0]); bar(steel, at3(q, 29.2), at3(p, 29.2), 0.4)
    if (detail) { bar(steel, at3(q, 16), at3(p, 22), 0.3); bar(steel, at3(p, 22), at3(q, 29), 0.3) }
  }
  for (const z of detail ? [16, 22, 29.2] : [29.2]) bar(steel, at3(Y(0.5, 5), z), at3(Y(23.9, 5), z), 0.4)
  if (detail) {
    const letters = champions(), U = 19.6 / letters.w
    sb(1.2, 23.2, 30.3, 31.1, 0.12, 0.2, steel)
    strokes(stone, letters.paths, { width: 0.25, depth: 0.3, back: true, place: (u, v, w) => at3(Y(2.2 + u * U, -0.02 - w), 30.05 + v * 1.3) })
    for (let i = 0; i < 11; i++) { const s = 1.6 + i * 2.12, p = Y(s, 0.4); bar(steel, at3(p, 29.4), at3(p, 33.4), 0.2, 0.2, [1, 0, 0]); sb(s - 0.5, s + 0.5, 31.75, 32.35, 0.24, 0.16, stone); quad2(P, seats, Y(s + 0.08, 0.4), e2, 0.55, 32.6, 33.4) }
  } else sb(1.6, 22.4, 29.9, 31.3, 0, 0.5, stone)

  // batter's eye (lidar, photos 2022 and 2025): a black screen over the lawn,
  // the bar deck on it at 12 m, a hipped slate roof, a plain sign frame
  const eye = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  prism(eye(-16.6, 6.6, 103, 114.6), 0, 12, steel, stone)
  slab(eye(-17, 7, 102.5, 103), 5.2, 13, steel)
  if (detail) { // recessed panels in the black screen, service doors behind
    slab(eye(-17, 7, 102.3, 102.5), 8, 8.3, steel)
    slab(eye(-17, -16.8, 103, 114.6), 12, 13, steel); slab(eye(6.8, 7, 103, 114.6), 12, 13, steel); slab(eye(-17, 7, 114.4, 114.6), 12, 13, steel)
    slab(eye(-13, 3, 107, 110.5), 11.9, 14.6, brick)
    for (const x of [-12.5, -5, 2.5]) slab(eye(x - 1.6, x + 1.6, 114.6, 114.8), 8.3, 10.8, window)
  }
  for (const [x, y] of detail ? [[-15.4, 104.4], [-9, 104.4], [-1, 104.4], [5.4, 104.4], [-15.4, 113], [-9, 113], [-1, 113], [5.4, 113]] : [[-15, 104.4], [5, 104.4], [-15, 113], [5, 113]]) post(steel, [x, y], 11.9, 16.9, 0.4, [1, 0])
  {
    const r = eye(-17.2, 7.2, 103.6, 113.8), z = 16.8, rz = 18.6, g0: V3 = [-12.6, 108.7, rz], g1: V3 = [2.6, 108.7, rz], c = r.map((p) => at3(p, z)), b = r.map((p) => at3(p, z - 0.35))
    quad(steel, [c[0], c[1], g1, g0], [0, -1, 2]); quad(steel, [c[2], c[3], g0, g1], [0, 1, 2]); quad(steel, [c[1], c[2], g1, g1], [1, 0, 1]); quad(steel, [c[3], c[0], g0, g0], [-1, 0, 1])
    for (let i = 0; i < 4; i++) { const n = outN(r[i], r[(i + 1) % 4]); quad(steel, [b[i], b[(i + 1) % 4], c[(i + 1) % 4], c[i]], [n[0], n[1], 0]) }
    quad(steel, b, [0, 0, -1])
    slab(eye(-9, -1, 108.2, 109.2), 18, 21.6, steel); if (detail) slab(eye(-8.6, -1.4, 107.98, 108.2), 18.9, 21.3, green)
  }
  // the party deck beside it: posts, a deck at 11 m, a curved green awning
  {
    const c: XY = [-25.4, 104], a: XY = [0.965, 0.262], b: XY = [-0.262, 0.965], Z = (x: number, y: number): XY => add2(add2(c, a, x), b, y)
    const R = (x0: number, x1: number, y0: number, y1: number) => [Z(x0, y0), Z(x1, y0), Z(x1, y1), Z(x0, y1)]
    slab(R(-5.4, 5.4, -4.4, 5.2), 10.4, 11, stone); slab(R(-5.4, 5.4, -4.6, -4.4), 10.4, 12, green)
    for (const x of detail ? [-5, 0, 5] : [-5, 5]) for (const y of [-4, 3.7]) post(steel, Z(x, y), 0, x ? 14.42 : 15.4, 0.35, a)
    if (detail) { slab(R(-5.4, -5.2, -4.4, 5.2), 11, 12, green); slab(R(5.2, 5.4, -4.4, 5.2), 11, 12, green); slab(R(-4.6, 4.6, 1.8, 4.6), 7.4, 10.5, brick) }
    const M = detail ? 6 : 3, pr = Array.from({ length: M + 1 }, (_, i) => { const t = (Math.PI * i) / M; return [-5.7 * Math.cos(t), 14 + 1.6 * Math.sin(t)] as [number, number] })
    for (let i = 0; i < M; i++) {
      const [x0, z0] = pr[i], [x1, z1] = pr[i + 1], q = (o: number) => [at3(Z(x0, -4.8), z0 - o), at3(Z(x1, -4.8), z1 - o), at3(Z(x1, 4), z1 - o), at3(Z(x0, 4), z0 - o)]
      quad(green, q(0), [0, 0, 1]); quad(green, q(0.3), [0, 0, -1])
      const u = q(0), w = q(0.3); quad(green, [u[0], u[1], w[1], w[0]], [-b[0], -b[1], 0]); quad(green, [u[2], u[3], w[3], w[2]], [b[0], b[1], 0])
      if (i === 0) quad(green, [u[0], u[3], w[3], w[0]], [-a[0], -a[1], 0]); if (i === M - 1) quad(green, [u[1], u[2], w[2], w[1]], [a[0], a[1], 0])
    }
  }
  // foul poles, dugouts
  if (detail) {
    bar(stone, [-77.6, 39.4, 0], [-77.6, 39.4, 27], 0.4, 0.4, [1, 0, 0]); bar(stone, [66.6, 40.6, 0], [66.6, 40.6, 27], 0.4, 0.4, [1, 0, 0])
  }
  for (const [p, q] of [[[-43.6, -21.6], [-26.6, -38.6]], [[18.6, -36.8], [35.2, -20.6]]] as [XY, XY][]) {
    const n = outN(p, q), l = add2(p, n, -0.3), r = add2(q, n, -0.3)
    if (!detail) { prism([l, r, add2(r, n, 4.6), add2(l, n, 4.6)], 0, 1.5, green, green); continue }
    slab([l, r, add2(r, n, 4.3), add2(l, n, 4.3)], 0, 1.35, window)
    slab([add2(l, n, -0.2), add2(r, n, -0.2), add2(r, n, 4.6), add2(l, n, 4.6)], 1.35, 1.6, green)
    if (detail) for (let i = 0; i <= 5; i++) post(steel, add2(mix(l, r, 0.02 + 0.192 * i), n, 0.02), 0, 1.4, 0.25, n)
  }
}
/** A small pennant, both faces. */
function quad2(P: Parts, part: Part, p: XY, e: XY, w: number, z0: number, z1: number) {
  const q = add2(p, e, w), n: XY = [-e[1], e[0]]
  slab([p, q, add2(q, n, 0.08), add2(p, n, 0.08)], z0, z1, part)
}

const DIG: Record<string, Pt[][]> = {
  '0': [[[0, 0.3], [0, 1.1], [0.3, 1.4], [0.7, 1.4], [1, 1.1], [1, 0.3], [0.7, 0], [0.3, 0], [0, 0.3]]], '1': [[[0.2, 1.1], [0.55, 1.4], [0.55, 0]], [[0.2, 0], [0.9, 0]]],
  '2': [[[0, 1.05], [0.25, 1.4], [0.75, 1.4], [1, 1.1], [0.9, 0.75], [0, 0], [1, 0]]], '3': [[[0, 1.2], [0.3, 1.4], [0.75, 1.4], [1, 1.1], [0.7, 0.75], [1, 0.4], [0.75, 0], [0.3, 0], [0, 0.2]], [[0.35, 0.75], [0.7, 0.75]]],
  '4': [[[0.75, 0], [0.75, 1.4], [0, 0.4], [1.05, 0.4]]], '5': [[[1, 1.4], [0.1, 1.4], [0.05, 0.8], [0.7, 0.85], [1, 0.5], [0.75, 0], [0, 0.1]]],
  '6': [[[0.9, 1.3], [0.4, 1.4], [0, 0.9], [0, 0.3], [0.3, 0], [0.75, 0], [1, 0.4], [0.7, 0.8], [0.05, 0.6]]], '7': [[[0, 1.4], [1, 1.4], [0.4, 0]]],
  '8': [[[0.3, 0.75], [0, 1.1], [0.3, 1.4], [0.7, 1.4], [1, 1.1], [0.7, 0.75], [1, 0.35], [0.7, 0], [0.3, 0], [0, 0.35], [0.3, 0.75]]], '9': [[[0.1, 0.1], [0.6, 0], [1, 0.5], [1, 1.1], [0.7, 1.4], [0.25, 1.4], [0, 1], [0.3, 0.6], [0.95, 0.8]]],
}
const digit = (c: string) => DIG[c].map((p) => p.map(([u, v]) => [u, v * 1.0] as Pt))

/** WORLD CHAMPIONS, wide block capitals with a taller W and C (photo July 2022). */
function champions() {
  const G: Record<string, [number, Pt[][]]> = {
    W: [1.5, [[[0, 1], [0.35, 0], [0.75, 0.9], [1.15, 0], [1.5, 1]]]], O: [1.05, [[[0.3, 0], [0, 0.3], [0, 0.7], [0.3, 1], [0.75, 1], [1.05, 0.7], [1.05, 0.3], [0.75, 0], [0.3, 0]]]],
    R: [0.95, [[[0, 0], [0, 1], [0.7, 1], [0.9, 0.75], [0.7, 0.5], [0, 0.5]], [[0.5, 0.5], [0.95, 0]]]], L: [0.8, [[[0, 1], [0, 0], [0.8, 0]]]], D: [1, [[[0, 0], [0, 1], [0.65, 1], [1, 0.7], [1, 0.3], [0.65, 0], [0, 0]]]],
    C: [1.05, [[[1.05, 0.8], [0.75, 1], [0.3, 1], [0, 0.7], [0, 0.3], [0.3, 0], [0.75, 0], [1.05, 0.2]]]], H: [0.95, [[[0, 0], [0, 1]], [[0.95, 0], [0.95, 1]], [[0, 0.5], [0.95, 0.5]]]], A: [1.1, [[[0, 0], [0.55, 1], [1.1, 0]], [[0.25, 0.32], [0.85, 0.32]]]],
    M: [1.25, [[[0, 0], [0, 1], [0.625, 0.2], [1.25, 1], [1.25, 0]]]], P: [0.9, [[[0, 0], [0, 1], [0.7, 1], [0.9, 0.75], [0.7, 0.45], [0, 0.45]]]], I: [0.1, [[[0.05, 0], [0.05, 1]]]], N: [1, [[[0, 0], [0, 1], [1, 0], [1, 1]]]],
    S: [0.9, [[[0.9, 0.85], [0.6, 1], [0.2, 1], [0, 0.75], [0.2, 0.55], [0.7, 0.45], [0.9, 0.25], [0.7, 0], [0.25, 0], [0, 0.15]]]],
  }
  let u = 0; const paths: Pt[][] = []
  for (const ch of 'WORLD CHAMPIONS') { if (ch === ' ') { u += 0.7; continue } const [w, p] = G[ch]; for (const q of p) paths.push(q.map(([a, b]) => [a + u, b] as Pt)); u += w + 0.38 }
  return { paths, w: u - 0.38 }
}

/** The two Cardinals on their bats and the clock over the main board, traced from the July 2022 photo. */
function birds(P: Parts, at: (s: number, z: number, w: number) => V3, detail: boolean) {
  const { seats, stone, steel } = P
  const K = 36.5 / 1905 // photo pixels to metres (the board is 1,905 px wide)
  const plate = (part: Part, px: Pt[], w0: number, w1: number, mirror: number) => {
    const q = px.map(([x, y]) => [((x - 843) * K) * mirror, 33.05 + (300 - y) * K] as XY)
    const A = q.reduce((a, p, i) => { const r = q[(i + 1) % q.length]; return a + p[0] * r[1] - r[0] * p[1] }, 0), c = A > 0 ? q : [...q].reverse()
    const o = at(0, 0, 0), front = V(at(0, 0, 1), o, -1), rt = V(at(1, 0, 0), o, -1)
    for (const [i, j, k] of triangulate(c)) { quad(part, [i, j, k, k].map((n) => at(c[n][0], c[n][1], w1)), front); quad(part, [i, j, k, k].map((n) => at(c[n][0], c[n][1], w0)), V([0, 0, 0], front, -1)) }
    c.forEach((p, i) => { const r = c[(i + 1) % c.length], n: V3 = V([0, 0, -(r[0] - p[0])], rt, r[1] - p[1]); quad(part, [at(p[0], p[1], w0), at(r[0], r[1], w0), at(r[0], r[1], w1), at(p[0], p[1], w1)], n) })
  }
  const bird: Pt[] = detail ? [[553, 295], [610, 205], [650, 160], [668, 135], [668, 98], [700, 118], [724, 146], [712, 165], [718, 200], [700, 245], [660, 258], [615, 268], [570, 316]] : [[553, 295], [650, 160], [668, 98], [724, 146], [712, 210], [660, 258], [570, 316]]
  for (const m of [1, -1]) { plate(seats, bird, -0.25, 0.35, m); if (detail) plate(stone, [[560, 215], [572, 210], [768, 290], [755, 316], [640, 262]], -0.12, 0.1, m) }
  const disc = (part: Part, r: number, w0: number, w1: number) => plate(part, Array.from({ length: detail ? 16 : 8 }, (_, i) => { const t = (2 * Math.PI * i) / (detail ? 16 : 8); return [843 + r * Math.cos(t), 210 + r * Math.sin(t)] as Pt }), w0, w1, 1)
  disc(seats, 90, -0.2, 0.3); disc(stone, 64, 0.2, 0.42)
  if (detail) { plate(steel, [[838, 205], [845, 215], [880, 168], [872, 162]], 0.35, 0.52, 1); plate(steel, [[820, 205], [820, 213], [893, 224], [893, 216]], 0.35, 0.52, 1) }
  bar(steel, at(0, 29.3, -0.45), at(0, 36, -0.45), 0.5, 0.5, [1, 0, 0])
}

/** Six light towers, 59.8 m (lidar): two ladder legs at the OSM masts, a rack of lamps on each, an arched truss between. */
const LEGS: [XY, XY, number][] = [
  [[-83.0, 67.0], [-75.9, 74.2], 5], [[-90.5, -43.7], [-98.0, -36.6], 20.4], [[-69.9, -64.2], [-62.4, -71.2], 26.9],
  [[51.5, -75.8], [59.0, -68.2], 26.9], [[83.9, -37.5], [79.0, -47.2], 26.9], [[74.5, 80.6], [82.2, 73.2], 11.8],
]
const TOP = 59.8
function lights(P: Parts, detail: boolean) {
  const { steel, lamp } = P
  for (const [A, B, z0] of LEGS) {
    const L = len2(sub2(B, A)), t: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], M = mix(A, B, 0.5)
    let n: XY = [-t[1], t[0]]
    if (n[0] * (0 - M[0]) + n[1] * (15 - M[1]) < 0) n = [-n[0], -n[1]]
    const X = (s: number, o: number, z: number): V3 => at3(add2(add2(M, t, s), n, o), z)
    const ax: [V3, V3, V3] = [[t[0], t[1], 0], [n[0], n[1], 0], [0, 0, 1]]
    for (const k of [-1, 1]) {
      const c = (k * L) / 2
      for (const o of [-1.05, 1.05]) rod(steel, X(c + o, 0, (z0 + TOP - 0.6) / 2), ax, [0.32, 0.45, (TOP - 0.6 - z0) / 2])
      if (detail) for (let z = z0 + 3; z < 48; z += 3.2) rod(steel, X(c, 0, z), ax, [0.9, 0.2, 0.18], false)
      if (detail) {
        for (let i = 0; i < 6; i++) { const z = 50.3 + i * 1.62; rod(steel, X(c, 0.72, z), ax, [2.5, 0.28, 0.12]); rod(lamp, X(c, 1.12, z + 0.55), ax, [2.4, 0.14, 0.38]) }
        for (const o of [-2.35, 0, 2.35]) rod(steel, X(c + o, 0.72, 54.6), ax, [0.12, 0.3, 5])
      } else { rod(steel, X(c, 0.7, 54.6), ax, [2.5, 0.3, 4.9]); rod(lamp, X(c, 1.06, 54.6), ax, [2.2, 0.1, 4.5]) }
      if (detail) rod(steel, X(c, 0.3, 49.4), ax, [2.6, 1.1, 0.15])
    }
    rod(steel, X(0, 0, 57.6), ax, [L / 2 - 1, 0.35, 0.3], false); rod(steel, X(0, 0.2, 49.2), ax, [L / 2 - 1, 0.5, 0.25], false)
    const half = L / 2 - 1, N = detail ? 6 : 3, za = (u: number) => 48.6 - 2.4 * (u / half) ** 2
    for (let i = 0; i < N; i++) { const a = -half + (2 * half * i) / N, b = a + (2 * half) / N; bar(steel, X(a, 0, za(a)), X(b, 0, za(b)), 0.5, 0.4); if (detail && i !== 2 && i !== 3) bar(steel, X(i < 3 ? a : b, 0, za(i < 3 ? a : b)), X(i < 3 ? b : a, 0, 49), 0.25, 0.25, [0, 0, 1], false) }
  }
}

// ---------------------------------------------------------------------------
// Night: the brick is washed with light below the cornices; glass, boards and
// the lamp racks glow.
const floodBrick = (p: V3, n: V3) => (Math.abs(n[2]) > 0.5 ? 0 : p[2] < 30 ? 0.55 : 0.2)
const materials = (P: Parts) => [
  { part: P.brick, material: { ...finish('busch-brick', 0xb87262), floodlight: floodBrick } },
  { part: P.stone, material: PALETTE.stone },
  { part: P.steel, material: finish('busch-steel', 0x565d66) },
  { part: P.seats, material: finish('busch-red-seats', 0xbd5055) },
  { part: P.green, material: finish('busch-green', 0x4d7467) },
  { part: P.window, material: PALETTE.window },
  { part: P.lamp, material: FLOODLIGHT },
]
if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail)), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    console.log(detail ? 'detail' : 'low', parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    const glb = writeGlb('Busch Stadium', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 63, osm: 'relation/2511955', height: TOP,
    })
    const out = new URL(`../models/stl-busch-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    writeFileSync(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1500000 : 250000)) if (!process.env.OVER) throw new Error('Budget exceeded')
  }
}
