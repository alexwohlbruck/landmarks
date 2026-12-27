/**
 * Truist Park (former SunTrust Park), Cumberland, Atlanta (MLB, Atlanta
 * Braves), 2017, Populous — procedural, CC0-1.0, no textures.
 *   bun generators/atl-truist-park.ts
 *
 * Map frame: x across the park (first-base / right-field side +x), y from
 * home plate toward centre field, z up, metres. Placed at bearing 158°, the
 * line from home plate to centre field (OSM pitch way/559996049 and the
 * NAIP infield; the home-plate apex of the pitch lies at x = -6 in this
 * frame). The anchor is the area centroid of the stadium outline
 * (building=stadium relation/9051237, outer way/483842488).
 *
 * The stands only: the field is the map's (STYLE.md, "Ground"). z = 0 is
 * the lowest ground under the outline, at the centre-field edge, about 1 m
 * below the playing field (lidar: field 294.1 m, ground beyond the
 * centre-field wall 293.1-293.5 m; Mapterhorn shows the same 1 m), so the
 * field is at z = 1 (F below). The field is not sunk below the outfield
 * ground, so elevation stays 0; the street and plaza behind home plate
 * stand about 11 m above the field (lidar 17-18 m above ground_min), so on
 * that side the uphill wall runs into the hill and the facade detail starts
 * at about 13 m.
 *
 * Two models from one build(detail): the low one (the model on the map) and
 * the finer one for zoom 16 and up, on the same stations, rims and roofs.
 *
 * How it is built (angles clockwise from centre field about C = (-6, -35)):
 *   - The bowl is lofted round 42 stations (RING, RF, LF), each giving the field
 *     wall, the step up to the main seats, the second deck's front, the
 *     canopy's two edges and the outer wall, all from raw lidar points; the
 *     field wall also from NAIP. The cross-section is measured once in metres
 *     over the second deck's front (t) and drawn together or apart in between.
 *   - Decks: field seats 0.4-7.4 m over the field with a brick step at 1.8;
 *     second deck 10.7-16, tables in rows behind home plate, a stair gap at
 *     each end of them; third deck 21-26.9; fourth deck 28-36.2, free
 *     behind, so that sky shows between it and the canopy.
 *   - Canopy: a tray 27-33 m deep, 46 m at the front, falling to a gutter 8 m
 *     from its back edge (44.7) and up again to 45.1, on one row of columns
 *     10.6 m apart with raking struts; both ends cut square. Lamp racks
 *     along the front on the two long sides only, none behind home plate.
 *   - Outside: brick bays with one tall window each between cream piers, cream
 *     blocks, a steel trellis over the terrace, and three gates (first base,
 *     third base, left field) of two brick pavilions with a steel arch truss.
 *   - Outfield: bleachers, the brick concourse buildings, the kids' clubhouse,
 *     the batter's eye with its planted ledge, right field's stand over the
 *     bullpens, the table terraces and the Chop House, the club block, the
 *     two boards, four lattice light towers (62 m), foul poles.
 *
 * Lettering (never invented; each from the photos named):
 *   - "TRUIST [mark] PARK" on the main board (photos of 2023 and 2025) and on
 *     the canopy's back edge over the third-base gate (aerial, Nov 2020; NAIP
 *     shows its shadow). The letters are a plain sans of our own.
 *   - "Braves" script on the three gate trusses, traced from the May 2017
 *     third-base gate photo; still there in the Nov 2020 aerial.
 *   - "HANK AARON TERRACE" on two counters of the left-field terrace (2023).
 *   - "CHOP HOUSE" on its front (2019, 2023, 2025).
 *   - The script A on the club block, traced from the July 2019 photo; red as
 *     in 2023.
 *   No seat lettering was seen in any photo looked at.
 *
 * Evidence
 * - OSM: relation/9051237 (outer way/483842488, inner pitch
 *   way/559996049), Chop House building:part way/561604015.
 * - Lidar: USGS 3DEP GA_Statewide_B2_2018 (flown 2018, after the 2017
 *   opening), raw points; every radius and height above is measured from it.
 * - NAIP (USGS) for the plan, the white canopy top and dark green seats.
 * - Published (Wikipedia, "Truist Park"): opened 2017, Populous, 41,084
 *   seats; 90 ft (27 m) canopy over about 60% of the seats; brick and
 *   precast exterior; LED lights along the canopy edge; southeast
 *   orientation.
 * - Photos (Wikimedia Commons):
 *   Thomson200, "Suntrust Park viewed from Circle 75 Parkway, May 2017"
 *     (CC0; brick outfield wall, light towers, video board back);
 *   Thomson200, "SunTrust Park viewed from outfield, May 2017" (CC0;
 *     tiers and canopy from centre field);
 *   Thomson200, "SunTrust Park viewed from upper decks behind home plate,
 *     May 2017" (CC0; outfield, board, Chop House);
 *   Thomson200, "Suntrust Park 3B gate, May 2017" and "Suntrust Park LF
 *     gate, May 2017" (CC0; brick and precast facade under the canopy);
 *   Thomson200, "SunTrust Park near 3B, May 2017" (CC0; the stands);
 *   Andrew nyr, "Truist Park.jpg" (CC BY-SA 4.0; interior from 3B);
 *   TarheelBornBred, "Truist Park 2025.jpg" (CC0; whole bowl, canopy
 *     underside and light rack, board, Chop House);
 *   BullDawg2021, "Truist Park on May 25, 2023.jpg" (CC BY-SA 4.0;
 *     outfield, board, light towers);
 *   Tyler Lahti, "Truist Park - 50588486371.jpg" (CC BY-SA 2.0; aerial
 *     at dusk from the west, the facade and lit canopy);
 *   Freekhou5, "Suntrust Park in July 2019.jpg" (CC BY-SA 4.0; night,
 *     canopy lights, the script A);
 *   Thomson200, "SunTrust Park batter's eye, May 2017", "SunTrust Park view
 *     from right field, May 2017" (CC0; batter's eye, right field).
 * Estimated: the bays' window sizes and the bands on the brick (gate photos);
 * the third deck's rows (hidden from the lidar by the deck above); lamp
 * counts; the back of the main board; windows of the club block; the
 * outfield's street side, seen in no close photo. The wall behind the gates'
 * script is grey where the real one is brick in shade, so the script reads.
 * Seats are the dark green of the 2017 photo from the outfield, lifted to the
 * palette's lightness.
 * Left out: every advertisement (their panels are blank), the free-standing
 * gate canopies, the bridge from the car parks, the water feature, the Battery,
 * the Comcast building and the car parks (separate buildings).
 */
import { Part, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { add, box, earclip, mix, mul, quad, unit } from './stadium-kit'
import { UP, bar, chain, facade, loft, mass, ringWalls, sectionPen, strokes, v3, type Op, type Pn, type XY } from './nyc-citi-field'

const F = 1 // the playing field, above y = 0; every height below is over the field
type Mat = 'seats' | 'brick' | 'trim' | 'steel' | 'win' | 'lamp' | 'roof'
type P = Record<Mat, Part>

// ---------------------------------------------------------------------------
// Plan. Stations run round the bowl from the right-field pole past home plate to
// the left-field end; each holds the points where its section crosses the field
// wall W, the step up to the main seats S, the front of the second deck J, the
// back edge of the canopy K and the outer wall O. Angles are clockwise from
// centre field about C.

const C: XY = [-6, -35]
const dirOf = (a: number): XY => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)]
const pol = (a: number, r: number): XY => { const d = dirOf(a); return [C[0] + d[0] * r, C[1] + d[1] * r] }
export const lerp2 = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
/** The field wall in foul ground (NAIP, and the first rows in the lidar). */
const WALL: XY[] = [[59.7, 16.3], [45.8, -1.7], [31.7, -26.7], [11.7, -51.7], [3.3, -59.5], [-7.5, -63.8], [-18, -61], [-28, -53], [-44, -31.7], [-61.7, -7.5], [-67.5, 5], [-76.9, 17.5]]
function wallAt(a: number): XY {
  const d = dirOf(a)
  for (let i = 1; i < WALL.length; i++) {
    const p = WALL[i - 1], q = WALL[i], e: XY = [q[0] - p[0], q[1] - p[1]], den = d[0] * e[1] - d[1] * e[0], w: XY = [p[0] - C[0], p[1] - C[1]]
    const t = (w[0] * e[1] - w[1] * e[0]) / den, s = (w[0] * d[1] - w[1] * d[0]) / den
    if (t > 0 && s >= -1e-6 && s <= 1 + 1e-6) return pol(a, t)
  }
  throw new Error(`no field wall at ${a}`)
}
/** [angle, step, second deck, canopy front, canopy back, outer wall], metres from C (lidar). */
const RING: number[][] = [
  [78, 60.7, 71.6, 87.5, 120.9, 126], [84, 53.8, 63.8, 78.5, 114, 117.4], [90, 49.8, 58, 71.5, 109.5, 113.4], [96, 45.7, 53.9, 66, 101.8, 105.6],
  [102, 43.4, 49.8, 62.5, 95.3, 98.9], [108, 41.5, 47.6, 59.5, 90.7, 94.3], [114, 40.1, 46.5, 57.5, 87.3, 91.2], [120, 39.2, 45.5, 56.5, 85.4, 89.2],
  [126, 38.6, 44.7, 55.8, 84, 87.8], [132, 38.2, 44.6, 55.8, 84, 87.6], [138, 38.5, 45, 56.4, 84.9, 87.9], [144, 38.9, 45.7, 57.3, 86.2, 89.6],
  [150, 40.4, 47, 58.5, 87.6, 91.2], [156, 41.7, 48.1, 59.8, 88.4, 91.9], [162, 42.8, 49.1, 60.6, 89.1, 92.6], [168, 43.5, 49.9, 61.3, 89.9, 93.1],
  [174, 43.9, 50.4, 61.7, 90.3, 93.7], [180, 44.2, 50.6, 62, 90.6, 93.9], [186, 44, 50.8, 62, 90.7, 94], [192, 43.7, 50.5, 61.6, 90.3, 93.6],
  [198, 43.1, 49.6, 60.9, 89.9, 93.1], [204, 42.4, 48.8, 60.4, 89.2, 92.7], [210, 41.6, 47.8, 59.3, 88.4, 91.8], [216, 40, 46.8, 57.9, 87.3, 90.5],
  [222, 39.2, 45.9, 57, 85.7, 89], [228, 39, 45.6, 56.7, 85, 88.7], [234, 39.1, 45.7, 56.8, 85.7, 89.4], [240, 39.7, 46.6, 57.4, 86.8, 91],
  [246, 40.3, 47.4, 58.8, 88.6, 93], [252, 41.8, 49.1, 61, 92.8, 96.3], [258, 44, 51.6, 63.8, 97.6, 101.1], [264, 46.9, 54.5, 67.5, 104.3, 108],
  [270, 50.3, 59.3, 74, 111.8, 115.2], [276, 56.2, 65.2, 82.5, 116.6, 120], [282, 63.5, 74.4, 91, 122.3, 125.8], [288, 72.5, 81.2, 98.3, 126.2, 130],
  [294, 80, 87.8, 102.5, 129.5, 133.4], [300, 84.5, 91.8, 108.3, 135.4, 138],
]
type Sta = { a: number, W: XY, S: XY, J: XY, CF: XY, K: XY, O: XY }
/** Across the straight ends the sections stand square to the deck's front, not to C. */
const RF: Sta[] = [
  { a: 51, W: [60.6, 20.5], S: [65, 21], J: [71, 21], CF: [88, 21], K: [112.5, 21], O: [119.6, 21] },
  { a: 60, W: [54, 9], S: [64.8, 9], J: [71, 9], CF: [88, 8], K: [112, 7], O: [119.6, 8] },
  { a: 69, W: [44.5, -4], S: [64.2, -4], J: [70.6, -4], CF: [86.5, -4], K: [112.2, -2], O: [119.6, -3] },
]
const LF: Sta[] = [{ a: 306, W: [-76.9, 17.5], S: [-81.3, 21.8], J: [-83.3, 25], CF: [-98, 30], K: [-121.5, 37.3], O: [-122.6, 37.6] }]
const POLAR: Sta[] = RING.map(([a, s, j, cf, k, o]) => ({ a, W: wallAt(a), S: pol(a, s), J: pol(a, j), CF: pol(a, cf), K: a === 78 ? [112, -10] : pol(a, k), O: a === 78 ? [117.5, -14.5] : pol(a, o) }))
const stations = (detail: boolean): Sta[] => [...RF, ...POLAR.filter((q, i) => detail || i % 2 === 0 || q.a < 90 || q.a > 285), ...LF]

// Along a section t is metres over the second deck's front on the straight sides
// (canopy back at 41.5); in the bends the same marks draw together or apart.
const TW = -25, TS = -7, TK = 41.5, TO = 44.8
function across(q: Sta, t: number): XY {
  if (t < TS) return lerp2(q.S, q.W, (t - TS) / (TW - TS))
  if (t < 0) return lerp2(q.J, q.S, t / TS)
  if (t <= TK) return lerp2(q.J, q.K, t / TK)
  return lerp2(q.K, q.O, (t - TK) / (TO - TK))
}
export class Ring<S extends { a: number } = Sta> {
  st: S[]
  cross: (q: S, t: number) => XY
  f: number
  /** `cross` gives a station's point at depth t; `f` is the ground that heights count from. */
  constructor(st: S[], cross: (q: S, t: number) => XY = across as never, f = F) { this.st = st; this.cross = cross; this.f = f }
  /** The point at station s (whole numbers are stations, between them straight lines). */
  at = (s: number, t: number, z: number): V3 => {
    const i = Math.min(this.st.length - 2, Math.max(0, Math.floor(s))), f = s - i, p = lerp2(this.cross(this.st[i], t), this.cross(this.st[i + 1], t), f)
    return [p[0], p[1], z + this.f]
  }
  inw = (s: number): V3 => { const a = this.at(s, 0, 0), b = this.at(s, 30, 0); return unit(sub(a, b)) }
  /** Station number of an angle. */
  s = (a: number) => { const g = this.st; for (let i = 1; i < g.length; i++) if (a <= g[i].a + 1e-9) return i - 1 + (a - g[i - 1].a) / (g[i].a - g[i - 1].a); return g.length - 1 }
  /** Places of equal spacing d along the ring at depth t, between two stations. */
  even(t: number, s0: number, s1: number, d: number): number[] {
    const n = 40, q: [number, number][] = [[s0, 0]]
    for (let i = 1; i <= (this.st.length - 1) * n; i++) { const s = mix(s0, s1, i / ((this.st.length - 1) * n)), a = this.at(q[q.length - 1][0], t, 0), b = this.at(s, t, 0); q.push([s, q[q.length - 1][1] + Math.hypot(b[0] - a[0], b[1] - a[1])]) }
    const L = q[q.length - 1][1], m = Math.max(1, Math.round(L / d))
    return Array.from({ length: m + 1 }, (_, k) => { const w = (k / m) * L; const i = Math.max(1, q.findIndex(x => x[1] >= w - 1e-6)); const [a, b] = [q[i - 1], q[i]]; return mix(a[0], b[0], Math.min(1, (w - a[1]) / (b[1] - a[1] || 1))) })
  }
}
export type RingOpt = { s0: number, s1: number, cap: Part, aisle?: Part, t?: number, pitch?: number, caps?: [boolean, boolean], doors?: { from: number, to: number, floor: number, wall: Part, base: Part, every: number, half?: number }, shift?: number }
/** Loft a section round the bowl between two stations, with aisles (and ways in) at even spacing. */
export function round<S extends { a: number }>(R: Ring<S>, sec: (s: number) => Pn[], o: RingOpt) {
  const major = [o.s0, ...R.st.map((_, i) => i).filter(i => i > o.s0 + 0.02 && i < o.s1 - 0.02), o.s1]
  const ss: number[] = [], minor: boolean[] = [], cuts: (number | undefined)[] = [], holes: { k: number, from: number, to: number, floor: number, wall: Part, base: Part }[] = []
  let put: [number, boolean][] = []
  if (o.aisle) {
    const t = o.t ?? 6, g = R.even(t, o.s0, o.s1, o.pitch ?? 9.5)
    put = g.slice(1).map((s, i) => [(s + g[i]) / 2, !!o.doors && (i + (o.shift ?? 0)) % o.doors.every === 0])
  }
  const wide = (s: number, m: number) => { const a = R.at(s - 0.05, o.t ?? 6, 0), b = R.at(s + 0.05, o.t ?? 6, 0); return (m * 0.1) / Math.hypot(b[0] - a[0], b[1] - a[1]) }
  major.forEach((m, k) => {
    ss.push(m); minor.push(false)
    if (k === major.length - 1) return
    for (const [c, door] of put) {
      const h = wide(c, door ? o.doors!.half ?? 1.15 : 0.6), lo = Math.max(c, m + h + 0.03), x = Math.min(lo, major[k + 1] - h - 0.03)
      if (c < m || c >= major[k + 1] || x - h <= m) continue
      if (door) { ss.push(x - h, x + h); minor.push(true, true); holes.push({ k: ss.length - 2, from: o.doors!.from, to: o.doors!.to, floor: o.doors!.floor + R.f, wall: o.doors!.wall, base: o.doors!.base }) } else { cuts[ss.length - 1] = x - h; ss.push(x + h); minor.push(true) }
    }
  })
  loft(ss, sec, o.cap, (s, d, z) => R.at(s, -d, z - R.f), R.inw, { cuts, aisle: o.aisle, minor, caps: o.caps, bend: s => R.inw(s), holes })
}
export type Go = (t: number, z: number, m: Part, tier?: number) => void
export const sect = (detail: boolean, f: (go: Go, rows: (t0: number, z0: number, t1: number, z1: number, n: number, seat: Part) => void) => void, base = F) => {
  const p = sectionPen(detail)
  f((t, z, m, tier) => p.go(-t, z + base, m, tier), (t0, z0, t1, z1, n, m) => p.rows(-t0, z0 + base, -t1, z1 + base, n, m))
  return () => p.q
}

// ---------------------------------------------------------------------------
// The bowl.

/** Between these angles: the canopy's lamp racks, the suites' and press boxes' brick front, the loge ends of the second deck. */
const RACKS: [number, number][] = [[73, 143], [213, 292]]
const NOTCH = [120.5, 236.5]
const TERRACE = 28.1 // the brick wall's coping

function bowl(p: P, detail: boolean) {
  const { seats, brick, trim, steel, win, roof } = p, R = new Ring(stations(detail)), aisle = detail ? roof : undefined
  const rail = (go: Go, t: number, z: number, floor: number) => { if (detail) { go(t, z, trim); go(t + 0.35, z, trim); go(t + 0.35, floor, roof) } else go(t, z, roof) }
  const RFE = 1, LAST = R.st.length - 1
  const lower = (go: Go, rows: (t0: number, z0: number, t1: number, z1: number, n: number, seat: Part) => void) => {
    go(TW, -1, seats); go(TW, 0.9, roof); go(TW + 0.6, 0.9, roof); go(TW + 0.6, 0.4, roof)
    rows(TW + 0.9, 0.4, -9.6, 1.8, 3, seats)
    go(-9.6, 1.8, roof); go(TS, 1.8, brick); go(TS, 3.6, roof); if (detail) { go(TS + 0.45, 3.6, roof); go(TS + 0.45, 3, roof) }
    rows(TS + 0.6, 3, 10, 7.4, 5, seats)
  }
  // Core: lower bowl, main concourse in the shade, suites behind the second deck, the third deck and its concourse, open to the back.
  const core = sect(detail, (go, rows) => {
    lower(go, rows)
    go(10, 7.4, roof); go(14.6, 7.4, steel)
    if (detail) { go(14.6, 8.2, win); go(14.6, 11.6, steel) }
    go(14.6, 16.6, win); go(14.6, 19.2, steel)
    go(14.6, 19.6, steel); go(12.5, 19.6, steel); rail(go, 12.5, 21.9, 21)
    rows(13.4, 21, 23, 26.9, 5, seats)
    go(23, 26.9, roof); go(TK, 26.9, steel); go(TK, -1, seats)
  })
  round(R, core, { s0: RFE, s1: LAST, cap: trim, aisle, t: 4, pitch: 15, caps: [true, true] })
  // Right field's corner: the lower bowl runs on to the pole, a terrace and a glass front take the third deck's place.
  const corner = sect(detail, (go, rows) => {
    lower(go, rows)
    go(10, 7.4, roof); go(14.6, 7.4, steel); go(14.6, 17.4, trim); go(14.6, 18.9, trim); go(14.9, 18.9, trim); go(14.9, 18, roof); go(17.4, 18, steel)
    go(17.4, 18.9, win); go(17.4, 22.1, steel); go(17.4, 23, win); go(17.4, 26.3, steel); go(17.4, 26.9, roof); go(TK, 26.9, steel); go(TK, -1, seats)
  })
  round(R, corner, { s0: 0, s1: RFE, cap: steel, aisle, t: 4, pitch: 15, caps: [true, true] })

  // Second deck: a tray carried in front of the concourse, broken by the two stairs beside the loge.
  const second = sect(detail, (go, rows) => {
    go(14.58, 14.9, steel); go(1.2, 9.4, steel); go(0, 9.6, steel); rail(go, 0, 11.7, 10.7)
    rows(0.9, 10.7, 11, 16, 6, seats)
    go(11, 16, roof); go(14.58, 16, roof)
  })
  const loge = sect(detail, (go, rows) => {
    go(15, 14.6, steel); go(1.2, 9.4, steel); go(0, 9.6, steel); rail(go, 0, 11.7, 10.7)
    rows(0.9, 10.7, 6.2, 13.2, 3, seats)
    if (detail) for (const [t, z, was] of [[6.2, 13.9, 13.2], [8.4, 14.8, 13.9], [10.6, 15.7, 14.8]]) { go(t, was, roof); go(t, z + 0.9, trim); go(t + 0.45, z + 0.9, trim); go(t + 0.45, z, roof) } else go(6.2, 14.4, roof)
    go(15, detail ? 15.7 : 16, roof)
  })
  const n0 = R.s(NOTCH[0]), n1 = R.s(NOTCH[1]), g = 0.42 * (detail ? 1 : 0.6)
  // over the terrace seats in right field the deck stands on its own, from the pole's wall on
  round(R, second, { s0: 0, s1: n0 - g, cap: steel, aisle, t: 6, pitch: 14.4 })
  round(R, loge, { s0: n0 + g * 0.6, s1: n1 - g * 0.6, cap: steel, aisle, t: 4, pitch: 14.4 })
  round(R, second, { s0: n1 + g, s1: LAST, cap: steel, aisle, t: 6, pitch: 17 })

  // Fourth deck, under the canopy, open behind; ways in through the rows.
  const fourth = sect(detail, (go, rows) => {
    go(30.5, 34.6, steel); if (detail) go(26.6, 28.9, steel); go(18.6, 27, steel); go(17, 27, trim); rail(go, 17, 28.9, 28); if (detail) go(18.7, 28, roof)
    rows(18.7, 29.2, 30, 36.2, 5, seats)
    go(30, 36.2, roof); go(30, 37.3, roof); go(30.5, 37.3, steel)
  })
  const up = new Ring([{ a: 40, W: [60, 34], S: [65, 34], J: [71, 34], CF: [88, 34], K: [112.5, 34], O: [119, 34] }, ...R.st])
  round(up, fourth, { s0: 0, s1: up.st.length - 1, cap: steel, aisle, t: 24, pitch: 12.9, doors: detail ? { from: 8, to: 14, floor: 29.2, wall: trim, base: roof, every: 3 } : undefined })

  // Press boxes and suites behind home plate: brick, then a glass front under the fourth deck.
  const press = sect(detail, go => {
    go(17.9, 23, brick); go(17.9, 25.4, trim); if (detail) { go(17.9, 25.6, win) } go(17.9, 27.3, steel); go(24, 27.3, steel); go(24, 26.5, steel)
  })
  round(R, press, { s0: R.s(154), s1: R.s(206), cap: brick })

  // The roofs of the two end blocks, flat behind a parapet (31 and 32.8 m).
  const block = (t0: number) => sect(detail, go => { go(41, 26, trim); go(t0, 26, trim); go(t0, 31, roof); if (detail) { go(44.3, 31, trim); go(44.3, 32.8, trim) } else go(44.3, 31, trim); go(TO, detail ? 32.8 : 32, trim); go(TO, -1, trim); go(41, -1, seats) })
  round(R, block(37.3), { s0: 0.02, s1: R.s(86), cap: trim })

  canopy(p, detail, R)
  steelwork(p, detail, R)
  return R
}

/** The canopy: a thin tray falling to a gutter 8 m from its back edge; its two ends are cut square to the roof (lidar). */
function canopy(p: P, detail: boolean, R: Ring) {
  const { trim, steel, win, lamp, roof } = p
  const st = R.st.slice(1).map((q, i, g): Sta => {
    const n: Sta = { ...q, J: q.CF, K: q.K }
    if (i === 0) { n.J = [88, 8]; n.K = [112.3, -0.3] }
    if (i === g.length - 1) { n.J = [-98, 30]; n.K = [-121.8, 37] }
    return n
  })
  // the first two stations would run back over the cut
  st[1] = { ...st[1], J: [87, -2.5], K: [112.4, -8] }
  st[2] = { ...st[2], K: [111.4, -13.5] }
  const C2 = new Ring(st), N = st.length - 1, D = TK
  const sec = sect(detail, go => {
    const v = D * 0.74
    go(D, 44.2, roof); go(v, 43.8, roof); go(0.3, 45, steel); go(0, 45, steel); go(0, 46.05, roof)
    if (detail) { go(0.8, 46.05, roof) } go(v, 44.7, roof); go(D, 45.15, steel)
  })
  round(C2, sec, { s0: 0, s1: N, cap: steel })
  // lamp racks: two rows of lamps on a frame along the front edge
  for (const [a, b] of RACKS) {
    const s0 = Math.max(0.05, C2.s(a)), s1 = C2.s(b)
    if (!detail) { round(C2, sect(false, go => { go(1.4, 45.9, steel); go(-0.1, 45.9, lamp); go(-0.1, 48.7, steel); go(1.4, 48.7, steel) }), { s0, s1, cap: steel }); continue }
    for (const [z, t] of [[46.45, 0.25]]) round(C2, sect(true, go => { go(t + 0.5, z - 0.14, steel); go(t, z - 0.14, steel); go(t, z + 0.14, steel); go(t + 0.5, z + 0.14, steel) }), { s0, s1, cap: steel })
    const e = C2.even(0, s0, s1, 4.1)
    e.forEach((s, i) => {
      const u = unit(sub(C2.at(Math.min(s1, s + 0.05), 0, 0), C2.at(Math.max(s0, s - 0.05), 0, 0))), w: V3 = [u[1], -u[0], 0], ax: [V3, V3, V3] = [u, w, UP]
      if (i % 3 === 0) { const q = Math.min(s1 - 0.01, Math.max(s0 + 0.01, s)); bar(steel, C2.at(q, 0.75, 45.8), C2.at(q, 1.2, 48.6), 0.13, 0.13, '-0'); bar(steel, C2.at(q, 3.6, 45.7), C2.at(q, 1.2, 48.3), 0.1, 0.1, '-0+0') }
      if (i === e.length - 1) return
      const m = (s + e[i + 1]) / 2
      for (const [z, t] of [[47.05, 0.2], [48.1, 0.6]]) box(steel, C2.at(m, t, z), ax, [1.75, 0.3, 0.42], '', { key: '+1', part: lamp })
    })
  }
}

/** Columns behind the fourth deck with their braces, the roof beams and purlins. */
function steelwork(p: P, detail: boolean, R: Ring) {
  const { steel } = p, s0 = 1.45, s1 = R.s(302.5)
  const b = R.even(31.4, s0, s1, detail ? 10.6 : 32)
  b.forEach((s, i) => {
    // the first frame stands under the canopy's cut corner: its beam ends short and it has no brace beyond the end
    const end = i === 0 ? 36.5 : 41
    const w = R.inw(s), u: V3 = [-w[1], w[0], 0], ax: [V3, V3, V3] = [u, w, UP], c = R.at(s, 31.6, 0)
    box(steel, [c[0], c[1], F + 35.4], ax, detail ? [0.42, 0.5, 8.9] : [0.55, 0.6, 8.9], detail ? '' : '-2')
    const T = (t: number, z: number, k = 0): V3 => { const q = R.at(s, t, z); return [q[0] + u[0] * k, q[1] + u[1] * k, q[2]] }
    if (!detail) { bar(steel, T(31.6, 30.5), T(end - 0.4, i ? 44.35 : 44), 0.35, 0.35, i ? '-0+0' : '-0'); bar(steel, T(31.4, 37.6), T(22, 44.6), 0.35, 0.35, '-0+0'); return }
    bar(steel, T(32, 30), T(end - 0.3, i ? 44.6 : 44.1), 0.2, 0.26, '-0+0')
    bar(steel, T(31.2, 38.6), T(22.5, 44.5), 0.18, 0.22, '-0+0')
    for (const k of i ? [-1, 1] : [1]) bar(steel, T(31.6, 39.4, 0), T(31.2, 44.2, k * 3.6), 0.16, 0.18, '-0+0')
    chain(steel, [T(end, i ? 44.05 : 43.87), T(31, 43.65), T(13, 44.6)], u, 0.22, 0.42)
  })
}

// ---------------------------------------------------------------------------
// Outside: brick bays with a tall window each between cream piers, cream blocks,
// and three gates between pairs of taller brick pavilions.

const Zf = (z: number) => z + F
type Bay = { a0: number, a1: number, n: number, kind: 'brick' | 'cream', top: number }
const BAYS: Bay[] = [
  { a0: 86, a1: 94, n: 1, kind: 'cream', top: 32 }, { a0: 94, a1: 110.6, n: 3, kind: 'brick', top: TERRACE }, { a0: 137.3, a1: 150, n: 1, kind: 'cream', top: 32 },
  { a0: 150, a1: 211, n: 8, kind: 'brick', top: TERRACE }, { a0: 211, a1: 223.4, n: 1, kind: 'cream', top: 32 }, { a0: 248.7, a1: 272, n: 4, kind: 'brick', top: TERRACE }, { a0: 272, a1: 282.4, n: 1, kind: 'cream', top: 29 },
]
/** The pavilions' angles from C (lidar roofs at 34.3 m), in pairs round the first-base, third-base and left-field gates. */
const GATES: [number, number][] = [[133, 115.4], [244, 227.7], [296, 285.3]]
const outR = (a: number) => { const g = [...RING.map(r => [r[0], r[5]]), [306, 137.4]]; for (let i = 1; i < g.length; i++) if (a <= g[i][0]) return mix(g[i - 1][1], g[i][1], (a - g[i - 1][0]) / (g[i][0] - g[i - 1][0])); return 137.4 }
const wallPt = (a: number) => pol(a, outR(a))
const outward = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], m = lerp2(a, b, 0.5); return n[0] * (m[0] - C[0]) + n[1] * (m[1] - C[1]) > 0 ? n : [-n[0], -n[1]] }
/** A free wall panel: a facade with a coping and an inner face, so it has no open side. */
function panel(wall: Part, cap: Part, a: XY, b: XY, z0: number, z1: number, ops: Op[], thick = 4) {
  const o = outward(a, b), i = (q: XY): XY => [q[0] - o[0] * thick, q[1] - o[1] * thick], A = i(a), B = i(b), O: V3 = [o[0], o[1], 0], U = unit([b[0] - a[0], b[1] - a[1], 0])
  const f = facade(wall, a, b, o, Zf(z0), Zf(z1), ops)
  quad(cap, v3(a, Zf(z1)), v3(b, Zf(z1)), v3(B, Zf(z1)), v3(A, Zf(z1)), UP)
  quad(cap, v3(A, Zf(20)), v3(B, Zf(20)), v3(B, Zf(z1)), v3(A, Zf(z1)), mul(O, -1))
  quad(wall, v3(a, Zf(z0)), v3(A, Zf(z0)), v3(A, Zf(z1)), v3(a, Zf(z1)), mul(U, -1)); quad(wall, v3(b, Zf(z0)), v3(B, Zf(z0)), v3(B, Zf(z1)), v3(b, Zf(z1)), U)
  return f
}
/** A box against a wall: from u0 to u1 along a-b, standing `proud`, sunk 0.15 m into the wall. */
function onWall(p: Part, a: XY, b: XY, u0: number, u1: number, z0: number, z1: number, proud: number, base = 0, skip = '-1') {
  const o = outward(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], m = (u0 + u1) / 2, d = (base - 0.15 + base + proud) / 2
  box(p, [a[0] + u[0] * m + o[0] * d, a[1] + u[1] * m + o[1] * d, Zf((z0 + z1) / 2)], [u, [o[0], o[1], 0], UP], [(u1 - u0) / 2, (proud + 0.15) / 2, (z1 - z0) / 2], skip)
}

function facades(p: P, detail: boolean, R: Ring) {
  const { brick, trim, steel, win, roof } = p
  for (const g of BAYS) for (let i = 0; i < g.n; i++) {
    const a = wallPt(mix(g.a0, g.a1, i / g.n)), b = wallPt(mix(g.a0, g.a1, (i + 1) / g.n)), L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = L / 2
    const w = Math.min(3, L * 0.27)
    if (g.kind === 'brick') {
      panel(brick, trim, a, b, -1, g.top, [{ u0: m - w, u1: m + w, z0: detail ? 13.6 : 13.6, z1: 24.2, depth: 0.55, back: win, bar: steel, v: detail ? 2 : 0, h: detail ? [Zf(16.4), Zf(19.4), Zf(21.9)] : [], r: 0.09 }].map(q => ({ ...q, z0: Zf(q.z0), z1: Zf(q.z1) })))
      if (!detail) continue
      onWall(trim, a, b, -0.08, L + 0.08, 26.9, 28.25, 0.32, 0, '')
      onWall(trim, a, b, m - w - 0.45, m + w + 0.45, 24.3, 25.2, 0.18) // the window's lintel
      onWall(trim, a, b, -0.08, 0.8, 0, 26.9, 0.3, 0, '-1-2+2'); onWall(trim, a, b, L - 0.8, L + 0.08, 0, 26.9, 0.3, 0, '-1-2+2')
      onWall(trim, a, b, 0.8, m - w, 0, 13.4, 0.14, 0, '-1-2-0'); onWall(trim, a, b, m + w, L - 0.8, 0, 13.4, 0.14, 0, '-1-2+0'); onWall(trim, a, b, m - w, m + w, 0, 13.4, 0.14, 0, '-1-2-0+0')
      for (const z of [15.2]) for (const [u0, u1] of [[0.8, m - w], [m + w, L - 0.8]]) onWall(roof, a, b, u0, u1, z, z + 0.5, 0.1, 0, '-1-0+0')
    } else {
      const glazed = g.a0 === 86 || g.a0 === 272
      panel(trim, trim, a, b, -1, g.top, glazed ? [{ u0: m - 3.4, u1: m + 3.4, z0: Zf(15), z1: Zf(24.5), depth: 0.55, back: win, bar: steel, v: detail ? 3 : 0, h: detail ? [Zf(18.2), Zf(21.4)] : [], r: 0.09 }] : [])
      if (detail) { onWall(trim, a, b, 0, L, g.top - 1, g.top + 0.1, 0.3, 0, ''); for (const z of [17, 24.5]) if (!glazed) onWall(roof, a, b, 0.5, L - 0.5, z, z + 0.16, 0.08) }
    }
  }
  // the steel trellis over the terrace, leaning out from behind the coping, on posts
  for (const [a0, a1] of [[94.3, 110.5], [150.4, 210.6], [248.6, 271.6]]) {
    const s0 = R.s(a0), s1 = R.s(a1)
    round(R, sect(detail, go => { go(44.1, 31.35, steel); go(39.9, 32.05, steel); go(39.9, 32.4, steel); go(44.1, 31.7, steel) }), { s0, s1, cap: steel })
    for (const s of R.even(43, s0, s1, detail ? 5.2 : 25)) { const w = R.inw(s), q = Math.min(s1 - 0.02, Math.max(s0 + 0.02, s)), c = R.at(q, 42.2, 0); box(steel, [c[0], c[1], Zf(29.3)], [[-w[1], w[0], 0], w, UP], [0.16, 0.16, 2.35], '-2+2') }
  }
  // the gates
  for (const [left, right] of GATES) {
    const face = (a: number, d: number) => pol(a, outR(a) + d)
    const L0 = face(left, 1.3), R0 = face(right, 1.3), o = outward(L0, R0), O: V3 = [o[0], o[1], 0], l = Math.hypot(R0[0] - L0[0], R0[1] - L0[1]), u: XY = [(R0[0] - L0[0]) / l, (R0[1] - L0[1]) / l], U: V3 = [u[0], u[1], 0]
    const at = (t: number, d: number): XY => [L0[0] + u[0] * t + o[0] * d, L0[1] + u[1] * t + o[1] * d]
    for (const t of [0, l]) {
      const h = 6.4, g: XY[] = [at(t - h, 0), at(t + h, 0), at(t + h, -9), at(t - h, -9)]
      mass(brick, trim, g, 0, Zf(29.6), { skip: [0] })
      facade(brick, g[0], g[1], o, 0, Zf(29.6), [{ u0: h - 2.9, u1: h + 2.9, z0: Zf(13.4), z1: Zf(27), rise: 1.1, segs: detail ? 6 : 4, depth: 0.55, back: win, bar: trim, v: detail ? 2 : 0, h: detail ? [Zf(16.6), Zf(19.8), Zf(23)] : [], r: 0.1 }])
      const big: XY[] = [at(t - h - 0.45, 0.45), at(t + h + 0.45, 0.45), at(t + h + 0.45, -9.45), at(t - h - 0.45, -9.45)]
      mass(trim, trim, big, Zf(29.6), detail ? Zf(33.4) : Zf(34.3), { par: detail ? 0.9 : 0, under: true })
      if (!detail) continue
      const huge: XY[] = [at(t - h - 0.85, 0.85), at(t + h + 0.85, 0.85), at(t + h + 0.85, -9.85), at(t - h - 0.85, -9.85)]
      ringWalls(trim, huge, Zf(33.5), Zf(34.15)); huge.forEach((q, i) => { const j = (i + 1) % 4; for (const [z, n] of [[33.5, -1], [34.15, 1]]) quad(trim, v3(q, Zf(z)), v3(huge[j], Zf(z)), v3(big[j], Zf(z)), v3(big[i], Zf(z)), [0, 0, n]) })
      for (const z of [15.4, 28.3]) for (const [e, f] of [[0, 1], [1, 2], [3, 0]]) { const [q, r] = [g[e], g[f]], ll = Math.hypot(r[0] - q[0], r[1] - q[1]); if (e === 0 && z < 27) { onWallTo(roof, q, r, O, -0.12, h - 3, z); onWallTo(roof, q, r, O, h + 3, ll + 0.12, z) } else onWallTo(roof, q, r, e === 0 ? O : mul(U, e === 1 ? 1 : -1), e === 0 ? -0.12 : e === 3 ? 0.3 : 0.1, ll + (e === 0 ? 0.12 : e === 1 ? -0.3 : -0.1), z) }
      onWallTo(trim, g[0], g[1], O, h - 3.3, h + 3.3, 12.5, 0.8)
    }
    // between them: the wall set back with its openings, the steel truss on its arch, the script
    const a = at(6.4, -3.2), b = at(l - 6.4, -3.2), w = Math.hypot(b[0] - a[0], b[1] - a[1])
    facade(roof, a, b, o, 0, Zf(TERRACE), [{ u0: 1.4, u1: w - 1.4, z0: Zf(8), z1: Zf(14.2), depth: 0.8, back: win, bar: steel, v: detail ? 5 : 0, r: 0.12 }, { u0: 1.4, u1: w - 1.4, z0: Zf(16), z1: Zf(21.4), depth: 0.8, back: steel }])
    const top: XY[] = [a, b, at(l - 6.4, -9), at(6.4, -9)]
    quad(roof, v3(top[0], Zf(TERRACE)), v3(top[1], Zf(TERRACE)), v3(top[2], Zf(TERRACE)), v3(top[3], Zf(TERRACE)), UP)
    quad(brick, v3(top[3], 0), v3(top[2], 0), v3(top[2], Zf(TERRACE)), v3(top[3], Zf(TERRACE)), mul(O, -1))
    const T = (t: number, z: number, d = -0.7): V3 => v3(at(6.4 + t, d), Zf(z)), r = detail ? 0.2 : 0.35
    bar(steel, T(-0.1, 27.2), T(w + 0.1, 27.2), r, 0.32, '-0+0')
    const n = detail ? 8 : 4, arch = Array.from({ length: n + 1 }, (_, i) => T(mix(-0.1, w + 0.1, i / n), 20.4 + 2 * (1 - (2 * i / n - 1) ** 2)))
    chain(steel, arch, O, r, 0.32)
    if (detail) {
      chain(steel, Array.from({ length: n + 1 }, (_, i) => T(mix(-0.1, w + 0.1, i / n), 19 + 2 * (1 - (2 * i / n - 1) ** 2))), O, 0.16, 0.24)
      const pts = [0.03, 0.27, 0.5, 0.73, 0.97], ah = (f: number) => 20.4 + 2 * (1 - (2 * f - 1) ** 2)
      for (const f of pts) bar(steel, T(f * w, ah(f)), T(f * w, 27.1), 0.14, 0.16, '-0+0')
      for (const [f, e] of [[0.03, 0.27], [0.5, 0.27], [0.5, 0.73], [0.97, 0.73]]) bar(steel, T(f * w, f === 0.5 ? 27 : 26.9), T(e * w, ah(e) + 0.2), 0.12, 0.14, '-0+0')
      for (let i = 0; i < 4; i++) bar(steel, T(((i + 0.5) / 4) * w, 28.45, 1.1), T(((i + 0.5) / 4) * w, 28.95, -4), 0.09, 0.14)
      for (const d of [-0.6, -3.4]) bar(steel, T(-0.1, 28.3 - d * 0.1 - 0.1, d), T(w + 0.1, 28.3 - d * 0.1 - 0.1, d), 0.16, 0.2, '-0+0')
      braves(brick, (x, y, d) => add(T(w / 2 + x, 24.1 + y, -0.45), mul(O, d)), 7.4)
    } else box(brick, T(w / 2, 24.2, -0.35), [U, O, UP], [3.2, 0.25, 0.8])
  }
}
/** A band on a wall whose outward direction is given. */
function onWallTo(p: Part, a: XY, b: XY, O: V3, u0: number, u1: number, z: number, h = 0.5) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], m = (u0 + u1) / 2
  box(p, [a[0] + u[0] * m, a[1] + u[1] * m, Zf(z + h / 2)], [u, O, UP], [(u1 - u0) / 2, 0.12, h / 2], '-1')
}

// ---------------------------------------------------------------------------
// Lettering, as centre-lines in cap heights; traced from the photos named above.

export const arc = (cx: number, cy: number, rx: number, ry: number, a: number, b: number, n = 6): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] })
const GLYPH: Record<string, [number, XY[][]]> = {
  T: [0.72, [[[0, 1], [0.72, 1]], [[0.36, 1], [0.36, 0]]]], I: [0, [[[0, 0], [0, 1]]]], K: [0.62, [[[0, 0], [0, 1]], [[0.6, 1], [0.05, 0.45]], [[0.22, 0.6], [0.62, 0]]]],
  R: [0.62, [[[0, 0], [0, 1], [0.32, 1], ...arc(0.32, 0.73, 0.27, 0.27, 60, -60, 4), [0.32, 0.46], [0, 0.46]], [[0.32, 0.46], [0.62, 0]]]],
  P: [0.6, [[[0, 0], [0, 1], [0.32, 1], ...arc(0.32, 0.72, 0.28, 0.28, 60, -60, 4), [0.32, 0.44], [0, 0.44]]]],
  U: [0.66, [[[0, 1], [0, 0.33], ...arc(0.33, 0.33, 0.33, 0.33, 205, 335, 4), [0.66, 0.33], [0.66, 1]]]],
  S: [0.58, [[[0.56, 0.84], [0.42, 0.98], [0.18, 0.98], [0.04, 0.84], [0.06, 0.64], [0.28, 0.52], [0.52, 0.4], [0.56, 0.18], [0.42, 0.02], [0.16, 0.02], [0, 0.16]]]],
  A: [0.78, [[[0, 0], [0.39, 1], [0.78, 0]], [[0.15, 0.33], [0.63, 0.33]]]], H: [0.66, [[[0, 0], [0, 1]], [[0.66, 0], [0.66, 1]], [[0, 0.5], [0.66, 0.5]]]],
  N: [0.68, [[[0, 0], [0, 1], [0.68, 0], [0.68, 1]]]], O: [0.78, [[...arc(0.39, 0.5, 0.39, 0.5, 0, 360, 10)]]], E: [0.52, [[[0.52, 1], [0, 1], [0, 0], [0.52, 0]], [[0, 0.5], [0.46, 0.5]]]], C: [0.68, [arc(0.39, 0.5, 0.39, 0.5, 45, 315, 8)]],
  // the bank's mark: two Ts in a rounded square
  '#': [1.3, [[[0.12, -0.15], [1.18, -0.15], [1.3, -0.03], [1.3, 1.03], [1.18, 1.15], [0.12, 1.15], [0, 1.03], [0, -0.03], [0.12, -0.15]], [[0.28, 0.82], [1.02, 0.82]], [[0.65, 0.82], [0.65, 0.18]], [[0.28, 0.18], [1.02, 0.18]], [[0.28, 0.82], [0.28, 0.56], [0.65, 0.56]], [[1.02, 0.18], [1.02, 0.44], [0.65, 0.44]]]],
  L: [0.5, [[[0, 1], [0, 0], [0.5, 0]]]], W: [1.04, [[[0, 1], [0.26, 0], [0.52, 0.85], [0.78, 0], [1.04, 1]]]], G: [0.74, [[...arc(0.39, 0.5, 0.39, 0.5, 45, 315, 8), [0.7, 0.45], [0.42, 0.45]]]], V: [0.72, [[[0, 1], [0.36, 0], [0.72, 1]]]], Y: [0.7, [[[0, 1], [0.35, 0.48], [0.7, 1]], [[0.35, 0.48], [0.35, 0]]]], M: [0.84, [[[0, 0], [0, 1], [0.42, 0.25], [0.84, 1], [0.84, 0]]]], D: [0.66, [[[0, 0], [0, 1], [0.34, 1], ...arc(0.34, 0.5, 0.32, 0.5, 70, -70, 5), [0.34, 0], [0, 0]]]], ' ': [0.3, []],
}
/** A word centred on `at`'s origin; H the cap height, `sq` narrows the letters. */
export function word(m: Part, t: string, H: number, w: number, depth: number, at: (x: number, y: number, d: number) => V3, sq = 1, gap = 0.3, back = true) {
  const len = [...t].reduce((s, c) => s + GLYPH[c][0] * sq + gap, -gap)
  let u = -len / 2
  for (const c of t) { const [adv, g] = GLYPH[c], sc = c === '#' ? 1 : sq; strokes(m, g.map(q => q.map(([x, y]): XY => [(u + x * sc) * H, y * H])), { width: (c === '#' ? 0.8 : 1) * w, depth, back, place: at }); u += adv * sq + gap }
  return len * H
}
/** "Braves" on the gates, traced from the May 2017 photo of the third-base gate (px of a 3x crop). */
function braves(m: Part, at: (x: number, y: number, d: number) => V3, width: number) {
  const k = width / 1400, q = (g: number[][]): XY[] => g.map(([x, y]) => [(x - 805) * k, (430 - y) * k])
  const thick = [
    [[125, 660], [190, 545], [250, 400], [320, 305], [440, 250]], [[232, 310], [270, 240], [340, 212], [410, 230], [440, 285], [420, 350], [350, 400]], [[372, 402], [408, 470], [405, 550], [350, 620], [265, 628]],
    [[655, 405], [628, 480], [650, 528], [730, 490]], [[910, 345], [830, 350], [775, 430], [785, 500], [840, 480], [910, 350]], [[905, 355], [868, 450], [885, 495], [950, 440], [1050, 310], [1095, 300], [1080, 360], [1045, 430], [1085, 452], [1160, 370], [1185, 310]],
    [[1290, 320], [1240, 365], [1245, 415], [1310, 415]], [[1480, 215], [1462, 280], [1475, 350], [1430, 408], [1340, 408]],
  ], thin = [[[450, 580], [530, 490], [585, 410], [600, 370], [570, 358], [550, 385], [580, 412], [655, 405]], [[730, 490], [790, 430]], [[1185, 310], [1175, 288], [1150, 300], [1160, 335], [1230, 315], [1290, 250], [1330, 250], [1340, 275]], [[1290, 320], [1330, 308]], [[1340, 408], [1318, 370], [1345, 340], [1360, 370], [1310, 415]], [[1340, 400], [1400, 320], [1480, 215]]]
  strokes(m, thick.map(q), { width: 50 * k, depth: 0.3, back: true, place: at }); strokes(m, thin.map(q), { width: 28 * k, depth: 0.28, back: true, place: at })
}
/** The team's script A on the club block's roof, traced from the July 2019 night photo (px of a 4x crop). */
function scriptA(m: Part, at: (x: number, y: number, d: number) => V3, height: number) {
  const k = height / 540, q = (g: number[][]): XY[] => g.map(([x, y]) => [(x - 345) * k, (600 - y) * k])
  strokes(m, [[[585, 355], [500, 400], [420, 480], [330, 610], [270, 710], [200, 785], [120, 785], [60, 740], [45, 700]], [[575, 365], [520, 470], [470, 560], [465, 680], [510, 790], [580, 830], [640, 790], [628, 735]]].map(q), { width: 58 * k, depth: 0.4, back: true, place: at })
  strokes(m, [[[155, 705], [215, 675], [330, 655], [480, 650], [570, 610], [595, 550]]].map(q), { width: 42 * k, depth: 0.36, back: true, place: at })
}

// ---------------------------------------------------------------------------
// Outfield, from left field round to right field.

/** A bank of seats between a front and a back line: t runs from 0 at the front to 41.5 at the back. */
const strip = (g: [XY, XY][]) => new Ring(g.map(([f, b], i) => ({ a: i, W: f, S: f, J: f, CF: f, K: b, O: b })))
const block = (wall: Part, top: Part, g: XY[], z0: number, z1: number, o: Parameters<typeof mass>[5] = {}) => mass(wall, top, g, Zf(z0), Zf(z1), o)
/** A wall edge of a block with windows: `n` bays, each `f` of its width glazed, between the heights given. */
function glazed(wall: Part, back: Part, bars: Part, a: XY, b: XY, z0: number, z1: number, n: number, f: number, rows: [number, number][], detail: boolean, inside: XY, v = 2) {
  if (!detail) n = 1
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), l: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], s = l[0] * (inside[0] - a[0]) + l[1] * (inside[1] - a[1]) > 0 ? -1 : 1, w = L / n
  facade(wall, a, b, [l[0] * s, l[1] * s], Zf(z0), Zf(z1), Array.from({ length: n }, (_, i) => rows.map(([y0, y1]): Op => ({ u0: (i + 0.5 - f / 2) * w, u1: (i + 0.5 + f / 2) * w, z0: Zf(y0), z1: Zf(y1), depth: 0.45, back, bar: bars, v: detail ? v : 0, r: 0.08 }))).flat())
}
/** A low wall of even thickness along a line. */
function fence(p: Part, g: XY[], z0: number, z1: number, w = 0.25) {
  const n = g.map((q, i): XY => { const a = g[Math.max(0, i - 1)], b = g[Math.min(g.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * w, (b[0] - a[0]) / l * w] })
  const ring: XY[] = [...g.map((q, i): XY => [q[0] + n[i][0], q[1] + n[i][1]]), ...g.map((q, i): XY => [q[0] - n[i][0], q[1] - n[i][1]]).reverse()]
  mass(p, p, ring, Zf(z0), Zf(z1))
}

function outfield(p: P, detail: boolean) {
  const { seats, brick, trim, steel, win, roof } = p, aisle = detail ? roof : undefined
  // Left-field end: the decks run on past the canopy; tables in rows (the Hank Aaron Terrace) take the second deck's place.
  const rail = (go: Go, t: number, z: number, floor: number) => { if (detail) { go(t, z, trim); go(t + 0.35, z, trim); go(t + 0.35, floor, roof) } else go(t, z, roof) }
  const sta = (J: XY, O: XY): Sta => ({ a: 0, W: J, S: J, J, CF: J, K: lerp2(J, O, TK / TO), O })
  const E = new Ring([{ ...LF[0], a: 0 }, sta([-78.4, 38], [-118.3, 49]), sta([-75.1, 45.2], [-113.6, 61.5]), sta([-72, 51], [-106, 79])])
  round(E, sect(detail, (go, rows) => {
    go(0.6, -1, steel); go(0.6, 2.9, trim); go(1, 2.9, trim); go(1, 2.5, roof); rows(1.6, 2.5, 10, 7.4, 5, seats)
    go(10, 7.4, roof); go(14.6, 7.4, steel); if (detail) { go(14.6, 16.6, win) } else go(14.6, 16.6, win); go(14.6, 19.2, steel)
    go(14.6, 19.6, steel); go(12.5, 19.6, steel); rail(go, 12.5, 21.9, 21)
    rows(13.4, 21, 23, 26.9, 5, seats)
    go(23, 26.9, roof); go(32.3, 26.9, trim); go(32.3, 31, roof); if (detail) { go(44.3, 31, trim); go(44.3, 32.8, trim) } else go(44.3, 31, trim); go(TO, detail ? 32.8 : 32, trim); go(TO, -1, trim)
  }), { s0: 0, s1: 3, cap: trim, aisle, t: 14 })
  round(E, sect(detail, (go, rows) => {
    go(14.58, 14.9, steel); go(1.2, 9.4, steel); go(0, 9.6, steel); rail(go, 0, 11.7, 10.7); rows(0.9, 10.7, 11, 16, 6, seats); go(11, 16, roof); go(14.58, 16, roof)
  }), { s0: 0, s1: 0.86, cap: steel, aisle, t: 6 })
  round(E, sect(detail, go => {
    go(15, 14.4, steel); go(1.2, 9.4, steel); go(0, 9.6, steel); go(0, 11.7, trim); go(0.35, 11.7, trim); go(0.35, 10.8, roof)
    if (detail) for (const [t, z, was] of [[2.5, 11.7, 10.8], [4.9, 12.9, 11.7], [7.3, 14.1, 12.9], [9.9, 15.4, 14.1]]) { go(t, was, roof); go(t, z + 1, trim); go(t + 0.45, z + 1, trim); go(t + 0.45, z, roof) } else { go(11, 15.4, roof) }
    go(15, 15.4, roof)
  }), { s0: 0.9, s1: 3, cap: trim })
  if (detail) for (const [t, z] of [[7.3, 13.05], [9.9, 14.25]]) {
    const m = E.at(1.55, t, z), l = E.at(1.02, t, z), r = E.at(1.98, t, z), uu = unit(sub(r, l)), oo: V3 = [uu[1], -uu[0], 0]
    word(trim, 'HANK AARON TERRACE', 0.95, 0.18, 0.3, (x, y, d) => add(m, add(mul(uu, x * 0.77), add([0, 0, y + 1], mul(oo, d - 0.1)))), 0.72, 0.24, false)
  }
  // the bullpen's fence before it
  fence(seats, [[-79.4, 20.4], [-75, 32], [-70, 45.4]], -1, 2.4)

  // the bleachers
  const lf = strip([[[-68.5, 47.5], [-79.8, 70]], [[-55, 54.2], [-64, 78]], [[-40.3, 60.9], [-49.8, 86]], [[-27, 66.4], [-33, 90.5]], [[-20.5, 69.2], [-27.5, 88.8]]])
  round(lf, sect(detail, (go, rows) => { go(0, -1, seats); go(0, 2.8, trim); go(1, 2.8, trim); go(1, 2.1, roof); rows(2.4, 2.1, 40.4, 7.4, 9, seats); go(40.4, 7.4, roof); go(41.5, 7.4, steel); go(41.5, -1, steel) }), { s0: 0, s1: 4, cap: steel, aisle, t: 20, pitch: 9 })

  // the concourse behind them, on its brick and metal outer wall
  block(steel, roof, [[-79.8, 70], [-97, 72.8], [-85, 83.4], [-60, 97.4], [-40, 107.7], [-30, 112.6], [13, 112.8], [13, 98.6], [11.5, 86], [-18, 86], [-27.5, 88.8], [-33, 90.5], [-49.8, 86], [-64, 78]], -1, 7.4)
  block(brick, roof, [[-97.1, 73], [-85.1, 83.6], [-60.1, 97.6], [-40.1, 107.9], [-36.6, 106.2], [-47.4, 96.4], [-60, 90.5], [-75, 82], [-90.3, 72.2]], 5.4, 11.2, { par: detail ? 0.9 : 0, cap: trim, under: true })
  block(brick, roof, [[-27, 104.8], [-2, 104.8], [-2, 112.95], [-27, 112.95]], 5.4, 11, { par: detail ? 0.9 : 0, cap: trim, under: true })
  if (detail) for (const [a, b] of [[[-90.3, 72.2], [-75, 82]], [[-75, 82], [-60, 90.5]]] as [XY, XY][]) for (const f of [0.2, 0.5, 0.8]) { const m = lerp2(a, b, f), u = unit([b[0] - a[0], b[1] - a[1], 0]); box(steel, [m[0], m[1], Zf(9)], [u, [u[1], -u[0], 0], UP], [1.7, 0.14, 1.6]) }
  // the kids' clubhouse and the brick box beside the batter's eye
  const club: XY[] = [[-49, 97], [-37, 103.5], [-32.5, 92], [-44.5, 86.5]]
  block(brick, roof, club, 7.4, 12.2, { skip: [2] }); glazed(brick, win, trim, club[2], club[3], 7.4, 12.2, 3, 0.7, [[7.8, 11.4]], detail, club[0])
  const cu = club.map(q => lerp2(q, [-40.7, 94.7], 0.14)); block(steel, roof, cu, 12.2, 17.2, { skip: [2] }); glazed(steel, win, trim, cu[2], cu[3], 12.2, 17.2, 3, 0.8, [[13, 16.4]], detail, cu[0])
  block(steel, steel, club.map(q => lerp2(q, [-40.7, 94.7], -0.07)), 17.2, 17.9, { under: true })
  const oris: XY[] = [[-28.5, 97.3], [-18, 97.3], [-18, 89.8], [-28.5, 89.8]]
  block(brick, roof, oris, 7.4, 17.6, { par: 0.8, cap: trim, skip: [2] }); glazed(brick, win, trim, oris[2], oris[3], 7.4, 18.4, 1, 0.76, [[14.4, 16.2]], detail, oris[0], 3)

  // the batter's eye: green wall, planted ledge, and the deck over right centre
  block(brick, roof, [[-18, 85.5], [11.5, 85.5], [12, 90], [20, 87.3], [27.2, 83.8], [38, 79.3], [49.5, 73.3], [47.5, 61.8], [61.5, 61.8], [58.5, 75.5], [45, 82.7], [30, 90.2], [20, 95.2], [11.5, 98.6], [-18, 98.6]], -1, 13.4, { par: 1, cap: trim, skip: [0, 1] })
  quad(seats, v3([-18, 85.5], 0), v3([11.5, 85.5], 0), v3([11.5, 85.5], Zf(14.4)), v3([-18, 85.5], Zf(14.4)), [0, -1, 0]); quad(seats, v3([11.5, 85.5], 0), v3([12, 90], 0), v3([12, 90], Zf(14.4)), v3([11.5, 85.5], Zf(14.4)), [1, 0, 0])
  if (detail) { box(steel, [-11, 85.4, Zf(11)], [[1, 0, 0], [0, 1, 0], UP], [4.4, 0.16, 0.8]); box(trim, [-3.2, 85.4, Zf(14.35)], [[1, 0, 0], [0, 1, 0], UP], [14.7, 0.2, 0.15]) }
  block(seats, seats, [[-13, 78.8], [5.4, 78.4], [5.4, 85.5], [-13, 85.5]], -1, 5); block(seats, seats, [[-13, 71.2], [3.4, 71.2], [6, 77], [5.4, 78.4], [-13, 78.8]], -1, 1.9)
  if (detail) for (const [x, y, r] of [[-10, 75.6, 1.9], [-5.2, 75, 1.7], [-0.4, 75.6, 1.9]] as number[][]) bush(seats, x, y, 1.6, r)
  fence(seats, [[-13, 70.6], [6.6, 70.4], [20.2, 63.6], [28.8, 59.7]], -1, 2.6)

  // right field's stand over the bullpens
  const rf = strip([[[6, 77.5], [12, 90]], [[14.5, 73], [20, 87.3]], [[22.4, 69], [27.2, 83.8]], [[29.5, 65.8], [38, 79.3]], [[36.6, 62.7], [49.5, 73.3]]])
  round(rf, sect(detail, (go, rows) => { go(0, -1, brick); go(0, 4.6, steel); go(0, 7.1, trim); go(1, 7.1, trim); go(1, 6.4, roof); rows(2.4, 6.4, 40, 11.4, 8, seats); go(40, 11.4, roof); go(41.5, 11.4, steel); go(41.5, -1, steel) }), { s0: 0, s1: 4, cap: steel, aisle, t: 20, pitch: 8, doors: detail ? { from: 10, to: 18, floor: 6.4, wall: trim, base: roof, every: 2 } : undefined })

  // the terrace seats behind right field's brick wall: long tables in steps
  const ch = strip([[[29, 59.9], [36.9, 63]], [[38, 52.5], [45, 60]], [[46, 41.5], [53.5, 49]], [[51.5, 34], [59.3, 40.5]], [[57.3, 25.5], [66.3, 30.3]], [[60.8, 20.3], [70, 21]]])
  round(ch, sect(detail, go => {
    go(0, -1, seats); go(0, 2.6, brick); go(0, 5, trim); go(2.6, 5, trim); go(2.6, 4.4, roof)
    if (detail) for (const [t, z] of [[9, 5], [16.5, 5.6], [24, 6.2], [31.5, 6.8]]) { go(t, z - 0.6, roof); go(t, z + 1, trim); go(t + 1.9, z + 1, trim); go(t + 1.9, z, roof) } else go(36, 7.4, roof)
    go(38, detail ? 6.8 : 7.4, roof); go(38, 7.4, roof); go(41.5, 7.4, steel); go(41.5, -1, steel)
  }), { s0: 0, s1: 5, cap: brick })
  block(steel, roof, [[36.9, 63], [45, 60], [53.5, 49], [59.3, 40.5], [66.3, 30.3], [70, 21], [88, 21], [88, 58], [62, 76], [49.5, 73.3]], -1, 7.4)

  // the Chop House: brick with a glazed front, a balcony on it, a broad flat roof with a screen along its edge
  const low: XY[] = [[47.4, 61], [50, 54.8], [59.2, 41], [66.9, 30.2], [79, 30], [78.5, 45], [76, 52], [72, 58.5], [60, 61.6]], mid1: XY = [66, 48]
  block(brick, roof, low, 7.4, 12.6, { skip: [0, 1, 2] })
  for (const [i, n] of [[0, 1], [1, 3], [2, 2]]) glazed(brick, win, steel, low[i], low[i + 1], 7.4, 12.6, n, 0.78, [[7.7, 11]], detail, mid1, 3)
  for (const i of [0, 1, 2]) { const a = low[i], b = low[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], s = n[0] * (mid1[0] - a[0]) + n[1] * (mid1[1] - a[1]) > 0 ? -1 : 1, u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], o: V3 = [n[0] * s, n[1] * s, 0], m = lerp2(a, b, 0.5)
    box(brick, [m[0] + o[0] * 0.25, m[1] + o[1] * 0.25, Zf(13.35)], [u, o, UP], [L / 2 + 0.15, 0.4, 0.95]); if (detail) box(trim, [m[0] + o[0] * 0.25, m[1] + o[1] * 0.25, Zf(14.36)], [u, o, UP], [L / 2 + 0.2, 0.46, 0.1])
    if (detail && i === 1) word(trim, 'CHOP HOUSE', 1.05, 0.2, 0.25, (x, y, d) => add(add(v3(m, Zf(12.85)), mul(o, d + 0.6)), add(mul(u, x * (cross2(u, o) > 0 ? -1 : 1)), [0, 0, y])), 0.9, 0.3, false)
  }
  const up: XY[] = [[51, 60.6], [55, 53.6], [64, 44.6], [72, 33.6], [78.4, 32.4], [78, 45], [75.5, 51.6], [71.6, 57.8], [60, 60.9]]
  block(steel, steel, up, 12.6, 17, { skip: [0, 1, 2] }); for (const [i, n] of [[0, 2], [1, 3], [2, 3]]) glazed(steel, win, trim, up[i], up[i + 1], 12.6, 17, n, 0.86, [[13, 16.2]], detail, mid1)
  const lidR: XY[] = [[47.8, 60.9], [52.3, 51.6], [61.8, 42.3], [70.2, 31.4], [79.3, 29.7], [78.9, 45.2], [76.3, 52.3], [72.3, 58.9], [60, 61.9]]
  block(steel, roof, lidR, 17, 18, { under: true }); for (const i of [1, 2]) onEdge(win, lidR[i], lidR[i + 1], mid1, 0.5, 17.1, 17.9)

  // the club block between right field and the plaza: dark metal and glass
  const tall: XY[] = [[79.5, 63.5], [92, 71.3], [100, 64.5], [109.5, 57], [110, 47], [98, 43], [88.5, 49.5], [87, 58]], tm: XY = [97, 57]
  const floors: [number, number][] = detail ? [[8.4, 12.2], [13.6, 17.2], [18.8, 22.4], [24, 27.6], [28.6, 31.2]] : [[9, 31]]
  block(steel, roof, tall, -1, 32, { skip: [0, 1, 6, 7] }); for (const [i, n] of [[0, 2], [1, 2], [6, 1], [7, 1]]) glazed(steel, win, steel, tall[i], tall[(i + 1) % 8], -1, 32, n, 0.86, floors, detail, tm, 2)
  block(steel, roof, [[88.6, 51], [94.4, 51], [94.4, 57.4], [88.6, 57.4]], 32, 34.3)
  const m: XY[] = [[80, 36.5], [78.5, 41], [86, 49], [88.5, 49.5], [98, 43], [110, 47], [109.5, 57], [130, 38.5], [119.6, 38.5], [119.6, 21], [88, 21], [88, 30]], mm: XY = [95, 36]
  block(steel, roof, m, -1, 26.9, { skip: [0, 1, 11] }); for (const [i, n] of [[0, 1], [1, 2], [11, 2]]) glazed(steel, win, trim, m[i], m[(i + 1) % 12], -1, 26.9, n, 0.84, [[13.4, 16.6], [18.6, 21.6], [23.4, 26]], detail, mm, 1)
  block(trim, roof, [[108.2, 21.15], [119.4, 21.15], [119.4, 27], [108.2, 27]], 26.5, 31)
  const back: XY[] = [[119.6, 38.5], [119.6, -3], [127, -2.5], [137, 0.5], [146, 8], [152.6, 20.4], [141, 33.5], [133, 38.5]], bm: XY = [133, 18]
  block(trim, roof, back, -1, 27.2, { skip: [5] }); glazed(brick, win, steel, back[5], back[6], -1, 27.2, 2, 0.5, [[13, 23.5]], detail, bm)
  const south: XY[] = [[117.3, -14.8], [121.4, -19.9], [130.4, -11.2], [140.6, -2.9], [150.7, 5.6], [148.8, 8.6], [146, 8], [137, 0.5], [127, -2.5], [119.6, -3]]
  block(trim, roof, south, -1, 23.5, { skip: [1, 2, 3], par: 0 }); for (const i of [1, 2, 3]) glazed(brick, win, steel, south[i], south[i + 1], -1, 23.5, 1, 0.42, [[13, 20.5]], detail, bm)
  for (const g of [[[133.2, 43], [141.6, 34.3], [133.6, 26], [125.2, 34.4]], [[161, 12], [153, 3.4], [144.5, 12], [152.6, 20.6]]] as XY[][]) {
    const c = lerp2(g[0], g[2], 0.5)
    block(brick, roof, g, -1, 25.8, { skip: [0, 3] }); for (const i of [0, 3]) glazed(brick, win, trim, g[i], g[(i + 1) % 4], -1, 25.8, 1, 0.5, [[13, 23]], detail, c)
    block(trim, roof, g.map(q => lerp2(q, c, -0.07)), 25.8, 29, { par: detail ? 0.7 : 0, under: true })
  }
  // foul poles
  for (const [x, y] of [[59.9, 17], [-78, 19.9]] as XY[]) box(trim, [x, y, Zf(13.5)], [[1, 0, 0], [0, 1, 0], UP], detail ? [0.16, 0.16, 14.5] : [0.3, 0.3, 14.5], '-2')
}
const cross2 = (u: V3, o: V3) => u[0] * o[1] - u[1] * o[0]
function onEdge(p: Part, a: XY, b: XY, inside: XY, trimEnd: number, z0: number, z1: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], s = n[0] * (inside[0] - a[0]) + n[1] * (inside[1] - a[1]) > 0 ? -1 : 1, m = lerp2(a, b, 0.5), o: V3 = [n[0] * s, n[1] * s, 0]
  box(p, [m[0], m[1], Zf((z0 + z1) / 2)], [[(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], o, UP], [L / 2 - trimEnd, 0.22, (z1 - z0) / 2], '-1')
}
/** An evergreen in the batter's eye. */
function bush(p: Part, x: number, y: number, z: number, r: number) {
  const n = 7, q = (i: number, k: number, h: number): V3 => { const a = (2 * Math.PI * i) / n; return [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k, Zf(z + h)] }
  for (let i = 0; i < n; i++) { const o: V3 = [Math.cos((2 * Math.PI * (i + 0.5)) / n), Math.sin((2 * Math.PI * (i + 0.5)) / n), 0.3]; quad(p, q(i, 1, 0), q(i + 1, 1, 0), q(i + 1, 0.8, 1.8), q(i, 0.8, 1.8), o); quad(p, q(i, 0.8, 1.8), q(i + 1, 0.8, 1.8), [x, y, Zf(z + 4.4)], [x, y, Zf(z + 4.4)], o) }
}

// ---------------------------------------------------------------------------
// Boards, light towers, roof signs.

const TOWERS: XY[] = [[-83, 70.2], [-65, 84.2], [44, 79], [62, 64]]
function boards(p: P, detail: boolean, R: Ring) {
  const { brick, trim, steel, win, lamp } = p, X: V3 = [1, 0, 0], Y: V3 = [0, -1, 0]
  // the main board over the batter's eye
  box(steel, [-6.5, 88.4, Zf(31.7)], [X, Y, UP], [19.3, 1.7, 12.5])
  box(win, [-6.5, 86.7, Zf(34.4)], [X, Y, UP], [18.6, 0.16, 9.2], '-1')
  if (detail) for (const x of [-19, -6.5, 6]) box(trim, [x, 86.7, Zf(22.3)], [X, Y, UP], [5.95, 0.16, 2.3], '-1')
  else box(trim, [-6.5, 86.7, Zf(22.3)], [X, Y, UP], [18.6, 0.16, 2.3], '-1')
  for (const x of detail ? [-16.5, -8.5, -0.5, 7.5] : [-16, 7]) for (const y of [87.4, 89.6]) box(steel, [x, y, Zf(16.3)], [X, Y, UP], [0.35, 0.35, 3], '-2+2')
  if (detail) { for (const x of [-24, -15.2, -6.5, 2.2, 11]) box(steel, [x, 90.2, Zf(31.5)], [X, Y, UP], [0.25, 0.45, 12.2], '+1'); for (const z of [24, 31.5, 39]) box(steel, [-6.5, 90.15, Zf(z)], [X, Y, UP], [19, 0.3, 0.2], '+1') }
  if (detail) {
    const w = word(trim, 'TRUIST#PARK', 2.55, 0.5, 0.5, (x, y, d) => [-6.5 + x, 87.4 - d, Zf(45.1 + y)], 1, 0.34)
    for (let i = 0; i <= 6; i++) box(steel, [-6.5 - w / 2 + 0.7 + (i / 6) * (w - 1.4), 87.7, Zf(45.6)], [X, Y, UP], [0.1, 0.1, 1.5], '-2')
    box(steel, [-6.5, 87.7, Zf(45.6)], [X, Y, UP], [w / 2, 0.12, 0.12])
  } else box(trim, [-6.5, 87.2, Zf(45.7)], [X, Y, UP], [13.4, 0.3, 1.5])

  // light towers: four legs, crossed braces, lamps down the upper third
  for (const [x, y] of TOWERS) {
    const f = unit([C[0] - x, C[1] + 20 - y, 0]), u: V3 = [-f[1], f[0], 0], ax: [V3, V3, V3] = [u, f, UP], T = (a: number, b: number, z: number): V3 => add([x, y, Zf(z)], add(mul(u, a), mul(f, b)))
    if (!detail) { box(steel, T(0, 0, 30.45), ax, [1, 1, 31.45], '-2'); box(lamp, T(0, 1.25, 53), ax, [1.7, 0.5, 8.6]); continue }
    const h = 1.25, z0 = 7, z1 = 61.4, N = 8
    for (const a of [-h, h]) for (const b of [-h, h]) bar(steel, T(a, b, -1), T(a, b, z1), 0.17, 0.17, '-0')
    for (let i = 0; i < N; i++) {
      const lo = mix(z0 + 0.4, z1 - 0.4, i / N), hi = mix(z0 + 0.4, z1 - 0.4, (i + 1) / N), s = i % 2 ? 1 : -1
      for (const k of [-1, 1]) { bar(steel, T(-h * s, k * h, lo), T(h * s, k * h, hi), 0.09, 0.09, '-0+0'); bar(steel, T(k * h, -h * s, lo), T(k * h, h * s, hi), 0.09, 0.09, '-0+0') }
    }
    for (let r = 0; r < 7; r++) {
      const z = 45 + r * 2.5
      box(steel, T(0, 1.5, z - 0.75), ax, [2.1, 0.35, 0.1])
      for (const a of [-1.08, 1.08]) box(steel, T(a, 1.75, z), ax, [0.95, 0.32, 0.9], '', { key: '+1', part: lamp })
    }
  }
  // the second board, hung between the left-field towers
  {
    const [a, b] = TOWERS, u = unit([b[0] - a[0], b[1] - a[1], 0]), o: V3 = [u[1], -u[0], 0], c: V3 = [(a[0] + b[0]) / 2 + o[0] * 1.9, (a[1] + b[1]) / 2 + o[1] * 1.9, 0], ax: [V3, V3, V3] = [u, o, UP]
    box(steel, [c[0], c[1], Zf(29.4)], ax, [10.6, 0.7, 5]); const s = add(c, mul(o, 0.7))
    box(win, [s[0], s[1], Zf(30.9)], ax, [10.1, 0.16, 3.1], '-1'); if (detail) for (const x of [-6.8, 0, 6.8]) box(trim, add([s[0], s[1], Zf(26)], mul(u, x)), ax, [3.25, 0.16, 1.2], '-1')
    if (detail) for (const z of [26.5, 32.4]) { const k = add(c, mul(o, -0.9)); box(steel, [k[0], k[1], Zf(z)], ax, [10.6, 0.3, 0.25]) }
  }
  // "TRUIST PARK" on the canopy's back edge over the third-base gate, read from the street
  {
    const s = R.s(235), c = R.at(s, 40.2, 0), w = R.inw(s), o = mul(w, -1), u: V3 = [-o[1], o[0], 0]
    const at = (x: number, y: number, d: number): V3 => add([c[0], c[1], Zf(46.3 + y)], add(mul(u, x), mul(o, d)))
    if (detail) { const l = word(trim, 'TRUIST#PARK', 3.1, 0.6, 0.55, at, 1, 0.34); for (let i = 0; i <= 8; i++) { const q = at(-l / 2 + 0.6 + (i / 8) * (l - 1.2), 0.4, -0.25); box(steel, q, [u, o, UP], [0.12, 0.12, 2], '-2') } box(steel, at(0, 1.2, -0.25), [u, o, UP], [l / 2, 0.14, 0.14]) } else box(trim, at(0, 1.4, 0), [u, o, UP], [15.5, 0.35, 1.7])
  }
  // the script A on the club block
  {
    const f = unit([-0.75, -0.66, 0]), u: V3 = [-f[1], f[0], 0], c: V3 = [93.6, 63.8, 0], at = (x: number, y: number, d: number): V3 => add([c[0], c[1], Zf(37.4 + y)], add(mul(u, -x), mul(f, d)))
    box(trim, [c[0], c[1], Zf(33.2)], [u, f, UP], [1, 0.5, 1.4], '-2'); box(steel, [c[0], c[1], Zf(35.2)], [u, f, UP], [0.2, 0.2, 1.2])
    if (detail) scriptA(brick, at, 6)
    else { bar(brick, at(-2.4, -1.8, 0.2), at(2.2, 2.6, 0.2), 0.45, 0.45); bar(brick, at(1.4, 1.6, 0.2), at(2.2, -2.2, 0.2), 0.45, 0.45) }
  }
}

// ---------------------------------------------------------------------------
const EXTRAS = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 158, osm: 'relation/9051237', height: 63 }

export function build(detail: boolean) {
  const p: P = { seats: new Part(), brick: new Part(), trim: new Part(), steel: new Part(), win: new Part(), lamp: new Part(), roof: new Part() }
  const R = bowl(p, detail)
  facades(p, detail, R)
  outfield(p, detail)
  boards(p, detail, R)
  if (!detail) p.steel.take(p.seats) // the low model's six materials: the dark green seats and the dark steel share one
  return [
    { part: p.seats, material: finish('braves-seat-green', 0x43594f) },
    { part: p.brick, material: finish('truist-brick', 0x9f685b) },
    { part: p.trim, material: PALETTE.trim },
    { part: p.steel, material: detail ? finish('truist-steel', 0x4f565f) : finish('truist-steel-and-seats', 0x4a5858) },
    { part: p.win, material: PALETTE.window },
    { part: p.lamp, material: FLOODLIGHT },
    { part: p.roof, material: PALETTE.roof },
  ]
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail), n = parts.reduce((s, q) => s + q.part.triangles, 0)
  console.log(parts.map(q => `${q.material.name} ${q.part.triangles}`).join(', '))
  const glb = writeGlb('Truist Park', parts, EXTRAS)
  const [tris, bytes] = detail ? [40000, 1.5e6] : [6000, 250000]
  if (!process.env.OVER && (n > tris || glb.length > bytes)) throw new Error(`over budget: ${n} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/atl-truist-park${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
}
