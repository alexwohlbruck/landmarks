/**
 * Staatliches Museum Schwerin, Alter Garten 3: the grand-ducal museum of
 * 1877-82 by Hermann Willebrand, a neo-classical temple front on the Alter
 * Garten. A hexastyle Ionic portico with a sculptured pediment stands on a
 * podium at the head of a broad outdoor stair; behind it rises a taller
 * central block with four corner pylons carrying bronze tripod braziers.
 * Two-storey polychrome wings run out either side: a striped ground floor,
 * a Pompeian-red frieze band with roundels, framed windows above, a cornice
 * with antefix cresting and hipped zinc roofs with ridge-and-furrow
 * glazing. Lower end pavilions close the front; the gallery wings, the
 * apse and the lake-side wing lie behind, and the concrete extension of
 * 2023-25 stands to the north, joined by a glass bridge. Original
 * procedural geometry, CC0-1.0.
 *   bun generators/schwerin-staatliches-museum.ts
 * Writes models/schwerin-staatliches-museum.glb (Low) and
 * models/schwerin-staatliches-museum.detail.glb (High).
 *
 * Builds with the facade kit of generators/schwerin-staatstheater.ts (the
 * theatre next door), so the two read as a set.
 *
 * Frame: x right along the front, y back from it, z up, metres, turned to
 * bearing 60.5 (the OSM outline's long edges run at 60.3-60.8 deg; the
 * portico faces 240.5, the Alter Garten). Origin = area centroid of OSM
 * way/25538032, 11.4183916 E, 53.6264784 N. The historic front is
 * symmetric about x = XA = 0.75; everything is authored in u = x - XA.
 *
 * What makes it the museum, and how each is drawn
 * 1. The portico: six Ionic columns across the front and one more on each
 *    side behind the corners, an entablature and a low pediment with its
 *    relief group and acroteria, on a podium one storey up; the three tall
 *    glazed doors at its back.
 * 2. The broad stair from the square up to the portico, between sloping
 *    cheek walls, with the two lions on pedestals at its head.
 * 3. The central block rising above the wings: four corner pylons, each
 *    with a bronze tripod brazier, a hipped roof with a glass lantern; its
 *    lower glazed rear part and the half-round apse behind.
 * 4. The wings, five bays a side: striped ground floor (red bands), the red
 *    frieze band with roundels at the main floor's sill, framed windows with
 *    cornices, the attic frieze with consoles, the main cornice with antefix
 *    cresting, hipped zinc roofs with ridge-and-furrow glazing.
 * 5. The lower end pavilions, the long low wing along the lake (tall windows
 *    between pilasters), the gabled gallery wings behind with red blind
 *    panels, the glazed corridor, and the extension: a concrete box with a
 *    glass slit and a tall glazed bay on its east face, joined to the west gallery by a glass
 *    bridge over a gateway.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/25538032 (the outline,
 *   building=public, levels 2, start_date 1882) and its building:part ways
 *   209993263-209993303 and 210005701 (wings, central block, apse, portico,
 *   podium, stair strips, columns, back wings, lake wing, corridor), and
 *   way/428483691 (the extension and the glass link, building=yes,
 *   concrete). OSM's heights (2-17 m) are far below the measured ones and
 *   were not used; OSM's five column ways are irregular and were not used.
 * - (c) GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs and .../dgm_wcs) for every
 *   height below; 20 cm orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop)
 *   for the roof forms and glazing, the apse and the extension.
 * - Map terrain: Mapterhorn via tools/terrain.ts (see Ground).
 * - Published: https://de.wikipedia.org/wiki/Staatliches_Museum_Schwerin
 *   (built 1877-82 to designs by Hermann Willebrand; extension 2023-25).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Staatliches Museum Schwerin 2026a", Whgler, CC BY 4.0 (front, frontal: bays, bands, cresting)
 *     https://commons.wikimedia.org/wiki/File:Staatliches_Museum_Schwerin_2026a.jpg
 *   "Staatliches Museum Schwerin nach Neueröffnung 2025", KulturkompassMV, CC BY 4.0 (front, frontal: storey heights)
 *     https://commons.wikimedia.org/wiki/File:Staatliches_Museum_Schwerin_nach_Neuer%C3%B6ffnung_2025.jpg
 *   "2012.02.26.121515", "2012.02.26.121540", "2012.02.26.121814 Staatliches Museum Schwerin", Hermann Luyken, CC0
 *     (front from the Alter Garten; the portico, pediment, pylons and braziers close up)
 *     https://commons.wikimedia.org/wiki/File:2012.02.26.121814_Staatliches_Museum_Schwerin.jpg
 *   "20181102 Museum Schwerin", Matthias Bethke, CC BY-SA 4.0 (south-west: portico depth, podium, side door)
 *     https://commons.wikimedia.org/wiki/File:20181102_Museum_Schwerin.jpg
 *   "20200902 Staatliches Museum Schwerin", Matthias Bethke, CC BY-SA 4.0 (south-east: lake wing, gallery panels)
 *     https://commons.wikimedia.org/wiki/File:20200902_Staatliches_Museum_Schwerin.jpg
 *   "Schwerin Castle garden 08 32 05 366000" and "09 05 18 199000", JakobHosp, CC BY-SA 4.0 (2026, south-east across the water)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Castle_garden_08_32_05_366000.jpeg
 *   "Schwerin, das Staatliche Museum", Dguendel, CC BY 4.0 (2023, front)
 *     https://commons.wikimedia.org/wiki/File:Schwerin,_das_Staatliche_Museum.jpg
 *   "Schwerin - Erweiterung Staatliches Museum", Architraveller, CC BY-SA 4.0 (2026, the extension and the glass bridge)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_-_Erweiterung_Staatliches_Museum.jpg
 * - Look-only: none relied on (the Ralf Roletschek GFDL photos in the
 *   category were not opened).
 *
 * Measured / published / estimated (model z = DOM height - 39.5 m a.s.l.;
 * the real street in front is 40.1, so the front street is z = 0.6)
 * - Plan: OSM, symmetrised about XA; widths of the central block (18 m)
 *   and portico (16.9 m over the cornice) from the DOM and the photos
 *   (OSM draws them 1-2 m narrower).
 * - Heights from the DOM: wing cresting 16.45 / ridge 18.9, end pavilions
 *   9.1-9.7 (west 10.9 behind), central block cornice 19.8, lantern 22.1,
 *   rear part 19.0 / 20.6, portico pediment apex 19.6, podium 6.6, stair
 *   foot 0.5, west gallery eaves 17.7 / ridge 20.8, east gallery 14.5 /
 *   16.8, lake wing 9.1, corridor 10.2, apse 15.3 / 19.0, extension 10.1,
 *   glass bridge 7.5. Brazier tops (23.4) from the photos; the DOM reads
 *   them low (they are under a metre wide).
 * - Facade heights from the frontal photos, scaled to the DOM cornice:
 *   ground-floor windows 2.7-5.7, red band 7.45-8.5, main-floor windows
 *   8.95-12.25, cornice 14.7-15.8. Bays (five a wing, spacing 4.45 m) and
 *   column spacing (2.9 m) from the frontal photos.
 * - Estimated: the column diameter (0.86 m), the portico's return columns
 *   (one each side, from the south-east and south-west photos), the lion and
 *   brazier masses, the stair's step count (about 38 real; drawn as 24 High, 16 Low so the steps read), the extension's glazing
 *   (one photo, from the courtyard to the south-east; its north and west
 *   faces are drawn plain).
 * - Invented / plain: the courtyard faces of every wing, the west face of
 *   the west gallery and the corridor (no photo; regular bays in the same
 *   treatment), the gate under the glass bridge (left open).
 * - Colours from the sunlit photos of 2023-26: sand render 0xe6cba4,
 *   Pompeian red bands 0xa96f5a, grey sandstone columns and stair (and the
 *   tinted concrete of the extension) 0xcfc6b4 as on the theatre, zinc
 *   roofs 0x878b83, a grey-green between the dark weathered zinc of the
 *   2012 midday photos from the ground (98-112,92-99,73-80) and the pale
 *   grey of the orthophoto from above (176-198,176-205,170-204); glazed
 *   roofs a dull blue-grey 0x6f7d86 (the lantern in the 2012 photo,
 *   92,104,111), so from the ground the glazing barely shows.
 * - Left out: the MUSEUM lettering on the frieze and the banners (no
 *   lettering except famous signs); the Paul Friedrich statue in front of
 *   the stair (a separate monument on the square).
 * - Ground: the map terrain is near flat (0.1-0.5 along the front, a false
 *   hump to 1.0 at the stair foot and 1.8 under the portico, 0.0-0.5 behind;
 *   the stair foot is raised to 1.05 to stay above it). Doors and
 *   plinths are built from the street's real height in front (G = 0.6) and
 *   behind (GB = 0.1); walls run plain down to y = 0. Elevation 0.
 * - Night: windows and the portico doors glow (window material); glass roofs
 *   stay dark. No floodlighting in the evidence.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, shiftX, face, faceAt, balRing, rect, offset, orient, poly, type XY, type Face, type Kit } from './schwerin-staatstheater'

const XA = 0.75 // the historic front's axis (model x)
const G = 0.6 // the street in front (model z)
const GB = 0.1 // the ground behind (DGM1: 39.5-39.7 m in the courtyard and the lane)

// ---- the front wings ----
const WU = 31.8, WY0 = -14.45, WY1 = 5.2
const RB0 = 7.45, RB1 = 8.5 // red frieze band
const COR0 = 14.7, COR1 = 15.8, CREST = 16.45 // main cornice, cresting top
const RIDGE = 18.9, RIDGE_Y = -4.6
const BAYS = [10.9, 15.35, 19.8, 24.25, 28.7] // window axes (|u|)
const GF0 = 2.7, GF1 = 5.7, UF0 = 8.95, UF1 = 12.25
// ---- the end pavilions and the lake wing ----
const PU0 = 31.8, PU1 = 37.0, PY0 = -15.2, PCOR0 = 8.5, PCOR1 = 9.1, PCREST = 9.7
const EL_Y1 = 21.75
// ---- the central block ----
const CU = 9.0, CY0 = -15.3, CY1 = -3.5, CCOR0 = 18.6, CCOR1 = 19.8, CPLAT = 21.0, CLANT = 22.1
const RU = 8.3, RY1 = 5.7, RCOR0 = 18.2, RCOR1 = 19.0, RTOP = 20.6
const PYL = { u0: 6.8, u1: 9.3, ys: [[-15.6, -13.1], [-6.0, -3.5]] as [number, number][] }
const PYL_T = 20.9, BRAZ_T = 23.4
const APSE = { r: 7.4, y: 5.7, cor0: 14.7, cor1: 15.3, top: 19.0 }
// ---- the portico ----
const PF = 6.6 // podium top = portico floor
const POD = { u: 9.3, y0: -23.2 }
const COLS = [-7.25, -4.35, -1.45, 1.45, 4.35, 7.25], COL_Y = -21.95, COL_R = 0.43, COL_T = 14.1
const ENT = { u: 8.0, y0: -22.4, top: 16.8, cy0: -22.75, cu: 8.45 }
const PED = 19.6
// ---- the stair ----
const ST = { u: 5.25, ch: 6.85, y0: -36.2, y1: -23.2, z0: 1.05 } // foot raised from the real 0.5 onto the map's false hump (1.0 there)
// ---- the back ----
const WW = { u0: -37.25, u1: -20.65, y0: 5.0, y1: 31.2, cor0: 16.6, cor1: 17.7, ridge: 20.8 }
const EW = { u0: 22.25, u1: 32.35, y0: 5.2, y1: 22.6, cor0: 13.6, cor1: 14.5, ridge: 16.8 }
const CO = { u0: 17.75, u1: 37.0, y0: 21.7, y1: 28.4, top: 10.2, bay: 2.3 }
const LK = { u0: -24.85, u1: -20.6, y0: 31.2, y1: 42.6, z0: 2.4, z1: 7.5 }
const EX = { u0: -20.6, u1: 16.75, y0: 38.75, y1: 53.4, top: 10.1 }

export function buildMuseum(detail: boolean) {
  const K: Kit = makeKit(detail)
  const wall = new Part(), stone = new Part(), red = new Part(), roof = new Part(), win = new Part(), glass = new Part()
  const { fbox, box, prism, band, pane, disc, fpoly, lathe, cyl, lump, limb, column } = K
  const both = (f: (g: number) => void) => { f(-1); f(1) }
  let last = 0
  const mark = (label: string) => {
    const n = [wall, stone, red, roof, win, glass].reduce((s: number, p: Part) => s + p.triangles, 0)
    if (process.env.PROFILE) console.log(`${detail ? 'D' : 'L'} ${label}: ${n - last}`)
    last = n
  }

  // ---- roof helpers -------------------------------------------------------
  /** A hipped roof over a rectangle, ridge along x at yr (or a pyramid when it closes). */
  function hipRoof(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, zr: number, yr = (y0 + y1) / 2) {
    const run = Math.min(yr - y0, y1 - yr), dx = Math.min(run, (x1 - x0) / 2)
    const a: V3 = [x0, y0, z0], b: V3 = [x1, y0, z0], c: V3 = [x1, y1, z0], d: V3 = [x0, y1, z0]
    const r0: V3 = [x0 + dx, yr, zr], r1: V3 = [x1 - dx, yr, zr]
    poly(part, [a, b, r1, r0], [0, -1, 1])
    poly(part, [c, d, r0, r1], [0, 1, 1])
    poly(part, [d, a, r0], [-1, 0, 1])
    poly(part, [b, c, r1], [1, 0, 1])
  }
  /** A gabled roof over a rectangle, ridge along y at x = xr; gable walls in `gw` (null: none). */
  function gableRoof(part: Part, gw: Part | null, x0: number, x1: number, y0: number, y1: number, z0: number, zr: number, xr = (x0 + x1) / 2, gy: [boolean, boolean] = [true, true]) {
    poly(part, [[x0, y1, z0], [x0, y0, z0], [xr, y0, zr], [xr, y1, zr]], [-1, 0, 1])
    poly(part, [[x1, y0, z0], [x1, y1, z0], [xr, y1, zr], [xr, y0, zr]], [1, 0, 1])
    if (gw) {
      if (gy[0]) poly(gw, [[x0, y0, z0], [x1, y0, z0], [xr, y0, zr]], [0, -1, 0])
      if (gy[1]) poly(gw, [[x1, y1, z0], [x0, y1, z0], [xr, y1, zr]], [0, 1, 0])
    }
  }
  /** Roof height of the wings' hipped roof over (u, y) on the long slopes. */
  const wingRoofZ = (y: number) => (y < RIDGE_Y ? COR1 + ((y - WY0) / (RIDGE_Y - WY0)) * (RIDGE - COR1) : COR1 + ((WY1 - y) / (WY1 - RIDGE_Y)) * (RIDGE - COR1))
  /** Ridge-and-furrow glazing: gabled glass strips across a roof, base on the roof surface. */
  function sawStrips(u0: number, u1: number, y0: number, y1: number, n: number, h: number, zAt: (y: number) => number, ybreaks: number[]) {
    const ys = [y0, ...ybreaks.filter((y: number) => y > y0 && y < y1), y1]
    const w = (u1 - u0) / n
    for (let k = 0; k < n; k++) {
      const a = u0 + k * w + 0.04, b = u0 + (k + 1) * w - 0.04, m = (a + b) / 2
      for (let i = 0; i < ys.length - 1; i++) {
        const p = ys[i], q = ys[i + 1], zp = zAt(p) + 0.04, zq = zAt(q) + 0.04
        poly(glass, [[a, p, zp], [a, q, zq], [m, q, zq + h], [m, p, zp + h]], [-h, 0, w / 2])
        poly(glass, [[b, q, zq], [b, p, zp], [m, p, zp + h], [m, q, zq + h]], [h, 0, w / 2])
      }
      poly(glass, [[a, y0, zAt(y0) + 0.04], [m, y0, zAt(y0) + 0.04 + h], [b, y0, zAt(y0) + 0.04]], [0, -1, 0])
      poly(glass, [[b, y1, zAt(y1) + 0.04], [m, y1, zAt(y1) + 0.04 + h], [a, y1, zAt(y1) + 0.04]], [0, 1, 0])
    }
  }
  /** Flat panel on a sloping roof plane through three points, lifted along the normal by `lift`. */
  function roofPanel(part: Part, q: V3[], up: V3, lift = 0.06) {
    const l = Math.hypot(up[0], up[1], up[2])
    poly(part, q.map((p: V3): V3 => [p[0] + (up[0] / l) * lift, p[1] + (up[1] / l) * lift, p[2] + (up[2] / l) * lift]), up)
  }

  // ---- facade pieces ------------------------------------------------------
  /** Red ground-floor stripes (High only): bands 0.22 m tall, 0.07 proud, cut at openings. */
  const stripes = (F: Face, s0: number, s1: number, h0: number, h1: number, cuts: [number, number, number, number][] = []) => {
    if (!detail) return
    for (let h = h0 + 0.5; h < h1 - 0.25; h += 0.78) {
      let x = s0
      const cs = cuts.filter(([, , b, t]: [number, number, number, number]) => h + 0.22 > b && h < t).map(([s, w]: [number, number, number, number]): [number, number] => [s - w / 2 - 0.12, s + w / 2 + 0.12]).sort((p: [number, number], q: [number, number]) => p[0] - q[0])
      for (const [p, q] of [...cs, [s1, s1] as [number, number]]) {
        if (Math.min(p, s1) - x > 0.25) fbox(red, F, x, Math.min(p, s1), h, h + 0.22, 0, 0.07, 'k')
        x = Math.max(x, q)
      }
    }
  }
  /** The red frieze band along a face, with roundels at the given s. */
  const redBand = (F: Face, s0: number, s1: number, z0: number, z1: number, roundels: number[] = []) => {
    fbox(red, F, s0, s1, z0, z1, 0, 0.1, 'k')
    for (const s of roundels) {
      disc(wall, F, s, (z0 + z1) / 2, 0.36, 0.17, detail ? 12 : 8)
      if (detail) K.discRing(wall, F, s, (z0 + z1) / 2, 0.36, 0.44, 0.2, 12)
    }
  }
  /** Ground-floor window: a plain panel with a sill (and a lintel in the High model). */
  const gfWin = (F: Face, s: number, w = 2.0, z0 = GF0, z1 = GF1) => {
    pane(win, F, s, w, z0, z1, 0.06)
    if (detail) {
      fbox(wall, F, s - w / 2 - 0.12, s + w / 2 + 0.12, z0 - 0.2, z0, 0, 0.14, 'k')
      fbox(wall, F, s - w / 2 - 0.2, s + w / 2 + 0.2, z1, z1 + 0.32, 0, 0.12, 'k')
      fbox(wall, F, s - 0.06, s + 0.06, z0, z1, 0.06, 0.12, 'k')
      fbox(wall, F, s - w / 2, s + w / 2, z0 + (z1 - z0) * 0.64, z0 + (z1 - z0) * 0.64 + 0.1, 0.06, 0.12, 'k')
    }
  }
  /** Main-floor window in an aedicule: pilasters, an entablature hood (a slab in the Low model). */
  const ufWin = (F: Face, s: number, w = 2.1, z0 = UF0, z1 = UF1) => {
    pane(win, F, s, w, z0, z1, 0.06)
    if (detail) {
      fbox(wall, F, s - w / 2 - 0.3, s + w / 2 + 0.3, z0 - 0.25, z0, 0, 0.16, 'k')
      both((g: number) => fbox(wall, F, s + g * (w / 2 + 0.2) - 0.18, s + g * (w / 2 + 0.2) + 0.18, z0, z1 + 0.15, 0, 0.14, 'k'))
      fbox(wall, F, s - w / 2 - 0.42, s + w / 2 + 0.42, z1 + 0.15, z1 + 0.5, 0, 0.18, 'k')
      fbox(wall, F, s - w / 2 - 0.55, s + w / 2 + 0.55, z1 + 0.5, z1 + 0.72, 0, 0.3, 'k')
      fbox(wall, F, s - 0.06, s + 0.06, z0, z1, 0.06, 0.12, 'k')
      fbox(wall, F, s - w / 2, s + w / 2, z0 + (z1 - z0) * 0.7, z0 + (z1 - z0) * 0.7 + 0.1, 0.06, 0.12, 'k')
    } else fbox(wall, F, s - w / 2 - 0.45, s + w / 2 + 0.45, z1 + 0.2, z1 + 0.65, 0, 0.22, 'k')
  }
  /** A red blind panel in a frame (the galleries' main floor). */
  const blind = (F: Face, s: number, w: number, z0: number, z1: number) => {
    fbox(red, F, s - w / 2, s + w / 2, z0, z1, 0, 0.07, 'k')
    if (detail) {
      fbox(wall, F, s - w / 2 - 0.22, s + w / 2 + 0.22, z0 - 0.22, z0, 0, 0.14, 'k')
      fbox(wall, F, s - w / 2 - 0.22, s + w / 2 + 0.22, z1, z1 + 0.3, 0, 0.16, 'k')
      both((g: number) => fbox(wall, F, s + g * (w / 2 + 0.11) - 0.11, s + g * (w / 2 + 0.11) + 0.11, z0, z1, 0, 0.14, 'k'))
    }
  }
  /** Attic consoles under a cornice (High only). */
  const consoles = (F: Face, s0: number, s1: number, z0: number, z1: number, step = 1.1) => {
    if (!detail) return
    const n = Math.max(1, Math.round((s1 - s0) / step))
    for (let k = 0; k <= n; k++) {
      const s = s0 + ((s1 - s0) * k) / n
      fbox(wall, F, s - 0.14, s + 0.14, z0, z1, 0, 0.2, 'k')
    }
  }
  /** Antefix cresting along a-b (outer side +d) on top of a cornice at z (High only; a low rim in the Low model). */
  const cresting = (a: XY, b: XY, z: number, h: number, step = 0.95) => {
    const F = face(a, b)
    if (!detail) {
      fbox(wall, F, 0, F.L, z, z + 0.28, -0.3, 0, '')
      return
    }
    fbox(wall, F, 0, F.L, z, z + 0.16, -0.32, 0, '')
    const n = Math.max(1, Math.round(F.L / step))
    for (let k = 0; k < n; k++) {
      const c = (F.L * (k + 0.5)) / n
      const pts: XY[] = [[c - 0.24, z + 0.16], [c + 0.24, z + 0.16], [c + 0.2, z + h * 0.55], [c, z + h], [c - 0.2, z + h * 0.55]]
      fpoly(wall, F, pts, -0.12, 1)
      fpoly(wall, F, pts, -0.22, -1)
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], q = pts[(i + 1) % pts.length]
        if (p[1] === q[1] && p[1] === z + 0.16) continue
        const t: XY = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(t[0], t[1])
        poly(wall, [F.P(p[0], p[1], -0.22), F.P(q[0], q[1], -0.22), F.P(q[0], q[1], -0.12), F.P(p[0], p[1], -0.12)], [F.t[0] * (t[1] / L), F.t[1] * (t[1] / L), -t[0] / L])
      }
    }
  }
  /** Cornice: frieze band and projecting corona round a ring. */
  const cornice = (ring: XY[], z0: number, z1: number, proj = 0.55) => {
    band(wall, ring, -0.3, 0.12, z0, z0 + (z1 - z0) * 0.45)
    band(wall, ring, -0.3, proj, z0 + (z1 - z0) * 0.45, z1)
    if (detail) band(wall, ring, -0.3, proj * 0.55, z0 + (z1 - z0) * 0.3, z0 + (z1 - z0) * 0.45, { top: null })
  }

  mark('start')
  // ===== Front wings =====
  {
    const ring = rect(-WU, WU, WY0, WY1)
    prism(wall, ring, 0, COR1, { top: null })
    cornice(ring, COR0, COR1)
    hipRoof(roof, -WU + 0.25, WU - 0.25, WY0 + 0.25, WY1 - 0.25, COR1, RIDGE, RIDGE_Y)
    // plinth and the string course under the red band
    // the plinth (High); left off the front's middle, where the map's false hump would bury its top
    if (detail) {
      const pl: [XY, XY, number, number][] = [[[-WU, WY0], [-18.6, WY0], 0, 0], [[18.6, WY0], [WU, WY0], 0, 0], [[WU, WY0], [WU, WY1], 0, 0], [[WU, WY1], [-WU, WY1], 0, 0], [[-WU, WY1], [-WU, WY0], 0, 0]]
      for (const [a, b] of pl) {
        const F = face(a, b), gz = b[1] === WY1 && a[1] === WY1 ? GB : G
        fbox(wall, F, 0, F.L, 0, gz + 0.6, 0, 0.12, 'kb')
      }
    }
    band(wall, ring, -0.3, 0.14, RB0 - 0.3, RB0)
    // ridge-and-furrow glazing on both wings
    both((g: number) => {
      const [u0, u1] = g < 0 ? [-21.4, -10.6] : [10.6, 21.4]
      sawStrips(u0, u1, -11.6, 1.6, 6, 0.5, (y: number) => wingRoofZ(y) - (COR1 - COR1), [RIDGE_Y])
    })
    // cresting along the front and the end returns
    for (const [a, b] of [[[-WU + 0.2, WY0 - 0.5], [-CU, WY0 - 0.5]], [[CU, WY0 - 0.5], [WU - 0.2, WY0 - 0.5]]] as [XY, XY][]) cresting(a, b, COR1, 0.7)

    // the front faces, both sides of the central block
    const S = face([-WU, WY0], [WU, WY0]), s = (u: number) => u + WU
    both((g: number) => {
      const roundels: number[] = []
      for (const b of BAYS) {
        const c = s(g * b)
        gfWin(S, c)
        ufWin(S, c)
      }
      for (let k = 0; k < BAYS.length - 1; k++) roundels.push(s(g * (BAYS[k] + BAYS[k + 1]) / 2))
      roundels.push(s(g * (BAYS[0] - 1.6)), s(g * (BAYS[4] + 2.0)))
      const [a, b] = g < 0 ? [s(-WU), s(-CU)] : [s(CU), s(WU)]
      redBand(S, a, b, RB0, RB1, roundels)
      stripes(S, a + 0.05, b - 0.05, G + 0.6, RB0 - 0.3, BAYS.map((u: number): [number, number, number, number] => [s(g * u), 2.0, GF0 - 0.2, GF1 + 0.32]))
      consoles(S, a + 0.6, b - 0.6, COR0 - 0.95, COR0)
      // corner strip at the wing end
      fbox(wall, S, g < 0 ? s(-WU) : s(WU) - 1.3, g < 0 ? s(-WU) + 1.3 : s(WU), RB1, COR0, 0, 0.12, 'k')
    })
    // the back (courtyard) faces: five bays each side, plain
    const N = face([WU, WY1], [-WU, WY1]), sn = (u: number) => WU - u
    both((g: number) => {
      for (const b of BAYS) {
        if (g < 0 && b > 20) continue // behind the west gallery
        gfWin(N, sn(g * b), 1.8, GB + 2.1, GB + 5.0)
        ufWin(N, sn(g * b), 1.9)
      }
    })
    // the end faces above the pavilions: four bays on the main floor (the first a red blind panel)
    both((g: number) => {
      const F = g > 0 ? face([WU, WY0], [WU, WY1]) : face([-WU, WY1], [-WU, WY0])
      const at = (y: number) => (g > 0 ? y - WY0 : WY1 - y)
      const ys = [-11.9, -7.0, -2.1, 2.6]
      ys.forEach((y: number, i: number) => {
        if (i === 0) blind(F, at(y), 1.9, UF0 + 0.9, UF1)
        else ufWin(F, at(y), 1.9, UF0 + 0.9, UF1)
      })
      consoles(F, 0.6, WY1 - WY0 - 0.6, COR0 - 0.95, COR0)
    })
  }

  mark('wings')
  // ===== End pavilions (front), the west one and the lake wing =====
  {
    // west pavilion
    const wp = rect(-PU1, -PU0 + 0.01, PY0, WW.y0 + 0.01)
    prism(wall, wp, 0, PCOR1, { top: null })
    cornice(wp, PCOR0, PCOR1, 0.45)
    hipRoof(roof, -PU1 + 0.2, -PU0, PY0 + 0.2, WW.y0, PCOR1, 10.9, (PY0 + WW.y0) / 2)
    // the lake wing (east), with the pavilion at its front end
    const el = rect(PU0 - 0.01, PU1, PY0, EL_Y1)
    prism(wall, el, 0, PCOR1, { top: null })
    cornice(el, PCOR0, PCOR1, 0.45)
    K.cap(roof, offset(orient(el, true), -0.3), [], PCOR1)
    // front faces of both pavilions: striped, red band with a roundel, one window
    const S = face([-PU1, PY0], [PU1, PY0]), s = (u: number) => u + PU1
    both((g: number) => {
      const c = s(g * 34.4)
      const [a, b] = g < 0 ? [s(-PU1), s(-PU0)] : [s(PU0), s(PU1)]
      gfWin(S, c, 1.8)
      redBand(S, a, b, RB0 - 0.35, RB1 - 0.35, [c])
      stripes(S, a + 0.05, b - 0.05, G + 0.6, RB0 - 0.65, [[c, 1.8, GF0 - 0.2, GF1 + 0.32]])
      cresting(g < 0 ? [-PU1 - 0.45, PY0 - 0.45] : [PU0, PY0 - 0.45], g < 0 ? [-PU0, PY0 - 0.45] : [PU1 + 0.45, PY0 - 0.45], PCOR1, 0.6)
    })
    // the west pavilion's west face: two windows, striped, red band
    {
      const F = face([-PU1, WW.y0], [-PU1, PY0]), at = (y: number) => WW.y0 - y
      const ys = [-10.3, -0.1]
      for (const y of ys) gfWin(F, at(y), 1.8)
      redBand(F, 0, F.L, RB0 - 0.35, RB1 - 0.35, [at(-5.2)])
      stripes(F, 0.05, F.L - 0.05, G + 0.6, RB0 - 0.65, ys.map((y: number): [number, number, number, number] => [at(y), 1.8, GF0 - 0.2, GF1 + 0.32]))
    }
    // the lake wing's east face: pavilion end, then ten tall windows between pilasters
    {
      const F = face([PU1, PY0], [PU1, EL_Y1]), at = (y: number) => y - PY0
      gfWin(F, at(-12.2), 1.8)
      redBand(F, 0, at(-9.2), RB0 - 0.35, RB1 - 0.35, [at(-12.2)])
      stripes(F, 0.05, at(-9.2), G + 0.6, RB0 - 0.65, [[at(-12.2), 1.8, GF0 - 0.2, GF1 + 0.32]])
      const n = 10, y0 = -9.2, w = (EL_Y1 - y0) / n
      for (let k = 0; k <= n; k++) fbox(wall, F, at(y0 + k * w) - 0.32, at(y0 + k * w) + 0.32, G + 0.9, PCOR0, 0, 0.16, 'k')
      for (let k = 0; k < n; k++) {
        const c = at(y0 + (k + 0.5) * w)
        pane(win, F, c, 1.55, G + 1.9, G + 6.2, 0.06)
        if (detail) {
          fbox(wall, F, c - 0.95, c + 0.95, G + 1.65, G + 1.9, 0, 0.14, 'k')
          fbox(wall, F, c - 0.06, c + 0.06, G + 1.9, G + 6.2, 0.06, 0.12, 'k')
          fbox(wall, F, c - 0.78, c + 0.78, G + 4.9, G + 5.0, 0.06, 0.12, 'k')
          fbox(red, F, c - 1.0, c + 1.0, G + 6.55, G + 7.35, 0, 0.07, 'k')
        }
      }
      fbox(wall, F, at(y0), F.L, G, G + 0.9, 0, 0.14, 'k')
      if (!detail) fbox(red, F, at(y0) + 0.4, F.L - 0.4, G + 6.55, G + 7.35, 0, 0.07, 'k')
      cresting([PU1 + 0.45, PY0 - 0.45], [PU1 + 0.45, EL_Y1], PCOR1, 0.6)
    }
  }

  mark('pavilions')
  // ===== Central block =====
  {
    // front part: walls, cornice, hipped roof, glass lantern
    const ring = rect(-CU, CU, CY0, CY1)
    prism(wall, ring, 0, CCOR1, { top: null })
    cornice(ring, CCOR0, CCOR1, 0.5)
    const ins = 2.4
    K.loftRoof(roof, -CU + 0.2, CU - 0.2, CY0 + 0.2, CY1 - 0.2, CCOR1, CPLAT - CCOR1, { w: ins, e: ins, s: ins, n: ins }, (t: number) => t, 1)
    const lx0 = -CU + 0.2 + ins, lx1 = CU - 0.2 - ins, ly0 = CY0 + 0.2 + ins, ly1 = CY1 - 0.2 - ins
    K.loftRoof(glass, lx0 + 0.4, lx1 - 0.4, ly0 + 0.4, ly1 - 0.4, CPLAT, CLANT - CPLAT, { w: 1.6, e: 1.6, s: 1.6, n: 1.6 }, (t: number) => t, 1)
    box(roof, lx0, lx1, ly0, ly1, CPLAT - 0.3, CPLAT, 'b')
    // the central block's face above the portico roof: the attic, anthemion on the cornice
    const S = face([-CU, CY0], [CU, CY0])
    if (detail) {
      consoles(S, 1.0, 2 * CU - 1.0, CCOR0 - 0.9, CCOR0, 1.0)
      // anthemion: a fan of palmette leaves on a block
      fbox(wall, S, CU - 0.7, CU + 0.7, CCOR1, CCOR1 + 0.35, -0.9, 0.2, '')
      fpoly(stone, S, Array.from({ length: 9 }, (_: unknown, i: number): XY => { const a = Math.PI * (i / 8); return [CU + 0.85 * Math.cos(a), CCOR1 + 0.35 + 1.05 * Math.sin(a)] }).concat([[CU, CCOR1 + 0.35]]), -0.55, 1)
      fpoly(stone, S, Array.from({ length: 9 }, (_: unknown, i: number): XY => { const a = Math.PI * (i / 8); return [CU + 0.85 * Math.cos(a), CCOR1 + 0.35 + 1.05 * Math.sin(a)] }).concat([[CU, CCOR1 + 0.35]]), -0.75, -1)
      for (let i = 0; i < 8; i++) {
        const a0 = Math.PI * (i / 8), a1 = Math.PI * ((i + 1) / 8)
        const p = (a: number, d: number) => S.P(CU + 0.85 * Math.cos(a), CCOR1 + 0.35 + 1.05 * Math.sin(a), d)
        poly(stone, [p(a0, -0.75), p(a1, -0.75), p(a1, -0.55), p(a0, -0.55)], [Math.cos((a0 + a1) / 2) * S.t[0], Math.cos((a0 + a1) / 2) * S.t[1], Math.sin((a0 + a1) / 2)])
      }
    } else box(stone, -0.6, 0.6, CY0 + 0.4, CY0 + 0.8, CCOR1, CCOR1 + 1.1)
    // side faces above the wing roofs: two windows
    both((g: number) => {
      const F = g > 0 ? face([CU, CY0], [CU, CY1]) : face([-CU, CY1], [-CU, CY0])
      const at = (y: number) => (g > 0 ? y - CY0 : CY1 - y)
      for (const y of [-10.9, -7.6]) pane(win, F, at(y), 1.4, 16.6, 18.0, 0.06)
    })
    // pylons with braziers
    for (const [y0, y1] of PYL.ys) both((g: number) => {
      const [u0, u1] = g < 0 ? [-PYL.u1, -PYL.u0] : [PYL.u0, PYL.u1]
      box(wall, u0, u1, y0, y1, 0, PYL_T - 0.5)
      box(wall, u0 - 0.2, u1 + 0.2, y0 - 0.2, y1 + 0.2, PYL_T - 0.5, PYL_T)
      const cx = (u0 + u1) / 2, cy = (y0 + y1) / 2
      box(wall, cx - 0.65, cx + 0.65, cy - 0.65, cy + 0.65, PYL_T, PYL_T + 0.45)
      if (detail) {
        // the diamond panels on the pylon's faces above the wing roof
        for (const dir of [[0, -1], [0, 1], [g, 0]] as XY[]) {
          const F = faceAt([cx + dir[0] * (u1 - u0) / 2, cy + dir[1] * (y1 - y0) / 2], dir, (dir[0] ? y1 - y0 : u1 - u0) / 2)
          const m = F.L / 2, zc = 18.9
          fpoly(wall, F, [[m, zc - 0.85], [m + 0.65, zc], [m, zc + 0.85], [m - 0.65, zc]], 0.08, 1)
          for (const [p, q] of [[[m, zc - 0.85], [m + 0.65, zc]], [[m + 0.65, zc], [m, zc + 0.85]], [[m, zc + 0.85], [m - 0.65, zc]], [[m - 0.65, zc], [m, zc - 0.85]]] as [XY, XY][]) {
            const t: XY = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(t[0], t[1])
            poly(wall, [F.P(p[0], p[1], 0), F.P(q[0], q[1], 0), F.P(q[0], q[1], 0.08), F.P(p[0], p[1], 0.08)], [F.t[0] * (t[1] / L) + 0, F.t[1] * (t[1] / L), -t[0] / L])
          }
        }
        brazier(cx, cy, PYL_T + 0.45)
      } else {
        cyl(roof, cx, cy, 0.22, 0.22, PYL_T + 0.45, BRAZ_T - 0.9, 6)
        lathe(roof, cx, cy, [[0.25, BRAZ_T - 0.9], [0.75, BRAZ_T - 0.35], [0.6, BRAZ_T - 0.3], [0.3, BRAZ_T]], 6)
      }
    })
    // rear part: walls, cornice, glazed hipped roof
    const rr = rect(-RU, RU, CY1 - 0.01, RY1)
    prism(wall, rr, 0, RCOR1, { top: null })
    cornice(rr, RCOR0, RCOR1, 0.4)
    hipRoof(glass, -RU + 0.15, RU - 0.15, CY1 + 0.15, RY1 - 0.15, RCOR1, RTOP)
    both((g: number) => {
      const F = g > 0 ? face([RU, CY1], [RU, RY1]) : face([-RU, RY1], [-RU, CY1])
      const at = (y: number) => (g > 0 ? y - CY1 : RY1 - y)
      for (const y of [-1.0, 3.0]) pane(win, F, at(y), 1.3, 16.6, 17.8, 0.06)
    })
  }
  /** The bronze tripod brazier (High). */
  function brazier(cx: number, cy: number, z: number) {
    box(roof, cx - 0.42, cx + 0.42, cy - 0.42, cy + 0.42, z, z + 0.25)
    const zb = BRAZ_T - 0.85
    for (let i = 0; i < 3; i++) {
      const a = (2 * Math.PI * i) / 3 + Math.PI / 6
      limb(roof, [cx + 0.36 * Math.cos(a), cy + 0.36 * Math.sin(a), z + 0.25], [cx + 0.5 * Math.cos(a), cy + 0.5 * Math.sin(a), zb + 0.1], 0.07, 0.06, 5)
      lump(roof, cx + 0.5 * Math.cos(a), cy + 0.5 * Math.sin(a), zb + 0.15, 0.12, 0.12, 0.16, 6)
    }
    cyl(roof, cx, cy, 0.1, 0.1, z + 0.25, zb, 6)
    // a ring half-way up
    lathe(roof, cx, cy, [[0.15, z + 0.9], [0.45, z + 0.95], [0.45, z + 1.05], [0.15, z + 1.1]], 10)
    // the bowl and its flame finial
    lathe(roof, cx, cy, [[0.12, zb], [0.4, zb + 0.08], [0.72, zb + 0.4], [0.78, zb + 0.55], [0.6, zb + 0.55], [0.0, zb + 0.5]], 12)
    lathe(roof, cx, cy, [[0.3, zb + 0.5], [0.22, zb + 0.75], [0.0, BRAZ_T]], 8)
  }

  mark('central')
  // ===== Apse =====
  {
    const n = detail ? 16 : 10
    const ring: XY[] = [[APSE.r, APSE.y]]
    for (let i = 1; i < n; i++) ring.push([APSE.r * Math.cos((Math.PI * i) / n), APSE.y + APSE.r * Math.sin((Math.PI * i) / n)])
    ring.push([-APSE.r, APSE.y])
    prism(wall, ring, 0, APSE.cor1, { top: null })
    cornice(ring, APSE.cor0, APSE.cor1, 0.4)
    // conical roof: zinc, the upper part glazed
    const ap: V3 = [0, APSE.y, APSE.top]
    for (let i = 0; i < n; i++) {
      const a0 = (Math.PI * i) / n, a1 = (Math.PI * (i + 1)) / n
      const p = (a: number, r: number, z: number): V3 => [r * Math.cos(a), APSE.y + r * Math.sin(a), z]
      const rm = APSE.r * 0.45, zm = APSE.cor1 + (APSE.top - APSE.cor1) * (1 - 0.45)
      const out: V3 = [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), APSE.r / (APSE.top - APSE.cor1)]
      poly(roof, [p(a0, APSE.r, APSE.cor1), p(a1, APSE.r, APSE.cor1), p(a1, rm, zm), p(a0, rm, zm)], out)
      poly(glass, [p(a0, rm, zm), p(a1, rm, zm), ap], out)
    }
    poly(roof, [[APSE.r, APSE.y, APSE.cor1], ap, [-APSE.r, APSE.y, APSE.cor1]], [0, -1, 0])
    // windows on the facets facing the courtyard, the red band
    for (let i = 1; i < ring.length - 2; i++) {
      const F = face(ring[i], ring[i + 1])
      if (F.L < 1.5) continue
      if (i % 2 === 0) pane(win, F, F.L / 2, 1.2, UF0, UF1, 0.06)
      fbox(red, F, 0, F.L, RB0, RB1, 0, 0.08, 'k')
    }
    // the small exit at the back
    box(wall, -1.15, 1.2, APSE.y + APSE.r - 0.3, 14.7, 0, 3.4)
    box(wall, -1.35, 1.4, APSE.y + APSE.r - 0.3, 14.9, 3.4, 3.7)
  }

  mark('apse')
  // ===== Podium, portico, pediment =====
  {
    // podium
    const pr = rect(-POD.u, POD.u, POD.y0, CY0 + 0.01)
    prism(wall, pr, 0, PF, { top: wall })
    band(wall, pr, -0.3, 0.2, PF - 0.5, PF - 0.08)
    const S = face([-POD.u, POD.y0], [POD.u, POD.y0]), s = (u: number) => u + POD.u
    both((g: number) => {
      const [a, b] = g < 0 ? [s(-POD.u), s(-ST.ch - 0.2)] : [s(ST.ch + 0.2), s(POD.u)]
      stripes(S, a + 0.05, b - 0.05, G + 0.6, PF - 0.5)
      // side faces: a door under the portico, striped
      const F = g > 0 ? face([POD.u, POD.y0], [POD.u, CY0]) : face([-POD.u, CY0], [-POD.u, POD.y0])
      const c = F.L / 2
      // the door's sill is raised to 2.0 on a stone step block: the map's false hump reads 1.3-1.9 here (real street 0.6)
      pane(win, F, c, 1.7, 2.0, G + 3.4, 0.06)
      fbox(stone, F, c - 1.05, c + 1.05, 0, 2.0, 0, 0.35, 'kb')
      fbox(wall, F, c - 1.25, c + 1.25, G + 3.4, G + 3.85, 0, 0.18, 'k')
      if (detail) both((h: number) => fbox(wall, F, c + h * 1.05 - 0.2, c + h * 1.05 + 0.2, G, G + 3.4, 0, 0.14, 'k'))
      stripes(F, 0.05, F.L - 0.05, G + 0.6, PF - 0.5, [[c, 2.5, G, G + 3.85]])
      // a railing along the podium's side edge beside the columns
      if (detail) K.railing(stone, [g * (POD.u - 0.1), g < 0 ? CY0 : POD.y0 + 0.3], [g * (POD.u - 0.1), g < 0 ? POD.y0 + 0.3 : CY0], PF, 1.0, 1.2)
    })
    // columns: six across, one return each side, pilasters (antae) at the back wall
    for (const u of COLS) column(stone, u, COL_Y, COL_R, PF, COL_T, 'ionic')
    both((g: number) => column(stone, g * 7.25, -19.0, COL_R, PF, COL_T, 'ionic'))
    both((g: number) => fbox(stone, face([-CU, CY0], [CU, CY0]), g * 7.25 + CU - 0.4, g * 7.25 + CU + 0.4, PF, COL_T, 0, 0.25, 'k'))
    // doors at the back of the portico
    const B = face([-CU, CY0], [CU, CY0]), sb = (u: number) => u + CU
    pane(win, B, sb(0), 2.5, PF + 0.1, PF + 5.4, 0.3)
    both((g: number) => pane(win, B, sb(g * 2.9), 1.5, PF + 0.1, PF + 4.3, 0.3))
    if (detail) {
      fbox(wall, B, sb(0) - 1.65, sb(0) + 1.65, PF + 5.4, PF + 5.9, 0, 0.45, 'k')
      both((g: number) => {
        fbox(wall, B, sb(0) + g * 1.45 - 0.2, sb(0) + g * 1.45 + 0.2, PF + 0.12, PF + 5.4, 0, 0.4, 'k')
        fbox(wall, B, sb(g * 2.9) - 1.0, sb(g * 2.9) + 1.0, PF + 4.3, PF + 4.7, 0, 0.4, 'k')
      })
      // two lanterns beside the main door
      both((g: number) => box(roof, g * 1.95 - 0.15, g * 1.95 + 0.15, CY0 - 0.6, CY0 - 0.3, PF + 3.0, PF + 3.6))
    }
    // the portico floor step (stylobate) and ceiling/entablature
    box(stone, -ENT.u, ENT.u, ENT.y0 - 0.05, CY0, PF, PF + 0.12, 'bn')
    box(wall, -ENT.u, ENT.u, ENT.y0, CY0, COL_T, COL_T + 1.0) // architrave
    box(wall, -ENT.u - 0.05, ENT.u + 0.05, ENT.y0 - 0.05, CY0, COL_T + 1.0, COL_T + 2.05) // frieze
    box(wall, -ENT.cu, ENT.cu, ENT.cy0, CY0, COL_T + 2.05, ENT.top) // cornice
    if (detail) {
      // fascia lines on the architrave and dentils under the cornice
      box(wall, -ENT.u - 0.05, ENT.u + 0.05, ENT.y0 - 0.08, ENT.y0, COL_T + 0.45, COL_T + 0.55, 'n')
      for (let k = -24; k <= 24; k++) box(wall, k * 0.34 - 0.09, k * 0.34 + 0.09, ENT.y0 - 0.25, ENT.y0 - 0.05, COL_T + 1.85, COL_T + 2.05, 'n')
    }
    // the pediment: tympanum (set back), raking cornices, zinc roof back to the central block
    const half = ENT.cu
    const F = face([-half, ENT.cy0], [half, ENT.cy0]), P = F.P
    const sl = (PED - ENT.top) / half, D = CY0 - ENT.cy0
    fpoly(wall, F, [[0.6, ENT.top], [2 * half - 0.6, ENT.top], [half, PED - 0.5]], -0.4)
    for (const g of [-1, 1]) {
      const s0 = g < 0 ? 0 : 2 * half, si = g < 0 ? 0.6 : 2 * half - 0.6
      fpoly(wall, F, g < 0 ? [[0, ENT.top], [0.6, ENT.top], [half, PED - 0.5], [half, PED]] : [[2 * half, ENT.top], [half, PED], [half, PED - 0.5], [2 * half - 0.6, ENT.top]], 0)
      poly(wall, [P(si, ENT.top, 0), P(half, PED - 0.5, 0), P(half, PED - 0.5, -0.4), P(si, ENT.top, -0.4)], [-g * sl * F.t[0], -g * sl * F.t[1], -1])
      poly(roof, [P(s0, ENT.top, 0), P(half, PED, 0), P(half, PED, -D), P(s0, ENT.top, -D)], [g * sl * F.t[0], g * sl * F.t[1], 1])
    }
    // the ends of the raking cornice's slab above the entablature, at the back against the central block
    // (closed by the central block's wall)
    // Sculpture: the relief group in the tympanum and the acroteria
    const Fy = ENT.cy0 + 0.55 // the tympanum face is at cy0 + 0.4
    const zt = ENT.top
    if (detail) {
      // central figure enthroned, flanked by standing and seated figures, reclining at the ends
      const fig = (u: number, h: number, kind: 'stand' | 'sit' | 'lie', dir = 1) => {
        if (kind === 'stand') {
          lump(stone, u, Fy - 0.35, zt + h * 0.35, 0.32, 0.22, h * 0.36)
          lump(stone, u, Fy - 0.35, zt + h * 0.78, 0.22, 0.18, h * 0.16)
          lump(stone, u, Fy - 0.35, zt + h * 0.95, 0.13, 0.13, 0.15)
        } else if (kind === 'sit') {
          lump(stone, u, Fy - 0.35, zt + h * 0.25, 0.42, 0.25, h * 0.26)
          lump(stone, u - dir * 0.08, Fy - 0.35, zt + h * 0.65, 0.24, 0.18, h * 0.2)
          lump(stone, u - dir * 0.08, Fy - 0.35, zt + h * 0.92, 0.13, 0.13, 0.14)
        } else {
          lump(stone, u, Fy - 0.35, zt + h * 0.3, h * 0.55, 0.24, h * 0.3)
          lump(stone, u + dir * h * 0.45, Fy - 0.35, zt + h * 0.68, 0.14, 0.14, 0.15)
        }
      }
      fig(0, 1.95, 'sit')
      both((g: number) => {
        fig(g * 0.95, 1.75, 'stand')
        fig(g * 1.85, 1.6, 'stand')
        fig(g * 2.85, 1.3, 'sit', g)
        fig(g * 3.85, 1.15, 'sit', g)
        fig(g * 4.9, 0.95, 'lie', -g)
        fig(g * 6.3, 0.6, 'lie', -g)
      })
      // acroteria: palmettes at the apex and the corners
      const palm = (u: number, z: number, r: number) => {
        const Fp = face([u - r, ENT.cy0 + 0.15], [u + r, ENT.cy0 + 0.15])
        const pts: XY[] = []
        for (let i = 0; i <= 8; i++) { const a = Math.PI * (i / 8); pts.push([r + r * Math.cos(a) * 0.95, r * 1.25 * Math.sin(a)]) }
        fpoly(stone, Fp, pts.map(([x, y]: XY): XY => [x, z + y]), 0, 1)
        fpoly(stone, Fp, pts.map(([x, y]: XY): XY => [x, z + y]), -0.2, -1)
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i], q = pts[(i + 1) % pts.length], t: XY = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(t[0], t[1])
          if (L < 1e-6) continue
          poly(stone, [Fp.P(p[0], z + p[1], -0.2), Fp.P(q[0], z + q[1], -0.2), Fp.P(q[0], z + q[1], 0), Fp.P(p[0], z + p[1], 0)], [Fp.t[0] * (t[1] / L), Fp.t[1] * (t[1] / L), -t[0] / L])
        }
      }
      box(wall, -0.45, 0.45, ENT.cy0 + 0.05, ENT.cy0 + 0.55, PED - 0.3, PED + 0.15)
      palm(0, PED + 0.15, 0.55)
      both((g: number) => {
        box(wall, g * (half - 0.35) - 0.35, g * (half - 0.35) + 0.35, ENT.cy0 + 0.05, ENT.cy0 + 0.65, zt, zt + 0.3)
        palm(g * (half - 0.35), zt + 0.3, 0.38)
      })
    } else {
      // the group as a low relief mass and the apex block
      fpoly(stone, F, [[2.2, zt], [2 * half - 2.2, zt], [2 * half - 4.3, zt + 0.9], [half + 0.6, zt + 1.9], [half - 0.6, zt + 1.9], [4.3, zt + 0.9]], -0.15)
      box(stone, -0.5, 0.5, ENT.cy0 + 0.05, ENT.cy0 + 0.55, PED - 0.3, PED + 0.7)
    }
  }

  mark('portico')
  // ===== The stair, its cheeks and the lions =====
  {
    const n = detail ? 24 : 16 // the real stair has about 38; fewer, deeper steps read as steps at map scale
    const rise = (PF - ST.z0) / n, run = (ST.y1 - ST.y0) / n
    for (let k = 0; k < n; k++) {
      const y = ST.y0 + k * run, z0 = k === 0 ? 0 : ST.z0 + k * rise, z1 = ST.z0 + (k + 1) * rise
      // a lit nosing (45% of the rise) over an undercut riser that leans back and faces down: each step reads
      // as a pale line over a shaded band, from the square as well as from above
      const yt = Math.min(y + run + 0.12, ST.y1), zn = z1 - rise * 0.45
      poly(stone, [[-ST.u, y, zn], [ST.u, y, zn], [ST.u, y, z1], [-ST.u, y, z1]], [0, -1, 0])
      poly(stone, [[-ST.u, y, zn], [-ST.u, y + 0.03, zn], [ST.u, y + 0.03, zn], [ST.u, y, zn]], [0, 0, -1])
      poly(stone, [[-ST.u, y + 0.12, z0], [ST.u, y + 0.12, z0], [ST.u, y + 0.03, zn], [-ST.u, y + 0.03, zn]], [0, -(zn - z0), -0.09])
      poly(stone, [[-ST.u, y, z1], [ST.u, y, z1], [ST.u, yt, z1], [-ST.u, yt, z1]], [0, 0, 1])
    }
    // the cheeks: sloping solid walls, top 0.9 above the step noses, with a coping
    const top = (y: number) => ST.z0 + rise + ((y - ST.y0) / (ST.y1 - ST.y0)) * (PF - ST.z0 - rise) + 0.95
    both((g: number) => {
      const [u0, u1] = g < 0 ? [-ST.ch, -ST.u] : [ST.u, ST.ch]
      const Fo = g < 0 ? face([u0, ST.y1], [u0, ST.y0]) : face([u1, ST.y0], [u1, ST.y1])
      const Fi = g < 0 ? face([u1, ST.y0], [u1, ST.y1]) : face([u0, ST.y1], [u0, ST.y0])
      const prof = (F: Face, fwd: boolean): XY[] => {
        const at = (y: number) => (fwd ? y - ST.y0 : ST.y1 - y)
        return [[at(ST.y0), 0], [at(ST.y1), 0], [at(ST.y1), top(ST.y1)], [at(ST.y0), top(ST.y0)]]
      }
      fpoly(stone, Fo, prof(Fo, g > 0), 0, 1)
      fpoly(stone, Fi, prof(Fi, g < 0), 0, 1)
      poly(stone, [[u0, ST.y0, top(ST.y0)], [u1, ST.y0, top(ST.y0)], [u1, ST.y1, top(ST.y1)], [u0, ST.y1, top(ST.y1)]], [0, -0.4, 1])
      poly(stone, [[u0, ST.y0, 0], [u1, ST.y0, 0], [u1, ST.y0, top(ST.y0)], [u0, ST.y0, top(ST.y0)]], [0, -1, 0])
      if (detail) {
        // a coping projecting a little
        const c0 = u0 - 0.08, c1 = u1 + 0.08
        poly(stone, [[c0, ST.y0, top(ST.y0) + 0.18], [c1, ST.y0, top(ST.y0) + 0.18], [c1, ST.y1, top(ST.y1) + 0.18], [c0, ST.y1, top(ST.y1) + 0.18]], [0, -0.4, 1])
        poly(stone, [[c0, ST.y0, top(ST.y0)], [c1, ST.y0, top(ST.y0)], [c1, ST.y0, top(ST.y0) + 0.18], [c0, ST.y0, top(ST.y0) + 0.18]], [0, -1, 0])
        for (const [x, o] of [[c0, -1], [c1, 1]] as [number, number][]) poly(stone, [[x, ST.y0, top(ST.y0)], [x, ST.y1, top(ST.y1)], [x, ST.y1, top(ST.y1) + 0.18], [x, ST.y0, top(ST.y0) + 0.18]], [o, 0, 0])
        poly(stone, [[c0, ST.y0, top(ST.y0)], [c1, ST.y0, top(ST.y0)], [c1, ST.y1, top(ST.y1)], [c0, ST.y1, top(ST.y1)]], [0, 0.4, -1])
      }
      // the lion pedestal at the head of the cheek, and the lion on it
      const pc = (u0 + u1) / 2, py0 = ST.y1 - 2.4, ptop = PF + 1.3
      box(stone, u0 - 0.1, u1 + 0.1, py0, ST.y1, 0, ptop - 0.25)
      box(stone, u0 - 0.2, u1 + 0.2, py0 - 0.1, ST.y1, ptop - 0.25, ptop)
      lion(pc, py0 + 1.25, ptop)
    })
  }
  /** A couchant lion facing the square (-y): body, haunch, mane, head, forepaws. */
  function lion(cx: number, cy: number, z: number) {
    // a plinth slab, then the lion: low body and haunch behind, the raised maned head in front
    box(stone, cx - 0.62, cx + 0.62, cy - 1.15, cy + 1.05, z, z + 0.16)
    const zb = z + 0.16
    if (!detail) {
      lump(stone, cx, cy + 0.3, zb + 0.42, 0.5, 0.85, 0.44, 6)
      lump(stone, cx, cy - 0.45, zb + 0.85, 0.5, 0.42, 0.62, 6)
      lump(stone, cx, cy - 0.85, zb + 1.05, 0.28, 0.3, 0.3, 6)
      return
    }
    lump(stone, cx, cy + 0.3, zb + 0.42, 0.48, 0.9, 0.42)
    lump(stone, cx, cy + 0.72, zb + 0.5, 0.5, 0.42, 0.5)
    lump(stone, cx, cy - 0.42, zb + 0.82, 0.52, 0.45, 0.68)
    lump(stone, cx, cy - 0.78, zb + 1.18, 0.3, 0.32, 0.32)
    lump(stone, cx, cy - 1.06, zb + 1.08, 0.16, 0.16, 0.14, 6)
    for (const g of [-1, 1]) limb(stone, [cx + g * 0.24, cy - 0.55, zb + 0.4], [cx + g * 0.24, cy - 1.12, zb + 0.12], 0.14, 0.12)
    limb(stone, [cx + 0.38, cy + 1.0, zb + 0.22], [cx + 0.48, cy + 0.15, zb + 0.08], 0.07, 0.06)
  }

  mark('stair')
  // ===== West gallery wing (gabled, glass along the ridge) =====
  {
    const ring = rect(WW.u0, WW.u1, WW.y0, WW.y1)
    prism(wall, ring, 0, WW.cor1, { top: null })
    const xr = (WW.u0 + WW.u1) / 2
    // cornices on the long sides; the gable ends get raking cornices
    for (const [a, b] of [[[WW.u0, WW.y1], [WW.u0, WW.y0]], [[WW.u1, WW.y0], [WW.u1, WW.y1]]] as [XY, XY][]) {
      const F = face(a, b)
      fbox(wall, F, -0.5, F.L + 0.5, WW.cor0, WW.cor0 + 0.5, -0.3, 0.12, '')
      fbox(wall, F, -0.6, F.L + 0.6, WW.cor0 + 0.5, WW.cor1, -0.3, 0.6, '')
      consoles(F, 0.6, F.L - 0.6, WW.cor0 - 0.9, WW.cor0)
    }
    gableRoof(roof, wall, WW.u0 - 0.6, WW.u1 + 0.6, WW.y0, WW.y1, WW.cor1, WW.ridge, xr, [true, true])
    // glass along the ridge on both slopes
    for (const g of [-1, 1]) {
      const e = g < 0 ? WW.u0 - 0.6 : WW.u1 + 0.6, k = 3.6 / ((xr - e) * -g)
      const zAt = (x: number) => WW.cor1 + ((x - e) / (xr - e)) * (WW.ridge - WW.cor1)
      const x0 = xr + g * 0.15, x1 = xr + g * 3.6
      roofPanel(glass, [[x0, 7.0, zAt(x0)], [x1, 7.0, zAt(x1)], [x1, 29.6, zAt(x1)], [x0, 29.6, zAt(x0)]], [g * (WW.ridge - WW.cor1), 0, Math.abs(xr - e)])
      void k
    }
    // the north gable: the raking cornice as a band
    {
      const F = face([WW.u1 + 0.6, WW.y1], [WW.u0 - 0.6, WW.y1]), h = F.L / 2
      const rise = WW.ridge - WW.cor1
      for (const g of [-1, 1]) {
        const s0 = g < 0 ? 0 : F.L
        fpoly(wall, F, g < 0 ? [[0, WW.cor1], [h, WW.cor1 + rise], [h, WW.cor1 + rise + 0.45], [0, WW.cor1 + 0.45]] : [[F.L, WW.cor1], [F.L, WW.cor1 + 0.45], [h, WW.cor1 + rise + 0.45], [h, WW.cor1 + rise]], 0.3)
        fpoly(wall, F, g < 0 ? [[0, WW.cor1], [h, WW.cor1 + rise], [h, WW.cor1 + rise + 0.45], [0, WW.cor1 + 0.45]] : [[F.L, WW.cor1], [F.L, WW.cor1 + 0.45], [h, WW.cor1 + rise + 0.45], [h, WW.cor1 + rise]], 0, -1)
        poly(wall, [F.P(s0, WW.cor1, 0), F.P(s0, WW.cor1, 0.3), F.P(s0, WW.cor1 + 0.45, 0.3), F.P(s0, WW.cor1 + 0.45, 0)], [g * F.t[0], g * F.t[1], 0])
        poly(wall, [F.P(s0, WW.cor1 + 0.45, 0), F.P(h, WW.cor1 + rise + 0.45, 0), F.P(h, WW.cor1 + rise + 0.45, 0.3), F.P(s0, WW.cor1 + 0.45, 0.3)], [g * F.t[0] * rise, g * F.t[1] * rise, h])
        poly(wall, [F.P(s0, WW.cor1, 0.3), F.P(h, WW.cor1 + rise, 0.3), F.P(h, WW.cor1 + rise, 0), F.P(s0, WW.cor1, 0)], [-g * F.t[0] * rise, -g * F.t[1] * rise, -h])
      }
      if (detail) disc(win, F, h, WW.cor1 + 1.3, 0.55, 0.06, 12)
    }
    // facades: striped ground floor, red band, red blind panels above (top-lit galleries)
    const west = face([WW.u0, WW.y1], [WW.u0, WW.y0]), Lw = west.L
    const bw = Lw / 6
    for (let k = 0; k < 6; k++) {
      const c = bw * (k + 0.5)
      gfWin(west, c, 1.8)
      blind(west, c, 1.9, UF0 + 0.65, UF1 + 1.85)
    }
    redBand(west, 0, Lw, RB0, RB1, Array.from({ length: 5 }, (_: unknown, k: number) => bw * (k + 1)))
    stripes(west, 0.05, Lw - 0.05, G + 0.6, RB0 - 0.3, Array.from({ length: 6 }, (_: unknown, k: number): [number, number, number, number] => [bw * (k + 0.5), 1.8, GF0 - 0.2, GF1 + 0.32]))
    fbox(wall, west, 0, Lw, RB0 - 0.3, RB0, 0, 0.14, 'k')
    const north = face([WW.u1, WW.y1], [WW.u0, WW.y1]), Ln = north.L
    for (const c of [Ln * 0.2, Ln * 0.5, Ln * 0.8]) {
      gfWin(north, c, 1.8, GB + 2.1, GB + 5.1)
      blind(north, c, 1.9, UF0 + 0.65, UF1 + 1.85)
    }
    redBand(north, 0, Ln, RB0, RB1, [Ln * 0.35, Ln * 0.65])
    stripes(north, 0.05, Ln - 0.05, GB + 0.6, RB0 - 0.3, [Ln * 0.2, Ln * 0.5, Ln * 0.8].map((c: number): [number, number, number, number] => [c, 1.8, GB + 1.9, GB + 5.42]))
    const east = face([WW.u1, WW.y0], [WW.u1, WW.y1]), Le = east.L
    for (let k = 0; k < 6; k++) {
      const c = (Le / 6) * (k + 0.5)
      gfWin(east, c, 1.8, GB + 2.1, GB + 5.1)
      blind(east, c, 1.9, UF0 + 0.65, UF1 + 1.85)
    }
    redBand(east, 0, Le, RB0, RB1)
  }

  mark('west gallery')
  // ===== East gallery wing (gabled, glazed) =====
  {
    const ring = rect(EW.u0, EW.u1, EW.y0, EW.y1)
    prism(wall, ring, 0, EW.cor1, { top: null })
    const xr = (EW.u0 + EW.u1) / 2
    for (const [a, b] of [[[EW.u0, EW.y1], [EW.u0, EW.y0]], [[EW.u1, EW.y0], [EW.u1, EW.y1]]] as [XY, XY][]) {
      const F = face(a, b)
      fbox(wall, F, -0.4, F.L + 0.4, EW.cor0, EW.cor0 + 0.4, -0.3, 0.12, '')
      fbox(wall, F, -0.5, F.L + 0.5, EW.cor0 + 0.4, EW.cor1, -0.3, 0.5, '')
    }
    gableRoof(roof, wall, EW.u0 - 0.5, EW.u1 + 0.5, EW.y0, EW.y1, EW.cor1, EW.ridge, xr, [true, true])
    for (const g of [-1, 1]) {
      const e = g < 0 ? EW.u0 - 0.5 : EW.u1 + 0.5
      const zAt = (x: number) => EW.cor1 + ((x - e) / (xr - e)) * (EW.ridge - EW.cor1)
      const x0 = xr + g * 0.15, x1 = xr + g * 4.2
      roofPanel(glass, [[x0, 7.0, zAt(x0)], [x1, 7.0, zAt(x1)], [x1, 21.4, zAt(x1)], [x0, 21.4, zAt(x0)]], [g * (EW.ridge - EW.cor1), 0, Math.abs(xr - e)])
    }
    // the east face above the lake wing: four red blind panels with roundels between
    const F = face([EW.u1, EW.y0], [EW.u1, EW.y1]), L = F.L, bw = L / 4
    for (let k = 0; k < 4; k++) blind(F, bw * (k + 0.5), 2.9, 10.9, 12.15)
    for (let k = 1; k < 4; k++) {
      disc(wall, F, bw * k, 11.52, 0.36, 0.1, detail ? 12 : 8)
      if (detail) K.discRing(wall, F, bw * k, 11.52, 0.36, 0.46, 0.14, 12)
    }
    fbox(wall, F, 0, L, PCREST + 0.1, PCREST + 0.4, 0, 0.12, 'k')
    // courtyard face: windows on two floors
    const W = face([EW.u0, EW.y1], [EW.u0, EW.y0]), Lw = W.L
    for (let k = 0; k < 4; k++) {
      const c = (Lw / 4) * (k + 0.5)
      gfWin(W, c, 1.8, GB + 2.1, GB + 5.1)
      ufWin(W, c, 1.8, UF0, UF1 - 0.5)
    }
    redBand(W, 0, Lw, RB0, RB1)
  }

  mark('east gallery')
  // ===== Glazed corridor behind =====
  {
    const n = detail ? 10 : 6
    const ring: XY[] = [[CO.u0, CO.y0], [CO.u1, CO.y0], [CO.u1, CO.y1], [CO.u0, CO.y1]]
    const cy = (CO.y0 + CO.y1) / 2, r = CO.bay
    for (let i = 1; i < n; i++) ring.push([CO.u0 - r * Math.sin((Math.PI * i) / n), cy + r * Math.cos((Math.PI * i) / n)])
    // the bay: half-round, closing the straight ends to (u0, cy +- r)
    const full: XY[] = [[CO.u0, CO.y0], [CO.u1, CO.y0], [CO.u1, CO.y1], [CO.u0, CO.y1], [CO.u0, cy + r]]
    for (let i = 1; i < n; i++) full.push([CO.u0 - r * Math.sin((Math.PI * i) / n), cy + r * Math.cos((Math.PI * i) / n)])
    full.push([CO.u0, cy - r])
    prism(wall, full, 0, CO.top - 0.6, { top: null })
    band(wall, full, -0.3, 0.35, CO.top - 0.6, CO.top)
    K.cap(roof, offset(orient(full, true), -0.3), [], CO.top)
    sawStrips(CO.u0 + 1.0, CO.u1 - 4.0, CO.y0 + 1.0, CO.y1 - 1.0, detail ? 9 : 6, 0.6, () => CO.top, [])
    // north face windows
    const F = face([CO.u1, CO.y1], [CO.u0, CO.y1]), L = F.L
    for (let k = 0; k < 6; k++) {
      const c = (L / 6) * (k + 0.5)
      gfWin(F, c, 1.6, GB + 2.0, GB + 4.8)
      pane(win, F, c, 1.6, GB + 6.0, GB + 8.0, 0.06)
    }
    void ring
  }

  mark('corridor')
  // ===== Extension (2023-25) and the glass bridge =====
  {
    const ring = rect(EX.u0, EX.u1, EX.y0, EX.y1)
    prism(stone, ring, 0, EX.top, { top: null })
    const inner = offset(orient(ring, true), -0.25)
    K.cap(stone, inner, [], EX.top - 0.25)
    K.walls(stone, [...inner].reverse(), EX.top - 0.25, EX.top)
    K.cap(stone, orient(ring, true), [[...inner].reverse()], EX.top)
    // skylights on the roof
    for (const u of [-13.0, -6.5, -0.5, 5.5]) box(glass, u - 0.8, u + 0.8, 45.2, 46.8, EX.top - 0.25, EX.top + 0.25, 'b')
    // east face (Architraveller 2026, taken from the courtyard to the south-east): a full-height glass
    // slit at its south end, a concrete panel, then a tall glazed bay to the north end; the long
    // south face along the lane is plain concrete
    const E = face([EX.u1, EX.y0], [EX.u1, EX.y1])
    fbox(glass, E, 0.3, 1.9, 0, EX.top - 0.6, 0, 0.07, 'k')
    fbox(glass, E, 7.0, 14.15, 0, 8.1, 0, 0.07, 'k')
    if (detail) {
      for (let k = 1; k < 5; k++) fbox(stone, E, 7.0 + k * 1.43 - 0.05, 7.0 + k * 1.43 + 0.05, 0, 8.1, 0.07, 0.15, 'k')
      fbox(stone, E, 7.0, 14.15, 4.1, 4.2, 0.07, 0.15, 'k')
      for (const h of [3.0, 6.0]) fbox(stone, E, 0.3, 1.9, h, h + 0.08, 0.07, 0.13, 'k')
    }
    // the glass bridge: a slab on the gallery's gable and the extension's west face, glass walls, a thin roof
    const lr = rect(LK.u0, LK.u1, LK.y0, LK.y1)
    box(stone, LK.u0, LK.u1, LK.y0, LK.y1, LK.z0, LK.z0 + 0.35)
    prism(glass, offset(orient(lr, true), -0.1), LK.z0 + 0.35, LK.z1 - 0.3, { top: null })
    box(stone, LK.u0 - 0.05, LK.u1 + 0.05, LK.y0, LK.y1 + 0.05, LK.z1 - 0.3, LK.z1)
    if (detail) {
      // mullions on the glass walls
      for (const [a, b] of [[[LK.u0, LK.y1], [LK.u0, LK.y0]], [[LK.u1, LK.y0], [LK.u1, LK.y1]], [[LK.u1, LK.y1], [LK.u0, LK.y1]]] as [XY, XY][]) {
        const F = face(a, b), m = Math.max(1, Math.round(F.L / 1.6))
        for (let k = 1; k < m; k++) fbox(stone, F, (F.L * k) / m - 0.05, (F.L * k) / m + 0.05, LK.z0 + 0.35, LK.z1 - 0.3, -0.1, 0.0, 'k')
      }
      // gate piers under the bridge
      for (const y of [LK.y0 + 1.0, LK.y1 - 4.2]) box(stone, LK.u0 + 0.2, LK.u0 + 0.8, y - 0.3, y + 0.3, 0, LK.z0)
    }
  }

  mark('extension')
  const parts = [wall, stone, red, roof, win, glass]
  shiftX(parts, XA)
  return { wall, stone, red, roof, win, glass }
}

if (import.meta.main) {
  const WALL = finish('render-sand', 0xe6cba4)
  const STONE = finish('sandstone-grey', 0xcfc6b4)
  const RED = finish('pompeian-red', 0xa96f5a)
  const ZINC = finish('zinc-patina', 0x878b83)
  const GLASS: MaterialSpec = finish('roof-glass', 0x6f7d86, 0.35)
  for (const detail of [false, true]) {
    const m = buildMuseum(detail)
    writeModel(`models/schwerin-staatliches-museum${detail ? '.detail' : ''}.glb`, 'schwerin-staatliches-museum', [
      { part: m.wall, material: WALL },
      { part: m.stone, material: STONE },
      { part: m.red, material: RED },
      { part: m.roof, material: ZINC },
      { part: m.win, material: PALETTE.window },
      { part: m.glass, material: GLASS },
    ])
  }
}
