/**
 * Kinokuniya Building, Japan Center, 1825 Post Street, San Francisco.
 * Procedural, CC0-1.0.
 * bun generators/sf-kinokuniya-building.ts
 *
 * The western of the Japan Center blocks (Minoru Yamasaki, with Yoshiro
 * Taniguchi on the design model below; opened 1968): a two-storey mall between Post Street and
 * the Geary side, west of Webster Street, where the Webster Street Bridge
 * (a separate model, sf-webster-street-bridge) lands on its east wall.
 *
 * Model frame: x east, y north, z up, metres, turned to bearing 351 so that
 * the Post Street front runs along +x. Origin at the anchor
 * (-122.4318734, 37.7849673), the centre of the OSM outline; z = 0 is the
 * lowest ground under the footprint (the south-west corner).
 *
 * Sources
 * - OSM way/148481438 "Kinokuniya Mall" (building=yes, height=10,
 *   max_level=1): the outline, 68.5 x 51.4 m in this frame, with a stepped
 *   west edge against the Sundance Kabuki (way/118481248). Fetched with the
 *   OSM API on 2026-12-05. The roof edge follows the outline (lidar shows no
 *   eave past it), so the walls are set 0.6 m inside it.
 * - USGS 3DEP lidar, CA_SanFrancisco_1_B23 (2023 flight), 0.5 m DSM read in
 *   this frame (tools/lidar.py, dataset sf):
 *   ground 5.3 m at the SW corner (z = 0), 6.4 at the SE, 6.9-7.4 along Post
 *   St, 6.6-7.6 along Webster St;
 *   main roof 16.3-16.5 m, flat, so the roof edge is drawn at z 11.0;
 *   roof monitor x -12..18, y -17..13, top 18.2 m (z 12.9), with skylight
 *   ridges at 18.9 m (z 13.6) at x -6, 0, 5.5 and 11, running north-south;
 *   rooftop units at 19.6 m (z 14.3) at x 12..15, y 0..2 and x -10..-7,
 *   y -6..-4, smaller ones at 17.1-18.4 m (z 11.8-13.1) round the monitor;
 *   the bridge deck meets the east wall at x 33.1, y -2..13.2, with its
 *   roof at 16.2-16.5 m (flush with this roof) and its underside about
 *   4 m above Webster St (z 5.8).
 * - Photos (all checked by eye, none traced):
 *   BrokenSphere, "Kinokuniya Building, Japan Center Post Street entrance"
 *   (Commons, CC BY-SA 3.0): the three recessed central bays: charcoal
 *   columns rising free to a deep cream soffit and thin dark fascia, a dark
 *   spandrel band 3.25-4.2 m above the pavement, shopfront glazing below,
 *   aluminium-framed glazing 4.2-7.2 m above it, a white sign box over the
 *   doors of 1825A. Read at about 1 cm per pixel against the 9.1 m from
 *   the pavement to the roof edge.
 *   BrokenSphere, "Kinokuniya Building, Japan Center Post Street side 1"
 *   (Commons, CC BY-SA 3.0): the flush bays west of the entrance: cream
 *   panels above and below the same dark band, columns about 7 m apart
 *   carried up to small brackets under the fascia, shopfronts toward the
 *   entrance, the monitor's cream box showing over the roof at the east.
 *   Ken Lund, "Skyway in the Japan Center, Japantown" (Flickr 206312001,
 *   CC BY-SA 2.0): the bridge's dark frame and cream panels meeting a
 *   pale wall.
 *   FASTILY, "Japan Center, San Francisco 1-4 2018-03-21" (Commons, CC BY-SA 4.0): the
 *   interior mall street under a clerestory and long sloped skylights,
 *   which is what the monitor and ridges on the roof are.
 *   Michael Ocampo, Flickr 4479558247 (CC BY 2.0): Japan Center West's
 *   Geary side, white panels between dark verticals; used for the south
 *   and east fronts, which have no photo of their own here.
 *   "Yoshiro Taniguchi & Minoru Yamasaki - Japan Center (model)" (Commons,
 *   public domain): the flat-roofed blocks with roof monitors.
 *
 * Estimates and doubts
 * - Column spacing 6.71 m on Post St (10 bays over the 67.1 m wall;
 *   the photos show about 7 m); 7.2-7.3 m bays on the other fronts.
 * - Which bays are recessed and glazed (three, x -7.7..12.5) and which
 *   have shopfronts are read from the two Post St photos, which do not
 *   cover the whole front.
 * - The south, east and west fronts are drawn in the flush Post St manner
 *   from the Japan Center West photo, not from photos of this building.
 * - The lidar shows a lower roof (about 9.5 m) on a 3 m strip along part of
 *   the stepped west edge; it is drawn at the main roof height.
 * - The monitor's clerestory band (z 11.6-12.5) is from the interior
 *   photos; its outside is not in any photo found.
 * - Where the bridge lands: a dark frame round a glazed panel, z 5.8-10.4,
 *   y -2.1..13.2, so the wall reads as a doorway with or without the
 *   bridge model beside it.
 *
 * Night: shopfronts, the upper glazing and the clerestory glow (`window`),
 * the doors of 1825A glow (`entrance`); no floodlighting.
 *
 * Left out: signs other than the 1825A box, the string lights along the
 * fascia, rooftop pipes and railings, the Geary-side garage ramps.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type Rect = [number, number, number, number] // x0, x1, y0, y1

/**
 * Ground height (z) at a point, bilinear between the lidar's corner readings
 * and the map's Mapterhorn terrain, which sits 0.4-0.6 m lower on Post St.
 */
function ground(x: number, y: number) {
  const t = Math.min(1, Math.max(0, (x + 35) / 68))
  const s = Math.min(1, Math.max(0, (y + 26) / 51.3))
  const south = 0.0 + 1.0 * t, north = 1.1 + 0.8 * t
  return south + (north - south) * s
}

/**
 * An axis-aligned box. Faces: 0 -x, 1 +x, 2 -y, 3 +y, 4 bottom, 5 top.
 * `skip` drops faces buried in what the box meets; `top`/`bottom` send those
 * faces to another part.
 */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip: number[] = [], top?: Part, bottom?: Part) {
  const c = (x: number, y: number, z: number): V3 => [x, y, z]
  if (!skip.includes(0)) p.quad(c(x0, y1, z0), c(x0, y0, z0), c(x0, y0, z1), c(x0, y1, z1))
  if (!skip.includes(1)) p.quad(c(x1, y0, z0), c(x1, y1, z0), c(x1, y1, z1), c(x1, y0, z1))
  if (!skip.includes(2)) p.quad(c(x0, y0, z0), c(x1, y0, z0), c(x1, y0, z1), c(x0, y0, z1))
  if (!skip.includes(3)) p.quad(c(x1, y1, z0), c(x0, y1, z0), c(x0, y1, z1), c(x1, y1, z1))
  if (!skip.includes(4)) (bottom ?? p).quad(c(x0, y1, z0), c(x1, y1, z0), c(x1, y0, z0), c(x0, y0, z0))
  if (!skip.includes(5)) (top ?? p).quad(c(x0, y0, z1), c(x1, y0, z1), c(x1, y1, z1), c(x0, y1, z1))
}

/** The vertical sides of a closed polygon (counter-clockwise from above). */
function walls(p: Part, ring: [number, number][], z0: number, z1: number) {
  for (let i = 0; i < ring.length; i++) {
    const [ax, ay] = ring[i], [bx, by] = ring[(i + 1) % ring.length]
    p.quad([ax, ay, z0], [bx, by, z0], [bx, by, z1], [ax, ay, z1])
  }
}

/** Flat caps over a set of rectangles that tile a polygon. */
function caps(p: Part, rects: Rect[], z: number, up: boolean) {
  for (const [x0, x1, y0, y1] of rects) {
    if (up) p.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z])
    else p.quad([x0, y1, z], [x1, y1, z], [x1, y0, z], [x0, y0, z])
  }
}

/** A gabled prism along y: a skylight ridge of half-width w, eaves at z0, apex z1. */
function ridge(p: Part, x: number, w: number, y0: number, y1: number, z0: number, z1: number) {
  const a: V3 = [x - w, y0, z0], b: V3 = [x + w, y0, z0], c: V3 = [x, y0, z1]
  const a2: V3 = [x - w, y1, z0], b2: V3 = [x + w, y1, z0], c2: V3 = [x, y1, z1]
  p.quad(a2, a, c, c2) // west slope
  p.quad(b, b2, c2, c) // east slope
  p.tri(a, b, c)
  p.tri(b2, a2, c2)
}

// The wall line: the OSM outline set 0.6 m in, with the Post St entrance
// bays recessed a further 2 m. Counter-clockwise from above.
const X_E = 32.6, Y_S = -25.4, Y_N = 24.7, X_W = -34.5
const BAY = (X_E - X_W) / 10 // 6.71 m
const REC = [X_W + 4 * BAY, X_W + 7 * BAY] as const, Y_REC = 22.7
const WALL: [number, number][] = [
  [-31.7, Y_S], [X_E, Y_S], [X_E, Y_N], [REC[1], Y_N], [REC[1], Y_REC], [REC[0], Y_REC], [REC[0], Y_N],
  [X_W, Y_N], [X_W, 12.2], [-32.1, 12.2], [-32.1, 5.8], [X_W, 5.8], [X_W, -1.0], [-32.2, -1.0],
  [-32.2, -6.0], [-28.7, -6.0], [-28.7, -16.7], [-30.1, -16.7], [-30.1, -19.6], [-31.7, -19.6],
]
// The roof slab follows the outline itself (way/148481438, simplified to
// right angles), keeping 1 m clear of the theatre's part way/1338472456 at
// x -35.1..-33.7, y 7.4..10.6.
const ROOF: [number, number][] = [
  [-32.3, -26.0], [33.2, -26.0], [33.2, 25.3], [-35.1, 25.3], [-35.1, 11.6], [-32.7, 11.6], [-32.7, 6.4],
  [-35.1, 6.4], [-35.1, -1.6], [-32.8, -1.6], [-32.8, -6.6], [-29.3, -6.6], [-29.3, -16.1], [-30.7, -16.1],
  [-30.7, -19.0], [-32.3, -19.0],
]
const ROOF_RECTS: Rect[] = [
  [-32.7, 33.2, -1.6, 25.3], [-35.1, -32.7, 11.6, 25.3], [-35.1, -32.7, -1.6, 6.4],
  [-32.8, 33.2, -6.6, -1.6], [-29.3, 33.2, -16.1, -6.6], [-30.7, 33.2, -19.0, -16.1], [-32.3, 33.2, -26.0, -19.0],
]

const Z_SOFFIT = 10.4, Z_ROOF = 11.0
const BAND = [5.1, 6.1] // the dark spandrel band, 3.25-4.2 m above Post St
const COL_W = 0.6, COL_D = 0.35
const MON: Rect = [-12, 18, -17, 13], Z_MON = 12.9, Z_RIDGE = 13.6
const BRIDGE = { y0: -2.1, y1: 13.2, z0: 5.8, z1: Z_SOFFIT }

function build(D: boolean) {
  const panel = new Part(), frame = new Part(), roof = new Part(), win = new Part(), glass = new Part(), door = new Part()

  // Mass and roof slab: cream walls, dark fascia, cream soffit, grey roof.
  walls(panel, WALL, 0, Z_SOFFIT)
  walls(frame, ROOF, Z_SOFFIT, Z_ROOF)
  caps(roof, ROOF_RECTS, Z_ROOF, true)
  caps(panel, ROOF_RECTS, Z_SOFFIT, false)

  /**
   * One flush front along an axis-aligned wall edge. `axis` 'x' runs along
   * x at y = `at`, facing `out` (+1 north, -1 south); 'y' runs along y at
   * x = `at`. `cols` are column positions along the edge; `shops` the bays
   * (index i between cols[i] and cols[i+1]) that have shopfronts.
   */
  function front(axis: 'x' | 'y', at: number, out: 1 | -1, cols: number[], shops: number[], doors: number[] = []) {
    // A box from s0..s1 along the edge, d0..d1 out from the wall, z0..z1.
    const B = (p: Part, s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, skip: number[] = []) => {
      const w0 = at + out * d0, w1 = at + out * d1
      const [a, b] = w0 < w1 ? [w0, w1] : [w1, w0]
      // Drop the face against the wall.
      const back = axis === 'x' ? (out > 0 ? 2 : 3) : (out > 0 ? 0 : 1)
      if (axis === 'x') box(p, s0, s1, a, b, z0, z1, [back, 4, ...skip])
      else box(p, a, b, s0, s1, z0, z1, [back, 4, ...skip])
    }
    const g = (s: number) => (axis === 'x' ? ground(s, at) : ground(at, s))
    const lo = Math.min(cols[0], cols[cols.length - 1]), hi = Math.max(cols[0], cols[cols.length - 1])
    B(frame, lo, hi, 0, 0.1, BAND[0], BAND[1])
    for (const c of cols) B(frame, c - COL_W / 2, c + COL_W / 2, 0, COL_D, 0, Z_SOFFIT, [5])
    // Each column ends in a bracket carried out to the fascia (Post St side 1).
    if (D) for (const c of cols) B(frame, c - COL_W / 2 + 0.1, c + COL_W / 2 - 0.1, COL_D, 0.6, Z_SOFFIT - 0.7, Z_SOFFIT, [5])
    for (let i = 0; i < cols.length - 1; i++) {
      const s0 = Math.min(cols[i], cols[i + 1]) + COL_W / 2 + 0.5, s1 = Math.max(cols[i], cols[i + 1]) - COL_W / 2 - 0.5
      const gz = Math.max(g(s0), g(s1))
      if (D) {
        // Precast panels, three to a bay, standing 3 cm proud with 8 cm
        // joints (Post St side 1): relief only, in the wall's own colour.
        const p0 = Math.min(cols[i], cols[i + 1]) + COL_W / 2, p1 = Math.max(cols[i], cols[i + 1]) - COL_W / 2
        const w = (p1 - p0) / 3
        for (let k = 0; k < 3; k++) {
          const a = p0 + k * w + 0.04, b = p0 + (k + 1) * w - 0.04
          B(panel, a, b, 0, 0.03, BAND[1] + 0.04, Z_SOFFIT - 0.04, [5])
          if (!shops.includes(i)) B(panel, a, b, 0, 0.03, Math.max(0, gz - 0.5), BAND[0] - 0.04)
        }
      }
      if (shops.includes(i)) {
        B(win, s0, s1, 0, 0.05, Math.max(0, gz - 0.5), Math.min(BAND[0], gz + 3.1))
        if (D && doors.includes(i)) {
          // A shop door in the middle light.
          const m = (s0 + s1) / 2
          B(door, m - 0.9, m + 0.9, 0.05, 0.08, Math.max(0, gz - 0.5), gz + 2.3)
        }
        if (D) {
          // Aluminium framing: a transom and two mullions per shopfront.
          B(frame, s0, s1, 0.05, 0.09, gz + 2.35, gz + 2.45)
          for (const k of [1, 2]) { const m = s0 + ((s1 - s0) * k) / 3; B(frame, m - 0.05, m + 0.05, 0.05, 0.09, Math.max(0, gz - 0.5), Math.min(BAND[0], gz + 3.1)) }
        }
      }
    }
  }

  // Post St (north). Columns every 6.83 m from the outline's west corner.
  const postCols = Array.from({ length: 11 }, (_, i) => X_W + i * BAY)
  front('x', Y_N, 1, postCols.slice(0, 5), [2, 3], [3])
  front('x', Y_N, 1, postCols.slice(7), [0, 1, 2], [0, 2])

  // The recessed entrance bays: free columns at the old wall line, glazing
  // set back 2 m under the deep soffit.
  const recCols = postCols.slice(4, 8)
  for (const c of recCols) box(frame, c - 0.35, c + 0.35, Y_N - 0.35, Y_N + 0.35, 0, Z_SOFFIT, [4, 5])
  {
    const y = Y_REC
    box(frame, REC[0], REC[1], y, y + 0.1, BAND[0], BAND[1], [2, 4])
    box(frame, REC[0], REC[1], y, y + 0.1, BAND[1] + 3.0, Z_SOFFIT, [2, 4, 5]) // head band
    for (let i = 0; i < 3; i++) {
      const s0 = recCols[i] + 0.15, s1 = recCols[i + 1] - 0.15
      const gz = ground((s0 + s1) / 2, y)
      if (i === 1) {
        // 1825A: two pairs of doors under the sign box.
        const d0 = s0 + 1.6, d1 = s1 - 1.6
        box(door, d0, d1, y, y + 0.06, Math.max(0, gz - 0.5), gz + 2.4, [2, 4])
        box(win, s0, d0, y, y + 0.05, Math.max(0, gz - 0.5), BAND[0], [2, 4])
        box(win, d1, s1, y, y + 0.05, Math.max(0, gz - 0.5), BAND[0], [2, 4])
        box(win, d0, d1, y, y + 0.05, gz + 2.4, BAND[0], [2, 4])
        if (D) for (const m of [d0, (d0 + d1) / 2, d1]) box(frame, m - 0.06, m + 0.06, y + 0.05, y + 0.1, Math.max(0, gz - 0.5), BAND[0], [2, 4])
        // The sign: a white box standing proud over the band.
        box(panel, s0 + 0.3, s1 - 0.3, y + 0.1, y + 0.45, BAND[0] - 0.25, BAND[1] + 0.25, [2, 4])
        if (D) box(frame, s0 + 0.3, s1 - 0.3, y + 0.1, y + 0.45, BAND[0] - 0.33, BAND[0] - 0.25, [2, 5])
      } else {
        box(win, s0, s1, y, y + 0.05, Math.max(0, gz - 0.5), BAND[0], [2, 4])
      }
      box(win, s0, s1, y, y + 0.05, BAND[1], BAND[1] + 3.0, [2, 4])
      if (D) {
        // Mullions of the upper glazing: three lights and a low transom.
        for (const k of [1, 2]) { const m = s0 + ((s1 - s0) * k) / 3; box(frame, m - 0.05, m + 0.05, y + 0.05, y + 0.09, BAND[1], BAND[1] + 3.0, [2, 4]) }
        box(frame, s0, s1, y + 0.05, y + 0.09, BAND[1] + 0.55, BAND[1] + 0.63, [2, 4])
        if (i !== 1) for (const k of [1, 2]) { const m = s0 + ((s1 - s0) * k) / 3; box(frame, m - 0.05, m + 0.05, y + 0.05, y + 0.09, Math.max(0, gz - 0.5), BAND[0], [2, 4]) }
      }
    }
  }

  // Webster St (east): 7 bays; the bridge lands over the middle ones.
  const eCols = Array.from({ length: 8 }, (_, i) => Y_S + 0.3 + (i * (Y_N - Y_S - 0.6)) / 7)
  front('y', X_E, 1, eCols, [0, 1, 4, 5, 6], [1, 5])
  {
    // The bridge landing: a dark portal round a glazed panel, filling the
    // wall to the outline line (x 33.2) where the deck abuts it.
    const { y0, y1, z0, z1 } = BRIDGE, x0 = X_E + COL_D, x1 = 33.2, t = 0.5
    box(frame, X_E, x1, y0 - t, y0, z0, z1, [0, 4, 5])
    box(frame, X_E, x1, y1, y1 + t, z0, z1, [0, 4, 5])
    box(frame, X_E, x1, y0, y1, z0 - t, z0, [0])
    box(win, X_E, x0 - 0.15, y0, y1, z0, z1, [0, 2, 3, 4, 5])
    if (D) for (let k = 1; k < 6; k++) { const m = y0 + ((y1 - y0) * k) / 6; box(frame, x0 - 0.15, x0 - 0.05, m - 0.06, m + 0.06, z0, z1, [0, 4, 5]) }
  }

  // Geary side (south): 9 bays, a few shopfronts at the east end.
  const sCols = Array.from({ length: 10 }, (_, i) => X_E - 0.3 - (i * (X_E - 0.3 + 31.4)) / 9)
  front('x', Y_S, -1, sCols, [0, 1, 2], [1])

  // Roof monitor over the mall street: cream walls, a clerestory band, a
  // thin dark coping, glass ridges and the plant on top.
  {
    const [x0, x1, y0, y1] = MON
    box(panel, x0, x1, y0, y1, Z_ROOF, 11.6, [4, 5])
    box(win, x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05, 11.6, 12.5, [4, 5])
    box(frame, x0 - 0.15, x1 + 0.15, y0 - 0.15, y1 + 0.15, 12.5, Z_MON, [], roof)
    if (D) {
      // Clerestory mullions every 3 m.
      for (let x = x0 + 3; x < x1 - 1; x += 3) for (const y of [y0, y1]) box(frame, x - 0.08, x + 0.08, y - 0.04, y + 0.04, 11.6, 12.5, [4, 5])
      for (let y = y0 + 3; y < y1 - 1; y += 3) for (const x of [x0, x1]) box(frame, x - 0.04, x + 0.04, y - 0.08, y + 0.08, 11.6, 12.5, [4, 5])
    }
    for (const x of [-6, 0, 5.5, 11]) ridge(glass, x, 1.3, y0 + 0.6, y1 - 0.6, Z_MON, Z_RIDGE)
    box(roof, 12, 15, 0, 2.2, Z_MON, 14.3, [4])
    box(roof, -10, -7, -6.2, -3.8, Z_MON, 14.3, [4])
  }
  if (D) {
    const units: [number, number, number, number, number][] = [
      [-26, -18, 19.4, 20.6, 12.1], [21.8, 24.6, 9, 11.2, 13.0], [21.8, 24.6, -1.2, 1, 13.0], [21.8, 24.6, -13, -9.2, 13.0],
      [-17.6, -16, -3, -1, 13.1], [3.2, 4.8, 13.4, 15, 13.1], [-28.8, -27.8, -17.5, -1.5, 12.1], [-15, -13.6, -8, 7, 12.5],
      [16.6, 17.8, 17.2, 18.6, 12.5], [-22.6, -21.4, 17.6, 18.8, 12.0], [-35.0, -33.8, 13.5, 18.5, 12.3],
    ]
    for (const [x0, x1, y0, y1, z] of units) box(roof, x0, x1, y0, y1, Z_ROOF, z, [4])
    // Roof edge upstand, 0.15 m, as the lidar's 16.4-16.5 m rim shows.
    for (let i = 0; i < ROOF.length; i++) {
      const [ax, ay] = ROOF[i], [bx, by] = ROOF[(i + 1) % ROOF.length]
      const [x0, x1] = [Math.min(ax, bx), Math.max(ax, bx)], [y0, y1] = [Math.min(ay, by), Math.max(ay, by)]
      const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy), nx = dy / l, ny = -dx / l
      // Inset 0.2 m from the edge, toward the inside (-n).
      const bx0 = nx !== 0 ? (nx > 0 ? x1 - 0.2 : x0) : x0, bx1 = nx !== 0 ? (nx > 0 ? x1 : x0 + 0.2) : x1
      const by0 = ny !== 0 ? (ny > 0 ? y1 - 0.2 : y0) : y0, by1 = ny !== 0 ? (ny > 0 ? y1 : y0 + 0.2) : y1
      box(frame, bx0, bx1, by0, by1, Z_ROOF, Z_ROOF + 0.15, [4])
    }
  }

  return [
    { part: panel, material: finish('panel', 0xe6e0d2) },
    { part: frame, material: finish('frame', 0x34373b) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: glass, material: PALETTE.glass },
    { part: door, material: PALETTE.entrance },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 351, elevation: 0, height: 14.3, osm: 'way/148481438' }
  for (const [D, file, maxTri, maxBytes] of [[false, 'sf-kinokuniya-building.glb', 5000, 250_000], [true, 'sf-kinokuniya-building.detail.glb', 40_000, 1_500_000]] as const) {
    const parts = build(D)
    const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
    const glb = writeGlb('Kinokuniya Building', parts, { license: 'CC0-1.0', ...extras })
    if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: over budget: ${tris} triangles, ${glb.length} bytes`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes; ` + parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', '))
  }
}
