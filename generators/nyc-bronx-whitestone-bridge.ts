/**
 * Bronx-Whitestone Bridge (1939; Othmar Ammann, engineer, with Allston Dana)
 * — procedural, CC0-1.0, no textures.
 * bun generators/nyc-bronx-whitestone-bridge.ts
 *
 * The whole of its OSM outline as one placement, 2.1 km: the suspended spans
 * with both towers, cables, suspenders, stays and the faired plate-girder
 * deck; the two anchorages; and the rebuilt viaducts to the ground at each
 * end. Writes a low model and a detail model (suspenders, floor beams, inner
 * webs, tower grooves and railing), drawn from detailZoom 16 up. Imports the
 * approach helpers from nyc-throgs-neck-bridge.ts.
 *
 * What makes it the Whitestone and not the Throgs Neck: slender towers with
 * two true round arches, one high under a band of small arched openings and
 * one under the deck; flared, ribbed feet; a thin deck with no truss; sail-
 * shaped anchorages. OSM tags it cable-stayed. It is a suspension bridge: the
 * straight stays, two on each cable at each tower, were added after the Tacoma
 * Narrows collapse and are still there in the 2014 lidar and in 2007 photos.
 *
 * The deck is today's. The stiffening trusses of the 1940s, in the 1991
 * photos, came off in the 2000s; wedge-shaped fibreglass fairings replaced
 * them, and the lidar shows their section.
 *
 * Frame: x across the bridge (+x north-east), y along it toward the Bronx, z
 * up, metres; origin midway between the towers. Bearing 334.03: the towers'
 * line is 333.95 on the ellipsoid, and the map's mercator scale turns it by
 * 0.09. Plan distances are the map's (src/roadways.ts, planFrame), so the
 * main span is 701.8 m here; 2,300 ft (701 m) is published.
 *
 * Height. z = NAVD88 + 1.63 (`nav`): z = 0 is the East River as the map lays
 * it; the lidar reads the water at -1.14. Feet on land run to the map's own
 * terrain (Mapterhorn). The map owns the road surface. Roadway built to
 * (NAVD88, lidar): 47.3 m over the main span's middle, 41.5 at the towers,
 * 32.3 at the anchorages' backs, 19.6 and 8.0 at the outline's ends.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March–April 2014, every return within 14 m of
 * the outline): the towers' places, 115.4 m tops, legs 10.1 to 15.15 m from
 * the axis; the cables 11.28 m out, a parabola from 50.77 m; suspenders 12.05 m
 * apart; all four pairs of stays, falling 0.69 and 0.77 m per metre from 111 m;
 * the fairings, from 1.15 m over the road 11 m out to 0.7 m under it 13.75 m
 * out; the anchorages' outline and flanks; the bents of both viaducts
 * and their round columns, 2.8 m thick and 13.2 m from the axis, in the 2017 lidar (NOAA
 * Digital Coast 9306, flown May to July 2017); the walled ramp, whose
 * plan OSM has as a building, from y = 1147.
 *
 * Estimated: the arches' crowns, 104 m and 31 m, from the 1940, 1991 and 2007
 * photos under the lidar's limits; the strut's depth; the piers' plan (OSM)
 * and the feet's flare (photos, lidar plan); the girders' foot 3.3 m under the
 * road (published 11 ft girders). The Queens viaduct was half rebuilt when the
 * 2014 lidar flew: its width is from OSM and NAIP; its last two bents are spaced on
 * from the four the 2017 lidar shows. No open photo shows either viaduct's new
 * bents from below, so they are plain: two columns and a cap. The lidar sees only the
 * outer sides, so a column in the middle can't be ruled out.
 *
 * Night: a bead of light over the cables at every suspender (LED necklace
 * lights, MTA photos of May 2016). No open night photo of this bridge close
 * up was found, so the towers are left dark.
 *
 * Left out: street lamps, the sign gantries, the beacons on the towers.
 *
 * OSM: outline way/392614465; towers way/1016686393 (Bronx), way/1016686394
 * (Queens), height 115; piers way/1016686392, way/1016686395; anchorages
 * way/1016686391, way/1016686396; the Bronx ramp way/1313374916.
 * Published: https://en.wikipedia.org/wiki/Bronx%E2%80%93Whitestone_Bridge
 * (spans, towers 377 ft, girders, stays, trusses, fairings, new viaducts).
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>):
 * - "Whitestone Bridge 2007-2.jpg", Dav5nyc, CC BY-SA 3.0: the towers, faired deck,
 *   stays and paint, 2007;
 * - "Whitestone Bridge.jpg", Daniel Schwen and wife, CC BY-SA 4.0: the portal from
 *   the roadway, 2008;
 * - "BWBafter copy (13720407785).jpg", Metropolitan Transportation Authority, CC BY
 *   2.0: the tower's openings and grooves;
 * - "BW1 (13720411995).jpg", Metropolitan Transportation Authority, CC BY 2.0: the
 *   lower arch, feet and piers;
 * - "SOUTH TOWER IN PERSPECTIVE LOOKING SOUTHWEST - Bronx-Whitestone Bridge...",
 *   Lowe, Jet, Public domain: the Queens tower and anchorage;
 * - "BRONX ANCHORAGE AT NORTH END, LOOKING NORTHWEST - Bronx-Whitestone Bri...",
 *   Lowe, Jet, Public domain: the Bronx anchorage's outline;
 * - "QUEENS TOWER, BRONX-WHITESTONE BRIDGE, NOTE PLATE GIRDER DECK TRUSS AN...",
 *   Lowe, Jet, Public domain: the tower from above;
 * - "BWB Pat Cashin 2008 017 (13720411865).jpg", Metropolitan Transportation
 *   Authority, CC BY 2.0: the Queens anchorage and the deck without its trusses;
 * - "Under BWB Malba jeh.JPG", Jim.henderson, Public domain: the anchorage from
 *   behind;
 * - "BWApproach Center Lane (6902287890).jpg", Metropolitan Transportation
 *   Authority, CC BY 2.0: the rebuilt Bronx viaduct from the tower;
 * - "LED Lights Installed at Bronx-Whitestone Bridge (26383603684).jpg",
 *   Metropolitan Transportation Authority, CC BY 2.0: the lamps and the openings
 *   close up;
 * - "LED Lights Installed at Bronx-Whitestone Bridge (26383711714).jpg",
 *   Metropolitan Transportation Authority, CC BY 2.0: the lamps on the cables.
 * No look-only source was used.
 */
import { Part, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { archWall, box, loftSolid, rim } from './nyc-manhattan-bridge'
import { band, face, groundAt, merged, movedAlong, piecewise, rod, stations, tube, type GroundGrid } from './bridge-kit'
import {
  LAMP, Path, facing, kit, necklace, stripe, viaduct, walledRamp, writeBridge, type Kit, type PathRow, type Viaduct,
} from './nyc-throgs-neck-bridge'

// ---- Plan and profile ------------------------------------------------------------------

/** Roadway's crown over the spans, [|y|, NAVD88], both halves' mean (they agree within 0.2 m). */
const ROAD: [number, number][] = [
  [0, 47.3], [25, 47.33], [50, 47.38], [75, 47.37], [100, 47.3], [125, 47.12], [150, 46.88], [175, 46.54],
  [200, 46.13], [225, 45.62], [250, 44.97], [275, 44.23], [300, 43.38], [325, 42.45], [350, 41.48], [375, 40.53],
  [400, 39.58], [425, 38.62], [450, 37.66], [475, 36.65], [500, 35.61], [525, 34.57], [550, 33.53], [575, 32.56],
  [583, 32.26],
]
/** The approaches' centre lines and crowns, [s, x, y, NAVD88, cross slope]: s runs along the bridge and is y on the spans. */
const QUEENS: PathRow[] = [
  [-899, 0.79, -898.88, 19.56, -0.0082], [-879, 0.77, -878.88, 20.24, -0.0018], [-859, 0.74, -858.88, 21.03, 0.0038], [-839, 0.72, -838.88, 21.84, 0.002], [-819, 0.7, -818.88, 22.64, 0.0014],
  [-799, 0.68, -798.88, 23.44, 0.0014], [-779, 0.66, -778.88, 24.21, 0.0022], [-759, 0.64, -758.88, 25, 0.0044], [-739, 0.62, -738.88, 25.81, 0.0042], [-719, 0.59, -718.88, 26.62, 0.0039],
  [-699, 0.56, -698.88, 27.41, 0.0011], [-679, 0.54, -678.88, 28.19, 0.0048], [-659, 0.47, -658.88, 29.05, -0.0025], [-639, 0.35, -638.88, 29.88, -0.0056], [-619, 0.16, -618.88, 30.71, -0.0016],
  [-599, -0.05, -598.88, 31.54, 0.0053], [-583, -0.21, -582.88, 32.26, -0.0017],
]
const BRONX: PathRow[] = [
  [583, -0.27, 583.12, 32.26, -0.0006], [600, -0.22, 600.12, 31.51, -0.0005], [620, -0.17, 620.12, 30.63, -0.0007], [640, -0.11, 640.12, 29.76, -0.0005], [660, -0.04, 660.12, 28.96, 0.0003],
  [680, 0.03, 680.12, 28.16, -0.0007], [700, 0.11, 700.12, 27.35, -0.0012], [720, 0.17, 720.12, 26.55, -0.0011], [740, 0.18, 740.12, 25.76, -0.0003], [760, 0.19, 760.12, 24.98, 0.0001],
  [780, 0.2, 780.12, 24.23, -0.0005], [800, 0.21, 800.12, 23.48, 0], [820, 0.22, 820.12, 22.72, -0.0006], [840, 0.23, 840.12, 21.96, 0.0006], [860, 0.24, 860.12, 21.21, -0.0004],
  [880, 0.26, 880.12, 20.45, -0.0004], [900, 0.27, 900.12, 19.69, 0.0006], [920, 0.28, 920.12, 18.93, -0.0004], [940, 0.29, 940.12, 18.17, -0.0004], [960, 0.3, 960.12, 17.41, -0.0008],
  [980, 0.31, 980.12, 16.66, -0.0005], [1000, 0.32, 1000.12, 15.91, -0.0001], [1020, 0.33, 1020.12, 15.15, -0.0006], [1040, 0.34, 1040.12, 14.38, 0.0002], [1060, 0.35, 1060.12, 13.67, -0.006],
  [1080, 0.36, 1080.12, 12.94, -0.0102], [1100, 0.37, 1100.12, 12.23, -0.0176], [1120, 0.39, 1120.12, 11.48, -0.0262], [1140, 0.4, 1140.12, 10.72, -0.0381], [1160, 0.44, 1160.12, 9.93, -0.0497],
  [1180, 0.95, 1180.11, 9.19, -0.0536], [1200, 2.15, 1200.07, 8.41, -0.0528], [1211, 3.13, 1211.03, 8.01, -0.0527],
]
// The map's own terrain (Mapterhorn) + 1.63, every 8 m along the approach, from 24 m left of its centre line to 24 m right.
const QUEENS_GROUND: GroundGrid = { y0: -900, x0: -24, step: 8, z: [
  [13.7, 18.5, 17.8, 21.1, 21, 14.1, 12.6], [13.7, 14.7, 19.5, 20, 18.1, 14, 12.6], [13.7, 14, 13.9, 13.7, 13.4, 12.9, 12.5], [13.7, 14.1, 14, 13.9, 13.9, 13.4, 12.7],
  [13.8, 14, 14.2, 14.1, 13.9, 13.4, 12.6], [13.8, 14, 14.1, 14.1, 14.1, 13.9, 13], [13.9, 14.1, 14, 13.9, 13.8, 13.8, 12.9], [13.9, 14.2, 14.1, 13.9, 13.8, 13.8, 13.2],
  [13.9, 14.2, 14.2, 14, 13.8, 13.5, 13.2], [14, 14.3, 14.3, 14.1, 14, 13.6, 13.4], [14, 14.4, 14.3, 14.2, 14.1, 13.9, 13.7], [14, 14.2, 14.3, 14.3, 14.3, 13.7, 13.3],
  [14.1, 14.2, 14.1, 14.1, 14, 13.8, 13.4], [14.1, 14.1, 14, 14, 13.9, 13.7, 13.6], [14.2, 13.9, 13.8, 13.8, 13.8, 13.7, 13.6], [14.1, 14, 13.8, 13.8, 14, 13.8, 13.7],
  [14.1, 14, 13.9, 13.8, 13.8, 13.4, 13.4], [14, 13.9, 13.6, 13.6, 13.5, 13.4, 13.4], [13.9, 13.8, 13.4, 13.4, 13.4, 13.4, 13.3], [13.9, 13.8, 13.6, 13.7, 13.8, 13.5, 13.2],
  [14, 13.8, 13.4, 13.5, 13.4, 13.4, 13.4], [13.8, 13.8, 13.4, 13.4, 13.3, 13.4, 13.4], [13.8, 13.6, 13.4, 13.4, 13.5, 13.4, 13.4], [13.6, 13.6, 13.7, 13.8, 13.6, 13.4, 13.4],
  [13.6, 13.7, 13.5, 13.4, 13.4, 13.4, 13.5], [13.5, 13.6, 13.5, 13.5, 13.5, 13.4, 13.5], [13.5, 13.4, 13.5, 13.4, 13.2, 12.9, 12.8], [13.3, 13.3, 13.4, 13.3, 13, 12.7, 12.5],
  [13.1, 13, 13.1, 13.1, 12.8, 12.5, 12.5], [12.9, 12.9, 12.9, 12.8, 12.5, 12.2, 12.1], [12.7, 12.6, 12.7, 12.6, 12.3, 11.4, 10.9], [12.7, 12.6, 12.8, 12.4, 11.1, 9.9, 9.4],
  [12.6, 12.3, 12.2, 10.8, 9.6, 8.3, 7.8], [8.9, 9.6, 10.4, 10, 8.5, 7.1, 6.5], [6.4, 7.1, 7.3, 7.1, 6.8, 6.5, 5.8], [5.1, 7.1, 7.1, 6.8, 6.4, 6, 5.3],
  [3.6, 5.3, 5.7, 5.8, 5.8, 5.5, 5.2], [2.8, 4.5, 4.6, 4.7, 4.8, 4.9, 4.6], [2.4, 4.3, 4.5, 4.5, 4.5, 4.5, 4.3], [1.8, 4, 4.1, 4.2, 4.3, 4.4, 4.1],
  [1.4, 3.9, 4, 4.1, 4.2, 4.3, 4], [1.3, 3.7, 3.9, 4, 4.2, 4.3, 4], [1.3, 3.6, 4, 4.3, 4.4, 4.6, 4.2], [1.3, 4.5, 4.8, 4.8, 4.8, 4.6, 4.3],
  [1.1, 4.2, 4.5, 4.4, 4.2, 4.5, 3.8],
] }
const BRONX_GROUND: GroundGrid = { y0: 552, x0: -24, step: 8, z: [
  [5, 5.1, 5.3, 5.2, 5.1, 5.1, 5], [4.9, 5.2, 5.2, 5.2, 5.2, 5.1, 5], [5, 5.2, 5.2, 5.3, 5.3, 5.3, 5], [5, 5.3, 5.3, 5.4, 5.4, 5.4, 5],
  [4.9, 5.2, 5.3, 5.3, 5.3, 5.3, 5], [5, 5.3, 5.4, 5.4, 5.4, 5.4, 4.9], [5, 5.3, 5.3, 5.3, 5.4, 5.4, 5], [5, 5.3, 5.3, 5.3, 5.3, 5.3, 5],
  [4.9, 5, 5.1, 5.1, 5.2, 5.2, 5.1], [4.9, 4.9, 5, 5.2, 5.4, 5.7, 5.3], [4.9, 4.8, 4.8, 5, 5.3, 5.6, 5.3], [4.9, 4.9, 5, 5.2, 5.4, 5.5, 5.3],
  [4.8, 4.9, 5.1, 5.2, 5.4, 5.6, 5], [4.8, 4.8, 5, 5.2, 5.4, 5.6, 4.8], [4.8, 4.8, 5, 5.3, 5.5, 5.7, 4.6], [4.7, 4.8, 5.1, 5.3, 5.6, 5.8, 4.6],
  [4.7, 4.7, 5, 5.3, 5.6, 5.8, 4.6], [4.5, 4.6, 4.9, 5.2, 5.5, 5.8, 4.7], [4.6, 4.8, 5, 5.2, 5.4, 5.7, 4.7], [4.7, 4.9, 5.1, 5.3, 5.5, 5.8, 4.7],
  [4.6, 4.9, 5.2, 5.4, 5.7, 5.8, 4.7], [4.7, 4.9, 5.2, 5.4, 5.7, 5.8, 4.6], [4.6, 4.8, 5.1, 5.3, 5.5, 5.7, 4.7], [4.6, 4.8, 5.1, 5.2, 5.4, 5.6, 4.7],
  [4.6, 4.8, 5.1, 5.3, 5.5, 5.7, 4.8], [4.6, 4.9, 5.1, 5.4, 5.6, 5.8, 5], [4.6, 4.8, 5.1, 5.3, 5.5, 5.7, 5], [4.6, 4.9, 5.1, 5.3, 5.6, 5.8, 5.1],
  [4.5, 4.9, 5.1, 5.3, 5.5, 5.7, 5.2], [4.5, 4.9, 5.1, 5.4, 5.6, 5.7, 5.2], [4.5, 4.9, 5.1, 5.3, 5.5, 5.7, 5.1], [4.5, 4.9, 5.2, 5.4, 5.6, 5.7, 5.1],
  [4.6, 4.8, 5, 5.3, 5.5, 5.7, 5], [4.5, 4.8, 4.9, 5.1, 5.3, 5.5, 5], [4.6, 4.8, 5, 5.3, 5.5, 5.7, 5], [4.6, 4.9, 5.1, 5.3, 5.5, 5.6, 5],
  [4.5, 5, 5.2, 5.3, 5.5, 5.6, 5], [4.5, 5, 5.2, 5.4, 5.5, 5.6, 5], [4.5, 4.9, 5, 5.2, 5.4, 5.6, 5.2], [4.4, 4.9, 5.1, 5.4, 5.6, 5.8, 5.2],
  [4.4, 4.9, 5.1, 5.3, 5.5, 5.7, 5.2], [4.4, 4.8, 5.1, 5.3, 5.6, 5.7, 5.2], [4.2, 4.7, 4.9, 5.2, 5.5, 5.7, 5.2], [4.2, 4.8, 5.1, 5.3, 5.6, 5.8, 5.3],
  [4.3, 4.8, 5, 5.2, 5.5, 5.7, 5.3], [4.3, 4.8, 5, 5.3, 5.5, 5.8, 5.3], [4.3, 4.8, 5, 5.3, 5.6, 5.8, 5.4], [4.2, 4.6, 4.9, 5.2, 5.5, 5.8, 5.4],
  [4.3, 4.8, 5, 5.3, 5.5, 5.7, 5.4], [4.3, 4.8, 5, 5.2, 5.4, 5.7, 5.4], [4.3, 4.9, 5.1, 5.3, 5.5, 5.7, 5.4], [4.4, 4.8, 5.1, 5.4, 5.6, 5.7, 5.4],
  [4.3, 4.7, 4.9, 5.2, 5.5, 5.7, 5.2], [4.3, 4.7, 4.9, 5.1, 5.3, 5.6, 5.3], [4.3, 4.8, 4.9, 5.1, 5.2, 5.5, 5.1], [4.4, 4.8, 5.1, 5.3, 5.6, 5.8, 5.1],
  [4.3, 4.8, 5, 5.2, 5.5, 5.7, 5.2], [4.3, 4.8, 5.1, 5.3, 5.6, 5.5, 5.2], [4.4, 4.8, 5, 5.2, 5.4, 5.6, 5.3], [4.4, 4.7, 5, 5.3, 5.6, 5.6, 5.4],
  [4.4, 4.8, 5.1, 5.3, 5.6, 5.6, 5.4], [4.4, 4.8, 5.1, 5.3, 5.6, 5.7, 5.5], [4.3, 4.9, 5.1, 5.3, 5.6, 5.7, 5.5], [4.4, 4.9, 5.1, 5.4, 5.6, 5.8, 5.5],
  [4.4, 4.8, 4.9, 5, 5.2, 5.7, 5.6], [4.4, 4.8, 5.2, 5.4, 5.7, 5.7, 5.6], [4.4, 4.8, 5, 5.3, 5.5, 5.7, 5.5], [4.2, 4.8, 5, 5.2, 5.5, 5.6, 5.5],
  [4.6, 4.8, 5.1, 5.3, 5.5, 5.7, 5.5], [4.6, 4.8, 4.9, 5.1, 5.3, 5.6, 5.5], [4.6, 4.7, 4.9, 5.1, 5.3, 5.4, 5.3], [4.5, 4.6, 4.7, 4.8, 4.9, 5, 5],
  [4.4, 4.4, 4.5, 4.6, 4.7, 4.6, 4.8], [4.2, 4.1, 4.3, 4.3, 4.4, 4.2, 4.4], [4, 4.4, 4.2, 4.3, 4.2, 4.1, 4.1], [4.1, 4.5, 6.9, 7.4, 7.8, 4.5, 4],
  [4.4, 6.6, 11.9, 11.6, 11.1, 6.3, 4.1], [4.4, 6.8, 11.7, 11.2, 10.8, 5.7, 4.2], [4.4, 6.5, 11.3, 11, 10.5, 5.8, 4.3], [4.4, 5.9, 11.1, 10.7, 10.2, 5.7, 4.4],
  [4.4, 6.6, 10.7, 10.3, 9.9, 5.8, 4.6], [4.3, 6.6, 10.4, 10, 9.6, 6, 4.8], [4.7, 6.3, 10.2, 9.7, 9.3, 5.5, 4.8], [5.2, 6.5, 9.9, 9.4, 9, 5.9, 4.8],
] }
/** NAVD88 to the model: z = 0 is the river as the map lays it. */
const LIFT = 1.63
const nav = (h: number) => h + LIFT
const crown = piecewise(ROAD)
const road = (y: number) => nav(crown(Math.abs(y)))
const queens = new Path(QUEENS, LIFT), bronx = new Path(BRONX, LIFT)

const TY = 350.9                 // towers at y = ±TY
const CLEAR = 2.3                // the deck stops this far from a tower's centre line
const FRONT = 564                // the girders run into the anchorages here
const CABLE_X = 11.28, CABLE_R = 0.52
const cable = (y: number) => {
  const a = Math.abs(y)
  return nav(a <= TY ? 50.77 + 5.1e-4 * a * a : 4.75e-4 * a * a - 0.7947 * a + 333.2)
}
const CABLE_END = 569.5          // the cable goes in at the top of the anchorage's wing
const HANGER = 12.05
const spans: [number, number][] = [[-FRONT, -TY - CLEAR], [-TY + CLEAR, TY - CLEAR], [TY + CLEAR, FRONT]]
/** The straight stays from the towers' tops to the deck, both sides of each tower: height at the tower and fall per metre. */
const STAYS = { main: [111.0, 0.693, 93.5], side: [111.5, 0.77, 94] } as const

// ---- Towers ------------------------------------------------------------------------------

/** One tower on its pier, centred on y = 0. */
function tower(k: Kit) {
  const PIER = nav(4.7), HEAD = nav(115.4), SKIRT = nav(9.6)
  const XI = 10.1, XO = 15.15
  const yd = (z: number) => 1.95 - (0.55 * (z - PIER)) / (HEAD - PIER)
  for (const s of [-1, 1]) {
    const mm = (a: number, b: number): [number, number] => [Math.min(s * a, s * b), Math.max(s * a, s * b)]
    // Pier block, its corners cut; the flared foot; the leg.
    const [p0, p1] = mm(8.5, 18.8)
    box(k.stone, p0, p1, -5.4, 5.4, 0, PIER, { r: 1.8, top: 0.3, bottom: false })
    const ring = (a: number, b: number, h: number, z: number) => { const [l, r] = mm(a, b); return rim(l, r, -h, h, 0.3, z) }
    loftSolid(k.steel, [ring(9.0, 17.4, 4.5, PIER), ring(XI - 0.1, XO + 0.25, yd(SKIRT) + 0.25, SKIRT)], [false, true])
    loftSolid(k.steel, [ring(XI, XO, yd(SKIRT), SKIRT - 0.1), ring(XI, XO, yd(HEAD), HEAD)], [false, true])
    // The openings between the ribs of the foot.
    const n = k.detail ? 5 : 3
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n
      for (const d of [-1, 1]) {
        const h = yd(SKIRT) + 0.25, lean = (4.5 - h) / (SKIRT - PIER)
        const p = (f: number): V3 => {
          const x0 = 9.0 + (XI - 0.1 - 9.0) * f, x1 = 17.4 + (XO + 0.25 - 17.4) * f
          return [s * (x0 + (x1 - x0) * t), d * (4.5 + (h - 4.5) * f), PIER + (SKIRT - PIER) * f]
        }
        stripe(k.shade, p(0.2), p(0.8), k.detail ? 0.55 : 0.9, [0, d, lean], 0.05)
      }
    }
    if (k.detail) for (const y of [-0.8, 0, 0.8]) stripe(k.shade, [s * XO, y, SKIRT + 0.5], [s * XO, y * 0.85, HEAD - 1], 0.22, [s, 0, 0])
  }
  box(k.stone, -8.7, 8.7, -3.3, 3.3, 0, nav(3.4), { r: 0, bottom: false })
  // The head: a round arch, 104 m to its crown, under a band of small arched openings.
  const seg = k.detail ? 16 : 10, HY = 1.25, zs = nav(94)
  archWall(k.steel, k.shade, -XI - 0.1, XI + 0.1, -HY, HY, 0, zs, XI - 0.1, HEAD, seg)
  face(k.steel, [-XI - 0.1, -HY, HEAD], [XI + 0.1, -HY, HEAD], [XI + 0.1, HY, HEAD], [-XI - 0.1, HY, HEAD], [0, 0, 1])
  // The strut under the deck, over a second round arch.
  archWall(k.steel, k.shade, -XI - 0.1, XI + 0.1, -HY - 0.2, HY + 0.2, 0, nav(21), XI - 0.1, road(TY) - 3.55, seg)
  const arch = (x: number) => zs + Math.sqrt((XI - 0.1) ** 2 - x * x)
  for (const d of [-1, 1]) {
    for (const x of [-7.75, -4.65, -1.55, 1.55, 4.65, 7.75]) {
      const y = d * (HY + 0.05), z0 = nav(111.7), z1 = nav(113), r = k.detail ? 0.5 : 0.62
      face(k.shade, [x - r, y, z0], [x + r, y, z0], [x + r, y, z1], [x - r, y, z1], [0, d, 0])
      const pts = stations(0, Math.PI, Math.PI / (k.detail ? 6 : 3)).map((a): V3 => [x + r * Math.cos(a), y, z1 + r * Math.sin(a)])
      for (let i = 1; i + 1 < pts.length; i++) k.shade.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [[0, d, 0], [0, d, 0], [0, d, 0]])
    }
    for (const x of k.detail ? [-9.25, -6.2, -3.1, 0, 3.1, 6.2, 9.25] : [-6.2, 0, 6.2])
      stripe(k.shade, [x, d * HY, arch(x) + 0.4], [x, d * HY, HEAD - 0.3], k.detail ? 0.2 : 0.35, [0, d, 0], 0.05)
  }
  if (k.detail) {
    const z = HEAD + 1.1
    for (const d of [-1, 1]) for (const zz of [z, z - 0.55]) rod(k.steel, [-XO + 0.3, d * 1.15, zz], [XO - 0.3, d * 1.15, zz], 0.07, 3)
    for (const x of stations(-XO + 0.3, XO - 0.3, 3.1)) for (const d of [-1, 1]) rod(k.steel, [x, d * 1.15, HEAD - 0.05], [x, d * 1.15, z], 0.07, 3)
  }
}

// ---- Anchorages ----------------------------------------------------------------------------

/** The wings' outline from the side, [distance from midspan, NAVD88]: a steep river face, a rounded top, a back curving down to the ground. */
const WING: [number, number][] = [
  [560.0, 3.0], [567.4, 34.6], [568.6, 36.0], [570.5, 36.2], [574.5, 35.0], [579, 33.0], [584.5, 30.0], [590.5, 26.4], [596.5, 21.4], [602, 15.9], [607, 9.9], [611.3, 5.0],
]

function anchorage(k: Kit, sy: number, ground: (s: number, off: number) => number) {
  const pts = (k.detail ? WING : WING.filter((_, i) => ![2, 5, 8, 10].includes(i))).map(([a, z]): [number, number] => [a, nav(z)])
  /** Extrude an outline between two flanks whose offset may lean with height; its foot runs down to the ground. */
  const slab = (out: [number, number][], xi: number, xo: (z: number) => number, sides: number[]) => {
    const g = (x: number, a: number) => Math.max(0, ground(sy * a, x) - 0.1)
    const n = out.length, a0 = out[0][0], a1 = out[n - 1][0]
    for (const s of sides) {
      const at = (z: number, inner: boolean) => s * (inner ? xi : xo(z))
      for (const inner of [false, true]) {
        const q = (a: number, z: number): V3 => [at(z, inner), sy * a, z], hint: V3 = [inner ? -s : s, 0, 0]
        // The flank, in strips from the outline down to the ground.
        const top = piecewise(out), cuts = [...new Set([...out.map((p) => p[0]), ...stations(a0, a1, 8)])].sort((u, v) => u - v)
        for (let i = 0; i + 1 < cuts.length; i++) {
          const [a, b] = [cuts[i], cuts[i + 1]], x = at(5, inner), low = (c: number) => Math.min(g(x, c), top(c))
          facing(k.stone, q(a, low(a)), q(b, low(b)), q(b, top(b)), q(a, top(a)), hint)
        }
      }
      for (let i = 0; i + 1 < n; i++) {
        const [[a, z], [b, w]] = [out[i], out[i + 1]]
        facing(k.stone, [at(z, true), sy * a, z], [at(w, true), sy * b, w], [at(w, false), sy * b, w], [at(z, false), sy * a, z], [0, sy * (z - w), b - a])
      }
      for (const [[a, z], d] of [[out[0], -1], [out[n - 1], 1]] as const)
        facing(k.stone, [at(z, true), sy * a, Math.min(z, g(at(z, true), a))], [at(z, false), sy * a, Math.min(z, g(at(z, false), a))], [at(z, false), sy * a, z], [at(z, true), sy * a, z], [0, d * sy, 0])
    }
  }
  slab(pts, 10.45, (z) => 16.9 - (2.5 * (z - 4)) / 34, [-1, 1])
  // Between the wings, under the roadway, set back from both faces.
  const mid = pts.map(([a, z]): [number, number] => [a < 580 ? a + 2.5 : a - 3, z]).map(([a, z]): [number, number] => [a, Math.min(z, road(Math.min(a, 583)) - 0.55 - Math.max(0, a - 583) * 0.04)])
  slab(mid, 0, () => 10.5, [-1, 1])
  if (k.detail) for (const s of [-1, 1]) for (const a of [574.5, 590.5]) {
    const z1 = Math.min(piecewise(pts)(a), nav(28)) - 0.6, x = (z: number) => s * (16.9 - (2.5 * (z - 4)) / 34)
    stripe(k.shade, [x(nav(5)), sy * a, nav(5)], [x(z1), sy * a, z1], 0.4, [s, 0, 0.07], 0.06)
  }
}

// ---- Build ---------------------------------------------------------------------------------

const steel: Swatch = finish('whitestone-pale-grey', 0xc3cfd0)
const shade: Swatch = finish('whitestone-shade', 0x87949a)
const concrete: Swatch = finish('pier-concrete', 0xcfc6b6)

const ground = (g: GroundGrid) => (s: number, off: number) => groundAt(g, off, s)
const gQ = ground(QUEENS_GROUND), gB = ground(BRONX_GROUND)
const EDGE_Q: Viaduct['edges'] = [piecewise([[-899, -16.4], [-592, -16.0], [-584, -10.95]]), piecewise([[-899, 15.0], [-592, 15.0], [-584, 10.95]])]
const EDGE_B: Viaduct['edges'] = [piecewise([[584, -10.95], [592, -15.8], [1211, -16.4]]), piecewise([[584, 10.95], [592, 15.6], [1211, 15.6]])]
/** Round columns, two to a bent, their outer faces 14.65 m from the axis: read off the 2017 lidar on 9 Bronx bents and 4 Queens ones. */
const COL_X = 13.2, COL_R = 1.4
const QUEENS_BENTS = [-634, -679.2, -723.4, -767, -811, -855]
const BRONX_BENTS = [634.7, 683.5, 731.7, 780, 822.4, 867, 908, 948.2, 988.1, 1028, 1067.6, 1107.7]
const ABUT = { q: -893, b: 1147 }

/** The deck's edge, [|x|, metres from the road]: the parapet's inner face, the fairing's ridge, its nose, and its foot under the plate girder. */
const SECTION = { inner: 10.75, ridge: [11.0, 1.15], nose: [13.75, -0.7], foot: [11.5, -3.3] } as const

/** Round columns under a bent's cap, their feet on the ground. */
function columns(k: Kit, path: Path, bents: number[], ground: Viaduct['ground']) {
  const n = k.detail ? 14 : 8
  for (const s of bents) for (const o of [-COL_X, COL_X]) {
    const [cx, cy] = path.at(s, o), top = path.road(s, o) - 3.2 - 1.85
    const foot = Math.max(0, Math.min(...[-1, 1].flatMap((a) => [-1, 1].map((b) => ground(s + a, o + b)))))
    const at = (i: number, z: number): V3 => [cx + COL_R * Math.cos((2 * Math.PI * i) / n), cy + COL_R * Math.sin((2 * Math.PI * i) / n), z]
    const out = (i: number): V3 => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n), 0]
    for (let i = 0; i < n; i++) {
      k.stone.tri(at(i, foot), at(i + 1, foot), at(i + 1, top), undefined, undefined, undefined, [out(i), out(i + 1), out(i + 1)])
      k.stone.tri(at(i, foot), at(i + 1, top), at(i, top), undefined, undefined, undefined, [out(i), out(i + 1), out(i)])
    }
  }
}

function make(detail: boolean) {
  const k = kit(detail), t = kit(detail)
  tower(t)
  for (const key of ['steel', 'shade', 'stone', 'web'] as const) k[key] = merged(k[key], movedAlong(t[key], -TY), movedAlong(t[key], TY))
  anchorage(k, -1, gQ)
  anchorage(k, 1, gB)

  for (const span of spans) {
    const ys = stations(span[0], span[1], detail ? 15 : 45), { inner, ridge, nose, foot } = SECTION
    for (const s of [-1, 1]) {
      const r = (x: number, dz: number) => (y: number): V3 => [s * x, y, road(y) + dz]
      const sheet = (p: Part, a: (y: number) => V3, b: (y: number) => V3, hint: V3) => {
        for (let i = 0; i + 1 < ys.length; i++) facing(p, a(ys[i]), a(ys[i + 1]), b(ys[i + 1]), b(ys[i]), hint)
      }
      sheet(k.steel, r(inner, -0.35), r(inner, 1.15), [-s, 0, 0])
      sheet(k.steel, r(inner, 1.15), r(ridge[0], ridge[1]), [0, 0, 1])
      sheet(k.steel, r(ridge[0], ridge[1]), r(nose[0], nose[1]), [s, 0, 1])
      sheet(k.shade, r(nose[0], nose[1]), r(foot[0], foot[1]), [s, 0, -1])
      if (detail) {
        // The girder's bottom flange and inner web.
        sheet(k.steel, r(foot[0] + 0.15, foot[1]), r(foot[0] - 0.75, foot[1]), [0, 0, -1])
        sheet(k.shade, r(foot[0] - 0.75, foot[1]), r(foot[0] - 0.75, -1.2), [-s, 0, 0])
      }
      for (const [y, d] of [[span[0], -1], [span[1], 1]]) {
        const pts = [r(inner, -0.35)(y), r(inner, 1.15)(y), r(ridge[0], ridge[1])(y), r(nose[0], nose[1])(y), r(foot[0], foot[1])(y), r(inner, foot[1])(y)]
        for (let i = 1; i + 1 < pts.length; i++) k.shade.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [[0, d, 0], [0, d, 0], [0, d, 0]])
      }
    }
    const f = foot[0] - (detail ? 0.75 : 0), dz = detail ? -1.2 : foot[1]
    band(k.shade, -f, f, ys, road, (y) => road(y) + dz, { bottom: true })
    if (detail) for (let i = Math.ceil((span[0] + 1) / (HANGER / 2)); i * (HANGER / 2) < span[1] - 1; i++) {
      const y = (i * HANGER) / 2
      band(k.shade, -f, f, [y - 0.2, y + 0.2], () => road(y) - 1.2, () => road(y) - 2.6, { out: true, in: true, bottom: true, ends: true })
    }
  }

  const n = Math.floor((FRONT - 6) / HANGER), hangers = Array.from({ length: 2 * n + 1 }, (_, i) => (i - n) * HANGER).filter((y) => Math.abs(Math.abs(y) - TY) > 5)
  for (const s of [-1, 1]) {
    const step = detail ? 12 : 50
    const line = [...new Set([...stations(-CABLE_END, -TY, step), ...stations(-TY, TY, step), ...stations(TY, CABLE_END, step)])]
    tube(k.steel, line.map((y): V3 => [s * CABLE_X, y, cable(y)]), CABLE_R, detail ? 8 : 5)
    if (detail) for (const y of hangers) if (cable(y) - road(y) > 2) rod(k.steel, [s * CABLE_X, y, road(y) + 0.9], [s * CABLE_X, y, cable(y)], 0.17, 4)
    necklace(k, s * CABLE_X, detail ? hangers : hangers.filter((_, i) => i % 4 === 1), cable)
    for (const sy of [-1, 1]) for (const [dir, [z, fall, run]] of [[-1, STAYS.main], [1, STAYS.side]] as const)
      rod(k.steel, [s * CABLE_X, sy * (TY + dir * 1), nav(z - fall)], [s * CABLE_X, sy * (TY + dir * run), nav(z - fall * run)], detail ? 0.16 : 0.24, detail ? 4 : 3)
  }

  viaduct(k, { path: queens, from: ABUT.q, to: -584, edges: EDGE_Q, edge: 'stone', inset: 2.4, depth: 3.2, bents: QUEENS_BENTS.map((s) => ({ s, cols: [] })), col: [1.3, 1.1], cap: 'beam', ground: gQ })
  viaduct(k, { path: bronx, from: 584, to: ABUT.b, edges: EDGE_B, edge: 'stone', inset: 2.4, depth: 3.2, bents: BRONX_BENTS.map((s) => ({ s, cols: [] })), col: [1.3, 1.1], cap: 'beam', ground: gB })
  columns(k, queens, QUEENS_BENTS, gQ)
  columns(k, bronx, BRONX_BENTS, gB)
  walledRamp(k, queens, -899, ABUT.q, EDGE_Q, gQ, [-899, ABUT.q], false)
  walledRamp(k, bronx, ABUT.b, 1211, EDGE_B, gB, [ABUT.b, 1211])
  // The parapets run on between the anchorages' wings.
  for (const s of [-1, 1]) for (const [a, b] of [[FRONT, 584], [-584, -FRONT]])
    band(k.stone, s * 10.45, s * 10.95, stations(a, b, 25), (y) => road(y) + 1.05, (y) => road(y) - 0.32, { out: true, in: true, top: true })
  return [
    { part: k.steel, material: { ...steel, doubleSided: true } }, { part: k.shade, material: shade },
    { part: k.stone, material: concrete }, { part: k.lamp, material: LAMP },
  ]
}

if (import.meta.main) await writeBridge('nyc-bronx-whitestone-bridge', 'Bronx-Whitestone Bridge', make, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin midway between the towers, on the water',
  bearing: 334.03, elevation: 0, towers: [-TY, TY], datum: 'z = NAVD88 + 1.63', roadMidspan: road(0), roadAtTowers: road(TY),
})
