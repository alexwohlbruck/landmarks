/**
 * Rathaus, Wismar: the long white neoclassical town hall by Johann Georg
 * Barca, 1817-1819, on the north side of the market square: original
 * procedural geometry, CC0-1.0.
 * bun generators/wismar-rathaus.ts
 * Writes models/wismar-rathaus.glb (Low) and models/wismar-rathaus.detail.glb (High).
 *
 * Model frame: x along the front to the east, y to the rear (north), z up,
 * metres; bearing 357.65 (OSM's long walls run 2.35 degrees north of east).
 * Origin = the centroid of way/91890631, 11.4661065 E, 53.8919545 N.
 *
 * What makes it the Rathaus, and how each is drawn
 * 1. The long front of thirteen axes in three storeys, white bands between
 *    them, bracketed hoods over the main floor's windows.
 * 2. Two end blocks standing 6 m forward, each with a gable, a fan-shaped
 *    lunette, a band of nine rosettes, a dark scroll relief and two axes of
 *    round-headed windows; the same storeys along the sides, five axes.
 * 3. The centre bay under a long hood and a very low pediment, the portico of
 *    four Doric columns, the balcony with iron railing and the town's arms,
 *    the dark green door between two round-headed windows.
 * 4. The orange tiled hipped roof, the zinc gable roofs of the end blocks
 *    with their parapets of blind openings.
 * 5. At the rear the raised strip and the north-east wing under grey metal
 *    roofs, and a tiled lean-to at the north-west corner.
 * Left out: the free-standing lamp posts, planters and flower boxes, plaques,
 * the joints of the rusticated front (only the end blocks' panels are drawn),
 * the few skylights. The medieval cellar is below ground.
 *
 * Night: the market front carries a floodlight like the square's lamps give
 * it in the 2026 night photo; the windows and wall lanterns glow.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/91890631, parts
 *   way/688449770 (20 m), 688449771 and 688449772 (18 m).
 * - (c) GeoBasis-DE/M-V: DOM1 surface model, https://www.geodaten-mv.de/dienste/dom_wcs;
 *   DGM bare earth, https://www.geodaten-mv.de/dienste/dgm_wcs; digital
 *   orthophoto 20 cm, https://www.geodaten-mv.de/dienste/adv_dop.
 * - Architect and date: https://de.wikipedia.org/wiki/Rathaus_Wismar
 * - Photos (Wikimedia Commons), opened and compared:
 *   "MKr14822 Rathaus Wismar" (south, square on; all facade measures), Martin Kraft, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:MKr14822_Rathaus_Wismar.jpg
 *   "Town hall of Wismar (1)" (south-south-east, 2023), Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Town_hall_of_Wismar_(1).jpg
 *   "Wismar 2010-by-RaBoe-021" (south-east, the east side), © Ra Boe / Wikipedia Create the proper attribution for your usage by clicking on this button! This file is licensed under the Creative Commons Attribution-Share Alike 3.0 Germany license.Attribution: Ra Boe / Wikipedia You are free: to share – to copy, distribute and transmit the work to remix – to adapt the work Under the following conditions: attribution – You must give appropriate credit, provide a link to the license, and indicate if changes were made. You may do so in any reasonable manner, but not in any way that suggests the licensor endorses you or your use. share alike – If you remix, transform, or build upon the material, you must distribute your contributions under the same or compatible license as the original.https://creativecommons.org/licenses/by-sa/3.0/de/deed.enCC BY-SA 3.0 deCreative Commons Attribution-Share Alike 3.0 detruetrue Internet: Titel Foto: Ra Boe / Wikipedia, Original; Lizenz: CC by-sa 3.0 Print: Titel Foto: Ra Boe / Wikipedia, Lizenz: CC by-sa 3.0 I have published this image as author Ra Boe under the "CC-BY-SA-3.0" in Wikipedia. This means that free, commercial usage outside of Wikipedia is permitted under the following licence terms: Online media: The author " RaBoe/Wikipedia " is named A weblink to the original image is provided: //commons.wikimedia.org/wiki/File:Wismar_2010-by-RaBoe-021.jpg A copy of, or the Uniform Resource Identifier (https://creativecommons.org/licenses/by-sa/3.0/de/legalcode) for, this License with every copy Print media: The author " RaBoe/Wikipedia" is named A copy of, or the Uniform Resource Identifier (https://creativecommons.org/licenses/by-sa/3.0/de/legalcode) for, this License with every copy Please send me a specimen copy or the URL of the website where the image is used. Please write an email to raboe001-at-web.de, if you need the image in a higher resolution need my postal address for sending a specimen copy have further questions about the terms of the licence PS: In case of refusal of the above terms the author reserves the right to take legal action. This license and the rights granted hereunder will terminate automatically upon any breach by you of the terms of this license. In this case the author reserves to demand declaration to cease and desist, and compensation (according to the MFM fee references currently in force). Any of the above conditions can be waived if you get permission from the copyright holder. Foto selbst aufgenommen mit Nikon-D50: Objektiv Tamron 18 - 250 mmvon Wikipedia-User: Ra Boe This photo was taken with an Nikon-D50:, Objective Tamron 18 - 250 mm by Wikipedia user: Ra Boe, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Wismar_2010-by-RaBoe-021.jpg
 *   "Wismar Rathaus 2010-01-26 085" (the east block from below), Niteshift (talk), CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Rathaus_2010-01-26_085.jpg
 *   "Wismar Rathaus 2010-01-26 083" (the gable, lunette and frieze), Niteshift (talk), CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Rathaus_2010-01-26_083.jpg
 *   "Wismar Rathaus 2010-01-26 084" (the centre bay and balcony), Niteshift (talk), CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Rathaus_2010-01-26_084.jpg
 *   "2012.02.26.111602 Rathaus Wismar" (the portico and door), Hermann Luyken, CC0
 *     https://commons.wikimedia.org/wiki/File:2012.02.26.111602_Rathaus_Wismar.jpg
 *   "Town hall of Wismar (2)" (east end, along the front), Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Town_hall_of_Wismar_(2).jpg
 *   "Aerial image of Wismar (view from the south)" (the roofs from the air), Carsten Steger, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Aerial_image_of_Wismar_(view_from_the_south).jpg
 *   "Rathaus Wismar" (south, sunlit), FrankBothe, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rathaus_Wismar.jpg
 *   "Wismar-2026-09-msu-1-9240" (south at night, June 2026), Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar-2026-09-msu-1-9240.jpg
 *
 * Measured / estimated (z = 0 is the lowest ground, 12.4 m a.s.l.)
 * - Plan: OSM, which agrees with the orthophoto within 0.5 m.
 * - Roofs: DOM1. Ridge 20.95 m, front eave 13.9, end gables 18, the rear
 *   metal roofs 17 falling to 13.4 m in the east.
 * - Facade: pixels of the square-on photo, scaled by OSM's widths; the east
 *   side's axes by perspective from the south-east photo.
 * - Estimated: the west side, unphotographed, mirrors the east; the steps
 *   under the portico.
 * - Doubts: no licensed photo shows the rear, so its walls are plain, with no
 *   windows invented, though the real ones surely have some.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type MaterialSpec, Part, type V3, writeGlb } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]

// ===== Plan and heights ======================================================
/** The two end blocks (pavilion front to rear) and the long front and rear walls. */
const WEST = { x0: -32.0, x1: -20.03, y0: -14.05, y1: 11.05 }
const EAST = { x0: 18.38, x1: 30.28, y0: -14.55, y1: 9.65 }
const FRONT = -8.5, REAR = 9.65, MID = -0.83
const CORNICE = 13.55, ATTIC = 13.9, PARAPET = 15.15, EAVE = 13.85
const RIDGE_Y = 0.3, RIDGE_Z = 20.95
const AXES = [-17.83, -14.73, -11.59, -8.48, -5.36] // the window axes left of the centre bay, mirrored on the right

function build(detail: boolean) {
  const wall = new Part(), trim = new Part(), tile = new Part(), zinc = new Part(), win = new Part(), dark = new Part()
  const gold = new Part(), red = new Part() // the town's arms
  const hi = <T>(a: T, b: T): T => (detail ? a : b)

  /** A planar convex polygon, its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a: V3, i: number) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const p = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < p.length - 1; i++) part.tri(p[0], p[i], p[i + 1])
  }
  /** A vertical prism over a convex counter-clockwise ring; `top` gives the height at a point. */
  function prism(part: Part, ring: XY[], z0: number, top: number | ((p: XY) => number), caps = { top: true, bottom: false }, topPart = part) {
    const h = (p: XY) => (typeof top === 'number' ? top : top(p))
    ring.forEach((a: XY, i: number) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], h(b)], [a[0], a[1], h(a)]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (caps.top) poly(topPart, ring.map((p: XY): V3 => [p[0], p[1], h(p)]), [0, 0, 1])
    if (caps.bottom) poly(part, ring.map((p: XY): V3 => [p[0], p[1], z0]), [0, 0, -1])
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const both = { top: true, bottom: true }

  /** A wall's frame: s from its left end seen from outside, d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const N: V3 = [o[0], o[1], 0]
    const flat = (part: Part, pts: XY[], d: number) => poly(part, pts.map(([s, h]: XY) => P(s, h, d)), N)
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0.06) => flat(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d)
    const bar = (part: Part, p: XY, q: XY, w: number, d: number) => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l * w / 2, ny = (q[0] - p[0]) / l * w / 2
      flat(part, [[p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny], [p[0] + nx, p[1] + ny]], d)
    }
    /** A block standing out of the wall; `skip` leaves out hidden sides (l, r, t, b). */
    const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, skip = '') => {
      quad(part, s0, s1, h0, h1, d)
      if (!skip.includes('l')) poly(part, [P(s0, h0, 0), P(s0, h0, d), P(s0, h1, d), P(s0, h1, 0)], [-t[0], -t[1], 0])
      if (!skip.includes('r')) poly(part, [P(s1, h0, 0), P(s1, h0, d), P(s1, h1, d), P(s1, h1, 0)], [t[0], t[1], 0])
      if (!skip.includes('t')) poly(part, [P(s0, h1, 0), P(s1, h1, 0), P(s1, h1, d), P(s0, h1, d)], [0, 0, 1])
      if (!skip.includes('b')) poly(part, [P(s0, h0, 0), P(s1, h0, 0), P(s1, h0, d), P(s0, h0, d)], [0, 0, -1])
    }
    const disc = (part: Part, s: number, h: number, r: number, d: number, n = hi(10, 6)) =>
      flat(part, Array.from({ length: n }, (_, i): XY => [s + r * Math.cos(2 * Math.PI * (i + 0.5) / n), h + r * Math.sin(2 * Math.PI * (i + 0.5) / n)]), d)
    /** A flat arc band from angle a0 to a1 (degrees, 0 = right, 90 = up), elliptical if ry differs. */
    const arc = (part: Part, s: number, h: number, r0: number, r1: number, a0: number, a1: number, d: number, n: number) => {
      const p = (r: number, i: number): XY => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [s + r * Math.cos(a), h + r * Math.sin(a)] }
      for (let i = 0; i < n; i++) flat(part, [p(r0, i), p(r1, i), p(r1, i + 1), p(r0, i + 1)], d)
    }
    return { L, P, N, t, o, flat, quad, bar, block, disc, arc }
  }
  type Face = ReturnType<typeof face>

  /** A square-headed window: glass, and in the detail model its frame and glazing cross. */
  function square(f: Face, s: number, h0: number, h1: number, w = 1.28, sill = false) {
    f.quad(win, s - w / 2, s + w / 2, h0, h1, 0.06)
    if (detail) {
      const b = 0.1
      f.quad(trim, s - w / 2 - 0.02, s - w / 2 + b, h0, h1, 0.12); f.quad(trim, s + w / 2 - b, s + w / 2 + 0.02, h0, h1, 0.12)
      f.quad(trim, s - w / 2 + b, s + w / 2 - b, h1 - b, h1 + 0.02, 0.12); f.quad(trim, s - w / 2 + b, s + w / 2 - b, h0 - 0.02, h0 + b, 0.12)
      f.quad(trim, s - 0.05, s + 0.05, h0 + b, h1 - b, 0.12)
      if (h1 - h0 > 1.5) f.quad(trim, s - w / 2 + b, s + w / 2 - b, (h0 + h1) / 2 - 0.05, (h0 + h1) / 2 + 0.05, 0.121)
    }
    else if (h1 - h0 > 1.5) {
      f.quad(trim, s - 0.07, s + 0.07, h0, h1, 0.12); f.quad(trim, s - w / 2, s + w / 2, (h0 + h1) / 2 - 0.06, (h0 + h1) / 2 + 0.06, 0.12)
    }
    if (sill) f.block(zinc, s - w / 2 - 0.18, s + w / 2 + 0.18, h0 - 0.14, h0 - 0.02, 0.2)
  }
  /** A round-headed window with its fanlight. */
  function round(f: Face, s: number, h0: number, spring: number, w = 1.6, sill = false) {
    const n = hi(5, 4), r = w / 2
    const pts: XY[] = [[s - r, h0], [s + r, h0]]
    for (let i = 0; i <= 2 * n; i++) pts.push([s + r * Math.cos(Math.PI * i / 2 / n), spring + r * Math.sin(Math.PI * i / 2 / n)])
    f.flat(win, pts, 0.06)
    const b = hi(0.1, 0.13)
    f.quad(trim, s - r, s + r, spring - b / 2, spring + b / 2, 0.12)
    if (detail) {
      f.arc(trim, s, spring, r - 0.09, r + 0.03, 0, 180, 0.12, 2 * n)
      f.quad(trim, s - r - 0.03, s - r + 0.09, h0, spring - b / 2, 0.12); f.quad(trim, s + r - 0.09, s + r + 0.03, h0, spring - b / 2, 0.12)
      for (const k of [-1, 1]) f.quad(trim, s + k * r / 3 - 0.045, s + k * r / 3 + 0.045, h0, spring - b / 2, 0.12)
      f.quad(trim, s - r + 0.09, s + r - 0.09, (h0 + spring) / 2 - 0.045, (h0 + spring) / 2 + 0.045, 0.121)
      for (const a of [45, 90, 135]) f.bar(trim, [s + 0.16 * Math.cos(a * Math.PI / 180), spring + 0.16 * Math.sin(a * Math.PI / 180)], [s + (r - 0.09) * Math.cos(a * Math.PI / 180), spring + (r - 0.09) * Math.sin(a * Math.PI / 180)], 0.07, 0.12)
    }
    else f.quad(trim, s - 0.07, s + 0.07, h0, spring, 0.12)
    if (sill) f.block(hi(zinc, trim), s - r - 0.2, s + r + 0.2, h0 - 0.16, h0 - 0.03, 0.2)
  }

  // ===== Walls ===============================================================
  prism(wall, rect(WEST.x1 - 0.5, EAST.x0 + 0.5, FRONT, REAR), 0, CORNICE, { top: false, bottom: false })
  for (const B of [WEST, EAST]) prism(wall, rect(B.x0, B.x1, B.y0, B.y1), 0, ATTIC, { top: true, bottom: false }, zinc)
  // the rear wing at the north-east corner and the raised rear roof
  const shed = ([x, y]: XY) => Math.min(17.0, 17.0 - 0.4 * (x - 19.6)) - 0.05 * (y - 5)
  prism(wall, rect(13.3, 19.6, REAR - 0.3, 13.85), 0, shed, { top: true, bottom: false }, zinc)
  prism(wall, rect(19.6, 28.65, REAR - 0.3, 13.85), 0, shed, { top: true, bottom: false }, zinc)
  prism(wall, rect(-17.2, 19.6, 4.4, REAR + 0.02), CORNICE - 2, shed, { top: true, bottom: true }, zinc)
  prism(wall, rect(19.6, 29.86, 4.4, REAR - 0.38), ATTIC - 0.1, shed, { top: true, bottom: false }, zinc)

  const W = { s: face([WEST.x0, WEST.y0], [WEST.x1, WEST.y0]), e: face([WEST.x1, WEST.y0], [WEST.x1, FRONT]), w: face([WEST.x0, WEST.y1], [WEST.x0, WEST.y0]) }
  const E = { s: face([EAST.x0, EAST.y0], [EAST.x1, EAST.y0]), w: face([EAST.x0, FRONT], [EAST.x0, EAST.y0]), e: face([EAST.x1, EAST.y0], [EAST.x1, EAST.y1]) }
  const M = face([WEST.x1, FRONT], [EAST.x0, FRONT]), mx = (x: number) => x - WEST.x1

  // The end blocks' cornice, string course and frieze band run round their visible sides.
  for (const B of [WEST, EAST]) {
    const ring = (d: number) => rect(B.x0 - d, B.x1 + d, B.y0 - d, B.y1 + d)
    prism(trim, ring(0.08), 5.12, 5.62, both)
    prism(trim, ring(0.1), 10.65, 11.3, both)
    prism(trim, ring(0.2), 12.95, 13.3, both)
    prism(trim, ring(0.5), 13.28, CORNICE, both)
    // the sloped zinc cover of the cornice
    const a = ring(0.5), b = ring(0)
    a.forEach((p: XY, i: number) => {
      const j = (i + 1) % 4
      poly(zinc, [[p[0], p[1], CORNICE + 0.02], [a[j][0], a[j][1], CORNICE + 0.02], [b[j][0], b[j][1], ATTIC], [b[i][0], b[i][1], ATTIC]], [a[j][1] - p[1], p[0] - a[j][0], 1])
    })
  }
  // The same three on the long front, set a little lower as they are.
  M.block(trim, 0, M.L, 5.25, 5.75, 0.08, 'lr')
  M.block(trim, 0, M.L, 10.72, 11.45, 0.1, 'lr')
  M.block(trim, 0, M.L, 13.25, 13.6, 0.22, 'lrt')
  M.block(trim, 0, M.L, 13.5, EAVE - 0.02, 0.42, 'lrt')

  // ===== The end blocks' attics and gables ===================================
  const T = 0.4
  for (const B of [WEST, EAST]) {
    const c = (B.x0 + B.x1) / 2, h = (B.x1 - B.x0) / 2
    // parapet walls on the long sides
    const outer = B === WEST ? rect(B.x0, B.x0 + T, B.y0 + T, B.y1) : rect(B.x1 - T, B.x1, B.y0 + T, B.y1)
    const inner = B === WEST ? rect(B.x1 - T, B.x1, B.y0 + T, -6.6) : rect(B.x0, B.x0 + T, B.y0 + T, -6.6)
    for (const r of [outer, inner]) prism(wall, r, ATTIC - 0.1, PARAPET, { top: true, bottom: false }, trim)
    // the gable wall
    const g = (y: number): V3[] => [[B.x0, y, ATTIC - 0.1], [B.x1, y, ATTIC - 0.1], [B.x1, y, PARAPET], [c, y, 18.15], [B.x0, y, PARAPET]]
    poly(wall, g(B.y0), [0, -1, 0]); poly(wall, g(B.y0 + T), [0, 1, 0])
    for (const s of [-1, 1]) poly(wall, [[c + s * h, B.y0, ATTIC - 0.1], [c + s * h, B.y0 + T, ATTIC - 0.1], [c + s * h, B.y0 + T, PARAPET], [c + s * h, B.y0, PARAPET]], [s, 0, 0])
    // its raking cornice, a solid bar over the wall
    const y0 = B.y0 - 0.3, y1 = B.y0 + T + 0.1
    for (const s of [-1, 1]) {
      const A = (x: number, z: number, y: number): V3 => [c + s * x, y, z]
      const lo: XY[] = [[h + 0.3, PARAPET - 0.3], [0, 17.85]], up: XY[] = [[h + 0.3, PARAPET + 0.15], [0, 18.4]]
      poly(trim, [A(...lo[0], y0), A(...lo[1], y0), A(...up[1], y0), A(...up[0], y0)], [0, -1, 0])
      poly(trim, [A(...lo[0], y1), A(...lo[1], y1), A(...up[1], y1), A(...up[0], y1)], [0, 1, 0])
      poly(zinc, [A(...up[0], y0), A(...up[1], y0), A(...up[1], y1), A(...up[0], y1)], [s * 0.4, 0, 1])
      poly(trim, [A(...lo[0], y0), A(...lo[1], y0), A(...lo[1], y1), A(...lo[0], y1)], [-s * 0.4, 0, -1])
      poly(trim, [A(...lo[0], y0), A(...lo[0], y1), A(...up[0], y1), A(...up[0], y0)], [s, 0, 0])
    }
    // the zinc gable roof running back into the main roof
    for (const s of [-1, 1]) poly(zinc, [[c, y1 - 0.1, 18.05], [c, -3.2, 18.05], [c + s * (h - T + 0.02), -3.2, 15.0], [c + s * (h - T + 0.02), y1 - 0.1, 15.0]], [s, 0, 2])
  }
  prism(wall, rect(WEST.x0, WEST.x1, WEST.y1 - T, WEST.y1), ATTIC - 0.1, PARAPET, { top: true, bottom: false }, trim)

  // ===== The main roof =======================================================
  {
    const xa = WEST.x0 + T - 0.02, xb = EAST.x1 - T + 0.02, ha = 15.0, k = 0.93
    const A: V3 = [xa + (RIDGE_Z - ha) / k, RIDGE_Y, RIDGE_Z], B: V3 = [xb - (RIDGE_Z - ha) / k, RIDGE_Y, RIDGE_Z]
    const ye = FRONT - 0.55, sf = (RIDGE_Z - EAVE) / (RIDGE_Y - ye), yh = ye + (ha - EAVE) / sf
    const yr = REAR - 0.02, zr = 13.55, sr = (RIDGE_Z - zr) / (yr - RIDGE_Y), yk = yr - (ha - zr) / sr
    poly(tile, [[xa, ye, EAVE], [xb, ye, EAVE], [xb, yh, ha], B, A, [xa, yh, ha]], [0, -1, 1])
    poly(tile, [[xa, yr, zr], [xb, yr, zr], [xb, yk, ha], B, A, [xa, yk, ha]], [0, 1, 1])
    poly(tile, [[xa, yh, ha], A, [xa, yk, ha]], [-1, 0, 1])
    poly(tile, [[xb, yh, ha], B, [xb, yk, ha]], [1, 0, 1])
    // closed eaves: the gutter edge on the front, the soffit at the rear
    prism(zinc, rect(WEST.x1 + 0.02, EAST.x0 - 0.02, ye - 0.06, FRONT), EAVE - 0.14, EAVE + 0.03, both)
    prism(trim, rect(WEST.x1 + 0.02, -17.26, REAR - 0.2, REAR + 0.35), zr - 0.4, zr + 0.06, both)
    // the ridge and the hips, a line of capping tiles
    if (detail) for (const [p, q] of [[A, B], [A, [xa, yh, ha]], [B, [xb, yh, ha]], [A, [xa, yk, ha]], [B, [xb, yk, ha]]] as [V3, V3][]) {
      const d: XY = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), n: XY = [-d[1] / l * 0.16, d[0] / l * 0.16]
      for (const s of [-1, 1]) poly(tile, [[p[0], p[1], p[2] + 0.14], [q[0], q[1], q[2] + 0.14], [q[0] + s * n[0], q[1] + s * n[1], q[2] - 0.1], [p[0] + s * n[0], p[1] + s * n[1], p[2] - 0.1]], [s * n[0], s * n[1], 0.15])
    }
    // the low tiled roof over the north-west corner
    prism(tile, rect(xa, WEST.x1 - 0.1, 5.3, WEST.y1 - T + 0.02), ATTIC, ([, y]: XY) => 17.2 - 0.42 * (y - 5.3), { top: true, bottom: false })
  }

  // ===== The long front ======================================================
  const axes = [...AXES, ...AXES.map((x: number) => -x)]
  for (const a of axes) {
    const s = mx(MID + a)
    square(M, s, 11.62, 12.5)
    square(M, s, 6.95, 9.3)
    square(M, s, 1.95, 4.28, 1.28, true)
    // the bracketed hood
    M.block(trim, s - 1.32, s + 1.32, 9.78, 10.04, 0.42)
    for (const k of [-1, 1]) M.block(trim, s + k * 0.88 - 0.14, s + k * 0.88 + 0.14, 9.2, 9.78, hi(0.28, 0.24), 't')
  }
  if (detail) M.block(trim, 0, mx(MID - 3.85), 6.7, 6.84, 0.14, 'lr')
  if (detail) M.block(trim, mx(MID + 3.85), M.L, 6.7, 6.84, 0.14, 'lr')
  // the centre bay, a shallow projection under a long hood and a very low pediment
  {
    const c = mx(MID)
    M.block(wall, c - 3.85, c + 3.85, 5.9, 9.74, 0.16, 'b')
    const C = face([MID - 3.85, FRONT - 0.16], [MID + 3.85, FRONT - 0.16])
    for (const a of [-2.29, 0, 2.29]) {
      square(M, c + a, 11.62, 12.5)
      square(C, 3.85 + a, hi(a ? 6.95 : 6.1, 6.6), 9.3)
    }
    M.block(trim, c - 3.95, c + 3.95, 9.74, 10.0, 0.46)
    for (const k of [-1, 1]) C.block(trim, 3.85 + k * 3.15 - 0.14, 3.85 + k * 3.15 + 0.14, 9.18, 9.74, 0.2, 't')
    const P: XY[] = [[c - 3, 10.0], [c + 3, 10.0], [c + 3, 10.36], [c, 10.7], [c - 3, 10.36]]
    M.flat(trim, P, 0.22)
    for (let i = 1; i < 5; i++) { const a = P[i], b = P[(i + 1) % 5]; poly(trim, [M.P(...a, 0), M.P(...b, 0), M.P(...b, 0.22), M.P(...a, 0.22)], [a[0] + b[0] - 2 * c, 0, i === 2 || i === 3 ? 8 : 0.001]) }

    // behind the portico: the door between two round-headed windows
    for (const a of [-2.29, 2.29]) round(M, c + a, 1.95, 3.3, 1.56, true)
    const r = 0.82, n = hi(10, 6)
    M.quad(dark, c - r, c + r, 0.92, 3.3, 0.06)
    M.flat(win, [[c - r, 3.3], [c + r, 3.3], ...Array.from({ length: n - 1 }, (_, i): XY => [c + r * Math.cos(Math.PI * (i + 1) / n), 3.3 + r * Math.sin(Math.PI * (i + 1) / n)])], 0.06)
    M.arc(trim, c, 3.3, r, r + 0.16, 0, 180, 0.12, n)
    for (const k of [-1, 1]) M.quad(trim, c + k * (r + 0.08) - 0.08, c + k * (r + 0.08) + 0.08, 0.92, 3.3, 0.12)
    M.quad(trim, c - r, c + r, 3.24, 3.36, 0.12)
    if (detail) for (const k of [-1, 1]) for (const [h0, h1] of [[1.1, 1.8], [1.95, 3.05]]) M.quad(trim, c + k * 0.05 - 0.02, c + k * 0.05 + 0.02, h0, h1, 0.12)
  }

  // The portico: four Doric columns, entablature and balcony.
  {
    const y0 = FRONT - 2.55, c = MID
    for (let i = 0; i < 2; i++) prism(wall, rect(c - 4.9 - i * 0.32, c + 4.9 + i * 0.32, y0 - 0.5 - i * 0.32, FRONT + 0.1), 0, 0.98 - i * 0.14)
    prism(trim, rect(c - 4.05, c + 4.05, y0, FRONT + 0.1), 4.72, 5.62, both)
    prism(trim, rect(c - 4.2, c + 4.2, y0 - 0.15, FRONT + 0.2), 5.5, 5.72, both)
    prism(zinc, rect(c - 4.35, c + 4.35, y0 - 0.3, FRONT + 0.3), 5.7, 5.86, both)
    const n = hi(14, 10)
    for (const x of [-3.65, -1.22, 1.22, 3.65]) {
      const ring = (r: number, z: number) => Array.from({ length: n }, (_, i): V3 => [c + x + r * Math.cos(2 * Math.PI * i / n), y0 + 0.42 + r * Math.sin(2 * Math.PI * i / n), z])
      const prof: XY[] = detail ? [[0.31, 0.96], [0.3, 1.6], [0.25, 4.3], [0.25, 4.38], [0.36, 4.5]] : [[0.31, 0.96], [0.25, 4.4], [0.36, 4.5]]
      const N = (i: number): V3 => [Math.cos(2 * Math.PI * i / n), Math.sin(2 * Math.PI * i / n), 0]
      for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
        const a = ring(...prof[k]), b = ring(...prof[k + 1]), j = (i + 1) % n
        trim.tri(a[i], a[j], b[j], undefined, undefined, undefined, [N(i), N(j), N(j)])
        trim.tri(a[i], b[j], b[i], undefined, undefined, undefined, [N(i), N(j), N(i)])
      }
      prism(trim, rect(c + x - 0.38, c + x + 0.38, y0 + 0.04, y0 + 0.8), 4.5, 4.74, both)
    }
    // the balcony's iron railing
    const bx = 4.0, by = y0 + 0.1, z0 = 5.86, z1 = 6.85
    const rails: [XY, XY][] = [[[c - bx, FRONT - 0.2], [c - bx, by]], [[c - bx, by], [c + bx, by]], [[c + bx, by], [c + bx, FRONT - 0.2]]]
    for (const [a, b] of rails) {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), vx = a[0] !== b[0], box = (u0: number, u1: number, w: number, h0: number, h1: number) => {
        const p = (u: number): XY => [a[0] + (b[0] - a[0]) * u / l, a[1] + (b[1] - a[1]) * u / l], A = p(u0), B = p(u1)
        prism(dark, rect(Math.min(A[0], B[0]) - (vx ? 0 : w), Math.max(A[0], B[0]) + (vx ? 0 : w), Math.min(A[1], B[1]) - (vx ? w : 0), Math.max(A[1], B[1]) + (vx ? w : 0)), h0, h1, both)
      }
      box(0, l, hi(0.035, 0.05), z1 - 0.1, z1)
      if (detail) box(0, l, 0.03, z0 + 0.1, z0 + 0.16)
      const step = hi(0.25, l > 4 ? 2 : l)
      const m = Math.round(l / step)
      for (let i = 0; i <= m; i++) { const u = Math.min(l - 0.04, Math.max(0.04, l * i / m)), w = i % m ? hi(0.02, 0.04) : 0.05; box(u - w, u + w, w, z0, z1 - 0.1) }
    }
    if (detail) {
      // the town's arms on the railing: gilt mantling and helmet with a red and white crest; the
      // shield split, Mecklenburg's black bull on gold beside Wismar's red and white bars
      const R = face([c - 1, by - 0.1], [c + 1, by - 0.1])
      prism(gold, rect(c - 0.34, c + 0.34, by - 0.13, by - 0.05), z0 + 0.22, z0 + 0.76, both)
      prism(gold, rect(c - 0.09, c + 0.09, by - 0.13, by - 0.05), z0 + 0.76, z0 + 0.86, both)
      R.quad(red, 0.94, 1.06, z0 + 0.86, z0 + 0.97, 0.07)
      R.flat(dark, [[0.765, z0 + 0.7], [1.235, z0 + 0.7], [1.235, z0 + 0.37], [1.13, z0 + 0.2], [1, z0 + 0.13], [0.87, z0 + 0.2], [0.765, z0 + 0.37]], 0.07) // its rim
      R.flat(gold, [[0.79, z0 + 0.68], [1, z0 + 0.68], [1, z0 + 0.16], [0.88, z0 + 0.22], [0.79, z0 + 0.38]], 0.11)
      R.flat(red, [[1, z0 + 0.68], [1.21, z0 + 0.68], [1.21, z0 + 0.38], [1.12, z0 + 0.22], [1, z0 + 0.16]], 0.11)
      for (const h of [0.5, 0.31]) R.quad(trim, 1, 1.21, z0 + h, z0 + h + 0.08, 0.15)
      R.disc(dark, 0.9, z0 + 0.47, 0.06, 0.15, 6)
    }
  }

  // ===== The end blocks' fronts ==============================================
  for (const f of [W.s, E.s]) {
    const c = f.L / 2
    for (const k of [-1, 1]) {
      const s = c + k * 2.6
      square(f, s, 11.5, 12.45, 1.6)
      round(f, s, 6.55, 8.43, 1.58)
      round(f, s, 1.68, 3.15, 1.66, true)
    }
    // the dark relief panel with its white scrolls, and the rosettes of the band
    f.quad(dark, c - 2.5, c + 2.5, 9.68, 10.4, 0.06)
    // A running vine: a stem waving along the panel, a curl into each bend, alternately above and below.
    const n = hi(8, 6), p = 4.8 / n, x0 = c - 2.4, M = 10.04, AMP = 0.13
    if (detail) {
      const k = 6 * n, y = (x: number) => M + AMP * Math.cos((Math.PI * (x - x0)) / p)
      for (let j = 0; j < k; j++) { const a = x0 + (4.8 * j) / k, b = x0 + (4.8 * (j + 1)) / k; f.bar(trim, [a, y(a)], [b, y(b)], 0.065, 0.12) }
    }
    for (let i = 0; i < n; i++) {
      const s = x0 + p * (i + 0.5), u = i % 2 ? -1 : 1, h = M + u * 0.15
      if (detail) {
        f.arc(trim, s, h, 0.12, 0.19, u > 0 ? -60 : 120, u > 0 ? 250 : 430, 0.12, 12)
        f.disc(trim, s, h, 0.07, 0.12, 6)
      } else f.disc(trim, s, h, 0.13, 0.12, 6)
    }
    for (let i = 0; i < 9; i++) {
      const s = c + (i - 4) * 1.3
      // white rosettes on the white band: a sunk ring, six petals and a boss, read by their depth
      f.disc(wall, s, 10.98, 0.26, 0.17, hi(10, 6))
      if (detail) { for (let j = 0; j < 6; j++) { const a = (j * Math.PI) / 3; f.disc(trim, s + 0.13 * Math.cos(a), 10.98 + 0.13 * Math.sin(a), 0.075, 0.22, 6) } f.disc(trim, s, 10.98, 0.07, 0.25, 6) }
    }
    // the fan-shaped lunette in the gable, a flat segment, under its raised archivolt
    const R = 1.8, zc = 14.45 + 1.02 - R, a0 = Math.asin((R - 1.02) / R) * 180 / Math.PI, m = hi(12, 8)
    const A = (r: number, a: number): XY => [c + r * Math.cos(a * Math.PI / 180), zc + r * Math.sin(a * Math.PI / 180)]
    f.flat(win, Array.from({ length: m + 1 }, (_, i) => A(R, a0 + (180 - 2 * a0) * i / m)), 0.06)
    f.block(zinc, c - 1.75, c + 1.75, 14.28, 14.43, 0.2)
    if (detail) {
      f.arc(trim, c, zc, R - 0.1, R + 0.02, a0, 180 - a0, 0.12, m)
      f.arc(trim, c, zc, 2.1, 2.42, a0 - 8, 188 - a0, 0.06, m)
      f.disc(trim, c, 14.98, 0.4, 0.12, 10); f.disc(win, c, 14.98, 0.29, 0.18, 10)
      for (const k of [-1, 1]) {
        f.arc(trim, c + k * 0.88, 14.47, 0.44, 0.53, 0, 180, 0.12, 8)
        for (const a of [45, 90, 135]) f.bar(trim, [c + k * 0.88, 14.47], [c + k * 0.88 + 0.46 * Math.cos(a * Math.PI / 180), 14.47 + 0.46 * Math.sin(a * Math.PI / 180)], 0.05, 0.12)
      }
      f.block(trim, c - 0.3, c + 0.3, 17.1, 17.5, 0.2) // the keystone under the gable's tip
      // the rusticated ground storey stands proud round two sunk panels
      for (const [s0, s1] of [[0, 1.6], [c - 0.8, c + 0.8], [f.L - 1.6, f.L]]) for (let i = 0; i < 6; i++) f.block(wall, s0, s1, 0.75 + i * 0.61, 0.75 + i * 0.61 + 0.55, 0.08)
      f.block(wall, 0, f.L, 4.42, 5.06, 0.08)
      f.block(wall, 0, f.L, 0, 0.69, 0.08)
      // a wall lantern
      const L = f.P(c, 4.3, 0.55)
      f.block(dark, c - 0.04, c + 0.04, 3.9, 3.98, 0.6)
      prism(win, rect(L[0] - 0.13, L[0] + 0.13, L[1] - 0.13, L[1] + 0.13), 3.98, 4.4, both)
      prism(dark, rect(L[0] - 0.19, L[0] + 0.19, L[1] - 0.19, L[1] + 0.19), 4.4, 4.5, both)
      prism(dark, rect(L[0] - 0.08, L[0] + 0.08, L[1] - 0.08, L[1] + 0.08), 4.5, 4.66, both)
    }
  }

  // ===== The outer side walls: five axes of round-headed windows =============
  for (const [f, flip] of [[E.e, false], [W.w, true]] as [Face, boolean][]) {
    for (const y of [3.85, 8.25, 11.75, 15.3, 19.65]) {
      const s = flip ? f.L - y : y
      square(f, s, 11.5, 12.45, 1.5)
      round(f, s, 6.55, 8.43, 1.58)
      round(f, s, 1.68, 3.15, 1.66, true)
    }
  }
  if (detail) {
    // the attic's blind openings, drawn as the small piers and rails between them
    for (const [f, n, o] of [[E.e, 13, 0.8], [W.w, 13, 0.8], [W.e, 3, 0.8], [E.w, 3, 0.8]] as [Face, number, number][]) {
      const L = f.L, p = (L - 2 * o) / (n - 1)
      f.block(wall, 0, L, 14.88, PARAPET - 0.04, 0.08)
      f.block(wall, 0, L, ATTIC + 0.02, 14.16, 0.08)
      for (let i = 0; i <= n; i++) f.block(wall, Math.max(0, o + (i - 1) * p + 0.36), Math.min(L, o + i * p - 0.36), 14.16, 14.88, 0.08, 'tb')
    }
  }
  // Downpipes in the corners beside the end blocks and on the east side.
  for (const s of [0.28, M.L - 0.28]) M.block(dark, s - 0.1, s + 0.1, 0, 13.3, 0.32, 'b')
  if (detail) for (const s of [5.9, 17.4]) E.e.block(dark, s - 0.07, s + 0.07, 0, 12.96, 0.26, 'tb')

  return { wall, trim, tile, zinc, win, dark, gold, red }
}

/** The market front is washed by the square's lamps at night, brightest low down; roofs and rear stay dark. */
const lit = (p: V3, n: V3) => (n[1] < -0.5 && p[1] < FRONT + 0.1 ? 0.55 - 0.02 * p[2] : 0)

for (const detail of [false, true]) {
  const m = build(detail)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: m.wall, material: { ...finish('rathaus-render', 0xf3ede1), floodlight: lit } },
    { part: m.trim, material: { ...finish('rathaus-trim', 0xfaf5ea), floodlight: lit } },
    { part: m.tile, material: finish('rathaus-tile', 0xc87650) },
    { part: m.zinc, material: PALETTE.roof },
    { part: m.win, material: PALETTE.window },
    { part: m.dark, material: finish('rathaus-iron', 0x4a524f) },
    { part: m.gold, material: finish('rathaus-gilt', 0xd8b14a) },
    { part: m.red, material: finish('rathaus-arms-red', 0xb2453c) },
  ]
  const id = 'wismar-rathaus'
  const glb = writeGlb(id, parts, { name: 'Rathaus, Wismar', license: 'CC0-1.0' })
  const file = join(import.meta.dir, '..', 'models', `${id}${detail ? '.detail' : ''}.glb`)
  writeFileSync(file, glb)
  const triangles = parts.reduce((sum, p) => sum + p.part.triangles, 0)
  console.log(`${file}: ${triangles} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
