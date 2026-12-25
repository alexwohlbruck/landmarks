/**
 * Kunsthalle Rostock (Hamburger Straße 40, on the Schwanenteich): original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-kunsthalle.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kunsthalle.glb, the low model;
 * - models/rostock-kunsthalle.detail.glb: the rooflights' glazed panes, the
 *   skylight's glazing bars, the ground floor's glazing in its bays, the
 *   window frames, the Schaudepot's horizontal rails, the glass link's
 *   mullions and transom, the plant unit's screen on the hall's roof, the
 *   folded relief of the hall's concrete panels, the KUNSTHALLE letters and
 *   the pattern on the Schaudepot's glass.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 25.8 (the
 * outline's walls run 25.8 / 115.8 degrees). Anchor = the centroid of the
 * OSM outline way/34548816, lng 12.087439, lat 54.098545. z = 0 is the
 * lowest ground under the outline, at the hall's east side; the ground
 * rises gently to about 0.9 m at the Schaudepot's west wall.
 *
 * One building, everything that meets above ground: the 1969 Kunsthalle
 * (Hans Fleischhauer, Martin Halwas, Rudolf Lasch; the first museum built
 * for art in the GDR) and the Schaudepot of 2019, a glass-clad storage
 * gallery joined to it by a two-storey glazed link (OSM way/498030346).
 *
 * Identity, in order: the big square white box of relief concrete panels
 * ("Strukturplatten"), 37 m a side, sitting on a dark red-brown brick
 * ground floor; the row of white gabled rooflights that shows over its
 * edge as a jagged crown, laid out on the roof as a pinwheel round the
 * square central skylight; the ground floor's punched windows with white
 * frames, its glazed doors, and on the east side the long glazing and the
 * brick entrance porch under its flat white canopy; the pale aqua glass box of the
 * Schaudepot with its horizontal rails, and the dark glazed link.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): the outline way/34548816
 *    (building=public, building:colour white, levels 2, wikidata Q202481)
 *    and its parts: 331633486 (the hall, white, min_height 3, height 13.5),
 *    331633480 (brick, 2.5 m, colour #722618: the wall under the entrance
 *    canopy), 498030347 (the Schaudepot, glass, 10.95 m) and 498030346 (the
 *    glass link, two levels).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): the hall's roof 10.9 over
 *    z = 0 (OSM's 13.5 m is too high), the skylight 0.8 m over it, the
 *    Schaudepot's parapet 9.7 and roof 8.6 with its raised plant block at
 *    11.6, the link 8.0, the canopy 2.9.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the roof plan, measured
 *    from it: the skylight (14 x 14 m), the 32 rooflights in four rows of
 *    six long and two short ones, turned a quarter each round the
 *    skylight; the plant area north of the skylight; the Schaudepot's
 *    white roof, plant block and louvred screen.
 *  - Photos (Wikimedia Commons, licences checked with the Commons API):
 *    Artessa, "Kunsthalle Rostock 2023-03.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Kunsthalle_Rostock_2023-03.jpg
 *      (from across the Schwanenteich, south-east: the south face with its
 *      eight punched windows and glazed doors, the east face with the
 *      canopy, the glazing and the KUNSTHALLE letters, the crown of
 *      rooflights, the Schaudepot and the link; the brick to panel
 *      proportion, 3.6 m of brick under 7.3 m of panels);
 *    Grand-Duc, "Kunsthalle Rostock am Schwanenteich.jpg", 2009, CC BY-SA
 *      3.0 de, https://commons.wikimedia.org/wiki/File:Kunsthalle_Rostock_am_Schwanenteich.jpg
 *      (the south and east faces in low sun: the panels' relief);
 *    Derbrauni, "Kunsthalle Rostock 01.jpg" ... "04.jpg", 2021, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Kunsthalle_Rostock_02.jpg
 *      (02: the east face: brick, the canopy over the entrance, the long
 *      glazing to 32.4 m, brick to the corner; 01: the north-east corner,
 *      the panels' white sill band, plain brick with the KUNSTHALLE
 *      letters on the north face;
 *      03, 04: the Schaudepot's glass and rails, the link, the hall's
 *      south windows with their white frames);
 *    Dottoressa2, "Kunsthalle Rostock Strukturplatten.jpg", 2022, CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Kunsthalle_Rostock_Strukturplatten.jpg
 *      (the panels' folded relief);
 *    Schiwago, "Rostock Kunsthalle.jpg", 2009, CC BY 2.5,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kunsthalle.jpg
 *      (the south and east faces before the Schaudepot).
 *  - Published: de.wikipedia.org/wiki/Kunsthalle_Rostock (1969, the
 *    Schaudepot of 2019).
 *
 * Numbers: measured (DOM, DOP) as listed; from the photos: the brick
 * ground floor 3.6 m and the sill band, the window and door positions on
 * the south and east faces (scaled by the 37.1 m faces), the rooflights'
 * height (1.3 m: the DOM's 1 m cells miss them), the Schaudepot's rails;
 * the canopy is OSM's brick part (4.6 x 6 m) at the DOM's 2.9 m; estimated:
 * the window and door sizes.
 *
 * Doubts: no photo shows the north and west faces beyond the corners, so
 * they are plain brick under the panels (the glazing at the north-east
 * corner is from photo 01); the panels' folds are drawn in the detail model
 * at about twice their real size, without the joints. The Schaudepot's glass is drawn opaque, as
 * a pale aqua cladding, and kept dark at night (no night photo was found).
 */
import { lettering } from './block-letters'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { faceAt, faceBox, fp, panel, poly, prism, rect, type Face, type Mat, type XY } from './rostock-steintor'

const g = (x: number) => Math.max(0, 0.48 - 0.011 * x) // ground over z = 0, west to east

function faces(x0: number, x1: number, y0: number, y1: number) {
  return {
    S: { f: faceAt(x0, y0, 0, -1), L: x1 - x0 },
    E: { f: faceAt(x1, y0, 1, 0), L: y1 - y0 },
    N: { f: faceAt(x1, y1, 0, 1), L: x1 - x0 },
    W: { f: faceAt(x0, y1, -1, 0), L: y1 - y0 },
  }
}
function block(wall: Part, top: Part | null, ring: XY[], z0: number, z1: number) {
  prism(wall, ring, z0, z1, false)
  if (top) poly(top, ring.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
}
/** A parapet `w` wide and `h` over the roof at z, on a rectangle; the roof sunk inside it in `roofP`. */
function parapet(wall: Part, cap: Part, roofP: Part, x0: number, x1: number, y0: number, y1: number, z: number, h: number, w: number) {
  const i = rect(x0 + w, x1 - w, y0 + w, y1 - w), o = rect(x0, x1, y0, y1)
  prism(wall, [...i].reverse(), z, z + h, false)
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    poly(cap, [[o[k][0], o[k][1], z + h], [o[l][0], o[l][1], z + h], [i[l][0], i[l][1], z + h], [i[k][0], i[k][1], z + h]], [0, 0, 1])
  }
  poly(roofP, i.map(([x, y]) => [x, y, z] as V3), [0, 0, 1])
}

/** A gabled rooflight on the roof at z: centre (cx, cy), long along x (alongX) or y, length l, width w, height h. */
function rooflight(white: Part, glass: Part | null, cx: number, cy: number, alongX: boolean, l: number, w: number, z: number, h: number) {
  const P = (a: number, b: number, zz: number): V3 => (alongX ? [cx + a, cy + b, zz] : [cx + b, cy + a, zz])
  const a0 = -l / 2, a1 = l / 2, curb = 0.3
  // curb
  const ring: XY[] = alongX ? rect(cx + a0, cx + a1, cy - w / 2, cy + w / 2) : rect(cx - w / 2, cx + w / 2, cy + a0, cy + a1)
  prism(white, ring, z, z + curb, false)
  const zc = z + curb, zr = z + h
  // the two gable ends
  for (const a of [a0, a1]) {
    const n: V3 = alongX ? [Math.sign(a), 0, 0] : [0, Math.sign(a), 0]
    poly(white, [P(a, -w / 2, zc), P(a, w / 2, zc), P(a, 0, zr)], n)
  }
  // the slopes, white: the photos show them white from the south and east. In the
  // detail model glazed panes on the slope facing north or west (an estimate: the
  // orthophoto shows panes along the ridge but not on which side)
  const k = (zr - zc) / (w / 2)
  for (const s of [-1, 1]) {
    const n: V3 = alongX ? [0, s, 1 / k] : [s, 0, 1 / k]
    const q = (a: number, f: number) => P(a, s * (w / 2) * (1 - f), zc + (zr - zc) * f)
    const strip = (p: Part, b0: number, b1: number, f0: number, f1: number) => poly(p, [q(b0, f0), q(b1, f0), q(b1, f1), q(b0, f1)], n)
    if (glass && s === (alongX ? 1 : -1)) {
      // the panes lie in the slope itself, the white drawn round them
      const m = Math.max(1, Math.round(l / 2)), pw = (l - 0.4) / m
      strip(white, a0, a1, 0, 0.25)
      strip(white, a0, a1, 0.85, 1)
      let from = a0
      for (let i = 0; i < m; i++) {
        const b0 = a0 + 0.2 + pw * i + 0.15, b1 = a0 + 0.2 + pw * (i + 1) - 0.15
        strip(white, from, b0, 0.25, 0.85)
        strip(glass, b0, b1, 0.25, 0.85)
        from = b1
      }
      strip(white, from, a1, 0.25, 0.85)
    } else strip(white, a0, a1, 0, 1)
  }
}

/**
 * The hall's folded concrete plates ("Strukturplatten"), 5 rows of about 0.67 m
 * wide fields between plain corner strips: each field a low pyramid, its peak
 * set left and right by turns as the folds of the real plates lean.
 */
function relief(p: Part, f: Face, L: number, z0: number, z1: number) {
  const m = 0.35, n = Math.round((L - 2 * m) / 0.67), w = (L - 2 * m) / n, rows = 5, h = (z1 - z0) / rows, out = 0.1
  panel(p, f, rect(0, m, z0, z1), 0)
  panel(p, f, rect(L - m, L, z0, z1), 0)
  for (let k = 0; k < rows; k++) for (let i = 0; i < n; i++) {
    const a = m + i * w, b = a + w, c = z0 + k * h, d = c + h
    const q = [fp(f, a, c), fp(f, b, c), fp(f, b, d), fp(f, a, d)]
    const peak = fp(f, a + w * ((i + k) % 2 ? 0.3 : 0.7), c + h * 0.3, out)
    for (let j = 0; j < 4; j++) poly(p, [q[j], q[(j + 1) % 4], peak])
  }
}

/** Panels along a face, n of width w evenly between u0 and u1. */
function panels(p: Part, f: Face, u0: number, u1: number, n: number, w: number, z0: number, z1: number, off = 0.04) {
  const step = (u1 - u0) / n
  for (let i = 0; i < n; i++) { const c = u0 + step * (i + 0.5); panel(p, f, rect(c - w / 2, c + w / 2, z0, z1), off) }
}
/** Mullions (frame) across a glazed run u0..u1 every `step`, z0..z1. */
function mullions(p: Part, f: Face, u0: number, u1: number, step: number, z0: number, z1: number) {
  const n = Math.max(1, Math.round((u1 - u0) / step))
  for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; faceBox(p, f, u - 0.06, u + 0.06, z0, z1, 0.12, 0.0, false) }
  faceBox(p, f, u0, u1, z1 - 0.1, z1, 0.12, 0.0, false)
}

export function build(detail: boolean): Mat[] {
  const brick = new Part(), white = new Part(), roof = new Part(), win = new Part(), glass = new Part(), frame = new Part()

  // ------------------------------------------------------------ the hall (1969)
  const X0 = -3.75, X1 = 33.35, Y0 = -7.9, Y1 = 29.2
  const GF = 3.6, SILL = 4.1, TOP = 10.9
  const hall = rect(X0, X1, Y0, Y1)
  block(brick, null, hall, 0, GF)
  if (!detail) block(white, null, hall, GF, TOP - 0.3) // the detail model folds these walls, see relief()
  parapet(white, white, roof, X0, X1, Y0, Y1, TOP - 0.3, 0.3, 0.35)
  const F = faces(X0, X1, Y0, Y1)
  // the sill band of plain plates, a little proud, and the coping lip
  for (const s of [F.S, F.E, F.N, F.W]) {
    faceBox(white, s.f, -0.06, s.L + 0.06, GF, SILL, 0.06, -0.02)
    faceBox(white, s.f, -0.06, s.L + 0.06, TOP - 0.3, TOP, 0.06, -0.02)
    poly(white, [fp(s.f, -0.06, TOP - 0.3, 0.06), fp(s.f, s.L + 0.06, TOP - 0.3, 0.06), fp(s.f, s.L + 0.06, TOP - 0.3, -0.02), fp(s.f, -0.06, TOP - 0.3, -0.02)], [0, 0, -1])
    if (detail) relief(white, s.f, s.L, SILL, TOP - 0.3)
  }
  // south face: eight punched windows with white frames, the glazed doors (2023 photo)
  {
    const S = F.S, gz = g(10)
    for (const u of [2.0, 4.2, 6.4, 8.6, 10.8, 13.0, 15.2, 17.4]) {
      panel(win, S.f, rect(u - 0.5, u + 0.5, gz + 1.0, gz + 2.6), 0.12)
      faceBox(white, S.f, u - 0.62, u + 0.62, gz + 0.88, gz + 2.72, 0.06, -0.02, false)
    }
    panel(win, S.f, rect(21.9, 27.9, gz, GF - 0.1), 0.06)
    if (detail) { mullions(frame, S.f, 21.9, 27.9, 1.5, gz, GF - 0.1); faceBox(frame, S.f, 21.9, 27.9, 2.66, 2.76, 0.12, 0.0, false) }
  }
  // east face: brick, the entrance under the canopy, the long glazing, brick to the corner (photo 02)
  {
    const E = F.E, gz = 0.1
    // the long glazing runs on over the porch as a clerestory (photo 02)
    panel(win, E.f, rect(7.1, 13.1, 2.95, GF - 0.1), 0.06)
    panel(win, E.f, rect(13.1, 32.4, gz, GF - 0.1), 0.06)
    if (detail) {
      mullions(frame, E.f, 7.1, 13.1, 1.7, 2.95, GF - 0.1)
      mullions(frame, E.f, 13.1, 32.4, 1.7, gz, GF - 0.1)
      faceBox(frame, E.f, 13.1, 32.4, 2.5, 2.6, 0.12, 0.0, false)
    }
    // the entrance porch (OSM's part 331633480, 2.9 m in the DOM): brick with one glazed door in
    // its front (2023 photo; its north side is taken as plain), under a white slab
    const PX = 37.7, PY0 = -0.6, PY1 = 5.0, PZ = 2.6
    const porch = faces(X1, PX, PY0, PY1)
    panel(brick, porch.S.f, rect(0, porch.S.L, 0, PZ), 0)
    panel(brick, porch.E.f, rect(0, 3.1, 0, PZ), 0)
    panel(win, porch.E.f, rect(3.1, 4.7, 0, PZ), 0)
    panel(brick, porch.E.f, rect(4.7, porch.E.L, 0, PZ), 0)
    panel(brick, porch.N.f, rect(0, porch.N.L, 0, PZ), 0)
    if (detail) {
      mullions(frame, porch.E.f, 3.16, 4.64, 0.74, 0, PZ)
      faceBox(frame, porch.E.f, 3.16, 4.64, 2.1, 2.2, 0.12, 0.0, false)
    }
    const C = rect(X1, 38.0, -0.8, 5.2)
    block(white, white, C, PZ, 2.95)
    poly(white, [...C].reverse().map(([x, y]) => [x, y, PZ] as V3), [0, 0, -1])
  }
  // the KUNSTHALLE letters by the north-east corner, on both faces (photos 01, 2023)
  if (detail) {
    const cap = 0.45
    for (const [f, u0] of [[F.N.f, 1.3], [F.E.f, 33.5]] as [Face, number][])
      lettering(frame, 'KUNSTHALLE', 3, 0.05, (u, v, d) => fp(f, u0 + u * cap * 1.12, 2.5 + v * cap, d))
  }

  // the roof: the central skylight and the pinwheel of rooflights (orthophoto)
  const RZ = TOP - 0.3
  block(white, null, rect(7.8, 21.9, 3.4, 17.4), RZ, RZ + 0.55)
  poly(glass, [[7.8, 3.4, RZ + 0.55], [21.9, 3.4, RZ + 0.55], [21.9, 17.4, RZ + 0.75], [7.8, 17.4, RZ + 0.75]], [0, -0.014, 1])
  // the glass rises to the north: its north end closed by a white upstand, the sides by the triangles
  poly(white, [[21.9, 17.4, RZ + 0.55], [7.8, 17.4, RZ + 0.55], [7.8, 17.4, RZ + 0.75], [21.9, 17.4, RZ + 0.75]], [0, 1, 0])
  poly(white, [[7.8, 3.4, RZ + 0.55], [7.8, 17.4, RZ + 0.75], [7.8, 17.4, RZ + 0.55]], [-1, 0, 0])
  poly(white, [[21.9, 3.4, RZ + 0.55], [21.9, 17.4, RZ + 0.55], [21.9, 17.4, RZ + 0.75]], [1, 0, 0])
  if (detail) for (let i = 1; i < 6; i++) {
    const x = 7.8 + (14.1 * i) / 6, y = 3.4 + (14.0 * i) / 6
    const zAt = (yy: number) => RZ + 0.55 + (0.2 * (yy - 3.4)) / 14
    poly(white, [[x - 0.06, 3.4, zAt(3.4) + 0.07], [x + 0.06, 3.4, zAt(3.4) + 0.07], [x + 0.06, 17.4, zAt(17.4) + 0.07], [x - 0.06, 17.4, zAt(17.4) + 0.07]], [0, -0.014, 1])
    poly(white, [[7.8, y - 0.06, zAt(y) + 0.07], [21.9, y - 0.06, zAt(y) + 0.07], [21.9, y + 0.06, zAt(y) + 0.07], [7.8, y + 0.06, zAt(y) + 0.07]], [0, -0.014, 1])
  }
  const RL = 1.6, RW = 1.6, gl = detail ? glass : null
  for (const y of [18.5, 15.6, 12.5, 9.5, 6.6, 3.5]) rooflight(white, gl, 2.7, y, true, 6.8, RW, RZ, RL)
  for (const [x, y] of [[1.5, 21.6], [0.6, 0.5]] as XY[]) rooflight(white, gl, x, y, true, 3.2, RW, RZ, RL)
  for (const y of [18.0, 14.9, 11.9, 8.8, 5.7, 2.8]) rooflight(white, gl, 27.1, y, true, 6.8, RW, RZ, RL)
  for (const [x, y] of [[28.9, 20.6], [28.0, -0.3]] as XY[]) rooflight(white, gl, x, y, true, 3.2, RW, RZ, RL)
  for (const x of [6.6, 9.7, 12.8, 15.8, 18.8, 21.9]) rooflight(white, gl, x, -1.8, false, 6.2, RW, RZ, RL)
  for (const [x, y] of [[3.5, -2.8], [24.7, -3.4]] as XY[]) rooflight(white, gl, x, y, false, 3.2, RW, RZ, RL)
  for (const x of [7.8, 22.9]) rooflight(white, gl, x, 23.0, false, 6.2, RW, RZ, RL)
  for (const x of [4.6, 25.9]) rooflight(white, gl, x, 24.2, false, 3.2, RW, RZ, RL)
  // the plant area north of the skylight
  block(roof, roof, rect(10.0, 14.5, 19.5, 24.5), RZ, RZ + 1.4)
  block(white, white, rect(15.8, 21.0, 20.0, 22.6), RZ, RZ + 1.0)
  if (detail) block(frame, frame, rect(16.3, 20.5, 20.4, 22.2), RZ + 1.0, RZ + 1.5)

  // ------------------------------------------------------------ the glass link (2019)
  const LX0 = -11.3, LY0 = -5.2, LY1 = -1.0, LTOP = 8.0
  block(win, null, rect(LX0 - 0.3, X0 + 0.3, LY0, LY1), 0, LTOP - 0.8)
  block(frame, frame, rect(LX0 - 0.3, X0 + 0.3, LY0, LY1), LTOP - 0.8, LTOP)
  {
    const L = faces(LX0, X0, LY0, LY1)
    for (const s of [L.S, L.N]) {
      const n = detail ? 6 : 3
      for (let i = 0; i <= n; i++) { const u = Math.min(s.L - 0.06, Math.max(0.06, (s.L * i) / n)) /* the end ones stand on the link, clear of the walls' rails */; faceBox(frame, s.f, u - 0.08, u + 0.08, 0, LTOP - 0.8, 0.08, 0.0, false) }
      faceBox(frame, s.f, 0, s.L, 3.7, 3.95, 0.08, 0.0, false)
    }
  }

  // ------------------------------------------------------------ the Schaudepot (2019)
  const DX0 = -40.3, DX1 = -11.3, DY0 = -29.5, DY1 = -0.2, DTOP = 9.7, DROOF = 8.6
  block(glass, null, rect(DX0, DX1, DY0, DY1), 0, DTOP - 0.25)
  // the parapet's top reaches out over the 5 cm the coping band stands proud of the glass, closing the slot
  parapet(white, white, white, DX0 - 0.05, DX1 + 0.05, DY0 - 0.05, DY1 + 0.05, DROOF, DTOP - DROOF, 1.05)
  prism(white, rect(DX0 - 0.05, DX1 + 0.05, DY0 - 0.05, DY1 + 0.05), DTOP - 0.25, DTOP, false)
  {
    const D = faces(DX0, DX1, DY0, DY1)
    const rails = detail ? [2.0, 3.05, 4.1, 5.15, 6.2, 7.25, 8.3] : [2.0, 5.15, 8.3]
    for (const s of [D.S, D.E, D.N, D.W]) for (const z of rails) faceBox(white, s.f, -0.05, s.L + 0.05, z - 0.06, z + 0.06, 0.06, 0.0, false)
    // the pale pattern printed on the glass, drawn as points hanging from each rail (photo 03)
    if (detail) for (const s of [D.S, D.E, D.N, D.W]) {
      const n = Math.round(s.L / 0.8), w = s.L / n
      for (const z of rails) for (let i = 0; i < n; i++) panel(white, s.f, [[w * (i + 0.3), z - 0.06], [w * (i + 0.5), z - 0.66], [w * (i + 0.7), z - 0.06]], 0.045)
    }
  }
  // the plant block and its louvred screen on the roof
  block(white, white, rect(-33.7, -19.9, -19.4, -6.1), DROOF, 11.6)
  block(roof, roof, rect(-33.1, -16.4, -5.5, -2.3), DROOF, 10.8)
  block(roof, roof, rect(-19.9, -16.4, -18.2, -5.5), DROOF, 10.8)

  return [
    { part: brick, material: finish('kunsthalle-brick', 0x8c5e52) },
    { part: white, material: finish('kunsthalle-panel', 0xe2dfd7) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: glass, material: finish('kunsthalle-glass', 0xb4cdc6) },
    { part: frame, material: finish('kunsthalle-frame', 0x4e5358) },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-kunsthalle', 'Kunsthalle Rostock', build(false), build(true), {
    frame: 'Y up, -Z north, +X east; metres; ground anchor',
    anchor: [54.098545, 12.087439],
    bearing: 25.8,
  }, 6500)
}
