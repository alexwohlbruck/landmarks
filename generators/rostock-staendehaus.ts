/**
 * Ständehaus, Rostock: original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-staendehaus.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-staendehaus.glb, the low model;
 * - models/rostock-staendehaus.detail.glb, drawn from zoom 17: the glass
 *   roof's full grid of panes, rounder arches, window mullions, the
 *   corbelled eaves, the frieze's lozenges, the traceried arches in the
 *   relief gables, the gablets round the spires' belts, the dormers'
 *   finials, the vanes, the statues with heads and cloaks.
 *
 * Map frame: x east, y north, z up, metres. Bearing -1.3 (the outline's
 * walls run 358.7 / 88.7 degrees). Anchor = the OSM outline's centroid,
 * lng 12.140184, lat 54.086759. The main front faces south onto
 * Wallstraße; the Steintor stands 45 m to the east.
 *
 * One building: the house of the Mecklenburg estates (Landstände), 1889-93
 * by Gotthilf Ludwig Möckel, neo-Gothic in red brick with glazed dark
 * brick bands; today the Oberlandesgericht. A four-winged block round a
 * court that is now covered by a flat roof with a hipped glass roof on it.
 *
 * Identity, in order: the symmetric south front with two square towers
 * carrying tall slate spires (lucarnes at their foot); between them the
 * centre of five bays with five pointed relief gables (dark glazed
 * copings), four green bronze statues on corbels between them, the arms
 * roundel in the middle gable, a round-arched arcade on the ground floor
 * and grouped round-arched windows above a terracotta frieze; the big
 * steep slate hipped roof over the centre with its rose-window lucarne;
 * the stepped, pinnacled gables on the side faces over an oriel on three
 * stone corbels; the long side wings with their three window storeys
 * (round, pointed, a lancet arcade) and small slate dormers; and from
 * above the court's pale-barred glass roof in its ring of slate.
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
 *    Read above that street: the wings' eaves about 18.8 and one ring of
 *    steep roofs round the court, ridges 24.8 about 4 m in from the outer
 *    walls, the court side falling to a flat roof at 19.5-19.8 about 7 m
 *    in; on it the glass roof from 20.0 at its edge to 22.0 at its ridge;
 *    the centre roof's ridge 29.5-30; the east and west wings' ridges run
 *    through to the north front, where they end in gables; the towers'
 *    axis about 0.6 m west of the outline's centroid.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): plan; the glass roof,
 *    18.2 by 11.2 m, hips at 45 degrees in plan, ridge 7.2 m long, with
 *    pale edges, hips, ridge and bars (about 15 bays by 9); seven dormers
 *    on the north slope, the middle one larger; the north gables' copings;
 *    two chimneys.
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
 *    Bahnfrend, "Ständehaus Rostock, 2019 (01).jpg" and "(02).jpg",
 *      CC BY-SA 4.0 (the south-east corner: oriel, stepped gable);
 *    Martin Kraft, "MJK 84106 Ständehaus Rostock.jpg", CC BY-SA 4.0 (the
 *      same corner and the whole east front);
 *    Pixelteufel, "Rostock - Altstadt (26) - Oberlandesgericht.jpg" to
 *      "(30)", CC BY 2.0 (the front's storeys and portal);
 *    Oriol Sastre, "Oberlandesgericht Rostock 20180808.jpg", CC BY-SA 4.0;
 *    Hansa Luftbild, "Rostock (RW 0229 31729).jpg", CC BY-SA 4.0 (from the
 *      south-west before the war: west front, roofs, chimneys).
 *  - Published: de.wikipedia.org/wiki/Ständehaus_(Rostock): built 1889-93
 *    by G. L. Möckel; statues of four Mecklenburg rulers on the front.
 *
 * Measured (front photo, about 23 px/m in the towers' plane; DOM): towers
 *   4.6 m square, centres x -11.25 and +10.05, cornice 20.9, the spires'
 *   belt 25.4, tip 33.9; centre wall to 20.5, relief gables 15.9 to 18.9;
 *   statues 14.4-16.9; arcade crowns 7.0, frieze 7.9-8.6.
 * Estimated: the storeys of the side wings and the oriel (from perspective
 *   photos); the side gables' heights; the lucarne sizes. The west side's
 *   oriel and gable are drawn like the east side's, as the 1931 view shows
 *   them. No photo shows the north front: it carries the east front's
 *   storeys. No photo looks down on the glass roof either: its pitch is
 *   the surface model's, its bars are the orthophoto's.
 * Left out: the bronze lamp standards, railings and planting, the
 *   gargoyles, the ridge cresting, the red yard door on the east side, the
 *   painted arms (a plain shield), the frieze's scrollwork (lozenges in the
 *   detail model, a pale strip in the low one). The glazed black-brown
 *   bricks share the slate's colour: the sixth material went to the glass
 *   roof, which must not be named window, or it would light up at night.
 * Doubts: the OSM outline puts the front's projection 1.5 m further east
 *   than the photos' symmetry; the towers follow the DOM and the photos.
 *   The glass roof's number of panes is read at 20 cm a pixel, to about
 *   one bay.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  type Face, type Mat, type Rows, type XY,
  archRows, at, backBand, ball, band, bandSlab, faceAt, faceBox, fp, loft, octagon, panel, poly, prism, rect, symRows, tunnel, wallWithHole, writeModel,
} from './rostock-steintor'

const AX = -0.6 // the south front's axis
const EAVE = 18.8 // side wings and outer blocks
const RIDGE = 24.8
const CTOP = 20.5 // the centre's wall top
const CRIDGE = 29.8
const YF = -18.1 // the centre's upper wall
const YA = -18.95 // the arcade and its balcony before it
const TW = 2.3 // half a tower
const TX = [AX - 10.65, AX + 10.65] // tower centres
const TF = -19.3 // the towers' fronts
const TTOP = 20.9, TIP = 33.9
const CX0 = TX[0] + TW, CX1 = TX[1] - TW // the centre between the towers
const BW = (CX1 - CX0) / 5

// the side wings' walls
const WX = -19.9, EX = 20.3, NY = 18.2, SWY = -17.4, SEY = -16.6
const RIN = 4.0, CIN = 7.3, FLAT = 19.6 // the wings' ridge and inner foot, in from the outer walls; the court's flat roof
const GY = -13.1 // the ridge of the south wing, and the axis of the stepped gables and oriels on its ends
// the glass roof over the court: centre, half sizes, curb, ridge
const GL = { x: 0.2, y: 3.0, hx: 9.1, hy: 5.6, z0: 19.95, z1: 22.1 }

/** A bandSlab closed at its back too: a roof or dormer whose back end shows above the slope behind it. */
function roofSlab(p: Part, f: Face, rows: Rows, d0: number, d1: number, bottom = false) {
  bandSlab(p, f, rows, d0, d1, bottom)
  backBand(p, f, rows, d0)
}

/** A flat glazing bar lying on a slope from a to b: w wide, standing h over it (n is the slope's normal). */
function slopeBar(p: Part, a: V3, b: V3, n: V3, w: number, h: number, ends = false) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d)
  if (L < 0.05) return
  const s: V3 = [(d[1] * n[2] - d[2] * n[1]) / L * w / 2, (d[2] * n[0] - d[0] * n[2]) / L * w / 2, (d[0] * n[1] - d[1] * n[0]) / L * w / 2]
  const q = (v: V3, i: number, k: number): V3 => [v[0] + s[0] * i + n[0] * k, v[1] + s[1] * i + n[1] * k, v[2] + s[2] * i + n[2] * k]
  poly(p, [q(a, 1, h), q(b, 1, h), q(b, -1, h), q(a, -1, h)], n)
  for (const i of [1, -1]) {
    const m: V3 = [s[0] * i, s[1] * i, s[2] * i], l = Math.hypot(...m)
    poly(p, [q(a, i, -0.05), q(b, i, -0.05), q(b, i, h), q(a, i, h)], [m[0] / l, m[1] / l, m[2] / l])
  }
  if (ends) for (const [v, i] of [[a, -1], [b, 1]] as [V3, number][]) poly(p, [q(v, 1, -0.05), q(v, -1, -0.05), q(v, -1, h), q(v, 1, h)], [(d[0] / L) * i, (d[1] / L) * i, (d[2] / L) * i])
}

export function build(detail: boolean): Mat[] {
  const brick = new Part(), slate = new Part(), win = new Part(), green = new Part(), stone = new Part(), glass = new Part()
  const dark = slate // the glazed black-brown bricks share the slate's colour (six materials)
  const seg = detail ? 8 : 4, sw = detail ? 4 : 2
  const pole = (x: number, y: number, r: number) => detail ? octagon(x, y, r) : rect(x - r, x + r, y - r, y + r)

  // ---- massing --------------------------------------------------------------
  prism(brick, rect(WX, EX, SEY, NY), 0, EAVE)
  prism(brick, rect(WX, -13.0, SWY, SEY + 0.01), 0, EAVE)
  prism(brick, rect(CX0, CX1, YF, SEY + 0.01), 0, CTOP - 0.1, false)
  for (const tx of TX) prism(brick, rect(tx - TW, tx + TW, TF, -14.7), 0, TTOP - 0.1, false)

  // ---- roofs ------------------------------------------------------------------
  // four saddle roofs round the court; the east and west ones run through to gables on the north side,
  // the south one to the stepped gables on the side faces
  {
    const ov = 0.35, ze = EAVE - 0.3, zi = FLAT
    /** A saddle roof along the axis `along`, between s0 and s1; a/r/b: outer eave, ridge, inner foot across it. */
    const saddle = (alongX: boolean, s0: number, s1: number, a: number, r: number, b: number, zr: number) => {
      const P = (s: number, c: number, z: number): V3 => alongX ? [s, c, z] : [c, s, z]
      for (const [c0, z0] of [[a, ze], [b, zi - 0.1]]) {
        const n: V3 = P(0, Math.sign(c0 - r) * (zr - z0), Math.abs(c0 - r)), l = Math.hypot(...n)
        poly(slate, [P(s0, c0, z0), P(s1, c0, z0), P(s1, r, zr), P(s0, r, zr)], [n[0] / l, n[1] / l, n[2] / l])
      }
    }
    saddle(false, GY, NY - 0.3, WX - ov, WX + RIN, WX + CIN, RIDGE)
    saddle(false, GY, NY - 0.3, EX + ov, EX - RIN, EX - CIN, RIDGE)
    saddle(true, WX + RIN, EX - RIN, NY + ov, NY - RIN, NY - CIN, RIDGE - 0.4)
    // the south roof in two lengths: its eave steps with the two outer blocks
    for (const [s0, s1, y] of [[WX + 0.3, 0, SWY], [0, EX - 0.3, SEY]]) saddle(true, s0, s1, y - ov, GY, -9.4, RIDGE)
    // soffits
    for (const [x0, x1, y0, y1] of [[WX - ov, WX, SWY, NY], [EX, EX + ov, SEY, NY], [WX, EX, NY, NY + ov], [WX, TX[0] - TW, SWY - ov, SWY], [TX[1] + TW, EX, SEY - ov, SEY]]) prism(dark, rect(x0, x1, y0, y1), ze - 0.18, ze - 0.02, true, true)
    // the north gables of the east and west wings, with their copings and corner pinnacles
    const nf = faceAt(0, NY, 0, 1)
    for (const [uo, ur, ui] of [[-WX, -WX - RIN, -WX - CIN], [-EX, -EX + RIN, -EX + CIN]]) {
      const rows = (o: number): Rows => {
        const l = Math.min(uo, ui), r = Math.max(uo, ui)
        const L = uo < ui ? ze : zi, R = uo < ui ? zi : ze, zb = Math.max(L, R), kl = (RIDGE - L) / (ur - l), kr = (RIDGE - R) / (r - ur)
        return [[l, r, EAVE - 1], [l + Math.max(0, (zb - L) / kl), r - Math.max(0, (zb - R) / kr), zb + o], [ur, ur, RIDGE + o + 0.15]]
      }
      roofSlab(brick, nf, rows(0.3), -0.45, 0.06)
      roofSlab(stone, nf, rows(0.5).slice(1).map(([a, b, z]) => [a - 0.05, b + 0.05, z] as [number, number, number]), -0.38, -0.02)
      for (const u of [uo + Math.sign(ui - uo) * 0.25]) {
        const c = fp(nf, u, 0, -0.05)
        prism(brick, octagon(c[0], c[1], 0.36), EAVE - 2.2, 20.6, false)
        loft(slate, [at(octagon(c[0], c[1], 0.42), 20.6), at(octagon(c[0], c[1], 0), 22.2)])
      }
    }
    // the court's flat roof and the chimneys on its north side
    poly(slate, at(rect(WX + CIN - 0.1, EX - CIN + 0.1, -9.5, NY - CIN + 0.1), FLAT), [0, 0, 1])
    for (const x of [-1.7, 1.8]) { prism(brick, rect(x - 0.45, x + 0.45, 11.0, 11.9), FLAT, 24.2); if (detail) prism(dark, rect(x - 0.55, x + 0.55, 10.9, 12.0), 23.6, 23.85, true, true) }
  }

  // ---- the glass roof over the court: a hipped lantern on a pale curb, dark by night ----------------
  {
    const { x, y, hx, hy, z0, z1 } = GL, rx = hx - hy, K = (z1 - z0) / hy // hips at 45 degrees in plan
    prism(stone, rect(x - hx - 0.3, x + hx + 0.3, y - hy - 0.3, y + hy + 0.3), FLAT, z0, true)
    loft(glass, [at(rect(x - hx, x + hx, y - hy, y + hy), z0 + 0.02), at([[x - rx, y], [x + rx, y], [x + rx, y], [x - rx, y]], z1)])
    const z = (d: number) => z0 + 0.02 + (z1 - z0 - 0.02) * d / hy // d: metres in from the nearest edge, in plan
    const w = detail ? 0.13 : 0.24, h = 0.07, l = Math.hypot(K, 1)
    const nS = detail ? 15 : 6, nE = detail ? 9 : 4, rows = detail ? 5 : 3
    for (const s of [-1, 1]) {
      const n: V3 = [0, (s * K) / l, 1 / l], m: V3 = [(s * K) / l, 0, 1 / l]
      for (let i = 1; i < nS; i++) { const px = -hx + (2 * hx * i) / nS, d = Math.min(hy, hx - Math.abs(px)); slopeBar(stone, [x + px, y + s * hy, z(0)], [x + px, y + s * (hy - d), z(d)], n, w, h) }
      for (let i = 1; i < nE; i++) { const py = -hy + (2 * hy * i) / nE, d = hy - Math.abs(py); slopeBar(stone, [x + s * hx, y + py, z(0)], [x + s * (hx - d), y + py, z(d)], m, w, h) }
      for (let r = 1; r < rows; r++) {
        const d = (hy * r) / rows
        slopeBar(stone, [x - hx + d, y + s * (hy - d), z(d)], [x + hx - d, y + s * (hy - d), z(d)], n, w, h)
        slopeBar(stone, [x + s * (hx - d), y - hy + d, z(d)], [x + s * (hx - d), y + hy - d, z(d)], m, w, h)
      }
      // the hips
      for (const t of [-1, 1]) slopeBar(stone, [x + s * hx, y + t * hy, z(0)], [x + s * rx, y, z(hy)], [0, 0, 1], w * 1.7, h + 0.06, true)
    }
    slopeBar(stone, [x - rx - 0.1, y, z1], [x + rx + 0.1, y, z1], [0, 0, 1], w * 1.9, h + 0.08)
  }

  // the centre's tall roof between the towers
  {
    const x0 = CX0 - 0.1, x1 = CX1 + 0.1, y0 = YF - 0.35, y1 = -5.5, ym = -11.8, hr = 5.4
    loft(slate, [at(rect(x0, x1, y0, y1), CTOP - 0.1), at([[AX - hr, ym], [AX + hr, ym], [AX + hr, ym], [AX - hr, ym]], CRIDGE)])
    prism(brick, rect(CX0, CX1, -11.0, -5.5), FLAT - 0.2, CTOP - 0.1)
    prism(dark, rect(x0, x1, y0, YF), CTOP - 0.3, CTOP - 0.08, false, true)
    // the ridge's two finials
    for (const s of [-1, 1]) prism(dark, pole(AX + s * hr, ym, 0.06), CRIDGE - 0.2, CRIDGE + 1.6)
  }

  // small slate dormers on the wings' outer slopes, with sharp gabled roofs
  const slope = (RIDGE - EAVE + 0.3) / (RIN + 0.35)
  const dormer = (f: Face, u: number, w = 0.62, h = 1.0, a = 0.9) => {
    const zb = EAVE + a * slope - 0.25
    bandSlab(slate, f, symRows(u, [[w, zb], [w, zb + h]]), -a - 1.4, -a)
    ;(w > 1 ? roofSlab : bandSlab)(slate, f, symRows(u, [[w + 0.25, zb + h - 0.1], [0, zb + h + w * 2.1]]), -a - 2.0, -a + 0.25, true)
    panel(win, f, [[u - w * 0.6, zb + 0.15], [u + w * 0.6, zb + 0.15], [u + w * 0.6, zb + h - 0.15], [u - w * 0.6, zb + h - 0.15]], -a + 0.06)
    if (detail) { const c = fp(f, u, 0, -a + 0.1); prism(dark, octagon(c[0], c[1], 0.035), zb + h + w * 2.0, zb + h + w * 2.1 + 1.2) }
  }
  const N = faceAt(0, NY, 0, 1), E = faceAt(EX, 0, 1, 0), W = faceAt(WX, 0, -1, 0)
  for (const x of [-10.4, -7.0, -3.5, 3.5, 7.0, 10.5]) dormer(N, -x)
  dormer(N, 0.2, 1.1, 1.7)
  dormer(faceAt(0, SWY, 0, -1), (WX + TX[0] - TW) / 2)
  dormer(faceAt(0, SEY, 0, -1), (TX[1] + TW + EX) / 2)
  for (const y of [-3.4, 3.6, 10.6]) { dormer(E, y); dormer(W, -y) }

  // ---- facades: one set of storeys all round -----------------------------------
  // cellar windows, the ground floor's round heads, the terracotta frieze, tall pointed windows, the lancet arcade
  /** A window with its ring of dark glazed bricks, as a slab behind it. */
  const ringed = (f: Face, uc: number, hw: number, z0: number, zs: number, k: number, s: number, rw = 0.2) => {
    const r = archRows(uc, hw, z0, zs, k, s)
    band(dark, f, r.map(([l, q, z], i) => [l - rw, q + rw, i === 0 ? z : z + (i === r.length - 1 ? rw : rw * 0.3)] as [number, number, number]), 0.06)
    band(win, f, r, 0.12)
  }
  const light = (f: Face, uc: number, hw: number, z0: number, zs: number, k = 0.5, s = sw, off = 0.06) => band(win, f, archRows(uc, hw, z0, zs, k, s), off)
  /** The terracotta frieze: pale scrollwork on a red ground, drawn as a pale band that the detail model cuts into lozenges. */
  const frieze = (f: Face, u0: number, u1: number, off: number) => {
    faceBox(brick, f, u0, u1, 7.9, 8.6, off, 0, false)
    if (!detail) return panel(stone, f, [[u0, 8.1], [u1, 8.1], [u1, 8.42], [u0, 8.42]], off + 0.06)
    const n = Math.max(1, Math.round((u1 - u0) / 0.72)), w = (u1 - u0) / n
    for (let i = 0; i < n; i++) { const c = u0 + (i + 0.5) * w; panel(stone, f, [[c - w * 0.46, 8.25], [c, 8.02], [c + w * 0.46, 8.25], [c, 8.48]], off + 0.06) }
  }
  /** The string courses, frieze, plinth and corbelled eave along a face. */
  const courses = (f: Face, u0: number, u1: number, top = EAVE) => {
    faceBox(dark, f, u0, u1, 0, 1.02, 0.12, 0, false)
    for (const z of detail ? [2.75, 3.4, 5.2, 14.0] : [2.8, 14.0]) faceBox(dark, f, u0, u1, z, z + (detail ? 0.16 : 0.22), z === 5.2 ? 0.05 : 0.1, 0)
    frieze(f, u0, u1, 0.1)
    for (const z of [7.75, 8.55]) faceBox(dark, f, u0, u1, z, z + 0.2, 0.18, 0)
    faceBox(dark, f, u0, u1, top - 0.75, top - 0.48, 0.24, 0)
    if (detail) for (let u = u0 + 0.25; u < u1 - 0.2; u += 0.5) faceBox(dark, f, u - 0.1, u + 0.1, top - 1.15, top - 0.75, 0.18, 0)
  }
  const bay = (f: Face, u: number, w: number) => {
    for (const s of [-1, 1]) {
      if (detail) light(f, u + s * 0.48, 0.32, 1.15, 2.1)
      else panel(win, f, [[u + s * 0.48 - 0.32, 1.15], [u + s * 0.48 + 0.32, 1.15], [u + s * 0.48 + 0.32, 2.3], [u + s * 0.48 - 0.32, 2.3]], 0.06)
    }
    ringed(f, u, 0.75, 3.7, 5.7, 0.5, detail ? 6 : 2)
    ringed(f, u, 0.85, 9.0, 11.5, 1, detail ? 6 : 2, 0.24)
    if (detail) {
      faceBox(brick, f, u - 0.75, u + 0.75, 5.0, 5.12, 0.18, 0.06)
      faceBox(brick, f, u - 0.06, u + 0.06, 3.7, 6.35, 0.17, 0.06, false)
      faceBox(brick, f, u - 0.85, u + 0.85, 10.75, 10.9, 0.18, 0.06)
      faceBox(brick, f, u - 0.06, u + 0.06, 9.0, 10.75, 0.17, 0.06, false)
      // the string at the tall windows' springing runs between them
      for (const s of [-1, 1]) faceBox(dark, f, s < 0 ? u - w / 2 : u + 1.12, s < 0 ? u - 1.12 : u + w / 2, 11.55, 11.72, 0.1, 0)
    }
    for (let k = -1; k <= 1; k++) {
      const c = u + (k * w) / 3
      if (detail) ringed(f, c, 0.36, 14.75, 16.1, 1, 4, 0.13)
      else light(f, c, 0.38, 14.75, 16.0, 1, 1)
    }
  }
  const bays = (f: Face, u0: number, u1: number, n: number) => { const s = (u1 - u0) / n; for (let i = 0; i < n; i++) bay(f, u0 + (i + 0.5) * s, s); }
  bays(E, -10.4, NY - 0.5, 7)
  bays(W, -NY + 0.5, 10.4, 7)
  bays(N, -EX + 0.6, -WX - 0.6, 10)
  courses(E, SEY, NY); courses(W, -NY, -SWY); courses(N, -EX, -WX)
  // the red yard door in the east front's cellar storey is left out; see the header

  // ---- outer blocks' south faces --------------------------------------------------
  for (const [y, u0, u1] of [[SWY, WX, TX[0] - TW], [SEY, TX[1] + TW, EX]]) {
    const f = faceAt(0, y, 0, -1), uc = (u0 + u1) / 2
    light(f, uc, 0.5, 1.1, 1.9, 0.5, seg / 2)
    for (const s of [-1, 1]) ringed(f, uc + s * 0.62, 0.42, 3.7, 5.8, 0.5, sw, 0.16)
    ringed(f, uc, 0.95, 9.0, 11.4, 1, seg, 0.3)
    for (let i = -2; i <= 2; i++) ringed(f, uc + i * 1.12, 0.36, 14.75, 16.2, 0.8, sw, 0.14)
    courses(f, u0, u1)
    if (detail) {
      faceBox(brick, f, uc - 0.07, uc + 0.07, 9.0, 12.4, 0.18, 0.06)
      faceBox(brick, f, uc - 0.95, uc + 0.95, 11.0, 11.16, 0.19, 0.06)
    }
  }

  // ---- the stepped gables on the side faces, over their oriels on stone corbels -------
  for (const f of [faceAt(EX, 0, 1, 0), faceAt(WX, 0, -1, 0)]) {
    const uc = GY * f.n[0], us = ((f.n[0] > 0 ? SEY : SWY) - 0.28) * f.n[0]
    // the brick end wall under the south roof's slope, between the eave and the gable
    roofSlab(brick, f, [[Math.min(us, uc), Math.max(us, uc), EAVE - 0.25], [Math.min(us, uc), Math.max(us, uc), EAVE + 0.05], [uc, uc, RIDGE + 0.28]], -0.4, 0.02)
    const Z = EAVE - 0.8
    // the gable: a tall middle of two gablets and a lower one at each side, closed behind where it stands over the roof
    const part = (u: number, hw: number, z: number, za: number) => {
      roofSlab(brick, f, [[u - hw, u + hw, Z], [u - hw, u + hw, z], [u, u, za]], -0.6, 0.15)
      roofSlab(dark, f, symRows(u, [[hw + 0.05, z - 0.12], [0, za + 0.2]]), -0.5, 0.06)
      if (!detail) return
      const c: V3[] = []
      for (let k = 0; k < 8; k++) c.push(fp(f, u + hw * 0.42 * Math.cos((Math.PI * k) / 4), z - 0.1 + hw * 0.42 * Math.sin((Math.PI * k) / 4), 0.22))
      poly(dark, c, f.n)
    }
    part(uc - 2.15, 0.62, 22.4, 23.7); part(uc + 2.15, 0.62, 22.4, 23.7)
    part(uc - 0.74, 0.7, 25.2, 26.6); part(uc + 0.74, 0.7, 25.2, 26.6)
    for (const s of [-1, 1]) {
      band(dark, f, archRows(uc + s * 0.74, 0.34, 21.2, 23.4, 1, sw), 0.22)
      band(dark, f, archRows(uc + s * 2.15, 0.28, 19.9, 21.0, 1, sw), 0.22)
    }
    const pin = (u: number, z0: number, z1: number, zt: number, r: number) => {
      const c = fp(f, u, 0, -0.08), sh = (q: number) => detail ? octagon(c[0], c[1], q) : rect(c[0] - q, c[0] + q, c[1] - q, c[1] + q)
      prism(brick, sh(r), z0, z1, false)
      loft(slate, [at(sh(r + 0.07), z1), at(sh(0), zt)])
      poly(slate, at([...sh(r + 0.07)].reverse() as XY[], z1), [0, 0, -1])
    }
    for (const s of [-1, 1]) { pin(uc + s * 2.85, EAVE - 0.6, 22.9, 24.7, 0.26); pin(uc + s * 1.47, EAVE, 25.6, 27.4, 0.26) }
    pin(uc, EAVE, 26.8, 29.0, 0.27)

    // the oriel
    const D = 1.05, hw = 1.65
    faceBox(brick, f, uc - hw, uc + hw, 7.2, 17.9, D, 0)
    for (const k of [-1, 0, 1]) bandSlab(stone, f, [[uc + k * 1.25 - 0.24, uc + k * 1.25 + 0.24, detail ? 6.6 : 6.3], [uc + k * 1.25 - 0.24, uc + k * 1.25 + 0.24, 7.25]], 0, D - 0.05, true)
    if (detail) for (const k of [-1, 0, 1]) bandSlab(stone, f, [[uc + k * 1.25 - 0.22, uc + k * 1.25 + 0.22, 5.8], [uc + k * 1.25 - 0.22, uc + k * 1.25 + 0.22, 6.6]], 0, D * 0.5, true)
    // its side faces carry the same bands, so wrap them round as boxes
    for (const [z, h, o, p] of [[7.12, 0.38, 0.08, dark], [8.0, 0.55, 0.1, dark], [10.95, 0.18, 0.08, dark], [13.95, 0.22, 0.1, dark], [17.1, 0.3, 0.14, dark]] as [number, number, number, Part][]) faceBox(p, f, uc - hw - o, uc + hw + o, z, z + h, D + o, 0)
    for (const k of [-1, 0, 1]) {
      light(f, uc + k * 0.8, 0.28, 8.85, 10.4, 0.5, sw, D + 0.06)
      band(dark, f, archRows(uc + k * 1.0, 0.38, 14.6, 16.1, 0.8, sw), D + 0.06) // the open loggia
    }
    const disc = (r: number, z: number, off: number, p: Part, m: number) => { const c: V3[] = []; for (let k = 0; k < m; k++) c.push(fp(f, uc + r * Math.cos((2 * Math.PI * k) / m), z + r * Math.sin((2 * Math.PI * k) / m), off)); poly(p, c, f.n) }
    disc(1.1, 12.4, D + 0.06, dark, detail ? 16 : 8); disc(0.75, 12.4, D + 0.12, win, detail ? 16 : 8)
    for (const s of [-1, 1]) {
      const g = faceAt(...(fp(f, uc + s * hw, 0, 0).slice(0, 2) as XY), f.U[0] * s, f.U[1] * s)
      const u = s * D / 2 * -1
      band(dark, g, archRows(u, 0.3, 14.6, 16.1, 0.8, sw), 0.06)
      if (detail) light(g, u, 0.25, 8.85, 10.4, 0.5, sw, 0.06)
    }
    // its hipped roof leaning on the gable
    const A = fp(f, uc - hw - 0.2, 17.85, D + 0.2), B = fp(f, uc + hw + 0.2, 17.85, D + 0.2), C = fp(f, uc + hw + 0.2, 17.85, 0), O = fp(f, uc - hw - 0.2, 17.85, 0), T = fp(f, uc, 20.6, 0.13)
    poly(slate, [A, B, T]); poly(slate, [B, C, T]); poly(slate, [O, A, T]); poly(slate, [O, C, B, A], [0, 0, -1])
    // the door-height pair under the corbels, and the cellar pair
    for (const s of [-1, 1]) { light(f, uc + s * 0.62, 0.33, 3.7, 5.2, 0.5, 2, 0.13); light(f, uc + s * 0.62, 0.38, 1.1, 1.95, 0.5, 2) }
  }

  // ---- the towers --------------------------------------------------------------
  for (const tx of TX) {
    const f = faceAt(0, TF, 0, -1), yc = (TF - 14.7) / 2
    light(f, tx, 0.55, 1.1, 1.9, 0.5, seg / 2)
    for (const s of [-1, 1]) ringed(f, tx + s * 0.62, 0.42, 3.7, 5.8, 0.5, sw, 0.16)
    // the balcony with the frieze, on corbels, before the big round-arched recess
    faceBox(brick, f, tx - 1.75, tx + 1.75, 7.85, 8.6, 0.55, 0); frieze(f, tx - 1.75, tx + 1.75, 0.56)
    for (const z of [7.65, 8.6]) faceBox(dark, f, tx - 1.85, tx + 1.85, z, z + 0.2, 0.63, 0)
    for (const s of [-1, 1]) faceBox(dark, f, tx + s * 1.45 - 0.18, tx + s * 1.45 + 0.18, 6.9, 7.65, 0.4, 0)
    ringed(f, tx, 1.12, 8.8, 11.7, 0.5, seg, 0.42)
    if (detail) {
      faceBox(brick, f, tx - 1.12, tx + 1.12, 11.2, 11.38, 0.19, 0.06)
      faceBox(brick, f, tx - 0.07, tx + 0.07, 8.8, 11.2, 0.18, 0.06)
    }
    for (const s of [-1, 1]) ringed(f, tx + s * 0.68, 0.42, 14.75, 16.2, 0.5, detail ? 6 : 3, 0.17)
    faceBox(dark, f, tx - TW, tx + TW, 0, 1.02, 0.12, 0, false)
    for (const z of detail ? [2.75, 3.4, 13.95, 17.6] : [2.8, 13.95, 17.6]) faceBox(dark, f, tx - TW, tx + TW, z, z + (detail ? 0.16 : 0.22), 0.1, 0)
    for (let i = 0; i < 4; i++) light(f, tx - 1.2 + i * 0.8, 0.27, 18.2, 18.95, 0.5)
    if (detail) {
      const sx = tx < 0 ? -1 : 1, sf = faceAt(tx + sx * TW, 0, sx, 0)
      for (let i = -1; i <= 1; i++) light(sf, (TF + 1.2 + 0.0) * sx + i * 0.8 + (sx > 0 ? 0.15 : -0.15), 0.27, 18.95, 19.35, 0.5)
    }
    // the corbelled cornice
    prism(dark, rect(tx - TW - 0.14, tx + TW + 0.14, TF - 0.14, -14.56), 19.75, 20.0, true, true)
    prism(dark, rect(tx - TW - 0.28, tx + TW + 0.28, TF - 0.28, -14.42), TTOP - 0.35, TTOP, true, true)
    if (detail) for (let i = 0; i < 9; i++) faceBox(dark, f, tx - 2.1 + i * 0.525 - 0.1, tx - 2.1 + i * 0.525 + 0.1, 20.0, 20.55, 0.2, 0)
    // the spire: a broad slate pyramid cut off at a ledge ringed with gablets, a slender one on it, a needle
    const sq = (h: number, z: number) => at(rect(tx - h, tx + h, yc - h, yc + h), z)
    loft(slate, [sq(TW + 0.22, TTOP - 0.05), sq(1.5, 25.4)])
    prism(dark, rect(tx - 1.68, tx + 1.68, yc - 1.68, yc + 1.68), 25.4, 25.65, true, true)
    loft(slate, [sq(1.48, 25.65), sq(0.5, 30.6)])
    prism(dark, rect(tx - 0.6, tx + 0.6, yc - 0.6, yc + 0.6), 30.6, 30.8, true, true)
    loft(slate, [sq(0.45, 30.8), sq(0.05, TIP)])
    for (const [nx, ny] of [[0, -1], [0, 1], [1, 0], [-1, 0]] as XY[]) {
      const u = nx !== 0 ? yc * nx : (ny < 0 ? tx : -tx), face = (h: number) => nx !== 0 ? faceAt(tx + nx * h, 0, nx, 0) : faceAt(0, yc + ny * h, 0, ny)
      // the gablets round the second stage's foot, their fronts flush over the ledge
      const g = face(1.5)
      if (detail) {
        for (const s of [-1, 1]) roofSlab(slate, g, symRows(u + s * 0.78, [[0.6, 25.6], [0, 27.5]]), -0.75, 0.1)
      } else roofSlab(slate, g, symRows(u, [[0.95, 25.6], [0, 27.6]]), -0.8, 0.1)
      // one small dormer on the pyramid, its window set well before the slate
      const l = face(1.95)
      bandSlab(slate, l, symRows(u, [[0.5, 21.6], [0.5, 22.9]]), -0.6, 0.35)
      bandSlab(slate, l, symRows(u, [[0.75, 22.8], [0, 24.6]]), -0.9, 0.55, true)
      panel(win, l, [[u - 0.3, 21.9], [u + 0.3, 21.9], [u + 0.3, 22.75], [u - 0.3, 22.75]], 0.42)
    }
    if (detail) for (const sx of [-1, 1]) for (const sy of [-1, 1]) prism(dark, octagon(tx + sx * 1.58, yc + sy * 1.58, 0.05), 25.6, 27.3)
    // the ball and the gilt banner vane
    prism(dark, pole(tx, yc, 0.05), TIP - 0.2, TIP + 1.9)
    ball(dark, tx, yc, TIP + 0.1, detail ? 0.2 : 0.24, 6)
    if (detail) {
      panel(dark, faceAt(0, yc, 0, -1), [[tx, TIP + 1.0], [tx + 0.7, TIP + 1.0], [tx + 0.7, TIP + 1.5], [tx, TIP + 1.5]], 0.02)
      panel(dark, faceAt(0, yc, 0, 1), [[-tx - 0.7, TIP + 1.0], [-tx, TIP + 1.0], [-tx, TIP + 1.5], [-tx - 0.7, TIP + 1.5]], 0.02)
    }
  }

  // ---- the centre of the south front ----------------------------------------------
  {
    const f = faceAt(0, YF, 0, -1), a = faceAt(0, YA, 0, -1), DA = YF - YA
    faceBox(dark, f, CX0, CX1, 0, 1.02, 0.12, 0, false)
    for (const z of detail ? [2.75, 3.4] : [2.8]) for (const [p, q] of [[CX0, CX0 + 2 * BW + 0.35], [CX1 - 2 * BW - 0.35, CX1]]) faceBox(dark, f, p, q, z, z + (detail ? 0.16 : 0.22), 0.1, 0)
    // the arcade: five round arches standing out before the wall, the balcony with the coloured frieze on top
    const ZA = 4.9, AR = 1.3, ZS = 5.7
    for (let b = 0; b < 5; b++) {
      const u = CX0 + (b + 0.5) * BW, hole = archRows(u, AR, ZA, ZS, 0.5, seg)
      wallWithHole(brick, a, u - BW / 2, u + BW / 2, ZA, 7.9, hole)
      tunnel(brick, a, hole, 0, -DA)
      // the arch's ring of dark bricks
      const o = archRows(u, AR + 0.26, ZA, ZS, 0.5, seg)
      for (let r = 1; r < o.length - 1; r++) for (const s of [0, 1] as const) {
        const A: XY = [o[r][s], o[r][2]], B: XY = [o[r + 1][s], o[r + 1][2]], C: XY = [hole[r + 1][s], hole[r + 1][2]], D: XY = [hole[r][s], hole[r][2]]
        panel(dark, a, s ? [D, A, B, C] : [A, D, C, B], 0.07)
      }
      light(f, u, b === 2 ? 0.001 : 0.45, 1.1, 1.9, 0.5, sw)
      if (b !== 2) for (const s of [-1, 1]) ringed(f, u + s * 0.6, 0.38, 3.7, 5.75, 0.5, sw, 0.15)
      if (b !== 2 && detail) for (const s of [-1, 1]) faceBox(brick, f, u + s * 0.6 - 0.38, u + s * 0.6 + 0.38, 5.0, 5.14, 0.18, 0.06)
    }
    // the piers' undersides, on pale stone consoles; the portal's two stand on columns
    for (let k = 0; k <= 5; k++) {
      const u = CX0 + k * BW, p = Math.max(CX0, u - (BW / 2 - AR)), q = Math.min(CX1, u + (BW / 2 - AR))
      poly(brick, [fp(a, p, ZA, -DA), fp(a, q, ZA, -DA), fp(a, q, ZA, 0), fp(a, p, ZA, 0)], [0, 0, -1])
      if (k === 2 || k === 3) {
        const c = fp(a, u, 0, -0.36)
        prism(slate, rect(c[0] - 0.42, c[0] + 0.42, c[1] - 0.42, YF), 0, 2.6)
        prism(brick, octagon(c[0], c[1], 0.27), 2.6, 4.45, false)
        loft(dark, [at(octagon(c[0], c[1], 0.27), 4.45), at(octagon(c[0], c[1], 0.4), ZA)])
      } else if (k > 0 && k < 5) {
        bandSlab(stone, f, [[u - 0.25, u + 0.25, 4.45], [u - 0.25, u + 0.25, ZA]], 0, DA - 0.05, true)
        bandSlab(stone, f, [[u - 0.22, u + 0.22, 4.0], [u - 0.22, u + 0.22, 4.45]], 0, DA * 0.5, true)
      }
    }
    frieze(f, CX0, CX1, DA + 0.08)
    for (const z of [7.72, 8.6]) faceBox(dark, f, CX0, CX1, z, z + 0.2, DA + 0.16, 0)
    // the portal: the doors under their round arch, the rose window over them
    {
      const u = AX, rows = archRows(u, 0.95, 1.5, 3.9, 0.5, seg)
      faceBox(brick, f, u - 1.25, u + 1.25, 0, 5.15, 0.2, 0)
      band(dark, f, rows, 0.26)
      for (const s of [-1, 1]) light(f, u + s * 0.42, 0.28, 3.4, 4.0, 0.5, sw, 0.32)
      const rose = (r: number, off: number, p: Part, m: number) => { const c: V3[] = []; for (let k = 0; k < m; k++) c.push(fp(f, u + r * Math.cos((2 * Math.PI * k) / m), 5.95 + r * Math.sin((2 * Math.PI * k) / m), off)); poly(p, c, f.n) }
      rose(0.72, 0.06, dark, detail ? 16 : 8); rose(0.55, 0.12, win, detail ? 16 : 8)
      // the steps up to it, between stepped pedestals
      const n = detail ? 7 : 4, y0 = YA - 2.3, y1 = YF - 0.2
      prism(stone, rect(u - 2.9, u + 2.9, y0 - 0.7, YA), 0, 0.5)
      for (let k = 0; k < n; k++) prism(stone, rect(u - 1.2, u + 1.2, y0 + ((YA - 0.2 - y0) * k) / n, y1), 0.4, 0.5 + (1.0 * (k + 1)) / n)
      for (const s of [-1, 1]) prism(stone, rect(u + s * 1.65 - 0.43, u + s * 1.65 + 0.43, y0 + 0.5, YA - 0.1), 0, 1.15)
    }
    // the two floors of window groups between piers that carry the statues
    for (let b = 0; b < 5; b++) {
      const u = CX0 + (b + 0.5) * BW
      for (const [z0, zs] of [[9.15, 10.5], [11.75, 13.25]]) {
        if (b === 2 && z0 < 10) { ringed(f, u, 0.5, 9.0, 9.7, 1, sw, 0.3); continue }
        for (let k = -1; k <= 1; k++) if (detail) ringed(f, u + k * 0.84, 0.31, z0, zs, 0.5, 4, 0.08); else light(f, u + k * 0.84, 0.32, z0, zs)
      }
    }
    for (let k = 1; k <= 4; k++) faceBox(brick, f, CX0 + k * BW - 0.3, CX0 + k * BW + 0.3, 8.6, 14.0, 0.25, 0, false)
    for (const z of [11.15, 13.95]) faceBox(dark, f, CX0, CX1, z, z + 0.2, 0.33, 0)
    faceBox(dark, f, CX0, CX1, 19.55, 19.8, 0.2, 0)
    if (detail) for (let u = CX0 + 0.25; u < CX1 - 0.2; u += 0.5) faceBox(dark, f, u - 0.1, u + 0.1, 19.8, 20.2, 0.22, 0)
    // the five relief gables: dark copings, a pointed window of three lights under an arch
    for (let b = 0; b < 5; b++) {
      const u = CX0 + (b + 0.5) * BW
      bandSlab(brick, f, symRows(u, [[BW / 2, 14.15], [BW / 2, 15.9], [0, 18.9]]), 0, 0.3)
      bandSlab(dark, f, symRows(u, [[BW / 2, 15.9], [BW / 2, 16.2], [0, 19.45]]), 0, 0.22)
      // the cresting bar on the coping's edge
      for (const s of [-1, 1]) {
        const A: XY = [u + s * BW / 2, 15.95], B: XY = [u, 19.0], C: XY = [u, 19.4], D: XY = [u + s * BW / 2, 16.35]
        panel(dark, f, s > 0 ? [A, D, C, B] : [A, B, C, D], 0.38)
      }
      if (b === 2) {
        const disc = (r: number, off: number, p: Part) => { const c: V3[] = [], m = detail ? 16 : 10; for (let k = 0; k < m; k++) c.push(fp(f, u + r * Math.cos((2 * Math.PI * k) / m), 15.75 + r * Math.sin((2 * Math.PI * k) / m), off)); poly(p, c, f.n) }
        disc(1.08, 0.36, dark); disc(0.86, 0.42, stone)
        if (detail) panel(brick, f, [[u - 0.4, 16.2], [u - 0.4, 15.6], [u, 15.15], [u + 0.4, 15.6], [u + 0.4, 16.2]], 0.48)
      } else {
        if (detail) {
          const o = archRows(u, 1.22, 14.3, 15.3, 0.75, 8), i = archRows(u, 1.04, 14.3, 15.3, 0.75, 8)
          for (let r = 0; r < o.length - 1; r++) for (const s of [0, 1] as const) {
            const A: XY = [o[r][s], o[r][2]], B: XY = [o[r + 1][s], o[r + 1][2]], C: XY = [i[r + 1][s], i[r + 1][2]], D: XY = [i[r][s], i[r][2]]
            panel(dark, f, s ? [D, A, B, C] : [A, D, C, B], 0.36)
          }
          for (const s of [-1, 1]) light(f, u + s * 0.68, 0.22, 14.4, 15.1, 0.5, 4, 0.36)
        }
        light(f, u, detail ? 0.3 : 0.5, 14.4, detail ? 16.0 : 15.7, 1, sw, 0.36)
      }
      if (detail) { const c: V3[] = []; for (let k = 0; k < 8; k++) c.push(fp(f, u + 0.24 * Math.cos((Math.PI * k) / 4), 17.75 + 0.24 * Math.sin((Math.PI * k) / 4), 0.36)); poly(dark, c, f.n) }
    }
    // blind lancets on the attic between the gables
    if (detail) for (let k = 0; k <= 5; k++) for (const s of k === 0 ? [1] : k === 5 ? [-1] : [-1, 1]) band(dark, f, archRows(CX0 + k * BW + s * 0.42, 0.16, 18.0, 18.9, 0.5, 4), 0.06)
    // statues on corbels on the piers, crocketed canopies over them
    for (let k = 1; k <= 4; k++) {
      const u = CX0 + k * BW, d = 0.3
      bandSlab(dark, f, symRows(u, [[0.14, 13.2], [0.36, 13.85], [0.36, 14.4]]), 0, 0.95)
      if (detail) {
        bandSlab(green, f, symRows(u, [[0.36, 14.4], [0.42, 15.2], [0.34, 15.9], [0.3, 16.25]]), d + 0.1, d + 0.58) // cloak
        bandSlab(green, f, symRows(u, [[0.16, 16.25], [0.24, 16.4], [0.2, 16.55]]), d + 0.2, d + 0.5) // shoulders
        ball(green, ...(fp(f, u, 16.75, d + 0.35) as [number, number, number]), 0.16, 8)
        faceBox(green, f, u + 0.25, u + 0.38, 15.2, 15.9, d + 0.72, d + 0.35) // an arm with a staff or sword
      } else bandSlab(green, f, symRows(u, [[0.38, 14.4], [0.42, 15.4], [0.3, 16.3], [0.2, 16.95]]), d + 0.05, d + 0.6)
      bandSlab(dark, f, symRows(u, [[0.1, 17.1], [0.3, 17.5], [0, 19.5]]), 0, 0.6)
    }
  }

  // ---- the lucarnes on the centre roof ---------------------------------------
  {
    const f = faceAt(0, YF, 0, -1), zb = CTOP - 0.1
    roofSlab(brick, f, symRows(AX, [[1.75, zb], [1.75, 22.9], [0, 25.6]]), -0.6, 0.1)
    roofSlab(dark, f, symRows(AX, [[1.9, 22.8], [0, 25.9]]), -0.5, 0.02)
    roofSlab(slate, f, symRows(AX, [[1.6, zb], [1.6, 22.7], [0, 25.2]]), -4.6, -0.5)
    for (const [r, off, p] of [[0.8, 0.16, dark], [0.6, 0.22, win]] as [number, number, Part][]) {
      const c: V3[] = [], m = detail ? 12 : 8
      for (let k = 0; k < m; k++) c.push(fp(f, AX + r * Math.cos((2 * Math.PI * k) / m), 23.4 + r * Math.sin((2 * Math.PI * k) / m), off))
      poly(p, c, f.n)
    }
    for (const s of [-1, 0, 1]) light(f, AX + s * 0.8, 0.28, 20.95, 22.0, 0.5, sw, 0.16)
    for (const s of [-1, 1]) {
      const c = fp(f, AX + s * 1.85, 0, -0.1)
      prism(brick, octagon(c[0], c[1], 0.22), zb, 23.6, false)
      loft(slate, [at(octagon(c[0], c[1], 0.28), 23.6), at(octagon(c[0], c[1], 0), 25.2)])
      poly(slate, at([...octagon(c[0], c[1], 0.28)].reverse() as XY[], 23.6), [0, 0, -1])
    }
    prism(dark, octagon(AX, YF + 0.2, 0.08), 25.6, 27.4)
    if (detail) ball(dark, AX, YF + 0.2, 27.0, 0.22, 6)
    // two small dormers beside it
    const k = (CRIDGE - CTOP) / 6.65
    for (const s of [-1, 1]) {
      const d = 1.1, z = CTOP + d * k - 0.3, u = AX + s * 5.5
      bandSlab(slate, f, symRows(u, [[0.5, z], [0.5, z + 1.1]]), -d - 1.2, -d + 0.35)
      bandSlab(slate, f, symRows(u, [[0.75, z + 1.0], [0, z + 2.7]]), -d - 1.8, -d + 0.55, true)
      panel(win, f, [[u - 0.3, z + 0.3], [u + 0.3, z + 0.3], [u + 0.3, z + 0.95], [u - 0.3, z + 0.95]], -d + 0.42)
      if (detail) { const c = fp(f, u, 0, -d + 0.3); prism(dark, octagon(c[0], c[1], 0.035), z + 2.6, z + 3.9) }
    }
  }

  return [
    { part: brick, material: finish('staendehaus-brick', 0xa95c45) },
    { part: slate, material: finish('staendehaus-slate', 0x58555b) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('staendehaus-bronze', 0x6c9e8a, 0.6) },
    { part: stone, material: finish('staendehaus-terracotta', 0xd6c2a4) },
    { part: glass, material: { ...PALETTE.glass, color: 0x8ba6b6 } }, // the court's glass roof; its name keeps it dark at night
  ]
}

if (import.meta.main) {
  await writeModel('Ständehaus, Rostock', 'rostock-staendehaus.glb', build(false), 6500, 250_000, 'generators/rostock-staendehaus.ts')
  await writeModel('Ständehaus, Rostock', 'rostock-staendehaus.detail.glb', build(true), 40_000, 1_500_000, 'generators/rostock-staendehaus.ts')
}
