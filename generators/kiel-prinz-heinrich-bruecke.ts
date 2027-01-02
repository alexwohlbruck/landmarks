/**
 * Prinz-Heinrich-Bruecke, Kiel-Holtenau (1992-96): the western of the two high bridges over the Kiel Canal, procedural geometry, CC0-1.0.
 * Built with the code of its older twin, kiel-olympiabruecke.ts (merge that first); the frame, the road's line and the rules about the
 *   roadway are described there. Origin on this bridge's own axis, midway between its abutments.
 *
 * Published: steel box girder, 518 m long, main span 186 m, 17.5 or 18 m wide depending on the source, a mirrored copy of
 *   the Olympiabruecke (de.wikipedia). Measured clearance 42.55 m above NHN (BSU report 582/22, survey by DMT, 2022); 5 cm more than the
 *   twin's, which is not modelled.
 * Measured: as for the twin, from OSM way/246393006 (18 m wide), the state orthophoto and two photos.
 * What sets it apart: the footway on the west side, piers of paler concrete with the joints of the climbing formwork and heads
 *   that widen along the bridge, clear panels between blue posts on both edges, no lamp masts.
 * Estimated: the heads' size (0.7 m out on each side, from one photo), otherwise as for the twin.
 *
 * Photos (Wikimedia Commons), for proportions and colours only; the full list is in the placement's references.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (DOP20). Ground: the map's terrain, tools/terrain.ts grid 10.121594 54.368808 280 2.5 --bearing 13.87.
 */
import type { GroundGrid } from './bridge-kit'
import { write, type Spec } from './kiel-olympiabruecke'

// The map's terrain under the piers and abutments, metres above NHN.
const GROUND: GroundGrid[] = [{"y0":-275,"x0":-15,"step":2.5,"z":[[39.9,41.0,41.0,40.8,40.8,40.6,40.6,40.5,40.4,40.5,40.5,40.5,40.5],[40.4,41.1,41.0,40.9,40.9,40.7,40.7,40.6,40.5,40.6,40.6,40.5,40.6],[40.4,40.9,40.8,40.8,40.7,40.6,40.6,40.5,40.5,40.5,40.5,40.4,40.5],[39.4,39.6,39.8,39.7,39.6,39.6,39.6,39.6,39.6,39.6,39.7,39.9,39.9],[38.4,38.7,38.7,38.6,38.5,38.5,38.5,38.5,38.4,38.5,38.6,38.8,38.7],[37.3,37.4,37.4,37.4,37.4,37.4,37.4,37.4,37.3,37.3,37.4,37.5,37.5],[36.2,36.4,36.4,36.3,36.3,36.3,36.3,36.2,36.2,36.2,36.2,36.2,36.2],[35.1,35.0,35.2,35.3,35.2,35.2,35.2,35.2,35.2,35.2,35.0,34.9,34.9],[34.1,34.1,34.2,34.3,34.2,34.2,34.2,34.2,34.3,34.2,34.1,34.0,34.0],[33.9,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0],[33.7,34.0,34.0,34.0,33.9,33.9,33.9,33.9,33.9,33.9,33.9,34.0,34.0],[33.7,33.9,33.9,33.9,33.9,33.9,33.9,33.9,33.9,33.9,33.9,33.9,33.9],[33.4,33.7,33.8,33.8,33.8,33.8,33.8,33.8,33.8,33.8,33.8,33.8,33.8]]},
{"y0":-185,"x0":-7.5,"step":2.5,"z":[[9.3,9.1,8.9,8.8,8.7,8.7,8.8],[8.4,8.2,8.0,7.9,7.8,7.7,7.7],[7.8,7.7,7.7,7.7,7.6,7.6,7.5],[7.6,7.5,7.5,7.5,7.4,7.4,7.4],[7.4,7.4,7.3,7.3,7.3,7.3,7.3]]},
{"y0":-97.5,"x0":-7.5,"step":2.5,"z":[[2.8,2.7,2.8,2.7,2.7,2.8,2.7],[2.7,2.7,2.7,2.7,2.7,2.7,2.7],[2.5,2.6,2.6,2.6,2.6,2.6,2.6],[2.5,2.5,2.5,2.5,2.6,2.6,2.6],[2.5,2.5,2.5,2.5,2.6,2.6,2.6]]},
{"y0":87.5,"x0":-7.5,"step":2.5,"z":[[2.6,2.6,2.6,2.6,2.6,2.6,2.6],[2.7,2.7,2.7,2.7,2.7,2.7,2.7],[2.7,2.8,2.8,2.8,2.9,2.8,2.7],[2.7,2.8,2.9,2.9,3.0,2.9,2.8],[2.9,2.9,3.0,3.0,3.0,2.9,2.9]]},
{"y0":175,"x0":-7.5,"step":2.5,"z":[[14.6,14.4,14.3,14.1,14.0,13.9,13.8],[15.3,15.0,14.8,14.6,14.4,14.2,14.0],[15.5,15.3,15.0,14.8,14.6,14.3,14.1],[15.8,15.6,15.3,15.1,14.8,14.6,14.3],[16.3,16.0,15.8,15.5,15.3,15.0,14.8]]},
{"y0":245,"x0":-15,"step":2.5,"z":[[31.9,31.8,31.8,31.7,31.7,31.7,31.7,31.7,31.7,31.7,31.7,31.7,31.8],[31.8,31.8,31.8,31.8,31.8,31.8,31.9,31.9,31.9,32.0,32.0,32.0,32.1],[31.9,32.1,32.1,32.3,32.3,32.4,32.5,32.6,32.7,32.8,33.0,33.1,33.2],[32.9,33.2,33.3,33.3,33.4,33.4,33.5,33.5,33.6,33.6,33.7,33.7,33.8],[33.7,33.8,33.7,33.7,33.8,33.8,33.8,33.9,34.0,34.1,34.1,34.1,34.0],[34.3,34.2,34.1,34.5,34.6,34.7,34.8,34.9,35.0,35.1,35.2,35.1,35.0],[35.3,35.3,35.3,35.5,35.7,35.8,36.0,36.1,36.2,36.3,36.3,36.2,36.2],[36.3,36.5,36.4,36.6,36.8,37.0,37.1,37.2,37.4,37.4,37.4,37.4,37.5],[37.2,37.7,37.6,37.8,37.9,38.2,38.3,38.4,38.5,38.5,38.5,38.6,38.7],[38.1,38.8,38.9,39.1,39.1,39.3,39.4,39.5,39.7,39.7,39.8,39.9,39.9],[38.6,39.9,40.1,40.3,40.4,40.5,40.5,40.5,40.6,40.5,40.5,40.6,40.6],[38.6,40.4,41.0,41.1,41.0,40.9,40.8,40.7,40.6,40.5,40.4,40.5,40.4],[38.3,40.0,41.0,41.0,40.9,40.8,40.7,40.6,40.5,40.4,40.3,40.3,40.3]]}]

export const PRINZ_HEINRICH: Spec = {
  id: 'kiel-prinz-heinrich-bruecke', half: 9, foot: -1, walk: 5.4, bend: 1.1, ground: GROUND, concrete: 0xb4b1a8, heads: true,
  screens: { east: true, west: true }, wall: false, lamps: [],
}
if (import.meta.main) write(PRINZ_HEINRICH)
