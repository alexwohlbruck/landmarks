/**
 * Hotel Kabuki (opened 1968 as the Miyako Hotel), 1625 Post Street at
 * Laguna, San Francisco: the hotel of Minoru Yamasaki's Japan Center, with
 * its 14-level tower, the lounge and lobby along Post Street and the
 * four-storey wing on Laguna Street. Original procedural geometry, CC0-1.0.
 *   bun generators/sf-hotel-kabuki.ts
 *
 * Builds with the kit exported by generators/sf-japan-center-east.ts (merge
 * that first) and shares its site frame: plan numbers are in the site frame
 * (bearing 351.1°, origin -122.42876, 37.78524), converted from OSM; the
 * model's anchor is OSM way/1160773277's area centroid. Heights are lidar
 * heights above 43.77 m NAVD88 minus 7.8, the hotel's parking court off
 * Post Street; the finished model is then lifted 0.8 m so that y = 0 is the
 * floor of the sunken garden east of the tower (about 7.0), the lowest
 * ground the footprint touches. Laguna Street is 3 m above the court,
 * Geary 1-1.7 m; walls run down to the court or the garden floor and sink
 * into the higher ground.
 *
 * The split with Japan Center East follows OSM: the mall's outline
 * (way/399196198) includes the strip along Geary Boulevard up to the east
 * wing; the hotel's outline (way/1160773277) holds the tower, the lobby,
 * the Post Street lounge, the low block south of the tower and the Laguna
 * wing. The two touch along the strip's north wall and the wing's west wall
 * and do not overlap. The parking court between them (NAIP) is no building.
 *
 * Identity, each tied to a photo (credits below):
 *  1. The cream 14-level tower under a deep, overhanging flat roof slab
 *     carried on brackets, the hotel's "temple roof" (BrokenSphere's 2009
 *     photos; Highsmith 2012; Pi.1415926535's 2020 Geary view).
 *  2. Each face in five bays: three window bays of stacked balcony slabs,
 *     one per floor, the corner ones wrapping round the corner, and two
 *     solid panel bays between full-height pilasters (same photos).
 *  3. The 17.5 m screen box and the penthouse on the roof (lidar; OSM
 *     way/681442041 traces the box; Highsmith 2012).
 *  4. The low glazed lounge along Post Street with its red signs, the
 *     porte-cochère canopy on the court side and the black HOTEL KABUKI
 *     monolith with its red panel (BrokenSphere 2009, "Hotel Kabuki, SF 1").
 *  5. The four-storey Laguna wing, white with dark window bands between
 *     dark posts, behind a narrow garden slot east of the tower (lidar;
 *     NAIP; eng1ne 2007; donielle's 2008 "View down" from the tower).
 *
 * Evidence:
 *  - OSM way/1160773277 (Hotel Kabuki, building=yes), way/1411410563
 *    (building:part, 4 levels: the Laguna wing), way/681442041
 *    (building:part, 14 levels: the tower's roof box), way/148484478
 *    (building=roof, layer 2: the porte-cochère canopy).
 *  - USGS 3DEP lidar, CA_SanFrancisco_1_B23 (2023 flight), 0.5 m grid,
 *    above 43.77 m: tower roof slab 49.5 over u 1.0..30.3, v 10.6..38.9
 *    (29.3 x 28.3 m); the roof box's rim 53.2 over the OSM part's outline;
 *    the penthouse 54.9 over u 12..19, v 19..28; the Laguna wing 24.0-24.4;
 *    the lounge 11.8-15.7 (lower at its west end); the link to the wing
 *    14.4-17; the block south of the tower 11.3-11.8; the canopy 11.0-11.7.
 *    Ground: the parking court 7.8-8.0, Laguna Street
 *    10.4-11.0, Geary at the wing 8.8-9.5, Post Street 8.1-9.8 along the
 *    lounge; the garden slot east of the tower has almost no ground
 *    returns, one at 6.0, its rim 8.0.
 *  - USGS NAIP (0.2 m): the plan, the light roofs of the wing and the block
 *    south of the tower, the garden slot, the parked court.
 *  - Published: the Miyako Hotel opened with Japan Center in 1968 (Minoru
 *    Yamasaki, architect); renamed Hotel Kabuki in 2007 (Wikipedia, "Japan
 *    Center (San Francisco)"; Commons category "Hotel Kabuki").
 * Counted from the photos: 13 balcony slabs (floors 2-14) over the lobby,
 *    matching OSM's 14 levels; 4 pilasters and 5 bays on each face.
 * Estimated: the floor pitch, 2.75 m, and the 4.4 m lobby, from the lidar
 *    roof height and the slab count; the bay widths (4.6, 3.3, 6.6, 3.3,
 *    4.6 m) scaled from Highsmith 2012 and BrokenSphere's "SF 2"; the
 *    1.3 m window recess and the slabs' 0.9-1.0 m projection; the cap's
 *    0.95 m thickness; the monolith's 2.4 x 6.8 m; the wing's floor levels.
 * Invented where no photo shows it: the Laguna face and the court faces of
 *    the wing repeat the bands eng1ne's photo shows over the Geary end; the
 *    block south of the tower is plain glass and wall.
 *
 * Colour: 2012-2014 photos show orange walls in the window recesses; the
 *    2020 photo shows the tower all cream again, so it is cream here
 *    (palette stone, slabs and cap in trim). The back walls of the window
 *    bays and the roof slab's soffit are a warm grey (`kabuki-gravel`,
 *    #7f766b, also the gravel roofs in donielle's 2008 photo), so the
 *    balconies read as bands over shadow as in SF1; the glass is dark
 *    (`window-2`, #4b4e52). The lounge is dark glass in a charcoal frame;
 *    the signs red. The roof slab is 0.95 m thick with about 2.6 m of
 *    overhang (SF1 shows a thin, deep slab; the lidar gives its outline).
 *
 * Night: windows, the lobby and the lounge glow (`window-2`); the lounge
 *    signs and the monolith's panel are `neon-kabuki-red`.
 *
 * Photos (licences in the catalog references):
 *  - Hotel_Kabuki,_SF_1.JPG and Hotel_Kabuki,_SF_2.JPG, BrokenSphere,
 *    CC BY-SA 3.0 (2009)
 *  - Western_Addition_neighborhood,_San_Francisco,_California_LCCN2013630353,
 *    Carol M. Highsmith, public domain (2012)
 *  - Geary_Boulevard_east_of_Webster_Street,_December_2020.jpg,
 *    Pi.1415926535, CC BY-SA 4.0
 *  - Hotel_Kabuki,_Geary_Boulevard_(15165061076).jpg, Matthew Rutledge,
 *    CC BY 2.0 (2014)
 *  - San_Francisco_026_(491882046).jpg, eng1ne, CC BY 2.0 (2007)
 *  - View_down_(2608777689).jpg, donielle, CC BY-SA 2.0 (2008)
 * Look-only: none used.
 * Doubts: no photo shows the Laguna face or the block south of the tower;
 *    the monolith and the lounge signs are from 2009 and may have changed.
 * No commercial imagery, Street View or 3D tiles were used.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { type P2, SITE, GROUND, rect, chamfer, prism, box, band, panel, block, edgeLen, capPoly, ring, offset, writeModel } from './sf-japan-center-east'

const ID = 'sf-hotel-kabuki'
const O: P2 = [28.67, 17.38] // anchor (way/1160773277's centroid) in the site frame
const ANCHOR = { lng: -122.4284686, lat: 37.7854354 }
const BASE = 7.8 // the parking court; every height below is worked out from it
const Z = (h: number) => h - BASE
// The sunken Japanese garden east of the tower (donielle 2008) lies below the
// court: lidar has a single ground return there at 6.0 and the 2 m DEM about
// 7.0. Its walls run down to 7.0 and the finished model is lifted so that
// level is y = 0.
const GARDEN_FLOOR = Z(7.0)
const LIFT = -GARDEN_FLOOR
const M = (u: number, v: number): P2 => [u - O[0], v - O[1]]
const MP = (poly: P2[]) => poly.map(([u, v]) => M(u, v))

// Tower (site frame)
const TC: P2 = [15.8, 24.9]
const AX = 11.0, AY = 10.6 // half-widths at the panel/pilaster plane
const RECESS = 1.3 // window walls behind the panel plane
const FRONT = 0.9 // slab and pilaster fronts beyond the panel plane
const CORNER = 1.0 // corner slabs reach a little further
const CAP = { hx: 14.6, hy: 14.2, top: Z(49.5), t: 0.95 }
const LOBBY = 4.6 // model height of floor 2
const PITCH = 2.75
const FLOORS = 13 // floors 2-14
const SLAB = 0.5 // slab and balcony upstand together, as thick as the photos show
const ROOFBOX = { u0: 7.3, u1: 24.8, v0: 16.7, v1: 34.0, top: Z(53.2) }
const PENT = { u0: 12, u1: 19, v0: 19, v1: 28, top: Z(54.9) }

function build(D: boolean) {
  const S = new Part() // stone: tower and wing walls
  const T = new Part() // trim: slabs, pilasters, cap, brackets, canopy
  const G = new Part() // windows, lobby and lounge glazing
  const R = new Part() // gravel roofs, and the shadowed walls of the window recesses
  const C = new Part() // charcoal: lounge frame, monolith, wing posts
  const N = new Part() // red signs

  const tc = M(TC[0], TC[1])
  const L = (x: number, y: number): P2 => [tc[0] + x, tc[1] + y] // tower-local → model

  // ---------------------------------------------------------- the tower
  const rx = AX - RECESS, ry = AY - RECESS
  const b1x = 0.295 * AX, b2x = 0.59 * AX, b1y = 0.295 * AY, b2y = 0.59 * AY
  // Core outline, one quadrant at a time, counter-clockwise from the south-east.
  const quarter: P2[] = [
    [rx, -ry], [rx, -b2y], [AX, -b2y], [AX, -b1y], [rx, -b1y],
    [rx, b1y], [AX, b1y], [AX, b2y], [rx, b2y], [rx, ry],
    [b2x, ry], [b2x, AY], [b1x, AY], [b1x, ry], [-b1x, ry], [-b1x, AY], [-b2x, AY], [-b2x, ry], [-rx, ry],
    [-rx, b2y], [-AX, b2y], [-AX, b1y], [-rx, b1y], [-rx, -b1y], [-AX, -b1y], [-AX, -b2y], [-rx, -b2y], [-rx, -ry],
    [-b2x, -ry], [-b2x, -AY], [-b1x, -AY], [-b1x, -ry], [b1x, -ry], [b1x, -AY], [b2x, -AY], [b2x, -ry],
  ]
  const core = quarter.map(([x, y]) => L(x, y))
  const capZ0 = CAP.top - CAP.t
  prism(S, core, LOBBY, capZ0, null)

  // The four faces as (origin, along, out) in tower-local terms.
  type Face = { half: number; b1: number; b2: number; r: number; a: number; at: (t: number, w: number) => P2 }
  const faces: Face[] = [
    { half: AY, b1: b1y, b2: b2y, r: rx, a: AX, at: (t, w) => [w, t] }, // east, t north
    { half: AX, b1: b1x, b2: b2x, r: ry, a: AY, at: (t, w) => [-t, w] }, // north, t west
    { half: AY, b1: b1y, b2: b2y, r: rx, a: AX, at: (t, w) => [-w, -t] }, // west, t south
    { half: AX, b1: b1x, b2: b2x, r: ry, a: AY, at: (t, w) => [t, -w] }, // south, t east
  ]
  /** A box on a face: t0..t1 along it, w0..w1 out from the centre, z0..z1. */
  const faceBox = (p: Part, f: Face, t0: number, t1: number, w0: number, w1: number, z0: number, z1: number, under = false) => {
    const pts = [f.at(t0, w0), f.at(t1, w0), f.at(t1, w1), f.at(t0, w1)].map(([x, y]) => L(x, y))
    // make it counter-clockwise
    const area = pts.reduce((s, p, i) => s + p[0] * pts[(i + 1) % 4][1] - pts[(i + 1) % 4][0] * p[1], 0)
    prism(p, area > 0 ? pts : pts.reverse(), z0, z1, p, under ? p : null)
  }
  const facePanel = (p: Part, f: Face, t0: number, t1: number, w: number, z0: number, z1: number) => {
    const a = L(...f.at(t0, w)), b = L(...f.at(t1, w))
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }

  const floorZ = (k: number) => LOBBY + k * PITCH
  for (const f of faces) {
    const pw = 0.28 // pilaster half-width
    // pilasters, full height from the lobby roof to the cap
    for (const t of [-f.b2, -f.b1, f.b1, f.b2]) faceBox(T, f, t - pw, t + pw, f.a - 0.2, f.a + FRONT, LOBBY, capZ0)
    // the back walls of the three window bays: warm grey in the balconies' shadow (SF1 shows tan walls, dark windows)
    const rIn = f.half - RECESS
    for (const [t0, t1] of [[-rIn, -f.b2], [-f.b1, f.b1], [f.b2, rIn]]) facePanel(R, f, t0, t1, f.r + 0.02, LOBBY, capZ0)
    for (let k = 0; k < FLOORS; k++) {
      const z = floorZ(k)
      // centre bay slab and window
      faceBox(T, f, -f.b1 + pw, f.b1 - pw, f.r - 0.05, f.a + FRONT, z, z + SLAB, true)
      const wz0 = z + SLAB + 0.35, wz1 = z + SLAB + 1.9
      if (D) {
        // a pair of windows per bay, as the photos show
        facePanel(G, f, -f.b1 + 0.7, -0.25, f.r + 0.04, wz0, wz1)
        facePanel(G, f, 0.25, f.b1 - 0.7, f.r + 0.04, wz0, wz1)
      } else facePanel(G, f, -f.b1 + 0.7, f.b1 - 0.7, f.r + 0.04, wz0, wz1)
      // corner bay windows, on this face's side of each corner
      for (const sgn of [-1, 1]) {
        const t0 = sgn > 0 ? f.b2 + 0.8 : -(f.half - RECESS) + 0.5
        const t1 = sgn > 0 ? f.half - RECESS - 0.5 : -f.b2 - 0.8
        facePanel(G, f, t0, t1, f.r + 0.04, wz0, wz1)
      }
      // panel joints in the solid bays (detail)
      if (D) for (const sgn of [-1, 1]) {
        const t0 = sgn > 0 ? f.b1 + pw : -f.b2 + pw, t1 = sgn > 0 ? f.b2 - pw : -f.b1 - pw
        faceBox(T, f, t0, t1, f.a - 0.1, f.a + 0.05, z + 1.2, z + 1.3)
      }
    }
  }
  // corner slabs: L-shaped, wrapping each corner, one per floor
  for (let k = 0; k < FLOORS; k++) {
    const z = floorZ(k)
    for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
      const fx = AX + CORNER, fy = AY + CORNER, pw = 0.28
      let pts: P2[] = [[rx - 0.05, b2y + pw], [fx, b2y + pw], [fx, fy], [b2x + pw, fy], [b2x + pw, ry - 0.05], [rx - 0.05, ry - 0.05]]
      pts = pts.map(([x, y]) => [x * sx, y * sy] as P2)
      if (sx * sy < 0) pts.reverse()
      const poly = pts.map(([x, y]) => L(x, y))
      prism(T, poly, z, z + SLAB, T, T)
    }
  }
  // the roof slab: chamfered in plan, soffit drawn, a bevelled top edge
  const capPolyM = chamfer([L(-CAP.hx, -CAP.hy), L(CAP.hx, -CAP.hy), L(CAP.hx, CAP.hy), L(-CAP.hx, CAP.hy)], 0.5)
  prism(T, capPolyM, capZ0, CAP.top - 0.25, null, R) // the soffit in shadow, darker (SF1)
  T.loft([ring(capPolyM, CAP.top - 0.25), ring(offset(capPolyM, -0.25), CAP.top)])
  capPoly(R, offset(capPolyM, -0.25), CAP.top, true)
  // brackets under the slab at every pilaster: a tapered fin from the pilaster to the slab edge
  for (const f of faces) for (const t of [-f.b2, -f.b1, f.b1, f.b2]) {
    const capW = f === faces[0] || f === faces[2] ? CAP.hx : CAP.hy
    const w0 = f.a + FRONT, w1 = capW - 0.35, zt = capZ0, zb = capZ0 - 1.6
    const P = (tt: number, w: number, z: number): V3 => { const [x, y] = L(...f.at(tt, w)); return [x, y, z] }
    for (const [ta, tb] of [[t - 0.22, t + 0.22]]) {
      // two sides, the sloping underside, the front
      const sideA = [P(ta, w0, zb), P(ta, w1, zt - 0.5), P(ta, w1, zt), P(ta, w0, zt)]
      const sideB = [P(tb, w0, zb), P(tb, w0, zt), P(tb, w1, zt), P(tb, w1, zt - 0.5)]
      T.quad(sideA[0], sideA[1], sideA[2], sideA[3])
      T.quad(sideB[0], sideB[1], sideB[2], sideB[3])
      T.quad(P(ta, w0, zb), P(tb, w0, zb), P(tb, w1, zt - 0.5), P(ta, w1, zt - 0.5))
      T.quad(P(ta, w1, zt - 0.5), P(tb, w1, zt - 0.5), P(tb, w1, zt), P(ta, w1, zt))
    }
  }
  // Each face is the east face turned, so the brackets keep their winding.

  // roof box and penthouse, chimney
  const rb = MP(rect(ROOFBOX.u0, ROOFBOX.u1, ROOFBOX.v0, ROOFBOX.v1))
  prism(S, chamfer(rb, 0.3), CAP.top, ROOFBOX.top, R)
  band(T, chamfer(rb, 0.3), ROOFBOX.top - 0.5, ROOFBOX.top, 0.15, 0.08)
  const pb = MP(rect(PENT.u0, PENT.u1, PENT.v0, PENT.v1))
  prism(S, pb, ROOFBOX.top, PENT.top, R)
  { const [x, y] = M(18.0, 27.2); box(S, x - 0.5, x + 0.5, y - 0.5, y + 0.5, PENT.top, PENT.top + 1.4, C) }

  // ------------------------------------------------- lobby and lounge
  // Lobby storey under the tower: glass walls in a charcoal frame.
  const lobby = MP(rect(0.6, 30.3, 10.6, 36.3))
  prism(S, lobby, 0, LOBBY, R)
  band(C, lobby, LOBBY - 0.7, LOBBY, 0.12, 0.06)
  for (const [a, b, len] of lobby.map((a, i) => [a, lobby[(i + 1) % 4], edgeLen(a, lobby[(i + 1) % 4])] as [P2, P2, number])) {
    panel(G, a, b, 0.6, len - 0.6, 0.3, LOBBY - 0.9)
    if (D) for (let s = 3; s < len - 1; s += 3) block(C, a, b, s - 0.06, s + 0.06, 0.2, LOBBY - 0.7, 0, 0.08)
  }
  // The Post Street lounge: dark glass between a charcoal base and fascia.
  for (const [u0, u1, top] of [[2.5, 19.0, Z(13.6)], [19.0, 30.3, Z(14.8)]] as number[][]) {
    const lp = MP(rect(u0, u1, 36.3, 41.2))
    prism(C, lp, 0, top, R)
    band(C, lp, top - 0.9, top, 0.15, 0.08)
    const edgesL = lp.map((a, i) => [a, lp[(i + 1) % 4], edgeLen(a, lp[(i + 1) % 4])] as [P2, P2, number])
    for (const [i, [a, b, len]] of edgesL.entries()) {
      if (i === 0 || (i === 3 && u0 > 3) || (i === 1 && u1 < 30)) continue // the south side is the lobby; shared ends
      const g = Z(GROUND.post(u0 + 4)) - BASE * 0 // Post Street, ~0.4-1.6 here
      panel(G, a, b, 0.4, len - 0.4, Math.max(0.3, g + 0.4), top - 1.1)
      if (D) for (let s = 2.4; s < len - 0.5; s += 2.4) block(C, a, b, s - 0.05, s + 0.05, Math.max(0.3, g + 0.4), top - 1.0, 0, 0.07)
    }
  }
  // the lounge's red signs at its north-west corner (BrokenSphere 2009)
  {
    const lp = MP(rect(2.5, 19.0, 36.3, 41.2))
    const top = Z(13.6)
    // north face (edge 2→3 runs west), west face (edge 3→0 runs south)
    block(N, lp[2], lp[3], 12.4, 16.1, top - 2.3, top - 0.95, 0.15, 0.4)
    block(N, lp[3], lp[0], 0.3, 3.6, top - 2.3, top - 0.95, 0.15, 0.4)
  }
  // Link to the wing along Post Street.
  { const lk = MP(rect(30.3, 34.6, 28.3, 41.2)); prism(S, lk, 0, Z(15.8), R); band(C, lk, Z(15.8) - 0.8, Z(15.8), 0.12, 0.06) }
  // Low block south of the tower: glass to the court, plain wall elsewhere.
  {
    const lb = MP(rect(2.7, 13.5, 2.0, 10.6)) // meets the mall's north wall at v 2.0
    prism(S, lb, 0, Z(11.6), R)
    band(C, lb, Z(11.6) - 0.6, Z(11.6), 0.1, 0.05)
    panel(G, lb[3], lb[0], 0.5, edgeLen(lb[3], lb[0]) - 0.5, 0.3, Z(11.6) - 0.8)
  }

  // ------------------------------------------------- porte-cochère, sign
  {
    // way/148484478 runs out from the lobby's west wall at u 0.6 to u -6.3
    const cz1 = Z(11.7), cz0 = cz1 - 0.55
    const cp = MP(rect(-6.3, 0.6, 21.2, 27.8))
    prism(T, cp, cz0, cz1, R, T)
    band(C, cp, cz0, cz1, 0.06, 0.03)
    for (const [u, v] of [[-5.8, 21.7], [-5.8, 27.3]]) { const [x, y] = M(u, v); box(C, x - 0.18, x + 0.18, y - 0.18, y + 0.18, 0, cz0, null) }
  }
  {
    // the HOTEL KABUKI monolith in the court by the lobby's north-west corner
    const [x, y] = M(-1.2, 33.5)
    box(C, x - 0.3, x + 0.3, y - 1.2, y + 1.2, 0, 6.8, C)
    // red panel on both broad faces (west and east)
    const a: P2 = [x - 0.3, y + 1.2], b: P2 = [x - 0.3, y - 1.2] // west face, runs south
    panel(N, a, b, 0.15, 2.25, 2.6, 4.4, 0.03)
    const c: P2 = [x + 0.3, y - 1.2], d: P2 = [x + 0.3, y + 1.2] // east face, runs north
    panel(N, c, d, 0.15, 2.25, 2.6, 4.4, 0.03)
    if (D) {
      // the white logo square above the red panel
      panel(T, a, b, 0.6, 1.8, 4.9, 6.1, 0.03)
      panel(T, c, d, 0.6, 1.8, 4.9, 6.1, 0.03)
    }
  }

  // the walls round the sunken garden, from the court level down to its floor
  for (const [a, b] of [[[30.3, 5.3], [30.3, 28.3]], [[30.3, 28.3], [34.6, 28.3]], [[34.6, 28.3], [34.6, 5.3]], [[34.6, 5.3], [30.3, 5.3]]] as [P2, P2][]) {
    const [p, q] = [M(...a), M(...b)]
    S.quad([p[0], p[1], GARDEN_FLOOR], [q[0], q[1], GARDEN_FLOOR], [q[0], q[1], 0], [p[0], p[1], 0])
  }

  // ---------------------------------------------------- the Laguna wing
  {
    const wing = MP([[33.6, -17.6], [34.3, -17.6], [34.3, -18.4], [45.4, -18.4], [45.4, -16.9], [51.8, -16.9], [51.7, 40.2], [34.6, 40.3], [34.6, -10.5], [33.6, -10.5]])
    const top = Z(24.2)
    prism(S, wing, 0, top, R)
    band(T, wing, top - 0.7, top, 0.2, 0.08) // the white fascia (donielle 2008)
    // floors: four above Laguna Street (estimated), window bands on every street and garden face
    const lv = [Z(10.8), Z(14.2), Z(17.6), Z(21.0)]
    const faces: Array<[P2, P2, (s: number) => number]> = [
      [M(51.8, -16.9), M(51.7, 40.2), (s) => Z(GROUND.laguna(-16.9 + s))], // Laguna (east)
      [M(51.7, 40.2), M(34.6, 40.3), (s) => Z(GROUND.post(51.7 - s))], // Post (north)
      [M(34.3, -18.4), M(45.4, -18.4), (s) => Z(GROUND.geary(34.3 + s))], // Geary (south)
      [M(45.4, -16.9), M(51.8, -16.9), (s) => Z(GROUND.geary(45.4 + s))],
      // west: above the link, along the garden slot, over the parking court, above the mall's roof
      [M(34.6, 40.3), M(34.6, -10.5), (s) => { const v = 40.3 - s; return v > 28.3 ? Z(15.8) : v > 2.0 ? Z(GROUND.garden) : Z(13.7) }],
    ]
    for (const [a, b, gnd] of faces) {
      const len = edgeLen(a, b)
      const nb = Math.max(1, Math.round(len / 3.6)), bw = len / nb
      for (let i = 0; i < nb; i++) {
        const s0 = i * bw, s1 = s0 + bw, g = gnd((s0 + s1) / 2)
        // a ribbon per floor; four floors at 3.4 m read as bands, not stripes
        for (const z of lv) if (z + 0.9 > g + 0.3) panel(G, a, b, s0 + (D ? 0.15 : 0.25), s1 - (D ? 0.15 : 0.25), Math.max(z + 0.9, g + 0.3), z + 2.6)
        // the sill wall under the first ribbon, from below the street up (keeps the base on the ground)
        if (g > 0.5) block(S, a, b, s0 + 0.1, s1 - 0.1, g - 0.4, Math.max(lv[0] + 0.9, g + 0.3), 0, 0.06)
        if (i > 0) block(C, a, b, s0 - 0.1, s0 + 0.1, Math.max(0, g - 0.3), top - 0.6, 0, 0.1)
      }
      // white balcony fronts over each window ribbon in the detail model (donielle 2008)
      if (D) for (const z of lv.slice(1)) block(T, a, b, 0.2, len - 0.2, z + 0.5, z + 0.9, 0, 0.3, true)
    }
  }
  return { S, T, G, R, C, N }
}

async function write(D: boolean) {
  const { S, T, G, R, C, N } = build(D)
  for (const part of [S, T, G, R, C, N]) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT // glTF y is up
  await writeModel(ID, 'Hotel Kabuki', D, [
    { part: S, material: PALETTE.stone },
    { part: T, material: PALETTE.trim },
    { part: G, material: windowVariant(2, 0x4b4e52) }, // dark glass in shadow; glows at night
    { part: R, material: finish('kabuki-gravel', 0x7f766b) }, // gravel roofs (donielle 2008) and the recess walls
    { part: C, material: finish('jc-charcoal', 0x4a4f57) },
    { part: N, material: finish('neon-kabuki-red', 0xc8453a) },
  ], {
    license: 'CC0-1.0', bearing: SITE.bearing, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: PENT.top + 1.4 + LIFT,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    replaces: ['way/1160773277', 'way/1411410563', 'way/681442041', 'way/148484478'],
  })
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
