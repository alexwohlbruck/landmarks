/**
 * Salesforce Transit Center, San Francisco — original procedural geometry, CC0-1.0.
 * bun generators/sf-salesforce-transit-center.ts
 *
 * The block-long bus terminal (Pelli Clarke Pelli, 2018; executive architect
 * Adamson Associates; Salesforce Park by PWP Landscape Architecture) between
 * Minna and Natoma Streets, from 2nd Street to Beale, spanning First and
 * Fremont Streets, with its 2.2 ha roof park.
 *
 * Frame: map frame turned to the building. +y runs along the terminal
 * towards Beale (bearing 45.2, the long axis of the OSM outline fitted to its
 * long sides), +x towards Natoma (bearing 135.2), z up, metres. Origin =
 * the area centroid of OSM way/542375290 (lng -122.3968884, lat 37.7891015).
 * y = 0 is the lowest ground under the footprint, the Beale Street end.
 *
 * Evidence
 * - OSM way/542375290 (building=transportation, height 30, 5 levels; its
 *   outline traces the scalloped skin, 436 m by 55.5 m) and the building:parts
 *   inside it: three roof:shape=dome parts (616222772 over the Grand Hall,
 *   616222774, 616222775), the amphitheatre block 773887796, roof pavilions
 *   and lift/stair cores (616385861, 616385862, 616385863, 616385884,
 *   616385886, 616385887, 616385891, 773887807, 1375817012), the indoor level
 *   parts (773887797, 773887801-804, 773887808-810, 773887812, 616385859,
 *   relation 10725926 with its outer 773887800 and inners 773887798,
 *   773887799), and building=bridge 616385883. First Street (175507524) and
 *   Fremont Street (619378856/863/862, 742702369) run under it as
 *   tunnel=building_passage; Beale Street passes just beyond the east end, so
 *   no bridge is drawn over Beale (the OSM outline stops 7 m short of it).
 *   OSM natural=tree nodes on the park (12, around y -150 and y -50) and
 *   its two tree_rows by the amphitheatre are left to the map: it stands
 *   them on this model's `grass` and `path`, and no crown is baked within
 *   8 m of one (OSM_TREES). way/1053143802 (a 5-level part tagged inside Salesforce
 *   Tower's outline, its connection to the park) is drawn here as a short
 *   connector that stops at the tower model's face, and replaced.
 * - USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023), 1 m grid, read in this
 *   frame: street at Beale 6.0 m (datum of this model's y = 0), Fremont
 *   6.6, First 7.4, 2nd Street end 8.4-9.0, so the ground rises 2.9 m to the
 *   west; park lawn level all along at 28.5 (22.5 above y = 0); the plan's
 *   top edge (skin top) at 26.8-27.0 (20.9); Grand Hall dome median 28.6,
 *   top ~32 (up to 9 m over the lawn); the two small domes ~25.4 (2.9 over
 *   the lawn); amphitheatre block roof 31-32.7 (about 10 m over the lawn);
 *   pavilions and cores 2.9-6.8 m over the lawn (per part, below); tree
 *   canopy up to 12 m over the lawn, 61% of the roof under canopy over
 *   2.5 m. The tree crowns are placed at the lidar canopy's local maxima
 *   (thinned to 7.5 m spacing), each at its measured height; OSM maps only
 *   a few of them, so the rest are drawn in `foliage` for the map to paint.
 * - Published (Wikipedia, "Salesforce Transit Center"): about 440 m long,
 *   50 m wide; levels: ground hall, second floor, bus deck, roof park;
 *   5.4-acre park; white perforated aluminium skin in a Penrose pattern;
 *   aerial tram from Mission/Fremont to the park.
 * - Commons photos (all CC BY-SA 4.0 unless noted):
 *   "Salesforce Transit Center, San Francisco (1) 2023-07-18.jpg" and
 *   "(2) 2023-07-18.jpg" (The wub; the Mission Street side at Fremont: the
 *   skin's convex scallops, its wavy bottom edge, the overlapping lobes' dark
 *   seams, the raking white columns and the recessed two-storey glazing);
 *   "Salesforce Transit Center main entrance.jpg" (Fullmetal2887; skin
 *   bottom ~9-10 m over the plaza, glazing to ~9 m);
 *   "Salesforce Park and bus bridge, seen from Salesforce Tower.jpg"
 *   (Fullmetal2887; the park from above: lawns, palm groves, the sinuous
 *   perimeter path, the skin's wavy edge);
 *   "Transbay Transit Center construction from TJPA office, August 2017.jpg"
 *   (Pi.1415926535, CC BY-SA 3.0; the roof from above the Beale end: the
 *   lobed east end, the white rim band, the domes and pavilions);
 *   "Transbay Transit Center, on the day after the opening-7168.jpg" and
 *   "-7131.jpg", "-7123.jpg" (Frank Schulenburg; the glass domes on a steel
 *   base ring, the glass pavilions); "Transbay Transit Center, July
 *   2019-7517.jpg" (Frank Schulenburg; the amphitheatre block's banded
 *   terracotta walls and grey top band, with its curved steps; drawn in
 *   the skin's white here, see Doubts).
 *
 * Writes two levels of detail in the same frame and materials:
 * - models/sf-salesforce-transit-center.glb (low, under 6,500 triangles and
 *   250 KB): the skin as a lofted wave on a 5 m column spacing,
 *   V pairs of square raking columns, every crown
 *   standing on the deck: five-sided cones on the rim, low mounds inside.
 * - models/sf-salesforce-transit-center.detail.glb (under 40,000): the same
 *   skin at 1.8 m spacing and 14 rows, round raking columns and a round vertical column under each lobe,
 *   white mullions and a second-floor transom on the ground-floor glass,
 *   palms in the central groves, stacked-cone conifers on the rim, rounder
 *   broadleaf crowns on trunks, ribbed domes (the Grand Hall's on a glazed
 *   drum), a six-tread stepped terrace at the Beale end.
 *
 * Estimated: the soffit over the ground floor and the street bridges at
 * 8.0 m over this model's base (7.4 m over the Mission/Fremont plaza, 7.4 m
 * clear over Fremont, 6.6 m over First; scaled from people and doors in the
 * entrance photos, no lidar under the deck), drawn as a deep shadowed
 * ceiling in the skin's white that closes the space behind the skin. The
 * skin's wave: each lobe runs between two seams (OSM's scallop troughs);
 * its bottom edge rises from about 8.9 m at a seam, where a V pair of
 * raking columns lands, by 2.5-3.5 m mid-lobe (each lobe its own height
 * and a slight lean, on a slow 0.6 m swell along the building, so the edge
 * reads as one long sweep), its top edge rides up to 0.9 m with it (lidar
 * mean 20.9 m), and it pulls in 0.5 m at the seams at mid-height, smooth-
 * shaded across them, so the lobes bulge gently out of one continuous
 * surface (the 2023 photos). OSM's troughs deepened by 40% of their depth.
 * The skin's section (its belly the OSM outline, its foot 1.3 m and its
 * top 1.5 m in from it), the parapet sloping up from the skin top to 0.5 m
 * over the lawn, the ground-floor glass line 19.5 m off the centre line,
 * just behind the raking columns' feet (OSM's level-0 rooms reach 16-18 m), the perimeter path's place and
 * width, the crown sizes, which trees are palms (the central groves, from
 * the photos from Salesforce Tower, through the hall skylight and on
 * Openverse), the Beale-end terrace's treads (from the 2017 TJPA-office
 * photo). The skin's Penrose perforation is not drawn: at map distance it
 * reads as plain white.
 *
 * Doubts: no open night photo was found. At night the skin is drawn
 * floodlit from below (_FLOODLIGHT, strongest at its foot), the ground-floor
 * glazing and the glass pavilions glow as windows, and the three domes, the
 * tops of the light wells over the halls, glow as `neon-stc-skylight` in
 * their day glass colour. The ground floor east of Fremont is really an
 * open bus plaza; it is drawn glazed like the rest. The gondola, the bus
 * ramp's cable-stayed bridge over Howard Street and the Beale Street bus
 * ramp are outside the outline and not drawn. The amphitheatre block's walls
 * are banded terracotta in the photos; with six materials (the park's
 * walkways take one as `path`) they share the skin's white here, as do the
 * soffit and the tree trunks, which would otherwise be `bark` (known
 * differences).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const BEARING = 45.2
const ANCHOR = { lng: -122.3968884, lat: 37.7891015 }

// ---------------------------------------------------------------- heights
const PARK = 22.5 // lawn level (lidar)
const SKIN_TOP = 20.9 // top edge of the skin (lidar)
const PARAPET = 23.0 // the parapet ridge above it
const SOFFIT = 8.0 // underside of the deck over the ground floor and the streets (est.)
const GLASS_X = 19.5 // ground-floor glass line, off the centre line: just behind the raking columns' feet
/** Street level under the model, from the lidar (Beale end = 0). */
function ground(y: number) {
  const pts: [number, number][] = [[-217, 2.9], [-100, 2.4], [10, 1.4], [118, 0.6], [219, 0]]
  if (y <= pts[0][0]) return pts[0][1]
  for (let i = 0; i < pts.length - 1; i++) {
    const [y0, g0] = pts[i], [y1, g1] = pts[i + 1]
    if (y <= y1) return g0 + ((g1 - g0) * (y - y0)) / (y1 - y0)
  }
  return 0
}
/** The streets that pass under the deck: First and Fremont, kerb line to kerb line plus pavements. */
const STREETS: [number, number][] = [[-3.5, 23], [104, 129]]
const inStreet = (y: number) => STREETS.some(([a, b]) => y > a && y < b)

// ---------------------------------------------------------------- OSM geometry (this frame)
const OUTLINE: [number, number][] = [
  [-25.1, 204.6], [-25.9, 208.5], [-26.3, 212.0], [-24.9, 215.4], [-22.6, 217.7], [-19.5, 218.9],
  [-16.4, 219.0], [-14.4, 218.4], [-11.8, 217.4], [-8.1, 216.3], [-4.5, 215.8], [-0.1, 215.5], [4.0, 215.8],
  [9.1, 216.8], [13.6, 218.1], [16.9, 219.4], [19.5, 219.3], [22.3, 217.7], [24.1, 215.4], [24.8, 212.6],
  [24.0, 208.8], [23.4, 204.3], [23.1, 198.7], [24.0, 165.9], [25.8, 161.0], [26.5, 158.1], [26.0, 154.7],
  [24.7, 147.7], [24.3, 145.4], [24.1, 142.2], [24.3, 139.2], [25.1, 134.9], [25.8, 131.7], [25.4, 128.0],
  [23.7, 119.8], [23.4, 116.9], [23.9, 114.5], [25.9, 108.1], [26.5, 104.7], [26.1, 101.2], [23.6, 95.7],
  [23.1, 92.3], [23.7, 88.4], [26.1, 82.7], [26.9, 79.1], [26.3, 75.3], [24.6, 68.3], [24.1, 64.4],
  [24.4, 60.6], [26.2, 54.2], [27.0, 50.9], [26.2, 46.0], [24.7, 39.9], [24.6, 36.5], [24.9, 32.7],
  [26.7, 25.7], [27.5, 22.8], [27.1, 18.4], [25.3, 12.1], [25.1, 10.0], [25.0, 8.9], [25.4, 6.5],
  [27.7, -0.3], [27.9, -2.9], [27.7, -5.5], [25.4, -13.6], [25.1, -16.3], [25.4, -19.4], [27.3, -26.0],
  [27.7, -29.3], [27.2, -32.2], [25.4, -39.3], [25.2, -42.0], [25.4, -44.8], [27.3, -51.5], [27.8, -54.7],
  [27.3, -58.1], [25.4, -64.5], [25.1, -68.0], [25.4, -71.8], [26.7, -77.1], [27.7, -81.0], [26.8, -85.6],
  [25.4, -90.3], [25.2, -94.0], [25.4, -97.7], [27.1, -102.7], [27.7, -106.4], [27.2, -110.5],
  [26.4, -113.1], [25.0, -117.8], [24.8, -121.1], [25.1, -124.1], [27.1, -131.8], [27.4, -134.3],
  [27.0, -136.5], [24.9, -142.5], [24.6, -146.1], [25.1, -149.6], [26.9, -154.7], [27.6, -158.2],
  [27.0, -161.5], [25.4, -165.3], [24.2, -168.6], [23.8, -174.7], [23.8, -186.5], [23.7, -192.1],
  [23.7, -197.2], [23.7, -199.3], [24.0, -202.9], [24.8, -205.9], [25.2, -208.1], [24.4, -211.1],
  [22.9, -212.7], [22.4, -213.2], [20.6, -214.7], [17.6, -215.1], [15.0, -214.4], [12.3, -213.2],
  [10.5, -212.7], [7.7, -212.8], [7.7, -214.3], [7.7, -216.9], [3.5, -217.0], [-7.5, -217.1], [-7.5, -212.8],
  [-9.4, -212.7], [-11.9, -213.5], [-14.2, -214.3], [-16.4, -214.8], [-18.3, -214.9], [-19.7, -214.5],
  [-21.0, -214.2], [-22.4, -213.3], [-24.2, -211.3], [-25.1, -209.5], [-25.8, -207.7], [-26.0, -204.8],
  [-25.5, -202.5], [-25.0, -199.4], [-24.7, -193.1], [-24.9, -184.9], [-25.0, -166.8], [-26.6, -161.9],
  [-27.0, -159.4], [-26.6, -156.9], [-25.4, -151.8], [-24.6, -148.3], [-24.5, -146.2], [-24.7, -143.8],
  [-27.0, -135.6], [-27.2, -133.1], [-27.0, -130.2], [-25.1, -122.4], [-25.0, -120.2], [-25.2, -117.8],
  [-27.3, -109.4], [-27.6, -107.4], [-27.4, -104.9], [-24.9, -97.0], [-24.6, -94.2], [-24.9, -91.2],
  [-27.1, -83.5], [-27.4, -81.0], [-26.8, -77.5], [-24.5, -72.0], [-24.1, -69.4], [-24.3, -66.8],
  [-25.3, -62.4], [-26.7, -58.0], [-27.1, -55.6], [-26.9, -53.2], [-25.5, -49.3], [-24.6, -45.3],
  [-24.2, -42.7], [-24.7, -40.2], [-25.1, -36.6], [-26.4, -32.6], [-26.8, -29.5], [-26.5, -26.6],
  [-24.6, -19.2], [-24.1, -16.1], [-24.5, -13.4], [-26.4, -6.3], [-26.6, -3.8], [-26.2, -1.3], [-24.1, 6.1],
  [-23.6, 8.8], [-23.7, 9.9], [-24.0, 11.6], [-26.2, 19.7], [-26.7, 22.3], [-26.4, 24.8], [-23.6, 31.7],
  [-22.7, 35.6], [-23.4, 39.6], [-26.2, 46.8], [-26.6, 51.0], [-26.1, 54.0], [-26.0, 54.2], [-23.9, 64.3],
  [-23.9, 66.7], [-24.5, 69.1], [-25.7, 72.9], [-26.4, 75.5], [-26.9, 78.4], [-26.7, 81.3], [-24.2, 89.4],
  [-23.6, 92.9], [-24.0, 96.2], [-26.4, 100.5], [-27.2, 103.9], [-26.2, 107.6], [-24.9, 114.2],
  [-24.6, 117.4], [-24.9, 121.8], [-25.8, 127.6], [-26.2, 130.6], [-25.6, 134.0], [-24.7, 140.2],
  [-24.7, 143.1], [-24.8, 145.7], [-26.2, 153.9], [-26.5, 157.3], [-26.0, 160.3], [-24.2, 169.6],
]
const DOME_HALL: [number, number][] = [
  [-9.6, 74.7], [-9.7, 81.8], [-7.3, 87.2], [-3.7, 90.7], [-0.0, 91.6], [3.4, 90.8], [7.0, 87.4],
  [9.3, 82.0], [9.3, 74.7], [7.9, 71.2], [6.7, 69.2], [5.2, 67.5], [3.7, 66.4], [1.9, 65.4], [-0.1, 65.2],
  [-2.1, 65.3], [-4.1, 66.4], [-5.8, 67.6], [-7.1, 69.1], [-8.2, 71.0],
]
const DOME_E: [number, number][] = [
  [5.0, 137.9], [5.7, 141.5], [5.7, 145.4], [4.8, 149.0], [3.2, 151.5], [1.7, 152.7], [-0.1, 153.2],
  [-1.9, 152.7], [-3.7, 151.1], [-5.1, 148.8], [-6.1, 145.2], [-6.1, 141.5], [-5.3, 138.1], [-4.2, 136.2],
  [-2.1, 133.9], [-0.2, 133.6], [1.8, 134.0], [4.0, 136.1],
]
const DOME_W: [number, number][] = [
  [5.2, -87.0], [5.9, -83.4], [5.9, -79.5], [5.1, -75.9], [3.5, -73.4], [2.0, -72.2], [0.1, -71.7],
  [-1.6, -72.2], [-3.5, -73.8], [-4.9, -76.1], [-5.8, -79.7], [-5.9, -83.4], [-5.0, -86.8], [-4.0, -88.7],
  [-1.9, -91.0], [0.0, -91.3], [2.0, -90.9], [4.2, -88.8],
]
const AMPHI: [number, number][] = [
  [-15.4, -165.8], [-15.3, -163.6], [-15.3, -161.3], [-15.3, -159.5], [-14.7, -157.5], [-14.0, -155.0],
  [-11.6, -151.6], [-10.4, -149.9], [-9.2, -146.6], [-7.8, -145.0], [-5.1, -144.4], [-3.2, -145.2],
  [0.5, -146.3], [3.9, -146.7], [7.6, -146.4], [10.5, -146.2], [13.1, -147.8], [14.9, -150.6],
  [14.6, -154.6], [14.0, -157.3], [14.2, -160.9], [14.8, -162.8], [15.0, -164.8], [14.3, -166.2],
  [13.0, -167.5], [13.1, -169.7], [9.5, -169.7], [6.2, -169.7], [-13.3, -169.8], [-13.4, -168.2],
  [-14.7, -167.1],
]
const TREES: [number, number, number][] = [
  [-15, -213, 3.6], [-4, -205, 6.5], [7, -205, 6.4], [-15, -203, 8.0], [18, -202, 6.2], [17, -191, 5.2],
  [-17, -185, 10.4], [17, -179, 6.5], [18, -165, 6.5], [-21, -156, 12.3], [20, -151, 7.5], [16, -138, 6.6],
  [-17, -133, 7.2], [3, -130, 3.7], [16, -125, 7.4], [-18, -124, 7.2], [7, -120, 7.5], [-1, -114, 7.4],
  [-23, -106, 8.4], [20, -106, 7.2], [2, -101, 4.7], [17, -92, 7.8], [-19, -88, 9.8], [8, -87, 11.3],
  [15, -80, 8.0], [-5, -76, 11.9], [5, -72, 11.8], [-21, -70, 12.1], [-2, -64, 12.0], [19, -63, 8.4],
  [-22, -57, 10.5], [19, -52, 7.9], [8, -48, 10.1], [-21, -44, 10.3], [-5, -36, 7.0], [15, -35, 8.2],
  [-20, -24, 9.2], [11, -18, 11.9], [-7, -16, 12.3], [-14, -4, 10.4], [19, -4, 7.2], [7, 0, 8.4],
  [-4, 2, 10.8], [18, 7, 7.3], [6, 10, 11.2], [-20, 16, 9.4], [-4, 18, 9.7], [12, 20, 10.6], [6, 27, 9.4],
  [-7, 29, 10.7], [20, 29, 7.5], [-16, 32, 6.9], [12, 41, 11.9], [-15, 43, 8.8], [13, 62, 11.5],
  [-20, 63, 8.7], [-9, 64, 11.2], [22, 72, 6.3], [12, 74, 10.2], [-19, 75, 11.9], [-10, 79, 7.9],
  [11, 83, 10.5], [-19, 85, 11.9], [22, 88, 7.7], [13, 92, 10.7], [4, 93, 11.5], [-11, 103, 12.0],
  [19, 103, 8.3], [10, 107, 11.1], [-22, 109, 7.8], [-12, 114, 12.4], [-3, 117, 12.0], [14, 118, 10.0],
  [-19, 123, 10.0], [22, 125, 8.4], [-9, 128, 12.2], [1, 132, 11.7], [-21, 132, 9.4], [21, 137, 8.1],
  [8, 140, 10.6], [-7, 146, 10.7], [5, 151, 10.7], [14, 157, 9.5], [-3, 159, 10.2], [-19, 165, 10.2],
  [8, 172, 7.5], [-12, 173, 8.3], [21, 173, 6.8], [-21, 184, 10.4], [0, 186, 5.3], [20, 188, 8.9],
  [10, 191, 8.9], [-12, 199, 8.5], [9, 201, 8.7], [0, 202, 7.0], [16, 211, 10.7], [-14, 212, 10.5],
]

// The park's trees OSM maps (natural=tree 9093316356-65, 11828614883-84; the
// tree_rows 983490882-83 by their ends), in this frame. The map stands its own
// trees on the lawn and paths there, so no crown is baked within 8 m of one.
const OSM_TREES: P2[] = [
  [13.0, -131.6], [17.0, -158.5], [4.8, -142.6], [5.5, -144.6], [0.6, -142.5], [10.8, -143.9],
  [-1.4, -143.3], [-10.9, -140.3], [-9.0, -142.5], [-11.5, -143.8], [-7.8, -47.5], [-8.9, -51.7],
  [6.2, -172.4], [9.1, -172.9], [12.0, -173.3], [-13.7, -173.5], [-11.0, -173.3], [-8.2, -173.0],
]
const mappedNear = (x: number, y: number) => OSM_TREES.some(([a, b]) => Math.hypot(x - a, y - b) < 8)

// ---------------------------------------------------------------- helpers
type P2 = [number, number]
const area = (r: P2[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const ccw = (r: P2[]) => (area(r) < 0 ? [...r].reverse() : r)

/** Resample a closed ring at even spacing. */
function resample(ring: P2[], step: number): P2[] {
  const segs = ring.map((p, i) => { const q = ring[(i + 1) % ring.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) })
  const total = segs.reduce((a, b) => a + b, 0)
  const n = Math.round(total / step), out: P2[] = []
  let i = 0, acc = 0
  for (let k = 0; k < n; k++) {
    const s = (k * total) / n
    while (acc + segs[i] < s) { acc += segs[i]; i++ }
    const t = (s - acc) / segs[i], p = ring[i], q = ring[(i + 1) % ring.length]
    out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
  }
  return out
}

/** Ear-clipping triangulation of a simple counter-clockwise polygon. */
function earcut(poly: P2[]): [number, number, number][] {
  const idx = poly.map((_, i) => i), tris: [number, number, number][] = []
  const cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inTri = (p: P2, a: P2, b: P2, c: P2) => cr(a, b, p) >= 0 && cr(b, c, p) >= 0 && cr(c, a, p) >= 0
  let guard = 0
  while (idx.length > 3 && guard++ < 100000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const a = poly[i0], b = poly[i1], c = poly[i2]
      if (cr(a, b, c) <= 1e-9) continue
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inTri(poly[j], a, b, c))) continue
      tris.push([i0, i1, i2]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) { // degenerate leftovers: fan them
      for (let k = 1; k < idx.length - 1; k++) tris.push([idx[0], idx[k], idx[k + 1]])
      return tris
    }
  }
  tris.push([idx[0], idx[1], idx[2]])
  return tris
}

/** A flat polygon (counter-clockwise from above) facing up or down. */
function flat(p: Part, poly: P2[], z: number, up = true) {
  for (const [a, b, c] of earcut(poly)) {
    const A: V3 = [poly[a][0], poly[a][1], z], B: V3 = [poly[b][0], poly[b][1], z], C: V3 = [poly[c][0], poly[c][1], z]
    if (up) p.tri(A, B, C); else p.tri(A, C, B)
  }
}

const norm3 = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
/**
 * Loft a grid of rings (rows bottom to top, columns counter-clockwise from
 * above) with smooth normals, split at crease columns and rows.
 */
function gridLoft(p: Part, G: V3[][], creaseCol: boolean[], creaseRow: boolean[], skipCol?: (i: number) => boolean) {
  const R = G.length, N = G[0].length
  const F: V3[][] = []
  for (let k = 0; k < R - 1; k++) {
    F.push([])
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, a = G[k][i], b = G[k][j], c = G[k + 1][j], d = G[k + 1][i]
      const u: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v: V3 = [d[0] - b[0], d[1] - b[1], d[2] - b[2]]
      F[k].push(norm3([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]))
    }
  }
  const vn = (k: number, i: number, kf: number, iff: number): V3 => {
    const cols = creaseCol[i] ? [iff] : [(i + N - 1) % N, i]
    const rows = creaseRow[k] ? [kf] : [k - 1, k].filter((r) => r >= 0 && r < R - 1)
    const s: V3 = [0, 0, 0]
    for (const r of rows) for (const c of cols) { const f = F[r][c]; s[0] += f[0]; s[1] += f[1]; s[2] += f[2] }
    return norm3(s)
  }
  for (let k = 0; k < R - 1; k++) for (let i = 0; i < N; i++) {
    if (skipCol?.(i)) continue
    const j = (i + 1) % N
    const a = G[k][i], b = G[k][j], c = G[k + 1][j], d = G[k + 1][i]
    const na = vn(k, i, k, i), nb = vn(k, j, k, i), nc = vn(k + 1, j, k, i), nd = vn(k + 1, i, k, i)
    p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
  }
}


// ---------------------------------------------------------------- shared plan analysis
// The spine: the centre line the skin wraps; ends at the lobes' centres.
const SPINE: [number, number] = [-191, 193]
const spine = (p: P2): P2 => [0, Math.max(SPINE[0], Math.min(SPINE[1], p[1]))]
const reach = (p: P2) => { const c = spine(p); return Math.hypot(p[0] - c[0], p[1] - c[1]) }

/**
 * The seams between the skin's lobes, found on the 5 m resample of the OSM
 * outline (where OSM's scallops are clearest): local maxima of how far a
 * point sits in from the crest of its lobe. Both models use these points.
 */
const SEAMS: P2[] = (() => {
  const R = resample(ccw(OUTLINE), 5.0), n = R.length, r = R.map(reach)
  const depth = R.map((p, i) => {
    if (Math.abs(p[1]) > 186) return 0
    let peak = r[i]
    for (let d = -3; d <= 3; d++) peak = Math.max(peak, r[(i + d + n) % n])
    return peak - r[i]
  })
  return R.filter((_, i) => {
    if (depth[i] < 0.9) return false
    for (let d = -2; d <= 2; d++) if (d && depth[(i + d + n) % n] > depth[i]) return false
    return true
  })
})()

// The skin's section, bottom edge (v = 0) to top edge (v = 1): how far in
// from the outline each height sits (the belly is the outline itself).
const SECTION: [number, number][] = [[0, 1.3], [0.06, 0.75], [0.14, 0.3], [0.25, 0.06], [0.36, 0], [0.5, 0.05], [0.64, 0.2], [0.78, 0.5], [0.9, 0.95], [1, 1.5]]
const sectionAt = (v: number) => {
  for (let k = 0; k < SECTION.length - 1; k++) {
    const [v0, d0] = SECTION[k], [v1, d1] = SECTION[k + 1]
    if (v <= v1) { const t = (v - v0) / (v1 - v0), s = t * t * (3 - 2 * t); return d0 + (d1 - d0) * s }
  }
  return SECTION[SECTION.length - 1][1]
}
// The wave: each lobe's bottom edge arches up from the seams, where the
// raking columns land, to its middle, and the whole band rides up with it.
const ZB_SEAM = 8.9 // skin bottom edge at a seam, where a V pair of raking columns lands (est. from the 2023 photos)
const ARCH = [2.5, 3.5] // how far it rises mid-lobe: varies lobe to lobe (photos: about 2.5-3.5 m)
const ZT_BASE = 20.4, ZT_RISE = 0.9 // skin top edge (lidar mean 20.9), rising a little with each arch
const TUCK = 0.5 // how far the skin pulls in at a seam, mid-height: each lobe bulges out gently between seams
/** A fixed pseudo-random 0-1 per lobe, so the wave isn't metronomic. */
const hash = (k: number) => { const x = Math.sin(k * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x) }

type Mats = { skin: Part; glass: Part; lawn: Part; green: Part; path: Part; sky: Part }

function build(detail: boolean): Mats {
  const M: Mats = { skin: new Part(), glass: new Part(), lawn: new Part(), green: new Part(), path: new Part(), sky: new Part() }
  const STEP = detail ? 1.8 : 5.0
  const RING: P2[] = resample(ccw(OUTLINE), STEP)
  const N = RING.length
  const w = (i: number) => ((i % N) + N) % N
  const R_OF = RING.map(reach)
  const W15 = Math.round(15 / STEP)
  const DEPTH = RING.map((p, i) => {
    if (Math.abs(p[1]) > 186) return 0
    let peak = R_OF[i]
    for (let d = -W15; d <= W15; d++) peak = Math.max(peak, R_OF[w(i + d)])
    return peak - R_OF[i]
  })
  // OSM rounds off the lobes' overlap at the seams; pull the troughs in a little more.
  for (let i = 0; i < N; i++) {
    if (!DEPTH[i]) continue
    const c = spine(RING[i]), k = (R_OF[i] - 0.4 * DEPTH[i]) / R_OF[i]
    RING[i] = [c[0] + (RING[i][0] - c[0]) * k, c[1] + (RING[i][1] - c[1]) * k]
  }
  // The seam columns: the nearest ring point to each seam.
  const TROUGH = RING.map(() => false)
  const seamIdx: number[] = []
  for (const s of SEAMS) {
    let best = 0, bd = Infinity
    RING.forEach((p, i) => { const d = Math.hypot(p[0] - s[0], p[1] - s[1]); if (d < bd) { bd = d; best = i } })
    if (!TROUGH[best]) { TROUGH[best] = true; seamIdx.push(best) }
  }
  seamIdx.sort((a, b) => a - b)
  // u: where each column sits along its lobe, 0 at one seam, 1 at the next.
  const U = RING.map((_, i) => {
    let a = -1, b = -1
    for (const s of seamIdx) { if (s <= i) a = s; if (s > i && b < 0) b = s }
    if (a < 0) a = seamIdx[seamIdx.length - 1] - N
    if (b < 0) b = seamIdx[0] + N
    return (i - a) / (b - a)
  })
  // sin² of u: broad arches that round smoothly into the valleys at the seams
  // Which lobe each column is on, for its own arch height and lean.
  const LOBE_OF = RING.map((_, i) => { let k = seamIdx.length - 1; for (let s = 0; s < seamIdx.length; s++) if (seamIdx[s] <= i) k = s; return k })
  // Each arch leans one way or the other (its crest off-centre) and has its own height; under
  // that, the whole edge rides a long, slow swell along the building, so it reads as one sweep.
  const LOBE = U.map((u, i) => { const k = 0.75 + 0.5 * hash(LOBE_OF[i] + 17); return Math.pow(Math.sin(Math.PI * Math.pow(u, k)), 2) })
  const AMP = RING.map((_, i) => ARCH[0] + (ARCH[1] - ARCH[0]) * hash(LOBE_OF[i]))
  const SWELL = RING.map((p) => 0.6 * Math.sin((2 * Math.PI * p[1]) / 160 + (p[0] > 0 ? 1.7 : 0)))
  const ZB = LOBE.map((l, i) => ZB_SEAM + SWELL[i] + AMP[i] * l)
  const ZT = LOBE.map((l, i) => ZT_BASE + 0.3 * SWELL[i] + ZT_RISE * l * (AMP[i] / ARCH[1]))
  const TK = LOBE.map((l) => TUCK * Math.pow(1 - Math.sqrt(l), 1.6))
  const K = detail ? 3 : 2
  const NRM: P2[] = RING.map((_, i) => {
    const a = RING[w(i - K)], b = RING[w(i + K)]
    const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty)
    return [ty / l, -tx / l]
  })
  const inset = (i: number, d: number, z: number): V3 => [RING[i][0] - NRM[i][0] * d, RING[i][1] - NRM[i][1] * d, z]

  // ---------------------------------------------------------------- the skin
  const SKIN_V = detail ? [0, 0.04, 0.1, 0.17, 0.25, 0.33, 0.42, 0.51, 0.6, 0.69, 0.78, 0.86, 0.93, 1] : [0, 0.17, 0.4, 0.66, 1]
  const skinAt = (i: number, v: number): V3 => {
    const tuck = TK[i] * Math.pow(Math.sin(Math.PI * Math.min(1, v * 1.15)), 0.8)
    return inset(i, sectionAt(v) + tuck, ZB[i] + (ZT[i] - ZB[i]) * v)
  }
  const curlRows: V3[][] = detail
    ? [RING.map((_, i) => inset(i, 2.6, ZB[i] - 1.0)), RING.map((_, i) => inset(i, 1.9, ZB[i] - 0.6))]
    : [RING.map((_, i) => inset(i, 2.4, ZB[i] - 0.9))]
  const G: V3[][] = [
    ...curlRows,
    ...SKIN_V.map((v) => RING.map((_, i) => skinAt(i, v))),
    RING.map((_, i) => inset(i, 3.3, PARAPET)), // parapet ridge
    RING.map((_, i) => inset(i, 3.6, PARK)), // down to the lawn
  ]
  const kb = curlRows.length, kt = kb + SKIN_V.length - 1
  gridLoft(M.skin, G, TROUGH.map(() => false), G.map((_, k) => k === kb || k >= kt)) // smooth across the seams

  // ---------------------------------------------------------------- ground floor, soffit, street bridges
  // The glass line: the skin's plan pulled in to GLASS_X off the spine (round at the ends).
  const INNER: P2[] = RING.map((p) => {
    const c = spine(p), r = Math.hypot(p[0] - c[0], p[1] - c[1])
    return [c[0] + ((p[0] - c[0]) * GLASS_X) / r, c[1] + ((p[1] - c[1]) * GLASS_X) / r]
  })
  const curl = G[0]
  /** A point on the soffit: t = 0 at the glass line, 1 at the skin's curl. */
  const soffit = (i: number, t: number): V3 => {
    const a: V3 = [INNER[i][0], INNER[i][1], SOFFIT], b = curl[i]
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  }
  for (let i = 0; i < N; i++) {
    const j = w(i + 1)
    // the deep, shadowed soffit (the slatted ceiling), in the skin's white; double-sided, so the gap
    // between the skin's edge and the glass never shows through to the sky
    M.skin.quad(soffit(i, 0), soffit(i, 1), soffit(j, 1), soffit(j, 0))
  }
  // Glass walls, broken where the streets run through.
  for (let i = 0; i < N; i++) {
    const j = w(i + 1), a = INNER[i], b = INNER[j]
    if (inStreet((a[1] + b[1]) / 2)) continue
    M.glass.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], SOFFIT], [a[0], a[1], SOFFIT])
  }
  if (detail) {
    // White mullions every other column and a transom at the second floor, a hand proud of the glass.
    const out = (q: P2): P2 => { const c = spine(q), l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [(q[0] - c[0]) / l, (q[1] - c[1]) / l] }
    for (let i = 0; i < N; i += 2) {
      const a = INNER[i], b = INNER[w(i + 1)]
      if (inStreet(a[1])) continue
      const o = out(a), l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      const p0: P2 = [a[0] + o[0] * 0.1 - t[0] * 0.15, a[1] + o[1] * 0.1 - t[1] * 0.15], p1: P2 = [a[0] + o[0] * 0.1 + t[0] * 0.15, a[1] + o[1] * 0.1 + t[1] * 0.15]
      M.skin.quad([p0[0], p0[1], 0], [p1[0], p1[1], 0], [p1[0], p1[1], SOFFIT], [p0[0], p0[1], SOFFIT])
    }
    // the transom, one quad per straight run of the glass line
    let run: number[] = []
    const flush = () => {
      if (run.length < 2) { run = []; return }
      const a = INNER[run[0]], b = INNER[run[run.length - 1]], o = out(a)
      const A: P2 = [a[0] + o[0] * 0.1, a[1] + o[1] * 0.1], B: P2 = [b[0] + o[0] * 0.1, b[1] + o[1] * 0.1]
      M.skin.quad([A[0], A[1], 4.2], [B[0], B[1], 4.2], [B[0], B[1], 4.8], [A[0], A[1], 4.8])
      run = []
    }
    for (let i = 0; i <= N; i++) {
      const k = w(i), j = w(i + 1), a = INNER[k], b = INNER[j]
      if (inStreet((a[1] + b[1]) / 2)) { flush(); continue }
      if (run.length >= 2) {
        const p0 = INNER[run[run.length - 2]], p1 = INNER[run[run.length - 1]]
        const t0 = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]), t1 = Math.atan2(b[1] - a[1], b[0] - a[0])
        if (Math.abs(t1 - t0) > 0.02) { flush(); run = [k] }
      }
      if (!run.length) run.push(k)
      run.push(j)
    }
    flush()
  }
  // Each street opening: the glass end walls either side and the deck's underside over the road.
  for (const [y0, y1] of STREETS) {
    for (const [y, sgn] of [[y0, 1], [y1, -1]] as [number, number][]) {
      const wl: V3[] = [[-GLASS_X, y, 0], [GLASS_X, y, 0], [GLASS_X, y, SOFFIT - 1.2], [-GLASS_X, y, SOFFIT - 1.2]]
      if (sgn > 0) M.glass.quad(wl[1], wl[0], wl[3], wl[2]); else M.glass.quad(wl[0], wl[1], wl[2], wl[3])
      const f: V3[] = [[-GLASS_X, y, SOFFIT - 1.2], [GLASS_X, y, SOFFIT - 1.2], [GLASS_X, y, SOFFIT], [-GLASS_X, y, SOFFIT]]
      if (sgn > 0) M.skin.quad(f[1], f[0], f[3], f[2]); else M.skin.quad(f[0], f[1], f[2], f[3])
    }
    M.skin.quad([-GLASS_X, y0, SOFFIT], [-GLASS_X, y1, SOFFIT], [GLASS_X, y1, SOFFIT], [GLASS_X, y0, SOFFIT]) // faces down
  }

  // ---------------------------------------------------------------- columns
  // V pairs of raking columns from the pavement to the soffit under each
  // seam, and (detail) a round vertical column under each lobe.
  const nearStreet = (y: number) => inStreet(y) || STREETS.some(([a, b]) => Math.abs(y - a) < 5 || Math.abs(y - b) < 5)
  const dy = Math.max(1, Math.round(4.2 / STEP))
  for (const t of seamIdx) {
    const p = RING[t]
    if (Math.abs(p[1]) > 186 || nearStreet(p[1])) continue
    const c = spine(p), r = Math.hypot(p[0] - c[0], p[1] - c[1])
    const foot: V3 = [c[0] + ((p[0] - c[0]) * (GLASS_X + 1.2)) / r, c[1] + ((p[1] - c[1]) * (GLASS_X + 1.2)) / r, 0]
    for (const d of [-dy, dy]) {
      const top = soffit(w(t + d), 0.72)
      strut(M.skin, foot, [top[0], top[1], top[2] - 0.15], 0.9, 0.65, detail ? 10 : 4)
    }
  }
  if (detail) {
    for (let s = 0; s < seamIdx.length; s++) {
      const a = seamIdx[s], b = s + 1 < seamIdx.length ? seamIdx[s + 1] : seamIdx[0] + N
      if ((b - a) * STEP > 45) continue
      const m = w(Math.round((a + b) / 2)), p = INNER[m]
      if (Math.abs(p[1]) > 186 || nearStreet(p[1])) continue
      const q = soffit(m, 0.25)
      strut(M.skin, [q[0], q[1], 0], [q[0], q[1], q[2]], 0.75, 0.75, 12)
    }
  }

  // ---------------------------------------------------------------- the park
  // The lawn: everything inside the parapet's foot.
  const LAWN_EDGE: P2[] = G[G.length - 1].map((p) => [p[0], p[1]] as P2)
  flat(M.lawn, LAWN_EDGE, PARK)
  // The perimeter promenade: a pale paved band winding just inside the planting strip.
  {
    const PR = resample(resample(ccw(OUTLINE), 5.0).map((p) => { const c = spine(p), r = reach(p), k = (r - 3.6) / r; return [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k] as P2 }), detail ? 3.0 : 12)
    const m = PR.length
    const nn: P2[] = PR.map((_, i) => {
      const a = PR[(i + m - 1) % m], b = PR[(i + 1) % m], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty)
      return [ty / l, -tx / l]
    })
    const wav = (i: number) => 4.0 + 1.6 * Math.sin((PR[i][1] / 37) * Math.PI * 2) // the path winds in and out of the planting
    const ZP = PARK + 0.12
    const outer: V3[] = PR.map((p, i) => [p[0] - nn[i][0] * wav(i), p[1] - nn[i][1] * wav(i), ZP])
    const inner: V3[] = PR.map((p, i) => [p[0] - nn[i][0] * (wav(i) + 3.4), p[1] - nn[i][1] * (wav(i) + 3.4), ZP])
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m
      if (Math.abs(PR[i][1]) > 186 && Math.abs(PR[j][1]) > 186) continue // the ends are plazas, drawn below
      M.path.quad(inner[i], outer[i], outer[j], inner[j])
    }
  }
  // Paved plazas: around the Grand Hall dome and the playground, and at both ends.
  const box = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  for (const b of [box(-7, 7, 22, 64), box(-11, 11, 94, 128), box(-14, 14, 186, 205), box(-14, 14, -207, -186), box(-9, 9, -144, -120)]) flat(M.path, b, PARK + 0.1)
  // The stepped terrace at the Beale end (2017 photo from the TJPA office):
  // curved treads fanning round the east lobe, rising towards the lift core.
  {
    const cx = 0, cy = 200.5, S = detail ? 24 : 6, treads = detail ? 6 : 3
    for (let s = 0; s < treads; s++) {
      const r0 = 15.5 - (s * 7) / treads, z = PARK + 0.12 + 0.38 * (s + 1)
      const arc: P2[] = Array.from({ length: S + 1 }, (_, k) => { const t = Math.PI * (0.08 + (0.84 * k) / S); return [cx + r0 * Math.cos(t), cy + r0 * 0.72 * Math.sin(t)] as P2 })
      const poly = ccw([...arc, [cx, cy] as P2])
      flat(M.path, poly, z)
      for (let k = 0; k < S; k++) {
        const a = arc[k], b = arc[k + 1]
        M.path.quad([a[0], a[1], z - 0.38], [a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z - 0.38])
      }
    }
  }

  // ---------------------------------------------------------------- domes (skylights over the halls)
  dome(M, DOME_HALL, 3.2, 5.8, detail, true) // the Grand Hall's light column: up to ~9.5 m over the lawn
  dome(M, DOME_E, 1.2, 2.0, detail, false)
  dome(M, DOME_W, 1.2, 2.0, detail, false)

  // ---------------------------------------------------------------- pavilions, cores and the amphitheatre
  const { skin, glass } = M
  pavilion(-3.8, 3.5, -10.4, 23.4, 4.4, glass, skin) // 616385884, over First Street
  pavilion(-4.5, 4.2, -19.5, -10.4, 6.8, skin, skin, 0.2, 0.5) // 616385863 lift head
  pavilion(-3.5, 5.8, -120.3, -114.5, 6.7, skin, skin, 0.2, 0.5) // 616385862
  pavilion(-6.0, 7.8, 194.1, 199.3, 6.8, skin, skin, 0.2, 0.5) // 616385887
  pavilion(-6.5, 7.4, 99.3, 102.6, 6.7, skin, skin, 0.2, 0.5) // 773887807
  pavilion(-7.5, 7.7, -217.1 + 3.6, -211.2, 4.1, glass, skin) // 616385886, west end
  pavilion(-6.5, 7.4, 102.6, 112.1, 4.2, glass, skin) // 616385861, cafe and toilets
  pavilion(-4.4, 5.2, 168.8, 181.8, 2.9, glass, skin, 0.4, 0.6) // 616385891
  pavilion(10.6, 16.9, 48.1, 55.4, 2.9, glass, skin, 0.4, 0.6) // 1375817012, the bar
  // The amphitheatre block (773887796): walls and roof in the skin's white (really terracotta and grey); roof ~10 m over the lawn.
  {
    const A = ccw(AMPHI)
    const ztop = PARK + 9.8, zband = PARK + 9.0
    const ring = (z: number) => A.map((p) => [p[0], p[1], z] as V3)
    M.skin.loft([ring(PARK), ring(zband)])
    M.skin.loft([ring(zband), ring(ztop)])
    flat(M.skin, A, ztop)
    // the stage's curved steps in front of its west wall, three low treads
    const cx = 0, cy = -170.2, S = detail ? 16 : 6
    for (let s = 0; s < 3; s++) {
      const rx = 10.5 - s * 1.5, ry = 6.2 - s * 1.2, z = PARK + 0.3 * (s + 1)
      const poly: P2[] = ccw(Array.from({ length: S + 1 }, (_, k) => { const t = (Math.PI * k) / S; return [cx + rx * Math.cos(t), cy - ry * Math.sin(t)] as P2 }))
      flat(M.path, poly, z)
      for (let k = 0; k < poly.length - 1; k++) {
        const a = poly[k], b = poly[k + 1]
        if (Math.abs(a[1] - cy) < 0.01 && Math.abs(b[1] - cy) < 0.01) continue
        M.path.quad([a[0], a[1], z - 0.3], [b[0], b[1], z - 0.3], [b[0], b[1], z], [a[0], a[1], z])
      }
    }
  }

  // ---------------------------------------------------------------- the tower connector (way/1053143802)
  // A short white block from inside the skin to the Salesforce Tower model's face, at deck level.
  {
    const tower = { cx: -55.28, cy: 50.11, h: 27.4, r: 14.5, rot: ((44 - BEARING) * Math.PI) / 180 }
    const sdf = (x: number, y: number) => {
      const dx = x - tower.cx, dy = y - tower.cy
      const lx = dx * Math.cos(tower.rot) - dy * Math.sin(tower.rot), ly = dx * Math.sin(tower.rot) + dy * Math.cos(tower.rot)
      const qx = Math.abs(lx) - (tower.h - tower.r), qy = Math.abs(ly) - (tower.h - tower.r)
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - tower.r
    }
    const to = (y: number) => { let x = -25; while (sdf(x - 0.1, y) > 0.15 && x > -34) x -= 0.1; return x }
    const y0 = 64, y1 = 71, xa = to(y0), xb = to(y1), zl = PARK - 6.5, zh = PARK + 0.6
    const P0: V3[] = [[xa, y0, zl], [-24.5, y0, zl], [-24.5, y1, zl], [xb, y1, zl]]
    const P1: V3[] = P0.map((p) => [p[0], p[1], zh] as V3)
    M.skin.loft([P0, P1]); M.skin.cap(P0, false); flat(M.skin, [[xa, y0], [-24.5, y0], [-24.5, y1], [xb, y1]], zh)
    for (const p of [...P0, ...P1]) if (sdf(p[0], p[1]) < 0) throw new Error('connector enters the tower model')
  }

  // ---------------------------------------------------------------- trees
  // Each at a lidar canopy maximum, at its measured height. The central
  // groves between the west dome and the Grand Hall are palms (2023 photos
  // from Salesforce Tower and through the hall's skylight); the detail model
  // draws them as palms, the low one as crowns.
  for (const [x, y, h] of TREES) {
    if (mappedNear(x, y)) continue
    const palm = Math.abs(x) <= 13 && y >= -112 && y <= 100
    if (detail && palm) {
      // a grove of four around each canopy maximum, the tallest at the measured height
      palmTree(M, x, y, h)
      for (let k = 0; k < 3; k++) {
        const t = x + y + (k * 2 * Math.PI) / 3, d = 3.0 + 0.6 * k
        palmTree(M, x + d * Math.cos(t), y + d * Math.sin(t), Math.max(5, h - 1.5 - 1.1 * k))
      }
      continue
    }
    crown(M, x, y, h, detail)
  }
  return M
}

function sub3(a: V3, b: V3): V3 { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]] }
function cross3(a: V3, b: V3): V3 { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] }

/** A round (or, with few sides, square) column between two points, its foot clamped to the ground. */
function strut(p: Part, a: V3, b: V3, r0: number, r1: number, S: number) {
  const d = norm3(sub3(b, a))
  const ref: V3 = Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
  const u = norm3(cross3(d, ref)), v = cross3(d, u)
  const ring = (c: V3, r: number) => Array.from({ length: S }, (_, k) => {
    const t = (k / S) * Math.PI * 2 + Math.PI / 4
    return [c[0] + r * (Math.cos(t) * u[0] + Math.sin(t) * v[0]), c[1] + r * (Math.cos(t) * u[1] + Math.sin(t) * v[1]), c[2] + r * (Math.cos(t) * u[2] + Math.sin(t) * v[2])] as V3
  })
  const A = ring(a, r0).map((q) => [q[0], q[1], Math.max(0, q[2])] as V3), B = ring(b, r1)
  for (let k = 0; k < S; k++) {
    const l = (k + 1) % S
    const na = norm3(sub3(A[k], a)), nb = norm3(sub3(A[l], a))
    p.tri(A[k], A[l], B[l], undefined, undefined, undefined, [na, nb, nb])
    p.tri(A[k], B[l], B[k], undefined, undefined, undefined, [na, nb, na])
  }
}

function ellipseOf(poly: P2[]) {
  const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1])
  return { cx: (Math.min(...xs) + Math.max(...xs)) / 2, cy: (Math.min(...ys) + Math.max(...ys)) / 2, ax: (Math.max(...xs) - Math.min(...xs)) / 2, ay: (Math.max(...ys) - Math.min(...ys)) / 2 }
}
/** A glass dome on a steel ring; the detail model adds a glazed drum (the Grand Hall's) and steel ribs. */
function dome(M: Mats, poly: P2[], base: number, rise: number, detail: boolean, hall: boolean) {
  const { cx, cy, ax, ay } = ellipseOf(poly)
  const S = detail ? 32 : 12, z0 = PARK, z1 = PARK + base
  const at = (t: number, s: number, z: number): V3 => [cx + ax * s * Math.cos(t), cy + ay * s * Math.sin(t), z]
  const tk = (k: number) => (k / S) * Math.PI * 2
  // steel base ring (the Grand Hall's: a steel ring under a glazed drum)
  const zr = detail && hall ? z0 + 0.9 : z1
  for (let k = 0; k < S; k++) M.skin.quad(at(tk(k), 1, z0), at(tk(k + 1), 1, z0), at(tk(k + 1), 1, zr), at(tk(k), 1, zr))
  if (zr < z1) for (let k = 0; k < S; k++) M.sky.quad(at(tk(k), 1, zr), at(tk(k + 1), 1, zr), at(tk(k + 1), 1, z1), at(tk(k), 1, z1))
  const levels = detail ? [0, 0.2, 0.38, 0.54, 0.68, 0.8, 0.9, 0.97] : [0, 0.42, 0.75, 0.94]
  const ringAt = (q: number) => ({ s: Math.cos((q * Math.PI) / 2), z: z1 + rise * Math.sin((q * Math.PI) / 2) })
  const nrm = (t: number, q: number): V3 => norm3([(Math.cos((q * Math.PI) / 2) * Math.cos(t) / ax) * rise, (Math.cos((q * Math.PI) / 2) * Math.sin(t) / ay) * rise, Math.sin((q * Math.PI) / 2) + 0.15])
  for (let l = 0; l < levels.length - 1; l++) {
    const A = ringAt(levels[l]), B = ringAt(levels[l + 1])
    for (let k = 0; k < S; k++) {
      const p = [at(tk(k), A.s, A.z), at(tk(k + 1), A.s, A.z), at(tk(k + 1), B.s, B.z), at(tk(k), B.s, B.z)]
      const n = [nrm(tk(k), levels[l]), nrm(tk(k + 1), levels[l]), nrm(tk(k + 1), levels[l + 1]), nrm(tk(k), levels[l + 1])]
      M.sky.tri(p[0], p[1], p[2], undefined, undefined, undefined, [n[0], n[1], n[2]])
      M.sky.tri(p[0], p[2], p[3], undefined, undefined, undefined, [n[0], n[2], n[3]])
    }
  }
  const top = ringAt(levels[levels.length - 1]), apex: V3 = [cx, cy, z1 + rise]
  const qt = levels[levels.length - 1]
  for (let k = 0; k < S; k++) M.sky.tri(at(tk(k), top.s, top.z), at(tk(k + 1), top.s, top.z), apex, undefined, undefined, undefined, [nrm(tk(k), qt), nrm(tk(k + 1), qt), [0, 0, 1]])
  if (!detail) return
  // steel ribs: meridians every other segment and two rings, a hand's width proud of the glass
  const ribs = hall ? 16 : 8, wR = hall ? 0.22 : 0.15, off = 0.05
  const surf = (t: number, q: number, o: number): V3 => { const r = ringAt(q), n = nrm(t, q), p = at(t, r.s, r.z); return [p[0] + n[0] * o, p[1] + n[1] * o, p[2] + n[2] * o] }
  for (let m = 0; m < ribs; m++) {
    const t = (m / ribs) * Math.PI * 2, dt = wR / Math.max(ax, ay)
    for (let l = 0; l < levels.length - 1; l++) {
      const q0 = levels[l], q1 = levels[l + 1]
      M.skin.quad(surf(t - dt, q0, off), surf(t + dt, q0, off), surf(t + dt, q1, off), surf(t - dt, q1, off))
    }
  }
  for (const q of hall ? [0.38, 0.68] : [0.54]) {
    const dq = 0.02
    for (let k = 0; k < S; k++) M.skin.quad(surf(tk(k), q - dq, off), surf(tk(k + 1), q - dq, off), surf(tk(k + 1), q + dq, off), surf(tk(k), q + dq, off))
  }
}

/** A box with bevelled top edge: walls in one part, a cap overhanging slightly in another. */
function pavilion(x0: number, x1: number, y0: number, y1: number, h: number, walls: Part, cap: Part, over = 0.5, capT = 0.7) {
  const z0 = PARK, z1 = PARK + h - capT, z2 = PARK + h
  const W: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
  const T: V3[] = W.map((p) => [p[0], p[1], z1] as V3)
  walls.loft([W, T])
  const C0: V3[] = [[x0 - over, y0 - over, z1], [x1 + over, y0 - over, z1], [x1 + over, y1 + over, z1], [x0 - over, y1 + over, z1]]
  const C1: V3[] = C0.map((p) => [p[0], p[1], z2] as V3)
  cap.loft([C0, C1]); cap.cap(C1, true); cap.cap(C0, false)
}

/** A broadleaf or conifer crown: the low model's is a five-sided lens; the detail model's is rounder, on a trunk. */
function crown(M: Mats, x: number, y: number, h: number, detail: boolean) {
  const r = Math.min(4.8, 3.0 + h * 0.15), top = PARK + h
  // the low model's perimeter trees are the conifers along the rim (2023 photos): tall cones down to the planting
  const conifer = !detail && Math.abs(x) > 13
  const belly = conifer ? PARK + 1.2 : top - (detail ? Math.min(2.6, h * 0.32) : Math.min(4, h * 0.4)), rr = conifer ? r * 0.95 : Math.min(5.6, r * 1.2) // a little fuller than the lidar crown: at 200 px the park should read as wooded
  const t0 = (x * 7 + y) * 0.13
  if (!detail) {
    // Low model: every crown stands on the deck. The rim's conifers are five-sided cones; the
    // broadleaf trees a low, rounded mound, widest a third of the way up.
    const S = 5
    const at = (k: number, rad: number, z: number): V3 => { const t = (k / S) * Math.PI * 2 + t0; return [x + rad * Math.cos(t), y + rad * Math.sin(t), z] }
    const nOut = (k: number, up: number): V3 => { const t = (k / S) * Math.PI * 2 + t0; return norm3([Math.cos(t), Math.sin(t), up]) }
    if (conifer) {
      const T: V3 = [x, y, top]
      for (let k = 0; k < S; k++) M.green.tri(at(k, rr, PARK), at(k + 1, rr, PARK), T, undefined, undefined, undefined, [nOut(k, 0.35), nOut(k + 1, 0.35), [0, 0, 1]])
      return
    }
    const ht = PARK + 0.75 * h, zb = PARK + 0.35 * h, rb = Math.min(5.2, r * 1.1)
    const T: V3 = [x, y, ht]
    for (let k = 0; k < S; k++) {
      M.green.tri(at(k, rb, zb), at(k + 1, rb, zb), T, undefined, undefined, undefined, [nOut(k, 0.6), nOut(k + 1, 0.6), [0, 0, 1]])
      const a = at(k, 0.4 * rb, PARK), b = at(k + 1, 0.4 * rb, PARK), c = at(k + 1, rb, zb), d = at(k, rb, zb)
      M.green.tri(a, b, c, undefined, undefined, undefined, [nOut(k, -0.6), nOut(k + 1, -0.6), nOut(k + 1, 0)])
      M.green.tri(a, c, d, undefined, undefined, undefined, [nOut(k, -0.6), nOut(k + 1, 0), nOut(k, 0)])
    }
    return
  }
  if (detail && Math.abs(x) > 13) {
    // the rim's conifers (redwoods and pines in the 2023 photos): two stacked cones on a short trunk
    const S = 8, rc = Math.min(3.4, 1.8 + h * 0.12)
    const tiers: [number, number, number][] = [[rc, PARK + 1.4, PARK + 0.72 * h], [rc * 0.72, PARK + 0.45 * h, top]]
    for (const [tr, z0, z1] of tiers) {
      const at = (k: number): V3 => { const t = (k / S) * Math.PI * 2 + t0; return [x + tr * Math.cos(t), y + tr * Math.sin(t), z0] }
      const nOut = (k: number): V3 => { const t = (k / S) * Math.PI * 2 + t0; return norm3([Math.cos(t), Math.sin(t), tr / (z1 - z0)]) }
      const T: V3 = [x, y, z1], B: V3 = [x, y, z0]
      for (let k = 0; k < S; k++) {
        M.green.tri(at(k), at(k + 1), T, undefined, undefined, undefined, [nOut(k), nOut(k + 1), [0, 0, 1]])
        M.green.tri(at(k + 1), at(k), B)
      }
    }
    strut(M.skin, [x, y, PARK], [x, y, PARK + 1.6], 0.3, 0.25, 5)
    return
  }
  const S = 8, crownBase = PARK + Math.max(1.6, h * 0.3)
  const rings: [number, number, number][] = [[0.55, crownBase + 0.15 * (belly - crownBase), -0.6], [0.92, crownBase + 0.6 * (belly - crownBase), -0.15], [1, belly, 0.15], [0.7, belly + 0.55 * (top - belly), 0.6]]
  const at = (k: number, s: number, z: number): V3 => { const t = (k / S) * Math.PI * 2 + t0, wob = 1 + 0.08 * Math.sin(3 * t + x); return [x + r * s * wob * Math.cos(t), y + r * s * wob * Math.sin(t), z] }
  const nOut = (k: number, up: number): V3 => { const t = (k / S) * Math.PI * 2 + t0; return norm3([Math.cos(t), Math.sin(t), up]) }
  const B: V3 = [x, y, crownBase], T: V3 = [x, y, top]
  for (let k = 0; k < S; k++) {
    M.green.tri(at(k + 1, rings[0][0], rings[0][1]), at(k, rings[0][0], rings[0][1]), B, undefined, undefined, undefined, [nOut(k + 1, -0.8), nOut(k, -0.8), [0, 0, -1]])
    for (let q = 0; q < rings.length - 1; q++) {
      const [s0, z0, u0] = rings[q], [s1, z1, u1] = rings[q + 1]
      const a = at(k, s0, z0), b = at(k + 1, s0, z0), c = at(k + 1, s1, z1), d = at(k, s1, z1)
      M.green.tri(a, b, c, undefined, undefined, undefined, [nOut(k, u0), nOut(k + 1, u0), nOut(k + 1, u1)])
      M.green.tri(a, c, d, undefined, undefined, undefined, [nOut(k, u0), nOut(k + 1, u1), nOut(k, u1)])
    }
    const [s3, z3, u3] = rings[rings.length - 1]
    M.green.tri(at(k, s3, z3), at(k + 1, s3, z3), T, undefined, undefined, undefined, [nOut(k, u3), nOut(k + 1, u3), [0, 0, 1]])
  }
  strut(M.skin, [x, y, PARK], [x, y, crownBase + 0.3], 0.28, 0.2, 5)
}

/** A palm: a slim leaning trunk and a head of nine arching fronds. */
function palmTree(M: Mats, x: number, y: number, h: number) {
  const lean = (x * 3.1 + y) % (Math.PI * 2), lx = 0.5 * Math.cos(lean), ly = 0.5 * Math.sin(lean)
  const top: V3 = [x + lx, y + ly, PARK + h - 0.6]
  strut(M.skin, [x, y, PARK], top, 0.32, 0.22, 6)
  const F = 9, up: V3 = [0, 0, 1]
  for (let f = 0; f < F; f++) {
    const t = (f / F) * Math.PI * 2 + lean, d: V3 = [Math.cos(t), Math.sin(t), 0], side: V3 = [-Math.sin(t), Math.cos(t), 0]
    const tilt = f % 2 ? 0.35 : 0
    const B = top
    const Mid: V3 = [B[0] + d[0] * 1.7, B[1] + d[1] * 1.7, B[2] + 0.55 - tilt]
    const T: V3 = [B[0] + d[0] * 3.5, B[1] + d[1] * 3.5, B[2] - 0.9 - tilt]
    const L: V3 = [Mid[0] + side[0] * 0.7, Mid[1] + side[1] * 0.7, Mid[2] - 0.25]
    const R: V3 = [Mid[0] - side[0] * 0.7, Mid[1] - side[1] * 0.7, Mid[2] - 0.25]
    const nl = norm3([side[0] * 0.5 + d[0] * 0.2, side[1] * 0.5 + d[1] * 0.2, 1]), nr = norm3([-side[0] * 0.5 + d[0] * 0.2, -side[1] * 0.5 + d[1] * 0.2, 1])
    M.green.tri(B, L, Mid, undefined, undefined, undefined, [up, nl, up])
    M.green.tri(B, Mid, R, undefined, undefined, undefined, [up, up, nr])
    M.green.tri(L, T, Mid, undefined, undefined, undefined, [nl, nl, up])
    M.green.tri(Mid, T, R, undefined, undefined, undefined, [up, nr, nr])
  }
}

// ---------------------------------------------------------------- write
const SKIN_WHITE = 0xe9ebe9
// Night: the skin is washed from below; strongest at its foot, nothing on the tops.
const wash = (p: V3, n: V3) => (p[2] > 7 && p[2] < ZT_BASE + ZT_RISE + 0.6 && n[2] < 0.6 ? Math.max(0, Math.min(1, 1.1 - (p[2] - 10) / 16)) : 0)
function materials(M: Mats, detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  return [
    // the skin, the soffit, the amphitheatre block and the tree trunks
    { part: M.skin, material: { ...finish('stc-skin', SKIN_WHITE), doubleSided: true, floodlight: wash } },
    // the hall's glass, lighter than the palette slate: it reads pale grey-blue under the white soffit
    { part: M.glass, material: { ...PALETTE.window, color: 0x7d91a1 } },
    { part: M.lawn, material: finish('grass', 0x93b072) },
    // the crowns OSM doesn't map; the map paints them in its own tree greens
    { part: M.green, material: { ...finish('foliage', 0x6f9a5a), doubleSided: detail || undefined } },
    { part: M.sky, material: finish('neon-stc-skylight', 0xb7d3dc, 0.3) },
    // the promenade, plazas, terrace and stage steps: painted as the map's footways, and trees and benches stand on them
    { part: M.path, material: { ...finish('path', 0xd2cec6), doubleSided: true } },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  const glb = writeGlb('Salesforce Transit Center', parts, {
    license: 'CC0-1.0', bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: PARK + 9.8,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  })
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}

if (import.meta.main) {
  await write('sf-salesforce-transit-center.glb', materials(build(false), false), 6500, 250_000)
  await write('sf-salesforce-transit-center.detail.glb', materials(build(true), true), 40_000, 1536 * 1024)
}
