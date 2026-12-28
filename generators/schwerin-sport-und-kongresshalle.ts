/**
 * Sport- und Kongresshalle, Schwerin (Wittenburger Straße 118): the GDR
 * sports and congress hall of 1958-62 by Hans Fröhlich (structure E.
 * Beckmann, F. Breuer, P. Peters), a listed monument, modernised in 2009
 * with its 1960s look kept. A great hall about 84 x 67 m under a shallow
 * cushion roof whose edges arch up from low corners to the middle of each
 * side. The north and south ends are walls of glass under the arched eave,
 * closed at each corner by a brick wedge, the end wall of the raked
 * stands. On the long east and west sides a band of clerestory glass runs
 * under the eave over the raked underside of the stands, which cantilevers
 * out over a glazed ground storey on leaning concrete struts, with a brick
 * stair block in the middle of each side. A low flat-roofed brick foyer
 * with white posts and window bands wraps the north front, the entrance
 * under a white canopy on nine posts in the middle; a long low wing runs
 * off it to the north-west, a low annex lines the south side and a wing
 * runs off it to the south-south-east.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-sport-und-kongresshalle.ts
 * Writes models/schwerin-sport-und-kongresshalle.glb (Low) and
 * models/schwerin-sport-und-kongresshalle.detail.glb (High).
 *
 * Frame: x east, y north, z up, metres, bearing 2.0 (the outline's long
 * west and east edges run at 182.0 / 2.0 deg). Origin = area centroid of
 * OSM way/27533636, 11.3928738 E, 53.6274274 N. y = 0 is the lowest map
 * terrain under the footprint (Mapterhorn, about 63.1 m; the site is flat
 * within 0.5 m, the forecourt at about +0.25). Elevation 0. Floors at 0.3.
 *
 * Sources
 * - OSM way/27533636 (outline) and the building:parts inside it:
 *   218539093 (entrance block), 218539097 (north foyer and north-west
 *   wing), 218539094 (south annex and south-south-east wing), 218539098
 *   (hall, roof:shape=dome), 218539104, 218539107, 218539112, 218539113,
 *   218539114 (strips of the hall). OSM's part heights (hall 14 m) are
 *   wrong; heights come from the DOM.
 * - © GeoBasis-DE/M-V: DOM1 1 m surface model (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs), DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dgm_wcs) and the 20 cm digital
 *   orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop). DOM heights
 *   map to model z by -6.95 m (DGM ground 63.3-63.5 against the map's 63.1).
 * - Published: de.wikipedia "Sport- und Kongresshalle (Schwerin)" (dates,
 *   architect, heritage status, 2009 modernisation).
 * - Photos (Wikimedia Commons):
 *   p1 "Sport- und Kongresshalle Schwerin.jpg", Sport- und Kongresshalle
 *      Schwerin, CC BY-SA 4.0 (2010, the north front square on, at dusk)
 *   p2 "Sport-Kongresshalle Schwerin.jpg", Niteshift, CC BY 2.5 (2007,
 *      north front from Wittenburger Straße)
 *   b0 "Bundesarchiv Bild 183-C0915-0004-001, Schwerin, Sport- und
 *      Kongresshalle.jpg", Ulrich Kohls, CC BY-SA 3.0 de (1962, north
 *      front from high up: roof, corner wedges, foyer)
 *   b1 "Bundesarchiv Bild 183-C0915-0004-002, Schwerin, Sport und
 *      Kongresshalle.jpg", Ulrich Kohls, CC BY-SA 3.0 de (1962, the east
 *      side from the north-east: clerestory, soffit, struts)
 *   b2 "Bundesarchiv Bild 183-C0915-0004-003, Schwerin, Sport- und
 *      Kongresshalle.jpg", Ulrich Kohls, CC BY-SA 3.0 de (1962, north front)
 *   b3 "Bundesarchiv Bild 183-B0903-0025-002, ... Stadion, Neustadt.jpg",
 *      Horst Sturm, CC BY-SA 3.0 de (1963, from the stadium, east)
 *   b4 "Bundesarchiv Bild 183-B0903-0025-005, ... Sport- und
 *      Kongresshalle.jpg", Horst Sturm, CC BY-SA 3.0 de (1963, east side)
 *   b5 "Bundesarchiv Bild 183-B0903-0025-001, ... Wohnblock.jpg", Horst
 *      Sturm, CC BY-SA 3.0 de (1963, from the north-west, high)
 *   b6 "Wohnhochhaus Schwerin 1963.jpg", Heinrich Handorf, CC BY-SA 4.0
 *      (1963, the east side close: stair block, struts, clerestory)
 *
 * Measured (DOM, model z): roof crown 22.05 at the middle; eave 19.25 at
 * the middle of the north and south edges, 18.55 at the middle of the
 * east and west edges, about 15.4 at the corners; roof edge x -41.0 to
 * 42.8, y -34.2 to 33.2. Foyer and annex roofs 4.05-4.3, entrance block
 * 5.5, canopy 5.15 (x -13 to 17, to y 49), south middle block 5.2.
 * Counted (p1): nine canopy posts. Estimated from the photos: the ground
 * storey under the stands 5.4 high, the clerestory from 10.6 to the eave,
 * the stands' underside 6.7 deep, the struts (8 a side, about 7.2 m
 * apart), the stair blocks, the glass mullion rhythm, the foyer window
 * bays.
 * Invented / plain: the south front repeats the north front's glass wall
 * and wedges, and the west side repeats the east side (no licensed photo
 * of either); the south annex, the south-south-east wing and the
 * north-west wing are plain brick with window bands (only the orthophoto
 * shows them); the east and west sides follow the 1962-63 photos, as no
 * licensed modern photo shows them (the hall is listed and its look was
 * kept in 2009).
 * Left out: the lettering on the canopy (not a famous sign), the
 * "Speerwerfer" statue and the lamps in the forecourt, rooftop vents.
 * Colours: brick 0xa96f5a (p1, p2, the batch's brick), white concrete
 * posts, canopy and fascia, warm grey translucent hall glazing 0xbcb5a7
 * with dark mullions (p2, b0), light grey hall roof and dark grey felt on
 * the low roofs and the mullions (orthophoto).
 * Night: the foyer windows, the entrance and the hall glazing glow (p1 at
 * dusk shows the hall lit from inside). No floodlighting.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { makeKit, writeModel, face, poly, offset, type XY, type Face } from './schwerin-staatstheater'

// ===== Plan and levels =======================================================
const CX = 0.9, CY = -0.5, HX = 41.9, HY = 33.7 // hall roof: centre and half sizes
const Z0 = 22.05, RA = 3.5, RB = 2.8, RC = 0.35 // roof surface z = Z0 - RA u^2 - RB v^2 - RC u^2 v^2
const FD = 1.6 // fascia depth at the eave (b0: a broad white band)
const WEDGE = 17 // corner wedges' width along the end walls (b0)
const NW = 32.2, SW = -33.2 // north / south glass walls (y)
const EO = 42.2, WO = -40.4 // east / west clerestory planes (x)
const EI = 35.5, WI = -33.7 // east / west ground-storey walls (x)
const LS = 5.4 // ground storey top under the stands (soffit inner edge)
const CL = 10.6 // clerestory bottom (soffit outer edge)
const GB = 5.6 // glass bottom on the end walls
const FL = 0.3 // floors
const FOY = 4.05, ANX = 4.2, ENT = 5.5, CAN0 = 4.45, CAN1 = 5.15, SMID = 5.2
const EX0 = -13, EX1 = 17 // entrance block and canopy (x)

const roofZ = (x: number, y: number) => {
  const u = (x - CX) / HX, v = (y - CY) / HY
  return Z0 - RA * u * u - RB * v * v - RC * u * u * v * v
}
/** Underside of the eave at a point on the roof edge. */
const fasciaD = (x: number, y: number) => {
  const u = Math.abs((x - CX) / HX), v = Math.abs((y - CY) / HY)
  return FD + 1.3 * Math.pow(Math.min(u, v), 6) // the corners turn down (b0, p2)
}
const eaveZ = (x: number, y: number) => roofZ(x, y) - fasciaD(x, y)
/** The corners draw out into pointed beaks (b0): roof points pushed out along the diagonal. */
const BEAK = 3.5
const beak = (x: number, y: number): XY => {
  const u = (x - CX) / HX, v = (y - CY) / HY, k = BEAK * Math.pow(Math.abs(u * v), 5)
  return [x + Math.sign(u) * k * 0.6, y + Math.sign(v) * k * 0.8]
}
/** Height of the stands' underside at distance t (0 inner .. 1 outer). */
const xy = (p: V3): XY => [p[0], p[1]]
const soffitZ = (t: number) => LS + (CL - 0.6 - LS) * t

export function buildHalle(detail: boolean) {
  const K = makeKit(detail)
  const brick = new Part(), trim = new Part(), roof = new Part(), glass = new Part(), win = new Part(), felt = new Part()

  // ===== Hall roof =============================================================
  {
    const nx = detail ? 30 : 14, ny = detail ? 24 : 12
    const x0 = CX - HX, x1 = CX + HX, y0 = CY - HY, y1 = CY + HY
    const P = (i: number, j: number): V3 => {
      const x = x0 + ((x1 - x0) * i) / nx, y = y0 + ((y1 - y0) * j) / ny
      const [bx, by] = beak(x, y)
      return [bx, by, roofZ(x, y)]
    }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1)
      poly(roof, [a, b, c], [0, 0, 1])
      poly(roof, [a, c, d], [0, 0, 1])
    }
    // the perimeter, counter-clockwise from the south-west corner
    const ring: XY[] = []
    for (let i = 0; i < nx; i++) ring.push([x0 + ((x1 - x0) * i) / nx, y0])
    for (let j = 0; j < ny; j++) ring.push([x1, y0 + ((y1 - y0) * j) / ny])
    for (let i = nx; i > 0; i--) ring.push([x0 + ((x1 - x0) * i) / nx, y1])
    for (let j = ny; j > 0; j--) ring.push([x0, y0 + ((y1 - y0) * j) / ny])
    // the walls' tops: the same points pulled in onto the wall rectangle
    const inner = (p: XY): XY => [Math.min(EO, Math.max(WO, p[0])), Math.min(NW, Math.max(SW, p[1]))]
    ring.forEach((a, k) => {
      const b = ring[(k + 1) % ring.length]
      const za = roofZ(a[0], a[1]), zb = roofZ(b[0], b[1]), da = fasciaD(a[0], a[1]), db = fasciaD(b[0], b[1])
      const ia = inner(a), ib = inner(b), A = beak(a[0], a[1]), B = beak(b[0], b[1])
      const out: V3 = [B[1] - A[1], A[0] - B[0], 0]
      // fascia
      poly(trim, [[A[0], A[1], za - da], [B[0], B[1], zb - db], [B[0], B[1], zb], [A[0], A[1], za]], out)
      // underside of the overhang, level across from the eave to the wall
      poly(trim, [[A[0], A[1], za - da], [ia[0], ia[1], za - da], [ib[0], ib[1], zb - db], [B[0], B[1], zb - db]], [0, 0, -1])
    })
  }

  // ===== End walls (north and south): glass between the brick wedges ===========
  /** One end wall; F runs along it facing out, s = 0 at the west plane WO. */
  const endWall = (north: boolean) => {
    const y = north ? NW : SW
    const F = north ? face([EO, y], [WO, y]) : face([WO, y], [EO, y])
    // s along F -> model x
    const xOf = (s: number) => (north ? EO - s : WO + s)
    const L = EO - WO
    // the wedges reach WEDGE in from the outer planes (b0: the stands' rake inside)
    const sA = WEDGE, sB = L - WEDGE
    const depth0 = sA, depth1 = L - sB // the two wedge widths (outer plane to inner plane)
    const topZ = (s: number) => eaveZ(xOf(s), north ? CY + HY : CY - HY) + 0.25 // into the roof slab
    // glass: bottom GB between the wedges, up the wedges' slopes to CL at the outer planes
    const bottom = (s: number) => {
      if (s < sA) return CL - (CL - GB) * (s / depth0)
      if (s > sB) return GB + (CL - GB) * ((s - sB) / depth1)
      return GB
    }
    const n = detail ? 40 : 16
    const cuts = new Set<number>([0, sA, sB, L])
    for (let i = 1; i < n; i++) cuts.add((L * i) / n)
    const ss = [...cuts].sort((a, b) => a - b)
    for (let i = 0; i < ss.length - 1; i++) {
      const s0 = ss[i], s1 = ss[i + 1]
      poly(glass, [F.P(s0, bottom(s0)), F.P(s1, bottom(s1)), F.P(s1, topZ(s1)), F.P(s0, topZ(s0))], F.N)
    }
    // brick under the glass between the wedges (shows above the foyer roof)
    K.fbox(brick, F, sA, sB, 0, GB, -0.4, 0, 'kb')
    // the beam the glass stands on
    K.fbox(trim, F, sA - 0.3, sB + 0.3, GB - 0.55, GB, 0, 0.16, 'k')
    // wedges: end walls of the stands, brick, a slab 0.3 thick
    for (const [s0, s1, rising] of [[0, sA, false], [sB, L, true]] as [number, number, boolean][]) {
      const lo = rising ? s0 : s1 // inner edge
      const hi = rising ? s1 : s0 // outer edge
      const front: V3[] = [F.P(lo, 0), F.P(hi, 0), F.P(hi, CL), F.P(lo, GB)]
      const back: V3[] = front.map((p: V3): V3 => [p[0] - F.N[0] * 0.3, p[1] - F.N[1] * 0.3, p[2]])
      poly(brick, front, F.N)
      poly(brick, back, [-F.N[0], -F.N[1], 0])
      // sloped top, under the glass's bottom edge
      poly(trim, [front[3], front[2], back[2], back[3]], [0, 0, 1])
      // the outer end, facing along the wall
      const outS: V3 = [F.t[0] * (rising ? 1 : -1), F.t[1] * (rising ? 1 : -1), 0]
      poly(brick, [front[1], back[1], back[2], front[2]], outS)
      // a white edge along the slope (the stands' profile)
      if (detail) {
        const e0 = F.P(lo, GB, 0.0), e1 = F.P(hi, CL, 0.0)
        const e0o: V3 = [e0[0] + F.N[0] * 0.12, e0[1] + F.N[1] * 0.12, e0[2]], e1o: V3 = [e1[0] + F.N[0] * 0.12, e1[1] + F.N[1] * 0.12, e1[2]]
        poly(trim, [e0o, e1o, [e1o[0], e1o[1], e1o[2] - 0.45], [e0o[0], e0o[1], e0o[2] - 0.45]], F.N)
        poly(trim, [e0, e1, e1o, e0o], [0, 0, 1])
      }
    }
    // mullions: bold posts (low), plus lighter mullions and a transom (detail)
    const major = 8
    for (let k = 0; k <= major; k++) {
      const s = sA + ((sB - sA) * k) / major
      const w = 0.42
      K.fbox(felt, F, s - w / 2, s + w / 2, GB, topZ(s) - 0.3, 0, 0.18, 'kb')
    }
    if (detail) {
      // slimmer mullions, three to a bay
      for (let k = 0; k < major; k++) for (let m = 1; m < 4; m++) {
        const s = sA + ((sB - sA) * (k + m / 4)) / major
        K.fbox(felt, F, s - 0.07, s + 0.07, GB, topZ(s) - 0.3, 0, 0.08, 'kb')
      }
      // the wedge-side glass, mullions at the same pitch
      const pitch = (sB - sA) / major / 4
      for (const [s0, s1] of [[0, sA], [sB, L]] as [number, number][]) {
        for (let s = s0 + pitch; s < s1 - 0.2; s += pitch) K.fbox(felt, F, s - 0.07, s + 0.07, bottom(s), topZ(s) - 0.3, 0, 0.08, 'kb')
      }
      // a transom at a third of the height (p1, p2)
      const tz = GB + 4.6
      for (let i = 0; i < ss.length - 1; i++) {
        const s0 = ss[i], s1 = ss[i + 1]
        if (bottom(s0) > tz - 0.1 || bottom(s1) > tz - 0.1) continue
        K.fbox(felt, F, s0, s1, tz - 0.1, tz + 0.1, 0, 0.1, 'kb')
      }
    }
  }
  endWall(true)
  endWall(false)

  // ===== Long sides (east and west) ============================================
  const longSide = (east: boolean) => {
    const xo = east ? EO : WO, xi = east ? EI : WI, sg = east ? 1 : -1
    // faces run along the side facing out
    const Fo = east ? face([xo, SW], [xo, NW]) : face([xo, NW], [xo, SW])
    const Fi = east ? face([xi, SW], [xi, NW]) : face([xi, NW], [xi, SW])
    const L = NW - SW
    const yOf = (s: number) => (east ? SW + s : NW - s)
    const topZ = (s: number) => eaveZ(east ? CX + HX : CX - HX, yOf(s)) + 0.25
    // clerestory glass
    const n = detail ? 24 : 10
    for (let i = 0; i < n; i++) {
      const s0 = (L * i) / n, s1 = (L * (i + 1)) / n
      poly(glass, [Fo.P(s0, CL), Fo.P(s1, CL), Fo.P(s1, topZ(s1)), Fo.P(s0, topZ(s0))], Fo.N)
    }
    // the white beam at its foot
    K.fbox(trim, Fo, 0, L, CL - 0.6, CL + 0.05, 0, 0.15, 'k')
    // clerestory posts
    const bays = 9
    for (let k = 1; k < bays; k++) {
      const s = (L * k) / bays
      K.fbox(trim, Fo, s - 0.22, s + 0.22, CL, topZ(s) - 0.3, 0, 0.16, 'kb')
    }
    if (detail) for (let k = 0; k < bays; k++) for (let m = 1; m < 4; m++) {
      const s = (L * (k + m / 4)) / bays
      K.fbox(trim, Fo, s - 0.07, s + 0.07, CL, topZ(s) - 0.3, 0, 0.08, 'kb')
    }
    // the stands' underside: a raked soffit from the clerestory's foot in to the ground storey
    {
      const a: V3 = [xo, SW, CL - 0.6], b: V3 = [xo, NW, CL - 0.6], c: V3 = [xi, NW, LS], d: V3 = [xi, SW, LS]
      poly(trim, [a, b, c, d], [sg * (CL - 0.6 - LS), 0, -Math.abs(xo - xi)])
    }
    // ground storey: brick with tall glazing between the struts, a white beam over it
    K.fbox(brick, Fi, 0, L, 0, LS, -0.4, 0, 'kbtlr')
    K.fbox(trim, Fi, 0, L, LS - 0.7, LS, 0, 0.14, 'klr')
    const mid = L / 2
    const blockW = 11.0 // b3, b6
    for (let k = 0; k < bays; k++) {
      const s0 = (L * k) / bays + 0.8, s1 = (L * (k + 1)) / bays - 0.8
      if (s1 > mid - blockW / 2 - 0.3 && s0 < mid + blockW / 2 + 0.3) continue
      K.pane(win, Fi, (s0 + s1) / 2, s1 - s0, FL + 0.6, LS - 0.9)
      if (detail) {
        const parts = 4
        for (let m = 1; m < parts; m++) {
          const s = s0 + ((s1 - s0) * m) / parts
          K.fbox(trim, Fi, s - 0.06, s + 0.06, FL + 0.6, LS - 0.9, 0, 0.1, 'kb')
        }
        K.fbox(trim, Fi, s0, s1, FL + 2.7, FL + 2.85, 0, 0.1, 'kb')
      }
    }
    // the stair block in the middle, brick, up under the soffit
    {
      const D = Math.abs(xo - xi), d = D - 0.15, ztop = soffitZ(d / D) - 0.1
      const sa = mid - blockW / 2, sb = mid + blockW / 2
      const out = Fi.N
      const Q = (s: number, dd: number, z: number) => Fi.P(s, z, dd)
      // front, ends, sloped top
      poly(brick, [Q(sa, d, 0), Q(sb, d, 0), Q(sb, d, ztop), Q(sa, d, ztop)], out)
      poly(brick, [Q(sa, 0, 0), Q(sa, d, 0), Q(sa, d, ztop), Q(sa, 0, LS - 0.1)], [-Fi.t[0], -Fi.t[1], 0])
      poly(brick, [Q(sb, d, 0), Q(sb, 0, 0), Q(sb, 0, LS - 0.1), Q(sb, d, ztop)], [Fi.t[0], Fi.t[1], 0])
      poly(brick, [Q(sa, 0, LS - 0.1), Q(sa, d, ztop), Q(sb, d, ztop), Q(sb, 0, LS - 0.1)], [out[0] * -0.5, out[1] * -0.5, 1])
      // the small windows in a grid either side of the strip (b3, b6)
      for (const side of [-1, 1]) {
        if (detail) {
          for (let col = 0; col < 3; col++) for (let row = 0; row < 5; row++) {
            const sc = blockW / 2 + side * (2.3 + col * 1.15)
            K.pane(win, face(xy(Q(sa, d, 0)), xy(Q(sb, d, 0))), sc, 0.8, FL + 0.9 + row * 1.6, FL + 1.9 + row * 1.6)
          }
        } else {
          K.pane(win, face(xy(Q(sa, d, 0)), xy(Q(sb, d, 0))), blockW / 2 + side * 3.45, 3.2, FL + 0.9, FL + 8.3)
        }
      }
      // the tall window strip and the door under it (b6)
      const Ff = face(xy(Q(sa, d, 0)), xy(Q(sb, d, 0)))
      const c = blockW / 2
      K.pane(win, Ff, c, 2.6, FL + 2.9, ztop - 0.6)
      K.pane(win, Ff, c, 2.6, FL, FL + 2.5)
      if (detail) {
        K.fbox(trim, Ff, c - 1.5, c - 1.3, FL, ztop - 0.45, 0, 0.12, 'kb')
        K.fbox(trim, Ff, c + 1.3, c + 1.5, FL, ztop - 0.45, 0, 0.12, 'kb')
        K.fbox(trim, Ff, c - 1.3, c + 1.3, FL + 2.5, FL + 2.9, 0, 0.12, 'kb')
        K.fbox(trim, Ff, c - 0.06, c + 0.06, FL + 2.9, ztop - 0.6, 0, 0.1, 'kb')
        // small windows on the block's ends
        for (const s of [sa, sb]) {
          const Fe = s === sa ? face(xy(Q(sa, d, 0)), xy(Q(sa, 0, 0))) : face(xy(Q(sb, 0, 0)), xy(Q(sb, d, 0)))
          for (let r = 0; r < 2; r++) K.pane(win, Fe, d * 0.55, 1.2, FL + 1.2 + r * 2.0, FL + 2.4 + r * 2.0)
        }
      }
    }
    // the struts: leaning concrete posts from the ground out to the clerestory's foot
    for (let k = 1; k < bays; k++) {
      const s = (L * k) / bays
      if (Math.abs(s - mid) < blockW / 2 + 0.5) continue
      const w = detail ? 0.5 : 0.6
      const b0 = Fi.P(s, 0, 1.4), t0 = Fo.P(s, CL - 0.6, -0.15)
      strut(trim, [b0[0], b0[1], 0], t0, w, Fi.t)
    }
  }
  /** A square post leaning in the plane across the wall, from foot to head. */
  function strut(part: Part, foot: V3, head: V3, w: number, along: XY) {
    const ax: V3 = [along[0] * w / 2, along[1] * w / 2, 0]
    const dir: V3 = [head[0] - foot[0], head[1] - foot[1], head[2] - foot[2]]
    const dl = Math.hypot(dir[0], dir[1], dir[2])
    // the other cross axis: perpendicular to dir and along
    const n: V3 = [dir[1] * ax[2] - dir[2] * ax[1], dir[2] * ax[0] - dir[0] * ax[2], dir[0] * ax[1] - dir[1] * ax[0]]
    const nl = Math.hypot(n[0], n[1], n[2])
    const bx: V3 = [(n[0] / nl) * w / 2, (n[1] / nl) * w / 2, (n[2] / nl) * w / 2]
    void dl
    const corner = (p: V3, sa: number, sb: number): V3 => [p[0] + ax[0] * sa + bx[0] * sb, p[1] + ax[1] * sa + bx[1] * sb, p[2] + ax[2] * sa + bx[2] * sb]
    const cf = (sa: number, sb: number): V3 => { const p = corner(foot, sa, sb); return [p[0], p[1], 0] }
    const sides: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    for (let i = 0; i < 4; i++) {
      const [a0, b0] = sides[i], [a1, b1] = sides[(i + 1) % 4]
      const out: V3 = [ax[0] * (a0 + a1) + bx[0] * (b0 + b1), ax[1] * (a0 + a1) + bx[1] * (b0 + b1), ax[2] * (a0 + a1) + bx[2] * (b0 + b1)]
      poly(part, [cf(a0, b0), cf(a1, b1), corner(head, a1, b1), corner(head, a0, b0)], out)
    }
  }
  longSide(true)
  longSide(false)

  // ===== Low wings =============================================================
  /** A low brick block: walls, a white fascia, a felt roof, and window bands on the listed edges. */
  /** A white roof edge: the fascia on the wall and a coping standing over the roof. */
  const fascia = (F: Face, z: number) => K.fbox(trim, F, 0, F.L, z - 0.55, z, 0, 0.12, 'kt')
  /** A coping round a counter-clockwise ring, mitred at the corners, standing over the roof. */
  const coping = (r: XY[], z: number) => {
    const A = offset(r, -0.3), B = offset(r, 0.12), h = z + (detail ? 0.3 : 0.15)
    r.forEach((_: XY, i: number) => {
      const j = (i + 1) % r.length
      poly(trim, [[B[i][0], B[i][1], z], [B[j][0], B[j][1], z], [B[j][0], B[j][1], h], [B[i][0], B[i][1], h]], [B[j][1] - B[i][1], B[i][0] - B[j][0], 0])
      poly(trim, [[A[j][0], A[j][1], z], [A[i][0], A[i][1], z], [A[i][0], A[i][1], h], [A[j][0], A[j][1], h]], [A[i][1] - A[j][1], A[j][0] - A[i][0], 0])
      poly(trim, [[A[i][0], A[i][1], h], [A[j][0], A[j][1], h], [B[j][0], B[j][1], h], [B[i][0], B[i][1], h]], [0, 0, 1])
      poly(trim, [[r[i][0], r[i][1], z], [r[j][0], r[j][1], z], [B[j][0], B[j][1], z], [B[i][0], B[i][1], z]], [0, 0, -1])
    })
  }
  const lowBlock = (r: XY[], z: number, opts: { bands?: number[]; posts?: boolean; skipWalls?: number[] } = {}) => {
    let A = 0
    r.forEach((p: XY, i: number) => { const q = r[(i + 1) % r.length]; A += p[0] * q[1] - q[0] * p[1] })
    if (A <= 0) throw new Error('lowBlock ring must be counter-clockwise')
    const skip = new Set(opts.skipWalls ?? []), bands = new Set(opts.bands ?? [])
    r.forEach((a: XY, i: number) => {
      if (skip.has(i)) return
      const b = r[(i + 1) % r.length]
      const F = face(a, b)
      poly(brick, [F.P(0, 0), F.P(F.L, 0), F.P(F.L, z), F.P(0, z)], F.N)
      fascia(F, z)
      if (bands.has(i) && F.L > 3.5) {
        const bay = 3.65, nb = Math.max(1, Math.round((F.L - 1.0) / bay)), bw = (F.L - 1.0) / nb
        for (let k = 0; k < nb; k++) {
          const s0 = 0.5 + k * bw
          K.pane(win, F, s0 + bw / 2, bw - (opts.posts ? 0.5 : 0.9), FL + 0.75, z - 0.85)
          if (opts.posts) K.fbox(trim, F, s0 - 0.18, s0 + 0.18, 0, z - 0.55, 0, 0.16, 'kb')
          if (detail && bw > 2.5) K.fbox(trim, F, s0 + bw / 2 - 0.06, s0 + bw / 2 + 0.06, FL + 0.75, z - 0.85, 0, 0.1, 'kb')
        }
        if (opts.posts) K.fbox(trim, F, F.L - 0.5 - 0.18, F.L - 0.5 + 0.18, 0, z - 0.55, 0, 0.16, 'kb')
      }
    })
    K.cap(felt, r, [], z, true)
    coping(r, z)
  }

  // north foyer, west half with the north-west wing (way 218539097)
  lowBlock([[EX0, NW], [EX0, 41.7], [-38.1, 41.7], [-48.9, 60.1], [-56.1, 73.3], [-66.2, 67.0], [-46.0, NW], [WO, NW]], FOY, { bands: [1, 2, 3, 4, 5], posts: true, skipWalls: [0, 7] })
  // north foyer, east half
  lowBlock([[EX1, NW], [EO, NW], [EO, 41.4], [EX1, 41.4]], FOY, { bands: [1, 2], posts: true, skipWalls: [0, 3] })
  // entrance block (way 218539093) and its canopy
  {
    const yb = 43.5
    lowBlock([[EX0, NW], [EX1, NW], [EX1, yb], [EX0, yb]], ENT, { skipWalls: [0, 2] })
    const F = face([EX1, yb], [EX0, yb])
    poly(brick, [F.P(0, CAN1), F.P(F.L, CAN1), F.P(F.L, ENT), F.P(0, ENT)], F.N)
    poly(brick, [F.P(0, 0), F.P(F.L, 0), F.P(F.L, CAN0), F.P(0, CAN0)], F.N)
    fascia(F, ENT)
    // glazed doors along the whole front under the canopy (p1)
    const nd = 8, dw = (F.L - 0.6) / nd
    for (let k = 0; k < nd; k++) {
      const s = 0.3 + dw * (k + 0.5)
      K.pane(win, F, s, dw - 0.35, FL, CAN0 - 0.5)
      if (detail) K.fbox(trim, F, s - 0.05, s + 0.05, FL, CAN0 - 0.5, 0, 0.1, 'kb')
    }
    // canopy slab and its nine posts
    const y0 = yb, y1 = 49.0
    K.box(trim, EX0 - 0.3, EX1 + 0.3, y0, y1, CAN0, CAN1, '')
    for (let k = 0; k < 9; k++) {
      const x = EX0 + 0.4 + ((EX1 - EX0 - 0.8) * k) / 8
      if (detail) K.cyl(trim, x, y1 - 0.45, 0.2, 0.2, 0, CAN0, 10)
      else K.box(trim, x - 0.2, x + 0.2, y1 - 0.65, y1 - 0.25, 0, CAN0, 'bt')
    }
  }
  // south annex west of the middle block (way 218539094)
  lowBlock([[WO, SW], [-40.1, -43.4], [EX0, -43.8], [EX0, SW]], ANX, { bands: [0, 1], skipWalls: [2, 3] })
  // the middle block on the south side
  lowBlock([[EX0, SW], [EX0, -46.0], [EX1, -46.0], [EX1, SW]], SMID, { bands: [1], skipWalls: [3] })
  // south annex east of the middle block, with the south-south-east wing
  lowBlock([[EX1, SW], [EX1, -44.2], [32.8, -44.4], [41.5, -77.8], [52.6, -73.5], [44.2, -44.2], [45.8, -44.1], [45.0, -39.2], [43.9, -33.9], [EO, SW]], ANX, { bands: [1, 2, 4, 6], skipWalls: [0, 9] })

  return { brick, trim, roof, glass, win, felt }
}

if (import.meta.main) {
  const BRICK = finish('brick', 0xa96f5a)
  const WHITE = finish('concrete-white', 0xf1ede6)
  const ROOF = finish('roof-pale', 0xc8cdd0)
  const GLASS = windowVariant(2, 0xbcb5a7) // warm grey translucent panels; glow softly at night
  const FELT = finish('felt-grey', 0x7c8186)
  for (const detail of [false, true]) {
    const m = buildHalle(detail)
    writeModel(`models/schwerin-sport-und-kongresshalle${detail ? '.detail' : ''}.glb`, 'schwerin-sport-und-kongresshalle', [
      { part: m.brick, material: BRICK },
      { part: m.trim, material: WHITE },
      { part: m.roof, material: ROOF },
      { part: m.glass, material: GLASS },
      { part: m.win, material: PALETTE.window },
      { part: m.felt, material: FELT },
    ])
  }
}
