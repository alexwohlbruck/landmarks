/**
 * Kröpeliner Tor, Rostock: original procedural geometry, CC0-1.0, no
 * textures.  bun generators/rostock-kroepeliner-tor.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kroepeliner-tor.glb, the low model;
 * - models/rostock-kroepeliner-tor.detail.glb, drawn from zoom 17: the
 *   paired lancets of the top arcade each on its own with brick heads, the
 *   openings of the dark frieze, the gables' crenellations, brick rings
 *   round the roundels and the passage, the windows inside the city side's
 *   lancets, the corner pinnacles' stepped tops, the spire's ball and vane.
 *
 * Map frame: x along the passage (ENE, 69.4 degrees: the city side, at the
 * west end of Kröpeliner Straße, faces +x; the field side faces -x),
 * y across it (NNW), z up, metres. Bearing -20.6 (the outline's long walls
 * run 339.4 / 159.4 degrees). Anchor = the OSM outline's centroid, lng
 * 12.1292081, lat 54.0884533. Ground flat within 0.3 m (DGM and the map's
 * terrain), z = 0.
 *
 * One building: the Gothic city gate of about 1270, raised by five storeys
 * around 1400 to its present 54 m. The lower two storeys are of redder
 * brick than the dark brown brick above (de.wikipedia).
 *
 * Identity, in order: the tall plain square brick shaft, red below and dark
 * brown above; the top stage over a dark frieze, with a white blind arcade
 * of paired lancets on every side, a stepped gable rising in the middle of
 * each side to a crenellated top with a big white roundel, slim corner
 * pinnacles and red tile roofs between; the slender green copper spire on
 * an octagonal drum over the crossing; on the city side the two great
 * white blind arches (three lancets and a roundel above, two lancets and a
 * roundel below, flanked by tall lancets); on the field side the white
 * pointed niche with the griffin, the roundels, the row of three white
 * pointed panels and two white rectangles; the pointed passage arch, now
 * glazed.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): outline way/144151649
 *    (building=yes, height 23 m (the shaft's wall), roof hipped, wikidata
 *    Q1790663), 9.67 m along the street by 11.2 m across; parts
 *    way/205407600 (the passage, min_height 3), way/205407593 (the spire,
 *    23-32, pyramidal), ways 205407603, 205407604, 205407612, 205407613
 *    (the top stage's walls, 24, gabled).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): the top stage's roofs,
 *    gables and pinnacles 31-37 m over the street, the spire's cell 44.4 m
 *    (a needle's tip is missed by 1 m cells). Its footprint sits about
 *    1.6 m west of the OSM outline; the outline is kept (the orthophoto's
 *    tower foot agrees with it).
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): red tile roofs in a cross
 *    round the green spire.
 *  - Photos:
 *    Dietmar Rabich, "Rostock, Kröpeliner Tor -- 2024 -- 5290.jpg",
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_Kr%C3%B6peliner_Tor_--_2024_--_5290.jpg
 *      (field side, frontal, perspective-corrected: every height of the
 *      field side, the top stage and the spire, scaled to the 11.2 m width);
 *    Dietmar Rabich, "... -- 2024 -- 5298.jpg" and "... 5295.jpg",
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_Kr%C3%B6peliner_Tor_--_2024_--_5298.jpg,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_Kr%C3%B6peliner_Tor_--_2024_--_5295.jpg
 *      (the top from the south-west and from far off);
 *    Martin Kraft, "MK 36031 Kröpeliner Tor (Rostock).jpg" and "MK 36030",
 *      CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:MK_36031_Kr%C3%B6peliner_Tor_(Rostock).jpg,
 *      https://commons.wikimedia.org/wiki/File:MK_36030_Kr%C3%B6peliner_Tor_(Rostock).jpg
 *      (field and south sides in sun: the two brick colours, the side
 *      face's gable and windows);
 *    Ra Boe, "Rostock 2010-by-RaBoe-002.jpg" and "-001.jpg", CC BY-SA 3.0 de,
 *      https://commons.wikimedia.org/wiki/File:Rostock_2010-by-RaBoe-002.jpg,
 *      https://commons.wikimedia.org/wiki/File:Rostock_2010-by-RaBoe-001.jpg
 *      (city side up Kröpeliner Straße: its two great blind arches);
 *    Sahnestueck1966m, "Kröpeliner Tor HRO.JPG", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kr%C3%B6peliner_Tor_HRO.JPG
 *      (city side, closer);
 *    Moahim, "2019 - Kröpeliner Straße und Kröpeliner Tor am Abend.jpg",
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:2019_-_Kr%C3%B6peliner_Stra%C3%9Fe_und_Kr%C3%B6peliner_Tor_am_Abend.jpg
 *      (night: floodlit, lit passage);
 *    Roger W, "Rostock Kröpeliner Tor 1999-07-08.jpg", CC BY-SA 2.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kr%C3%B6peliner_Tor_1999-07-08.jpg.
 *  - Published: de.wikipedia.org/wiki/Kröpeliner_Tor: 54 m high; about
 *    1270, raised about 1400; griffin set into the field side's niche in
 *    1905; under scaffolding since 2025 (the model shows it without).
 *
 * Measured (Rabich 5290, 35 px per metre at the face): passage 4.2 m wide,
 * apex 4.1; string courses 11.0 and 16.9; frieze 27.2-28.6; corner
 * sections to 30.6; lancet arcade to 32.9; gable shoulders 33.8; gable
 * tops 37.3; roundels 3.1 m across, centred 34.95; pinnacles to 35.6;
 * griffin niche 3.1 m wide, 12.9-17.9; field-side roundels 1.1 m at 15.3;
 * spire drum 2.5 m across. The spire stands about 5 m behind the face, so
 * its heights are scaled up by 1.07 for the camera's distance: tip 50.3,
 * ball 51.0, vane to 53.6, against the published 54.
 * City side (RaBoe 002, oblique and from below, scaled between the passage
 * apex and the frieze): upper great arch 17.7-26.6, 6.7 m wide; lower
 * arch 6.4-15.6, 3.6 m wide; flanking lancets 8.7-15.8.
 *
 * Estimated: the side faces' small windows and white panels (oblique photos
 * only), the side gables' widths (scaled from the field side's), the cross
 * roofs' pitch and ridge height (DOM and the red slopes seen between
 * gables and pinnacles), the lancet count on the side gables (three).
 *
 * Left out: the griffin relief in its niche (pale on a pale ground, too
 * low in contrast to read), the putlog holes of the lost wall-walk, the
 * clock hands, the modern doors' framing.
 *
 * Doubts: the city side's lower stage below 6 m (no clear licensed photo
 * past the crowds); the roofs between the gables are drawn as a cross of
 * saddle roofs over a low hipped roof.
 *
 * Night: floodlit (Moahim 2019): brick, plaster and patina carry
 * _FLOODLIGHT; the glazed passage and the windows are `window`.
 *
 * Kit from generators/rostock-steintor.ts.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  archRing, archRows, backBand, ball, band, bandSlab, chamfered, faceAt, faceBox, fp, loft, octagon, panel, poly, prism, rect, at,
  tunnel, wallWithHole, writeModel, type Face, type Mat, type Rows, type XY,
} from './rostock-steintor'

const HX = 4.84, HY = 5.6 // half-sizes: along the passage, across it
const SC1 = 11.0, SC2 = 16.9 // string courses
const FR0 = 27.2, FR1 = 28.6 // the dark frieze
const CS = 30.6 // corner sections' top
const GSH = 33.8, GT = 37.3 // gable shoulders, gable tops
const PIN = 35.6 // pinnacles
const RIDGE = 34.7
const DRUM0 = 34.0, DRUM1 = 39.9, TIP = 50.3

/** A disc as rows. */
function discRows(uc: number, zc: number, r: number, n: number): Rows {
  const rows: Rows = []
  for (let i = 0; i <= n; i++) {
    const t = -Math.PI / 2 + (Math.PI * i) / n
    const h = r * Math.cos(t)
    rows.push([uc - h, uc + h, zc + r * Math.sin(t)])
  }
  return rows
}

/** A ring between two discs, flat. */
function discRing(p: Part, f: Face, uc: number, zc: number, r0: number, r1: number, n: number, off: number) {
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
    const P = (r: number, t: number): XY => [uc + r * Math.cos(t), zc + r * Math.sin(t)]
    panel(p, f, [P(r0, a), P(r1, a), P(r1, b), P(r0, b)], off)
  }
}

export function build(detail: boolean): Mat[] {
  const red = new Part(), dark = new Part(), white = new Part(), tile = new Part(), green = new Part(), win = new Part()
  const seg = detail ? 8 : 5
  const E = faceAt(HX, 0, 1, 0), W = faceAt(-HX, 0, -1, 0), N = faceAt(0, HY, 0, 1), S = faceAt(0, -HY, 0, -1)
  const half = (f: Face) => (f === E || f === W ? HY : HX) // half-width of a face
  const faces = [E, W, N, S]

  // --- the shaft ------------------------------------------------------------------
  const hole = archRows(0, 2.1, 0, 1.8, 0.55, seg)
  for (const f of faces) {
    const h = half(f)
    if (f === E || f === W) {
      wallWithHole(red, f, -h, h, 0, f === E ? 6.4 : SC1, hole)
      if (f === E) {
        // the great arch's dark field lies flush between the red brick either side
        panel(red, f, [[-h, 6.4], [-1.8, 6.4], [-1.8, SC1], [-h, SC1]], 0)
        panel(dark, f, [[-1.8, 6.4], [1.8, 6.4], [1.8, SC1], [-1.8, SC1]], 0)
        panel(red, f, [[1.8, 6.4], [h, 6.4], [h, SC1], [1.8, SC1]], 0)
      }
      tunnel(red, f, hole, 0, -0.7)
      band(win, f, hole, -0.7)
      if (detail) {
        archRing(dark, f, 0, 2.1, 2.62, 0, 1.8, 0.55, 8, 0.06)
        faceBox(white, f, -0.05, 0.05, 0, 4.0, -0.62, -0.7) // the glazed screen's middle post
      }
    } else panel(red, f, [[-h, 0], [h, 0], [h, SC1], [-h, SC1]], 0)
    panel(dark, f, [[-h, SC1], [h, SC1], [h, FR0], [-h, FR0]], 0)
    // string courses, a little proud
    // (on the city side the white lancets run through the lower one, as in the photos)
    for (const [u0, u1] of f === E ? [[-h - 0.12, -3.55], [-2.55, -1.8], [1.8, 2.55], [3.55, h + 0.12]] : [[-h - 0.12, h + 0.12]]) faceBox(dark, f, u0, u1, SC1 - 0.12, SC1 + 0.12, 0.12, -0.05)
    faceBox(dark, f, -h - 0.12, h + 0.12, SC2 - 0.12, SC2 + 0.12, 0.12, -0.05)
  }
  // the dark frieze, standing out all round, and the top stage's walls
  prism(dark, chamfered(0, 0, HX + 0.22, HY + 0.22, 0.12), FR0, FR1, true, true)
  prism(dark, rect(-HX, HX, -HY, HY), FR1, CS, false)

  // --- the top stage: arcade, gables, pinnacles, roofs ---------------------------------
  for (const f of faces) {
    const h = half(f)
    const long = f === E || f === W
    const gw = long ? 3.4 : 2.8, tw = long ? 2.1 : 2.0
    // the gable, rising in the face's middle
    const gRows: Rows = [[-gw, gw, CS], [-gw, gw, GSH], [-tw, tw, GSH], [-tw, tw, GT]]
    bandSlab(dark, f, gRows, -0.85, 0)
    backBand(dark, f, gRows, -0.85)
    faceBox(dark, f, -gw - 0.05, gw + 0.05, GSH - 0.12, GSH + 0.05, 0.12, -0.9) // its shoulder ledge
    backBand(dark, f, [[-gw - 0.05, gw + 0.05, GSH - 0.12], [-gw - 0.05, gw + 0.05, GSH + 0.05]], -0.9)
    // the roundel
    band(white, f, discRows(0, 34.95, 1.56, detail ? 14 : 10), 0.06)
    if (detail) {
      discRing(dark, f, 0, 34.95, 1.56, 1.8, 20, 0.12)
      for (let u = -tw + 0.2; u < tw - 0.1; u += 0.52) {
        faceBox(dark, f, u, u + 0.26, GT, GT + 0.3, 0, -0.85)
        backBand(dark, f, [[u, u + 0.26, GT], [u, u + 0.26, GT + 0.3]], -0.85) // the merlon's back
      }
    }
    // the corner sections' cornice
    for (const s of [-1, 1]) faceBox(dark, f, s < 0 ? -h - 0.05 : gw, s < 0 ? -gw : h + 0.05, CS - 0.15, CS + 0.05, 0.1, -0.6)
    // the arcade: pairs of lancets in pointed arches across the gable, single small ones at the corners
    const n = long ? 4 : 3
    const span = 2 * gw - 0.4, cell = span / n
    for (let i = 0; i < n; i++) {
      const uc = -gw + 0.2 + cell * (i + 0.5), aw = cell / 2 - 0.12
      const rise = aw * Math.sqrt(3)
      const zs = 32.9 - rise
      band(white, f, archRows(uc, aw, 28.85, zs, 1, seg), 0.06)
      if (!detail) {
        faceBox(dark, f, uc - 0.11, uc + 0.11, 28.85, zs + 0.25, 0.12, 0)
      } else {
        // two lancets with brick heads, a brick pier between them
        const lw = aw / 2 - 0.08
        for (const d of [-1, 1]) {
          const lc = uc + d * (aw / 2 + 0.02)
          archRing(dark, f, lc, lw, lw + 0.09, 28.85, zs - 0.2, 1, 5, 0.12)
          if (i === 1 && d === 1 && long) band(win, f, archRows(lc, lw * 0.55, 29.0, 30.0, 0.5, 4), 0.12)
        }
        faceBox(dark, f, uc - 0.1, uc + 0.1, 28.85, zs + 0.45, 0.12, 0)
      }
    }
    for (const s of [-1, 1]) {
      const c0 = s * (gw + (h - gw) / 2)
      for (const d of [-0.32, 0.32]) {
        band(white, f, archRows(c0 + d, 0.22, 28.85, 30.0, 1, 4), 0.06)
        if (detail) archRing(dark, f, c0 + d, 0.22, 0.3, 28.85, 30.0, 1, 4, 0.12)
      }
    }
  }
  // the frieze's openings
  if (detail) for (const f of faces) {
    const h = half(f)
    for (let u = -h + 0.6; u < h - 0.3; u += 1.05) panel(win, f, [[u, 27.45], [u + 0.42, 27.45], [u + 0.42, 27.95], [u, 27.95]], 0.28)
  }
  // corner pinnacles
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const cx = sx * (HX - 0.36), cy = sy * (HY - 0.36)
    prism(dark, chamfered(cx, cy, 0.38, 0.38, 0.06), CS, PIN, true)
    if (detail) {
      prism(dark, chamfered(cx, cy, 0.26, 0.26, 0.05), PIN, PIN + 0.35, true)
      prism(dark, chamfered(cx, cy, 0.14, 0.14, 0.03), PIN + 0.35, PIN + 0.65, true)
    } else prism(dark, chamfered(cx, cy, 0.24, 0.24, 0.05), PIN, PIN + 0.45, true)
  }
  // roofs: a low hip over the whole stage, a cross of saddle roofs behind the gables
  loft(tile, [at(rect(-HX + 0.1, HX - 0.1, -HY + 0.1, HY - 0.1), CS - 0.1), at(rect(-0.3, 0.3, -0.3, 0.3), 34.2)])
  poly(tile, at(rect(-0.3, 0.3, -0.3, 0.3), 34.2), [0, 0, 1])
  {
    const e = 31.0
    // ridge along x (behind the E and W gables), along y (behind N and S)
    const xr = HX - 0.8, yw = 3.25
    const yr = HY - 0.8, xw = 2.7
    const quad = (a: V3, b: V3, c: V3, d: V3) => poly(tile, [a, b, c, d])
    quad([-xr, -yw, e], [xr, -yw, e], [xr, 0, RIDGE], [-xr, 0, RIDGE])
    quad([xr, yw, e], [-xr, yw, e], [-xr, 0, RIDGE], [xr, 0, RIDGE])
    quad([xw, -yr, e], [xw, yr, e], [0, yr, RIDGE], [0, -yr, RIDGE])
    quad([-xw, yr, e], [-xw, -yr, e], [0, -yr, RIDGE], [0, yr, RIDGE])
  }

  // --- the spire --------------------------------------------------------------------------
  prism(green, octagon(0, 0, 1.2), DRUM0, DRUM1, false)
  prism(green, octagon(0, 0, 1.38), DRUM1, DRUM1 + 0.3, true, true)
  {
    const rings: V3[][] = [at(octagon(0, 0, 1.12), DRUM1 + 0.3)]
    if (detail) rings.push(at(octagon(0, 0, 0.92), DRUM1 + 0.9))
    rings.push(at(octagon(0, 0, 0.72), DRUM1 + 2.0))
    if (detail) rings.push(at(octagon(0, 0, 0.45), DRUM1 + 5.5))
    rings.push(at(octagon(0, 0, 0.06), TIP))
    loft(green, rings)
    poly(green, at(octagon(0, 0, 0.06), TIP), [0, 0, 1])
    prism(green, octagon(0, 0, 0.05), TIP, TIP + 3.3, true)
    ball(green, 0, 0, TIP + 0.7, detail ? 0.3 : 0.36, detail ? 10 : 6)
    if (detail) {
      // the weather vane: a griffin-like flag broadside to the passage
      // a thin closed plate, its inner end inside the rod
      const vane = faceAt(0, 0, 0, -1), vr: Rows = [[0, 0.9, TIP + 2.2], [0, 0.9, TIP + 2.9]]
      bandSlab(green, vane, vr, -0.02, 0.02, true)
      backBand(green, vane, vr, -0.02)
    }
  }

  // --- the field side (-x) ----------------------------------------------------------------
  {
    const f = W
    for (const s of [-1, 1]) {
      panel(white, f, s < 0 ? [[-5.25, 5.9], [-3.62, 5.9], [-3.62, 9.2], [-5.25, 9.2]] : [[3.62, 5.9], [5.25, 5.9], [5.25, 9.2], [3.62, 9.2]], 0.06)
      band(win, f, archRows(s * 3.2, 0.3, 7.9, 9.1, 0.5, 4), 0.06)
      band(white, f, discRows(s * 3.85, 15.3, 0.55, detail ? 10 : 8), 0.06)
      if (detail) discRing(dark, f, s * 3.85, 15.3, 0.55, 0.7, 14, 0.12)
      band(win, f, archRows(s * 2.3, 0.25, 19.2, 19.95, 0.5, 4), 0.06)
    }
    band(win, f, archRows(0, 0.32, 11.4, 12.0, 0.5, 4), 0.06)
    // the griffin niche in its brick frame
    bandSlab(dark, f, archRows(0, 1.72, 12.75, 16.1, 0.6, seg), 0, 0.13, true)
    band(white, f, archRows(0, 1.43, 12.95, 16.15, 0.6, seg), 0.19)
    faceBox(dark, f, -1.95, 1.95, 17.95, 18.25, 0.16, -0.05)
    for (const s of [-1, 1]) faceBox(dark, f, s * 1.95 - 0.15, s * 1.95 + 0.15, 16.6, 18.25, 0.16, -0.05)
    // three white pointed panels
    for (const u of [-3.9, 0, 3.9]) band(white, f, archRows(u, 0.5, 18.62, 18.62, 1, 5), 0.06)
    band(win, f, archRows(0, 0.55, 22.2, 23.55, 0.5, seg), 0.06)
    if (detail) archRing(dark, f, 0, 0.55, 0.75, 22.2, 23.55, 0.5, 8, 0.12)
  }

  // --- the city side (+x) -----------------------------------------------------------------
  {
    const f = E
    faceBox(dark, f, -HY - 0.08, HY + 0.08, 6.0, 6.2, 0.1, -0.05)
    // lower great arch: two white lancets and a roundel in a dark field (drawn with the wall)
    for (const d of [-0.78, 0.78]) {
      band(white, f, archRows(d, 0.55, 6.6, 12.65, 1, seg), 0.06)
      if (detail) band(win, f, archRows(d, 0.22, 8.6, 11.6, 0.5, 4), 0.12)
    }
    band(white, f, discRows(0, 14.55, 0.6, detail ? 10 : 8), 0.06)
    // flanking tall lancets, each with a window
    for (const s of [-1, 1]) {
      band(white, f, archRows(s * 3.05, 0.5, 8.7, 14.95, 1, seg), 0.06)
      band(win, f, archRows(s * 3.05, 0.28, 10.0, 12.6, 0.5, 4), 0.12)
    }
    // upper great arch: three lancets and a big roundel
    for (const u of [-2.2, 0, 2.2]) {
      band(white, f, archRows(u, 0.88, 17.7, 22.25, 1, seg), 0.06)
      if (detail && u !== 0) band(win, f, archRows(u, 0.25, 19.6, 21.0, 0.5, 4), 0.12)
    }
    band(white, f, discRows(0, 24.95, 1.5, detail ? 14 : 10), 0.06)
    if (detail) discRing(dark, f, 0, 24.95, 1.5, 1.7, 20, 0.12) // clear of the middle lancet's tip
  }

  // --- the side faces (estimated) --------------------------------------------------------------
  for (const f of [N, S]) {
    band(win, f, archRows(0, 0.45, 22.2, 23.35, 0.5, 5), 0.06)
    for (const s of [-1, 1]) {
      band(win, f, archRows(s * 2.0, 0.25, 19.2, 19.95, 0.5, 4), 0.06)
      band(white, f, archRows(s * 2.9, 0.45, 18.62, 18.62, 1, 5), 0.06)
      band(win, f, archRows(s * 2.6, 0.28, 7.5, 8.3, 0.5, 4), 0.06)
    }
    band(win, f, archRows(0, 0.3, 13.0, 13.8, 0.5, 4), 0.06)
  }

  const flood = (k: number) => (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 * k : k)
  return [
    { part: red, material: { ...finish('kroepeliner-brick-red', 0x956554), floodlight: flood(0.9) } },
    { part: dark, material: { ...finish('kroepeliner-brick-dark', 0x7f6a5c), floodlight: flood(0.85) } },
    { part: white, material: { ...finish('kroepeliner-plaster', 0xe6dfd2), floodlight: flood(1) } },
    { part: tile, material: { ...finish('kroepeliner-tile', 0xbd6a50), floodlight: flood(0.3) } },
    { part: green, material: { ...finish('kroepeliner-patina', 0x6c9e8a, 0.6), floodlight: flood(0.7) } },
    { part: win, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  await writeModel('Kröpeliner Tor, Rostock', 'rostock-kroepeliner-tor.glb', build(false), 5000, 250_000, 'generators/rostock-kroepeliner-tor.ts')
  await writeModel('Kröpeliner Tor, Rostock', 'rostock-kroepeliner-tor.detail.glb', build(true), 40_000, 1_500_000, 'generators/rostock-kroepeliner-tor.ts')
}
