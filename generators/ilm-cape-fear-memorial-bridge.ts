/**
 * Cape Fear Memorial Bridge (1969), US 17 / US 76 / US 421 over the Cape
 * Fear River at Wilmington, North Carolina: procedural, CC0-1.0, no textures.
 * bun generators/ilm-cape-fear-memorial-bridge.ts
 *
 * A steel vertical-lift bridge, drawn lowered and open to traffic: a 408 ft
 * through-truss lift span with a polygonal top chord between two braced steel
 * towers, each crowned by a pale metal-clad machinery house with two raking
 * sheave hoods over the channel, a concrete counterweight hanging under it,
 * and a pair of solid concrete shafts joined over an arched opening below.
 * The operator's house wraps the Wilmington tower at portal height. The
 * approaches are green plate girders on concrete bents, about 410 m long on
 * the Eagles Island side and 370 m on the Wilmington side, where an entrance
 * lane and the exit ramp to South Third Street widen the deck. Nothing is
 * drawn at road level: the map draws the carriageways.
 *
 * Frame: x across (toward 203.8, downstream), y along the bridge (bearing
 * 113.83, toward Wilmington), z up, metres. Origin at the middle of the lift
 * span on the bridge's OSM centre line, -77.9517221, 34.2274304. z = 0 is the
 * river in the map's terrain (Mapterhorn, -0.63 m NAVD88), so every lidar
 * height is used +0.63. elevation 0.
 *
 * OSM (© OpenStreetMap contributors, checked 2026-12-26): the
 * man_made=bridge outline way/705999580 (Q5034790), y = -481 to +155 and
 * 18 m wide; the bridge=yes carriageways 16692367, 1159083263, 1159083261,
 * 138147807 (eastbound) and 1159083260, 1159083262, 48894395 (westbound),
 * which run on past the outline to y = +447; the exit ramp 16682281. The
 * outline stops at the riverbank on the Wilmington side, 290 m short of the
 * real end; the model draws the whole viaduct and the ramp. The lidar puts
 * the real deck 1.2 m (west end) to 2.5 m (east end) south of the OSM lines.
 * The model stands on OSM's lines, where the map draws the roads.
 *
 * Lidar (measured; USGS 3DEP NC_HurFlo_NOAA_14_2020, all returns within 28 m
 * of the axis): the roadway profile ROAD (every 15 m; 22.97 m NAVD88 at
 * mid-span, falling at about 4 % west and 2 % east); truss panel points
 * 10.36 m apart (12 panels, 124.4 m, the published 408 ft) and the heights of
 * its top chord; the towers' plan, bracing levels, machinery house, hoods
 * and portals; the operator's house; the tower piers and their timber
 * fenders; the deck edges, railings, median barrier; most lamp posts; the
 * columns of the bents at y = -278, -258, -228, -190, -152, -114, +114,
 * +156, +197, +239, +315, +356 and +408; the ramp's heights and width.
 * Ground: Mapterhorn z15 (tools/terrain.ts grid, 5 m), in GROUND_W and _E.
 *
 * Published (Wikipedia, "Cape Fear Memorial Bridge"): built 1967-69, lift
 * span 408 ft (124 m), lifts to 135 ft (41 m) clearance.
 *
 * Photos (EVIDENCE, Wikimedia Commons):
 * - NCDOTcommunications, "BRIDGE 2024-05-07 Cape Fear Memorial Bridge Press
 *   Conf-" 401-1, 410-4, 421-7, 431-12, 476-25 and 499-36 .jpg, CC BY 2.0:
 *   both towers, the truss, the operator's house, piers, girders and bents
 *   from the Wilmington bank north of the bridge, the colours;
 *   https://commons.wikimedia.org/wiki/File:BRIDGE_2024-05-07_Cape_Fear_Memorial_Bridge_Press_Conf-410-4.jpg
 * - NCDOTcommunications, "2024-01-30-work-platform-cape-fear-memorial-bridge
 *   .jpg", CC BY 2.0: the underside and the open east pier, at night;
 * - DiscoA340, "Cape Fear Memorial Bridge (<month> 2023) <nn>.jpg" (May 02
 *   and 07, June 01, 04 and 08, July 03 and 06, December 04), CC BY-SA 4.0:
 *   the towers square on from both approaches, railings, median, lamp posts;
 *   https://commons.wikimedia.org/wiki/File:Cape_Fear_Memorial_Bridge_(May_2023)_02.jpg
 * - Idawriter, "Bridge - panoramio (41).jpg", CC BY-SA 3.0, and DiscoA340,
 *   "Cape Fear Memorial Bridge seen from Battleship North Carolina.jpg",
 *   CC BY-SA 4.0: both towers and the truss from upstream, the hoods.
 * NAIP (USGS, public domain): the ramp and the streets under the east viaduct.
 *
 * Estimated: the bents hidden from the lidar (spaced 20.4 m like those beside
 * them on the west; on the east placed clear of South Front and South Third
 * Streets); girder depth 2.2 m and spacing, caps 1.5 m deep, column shapes
 * (photos); counterweights 15.6 x 5 x 6.5 m (photos); member sizes, a little
 * heavier than real; the bracing below the portals; a few lamp posts filled
 * in at the measured rhythm.
 *
 * Status: standing and open to traffic as photographed. The deck of the lift
 * span was replaced in early 2024 (NCDOT preservation project). NCDOT plans
 * a replacement (HB-0039; environmental assessment August 2026, comments on
 * a movable and a 135 ft fixed design to 4 December 2026); no preferred
 * design, contract or construction start was found in December 2026.
 *
 * Night: the operator's house and machinery-house windows glow; no photo
 * shows the steel floodlit, so it stays dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { face, piecewise, stations, strip, tube } from './bridge-kit'
import { finish, PALETTE } from './palette'
import { beam, box } from './pdx-hawthorne-bridge'

// ---- Ground: the map's terrain over its water, 5 m apart: rows along y from -490 and +95, columns across x from -15 and -20
const GROUND_W: number[][] = [
  [7.6, 8.8, 8.8, 8.8, 8.7, 8.7, 8.1],
  [7.5, 8.7, 9, 9, 8.9, 8.8, 8.1],
  [6.4, 7.3, 7.4, 7.4, 7.4, 7.3, 7],
  [4.3, 4.7, 4.6, 4.6, 4.6, 4.6, 4.5],
  [2.2, 2.2, 2.1, 2.2, 2.2, 2.2, 2.3],
  [1.5, 1.5, 1.4, 1.5, 1.5, 1.5, 1.6],
  [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.6],
  [1.5, 1.5, 1.4, 1.5, 1.5, 1.5, 1.6],
  [1.5, 1.5, 1.4, 1.5, 1.5, 1.6, 1.6],
  [1.5, 1.5, 1.5, 1.6, 1.7, 1.7, 1.8],
  [1.6, 1.5, 1.5, 1.6, 1.7, 1.6, 1.6],
  [1.6, 1.5, 1.5, 1.6, 1.6, 1.7, 1.7],
  [1.6, 1.6, 1.6, 1.6, 1.6, 1.7, 1.8],
  [1.5, 1.6, 1.7, 1.8, 1.8, 1.9, 1.8],
  [1.7, 1.7, 1.8, 1.8, 1.8, 1.9, 1.9],
  [1.7, 1.8, 1.8, 1.8, 1.8, 1.9, 2],
  [1.8, 1.9, 1.9, 1.9, 1.9, 2, 2],
  [1.9, 1.9, 1.9, 2, 2.1, 2, 2],
  [2, 2, 2.1, 2.1, 2.1, 2, 2.1],
  [2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1],
  [2.1, 2.1, 2, 2.1, 2.1, 2.1, 2.2],
  [2, 2, 2, 2, 2.1, 2.1, 2.3],
  [2, 2.1, 1.9, 2, 2, 2.1, 2.3],
  [2, 2, 2, 2, 2, 2.1, 2.2],
  [2, 2, 1.9, 2, 2.1, 2, 2.1],
  [2.1, 2, 1.9, 2, 2.1, 2, 2],
  [2.1, 2, 1.9, 1.9, 2, 2, 1.9],
  [2.1, 2.1, 2, 2, 2, 2, 1.9],
  [2.1, 2.1, 2, 2, 2, 2, 1.8],
  [2.1, 2.1, 2, 2, 1.9, 2, 1.9],
  [2, 2, 1.9, 2, 2, 1.9, 1.9],
  [1.9, 1.9, 1.9, 1.9, 1.9, 2, 1.9],
  [2, 1.9, 1.9, 1.9, 1.9, 1.9, 2],
  [2.1, 2.1, 2.1, 2, 2, 1.9, 2],
  [2.1, 2, 2, 2.1, 2.1, 2, 2],
  [2.1, 2, 1.9, 1.9, 1.9, 2, 1.9],
  [2.1, 2, 2, 2, 1.9, 2, 1.9],
  [2.2, 2, 1.9, 1.9, 1.9, 1.9, 1.9],
  [2.1, 2, 1.9, 1.9, 1.9, 1.9, 1.9],
  [2, 2, 1.9, 1.9, 1.9, 1.9, 1.9],
  [2, 2, 1.9, 1.9, 1.9, 1.8, 1.8],
  [1.9, 1.9, 1.9, 1.9, 2, 1.8, 1.8],
  [1.8, 1.8, 1.9, 1.9, 1.9, 1.8, 1.8],
  [1.8, 1.9, 1.9, 1.9, 1.9, 1.8, 1.8],
  [1.9, 1.9, 1.9, 1.9, 1.9, 1.8, 1.9],
  [1.8, 1.8, 1.9, 1.9, 1.9, 1.9, 1.9],
  [1.8, 1.8, 1.8, 1.9, 1.9, 1.9, 1.9],
  [1.8, 1.9, 1.8, 1.9, 1.9, 1.8, 1.9],
  [1.8, 1.8, 1.9, 1.9, 1.9, 1.8, 1.9],
  [1.7, 1.8, 1.9, 1.9, 1.9, 1.9, 1.9],
  [1.8, 1.6, 1.7, 1.8, 1.8, 1.9, 2],
  [1.6, 1.6, 1.6, 1.6, 1.7, 1.7, 1.8],
  [1.6, 1.6, 1.6, 1.3, 1.2, 1.1, 1.3],
  [1.3, 1.6, 1.5, 0.7, 0.5, 0.5, 0.4],
  [0.3, 0.4, 0.2, 0.1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0],
]
const GROUND_E: number[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0.4, 0.1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [2.3, 2.1, 1.7, 1.2, 0.4, 0.1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [2.4, 2.5, 2.4, 2.4, 2.3, 2.3, 2.2, 1.8, 1.4, 1.3, 0.8, 0.3, 0.1, 0, 0, 0],
  [2.4, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.1, 1.6, 0.7],
  [2.5, 2.6, 2.7, 2.7, 2.7, 2.8, 2.8, 2.7, 2.7, 2.6, 2.6, 2.6, 2.5, 2.5, 2.5, 2.5],
  [2.7, 2.7, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.7, 2.6, 2.6, 2.6, 2.6],
  [2.9, 3.2, 3.5, 3.5, 3.3, 3.2, 3.2, 2.8, 2.8, 2.8, 2.8, 2.8, 2.7, 2.7, 2.7, 2.7],
  [3.4, 4.5, 4.8, 4.8, 4.8, 4.5, 4.3, 4.3, 4.1, 3.8, 3.5, 3.2, 3.1, 3, 2.9, 2.8],
  [3.9, 4.8, 5.1, 5.2, 5.2, 5.2, 5.2, 5.4, 5.5, 5.6, 5.5, 5.3, 5.1, 4.7, 4.2, 3.8],
  [3.9, 5, 5.1, 5.3, 5.4, 5.4, 5.5, 5.5, 5.6, 5.8, 5.8, 5.9, 5.9, 5.9, 5.9, 5.8],
  [4, 5, 5.2, 5.3, 5.4, 5.4, 5.5, 5.6, 5.7, 5.7, 5.9, 5.9, 6, 6, 6.1, 6],
  [4.1, 5.1, 5.3, 5.3, 5.4, 5.4, 5.5, 5.8, 5.8, 5.9, 5.9, 6, 6, 6, 6.1, 6],
  [4.3, 5.3, 5.4, 5.4, 5.4, 5.4, 5.6, 5.9, 6, 6.1, 6.1, 6.1, 6.1, 6.2, 6.2, 6.2],
  [4.4, 5.7, 5.8, 5.7, 5.8, 5.8, 5.8, 6, 6.2, 6.2, 6.3, 6.3, 6.3, 6.3, 6.4, 6],
  [4.5, 5.7, 5.9, 5.9, 6, 6, 6, 6.1, 6.3, 6.4, 6.5, 6.4, 6.4, 6.5, 6.4, 5.7],
  [4.6, 5.8, 6, 6, 6.2, 6.2, 6.1, 6.2, 6.3, 6.5, 6.6, 6.6, 6.5, 6.5, 6.3, 5.7],
  [4.8, 5.9, 6.2, 6.2, 6.2, 6.3, 6.2, 6.4, 6.5, 6.7, 6.7, 6.7, 6.6, 6.6, 6.2, 5.9],
  [4.8, 5.9, 6.3, 6.3, 6.3, 6.3, 6.3, 6.7, 6.7, 6.8, 6.9, 6.8, 6.7, 6.6, 6.3, 6.1],
  [5.4, 6.1, 6.3, 6.3, 6.3, 6.4, 6.5, 6.9, 6.9, 7, 7, 7.1, 6.9, 6.6, 6.5, 6.5],
  [5.7, 6.2, 6.3, 6.3, 6.4, 6.4, 6.5, 6.9, 7.1, 7.1, 7.2, 7.2, 6.9, 6.8, 6.6, 6.6],
  [5.9, 6.2, 6.3, 6.4, 6.5, 6.6, 6.6, 7, 7.2, 7.3, 7.4, 7.2, 6.9, 6.8, 6.8, 6.7],
  [6, 6.2, 6.3, 6.4, 6.6, 6.7, 6.9, 7.1, 7.2, 7.4, 7.5, 7.1, 7, 6.9, 7.1, 6.8],
  [6.1, 6.4, 6.4, 6.6, 6.8, 7, 7.2, 7.3, 7.4, 7.6, 7.5, 7.1, 7.1, 7, 7.1, 6.9],
  [6.1, 6.4, 6.6, 6.8, 7.1, 7.2, 7.3, 7.4, 7.6, 7.6, 7.3, 7.2, 7.1, 7.1, 7.2, 7.2],
  [6.2, 6.5, 6.7, 6.9, 7.1, 7.3, 7.4, 7.5, 7.6, 7.4, 7.2, 7.2, 7.3, 7.3, 7.4, 7.3],
  [6.4, 6.4, 6.8, 7.1, 7.2, 7.3, 7.4, 7.6, 7.5, 7.3, 7.3, 7.2, 7.4, 7.4, 7.4, 7.4],
  [6.5, 6.6, 6.9, 7.2, 7.3, 7.4, 7.4, 7.6, 7.4, 7.3, 7.3, 7.4, 7.5, 7.5, 7.5, 7.3],
  [6.6, 6.9, 7.1, 7.3, 7.3, 7.4, 7.4, 7.5, 7.3, 7.4, 7.3, 7.6, 7.6, 7.5, 7.4, 7.3],
  [6.8, 7, 7.2, 7.3, 7.4, 7.5, 7.5, 7.4, 7.3, 7.4, 7.4, 7.6, 7.6, 7.6, 7.4, 7.3],
  [7, 7, 7.2, 7.4, 7.5, 7.6, 7.5, 7.3, 7.4, 7.4, 7.5, 7.7, 7.7, 7.5, 7.3, 7.3],
  [7.2, 7.3, 7.4, 7.6, 7.6, 7.6, 7.5, 7.4, 7.4, 7.6, 7.8, 7.8, 7.8, 7.6, 7.3, 7.3],
  [7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.4, 7.5, 7.9, 8, 8, 7.9, 7.8, 7.5, 7.3],
  [7.2, 7.3, 7.4, 7.5, 7.5, 7.5, 7.5, 7.5, 7.7, 8.1, 8.1, 8.1, 8, 7.9, 7.8, 7.6],
  [7.3, 7.3, 7.3, 7.4, 7.4, 7.4, 7.5, 7.5, 7.9, 8.2, 8.3, 8.2, 8.1, 8, 7.9, 7.8],
  [7.4, 7.3, 7.4, 7.5, 7.5, 7.5, 7.5, 7.7, 7.9, 8.2, 8.3, 8.2, 8.1, 8.1, 8.1, 8],
  [7.6, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7.6, 7.8, 8.2, 8.4, 8.3, 8.2, 8.1, 8.2, 8.1],
  [7.8, 7.7, 7.7, 7.5, 7.5, 7.5, 7.4, 7.4, 7.5, 7.9, 8.3, 8.4, 8.3, 8.2, 8.1, 8.1],
  [7.8, 7.9, 7.8, 7.6, 7.6, 7.5, 7.5, 7.4, 7.4, 7.3, 7.6, 7.7, 8.1, 8.3, 8.1, 8.2],
  [7.9, 7.9, 7.8, 7.9, 7.7, 7.6, 7.5, 7.4, 7.4, 7.3, 7.2, 7.1, 7.2, 7.5, 7.2, 7],
  [8.1, 8, 8, 7.8, 7.6, 7.5, 7.3, 7.3, 7.4, 7.3, 7.2, 7.2, 7.1, 7.1, 7, 7],
  [8.2, 8, 8, 7.8, 7.6, 7.3, 7, 6.9, 7.1, 7.3, 7.3, 7.1, 7.1, 7, 6.9, 7],
  [8.1, 8.1, 8, 7.7, 7.4, 7.1, 6.7, 6.5, 6.5, 6.8, 7.2, 7.2, 7.1, 7, 6.9, 6.9],
  [8.2, 8.2, 8, 7.5, 7.2, 6.9, 6.6, 6.4, 6.2, 6.4, 6.9, 7.1, 7.2, 7.1, 6.9, 6.8],
  [8.3, 8.2, 7.8, 7.3, 7.1, 6.8, 6.6, 6.4, 6.1, 6.4, 6.9, 7, 7.3, 7.2, 7.1, 6.9],
  [8.4, 8.2, 7.5, 7.2, 7, 6.8, 6.6, 6.5, 6.2, 6.4, 6.9, 7.2, 7.2, 7.1, 7.1, 7.1],
  [8.4, 8, 7.3, 7, 6.8, 6.7, 6.6, 6.5, 6.3, 6.4, 7, 7.2, 7.2, 7.1, 7.1, 7],
  [8.3, 7.7, 7.1, 7, 6.9, 6.8, 6.7, 6.6, 6.4, 6.4, 7.2, 7.2, 7.3, 7.2, 7.2, 7.1],
  [8, 7.6, 7.2, 7, 6.9, 6.8, 6.8, 6.6, 6.5, 6.6, 7.3, 7.4, 7.3, 7.3, 7.4, 7.2],
  [7.8, 7.5, 7.2, 7.2, 7.1, 7, 6.9, 6.9, 6.7, 6.8, 7.5, 7.5, 7.3, 7.4, 7.6, 7.4],
  [7.8, 7.6, 7.5, 7.5, 7.5, 7.4, 7.3, 7.3, 7.2, 7.1, 7.6, 7.8, 7.7, 7.7, 7.7, 7.6],
  [7.8, 7.8, 7.6, 7.8, 7.9, 7.9, 7.8, 7.8, 7.8, 7.6, 7.6, 8, 8, 7.9, 7.8, 7.7],
  [7.9, 8, 7.8, 8, 8.1, 8.2, 8.3, 8.2, 8.2, 8.2, 7.8, 8.1, 8, 7.9, 7.9, 7.8],
  [8, 8.1, 8.1, 8.3, 8.4, 8.5, 8.6, 8.7, 8.9, 8.9, 8.3, 8.1, 8.1, 8.1, 8.2, 8],
  [8.2, 8.2, 8.3, 8.6, 8.7, 8.8, 8.9, 9.2, 9.4, 9.5, 9, 8.3, 8.4, 8.2, 8.2, 8.1],
  [8.3, 8.5, 8.5, 8.7, 8.9, 9, 9.2, 9.6, 9.9, 10.1, 9.6, 8.8, 8.5, 8.3, 8.2, 8.2],
  [8.6, 8.7, 8.7, 8.9, 9.1, 9.3, 9.5, 10, 10.4, 10.4, 10, 9.3, 8.8, 8.7, 8.4, 8.1],
  [8.8, 8.8, 9, 9.2, 9.4, 9.5, 9.7, 10.2, 10.6, 10.7, 10.4, 10, 9.4, 9.1, 8.9, 8.5],
  [9.1, 9.1, 9.3, 9.6, 9.7, 9.9, 10.1, 10.5, 10.8, 10.9, 10.8, 10.8, 10, 9.6, 9.4, 9],
  [9.2, 9.3, 9.5, 9.7, 9.9, 10.1, 10.4, 10.7, 11, 11.1, 11.2, 11.1, 10.6, 10.2, 10.1, 9.7],
  [9.1, 9.3, 9.4, 9.7, 9.9, 10.2, 10.5, 10.8, 11, 11.2, 11.3, 11.2, 11.1, 11.3, 11.9, 11.2],
  [9.1, 9.1, 9.2, 9.5, 9.8, 10, 10.3, 10.7, 11, 11.2, 11.3, 11.4, 11.7, 13.5, 14.1, 13.1],
  [9.2, 9.3, 9.3, 9.4, 9.5, 9.6, 9.8, 10.3, 10.7, 10.9, 11.1, 11.9, 13.7, 15.6, 15.4, 14.7],
  [9.2, 9.3, 9.4, 9.4, 9.4, 9.4, 9.5, 9.8, 10.2, 10.4, 11.3, 13.1, 14.8, 15.6, 15.2, 15],
  [9.1, 9.2, 9.3, 9.4, 9.4, 9.5, 9.4, 9.5, 9.7, 10, 11.1, 12.7, 14.1, 15.2, 15.2, 14.9],
  [9.5, 9.3, 9.2, 9.3, 9.4, 9.5, 9.6, 9.6, 9.5, 9.6, 10.1, 11.2, 12.3, 13.4, 14.6, 14.9],
  [10.3, 10, 9.5, 9.4, 9.4, 9.5, 9.5, 9.6, 9.6, 9.6, 9.6, 9.8, 10.5, 11.5, 12.7, 13.9],
  [11.3, 11.3, 10.5, 10, 9.7, 9.5, 9.4, 9.6, 9.6, 9.7, 9.7, 9.7, 9.7, 9.9, 10.7, 11.9],
  [12.6, 13, 12.6, 11.9, 11.2, 10.4, 9.6, 9.5, 9.5, 9.6, 9.7, 9.8, 9.8, 9.8, 9.8, 10.1],
  [13.4, 14.7, 15.1, 14.3, 13.5, 12.2, 10.3, 9.9, 9.6, 9.6, 9.6, 9.7, 9.8, 9.9, 9.9, 9.8],
  [13.8, 15.4, 15.7, 15.8, 15.5, 13.9, 12.1, 11.2, 10.5, 10, 9.7, 9.6, 9.7, 9.8, 9.9, 9.9],
  [14, 15.4, 15.5, 15.7, 15.8, 15.6, 14.3, 13.1, 12.1, 11.1, 10.5, 10.1, 9.7, 9.7, 9.8, 9.9],
  [14.3, 15.4, 15.3, 15.5, 15.6, 15.5, 15.3, 14.8, 13.5, 12.2, 11.3, 10.7, 10.3, 10, 9.7, 9.8],
]
function ground(x: number, y: number): number {
  const [g, y0, x0] = y < -215 ? [GROUND_W, -490, -15] : y > 95 ? [GROUND_E, 95, -20] : [null, 0, 0]
  if (!g) return 0
  const fy = Math.min(Math.max((y - y0) / 5, 0), g.length - 1.001), fx = Math.min(Math.max((x - x0) / 5, 0), g[0].length - 1.001)
  const r = Math.floor(fy), c = Math.floor(fx), ty = fy - r, tx = fx - c
  return (g[r][c] * (1 - tx) + g[r][c + 1] * tx) * (1 - ty) + (g[r + 1][c] * (1 - tx) + g[r + 1][c + 1] * tx) * ty
}

// ---- Roadway (lidar, NAVD88; y from the middle of the lift span) ---------------
const N0 = 0.63, S0 = 481.4
const ROAD = piecewise(([[-10, 8.15], [0, 8.55], [15, 9.16], [30, 9.76], [60, 10.96], [90, 12.16], [120, 13.38], [150, 14.58], [180, 15.78],
  [210, 17.01], [240, 18.21], [255, 18.8], [270, 19.35], [285, 19.85], [300, 20.31], [315, 20.75], [330, 21.15], [345, 21.51], [360, 21.82],
  [375, 22.1], [390, 22.32], [405, 22.53], [420, 22.66], [435, 22.78], [450, 22.87], [465, 22.94], [480, 22.97], [495, 22.96], [510, 22.92],
  [525, 22.83], [540, 22.71], [555, 22.56], [570, 22.34], [585, 22.11], [600, 21.83], [660, 20.63], [720, 19.44], [780, 18.24], [840, 17.03],
  [900, 15.82], [915, 15.47], [930, 15.1], [945, 14.69]] as [number, number][]).map(([s, z]) => [s - S0, z + N0]))
const at = (z: number) => z + N0 // a lidar height in the model

// ---- Plan ------------------------------------------------------------------------
const XT = 9.9 // truss and tower-leg planes
const PANEL = 10.365, HALF = 6 * PANEL // the lift span, 124.4 m
const TY0 = 63.3, TY1 = 72.1 // the towers, from the channel side out
const PIER: [number, number] = [61.3, 73.6]
const W_END = -S0 - 1, E_END = 926 - S0
const EDGE = 9.25
// Deck edges: the entrance lane widens the north side, the exit lane the south one.
const EDGE_N = piecewise([[148, EDGE], [180, 10], [205, 11.5], [230, 12.6], [255, 13], [E_END + 10, 13]])
const EDGE_S = piecewise([[200, EDGE], [225, 10.8], [245, 12.4], [270, 13.6], [300, 13.9], [319, 14.9], [329, 16.2], [339, 18.4], [349, 21], [361, 24.8], [361.01, 12.6], [370, 11.8], [380, 10.7], [395, EDGE], [E_END + 20, EDGE]])
const FORK = 361
// The abutment beside South Third Street is skewed: it lies further east on the south side.
const SKEW = 0.5
const skewed = (x: number, y: number) => (y <= 419 ? y : 419 + (y - 419) * (E_END + SKEW * x - 419) / (E_END - 419))

// The exit ramp's centre line (OSM way 16682281 and on to its landing) with lidar heights.
const RAMP: V3[] = ([[838, 18.4, 16.97], [845.5, 21.4, 16.78], [857.6, 26.1, 16.43], [867.1, 31, 16.06], [877, 37.2, 15.65], [881, 40.2, 15.4], [885, 43.3, 15.16]] as V3[])
  .map(([s, x, z]) => [x, s - S0, z + N0])
const RAMP_HALF = 4.9

// The median lies midway between the carriageways as OSM draws them: its eastbound line runs up to 2.3 m north of the real lanes west of the river.
const MEDIAN = piecewise(([[0, 0], [100, -0.9], [160, -1.3], [408, -1.3], [541, -0.5], [636, 0]] as [number, number][]).map(([s, x]) => [s - S0, x]))

// Bents: [y, columns across]. Measured ones are named in the header.
const PAIR = [-5.7, 5.7]
const BENTS: [number, number[]][] = [
  ...[40.1, 60.5, 80.9, 101.3, 121.7, 142.1, 162.5, 182.9, 203.3, 223.7, 254, 291.7, 329.3, 367, 595.6, 637.2].map((s): [number, number[]] => [s - S0, PAIR]),
  ...[678.3, 720].map((s): [number, number[]] => [s - S0, [-9, 0, 8.6]]),
  ...[742, 772, 796, 817].map((s): [number, number[]] => [s - S0, [-10.5, 0, 10.5]]),
  [837 - S0, [-10.5, -1, 8, 17]],
  ...[862, 887].map((s): [number, number[]] => [s - S0, [-10.3, -1.6, 7]]),
]

// ---- Materials ---------------------------------------------------------------------
const MINT: MaterialSpec = { ...finish('tower-mint', 0xdce6d6), doubleSided: true }
const GREEN: MaterialSpec = { ...finish('girder-green', 0x639385), doubleSided: true }
const CONCRETE: MaterialSpec = finish('pier-concrete', 0xafa598)
const WEATHERED: MaterialSpec = { ...finish('weathered-rail', 0x857c70), doubleSided: true }
const SIGN: MaterialSpec = finish('sign-yellow', 0xe9b040)
const WINDOW: MaterialSpec = PALETTE.window
type Kit = { mint: Part; green: Part; conc: Part; rail: Part; sign: Part; win: Part }

/** A prism over a convex plan (counter-clockwise from above) whose foot stands on the ground, or at `z0`. */
function prism(p: Part, plan: [number, number][], z0: number | 'ground', z1: number, bottom = false) {
  const foot = (x: number, y: number) => (z0 === 'ground' ? Math.min(ground(x, y), z1 - 0.05) : z0)
  for (let i = 0; i < plan.length; i++) {
    const [a, b] = [plan[i], plan[(i + 1) % plan.length]]
    face(p, [...a, foot(...a)] as V3, [...b, foot(...b)] as V3, [...b, z1], [...a, z1], [b[1] - a[1], a[0] - b[0], 0])
  }
  for (let i = 1; i < plan.length - 1; i++) {
    p.tri([...plan[0], z1], [...plan[i], z1], [...plan[i + 1], z1])
    if (bottom) p.tri([...plan[0], z0 as number], [...plan[i + 1], z0 as number], [...plan[i], z0 as number])
  }
}
const ngon = (x: number, y: number, r: number, n: number): [number, number][] =>
  Array.from({ length: n }, (_, i) => [x + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), y + r * Math.sin((2 * Math.PI * (i + 0.5)) / n)])
/** Boxes given by any two corners along y. */
const slab = (p: Part, x0: number, x1: number, ya: number, yb: number, z0: number, z1: number, bottom = true) =>
  box(p, Math.min(x0, x1), Math.max(x0, x1), Math.min(ya, yb), Math.max(ya, yb), z0, z1, bottom)

/** A brace: a square member in the detail model, a flat strip facing `n` in the low one. */
const brace = (p: Part, detail: boolean, a: V3, b: V3, w: number, d: number, n: V3) => (detail ? beam(p, a, b, w, d) : strip(p, a, b, d, n))

/** Decks: a line of points along each edge, and what runs between and along them. */
type Edge = { l: V3; r: V3 }[]
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const up = (a: V3, z: number): V3 => [a[0], a[1], a[2] + z]

function deck(k: Kit, e: Edge, detail: boolean, girders: number, depth: number, sink = 0, railL = true, railR = true) {
  const low = (q: V3, d: number): V3 => [q[0], q[1], Math.min(q[2] - 0.6, Math.max(q[2] - d, ground(q[0], q[1]) + 0.05))]
  for (let i = 0; i < e.length - 1; i++) {
    const [a, b] = [e[i], e[i + 1]]
    // The slab, its top 0.4 m under the map's roadway, and its underside.
    face(k.conc, up(a.l, -0.4 - sink), up(a.r, -0.4 - sink), up(b.r, -0.4 - sink), up(b.l, -0.4 - sink), [0, 0, 1])
    const inL = (q: { l: V3; r: V3 }, d: number) => mix(q.l, q.r, d / Math.hypot(q.r[0] - q.l[0], q.r[1] - q.l[1]))
    const inR = (q: { l: V3; r: V3 }, d: number) => mix(q.r, q.l, d / Math.hypot(q.r[0] - q.l[0], q.r[1] - q.l[1]))
    const under = detail ? 0.62 : depth
    if (detail) face(k.conc, up(a.l, -under), up(a.r, -under), up(b.r, -under), up(b.l, -under), [0, 0, -1])
    else {
      face(k.conc, up(a.l, -0.62), inL(a, 0.8).map((v, j) => v - (j === 2 ? 0.62 : 0)) as V3, inL(b, 0.8).map((v, j) => v - (j === 2 ? 0.62 : 0)) as V3, up(b.l, -0.62), [0, 0, -1])
      face(k.conc, up(a.r, -0.62), inR(a, 0.8).map((v, j) => v - (j === 2 ? 0.62 : 0)) as V3, inR(b, 0.8).map((v, j) => v - (j === 2 ? 0.62 : 0)) as V3, up(b.r, -0.62), [0, 0, -1])
      face(k.green, low(inL(a, 0.8), depth), low(inR(a, 0.8), depth), low(inR(b, 0.8), depth), low(inL(b, 0.8), depth), [0, 0, -1])
    }
    // Girders: the two outer ones in the low model, all of them in the detail one.
    for (let g = 0; g < girders; g++) {
      if (!detail && g > 0 && g < girders - 1) continue
      const place = (q: { l: V3; r: V3 }) => mix(inL(q, 0.8), inR(q, 0.8), g / (girders - 1))
      const [ga, gb] = [place(a), place(b)], out: V3 = [g < girders / 2 ? a.l[0] - a.r[0] : a.r[0] - a.l[0], g < girders / 2 ? a.l[1] - a.r[1] : a.r[1] - a.l[1], 0]
      face(k.green, low(ga, depth), low(gb, depth), up(gb, -0.6), up(ga, -0.6), out)
      if (detail && (g === 0 || g === girders - 1)) beam(k.green, low(ga, depth), low(gb, depth), 0.55, 0.12)
    }
    // Edge: the kerb with its outer face, and the railing on it.
    for (const [side, rails] of [['l', railL], ['r', railR]] as ['l' | 'r', boolean][]) {
      const [p, q] = [a[side], b[side]], [pi, qi] = side === 'l' ? [inL(a, 0.55), inL(b, 0.55)] : [inR(a, 0.55), inR(b, 0.55)]
      const out: V3 = [p[0] - pi[0], p[1] - pi[1], 0], back: V3 = [-out[0], -out[1], 0]
      face(k.conc, up(p, -0.62), up(q, -0.62), up(q, 0.22), up(p, 0.22), out)
      face(k.conc, up(p, 0.22), up(q, 0.22), up(qi, 0.22), up(pi, 0.22), [0, 0, 1])
      face(k.conc, up(pi, -0.4), up(qi, -0.4), up(qi, 0.22), up(pi, 0.22), back)
      if (!rails) continue
      const [m, n] = [mix(p, pi, 0.45), mix(q, qi, 0.45)]
      if (detail) for (const h of [0.55, 0.88, 1.22]) beam(k.rail, up(m, h), up(n, h), 0.12, 0.12)
      else face(k.rail, up(m, 0.55), up(n, 0.55), up(n, 1.27), up(m, 1.27), out)
    }
  }
}
/** Railing posts along one side of a deck. */
function posts(k: Kit, line: V3[], step: number, h = 1.22) {
  let left = step / 2
  for (let i = 1; i < line.length; i++) {
    const L = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
    for (; left < L; left += step) {
      const q = mix(line[i - 1], line[i], left / L)
      beam(k.rail, up(q, 0.2), up(q, h), 0.16, 0.2)
    }
    left -= L
  }
}

function approaches(k: Kit, detail: boolean) {
  const step = detail ? 12 : 30
  const row = (y: number): { l: V3; r: V3 } => {
    const [n, s] = [EDGE_N(y), EDGE_S(y)], z = ROAD(y)
    const [yl, yr] = [skewed(-n, y), skewed(s, y)]
    return { l: [-n, yl, z], r: [s, yr, z] }
  }
  const line = (from: number, to: number, extra: number[] = []) => [...new Set([...stations(from, to, step), ...extra])].sort((a, b) => a - b).map(row)
  const west = line(W_END, -PIER[1] + 0.5), east = line(PIER[1] - 0.5, FORK, [180, 205, 230, 255, 319, 329, 339, 349]), tail = line(FORK + 0.01, E_END, [380, 395, 419])
  // End plates where the girders stop on the tower piers.
  for (const [q, d] of [[west[west.length - 1], 1], [east[0], -1]] as [{ l: V3; r: V3 }, number][]) {
    const w = EDGE - 0.8
    face(k.green, [-w, q.l[1], q.l[2] - 2.75], [w, q.l[1], q.l[2] - 2.75], [w, q.l[1], q.l[2] - 0.4], [-w, q.l[1], q.l[2] - 0.4], [0, d, 0])
  }
  deck(k, west, detail, 7, 2.75)
  deck(k, east, detail, 8, 2.75)
  deck(k, tail, detail, 8, 2.75)
  // The wide deck's end between the main line and the ramp.
  const [w, t] = [row(FORK), row(FORK + 0.01)]
  face(k.conc, up(t.r, -0.62), up(w.r, -0.62), up(w.r, 0.22), up(t.r, 0.22), [0, 1, 0])
  face(k.green, up(t.r, -2.75), up(w.r, -2.75), up(w.r, -0.62), up(t.r, -0.62), [0, 1, 0])
  // The exit ramp.
  const ramp = RAMP.map((q, i) => {
    const [a, b] = [RAMP[Math.max(0, i - 1)], RAMP[Math.min(RAMP.length - 1, i + 1)]], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n: V3 = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L, 0]
    return { l: [q[0] - n[0] * RAMP_HALF, q[1] - n[1] * RAMP_HALF, q[2]] as V3, r: [q[0] + n[0] * RAMP_HALF, q[1] + n[1] * RAMP_HALF, q[2]] as V3 }
  })
  deck(k, ramp, detail, 4, 2.2, 0.05, true, true)

  // The median barrier: two beams on posts over a low kerb.
  for (const e of [west, line(-PIER[1] + 0.5, PIER[1] - 0.5), east, tail]) {
    const m = e.map((q): V3 => [MEDIAN((q.l[1] + q.r[1]) / 2), skewed(0, (q.l[1] + q.r[1]) / 2), ROAD((q.l[1] + q.r[1]) / 2)])
    for (let i = 0; i < m.length - 1; i++) {
      const [a, b] = [m[i], m[i + 1]]
      for (const s of [-1, 1]) {
        face(k.conc, [a[0] + s * 0.3, a[1], a[2] - 0.4], [b[0] + s * 0.3, b[1], b[2] - 0.4], [b[0] + s * 0.3, b[1], b[2] + 0.22], [a[0] + s * 0.3, a[1], a[2] + 0.22], [s, 0, 0])
      }
      face(k.conc, [a[0] - 0.3, a[1], a[2] + 0.22], [a[0] + 0.3, a[1], a[2] + 0.22], [b[0] + 0.3, b[1], b[2] + 0.22], [b[0] - 0.3, b[1], b[2] + 0.22], [0, 0, 1])
      if (detail) for (const h of [0.5, 0.85]) beam(k.rail, up(a, h), up(b, h), 0.28, 0.2)
      else face(k.rail, up(a, 0.4), up(b, 0.4), up(b, 0.95), up(a, 0.95), [1, 0, 0])
    }
    if (detail) posts(k, m, 4, 0.8)
  }
  if (detail) for (const e of [west, east, tail, ramp]) for (const side of ['l', 'r'] as const) posts(k, e.map((q) => { const o = side === 'l' ? q.r : q.l; return mix(q[side], o, 0.25 / Math.hypot(o[0] - q[side][0], o[1] - q[side][1])) }), 4)

  // Bents: round columns under a haunched cap.
  for (const [y, cols] of BENTS) {
    const top = ROAD(y) - 2.78, n = detail ? 12 : 6
    for (const x of cols) prism(k.conc, ngon(x, y, 1.05, n), 'ground', top - 1.3)
    const [x0, x1] = [cols[0] - 2.6, cols[cols.length - 1] + 2.6]
    const profile: [number, number][] = [[x0, top - 0.7], [cols[0] - 0.8, top - 1.5], [cols[cols.length - 1] + 0.8, top - 1.5], [x1, top - 0.7], [x1, top], [x0, top]]
    cap(k.conc, profile, y - 1, y + 1)
  }
  // Two bents of the ramp, square to it.
  for (const i of [2, 4]) {
    const q = ramp[i], c = mix(q.l, q.r, 0.5), top = c[2] - 2.23
    for (const t of [0.24, 0.76]) { const v = mix(q.l, q.r, t); prism(k.conc, ngon(v[0], v[1], 0.8, detail ? 10 : 6), 'ground', top - 0.9) }
    beam(k.conc, up(mix(q.l, q.r, 0.06), -2.23 - 0.6), up(mix(q.l, q.r, 0.94), -2.23 - 0.6), 1.7, 1.2, true)
  }
  // Abutments: where the girders land on the embankments.
  const wall = (a: V3, b: V3, d: [number, number]) => {
    const plan: [number, number][] = [[a[0], a[1]], [b[0], b[1]], [b[0] + d[0], b[1] + d[1]], [a[0] + d[0], a[1] + d[1]]]
    const turn = (plan[1][0] - plan[0][0]) * (plan[2][1] - plan[1][1]) - (plan[1][1] - plan[0][1]) * (plan[2][0] - plan[1][0])
    prism(k.conc, turn > 0 ? plan : plan.reverse(), 'ground', Math.min(a[2], b[2]) - 0.42)
  }
  wall(west[0].l, west[0].r, [0, 3.5])
  const last = tail[tail.length - 1]
  wall(mix(last.l, last.r, 0), last.r, [0, -2.5])
  const foot = ramp[ramp.length - 1], way = mix(ramp[ramp.length - 2].l, ramp[ramp.length - 2].r, 0.5), end = mix(foot.l, foot.r, 0.5), L = Math.hypot(end[0] - way[0], end[1] - way[1])
  wall(foot.l, foot.r, [(-2 * (end[0] - way[0])) / L, (-2 * (end[1] - way[1])) / L])

  // The gate platforms cantilevered beside each tower.
  for (const [ya, yb] of [[-96.4, -PIER[1] - 1], [PIER[1] + 1, 95.6]]) for (const s of [-1, 1]) {
    const z = Math.min(ROAD(ya), ROAD(yb))
    slab(k.green, s * EDGE, s * 12.2, ya, yb, z - 0.35, z)
    const rim: V3[] = [[s * EDGE, ya, z - 0.2], [s * 12.1, ya, z - 0.2], [s * 12.1, yb, z - 0.2], [s * EDGE, yb, z - 0.2]]
    for (let i = 0; i < 3; i++) {
      if (detail) for (const h of [0.75, 1.3]) beam(k.green, up(rim[i], h), up(rim[i + 1], h), 0.1, 0.1)
      else face(k.green, up(rim[i], 0.7), up(rim[i + 1], 0.7), up(rim[i + 1], 1.35), up(rim[i], 1.35), i === 1 ? [s, 0, 0] : [0, i ? 1 : -1, 0])
    }
    if (detail) for (const y of stations(ya + 0.6, yb - 0.6, 3.4)) {
      beam(k.green, [s * 12.1, y, z - 0.7], [s * 12.1, y, z + 1.1], 0.2, 0.2)
      beam(k.green, [s * 12, y, z - 0.35], [s * 8.5, y, z - 1.8], 0.2, 0.25)
    }
  }
  // Lamp posts, 11 m tall with a short arm over the road.
  if (detail) for (const [s, list] of [[1, [30, 92, 157, 226, 294, 360, 599, 657, 703, 772, 899]], [-1, [60, 125, 191, 259, 327, 393, 569, 638, 703, 739, 806, 870]]] as [number, number[]][])
    for (const v of list) {
      const y = v - S0, x = s * ((s > 0 ? EDGE_S(y) : EDGE_N(y)) + 0.25), z = ROAD(y)
      tube(k.rail, [[x, y, z - 0.6], [x, y, z + 11]], 0.14, 5)
      slab(k.rail, x + s * 0.2, x - s * 1.7, y - 0.15, y + 0.15, z + 10.9, z + 11.08)
    }
}
/** A bent cap: a profile in x and z, extruded along y. */
function cap(p: Part, prof: [number, number][], y0: number, y1: number) {
  for (let i = 0; i < prof.length; i++) {
    const [a, b] = [prof[i], prof[(i + 1) % prof.length]]
    face(p, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [b[1] - a[1], 0, a[0] - b[0]])
  }
  for (const [y, s] of [[y0, -1], [y1, 1]]) for (let i = 1; i < prof.length - 1; i++) {
    const [a, b, c] = [prof[0], prof[i], prof[i + 1]].map(([x, z]): V3 => [x, y, z])
    s < 0 ? p.tri(a, b, c, undefined, undefined, undefined, [[0, -1, 0], [0, -1, 0], [0, -1, 0]]) : p.tri(a, c, b, undefined, undefined, undefined, [[0, 1, 0], [0, 1, 0], [0, 1, 0]])
  }
}

// ---- The lift span -------------------------------------------------------------------
const CHORD = piecewise([0, 1, 2, 3, 4, 5, 6].map((i): [number, number] => [i * PANEL, at([36.3, 36.3, 35.75, 35.1, 34.05, 33.05, 31.5][i])]))
const topZ = (i: number) => CHORD(Math.abs(i) * PANEL) - 0.4
function liftSpan(k: Kit, detail: boolean) {
  const node = (i: number) => i * PANEL, bot = (y: number) => ROAD(y) - 1.55
  for (const s of [-1, 1]) {
    const x = s * XT
    for (let i = -6; i < 6; i++) {
      const [a, b] = [node(i), node(i + 1)]
      beam(k.green, [x, a, topZ(i)], [x, b, topZ(i + 1)], 0.75, 0.8, i === -6 || i === 5)
      beam(k.green, [x, a, bot(a)], [x, b, bot(b)], 0.7, 1.05, i === -6 || i === 5)
      // Warren web: the end posts, then diagonals meeting the bottom chord at every other panel point.
      const rises = i % 2 === 0
      const heavy = i === -6 || i === 5
      beam(k.mint, rises ? [x, a, bot(a)] : [x, a, topZ(i)], rises ? [x, b, topZ(i + 1)] : [x, b, bot(b)], heavy ? 0.7 : 0.55, heavy ? 0.85 : 0.6)
      if (detail) {
        // The inspection rail along the top chord.
        for (const h of [0.95, 1.5]) beam(k.mint, [x, a, topZ(i) + h], [x, b, topZ(i + 1) + h], 0.1, 0.1)
        for (const f of [0, 1 / 3, 2 / 3]) beam(k.mint, [x, a + (b - a) * f, topZ(i) + (topZ(i + 1) - topZ(i)) * f + 0.35], [x, a + (b - a) * f, topZ(i) + (topZ(i + 1) - topZ(i)) * f + 1.5], 0.1, 0.1)
      }
    }
    for (let i = -6; i <= 6; i++) beam(k.mint, [x, node(i), bot(node(i))], [x, node(i), topZ(i)], 0.5, 0.5)
  }
  // Across the top: struts, the K laterals, sway frames at every other panel point and the raking portals.
  for (let i = -6; i <= 6; i++) {
    const y = node(i), z = topZ(i)
    beam(k.mint, [-XT, y, z], [XT, y, z], 0.45, 0.55)
    if (Math.abs(i) % 2 === 1 && Math.abs(i) < 5) {
      const zl = at(28.05)
      beam(k.mint, [-XT, y, zl], [XT, y, zl], 0.45, 0.6)
      for (const s of [-1, 1]) beam(k.mint, [s * XT, y, zl], [0, y, z - 0.2], 0.4, 0.45)
    }
    if (i < 6 && (detail || i % 2 === 0)) {
      const y2 = node(i + 1), z2 = topZ(i + 1), j = i < 0
      for (const s of [-1, 1]) brace(k.mint, detail, j ? [s * XT, y, z] : [0, y, z], j ? [0, y2, z2] : [s * XT, y2, z2], 0.35, 0.35, [0, 0, 1])
    }
  }
  for (const s of [-1, 1]) {
    const f = (at(28.3) - bot(s * HALF)) / (topZ(5) - bot(s * HALF)), y = s * (HALF - PANEL * f)
    beam(k.mint, [-XT, y, at(28.3)], [XT, y, at(28.3)], 0.6, 1)
    for (const q of [-1, 1]) beam(k.mint, [q * XT, y, at(28.3)], [0, s * 5 * PANEL, topZ(5)], 0.4, 0.45)
  }
  // Floor: slab, floor beams and stringers between the trusses, the kerbs and railings inside them.
  const ys = detail ? Array.from({ length: 13 }, (_, i) => node(i - 6)) : Array.from({ length: 7 }, (_, i) => node(2 * i - 6))
  floor(k, ys, detail)
}
/** The floor between the trusses and through the towers. */
function floor(k: Kit, ys: number[], detail: boolean) {
  for (let i = 0; i < ys.length - 1; i++) {
    const [a, b] = [ys[i], ys[i + 1]], [za, zb] = [ROAD(a), ROAD(b)], w = XT - 0.45
    face(k.conc, [-w, a, za - 0.4], [w, a, za - 0.4], [w, b, zb - 0.4], [-w, b, zb - 0.4], [0, 0, 1])
    face(k.green, [-w, a, za - 0.8], [w, a, za - 0.8], [w, b, zb - 0.8], [-w, b, zb - 0.8], [0, 0, -1])
    for (const s of [-1, 1]) {
      face(k.conc, [s * 8.7, a, za - 0.4], [s * 8.7, b, zb - 0.4], [s * 8.7, b, zb + 0.22], [s * 8.7, a, za + 0.22], [-s, 0, 0])
      face(k.conc, [s * 8.7, a, za + 0.22], [s * w, a, za + 0.22], [s * w, b, zb + 0.22], [s * 8.7, b, zb + 0.22], [0, 0, 1])
      if (detail) for (const h of [0.55, 0.88, 1.22]) beam(k.mint, [s * 9.05, a, za + h], [s * 9.05, b, zb + h], 0.12, 0.12)
      else face(k.mint, [s * 9.05, a, za + 0.55], [s * 9.05, b, zb + 0.55], [s * 9.05, b, zb + 1.27], [s * 9.05, a, za + 1.27], [s, 0, 0])
      if (detail) for (const f of [0, 1 / 3, 2 / 3]) { const y = a + (b - a) * f, z = za + (zb - za) * f; beam(k.mint, [s * 9.05, y, z + 0.2], [s * 9.05, y, z + 1.22], 0.16, 0.2) }
    }
    if (detail) for (const x of [-7.2, -4.3, -1.4, 1.4, 4.3, 7.2]) face(k.green, [x, a, za - 1.4], [x, b, zb - 1.4], [x, b, zb - 0.8], [x, a, za - 0.8], [1, 0, 0])
    if (Math.abs(a) < HALF) beam(k.green, [-w, a, za - 1.45], [w, a, za - 1.45], 0.45, 1.3)
  }
}

// ---- The towers --------------------------------------------------------------------------
function tower(k: Kit, s: 1 | -1, detail: boolean) {
  const Y = (y: number) => s * y, [y0, y1] = [TY0 + 0.45, TY1 - 0.45], x = XT - 0.45
  const n: V3 = [0, s, 0], c: V3 = [0, -s, 0]
  const PT = at(19.2)
  // Pier: two shafts, battered a little, joined over a shallow-arched opening; the timber fender round its foot.
  const [pa, pb] = PIER, half = (z: number) => 12.4 - (0.7 * (z - 3)) / (PT - 3)
  const arch = Array.from({ length: detail ? 9 : 5 }, (_, i): [number, number] => { const t = -1 + (2 * i) / (detail ? 8 : 4); return [5.6 * t, at(11.6) + 0.85 * (1 - t * t)] })
  for (const [y, m] of [[Y(pa), c], [Y(pb), n]] as [number, V3][]) {
    for (const q of [-1, 1]) face(k.conc, [q * 5.6, y, 0], [q * half(0), y, 0], [q * half(PT), y, PT], [q * 5.6, y, PT], m)
    for (let i = 0; i < arch.length - 1; i++) face(k.conc, [arch[i][0], y, arch[i][1]], [arch[i + 1][0], y, arch[i + 1][1]], [arch[i + 1][0], y, PT], [arch[i][0], y, PT], m)
  }
  for (const q of [-1, 1]) {
    face(k.conc, [q * half(0), Y(pa), 0], [q * half(0), Y(pb), 0], [q * half(PT), Y(pb), PT], [q * half(PT), Y(pa), PT], [q, 0, 0])
    face(k.conc, [q * 5.6, Y(pa), 0], [q * 5.6, Y(pb), 0], [q * 5.6, Y(pb), arch[0][1]], [q * 5.6, Y(pa), arch[0][1]], [-q, 0, 0])
  }
  for (let i = 0; i < arch.length - 1; i++) face(k.conc, [arch[i][0], Y(pa), arch[i][1]], [arch[i][0], Y(pb), arch[i][1]], [arch[i + 1][0], Y(pb), arch[i + 1][1]], [arch[i + 1][0], Y(pa), arch[i + 1][1]], [0, 0, -1])
  face(k.conc, [-half(PT), Y(pa), PT], [half(PT), Y(pa), PT], [half(PT), Y(pb), PT], [-half(PT), Y(pb), PT], [0, 0, 1])
  slab(k.rail, -17.2, 17.2, Y(58.2), Y(76.2), 0, at(3), false)

  // Legs and bracing.
  const L = { base: PT, low: at(28.4), portal: at(31.3), one: at(38.3), two: at(45.5), top: at(52.2) }
  for (const q of [-1, 1]) for (const y of [y0, y1]) {
    beam(k.mint, [q * x, Y(y), L.base], [q * x, Y(y), L.top + 0.2], 0.95, 0.95)
    slab(k.mint, q * x - 0.75, q * x + 0.75, Y(y) - 0.75, Y(y) + 0.75, PT, PT + 0.9)
  }
  for (const y of [y0, y1]) {
    for (const q of [-1, 1]) {
      brace(k.mint, detail, [q * x, Y(y), L.top], [0, Y(y), L.two], 0.55, 0.6, [0, 1, 0])
      brace(k.mint, detail, [0, Y(y), L.two], [q * x, Y(y), L.one], 0.55, 0.6, [0, 1, 0])
      brace(k.mint, detail, [0, Y(y), L.one], [q * x, Y(y), L.portal], 0.55, 0.6, [0, 1, 0])
    }
    for (const z of [L.one, L.two]) brace(k.mint, detail, [-x, Y(y), z], [x, Y(y), z], 0.5, 0.65, [0, 1, 0])
  }
  for (const q of [-1, 1]) {
    for (const [za, zb] of [[L.base + 1, L.low], [L.portal, L.one], [L.one, L.two], [L.two, L.top]]) {
      brace(k.mint, detail, [q * x, Y(y0), za], [q * x, Y(y1), zb], 0.45, 0.5, [1, 0, 0])
      brace(k.mint, detail, [q * x, Y(y1), za], [q * x, Y(y0), zb], 0.45, 0.5, [1, 0, 0])
    }
    for (const z of [L.portal, L.one, L.two]) brace(k.mint, detail, [q * x, Y(y0), z], [q * x, Y(y1), z], 0.45, 0.6, [1, 0, 0])
  }
  // Portal girders over the road.
  slab(k.mint, -x, x, Y(y0) - 0.35, Y(y0) + 0.35, L.low, L.portal + 0.2)
  if (s < 0) slab(k.mint, -x, x, Y(y1) - 0.35, Y(y1) + 0.35, L.low, L.portal + 0.2)

  // The counterweight, hanging high: the span is down. Its ends are cut back below.
  const cw: [number, number][] = [[-7.8, at(48)], [-6.2, at(46)], [6.2, at(46)], [7.8, at(48)], [7.8, at(51.4)], [-7.8, at(51.4)]]
  cap(k.mint, cw, Math.min(Y(65), Y(70)), Math.max(Y(65), Y(70)))

  // The machinery house: a plate-girder band, the clad house with a parapet round its roof, two raking hoods over the channel.
  const G = L.top, C = at(54.4), T = at(62.7), R = at(61.8), X = XT
  slab(k.mint, -X + 0.15, X - 0.15, Y(TY0 + 0.15), Y(TY1 - 0.15), G, C)
  for (const q of [-1, 1]) face(k.mint, [q * X, Y(TY0), C], [q * X, Y(TY1), C], [q * X, Y(TY1), T], [q * X, Y(TY0), T], [q, 0, 0])
  for (const [y, m] of [[TY0, c], [TY1, n]] as [number, V3][]) face(k.mint, [-X, Y(y), C], [X, Y(y), C], [X, Y(y), T], [-X, Y(y), T], m)
  face(k.mint, [-X, Y(TY0), C], [X, Y(TY0), C], [X, Y(TY1), C], [-X, Y(TY1), C], [0, 0, -1])
  const t = 0.45
  for (const q of [-1, 1]) {
    face(k.green, [q * X, Y(TY0), T], [q * X, Y(TY1), T], [q * (X - t), Y(TY1 - t), T], [q * (X - t), Y(TY0 + t), T], [0, 0, 1])
    face(k.mint, [q * (X - t), Y(TY0 + t), R], [q * (X - t), Y(TY1 - t), R], [q * (X - t), Y(TY1 - t), T], [q * (X - t), Y(TY0 + t), T], [-q, 0, 0])
  }
  for (const [y, i, m] of [[TY0, TY0 + t, n], [TY1, TY1 - t, c]] as [number, number, V3][]) {
    face(k.green, [-X, Y(y), T], [X, Y(y), T], [X - t, Y(i), T], [-X + t, Y(i), T], [0, 0, 1])
    face(k.mint, [-X + t, Y(i), R], [X - t, Y(i), R], [X - t, Y(i), T], [-X + t, Y(i), T], m)
  }
  face(k.mint, [-X + t, Y(TY0 + t), R], [X - t, Y(TY0 + t), R], [X - t, Y(TY1 - t), R], [-X + t, Y(TY1 - t), R], [0, 0, 1])
  for (const q of [-1, 1]) {
    const [xa, xb] = [q * 3.9, q * X], A = at(61.5), B: [number, number] = [60.3, at(56.2)], D = at(54.6)
    face(k.mint, [xa, Y(TY0), A], [xb, Y(TY0), A], [xb, Y(B[0]), B[1]], [xa, Y(B[0]), B[1]], [0, -s * 0.87, 0.5])
    face(k.mint, [xa, Y(TY0), D], [xb, Y(TY0), D], [xb, Y(B[0]), B[1]], [xa, Y(B[0]), B[1]], [0, -s * 0.4, -0.9])
    for (const [xx, d] of [[xa, -q], [xb, q]]) { const v: V3[] = [[xx, Y(TY0), A], [xx, Y(B[0]), B[1]], [xx, Y(TY0), D]]; k.mint.tri(v[0], v[1], v[2], undefined, undefined, undefined, [[d, 0, 0], [d, 0, 0], [d, 0, 0]]) }
    // The hoisting ropes down to the end of the lift span.
    for (const xr of detail ? [6.1, 6.7, 7.9, 8.5] : [6.4, 8.2]) beam(k.rail, [q * xr, Y(61.3), at(55.5)], [q * xr, Y(61.3), at(31.4)], detail ? 0.16 : 0.24, detail ? 0.16 : 0.24)
  }
  // Windows: three either side of a louvred door on the approach face, two small ones between the hoods.
  const pane = (xc: number, w: number, za: number, zb: number, y: number, m: V3) => face(k.win, [xc - w / 2, y, za], [xc + w / 2, y, za], [xc + w / 2, y, zb], [xc - w / 2, y, zb], m)
  const yo = Y(TY1 + 0.04), yi = Y(TY0 - 0.04)
  if (detail) {
    for (const xc of [-8.3, -5.6, -3, 3, 5.6, 8.3]) pane(xc, 1.15, at(57.6), at(59), yo, n)
    slab(k.mint, -1.1, 1.1, Y(TY1), Y(TY1 + 0.18), at(56.4), at(60.1))
    for (const xc of [-1.7, 1.7]) pane(xc, 0.95, at(57.8), at(59), yi, c)
  } else for (const xc of [-5.65, 5.65]) pane(xc, 6.4, at(57.6), at(59), yo, n)

  // Sign gantry over the lanes that approach: right of the road, so on opposite sides of the two towers.
  const e = -s, ys = s > 0 ? 74.2 : 73.4
  slab(k.sign, e * 1.5, e * 8, Y(ys + 1), Y(ys + 1.25), at(29.15), at(30.9))
  slab(k.mint, e * 0.9, e * 9.4, Y(ys - 0.4), Y(ys + 1.9), at(28.3), at(28.6))
  if (detail) for (const z of [at(28.9)]) beam(k.mint, [e * 0.9, Y(ys + 1.85), z], [e * 9.4, Y(ys + 1.85), z], 0.1, 0.1)

  // The operator's house round the Wilmington tower, its windowed end to the north.
  if (s > 0) {
    const [Z0, Z1] = [at(27.7), at(31.2)]
    slab(k.mint, -13.8, 13.8, 68.2, 72.5, Z0, Z1)
    slab(k.mint, -13.8, -9.9, 63.8, 68.2, Z0, Z1); slab(k.mint, 9.9, 13.8, 61.2, 68.2, Z0, Z1)
    // roofs with a small dark overhang
    slab(k.rail, -14, 14, 68, 72.7, Z1, Z1 + 0.22); slab(k.rail, -14, -9.9, 63.6, 68, Z1, Z1 + 0.22); slab(k.rail, 9.9, 14, 61, 68, Z1, Z1 + 0.22)
    const [w0, w1] = [at(29.4), at(30.7)]
    const side = (xs: number, d: number, a: number, b: number) => face(k.win, [xs, a, w0], [xs, b, w0], [xs, b, w1], [xs, a, w1], [d, 0, 0])
    if (detail) {
      for (let i = 0; i < 5; i++) side(-13.84, -1, 64.7 + i * 1.6, 65.8 + i * 1.6)
      for (let i = 0; i < 3; i++) side(13.84, 1, 63 + i * 3, 64.2 + i * 3)
      for (const xc of [-12.9, -11.3, 11.3, 12.9]) pane(xc, 1.05, w0, w1, 72.54, n)
    } else { side(-13.84, -1, 64.6, 71.7); side(13.84, 1, 63, 70.2); for (const xc of [-12.1, 12.1]) pane(xc, 2.7, w0, w1, 72.54, n) }
  }
  if (detail) {
    // The lift and stair shaft up the tower, downstream side; the walkway along the lower strut.
    for (const xs of [5.6, 7.6]) for (const y of [67, 69]) beam(k.mint, [xs, Y(y + 2.4), L.portal], [xs, Y(y + 2.4), L.two], 0.16, 0.16)
    for (let z = L.portal + 1.5; z < L.two; z += 2.3) { const y = Y(71.4); beam(k.mint, [5.6, y, z], [7.6, y, z + 2.2], 0.12, 0.12) }
    for (const h of [0.8, 1.35]) beam(k.mint, [-x, Y(y1 + 0.3), L.one + h], [x, Y(y1 + 0.3), L.one + h], 0.09, 0.09)
    for (let i = 0; i <= 8; i++) beam(k.mint, [-x + (i * x) / 4, Y(y1 + 0.3), L.one + 0.2], [-x + (i * x) / 4, Y(y1 + 0.3), L.one + 1.35], 0.09, 0.09)
  }
  // The floor through the tower.
  floor(k, detail ? [HALF, 67, PIER[1] - 0.5].map(Y).sort((a, b) => a - b) : [HALF, PIER[1] - 0.5].map(Y).sort((a, b) => a - b), detail)
}

export function build(detail: boolean) {
  const k: Kit = { mint: new Part(), green: new Part(), conc: new Part(), rail: new Part(), sign: new Part(), win: new Part() }
  approaches(k, detail)
  liftSpan(k, detail)
  tower(k, 1, detail)
  tower(k, -1, detail)
  return [
    { part: k.mint, material: MINT }, { part: k.green, material: GREEN }, { part: k.conc, material: CONCRETE },
    { part: k.rail, material: WEATHERED }, { part: k.sign, material: SIGN }, { part: k.win, material: WINDOW },
  ]
}

if (import.meta.main)
  for (const detail of [false, true]) {
    const parts = build(detail), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    const name = `ilm-cape-fear-memorial-bridge${detail ? '.detail' : ''}.glb`
    const glb = writeGlb('Cape Fear Memorial Bridge', parts, {
      license: 'CC0-1.0',
      frame: 'Y up, -Z north, +X east, metres; origin at mid lift span on the OSM centre line, on the river (-0.63 m NAVD88)',
      bearing: 113.83, elevation: 0,
    })
    if (tris > (detail ? 40000 : 6500) || glb.length > (detail ? 1536 : 250) * 1024) throw new Error(`${name} over budget: ${tris} triangles, ${glb.length} bytes`)
    await Bun.write(new URL(`../models/${name}`, import.meta.url), glb)
    console.log(`${name}: ${tris} triangles, ${glb.length} bytes; ` + parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
