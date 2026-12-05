/**
 * Torre Emperador Castellana (built as Torre Espacio), Cuatro Torres
 * Business Area, Madrid: original procedural geometry, CC0-1.0.
 * bun generators/madrid-torre-emperador.ts
 *
 * Pei Cobb Freed & Partners, 2008; 230 m, 57 floors.
 * Identity, in order (with the photo that shows it):
 *  1. the plan that turns from a square at the ground into a lens at the
 *     top: two of its corners (north-west and south-east) are cut away by
 *     curved faces that widen as the tower rises, so from the side one face
 *     reads flat and the next one curved (Zaqarbal 941461005; sky_hlv
 *     8545008632; rick ligthelm);
 *  2. the crease where the flat face meets the curved one, running up the
 *     tower in a long curve (Zaqarbal 941461005; rick ligthelm);
 *  3. the light blue-grey glass, banded by pale floor lines
 *     (diegoalbero; sky_hlv);
 *  4. the rounded crown of the top floors with its glass parapet
 *     (sky_hlv; diegoalbero).
 *
 * Frame: built turned to the plan, BEARING 11.55 (the square's sides in OSM
 * way/98280735): x east-south-east, y north-north-east, z up, metres.
 * Origin = the area centroid of way/98280735 (40.4791032, -3.6868212).
 *
 * Evidence
 * - OSM (ODbL): way/98280735 (outline, 230 m, 56 levels, glass, colour
 *   #bbbbbb), the square at the ground: in this frame x +-21.3, y +-21.1;
 *   way/98280737 ("plantas 51-57", 204-230 m), the lens at the top. Its two
 *   arcs fit circles about (16.1, -16.1) and (-16.1, 16.1), radius 37.4, the
 *   lens's tips at the south-west and north-east corners.
 * - Published: 230 m, 57 floors (OSM tags; CTBUH). Wikipedia could not be
 *   reached from this session.
 * - Photos (Flickr via Openverse, all EVIDENCE):
 *   - "Torre Espacio (Madrid)", sky_hlv, CC BY 2.0,
 *     https://www.flickr.com/photos/91124353@N05/8545008632 : the curved
 *     face and the crown from below;
 *   - "Torre Espacio (Madrid) 03a" and "04a", Zaqarbal, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/44949176@N00/293185339 and /941461005 :
 *     the whole tower, the crease, the plan turning;
 *   - "Torre Espacio, Madrid", diegoalbero, CC BY 2.0,
 *     https://www.flickr.com/photos/29175430@N02/4655712598 : the crown at
 *     dusk;
 *   - "3069-Cuatro Torres en la Castellana (Madrid)", jl.cernadas, CC BY 2.0,
 *     https://www.flickr.com/photos/38035878@N07/8438231470 ;
 *   - "Madrid, Spain", rick ligthelm, CC BY 2.0,
 *     https://www.flickr.com/photos/24810732@N08/9222708576 : the flat face,
 *     the curve and the entrance canopy from the foot.
 *   No look-only source, no commercial imagery, no 3D tiles, no lidar.
 *
 * Numbers: plan and heights are OSM's (Catastro, measured). Estimated: how
 * the cut grows with height (linearly in its depth, from nothing at the
 * ground to OSM's lens at 204 m; the photos show the curve beginning low
 * and widening steadily); the floor lines, every three floors of 4.0 m;
 * the parapet, the top 6 m. The entrance canopy is left out: no photo shows
 * its plan.
 *
 * Night: the office floors glow (`window`); the crown's parapet is `glass`,
 * dark; the lobby is `entrance`.
 */
import { Part, type V3 } from './mesh'
import { PALETTE } from './palette'
import { saveLods, type Layer } from './madrid-torre-moeve'
import { cap, type XY } from './chi-aon-center'

const BEARING = 11.55
const A = 21.2 // half side of the square
const TOP_FLOORS = 204, ROOF = 224, TOP = 230
const C = 16.1, R_TOP = 37.4
const R0 = Math.hypot(A + C, A + C) - 0.4 // just inside the corner at the ground
const ARC = 10 // segments in each curved face

/** The plan at height z: the square with its north-west and south-east corners cut by circles. */
function ring(z: number): XY[] {
  const t = Math.min(1, z / TOP_FLOORS)
  const r = R0 + (R_TOP - R0) * t
  const pts: XY[] = []
  // south-east cut: circle about (-C, C), from the south edge to the east edge
  {
    const xs = -C + Math.sqrt(r * r - (A + C) ** 2), ye = C - Math.sqrt(r * r - (A + C) ** 2)
    const a0 = Math.atan2(-A - C, xs + C), a1 = Math.atan2(ye - C, A + C)
    pts.push([-A, -A])
    for (let i = 0; i <= ARC; i++) { const a = a0 + (a1 - a0) * i / ARC; pts.push([-C + r * Math.cos(a), C + r * Math.sin(a)]) }
  }
  // north-west cut: circle about (C, -C), from the north edge to the west edge
  {
    const xn = C - Math.sqrt(r * r - (A + C) ** 2), yw = -C + Math.sqrt(r * r - (A + C) ** 2)
    const a0 = Math.atan2(A + C, xn - C), a1 = Math.atan2(yw + C, -A - C)
    pts.push([A, A])
    for (let i = 0; i <= ARC; i++) { const a = a0 + (a1 - a0) * i / ARC; pts.push([C + r * Math.cos(a), -C + r * Math.sin(a)]) }
  }
  return pts
}

function band(p: Part, z0: number, z1: number) {
  const r0 = ring(z0), r1 = ring(z1)
  for (let i = 0; i < r0.length; i++) {
    const j = (i + 1) % r0.length
    const a: V3 = [r0[i][0], r0[i][1], z0], b: V3 = [r0[j][0], r0[j][1], z0], c: V3 = [r1[j][0], r1[j][1], z1], d: V3 = [r1[i][0], r1[i][1], z1]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-3 && Math.hypot(c[0] - d[0], c[1] - d[1]) < 1e-3) continue
    p.quad(a, b, c, d)
  }
}

function build(detail: boolean): Layer[] {
  const glass = new Part(), trim = new Part(), roof = new Part(), lobby = new Part(), crown = new Part()
  const LOBBY = 8, FLOOR = (TOP_FLOORS - LOBBY) / 48
  band(lobby, 0, LOBBY)
  // floor lines: every three floors in the low model, every floor in the detail one
  const step = detail ? FLOOR : FLOOR * 3, line = detail ? 0.45 : 0.8
  let z = LOBBY
  band(trim, z, z + line)
  z += line
  while (z < TOP_FLOORS - 0.5) {
    const z1 = Math.min(TOP_FLOORS, Math.round((z - line + step) * 1000) / 1000)
    band(glass, z, z1 - line / 2)
    band(trim, z1 - line / 2, z1 + line / 2)
    z = z1 + line / 2
  }
  // the top floors: the lens carried straight up, a pale line, then the parapet
  const top = TOP_FLOORS + line / 2
  const lens = ring(TOP_FLOORS)
  const lensBand = (p: Part, za: number, zb: number) => {
    for (let i = 0; i < lens.length; i++) {
      const j = (i + 1) % lens.length
      if (Math.hypot(lens[j][0] - lens[i][0], lens[j][1] - lens[i][1]) < 1e-3) continue
      p.quad([lens[i][0], lens[i][1], za], [lens[j][0], lens[j][1], za], [lens[j][0], lens[j][1], zb], [lens[i][0], lens[i][1], zb])
    }
  }
  const crownStep = detail ? FLOOR : (ROOF - top) / 2
  for (let za = top; za < ROOF - 0.5; za += crownStep) {
    const zb = Math.min(ROOF - 0.4, za + crownStep - line)
    lensBand(glass, za, zb)
    lensBand(trim, zb, zb + line)
  }
  lensBand(crown, ROOF, TOP)
  // roof inside the parapet, and the parapet's top edge
  const inner = lens.map(([x, y]) => [x * 0.94, y * 0.94] as XY)
  cap(roof, inner, ROOF + 0.5)
  for (let i = 0; i < lens.length; i++) {
    const j = (i + 1) % lens.length
    if (Math.hypot(lens[j][0] - lens[i][0], lens[j][1] - lens[i][1]) < 1e-3) continue
    trim.quad([lens[i][0], lens[i][1], TOP], [lens[j][0], lens[j][1], TOP], [inner[j][0], inner[j][1], TOP], [inner[i][0], inner[i][1], TOP])
    // the parapet's inner face, looking in
    crown.quad([inner[j][0], inner[j][1], ROOF + 0.5], [inner[i][0], inner[i][1], ROOF + 0.5], [inner[i][0], inner[i][1], TOP], [inner[j][0], inner[j][1], TOP])
  }
  return [
    { part: glass, material: { ...PALETTE.window, color: 0x7f97a8 } },
    { part: trim, material: PALETTE.trim },
    { part: roof, material: PALETTE.roof },
    { part: lobby, material: PALETTE.entrance },
    { part: crown, material: { ...PALETTE.glass, doubleSided: true } },
  ]
}

if (import.meta.main) {
  await saveLods('madrid-torre-emperador', 'Torre Emperador Castellana', { anchor: [40.4791032, -3.6868212], bearing: BEARING, height: TOP }, build(false), build(true))
}
