/**
 * Volkstheater Rostock, Großes Haus (Patriotischer Weg 33, Rostock):
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-volkstheater.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-volkstheater.glb, the low model;
 * - models/rostock-volkstheater.detail.glb: every window's frame and bars,
 *   the street front's balcony railings, stucco and surrounds, the foyer's
 *   nine bays and transom, the fire escape's steps, rails and ladder, the
 *   brick block's dark bed joints, the stage tower's louvres.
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
 * white Jugendstil double house on Patriotischer Weg with the everyday
 * entrance, and the brick and pebbledash block of the 1950s-60s beside it;
 * the old hall behind them under a low barrel roof; the white stage tower;
 * the tall brick block with its rounded south end; and on the forecourt the
 * 1970s foyer, a white box raised over a recessed ground floor, with a band
 * of glazing round it and VOLKSTHEATER on its fascia. Low service wings
 * fill the rest of the outline.
 *
 * Identity, in order: the white foyer box, read top down as a white fascia
 * with the dark VOLKSTHEATER letters, the tall glass band (behind grey sun
 * fins on the north half of its west side), a white band under it and the
 * ground floor set 2 m back, so the box hovers; the tall tan brick block
 * with the rounded south end, blank but for a fire escape, its recessed
 * northern half striped with office windows between white bands; on the
 * street the double house with two bell-shaped gables over two stacks of
 * iron balconies, round-headed ground-floor windows and two tall arched
 * porches; beside it red brick piers, wide white windows and a deep timber
 * canopy; the white stage tower over the low wings.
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
 *    is in the outline but in no part: the double house and the brick block
 *    beside it. 633532387 is drawn straight in OSM; its west wall stands
 *    back 3.3 m north of y = -13 (surface model, orthophoto and photo agree).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Every roof height below
 *    is read from it (the roof over the lowest ground, 4.84 m above sea
 *    level); OSM's heights are a few metres low throughout.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan, the roof colours
 *    (white foyer, stage tower and south wing; grey brick-block, hall and
 *    street roofs), the stage tower's five skylights, the hall's barrel, the
 *    red lean-to roof on the yard and the two gables on the street front.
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
 *  - Street-level photos: Panoramax (https://panoramax.openstreetmap.fr),
 *    contributor "!i!", CC BY-SA 4.0. The street front: pictures
 *    fc25c41e-0826-4121-b0f2-9e41a903cb34,
 *    cdb71a6d-a234-4322-9323-b07bc626ddcf,
 *    b9f4162d-5dd4-42a6-b174-978614cb332f,
 *    8dd1dad3-a36c-4e2b-a64e-39a3530bda15,
 *    fa529d52-b4a5-4bc7-bb62-c17545f85e47,
 *    1481ecfe-6b74-4e6e-b1ee-4c35594a620d,
 *    f1b67428-2ec8-4c58-895d-ab5a6d9f1295,
 *    54ea2604-8db3-47ad-8558-5b5847824951,
 *    540a4330-c1ec-455d-80c2-27c32fabcecc,
 *    20131ce1-cac1-4558-a76b-5f97ef382e9b,
 *    d839b2da-4c77-48d0-bcc2-eabd177437f6
 *    (14 October 2025; August and September 2024): every opening of the
 *    double house and of the brick and pebbledash block. The forecourt's
 *    west side, 15 February 2023:
 *    0c64e0eb-de71-4dfc-9506-c79842382bb6,
 *    cf1cce99-fa1e-42df-8941-efd623257a20,
 *    ea68cbc8-7f81-45f5-affc-4d48eb54a45a,
 *    2c880998-754c-4d64-9814-a3bb58232aad
 *    (the sun fins, the blank tan brick north wing and its flue).
 *  - Published: de.wikipedia.org/wiki/Volkstheater_Rostock (history above).
 *
 * Heights, z over the north pavement (DOM roof minus 2.6 m):
 *  - measured: foyer box 14.9, its north wing 13.6, the office block 13.3,
 *    the brick wing 388 10.6, the red-roofed lean-to 6.6, the brick block 20.6 and its roof
 *    box 22.0, the stair tower 24.0, the stage tower 22.2, the low wings
 *    9.2-10.8, the hall 10.8 at the springing and 13.3 at the crown, the
 *    gabled wings' eaves and ridges (383: 14.8/16.2, 376: 14.2/15.3), the
 *    double house 19.0, the block beside it 15.8 and at the street 12.8;
 *  - measured from the 2015 photo: the foyer's bands and ground floor (as
 *    above), the office block's bands;
 *  - from the 2015 photo, placed with the surface model: the office storeys
 *    in the block's west wall (windows at 13.5-15.4 and 16.8-18.65), the
 *    terrace at 9.3, the fire escape's landings at 10.8 and 14.9;
 *  - from the street photos, scaled by the plan and the measured roofs: the
 *    storeys (sills 5.9, 9.35, 12.8), the eave at 16.2, the gables to 19.8,
 *    the block's three window rows;
 *  - estimated: the foyer ground floor's 2 m recess, the porches' depth.
 *
 * Look-only (not relied on): A.Savin, "Rostock asv2018-05 img56
 *   hospital.jpg", FAL (not the theatre, checked for the neighbourhood).
 *
 * Doubts. ESTIMATED openings: no open photo shows the walls away from the
 * street and the forecourt, so these carry a plausible regular pattern
 * taken from the visible walls: the yard side of the low wings, the lean-to
 * and the foyer's north wall; the two lowest office rows and the office
 * block's east side; the stair tower's windows; the south and east wings'
 * workshop rows and the scene dock's gate; the gabled wings, the hall's north end
 * and the rear of the double house; the stage tower's louvres, stair windows
 * and roof doors. The surface model and the orthophoto show the recess of
 * the brick block to about 0.5 m. The stucco garlands are plain panels, the blue
 * VOLKSTHEATER ROSTOCK sign box over the porches is grey and without its
 * letters, the canopy's timber shares the pebbledash's colour (six
 * materials). The surface model has something
 * roof-high over the terrace, perhaps a newer steel platform; the 2015 state
 * is drawn. The sign on the fascia is
 * drawn as letters (lettering kit): a plain bold sans from the photo, not
 * the exact typeface. The 2028 replacement theatre is a separate building
 * elsewhere.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { Pen, strokes, type Pt } from './lettering'
import { archRing, archRows, backBand, band, bandSlab, faceAt, faceBox, panel, poly, prism, rect, symRows, tunnel, wallWithHole, type Face, type Mat, type XY } from './rostock-steintor'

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
    // the lip's underside
    poly(p, [[ring[i][0], ring[i][1], z - h], [ring[j][0], ring[j][1], z - h], [out[j][0], out[j][1], z - h], [out[i][0], out[i][1], z - h]], [0, 0, -1])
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
function column(p: Part, x: number, y: number, r: number, z0: number, z1: number, top = false) {
  const ring: XY[] = []
  for (let k = 0; k < 8; k++) { const a = ((k + 0.5) / 8) * 2 * Math.PI; ring.push([x + r * Math.cos(a), y + r * Math.sin(a)]) }
  prism(p, ring, z0, z1, top)
}

// The brick block 633532387: x -20.8..-8.3, its south end a semicircle about (-14.55, -32.1).
const BX0 = -20.8, BX1 = -8.3, BY1 = 12.0, BCY = -32.1, BR = (BX1 - BX0) / 2, BCX = (BX0 + BX1) / 2
// north of y = YS its west wall stands back to NX, and north of YJ to NX2 (surface model)
const NX = -17.5, NX2 = -16.9, YS = -13.0, YJ = 2.2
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
    strokes(p, b.paths, { width: 0.06, depth: 0.06, place: (u, v, w) => [x0 + u, y0 - 0.01 - w, v] })
  }
}

/** The walls of a ring from z0 to z1 without the edges in `skip` (edge i runs from point i to i + 1). */
function sides(p: Part, ring: XY[], z0: number, z1: number, skip: number[] = []) {
  ring.forEach(([ax, ay], i) => {
    if (skip.includes(i)) return
    const [bx, by] = ring[(i + 1) % ring.length], l = Math.hypot(bx - ax, by - ay)
    poly(p, [[ax, ay, z0], [bx, by, z0], [bx, by, z1], [ax, ay, z1]], [(by - ay) / l, -(bx - ax) / l, 0])
  })
}
const cap = (p: Part, ring: XY[], z: number, up = true) => poly(p, (up ? ring : [...ring].reverse()).map(([x, y]) => [x, y, z] as V3), [0, 0, up ? 1 : -1])

/** A rectangular window on a face: the glass, and in the detail model its frame with `n` lights and a transom, and a sill. */
function wnd(glass: Part, fr: Part | null, f: Face, uc: number, w: number, z0: number, z1: number, n = 2, transom = 0.68, sill: Part | null = null) {
  const a = uc - w / 2, b = uc + w / 2
  panel(glass, f, rect(a, b, z0, z1), 0.06)
  if (!fr) return
  const t = 0.07, d = 0.13
  for (let i = 0; i <= n; i++) {
    const u = a + t / 2 + ((b - a - t) * i) / n
    faceBox(fr, f, u - t / 2, u + t / 2, z0, z1, d, 0, false)
  }
  for (const z of transom ? [z0, z0 + (z1 - z0) * transom, z1 - t] : [z0, z1 - t]) faceBox(fr, f, a + t, b - t, z, z + t, d - 0.01, 0.02)
  if (sill) faceBox(sill, f, a - 0.1, b + 0.1, z0 - 0.14, z0 - 0.01, 0.22, 0)
}

/** An arched window: the glass, and in the detail model its glazing bars and a raised surround. */
function archWnd(glass: Part, fr: Part, f: Face, uc: number, hw: number, z0: number, zs: number, bars: number, detail: boolean) {
  const seg = detail ? 8 : 4
  band(glass, f, archRows(uc, hw, z0, zs, 0.5, seg), 0.06)
  if (!detail) return
  archRing(fr, f, uc, hw - 0.08, hw + 0.16, z0, zs, 0.5, seg, 0.16)
  for (const s of [-1, 1]) faceBox(fr, f, uc + s * (hw + 0.04) - 0.12, uc + s * (hw + 0.04) + 0.12, z0, zs, 0.16, 0, false)
  for (let i = 1; i <= bars; i++) {
    const du = -hw + (2 * hw * i) / (bars + 1)
    faceBox(fr, f, uc + du - 0.05, uc + du + 0.05, z0, zs + Math.sqrt(hw * hw - du * du) - 0.04, 0.13, 0, false)
  }
  faceBox(fr, f, uc - hw, uc + hw, zs - 0.35, zs - 0.25, 0.125, 0.02)
  faceBox(fr, f, uc - hw - 0.2, uc + hw + 0.2, z0 - 0.15, z0, 0.22, 0)
}

/** A railing between two points on a face's outside: posts and two rails. */
function railing(p: Part, a: XY, b: XY, z: number, h = 1.0, step = 1.2, r = 0.03) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step))
  const ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l
  const bar = (c: XY, d: XY, z0: number, z1: number) => {
    const q: XY[] = [[c[0] + uy * r, c[1] - ux * r], [d[0] + uy * r, d[1] - ux * r], [d[0] - uy * r, d[1] + ux * r], [c[0] - uy * r, c[1] + ux * r]]
    sides(p, q, z0, z1); cap(p, q, z1); cap(p, q, z0, false)
  }
  const at = (s: number): XY => [a[0] + ux * s, a[1] + uy * s]
  for (let i = 0; i <= n; i++) { const s = r + ((l - 2 * r) * i) / n; bar(at(s - r), at(s + r), z, z + h - 2 * r) }
  bar(a, b, z + h - 2 * r, z + h)
}

export function build(detail: boolean): Mat[] {
  const brick = new Part(), white = new Part(), red = new Part(), taupe = new Part(), win = new Part(), steel = new Part()
  const wf = detail ? white : null, sf = detail ? steel : null

  // ------------------------------------------------------------ the foyer (1975-77)
  // Box 633532395: x -46.7..-33.2, y -33.4..-15, raised over the forecourt.
  const FX0 = -46.7, FX1 = -33.2, FY0 = -33.4, FY1 = -15.0
  const FTOP = 14.9, FBOT = 9.1, GLASS0 = FBOT + 1.15, GLASS1 = GLASS0 + 2.85
  const box = rect(FX0, FX1, FY0, FY1)
  block(white, white, box, FBOT, FTOP)
  cap(white, box, FBOT, false)
  coping(steel, box, FTOP, 0.2, 0.08, 0.3)
  const ff = faces(FX0, FX1, FY0, FY1)
  for (const s of [ff.S, ff.W]) {
    panel(win, s.f, rect(0.15, s.L - 0.15, GLASS0, GLASS1), 0.06)
    if (detail) {
      // nine bays on the south face (photo), the same rhythm on the west; a transom 0.5 m under the head
      const n = Math.round(s.L / 1.5)
      for (let i = 0; i <= n; i++) { const u = 0.15 + ((s.L - 0.3) * i) / n; faceBox(steel, s.f, u - 0.06, u + 0.06, GLASS0, GLASS1, 0.14, 0.0, false) }
      for (const [a, b] of [[GLASS1 - 0.55, GLASS1 - 0.45], [GLASS0, GLASS0 + 0.08], [GLASS1 - 0.08, GLASS1]]) faceBox(steel, s.f, 0.15, s.L - 0.15, a, b, 0.13, 0.0)
    }
  }
  // tall grey sun fins before the northern half of the west glazing (Panoramax 2023)
  for (let i = 0, n = detail ? 12 : 8, p = 8.0 / n; i < n; i++) faceBox(steel, ff.W.f, 0.05 + i * p, 0.13 + i * p, FBOT + 0.75, GLASS1 + 0.15, 0.62, 0.0)
  // the VOLKSTHEATER letters, dark on the white fascia (photo), on a thin dark-edged plate in the detail model
  sign(steel, FX0, FY0, GLASS1 + 0.55, detail)
  // the white band under the glass stands a little proud, so the box reads as one floating slab
  faceBox(white, ff.S.f, -0.05, ff.S.L + 0.05, FBOT, GLASS0, 0.1, -0.02)
  faceBox(white, ff.W.f, 8.1, ff.W.L + 0.05, FBOT, GLASS0, 0.1, -0.02)
  // the recessed ground floor, brick and glazed doors in shadow, 2 m behind the face
  const RX0 = FX0 + 2.0, RY0 = FY0 + 2.0
  sides(brick, rect(RX0, FX1, RY0, FY1), 0, FBOT, [2])
  const rf = faces(RX0, FX1, RY0, FY1)
  wnd(win, sf, rf.S.f, 6.0, 7.6, ground(RY0), ground(RY0) + 2.7, 5, 0.78)
  wnd(win, sf, rf.W.f, 10.5, 6.0, ground(-27) + 0.4, ground(-27) + 2.6, 4, 0)
  for (const u of [1.7, 4.8, 8.7, 12.6]) column(steel, FX0 + u, RY0 - 0.6, 0.2, 0, FBOT)
  for (const v of [5.5, 11.0]) column(steel, RX0 - 0.6, FY0 + v, 0.2, 0, FBOT)

  // North wing of the foyer, 633532394: x -45.2..-29.6, y -15..-8: blank brick with a white
  // coping and a steel flue on its west wall (Panoramax 2023)
  const NTOP = 13.6, nw = rect(-45.2, -29.6, -15.0, -8.0), nf = faces(-45.2, -29.6, -15.0, -8.0)
  block(brick, white, nw, 0, NTOP)
  coping(white, nw, NTOP, 0.25, 0.07, 0.3)
  column(steel, -45.6, -11.6, 0.22, 0, NTOP + 1.3, true)
  if (detail) { cyl(steel, -45.6, -11.6, 0.38, NTOP + 1.3, NTOP + 1.5); for (const z of [6.5, 9.5, 12.5]) block(steel, steel, rect(-45.5, -45.1, -11.7, -11.5), z, z + 0.1) }
  // its north wall to the yard (estimated: a gate and two rows of small windows)
  for (let i = 0; i < 5; i++) for (const z of [6.4, 10.2]) wnd(win, sf, nf.N.f, 1.8 + i * 3.0, 1.2, z, z + 1.3, 2, 0)
  panel(steel, nf.N.f, rect(6.4, 9.2, ground(-8) - 0.4, 5.9), 0.06)

  // ------------------------------------------------------------ the office wing between foyer and brick block
  // Brick over the foyer's white band, the ground floor open on a column (2015 photo)
  const OTOP = 13.3
  const offA = rect(-33.2, -29.8, -31.6, -15.0), offB = rect(-29.8, BX0, -21.4, -14.7)
  sides(brick, offA, 9.6, OTOP, [2, 3]); cap(white, offA, OTOP)
  coping(white, offA, OTOP, 0.2, 0.07, 0.3)
  sides(white, rect(-33.3, -29.7, -31.7, -15.1), 9.0, 9.6, [2, 3])
  cap(white, rect(-33.3, -29.7, -31.7, -15.1), 9.0, false)
  poly(white, rect(-33.3, -29.7, -31.7, -31.6).map(([x, y]) => [x, y, 9.6] as V3), [0, 0, 1])
  poly(white, rect(-29.8, -29.7, -31.6, -15.1).map(([x, y]) => [x, y, 9.6] as V3), [0, 0, 1])
  column(steel, -30.2, -31.2, 0.2, 0, 9.0)
  sides(brick, rect(-33.2, -30.8, -29.4, -15.0), 0, 9.0, [2, 3])
  sides(white, offB, 0, OTOP, [1]); cap(white, offB, OTOP)
  coping(white, offB, OTOP, 0.2, 0.07, 0.3)
  // 633532389: one storey of brick under a white slab, a terrace before the office wing's white front
  const T89 = 9.3, w89 = rect(-29.8, BX0, -27.8, -21.4), s89 = faces(-29.8, BX0, -27.8, -21.4).S
  sides(brick, w89, 0, T89 - 0.7, [1, 2]); sides(white, w89, T89 - 0.7, T89, [1, 2]); cap(white, w89, T89)
  for (const u of [2.2, 5.4]) wnd(win, sf, s89.f, u, 1.5, 7.0, 8.1, 2, 0)
  if (detail) railing(steel, [-29.7, -27.7], [BX0 - 0.1, -27.7], T89, 1.0, 1.1)
  else railing(steel, [-29.7, -27.7], [BX0 - 0.1, -27.7], T89, 1.0, 4)
  const ob = faces(-29.8, BX0, -21.4, -14.7).S
  wnd(win, sf, ob.f, 1.6, 1.5, T89 + 1.0, T89 + 2.5, 2, 0)
  wnd(win, sf, ob.f, 4.3, 1.1, T89 + 0.05, T89 + 2.3, 1, 0.75)
  wnd(win, sf, ob.f, 7.0, 1.5, T89 + 1.0, T89 + 2.5, 2, 0)
  // the steel platform before its roof edge, on two posts
  block(steel, steel, rect(-26.4, -22.4, -23.4, -21.5), OTOP - 0.25, OTOP - 0.07); cap(steel, rect(-26.4, -22.4, -23.4, -21.5), OTOP - 0.25, false)
  for (const x of [-26.1, -22.7]) block(steel, null, rect(x - 0.1, x + 0.1, -23.2, -23.0), T89, OTOP - 0.25)
  if (detail) { railing(steel, [-26.3, -21.5], [-26.3, -23.3], OTOP - 0.07); railing(steel, [-26.3, -23.3], [-22.5, -23.3], OTOP - 0.07) }
  // 633532388: the brick wing on the yard
  const w88 = rect(-29.6, NX, -14.7, -9.2), n88 = faces(-29.6, NX, -14.7, -9.2).N
  sides(brick, w88, 0, 10.6, [1]); cap(steel, w88, 10.6)
  faceBox(white, n88.f, 0, n88.L, 10.3, 10.7, 0.08, -0.05)
  for (let i = 0; i < 4; i++) for (const z of [3.7, 7.3]) wnd(win, sf, n88.f, 1.6 + i * 2.9, 1.6, z, z + 1.7, 2, 0) // (estimated)

  // ------------------------------------------------------------ the brick block and its stair tower
  // 633532387. Its northern half stands back from the yard: the surface model puts the west wall
  // at x -20.8 up to y -13 and at about -17.5 beyond.
  const BTOP = 20.6
  const arc = brickRing(detail ? 16 : 12).slice(3) // from the west springing round to the east one
  const bring: XY[] = [[BX1, BCY], [BX1, BY1], [NX2, BY1], [NX2, YJ], [NX, YJ], [NX, YS], [BX0, YS], ...arc]
  sides(brick, bring, 0, BTOP)
  cap(steel, [[BX1, BCY], [BX1, YS], [BX0, YS], ...arc], BTOP)
  cap(steel, rect(NX, BX1, YS, YJ), BTOP)
  cap(steel, rect(NX2, BX1, YJ, BY1), BTOP)
  // its coping stops at the stair tower
  coping(white, [[BX1, BCY], [BX1, 4.1], [-14.4, 4.1], [-14.4, BY1], ...bring.slice(2)], BTOP, 0.16, 0.07, 0.35)
  const bw = faces(BX0, BX1, BCY, YS).W // u runs south from y = YS
  const at = (y: number) => YS - y
  if (detail) {
    // the brick's dark bed joints, every ninth course or so (photo)
    for (let z = 1.2; z < BTOP - 0.5; z += 0.9) bring.forEach((a, i) => {
      const b = i === 0 ? ([BX1, YS] as XY) : bring[(i + 1) % bring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (i >= 1 && i <= 5) return // not on the recessed part
      const nx = (b[1] - a[1]) / l * 0.06, ny = -(b[0] - a[0]) / l * 0.06
      if (i === 0 && z < 10.9) return // the wings stand against it
      poly(red, [[a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z], [b[0] + nx, b[1] + ny, z + 0.06], [a[0] + nx, a[1] + ny, z + 0.06]], [nx, ny, 0])
    })
    panel(steel, bw.f, rect(at(-29.1) - 0.45, at(-29.1) + 0.45, 15.5, 15.9), 0.13)
    for (const [y, z] of [[-17.6, 17.6], [-19.4, 17.0], [-22.2, 16.6], [-18.2, 15.2]]) for (let k = 0; k < 3; k++) panel(red, bw.f, rect(at(y) + k * 0.28, at(y) + k * 0.28 + 0.1, z + 0.1, z + 0.55), 0.06)
  }
  // the west wall of its recessed half: office storeys, white bands between rows of windows in
  // brick piers, three narrow and then wide ones (2015 photo); the two rows under them estimated
  {
    const W = faces(NX, BX1, YS, YJ).W, u = (y: number) => YJ - y // u runs south from y = YJ
    const rows: [number, number][] = [[16.8, 18.65], [13.5, 15.4]]
    for (const [z0, z1] of [[18.65, 20.0], [15.4, 16.8], [12.1, 13.5]]) faceBox(white, W.f, 0.15, W.L, z0, z1, 0.08, -0.02)
    rows.push([10.8, 12.1])
    for (const [z0, z1] of rows) {
      for (const y of [0.95, -0.35, -1.8]) wnd(win, sf, W.f, u(y), 0.7, z0, z1, 1, 0.75)
      for (const y of [-3.75, -5.9, -8.15, -10.4]) wnd(win, sf, W.f, u(y), 1.6, z0, z1, 2, 0.75)
    }
    for (const y of [0.9, -1.3, -3.6, -5.9, -8.0]) wnd(win, sf, W.f, u(y), 1.2, 7.6, 9.3, 2, 0)
    // the same storeys on its east side, over the low wing (estimated)
    const E = faces(NX, BX1, YS, YJ).E
    for (const z of [13.5, 16.8]) for (let i = 0; i < 6; i++) wnd(win, sf, E.f, 1.4 + i * 2.5, 1.4, z, z + 1.85, 2, 0.75)
  }
  // the roof box over the step, with its railing cage (photo)
  const rb = rect(-20.3, -17.8, -15.9, -13.4)
  block(brick, steel, rb, BTOP, 22.0)
  if (detail) rb.forEach((a, i) => railing(steel, a, rb[(i + 1) % 4], 22.0, 1.1, 2))
  // three white plant units on the roof (orthophoto)
  for (const y of [-3.9, -1.8, 0.3]) block(white, white, rect(-12.0, -10.3, y - 0.8, y + 0.8), BTOP, BTOP + 1.2)
  // the fire escape on the west face: the upper door and landing, the flight down to the office
  // wing's roof, and the lower landing with its louvred door (2015 photo)
  {
    const zD = 14.9, yD = -24.9, slab = (y0: number, y1: number, z0: number, z1: number, d = 1.2) => faceBox(steel, bw.f, at(y1), at(y0), z0, z1, d, -0.03)
    faceBox(white, bw.f, at(yD) - 0.6, at(yD) + 0.6, zD, zD + 2.35, 0.14, 0)
    panel(steel, bw.f, rect(at(yD) - 0.48, at(yD) + 0.48, zD, zD + 2.2), 0.2)
    slab(yD - 0.9, yD + 1.0, zD - 0.16, zD)
    const n = detail ? 8 : 4, y0 = yD + 1.0, run = 3.0
    for (let i = 0; i < n; i++) slab(y0 + (run * i) / n, y0 + (run * (i + 1)) / n, zD - ((zD - OTOP) * (i + 1)) / (n + 1) - 0.12, zD - ((zD - OTOP) * (i + 1)) / (n + 1), 1.1)
    panel(steel, bw.f, rect(at(yD) - 0.48, at(yD) + 0.48, 10.8, 12.4), 0.14)
    slab(yD - 0.9, yD + 1.0, 10.64, 10.8)
    const x = BX0 - 1.14
    railing(steel, [x, yD - 0.84], [x, yD + 0.94], zD); railing(steel, [x, yD - 0.84], [x, yD + 0.94], 10.8)
    railing(steel, [BX0 - 0.02, yD - 0.84], [x, yD - 0.84], zD); railing(steel, [BX0 - 0.02, yD - 0.84], [x, yD - 0.84], 10.8)
    if (detail) {
      // the flight's handrail, in short level pieces that step down with it, each on its post
      for (let i = 0; i < n; i++) {
        const z = zD - ((zD - OTOP) * (i + 1)) / (n + 1), a = y0 + (run * i) / n + 0.02, b = y0 + (run * (i + 1)) / n - 0.02
        railing(steel, [BX0 - 1.05, a], [BX0 - 1.05, b], z, 1.0, 9)
      }
      // the ladder between the two landings
      for (const y of [yD - 0.7, yD - 0.3]) faceBox(steel, bw.f, at(y) - 0.03, at(y) + 0.03, 10.8, zD - 0.1, 0.3, 0.22)
      for (let z = 11.1; z < zD - 0.2; z += 0.35) faceBox(steel, bw.f, at(yD - 0.3), at(yD - 0.7), z, z + 0.04, 0.29, 0.23)
    }
  }
  // the stair tower 633532385
  // (its east face stops at the old gabled block's west wall, x -8.2, so their south faces do not overlap)
  const tw = rect(-14.3, -8.2, 4.2, 14.8), tf = faces(-14.3, -8.2, 4.2, 14.8)
  block(brick, steel, tw, 0, 24.0)
  coping(white, tw, 24.0, 0.2, 0.07, 0.35)
  for (const z of [8.6, 11.9, 15.2, 18.5]) wnd(win, sf, tf.N.f, 3.0, 1.0, z, z + 1.8, 1, 0.5) // the stair's windows (estimated)
  // the red-roofed lean-to along the yard (orthophoto, surface model 6.6) and the low wing 633532384
  const lean = rect(-20.9, NX, -9.2, 12.0), lf = faces(-20.9, NX, -9.2, 12.0)
  sides(white, lean, 0, 6.6, [0, 1]); cap(red, lean, 6.6)
  cap(red, rect(NX, NX2, YJ, 12.0), 6.6)
  faceBox(steel, lf.W.f, 0, lf.W.L, 6.35, 6.7, 0.12, -0.03)
  for (const u of [2.2, 11.0]) { panel(steel, lf.W.f, rect(u - 1.5, u + 1.5, 1.9, 5.2), 0.06) } // gates and windows to the yard (estimated)
  for (const u of [5.2, 7.8, 14.0, 16.6, 19.2]) wnd(win, sf, lf.W.f, u, 1.5, 3.7, 5.2, 2, 0)
  block(white, steel, rect(-20.7, -14.3, 12.0, 18.2), 0, 6.8)
  block(white, steel, rect(-14.3, -8.1, 14.8, 18.2), 0, 6.8)
  const lw = faces(-20.7, -8.1, 12.0, 18.2)
  for (let i = 0; i < 5; i++) wnd(win, sf, lw.N.f, 1.4 + i * 2.45, 1.4, 3.6, 5.3, 2, 0) // (estimated)
  for (const u of [1.6, 4.4]) wnd(win, sf, lw.W.f, u, 1.4, 3.6, 5.3, 2, 0)

  // ------------------------------------------------------------ the stage tower 633532378 (white brick)
  const STOP = 22.2
  const st = rect(2.1, 20.1, -14.3, -2.0)
  block(white, white, st, 0, STOP)
  block(white, white, rect(2.0, 6.9, -17.0, -14.3), 0, STOP)
  block(white, white, rect(16.6, 20.0, -16.8, -14.3), 0, STOP)
  coping(steel, st, STOP, 0.3, 0.07, 0.35)
  // the five square skylights on its roof (orthophoto)
  for (const [x, y] of [[5.4, -5.0], [17.0, -5.6], [9.4, -7.4], [4.9, -10.7], [16.8, -11.3]] as XY[]) {
    const r = rect(x - 1.0, x + 1.0, y - 0.8, y + 0.8)
    block(white, white, r, STOP, STOP + 0.4)
    block(steel, steel, offset(r, -0.2), STOP + 0.4, STOP + 0.47) // dark by day, and not lit: they stand over the flies
  }
  // its openings are estimated: louvred vents under the roof, the stairs' windows in the two
  // southern projections, doors on to the low roofs
  {
    const f = faces(2.1, 20.1, -14.3, -2.0)
    const louvre = (g: Face, uc: number, w: number, z0: number, z1: number) => {
      panel(steel, g, rect(uc - w / 2, uc + w / 2, z0, z1), 0.06)
      if (detail) for (let z = z0 + 0.1; z < z1 - 0.1; z += 0.28) faceBox(white, g, uc - w / 2 + 0.06, uc + w / 2 - 0.06, z, z + 0.07, 0.13, 0.02)
    }
    for (const u of [2.6, 6.2, 9.8]) { louvre(f.W.f, u, 1.8, 18.8, 20.4); louvre(f.E.f, u, 1.8, 18.8, 20.4) }
    for (const u of [3.2, 9.0, 14.8]) louvre(f.N.f, u, 1.8, 18.8, 20.4)
    for (const s of [f.W, f.E]) panel(steel, s.f, rect(9.4, 10.4, 10.85, 13.0), 0.06)
    const a = faces(2.0, 6.9, -17.0, -14.3).S, b = faces(16.6, 20.0, -16.8, -14.3).S
    for (const z of [12.2, 15.4, 18.6]) { wnd(win, sf, a.f, 2.45, 1.1, z, z + 1.7, 1, 0.5); wnd(win, sf, b.f, 1.7, 1.1, z, z + 1.7, 1, 0.5) }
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
    faceBox(steel, S.f, -0.08, S.L + 0.08, S80 - 0.3, S80 + 0.1, 0.1, -0.05)
    backBand(steel, S.f, [[-0.08, S.L + 0.08, S80], [-0.08, S.L + 0.08, S80 + 0.1]], -0.05) // its back, over the roof
    // a row of workshop windows per stretch, and the scene dock's gate behind the stage (estimated)
    const a = x0 === 20.1 ? 0.6 : 0, n = Math.max(1, Math.round((S.L - a) / 2.5)), p = (S.L - a) / n
    for (let i = 0; i < n; i++) wnd(win, sf, S.f, a + p * (i + 0.5), 1.5, x0 === 9.4 ? 9.0 : 7.6, x0 === 9.4 ? 10.1 : 9.4, 2, 0)
    if (x0 === 9.4) panel(steel, S.f, rect(1.4, 4.9, 4.6, 8.4), 0.06)
  }
  block(white, white, rect(20.1, 32.6, -2.0, 8.4), 0, S80)
  // the east coping, in two runs: the south wing's east wall is at x 32.5, the block north of it at 32.6
  for (const [E, n] of [[faces(27.7, 32.5, -25.3, -2.0).E, 8], [faces(20.1, 32.6, -2.0, 8.4).E, 4]] as const) {
    faceBox(steel, E.f, -0.05, E.L + 0.05, S80 - 0.3, S80 + 0.1, 0.1, -0.05)
    backBand(steel, E.f, [[-0.05, E.L + 0.05, S80], [-0.05, E.L + 0.05, S80 + 0.1]], -0.05)
    for (let i = 0; i < n; i++) for (const z of [4.5, 7.8]) wnd(win, sf, E.f, (E.L * (i + 0.5)) / n, 1.5, z, z + 1.7, 2, 0) // (estimated)
  }

  // ------------------------------------------------------------ the old hall (1909) and its neighbours
  // 633532383: gabled, ridge along y
  gabled(white, steel, -8.2, 2.2, 4.2, 18.2, 14.8, 16.2)
  // 633532382: the hall under a low barrel roof, x 2.1..20.1, y -2.0..22.5
  barrel(white, steel, 2.1, 20.1, -2.0, 22.5, 10.8, 13.3, detail ? 10 : 6)
  // 633532376: gabled, ridge along y
  gabled(white, steel, 20.1, 33.9, 8.4, 25.4, 14.2, 15.3)
  // 633532373: the strip behind the street house
  block(white, steel, rect(-2.5, 20.2, 22.5, 25.4), 0, 9.2)
  block(white, steel, rect(-2.6, 2.2, 18.2, 22.5), 0, 9.2)
  // their windows (all estimated, no photo shows them)
  {
    const g = faces(-8.2, 2.2, 4.2, 18.2), e = faces(20.1, 33.9, 8.4, 25.4), h = faces(2.1, 20.1, -2.0, 22.5), s = faces(-2.6, 2.2, 18.2, 22.5)
    for (let i = 0; i < 4; i++) for (const z of [9.9, 12.6]) wnd(win, wf, g.N.f, 1.5 + i * 2.45, 1.2, z, z + 1.7, 2, 0.7)
    for (const z of [8.2, 11.6]) wnd(win, wf, g.W.f, 1.6, 1.2, z, z + 1.8, 2, 0.7)
    for (let i = 0; i < 4; i++) wnd(win, wf, g.S.f, 1.5 + i * 2.45, 1.2, 11.4, 13.1, 2, 0.7)
    for (let i = 0; i < 6; i++) for (const z of [3.4, 7.0, 10.6]) wnd(win, wf, e.E.f, 1.6 + i * 2.75, 1.3, z, z + 1.9, 2, 0.7)
    for (let i = 0; i < 4; i++) wnd(win, wf, e.S.f, 2.2 + i * 3.1, 1.3, 11.5, 13.2, 2, 0.7)
    for (const u of [5.0, 9.0, 13.0]) wnd(win, wf, h.N.f, u, 1.6, 9.7, 11.5, 2, 0)
    for (const u of [1.0, 3.2]) for (const z of [3.0, 6.3]) wnd(win, wf, s.W.f, u, 1.1, z, z + 1.8, 2, 0.7)
  }

  // ------------------------------------------------------------ the double house on Patriotischer Weg
  // (Jugendstil; all of its front from Panoramax pictures taken in 2024 and 2025)
  const HY0 = 25.4, HY1 = 35.6, HX0 = -2.5, HX1 = 22.0, HJ = 9.95
  const EAVE = 16.2, HTOP = 19.0, MY = 34.4
  sides(white, rect(HX0, HX1, HY0, HY1), 0, EAVE, [2])
  // the rear and side walls up to the flat top, the steep roof on the street side
  poly(white, [[HX1, HY0, EAVE], [HX1, MY, EAVE], [HX1, MY, HTOP], [HX1, HY0, HTOP]], [1, 0, 0])
  poly(white, [[HX1, MY, EAVE - 0.1], [HX1, HY1 + 0.3, EAVE - 0.1], [HX1, MY, HTOP]], [1, 0, 0])
  poly(white, [[HX0, MY, EAVE], [HX0, HY0, EAVE], [HX0, HY0, HTOP], [HX0, MY, HTOP]], [-1, 0, 0])
  poly(white, [[HX0, HY1 + 0.3, EAVE - 0.1], [HX0, MY, EAVE - 0.1], [HX0, MY, HTOP]], [-1, 0, 0])
  poly(white, [[HX0, HY0, EAVE], [HX1, HY0, EAVE], [HX1, HY0, HTOP], [HX0, HY0, HTOP]], [0, -1, 0])
  poly(steel, [[HX0, HY1 + 0.3, EAVE - 0.1], [HX1, HY1 + 0.3, EAVE - 0.1], [HX1, MY, HTOP], [HX0, MY, HTOP]].reverse() as V3[], [0, HTOP - EAVE, HY1 - MY])
  poly(steel, [[HX0, HY1 + 0.3, EAVE - 0.1], [HX1, HY1 + 0.3, EAVE - 0.1], [HX1, MY, HTOP], [HX0, MY, HTOP]], [0, EAVE - HTOP, MY - HY1]) // its underside, seen at the eave and from the yard
  poly(steel, [[HX0, HY0, HTOP], [HX1, HY0, HTOP], [HX1, MY, HTOP], [HX0, MY, HTOP]], [0, 0, 1])
  {
    const N = faces(HX0, HX1, HY0, HY1).N, U = (x: number) => HX1 - x // u runs west from x = 22
    const GABLES = [5.0, 14.5], GH = 2.85
    // the main entrance: two tall arched porches, cut 2.2 m into the wall, steps up to the doors
    const porch = [1.3, -1.0], PH = 0.92, PS = 3.65, PZ = 4.95, D = 2.2
    const px = [2.4, 0.15, HX0]
    panel(white, N.f, rect(0, U(px[0]), 0, PZ), 0)
    panel(white, N.f, rect(0, N.L, PZ, EAVE + 0.4), 0) // up to the underside of the roof
    porch.forEach((x, i) => {
      const hole = archRows(U(x), PH, 0, PS, 0.5, detail ? 8 : 5)
      wallWithHole(white, N.f, U(px[i]), U(px[i + 1]), 0, PZ, hole)
      tunnel(white, N.f, hole, 0, -D)
      band(white, N.f, hole, -D)
      const st3 = detail ? 3 : 2
      for (let k = 0; k < st3; k++) faceBox(steel, N.f, U(x) - PH - 0.06, U(x) + PH + 0.06, 0, 0.95 - (0.36 * (st3 - 1 - k)) / (st3 - 1), -0.25 - k * (1.0 / st3), -D - 0.02, false)
      wnd(win, sf, faceAt(HX1, HY1 - D, 0, 1), U(x), 1.3, 0.97, 3.5, 2, 0.78)
    })
    // the theatre's lit sign between the porches, standing out from the wall
    faceBox(steel, N.f, U(0.15) - 0.1, U(0.15) + 0.1, 3.5, 4.95, 1.5, -0.03)
    // openings of the ground floor, by x
    for (const [x, hw, zs, bars] of [[6.2, 0.95, 3.5, 2], [8.5, 0.78, 3.6, 1], [12.6, 0.9, 3.6, 1], [17.0, 1.35, 3.25, 2]]) archWnd(win, white, N.f, U(x), hw, 1.65, zs, bars, detail)
    for (const [x, z] of [[3.75, 0.5], [20.7, 0.5]]) {
      band(win, N.f, archRows(U(x), 0.52, z, 2.35, 0.5, detail ? 6 : 3), 0.06)
      faceBox(steel, N.f, U(x) - 0.8, U(x) + 0.8, 0, z, 0.35, -0.03)
      if (detail) {
        archRing(white, N.f, U(x), 0.5, 0.75, z, 2.35, 0.5, 6, 0.16)
        for (const s of [-1, 1]) faceBox(white, N.f, U(x) + s * 0.63 - 0.12, U(x) + s * 0.63 + 0.12, z, 2.35, 0.16, 0, false)
        faceBox(white, N.f, U(x) - 0.5, U(x) + 0.5, 2.28, 2.36, 0.13, 0.02)
      }
    }
    // basement windows
    for (const x of [5.6, 6.8, 8.5, 12.3, 16.4]) panel(win, N.f, rect(U(x) - 0.4, U(x) + 0.4, 0.55, 1.05), 0.06)
    if (detail) for (const [a, b] of [[px[0], HX1]]) faceBox(white, N.f, U(b), U(a), 1.16, 1.32, 0.12, -0.02)
    // three upper floors: [x, under a balcony?]
    const cols: [number, number, boolean][] = [
      [-1.35, 1.05, false], [0.95, 1.05, false], [3.9, 1.1, true], [6.1, 1.1, true], [7.95, 0.85, false], [9.3, 0.85, false],
      [11.2, 0.95, false], [13.4, 1.0, true], [15.6, 1.0, true], [18.2, 1.05, false], [20.6, 1.0, false],
    ]
    const floors = [5.9, 9.35, 12.8]
    floors.forEach((z, k) => {
      for (const [x, w, bal] of cols) {
        if (k === 0 && bal && x < HJ) archWnd(win, white, N.f, U(x), w / 2, z - 0.35, z + 1.75, 1, detail)
        else wnd(win, wf, N.f, U(x), w, bal ? z - 0.35 : z, z + 2.2, 2, 0.66, bal ? null : white)
        // a stucco panel over each window (garlands in the photos)
        if (detail && !bal && k < 2) faceBox(white, N.f, U(x) - 0.35, U(x) + 0.35, z + 2.5, z + 2.95, 0.07, -0.02)
      }
      for (const x of GABLES) {
        // the balconies: a slab and an iron railing
        const zb = z - 0.45, hw = 2.05, out = 1.05
        faceBox(white, N.f, U(x) - hw, U(x) + hw, zb - 0.2, zb, out, -0.03)
        const y = HY1 + out - 0.06
        railing(steel, [x + hw - 0.05, y], [x - hw + 0.05, y], zb, 0.95, detail ? 0.26 : 2.1, detail ? 0.018 : 0.035)
        for (const s of [-1, 1]) {
          railing(steel, [x + s * (hw - 0.05), HY1 - 0.2], [x + s * (hw - 0.05), y], zb, 0.95, detail ? 0.26 : 2.1, detail ? 0.018 : 0.035)
        }
      }
    })
    // the two bell-shaped front gables over the balconies, each with a pair of small arched windows
    for (const x of GABLES) {
      const full: XY[] = [[GH, EAVE - 0.6], [GH, EAVE + 0.45], [2.5, EAVE + 0.75], [2.0, EAVE + 1.15], [1.7, EAVE + 1.75], [1.5, EAVE + 2.5], [1.25, EAVE + 3.0], [0.8, EAVE + 3.4], [0.0, EAVE + 3.6]]
      const r = symRows(U(x), full)
      bandSlab(white, N.f, r, -0.75, 0.1)
      backBand(white, N.f, r.slice(1), -0.75)
      const f: Face = { ...N.f, o: [N.f.o[0], N.f.o[1] + 0.1, 0] }
      for (const s of [-1, 1]) archWnd(win, white, f, U(x) + s * 0.72, 0.4, EAVE + 0.55, EAVE + 1.6, detail ? 1 : 0, detail)
    }
    // eave cornice between the gables, string course over the ground floor, downpipes
    for (const [a, b] of [[HX0, GABLES[0] - GH], [GABLES[0] + GH, GABLES[1] - GH], [GABLES[1] + GH, HX1]]) faceBox(white, N.f, U(b), U(a), EAVE - 0.5, EAVE - 0.16, 0.32, -0.03)
    if (detail) for (const [a, b] of [[HX0, GABLES[0] - 2.15], [GABLES[0] + 2.15, HJ - 0.1], [HJ + 0.1, GABLES[1] - 2.15], [GABLES[1] + 2.15, HX1]]) faceBox(white, N.f, U(b), U(a), 5.05, 5.22, 0.14, -0.03)
    for (const x of detail ? [-2.35, HJ, 21.85] : [HJ]) faceBox(steel, N.f, U(x) - 0.06, U(x) + 0.06, 0, EAVE - 0.5, 0.2, -0.02)
    // the rear over the low strip (estimated)
    const S = faces(HX0, HX1, HY0, HY1).S
    for (let i = 0; i < 9; i++) for (const z of [9.7, 12.9, 16.2]) wnd(win, wf, S.f, 1.5 + i * 2.65, 1.1, z, z + 1.8, 2, 0.7)
  }

  // ------------------------------------------------------------ the brick-and-pebbledash block east of it (1950s-60s)
  const CX0 = HX1, CX1 = 33.9, CTOP = 12.8
  block(white, steel, rect(CX0, CX1, HY0, 33.0), 0, 15.8)
  coping(steel, rect(CX0, CX1, HY0, 33.0), 15.8, 0.25, 0.07, 0.3)
  sides(taupe, rect(CX0, CX1, 33.0, HY1), 0, CTOP, [0, 2]); cap(steel, rect(CX0, CX1, 33.0, HY1), CTOP)
  {
    const N = faces(CX0, CX1, 33.0, HY1).N // u runs west from x = 33.9
    const PE = 0.5, PM = 0.6, bwid = (N.L - 2 * PE - 3 * PM) / 4
    const left = (i: number) => PE + i * (bwid + PM)
    // the recessed entrance in the west bay under a deep timber canopy
    const e0 = left(3) + 0.1, e1 = left(3) + bwid - 0.1, eh = 3.7, D = 1.7
    const hole: [number, number, number][] = [[e0, e1, 0], [e0, e1, eh]]
    wallWithHole(taupe, N.f, 0, N.L, 0, 5.5, hole)
    panel(taupe, N.f, rect(0, N.L, 5.5, CTOP), 0)
    tunnel(white, N.f, hole, 0, -D); band(white, N.f, hole, -D)
    for (let k = 0; k < 3; k++) faceBox(steel, N.f, e0 - 0.05, e1 + 0.05, 0, 0.62 + 0.17 * k, -0.1 - 0.32 * k, -D - 0.02, false)
    wnd(win, sf, faceAt(CX1, HY1 - D, 0, 1), (e0 + e1) / 2, 1.5, 0.98, 3.2, 2, 0.78)
    faceBox(taupe, N.f, left(2) + 0.5, N.L - 0.15, 4.0, 4.65, 2.2, -0.03)
    // brick piers the full height, white three-light windows between them
    const pier: [number, number][] = [[0, PE], [N.L - PE, N.L], ...[1, 2, 3].map((i) => [left(i) - PM, left(i)] as [number, number])]
    for (const [a, b] of pier) {
      const low = b > left(2) + 0.5 // the canopy crosses the piers round the entrance
      for (const [z0, z1] of low ? [[0, 4.0], [4.65, CTOP - 0.75]] : [[0, CTOP - 0.75]]) faceBox(red, N.f, a, b, z0, z1, 0.1, 0, false)
    }
    for (const [k, z0, z1] of [[0, 2.5, 4.75], [1, 6.1, 8.4], [2, 9.6, 11.7]]) for (let i = 0; i < (k ? 4 : 3); i++) {
      if (k === 0 && i === 2) { wnd(win, wf, N.f, left(i) + bwid / 2, bwid - 0.05, z0, 3.95, 3, 0); continue } // its head is behind the canopy
      wnd(win, wf, N.f, left(i) + bwid / 2, bwid - 0.05, z0, z1, 3, 0.3)
    }
    // the projecting concrete fascia
    faceBox(taupe, N.f, 0, N.L, CTOP - 0.75, CTOP + 0.1, 0.55, -0.4)
    backBand(taupe, N.f, [[0, N.L, CTOP], [0, N.L, CTOP + 0.1]], -0.4)
  }

  return [
    { part: brick, material: finish('volkstheater-brick', 0xc08a5c) },
    { part: white, material: PALETTE.trim },
    { part: red, material: finish('volkstheater-brick-red', 0x96503e) },
    { part: taupe, material: finish('volkstheater-render', 0x9a8469) },
    { part: win, material: finish('window-volkstheater', 0x5c5450) },
    { part: steel, material: finish('volkstheater-steel', 0x6b7176) },
  ]
}

/** A capped octagonal drum. */
function cyl(p: Part, x: number, y: number, r: number, z0: number, z1: number) {
  const ring: XY[] = []
  for (let k = 0; k < 8; k++) { const a = ((k + 0.5) / 8) * 2 * Math.PI; ring.push([x + r * Math.cos(a), y + r * Math.sin(a)]) }
  prism(p, ring, z0, z1, true, true)
}

/** A gabled block over x0..x1, y0..y1, ridge along y at the middle; eave z, ridge zr. */
function gabled(wall: Part, roofP: Part, x0: number, x1: number, y0: number, y1: number, eave: number, zr: number) {
  prism(wall, rect(x0, x1, y0, y1), 0, eave, false)
  const xm = (x0 + x1) / 2, o = 0.3, k = (zr - eave) / ((x1 - x0) / 2), ze = eave - o * k
  poly(wall, [[x0, y0, eave], [x1, y0, eave], [xm, y0, zr]], [0, -1, 0])
  poly(wall, [[x1, y1, eave], [x0, y1, eave], [xm, y1, zr]], [0, 1, 0])
  const w: V3[] = [[x0 - o, y1 + o, ze], [x0 - o, y0 - o, ze], [xm, y0 - o, zr], [xm, y1 + o, zr]]
  const e: V3[] = [[x1 + o, y0 - o, ze], [x1 + o, y1 + o, ze], [xm, y1 + o, zr], [xm, y0 - o, zr]]
  poly(roofP, w, [-k, 0, 1]); poly(roofP, e, [k, 0, 1])
  // the undersides, seen where the sheets stand out past the walls
  poly(roofP, w.reverse(), [k, 0, -1]); poly(roofP, e.reverse(), [-k, 0, -1])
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
    // its underside, seen where it stands out past the end walls
    poly(roofP, [[xa, y0 - 0.2, za], [xa, y1 + 0.2, za], [xb, y1 + 0.2, zb], [xb, y0 - 0.2, zb]])
  }
  // the end walls under the arch
  for (const [y, n] of [[y0, -1], [y1, 1]] as [number, number][]) {
    for (let i = 0; i < seg; i++) {
      const [xa, za] = pts[i], [xb, zb] = pts[i + 1]
      poly(wall, n < 0 ? [[xa, y, zs], [xb, y, zs], [xb, y, zb], [xa, y, za]] : [[xb, y, zs], [xa, y, zs], [xa, y, za], [xb, y, zb]], [0, n, 0])
    }
  }
}

if (import.meta.main) {
  await saveLods('rostock-volkstheater', 'Volkstheater Rostock', build(false), build(true), {
    frame: 'Y up, -Z north, +X east; metres; ground anchor',
    anchor: [54.091086, 12.118404],
    bearing: 22,
  }, 6500)
}
