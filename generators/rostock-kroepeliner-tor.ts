/**
 * Kröpeliner Tor, Rostock: original procedural geometry, CC0-1.0, no
 * textures.  bun generators/rostock-kroepeliner-tor.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kroepeliner-tor.glb, the low model;
 * - models/rostock-kroepeliner-tor.detail.glb, drawn from zoom 17: the
 *   stepped orders of the niches and great arches, brick ribs round lancets
 *   and roundels, the griffin in relief, the tile copings with their teeth,
 *   the glazed friezes as rows of little piers, spouts, putlog holes and
 *   loopholes, window bars and sills, the corner dragons, the drum's seams,
 *   ridge tiles, the weather vane.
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
 * brown above; the top stage over a glazed ledge and frieze, with a stepped
 * gable on every side between low corner parapets: on the two street fronts
 * four white pointed niches with paired lancets under a big white roundel,
 * on the two side fronts three tall lancets under a roundel and a pair under
 * a small roundel either side; red tile roofs crossing between the gables;
 * the slender green copper spire on an octagonal drum over the crossing; on
 * the city side the two great sunk arches (a white field with three lancets
 * and a huge roundel above, a brick field with two white lancets and a
 * roundel below, flanked by tall niches with windows) between green
 * rainwater pipes; on the field side the white pointed niche with the
 * griffin, round which the string course steps up, the roundels, the row of
 * three white leaf-shaped panels and two white rectangles; the pointed
 * passage arch, now glazed.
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
 *    Digr, "DE Rostock KropelinerTor.JPG", CC BY 3.0,
 *      https://commons.wikimedia.org/wiki/File:DE_Rostock_KropelinerTor.JPG
 *      (city and south sides: both great arches down to the sill);
 *    Oriol Sastre, "Kroepeliner Tor Rostock 20190808 01.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Kroepeliner_Tor_Rostock_20190808_01.jpg
 *      (the north side, frontal from below: its windows and gable);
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
 * apex 4.2; glazed string course 16.9; frieze 27.5-28.2, ledge 28.3; corner
 * parapets 30.5; niches 28.8-33.0; gable shoulders 33.65, 7.6 wide; gable
 * tops 37.2, 4.2 wide; roundels 3.2 m across, centred 34.9; griffin niche
 * 3.0 m wide, 12.9-17.8; field-side roundels 1.1 m at 15.3. The spire stands
 * about 5 m behind the face, so its heights are scaled up by 1.07 for the
 * camera's distance: foot 40.3, tip 50.3, ball 51.0, rod to the published 54.
 * The thin stepped edges at the sides of that photo are the side gables seen
 * end on, not corner pinnacles (Kraft 36031 and Rabich 5298 show the corners
 * from both sides).
 * Side fronts: gables from Rabich 5298 (89 px per metre), windows from
 * Sastre 01 (north) and Kraft 36031
 * (south, put back into elevation).
 * City side (Sahnestueck1966m, 81 px per metre, and RaBoe 002, 50 px per
 * metre): upper arch 17.1-26.7, 6.3 m wide, roundel 3.8 m; lower arch
 * 6.2-15.4, 3.2 m wide; flanking niches 8.6-15.8, 5.1 m apart.
 *
 * Estimated: the depths of all niches (from the shadows in the city-side
 * photos), the gables' thickness, the cross roofs' pitch (ridge 36.2 from the
 * red slopes seen between the gables), the rows of putlog holes (regular
 * here, four of about seven), the north side below 11 m (shown plain).
 *
 * Left out: the clock hands' stumps, the wall ties, the arms in the lower
 * roundel, the skylights low on the roofs.
 *
 * Doubts: the city side's lower stage below 6 m (no clear licensed photo
 * past the crowds; the plinth of boulders is carried round from the other
 * sides). Six materials leave no near-black for the glazed courses, which
 * are drawn as relief in the brown brick.
 *
 * Night: floodlit (Moahim 2019): brick, plaster and patina carry
 * _FLOODLIGHT; the glazed passage and the windows are `window`.
 *
 * Kit from generators/rostock-steintor.ts.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  archOut, archRib, archRing, archRows, at, backBand, ball, band, bandSlab, chamfered, closedBox, course, discRib, discRows, faceAt, faceBox, fp,
  holedWall, loft, niche, octagon, panel, poly, prism, raised, rect, rim, segRows, tunnel, writeModel, type Face, type Mat, type Rows, type XY,
} from './rostock-steintor'

const HX = 4.84, HY = 5.6 // half-sizes of the shaft: along the passage, across it
const RED = 10.4 // red brick below, brown above
const SC = 16.9 // the glazed string course
const LEDGE = 28.3 // the glazed ledge under the top stage
const SET = 0.15 // the top stage stands back this far
const CS = 30.5, GSH = 33.65, GT = 37.2 // corner parapets, gable shoulders, gable tops
const TH = 0.6 // gable thickness
const EAVES = 30.42, RIDGE = 36.2
const DRUM0 = 33.5, DRUM1 = 40.2, TIP = 50.3

/** A rectangle as rows. */
const box = (u0: number, u1: number, z0: number, z1: number): Rows => [[u0, u1, z0], [u0, u1, z1]]
/** The leaf-shaped panels: a pointed arch drawn in at its foot. */
const leaf = (u: number, z: number): Rows => [[u - 0.42, u + 0.42, z], [u - 0.5, u + 0.5, z + 0.28], [u - 0.34, u + 0.34, z + 0.66], [u, u, z + 0.98]]

/** The griffin of 1905 on the field side, as convex pieces read off the frontal photo (pixels of a 3x crop). */
const GRIFFIN: number[][][] = [
  [[598, 505], [645, 470], [700, 488], [706, 560], [692, 640], [640, 652], [600, 570]],
  [[622, 428], [670, 415], [690, 440], [695, 500], [640, 500], [626, 462]],
  [[590, 462], [630, 438], [637, 470]],
  [[640, 630], [700, 630], [737, 690], [700, 722], [650, 700]],
  [[698, 700], [737, 690], [730, 772], [693, 772]],
  [[600, 660], [650, 645], [662, 700], [620, 735], [596, 700]],
  [[558, 704], [600, 690], [622, 735], [572, 737]],
  [[600, 515], [612, 568], [562, 522], [543, 490], [558, 484]],
  [[600, 600], [628, 628], [550, 662], [533, 638]],
  [[690, 488], [755, 428], [768, 450], [702, 522]],
  [[700, 514], [786, 478], [792, 502], [706, 542]],
  [[705, 534], [792, 540], [786, 562], [705, 564]],
  [[700, 560], [757, 600], [742, 614], [694, 592]],
  [[700, 605], [748, 676], [736, 694], [688, 645]],
  [[733, 692], [748, 678], [778, 612], [764, 604]],
  [[760, 618], [797, 608], [790, 652], [770, 650]],
  [[598, 365], [717, 365], [717, 393], [598, 393]],
  [[603, 335], [622, 335], [622, 367], [603, 367]],
  [[632, 335], [650, 335], [650, 367], [632, 367]],
  [[653, 308], [664, 308], [664, 367], [653, 367]],
  [[668, 335], [686, 335], [686, 367], [668, 367]],
  [[694, 335], [712, 335], [712, 367], [694, 367]],
]

/** A convex piece of relief with sloping edges, `w` wider at its foot. */
function embossed(p: Part, f: Face, pts: XY[], d0: number, d1: number, w: number) {
  const n = pts.length
  const area = pts.reduce((t, a, i) => t + a[0] * pts[(i + 1) % n][1] - a[1] * pts[(i + 1) % n][0], 0)
  const ring = area < 0 ? [...pts].reverse() : pts // counter-clockwise seen from outside
  panel(p, f, ring, d1)
  const out = ring.map((b, i): XY => {
    const a = ring[(i + n - 1) % n], c = ring[(i + 1) % n]
    const e = (q: XY, r: XY): XY => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [(r[1] - q[1]) / l, (q[0] - r[0]) / l] }
    const g = e(a, b), h = e(b, c), k = Math.hypot(g[0] + h[0], g[1] + h[1]) || 1
    return [b[0] + (w * (g[0] + h[0])) / k, b[1] + (w * (g[1] + h[1])) / k]
  })
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    poly(p, [fp(f, ...out[i], d0), fp(f, ...out[j], d0), fp(f, ...ring[j], d1), fp(f, ...ring[i], d1)])
  }
}

export function build(detail: boolean): Mat[] {
  const red = new Part(), dark = new Part(), white = new Part(), tile = new Part(), green = new Part(), win = new Part()
  const D = detail
  const E = faceAt(HX, 0, 1, 0), W = faceAt(-HX, 0, -1, 0), N = faceAt(0, HY, 0, 1), S = faceAt(0, -HY, 0, -1)
  const faces = [E, W, N, S]
  const half = (f: Face) => (f === E || f === W ? HY : HX) // half-width of a shaft face

  // Openings of each face, collected first, then cut into its wall in one go.
  type Cut = { hole: Rows; depth: number; back: Part; side?: Part; rise?: number; bars?: boolean }
  const cuts = new Map<Face, Cut[]>(faces.map((f) => [f, []]))
  const cut = (f: Face, hole: Rows, depth: number, back: Part, o: Partial<Cut> = {}) => cuts.get(f)!.push({ hole, depth, back, ...o })
  const small = D ? 5 : 2

  // --- what is cut into the shaft: field side -------------------------------------
  const pass = archRows(0, 2.12, 0, 1.95, 0.55, D ? 10 : 5)
  for (const f of [W, E]) cut(f, pass, 0.7, win, { side: red })
  for (const s of [-1, 1]) {
    cut(W, s < 0 ? box(-5.27, -3.64, 5.97, 9.27) : box(3.6, 5.2, 5.97, 9.27), 0.1, white)
    cut(W, archRows(s * 2.87, 0.28, 8.1, 9.12, 0.5, small), 0.25, win)
    cut(W, discRows(s * 3.87, 15.28, 0.54, D ? 12 : 8), 0.12, white)
    cut(W, archRows(s * 2.28, 0.27, 19.15, 19.9, 0.5, small), 0.25, win)
    if (D) {
      cut(W, box(s * 2.53 - 0.08, s * 2.53 + 0.08, 14.95, 15.85), 0.3, dark)
      cut(W, box(s * 2.36 - 0.08, s * 2.36 + 0.08, 11.1, 11.9), 0.3, dark)
    }
  }
  for (const u of [-3.9, 0, 3.9]) cut(W, leaf(u, 18.52), 0.1, white)
  cut(W, archRows(0, 0.31, 11.15, 11.95, 0.5, small), 0.3, win)
  cut(W, segRows(0, 0.56, 22.16, 23.82, 0.26, small), 0.35, win, { bars: true })
  // the griffin's niche
  cut(W, archRows(0, 1.52, 12.9, 16.0, 0.616, D ? 9 : 5), 0.16, white)

  // --- city side: two great blind arches, two tall niches ---------------------------
  const UP = { hw: 3.15, z0: 17.1, zs: 22.05, k: 0.794 }, LOW = { hw: 1.62, z0: 6.16, zs: 12.8, k: 0.9 }
  // the great arches are stepped: an outer order first, the inner one cut behind it
  const order = D ? 0.14 : 0
  const great = (a: typeof UP, seg: number, rise: number, depth: number) => {
    const inner = archRows(0, a.hw, a.z0, a.zs, a.k, seg)
    if (!order) return { hole: inner, inner, depth, rise }
    return { hole: archOut(0, a.hw, order, a.z0, a.zs, a.k, seg), inner, depth, rise }
  }
  const up = great(UP, D ? 12 : 6, 0.3, 0.45), low = great(LOW, D ? 9 : 5, 0.28, 0.3)
  for (const s of [-1, 1]) {
    cut(E, archRows(s * 2.55, 0.48, 8.6, 14.85, 1.2, small), 0.28, white, { rise: 0.15 })
    cut(E, leaf(s * 4.08, 18.42), 0.1, white)
  }

  // --- north and south sides, read off Sastre's and Kraft's photos ---------------------
  // a stair runs up inside: its windows sit left of the middle on the north, right of it on the south
  for (const f of [N, S]) {
    const s = f === S ? 1 : -1
    cut(f, segRows(0, 0.58, 22.2, 23.85, 0.25, small), 0.35, win, { bars: true })
    cut(f, archRows(s * 1.4, 0.3, 18.9, 19.75, 0.5, small), 0.25, win)
    cut(f, archRows(s * 1.4, 0.3, 15.0, 15.75, 0.5, small), 0.25, win)
    if (f === S) {
      cut(f, archRows(-2.4, 0.35, 11.2, 12.2, 0.5, small), 0.3, win)
      cut(f, archRows(0.4, 0.24, 8.7, 9.4, 0.5, small), 0.25, win)
    }
    if (D) for (const [u, z] of [[-2 * s, 19.3], [-2 * s, 15.05], f === S ? [-0.3, 11.1] : [-1.15, 11.1], f === S ? [1.75, 11.1] : [1.15, 11.1]])
      cut(f, box(u - 0.08, u + 0.08, z, z + 0.85), 0.3, dark)
  }

  // the three (two on the sides) spouts in the frieze, the rows of putlog holes
  const spouts = (f: Face) => (f === E || f === W ? [-2.75, 0, 2.75] : [-1.75, 1.75])
  if (D) for (const f of faces) {
    const h = half(f)
    for (const u of spouts(f)) cut(f, box(u - 0.23, u + 0.23, 27.62, 28.12), 0.35, dark)
    const taken = [...cuts.get(f)!.map((c) => c.hole), ...(f === E ? [up.hole, low.hole] : [])]
    const clear = (u: number, z: number) => taken.every((r) => {
      const a = Math.min(...r.map((q) => q[0])), b = Math.max(...r.map((q) => q[1]))
      return u + 0.4 < a || u - 0.4 > b || z + 0.45 < r[0][2] || z - 0.25 > r[r.length - 1][2]
    }) && !(f === E && Math.abs(Math.abs(u) - 4.72) < 0.35) && !(f === W && Math.abs(u) < 2.1 && z > 12.5 && z < 18.6)
    const n = f === E || f === W ? 8 : 6
    for (const z of [9.9, 13.6, 21.7, 25.4]) for (let i = 0; i < n; i++) {
      const u = -h + 0.6 + ((2 * h - 1.2) * i) / (n - 1)
      if (clear(u, z)) cut(f, box(u - 0.11, u + 0.11, z, z + 0.2), 0.2, dark)
    }
  }

  // --- the shaft's walls ---------------------------------------------------------------
  for (const f of faces) {
    const h = half(f), list = cuts.get(f)!
    const holes = [...list.map((c) => c.hole), ...(f === E ? [up.hole, low.hole] : [])]
    const over = (a: number, b: number) => holes.filter((r) => r[0][2] < b && r[r.length - 1][2] > a)
    holedWall(red, f, box(-h, h, 0, RED), over(0, RED))
    // the brown brick in bands, so that each band is cut only by its own openings
    const zs = [RED, 14.2, SC - 0.12, 18, 21, 24.6, LEDGE]
    for (let i = 0; i + 1 < zs.length; i++) holedWall(dark, f, box(-h, h, zs[i], zs[i + 1]), over(zs[i], zs[i + 1]))
    for (const c of list) {
      niche(c.side ?? (c.hole[c.hole.length - 1][2] < RED ? red : dark), f, c.hole, 0, -c.depth, c.rise ?? 0)
      band(c.back, f, c.hole, -c.depth)
      if (c.bars) {
        // the big windows' frames
        const [a, b, z] = c.hole[0]
        faceBox(dark, f, -0.05, 0.05, z, c.hole[c.hole.length - 1][2] - 0.02, -c.depth + 0.1, -c.depth)
        if (D) faceBox(dark, f, a, b, z + 0.95, z + 1.05, -c.depth + 0.1, -c.depth)
      }
      if (D && c.back === win && c.hole !== pass) faceBox(dark, f, c.hole[0][0] - 0.08, c.hole[0][1] + 0.08, c.hole[0][2] - 0.12, c.hole[0][2], 0.07, 0)
    }
    // plinth of boulders, string courses
    if (f === E || f === W) for (const s of [-1, 1]) faceBox(dark, f, s < 0 ? -h - 0.07 : 2.12, s < 0 ? -2.12 : h + 0.07, 0, 0.58, 0.07, 0, false)
    else faceBox(dark, f, -h - 0.07, h + 0.07, 0, 0.58, 0.07, 0, false)
    if (f !== E) course(dark, f, -h, h, 10.95, 11.02, 11.08, 0.06, true, true)
    if (f === W) {
      course(dark, f, -h, -1.66, SC - 0.12, SC, SC + 0.16, 0.14, true)
      course(dark, f, 1.66, h, SC - 0.12, SC, SC + 0.16, 0.14, false, true)
    } else course(dark, f, -h, h, SC - 0.12, SC, SC + 0.16, 0.14, true, true)
    // the ledge under the top stage, sloping back to it
    course(dark, f, -h, h, LEDGE - 0.12, LEDGE, LEDGE + 0.42, 0.12, true, true, -SET)
    if (D) {
      // the glazed tracery friezes under both, as a row of little piers
      const piers = (z0: number, z1: number, from: number, skip: (u: number) => boolean) => {
        const n = Math.round((2 * (h - from)) / 0.5)
        for (let i = 0; i <= n; i++) {
          const u = -h + from + ((2 * (h - from)) * i) / n
          if (!skip(u)) faceBox(dark, f, u - 0.09, u + 0.09, z0, z1, 0.08, 0)
        }
        faceBox(dark, f, -h + from - 0.09, h - from + 0.09, z1 - 0.1, z1, 0.1, 0)
      }
      piers(27.5, LEDGE - 0.12, 0.75, (u) => spouts(f).some((q) => Math.abs(u - q) < 0.33))
      if (f === W) for (const s of [-1, 1]) for (let i = 0; i < 7; i++) faceBox(dark, f, s * (2.1 + i * 0.5) - 0.09, s * (2.1 + i * 0.5) + 0.09, 16.25, SC - 0.12, 0.08, 0)
      else piers(16.25, SC - 0.12, 0.3, (u) => f === E && Math.abs(Math.abs(u) - 4.72) < 0.22)
    }
  }
  // passage arches and their glazed screens
  for (const f of [W, E]) {
    archRib(dark, f, 0, 2.12, 0.42, 1.95, 0.55, D ? 10 : 5, 0, 0.06)
    const pl = -0.7
    faceBox(dark, f, -2.1, 2.1, 2.22, 2.34, pl + 0.12, pl)
    for (const u of [-1.3, 1.3]) faceBox(dark, f, u - 0.06, u + 0.06, 0, D ? 3.4 : 2.22, pl + 0.12, pl)
    if (D) faceBox(dark, f, -0.06, 0.06, 0, 2.22, pl + 0.12, pl)
  }

  // --- field side, in relief ---------------------------------------------------------------
  {
    const f = W
    // the glazed moulding steps up round the niche
    for (const s of [-1, 1]) faceBox(dark, f, s * 1.76 - 0.1, s * 1.76 + 0.1, SC - 0.12, 18.36, 0.14, 0)
    faceBox(dark, f, -1.86, 1.86, 18.17, 18.37, 0.15, 0)
    course(dark, f, -1.62, 1.62, 12.66, 12.76, 12.9, 0.12)
    // corbel frieze under the two white panels
    course(red, f, -5.35, 5.35, 5.78, 5.88, 5.96, 0.1)
    if (D) {
      for (let i = 0; i < 22; i++) faceBox(red, f, -5.2 + i * 0.4952 - 0.1, -5.2 + i * 0.4952 + 0.1, 5.52, 5.78, 0.07, 0)
      archRib(dark, f, 0, 1.52, 0.18, 16.0, 0.616, 9, 0, 0.06, 12.9)
      for (const s of [-1, 1]) discRib(dark, f, s * 3.87, 15.28, 0.54, 0.14, 16, 0, 0.06)
      // the griffin under its crown, standing out of the plaster, in a raised border
      const pts = (q: number[][]): XY[] => q.map(([x, y]) => [(420 + x / 3 - 639.7) / 34.9, (718 - y / 3) / 35.2])
      for (const q of GRIFFIN) embossed(white, f, pts(q), -0.16, -0.07, 0.05)
      archRib(white, f, 0, 1.37, 0.14, 16.0, 0.65, 9, -0.16, -0.1, 12.9)
    }
  }

  // --- city side, in relief -------------------------------------------------------------------
  {
    const f = E, n = D ? 8 : 4
    for (const g of [up, low]) {
      const p = dark, d = order ? 0.16 : 0
      if (order) {
        niche(p, f, g.hole, 0, -d)
        holedWall(p, f, g.hole, [g.inner], -d)
      }
      niche(p, f, g.inner, -d, -d - g.depth, g.rise)
      if (g === up) band(white, f, g.inner, -d - g.depth)
    }
    if (D) {
      archRib(dark, f, 0, UP.hw + order, 0.4, UP.zs, UP.k, 12, 0, 0.05)
      archRib(dark, f, 0, LOW.hw + order, 0.2, LOW.zs, LOW.k, 9, 0, 0.05)
    }
    // upper arch: piers, three lancets and the great roundel as brick ribs on the white field
    const b = -(order ? 0.16 : 0) - 0.45, r = b + 0.2
    for (const s of [-1, 1]) {
      bandSlab(dark, f, [[s * 1.1 - 0.25, s * 1.1 + 0.25, UP.z0 + 0.1], [s * 1.1 - 0.25, s * 1.1 + 0.25, 21.6]], b, r)
      if (D) archRib(dark, f, s * 2.24, 0.87, 0.12, 22.1, 0.9, n, b, r)
      else archRing(dark, f, s * 2.24, 0.87, 0.99, 22.1, 22.1, 0.9, n, b + 0.07)
      // the two windows
      const w = archRows(s * 2.24, 0.2, 18.95, 19.8, 0.5, small)
      band(win, f, w, b + 0.06)
      if (D) archRib(white, f, s * 2.24, 0.2, 0.08, 19.8, 0.5, 4, b, b + 0.12, 18.95)
    }
    if (D) {
      archRib(dark, f, 0, 0.84, 0.12, 21.6, 0.5, n, b, r)
      discRib(dark, f, 0, 24.46, 1.92, 0.13, 28, b, r)
    } else {
      archRing(dark, f, 0, 0.84, 0.96, 21.6, 21.6, 0.5, n, b + 0.07)
      for (let i = 0; i < 16; i++) {
        const P = (q: number, k: number): XY => [q * Math.cos((Math.PI * k) / 8), 24.46 + q * Math.sin((Math.PI * k) / 8)]
        panel(dark, f, [P(1.92, i), P(2.06, i), P(2.06, i + 1), P(1.92, i + 1)], b + 0.07)
      }
    }
    // lower arch: a brick field with two white lancets and a roundel sunk into it
    const c = -(order ? 0.16 : 0) - 0.3, e = c - 0.16
    const lan = [-0.75, 0.75].map((u) => archRows(u, 0.58, LOW.z0 + 0.28, 13.0, 0.85, D ? 6 : 4)), ro = discRows(0, 14.72, 0.66, D ? 12 : 8)
    holedWall(dark, f, low.inner, [...lan, ro], c)
    for (const q of [...lan, ro]) {
      niche(dark, f, q, c, e)
      band(white, f, q, e)
    }
    for (const s of [-1, 1]) {
      const u = s * 0.75
      band(win, f, box(u - 0.2, u + 0.2, 11.45, 12.7), e + 0.06)
      for (const d of [-0.28, 0.28]) band(win, f, box(u + d - 0.17, u + d + 0.17, 6.75, 7.75), e + 0.06)
      // tall niches: a window between two plastered panels
      const v = s * 2.55, g = -0.28
      band(win, f, archRows(v, 0.42, 10.62, 13.1, 0.5, small), g + 0.06)
      faceBox(dark, f, v - 0.48, v + 0.48, 10.4, 10.62, g + 0.2, g)
      if (D) {
        archRib(dark, f, v, 0.42, 0.06, 13.1, 0.5, 5, g, g + 0.12, 10.62)
        faceBox(dark, f, v - 0.05, v + 0.05, 10.62, 13.4, g + 0.12, g)
        faceBox(dark, f, v - 0.42, v + 0.42, 12.0, 12.1, g + 0.12, g)
        course(dark, f, v - 0.6, v + 0.6, 8.3, 8.42, 8.58, 0.12)
      }
    }
    // the glazed sill under the lower arch
    course(dark, f, -1.8, 1.8, 5.8, 5.92, 6.15, 0.2)
    if (D) {
      for (let i = 0; i < 7; i++) faceBox(dark, f, -1.5 + i * 0.5 - 0.09, -1.5 + i * 0.5 + 0.09, 5.5, 5.8, 0.1, 0)
      for (const s of [-1, 1]) {
        course(dark, f, s < 0 ? -4.3 : 2.05, s < 0 ? -2.05 : 4.3, 6.2, 6.28, 6.34, 0.07)
        // the painted shutters' red foot
        raised(tile, f, [[s * 4.08 - 0.42, 18.42], [s * 4.08 + 0.42, 18.42], [s * 4.08 + 0.5, 18.7], [s * 4.08 - 0.46, 18.6]], -0.1, -0.03)
      }
    }
    // green rainwater pipes from the ledge to the street
    for (const s of [-1, 1]) {
      faceBox(green, f, s * 4.72 - 0.09, s * 4.72 + 0.09, 0.25, 28.0, 0.24, 0)
      bandSlab(green, f, [[s * 4.72 - 0.12, s * 4.72 + 0.12, 27.95], [s * 4.72 - 0.24, s * 4.72 + 0.24, 28.2], [s * 4.72 - 0.24, s * 4.72 + 0.24, 28.62]], -0.2, 0.36, true)
    }
  }

  // --- the top stage: four stepped gables between corner parapets ------------------------------
  const TX = HX - SET, TY = HY - SET
  const tops: Face[] = [faceAt(TX, 0, 1, 0), faceAt(-TX, 0, -1, 0), faceAt(0, TY, 0, 1), faceAt(0, -TY, 0, -1)]
  tops.forEach((f, ix) => {
    const long = ix < 2, H = long ? TY : TX
    const gw = long ? 3.82 : 3.2, tw = long ? 2.11 : 1.62
    const rows: Rows = [[-H, H, 28.6], [-H, H, CS], [-gw, gw, CS], [-gw, gw, GSH], [-tw, tw, GSH], [-tw, tw, GT]]
    const holes: Rows[] = [], B = 28.76
    const sunk = (hole: Rows, depth: number, side = dark) => {
      holes.push(hole)
      niche(side, f, hole, 0, -depth)
      band(white, f, hole, -depth)
    }
    if (long) {
      // four pointed niches, each with a pair of lancets, the middle ones taller
      ;[-2.64, -0.88, 0.88, 2.64].forEach((u, i) => {
        const zs = i === 1 || i === 2 ? 32.0 : 31.57, k = 0.85, hw = 0.67, seg = D ? 6 : 3
        const inner = archRows(u, hw, B, zs, k, seg), b = D ? -0.3 : -0.2
        if (D) {
          const outer = archOut(u, hw, 0.1, B, zs, k, seg)
          holes.push(outer)
          niche(dark, f, outer, 0, -0.12)
          holedWall(dark, f, outer, [inner], -0.12)
          niche(dark, f, inner, -0.12, b)
        } else {
          holes.push(inner)
          niche(dark, f, inner, 0, b)
        }
        band(white, f, inner, b)
        const ls = zs - 0.33
        bandSlab(dark, f, box(u - 0.08, u + 0.08, B, ls + 0.12), b, b + 0.15)
        for (const s of [-1, 1]) {
          if (D) archRib(dark, f, u + s * 0.33, 0.25, 0.1, ls, 0.8, 5, b, b + 0.15)
          else archRing(dark, f, u + s * 0.33, 0.25, 0.36, ls, ls, 0.8, 2, b + 0.07)
        }
        // the loading door: field side in the second niche, city side in the third
        if (ix === 0 ? i === 2 : i === 1) {
          const v = u + (ix === 0 ? -0.33 : 0.33)
          band(win, f, archRows(v, 0.25, 29.2, 30.4, 0.5, 4), b + 0.07)
          faceBox(dark, f, v - 0.25, v + 0.25, 29.05, 29.2, b + 0.13, b)
        }
      })
      for (const s of [-1, 1]) for (const d of [3.96, 4.58]) sunk(archRows(s * d, 0.24, B, 29.47, 0.8, small), 0.15)
      sunk(discRows(0, 34.86, 1.58, D ? 16 : 10), 0.2)
      if (D) discRib(dark, f, 0, 34.86, 1.58, 0.15, 28, 0, 0.06)
    } else {
      // three tall lancets under a roundel, a pair under a small roundel either side, one in each corner
      for (const u of [-0.81, 0, 0.81]) sunk(archRows(u, 0.3, B, 33.8, 0.8, small), 0.2)
      const v = ix === 3 ? -0.81 : 0
      band(win, f, archRows(v, 0.28, 29.55, 30.6, 0.5, 4), -0.13)
      faceBox(dark, f, v - 0.3, v + 0.3, 29.38, 29.55, -0.07, -0.2)
      sunk(discRows(0, 35.6, 1.07, D ? 14 : 10), 0.2)
      if (D) discRib(dark, f, 0, 35.6, 1.07, 0.13, 24, 0, 0.06)
      for (const s of [-1, 1]) {
        for (const d of [1.97, 2.6]) sunk(archRows(s * d, 0.23, B, 31.8, 0.8, small), 0.18)
        sunk(discRows(s * 2.28, 32.95, 0.54, D ? 12 : 8), 0.18)
        if (D) discRib(dark, f, s * 2.28, 32.95, 0.54, 0.1, 16, 0, 0.06)
        sunk(archRows(s * 3.6, 0.23, B, 29.6, 0.8, small), 0.15)
      }
    }
    holedWall(dark, f, rows, holes)
    rim(dark, f, rows.slice(1), -TH, 0)
    backBand(dark, f, [[-H, H, 30.2], ...rows.slice(1)], -TH)
    // copings of tile on every step
    const cope = (u0: number, u1: number, z: number) => {
      closedBox(dark, f, u0, u1, z - 0.04, z + 0.1, 0.09, -TH - 0.07)
      if (!D) return
      const n = Math.max(2, Math.round((u1 - u0) / 0.4))
      for (let i = 0; i < n; i++) {
        const u = u0 + ((u1 - u0) * (i + 0.5)) / n
        closedBox(dark, f, u - 0.1, u + 0.1, z + 0.1, z + 0.22, 0.09, -TH - 0.07)
        faceBox(dark, f, u - 0.07, u + 0.07, z - 0.2, z - 0.04, 0.07, 0)
      }
    }
    cope(-tw - 0.08, tw + 0.08, GT)
    for (const s of [-1, 1]) {
      cope(s < 0 ? -gw - 0.08 : tw, s < 0 ? -tw : gw + 0.08, GSH)
      cope(s < 0 ? -H - 0.08 : gw, s < 0 ? -gw : H + 0.08, CS)
    }
  })
  if (D) {
    // wrought dragons leaning out from the ledge's corners
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const f = faceAt(sx * HX, sy * HY, sx * Math.SQRT1_2, sy * Math.SQRT1_2)
      faceBox(dark, f, -0.06, 0.06, LEDGE - 0.02, LEDGE + 0.1, 0.8, -0.1)
      closedBox(dark, f, -0.07, 0.07, LEDGE + 0.1, LEDGE + 0.32, 0.82, 0.5)
    }
  }

  // --- roofs: two crossing saddles behind the gables, flat gutters in the corners ------------------
  {
    const X0 = 3.25, Y0 = 3.86, X1 = TX - TH + 0.1, Y1 = TY - TH + 0.1
    const C: V3 = [0, 0, RIDGE]
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const V: V3 = [sx * X0, sy * Y0, EAVES]
      const up: V3 = [0, 0, 1]
      const face = (pts: V3[], nx: number, ny: number, k: number) => {
        const l = Math.hypot(1, k)
        poly(tile, pts, [(nx * k) / l, (ny * k) / l, 1 / l])
      }
      face([C, V, [sx * X0, sy * Y1, EAVES], [0, sy * Y1, RIDGE]], sx, 0, (RIDGE - EAVES) / X0)
      face([C, [sx * X1, 0, RIDGE], [sx * X1, sy * Y0, EAVES], V], 0, sy, (RIDGE - EAVES) / Y0)
      poly(tile, [V, [sx * X1, sy * Y0, EAVES], [sx * X1, sy * Y1, EAVES], [sx * X0, sy * Y1, EAVES]], up)
    }
    if (D) {
      prism(tile, rect(-0.12, 0.12, -Y1, Y1), RIDGE - 0.12, RIDGE + 0.1, true, true)
      prism(tile, rect(-X1, X1, -0.12, 0.12), RIDGE - 0.12, RIDGE + 0.1, true, true)
    }
  }

  // --- the spire ----------------------------------------------------------------------------------
  prism(green, octagon(0, 0, 1.15), DRUM0, DRUM1, false)
  prism(green, octagon(0, 0, 1.42), DRUM1, DRUM1 + 0.16, false, true)
  if (D) {
    prism(green, octagon(0, 0, 1.24), DRUM1 - 0.18, DRUM1, false, true)
    // the drum's corner seams
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (Math.PI * i) / 4, R = 1.15 / Math.cos(Math.PI / 8)
      const f = faceAt(R * Math.cos(a) * 0.97, R * Math.sin(a) * 0.97, Math.cos(a), Math.sin(a))
      faceBox(green, f, -0.05, 0.05, DRUM0, DRUM1 - 0.1, 0.1, 0)
    }
  }
  {
    const rings: V3[][] = [at(octagon(0, 0, 1.42), DRUM1 + 0.16)]
    if (D) rings.push(at(octagon(0, 0, 1.2), DRUM1 + 0.6))
    rings.push(at(octagon(0, 0, 1.0), DRUM1 + 1.3), at(octagon(0, 0, 0.76), DRUM1 + 3.5))
    if (D) rings.push(at(octagon(0, 0, 0.48), DRUM1 + 6.6))
    rings.push(at(octagon(0, 0, 0.1), TIP - 0.5))
    loft(green, rings)
    poly(green, at(octagon(0, 0, 0.1), TIP - 0.5), [0, 0, 1])
    prism(green, octagon(0, 0, 0.05), TIP - 0.5, TIP + 3.7, true)
    ball(green, 0, 0, TIP + 0.7, D ? 0.32 : 0.36, D ? 12 : 6)
    if (D) {
      prism(green, octagon(0, 0, 0.16), TIP - 0.6, TIP - 0.45, true, true)
      // the weather vane: a griffin striding, a thin closed plate
      const v = faceAt(0, 0, 0, -1), z = TIP + 2.3
      const plate = (pts: XY[]) => {
        raised(green, v, pts, -0.03, 0.03)
        raised(green, faceAt(0, 0, 0, 1), pts.map(([a, b]) => [-a, b]), -0.03, 0.03)
      }
      plate([[-0.3, z + 0.1], [0.35, z + 0.15], [0.4, z + 0.42], [-0.2, z + 0.45]]) // body
      plate([[0.3, z + 0.35], [0.5, z + 0.3], [0.72, z + 0.6], [0.5, z + 0.78]]) // neck and beak
      plate([[-0.1, z + 0.4], [0.2, z + 0.4], [-0.15, z + 0.95], [-0.35, z + 0.8]]) // wing
      plate([[-0.28, z + 0.25], [-0.22, z + 0.42], [-0.7, z + 0.55], [-0.75, z + 0.4]]) // tail
      plate([[0.22, z - 0.2], [0.36, z - 0.2], [0.36, z + 0.2], [0.16, z + 0.2]])
      plate([[-0.34, z - 0.2], [-0.2, z - 0.2], [-0.1, z + 0.2], [-0.3, z + 0.2]])
    }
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
