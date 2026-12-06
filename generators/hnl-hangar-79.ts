/**
 * Hangar 79, Pearl Harbor Aviation Museum, Ford Island, Pearl Harbor,
 * Honolulu (US Navy hangar, 1940-41; its door glazing still carries bullet
 * holes from the attack of 7 December 1941; part of the Pearl Harbor Naval
 * Station National Historic Landmark, NRHP 66000940; a museum hangar since
 * 2007) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-hangar-79.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, built turned to the building: catalog
 * bearing 51.6, so model +y is the north-east long side and model +x the
 * south-east door end. The doors are on the two short (gable) ends, at
 * x -50 (north-west) and x +52 (south-east).
 * Anchor = centroid of OSM way/192370629: -157.9629450, 21.3585360.
 *
 * What makes it recognisable: a long hall with a very low gable roof;
 * at each end a door wall framed by two tall cream concrete piers, the
 * sliding doors glazed in teal-green steel sash over a white base and
 * filling about two-thirds of the height, the brown gable wall above;
 * black and yellow bands at the feet of the piers; two-storey white
 * lean-tos with window bands down both long sides, and the clerestory
 * over them; three glazed roof monitors across the roof.
 *
 * Evidence
 * - OSM way/192370629 "Hangar 79", building=hangar, operator Pearl Harbor
 *   Aviation Museum, start_date 1940, no height: 99.7 x 65.3 m, long sides
 *   at 141.2 degrees. No building:part ways.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 1 m grid read in this
 *   frame, ground about 0.45 m above ground_min. Measured above the ground:
 *   the hall x -50 to +52, y -28 to +24.5; its roof 18.0 m at the long
 *   walls rising to 19.1 m on a ridge at y -2 running end to end, so the
 *   short ends are gables; lean-tos 8.1-9.4 m high along both long sides,
 *   out to y +32 and -36, with roof ribs every 2-3 m; the corner piers
 *   18.3 m, as deep as the lean-tos; three roof monitors 12 m wide centred
 *   on x -22, +2 and +26, y -15 to +11, 21.9 m at their ridges, about
 *   20.6 m at their sides.
 * - The first version put the doors on the long sides and read the lean-tos
 *   as a door hood. The door walls in the photos measure about 3.8:1 (68 m
 *   by 18 m, the short ends, not 100 m), their top edge peaks in the middle
 *   (the gable), and 52268706220 shows the low lean-to beyond the pier.
 * - Estimated from the photos against those heights: white base 3.0 m,
 *   glazing to 12.0 m (two tiers of panes), eight door leaves, the door
 *   hood, the lean-to window bands, the clerestory band (seen from inside),
 *   the pier bands (black to 2.8 m, yellow to 4.4 m).
 * - Colours from the photos: cream concrete piers (#d8d0bc), brown gable
 *   walls (#6b5847), teal-green glazing, white base panels and lean-tos.
 *   The roof is not seen; drawn dark grey.
 *
 * Photos (all evidence):
 *  - Hangar 79, Ford Island, Pearl Harbor, Honolulu, HI (Flickr
 *    52268488289, 52268706220, 52268220091, 52268235793, 52267256437,
 *    52268706605) and Door, Hangar 79 (52267254882), w_lemay, CC BY-SA 2.0
 *    https://www.flickr.com/photos/59081381@N03/52268488289
 *    https://www.flickr.com/photos/59081381@N03/52268706220
 *    https://www.flickr.com/photos/59081381@N03/52268220091
 *    https://www.flickr.com/photos/59081381@N03/52267254882
 *  - Ford Island 2016 R.jpg, Mark Miller, CC BY-SA 4.0 (corner pier and
 *    door glazing)
 *    https://commons.wikimedia.org/wiki/File:Ford_Island_2016_R.jpg
 *  - Pearl Harbor, Hangar 79 Windows.jpg, Shellcreek, CC BY-SA 4.0 (the
 *    bullet-holed glazing)
 *    https://commons.wikimedia.org/wiki/File:Pearl_Harbor,_Hangar_79_Windows.jpg
 *  - Pacific Aviation Museum - Hangar 79 (6183232162), Daniel Ramirez, CC BY
 *    2.0, and Hangar 79 (3773522520), Pacific Aviation Museum, CC BY 2.0
 *    (interior: the clerestories and the monitors)
 *    https://commons.wikimedia.org/wiki/File:Pacific_Aviation_Museum_-_Hangar_79_(6183232162).jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation: 0. The apron is flat; the lowest ground under the footprint is
 * the base.
 *
 * Low model: the hall with its gable roof, both door ends (eight leaves,
 * framed glazing in two tiers with mullions, base, hood), the piers with
 * their bands, the lean-tos with window bands, the clerestories, the
 * monitors with mullions.
 * Detail model adds: more mullions and glazing bars, pier caps, clerestory
 * and lean-to window bars, monitor mullions.
 *
 * Left out: the bullet holes themselves (sub-pixel at any zoom), the
 * "HANGAR 79" pier signs and number, scaffolding, the aircraft.
 *
 * Doubts: the outside of the long sides is seen only past a pier; their
 * window bands are drawn from 52267256437 and repeated. The pier bands are
 * seen on one pier and drawn on all four door faces.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'

const ID = 'hnl-hangar-79'
const ANCHOR: [number, number] = [21.358536, -157.962945]
const BEARING = 51.6

const X0 = -50, X1 = 52, YN = 24.5, YS = -28, YR = -2
const EAVE = 18.0, RIDGE = 19.1
const LN = 32, LS = -36 // outer walls of the two-storey lean-tos along the long sides
const PW = 3.5 // pier depth along the hangar
const LEAN = 8.6, PIER = 18.4
const BASE = 3.0, GLASS = 12.0 // door base band and glazing head (photos)
const roofZ = (y: number) => (y >= YR ? RIDGE - ((RIDGE - EAVE) * (y - YR)) / (YN - YR) : RIDGE - ((RIDGE - EAVE) * (YR - y)) / (YR - YS))

type M = { conc: Part; wall: Part; brown: Part; roof: Part; glaze: Part; yellow: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b', topP: Part = p) {
  if (!skip.includes('t')) face(topP, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** A flat panel on a wall facing +-x (at x) or +-y (at y), standing out by o. */
function onX(p: Part, x: number, nx: number, y0: number, y1: number, z0: number, z1: number, o = 0.05) {
  const xx = x + nx * o
  face(p, [[xx, y0, z0], [xx, y1, z0], [xx, y1, z1], [xx, y0, z1]], [nx, 0, 0])
}
function onY(p: Part, y: number, ny: number, x0: number, x1: number, z0: number, z1: number, o = 0.05) {
  const yy = y + ny * o
  face(p, [[x0, yy, z0], [x1, yy, z0], [x1, yy, z1], [x0, yy, z1]], [0, ny, 0])
}

function build(det: boolean): M {
  const m: M = { conc: new Part(), wall: new Part(), brown: new Part(), roof: new Part(), glaze: new Part(), yellow: new Part() }
  const xa = X0 + PW, xb = X1 - PW

  // ---- the door ends (x faces): glazed sliding doors between the piers,
  // brown gable wall above
  for (const [x, nx] of [[X0, -1], [X1, 1]] as [number, number][]) {
    face(m.brown, [[x, YS, GLASS], [x, YN, GLASS], [x, YN, EAVE], [x, YR, RIDGE], [x, YS, EAVE]], [nx, 0, 0])
    // the door leaves: white base, glazing in framed groups, each leaf on
    // its own track, alternate leaves stepped forward
    const nl = 8
    for (let k = 0; k < nl; k++) {
      const y0 = YS + ((YN - YS) * k) / nl, y1 = YS + ((YN - YS) * (k + 1)) / nl
      const xo = x + nx * (k % 2 ? 0.35 : 0.7)
      box(m.wall, Math.min(x, xo), Math.max(x, xo), y0, y1, 0, BASE, nx < 0 ? 'eb' : 'wb', m.wall)
      // the frame of the glazed part
      box(m.wall, Math.min(x, xo), Math.max(x, xo), y0, y1, GLASS - 0.5, GLASS, nx < 0 ? 'eb' : 'wb', m.wall)
      for (const yy of [y0, y1 - 0.35]) box(m.wall, Math.min(x, xo), Math.max(x, xo), yy, yy + 0.35, BASE, GLASS - 0.5, nx < 0 ? 'ebt' : 'wbt')
      // glazing in two tiers of panes, with a transom between
      onX(m.glaze, xo, nx, y0 + 0.35, y1 - 0.35, BASE, 7.3, -0.08)
      onX(m.glaze, xo, nx, y0 + 0.35, y1 - 0.35, 7.8, GLASS - 0.5, -0.08)
      onX(m.wall, xo, nx, y0 + 0.35, y1 - 0.35, 7.3, 7.8, -0.08)
      const nm = det ? 4 : 2 // mullions per leaf
      for (let j = 1; j < nm; j++) {
        const yy = y0 + ((y1 - y0) * j) / nm
        onX(m.wall, xo, nx, yy - (det ? 0.06 : 0.1), yy + (det ? 0.06 : 0.1), BASE, GLASS - 0.5, -0.05)
      }
      if (det) for (const zz of [4.4, 5.85, 9.2, 10.6]) onX(m.wall, xo, nx, y0 + 0.35, y1 - 0.35, zz - 0.05, zz + 0.05, -0.05)
    }
    // the door-track hood over the doors
    const xh = x + nx * 1.4
    box(m.brown, Math.min(x, xh), Math.max(x, xh), YS, YN, GLASS, GLASS + 0.7, 'b', m.roof)
  }
  // ---- the long sides: the main wall above the lean-tos with its
  // clerestory, the lean-tos below
  for (const [yw, yl, ny] of [[YN, LN, 1], [YS, LS, -1]] as [number, number, number][]) {
    face(m.wall, [[xa, yw, LEAN], [xb, yw, LEAN], [xb, yw, EAVE], [xa, yw, EAVE]], [0, ny, 0])
    const nc = 12
    for (let k = 0; k < nc; k++) {
      const x0 = xa + 1 + ((xb - xa - 2) * k) / nc + 0.4, x1 = xa + 1 + ((xb - xa - 2) * (k + 1)) / nc - 0.4
      onY(m.glaze, yw, ny, x0, x1, 11.0, 15.8)
      if (det) onY(m.wall, yw, ny, (x0 + x1) / 2 - 0.06, (x0 + x1) / 2 + 0.06, 11.0, 15.8, 0.08)
    }
    // lean-to: walls, flat roof, two window bands
    const y0 = Math.min(yw, yl), y1 = Math.max(yw, yl)
    face(m.wall, [[xa, yl, 0], [xb, yl, 0], [xb, yl, LEAN], [xa, yl, LEAN]], [0, ny, 0])
    face(m.roof, [[xa, y0, LEAN], [xb, y0, LEAN], [xb, y1, LEAN], [xa, y1, LEAN]], [0, 0, 1])
    onY(m.wall, yl, ny, xa, xb, LEAN - 0.5, LEAN + 0.3, 0.1) // parapet edge
    const nw = 16
    for (let k = 0; k < nw; k++) {
      const x0 = xa + 1 + ((xb - xa - 2) * k) / nw + 0.5, x1 = xa + 1 + ((xb - xa - 2) * (k + 1)) / nw - 0.5
      onY(m.glaze, yl, ny, x0, x1, 1.2, 3.4)
      onY(m.glaze, yl, ny, x0, x1, 5.0, 7.0)
      if (det) for (const t of [1 / 3, 2 / 3]) onY(m.wall, yl, ny, x0 + (x1 - x0) * t - 0.05, x0 + (x1 - x0) * t + 0.05, 1.2, 7.0, 0.08)
    }
  }
  // ---- the corner piers, flanking the doors and closing the lean-tos,
  // with the black and yellow bands at their feet on the door face
  for (const [p0, p1, nx] of [[X0, xa, -1], [xb, X1, 1]] as [number, number, number][]) for (const [q0, q1] of [[YN, LN], [LS, YS]]) {
    box(m.conc, p0, p1, q0, q1, 0, PIER, 'b')
    if (det) box(m.conc, p0 - 0.15, p1 + 0.15, q0 - 0.15, q1 + 0.15, PIER - 0.6, PIER, 'b')
    const xf = nx < 0 ? p0 : p1
    onX(m.roof, xf, nx, q0, q1, 0, 2.8)
    onX(m.yellow, xf, nx, q0, q1, 2.8, 4.4)
  }
  // ---- the main roof, 0.3 m eaves over the door ends
  const O = 0.3
  for (const [ya, yb] of [[YR, YN], [YS, YR]]) {
    const n: V3 = [0, -(roofZ(yb) - roofZ(ya)), yb - ya]
    face(m.roof, [[X0 - O, ya, roofZ(ya)], [X1 + O, ya, roofZ(ya)], [X1 + O, yb, roofZ(yb)], [X0 - O, yb, roofZ(yb)]], n)
  }
  // ---- three glazed roof monitors across the span
  for (const cx of [-22, 2, 26]) {
    const w = 5.5, y0 = -15, y1 = 11, zs = 20.6, zr = 21.9, zb = 18.3
    for (const s of [-1, 1]) {
      face(m.glaze, [[cx + s * w, y0, zb], [cx + s * w, y1, zb], [cx + s * w, y1, zs], [cx + s * w, y0, zs]], [s, 0, 0])
      face(m.roof, [[cx + s * (w + 0.4), y0 - 0.4, zs - 0.1], [cx, y0 - 0.4, zr], [cx, y1 + 0.4, zr], [cx + s * (w + 0.4), y1 + 0.4, zs - 0.1]], [s * 0.2, 0, 1])
      const nm = det ? 13 : 5
      for (let k = 1; k < nm; k++) {
        const y = y0 + ((y1 - y0) * k) / nm
        box(m.wall, cx + s * w - 0.06, cx + s * w + 0.06, y - 0.08, y + 0.08, zb, zs, 'tb')
      }
    }
    for (const [y, ny] of [[y0, -1], [y1, 1]] as [number, number][]) face(m.wall, [[cx - w, y, zb], [cx + w, y, zb], [cx + w, y, zs], [cx, y, zr], [cx - w, y, zs]], [0, ny, 0])
  }
  return m
}

const MAXH = 21.9
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.conc, material: { ...finish('pier-concrete', 0xd8d0bc), floodlight: (p: V3, n: V3) => (n[2] > 0.8 ? 0 : 0.4) } },
    { part: m.wall, material: finish('hangar-white', 0xe6e3da) },
    { part: m.brown, material: finish('upper-brown', 0x6b5847) },
    { part: m.roof, material: { ...PALETTE.roof, color: 0x55595d } },
    { part: m.glaze, material: windowVariant(2, 0x4f8a86) },
    { part: m.yellow, material: finish('pier-yellow', 0xe8b923) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Hangar 79', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
