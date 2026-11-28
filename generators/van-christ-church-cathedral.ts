/**
 * Christ Church Cathedral (C. O. Wickenden, 1889-95; Anglican), 690
 * Burrard Street at West Georgia, Vancouver: procedural, CC0-1.0, no
 * textures.
 *   bun generators/van-christ-church-cathedral.ts
 *
 * A Gothic Revival church of buff-grey sandstone under one big, steep slate
 * roof: the nave's roof sweeps down over the Burrard Street aisle as a
 * catslide with small gabled dormers; a crossing transept with tall
 * gables and pointed windows; the chancel to the south; the big traceried
 * window in the Georgia Street gable; the stumpy square bell tower at the
 * north-east corner. Cathedral Place, next door, is not drawn.
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 45 (the
 * street grid): +y is West Georgia Street, -x Burrard Street, +x Cathedral
 * Place. Anchor: the area centroid of OSM way/143683932, lng -123.1203638,
 * lat 49.2844891. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/143683932 (Christ Church Cathedral, Q1077975, gabled,
 *    roof #92979D); no parts.
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 148411, tops above sea level: the main roof's ridge 41.15 (nave,
 *    transept and chancel), the west slope's lower facet 37.8, the east
 *    37.2, the north-west vestibule 34.6. Heights here are those less Y0.
 *  - Mapterhorn terrain: y = 0 is 25.5 m above sea level at the Georgia
 *    Street end; the ground rises about 4 m to the chancel's south end.
 *  - City of Vancouver heritage plaque on the building (architect C. O.
 *    Wickenden, 1889 and 1894).
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - jm: Joe Mabel, "Vancouver - Christ Church Cathedral 01.jpg", CC BY-SA
 *      3.0 (from Georgia and Burrard: the Burrard side, the catslide roof,
 *      dormers, the transept gables, the entrance steps).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_-_Christ_Church_Cathedral_01.jpg
 *    - c6: Chris06, "2011 Christ Church Cathedral (Vancouver) Burrard
 *      Street.jpg", CC BY-SA 4.0 (the Burrard side along the street).
 *      https://commons.wikimedia.org/wiki/File:2011_Christ_Church_Cathedral_(Vancouver)_Burrard_Street.jpg
 *    - tq: Thomas Quine, "Christ Church Cathedral and Hotel Vancouver.jpg",
 *      CC BY 2.0 (night: the square tower's stonework).
 *      https://commons.wikimedia.org/wiki/File:Christ_Church_Cathedral_and_Hotel_Vancouver.jpg
 *  No lidar point cloud or aerials (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - The plan read from the outline: nave 11.4 m wide, the Burrard aisle
 *    under the catslide, the transept 25 m across, the chancel 13.4 m; the
 *    nave roof slopes about 44 degrees from the lidar's 15.65 m ridge to a
 *    4.7 m eave on the aisle; the transept (eaves 5.6, ridge 13.2) and
 *    chancel (7.0, 14.6) are drawn lower than the nave, as jm shows them
 *    (the lidar's ridge facet runs over the crossing). A cross gable with a
 *    great window on the aisle near Georgia Street, and two dormers (jm).
 *  - The tower: about 5 m square, 13.5 m, flat-topped (tq); its height is
 *    estimated from tq against the aisle roof.
 *  - Lancets two per bay; the big windows have three lights under a pointed
 *    head with two trim mullions. Doors on the Burrard transept gable and
 *    under the tower (jm).
 *  - Colours (lead review): the weathered grey-brown sandstone sampled
 *    from the walls in jm and c6 (about #8c8473 in sun) and lifted toward
 *    the palette, #aba393; the slate a darker grey, #6b7179.
 *  - Night: windows glow; the stone is floodlit softly.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, onWall, type XY } from './chi-aon-center'
import { hipRoof } from './chi-board-of-trade'

export const BEARING = 45
export const ANCHOR = { lng: -123.1203638, lat: 49.2844891 }
const Y0 = 25.5
const h = (asl: number) => asl - Y0
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

const RIDGE = h(41.15), SLOPE = 0.95 // the nave's ridge, and its roof pitch (rise per run)
const NAVE_X = 0.5 // the ridge line
/** Ground over y = 0 along the building (Mapterhorn: level across, rising to the south). */
const ground = (y: number) => Math.max(0, Math.min(4.2, (8 - y) * 0.11))

function build() {
  const stone = new Part(), slate = new Part(), win = new Part(), trim = new Part(), door = new Part()

  /** A pointed (equilateral) window on wall a→b from s0 to s1, sill z0, springing zs. */
  const lancet = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, out = 0.06) => {
    const { P } = onWall(a, b)
    const w = s1 - s0, n = 4
    p.quad(P(s0, z0, out), P(s1, z0, out), P(s1, zs, out), P(s0, zs, out))
    const left: V3[] = [], right: V3[] = []
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * (Math.PI / 3)
      left.push(P(s1 - w * Math.cos(t), zs + w * Math.sin(t), out)) // arc about the right jamb
      right.push(P(s0 + w * Math.cos(t), zs + w * Math.sin(t), out)) // arc about the left jamb
    }
    const c = P((s0 + s1) / 2, zs, out)
    for (let i = 0; i < n; i++) { p.tri(c, left[i + 1], left[i]); p.tri(c, right[i], right[i + 1]) }
    return { top: zs + w * Math.sin(Math.PI / 3) }
  }
  /** A big window: three lights divided by two trim mullions. */
  const great = (a: XY, b: XY, sc: number, w: number, z0: number, zs: number) => {
    const { top } = lancet(win, a, b, sc - w / 2, sc + w / 2, z0, zs)
    for (const f of [-1 / 6, 1 / 6]) {
      const s = sc + f * w
      const { P } = onWall(a, b)
      trim.quad(P(s - 0.09, z0, 0.09), P(s + 0.09, z0, 0.09), P(s + 0.09, top - 1.2, 0.09), P(s - 0.09, top - 1.2, 0.09))
    }
  }
  /** A gabled block over a rectangle with ridge along x or y; stone gable walls, slate slopes. */
  const gabled = (x0: number, y0: number, x1: number, y1: number, eave: number, ridge: number, alongX: boolean) => {
    block(stone, null, rect(x0, y0, x1, y1), 0, eave, 0)
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, o = 0.5 // eaves overhang
    if (alongX) {
      slate.quad([x0 - o, y0 - o, eave - o], [x1 + o, y0 - o, eave - o], [x1 + o, cy, ridge], [x0 - o, cy, ridge])
      slate.quad([x1 + o, y1 + o, eave - o], [x0 - o, y1 + o, eave - o], [x0 - o, cy, ridge], [x1 + o, cy, ridge])
      stone.tri([x0, y1, eave], [x0, y0, eave], [x0, cy, ridge]); stone.tri([x1, y0, eave], [x1, y1, eave], [x1, cy, ridge])
    } else {
      slate.quad([x1 + o, y0 - o, eave - o], [x1 + o, y1 + o, eave - o], [cx, y1 + o, ridge], [cx, y0 - o, ridge])
      slate.quad([x0 - o, y1 + o, eave - o], [x0 - o, y0 - o, eave - o], [cx, y0 - o, ridge], [cx, y1 + o, ridge])
      stone.tri([x0, y0, eave], [x1, y0, eave], [cx, y0, ridge]); stone.tri([x1, y1, eave], [x0, y1, eave], [cx, y1, ridge])
    }
  }

  // ---- the nave and the Burrard aisle under one roof ------------------------------
  const zAt = (x: number) => RIDGE - SLOPE * Math.abs(x - NAVE_X)
  const NY0 = -10.0, NY1 = 25.3
  // the nave as prisms of its cross-section (x, z), seen from the south: the catslide over the aisle
  // from y 1.4 to 16.7, the nave alone north of it; slate laid 0.12 m over the stone slopes
  const prism = (sec: XY[], y0: number, y1: number) => {
    for (let i = 0; i < sec.length; i++) {
      const [px, pz] = sec[i], [qx, qz] = sec[(i + 1) % sec.length]
      stone.quad([px, y0, pz], [px, y1, pz], [qx, y1, qz], [qx, y0, qz])
    }
    for (let i = 1; i < sec.length - 1; i++) {
      stone.tri([sec[0][0], y0, sec[0][1]], [sec[i][0], y0, sec[i][1]], [sec[i + 1][0], y0, sec[i + 1][1]])
      stone.tri([sec[0][0], y1, sec[0][1]], [sec[i + 1][0], y1, sec[i + 1][1]], [sec[i][0], y1, sec[i][1]])
    }
  }
  const zE = zAt(7.3), zW = zAt(-5.2), zA = zAt(-11.0)
  prism([[-5.2, 0], [7.3, 0], [7.3, zE], [NAVE_X, RIDGE], [-5.2, zW]], NY0, 1.4)
  prism([[-11.0, 0], [7.3, 0], [7.3, zE], [NAVE_X, RIDGE], [-11.0, zA]], 1.4, 16.7)
  prism([[-5.2, 0], [7.3, 0], [7.3, zE], [NAVE_X, RIDGE], [-5.2, zW]], 16.7, NY1)
  const o = 0.5, up = 0.12
  const sl = (x: number) => zAt(x) + up
  slate.quad([7.3 + o, NY0, sl(7.3 + o)], [7.3 + o, NY1 + o, sl(7.3 + o)], [NAVE_X, NY1 + o, RIDGE + up], [NAVE_X, NY0, RIDGE + up])
  slate.quad([-11.0 - o, 16.7, sl(-11.0 - o)], [-11.0 - o, 1.0, sl(-11.0 - o)], [NAVE_X, 1.0, RIDGE + up], [NAVE_X, 16.7, RIDGE + up])
  slate.quad([-5.2 - o, NY1 + o, sl(-5.2 - o)], [-5.2 - o, 16.7, sl(-5.2 - o)], [NAVE_X, 16.7, RIDGE + up], [NAVE_X, NY1 + o, RIDGE + up])
  slate.quad([-5.2 - o, 1.4, sl(-5.2 - o)], [-5.2 - o, NY0, sl(-5.2 - o)], [NAVE_X, NY0, RIDGE + up], [NAVE_X, 1.4, RIDGE + up])
  // the north-west vestibule (lidar 34.6): a low hipped porch at the aisle's north end
  block(stone, null, rect(-10.9, 16.7, -5.2, 22.0), 0, h(34.6) - 2.4, 0)
  hipRoof(slate, -11.3, 16.4, -4.9, 22.4, h(34.6) - 2.6, h(34.6))

  // dormers on the catslide (three) and the east slope (two)
  const dormer = (x: number, y: number, west: boolean) => {
    const z = zAt(x) + up, w = 1.3, zr = z + 2.0, s = west ? -1 : 1
    const xf = x, xb = x - s * (zr - z) / SLOPE, xe = x - s * 0.9 / SLOPE, x1 = x - s * 1.0 / SLOPE
    if (west) {
      stone.quad([xf, y + w, z], [xf, y - w, z], [xf, y - w, z + 1.0], [xf, y + w, z + 1.0])
      stone.tri([xf, y + w, z + 1.0], [xf, y - w, z + 1.0], [xf, y, zr])
      stone.tri([xf, y - w, z], [x1, y - w, z + 1.0], [xf, y - w, z + 1.0])
      stone.tri([xf, y + w, z], [xf, y + w, z + 1.0], [x1, y + w, z + 1.0])
    } else {
      stone.quad([xf, y - w, z], [xf, y + w, z], [xf, y + w, z + 1.0], [xf, y - w, z + 1.0])
      stone.tri([xf, y - w, z + 1.0], [xf, y + w, z + 1.0], [xf, y, zr])
      stone.tri([xf, y - w, z], [xf, y - w, z + 1.0], [x1, y - w, z + 1.0])
      stone.tri([xf, y + w, z], [x1, y + w, z + 1.0], [xf, y + w, z + 1.0])
    }
    const A: V3 = [xf + s * 0.3, y - w - 0.25, z + 0.85], B: V3 = [xf + s * 0.3, y + w + 0.25, z + 0.85]
    const R0: V3 = [xf + s * 0.3, y, zr + 0.12], Rb: V3 = [xb, y, zr + 0.12], Ae: V3 = [xe, y - w - 0.25, z + 0.85], Be: V3 = [xe, y + w + 0.25, z + 0.85]
    if (west) { slate.quad(A, Ae, Rb, R0); slate.quad(B, R0, Rb, Be) } else { slate.quad(A, R0, Rb, Ae); slate.quad(B, Be, Rb, R0) }
    const fa: XY = west ? [xf, y + w] : [xf, y - w], fb: XY = west ? [xf, y - w] : [xf, y + w]
    lancet(win, fa, fb, 0.8, 1.8, z + 0.15, z + 0.9, 0.06)
  }
  for (const y of [3.6, 7.0]) dormer(-7.0, y, true)
  // the cross gable on the aisle near Georgia Street, with its great window (jm)
  gabled(-11.0, 9.5, -5.4, 16.5, zAt(-11.0), 10.0, true)
  great([-11.0, 16.5], [-11.0, 9.5], 3.5, 3.4, ground(13) + 1.2, zAt(-11.0) + 0.6)
  for (const y of [6.0, 12.5]) dormer(5.0, y, false)

  // ---- the transept, gabled across, and the chancel ----------------------------------
  const TE = 5.6
  gabled(-12.1, -10.0, 13.2, 1.4, TE, 13.2, true)
  gabled(-5.4, -25.1, 8.0, -10.0, 7.0, 14.6, false)
  // the lean-to by the chancel on Burrard
  block(stone, null, rect(-8.3, -19.0, -5.4, -10.0), 0, 5.4, 0)
  slate.quad([-8.7, -19.0, 5.0], [-8.7, -10.0, 5.0], [-5.4, -10.0, 7.2], [-5.4, -19.0, 7.2])

  // ---- the square tower at the north-east corner --------------------------------------
  const TW = rect(6.6, 16.9, 11.9, 22.1), TT = 13.5
  block(stone, null, TW, 0, TT - 1.0, 0)
  block(stone, slate, rect(6.4, 16.7, 12.1, 22.3), TT - 1.0, TT, 0.15)
  for (let i = 0; i < 4; i++) {
    const a = TW[i], b = TW[(i + 1) % 4]
    lancet(win, a, b, 1.9, 3.4, TT - 5.0, TT - 2.9) // the belfry openings
  }
  // its door to Georgia Street side (north face)
  lancet(door, [11.9, 22.1], [6.6, 22.1], 1.8, 3.5, ground(22.1), ground(22.1) + 2.4)

  // ---- windows ---------------------------------------------------------------------------
  // the Georgia gable's great window
  great([7.3, NY1], [-5.2, NY1], 6.8, 4.6, 3.2, 8.2)
  // the transept ends: Burrard (west) with the door and a triplet over it; Cathedral Place (east) a great window
  {
    const a: XY = [-12.1, 1.4], b: XY = [-12.1, -10.0], g = ground(-4.3)
    lancet(door, a, b, 4.8, 6.6, g, g + 2.4)
    for (const s of [4.5, 5.7, 6.9]) lancet(win, a, b, s - 0.45, s + 0.45, TE + 0.4, TE + 2.6 + (s === 5.7 ? 0.8 : 0))
    great([13.2, -10.0], [13.2, 1.4], 5.7, 3.6, ground(-4.3) + 1.6, TE + 0.4)
  }
  // the chancel's south window
  great([-5.4, -25.1], [8.0, -25.1], 6.7, 3.6, ground(-25.1) + 1.6, 7.4)
  // lancets in pairs along the aisle (Burrard) and the east wall
  for (let k = 0; k < 2; k++) {
    const y0 = 2.6 + k * 3.6, g = ground(y0)
    lancet(win, [-11.0, 16.7], [-11.0, 1.4], 16.7 - (y0 + 1.6), 16.7 - (y0 + 0.9), g + 1.0, Math.max(g + 1.6, zAt(-11.0) - 1.4))
    lancet(win, [-11.0, 16.7], [-11.0, 1.4], 16.7 - (y0 + 0.7), 16.7 - y0, g + 1.0, Math.max(g + 1.6, zAt(-11.0) - 1.4))
  }
  for (let k = 0; k < 4; k++) {
    const y0 = 2.2 + k * 3.6
    lancet(win, [7.3, 0.5], [7.3, 16.9], y0 - 0.5, y0 + 0.5, ground(y0) + 2.0, zAt(7.3) - 2.6)
  }
  for (const y of [-22.0, -17.5, -13.0]) {
    lancet(win, [8.0, -25.1], [8.0, -10.0], y + 25.1 - 0.6, y + 25.1 + 0.6, ground(y) + 1.6, 5.0)
    lancet(win, [-5.4, -10.0], [-5.4, -25.1], -10.0 - y - 0.6, -10.0 - y + 0.6, Math.max(ground(y) + 1.6, 5.6), 5.9)
  }

  const flood = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.45)
  return [
    { part: stone, material: { ...finish('ccc-sandstone', 0xaba393), floodlight: flood } as MaterialSpec },
    { part: slate, material: finish('ccc-slate', 0x6b7179) as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: trim, material: PALETTE.trim as MaterialSpec },
    { part: door, material: PALETTE.entrance as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Christ Church Cathedral', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-christ-church-cathedral.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
