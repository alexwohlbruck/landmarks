/**
 * Queensboro Bridge (Ed Koch Queensboro Bridge, 59th Street Bridge; 1909;
 * Gustav Lindenthal, engineer; Henry Hornbostel, architect) — procedural,
 * CC0-1.0, no textures.
 * bun generators/nyc-queensboro-bridge.ts
 *
 * The whole bridge as one placement, over the whole of its OSM outline: the
 * double cantilever with its four steel towers and finials, the six granite
 * piers, the granite arcade of Bridgemarket and the First Avenue arch at the
 * Manhattan end, and the steel viaduct in Queens to where the lower level
 * comes down to the ground. Writes a low model (every second panel point) and
 * a detail model (every one, with the portals, railings, lattice bents and
 * the arcade's reveals and tile panels), drawn from detailZoom 16 up.
 *
 * What makes it the Queensboro Bridge: no suspended span and no symmetry. The
 * top chord climbs to four towers in uneven curves, 1,182 ft over the west
 * channel, 630 over the island and 984 over the east; the outer towers stand
 * lower than the island's. Cream trusses, mauve-brown towers and floors.
 *
 * Frame: x across the bridge (+x upstream, north), y along it toward
 * Manhattan, z up, metres; origin midway between the island's two towers.
 * Placed at bearing 299.79: the trusses' line in the lidar is 299.70 on the
 * ellipsoid, and the map's mercator scale turns a line this long by 0.09.
 * The anchor stands 0.95 m north of the lidar's: its NAD83 lies that far south
 * of the WGS84 the map and OSM use. OSM's ten pier outlines agree (0.9 m
 * upstream and 0.5 m toward Manhattan of the lidar's piers, on average).
 *
 * Height. z is NAVD88 + 1.63: z = 0 is the river as the map lays it. No tower
 * stands in the water, so the lowest vertex is a pier's foot on the island's
 * shore, about 1 m up. Every foot on land runs down to the map's own terrain
 * (Mapterhorn, sampled every 10 m, every 3 m at the island piers).
 *
 * Roadways it was built to (NAVD88, from lidar, every 20 m in `UPPER_N`,
 * `UPPER_S`, `PATH_S` and `PATH_N`):
 * - upper level: 50.8 m over the island, 45.4 and 43.6 at the outer towers,
 *   41.4 and 39.0 at the anchor piers;
 * - lower level: its outer roadways, now the paths, lie outside the trusses
 *   and are seen from the air: 44.4 m over the island, 40 and 37.3 at the
 *   outer towers, 34.9 and 32.1 at the anchor piers;
 * - the lower level's inner roadways are hidden by the upper level over the
 *   spans. Where the lidar does see between the decks, on the Queens viaduct
 *   (y = -1230 to -820), they lie within 0.1 m of the outer ones. The model
 *   assumes the same floor throughout; no published height was found, so the
 *   roadway profile leaves them unsurveyed.
 * The map owns the road surfaces; the model owns the two paths and the
 * stretch of elevated railway that crosses the outline at Queensboro Plaza.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March–April 2014, every return within 30 m of
 * the axis): the towers' places (spans 360.2, 192.3 and 299.8 m); all 119
 * joints of the top chord and which way every diagonal leans; the truss
 * planes 18.4 m apart; platforms 101.8 m on the island, 97.1 Queens, 94.7
 * Manhattan, and finial tips 111.4, 106.9, 104.7; the struts between the legs
 * 11.2 m over the upper roadway; the piers' ledges, batter and depth; the
 * turrets' domes 49.9 m (Queens) and 47.2 m (Manhattan); the upper level's
 * spread over the Manhattan approach; the ramps at the Queens end and the
 * bare steel frame beside them (y = -1217 to -1153).
 *
 * The Queens viaduct, measured (NOAA Digital Coast 9306, 2017 NYC Topobathy
 * Lidar, May to July 2017, and New York State orthophotos of 2006 to 2024,
 * orthos.its.ny.gov): all 45 gussets of the trusses between its levels, 13.5
 * to 16.9 m apart (`NODES`), seen from the abutment to the anchor pier. Its
 * steel towers are one such panel long and stand under the posts on either
 * side of a gusset. Which panels:
 * - y = -620, -680, -747 and the bent at -583: photos with a known focal
 *   length ("Queensboro Bridge February 2023 001", "004" and "006"), solved
 *   for the camera's place from the finials and the turret; the legs come out
 *   within 1 m of the posts (2 m for the farthest). Lidar returns off the
 *   legs or their struts at -583, -627, -673 and -688 agree;
 * - y = -983: lidar returns off its top strut, y = -989 to -977;
 * - the bent at -1188: "MTA Qnsboro Plz 03", counting panels from the
 *   abutment; the tower at -1136: "MTA Qnsboro Plz 01", its near leg level
 *   with the ramp's tower beside it, which the lidar places;
 * - y = -815, -878, -938, -1039 and -1092: inferred, not seen. They continue
 *   the spacing (three or four panels) and are the panels that leave 21st and
 *   22nd Streets and the two ramp roads clear; the road at -938 bends to pass
 *   through the middle of that tower's arches.
 *
 * Under the bridge: the island piers' bases are 40 x 11 m (lidar of 2017); the
 * walls of First Avenue stand at y = 690 and 720.5 (within 0.5 m); the granite
 * abutment beside 23rd Street is at y = -1217.7, and the fill behind it is
 * drawn as its two side walls only, open on top, because the map draws those
 * roadways on its own terrain, which leaves the fill out. OSM's footways enter
 * the market at y = 677, so the arcade's last bay is a plain way through.
 *
 * Published (Wikipedia, "Queensboro Bridge"): spans 469.5, 1,182, 630, 984 and
 * 459 ft; trusses 60 ft apart and 45 to 118 ft deep between chords; floor
 * beams 13 ft past the trusses; towers 185 ft over the lower chords; piers
 * of two shafts under an elliptical arch 50 ft wide; Guastavino vaults in
 * 30 ft bays, 270 ft long, under the Manhattan approach.
 * https://en.wikipedia.org/wiki/Queensboro_Bridge
 * It also says the spires were removed in the 20th century; the lidar and
 * every photo since 2016 show all eight finials standing.
 *
 * OSM: outline way/500906008, piers and pylons way/1016487153 to 1016487161
 * and 1016487170, Bridgemarket way/1016487165, and the streets the bents
 * stand clear of.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>):
 * - "QBB 2018-01a from 58 St jeh.jpg", Jim.henderson, CC BY-SA 4.0: the
 *   towers, crown, finials and trusses from the south-west;
 * - "Queensboro Bridge 2025 003.jpg" and "Queensboro Bridge October 2024
 *   001.jpg", Kidfly182, CC BY 4.0: a tower leg, the web, the floor's edge;
 * - "Queensboro Bridge February 2023.jpg", "... February 2023 002.jpg" and
 *   "... February 2023 004.jpg", Kidfly182, CC BY-SA 4.0: the Queens
 *   viaduct's truss and arched steel towers, the turret;
 * - "Bridgemarket north side jeh.jpg", Jim.henderson, public domain: the
 *   arcade, tile panels, balustrade and posts;
 * - "Roosevelt Island Tramway from above.jpg", Anyasiberia, CC BY-SA 4.0: the
 *   open frame between the parting roadways;
 * - "Queensboro Bridge td (2022-05-16) 025 - Upper Level.jpg", Tdorante10,
 *   CC BY-SA 4.0: the arched portals;
 * - "Queensboro Bridge New York October 2016 002.jpg", King of Hearts, CC
 *   BY-SA 4.0: the piers in sun;
 * - "Queensboro Bridge at night from Roosevelt Island.jpg", ShawnLangwell, CC
 *   BY-SA 4.0: white lamps on the top chords, the trusses lit from the deck;
 * - "Queensboro Bridge February 2023 001.jpg", "... 003.jpg" and "...
 *   006.jpg", Kidfly182, "MTA Qnsboro Plz 01.jpg", "... 03.jpg" and "MTA 21st
 *   St Queensbridge 01.jpg", Tdorante10, all CC BY-SA 4.0, and "20210626 76
 *   Queensboro Plaza subway station (51631578186).jpg", David Wilson, CC BY
 *   2.0: the viaduct's supports and its abutment;
 * - HAER NY,31-NEYO,160-12, Jet Lowe, public domain: the bridge from the air.
 *
 * Estimated: the bottom chord's depth under the lower level (2.1 m to its
 * centre, which gives the published depths); members' widths, drawn as plain
 * boxes or plates for the real lattice; the crown's bracing pattern; the
 * places of the railway portals at Queensboro Plaza; the arcade's arch
 * springings.
 * Left out: the Guastavino vaults themselves (inside, out of sight), the
 * tram, gantries, lamp posts, maintenance travellers, the station at
 * Queensboro Plaza, and the ramps outside the outline.
 *
 * Doubts: OSM draws way/32947290 (lower level, eastbound) about 4 m north of
 * its lanes, in the plane of the north truss. The footway way/832031839 beside
 * 22nd Street runs into the leg at x = 9.2, y = -1128: the photo fixes the
 * south leg there, the north one is taken to stand level with it, and OSM's
 * line is a straight guess under the deck.
 */
import { cross, Part, sub, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, type Swatch } from './palette'
import { band, bead, face, footedLoft, footedWall, groundAt, merged, piecewise, ribbon, stations, strip, type GroundGrid } from './bridge-kit'
import { add, beam, box, countParts, loftSolid, mul, norm, rim } from './nyc-manhattan-bridge'

const DATUM = 1.63 // the map's river, -1.63 m NAVD88, is z = 0
const H = (navd: number) => navd + DATUM

/** Lidar heights (NAVD88) every 20 m from y0. */
const every20 = (y0: number, heights: number[]) => piecewise(heights.map((h, i) => [y0 + 20 * i, H(h)] as [number, number]))
/** The upper roadways: north (x > 0, ways 5706587, 198924632, 198924630) and south (x < 0, ways 198924633, 198924631, 814002681). */
const UPPER_N = every20(-880, [
  29.72, 30.41, 31.1, 31.78, 32.46, 33.14, 33.82, 34.51, 35.2, 35.88, 36.56, 37.24, 37.91, 38.58, 39.26, 39.93, 40.61, 41.27, 41.89, 42.57,
  43.23, 43.9, 44.58, 45.26, 45.94, 46.61, 47.26, 47.92, 48.57, 49.21, 49.82, 50.24, 50.43, 50.54, 50.55, 50.61, 50.65, 50.66, 50.68,
  50.72, 50.77, 50.77, 50.76, 50.75, 50.76, 50.78, 50.77, 50.76, 50.73, 50.71, 50.67, 50.61, 50.57, 50.53, 50.49, 50.43, 50.27, 49.85,
  49.22, 48.59, 47.98, 47.36, 46.75, 46.11, 45.45, 44.82, 44.2, 43.53, 42.84, 42.18, 41.54, 40.87, 40.22, 39.58, 38.91, 38.03, 37.05,
  35.96, 34.85, 33.65, 32.4,
])
const UPPER_S = every20(-940, [
  27.81, 28.49, 29.18, 29.86, 30.46, 31.07, 31.74, 32.43, 33.13, 33.81, 34.5, 35.18, 35.87, 36.55, 37.22, 37.89, 38.56, 39.23, 39.92, 40.6,
  41.28, 41.91, 42.58, 43.27, 43.93, 44.6, 45.28, 45.94, 46.61, 47.32, 47.97, 48.59, 49.24, 49.85, 50.27, 50.45, 50.54, 50.57, 50.61,
  50.65, 50.67, 50.7, 50.74, 50.77, 50.81, 50.81, 50.79, 50.78, 50.81, 50.78, 50.77, 50.74, 50.71, 50.66, 50.62, 50.62, 50.57, 50.51,
  50.46, 50.33, 49.89, 49.24, 48.61, 48, 47.45, 46.74, 46.1, 45.47, 44.87, 44.17, 43.56, 42.91, 42.22, 41.56, 40.91, 40.2, 39.63, 38.93,
  38.07, 37.05, 35.95, 34.8, 33.59, 32.34,
])
/** The lower level's outer paths: south (ways 198924629, 198924628, 32947559) and north (ways 808507470, 46372158). */
const PATH_S = every20(-1220, [
  11.43, 12.09, 12.74, 13.41, 14.1, 14.79, 15.5, 16.16, 16.85, 17.52, 18.2, 18.89, 19.54, 20.22, 20.89, 21.58, 22.27, 22.94, 23.6, 24.29,
  24.99, 25.66, 26.35, 27.03, 27.7, 28.37, 29.04, 29.72, 30.42, 31.13, 31.84, 32.57, 33.29, 34.01, 34.78, 35.49, 36.16, 36.84, 37.51,
  38.19, 38.87, 39.55, 40.22, 40.89, 41.53, 42.18, 42.8, 43.43, 43.87, 44.04, 44.14, 44.19, 44.2, 44.24, 44.27, 44.3, 44.35, 44.36, 44.38,
  44.39, 44.39, 44.39, 44.39, 44.39, 44.4, 44.35, 44.33, 44.28, 44.22, 44.19, 44.16, 44.12, 44.06, 43.92, 43.46, 42.81, 42.22, 41.6, 40.96,
  40.36, 39.73, 39.07, 38.42, 37.79, 37.15, 36.46, 35.77, 35.02, 34.34, 33.62, 32.88, 32.08, 31.1, 30.21, 29.72, 29.15, 28.46, 27.77,
])
const PATH_N = every20(-1220, [
  11.42, 12.1, 12.77, 13.44, 14.12, 14.82, 15.5, 16.19, 16.88, 17.54, 18.21, 18.91, 19.54, 20.21, 20.89, 21.57, 22.27, 22.96, 23.63, 24.31,
  25, 25.68, 26.36, 27.04, 27.75, 28.4, 29.08, 29.75, 30.47, 31.18, 31.91, 32.61, 33.34, 34.07, 34.82, 35.5, 36.19, 36.87, 37.54, 38.22,
  38.88, 39.57, 40.24, 40.89, 41.57, 42.21, 42.84, 43.46, 43.87, 44.07, 44.16, 44.21, 44.25, 44.28, 44.29, 44.32, 44.35, 44.41, 44.41,
  44.42, 44.43, 44.42, 44.42, 44.43, 44.42, 44.44, 44.38, 44.33, 44.31, 44.27, 44.24, 44.16, 44.1, 43.92, 43.51, 42.92, 42.3, 41.66, 41.03,
  40.42, 39.78, 39.12, 38.47, 37.83, 37.15, 36.46, 35.77, 35.07, 34.34, 33.65, 32.91, 32.03, 30.84, 29.63, 28.47, 27.29, 26.04,
])

/** The map's terrain (Mapterhorn, NAVD88), 10 m apart in this frame: rows along y from y0, columns across from x = -30. */
const QUEENS_GROUND: GroundGrid = { y0: -1340, x0: -30, step: 10, z: [
  [7.5, 7.8, 7.7, 7.8, 7.7, 7.9, 7.6], [7.5, 7.9, 7.8, 7.9, 7.8, 8, 7.7], [7.7, 7.9, 7.9, 8, 7.9, 7.9, 7.8], [7.6, 7.7, 8, 8.2, 8.1, 7.8, 7.8],
  [7.3, 7.5, 7.8, 8.3, 8.4, 7.6, 7.6], [7.1, 7.2, 7.4, 7.9, 8, 7.4, 7.3], [6.9, 7, 7.1, 7.1, 7.2, 7.1, 7], [6.7, 6.8, 6.8, 6.9, 6.9, 6.9, 6.8],
  [6.4, 6.5, 6.6, 6.6, 6.6, 6.6, 6.5], [6.3, 6.3, 6.3, 6.4, 6.4, 6.3, 6.2], [6, 6.1, 6.1, 6, 6, 6.1, 6], [5.6, 5.8, 5.8, 5.9, 5.9, 5.8, 5.7],
  [5.4, 5.6, 5.6, 5.6, 5.6, 5.5, 5.4], [5.1, 5.4, 5.3, 5.4, 5.4, 5.3, 5.3], [5.1, 5.1, 5.4, 5.4, 5.4, 5.3, 5.3], [4.9, 5.1, 5.3, 5.3, 5.4, 5.4, 5.2],
  [4.8, 5.1, 5.4, 5.4, 5.4, 5.4, 5.2], [4.9, 5, 5.5, 5.5, 5.5, 5.5, 5.2], [4.9, 5.1, 5.5, 5.5, 5.5, 5.6, 5.2], [5.1, 5.1, 5.4, 5.4, 5.4, 5.4, 5.3],
  [5.1, 5.2, 5.3, 5.3, 5.4, 5.4, 5.2], [5.1, 5.3, 5.4, 5.3, 5.3, 5.3, 5.1], [5.2, 5.2, 5.2, 5.1, 5.1, 5.1, 5], [5, 5.2, 5.3, 5.3, 5.2, 5.2, 4.9],
  [4.9, 5.1, 5.3, 5.3, 5.3, 5.1, 4.9], [4.9, 5, 5.4, 5.3, 5.3, 5, 4.8], [4.7, 4.8, 5.1, 5.1, 5.1, 5, 4.7], [4.7, 4.8, 5.2, 5.1, 5.1, 5, 4.6],
  [4.6, 4.7, 5.1, 5.1, 5.1, 4.8, 4.5], [4.5, 4.6, 4.9, 4.9, 4.9, 4.9, 4.5], [4.5, 4.5, 4.8, 4.8, 4.9, 4.7, 4.4], [4.4, 4.4, 4.8, 4.8, 4.8, 4.6, 4.3],
  [4.3, 4.3, 4.5, 4.5, 4.4, 4.5, 4.3], [4.3, 4.4, 4.6, 4.6, 4.6, 4.5, 4.4], [4.4, 4.4, 4.5, 4.6, 4.6, 4.6, 4.3], [4.3, 4.5, 4.8, 4.8, 4.7, 4.8, 4.6],
  [4.4, 4.5, 4.9, 5.2, 5.3, 5.3, 5.3], [4.5, 4.6, 5, 5.4, 5.8, 5.8, 5], [4.5, 4.6, 5.1, 5.6, 6, 5.2, 5.2], [4.4, 4.4, 4.7, 4.9, 5.1, 5.2, 5.7],
  [4.1, 4.2, 4.7, 4.8, 5, 5.2, 5.5], [4.1, 4.1, 4.6, 4.8, 5.2, 5.4, 5.6], [4.1, 4.2, 4.8, 5.1, 5.4, 5.6, 5.9], [4.1, 4.2, 4.9, 5.3, 5.6, 5.8, 6.1],
  [4.5, 4.3, 5, 6.2, 6.7, 7.1, 6.2], [4.8, 4.9, 5.1, 6.3, 7.5, 8, 6.3], [5.2, 5.2, 5.4, 6.3, 7.2, 7.5, 6.5], [5.5, 5.5, 5.7, 6.2, 6.8, 7.1, 6.7],
  [5.7, 5.8, 5.8, 6.2, 6.6, 6.7, 6.9], [6, 6, 5.9, 6, 6.3, 6.3, 7], [6.1, 6.1, 6, 6, 6.1, 5.8, 7.2], [6.1, 6.2, 6, 5.8, 5.5, 5.4, 7.3],
  [6.3, 6.4, 6.1, 5.7, 5.3, 4.9, 7.4], [6.4, 6.5, 6.2, 5.7, 5.1, 4.5, 7.5], [6.7, 6.7, 6.2, 5.5, 4.7, 4.1, 7.6], [6.9, 6.9, 6.4, 5.4, 4.3, 3.6, 7.7],
  [7, 7.1, 6.8, 7, 7.5, 8.1, 7.7], [7.2, 7.2, 7.1, 7.9, 8.6, 8.7, 7.9], [7.2, 7.2, 7.2, 7.6, 7.9, 8, 7.9], [7, 7.1, 7, 7.4, 7.8, 7.7, 7.6],
  [6.7, 6.9, 6.7, 7, 7.3, 7.4, 7.2], [6.4, 6.7, 6.5, 6.7, 6.9, 7.1, 7.1], [6.3, 6.4, 6.3, 6.6, 6.8, 6.9, 6.8], [6, 6.1, 6.1, 6.3, 6.5, 6.7, 6.7],
  [5.8, 6, 5.8, 6.1, 6.3, 6.5, 6.5], [5.7, 5.8, 5.6, 5.9, 6.2, 6.5, 6.5], [5.7, 5.6, 5.4, 5.7, 6, 6.4, 6.4], [5.4, 5.4, 5.3, 5.5, 5.7, 6, 6],
  [5.1, 5.1, 5.1, 5.3, 5.6, 5.7, 5.8], [4.8, 4.9, 4.8, 5, 5.3, 5.4, 5.6], [4.5, 4.6, 4.6, 5, 5.3, 5.4, 5.5], [4.3, 4.4, 4.5, 4.8, 5.1, 5.4, 5.4],
  [4, 4.2, 4.2, 4.6, 4.9, 5.3, 5.5], [3.9, 3.9, 4.1, 4.3, 4.4, 4.9, 5.4], [3.9, 3.9, 4, 4.2, 4.5, 4.8, 5.5], [3.9, 3.9, 4.1, 4.4, 4.6, 4.9, 5.4],
  [4, 4.1, 4.2, 4.5, 4.7, 5, 5.3], [4.2, 4.1, 4.4, 4.6, 4.8, 5.1, 5.3], [4.3, 4.3, 4.6, 4.8, 4.9, 5.1, 5.1], [4.5, 4.3, 4.6, 4.7, 4.9, 4.8, 4.9],
  [4.5, 4.7, 4.9, 4.9, 4.9, 4.9, 4.5], [4.4, 4.3, 4.3, 4.2, 4.2, 4.1, 3.9], [4.4, 4.3, 4.3, 4.2, 4.1, 4, 3.9], [4.3, 4.3, 4.2, 4.1, 4, 4, 3.9],
  [5.7, 5.4, 5.3, 5.2, 5.1, 5.6, 4.3], [6.1, 6, 6, 6.1, 6.2, 6.3, 4.7], [6, 6.2, 6.2, 6.3, 6.4, 6.2, 4.9], [6.1, 6.3, 6.4, 6.4, 6.4, 6.3, 5.2],
  [6.4, 6.3, 6.6, 6.6, 6.4, 6.4, 5.3], [6.6, 6.5, 6.7, 6.6, 6.5, 6.4, 5.5], [6.6, 6.3, 6.4, 6.4, 6.4, 6.1, 5.2], [6.2, 6.2, 6.4, 6.4, 6.3, 6, 5.1],
  [6, 6, 6.1, 5.9, 5.8, 5.6, 4.9], [5.6, 5.8, 6, 5.7, 5.5, 5.2, 4.5], [5.1, 5.5, 5.4, 5.2, 5.1, 4.7, 4.1], [4.5, 4.6, 4.3, 4.1, 4, 3.8, 3.6],
  [3.6, 3.8, 3.8, 3.6, 3.5, 3.4, 3.8], [2.9, 3.1, 2.9, 2.9, 2.8, 2.7, 2.8], [2.5, 2.6, 2.1, 1.5, 1.6, 2.4, 2.3],
] }
const ISLAND_GROUND: GroundGrid = { y0: -120, x0: -30, step: 10, z: [
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6], [-1.6, -1.6, -1.6, -1.6, -0.8, 1.8, 1.8], [2, 2.3, 0.9, 1.7, 2.5, 2.5, 2.3], [2.9, 3, 3.1, 3, 2.9, 2.9, 2.9],
  [3.5, 3.3, 3.5, 3.5, 3.5, 4.3, 5.2], [5.4, 4.2, 3.9, 4, 4.2, 6.3, 5.2], [5.8, 5.7, 5.4, 5.5, 6.7, 6.7, 5.7], [6.3, 6.4, 6.5, 6.6, 6.8, 6.8, 6.6],
  [6.2, 6.4, 6.5, 6.7, 6.8, 6.8, 6.6], [6, 6.2, 6.4, 6.5, 6.7, 7, 6.6], [5.8, 6, 6.2, 6.4, 6.6, 6.9, 6.9], [5.5, 5.8, 6, 6.2, 6.4, 6.3, 7],
  [5.5, 5.7, 5.9, 6.1, 6.2, 6.4, 6.7], [5.8, 6, 6.1, 6.3, 6.3, 6.4, 6.6], [6, 6.2, 6.3, 6.4, 6.4, 6.4, 6.5], [6.2, 6.4, 6.4, 6.5, 6.5, 6.6, 6.3],
  [6.4, 6.5, 6.6, 6.6, 6.6, 6.5, 6.1], [6.4, 6.4, 6.4, 6.4, 6.3, 6.5, 6.2], [5.5, 6.2, 6.2, 6.2, 6.4, 6.4, 6.1], [3.6, 5.3, 5.2, 5.3, 5.4, 5.5, 5.2],
  [3.4, 3.5, 3.6, 3.8, 3.9, 3.8, 3.7], [3.4, 3.6, 2.3, 2.7, 3.2, 3.4, 3.5], [2.2, 1.5, 0, -0.3, 0.5, 1, 0.8], [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6],
] }
const MANHATTAN_GROUND: GroundGrid = { y0: 400, x0: -30, step: 10, z: [
  [2.2, 2.2, 1, 1.1, 1.8, 2.1, 2.3], [5.4, 4.4, 2.7, 2.3, 2.4, 2.5, 2.4], [10, 6.1, 4.7, 3.6, 2.6, 2.4, 2.6], [11.7, 7.8, 6.7, 5.7, 5, 4.8, 4.1],
  [12.7, 9.5, 8.8, 8.1, 7.5, 6.8, 6.1], [12, 10.8, 10.5, 9.9, 9.3, 8.3, 7], [11.8, 11.4, 10.6, 9.7, 8.7, 8.3, 8.8], [12, 11.7, 11, 9.8, 8.6, 8.1, 8],
  [13, 12, 11.2, 10.1, 9.2, 8.3, 7.6], [13.1, 12.1, 11.2, 10.2, 9.2, 8.4, 7.7], [13.1, 12.1, 11.1, 10.1, 9.1, 8.3, 7.5],
  [12.3, 12.3, 12.2, 11.3, 10.3, 8.6, 7.9], [12.3, 12.3, 12.3, 12.2, 11.7, 9.7, 8.3], [12.4, 12.3, 12.3, 12.2, 12.2, 11.3, 8.7],
  [12.4, 12.3, 12.3, 12.3, 12.2, 12.1, 9.1], [12.6, 12.6, 12.5, 12.5, 12.4, 11.7, 9.6], [12.5, 12.5, 12.6, 12.6, 12.6, 11.8, 10],
  [12.6, 12.5, 12.6, 12.6, 12.6, 11.8, 10.4], [13, 12.8, 12.8, 12.7, 12.7, 12.4, 10.8], [14.2, 14.2, 13.9, 13.2, 12.2, 11.7, 11.2],
  [15.3, 15.6, 14.5, 13.4, 12.2, 12, 11.7], [16, 15.8, 14.6, 13.5, 12.3, 12, 12.1], [16.1, 15.8, 15, 14.3, 13.6, 12.8, 12.6],
  [16.1, 16.2, 15.5, 14.7, 14, 13.1, 13], [16.3, 16.3, 15.6, 14.9, 14.3, 13.6, 13.4], [16.2, 16.2, 15.7, 15.1, 14.5, 13.9, 13.8],
  [16.4, 16.2, 15.8, 15.3, 14.9, 14.4, 14.3], [16.3, 16.4, 16, 15.7, 15.2, 14.8, 14.7], [16.3, 16.9, 16.4, 16, 15.6, 15.2, 15.1],
  [15.8, 16, 15.9, 16, 16, 15.7, 15.5], [16, 16.1, 16, 16, 16, 15.9, 15.8], [16, 16, 16, 16, 16, 15.9, 15.9], [16.2, 16.2, 16.2, 16.1, 16.1, 15.8, 15.8],
  [16.3, 16.5, 16.4, 16.3, 16.3, 16.1, 16],
] }
/** The same every 3 m at the island piers, which stand on the shore's slope. */
const EAST_PIER_GROUND: GroundGrid = { y0: -108, x0: -24, step: 3, z: [
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.5, -1.4, -1.2, -0.9, -0.5, 0.1, 1.3, 1.9, 1.8, 1.9, 2],
  [-1.1, -1, -0.7, 0, 0.1, -0.6, -0.8, -0.5, -0.1, 0.3, 0.7, 1.3, 2, 2.1, 2.1, 2.1, 2.2],
  [1.7, 1.9, 1.7, 1.9, 1.4, 0.2, 0.2, 0.5, 1, 1.4, 1.8, 2.2, 2.4, 2.4, 2.4, 2.4, 2.4],
  [2.4, 2.4, 2.3, 2.3, 1.8, 0.9, 1.1, 1.6, 2, 2.4, 2.6, 2.6, 2.6, 2.6, 2.5, 2.6, 2.6],
  [2.6, 2.7, 2.6, 2.6, 2.3, 1.8, 2.2, 2.6, 2.7, 2.8, 2.7, 2.7, 2.7, 2.8, 2.7, 2.6, 2.7],
  [2.9, 2.8, 2.9, 2.9, 2.8, 2.8, 2.9, 2.9, 2.9, 2.9, 2.8, 2.8, 2.8, 2.9, 2.9, 2.8, 2.9],
  [2.9, 2.9, 3, 3.1, 3.1, 3.1, 3.1, 3.1, 3, 3, 2.9, 2.9, 2.9, 3, 3, 2.9, 2.9], [3, 3, 3, 3.1, 3.2, 3.2, 3.1, 3.1, 3.1, 3, 3.1, 3, 3, 3, 3, 3, 3],
  [3, 3, 3, 3, 3.1, 3.1, 3.1, 3.2, 3.1, 3.1, 3.1, 3.1, 3, 3, 3, 3, 3.3],
] }
const WEST_PIER_GROUND: GroundGrid = { y0: 84, x0: -24, step: 3, z: [
  [3.4, 3.5, 3.5, 3.5, 3.6, 3.6, 3.6, 3.7, 3.7, 3.8, 3.8, 3.8, 3.8, 3.8, 3.8, 3.8, 3.8],
  [3.5, 3.6, 3.6, 3.6, 3.2, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.8, 3.8, 3.8, 3.8, 3.7],
  [3.5, 3.6, 3.5, 3.2, 2.6, 2.2, 2.4, 2.6, 2.7, 2.8, 3, 3.1, 3.3, 3.6, 3.5, 3.4, 3.4],
  [3.2, 3.2, 3, 2.5, 2, 1.5, 1.5, 1.6, 1.8, 1.9, 2.1, 2.2, 2.5, 2.9, 3, 3, 3],
  [2.9, 2.8, 2.3, 1.8, 1.3, 0.9, 0.6, 0.7, 0.9, 1, 1.2, 1.3, 1.8, 2.2, 2.5, 2.6, 2.7],
  [2.4, 2.2, 1.6, 1.1, 0.6, 0.1, -0.2, -0.2, 0, 0.1, 0.3, 0.6, 1.1, 1.5, 1.7, 1.3, 1.4],
  [0.7, 0.2, 0.3, 0, -0.5, -0.7, -1, -1.1, -0.9, -0.9, -0.6, -0.3, 0.2, 0.3, 0.3, 0, -0.2],
  [-1.4, -1.5, -1.5, -1.5, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.5, -1.5, -1.4, -1.4, -1.5, -1.6],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6],
] }

/** The ground a foot stands on. The river is z = 0. */
const ground = (x: number, y: number) =>
  y > -108 && y < -84 ? H(groundAt(EAST_PIER_GROUND, x, y)) : y > 84 && y < 108 ? H(groundAt(WEST_PIER_GROUND, x, y)) :
    y < -355 ? H(groundAt(QUEENS_GROUND, x, y)) : y > 395 ? H(groundAt(MANHATTAN_GROUND, x, y)) : Math.abs(y) < 125 ? H(groundAt(ISLAND_GROUND, x, y)) : 0

// ---- The trusses' joints (lidar) ------------------------------------------------

/**
 * Every panel point of the top chord from the Queens end to the Manhattan
 * one: [y, height of the chord's top]. Every second one, counted from a
 * tower, is a main panel point.
 */
const JOINTS: [number, number][] = ([
  [-523.5, 48.6], [-517.5, 49.6], [-510.5, 50.9], [-503.5, 52.2], [-496.5, 53.5], [-488.5, 55], [-480.5, 56.5], [-471.5, 58.7],
  [-462.5, 61], [-453, 64.2], [-443, 67.5], [-432, 72.6], [-421, 77.8], [-409, 85.9], [-396.8, 94.5], [-385, 87], [-372.5, 79.5],
  [-361, 74.6], [-350, 70.2], [-339.5, 67.6], [-329, 65.2], [-319, 63.3], [-309.5, 62], [-300, 60.9], [-291.5, 60.1], [-283.5, 59.3],
  [-275, 58.6], [-267.5, 57.8], [-260, 57.2], [-253.5, 56.6], [-247, 56.2], [-240, 56.8], [-233, 57.6], [-225.5, 58.5], [-218.5, 59.2],
  [-210.5, 60.1], [-202, 61.1], [-193.5, 62.3], [-184.5, 63.6], [-174.5, 65.4], [-165, 67.4], [-154.5, 70.2], [-144, 73], [-132.5, 78],
  [-121.5, 83], [-109, 91], [-97, 98.9], [-84.7, 91.4], [-72.5, 83.8], [-61.5, 81.2], [-50.3, 78.6], [-40.2, 78.6], [-30, 78.6],
  [-20.5, 78.6], [-10.6, 78.6], [-0.8, 78.6], [9, 78.6], [18.8, 78.6], [28.6, 78.6], [38.7, 78.6], [48.7, 78.6], [59.8, 81.2],
  [70.8, 83.7], [83, 91.2], [95.3, 98.9], [107.7, 91.4], [119.5, 84.3], [131, 80], [142, 75.8], [153, 73.3], [163.3, 70.7], [173, 68.9],
  [182.7, 67.1], [192, 65.7], [201, 64.3], [209.7, 63.2], [218, 62.1], [226, 61.2], [234, 60.2], [241.5, 59.4], [249, 58.4],
  [255.7, 57.6], [262.3, 56.8], [269, 56], [276, 55.3], [282.3, 55.4], [288.5, 55.8], [295, 56.4], [302, 57.1], [309.5, 57.7],
  [316.5, 58.3], [325, 59], [333, 59.6], [341.5, 60.3], [349.5, 61.1], [359, 62], [368, 63.2], [378, 64.6], [387.5, 66.1], [398, 68.1],
  [408.5, 70.2], [420, 74.2], [431, 78], [443.5, 85.1], [455.5, 92.4], [467.5, 83.7], [480, 75.2], [491, 70.2], [502, 65.1],
  [512.5, 61.7], [522.5, 58.5], [531.5, 56.2], [541, 54], [549, 52.2], [557, 50.4], [565, 49.2], [572, 48], [578.5, 47], [585, 46.1],
] as [number, number][]).map(([y, z]) => [y, H(z)])
/** The end posts' feet, where the outermost panels come down to the anchor piers. */
const END_Q = -535, END_M = 597
const TX = 9.2 // truss planes, |x|: 60 ft apart (published; lidar the same)

const lower = (y: number) => Math.min(PATH_S(y), PATH_N(y))
const upper = (y: number) => Math.max(UPPER_S(y), UPPER_N(y))
const chordBot = (y: number) => lower(y) - 2.9 // the bottom chord, its centre 2.1 m under the lower roadways
const chordMid = (y: number) => lower(y) - 2.1

// ---- Towers and piers -------------------------------------------------------------

type Tower = { y: number; deck: number; top: number; tip: number; cap: number; ledge: number }
/** From lidar: the platform's top, the finials' tips, and the piers' two ledges. */
const TOWERS: Tower[] = [
  { y: -396.8, deck: H(97.1), top: H(94.5), tip: H(106.9), cap: H(37.3), ledge: H(32.1) },
  { y: -97, deck: H(101.8), top: H(98.9), tip: H(111.4), cap: H(41.9), ledge: H(37.2) },
  { y: 95.3, deck: H(101.8), top: H(98.9), tip: H(111.4), cap: H(41.9), ledge: H(37.2) },
  { y: 455.5, deck: H(94.7), top: H(92.4), tip: H(104.7), cap: H(34.8), ledge: H(29.6) },
]

/** A four-sided member from a to b, w across the bridge and t in the truss's plane, open at its ends. */
function bar(p: Part, a: V3, b: V3, w: number, t: number, side: V3 = [1, 0, 0]) {
  const d = norm(sub(b, a))
  const S = norm(sub(side, mul(d, side[0] * d[0] + side[1] * d[1] + side[2] * d[2]))), W = cross(S, d)
  const ring = (o: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => add(o, add(mul(W, (u * t) / 2), mul(S, (v * w) / 2))))
  loftSolid(p, [ring(a), ring(b)], [false, false])
}
/** A member as one flat strip in a plane of normal n, for double-sided materials. */
const flat = (p: Part, a: V3, b: V3, w: number, n: V3) => strip(p, a, b, w, n)

/** A light member as two crossed plates, for double-sided materials: half a box's triangles. */
function plates(p: Part, a: V3, b: V3, w: number, t: number, side: V3 = [1, 0, 0]) {
  const across = norm(cross(side, sub(b, a)))
  strip(p, a, b, t, side)
  strip(p, a, b, w, across)
}

/** An openwork finial over a truss: a tapering shaft, a star of four brackets round a lantern, and a spike with two collars. */
function finial(p: Part, x: number, y: number, z0: number, z1: number, detail: boolean) {
  const h = z1 - z0, n = detail ? 6 : 4
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * (i + 0.5)) / n
    return [x + r * Math.cos(a), y + r * Math.sin(a), z0 + z * h]
  })
  const rings: [number, number][] = detail
    ? [[1.5, 0], [1.25, 0.06], [0.95, 0.12], [0.75, 0.34], [1.25, 0.42], [1.35, 0.5], [0.8, 0.57], [0.62, 0.7], [1, 0.74], [0.45, 0.79], [0.35, 0.88], [0.65, 0.92], [0.08, 1]]
    : [[1.5, 0], [0.85, 0.32], [1.75, 0.47], [0.6, 0.62], [0.08, 1]]
  loftSolid(p, rings.map(([r, z]) => ring(r, z)), [false, false])
  if (!detail) return
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const at = (r: number, z: number): V3 => [x + dx * r, y + dy * r, z0 + z * h]
    const side: V3 = [dy, dx, 0]
    bar(p, at(0.9, 0.4), at(2.1, 0.47), 0.45, 0.5, side)
    beam(p, at(1.95, 0.44), at(2.25, 0.58), 0.45, 0.45, side)
  }
}

/** One steel tower: the two legs, the bracing between them, the crown and its finials. */
function tower(t: Tower, steel: Part, brace: Part, detail: boolean) {
  const { y } = t
  const half = (z: number) => 1.1 + ((t.top - z) / (t.top - t.cap)) * 1.2 // the legs widen toward the pier
  const zc = t.deck - 3.4 // the crown's lattice girder starts here
  for (const s of [-1, 1]) {
    const x = s * TX
    const rings = [t.cap - 0.2, t.cap + 3.5, t.top - 1.4].map((z, i) => rim(x - 0.9, x + 0.9, y - half(z) - (i === 0 ? 0.5 : 0), y + half(z) + (i === 0 ? 0.5 : 0), 0, z))
    loftSolid(steel, rings, [false, false])
    box(steel, x - 1.6, x + 1.6, y - 1.7, y + 1.7, t.top - 2.4, t.deck - 0.9, { r: 0, bottom: true })
    finial(steel, x, y, t.deck, t.tip, detail)
  }
  // The crown: a platform reaching past the trusses, over a lattice girder.
  box(steel, -12.5, 12.5, y - 2.3, y + 2.3, t.deck - 0.9, t.deck, { r: 0, bottom: true })
  const X1 = TX - 0.9
  const planes = detail ? [y - 1.5, y + 1.5] : [y]
  const LX = detail ? 6 : 4
  for (const py of planes) {
    bar(steel, [-X1, py, zc], [X1, py, zc], 0.7, 0.7, [0, 1, 0])
    const n = LX, w = (2 * X1) / n
    for (let i = 0; i < n; i++) {
      const xa = -X1 + i * w
      flat(brace, [xa, py, zc], [xa + w, py, t.deck - 0.9], detail ? 0.4 : 0.6, [0, 1, 0])
      flat(brace, [xa + w, py, zc], [xa, py, t.deck - 0.9], detail ? 0.4 : 0.6, [0, 1, 0])
    }
  }
  // Between the legs: a strut 11 m over the upper roadway, two broad X panels above it.
  const zs = upper(y) + 11.2, zm = (zs + zc) / 2
  box(steel, -X1, X1, y - 1.2, y + 1.2, zs - 1.4, zs, { r: 0, bottom: true })
  for (const py of planes) {
    for (const [a, b] of [[zs, zm], [zm, zc]]) for (const s of [-1, 1]) {
      if (detail) bar(steel, [-s * X1, py, a], [s * X1, py, b], 0.6, 0.8, [0, 1, 0])
      else flat(brace, [-s * X1, py, a], [s * X1, py, b], 1.1, [0, 1, 0])
    }
    for (const s of [-1, 1]) flat(brace, [s * X1, py, zs - 5], [s * 4.5, py, zs - 1.2], 0.9, [0, 1, 0])
  }
  if (!detail) return
  bar(steel, [-X1, y, zm], [X1, y, zm], 1.6, 0.7, [0, 1, 0])
  // Laced plates up the legs' inner faces, and a rail round the platform.
  for (const s of [-1, 1]) for (const z of stations(t.cap + 6, t.top - 6, 7)) flat(brace, [s * X1 - s * 0.1, y - half(z), z], [s * X1 - s * 0.1, y + half(z), z + 2.4], 0.5, [1, 0, 0])
  railing(brace, [[-12.3, y - 2.2, t.deck], [12.3, y - 2.2, t.deck], [12.3, y + 2.2, t.deck], [-12.3, y + 2.2, t.deck], [-12.3, y - 2.2, t.deck]], 1.2, 4)
}

/** A rail on posts along a line of deck points, as flat strips. */
function railing(p: Part, line: V3[], h: number, every: number) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    const n = norm([b[1] - a[1], a[0] - b[0], 0])
    for (const k of h > 1.15 ? [1, 0.5] : [1]) flat(p, [a[0], a[1], a[2] + h * k], [b[0], b[1], b[2] + h * k], 0.16, n)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / every))
    for (let j = 0; j < m; j++) {
      const q = add(a, mul(sub(b, a), j / m))
      flat(p, q, [q[0], q[1], q[2] + h], 0.18, n)
    }
  }
}

/** Half an ellipse's height at x from its middle, for an arch `half` wide and `rise` tall. */
const ellipse = (half: number, rise: number) => (x: number) => rise * Math.sqrt(Math.max(0, 1 - (x / half) ** 2))

/**
 * A pier: two battered granite shafts joined by an arch 50 ft wide, footed on
 * the ground, a bold cornice at the ledge and a smaller stage above it.
 */
function pier(stone: Part, shade: Part, yc: number, ledge: number, cap: number, detail: boolean, sides = { out: 19.3, d: 4.9 }) {
  const { out, d } = sides, IN = 7.6, seg = detail ? 5 : 60
  const base = Math.max(...[-1, 1].flatMap((s) => [-d, d].map((v) => ground(s * out, yc + v)))) + 3.6
  const plan = (s: number, g: number, i: number): [number, number][] => {
    const [x0, x1] = [s * (IN - i), s * (out + g) + (g > -1 ? 0.25 : 0)].sort((a, b) => a - b) // the bases stand 0.25 m north of the trusses' middle
    return [[x0, yc - d - g], [x1, yc - d - g], [x1, yc + d + g], [x0, yc + d + g]]
  }
  const spring = ledge - 1.9 - 7.6
  for (const s of [-1, 1])
    footedLoft(stone, ground, [
      { plan: plan(s, 0.7, 0.5), z: 'ground' }, { plan: plan(s, 0.7, 0.5), z: base - 0.6 }, { plan: plan(s, -0.3, 0), z: base },
      { plan: plan(s, -1, 0), z: ledge - 1.6 },
    ], seg, false)
  // The spandrels over the arch, front and back, and its soffit.
  const dy = (z: number) => d - 1 + (0.7 * (ledge - 1.6 - z)) / (ledge - 1.6 - base)
  const n = detail ? 14 : 6, rise = ellipse(IN, 6.6)
  for (let i = 0; i < n; i++) {
    const at = (k: number): [number, number] => { const a = Math.PI - (Math.PI * k) / n; return [IN * Math.cos(a), spring + rise(IN * Math.cos(a))] }
    const [xa, za] = at(i), [xb, zb] = at(i + 1), zt = ledge - 1.6
    stone.quad([xa, yc - dy(za), za], [xb, yc - dy(zb), zb], [xb, yc - dy(zt), zt], [xa, yc - dy(zt), zt])
    stone.quad([xb, yc + dy(zb), zb], [xa, yc + dy(za), za], [xa, yc + dy(zt), zt], [xb, yc + dy(zt), zt])
    const m = (xa + xb) / 2
    face(shade, [xa, yc - dy(za), za], [xb, yc - dy(zb), zb], [xb, yc + dy(zb), zb], [xa, yc + dy(za), za], norm([-m, 0, -Math.max(1, (za + zb) / 2 - spring)]))
  }
  if (detail) for (const s of [-1, 1]) { // a ring of voussoirs, a little proud
    const y0 = (z: number) => yc + s * (dy(z) + 0.12)
    for (let i = 0; i < n; i++) {
      const at = (k: number, g: number): V3 => { const a = Math.PI - (Math.PI * k) / n, z = spring + (6.6 + g) * Math.sin(a); return [(IN + g) * Math.cos(a), y0(z), z] }
      face(shade, at(i, 0), at(i + 1, 0), at(i + 1, 0.9), at(i, 0.9), [0, s, 0])
    }
  }
  const r = detail ? 0.3 : 0
  box(stone, -out - 0.2, out + 0.2, yc - d - 0.2, yc + d + 0.2, ledge - 1.6, ledge, { r, bot: detail ? 0.5 : 0, bottom: true })
  if (cap <= ledge) return
  // The upper stage: a block under each truss and its walk, with the lower level's floor between.
  box(stone, -18.2, 18.2, yc - 4, yc + 4, ledge, cap, { r, top: detail ? 0.3 : 0, bottom: false })
}

/** An anchor pier's turret: a battered square shaft, a belfry stage with a window in each face, a cornice and a dome. */
function turret(stone: Part, glass: Part, xc: number, yc: number, top: number, detail: boolean) {
  const spring = top - 3.6, sill = spring - 6
  const plan = (h: number): [number, number][] => [[xc - h, yc - h], [xc + h, yc - h], [xc + h, yc + h], [xc - h, yc + h]]
  footedLoft(stone, ground, [{ plan: plan(4.6), z: 'ground' }, { plan: plan(3.6), z: sill - 1 }], detail ? 5 : 60, false)
  const q = (h: number, z0: number, z1: number) => box(stone, xc - h, xc + h, yc - h, yc + h, z0, z1, { r: detail ? 0.5 : 0, bottom: true })
  q(3.8, sill - 1, sill)
  q(3.4, sill, spring - 1.1)
  q(3.8, spring - 1.1, spring)
  for (const [dx, dy] of detail ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : [[1, 0], [-1, 0]]) {
    const at = (u: number, z: number): V3 => [xc + dx * 3.45 - dy * u, yc + dy * 3.45 + dx * u, z]
    face(glass, at(-0.9, sill + 0.9), at(0.9, sill + 0.9), at(0.9, spring - 1.6), at(-0.9, spring - 1.6), [dx, dy, 0])
  }
  // The dome, on a low drum.
  const n = detail ? 16 : 6, m = detail ? 5 : 2, R = 3.5
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [xc + r * Math.cos((2 * Math.PI * i) / n), yc + r * Math.sin((2 * Math.PI * i) / n), z])
  const rings = [ring(R, spring), ring(R, spring + 0.7)]
  for (let k = 1; k <= m; k++) { const a = (Math.PI / 2) * (k / m) * 0.96; rings.push(ring(R * Math.cos(a), spring + 0.7 + 2.9 * Math.sin(a))) }
  loftSolid(stone, rings, [false, true])
}

const ANCHORS = [{ y: -537, top: H(49.9) }, { y: 598.5, top: H(47.2) }]

// ---- The cantilever trusses ---------------------------------------------------------

const TOWER_AT = JOINTS.map(([y], i) => (TOWERS.some((t) => t.y === y) ? i : -1)).filter((i) => i >= 0)
/** The panels, two joints each, from the tower outward: [tower side, middle, far side]. */
const PANELS: [number, number, number][] = (() => {
  const out: [number, number, number][] = [], [q, e, w, m] = TOWER_AT
  const run = (from: number, to: number) => { const s = Math.sign(to - from); for (let i = from; i !== to; i += 2 * s) out.push([i, i + s, i + 2 * s]) }
  run(q, 0); run(q, (q + e) / 2); run(e, (q + e) / 2)
  run(e, (e + w) / 2 - 1); run(w, (e + w) / 2 + 1)
  run(w, (w + m) / 2); run(m, (w + m) / 2); run(m, JOINTS.length - 1)
  return out
})()
const isTower = (i: number) => TOWER_AT.includes(i)
const MAIN = new Set([...PANELS.flatMap(([a, , c]) => [a, c])])

/** One truss in the plane x: eyebar top chord, posts, the long diagonals over two panels and the short ones under them. */
function cantilever(cream: Part, dark: Part, x: number, detail: boolean) {
  const joints = detail ? JOINTS : JOINTS.filter((_, i) => MAIN.has(i))
  const n: V3 = [1, 0, 0]
  const top: [number, number][] = [...joints]
  const chord = piecewise(top)
  band(cream, x - 0.75, x + 0.75, top.map(([y]) => y), chord, (y) => chord(y) - (detail ? 1 : 1.5), { out: true, in: detail, top: true })
  const foot = (y: number) => (detail ? chordMid(y) : lower(y) - 0.9)
  const member = (a: V3, b: V3, w: number, t: number) => (detail ? bar(cream, a, b, w, t) : flat(cream, a, b, t * 1.25, n))
  JOINTS.forEach(([y, z], i) => {
    if (isTower(i)) return
    if (!detail && !MAIN.has(i)) return
    if (detail && !MAIN.has(i)) plates(cream, [x, y, foot(y)], [x, y, z - 0.6], 1, 0.75)
    else member([x, y, foot(y)], [x, y, z - 0.6], 1.1, 1)
    if (detail && MAIN.has(i)) box(cream, x - 1, x + 1, y - 0.75, y + 0.75, z - 0.95, z + 0.35, { r: 0, bottom: false }) // the pin caps on the chord
  })
  for (const [a, m, c] of PANELS) {
    const [ya, za] = JOINTS[a], [ym] = JOINTS[m], [yc] = JOINTS[c]
    const t = (ym - ya) / (yc - ya), z0 = za - (isTower(a) ? 3.2 : 0.8), zm = z0 + (foot(yc) - z0) * t
    member([x, ya, z0], [x, yc, foot(yc)], 1.1, isTower(a) ? 1.4 : 1)
    if (!detail) continue
    plates(cream, [x, ym, zm], [x, ya, foot(ya)], 0.8, 0.6)
    if (!isTower(a) && zm - upper(ym) > 1) flat(cream, [x, ya, zm], [x, ym, zm], 0.6, n)
  }
  // The middle panels over the island, where the two fans meet in an X.
  const mid = (TOWER_AT[1] + TOWER_AT[2]) / 2, [ya, za] = JOINTS[mid - 1], [yb] = JOINTS[mid + 1]
  member([x, ya, za - 0.8], [x, yb, foot(yb)], 1.1, 0.9)
  member([x, yb, za - 0.8], [x, ya, foot(ya)], 1.1, 0.9)
  // The inclined end posts.
  const first = JOINTS[0], last = JOINTS[JOINTS.length - 1]
  member([x, first[0], first[1] - 0.5], [x, END_Q, foot(END_Q)], 1.1, 1.2)
  member([x, last[0], last[1] - 0.5], [x, END_M, foot(END_M)], 1.1, 1.2)
  band(dark, x - 0.65, x + 0.65, stations(END_Q, END_M, detail ? 20 : 80), (y) => chordBot(y) + 1.95, chordBot, { out: true, in: detail, bottom: true, ends: true })
}

/** Between the trusses, over the upper roadway: a strut and arched knee braces at each joint, and X bracing where there is height. */
function portals(cream: Part, detail: boolean) {
  const X = TX - 0.6, n: V3 = [0, 1, 0]
  JOINTS.forEach(([y, z], i) => {
    if (isTower(i) || (!detail && i % 4 !== 2)) return
    const u = upper(y), zt = z - 0.9, zp = u + 6.4
    const low = zt < zp + 1.2 ? zt : zp
    if (low - u < 4.4) return
    if (!detail) { flat(cream, [-X, y, zt], [X, y, zt], 1, n); if (low < zt) flat(cream, [-X, y, low], [X, y, low], 0.9, n); return }
    plates(cream, [-X, y, zt], [X, y, zt], 0.6, 0.7, n)
    if (low < zt) plates(cream, [-X, y, low], [X, y, low], 0.6, 0.8, n)
    if (low - u > 6.2) for (const s of [-1, 1]) {
      flat(cream, [s * X, y, low - 3], [s * 6.6, y, low - 1.1], 0.5, n)
      flat(cream, [s * 6.6, y, low - 1.1], [s * 3.6, y, low - 0.3], 0.5, n)
    }
    const h = zt - low
    if (h < 2.5) return
    const m = Math.max(1, Math.round(h / 12))
    for (let k = 0; k < m; k++) for (const s of [-1, 1]) flat(cream, [-s * X, y, low + (h * k) / m], [s * X, y, low + (h * (k + 1)) / m], 0.5, n)
  })
  // Lateral bracing in the plane of the top chords.
  if (detail) JOINTS.forEach(([y, z], i) => {
    if (!i || i % 2) return
    const [y0, z0] = JOINTS[i - 2], up = norm([0, -(z - z0), y - y0])
    if (Math.min(z - upper(y), z0 - upper(y0)) < 5) return
    for (const s of [-1, 1]) flat(cream, [-s * X, y0, z0 - 0.9], [s * X, y, z - 0.9], 0.4, up)
  })
}

// ---- Decks ----------------------------------------------------------------------------

const W0 = 10.3, W1 = 14.2 // the lower level's outer paths, |x|
const DECK_END = -1217.7   // the lower level comes onto its granite abutment, just past 23rd Street
const FILL_END = -1310     // where the walled fill behind it runs out into the street
/** The lower roadways past the paths' survey, down to Queens Plaza (lidar). */
const LOWER_TAIL = piecewise([[-1333, 7.84], [-1295, 8.6], [-1255, 9.73], [-1235, 10.75], [-1220, 11.42]].map(([y, z]) => [y, H(z)] as [number, number]))
const pathAt = (s: number) => (y: number) => (y < -1220 ? LOWER_TAIL(y) : s < 0 ? PATH_S(y) : PATH_N(y))
const lowerAt = (y: number) => (y < -1220 ? LOWER_TAIL(y) : lower(y))
const RUNS: [number, number][] = [[-541, 594], [DECK_END, -541]]

/** The lower level: its outer paths, the plate girders along its edges, the floor beams and the underside. */
function lowerDeck(dark: Part, deck: Part, rail: Part, detail: boolean) {
  for (const [a, b] of RUNS) {
    const ys = stations(a, b, detail ? 20 : 80), far = stations(a, b, detail ? 40 : 80)
    for (const s of [-1, 1]) {
      const z = pathAt(s)
      band(dark, s * W1, s * (W1 + 0.35), far, (y) => z(y) + (detail ? 0.25 : 0.9), (y) => Math.max(z(y) - 1.7, ground(s * W1, y) - 0.1), { out: true, in: detail, top: detail, ends: detail })
      band(deck, s * W0, s * W1, ys, z, (y) => z(y) - 0.4, { top: true, bottom: false })
      if (detail) for (const [x, h] of [[W1 + 0.1, 1.5], [W0 - 0.4, 1.1]])
        railing(rail, far.map((y) => [s * x, y, z(y) + (x > W1 ? 0.25 : 0)] as V3), h, x > W1 ? 10 : 20)
    }
    const under = (y: number) => lowerAt(y) - 1
    band(dark, -W1, W1, ys, under, under, { bottom: true })
  }
  if (!detail) return
  // Floor beams, 13 ft past the trusses to each side, deeper in the middle.
  const beams = [...JOINTS.filter((_, i) => MAIN.has(i)).map(([y]) => y), ...stations(-1195, -548, 24)]
  for (const y of beams) {
    const z = lowerAt(y) - 1, n: V3 = [0, 1, 0]
    face(dark, [-TX, y, z], [TX, y, z], [TX, y, z - 1.7], [-TX, y, z - 1.7], n)
    for (const s of [-1, 1]) face(dark, [s * TX, y, z], [s * W1, y, z], [s * W1, y, z - 0.4], [s * TX, y, z - 1.7], n)
    face(dark, [-TX, y - 0.3, z - 1.7], [TX, y - 0.3, z - 1.7], [TX, y + 0.3, z - 1.7], [-TX, y + 0.3, z - 1.7], [0, 0, -1])
  }
}

/** A side of a roadway along a line of points at its surface: a girder below, a parapet above. */
function edge(p: Part, line: V3[], up: number, down: number, detail = true, w = 0.35) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    const n = norm([b[1] - a[1], a[0] - b[0], 0]), o = mul(n, w / 2)
    const c = (q: V3, k: number, dz: number): V3 => [q[0] + o[0] * k, q[1] + o[1] * k, q[2] + dz]
    for (const k of detail ? [-1, 1] : [1]) face(p, c(a, k, -down), c(b, k, -down), c(b, k, up), c(a, k, up), mul(n, k))
    if (!detail) continue
    face(p, c(a, -1, up), c(b, -1, up), c(b, 1, up), c(a, 1, up), [0, 0, 1])
  }
}

/** The underside of a roadway along its middle line. */
function under(p: Part, line: V3[], half: number, down: number) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], o = mul(norm([b[1] - a[1], a[0] - b[0], 0]), half)
    const c = (q: V3, k: number): V3 => [q[0] + o[0] * k, q[1] + o[1] * k, q[2] - down]
    face(p, c(a, -1), c(b, -1), c(b, 1), c(a, 1), [0, 0, -1])
  }
}
/** A line moved sideways, in plan. */
const beside = (line: V3[], d: number): V3[] => line.map((q, i) => {
  const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)]
  return add(q, mul(norm([b[1] - a[1], a[0] - b[0], 0]), d))
})

const OSM_X = 0.87 // OSM's lines lie this far north of the lidar's, across the bridge
const SPLIT = -985 // where the upper level parts into its ramps
/** The upper roadways' middle lines where they spread: [x, y, height in NAVD88] (lidar along the OSM ways). */
const navd = (line: V3[]) => line.map(([x, y, z]) => [x - OSM_X, y, H(z)] as V3)
const RAMP_S = navd([[-9.7, -1151.4, 26.84], [-7.4, -1148, 26.8], [-5.1, -1142.4, 26.76], [-3.2, -1132.8, 26.61], [-2.8, -1124.6, 26.42], [-3, -1088.8, 25.52], [-3.1, -1062, 24.98], [-3.1, -1042.5, 24.72], [-3.2, -1023, 24.98], [-3.2, -1003.5, 25.56], [-3.3, SPLIT, 26.17]])
const RAMP_N = navd([[1.3, -1144.1, 21.02], [3.2, -1134.3, 21.2], [3.6, -1109.7, 21.95], [3.7, -1070.6, 23.26], [3.8, -1031.4, 24.6], [3.9, SPLIT, 26.17]])
/** The south roadway swinging out to its own ramp, which leaves the outline at y = -930. */
const SWING: V3[] = ([[-11.9, -928, 28.21], [-11.1, -920, 28.49], [-8.8, -900, 29.18], [-6.2, -880, 29.86], [-5, -860, 30.46]] as V3[]).map(([x, y, z]) => [x - OSM_X, y, H(z)])
/** The two roadways parting over the Manhattan approach. */
const PART_X: Record<number, (y: number) => number> = {
  [-1]: piecewise([[594, -2.5], [600, -2.5], [620, -3.5], [640, -5.8], [660, -8.5], [680, -11.2], [700, -12.2], [722, -12.8]]),
  [1]: piecewise([[594, 5.6], [600, 5.6], [620, 6.5], [640, 9], [660, 11.6], [680, 14], [700, 14.9], [722, 14.9]]),
}

function upperDeck(dark: Part, detail: boolean) {
  const step = detail ? 40 : 80
  // Over the spans the roadway lies between the trusses.
  const main = stations(-541, 594, step)
  for (const s of [-1, 1]) band(dark, s * 7.9, s * 8.25, main, (y) => (s < 0 ? UPPER_S : UPPER_N)(y) + 0.8, (y) => (s < 0 ? UPPER_S : UPPER_N)(y) - 1.4, { out: true, in: detail, top: detail })
  band(dark, -8.2, 8.2, main, (y) => upper(y) - 1, (y) => upper(y) - 1, { bottom: true })
  if (detail) for (const [y] of JOINTS.filter((_, i) => MAIN.has(i))) band(dark, -8.2, 8.2, [y - 0.25, y + 0.25], () => upper(y) - 1, () => upper(y) - 1.9, { bottom: true, ends: true })
  // The Queens viaduct, to where the ramps part.
  const north = stations(-930, -541, step)
  const U = (y: number) => (y < -880 ? H(26.17) + ((UPPER_N(-880) - H(26.17)) * (y - SPLIT)) / (-880 - SPLIT) : UPPER_N(y))
  const nl = [SPLIT, ...north].map((y) => [8.9, y, U(y)] as V3)
  edge(dark, nl, 1, 1.5, detail)
  edge(dark, [...beside(SWING, -4.4), ...stations(-860, -541, step).slice(1).map((y) => [-9.2, y, UPPER_S(y)] as V3)], 1, 1.5, detail)
  const span = stations(-860, -541, step)
  band(dark, -9.2, 8.9, span, (y) => Math.min(UPPER_N(y), UPPER_S(y)) - 1, (y) => Math.min(UPPER_N(y), UPPER_S(y)) - 1, { bottom: true })
  under(dark, SWING, 4.4, 1)
  const fan = [SPLIT, ...stations(-930, -860, 35)]
  band(dark, -3, 8.9, fan, (y) => U(y) - 1.1, (y) => U(y) - 1.1, { bottom: true })
  // The two ramps beyond.
  for (const line of [RAMP_S, RAMP_N]) {
    edge(dark, beside(line, -4.2), 1, 1.5, detail)
    edge(dark, beside(line, 4.2), 1, 1.5, detail)
    under(dark, line, 4.2, 1)
  }
  // The two roadways parting over the Manhattan approach.
  for (const s of [-1, 1]) {
    const line = stations(594, 722, detail ? 9.4 : 32).map((y) => [PART_X[s](y) - OSM_X, y, (s < 0 ? UPPER_S : UPPER_N)(y)] as V3)
    edge(dark, beside(line, s * 4.5), 0.9, 1.3, detail)
    edge(dark, beside(line, -s * 4.5).filter(([, y]) => y > 640), 0.9, 1.3, detail)
    under(dark, line, 4.4, 1)
  }
}

// ---- Approaches -----------------------------------------------------------------------

/** The gussets on the viaduct trusses' top chords (lidar of 2017, within 0.3 m), evenly spaced in four runs. */
const NODES = [...stations(-1210.2, -1120.6, 15), ...stations(-1105.5, -998.4, 13.5), ...stations(-983.5, -848.5, 15), ...stations(-831.6, -679.9, 16.9), ...stations(-665, -545.7, 15)]
/** The posts half way between them, where the diagonals meet the bottom chord and the supports stand. */
const POSTS = [DECK_END, ...NODES.slice(1).map((y, i) => (y + NODES[i]) / 2)]
const FRAME = 6.4 // the upper level over the lower one

/** The trusses between the viaduct's two levels: a post at every gusset and between, and two diagonals falling from each gusset. */
function viaductTruss(cream: Part, dark: Part, detail: boolean) {
  const n: V3 = [1, 0, 0], bot = (y: number) => lower(y) - 0.4, top = (y: number) => lower(y) + FRAME - 1.5
  for (const s of [-1, 1]) {
    const x = s * TX
    NODES.forEach((a, i) => {
      if (!detail && i % 2) return
      const ends = [POSTS[i], POSTS[i + 1] ?? -538.5]
      ends.forEach((m, k) => {
        const e = k ? -1 : 1, p: V3 = [x, m + e * 0.9, bot(m)], q: V3 = [x, a - e * 1.7, top(a)]
        if (detail) plates(cream, p, q, 0.8, 0.75); else flat(cream, p, q, 1.2, n)
      })
      if (detail) for (const y of [a, POSTS[i]]) flat(cream, [x, y, bot(y)], [x, y, top(y)], 0.6, n)
    })
    if (detail) band(dark, x - 0.6, x + 0.6, stations(DECK_END, -545, 40), (y) => lower(y) + 0.45, (y) => lower(y) - 0.9, { out: true, in: true, top: true })
    band(dark, x - 0.35, x + 0.35, stations(DECK_END, SPLIT, detail ? 40 : 120), (y) => lower(y) + FRAME - 0.1, top, { out: true, in: true, top: true, ends: true })
  }
  // Past the viaduct's own upper level the south ramp climbs away from the frame on columns.
  for (const y of stations(-1140, -1060, detail ? 15.6 : 40)) {
    const z = piecewise(RAMP_S.map(([, v, q]) => [v, q] as [number, number]))(y) - 1
    for (const x of [-6.9, 0.55]) if (y > -1130) detail ? bar(cream, [x, y, lower(y) - 0.6], [x, y, z], 0.7, 0.7) : flat(cream, [x, y, lower(y) - 0.6], [x, y, z], 0.9, n)
  }
}

/** The bare floor of the removed upper roadway, still standing past the ramps to the viaduct's end. */
function skeleton(dark: Part, detail: boolean) {
  const z = (y: number) => lower(y) + FRAME - 0.6
  for (const y of [...POSTS.slice(0, 5), ...NODES.slice(0, 4)].filter((_, i) => detail || i % 2 === 0)) bar(dark, [-TX, y, z(y)], [TX, y, z(y)], 0.5, 0.9, [0, 1, 0])
  if (detail) for (const x of [-3.2, 2.9]) bar(dark, [x, DECK_END, z(DECK_END)], [x, -1153, z(-1153)], 0.4, 0.7)
}

/** The viaduct's four-legged steel towers, each a truss panel long, by the number of its gusset; single bents stand under two of the posts. */
const STEEL_TOWERS = [5, 8, 12, 16, 19, 23, 27, 31, 35, 39]
const BENTS = [POSTS[2], POSTS[42]]
const LEG_X = TX
function steelTowers(cream: Part, stone: Part, detail: boolean) {
  const top = (y: number) => lower(y) - 1.4
  const leg = (s: number, y: number): V3 => {
    const x = s * LEG_X, g = ground(x, y), h = 0.7
    const plan: [number, number][] = [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]]
    if (detail) footedLoft(stone, ground, [{ plan, z: 'ground' }, { plan, z: g + 0.7 }], 4)
    if (detail) bar(cream, [x, y, g + 0.6], [x, y, top(y)], 0.9, 0.9)
    else { flat(cream, [x, y, g], [x, y, top(y)], 1.1, [1, 0, 0]); flat(cream, [x, y, g], [x, y, top(y)], 1.1, [0, 1, 0]) }
    return [x, y, g]
  }
  /** One side of a tower: a lattice arch between two legs, springing at their feet. */
  const faceOf = (a: V3, b: V3) => {
    const n = norm([b[1] - a[1], a[0] - b[0], 0]), g = Math.max(a[2], b[2]), zt = Math.min(top(a[1]), top(b[1])) - 0.3
    const at = (u: number, z: number): V3 => [a[0] + ((b[0] - a[0]) * (u + 1)) / 2, a[1] + ((b[1] - a[1]) * (u + 1)) / 2, z]
    const spring = g + 0.6, crown = zt - Math.min(3, (zt - g) * 0.2)
    const m = detail ? 8 : 4
    const arc = (k: number): V3 => { const th = Math.PI - (Math.PI * k) / m; return at(Math.cos(th) * 0.97, spring + (crown - spring) * Math.sin(th)) }
    for (let k = 0; k < m; k++) flat(cream, arc(k), arc(k + 1), detail ? 0.5 : 0.9, n)
    flat(cream, at(-1, zt), at(1, zt), detail ? 0.6 : 0.9, n)
    if (!detail || zt - g < 9) return
    // The lattice between the arch, the legs and the top strut.
    for (const s of [-1, 1]) {
      const K = (k: number) => arc(s < 0 ? k : m - k), up = (k: number) => at(s, K(k)[2])
      flat(cream, up(2), K(2), 0.35, n)
      flat(cream, up(1), K(2), 0.35, n)
      flat(cream, up(2), K(3), 0.35, n)
      flat(cream, at(s, zt), K(2), 0.35, n)
      flat(cream, K(2), at(s * 0.45, zt), 0.35, n)
      flat(cream, at(s * 0.45, zt), K(4), 0.35, n)
    }
  }
  for (const i of STEEL_TOWERS) {
    const feet = [-1, 1].flatMap((s) => [POSTS[i], POSTS[i + 1]].map((y) => leg(s, y)))
    for (const [a, b] of detail ? [[0, 1], [2, 3], [0, 2], [1, 3]] : [[0, 1], [0, 2], [1, 3]]) faceOf(feet[a], feet[b])
  }
  for (const y of BENTS) faceOf(leg(-1, y), leg(1, y))
}

/** The granite abutment beside 23rd Street and the walls of the fill behind it. The roadways come down between them, open for the map to draw. */
function queensWalls(stone: Part, detail: boolean) {
  const top = (_x: number, y: number) => lowerAt(y) + 0.9, xw = W1 + 0.35, step = detail ? 8 : 40
  footedWall(stone, [-xw, DECK_END], [xw, DECK_END], ground, () => lower(DECK_END) - 1, [0, 1, 0], step)
  for (const s of [-1, 1]) {
    footedWall(stone, [s * xw, FILL_END], [s * xw, DECK_END], ground, top, [s, 0, 0], step)
    footedWall(stone, [s * W1, FILL_END], [s * W1, DECK_END], ground, top, [-s, 0, 0], step)
    band(stone, s * W1, s * xw, stations(FILL_END, DECK_END, detail ? 20 : 50), (y) => top(0, y), (y) => top(0, y) - 0.1, { top: true })
  }
}

/** The elevated railway where it crosses the outline at Queensboro Plaza: two decks on portal bents over the roadways. */
const TRACKS = [
  navd([[11.3, -1331, 20.53], [11.2, -1304, 20.53], [10.9, -1284.7, 20.48], [11, -1258, 20.48], [11.2, -1244.5, 20.48], [12.4, -1231.2, 20.49], [13.4, -1225, 20.5]]),
  navd([[1.8, -1331, 20.59], [2, -1304, 20.52], [1.8, -1277.5, 20.46], [3.1, -1267.6, 20.47], [5.2, -1258, 20.48], [7.4, -1248.8, 20.47], [9.6, -1239.6, 20.48], [12.6, -1227, 20.5]]),
]
function railway(dark: Part, deck: Part, detail: boolean) {
  for (const line of TRACKS) { ribbon(deck, line, 3.4, 0.3); edge(dark, beside(line, 1.8), -0.05, 1.5, detail); edge(dark, beside(line, -1.8), -0.05, 1.5, detail); under(dark, line, 1.8, 0.8) }
  for (const y of detail ? [-1325, -1308, -1291, -1274, -1257, -1240] : [-1325, -1291, -1257]) {
    const x0 = -0.6, x1 = 14.8, z = H(19)
    for (const x of [x0, x1]) bar(dark, [x, y, ground(x, y)], [x, y, z], 0.7, 0.7)
    bar(dark, [x0 - 0.4, y, z - 0.5], [x1 + 0.4, y, z - 0.5], 0.7, 1.1, [0, 1, 0])
  }
}

/**
 * The Manhattan approach from the anchor pier to First Avenue: the granite
 * arcade of Bridgemarket, nine 30 ft bays of round arches under the lower
 * level, then the arch over the avenue; posts along its parapets carry the
 * open steel frame between the two upper roadways.
 */
const MX: Record<number, number> = { [-1]: -18.6, [1]: 19.4 }
const BAY0 = 601.5, BAY1 = 682.5, BAYS = 9
const AVE0 = 690, AVE1 = 720.5 // the avenue's two walls (lidar, within 0.5 m), its full 100 ft apart
const ARC_END = 722
const DOOR = H(19.9) // head of the way through the arcade's last bay, where OSM's footways enter the market
function arcade(stone: Part, panels: Part, glass: Part, cream: Part, dark: Part, detail: boolean) {
  const seg = detail ? 10 : 4, w = (BAY1 - BAY0) / BAYS
  const sideTop = (y: number) => PATH_N(Math.min(y, 700)) - (y > 700 ? (y - 700) * 0.06 : 0)
  for (const s of [-1, 1]) {
    const x = MX[s], n: V3 = [s, 0, 0], top = (y: number) => sideTop(y) - 0.1
    const wall = (a: number, b: number) => footedWall(stone, [x, a], [x, b], ground, (_x, y) => top(y), n, detail ? 10 : 60)
    wall(594, BAY0)
    for (let k = 0; k < BAYS; k++) {
      const a = BAY0 + k * w, c = a + w / 2, R = 3.5
      wall(a, c - R); wall(c + R, a + w)
      const zs = Math.max(ground(x, c - R), ground(x, c + R)) + 5
      for (let i = 0; i < seg; i++) {
        const P = (j: number, r = R): [number, number] => { const th = Math.PI - (Math.PI * j) / seg; return [c + r * Math.cos(th), zs + r * Math.sin(th)] }
        const [ya, za] = P(i), [yb, zb] = P(i + 1)
        face(stone, [x, ya, za], [x, yb, zb], [x, yb, top(yb)], [x, ya, top(ya)], n)
        if (!detail && i) continue
        const sill = (y: number) => (k === BAYS - 1 ? DOOR : ground(x, y))
        if (!detail) face(glass, [x - s * 0.1, c - R, sill(c - R)], [x - s * 0.1, c + R, sill(c + R)], [x - s * 0.1, c + R * 0.75, zs + R * 0.9], [x - s * 0.1, c - R * 0.75, zs + R * 0.9], n)
        else face(glass, [x - s * 0.7, ya, Math.min(sill(ya), za)], [x - s * 0.7, yb, Math.min(sill(yb), zb)], [x - s * 0.7, yb, zb], [x - s * 0.7, ya, za], n)
        if (!detail) continue
        const m: V3 = norm([0, c - (ya + yb) / 2, zs - (za + zb) / 2])
        face(stone, [x, ya, za], [x, yb, zb], [x - s * 0.7, yb, zb], [x - s * 0.7, ya, za], m)
        const [y2, z2] = P(i, R + 0.8), [y3, z3] = P(i + 1, R + 0.8)
        face(panels, [x + s * 0.15, ya, za], [x + s * 0.15, yb, zb], [x + s * 0.15, y3, z3], [x + s * 0.15, y2, z2], n)
      }
      if (!detail) continue
      for (const e of [-1, 1]) face(stone, [x, c + e * R, ground(x, c + e * R)], [x - s * 0.7, c + e * R, ground(x, c + e * R)], [x - s * 0.7, c + e * R, zs], [x, c + e * R, zs], [0, -e, 0])
      // Mullions, the transom, and the pierced tile panel over the arch.
      for (const v of [-1.2, 1.2]) box(panels, ...order(x - s * 0.62, x - s * 0.45), c + v - 0.1, c + v + 0.1, k === BAYS - 1 ? DOOR : ground(x, c), zs + 3.1, { r: 0 })
      box(panels, ...order(x - s * 0.62, x - s * 0.45), c - R, c + R, zs - 0.15, zs + 0.15, { r: 0 })
      const z0 = zs + R + 1.1, z1 = top(c) - 1.5
      if (z1 - z0 > 0.8) face(panels, [x + s * 0.06, c - 3, z0], [x + s * 0.06, c + 3, z0], [x + s * 0.06, c + 3, z1 - 0.15], [x + s * 0.06, c - 3, z1], n)
      footedLoft(stone, ground, [{ plan: rect(x, s, a - 0.6, a + 0.6), z: 'ground' }, { plan: rect(x, s, a - 0.6, a + 0.6), z: top(a) - 0.9 }], 3, false)
    }
    // The arch over First Avenue.
    wall(BAY1, AVE0)
    const c = (AVE0 + AVE1) / 2, R = (AVE1 - AVE0) / 2, m = detail ? 16 : 8
    const zs = H(18.4), rise = Math.min(5.8, top(AVE1) - 1.5 - zs)
    for (let i = 0; i < m; i++) {
      const P = (j: number): [number, number] => { const th = Math.PI - (Math.PI * j) / m; return [c + R * Math.cos(th), zs + rise * Math.sin(th)] }
      const [ya, za] = P(i), [yb, zb] = P(i + 1)
      face(stone, [x, ya, za], [x, yb, zb], [x, yb, top(yb)], [x, ya, top(ya)], n)
      if (s > 0) face(stone, [MX[-1], ya, za], [MX[-1], yb, zb], [MX[1], yb, zb], [MX[1], ya, za], norm([0, (c - (ya + yb) / 2) / R, -0.6]))
    }
    wall(AVE1, ARC_END)
    // The cornice and parapet, outside the walk.
    const ys = stations(594, ARC_END, detail ? w : 32)
    band(stone, x - s * 0.1, x + s * 0.5, ys, (y) => top(y) + (detail ? 0.2 : 1.1), (y) => top(y) - 0.7, { out: true, in: true, top: true, bottom: detail })
    if (detail) { // a balustrade on it
      band(stone, x, x + s * 0.4, ys, (y) => top(y) + 1.2, (y) => top(y) + 0.95, { out: true, in: true, top: true, bottom: true })
      for (const y of stations(594.5, ARC_END - 0.5, 4.7)) box(stone, ...order(x + s * 0.05, x + s * 0.35), y - 0.2, y + 0.2, top(y) + 0.2, top(y) + 0.95, { r: 0, bottom: false })
    }
    // Posts from the parapet to the frame's outer girder.
    const frame = (y: number) => (s < 0 ? UPPER_S : UPPER_N)(y) - 1.2
    for (const y of stations(BAY0, 720, detail ? w : 3 * w)) detail
      ? bar(cream, [x, y, top(y)], [x, y, frame(y) - 0.4], 0.6, 0.7) : flat(cream, [x, y, top(y)], [x, y, frame(y) - 0.4], 0.9, [1, 0, 0])
    band(dark, x - 0.3, x + 0.3, ys.filter((y) => y >= 600), frame, (y) => frame(y) - 1.1, { out: true, in: detail, top: true, bottom: detail })
  }
  for (const y of stations(BAY0, 720, detail ? w : 3 * w)) {
    const z = Math.min(UPPER_S(y), UPPER_N(y)) - 1.7
    bar(dark, [MX[-1], y, z], [MX[1], y, z], 0.5, 1, [0, 1, 0])
  }
  if (detail) for (const x of [-3, 3.4]) band(dark, x - 0.2, x + 0.2, stations(640, 722, w), (y) => upper(y) - 1.2, (y) => upper(y) - 2, { out: true, in: true, top: true })
  // Ends, the arch's flanks, and the floor under the lower roadways.
  const [xa, xb] = [MX[-1], MX[1]]
  { // the way through the last bay
    const c = BAY1 - w / 2, y0 = c - 3.3, y1 = c + 3.3
    footedWall(stone, [xa, y0], [xb, y0], ground, () => DOOR, [0, 1, 0], detail ? 8 : 40)
    footedWall(stone, [xa, y1], [xb, y1], ground, () => DOOR, [0, -1, 0], detail ? 8 : 40)
    face(stone, [xa, y0, DOOR], [xb, y0, DOOR], [xb, y1, DOOR], [xa, y1, DOOR], [0, 0, -1])
  }
  for (const [y, s] of [[BAY0 - 4.6, -1], [AVE0, 1], [AVE1, -1], [ARC_END, 1]] as [number, number][])
    footedWall(stone, [xa, y], [xb, y], ground, () => (y === AVE0 || y === AVE1 ? H(18.4) : sideTop(y) - 0.5), [0, s, 0], detail ? 5 : 40)
  const ys = stations(598, ARC_END, detail ? 20 : 32)
  band(stone, xa, xb, ys, (y) => Math.min(sideTop(y), PATH_S(y)) - 0.5, (y) => sideTop(y) - 0.6, { top: true })
}
const order = (a: number, b: number): [number, number] => (a < b ? [a, b] : [b, a])
/** A pilaster's plan on a side wall. */
const rect = (x: number, s: number, y0: number, y1: number): [number, number][] => {
  const [x0, x1] = order(x - s * 0.1, x + s * 0.45)
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
}

/** The paths over the Manhattan approach, inside the parapets: OSM's lines, lidar heights. */
function approachPaths(deck: Part, detail: boolean) {
  const at = (s: number, xs: [number, number][], y1: number) => {
    const X = piecewise(xs), z = pathAt(s)
    ribbon(deck, stations(594, y1, detail ? 12 : 64).map((y) => [X(y) - OSM_X, y, z(y)] as V3), 3.2, 0.3)
  }
  at(1, [[594, 12], [600, 11.7], [620, 14.9], [640, 16.6], [700, 17]], 704)
  at(-1, [[594, -11.5], [620, -10.6], [640, -9.4], [722, -7.7]], 722)
}

/** Lights: a white lamp on each joint of the top chords, and street lamps beside the upper roadway. */
function lights(lamps: Part, detail: boolean) {
  JOINTS.forEach(([y, z], i) => {
    if (detail ? !MAIN.has(i) : i % 8 !== 2) return
    for (const s of [-1, 1]) if (!isTower(i)) bead(lamps, [s * TX, y, z + 0.8], detail ? 0.6 : 1.5, true)
  })
}

function build(detail: boolean) {
  const [cream, dark, stone, deck, glass, lamps, rail, brace, shade, panels] = Array.from({ length: 10 }, () => new Part())
  for (const t of TOWERS) {
    tower(t, dark, detail ? brace : rail, detail)
    pier(stone, detail ? shade : stone, t.y, t.ledge, t.cap, detail)
  }
  for (const a of ANCHORS) {
    const cap = lower(a.y) - 3.1
    pier(stone, detail ? shade : stone, a.y, cap, cap, detail, { out: 13.5, d: 4.4 })
    for (const s of [-1, 1]) turret(stone, glass, s * 17, a.y, a.top, detail)
  }
  for (const s of [-1, 1]) cantilever(cream, dark, s * TX, detail)
  portals(cream, detail)
  lowerDeck(dark, deck, rail, detail)
  upperDeck(dark, detail)
  viaductTruss(cream, dark, detail)
  skeleton(dark, detail)
  queensWalls(stone, detail)
  steelTowers(cream, stone, detail)
  railway(dark, deck, detail)
  arcade(stone, detail ? panels : stone, glass, cream, dark, detail)
  approachPaths(deck, detail)
  lights(lamps, detail)
  return { cream, dark, stone, deck, glass, lamps, rail, brace, shade, panels }
}

if (import.meta.main) {
  // By night the street lamps on the decks light the trusses from below, most near the roadway.
  const floodlight = (p: V3) => (p[1] < -545 || p[1] > 600 ? 0.12 : Math.max(0.1, 0.5 - Math.max(0, p[2] - upper(p[1])) / 60))
  const CREAM = { ...finish('bridge-cream', 0xe2d5ba), floodlight }
  const DARK: Swatch = finish('bridge-brown', 0x7f706e)
  const GRANITE: Swatch = finish('granite', 0xcfc1a8)
  const SHADE: Swatch = finish('granite-shade', 0xb9ab93)
  const TILE: Swatch = finish('tile', 0xe6e0d2)
  const RAIL: Swatch = finish('bridge-rail', 0x93908c)
  const DECK: Swatch = finish('deck', 0x85878a)
  const LAMP = { name: 'lamp', color: 0xe2d5ba }
  const two = { doubleSided: true }

  const low = build(false), high = build(true)
  const lists = {
    'nyc-queensboro-bridge.glb': [
      { part: low.cream, material: { ...CREAM, floodlight: undefined, ...two } }, { part: merged(low.dark, low.rail), material: { ...DARK, ...two } },
      { part: low.stone, material: GRANITE }, { part: low.deck, material: DECK },
      { part: low.glass, material: PALETTE.window }, { part: low.lamps, material: LAMP },
    ],
    'nyc-queensboro-bridge.detail.glb': [
      { part: high.cream, material: { ...CREAM, ...two } }, { part: merged(high.dark, high.brace), material: { ...DARK, ...two } },
      { part: high.stone, material: GRANITE }, { part: high.shade, material: { ...SHADE, ...two } }, { part: high.panels, material: TILE },
      { part: high.deck, material: DECK }, { part: high.glass, material: PALETTE.window },
      { part: high.rail, material: { ...RAIL, ...two } }, { part: high.lamps, material: LAMP },
    ],
  }
  const limits: Record<string, [number, number]> = {
    'nyc-queensboro-bridge.glb': [6500, 250 * 1024],
    'nyc-queensboro-bridge.detail.glb': [40000, 1536 * 1024],
  }
  const extras = {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin midway between the Roosevelt Island towers, on the river',
    height: H(111.4), bearing: 299.79, elevation: 0, towers: TOWERS.map((t) => t.y),
    roadwayMidIsland: { upper: upper(0), lowerPaths: lower(0) },
  }
  for (const [file, list] of Object.entries(lists)) {
    const [maxTris, maxBytes] = limits[file], tris = countParts(list)
    const glb = writeGlb('Queensboro Bridge', list, extras)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`, list.map((l) => `${l.material.name} ${l.part.triangles}`).join(', '))
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  }
}
