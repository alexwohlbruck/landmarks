/**
 * Weserstadion, Franz-Böhmert-Straße, Bremen: the football ground of SV Werder
 * Bremen, in the shape it has had since the rebuilding of 2008-2011 (facade
 * and roof of photovoltaic panels; both curves moved up to the pitch). The
 * four floodlight masts date from 1978, the round towers of the north stand
 * and the east curve's building from the years before 2005.
 *
 * Frame: x right, y forward, z up, metres, turned by the placement's bearing
 * of 16.2 degrees, so that the pitch lies along x (goals at x -53 and 52) and
 * the towers stand on the north side, +y. z 0 is the pitch, which is also the
 * lowest ground under the plan, in LoD2 (3.3 m NHN) and in the map's terrain
 * alike. The ground outside lies 0.6-1.6 m above it. Because the map's terrain
 * shows the sunken pitch, `elevation` stays 0.
 *
 * Sources
 *  - OSM relation/554776 (outline), parts relation/3286454 and way/232486251,
 *    mast nodes 4818410312-4818410315 (61 m). (c) OpenStreetMap contributors,
 *    ODbL.
 *  - LoD2 building model (2026) and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *    https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *    https://geodienste.bremen.de/wms_dop20_2023
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *    aerials of 9 Sept 2024 by Arne Müseler, CC BY-SA 2.0: 2024 09 09 1147 00
 *    arne mueseler 00056.jpg (overhead, camera solved: masts, roof panels),
 *    Germany bremen stadium.jpg, 2024 09 09 1143 03 arne mueseler 00042
 *    (54008604038).jpg, 2024 09 09 Weserstadion.jpg, 2024 09 09 1146 38 arne
 *    mueseler 00055.jpg, 2024 09 09 1144 06 arne mueseler 00045.jpg; Weser Stadion Photovoltaikanlage 16-7-2014.jpg and
 *    Weser Stadion Blick auf Dach 16-7-2014.jpg (user Clemens 2014, CC BY-SA 3.0
 *    de); Innenansicht Weserstadion.jpg (SVWerder2010, CC BY-SA 4.0, 20 Dec
 *    2024); WeserstadionBremen.jpg (Stefan64, CC0); Weserstadion 2.jpg
 *    (Jakobend, CC0, 8 Oct 2024); Weserstadion-7790.jpg (Matthias Süßen,
 *    CC BY-SA 3.0, 6 Feb 2015); 2014-10-24 Weserstadion (15645611356).jpg
 *    (Ungry Young Man, CC BY 2.0, night).
 *  - Dates, 61 m masts, 51 lamps each: German Wikipedia, "Weserstadion".
 *
 * Measured: outline, the notches at both ends of the east curve, roof heights
 * and slope, opening, facade foot, towers (LoD2, OSM); masts (solved photo).
 * Estimated: the stands' section (rise and number of rows from inside photos),
 * depth of the concourse under the facade, storeys of the
 * towers and of the low blocks, how the 51 lamps of a mast are spread.
 * Invented: the exact layout of the solar arrays, drawn in rings round the
 * opening instead of the real straight blocks; the storeys between the
 * towers; the outline of the two low south-east blocks inside OSM's.
 * Reduced: about half the facade's bars, seat rows as broad steps.
 * Doubts: LED lights under the roof edge were planned for summer 2025; no open
 * photo shows whether the masts still work. They stay as a landmark.
 * Left out: the pitch, advertising, the stair tower by the north-east block,
 * containers and the yard in the north-west, the pool, the Hallenbad and the
 * boathouse (buildings of their own).
 *
 * Lettering: only WERDER BREMEN in the seats (photos of 2024), as plain block
 * letters. The sponsor's name of 2019-2024 is no longer in use.
 *
 * Copyright: the outside of 2008-2011 is a recent building and still protected.
 * This is a simplified rendering of what can be seen from public paths and in
 * openly licensed photos (section 59 UrhG). The inside of the bowl shows only
 * the plain arrangement of tiers, seats and roof. CC0 covers only our modelling.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { face, makeKit, orient, poly, rect, triangulate, type XY } from './bremen-baumwollboerse'

// Distance from the anchor to the roof edge and to the facade's foot, every
// 2.5 degrees from +x turning to +y (LoD2). The jumps are the two notches.
const EDGE = [121, 120.8, 120.6, 120.3, 119.8, 119.5, 118.9, 118.3, 117.6, 116.9, 110, 109, 107.8, 106.4, 104.7, 103, 101.1, 99.3, 97.4, 95.5, 93.6, 91.6, 89.6, 87.5, 85.4, 83.5, 81.8, 80.4, 79.2, 78.1, 77.2, 76.5, 75.9, 75.5, 75.2, 75.1, 75.1, 75.3, 75.6, 76, 76.6, 77.4, 78.3, 79.4, 80.7, 82.2, 83.9, 85.9, 88, 90.1, 92.2, 94.3, 96.2, 98.2, 100.2, 102, 103.8, 105.6, 107.3, 108.9, 110.4, 112, 113.2, 114.5, 115.5, 116.6, 117.5, 118.3, 119, 119.5, 120, 120.3, 120.6, 120.6, 120.6, 120.4, 120.1, 119.7, 119.2, 118.6, 117.7, 116.9, 115.9, 114.9, 113.6, 112.3, 110.8, 109.3, 107.6, 105.7, 103.8, 101.7, 99.2, 96.9, 94.4, 91.9, 89.7, 87.7, 85.9, 84.4, 83.1, 82, 81.1, 80.3, 79.7, 79.3, 79, 78.9, 78.9, 79.1, 79.4, 79.8, 80.5, 81.3, 82.2, 83.4, 84.7, 86.3, 88.1, 90.1, 92.3, 94.9, 97.3, 99.7, 101.8, 104, 105.9, 107.6, 109, 110, 116.5, 117.3, 118, 118.6, 119.1, 119.7, 120, 120.4, 120.8, 121, 121.1, 121.2, 121.2, 121.1]
/** How far the facade's foot stands out: 5 m at both ends, 1.4-3 m along the straights. */
const lean = (deg: number) => { const c = Math.abs(Math.cos((deg * Math.PI) / 180)); return (deg > 180 ? 2.6 : 1.4) + (deg > 180 ? 2.4 : 3.6) * Math.min(1, Math.max(0, (c - 0.45) / 0.42)) }
const NOTCH = [23.75, 323.75]
function edge(deg: number) {
  const k = deg / 2.5, i = Math.floor(k), a = EDGE[i % 144], b = EDGE[(i + 1) % 144]
  if (Math.abs(a - b) > 5) return deg % 360 < (NOTCH.find((n: number) => Math.abs(n - deg) < 3) as number) ? a : b
  return a + (b - a) * (k - i)
}
/** The stands inside do not follow the notches: their back eases from one radius to the other. */
const inner = (deg: number, e: number) => { const x = deg > 180 ? deg - 360 : deg, d = Math.min(NOTCH[0] - x, x + 360 - NOTCH[1]); return d > 0 && d < 15 ? e - 6.6 * (1 - d / 15) : e }
const OPEN = { x: 61.6, yn: 42.4, ys: -46, r: 11 } // edge of the roof opening
const FOOT = 4.8, TOP = 24.4, IN = 27.6, RIDGE = 28.2
const RINGS: [number, number][] = [[0, RIDGE], [0.5, 26.9], [0.72, 25.95], [1, TOP]] // roof slope outwards
const roofZ = (t: number) => { for (let i = 1; i < RINGS.length; i++) if (t <= RINGS[i][0]) { const [a, za] = RINGS[i - 1], [b, zb] = RINGS[i]; return za + ((zb - za) * (t - a)) / (b - a) } return TOP }

type St = { stair: boolean; deg: number; o: XY; f: XY; b: XY; r: XY; p: XY; s: XY } // opening, front of stands, end of glass ring, roof edge, facade foot
/** Stations round the stadium: matching points on the opening and the outline. */
function stations(nx: number, ny: number, nc: number): St[] {
  type C = { stair: boolean; deg: number; c: XY; a: number; rad: number } // arc centre, direction
  const C: C[] = [], { x: X, yn, ys, r } = OPEN, D = 180 / Math.PI
  const find = (lo: number, hi: number, g: (p: XY) => number) => { for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, e = edge((m + 720) % 360); if (g([Math.cos(m / D) * e, Math.sin(m / D) * e]) > 0) hi = m; else lo = m } return (lo + hi) / 2 }
  const east = (y: number) => find(-40, 40, (p: XY) => p[1] - y * 1.4), west = (y: number) => find(140, 220, (p: XY) => y * 1.4 - p[1])
  const north = (x: number) => find(45, 135, (p: XY) => x * 1.13 - p[0]), south = (x: number) => find(225, 315, (p: XY) => p[0] - x * 1.13)
  const M = nx / (nx > 12 ? 6 : 4), My = ny / (ny > 8 ? 4 : 3)
  const x1 = X - r, y1 = yn - r, y0 = ys + r
  const corner = (cx: number, cy: number, a0: number, d0: number, d1: number) => { for (let i = 1; i < nc; i++) C.push({ stair: nc > 3 && i === nc / 2, deg: d0 + ((d1 - d0) * i) / nc, c: [cx, cy], a: a0 + (90 * i) / nc, rad: r }) }
  for (let i = 0; i <= ny; i++) { const y = y0 + ((y1 - y0) * i) / ny; C.push({ stair: i % My === 0, deg: east(y), c: [x1, y], a: 0, rad: r }) }
  corner(x1, y1, 0, east(y1), north(x1))
  for (let i = 0; i <= nx; i++) { const x = x1 - (2 * x1 * i) / nx; C.push({ stair: i % M === 0, deg: north(x), c: [x, y1], a: 90, rad: r }) }
  corner(-x1, y1, 90, north(-x1), west(y1))
  for (let i = 0; i <= ny; i++) { const y = y1 - ((y1 - y0) * i) / ny; C.push({ stair: i % My === 0, deg: west(y), c: [-x1, y], a: 180, rad: r }) }
  corner(-x1, y0, 180, west(y0), south(-x1))
  for (let i = 0; i <= nx; i++) { const x = -x1 + (2 * x1 * i) / nx; C.push({ stair: i % M === 0, deg: south(x), c: [x, y0], a: 270, rad: r }) }
  corner(x1, y0, 270, south(x1), east(y0) + 360)
  // a pair of stations at each notch, so that its short wall stands square
  for (const n of NOTCH) for (const s of [-0.12, 0.12]) {
    const g = n + s, i = C.findIndex((c: C) => c.deg > g), a = C[(i + C.length - 1) % C.length], b = C[i], u = (g - a.deg) / (b.deg - a.deg), m = (p: number, q: number) => p + (q - p) * u
    C.splice(i, 0, { stair: false, deg: g, c: [m(a.c[0], b.c[0]), m(a.c[1], b.c[1])], a: m(a.a, b.a), rad: r })
  }
  return C.filter((c: C) => !NOTCH.some((n: number) => Math.abs(c.deg - n) > 0.2 && Math.abs(c.deg - n) < 0.9)).map((c: C) => {
    const [ca, sa] = [Math.cos(c.a / D), Math.sin(c.a / D)], g = ((c.deg % 360) + 360) % 360, e = edge(g), l = lean(g), u: XY = [Math.cos(g / D), Math.sin(g / D)]
    const at = (q: number): XY => [c.c[0] + ca * q, c.c[1] + sa * q]
    return { stair: c.stair, deg: g, o: at(c.rad), f: at(c.rad - 5.5), b: at(c.rad + 8), r: [u[0] * e, u[1] * e], p: [u[0] * (e + l), u[1] * (e + l)], s: [u[0] * inner(g, e), u[1] * inner(g, e)] }
  })
}
const mix = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const v = (p: XY, z: number): V3 => [p[0], p[1], z]

function build(detail: boolean) {
  const white = new Part(), pv = new Part(), seat = new Part(), grey = new Part(), win = new Part(), lamp = new Part()
  const { fbox, box, flat, limb } = makeKit(detail, white, win, grey)
  const S = detail ? stations(18, 12, 6) : stations(8, 3, 3), n = S.length, nx = (i: number) => S[(i + 1) % n]
  const each = (g: (a: St, b: St, i: number) => void) => S.forEach((a: St, i: number) => g(a, nx(i), i))
  const isNotch = (a: St, b: St) => Math.abs(a.deg - b.deg) < 0.5
  /** A quad between two stations, facing out (or in). */
  const wall = (part: Part, a0: V3, b0: V3, b1: V3, a1: V3, out: number) => { const n2: V3 = [(b0[1] - a0[1]) * out, -(b0[0] - a0[0]) * out, 0]; poly(part, [a0, b0, b1], n2); poly(part, [a0, b1, a1], n2) }
  const up = (part: Part, a0: V3, b0: V3, b1: V3, a1: V3, d = 1) => { poly(part, [a0, b0, b1], [0, 0, d]); poly(part, [a0, b1, a1], [0, 0, d]) }

  // ----- roof: a solid shell with the glazed inner ring --------------------------
  const edgeIn = (s: St): XY => { const l = Math.hypot(s.r[0], s.r[1]); return [s.r[0] * (1 - 0.6 / l), s.r[1] * (1 - 0.6 / l)] }
  const E = S.map(edgeIn)
  each((a: St, b: St, i: number) => {
    const ea = E[i], eb = E[(i + 1) % n]
    up(grey, v(a.o, IN), v(b.o, IN), v(b.b, RIDGE), v(a.b, RIDGE))
    for (let k = 0; k < RINGS.length - 1; k++) {
      const [t0, z0] = RINGS[k], [t1, z1] = RINGS[k + 1]
      up(white, v(mix(a.b, ea, t0), z0), v(mix(b.b, eb, t0), z0), v(mix(b.b, eb, t1), z1), v(mix(a.b, ea, t1), z1))
    }
    up(grey, v(a.o, IN - 0.7), v(b.o, IN - 0.7), v(b.b, RIDGE - 0.9), v(a.b, RIDGE - 0.9), -1)
    up(grey, v(a.b, RIDGE - 0.9), v(b.b, RIDGE - 0.9), v(eb, TOP - 0.7), v(ea, TOP - 0.7), -1)
    wall(grey, v(a.o, IN - 0.7), v(b.o, IN - 0.7), v(b.o, IN), v(a.o, IN), -1)
  })

  // ----- facade: leaning skin of dark panels ------------------------------------------
  const HI = TOP + 0.55
  const skin = (s: St, z: number, d = 0): V3 => { const t = (z - FOOT) / (HI - FOOT), l = Math.hypot(s.r[0], s.r[1]), q = mix(s.p, s.r, t), k = 1 + d / l; return [q[0] * k, q[1] * k, z] }
  /** How far behind the facade the stands' floor ends, at both stations of a field. */
  const inset = (a: St, b: St): [number, number] => { const d = isNotch(a, b) ? Math.hypot(a.r[0], a.r[1]) - Math.hypot(b.r[0], b.r[1]) : 0; return [d > 1 ? -3.5 : -0.6, d < -1 ? -3.5 : -0.6] }
  each((a: St, b: St, i: number) => {
    const j = (i + 1) % n
    wall(pv, skin(a, FOOT), skin(b, FOOT), skin(b, HI), skin(a, HI), 1)
    up(grey, v(E[i], HI), v(E[j], HI), skin(b, HI), skin(a, HI))
    wall(grey, v(E[i], TOP), v(E[j], TOP), v(E[j], HI), v(E[i], HI), -1)
    // the back of the skin, seen from the stands above the concourse floor
    const [da, db] = inset(a, b)
    wall(pv, skin(a, 20.9, da), skin(b, 20.9, db), v(E[j], TOP - 0.7), v(E[i], TOP - 0.7), -1)
    // at a notch the outer end steps in further; a cheek closes the step
    if (da !== db) { const o = da < db ? a : b, c = da < db ? i : j, d = da < db ? 1 : -1; poly(pv, [skin(o, 20.9, -3.5), skin(o, 20.9, -0.6), v(E[c], TOP - 0.7)], [o.r[1] * d, -o.r[0] * d, 0]) }
    // underside and the recessed wall of the concourse
    const back = (s: St) => mix(s.p, s.o, 0.13)
    up(grey, v(back(a), FOOT), v(back(b), FOOT), v(b.p, FOOT), v(a.p, FOOT), -1)
    wall(pv, v(back(a), 0), v(back(b), 0), v(back(b), FOOT), v(back(a), FOOT), 1)
    if (isNotch(a, b)) return
    // glazing bars
    const m = detail ? 4 : 1, w = detail ? 0.09 : 0.17, L = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1])
    const at = (u: number, z: number, d: number): V3 => { const p = skin(a, z, d), q = skin(b, z, d); return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, z] }
    const lo = isNotch(S[(i + n - 1) % n], a) ? 0.4 / L : 0, hi = isNotch(b, S[(i + 2) % n]) ? 1 - 0.4 / L : 1 // the bars stop short of the notches' corners
    for (let k = 0; k < m; k++) { const u = Math.max(lo, k / m), du = w / L; wall(grey, at(u, FOOT, 0.1), at(u + 2 * du, FOOT, 0.1), at(u + 2 * du, HI, 0.1), at(u, HI, 0.1), 1); if (lo > 0 || hi < 1) up(grey, at(u, HI, 0), at(u + 2 * du, HI, 0), at(u + 2 * du, HI, 0.1), at(u, HI, 0.1)); if (k === 0) up(grey, at(u, FOOT, 0), at(u + 2 * du, FOOT, 0), at(u + 2 * du, FOOT, 0.1), at(u, FOOT, 0.1), -1) }
    for (const z of detail ? [10.7, 17.6] : []) wall(grey, at(lo, z - 0.06, 0.16), at(hi, z - 0.06, 0.16), at(hi, z + 0.06, 0.16), at(lo, z + 0.06, 0.16), 1)
    // props under the facade's foot
    if (detail ? i % 2 === 0 : i % 4 === 0) { const q = mix(a.p, a.o, 0.03); limb(grey, v(mix(a.p, a.o, 0.075), 0.3), v(q, FOOT + 0.1), 0.32, 0.32, 4) }
  })

  /**
   * A thin patch on the roof of station field i, over the plan quad pts, d above
   * it. It is cut along the roof's own triangles, so each piece lies exactly
   * parallel to what is under it.
   */
  function patch(part: Part, a: St, b: St, i: number, pts: XY[], d: number) {
    const ea = E[i], eb = E[(i + 1) % n], T: V3[][] = [[v(a.o, IN), v(b.o, IN), v(b.b, RIDGE)], [v(a.o, IN), v(b.b, RIDGE), v(a.b, RIDGE)]]
    for (let k = 0; k < RINGS.length - 1; k++) {
      const [t0, z0] = RINGS[k], [t1, z1] = RINGS[k + 1], c = [v(mix(a.b, ea, t0), z0), v(mix(b.b, eb, t0), z0), v(mix(b.b, eb, t1), z1), v(mix(a.b, ea, t1), z1)]
      T.push([c[0], c[1], c[2]], [c[0], c[2], c[3]])
    }
    for (const t of T) {
      const [A, B, C] = t, area = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])
      let q = pts
      for (let e = 0; e < 3 && q.length; e++) {
        const [f, g] = [t[e], t[(e + 1) % 3]], side = (c: XY) => ((g[0] - f[0]) * (c[1] - f[1]) - (g[1] - f[1]) * (c[0] - f[0])) * Math.sign(area)
        q = q.flatMap((c: XY, m: number): XY[] => { const e2 = q[(m + 1) % q.length], s0 = side(c), s1 = side(e2), cut = (s0 >= 0) !== (s1 >= 0) ? [mix(c, e2, s0 / (s0 - s1))] : []; return s0 >= 0 ? [c, ...cut] : cut })
      }
      if (q.length < 3 || Math.abs(q.reduce((m: number, c: XY, k: number) => m + c[0] * q[(k + 1) % q.length][1] - q[(k + 1) % q.length][0] * c[1], 0)) < 0.04) continue
      const zAt = (c: XY) => { const h = ((c[0] - A[0]) * (C[1] - A[1]) - (c[1] - A[1]) * (C[0] - A[0])) / area, g = ((B[0] - A[0]) * (c[1] - A[1]) - (B[1] - A[1]) * (c[0] - A[0])) / area; return A[2] + h * (B[2] - A[2]) + g * (C[2] - A[2]) + d }
      poly(part, q.map((c: XY) => v(c, zAt(c))), [0, 0, 1])
    }
  }
  // ----- solar arrays on the roof ---------------------------------------------------------
  each((a: St, b: St, i: number) => {
    if (isNotch(a, b)) return
    const ea = E[i], eb = E[(i + 1) % n], end = Math.abs(a.o[0]) > 55 && Math.abs(b.o[0]) > 55 // the curves behind the goals
    const at = (u: number, t: number): XY => mix(mix(a.b, ea, t), mix(b.b, eb, t), u)
    const bands: [number, number][] = end ? (detail ? [[0.03, 0.2], [0.225, 0.33], [0.355, 0.47], [0.51, 0.6], [0.73, 0.84]] : [[0.03, 0.27], [0.32, 0.49], [0.73, 0.85]]) : detail ? [[0.07, 0.285], [0.315, 0.495], [0.57, 0.715], [0.73, 0.92]] : [[0.07, 0.49], [0.52, 0.71], [0.74, 0.92]]
    const W0 = Math.hypot(mix(b.b, eb, 0.5)[0] - mix(a.b, ea, 0.5)[0], mix(b.b, eb, 0.5)[1] - mix(a.b, ea, 0.5)[1])
    bands.forEach(([t0, t1]: [number, number], k: number) => {
      if (end && k === bands.length - 1 && i % 5 === 0) return // gaps in the outer row
      const m = detail ? Math.max(2, Math.round((W0 * (0.8 + 0.4 * t0)) / 2.15)) : 1, g = detail ? 0.16 : 0.07
      const [u0, u1] = [0.05, 0.95]
      for (let q = 0; q < m; q++) { const x0 = u0 + ((u1 - u0) * (q + g / 2)) / m, x1 = u0 + ((u1 - u0) * (q + 1 - g / 2)) / m; patch(pv, a, b, i, [at(x0, t0), at(x1, t0), at(x1, t1), at(x0, t1)], detail ? 0.12 : 0.1) }
    })
    if (end) patch(grey, a, b, i, [at(0, 0.638), at(1, 0.638), at(1, 0.655), at(0, 0.655)], 0.07) // gutter
    if (detail) { // ribs of the glazed ring
      const w = Math.hypot(b.b[0] - a.b[0], b.b[1] - a.b[1]), m = Math.max(1, Math.round(w / 4))
      for (let q = 0; q < m; q++) { const u = q / m, d = 0.16 / w, r2 = (t: number, u1: number): XY => mix(mix(a.o, a.b, t), mix(b.o, b.b, t), u1); patch(white, a, b, i, [r2(0.02, u), r2(0.02, u + d), r2(0.98, u + d), r2(0.98, u)], 0.08) }
    }
  })
  if (detail) for (const sx of [-1, 1]) for (let k = 0; k < 9; k++) { // pairs of stays on the roof of the curves
    const y = -36 + k * 8.4
    for (const x of [86, 90]) { const z = roofZ((x - 69.6) / 51) - 0.2; box(grey, sx * x - 0.16, sx * x + 0.16, y - 0.16, y + 0.16, z, z + 4.2, 'b') }
  }

  // ----- stands ------------------------------------------------------------------------------
  const q = (s: St, t: number): XY => mix(s.f, s.s, t)
  const lower = { t0: 0, t1: 0.4, z0: 1.5, z1: 8.3, k: detail ? 6 : 2 }, upper = { t0: 0.37, t1: 0.86, z0: 11.4, z1: 20.9, k: detail ? 8 : 3 }
  const guest = (s: St) => s.deg > 203 && s.deg < 222 // the grey block in the south-west corner
  each((a: St, b: St) => {
    const part = guest(a) && guest(b) ? grey : seat
    wall(grey, v(a.f, 0), v(b.f, 0), v(b.f, lower.z0), v(a.f, lower.z0), -1)
    for (const T of [lower, upper]) for (let k = 0; k < T.k; k++) {
      const f = (i: number) => T.t0 + ((T.t1 - T.t0) * i) / T.k, z = (i: number) => T.z0 + ((T.z1 - T.z0) * i) / T.k
      up(T === lower ? part : seat, v(q(a, f(k)), z(k)), v(q(b, f(k)), z(k)), v(q(b, f(k + 1)), z(k)), v(q(a, f(k + 1)), z(k)))
      wall(T === lower ? part : seat, v(q(a, f(k + 1)), z(k)), v(q(b, f(k + 1)), z(k)), v(q(b, f(k + 1)), z(k + 1)), v(q(a, f(k + 1)), z(k + 1)), -1)
    }
    // boxes between the tiers, front of the upper tier, floor behind it
    wall(win, v(q(a, 0.4), 8.3), v(q(b, 0.4), 8.3), v(q(b, 0.4), 10.2), v(q(a, 0.4), 10.2), -1)
    wall(white, v(q(a, 0.37), 10.2), v(q(b, 0.37), 10.2), v(q(b, 0.37), 11.4), v(q(a, 0.37), 11.4), -1)
    up(grey, v(q(a, 0.37), 10.2), v(q(b, 0.37), 10.2), v(q(b, 0.4), 10.2), v(q(a, 0.4), 10.2), -1)
    const [da, db] = inset(a, b), sa = skin(a, 20.9, da), sb = skin(b, 20.9, db)
    up(grey, v(q(a, 0.86), 20.9), v(q(b, 0.86), 20.9), sb, sa)
  })
  /** A flat-topped bar lying on a tier's step edges, from (u, t) to (u, t). */
  const slope = (T: typeof lower, s: XY, t: number) => T.z0 + ((T.z1 - T.z0) * (t - T.t0)) / (T.t1 - T.t0) + 0.1
  const lay = (part: Part, T: typeof lower, p: [XY, number][]) => { // four corners: plan point and t
    const top = p.map(([c, t]: [XY, number]): V3 => v(c, slope(T, c, t))), bot = top.map((c: V3): V3 => [c[0], c[1], c[2] - 1.35])
    const m: XY = [p.reduce((s: number, c: [XY, number]) => s + c[0][0] / 4, 0), p.reduce((s: number, c: [XY, number]) => s + c[0][1] / 4, 0)]
    up(part, top[0], top[1], top[2], top[3])
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, e: XY = [(top[i][0] + top[j][0]) / 2 - m[0], (top[i][1] + top[j][1]) / 2 - m[1]]; poly(part, [bot[i], bot[j], top[j], top[i]], [e[0], e[1], 0]) }
  }
  // stairways: white strips up both tiers
  S.forEach((s: St, i: number) => {
    if (!s.stair) return
    const b = nx(i); if (isNotch(s, b) || isNotch(S[(i + n - 1) % n], s)) return
    for (const T of detail ? [lower, upper] : [lower]) {
      const w = (t: number) => { const a = q(s, t), c = q(b, t), l = Math.hypot(c[0] - a[0], c[1] - a[1]); return mix(a, c, (detail ? 1.2 : 1.6) / l) }
      const [t0, t1] = [T.t0 + 0.004, T.t1 - 0.02]
      lay(white, T, [[q(s, t0), t0], [w(t0), t0], [w(t1), t1], [q(s, t1), t1]])
    }
  })
  if (detail) {
    // WERDER BREMEN in white seats on both long stands: block letters, 5 m high, as strokes on a 4 x 6 grid
    const G: Record<string, [number, number, number, number][]> = {
      W: [[0, 6, 0.8, 0], [0.8, 0, 2, 4], [2, 4, 3.2, 0], [3.2, 0, 4, 6]], E: [[0, 0, 0, 6], [0, 6, 3.4, 6], [0, 3, 2.9, 3], [0, 0, 3.4, 0]],
      R: [[0, 0, 0, 6], [0, 6, 2.9, 6], [3.2, 5.7, 3.2, 3.3], [0, 3, 2.9, 3], [1.4, 3, 3.5, 0]], D: [[0, 0, 0, 6], [0, 6, 2.6, 6], [3.3, 5.2, 3.3, 0.8], [0, 0, 2.6, 0]],
      B: [[0, 0, 0, 6], [0, 6, 2.8, 6], [3.1, 5.6, 3.1, 3.4], [0, 3, 2.8, 3], [3.3, 2.6, 3.3, 0.4], [0, 0, 2.8, 0]], M: [[0, 0, 0, 6], [0, 6, 2, 2.4], [2, 2.4, 4, 6], [4, 6, 4, 0]], N: [[0, 0, 0, 6], [0, 6, 3.4, 0], [3.4, 0, 3.4, 6]],
    }
    const words = ['WER', 'DER', 'BRE', 'MEN'], adv = 4.7 // one group between each pair of stairways, 16.87 m apart
    for (const side of [1, -1]) {
      const y0 = side > 0 ? OPEN.yn - 5.5 : OPEN.ys + 5.5, yr = side > 0 ? 75.3 : -79, T = lower
      const t = (h: number) => 0.13 + h * 0.031, plan = (x: number, h: number): [XY, number] => [[x * side, y0 + (yr - y0) * t(h)], t(h)]
      ;words.forEach((word: string, g: number) => [...word].forEach((ch: string, k: number) => {
        for (const [xa, ha, xb, hb] of G[ch] ?? []) {
          const o = (g - 1.5) * 16.87 + (k - 1.5) * adv + 0.12, sx = 0.82, w = 0.42, K = 1.15 // K: metres of plan per h step
          const dx = (xb - xa) * sx, dh = (hb - ha) * K, l = Math.hypot(dx, dh), px = (-dh / l) * w, ph = ((dx / l) * w) / K, ex = (dx / l) * w * 0.8, eh = ((dh / l) * w * 0.8) / K
          const c = (x: number, h: number, s1: number, s2: number) => plan(o + x * sx + px * s1 + ex * s2, h + ph * s1 + eh * s2)
          lay(white, T, [c(xa, ha, -1, -1), c(xb, hb, -1, 1), c(xb, hb, 1, 1), c(xa, ha, 1, -1)])
        }
      }))
    }
    // radial roof girders with raking struts, and the band hung under them
    const under = (s: St, e: XY, t: number): V3 => { const p = mix(s.b, e, t); return v(p, RIDGE - 0.9 + (TOP - 0.7 - RIDGE + 0.9) * t) }
    S.forEach((s: St, i: number) => {
      if (i % 2 || isNotch(s, nx(i)) || isNotch(S[(i + n - 1) % n], s)) return
      const e = E[i], a = v(mix(s.o, s.b, 0.05), IN - 0.95), m = under(s, e, 0), f = under(s, e, 0.86), low = v(q(s, 0.72), 18.3)
      limb(grey, a, [m[0], m[1], m[2] - 0.3], 0.35, 0.4, 4); limb(grey, [m[0], m[1], m[2] - 0.3], [f[0], f[1], f[2] - 0.3], 0.4, 0.4, 4)
      const k = under(s, e, 0.05); limb(grey, low, [k[0], k[1], k[2] - 0.3], 0.3, 0.3, 4)
    })
    const strut = (s: St, i: number) => { const k = under(s, E[i], 0.05), L = q(s, 0.72), u = 0.45; return [L[0] + (k[0] - L[0]) * u, L[1] + (k[1] - L[1]) * u, 18.3 + (k[2] - 0.3 - 18.3) * u] as V3 }
    each((a: St, b: St, i: number) => {
      const A = strut(a, i), B = strut(b, (i + 1) % n), Z = [-0.6, 0.5], h = (p: V3, z: number, d: number): V3 => { const l = Math.hypot(p[0], p[1]); return [p[0] * (1 - d / l), p[1] * (1 - d / l), p[2] + z] }
      wall(white, h(A, Z[0], 0.4), h(B, Z[0], 0.4), h(B, Z[1], 0.4), h(A, Z[1], 0.4), -1); wall(white, h(A, Z[0], 0), h(B, Z[0], 0), h(B, Z[1], 0), h(A, Z[1], 0), 1)
      up(white, h(A, Z[1], 0.4), h(B, Z[1], 0.4), h(B, Z[1], 0), h(A, Z[1], 0)); up(white, h(A, Z[0], 0.4), h(B, Z[0], 0.4), h(B, Z[0], 0), h(A, Z[0], 0), -1)
    })
  }

  // ----- floodlight masts --------------------------------------------------------------------------
  // feet on the roof and heads 60.5 m above the pitch, from the solved overhead photo
  const MASTS: [XY, XY, XY, XY][] = [
    [[-66.4, 55.9], [-78.8, 48.1], [-62, 46.1], [-70.2, 41.3]], [[67.2, 55.3], [79.4, 47.2], [64.6, 45], [72.7, 40.1]],
    [[-54.7, -62.8], [-67.9, -58.5], [-51.7, -52.3], [-60.8, -50]], [[54.9, -63.4], [67.9, -59.9], [54.1, -53.5], [63.2, -51.3]],
  ]
  for (const [fa, fb, ha, hb] of MASTS) {
    const Z0 = 24.3, Z1 = 60.6, at = (a: XY, b: XY, z: number): V3 => v(mix(a, b, (z - 25.5) / 35), z)
    const A = (z: number) => at(fa, ha, z), B = (z: number) => at(fb, hb, z)
    limb(white, A(Z0), A(Z1), 0.95, 0.72, detail ? 8 : 4); limb(white, B(Z0), B(Z1), 0.95, 0.72, detail ? 8 : 4)
    limb(white, A(31.6), B(31.6), 0.55, 0.55, detail ? 6 : 4)
    // the lamps look at the pitch
    const m = mix(ha, hb, 0.5), l = Math.hypot(m[0], m[1]), dir: XY = [-m[0] / l, -m[1] / l]
    for (const z of [47.3, 50.4, 53.5, 56.6, 59.9]) limb(grey, A(z), B(z), detail ? 0.42 : 0.5, detail ? 0.42 : 0.5, 4)
    for (const z of [48.4, 51.5, 54.6, 57.7, 58.9]) {
      const c = 7, r = 0.36, zb = z - (z > 58 ? 0 : 0.35)
      if (z > 58) continue
      if (!detail) { const o = (p: V3): V3 => [p[0] + dir[0] * 0.35, p[1] + dir[1] * 0.35, p[2]]; limb(lamp, o(A(z)), o(B(z)), 0.55, 0.55, 3); continue }
      for (const dz of [0, 1.25]) for (let i = 0; i < c; i++) {
        if (dz > 1 && i % 4 !== 1 && z < 50) continue // 51 lamps in all
        const p = mix([A(z)[0], A(z)[1]], [B(z)[0], B(z)[1]], (i + 0.9) / (c + 0.8)), x = p[0] + dir[0] * 0.25, y = p[1] + dir[1] * 0.25
        box(lamp, x - r, x + r, y - r, y + r, zb + dz - r - (dz ? 0 : 0.5), zb + dz + r, '')
      }
      if (detail) limb(grey, A(zb + 1.25), B(zb + 1.25), 0.2, 0.2, 4)
    }
  }

  // ----- round towers of the north stand -------------------------------------------------------------
  /** A closed storey block over a plan, glazed bands between slabs. */
  function block(plan0: XY[], z0: number, z1: number, storeys: number, o: { roof?: Part; body?: Part; band?: number } = {}) {
    const plan = orient(plan0, true), body = o.body ?? grey, h = (z1 - z0) / storeys, g = o.band ?? 0.7
    for (const t of triangulate(plan)) poly(o.roof ?? grey, t.map((p: XY) => v(p, z1)), [0, 0, 1])
    plan.forEach((p: XY, i: number) => {
      const r = plan[(i + 1) % plan.length], F = face(p, r)
      flat(body, F, rect(0, F.L, z0, z1), 0)
      if (F.L < 1.2) return
      for (let k = 0; k < storeys; k++) {
        const a = z0 + h * k + h * (1 - g) * 0.75, b = a + h * g
        if (o.band) fbox(win, F, 0.2, F.L - 0.2, a, b, 0, 0.07, 'ktb'); else flat(win, F, rect(0.2, F.L - 0.2, a, b), 0.07)
        if (detail) { const c = Math.max(1, Math.round(F.L / 2.4)); for (let j = 1; j < c; j++) flat(body === pv ? white : body, F, rect((F.L * j) / c - 0.06, (F.L * j) / c + 0.06, a, b), 0.13); if (body !== pv) fbox(white, F, -0.1, F.L + 0.1, b + 0.05, b + 0.25, 0, 0.5, 'k'); if (body === grey && h > 3) fbox(white, F, -0.1, F.L + 0.1, a + (b - a) * 0.36, a + (b - a) * 0.36 + 0.12, 0, 0.42, 'k') }
      }
    })
    return plan
  }
  const arc = (cx: number, cy: number, r: number, a0: number, a1: number, k: number): XY[] => Array.from({ length: k + 1 }, (_: unknown, i: number): XY => { const a = ((a0 + ((a1 - a0) * i) / k) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
  // the four towers fan out a little: turn from the middle, in degrees
  const TOW: [number, number, number][] = [[-54.3, 81.9, 8], [-15.9, 83.1, 2.5], [21, 82.3, -4], [58.8, 78.8, -11]]
  for (const [cx, cy, turn] of TOW) {
    const k = detail ? 10 : 6, R = 14.6, a = turn
    const u: XY = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)], w: XY = [-u[1], u[0]]
    const P = (x: number, y: number): XY => [cx + u[0] * x + w[0] * y, cy + u[1] * x + w[1] * y]
    const plan = (r: number, h: number, side: number, y0: number): XY[] => [P(side, y0), ...arc(0, 0, r, 25, 155, k).map(([x, y]: XY) => P((x * side) / (r * Math.cos((25 * Math.PI) / 180)), y + h - r)), P(-side, y0)]
    // ground floor set back behind the round front, storeys over it
    const g = orient(plan(13.2, 13.2, 13.2, -7), true)
    g.forEach((p: XY, i: number) => { const r = g[(i + 1) % g.length], F = face(p, r); flat(grey, F, rect(0, F.L, 0, 4.6), 0); if (F.L > 1.2) flat(win, F, rect(0.15, F.L - 0.15, 1.9, 4.1), 0.07) })
    const main = plan(R, 15.6, 14.3, -7)
    block(main, 4.6, 15.8, 3)
    for (const t of triangulate(orient(main, true))) poly(grey, t.map((p: XY) => v(p, 4.6)), [0, 0, -1])
    // set-back top storey with its roof slab, and the pale drum
    const top = plan(12, 9.6, 13.2, -7)
    block(top, 15.8, 18.6, 1)
    const slab = orient(plan(12.6, 11.4, 14, -7), true)
    for (const t of triangulate(slab)) { poly(grey, t.map((p: XY) => v(p, 18.95)), [0, 0, 1]); poly(grey, t.map((p: XY) => v(p, 18.6)), [0, 0, -1]) }
    slab.forEach((p: XY, i: number) => { const F = face(p, slab[(i + 1) % slab.length]); flat(white, F, rect(0, F.L, 18.6, 18.95), 0) })
    const drum = orient([...arc(0, -2, 9.7, 0, 180, k).map(([x, y]: XY) => P(x, y))], true)
    drum.forEach((p: XY, i: number) => { const F = face(p, drum[(i + 1) % drum.length]); flat(white, F, rect(0, F.L, 18.95, 21.6), 0) })
    for (const t of triangulate(drum)) poly(grey, t.map((p: XY) => v(p, 21.6)), [0, 0, 1])
    if (detail) { // terrace railing on the round front
      const r = arc(0, 0, R - 0.4, 28, 152, k).map(([x, y]: XY) => P((x * 14) / ((R - 0.4) * Math.cos((28 * Math.PI) / 180)), y + 1)).reverse()
      for (let i = 0; i < r.length - 1; i++) { const F = face(r[i], r[i + 1]); fbox(grey, F, 0, F.L, 16.75, 16.87, -0.1, 0, ''); fbox(grey, F, 0, 0.1, 15.8, 16.8, -0.1, 0, 'tb') }
    }
  }
  // the flat links between the towers, and the stand's back they lean on
  for (let i = 0; i < 3; i++) {
    const [a, b] = [TOW[i], TOW[i + 1]], x0 = a[0] + 13.2, x1 = b[0] - 13.2
    block([[x0, 70], [x1, 70], [x1, 79], [x0, 79.5]], 0, 13.4, 4)
    if (detail) for (let k = 0; k < 4; k++) box(grey, x0 + 1.5, x1 - 1.5, 71 + k * 2, 71.8 + k * 2, 13.4, 14.1, 'b')
  }

  // ----- blocks at the corners ---------------------------------------------------------------------------
  block([[79, 64], [96, 53], [105, 64.3], [86.9, 76]], 3.9, 12.4, 2, { band: 0.5 })
  { // it stands on a recessed ground floor
    const u: XY[] = [[79, 64], [96, 53], [105, 64.3], [86.9, 76]]; for (const t of triangulate(orient(u, true))) poly(grey, t.map((p: XY) => v(p, 3.9)), [0, 0, -1])
    const g = orient([[80, 64.5], [95.5, 54.6], [102.6, 63.8], [87, 74]], true); g.forEach((p: XY, i: number) => { const F = face(p, g[(i + 1) % 4]); flat(grey, F, rect(0, F.L, 0, 3.9), 0) })
    if (detail) { limb(white, [86, 66, 13.2], [96, 60, 13.2], 0.6, 0.6, 6); limb(white, [88, 70, 13.2], [98, 64, 13.2], 0.6, 0.6, 6); box(white, 91, 93, 62, 68, 12.4, 13.9, 'b') }
  }
  block([[-68.4, -74], [-68.4, -77.6], [-59, -87.4], [-52, -88.4], [-42.4, -88.4], [-33.6, -85.2], [-29.8, -80.6], [-29.8, -74]], 0, 13.2, 4, { body: pv, band: 0.5 }) // terrace restaurant
  box(white, -51, -47.6, -87, -84.4, 13.2, 16.6, 'b')
  box(grey, -1.8, 1.8, -86, -81, 0, 16.6, 'b') // concrete shaft by the pool
  box(grey, -6, 6, -84.6, -80.8, 3.4, 4.5, '')
  block([[86.5, -64], [86.5, -69.8], [91.9, -75], [107.6, -72.6], [116.4, -61.2], [106, -52]], 0, 5.6, 1, { body: white, band: 0.3 })
  block([[60.5, -72], [60.5, -79.6], [67.6, -87.2], [75.6, -79.6], [74, -72]], 0, 5.2, 1, { band: 0.3 })

  return writeGlb('bremen-weserstadion', [
    { part: white, material: finish('roof-white', 0xe4e7e9) },
    { part: pv, material: finish('glass-pv', 0x4a536b, 0.45) },
    { part: seat, material: finish('seats-green', 0x5a9465) },
    { part: grey, material: finish('metal', 0x9b9fa3) },
    { part: win, material: finish('window', 0x5f7886) },
    { part: lamp, material: finish('lamp', 0xd9dde0) },
  ])
}

if (import.meta.main) {
  for (const [d, f] of [[false, ''], [true, '.detail']] as [boolean, string][]) {
    const glb = build(d)
    writeFileSync(new URL(`../models/bremen-weserstadion${f}.glb`, import.meta.url), glb)
    console.log(f || 'low', (glb.length / 1024).toFixed(1), 'KB')
  }
}
