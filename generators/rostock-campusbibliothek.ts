/**
 * Universitätsbibliothek Rostock, Bereichsbibliothek Südstadt
 * ("Campusbibliothek Südstadt"), Albert-Einstein-Straße 6, 2004: original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-campusbibliothek.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-campusbibliothek.glb, the low model;
 * - models/rostock-campusbibliothek.detail.glb: a mullion per 2.5 m bay
 *   and a desk-height transom on every floor of the curtain walls, the
 *   reading desks' pale yellow blocks seen through the glass, the timber
 *   louvres as a slat every 0.75 m, the porch's UNIVERSITÄTSBIBLIOTHEK
 *   letters, doors and notice window, the loggia's mullions and rails, the
 *   skylights' glazing bars, the white ducts, two air-handling units and
 *   two vent cowls on the roof.
 *
 * Map frame: x along bearing 137.4, y along bearing 47.4 (the outline's
 * walls, to 0.1 degrees), z up, metres; placement bearing 47.4. Anchor =
 * the centroid of the OSM outline way/33740176, lng 12.1037108, lat
 * 54.0755126. z = 0 is the lowest ground at the building: the sunken car
 * park along the north-west face. Over it (DGM and DOM) the plaza on the
 * north-east is at 3.5, the lawn on the south-west at 3.4, the ground
 * south-east of the building at 2.8. Every wall runs down to z = 0, so the
 * model stands on the car park and its base is under the ground elsewhere;
 * elevation 0.
 *
 * One building: an L of four storeys, the main bar running south-east
 * (75 x 26 m) and the wing running north-east from its west end (23 x
 * 38 m). The two inner faces round the raised plaza are glass curtain walls
 * showing the reading floors; the outer faces are clad in tan plates and,
 * on the long south-west face, tan timber louvres, with an open two-storey
 * glazed loggia cut out of the south corner.
 *
 * Identity, in order: the glass L round the plaza, four storeys of clear
 * glass with pale floor bands and the reading floors' yellow desks behind;
 * the glazed top storey projecting over the plaza at the main bar's
 * south-east end; the closed tan box outside, louvred on the south-west,
 * with the loggia cut into its south corner; the white penthouse L on the
 * roof with two glazed skylight ridges along the inner edges; the low grey
 * porch with the UNIVERSITÄTSBIBLIOTHEK letters at the wing's north-east
 * end.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): the outline way/33740176
 *    (building university, 4 levels, height 20, colour #E6BD73, name
 *    Campusbibliothek Südstadt) and its parts, all inside it: the timber
 *    louvres round the loggia (199407085, height 12, #E6BD73), the
 *    projecting top storey (199407084, 16-20 m), the white penthouse
 *    (199407090, 20-22 m), the porch (199407088, 2.5 m) and the low stair
 *    annex at the west corner (199407087, 2.5 m). The outline's notches
 *    (the south-east end, the wing's north-east end) are drawn as mapped.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Over z = 0: the parapet
 *    20.2, the penthouse 22.7 (where the DOM has it: 2-4 m east of OSM's
 *    part), the loggia's floor 12.0 at x 39.4-45.4, y -23.6 to -16.8 (OSM's
 *    part reaches 4 m further north-west, where the DOM reads roof), the
 *    porch 6.9; the grounds as above.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the two glazed skylight
 *    bands along the inner edges, the white ducts and the units on the
 *    roof, the penthouse L, the loggia's open square.
 *  - Photos (Wikimedia Commons, licences checked with the Commons API):
 *    SKasten, "UB Rostock Suedstadt 170224 04.jpg" and "... 05.jpg", 2017,
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:UB_Rostock_Suedstadt_170224_05.jpg
 *      (from the plaza: both curtain walls, the storey heights (ground
 *      floor 4.7 m, three of 3.78 m, a 0.65 m parapet, scaled to the DOM's
 *      roof), the bays, the transoms, the yellow desks, the porch at the
 *      wing's end, the two cowls);
 *    SKasten, "UB Rostock Suedstadt 170224 02.jpg", 2017, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:UB_Rostock_Suedstadt_170224_02.jpg
 *      (the main bar's inner face and its projecting top storey);
 *    SKasten, "UB Rostock Suedstadt 170224 03.jpg", 2017, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:UB_Rostock_Suedstadt_170224_03.jpg
 *      (the porch: grey panels, the fascia letters, the doors);
 *    SKasten, "UB Rostock Suedstadt 170224 01.jpg", 2017, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:UB_Rostock_Suedstadt_170224_01.jpg
 *      (from the car park: the north-west face, plain tan with a window
 *      band in the top storey);
 *    Blueser2805, "UB Rostock 2013.jpg", 2013, CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:UB_Rostock_2013.jpg
 *      (the plaza side, the wing with its outside blinds down);
 *    Ch. Pagenkopf, "Unibibo.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Unibibo.jpg
 *      (the louvred south-west face, the loggia cut into the south corner
 *      under the louvres' top band, its corner post and rail, the plated
 *      west end of that face with a window band per floor).
 *  - OSM's facade parts: the louvres (206291766, wood) from x -7.9 to the
 *    loggia, plates (206291772) west of them; its two glass skylight parts
 *    (206291765, 206291770) lie 1.5-3 m off the bands the DOP shows, which
 *    are drawn where the DOP has them.
 *    Look only: "Uni-Rostock-Bibo.jpg" (CC BY-SA 2.5, no author given, a
 *    "©AE" watermark): the curtain walls lit at night.
 *
 * Numbers: measured (DOM, DGM, DOP, OSM) as listed; from the photos: the
 * storey heights, the bays (2.5 m, every third drawn in the low model), the
 * porch's fascia and its letters (0.42 m), the loggia's rail and post, the
 * louvres' band over the loggia (0.9 m); estimated: the window bands on
 * the outer faces (one photo each), the desks' size and spacing, the
 * skylights' ridge (0.5 m) and the ducts' height. The 1 m DOM does not
 * see the 0.35 m band over the loggia or the corner post; both are from
 * Unibibo.
 *
 * Doubts: the north-west face is seen in one distant photo and the
 * wing's north-east end and the south-east end in none square-on; neither
 * end gets windows. The louvres and plates are one tan, as OSM's two
 * colours (#E6BD73, #E8B879) nearly are. The small UNIVERSITÄT ROSTOCK
 * letters on the south-east end are left out. The curtain walls are drawn
 * opaque in a light glass colour with the floors' desks as flat blocks on
 * it; the outside blinds of the 2013 photo are not drawn.
 *
 * Identity record: the OSM outline carries wikidata Q1504057, which is the
 * library as an institution (founded 1569, all its branches), not this
 * building, so no wikidata is set on the placement.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { saveLods } from './rostock-rathaus'
import { backBand, faceBox, panel, poly, prism, rect, type Face, type Mat, type XY } from './rostock-steintor'

// ---------------------------------------------------------------- kit

const area = (r: XY[]) => r.reduce((s, [x, y], i) => { const [u, v] = r[(i + 1) % r.length]; return s + x * v - u * y }, 0) / 2
function earcut(ring: XY[]): [XY, XY, XY][] {
  const r = area(ring) < 0 ? [...ring].reverse() : [...ring]
  const out: [XY, XY, XY][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (r.length > 3 && guard++ < 10000) {
    let cut = false
    for (let i = 0; i < r.length; i++) {
      const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length]
      if (cr(a, b, c) <= 1e-9) continue
      if (r.some((p) => p !== a && p !== b && p !== c && inside(p, a, b, c))) continue
      out.push([a, b, c]); r.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (r.length === 3) out.push([r[0], r[1], r[2]])
  return out
}
function cap(p: Part, ring: XY[], z: number, up = true) {
  for (const [a, b, c] of earcut(ring)) {
    if (up) poly(p, [[a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z]], [0, 0, 1])
    else poly(p, [[a[0], a[1], z], [c[0], c[1], z], [b[0], b[1], z]], [0, 0, -1])
  }
}
const norm = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }
/** The face of wall a→b of a counter-clockwise ring (outward normal), u from a. */
function faceOf(a: XY, b: XY): { f: Face; L: number } {
  const d = norm([b[0] - a[0], b[1] - a[1]])
  return { f: { o: [a[0], a[1], 0], U: [d[0], d[1], 0], n: [d[1], -d[0], 0] }, L: Math.hypot(b[0] - a[0], b[1] - a[1]) }
}
/** faceBox closed at its back (d0) too, for a box seen from both sides, such as a parapet seen over the roof. */
function closedBox(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d1: number, d0: number, bottom = true) {
  faceBox(p, f, u0, u1, z0, z1, d1, d0, bottom)
  backBand(p, f, [[u0, u1, z0], [u0, u1, z1]], d0)
}
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true, bottom = false) => prism(p, rect(x0, x1, y0, y1), z0, z1, top, bottom)

// ---------------------------------------------------------------- the plan (OSM, DOM) and heights (DOM)

const X0 = -29.6, X1 = 45.4, Y0 = -23.6, YI = 2.8, XI = -6.4, Y1 = 41.3
const ROOF = 20.2, PARA = 0.65, SLAB = ROOF - PARA
const GP = 3.5 // the plaza's ground
const FLOORS = [GP, GP + 4.7, GP + 4.7 + 3.78, GP + 4.7 + 7.56, SLAB] // floor levels (photos, scaled by the DOM's roof)
// the loggia in the south corner, open to the sky over its floor (DOM 12.0)
const LX = 39.4, LY = -16.8, LZ = 12.0
// the projecting top storey on the main bar's inner face (OSM 199407084)
const PX0 = 21.9, PY = 4.1
// the porch at the wing's north-east end (OSM 199407088, DOM 6.9)
const QX = -3.1, QY0 = 26.1, QY1 = 40.3, QZ = 6.9
// the penthouse L (DOM 22.7; OSM 199407090 sits 2-4 m west of where the DOM has it)
const PZ = 22.7
const PENT: XY[][] = [rect(-22.8, 11.0, -15.0, -7.0), rect(-22.8, -16.8, -7.0, 8.8)]

/** The shell's ring, counter-clockwise, and what each wall is: tan cladding, the curtain wall, or a loggia wall. */
const RING: [XY, 'tan' | 'glass' | 'loggia'][] = [
  [[X0, Y0], 'tan'], [[LX, Y0], 'loggia'], [[LX, LY], 'loggia'], [[X1, LY], 'tan'], [[X1, -6.9], 'tan'],
  [[42.9, -6.9], 'tan'], [[42.9, -3.5], 'tan'], [[X1, -3.5], 'tan'], [[X1, YI], 'glass'], [[XI, YI], 'glass'],
  [[XI, 40.3], 'tan'], [[-14.6, 40.3], 'tan'], [[-14.6, 37.7], 'tan'], [[-17.3, 37.7], 'tan'], [[-17.3, Y1], 'tan'],
  [[X0, Y1], 'tan'],
]
const L = RING.map(([p]) => p)
/** Where the timber louvres start on the south-west face (OSM 206291766); plates to the west of it (206291772). */
const LOUV = -7.9

// ---------------------------------------------------------------- the porch letters (detail)
// A plain sans in capitals (170224 03): centre-lines in cap units.
const GL: Record<string, { w: number; d: (p: Pen) => void }> = {
  U: { w: 0.62, d: (p) => { p.moveTo([0, 1]).lineTo([0, 0.3]).arc([0.31, 0.3], Math.PI, 6).lineTo([0.62, 1]) } },
  N: { w: 0.62, d: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.62, 0]).lineTo([0.62, 1]) } },
  I: { w: 0, d: (p) => { p.moveTo([0, 0]).lineTo([0, 1]) } },
  V: { w: 0.66, d: (p) => { p.moveTo([0, 1]).lineTo([0.33, 0]).lineTo([0.66, 1]) } },
  E: { w: 0.5, d: (p) => { p.moveTo([0.5, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0]); p.moveTo([0, 0.5]).lineTo([0.42, 0.5]) } },
  R: { w: 0.56, d: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).arc([0.3, 0.74], -Math.PI, 6).lineTo([0, 0.48]); p.moveTo([0.26, 0.48]).lineTo([0.56, 0]) } },
  S: { w: 0.54, d: (p) => { p.moveTo([0.52, 0.86]).cubicTo([0.4, 1.05], [0.02, 1.02], [0.04, 0.76], 4).cubicTo([0.06, 0.52], [0.52, 0.5], [0.52, 0.24], 4).cubicTo([0.52, -0.04], [0.1, -0.04], [0.0, 0.14], 4) } },
  T: { w: 0.6, d: (p) => { p.moveTo([0, 1]).lineTo([0.6, 1]); p.moveTo([0.3, 1]).lineTo([0.3, 0]) } },
  'Ä': { w: 0.66, d: (p) => { p.moveTo([0, 0]).lineTo([0.33, 1]).lineTo([0.66, 0]); p.moveTo([0.14, 0.38]).lineTo([0.52, 0.38]); p.moveTo([0.2, 1.18]).lineTo([0.2, 1.3]); p.moveTo([0.46, 1.18]).lineTo([0.46, 1.3]) } },
  B: { w: 0.54, d: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.28, 1]).arc([0.28, 0.76], -Math.PI, 6).lineTo([0, 0.52]).lineTo([0.3, 0.52]).arc([0.3, 0.26], -Math.PI, 6).lineTo([0, 0]) } },
  L: { w: 0.46, d: (p) => { p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.46, 0]) } },
  O: { w: 0.76, d: (p) => { p.circle([0.38, 0.5], 0.38, 0.5, 14) } },
  H: { w: 0.62, d: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.62, 0]).lineTo([0.62, 1]); p.moveTo([0, 0.5]).lineTo([0.62, 0.5]) } },
  K: { w: 0.58, d: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.58, 1]).lineTo([0, 0.42]); p.moveTo([0.18, 0.58]).lineTo([0.58, 0]) } },
}
function porchLetters(p: Part, f: Face, u0: number, u1: number, zb: number, cap: number, off: number) {
  const word = 'UNIVERSITÄTSBIBLIOTHEK', stroke = 0.12
  const widths = [...word].map((c) => GL[c].w + stroke)
  const free = (u1 - u0) - widths.reduce((a, b) => a + b, 0) * cap
  const gap = free / (word.length - 1) / cap
  let u = 0
  for (const ch of word) {
    const pen = new Pen(); GL[ch].d(pen)
    const at = u + stroke / 2
    strokes(p, pen.paths as Pt[][], { width: stroke, depth: 0.04 / cap, place: (lu, v, w) => { const q = u0 + (at + lu) * cap; return [f.o[0] + f.U[0] * q + f.n[0] * (off + w * cap), f.o[1] + f.U[1] * q + f.n[1] * (off + w * cap), zb + v * cap] } })
    u += GL[ch].w + stroke + gap
  }
}

// ---------------------------------------------------------------- build

export function build(detail: boolean): Mat[] {
  const tan = new Part(), win = new Part(), frame = new Part(), roof = new Part(), glass = new Part(), desk = new Part()
  const alu = frame // the curtain walls' frames and floor lines, pale (STYLE: a window wall with pale mullion and floor lines)

  // ------------------------------------------------ the shell
  for (let i = 0; i < L.length; i++) {
    const a = L[i], b = L[(i + 1) % L.length], kind = RING[i][1]
    const { f, L: len } = faceOf(a, b)
    if (kind === 'glass') {
      panel(tan, f, rect(0, len, 0, GP), 0)
      panel(win, f, rect(0, len, GP, SLAB), 0)
      panel(tan, f, rect(0, len, SLAB, ROOF), 0)
    } else if (kind === 'loggia') {
      panel(win, f, rect(0, len, LZ, SLAB), 0)
      panel(tan, f, rect(0, len, SLAB, ROOF), 0)
    } else if (a[0] === X0 && b[0] === X0) {
      // the north-west wall stands over the sunken car park, the lowest ground: drawn in 1 m strips so both
      // levels of detail touch the ground in the same places and the map sets them at the same height
      const n = Math.ceil(len)
      for (let k = 0; k < n; k++) panel(tan, f, rect((len * k) / n, (len * (k + 1)) / n, 0, ROOF), 0)
    } else panel(tan, f, rect(0, len, 0, ROOF), 0)
    // the parapet: its coping and its inner face
    // (closed at the back: its inner face is seen over the roof; the glass walls' pale coping stands 3 cm
    // above the tan one so the two tops never lie in one plane where they meet at the corners)
    closedBox(kind === 'glass' ? alu : tan, f, kind === 'tan' ? -0.03 : 0, len + (kind === 'tan' ? 0.03 : 0), ROOF - 0.5, ROOF + (kind === 'glass' ? 0.08 : 0.05), 0.05, -0.35, false)
  }
  cap(roof, L, ROOF - 0.5)
  cap(roof, L, 0, false) // the floor, under the ground: the whole plan stands at z = 0, so the map reads the model as flat

  // ------------------------------------------------ the loggia: its floor block, the frame left across its open sides
  {
    const s: Face = { o: [LX, Y0, 0], U: [1, 0, 0], n: [0, -1, 0] }, e: Face = { o: [X1, Y0, 0], U: [0, 1, 0], n: [1, 0, 0] }
    panel(tan, s, rect(0, X1 - LX, 0, LZ), 0)
    panel(tan, e, rect(0, LY - Y0, 0, LZ), 0)
    cap(tan, rect(LX, X1, Y0, LY), LZ)
    // the band of louvres carried across the top of the opening, and the corner post (Unibibo)
    box(tan, LX, X1, Y0, Y0 + 0.35, ROOF - 0.9, ROOF + 0.05, true, true)
    box(tan, X1 - 0.35, X1, Y0 + 0.35, LY, ROOF - 0.9, ROOF + 0.05, true, true)
    box(frame, X1 - 0.3, X1 - 0.05, Y0 + 0.05, Y0 + 0.3, LZ, ROOF - 0.9)
    if (detail) {
      // the rail between the two storeys and the parapet rail
      for (const z of [LZ + 3.75, LZ + 1.0]) {
        box(frame, LX, X1 - 0.3, Y0 + 0.12, Y0 + 0.24, z - 0.12, z)
        box(frame, X1 - 0.24, X1 - 0.12, Y0 + 0.3, LY, z - 0.12, z)
      }
      // mullions on the loggia's glass walls
      for (const [a, b] of [[[LX, Y0], [LX, LY]], [[LX, LY], [X1, LY]]] as [XY, XY][]) {
        const { f, L: len } = faceOf(a, b), n = Math.round(len / 2.5)
        for (let k = 1; k < n; k++) { const u = (len * k) / n; faceBox(frame, f, u - 0.06, u + 0.06, LZ, SLAB, 0.08, 0, false) }
        faceBox(frame, f, 0, len, LZ + 3.6, LZ + 3.9, 0.08, 0, true)
      }
    }
  }

  // ------------------------------------------------ the timber louvres (detail): a slat every 0.75 m (Unibibo)
  if (detail) {
    const sw = faceOf([X0, Y0], [LX, Y0]).f
    const s: Face = { o: [LX, Y0, 0], U: [1, 0, 0], n: [0, -1, 0] }, e: Face = { o: [X1, Y0, 0], U: [0, 1, 0], n: [1, 0, 0] }
    for (let z = GP + 0.15; z < ROOF - 0.3; z += 0.75) { // from the lawn up (DGM)
      faceBox(tan, sw, LOUV - X0, LX - X0, z, z + 0.14, 0.09, 0, true)
      if (z < LZ - 0.2 || z > ROOF - 0.9) {
        faceBox(tan, s, 0, X1 - LX + 0.09, z, z + 0.14, 0.09, 0, true)
        faceBox(tan, e, -0.09, LY - Y0, z, z + 0.14, 0.09, 0, true)
      }
    }
  }

  // ------------------------------------------------ the outer faces' windows
  {
    // the plated west end of the south-west face (OSM 206291772): a band per floor (Unibibo)
    const sw = faceOf([X0, Y0], [LX, Y0]).f
    for (const z of FLOORS.slice(0, 4)) panel(win, sw, rect(1.2, LOUV - X0 - 1.2, z + 1.0, z + 2.5), 0.04)
    // the top-storey band on the long north-west face (170224 01)
    const nw = faceOf([X0, Y1], [X0, Y0]).f
    panel(win, nw, rect(2.0, Y1 - Y0 - 2.0, FLOORS[3] + 0.9, FLOORS[3] + 2.5), 0.04)
    if (detail) for (let u = 2.0 + 1.25; u < Y1 - Y0 - 2.0; u += 1.25) faceBox(frame, nw, u - 0.05, u + 0.05, FLOORS[3] + 0.9, FLOORS[3] + 2.5, 0.08, 0, false)
  }

  // ------------------------------------------------ the curtain walls on the plaza
  const main = faceOf([X1, YI], [XI, YI]), wing = faceOf([XI, YI], [XI, 40.3])
  for (const [face, len, isWing] of [[main.f, main.L, false], [wing.f, wing.L, true]] as [Face, number, boolean][]) {
    const end = isWing ? QY0 - YI : len // the wing's wall behind the porch keeps its glass, the bands stop at the porch
    // the main face's bands and mullions start 3 cm in from its east corner, so their ends there do not lie in
    // the plane of the projecting top storey's east end
    const s0 = isWing ? 0 : 0.03
    for (const z of FLOORS.slice(1, 4)) faceBox(alu, face, s0, len, z - 0.2, z + 0.2, 0.12, 0, true)
    faceBox(alu, face, s0, len, SLAB - 0.05, SLAB + 0.15, 0.12, 0, true)
    faceBox(alu, face, s0, end, 0, GP + 0.3, 0.12, 0, true) // the sill band, run down into the ground
    // mullions: every third bay in the low model, every bay of 2.5 m in the detail
    const n = Math.round(len / 2.5), step = detail ? 1 : 3
    for (let k = 0; k <= n; k += step) {
      const u = (len * k) / n, w = detail ? 0.07 : 0.12
      faceBox(alu, face, Math.max(s0, u - w), Math.min(len - (isWing ? 0.03 : 0), u + w), GP + 0.3, SLAB, 0.1, 0, false) // the wing's last one stops short of the porch's end face
    }
    // a transom at desk height on every floor (detail; 170224 03, 04)
    if (detail) for (const z of FLOORS.slice(0, 4)) faceBox(alu, face, s0, isWing ? QY0 - YI : len, z + 1.15, z + 1.25, 0.08, 0, true)
    // the reading floors' pale yellow desks behind the glass (detail): one in every other bay at each floor's foot
    if (detail) {
      for (let fl = 0; fl < 4; fl++) {
        const z = FLOORS[fl] + (fl === 0 ? 0.3 : 0.2)
        for (let k = fl % 2; k < n; k += 2) {
          const u0 = (len * k) / n + 0.45, u1 = (len * (k + 1)) / n - 0.45
          if (fl === 0 && isWing && u1 > QY0 - YI - 0.5) continue
          panel(desk, face, rect(u0, u1, z, z + 0.95), 0.03)
        }
      }
    }
  }
  // the projecting top storey at the main bar's south-east end (OSM 199407084; 170224 02)
  {
    // a closed box against the curtain wall: front, both ends, soffit and roof (the east end was open and the
    // west end open below the glass, so the front read as a loose glazed sheet)
    const z0 = FLOORS[3] - 0.2, w = X1 - PX0, zt = ROOF + 0.12
    const front = faceOf([X1, PY], [PX0, PY]).f
    panel(win, front, rect(0, w, z0, SLAB), 0)
    faceBox(alu, front, -0.05, w + 0.05, z0 - 0.3, z0 + 0.2, 0.08, 0, true)
    faceBox(alu, front, -0.05, w + 0.05, SLAB - 0.05, zt, 0.08, 0, true)
    poly(alu, [[PX0, YI, z0 - 0.3], [PX0, PY, z0 - 0.3], [X1, PY, z0 - 0.3], [X1, YI, z0 - 0.3]], [0, 0, -1])
    const wside: Face = { o: [PX0, PY, 0], U: [0, -1, 0], n: [-1, 0, 0] }
    const eside: Face = { o: [X1, YI, 0], U: [0, 1, 0], n: [1, 0, 0] }
    for (const sd of [wside, eside]) {
      panel(alu, sd, rect(0, PY - YI, z0 - 0.3, z0), 0)
      panel(win, sd, rect(0, PY - YI, z0, SLAB), 0)
      panel(alu, sd, rect(0, PY - YI, SLAB, zt), 0)
    }
    cap(roof, rect(PX0, X1, YI, PY), zt)
    const n = Math.round(w / 2.5), step = detail ? 1 : 3
    for (let k = 0; k <= n; k += step) { const u = (w * k) / n; faceBox(alu, front, Math.max(-0.05, u - 0.1), Math.min(w + 0.05, u + 0.1), z0, SLAB, 0.1, 0, false) }
  }

  // ------------------------------------------------ the porch at the wing's north-east end (170224 03, 05)
  {
    // grey panels: a closed box at each end, the canopy with its deep fascia between, the doors set back
    box(roof, XI, QX, QY0, QY0 + 4.4, GP, QZ)
    box(roof, XI, QX - 0.0, QY1 - 2.6, QY1, GP, QZ + 0.1)
    box(roof, XI, QX, QY0 + 4.4, QY1 - 2.6, QZ - 0.9, QZ, true, true)
    const fr: Face = { o: [QX, QY0, 0], U: [0, 1, 0], n: [1, 0, 0] }
    if (detail) {
      porchLetters(frame, fr, 0.5, QY1 - QY0 - 3.0, QZ - 0.72, 0.42, 0.0)
      // the doors and their glazing, set back under the canopy
      const back: Face = { o: [XI + 1.2, QY0, 0], U: [0, 1, 0], n: [1, 0, 0] }
      box(win, XI, XI + 1.2, QY0 + 4.4, QY1 - 2.6, GP, QZ - 0.9, false)
      panel(desk, back, rect(6.2, 8.4, GP, GP + 2.4), 0.02)
      for (let y = QY0 + 5.4; y < QY1 - 2.6; y += 1.2) faceBox(frame, back, y - QY0 - 0.04, y - QY0 + 0.04, GP, QZ - 0.9, 0.08, 0, false)
      // the notice window in the closed box
      panel(win, fr, rect(1.0, 3.2, GP + 1.4, GP + 2.4), 0.02)
    }
  }
  // the low stair annex at the west corner (OSM 199407087)
  box(roof, X0 - 1.1, X0, Y0, Y0 + 4.5, 0, GP + 2.5)

  // ------------------------------------------------ the roof: penthouse, skylight bands, fittings
  for (const r of PENT) prism(frame, r, ROOF - 0.5, PZ, true)
  // the skylight bands along the inner edges (DOP): low glazed ridges
  const sky = (x0: number, x1: number, y0: number, y1: number) => {
    const alongX = x1 - x0 > y1 - y0, z0 = ROOF - 0.5, zs = ROOF + 0.1, zr = ROOF + 0.6
    prism(tan, rect(x0, x1, y0, y1), z0, zs, false)
    if (alongX) {
      const ym = (y0 + y1) / 2
      poly(glass, [[x0, y0, zs], [x1, y0, zs], [x1, ym, zr], [x0, ym, zr]])
      poly(glass, [[x1, y1, zs], [x0, y1, zs], [x0, ym, zr], [x1, ym, zr]])
      poly(tan, [[x0, y0, zs], [x0, ym, zr], [x0, y1, zs]], [-1, 0, 0])
      poly(tan, [[x1, y1, zs], [x1, ym, zr], [x1, y0, zs]], [1, 0, 0])
    } else {
      const xm = (x0 + x1) / 2
      poly(glass, [[x1, y0, zs], [x1, y1, zs], [xm, y1, zr], [xm, y0, zr]])
      poly(glass, [[x0, y1, zs], [x0, y0, zs], [xm, y0, zr], [xm, y1, zr]])
      poly(tan, [[x1, y0, zs], [xm, y0, zr], [x0, y0, zs]], [0, -1, 0])
      poly(tan, [[x0, y1, zs], [xm, y1, zr], [x1, y1, zs]], [0, 1, 0])
    }
    if (detail) {
      const n = Math.round(Math.max(x1 - x0, y1 - y0) / 2.0)
      for (let k = 1; k < n; k++) {
        if (alongX) { const x = x0 + ((x1 - x0) * k) / n, ym = (y0 + y1) / 2; poly(frame, [[x - 0.06, y0, zs + 0.02], [x + 0.06, y0, zs + 0.02], [x + 0.06, ym, zr + 0.02], [x - 0.06, ym, zr + 0.02]]); poly(frame, [[x + 0.06, y1, zs + 0.02], [x - 0.06, y1, zs + 0.02], [x - 0.06, ym, zr + 0.02], [x + 0.06, ym, zr + 0.02]]) }
        else { const y = y0 + ((y1 - y0) * k) / n, xm = (x0 + x1) / 2; poly(frame, [[x1, y - 0.06, zs + 0.02], [x1, y + 0.06, zs + 0.02], [xm, y + 0.06, zr + 0.02], [xm, y - 0.06, zr + 0.02]]); poly(frame, [[x0, y + 0.06, zs + 0.02], [x0, y - 0.06, zs + 0.02], [xm, y - 0.06, zr + 0.02], [xm, y + 0.06, zr + 0.02]]) }
      }
    }
  }
  sky(-9.7, 41.3, -6.5, -1.7)
  sky(-14.0, -8.5, -0.5, 38.6)
  if (detail) {
    // the white ducts (DOP): pairs along the wing, a bundle along the main bar, one along the south side
    const duct = (x0: number, x1: number, y0: number, y1: number) => box(frame, x0, x1, y0, y1, ROOF - 0.5, ROOF + 0.4)
    duct(-23.3, -22.4, 8.8, 38.6); duct(-22.1, -21.2, 8.8, 38.6); duct(-16.6, -15.7, -0.5, 38.6)
    for (const y of [-7.6, -8.8, -10.0, -11.2]) duct(11.0, 41.0, y - 0.45, y + 0.45)
    duct(-5.0, 17.0, -16.9, -16.0)
    // the two air-handling units on the wing's roof (DOP) and the two vent cowls (photos)
    box(roof, -19.7, -17.0, 21.0, 25.0, ROOF - 0.5, ROOF + 1.4)
    box(roof, -19.7, -17.0, 27.0, 31.4, ROOF - 0.5, ROOF + 1.4)
    for (const [x, y] of [[19.5, 0.9], [29.0, 0.9]] as XY[]) {
      const ring: XY[] = Array.from({ length: 12 }, (_, i) => [x + 0.6 * Math.cos((i * Math.PI) / 6), y + 0.6 * Math.sin((i * Math.PI) / 6)] as XY)
      prism(frame, ring, ROOF - 0.5, ROOF + 1.3, true)
    }
  }

  return [
    { part: tan, material: finish('campusbibliothek-tan', 0xd9b585) },
    { part: win, material: windowVariant(2, 0xa9bfd1) }, // the clear glass reads light in daylight (photos)
    { part: frame, material: finish('campusbibliothek-frame', 0xd3d6d8) },
    { part: roof, material: PALETTE.roof },
    { part: glass, material: PALETTE.glass },
    { part: desk, material: windowVariant(3, 0xe2cd86) },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-campusbibliothek', 'Universitätsbibliothek Rostock, Campusbibliothek Südstadt', build(false), build(true), {
    frame: 'Y up, -Z north, +X east; metres; ground anchor',
    anchor: [54.0755126, 12.1037108],
    bearing: 47.4,
  }, 6500)
}
