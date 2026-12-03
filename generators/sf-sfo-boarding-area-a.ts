/**
 * San Francisco International Airport (SFO): International Terminal
 * Boarding Area A (Skidmore, Owings & Merrill; opened 2000), the pier that
 * runs south-south-west from the International Terminal main hall — procedural,
 * CC0-1.0, no textures.
 *
 *   bun generators/sf-sfo-boarding-area-a.ts
 *
 * Writes models/sf-sfo-boarding-area-a.glb (low) and .detail.glb (mullion
 * groups, finer drums, every jet-bridge leg with its rotunda and cab).
 * Built with the SFO International kit in sf-sfo-international-terminal.ts
 * (merge that first).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 208 (the
 * pier's axis, out from the hall). Anchor = centroid of the OSM outline
 * way/25373323 (-122.3891012, 37.6133418). y = 0 is the apron (about 2 m
 * NAVD88; lidar ground flat within 0.5 m).
 *
 * Identity (photos, NAIP): a 290 m pier of pale grey metal panel with
 * grouped dark-green holdroom windows, its flat roof behind a raised
 * fascia, three oval drums with gently domed roofs over the holdrooms (the
 * "lenses" in the aerials), low service boxes under the jet bridges, a
 * white head block on a diagonal beside the main hall with green glass
 * bands and rooftop plant; jet bridges.
 *
 * Evidence
 * - OSM: way/25373323 (International Boarding Area A, building=
 *   transportation, h25, 4 levels): pier, service boxes, rounded tip and
 *   the diagonal head in one outline; 22 aeroway=jet_bridge ways along it
 *   (drawn, not replaced). It shares its north edge with the main
 *   hall's outline (relation/14273628) and does not overlap it.
 * - Lidar: USGS 3DEP ARRA-CA_GoldenGate_2010 (2010 flight), 1 m grid,
 *   heights above the apron: roof 18.7, its fascia 20.2; the drums 24.4
 *   (y -46..8, 44..92, 128..176, x -16..8); service boxes 10-10.7; jet
 *   bridges 7.5-10; the head 29.1 with plant to 31-32; plant on the
 *   south drum 33.2; a 26 m plant block by the head.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Aerial_view_of_San_Francisco_International_Airport_dllu.jpg, Daniel L.
 *     Lu, CC BY-SA 4.0 (from the west, above: the pier, its drums,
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
 *   diagonal line (x - y = 108, from the lidar's 29 m step).
 * Doubts: no licensed ground-level photo of Boarding Area A's exterior was
 *   found; walls are drawn from the aerials. The lidar is from 2010.
 */
import { newParts, materials, pier, writeModel, SFO, type XY } from './sf-sfo-international-terminal'

export const ANCHOR = { lng: -122.3891012, lat: 37.6133418 }
export const BEARING = 208

/** OSM way/25373323 in this frame, and the jet bridges (building end first). */
export const RING: XY[] = [[-12.6,-173.1],[74.3,-85.9],[78.1,-82.0],[77.3,-81.1],[52.2,-56.1],[45.8,-58.5],[41.0,-60.4],[35.0,-63.4],[29.8,-66.2],[28.0,-62.9],[25.2,-62.9],[25.1,-58.1],[25.1,-56.6],[25.1,-51.0],[24.8,-14.7],[15.8,-14.7],[15.7,-2.4],[15.6,2.1],[15.6,12.2],[15.7,12.7],[24.8,12.7],[24.7,14.0],[24.7,18.8],[24.8,20.5],[24.7,28.5],[15.7,28.5],[15.6,29.3],[15.6,38.2],[15.5,46.3],[15.5,52.5],[15.5,60.3],[24.6,60.3],[24.5,68.8],[24.5,69.9],[24.5,74.0],[24.5,75.9],[24.5,76.3],[15.4,76.3],[15.4,76.9],[15.3,92.0],[15.1,124.8],[15.0,139.1],[15.1,139.5],[24.2,139.5],[24.2,140.2],[24.1,141.6],[24.1,145.3],[24.1,147.3],[24.1,155.5],[15.0,155.5],[15.1,156.3],[15.0,171.2],[14.9,174.5],[14.8,185.4],[14.8,187.5],[14.7,202.9],[23.8,203.0],[23.8,207.0],[23.7,213.6],[23.7,219.1],[20.9,219.1],[16.4,219.0],[14.7,219.1],[14.7,219.7],[11.0,219.7],[9.4,220.2],[7.3,220.9],[3.4,221.8],[-0.2,222.4],[-4.4,222.6],[-8.2,222.4],[-12.0,222.0],[-15.9,221.1],[-18.4,220.4],[-18.9,220.2],[-20.7,219.6],[-23.9,219.6],[-23.9,219.1],[-25.8,219.1],[-30.6,219.1],[-33.0,219.1],[-33.0,216.2],[-33.1,213.6],[-33.0,209.8],[-32.9,206.7],[-32.9,203.0],[-23.9,203.0],[-23.7,187.2],[-23.8,185.0],[-23.7,174.0],[-23.7,170.9],[-23.4,156.0],[-23.7,155.5],[-32.7,155.5],[-32.7,147.0],[-32.7,145.8],[-32.7,142.0],[-32.6,139.5],[-23.6,139.6],[-23.6,138.9],[-23.6,124.3],[-23.4,91.2],[-23.4,76.9],[-23.4,75.9],[-32.3,75.9],[-32.4,74.1],[-32.3,69.9],[-32.3,68.8],[-32.3,60.3],[-23.3,60.4],[-23.0,6.3],[-23.0,1.5],[-23.0,0.6],[-23.0,-3.4],[-32.0,-3.4],[-31.9,-11.3],[-31.9,-13.1],[-31.9,-17.4],[-31.9,-18.4],[-31.9,-19.3],[-22.9,-19.3],[-22.9,-33.5],[-22.7,-82.8],[-31.6,-82.8],[-31.6,-84.6],[-31.6,-88.5],[-31.5,-98.3],[-22.5,-98.3],[-22.5,-112.1],[-22.4,-114.3],[-21.9,-118.8],[-62.8,-160.0],[-58.3,-164.4],[-30.6,-191.8]]
export const JET_BRIDGES: XY[][] = [[[-32.3,69.9],[-34.0,70.1],[-33.6,56.2],[-41.9,34.9]],[[-32.4,74.1],[-38.3,74.1],[-42.9,74.0],[-72.5,61.8]],[[-32.7,142.0],[-34.2,141.7],[-40.2,134.6],[-39.9,115.4]],[[-32.7,145.8],[-44.5,145.6],[-44.0,137.8],[-46.4,115.0]],[[24.7,14.0],[35.9,14.8],[37.6,27.9]],[[24.7,18.8],[27.0,18.5],[29.4,29.7]],[[24.5,69.9],[36.0,70.2],[48.9,104.2]],[[24.5,74.0],[25.9,73.9],[31.9,96.6]],[[24.1,141.6],[35.3,141.9],[38.9,164.6]],[[24.1,145.3],[25.8,145.2],[31.5,170.2]],[[23.7,213.6],[37.9,210.8],[36.4,233.1]],[[16.4,219.0],[16.3,220.2],[4.4,226.8],[-4.5,237.0]],[[-25.8,219.1],[-25.9,227.5],[-42.8,239.6]],[[-30.6,219.1],[-30.6,220.4],[-46.8,232.8]],[[-33.0,216.2],[-49.3,215.4],[-51.8,199.0]],[[-33.0,209.8],[-34.4,209.8],[-37.6,194.5]],[[-33.1,213.6],[-44.0,213.5],[-43.9,211.0],[-45.8,195.0]],[[-31.9,-13.1],[-43.4,-13.4],[-48.0,-43.9]],[[-31.9,-17.4],[-33.4,-17.3],[-40.6,-43.8]],[[-31.6,-88.5],[-33.0,-88.7],[-40.1,-96.6],[-45.8,-125.5],[-55.8,-136.6],[-77.5,-139.5]],[[-31.6,-84.6],[-43.1,-84.8],[-50.4,-124.4],[-52.8,-125.8],[-76.0,-117.8]],[[25.1,-56.6],[27.3,-56.3],[48.3,-33.9],[49.1,-29.6]]]

export function build(detail: boolean) {
  const P = newParts()
  pier(P, {
    ring: RING, x0: -23.0, x1: 15.5, head: [-1, 1, -108],
    eave: 18.7, fascia: 20.2, pod: 10.5, headZ: 29.1,
    drums: [{ y: -19, hl: 27, hw: 15.5, z: 24.4 }, { y: 68, hl: 25, hw: 15.5, z: 24.4 }, { y: 152, hl: 25, hw: 15.5, z: 24.4 }],
    plant: [[-8, 104, 0, 118, 22.3], [-8, 20, 0, 32, 22.3], [-8, 186, 0, 196, 22.3], [-12, 175, -2, 184, 33.2], [2, -66, 15, -50, 26.0], [-12, -143, -2, -128, 32.0], [-44, -180, -36, -164, 32.0]],
    jet: JET_BRIDGES, jetZ: 4.6,
  }, detail)
  return materials(P, SFO.metal)
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 33.2 }
  await writeModel('sf-sfo-boarding-area-a.glb', 'SFO International Boarding Area A', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('sf-sfo-boarding-area-a.detail.glb', 'SFO International Boarding Area A', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
