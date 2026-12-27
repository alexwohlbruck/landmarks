/**
 * Schwerin Hauptbahnhof, Grunthalplatz 4: the station building of 1889-90,
 * a long, low historicist block in buff (yellow) facing brick banded with
 * red-brown brick and terracotta, facing east onto the Grunthalplatz. In
 * the middle the entrance hall under an east-west barrel roof, its front a
 * great round-headed lunette in a stepped arch between two square turrets
 * with octagonal domed lanterns (two more turrets at the platform side);
 * one-storey wings of tall round-arched windows with roundels, a pierced
 * parapet and pinnacles; at each end a two-storey corner pavilion under a
 * curved slate mansard with dormers, pinnacles on every pilaster and two
 * chimneys. A one-storey vestibule porch stands before the hall, a glazed
 * veranda with a lean-to zinc roof before the north wing, a raised terrace
 * before the south wing and a stone terrace south of the south pavilion.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-hauptbahnhof.ts
 * Writes models/schwerin-hauptbahnhof.glb (Low) and
 * models/schwerin-hauptbahnhof.detail.glb (High).
 *
 * Frame: x east, y north, z up, metres, bearing 0 (the OSM outline's long
 * edges run at 359.2-0.8 deg). Origin = area centroid of OSM way/49042737,
 * 11.4079878 E, 53.6343803 N. y = 0 is the lowest map terrain under the
 * footprint (Mapterhorn, the north pavilion's north-east corner, about
 * 48.0 m); the square in front lies at about +0.3, the platforms and the
 * terraces at +3.0 to +3.2 (the building's floor). Elevation 0. The walls
 * on the west (platform) side and under the terraces run plain down to 0.
 *
 * Sources
 * - OSM way/49042737 (outline) and its building:parts 218296483 (north
 *   link), 218296505 / 218296509 (pavilions), 218296517 (south-wing
 *   terrace), 218296521 / 218296530 (wings), 218296525 (south stone
 *   terrace), 218296551 (hall), 218296584 (porch). OSM height=12 is wrong
 *   (the pavilions reach 18 m); heights come from the DOM.
 * - © GeoBasis-DE/M-V: DOM1 1 m surface model (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs), DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dgm_wcs) and the 20 cm digital
 *   orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop). DOM heights
 *   map to model z by -1.56 m (DOM ground_min 46.44 against the map's 48.0).
 * - Photos (Wikimedia Commons):
 *   p21 "Schwerin, der Hauptbahnhof, Bild 2.jpg", Dguendel, CC BY 4.0
 *     (frontal hall, scale 34 px/m checked against the DOM porch and parapet)
 *   p20 "Schwerin, der Hauptbahnhof, Bild 1.jpg", Dguendel, CC BY 4.0 (south pavilion)
 *   p19 "Schwerin, Hauptbahnhof.jpg", Jonas Rogowski, CC BY-SA 3.0 (high, from the south-east)
 *   p12 "ESML Schwerin Hauptbahnhof 2012.jpg", Elisabeth S. Meyer-Lassahn, CC BY-SA 3.0 (high, south-east)
 *   p9  "ESML Schwerin Hauptbahnhof Grunthal-Platz.jpg", Elisabeth S. Meyer-Lassahn, CC BY-SA 3.0
 *   p2  "Hauptbahnhof Schwerin.jpg", Spock1801, CC BY-SA 4.0 (night)
 *   p1  "Schwerin Hauptbahnhof mit Brunnen.jpg", Fridolin freudenfett, CC BY-SA 4.0 (2022)
 *   p14 "(20260418 172317654 HDR) Schwerin Saturday afternoon.jpg", Roy Zuo, CC BY-SA 4.0 (2026)
 *   p3  "Schwerin Hauptbahnhof.JPG", Busbahnhof, CC BY-SA 3.0
 *   p4  "Schwerin Hauptbahnhof (Central Station).JPG", Tmv23, CC BY-SA 3.0
 *   p5  "DE Schwerin HBF.JPG", Digr, CC BY 3.0
 *   p10 "Clp 20060728 Bf Schwerin Hbf EG.jpg", Christian Liebscher (Platte), CC BY-SA 3.0
 *   p16 "Bombardier Talent 2 in Schwerin.jpg", Metrophil44, CC BY-SA 3.0 (a glimpse of the west face)
 *   p6-p8 "17-05-20-Paulskirche Schwerin Ausblick RR70128-30.jpg", Ralf Roletschek, CC BY 3.0 de (roofs from afar)
 *
 * Measured (DOM, model z): floor and terraces 3.15-3.2; wing parapet 9.85,
 * wing roof ridge 12.55 at x = -1.1; pavilion cornice 13.65, mansard
 * plateau 18.15, chimneys 20.2; hall side walls 14.35, barrel crown 17.15;
 * turret lanterns >= 17.65 (1 m cells read thin tops low; tips from p21);
 * porch roof 8.05 -> 7.45; veranda roof 9.0 -> 7.35; north link 7.45.
 * From the photos (p21 scale): turrets 2.2 m square, lunette 7.5 m wide
 * springing at 9.65, porch windows 5.3-6.8 and doors 0.3-3.0, wing windows
 * 1.9 m wide to 7.35, parapet pinnacles to 11.0, turret gablets 14.9-15.7,
 * lantern cornice 16.8, cap to 18.1, finial 18.6.
 * Counted: 5 arched windows per wing face, roundels over the wing
 * pilasters, 6 parapet pinnacles per wing face, 3 hall pinnacles a side,
 * pavilion east face 1 big arch + 3 upper windows, long faces 3 bays of
 * 3 upper windows, 3 dormers on the long and 2 on the short mansard faces.
 * Ground: the granite plinth of the pavilions rises with the street from
 * 0.9 (1.5 at the south pavilion) on the square to 2.95 on the platform side.
 * Estimated: the pavilions' bay widths and window sizes (p19/p20 at an
 * angle), the mansard's curve, dormer sizes.
 * Invented / plain: the west (platform) faces repeat the east faces' bays
 * (no clear licensed photo of them; p16 shows arched windows there); the
 * rear turrets and rear lunette copy the front; the north link (way
 * 218296483) is a plain block with a few windows; the inner faces of the
 * pavilions are plain above the wing roofs.
 * Left out: the modern glass canopy before the porch and veranda (thin,
 * not in the DOM), signs, lamps, the platform canopies (5 m and more to the
 * west, separate OSM roofs, not touching the building), the tunnel.
 * Colours from the sunlit photos: buff brick 0xa88a64 (ochre-brown) (p19/p21), red-brown
 * bands 0x87493a, dark slate lower and zinc upper mansards, light zinc barrel and lean-to
 * roofs, grey granite terrace and base course. Not the batch's red brick:
 * this is yellow facing brick.
 * Night: windows and doors glow (`window`). No floodlighting in the
 * licensed evidence.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Levels (model z) ======================================================
const G = 0.3 // the square in front
const FL = 3.2 // floor, platforms, terraces
const T_TOP = 3.15 // terrace tops
// The website draws the map terrain unfilled and smoothed (Mapterhorn, read with
// tools/terrain.ts grid): about 0.8-1.0 before the porch, 1.1-1.2 at the foot of the
// wing terrace's stair, and a hump of 3.4-3.6 over the south stone terrace. Those
// tops are lifted just above it, so no grass shows through them.
const PB = 1.1 // porch base course top (the DGM street is 0.33)
const SB = 1.3 // the wing terrace stair's lowest tread
const ST_TOP = 3.68 // the south stone terrace (the DGM gives 3.1)
// drawn ground (+0.0) along the pavilions' long faces, x = -10..11 by 1 m
const PLINTH_S = [2.25, 2.65, 3.05, 3.15, 3.15, 3.05, 2.85, 2.75, 2.65, 2.55, 2.35, 2.15, 2.05, 1.95, 1.75, 1.55, 1.45, 1.25, 1.25, 1.25, 1.25, 1.25]
const PLINTH_N = [3.55, 3.45, 3.35, 3.25, 2.95, 2.85, 2.65, 2.45, 2.25, 2.05, 1.95, 1.85, 1.75, 1.65, 1.45, 1.35, 1.15, 1.05, 0.95, 0.85, 0.85, 0.85]
const W_COR = 8.6, W_PAR = 9.85, W_RIDGE = 12.55 // wings
const P_COR = 13.65, P_BREAK = 16.6, P_TOP = 18.15 // pavilions
const H_SIDE = 14.35, H_CROWN = 17.15 // hall
const BR = 10.92, BZ = 6.23, HY = 0.5 // barrel radius, centre height, axis y

// ===== Plan ==================================================================
const PX0 = -9.5, PX1 = 10.5 // pavilions
const SPY: [number, number] = [-37.9, -25.4], NPY: [number, number] = [26.2, 38.7]
const WX0 = -9.4, WX1 = 7.2 // wings
const HX0 = -11.6, HX1 = 9.1, HY0 = -6.6, HY1 = 7.6 // hall
const TW = 2.2 // turret width
const FRX = HX1 - TW, BKX = HX0 + TW // frontispiece / back block inner faces

export function buildHauptbahnhof(detail: boolean) {
  const K = makeKit(detail)
  const buff = new Part(), red = new Part(), slate = new Part(), zinc = new Part(), win = new Part(), stone = new Part()
  const ARC = detail ? 8 : 5

  const fE = (x: number, y0: number, y1: number) => face([x, y0], [x, y1])
  const fW = (x: number, y0: number, y1: number) => face([x, y1], [x, y0])
  const fS = (y: number, x0: number, x1: number) => face([x0, y], [x1, y])
  const fN = (y: number, x0: number, x1: number) => face([x1, y], [x0, y])
  const at = (F: Face, s: number, d = 0): XY => [F.a[0] + F.t[0] * s + F.o[0] * d, F.a[1] + F.t[1] * s + F.o[1] * d]

  /** A pinnacle: square shaft w wide from z0 to z1, a red band, a pyramid cap ch tall. */
  function pin(x: number, y: number, z0: number, z1: number, w: number, ch: number, bottom = false) {
    K.box(buff, x - w / 2, x + w / 2, y - w / 2, y + w / 2, z0, z1, bottom ? '' : 'b')
    if (detail) {
      K.box(red, x - w / 2 - 0.05, x + w / 2 + 0.05, y - w / 2 - 0.05, y + w / 2 + 0.05, z1 - 0.5, z1 - 0.3, '')
      // gablets on the four faces
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
        const F = face([x + dy * w / 2 + dx * w / 2, y - dx * w / 2 + dy * w / 2], [x - dy * w / 2 + dx * w / 2, y + dx * w / 2 + dy * w / 2])
        poly(buff, [F.P(0, z1, 0.02), F.P(F.L, z1, 0.02), F.P(F.L / 2, z1 + w * 0.6, 0.02)], F.N)
        poly(red, [F.P(0, z1, 0.02), F.P(F.L / 2, z1 + w * 0.6, 0.02), F.P(F.L / 2, z1 + w * 0.6, -w / 2), F.P(0, z1, -w / 2)], [F.N[0] - F.t[0], F.N[1] - F.t[1], 0.8])
        poly(red, [F.P(F.L / 2, z1 + w * 0.6, 0.02), F.P(F.L, z1, 0.02), F.P(F.L, z1, -w / 2), F.P(F.L / 2, z1 + w * 0.6, -w / 2)], [F.N[0] + F.t[0], F.N[1] + F.t[1], 0.8])
      }
      K.lathe(red, x, y, [[w * 0.5, z1 + 0.15], [0.0, z1 + ch]], 8)
      K.lathe(buff, x, y, [[0.001, z1 + ch - 0.05], [0.12, z1 + ch + 0.08], [0.0, z1 + ch + 0.25]], 6)
    } else {
      K.lathe(red, x, y, [[w * 0.72, z1], [0.0, z1 + ch]], 4)
    }
  }

  /** A round-headed window with (detail) a red archivolt and a stone sill. */
  function arched(F: Face, s: number, w: number, sill: number, spring: number, band = true, d = 0.06) {
    K.archPane(win, F, s, w, sill, spring, d, detail ? 8 : 4)
    if (detail) {
      if (band) K.archBand(red, F, s, w + 0.04, spring, 0.22, 0.1, 8)
      K.fbox(stone, F, s - w / 2 - 0.12, s + w / 2 + 0.12, sill - 0.16, sill, 0, 0.12, 'k')
      if (w > 1.2) {
        // a mullion and a transom at the springing
        K.fbox(buff, F, s - 0.06, s + 0.06, sill, spring + w / 2 - 0.05, d, d + 0.05, 'k')
        K.fbox(buff, F, s - w / 2, s + w / 2, spring - 0.06, spring + 0.06, d, d + 0.05, 'k')
      }
    }
  }
  /** A terracotta roundel: red disc (detail: ring and buff boss). */
  function roundel(F: Face, s: number, h: number, r: number, d = 0.06) {
    K.disc(red, F, s, h, r, d, detail ? 12 : 6)
    if (detail) K.disc(buff, F, s, h, r * 0.45, d + 0.05, 8)
  }
  /** An iron railing: posts and a top rail (the kit's in detail). */
  function rail(a: XY, b: XY, z: number, h: number, step: number) {
    if (detail) { K.railing(slate, a, b, z, h, step); return }
    const F = face(a, b), n = Math.max(1, Math.round(F.L / 3))
    K.fbox(slate, F, 0, F.L, z + h - 0.12, z + h, -0.1, 0)
    for (let k = 0; k <= n; k++) { const c = Math.min(Math.max((F.L * k) / n, 0.06), F.L - 0.06); K.fbox(slate, F, c - 0.06, c + 0.06, z, z + h - 0.12, -0.1, 0, 't') }
  }
  /** Horizontal red band on a face from s0 to s1. */
  const bandF = (F: Face, s0: number, s1: number, h0: number, h1: number, d = 0.08) => K.fbox(red, F, s0, s1, h0, h1, 0, d, 'k')
  /** A pilaster: buff strip proud p, with red stripes in detail. */
  function pilaster(F: Face, s: number, w: number, h0: number, h1: number, p = 0.2, floor = 0) {
    K.fbox(buff, F, s - w / 2, s + w / 2, h0, h1, 0, p, 'kb')
    // stripes only above the ground: the platform side stands about 3 m higher
    const from = Math.max(floor, F.N[0] < -0.5 ? 3.1 : 0)
    if (detail) for (let h = h0 + 0.9; h < h1 - 0.4; h += 1.1) if (h > from) K.fbox(red, F, s - w / 2 - 0.02, s + w / 2 + 0.02, h, h + 0.16, p, p + 0.04, 'k')
  }

  // ===== Pavilions ==========================================================
  for (const [y0, y1, south] of [[SPY[0], SPY[1], true], [NPY[0], NPY[1], false]] as [number, number, boolean][]) {
    const ring: XY[] = [[PX0, y0], [PX1, y0], [PX1, y1], [PX0, y1]]
    K.prism(buff, ring, 0, P_COR, { top: null })
    // granite plinth from the street: 0.9 on the square, rising with the
    // ground to just under the floor band on the platform side
    // kept 0.1 over the map's drawn (smoothed) ground along the long faces (PLINTH_S/N)
    const pe = south ? 1.5 : 0.9, tab = south ? PLINTH_S : PLINTH_N
    const ph = (x: number) => {
      const c = Math.min(20.999, Math.max(0, x + 10)), i = Math.floor(c), f = c - i
      return Math.max(pe + (2.95 - pe) * (PX1 - x) / (PX1 - PX0), tab[i] * (1 - f) + tab[i + 1] * f + 0.1)
    }
    const hE = Math.max(ph(PX1), south ? 2.2 : 0.95), hW = Math.max(ph(PX0), south ? 3.15 : 3.65)
    const PD = 0.12 // proud of the floor band where the plinth reaches it
    K.fbox(stone, fE(PX1, y0, y1), -PD, y1 - y0 + PD, 0, hE, 0, PD, 'kb')
    K.fbox(stone, fW(PX0, y0, y1), -PD, y1 - y0 + PD, 0, hW, 0, PD, 'kb')
    const sx = [PX0, ...Array.from({ length: detail ? 19 : 10 }, (_, i) => (detail ? -9 + i : -9 + 2 * i)), PX1]
    const hx = (x: number) => (x === PX1 ? hE : x === PX0 ? hW : ph(x))
    for (const [yy, o] of (south ? [[y1, PD]] : [[y0, -PD], [y1, PD]]) as [number, number][]) {
      const Fp = o < 0 ? face([PX0, yy], [PX1, yy]) : face([PX1, yy], [PX0, yy])
      const sAt = (x: number) => (o < 0 ? x - PX0 : PX1 - x)
      const top: XY[] = sx.map((x: number): XY => [sAt(x), hx(x)])
      const pts: XY[] = [[0, 0], [PX1 - PX0, 0], ...(o < 0 ? top.slice().reverse() : top)]
      K.fpoly(stone, Fp, pts, PD)
      for (let i = 0; i + 1 < sx.length; i++) {
        const xa = sx[i], xb = sx[i + 1], za = hx(xa), zb = hx(xb)
        poly(stone, [[xa, yy, za], [xb, yy, zb], [xb, yy + o, zb], [xa, yy + o, za]], [-(zb - za) / (xb - xa), 0, 1])
      }
    }
    K.band(red, ring, 0, 0.07, FL - 0.2, FL + 0.1)
    K.band(red, ring, 0, 0.07, 7.75, 8.05)
    K.band(red, ring, 0, 0.07, 12.35, 13.0, { top: null })
    K.band(buff, ring, 0, 0.42, 13.0, P_COR)
    if (detail) K.band(red, ring, 0.42, 0.5, 13.3, 13.45, { top: null })
    const L = PX1 - PX0, D = y1 - y0
    const E = fE(PX1, y0, y1), W = fW(PX0, y0, y1)
    const outer = south ? fS(y0, PX0, PX1) : fN(y1, PX0, PX1)
    const inner = south ? fN(y1, PX0, PX1) : fS(y0, PX0, PX1)
    // short faces (east, west): a central bay 6 m wide
    for (const F of [E, W]) {
      const c = D / 2
      for (const s of [0.45, c - 3.0, c + 3.0, D - 0.45]) pilaster(F, s, 0.9, 0.9, 13.0, 0.2, ph(at(F, s, 0)[0]) + 0.15)
      arched(F, c, 3.1, 3.6, 5.95)
      if (detail) K.archBand(red, F, c, 3.5, 5.95, 0.3, 0.14, 8)
      for (const sc of [(0.9 + c - 3.3) / 2, (c + 3.3 + D - 0.9) / 2]) for (const g of [-0.45, 0.45]) roundel(F, sc + g, 6.6, 0.36)
      for (const g of [-1.35, 0, 1.35]) arched(F, c + g, 0.85, 9.1, 11.2)
      if (detail && F === E) for (const sc of [(0.9 + c - 3.3) / 2, (c + 3.3 + D - 0.9) / 2]) K.archPane(win, F, sc, 1.1, 0.9, 1.75, 0.06, 6)
    }
    // the long outer face: three bays of three upper windows, a door with a clock in the middle
    {
      const F = outer, c = L / 2
      for (const s of [0.45, c - 2.8, c + 2.8, L - 0.45]) pilaster(F, s, 0.9, 0.9, 13.0, 0.2, south ? ST_TOP : ph(at(F, s, 0)[0]) + 0.15)
      for (const sc of [(0.9 + c - 3.2) / 2, (c + 3.2 + L - 0.9) / 2]) {
        arched(F, sc, 1.6, 3.8, 6.3)
        for (const g of [-1.6, 1.6]) roundel(F, sc + g, 6.7, 0.34)
        for (const g of [-1.3, 0, 1.3]) arched(F, sc + g, 0.85, 9.1, 11.2)
        if (detail) for (const g of [-1.7, 1.7]) K.archPane(win, F, sc + g, 0.9, 1.0, 1.75, 0.06, 6)
      }
      arched(F, c, 2.2, FL + 0.15, 5.6)
      K.disc(stone, F, c, 7.2, 0.38, 0.08, detail ? 14 : 8)
      for (const g of [-1.3, 0, 1.3]) arched(F, c + g, 0.85, 9.1, 11.2)
    }
    // pinnacles on every pilaster
    const pz0 = P_COR - 0.6, pz1 = P_COR + 1.65, pw = 0.8, pc = detail ? 1.2 : 1.35
    const pins: XY[] = [[PX0 + 0.4, y0 + 0.4], [PX1 - 0.4, y0 + 0.4], [PX1 - 0.4, y1 - 0.4], [PX0 + 0.4, y1 - 0.4]]
    for (const F of [E, W]) for (const s of [D / 2 - 3.0, D / 2 + 3.0]) pins.push(at(F, s, 0.0))
    for (const s of [L / 2 - 2.8, L / 2 + 2.8]) pins.push(at(outer, s, 0.0))
    for (const p of pins) pin(p[0], p[1], pz0, pz1, pw, pc)
    // the mansard: a convex slate bell to the break, then a low zinc hip to the plateau
    const steps = detail ? 5 : 3, k = 1.6
    K.loftRoof(slate, PX0, PX1, y0, y1, P_COR, P_BREAK - P_COR, { w: k, e: k, s: k, n: k }, (t: number) => 1 - (1 - t) * (1 - t), steps, null)
    K.loftRoof(zinc, PX0 + k, PX1 - k, y0 + k, y1 - k, P_BREAK, P_TOP - P_BREAK, { w: 3.8, e: 3.8, s: 3.0, n: 3.0 }, (t: number) => t, 1, zinc)
    if (detail) K.band(zinc, [[PX0 + k, y0 + k], [PX1 - k, y0 + k], [PX1 - k, y1 - k], [PX0 + k, y1 - k]], -0.02, 0.1, P_BREAK - 0.05, P_BREAK + 0.1)
    // dormers: 3 on the long faces, 2 on the short ones
    const dorm = (F: Face, s: number) => {
      const w = 1.7, z0 = 14.2, z1 = 16.0, dep = 2.0, d0 = -0.35
      K.fbox(zinc, F, s - w / 2, s + w / 2, z0, z1, d0 - dep, d0, 'kb')
      // a small gable roof
      const P = F.P
      poly(slate, [P(s - w / 2 - 0.12, z1, d0 + 0.1), P(s, z1 + 0.55, d0 + 0.1), P(s, z1 + 0.55, d0 - dep), P(s - w / 2 - 0.12, z1, d0 - dep)], [-F.t[0] * 0.55, -F.t[1] * 0.55, 0.97])
      poly(slate, [P(s, z1 + 0.55, d0 + 0.1), P(s + w / 2 + 0.12, z1, d0 + 0.1), P(s + w / 2 + 0.12, z1, d0 - dep), P(s, z1 + 0.55, d0 - dep)], [F.t[0] * 0.55, F.t[1] * 0.55, 0.97])
      const e = w / 2 + 0.12
      poly(zinc, [P(s - e, z1, d0 + 0.1), P(s + e, z1, d0 + 0.1), P(s, z1 + 0.55, d0 + 0.1)], F.N)
      poly(zinc, [P(s - e, z1, d0 - dep), P(s + e, z1, d0 - dep), P(s, z1 + 0.55, d0 - dep)], [-F.N[0], -F.N[1], 0])
      poly(slate, [P(s - e, z1, d0 + 0.1), P(s + e, z1, d0 + 0.1), P(s + e, z1, d0 - dep), P(s - e, z1, d0 - dep)], [0, 0, -1])
      for (const g of [-0.38, 0.38]) K.pane(win, F, s + g, 0.55, z0 + 0.6, z1 - 0.2, d0 + 0.06)
    }
    for (const F of [outer, inner]) for (const g of [-5.2, 0, 5.2]) dorm(F, L / 2 + g)
    for (const F of [E, W]) for (const g of [-2.4, 2.4]) dorm(F, D / 2 + g)
    // two chimneys on the plateau
    const yc = (y0 + y1) / 2
    for (const [cx, cy] of [[-1.5, yc - 0.6], [4.0, yc + 0.4]] as XY[]) {
      K.box(buff, cx - 0.45, cx + 0.45, cy - 0.65, cy + 0.65, P_TOP - 1.2, 20.0, 'b')
      K.box(red, cx - 0.55, cx + 0.55, cy - 0.75, cy + 0.75, 20.0, 20.2, '')
    }
  }

  // ===== Wings ==============================================================
  for (const [y0, y1, north] of [[SPY[1], HY0, false], [HY1, NPY[0], true]] as [number, number, boolean][]) {
    K.box(buff, WX0, WX1, y0, y1, 0, W_COR, 'nstb')
    const L = y1 - y0
    for (const F of [fE(WX1, y0, y1), fW(WX0, y0, y1)]) {
      const east = F.N[0] > 0
      const bay = L / 5
      // pilasters at the bay lines, roundels on them, windows between
      for (let i = 0; i <= 5; i++) {
        const s = Math.min(Math.max(i * bay, 0.5), L - 0.5)
        pilaster(F, s, 0.6, 0.0, W_COR - 0.3, 0.18, 1.5)
        if (i > 0 && i < 5 && !(north && east)) roundel(F, s, 7.65, 0.38, 0.24)
      }
      if (!(north && east)) for (let i = 0; i < 5; i++) arched(F, (i + 0.5) * bay, 1.9, 3.6, 6.4)
      if (!(north && east) && east) bandF(F, 0, L, FL - 0.15, FL + 0.1)
      // cornice and pierced parapet
      K.fbox(buff, F, 0, L, W_COR - 0.3, W_COR, 0, 0.32, 'k')
      if (!detail) K.fbox(red, F, 0, L, W_COR, W_PAR, -0.4, 0.1, '')
      else {
        K.fbox(red, F, 0, L, W_COR, W_COR + 0.25, -0.4, 0.12, '')
        K.fbox(red, F, 0, L, W_PAR - 0.25, W_PAR, -0.4, 0.12, '')
        const n = Math.round(L / 0.75)
        for (let i = 0; i <= n; i++) { const s = Math.min(Math.max((i * L) / n, 0.2), L - 0.2); K.fbox(red, F, s - 0.11, s + 0.11, W_COR + 0.25, W_PAR - 0.25, -0.34, 0.06, 'tb') }
        K.fbox(buff, F, 0, L, W_COR + 0.25, W_PAR - 0.25, -0.4, -0.3, 'tb')
      }
      for (let i = 0; i <= 5; i++) { const p = at(F, Math.min(Math.max(i * bay, 0.5), L - 0.5), 0.0); pin(p[0], p[1], W_COR, W_PAR + 0.35, 0.55, 0.8) }
    }
    // the roof deck inside the parapets and a low gable roof, ridge along y
    const rx0 = WX0 + 0.4, rx1 = WX1 - 0.4, rz = W_PAR - 0.4, xr = -1.1
    poly(slate, [[WX0, y0, W_COR], [WX1, y0, W_COR], [WX1, y1, W_COR], [WX0, y1, W_COR]], [0, 0, 1])
    K.box(buff, rx0, rx1, y0, y1, W_COR, rz, 'nstb')
    poly(slate, [[rx0, y0, rz], [xr, y0, W_RIDGE], [xr, y1, W_RIDGE], [rx0, y1, rz]], [-(W_RIDGE - rz), 0, xr - rx0])
    poly(slate, [[xr, y0, W_RIDGE], [rx1, y0, rz], [rx1, y1, rz], [xr, y1, W_RIDGE]], [W_RIDGE - rz, 0, rx1 - xr])
    // skylights on the east slope (p21)
    for (let i = 0; i < 3; i++) {
      const yc = y0 + (L * (i + 0.5)) / 3, x0 = xr + 2.2, x1 = xr + 4.6
      const zAt = (x: number) => W_RIDGE - ((x - xr) * (W_RIDGE - rz)) / (rx1 - xr)
      K.fbox(zinc, face([x1, yc - 0.8], [x1, yc + 0.8]), 0, 1.6, zAt(x1) - 0.2, zAt(x0) + 0.25, -(x1 - x0), 0, 'b')
    }
    // the terrace before the south wing, the veranda before the north wing
    if (!north) {
      const tx1 = 10.3, ty1 = HY0 - 0.25, ry = ty1 - 0.15
      K.box(buff, WX1, tx1, y0, ty1, 0, T_TOP - 0.25, 'wb')
      K.box(stone, WX1, tx1 + 0.08, y0, ty1, T_TOP - 0.25, T_TOP, 'w')
      const F = fE(tx1, y0, ty1)
      K.fbox(stone, F, 0, ty1 - y0, 0, 1.3, 0, 0.08, 'k')
      for (let i = 0; i < 6; i++) K.archPane(win, F, 1.6 + i * 2.85, 1.0, 1.3, 2.2, 0.06, detail ? 6 : 3)
      rail([tx1 + 0.08, y0 + 0.1], [tx1 + 0.08, ry], T_TOP, 1.1, 1.4)
      rail([HX1 + 0.4, ry], [tx1 + 0.08, ry], T_TOP, 1.1, 1.4)
      // the stair down to the square (OSM bump 9.35-11.68 x -24.45..-22.37)
      const ns = detail ? 10 : 5
      for (let i = 0; i < ns; i++) {
        const z = T_TOP - ((T_TOP - SB) * (i + 1)) / (ns + 1), x = tx1 + 0.08 + (1.3 * i) / ns
        K.box(stone, x, x + 1.3 / ns, -24.45, -22.37, 0, z, 'b')
      }
    } else {
      const vx1 = 10.25
      K.box(buff, WX1, vx1, y0, y1, 0, 7.0, 'wbt')
      const F = fE(vx1, y0, y1), n = 8, bay = L / n
      K.fbox(stone, F, 0, L, 0, 1.3, 0, 0.08, 'k')
      bandF(F, 0, L, 3.35, 3.6)
      for (let i = 0; i < n; i++) {
        const s = (i + 0.5) * bay
        K.pane(win, F, s, bay - 0.8, 3.75, 6.55, 0.06)
        if (detail) {
          K.fbox(buff, F, s - 0.06, s + 0.06, 3.75, 6.55, 0.06, 0.11, 'k')
          K.fbox(buff, F, s - (bay - 0.8) / 2, s + (bay - 0.8) / 2, 5.6, 5.7, 0.06, 0.11, 'k')
          K.archPane(win, F, s, 1.0, 1.3, 2.2, 0.06, 6)
        }
      }
      for (let i = 0; i <= n; i++) { const s = Math.min(Math.max(i * bay, 0.35), L - 0.35); pilaster(F, s, 0.6, 0.6, 6.75, 0.15) }
      bandF(F, 0, L, 6.75, 7.0, 0.2)
      // north end face
      const FNn = fN(y1, WX1, vx1)
      K.pane(win, FNn, FNn.L / 2, 1.4, 3.75, 6.55, 0.06)
      // the lean-to zinc roof, 9.0 at the wall to 7.35 at the eave
      const ex = 10.6, zw = 9.0, ze = 7.35, th = 0.15
      const ya = y0 + 0.04, yb = y1 - 0.04
      poly(zinc, [[WX1, ya, zw], [ex, ya, ze], [ex, yb, ze], [WX1, yb, zw]], [zw - ze, 0, ex - WX1])
      poly(zinc, [[ex, ya, ze - th], [ex, yb, ze - th], [ex, yb, ze], [ex, ya, ze]], [1, 0, 0])
      poly(zinc, [[WX1, ya, 7.0], [ex, ya, ze - th], [ex, yb, ze - th], [WX1, yb, 7.0]], [-(ze - th - 7.0), 0, -(ex - WX1)])
      for (const [yy, s] of [[ya, -1], [yb, 1]] as [number, number][]) poly(zinc, [[WX1, yy, 7.0], [ex, yy, ze - th], [ex, yy, ze], [WX1, yy, zw]], [0, s, 0])
    }
  }

  // ===== The hall ===========================================================
  const barrelZ = (y: number) => BZ + Math.sqrt(Math.max(0, BR * BR - (y - HY) * (y - HY)))
  // side walls between the end blocks
  K.box(buff, BKX, FRX, HY0, HY1, 0, H_SIDE, 'ewtb')
  for (const [F, yy] of [[fS(HY0, BKX, FRX), HY0], [fN(HY1, BKX, FRX), HY1]] as [Face, number][]) {
    bandF(F, 0, F.L, H_SIDE - 0.55, H_SIDE - 0.25)
    for (const x of [-5.3, -1.25, 2.8]) {
      const s = Math.abs(x - F.a[0])
      pilaster(F, s, 0.6, W_RIDGE - 1.0, H_SIDE - 0.45, 0.18)
      pin(x, yy + (yy < 0 ? -0.15 : 0.15), H_SIDE - 0.4, H_SIDE + 1.25, 0.6, 0.9, true)
    }
  }
  // the barrel roof (zinc), y -6.8..7.8, between the end blocks
  {
    const n = detail ? 16 : 8, ya = HY0 - 0.2, yb = HY1 + 0.2
    const a0 = Math.asin((ya - HY) / BR), a1 = Math.asin((yb - HY) / BR)
    for (let i = 0; i < n; i++) {
      const p = a0 + ((a1 - a0) * i) / n, q = a0 + ((a1 - a0) * (i + 1)) / n
      const y1 = HY + BR * Math.sin(p), z1 = BZ + BR * Math.cos(p), y2 = HY + BR * Math.sin(q), z2 = BZ + BR * Math.cos(q)
      const m = (p + q) / 2
      poly(zinc, [[BKX, y1, z1], [FRX, y1, z1], [FRX, y2, z2], [BKX, y2, z2]], [0, Math.sin(m), Math.cos(m)])
      if (detail && i % 2 === 0) for (let x = BKX + 1.0; x < FRX - 0.5; x += 1.6) {
        const zz = BZ + BR * Math.cos(p) + 0.0
        poly(zinc, [[x - 0.04, y1, zz + 0.07], [x + 0.04, y1, zz + 0.07], [x + 0.04, y2, BZ + BR * Math.cos(q) + 0.07], [x - 0.04, y2, BZ + BR * Math.cos(q) + 0.07]], [0, Math.sin(m), Math.cos(m)])
      }
    }
    // eave fascias
    for (const [yy, s] of [[ya, -1], [yb, 1]] as [number, number][]) {
      const zz = barrelZ(yy)
      poly(zinc, [[BKX, yy, zz - 0.25], [FRX, yy, zz - 0.25], [FRX, yy, zz], [BKX, yy, zz]], [0, s, 0])
      poly(zinc, [[BKX, yy, zz - 0.25], [FRX, yy, zz - 0.25], [FRX, s < 0 ? HY0 : HY1, zz - 0.25], [BKX, s < 0 ? HY0 : HY1, zz - 0.25]], [0, 0, -1])
    }
  }
  /** One end block (front or back): x0..x1, the lunette face on side `out`. */
  function endBlock(x0: number, x1: number, front: boolean) {
    const xf = front ? x1 : x0, xb = front ? x0 : x1
    const F = front ? fE(xf, HY0, HY1) : fW(xf, HY0, HY1)
    const L = HY1 - HY0, c = L / 2 // s of the hall axis (y = 0.5)
    const sY = (s: number) => (front ? HY0 + s : HY1 - s)
    // the front's top: an arc between the turrets (p21: 14.3 at the turrets, 17.35 over the axis), flat under them
    const HW = 5.15, AR = (HW * HW + 3.05 * 3.05) / (2 * 3.05), AZ = 17.35 - AR
    const top = (s: number) => (Math.abs(s - c) >= HW ? 14.3 : AZ + Math.sqrt(AR * AR - (s - c) * (s - c)))
    const nc = detail ? 24 : 12
    const ss: number[] = [0]
    for (let i = 0; i <= nc; i++) ss.push(c - HW + (2 * HW * i) / nc)
    ss.push(L)
    const curve: XY[] = [...ss].reverse().map((s: number): XY => [s, top(s)])
    const R = 4.3, ZS = 9.65, RW = 3.75, DEP = 1.0
    // front face: below the springing, then the notched upper part
    K.fpoly(buff, F, [[0, 0], [L, 0], [L, ZS], [0, ZS]], 0)
    const up: XY[] = [[0, ZS], [c - R, ZS]]
    for (let i = ARC * 2 - 1; i >= 1; i--) up.push([c + R * Math.cos((Math.PI * i) / (ARC * 2)), ZS + R * Math.sin((Math.PI * i) / (ARC * 2))])
    up.push([c + R, ZS], [L, ZS], ...curve)
    K.fpoly(buff, F, up, 0)
    // back face and top
    const Bk = front ? fW(xb, HY0, HY1) : fE(xb, HY0, HY1)
    K.fpoly(buff, Bk, [[0, 0], [L, 0], ...curve.map(([s, h]: XY): XY => [L - s, h]).reverse()], 0)
    for (let i = 0; i + 1 < ss.length; i++) {
      const sa = ss[i], sb = ss[i + 1]
      const ya = sY(sa), yb = sY(sb)
      poly(red, [[xb, ya, top(sa)], [xf + (front ? 0.15 : -0.15), ya, top(sa)], [xf + (front ? 0.15 : -0.15), yb, top(sb)], [xb, yb, top(sb)]], [0, 0, 1])
    }
    // the coping's front lip and the red band under the arc
    {
      const arc = ss.slice(1, -1), dd = 0.15
      const lip: XY[] = arc.map((s: number): XY => [s, top(s) - 0.35])
      K.fpoly(red, F, [...lip, ...[...arc].reverse().map((s: number): XY => [s, top(s)])], dd)
      for (let i = 0; i + 1 < arc.length; i++) {
        const sa = arc[i], sb = arc[i + 1]
        poly(red, [F.P(sa, top(sa) - 0.35, 0), F.P(sb, top(sb) - 0.35, 0), F.P(sb, top(sb) - 0.35, dd), F.P(sa, top(sa) - 0.35, dd)], [0, 0, -1])
      }
      const inner = arc.slice(1, -1)
      const band: XY[] = [...inner.map((s: number): XY => [s, top(s) - 1.2]), ...[...inner].reverse().map((s: number): XY => [s, top(s) - 0.8])]
      K.fpoly(red, F, band, 0.06)
    }
    // the barrel's end above the block's shoulders
    {
      const Fe = front ? fE(xb, HY0 - 0.2, HY1 + 0.2) : fW(xb, HY0 - 0.2, HY1 + 0.2), n = detail ? 16 : 8, Le = Fe.L
      const pts: XY[] = [[0, H_SIDE - 0.3], [Le, H_SIDE - 0.3]]
      for (let i = n; i >= 0; i--) { const s = (Le * i) / n; pts.push([s, barrelZ(HY0 - 0.2 + s) - 0.02]) }
      K.fpoly(buff, Fe, front ? pts : pts.map(([s, h]: XY): XY => [Le - s, h]).reverse(), 0)
    }
    // the recess: back wall, soffit, floor; the lunette in it
    const Fr = front ? fE(xf - DEP, HY0, HY1) : fW(xf + DEP, HY0, HY1)
    const back: XY[] = [[c - R, ZS], [c + R, ZS]]
    for (let i = 1; i < ARC * 2; i++) back.push([c + R * Math.cos((Math.PI * i) / (ARC * 2)), ZS + R * Math.sin((Math.PI * i) / (ARC * 2))])
    K.fpoly(buff, Fr, back, 0)
    for (let i = 0; i < ARC * 2; i++) {
      const a = (Math.PI * i) / (ARC * 2), b = (Math.PI * (i + 1)) / (ARC * 2), m = (a + b) / 2
      const P = (an: number, d: number) => F.P(c + R * Math.cos(an), ZS + R * Math.sin(an), d)
      poly(buff, [P(a, -DEP), P(b, -DEP), P(b, 0), P(a, 0)], [-Math.cos(m) * F.t[0], -Math.cos(m) * F.t[1], -Math.sin(m)])
    }
    poly(stone, [F.P(c - R, ZS, -DEP), F.P(c + R, ZS, -DEP), F.P(c + R, ZS, 0), F.P(c - R, ZS, 0)], [0, 0, 1])
    K.archPane(win, Fr, c, RW * 2, ZS + 0.05, ZS + 0.05, 0.06, detail ? 12 : 6)
    K.archBand(red, F, c, R * 2, ZS, 0.45, 0.12, ARC * 2)
    K.archBand(buff, F, c, R * 2 + 0.9, ZS, 0.3, 0.08, ARC * 2)
    if (detail) {
      // the lunette's frame: radial and vertical bars, a transom, the clock
      const bar = (s0: number, h0: number, s1: number, h1: number) => {
        const dx = s1 - s0, dh = h1 - h0, l = Math.hypot(dx, dh), nx = (-dh / l) * 0.08, nh = (dx / l) * 0.08
        poly(slate, [Fr.P(s0 + nx, h0 + nh, 0.13), Fr.P(s0 - nx, h0 - nh, 0.13), Fr.P(s1 - nx, h1 - nh, 0.13), Fr.P(s1 + nx, h1 + nh, 0.13)], Fr.N)
      }
      for (const g of [-2.6, -1.3, 1.3, 2.6]) bar(c + g, ZS + 0.05, c + g, ZS + Math.sqrt(RW * RW - g * g) - 0.05)
      bar(c - RW + 0.4, ZS + 1.25, c + RW - 0.4, ZS + 1.25)
      K.archBand(slate, Fr, c, 4.6, ZS + 0.05, 0.12, 0.13, 12)
      if (front) { K.disc(stone, Fr, c, ZS + 0.6, 0.48, 0.12, 16); K.fbox(buff, Fr, c - 0.65, c + 0.65, ZS + 0.05, ZS + 0.15, 0.06, 0.14, 'k') }
    }
    // the band at the springing and lower wall
    bandF(F, 0, L, ZS - 0.4, ZS - 0.05, 0.1)
    if (!front) {
      // platform side: three arched doors at platform level, roundels
      for (const g of [-3.0, 0, 3.0]) arched(F, c + g, 1.8, 3.6, 6.2) // sills over the drawn platform ground
      for (const g of [-1.5, 1.5]) roundel(F, c + g, 7.4, 0.36)
    }
  }
  endBlock(FRX, HX1, true)
  endBlock(HX0, BKX, false)

  // ===== Turrets ===========================================================
  for (const [x0, x1] of [[FRX, HX1 + 0.25], [HX0 - 0.25, BKX]] as [number, number][]) for (const [y0, y1] of [[HY0 - 0.25, HY0 + TW - 0.25], [HY1 - TW + 0.25, HY1 + 0.25]] as [number, number][]) {
    const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    K.prism(buff, ring, 0, 14.9, { top: buff })
    K.band(red, ring, 0, 0.08, 7.85, 8.1)
    K.band(red, ring, 0, 0.08, ZS_T - 0.4, ZS_T - 0.05)
    K.band(red, ring, 0, 0.1, 14.5, 14.9)
    if (detail) K.band(red, ring, 0, 0.06, 11.9, 12.1)
    // the roundel on the outer face (p21)
    const outF = x1 > 5 ? fE(x1, y0, y1) : fW(x0, y0, y1)
    roundel(outF, (y1 - y0) / 2, 7.4, 0.32)
    // gablets on each face
    for (const F of [fE(x1, y0, y1), fW(x0, y0, y1), fS(y0, x0, x1), fN(y1, x0, x1)]) {
      const P = F.P, w = F.L
      poly(buff, [P(0.0, 14.85, 0), P(w, 14.85, 0), P(w / 2, 15.8, 0)], F.N)
      poly(red, [P(0.0, 14.85, 0), P(w / 2, 15.8, 0), P(w / 2, 15.8, -w / 2), P(0.0, 14.85, -w / 2)], [-F.t[0], -F.t[1], 1])
      poly(red, [P(w / 2, 15.8, 0), P(w, 14.85, 0), P(w, 14.85, -w / 2), P(w / 2, 15.8, -w / 2)], [F.t[0], F.t[1], 1])
    }
    // the lantern: an octagon with a cornice, a domed cap and a finial
    const n8 = 8, ph = Math.PI / 8
    K.lathe(buff, cx, cy, [[0.95, 14.9], [0.95, 16.75]], n8, { ph })
    K.lathe(red, cx, cy, [[0.95, 16.75], [1.15, 16.85], [1.15, 17.05], [0.0001, 17.05]], n8, { ph })
    if (detail) {
      for (let i = 0; i < 8; i++) {
        const a = ph + (Math.PI * 2 * (i + 0.5)) / 8
        const ap = 0.95 * Math.cos(Math.PI / 8)
        const F = face([cx + Math.cos(a) * ap - Math.sin(a) * 0.3, cy + Math.sin(a) * ap + Math.cos(a) * 0.3], [cx + Math.cos(a) * ap + Math.sin(a) * 0.3, cy + Math.sin(a) * ap - Math.cos(a) * 0.3])
        K.archPane(win, F, 0.3, 0.42, 15.4, 16.2, 0.04, 6)
      }
      K.lathe(red, cx, cy, [[1.0, 17.05], [0.95, 17.4], [0.7, 17.75], [0.35, 17.95], [0.12, 18.1], [0.12, 18.25], [0.0, 18.25]], n8, { ph })
      K.lathe(buff, cx, cy, [[0.001, 18.2], [0.13, 18.35], [0.0, 18.5]], 6)
      K.lathe(slate, cx, cy, [[0.04, 18.45], [0.0, 18.75]], 4)
    } else {
      K.lathe(red, cx, cy, [[1.0, 17.05], [0.8, 17.6], [0.35, 17.95], [0.0, 18.6]], n8, { ph })
    }
  }

  // ===== The porch before the hall =========================================
  {
    const x0 = HX1, x1 = 13.0, y0 = -4.1, y1 = 4.9, zt = 7.5
    K.box(buff, x0, x1, y0, y1, 0, zt, 'wtb')
    const F = fE(x1, y0, y1), L = y1 - y0
    K.fbox(stone, F, 0, L, 0, PB, 0, 0.08, 'k')
    const bays = [L / 6, L / 2, (5 * L) / 6], bw = 2.1
    for (const s of bays) {
      K.pane(win, F, s, bw, PB, 3.0, 0.06)
      K.pane(win, F, s, bw, 5.3, 6.8, 0.06)
      if (detail) {
        K.fbox(stone, F, s - bw / 2 - 0.1, s + bw / 2 + 0.1, 3.0, 3.2, 0, 0.08, 'k')
        for (const g of [-bw / 6, bw / 6]) K.fbox(buff, F, s + g - 0.05, s + g + 0.05, 5.3, 6.8, 0.06, 0.1, 'k')
      }
    }
    for (const s of [L / 3, (2 * L) / 3]) K.disc(stone, F, s, 4.55, 0.26, 0.25, detail ? 12 : 6)
    for (const s of [0.35, L / 3, (2 * L) / 3, L - 0.35]) pilaster(F, s, 0.6, G, zt - 0.4, 0.14)
    for (const Fs of [fS(y0, x0, x1), fN(y1, x0, x1)]) { K.pane(win, Fs, Fs.L / 2, 1.6, 5.3, 6.8, 0.06); bandF(Fs, 0, Fs.L, zt - 0.4, zt, 0.12) }
    bandF(F, 0, L, zt - 0.4, zt, 0.12)
    bandF(F, 0, L, 3.85, 4.1, 0.1)
    // the low-pitched zinc roof, 8.05 at the hall to 7.45 at the eave
    const ex = x1 + 0.25, ya = y0 - 0.2, yb = y1 + 0.2, zw = 8.05, ze = 7.45
    poly(zinc, [[x0, ya, zw], [ex, ya, ze], [ex, yb, ze], [x0, yb, zw]], [zw - ze, 0, ex - x0])
    poly(zinc, [[ex, ya, ze - 0.2], [ex, yb, ze - 0.2], [ex, yb, ze], [ex, ya, ze]], [1, 0, 0])
    poly(zinc, [[x0, ya, zt], [ex, ya, ze - 0.2], [ex, yb, ze - 0.2], [x0, yb, zt]], [-(ze - 0.2 - zt), 0, -(ex - x0)])
    for (const [yy, s] of [[ya, -1], [yb, 1]] as [number, number][]) poly(zinc, [[x0, yy, zt], [ex, yy, ze - 0.2], [ex, yy, ze], [x0, yy, zw]], [0, s, 0])
  }

  // ===== The stone terrace south of the south pavilion =====================
  {
    const x0 = -9.7, x1 = 10.4, y0 = -44.7, y1 = SPY[0]
    K.box(stone, x0, x1, y0, y1, 0, ST_TOP, 'nb')
    if (detail) for (const [a, b] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x0, y1], [x0, y0]]] as [XY, XY][]) K.fbox(stone, face(a, b), 0, Math.hypot(b[0] - a[0], b[1] - a[1]), ST_TOP - 0.25, ST_TOP, 0, 0.05, 'k')
    rail([x1 - 0.12, y0 + 0.12], [x1 - 0.12, y1], ST_TOP, 1.1, 1.4)
    rail([x0, y0 + 0.12], [x1 - 0.12, y0 + 0.12], ST_TOP, 1.1, 1.4)
  }

  // ===== The north link (way/218296483) ====================================
  {
    const x0 = -9.7, x1 = -3.4, y0 = NPY[1] + 0.22, y1 = 53.6, zt = 7.45
    K.box(buff, x0, x1, y0, y1, 0, zt, 'bt')
    poly(slate, [[x0, y0, zt], [x1, y0, zt], [x1, y1, zt], [x0, y1, zt]], [0, 0, 1])
    const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    K.band(red, ring, 0, 0.12, zt - 0.5, zt, { top: buff })
    const F = fE(x1, y0, y1)
    for (let i = 0; i < 4; i++) arched(F, 2.0 + i * 3.6, 1.2, FL + 0.6, 5.6)
    bandF(F, 0, F.L, FL - 0.15, FL + 0.1)
  }

  return { buff, red, slate, zinc, win, stone }
}
const ZS_T = 9.65

if (import.meta.main) {
  const BUFF = finish('brick-buff', 0xa88a64)
  const RED = finish('brick-red-brown', 0x87493a)
  const SLATE = finish('slate-dark', 0x5d636b)
  const ZINC = finish('zinc', 0xa3adb5)
  const STONE = finish('granite-grey', 0x9c9890)
  for (const detail of [false, true]) {
    const m = buildHauptbahnhof(detail)
    writeModel(`models/schwerin-hauptbahnhof${detail ? '.detail' : ''}.glb`, 'schwerin-hauptbahnhof', [
      { part: m.buff, material: BUFF },
      { part: m.red, material: RED },
      { part: m.slate, material: SLATE },
      { part: m.zinc, material: ZINC },
      { part: m.win, material: PALETTE.window },
      { part: m.stone, material: STONE },
    ])
  }
}
