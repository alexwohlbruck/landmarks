/**
 * Camp North End: 301 Camp Road — procedural, CC0-1.0.
 * bun generators/clt-cne-301-camp-road.ts
 *
 * The north-east end of the Army Quartermaster Corps' Building No. 4
 * (1941–43), the shortest of the three warehouses the depot built south of
 * the Ford plant; its middle was taken down for Kinship West (2022–24) and its
 * south-west end is `clt-cne-1720-statesville`. Renovated by Camp North End
 * as shops and Free Range Brewing's taproom. A one-storey red-brick box
 * 56 x 74 m on a concrete loading-dock plinth, two corrugated-metal
 * clerestory monitors crossing its width; the north-east end on Camp Road
 * opened up in big black steel windows under black steel canopies; the
 * taproom in a lower wing at the east corner, and the old covered loading
 * dock along Keswick Avenue behind it.
 *
 * Identity: the red brick box on its grey plinth, "301 CAMP" stencilled in
 * white at its corners, the two murals, the row of black canopies and the
 * two monitors over the white roof.
 *
 * Signs and murals (the exception to STYLE.md's "famous signs only" asked for
 * in the 2026 sign rework: a building's own painted name and murals are drawn):
 *  - "301 CAMP", white stencil capitals 0.50 m high and 3.15 m long, three
 *    times: both sides of the north corner, and the main box's south-east face
 *    over the taproom's roof (there the photo shows "301 C", a tree hides the
 *    rest). Traced from the squared-up June 2025 photos. Painted, not lit.
 *  - North-west wall: "Shine Brighter" by Jason Naylor, with Jessie Salinas,
 *    Talking Walls festival, 2023 (signature in the photo;
 *    https://camp.nc/art-murals/jason-naylor/). 19.4 x 5.6 m.
 *  - Taproom's side wall: "Facets" by Sharon Dowell, 2019
 *    (https://sharondowell.com/portfolio-item/facets/,
 *    https://camp.nc/art-murals/sharon-dowell/), its red weathered to pink by
 *    June 2025, drawn as weathered.
 *  - Sliding doors: a woman with headphones and "Play your part" (artists not
 *    found), and in the detail model Free Range's bees by Dustin Harbin
 *    (https://camp.nc/art-murals/).
 *  - The taproom's FRB blade sign, detail model only.
 *  Murals are their main shapes in three flat colours with white and charcoal;
 *  their greens are drawn blue and their purples pink. The newest open photos
 *  are 18 months old (2-3 June 2025), so a repainted wall would not show.
 *  Left out: the MAGFLY sign (a tenant no longer in camp.nc's directory in
 *  December 2026), other tenants' small signs, and a dark door mural no photo
 *  shows clearly.
 *
 * Evidence:
 *  - OSM: the outline way/324608422 (height 8) and its 9 parts: the two
 *    monitors way/835817783, 835817787, the main roof 835814331, 835817784,
 *    835817788, the low roofs 835814332, 835817785, 819519804 (tagged as a
 *    roof: the covered dock) and the small block 835817786.
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016 (measured, NAVD88): ground
 *    228.1-228.5 (y = 0 is 228.1); roof deck 7.25 m, parapet 7.75 m along the
 *    whole north-west wall, with the south-west half of the roof behind it
 *    sunk to 5.9 m; monitors 10.1 m; the taproom wing 5.9 m; the dock's roof
 *    5.6 m; the small block about 5 m.
 *  - Photos (EVIDENCE), all by City Dweller 2, CC BY-SA 4.0, Wikimedia Commons:
 *      https://commons.wikimedia.org/wiki/File:301_Camp_along_Camp_Rd_Early_June_2025.jpg
 *      https://commons.wikimedia.org/wiki/File:301_Camp_artwork_Early_June_2025.jpg
 *      https://commons.wikimedia.org/wiki/File:Free_Range_Brewing_Camp_North_End_in_the_301_Camp_building_Early_June_2025.jpg
 *      https://commons.wikimedia.org/wiki/File:Wildflowers_in_front_of_301_Camp_Early_June_2025.jpg
 *    Cameras were fitted to three of them against the lidar and OSM corners;
 *    windows, canopies, signs and murals are placed from those fits.
 *  - NC OneMap latest orthoimagery (free and unrestricted use): the white
 *    roofs, the monitors running out to the north-west wall.
 *  - Charlotte-Mecklenburg Historic Landmarks Commission survey report (2017,
 *    landmarkscommission.org/wp-content/uploads/2017/06/Ford-Motor-Co-Plant-SR.pdf),
 *    Buildings Nos. 4, 5, 6 (published): one storey, brick in common bond,
 *    clerestory skylights in corrugated sheet metal.
 *  - Mecklenburg County tax parcel 07903C99: built 1943, face brick. Camp North
 *    End leasing brochure (2021, camp.nc): the name "301 Camp Road".
 *  - Mapillary 360° photo 585774473263517 (cbreedlove, June 2022, CC BY-SA
 *    4.0) of Building No. 4's other end: the monitors' metal and glazing.
 *  - Look-only: the artists' and camp.nc's own pictures of the two murals, to
 *    read the letters the street lamp hides.
 *
 * Corrected in the 2026 rework: the first model used a photo of Free Range's
 * NoDa taproom, another building, for the south-east side and gave it glazed
 * bays under awnings; it is the mural wall and an open dock on posts. The
 * north-west wall's south-west half stood 5.9 m high and is 7.75 m. The
 * plinth was 1.3 m and is 2.0 m above y = 0, the floor the photos show.
 *
 * Estimated: the front's bays 12-28 m from the wing (hidden by planting; they
 * repeat their neighbours), the dock's posts' spacing, and the windows on the
 * dock's back wall and the south-west end, which no photo shows. The steps and
 * railings at the front are left out.
 *
 * This file also holds the kit the south-campus models share
 * (`clt-cne-201-camp-road`, `clt-cne-701-keswick`, `clt-cne-1720-statesville`,
 * `clt-cne-1701-n-graham`, `clt-cne-gama-goat`, `clt-cne-330-camp-road`,
 * `clt-cne-bunkhouse`, `clt-cne-generals-office`), built on the north
 * campus's kit (`clt-cne-hercules-south.ts`, `clt-cne-ford-plant.ts`); its own
 * model is built only when it is run directly.
 *
 * Frame: the south warehouses' grid. y runs along the long axis (bearing
 * 39.4°), x across it (bearing 129.4°), z up, metres; placement bearing
 * 39.4. The origin is the outline's centroid, lng −80.8340930, lat 35.2457858.
 */
import { Part, writeGlb } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { SILVER, box, quad, type XY } from './clt-cne-ford-plant'
import { BRICK, WHITE_ROOF, block, onWall, wallRun, type Built } from './clt-cne-hercules-south'
import { strokes, type Pt } from './lettering'
import { glaze } from './mill-signs'
import { box as slab, oval, rect as outline, shape, type Face } from './venue-kit'

// ---------------------------------------------------------------------------
// Kit.

export { BRICK, SILVER, WHITE_ROOF }
/** Black steel of the renovation's awnings, window frames and canopies, pulled to charcoal. */
export const STEEL = finish('cne-steel', 0x4a4f57)
/** The monitors' weathered galvanised corrugated metal (Mapillary 585774473263517), darker than the white roofs. */
export const MONITOR_GREY = finish('cne-monitor', 0xa3aab0)
/** The grey board-formed concrete of the loading-dock plinths. */
export const CONCRETE = finish('cne-concrete', 0xc9c6bf)

export type Mats = { wall: Part; trim: Part; win: Part; roof: Part; metal: Part; dark: Part }
export const mats = (): Mats => ({ wall: new Part(), trim: new Part(), win: new Part(), roof: new Part(), metal: new Part(), dark: new Part() })

/** A ring turned counter-clockwise (seen from above), as `block` wants. */
export function ccw(ring: XY[]): XY[] {
  let a = 0
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; a += p[0] * q[1] - q[0] * p[1] })
  return a >= 0 ? ring : [...ring].reverse()
}
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A flat-roofed brick block over a ring: walls from the ground, coping, white deck. */
export function mass(m: Mats, ring: XY[], top: number, para = 0.4, wall = m.wall) {
  block({ wall, coping: m.trim, deck: m.roof }, ccw(ring), 0, top, para)
}

/**
 * A clerestory monitor crossing the roof from x0 to x1 over y0..y1: silver
 * corrugated cladding from the deck up, a glazed band along both long sides,
 * a window bank in each end, under a white lid with a small overhang. Inset
 * `inset` from the outer walls so it never shares a face with them.
 */
export function monitor(m: Mats, x0: number, x1: number, y0: number, y1: number, deck: number, top: number, inset = 0.7) {
  x0 += inset; x1 -= inset
  box(m.metal, x0, x1, y0, y1, deck, top - 0.3, null)
  box(m.metal, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, top - 0.4, top, m.roof)
  const w0 = deck + 0.6, w1 = top - 0.65
  for (const [A, B] of [[[x0, y0], [x1, y0]], [[x1, y1], [x0, y1]]] as [XY, XY][]) {
    const f = onWall(A, B), n = Math.max(1, Math.round(f.L / 9)), g = 0.8, pw = (f.L - g * (n + 1)) / n
    for (let k = 0; k < n; k++) f.panel(m.win, g + k * (pw + g), g + k * (pw + g) + pw, w0, w1)
  }
  for (const [A, B] of [[[x0, y1], [x0, y0]], [[x1, y0], [x1, y1]]] as [XY, XY][]) {
    const f = onWall(A, B)
    f.panel(m.win, 1.6, f.L - 1.6, w0, w1)
  }
}

/**
 * Openings along a wall A→B (outward to its right): `n` windows of width `w`
 * spread evenly between `a0` and `a1` along it, from z0 to z1, each with a
 * flat steel awning over it when `awning` is its depth.
 */
export function windows(m: Mats, A: XY, B: XY, o: { a0?: number; a1?: number; n: number; w: number; z0: number; z1: number; awning?: number; pane?: Part }) {
  const f = onWall(A, B), a0 = o.a0 ?? 0, a1 = o.a1 ?? f.L, step = (a1 - a0) / o.n
  for (let k = 0; k < o.n; k++) {
    const c = a0 + (k + 0.5) * step
    f.panel(o.pane ?? m.win, c - o.w / 2, c + o.w / 2, o.z0, o.z1)
    if (o.awning) awningOn(m.dark, f, c - o.w / 2 - 0.4, c + o.w / 2 + 0.4, o.z1 + 0.35, o.awning)
  }
}

/** A flat slab standing out `d` from a wall, a0..a1 along it, its top at z. */
export function awningOn(p: Part, f: ReturnType<typeof onWall>, a0: number, a1: number, z: number, d: number) {
  const t = 0.4
  const P = (a: number, zz: number, o: number) => f.P(a, zz, o)
  quad(p, P(a0, z - t, d), P(a1, z - t, d), P(a1, z, d), P(a0, z, d), f.N)
  quad(p, P(a0, z, 0.05), P(a0, z, d), P(a1, z, d), P(a1, z, 0.05), [0, 0, 1])
  quad(p, P(a0, z - t, 0.05), P(a1, z - t, 0.05), P(a1, z - t, d), P(a0, z - t, d), [0, 0, -1])
  quad(p, P(a0, z - t, 0.05), P(a0, z - t, d), P(a0, z, d), P(a0, z, 0.05), [-f.N[1], f.N[0], 0])
  quad(p, P(a1, z - t, d), P(a1, z - t, 0.05), P(a1, z, 0.05), P(a1, z, d), [f.N[1], -f.N[0], 0])
}

/** The concrete dock plinth as a band on a wall, from the ground up to `h`. */
export function plinth(m: Mats, A: XY, B: XY, h: number, a0 = 0, a1?: number) {
  const f = onWall(A, B)
  f.panel(m.trim, a0, a1 ?? f.L, 0, h, 0.06)
}

/** A loading platform: a concrete slab beside the wall. */
export function platform(m: Mats, x0: number, x1: number, y0: number, y1: number, h: number) {
  box(m.trim, x0, x1, y0, y1, 0, h, m.trim)
}

/** A flat canopy on posts along one edge: dark steel fascia, a grey metal roof. */
export function shed(m: Mats, x0: number, x1: number, y0: number, y1: number, z: number, postsAtX: number | null, step = 12.2) {
  box(m.dark, x0, x1, y0, y1, z - 0.4, z, m.metal)
  if (postsAtX === null) return
  const n = Math.max(1, Math.round((y1 - y0) / step))
  for (let k = 0; k <= n; k++) {
    const y = y0 + 0.3 + ((y1 - y0 - 0.6) * k) / n
    box(m.dark, postsAtX - 0.15, postsAtX + 0.15, y - 0.15, y + 0.15, 0, z - 0.4, null)
  }
}

export function out(m: Mats, id: string, name: string, height: number, bearing: number, wall: Swatch = BRICK, metal: Swatch = MONITOR_GREY): Built {
  return {
    id, name, height, bearing,
    parts: [
      { part: m.wall, material: wall },
      { part: m.trim, material: CONCRETE },
      { part: m.win, material: PALETTE.window },
      { part: m.roof, material: WHITE_ROOF },
      { part: m.metal, material: metal },
      { part: m.dark, material: STEEL },
    ],
  }
}

// ---------------------------------------------------------------------------
// 301 Camp Road.

/** Lidar levels above y = 0 (228.1 m NAVD88); FLOOR is the plinth's top, from the fitted photos. */
const TOP = 7.75, DECK = 7.25, MON = 10.1, WING = 5.9, FLOOR = 2.0
/** The main box, the taproom wing's south-east wall and where the open dock begins. */
const X0 = -31.2, X1 = 24.9, Y0 = -36.4, Y1 = 37.8, XW = 30.5, YW = 13.7

type Paint = { brick: Part; win: Part; white: Part; steel: Part; pink: Part; blue: Part; orange: Part }
type Colour = keyof Paint
/** A layer of a mural: a filled outline, or lines of a given width. */
type Layer = [Colour, Pt[]] | [Colour, Pt[][], number]

// The four painted walls, u to the reader's right in metres, v above y = 0.
const north: Face = (u, v, w) => [X0 - w, Y1 - u, v]          // north-west wall, from the north corner
const front: Face = (u, v, w) => [X1 - u, Y1 + w, v]          // Camp Road front, from the wing
const side: Face = (u, v, w) => [XW + w, YW + u, v]           // the wing's south-east wall, from the dock
const upper: Face = (u, v, w) => [X1 + w, YW + u, v]          // the main box over the wing's roof

/**
 * The stencil capitals of "301 CAMP", traced from the squared-up photos: cap
 * height 1, strokes 0.22, corners cut at 45°. [width, detail paths with the
 * stencil's bridges, low paths without them].
 */
const HALF: Pt[] = [[0.34, 0.89], [0.21, 0.89], [0.11, 0.78], [0.11, 0.22], [0.21, 0.11], [0.34, 0.11]]
const flip = (p: Pt[]): Pt[] => p.map(([u, v]) => [0.74 - u, v])
const STENCIL: Record<string, [number, Pt[][], Pt[][]]> = {
  3: [0.74, [
    [[0.11, 0.7], [0.11, 0.78], [0.21, 0.89], [0.34, 0.89]], [[0.34, 0.11], [0.21, 0.11], [0.11, 0.22], [0.11, 0.3]],
    [[0.4, 0.89], [0.53, 0.89], [0.63, 0.78], [0.63, 0.6], [0.55, 0.5], [0.63, 0.4], [0.63, 0.22], [0.53, 0.11], [0.4, 0.11]], [[0.28, 0.5], [0.5, 0.5]],
  ], [[[0.05, 0.89], [0.63, 0.89], [0.63, 0.11], [0.05, 0.11]], [[0.28, 0.5], [0.6, 0.5]]]],
  0: [0.74, [HALF, flip(HALF)], [[[0.11, 0.89], [0.63, 0.89], [0.63, 0.11], [0.11, 0.11], [0.11, 0.89]]]],
  1: [0.42, [[[0.31, 0], [0.31, 1]], [[0.02, 0.74], [0.17, 0.86]]], [[[0.31, 0], [0.31, 1]], [[0.02, 0.76], [0.25, 0.9]]]],
  C: [0.74, [HALF, [[0.4, 0.89], [0.53, 0.89], [0.63, 0.78], [0.63, 0.66]], [[0.63, 0.34], [0.63, 0.22], [0.53, 0.11], [0.4, 0.11]]],
    [[[0.7, 0.89], [0.11, 0.89], [0.11, 0.11], [0.7, 0.11]]]],
  A: [0.78, [[[0.11, 0], [0.32, 1]], [[0.67, 0], [0.46, 1]], [[0.27, 0.27], [0.51, 0.27]]], [[[0.11, 0], [0.32, 1]], [[0.67, 0], [0.46, 1]], [[0.2, 0.27], [0.58, 0.27]]]],
  M: [0.86, [[[0.11, 0], [0.11, 1]], [[0.75, 0], [0.75, 1]], [[0.27, 0.93], [0.43, 0.3], [0.59, 0.93]]], [[[0.11, 0], [0.11, 1]], [[0.75, 0], [0.75, 1]], [[0.13, 0.95], [0.43, 0.25], [0.73, 0.95]]]],
  P: [0.8, [[[0.11, 0], [0.11, 1]], [[0.27, 0.89], [0.57, 0.89], [0.69, 0.78], [0.69, 0.55], [0.57, 0.44], [0.27, 0.44]]], [[[0.11, 0], [0.11, 1]], [[0.11, 0.89], [0.69, 0.89], [0.69, 0.44], [0.11, 0.44]]]],
}
/** "301 CAMP", 0.5 m high and 3.15 m long, its lower left corner at (u, v). */
function painted301(p: Part, f: Face, u: number, v: number, detail: boolean) {
  const cap = 0.5
  for (const [c, at] of [['3', 0], ['0', 0.9], ['1', 1.76], ['C', 2.82], ['A', 3.62], ['M', 4.52], ['P', 5.5]] as [string, number][])
    strokes(p, STENCIL[c][detail ? 1 : 2], { lines: [0.11, 0.89], width: detail ? 0.22 : 0.26, depth: 0.05, flat: true, place: (a, b, w) => f(u + (at + a) * cap, v + b * cap, w) })
}

/** Paint layers on a wall, each 12 mm in front of whatever it overlaps. */
function paint(m: Paint, f: Face, layers: Layer[], w = 0.05) {
  const done: { box: number[]; at: number }[] = []
  for (const l of layers) {
    const grow = l.length === 3 ? l[2] / 2 : 0, pts = l.length === 3 ? l[1].flat() : l[1]
    const us = pts.map((q) => q[0]), vs = pts.map((q) => q[1])
    const b = [Math.min(...us) - grow, Math.max(...us) + grow, Math.min(...vs) - grow, Math.max(...vs) + grow]
    const under = done.filter(({ box: o }) => o[0] < b[1] && b[0] < o[1] && o[2] < b[3] && b[2] < o[3])
    const at = Math.max(w - 0.012, ...under.map((d) => d.at)) + 0.012
    done.push({ box: b, at })
    if (l.length === 3) strokes(m[l[0]], l[1], { width: l[2], depth: at, flat: true, place: f })
    else shape(m[l[0]], f, l[1], at)
  }
  return Math.max(...done.map((d) => d.at))
}
const half = (u: number, v: number, r: number, n: number): Pt[] => Array.from({ length: n + 1 }, (_, i) => [u - r * Math.cos(Math.PI * i / n), v - r * Math.sin(Math.PI * i / n)])

/** Jason Naylor's "Shine Brighter" (2023), 19.4 m of the north-west wall. */
function shineBrighter(detail: boolean): Layer[] {
  const n = detail ? 10 : 6
  const low: Layer[] = [
    ['steel', outline(6.0, 25.4, FLOOR, 7.55)],
    ['blue', [[6.2, 4.9], [6.5, 5.7], [6.8, 5.1], [7.1, 6.2], [7.4, 5.3], [7.9, 5.8], [8.1, 5.0], [7.5, 3.9], [7.2, 2.5], [6.5, 2.5], [6.1, 3.9]]],
    ['orange', [[6.05, 6.5], [6.6, 7.1], [7.3, 7.5], [6.05, 7.5]]],
    ['pink', half(9.5, 7.54, 2.2, n)], ['orange', half(9.5, 7.54, 1.7, n)], ['blue', half(9.5, 7.54, 1.3, n)], ['pink', half(9.5, 7.54, 0.75, n)],
    // SHINE, then BRIGHTER climbing to the right.
    ['white', [[[9.75, 5.65], [9.2, 5.9], [8.65, 5.6], [8.9, 5.1], [9.5, 4.8], [9.6, 4.3], [9.1, 4.05], [8.4, 4.2]]], 0.5],
    ['pink', [[[10.45, 4.75], [10.45, 6.9]], [[11.5, 4.75], [11.5, 7.0]], [[10.45, 5.8], [11.5, 5.8]]], 0.62],
    ['orange', [[[12.45, 5.1], [12.45, 7.0]], [[13.45, 5.4], [13.45, 7.2], [14.6, 6.0], [14.6, 7.5]], [[16.7, 7.2], [15.5, 7.2], [15.5, 6.0], [16.7, 6.0]], [[15.5, 6.6], [16.4, 6.6]]], 0.62],
    ['pink', [[[8.3, 2.05], [8.3, 3.7]], [[8.3, 3.5], [9.25, 3.45], [9.3, 3.0], [8.3, 2.9]], [[9.3, 2.9], [9.75, 2.6], [9.5, 2.2], [8.3, 2.2]]], 0.46],
    ['pink', [[[16.35, 3.7], [16.35, 5.9]], [[17.75, 3.9], [17.75, 6.1]], [[16.35, 4.8], [17.75, 5.0]]], 0.62],
    ['orange', [[[10.4, 2.6], [10.4, 4.4], [11.4, 4.35], [11.4, 3.7], [10.5, 3.5]], [[10.9, 3.6], [11.5, 2.7]], [[19.1, 4.1], [19.1, 6.0]], [[18.3, 6.1], [20.0, 6.3]]], 0.6],
    ['blue', [[[12.45, 2.95], [12.45, 4.8]], [[15.4, 4.9], [14.3, 5.0], [13.5, 4.3], [13.7, 3.3], [15.1, 3.2], [15.2, 4.0], [14.5, 4.0]], [[22.9, 5.0], [22.9, 7.2], [24.6, 7.1], [24.5, 6.4], [23.0, 6.1]], [[23.9, 6.2], [24.8, 5.2]]], 0.62],
    ['pink', [[[21.9, 6.75], [20.8, 6.65], [20.8, 4.8], [22.0, 4.9]], [[20.8, 5.75], [21.7, 5.8]]], 0.58],
    ['pink', [[18.1, 6.45], [16.95, 7.3], [17.2, 7.54], [19.3, 7.54], [19.4, 7.2]]],
    ['blue', [[18.15, 6.8], [17.55, 7.3], [17.8, 7.45], [18.15, 7.2], [18.5, 7.45], [18.85, 7.25]]],
    ['pink', [[10.1, 2.0], [10.1, 2.45], [10.7, 2.65], [11.6, 2.5], [12.5, 3.0], [13.4, 3.1], [14.2, 2.8], [14.1, 2.0]]],
    ['orange', [[13.1, 2.85], [15.2, 2.75], [14.2, 3.4], [16.2, 3.2], [15.5, 3.7], [17.6, 3.1], [18.4, 2.0], [13.2, 2.0]]],
    // The flower round the window, and the yellow one at the far end.
    ...([[19.1, 3.6, 0.95], [20.5, 4.5, 0.75], [22.0, 3.7, 0.9], [19.2, 2.6, 0.6]] as const).map(([u, v, r]): Layer => ['blue', oval(u, v, r, r, n)]),
    ['orange', [[19.3, 2.1], [21.5, 2.1], [21.7, 3.0], [21.2, 4.0], [19.3, 4.0]]],
    ['orange', oval(24.4, 4.4, 0.85, 0.95, n)],
    ['white', [[[14.2, 5.75], [15.5, 6.5], [16.35, 6.1], [15.6, 4.7], [14.2, 5.75], [16.35, 6.1]]], 0.16],
    ['white', [[23.3, 3.4], [23.6, 2.7], [24.6, 2.5], [23.6, 2.3], [22.9, 2.0], [23.05, 2.45], [22.2, 3.0], [23.1, 2.85]]],
  ]
  if (!detail) return low
  return [...low,
    ['white', [[[14.7, 6.1], [14.95, 5.88], [15.6, 4.7], [15.75, 6.0], [15.5, 6.5]]], 0.09],
    ['white', [[20.5, 5.5], [20.4, 5.1], [20.1, 5.0], [20.4, 4.9], [20.5, 4.5], [20.6, 4.9], [20.9, 5.0], [20.6, 5.1]]],
    ['white', [[[13.3, 2.95], [13.95, 2.8], [14.05, 2.45]], [[10.3, 2.35], [10.5, 2.5]]], 0.09],
    ['steel', oval(24.15, 4.7, 0.12, 0.2, 6)], ['steel', oval(24.75, 4.75, 0.12, 0.2, 6)], ['white', [[[24.0, 4.2], [24.4, 4.05], [24.8, 4.25]]], 0.12],
    ['orange', [[6.55, 2.4], [7.1, 2.4], [7.05, 3.2], [6.8, 3.7], [6.5, 3.2]]], ['steel', [[[6.45, 5.0], [6.7, 4.5], [6.6, 4.1]], [[7.3, 5.1], [7.15, 4.5], [7.3, 4.0]]], 0.14],
  ]
}

/** Sharon Dowell's "Facets" (2019) on the taproom's side wall, as its red had weathered to pink by June 2025. */
function facets(detail: boolean): Layer[] {
  const low: Layer[] = [
    ['pink', [[0.7, 1.3], [0.7, 3.9], [2.0, 4.1], [3.0, 4.5], [5.4, 5.05], [5.2, 5.6], [12.3, 5.6], [13.2, 3.4], [13.25, 5.6], [21.1, 5.6], [21.1, 4.2], [21.6, 4.2], [21.6, 3.2], [24.1, 2.4], [24.1, 1.3]]],
    ['orange', [[6.8, 2.6], [7.9, 5.5], [9.1, 5.5], [8.8, 2.6]]],
    ['blue', [[13.3, 5.5], [16.6, 5.5], [15.1, 4.6], [16.5, 4.5], [16.5, 3.9], [14.9, 3.0], [14.2, 1.4], [13.3, 1.4]]],
    ['pink', [[13.3, 4.2], [13.3, 4.6], [14.8, 4.95], [16.2, 5.35], [16.3, 5.05], [14.9, 4.5]]],
    ['brick', [[14.2, 2.1], [15.2, 3.3], [16.6, 3.9], [16.6, 3.2], [15.5, 2.6], [14.8, 1.8]]],
    ['blue', [[16.6, 5.4], [17.8, 4.2], [18.9, 1.9], [18.2, 1.7], [17.9, 3.4], [16.7, 4.6]]],
    ['blue', [[10.0, 3.3], [12.7, 4.6], [13.05, 3.7], [10.6, 2.7]]], ['brick', [[10.4, 2.4], [12.6, 3.7], [13.15, 3.4], [11.4, 2.2]]], ['blue', [[11.6, 1.6], [13.2, 3.0], [13.2, 1.6]]],
    ['blue', [[20.3, 5.6], [21.1, 5.6], [21.7, 5.45], [21.7, 5.25], [21.1, 5.2], [21.1, 3.8], [20.7, 4.4]]], ['orange', outline(20.65, 21.15, 3.0, 4.2)],
    ['blue', outline(0.8, 1.7, 2.0, 3.2)],
    ['white', [[[16.7, 5.4], [19.2, 3.2]], [[17.3, 5.45], [19.5, 3.7]], [[3.2, 2.2], [9.0, 4.9]], [[1.6, 3.7], [5.4, 2.2]]], 0.2],
    ['white', [[9.2, 5.4], [10.0, 5.4], [9.9, 2.6], [9.3, 2.8]]], ['white', [[22.2, 1.7], [23.4, 2.6], [24.0, 1.9]]],
    // The bare brick the artist left inside the mural.
    ['brick', [[19.35, 1.9], [19.35, 3.6], [19.9, 4.7], [20.6, 4.7], [20.6, 1.9]]],
  ]
  if (!detail) return low
  return [...low,
    ['steel', [[[9.4, 4.7], [9.75, 3.9], [9.5, 3.5], [10.2, 3.2]], [[6.2, 3.6], [7.1, 3.1]], [[4.4, 2.3], [5.6, 2.7]], [[13.3, 2.9], [14.3, 2.7]], [[12.5, 4.2], [13.0, 3.9]], [[21.55, 3.3], [21.55, 1.7]], [[22.0, 3.0], [22.0, 1.7]], [[21.55, 2.8], [22.0, 2.4]]], 0.1],
    ['blue', [[[8.0, 5.4], [9.3, 4.0], [7.9, 2.9]]], 0.1], ['steel', [[[14.9, 5.5], [15.5, 2.0]], [[15.7, 5.4], [15.0, 3.6], [15.9, 2.8]]], 0.08],
    ['white', [[[2.3, 2.0], [4.0, 4.6], [6.2, 5.3]], [[3.2, 4.5], [3.4, 5.1]], [[13.4, 5.1], [14.6, 5.4]], [[18.2, 5.0], [19.6, 4.0]], [[20.8, 3.1], [21.4, 2.0], [20.9, 1.7]]], 0.11],
    ['white', oval(11.6, 3.3, 0.3, 0.16, 7)], ['white', oval(19.8, 5.1, 0.22, 0.28, 7)], ['white', oval(6.4, 5.2, 0.4, 0.2, 7)], ['orange', oval(11.3, 5.1, 0.5, 0.22, 7)], ['orange', oval(18.4, 5.2, 0.35, 0.2, 7)],
    ['brick', oval(22.8, 2.55, 0.4, 0.22, 7)], ['orange', oval(4.6, 3.3, 0.45, 0.3, 7)],
  ]
}

/** The woman with headphones on the sliding door by the north corner. */
const headphones = (detail: boolean): Layer[] => [
  ['steel', outline(3.15, 5.6, FLOOR, 4.95)],
  ['orange', [[3.7, 4.3], [3.85, 4.2], [3.95, 3.65], [4.15, 3.1], [4.1, 2.7], [4.4, 2.05], [4.1, 2.05], [4.0, 2.5], [3.5, 2.5], [3.35, 3.3], [3.55, 3.7]]],
  ['blue', oval(4.65, 3.4, 0.6, 0.58, detail ? 12 : 8)], ['blue', [[4.6, 4.0], [5.0, 3.95], [5.5, 4.9], [4.85, 4.9], [4.6, 4.4]]],
  ['pink', [[3.3, 3.2], [3.45, 3.25], [3.6, 3.05], [3.45, 2.85], [3.33, 2.95]]],
  ...(detail ? [['steel', oval(4.65, 3.4, 0.2, 0.2, 8)], ['steel', [[3.62, 3.95], [3.9, 4.05], [3.85, 3.85]]], ['steel', [[3.6, 3.65], [3.87, 3.72], [3.8, 3.6]]],
    ['pink', [[3.2, 2.05], [3.2, 3.85], [3.5, 3.7], [3.3, 3.3], [3.45, 2.5], [3.95, 2.5], [4.1, 2.05]]],
    ['orange', [[[4.0, 4.55], [4.15, 4.35], [4.1, 4.2]], [[5.25, 3.75], [5.5, 3.85]], [[4.9, 2.75], [5.3, 2.95], [5.42, 3.15]]], 0.05],
    ['blue', [[[4.55, 2.85], [4.3, 2.6], [3.6, 2.35], [3.55, 2.12], [4.1, 2.1]]], 0.07]] as Layer[] : []),
]
/** The sliding doors on the front: "Play your part", a dark painted one, and Free Range's bees. */
const doors = (detail: boolean): Layer[] => [
  ['orange', outline(47.65, 50.0, FLOOR, 4.9)], ['steel', outline(35.7, 38.3, FLOOR, 4.85)], ['steel', outline(0, 1.1, FLOOR, 4.95)],
  ...(detail ? [['pink', oval(49.3, 4.2, 0.5, 0.45, 8)], ['orange', oval(49.35, 4.2, 0.26, 0.34, 7)], ['pink', oval(49.55, 3.35, 0.3, 0.35, 7)], ['steel', [[48.45, 3.9], [49.05, 3.9], [49.1, 2.9], [48.8, 2.35], [48.4, 2.9]]],
    ['orange', [[48.55, 3.1], [49.0, 3.1], [48.95, 2.8], [48.78, 2.5], [48.6, 2.8]]], ['blue', oval(48.0, 2.35, 0.25, 0.25, 6)], ['pink', oval(48.1, 2.95, 0.28, 0.18, 6)],
    ['white', oval(48.25, 3.5, 0.26, 0.15, 6)], ['white', oval(48.85, 3.25, 0.25, 0.14, 6)], ['white', oval(49.35, 2.72, 0.26, 0.14, 6)],
    ['steel', [[[47.75, 4.4], [47.95, 4.0], [47.75, 3.6], [47.95, 3.2], [47.75, 2.8]]], 0.08], ['steel', [[[47.9, 4.72], [48.7, 4.72]], [[47.9, 4.42], [48.6, 4.42]]], 0.13],
    ...([[0.25, 4.65], [0.62, 4.7], [0.3, 4.1], [0.75, 3.65], [0.35, 3.2], [0.8, 2.7], [0.4, 2.5]] as const).map(([u, v]) => ['orange', oval(u, v, 0.13, 0.11, 6)])] as Layer[] : []),
]

export function build301(detail = false): Built {
  const m: Paint = { brick: new Part(), win: new Part(), white: new Part(), steel: new Part(), pink: new Part(), blue: new Part(), orange: new Part() }
  const kit: Mats = { wall: m.brick, trim: m.white, win: m.win, roof: m.white, metal: m.white, dark: m.steel }

  // The main box, and the lower roof sunk behind the full-height north-west
  // wall (lidar: parapet 7.8 m along the whole wall, roof 5.9 m behind it).
  mass(kit, [[-18.9, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, 0.2], [-18.9, 0.2]], TOP, TOP - DECK)
  wallRun({ wall: m.brick, coping: m.white }, [X0, 0.2], [X0, Y0], 0, TOP, WING)
  wallRun({ wall: m.brick, coping: m.white }, [X0, Y0], [-18.9, Y0], 0, TOP, WING)
  quad(m.white, [X0, Y0, WING], [-18.9, Y0, WING], [-18.9, 0.2, WING], [X0, 0.2, WING], [0, 0, 1])
  mass(kit, rect(-37.0, X0, -29.0, -17.8), 4.8)
  monitor(kit, X0, X1, 11.6, 26.2, DECK, MON, 0.5)
  monitor(kit, -18.9, X1, -24.4, -11.3, DECK, MON, 0.5)

  // The taproom wing under its black coping, and south-west of it the old
  // loading dock: a concrete platform under a flat roof on posts.
  block({ wall: m.brick, coping: m.steel, deck: m.white }, rect(X1, XW, YW, Y1), 0, WING, 0.4)
  box(m.white, X1, 32.9, Y0, YW, 0, FLOOR, m.white)
  box(m.steel, X1, 33.1, Y0, YW, 5.3, 5.6, m.white)
  quad(m.steel, [X1, Y0, 5.3], [33.1, Y0, 5.3], [33.1, YW, 5.3], [X1, YW, 5.3], [0, 0, -1])
  const posts = 8
  for (let k = 0; k <= posts; k++) {
    const y = Y0 + 0.4 + (YW - Y0 - 0.8) * k / posts
    box(m.steel, 32.3, 32.6, y - 0.15, y + 0.15, FLOOR, 5.3, null)
  }

  const F = onWall([X1, Y1], [X0, Y1]), N = onWall([X0, Y1], [X0, Y0]), W = onWall([XW, Y1], [X1, Y1])
  for (const [A, B] of [[[XW, Y1], [X0, Y1]], [[X0, Y1], [X0, Y0]], [[X0, Y0], [X1, Y0]]] as [XY, XY][]) {
    const f = onWall(A, B)
    f.panel(m.white, -0.06, f.L + 0.06, 0, FLOOR, 0.06)
  }
  // Camp Road front, from the wing: glazed bays and doors at their real
  // places (12-28 m repeats the bays seen at either end).
  const panes: [number, number, number][] = [[1.4, 4.0, 5.2], [7.0, 11.7, 4.85], [13.8, 18.5, 4.85], [20.7, 25.4, 4.85], [27.9, 32.1, 4.85], [33.3, 35.6, 4.85], [40.2, 42.9, 5.4], [45.3, 47.5, 4.85], [50.95, 53.2, 4.85], [53.5, 55.6, 4.85]]
  for (const [a0, a1, z1] of panes) F.panel(m.win, a0, a1, FLOOR + 0.05, z1)
  // Flat steel canopies, stepping up over the two tall entrances.
  for (const [a0, a1, z] of [[0.9, 6.4, 5.85], [6.6, 38.6, 5.4], [38.8, 44.0, 6.1], [44.2, 56.1, 5.4]]) awningOn(m.steel, F, a0, a1, z, 1.35)
  awningOn(m.steel, N, 0, 6.4, 5.4, 1.35)
  // The taproom's glazed door, and the door of bees beside it.
  W.panel(m.win, 0.9, 3.7, FLOOR + 0.05, 4.85)
  W.panel(m.steel, 3.8, 5.6, FLOOR, 4.95)
  W.panel(m.steel, 0.7, 5.6, 5.0, 5.25, 0.25)
  // North-west wall: the corner window, one inside the mural, two past it.
  N.panel(m.win, 0.9, 3.05, FLOOR + 0.05, 4.85)
  for (const [a0, a1, z] of [[19.45, 21.0, 0.26], [26.3, 27.7, 0.05], [29.4, 30.9, 0.05]]) N.panel(m.win, a0, a1, 2.2, 3.75, z)
  shape(m.win, side, outline(16.75, 17.8, 2.1, 4.4), 0.26)
  // The dock's back wall and the south-west end: a few windows, unphotographed.
  windows(kit, [X1, Y0], [X1, YW], { n: 6, w: 3.6, z0: FLOOR + 0.1, z1: 4.6 })
  windows(kit, [X0, Y0], [X1, Y0], { n: 5, w: 3.0, z0: FLOOR + 0.3, z1: 4.6 })

  // The signs: "301 CAMP" on both sides of the north corner, and on the main
  // box over the taproom's roof.
  painted301(m.white, north, 0.62, 6.47, detail)
  painted301(m.white, front, 52.4, 6.47, detail)
  painted301(m.white, upper, 20.25, 6.87, detail)
  // The murals and the painted doors.
  const proud = Math.max(paint(m, north, shineBrighter(detail)), paint(m, side, facets(detail)))
  if (proud > 0.24) throw new Error(`mural layers stand ${proud} m proud`)
  paint(m, north, headphones(detail))
  paint(m, front, doors(detail))

  if (detail) {
    // Glazing bars, and the monitors' tall panes.
    glaze(m.win, m.steel, 0.85, 0.75, 0.07, 5)
    for (const [x, out] of [[X0 + 0.5, -1], [X1 - 0.5, 1]]) for (let y = 14.4; y < 24.2; y += 1.2) bar(m.white, x + out * 0.09, y, out)
    for (const [x, out] of [[-18.4, -1], [X1 - 0.5, 1]]) for (let y = -21.6; y < -13.4; y += 1.2) bar(m.white, x + out * 0.09, y, out)
    // Free Range Bar's blade sign off the taproom's corner.
    slab(m.steel, XW + 0.08, XW + 0.72, Y1 - 0.35, Y1 - 0.15, 4.15, 5.85, 'SENWTB')
    for (const [f, y] of [[1, Y1 - 0.15], [-1, Y1 - 0.35]]) {
      const blade: Face = (u, v, w) => [XW + 0.4 - f * u, y + f * w, v]
      shape(m.white, blade, outline(-0.25, 0.25, 4.25, 5.75), 0.02)
      const at = (v: number, paths: Pt[][]) => strokes(m.steel, paths, { width: 0.07, depth: 0.035, flat: true, place: (a, b, w) => blade(a - 0.14, v + b, w) })
      at(5.38, [[[0.05, 0], [0.05, 0.3]], [[0, 0.27], [0.28, 0.27]], [[0.05, 0.13], [0.22, 0.13]]])
      at(5.0, [[[0.05, 0], [0.05, 0.27], [0.24, 0.27], [0.24, 0.13], [0.05, 0.13]], [[0.14, 0.13], [0.26, 0]]])
      at(4.62, [[[0.05, 0.03], [0.05, 0.27], [0.21, 0.27], [0.21, 0.15], [0.05, 0.15]], [[0.21, 0.15], [0.25, 0.03], [0.05, 0.03]]])
    }
  }

  return {
    id: 'clt-cne-301-camp-road', name: '301 Camp Road, Camp North End', height: MON, bearing: 39.4,
    parts: [
      { part: m.brick, material: BRICK },
      { part: m.win, material: PALETTE.window },
      { part: m.white, material: WHITE_ROOF },
      { part: m.steel, material: STEEL },
      { part: m.pink, material: finish('mural-pink', 0xc47c93) },
      { part: m.blue, material: finish('mural-blue', 0x5b9fc6) },
      { part: m.orange, material: finish('mural-orange', 0xe0a05a) },
    ],
  }
}
/** One upright glazing bar on a monitor's end. */
function bar(p: Part, x: number, y: number, out: number) {
  quad(p, [x, y - 0.06, DECK + 0.6], [x, y + 0.06, DECK + 0.6], [x, y + 0.06, MON - 0.65], [x, y - 0.06, MON - 0.65], [out, 0, 0])
}

/** Seven materials, one over the usual six for the murals' colours, so this model has its own writer; plinth, copings and monitors share the roofs' pale grey. */
async function write301(detail: boolean, budget: number) {
  const b = build301(detail), triangles = b.parts.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb(b.name, b.parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: b.bearing, elevation: 0, height: b.height })
  if (triangles > budget || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`${b.id}: over budget: ${triangles} triangles, ${glb.length} bytes`)
  const file = new URL(`../models/${b.id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(file, glb)
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes; ${b.parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
}
if (import.meta.main) { await write301(false, 3000); await write301(true, 9000) }
