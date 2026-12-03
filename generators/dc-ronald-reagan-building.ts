/**
 * Ronald Reagan Building and International Trade Center, original procedural draft.
 * Footprint: https://www.openstreetmap.org/way/66418949 (May 22 2026 OSM extract,
 * ODbL, OpenStreetMap contributors). Main/north mass split and curved portico are
 * traced from that footprint and DC OCTO 2022 roof elevations, not commercial imagery.
 * NOAA dataset9837: https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9837/dc2022_wash_dc_metadata.html
 * Ground p10=2.872m NAVD88; measured main roof median38.588m, north36.328m above it.
 * 1.1m simplification removes small mapped facade notches; all dimensions in metres.
 * https://www.gsa.gov/system/files/FY%202024%20Washington%20DC%20Ronald%20Reagan%20Building%20Complex.pdf
 * describes five office towers linked by atrium and public concourses.
 * https://www.loc.gov/item/dc1049/ identifies the ten-story rotunda and cone skylight.
 * https://pubs.usgs.gov/gip/stones/stops6-27.html identifies Indiana limestone.
 * Atrium opening outline follows low/missing lidar returns; glass-surface heights
 * cannot be recovered reliably from these returns. The tapered glazed envelope,
 * 38.1m high end (published125ft atrium), roof subdivisions and window spacing are
 * estimated. https://www.washingtonpost.com/archive/politics/1997/06/06/grand-tour-of-reagan-building-reinforces-facilitys-grand-scale/21da1216-cd1c-403c-9c89-741ab9f02bd0/
 * South service-lane edge is inset about 1.5m to clear separately mapped
 * service building way66418620 after projected placement/overlap checking.
 * Limestone is a palette interpretation of documented material, not photo sampled.
 * Identified photographs: Jerry Glaser/USCBP public domain, Wikimedia Commons
 * File:The_Ronald_Reagan_Building_(28785424127).jpg and
 * File:The_Ronald_Reagan_Building_(41865972070).jpg. Downloads were blocked;
 * these are NOT visually inspected evidence. Photographic comparison is pending.
 * Facade openings are abstract estimates, with window groups spanning multiple floors.
 * No ground, public-art sculpture, lettering or interior furnishings. Night window
 * emission is a presentation convention; no night lighting survey was obtained.
 */
import {Vector2,ShapeUtils} from 'three'
import {Part,type V3} from './mesh'
import {PALETTE,finish} from './palette'
import {walls,block,rect,inset,bays,panel,onWall,area,save,type XY} from './chi-aon-center'
type Plan={outer:XY[];holes:XY[][]}
const stone=new Part(),trim=new Part(),roof=new Part(),window=new Part(),glass=new Part(),door=new Part()
const plans:{[key:string]:Plan}={"main":{"outer":[[-78.57,-80.32],[-76.96,-81.22],[-78.39,-82.08],[-78.32,-97.97],[-37.73,-98.22],[-36.83,-100.03],[-21.46,-99.87],[-21.46,-96.9],[14.45,-96.9],[16.49,-100.03],[65.55,-98.44],[65.98,-88.04],[69.22,-88.1],[69.24,-86.03],[71.72,-86.05],[71.83,-65.08],[51.01,-59.6],[43.69,-54.53],[37.38,-47.38],[33.1,-47.61],[26.4,-53.25],[22.72,-52.09],[27.97,-36.31],[33.57,-39.48],[35.5,-35.56],[43.07,-35.09],[43.09,-20.01],[40.64,-18.93],[44.56,-7.54],[47.8,-8.73],[50.48,0.0],[48.0,0.0],[48.8,2.4],[48.08,2.61],[50.63,11.05],[51.6,10.79],[59.31,33.93],[58.27,34.27],[64.8,53.2],[1.91,53.2],[1.9,50.39],[-6.51,52.68],[-21.73,51.02],[-21.72,53.1],[-48.42,52.91],[-50.14,52.46],[-50.47,43.61],[-78.18,43.36],[-78.45,27.27],[-84.29,26.82],[-83.57,25.11],[-85.09,24.47],[-77.58,6.38],[-72.15,-21.15],[-72.3,-36.93],[-73.75,-36.93],[-78.86,-65.27],[-80.46,-64.77],[-85.12,-79.43],[-82.38,-82.24],[-79.26,-82.2]],"holes":[[[-40.0,-14.0],[-16.0,-8.0],[-17.0,-49.0],[-40.0,-44.0],[-52.0,-38.0],[-55.0,-29.0],[-51.0,-21.0]]]},"north":{"outer":[[2.16,132.27],[1.91,53.2],[64.8,53.2],[66.15,57.11],[59.84,58.12],[73.01,98.67],[68.0,101.05],[69.73,113.27],[66.46,120.95],[62.51,124.63],[56.77,127.52],[48.58,128.36],[47.94,132.24]],"holes":[]},"port":{"outer":[[61.28,33.28],[59.31,33.93],[51.6,10.79],[53.38,10.31],[50.12,5.03],[55.87,3.07],[65.01,3.37],[70.55,6.0],[76.38,12.8],[72.34,15.78],[73.05,17.33],[78.08,17.32],[78.34,23.97],[73.03,24.14],[72.76,25.57],[77.1,28.66],[72.53,34.3],[68.44,30.85],[66.93,31.9],[68.95,37.39],[61.53,39.14]],"holes":[]},"atrium":{"outer":[[-16.0,-8.0],[-40.0,-14.0],[-51.0,-21.0],[-55.0,-29.0],[-52.0,-38.0],[-40.0,-44.0],[-17.0,-49.0]],"holes":[]}}
function cap(p:Part,plan:Plan,z:number){
 const flat=[...plan.outer,...plan.holes.flat()];const triangles=ShapeUtils.triangulateShape(plan.outer.map(q=>new Vector2(...q)),plan.holes.map(r=>r.map(q=>new Vector2(...q))))
 for(const ids of triangles){const q=ids.map(i=>[...flat[i],z] as V3);p.tri(q[0],q[1],q[2],undefined,undefined,undefined,[[0,0,1],[0,0,1],[0,0,1]])}
}
function band(p:Part,r:XY[],z0:number,z1:number){walls(p,r,z0,z1)}
function mass(plan:Plan,h:number){
 const rings=[plan.outer,...plan.holes]
 for(const r of rings){walls(stone,r,0,h-.6);walls(trim,r,h-.6,h,inset(r,.35));walls(trim,r,6.6,7.3);walls(trim,r,h-2.6,h-2.2)
  // Broad recessed-looking grouped bays with stone between them.
  bays(window,r,[[2.1,5.6],[9.1,20.8],[23.1,h-3.1]],{bay:3.5,gap:1.85,end:1,minLen:5})
 }
 cap(roof,plan,h-.03)
 // A low coping follows each mapped edge; no slabs fill the atrium opening.
 for(const r of rings){const inside=inset(r,.65);for(let i=0;i<r.length;i++){const j=(i+1)%r.length;trim.quad([...r[i],h] as V3,[...r[j],h] as V3,[...inside[j],h] as V3,[...inside[i],h] as V3)}}
}
mass(plans.main,38.8);mass(plans.north,36.5)
// Lower circular conference/entrance volume faces the plaza.
const pr=plans.port.outer;walls(stone,pr,0,20.7);band(trim,pr,20.7,21.5);cap(roof,plans.port,21.5)
bays(window,pr,[[3,9],[11,18.7]],{bay:3,gap:1.35,end:.6,minLen:4})
// Cone-shaped atrium: a wide curved west end tapering to the tall eastern end.
const ar=plans.atrium.outer,tip:V3=[-16.5,-28,38.1]
for(let i=0;i<ar.length;i++){const a=ar[i],b=ar[(i+1)%ar.length],A:V3=[a[0],a[1],15.7],B:V3=[b[0],b[1],15.7];glass.tri(A,B,tip,undefined,undefined,undefined,[[0,0,1],[0,0,1],[0,0,1]])}
// Bold sparse glazing seams emphasize the curved, tapered roof, without a mesh texture.
function beam(a:V3,b:V3,w:number){
 const d:[number,number]=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d)||1,n:[number,number]=[-d[1]/l*w,d[0]/l*w]
 trim.quad([a[0]-n[0],a[1]-n[1],a[2]+.07],[a[0]+n[0],a[1]+n[1],a[2]+.07],[b[0]+n[0],b[1]+n[1],b[2]+.07],[b[0]-n[0],b[1]-n[1],b[2]+.07])
}
for(const a of ar)beam([a[0],a[1],15.7],tip,.12)
// Roof penthouses kept below the observed maxima; placement approximates raised lidar plateaus.
for(const [x0,y0,x1,y1,h] of [[-65,-89,20,-68,41.1],[-64,10,-22,35,40.6],[-8,-54,19,32,41.4],[13,68,39,120,38.2]]){
 block(stone,roof,rect(x0,y0,x1,y1),h-3,h,.4)
}
// Documented 14th Street, Pennsylvania Avenue and plaza entrances; portal widths estimated.
function entry(a:XY,b:XY,s:number,w:number){panel(door,a,b,s-w/2,s+w/2,.7,5.7,.055);panel(trim,a,b,s-w/2-.45,s+w/2+.45,5.8,6.5,.06)}
entry([-72.2,-21.2],[-72.3,-36.9],7.8,4.4)
entry([2.16,132.27],[47.94,132.24],23,6)
const pa:XY=[69.7,113.3],pb:XY=[68,101.1];entry(pa,pb,6,3)
await save('dc-ronald-reagan-building','Ronald Reagan Building and International Trade Center',[-77.03063398,38.89408301],0,[{part:stone,material:finish('limestone',0xd8c9b0)},{part:trim,material:PALETTE.trim},{part:roof,material:PALETTE.roof},{part:window,material:PALETTE.window},{part:glass,material:PALETTE.glass},{part:door,material:PALETTE.entrance}],6500)
