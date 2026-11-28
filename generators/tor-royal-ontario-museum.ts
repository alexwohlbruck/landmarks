/**
 * Royal Ontario Museum, Toronto: the 1914 and 1933 wings (Darling & Pearson;
 * Chapman & Oxley) and the Michael Lee-Chin Crystal (Daniel Libeskind,
 * 2007). Original procedural geometry, CC0-1.0.
 * bun generators/tor-royal-ontario-museum.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5: the museum is square to Toronto's grid,
 * 16.5 degrees west of north, and is built in that turned frame (+y is the
 * Bloor Street side, +x the Queen's Park side). Anchor = centroid of OSM
 * way/4942687: -79.394699, 43.667697. Elevation 0.
 *
 * Identity (from the photos below):
 *  1. The Crystal on Bloor Street: interlocking leaning prisms in pale
 *     aluminium, sharp-edged, the tallest prow leaning out over the
 *     sidewalk at the north-east, the barcode-windowed prism at the
 *     north-west whose face rises steeply from the street.  (sokolov, ray, ligthelm)
 *  2. Bold dark glass slashes cutting across the prisms, and whole facets
 *     of glazing low down by the entrance.                  (sokolov, ray, ligthelm)
 *  3. The 1933 east wing on Queen's Park: warm grey-tan rough stone, a
 *     gabled centre range between lower flat-topped side ranges (the
 *     north gable end with its great arched window beside the Crystal),
 *     green copper roofs, the central entrance pavilion with the big arch
 *     and a small octagonal lantern over the rotunda.        (sokolov, gisling)
 *  4. The 1914 west wing along Philosopher's Walk in buff brick under the
 *     Crystal's west cantilever.                                     (ray)
 *
 * Plan: every block is drawn on its OSM building:part (outline
 * way/4942687, parts way/992716627-992716656 and way/992753871), turned
 * into the frame. The Crystal's prisms are sharp convex hulls: the back
 * ones (over the old wings, 992716633-992716637) from their OSM skillion
 * tags; the three on Bloor Street (992716632/634, 992716638, 992716639/640)
 * from corner points traced from ray, ligthelm and sokolov over OSM's plan,
 * because OSM's skillions draw the barcode prism as a ramp from the street,
 * which the photos contradict (its north face stands almost upright). The
 * prows' tips lean out over the sidewalk with glazed undersides.
 * Heights:
 *  - the Crystal: OSM's parts 27-39 m; City of Toronto 3D Massing 2025
 *    (lidar-derived) gives its tiers 30-34 m on average. The front prisms
 *    are traced as explicit corner points over OSM's plan: the barcode
 *    prism 36 m at its peak, the middle prow 27 m, the north-east prow's
 *    point 42 m over Bloor Street, photo-scaled in sokolov against the
 *    1933 wing's 24 m gable (OSM gives 39); the glazed ground floor 4.5 m.
 *  - the back prisms over the old wings are OSM's skillion parts as tagged.
 *  - the old wings: OSM 24 m ridge / 20 m eaves (east ranges), 18 m side
 *    ranges, 25 m west wing and link, 26 m centre block, 28 m south block;
 *    the massing gives 22-26 m tiers on them.
 *  - each block's height is over its own ground: Mapterhorn falls about
 *    5 m from Queen's Park (east) to Philosopher's Walk (west), and the
 *    grid below (terrain.ts grid, bearing 343.5) lifts each block by its
 *    ground over the lowest point.
 * Estimated: the window rows and sizes (from sokolov and gisling), the
 * slashes' positions (traced by eye from the photos onto the facets).
 * Trimmed: the south ends east of x = 5 stop 1.8 m short of OSM's line and
 * the Queen's Park landing stops short of the steps, so the model stays off
 * the separate south building, the canopy and the steps the map draws.
 * Colour: the aluminium a cool silver #b7c1cc (ray, sokolov), lighter than
 * the flat roofs; the glazing a near-black slate #4c5a69.
 * Left out: the cladding's panel seams, carving, the banners, the Crystal's cladding lines, the
 * Queen's Park steps' balustrades, the separate south buildings
 * (way/30327147, the roof way/204496654 and part way/992716625).
 *
 * Night: the Crystal's slashes and glass facets and the old wings'
 * windows are `window`; the east wing's stone is lightly floodlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  sokolov   "Royal Ontario Museum in Fall 2021.jpg", Maksim Sokolov
 *            (Maxergon), CC BY-SA 4.0 (from the north-east, Bloor Street
 *            and Queen's Park)
 *            https://commons.wikimedia.org/wiki/File:Royal_Ontario_Museum_in_Fall_2021.jpg
 *  ray       "ROMCrystal3.jpg", Raysonho @ Open Grid Scheduler / Grid
 *            Engine, CC0 (from across Bloor Street, the north)
 *            https://commons.wikimedia.org/wiki/File:ROMCrystal3.jpg
 *  ligthelm  "Exterior of the Michael Lee-Chin Crystal (20496395578).jpg",
 *            Rick Ligthelm, CC BY 2.0 (from the north-west)
 *            https://commons.wikimedia.org/wiki/File:Exterior_of_the_Michael_Lee-Chin_Crystal_(20496395578).jpg
 *  gisling   "Royal Ontario Museum (outside view, 2005).jpg", Gisling,
 *            CC BY 2.5 (the Queen's Park front, from the east)
 *            https://commons.wikimedia.org/wiki/File:Royal_Ontario_Museum_(outside_view,_2005).jpg
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No lidar (none in Canada). No look-only sources. No commercial
 * imagery.
 *
 * Doubts: the Crystal's prisms are hulls of OSM's skillion parts, so its
 * facets are simplified: the real walls lean more and in more directions
 * than OSM can record. The south and courtyard sides of the Crystal and
 * the west wing are drawn from OSM alone (no photo used). The slashes are
 * placed by eye.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, gableRoof, onWall, pyramid, rectShape } from './atl-tech-tower'
import { capPoly, ccw, prism, save, wall, type XY } from './atl-flatiron-building'

const metal = new Part(), glass = new Part(), stone = new Part(), brick = new Part(), copper = new Part(), roof = new Part()

// ── Ground: Mapterhorn (terrain.ts grid -79.394699 43.667697, bearing 343.5), metres over its lowest point under the footprint ──
const GX0 = -60, GY0 = 90, GS = 10
const GRID = [ // rows y = 90 … -80 (north to south), columns x = -60 … 60
  [0.0, 0.7, 1.2, 2.1, 3.3, 4.1, 4.0, 4.0, 4.4, 4.9, 5.2, 5.3, 5.3],
  [2.3, 2.0, 2.5, 2.7, 3.1, 3.1, 2.9, 3.2, 3.8, 4.4, 4.9, 5.4, 5.5],
  [2.6, 2.9, 3.1, 3.1, 3.0, 2.9, 2.9, 3.1, 3.6, 4.0, 4.1, 5.9, 5.6],
  [2.9, 3.1, 3.2, 3.2, 3.1, 3.0, 3.1, 3.3, 3.7, 4.3, 4.8, 5.8, 5.8],
  [3.3, 3.3, 3.2, 3.2, 3.2, 3.2, 3.3, 3.6, 3.9, 4.4, 4.9, 6.0, 5.9],
  [3.4, 3.4, 3.3, 3.3, 3.3, 3.4, 3.5, 3.8, 4.1, 4.8, 5.1, 6.3, 6.0],
  [3.3, 3.4, 3.4, 3.4, 3.4, 3.5, 3.8, 4.0, 4.3, 5.0, 5.2, 6.2, 6.1],
  [3.1, 3.4, 3.4, 3.5, 3.5, 3.7, 4.0, 4.3, 4.9, 5.2, 5.4, 6.1, 6.3],
  [3.0, 3.3, 3.5, 3.5, 3.6, 3.8, 4.4, 4.7, 5.4, 5.5, 5.6, 6.2, 6.4],
  [3.0, 3.3, 3.5, 3.7, 3.7, 4.1, 4.4, 5.3, 5.8, 5.9, 6.2, 7.0, 6.6],
  [3.2, 3.3, 3.4, 3.4, 3.4, 4.1, 5.0, 5.9, 6.2, 6.4, 6.6, 6.7, 6.6],
  [3.1, 1.8, 2.3, 2.8, 3.8, 4.6, 5.2, 6.1, 6.4, 6.5, 6.6, 6.6, 6.6],
  [3.2, 3.1, 3.4, 4.0, 4.9, 5.4, 5.8, 6.4, 6.5, 6.7, 6.8, 6.8, 6.7],
  [3.6, 3.9, 4.1, 4.6, 5.4, 5.7, 6.2, 6.5, 6.7, 6.8, 6.9, 7.0, 6.8],
  [4.1, 4.0, 4.6, 5.0, 5.6, 6.1, 6.5, 6.7, 6.8, 6.9, 6.9, 6.9, 6.9],
  [4.6, 4.4, 5.0, 5.3, 5.9, 6.6, 6.7, 6.8, 6.9, 6.9, 6.9, 7.0, 7.0],
  [4.4, 3.9, 5.4, 6.6, 6.7, 6.9, 6.9, 6.7, 6.8, 6.9, 7.0, 7.1, 7.0],
  [5.7, 5.9, 6.1, 6.3, 6.3, 6.4, 6.5, 6.5, 6.6, 6.7, 6.8, 6.9, 7.0],
]
const LOW = 1.8 // the lowest sample under the footprint (west wing, by Philosopher's Walk)
/** Ground over the model's y = 0 at a plan point (bilinear in the grid). */
function ground([x, y]: XY): number {
  const fx = Math.min(11.999, Math.max(0, (x - GX0) / GS)), fy = Math.min(16.999, Math.max(0, (GY0 - y) / GS))
  const i = Math.floor(fy), j = Math.floor(fx), u = fx - j, v = fy - i
  const g = GRID[i][j] * (1 - u) * (1 - v) + GRID[i][j + 1] * u * (1 - v) + GRID[i + 1][j] * (1 - u) * v + GRID[i + 1][j + 1] * u * v
  return Math.max(0, g - LOW)
}
const centre = (r: XY[]): XY => [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length]
const lift = (r: XY[]) => ground(centre(r))

// ── OSM parts in the turned frame ──
const R: Record<string, XY[]> = {
  w631: [[-25.1, 47.8], [-23.2, 44.6], [-29.5, 34.3], [-29.0, 22.2], [-45.8, -11.7], [-29.2, -7.0], [-29.3, -48.9], [-35.6, -48.8], [-35.5, -55.5], [-50.1, -55.5], [-50.2, -36.7], [-52.7, -35.5], [-52.6, -31.4], [-50.2, -29.9], [-50.4, -10.4], [-50.3, -4.8], [-52.6, -3.2], [-52.5, 0.9], [-50.1, 2.3], [-50.2, 27.7], [-52.8, 29.2], [-52.7, 33.2], [-50.5, 34.7], [-50.5, 47.9], [-38.0, 47.8]],
  w630: [[-50.1, -55.5], [-55.9, -55.4], [-56.0, -71.6], [-28.9, -71.4], [-28.9, -65.7], [-23.4, -65.8], [-23.4, -20.4], [20.9, -20.2], [20.9, -10.8], [27.6, -10.8], [27.2, 9.2], [27.2, 46.1], [19.4, 42.8], [26.7, 36.4], [24.2, 10.0], [4.9, 36.3], [0.1, 34.5], [-0.3, 24.5], [-6.3, 22.9], [-9.9, -1.8], [-29.2, -7.0], [-29.3, -48.9], [-35.6, -48.8], [-35.5, -55.5]],
  w629: [[-23.4, -20.4], [20.9, -20.2], [21.5, -65.2], [21.5, -71.2], [11.8, -71.3], [-23.3, -71.9], [-23.4, -65.8]],
  w651: [[32.6, -10.8], [27.6, -10.8], [20.9, -10.8], [20.9, -20.2], [21.5, -65.2], [24.4, -65.2], [28.1, -65.1], [28.1, -71.1], [33.0, -71.1]],
  w652: [[42.9, -10.8], [47.4, -10.8], [48.6, -70.9], [43.2, -71.0]],
  w655: [[32.1, 69.3], [32.4, 9.2], [27.2, 9.2], [27.2, 46.1], [26.5, 69.2]],
  w656: [[47.4, 9.2], [42.2, 9.2], [41.7, 69.3], [47.0, 69.4], [47.0, 67.8], [47.4, 10.1]],
  w648: [[47.4, 9.2], [27.2, 9.2], [27.6, -10.8], [47.4, -10.8]],
  w650: [[47.4, 8.7], [51.5, 8.7], [51.9, 3.8], [51.5, -5.5], [51.9, -9.8], [51.5, -10.4], [47.5, -10.5]],
  w645: [[51.5, 5.0], [53.4, 5.0], [53.4, -6.5], [51.5, -6.5]], // the landing, kept clear of the steps (992716642-644)
  w627: [[24.4, -71.2], [24.4, -65.2], [28.1, -65.1], [28.1, -71.1]],
  w628: [[24.4, -65.2], [21.5, -65.2], [21.5, -71.2], [24.4, -71.2]],
  w871: [[26.5, 69.2], [2.3, 69.4], [-11.1, 69.5], [-14.6, 66.9], [-23.1, 61.4], [-6.0, 57.1], [-2.7, 49.0], [-3.7, 33.1], [0.1, 34.5], [4.9, 36.3], [12.0, 39.5], [19.4, 42.8], [27.2, 46.1]],
}

// ── The old wings ──
function block(p: Part, r: XY[], h: number, top: Part = roof, bev = 0.4) {
  const ring = ccw(r)
  prism(p, ring, 0, h + lift(ring), top, bev)
}
block(brick, R.w631, 22) // the 1914 wing, its parapet under the Crystal's cantilever
block(stone, R.w630, 22)
// The south ends east of x = 5 stop 1.8 m short of OSM's line, clear of the separate building (way/30327147) and the
// canopy (way/992716625, way/204496654) that abut them; the map draws those.
const SOUTH = -69.4
const trimS = (r: XY[]): XY[] => r.map(([x, y]): XY => [x, x > 5 ? Math.max(y, SOUTH) : y])
block(stone, trimS(R.w629), 24)
block(stone, trimS(R.w651), 18)
block(stone, trimS(R.w652), 18)
block(stone, R.w655, 18)
block(stone, R.w656, 18)
block(stone, R.w648, 24.5)
block(stone, R.w650, 25) // the entrance pavilion stands over the ranges (gisling)
block(stone, trimS(R.w627).map(([x, y]): XY => [x, Math.min(y, -66.2)]), 5)
block(stone, trimS(R.w628).map(([x, y]): XY => [x, Math.min(y, -66.2)]), 13)
prism(stone, ccw(R.w645), 0, ground([53, -1]) + 1.2, stone, 0.2) // the Queen's Park steps' landing

// The two gabled ranges of the 1933 wing (OSM 992716653 south, 992716654 north): eaves 20, ridge 24, copper roofs.
for (const [x0, x1, y0, y1] of [[32.8, 43.0, SOUTH, -10.8], [32.3, 42.0, 9.2, 69.3]] as [number, number, number, number][]) {
  const g = ground([(x0 + x1) / 2, (y0 + y1) / 2])
  prism(stone, ccw([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), 0, 20 + g, null, 0)
  gableRoof(copper, stone, x0, x1, y0, y1, 20 + g, 24.5 + g, 'y', 0.4, 0.3)
}
// The rotunda's octagonal lantern over the centre block and its pyramid roof (OSM 992716647, 992716646).
{
  const c: XY = [37.4, -0.9], g = ground(c), oct = (r: number): XY[] => Array.from({ length: 8 }, (_, i) => [c[0] + r * Math.cos(Math.PI / 8 + (i * Math.PI) / 4), c[1] + r * Math.sin(Math.PI / 8 + (i * Math.PI) / 4)] as XY)
  prism(stone, oct(6.2), 22, 27 + g, null, 0.3)
  for (let i = 0; i < 8; i++) {
    const r = oct(6.2), a = r[i], b = r[(i + 1) % 8]
    onWall(glass, a, b, archShape(2.37, 2.4, 23.4 + g, 25.0 + g, 6), 0.06)
  }
  pyramid(copper, c, 6.0, 27 + g, 31 + g, 8, Math.PI / 8)
}

// Old-wing windows: grouped arched lights (sokolov, gisling).
type Row = { z0: number; z1: number; w: number; bay: number; arch?: boolean }
function windows(a: XY, b: XY, rows: Row[], margin = 2, g = ground([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (const r of rows) {
    const n = Math.max(1, Math.round((L - 2 * margin) / r.bay)), step = (L - 2 * margin) / n
    if (L - 2 * margin < r.w) continue
    for (let k = 0; k < n; k++) {
      const s = margin + step * (k + 0.5)
      onWall(glass, a, b, r.arch ? archShape(s, r.w, r.z0 + g, r.z1 + g - r.w / 2, 6) : rectShape(s - r.w / 2, s + r.w / 2, r.z0 + g, r.z1 + g), 0.06)
    }
  }
}
const EAST_ROWS: Row[] = [{ z0: 2.5, z1: 6.5, w: 2.2, bay: 5 }, { z0: 9, z1: 16, w: 2.6, bay: 5, arch: true }]
windows([48.6, -70.9], [47.4, -10.8], EAST_ROWS, 3)
windows([47.4, 10.1], [47.0, 67.8], EAST_ROWS, 3)
// The east entrance pavilion: the great arch (gisling; the triple window over the doors).
{
  const a: XY = [51.5, -10.4], b: XY = [51.5, 8.7], g = ground([51.5, -1])
  onWall(glass, a, b, archShape(9.55, 7.2, 1.5 + g, 14 + g, 10), 0.08)
  windows(a, b, [{ z0: 16.5, z1: 19.5, w: 1.4, bay: 3.2 }], 2.5)
}
// The north gable end of the 1933 wing on Bloor: the great arched window and the lower window (sokolov).
{
  const a: XY = [42.0, 69.3], b: XY = [32.3, 69.3], g = ground([37, 69])
  onWall(glass, a, b, archShape(4.85, 4.2, 9 + g, 16.5 + g, 10), 0.06)
  onWall(glass, a, b, rectShape(3.0, 6.7, 2.5 + g, 6.5 + g), 0.06)
  windows([47.0, 69.4], [41.7, 69.3], [{ z0: 9, z1: 14, w: 1.3, bay: 2.6, arch: true }], 1.2)
}
// The south ends and the west wing along Philosopher's Walk.
windows([-50.1, -55.5], [-50.2, -36.7], [{ z0: 3, z1: 7, w: 2.0, bay: 4.5 }, { z0: 10, z1: 17, w: 2.2, bay: 4.5, arch: true }], 2)
windows([-50.2, -29.9], [-50.4, -10.4], [{ z0: 3, z1: 7, w: 2.0, bay: 4.5 }, { z0: 10, z1: 17, w: 2.2, bay: 4.5, arch: true }], 2)
windows([-50.1, 2.3], [-50.2, 27.7], [{ z0: 3, z1: 7, w: 2.0, bay: 4.5 }, { z0: 10, z1: 17, w: 2.2, bay: 4.5, arch: true }], 2)
windows([-56.0, -71.6], [-55.9, -55.4], [{ z0: 3, z1: 7, w: 2.0, bay: 4.5 }, { z0: 10, z1: 17, w: 2.2, bay: 4.5, arch: true }], 2)
windows([-28.9, -71.4], [-56.0, -71.6], [{ z0: 3, z1: 7, w: 2.0, bay: 4.5 }, { z0: 10, z1: 17, w: 2.2, bay: 4.5, arch: true }], 2)
windows([43.2, SOUTH], [33.0, SOUTH], [{ z0: 9, z1: 16, w: 2.6, bay: 5, arch: true }], 2)

// ── The Crystal ──

/** Convex hull of a small point set, as outward faces (each a convex polygon, counter-clockwise seen from outside). */
function hull(pts: V3[]): V3[][] {
  const eps = 1e-3, faces: { n: V3; d: number; pts: V3[] }[] = []
  const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) for (let k = j + 1; k < pts.length; k++) {
    let n = cross(sub(pts[j], pts[i]), sub(pts[k], pts[i]))
    const l = Math.hypot(...n)
    if (l < 1e-6) continue
    n = [n[0] / l, n[1] / l, n[2] / l]
    let d = dot(n, pts[i])
    const s = pts.map((p) => dot(n, p) - d)
    if (s.every((v) => v <= eps)) { /* outward already */ } else if (s.every((v) => v >= -eps)) { n = [-n[0], -n[1], -n[2]]; d = -d } else continue
    if (faces.some((f) => dot(f.n, n) > 1 - 1e-6 && Math.abs(f.d - d) < 1e-2)) continue
    faces.push({ n, d, pts: pts.filter((p) => Math.abs(dot(n, p) - d) < 1e-2) })
  }
  return faces.map(({ n, pts: fp }) => {
    const c: V3 = [0, 1, 2].map((a) => fp.reduce((s, p) => s + p[a], 0) / fp.length) as V3
    const e1n = sub(fp[0], c), l1 = Math.hypot(...e1n), e1: V3 = [e1n[0] / l1, e1n[1] / l1, e1n[2] / l1], e2 = cross(n, e1)
    const uniq = fp.filter((p, i) => fp.findIndex((q) => Math.hypot(...sub(p, q)) < 1e-3) === i)
    return uniq.sort((a, b) => Math.atan2(dot(sub(a, c), e2), dot(sub(a, c), e1)) - Math.atan2(dot(sub(b, c), e2), dot(sub(b, c), e1)))
  })
}

const normal = (f: V3[]): V3 => {
  const n = cross(sub(f[1], f[0]), sub(f[2], f[0])), l = Math.hypot(...n)
  return [n[0] / l, n[1] / l, n[2] / l]
}

type Prism = {
  ring: XY[]; H: number; roofH: number; dir: number; base: number
  /** Lift the underside at listed ring vertices (index → bottom height), for prows leaning out over the street. */
  under?: Record<number, number>
  /** Facets drawn as glazing: outward directions [x, y, z] they face (the closest facet takes it). */
  glassFaces?: V3[]
}
const BEARING = 343.5
/** A Crystal prism: OSM ring at its skillion heights over its base, hulled. Returns its facets. */
function crystal(p: Prism): V3[][] {
  const g = lift(p.ring)
  const a = ((p.dir - BEARING) * Math.PI) / 180, u: XY = [Math.sin(a), Math.cos(a)] // downslope, in the frame
  const s = p.ring.map(([x, y]) => x * u[0] + y * u[1]), s0 = Math.min(...s), s1 = Math.max(...s)
  const top = p.ring.map(([x, y], i): V3 => [x, y, g + p.H - (p.roofH * (s[i] - s0)) / (s1 - s0)])
  const bot = p.ring.map(([x, y], i): V3 => [x, y, p.under?.[i] !== undefined ? g + p.under[i] : p.base > 0 ? g + p.base : 0])
  const faces = hull([...top, ...bot.filter((b, i) => b[2] < top[i][2] - 0.5)])
  const glassIdx = new Set((p.glassFaces ?? []).map((d) => {
    let best = 0, bd = -2
    faces.forEach((f, i) => { const n = normal(f), v = n[0] * d[0] + n[1] * d[1] + n[2] * d[2]; if (v > bd) { bd = v; best = i } })
    return best
  }))
  faces.forEach((f, i) => {
    if (normal(f)[2] < -0.99 && f.every((q) => q[2] < 0.01)) return // the floor
    const part = glassIdx.has(i) ? glass : metal
    for (let k = 1; k < f.length - 1; k++) part.tri(f[0], f[k], f[k + 1])
  })
  return faces
}

/** Clip a convex polygon to the half-space n·p ≤ d. */
function clip(poly: V3[], n: V3, d: number): V3[] {
  const out: V3[] = [], f = (p: V3) => p[0] * n[0] + p[1] * n[1] + p[2] * n[2] - d
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length], fa = f(a), fb = f(b)
    if (fa <= 0) out.push(a)
    if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]) }
  })
  return out
}

/**
 * A glass slash across a facet: the strip of the facet within w/2 of the
 * plane through `c` with normal `m` (its centre-line is where that plane
 * cuts the facet), stopped `inset` short of the facet's edges, laid 0.08 m
 * proud. It goes on the facets of `faces` facing closest to `dir`.
 */
function slash(faces: V3[][], dir: V3, c: V3, m: V3, w: number, inset = 0.8, stop?: { m: V3; w: number }) {
  const dl = Math.hypot(...dir), dd: V3 = [dir[0] / dl, dir[1] / dl, dir[2] / dl]
  const score = (q: V3[]) => { const n = normal(q); return n[0] * dd[0] + n[1] * dd[1] + n[2] * dd[2] }
  const best = Math.max(...faces.map(score))
  // every facet facing within ~30 degrees of the best one, so a band runs on across a fold in the face
  for (const f of faces) if (score(f) > best - 0.15) slashOn(f, c, m, w, inset, stop)
}
function slashOn(f: V3[], c: V3, m: V3, w: number, inset: number, stop?: { m: V3; w: number }) {
  const n = normal(f), l = Math.hypot(...m), mm: V3 = [m[0] / l, m[1] / l, m[2] / l], d = mm[0] * c[0] + mm[1] * c[1] + mm[2] * c[2]
  let poly = clip(clip(f, mm, d + w / 2), [-mm[0], -mm[1], -mm[2]], -(d - w / 2))
  if (stop) { // a second band across the first, so the slash is a short bar
    const sl = Math.hypot(...stop.m), sm: V3 = [stop.m[0] / sl, stop.m[1] / sl, stop.m[2] / sl], sd = sm[0] * c[0] + sm[1] * c[1] + sm[2] * c[2]
    poly = clip(clip(poly, sm, sd + stop.w / 2), [-sm[0], -sm[1], -sm[2]], -(sd - stop.w / 2))
  }
  // keep it off the facet's edges
  for (let i = 0; i < f.length && poly.length >= 3; i++) {
    const a = f[i], b = f[(i + 1) % f.length], e = sub(b, a), en = cross(e, n), el = Math.hypot(...en) // en points out of the facet
    const o: V3 = [en[0] / el, en[1] / el, en[2] / el]
    poly = clip(poly, o, o[0] * a[0] + o[1] * a[1] + o[2] * a[2] - inset)
  }
  if (poly.length < 3) return
  const q = poly.map((p): V3 => [p[0] + n[0] * 0.08, p[1] + n[1] * 0.08, p[2] + n[2] * 0.08])
  for (let k = 1; k < q.length - 1; k++) glass.tri(q[0], q[k], q[k + 1])
}

// The glazed ground floor under the prows along Bloor (OSM 992753871, drawn 4.5 m to the prisms' undersides).
{
  const r = ccw(R.w871)
  wall(glass, r, 0, 4.5 + lift(r))
  capPoly(metal, r, 4.5 + lift(r), true)
}

// The back prisms over the old wings (OSM 992716633-637).
crystal({ ring: [[-18.9, 42.8], [-9.2, 22.1], [-6.3, 22.9], [-9.9, -1.8], [-29.2, -7.0], [-45.8, -11.7], [-29.0, 22.2]], H: 36, roofH: 11, dir: 82, base: 0 })
crystal({ ring: [[-23.2, 44.6], [-25.1, 47.8], [-38.0, 47.8], [-47.7, 69.0], [-25.1, 56.7], [-6.4, 22.8], [-9.2, 22.1], [-18.9, 42.8]], H: 33, roofH: 28, dir: 223, base: 0 })
crystal({ ring: [[-52.6, -3.2], [-29.5, 34.3], [-23.2, 44.6], [-18.9, 42.8], [-29.0, 22.2], [-45.8, -11.7], [-50.4, -10.4], [-55.9, -9.0]], H: 36, roofH: 11, dir: 285, base: 24 })
crystal({ ring: [[0.1, 34.5], [-0.3, 24.5], [-6.3, 22.9], [-25.1, 56.7], [-6.0, 57.1], [-2.7, 49.0], [-3.7, 33.1]], H: 33, roofH: 10, dir: 50, base: 0 })
crystal({ ring: [[19.4, 42.8], [26.7, 36.4], [24.2, 10.0], [4.9, 36.3], [12.0, 39.5]], H: 36, roofH: 8, dir: 360, base: 0 })

/** A Crystal prism drawn from explicit corner points (traced from the photos over OSM's plan): their convex hull, sharp-edged. Undersides facing down are glazed. */
function solid(pts: V3[], glassBelow = -0.6): V3[][] {
  const faces = hull(pts)
  for (const f of faces) {
    const n = normal(f)
    if (n[2] < -0.99 && f.every((q) => q[2] < 0.01)) continue
    const part = n[2] < glassBelow ? glass : metal
    for (let k = 1; k < f.length - 1; k++) part.tri(f[0], f[k], f[k + 1])
  }
  return faces
}
const gB = ground([0, 68]) // Bloor Street's ground at the Crystal, over y = 0

// The north-west "barcode" prism (OSM 992716632/634; ray, ligthelm): a tilted block whose
// north face stands almost upright from the sidewalk, its top edge peaking west of centre.
const nw = solid([
  [-46, 67, 0], [-13, 67, 0], [-11, 55, 0], [-44, 54, 0],
  [-50, 74, gB + 26], [-31, 75, gB + 37], [-12, 72.5, gB + 28], [-27, 54, gB + 33], [-45, 51, gB + 24],
])
// The middle prow (OSM 992716638): a thin blade, its tip out past the glazed base over the sidewalk.
const mid = solid([
  [-19, 60, gB + 4.5], [-4, 51, gB + 4.5], [5, 62, gB + 4.5], [-7, 66, gB + 4.5],
  [0.5, 81, gB + 30], [0, 77, gB + 19], [-13, 62, gB + 24], [-4, 56, gB + 25], [4, 64, gB + 17],
])
// The great north-east prow (OSM 992716639/640): a tall thin blade on a narrow base, the ridge rising from the
// court to the point 42 m up, cantilevered some 18 m out past its base over Bloor Street; the underside slopes
// steeply back to the base (sokolov).
const ne = solid([
  [6, 64, gB + 4.5], [10, 45, gB + 4.5], [25, 47, gB + 4.5], [29, 65, gB + 4.5],
  [17.5, 87, gB + 42], [16.5, 83, gB + 31],
  [12, 44, gB + 24], [8, 50, gB + 16], [27, 52, gB + 16],
  [13, 72, gB + 17], [23, 72, gB + 15],
])

// Slashes (sokolov, ray, ligthelm): broad dark glass bands running nearly the full length of each facet.
// barcode prism: long bands crossing the north face, a rising diagonal, the five black bars, and the band on its
// west face (ligthelm).
slash(nw, [0, 1, 0.15], [-25, 72, 16], [1, 0, -0.5], 3.2, 0.4)
slash(nw, [0, 1, 0.15], [-16, 71, 16], [1, 0, 0.22], 2.6, 0.4)
slash(nw, [0, 1, 0.15], [-34, 72, 14], [0.45, 0, 1], 3.0, 0.4)
for (let k = 0; k < 5; k++) slash(nw, [0, 1, 0.15], [-20 - (k % 2) * 1.2, 72, gB + 27 - k * 2.9], [0, 0, 1], 1.8, 0.4, { m: [1, 0, 0], w: 10 - (k === 4 ? 6 : 0) })
slash(nw, [-1, 0, 0.2], [-47, 62, 13], [0, 0.45, 1], 3.2, 0.4)
slash(nw, [-1, 0, 0.2], [-47, 60, 18], [0, 1, -0.3], 2.4, 0.4)
// middle prow: two crossing bands down its face to the street.
slash(mid, [-0.6, 0.8, 0], [-7, 67, 15], [1, 0, 0.6], 3.4, 0.4)
slash(mid, [-0.6, 0.8, 0], [-5, 66, 18], [1, -0.4, -0.5], 2.4, 0.4)
// north-east prow: the long slash from the base to the point on its west face, a cross band, the glazed band
// at its foot, and the skylight bars across the east slope (sokolov).
slash(ne, [-0.8, 0.5, 0], [12, 74, 24], [-0.8, 0.3, 0.45], 4.2, 0.4)
slash(ne, [-0.8, 0.5, 0], [10, 66, 14], [0.4, 0, -1], 2.6, 0.4)
slash(ne, [0.8, 0.2, 0.5], [24, 60, 24], [0, 1, 0], 2.6, 0.4)
slash(ne, [0.8, 0.2, 0.5], [24, 71, 24], [0, 1, 0.15], 2.6, 0.4)
slash(ne, [0.8, 0.2, 0.5], [22, 64, 26], [1, -0.2, 0.4], 2.6, 0.4)
slash(ne, [0.8, 0.3, -0.3], [27, 74, 14], [0.3, 0, 1], 3.6, 0.4)

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.05 : n[0] > 0.5 ? 0.55 : 0.3)
await save('tor-royal-ontario-museum', 'Royal Ontario Museum', [
  { part: metal, material: finish('rom-aluminium', 0xb7c1cc, 0.45) },
  { part: glass, material: { ...PALETTE.window, color: 0x4c5a69 } }, // the Crystal's glazing reads near black (ray); old windows too
  { part: stone, material: { ...finish('rom-stone', 0xcdbb9f), floodlight: lit } },
  { part: brick, material: finish('rom-buff-brick', 0xd9c08e) },
  { part: copper, material: PALETTE.patina },
  { part: roof, material: PALETTE.roof },
], { height: 42 + gB, anchor: [43.667697, -79.394699], bearing: BEARING }, 6500)
