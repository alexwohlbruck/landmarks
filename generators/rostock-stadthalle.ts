/**
 * Stadthalle Rostock, Südring 90, Rostock: original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-stadthalle.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-stadthalle.glb, the low model;
 * - models/rostock-stadthalle.detail.glb: the curtain walls' closer mullions
 *   and transoms, the terrace's railings, the stairs' steps, the leaves and
 *   push bars of the north entrances, the StadtHalle sign with its red ring,
 *   the ticket office's sign, more plant and ducts on the roofs, the plant
 *   screens' coloured boards, the small windows of the brick block.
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
 * glazed ground storey with a white-edged terrace round it; the 2018 foyer
 * across the north end, its roof running 3.6 m out over the two main
 * entrances; the south foyer and plant podium; the brick block of Saal 2
 * with its white upper band and coloured stripes on the south; three stairs
 * on each long side and one at the ticket office, from the upper foyer's
 * doors down to the plaza. The
 * brick storage building further south (OSM way/33774485) stands apart
 * across a yard and is not part of the model.
 *
 * Identity, in order: the huge low box under the white folded roof edge,
 * pointed on the short sides; the long glass upper walls under it; the glass
 * north foyer under its flat projecting roof; the two white bands of the
 * ground storey; the brick and white block of Saal 2; the outside stairs.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/33774475 (outline,
 *    building=public, height 20.4, wikidata Q2327255) and its parts
 *    way/204430533 (ground storey, 7 m), 204430590 (Saal 2 block, 10 m),
 *    204430605 (the hall, hexagonal), 204430598 and 204430600 (the roof's
 *    two gables, 14-20 m), 583515752 (the north foyer block, 2 levels).
 *    Its entrance nodes place the two main doors in the north front (x 16.8
 *    and -22.7), the three doors on each long side and the ticket office's.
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
 *      roof edge, level between the ridges and rising to the corners; the
 *      upper walls, glass from the corners and white with four windows in
 *      the middle; the two white bands; the stairs with solid side walls;
 *      the podium; Saal 2 with its stripes; the north screens' boards);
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
 *  - Street photos by Panoramax contributor "!i!", CC BY-SA 4.0
 *    (https://api.panoramax.xyz/#focus=pic&pic=<id>):
 *    18 January 2023, the north foyer's west corner from close by: the glass
 *      from the paving to the overhang, its transoms, the white fascia, the
 *      sunk soffit between cross beams, no columns:
 *      ed737187-c457-4c1d-9219-b8a984ec7d67,
 *      e432a220-d7c1-4243-81fe-c42b4d55d22b,
 *      ab4be12d-ccb7-4330-bb12-5a6c044505b6,
 *      fa8f97b2-1901-4167-baa1-30f703ce6b84 (the long side too);
 *    ac05f20f-79d2-4417-b7cc-105203c53f2d, 18 January 2023 (the whole west side from the footbridge: fascia,
 *      glass, the white band starting 17 m south of the corner);
 *    989bded6-11c7-418a-861a-ed9b05b65563, 21 November 2022 (from the north-west: the StadtHalle sign and
 *      ring at the west end of the north fascia).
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
 *    The model is raised 1.0 m (LIFT) with its feet run down to y = 0,
 *    since the map sets y = 0 by the lowest ground round it, at the
 *    north-east corner;
 *  - orthophoto: the north front's glass line (y 66.4) and the overhang's
 *    edge (y 70), its beams, the plant housings and screens, ducts, cowls;
 *  - from the photos: the roof edge 3.2 m deep on the long sides, its foot
 *    at 11.2 between the ridges, leaning 0.8 m in; the upper glazing set
 *    back 3.5 m; the terrace's fascia 6.5-8.3, the glass under it to 4.35,
 *    the white band 2.95-4.35 (to 2.4 where the plaza stands higher), the
 *    foyer's bars every 5.3 m; the Saal 2 block brick to 4.6, then white,
 *    its stripes 6.5-8.4; the stairs, 3.2 m wide and 6.6 m long, from 4.35.
 *
 * Doubts: no open photo shows the north front square on. The entrances'
 * places are OSM's; their form (a dark frame 7.6 m wide and 3.1 m high,
 * eight glass leaves) is estimated. No photo shows the east side: it is
 * drawn like the west, its stairs confirmed by OSM's doors and the
 * orthophoto. The middle of the hall's north upper wall is drawn plain. The
 * window frames share the stripes' dark blue (six materials a model). Saal
 * 2's poster boards are plain. No night photo was used: the glazed walls
 * glow, nothing is floodlit.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { face } from './phl-independence-hall'
import { Pen, strokes, type Pt } from './lettering'
import { saveLods } from './rostock-rathaus'

type XY = [number, number]
type Layer = { part: Part; material: MaterialSpec }

// The surface model's frame sits 0.41 m south of the OSM centroid (the anchor).
const DY = 0.41
// The map stands y = 0 just under the lowest ground round the model, at the north-east corner; the north plaza, z = 0
// here, lies 1.0 m over that. Everything is raised by that much and the walls' feet run down to y = 0.
const LIFT = 1.0
const T = (x: number, y: number, z: number): V3 => [x, y + DY, z <= 0 ? 0 : z + LIFT]

// ------------------------------------------------------------------ dimensions (surface model)
const HX = 37.3 // half-width of the roof across the hall
const YS_C = -39.5, YS_T = -45 // south edge: corners and point
const YN_C = 33, YN_T = 38.5 // north edge: corners and point
const EAVE = 17.9, RIDGE = 19.0, VALLEY = 17.4, RX = 20 // ridges at x = ±RX
const FASCIA = 3.2, LEAN = 0.8 // roof edge depth on the long sides, and how far its top leans in
const FOOT_C = 11.2 // the edge's level foot between the ridges on the short sides (Müseler, by perspective)
const SET = 3.5 // the upper walls behind the roof edge
const TERR = 8.0 // the ground storey's terrace, and the podiums
const G = 2.0 // the ground round the hall (west, east, south); the north plaza is at 0

// The ground storey: one straight-sided block under the hall, from the south foyer to the 2018 foyer.
const WX = -36.6, EX = 36.9 // its long faces
const YSW = -63.5, YSE = -62 // its south faces, either side of Saal 2
const YG = 66.4 // the north foyer's glass front (OSM's entrances, the step in the DOP)
const YF = 70 // the front edge of the roof overhanging it
const PT = 8.3, PB = 6.5 // the white fascia: the terrace's parapet and the overhang's edge (DOM; Panoramax)
const BT = 4.35, BB = 2.95 // the white band between the storeys, and its lower edge along the foyer
const YBAND = 49 // the band starts here on the foyer's long sides
const YPLAZA = 24 // south of this the plaza stands at G, north of it at 0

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
const unit = (v: XY): XY => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l] }

/** A wall line a→b with its outward normal: slabs standing off it between heights, from s0 to s1 metres along it. */
type Line = { a: XY; u: XY; n: XY; L: number }
const line = (a: XY, b: XY): Line => { const u = unit([b[0] - a[0], b[1] - a[1]]); return { a, u, n: [u[1], -u[0]], L: Math.hypot(b[0] - a[0], b[1] - a[1]) } }
const lp = (l: Line, s: number, d: number, z: number): V3 => [l.a[0] + l.u[0] * s + l.n[0] * d, l.a[1] + l.u[1] * s + l.n[1] * d, z]
function sheet(p: Part, l: Line, s0: number, s1: number, z0: number, z1: number, d = 0) {
  quad(p, [lp(l, s0, d, z0), lp(l, s1, d, z0), lp(l, s1, d, z1), lp(l, s0, d, z1)], [l.n[0], l.n[1], 0])
}
function slab(p: Part, l: Line, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0, back = false) {
  sheet(p, l, s0, s1, z0, z1, d1)
  if (back) quad(p, [lp(l, s0, d0, z0), lp(l, s1, d0, z0), lp(l, s1, d0, z1), lp(l, s0, d0, z1)], [-l.n[0], -l.n[1], 0])
  for (const [z, k] of [[z0, -1], [z1, 1]]) quad(p, [lp(l, s0, d0, z), lp(l, s1, d0, z), lp(l, s1, d1, z), lp(l, s0, d1, z)], [0, 0, k])
  for (const [s, k] of [[s0, -1], [s1, 1]]) quad(p, [lp(l, s, d0, z0), lp(l, s, d1, z0), lp(l, s, d1, z1), lp(l, s, d0, z1)], [l.u[0] * k, l.u[1] * k, 0])
}
/** A round ventilator, eight-sided. */
function cowl(p: Part, x: number, y: number, r: number, z0: number, z1: number) {
  const at = (i: number, z: number): V3 => [x + r * Math.cos((i * Math.PI) / 4), y + r * Math.sin((i * Math.PI) / 4), z]
  for (let i = 0; i < 8; i++) { const m = ((i + 0.5) * Math.PI) / 4; quad(p, [at(i, z0), at(i + 1, z0), at(i + 1, z1), at(i, z1)], [Math.cos(m), Math.sin(m), 0]) }
  quad(p, Array.from({ length: 8 }, (_, i) => at(i, z1)), [0, 0, 1])
}

// The house sign's letters (Panoramax 989bded6): a bold sans, centre-lines in cap units, with advance widths.
const GL: Record<string, [number, (p: Pen) => void]> = {
  S: [0.56, (p) => p.moveTo([0.54, 0.84]).cubicTo([0.42, 1.06], [0.02, 1.02], [0.04, 0.75], 5).cubicTo([0.06, 0.52], [0.54, 0.5], [0.54, 0.25], 5).cubicTo([0.54, -0.04], [0.12, -0.06], [0, 0.16], 5)],
  H: [0.62, (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.62, 0]).lineTo([0.62, 1]); p.moveTo([0, 0.52]).lineTo([0.62, 0.52]) }],
  t: [0.32, (p) => { p.moveTo([0.12, 0.92]).lineTo([0.12, 0.16]).quadTo([0.13, 0], [0.32, 0.02], 3); p.moveTo([0, 0.68]).lineTo([0.31, 0.68]) }],
  a: [0.46, (p) => { p.moveTo([0.04, 0.6]).quadTo([0.22, 0.76], [0.38, 0.66], 3).quadTo([0.46, 0.6], [0.46, 0.45], 2).lineTo([0.46, 0]); p.moveTo([0.46, 0.4]).cubicTo([0.2, 0.42], [0, 0.36], [0.02, 0.18], 4).cubicTo([0.06, -0.06], [0.36, -0.04], [0.46, 0.18], 4) }],
  d: [0.5, (p) => { p.moveTo([0.5, 0]).lineTo([0.5, 1]); p.circle([0.25, 0.34], 0.25, 0.34, 10) }],
  l: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
  e: [0.5, (p) => p.moveTo([0.02, 0.36]).lineTo([0.5, 0.36]).cubicTo([0.5, 0.8], [0, 0.8], [0, 0.34], 6).cubicTo([0, -0.08], [0.36, -0.06], [0.48, 0.12], 5)],
}

function build(detail: boolean): Layer[] {
  const white = new Part(), roof = new Part(), win = new Part(), brick = new Part(), blue = new Part(), red = new Part()
  const frame = blue // the window frames and the stripe band share the one dark blue (six materials a model)
  const concrete = roof // the decks, stairs' treads and plant: the roofs' grey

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
    // the white edge, leaning in at the top; its foot: level on the long sides, dropping from the corners to the
    // ridges on the short sides and level again between them
    const foot = (x: number) => Math.abs(x) <= RX ? FOOT_C : FOOT_C + ((EAVE - FASCIA - FOOT_C) * (Math.abs(x) - RX)) / (HX - RX)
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
      // glazing (Müseler; Panoramax ac05f20f, 989bded6): the long sides all glass; the short sides glass from both
      // corners, white between, with four small windows on the south; a dark bar every few panes
      const long = i === 2 || i === 5, l = line(a, b), zg = TERR + 0.35, zt = zb - 0.05
      const glaze = (s0: number, s1: number) => {
        sheet(win, l, s0, s1, zg, zt, 0.06)
        const n = Math.max(1, Math.round((s1 - s0) / (detail ? 1.6 : 6.4))), w = detail ? 0.06 : 0.13
        for (let k = 0; k <= n; k++) { const s = Math.min(s1 - w, Math.max(s0 + w, s0 + ((s1 - s0) * k) / n)); slab(frame, l, s - w, s + w, zg, zt, 0.14, 0.0) }
        for (const z of detail ? [10.4, 12.6] : [11.5]) slab(frame, l, s0, s1, z - w, z + w, 0.13, 0.0)
      }
      if (long) glaze(0.15, l.L - 0.15)
      else {
        const south = i < 2, west = i === 0 || i === 4
        // from the corner to 15.6 m west of the middle, and to 13.8 m east of it
        const cut = (west ? 15.6 : 13.8) / W * l.L
        if (i === 0 || i === 3) glaze(0.15, l.L - cut)
        else glaze(cut, l.L - 0.15)
        if (south) for (const xc of [-8.1, -2.9, 2.3, 6.9]) if (xc < 0 === west) {
          const s = west ? ((xc + W) / W) * l.L : (xc / W) * l.L
          sheet(win, l, s - 1.6, s + 1.6, 9.0, 10.6, 0.06)
        }
      }
    }
  }

  // ---------------------------------------------------------------- the ground storey: foyers all round, under the terrace
  {
    // the terrace and the podiums' roofs, one deck; Saal 2 stands between its two south ends
    quad(concrete, [[WX, -55, TERR], [EX, -55, TERR], [EX, YF, TERR], [WX, YF, TERR]], [0, 0, 1])
    quad(concrete, [[WX, YSW, TERR], [-18.5, YSW, TERR], [-18.5, -55, TERR], [WX, -55, TERR]], [0, 0, 1])
    quad(concrete, [[19, YSE, TERR], [EX, YSE, TERR], [EX, -55, TERR], [19, -55, TERR]], [0, 0, 1])
    const W = line([WX, YG], [WX, YSW]), E = line([EX, YSE], [EX, YG]), SW = line([WX, YSW], [-18.57, YSW]), SE = line([19, YSE], [EX, YSE]), N = line([EX, YG], [WX, YG])
    // each wall: glass from its foot to the fascia, a dark foot, the white band and the dark bars standing off it
    // [line, where the low foyer glass runs (the side open to the north plaza), where the band runs]
    const walls: [Line, [number, number] | null, [number, number] | null][] = [
      [W, [0, YG - YPLAZA], [YG - YBAND, W.L]], [E, [E.L - (YG - YPLAZA), E.L], [0, E.L - (YG - YBAND)]],
      [SW, null, [0, SW.L]], [SE, null, [0, SE.L]], [N, [0, N.L], null],
    ]
    for (const [l, low, bnd] of walls) {
      sheet(win, l, 0, l.L, BT - 0.2, PB)
      const bar = (s: number, z0: number, z1: number) => { const w = detail ? 0.07 : 0.12; slab(frame, l, Math.max(0, s - w), Math.min(l.L, s + w), z0, z1, 0.12, 0) }
      if (low) {
        sheet(win, l, low[0], low[1], 0.35, BT - 0.2)
        sheet(frame, l, low[0], low[1], 0, 0.35)
      }
      // the walls standing on the higher plaza: a dark foot under the band
      const hi: [number, number] | null = !low ? [0, l.L] : low[0] > 0 ? [0, low[0]] : low[1] < l.L ? [low[1], l.L] : null
      if (hi) sheet(frame, l, hi[0], hi[1], 0, BT - 0.2)
      if (bnd) {
        // the band, deeper where the plaza stands higher
        const hb: [number, number] = hi ?? [0, 0], fb: [number, number] = low ? (low[0] > 0 ? [low[0], bnd[1]] : [bnd[0], low[1]]) : [0, 0]
        if (hb[1] > hb[0]) slab(white, l, hb[0], hb[1], G + 0.4, BT, 0.25, 0)
        if (fb[1] > fb[0]) slab(white, l, fb[0], fb[1], BB, BT, 0.25, 0)
      }
      // bars: every 5.3 m; transoms across the foyer's tall glass
      const n = Math.round(l.L / 5.3)
      for (let k = 0; k <= n; k++) {
        const s = (l.L * k) / n
        bar(s, BT, PB)
        if (low && s >= low[0] - 0.01 && s <= low[1] + 0.01) bar(s, 0.35, bnd && s >= bnd[0] && s <= bnd[1] ? BB : BT)
      }
      if (low) {
        const free: [number, number] = bnd ? (low[0] > 0 ? [bnd[1], l.L] : [0, bnd[0]]) : [0, l.L], w = detail ? 0.06 : 0.1
        for (const z of [BB, BT]) slab(frame, l, free[0], free[1], z - w, z + w, 0.1, 0)
      }
      if (detail && hi) for (let k = 0; k < n * 3; k++) if (k % 3) { const s = (l.L * k) / (n * 3); if (s > hi[0] && s < hi[1]) slab(frame, l, s - 0.05, s + 0.05, BT, PB, 0.1, 0) }
      // the fascia, the terrace's parapet (the north front's is the overhang's)
      if (l !== N) slab(white, l, 0, l.L, PB, PT, 0.25, -0.3, true)
    }

    // ------------------------------------------------ the north overhang: the roof runs 3.6 m out over the entrances
    // (Panoramax ed737187, e432a220: a white fascia on three sides, no columns; under it a sunk soffit between cross
    // beams; DOP: the beams' places)
    const x0 = WX - 0.25, x1 = EX + 0.25, RIM = 0.9, zs = 7.35, beams = [-23.7, -12.6, -0.9, 11.2, 23.1]
    for (const l of [line([x1, YF], [x0, YF])]) sheet(white, l, 0, l.L, PB, PT)
    sheet(white, line([x0, YF], [x0, YG]), 0, YF - YG, PB, PT)
    sheet(white, line([x1, YG], [x1, YF]), 0, YF - YG, PB, PT)
    // the rim's underside and inner faces, the sunk soffit, the beams
    const ix0 = x0 + RIM, ix1 = x1 - RIM, iy = YF - RIM
    quad(white, [[x0, iy, PB], [x1, iy, PB], [x1, YF, PB], [x0, YF, PB]], [0, 0, -1])
    quad(white, [[x0, YG, PB], [ix0, YG, PB], [ix0, iy, PB], [x0, iy, PB]], [0, 0, -1])
    quad(white, [[ix1, YG, PB], [x1, YG, PB], [x1, iy, PB], [ix1, iy, PB]], [0, 0, -1])
    quad(white, [[ix0, iy, PB], [ix1, iy, PB], [ix1, iy, zs], [ix0, iy, zs]], [0, -1, 0])
    quad(white, [[ix0, YG, PB], [ix0, iy, PB], [ix0, iy, zs], [ix0, YG, zs]], [1, 0, 0])
    quad(white, [[ix1, YG, PB], [ix1, iy, PB], [ix1, iy, zs], [ix1, YG, zs]], [-1, 0, 0])
    quad(white, [[ix0, YG, PB], [ix1, YG, PB], [ix1, YG, zs], [ix0, YG, zs]], [0, 1, 0]) // over the glass
    quad(roof, [[ix0, YG, zs], [ix1, YG, zs], [ix1, iy, zs], [ix0, iy, zs]], [0, 0, -1])
    for (const x of beams) {
      for (const k of [-1, 1]) quad(white, [[x + k * 0.3, YG, PB + 0.2], [x + k * 0.3, iy, PB + 0.2], [x + k * 0.3, iy, zs], [x + k * 0.3, YG, zs]], [k, 0, 0])
      quad(white, [[x - 0.3, YG, PB + 0.2], [x + 0.3, YG, PB + 0.2], [x + 0.3, iy, PB + 0.2], [x - 0.3, iy, PB + 0.2]], [0, 0, -1])
    }
    // its top: a white kerb round the edge and a strip over the glass line and over each beam
    box(white, x0, x1, YF - 0.5, YF, TERR - 0.1, PT)
    for (const x of [x0, x1 - 0.55]) box(white, x, x + 0.55, YG, YF - 0.5, TERR - 0.1, PT)
    box(white, x0 + 0.55, x1 - 0.55, YG - 0.2, YG + 0.2, TERR - 0.1, PT - 0.05)
    for (const x of beams) box(white, x - 0.3, x + 0.3, YG + 0.2, YF - 0.5, TERR - 0.1, PT - 0.05)

    // ------------------------------------------------ the two main entrances under it (their places: OSM; their form: estimated)
    for (const xc of [16.8, -22.7]) {
      const s = EX - xc, hw = 3.6, zd = 2.75
      slab(frame, N, s - hw - 0.2, s - hw, 0, zd + 0.35, 0.4, 0)
      slab(frame, N, s + hw, s + hw + 0.2, 0, zd + 0.35, 0.4, 0)
      slab(frame, N, s - hw, s + hw, zd, zd + 0.35, 0.4, 0)
      sheet(win, N, s - hw, s + hw, 0.05, zd, 0.2)
      const n = detail ? 8 : 4
      for (let k = 1; k < n; k++) { const u = s - hw + (2 * hw * k) / n, w = k % 2 && detail ? 0.04 : 0.08; slab(frame, N, u - w, u + w, 0.05, zd, 0.3, 0.2) }
      // a push bar across each leaf
      if (detail) for (let k = 0; k < n; k++) { const u = s - hw + (2 * hw * (k + 0.5)) / n; slab(white, N, u - 0.28, u + 0.28, 1.02, 1.1, 0.28, 0.2) }
    }
    if (detail) {
      // the house sign at the fascia's west end, dark letters and the red ring (Panoramax 989bded6)
      const cap = 0.74, st = 0.17, word = 'StadtHalle'
      const place = (x: number) => (u: number, v: number, w: number): V3 => T(x - u * cap, YF + w * cap, 7.02 + v * cap)
      let x = -27.6
      for (const ch of word) { const pen = new Pen(); GL[ch][1](pen); strokes(blue, pen.paths as Pt[][], { width: st, depth: 0.1, place: place(x) }); x -= (GL[ch][0] + st + 0.09) * cap }
      const ring = new Pen(); ring.circle([0.5, 0.5], 0.42, 0.42, 16)
      strokes(red, ring.paths as Pt[][], { width: 0.24, depth: 0.1, place: place(x) })
      const dot = new Pen(); dot.circle([0.02, 0.02], 0.09, 0.09, 8)
      strokes(red, dot.paths as Pt[][], { width: 0.16, depth: 0.1, place: place(x) })
      // the ticket office's sign by the south-west stair
      slab(blue, W, YG + 39.0, YG + 43.0, 7.0, 7.7, 0.33, 0.25)
      // the dark railings on the parapets
      const rail = (l: Line, s0: number, s1: number) => {
        const n = Math.round((s1 - s0) / 3)
        slab(frame, l, s0, s1, 9.05, 9.15, 0.0, -0.08, true)
        for (let k = 0; k <= n; k++) { const s = s0 + ((s1 - s0) * k) / n; slab(frame, l, s - 0.04, s + 0.04, PT, 9.05, 0.0, -0.08, true) }
      }
      rail(W, 4, W.L); rail(E, 0, E.L - 4); rail(SW, 0, SW.L - 0.4); rail(SE, 0.4, SE.L)
    }

    // ------------------------------------------------ the plant on the foyer's roof (DOP, DOM): three housings behind screens
    for (const [a0, a1, b0, b1] of [[-32.7, -27.3, 44.5, 57], [3.7, 9.1, 46.7, 59.3], [27.4, 32.7, 45.3, 57.7]]) {
      box(white, a0, a1, b0, b1, TERR, 9.6)
      if (detail) { box(roof, a0 + 0.8, a1 - 0.8, b1, b1 + 2.4, TERR, 9.2); box(roof, a0 + 0.8, a1 - 0.8, b0 + 1.2, b0 + 2.2, 9.6, 9.9) }
    }
    if (detail) {
      box(roof, -10.5, -1.2, 49.6, 51.4, TERR, 9.5); box(roof, -11, -5, 41.6, 43, TERR, 9.2); box(roof, -1, 5, 42.8, 44.2, TERR, 9.3)
      box(roof, 19.4, 21.8, 44, 46.6, TERR, 10.8) // the stair head
      for (const x of [-35.0, 33.5]) box(roof, x, x + 1, 39.5, 48, TERR, 8.9)
    }
    const screens: [number, number, number, number][] = [
      [-33.2, -23.8, 61.9, 62.2], [-24.1, -23.8, 38.0, 61.9], [-33.5, -23.8, 37.7, 38.0],
      [0, 12.1, 61.9, 62.2], [11.8, 12.1, 39, 61.9], [0, 0.3, 56.4, 61.9], [-12.2, 0.3, 56.1, 56.4], [-12.2, -11.9, 39, 56.1],
      [23.8, 33.4, 62.1, 62.4], [23.8, 24.1, 38.1, 62.1], [23.8, 34.5, 37.8, 38.1],
    ]
    for (const [a0, a1, b0, b1] of screens) box(roof, a0, a1, b0, b1, TERR, 9.3)
    // the coloured boards on the screens' inner side (Müseler)
    if (detail) for (const xa of [-32.8, 0.8, 24.6]) { panelY(red, xa < 20 ? 61.9 : 62.1, -1, xa, xa + 3.4, 8.2, 9.2, 0.06); panelY(blue, xa < 20 ? 61.9 : 62.1, -1, xa + 3.6, xa + 8, 8.2, 9.2, 0.06) }

    // ------------------------------------------------ the south podium's roof: plant, rooflights
    box(white, 15, 27, -56, -43, TERR, 10.9, roof)
    for (const [sx, sy] of [[-27.5, -45.6], [-24.7, -45.6], [-27.2, -51.5], [-24.5, -51.5], [-19.8, -52.0]]) box(white, sx - 0.9, sx + 0.9, sy - 0.7, sy + 0.7, TERR, TERR + 0.6)
    if (detail) for (const [ux, uy] of [[2, -47], [6, -47], [9.5, -47], [31, -59]]) box(roof, ux - 1.2, ux + 1.2, uy - 0.9, uy + 0.9, TERR, TERR + 1.0)
  }

  // ---------------------------------------------------------------- the outside stairs: three on each long side, one at the ticket office
  // (Müseler; OSM's entrances; DOP and DOM: 6.6 m long, from the upper foyer's floor at 4.35 down to the plaza)
  for (const [sg, yc, w] of [[-1, 13.5, 1.6], [-1, 1.2, 1.6], [-1, -11.2, 1.6], [-1, -41.6, 1.8], [1, 13.8, 1.6], [1, 1.8, 1.6], [1, -10.2, 1.6]]) {
    const X = (d: number) => (sg < 0 ? WX - d : EX + d), zl = BT
    // the side walls' outline: [distance from the wall, foot, top], a level landing and a flight
    const prof: [number, number, number][] = [[0.25, zl - 0.5, zl + 1], [1.9, zl - 0.5, zl + 1], [5.3, G + 0.1, zl + 1 - 1.7], [6.6, G + 0.1, G + 1], [6.9, G + 0.1, G + 1]]
    const strip = (p: Part, ya: number, yb: number, zi: 0 | 1 | 2, from: number, to: number, n: V3) => {
      for (let i = from; i < to; i++) { const [d0, f0, t0] = prof[i], [d1, f1, t1] = prof[i + 1], za = zi === 1 ? f0 : t0, zc = zi === 1 ? f1 : t1; quad(p, [[X(d0), ya, za], [X(d1), ya, zc], [X(d1), yb, zc], [X(d0), yb, za]], n) }
    }
    for (const k of [-1, 1]) {
      const yo = yc + k * w, yi = yc + k * (w - 0.25)
      // (the inner faces reach 0.1 m under the lowest steps)
      for (const [y, m] of [[yo, k], [yi, -k]]) for (let i = 0; i < 4; i++) {
        const [d0, f0, t0] = prof[i], [d1, f1, t1] = prof[i + 1], low = (i: number) => (y === yi && i > 2 ? 0.2 : 0)
        quad(white, [[X(d0), y, f0 - low(i)], [X(d1), y, f1 - low(i + 1)], [X(d1), y, t1], [X(d0), y, t0]], [0, m, 0])
      }
      strip(white, yi, yo, 2, 0, 4, [0, 0, 1])
      quad(white, [[X(6.9), yi, 0], [X(6.9), yo, 0], [X(6.9), yo, G + 1], [X(6.9), yi, G + 1]], [sg, 0, 0])
    }
    strip(white, yc - w, yc + w, 1, 0, 2, [0, 0, -1]) // the underside
    quad(white, [[X(5.3), yc - w, 0], [X(5.3), yc + w, 0], [X(5.3), yc + w, G + 0.1], [X(5.3), yc - w, G + 0.1]], [-sg, 0, 0])
    for (const k of [-1, 1]) quad(white, [[X(5.3), yc + k * w, 0], [X(6.9), yc + k * w, 0], [X(6.9), yc + k * w, G + 0.1], [X(5.3), yc + k * w, G + 0.1]], [0, k, 0])
    const wi = w - 0.25
    quad(roof, [[X(0.25), yc - wi, zl], [X(1.9), yc - wi, zl], [X(1.9), yc + wi, zl], [X(0.25), yc + wi, zl]], [0, 0, 1])
    if (!detail) quad(roof, [[X(1.9), yc - wi, zl], [X(6.6), yc - wi, G], [X(6.6), yc + wi, G], [X(1.9), yc + wi, zl]], [sg * 0.5, 0, 1])
    else for (let i = 0, n = 14; i < n; i++) {
      const da = 1.9 + (4.7 * i) / n, db = 1.9 + (4.7 * (i + 1)) / n, za = zl - ((zl - G) * i) / n, zc = zl - ((zl - G) * (i + 1)) / n
      quad(roof, [[X(da), yc - wi, za], [X(da), yc + wi, za], [X(da), yc + wi, zc], [X(da), yc - wi, zc]], [sg, 0, 0])
      quad(roof, [[X(da), yc - wi, zc], [X(db), yc - wi, zc], [X(db), yc + wi, zc], [X(da), yc + wi, zc]], [0, 0, 1])
    }
    // the flight's foot: a flat step between the side walls, closed in front
    quad(roof, [[X(6.6), yc - wi, G], [X(6.9), yc - wi, G], [X(6.9), yc + wi, G], [X(6.6), yc + wi, G]], [0, 0, 1])
    quad(white, [[X(6.9), yc - wi, 0], [X(6.9), yc + wi, 0], [X(6.9), yc + wi, G], [X(6.9), yc - wi, G]], [sg, 0, 0])
    // the pier under the landing
    box(white, Math.min(X(1.5), X(2.0)), Math.max(X(1.5), X(2.0)), yc - 0.9, yc + 0.9, 0, zl - 0.5, null)
  }

  // ---------------------------------------------------------------- the Saal 2 block: brick below, white above, the stripe band
  {
    const x0 = -18.5, x1 = 19, y0 = -75, y1 = -55, zt = 11.7, zbk = 4.6
    box(brick, x0, x1, y0, y1, 0, zbk, null)
    box(white, x0, x1, y0, y1, zbk, zt, roof)
    // the west face is brick to the top (Müseler)
    panelX(brick, x0, -1, y0, y1, zbk, zt - 0.4, 0.06)
    // the stripe band and the signs on the south face
    // the stripe band steps up along the wall: blue, with white and red runs in it (Müseler)
    const step = (x1 - x0 - 0.8) / 6
    for (let k = 0; k < 6; k++) {
      const xa = x0 + 0.4 + k * step, z = 6.5 + k * 0.07
      panelY(blue, y0, -1, xa, xa + step, z, z + 1.5, 0.07)
      panelY(white, y0, -1, xa + 0.8, xa + step - 1.6, z + 0.75, z + 1.15, 0.14)
      panelY(red, y0, -1, xa + 2.2, xa + step - 0.5, z + 0.25, z + 0.5, 0.14)
    }
    // the two poster boards over it, plain
    for (const [bx, bw] of [[-11.5, 7.5], [8.5, 7.5]]) panelY(blue, y0, -1, bx, bx + bw, 9.0, 10.9, 0.07)
    // the doors and gates in the brick foot
    for (const [gx, gw, gh] of [[-14.2, 2.4, 2.6], [-6.6, 1.2, 2.4], [-2.4, 4.0, 2.8], [8.6, 2.4, 2.5], [13.2, 1.2, 2.4]]) panelY(roof, y0, -1, gx - gw / 2, gx + gw / 2, 0.1, 0.1 + gh, 0.07)
    if (detail) for (const wx of [-10.9, -9.0, 15.3, 16.4]) panelY(win, y0, -1, wx - 0.55, wx + 0.55, 1.3, 2.5, 0.07)
  }

  // ---------------------------------------------------------------- roof plant and vents (orthophoto)
  box(white, -7.7, -2.5, 11.5, 21, VALLEY, VALLEY + 2.2)
  if (detail) { box(white, -4.2, -2.6, 21, 31.8, VALLEY, VALLEY + 1.5); box(white, -8.0, -6.4, 21, 27.5, VALLEY, VALLEY + 1.7) }
  for (const [vx, vy] of [[-15, 11.6], [-14.6, 7.8], [-9.4, 8.6], [11, 8.9], [16.1, 7.0], [-20.5, 28.6], [9.1, 29.1], [-22.1, -33.8], [30.5, -29.4]]) cowl(white, vx, vy, 0.85, roofZ(vx) - 0.3, roofZ(vx) + 1.3)

  return [
    { part: white, material: finish('stadthalle-white', 0xeeede8) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: brick, material: finish('stadthalle-brick', 0xa65e45) },
    { part: blue, material: finish('stadthalle-blue', 0x414e67) },
    { part: red, material: finish('stadthalle-red', 0xc8503f) },
  ]
}

await saveLods('rostock-stadthalle', 'Stadthalle Rostock', build(false), build(true), {
  frame: 'x toward compass 116.6, y toward compass 26.6, z up; metres; bearing 26.6; origin on the ground at the anchor',
  anchor: [54.077217, 12.125537],
  bearing: 26.6,
})
