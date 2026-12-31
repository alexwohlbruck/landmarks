/**
 * Empire State Building — original procedural geometry, CC0-1.0.
 * bun generators/empire-state-building.ts
 *
 * x = v, y = u, z = metres up. Anchor 40.7485288,-73.9859714;
 * bearing 29°, elevation 0. The western 23.8 m annex is excluded. No
 * textures: bays, setbacks and bevels are geometry. Shreve, Lamb & Harmon, 1931.
 *
 * MASSING (reworked 2026). The older model notched the tower's corners. The
 * real one has square corners and, on both long fronts, a deep recess
 * between two pylons that runs from the 30th floor to the crown. Evidence:
 * - The architects' floor plans of June 1930, public domain, dimensioned:
 *   https://commons.wikimedia.org/wiki/File:Empire_State_Building_7th_floor_plan.png
 *   https://commons.wikimedia.org/wiki/File:Empire_State_Building_30th_floor_plan.png
 *   https://commons.wikimedia.org/wiki/File:Empire_State_Building_61st_floor_plan.png
 *   https://commons.wikimedia.org/wiki/File:Empire_State_Building_ground_floor_plan.png
 *   (185'-10" × 133'-10" at the 61st floor; the recess about 59 ft × 19 ft)
 * - OSM building parts (ODbL): way/137425131, 137425133, 137425128, 137425127,
 *   137425129, 137425125, 137425144, 137425142. Their plans have the recess and
 *   agree with the drawings to about 0.2 m. Their heights are rounded guesses.
 * - Setback heights MEASURED from USGS 3DEP lidar NY_NewYorkCity (flown March–April 2014), less
 *   the 3.7 m between its lowest return and the street: 77.3, 92.3, 111.5,
 *   263.5, 296, 313, deck 320. The older 75/90/115/255/290/310 were OSM's.
 * - PUBLISHED: setbacks at the 6th, 21st, 25th, 30th, 72nd, 81st and 85th
 *   floors (https://en.wikipedia.org/wiki/Empire_State_Building, citing the
 *   Landmarks Preservation Commission, 1981); 86th-floor deck at 1,050 ft
 *   (https://www.esbnyc.com/observation-decks); roof 381 m, tip 443.2 m; mast of four rectangular tiers
 *   under a round shaft, 33 ft wide.
 *
 * PHOTOS (facade, mast, base):
 * - https://commons.wikimedia.org/wiki/File:Empire_State_Building_(aerial_view).jpg (Sam Valadi, PD)
 * - https://commons.wikimedia.org/wiki/File:Architectural_crown_and_antenna_tower_of_the_Empire_State_Building.jpg (Oleg Yunakov, CC BY-SA 4.0)
 * - https://commons.wikimedia.org/wiki/File:Art_Deco_spire_of_the_Empire_State_Building.jpg (Oleg Yunakov, CC BY-SA 4.0)
 * - https://commons.wikimedia.org/wiki/File:Art_Deco_landmark_is_New_York%27s_historic_Empire_State_Building.jpg (Oleg Yunakov, CC BY-SA 4.0)
 * - https://commons.wikimedia.org/wiki/File:At_New_York,_USA_2017_074.jpg (Mike Peel, CC BY-SA 4.0)
 * - https://commons.wikimedia.org/wiki/File:5_Av_Jun_2026_04.jpg and 5_Av_Oct_2021_125, _128, _132, _138, _141, _144.jpg (Epicgenius, CC BY-SA 4.0)
 * - https://commons.wikimedia.org/wiki/File:33rd_St_5th_Av_03_-_Empire_State_Building.jpg (Tdorante10, CC BY-SA 4.0)
 * - night: https://commons.wikimedia.org/wiki/File:Upper_tiers_and_antenna_of_the_Empire_State_Building_glowing_with_blue_LED_lighting.jpg (Oleg Yunakov, CC BY-SA 4.0)
 *   and https://commons.wikimedia.org/wiki/File:Empire_State_Building_-_51687827484.jpg (UKinUSA, CC BY-SA 2.0)
 *
 * ESTIMATED: bay and mast widths, wing steps and antenna stages are scaled
 * from the photos; the base's storey heights likewise. The 34th Street
 * entrance pavilions are placed from the ground-floor plan and drawn plain.
 * Red window frames, dishes and temporary antennas are left out, as is the
 * 1.6 m dip in the 21st–24th floors' end walls. The roof gardens on the 21st
 * floor terraces come from an earlier review, not from these photos.
 *
 * Night: the tower lights (LED since 2012, in colours that change by
 * occasion) wash the stone from the 72nd-floor setback up, brightest just
 * above each ledge, with the mast's glass lit too.
 * The antenna's fixtures are `neon-floodlight` bands. The colours change too
 * often to give the crown one neon colour.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { FLOODLIGHT } from './palette'
import { Face, letters, measure, panes, rod, writeCloser } from './closer-kit'

type XY = [number, number]
type Rim = { points: XY[]; normals: V3[] }
const CX = 27.85, CY = 1.75
const BEVEL = .52
const RECESS = .65
/** One light and its mullion, from the 1930 plans and photos. */
const LIGHT = 1.6
const unit = (v: V3): V3 => { const l = Math.hypot(...v); return v.map(n => n / l) as V3 }
const up: V3 = [0, 0, 1]
const at = (ring: XY[], z: number): V3[] => ring.map(([x, y]) => [x, y, z])
const mirrored = (v: number[]) => v.flatMap(x => x ? [-x, x] : [0])

function quad(p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb: V3, nc = nb, nd = na) {
  p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
  p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
}
const box = (x0: number, x1: number, y0: number, y1: number): XY[] => [[CX+x0,CY+y0],[CX+x1,CY+y0],[CX+x1,CY+y1],[CX+x0,CY+y1]]
const chamfer = (a: number, b: number, n: number): XY[] => ([[-a+n,-b],[a-n,-b],[a,-b+n],[a,b-n],[a-n,b],[-a+n,b],[-a,b-n],[-a,-b+n]] as XY[]).map(([x,y]) => [CX+x,CY+y])

/** Trim every plan corner inside its envelope, with analytic rounded normals. */
function soften(ring: XY[], radius = BEVEL): Rim {
  const points: XY[] = [], normals: V3[] = []
  for (let i = 0; i < ring.length; i++) {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[i], c = ring[(i + 1) % ring.length]
    const l0 = Math.hypot(b[0]-a[0], b[1]-a[1]), l1 = Math.hypot(c[0]-b[0], c[1]-b[1])
    const u: XY = [(b[0]-a[0])/l0, (b[1]-a[1])/l0], v: XY = [(c[0]-b[0])/l1, (c[1]-b[1])/l1]
    const r = Math.min(radius, l0 * .2, l1 * .2)
    points.push([b[0]-u[0]*r,b[1]-u[1]*r], [b[0]+v[0]*r,b[1]+v[1]*r])
    normals.push([u[1],-u[0],0], [v[1],-v[0],0])
  }
  return {points,normals}
}
/** Offset corners follow the inward angle bisector. */
function inset(ring: XY[], distance: number): XY[] {
  return ring.map((b,i) => {
    const a=ring[(i+ring.length-1)%ring.length], c=ring[(i+1)%ring.length]
    const u=unit([b[1]-a[1],a[0]-b[0],0]), v=unit([c[1]-b[1],b[0]-c[0],0])
    const d=1+u[0]*v[0]+u[1]*v[1]
    return [b[0]-(u[0]+v[0])*distance/d,b[1]-(u[1]+v[1])*distance/d]
  })
}
function cap(p: Part, ring: XY[], z: number, upward = true) {
  const points=at(ring,z)
  for(let i=1;i<ring.length-1;i++) if(upward) p.tri(points[0],points[i],points[i+1]); else p.tri(points[0],points[i+1],points[i])
}
function wall(p: Part, rim: Rim, z0: number, z1: number) {
  const a=at(rim.points,z0), b=at(rim.points,z1)
  for(let i=0;i<a.length;i++) { const j=(i+1)%a.length; quad(p,a[i],a[j],b[j],b[i],rim.normals[i],rim.normals[j]) }
}

/**
 * A column of windows: its centre along the wall (x on the long fronts, y on
 * the ends, from the tower's axes), its lights, and the height below which
 * another tier hides it.
 */
type Bay = { at: number; lights: number; from?: number }
type Side = 'S' | 'E' | 'N' | 'W'
type Sides = Partial<Record<Side, Bay[]>>

function build(fine: boolean) {
  const stone = new Part(), glass = new Part(), roof = new Part(), garden = new Part()
  const steel = new Part(), dark = new Part()
  // The detail model's own finishes; the low one folds them into the six above.
  const spandrel = fine ? new Part() : steel, granite = fine ? new Part() : dark
  const entrance = fine ? new Part() : glass, gold = new Part(), lights = new Part()

  /**
   * Recessed window columns between limestone piers. The low model groups
   * three floors to a panel, five or six on the tall tiers; the detail one has every light on every floor.
   */
  function facade(rim: Rim, z0: number, z1: number, floors: number, sides: Sides, arched = false) {
    for(let i=0;i<rim.points.length;i++) {
      const j=(i+1)%rim.points.length, a=rim.points[i], b=rim.points[j]
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]), ux=(b[0]-a[0])/length, uy=(b[1]-a[1])/length
      const n: V3=[uy,-ux,0]
      const side: Side|null = length<3||Math.min(Math.abs(ux),Math.abs(uy))>1e-6 ? null : ux>.5?'S':uy>.5?'E':ux<-.5?'N':'W'
      const bays=side?sides[side]??[]:[]
      if(!bays.length) { quad(stone,...[[a,z0],[b,z0],[b,z1],[a,z1]].map(([p,z])=>[...(p as XY),z] as V3) as [V3,V3,V3,V3],rim.normals[i],rim.normals[j]); continue }
      const v=(s:number,z:number,depth=0):V3=>[a[0]+ux*s+uy*depth,a[1]+uy*s-ux*depth,z]
      const panel=(p:Part,s0:number,s1:number,lo:number,hi:number,d=0)=>p.quad(v(s0,lo,d),v(s1,lo,d),v(s1,hi,d),v(s0,hi,d))
      // Separate floors at a common pitch (rows by Colin, PR #389), the last one's head
      // about a storey under the parapet as in the photos.
      const band=1.38, foot=z0+.7, head=z1-2.1, pitch=(head-foot+band)/floors
      const cols=bays.map(bay=>{
        const s=side==='S'||side==='N'?(CX+bay.at-a[0])*ux:(CY+bay.at-a[1])*uy
        const row=Math.max(0,Math.ceil(((bay.from??-1e3)-foot)/pitch))
        const half=bay.lights*LIGHT/2*(fine?1:.9) // broader piers hold up at 80 px
        return {s0:s-half,s1:s+half,lights:bay.lights,row,lo:foot+row*pitch}
      }).sort((p,q)=>p.s0-q.s0)
      panel(stone,0,length,head,z1)
      let last=0
      for(const {s0,s1,lights,row,lo} of cols) {
        panel(stone,last,s0,z0,head)
        panel(stone,s0,s1,z0,lo)
        last=s1
        const D=-RECESS
        // The reveal: both jambs, the sill and the head.
        const jamb=(s:number,m:V3)=>quad(stone,v(s,lo),v(s,lo,D),v(s,head,D),v(s,head),m,m)
        jamb(s0,[ux,uy,0]); jamb(s1,[-ux,-uy,0])
        quad(stone,v(s0,lo),v(s1,lo),v(s1,lo,D),v(s0,lo,D),up,up)
        if(fine||arched) quad(stone,v(s0,head),v(s1,head),v(s1,head,D),v(s0,head,D),[0,0,-1],[0,0,-1])
        if(arched) for(const [s,o] of [[s0,1],[s1,-1]]) {
          // The infill's window columns end in round heads.
          const w=(s1-s0)/2, H=fine?5:3, arc=Array.from({length:H+1},(_,k):XY=>{const t=k*Math.PI/2/H;return [s+o*w*(1-Math.cos(t)),head-w+w*Math.sin(t)]})
          for(let k=0;k<H;k++) quad(stone,v(s,head),v(...arc[k]),v(...arc[k+1]),v(s,head),n,n)
        }
        if(fine) {
          const step=(s1-s0)/lights
          for(let c=0;c<lights;c++) {
            const l=s0+c*step+(c?.11:0), r=s0+(c+1)*step-(c+1<lights?.11:0)
            for(let k=row;k<floors;k++) {
              const sill=foot+k*pitch, lintel=sill+pitch-band
              panes(glass,1,1,sill,()=>panel(glass,l,r,sill,lintel,D+.14),p=>[((p[0]-a[0])*ux+(p[1]-a[1])*uy-l)/(r-l),(p[2]-sill)/(lintel-sill)])
            }
            // Bright nickel mullions run unbroken from sill to head.
            if(c) panel(steel,l-.22,l,lo,head,D+.26)
          }
          // The aluminium spandrels are one sheet just behind the panes.
          panel(spandrel,s0,s1,lo,head,D)
        } else {
          const rows=floors-row, groups=Math.max(1,Math.round(rows/(rows>30?6:rows>12?5:3))), tall=(head-lo+band)/groups
          // One sheet of glass, with the spandrels standing clear in front. They
          // read darker than the stone in every photo, so the piers carry the view.
          panel(glass,s0,s1,lo,head,D)
          for(let k=1;k<groups;k++) panel(dark,s0,s1,lo+k*tall-band,lo+k*tall,-.2)
        }
      }
      panel(stone,last,length,z0,head)
    }
  }
  /** Two smooth chamfers form a rounded coping above each tinted roof. */
  function terrace(rim: Rim, bottom: number, top: number, coping=stone, surface=roof, drop=.6) {
    const middle=inset(rim.points,.5), inner=inset(rim.points,1.15)
    const a=at(rim.points,bottom), b=at(middle,top), c=at(inner,top-drop)
    for(let i=0;i<a.length;i++) {
      const j=(i+1)%a.length, ni=rim.normals[i], nj=rim.normals[j]
      quad(coping,a[i],a[j],b[j],b[i],ni,nj,up,up)
      quad(coping,b[i],b[j],c[j],c[i],up,up,[-nj[0],-nj[1],0],[-ni[0],-ni[1],0])
    }
    cap(surface,inner,top-drop)
  }
  function tier(ring: XY[], z0: number, z1: number, floors: number, sides: Sides, arched = false) {
    const rim=soften(ring)
    facade(rim,z0,z1-.7,floors,sides,arched)
    terrace(rim,z1-.7,z1)
  }
  const both=(bays: Bay[]): Sides => ({S:bays,N:bays})
  const row=(centres: number[], lights: number|number[], from?: number): Bay[] => centres.map((c,i)=>({at:c,lights:typeof lights==='number'?lights:lights[i],from}))

  // ---- The tower: nested solids, each hiding the lower part of the next ----
  // Floors 6–20: the end wings. Seven pairs on each end, two beside each pylon.
  const Z6=23, Z21=78, Z25=93, Z30=112.2, Z72=264.2, Z81=297, Z85=313.4, DECK=320
  const ends=mirrored([0,5.75,11.5,17.2])
  for(const s of [-1,1]) {
    const ring=s>0?box(33,47.1,-20.55,20.55):box(-47.1,-33,-20.55,20.55)
    tier(ring,Z6-.6,Z21,15,{...both(row([38.7*s,44*s],2)),E:s>0?row(ends,2):[],W:s>0?[]:row(ends,2)})
  }
  // Floors 6–24: four-bay pylons standing 4.6 m proud of the fronts.
  for(const s of [-1,1]) {
    const ring=s>0?box(14.1,35.6,-25.15,25.15):box(-35.6,-14.1,-25.15,25.15)
    const outer=[...row(mirrored([5.75,11.5]),2,Z21),...row([0],2,Z21),...row(mirrored([17.2]),2,Z21),...row(mirrored([22.9]),1)]
    const inner=row(mirrored([22.9]),1)
    tier(ring,Z6-.6,Z25,19,{...both(row([17.05,22.25,27.45,32.65].map(x=>x*s),2)),E:s>0?outer:inner,W:s>0?inner:outer})
  }
  // Floors 25–29 step out at the ends; the recess is filled to the same floor
  // by three round-headed bays on each front.
  tier(box(-34,34,-14.15,14.15),Z25-1,Z30,5,{...both(row(mirrored([31]),2)),E:row(mirrored([0,5.5,11]),2),W:row(mirrored([0,5.5,11]),2)})
  tier(box(-9.1,9.1,-20.55,20.55),Z6-.6,Z30,24,both(row([-5.3,0,5.3],2)),true)
  // Floors 6–71: the shaft's two halves, pairs either side of a triple.
  for(const s of [-1,1]) {
    const ring=s>0?box(9.1,27.9,-20.55,20.55):box(-27.9,-9.1,-20.55,20.55)
    const front=[{at:12*s,lights:2},{at:18.5*s,lights:3,from:Z25},{at:25*s,lights:2,from:Z25}]
    const end=[...row(mirrored([0,5.75,11.5]),2,Z30),...row(mirrored([17.2]),2,Z25)], inner=row(mirrored([17.5]),2,Z30)
    tier(ring,Z6-.6,Z72,66,{...both(front),E:s>0?end:inner,W:s>0?inner:end})
  }
  // Floors 72–80, a step in on every outer side.
  for(const s of [-1,1]) {
    const ring=s>0?box(11.05,25.9,-18.65,18.65):box(-25.9,-11.05,-18.65,18.65)
    wall(stone,soften(ring),Z72-.7,Z72+.5)
    const end=row(mirrored([0,5.6,11.2,16]),[2,2,2,2,2,1,1])
    tier(ring,Z72+.5,Z81,9,{...both([{at:13.2*s,lights:1},{at:18.45*s,lights:3},{at:23.7*s,lights:1}]),E:s>0?end:[],W:s>0?[]:end})
  }
  // The core, whose fronts are the backs of the recesses up to the 84th floor.
  const core=soften(chamfer(22.6,14.35,2))
  const middle=both(row([-5.3,0,5.3],2))
  facade(core,Z30-1,Z72+.5,42,middle)
  facade(core,Z72+.5,Z85-.7,12,middle)
  terrace(core,Z85-.7,Z85)
  const crown=chamfer(21.5,13.3,2), crownRim=soften(crown)
  wall(stone,crownRim,Z85-.6,DECK+.5)
  terrace(crownRim,DECK+.5,DECK+1.2,stone,roof,1.2)
  // Openings of the 81st–85th floors, and the winged aluminium heads over the
  // recess's three bays.
  const face=(x0:number,y0:number,x1:number,y1:number)=>new Face([CX+x0,CY+y0],[CX+x1,CY+y1])
  const light=(f:Face,s:number,w:number,lo:number,hi:number,lights:number)=>{
    const r={s0:s-w/2,s1:s+w/2,z0:lo,z1:hi}
    if(fine) f.glass(glass,r,.05,lights,Math.max(1,Math.round((hi-lo)/4))); else f.panel(glass,r,.05)
  }
  for(const f of [face(-22.6,-14.35,22.6,-14.35),face(22.6,14.35,-22.6,14.35)]) {
    const m=22.6
    for(const o of [-5.3,0,5.3]) for(const [w,lo,hi,d] of [[4,309.6,311,.3],[2.6,311,312,.24],[1.3,312,312.7,.18]])
      f.block(steel,{s0:m+o-w/2,s1:m+o+w/2,z0:lo,z1:hi},0,d,{ends:fine,top:fine,under:fine})
    for(const o of mirrored([13.7])) light(f,m+o,3,Z81+.8,Z81+5.4,2)
    for(const o of mirrored([18.6])) light(f,m+o,1.5,Z81+.8,Z81+5.4,1)
  }
  for(const f of [face(22.6,-14.35,22.6,14.35),face(-22.6,14.35,-22.6,-14.35)]) {
    for(const o of [-5.4,0,5.4]) light(f,14.35+o,3,Z81+.8,Z81+7.6,2)
    for(const o of mirrored([10.4])) light(f,14.35+o,1.5,Z81+.8,Z81+5.4,1)
  }
  for(const [f,m,os] of [[face(-21.5,-13.3,21.5,-13.3),21.5,[-5.3,0,5.3]],[face(21.5,13.3,-21.5,13.3),21.5,[-5.3,0,5.3]],
    [face(21.5,-13.3,21.5,13.3),13.3,[-5.4,0,5.4]],[face(-21.5,13.3,-21.5,-13.3),13.3,[-5.4,0,5.4]]] as [Face,number,number[]][]) {
    for(const o of os) light(f,m+o,1.5,314.6,317.2,1)
    // Shallow fluted piers between them, stopping under the deck's parapet.
    const piers=m>20?fine?[-16.5,-11.5,-2.65,2.65,11.5,16.5]:[-14,14]:fine?[-9,-2.7,2.7,9]:[-9,9]
    for(const o of piers) for(const e of fine?[-.55,.55]:[0]) {
      const c=m+o+e, w=fine?.4:.9
      f.block(stone,{s0:c-w,s1:c+w,z0:Z85-.5,z1:DECK+.4},0,.4,{ends:fine,top:fine,under:false})
    }
  }
  // Planted lower terraces on both exposed wings, mirrored about the tower's
  // axis, as on the real building.
  for(const s of [-1,1]) cap(garden,s>0?box(37.2,45.4,-15.5,15.5):box(-45.4,-37.2,-15.5,15.5),Z21-.56)

  // ---- The five-storey base ------------------------------------------------
  const X0=-37, X1=92.45, Y0=-25.4, Y1=34.1, BASE=Z6
  const ring:XY[]=[[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1]], baseRim=soften(ring)
  wall(stone,baseRim,0,BASE-.7)
  cap(stone,baseRim.points,0,false)
  terrace(baseRim,BASE-.7,BASE)
  const south=new Face(ring[0],ring[1]), east=new Face(ring[1],ring[2]), north=new Face(ring[2],ring[3])
  /** One street front: shops, then paired windows between fluted piers. */
  function street(f: Face, centres: number[], gaps: [number, number][]) {
    let s=.8
    for(const [a,b] of [...gaps,[f.length-.8,0]]) {
      if(a-s>1) {
        if(fine) f.glass(entrance,{s0:s,s1:a,z0:.5,z1:4.7},.05,Math.round((a-s)/2.9)); else f.panel(entrance,{s0:s,s1:a,z0:.5,z1:4.7},.05)
        f.block(granite,{s0:s,s1:a,z0:4.7,z1:6},0,.3,{ends:fine,top:true,under:fine})
        if(fine) f.panel(granite,{s0:s,s1:a,z0:0,z1:.5},.06)
      }
      s=b
    }
    for(const c of centres) {
      const rows:[number,number][]=fine?[[7,10.8],[12,14.4],[15.6,18],[19.3,21.5]]:[[7,10.8],[12,18],[19.3,21.5]]
      for(const [z0,z1] of rows) if(fine) for(const o of [-1.25,1.25]) {
        f.glass(glass,{s0:c+o-.88,s1:c+o+.88,z0,z1},.05)
        if(z1<19) f.panel(stone,{s0:c+o-.88,s1:c+o+.88,z0:z1+.1,z1:z1+.5},.12)
      } else f.panel(glass,{s0:c-1.9,s1:c+1.9,z0,z1},.05)
    }
    if(fine) for(let i=0;i<=centres.length;i++) {
      // Fluted piers between the pairs, ending under the attic storey.
      const c=i===0?centres[0]-2.95:i===centres.length?centres.at(-1)!+2.95:(centres[i-1]+centres[i])/2
      if(i>0&&i<centres.length&&centres[i]-centres[i-1]>8) continue
      if(c<.8||c>f.length-.8) continue
      for(const o of [-.5,0,.5]) f.block(stone,{s0:c+o-.2,s1:c+o+.2,z0:6,z1:18.5-Math.abs(o)},0,.32,{ends:true,top:true,under:false})
    }
    if(fine) f.block(stone,{s0:.6,s1:f.length-.6,z0:18.35,z1:18.7},0,.16,{ends:true,top:true,under:true})
  }
  /** Glazed entrance bay: a pavilion standing proud, with a stepped top. */
  function portal(f: Face, m: number, half: number, open: number, tall: number, top: number, out: number) {
    f.block(stone,{s0:m-half,s1:m+half,z0:0,z1:top},0,out,{ends:true,top:true,under:false})
    f.block(stone,{s0:m-half*.62,s1:m+half*.62,z0:top,z1:top+.9},-.9,out,{ends:true,top:true,under:false})
    f.panel(stone,{s0:m-half,s1:m+half,z0:BASE-.8,z1:top},-1.2)
    const r={s0:m-open,s1:m+open,z0:.2,z1:tall}
    f.block(granite,{s0:m-open-.4,s1:m+open+.4,z0:0,z1:tall+.4},out,out+.1,{ends:fine,top:fine,under:false})
    if(!fine) { f.panel(entrance,r,out+.15); return }
    f.glass(entrance,r,out+.15,3,4)
    f.uprights(granite,r,3,.35,out+.15,out+.32)
    f.levels(granite,{...r,z0:3.6},3,.25,out+.15,out+.28)
  }
  {
    // Long sides: pairs 5.9 m apart, leaving out the two entrance pavilions,
    // which stand opposite the lobby's side corridors.
    const doors=[2.5,52.2]
    for(const f of [south,north]) {
      const s=(x:number)=>f===south?x-X0:X1-x
      const pavilions=doors.map(s).sort((a,b)=>a-b)
      const centres=Array.from({length:21},(_,i)=>4.7+i*6).filter(c=>pavilions.every(p=>Math.abs(c-p)>6.4))
      street(f,centres,pavilions.map((p):[number,number]=>[p-5,p+5]))
      for(const p of pavilions) {
        portal(f,p,5,2.4,9.5,BASE+.4,.5)
        for(const o of [-1.4,1.4]) for(const [z0,z1] of [[12,14.4],[15.6,18],[19.3,21.5]])
          if(fine) f.glass(glass,{s0:p+o-.88,s1:p+o+.88,z0,z1},.55); else if(o>0&&z0!==15.6) f.panel(glass,{s0:p-2.3,s1:p+2.3,z0,z1:z0===12?18:z1},.55)
      }
    }
    // Fifth Avenue: the tall portal between two great half-round columns.
    const m=east.length/2, P=6.9, top=24.6, out=.45
    street(east,[4.2,9.7,15.2,20.7].flatMap(c=>[c,east.length-c]).sort((a,b)=>a-b),[[m-P,m+P]])
    portal(east,m,P,3.5,14.6,top,out)
    for(const o of [-1.7,1.7]) if(fine) east.glass(glass,{s0:m+o-.9,s1:m+o+.9,z0:17,z1:19.6},out+.05); else east.panel(glass,{s0:m+o-1,s1:m+o+1,z0:17,z1:19.6},out+.05)
    for(const o of [-5.05,5.05]) {
      const arc=(z:number,r:number,k=fine?8:4)=>Array.from({length:k+1},(_,i):V3=>{const t=Math.PI*i/k;return east.at(m+o-r*Math.cos(t),z,out+r*Math.sin(t))})
      const drum=(z0:number,z1:number,r:number)=>{
        const a=arc(z0,r),b=arc(z1,r),nn=(i:number):V3=>{const t=Math.PI*i/(a.length-1);return unit([Math.sin(t),-Math.cos(t),0])}
        for(let i=0;i<a.length-1;i++) { fine?stone.quad(a[i],a[i+1],b[i+1],b[i]):quad(stone,a[i],a[i+1],b[i+1],b[i],nn(i),nn(i+1)); stone.tri(east.at(m+o,z1,out),b[i],b[i+1]) }
      }
      drum(0,17,1.15)
      // The eagles on the columns are plain stepped blocks.
      if(fine) { drum(17,18.6,.8); east.block(stone,{s0:m+o-.95,s1:m+o+.95,z0:18.6,z1:20.6},out,out+.6); east.block(stone,{s0:m+o-.35,s1:m+o+.35,z0:20.6,z1:21.3},out,out+.7) }
    }
    if(fine) {
      const o={height:.95,gap:.2,space:.75,stroke:.17,raise:.12}, w=measure('EMPIRE STATE',o.height,o.gap,o.space)
      letters(gold,'EMPIRE STATE',o,(s,z)=>east.at(m-w/2+s,21.4+z,out+.02),()=>east.n)
    }
  }

  // ---- The 86th floor and the mooring mast ---------------------------------
  // Four stepped tiers of glass and metal behind the open deck.
  const MAST=333.5
  const steps:[number,number,number,number][]=[[16.5,10.4,DECK,328],[14.3,9.2,327.6,330],[12.3,8.2,329.6,331.8],[10.3,7.3,331.4,MAST]]
  for(const [a,b,z0,z1] of steps) {
    const r=chamfer(a,b,1.4)
    const rim=fine?soften(r,.25):{points:r,normals:r.map(([x,y]):V3=>unit([(x-CX)/a,(y-CY)/b,0]))}
    if(fine) { wall(steel,rim,z0,z1-.3); terrace(rim,z1-.3,z1,steel,steel,.1) } else { wall(steel,rim,z0,z1); cap(steel,r,z1) }
    for(const f of [face(-a+1.4,-b,a-1.4,-b),face(a,-b+1.4,a,b-1.4),face(a-1.4,b,-a+1.4,b),face(-a,b-1.4,-a,-b+1.4)]) {
      const g={s0:.4,s1:f.length-.4,z0:Math.max(z0+.5,z1-4.2),z1:z1-.6}
      if(fine) { f.glass(glass,g,.05,Math.round(f.length/1.8)); f.uprights(steel,g,Math.round(f.length/3.6),.2,.05,.16) } else f.panel(glass,g,.05)
    }
  }
  if(fine) {
    // The deck's safety fence: a rail on posts just inside the parapet.
    const fence=inset(crown,.55)
    for(let i=0;i<fence.length;i++) {
      const f=new Face(fence[i],fence[(i+1)%fence.length]), n=Math.max(1,Math.round(f.length/3))
      for(const z of [322.2,323.2]) f.block(steel,{s0:0,s1:f.length,z0:z,z1:z+.14},-.07,.07)
      for(let k=0;k<n;k++) f.block(steel,{s0:k*f.length/n-.07,s1:k*f.length/n+.07,z0:DECK,z1:323.3},-.07,.07,{ends:true,top:false,under:false})
    }
  }
  // Four metal corners with stepped wings, spreading towards the foot, and a
  // tall window between each two. Heights scaled between the mast's foot and
  // the published 381 m roof.
  const E=4.75, W=1.95, SHAFT=369.6
  const corner=(q:number,t:number,w:number):XY[]=>{
    const c=Math.round(Math.cos(q*Math.PI/2)), s=Math.round(Math.sin(q*Math.PI/2))
    return ([[E-.1,W],[t+w,t-w],[t-w,t+w],[W,E-.1]] as XY[]).map(([x,y])=>[CX+x*c-y*s,CY+x*s+y*c])
  }
  for(let q=0;q<4;q++) {
    const stages:[number,number,number,number][]=[[6.55,.75,MAST,340.6],[5.75,.7,340.6,347.4],[4.95,.65,347.4,354],[4.0,.75,354,SHAFT]]
    for(const [t,w,z0,z1] of stages) {
      const lo=at(corner(q,t,w),z0), hi=at(corner(q,t-(z1<SHAFT?.25:0),w),z1)
      for(let i=0;i<3;i++) steel.quad(lo[i],lo[i+1],hi[i+1],hi[i])
      // Each step ends in a slanted top.
      if(z1<SHAFT) {
        const peak=corner(q,t-.9,w).map(([x,y]):V3=>[x,y,z1+1])
        for(let i=0;i<3;i++) steel.quad(hi[i],hi[i+1],peak[i+1],peak[i])
      }
      if(fine&&z1<SHAFT) for(const [i,j,out] of [[0,1,1],[3,2,-1]]) {
        // Ribs fan out over the wings' faces.
        const mix=(a:V3,b:V3,k:number):V3=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]
        const a=lo[i],b=lo[j],d=unit([(b[1]-a[1])*out,-(b[0]-a[0])*out,0])
        for(const k of [.3,.6,.88]) rod(steel,mix(lo[i],lo[j],k*.8),mix(hi[i],hi[j],k),d,.2,.12)
      }
    }
    // The window between two corners.
    const c=Math.round(Math.cos(q*Math.PI/2)), s=Math.round(Math.sin(q*Math.PI/2))
    const turn=(x:number,y:number):XY=>[CX+x*c-y*s,CY+x*s+y*c]
    const f=new Face(turn(E,-W),turn(E,W)), r={s0:0,s1:2*W,z0:MAST,z1:SHAFT}
    if(fine) {
      f.glass(glass,r,-.35,3,12)
      f.uprights(steel,r,3,.24,-.35,0)
      f.levels(spandrel,r,12,.3,-.35,-.22)
    } else f.panel(glass,r,-.35)
  }
  /** A turned part on the mast's axis: [height, radius] from the bottom up. */
  function round(p: Part, sections: [number, number][], n: number, caps = true) {
    const rings=sections.map(([z,r])=>Array.from({length:n},(_,i):V3=>{const a=(i+.5)*Math.PI*2/n;return [CX+r*Math.cos(a),CY+r*Math.sin(a),z]}))
    const N=(v:V3,k:number):V3=>{
      const [z0,r0]=sections[k],[z1,r1]=sections[k+1], x=v[0]-CX, y=v[1]-CY, l=Math.hypot(x,y)||1, h=Math.hypot(z1-z0,r1-r0)||1
      return [x/l*(z1-z0)/h,y/l*(z1-z0)/h,(r0-r1)/h]
    }
    for(let k=0;k<rings.length-1;k++) for(let i=0;i<n;i++) {
      const j=(i+1)%n, [a,b,c,d]=[rings[k][i],rings[k][j],rings[k+1][j],rings[k+1][i]]
      quad(p,a,b,c,d,N(a,k),N(b,k),N(c,k),N(d,k))
    }
    if(caps) { if(fine||p===dark) p.cap(rings[0],false); p.cap(rings.at(-1)!,true) }
  }
  // The 102nd floor: a round glazed drum under a stepped metal cap.
  const n=fine?24:10
  round(steel,[[SHAFT-.4,4.9],[SHAFT+.2,5.35],[371.2,5.35]],n)
  const band=()=>round(glass,[[371.2,5.05],[374.5,5.05]],n,false)
  if(fine) panes(glass,16,1,371.2,band,v=>[(Math.atan2(v[1]-CY,v[0]-CX)/Math.PI+1)*8,(v[2]-371.2)/3.3],{round:true}); else band()
  if(fine) for(let i=0;i<16;i++) { const a=i*Math.PI/8,d:V3=[Math.cos(a),Math.sin(a),0]; rod(steel,[CX+d[0]*5,CY+d[1]*5,371.2],[CX+d[0]*5,CY+d[1]*5,374.5],d,.2,.16) }
  round(steel,fine?[[374.5,5.4],[375.3,5.4],[375.3,5.1],[376.3,5.05],[376.3,4.75],[377.3,4.6],[377.3,4.3],[379,4.1]]:[[374.5,5.4],[375.6,5.4],[377.6,4.6],[379,4.2]],n)
  // The broadcast antenna: a flared collar, a hub, then lattice stages, drawn
  // as slim solids since the real ones are open steel.
  const m=fine?12:6
  round(dark,[[378.6,4.3],[380.2,5.1],[381,5.1]],n)
  round(dark,fine?[[381,2.3],[388,2.2],[388.1,3.5],[391,3.7],[391.1,1.75],[418,1.45],[418.1,2],[419.6,2],[419.7,.85],[433,.7],[433.1,1.05],[434,1.05],[434.1,.5],[443.2,.16]]
    :[[381,2.4],[387.5,2.3],[388,3.6],[391,3.7],[391.2,1.9],[418,1.6],[418.3,2.2],[419.6,2.2],[419.8,1],[443.2,.2]],m)
  if(fine) for(const z of [396,401,406,411]) round(dark,[[z,1.6],[z+.5,2.4],[z+1,1.6]],m,false)

  // Its LED fixtures: a ring round the collar and bands up the stages, which
  // are what is seen of it after dark.
  for(const [z,r,h] of fine?[[379.2,4.75,.5],[384,2.36,.7],[393.5,1.85,.7],[398.5,1.85,.7],[403.5,1.8,.7],[408.5,1.75,.7],[414,1.7,.7],[423,.95,.7],[428,.9,.7],[437,.6,.7]]
    :[[379.2,4.85,.8],[384,2.5,1.4],[397,2,1.4],[409,1.95,1.4],[424,1.15,1.4]]) round(lights,[[z,r],[z+h,r]],m,false)

  return {lights,stone,glass,roof,garden,steel,dark,spandrel,granite,entrance,gold}
}

// Floodlights stand on the setbacks of the 72nd and 81st floors, so the wash
// is strongest just above each and fades towards the next; the deck's belt is
// dimmer. Upward faces less.
const crownLit=(p:V3,n:V3):number=>{
  const z=p[2]
  if(z<264.6) return 0
  const k=z<297.1?1-.4*(z-264.6)/32.5:z<313.5?1-.3*(z-297)/16.5:z<333?.4:z<371?.6:.7
  return k*(n[2]>.7?.4:.95)
}
// sRGB authoring colours, converted by the shared writer.
const limestone:MaterialSpec={name:'limestone',color:0xe4dac6,floodlight:crownLit}
const terraces:MaterialSpec={name:'terracotta-terraces',color:0xc8968a}
const gardens:MaterialSpec={name:'roof-garden',color:0x94a77f}
const aluminium:MaterialSpec={name:'aluminium-steel',color:0xc6cdd0,roughness:.55,floodlight:crownLit}
const antenna:MaterialSpec={name:'antenna-steel',color:0x6c767a,floodlight:(p,n)=>p[2]<378?0:n[2]>.7?.5:.9}

const low=build(false)
const parts=[
  {part:low.stone,material:limestone},
  {part:low.glass,material:{name:'window',color:0x6c7a83,roughness:.7}},
  {part:low.roof,material:terraces},
  {part:low.garden,material:gardens},
  {part:low.steel,material:aluminium},
  {part:low.dark,material:antenna},
  {part:low.lights,material:{...FLOODLIGHT}},
]
console.log(parts.map(({part,material})=>`${material.name} ${part.triangles}`).join(', '))
const triangles=parts.reduce((n,{part})=>n+part.triangles,0)
if(triangles>6500)throw new Error(`Triangle budget exceeded: ${triangles}`)
const frame={bearing:29,elevation:0,anchor:[40.7485288,-73.9859714],height:443.2}
const glb=writeGlb('Empire State Building',parts,{
  license:'CC0-1.0',...frame,
  frame:'Y up, -Z north, +X east, metres; origin at the ground anchor',
  excludedAnnex:'way/265260949',footprint:{x:[-37,92.5],y:[-25.4,34.1]},
  note:'Massing from the 1930 floor plans, OSM parts and lidar; recessed window bays between limestone piers',
})
if(glb.length>256000)throw new Error(`File budget exceeded: ${glb.length}`)
const out=new URL('../models/empire-state-building.glb',import.meta.url).pathname
await Bun.write(out,glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length/1024).toFixed(1)} KiB)`)

const close=build(true)
await writeCloser('empire-state-building','Empire State Building',[
  {part:close.stone,material:limestone},
  {part:close.glass,material:{name:'window',color:0x697f8b,roughness:.65}},
  {part:close.spandrel,material:{name:'aluminium-spandrels',color:0x8b9496,roughness:.6}},
  {part:close.roof,material:terraces},
  {part:close.garden,material:gardens},
  {part:close.steel,material:aluminium},
  {part:close.dark,material:antenna},
  {part:close.lights,material:{...FLOODLIGHT}},
  {part:close.granite,material:{name:'black-granite',color:0x4e5356}},
  {part:close.entrance,material:{name:'window-2',color:0x7f959b,roughness:.6}},
  {part:close.gold,material:{name:'gilt-letters',color:0xd0a64c}},
],frame)
