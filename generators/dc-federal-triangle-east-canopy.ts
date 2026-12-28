/**
 * Federal Triangle east canopy: descriptive label, not a verified official building name.
 * OSM way/1238674768, May 22 2026 DC extract, OpenStreetMap contributors ODbL:
 * https://www.openstreetmap.org/way/1238674768
 * DC OCTO 2022 all-return surface and bare-earth DEM, NOAA dataset 9837:
 * https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9837/dc2022_wash_dc_metadata.html
 * Footprint measured from OSM; height 3.76 m estimated from the local low roof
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
const outline:XY[]=[[-1.408, 1.197], [-1.469, -1.119], [1.408, -1.197], [1.469, 1.119]]
if(area(outline)<0)outline.reverse()
const wall=new Part(),roof=new Part()
const h=3.76
block(roof,roof,outline,h-.22,h,.04)
for(const [x,y] of outline){const px=x*.78,py=y*.78;block(wall,wall,rect(px-.09,py-.09,px+.09,py+.09),0,h-.22,.02)}
await save('dc-federal-triangle-east-canopy','Federal Triangle east canopy',[-77.02831714999999, 38.89377235],0,[{part:wall,material:PALETTE.stone},{part:roof,material:PALETTE.roof}])
