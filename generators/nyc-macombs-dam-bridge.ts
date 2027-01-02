/**
 * Macombs Dam Bridge (1895, as the Central Bridge; Alfred P. Boller, engineer) -
 * procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-macombs-dam-bridge.ts
 *
 * The whole of its OSM outline as one placement: the swing span on its island, the two
 * rest piers with their red-roofed houses, and the Bronx approach as far as the first
 * ramps: two spans of lattice trusses and the camelback span over the railway. Closed
 * to the river, as it nearly always is.
 *
 * The 155th Street Viaduct (way/1256787086) is not part of it and stays with the map. It
 * meets the bridge at the Manhattan rest pier, but OSM gives it an outline and a name of
 * its own, and the two outlines share only the pier's edge. It was a structure of its
 * own too: another contract and another department, opened in October 1893, eighteen
 * months before the bridge (HAER NY-269; the city landmarked them together in 1992). It is
 * 500 m of plain columns and girders climbing Coogan's Bluff at an angle to the bridge.
 * If it is ever wanted it should be a model with its own id, like the approaches of the
 * Triborough and Hell Gate bridges; nothing here would have to change.
 *
 * What makes it itself: the pair of open towers over the pivot with four spiked finials;
 * top chords that hang from them like a tent; the tender's cab slung between the towers;
 * long struts leaning in to the towers' feet; cream paint; the four stone houses with
 * steep red tiled roofs; the camelback; the grassy island.
 *
 * Frame: x across (+x south), y along it towards the Bronx, z up, metres; origin over the
 * pivot, on the water. Bearing 84.09, the line of both top chords in the lidar, in the
 * map's own mercator frame (src/roadways.ts, planFrame). OSM's outline, road and piers lie
 * about 1.1 m north of the lidar's; the model follows the lidar.
 *
 * Heights: z = NAVD88 + 1.13 (`nav`), the river as the map lays it. The map owns the road,
 * the model the footways' surfaces. Roadway built to (NAVD88, lidar): `road`, 11.06 at
 * midspan, 11.07 at both rest piers, 10.27 at the last pier. Feet on land run down to the
 * map's terrain (`land`).
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): both spans' top
 * chords at every panel point; the trusses, 6.7 and 6.95 m either side; the towers, 28.6,
 * and finials, 32.1; struts, 19.2 and 15.9; the cab; deck edges and screens; the houses'
 * plans and tips; the lamp posts at 77.6 and 90; the island's height.
 * From the drawings (Historic American Engineering Record NY-269, sheets 73 and 74,
 * public domain, https://www.loc.gov/item/ny1732/): how both trusses are framed; the piers of
 * the Bronx approach, 100.437, 99.687 and 221.876 ft apart; the piers' and arch's shape (pier IV's
 * plinth 2.92 m along the bridge and pier V's 3.7, scaled from the sheet); the
 * lattice trusses and their rising end. Published
 * (https://en.wikipedia.org/wiki/Macombs_Dam_Bridge): opened 1 May 1895, span 408 or 415 ft
 * (124 m between rest piers here), drum 44 ft across, 40 ft roadway, 25 ft clearance.
 * Scaled from photos: members, the houses' stages, the drum's height, fascias, the crests.
 * From OSM: the island's plan. Estimated: what is under the deck.
 *
 * OSM: outline way/395345273; piers way/1016651856 to 1016651861.
 *
 * Night: no open photo shows it lit. Its lamps are lit; nothing is floodlit.
 *
 * Two service ways of OSM run close by piers IV and V. The parking aisle way/255480851 turns through
 * pier IV's corner, though the lot is open for 6 m beyond it, to the wall at y = 102; way/578652354, the
 * railway's track, is drawn 0.7 m from pier V, where 3 m lie open between the pier and the ballast.
 * The piers stand where the drawing puts them, and are left.
 *
 * The houses' and the cab's windows are drawn dark, to keep to seven materials.
 *
 * Left out: the traffic gates and signals, signs, conduits, the scrollwork of the cast
 * railing (a plinth, rails and posts), the chain-link itself. Doubts: the cab's stair, seen
 * only in part; the arch through the Manhattan rest pier is the Bronx one's repeated; the
 * lattice's panels are evened out to twelve a span. The grass is drawn because the island is
 * made ground standing in the river that the terrain leaves out.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence, seen from the title's own page:
 * - "Elevation of swing span at pivot pier, looking north - Macombs Dam Bridge, Spanning
 *   Harlem River Between 155th Street Viaduct, Jerome Avenue, and East 162nd Street,
 *   Bronx, Bronx HAER NY,31-NEYO,175-31.tif", Weinstein, Gerald, Public domain: the
 *   towers and drum square on, 1994;
 * - "Elevation of swing span pivot pier - Macombs Dam Bridge, Spanning Harlem River
 *   Between 155th Street Viaduct, Jerome Avenue, and East 162nd Street, Bronx, Bronx
 *   County, NY HAER NY,31-NEYO,175-38.tif", Weinstein, Gerald, Public domain: the drum;
 * - "Detail of finial on swing span - Macombs Dam Bridge, Spanning Harlem River Between
 *   155th Street Viaduct, Jerome Avenue, and East 162nd Street, Bronx, Bronx County, NY
 *   HAER NY,31-NEYO,175-37.tif", Weinstein, Gerald, Public domain: a finial;
 * - "Elevation view of deck trusses at pier 38 - Macombs Dam Bridge, Spanning Harlem
 *   River Between 155th Street Viaduct, Jerome Avenue, and East 162nd Street, Bronx,
 *   Bronx County, NY HAER NY,31-NEYO,175-56.tif", Weinstein, Gerald, Public domain: the
 *   lattice trusses and piers;
 * - "Macombs Dam Bridge 20160917-jag9889.jpg", Jag9889, CC BY-SA 4.0: the south flank;
 * - "Macombs Dam Bridge from Harlem River Drive walkway.jpg", Beyond My Ken, CC BY-SA
 *   4.0: the south flank from Manhattan;
 * - "Macombs Dam Bridge NY1.jpg", Acroterion, CC BY-SA 4.0: both spans from the south;
 * - "Macombs Dam Bridge tower New York NY1.jpg", Acroterion, CC BY-SA 4.0: a Bronx house
 *   and pier;
 * - "Macombs Dam Bridge pier from Harlem River Drive walkway.jpg", Beyond My Ken, CC BY-
 *   SA 4.0: a Manhattan house;
 * - "Macombs Dam bridge Bx entry jeh.jpg", Jim.henderson, CC0: the camelback's portal;
 * - "Macombs Dam Bridge March 2026 003.jpg", Kidfly182, CC BY 4.0: the footway's screen;
 * - "Macombs Dam Bridge March 2026 010.jpg", Kidfly182, CC BY 4.0: the swing span's
 *   portal and crest;
 * - "Macombs Dam Bridge 2007 jeh.jpg", Jim.henderson, CC BY-SA 3.0: from the south.
 * No look-only source was used.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { beam, countParts } from './nyc-manhattan-bridge'
import { bead, piecewise, stations, strip } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { footed, member, newKit, type Kit } from './nyc-roosevelt-island-bridge'
import { crossBeams, DOWN, drum, fender, floor, footway, hip, LANTERN, lattice, panes, rail, rib, straightWay, UP, type P2 } from './nyc-madison-avenue-bridge'

// ---- Measured, and from the drawings -------------------------------------------------------------------------

const NAV = 1.13, nav = (h: number) => h + NAV
const road = piecewise(([[-66, 11.08], [-48, 11.07], [0, 11.06], [64, 11.07], [83, 11.05], [103, 10.98], [123, 10.9], [143, 10.73], [162, 10.52], [182, 10.27], [193, 10.25]] as P2[]).map(([y, z]) => [y, nav(z)]))
const way = straightWay(road)
/** The map's ground beyond the river, NAVD88. */
const land = (_: number, y: number) => Math.max(0, nav(piecewise([[70, -1.13], [76, -0.1], [82, 1.4], [100, 1.5], [124, 1.6], [138, 2.1], [160, 2.2], [174, 3.6], [195, 4]])(y)))

const TX = 6.7                                    // the swing span's trusses either side of the middle
/** Panel points of the top chord from the tower out: y, height of the chord's top. */
const TOP: P2[] = ([[4.1, 28.6], [10.6, 24.85], [17.2, 22.3], [23.7, 20.7], [30.3, 19.4], [36.8, 18.33], [43.3, 17.6], [49.8, 17.2], [55.9, 17.1]] as P2[]).map(([y, z]) => [y, nav(z)])
const FOOT = 61.2, LOW = nav(9.1), END = 60.9, WIDE = 10.45
/** Pier centres on the Bronx side: the drawing's 100.437, 99.687 and 221.876 ft from the rest pier. */
const REST = 63.2, IV = 93.8, V = 124.2, VI = 191.4
const CX = 6.95, CWIDE = 9.25
/** The camelback span's top chord. */
const CAMEL: P2[] = ([[131.7, 17.2], [139.1, 19.6], [146.6, 21.05], [154, 21.65], [161.5, 21.5], [168.9, 20.55], [176.4, 19.05], [183.8, 16.9]] as P2[]).map(([y, z]) => [y, nav(z)])

// ---- The swing span -----------------------------------------------------------------------------------------

/** The curved knee between a post and a strut: a quarter turn of radius r under (x, y, z), towards the middle of the bridge. */
function knee(k: Kit, x: number, y: number, z: number, r: number, w = 0.3) {
  const d = -Math.sign(x), n = k.detail ? 5 : 2, at = (t: number): V3 => { const a = (t * Math.PI) / 2; return [x + d * (0.2 + r * (1 - Math.cos(a))), y, z - r * (1 - Math.sin(a))] }
  for (let i = 0; i < n; i++) strip(k.steel, at(i / n), at((i + 1) / n), w, [0, 1, 0])
}

/** A gabled portal in the plane y = Y, tipped with the end posts: z at the corners and in the middle, with its arch's knees. */
function portal(k: Kit, x: number, y: number, z: number, out: number, crest: boolean) {
  const face: V3 = [0, out, 0], up = k.detail ? UP : face, lo = z - 1.45, y1 = y + out * 0.95, peak = z + 0.55
  for (const e of [-1, 1]) {
    member(k, k.steel, [e * x, y, z], [0, y, peak], 0.36, up, 0.36)
    lattice(k.steel, [e * x, y, z], [0, y, peak], [e * x, y1, lo], [0, y1, lo + 0.25], k.detail ? 6 : 3, k.detail ? 0.16 : 0.24, face)
    member(k, k.steel, [e * x, y1, lo], [0, y1, lo + 0.25], 0.42, up, 0.36)
    knee(k, e * x, y1, lo, 1.9, 0.42)
  }
  if (!crest) return
  // The name plate and its crest.
  block(k.shade, 0, y + out * 0.25, peak - 0.7, peak + 0.4, 0.95, 0.1, 0.95, 0.1, [1, 0], { bottom: true })
  block(k.shade, 0, y + out * 0.25, peak + 0.4, peak + 1.25, 0.5, 0.1, 0.15, 0.08)
}

/** One finial: a tapering latticed spike between curled leaves. */
function finial(k: Kit, x: number, y: number) {
  const z = TOP[0][1]
  block(k.steel, x, y, z - 0.1, z + 0.45, 0.42, 0.42, 0.36, 0.36)
  block(k.steel, x, y, z + 0.45, z + 2.55, 0.3, 0.3, 0.13, 0.13, [1, 0], { top: false })
  block(k.steel, x, y, z + 2.55, z + 3.5, 0.1, 0.1, 0.02, 0.02)
  // The leaves: four round the foot and four round the tip.
  for (const [h, r, w] of k.detail ? [[0.35, 0.75, 0.3], [2.6, 0.46, 0.2]] : [[0.35, 0.7, 0.4], [2.6, 0.45, 0.28]]) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const at = (o: number, u: number): V3 => [x + dx * o, y + dy * o, z + h + u], n: V3 = [dy, dx, 0]
    strip(k.steel, at(0.15, -0.1), at(r * 0.75, 0.3), w, n)
    if (k.detail) { strip(k.steel, at(r * 0.75, 0.3), at(r, 0.1), w * 0.8, n); strip(k.steel, at(r, 0.1), at(r * 0.85, -0.12), w * 0.6, n) }
  }
}

function span(k: Kit) {
  const side: V3 = [1, 0, 0], c = 0.54, H = nav(19.2)
  for (const x of [-TX, TX]) {
    const top = (i: number, s: number): V3 => [x, s * TOP[i][0], TOP[i][1] - c / 2], bot = (i: number, s: number): V3 => [x, s * TOP[i][0], LOW]
    const web = (a: V3, b: V3, w: number) => member(k, k.steel, a, b, w * 0.88, side, w * 0.8)
    beam(k.steel, top(0, -1), top(0, 1), c, c, side)
    for (const s of [-1, 1]) {
      // The tower's column.
      if (k.detail) {
        for (const [dx, dy] of [[-0.42, -0.32], [0.42, -0.32], [-0.42, 0.32], [0.42, 0.32]]) beam(k.steel, [x + dx, s * 4.1 + dy, LOW], [x + dx, s * 4.1 + dy, TOP[0][1]], 0.24, 0.24)
        for (const d of [-0.42, 0.42]) lattice(k.steel, [x + d, s * 4.1 - 0.32, LOW + 1.5], [x + d, s * 4.1 - 0.32, TOP[0][1]], [x + d, s * 4.1 + 0.32, LOW + 1.5], [x + d, s * 4.1 + 0.32, TOP[0][1]], 18, 0.12, side)
        for (const d of [-0.32, 0.32]) lattice(k.steel, [x - 0.42, s * 4.1 + d, LOW + 1.5], [x - 0.42, s * 4.1 + d, TOP[0][1]], [x + 0.42, s * 4.1 + d, LOW + 1.5], [x + 0.42, s * 4.1 + d, TOP[0][1]], 16, 0.12, [0, 1, 0])
      } else beam(k.steel, [x, s * 4.1, LOW], [x, s * 4.1, TOP[0][1]], 0.75, 0.95, side)
      const last = TOP.length - 1
      for (let i = 0; i < last; i++) beam(k.steel, top(i, s), top(i + 1, s), c * (i < 2 ? 0.85 : 1), c, side)
      for (let i = 1; i <= last; i++) web(top(i, s), bot(i, s), i === 1 ? 0.34 : 0.45)
      const mid = (a: V3, b: V3): V3 => [x, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
      // The broad strut from the tower's foot, and the long tie the other way, each with its half-panel leg.
      beam(k.steel, top(2, s), [x, s * 4.3, LOW + 0.2], 0.85, c, side)
      web(mid(top(2, s), bot(0, s)), bot(2, s), 0.42)
      web(top(2, s), bot(4, s), 0.5); web(mid(top(2, s), bot(4, s)), bot(2, s), 0.36)
      for (let i = 4; i < last; i++) web(top(i, s), bot(i + 1, s), 0.42)
      beam(k.steel, top(last, s), [x, s * FOOT, LOW + 0.3], 0.75, c, side)
      finial(k, x, s * 4.1)
      if (k.detail) for (let i = 0; i <= last; i++) { const p = top(i, s), e = Math.sign(x) * 0.36, r = 0.42; poly(k.steel, Array.from({ length: 8 }, (_, j) => [x + e, p[1] + r * Math.cos((j * Math.PI) / 4), p[2] + 0.1 + r * Math.sin((j * Math.PI) / 4)] as V3), [x, 0, 0]) }
    }
    // The tower's flank: two crossed panels and the latticed strut between them.
    for (const [z0, z1] of [[LOW + 1, H - 1], [H + 0.2, TOP[0][1] - 0.5]]) for (const s of [-1, 1]) member(k, k.steel, [x, -s * 3.9, z0], [x, s * 3.9, z1], 0.26, side, 0.2)
    for (const z of [H - 1, H]) member(k, k.steel, [x, -4, z], [x, 4, z], 0.24, side, 0.3)
    lattice(k.steel, [x, -3.8, H - 1], [x, 3.8, H - 1], [x, -3.8, H], [x, 3.8, H], k.detail ? 6 : 4, 0.2, side)
    // The bottom chord, a line of its own under the deck.
    beam(k.steel, [x, -FOOT, LOW], [x, FOOT, LOW], 0.6, 0.55, side)
  }
  // Across the bridge: the towers' frames.
  for (const s of [-1, 1]) {
    const y = s * 4.1, up = k.detail ? UP : ([0, 1, 0] as V3)
    for (const z of [TOP[0][1] - 0.25, TOP[0][1] - 1.35, H, H - 1.1]) member(k, k.steel, [-TX, y, z], [TX, y, z], 0.32, up, 0.3)
    lattice(k.steel, [-TX, y, TOP[0][1] - 1.35], [TX, y, TOP[0][1] - 1.35], [-TX, y, TOP[0][1] - 0.25], [TX, y, TOP[0][1] - 0.25], k.detail ? 9 : 4, 0.2, [0, 1, 0])
    lattice(k.steel, [-TX, y, H - 1.1], [TX, y, H - 1.1], [-TX, y, H], [TX, y, H], k.detail ? 9 : 4, 0.2, [0, 1, 0])
    for (const e of [-1, 1]) {
      member(k, k.steel, [e * TX, y, TOP[0][1] - 1.4], [0, y, H], 0.24, [0, 1, 0], 0.18); member(k, k.steel, [0, y, TOP[0][1] - 1.4], [e * TX, y, H], 0.24, [0, 1, 0], 0.18)
      knee(k, e * TX, y, H - 1.1, 2.2, 0.36)
    }
    // Sway frames over the road at the outer panel points, and the top laterals.
    TOP.forEach(([Y, z], i) => {
      if (!i) return
      const yy = s * Y, t = z - 0.3, lo = nav(15.85), last = i === TOP.length - 1
      if (last) { portal(k, TX, yy, z - 0.15, s, true); return }
      member(k, k.steel, [-TX, yy, t], [TX, yy, t], 0.34, UP, 0.34)
      if (i > 1) {
        member(k, k.steel, [-TX, yy, lo], [TX, yy, lo], 0.34, up, 0.3)
        for (const e of [-1, 1]) if (k.detail || i % 2 === 0) knee(k, e * TX, yy, lo, 1.5)
        if (k.detail || i === 2 || i === 4) lattice(k.steel, [-TX, yy, lo], [TX, yy, lo], [-TX, yy, t], [TX, yy, t], Math.max(2, Math.round((13.4 / Math.max(1.2, t - lo)) * 0.8)), 0.2, [0, 1, 0])
      } else if (k.detail) lattice(k.steel, [-TX, yy, t - 0.75], [TX, yy, t - 0.75], [-TX, yy, t], [TX, yy, t], 11, 0.16, [0, 1, 0])
    })
    for (let i = 0; i < TOP.length - 1; i++) {
      const [a, b] = [TOP[i], TOP[i + 1]]
      for (const e of k.detail ? [-1, 1] : [i % 2 ? 1 : -1]) strip(k.steel, [e * TX, s * a[0], a[1] - 0.3], [-e * TX, s * b[0], b[1] - 0.3], k.detail ? 0.16 : 0.24, UP)
    }
  }
  deck(k)
  cab(k)
}

function deck(k: Kit) {
  const ys = stations(-END, END, k.detail ? 6.6 : 15.2)
  floor(k, way, ys, -TX, TX, k.detail ? [-5, -2.5, 0, 2.5, 5] : [-3, 3], 1.7)
  for (const e of [-1, 1]) {
    rib(k.shade, way, ys, [e * 6.35, -0.1], [e * 6.35, -1.8], [e, 0])
    rib(k.steel, way, ys, [e * 6.1, -0.1], [e * 6.25, 0.8], [-e, 0]); rib(k.steel, way, ys, [e * 6.25, 0.8], [e * 6.6, 0.8], [0, 1])
    footway(k, way, ys, e * 7.1, e * WIDE, 0.05, k.steel, 0.62)
    fence(k, -END, END, e * (WIDE - 0.1))
    // Brackets carrying the footway off the trusses.
    for (const y of stations(-59, 59, k.detail ? 6.55 : 13.1)) for (const d of k.detail ? [-0.12, 0.12] : [0]) poly(k.shade, [[6.8, -0.4], [WIDE - 0.2, -0.4], [WIDE - 0.2, -0.75], [6.8, -2]].map(([o, z]) => way.q(y + d, e * o, z)), [0, d || 1, 0])
  }
  crossBeams(k.shade, way, stations(-59, 59, k.detail ? 6.55 : 13.1), -TX, TX, -0.85, -2.2, 0.4)
}

/** The cast railing along the footway and the tall screen behind it, which bends in at the top. */
function fence(k: Kit, y0: number, y1: number, o: number) {
  rail(k, k.steel, way, y0, y1, o, { base: 0.05, h: 1.15, screen: 2.75, post: 3 })
  const ys = stations(y0, y1, k.detail ? 9 : 20), e = Math.sign(o)
  if (k.detail) { rib(k.steel, way, ys, [o, 0.05], [o, 0.33], [e, 0]); rib(k.steel, way, ys, [o, 1.85], [o, 2.02], [e, 0]) } else rib(k.steel, way, ys, [o, 1.9], [o, 2.15], [e, 0])
}

/** The bridge tender's cab, hung between the towers over the road, and its stair. */
function cab(k: Kit) {
  const z = nav(19.25), ring = (x: number, y0: number, y1: number, h: number): V3[] => [[-x, y0, h], [x, y0, h], [x, y1, h], [-x, y1, h]]
  solid(k.steel, ring(4.6, -3.7, 3.7, z - 0.35), ring(4.6, -3.7, 3.7, z))
  for (const e of [-1, 1]) for (const y of [-3.4, 3.4]) member(k, k.steel, [e * 4.6, y, z - 0.2], [e * TX, y, z - 0.2], 0.35, k.detail ? UP : [0, 1, 0], 0.3)
  solid(k.steel, ring(2.1, -1.5, 1.7, z), ring(2.1, -1.5, 1.7, nav(22)), [false, false])
  hip(k.steel, 0, 0.1, nav(22), nav(22.75), 2.4, 1.95, 1)
  const glass = k.shade
  for (const [y, d] of [[-1.54, -1], [1.74, 1]]) for (const [a, b] of k.detail ? [[-1.8, -0.7], [-0.5, 0.5], [0.7, 1.8]] : [[-1.7, 1.7]]) poly(glass, [[a, y, nav(20.4)], [b, y, nav(20.4)], [b, y, nav(21.7)], [a, y, nav(21.7)]], [0, d, 0])
  for (const e of [-1, 1]) for (const [a, b] of k.detail ? [[-1.25, -0.05], [0.25, 1.45]] : [[-1.2, 1.4]]) poly(glass, [[e * 2.14, a, nav(20.4)], [e * 2.14, b, nav(20.4)], [e * 2.14, b, nav(21.7)], [e * 2.14, a, nav(21.7)]], [e, 0, 0])
  if (!k.detail) return
  for (const h of [0.55, 1.1]) { for (const y of [-3.65, 3.65]) strip(k.steel, [-4.6, y, z + h], [4.6, y, z + h], 0.12, [0, 1, 0]); for (const x of [-4.55, 4.55]) strip(k.steel, [x, -3.65, z + h], [x, 3.65, z + h], 0.12, [1, 0, 0]) }
  for (const y of [-3.65, 3.65]) for (const x of stations(-4.6, 4.6, 1.55)) strip(k.steel, [x, y, z], [x, y, z + 1.1], 0.12, [0, 1, 0])
  // The stair down to the south footway, against the truss.
  poly(k.steel, [[4.7, -2.9, z], [5.9, -2.9, z], [5.9, 2.9, nav(15.3)], [4.7, 2.9, nav(15.3)]], UP)
  for (const x of [4.7, 5.9]) for (const h of [-0.1, 1]) strip(k.steel, [x, -2.9, z + h], [x, 2.9, nav(15.3) + h], h < 0 ? 0.35 : 0.12, [1, 0, 0])
  solid(k.steel, [[4.7, 2.7, nav(15.1)], [8.6, 2.7, nav(15.1)], [8.6, 3.7, nav(15.1)], [4.7, 3.7, nav(15.1)]], [[4.7, 2.7, nav(15.3)], [8.6, 2.7, nav(15.3)], [8.6, 3.7, nav(15.3)], [4.7, 3.7, nav(15.3)]])
  poly(k.steel, [[7.5, 2.7, nav(15.3)], [8.5, 2.7, nav(15.3)], [8.5, -2.6, nav(11.15)], [7.5, -2.6, nav(11.15)]], UP)
  for (const x of [7.5, 8.5]) for (const h of [-0.1, 1]) strip(k.steel, [x, 2.7, nav(15.3) + h], [x, -2.6, nav(11.15) + h], h < 0 ? 0.35 : 0.12, [1, 0, 0])
  // Lamps on the towers, and one on a mast over them.
  for (const s of [-1, 1]) for (const e of [-1, 1]) bead(k.lamp, [e * 5.9, s * 12, nav(16.6)], 0.28)
  beam(k.steel, [0, 4.1, TOP[0][1] - 0.3], [0, 4.1, TOP[0][1] + 1], 0.12, 0.12); bead(k.lamp, [0, 4.1, TOP[0][1] + 1.1], 0.22)
}

// ---- Piers ------------------------------------------------------------------------------------------------------

function pivot(k: Kit, grass: Part) {
  const n = k.detail ? 32 : 16
  drum(k.stone, 7.5, 7.3, nav(1.9), nav(2.45), n, [false, true])
  drum(k.shade, 6.45, 6.45, nav(2.45), nav(3), n, [false, false])
  drum(k.steel, 6.7, 6.7, nav(3), nav(4.55), n, [true, true])
  drum(k.shade, 5.6, 5.6, nav(4.55), nav(6), n, [false, false])
  // Four plated boxes over the drum, under the towers, and the beams between them.
  for (const x of [-1, 1]) for (const y of [-1, 1]) { block(k.steel, x * 4.9, y * 3.7, nav(5.9), nav(8.3), 2.1, 1.75, 2.1, 1.75, [1, 0], { bottom: true }); block(k.shade, x * 4.6, y * 3.3, nav(4.55), nav(5.9), 0.5, 0.5, 0.5, 0.5, [1, 0], { top: false }) }
  for (const y of [-3.7, 3.7]) block(k.shade, 0, y, nav(6.2), nav(8.3), 3, 0.7, 3, 0.7, [1, 0], { bottom: true })
  for (const x of [-4.9, 4.9]) block(k.shade, x, 0, nav(6.8), nav(8.3), 0.7, 2.1, 0.7, 2.1, [1, 0], { bottom: true })
  if (k.detail) {
    for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16, c = Math.cos(a), s = Math.sin(a); strip(k.shade, [6.76 * c, 6.76 * s, nav(3.05)], [6.76 * c, 6.76 * s, nav(4.5)], 0.18, [c, s, 0]) }
    // The rollers under the drum.
    for (let i = 0; i < 40; i++) { const a = (i * Math.PI) / 20, c = Math.cos(a), s = Math.sin(a), at = (u: number, v: number): V3 => [6.62 * c - s * u, 6.62 * s + c * u, nav(2.73) + v]; poly(k.steel, Array.from({ length: 6 }, (_, j) => at(0.26 * Math.cos((j * Math.PI) / 3), 0.26 * Math.sin((j * Math.PI) / 3))), [c, s, 0]) }
    // The stair up to the machinery.
    poly(k.steel, [[7.6, -2.6, nav(2.1)], [8.4, -2.6, nav(2.1)], [8.4, 1.2, nav(5.9)], [7.6, 1.2, nav(5.9)]], UP)
    for (const x of [7.6, 8.4]) for (const h of [-0.1, 0.95]) strip(k.steel, [x, -2.6, nav(2.1) + h], [x, 1.2, nav(5.9) + h], h < 0 ? 0.32 : 0.1, [1, 0, 0])
  }
  // The island in the river: a cribwork wall round a strip of grass.
  const ring: P2[] = [[-77.8, -1.9], [-67.2, -12.2], [65.4, -10.6], [76.8, 1.2], [65.9, 11.6], [-66.4, 9.6]]
  fender(k, ring, 0.9, nav(1.95), { rails: false })
  poly(grass, ([[-76, -1.9], [-66.8, -11], [65, -9.5], [75.2, 1.2], [65.5, 10.5], [-66, 8.5]] as P2[]).map(([x, y]) => [x, y, nav(1.85)] as V3), UP)
}

/** One rest pier: two granite blocks joined over an arch, and on each a house of the same stone under a tall tiled roof. */
function rest(k: Kit, s: number) {
  const y = s * REST, cap = nav(6.65), n = k.detail ? 12 : 8, R = 4.6, spring = nav(1.4)
  for (const e of [-1, 1]) {
    const x = e * 9.9
    // The battered block, its plinth and its moulded cap.
    block(k.stone, x, y, 0, nav(2.5), 5.1, 2.85, 5, 2.75, [1, 0], { bottom: true })
    block(k.stone, x, y, 0, cap, 4.92, 2.7, 4.45, 2.2, [1, 0], { top: false })
    block(k.stone, x, y, cap, cap + 0.45, 4.45, 2.2, 4.75, 2.5, [1, 0], { top: false }); block(k.stone, x, y, cap + 0.45, cap + 0.85, 4.75, 2.5, 4.75, 2.5)
    // The wall behind the deck's edge, the house's stem and the house.
    const X = e * 11.85
    block(k.stone, X, y, cap + 0.85, nav(10.75), 1.95, 1.95, 1.72, 1.72)
    block(k.stone, X, y, nav(10.75), nav(11.1), 1.72, 1.72, 1.6, 1.6, [1, 0], { top: false })
    block(k.stone, X, y, nav(11.1), nav(14.05), 1.6, 1.6, 1.55, 1.55, [1, 0], { top: false })
    block(k.stone, X, y, nav(13.8), nav(14.1), 1.7, 1.7, 1.7, 1.7, [1, 0], { bottom: true })
    hip(k.second, X, y, nav(14.1), nav(17.25), 1.95, 1.95)
    drum(k.shade, 0.3, 0.12, nav(17), nav(17.55), 6, [true, false], X, y)
    if (k.detail) { drum(k.shade, 0.42, 0.02, nav(17.55), nav(17.95), 6, [true, false], X, y); bead(k.shade, [X, y, nav(18.1)], 0.14) }
    // Pairs of windows on three sides, a door to the footway.
    const g = k.shade
    for (const [ax, ay, nx, ny] of [[e, 0, 1.62, 0], [0, 1, 0, 1.62], [0, -1, 0, 1.62]]) for (const d of [-0.62, 0.62]) {
      const w = 0.42, c = (t: number, z: number): V3 => (ax ? [X + ax * (nx + 0.01), y + d + t * w, z] : [X + d + t * w, y + ay * (ny + 0.01), z])
      poly(g, [c(-1, nav(11.9)), c(1, nav(11.9)), c(1, nav(13.45)), c(-1, nav(13.45))], [ax, ay, 0])
    }
    if (k.detail) panes(k.shade, X, y, 1.6, 1.6, 0.5, road(y) + 0.1, nav(13.2), [e > 0 ? 'n' : 's'])
  }
  // The arch between them, a wall over a round opening.
  for (const d of [-1, 1]) {
    const yy = y + d * 1.9, arc = Array.from({ length: n + 1 }, (_, i): V3 => { const a = (Math.PI * i) / n; return [-R * Math.cos(a), yy, spring + R * Math.sin(a)] })
    for (let i = 0; i < n; i++) poly(k.stone, [arc[i], arc[i + 1], [arc[i + 1][0], yy, cap + 0.85], [arc[i][0], yy, cap + 0.85]], [0, d, 0])
    if (d < 0) for (let i = 0; i < n; i++) { const [a, b] = [arc[i], arc[i + 1]]; poly(k.stone, [a, b, [b[0], y + 1.9, b[2]], [a[0], y + 1.9, a[2]]], [-(a[0] + b[0]), 0, 2 * spring - a[2] - b[2] - 0.01]) }
    for (const e of [-1, 1]) poly(k.stone, [[e * R, yy, 0], [e * 5.2, yy, 0], [e * 5.2, yy, cap + 0.85], [e * R, yy, cap + 0.85]], [0, d, 0])
  }
  for (const e of [-1, 1]) poly(k.stone, [[e * R, y - 1.9, 0], [e * R, y + 1.9, 0], [e * R, y + 1.9, spring], [e * R, y - 1.9, spring]], [-e, 0, 0])
  poly(k.stone, [[-5.2, y - 1.9, cap + 0.85], [5.2, y - 1.9, cap + 0.85], [5.2, y + 1.9, cap + 0.85], [-5.2, y + 1.9, cap + 0.85]], UP)
  // The back wall that the last girders land against, and the footways past the houses.
  block(k.stone, 0, y + s * 0.4, cap + 0.85, road(y) - 0.5, 10, 0.75)
  const [a, b] = s > 0 ? [END, 65.6] : [-65.5, -END], ys = [a, b]
  floor(k, way, ys, -TX, TX)
  for (const e of [-1, 1]) { footway(k, way, ys, e * 7.1, e * 10.1, 0.05, k.stone, 0.5); rib(k.stone, way, ys, [e * 6.4, -0.1], [e * 6.55, 0.8], [-e, 0]); rib(k.stone, way, ys, [e * 6.55, 0.8], [e * 6.95, 0.8], [0, 1]); rib(k.stone, way, ys, [e * 6.95, 0.8], [e * 7.1, 0], [e, 0]) }
}

/** A pair of battered granite piers under the approach's trusses, on the ground. */
function pair(k: Kit, y: number, hx: number, hy: number, top: number) {
  for (const e of [-1, 1]) {
    const x = e * 6.2, box = (a: number, b: number): P2[] => [[x - a, y - b], [x + a, y - b], [x + a, y + b], [x - a, y + b]], z0 = land(0, y) + 1.1
    footed(k.stone, box(hx + 0.55, hy + 0.53), land, z0)
    poly(k.stone, box(hx + 0.55, hy + 0.53).map(([u, v]) => [u, v, land(u, v)] as V3), DOWN)
    block(k.stone, x, y, land(0, y - 2), top - 0.45, hx + 0.28, hy + 0.27, hx, hy, [1, 0], { top: false })
    block(k.stone, x, y, top - 0.45, top, hx + 0.2, hy + 0.2, hx + 0.2, hy + 0.2, [1, 0], { bottom: true })
  }
}

// ---- The Bronx approach ------------------------------------------------------------------------------------------

function approach(k: Kit) {
  const y0 = 65.6, y1 = 192, ys = stations(y0, y1, k.detail ? 9.7 : 18)
  floor(k, way, ys, -CX, CX, k.detail ? [-4.4, -1.5, 1.5, 4.4] : [-3, 3], 1.3)
  for (const e of [-1, 1]) {
    footway(k, way, ys, e * 7.3, e * CWIDE, 0.05, k.steel, 0.95)
    fence(k, 65.8, y1, e * (CWIDE - 0.1))
    rib(k.stone, way, ys, [e * 6.2, -0.1], [e * 6.35, 0.8], [-e, 0]); rib(k.stone, way, ys, [e * 6.35, 0.8], [e * 6.75, 0.8], [0, 1])
    // The small bays that held lamps: over pier IV's side of the span and before it.
    for (const y of [77.6, 90]) {
      const z = road(y) + 0.05, X = e * (CWIDE + 0.75)
      block(k.steel, X, y, z - 0.55, z, 0.75, 1.65, 0.75, 1.65, [1, 0], { bottom: true })
      if (!k.detail) continue
      rail(k, k.steel, way, y - 1.6, y + 1.6, e * (CWIDE + 1.4), { base: 0.05, post: 1.6 })
      const o = e * 8.95, up = (d: number, h: number): V3 => [o - e * d, y, z + h]
      beam(k.shade, up(0, 0), up(0, 9.4), 0.18, 0.18); drum(k.shade, 0.3, 0.15, z, z + 1.2, 6, [true, false], o, y); beam(k.shade, up(-0.1, 9.3), up(2.2, 9.3), 0.12, 0.12); bead(k.lamp, up(2.1, 8.85), 0.3)
    }
    // Two spans of lattice trusses, their bottom chords rising to the rest pier.
    for (const x of [e * 6.7, ...(k.detail ? [e * 3.6] : [])]) for (const [a, b, n] of [[65.9, IV - 0.3, 12], [IV + 0.3, V - 0.8, 12]]) {
      const st = stations(a, b, (b - a) / n), top = (y: number): V3 => [x, y, road(y) - 1.1], low = (y: number): V3 => [x, y, (y < 72 ? road(y) - 3.05 + ((72 - y) / 6.1) * 0.75 : road(y) - 3.05)], side: V3 = [e, 0, 0]
      for (const f of [top, low]) for (const [u, v] of [[st[0], st[2]], [st[2], st[n]]]) beam(k.steel, f(u), f(v), 0.42, 0.36, side)
      for (const y of [a, b]) member(k, k.steel, top(y), low(y), 0.4, side, 0.3)
      for (let i = 0; i < n; i += k.detail ? 1 : 2) { const [u, v] = [st[i], st[Math.min(n, i + (k.detail ? 1 : 2))]]; strip(k.steel, top(u), low(v), k.detail ? 0.26 : 0.34, side); strip(k.steel, low(u), top(v), k.detail ? 0.26 : 0.34, side) }
    }
    for (const y of stations(68, VI - 1, k.detail ? 5 : 15)) for (const d of k.detail ? [-0.1, 0.1] : [0]) poly(k.shade, [[6.8, -0.4], [CWIDE - 0.2, -0.4], [CWIDE - 0.2, -0.7], [6.8, -1.6]].map(([o, z]) => way.q(y + d, e * o, z)), [0, d || 1, 0])
  }
  crossBeams(k.shade, way, stations(68, V - 2, k.detail ? 5 : 13.5), -6.6, 6.6, -0.85, -1.5, 0.35)
  camelback(k)
  pair(k, IV, 2.2, 0.95, road(IV) - 3.25)
  pair(k, V, 2.4, 1.3, road(V) - 3.25)
  pair(k, VI, 2.6, 1.45, road(VI) - 2.6)
}

/** The camelback through truss over the railway. */
function camelback(k: Kit) {
  const side: V3 = [1, 0, 0], low = (y: number) => road(y) - 1.95, n = CAMEL.length
  for (const x of [-CX, CX]) {
    const top = (i: number): V3 => [x, CAMEL[i][0], CAMEL[i][1] - 0.3], bot = (y: number): V3 => [x, y, low(y)]
    for (let i = 0; i + 1 < n; i++) { beam(k.steel, top(i), top(i + 1), 0.6, 0.6, side); beam(k.steel, bot(CAMEL[i][0]), bot(CAMEL[i + 1][0]), 0.45, 0.45, side) }
    for (const [i, y] of [[0, V + 0.4], [n - 1, VI - 0.4]] as P2[]) { beam(k.steel, bot(y), top(i), 0.72, 0.6, side); beam(k.steel, bot(y), bot(CAMEL[i][0]), 0.45, 0.45, side) }
    for (let i = 0; i < n; i++) member(k, k.steel, top(i), bot(CAMEL[i][0]), 0.42, side, 0.38)
    // Ties falling towards the middle, crossed in the middle panel.
    for (let i = 0; i + 1 < n; i++) {
      if (i <= 3) member(k, k.steel, top(i), bot(CAMEL[i + 1][0]), 0.36, side, 0.28)
      if (i >= 3) member(k, k.steel, top(i + 1), bot(CAMEL[i][0]), 0.36, side, 0.28)
    }
  }
  CAMEL.forEach(([y, z], i) => {
    const t = z - 0.3, lo = nav(16.05)
    if (i === 0 || i === n - 1) { portal(k, CX, y, z - 0.15, i ? 1 : -1, false); return }
    member(k, k.steel, [-CX, y, t], [CX, y, t], 0.34, UP, 0.34)
    member(k, k.steel, [-CX, y, lo], [CX, y, lo], 0.34, k.detail ? UP : [0, 1, 0], 0.3)
    for (const e of [-1, 1]) knee(k, e * CX, y, lo, 1.5)
    if (k.detail || i % 2) lattice(k.steel, [-CX, y, lo], [CX, y, lo], [-CX, y, t], [CX, y, t], Math.max(2, Math.round(11 / (t - lo))), 0.2, [0, 1, 0])
  })
  for (let i = 0; i + 1 < n; i++) for (const e of k.detail ? [-1, 1] : [i % 2 ? 1 : -1]) strip(k.steel, [e * CX, CAMEL[i][0], CAMEL[i][1] - 0.3], [-e * CX, CAMEL[i + 1][0], CAMEL[i + 1][1] - 0.3], k.detail ? 0.18 : 0.24, UP)
  if (k.detail) crossBeams(k.shade, way, [V + 1.5, ...CAMEL.map(([y]) => y), VI - 1.5], -CX, CX, -0.85, -2.1, 0.4)
}

function make(k: Kit, grass: Part) {
  span(k)
  pivot(k, grass)
  for (const s of [-1, 1]) rest(k, s)
  approach(k)
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = newKit(detail), grass = new Part()
  make(k, grass)
  const parts = [
    { part: k.steel, material: { ...finish('macombs-cream', 0xf1ead3), doubleSided: true } }, { part: k.shade, material: { ...finish('steel-shade', 0x8b877b), doubleSided: true } },
    { part: k.stone, material: finish('pier-granite', 0xbab4a8) }, { part: k.second, material: finish('roof-tile', 0xa8544a) },
    { part: k.walk, material: finish('path', 0xb9b2a6) }, { part: grass, material: finish('grass', 0x9bb07c) },
    { part: k.lamp, material: LANTERN },
  ].filter((p) => p.part.triangles)
  const n = countParts(parts), file = `nyc-macombs-dam-bridge${detail ? '.detail' : ''}.glb`
  const glb = writeGlb('Macombs Dam Bridge', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin over the pivot pier, on the water', bearing: 84.09, elevation: 0, datum: `z = NAVD88 + ${NAV}`, roadMidspan: road(0),
  })
  console.log(`${file}: ${n} triangles, ${glb.length} bytes;`, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  if (n > (detail ? 40000 : 6500) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`${file} is over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
}
