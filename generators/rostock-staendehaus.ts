/**
 * Ständehaus, Rostock: original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-staendehaus.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-staendehaus.glb, the low model;
 * - models/rostock-staendehaus.detail.glb, drawn from zoom 17: windows per
 *   light and storey, the attic arcades, the glazed string courses, the
 *   pinnacles between the front gables and round the towers, the gablets
 *   round the spires' necks, the vanes, the statues with heads and cloaks.
 *
 * Map frame: x east, y north, z up, metres. Bearing -1.3 (the outline's
 * walls run 358.7 / 88.7 degrees). Anchor = the OSM outline's centroid,
 * lng 12.140184, lat 54.086759. The main front faces south onto
 * Wallstraße; the Steintor stands 45 m to the east.
 *
 * One building: the house of the Mecklenburg estates (Landstände), 1889-93
 * by Gotthilf Ludwig Möckel, neo-Gothic in red brick with glazed dark
 * brick bands; today the Oberlandesgericht. A four-winged block round a
 * court that is now covered by a flat roof with a hipped skylight.
 *
 * Identity, in order: the symmetric south front with two square towers
 * carrying tall slate spires (lucarnes at their foot); between them the
 * centre of five bays with five pointed relief gables (dark glazed
 * copings), four green bronze statues on corbels between them, the arms
 * roundel in the middle gable, a round-arched arcade on the ground floor
 * and grouped round-arched windows above a coloured terracotta frieze;
 * the big steep slate hipped roof over the centre with its rose-window
 * lucarne; the lower outer blocks with pinnacled wall gables on their side
 * faces; the long side wings with paired windows (round-arched below,
 * pointed above, under dark glazed arch rings), a pale terracotta frieze
 * and rows of small slate dormers on steep roofs.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): outline way/34479532
 *    (Ständehaus, building=yes, height 30.5 m, roof hipped, roof colour
 *    #30323D, 5 levels, wikidata Q120648264) and the building:parts
 *    205854509, 205854510, 205854524, 205854525, 205854530, 205854536,
 *    205854540, 205854543, 205854544, 205854549, 205854550, 205854551
 *    inside it. Outline about 40.9 m east-west by 37.6 m north-south.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Ground flat within
 *    0.3 m (Mapterhorn too), street 0.7 m over the box's lowest cell.
 *    Read above that street: the wings' eaves 19.0 and one ring of steep
 *    roofs round the court, ridges 24.1 about 3.5 m in from the outer walls
 *    (55-60 degree slopes), the court side falling to a flat roof at 19.3
 *    about 6 m in, with a raised skylight to 21.6; the centre roof's ridge
 *    29.0 (DOM 29.1, the Pogge photo 28.7) about 6.8 m behind its front,
 *    from about x -6 to +5; the west risalit's gable roof to about 24; the towers' cells 29 (a 1 m cell misses a
 *    needle) at x -11.5 and +9.5, so the front's axis sits about 0.6 m
 *    west of the outline's centroid.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): plan, the covered court
 *    and its glass skylight (x -9..9, y -2.5..8), the centre's hipped
 *    roof, seven dormers on the north slope, slate roofs throughout.
 *  - Photos:
 *    Dietmar Rabich, "Rostock, Ständehaus -- 2024 -- 5348-51.jpg",
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_St%C3%A4ndehaus_--_2024_--_5348-51.jpg
 *      (the south front and west block from the south-west);
 *    Dietmar Rabich, "... -- 5353.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_St%C3%A4ndehaus_--_2024_--_5353.jpg
 *      (the centre's ground and first floors frontal: arcade, portal,
 *      frieze, window groups);
 *    Dietmar Rabich, "... -- 5355.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_St%C3%A4ndehaus_--_2024_--_5355.jpg
 *      (the gables, statues and arms roundel);
 *    Dietmar Rabich, "... -- 5356.jpg" and "... -- 5358.jpg", CC BY-SA 4.0
 *      (brick and glazed bands close up; the statues and the east spire
 *      from below);
 *    Martin Kraft, "MJK 84104 Ständehaus und Steintor Rostock.jpg",
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:MJK_84104_St%C3%A4ndehaus_und_Steintor_Rostock.jpg
 *      (south and east sides from the south-east);
 *    Bahnfrend, "Ständehaus Steintor Rostock, 2019 (01)" to "(03).jpg",
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:St%C3%A4ndehaus_Steintor_Rostock,_2019_(02).jpg
 *      (south and east sides, sunlit: brick and slate colours, the east
 *      wing's windows and dormers);
 *    Schiwago, "Rostock Steintor und Staendehaus.jpg", CC BY 2.5,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Steintor_und_Staendehaus.jpg;
 *    Ludwig Brunow (photographer of the original print), "Rostock Ständehaus
 *      Denkmal Paul Pogge.JPG", public domain,
 *      https://commons.wikimedia.org/wiki/File:Rostock_St%C3%A4ndehaus_Denkmal_Paul_Pogge.JPG
 *      (the whole south front frontal, about 1900: every height of the
 *      front was scaled from it, 22 px per metre, checked on the DOM's
 *      centre ridge);
 *    Darkone, "Rostock Ständehaus Front Figuren.jpg", CC BY-SA 2.5
 *      (statues and gables close up);
 *    Hansa Luftbild, "Rostock Wallstraße 1931.jpg", CC BY-SA 4.0 (the
 *      roofs from the air).
 *  - Published: de.wikipedia.org/wiki/Ständehaus_(Rostock): built 1889-93
 *    by G. L. Möckel; statues of four Mecklenburg rulers on the front.
 *
 * Measured (front photo, 22 px/m; DOM): towers 4.6 m square, centres
 *   x -11.25 and +10.05, cornice 20.9, spire neck 27.3, tip 34.3; centre
 *   wall to 20.7, gables' bases 14.6 and apexes 19.7; statues 14.4-16.7;
 *   arcade crowns 7.4, frieze 7.9-8.6; outer blocks' eaves 19.0.
 * Estimated: the window rows of the side wings (from the east wing in
 *   perspective photos; 3.0 m bays); the north side (no photo: drawn like
 *   the east wing, dormers from the orthophoto); the side gables'
 *   heights; the lucarne sizes.
 * Left out: the bronze lamp standards, the railings and planting before
 *   the front, the gargoyles, the colours of the arms (six materials:
 *   drawn in the dark glazed colour), the frieze's ornament (a plain pale
 *   terracotta band), the Pogge monument. The skylight is drawn in the
 *   window colour (no glass material, to keep six).
 * Doubts: the OSM outline puts the front's projection 1.5 m further east
 *   than the photos' symmetry; the towers follow the DOM and the photos.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  type Face, type Mat, type Rows, type XY,
  archRows, at, backBand, ball, band, bandSlab, faceAt, faceBox, fp, loft, octagon, panel, poly, prism, rect, symRows, writeModel,
} from './rostock-steintor'

const AX = -0.6 // the south front's axis
const EAVE = 19.0 // side wings and outer blocks
const RIDGE = 24.1
const CTOP = 20.7 // the centre's wall top
const CRIDGE = 29.0
const YF = -18.9 // the centre's front
const TW = 2.3 // half a tower
const TX = [AX - 10.65, AX + 10.65] // tower centres
const TF = -19.3 // the towers' fronts
const TTOP = 20.9, NECK = 27.3, TIP = 34.3
const CX0 = TX[0] + TW, CX1 = TX[1] - TW // the centre between the towers
const BW = (CX1 - CX0) / 5

// the side wings' walls
const WX = -19.9, EX = 20.3, NY = 18.2, SWY = -17.4, SEY = -16.6
// the ring of steep roofs round the court: its outer line, the ridge's and the inner eave's insets
const SY = -17.1, RIN = 3.5, CIN = 6.0, FLAT = 19.3

/** A bandSlab closed at its back too: a roof or dormer whose back end shows above the slope behind it. */
function roofSlab(p: Part, f: Face, rows: Rows, d0: number, d1: number) {
  bandSlab(p, f, rows, d0, d1)
  backBand(p, f, rows, d0)
}

export function build(detail: boolean): Mat[] {
  const brick = new Part(), slate = new Part(), dark = new Part(), win = new Part(), green = new Part(), stone = new Part()
  const seg = detail ? 8 : 4

  // ---- massing --------------------------------------------------------------
  prism(brick, rect(WX, EX, SEY, NY), 0, EAVE)
  prism(brick, rect(WX, -13.0, SWY, SEY + 0.01), 0, EAVE)
  prism(brick, rect(-20.5, WX + 0.01, -12.6, -7.2), 0, EAVE)
  prism(brick, rect(CX0, CX1, YF, SEY + 0.01), 0, CTOP)
  // towers
  for (const tx of TX) prism(brick, rect(tx - TW, tx + TW, TF, -15.5), 0, TTOP)

  // ---- roofs ------------------------------------------------------------------
  // the four wings under one ring of steep roofs (DOM: ridges 3.5 m in from the
  // outer walls, slopes of 55-60 degrees, the court side falling to a flat roof)
  {
    const ov = 0.35
    const r0 = at(rect(WX - ov, EX + ov, SY - ov, NY + ov), EAVE - 0.3)
    loft(slate, [r0, at(rect(WX + RIN, EX - RIN, SY + RIN, NY - RIN), RIDGE), at(rect(WX + CIN, EX - CIN, SY + CIN, NY - CIN), FLAT)])
    const w = at(rect(WX, EX, SY, NY), EAVE - 0.3)
    for (let i = 0; i < 4; i++) poly(dark, [r0[(i + 1) % 4], r0[i], w[i], w[(i + 1) % 4]], [0, 0, -1])
    // the covered court: a flat roof and the skylight
    poly(slate, at(rect(WX + CIN, EX - CIN, SY + CIN, NY - CIN), FLAT), [0, 0, 1])
    prism(dark, rect(-7.6, 6.6, -3.6, 7.1), FLAT, FLAT + 0.35)
    loft(win, [at(rect(-7.5, 6.5, -3.5, 7), FLAT + 0.35), at([[-2.25, 1.75], [1.25, 1.75], [1.25, 1.75], [-2.25, 1.75]], 21.6)])
  }
  // the west risalit's gabled roof
  {
    const f = faceAt(-20.5, 0, -1, 0), uc = 9.9
    bandSlab(brick, f, symRows(uc, [[2.7, EAVE - 0.4], [0.02, 23.7]]), -0.4, 0)
    bandSlab(dark, f, symRows(uc, [[2.95, EAVE - 0.2], [0.02, 24.05]]), -0.35, -0.03)
    roofSlab(slate, f, symRows(uc, [[3.0, EAVE - 0.3], [0.02, 24.0]]), -5.0, -0.35)
    band(win, f, archRows(uc, 0.5, 19.6, 21.6, 1, seg), 0.03)
    for (const [pu, z0, z1] of [[uc - 2.7, EAVE - 0.6, 22.0], [uc + 2.7, EAVE - 0.6, 22.0], [uc, 23.2, 26.0]] as [number, number, number][]) {
      const c = fp(f, pu, 0, 0.1)
      prism(brick, octagon(c[0], c[1], 0.26), z0, z1 - 1.2, false)
      loft(slate, [at(octagon(c[0], c[1], 0.3), z1 - 1.2), at(octagon(c[0], c[1], 0.02), z1)])
    }
  }
  // the centre's tall roof between the towers
  {
    const x0 = CX0 - 0.1, x1 = CX1 + 0.1, y0 = YF - 0.3, y1 = -5.5, ym = (y0 + y1) / 2
    const r0 = at(rect(x0, x1, y0, y1), CTOP - 0.2)
    loft(slate, [r0, at([[x0 + 2.4, ym], [x1 - 2.4, ym], [x1 - 2.4, ym], [x0 + 2.4, ym]], CRIDGE)])
    prism(brick, rect(CX0, CX1, -11.0, -5.5), FLAT - 0.2, CTOP - 0.2)
  }

  // small slate dormers on the wings' outer slopes
  const slope = (RIDGE - EAVE + 0.3) / (RIN + 0.35)
  const dormer = (f: Face, u: number, a = 0.9, w = 0.75, h = 1.1) => {
    const zb = EAVE + a * slope - 0.15
    bandSlab(slate, f, symRows(u, [[w, zb], [w, zb + h], [0.02, zb + h + w * 0.95]]), -a - 2.2, -a)
    panel(win, f, [[u - w * 0.5, zb + 0.15], [u + w * 0.5, zb + 0.15], [u + w * 0.5, zb + h - 0.05], [u - w * 0.5, zb + h - 0.05]], -a + 0.03)
  }
  const N = faceAt(0, NY, 0, 1), E = faceAt(EX, 0, 1, 0), W = faceAt(WX, 0, -1, 0)
  for (let i = 0; i < 7; i++) dormer(N, -(-15 + i * 5) - 0.5)
  dormer(faceAt(0, SWY, 0, -1), (WX - 11.1) / 2)
  dormer(faceAt(0, SEY, 0, -1), (11.5 + EX) / 2)
  for (const y of [-7.5, -3, 1.5, 6, 10.5, 15]) dormer(E, y)
  for (const y of [-3, 1.5, 6, 10.5, 15]) dormer(W, -y)

  // ---- side wings' facades ----------------------------------------------------
  const pane = (f: Face, rows: Rows, off = 0.04) => band(win, f, rows, off)
  /** A dark glazed arch ring round a window head, as a slab behind it. */
  const ring = (f: Face, rows: Rows, w: number) => band(dark, f, rows.map(([l, r, z], i) => [l - w, r + w, i === 0 ? z : z + (i === rows.length - 1 ? w : 0)] as [number, number, number]), 0.02)
  const bay = (f: Face, u: number, opts: { top?: boolean } = {}) => {
    const s1 = detail ? seg : 3
    // ground: a pair of round-arched lights under a dark ring
    ring(f, archRows(u, 0.95, 3.3, 5.9, 0.5, s1), 0.2)
    for (const k of [-1, 1]) pane(f, archRows(u + k * 0.45, 0.3, 3.3, 5.6, 0.5, detail ? 4 : 2))
    // first: a tall pointed pair under one pointed arch
    ring(f, archRows(u, 0.9, 7.3, 9.9, 1, s1), 0.22)
    pane(f, archRows(u, 0.9, 7.3, 9.9, 1, s1))
    faceBox(brick, f, u - 0.09, u + 0.09, 7.3, 10.3, 0.08, 0) // the mullion
    // second: a pointed pair
    if (detail) for (const k of [-1, 1]) ring(f, archRows(u + k * 0.48, 0.33, 12.3, 14.2, 1, 4), 0.14)
    else faceBox(dark, f, u - 0.95, u + 0.95, 12.1, 14.75, 0.02, 0, false)
    for (const k of [-1, 1]) pane(f, archRows(u + k * 0.48, 0.33, 12.3, 14.2, 1, detail ? 4 : 2))
    // third: the eaves' arcade of small lights
    if (opts.top !== false) {
      if (detail) for (const k of [-1, 1]) pane(f, archRows(u + k * 0.42, 0.25, 16.2, 17.3, 0.5, 4))
      else pane(f, [[u - 0.7, u + 0.7, 16.2], [u - 0.7, u + 0.7, 17.2]])
    }
    if (detail) for (const [hw, z0] of [[0.95, 3.3], [0.9, 7.3], [0.81, 12.3]] as const) faceBox(dark, f, u - hw - 0.15, u + hw + 0.15, z0 - 0.18, z0, 0.12, 0)
  }
  const courses = (f: Face, u0: number, u1: number) => {
    faceBox(dark, f, u0, u1, 0, 1.3, 0.08, 0, false) // the glazed plinth
    faceBox(dark, f, u0 - 0.1, u1 + 0.1, 18.3, EAVE - 0.05, 0.3, 0) // the eaves' corbel table
    faceBox(stone, f, u0, u1, 6.4, 7.0, 0.1, 0, false) // the terracotta frieze
    faceBox(dark, f, u0, u1, 11.6, 11.85, 0.1, 0, false)
    if (detail) for (const z of [15.6, 2.6]) faceBox(dark, f, u0, u1, z, z + 0.22, 0.1, 0)
  }
  const bays = (f: Face, u0: number, u1: number, skip: (u: number) => boolean = () => false) => {
    const n = Math.floor((u1 - u0) / 3.0)
    const s = (u1 - u0) / n
    for (let i = 0; i < n; i++) {
      const u = u0 + (i + 0.5) * s
      if (!skip(u)) bay(f, u)
    }
    courses(f, u0, u1)
  }
  bays(E, SEY + 0.3, NY - 0.3)
  bays(N, -EX + 0.3, -WX - 0.3)
  bays(W, -NY + 0.3, -SWY - 0.3, (u) => u > 7.2 && u < 12.6)
  // the west risalit
  {
    const f = faceAt(-20.5, 0, -1, 0)
    for (const u of [8.6, 11.2]) bay(f, u)
    courses(f, 7.2, 12.6)
  }

  // ---- outer blocks' south faces --------------------------------------------------
  const outer = (y: number, u0: number, u1: number) => {
    const f = faceAt(0, y, 0, -1), uc = (u0 + u1) / 2
    for (const s of [-1, 1]) pane(f, archRows(uc + s * 1.3, 0.55, 3.3, 5.9, 0.5, seg))
    pane(f, archRows(uc, 1.0, 7.3, 10.6, 1, seg))
    const n = detail ? 5 : 3, sp = detail ? 0.85 : 1.3, hw = detail ? 0.3 : 0.45
    for (let i = 0; i < n; i++) pane(f, archRows(uc + (i - (n - 1) / 2) * sp, hw, 13.4, 15.9 - hw, 0.5, seg))
    courses(f, u0, u1)
    if (detail) {
      faceBox(brick, f, uc - 0.08, uc + 0.08, 7.3, 11.4, 0.1, 0)
      faceBox(brick, f, uc - 1.0, uc + 1.0, 9.2, 9.35, 0.1, 0)
    }
  }
  outer(SWY, WX, TX[0] - TW)
  outer(SEY, TX[1] + TW, EX)

  // ---- the pinnacled wall gables on the side faces, by the front corners -------
  for (const [f, u0] of [[faceAt(EX, 0, 1, 0), SEY + 0.6], [faceAt(WX, 0, -1, 0), -SWY - 5.2]] as [Face, number][]) {
    const u1 = u0 + 4.6, uc = (u0 + u1) / 2
    roofSlab(brick, f, [[u0, u1, EAVE - 1.0], [u0, u1, 23.3], [uc - 0.02, uc + 0.02, 27.6]], -0.6, 0.35) // closed: its back stands above the roof
    roofSlab(dark, f, symRows(uc, [[2.5, 23.1], [0.02, 27.85]]), -0.5, 0.25)
    roofSlab(slate, f, symRows(uc, [[2.2, 20.0], [2.2, 23.0], [0.02, 27.1]]), -4.5, -0.55) // its saddle roof
    for (const k of [-1, 1]) band(win, f, archRows(uc + k * 0.6, 0.38, 19.6, 22.0, 1, seg), 0.38)
    const rose: V3[] = []
    for (let k = 0; k < 8; k++) rose.push(fp(f, uc + 0.5 * Math.cos((Math.PI * k) / 4), 24.3 + 0.5 * Math.sin((Math.PI * k) / 4), 0.38))
    poly(win, rose, f.n)
    // pinnacles at its edges and its apex
    for (const [pu, z1, r] of [[u0, 27.4, 0.36], [u1, 27.4, 0.36], [uc, 30.0, 0.3]] as [number, number, number][]) {
      const c = fp(f, pu, 0, pu === uc ? 0.0 : 0.05)
      prism(brick, octagon(c[0], c[1], r), pu === uc ? 26.3 : EAVE - 1.0, z1 - 1.5, false)
      loft(slate, [at(octagon(c[0], c[1], r + 0.05), z1 - 1.5), at(octagon(c[0], c[1], 0.02), z1)])
    }
    if (detail) {
      for (const s of [-1, 1]) band(win, f, archRows(uc + s * 1.2, 0.22, 23.6, 24.6, 1, 4), 0.38)
      for (const pu of [u0 + 1.1, u1 - 1.1]) {
        const c = fp(f, pu, 0, 0.1)
        loft(slate, [at(octagon(c[0], c[1], 0.18), 24.4), at(octagon(c[0], c[1], 0.02), 25.6)])
      }
    }
  }

  // ---- the towers --------------------------------------------------------------
  for (const tx of TX) {
    const f = faceAt(0, TF, 0, -1)
    pane(f, archRows(tx, 0.6, 3.3, 5.9, 0.5, seg))
    pane(f, archRows(tx, 0.85, 7.3, 10.6, 1, seg))
    for (const s of [-1, 1]) pane(f, archRows(tx + s * 0.55, 0.35, 13.2, 15.35, 0.5, seg))
    faceBox(dark, f, tx - TW, tx + TW, 0, 1.3, 0.08, 0, false)
    for (let i = -1; i <= 1; i++) pane(f, archRows(tx + i * 1.05, 0.32, 16.0, 17.0, 0.5, detail ? 4 : 2))
    for (let i = 0; i < 4; i++) pane(f, archRows(tx - 1.35 + i * 0.9, 0.28, 18.3, 19.2, 0.5, detail ? 4 : 2))
    // its west or east face above the outer block's eave
    {
      const sx = tx < 0 ? -1 : 1, sf = faceAt(tx + sx * TW, 0, sx, 0), yc0 = (TF - 15.5) / 2
      for (let i = -1; i <= 1; i++) pane(sf, archRows(yc0 * sx + i * 0.9, 0.28, 18.3, 19.2, 0.5, detail ? 4 : 2))
      faceBox(dark, sf, yc0 * sx - TW, yc0 * sx + TW, 19.6, 19.9, 0.2, 0)
    }
    // the cornice: corbel table and parapet
    prism(dark, rect(tx - TW - 0.2, tx + TW + 0.2, TF - 0.2, -15.3), 19.6, 19.9, true, true)
    prism(brick, rect(tx - TW - 0.25, tx + TW + 0.25, TF - 0.25, -15.25), 19.9, TTOP, true, true)
    if (detail) {
      faceBox(brick, f, tx - 0.08, tx + 0.08, 7.3, 11.3, 0.1, 0)
      for (const z of [11.8, 15.6]) faceBox(dark, f, tx - TW, tx + TW, z, z + 0.22, 0.1, 0)
    }
    faceBox(stone, f, tx - TW, tx + TW, 6.4, 7.0, 0.1, 0, false)
    {
      // corner pinnacles on the parapet
      for (const sx of [-1, 1]) for (const yy of [TF - 0.05, -15.45]) {
        const px = tx + sx * (TW + 0.05)
        const g = (r: number) => detail ? octagon(px, yy, r) : rect(px - r, px + r, yy - r, yy + r)
        prism(brick, g(0.3), TTOP, TTOP + 1.2, false)
        loft(slate, [at(g(0.34), TTOP + 1.2), at(g(0.03), TTOP + 2.8)])
      }
    }
    // the spire: a steep slate pyramid to its neck, a needle above
    const yc = (TF - 15.3) / 2, hs = TW + 0.05
    const sq = (h: number, z: number) => at(rect(tx - h, tx + h, yc - h, yc + h), z)
    loft(slate, [sq(hs, TTOP), sq(0.95, NECK), sq(0.6, NECK + 0.8), sq(0.03, TIP)])
    // four lucarnes at its foot
    for (const [nx, ny] of [[0, -1], [0, 1], [1, 0], [-1, 0]] as XY[]) {
      const lf = nx !== 0 ? faceAt(tx + nx * hs, 0, nx, 0) : faceAt(0, yc + ny * hs, 0, ny)
      const u = nx !== 0 ? yc * nx : (ny < 0 ? tx : -tx)
      roofSlab(slate, lf, symRows(u, [[0.95, TTOP - 0.1], [0.95, 23.0], [0.03, 24.6]]), -1.6, -0.2)
      bandSlab(dark, lf, symRows(u, [[1.05, 22.95], [0.03, 24.75]]), -1.0, -0.23)
      band(win, lf, archRows(u, 0.45, TTOP + 0.3, 22.4, 0.5, 4), -0.17)
      {
        // a ring of gablets round the neck
        const nf = nx !== 0 ? faceAt(tx + nx * 0.95, 0, nx, 0) : faceAt(0, yc + ny * 0.95, 0, ny)
        const nu = nx !== 0 ? yc * nx : (ny < 0 ? tx : -tx)
        bandSlab(slate, nf, symRows(nu, [[0.5, NECK - 1.2], [0.5, NECK], [0.02, NECK + 0.9]]), -0.6, 0.15)
        if (detail) band(win, nf, archRows(nu, 0.18, NECK - 1.0, NECK - 0.2, 1, 4), 0.17)
      }
    }
    // vane rod and ball
    prism(dark, octagon(tx, yc, 0.05), TIP - 0.2, TIP + 1.4)
    ball(dark, tx, yc, TIP + 0.3, detail ? 0.16 : 0.2, 6)
    if (detail) {
      const vf = faceAt(0, yc, 0, -1)
      panel(dark, vf, [[tx, TIP + 0.8], [tx + 0.7, TIP + 0.8], [tx + 0.7, TIP + 1.2], [tx, TIP + 1.2]], 0.02)
      panel(dark, faceAt(0, yc, 0, 1), [[-tx - 0.7, TIP + 0.8], [-tx, TIP + 0.8], [-tx, TIP + 1.2], [-tx - 0.7, TIP + 1.2]], 0.02)
    }
  }

  // ---- the centre of the south front ----------------------------------------------
  {
    const f = faceAt(0, YF, 0, -1)
    faceBox(dark, f, CX0, CX1, 0, 1.3, 0.08, 0, false)
    // the frieze over the arcade and the cornice at the top
    faceBox(stone, f, CX0, CX1, 7.9, 8.6, 0.14, 0)
    faceBox(dark, f, CX0 - 0.05, CX1 + 0.05, 20.2, CTOP, 0.3, 0)
    if (detail) for (const z of [11.2, 13.9]) faceBox(dark, f, CX0, CX1, z, z + 0.22, 0.1, 0)
    for (let b = 0; b < 5; b++) {
      const u = CX0 + (b + 0.5) * BW
      // the arcade
      if (b === 2) {
        pane(f, archRows(u, 1.15, 4.6, 6.25, 0.5, seg))
        faceBox(dark, f, u - 0.75, u + 0.75, 1.3, 4.4, 0.06, 0, false) // the doors
      } else {
        pane(f, archRows(u, 1.15, 2.4, 6.25, 0.5, seg))
      }
      // arch ring of the arcade
      {
        const o = archRows(u, 1.45, 2.4, 6.25, 0.5, seg), i = archRows(u, 1.15, 2.4, 6.25, 0.5, seg)
        for (let r = 1; r < o.length - 1; r++) for (const side of [0, 1] as const) {
          const A: XY = [o[r][side], o[r][2]], B: XY = [o[r + 1][side], o[r + 1][2]], C: XY = [i[r + 1][side], i[r + 1][2]], D: XY = [i[r][side], i[r][2]]
          panel(dark, f, side ? [D, A, B, C] : [A, D, C, B], 0.07)
        }
      }
      // the first and second floors' window groups
      if (detail) {
        for (const [z0, z1] of [[9.2, 11.0], [11.8, 13.7]]) for (let k = -1; k <= 1; k++) pane(f, archRows(u + k * 0.78, 0.3, z0, z1 - 0.3, 0.5, 4))
      } else {
        pane(f, archRows(u, 1.15, 9.2, 12.55, 0.5, seg))
      }
      // the relief gable with its dark coping and pointed window
      bandSlab(dark, f, symRows(u, [[BW / 2, 15.0], [0.02, 19.9]]), 0, 0.45)
      bandSlab(brick, f, symRows(u, [[BW / 2 - 0.35, 15.3], [0.02, 19.4]]), 0, 0.52)
      // the finial over its apex, standing past the cornice
      bandSlab(brick, f, [[u - 0.2, u + 0.2, 19.6], [u - 0.2, u + 0.2, 20.9]], 0, 0.5)
      roofSlab(slate, f, symRows(u, [[0.26, 20.9], [0.02, 22.3]]), 0.05, 0.5)
      if (b === 2) {
        // the arms roundel
        const ring: V3[] = [], inner: V3[] = []
        for (let k = 0; k < 12; k++) {
          const a = (2 * Math.PI * k) / 12
          ring.push(fp(f, u + 0.85 * Math.cos(a), 16.4 + 0.85 * Math.sin(a), 0.38))
          inner.push(fp(f, u + 0.6 * Math.cos(a), 16.4 + 0.6 * Math.sin(a), 0.4))
        }
        poly(dark, ring, f.n)
        if (detail) poly(green, inner, f.n)
      } else if (detail) {
        for (const s of [-1, 1]) band(win, f, archRows(u + s * 0.26, 0.2, 15.7, 17.2, 1, 4), 0.38)
        const c: V3[] = []
        for (let k = 0; k < 8; k++) c.push(fp(f, u + 0.28 * Math.cos((Math.PI * k) / 4), 18.0 + 0.28 * Math.sin((Math.PI * k) / 4), 0.38))
        poly(dark, c, f.n)
      } else {
        band(win, f, archRows(u, 0.45, 15.7, 16.82, 1, 4), 0.38)
      }
    }
    // the attic arcade over the gables
    if (detail) for (let b = 0; b < 5; b++) for (const s of [-1, 1]) {
      const u = CX0 + b * BW + (s < 0 ? 0.45 : BW - 0.45)
      pane(f, archRows(u, 0.18, 18.6, 19.5, 0.5, 4))
    }
    // statues on corbels between the bays, and pinnacles above them
    for (let k = 1; k <= 4; k++) {
      const u = CX0 + k * BW
      faceBox(dark, f, u - 0.35, u + 0.35, 13.7, 14.4, 0.75, 0)
      if (detail) {
        bandSlab(dark, f, symRows(u, [[0.12, 13.0], [0.35, 13.7]]), 0, 0.7)
        bandSlab(green, f, symRows(u, [[0.36, 14.4], [0.42, 15.2], [0.34, 15.9], [0.3, 16.25]]), 0.25, 0.7) // cloak
        bandSlab(green, f, symRows(u, [[0.16, 16.25], [0.24, 16.4], [0.2, 16.55]]), 0.35, 0.65) // shoulders
        ball(green, ...(fp(f, u, 16.75, 0.5) as [number, number, number]), 0.16, 8)
        faceBox(green, f, u + 0.25, u + 0.38, 15.2, 15.9, 0.85, 0.5) // an arm with a staff or sword
      } else {
        bandSlab(green, f, symRows(u, [[0.38, 14.4], [0.42, 15.4], [0.3, 16.3], [0.22, 16.95]]), 0.2, 0.75)
      }
      // the pinnacle over the statue
      bandSlab(brick, f, [[u - 0.28, u + 0.28, 17.2], [u - 0.28, u + 0.28, 19.6]], 0, 0.45)
      bandSlab(slate, f, symRows(u, [[0.34, 19.6], [0.02, 21.9]]), 0, 0.5)
    }
    // the entrance steps
    prism(slate, rect(u2(), u3(), YF - 2.1, YF), 0, 0.45)
    prism(slate, rect(u2() + 0.4, u3() - 0.4, YF - 1.4, YF), 0.45, 0.9)
    prism(slate, rect(u2() + 0.8, u3() - 0.8, YF - 0.7, YF), 0.9, 1.27) // just under the plinth's top, not level with it
  }

  // ---- the lucarnes on the centre roof ---------------------------------------
  {
    const f = faceAt(0, YF + 0.4, 0, -1)
    roofSlab(brick, f, symRows(AX, [[1.95, CTOP - 0.2], [1.95, 23.2], [0.02, 25.4]]), -0.6, 0)
    roofSlab(dark, f, symRows(AX, [[2.1, 23.1], [0.02, 25.55]]), -0.5, -0.05)
    roofSlab(slate, f, symRows(AX, [[1.8, CTOP], [1.8, 23.0], [0.02, 25.1]]), -5.0, -0.55)
    const rose: V3[] = []
    for (let k = 0; k < 12; k++) rose.push(fp(f, AX + 0.6 * Math.cos((2 * Math.PI * k) / 12), 23.5 + 0.6 * Math.sin((2 * Math.PI * k) / 12), 0.03))
    poly(win, rose, f.n)
    for (const s of [-1, 0, 1]) band(win, f, archRows(AX + s * 0.6, 0.22, 21.0, 22.4, 0.5, 4), 0.03)
    for (const s of [-1, 1]) {
      const pu = AX + s * 2.0
      prism(brick, octagon(...(fp(f, pu, 0, -0.1).slice(0, 2) as XY), 0.22), CTOP, 24.2, false)
      loft(slate, [at(octagon(...(fp(f, pu, 0, -0.1).slice(0, 2) as XY), 0.26), 24.2), at(octagon(...(fp(f, pu, 0, -0.1).slice(0, 2) as XY), 0.02), 25.6)])
    }
    prism(dark, octagon(AX, YF + 0.35, 0.06), 25.3, 27.4)
    if (detail) ball(dark, AX, YF + 0.35, 26.4, 0.18, 6)
    // two small dormers beside it
    const slopeC = (CRIDGE - CTOP) / 6.7
    for (const s of [-1, 1]) {
      const a = 1.4, zb = CTOP + a * slopeC - 0.15, u = AX + s * 5.4
      bandSlab(slate, f, symRows(u, [[0.7, zb], [0.7, zb + 1.1], [0.02, zb + 2.0]]), -a - 2.4, -a + 0.4)
      panel(win, f, [[u - 0.35, zb + 0.15], [u + 0.35, zb + 0.15], [u + 0.35, zb + 1.0], [u - 0.35, zb + 1.0]], -a + 0.43)
    }
  }

  return [
    { part: brick, material: finish('staendehaus-brick', 0xa95c45) },
    { part: slate, material: finish('staendehaus-slate', 0x5c5f67) },
    { part: dark, material: finish('staendehaus-glazed', 0x5b403b, 0.6) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('staendehaus-bronze', 0x6c9e8a, 0.6) },
    { part: stone, material: finish('staendehaus-terracotta', 0xc7ae8e) },
  ]
}

const u2 = () => CX0 + 2 * BW - 0.2
const u3 = () => CX0 + 3 * BW + 0.2

if (import.meta.main) {
  await writeModel('Ständehaus, Rostock', 'rostock-staendehaus.glb', build(false), 6500, 250_000, 'generators/rostock-staendehaus.ts')
  await writeModel('Ständehaus, Rostock', 'rostock-staendehaus.detail.glb', build(true), 40_000, 1_500_000, 'generators/rostock-staendehaus.ts')
}
