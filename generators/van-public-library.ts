/**
 * Vancouver Public Library, Central Library (Library Square, Moshe Safdie
 * with DA Architects, 1995), 350 West Georgia Street, Vancouver:
 * procedural, CC0-1.0, no textures.
 *   bun generators/van-public-library.ts
 *
 * OSM draws Library Square as one building (way/37111640) whose parts are
 * the library and the federal office tower on its north-east corner, so it
 * is one model here:
 *  - the rectangular library block (stacks), nine storeys, with a roof
 *    garden and pavilions on top (2018 level 9);
 *  - the reading galleries round it, wrapped by the free-standing
 *    elliptical "Colosseum" wall of reddish-tan precast: paired engaged
 *    columns at every bay, glazed bays between them grouped in storeys,
 *    and an open arcade storey under a ring beam at the top;
 *  - the glazed concourse on the south-east side, its glass roof sloping
 *    up from the curved outer wing to the library block;
 *  - the curved wing that sweeps from the tower round the south-east to a
 *    point on the Robson Street plaza, with low retail pavilions stepping
 *    down on its outer side;
 *  - the Library Square office tower (21 storeys) of the same precast.
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 45 (the
 * long axis of the library block, OSM way/360440472, runs north-east, along
 * Homer Street). +y is north-east (Georgia Street), -y Robson Street, -x
 * Homer Street, +x Hamilton Street. Anchor: the area centroid of
 * way/37111640, lng -123.1155611, lat 49.2797087. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/37111640 (VPL: Central Library, Q85704639,
 *    building:facade:colour #927d68); parts 360440468/469/470 (the
 *    elliptical wall, height 40), 360440471 (the galleries, concourse and
 *    wing, 30), 360440472 (the block, 38), 360440480 (block and light
 *    wells, 34), the tower 360440473 (60), 474 (80), 475 (70), 476, 477,
 *    478 (86), 479 (80).
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 144133, tops above sea level: galleries/concourse/wing 55.0,
 *    the block 63.4, pavilions on it 65.8 and 66.2, glass ridges over the
 *    light wells 59.5 and 60.6, the tower 110.1 (way 477), 108.1 (478),
 *    104.3 (474), 100.6 (479), 93.4 (475); the low pavilions outside the
 *    wing 30.4, 30.7, 36.1, 39.7. Heights here are those less Y0.
 *  - Mapterhorn terrain: y = 0 is 22.1 m above sea level, the lowest map
 *    ground (the Hamilton Street side and the plaza's south tip); Homer
 *    Street is about 5 m higher, Georgia Street at the tower about 4.5 m.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - sq: Ash-M-Bishop, "Vancouver Public Library - Library Square.jpg",
 *      CC0 (the elliptical wall's paired columns and the concourse's
 *      outdoor end with the wing's shopfronts).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Public_Library_-_Library_Square.jpg
 *    - vv: Vince.varona, "Vancouver Public Library - Central Library.jpg",
 *      CC BY-SA 3.0 (the concourse: the glass roof, the library's glazed
 *      galleries on one side, the arcaded wing on the other).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Public_Library_-_Central_Library.jpg
 *    - jm: Jorge Martorell, "Vancouver Public Library Central Branch
 *      (12354039).jpg", CC BY-SA 3.0 (the wall's storeys, the open arcade
 *      storey; the tower's facade).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Public_Library_Central_Branch_(12354039).jpg
 *    - selmo: Selmo, "Vancouver Public Library Central Branch.jpg",
 *      CC BY-SA 3.0 (the plaza: the tower and the wall's end).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Public_Library_Central_Branch.jpg
 *    - bs: Bernard Spragg, "Vancouver Public Library (8069345647).jpg", CC0
 *      (the top storey's open arcade and ring beam).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Public_Library_(8069345647).jpg
 *    - gtv: GoToVan, "Vancouver Public Central Library (37319131610).jpg",
 *      CC BY 2.0 (the wall from the Homer and Robson corner, west).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Public_Central_Library_(37319131610).jpg
 *  No lidar point cloud or aerials (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - The open arcade storey: the wall is solid with glazed bays to the
 *    galleries' roof (33 m, lidar), then open between paired columns to a
 *    ring beam at 41 m (OSM's 40 over the street; the lidar's facets merge
 *    the beam with the roof).
 *  - One bay per OSM vertex spacing of the wall (5-6 m), paired columns at
 *    each. Storeys grouped in two-storey glazed bays (style rule), the real
 *    wall shows a spandrel band at every floor.
 *  - The wing is drawn as tall as the galleries (OSM 30, lidar 55.0 ASL);
 *    its outer (Hamilton Street) face has no good photo: grouped windows.
 *    The low pavilions outside it step 8.3 / 14 / 17.6 m (lidar).
 *  - The tower: prisms on OSM's parts at lidar heights, grouped bays; its
 *    top's slight curve (selmo) is drawn as the parts' steps.
 *  - Night: windows glow; the precast wall is floodlit lightly.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { area, block, cap, inset, panel, walls, type XY } from './chi-aon-center'

export const BEARING = 45
export const ANCHOR = { lng: -123.1155611, lat: 49.2797087 }
const Y0 = 22.1 // m above sea level at y = 0
const h = (asl: number) => asl - Y0

const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)

// ---- OSM, in the turned frame (0.1 m) ---------------------------------------
const W468: XY[] = [[16.9, -38.4], [13.5, -35.9], [9.3, -40.5], [4.7, -43.9], [0.2, -46.0], [-5.1, -47.1], [-10.3, -47.1], [-15.6, -45.9], [-20.2, -43.8], [-22.4, -42.1], [-24.4, -40.5], [-28.1, -36.6], [-31.7, -38.8], [-27.5, -43.4], [-25.0, -45.0], [-22.0, -47.1], [-16.6, -49.8], [-10.6, -51.1], [-4.8, -51.1], [1.4, -49.9], [6.8, -47.4], [11.8, -43.6], [16.0, -39.7]]
const W469: XY[] = [[-33.9, -34.5], [-30.0, -32.7], [-32.7, -27.1], [-34.6, -22.3], [-35.8, -17.4], [-36.6, -12.6], [-37.3, -7.5], [-37.2, -2.2], [-36.7, 2.9], [-35.7, 8.1], [-34.2, 13.2], [-32.6, 18.0], [-30.4, 23.2], [-34.1, 24.6], [-36.3, 19.6], [-38.2, 14.5], [-39.6, 9.5], [-40.6, 3.5], [-41.0, -1.6], [-41.2, -7.6], [-40.8, -12.8], [-39.6, -18.4], [-38.2, -23.9], [-36.2, -29.2]]
const W470: XY[] = [[15.5, 31.2], [11.5, 34.7], [6.7, 38.2], [1.2, 40.5], [-4.7, 41.6], [-10.9, 41.7], [-16.9, 40.3], [-22.2, 37.7], [-27.0, 34.0], [-31.3, 29.3], [-28.1, 27.0], [-24.4, 30.8], [-20.1, 34.4], [-15.5, 36.3], [-10.9, 37.4], [-5.7, 37.8], [-0.0, 36.6], [4.0, 34.8], [8.2, 31.9], [12.8, 27.0], [16.4, 29.9]]
const CORE: XY[] = ccw([[9.2, 26.1], [-21.4, 25.7], [-21.2, -34.7], [9.6, -34.7]])
const T473: XY[] = [[27.3, 30.3], [23.8, 28.3], [26.1, 23.7], [29.7, 25.6]]
const T474: XY[] = [[23.8, 28.3], [27.3, 30.3], [26.6, 31.8], [28.0, 31.8], [27.9, 44.0], [35.2, 44.2], [35.1, 46.2], [17.3, 46.4], [17.3, 54.1], [9.8, 54.3], [9.7, 73.1], [7.1, 73.0], [6.9, 64.8], [6.6, 54.9], [4.2, 52.2], [10.2, 47.3], [16.6, 39.9], [21.0, 33.8]]
const T475: XY[] = [[6.9, 64.8], [-5.8, 64.8], [-7.9, 60.5], [0.9, 54.9], [4.2, 52.2], [6.6, 54.9]]
const T476: XY[] = [[-5.8, 64.8], [6.9, 64.8], [7.1, 73.0], [7.0, 74.1], [-5.4, 74.0]]
const T477: XY[] = [[9.6, 74.2], [9.7, 73.1], [9.8, 54.3], [17.3, 54.1], [17.3, 46.4], [35.1, 46.2], [37.0, 46.2], [37.0, 49.9], [37.0, 59.4], [35.4, 59.4], [31.5, 59.2], [22.3, 68.2], [22.2, 72.7], [22.2, 74.3]]
const T478: XY[] = [[28.0, 31.8], [36.9, 31.6], [37.0, 37.3], [37.0, 44.3], [35.2, 44.2], [27.9, 44.0]]
const T479: XY[] = [[22.3, 68.2], [31.5, 59.2], [35.4, 59.4], [35.3, 62.4], [37.1, 62.4], [37.1, 74.5], [25.5, 74.4], [25.5, 72.8], [22.2, 72.7]]
// the wing's outer face (way 360440471), from the plaza's tip to the tower
const WING_OUT: XY[] = [[-6.5, -72.9], [-1.5, -70.3], [3.1, -66.9], [11.3, -60.6], [18.5, -52.7], [24.6, -44.1], [29.2, -34.0], [33.0, -23.4], [34.5, -14.8], [35.6, -4.4], [34.9, 6.8], [32.5, 18.1], [29.7, 25.6]]
// its inner face: OSM to (20.9, -42.6), then 5 m inside the outer face (estimated) to the tower
const WING_IN: XY[] = [[-8.4, -69.6], [-3.0, -66.7], [2.7, -62.7], [8.5, -58.2], [13.5, -52.9], [17.8, -47.9], [20.9, -42.6], [24.3, -35.4], [28.1, -23.5], [29.6, -14.6], [30.6, -4.6], [30.0, 6.0], [27.8, 16.4], [25.6, 22.2]]
// the low pavilions outside the wing (the outline only)
const PAV_OUT: XY[] = [[-6.5, -72.9], [-1.5, -70.3], [0.8, -73.4], [5.5, -70.0], [6.8, -72.0], [11.1, -68.7], [14.5, -72.4], [18.7, -68.7], [22.9, -72.6], [27.4, -67.3], [31.4, -62.9], [35.9, -57.8], [33.8, -55.8], [37.0, -51.8], [33.7, -49.5], [36.9, -44.1], [34.5, -42.4], [36.7, -37.0], [33.0, -35.3], [35.3, -30.2], [36.9, -24.4], [33.0, -23.4]]

// ---- heights over y = 0 ------------------------------------------------------
const GAL_TOP = h(55.0) // the galleries' and wing's roof, 32.9
const ARC_TOP = 41.0, BEAM = 39.4 // the open arcade storey and its ring beam
const CORE_TOP = h(63.4), WELL_TOP = h(60.0), PAVIL = h(66.0)
const T = { t473: 40.0, t474: h(104.3), t475: h(93.4), t476: h(104.3), t477: h(110.1), t478: h(108.1), t479: h(100.6) }

// Mapterhorn, metres over 19.29 m ASL, 10 m steps from -90 (columns x, rows z = -y)
const GRID = [
  [11.1, 10.8, 10.5, 10.2, 10.0, 9.8, 9.3, 8.9, 8.4, 8.0, 7.5, 6.9, 6.7, 6.4, 6.1, 5.9, 5.6, 5.3, 4.9],
  [10.5, 10.2, 10.0, 10.0, 9.9, 9.5, 9.1, 8.6, 8.2, 7.7, 7.3, 6.9, 6.3, 6.1, 5.9, 5.7, 5.4, 5.1, 4.7],
  [1.5, 1.1, 1.0, 5.7, 9.7, 9.6, 9.3, 7.5, 7.6, 8.4, 7.7, 7.0, 6.1, 5.9, 5.7, 5.7, 5.4, 5.3, 5.0],
  [1.1, 1.0, 1.6, 6.1, 9.5, 9.5, 9.2, 8.9, 8.6, 8.2, 7.8, 7.0, 6.6, 5.7, 5.5, 5.4, 5.3, 5.3, 5.0],
  [0.9, 2.6, 5.5, 9.1, 9.2, 9.2, 9.0, 8.7, 8.3, 8.1, 7.7, 7.0, 6.1, 5.4, 5.3, 5.3, 5.3, 5.2, 5.1],
  [0.6, 2.0, 6.1, 9.1, 9.0, 9.0, 8.7, 8.4, 8.1, 7.9, 7.7, 7.1, 5.4, 5.1, 5.0, 5.1, 5.3, 5.6, 6.1],
  [0.0, 1.2, 4.3, 8.5, 8.7, 8.7, 8.6, 8.7, 8.5, 8.0, 7.8, 5.9, 5.1, 5.0, 4.8, 4.9, 5.1, 5.6, 6.7],
  [1.3, 1.5, 4.3, 7.8, 8.4, 8.5, 8.7, 8.7, 8.4, 7.4, 6.3, 5.0, 4.8, 4.7, 4.5, 4.8, 5.1, 5.6, 6.6],
  [5.6, 5.1, 5.8, 8.1, 8.0, 8.1, 8.2, 8.2, 8.0, 6.9, 6.1, 5.1, 4.2, 4.5, 4.3, 4.7, 5.1, 5.4, 6.0],
  [8.6, 8.3, 8.0, 7.7, 7.7, 7.8, 7.7, 7.8, 7.6, 6.5, 5.7, 5.0, 4.3, 4.2, 4.0, 4.7, 5.2, 4.9, 5.9],
  [8.3, 8.0, 7.8, 7.4, 7.3, 7.4, 7.3, 7.2, 7.1, 6.2, 5.7, 5.1, 4.1, 4.0, 3.8, 4.6, 5.3, 5.4, 6.7],
  [8.3, 8.0, 7.6, 7.0, 6.9, 7.0, 7.0, 7.0, 7.1, 6.6, 6.1, 5.6, 3.8, 3.7, 3.6, 4.5, 5.1, 4.9, 7.0],
  [8.0, 8.2, 7.5, 6.7, 6.6, 6.6, 6.5, 6.6, 7.0, 7.0, 6.8, 5.9, 4.2, 3.5, 3.4, 4.0, 5.0, 5.1, 5.8],
  [7.7, 8.1, 7.0, 6.3, 6.2, 6.3, 5.8, 5.1, 6.3, 6.8, 7.5, 7.2, 4.3, 3.1, 3.1, 3.2, 4.9, 5.8, 6.5],
  [6.8, 6.7, 6.4, 6.0, 5.8, 5.9, 5.1, 3.2, 6.5, 6.9, 7.2, 6.7, 3.9, 3.0, 2.9, 2.7, 3.4, 5.9, 8.1],
  [6.3, 6.1, 6.0, 5.6, 5.4, 5.5, 5.7, 5.8, 6.2, 6.5, 6.0, 3.6, 3.0, 2.8, 2.6, 1.6, 2.2, 4.4, 5.1],
  [5.8, 5.7, 5.6, 5.3, 5.1, 5.1, 4.5, 4.2, 4.0, 3.8, 3.5, 3.1, 2.8, 2.6, 2.4, 2.5, 1.2, 1.4, 1.4],
  [5.5, 5.3, 5.1, 4.9, 4.7, 4.6, 4.3, 4.0, 3.7, 3.4, 3.2, 2.9, 2.6, 2.4, 2.2, 1.9, 1.4, 0.7, 0.2],
  [5.4, 5.1, 4.9, 4.7, 4.6, 4.4, 4.1, 3.9, 3.6, 3.3, 3.0, 2.7, 2.5, 2.2, 2.1, 1.8, 1.3, 0.7, 0.2],
]
/** The street's height over y = 0 at a point (Mapterhorn, bilinear). */
function ground(x: number, y: number) {
  const fx = Math.max(0, Math.min(17.999, (x + 90) / 10)), fz = Math.max(0, Math.min(17.999, (-y + 90) / 10))
  const i = Math.floor(fz), j = Math.floor(fx), a = fz - i, b = fx - j
  const v = GRID[i][j] * (1 - a) * (1 - b) + GRID[i][j + 1] * (1 - a) * b + GRID[i + 1][j] * a * (1 - b) + GRID[i + 1][j + 1] * a * b
  return Math.max(0, v + 19.29 - Y0)
}

const C: XY = [-4.5, -5.5] // the ellipse's centre
type Parts = { stone: Part; win: Part; roof: Part; glass: Part; lit: Part; green: Part }

/** A box standing on the wall at p, `w` wide along t, from `d0` to `d1` along the outward normal n. */
function post(p: Part, c: XY, t: XY, n: XY, w: number, d0: number, d1: number, z0: number, z1: number, topCap = true) {
  const q = (s: number, d: number): XY => [c[0] + t[0] * s + n[0] * d, c[1] + t[1] * s + n[1] * d]
  const r = ccw([q(-w / 2, d0), q(w / 2, d0), q(w / 2, d1), q(-w / 2, d1)])
  walls(p, r, z0, z1)
  if (topCap) cap(p, r, z1)
}

/** Glazed bays between paired columns on the outer edges of a curved wall ring. */
function colonnade(P: Parts, ring: XY[], o: { top: number; arcade: boolean; minDot?: number; skip?: (m: XY) => boolean }) {
  const outer: [XY, XY][] = []
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 2.5) continue
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
    const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const rc = Math.hypot(m[0] - C[0], m[1] - C[1])
    if ((n[0] * (m[0] - C[0]) + n[1] * (m[1] - C[1])) / rc < (o.minDot ?? 0.6)) continue
    if (o.skip?.(m)) continue
    outer.push([a, b])
  }
  const done = new Set<string>()
  for (const [a, b] of outer) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
    const g = Math.max(ground(a[0] + n[0] * 3, a[1] + n[1] * 3), ground(b[0] + n[0] * 3, b[1] + n[1] * 3))
    // the glazed bay: ground storey, then two-storey groups to the roof
    const s0 = 1.35, s1 = L - 1.35
    if (s1 - s0 > 1) {
      if (7.0 - g > 2.2) panel(P.win, a, b, s0, s1, g + 0.4, 7.0, 0.05)
      for (const [z0, z1] of [[8.6, 15.0], [16.8, 23.2], [25.0, o.top - 1.7]] as [number, number][]) panel(P.win, a, b, s0, s1, z0, z1, 0.05)
    }
    // paired columns at each end of the bay (once per vertex)
    for (const c of [a, b]) {
      const key = c.join(',')
      if (done.has(key)) continue
      done.add(key)
      const zTop = o.arcade ? BEAM : o.top - 0.6
      post(P.stone, [c[0] + u[0] * 0 - u[0] * 0.55, c[1] - u[1] * 0.55], u, n, 0.9, -0.3, 0.75, 0, zTop, false)
      post(P.stone, [c[0] + u[0] * 0.55, c[1] + u[1] * 0.55], u, n, 0.9, -0.3, 0.75, 0, zTop, false)
      // the capital block over the pair, under the beam or the roof's band
      post(P.stone, c, u, n, 2.4, -0.2, 0.95, zTop - 0.8, zTop)
    }
  }
}

function build() {
  const P: Parts = { stone: new Part(), win: new Part(), roof: new Part(), glass: new Part(), lit: new Part(), green: new Part() }
  const { stone, win, roof, glass, lit, green } = P

  // ---- the elliptical wall: solid to the galleries' roof, an open arcade, the ring beam
  for (const W of [W468, W469, W470]) {
    const r = ccw(W)
    block(stone, roof, r, 0, GAL_TOP, 0)
    walls(stone, r, BEAM, ARC_TOP)
    cap(stone, r, ARC_TOP)
    cap(stone, r, BEAM, false)
    colonnade(P, r, { top: GAL_TOP, arcade: true })
    // inner columns of the arcade, under the beam on the inner edge
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 2.5) continue
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
      const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], rc = Math.hypot(m[0] - C[0], m[1] - C[1])
      if ((n[0] * (m[0] - C[0]) + n[1] * (m[1] - C[1])) / rc > -0.6) continue
      post(stone, a, u, n, 1.6, 0, 1.0, GAL_TOP, BEAM, false)
    }
  }

  // ---- the galleries inside the wall, with the light wells and the block ------------
  const BODY = ccw([[13.5, -35.9], [14.3, -34.7], [14.4, 26.3], [12.8, 27.0], [8.2, 31.9], [4.0, 34.8], [-0.0, 36.6], [-5.7, 37.8], [-10.9, 37.4], [-15.5, 36.3], [-20.1, 34.4], [-24.4, 30.8], [-28.1, 27.0], [-30.4, 23.2], [-32.6, 18.0], [-34.2, 13.2], [-35.7, 8.1], [-36.7, 2.9], [-37.2, -2.2], [-37.3, -7.5], [-36.6, -12.6], [-35.8, -17.4], [-34.6, -22.3], [-32.7, -27.1], [-30.0, -32.7], [-28.1, -36.6], [-24.4, -40.5], [-22.4, -42.1], [-20.2, -43.8], [-15.6, -45.9], [-10.3, -47.1], [-5.1, -47.1], [0.2, -46.0], [4.7, -43.9], [9.3, -40.5]])
  walls(stone, BODY, 0, GAL_TOP)
  cap(roof, BODY, GAL_TOP)
  // light wells either side of the block: glass roofs rising to the block
  glass.quad([-29.0, -34.6, GAL_TOP], [-21.3, -34.6, WELL_TOP], [-21.3, 25.7, WELL_TOP], [-29.0, 25.7, GAL_TOP])
  glass.quad([9.4, -34.6, WELL_TOP], [14.3, -34.6, GAL_TOP], [14.3, 26.2, GAL_TOP], [9.4, 26.2, WELL_TOP])
  for (const [y, s] of [[-34.6, -1], [25.7, 1]] as [number, number][]) {
    if (s < 0) { glass.tri([-29.0, y, GAL_TOP], [-21.3, y, GAL_TOP], [-21.3, y, WELL_TOP]); glass.tri([9.4, y, GAL_TOP], [14.3, y, GAL_TOP], [9.4, y, WELL_TOP]) }
    else { glass.tri([-21.3, y, GAL_TOP], [-29.0, y, GAL_TOP], [-21.3, y, WELL_TOP]); glass.tri([14.3, 26.2, GAL_TOP], [9.4, 26.2, GAL_TOP], [9.4, 26.2, WELL_TOP]) }
  }
  // the block: its walls over the galleries glazed in a band, a roof garden and pavilions on top
  const core = block(stone, null, CORE, GAL_TOP - 1, CORE_TOP, 0.4)
  for (let i = 0; i < CORE.length; i++) {
    const a = CORE[i], b = CORE[(i + 1) % CORE.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const k = Math.round(L / 5.2)
    for (let q = 0; q < k; q++) panel(win, a, b, (q * L) / k + 0.9, ((q + 1) * L) / k - 0.9, WELL_TOP + 0.4, CORE_TOP - 1.0, 0.05)
  }
  cap(roof, core, CORE_TOP)
  cap(green, inset(CORE, 3.0), CORE_TOP + 0.05)
  for (const [x0, y0, x1, y1] of [[-9.6, -15.0, -2.6, -7.8], [-0.9, 15.5, 6.8, 23.5]]) {
    const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    walls(win, r, CORE_TOP, PAVIL - 0.6)
    block(stone, roof, r.map(([x, y]) => [x, y] as XY), PAVIL - 0.6, PAVIL, 0.2)
  }

  // ---- the wing and the concourse ---------------------------------------------------
  const WING = ccw([...WING_OUT, ...[...WING_IN].reverse()])
  block(stone, roof, WING, 0, GAL_TOP, 0.4)
  colonnade(P, WING, { top: GAL_TOP, arcade: false, minDot: 0.3 })
  // the wing's inner face on the open plaza (south of the concourse): grouped bays
  for (let i = 0; i < 6; i++) {
    const a = WING_IN[i + 1], b = WING_IN[i]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const g = Math.max(ground(a[0] - 3, a[1]), ground(b[0] - 3, b[1]))
    panel(lit, a, b, 1.0, L - 1.0, g + 0.2, g + 4.2, 0.05) // shopfronts
    for (const [z0, z1] of [[8.6, 15.0], [16.8, 23.2], [25.0, GAL_TOP - 1.7]] as [number, number][]) panel(win, a, b, 1.2, L - 1.2, z0, z1, 0.05)
  }
  // the concourse's glass roof, from the wing's inner face up to the block's light well
  const cIn = WING_IN.slice(6)
  for (let i = 0; i < cIn.length - 1; i++) {
    const a = cIn[i], b = cIn[i + 1]
    const ya = Math.max(-34.6, Math.min(26.2, a[1])), yb = Math.max(-34.6, Math.min(26.2, b[1]))
    glass.quad([a[0], a[1], GAL_TOP + 0.3], [b[0], b[1], GAL_TOP + 0.3], [14.3, yb, GAL_TOP + 2.4], [14.3, ya, GAL_TOP + 2.4])
  }
  // its south end: a glass wall with the main entrance doors, on the plaza
  {
    const a: XY = [16.9, -38.4], b: XY = [21.4, -41.5]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = ground(19, -42)
    glass.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], GAL_TOP + 0.3], [a[0], a[1], GAL_TOP + 2.4])
    panel(lit, a, b, 0.4, L - 0.4, g, g + 4.5, 0.06)
    // the gap to the block's corner, glazed over the passage to the galleries
    glass.quad([13.5, -35.9, 0], [16.9, -38.4, 0], [16.9, -38.4, GAL_TOP + 2.4], [13.5, -35.9, GAL_TOP])
  }
  // the low pavilions outside the wing: 8.3 m at the tip, 14 m, 17.6 m nearer Hamilton Street
  {
    const PAV = ccw([...PAV_OUT, ...[...WING_OUT.slice(0, 8)].reverse()])
    const clip = (r: XY[], yc: number): XY[] => {
      const out: XY[] = []
      for (let i = 0; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length], ia = a[1] >= yc, ib = b[1] >= yc
        if (ia) out.push(a)
        if (ia !== ib) { const t = (yc - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, yc]) }
      }
      return out
    }
    block(stone, roof, PAV, 0, h(30.5), 0.3)
    const mid = clip(PAV, -62), hi = clip(PAV, -48)
    block(stone, roof, mid, h(30.5) - 0.2, h(36.1), 0.3)
    block(stone, roof, hi, h(36.1) - 0.2, h(39.7), 0.3)
    for (const [r, z1] of [[PAV, h(30.5)], [mid, h(36.1)], [hi, h(39.7)]] as [XY[], number][]) {
      for (let i = 0; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (L < 3.5) continue
        const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
        if (n[0] + n[1] * -0.5 < 0.2) continue
        const g = ground(a[0] + n[0] * 3, a[1] + n[1] * 3)
        if (z1 - g < 6) { panel(lit, a, b, 0.6, L - 0.6, g + 0.3, Math.min(z1 - 1.2, g + 4.0), 0.05); continue }
        panel(win, a, b, 0.6, L - 0.6, z1 - 5.2, z1 - 1.2, 0.05)
      }
    }
  }

  // ---- the office tower -------------------------------------------------------------
  const towers: [XY[], number][] = [[T473, T.t473], [T474, T.t474], [T475, T.t475], [T476, T.t476], [T477, T.t477], [T478, T.t478], [T479, T.t479]]
  const TOW = towers.map(([r]) => ccw(r))
  const inside = (p: XY, r: XY[]) => {
    let c = false
    for (let i = 0, j = r.length - 1; i < r.length; j = i++)
      if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < ((r[j][0] - r[i][0]) * (p[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c
    return c
  }
  towers.forEach(([_, top], k) => {
    const r = TOW[k]
    const lip = block(stone, null, r, 0, top, 0.35)
    cap(roof, lip, top)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 3.4) continue
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
      const m: XY = [(a[0] + b[0]) / 2 + n[0] * 0.8, (a[1] + b[1]) / 2 + n[1] * 0.8]
      // the face's free height: over a lower neighbour, from its roof
      let z0 = 0
      towers.forEach(([__, t2], j) => { if (j !== k && inside(m, TOW[j])) z0 = Math.max(z0, t2) })
      if (inside(m, WING) || (m[0] < 26 && m[1] < 36 && m[1] > 26)) z0 = Math.max(z0, GAL_TOP)
      if (z0 >= top - 4) continue
      const g = Math.max(ground(a[0] + n[0] * 3, a[1] + n[1] * 3), ground(b[0] + n[0] * 3, b[1] + n[1] * 3))
      const zA = Math.max(z0 + 1.0, g + 6.0), zB = top - 2.4
      const nb = Math.max(1, Math.round((L - 1.6) / 4.0)), bw = (L - 1.6) / nb
      if (z0 < 1 && L > 4) panel(lit, a, b, L / 2 - Math.min(2.5, L / 3), L / 2 + Math.min(2.5, L / 3), g, g + 4.5, 0.05)
      // three-storey groups (3.9 m storeys) between piers and spandrels
      for (let z = zA; z + 8 <= zB + 0.01; z += 11.7) for (let q = 0; q < nb; q++) panel(win, a, b, 0.8 + q * bw + bw * 0.2, 0.8 + (q + 1) * bw - bw * 0.2, z, z + 8.9, 0.05)
    }
  })

  const flood = (p: V3, n: V3) => (n[2] > 0.5 ? 0.1 : p[2] < GAL_TOP + 9 ? 0.45 : 0.25)
  return [
    { part: stone, material: { ...finish('vpl-precast', 0xd9bfaa), floodlight: flood } as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: roof, material: PALETTE.roof as MaterialSpec },
    { part: glass, material: PALETTE.glass as MaterialSpec },
    { part: lit, material: PALETTE.entrance as MaterialSpec },
    { part: green, material: finish('vpl-roof-garden', 0xa3b48e) as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Vancouver Public Library', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 6500 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-public-library.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
