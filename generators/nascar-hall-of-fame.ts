/**
 * NASCAR Hall of Fame, Charlotte (Pei Cobb Freed & Partners, 2010) —
 * procedural, CC0-1.0, no textures.
 * bun generators/nascar-hall-of-fame.ts   (writes the low and the detail GLB)
 *
 * Map frame: x across the block (+x towards South Caldwell Street, south-east),
 * y along it (+y towards the plaza and East Brooklyn Village Avenue, north-east),
 * z up, metres. Bearing 55°, the long axis of the OSM outline; the anchor is the
 * area centroid of the outline (way/322278731).
 *
 * What makes it read as itself: the stainless-steel "racetrack" ribbon wrapped
 * round the oval. It is a flaring bowl on the long sides and the west end. At
 * the plaza it twists: its upper edge slides down the Great Hall's parapet, its
 * lower edge swings out and up, and it leaves the building as a wing with a
 * slotted underside that ends in the stone block with the video screen. Behind
 * it the Great Hall's leaning glass stands on a stone plinth that climbs like a
 * banked turn. Then the signs.
 *
 * Exception to "no lettering" (STYLE.md, Famous signs): the user asked for the
 * building's own signs, so its three name signs are lettered.
 *  - West wall: five slanted bars (two yellow, two red, one broad blue), NASCAR
 *    HALL OF FAME in black and CHARLOTTE in blue, 12.9 m long. Photo of 2021.
 *  - Over the plaza's video screen: the same wordmark, dark on a white panel,
 *    8.1 m long. The panel is stone here. Photos of 2021 and 2023. The screen
 *    shows changing adverts, so it is a plain blue lit panel.
 *  - Along the plaza plinth: spaced dark metal letters 0.45 m tall. Detail only,
 *    as they cannot be read from afar.
 * Left out: the painted shields and arrows of 2011-12 at the west corners (the
 * 2021 photo shows the north one replaced; no later photo shows the south one),
 * banners, posters, the restaurant's signs, and NASCAR Plaza, the office tower
 * alongside, which is a separate building.
 *
 * Night: the Great Hall is lit from inside and the plinth letters glow white
 * (photo of 2012 and the undated dusk photo), and the old header over the screen
 * was lit too. No night photo shows the signs of 2020-21; they are drawn lit as
 * the ones they replaced. The black letters share the glass's `window` material
 * to stay within six, so they glow warm white. The slots stay dark: one photo
 * shows the wing's lit red, the night photo of 2012 shows them all unlit. The
 * steel at the east end is uplit from the ground (2012).
 *
 * Measurements. z = 0 is the lowest ground under the footprint, 1.6 m over the
 * lidar grid's lowest point.
 *  - Lidar (USGS 3DEP NC Phase 4, Mecklenburg 2016, 0.5 m): rim and roof 20.9 /
 *    20.6, west-end roof and stone wall 13.7, stone block 22.5 with a 22.9
 *    parapet, ballroom 26.4, penthouse 24.5, the wing's outer edge from 15.2 to
 *    20.3, plaza ground 3.7 to 5.1.
 *  - Three photos (marked *) with cameras fitted to the lidar's rim, parapet,
 *    wing and ground, to about 0.2 m near the fitted curves: the ribbon's two
 *    edges, its foot (11.0 west, 10-11 south-east, 8.5 at the east end), the
 *    slots, the glass sill (8.5 falling to 5.5), the murals and every sign.
 *  - A fourth fit, of the south-east side, is looser (about 1 m; the columns'
 *    places to 2 m). Estimated: the set-back of the walls behind them, the
 *    columns' lean, the opening near the tower, the depth of the letters.
 *
 * Corrected from the first version, whose photos these are too: the plinth was
 * 3 m tall all along, so the plaza's ground buried its glass; the blade was a
 * thin fin, not the twisted skin; the west wall was curved, and is straight with
 * the bowl cutting through it; the stone block was 17 m too short.
 *
 * Photos (evidence)
 *  - * NASCAR Hall of Fame, Denton Harryman, 2021, CC0
 *    https://commons.wikimedia.org/wiki/File:NASCAR_Hall_of_Fame_(51360569094).jpg
 *  - * NASCAR Hall of Fame, Jeffrey Hayes, 2021, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:NASCAR_Hall_of_Fame_(51418867039).jpg
 *  - * NASCAR Hall of Fame, Daniel Lobo, 2012, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:NASCAR_Hall_of_Fame_(7553589908).jpg
 *  - the same at night, Daniel Lobo, 2012, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:NASCAR_Hall_of_Fame_(7553592986).jpg
 *  - the plaza at dusk, uploaded by sikarklub, Public Domain Mark
 *    https://www.flickr.com/photos/sikk/53366032339/
 *  - under the wing at dusk, 2010, uploaded by sikarklub, Public Domain Mark
 *    https://www.flickr.com/photos/sikk/53365917233/
 *  - the south-east side, MalcolmWP, 2013, CC BY-SA 3.0 
 *    https://commons.wikimedia.org/wiki/File:NASCAR_Hall_of_Fame_and_Corporate_Headquarters_of_Chiquita_Brands_International_Inc_in_Charlotte_North_Carolina_-_East.jpg
 *  - the south corner, Ken Lund, 2011, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:NASCAR_Hall_of_Fame,_Charlotte,_North_Carolina_(5811078928).jpg
 *  - from the south, City Dweller 2, December 2023, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:550_South_from_Brooklyn_Village_Blvd_December_2023.jpg
 *  - from the north, City Dweller 2, December 2023, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:550_South_from_MLK_Jr_and_South_Brevard_December_2023.jpg
 *  - the stone block from the convention centre, Groupuscule, 2012, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:NASCAR_HoF_from_CCC.JPG
 *  - NC OneMap latest orthoimagery (terms: free and unrestricted use), plan
 *
 * Doubts: a renovation runs from May 2026 to summer 2027 and its first phase
 * includes "new signs"; no source says any is outside, and no open photo later
 * than December 2023 was found. The roof is white in the aerial and takes the
 * stone's colour.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ---------------------------------------------------------------------------
// Small helpers.

const unit3 = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

const area = (poly: XY[]) => poly.reduce((s, p, i) => {
  const q = poly[(i + 1) % poly.length]
  return s + p[0] * q[1] - q[0] * p[1]
}, 0) / 2
const ccw = (poly: XY[]) => (area(poly) < 0 ? [...poly].reverse() : poly)

/** Ear clipping, for the concave roof of the oval. */
function earClip(poly: XY[]): [number, number, number][] {
  const idx = poly.map((_, i) => i)
  const out: [number, number, number][] = []
  const crossz = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) =>
    crossz(a, b, p) > 1e-9 && crossz(b, c, p) > 1e-9 && crossz(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let clipped = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const a = poly[i0], b = poly[i1], c = poly[i2]
      if (crossz(a, b, c) <= 1e-9) continue
      if (idx.some(j => j !== i0 && j !== i1 && j !== i2 && inside(poly[j], a, b, c))) continue
      out.push([i0, i1, i2])
      idx.splice(k, 1)
      clipped = true
      break
    }
    if (!clipped) idx.splice(0, 1) // degenerate sliver: drop a collinear point
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

/** A flat convex polygon facing `n`. */
function face(p: Part, pts: V3[], n: V3) {
  const N = unit3(n)
  for (let i = 1; i < pts.length - 1; i++)
    if (Math.hypot(...cross3(sub3(pts[i], pts[0]), sub3(pts[i + 1], pts[0]))) > 1e-6) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [N, N, N])
}
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
/** Unit normal to the right of travel: outward on a counter-clockwise path. */
function right(a: XY, b: XY): XY {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1
  return [dy / l, -dx / l]
}
/** `v` read off a table of [key, value] rows with rising keys. */
function table(rows: [number, number][], k: number) {
  if (k <= rows[0][0]) return rows[0][1]
  for (let i = 1; i < rows.length; i++) if (k <= rows[i][0]) {
    const [a, u] = rows[i - 1], [b, w] = rows[i]
    return u + (w - u) * (k - a) / (b - a)
  }
  return rows.at(-1)![1]
}
/** Points on a Catmull-Rom curve through `pts`, `n` to a span. */
function spline(pts: number[][], n: number): number[][] {
  const out: number[][] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    for (let k = 0; k < n; k++) {
      const t = k / n
      out.push(p1.map((_, c) => 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t * t * t)))
    }
  }
  out.push([...pts.at(-1)!])
  return out
}
/** A path moved `d` to its left (inward), `d` a number or a function of the point. */
function inward(pts: XY[], d: number | ((p: XY) => number)): XY[] {
  return pts.map((p, i) => {
    const n = right(pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]), k = typeof d === 'number' ? d : d(p)
    return [p[0] - n[0] * k, p[1] - n[1] * k]
  })
}

/** A counter-clockwise polygon moved in by `d`, corners mitred. */
function inset(poly: XY[], d: number): XY[] {
  const n = poly.length
  return poly.map((p, i) => {
    const a = right(poly[(i + n - 1) % n], p), b = right(p, poly[(i + 1) % n]), m: XY = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(...m) || 1
    const k = d / Math.max(0.5, (m[0] * a[0] + m[1] * a[1]) / l) / l
    return [p[0] - m[0] * k, p[1] - m[1] * k]
  })
}

// ---------------------------------------------------------------------------
// Plan, in the model frame. Heights from the lidar and the fitted photos.

const RIM = 20.9, ROOF = 20.6, LOW = 13.7, FOOT = 11
const LOW_Y = -82.5 // the low west-end roof lies beyond this line

/** The rim: south-east side, tower corner to the east end (OSM outline). */
const EAST: XY[] = [
  [51.5, -5], [53.3, 13.5], [54.2, 30.8], [54.3, 39.4], [53, 53.3], [51.6, 62.5], [48.9, 73.6], [45.2, 82.2],
  [41.4, 87.9], [37.9, 92], [34.1, 94.8], [29.9, 97.2], [25.8, 98.7], [21.8, 99.6],
]
/** The Great Hall's parapet, from the east end round to the entrance (lidar). */
const FRONT: XY[] = [
  [17.7, 100], [13.9, 99.6], [8.5, 98.4], [3.7, 96], [1, 93.7], [-1.5, 91.2], [-4, 89.2], [-6, 87.1], [-8, 84.4], [-9.5, 81.5], [-11, 78.2],
  [-12.2, 75], [-13.2, 71.8], [-14.2, 68.8], [-14.9, 65.5], [-15.2, 61], [-15, 53.6],
]
/** The rim from the stone block round the west end to the tower (OSM outline). */
const WEST: XY[] = [
  [-44, -9.5], [-44.8, -21.9], [-45, -35.6], [-44.4, -48.4], [-43.2, -60.5], [-41.4, -69.8], [-38.9, -78.4], [-36.2, -84.3], [-32.6, -90.3],
  [-27.8, -96.1], [-21, -101.4], [-15.2, -104.2], [-9.2, -105.4], [-4.2, -105.7], [0.4, -105.1], [4.5, -104], [10.8, -100.9],
  [18.5, -94.6], [22.7, -89.9], [26.1, -85.2], [30.3, -77.2],
]
/** The skin over the plaza, east end to the stone block: upper edge, lower (then leading) edge, and the underside's inner edge. */
const TWIST: [V3, V3, V3][] = [
  [[17.7, 100, 20.9], [18.6, 97.4, 8.7], [18.4, 93.5, 9]],
  [[13.6, 99.5, 20.8], [15.2, 97.4, 9.4], [14.6, 93.6, 9.8]],
  [[10.4, 98.7, 20.6], [12, 97.1, 10.2], [11.2, 93.8, 10.7]],
  [[6.5, 97.4, 20.2], [7.4, 96.1, 11.2], [6.3, 93.2, 11.8]],
  [[3.2, 95.6, 19.9], [3.4, 95.2, 12.3], [2, 92.1, 13]],
  [[0.7, 93.5, 19.6], [-0.4, 94.2, 13.2], [-1.2, 90.8, 14]],
  [[-1.7, 91, 19.2], [-4, 92.4, 14.3], [-3.8, 88.4, 15]],
  [[-4.2, 89, 18.8], [-7.5, 89.5, 15.4], [-6, 86, 15.8]],
  [[-6.5, 86.5, 18.6], [-10.7, 86.2, 16.4], [-8, 83.4, 16.3]],
  [[-8.7, 83.2, 18.5], [-13.3, 82.9, 17.2], [-10.2, 80.4, 16.6]],
  [[-10.6, 79.8, 18.2], [-15.8, 79.7, 17.8], [-12.4, 77, 16.6]],
  [[-12.7, 76.4, 17.9], [-18.6, 76.1, 18.2], [-14.5, 73.8, 16.5]],
  [[-15, 72.7, 17.7], [-21, 72.2, 18.6], [-16.4, 70.6, 16.4]],
  [[-17.4, 68.7, 17.8], [-23, 67.8, 19.2], [-18.2, 67, 16.3]],
  [[-19.8, 64.7, 17.8], [-24.5, 64, 19.7], [-19.9, 63.4, 15.9]],
  [[-22, 60.4, 17.9], [-25.7, 60, 20], [-21.6, 59.4, 15.4]],
  [[-24.3, 56, 18], [-27, 55.9, 20.3], [-23.6, 55.4, 14.9]],
  [[-26.6, 52, 18], [-28.2, 52, 20.5], [-26.2, 52, 14.6]],
]
const BLOCK: XY[] = [[-28.8, 73.7], [-49.9, 71.7], [-45.6, 23.8], [-44, 7.5], [-44, -9.5], [-23, -8], [-22.8, 9.5], [-26.8, 52.4]]
const BALLROOM: XY[] = [[-21.1, -82.3], [24.2, -77.8], [18.1, -9], [-27.3, -13.2]]
const LINK: XY[] = [[27.6, -3.1], [17.7, -3.8], [18.1, -9], [24.2, -77.8], [30.3, -77.2], [26.1, -43.6], [27.1, -7.7]]
/** Along the tower's north-west face, west to east. */
const TOWER_SIDE: XY[] = [[30.3, -77.2], [28.7, -64.5], [26.1, -43.6], [25.9, -29.3], [27.1, -7.7], [28, 0], [45, -1.7], [45.6, -5]]
const WALL_W: XY = [-34.3, -102.4], WALL_E: XY = [23, -97.5] // the straight stone wall on Brooklyn Village Avenue

// ---------------------------------------------------------------------------
// Letters: convex pieces in cap heights (u right, v up), traced from the
// rectified photos of 2021.

type Glyph = XY[][]
const box = (u0: number, v0: number, u1: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
/** An even stroke along a line, mitred, as one quad a segment. */
function line(pts: XY[], w: number): Glyph {
  const closed = Math.hypot(pts[0][0] - pts.at(-1)![0], pts[0][1] - pts.at(-1)![1]) < 1e-6, n = pts.length
  const side = pts.map((p, i) => {
    const a = i > 0 ? pts[i - 1] : closed ? pts[n - 2] : null, b = i < n - 1 ? pts[i + 1] : closed ? pts[1] : null
    const n0 = a ? right(a, p) : right(p, b!), n1 = b ? right(p, b) : n0
    const m: XY = [n0[0] + n1[0], n0[1] + n1[1]], l = Math.hypot(...m) || 1, k = (w / 2) / Math.max(0.5, (m[0] * n0[0] + m[1] * n0[1]) / l) / l
    return [[p[0] + m[0] * k, p[1] + m[1] * k], [p[0] - m[0] * k, p[1] - m[1] * k]] as [XY, XY]
  })
  return side.slice(0, -1).map((s, i) => [s[0], side[i + 1][0], side[i + 1][1], s[1]])
}
/** A leaning leg of `w` across, from u0 on the baseline to u1 at height v. */
const leg = (u0: number, u1: number, w: number, v = 1): XY[] => [[u0, 0], [u0 + w, 0], [u1 + w, v], [u1, v]]

/** NASCAR's own squared letters with clipped corners, each `W` wide. */
function logo(ch: string): [Glyph, number] {
  const w = 0.17, h = w / 2, W = 0.6, c = 0.13, R = W - h, T = 1 - h
  switch (ch) {
    case 'N': return [[box(0, 0, w, 1), box(W - w, 0, W, 1), [[0, 1], [W - w, 0], [W, 0], [w, 1]]], W]
    case 'A': return [[...line([[h, 0], [h, T - c], [h + c, T], [R - c, T], [R, T - c], [R, 0]], w), box(w, 0.32, W - w, 0.32 + w)], W]
    case 'S': return [line([[h, 0.28], [h, h + c], [h + c, h], [R - c, h], [R, h + c], [R, 0.5 - 0.06], [R - c, 0.53], [h + c, 0.53], [h, 0.62], [h, T - c], [h + c, T], [R - c, T], [R, T - c], [R, 0.73]], w), W]
    case 'C': return [line([[R, 0.32], [R, h + c], [R - c, h], [h + c, h], [h, h + c], [h, T - c], [h + c, T], [R - c, T], [R, T - c], [R, 0.68]], w), W]
    default: return [[...line([[h, 0], [h, T], [R - c, T], [R, T - c], [R, 0.42 + c], [R - c, 0.42], [w, 0.42]], w), box(W - w - 0.03, 0, W - 0.03, 0.42 - h)], W] // R
  }
}
/** The heavy italic of HALL OF FAME. */
function heavy(ch: string): [Glyph, number] {
  const w = 0.24, t = 0.2
  switch (ch) {
    case 'H': return [[box(0, 0, w, 1), box(0.62, 0, 0.62 + w, 1), box(w, 0.4, 0.62, 0.4 + t)], 0.86]
    case 'A': return [[leg(0, 0.38, 0.26), [[0.74, 0], [1, 0], [0.62, 1], [0.38, 1]], box(0.24, 0.17, 0.76, 0.17 + 0.17)], 1]
    case 'L': return [[box(0, 0, w, 1), box(w, 0, 0.72, t)], 0.72]
    case 'F': return [[box(0, 0, w, 1), box(w, 1 - t, 0.74, 1), box(w, 0.4, 0.66, 0.4 + t)], 0.76]
    case 'M': return [[box(0, 0, w, 1), box(0.86, 0, 0.86 + w, 1), [[0.43, 0.12], [0.67, 0.12], [w, 1], [0.05, 1]], [[0.43, 0.12], [0.67, 0.12], [1.05, 1], [0.86, 1]]], 1.1]
    default: return [[box(0, 0, w, 1), box(w, 0, 0.76, t), box(w, 0.4, 0.7, 0.4 + t * 0.95), box(w, 1 - t, 0.78, 1)], 0.78] // E
  }
}
/** The geometric capitals of CHARLOTTE and of the plinth letters. */
function geometric(ch: string, w: number, n: number): [Glyph, number] {
  const h = w / 2
  const arc = (cx: number, r: number, a0: number, a1: number): XY[] => Array.from({ length: n + 1 }, (_, i) => {
    const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180
    return [cx + r * Math.cos(a), 0.5 + (0.5 - h) * Math.sin(a)]
  })
  switch (ch) {
    case 'C': return [line(arc(0.42, 0.42 - h, 45, 315), w), 0.75]
    case 'O': return [line(arc(0.46, 0.46 - h, 0, 360), w), 0.92]
    case 'S': return [line([[0.02, 0.2], [0.16, h], [0.38, h], [0.5, 0.2], [0.42, 0.42], [0.14, 0.58], [0.06, 0.78], [0.2, 1 - h], [0.4, 1 - h], [0.54, 0.82]], w), 0.6]
    case 'N': return [[box(0, 0, w, 1), box(0.72 - w, 0, 0.72, 1), [[0, 1], [0.72 - w, 0], [0.72, 0], [w, 1]]], 0.72]
    case 'H': return [[box(0, 0, w, 1), box(0.7 - w, 0, 0.7, 1), box(w, 0.5 - h, 0.7 - w, 0.5 + h)], 0.7]
    case 'A': return [[leg(0, 0.42 - h, w), [[0.84 - w, 0], [0.84, 0], [0.42 + h, 1], [0.42 - h, 1]], box(0.2, 0.2, 0.64, 0.2 + w)], 0.84]
    case 'R': return [[...line([[h, 0], [h, 1 - h], [0.36, 1 - h], [0.52, 0.72], [0.36, 0.45], [w, 0.45]], w), [[0.42, 0], [0.64, 0], [0.44, 0.45], [0.24, 0.45]]], 0.64]
    case 'L': return [[box(0, 0, w, 1), box(w, 0, 0.5, w)], 0.5]
    case 'T': return [[box(0, 1 - w, 0.64, 1), box(0.32 - h, 0, 0.32 + h, 1 - w)], 0.64]
    case 'F': return [[box(0, 0, w, 1), box(w, 1 - w, 0.52, 1), box(w, 0.42, 0.46, 0.42 + w)], 0.52]
    case 'M': return [[box(0, 0, w, 1), box(0.9 - w, 0, 0.9, 1), [[0.45 - h, 0], [0.45 + h, 0], [w, 1], [0, 1]], [[0.45 - h, 0], [0.45 + h, 0], [0.9, 1], [0.9 - w, 1]]], 0.9]
    default: return [[box(0, 0, w, 1), box(w, 0, 0.54, w), box(w, 0.42, 0.5, 0.42 + w), box(w, 1 - w, 0.54, 1)], 0.54] // E
  }
}
/** Lays a glyph's pieces on a sign: fronts, and with `sides` their edges back to the wall. */
type Place = (u: number, v: number, w: number) => V3
function letter(p: Part, g: Glyph, at: Place, depth: number, sides: boolean) {
  const n = sub3(at(0, 0, 1), at(0, 0, 0))
  for (const poly of g) {
    const pts = area(poly) > 0 ? poly : [...poly].reverse()
    face(p, pts.map(q => at(q[0], q[1], depth)), n)
    if (sides) pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length], m = right(a, b)
      face(p, [at(...a, 0), at(...b, 0), at(...b, depth), at(...a, depth)], sub3(at(m[0], m[1], 0), at(0, 0, 0)))
    })
  }
}

// ---------------------------------------------------------------------------

function build(fine: boolean) {
  const steel = new Part(), dark = new Part(), stone = new Part()
  const yellow = new Part(), red = new Part(), blue = new Part()
  const U: V3 = [0, 0, 1], D: V3 = [0, 0, -1]

  /** Flat roof over any simple polygon. */
  const roof = (poly: XY[], z: number, p = stone) => {
    const q = ccw(poly)
    for (const [a, b, c] of earClip(q)) p.tri([...q[a], z], [...q[b], z], [...q[c], z], undefined, undefined, undefined, [U, U, U])
  }
  /** Upright walls along a path, outward to the right; `z0`, `z1` may vary. */
  const walls = (p: Part, path: XY[], z0: number | ((q: XY) => number), z1: number | ((q: XY) => number), smooth = true) => {
    const lo = (q: XY) => typeof z0 === 'number' ? z0 : z0(q), hi = (q: XY) => typeof z1 === 'number' ? z1 : z1(q)
    const N = path.map((_, i) => right(path[Math.max(0, i - 1)], path[Math.min(path.length - 1, i + 1)]))
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i], b = path[i + 1], f = right(a, b)
      const na: V3 = smooth ? [...N[i], 0] : [...f, 0], nb: V3 = smooth ? [...N[i + 1], 0] : [...f, 0]
      const P: V3[] = [[...a, lo(a)], [...b, lo(b)], [...b, hi(b)], [...a, hi(a)]]
      p.tri(P[0], P[1], P[2], undefined, undefined, undefined, [na, nb, nb])
      p.tri(P[0], P[2], P[3], undefined, undefined, undefined, [na, nb, na])
    }
  }
  /** A plain block. `skip` leaves out hidden sides. */
  const block = (p: Part, poly: XY[], z0: number, z1: number, skip: number[] = [], top = true) => {
    const q = ccw(poly)
    q.forEach((a, i) => { if (!skip.includes(i)) walls(p, [a, q[(i + 1) % q.length]], z0, z1, false) })
    if (top) roof(q, z1, p)
  }
  /** A straight wall's own axes: metres along from a, height, metres out. */
  const wallPlace = (a: XY, b: XY) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = right(a, b)
    return (s: number, z: number, out: number): V3 => [a[0] + t[0] * s + n[0] * out, a[1] + t[1] * s + n[1] * out, z]
  }
  const panel = (p: Part, at: ReturnType<typeof wallPlace>, s0: number, z0: number, s1: number, z1: number, out: number, back = 0) => {
    const n = sub3(at(0, 0, 1), at(0, 0, 0)), t = sub3(at(1, 0, 0), at(0, 0, 0)), o = (v: V3): V3 => [-v[0], -v[1], -v[2]]
    face(p, [at(s0, z0, out), at(s1, z0, out), at(s1, z1, out), at(s0, z1, out)], n)
    if (back === out) return
    face(p, [at(s0, z1, out), at(s1, z1, out), at(s1, z1, back), at(s0, z1, back)], U)
    face(p, [at(s0, z0, out), at(s1, z0, out), at(s1, z0, back), at(s0, z0, back)], D)
    face(p, [at(s0, z0, out), at(s0, z1, out), at(s0, z1, back), at(s0, z0, back)], o(t))
    face(p, [at(s1, z0, out), at(s1, z1, out), at(s1, z1, back), at(s1, z0, back)], t)
  }

  // -------------------------------------------------------------------------
  // The ribbon. Each section runs from the upper edge down the outer face to
  // the lower edge, then back under.
  type Section = { up: V3; low: V3; keel: V3 }
  const step = fine ? 3 : 1, V = fine ? 5 : 2
  const curve = (path: XY[], foot: (p: XY, i: number) => [number, number]): Section[] => path.map((p, i) => {
    const n = right(path[Math.max(0, i - 1)], path[Math.min(path.length - 1, i + 1)]), [d, z] = foot(p, i)
    return { up: [...p, RIM], low: [p[0] - n[0] * d, p[1] - n[1] * d, z], keel: [p[0] - n[0] * 7.5, p[1] - n[1] * 7.5, z + 0.1] }
  })
  const refine = (S: Section[], n: number): Section[] => {
    const flat = spline(S.map(s => [...s.up, ...s.low, ...s.keel]), n)
    return flat.map(r => ({ up: r.slice(0, 3) as V3, low: r.slice(3, 6) as V3, keel: r.slice(6, 9) as V3 }))
  }
  /** The outer face bows out by a twentieth of its height. */
  const skin = (s: Section, v: number): V3 => {
    const c = sub3(s.up, s.low), k = sub3(s.keel, s.low), l = dot3(c, c)
    const away = add3(k, c, -dot3(k, c) / l), b = 0.05 * Math.sqrt(l) * 4 * v * (1 - v)
    return add3(lerp3(s.low, s.up, v), unit3(away), -b)
  }
  const sweep = (S: Section[], n = V) => {
    const grid = S.map(s => Array.from({ length: n + 1 }, (_, k) => skin(s, k / n)))
    const N = grid.map((r, i) => r.map((_, k) => {
      const t = sub3(grid[Math.min(S.length - 1, i + 1)][k], grid[Math.max(0, i - 1)][k])
      const c = sub3(r[Math.min(n, k + 1)], r[Math.max(0, k - 1)]), m = unit3(cross3(t, c))
      return dot3(m, sub3(S[i].keel, lerp3(S[i].up, S[i].low, 0.5))) > 0 ? [-m[0], -m[1], -m[2]] as V3 : m
    }))
    for (let i = 0; i < S.length - 1; i++) {
      for (let k = 0; k < n; k++) {
        const q: [number, number][] = [[i, k], [i + 1, k], [i + 1, k + 1], [i, k + 1]]
        const tri = (a: number, b: number, c: number) => steel.tri(...[a, b, c].map(j => grid[q[j][0]][q[j][1]]) as [V3, V3, V3], undefined, undefined, undefined, [a, b, c].map(j => N[q[j][0]][q[j][1]]))
        tri(0, 1, 2); tri(0, 2, 3)
      }
      const a = S[i], b = S[i + 1], m = cross3(sub3(b.low, a.low), sub3(a.keel, a.low))
      const out = dot3(m, sub3(a.up, a.low)) > 0 ? [-m[0], -m[1], -m[2]] as V3 : m
      face(steel, [a.low, b.low, b.keel], out); face(steel, [a.low, b.keel, a.keel], out)
    }
  }
  /** The free end of a sweep, closed by its section. */
  const endCap = (s: Section, n: V3) => face(steel, [...Array.from({ length: V + 1 }, (_, k) => skin(s, 1 - k / V)), s.keel], n)
  /** The rim's flat top and its inside face down to the roof. */
  const lip = (S: Section[], z: (p: V3) => number) => {
    const inn = inward(S.map(s => [s.up[0], s.up[1]] as XY), p => p[1] > 60 ? table([[9, 0.7], [34, 2.6]], p[0]) : 2.6)
    for (let i = 0; i < S.length - 1; i++) {
      const a = S[i].up, b = S[i + 1].up, c = inn[i], d = inn[i + 1], n = right(inn[i], inn[i + 1])
      face(steel, [a, b, [...d, RIM]], U); face(steel, [a, [...d, RIM], [...c, RIM]], U)
      face(steel, [[...c, RIM], [...d, RIM], [...d, z(b)], [...c, z(a)]], [-n[0], -n[1], 0])
    }
  }

  // South-east side: the foot rises from 10 m by the tower to 11, then dives to
  // the Great Hall's sill at the east end. The end by the tower is raked.
  const eastFoot = (p: XY, i: number): [number, number] => [3, p[0] > 48 ? table([[-5, 9.8], [30, 10], [55, 10.6], [73, 11]], p[1]) : table([[21.8, 8.6], [30, 9], [38, 9.9], [45.2, 10.8], [48.9, 11]], p[0])]
  const eastS = curve(EAST, eastFoot)
  eastS[0].low[1] += 5; eastS[0].keel[1] += 5
  const east = refine([...eastS, ...TWIST.map(([up, low, keel]) => ({ up, low, keel }))], step)
  sweep(east)
  endCap(east[0], [0, -1, 0])
  { // the wall behind the raked end, up to the tower's corner
    const { up, keel } = east[0], top: V3 = [45.6, -5, ROOF]
    face(stone, [top, keel, up], [0, -1, 0]); face(stone, [[43.5, 0.2, 11.1], [47.5, 0.2, 11.1], [47.5, 0.2, ROOF], [43.5, 0.2, ROOF]], [0, -1, 0])
    face(stone, [top, up, [...inward([EAST[0], EAST[1]], 2.6)[0], ROOF]], U)
  }
  const twistAt = eastS.length * step
  lip(east.slice(0, twistAt + 2 * step + 1), () => ROOF)
  // The wing's inner edge, facing the glass, where it stands clear of it.
  for (let i = twistAt + 6 * step; i < east.length - 1; i++) {
    const a = east[i], b = east[i + 1], n = cross3(sub3(b.up, a.up), sub3(a.keel, a.up))
    const o = dot3(n, sub3(a.low, a.up)) > 0 ? [-n[0], -n[1], -n[2]] as V3 : n
    face(steel, [a.up, b.up, b.keel], o); face(steel, [a.up, b.keel, a.keel], o)
  }

  // West: the bowl from the stone block round to the tower, its far end raked.
  const westS = curve(WEST, () => [2.8, FOOT])
  const last = westS.at(-1)!
  last.low = add3(last.low, [-1.3, -2.4, 0]); last.keel = add3(last.keel, [-1.3, -2.4, 0])
  const west = refine(westS, step)
  sweep(west)
  endCap(west.at(-1)!, [0.6, 0.8, 0])
  lip(west, p => p[1] < LOW_Y + 1 ? LOW : ROOF)

  /**
   * A slot's dark band. It is steel lit as the slot's roof is, facing 45° down
   * and out, so it mirrors the dark ground under the eave: dark by day against
   * the skin, and dark at night, as in the photo of 2012.
   */
  const shade = (q: V3[], out: V3) => {
    const flat = unit3([out[0], out[1], 0]), n = unit3([flat[0], flat[1], -1]), p = dot3(cross3(sub3(q[1], q[0]), sub3(q[2], q[0])), out) > 0 ? q : [q[0], q[3], q[2], q[1]]
    face(steel, p, n)
  }
  /** A slot laid just proud of the skin, from section s0 to s1. */
  const slot = (S: Section[], s0: number, v0: number, s1: number, v1: number, high = 0.65) => {
        const at = (t: number, dz: number): V3 => {
      const f = (s0 + (s1 - s0) * t) * step, i = Math.min(S.length - 2, Math.floor(f)), a = S[i], b = S[i + 1], g = f - i
      const s: Section = { up: lerp3(a.up, b.up, g), low: lerp3(a.low, b.low, g), keel: lerp3(a.keel, b.keel, g) }
      const l = Math.hypot(...sub3(s.up, s.low)), v = v0 + (v1 - v0) * t + dz / l
      const e = sub3(skin(s, Math.min(1, v + 0.02)), skin(s, v - 0.02)), tan = sub3(b.up, a.up), m = unit3(cross3(tan, e))
      return add3(skin(s, v), m, (fine ? 0.07 : 0.3) * (dot3(m, sub3(s.keel, skin(s, v))) > 0 ? -1 : 1))
    }
    const cuts = [0, 1]
    for (let k = Math.ceil(s0 * step + 0.2); k < s1 * step - 0.2; k++) cuts.push((k / step - s0) / (s1 - s0))
    cuts.sort((a, b) => a - b)
    for (let k = 0; k < cuts.length - 1; k++) {
      const a = at(cuts[k], 0), b = at(cuts[k + 1], 0), c = at(cuts[k + 1], high), d = at(cuts[k], high)
      const m = cross3(sub3(b, a), sub3(d, a))
      const mid = S[Math.round((s0 + s1) / 2 * step)], o = sub3(a, mid.keel)
      shade([a, b, c, d], unit3(dot3(m, o) > 0 ? m : [-m[0], -m[1], -m[2]]))
    }
  }
  // Positions as [section, share of the height] at each end, read from the photos.
  slot(west, 5, 0.52, 11.2, 0.5); slot(west, 11.3, 0.24, 13.8, 0.22); slot(west, 13.2, 0.47, 16.4, 0.45); slot(west, 16.2, 0.7, 18.8, 0.62)
  slot(east, 1.9, 0.18, 3.4, 0.18); slot(east, 2.6, 0.45, 5.6, 0.45); slot(east, 4.4, 0.78, 8.8, 0.8)
  slot(east, 6.8, 0.5, 15.2, 0.5); slot(east, 12.8, 0.2, 23.6, 0.72)
  // Two more under the wing: pale against its shaded steel. Too fine for the low model.
  const under = (s0: number, s1: number, t: number) => {
    const cuts = [s0, s1], at = (s: number, t: number): V3 => {
      const f = s * step, i = Math.min(east.length - 2, Math.floor(f)), a = east[i], b = east[i + 1]
      const p = lerp3(lerp3(a.low, b.low, f - i), lerp3(a.keel, b.keel, f - i), t)
      return add3(p, [-0.3, 0.2, -1], 0.1)
    }
    for (let k = Math.ceil(s0 * step + 0.2); k < s1 * step - 0.2; k++) cuts.push(k / step)
    cuts.sort((a, b) => a - b)
    for (let k = 0; k < cuts.length - 1; k++) {
      const a = cuts[k], b = cuts[k + 1]
      face(stone, [at(a, t), at(b, t), at(b, t + 0.09), at(a, t + 0.09)], [-0.3, 0.2, -1])
    }
  }
  if (fine) under(eastS.length + 10.5, eastS.length + 15.4, 0.36)
  if (fine) under(eastS.length + 13.5, eastS.length + 16.4, 0.7)

  // The opening in the skin beside the tower, with the lobby's glass in it.
  {
    const at = (y: number, v: number): V3 => {
      let i = 0
      while (i < east.length - 2 && east[i + 1].up[1] < y) i++
      const a = east[i], b = east[i + 1], g = (y - a.up[1]) / (b.up[1] - a.up[1])
      return add3(skin({ up: lerp3(a.up, b.up, g), low: lerp3(a.low, b.low, g), keel: lerp3(a.keel, b.keel, g) }, v), [fine ? 0.1 : 0.25, 0, 0])
    }
    const cuts = [0, ...Array.from({ length: V }, (_, k) => (k + 1) / V).filter(v => v < 0.6), 0.62]
    for (let k = 1; k < cuts.length; k++) {
      const [u, v] = [cuts[k - 1], cuts[k]], l = (v: number) => 14 - 6 * v, h = (v: number) => 24 - 11 * v
      face(dark, [at(l(u), u), at(h(u), u), at(h(v), v), at(l(v), v)], [1, 0, -0.2])
    }
  }

  // -------------------------------------------------------------------------
  // The Great Hall: a stone plinth whose sill climbs from the entrance to the
  // east end, glass leaning out over it, and the steel parapet on top.
  const hall = spline([[37.9, 92], [34.1, 94.8], [29.9, 97.2], [25.8, 98.7], [21.8, 99.6], ...FRONT], fine ? 2 : 1) as XY[]
  const foot = inward(hall, p => table([[3, 2.3], [16, 3.4], [30, 4]], p[0]))
  const head = inward(hall, p => table([[3, 0.3], [12, 4], [30, 4.4]], p[0]))
  const sill = (p: XY) => p[1] < 80 && p[0] < 0 ? table([[52, 5.4], [80, 5.8]], p[1]) : table([[-9, 5.8], [-3.5, 6.2], [2.5, 6.8], [9, 7.7], [17, 8.4], [26, 8.9], [38, 9.8]], p[0])
  const GLASS = 19.1
  walls(stone, foot, 0, sill)
  for (let i = 0; i < foot.length - 1; i++) {
    const a: V3 = [...foot[i], sill(foot[i])], b: V3 = [...foot[i + 1], sill(foot[i + 1])], c: V3 = [...head[i + 1], GLASS], d: V3 = [...head[i], GLASS]
    const n = right(foot[i], foot[i + 1])
    face(dark, [a, b, c], [n[0], n[1], -0.2]); face(dark, [a, c, d], [n[0], n[1], -0.2])
  }
  const crown = inward(hall.slice(hall.findIndex(p => p[0] < 11) - 1), p => table([[4, 0.02], [11, 1]], p[0]))
  walls(steel, crown, GLASS, RIM)
  {
    const back = inward(crown, 0.8)
    for (let i = 0; i < crown.length - 1; i++) {
      face(steel, [[...crown[i], RIM], [...crown[i + 1], RIM], [...back[i + 1], RIM], [...back[i], RIM]], U)
      // Underside of the parapet, back to the glass.
      const h = head.slice(head.length - crown.length)
      face(steel, [[...crown[i], GLASS], [...crown[i + 1], GLASS], [...h[i + 1], GLASS], [...h[i], GLASS]], D)
    }
  }
  if (fine) {
    // Mullions and transoms, only where the glass shows below the skin.
    const from = hall.findIndex(p => p[0] < 24), at = (i: number, t: number, o = 0.09): V3 => {
      const n = right(foot[Math.max(0, i - 1)], foot[Math.min(foot.length - 1, i + 1)])
      return add3(lerp3([...foot[i], sill(foot[i])], [...head[i], GLASS], t), [n[0], n[1], 0], o)
    }
    const top = (i: number) => hall[i][0] > 0 ? table([[0, 0.72], [8, 0.4], [16, 0.12], [24, 0.05]], hall[i][0]) : 1
    for (let i = from; i < hall.length; i++) {
      const n = right(foot[Math.max(0, i - 1)], foot[Math.min(foot.length - 1, i + 1)]), w: V3 = [n[1] * -0.08, n[0] * 0.08, 0], a = at(i, 0), b = at(i, top(i))
      face(steel, [add3(a, w, -1), add3(a, w), add3(b, w), add3(b, w, -1)], [n[0], n[1], 0])
      if (i < hall.length - 1) for (const t of [0.2, 0.4, 0.6, 0.8]) if (t < Math.min(top(i), top(i + 1))) {
        const p = at(i, t), q = at(i + 1, t)
        face(steel, [p, q, add3(q, U, 0.16), add3(p, U, 0.16)], [n[0], n[1], 0])
      }
    }
  }

  // The entrance wall between the Great Hall and the stone block, with its
  // canopy and doors.
  const inner: XY = [-12.2, 53.8]
  walls(stone, [inner, [-26.8, 52.4]], 0, ROOF, false)
  {
    const at = wallPlace(inner, [-26.8, 52.4])
    panel(steel, at, 1.6, 8, 14.6, 8.7, 1.4)
    panel(dark, at, 3.4, 4.4, 13.8, 7.6, 0.06, 0.06)
  }

  // -------------------------------------------------------------------------
  // Walls under the skin: set back behind the columns on the south-east,
  // under the bowl's foot on the north-west.
  const seWall = inward(EAST.slice(0, 10), p => table([[60, 6.4], [92, 4.2]], p[1]))
  walls(stone, [[45.6, -5], ...seWall, foot[0]], 0, 11.2)
  {
    // Lobbies behind the columns.
    walls(dark, inward(seWall.slice(3, 8), -0.08), 1.8, 7.6)
  }
  const nwWall: XY[] = inward(WEST.slice(0, 7), 3.4)
  walls(stone, nwWall, 0, FOOT + 0.2)
  walls(stone, [nwWall.at(-1)!, [-36.2, -83.9], WALL_W], 0, LOW, false)
  // Six round columns, leaning, carry the south-east side.
  for (let i = 0; i < 6; i++) {
    const y = 30 + i * 7.6, x = table([[30, 51.2], [54, 49.9], [62, 48.4], [70, 46.6]], y), z = table([[30, 10], [55, 10.6], [73, 11]], y), n = fine ? 10 : 5, r = 0.55
    const ring = (cx: number, cy: number, h: number) => Array.from({ length: n }, (_, k): V3 => [cx + r * Math.cos(2 * Math.PI * k / n), cy + r * Math.sin(2 * Math.PI * k / n), h])
    const a = ring(x, y + 2, 0), b = ring(x, y, z + 0.2)
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n, na: V3 = [Math.cos(2 * Math.PI * k / n), Math.sin(2 * Math.PI * k / n), 0], nb: V3 = [Math.cos(2 * Math.PI * j / n), Math.sin(2 * Math.PI * j / n), 0]
      steel.tri(a[k], a[j], b[j], undefined, undefined, undefined, [na, nb, nb]); steel.tri(a[k], b[j], b[k], undefined, undefined, undefined, [na, nb, na])
    }
  }

  // The straight stone wall at the west end, with the bowl cutting through it.
  const westAt = wallPlace(WALL_W, WALL_E)
  walls(stone, [WALL_E, [22.5, -89.7], [27, -80], TOWER_SIDE[0]], 0, LOW, false)
  {
    // Five bays: a steel relief mural over a shopfront or a steel door, in a
    // recess between stone piers.
    const LEN = Math.hypot(WALL_E[0] - WALL_W[0], WALL_E[1] - WALL_W[1]), bays: [number, number, number, number][] = [[7.7, 13.6, 8.25, 13.3], [15.8, 22, 16.4, 21.7], [25, 31.2, 25.4, 30.7], [34.2, 40.7, 34.6, 40], [43.4, 49.8, 43.9, 49.3]]
    const N: V3 = sub3(westAt(0, 0, 1), westAt(0, 0, 0)), top = 8.2, deep = 0.5, T = sub3(westAt(1, 0, 0), westAt(0, 0, 0))
    const flat = (p: Part, s0: number, z0: number, s1: number, z1: number, o = 0) => face(p, [westAt(s0, z0, o), westAt(s1, z0, o), westAt(s1, z1, o), westAt(s0, z1, o)], N)
    flat(stone, 0, top, LEN, LOW)
    let from = 0
    bays.forEach(([a, b, m0, m1], i) => {
      flat(stone, from, 0, a, top); from = b
      flat(stone, a, 0, b, top, -deep)
      face(stone, [westAt(a, top, 0), westAt(b, top, 0), westAt(b, top, -deep), westAt(a, top, -deep)], D)
      face(stone, [westAt(a, 0, 0), westAt(a, top, 0), westAt(a, top, -deep), westAt(a, 0, -deep)], T)
      face(stone, [westAt(b, 0, 0), westAt(b, top, 0), westAt(b, top, -deep), westAt(b, 0, -deep)], [-T[0], -T[1], 0])
      flat(steel, m0, 4, m1, 8, -deep + 0.1)
      if (i === 0 || i === 4) flat(steel, a, 0, b, 3.4, -deep + 0.06)
      else flat(dark, m0, 0.8, m1, 3.4, -deep + 0.06)
    })
    flat(stone, from, 0, LEN, top)
  }

  // -------------------------------------------------------------------------
  // Roofs.
  roof([WALL_W, WALL_E, [22.5, -89.7], [27, -80], [26, LOW_Y], [-33.4, LOW_Y], [-36.2, -83.9]], LOW)
  {
    // The low roof also runs out to the bowl's inside face.
    const rim = inward(west.map(s => [s.up[0], s.up[1]] as XY), 2.6).filter(p => p[1] < -96)
    const l = westAt(0, 0, 0), t = sub3(westAt(1, 0, 0), l), out = rim.filter(p => {
      const s = (p[0] - l[0]) * t[0] + (p[1] - l[1]) * t[1]
      return p[1] < l[1] + t[1] * s
    })
    if (out.length > 2) roof(out, LOW)
  }
  walls(stone, [[26, LOW_Y], [-34, LOW_Y]].reverse() as XY[], LOW, ROOF, false)
  const eastIn = inward(east.slice(0, twistAt).map(s => [s.up[0], s.up[1]] as XY), 0.6)
  const westIn = inward(west.map(s => [s.up[0], s.up[1]] as XY), 0.6).filter(p => p[1] > LOW_Y && p[0] < 0)
  roof([...eastIn, ...inward(hall.filter(p => p[0] < 20), 0.7), [-26.6, 52.5], [-22.8, 9.5], [-23, -8], ...westIn, [-34, LOW_Y], [27.2, LOW_Y], ...TOWER_SIDE], ROOF)
  walls(stone, TOWER_SIDE, 0, ROOF, false)
  // The ballroom, the link beside the tower, the penthouse.
  block(stone, BALLROOM, ROOF, 26.4)
  block(stone, LINK, ROOF, 23.2)
  block(stone, [[10.6, 42.6], [18.4, 42.2], [18.6, 46.4], [10.8, 46.8]], ROOF, 25)
  if (fine) {
    // Four square skylights in a row, and the ring of vents over the hall.
    for (const [x, y] of [[-20.5, 6], [-11.5, 7], [-2.5, 7.6], [6.8, 8]]) {
      const c: V3 = [x, y, 21.4], k: V3[] = [[x - 2, y - 2, ROOF], [x + 2, y - 2, ROOF], [x + 2, y + 2, ROOF], [x - 2, y + 2, ROOF]]
      k.forEach((a, i) => { const b = k[(i + 1) % 4]; face(steel, [a, b, c], [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y, 2]) })
    }
    for (const [x, y] of [[4.3, 86.5], [-1.5, 80.3], [-6, 72], [-7.8, 62.6], [-7.8, 55.5], [11.4, 89.7], [19, 89.7], [26.8, 86.4], [32, 80.6], [35.2, 73.6], [36.6, 66.6], [36.6, 59.6], [35, 50.8], [32.2, 45.2]])
      block(steel, [[x - 0.6, y - 0.6], [x + 0.6, y - 0.6], [x + 0.6, y + 0.6], [x - 0.6, y + 0.6]], ROOF, 21.8)
  }

  // -------------------------------------------------------------------------
  // The stone block with the screen, open below 9 m at the plaza corner.
  {
    const q = ccw(BLOCK), n = q.findIndex(p => p[1] === 73.7), nw = q[(n + 1) % q.length]
    q.forEach((a, i) => walls(stone, [a, q[(i + 1) % q.length]], i === n ? 9 : 0, 22.9, false))
    roof(inset(q, 0.5), 22.5)
    const r = inset(q, 0.5)
    q.forEach((a, i) => {
      const j = (i + 1) % q.length, m = right(a, q[j])
      face(stone, [[...a, 22.9], [...q[j], 22.9], [...r[j], 22.9], [...r[i], 22.9]], U)
      face(stone, [[...r[i], 22.5], [...r[j], 22.5], [...r[j], 22.9], [...r[i], 22.9]], [-m[0], -m[1], 0])
    })
    const at = wallPlace(q[n], nw)
    // The restaurant's front, set back under the block, and its canopy.
    const D0 = 1.6
    const out = sub3(at(0, 0, 1), at(0, 0, 0)), along = sub3(at(1, 0, 0), at(0, 0, 0)), S0 = 5.6, S1 = 20.2
    face(stone, [at(0, 0, 0), at(S0, 0, 0), at(S0, 9, 0), at(0, 9, 0)], out)
    face(stone, [at(S1, 0, 0), at(21.2, 0, 0), at(21.2, 9, 0), at(S1, 9, 0)], out)
    face(dark, [at(S0, 0, -D0), at(S1, 0, -D0), at(S1, 9, -D0), at(S0, 9, -D0)], out)
    face(stone, [at(S0, 9, 0), at(S1, 9, 0), at(S1, 9, -D0), at(S0, 9, -D0)], D)
    for (const s of [S0, S1]) face(stone, [at(s, 0, 0), at(s, 9, 0), at(s, 9, -D0), at(s, 0, -D0)], s === S0 ? along : [-along[0], -along[1], 0])
    panel(steel, at, S0, 8, S1, 8.5, 2.6, -D0)

    // The screen in its steel frame, the header panel and its wordmark.
    panel(steel, at, 1.45, 14.45, 10.55, 20.75, 0.6)
    panel(blue, at, 1.75, 15.8, 10.2, 20.6, 0.66, 0.66)
    panel(stone, at, 1.45, 20.75, 10.55, 21.75, 0.6)
    wordmark(at, 1.8, 21.0, 0.545, 0.545, 0.6, false)
  }

  /** Bars, NASCAR, HALL OF FAME; `s` left end, `z` baseline, `k` metres a cap across, `c` up. */
  function wordmark(at: ReturnType<typeof wallPlace>, s: number, z: number, k: number, c: number, out: number, colour: boolean) {
    const depth = colour ? (fine ? 0.35 : 0.2) : (fine ? 0.08 : 0.06), slant = 0.24
    const on = (u0: number, v0 = 0, f = 1): Place => (u, v, w) => at(s + (u0 + (u * f + (v0 + v * f) * slant)) * k, z + (v0 + v * f) * c, out + w)
    const bars: [number, number, Part][] = [[0, 0.11, yellow], [0.19, 0.12, yellow], [0.41, 0.15, red], [0.66, 0.17, red], [0.96, 0.38, blue]]
    for (const [u, w, p] of bars) letter(colour ? p : dark, [box(0, 0, colour && p !== blue ? w * 1.3 : w, 1)], on(u), depth, fine)
    ;[1.47, 2.22, 3.03, 3.79, 4.48, 5.23].forEach((u, i) => letter(dark, logo('NASCAR'[i])[0], on(u), depth, fine))
    ;([['H', 6.42], ['A', 7.48], ['L', 8.66], ['L', 9.52], ['F', 10.92], ['A', 11.64], ['M', 12.76], ['E', 14.02]] as [string, number][]).forEach(([ch, u]) => letter(dark, heavy(ch)[0], on(u), depth, fine))
    if (fine) {
      letter(dark, geometric('O', 0.2, 8)[0], on(10.25, 0.46, 0.27), depth, true)
      letter(dark, geometric('F', 0.2, 4)[0], on(10.56, 0.46, 0.27), depth, true)
    }
  }
  // The west wall's sign: black letters, coloured bars, CHARLOTTE below.
  wordmark(westAt, 2.55, 10.42, 0.875, 0.92, 0, true)
  {
    let u = 0
    const glyphs = [...'CHARLOTTE'].map(ch => { const [g, w] = geometric(ch, fine ? 0.2 : 0.22, fine ? 8 : 5), at = u; u += w + 0.3; return [g, at] as const })
    const k = 4.3 / (u - 0.3)
    for (const [g, at] of glyphs) letter(blue, g, (a, v, w) => westAt(6.9 + (at + a) * k, 9.74 + v * 0.47, w), fine ? 0.2 : 0.12, fine)
  }

  // The spaced letters along the plaza plinth.
  if (fine) {
    const P = foot, cum = [0]
    for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const start = (() => {
      let best = 0, d = Infinity
      P.forEach((p, i) => { const e = Math.hypot(p[0] - 0.8, p[1] - 90.2); if (e < d) { d = e; best = cum[i] } })
      return best
    })()
    const along = (s: number, z: number, out: number): V3 => {
      let i = 1
      while (i < P.length - 1 && cum[i] < s) i++
      const a = P[i - 1], b = P[i], g = (s - cum[i - 1]) / (cum[i] - cum[i - 1]), n = right(a, b)
      return [a[0] + (b[0] - a[0]) * g + n[0] * out, a[1] + (b[1] - a[1]) * g + n[1] * out, z]
    }
    const at = [0, 0.89, 1.84, 2.77, 3.57, 4.62, 6.32, 7.2, 8.25, 9.17, 10.91, 12.08, 14.01, 14.86, 15.84, 16.88]
    ;[...'NASCARHALLOFFAME'].forEach((ch, i) => {
      const s = start + at[i], z = 5.12 - 0.15 * at[i] / 16.9
      letter(dark, geometric(ch, 0.19, 8)[0], (u, v, w) => along(s + (u + v * 0.2) * 0.46, z + v * 0.46, w), 0.08, true)
    })
  }

  // Steel is bare and polished ("Bare metal" in STYLE.md). At night the east end is uplit from the ground.
  const uplit = (p: V3, n: V3) => {
    const near = Math.min(1, Math.max(0, (p[0] + 4) / 14)) * Math.min(1, Math.max(0, (p[1] - 60) / 25))
    return n[2] > 0.6 || p[2] > 20.95 ? 0 : 0.55 * near * Math.min(1, Math.max(0, (22 - p[2]) / 12))
  }
  const parts = [
    { part: steel, material: { ...finish('nascar-steel', 0xe3e7eb, 0.2, 1), floodlight: uplit } },
    // The hall's dark glass, and the black letters.
    { part: dark, material: { name: 'window', color: 0x35424a, roughness: 0.35 } },
    { part: stone, material: PALETTE.stone },
    { part: yellow, material: finish('neon-nascar-yellow', 0xf0c62f) },
    { part: red, material: finish('neon-nascar-red', 0xd8352c) },
    { part: blue, material: finish('neon-nascar-blue', 0x1f64c4) },
  ]
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb('NASCAR Hall of Fame', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 55, osm: 'way/322278731', footprint: [104, 206], height: 26.4,
  })
  console.log(`${fine ? 'detail' : 'low'}: ${triangles} triangles, ${(glb.length / 1024).toFixed(1)} KiB; ${parts.map(p => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
  if (triangles > (fine ? 40000 : 6500) || glb.length > (fine ? 1536 : 250) * 1024) throw new Error('Budget exceeded')
  return glb
}

for (const fine of [false, true])
  await Bun.write(new URL(`../models/nascar-hall-of-fame${fine ? '.detail' : ''}.glb`, import.meta.url).pathname, build(fine))
