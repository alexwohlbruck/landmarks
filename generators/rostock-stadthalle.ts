/**
 * Stadthalle Rostock, Südring 90, Rostock: original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-stadthalle.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-stadthalle.glb, the low model;
 * - models/rostock-stadthalle.detail.glb: the curtain walls' mullions and
 *   transoms, the terraces' railings, the steps and handrails of the west
 *   stairs, more roof vents, plant on the foyer terrace, the doors and
 *   gates of the brick block, its signs as plain panels.
 *
 * Frame: x toward compass 116.6 degrees (across the hall), y toward compass
 * 26.6 (along it, toward the railway), z up, metres; placed with bearing 26.6:
 * the roof edges run at grid bearing 29 in the surface model, which is 26.6
 * true, the UTM 33 grid north lying 2.36 degrees west of true north here.
 * Anchor lng 12.125537, lat 54.077217, the centroid of OSM way/33774475.
 *
 * One building: the city's multi-purpose and congress hall of 1979 (the
 * "Sport- und Kongresshalle"), renovated in 2006 and enlarged in 2017/18,
 * all under one OSM outline and joined above ground: the big hall under a
 * broad, shallow double-gabled roof whose deep white edge is folded to a
 * point on the two short sides; its set-back glazed upper storey; the
 * glazed ground storey with a terrace and a coloured stripe band round it;
 * the 2018 foyer block across the north end; the low glazed foyer and plant
 * podium on the south; the brick block of Saal 2 with its white upper band
 * on the south; four stairs from the west terrace down to the plaza. The
 * brick storage building further south (OSM way/33774485) stands apart
 * across a yard and is not part of the model.
 *
 * Identity, in order: the huge low box under the white folded roof edge,
 * pointed on the short sides; the long glass upper walls under it; the
 * terrace and the blue-red-white stripe band of the ground storey; the
 * brick and white block of Saal 2; the west stairs.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/33774475 (outline,
 *    building=public, height 20.4, wikidata Q2327255) and its parts
 *    way/204430533 (ground storey, 7 m), 204430590 (Saal 2 block, 10 m),
 *    204430605 (the hall, hexagonal), 204430598 and 204430600 (the roof's
 *    two gables, 14-20 m), 583515752 (the north foyer block, 2 levels).
 *    The outline is turned about 3.6 degrees from the surface model and
 *    the orthophoto; the model follows those.
 *  - Surface model and bare earth, 1 m, © GeoBasis-DE/M-V 2024 (DOM1, WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs; DGM, WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): every height and the
 *    roof's plan, read in the model's frame (grid bearing 29, true 26.6, where the roof's
 *    long edges run straight). z = 0 is the north plaza, 16.6 m a.s.l.
 *    (the lowest ground under the outline; the ground under the hall's
 *    other sides is 2.0 m higher, the west plaza falling away from 2.0).
 *  - Orthophoto, © GeoBasis-DE/M-V 2024 (DOP 20 cm, WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan, the grey roofs,
 *    the north block's three plant housings, the south podium's skylights.
 *  - Photos (Wikimedia Commons, licences checked with the Commons API):
 *    Arne Müseler, "Rostock stadthalle.jpg", CC BY-SA 3.0 de,
 *      https://commons.wikimedia.org/wiki/File:Rostock_stadthalle.jpg
 *      (aerial from the south-south-west after the 2018 enlargement: the
 *      white folded roof edge, the glazed upper walls, the terrace, the
 *      west stairs, the south foyer podium, the brick-and-white Saal 2
 *      block with its stripe band);
 *    T.D.Rostock, "Stadthalle Rostock.JPG", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Stadthalle_Rostock.JPG
 *      (from the west plaza before 2017: the sloping roof edge, the
 *      set-back upper glazing, the ground storey with the blue, white and
 *      red stripe band and its terrace);
 *    Jürgen Sindermann, Bundesarchiv Bild 183-1982-0513-020 and
 *      183-U0223-0320, CC BY-SA 3.0 de,
 *      https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-1982-0513-020,_Rostock,_Sport-_und_Kongresshalle.jpg
 *      https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-U0223-0320,_Rostock,_Sport-_uns_Kongresshalle.jpg
 *      (1979 and 1982: the original form of the roof edge and the glazing).
 *  - Published: de.wikipedia.org/wiki/Stadthalle_Rostock (opened 1979;
 *    renovated 2006 with new facade colours; 2017/18 hall lengthened 5 m to
 *    the north, foyer enlarged by 2000 m2; Saal 1 12 m high).
 *
 * Heights (z over the north plaza):
 *  - measured (surface model): the hall roof's eaves 17.9 on the long
 *    sides, its two ridges 19.0 (20 m either side of the middle), the
 *    valley between them 17.4; the roof's plan, 74.6 m across, its short
 *    sides pointed 5.5 m out at the middle (the north point 38.5, the south
 *    one 45 m from the hall's middle); the ground storey's terrace and the
 *    north and south podium roofs 7.8-8.2; the north block's plant housings
 *    9.5; the Saal 2 block 11.7; the south plant block 10.9; the ground,
 *    0 on the north plaza, 2.0 round the hall's other sides;
 *  - from the photos: the roof edge 3.2 m deep on the long sides and 7.2 m
 *    at the short sides' points, leaning 0.8 m in; the upper glazing set
 *    back 3.5 m behind it; the ground storey's glass 4.4-7.0 over a white
 *    plinth, the stripe band 7.2-9.0 as the terrace's parapet; the Saal 2
 *    block brick to 4.6, then white, its stripe band 6.6-8.4; the west
 *    stairs' places from the surface model's readings, their feet 2.4.
 *
 * Doubts: no photo shows the east side or the 2018 north block's faces:
 * the east side is drawn like the west without the stairs, the north
 * block plain white with a glazed band; the hall's north upper wall is drawn
 * like the south one. The stripe band's colours are simplified to blue
 * panels on white. The roof's plant and vents are drawn from the
 * orthophoto as plain boxes. No night photo was used: the glazed walls
 * glow, nothing is floodlit.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { face } from './phl-independence-hall'
import { saveLods } from './rostock-rathaus'

type XY = [number, number]
type Layer = { part: Part; material: MaterialSpec }

// The surface model's frame sits 0.41 m south of the OSM centroid (the anchor).
const DY = 0.41
const T = (x: number, y: number, z: number): V3 => [x, y + DY, z]

// ------------------------------------------------------------------ dimensions (surface model)
const HX = 37.3 // half-width of the roof across the hall
const YS_C = -39.5, YS_T = -45 // south edge: corners and point
const YN_C = 33, YN_T = 38.5 // north edge: corners and point
const EAVE = 17.9, RIDGE = 19.0, VALLEY = 17.4, RX = 20 // ridges at x = ±RX
const FASCIA = 3.2, LEAN = 0.8 // roof edge depth, and how far its top leans in
const DROP = 4.0 // how much deeper the edge is at the short sides' points
const SET = 3.5 // the upper walls behind the roof edge
const TERR = 8.0 // the ground storey's terrace, and the podiums
const G = 2.0 // the ground round the hall (west, east, south)

/** The roof's height at x (it varies across the hall only). */
const roofZ = (x: number) => {
  const a = Math.abs(x)
  return a <= RX ? VALLEY + ((RIDGE - VALLEY) * a) / RX : RIDGE + ((EAVE - RIDGE) * (a - RX)) / (HX - RX)
}
/** The roof's south and north edges at x, `inset` metres inside. */
const ySouth = (x: number, inset = 0) => YS_T + ((YS_C - YS_T) * Math.abs(x)) / HX + inset
const yNorth = (x: number, inset = 0) => YN_T + ((YN_C - YN_T) * Math.abs(x)) / HX - inset

/** A quad (or polygon) facing n, in the surface model's frame. */
const quad = (p: Part, pts: V3[], n: V3) => face(p, pts.map(([x, y, z]) => T(x, y, z)), n)
/** An axis-aligned box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom = false) {
  quad(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  quad(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  quad(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  quad(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (top) quad(top, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (bottom) quad(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
}
/** A flat panel on the plane x = const (facing ±x) or y = const (facing ±y). */
function panelX(p: Part, x: number, sgn: number, y0: number, y1: number, z0: number, z1: number, out = 0.05) {
  quad(p, [[x + sgn * out, y0, z0], [x + sgn * out, y1, z0], [x + sgn * out, y1, z1], [x + sgn * out, y0, z1]], [sgn, 0, 0])
}
function panelY(p: Part, y: number, sgn: number, x0: number, x1: number, z0: number, z1: number, out = 0.05) {
  quad(p, [[x0, y + sgn * out, z0], [x1, y + sgn * out, z0], [x1, y + sgn * out, z1], [x0, y + sgn * out, z1]], [0, sgn, 0])
}
/** A panel on a sloping wall line a→b (outward normal n), between heights z0 and z1, from s0 to s1 (0..1 along it). */
function panelOn(p: Part, a: XY, b: XY, n: XY, s0: number, s1: number, z0: number, z1: number, out = 0.05) {
  const P = (s: number, z: number): V3 => [a[0] + (b[0] - a[0]) * s + n[0] * out, a[1] + (b[1] - a[1]) * s + n[1] * out, z]
  quad(p, [P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1)], [n[0], n[1], 0])
}
const unit = (v: XY): XY => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l] }

function build(detail: boolean): Layer[] {
  const white = new Part(), roof = new Part(), win = new Part(), brick = new Part(), blue = new Part(), concrete = new Part()

  // ---------------------------------------------------------------- the hall roof
  // the plan: a hexagon, pointed on the short sides
  const xs = [-HX, -RX, 0, RX, HX]
  {
    // the top: four planes, each sloping across x only
    for (let i = 0; i < 4; i++) {
      const x0 = xs[i], x1 = xs[i + 1], i0 = Math.sign(x0) * LEAN, i1 = Math.sign(x1) * LEAN
      const a = x0 - i0 * (Math.abs(x0) === HX ? 1 : 0), b = x1 - i1 * (Math.abs(x1) === HX ? 1 : 0)
      quad(roof, [[a, ySouth(x0, LEAN), roofZ(x0)], [b, ySouth(x1, LEAN), roofZ(x1)], [b, yNorth(x1, LEAN), roofZ(x1)], [a, yNorth(x0, LEAN), roofZ(x0)]], [0, 0, 1])
    }
    // the white edge: leaning in at the top, 2.5 m deep, its foot level all round
    // the edge's foot: level on the long sides, dropping toward each short side's point
    const foot = (x: number) => EAVE - FASCIA - DROP * (1 - Math.abs(x) / HX)
    const ring: [XY, XY, number][] = [] // [outer foot, inner top, top z]
    const pt = (x: number, y: number, inX: number, inY: number): [XY, XY, number] => [[x, y], [x + inX, y + inY], roofZ(x)]
    // counter-clockwise from above: south edge west → east, east side, north edge east → west, west side
    for (const x of xs) ring.push(pt(x, ySouth(x), -Math.sign(x) * (Math.abs(x) === HX ? LEAN : 0), LEAN))
    for (const x of [...xs].reverse()) ring.push(pt(x, yNorth(x), -Math.sign(x) * (Math.abs(x) === HX ? LEAN : 0), -LEAN))
    for (let i = 0; i < ring.length; i++) {
      const [fa, ta, za] = ring[i], [fb, tb, zb2] = ring[(i + 1) % ring.length]
      if (Math.hypot(fb[0] - fa[0], fb[1] - fa[1]) < 1e-6) continue
      const n = unit([fb[1] - fa[1], -(fb[0] - fa[0])])
      quad(white, [[fa[0], fa[1], foot(fa[0])], [fb[0], fb[1], foot(fb[0])], [tb[0], tb[1], zb2], [ta[0], ta[1], za]], [n[0], n[1], 0.3])
    }
    // the soffit, from the edge's foot back to the upper walls
    const inner = (x: number, y: number): XY => {
      // the same hexagon, SET metres inside
      if (Math.abs(x) === HX) return [x - Math.sign(x) * SET, y > 0 ? yNorth(x - Math.sign(x) * SET, SET) : ySouth(x - Math.sign(x) * SET, SET)]
      return [x, y > 0 ? yNorth(x, SET) : ySouth(x, SET)]
    }
    for (let i = 0; i < ring.length; i++) {
      const fa = ring[i][0], fb = ring[(i + 1) % ring.length][0]
      if (Math.hypot(fb[0] - fa[0], fb[1] - fa[1]) < 1e-6) continue
      const ia = inner(fa[0], fa[1]), ib = inner(fb[0], fb[1])
      quad(white, [[fa[0], fa[1], foot(fa[0])], [fb[0], fb[1], foot(fb[0])], [ib[0], ib[1], foot(ib[0])], [ia[0], ia[1], foot(ia[0])]], [0, 0, -1])
    }
  }

  // ---------------------------------------------------------------- the upper walls (under the roof)
  const zb = EAVE - FASCIA
  {
    const W = HX - SET
    const hex: XY[] = [[-W, ySouth(-W, SET)], [0, ySouth(0, SET)], [W, ySouth(W, SET)], [W, yNorth(W, SET)], [0, yNorth(0, SET)], [-W, yNorth(-W, SET)]]
    for (let i = 0; i < 6; i++) {
      const a = hex[i], b = hex[(i + 1) % 6], n = unit([b[1] - a[1], -(b[0] - a[0])])
      quad(white, [[a[0], a[1], TERR], [b[0], b[1], TERR], [b[0], b[1], zb], [a[0], a[1], zb]], [n[0], n[1], 0])
      // glazing: the long sides all glass; the short sides glass on their west half, white with a few windows on the east
      const long = i === 2 || i === 5
      const west = (i === 0) || (i === 4) // the west halves of the south and north sides
      if (long) {
        panelOn(win, a, b, n, 0.01, 0.99, TERR + 1.1, zb - 0.4)
        // mullions: bold pale lines every bay (low), every 1.5 m (detail)
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), bay = detail ? 1.6 : 7.4, mw = detail ? 0.08 : 0.25
        if (detail) for (let s = bay; s < L - 0.5; s += bay) panelOn(white, a, b, n, (s - mw) / L, (s + mw) / L, TERR + 1.1, zb - 0.4, 0.09)
        const tz = detail ? [TERR + 3.0, TERR + 5.2] : [TERR + 3.6]
        if (detail) for (const z of tz) panelOn(white, a, b, n, 0.01, 0.99, z - (detail ? 0.08 : 0.2), z + (detail ? 0.08 : 0.2), 0.09)
      } else if (west) {
        panelOn(win, a, b, n, 0.02, 0.98, TERR + 1.1, zb - 0.4)
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), bay = detail ? 1.6 : 6.2, mw = detail ? 0.08 : 0.25
        if (detail) for (let s = bay; s < L - 0.5; s += bay) panelOn(white, a, b, n, (s - mw) / L, (s + mw) / L, TERR + 1.1, zb - 0.4, 0.09)
      } else {
        // a row of four small windows (Müseler)
        for (let k = 0; k < 4; k++) panelOn(win, a, b, n, 0.12 + k * 0.17, 0.12 + k * 0.17 + 0.07, TERR + 3.2, TERR + 4.6)
      }
    }
    // the roof's own top over the walls is the roof part above; close the walls' top under the soffit (not seen)
    // the deck at the walls' foot, out to the roof's edge: it closes the gaps between the walls and the
    // podiums (south, north) through which the hall's inside showed
    const outer: XY[] = [[-HX, ySouth(-HX)], [0, ySouth(0)], [HX, ySouth(HX)], [HX, yNorth(HX)], [0, yNorth(0)], [-HX, yNorth(-HX)]]
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6
      quad(concrete, [[outer[i][0], outer[i][1], TERR], [outer[j][0], outer[j][1], TERR], [hex[j][0], hex[j][1], TERR], [hex[i][0], hex[i][1], TERR]], [0, 0, 1])
    }
  }

  // ---------------------------------------------------------------- the ground storey on the long sides, with its terrace
  for (const sgn of [-1, 1]) {
    const xo = sgn * HX, xi = sgn * (HX - SET)
    const y0 = ySouth(HX, 0), y1 = yNorth(HX, 0)
    // outer face: a white plinth (the plaza falls away to the west), glass, the stripe band as the terrace's parapet
    const PAR = TERR + 1.0
    quad(white, [[xo, y0, 0], [xo, y1, 0], [xo, y1, PAR], [xo, y0, PAR]], [sgn, 0, 0])
    quad(white, [[xo, y0, PAR], [xo - sgn * 0.3, y0, PAR], [xo - sgn * 0.3, y1, PAR], [xo, y1, PAR]], [0, 0, 1])
    quad(white, [[xo - sgn * 0.3, y0, TERR], [xo - sgn * 0.3, y1, TERR], [xo - sgn * 0.3, y1, PAR], [xo - sgn * 0.3, y0, PAR]], [-sgn, 0, 0])
    panelX(win, xo, sgn, y0 + 0.5, y1 - 0.5, G + 2.4, 7.0)
    panelX(blue, xo, sgn, y0 + 0.3, y1 - 0.3, 7.2, PAR - 0.1, 0.07)
    // white and pale panels in the blue, as the stripe band's pattern; the mullions and a transom
    for (let y = y0 + 2; y < y1 - 3; y += 9) panelX(white, xo, sgn, y, y + 3.5, 7.6, 8.3, 0.1)
    for (let y = y0 + 6.5; y < y1 - 3; y += 9) panelX(white, xo, sgn, y, y + 1.5, 7.35, 7.55, 0.1)
    if (detail) for (let y = y0 + 1.5; y < y1 - 1; y += 1.8) panelX(white, xo, sgn, y - (detail ? 0.06 : 0.15), y + (detail ? 0.06 : 0.15), G + 2.4, 7.0, 0.09)
    if (detail) panelX(white, xo, sgn, y0 + 0.5, y1 - 0.5, 6.1, 6.3, 0.09)
    // the storey's ends closed, under the terrace and the parapet's end: where they stand over the podiums
    // and past the foyer block the hall's inside showed through
    for (const [y, n] of [[y0, -1], [y1, 1]] as [number, number][]) {
      const xa = Math.min(xi, xo), xb = Math.max(xi, xo), pa = Math.min(xo, xo - sgn * 0.3), pb = Math.max(xo, xo - sgn * 0.3)
      quad(white, [[xa, y, 0], [xb, y, 0], [xb, y, TERR], [xa, y, TERR]], [0, n, 0])
      quad(white, [[pa, y, TERR], [pb, y, TERR], [pb, y, PAR], [pa, y, PAR]], [0, n, 0])
    }
    // the terrace between the parapet and the upper wall
    quad(concrete, [[xi, y0, TERR], [xo - sgn * 0.3, y0, TERR], [xo - sgn * 0.3, y1, TERR], [xi, y1, TERR]], [0, 0, 1])
    if (detail) {
      // a handrail on the parapet
      for (let y = y0 + 0.5; y < y1; y += 2.0) box(white, Math.min(xo - sgn * 0.2, xo - sgn * 0.1), Math.max(xo - sgn * 0.2, xo - sgn * 0.1), y - 0.04, y + 0.04, PAR, PAR + 0.5, null)
      box(white, Math.min(xo - sgn * 0.22, xo - sgn * 0.08), Math.max(xo - sgn * 0.22, xo - sgn * 0.08), y0, y1, PAR + 0.5, PAR + 0.6)
    }
  }

  // ---------------------------------------------------------------- the west stairs: four flights from the terrace to the plaza
  for (const yc of [22, 11, 0, -11]) {
    const w = 1.6, x0 = -HX, x1 = -HX - 11.0, z0 = TERR, z1 = G + 0.4
    // a solid flight: white side walls, concrete treads (a slope in the low model, steps in the detail)
    for (const s of [-1, 1]) {
      quad(white, [[x0, yc + s * w, 0], [x1, yc + s * w, 0], [x1, yc + s * w, z1], [x0, yc + s * w, z0 + 0.3]], [0, s, 0])
      // the side wall's inner face and top, where it stands over the flight
      const wi = w - 0.1
      quad(white, [[x0, yc + s * wi, z0 - 0.3], [x1, yc + s * wi, z1 - 0.3], [x1, yc + s * wi, z1], [x0, yc + s * wi, z0 + 0.3]], [0, -s, 0])
      quad(white, [[x0, yc + s * wi, z0 + 0.3], [x1, yc + s * wi, z1], [x1, yc + s * w, z1], [x0, yc + s * w, z0 + 0.3]], [0, 0, 1])
    }
    quad(white, [[x1, yc - w, 0], [x1, yc + w, 0], [x1, yc + w, z1], [x1, yc - w, z1]], [-1, 0, 0])
    if (!detail) quad(concrete, [[x0, yc - w + 0.1, z0], [x0, yc + w - 0.1, z0], [x1, yc + w - 0.1, z1], [x1, yc - w + 0.1, z1]], [-0.5, 0, 1])
    else {
      const n = 36
      for (let i = 0; i < n; i++) {
        const xa = x0 + ((x1 - x0) * i) / n, xb = x0 + ((x1 - x0) * (i + 1)) / n, za = z0 + ((z1 - z0) * i) / n, zb2 = z0 + ((z1 - z0) * (i + 1)) / n
        quad(concrete, [[xa, yc - w + 0.1, zb2], [xa, yc + w - 0.1, zb2], [xb, yc + w - 0.1, zb2], [xb, yc - w + 0.1, zb2]], [0, 0, 1])
        quad(concrete, [[xa, yc - w + 0.1, za], [xa, yc + w - 0.1, za], [xa, yc + w - 0.1, zb2], [xa, yc - w + 0.1, zb2]], [-1, 0, 0])
      }
      // the handrails along the side walls
      for (const s of [-1, 1]) for (const [d, k] of [[0.05, 1], [0.08, -1]]) quad(white, [[x0, yc + s * (w - d), z0 + 1.1], [x1, yc + s * (w - d), z1 + 1.1], [x1, yc + s * (w - d), z1 + 1.2], [x0, yc + s * (w - d), z0 + 1.2]], [0, s * k, 0]) // both faces
    }
  }

  // ---------------------------------------------------------------- the north foyer block (2018)
  {
    const x0 = -HX, x1 = 34.5, y0 = YN_C - 1, y1 = 68.5, z1 = 8.2
    box(white, x0, x1, y0, y1, 0, z1, roof)
    // a glazed band along its north and west faces (estimated)
    panelY(win, y1, 1, x0 + 1.5, x1 - 1.5, 1.2, 6.8)
    panelX(win, x0, -1, y0 + 5, y1 - 1.5, G + 0.5, 6.8)
    panelX(win, x1, 1, y0 + 5, y1 - 1.5, G + 0.5, 6.8)
    if (detail) for (let x = x0 + 4; x < x1 - 2; x += 2.5) panelY(white, y1, 1, x - (detail ? 0.07 : 0.18), x + (detail ? 0.07 : 0.18), 1.2, 6.8, 0.09)
    if (detail) panelY(white, y1, 1, x0 + 1.5, x1 - 1.5, 3.9, 4.2, 0.09)
    // a parapet round the roof and the three plant housings (orthophoto)
    for (const [hx0, hx1] of [[-33.5, -28.5], [2.5, 9.0], [25.5, 31.0]]) {
      box(concrete, hx0, hx1, 45, 59, z1, 9.6, white)
      if (detail) box(white, hx0 + 1.2, hx1 - 1.2, 48, 56, 9.6, 10.2)
    }
  }

  // ---------------------------------------------------------------- the south podium: foyers and plant, under terraces
  {
    const z1 = 7.8
    // west part (the glazed foyer, two storeys) and the strip between the hall and the brick block
    box(white, -HX, -18.5, -64, YS_C + 1, 0, z1, concrete)
    box(white, -18.5, HX, -55, YS_C + 1, 0, z1, concrete)
    box(white, 19, 36, -62, -55, 0, z1, concrete)
    // the glazed foyer's two bands of glass and white (Müseler)
    for (const [za, zb2] of [[G + 0.4, 4.6], [5.4, 7.2]]) {
      panelY(win, -64, -1, -HX + 1, -19.5, za, zb2)
      panelX(win, -HX, -1, -63, YS_C - 1, za, zb2)
    }
    panelY(win, -62, -1, 20, 35, G + 0.4, 6.6)
    // the plant block behind Saal 2
    box(white, 15, 27, -56, -43, z1, 10.9, roof)
    // skylights on the foyer terrace
    for (const [sx, sy] of [[-33, -50], [-28, -50], [-33, -56], [-28, -56], [-23, -53]]) box(white, sx - 1.2, sx + 1.2, sy - 1.2, sy + 1.2, z1, z1 + 0.6, win)
    if (detail) {
      // a railing round the foyer terrace
      for (const [y, n] of [[-63.8, -1], [-63.77, 1]]) quad(white, [[-HX + 0.2, y, z1 + 1.0], [-18.6, y, z1 + 1.0], [-18.6, y, z1 + 1.1], [-HX + 0.2, y, z1 + 1.1]], [0, n, 0]) // the rail, both faces
      for (let x = -HX + 0.5; x < -18.6; x += 2) box(white, x - 0.04, x + 0.04, -63.85, -63.75, z1, z1 + 1.0, null)
      for (const [ux, uy] of [[-8, -48], [2, -50], [30, -50]]) box(concrete, ux - 1.5, ux + 1.5, uy - 2, uy + 2, z1, z1 + 1.3, white)
    }
  }

  // ---------------------------------------------------------------- the Saal 2 block: brick below, white above, the stripe band
  {
    const x0 = -18.5, x1 = 19, y0 = -75, y1 = -55, zt = 11.7, zbk = 4.6
    box(brick, x0, x1, y0, y1, 0, zbk, null)
    box(white, x0, x1, y0, y1, zbk, zt, roof)
    // the west face is brick to the top (Müseler)
    panelX(brick, x0, -1, y0, y1, zbk, zt - 0.6, 0.03)
    // the stripe band and the signs on the south face
    panelY(blue, y0, -1, x0 + 0.6, x1 - 0.6, 6.6, 8.4, 0.05)
    if (detail) {
      for (let x = x0 + 1.5; x < x1 - 3; x += 6.5) panelY(white, y0, -1, x, x + 3.2, 7.0, 7.7, 0.08)
      panelY(win, y0, -1, x0 + 8, x0 + 15, 8.8, 10.6, 0.08) // the sign panels, plain
      panelY(win, y0, -1, x1 - 7.5, x1 - 2, 8.8, 10.8, 0.08)
      // gates and doors in the brick base
      for (const [gx, gw, gh] of [[-14, 1.2, 2.4], [-6, 1.2, 2.4], [3, 3.6, 3.6], [11, 1.2, 2.4]]) panelY(concrete, y0, -1, gx - gw / 2, gx + gw / 2, G, G + gh, 0.06)
    } else panelY(win, y0, -1, x0 + 8, x0 + 15, 8.8, 10.6, 0.08)
  }

  // ---------------------------------------------------------------- roof plant and vents (orthophoto)
  box(concrete, -13.5, -9.5, 10, 20, roofZ(-11.5), roofZ(-11.5) + 1.6, white)
  {
    for (const [vx, vy] of [[-19, 3], [-17, 6], [-22, 10], [5, -9], [7, -4], [-9, 30], [12, 28], [24, 14]]) {
      const z = roofZ(vx)
      box(white, vx - 0.6, vx + 0.6, vy - 0.6, vy + 0.6, z, z + 0.9)
    }
    box(concrete, -26, -20, 16, 20, roofZ(-23), roofZ(-23) + 1.4, white)
  }

  return [
    { part: white, material: finish('stadthalle-white', 0xeeede8) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: brick, material: finish('stadthalle-brick', 0xa65e45) },
    { part: blue, material: finish('stadthalle-blue', 0x55689a) },
    { part: concrete, material: finish('stadthalle-concrete', 0xbfbdb6) },
  ]
}

await saveLods('rostock-stadthalle', 'Stadthalle Rostock', build(false), build(true), {
  frame: 'x toward compass 116.6, y toward compass 26.6, z up; metres; bearing 26.6; origin on the ground at the anchor',
  anchor: [54.077217, 12.125537],
  bearing: 26.6,
})
