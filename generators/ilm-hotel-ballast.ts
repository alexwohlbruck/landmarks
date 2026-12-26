/**
 * Hotel Ballast, 301 North Water Street, Wilmington, NC (1970): the former
 * Hilton Wilmington Riverside, on the Cape Fear River. Low and detail
 * models, procedural, CC0-1.0.
 *   bun generators/ilm-hotel-ballast.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5 (355).
 * Origin -77.95084, 34.23889. y = 0 is the lowest ground under the
 * footprint; the site is flat to half a metre. Elevation 0. Heights in the
 * code are above the lidar's ground_min; LIFT takes them down to y = 0.
 *
 * IDENTITY. OSM way/687397527 ("Hotel Ballast Wilmington, Tapestry
 * Collection by Hilton"), one outline, no parts. The south and north guest
 * wings, the lift core between them, the riverside ballroom and the street
 * side podium all join above ground, so they are one model.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid: every
 * block's walls and roof. Both wings' roofs are 30.2 m above y = 0, the north
 * end wall 33.2, the core 34.9 and 35.3, the ballroom 7.9, the street side
 * 8.7 to 11.9. The OSM outline is traced from an aerial in which the building
 * leans: its north wing is 4 m west and 8 m north of the lidar's walls, which
 * the 2020s NAIP aerial confirms. The lidar is followed.
 * PUBLISHED: built 1970, 9 floors, 272 rooms (Travel Weekly); reopened as
 * Hotel Ballast in April 2018 after a renovation (Sotherly Hotels).
 * SCALED from h1 and h2: 2.9 m storeys, seven bays by seven storeys on the
 * river side of the south wing, four by seven on the north wing, the piers
 * and head band, the small windows, the ballroom's piers.
 * ESTIMATED: the south wing's street side (h2 shows only its far end: the
 * same frame, and is taken to repeat the river side), the ballroom's west
 * face behind trees, the driveway's columns.
 * DOUBTS: every open photo is from 2009-2013, before the renovation. The
 * NAIP aerial still shows white walls and the same plan; new paint or signs
 * cannot be checked. No open photo shows the street entrance: it is plain.
 * LEFT OUT: the Hilton sign (gone with the name) and the present one (no open
 * photo), the ramps to the raised driveway (the map draws the road), the pool,
 * umbrellas, vents, antennas.
 *
 * Photos (evidence, all Wikimedia Commons):
 *  h1 "Hilton by the River - panoramio.jpg", Idawriter, CC BY-SA 3.0: south-west, across the river
 *  h2 "Walnut Street Pumping Station and Hilton - panoramio.jpg", Idawriter, CC BY-SA 3.0: north-east
 *  h3 "Northern wilmington nc riverfront.JPG", Itsmytimenow07, CC BY-SA 3.0: west, the ballroom
 *  h4 "Cape Fear River - panoramio (2).jpg", Idawriter, CC BY-SA 3.0: west, far
 * and USGS NAIP (public domain) for the roofs.
 * Night: windows glow; the walls are unlit (no night photo found).
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, rect } from './sea-tacoma-union-station'
import { box, panel } from './nash-tennessee-state-capitol'
import { writeLod, slab, edgeFace } from './ilm-federal-courthouse'
import { block, along } from './ilm-skyline-center'

const LIFT = -2.7
const REC = 0.45 // how far the windows sit behind the piers
const ROOF = 32.9, TOP = 33.4, ROWS = 7
const head = (k: number) => 31.6 - 2.9 * k // window heads
const WH = 1.45

function build(D: boolean) {
  const wall = new Part(), infill = new Part(), win = new Part(), roof = new Part(), shade = new Part(), blue = new Part()

  /** A framed front: piers and a head band standing out over recessed windows. s0 is the first pier's centre. */
  const front = (f: Face, s0: number, bay: number, n: number, zb: number, pair: number) => {
    slab(wall, f, s0 - 0.45, s0 + n * bay + 0.45, head(0), TOP, 0, REC)
    for (let b = 0; b <= n; b++) slab(wall, f, s0 + b * bay - 0.45, s0 + b * bay + 0.45, zb, head(0), 0, REC)
    const w = bay - 1.6
    for (let b = 0; b < n; b++) panel(infill, f, s0 + (b + 0.5) * bay, bay - 0.9, zb, head(0), 0.03) // the recessed wall is greyer than the frame (h2)
    for (let b = 0; b < n; b++) for (let k = 0; k < ROWS; k++) {
      const c = s0 + (b + 0.5) * bay, z = head(k)
      if (!pair) { // one wide window: five lights in reality (h1), drawn as three so the bars stay calm
        panel(win, f, c, w, z - WH, z)
        if (D) for (const i of [-1, 1]) slab(wall, f, c + (i * w) / 5 - 0.05, c + (i * w) / 5 + 0.05, z - WH, z, 0.06, 0.12)
      } else { // a wide and a narrow one
        const g = 0.45, a = (w - g) * 0.62, m = (w - g) * 0.38, d = pair
        panel(win, f, c - d * (w - a) / 2, a, z - WH, z)
        panel(win, f, c + d * (w - m) / 2, m, z - WH, z)
        if (D) slab(wall, f, c - d * (w - a) / 2 - 0.05, c - d * (w - a) / 2 + 0.05, z - WH, z, 0.06, 0.12)
      }
    }
  }

  // ---------------------------------------------------------------- the south wing (h1)
  const sx0 = -10.8, sx1 = 8.6, sy0 = -50, sy1 = 4.8
  const S = rect(sx0 + REC, sy0, sx1 - REC, sy1)
  block(wall, roof, S, 2.7, ROOF, TOP)
  const west = edgeFace([sx0 + REC, sy1], [sx0 + REC, sy0]), east = edgeFace([sx1 - REC, sy0], [sx1 - REC, sy1])
  front(west, 1.7, 7.35, 7, 10.6, 0)
  front(east, 1.65, 7.35, 7, 11.4, 0)
  // the plain ends of each front stand out flush with the piers
  for (const [f, a, b] of [[west, 0, 1.3], [west, 53.6, 54.8], [east, 0, 1.25], [east, 53.5, 54.8]] as [Face, number, number][]) slab(wall, f, a, b, 6.4, TOP, 0, REC)
  // the south end: the stair bay, and one column of narrow windows either side of the step (h1)
  block(wall, roof, rect(-2, -53.1, 6.8, -49.5), 2.7, ROOF, TOP)
  const south = edgeFace([sx0, sy0], [sx1, sy0]), stair = edgeFace([-2, -53.1], [6.8, -53.1])
  for (let k = 0; k <= ROWS; k++) {
    if (k < ROWS) panel(win, south, 2.1, 0.75, head(k) - WH, head(k))
    panel(win, stair, 1.4, 0.9, head(k) - 1.05, head(k) - 0.05)
  }
  box(wall, -0.6, -26.8, 5.9, -18.2, ROOF, 37.9, roof)

  // ---------------------------------------------------------------- the north wing, its tall end wall (h2)
  const nx0 = -12, nx1 = 9.1, ny0 = 20.3, ny1 = 55.5
  block(wall, roof, rect(nx0 + REC, ny0, nx1 - REC, ny1), 2.7, ROOF, TOP)
  const nw = edgeFace([nx0 + REC, ny1], [nx0 + REC, ny0]), ne = edgeFace([nx1 - REC, ny0], [nx1 - REC, ny1])
  front(nw, 1.6, 6.1, 4, 7, 1)
  front(ne, 9.2, 6.1, 4, 11.3, 1)
  slab(wall, nw, 0, 1.2, 2.7, TOP, 0, REC); slab(wall, nw, 26.3, 35.2, 2.7, TOP, 0, REC)
  slab(wall, ne, 0, 8.8, 2.7, TOP, 0, REC); slab(wall, ne, 34, 35.2, 2.7, TOP, 0, REC)
  block(wall, roof, rect(-11.4, 54.7, 7.4, 59.7), 2.7, 35.5, 35.9)
  // the storey below the guest floors: small windows over the base with its shallow panels
  for (let b = 0; b < 4; b++) {
    panel(win, ne, 9.2 + (b + 0.27) * 6.1, 0.9, 11.2, 12.2)
    panel(win, ne, 9.2 + (b + 0.73) * 6.1, 0.9, 11.2, 12.2)
    for (const e of [0.27, 0.73]) panel(win, nw, 1.6 + (b + e) * 6.1, 0.8, 9.6, 11)
  }
  slab(wall, ne, 0, 35.2, 2.7, 9.9, 0, REC + 0.35)
  slab(wall, ne, 0, 35.2, 9.9, 11.1, 0, REC + 0.7)
  if (D) for (let b = 0; b < 5; b++) slab(wall, ne, 8.9 + b * 6.1, 9.6 + b * 6.1, 2.7, 9.9, 0, REC + 0.55)

  // ---------------------------------------------------------------- the core between them
  box(wall, -9.2, 4.5, 5.3, 20.5, 2.7, 33, roof)
  block(wall, roof, rect(-7.5, 14.7, 5.4, 21.4), 32, 37.6, 38)
  block(wall, roof, rect(-4.4, 3.6, 5.7, 15), 32, 37.1, 37.6)
  box(wall, 0, 21, 4.6, 25.5, ROOF, 36, roof)
  { // the louvred openings beside the south wing (h1)
    const f = edgeFace([-9.2, 20.5], [-9.2, 4.5])
    for (let k = 0; k < 4; k++) panel(infill, f, 14.6, 1, head(k) - WH - 0.2, head(k) - 0.2)
  }

  // ---------------------------------------------------------------- the street side: podium, annex, covered driveway
  block(wall, roof, rect(8, -49.6, 16.3, 3.8), 2.7, 11.3, 11.7, 0.35)
  block(wall, roof, rect(5, 3.7, 15.4, 20.6), 2.7, 14.4, 14.8, 0.35)
  block(wall, roof, rect(8.5, 9, 13, 16.5), 14, 15.9, 16.3, 0.3)
  box(wall, 16, -36, 29.4, 3.6, 2.7, 7.2, roof) // the raised driveway in front of the lobby
  box(wall, 14.6, -34.6, 29.9, -10, 10.6, 12.1, roof)
  for (const y of [-33.4, -22.3, -11.2]) for (const x of [28.6]) box(wall, x - 0.5, y - 0.5, x + 0.5, y + 0.5, 7.2, 10.6)
  if (D) for (const y of [-27.8, -16.8]) box(wall, 28.1, y - 0.5, 29.1, y + 0.5, 7.2, 10.6)
  panel(win, edgeFace([16.3, -49.6], [16.3, 3.8]), 27.3, 21, 7.6, 10.3) // the lobby under the canopy

  // ---------------------------------------------------------------- the ballroom on the river (h1, h3)
  const bx0 = -42.4, bx1 = -10, by0 = -19.8, by1 = 11.4, eave = 8.6
  box(wall, bx0 + 1.2, by0 + 1.2, bx1, by1 - 0.4, 2.7, eave)
  block(wall, roof, rect(bx0, by0, bx1, by1), eave, 10.4, 10.7, 0.35)
  const bs = edgeFace([bx0 + 1.2, by0 + 1.2], [bx1, by0 + 1.2]), bw = edgeFace([bx0 + 1.2, by1 - 0.4], [bx0 + 1.2, by0 + 1.2])
  for (let b = 0; b < 5; b++) {
    panel(win, bs, 3.9 + b * 5.9, 3.9, 3.2, eave - 0.1)
    slab(wall, bs, 0.95 + b * 5.9 - 0.75, 0.95 + b * 5.9 + 0.75, 2.7, eave, 0, 1.1)
    if (D) { slab(wall, bs, 3.9 + b * 5.9 - 0.07, 3.9 + b * 5.9 + 0.07, 3.2, eave - 0.1, 0.06, 0.16); slab(wall, bs, 1.95 + b * 5.9, 5.85 + b * 5.9, 6, 6.15, 0.06, 0.16) }
  }
  slab(wall, bs, 30.45 - 0.75, 30.45, 2.7, eave, 0, 1.1)
  for (const s of [17.5, 21.3, 25.1]) panel(win, bw, s, 2.2, 3, eave - 0.1) // tall slots between fins (h3)
  for (const s of [0.5, 16, 19.4, 23.2, 27, 28.9]) slab(wall, bw, s - 0.35, s + 0.35, 2.7, eave, 0, 1.1)
  // the sloping awnings over the terrace
  for (const [a, b] of [[2, 18.6], [19.6, 29.2]]) along(shade, shade, [[by0 - 3.4, 5.1], [by0 + 0.1, 6.0], [by0 + 0.1, 6.2], [by0 - 3.4, 5.35]], bx0 + 1.2 + a, bx0 + 1.2 + b)
  if (D) { box(wall, -17.6, 7, -13.8, 10.8, 10.4, 14.8); panel(infill, edgeFace([-17.6, 10.8], [-17.6, 7]), 1.9, 3, 11.2, 14.2) } // cooling unit

  // ---------------------------------------------------------------- the terrace, blue-roofed bar and balcony at the south wing's foot (h1)
  box(wall, -17.2, -35.4, -10, -19, 2.7, 6.4, roof)
  box(wall, -16.6, -49.4, -10, -35, 2.7, 9.2)
  slopeX(blue, wall, -17, -10.3, -50, -34.6, 10.4, 11.5)
  const bar = edgeFace([-16.6, -35], [-16.6, -49.4])
  for (let i = 0; i < 4; i++) panel(win, bar, 2 + i * 3.5, 2.7, 6.9, 9)
  box(wall, -16.8, -58.8, -11, -49, 6.4, 8.4)
  for (const y of [-57.8, -52.6]) for (const x of [-16.2, -11.7]) box(wall, x - 0.35, y - 0.35, x + 0.35, y + 0.35, 2.7, 6.4)

  const parts = [wall, infill, win, roof, shade, blue]
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] + LIFT)
  return writeLod('ilm-hotel-ballast', 'Hotel Ballast', [
    { part: wall, material: finish('ballast-white', 0xf1ede4) },
    { part: infill, material: finish('ballast-infill', 0xd3cfc7) },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('ballast-roof', 0xd6d8d6) },
    { part: shade, material: finish('ballast-awning', 0xd2bd98) },
    { part: blue, material: finish('ballast-blue-roof', 0x5674a6) },
  ], { bearing: 355, height: 35.3, replaces: ['way/687397527'] }, D)
}
/** A roof slab rising from za at x0 to zb at x1, with the walls under it. */
function slopeX(top: Part, side: Part, x0: number, x1: number, y0: number, y1: number, za: number, zb: number) {
  top.quad([x0, y0, za], [x1, y0, zb], [x1, y1, zb], [x0, y1, za])
  const z = 9
  side.quad([x0, y0, z], [x1, y0, z], [x1, y0, zb], [x0, y0, za])
  side.quad([x1, y1, z], [x0, y1, z], [x0, y1, za], [x1, y1, zb])
  side.quad([x0, y1, z], [x0, y0, z], [x0, y0, za], [x0, y1, za])
  side.quad([x1, y0, z], [x1, y1, z], [x1, y1, zb], [x1, y0, zb])
  side.quad([x0, y0, z], [x0, y1, z], [x1, y1, z], [x1, y0, z])
}
if (import.meta.main) { await build(false); await build(true) }
