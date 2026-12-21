/**
 * Marstall, Schwerin (Werderstraße 124): the grand-ducal stables of
 * 1838-43 by Georg Adolph Demmler on the Schweriner See, now the state
 * ministry for education. A long, low classicist ring in pale cream render
 * round a courtyard open to the west: two-storey wings, six three-storey
 * pavilions with low hipped zinc roofs, and on the lake front the riding
 * hall, a tall rusticated block of seven great round-arched windows under
 * a gabled roof with pediments at both ends, crossed in the middle by a
 * raised attic block with three lunettes and a pediment towards the lake
 * and towards the courtyard. Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-marstall.ts
 * Writes models/schwerin-marstall.glb (Low) and
 * models/schwerin-marstall.detail.glb (High).
 *
 * Frame: x east, y north, z up, metres, turned to bearing 7.7 (the long
 * OSM edges run at 7.5-8.0 deg true). Origin = area centroid of OSM
 * way/25541371, 11.42192 E, 53.62768 N. Everything is authored as
 * axis-aligned rectangles in this frame (OSM's edges are square to it
 * within 0.2 m).
 *
 * What makes it the Marstall, and how each is drawn
 * 1. The riding hall on the lake (east) front: rusticated walls, seven tall
 *    round-arched windows in rusticated arch rings on the lake and the
 *    courtyard side (the middle one on the courtyard side is the door),
 *    rusticated corner piers, a frieze with roundels and a cornice; a
 *    north-south gabled roof with a pediment and a lunette at each end.
 * 2. The raised attic block across the hall's middle: three lunettes on
 *    each long face, pilaster strips, and an east-west gable with a
 *    pediment holding two small arched windows, on the lake and on the
 *    courtyard side.
 * 3. Six three-storey pavilions (four corners, two at the mouth of the
 *    courtyard on Werderstraße) with low hipped roofs: arched ground-floor
 *    windows (pairs under a blind arch on the narrow faces), two floors of
 *    upright windows, corner pilaster strips, a corbel frieze and cornice;
 *    the mouth pavilions' doors face each other across the entrance drive.
 * 4. The long two-storey wings with low, lopsided roofs (ridge near the
 *    courtyard side), paired windows in a steady bay rhythm: segment- or
 *    round-headed below, round-headed or square above, a row of small
 *    square attic openings on the east and west wings.
 * 5. Pale cream render, a lighter cream for cornices and trim, grey zinc
 *    roofs.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/25541371 (building=
 *   public, "Schweriner Marstall", Q1650907) and its 15 building:part ways
 *   218618631 (riding hall), 218618638 (raised middle), 218618639-218618644
 *   (wings), 218618645-218618650 (pavilions). OSM's heights (7/9/11/13 m)
 *   and roof shapes (flat/gabled/hipped) are wrong: heights from the DOM.
 * - (c) GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs, .../dgm_wcs) for every
 *   height; 20 cm orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop)
 *   for the roof plan (hall gable north-south, attic gable east-west,
 *   hipped pavilions).
 * - Map terrain: Mapterhorn via tools/terrain.ts (see Ground).
 * - Published: https://de.wikipedia.org/wiki/Schweriner_Marstall (Demmler,
 *   1838-1843, riding hall towards the lake, now a ministry).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Aerial image of Schweriner Marstall (view from the southeast)", Carsten Steger, CC BY-SA 4.0 (2023; roofs, hall, pediments, wings)
 *     https://commons.wikimedia.org/wiki/File:Aerial_image_of_Schweriner_Marstall_(view_from_the_southeast).jpg
 *   "Schwerin Marstall volle Breite", Dellex, CC BY-SA 4.0 (2019; the whole lake front, hall facade, east wings)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Marstall_volle_Breite.jpg
 *   "Marstall in Schwerin (1)"-"(4)", Krzysztof Golik, CC BY-SA 4.0 (2023; the Werderstraße side, pavilions and west wings)
 *     https://commons.wikimedia.org/wiki/File:Marstall_in_Schwerin_(1).jpg (and (2), (3), (4))
 *   "Schweriner Marstall Nordflügel 01" and "... Südflügel 01", Marcel Rogge, CC BY-SA 4.0 (2015; mouth pavilions)
 *     https://commons.wikimedia.org/wiki/File:Schweriner_Marstall_Nordflügel_01.jpg
 *   "Schweriner Marstall 2021 001"-"004", Don-kun, CC BY-SA 4.0 (sunlit colour, pavilions, west wings)
 *     https://commons.wikimedia.org/wiki/File:Schweriner_Marstall_2021_001.jpg
 *   "Schwerin 2017 by-RaBoe 008" and "010", Ra Boe, CC BY-SA 3.0 de (mouth pavilion fronts with doors)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_2017_by-RaBoe_008.jpg
 *   "Schweriner Marstall", Wismarczyk, CC BY-SA 3.0 (2010; courtyard face of the hall)
 *     https://commons.wikimedia.org/wiki/File:Schweriner_Marstall.jpg
 *   "Schwerin-Marstall1-Asio", Asio otus, CC BY-SA 3.0 (from the Schloss tower; hall south pediment)
 *     https://commons.wikimedia.org/wiki/File:Schwerin-Marstall1-Asio.jpg
 *   "Schweriner Marstall im Frühling", Dr.Xos, CC BY-SA 4.0 (2024; south wing)
 *     https://commons.wikimedia.org/wiki/File:Schweriner_Marstall_im_Frühling.jpg
 *   "Schwerin, Marstall-", Gymnasium Melle - Foto Gruppe, CC BY-SA 3.0 (night, courtyard)
 *     https://commons.wikimedia.org/wiki/File:Schwerin,_Marstall-.jpg
 *   "Schwerin Marstall 2009-10-20 015", Niteshift, CC BY 3.0 (from above, north-west)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Marstall_2009-10-20_015.jpg
 * - Look-only: none.
 *
 * Numbers
 * - Measured (DOM, converted to the model's y = 0 at 38.86 m, the lowest
 *   map terrain under the footprint, which is 0.5 m above the DOM's
 *   ground_min): wing eaves 9.8, wing ridges 11.2 about 3.8 m in from the
 *   courtyard face; pavilion eaves 11.8 and hip ridges 14.1; hall eaves
 *   12.3 and ridge 16.9; attic block eaves 17.1 and ridge 22.0 (the DOM
 *   reads 21.6, which undercuts a narrow ridge; 22.0 from photo q3); the annex on the south wing's courtyard side
 *   4.9.
 * - Plan from OSM (the parts' edges, squared to the frame).
 * - From the photos (scaled by OSM widths): the hall's arched windows
 *   2.7 m wide, sills 2.6, springing 6.6; the arch rings 0.7 m with keystones; frieze
 *   roundels at 9.95; the attic lunettes (r 1.45, base 14.2, 5.6 m apart);
 *   the pediment windows; pavilion storeys (ground-floor arches to 3.55,
 *   string course 5.35, upper windows 6.0-8.0 and 8.8-10.0, corbel frieze
 *   10.4-10.9); bay counts per face (lake-side wings 9 pairs, the north and
 *   south wings 11, the west wings 6; mouth pavilions 9 axes on the drive
 *   faces, three on the narrow faces).
 * - Estimated: the courtyard faces of the north, south and east wings (one
 *   oblique photo; drawn like their outer faces), the north faces of the
 *   north pavilions (seen far off only), window widths of the wings, the
 *   annex (DOM and orthophoto only; drawn plain).
 * - Simplified: the wings' segmental window heads drawn square; the wings'
 *   own corbel friezes drawn as a plain frieze band; the rustication of the
 *   pavilions' ground floors only on their narrow faces (High); skylights and roof
 *   hatches left out.
 * - Colours from the sunlit 2021 photos and the aerial: cream render
 *   0xeedfc0, lighter cream trim 0xf7efe0, dark blue-grey zinc 0x5f666e, rustication
 *   joints 0xc2ac85 (bands across the hall's long walls), glass 0x4f6171
 *   (aerial roof sample 8696b1).
 * - Night: windows lit where the photos show windows; a floodlight on the
 *   hall's courtyard (west) face and pediment only, as photo q8 shows it.
 * - Ground: the map terrain under the footprint lies 0.0-0.6 m over y = 0,
 *   about 0.4 along the lake front and the drive, 0.7 at the hall's
 *   courtyard door. Everything above y = 0 is lifted 0.3 m (LIFT); door
 *   sills 0.65 + 0.3 and 0.7 + 0.3; the socle and walls run plain down to
 *   y = 0. Elevation 0.
 * - Night: windows glow; the doors are `entrance`. The night photo shows
 *   the hall's courtyard front and pediment floodlit, so those faces carry
 *   `_FLOODLIGHT`; the pavilions there are lit only by street lamps.
 * - Not drawn: the blue horse sculptures in front of the lake front (a
 *   separate artwork), flagpoles, lamps.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, rect, orient, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Triangulation (copied from schwerin-rathaus.ts: the kit's version can
// cross its hole bridges on faces with many holes) ===========================
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h) => orient(h, false)).sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])))
  hs.forEach((h, hi) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      {
        const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
        const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
        if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      }
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      const k = idx.findIndex((_, k2) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck with ${JSON.stringify(idx.map((i) => ring[i].map((v) => +v.toFixed(3))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i) => ring[i]))
  return tris
}

// ===== Plan and heights ======================================================
const OV = 0.4 // eave overhang = cornice projection
const T_WING = 9.8, R_WING = 11.2, RIDGE_IN = 3.8 // wing eaves, ridge, ridge distance from the courtyard face
const T_PAV = 11.8, R_PAV = 14.1
const T_HALL = 12.3, R_HALL = 16.9
const T_X = 17.1, R_X = 22.0 // the attic block
const T_ANNEX = 4.9
const G = 0.65 // door sills on the drive (map terrain 0.9 over y = 0, after LIFT)
const G_HALL_W = 0.7 // the hall's courtyard door (map terrain 1.0, after LIFT)
/**
 * Everything above y = 0 is lifted by LIFT at the end: the map puts y = 0 at
 * 38.69 m, 0.17 m under the lowest DOM-era ground, and the ground along the
 * facades lies 0.4-1.0 m over it. Heights below are authored from that
 * level; the walls still run down to y = 0.
 */
const LIFT = 0.3

type Kind = 'pav' | 'wingE' | 'wingW' | 'wingN' | 'hall' | 'annex'
type Vol = { id: string; kind: Kind; x0: number; x1: number; y0: number; y1: number; top: number; court?: 'n' | 's' | 'e' | 'w' }
const VOLS: Vol[] = [
  { id: 'PWN', kind: 'pav', x0: -49.7, x1: -26.2, y0: 32.9, y1: 44.7, top: T_PAV },
  { id: 'PWS', kind: 'pav', x0: -49.8, x1: -26.3, y0: -36.5, y1: -24.8, top: T_PAV },
  { id: 'WWN', kind: 'wingW', x0: -43.6, x1: -32.4, y0: 44.4, y1: 74.0, top: T_WING, court: 'e' },
  { id: 'WWS', kind: 'wingW', x0: -44.5, x1: -31.6, y0: -65.8, y1: -36.2, top: T_WING, court: 'e' },
  { id: 'PNW', kind: 'pav', x0: -46.9, x1: -29.0, y0: 73.7, y1: 87.4, top: T_PAV },
  { id: 'PSW', kind: 'pav', x0: -47.1, x1: -29.2, y0: -81.0, y1: -65.5, top: T_PAV },
  { id: 'WN', kind: 'wingN', x0: -29.3, x1: 19.3, y0: 75.2, y1: 85.8, top: T_WING, court: 's' },
  { id: 'WS', kind: 'wingN', x0: -29.5, x1: 19.0, y0: -79.5, y1: -67.0, top: T_WING, court: 'n' },
  { id: 'PNE', kind: 'pav', x0: 19.0, x1: 36.9, y0: 73.5, y1: 87.3, top: T_PAV },
  { id: 'PSE', kind: 'pav', x0: 18.7, x1: 36.8, y0: -81.0, y1: -65.6, top: T_PAV },
  { id: 'EN', kind: 'wingE', x0: 22.0, x1: 33.6, y0: 25.4, y1: 73.8, top: T_WING, court: 'w' },
  { id: 'ES', kind: 'wingE', x0: 21.3, x1: 34.3, y0: -65.9, y1: -17.3, top: T_WING, court: 'w' },
  { id: 'HALL', kind: 'hall', x0: 17.0, x1: 38.6, y0: -17.6, y1: 25.7, top: T_HALL },
  { id: 'ANNEX', kind: 'annex', x0: -7.9, x1: -2.6, y0: -67.3, y1: -63.5, top: T_ANNEX },
]
const HALL = VOLS.find((v) => v.id === 'HALL') as Vol
const XB = { x0: HALL.x0, x1: HALL.x1, y0: -5.7, y1: 13.9 } // the raised attic block across the hall
const HALL_XC = (HALL.x0 + HALL.x1) / 2, XB_YC = (XB.y0 + XB.y1) / 2

// ===== Openings ==============================================================
type Row = { t: 'rect' | 'arch' | 'blind'; w: number; h0: number; h1: number; gap?: number }
type Opening = { t: 'rect' | 'arch' | 'blind' | 'door' | 'lunette'; s: number; w: number; h0: number; h1: number; depth: number; bars?: boolean }
type Bay = { s: number; rows: Row[]; door?: { w: number; h0: number; spring: number }; blindArch?: { w: number; spring: number } }
type Side = 'n' | 's' | 'e' | 'w'

const ROWS: Record<string, Row[]> = {
  pavWide: [
    { t: 'arch', w: 1.15, h0: 1.3, h1: 3.55 },
    { t: 'rect', w: 1.2, h0: 6.0, h1: 8.0 },
    { t: 'rect', w: 1.1, h0: 8.8, h1: 10.0 },
  ],
  pavNarrow: [
    { t: 'arch', w: 0.95, h0: 1.3, h1: 3.3, gap: 0.5 },
    { t: 'rect', w: 1.3, h0: 6.0, h1: 8.0 },
    { t: 'rect', w: 1.2, h0: 8.8, h1: 10.0 },
  ],
  wingE: [
    { t: 'rect', w: 0.95, h0: 1.4, h1: 3.5, gap: 0.5 },
    { t: 'arch', w: 0.95, h0: 5.6, h1: 7.2, gap: 0.5 },
    { t: 'blind', w: 0.7, h0: 8.35, h1: 8.95, gap: 0.8 },
  ],
  wingW: [
    { t: 'arch', w: 0.95, h0: 1.3, h1: 3.3, gap: 0.5 },
    { t: 'arch', w: 0.9, h0: 5.5, h1: 7.0, gap: 0.55 },
    { t: 'rect', w: 0.7, h0: 8.3, h1: 8.95, gap: 0.75 },
  ],
  wingN: [
    { t: 'arch', w: 0.95, h0: 1.3, h1: 3.3, gap: 0.5 },
    { t: 'rect', w: 0.95, h0: 5.6, h1: 7.7, gap: 0.5 },
  ],
}

export function buildMarstall(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, band, fpoly, archBand, disc, loftRoof, walls } = K
  const wall = new Part(), trim = new Part(), roof = new Part(), win = new Part(), door = new Part(), joint = new Part()
  const ARC = 4 // small windows
  const ARC_BIG = detail ? 8 : 6 // the hall's arches and the lunettes
  const REC = 0.2 // window recess (High)
  let lastN = 0
  const mark = (label: string) => { const n = [wall, trim, roof, win, door].reduce((a, p) => a + p.triangles, 0); if (process.env.MDEBUG) console.log(label, n - lastN, 'trim', trim.triangles, 'win', win.triangles); lastN = n }

  // ----- outlines -----------------------------------------------------------
  function archShape(s: number, w: number, h0: number, hs: number, n: number): XY[] {
    const pts: XY[] = [[s - w / 2, h0], [s + w / 2, h0]]
    for (let i = 0; i <= n; i++) pts.push([s + (w / 2) * Math.cos((Math.PI * i) / n), hs + (w / 2) * Math.sin((Math.PI * i) / n)])
    return pts
  }
  function lunetteShape(s: number, r: number, h0: number, n: number): XY[] {
    const pts: XY[] = []
    for (let i = 0; i <= n; i++) pts.push([s + r * Math.cos((Math.PI * i) / n), h0 + r * Math.sin((Math.PI * i) / n)])
    return pts
  }
  function shapeOf(o: Opening): XY[] {
    const big = o.w > 2 || o.t === 'lunette'
    const n = big ? ARC_BIG : ARC
    if (o.t === 'lunette') return lunetteShape(o.s, o.w / 2, o.h0, n)
    if (o.t === 'arch' || o.t === 'door') return archShape(o.s, o.w, o.h0, o.h1, n)
    return rect(o.s - o.w / 2, o.s + o.w / 2, o.h0, o.h1)
  }
  /** Horizontal extent of an opening over the band h0..h1 (null if clear). */
  function extent(o: Opening, h0: number, h1: number): [number, number] | null {
    const top = o.t === 'arch' || o.t === 'door' ? o.h1 + o.w / 2 : o.t === 'lunette' ? o.h0 + o.w / 2 : o.h1
    if (h1 <= o.h0 || h0 >= top) return null
    return [o.s - o.w / 2, o.s + o.w / 2]
  }

  // ----- faces --------------------------------------------------------------
  const sideFace = (v: { x0: number; x1: number; y0: number; y1: number }, side: Side): Face => {
    if (side === 's') return face([v.x0, v.y0], [v.x1, v.y0])
    if (side === 'e') return face([v.x1, v.y0], [v.x1, v.y1])
    if (side === 'n') return face([v.x1, v.y1], [v.x0, v.y1])
    return face([v.x0, v.y1], [v.x0, v.y0])
  }
  /** Intervals of a side covered by a neighbouring volume, with that volume's wall top. */
  function covers(v: Vol, side: Side): { s0: number; s1: number; h: number }[] {
    const out: { s0: number; s1: number; h: number }[] = []
    for (const b of VOLS) {
      if (b === v) continue
      const tol = 0.35
      let lo: number, hi: number
      if (side === 's' || side === 'n') {
        const y = side === 's' ? v.y0 : v.y1
        if (!(b.y0 < y + tol && b.y1 > y - tol)) continue
        lo = Math.max(v.x0, b.x0); hi = Math.min(v.x1, b.x1)
      } else {
        const x = side === 'w' ? v.x0 : v.x1
        if (!(b.x0 < x + tol && b.x1 > x - tol)) continue
        lo = Math.max(v.y0, b.y0); hi = Math.min(v.y1, b.y1)
      }
      if (hi - lo < 0.2) continue
      // to face coordinates (see sideFace)
      const toS = (u: number) => (side === 's' ? u - v.x0 : side === 'e' ? u - v.y0 : side === 'n' ? v.x1 - u : v.y1 - u)
      const sA = toS(lo), sB = toS(hi)
      out.push({ s0: Math.min(sA, sB), s1: Math.max(sA, sB), h: b.top })
    }
    return out.sort((a, b) => a.s0 - b.s0)
  }
  /** The open intervals of [0, L] outside the given full covers. */
  function openIntervals(L: number, cov: { s0: number; s1: number }[]): [number, number][] {
    const out: [number, number][] = []
    let s = 0
    for (const c of cov) {
      if (c.s0 > s + 0.5) out.push([s, c.s0])
      s = Math.max(s, c.s1)
    }
    if (L > s + 0.5) out.push([s, L])
    return out
  }

  /** Openings of a bay. */
  function bayOpenings(b: Bay, deep: number): Opening[] {
    const out: Opening[] = []
    for (const r of b.rows) {
      const ss = r.gap !== undefined ? [b.s - (r.w + r.gap) / 2, b.s + (r.w + r.gap) / 2] : [b.s]
      if (b.door && r === b.rows[0]) continue
      for (const s of ss) out.push({ t: r.t, s, w: r.w, h0: r.h0, h1: r.h1, depth: r.t === 'blind' ? 0.1 : deep })
    }
    if (b.door) out.push({ t: 'door', s: b.s, w: b.door.w, h0: b.door.h0, h1: b.door.spring, depth: deep })
    return out
  }
  /** Low-model panels of a bay: a pair becomes one panel; blind panels dropped. */
  function bayPanels(b: Bay): Opening[] {
    const out: Opening[] = []
    for (const r of b.rows) {
      if (r.t === 'blind') continue
      if (b.door && r === b.rows[0]) continue
      const w = r.gap !== undefined ? 2 * r.w + r.gap : r.w
      // a pair of arches reads as one arched group: keep the springing, widen the head
      out.push({ t: r.t, s: b.s, w, h0: r.h0, h1: r.t === 'arch' && r.gap !== undefined ? r.h1 + r.w / 2 - w / 2 : r.h1, depth: 0 })
    }
    if (b.door) out.push({ t: 'door', s: b.s, w: b.door.w, h0: b.door.h0, h1: b.door.spring, depth: 0 })
    return out
  }

  // ----- the wall of one face, with its openings ----------------------------
  type Lit = { op: Opening[]; F: Face }
  const allOpen: Lit[] = []
  /**
   * Draws a face's wall between s0 and s1 (h 0 to top) with openings. In the
   * Low model the wall is solid and the openings are proud panels; in the
   * High one the wall is cut and the openings recessed.
   */
  function wallWith(F: Face, s0: number, s1: number, top: number, ops: Opening[], lowOps: Opening[], h0 = 0) {
    if (!detail) {
      poly(wall, [F.P(s0, h0), F.P(s1, h0), F.P(s1, top), F.P(s0, top)], F.N)
      for (const o of lowOps) panel(F, o)
      return
    }
    cutFace(F, rect(s0, s1, h0, top), ops)
  }
  /** A wall polygon (in the face's s, h plane) with recessed openings (High). */
  function cutFace(F: Face, outer: XY[], ops0: Opening[]) {
    // blind panels are flat squares on the wall, not cut
    for (const o of ops0) if (o.t === 'blind') fpoly(trim, F, shapeOf(o), 0.06)
    const ops = ops0.filter((o) => o.t !== 'blind')
    const holes = ops.map(shapeOf)
    for (const t of triangulate(outer, holes)) poly(wall, t.map(([s, h]) => F.P(s, h, 0)), F.N)
    ops.forEach((o, i) => {
      const hole = orient(holes[i], true)
      for (let k = 0; k < hole.length; k++) {
        const p = hole[k], q = hole[(k + 1) % hole.length]
        const ds = q[0] - p[0], dh = q[1] - p[1]
        if (Math.hypot(ds, dh) < 1e-6) continue
        poly(o.t === 'blind' ? trim : wall, [F.P(p[0], p[1], -o.depth), F.P(q[0], q[1], -o.depth), F.P(q[0], q[1], 0), F.P(p[0], p[1], 0)], [F.t[0] * -dh, F.t[1] * -dh, ds])
      }
      if (o.t === 'blind') fpoly(trim, F, holes[i], -o.depth)
      else if (o.t === 'door') {
        const sp = o.h1, leafTop = Math.min(sp, o.h0 + 2.9)
        fpoly(door, F, rect(o.s - o.w / 2, o.s + o.w / 2, o.h0, leafTop), -o.depth)
        const fan = holes[i].filter((p) => p[1] >= leafTop - 1e-9)
        fpoly(win, F, [[o.s - o.w / 2, leafTop], [o.s + o.w / 2, leafTop], ...fan.filter((p) => p[1] > leafTop + 1e-9)], -o.depth)
        // the step in front
        fbox(trim, F, o.s - o.w / 2 - 0.3, o.s + o.w / 2 + 0.3, 0, o.h0, 0, 0.7, 'k')
      } else fpoly(win, F, holes[i], -o.depth)
      if (o.bars) bars(F, o)
      // a sill under rectangular windows
      if (o.t === 'rect' && o.w >= 1.1 && o.h0 < 8) fbox(trim, F, o.s - o.w / 2 - 0.1, o.s + o.w / 2 + 0.1, o.h0 - 0.14, o.h0, 0, 0.1, 'k')
    })
    allOpen.push({ op: ops, F })
  }
  /** A proud window panel (Low). */
  function panel(F: Face, o: Opening) {
    if (o.t === 'door') {
      const leafTop = Math.min(o.h1, o.h0 + 2.9)
      fpoly(door, F, rect(o.s - o.w / 2, o.s + o.w / 2, o.h0, leafTop), 0.06)
      const fan = shapeOf(o).filter((p) => p[1] > leafTop + 1e-9)
      fpoly(win, F, [[o.s - o.w / 2, leafTop], [o.s + o.w / 2, leafTop], ...fan], 0.06)
      fbox(trim, F, o.s - o.w / 2 - 0.3, o.s + o.w / 2 + 0.3, 0, o.h0, 0, 0.7, 'k')
      return
    }
    fpoly(win, F, shapeOf(o), 0.06)
  }
  /** Glazing bars on the hall's arches and the lunettes (High). */
  function bars(F: Face, o: Opening) {
    const d0 = -o.depth, d1 = -o.depth + 0.07, b = 0.14
    const bar = (s0: number, s1: number, h0: number, h1: number) => fbox(trim, F, s0, s1, h0, h1, d0, d1, 'k')
    const r = o.w / 2
    if (o.t === 'lunette') {
      for (const a of [Math.PI / 3, (2 * Math.PI) / 3]) {
        const p: XY = [o.s + r * Math.cos(a), o.h0 + r * Math.sin(a)]
        spoke(F, [o.s, o.h0], p, b, d0, d1)
      }
      return
    }
    // two mullions, a transom at the springing, three spokes in the head
    for (const k of [-1, 1]) bar(o.s + (k * o.w) / 6 - b / 2, o.s + (k * o.w) / 6 + b / 2, o.h0, o.h1)
    bar(o.s - r, o.s + r, o.h1 - b / 2, o.h1 + b / 2)
    for (const a of [Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4]) spoke(F, [o.s, o.h1], [o.s + r * Math.cos(a), o.h1 + r * Math.sin(a)], b, d0, d1)
  }
  function spoke(F: Face, a: XY, c: XY, b: number, d0: number, d1: number) {
    const dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy), nx = (-dy / l) * b * 0.5, ny = (dx / l) * b * 0.5
    const q: XY[] = [[a[0] - nx, a[1] - ny], [c[0] - nx, c[1] - ny], [c[0] + nx, c[1] + ny], [a[0] + nx, a[1] + ny]]
    fpoly(trim, F, q, d1) // a flat bar, 5 cm proud of the glass
    void d0
  }

  // ----- bays per face --------------------------------------------------------
  function evenBays(a: number, b: number, pitch: number): number[] {
    const n = Math.max(1, Math.round((b - a) / pitch))
    return Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.5)) / n)
  }
  function faceBays(v: Vol, side: Side, iv: [number, number], L: number): Bay[] {
    const len = iv[1] - iv[0]
    if (len < 2.7) return []
    if (v.kind === 'pav') {
      const whole = len > L - 0.5
      if (whole && L < 16) {
        // narrow face: three axes, pairs of arched windows under a blind arch
        return evenBays(iv[0], iv[1], L / 3).map((s) => ({ s, rows: ROWS.pavNarrow, blindArch: { w: 3.0, spring: 3.5 } }))
      }
      const bays: Bay[] = evenBays(iv[0], iv[1], 2.6).map((s) => ({ s, rows: ROWS.pavWide }))
      // the mouth pavilions' doors face each other across the drive
      if (whole && ((v.id === 'PWN' && side === 's') || (v.id === 'PWS' && side === 'n'))) {
        const m = bays[Math.floor(bays.length / 2)]
        m.door = { w: 1.6, h0: G, spring: 3.3 }
      }
      return bays
    }
    if (v.kind === 'wingE') return evenBays(iv[0], iv[1], 5.3).map((s) => ({ s, rows: ROWS.wingE }))
    if (v.kind === 'wingW') return evenBays(iv[0], iv[1], 4.9).map((s) => ({ s, rows: ROWS.wingW }))
    if (v.kind === 'wingN') return evenBays(iv[0], iv[1], 4.4).map((s) => ({ s, rows: ROWS.wingN }))
    return []
  }

  // ----- walls, openings and bands of the ordinary volumes -------------------
  const SIDES: Side[] = ['s', 'e', 'n', 'w']
  const pavCorbels: { F: Face; s0: number; s1: number }[] = []
  for (const v of VOLS) {
    if (v.kind === 'hall') continue
    for (const side of SIDES) {
      const F = sideFace(v, side), L = F.L
      const cov = covers(v, side)
      const full = cov.filter((c) => c.h >= 0.75 * v.top)
      const part = cov.filter((c) => c.h < 0.75 * v.top)
      const opens = openIntervals(L, full)
      // covered stretches: plain wall
      let s = 0
      const plain: [number, number][] = []
      for (const iv of opens) { if (iv[0] > s + 1e-6) plain.push([s, iv[0]]); s = iv[1] }
      if (L > s + 1e-6) plain.push([s, L])
      for (const [a, b] of plain) poly(wall, [F.P(a, 0), F.P(b, 0), F.P(b, v.top), F.P(a, v.top)], F.N)
      for (const iv of opens) {
        const bays = v.kind === 'annex' ? [] : faceBays(v, side, iv, L)
        // segment edges halfway between bays
        const edges = [iv[0], ...bays.slice(1).map((b, i) => (b.s + bays[i].s) / 2), iv[1]]
        if (!bays.length) { wallWith(F, iv[0], iv[1], v.top, [], []); continue }
        const hidden = (o: Opening) => part.some((c) => o.s + o.w / 2 > c.s0 && o.s - o.w / 2 < c.s1 && o.h0 < c.h + 0.3)
        if (!detail) wallWith(F, iv[0], iv[1], v.top, [], bays.flatMap((b) => bayPanels(b).filter((o) => !hidden(o))))
        bays.forEach((b, i) => {
          if (detail) wallWith(F, edges[i], edges[i + 1], v.top, bayOpenings(b, REC).filter((o) => !hidden(o)), [])
          if (b.blindArch) archBand(trim, F, b.s, b.blindArch.w, b.blindArch.spring, 0.4, 0.1, detail ? 6 : 4)
        })
        if (v.kind === 'pav') pavCorbels.push({ F, s0: iv[0], s1: iv[1] })
        // the rusticated ground floor of the narrow pavilion faces (High): bands in the piers between the blind arches
        if (detail && bays.some((b) => b.blindArch)) {
          const obst: Opening[] = bays.map((b) => ({ t: 'arch', s: b.s, w: (b.blindArch as { w: number }).w + 0.8, h0: 0.9, h1: (b.blindArch as { spring: number }).spring, depth: 0 }))
          for (let z = 1.35; z < 5.1; z += 0.85) {
            const z1 = z + 0.12
            let a = iv[0] - 0.05
            for (const o of obst) {
              const e = extent(o, z - 0.02, z1 + 0.02)
              if (!e) continue
              if (e[0] > a + 0.05) fbox(wall, F, a, e[0], z, z1, 0, 0.07, 'k')
              a = e[1]
            }
            if (iv[1] + 0.05 > a + 0.05) fbox(wall, F, a, iv[1] + 0.05, z, z1, 0, 0.07, 'k')
          }
        }
        if (detail && v.kind !== 'annex') {
          // the string course over the ground floor, broken by nothing (no opening reaches it)
          const sc = v.kind === 'pav' ? 5.35 : 4.8
          fbox(trim, F, iv[0], iv[1], sc, sc + 0.25, 0, 0.1, 'k')
          if (v.kind === 'wingN') fbox(trim, F, iv[0], iv[1], v.top - 1.25, v.top - 1.15, 0, 0.06, 'k') // frieze line
        }
      }
      // the socle, broken at doors
      const doors: [number, number][] = []
      for (const iv of opens) for (const b of v.kind === 'annex' ? [] : faceBays(v, side, iv, L)) if (b.door) doors.push([b.s - b.door.w / 2 - 0.3, b.s + b.door.w / 2 + 0.3])
      let a0 = -0.1, first = true
      for (const [d0, d1] of doors) { fbox(trim, F, a0, d0, 0, 0.9, 0, 0.1, first ? 'klb' : 'kb'); a0 = d1; first = false }
      fbox(trim, F, a0, L + 0.1, 0, 0.9, 0, 0.1, first ? 'klrb' : 'krb')
    }
  }

  mark('faces')
  // ----- the pavilions: corner pilaster strips, corbel frieze, cornice, hip roof
  for (const v of VOLS.filter((x) => x.kind === 'pav')) {
    const T = v.top
    if (detail) for (const [cx, cy, sx, sy] of [[v.x0, v.y0, 1, 1], [v.x1, v.y0, -1, 1], [v.x1, v.y1, -1, -1], [v.x0, v.y1, 1, -1]] as [number, number, number, number][]) {
      const xa = cx - sx * 0.1, xb = cx + sx * 0.6, ya = cy - sy * 0.1, yb = cy + sy * 0.6
      box(trim, Math.min(xa, xb), Math.max(xa, xb), Math.min(ya, yb), Math.max(ya, yb), 5.6, T - 0.95)
    }
    const ring = rect(v.x0, v.x1, v.y0, v.y1)
    if (detail) {
      band(trim, ring, 0, 0.16, T - 0.95, T - 0.5)
      band(trim, ring, 0, OV, T - 0.5, T)
    } else band(trim, ring, 0, OV, T - 0.6, T)
    const W = v.x1 - v.x0 + 2 * OV, D = v.y1 - v.y0 + 2 * OV, h = Math.min(W, D) / 2
    loftRoof(roof, v.x0 - OV, v.x1 + OV, v.y0 - OV, v.y1 + OV, T, R_PAV - T, { w: h, e: h, s: h, n: h }, (t: number) => t, 1, null)
  }
  if (detail) for (const c of pavCorbels) {
    // the round-arch corbel frieze: little corbels hanging from a band
    const n = Math.max(2, Math.round((c.s1 - c.s0 - 1.6) / 1.05))
    for (let i = 0; i <= n; i++) {
      const s = c.s0 + 0.8 + ((c.s1 - c.s0 - 1.6) * i) / n
      fbox(trim, c.F, s - 0.13, s + 0.13, T_PAV - 1.4, T_PAV - 0.95, 0, 0.12, 'kt')
    }
  }

  mark('pavilions')
  // ----- the wings: cornice and lopsided roofs ------------------------------
  for (const v of VOLS.filter((x) => x.kind.startsWith('wing'))) {
    const T = v.top, ring = rect(v.x0, v.x1, v.y0, v.y1)
    if (detail) {
      band(trim, ring, 0, 0.14, T - 0.85, T - 0.45)
      band(trim, ring, 0, OV, T - 0.45, T)
    } else band(trim, ring, 0, OV, T - 0.55, T)
    const x0 = v.x0 - OV, x1 = v.x1 + OV, y0 = v.y0 - OV, y1 = v.y1 + OV
    if (v.court === 'w' || v.court === 'e') {
      const xr = v.court === 'w' ? v.x0 + RIDGE_IN : v.x1 - RIDGE_IN
      poly(roof, [[x0, y0, T], [xr, y0, R_WING], [xr, y1, R_WING], [x0, y1, T]], [-(R_WING - T), 0, xr - x0])
      poly(roof, [[xr, y0, R_WING], [x1, y0, T], [x1, y1, T], [xr, y1, R_WING]], [R_WING - T, 0, x1 - xr])
    } else {
      const yr = v.court === 's' ? v.y0 + RIDGE_IN : v.y1 - RIDGE_IN
      poly(roof, [[x0, y0, T], [x1, y0, T], [x1, yr, R_WING], [x0, yr, R_WING]], [0, -(R_WING - T), yr - y0])
      poly(roof, [[x0, yr, R_WING], [x1, yr, R_WING], [x1, y1, T], [x0, y1, T]], [0, R_WING - T, y1 - yr])
    }
  }
  // the annex: cornice and a flat roof
  {
    const v = VOLS.find((x) => x.kind === 'annex') as Vol
    band(trim, rect(v.x0, v.x1, v.y0, v.y1), 0, 0.25, v.top - 0.4, v.top)
    poly(roof, [[v.x0, v.y0, v.top], [v.x1, v.y0, v.top], [v.x1, v.y1, v.top], [v.x0, v.y1, v.top]], [0, 0, 1])
  }

  mark('wings')
  // ===== The riding hall =====================================================
  const H = HALL
  const PIER = 1.6 // the rusticated corner piers
  const HW = { w: 2.7, sill: 2.6, spring: 6.6, ring: 0.7 }
  // the long faces (east to the lake, west to the courtyard)
  const hallBays: { F: Face; bays: number[]; west: boolean }[] = []
  for (const side of ['e', 'w'] as Side[]) {
    const F = sideFace(H, side), L = F.L
    const bays = evenBays(PIER, L - PIER, (L - 2 * PIER) / 7)
    hallBays.push({ F, bays, west: side === 'w' })
    const edges = [0, ...bays.slice(1).map((b, i) => (b + bays[i]) / 2), L]
    bays.forEach((s, i) => {
      const isDoor = side === 'w' && i === 3
      const o: Opening = isDoor
        ? { t: 'door', s, w: HW.w, h0: G_HALL_W, h1: HW.spring, depth: 0.35 }
        : { t: 'arch', s, w: HW.w, h0: HW.sill, h1: HW.spring, depth: 0.35, bars: detail }
      wallWith(F, edges[i], edges[i + 1], T_HALL, [o], [{ ...o, depth: 0 }])
      archBand(trim, F, s, HW.w, HW.spring, HW.ring, 0.22, ARC_BIG)
      // the keystone
      const ztop = HW.spring + HW.w / 2
      if (detail) fbox(trim, F, s - 0.3, s + 0.3, ztop - 0.05, ztop + HW.ring + 0.2, 0, 0.32, 'k')
      // the jambs' rustication blocks below the ring (High), the impost
      if (detail) {
        fbox(trim, F, s - HW.w / 2 - HW.ring, s - HW.w / 2, HW.spring - 0.3, HW.spring, 0, 0.22, 'k')
        fbox(trim, F, s + HW.w / 2, s + HW.w / 2 + HW.ring, HW.spring - 0.3, HW.spring, 0, 0.22, 'k')
      }
    })
    // frieze roundels between the bays (High)
    if (detail) {
      const ss = [PIER / 2, ...bays.slice(1).map((b, i) => (b + bays[i]) / 2), L - PIER / 2]
      for (const s of ss) disc(trim, F, s, 9.95, 0.42, 0.08, 12)
      fbox(trim, F, PIER, L - PIER, 9.2, 9.35, 0, 0.08, 'k')
      // the brackets under the cornice
      const nb = Math.round((L - 2 * PIER) / 1.1)
      for (let i = 0; i <= nb; i++) {
        const sb = PIER + ((L - 2 * PIER) * i) / nb
        fbox(trim, F, sb - 0.15, sb + 0.15, 10.75, T_HALL - 0.95, 0, 0.26, 'kt')
      }
    }
  }
  // the short faces (north and south): plain wall under the pediment
  for (const side of ['n', 's'] as Side[]) {
    const F = sideFace(H, side)
    poly(wall, [F.P(0, 0), F.P(F.L, 0), F.P(F.L, T_HALL), F.P(0, T_HALL)], F.N)
  }
  // corner piers, rusticated in the High model
  for (const [cx, cy, sx, sy] of [[H.x0, H.y0, 1, 1], [H.x1, H.y0, -1, 1], [H.x1, H.y1, -1, -1], [H.x0, H.y1, 1, -1]] as [number, number, number, number][]) {
    const xa = cx - sx * 0.4, xb = cx + sx * (PIER - 0.25), ya = cy - sy * 0.4, yb = cy + sy * (PIER - 0.25)
    box(wall, Math.min(xa, xb), Math.max(xa, xb), Math.min(ya, yb), Math.max(ya, yb), 0, T_HALL - 0.72, 'b')
    if (detail) for (let z = 1.2; z < T_HALL - 1.4; z += 0.95) {
      const xa2 = cx - sx * 0.48, xb2 = cx + sx * (PIER - 0.17), ya2 = cy - sy * 0.48, yb2 = cy + sy * (PIER - 0.17)
      box(wall, Math.min(xa2, xb2), Math.max(xa2, xb2), Math.min(ya2, yb2), Math.max(ya2, yb2), z, z + 0.55)
    }
  }
  mark('hall faces')
  // rustication of the long walls: darker joint bands between the openings (every course in High, every second in Low)
  for (const hb of hallBays) {
    const L = hb.F.L
    const ops: Opening[] = hb.bays.map((s, i) => (hb.west && i === 3 ? { t: 'door', s, w: HW.w + 2 * HW.ring, h0: G_HALL_W, h1: HW.spring, depth: 0 } : { t: 'arch', s, w: HW.w + 2 * HW.ring, h0: HW.sill, h1: HW.spring, depth: 0 }))
    for (let z = 1.89; z < 9.3; z += detail ? 0.95 : 1.9) { // in the joints of the piers' blocks
      const z1 = z + 0.12
      let s = PIER - 0.32
      const cuts = ops.map((o) => extent(o, z - 0.02, z1 + 0.02)).filter((e): e is [number, number] => e !== null)
      const fl = detail ? 'k' : 'klr'
      for (const [c0, c1] of cuts) { if (c0 > s + 0.05) fbox(joint, hb.F, s, c0, z, z1, 0, 0.07, fl); s = c1 }
      if (L - PIER + 0.32 > s + 0.05) fbox(joint, hb.F, s, L - PIER + 0.32, z, z1, 0, 0.07, fl)
    }
  }
  mark('rustication')
  // socle and cornice round the hall
  const hallRing = rect(H.x0, H.x1, H.y0, H.y1)
  {
    const Fw = sideFace(H, 'w'), ds = hallBays[1].bays[3]
    for (const side of SIDES) {
      const F = sideFace(H, side)
      if (side === 'w') {
        fbox(trim, F, -0.28, ds - HW.w / 2 - 0.3, 0, 0.9, 0, 0.28, 'k')
        fbox(trim, F, ds + HW.w / 2 + 0.3, F.L + 0.28, 0, 0.9, 0, 0.28, 'k')
      } else fbox(trim, F, -0.28, F.L + 0.28, 0, 0.9, 0, 0.28, 'k')
    }
    void Fw
  }
  if (detail) {
    band(trim, hallRing, 0, 0.3, T_HALL - 0.95, T_HALL - 0.5)
    band(trim, hallRing, 0, OV + 0.05, T_HALL - 0.5, T_HALL)
  } else band(trim, hallRing, 0, OV + 0.05, T_HALL - 0.65, T_HALL)

  // ----- gables: roof slopes, rakes, tympana ---------------------------------
  /**
   * A gabled roof over a rectangle, ridge along y (axis 'y') or x, eaves at
   * T, ridge at R; the slopes run OV past the gable ends, which get a
   * tympanum (pediment), a raking fascia and soffit, and in the High model a
   * raking moulding.
   */
  function gableRoof(x0: number, x1: number, y0: number, y1: number, T: number, R: number, axis: 'x' | 'y', ends: Side[], gap?: [number, number], endOps: (L: number) => Opening[] = () => []) {
    const ov = OV + 0.05, th = 0.3
    if (axis === 'y') {
      const xc = (x0 + x1) / 2, X0 = x0 - ov, X1 = x1 + ov
      const spans: [number, number][] = gap ? [[y0 - ov, gap[0]], [gap[1], y1 + ov]] : [[y0 - ov, y1 + ov]]
      for (const [Y0, Y1] of spans) {
        poly(roof, [[X0, Y0, T], [xc, Y0, R], [xc, Y1, R], [X0, Y1, T]], [-(R - T), 0, xc - X0])
        poly(roof, [[xc, Y0, R], [X1, Y0, T], [X1, Y1, T], [xc, Y1, R]], [R - T, 0, X1 - xc])
        // close the wedge between the wall top and the rising roof over the wall line
        const zw = T + ov * (R - T) / (xc - X0) + 0.02, ya = Math.max(Y0, y0), yb = Math.min(Y1, y1)
        poly(wall, [[x0, ya, T], [x0, yb, T], [x0, yb, zw], [x0, ya, zw]], [-1, 0, 0])
        poly(wall, [[x1, yb, T], [x1, ya, T], [x1, ya, zw], [x1, yb, zw]], [1, 0, 0])
      }
    } else {
      const yc = (y0 + y1) / 2, X0 = x0 - ov, X1 = x1 + ov, Y0 = y0 - ov, Y1 = y1 + ov
      poly(roof, [[X0, Y0, T], [X1, Y0, T], [X1, yc, R], [X0, yc, R]], [0, -(R - T), yc - Y0])
      poly(roof, [[X0, yc, R], [X1, yc, R], [X1, Y1, T], [X0, Y1, T]], [0, R - T, Y1 - yc])
      const zw = T + ov * (R - T) / (yc - Y0) + 0.02
      poly(wall, [[x1, y0, T], [x0, y0, T], [x0, y0, zw], [x1, y0, zw]], [0, -1, 0])
      poly(wall, [[x0, y1, T], [x1, y1, T], [x1, y1, zw], [x0, y1, zw]], [0, 1, 0])
    }
    for (const side of ends) {
      const F = sideFace({ x0, x1, y0, y1 }, side), L = F.L
      // roof height over face coordinate s (the face runs across the ridge)
      const k = (R - T) / (L / 2 + ov)
      const zr = (s: number) => T + (L / 2 + ov - Math.abs(s - L / 2)) * k
      // tympanum
      const ops = endOps(L)
      if (detail) cutFace(F, [[0, T], [L, T], [L / 2, R - th]], ops)
      else {
        fpoly(wall, F, [[0, T], [L, T], [L / 2, R - th]], 0)
        for (const o of ops) panel(F, o)
      }
      // fascia (front) and soffit under the rake
      for (const [a, b] of [[-ov, L / 2], [L / 2, L + ov]] as [number, number][]) {
        poly(trim, [F.P(a, zr(a) - th, ov), F.P(b, zr(b) - th, ov), F.P(b, zr(b), ov), F.P(a, zr(a), ov)], F.N)
        const ua: number = Math.max(a, 0), ub: number = Math.min(b, L)
        poly(trim, [F.P(ua, zr(ua) - th, 0), F.P(ub, zr(ub) - th, 0), F.P(ub, zr(ub) - th, ov), F.P(ua, zr(ua) - th, ov)], [0, 0, -1])
      }
      // the soffit's ends past the walls (under the overhang at the eaves)
      for (const [a, b] of [[-ov, 0], [L, L + ov]] as [number, number][]) {
        poly(trim, [F.P(a, zr(a) - th, 0), F.P(b, zr(b) - th, 0), F.P(b, zr(b) - th, ov), F.P(a, zr(a) - th, ov)], [0, 0, -1])
      }
      if (detail) {
        // a raking moulding on the tympanum, under the soffit
        for (const [a, b] of [[0.3, L / 2], [L / 2, L - 0.3]] as [number, number][]) {
          const q: XY[] = [[a, zr(a) - th - 0.32], [b, zr(b) - th - 0.32], [b, zr(b) - th], [a, zr(a) - th]]
          fpoly(trim, F, q, 0.12)
          const lo = q[0][1] < q[1][1] ? 0 : 1
          void lo
          poly(trim, [F.P(a, zr(a) - th - 0.32, 0), F.P(b, zr(b) - th - 0.32, 0), F.P(b, zr(b) - th - 0.32, 0.12), F.P(a, zr(a) - th - 0.32, 0.12)], [0, 0, -1])
        }
      }
    }
  }
  // the hall's pediments, each with a lunette in a moulded ring
  const hallLun = (L: number): Opening[] => [{ t: 'lunette', s: L / 2, w: 4.0, h0: T_HALL + 0.15, h1: 0, depth: 0.25, bars: detail }]
  gableRoof(H.x0, H.x1, H.y0, H.y1, T_HALL, R_HALL, 'y', ['n', 's'], [XB.y0 + 0.05, XB.y1 - 0.05], hallLun)
  for (const side of ['n', 's'] as Side[]) {
    const F = sideFace(H, side)
    archBand(trim, F, F.L / 2, 4.0, T_HALL + 0.15, 0.3, 0.12, ARC_BIG)
  }

  // ----- the raised attic block ---------------------------------------------
  {
    const ring = rect(XB.x0, XB.x1, XB.y0, XB.y1)
    for (const side of SIDES) {
      const F = sideFace(XB, side), L = F.L
      if (side === 'n' || side === 's') {
        poly(wall, [F.P(0, T_HALL), F.P(L, T_HALL), F.P(L, T_X), F.P(0, T_X)], F.N)
        continue
      }
      // three lunettes
      const ss = [L / 2 - 5.6, L / 2, L / 2 + 5.6]
      const ops: Opening[] = ss.map((s) => ({ t: 'lunette', s, w: 2.9, h0: 14.2, h1: 0, depth: 0.25, bars: detail }))
      wallWith(F, 0, L, T_X, ops, ops.map((o) => ({ ...o, depth: 0 })), T_HALL)
      for (const o of ops) archBand(trim, F, o.s, o.w, o.h0, 0.25, 0.1, ARC_BIG)
      if (detail) {
        // pilaster strips at the corners and between the lunettes, a sill band
        for (const s of [0.45, L / 2 - 2.8, L / 2 + 2.8, L - 0.45]) fbox(trim, F, s - 0.4, s + 0.4, T_HALL, T_X - 0.9, 0, 0.1, 'k')
        fbox(trim, F, 0, L, 13.95, 14.15, 0, 0.12, 'k')
      }
    }
    if (detail) {
      band(trim, ring, 0, 0.2, T_X - 0.9, T_X - 0.45)
      band(trim, ring, 0, OV + 0.05, T_X - 0.45, T_X)
    } else band(trim, ring, 0, OV + 0.05, T_X - 0.6, T_X)
    gableRoof(XB.x0, XB.x1, XB.y0, XB.y1, T_X, R_X, 'x', ['e', 'w'], undefined, (L: number) => [-1, 1].map((k): Opening => ({ t: 'arch', s: L / 2 + k * 0.7, w: 0.85, h0: 17.95, h1: 19.45, depth: 0.2 })))
  }
  mark('rest')
  for (const p of [wall, trim, roof, win, door, joint]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT
  void walls
  void XB_YC
  void HALL_XC
  void allOpen
  return { wall, trim, roof, win, door, joint }
}

if (import.meta.main) {
  // floodlight on the hall's courtyard front and the attic and pediment above it
  const lit = (p: V3, n: V3) => (n[0] < -0.5 && p[0] < HALL.x0 + 0.6 && p[0] > HALL.x0 - 1.0 && p[1] > HALL.y0 - 0.5 && p[1] < HALL.y1 + 0.5 ? (p[2] > T_HALL ? 1 : 0.7) : 0)
  const RENDER = { ...finish('render-cream', 0xeedfc0), floodlight: lit }
  const TRIM = { ...finish('render-trim', 0xf7efe0), floodlight: lit }
  const ZINC = finish('zinc-blue-grey', 0x5f666e)
  const JOINT = { ...finish('render-joint', 0xc2ac85), floodlight: lit }
  for (const detail of [false, true]) {
    const m = buildMarstall(detail)
    writeModel(`models/schwerin-marstall${detail ? '.detail' : ''}.glb`, 'schwerin-marstall', [
      { part: m.wall, material: RENDER },
      { part: m.trim, material: TRIM },
      { part: m.roof, material: ZINC },
      { part: m.win, material: { ...PALETTE.window, color: 0x4f6171 } },
      { part: m.joint, material: JOINT },
      { part: m.door, material: { ...PALETTE.entrance, color: 0x6f6a5e } },
    ])
  }
}
