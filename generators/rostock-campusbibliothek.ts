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
 *   reading desks' pale yellow blocks seen through the glass, finer louvres
 *   with their undersides, the frames and panes of the outer faces' window
 *   bands, the UNIVERSITÄTSBIBLIOTHEK and UNIVERSITÄT ROSTOCK letters, the
 *   porch's doors and notice window, the loggia's mullions and rails, the
 *   skylights' cross bars, the white ducts, the air-handling units and the
 *   vent cowls on the roof.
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
 * 38 m). A tall hall with a skylight runs down the middle of each arm and
 * ends in a narrow slot cut into the building's end, glazed from the ground
 * to the roof. The two inner faces round the raised plaza are glass curtain
 * walls showing the reading floors; the outer faces are clad in tan plates
 * and, on the long south-west face, a screen of tan timber louvres in front
 * of glass, with an open two-storey loggia cut out of the south corner.
 *
 * Identity, in order: the glass L round the plaza, four storeys of clear
 * glass with pale floor bands and the reading floors' yellow desks behind;
 * the glazed top storey projecting over the plaza at the main bar's
 * south-east end; the tan louvres outside with the loggia cut into the south
 * corner; the two skylights in line with the slots in the two ends; the
 * window bands round the west corner and the glass wall over the sunken
 * court; the white penthouse L on the roof; the low grey porch with the
 * UNIVERSITÄTSBIBLIOTHEK letters at the wing's north-east end.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): the outline way/33740176
 *    (building university, 4 levels, height 20, colour #E6BD73, name
 *    Campusbibliothek Südstadt) and its parts, all inside it: the louvres
 *    round the loggia (199407085, height 12), the projecting top storey
 *    (199407084, 16-20 m), the penthouse (199407090), the porch (199407088)
 *    and the low stair annex at the west corner (199407087, 2.5 m). OSM has
 *    the two slots 1.7 m (south-east) and 2.6 m (north-east) off, the wing's
 *    end stepped and the porch 0.8 m short; these follow the DOM and DOP.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Over z = 0: the parapet
 *    20.2, the penthouse 22.7, the loggia's floor 12.0 (x 39.4-45.4,
 *    y -23.6 to -14.9), the porch 6.9; the slots open to the ground at
 *    y -5.3 to -2.7 and x -14.9 to -12.0; the sunken court's floor 0.2 from
 *    the west corner to y 29.5; the grounds as above.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): everything on the roof,
 *    measured in the roof's own plane (its parapets lie 0.3 m south-east of
 *    OSM's walls): the skylights, 30 panes on the main bar and 22 on the
 *    wing, each ending at its slot's parapet and centred on it; the hipped
 *    cover where they meet; five short rooflights by the north-west parapet;
 *    the penthouse, ducts, units and cowls.
 *  - Photos by SKasten, 2017, CC BY-SA 4.0, Wikimedia Commons
 *    (https://commons.wikimedia.org/wiki/File:UB_Rostock_Suedstadt_170224_NN.jpg):
 *    01 (from the car park: the north-west face, its top window band from end
 *      to end, the lower bands at its west end only);
 *    02, 04, 05 (the plaza: both curtain walls, the storey heights (ground
 *      floor 4.7 m, three of 3.78 m, a 0.65 m parapet, scaled to the DOM's
 *      roof), bays, transoms, desks, the projecting storey, the porch);
 *    03 (the porch: grey panels, the fascia letters, the doors);
 *    07 (the wing's north-east end: plain tan plates, a small window in the
 *      slot's side);
 *    08 (the north-west face close up: the four window bands at the west
 *      corner, the low window under them, the two-storey glass wall over the
 *      sunken court with its grey floor band; heights and pane width, 1.7 m,
 *      by perspective from the roof edge and the storeys);
 *    11, 12, 16 (inside: the skylights' cross beams over the halls; the main
 *      hall's end glazed on every floor, in line with the skylight).
 *  - Photos by others, Wikimedia Commons:
 *    Ch. Pagenkopf, "Unibibo.jpg", 2009, CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Unibibo.jpg (the louvres, the
 *      loggia with its post, rail, glass and dark walls, the plated west end
 *      with a window band per floor, the south-east end and its slot);
 *    Ch. Pagenkopf, "Universitätsbibliothek Rostock.jpg", 2009, CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Universit%C3%A4tsbibliothek_Rostock.jpg
 *      (at night: the whole louvred face lit from inside on four floors, its
 *      posts and floors dark, the loggia's inner wall unlit);
 *    Blueser2805, "UB Rostock 2013.jpg", 2013, CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:UB_Rostock_2013.jpg
 *      (the plaza side, the wing with its outside blinds down).
 *  - Street photos by Panoramax contributor "!i!", 21 November 2022,
 *    CC BY-SA 4.0 (https://api.panoramax.xyz/#focus=pic&pic=<id>):
 *    1a8c8011-2e7a-414a-ad24-3e7b81bf756d and
 *    59c2f8de-6c4c-4588-ae66-2e21732b4a51 (the south-east end: the letters,
 *    the slot with three small windows and a door in its side wall, the
 *    louvred band over the loggia);
 *    0a39f77b-5e34-4cee-962f-a01a07b5ed5f (the wing and the porch).
 *
 * Numbers: measured (DOM, DGM, DOP, OSM) as listed; from the photos: the
 * storey heights, the bays (2.5 m, every third drawn in the low model), the
 * porch's letters (0.42 m), the window bands' heights and lengths, the
 * louvres' band over the loggia (1.7 m); estimated: the slats' spacing (0.84
 * and 0.42 m for about 0.15 m in reality), the desks' size, the skylights'
 * and ducts' heights.
 *
 * Doubts: the back of the north-east slot is seen in no photo; OSM maps it as
 * glass and it is drawn like the south-east one, as are its two upper side
 * windows. The glass wall's north end over the sunken court is hidden behind
 * a substation and taken from the court's end in the DGM. The louvres and
 * plates are one tan. The curtain walls are drawn opaque in a light glass
 * colour with the floors' desks as flat blocks on it; the outside blinds are
 * not drawn. The skylights stay dark at night.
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

/** A shallow hipped cover. */
function loftHip(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const c: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, z1], r = rect(x0, x1, y0, y1)
  for (let i = 0; i < 4; i++) { const a = r[i], b = r[(i + 1) % 4]; poly(p, [[a[0], a[1], z0], [b[0], b[1], z0], c]) }
}

// ---------------------------------------------------------------- the plan (OSM, DOM) and heights (DOM)

const X0 = -29.6, X1 = 45.4, Y0 = -23.6, YI = 2.8, XI = -6.4, Y1 = 41.3
const ROOF = 20.2, PARA = 0.65, SLAB = ROOF - PARA
const GP = 3.5 // the plaza's ground
const FLOORS = [GP, GP + 4.7, GP + 4.7 + 3.78, GP + 4.7 + 7.56, SLAB] // floor levels (photos, scaled by the DOM's roof)
// the loggia in the south corner, open to the sky over its floor (DOM 12.0)
const LX = 39.4, LY = -14.9, LZ = 12.0
const LBAND = 1.7 // the louvred band across its top (Unibibo, Panoramax 1a8c8011)
// the projecting top storey on the main bar's inner face (OSM 199407084)
const PX0 = 21.9, PY = 4.1
// the porch at the wing's north-east end (OSM 199407088, DOM 6.9)
const QX = -3.1, QY0 = 27.0, QY1 = 41.1, QZ = 6.9
// the penthouse L (DOM 22.7, plan from the DOP; OSM 199407090 sits 3 m west of it)
const PZ = 22.7
const PENT: XY[][] = [rect(-23.8, 10.7, -14.8, -7.6), rect(-23.8, -16.9, -7.6, 7.0)]
// the two slots in the ends of the building, each closing the line of its skylight: the surface model and the
// orthophoto have them here, OSM 1.7 m (south-east) and 2.6 m (north-east) to one side
const SY0 = -5.3, SY1 = -2.7, SXB = 42.2 // in the south-east end
const NX0 = -14.9, NX1 = -12.0, NYB = 38.0 // in the wing's north-east end

/** The shell's ring, counter-clockwise, and what each wall is: tan cladding, the curtain wall, or a loggia wall. */
const RING: [XY, 'tan' | 'glass' | 'loggia' | 'slot'][] = [
  [[X0, Y0], 'tan'], [[LX, Y0], 'loggia'], [[LX, LY], 'loggia'], [[X1, LY], 'tan'], [[X1, SY0], 'tan'],
  [[SXB, SY0], 'slot'], [[SXB, SY1], 'tan'], [[X1, SY1], 'tan'], [[X1, YI], 'glass'], [[XI, YI], 'glass'],
  [[XI, Y1], 'tan'], [[NX1, Y1], 'tan'], [[NX1, NYB], 'slot'], [[NX0, NYB], 'tan'], [[NX0, Y1], 'tan'],
  [[X0, Y1], 'tan'],
]
const L = RING.map(([p]) => p)
/** Where the timber louvres start on the south-west face (the parapet's change in the DOP; OSM 206291766 has -7.9); plates to the west of it. */
const LOUV = -10.2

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
  C: { w: 0.6, d: (p) => { p.moveTo([0.58, 0.82]).cubicTo([0.46, 1.06], [0, 1.1], [0, 0.5], 6).cubicTo([0, -0.1], [0.46, -0.06], [0.58, 0.18], 6) } },
  ' ': { w: 0.3, d: () => {} },
  K: { w: 0.58, d: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.58, 1]).lineTo([0, 0.42]); p.moveTo([0.18, 0.58]).lineTo([0.58, 0]) } },
}
function letters(p: Part, f: Face, word: string, u0: number, u1: number, zb: number, cap: number, off: number) {
  const stroke = 0.12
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
  const dark = roof // one grey for the roofs, the porch and the dark window frames (six materials a model)
  const alu = frame // the curtain walls' frames and floor lines, pale (STYLE: a window wall with pale mullion and floor lines)

  // ------------------------------------------------ the shell
  for (let i = 0; i < L.length; i++) {
    const a = L[i], b = L[(i + 1) % L.length], kind = RING[i][1]
    const { f, L: len } = faceOf(a, b)
    if (kind === 'glass') {
      panel(tan, f, rect(0, len, 0, GP), 0)
      panel(win, f, rect(0, len, GP, SLAB), 0)
      panel(tan, f, rect(0, len, SLAB, ROOF), 0)
    } else if (kind === 'slot') {
      // the slot's back is glazed from the ground to the parapet (daylight at the hall's end under the skylight, 170224 12)
      panel(tan, f, rect(0, len, 0, GP), 0)
      panel(win, f, rect(0, len, GP, SLAB), 0)
      panel(tan, f, rect(0, len, SLAB, ROOF), 0)
      for (const z of FLOORS.slice(1, 4)) faceBox(frame, f, 0.03, len - 0.03, z - 0.2, z + 0.2, 0.1, 0, true)
      if (detail) {
        faceBox(frame, f, len / 2 - 0.05, len / 2 + 0.05, GP, SLAB, 0.08, 0, false)
        for (const z of FLOORS.slice(0, 4)) faceBox(frame, f, 0.03, len - 0.03, z + 2.5, z + 2.6, 0.08, 0, true)
      }
    } else if (kind === 'loggia') {
      // glazed on the book floors' side, dark plates on the other (Unibibo)
      panel(a[0] === b[0] ? win : dark, f, rect(0, len, LZ, SLAB), 0)
      panel(tan, f, rect(0, len, SLAB, ROOF), 0)
    } else if (a[0] === X0 && b[0] === X0) {
      // the north-west wall stands over the sunken car park, the lowest ground: drawn in 1 m strips so both
      // levels of detail touch the ground in the same places and the map sets them at the same height
      const n = Math.ceil(len)
      for (let k = 0; k < n; k++) panel(tan, f, rect((len * k) / n, (len * (k + 1)) / n, 0, ROOF), 0)
    } else panel(tan, f, rect(0, len, 0, ROOF), 0)
    // the parapet: its coping and its inner face
    // (closed at the back: its inner face is seen over the roof; the glass walls' pale coping stands 7 cm
    // above the tan one so the two tops never lie in one plane where they meet at the corners)
    closedBox(kind === 'glass' ? alu : tan, f, kind === 'tan' ? -0.03 : kind === 'glass' ? (b[0] === XI && b[1] === YI ? 0.08 : 0) : 0, len + (kind === 'tan' ? 0.03 : kind === 'glass' && b[1] === Y1 ? -0.08 : 0), ROOF - 0.5, ROOF + (kind === 'glass' ? 0.12 : 0.05), 0.05, -0.35, false)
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
    box(tan, LX, X1, Y0, Y0 + 0.35, ROOF - LBAND, ROOF + 0.05, true, true)
    box(tan, X1 - 0.35, X1, Y0 + 0.35, LY, ROOF - LBAND, ROOF + 0.05, true, true)
    box(frame, X1 - 0.3, X1 - 0.05, Y0 + 0.05, Y0 + 0.3, LZ, ROOF - LBAND)
    if (detail) {
      // the rail between the two storeys and the parapet rail
      for (const z of [LZ + 2.8]) {
        box(frame, LX, X1 - 0.3, Y0 + 0.12, Y0 + 0.24, z - 0.12, z, true, true)
        box(frame, X1 - 0.24, X1 - 0.12, Y0 + 0.3, LY, z - 0.12, z, true, true)
      }
      // mullions on the loggia's glass wall
      for (const [a, b] of [[[LX, Y0], [LX, LY]]] as [XY, XY][]) {
        const { f, L: len } = faceOf(a, b), n = Math.round(len / 2.5)
        for (let k = 1; k < n; k++) { const u = (len * k) / n; faceBox(frame, f, u - 0.06, u + 0.06, LZ, SLAB, 0.08, 0, false) }
        faceBox(frame, f, 0, len, LZ + 3.6, LZ + 3.9, 0.08, 0, true)
      }
    }
  }

  // ------------------------------------------------ the timber louvres: a screen of slats in front of glass
  // Behind the slats the book floors are glazed from the lawn to the roof: the whole face shines through them
  // after dark (Universitätsbibliothek Rostock.jpg), with dark posts and floor lines. 0: the glass, 8 cm: the
  // posts and floors, 20 cm: the slats.
  {
    const sw = faceOf([X0, Y0], [LX, Y0]).f
    const s: Face = { o: [LX, Y0, 0], U: [1, 0, 0], n: [0, -1, 0] }, e: Face = { o: [X1, Y0, 0], U: [0, 1, 0], n: [1, 0, 0] }
    const u0 = LOUV - X0, u1 = LX - X0, zg = GP + 0.3
    panel(win, sw, rect(u0 + 0.3, u1 - 0.15, zg, SLAB), 0.06)
    panel(win, s, rect(0.15, X1 - LX - 0.15, zg, LZ - 0.5), 0.06)
    panel(win, e, rect(0.15, LY - Y0 - 0.3, zg, LZ - 0.5), 0.06)
    for (const z of FLOORS.slice(1, 4)) panel(dark, sw, rect(u0 + 0.3, u1 - 0.15, z - 0.2, z + 0.2), 0.12)
    for (const [f, w] of [[s, X1 - LX], [e, LY - Y0]] as [Face, number][]) panel(dark, f, rect(0.15, w - 0.15, FLOORS[1] - 0.2, FLOORS[1] + 0.2), 0.12)
    const n = 7
    for (let k = 1; k < n; k++) { const u = u0 + ((u1 - u0) * k) / n; panel(dark, sw, rect(u - 0.15, u + 0.15, zg, SLAB), 0.18) }
    const pitch = detail ? 0.42 : 0.84, h = detail ? 0.3 : 0.6, d = 0.24, EU = X1 - LX
    const slat = (f: Face, a: number, b: number, z: number) => {
      // (closed at the back, which shows between the slats and from the roof's edge)
      if (detail) closedBox(tan, f, a, b, z, z + h, d, d - 0.05)
      else { panel(tan, f, rect(a, b, z, z + h), d); backBand(tan, f, [[a, b, z], [a, b, z + h]], d) }
    }
    for (let z = GP + 0.1; z + h < ROOF; z += pitch) {
      slat(sw, u0, u1, z)
      if (z + h < LZ + 0.05 || z > ROOF - LBAND) { slat(s, 0, EU + d, z); slat(e, -d, LY - Y0, z) }
    }
    // the screen's edge strips, closing its depth at both ends and along the top
    for (const [f, u, w] of [[sw, u0 - 0.1, 0.1], [e, LY - Y0, 0.1]] as [Face, number, number][]) faceBox(tan, f, u, u + w, 0, ROOF - 0.1, d + 0.02, 0, true)
  }

  // ------------------------------------------------ the outer faces' windows
  {
    // the plated west end (170224 08, Unibibo): four bands, one per floor, running round the west corner from the
    // south-west face on to the north-west one; on the north-west face the top one goes on to the north corner
    const PANE = 1.7, Z: XY[] = [[4.3, 7.0], [9.0, 10.75], [12.75, 14.5], [16.5, 18.25]]
    const sw = faceOf([X0, Y0], [LX, Y0]).f, nw = faceOf([X0, Y1], [X0, Y0]).f, W = Y1 - Y0
    const winBand = (f: Face, u0: number, u1: number, [z0, z1]: XY) => {
      panel(win, f, rect(u0, u1, z0, z1), 0.06)
      if (!detail) return
      const n = Math.round((u1 - u0) / PANE)
      for (let k = 1; k < n; k++) { const u = u0 + ((u1 - u0) * k) / n; faceBox(dark, f, u - 0.09, u + 0.09, z0, z1, 0.14, 0, false) }
      for (const z of [z0 - 0.1, z1]) faceBox(dark, f, u0 - 0.1, u1 + 0.1, z, z + 0.1, 0.14, 0, true)
      for (const u of [u0 - 0.1, u1]) faceBox(dark, f, u, u + 0.1, z0, z1, 0.14, 0, false)
    }
    for (const z of Z) winBand(sw, 0.4, LOUV - X0 - 1.6, z)
    winBand(nw, 2.0, W - 0.4, Z[3])
    for (const z of [Z[0], Z[1], Z[2]]) winBand(nw, W - 14.8, W - 0.4, z)
    winBand(nw, W - 13.0, W - 4.5, [0.45, 2.0])
    // the seminar and catalogue rooms over the sunken court (170224 08): a glass wall two storeys high at the
    // face's foot, with a grey floor band between them; its north end from the court's end in the DGM
    const g0 = Y1 - 29.5, g1 = Y1 + 8.1
    panel(win, nw, rect(g0, g1, 0.35, 7.0), 0.06)
    faceBox(dark, nw, g0, g1, 2.0, 2.55, 0.14, 0, true)
    faceBox(dark, nw, g0 - 0.12, g1 + 0.12, 7.0, 7.14, 0.14, 0, true)
    const n = Math.round((g1 - g0) / 1.8), step = detail ? 1 : 3
    for (let k = 0; k <= n; k += step) {
      const u = g0 + ((g1 - g0) * k) / n, w = detail ? 0.06 : 0.1
      faceBox(dark, nw, u - w, u + w, 0.35, 2.0, 0.12, 0, false)
      faceBox(dark, nw, u - w, u + w, 2.55, 7.0, 0.12, 0, false)
    }
    if (detail) for (const z of [1.2, 5.65]) faceBox(dark, nw, g0, g1, z - 0.05, z + 0.05, 0.1, 0, true)
    // the slots' side walls: a small window at each stair landing and a door at the foot (Panoramax 1a8c8011,
    // 59c2f8de; 170224 07 for the wing's end)
    const sr = faceOf([X1, SY0], [SXB, SY0]).f, nr = faceOf([NX0, NYB], [NX0, Y1]).f, nl = Y1 - NYB
    for (const z of [6.7, 10.5, 14.3]) {
      if (detail) { faceBox(dark, sr, 0.4, 1.7, z - 0.1, z + 0.7, 0.07, 0, true); faceBox(dark, nr, nl - 1.9, nl - 0.6, z - 0.1, z + 0.7, 0.07, 0, true) }
      panel(win, sr, rect(0.5, 1.6, z, z + 0.6), detail ? 0.13 : 0.06)
      panel(win, nr, rect(nl - 1.8, nl - 0.7, z, z + 0.6), detail ? 0.13 : 0.06)
    }
    panel(dark, sr, rect(0.5, 1.6, 2.9, 5.1), 0.06)
    if (detail) letters(dark, faceOf([X1, LY], [X1, SY0]).f, 'UNIVERSITÄT ROSTOCK', 0.9, 8.6, 18.1, 0.55, 0.0)
  }

  // ------------------------------------------------ the curtain walls on the plaza
  const main = faceOf([X1, YI], [XI, YI]), wing = faceOf([XI, YI], [XI, Y1])
  for (const [face, len, isWing] of [[main.f, main.L, false], [wing.f, wing.L, true]] as [Face, number, boolean][]) {
    const end = isWing ? QY0 - YI : len // the wing's wall behind the porch keeps its glass, the bands stop at the porch
    // the main face's bands and mullions start 8 cm in from its east corner, so their ends there do not lie in
    // the plane of the projecting top storey's east end
    const s0 = isWing ? 0 : 0.08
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
    if (detail) for (const z of FLOORS.slice(0, 4)) faceBox(alu, face, s0, isWing && z === GP ? QY0 - YI : len, z + 1.15, z + 1.25, 0.08, 0, true)
    // the reading floors' pale yellow desks behind the glass (detail): one in every other bay at each floor's foot
    if (detail) {
      for (let fl = 0; fl < 4; fl++) {
        const z = FLOORS[fl] + (fl === 0 ? 0.3 : 0.2)
        for (let k = fl % 2; k < n; k += 2) {
          const u0 = (len * k) / n + 0.45, u1 = (len * (k + 1)) / n - 0.45
          if (fl === 0 && isWing && u1 > QY0 - YI - 0.5) continue
          panel(desk, face, rect(u0, u1, z, z + (fl === 0 ? 0.8 : 0.9)), 0.07)
        }
      }
    }
  }
  // the projecting top storey at the main bar's south-east end (OSM 199407084; 170224 02)
  {
    // a closed box against the curtain wall: front, both ends, soffit and roof (the east end was open and the
    // west end open below the glass, so the front read as a loose glazed sheet)
    const z0 = FLOORS[3] - 0.2, w = X1 - PX0, zt = ROOF + 0.19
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
    box(roof, XI, QX, QY0, QY0 + 4.4, 0, QZ)
    box(roof, XI, QX - 0.0, QY1 - 2.6, QY1, 0, QZ + 0.1)
    box(roof, XI, QX, QY0 + 4.4, QY1 - 2.6, QZ - 0.9, QZ, true, true)
    const fr: Face = { o: [QX, QY0, 0], U: [0, 1, 0], n: [1, 0, 0] }
    if (detail) {
      letters(frame, fr, 'UNIVERSITÄTSBIBLIOTHEK', 0.5, QY1 - QY0 - 3.0, QZ - 0.72, 0.42, 0.0)
      // the doors and their glazing, set back under the canopy
      const back: Face = { o: [XI + 1.2, QY0, 0], U: [0, 1, 0], n: [1, 0, 0] }
      box(win, XI, XI + 1.2, QY0 + 4.4, QY1 - 2.6, GP, QZ - 0.9, false)
      box(roof, XI, XI + 1.2, QY0 + 4.4, QY1 - 2.6, 0, GP, false) // its foot in the ground
      panel(desk, back, rect(6.2, 8.4, GP, GP + 2.4), 0.07)
      for (let y = QY0 + 5.4; y < QY1 - 2.6; y += 1.2) faceBox(frame, back, y - QY0 - 0.04, y - QY0 + 0.04, GP, QZ - 0.9, 0.14, 0, false)
      // the notice window in the closed box
      panel(win, fr, rect(1.0, 3.2, GP + 1.4, GP + 2.4), 0.07)
    }
  }
  // the low stair annex at the west corner (OSM 199407087)
  box(roof, X0 - 1.1, X0, Y0, Y0 + 4.5, 0, 3.4)

  // ------------------------------------------------ the roof: penthouse, skylight bands, fittings
  for (const r of PENT) prism(frame, r, ROOF - 0.5, PZ, true)
  // the skylights over the two halls (DOP: flat panes between cross bars on a low kerb), each running straight on
  // into the glazed slot at its end
  const sky = (x0: number, x1: number, y0: number, y1: number, panes: number, k0: number, k1: number, zt = ROOF + 0.1) => {
    const alongX = x1 - x0 > y1 - y0, b = ROOF - 0.5
    const ox0 = x0 - (alongX ? 0 : k0), ox1 = x1 + (alongX ? 0 : k1), oy0 = y0 - (alongX ? k0 : 0), oy1 = y1 + (alongX ? k1 : 0)
    prism(tan, rect(ox0, ox1, oy0, oy1), b, zt - 0.08, true)
    poly(glass, [[x0, y0, zt], [x1, y0, zt], [x1, y1, zt], [x0, y1, zt]], [0, 0, 1])
    for (const [a, c, n] of [[[x0, y0], [x1, y0], [0, -1]], [[x1, y0], [x1, y1], [1, 0]], [[x1, y1], [x0, y1], [0, 1]], [[x0, y1], [x0, y0], [-1, 0]]] as [XY, XY, XY][])
      poly(glass, [[a[0], a[1], zt - 0.08], [c[0], c[1], zt - 0.08], [c[0], c[1], zt], [a[0], a[1], zt]], [n[0], n[1], 0])
    // the cross bars: every pane in the detail, every third in the low model
    for (let k = detail ? 1 : 3; k < panes; k += detail ? 1 : 3) {
      const w = detail ? 0.08 : 0.14
      if (alongX) { const x = x0 + ((x1 - x0) * k) / panes; box(frame, x - w, x + w, y0, y1, zt, zt + 0.07) }
      else { const y = y0 + ((y1 - y0) * k) / panes; box(frame, x0, x1, y - w, y + w, zt, zt + 0.07) }
    }
  }
  sky(-10.1, SXB - 0.36, -5.6, -2.5, 30, 0.55, 0.45)
  sky(NX0, NX1, -0.9, NYB - 0.36, 22, 0.4, 0.6)
  // the pale hipped cover where the two halls meet, and the five short rooflights by the north-west parapet (DOP)
  prism(frame, rect(-15.1, -11.1, -6.0, -2.0), ROOF - 0.5, ROOF + 0.05, false)
  loftHip(frame, -15.1, -11.1, -6.0, -2.0, ROOF + 0.05, ROOF + 0.35)
  for (let k = 0; k < 5; k++) {
    const y = -5.5 + k * 1.75
    prism(tan, rect(-28.7, -24.3, y, y + 1.35), ROOF - 0.5, ROOF - 0.3, false)
    poly(glass, [[-28.7, y, ROOF - 0.3], [-24.3, y, ROOF - 0.3], [-24.3, y + 1.35, ROOF - 0.3], [-28.7, y + 1.35, ROOF - 0.3]], [0, 0, 1])
  }
  if (detail) {
    // the white ducts (DOP): two runs along the wing's outer side, two along its skylight, the bundle down the main
    // bar's south-east half, three along its south side
    const duct = (x0: number, x1: number, y0: number, y1: number, h = 0.4) => box(frame, x0, x1, y0, y1, ROOF - 0.5, ROOF - 0.1 + h)
    duct(-26.2, -25.6, 4.6, 38.6); duct(-24.9, -24.3, 4.6, 37.6); duct(-25.6, -21.5, 38.0, 38.6); duct(-24.3, -21.5, 37.0, 37.6)
    duct(-18.5, -17.9, 8.0, 33.0); duct(-17.6, -17.0, 8.0, 33.8); duct(-20.4, -19.8, 33.0, 39.0); duct(-19.5, -18.9, 33.8, 39.0)
    duct(-19.8, -17.9, 32.4, 33.0, 0.35); duct(-18.9, -17.0, 33.8, 34.4, 0.35)
    for (const [y, a, b] of [[-8.5, 14.0, 44.2], [-9.7, 12.0, 38.7], [-10.5, 12.0, 38.7], [-11.2, 12.0, 38.7], [-12.5, 20.0, 38.7]]) duct(a, b, y - 0.28, y + 0.28)
    for (const [y, b] of [[-16.0, 18.5], [-17.2, 19.6], [-18.0, 20.6]]) duct(-4.2, b, y - 0.28, y + 0.28)
    duct(19.7, 20.3, -16.9, -12.8); duct(18.5, 19.1, -16.3, -7.5, 0.35); duct(38.7, 41.6, -13.0, -10.0, 0.9)
    // the two air-handling units on the wing's roof (DOP), the long extract boxes by the skylights and the vent cowls (photos)
    box(roof, -21.6, -19.5, 25.2, 31.2, ROOF - 0.5, ROOF + 1.1)
    box(roof, -21.6, -19.5, 17.7, 23.9, ROOF - 0.5, ROOF + 1.1)
    for (const y of [8.2, 22.1]) duct(-11.3, -10.5, y, y + 8.4, 0.7)
    for (const x of [-1.5, 19.6]) duct(x, x + 12.0, -1.8, -0.9, 0.7)
    for (const [x, y] of [[-9.1, 12.4], [-9.1, 26.4], [4.7, 0.1], [25.6, 0.1]] as XY[]) {
      const ring: XY[] = Array.from({ length: 12 }, (_, i) => [x + 0.6 * Math.cos((i * Math.PI) / 6), y + 0.6 * Math.sin((i * Math.PI) / 6)] as XY)
      prism(frame, ring, ROOF - 0.5, ROOF + 1.3, true)
    }
  }

  return [
    { part: tan, material: finish('campusbibliothek-tan', 0xd9b585) },
    { part: win, material: windowVariant(2, 0xa9bfd1) }, // the clear glass reads light in daylight (photos)
    { part: frame, material: finish('campusbibliothek-frame', 0xd3d6d8) },
    { part: roof, material: finish('campusbibliothek-grey', 0x7b848c) },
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
