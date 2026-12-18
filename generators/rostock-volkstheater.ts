/**
 * Volkstheater Rostock, Großes Haus (Patriotischer Weg 33, Rostock):
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-volkstheater.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-volkstheater.glb, the low model;
 * - models/rostock-volkstheater.detail.glb: the foyer's glazing in its nine
 *   bays with a transom and the frame, the sign plate's dark edge, the office block's windows one by one between brick
 *   piers, the fire escape and its door on the brick block, the roof box's
 *   railing cage, the stage tower's vents, the street house's windows per
 *   storey and its dormers' windows.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 22 (the OSM
 * parts are drawn on a grid turned 22 degrees east of north). Anchor = the
 * centroid of the OSM outline way/33811176, lng 12.118404, lat 54.091086.
 * z = 0 is the lowest ground under the outline: the pavement of
 * Patriotischer Weg along the north front. The site rises about 6.5 m to
 * the south: the forecourt at the south-west corner is at z = 6.0-6.4, so
 * the south and west walls run down into the hill (STYLE "Ground").
 *
 * One building, everything that meets above ground: the theatre grew out of
 * the 1908 restaurant "Philharmonie" and its 1909 hall, converted to a
 * theatre in 1942-43 (Werry Roth: magazines, dressing rooms, a foyer and a
 * new stage house) and modernised in 1975-77 with a new entrance and a
 * theatre café (de.wikipedia, Volkstheater Rostock). From the north: the
 * street house on Patriotischer Weg (a mansard front with two big dormers);
 * the old hall behind it under a low barrel roof; the white stage tower;
 * the tall, blank brick block with its rounded south end; and on the
 * forecourt the 1970s foyer, a white box raised over a recessed ground
 * floor, with a band of glazing round it and VOLKSTHEATER on its fascia.
 * Low service wings fill the rest of the outline.
 *
 * Identity, in order: the white foyer box, read top down as a white fascia
 * with the black VOLKSTHEATER letters, the tall glass band, a white band
 * under it and the dark ground floor set 2 m back, so the box hovers; the
 * tall tan-orange brick block with the rounded south end, blank but for a
 * fire escape (lighter than the dark red-brown brick of the ground floor and
 * the office block);
 * the white stage tower standing over the low wings; the three-storey
 * office block between foyer and brick block, white spandrel bands over
 * brick; the barrel roof of the old hall and the mansard street front.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): the outline way/33811176
 *    (amenity=theatre, height 22.1 m, wikidata Q1805969) and its
 *    building:parts, drawn here as they are mapped (in the turned frame):
 *    633532395 and 633532394 (glass, white, min_height 4, height 10: the
 *    foyer), 633532387 (brick, 22.1 m: the brick block with the rounded
 *    end), 633532385 (brick, 24 m: its stair tower), 633532378 (white
 *    brick, 24 m: the stage tower), 633532388 and 633532389 (brick, 5 m),
 *    633532380, 633532386, 633532384, 633532373 (flat, 7-9 m),
 *    633532382 (round roof: the old hall), 633532383 and 633532376
 *    (gabled). The strip along Patriotischer Weg (x -2.5..34, y 25.4..35.6)
 *    is in the outline but in no part: the street house.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Every roof height below
 *    is read from it (the roof over the lowest ground, 4.84 m above sea
 *    level); OSM's heights are a few metres low throughout.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan, the roof colours
 *    (white foyer, stage tower and south wing; grey brick-block, hall and
 *    street roofs), the stage tower's roof vents, the hall's barrel and the
 *    two dormers on the street front.
 *  - Photos (Wikimedia Commons, licences checked with the Commons API):
 *    MyRobotron, "Vorplatz Volkstheater Rostock.JPG", 2015, CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Vorplatz_Volkstheater_Rostock.JPG
 *      (from the forecourt, south: the foyer's south face square on, its
 *      west face edge on, the brick block's rounded end and west face with
 *      the fire escape, the office block's bands; used for the foyer's
 *      bands, scaled by its 13.5 m face: fascia 1.8 m, glass 2.85 m with
 *      nine bays, bottom band 1.15 m, the ground floor under it 3.1 m; the
 *      columns; the brick colour);
 *    MABE3333, "Wasserspiel Volkstheater Rostock.jpg", 2009, CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Wasserspiel_Volkstheater_Rostock.jpg
 *      (the foyer from the south-west before its fascia was painted white;
 *      the brick block's banded brick).
 *  - Published: de.wikipedia.org/wiki/Volkstheater_Rostock (history above).
 *
 * Heights, z over the north pavement (DOM roof minus 2.6 m):
 *  - measured: foyer box 14.9, its north wing 13.6, the office block 13.3,
 *    the brick wings 388/389 10.6-10.8, the brick block 20.6 and its roof
 *    box 22.0, the stair tower 24.0, the stage tower 22.2, the low wings
 *    9.2-10.8, the hall 10.8 at the springing and 13.3 at the crown, the
 *    gabled wings' eaves and ridges (383: 14.8/16.2, 376: 14.2/15.3), the
 *    street house 19.0 (its east end 15.8, front strip 12.8);
 *  - measured from the 2015 photo: the foyer's bands and ground floor (as
 *    above), the office block's bands;
 *  - estimated: the street house's mansard (front wall to 16.2, slope to
 *    19.0) and dormers (6.5 m wide in the orthophoto), the foyer ground
 *    floor's 2 m recess, the column spacing where lamps hide them.
 *
 * Look-only (not relied on): A.Savin, "Rostock asv2018-05 img56
 *   hospital.jpg", FAL (not the theatre, checked for the neighbourhood).
 *
 * Doubts: no licensed photo shows the north (Patriotischer Weg) front, the
 * east side or the stage tower's walls, so the street house's facade is
 * drawn plain (rendered walls, windows in grouped panels per bay, its
 * colour a guess), and the stage tower, the hall and the east and south
 * wings are plain walls with no openings. Openverse (Flickr) was throttled
 * when this was built and could not be searched. The 1 m surface model
 * blurs the mansard and the dormers; their form is estimated. The sign is
 * drawn as letters (lettering kit), the face people know the theatre by;
 * the letters' cut is a plain bold sans from the photo, not the exact
 * typeface. The camera of the 2015 photo is estimated at about (-45, -75)
 * in this frame (south-west, about 30 m from the foyer). The 2028 replacement theatre is a separate building elsewhere.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { Pen, strokes, type Pt } from './lettering'
import { backBand, faceAt, faceBox, panel, poly, prism, rect, type Face, type Mat, type XY } from './rostock-steintor'

// Ground over z = 0 (bare earth): the north pavement 0, the forecourt 6.0-6.4.
export const ground = (y: number) => (y >= 0 ? Math.max(0, 2.9 - 0.08 * y) : 2.9 - 0.105 * y)

/** The four faces of a box x0..x1, y0..y1: origin at the face's left end seen from outside. */
function faces(x0: number, x1: number, y0: number, y1: number) {
  return {
    S: { f: faceAt(x0, y0, 0, -1), L: x1 - x0 },
    E: { f: faceAt(x1, y0, 1, 0), L: y1 - y0 },
    N: { f: faceAt(x1, y1, 0, 1), L: x1 - x0 },
    W: { f: faceAt(x0, y1, -1, 0), L: y1 - y0 },
  }
}

/** Walls of a convex ring from z0 to z1, the roof cap in `top`. */
function block(wall: Part, top: Part | null, ring: XY[], z0: number, z1: number) {
  prism(wall, ring, z0, z1, false)
  if (top) poly(top, ring.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
}

/** A flat-roof coping on a convex ring: a lip `o` out, h deep, its top `w` wide. */
function coping(p: Part, ring: XY[], z: number, h = 0.35, o = 0.1, w = 0.35) {
  const out = offset(ring, o), inn = offset(ring, -w + o)
  prism(p, out, z - h, z + 0.1, false, false)
  const n = ring.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    poly(p, [[inn[i][0], inn[i][1], z + 0.1], [out[i][0], out[i][1], z + 0.1], [out[j][0], out[j][1], z + 0.1], [inn[j][0], inn[j][1], z + 0.1]], [0, 0, 1])
    // inner face of the lip, looking into the roof
    const a = inn[i], b = inn[j]
    const nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny)
    poly(p, [[b[0], b[1], z], [a[0], a[1], z], [a[0], a[1], z + 0.1], [b[0], b[1], z + 0.1]], [nx / l, ny / l, 0])
  }
}

/** Offset a convex counter-clockwise ring outward by d (inward if negative). */
function offset(ring: XY[], d: number): XY[] {
  const n = ring.length
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: XY = [e1[1], -e1[0]], n2: XY = [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]])
    const k = d / Math.max(0.2, m[0] * n1[0] + m[1] * n1[1])
    return [p[0] + m[0] * k, p[1] + m[1] * k] as XY
  })
}
const norm = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** An octagonal column at (x, y), radius r, z0..z1. */
function column(p: Part, x: number, y: number, r: number, z0: number, z1: number) {
  const ring: XY[] = []
  for (let k = 0; k < 8; k++) { const a = ((k + 0.5) / 8) * 2 * Math.PI; ring.push([x + r * Math.cos(a), y + r * Math.sin(a)]) }
  prism(p, ring, z0, z1, false)
}

/** Window panels along a face: n panels of width w evenly between u0 and u1. */
function panels(p: Part, f: Face, u0: number, u1: number, n: number, w: number, z0: number, z1: number, off = 0.04) {
  const step = (u1 - u0) / n
  for (let i = 0; i < n; i++) {
    const c = u0 + step * (i + 0.5)
    panel(p, f, rect(c - w / 2, c + w / 2, z0, z1), off)
  }
}

// The brick block 633532387: x -20.8..-8.3, its south end a semicircle about (-14.55, -32.1).
const BX0 = -20.8, BX1 = -8.3, BY1 = 12.0, BCY = -32.1, BR = (BX1 - BX0) / 2, BCX = (BX0 + BX1) / 2
function brickRing(seg: number): XY[] {
  const r: XY[] = [[BX1, BCY], [BX1, BY1], [BX0, BY1], [BX0, BCY]]
  for (let k = 1; k < seg; k++) { const a = Math.PI + (k / seg) * Math.PI; r.push([BCX + BR * Math.cos(a), BCY + BR * Math.sin(a)]) }
  return r
}

// ---------------------------------------------------------------- the sign: VOLKSTHEATER on the foyer's fascia
// Bold sans capitals (photo): centre-lines in cap-height units.
const GLYPHS: Record<string, { w: number; draw: (p: Pen) => void }> = {
  V: { w: 0.62, draw: (p) => { p.moveTo([0, 1]).lineTo([0.31, 0]).lineTo([0.62, 1]) } },
  O: { w: 0.72, draw: (p) => { p.circle([0.36, 0.5], 0.36, 0.5, 14) } },
  L: { w: 0.44, draw: (p) => { p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.44, 0]) } },
  K: { w: 0.56, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.56, 1]).lineTo([0, 0.4]); p.moveTo([0.2, 0.6]).lineTo([0.58, 0]) } },
  S: { w: 0.52, draw: (p) => { p.moveTo([0.5, 0.86]).cubicTo([0.4, 1.02], [0.02, 1.02], [0.02, 0.76], 5).cubicTo([0.02, 0.5], [0.52, 0.52], [0.52, 0.25], 6).cubicTo([0.52, -0.02], [0.1, -0.02], [0, 0.13], 5) } },
  T: { w: 0.6, draw: (p) => { p.moveTo([0, 1]).lineTo([0.6, 1]); p.moveTo([0.3, 1]).lineTo([0.3, 0]) } },
  H: { w: 0.58, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.58, 0]).lineTo([0.58, 1]); p.moveTo([0, 0.52]).lineTo([0.58, 0.52]) } },
  E: { w: 0.46, draw: (p) => { p.moveTo([0.46, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.46, 0]); p.moveTo([0, 0.52]).lineTo([0.4, 0.52]) } },
  A: { w: 0.66, draw: (p) => { p.moveTo([0, 0]).lineTo([0.33, 1]).lineTo([0.66, 0]); p.moveTo([0.13, 0.36]).lineTo([0.53, 0.36]) } },
  R: { w: 0.52, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).arc([0.26, 0.74], -Math.PI, 6).lineTo([0, 0.48]); p.moveTo([0.22, 0.48]).lineTo([0.54, 0]) } },
}
const STROKE = 0.19, GAP = 0.13
function word(text: string): { pen: Pen; len: number } {
  const pen = new Pen()
  let u = STROKE / 2
  for (const ch of text) {
    const g = GLYPHS[ch], one = new Pen()
    g.draw(one)
    pen.add(one, u, 0)
    u += g.w + STROKE + GAP
  }
  return { pen, len: u - GAP - STROKE / 2 }
}
/** The letters on the foyer's south face (x0, y0 its south-west corner), baseline z0: u 1.4-7.9 m, cap 0.72 m. */
function sign(p: Part, x0: number, y0: number, z0: number, detail: boolean) {
  const U0 = 1.4, U1 = 7.9, cap = 0.72
  const { pen, len } = word('VOLKSTHEATER')
  const k = (U1 - U0) / (len * cap)
  const paths = pen.paths.map((path) => path.map(([u, v]) => [u * k, v] as Pt))
  strokes(p, paths, { width: STROKE, depth: 0.06 / cap, place: (u, v, w) => [x0 + U0 + u * cap, y0 - 0.01 - w * cap, z0 + v * cap] })
  if (detail) {
    // the plate's thin dark edge
    const b = new Pen()
    b.moveTo([U0 - 0.2, z0 - 0.2]).lineTo([U1 + 0.2, z0 - 0.2]).lineTo([U1 + 0.2, z0 + cap + 0.2]).lineTo([U0 - 0.2, z0 + cap + 0.2]).lineTo([U0 - 0.2, z0 - 0.2])
    strokes(p, b.paths, { width: 0.06, depth: 0.03, place: (u, v, w) => [x0 + u, y0 - 0.01 - w, v] })
  }
}

export function build(detail: boolean): Mat[] {
  const brick = new Part(), white = new Part(), dark = new Part(), roof = new Part(), win = new Part(), frame = new Part()

  // ------------------------------------------------------------ the foyer (1975-77)
  // Box 633532395: x -46.7..-33.2, y -33.4..-15, raised over the forecourt.
  const FX0 = -46.7, FX1 = -33.2, FY0 = -33.4, FY1 = -15.0
  const FTOP = 14.9, FBOT = 9.1, GLASS0 = FBOT + 1.15, GLASS1 = GLASS0 + 2.85
  block(white, white, rect(FX0, FX1, FY0, FY1), FBOT, FTOP)
  poly(white, rect(FX0, FX1, FY0, FY1).reverse().map(([x, y]) => [x, y, FBOT] as V3), [0, 0, -1])
  coping(frame, rect(FX0, FX1, FY0, FY1), FTOP, 0.2, 0.05, 0.3)
  const ff = faces(FX0, FX1, FY0, FY1)
  // the glass band round the south and west faces, and the south fascia's sign plate
  for (const s of [ff.S, ff.W]) {
    panel(win, s.f, rect(0.15, s.L - 0.15, GLASS0, GLASS1), 0.04)
    if (detail) {
      // nine bays on the south face (photo), the same rhythm on the west; a transom 0.5 m under the head
      const n = Math.round(s.L / 1.5)
      for (let i = 0; i <= n; i++) { const u = 0.15 + ((s.L - 0.3) * i) / n; faceBox(frame, s.f, u - 0.06, u + 0.06, GLASS0, GLASS1, 0.1, 0.0, false) }
      faceBox(frame, s.f, 0.15, s.L - 0.15, GLASS1 - 0.55, GLASS1 - 0.45, 0.1, 0.0, false)
      faceBox(frame, s.f, 0.15, s.L - 0.15, GLASS0, GLASS0 + 0.08, 0.1, 0.0, false)
      faceBox(frame, s.f, 0.15, s.L - 0.15, GLASS1 - 0.08, GLASS1, 0.1, 0.0, false)
    }
  }
  // the VOLKSTHEATER letters, dark on the white fascia (photo), on a thin dark-edged plate in the detail model
  sign(frame, FX0, FY0, GLASS1 + 0.55, detail)
  // the white band under the glass stands a little proud, so the box reads as one floating slab
  faceBox(white, ff.S.f, -0.05, ff.S.L + 0.05, FBOT, GLASS0, 0.08, -0.02)
  faceBox(white, ff.W.f, -0.05, ff.W.L + 0.05, FBOT, GLASS0, 0.08, -0.02)
  // the recessed ground floor, dark red-brown brick and glazed doors in shadow, 2 m behind the face
  const RX0 = FX0 + 2.0, RY0 = FY0 + 2.0
  block(dark, null, rect(RX0, FX1, RY0, FY1), 0, FBOT)
  const rf = faces(RX0, FX1, RY0, FY1)
  panel(win, rf.S.f, rect(3.2, 10.5, ground(RY0), ground(RY0) + 2.7), 0.04)
  panel(win, rf.W.f, rect(4.0, 11.0, ground(-22), ground(-22) + 2.4), 0.04)
  for (const u of [1.7, 4.8, 8.7, 12.6]) column(frame, FX0 + u, RY0 - 0.6, 0.2, ground(RY0) - 0.5, FBOT)
  for (const v of [5.5, 11.0]) column(frame, RX0 - 0.6, FY0 + v, 0.2, ground(FY0 + v) - 0.5, FBOT)

  // North wing of the foyer, 633532394: x -45.2..-29.6, y -15..-8, a lower white box with glass.
  const NX0 = -45.2, NX1 = -29.6, NY0 = -15.0, NY1 = -8.0, NTOP = 13.6
  block(white, white, rect(NX0, NX1, NY0, NY1), 0, NTOP)
  coping(frame, rect(NX0, NX1, NY0, NY1), NTOP, 0.2, 0.05, 0.3)
  const nf = faces(NX0, NX1, NY0, NY1)
  panel(win, nf.N.f, rect(0.4, nf.N.L - 0.4, 8.6, 11.4), 0.04)
  panel(win, nf.W.f, rect(0.4, nf.W.L - 0.4, 8.6, 11.4), 0.04)
  panel(win, nf.N.f, rect(1.0, nf.N.L - 1.0, ground(NY1) + 0.6, ground(NY1) + 2.8), 0.04)
  if (detail) for (const s of [nf.N, nf.W]) {
    const n = Math.round(s.L / 1.5)
    for (let i = 1; i < n; i++) { const u = 0.4 + ((s.L - 0.8) * i) / n; faceBox(frame, s.f, u - 0.06, u + 0.06, 8.6, 11.4, 0.1, 0.0, false) }
  }

  // The office block (633532394's east pieces): three storeys, white bands over brick.
  const OTOP = 13.3
  const offA = rect(-33.2, -29.8, -31.6, -14.7), offB = rect(-29.8, -20.8, -21.4, -14.7)
  block(dark, white, offA, 0, OTOP)
  block(dark, white, offB, 0, OTOP)
  coping(frame, offA, OTOP, 0.2, 0.05, 0.3)
  coping(frame, offB, OTOP, 0.2, 0.05, 0.3)
  // (its face to the forecourt, right of the foyer, is plain brick in the photo)
  // The brick wings 633532388 (north of the office) and 633532389 (south): the latter is the
  // three-storey block with white bands over brick seen from the forecourt (photo; DOM 13.4)
  block(dark, roof, rect(-29.6, -20.8, -14.7, -9.2), 0, 10.6)
  coping(frame, rect(-29.6, -20.8, -14.7, -9.2), 10.6, 0.2, 0.05, 0.3)
  const W89 = rect(-29.8, -20.9, -27.8, -21.4), T89 = 13.4
  block(dark, white, W89, 0, T89)
  coping(frame, W89, T89, 0.2, 0.05, 0.3)
  {
    const S = faces(-29.8, -20.9, -27.8, -21.4).S, g = ground(-27.8)
    for (const [z0, z1] of [[T89 - 1.3, T89 - 0.2], [10.2, 11.0], [g, g + 2.7]]) faceBox(white, S.f, 0, S.L, z0, z1, 0.06, -0.02, false)
    const n = detail ? 6 : 3, w = detail ? 0.95 : 2.2
    for (const [z0, z1] of [[11.1, T89 - 1.4], [g + 2.9, 10.1]]) panels(win, S.f, 0.3, S.L - 0.3, n, w, z0, z1)
    panel(win, S.f, rect(1.0, 3.4, g, g + 2.4), 0.09)
    if (detail) faceBox(frame, S.f, 0.3, S.L - 0.3, g + 2.7, g + 2.8, 0.9, 0.0)
  }

  // ------------------------------------------------------------ the brick block and its stair tower
  const BTOP = 20.6
  const bring = brickRing(detail ? 16 : 12)
  block(brick, roof, bring, 0, BTOP)
  coping(frame, bring, BTOP, 0.3, 0.06, 0.35)
  // the roof box over the north-west, with its railing cage (photo)
  block(brick, roof, rect(-20.3, -17.8, -15.5, -13.0), BTOP, 22.0)
  if (detail) {
    for (const [x, y] of [[-20.2, -15.4], [-17.9, -15.4], [-17.9, -13.1], [-20.2, -13.1]] as XY[]) block(frame, null, rect(x - 0.05, x + 0.05, y - 0.05, y + 0.05), 22.0, 23.1)
    for (const [x0, x1, y0, y1] of [[-20.25, -17.85, -15.45, -15.35], [-20.25, -17.85, -13.15, -13.05], [-20.25, -20.15, -15.45, -13.05], [-17.95, -17.85, -15.45, -13.05]]) block(frame, frame, rect(x0, x1, y0, y1), 23.0, 23.1)
  }
  // three white plant units on the roof (orthophoto)
  for (const y of [-3.9, -1.8, 0.3]) block(white, white, rect(-12.0, -10.3, y - 0.8, y + 0.8), BTOP, BTOP + 1.2)
  // the fire escape on the west face, south of the office block: a door 7.3 m up, a landing, a flight down
  {
    const W = faces(BX0, BX1, BCY, BY1).W // u runs south from y = 12
    const uDoor = 12.0 + 22.8, zDoor = T89 + 1.2
    panel(frame, W.f, rect(uDoor - 0.5, uDoor + 0.5, zDoor, zDoor + 2.3), 0.04)
    if (detail) {
      // the landing and the flight down to the office block's roof, as slabs with a rail on posts
      faceBox(frame, W.f, uDoor - 1.3, uDoor + 0.9, zDoor - 0.15, zDoor, 1.3, 0.0)
      const steps = 4
      for (let i = 0; i < steps; i++) {
        const u = uDoor - 1.3 - (i + 1) * 0.55, z = zDoor - (i + 1) * 0.3
        faceBox(frame, W.f, u, u + 0.55, z - 0.06, z, 1.1, 0.0)
      }
      faceBox(frame, W.f, uDoor - 1.3 - steps * 0.55, uDoor + 0.9, zDoor + 1.0, zDoor + 1.06, 1.3, 1.24, false)
      for (const u of [uDoor + 0.85, uDoor - 1.3, uDoor - 1.3 - steps * 0.55]) faceBox(frame, W.f, u - 0.04, u + 0.04, T89, zDoor + 1.06, 1.3, 1.22)
    }
  }
  // the stair tower 633532385
  // (its east face stops at the old gabled block's west wall, x -8.2, so their south faces do not overlap)
  block(brick, roof, rect(-14.3, -8.2, 4.2, 14.8), 0, 24.0)
  coping(frame, rect(-14.3, -8.2, 4.2, 14.8), 24.0, 0.3, 0.06, 0.35)
  // the low wing 633532384 north of it
  block(white, roof, rect(-20.7, -14.3, 12.0, 18.2), 0, 6.8)
  block(white, roof, rect(-14.3, -8.1, 14.8, 18.2), 0, 6.8)

  // ------------------------------------------------------------ the stage tower 633532378 (white brick)
  const STOP = 22.2
  const st = rect(2.1, 20.1, -14.3, -2.0)
  block(white, white, st, 0, STOP)
  block(white, white, rect(2.0, 6.9, -17.0, -14.3), 0, STOP)
  block(white, white, rect(16.6, 20.0, -16.8, -14.3), 0, STOP)
  coping(frame, st, STOP, 0.3, 0.06, 0.35)
  // the roof vents (orthophoto): five dark boxes
  for (const [x, y] of [[7.1, -5.0], [18.6, -5.6], [11.0, -7.4], [6.5, -10.7], [18.4, -11.3]] as XY[]) {
    block(frame, frame, rect(x - 0.8, x + 0.8, y - 0.65, y + 0.65), STOP, STOP + 0.9)
  }

  // ------------------------------------------------------------ low wings round the stage
  // 633532386 between the brick block and the stage tower
  block(white, white, rect(-8.3, 2.1, -13.3, 4.2), 0, 9.6)
  // 633532380: the south and east wing (white roof), its south edge stepped as mapped
  const S80 = 10.8
  // [x0, x1, south edge, north edge]
  const southSteps: [number, number, number, number][] = [
    [-8.4, -1.6, -22.0, -13.3], [-1.6, 2.1, -21.4, -13.3], [2.1, 4.3, -21.4, -14.3], [4.3, 9.4, -23.1, -14.3],
    [9.4, 15.7, -25.1, -14.3], [15.7, 20.6, -23.2, -14.3], [20.1, 27.7, -21.8, -2.0], [27.7, 32.5, -25.3, -2.0],
  ]
  for (const [x0, x1, y0, y1] of southSteps) {
    block(white, white, rect(x0, x1, y0, y1), 0, S80)
    const S = faces(x0, x1, y0, y1).S
    faceBox(frame, S.f, -0.05, S.L + 0.05, S80 - 0.3, S80 + 0.1, 0.1, -0.05)
    backBand(frame, S.f, [[-0.05, S.L + 0.05, S80], [-0.05, S.L + 0.05, S80 + 0.1]], -0.05) // its back, over the roof
  }
  block(white, white, rect(20.1, 32.6, -2.0, 8.4), 0, S80)
  // the east coping, in two runs: the south wing's east wall is at x 32.5, the block north of it at 32.6
  for (const E of [faces(27.7, 32.5, -25.3, -2.0).E, faces(20.1, 32.6, -2.0, 8.4).E]) {
    faceBox(frame, E.f, -0.05, E.L + 0.05, S80 - 0.3, S80 + 0.1, 0.1, -0.05)
    backBand(frame, E.f, [[-0.05, E.L + 0.05, S80], [-0.05, E.L + 0.05, S80 + 0.1]], -0.05)
  }

  // ------------------------------------------------------------ the old hall (1909) and its neighbours
  // 633532383: gabled, ridge along y
  gabled(white, roof, -8.2, 2.2, 4.2, 18.2, 14.8, 16.2)
  // 633532382: the hall under a low barrel roof, x 2.1..20.1, y -2.0..22.5
  barrel(white, roof, 2.1, 20.1, -2.0, 22.5, 10.8, 13.3, detail ? 10 : 6)
  // 633532376: gabled, ridge along y
  gabled(white, roof, 20.1, 33.9, 8.4, 25.4, 14.2, 15.3)
  // 633532373: the strip behind the street house
  block(white, roof, rect(-2.5, 20.2, 22.5, 25.4), 0, 9.2)
  block(white, roof, rect(-2.6, 2.2, 18.2, 22.5), 0, 9.2)

  // ------------------------------------------------------------ the street house on Patriotischer Weg
  const HY0 = 25.4, HY1 = 35.6, HX0 = -2.5, HX1 = 22.0
  const EAVE = 16.2, HTOP = 19.0, MY = 34.4
  prism(white, [[HX0, HY0], [HX1, HY0], [HX1, HY1], [HX0, HY1]], 0, EAVE, false)
  // the rear and side walls up to the flat top, the mansard on the street side
  poly(white, [[HX1, HY0, EAVE], [HX1, MY, EAVE], [HX1, MY, HTOP], [HX1, HY0, HTOP]], [1, 0, 0])
  poly(white, [[HX1, MY, EAVE], [HX1, HY1, EAVE], [HX1, MY, HTOP]], [1, 0, 0])
  poly(white, [[HX0, MY, EAVE], [HX0, HY0, EAVE], [HX0, HY0, HTOP], [HX0, MY, HTOP]], [-1, 0, 0])
  poly(white, [[HX0, HY1, EAVE], [HX0, MY, EAVE], [HX0, MY, HTOP]], [-1, 0, 0])
  poly(white, [[HX0, HY0, EAVE], [HX1, HY0, EAVE], [HX1, HY0, HTOP], [HX0, HY0, HTOP]], [0, -1, 0])
  const mslope: V3 = [0, HTOP - EAVE, HY1 - MY]
  poly(roof, [[HX0, HY1 + 0.3, EAVE - 0.1], [HX1, HY1 + 0.3, EAVE - 0.1], [HX1, MY, HTOP], [HX0, MY, HTOP]], mslope)
  poly(roof, [[HX0, HY0, HTOP], [HX0, MY, HTOP], [HX1, MY, HTOP], [HX1, HY0, HTOP]], [0, 0, 1])
  faceBox(white, faces(HX0, HX1, HY0, HY1).N.f, 0, HX1 - HX0, EAVE - 0.45, EAVE - 0.1, 0.35, 0.0)
  // two big dormers on the mansard (orthophoto), gabled to the street
  for (const cx of [6.3, 16.2]) dormer(white, roof, win, cx, 3.2, HY1 - 0.2, EAVE, HTOP, detail)
  // its east end, lower and flat, with a lower front strip
  block(white, roof, rect(HX1, 33.9, HY0, 33.0), 0, 15.8)
  block(white, roof, rect(HX1, 33.9, 33.0, HY1), 0, 12.8)
  coping(frame, rect(HX1, 33.9, HY0, 33.0), 15.8, 0.25, 0.05, 0.3)
  {
    // windows: four storeys over a ground floor, in bays (no photo: grouped panels, see Doubts)
    const N = faces(HX0, HX1, HY0, HY1).N
    const bays = 8, bw = N.L / bays
    for (let i = 0; i < bays; i++) {
      const c = 0.5 * bw + i * bw
      if (detail) {
        for (const z of [1.4, 5.2, 8.6, 12.0]) panel(win, N.f, rect(c - 0.65, c + 0.65, z, z + 2.0 + (z < 2 ? 0 : 0.2)), 0.04)
      } else {
        panel(win, N.f, rect(c - 0.8, c + 0.8, 1.4, 3.4), 0.04)
        panel(win, N.f, rect(c - 0.8, c + 0.8, 5.2, 10.0), 0.04)
        panel(win, N.f, rect(c - 0.8, c + 0.8, 12.0, 14.2), 0.04)
      }
    }
    const NE = faces(HX1, 33.9, 33.0, HY1).N
    for (let i = 0; i < 4; i++) {
      const c = 1.5 + i * 3.0
      if (detail) { for (const z of [1.6, 5.2, 8.6]) panel(win, NE.f, rect(c - 0.6, c + 0.6, z, z + 2.0), 0.04) }
      else { panel(win, NE.f, rect(c - 0.8, c + 0.8, 1.4, 3.4), 0.04); panel(win, NE.f, rect(c - 0.8, c + 0.8, 5.2, 10.4), 0.04) }
    }
  }

  return [
    { part: brick, material: finish('volkstheater-brick', 0xc8975f) },
    { part: white, material: PALETTE.trim },
    { part: dark, material: finish('volkstheater-brick-dark', 0x7d5040) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: finish('window-volkstheater', 0x5c5450) },
    { part: frame, material: finish('volkstheater-frame', 0x5d6369) },
  ]
}

/** A gabled block over x0..x1, y0..y1, ridge along y at the middle; eave z, ridge zr. */
function gabled(wall: Part, roofP: Part, x0: number, x1: number, y0: number, y1: number, eave: number, zr: number) {
  prism(wall, rect(x0, x1, y0, y1), 0, eave, false)
  const xm = (x0 + x1) / 2, o = 0.3, k = (zr - eave) / ((x1 - x0) / 2), ze = eave - o * k
  poly(wall, [[x0, y0, eave], [x1, y0, eave], [xm, y0, zr]], [0, -1, 0])
  poly(wall, [[x1, y1, eave], [x0, y1, eave], [xm, y1, zr]], [0, 1, 0])
  poly(roofP, [[x0 - o, y1 + o, ze], [x0 - o, y0 - o, ze], [xm, y0 - o, zr], [xm, y1 + o, zr]], [-k, 0, 1])
  poly(roofP, [[x1 + o, y0 - o, ze], [x1 + o, y1 + o, ze], [xm, y1 + o, zr], [xm, y0 - o, zr]], [k, 0, 1])
}

/** A block with a segmental barrel roof along y: springing zs at x0/x1, crown zc. */
function barrel(wall: Part, roofP: Part, x0: number, x1: number, y0: number, y1: number, zs: number, zc: number, seg: number) {
  prism(wall, rect(x0, x1, y0, y1), 0, zs, false)
  const h = (x1 - x0) / 2, s = zc - zs, R = (h * h + s * s) / (2 * s), cx = (x0 + x1) / 2, cz = zc - R
  const a0 = Math.asin(h / R)
  const pts: [number, number, number, number][] = [] // x, z, nx, nz
  for (let i = 0; i <= seg; i++) {
    const a = -a0 + (2 * a0 * i) / seg
    pts.push([cx + R * Math.sin(a), cz + R * Math.cos(a), Math.sin(a), Math.cos(a)])
  }
  for (let i = 0; i < seg; i++) {
    const [xa, za, nxa, nza] = pts[i], [xb, zb, nxb, nzb] = pts[i + 1]
    const na: V3 = [nxa, 0, nza], nb: V3 = [nxb, 0, nzb]
    roofP.tri([xa, y0 - 0.2, za], [xb, y0 - 0.2, zb], [xb, y1 + 0.2, zb], undefined, undefined, undefined, [na, nb, nb])
    roofP.tri([xa, y0 - 0.2, za], [xb, y1 + 0.2, zb], [xa, y1 + 0.2, za], undefined, undefined, undefined, [na, nb, na])
  }
  // the end walls under the arch
  for (const [y, n] of [[y0, -1], [y1, 1]] as [number, number][]) {
    for (let i = 0; i < seg; i++) {
      const [xa, za] = pts[i], [xb, zb] = pts[i + 1]
      poly(wall, n < 0 ? [[xa, y, zs], [xb, y, zs], [xb, y, zb], [xa, y, za]] : [[xb, y, zs], [xa, y, zs], [xa, y, za], [xb, y, zb]], [0, n, 0])
    }
  }
}

/** A gabled dormer standing on the mansard, its front wall flush with the street face at yF. */
function dormer(wall: Part, roofP: Part, win: Part, cx: number, hw: number, yF: number, eave: number, top: number, detail: boolean) {
  const yB = yF - 2.6, zr = top + 0.4, zg = top - 0.6
  prism(wall, rect(cx - hw, cx + hw, yB, yF), eave - 0.3, zg, false)
  poly(wall, [[cx + hw, yF, zg], [cx, yF, zr], [cx - hw, yF, zg]], [0, 1, 0])
  const k = (zr - zg) / hw
  poly(roofP, [[cx - hw - 0.25, yF + 0.25, zg - 0.25 * k], [cx - hw - 0.25, yB, zg - 0.25 * k], [cx, yB, zr], [cx, yF + 0.25, zr]], [-k, 0, 1])
  poly(roofP, [[cx + hw + 0.25, yB, zg - 0.25 * k], [cx + hw + 0.25, yF + 0.25, zg - 0.25 * k], [cx, yF + 0.25, zr], [cx, yB, zr]], [k, 0, 1])
  const f = faceAt(cx + hw, yF, 0, 1)
  if (detail) { for (const u of [1.0, 3.2, 5.4]) panel(win, f, rect(u - 0.5, u + 0.5, eave + 0.4, eave + 2.3), 0.04) }
  else panel(win, f, rect(0.6, 2 * hw - 0.6, eave + 0.4, eave + 2.3), 0.04)
}

if (import.meta.main) {
  await saveLods('rostock-volkstheater', 'Volkstheater Rostock', build(false), build(true), {
    frame: 'Y up, -Z north, +X east; metres; ground anchor',
    anchor: [54.091086, 12.118404],
    bearing: 22,
  }, 6500)
}
