/**
 * The Westin St. Francis, San Francisco (335 Powell Street, on Union Square)
 * — original procedural geometry, CC0-1.0, no textures.
 * bun generators/sf-westin-st-francis.ts
 *
 * One model for the whole connected complex: the 1904/1907/1913 Bliss &
 * Faville stone hotel (13 levels, 57 m to the cornice) and the 1972 William
 * Pereira tower (32 floors) behind it on the west, joined by a low link.
 * Writes two levels of detail in one frame:
 *  - models/sf-westin-st-francis.glb, the low model (budget 6,500);
 *  - models/sf-westin-st-francis.detail.glb, drawn from zoom 16.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * area centroid of the OSM outline way/332378158 (37.7877620, -122.4089472);
 * the frame is turned to BEARING 350.8 so the block lies on the axes: +x is
 * Post/Geary Street eastward, +y Powell Street northward. +x = 43.4 is the
 * Powell Street front facing Union Square, y = 41 Post Street, y = -42.6
 * Geary Street.
 *
 * Identity, in order:
 *  1. three tall stone wings facing Union Square, split by two deep light
 *     courts that open above a continuous two-storey base (the north wing
 *     twice as wide as the other two); an E plan with more courts behind;
 *  2. the heavy green copper cornice with its cresting, the frieze of
 *     roundels under it, and a bracketed mid cornice two floors lower;
 *  3. the brown-grey sandstone with banded quoins up every wing corner, the
 *     arched ground floor with red awnings, and the Powell Street entrance
 *     loggia with its columns, balustrade and red canopy;
 *  4. the 1972 tower: a pale concrete slab with sawtooth (stepped) corners,
 *     a grid of windows, and a tan, vertically fluted crown band over a dark
 *     recessed top storey;
 *  5. the dark glazed elevator bay in the middle of the tower's east face,
 *     with pale fins, standing forward and rising above the rest.
 * Secondary: the set-back attic storey and machine rooms on the old roof;
 * the red roofs; the 20 m link between hotel and tower; balconies at the mid
 * cornice; the flags on the wing tops (detail only).
 *
 * Evidence
 *  - OSM (ODbL): outline way/332378158 (hotel, 60 m, 13 levels); parts
 *    way/1091967971 (the stone hotel, 60 m, 13 levels; its outline gives the
 *    courts), way/1091967972 and way/1091967973 (the two Powell Street court
 *    floors, 1 level), way/1091967974 (the link, 3 levels) and way/435582543
 *    (the tower, 120 m, 32 levels).
 *  - USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight), 0.5 m grid read in
 *    the turned frame. Ground: lowest at Geary & Powell (y = 0 here, about
 *    21.2 m NAVD88), rising ~4.3 m to Post & Powell and ~6 m to the tower's
 *    north-west corner. Measured (above that ground, ±0.3 m): hotel roof and
 *    cornice top 57.0-57.5; attic 61.0; machine rooms 63-66.7; court floors
 *    12.2 (Powell side) and 15.5 (west side); link roof 19.4 north, 21 south;
 *    a 28 m block on the link; tower roof 118.5, its crown rim 122.5; the
 *    elevator bay block 125.0. The lidar plan fits the OSM outline within a
 *    metre except the west courts, drawn from the lidar. The tower outline
 *    (an 83.6 m slab, wider at the north with a notch on the west) is from
 *    the lidar; OSM's west edge sits 1.2 m too far west.
 *  - Mapterhorn terrain agrees with the lidar ground (0.4 m at the SE corner,
 *    6.3 m at the NW corner); see g() below.
 *  - Published: Wikipedia "Westin St. Francis": opened 1904 (Bliss & Faville),
 *    burned 1906 and restored 1907, north wing 1913, tower 1972 by William
 *    Pereira, 32 storeys; SF Landmark 302. The 1913 typical floor plan
 *    (Bliss & Faville, public domain, Commons) confirms the comb plan with
 *    light courts on both sides of a north-south corridor spine.
 *  - Photos (Wikimedia Commons / Flickr, all EVIDENCE):
 *    · San Francisco (CA, USA), The Westin St. Francis -- 2022 -- 2912.jpg,
 *      -- 2913.jpg, -- 2919.jpg, Dietmar Rabich, CC BY-SA 4.0 (the courts,
 *      quoins, frieze, mid cornice, cornice cresting, balustrade, attic);
 *    · Westin St Francis, nighttime, September 2016.jpg, Dllu, CC BY-SA 4.0
 *      (the Powell front head on, bay counts, the floodlighting);
 *    · Union Square and the Westin seen from Macy's, San Francisco.jpg, Dllu,
 *      CC BY-SA 4.0 (Geary face and tower from the south-east, night);
 *    · Westin St Francis, San Francisco 2023-07-13.jpg, The wub, CC BY-SA 4.0
 *      (the tower's stepped corners, fluted crown, glass top storey and
 *      elevator bay; the attic storey);
 *    · Westin st francis san francisco.jpg, Eric Molina, CC BY 2.0;
 *      WestinStFrancis.jpg, Binksternet, public domain; Westin St. Francis
 *      Hotel, Union Square (Flickr 25844238168) and Westin St. Francis Hotel
 *      (Flickr 206550479), Ken Lund, CC BY-SA 2.0 (the front and tower);
 *    · The Westin St. Francis Hotel San Francisco.jpg, prayitno, CC BY 2.0
 *      (the entrance loggia, arches and awnings);
 *    · Westin St. Francis side 1.JPG, BrokenSphere, CC BY 3.0 (Geary corner);
 *    · Westin St. Francis 2020 01.jpg and 02.jpg, Stilfehler, CC BY-SA 4.0
 *      (the red roofs from the tower).
 *  - Colours from those daylight photos, pulled to the palette's lightness:
 *    the sandstone a grey-brown (#827970 overcast) drawn #a9a194; the
 *    tower concrete a mid taupe-grey #9a9288; the crown band bronze-taupe
 *    metal drawn grey-tan #b0a690; the bronze glass and the near-black
 *    elevator shaft one dark bronze-grey window colour #4d4a46 (at the
 *    STYLE floor); the centre crown over the shaft drawn in the tower
 *    concrete so it reads darker than the band; the roofs
 *    a maroon red (#8a3f37) drawn #a86458; the cornice copper the palette's
 *    patina.
 *  - Estimated from the photos: storey heights (base 12 m, then 3.8 m; the
 *    tower 3.125 m), bay pitches (3.1 m hotel, four windows on each 16 m wing front as
 *    Rabich's and Dllu's photos show, 3.8 m tower), window sizes,
 *    the quoin and central pier widths, the base arches (3.4 m wide, tops at
 *    8.6 m), the loggia (11 m wide, 3 m deep, four columns), the crown band
 *    (6.5 m over a 3.5 m glass storey; 9.5 m on the elevator bay), the tower
 *    corner steps (three of 1.2 m), the crown flute pitch.
 *
 * Night: the stone hotel is floodlit from below, brightest at the frieze
 * and cornice (_FLOODLIGHT), as Dllu's night photos show; windows glow; the
 * tower crown stays unlit.
 *
 * The tower's windows are left off where its neighbours on the west (24, 41
 * and 47 m, OSM and lidar) stand against it.
 *
 * Doubts: no Mapillary token, so no street photos of the tower's west side
 * or of the link's Post and Geary faces: those keep plain windows; the
 * tower's north-west notch and west wing are from the lidar alone. The
 * frieze is drawn as roundels and small windows, the window surrounds and
 * pediments are left out; the Post Street tower entrance is not drawn (no
 * photo). OSM's 1-level court parts are 12 m tall in the lidar (the base).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant, type Swatch } from './palette'
import { type XY, rect, inset, walls, cap } from './chi-aon-center'

const ID = 'sf-westin-st-francis'
const ANCHOR: [number, number] = [37.787762, -122.4089472]
const BEARING = 350.8

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
/** The two light courts on Powell Street, which the floodlights barely reach. */
const inCourt = (p: V3) => p[0] > 27 && p[0] < 43.2 && ((p[1] > -26 && p[1] < -15.9) || (p[1] > 0.3 && p[1] < 8.8))
const STONE_LIT = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[2] < 10 ? 0.3 : inCourt(p) && p[2] > 12.5 ? 0.12 : 0.5 + 0.45 * clamp((p[2] - 40) / 16, 0, 1))
const COPPER_LIT = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.75)
const STONE: Swatch & { floodlight?: (p: V3, n: V3) => number } = { ...finish('stfrancis-sandstone', 0xa9a194), floodlight: STONE_LIT }
const CONCRETE = finish('stfrancis-concrete', 0x9a9288)
const CROWN = finish('stfrancis-crown', 0xb0a690)
const WIN = windowVariant(2, 0x4d4a46)
const RED = finish('stfrancis-red-roof', 0xa86458)
const COPPER = { ...PALETTE.patina, floodlight: COPPER_LIT }

/** The ground in this frame, above the lowest point (Geary & Powell); lidar and terrain. */
const g = (x: number, y: number) => Math.max(0, 3.3 - 0.0214 * x + 0.0476 * y)

type Q = { stone: Part; conc: Part; crown: Part; win: Part; red: Part; cop: Part }
type Mass = { poly: XY[]; z0: number; z1: number }

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())
function inPoly(x: number, y: number, r: XY[]) {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}
const convexAt = (r: XY[], i: number) => {
  const p = r[(i - 1 + r.length) % r.length], c = r[i], n = r[(i + 1) % r.length]
  return (c[0] - p[0]) * (n[1] - c[1]) - (c[1] - p[1]) * (n[0] - c[0]) > 0
}
/** Along wall a→b: s metres along, `o` outside, height z. */
function wallFrame(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, o: number, z: number): V3 => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o, z]
  return { L, u, n, P }
}
/** A box standing on wall a→b: s0..s1 along it, d proud, z0..z1; faces toward the wall left out. */
function boxOn(p: Part, a: XY, b: XY, s0: number, s1: number, d: number, z0: number, z1: number, bottom = true, o0 = 0) {
  const { P } = wallFrame(a, b)
  p.quad(P(s0, o0 + d, z0), P(s1, o0 + d, z0), P(s1, o0 + d, z1), P(s0, o0 + d, z1))
  p.quad(P(s0, o0, z0), P(s0, o0 + d, z0), P(s0, o0 + d, z1), P(s0, o0, z1))
  p.quad(P(s1, o0 + d, z0), P(s1, o0, z0), P(s1, o0, z1), P(s1, o0 + d, z1))
  p.quad(P(s0, o0 + d, z1), P(s1, o0 + d, z1), P(s1, o0, z1), P(s0, o0, z1))
  if (bottom) p.quad(P(s0, o0, z0), P(s1, o0, z0), P(s1, o0 + d, z0), P(s0, o0 + d, z0))
}
/** A free-standing box. */
function box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom = false) {
  const r = rect(x0, y0, x1, y1)
  walls(p, r, z0, z1)
  if (top) cap(top, r, z1)
  if (bottom) cap(p, r, z0, false)
}
/** A projecting band round ring r (counter-clockwise): `d` out, z0..z1, with its soffit and top. */
function band(p: Part, r: XY[], d: number, z0: number, z1: number, top = true, edges?: (i: number) => boolean) {
  const o = inset(r, -d)
  for (let i = 0; i < r.length; i++) {
    if (edges && !edges(i)) continue
    const j = (i + 1) % r.length
    const A = r[i], B = r[j], OA = o[i], OB = o[j]
    p.quad([OA[0], OA[1], z0], [OB[0], OB[1], z0], [OB[0], OB[1], z1], [OA[0], OA[1], z1])
    p.quad([A[0], A[1], z0], [B[0], B[1], z0], [OB[0], OB[1], z0], [OA[0], OA[1], z0]) // soffit, facing down
    if (top) p.quad([OA[0], OA[1], z1], [OB[0], OB[1], z1], [B[0], B[1], z1], [A[0], A[1], z1])
  }
  return o
}
/** Inward-facing walls of ring r (a parapet's inner face). */
function innerWalls(p: Part, r: XY[], z0: number, z1: number) {
  walls(p, [...r].reverse(), z0, z1)
}
/** A flat disc on wall a→b (a roundel), centre s along, z up. */
function roundel(p: Part, a: XY, b: XY, s: number, z: number, rad: number, seg: number, out = 0.06) {
  const { P } = wallFrame(a, b)
  for (let k = 0; k < seg; k++) {
    const t0 = (2 * Math.PI * k) / seg, t1 = (2 * Math.PI * (k + 1)) / seg
    p.tri(P(s, out, z), P(s + rad * Math.cos(t0), out, z + rad * Math.sin(t0)), P(s + rad * Math.cos(t1), out, z + rad * Math.sin(t1)))
  }
}
/** A round-headed panel on wall a→b: s0..s1, z0 to the spring zs, then a semicircle. */
function archPanel(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, seg: number, out = 0.06) {
  const { P } = wallFrame(a, b)
  if (zs > z0) p.quad(P(s0, out, z0), P(s1, out, z0), P(s1, out, zs), P(s0, out, zs))
  const r = (s1 - s0) / 2, c = (s0 + s1) / 2
  for (let k = 0; k < seg; k++) {
    const t0 = (Math.PI * k) / seg, t1 = (Math.PI * (k + 1)) / seg
    p.tri(P(c, out, zs), P(c + r * Math.cos(t0), out, zs + r * Math.sin(t0)), P(c + r * Math.cos(t1), out, zs + r * Math.sin(t1)))
  }
}
/** A vertical prism of n sides (a column), centre (x, y). */
function column(p: Part, x: number, y: number, rad: number, z0: number, z1: number, seg: number) {
  const r: XY[] = Array.from({ length: seg }, (_, i) => [x + rad * Math.cos((2 * Math.PI * i) / seg), y + rad * Math.sin((2 * Math.PI * i) / seg)] as XY)
  walls(p, r, z0, z1)
}
/** Replace each listed convex corner of ring r by `k` square steps of `s` metres. */
function stepCorners(r: XY[], corners: number[], k: number, s: number): XY[] {
  const out: XY[] = []
  r.forEach((c, i) => {
    if (!corners.includes(i)) { out.push(c); return }
    const p = r[(i - 1 + r.length) % r.length], n = r[(i + 1) % r.length]
    const l1 = Math.hypot(c[0] - p[0], c[1] - p[1]), l2 = Math.hypot(n[0] - c[0], n[1] - c[1])
    const u1: XY = [(c[0] - p[0]) / l1, (c[1] - p[1]) / l1], u2: XY = [(n[0] - c[0]) / l2, (n[1] - c[1]) / l2]
    const A: XY = [c[0] - u1[0] * k * s, c[1] - u1[1] * k * s]
    out.push(A)
    for (let j = 1; j <= k; j++) {
      out.push([A[0] + u2[0] * j * s + u1[0] * (j - 1) * s, A[1] + u2[1] * j * s + u1[1] * (j - 1) * s])
      out.push([A[0] + u2[0] * j * s + u1[0] * j * s, A[1] + u2[1] * j * s + u1[1] * j * s])
    }
  })
  return out
}

// ---------------------------------------------------------------- the plan
// The stone hotel above the base (way/1091967971, west courts from lidar).
const HOTEL: XY[] = ccw([
  [-7.2, -42.6], [43.4, -42.6], [43.4, -25.9], [27.6, -25.9], [27.6, -16], [43.4, -16], [43.4, 0.4], [27.1, 0.4],
  [27.1, 8.7], [43.4, 8.7], [43.4, 41], [2, 41], [2, 24.5], [17.5, 24.5], [17.5, 20.5], [2, 20.5], [2, 1],
  [11, 1], [11, -3], [-7.1, -3], [-7.1, -21], [12, -21], [12, -27.8], [-7.2, -27.8],
])
// The two-storey base, under the hotel and its Powell Street courts.
const BASE: XY[] = ccw([[-7.2, -42.6], [43.4, -42.6], [43.4, 41], [2, 41], [2, 1], [-7.2, 1]])
const ATTIC: XY[] = ccw([[3.5, 1.5], [13, 1.5], [13, -29.5], [28.5, -29.5], [28.5, 14], [36.5, 14], [36.5, 39], [3.5, 39]])
const LINK_S: XY[] = rect(-23.1, -42.6, -7.2, -3)
const LINK_N: XY[] = ccw([[-23.1, -3], [-7.2, -3], [-7.2, 1], [2, 1], [2, 41], [-23.1, 41]])
const BLOCK28: XY[] = rect(-9, 1, 2, 13)
const SW_COURT: XY[] = rect(-7.2, -27.8, 12, -21)
const NW_COURT: XY[] = rect(2, 20.5, 17.5, 24.5)
// The tower (lidar), its corners stepped; the elevator bay; the tall centre block.
const TOWER_RAW: XY[] = ccw([[-23.1, -42.6], [-23.1, 41], [-47.6, 41], [-47.6, 29.5], [-42.8, 29.5], [-42.8, 12.5], [-47.6, 12.5], [-47.6, -1], [-39.8, -1], [-39.8, -42.6]])
const BAY: XY[] = rect(-23.1, -4.5, -18, 12.5)
const CENTRE: XY[] = rect(-31.5, -4.5, -18, 12.5)

// heights (lidar, above the Geary & Powell corner)
const BASE_TOP = 12, CORNICE = 57.4, ROOF = 57.0, ATTIC_TOP = 61
const T_GLASS = 112.5, T_CROWN0 = 116, T_ROOF = 118.5, T_TOP = 122.5
const C_CROWN0 = 115.5, C_ROOF = 123, C_TOP = 125
const STOREY = 3.8

function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q: Q = { stone: new Part(), conc: new Part(), crown: new Part(), win: new Part(), red: new Part(), cop: new Part() }
  const masses: Mass[] = []

  const tCorners = TOWER_RAW.map((c, i) => i).filter((i) => {
    const c = TOWER_RAW[i]
    return convexAt(TOWER_RAW, i) && [[-23.1, -42.6], [-23.1, 41], [-47.6, 41], [-39.8, -42.6]].some(([x, y]) => Math.abs(c[0] - x) < 0.01 && Math.abs(c[1] - y) < 0.01)
  })
  const TOWER = stepCorners(TOWER_RAW, tCorners, 3, 1.2)

  masses.push(
    { poly: BASE, z0: 0, z1: BASE_TOP }, { poly: HOTEL, z0: BASE_TOP, z1: CORNICE }, { poly: ATTIC, z0: ROOF, z1: ATTIC_TOP },
    { poly: LINK_S, z0: 0, z1: 21 }, { poly: LINK_N, z0: 0, z1: 19.4 }, { poly: BLOCK28, z0: 0, z1: 28 },
    { poly: SW_COURT, z0: 0, z1: 15.5 }, { poly: NW_COURT, z0: 0, z1: 15.5 },
    { poly: TOWER, z0: 0, z1: T_TOP }, { poly: BAY, z0: 0, z1: C_CROWN0 }, { poly: CENTRE, z0: C_CROWN0, z1: C_TOP },
  )
  // The neighbours against the tower's west side (OSM and lidar: 24 m, the Native Sons
  // Building 41 m, the Martin Lawrence Gallery 47 m): not drawn, they only hide windows.
  masses.push(
    { poly: rect(-62, -1, -47.6, 41), z0: 0, z1: 23.5 }, { poly: rect(-62, -25.9, -39.8, -1), z0: 0, z1: 40.5 },
    { poly: rect(-62, -42.6, -39.8, -25.9), z0: 0, z1: 46.5 },
  )

  /** Clip a panel z0..z1 whose outside test point is (x, y) against the other masses; null if hidden. */
  function clip(x: number, y: number, z0: number, z1: number): [number, number] | null {
    for (let pass = 0; pass < 2; pass++)
      for (const m of masses) {
        if (!inPoly(x, y, m.poly)) continue
        if (m.z0 <= z0 + 0.01 && m.z1 > z0) {
          if (m.z1 >= z1 - 0.9) return null
          z0 = m.z1 + 0.6
        } else if (m.z0 > z0 && m.z0 < z1) z1 = Math.min(z1, m.z0 - 0.4)
      }
    return z1 - z0 > 0.8 ? [z0, z1] : null
  }

  type Spec = { rows: [number, number][]; pitch: number; w: number; quoin: number; inner: number; pier?: number; pierMin?: number; minLen?: number; out?: number }
  /**
   * Window panels on every wall of ring r: bays of `pitch`, windows `w` wide,
   * clear of `quoin` at convex corners and `inner` at re-entrant ones, with a
   * blank central pier on long walls. Returns the bays placed, per wall.
   */
  function facade(p: Part, r: XY[], spec: Spec, keep?: (a: XY, b: XY, i: number) => boolean) {
    const placed: { a: XY; b: XY; centres: number[]; s0: number; s1: number }[] = []
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      const { L, P } = wallFrame(a, b)
      if (L < (spec.minLen ?? 3) || (keep && !keep(a, b, i))) continue
      const e0 = convexAt(r, i) ? spec.quoin : spec.inner, e1 = convexAt(r, (i + 1) % r.length) ? spec.quoin : spec.inner
      const segs: [number, number][] = spec.pier && L >= (spec.pierMin ?? 28) ? [[e0, L / 2 - spec.pier / 2], [L / 2 + spec.pier / 2, L - e1]] : [[e0, L - e1]]
      const centres: number[] = []
      for (const [s0, s1] of segs) {
        if (s1 - s0 < spec.w + 0.3) continue
        const k = Math.max(1, Math.round((s1 - s0) / spec.pitch)), bw = (s1 - s0) / k
        for (let j = 0; j < k; j++) centres.push(s0 + bw * (j + 0.5))
      }
      for (const c of centres)
        for (const [z0, z1] of spec.rows) {
          const t = P(c, 0.6, 0)
          const cz = clip(t[0], t[1], z0, z1)
          if (!cz) continue
          const o = spec.out ?? 0.05
          p.quad(P(c - spec.w / 2, o, cz[0]), P(c + spec.w / 2, o, cz[0]), P(c + spec.w / 2, o, cz[1]), P(c - spec.w / 2, o, cz[1]))
        }
      placed.push({ a, b, centres, s0: segs[0][0], s1: segs[segs.length - 1][1] })
    }
    return placed
  }
  /** Storey groups: from z0, `per` storeys of `h` a panel, each inset `gap`/2 top and bottom, to z1. */
  const groups = (z0: number, z1: number, h: number, per: number, gap: number): [number, number][] => {
    const out: [number, number][] = []
    for (let z = z0; z < z1 - h * 0.9; z += h * per) out.push([z + gap / 2, Math.min(z + h * per, z1) - gap / 2])
    return out
  }

  // ================================================================ STONE HOTEL
  // ---- base: walls, arcade, bands. The loggia is a recess in the Powell wall.
  const LOG0 = -13.3, LOG1 = -2.3, LOG_D = 3.0, ARCH_TOP = 8.6, BAND0 = 9.4, BAND1 = 10.2
  const baseLo: XY[] = ccw([[-7.2, -42.6], [43.4, -42.6], [43.4, LOG0], [43.4 - LOG_D, LOG0], [43.4 - LOG_D, LOG1], [43.4, LOG1], [43.4, 41], [2, 41], [2, 1], [-7.2, 1]])
  walls(q.stone, baseLo, 0, ARCH_TOP)
  walls(q.stone, BASE, ARCH_TOP, BASE_TOP)
  // loggia ceiling
  q.stone.quad([43.4 - LOG_D, LOG0, ARCH_TOP], [43.4 - LOG_D, LOG1, ARCH_TOP], [43.4, LOG1, ARCH_TOP], [43.4, LOG0, ARCH_TOP])
  // base top: the floors of the Powell Street courts
  cap(q.conc, BASE, BASE_TOP) // the court floors, grey roofing
  // band over the arcade on the three street faces
  const street = (i: number) => {
    const a = BASE[i], b = BASE[(i + 1) % BASE.length]
    return (Math.abs(a[1] + 42.6) < 0.1 && Math.abs(b[1] + 42.6) < 0.1) || (Math.abs(a[0] - 43.4) < 0.1 && Math.abs(b[0] - 43.4) < 0.1) || (Math.abs(a[1] - 41) < 0.1 && Math.abs(b[1] - 41) < 0.1)
  }
  band(q.stone, BASE, 0.6, BAND0, BAND1, true, street)
  // the arcade: round-headed openings along Powell, Geary and Post, tops level, feet on the sloping street
  for (let i = 0; i < BASE.length; i++) {
    if (!street(i)) continue
    const a = BASE[i], b = BASE[(i + 1) % BASE.length]
    const { L, P } = wallFrame(a, b)
    const pitch = 4.4, n = Math.floor((L - 2.4) / pitch), off = (L - n * pitch) / 2
    for (let k = 0; k < n; k++) {
      const c = off + pitch * (k + 0.5), [x, y] = P(c, 0, 0)
      if (Math.abs(a[0] - 43.4) < 0.1 && y > LOG0 - 1.2 && y < LOG1 + 1.2) continue // the loggia
      const w = 3.4, zs = ARCH_TOP - w / 2, z0 = g(x, y) + 0.3
      if (zs - z0 < 1.5) continue
      archPanel(q.win, a, b, c - w / 2, c + w / 2, z0, zs, D ? 10 : 6)
      // mezzanine window over each arch, under the band
      if (D) {
        const { P: Pw } = wallFrame(a, b)
        q.win.quad(Pw(c - 0.9, 0.05, BAND1 + 0.5), Pw(c + 0.9, 0.05, BAND1 + 0.5), Pw(c + 0.9, 0.05, BASE_TOP - 0.4), Pw(c - 0.9, 0.05, BASE_TOP - 0.4))
        // the red awning in the arch head: a quarter-dome of `seg` facets
        const seg = 5, r = w / 2 - 0.1
        for (let s = 0; s < seg; s++) {
          const t0 = (Math.PI * s) / seg, t1 = (Math.PI * (s + 1)) / seg
          const e0 = P(c + r * Math.cos(t0), 0.08, zs + r * Math.sin(t0)), e1 = P(c + r * Math.cos(t1), 0.08, zs + r * Math.sin(t1))
          const f0 = P(c + r * Math.cos(t0), 1.0, zs - 0.4), f1 = P(c + r * Math.cos(t1), 1.0, zs - 0.4)
          q.red.quad(e0, e1, f1, f0)
          q.red.tri(P(c, 0.08, zs - 0.4), f0, f1) // underside, lit warm at night by the arcade
        }
      }
    }
  }
  // the Powell Street loggia: back wall glazing, four columns, entablature, balustrade, red canopy
  {
    const gy = g(43.4, (LOG0 + LOG1) / 2), xb = 43.4 - LOG_D
    q.win.quad([xb + 0.05, LOG0 + 0.6, gy], [xb + 0.05, LOG1 - 0.6, gy], [xb + 0.05, LOG1 - 0.6, ARCH_TOP - 0.8], [xb + 0.05, LOG0 + 0.6, ARCH_TOP - 0.8])
    for (const y of [-12.4, -9.9, -5.7, -3.2]) {
      column(q.stone, 42.7, y, 0.5, gy, ARCH_TOP - 0.7, D ? 12 : 6)
      if (D) box(q.stone, 42.7 - 0.65, y - 0.65, 42.7 + 0.65, y + 0.65, ARCH_TOP - 0.7, ARCH_TOP, null, true)
    }
    // balustrade on the band over the loggia
    const a: XY = [43.4, LOG0 - 0.6], b: XY = [43.4, LOG1 + 0.6]
    if (D) {
      const { L } = wallFrame(a, b)
      boxOn(q.stone, a, b, 0, L, 0.3, BAND1 + 0.95, BAND1 + 1.15, true, 0.25)
      for (let s = 0.3; s <= L - 0.2; s += 0.55) boxOn(q.stone, a, b, s, s + 0.16, 0.16, BAND1, BAND1 + 0.95, false, 0.32)
    } else boxOn(q.stone, a, b, 0, wallFrame(a, b).L, 0.3, BAND1, BAND1 + 1.0, false, 0.25)
    // canopy over the doors, on two posts
    box(q.red, 43.4, -9.4, 46.6, -6.2, gy + 3.7, gy + 4.5, q.red, true)
    if (D) for (const y of [-9.2, -6.4]) box(q.stone, 46.3, y - 0.1, 46.5, y + 0.1, gy, gy + 3.7, null)
  }
  // balustrades across the two Powell Street courts, on the base
  for (const [y0, y1] of [[-25.9, -16], [0.4, 8.7]]) {
    const a: XY = [43.4, y0], b: XY = [43.4, y1], L = y1 - y0
    if (D) {
      boxOn(q.stone, a, b, 0, L, 0.35, BASE_TOP + 0.9, BASE_TOP + 1.1, true, -0.35)
      for (let s = 0.25; s <= L - 0.2; s += 0.55) boxOn(q.stone, a, b, s, s + 0.16, 0.16, BASE_TOP, BASE_TOP + 0.9, false, -0.27)
    } else boxOn(q.stone, a, b, 0, L, 0.3, BASE_TOP, BASE_TOP + 1.0, false, -0.3)
  }

  // ---- the hotel above the base
  walls(q.stone, HOTEL, BASE_TOP, CORNICE)
  innerWalls(q.stone, HOTEL, ROOF, CORNICE)
  cap(q.red, HOTEL, ROOF)
  const MID0 = BASE_TOP + 8 * STOREY + 0.1 // 42.5
  const MID1 = MID0 + 0.8
  const FRIEZE0 = MID1 + 2 * STOREY + 0.2 // 51.1
  const BED0 = 54.6, CORONA0 = 55.6
  band(q.stone, HOTEL, 0.45, MID0, MID1)
  band(q.stone, HOTEL, 0.5, BED0, CORONA0, false)
  const corona = band(q.cop, HOTEL, 1.3, CORONA0, CORNICE, false)
  // the cornice top: outer edge down to the wall line, a slight chamfer
  for (let i = 0; i < HOTEL.length; i++) {
    const j = (i + 1) % HOTEL.length, A = HOTEL[i], B = HOTEL[j], OA = corona[i], OB = corona[j]
    q.cop.quad([OA[0], OA[1], CORNICE], [OB[0], OB[1], CORNICE], [B[0], B[1], CORNICE], [A[0], A[1], CORNICE])
  }
  const hotelRows: [number, number][] = D
    ? [...Array.from({ length: 8 }, (_, k) => [BASE_TOP + k * STOREY + 0.9, BASE_TOP + k * STOREY + 3.1] as [number, number]),
       ...Array.from({ length: 2 }, (_, k) => [MID1 + k * STOREY + 0.8, MID1 + k * STOREY + 3.0] as [number, number])]
    : [...groups(BASE_TOP, BASE_TOP + 8 * STOREY, STOREY, 3, 1.8), [MID1 + 0.8, MID1 + 2 * STOREY - 0.8]]
  const spec: Spec = { rows: hotelRows, pitch: 3.1, w: D ? 1.45 : 1.5, quoin: 2.2, inner: 0.9, pier: 5.0, pierMin: 26 }
  const bays = facade(q.win, HOTEL, spec)
  // the frieze: a small window over every bay and a roundel between bays (detail), small squares (low)
  for (const { a, b, centres } of bays) {
    for (const c of centres) {
      const t = wallFrame(a, b).P(c, 0.6, 0)
      if (!clip(t[0], t[1], FRIEZE0 + 0.6, FRIEZE0 + 2.4)) continue
      const { P } = wallFrame(a, b), hw = D ? 0.5 : 0.65
      q.win.quad(P(c - hw, 0.05, FRIEZE0 + 0.7), P(c + hw, 0.05, FRIEZE0 + 0.7), P(c + hw, 0.05, FRIEZE0 + 2.2), P(c - hw, 0.05, FRIEZE0 + 2.2))
    }
    if (D) for (let k = 0; k < centres.length - 1; k++) {
      const s = (centres[k] + centres[k + 1]) / 2
      if (centres[k + 1] - centres[k] > 4.5) continue // the central pier
      const t = wallFrame(a, b).P(s, 0.6, 0)
      if (!clip(t[0], t[1], FRIEZE0 + 0.6, FRIEZE0 + 2.4)) continue
      roundel(q.win, a, b, s, FRIEZE0 + 1.45, 0.62, 10)
      roundel(q.stone, a, b, s, FRIEZE0 + 1.45, 0.85, 10, 0.03)
    }
  }

  // detail: quoins up every convex corner (alternating long and short blocks), the
  // rusticated central piers, modillions under the corona, cresting on top,
  // balconies at the mid cornice on the Powell fronts, the flags.
  if (D) {
    for (let i = 0; i < HOTEL.length; i++) {
      const a = HOTEL[i], b = HOTEL[(i + 1) % HOTEL.length]
      const { L, P } = wallFrame(a, b)
      const blocks = (s0: number, flip: boolean, toward: 1 | -1) => {
        for (let z = BASE_TOP, k = 0; z < MID0 - 0.5; z += 1.9, k++) {
          const t = P(s0 + toward * 1.2, 0.6, 0)
          if (!clip(t[0], t[1], z, z + 1.9)) continue
          const w = (k % 2 === 0) !== flip ? 2.3 : 1.5
          const s1 = s0 + toward * w
          boxOn(q.stone, a, b, Math.min(s0, s1), Math.max(s0, s1), 0.14, z + 0.06, z + 1.84, true)
        }
      }
      if (convexAt(HOTEL, i) && L >= 6) blocks(0, false, 1)
      if (convexAt(HOTEL, (i + 1) % HOTEL.length) && L >= 6) blocks(L, true, -1)
      if (L >= 26) { // the rusticated central pier: banded courses
        for (let z = BASE_TOP; z < MID0 - 0.5; z += 0.95) {
          const t = P(L / 2, 0.6, 0)
          if (!clip(t[0], t[1], z, z + 0.95)) continue
          boxOn(q.stone, a, b, L / 2 - 2.0, L / 2 + 2.0, 0.1, z + 0.05, z + 0.85, true)
        }
      }
      // modillions and cresting along the cornice
      for (let s = 0.8; s < L - 0.5; s += 1.6) {
        const t = P(s, 0.6, 0)
        if (!clip(t[0], t[1], CORONA0 - 0.6, CORONA0 + 0.2)) continue
        // a modillion under the corona: front, sides and soffit (its top is under the corona)
        const { P: Pm } = wallFrame(a, b), m0 = CORONA0 - 0.55, m1 = CORONA0
        q.cop.quad(Pm(s - 0.2, 1.15, m0), Pm(s + 0.2, 1.15, m0), Pm(s + 0.2, 1.15, m1), Pm(s - 0.2, 1.15, m1))
        q.cop.quad(Pm(s - 0.2, 0, m0), Pm(s - 0.2, 1.15, m0), Pm(s - 0.2, 1.15, m1), Pm(s - 0.2, 0, m1))
        q.cop.quad(Pm(s + 0.2, 1.15, m0), Pm(s + 0.2, 0, m0), Pm(s + 0.2, 0, m1), Pm(s + 0.2, 1.15, m1))
        q.cop.quad(Pm(s - 0.2, 0, m0), Pm(s + 0.2, 0, m0), Pm(s + 0.2, 1.15, m0), Pm(s - 0.2, 1.15, m0))
      }
      for (let s = 0.6; s < L - 0.3; s += 1.2) {
        const { P: Pc } = wallFrame(a, b)
        const o = 1.05
        // an antefix: a small upright pointed leaf, a wedge 0.2 m thick
        const bl = Pc(s - 0.25, o, CORNICE), br = Pc(s + 0.25, o, CORNICE), tip = Pc(s, o, CORNICE + 0.75)
        const bl2 = Pc(s - 0.25, o - 0.2, CORNICE), br2 = Pc(s + 0.25, o - 0.2, CORNICE), tip2 = Pc(s, o - 0.2, CORNICE + 0.75)
        q.cop.tri(bl, br, tip); q.cop.tri(br2, bl2, tip2)
        q.cop.quad(br, br2, tip2, tip); q.cop.quad(bl2, bl, tip, tip2)
      }
    }
    // balconies over the mid cornice on the three Powell fronts: a slab and a balustrade
    for (const [y0, y1] of [[-42.6, -25.9], [-16, 0.4], [8.7, 41]] as [number, number][]) {
      const a: XY = [43.4, y0], b: XY = [43.4, y1], L = y1 - y0
      const runs: [number, number][] = L > 26 ? [[3.0, L / 2 - 2.6], [L / 2 + 2.6, L - 3.0]] : [[3.0, L - 3.0]]
      for (const [s0, s1] of runs) {
        boxOn(q.stone, a, b, s0, s1, 0.9, MID1, MID1 + 0.25, true, 0.45)
        boxOn(q.stone, a, b, s0, s1, 0.18, MID1 + 1.0, MID1 + 1.18, true, 1.12)
        for (let s = s0 + 0.15; s <= s1 - 0.12; s += 0.5) boxOn(q.stone, a, b, s, s + 0.14, 0.14, MID1 + 0.25, MID1 + 1.0, false, 1.14)
      }
    }
    // flags on the three wing tops, near the Powell front
    for (const y of [-34.2, -7.8, 24.8]) {
      box(q.conc, 40.6, y - 0.12, 40.84, y + 0.12, ROOF, ROOF + 9, q.conc)
      box(q.cop, 40.5, y - 0.22, 40.94, y + 0.22, ROOF + 9, ROOF + 9.45, q.cop)
    }
  }

  // ---- the attic storey and machine rooms on the roof
  walls(q.stone, ATTIC, ROOF, ATTIC_TOP - 0.4)
  band(q.stone, ATTIC, 0.3, ATTIC_TOP - 0.4, ATTIC_TOP)
  cap(q.red, ATTIC, ATTIC_TOP)
  facade(q.win, ATTIC, { rows: [[ROOF + 1.0, ATTIC_TOP - 1.2]], pitch: 3.3, w: 1.4, quoin: 1.0, inner: 0.8 })
  box(q.conc, 15, 31, 21, 38.5, ATTIC_TOP, 66.7, q.red)
  box(q.conc, 13.5, -8, 19, -1, ATTIC_TOP, 66.0, q.red)
  box(q.conc, 11.5, -31, 16.5, -23, ROOF, 63.6, q.red)

  // ================================================================ LINK
  for (const [r, h] of [[LINK_S, 21], [LINK_N, 19.4], [BLOCK28, 28], [SW_COURT, 15.5], [NW_COURT, 15.5]] as [XY[], number][]) {
    walls(q.conc, r, 0, h)
    band(q.conc, r, 0.25, h - 0.6, h)
    cap(r === SW_COURT || r === NW_COURT ? q.conc : q.red, r, h)
  }
  // the link's street faces: two rows of windows over a plain ground storey
  const linkRows: [number, number][] = D ? [[8, 10.4], [11.5, 13.9], [15, 17.4]] : [[8, 13.9], [15, 17.4]]
  facade(q.win, LINK_S, { rows: linkRows, pitch: 3.6, w: 1.8, quoin: 1.2, inner: 0.8 }, (a, b) => Math.abs(a[1] + 42.6) < 0.1 && Math.abs(b[1] + 42.6) < 0.1)
  facade(q.win, LINK_N, { rows: linkRows.map(([a, b]) => [a + 2, b + 1.5 > 18.6 ? 18.6 : b + 1.5] as [number, number]), pitch: 3.6, w: 1.8, quoin: 1.2, inner: 0.8 }, (a, b) => Math.abs(a[1] - 41) < 0.1 && Math.abs(b[1] - 41) < 0.1)

  // ================================================================ TOWER
  walls(q.conc, TOWER, 0, T_GLASS)
  const glassRing = inset(TOWER, 0.4)
  // the ledge over the concrete, then the recessed glass storey
  for (let i = 0; i < TOWER.length; i++) {
    const j = (i + 1) % TOWER.length, A = TOWER[i], B = TOWER[j], a = glassRing[i], b = glassRing[j]
    q.conc.quad([A[0], A[1], T_GLASS], [B[0], B[1], T_GLASS], [b[0], b[1], T_GLASS], [a[0], a[1], T_GLASS])
  }
  walls(q.win, glassRing, T_GLASS, T_CROWN0)
  // the crown band, soffit over the glass, parapet and roof
  const crownOut = inset(TOWER, -0.5), crownIn = inset(TOWER, 1.2)
  walls(q.crown, crownOut, T_CROWN0, T_TOP)
  for (let i = 0; i < TOWER.length; i++) {
    const j = (i + 1) % TOWER.length
    const o = crownOut, g2 = glassRing, n = crownIn
    q.crown.quad([g2[i][0], g2[i][1], T_CROWN0], [g2[j][0], g2[j][1], T_CROWN0], [o[j][0], o[j][1], T_CROWN0], [o[i][0], o[i][1], T_CROWN0])
    q.crown.quad([o[i][0], o[i][1], T_TOP], [o[j][0], o[j][1], T_TOP], [n[j][0], n[j][1], T_TOP], [n[i][0], n[i][1], T_TOP])
  }
  innerWalls(q.crown, crownIn, T_ROOF, T_TOP)
  cap(q.conc, crownIn, T_ROOF)
  /** Flutes on the crown: triangular ribs standing on ring r, pitch p, from z0 to z1. */
  const flutes = (r: XY[], pitch: number, depth: number, z0: number, z1: number) => {
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      const { L, P } = wallFrame(a, b)
      if (L < pitch * 0.9) continue
      const k = Math.max(1, Math.floor(L / pitch)), off = (L - k * pitch) / 2
      for (let j = 0; j < k; j++) {
        const c = off + pitch * (j + 0.5), hw = pitch * 0.42
        const t = P(c, depth + 0.3, 0)
        if (masses.some((m) => m.poly !== TOWER && m.z1 > z0 + 1 && m.z0 < z1 && inPoly(t[0], t[1], m.poly))) continue
        const L0 = P(c - hw, 0, z0), R0 = P(c + hw, 0, z0), F0 = P(c, depth, z0)
        const L1 = P(c - hw, 0, z1), R1 = P(c + hw, 0, z1), F1 = P(c, depth, z1)
        q.crown.quad(L0, F0, F1, L1); q.crown.quad(F0, R0, R1, F1)
        q.crown.tri(L1, F1, R1); q.crown.tri(L0, R0, F0)
      }
    }
  }
  flutes(crownOut, D ? 1.3 : 2.6, 0.4, T_CROWN0, T_TOP)

  // tower windows: one per 3.8 m bay; three storeys a panel (low), each storey (detail)
  const TH = 3.125
  const towerRows: [number, number][] = D
    ? Array.from({ length: 32 }, (_, k) => [BASE_TOP + 0.5 + k * TH + 0.55, BASE_TOP + 0.5 + k * TH + 2.55] as [number, number]).filter(([, z1]) => z1 < T_GLASS - 0.3)
    : groups(BASE_TOP + 0.5, T_GLASS, TH, 3, 2.3)
  facade(q.win, TOWER, { rows: towerRows, pitch: 3.8, w: 2.0, quoin: 0.7, inner: 0.7, minLen: 4 })
  if (D) facade(q.win, TOWER, { rows: towerRows, pitch: 1.2, w: 0.7, quoin: 0.0, inner: 0.0, minLen: 1.0 }, (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]) < 1.3)

  // the elevator bay: one near-black glass shaft from the link roof to its crown
  walls(q.conc, BAY, 0, C_CROWN0)
  for (let i = 0; i < BAY.length; i++) {
    const a = BAY[i], b = BAY[(i + 1) % BAY.length]
    if (Math.abs(a[0] + 23.1) < 0.01 && Math.abs(b[0] + 23.1) < 0.01) continue // inside the tower
    const { L, P } = wallFrame(a, b)
    const z0 = 21.6, gz = [[z0, C_CROWN0 - 0.1]]
    for (const [g0, g1] of gz) q.win.quad(P(0.4, 0.05, g0), P(L - 0.4, 0.05, g0), P(L - 0.4, 0.05, g1), P(0.4, 0.05, g1))
  }
  // the centre block's taller crown
  const cOut = inset(CENTRE, -0.5), cIn = inset(CENTRE, 1.0)
  walls(q.conc, cOut, C_CROWN0, C_TOP)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    q.conc.quad([CENTRE[i][0], CENTRE[i][1], C_CROWN0], [CENTRE[j][0], CENTRE[j][1], C_CROWN0], [cOut[j][0], cOut[j][1], C_CROWN0], [cOut[i][0], cOut[i][1], C_CROWN0])
    q.conc.quad([cOut[i][0], cOut[i][1], C_TOP], [cOut[j][0], cOut[j][1], C_TOP], [cIn[j][0], cIn[j][1], C_TOP], [cIn[i][0], cIn[i][1], C_TOP])
  }
  innerWalls(q.conc, cIn, C_ROOF, C_TOP)
  cap(q.conc, cIn, C_ROOF)
  {
    // flutes on the centre crown wherever it stands clear of the tower's crown
    for (let i = 0; i < 4; i++) {
      const a = cOut[i], b = cOut[(i + 1) % 4]
      const { L, P } = wallFrame(a, b)
      const pitch = D ? 1.3 : 2.4, k = Math.floor(L / pitch), off = (L - k * pitch) / 2
      for (let j = 0; j < k; j++) {
        const c = off + pitch * (j + 0.5), hw = pitch * 0.42
        const t = P(c, 0.7, 0)
        const z0 = inPoly(t[0], t[1], TOWER) ? T_ROOF : C_CROWN0
        const L0 = P(c - hw, 0, z0), R0 = P(c + hw, 0, z0), F0 = P(c, 0.4, z0)
        const L1 = P(c - hw, 0, C_TOP), R1 = P(c + hw, 0, C_TOP), F1 = P(c, 0.4, C_TOP)
        q.conc.quad(L0, F0, F1, L1); q.conc.quad(F0, R0, R1, F1)
        q.conc.tri(L1, F1, R1); q.conc.tri(L0, R0, F0)
      }
    }
  }

  return [
    { part: q.stone, material: STONE },
    { part: q.conc, material: CONCRETE },
    { part: q.crown, material: CROWN },
    { part: q.win, material: WIN },
    { part: q.red, material: RED },
    { part: q.cop, material: COPPER },
  ]
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('The Westin St. Francis', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: C_TOP,
    replaces: ['way/332378158', 'way/1091967971', 'way/1091967972', 'way/1091967973', 'way/1091967974', 'way/435582543'],
  })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
