/**
 * Kurhaus Warnemünde, Seestraße 18, Warnemünde (Rostock): original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-kurhaus-warnemuende.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kurhaus-warnemuende.glb, the low model;
 * - models/rostock-kurhaus-warnemuende.detail.glb: the same building with
 *   the KURHAUS sign and logo, the stair in eight steps, finer brick bands,
 *   three stripes per portal pier, glazing-bar ribs on the restaurant and
 *   the garden veranda, transoms in the hall's garden windows, the tower's
 *   glass-brick bands, and railings (rail on posts) on the south round
 *   block's roof terrace and the restaurant terrace.
 *
 * Frame: x east, y north, z up, metres, turned to bearing 66.6: +y runs
 * along the hall toward the east-north-east, -y is the entrance front on
 * Kurhausstraße, +x the Kurhausgarten, -x the promenade. Anchor lng
 * 12.079502, lat 54.179288, the centroid of OSM way/34329141.
 *
 * One building: the Kurhaus by Stadtbaudirektor Gustav Wilhelm Berringer,
 * begun 1914, finished 1926-28 in the Neues Bauen with Art Deco touches,
 * opened 24 May 1928 (de.wikipedia "Kurhaus Warnemünde"). The tall Kursaal
 * with the low entrance wing, the round-cornered blocks, the glazed
 * restaurant, the garden veranda and the service wing all touch above
 * ground and stay in one model. The low white block south-east of the
 * garden terrace (way/204824408, 3 m) stands apart and is left to the map.
 *
 * Identity, in order: the white symmetrical entrance front with its dark
 * brick doorway between two piers striped in clinker, the stair between
 * banded cheek walls, and the stepped tower with its glass-brick strip
 * rising over it; the tall Kursaal whose corners are banded in clinker
 * (the article names the clinker bands on the base, the terrace parapets
 * and the hall's corners); the garden side's five tall windows over the
 * glazed veranda and the banded garden terrace with its central stair; the
 * round-cornered blocks with roof terraces; the glazed restaurant on the
 * promenade side under its thin roof rising toward the hall.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34329141, Kurhaus
 *    Warnemünde, height 16.10 m, flat roof, building:colour white,
 *    wikidata Q1739428, and its parts: the hall roof (way/204828574) and
 *    the strips either side of it (way/204828575, way/204828584); the tower
 *    (way/204828582, 17 m); the single-storey surround (way/204828577,
 *    8 m); the glass restaurant (way/204828583, 13 m, two levels); the
 *    portal (way/204828580); the brick terrace base on the promenade side
 *    (way/204828568, 2.5 m); the service link (way/204906899, 12 m); a
 *    round part inside it (way/204906862, 11.7 m, hidden under the link's
 *    roof and not modelled); a small glass part (way/204828572). The plan
 *    follows these outlines. The bearing is the hall's long side.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Every height below comes
 *    from it, read in this frame above the lowest ground (2.16 m asl). Its
 *    tall roofs sit about 2.5 m toward -x of the OSM plan, as on the other
 *    Warnemünde models, so the plan follows OSM and only heights follow it.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan, the pale
 *    roofs, the hall's metal roof, the restaurant's roof.
 *  - Photos (Wikimedia Commons), daylight:
 *    Martin Kraft, "MJK 84217 Kurhaus Warnemünde.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:MJK_84217_Kurhaus_Warnem%C3%BCnde.jpg
 *      (the entrance front head-on: portal, piers, stair, tower, window
 *      bands, the KURHAUS sign);
 *    User:Schiwago, "Warnemuende Kurhaus.jpg", CC BY-SA 2.5,
 *      https://commons.wikimedia.org/wiki/File:Warnemuende_Kurhaus.jpg
 *      (the promenade side: the round block, the restaurant on its white
 *      storey, the roof rising to the hall, the hall's banded corners);
 *    An-d, "Warnemünde Kurhaus von Süden.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Kurhaus_von_S%C3%BCden.jpg
 *      (the garden side: five windows, veranda, terrace and stair);
 *    Timur Y, "Warnemünde, Rostock, Germany - panoramio (5).jpg", CC BY 3.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde,_Rostock,_Germany_-_panoramio_(5).jpg
 *      (the round block and tower from the north-west);
 *    Gunnar Klack, "2009-12-28-Kurhaus-Warnemuende 01.jpg" to "04.jpg",
 *      CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2009-12-28-Kurhaus-Warnemuende_01.jpg
 *      and _02, _03, _04 (all sides in winter);
 *    Doris Antony, Berlin, "Warnemuende Kurhaus 2013.jpg" and
 *      "Warnemuende Kurhaus S.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnemuende_Kurhaus_2013.jpg,
 *      https://commons.wikimedia.org/wiki/File:Warnemuende_Kurhaus_S.jpg
 *      (the garden side and the veranda).
 *  - Look-only (Free Art Licence, not on the evidence list; used only to
 *    compare a render, nothing rests on it): A.Savin, "Rostock asv2018-04
 *    img09 Warnemuende Kurhaus.jpg",
 *    https://commons.wikimedia.org/wiki/File:Rostock_asv2018-04_img09_Warnemuende_Kurhaus.jpg
 *  - Published: de.wikipedia "Kurhaus Warnemünde" (CC BY-SA 4.0): the
 *    architect, dates, the H plan open to the sea and the garden, the main
 *    entrance on the west, the clinker bands.
 *
 * Heights (surface model, above the lowest ground): the hall's parapet 15.3
 * and its metal roof's ridge 16.1; the tower 17.4 and its step 16.2-16.5;
 * the entrance wing 8.5-8.9; the north round block 9.0; the restaurant's
 * roof 11.9 at its outer edge to 14.8 against the hall; the veranda 7.8
 * and the garden terrace 3.4-4.3; the service wing 8.4 with a block of
 * 12.0; the link 12.4-12.8.
 * Estimated from the photos: the restaurant's white storey (5.0 m), the
 * window bands and their heights, the tower's width (6.8 m, shaft 3.4 m),
 * the portal's proportions, the stair (seven risers to about 1.6 m), the
 * clinker stripes (0.42 m, two to six per corner), the sign's size.
 * Colours from sunlit photos: the render white, clinker brown-red.
 *
 * Doubts: the promenade-side box of 5.8 m (x -23.4..-16.6) is in the
 * surface model but no photo shows it clearly; it may be awnings rather
 * than a building. The low terrace in front of the restaurant reads 3.3 m in
 * the surface model, likely umbrellas over a lower terrace; it is modelled
 * at 2.2 m from OSM's 2.5 m. The service wing's east side is seen only far
 * off. The restaurant's two levels are drawn as one white storey and the
 * glass storey above, as the photos show.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { cap, rect, walls, type XY } from './chi-aon-center'
import { along, face } from './phl-independence-hall'
import type { MaterialSpec } from './mesh'
import { Pen, strokes, type Pt } from './lettering'

type Layer = { part: Part; material: MaterialSpec }

// ---------------------------------------------------------------- frame: bearing 66.6, +y along the hall
// toward the east-north-east, -y the entrance front (west-south-west), +x the garden (south-south-east),
// -x the promenade side. z = 0 is the lowest ground under the outline.
const GF = 1.3 // the forecourt in front of the entrance
const GG = 0.7 // the garden
const AX = 6.1 // the entrance front's axis (the portal, OSM way/204828580)

// heights, from the surface model
const Z_WING = 8.7 // the entrance wing and the round-cornered blocks
const Z_RB = 9.0 // the north round-cornered block
const Z_HALL = 15.3, Z_RIDGE = 16.1 // the hall's eaves (parapet) and the low ridge of its metal roof
const Z_TOWER = 17.4, Z_SHOULDER = 16.2
const Z_VER = 7.8, Z_TERR = 3.8 // the garden veranda and the terrace it stands on
const Z_SERV = 8.4, Z_SERV2 = 12.0, Z_LINK = 12.4
const Z_GB = 5.0 // the white storey under the glass restaurant
const Z_GR0 = 11.2, Z_GR1 = 14.6 // the glass restaurant's roof, at its outer edge and at the hall
const Z_NT = 2.2, Z_NT2 = 5.8 // the promenade-side terraces

// plan pieces (from OSM way/34329141 and its parts, turned into this frame)
const HALL = { x0: -2.0, x1: 17.7, y0: -12.6, y1: 14.9 }
const WING = { x0: -6.1, x1: 19.8, y0: -29.2, y1: -12.6 }
const GR = { x0: -13.7, x1: -2.0, y0: -11.6, y1: 14.3 }
const VER = { x0: 17.7, x1: 21.4, y0: -11.8, y1: 10.7 }

function prism(p: Part, r: XY[], z0: number, z1: number, top = true, bottom = false) {
  walls(p, r, z0, z1)
  if (top) cap(p, r, z1)
  if (bottom) cap(p, r, z0, false)
}
const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top = true) => prism(p, rect(x0, y0, x1, y1), z0, z1, top)

/** A ring with its corner at c replaced by a quarter circle of radius r (corners in ring order). */
function rounded(r: XY[], corner: number, rad: number, seg: number): XY[] {
  const out: XY[] = []
  r.forEach((c, i) => {
    if (i !== corner) { out.push(c); return }
    const p = r[(i - 1 + r.length) % r.length], n = r[(i + 1) % r.length]
    const u = [(p[0] - c[0]) / Math.hypot(p[0] - c[0], p[1] - c[1]), (p[1] - c[1]) / Math.hypot(p[0] - c[0], p[1] - c[1])]
    const v = [(n[0] - c[0]) / Math.hypot(n[0] - c[0], n[1] - c[1]), (n[1] - c[1]) / Math.hypot(n[0] - c[0], n[1] - c[1])]
    const o: XY = [c[0] + (u[0] + v[0]) * rad, c[1] + (u[1] + v[1]) * rad]
    for (let k = 0; k <= seg; k++) {
      const t = (k / seg) * Math.PI / 2
      out.push([o[0] - v[0] * rad * Math.cos(t) - u[0] * rad * Math.sin(t), o[1] - v[1] * rad * Math.cos(t) - u[1] * rad * Math.sin(t)])
    }
  })
  return out
}

/** A flat panel on wall a→b (outward to its right). */
function panel(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.05) {
  const { P, n } = along(a, b)
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
}
/** A relief block on wall a→b: s0..s1, z0..z1, from d0 to d1 out of it. */
function relief(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0, top = true, bottom = false, back = d0 < -1e-6) {
  const { P, n, u } = along(a, b)
  face(p, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], [n[0], n[1], 0])
  face(p, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-u[0], -u[1], 0])
  face(p, [P(s1, z0, d1), P(s1, z0, d0), P(s1, z1, d0), P(s1, z1, d1)], [u[0], u[1], 0])
  if (top) face(p, [P(s0, z1, d0), P(s0, z1, d1), P(s1, z1, d1), P(s1, z1, d0)], [0, 0, 1])
  if (bottom) face(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
  // a block that stands off the wall (a parapet's inner face, a rail) is closed at its back too
  if (back) face(p, [P(s1, z0, d0), P(s0, z0, d0), P(s0, z1, d0), P(s1, z1, d0)], [-n[0], -n[1], 0])
}
/** Windows spread evenly along s0..s1: n of them, each w wide. */
function windowsAlong(p: Part, a: XY, b: XY, s0: number, s1: number, n: number, w: number, z0: number, z1: number, out = 0.05) {
  const step = (s1 - s0) / n
  for (let k = 0; k < n; k++) { const c = s0 + step * (k + 0.5); panel(p, a, b, c - w / 2, c + w / 2, z0, z1, out) }
}
/** Horizontal stripes of `stripe` on a block's faces a→b: bands from z0 up, each h high, every 2h. */
function stripes(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, h: number, out = 0.04) {
  for (let z = z0; z + h <= z1 + 1e-6; z += 2 * h) panel(p, a, b, s0, s1, z, z + h, out)
}

/** A railing as a rail on posts, set `back` metres in from wall a→b, standing on z. */
function rail(p: Part, a: XY, b: XY, z: number, back = 0.25, h = 1.0) {
  const { P, n, u } = along(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
  relief(p, a, b, 0.1, L - 0.1, z + h - 0.08, z + h, -back + 0.04, -back - 0.04, true, true)
  const m = Math.max(1, Math.round(L / 2.2))
  for (let k = 0; k <= m; k++) { const c = 0.15 + ((L - 0.3) * k) / m; relief(p, a, b, c - 0.04, c + 0.04, z, z + h - 0.08, -back + 0.04, -back - 0.04, false) }
  void P; void n; void u
}

// The KURHAUS sign left of the portal: dark metal letters in a plain sans, centre-lines in cap units.
const GLYPHS: Record<string, { w: number; draw: (p: Pen) => void }> = {
  K: { w: 0.55, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.55, 1]).lineTo([0, 0.42]); p.moveTo([0.18, 0.6]).lineTo([0.55, 0]) } },
  U: { w: 0.56, draw: (p) => { p.moveTo([0, 1]).lineTo([0, 0.28]).arc([0.28, 0.28], Math.PI, 6).lineTo([0.56, 1]) } },
  R: { w: 0.54, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.27, 1]).arc([0.27, 0.74], -Math.PI, 6).lineTo([0, 0.48]); p.moveTo([0.24, 0.48]).lineTo([0.54, 0]) } },
  H: { w: 0.56, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.56, 0]).lineTo([0.56, 1]); p.moveTo([0, 0.52]).lineTo([0.56, 0.52]) } },
  A: { w: 0.62, draw: (p) => { p.moveTo([0, 0]).lineTo([0.31, 1]).lineTo([0.62, 0]); p.moveTo([0.12, 0.36]).lineTo([0.5, 0.36]) } },
  S: { w: 0.5, draw: (p) => { p.moveTo([0.5, 0.86]).lineTo([0.36, 1]).lineTo([0.12, 1]).lineTo([0, 0.86]).lineTo([0, 0.64]).lineTo([0.5, 0.36]).lineTo([0.5, 0.14]).lineTo([0.38, 0]).lineTo([0.12, 0]).lineTo([0, 0.14]) } },
}
function sign(p: Part) {
  const pen = new Pen(), ST = 0.16
  let u = ST / 2
  for (const ch of 'KURHAUS') { const g = GLYPHS[ch], one = new Pen(); g.draw(one); pen.add(one, u, 0); u += g.w + ST + 0.12 }
  const cap = 0.75, x0 = WING.x0 + 1.25, z0 = 3.6, y = WING.y0
  strokes(p, pen.paths as Pt[][], { width: ST, depth: 0.08 / cap, place: (a, v, w) => [x0 + a * cap, y - w * cap, z0 + v * cap] })
  // the logo before it: three stacked bars swept back
  for (let k = 0; k < 3; k++) relief(p, [WING.x0, y], [WING.x1, y], 0.25 + k * 0.1, 1.0, z0 + 0.05 + k * 0.24, z0 + 0.2 + k * 0.24, 0.08)
}

function build(detail: boolean): Layer[] {
  const wall = new Part(), brick = new Part(), win = new Part(), roof = new Part()

  // ------------------------------------------------------------ the hall
  {
    const { x0, x1, y0, y1 } = HALL, xm = (x0 + x1) / 2
    box(wall, x0, y0, x1, y1, 0, Z_HALL, false)
    // the parapet and the low metal roof behind it
    const l = 0.4
    for (const [a, b] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]] as [XY, XY][]) relief(wall, a, b, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), Z_HALL - 0.6, Z_HALL, 0, -l, true)
    face(roof, [[x0 + l, y0 + l, Z_HALL - 0.3], [xm, y0 + l, Z_RIDGE], [xm, y1 - l, Z_RIDGE], [x0 + l, y1 - l, Z_HALL - 0.3]], [-(Z_RIDGE - Z_HALL), 0, xm - x0])
    face(roof, [[x1 - l, y1 - l, Z_HALL - 0.3], [xm, y1 - l, Z_RIDGE], [xm, y0 + l, Z_RIDGE], [x1 - l, y0 + l, Z_HALL - 0.3]], [Z_RIDGE - Z_HALL, 0, x1 - xm])
    for (const y of [y0 + l, y1 - l]) face(wall, [[x0 + l, y, Z_HALL - 0.3], [xm, y, Z_RIDGE], [x1 - l, y, Z_HALL - 0.3]], [0, y < 0 ? -1 : 1, 0]) // the gable ends under the ridge, facing out over the parapet
    // the garden side: five tall windows over the veranda, and stepped corner piers banded in brick
    const ga: XY = [x1, y0], gb: XY = [x1, y1], L = y1 - y0
    windowsAlong(win, ga, gb, 4.0, L - 4.0, 5, 1.4, 9.4, 14.0)
    if (detail) for (let k = 0; k < 5; k++) {
      const c = 4.0 + ((L - 8.0) / 5) * (k + 0.5)
      relief(wall, ga, gb, c - 0.7, c + 0.7, 12.6, 12.75, 0.1)
    }
    for (const [s0, s1] of [[0, 2.8], [L - 2.8, L]]) relief(wall, ga, gb, s0, s1, Z_VER, Z_HALL + 0.5, 0.6, 0, true, false, true) // closed at the back where they rise over the parapet
    // banded corners: dark stripes high on each end of every face
    const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    for (let i = 0; i < 4; i++) {
      const a = ring[i], b = ring[(i + 1) % 4], Lf = Math.hypot(b[0] - a[0], b[1] - a[1]), o = i === 1 ? 0.64 : 0.05
      for (const [s0, s1] of [[0.1, 2.7], [Lf - 2.7, Lf - 0.1]]) stripes(brick, a, b, s0, s1, 12.3, 14.6, 0.42, o)
    }
  }

  // ------------------------------------------------------------ the stepped tower on the hall's front
  {
    const fy = HALL.y0
    // shoulders, banded, then the central shaft with its tall glass-brick window
    box(wall, AX - 3.4, fy - 0.8, AX + 3.4, fy + 0.5, Z_WING - 0.2, Z_SHOULDER)
    box(wall, AX - 1.7, fy - 1.5, AX + 1.7, fy + 0.5, Z_WING - 0.2, Z_TOWER)
    const a: XY = [AX - 3.4, fy - 0.8], b: XY = [AX + 3.4, fy - 0.8] // along(a,b).n faces -y, the front
    for (const [s0, s1] of [[0.15, 1.6], [5.2, 6.65]]) stripes(brick, a, b, s0, s1, 13.0, 15.8, 0.42, 0.05)
    const a2: XY = [AX - 1.7, fy - 1.5], b2: XY = [AX + 1.7, fy - 1.5]
    panel(win, a2, b2, 0.9, 2.5, 10.0, 16.8)
    if (detail) for (let z = 11.0; z < 16.7; z += 0.85) panel(wall, a2, b2, 0.9, 2.5, z, z + 0.1, 0.08)
  }

  // ------------------------------------------------------------ the entrance wing and portal
  {
    const { x0, x1, y0 } = WING
    const r: XY[] = [[x0, y0], [x1, y0], [x1, -21.5], [22.7, -21.5], [22.7, -11.8], [VER.x0, -11.8], [HALL.x1, HALL.y0], [x0, HALL.y0]]
    prism(wall, r, 0, Z_WING, false)
    cap(roof, r, Z_WING - 0.4)
    // the parapet
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      relief(wall, a, b, 0, L, Z_WING - 0.4, Z_WING, 0, -0.35, true)
    }
    // the front: two rows of windows either side of the portal
    const a: XY = [x0, y0], b: XY = [x1, y0]
    for (const [s0, s1, n] of [[0.8, AX - 3.8 - x0 - 0.5, 3], [AX + 3.8 - x0 + 0.5, x1 - x0 - 0.8, 4]] as [number, number, number][]) {
      windowsAlong(win, a, b, s0, s1, n + 1, 1.6, 6.0, 6.9)
      windowsAlong(win, a, b, s0, s1, n, 1.9, GF + 0.8, GF + 1.9)
    }
    // the thin flat roof slab overhanging the front
    box(wall, x0 - 0.4, y0 - 0.5, AX - 3.8, y0 + 0.2, Z_WING - 0.9, Z_WING - 0.6)
    box(wall, AX + 3.8, y0 - 0.5, x1 + 0.4, y0 + 0.2, Z_WING - 0.9, Z_WING - 0.6)
    // the portal: two banded white piers proud of the wall, the dark brick doorway between
    const py = -30.4
    const pa: XY = [AX - 3.8, py], pb: XY = [AX + 3.8, py]
    box(wall, AX - 3.8, py, AX - 2.5, y0, 0, Z_WING + 1.3)
    box(wall, AX + 2.5, py, AX + 3.8, y0, 0, Z_WING + 1.3)
    box(wall, AX - 2.5, py + 0.4, AX + 2.5, y0, GF + 4.9, Z_WING + 0.7)
    box(brick, AX - 2.5, py + 0.6, AX + 2.5, y0, 0, GF + 4.9, false)
    panel(win, pa, pb, 2.6, 5.0, GF + 1.6, GF + 4.4, -0.65) // on the recessed brick doorway, 5 cm proud of it
    // the piers' vertical brick stripes
    const nStripe = detail ? 3 : 2
    for (const c of [0.65, 6.95]) {
      for (let k = 0; k < nStripe; k++) {
        const s = c - 0.42 + (0.84 * (k + 0.5)) / nStripe
        panel(brick, pa, pb, s - 0.09, s + 0.09, GF + 2.6, Z_WING + 0.9, 0.04)
      }
    }
    // the stair, and the banded cheek walls either side of it
    const sy0 = -35.4, sy1 = py, steps = detail ? 8 : 4
    for (let k = 0; k < steps; k++) {
      const yA = sy0 + ((sy1 - sy0) * k) / steps
      box(wall, AX - 2.5, yA, AX + 2.5, sy1, 0, GF + (1.6 * (k + 1)) / steps)
    }
    for (const [c0, c1] of [[AX - 6.4, AX - 2.5], [AX + 2.5, AX + 6.4]]) {
      box(wall, c0, sy0 + 0.6, c1, y0, 0, GF + 2.7)
      for (const [a2, b2, L] of [[[c0, sy0 + 0.6], [c1, sy0 + 0.6], c1 - c0], [[c0, y0], [c0, sy0 + 0.6], y0 - sy0 - 0.6], [[c1, sy0 + 0.6], [c1, y0], y0 - sy0 - 0.6]] as [XY, XY, number][]) {
        stripes(brick, a2, b2, 0, L, GF + 0.15, GF + 2.6, detail ? 0.2 : 0.4)
      }
    }
  }

  // ------------------------------------------------------------ the round-cornered blocks on the promenade side
  {
    const south = rounded([[-18.6, -23.3], [WING.x0, -23.3], [WING.x0, -11.6], [-18.6, -11.6]], 0, 4.6, detail ? 8 : 5)
    const north = rounded([[-18.6, 14.1], [-7.8, 14.1], [-7.8, 24.8], [-18.6, 24.8]], 3, 4.6, detail ? 8 : 5)
    for (const [r, z] of [[south, Z_WING], [north, Z_RB]] as [XY[], number][]) {
      prism(wall, r, 0, z, false)
      cap(roof, r, z - 0.9)
      for (let i = 0; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        relief(wall, a, b, 0, L, z - 0.9, z, 0, -0.3, true)
        // windows on the outer faces (the promenade side, the ends and round the corner), a band per storey
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
        if (!(mx < -18 || my < -23 || my > 24.5 || L < 3)) continue
        if (L > 3) {
          windowsAlong(win, a, b, 0.4, L - 0.4, Math.max(1, Math.round(L / 2.9)), 2.0, 3.0, 6.6)
        } else panel(win, a, b, 0.04, L - 0.04, 3.0, 6.6)
      }
    }
  }

  // ------------------------------------------------------------ the glass restaurant with its curved roof
  {
    const { x0, x1, y0, y1 } = GR, n = detail ? 8 : 4
    // a white storey with windows, then the glass restaurant set back behind its terrace rail, under a
    // thin roof that rises in a curve toward the hall
    const gx = x0 + 1.4, ox = x0 + 0.6
    const zr = (x: number) => { const t = Math.max(0, (x - ox) / (x1 - ox)); return Z_GR0 + (Z_GR1 - Z_GR0) * (0.6 * t + 0.4 * Math.sin((t * Math.PI) / 2)) }
    box(wall, x0, y0, x1, y1, 0, Z_GB)
    windowsAlong(win, [x0, y1], [x0, y0], 0.6, y1 - y0 - 0.6, 8, 1.9, 1.9, 4.0)
    walls(win, rect(gx, y0 + 0.3, x1, y1 - 0.3), Z_GB, Z_GR0 - 0.2)
    relief(wall, [x0, y1], [x0, y0], 0, y1 - y0, Z_GB, Z_GB + 1.0, 0, -0.15, true)
    for (let k = 0; k < n; k++) {
      const xa = ox + ((x1 - ox) * k) / n, xb = ox + ((x1 - ox) * (k + 1)) / n
      const za = zr(xa), zb = zr(xb), t = 0.3
      face(roof, [[xa, y0 - 0.4, za], [xb, y0 - 0.4, zb], [xb, y1 + 0.4, zb], [xa, y1 + 0.4, za]], [-(zb - za), 0, xb - xa])
      face(roof, [[xa, y0 - 0.4, za - t], [xa, y1 + 0.4, za - t], [xb, y1 + 0.4, zb - t], [xb, y0 - 0.4, zb - t]], [0, 0, -1])
      for (const y of [y0 - 0.4, y1 + 0.4]) face(roof, [[xa, y, za - t], [xb, y, zb - t], [xb, y, zb], [xa, y, za]], [0, y < 0 ? -1 : 1, 0])
      // the glazed end walls under the curve
      if (xb > gx) for (const y of [y0 + 0.3, y1 - 0.3]) {
        const xs = Math.max(gx, xa), zs = zr(xs)
        face(win, y < 0 ? [[xs, y, Z_GR0 - 0.2], [xb, y, Z_GR0 - 0.2], [xb, y, zb - t], [xs, y, zs - t]] : [[xb, y, Z_GR0 - 0.2], [xs, y, Z_GR0 - 0.2], [xs, y, zs - t], [xb, y, zb - t]], [0, y < 0 ? -1 : 1, 0])
      }
    }
    face(roof, [[ox, y0 - 0.4, Z_GR0 - 0.3], [ox, y1 + 0.4, Z_GR0 - 0.3], [ox, y1 + 0.4, Z_GR0], [ox, y0 - 0.4, Z_GR0]], [-1, 0, 0])
    if (detail) {
      const a: XY = [gx, y1 - 0.3], b: XY = [gx, y0 + 0.3], L = y1 - y0 - 0.6
      for (let k = 1; k < 12; k++) relief(wall, a, b, (k * L) / 12 - 0.06, (k * L) / 12 + 0.06, Z_GB, Z_GR0 - 0.2, 0.06, 0, false)
    }
  }

  // ------------------------------------------------------------ the promenade-side terraces (way/204828568)
  {
    const t: XY[] = [[-23.4, -19.1], [-18.6, -19.1], [-18.6, -11.6], [GR.x0, -11.6], [GR.x0, 14.2], [-18.6, 14.2], [-18.6, 18.6], [-23.4, 18.6]]
    prism(wall, t, 0, Z_NT)
    box(wall, -23.4, -13.0, -16.6, -1.5, 0, Z_NT2)
    const a: XY = [-16.6, -13.0], b: XY = [-16.6, -1.5]
    windowsAlong(win, [-23.4, -1.5], [-23.4, -13.0], 0.5, 11.0, 3, 1.8, 3.9, 5.2)
  }

  // ------------------------------------------------------------ the garden veranda on its banded terrace
  {
    const { x0, x1, y0, y1 } = VER
    box(win, x0, y0, x1, y1, Z_TERR, Z_VER - 0.8, false)
    box(wall, x0, y0 - 0.2, x1 + 0.4, y1 + 0.2, Z_VER - 0.8, Z_VER)
    box(wall, x0, y0, x1, y1, 0, Z_TERR, false)
    // the terrace in front, its banded wall, and the stair up its middle
    const tx1 = 24.4, ym = (y0 + y1) / 2
    box(wall, x1, y0, tx1, y1, 0, Z_TERR)
    const a: XY = [tx1, y0], b: XY = [tx1, y1], L = y1 - y0
    for (const [s0, s1] of [[0, L / 2 - 3.0], [L / 2 + 3.0, L]]) stripes(brick, a, b, s0, s1, GG + 0.3, Z_TERR - 0.2, detail ? 0.22 : 0.45)
    const steps = detail ? 8 : 4
    for (let k = 0; k < steps; k++) box(wall, tx1, ym - 3.0, tx1 + 3.4 - (3.4 * k) / steps, ym + 3.0, 0, GG + ((Z_TERR - GG) * (k + 1)) / steps)
    if (detail) for (let k = 1; k < 12; k++) relief(wall, [x1, y0], [x1, y1], (k * L) / 12 - 0.06, (k * L) / 12 + 0.06, Z_TERR, Z_VER - 0.8, 0.08, 0, false)
  }

  // ------------------------------------------------------------ the service wing at the east end
  {
    const r: XY[] = [[HALL.x0, HALL.y1], [21.3, HALL.y1], [21.3, 10.7], [24.9, 10.7], [24.7, 25.2], [HALL.x0, 24.8]]
    prism(wall, r, 0, Z_SERV, false)
    cap(roof, r, Z_SERV - 0.3)
    // the parapet's inner faces and top
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      relief(wall, a, b, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), Z_SERV - 0.3, Z_SERV, 0, -0.3, true)
    }
    box(wall, HALL.x0, HALL.y1, 10.5, 21.0, Z_SERV - 0.3, Z_SERV2)
    // the narrow link block running north past the chimney (way/204906899)
    prism(wall, [[-7.8, 14.3], [-1.9, 14.4], [-1.9, 34.3], [-7.8, 31.3]], 0, Z_LINK)
    // windows: the east and garden faces
    windowsAlong(win, [24.7, 25.2], [-1.9, 24.8], 1.0, 25.6, 7, 1.7, 4.8, 6.6)
    windowsAlong(win, [24.7, 25.2], [-1.9, 24.8], 1.0, 25.6, 7, 1.7, 1.4, 3.0)
    windowsAlong(win, [24.9, 10.7], [24.7, 25.2], 0.8, 13.7, 4, 1.7, 4.8, 6.6)
  }

  if (detail) {
    sign(win)
    // railings: the roof terrace on the south round block, the restaurant's terrace
    const t = rounded([[-18.6, -23.3], [WING.x0, -23.3], [WING.x0, -11.6], [-18.6, -11.6]], 0, 4.6, 8)
    for (let i = 0; i < t.length; i++) { const a = t[i], b = t[(i + 1) % t.length]; if (a[0] !== WING.x0 || b[0] !== WING.x0) rail(roof, a, b, Z_WING) }
    rail(roof, [GR.x0, GR.y1], [GR.x0, GR.y0], Z_GB, 0.25)
  }

  return [
    { part: wall, material: finish('kurhaus-white', 0xf1eee6) },
    { part: brick, material: finish('kurhaus-brick', 0x93574a) },
    { part: win, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-kurhaus-warnemuende', 'Kurhaus Warnemünde', build(false), build(true), {
    frame: 'x east, y north, z up; metres; bearing 66.6; origin on the lowest ground under the outline',
    anchor: [54.179288, 12.079502],
    bearing: 66.6,
  })
}
