/**
 * John A. Wilson Building — original procedural draft, CC0-1.0.
 * OSM way/66418778: https://www.openstreetmap.org/way/66418778
 * May 2026 DC extract: mapped perimeter 74.6 x 60.4 m, centroid below.
 * Architectural facts: National Register nomination, 1971, pp.2 and 5:
 * https://npgallery.nps.gov/GetAsset/3448b271-0238-4706-adbf-41e262aeda96
 * Published 241 x 190 ft, 13 north bays, 9 side bays, five stories; granite
 * base, white-marble upper walls; giant Corinthian order, projecting end
 * pavilions, north central portal, attic, U-plan above the first story.
 * DC OCTO 2022 public lidar DSM and DEM (NOAA dataset 9837):
 * https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9837/dc2022_wash_dc_metadata.html
 * Footprint neighborhood ground p10 3.113m NAVD88; north roof p50 32.50m,
 * sides p50 32.38m, central roof p50 35.23m, southern notch p50 11.98m
 * above this ground. Roof/court subdivisions are estimated from that grid.
 * OSM's 18.1356m height conflicts with the lidar and is not used.
 * Wall tiers, window sizes, cornice profiles and portal depths are estimates
 * constrained by these measured heights and the published architectural text.
 * Original light court partly filled at roof level in the 2022 surface;
 * model follows measured present massing, with a low southern recess.
 * Color follows published granite/marble material identity, not imagery.
 * No commercial imagery used. Open photo downloads blocked in this workspace:
 * multi-side photographic review remains pending; catalog must stay draft.
 * Fine Corinthian carving, attic statuary, swags, window mullions, lettering,
 * exact roofing equipment and interior rooms omitted. Window glow is a
 * display convention, not a surveyed night-lighting pattern.
 */
import {Part,type V3} from './mesh'
import {PALETTE,finish} from './palette'
import {block,cap,walls,rect,inset,lathe,panel,onWall,save,type XY} from './chi-aon-center'
const stone=new Part(),granite=new Part(),trim=new Part(),roof=new Part(),glass=new Part(),door=new Part()
const outline:XY[]=[[-37.04,-29.54],[37.26,-29.82],[37.31,-16.98],[36.66,-16.98],[36.78,16.45],[37.22,16.45],[37.26,29.54],[24.55,29.59],[24.55,29.21],[7.19,29.28],[7.19,30.49],[-6.72,30.55],[-6.72,29.22],[-24.55,29.29],[-24.55,29.83],[-37.25,29.89],[-37.3,19.21],[-36.97,19.21],[-37,8.86],[-36.74,8.86],[-36.83,-16.3],[-37,-16.3]]
function box(p:Part,x0:number,y0:number,x1:number,y1:number,z0:number,z1:number,b=.15){block(p,p,rect(x0,y0,x1,y1),z0,z1,b)}
block(granite,roof,outline,0,6,.22)
block(stone,roof,outline,6,11.8,.18)
// Historic upper envelope remains U shaped, with a shallow south recess.
const upper:XY[]=[[-37,-29.5],[-11.3,-29.5],[-11.3,-20],[11.3,-20],[11.3,-29.5],[37,-29.5],[37,29.5],[7.1,29.5],[7.1,30.61],[-6.7,30.61],[-6.7,29.5],[-37,29.5]]
block(stone,roof,upper,11.8,31,.18)
// Major continuous cornice and stone attic rather than per-floor stripes.
for(let i=0;i<upper.length;i++){
 const a=upper[i],b=upper[(i+1)%upper.length],v=onWall(a,b)
 panel(trim,a,b,0,v.L,10.8,11.65,.16)
 panel(trim,a,b,0,v.L,25.15,26.05,.34)
 panel(trim,a,b,0,v.L,26.05,26.45,.52)
 panel(trim,a,b,0,v.L,30.7,31.05,.22)
}
function hip(x0:number,y0:number,x1:number,y1:number,z:number,h:number){const r=rect(x0,y0,x1,y1),t=inset(r,3.8);walls(roof,r,z,h,t);cap(roof,t,h)}
hip(-37,-29.5,-11.3,29.5,31,33.2);hip(11.3,-29.5,37,29.5,31,33.2);hip(-11.3,10,11.3,29.5,31,33.6)
// Central higher roof block in the measured present-day surface.
box(roof,-26.4,-19,26.4,18,31,34.3,.45)
box(roof,-11,-10,11,7,34.3,35.8,.4)
function window(a:XY,b:XY,s:number,w:number,z0:number,z1:number){panel(glass,a,b,s-w/2,s+w/2,z0,z1,.045)}
function facade(a:XY,b:XY,n:number,main=false){
 const v=onWall(a,b),pitch=v.L/n
 for(let k=0;k<n;k++){
  const s=(k+.5)*pitch,w=main?3.5:3.3
  
  window(a,b,s,w,12.5,18.3);window(a,b,s,w,19.3,24.5)
  window(a,b,s,w*.74,27.65,29.9)
  panel(trim,a,b,s-w/2-.2,s+w/2+.2,12.12,12.45,.08)
  // Published second-story triangular pediments, abstracted.
  const P=v.P
  trim.tri(P(s-w/2-.25,18.5,.09),P(s+w/2+.25,18.5,.09),P(s,19.25,.09))
 }
 for(let k=1;k<n;k++){
   // Giant-order pilasters are broad rectangular wall members.
  panel(trim,a,b,k*pitch-.32,k*pitch+.32,11.8,24.65,.18)
  panel(trim,a,b,k*pitch-.53,k*pitch+.53,24.5,25.15,.22)
  panel(trim,a,b,k*pitch-.45,k*pitch+.45,11.65,12.15,.2)
 }
}
facade([37,29.5],[-37,29.5],13,true)
facade([-37,-29.5],[-11.3,-29.5],3)
facade([11.3,-29.5],[37,-29.5],3)

facade([-37,29.5],[-37,-29.5],9)
facade([37,-29.5],[37,29.5],9)
// Southern recessed court: windows belong to the recess, not to the void.
facade([-11.3,-20],[11.3,-20],4)
// Ground openings follow the exact mapped wall rather than the upper setback.
for(let i=0;i<outline.length;i++){
 const a=outline[i],b=outline[(i+1)%outline.length],v=onWall(a,b)
 panel(trim,a,b,0,v.L,5.75,6.1,.05)
 if(v.L<9 || (a[1]>30 && b[1]>30))continue
 const n=Math.max(1,Math.round(v.L/5.7))
 for(let k=0;k<n;k++){const s=(k+.5)*v.L/n;window(a,b,s,2.7,1.7,4.7);window(a,b,s,3.2,7.3,10.1)}
}
// Broader end pavilion piers, distinguished from the intermediate pilasters.
for(const x of [-36.3,-25.1,25.1,36.3])box(trim,x-.45,29.3,x+.45,29.75,11.8,25.15,.08)
// Portal is on the projecting center bay, not the recessed north wall.
const a:XY=[7.1,30.61],b:XY=[-6.7,30.61],v=onWall(a,b),s=v.L/2
panel(door,a,b,s-2,s+2,1.6,8.2,.06)
for(const dx of [-2.7,2.7]){const p=v.P(s+dx,1.5,.45);lathe(trim,p[0],p[1],[[.55,1.5],[.55,2],[.4,2.2],[.4,8.5],[.65,8.7],[.65,9.2]],10)}
box(trim,-3.9,30.2,4.3,31.15,9.2,10.15,.15)
box(trim,-4.1,30.2,4.5,31.45,10.15,10.5,.12)
// Solid abstract balcony parapet keeps the portal legible at map scale.
box(trim,-4.1,30.9,4.5,31.4,10.5,11.35,.1)
// Continue center-bay upper fenestration on its actual wall plane.
for(const dx of [-4.6,0,4.6])for(const [lo,hi] of [[12.5,18.3],[19.3,24.5],[27.65,29.9]])window(a,b,s+dx,3.5,lo,hi)
await save('dc-john-a-wilson-building','John A. Wilson Building',[-77.03133674011163,38.89500210504541],0,[{part:stone,material:finish('marble',0xe8e1d4)},{part:granite,material:finish('granite-base',0xb7b6ac)},{part:trim,material:PALETTE.trim},{part:roof,material:finish('slate-roof',0x83918e)},{part:glass,material:PALETTE.window},{part:door,material:PALETTE.entrance}],6500)
