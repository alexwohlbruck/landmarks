/**
 * Captain Jeff Bowen Bridge (Smoky Park Bridge), Asheville: procedural,
 * CC0-1.0, no textures.
 * bun generators/avl-bowen-bridge.ts
 *
 * The twin high-level bridges that carry I-26, I-240, US 19/23 and US 74A over
 * the French Broad River, Craven Street and the railway. One placement for the
 * whole crossing: the 1950 westbound bridge (two haunched plate girders with
 * floorbeams, and the walkway in its hooped fence on the north edge) and the
 * later eastbound bridge (haunched girders, pale paint), on matching concrete
 * portal piers. No road surfaces: a closing plate sits 0.3 m under the map's
 * roadways.
 *
 * Status, December 2026: open. It stood through the September 2024 flood
 * (photographed whole in December 2025 and January 2026). The I-26 Connector works
 * that began in April 2026 have closed nearby ramps and, at night, single
 * lanes; no source reports a change to these bridges or a full closure.
 * Interstate traffic moves to new bridges later in the project.
 *   https://828newsnow.com/news/228822-i-26-connector-reshapes-ashevilles-patton-avenue/
 *
 * Frame: y along the bridge toward downtown (bearing 75.63), x to the south,
 * z up, metres. z = 0 is the river, 598.5 m NAVD88 in the lidar and about
 * 0.3 m over the terrain table's lowest reading. Anchor -82.5720157, 35.5907409,
 * between the two decks.
 *
 * Sources
 * - OSM (© OpenStreetMap contributors): ways 49395607 (westbound), 49395609
 *   (eastbound), 205985230 (walkway). OSM has no man_made=bridge outline here,
 *   so `replaces` is empty. The walkway is mapped about 1.5 m north of the real
 *   one, and the eastbound line is turned 0.4° from the deck (up to 1.4 m off
 *   at its ends); the model follows the lidar.
 * - Lidar (measured; USGS 3DEP NC_Phase5_Buncombe_2017, raw returns):
 *   roadways 28.56 m at y = -200 falling evenly to 26.74 m (westbound) and
 *   26.73 m (eastbound) at y = 200, from tools/bridge_ele.py measure and the
 *   point cloud, spread under 0.06 m; deck edges, barriers, the fence (2.8 m);
 *   the faces of every pier column; the top of the crash walls; the eastbound
 *   pier tops 3.3 m under the road; the solid abutment at y = 145 to 161.
 * - Published: westbound 7 spans, longest 160.1 ft, 1,227.1 ft long, built 1950
 *   (National Bridge Inventory 210323, https://bridgereports.com/nc/buncombe/, as
 *   quoted by a web search, not opened). The measured piers are 48.7 m (160 ft)
 *   apart, and the ends 374 m.
 * - Renamed for Captain Jeff Bowen in 2012; eastbound side added in 1968:
 *   https://en.wikipedia.org/wiki/Interstate_240_(North_Carolina)
 *   https://carolinapublicpress.org/10269/bridge-to-be-named-in-memory-of-asheville-firefighter/
 * - Map terrain: Mapterhorn z15, tools/terrain.ts grid (GROUND below).
 * Photos (evidence, Wikimedia Commons, all by Antony-22, CC BY-SA 4.0,
 * December 2025 and January 2026):
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025b.jpg (south)
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025c.jpg (south-east bank)
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025d.jpg (east end)
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025e.jpg (between the decks)
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025f.jpg (river piers)
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025g.jpg (north)
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025h.jpg (west bank)
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025i.jpg (west bank)
 *   https://commons.wikimedia.org/wiki/File:Jeff_Bowen_Bridge_2025j.jpg (river)
 *
 * Estimated from the photos: girder depth at mid span (2.3 m under the road, 2.5
 * westbound), the portal arches, brackets and hoops at half their real number,
 * lamp posts one per span, the river piers' wall tops, the two eastbound
 * bents near y = 176 and 190 (a few lidar returns). Doubts: the west abutments
 * and the short westbound span past y = 161 are behind trees in every photo
 * and are plain. The ends finish where the lidar ground reaches the road:
 * y = -184 and 180 westbound, -196 and 204 (208 on the south side) eastbound. At the
 * westbound east end the hillside reaches the deck's north corner first and covers
 * up to 0.35 m of the closing plate (25 m²), which is under the map's road.
 */
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { band, bead, chamferedRect, face, footedLoft, groundAt, rod, stations, tube, type GroundGrid } from './bridge-kit'

// Mapterhorn, x -30..30 by y -215..215, every 5 m, metres above 598.19 m
const GROUND: GroundGrid = { x0: -30, y0: -215, step: 5, z: [
  [29.5, 29.2, 28.9, 29, 28.9, 28.9, 28.6, 29, 29.1, 28.9, 28.9, 28.9, 28.9], // -215
  [29.4, 29.3, 28.9, 28.9, 28.9, 28.8, 28.6, 29, 29, 28.9, 28.8, 28.9, 28.6], // -210
  [29.2, 29.2, 28.9, 28.9, 28.9, 28.8, 28.6, 28.9, 28.9, 28.9, 28.8, 28.9, 28.5], // -205
  [29.1, 29.1, 28.9, 28.9, 28.9, 28.9, 29, 28.9, 28.9, 28.8, 28.7, 28.6, 27.8], // -200
  [28.8, 28.8, 28.9, 28.9, 28.9, 28.6, 27.1, 27.5, 27.9, 27.9, 27.9, 26.9, 26.1], // -195
  [26.8, 26.6, 28.8, 28.9, 28.8, 28, 23.9, 23.5, 23.5, 23.8, 23.8, 23.4, 23.6], // -190
  [23.2, 23.3, 28.8, 28.8, 28.8, 27.6, 21.2, 20.7, 20.6, 20.5, 20.5, 20.7, 21.1], // -185
  [20.4, 19.8, 21.2, 20.4, 21.2, 21.1, 19.6, 19.5, 19.6, 19.6, 19.7, 19.8, 20], // -180
  [19.4, 19.4, 19.4, 19.5, 19.4, 19.3, 19.3, 19.3, 19.4, 19.5, 19.6, 19.8, 19.9], // -175
  [19.4, 19.4, 19.4, 19.3, 19.3, 19.2, 19.2, 19.3, 19.4, 19.4, 19.5, 19.7, 19.8], // -170
  [19.5, 19.2, 18.7, 18.5, 18.5, 18.7, 18.9, 18.9, 18.9, 19, 19.1, 19.2, 19.3], // -165
  [16.1, 14.8, 15.1, 15.2, 15.5, 15.4, 15.9, 15.6, 16.3, 16.1, 16.3, 16.1, 15.8], // -160
  [12.5, 10.9, 11.2, 11.7, 12.1, 11.5, 11.7, 12.2, 12.5, 12.8, 12.9, 12.3, 12.1], // -155
  [8.8, 7.2, 8.1, 8.3, 8.6, 8.1, 7.9, 8.3, 8.6, 8.9, 8.9, 9, 8.6], // -150
  [6, 5.2, 5.4, 5.7, 5.5, 5.5, 5.6, 5.4, 5.4, 5.6, 5.4, 5.3, 5.2], // -145
  [4.6, 4.5, 4.5, 4.7, 4.8, 4.8, 4.6, 4.5, 4.4, 4.3, 4.1, 4, 3.9], // -140
  [5.7, 5.6, 5.4, 5.5, 5.3, 5.2, 4.9, 4.7, 4.6, 4.4, 4.3, 4.7, 5], // -135
  [5.7, 5.7, 5.6, 5.7, 5.7, 5.7, 5.7, 5.6, 5.6, 5.4, 5.4, 5.5, 5.4], // -130
  [5.9, 5.9, 5.7, 5.7, 5.7, 5.7, 5.7, 5.7, 5.7, 5.6, 5.6, 5.6, 5.6], // -125
  [6, 5.9, 5.9, 5.9, 5.8, 5.7, 5.7, 5.7, 5.7, 5.8, 5.7, 5.7, 5.7], // -120
  [6, 5.9, 5.9, 5.9, 5.8, 5.7, 5.6, 5.8, 5.8, 5.9, 5.8, 5.8, 5.7], // -115
  [5.9, 5.9, 6, 6, 6, 5.9, 5.9, 5.8, 5.8, 5.8, 5.7, 5.7, 5.8], // -110
  [5.8, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 5.8, 5.8], // -105
  [4.5, 4.8, 5.2, 5.3, 5.3, 5.4, 5.7, 5.7, 5.8, 5.8, 5.9, 5.9, 5.9], // -100
  [1, 0.7, 1.7, 2.4, 2.6, 2.6, 3.5, 3.9, 4.9, 5.2, 5.6, 5.7, 5.7], // -95
  [0.3, 0.3, 0.3, 0.4, 0.4, 0.4, 0.4, 1.1, 1.9, 2.5, 3.4, 4.5, 5.1], // -90
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 1, 1.4, 2, 2.8, 3.4], // -85
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.7], // -80
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4], // -75
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4], // -70
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4], // -65
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4], // -60
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4], // -55
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4], // -50
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4, 0.4], // -45
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4, 0.4], // -40
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4, 0.4], // -35
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4, 0.4, 0.4], // -30
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4, 0.4, 0.4], // -25
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4, 0.4, 0.4], // -20
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4, 0.4, 0.4], // -15
  [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4, 0.4, 0.4, 0.4], // -10
  [0.7, 0.3, 0.3, 0.3, 0.5, 0.4, 0.8, 0.8, 0.6, 0.4, 0.5, 0.4, 0.4], // -5
  [3.4, 2.7, 2.3, 1.8, 1.9, 0.9, 1.9, 2.4, 2.3, 2.3, 2.2, 2.1, 1.8], // 0
  [3.4, 3.5, 3.3, 2.7, 2.7, 1.7, 2.7, 3, 2.6, 2.6, 2.4, 2.5, 2.5], // 5
  [3.7, 4.4, 4.5, 4.3, 4.1, 3.7, 3.5, 3.3, 3, 2.8, 2.6, 2.7, 2.7], // 10
  [4.3, 4.8, 4.7, 4.6, 4.2, 3.9, 3.7, 3.4, 3.1, 2.9, 2.8, 3, 2.9], // 15
  [4.4, 4.9, 4.8, 4.7, 4.4, 4.2, 4, 3.7, 3.1, 2.9, 3, 3.1, 3.1], // 20
  [4.3, 4.8, 4.8, 4.7, 4.6, 4.5, 4.5, 4, 3, 3, 3, 2.8, 3.1], // 25
  [4.2, 4.7, 4.7, 4.8, 4.7, 4.7, 4.8, 4.1, 3.2, 3.1, 3, 2.8, 2.9], // 30
  [4, 4.4, 4.6, 4.8, 4.8, 4.7, 4.6, 3.6, 3.2, 3.2, 3.1, 3, 3.4], // 35
  [4, 4, 4.6, 4.8, 4.9, 4.8, 4, 3.5, 3.4, 3.6, 3.7, 3.7, 3.8], // 40
  [3.2, 3.6, 4.4, 4.7, 4.7, 4.8, 3.6, 3.4, 3.5, 3.6, 3.7, 3.8, 3.8], // 45
  [3, 3.2, 3.9, 4.5, 4.6, 3.9, 3.4, 3.4, 3.5, 3.6, 3.7, 3.7, 3.7], // 50
  [2.9, 3, 3.3, 3.9, 3.9, 3.3, 3.3, 3.3, 3.4, 3.4, 3.4, 3.5, 3.6], // 55
  [2.8, 2.9, 2.9, 3, 3, 3.1, 3.2, 3.2, 3.3, 3.4, 3.4, 3.5, 3.6], // 60
  [2.7, 2.8, 2.8, 2.9, 2.9, 3, 3.1, 3, 3.1, 3.2, 3.3, 3.4, 3.7], // 65
  [2.7, 2.8, 2.8, 2.8, 2.9, 2.9, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.6], // 70
  [2.7, 2.7, 2.8, 2.8, 2.8, 2.9, 2.9, 3, 3, 3.2, 3.2, 3.3, 3.4], // 75
  [2.9, 2.8, 2.9, 2.9, 2.9, 2.9, 2.9, 3, 3.1, 3.2, 3.3, 3.3, 3.5], // 80
  [2.9, 2.8, 2.8, 2.9, 2.9, 2.9, 2.9, 2.9, 3, 3.1, 3.1, 3.3, 3.4], // 85
  [2.9, 2.9, 2.9, 3, 3.1, 3, 3, 2.9, 2.9, 2.9, 3, 3.1, 3.2], // 90
  [2.9, 3, 3, 3, 3.2, 3.2, 3.1, 3, 3, 3, 3, 3.1, 3.1], // 95
  [3, 3.1, 3, 3.1, 3.2, 3.2, 3.2, 3.1, 3.1, 3.1, 3.1, 3.2, 3.2], // 100
  [3.2, 3.7, 4, 3.7, 3.7, 3.5, 3.3, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2], // 105
  [4, 4.1, 4.4, 4, 3.8, 3.7, 3.4, 3.4, 3.4, 3.3, 3.3, 3.2, 3.3], // 110
  [6.7, 6.1, 5.2, 4.8, 4.4, 4.1, 3.6, 3.5, 3.3, 3.4, 3.5, 3.4, 3.3], // 115
  [7.3, 7.2, 6.9, 6.5, 5.9, 5.6, 5, 4.1, 3.8, 3.7, 3.6, 3.5, 3.3], // 120
  [7.5, 7.4, 7.4, 7.2, 7.1, 6.9, 6.8, 6.2, 5.3, 4.7, 4.2, 3.8, 3.5], // 125
  [7.6, 7.5, 7.4, 7.4, 7.3, 7.3, 7.2, 7, 6.7, 6.3, 5.9, 5.4, 4.3], // 130
  [11.7, 9, 7.8, 7.6, 7.4, 7.3, 7.3, 7.2, 7.2, 7.1, 6.9, 6.7, 6.4], // 135
  [16.6, 16.5, 13.9, 10.7, 8.7, 7.9, 7.5, 7.3, 7.3, 7.2, 7.1, 7.1, 7], // 140
  [16.7, 16.7, 16.1, 15.1, 13.7, 12.4, 11.5, 8.9, 7.5, 7.3, 7.1, 7.1, 7.1], // 145
  [16.7, 16.8, 16.6, 15.7, 15.2, 14.8, 14.9, 13.1, 10.7, 9.3, 8, 7.4, 7.1], // 150
  [16.9, 16.9, 16.8, 16.7, 16.6, 16.4, 16.1, 13.8, 12.6, 11.3, 10.2, 9.3, 8.6], // 155
  [17.2, 16.9, 16.9, 16.9, 16.9, 16.9, 16.4, 14.5, 14.1, 13.3, 12.3, 10.8, 8.9], // 160
  [17.5, 17.3, 17, 17, 16.9, 16.9, 16.5, 15, 14.9, 14.3, 13.6, 12.4, 10.1], // 165
  [20.2, 18.6, 17.9, 17.7, 17.4, 17.1, 16.8, 16.1, 15.3, 14.8, 13.9, 12.8, 12.5], // 170
  [24.6, 21.9, 26, 19.4, 17.8, 17.2, 17, 16.6, 16, 15.3, 14.4, 13.1, 12.8], // 175
  [28.4, 25.7, 27.1, 27.1, 23.5, 17.9, 17.2, 17, 16.6, 16.1, 15.6, 13.6, 13], // 180
  [30.8, 27.6, 27.1, 27.2, 27.1, 26.6, 18.8, 17.5, 17.2, 17.1, 17, 15.4, 13.8], // 185
  [30.9, 27.6, 27.1, 27.1, 27.1, 26.4, 21, 19.3, 18.4, 18, 17.8, 17.4, 15.5], // 190
  [30.6, 27.6, 27.1, 27.1, 27.1, 26.9, 24.1, 21.9, 20.4, 19.4, 18.5, 18.1, 17.9], // 195
  [30.7, 27.6, 27.1, 27.1, 27.1, 27.1, 26.5, 25.4, 23.8, 22.5, 20.5, 19.2, 18.6], // 200
  [30.2, 27.6, 27, 27.1, 27.1, 27.1, 27.2, 27.3, 26.8, 25.4, 23.3, 21.8, 20.8], // 205
  [30.1, 27.6, 27, 27, 27.1, 27.2, 27.4, 27.4, 27.1, 27, 26.7, 25.4, 24.1], // 210
  [30.3, 27.7, 27, 27, 27.1, 27.2, 27.4, 27.4, 27.1, 27, 26.9, 27, 26.6], // 215
] }
const ground = (x: number, y: number) => Math.max(0, groundAt(GROUND, x, y) - 0.3)

/** Under the ends the bank is steeper than the 5 m grid shows, so their walls go a little into it. */
const bank = (x: number, y: number) => ground(x, y) - (y > 175 && y < 187 && x > -10 && x < 0 ? 1.7 : 0.15)

const roadW = (y: number) => 27.65 - 0.00455 * y
const roadE = (y: number) => 27.635 - 0.00458 * y

const CONCRETE: MaterialSpec = finish('bowen-concrete', 0xd3c9b6)
const PALE: MaterialSpec = finish('bowen-steel-pale', 0xdfe3df)
const GREY: MaterialSpec = finish('bowen-steel-grey', 0xa9b2ae)
const PATH: MaterialSpec = { name: 'path', color: 0xe6e0d6, roughness: 0.9 }
const POLE: MaterialSpec = finish('bowen-fence', 0x5d666a)
const LAMP: MaterialSpec = { name: 'lamp', color: 0x9aa0a6, roughness: 0.6 }

type Bridge = {
  road: (y: number) => number
  x0: number; x1: number // deck edges
  g0: number; g1: number // girder (and column) centres
  y0: number; y1: number // landings
  piers: number[]; walls: (number | null)[] // pier lines and the tops of their crash walls
  spans: number[] // the haunched steel's supports
  mid: number
  steel: Part
}

export function build(detail: boolean) {
  const concrete = new Part(), pale = new Part(), grey = new Part(), path = new Part(), pole = new Part(), lamp = new Part()

  const west: Bridge = {
    road: roadW, x0: -23, x1: -4, g0: -19.95, g1: -6.25, y0: -183.8, y1: 179.6, mid: 2.5, steel: grey,
    piers: [-140, -91.2, -42.5, 6.2, 54.8, 103], walls: [5, 4.9, 5.6, 5, 4.6, null], spans: [-183, -140, -91.2, -42.5, 6.2, 54.8, 103, 145.5],
  }
  const east: Bridge = {
    road: roadE, x0: 4.4, x1: 23.2, g0: 5.95, g1: 21.55, y0: -196, y1: 204, mid: 2.3, steel: pale,
    piers: [-136.3, -87.6, -38.8, 10, 58.4, 107.2], walls: [5.8, 5.8, 5.8, 5, 4.6, 4.8], spans: [-185, -136.3, -87.6, -38.8, 10, 58.4, 107.2, 156],
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
    band(p, x0, x1, [y0, y1], () => z1, () => z0)

  for (const b of [west, east]) {
    const PIER = 3.3
    const first = b.spans[0], last = b.spans[b.spans.length - 1]
    /** How far the girders' lower edge is under the road. */
    const depth = (y: number) => {
      if (y < first) return PIER - Math.min(0.7, (first - y) * 0.09)
      if (y >= last) return PIER - Math.min(1.1, (y - last) * 0.15)
      const i = b.spans.findIndex((s) => s > y), a = b.spans[i - 1], c = b.spans[i]
      const t = (2 * y - a - c) / (c - a)
      return b.mid + (PIER - b.mid) * t * t
    }
    const n = detail ? 10 : 6
    const steelYs = b.spans.flatMap((s, i) => i ? stations(b.spans[i - 1], s, (s - b.spans[i - 1]) / n + 1e-6).slice(1) : [s])
    const ends = [b.y0, b.y1]
    const deckYs = [b.y0, b.y1]

    // --- deck: the slab's edges, its underside, and the plate under the map's road
    const slab = (y: number) => b.road(y) - 0.55
    for (const [x, s] of [[b.x0, -1], [b.x1, 1]] as [number, number][]) for (let i = 1; i < deckYs.length; i++) {
      const [u, v] = [deckYs[i - 1], deckYs[i]], up = b === west && s < 0 ? -0.2 : 0.2 // the walkway has its own edge
      face(concrete, [x, u, slab(u)], [x, v, slab(v)], [x, v, b.road(v) + up], [x, u, b.road(u) + up], [s, 0, 0])
    }
    band(concrete, b.x0, b.x1, deckYs, (y) => b.road(y) - 0.3, slab, { top: true, bottom: true, ends: true })

    // --- girders
    const w = 0.28
    for (const x of [b.g0, b.g1]) {
      band(b.steel, x - w, x + w, steelYs, slab, (y) => b.road(y) - depth(y), { out: true, in: true, bottom: true })
      if (detail) band(b.steel, x - 0.45, x + 0.45, steelYs, (y) => b.road(y) - depth(y) + 0.14, (y) => b.road(y) - depth(y))
    }
    const tail: [number, number][] = b === west ? [[161, 179]] : [[156, 204]]
    for (const [u, v] of tail) for (const x of [b.g0, b.g1])
      band(b.steel, x - w, x + w, [u, Math.min(v - 1, u + 7.4), v], slab, (y) => b.road(y) - (b === west ? 2.2 : depth(y)), { out: true, in: true, bottom: true, ends: true })

    if (detail) {
      const steelGirder = (x: number, d: number) => band(b.steel, x - 0.14, x + 0.14, steelYs, slab, (y) => b.road(y) - depth(y) + d, { out: true, in: true, bottom: true })
      if (b === east) for (let i = 1; i < 5; i++) steelGirder(b.g0 + ((b.g1 - b.g0) * i) / 5, 0.15)
      // floorbeams (cross frames on the later bridge) and the lateral bracing between them
      for (let i = 1; i < b.spans.length; i++) {
        const ys = stations(b.spans[i - 1], b.spans[i], 8.2)
        ys.forEach((y, k) => {
          if (k && k < ys.length - 1) {
            const top = slab(y), bot = b.road(y) - (b === west ? 1.7 : 1.1)
            for (const s of [-1, 1]) face(b.steel, [b.g0, y + s * 0.12, bot], [b.g1, y + s * 0.12, bot], [b.g1, y + s * 0.12, top], [b.g0, y + s * 0.12, top], [0, s, 0])
            face(b.steel, [b.g0, y - 0.12, bot], [b.g1, y - 0.12, bot], [b.g1, y + 0.12, bot], [b.g0, y + 0.12, bot], [0, 0, -1])
          }
          if (b === west && k) {
            const z = (q: number) => b.road(q) - depth(q) + 0.2, p = ys[k - 1]
            rod(b.steel, [b.g0, p, z(p)], [b.g1, y, z(y)], 0.1); rod(b.steel, [b.g1, p, z(p)], [b.g0, y, z(y)], 0.1)
          }
        })
      }
      // the older bridge's brackets, out from the girders to the slab's edges
      if (b === west) for (const y of stations(first, last, 3.7)) for (const [g, e] of [[b.g0 - w, b.x0 + 0.25], [b.g1 + w, b.x1 - 0.2]]) {
        const s = Math.sign(e - g), top = slab(y), low = b.road(y) - 2.0, q = 0.09
        const A = (o: number): V3[] => [[g, y + o, low], [e, y + o, top - 0.18], [e, y + o, top], [g, y + o, top]]
        face(b.steel, ...(A(-q) as [V3, V3, V3, V3]), [0, -1, 0]); face(b.steel, ...(A(q) as [V3, V3, V3, V3]), [0, 1, 0])
        const [a0, a1] = [A(-q), A(q)]
        face(b.steel, a0[0], a0[1], a1[1], a1[0], [s * 0.7, 0, -0.7])
      }
    }

    // --- piers: two columns, the arched portal beam, a crash wall between their pedestals
    const pier = (y: number, wall: number | null, wide = false) => {
      const top = b.road(y) - PIER + 0.02, hw = 0.75, hd = 1.02
      if (wide) { // the solid pier at the end of the later bridge's long spans
        footedLoft(concrete, ground, [{ plan: chamferedRect(b.g0 - hw, b.g1 + hw, y - hd, y + hd, 0.2), z: 'ground' }, { plan: chamferedRect(b.g0 - hw, b.g1 + hw, y - hd, y + hd, 0.2), z: top }], 4)
        return
      }
      for (const x of [b.g0, b.g1]) {
        const col = chamferedRect(x - hw, x + hw, y - hd, y + hd, 0.3)
        const foot = chamferedRect(x - hw - 0.18, x + hw + 0.18, y - hd - 0.2, y + hd + 0.2, 0.3)
        if (wall !== null) footedLoft(concrete, ground, [{ plan: foot, z: 'ground' }, { plan: foot, z: wall }, { plan: col, z: wall + 0.25 }, { plan: col, z: top }], 4)
        else footedLoft(concrete, ground, [{ plan: col, z: 'ground' }, { plan: col, z: top }], 4)
      }
      const xa = b.g0 + hw - 0.05, xb = b.g1 - hw + 0.05
      if (wall !== null) {
        const r = chamferedRect(xa - 0.2, xb + 0.2, y - 0.85, y + 0.85, 0)
        footedLoft(concrete, ground, [{ plan: r, z: 'ground' }, { plan: r, z: wall - 0.1 }], 5)
      }
      // the portal beam: deep at the columns, arched between them
      const arch = detail ? 12 : 8, bd = 0.72, c = (xa + xb) / 2, h = (xb - xa) / 2
      const low = (x: number) => top - 3.2 + 1.35 * (1 - ((x - c) / h) ** 2)
      for (let i = 0; i < arch; i++) {
        const u = c - h * Math.cos((Math.PI * i) / arch), v = c - h * Math.cos((Math.PI * (i + 1)) / arch)
        for (const s of [-1, 1]) face(concrete, [u, y + s * bd, low(u)], [v, y + s * bd, low(v)], [v, y + s * bd, top], [u, y + s * bd, top], [0, s, 0])
        face(concrete, [u, y - bd, low(u)], [v, y - bd, low(v)], [v, y + bd, low(v)], [u, y + bd, low(u)], [((u + v) / 2 - c) / -h * 0.6, 0, -1])
      }
      face(concrete, [xa, y - bd, top], [xb, y - bd, top], [xb, y + bd, top], [xa, y + bd, top], [0, 0, 1])
    }
    b.piers.forEach((y, i) => pier(y, b.walls[i]))

    // --- the ends
    const block = (u: number, v: number, x0 = b.x0 + 0.5, x1 = b.x1 - 0.5) => {
      const r = chamferedRect(x0, x1, u, v, 0), z = Math.min(b.road(u), b.road(v)) - 0.5
      footedLoft(concrete, bank, [{ plan: r, z: 'ground' }, { plan: r, z }], 3, false) // the slab covers it
    }
    const bent = (y: number, d: number) => { // short columns under a cap, on the slopes
      for (const x of [b.g0, b.g1]) {
        const r = chamferedRect(x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0.15)
        footedLoft(concrete, ground, [{ plan: r, z: 'ground' }, { plan: r, z: b.road(y) - d - 0.9 }], 3)
      }
      box(concrete, b.g0 - 0.8, b.g1 + 0.8, y - 0.65, y + 0.65, b.road(y) - d - 1, b.road(y) - d + 0.02)
    }
    /** A retaining wall under the slab's south edge, where the fill beside the landing falls away. */
    const wing = (u: number, v: number) => {
      const r = chamferedRect(b.x1 - 0.95, b.x1, Math.min(u, v), Math.max(u, v), 0), z = Math.min(b.road(u), b.road(v)) + 0.72
      footedLoft(concrete, bank, [{ plan: r, z: 'ground' }, { plan: r, z }], 3)
    }
    if (b === west) {
      block(b.y0, first + 0.6); wing(b.y0, -196)
      block(145.2, 161.2); block(178.4, b.y1); wing(b.y1, 199)
    } else {
      block(b.y0, -193)
      for (const x of [b.g0, b.g1]) band(b.steel, x - w, x + w, [-193.5, first], slab, (y) => b.road(y) - depth(y), { out: true, in: true, bottom: true })
      bent(first, 3.3)
      pier(156, null, true); bent(176, 2.2); bent(190, 2.2); block(202.5, b.y1)
      // the hillside falls away to the south, so that half of the deck lands farther on
      const mid = 16
      band(concrete, mid, b.x1, [b.y1, 208], (y) => b.road(y) - 0.3, slab, { top: true, out: true, bottom: true, ends: true })
      block(b.y1, 208, mid, b.x1 - 0.2)
      band(concrete, b.x1 - 1.65, b.x1, [b.y1, 208], (y) => b.road(y) + (detail ? 0.25 : 0.62), (y) => b.road(y) - 0.35)
    }

    // --- barriers
    const rail = (p: Part, x0: number, x1: number, z0: number, z1: number) =>
      band(p, Math.min(x0, x1), Math.max(x0, x1), ends, (y) => b.road(y) + z1, (y) => b.road(y) + z0)
    if (b === west) {
      rail(concrete, -21.35, -20.65, -0.35, 0.72)
      rail(concrete, b.x1 - 0.95, b.x1, -0.35, 0.72)
      rail(path, b.x0, -21.35, -0.2, 0.14)
    } else {
      rail(concrete, b.x0, b.x0 + 1.75, -0.35, detail ? 0.48 : 0.85)
      rail(concrete, b.x1 - 1.65, b.x1, -0.35, detail ? 0.25 : 0.62)
      if (detail) for (const [x, z0, z1] of [[b.x0 + 1.2, 0.48, 0.92], [b.x1 - 1.3, 0.25, 0.65]]) {
        rail(pole, x - 0.14, x + 0.14, z1 - 0.18, z1)
        for (const y of stations(b.y0 + 1, b.y1 - 1, 4)) rod(pole, [x, y, b.road(y) + z0 - 0.02], [x, y, b.road(y) + z1 - 0.1], 0.09, 3)
      }
    }
  }

  if (detail) {
    // the walkway's hooped fence, half the real hoops
    const xo = -22.85, xi = -21.28, c = (xo + xi) / 2, r = (xi - xo) / 2, top = 2.05
    for (const y of stations(-183, 179, 3.7)) {
      const z = roadW(y)
      const arc: V3[] = Array.from({ length: 5 }, (_, i) => { const a = Math.PI * (1 - i / 4); return [c + r * Math.cos(a), y, z + top + r * Math.sin(a)] })
      tube(pole, [[xo, y, z + 0.1], ...arc, [xi, y, z + 0.7]], 0.06, 3)
    }
    for (const [x, h] of [[xo, 1.1], [xo, top], [xi, top], [c, top + r]]) rod(pole, [x, -184, roadW(-184) + h], [x, 179, roadW(179) + h], 0.05, 3)
    // lamp posts on the two barriers that face each other across the gap
    for (const [x, s, road, ys] of [[-4.45, -1, roadW, [-165, -116, -67, -18, 31, 80, 129, 172]], [4.9, 1, roadE, [-160, -111, -62, -13, 36, 85, 134, 180]]] as [number, number, (y: number) => number, number[]][])
      for (const y of ys) {
        const z = road(y)
        tube(pole, [[x, y, z + 0.4], [x, y, z + 7.8], [x + s * 0.6, y, z + 8.5], [x + s * 2.2, y, z + 8.7]], 0.11, 4)
        bead(lamp, [x + s * 2.3, y, z + 8.6], 0.32)
      }
  }
  return [
    { part: concrete, material: CONCRETE }, { part: pale, material: PALE }, { part: grey, material: GREY },
    { part: path, material: PATH }, { part: pole, material: POLE }, { part: lamp, material: LAMP },
  ]
}

if (import.meta.main) for (const detail of [false, true]) {
  const glb = writeGlb('avl-bowen-bridge', build(detail), { license: 'CC0-1.0', source: 'generators/avl-bowen-bridge.ts' })
  await Bun.write(join(import.meta.dir, `../models/avl-bowen-bridge${detail ? '.detail' : ''}.glb`), glb)
}
