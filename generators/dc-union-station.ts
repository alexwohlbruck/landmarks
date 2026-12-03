/**
 * Washington Union Station — original procedural geometry, CC0.
 * OSM way/67100178, May 2026 Geofabrik DC extract: footprint and anchor.
 * Local x east / y north / z up; catalog bearing 15.8 degrees.
 * NOAA Digital Coast DC OCTO 2022 lidar (dataset 9837): roof plan and tiers:
 * central barrel about 36m, lateral pavilions 24m, rear vault about 21m.
 * FRA 2024 WUS historic site DOE, attachment 6, and HABS DC-139 written
 * report: central triumphal pavilion, lower seven-bay wings, end pavilions;
 * Main Hall 219 x 120ft, ceiling 96ft; historic concourse 760 x 130ft.
 * https://railroads.dot.gov/sites/fra.dot.gov/files/2024-03/WUS%20PA%20FINAL_Attachment%206_508%20pdfa.pdf
 * https://tile.loc.gov/storage-services/master/pnp/habshaer/dc/dc0200/dc0254/data/dc0254data.pdf
 * Architectural identity: three monumental entrance arches; long arcaded
 * limestone wings; six rooftop allegorical figures; barrel roof and long
 * rear concourse. SAH DC-01-CH10 describes the 626ft vaulted loggia.
 * HABS WashingtonUnionStation1974.jpg (NPS, public domain) identified as
 * photo reference but download unavailable: photographic review pending.
 * Arch widths, mouldings, fenestration, sculpture silhouettes and rear
 * service details are estimates. No commercial imagery used. Separate
 * parking garage, track sheds and Columbus Fountain are not modeled.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { block, rect, walls, cap, panel, archPanel, lathe, save, type XY } from './chi-merchandise-mart'

function build() {
  const stone = new Part(), trim = new Part(), roof = new Part(), win = new Part()
  const box = (p: Part, x0:number,y0:number,x1:number,y1:number,z0:number,z1:number) => block(p,p,rect(x0,y0,x1,y1),z0,z1,0)
  // Arcaded screen with a genuinely open passage and deep intrados.
  function arcade(cx:number, y:number, width:number, spring:number, top:number, pier:number, depth:number) {
    const r=width/2, n=10
    box(stone,cx-r-pier,y,cx-r,y+depth,0,top)
    box(stone,cx+r,y,cx+r+pier,y+depth,0,top)
    for(let i=0;i<n;i++) {
      const a=Math.PI-i*Math.PI/n,b=Math.PI-(i+1)*Math.PI/n
      const x0=cx+r*Math.cos(a),x1=cx+r*Math.cos(b),z0=spring+r*Math.sin(a),z1=spring+r*Math.sin(b)
      stone.quad([x0,y,z0],[x1,y,z1],[x1,y,top],[x0,y,top])
      stone.quad([x1,y+depth,z1],[x0,y+depth,z0],[x0,y+depth,top],[x1,y+depth,top])
      stone.quad([x0,y+depth,z0],[x1,y+depth,z1],[x1,y,z1],[x0,y,z0])
      const R=r+0.45
      trim.quad([x0,y-.06,z0],[x1,y-.06,z1],[cx+R*Math.cos(b),y-.06,spring+R*Math.sin(b)],[cx+R*Math.cos(a),y-.06,spring+R*Math.sin(a)])
    }
    box(trim,cx-r-.45,y-.12,cx-r,y+.2,0,spring)
    box(trim,cx+r,y-.12,cx+r+.45,y+.2,0,spring)
  }
  function barrel(x0:number,x1:number,y0:number,y1:number,z:number,rise:number) {
    const n=16, cy=(y0+y1)/2, radius=(y1-y0)/2
    for(let i=0;i<n;i++) {
      const a=i*Math.PI/n,b=(i+1)*Math.PI/n
      const ya=cy-radius*Math.cos(a),yb=cy-radius*Math.cos(b),za=z+rise*Math.sin(a),zb=z+rise*Math.sin(b)
      roof.quad([x0,ya,za],[x1,ya,za],[x1,yb,zb],[x0,yb,zb])
      stone.tri([x0,cy,z],[x0,ya,za],[x0,yb,zb])
      stone.tri([x1,cy,z],[x1,yb,zb],[x1,ya,za])
      for(const x of [x0+1,x0+(x1-x0)*.25,(x0+x1)/2,x0+(x1-x0)*.75,x1-1])
        trim.quad([x-.18,ya,za+.07],[x+.18,ya,za+.07],[x+.18,yb,zb+.07],[x-.18,yb,zb+.07])
    }
  }
  // Connected low concourse and the measured rounded northwest service corner.
  const rear:XY[]=[[-94.4,3],[97,3],[97,58.8],[93.9,60.7],[-91.5,60.4],[-98.7,55.4],[-102.1,49],[-102.3,5],[-94.4,5]]
  block(stone,roof,rear,-.5,6,0.3)
  block(stone,null,rect(-94,3,97,40),0,11,.2)
  barrel(-94,97,3,40,11,10)
  for(let x=-88;x<96;x+=9) panel(win,[97,60.7],[-91.5,60.7],97-x-5,97-x,2,4.8,.08)
  // Main hall with lower flanking rooms, outside the arcade walkway.
  block(stone,roof,rect(-95,-48,98,3),0,14,.4)
  block(stone,null,rect(-38,-45,40,2),0,23,.4)
  barrel(-38,40,-45,2,23,13)
  for(const [a,b] of [[-94,-74],[77,98]]) {
    block(stone,roof,rect(a,-54,b,2),0,24,.4)
    box(trim,a-.2,-54.2,b+.2,2.2,22.4,23.2)
    box(stone,a+1,-53,b-1,1,24,24.8)
    arcade((a+b)/2,-61,12,11,23,((b-a)-12)/2,6)
    box(trim,a-.3,-61.3,b+.3,-53,22.6,23.5)
  }
  for(const [a,b] of [[-74,-28],[32,77]]) {
    box(stone,a,-52,b,-45,0,18)
    box(roof,a,-59,b,-45,18,18.3)
    const pitch=(b-a)/7
    for(let i=0;i<7;i++) {
      const x=a+(i+.5)*pitch
      arcade(x,-58.8,pitch-1.6,9,17,0.8,2)
      archPanel(win,[a,-52],[b,-52],x-a-1.6,x-a+1.6,.6,9,.08,8)
    }
    box(trim,a-.2,-59.2,b+.2,-56,16.9,17.7)
    box(stone,a,-59,b,-56.3,17.7,19.1)
    box(trim,a-.3,-59.3,b+.3,-56,19.1,19.6)
  }
  // Three giant entry arches and heavy attic, distinct from the barrel behind.
  box(stone,-28,-53,32,-45,0,27)
  for(const x of [-18,2,22]) {
    arcade(x,-64,13.2,13,28,3.4,5)
    archPanel(win,[-28,-53],[32,-53],x+28-5,x+28+5,.3,13,.08,12)
    for(const dx of [-5.5,5.5]) box(trim,x+dx-.25,-53.2,x+dx+.25,-52.7,0,13)
  }
  box(trim,-28.5,-64.4,32.5,-58.6,26.8,28.2)
  box(stone,-28,-64,32,-58,28.2,30.3)
  box(trim,-28.4,-64.4,32.4,-57.7,30.3,30.9)
  for(const x of [-26,-20,-6,10,24,30]) {
    box(trim,x-.9,-62.5,x+.9,-60.7,30.9,31.7)
    // Deliberately abstract allegorical figures, not invented sculptural detail.
    lathe(trim,x,-61.6,[[.75,31.7],[.55,33.6],[.75,34.2],[.4,34.5],[.4,35.1],[0,35.4]],6)
  }
  for(const x of [-26,-8,12,30]) {
    box(trim,x-.65,-65.1,x+.65,-63.8,0,26.8)
    box(trim,x-1,-65.4,x+1,-63.6,24.5,25.5)
  }
  // Side elevations: long Roman-window rhythm and three horizontal courses.
  for(const [a,b] of [[[98,2],[98,-48]],[[-95,-48],[-95,2]]] as [XY,XY][]) {
    for(let s=4;s<48;s+=7) archPanel(win,a,b,s-1.5,s+1.5,4,10,.08,8)
    for(const z of [2,13]) panel(trim,a,b,0,50,z,z+.45,.15)
  }
  for(const [a,b] of [[[-94,40],[-94,3]],[[97,3],[97,40]]] as [XY,XY][]) {
    for(let s=4;s<35;s+=6) panel(win,a,b,s,s+3,3,9,.08)
  }
  return [{part:stone,material:finish('station-limestone',0xd8d0bc)},{part:trim,material:PALETTE.trim},{part:roof,material:PALETTE.roof},{part:win,material:PALETTE.window}]
}
if(import.meta.main) await save('dc-union-station','Washington Union Station',[38.89760787,-77.00616855],15.8,build(),6500)
