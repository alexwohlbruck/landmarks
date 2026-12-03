/**
 * Apple Carnegie Library / DC History Center, original procedural geometry CC0.
 * OSM way/48041322 from May 2026 Geofabrik DC extract gives the T plan,
 * anchor and near-cardinal bearing. Extents ~67.1 x 34.2m.
 * https://www.openstreetmap.org/way/48041322
 * NOAA DC OCTO 2022 lidar dataset 9837: central roof ~17m, wings ~14.5m,
 * wing skylights ~15.9m, central skylight ~19m above surrounding ground.
 * https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9837/dc2022_wash_dc_metadata.html
 * DC historic nomination, additional documentation after 2017–19 restoration:
 * https://planning.dc.gov/sites/default/files/dc/sites/op/publication/attachments/Central%20Library%20adm%20nomination_0.pdf
 * Published organization: three front arches, paired Ionic columns, pedimented
 * end bays, three-bay wings, vertically grouped north windows, copper roofs,
 * five skylights, white marble above pink granite. The report's stated total
 * east-west width conflicts with its component widths and OSM; use mapped
 * extent, corroborated by lidar, rather than that total.
 * Estimates: cornice/arch levels, column profiles, shallow parapet notches,
 * staircase and entrance proportions (step tops follow local DEM grade).
 * Copper patina hue is a palette approximation, not photo-verified. No commercial imagery used.
 * Licensed photo identified but NOT inspected (download blocked): Ted Eytan,
 * CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:2020.12.05_DC_Street,_Washington,_DC_USA_340_08201-Edit-2-2_(50696203421).jpg
 * Identity: T silhouette, three central arches and paired columns, lower
 * symmetrical wings, pediments, copper hip roofs and restored skylights.
 * Draft pending multi-side/night photographic comparison. Omits inscriptions,
 * figurative carving, fine glazing bars, Apple sign and exact modern ramps.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, rect, walls, roofTo, lathe, panel, archPanel, save, type XY } from './chi-merchandise-mart'

function build() {
  const stone=new Part(),trim=new Part(),base=new Part(),roof=new Part(),win=new Part(),glass=new Part()
  const box=(p:Part,x0:number,y0:number,x1:number,y1:number,z0:number,z1:number,b=.08)=>block(p,p,rect(x0,y0,x1,y1),z0,z1,b)
  const outline:XY[]=[[-14.24,-14.75],[14.2,-14.75],[14.2,-12.2],[33.6,-12.2],[33.6,4.65],[14.2,4.65],[14.2,19.45],[-14.25,19.45],[-14.25,4.65],[-33.54,4.65],[-33.54,-12.2],[-14.24,-12.2]]
  block(base,base,outline,0,2.4,.15)
  block(stone,roof,rect(-14.24,-14.1,14.2,19.45),2.4,14.6,.25)
  for(const [a,b] of [[-33.54,-14.24],[14.2,33.6]]) block(stone,roof,rect(a,-12.2,b,4.65),2.4,11.9,.25)
  // Layered cornices and low notched parapets rather than a solid flat cap.
  function crown(x0:number,y0:number,x1:number,y1:number,z:number,pitch:number) {
    const r=rect(x0-.2,y0-.2,x1+.2,y1+.2)
    block(trim,trim,r,z-.6,z,.16)
    for(const [a,b] of [[r[0],r[1]],[r[1],r[2]],[r[2],r[3]],[r[3],r[0]]] as [XY,XY][]) {
      const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux
      const strip:XY[]=[a,b,[b[0]+nx*.4,b[1]+ny*.4],[a[0]+nx*.4,a[1]+ny*.4]]
      block(stone,stone,strip,z,z+.45,.08)
      const n=Math.max(2,Math.round(L/pitch))
      for(let i=0;i<n;i++) {
        const s=(i+.18)*L/n,e=(i+.66)*L/n
        const q:XY[]=[[a[0]+ux*s,a[1]+uy*s],[a[0]+ux*e,a[1]+uy*e],[a[0]+ux*e+nx*.4,a[1]+uy*e+ny*.4],[a[0]+ux*s+nx*.4,a[1]+uy*s+ny*.4]]
        block(trim,trim,q,z+.45,z+.8,.12)
      }
    }
  }
  crown(-14.24,-14.1,14.2,19.45,14.6,3)
  for(const [a,b] of [[-33.54,-14.24],[14.2,33.6]]) crown(a,-12.2,b,4.65,11.9,4.4)
  // Roof intersections and five distinct glazed lights; positions sampled on lidar.
  roofTo(roof,rect(-13.7,-13.6,13.7,18.9),14.65,rect(-10,-10,10,15),17)
  roofTo(glass,rect(-7.3,-1.7,7.3,11.5),17.02,rect(-6.3,-.7,6.3,10.5),18.6)
  glass.quad([-9,-13,15.1],[9,-13,15.1],[9,-10,17.1],[-9,-10,17.1])
  glass.quad([9,18.6,15.1],[-9,18.6,15.1],[-9,15,17.1],[9,15,17.1])
  for(const [a,b] of [[-33.54,-14.24],[14.2,33.6]]) {
    roofTo(roof,rect(a+.4,-11.8,b-.4,4.25),12.1,rect(a+4,-8.2,b-4,.7),14.5)
    const x=(a+b)/2
    roofTo(glass,rect(x-3.1,-6.7,x+3.1,-1.1),14.55,rect(x-.3,-4.2,x+.3,-3.6),15.9)
  }
  function arch(cx:number,y:number,width:number,sill:number,spring:number) {
    const a:XY=[cx-width/2,y],b:XY=[cx+width/2,y]
    archPanel(win,a,b,0,width,sill,spring,.04,10)
    const r=width/2
    for(let i=0;i<10;i++) {
      const t=Math.PI-i*Math.PI/10,u=Math.PI-(i+1)*Math.PI/10
      const P=(ang:number,R:number):V3=>[cx+Math.cos(ang)*R,y-.06,spring+Math.sin(ang)*R]
      trim.quad(P(t,r),P(u,r),P(u,r+.28),P(t,r+.28))
    }
    for(const s of [-1,1]) box(trim,cx+s*(r+.14)-.14,y-.14,cx+s*(r+.14)+.14,y+.05,sill,spring)
    box(trim,cx-.25,y-.23,cx+.25,y+.03,spring+r-.15,spring+r+.55)
  }
  function pediment(cx:number,y:number,w:number,z:number,rise:number) {
    const a:V3=[cx-w/2,y,z],b:V3=[cx+w/2,y,z],c:V3=[cx,y,z+rise]
    stone.tri(a,b,c)
    trim.quad([a[0]-.2,y-.08,z-.22],[b[0]+.2,y-.08,z-.22],[b[0]+.2,y-.08,z+.12],[a[0]-.2,y-.08,z+.12])
    trim.quad(a,c,[cx,y,z+rise+.25],[a[0]-.25,y,z])
    trim.quad(c,b,[b[0]+.25,y,z],[cx,y,z+rise+.25])
  }
  // Main south facade: three broad arches with solid tablets below side fanlights.
  for(const x of [-5.7,0,5.7]) {
    arch(x,-14.14,4.2,3,9.3)
    if(x!==0) {
      box(stone,x-2,-14.24,x+2,-14.12,3,7.1)
      box(trim,x-1.6,-14.37,x+1.6,-14.23,4.7,6.4)
      pediment(x,-14.4,3.5,6.5,.65)
    }
  }
  for(const x of [-3.6,-2.25,2.25,3.6]) {
    lathe(trim,x,-14.35,[[.5,2.4],[.5,2.8],[.37,3],[.32,11.7],[.52,12],[.52,12.4]],8)
    box(trim,x-.62,-14.9,x+.62,-13.8,12.15,12.55)
  }
  for(const x of [-11.4,11.4]) {
    box(stone,x-2.7,-14.75,x+2.7,-14.05,2.4,14.6,.15)
    arch(x,-14.78,2.6,3.2,6.5)
    panel(win,[x-2.7,-14.75],[x+2.7,-14.75],1.2,4.2,10.4,11.8,.04)
    pediment(x,-14.84,4.7,12.3,1.3)
  }
  box(trim,-8.7,-14.38,8.7,-14.07,12.5,13.1)
  box(trim,-1.7,-14.4,1.7,-14.1,2.4,6.1)
  panel(win,[-1.6,-14.4],[1.6,-14.4],.15,3.05,2.5,5.8,.04)
  box(trim,-.08,-14.5,.08,-14.4,2.5,5.8)
  pediment(0,-14.5,3.9,6.2,.7)
  // Broad central stair, not the surrounding plaza or landscaping.
  for(let i=0;i<8;i++) box(base,-3.5,-19+i*.6,3.5,-14.1,0,.65+(i+1)*.21875,.04)
  // Three-bay wing faces with separated clerestory triplets.
  for(const [a,b] of [[-33.54,-14.24],[14.2,33.6]]) {
    for(let i=0;i<3;i++) {
      const x=a+(i+.5)*(b-a)/3
      arch(x,-12.24,3.3,3.1,6.3)
      for(const dx of [-1.25,0,1.25]) panel(win,[a,-12.2],[b,-12.2],x-a+dx-.4,x-a+dx+.4,9.5,10.7,.04)
      archPanel(win,[b,4.65],[a,4.65],b-x-1.65,b-x+1.65,3.1,6.3,.04,10)
      for(const dx of [-1.25,0,1.25]) panel(win,[b,4.65],[a,4.65],b-x+dx-.4,b-x+dx+.4,9.5,10.7,.04)
    }
    box(trim,a,-12.4,b,-12.1,8.6,9)
    box(trim,a,4.5,b,4.85,8.6,9)
  }
  // East and west short elevations; arched main light and clerestory row.
  for(const [a,b] of [[[33.6,-12.2],[33.6,4.65]],[[-33.54,4.65],[-33.54,-12.2]]] as [XY,XY][]) {
    for(const s of [3.1,8.4,13.7]) {
      archPanel(win,a,b,s-1.6,s+1.6,3.1,6.3,.04,10)
      panel(win,a,b,s-1.1,s+1.1,9.5,10.7,.04)
    }
  }
  // North stack-room fenestration grouped vertically, and restored glass entry.
  for(const x of [-11.7,-9.6,-7.5,-5.4,5.4,7.5,9.6,11.7])
    panel(win,[14.2,19.45],[-14.25,19.45],14.2-x-.48,14.2-x+.48,2.6,12.8,.04)
  panel(win,[14.2,19.45],[-14.25,19.45],11.2,17.2,1.4,12.8,.04)
  for(const x of [-3.25,3.25]) box(trim,x-.22,19.45,x+.22,19.7,1.4,13)
  box(trim,-3.5,19.45,3.5,19.7,4.1,4.4)
  box(trim,-.08,19.5,.08,19.65,1.4,4.1)
  for(let i=0;i<4;i++) box(base,-4,19.4,4,22-i*.6,0,.9+(i+1)*.125,.04)
  for(const [a,b] of [[[14.2,4.65],[14.2,19.45]],[[-14.25,19.45],[-14.25,4.65]]] as [XY,XY][]) {
    for(const s of [3,7.4,11.8]) panel(win,a,b,s-1,s+1,4,12.7,.04)
  }
  return [{part:stone,material:finish('library-marble',0xe8e5da)},{part:trim,material:PALETTE.trim},{part:base,material:finish('library-pink-granite',0xc7b5af)},{part:roof,material:PALETTE.patina},{part:win,material:PALETTE.window},{part:glass,material:PALETTE.glass}]
}
if(import.meta.main) await save('dc-carnegie-library','Apple Carnegie Library',[38.90260166,-77.02295362],0,build())
