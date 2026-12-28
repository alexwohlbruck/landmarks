/**
 * Federal Triangle service building A: descriptive label, not a verified official building name.
 * OSM way/66418993, May 22 2026 DC extract, OpenStreetMap contributors ODbL:
 * https://www.openstreetmap.org/way/66418993
 * DC OCTO 2022 all-return surface and bare-earth DEM, NOAA dataset 9837:
 * https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9837/dc2022_wash_dc_metadata.html
 * Footprint measured from OSM; height 2.64 m estimated from the local low roof
 * cluster, excluding adjacent complex roof returns around 27 m. The building-only
 * DSM omits some low objects; the all-return surface confirms low returns here.
 * Surface returns alone do not verify current appearance or permanence.
 * No inspectable licensed facade photo: plain draft, no invented doors/windows.
 * Roof thickness, supports (canopy only), bevel and neutral colors are estimates.
 * Ground is the map's. This model does not duplicate paving or vegetation.
 */
import { Part } from './mesh'
import { PALETTE } from './palette'
import { block, area, rect, save, type XY } from './chi-aon-center'
const outline:XY[]=[[1.408, 2.594], [1.373, -2.594], [-1.408, -2.571], [-1.365, 2.594]]
if(area(outline)<0)outline.reverse()
const wall=new Part(),roof=new Part()
const h=2.64
block(wall,roof,outline,0,h,.06)
await save('dc-federal-triangle-service-building-a','Federal Triangle service building A',[-77.03128385, 38.8931673],0,[{part:wall,material:PALETTE.stone},{part:roof,material:PALETTE.roof}])
