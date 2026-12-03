/**
 * San Francisco International Airport (SFO): International Terminal
 * Boarding Area G (Skidmore, Owings & Merrill; opened 2000), the pier that
 * runs north-west from the International Terminal main hall — procedural,
 * CC0-1.0, no textures.
 *
 *   bun generators/sf-sfo-boarding-area-g.ts
 *
 * Writes models/sf-sfo-boarding-area-g.glb (low) and .detail.glb (mullion
 * groups, finer drums, every jet-bridge leg with its rotunda and cab).
 * Built with the SFO International kit in sf-sfo-international-terminal.ts
 * (merge that first).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 298 (the
 * pier's axis, out from the hall). Anchor = centroid of the OSM outline
 * way/25373322 (-122.390956, 37.6176185). y = 0 is the apron (about 2 m
 * NAVD88; lidar ground flat within 0.5 m).
 *
 * Identity (photos, NAIP): a 330 m pier of pale grey metal panel with
 * grouped dark-green holdroom windows, its flat roof behind a raised
 * fascia, three oval drums with gently domed roofs over the holdrooms (the
 * "lenses" in the aerials), low service boxes under the jet bridges, a
 * white head block on a diagonal beside the main hall with green glass
 * bands and rooftop plant; jet bridges.
 *
 * Evidence
 * - OSM: way/25373322 (International Boarding Area G, building=
 *   transportation, h25, 4 levels): pier, service boxes, rounded tip and
 *   the diagonal head in one outline; 22 aeroway=jet_bridge ways along it
 *   (drawn, not replaced). It shares its south-east edge with the main
 *   hall's outline (relation/14273628) and does not overlap it.
 * - Lidar: USGS 3DEP ARRA-CA_GoldenGate_2010 (2010 flight), 1 m grid,
 *   heights above the apron: roof 18.2, its fascia 19.0; the drums 23.7
 *   (y -102..-48, 24..78, 156..210, x -10..14); service boxes 9-10; jet
 *   bridges 8-10; the head 29.1 with plant to 31.4-31.9; plant on the
 *   north drum 31.2.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Aerial_view_of_San_Francisco_International_Airport_dllu.jpg, Daniel L.
 *     Lu, CC BY-SA 4.0 (from the south-west, above: the pier, its drums,
 *     the head block, colours);
 *   Aerial_view_of_San_Francisco_International_Airport_station,_April_2018.jpg,
 *     Daniel L. Lu, CC BY-SA 4.0 (the head block's corner, from above);
 *   SFO_International_Terminal_(3192188704).jpg, Craig Howell, CC BY 2.0
 *     (the apron and the boarding areas from a gate).
 *   USGS NAIP for the plan, the drums and the roof colours.
 * - Colours: pier walls and drums pale grey metal panel, holdroom glass
 *   dark sea-green (pulled light), roofs mid grey, head block white, jet
 *   bridges silver.
 *
 * Estimated: window bands (photos), the drums' dome rise (0.9 m; lidar
 *   shows them nearly flat), the jet-bridge floor (4.6 m), the head's
 *   diagonal line (x + y = -130, from the lidar's 29 m step).
 * Doubts: no licensed ground-level photo of Boarding Area G's exterior was
 *   found; walls are drawn from the aerials. The lidar is from 2010.
 */
import { newParts, materials, pier, writeModel, SFO, type XY } from './sf-sfo-international-terminal'

export const ANCHOR = { lng: -122.390956, lat: 37.6176185 }
export const BEARING = 298

/** OSM way/25373322 in this frame, and the jet bridges (building end first). */
export const RING: XY[] = [[-71.7,-110.0],[14.0,-195.1],[32.4,-213.0],[59.5,-185.8],[28.2,-155.1],[32.2,-151.2],[34.4,-148.8],[36.4,-146.9],[36.3,-143.8],[40.6,-143.6],[40.6,-137.5],[26.7,-137.6],[26.7,-138.1],[20.8,-141.0],[20.3,-139.9],[23.3,-138.4],[23.3,-132.6],[35.0,-132.7],[35.0,-132.4],[35.1,-130.8],[35.0,-123.4],[35.0,-121.2],[35.0,-120.7],[23.2,-120.8],[23.3,-120.2],[23.2,-104.3],[23.2,-72.5],[23.1,-57.9],[23.2,-57.4],[31.9,-57.4],[31.9,-55.8],[32.0,-55.4],[31.9,-54.6],[31.9,-51.5],[32.0,-51.1],[31.9,-50.3],[31.9,-41.5],[23.1,-41.5],[23.1,-25.7],[23.1,-18.0],[23.1,-10.2],[23.0,-4.5],[23.0,5.6],[23.1,5.9],[31.9,6.0],[31.8,14.7],[31.9,15.5],[31.8,16.0],[31.8,19.0],[31.9,19.6],[31.8,20.2],[31.8,21.8],[23.0,21.9],[23.1,22.3],[23.0,37.0],[23.0,69.9],[22.9,84.6],[22.9,85.1],[31.8,85.1],[31.8,86.7],[31.8,87.2],[31.8,87.9],[31.7,91.0],[31.8,91.7],[31.7,92.2],[31.7,101.2],[22.9,101.1],[22.9,102.0],[22.9,112.6],[22.8,132.6],[31.7,132.7],[31.7,141.2],[31.7,141.7],[31.7,142.4],[31.7,148.6],[31.3,148.6],[30.2,148.6],[29.5,148.6],[22.8,148.7],[22.8,148.8],[22.9,156.7],[22.8,163.6],[22.8,196.4],[22.7,211.1],[22.7,211.8],[31.6,211.8],[31.6,214.0],[31.6,218.6],[31.6,219.2],[31.6,228.8],[22.7,232.1],[22.7,235.1],[22.7,242.2],[22.7,243.4],[22.7,244.4],[20.8,244.3],[19.3,244.4],[18.3,244.4],[14.7,245.5],[11.1,246.3],[7.4,246.9],[3.5,247.1],[-0.4,246.8],[-4.2,246.2],[-7.9,245.3],[-11.5,244.2],[-12.3,244.2],[-13.9,244.1],[-15.9,244.1],[-15.9,243.4],[-15.9,242.0],[-15.9,235.1],[-15.9,231.9],[-24.5,228.4],[-24.5,219.1],[-24.5,218.2],[-24.5,213.6],[-24.5,211.8],[-16.4,211.8],[-15.8,211.8],[-15.9,211.1],[-15.8,196.4],[-15.8,163.5],[-15.7,156.2],[-15.7,148.7],[-15.7,148.4],[-24.4,148.4],[-24.4,146.7],[-24.4,145.9],[-24.4,145.4],[-24.4,142.4],[-24.4,141.8],[-24.4,141.1],[-24.4,132.4],[-15.7,132.5],[-15.7,124.6],[-15.7,116.6],[-15.7,110.2],[-15.7,100.7],[-15.6,89.3],[-15.6,85.0],[-24.3,85.0],[-24.3,76.3],[-24.2,75.5],[-24.3,75.1],[-24.3,71.9],[-24.2,71.2],[-24.3,70.7],[-24.3,69.1],[-15.6,69.1],[-15.6,68.7],[-15.6,54.0],[-15.5,21.3],[-15.5,6.4],[-15.5,5.9],[-24.2,5.9],[-24.2,4.3],[-24.2,3.6],[-24.2,3.1],[-24.2,0.0],[-24.1,-0.8],[-24.2,-1.2],[-24.1,-10.2],[-15.5,-10.2],[-15.4,-25.6],[-15.4,-42.0],[-15.4,-50.3],[-15.4,-86.7],[-28.1,-86.7],[-29.2,-88.6],[-40.8,-82.7],[-45.3,-81.0],[-49.7,-79.4],[-58.7,-76.7],[-66.6,-84.4],[-70.2,-87.8],[-76.3,-93.9],[-77.3,-94.8],[-82.1,-99.7]]
export const JET_BRIDGES: XY[][] = [[[35.1,-130.8],[38.0,-131.0],[49.0,-110.5]],[[35.0,-123.4],[36.0,-123.4],[38.7,-110.2]],[[32.0,-55.4],[35.7,-55.3],[49.2,-38.5]],[[32.0,-51.1],[33.3,-51.1],[39.8,-36.2]],[[31.9,15.5],[35.3,15.3],[47.5,35.1]],[[31.9,19.6],[33.4,19.7],[37.5,37.2]],[[31.8,87.2],[35.2,87.3],[48.7,104.6]],[[31.8,91.7],[33.0,91.5],[38.5,107.7]],[[31.7,141.7],[32.7,141.9],[37.8,147.5],[46.8,179.3]],[[30.2,148.6],[30.1,150.2],[38.6,181.2]],[[31.6,214.0],[32.9,214.1],[38.1,219.6],[48.6,252.3]],[[31.6,218.6],[33.1,218.4],[37.9,253.8]],[[20.8,244.3],[20.6,258.5],[20.5,263.4],[20.5,265.3],[21.5,267.7],[5.6,283.7]],[[-13.9,244.1],[-13.5,256.0],[-13.3,259.4],[-33.3,268.7]],[[-24.5,218.2],[-27.9,218.0],[-40.8,207.3]],[[-24.5,213.6],[-25.9,213.7],[-31.0,204.8]],[[-24.4,145.9],[-27.8,146.2],[-41.2,134.0]],[[-24.4,141.8],[-25.7,142.0],[-30.4,133.3]],[[-24.2,75.5],[-27.9,75.3],[-40.6,62.6]],[[-24.2,71.2],[-25.6,71.0],[-31.6,62.2]],[[-24.2,3.6],[-27.7,3.5],[-48.7,-21.1]],[[-24.1,-0.8],[-25.6,-0.6],[-29.7,-23.7]]]

export function build(detail: boolean) {
  const P = newParts()
  pier(P, {
    ring: RING, x0: -15.5, x1: 23.0, head: [1, 1, -130],
    eave: 18.2, fascia: 19.2, pod: 10.0, headZ: 29.1,
    drums: [{ y: -75, hl: 27, hw: 15.5, z: 23.7 }, { y: 51, hl: 27, hw: 15.5, z: 23.7 }, { y: 183, hl: 27, hw: 15.5, z: 23.7 }],
    plant: [[0, 100, 8, 114, 21.8], [0, -20, 8, -8, 21.8], [0, 128, 8, 140, 21.8], [-1, 203, 9, 212, 31.2], [-54, -101, -46, -93, 31.4], [-44, -116, -36, -108, 31.3], [2, -168, 12, -153, 31.9]],
    jet: JET_BRIDGES, jetZ: 4.6,
  }, detail)
  return materials(P, SFO.metal)
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 31.9 }
  await writeModel('sf-sfo-boarding-area-g.glb', 'SFO International Boarding Area G', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('sf-sfo-boarding-area-g.detail.glb', 'SFO International Boarding Area G', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
