/**
 * Torre PwC (built as Torre Sacyr Vallehermoso), Cuatro Torres Business
 * Area, Madrid: original procedural geometry, CC0-1.0.
 * bun generators/madrid-torre-pwc.ts
 *
 * Carlos Rubio Carvajal and Enrique Álvarez-Sala, 2008; 236 m, 52 floors.
 * Identity, in order (with the photo that shows it):
 *  1. the plan, a triangle with bowed sides and rounded corners, carried up
 *     without taper (Alvy's photo of the floor plan, 3991159446; jl.cernadas
 *     3241 and 2585);
 *  2. the dark blue-green glass, banded by floor lines, with a pale line up
 *     each of the three corners (jl.cernadas 3241; Alvy 3991163986);
 *  3. the crown: the top floors behind a lighter, slightly wider glass band
 *     round the roof garden (jl.cernadas 2585 and 3067).
 *
 * Frame: north up, BEARING 0: x east, y north, z up, metres. Origin = the
 * area centroid of OSM way/98280725 (computed by the batch's frame script).
 *
 * Evidence
 * - OSM (ODbL): way/98280725 (Torre PwC, 236 m, 52 levels, glass, grey; old
 *   name Torre Sacyr Vallehermoso; Catastro). In this frame its corners are
 *   at bearings of about 284, 44 and 159 degrees from the centre, 24-25 m
 *   out; the sides bow out to about 22.3 m at their middles.
 * - Published: 236 m, 52 floors (OSM tags; CTBUH). Wikipedia could not be
 *   reached from this session.
 * - Photos (Flickr via Openverse, all EVIDENCE):
 *   - "3241-", "2585-", "2356-", "3067-", "2490-Cuatro Torres ...",
 *     jl.cernadas, CC BY 2.0, https://www.flickr.com/photos/38035878@N07/
 *     (8986..., 6928000900, 6354076751, 8437..., 6886...): the tower from
 *     Castellana, the crown and its logo;
 *   - "Torre Sacyr Vallehermoso", Alvy, CC BY 2.0,
 *     https://www.flickr.com/photos/48600106280@N01/3991163986 and
 *     /3990404093 ; "... plano de la planta", Alvy, CC BY 2.0,
 *     https://www.flickr.com/photos/48600106280@N01/3991159446 (the floor
 *     plan as displayed in the building).
 *   No look-only source, no commercial imagery, no 3D tiles, no lidar.
 *
 * Numbers: plan and height from OSM (measured). Estimated: the crown's
 * depth (the top 14 m) and its flare (0.6 m), from jl.cernadas 2585; the
 * floor lines (every three floors).
 * Left out: the PwC logo on the crown (a company sign, not the landmark).
 *
 * Night: the office floors glow (`window`); the crown band is `glass` and
 * stays dark; the lobby is `entrance`.
 */
import { Part, type V3 } from './mesh'
import { PALETTE } from './palette'
import { saveLods, type Layer } from './madrid-torre-moeve'
import { cap, type XY } from './chi-aon-center'

const TOP = 236, CROWN = 222, LOBBY = 7
const R_MID = 22.3, R_CORNER = 24.8
const CORNERS = [44, 159, 284] // compass bearings of the three corners

/** The plan as a polar curve: radius by compass bearing. */
function radius(bearingDeg: number) {
  // distance to the nearest corner, in degrees
  const d = Math.min(...CORNERS.map((c) => Math.abs(((bearingDeg - c + 540) % 360) - 180)))
  const k = Math.max(0, Math.cos((d * Math.PI) / 180 * 3)) // 1 at a corner, 0 from 30 degrees out
  return R_MID + (R_CORNER - R_MID) * k ** 2
}
function ring(n: number, grow = 0): XY[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI // counter-clockwise from east
    const b = (90 - (a * 180) / Math.PI + 360) % 360 // compass bearing
    const r = radius(b) + grow
    return [r * Math.cos(a), r * Math.sin(a)] as XY
  })
}
function band(p: Part, r: XY[], z0: number, z1: number, r1: XY[] = r) {
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    p.quad([r[i][0], r[i][1], z0], [r[j][0], r[j][1], z0], [r1[j][0], r1[j][1], z1], [r1[i][0], r1[i][1], z1])
  }
}

function build(detail: boolean): Layer[] {
  const glass = new Part(), trim = new Part(), roof = new Part(), lobby = new Part(), crown = new Part()
  const N = detail ? 72 : 36
  const r = ring(N)
  band(lobby, r, 0, LOBBY)
  const FLOOR = (CROWN - LOBBY) / 50, step = detail ? FLOOR : FLOOR * 3, line = detail ? 0.4 : 0.75
  for (let z = LOBBY; z < CROWN - 0.5; z += step) {
    const z1 = Math.min(CROWN, z + step)
    band(trim, r, z, z + line)
    band(glass, r, z + line, z1)
  }
  // the pale line up each corner: a shallow fin, 1.4 m wide, 0.25 m proud
  for (const c of CORNERS) {
    const a = ((90 - c) * Math.PI) / 180, R = radius(c)
    const u: XY = [Math.cos(a), Math.sin(a)], t: XY = [-u[1], u[0]]
    const w = 0.7, o = 0.25
    const P = (s: number, out: number, z: number): V3 => [u[0] * (R + out) + t[0] * s, u[1] * (R + out) + t[1] * s, z]
    trim.quad(P(-w, o, LOBBY), P(w, o, LOBBY), P(w, o, CROWN), P(-w, o, CROWN))
    trim.quad(P(w, o, LOBBY), P(w, -0.4, LOBBY), P(w, -0.4, CROWN), P(w, o, CROWN))
    trim.quad(P(-w, -0.4, LOBBY), P(-w, o, LOBBY), P(-w, o, CROWN), P(-w, -0.4, CROWN))
  }
  // the crown: a slightly wider band of lighter glass, open over the roof garden
  const rc = ring(N, 0.6), ri = ring(N, -0.2)
  band(trim, r, CROWN, CROWN + 0.8, rc)
  band(crown, rc, CROWN + 0.8, TOP - 0.6)
  band(trim, rc, TOP - 0.6, TOP)
  // the band's top edge and its inner face, round the garden roof
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    trim.quad([rc[i][0], rc[i][1], TOP], [rc[j][0], rc[j][1], TOP], [ri[j][0], ri[j][1], TOP], [ri[i][0], ri[i][1], TOP])
    crown.quad([ri[j][0], ri[j][1], CROWN + 4], [ri[i][0], ri[i][1], CROWN + 4], [ri[i][0], ri[i][1], TOP], [ri[j][0], ri[j][1], TOP])
  }
  cap(roof, ri, CROWN + 4)
  return [
    { part: glass, material: { ...PALETTE.window, color: 0x5e7a88 } },
    { part: trim, material: PALETTE.trim },
    { part: roof, material: { ...PALETTE.roof, name: 'roof' } },
    { part: lobby, material: PALETTE.entrance },
    { part: crown, material: { ...PALETTE.glass, doubleSided: true } },
  ]
}

if (import.meta.main) {
  await saveLods('madrid-torre-pwc', 'Torre PwC', { bearing: 0, height: TOP }, build(false), build(true))
}
