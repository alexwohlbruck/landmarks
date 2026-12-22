/**
 * Kurhaus Warnemünde, Seestraße 18, Warnemünde (Rostock): original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-kurhaus-warnemuende.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kurhaus-warnemuende.glb, the low model;
 * - models/rostock-kurhaus-warnemuende.detail.glb: the same building with
 *   the KURHAUS sign and logo, the stairs at their real riser counts with
 *   handrails, finer clinker bands, the bars of the tall windows, the
 *   brackets under the hall's parapet, the portal's stepped ornament and
 *   lamps, the veranda's frames, and railings on the roof terraces.
 *
 * Frame: x east, y north, z up, metres, turned to bearing 66.6: +y runs
 * along the hall toward the east-north-east, -y is the entrance front on
 * Kurhausstraße, +x the Kurhausgarten (south-south-east), -x the promenade.
 * Anchor lng 12.079502, lat 54.179288, the centroid of OSM way/34329141.
 *
 * One building: the Kurhaus by Stadtbaudirektor Gustav Wilhelm Berringer,
 * begun 1914, finished 1926-28 in the Neues Bauen with Art Deco touches,
 * opened 24 May 1928 (de.wikipedia "Kurhaus Warnemünde"). The tall Kursaal
 * with the low entrance wing, the round-ended blocks, the glazed
 * restaurant, the garden veranda with its terraces and the service wing all
 * touch above ground and stay in one model. The low white kiosk before the
 * garden terrace (way/204824408, 3 m) stands apart and is left to the map.
 *
 * Identity, in order: the white symmetrical entrance front with its dark
 * brick doorway between two piers striped in clinker, the stair between
 * banded cheek walls, and the tower over it, two white piers with a glass
 * prow between; the tall Kursaal with thin clinker stripes round its
 * corners; the garden front: five tall windows over a glazed veranda, and
 * before it two terraces, one above the other, behind clinker-banded walls,
 * climbed by two flights in line between flaring flank walls; the
 * round-ended blocks with roof terraces; the glass restaurant on the
 * promenade side under a curved roof that runs on to a round stair tower.
 *
 * The garden stairs (measured on the orthophoto, the surface model and the
 * photos k03, k04, k08 and k10 below): the garden lies at 0.6. A flight of
 * 11-12 risers, 4.8 m wide, climbs to the lower terrace at 2.35, 28.4 m
 * long and about 6 m deep, behind a banded wall to 2.85. A second flight of
 * about 10 risers in the same line climbs from there to the upper terrace
 * at 3.75, level with the veranda's floor: narrow beside the stair, 1.8 m
 * deeper at both ends, behind a banded wall to 4.35. Both walls turn out
 * beside their flight as flanks 0.8 m thick with level tops; handrails run
 * down the flanks. Low banded planter walls run on before the two garden
 * blocks.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34329141, Kurhaus
 *    Warnemünde, height 16.10 m, flat roof, building:colour white,
 *    wikidata Q1739428, and its parts: the hall roof (way/204828574) and
 *    the strips either side of it (way/204828575, way/204828584); the tower
 *    with its three-cornered prow (way/204828582, 17 m); the surround
 *    (way/204828577, 8 m); the glass restaurant (way/204828583); the portal
 *    (way/204828580); the promenade terrace (way/204828568, 2.5 m); the
 *    roof past the restaurant (way/204906899, height 12 m, min_height
 *    11.6 m) and the round tower under it (way/204906862); the walls and
 *    steps of the garden terrace (way/204824430, way/204824442,
 *    way/53288328 with 10 steps), of the entrance (way/204828559, 12 steps,
 *    way/204828564, way/204828566) and of the promenade terrace
 *    (way/204828562, 11 steps). The bearing is the hall's long side.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Heights are read in this
 *    frame above the lowest ground (2.16 m asl).
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop), turned into this frame:
 *    the terraces, flights and flank walls, the garden blocks (the OSM
 *    outline draws the north-east one 2 m too far out and 3 m too far
 *    south), the hall's length (29 m), the roof slabs. High roofs lean
 *    toward -x on it by about 0.14 m per metre of height; allowed for.
 *  - Photos (Wikimedia Commons), daylight:
 *    An-d, "Warnemünde Kurhaus von Süden.jpg", CC BY-SA 3.0 (k10),
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Kurhaus_von_S%C3%BCden.jpg
 *      (the garden front head-on: heights and spacing scaled from it);
 *    Gunnar Klack, "2009-12-28-Kurhaus-Warnemuende 01.jpg" to "04.jpg",
 *      CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2009-12-28-Kurhaus-Warnemuende_01.jpg
 *      and _02, _03, _04 (the entrance front, the garden front from the
 *      south-west and head-on);
 *    Doris Antony, Berlin, "Warnemuende Kurhaus 2013.jpg" and
 *      "Warnemuende Kurhaus S.jpg" (k08), CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnemuende_Kurhaus_2013.jpg,
 *      https://commons.wikimedia.org/wiki/File:Warnemuende_Kurhaus_S.jpg
 *      (both flights and both terrace walls from the south);
 *    Martin Kraft, "MJK 84217 Kurhaus Warnemünde.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:MJK_84217_Kurhaus_Warnem%C3%BCnde.jpg
 *      (the entrance front head-on);
 *    MyRobotron, "Warnemünde Panorama Neptun Ost.jpg", CC0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Panorama_Neptun_Ost.jpg
 *      (from the hotel's roof: the whole plan, the glass prow, the curved
 *      roof, the round ends);
 *    User:Schiwago, "Warnemuende Kurhaus.jpg", CC BY-SA 2.5,
 *      https://commons.wikimedia.org/wiki/File:Warnemuende_Kurhaus.jpg
 *      (the promenade side: round block, terrace, leaning glass front);
 *    Timur Y, "Warnemünde, Rostock, Germany - panoramio (3).jpg" and
 *      "(5).jpg", CC BY 3.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde,_Rostock,_Germany_-_panoramio_(3).jpg,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde,_Rostock,_Germany_-_panoramio_(5).jpg
 *      (the round stair tower under the roof's end; the west corner).
 *  - Look-only (Free Art Licence, not on the evidence list; nothing rests
 *    on it): A.Savin, "Rostock asv2018-04 img09 Warnemuende Kurhaus.jpg".
 *  - Published: de.wikipedia "Kurhaus Warnemünde" (CC BY-SA 4.0): the
 *    architect, dates, the H plan open to the sea and the garden, the main
 *    entrance on the west, the clinker bands.
 *
 * Heights (surface model, above the lowest ground): the hall's long
 * parapets 15.2, its end walls 15.75; the tower 17.2; the wing 8.5; the
 * garden blocks' slabs 8.5; the restaurant's roof 11.7 to 13.9, its
 * continuation 12.1 to 12.85; the service block 12.0; the promenade
 * terrace 3.3; the garden terraces 2.35 and 3.75.
 * Estimated from the photos: window sizes, the stripes' width, the portal's
 * proportions, the door and veranda frames, wall thicknesses.
 *
 * Doubts: the spiral stair's foot (the one photo shows a landing 2.4 m up
 * toward the block, not how it goes on); the two posts under the long roof
 * stand for steelwork seen only from below; the awning over the promenade
 * terrace's southern half is in the 2024 surface model (5.8 m) and
 * orthophoto but in no photo, so its posts are a guess; the yard side
 * behind the service wing. Left out: the SPIELBANK sign, flagpoles,
 * planting, furniture and the small plant yard by the entrance wing.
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
const GG = 0.6 // the garden
const GP = 1.4 // the promenade side
const AX = 7.1 // the entrance front's axis: portal, tower and hall share it
const YC = 0.45 // the garden front's axis: stair, terraces and hall windows

// heights, from the surface model and the photos
const Z_WING = 8.5 // the entrance wing's parapet
const Z_SLAB = 8.15 // underside of the flat roof slabs of the garden blocks
const Z_RB = 8.7 // the round-ended blocks' roof terraces
const Z_HALL = 15.2, Z_END = 15.75 // the hall's long parapets, and its end walls
const Z_TOWER = 17.2
const Z_LOW = 2.35, Z_LOWP = 2.85 // the lower garden terrace and its wall's top
const Z_UP = 3.75, Z_UPP = 4.35 // the upper garden terrace (the veranda's floor) and its wall's top
const Z_PT = 3.3, Z_PTP = 3.6 // the promenade terrace
const Z_SERV2 = 12.0
const Z_GB = 8.0 // the storey under the glass restaurant
const Z_GR0 = 11.7, Z_GR1 = 13.9 // the glass restaurant's roof, at its outer edge and at the hall

// plan pieces (OSM way/34329141 and its parts and walls, corrected by the orthophoto)
const HALL = { x0: -2.3, x1: 16.9, y0: -14.0, y1: 14.9 }
const WING = { x0: -6.1, x1: 19.9, y0: -29.2 }
const GR = { x0: -13.7, y0: -11.7, y1: 14.2 }
const GX = 22.8 // the garden blocks' garden walls
const VX = 21.3 // the veranda's glass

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
/** A square bar from a to b, w thick (handrails, posts), closed at its ends. */
function bar(p: Part, a: V3, b: V3, w: number) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]), h = Math.hypot(d[0], d[1]), t = w / 2
  const s: V3 = h > 1e-6 ? [-d[1] / h, d[0] / h, 0] : [1, 0, 0]
  const u: V3 = h > 1e-6 ? [-d[0] * d[2] / (h * L), -d[1] * d[2] / (h * L), h / L] : [0, 1, 0]
  const at = (q: V3, i: number, j: number): V3 => [q[0] + (s[0] * i + u[0] * j) * t, q[1] + (s[1] * i + u[1] * j) * t, q[2] + (s[2] * i + u[2] * j) * t]
  for (const [i, j, k, l] of [[-1, 1, 1, 1], [1, -1, -1, -1], [1, 1, 1, -1], [-1, -1, -1, 1]]) {
    const n: V3 = [s[0] * (i + k) + u[0] * (j + l), s[1] * (i + k) + u[1] * (j + l), s[2] * (i + k) + u[2] * (j + l)]
    face(p, [at(a, i, j), at(a, k, l), at(b, k, l), at(b, i, j)], n)
  }
  for (const [q, e] of [[a, -1], [b, 1]] as [V3, number][]) face(p, [at(q, -1, -1), at(q, 1, -1), at(q, 1, 1), at(q, -1, 1)], [d[0] * e, d[1] * e, d[2] * e])
}
/** A railing: a rail on posts from a to b, standing on z. */
function rail(p: Part, a: XY, b: XY, z: number, h = 1.0) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 2.2))
  bar(p, [a[0], a[1], z + h], [b[0], b[1], z + h], 0.08)
  for (let k = 0; k <= m; k++) { const t = k / m, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; bar(p, [x, y, z - 0.05], [x, y, z + h - 0.04], 0.08) }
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
  const cap = 0.6, x0 = WING.x0 + 3.5, z0 = 4.3, y = WING.y0
  strokes(p, pen.paths as Pt[][], { width: ST, depth: 0.08 / cap, place: (a, v, w) => [x0 + a * cap, y - w * cap, z0 + v * cap] })
  // the logo before it: three stacked bars swept back
  for (let k = 0; k < 3; k++) relief(p, [WING.x0, y], [WING.x1, y], 2.15 + k * 0.1, 3.15, z0 + 0.02 + k * 0.22, z0 + 0.17 + k * 0.22, 0.08)
}

function build(detail: boolean): Layer[] {
  const wall = new Part(), brick = new Part(), win = new Part(), roof = new Part(), step = new Part(), metal = new Part()
  const bh = detail ? 0.12 : 0.22, bp = detail ? 0.3 : 0.5 // a clinker band's height and spacing on the terrace walls

  /** A free wall banded in clinker, with a brick coping: a box from z0 to z1, striped from zs up on the given sides. */
  const banded = (x0: number, x1: number, y0: number, y1: number, zs: number, z1: number, sides: string) => {
    box(wall, x0, y0, x1, y1, 0, z1 - 0.12, false)
    prism(brick, rect(x0 - 0.07, y0 - 0.07, x1 + 0.07, y1 + 0.07), z1 - 0.12, z1, true, true)
    const E: Record<string, [XY, XY]> = { e: [[x1, y0], [x1, y1]], w: [[x0, y1], [x0, y0]], n: [[x1, y1], [x0, y1]], s: [[x0, y0], [x1, y0]] }
    // a band runs on round each corner whose other side is striped too, so no band's back shows past it
    const ring = 'senw'
    for (const k of sides) {
      const [a, b] = E[k], i = ring.indexOf(k), L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const s0 = sides.includes(ring[(i + 3) % 4]) ? -0.06 : 0, s1 = sides.includes(ring[(i + 1) % 4]) ? L + 0.06 : L
      const { P, n, u } = along(a, b)
      for (let z = z1 - 0.12 - bp; z > zs; z -= bp) {
        panel(brick, a, b, s0, s1, z, z + bh, 0.06)
        for (const [s, e] of [[s0, -1], [s1, 1]]) if (s < 0 || s > L) face(brick, [P(s, z, 0), P(s, z, 0.06), P(s, z + bh, 0.06), P(s, z + bh, 0)], [u[0] * e, u[1] * e, 0])
        // splayed back to the wall above and below (level ledges would lie in the planes of the stairs' treads)
        for (const [zo, dz] of [[z + bh, 0.03], [z, -0.03]]) face(brick, [P(s0, zo, 0.06), P(s1, zo, 0.06), P(s1, zo + dz, 0), P(s0, zo + dz, 0)], [n[0] * 0.03, n[1] * 0.03, Math.sign(dz) * 0.06])
      }
    }
  }
  /** A flight of n risers climbing from z0 to z1 as it goes from (x0) to (x1); the last riser is the upper floor's edge. */
  const flight = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, n: number, zb = 0) => {
    for (let k = 0; k < n - 1; k++) {
      const xa = x0 + ((x1 - x0) * k) / (n - 1), xb = x0 + ((x1 - x0) * (k + 1)) / (n - 1), z = z0 + ((z1 - z0) * (k + 1)) / n
      box(step, Math.min(xa, xb), y0, Math.max(xa, xb), y1, zb, z)
    }
  }

  // ------------------------------------------------------------ the hall
  {
    const { x0, x1, y0, y1 } = HALL, xm = (x0 + x1) / 2, l = 0.4
    box(wall, x0, y0, x1, y1, 0, Z_HALL, false)
    // the long sides' parapets, the higher end walls, the low metal roof between them
    for (const [a, b] of [[[x1, y0], [x1, y1]], [[x0, y1], [x0, y0]]] as [XY, XY][]) relief(wall, a, b, 0, y1 - y0, Z_HALL - 0.5, Z_HALL, 0, -l, true)
    for (const [ya, yb] of [[y0, y0 + l], [y1 - l, y1]]) prism(wall, rect(x0, ya, x1, yb), Z_HALL - 0.5, Z_END)
    const ze = Z_HALL - 0.25, zm = Z_END - 0.1
    face(roof, [[x0 + l, y0 + l, ze], [xm, y0 + l, zm], [xm, y1 - l, zm], [x0 + l, y1 - l, ze]], [-(zm - ze), 0, xm - x0])
    face(roof, [[x1 - l, y1 - l, ze], [xm, y1 - l, zm], [xm, y0 + l, zm], [x1 - l, y0 + l, ze]], [zm - ze, 0, x1 - xm])
    // four roof lights
    if (detail) for (const x of [2.8, 11.4]) for (const y of [-5.4, 6.3]) box(wall, x - 0.7, y - 0.7, x + 0.7, y + 0.7, Z_HALL - 0.2, Z_END + 0.25)
    // the garden side: the corner piers, five tall windows under hooded lintels, the brackets under the parapet
    const ga: XY = [x1, y0], gb: XY = [x1, y1], L = y1 - y0, PW = 4.7
    for (const [s0, s1] of [[0, PW], [L - PW, L]]) relief(wall, ga, gb, s0, s1, Z_UP, Z_HALL + 0.15, 0.35, 0, true, false, true)
    for (let k = -2; k <= 2; k++) {
      const c = YC - y0 + k * 3.92
      panel(win, ga, gb, c - 0.53, c + 0.53, 8.75, 11.8, 0.06)
      relief(wall, ga, gb, c - 0.85, c + 0.85, 11.85, 12.07, 0.45, 0, true, true)
      if (detail) {
        for (let z = 9.2; z < 11.7; z += 0.5) relief(wall, ga, gb, c - 0.53, c + 0.53, z, z + 0.1, 0.12, 0, true, true)
        relief(wall, ga, gb, c - 0.14, c + 0.14, 13.95, Z_HALL - 0.1, 0.28, 0, true, true)
      }
    }
    // the corners' clinker stripes, at the same heights on both sides of each corner
    const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], sh = detail ? 0.18 : 0.28
    for (let i = 0; i < 4; i++) {
      const a = ring[i], b = ring[(i + 1) % 4], Lf = Math.hypot(b[0] - a[0], b[1] - a[1]), o = i === 1 ? 0.41 : 0.06, w = i === 1 ? PW : i === 3 ? 3.4 : 2.7
      for (const [s0, s1] of [[0, w], [Lf - w, Lf]]) for (let k = 0; k < 7; k++) {
        const z = 14.85 - k * 1.0
        if (i === 3 && z < 12.5) continue // the restaurant's roof
        panel(brick, a, b, s0, s1, z, z + sh, o)
      }
      if (i === 1) for (const s of [PW - 0.18, Lf - PW]) panel(brick, a, b, s, s + 0.18, 8.2, 8.86, o) // the lowest stripe turns down
    }
  }

  // ------------------------------------------------------------ the tower on the hall's front: two piers, a glass prow between
  {
    const y = HALL.y0 - 0.9, yb = HALL.y0 + 2.2, w = 3.2, g = 1.2
    for (const s of [-1, 1]) {
      const xa = Math.min(AX + s * g, AX + s * w), xb = Math.max(AX + s * g, AX + s * w)
      box(wall, xa, y, xb, yb, Z_WING - 0.6, Z_TOWER)
      prism(roof, rect(xa - 0.06, y - 0.06, xb + 0.06, yb + 0.06), Z_TOWER, Z_TOWER + 0.12, true, true)
    }
    const tip: XY = [AX, y - 1.25], zt = Z_TOWER - 0.1
    const pr: XY[] = [[AX - g, y], tip, [AX + g, y], [AX + g, yb], [AX - g, yb]]
    walls(win, pr, Z_WING - 0.6, zt)
    prism(wall, [[AX - g, y - 0.15], [AX, y - 1.45], [AX + g, y - 0.15], [AX + g, yb], [AX - g, yb]], zt, zt + 0.35, true, true)
    const n = detail ? 13 : 4
    for (const [a, b] of [[pr[0], pr[1]], [pr[1], pr[2]]] as [XY, XY][]) {
      const Lp = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let k = 1; k < n; k++) { const z = Z_WING + ((zt - Z_WING) * k) / n; panel(wall, a, b, 0, Lp, z, z + (detail ? 0.1 : 0.16), 0.06) }
    }
    if (detail) box(wall, AX - 0.08, y - 1.36, AX + 0.08, y - 1.2, Z_WING - 0.6, zt)
  }

  // ------------------------------------------------------------ the entrance wing and portal
  {
    const { x0, x1, y0 } = WING
    const r: XY[] = [[x0, y0], [x1, y0], [x1, -22.0], [15.4, -22.0], [15.4, HALL.y0], [x0, HALL.y0]]
    prism(wall, r, 0, Z_WING, false)
    cap(roof, r, Z_WING - 0.4)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      relief(wall, a, b, 0, L, Z_WING - 0.4, Z_WING, 0, -0.35, true)
    }
    // the front: the upper window band between two thin ledges that run round the corners, the cellar windows
    const a: XY = [x0, y0], b: XY = [x1, y0], PO = 4.65
    for (const [z, d] of [[5.6, 0.45], [6.8, 0.6]]) for (const [xa, xb] of [[x0 - d, AX - PO], [AX + PO, x1 + d]]) {
      prism(wall, rect(xa, y0 - d, xb, y0 + 0.1), z, z + 0.16, true, true)
      prism(wall, xa < 0 ? rect(xa, y0 + 0.1, x0 + 0.1, y0 + 4.6) : rect(x1 - 0.1, y0 + 0.1, xb, y0 + 4.6), z, z + 0.16, true, true)
    }
    for (const [s0, s1] of [[0.3, AX - PO - x0 - 0.1], [AX + PO - x0 + 0.1, x1 - x0 - 0.3]]) windowsAlong(win, a, b, s0, s1, 5, 1.15, 5.92, 6.62, 0.06)
    for (const [p, q] of [[[x0, y0 + 4.6], [x0, y0]], [[x1, y0], [x1, y0 + 4.6]]] as [XY, XY][]) windowsAlong(win, p, q, 0.2, 4.4, 3, 1.15, 5.92, 6.62, 0.06)
    for (const s of [2.2, x1 - x0 - 6.6]) windowsAlong(win, a, b, s, s + 4.8, 3, 1.25, GF + 0.35, GF + 1.05, 0.06)
    // the portal: two piers striped in clinker, the attic set back between them over a thin canopy
    const py = -30.4, TH = 3.2, W2 = 2.45
    const pa: XY = [AX - PO, py], pb: XY = [AX + PO, py]
    for (const s of [-1, 1]) box(wall, Math.min(AX + s * W2, AX + s * PO), py, Math.max(AX + s * W2, AX + s * PO), y0 + 0.3, 0, 9.0)
    prism(wall, rect(AX - W2, py + 0.35, AX + W2, y0 + 0.3), 7.0, 9.0, true, true)
    prism(wall, rect(AX - W2 - 0.35, py - 1.0, AX + W2 + 0.35, py + 0.4), 6.85, 7.05, true, true)
    // the doorway: dark clinker walls either side of a tall glazed door
    box(brick, AX - W2, py + 0.7, AX + W2, y0 + 0.1, 0, 7.0, false)
    const da: XY = [AX - W2, py + 0.7], db: XY = [AX + W2, py + 0.7]
    relief(wall, da, db, W2 - 1.05, W2 + 1.05, TH, 6.8, 0.06, 0, true)
    for (const [z0, z1] of detail ? [[TH + 0.2, 4.1], [4.2, 5.2], [5.45, 6.6]] : [[TH + 0.2, 5.2], [5.45, 6.6]]) for (const s of [-1, 1]) panel(win, da, db, W2 + Math.min(s * 0.08, s * 0.9), W2 + Math.max(s * 0.08, s * 0.9), z0, z1, 0.12)
    const nS = detail ? 3 : 2
    for (const c of [1.1, 2 * PO - 1.1]) for (let k = 0; k < nS; k++) {
      const s = c - 0.45 + (0.9 * (k + 0.5)) / nS
      panel(brick, pa, pb, s - 0.1, s + 0.1, TH + 0.6, 8.85, 0.06)
    }
    if (detail) {
      // the stepped ornament over the canopy, and the pier lamps
      const aa: XY = [AX - W2, py + 0.35], ab: XY = [AX + W2, py + 0.35]
      for (let k = 0; k < 7; k++) for (const s of [-1, 1]) { const w = 0.2 + k * 0.06, c = W2 + s * (0.15 + w / 2); panel(brick, aa, ab, c - w / 2, c + w / 2, 7.25 + k * 0.22, 7.32 + k * 0.22, 0.06) }
      for (const c of [1.1, 2 * PO - 1.1]) relief(metal, pa, pb, c - 0.16, c + 0.16, 5.75, 6.05, 0.3, 0, true, true)
    }
    // the stair of twelve risers between banded cheek walls, its three lowest treads running out before them
    const yT = -30.9, yB = -34.9, n = detail ? 12 : 6, CY = -34.0
    box(step, AX - W2, yT, AX + W2, py + 0.7, 0, TH)
    for (let k = 0; k < n - 1; k++) {
      const ya = yB + ((yT - yB) * k) / (n - 1), yb = yB + ((yT - yB) * (k + 1)) / (n - 1), wide = ya < CY - 0.15 ? 3.5 : W2
      box(step, AX - wide, ya, AX + wide, wide > W2 ? Math.min(yb, CY) : yb, 0, GF + ((TH - GF) * (k + 1)) / n)
      if (wide > W2 && yb > CY) box(step, AX - W2, CY, AX + W2, yb, 0, GF + ((TH - GF) * (k + 1)) / n)
    }
    for (const s of [-1, 1]) {
      banded(Math.min(AX + s * W2, AX + s * 4.45), Math.max(AX + s * W2, AX + s * 4.45), CY, py + 0.05, GF - 0.2, 3.9, 'sew')
      if (detail) bar(metal, [AX + s * (W2 - 0.12), yT, TH + 0.9], [AX + s * (W2 - 0.12), CY + 0.1, GF + 1.3], 0.07)
    }
    // the low banded stair wall in the corner with the round block (way/204828560)
    banded(-7.6, -7.0, -28.5, -23.4, GP, 3.1, 'wse')
  }

  // ------------------------------------------------------------ the round-ended blocks on the promenade side
  {
    const R = 5.5, sg = detail ? 10 : 6
    const half = (y0: number, y1: number, x1: number, o: number): XY[] => {
      // from the wing wall round the west end; o grows the plan for the roof slab
      const pts: XY[] = [[x1, y0 - o], [x1, y1 + o]], cx = -18.6 + R, ym = (y0 + y1) / 2, rx = R + o, ry = (y1 - y0) / 2 + o
      for (let k = 0; k <= sg; k++) { const t = Math.PI / 2 + (Math.PI * k) / sg; pts.push([cx + rx * Math.cos(t), ym + ry * Math.sin(t)]) }
      return pts
    }
    for (const [y0, y1, x1] of [[-23.3, -11.7, WING.x0], [14.2, 24.9, HALL.x0]] as [number, number, number][]) {
      const r = half(y0, y1, x1, 0)
      walls(wall, r, 0, Z_RB - 0.3)
      prism(wall, half(y0, y1, x1, 0.7), Z_RB - 0.35, Z_RB, true, true)
      cap(roof, half(y0, y1, x1, -0.5).map(([x, y]) => [x === x1 ? x1 - 0.4 : x, y] as XY), Z_RB + 0.06)
      for (let i = 1; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (L < 4) { if (i % 2 === 0 || !detail) { panel(win, a, b, 0.12, L - 0.12, 4.6, 7.2, 0.06) } }
        else if (y0 < 0 && i === r.length - 1) windowsAlong(win, a, b, 0.2, L - 1.6, 2, 1.8, 4.6, 7.2, 0.06)
      }
    }
    if (detail) for (const [y0, y1, x1] of [[-23.3, -11.7, WING.x0], [14.2, 24.9, -8.6]] as [number, number, number][]) {
      const r = half(y0, y1, x1, 0.45)
      for (let i = 1; i < r.length; i++) if (i > 0) rail(metal, r[i], r[(i + 1) % r.length], Z_RB)
    }
  }

  // ------------------------------------------------------------ the glass restaurant with its curved roof
  {
    const { x0, y0, y1 } = GR, x1 = HALL.x0, n = detail ? 10 : 5
    const ox = x0 - 1.0, zr = (x: number) => { const t = Math.max(0, Math.min(1, (x - ox) / (x1 - ox))); return Z_GR0 + (Z_GR1 - Z_GR0) * t + 0.35 * Math.sin(t * Math.PI * 2 - Math.PI * 0.5) * t }
    box(wall, x0, y0, x1, y1, 0, Z_GB)
    prism(wall, rect(x0 - 0.5, y0, x1, y1), Z_GB, Z_GB + 0.25, true, true)
    windowsAlong(win, [x0, y1], [x0, y0], 0.6, y1 - y0 - 0.6, 8, 1.9, 4.0, 6.9, 0.06)
    // the glass front leans out under the eave
    const gb = x0 + 0.2, gt = x0 - 0.5, zg = Z_GB + 0.25
    const ya = y0 + 0.1, yb = y1 - 0.1
    face(win, [[gb, ya, zg], [gb, yb, zg], [gt, yb, zr(gt) - 0.25], [gt, ya, zr(gt) - 0.25]], [-1, 0, -0.15])
    for (let k = 0; k < n; k++) {
      const xa = ox + ((x1 - ox) * k) / n, xb = ox + ((x1 - ox) * (k + 1)) / n, za = zr(xa), zb = zr(xb), t = 0.25, o = 0.6
      face(roof, [[xa, y0 - o, za], [xb, y0 - o, zb], [xb, y1 + o, zb], [xa, y1 + o, za]], [-(zb - za), 0, xb - xa])
      face(metal, [[xa, y0 - o, za - t], [xa, y1 + o, za - t], [xb, y1 + o, zb - t], [xb, y0 - o, zb - t]], [zb - za, 0, -(xb - xa)])
      for (const y of [y0 - o, y1 + o]) face(metal, [[xa, y, za - t], [xb, y, zb - t], [xb, y, zb], [xa, y, za]], [0, y < 0 ? -1 : 1, 0])
      // the glazed end walls under the curve
      for (const y of [ya, yb]) {
        const xs = Math.max(gt, xa)
        if (xb <= xs) continue
        const foot = (x: number) => Math.max(x, gb)
        face(win, [[foot(xs), y, zg], [foot(xb), y, zg], [xb, y, zb - t], [xs, y, zr(xs) - t]], [0, y < 0 ? -1 : 1, 0])
      }
    }
    face(metal, [[ox, y0 - 0.6, Z_GR0 - 0.25], [ox, y1 + 0.6, Z_GR0 - 0.25], [ox, y1 + 0.6, zr(ox)], [ox, y0 - 0.6, zr(ox)]], [-1, 0, 0])
    const m = detail ? 12 : 6
    for (let k = 0; k <= m; k++) { const y = ya + 0.16 + ((yb - ya - 0.32) * k) / m; bar(metal, [gb - 0.12, y, zg], [gt - 0.12, y, zr(gt) - 0.3], detail ? 0.12 : 0.18) }

    // past the restaurant the roof runs on over the open terrace to the round stair tower, its end cut at a slant
    const c0 = -8.0, c1 = -2.0, cz = (x: number) => 12.1 + ((x - c0) / (c1 - c0)) * 0.75, cy = (x: number) => 31.3 + ((x - c0) / (c1 - c0)) * 3.0
    const cr: V3[] = [[c0, y1 + 0.6, cz(c0)], [c1, y1 + 0.6, cz(c1)], [c1, cy(c1), cz(c1)], [c0, cy(c0), cz(c0)]]
    face(roof, cr, [-0.125, 0, 1])
    face(metal, cr.map(([x, y, z]) => [x, y, z - 0.3] as V3), [0.125, 0, -1])
    for (let i = 0; i < 4; i++) {
      const a = cr[i], b = cr[(i + 1) % 4]
      face(metal, [[a[0], a[1], a[2] - 0.3], [b[0], b[1], b[2] - 0.3], b, a], [b[1] - a[1], a[0] - b[0], 0])
    }
    const tx = -4.9, ty = 29.2, tr = 1.75, ts = detail ? 16 : 10
    // its wall ends inside the sloping roof, not over it
    const tp = (k: number): XY => [tx + tr * Math.cos((2 * Math.PI * k) / ts), ty + tr * Math.sin((2 * Math.PI * k) / ts)]
    for (let k = 0; k < ts; k++) {
      const a = tp(k), b = tp(k + 1)
      face(wall, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], cz(b[0]) - 0.15], [a[0], a[1], cz(a[0]) - 0.15]], [b[1] - a[1], a[0] - b[0], 0])
    }
    for (const [x, y] of [[c0 + 0.4, 24.3], [c0 + 0.4, 19.5]]) bar(metal, [x, y, Z_RB], [x, y, cz(x) - 0.25], 0.2)
    // the stair winding once round it, from a landing on the block's wall up to the roof terrace
    const ns = detail ? 32 : 12, zA = 2.4, zB = Z_RB, r0 = tr - 0.1, r1 = 2.85
    const pt = (k: number, r: number): XY => { const t = -Math.PI / 2 - (2 * Math.PI * k * 0.94) / ns; return [tx + r * Math.cos(t), ty + r * Math.sin(t)] }
    for (let k = 0; k < ns; k++) {
      const z = zA + ((zB - zA) * k) / ns
      prism(metal, [pt(k, r1), pt(k, r0), pt(k + 1, r0), pt(k + 1, r1)], z, z + (zB - zA) / ns + 0.1, true, true)
      if (detail && k % 2 === 0) {
        const a = pt(k, r1 - 0.05), b = pt(k + 2, r1 - 0.05), dz = ((zB - zA) * 2) / ns
        bar(metal, [a[0], a[1], z + 0.2], [a[0], a[1], z + 1.15], 0.06)
        bar(metal, [a[0], a[1], z + 1.2], [b[0], b[1], z + dz + 1.2], 0.07)
      }
    }
    prism(metal, rect(tx - 0.1, 24.85, tx + 1.2, ty - tr + 0.2), zA - 0.05, zA + 0.12, true, true)
    prism(metal, rect(tx - 1.2, 24.85, tx - 0.15, ty - tr - 0.05), zB - 0.1, zB + 0.1, true, true)
  }

  // ------------------------------------------------------------ the promenade terrace (way/204828568) and its stair
  {
    const X0 = -23.7, y0 = -19.1, y1 = 18.6, g0 = -2.4, g1 = 2.6, sx = -21.1
    for (const [a, b] of [[y0, g0], [g1, y1]]) {
      box(roof, X0 + 0.5, a + (a === y0 ? 0.5 : 0.3), GR.x0, b - (b === y1 ? 0.5 : 0.3), 0, Z_PT)
      banded(X0, X0 + 0.5, a, b, GP - 0.2, Z_PTP, 'w')
    }
    box(roof, sx, g0 - 0.3, GR.x0, g1 + 0.3, 0, Z_PT) // out to the side floors: they end 0.3 short for the cheek walls
    banded(X0 + 0.5, -15.5, y0, y0 + 0.5, GP - 0.2, Z_PTP, 's')
    banded(X0 + 0.5, -15.5, y1 - 0.5, y1, GP - 0.2, Z_PTP, 'n')
    for (const [a, b, k] of [[g0 - 0.3, g0 + 0.2, 'n'], [g1 - 0.2, g1 + 0.3, 's']] as [number, number, string][]) banded(X0 + 0.5, sx, a, b, GP, Z_PTP, k)
    flight(-25.0, sx, g0 + 0.2, g1 - 0.2, GP, Z_PT, detail ? 12 : 6)
    // the long awning over its southern half, as the 2024 surface model and orthophoto show it
    prism(wall, rect(-22.6, -14.9, -17.6, -2.7), 5.75, 5.95, true, true)
    for (const x of [-22.4, -17.8]) for (const y of [-14.7, -8.8, -2.9]) bar(wall, [x, y, Z_PT], [x, y, 5.75], 0.14)
  }

  // ------------------------------------------------------------ the garden front: veranda, two terraces, two flights
  {
    const S = 2.4, F = 0.8, T = 0.55, E = 14.2, J = 9.9 // half the stair, the flank walls, a wall's thickness, the terrace's half length, the jog
    const v0 = -12.9, v1 = 13.8
    // the glazed veranda under its thin dark eave
    face(win, [[VX, v0, Z_UP], [VX, v1, Z_UP], [VX, v1, 7.75], [VX, v0, 7.75]], [1, 0, 0]) // its ends close against the garden blocks
    const e: V3[] = [[HALL.x1, v0, 8.2], [VX + 0.7, v0, 7.8], [VX + 0.7, v1, 7.8], [HALL.x1, v1, 8.2]]
    face(roof, e, [0.08, 0, 1])
    face(metal, e.map(([x, y, z]) => [x, y, z - 0.22] as V3), [-0.08, 0, -1])
    face(metal, [[VX + 0.7, v0, 7.58], [VX + 0.7, v1, 7.58], [VX + 0.7, v1, 7.8], [VX + 0.7, v0, 7.8]], [1, 0, 0])
    const va: XY = [VX, v0], vb: XY = [VX, v1], VL = v1 - v0, m = detail ? 13 : 6
    for (let k = 1; k < m; k++) relief(wall, va, vb, (k * VL) / m - 0.06, (k * VL) / m + 0.06, Z_UP, 7.6, 0.07, 0, false)
    for (const z of detail ? [6.2, 6.9] : [6.5]) panel(wall, va, vb, 0, VL, z, z + (detail ? 0.08 : 0.14), 0.13)
    // five double doors under the hall's five windows
    for (let k = -2; k <= 2; k++) {
      const c = YC - v0 + k * 3.92
      relief(wall, va, vb, c - 1.0, c + 1.0, Z_UP, 6.0, 0.2, 0, true)
      if (detail) { for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const u = c + s * 0.48; panel(win, va, vb, u - 0.38, u + 0.38, Z_UP + 0.35 + j * 0.62, Z_UP + 0.85 + j * 0.62, 0.26) } }
      else panel(win, va, vb, c - 0.8, c + 0.8, Z_UP + 0.5, 5.8, 0.26)
    }
    // floors: the lower terrace, the upper one (narrow by the stair, deeper in front of the garden blocks)
    box(step, VX - 0.5, YC - E + 0.3, 28.4, YC + E - 0.3, 0, Z_LOW)
    box(step, HALL.x1 - 0.5, YC - S - 0.1, 21.95, YC + S + 0.1, 0, Z_UP)
    for (const s of [-1, 1]) {
      const yy = (a: number, b: number): [number, number] => s < 0 ? [YC - b, YC - a] : [YC + a, YC + b]
      const N = s < 0 ? 's' : 'n', I = s < 0 ? 'n' : 's' // the outward and the stair side
      const [a0, a1] = yy(S + 0.1, E - 0.8); box(step, HALL.x1 - 0.5, a0, 22.3, a1, 0, Z_UP)
      const [b0, b1] = yy(J + 0.1, E - 0.3); box(step, 22.3, b0, 24.1, b1, 0, Z_UP)
      const W = (xa: number, xb: number, p: number, q: number, zs: number, zt: number, sides: string) => { const [c, d] = yy(p, q); banded(xa, xb, c, d, zs, zt, sides) }
      // the upper wall: flank beside the stair, the middle stretch, the jog, the end stretch, the return to the block
      W(21.95, 24.4, S, S + F, Z_LOW - 0.1, Z_UPP, 'e' + N + I)
      W(22.15, 22.7, S + F, J, Z_LOW - 0.1, Z_UPP, 'e')
      W(22.15, 24.5, J, J + T, Z_LOW - 0.1, Z_UPP, 'e' + I)
      W(23.95, 24.5, J + T, E, Z_LOW - 0.1, Z_UPP, 'e' + N)
      W(GX, 23.95, E - T, E, GG, Z_UPP, N)
      // the lower wall: flank, front, return
      W(28.05, 31.4, S, S + F, GG - 0.1, Z_LOWP, 'e' + N + I)
      W(28.05, 28.6, S + F, E, GG - 0.1, Z_LOWP, 'e' + N)
      W(24.5, 28.05, E - T, E, GG - 0.1, Z_LOWP, N)
      // the handrails on the flanks
      const yh = YC + s * (S - 0.14)
      if (detail) {
        bar(metal, [22.0, yh, Z_UP + 0.9], [24.7, yh, Z_LOW + 0.95], 0.07)
        bar(metal, [28.6, yh, Z_LOW + 0.9], [31.7, yh, GG + 0.95], 0.07)
        for (const [x, z] of [[22.0, Z_UP], [24.7, Z_LOW], [28.6, Z_LOW], [31.7, GG]]) bar(metal, [x, yh, z - 0.05], [x, yh, z + 0.92], 0.06)
      }
      // the low planter wall before the garden block
      const [p0, p1] = yy(E, s < 0 ? 22.4 : 23.2)
      banded(23.3, 23.75, p0, p1, GG + 0.15, 1.65, 'e' + N)
      const pe = s < 0 ? p0 : p1 - 0.45
      banded(GX, 23.3, pe, pe + 0.45, GG + 0.15, 1.65, N)
      box(step, GX - 0.1, p0 + 0.1, 23.4, p1 - 0.1, 0, 1.2)
    }
    flight(24.6, 21.95, YC - S, YC + S, Z_LOW, Z_UP, detail ? 10 : 5, Z_LOW - 0.1)
    flight(31.8, 28.4, YC - S, YC + S, GG, Z_LOW, detail ? 12 : 6)
  }

  // ------------------------------------------------------------ the garden blocks either side of the veranda, and the service wing
  {
    prism(wall, [[15.4, -22.0], [GX, -22.0], [GX, -12.9], [HALL.x1, -12.9], [HALL.x1, HALL.y0], [15.4, HALL.y0]], 0, Z_SLAB, false)
    prism(wall, [[HALL.x0, HALL.y1], [HALL.x1, HALL.y1], [HALL.x1, 13.8], [GX, 13.8], [GX, 24.6], [HALL.x0, 24.6]], 0, Z_SLAB, false)
    // the flat roof slabs standing 0.7 m out, white-edged round a grey felt
    const slab = (x0: number, x1: number, y0: number, y1: number) => prism(wall, rect(x0, y0, x1, y1), Z_SLAB, Z_SLAB + 0.32, true, true)
    slab(15.4, GX + 0.7, -22.7, -12.2)
    slab(HALL.x0, GX + 0.7, HALL.y1, 25.2)
    slab(HALL.x1 + 0.36, GX + 0.7, 13.1, HALL.y1)
    cap(roof, rect(15.8, -21.4, 22.2, -13.9), Z_SLAB + 0.38)
    cap(roof, rect(10.8, 15.4, 22.2, 24.0), Z_SLAB + 0.38)
    cap(roof, rect(HALL.x0 + 0.2, 21.3, 10.8, 24.0), Z_SLAB + 0.38)
    // three broad windows to the garden on each, with their bars, over a sill
    for (const [y0, y1] of [[-22.0, -12.9], [13.8, 24.6]]) {
      const a: XY = [GX, y0], b: XY = [GX, y1], c = (Math.max(y0, -21.2) + Math.min(y1, 23.4)) / 2 - y0
      for (let k = -1; k <= 1; k++) {
        const u = c + k * 2.35
        panel(win, a, b, u - 0.98, u + 0.98, 4.75, 7.3, 0.06)
        if (detail) for (const z of [5.85, 6.35, 6.85]) panel(wall, a, b, u - 0.98, u + 0.98, z, z + 0.1, 0.12)
      }
      relief(wall, a, b, c - 3.5, c + 3.5, 4.5, 4.7, 0.2, 0, true, true)
    }
    // the taller service block behind the hall, striped like it, and the yard side's small windows
    box(wall, HALL.x0, HALL.y1, 10.5, 21.0, Z_SLAB, Z_SERV2, false)
    cap(roof, rect(HALL.x0, HALL.y1, 10.5, 21.0), Z_SERV2 - 0.3)
    for (const [a, b] of [[[10.5, HALL.y1], [10.5, 21.0]], [[10.5, 21.0], [HALL.x0, 21.0]], [[HALL.x0, 21.0], [HALL.x0, HALL.y1]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      relief(wall, a, b, 0, L, Z_SERV2 - 0.3, Z_SERV2, 0, -0.3, true)
      for (const z of [11.2, 10.2, 9.2]) panel(brick, a, b, 0, L, z, z + (detail ? 0.18 : 0.28), 0.06)
    }
    windowsAlong(win, [GX, 24.6], [HALL.x0, 24.6], 4.0, 18.0, 4, 1.3, 5.2, 6.4, 0.06)
  }

  if (detail) sign(metal)
  return [
    { part: wall, material: finish('kurhaus-white', 0xf1eee6) },
    { part: brick, material: finish('kurhaus-brick', 0x86544a) },
    { part: win, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: step, material: finish('kurhaus-granite', 0xc3c0ba) },
    { part: metal, material: finish('kurhaus-metal', 0x5c6468, 0.6) },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-kurhaus-warnemuende', 'Kurhaus Warnemünde', build(false), build(true), {
    frame: 'x east, y north, z up; metres; bearing 66.6; origin on the lowest ground under the outline',
    anchor: [54.179288, 12.079502],
    bearing: 66.6,
  })
}
