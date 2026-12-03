/**
 * Federal Triangle service building C: descriptive label, not a verified official building name.
 * OSM way/66418620, May 22 2026 DC extract, OpenStreetMap contributors ODbL:
 * https://www.openstreetmap.org/way/66418620
 * DC OCTO 2022 all-return surface and bare-earth DEM, NOAA dataset 9837:
 * https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9837/dc2022_wash_dc_metadata.html
 * Footprint measured from OSM; height 2.75 m estimated from the local low roof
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
const outline:XY[]=[[1.538, 2.276], [1.538, -2.276], [-1.538, -2.276], [-1.538, 2.265]]
if(area(outline)<0)outline.reverse()
const wall=new Part(),roof=new Part()
const h=2.75
block(wall,roof,outline,0,h,.06)
await save('dc-federal-triangle-service-building-c','Federal Triangle service building C',[-77.03071795, 38.893177550000004],0,[{part:wall,material:PALETTE.stone},{part:roof,material:PALETTE.roof}])
