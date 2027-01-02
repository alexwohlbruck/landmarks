/**
 * Hoboken Terminal (Erie Lackawanna Terminal), Hoboken NJ — procedural, CC0-1.0, no textures.
 * bun generators/nyc-hoboken-terminal.ts
 *
 * Map frame: x = model east (the Hudson), y = model north, z up, metres.
 * Placed at bearing -1°, the train shed's tracks (the outline's dominant
 * edges). Anchor: area centroid of the OSM outline way/26808027.
 *
 * Reworked by Claude Opus 5.6 (December 2026): the real signs, and the
 * ferry building's real roofs.
 *
 * Signs, an exception to "no lettering" (STYLE.md, famous signs), which the user asked
 * for: ERIE on its frame and LACKAWANNA on the river front (cream trough letters,
 * salmon-red inside, red neon at night), LACKAWANNA down each side of the clock tower
 * (red at night), and in the detail model the gilt LACKAWANNA R.R. and the cream WAITING
 * ROOM on the street front, and FERRIES TO NEW YORK round a ferry-front gable. The tower's letters are
 * a bold sans, the rest one slab-serif alphabet, both traced from photos.
 *
 * Evidence
 * - OSM way/26808027 (one outline over the whole terminal) and parts
 *   331072207/208 (the waiting room); the street canopy is way/330880886. No heights in OSM.
 * - Lidar: USGS 3DEP USGS_LPC_NJ_SdL5_2014 (flown 2014), 0.5 m grid in the
 *   model frame, above the lowest ground (-0.35 m NAVD88): the train shed
 *   7.9; the waiting room's gabled roof, ridge 24.7 at x = 51 over eaves of
 *   20.0; the street range north of it 18.4, its 1907 cartouche 22.1; the
 *   office block 18.7; the ferry building's middle range 18.2 with eight copper
 *   skylights to 20.5; its river range 14.4, with low skylights at 15.9; its
 *   street range 12.9 behind five gables, 15.9 at the apex, 19.4 m apart; the sign's
 *   parapet 17.8; the turrets 21.3; the south pavilion, eaves 12.5, top 15.9; the
 *   street canopy 6.9; the tower's roof 62.3.
 * - A camera fitted to the river photo (Jakub Hałun 2023; seven lidar points,
 *   mean error 2.8 px or about 0.4 m) gives the arches (17.5 to 19 m wide, crown
 *   11.4), the sign (letters 2.7 m high, 39.6 m long, foot at 15.1), ERIE (2.45 m
 *   high, 11.6 m long, foot at 18.9), and the tower's stages.
 * - Published: 1907, Kenneth Murchison, Beaux-Arts, copper-clad; the Lincoln
 *   Bush train shed (Wikipedia "Hoboken Terminal"; NRHP 73001102).
 * - Photos:
 *   river front: "Erie Lackawanna Terminal, Hoboken, New Jersey, 20231001 1152 1068.jpg", Jakub Hałun, CC BY 4.0,
 *     https://commons.wikimedia.org/wiki/File:Erie_Lackawanna_Terminal,_Hoboken,_New_Jersey,_20231001_1152_1068.jpg
 *   the river signs close up (2019): "Railroad terminal at dawn", James Petts, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/14730981@N08/49570303637/
 *   the river signs from the slips (2021): "20210519 53 Hoboken Ferryboat terminal", David Wilson, CC BY 2.0,
 *     https://www.flickr.com/photos/davidwilson1949/51386114034/
 *   the river signs lit red: "Hoboken New Jersey 100_0835.JPG", Charles Smith, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/24415055@N00/5732570140/
 *   street front, LACKAWANNA R.R. and WAITING ROOM: "Hoboken Terminal sign 2017.jpg", Antony-22, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Hoboken_Terminal_sign_2017.jpg
 *   street front, office block and tower (June 2026): "Hoboken Jun 2026 34.jpg", Epicgenius, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Hoboken_Jun_2026_34.jpg
 *   street front and tower at night (2023): "PXL_20231205_234219439.LONG_EXPOSURE-01.COVER~2", Michael Hicks, CC BY 2.0,
 *     https://www.flickr.com/photos/mulad/53377701227/
 *   tower at night (2010): "P1060944", Britta Gustafson, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/dreamyshade/5232823809/
 *   a ferry gable: "2007 Hoboken Terminal Ferry Building Facade.jpg", ThirstyNollij, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:2007_Hoboken_Terminal_Ferry_Building_Facade.jpg
 *   the five gables and the north end: "Erie Lackawanna Train Station & Ferry Terminal in Hoboken", Walter Burns, CC BY 2.0,
 *     https://www.flickr.com/photos/hobokencondos/3815285362/
 *   street side with the tower: "Erie Lackawanna Terminal Clock Tower in Hoboken, NJ #2", Gabriel Argudo Jr, CC BY 2.0,
 *     https://www.flickr.com/photos/gargudojr/7848000306/
 *   from the air: "Hoboken's Erie-Lackawanna terminal", Karen Green, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/klg19/44769968514/
 *
 * Colours: the river front and tower are dark brown-painted copper with green
 * trim, drawn lighter than they are; the street side is bare green copper. The office block
 * was green in 2012 and is brown in the June 2026 photo, which is followed.
 *
 * Shape corrected in the rework (old → new): the ferry building was one gable with a 20 m
 * ridge over 13.5 m eaves, now three flat ranges as above; the waiting room was a hip of
 * 18.5 m, now a gable; six semicircular arches 15.5 m wide, now segmental arches of the
 * measured width; the clock tower 11.1 → 7.6 m wide, the clock centres 39.4 → 43.5, the tower's cornice 43.5 → 46, the
 * pyramid's eaves 52.2 → 54, the rod's tip 66 → 68.2.
 *
 * Estimated: the office block's windows, the depth of mouldings, the pavilion's
 * windows, the canopy's posts, the north end's windows. Only one gable's lettering
 * is legible in an open photo; the step in the canopy in front of it matches the
 * middle gable, so the words are put there and the other four are left blank.
 * Left out: the ferry slips' white canopies, racks and gangways; the turrets' flagpoles
 * in the low model.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish, materialLimit } from './palette'
import { type XY, prism, circle, capPoly, area } from './nyc-570-lexington'
import { rectPanel, discPanel, band, spread, block, wallFrame, grow } from './nyc-city-hall'
import { outlines, arc, type Glyph, type Pt } from './outline-letters'
import { strokes } from './lettering'

// ===========================================================================
// The alphabet: cap height 1, u from the letter's left edge
// ===========================================================================
const scale = (k: number, r: Pt[]): Pt[] => r.map(([u, v]) => [u / k, v / k])
const mk = (k: number, ring: Pt[], ...holes: Pt[][]): Glyph[] => [{ ring: scale(k, ring), holes: holes.map((h) => scale(k, h)) }]
/** `n` is the number of segments in a half-round bowl. */
const alphabet = (n: number): Record<string, Glyph[]> => ({
  L: mk(2.7, [[0, 0], [2.72, 0], [2.95, 0.9], [2.65, 0.9], [2.3, 0.3], [0.8, 0.3], [0.8, 2.4], [1, 2.48], [1, 2.7], [0, 2.7], [0, 2.48], [0.25, 2.4], [0.25, 0.3], [0, 0.22]]),
  A: mk(2.7, [[0, 0], [0.9, 0], [0.9, 0.22], [0.74, 0.3], [1.1, 1.1], [2.1, 1.1], [2.46, 0.3], [2.3, 0.22], [2.3, 0], [3.4, 0], [3.4, 0.22], [3.15, 0.3], [2, 2.7], [1.52, 2.7], [0.38, 0.3], [0, 0.22]], [[1.24, 1.4], [1.96, 1.4], [1.62, 2.12]]),
  C: mk(2.7, [[2.62, 1.8], [2.9, 1.8], [2.9, 2.7], [2.66, 2.7], [2.56, 2.46], ...arc([1.6, 1.35], 1.6, 1.38, 52, 325, n * 2), [2.66, 0.82], ...arc([1.7, 1.35], 1.14, 1.08, 318, 42, Math.ceil(n * 1.6))]),
  K: mk(2.7, [[0, 0], [1.02, 0], [1.02, 0.22], [0.82, 0.3], [0.82, 0.95], [1.32, 1.42], [2.28, 0.3], [2.1, 0.22], [2.1, 0], [3.3, 0], [3.3, 0.22], [3.02, 0.3], [1.72, 1.82], [2.8, 2.4], [3.25, 2.48], [3.25, 2.7], [2.12, 2.7], [2.12, 2.48], [2.3, 2.4], [0.82, 1.3], [0.82, 2.4], [1.02, 2.48], [1.02, 2.7], [0, 2.7], [0, 2.48], [0.28, 2.4], [0.28, 0.3], [0, 0.22]]),
  W: mk(2.7, [[0, 2.7], [0, 2.48], [0.25, 2.4], [1.24, 0], [1.54, 0], [2.24, 1.75], [2.92, 0], [3.22, 0], [4.24, 2.4], [4.5, 2.48], [4.5, 2.7], [3.62, 2.7], [3.62, 2.48], [3.92, 2.4], [3.2, 0.72], [2.62, 2.4], [2.86, 2.48], [2.86, 2.7], [1.94, 2.7], [1.94, 2.48], [2.12, 2.4], [1.52, 0.72], [0.85, 2.4], [1.06, 2.48], [1.06, 2.7]]),
  N: mk(2.7, [[0, 0], [0.8, 0], [0.8, 0.22], [0.58, 0.3], [0.58, 1.95], [2.5, 0], [2.84, 0], [2.84, 2.4], [3.15, 2.48], [3.15, 2.7], [2.3, 2.7], [2.3, 2.48], [2.56, 2.4], [2.56, 0.85], [0.85, 2.7], [0.08, 2.7], [0.08, 2.48], [0.32, 2.4], [0.32, 0.3], [0, 0.22]]),
  E: mk(2.45, [[0, 0], [2.12, 0], [2.25, 0.68], [1.98, 0.68], [1.62, 0.26], [0.55, 0.24], [0.55, 1.12], [1.3, 1.12], [1.48, 0.9], [1.72, 0.9], [1.72, 1.64], [1.48, 1.64], [1.3, 1.4], [0.55, 1.4], [0.55, 2.2], [1.7, 2.18], [2.08, 1.78], [2.34, 1.82], [2.2, 2.45], [0, 2.45], [0, 2.23], [0.17, 2.14], [0.17, 0.28], [0, 0.2]]),
  R: mk(2.45, [[0, 0], [0.88, 0], [0.88, 0.2], [0.63, 0.28], [0.63, 1], [1.2, 1], [1.88, 0.28], [1.72, 0.2], [1.72, 0], [2.78, 0], [2.78, 0.2], [2.5, 0.28], [1.82, 1.03], ...arc([1.62, 1.73], 0.96, 0.72, -65, 90, n), [0, 2.45], [0, 2.23], [0.26, 2.14], [0.26, 0.28], [0, 0.2]], [[0.63, 1.26], ...arc([1.5, 1.73], 0.66, 0.47, -90, 90, n), [0.63, 2.2]]),
  I: mk(2.45, [[0, 0], [0.98, 0], [0.98, 0.2], [0.72, 0.28], [0.72, 2.17], [0.98, 2.25], [0.98, 2.45], [0, 2.45], [0, 2.25], [0.26, 2.17], [0.26, 0.28], [0, 0.2]]),
  F: mk(2.45, [[0, 0], [0.9, 0], [0.9, 0.2], [0.55, 0.28], [0.55, 1.08], [1.25, 1.08], [1.42, 0.88], [1.65, 0.88], [1.65, 1.6], [1.42, 1.6], [1.25, 1.36], [0.55, 1.36], [0.55, 2.2], [1.6, 2.18], [1.95, 1.78], [2.2, 1.82], [2.08, 2.45], [0, 2.45], [0, 2.23], [0.17, 2.14], [0.17, 0.28], [0, 0.2]]),
  T: mk(1.45, [[0.32, 0], [0.96, 0], [0.96, 0.12], [0.78, 0.17], [0.78, 1.25], [1.08, 1.23], [1.22, 0.93], [1.38, 0.95], [1.36, 1.45], [-0.08, 1.45], [-0.1, 0.95], [0.06, 0.93], [0.2, 1.23], [0.5, 1.25], [0.5, 0.17], [0.32, 0.12]]),
  O: mk(1.45, arc([0.84, 0.72], 0.84, 0.76, 0, 360 - 180 / n, n * 2 - 1), arc([0.84, 0.72], 0.55, 0.6, 0, 360 - 180 / n, n * 2 - 1)),
  G: mk(1.45, [[1.4, 0.98], [1.54, 0.98], [1.54, 1.42], [1.4, 1.42], [1.34, 1.32], ...arc([0.83, 0.72], 0.83, 0.75, 50, 305, n * 2), [1.45, 0.1], [1.6, 0.55], [1.22, 0.55], [1.22, 0.46], [1.32, 0.42], [1.32, 0.3], ...arc([0.88, 0.72], 0.55, 0.6, 310, 42, Math.ceil(n * 1.6))]),
  M: mk(1.45, [[0, 0], [0.42, 0], [0.42, 0.12], [0.28, 0.16], [0.28, 1.05], [0.86, 0], [0.98, 0], [1.56, 1.05], [1.5, 0.16], [1.36, 0.12], [1.36, 0], [2.1, 0], [2.1, 0.12], [1.92, 0.16], [1.78, 1.3], [1.95, 1.34], [1.95, 1.45], [1.45, 1.45], [1, 0.62], [0.5, 1.45], [0, 1.45], [0, 1.34], [0.14, 1.3], [0.14, 0.16], [0, 0.12]]),
  Y: mk(1.45, [[0.56, 0], [1.2, 0], [1.2, 0.12], [1.02, 0.17], [1.02, 0.62], [1.5, 1.29], [1.68, 1.34], [1.68, 1.45], [1.14, 1.45], [1.14, 1.34], [1.3, 1.29], [0.94, 0.78], [0.56, 1.29], [0.7, 1.34], [0.7, 1.45], [0, 1.45], [0, 1.34], [0.18, 1.29], [0.74, 0.6], [0.74, 0.17], [0.56, 0.12]]),
  S: mk(1.45, [[0, 0.02], [0.14, 0.02], [0.2, 0.12], ...arc([0.55, 0.4], 0.5, 0.42, 235, 440, n), [0.4, 0.98], ...arc([0.53, 1.13], 0.2, 0.2, 225, 60, Math.ceil(n / 2)), [0.8, 1], [0.94, 1], [0.94, 1.44], [0.82, 1.44], [0.76, 1.36], ...arc([0.48, 1.08], 0.44, 0.38, 55, 250, n), [0.62, 0.62], ...arc([0.52, 0.38], 0.24, 0.24, 60, -130, Math.ceil(n / 2)), [0.15, 0.48], [0, 0.48]]),
  '.': mk(1, circle(0.1, 0.1, 0.11, 8)),
})

/** The tower's letters are a plain bold sans: centre lines, cap height 1, 0.8 wide. */
const SANS: Record<string, Pt[][]> = {
  L: [[[0.17, 1], [0.17, 0.1], [0.76, 0.1]]],
  A: [[[0.1, 0], [0.4, 0.93], [0.7, 0]], [[0.2, 0.28], [0.6, 0.28]]],
  C: [arc([0.42, 0.5], 0.31, 0.4, 48, 312, 6)],
  K: [[[0.16, 0], [0.16, 1]], [[0.7, 1], [0.2, 0.42]], [[0.36, 0.6], [0.73, 0]]],
  W: [[[0.02, 1], [0.21, 0.06], [0.4, 0.9], [0.59, 0.06], [0.78, 1]]],
  N: [[[0.14, 0], [0.14, 0.93], [0.66, 0.07], [0.66, 1]]],
}

/** A ring moved `d` inwards along mitred normals, for the red trough inside each letter's cream rim. */
function inset(ring: Pt[], d: number): Pt[] {
  let s = 0
  ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; s += a[0] * b[1] - b[0] * a[1] })
  const k = s > 0 ? d : -d
  return ring.map((b, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], c = ring[(i + 1) % ring.length]
    const l0 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, l1 = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1
    const n0 = [-(b[1] - a[1]) / l0, (b[0] - a[0]) / l0], n1 = [-(c[1] - b[1]) / l1, (c[0] - b[0]) / l1]
    const m = Math.max(0.45, 1 + n0[0] * n1[0] + n0[1] * n1[1])
    return [b[0] + (n0[0] + n1[0]) * k / m, b[1] + (n0[1] + n1[1]) * k / m]
  })
}
type Place = (u: number, v: number, w: number) => V3
/** Letters at given left edges, `cap` high; `at` maps metres along, up and out onto the wall. */
function word(p: Part, G: Record<string, Glyph[]>, text: string, xs: number[], cap: number, depth: number, at: Place, flat: boolean, side?: Part) {
  ;[...text].forEach((ch, i) => outlines(p, G[ch], { depth, flat, side, place: (u, v, w) => at(xs[i] + u * cap, v * cap, w) }))
}

const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)
const edges = (r: XY[]) => r.map((a, i) => [a, r[(i + 1) % r.length]] as [XY, XY])
const L = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])

function build(det: boolean) {
  const red = new Part(), patina = new Part(), dark = new Part(), win = new Part(), pale = new Part(), neon = new Part(), clock = new Part()
  const cream = new Part(), gold = new Part(), stucco = new Part(), deep = new Part()
  const rim = det ? cream : pale, wallPale = det ? stucco : pale
  const G = alphabet(det ? 8 : 4)
  const N = det ? 16 : 8

  // --- The Bush train shed: low roofs over each pair of tracks, smoke slots between ---
  {
    const Y0 = -62, Y1 = 40.5, EAVE = 6.9, RIDGE = 7.9
    for (const [x0, x1, y0, y1] of [[-163.4, 35, Y0, Y1], [35, 70, Y0, -35]]) {
      // The shaded body under the roofs (the platforms' depth, read as a dark mass).
      prism({ wall: dark, win: null, roof: dark, ring: rect(x0 + 1.2, y0 + 1.2, x1 - 0.2, y1 - 1.2), z0: 0, z1: EAVE - 0.3, facade: null, bevel: 0.2 })
      const n = Math.max(1, Math.round((y1 - y0) / 9.3)), w = (y1 - y0) / n
      for (let k = 0; k < n; k++) {
        const a = y0 + k * w + 0.4, b = y0 + (k + 1) * w - 0.4, m = (a + b) / 2
        const A0: V3 = [x0, a, EAVE], A1: V3 = [x1, a, EAVE], M0: V3 = [x0, m, RIDGE], M1: V3 = [x1, m, RIDGE], B0: V3 = [x0, b, EAVE], B1: V3 = [x1, b, EAVE]
        pale.quad(A0, A1, M1, M0); pale.quad(M0, M1, B1, B0)
        // Fascia at the ends, so the rows read from the side.
        pale.tri(A0, M0, B0); pale.tri(B1, M1, A1)
        for (const [p, q] of [[A0, A1], [B1, B0]] as [V3, V3][]) pale.quad([p[0], p[1], p[2] - 0.6], [q[0], q[1], q[2] - 0.6], q, p)
      }
    }
  }

  // --- The office block, the street range and the waiting room ---
  {
    const nb = ccw([[20, 26], [30, 18.5], [37.5, 18.5], [37.5, 52.3], [16, 57.3], [15.4, 46], [18, 40]])
    prism({ wall: red, win: null, roof: dark, ring: nb, z0: 0, z1: 18.7, facade: null, bevel: 0.3 })
    band(red, nb, 16.4, 17, 0.6)
    band(wallPale, nb, 0, 7, 0.12) // the stone ground floor
    for (const [a, b] of edges(nb)) {
      const len = L(a, b)
      if (len < 9) continue
      // Broad bays between pilasters: two tall storeys, and a low one over the string course.
      for (const s of spread(1.5, len - 1.5, Math.round(len / 8.5))) {
        const w = 5.4
        if (!det) { rectPanel(win, a, b, s, w, 7.9, 14.6); rectPanel(win, a, b, s, w, 15, 16.2); continue }
        for (const [k, ww] of [[-2.2, 0.75], [-0.72, 1.2], [0.72, 1.2], [2.2, 0.75]]) for (const [z0, z1] of [[8, 10.6], [12, 14.5], [15.1, 16.2]]) rectPanel(win, a, b, s + k, ww, z0, z1)
        for (const z of [7.75, 11.75]) rectPanel(patina, a, b, s, w + 0.3, z - 0.12, z + 0.12, 0.1)
        rectPanel(win, a, b, s, 4.2, 1, 5.4, 0.18)
      }
      if (det) for (let k = 0, n = Math.round(len / 8.5); k <= n; k++) { const s = k === 0 ? 0.9 : k === n ? len - 0.9 : 1.5 + ((len - 3) * k) / n; const f = wallFrame(a, b, 0.25); red.quad(f.at(s - 0.6, 7), f.at(s + 0.6, 7), f.at(s + 0.6, 16.4), f.at(s - 0.6, 16.4)) }
    }
    // The street range: green copper towards Warrington Plaza.
    const sr = rect(37.5, 6.5, 66, 20.3)
    prism({ wall: patina, win: null, roof: dark, ring: sr, z0: 0, z1: 18.3, facade: null, bevel: 0.3 })
    const a: XY = [66, 20.3], b: XY = [37.5, 20.3], X = (x: number) => 66 - x // along the street front, the reader's left to right
    const f = wallFrame(a, b, 0)
    rectPanel(wallPale, a, b, X(51.75), 28.5, 0.3, 6.2, 0.06)
    for (const [z0, z1, d] of det ? [[17.2, 17.7, 0.7], [17.7, 18.1, 1], [14.4, 14.7, 0.35]] : [[17.2, 18.1, 0.9]]) block(patina, 38, 20.2, 65.6, 20.3 + d, z0, z1, true)
    // Three tall windows between paired pilasters, a low one at either side.
    for (const x of [57.8, 51, 44.2]) {
      if (det) {
        rectPanel(red, a, b, X(x), 4, 7.6, 12.9, 0.05)
        for (const [k, w] of [[-1.45, 0.7], [0, 1.9], [1.45, 0.7]]) for (const [z0, z1] of [[7.8, 10], [10.2, 12.4]]) rectPanel(win, a, b, X(x) + k, w, z0, z1, 0.09)
        block(patina, x - 1.7, 20.3, x + 1.7, 20.7, 13, 13.35, true)
      } else rectPanel(win, a, b, X(x), 3.6, 7.8, 12.6, 0.06)
    }
    for (const x of [61.4, 54.4, 47.6, 40.6]) for (const k of det ? [-0.75, 0.75] : [0]) block(patina, x + k - (det ? 0.55 : 1.2), 20.3, x + k + (det ? 0.55 : 1.2), 20.65, 7, 14.4)
    // The cartouche of 1907 over the middle, a segmental pediment, and an urn at each end.
    block(patina, 47.4, 18.9, 54.6, 20.6, 18.1, 20.49)
    {
      const arch = arc([51, 19.3], 3.9, 2.8, 25, 155, N).map(([x, z]) => [x, z] as Pt), front = arch.map(([x, z]) => [x, 20.75, z] as V3), back = arch.map(([x, z]) => [x, 18.8, z] as V3)
      for (let i = 1; i < front.length - 1; i++) { patina.tri(front[0], front[i + 1], front[i], undefined, undefined, undefined, [[0, 1, 0], [0, 1, 0], [0, 1, 0]]); patina.tri(back[0], back[i], back[i + 1], undefined, undefined, undefined, [[0, -1, 0], [0, -1, 0], [0, -1, 0]]) }
      for (let i = 0; i < front.length - 1; i++) { const m: V3 = [front[i][0] - 51, 0, 3]; patina.tri(front[i], front[i + 1], back[i + 1], undefined, undefined, undefined, [m, m, m]); patina.tri(front[i], back[i + 1], back[i], undefined, undefined, undefined, [m, m, m]) }
    }
    for (const x of [42.5, 59.5]) block(patina, x - 0.7, 19.2, x + 0.7, 20.6, 18.1, 19.7)
    // The canopy along the street, brown, on posts; WAITING ROOM stands on its edge.
    const strip = (r: XY[]) => { const q = ccw(r); band(red, q, 6.2, 6.9, 0); capPoly(red, q, 6.9); capPoly(red, q, 6.2, false) }
    strip([[37.6, 20.4], [63.3, 20.4], [63.6, 25.4], [44, 25.4], [42.6, 28], [42.6, 52], [37.6, 52]])
    strip([[63.3, 20.4], [80, 47.4], [88.2, 60.8], [82, 60.8], [73, 58.5], [64, 48], [63, 45], [66.5, 37], [61, 25.4]])
    strip([[88.2, 60.8], [115, 104.2], [108.6, 104.2], [82, 60.8]])
    if (det) for (const [x, y] of [[42.1, 40], [42.1, 32], [47, 24.8], [55, 24.8], [62, 25.2], [67, 36], [64.2, 46], [72.6, 57.2], [84, 62.4], [90, 72.4], [96, 82.4], [102, 92.4], [107.6, 101.6]] as XY[]) block(red, x - 0.18, y - 0.18, x + 0.18, y + 0.18, 0, 6.2)
    if (det) {
      for (const x of [57.8, 51, 44.2]) rectPanel(deep, a, b, X(x), 4, 13.35, 14.4, 0.06)
      for (const z of [15, 16.75]) rectPanel(deep, a, b, X(51), 18, z - 0.09, z + 0.09, 0.05)
      rectPanel(deep, a, b, X(51), 28, 17, 17.2, 0.05)
      word(gold, G, 'LACKAWANNAR.R.', [0, 1.05, 2.12, 3.05, 4.13, 5.07, 6.33, 7.28, 8.23, 9.23, 10.6, 11.55, 11.85, 12.75], 0.85, 0.12, (u, v, w) => f.at(X(51) - 6.43 + u, 15.35 + v, 0.05 + w), false)
      block(red, 47.2, 24.85, 54.8, 25.15, 6.9, 8.1)
      block(red, 45.8, 24.85, 56.2, 25.1, 6.9, 7.25)
      const w0 = wallFrame([54.8, 25.15], [47.2, 25.15], 0)
      word(cream, G, 'WAITINGROOM', [0, 0.71, 1.43, 1.73, 2.25, 2.52, 3.16, 3.98, 4.6, 5.28, 5.86], 0.54, 0.08, (u, v, w) => w0.at(0.45 + u, 7.24 + v, w), false)
    }
    // The waiting room: a gable from end to end, green copper, with a dark skylight along the ridge.
    const x0 = 35.7, x1 = 66, y0 = -26, y1 = 6.8, xm = 50.85, EV = 19.9, RG = 24.7
    prism({ wall: red, win: null, roof: null, ring: rect(x0, y0, x1, y1), z0: 0, z1: EV, facade: null, bevel: 0.2 })
    for (const [y, o] of [[y0, -1], [y1, 1]]) { const p: V3[] = [[x0, y, EV], [x1, y, EV], [xm, y, RG]]; red.tri(p[0], p[1], p[2], undefined, undefined, undefined, [[0, o, 0], [0, o, 0], [0, o, 0]]) }
    const e = 0.5, sl = (RG - EV) / (xm - x0), zr = (x: number, d = 0) => RG - Math.abs(x - xm) * sl + d
    for (const [xa, xb] of [[x0 - e, xm], [xm, x1 + e]]) patina.quad([xa, y0 - e, zr(xa, 0.15)], [xb, y0 - e, zr(xb, 0.15)], [xb, y1 + e, zr(xb, 0.15)], [xa, y1 + e, zr(xa, 0.15)])
    for (const [xa, xb] of [[xm - 6.4, xm], [xm, xm + 6.4]]) dark.quad([xa, -18, zr(xa, 0.3)], [xb, -18, zr(xb, 0.3)], [xb, 5, zr(xb, 0.3)], [xa, 5, zr(xa, 0.3)])
    // Raking cornices and eaves, so that the roof has a thickness from below.
    for (const [y, o] of [[y0 - e, -1], [y1 + e, 1]] as [number, number][]) for (const [xa, xb] of [[x0 - e, xm], [xm, x1 + e]]) { const n: V3 = [0, o, 0], q: V3[] = [[xa, y, zr(xa, -0.7)], [xb, y, zr(xb, -0.7)], [xb, y, zr(xb, 0.15)], [xa, y, zr(xa, 0.15)]]; patina.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n, n, n]); patina.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n, n, n]) }
    band(patina, rect(x0, y0, x1, y1), EV - 0.9, EV - 0.02, e)
    for (const [p, q] of edges(rect(x0, y0, x1, y1)).slice(1, 4)) { const len = L(p, q); if (p[1] === y1 && q[1] === y1) continue; if (p[0] === x1) continue; for (const s of spread(1.5, len - 1.5, 5)) rectPanel(win, p, q, s, 3.6, 9.2, 17.6) }
  }

  // --- The ferry building ---
  const R0: XY = [113.5, -45], R1: XY = [135.5, -1.2], R2: XY = [155.8, 41], R3: XY = [175.5, 86]
  {
    // The low link and the river range, flat roofs; the taller middle range; the street range.
    prism({ wall: patina, win: null, roof: dark, ring: ccw([[36, -35], [66.5, -35], [76.5, -43.5], [89, -31], [84, -20], [66, -13], [66, -25.8], [36, -25.8]]), z0: 0, z1: 14.4, facade: null, bevel: 0.2 })
    const river = ccw([R0, R1, R2, R3, [156, 92.3], [83, -21], [88, -30], [105, -37.5]])
    prism({ wall: red, win: null, roof: dark, ring: river, z0: 0, z1: 14.4, facade: null, bevel: 0.2 })
    const mid = ccw([[83, -21], [156, 92.3], [133, 99.3], [82, 20.3], [66, 20.3], [66, -14], [73.5, -14]])
    prism({ wall: red, win: null, roof: dark, ring: mid, z0: 0, z1: 18.2, facade: null, bevel: 0.2 })
    band(red, mid, 17.6, 18.2, 0.35)
    const land = ccw([[82, 20.3], [133, 99.3], [115, 104.3], [63.3, 20.3]])
    prism({ wall: patina, win: null, roof: dark, ring: land, z0: 0, z1: 12.9, facade: null, bevel: 0.2 })
    // The middle range's street face is standing-seam green copper; the north end is stucco.
    rectPanel(patina, [133, 99.3], [82, 20.3], L([133, 99.3], [82, 20.3]) / 2, 93.4, 12.9, 17.6, 0.1)
    for (const [a, b, z] of [[R3, [156, 92.3], 14.4], [[156, 92.3], [133, 99.3], 18.2], [[133, 99.3], [115, 104.3], 12.9]] as [XY, XY, number][]) {
      const len = L(a, b)
      rectPanel(wallPale, a, b, len / 2, len - 0.1, 0, z - 0.02, 0.08)
      for (const s of spread(1, len - 1, det ? 5 : 3)) for (const [z0, z1] of det ? [[2.6, 4.6], [8.2, 10.4]] : [[8, 10.6]]) rectPanel(win, a, b, s, det ? 1.8 : 3.4, z0, z1, 0.14)
    }
    // Eight copper skylights on the middle range, low pale ones on the river range.
    const U: XY = [0.543, 0.84], V: XY = [0.84, -0.543]
    const box4 = (c: XY, u: number, v: number): XY[] => ccw([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [c[0] + U[0] * u * i + V[0] * v * j, c[1] + U[1] * u * i + V[1] * v * j] as XY))
    for (const c of [[79, -9], [87.3, 6.2], [95.4, 19.4], [103.8, 32], [112.2, 45], [120.6, 57.8], [129, 70.8], [137.6, 83.8]] as XY[]) {
      const g = c[0] === 79 ? 0.6 : 1, r = box4(c, 2.6, 4.9 * g), e = grow(r, 0.4)
      prism({ wall: det ? win : patina, win: null, roof: null, ring: r, z0: 18.1, z1: 19, facade: null, bevel: 0 })
      const w = c, h = 4.9 * g - 2, p0: V3 = [w[0] - V[0] * h, w[1] - V[1] * h, 20.6], p1: V3 = [w[0] + V[0] * h, w[1] + V[1] * h, 20.6]
      for (const [a, b] of edges(e)) {
        const near = (q: XY) => (L(q, [p0[0], p0[1]]) < L(q, [p1[0], p1[1]]) ? p0 : p1), pa = near(a), pb = near(b)
        if (pa === pb) patina.tri([a[0], a[1], 19], [b[0], b[1], 19], pa)
        else patina.quad([a[0], a[1], 19], [b[0], b[1], 19], pb, pa)
      }
      capPoly(patina, e, 19, false)
    }
    for (const c of [[101.5, -22.5], [113, -2.5], [125, 18], [136, 37], [144.5, 57.5], [155, 77.5]] as XY[]) prism({ wall: pale, win: null, roof: pale, ring: box4(c, 1.6, c[0] > 150 ? 3.2 : 6), z0: 14.3, z1: 15.9, facade: null, bevel: 0 })
  }

  // The river front: six segmental arches, a green frieze under the cornice, corner piers.
  const arcs: [number, number][][] = [[[2.6, 21.6], [27.3, 46.4]], [[2.1, 21], [26.1, 43.9]], [[2.6, 21.6], [27.3, 46.5]]]
  ;([[R0, R1], [R1, R2], [R2, R3]] as [XY, XY][]).forEach(([a, b], i) => {
    const len = L(a, b), f = wallFrame(a, b, 0), poly = (p: Part, r: Pt[], d: number, holes: Pt[][] = []) => outlines(p, [{ ring: r, holes }], { depth: d, flat: true, place: (u, v, w) => f.at(u, v, w) })
    rectPanel(patina, a, b, len / 2, len - 0.6, 12.95, 13.9, 0.2)
    const cor = (z0: number, z1: number, d: number, p = red) => { const s0 = 0, s1 = len; p.quad(f.at(s0, z0, d), f.at(s1, z0, d), f.at(s1, z1, d), f.at(s0, z1, d)); p.quad(f.at(s0, z1, d), f.at(s1, z1, d), f.at(s1, z1, 0), f.at(s0, z1, 0)); p.quad(f.at(s0, z0, 0), f.at(s1, z0, 0), f.at(s1, z0, d), f.at(s0, z0, d)) }
    cor(13.95, 14.75, 0.8)
    if (det) for (const s of spread(0.5, len - 0.5, Math.round(len / 1.6))) rectPanel(red, a, b, s, 0.9, 13.15, 13.75, 0.26)
    for (const [s0, s1] of arcs[i]) {
      const c = (s0 + s1) / 2, r = (s1 - s0) / 2, SP = 9.1, RISE = 2.5
      // a flat circular segment on upright jambs
      const rho = (r * r + RISE * RISE) / (2 * RISE), O: Pt = [c, SP + RISE - rho], half = Math.asin(r / rho) * 180 / Math.PI
      const head = (k: number, n: number, a0 = 90 - half, a1 = 90 + half) => arc(O, rho + k, rho + k, a0, a1, n)
      poly(dark, [[s0, 0], [s1, 0], ...head(0, N)], 0.12)
      // the lattice rim: brown, green at the haunches (the outer arches green all round)
      const seg = (p: Part, t0: number, t1: number, n: number, d: number, k0 = 0, k1 = 1.3) => { const g = (t: number) => 90 - half + 2 * half * t; poly(p, [...head(k1, n, g(t0), g(t1)), ...head(k0, n, g(t1), g(t0))], d) }
      seg(red, 0, 1, N, 0.3)
      for (const [t0, t1] of i === 1 ? [[0.02, 0.17], [0.83, 0.98]] : [[0.02, 0.98]]) seg(patina, t0, t1, i === 1 ? 2 : N, 0.36, 0.25, 1.05)
      if (det) for (let k = 0; k <= 22; k++) seg(red, 0.02 + k * 0.0425, 0.035 + k * 0.0425, 1, 0.42, 0.2, 1.1)
    }
    // piers: stone feet, brown shafts at the ends and a green one in the middle
    const sm = (arcs[i][0][1] + arcs[i][1][0]) / 2
    for (const [s, w, p, d] of [[1.1, 2, red, 0.7], [sm, 1.7, patina, 0.6], [len - 1.1, 2, red, 0.7]] as [number, number, Part, number][]) {
      const bx = (q: Part, ww: number, z0: number, z1: number, dd: number) => { const r = ([[s - ww, -0.2], [s - ww, dd], [s + ww, dd], [s + ww, -0.2]] as Pt[]).map(([u, o]) => { const v = f.at(u, 0, o); return [v[0], v[1]] as XY }); prism({ wall: q, win: null, roof: q, ring: ccw(r), z0, z1, facade: null, bevel: 0 }) }
      bx(p, w / (p === patina ? 1.6 : 1), 4, 13, d); bx(wallPale, w * 1.1, 0, 4, d + 0.2)
      if (p === red && !(i > 0 && s < 2)) { rectPanel(win, a, b, s, 1.1, 5.4, 8.2, d + 0.05); if (det) { rectPanel(patina, a, b, s, 1.5, 4.7, 5.2, d + 0.1); rectPanel(patina, a, b, s, 1.6, 8.4, 9, d + 0.1); rectPanel(patina, a, b, s, 0.7, 10, 12, d + 0.1) } }
    }
    if (i !== 1) { // an open iron railing, a parapet from afar; a green cartouche over the middle and end piers
      if (det) { cor(15.55, 15.7, 0.12, dark); for (const s of spread(0, len, Math.round(len / 2.2))) rectPanel(dark, a, b, s, 0.12, 14.7, 15.6, 0.1); for (const s of spread(0, len, Math.round(len / 2.2))) { const g = wallFrame(b, a, 0); dark.quad(g.at(s - 0.06, 14.7), g.at(s + 0.06, 14.7), g.at(s + 0.06, 15.6), g.at(s - 0.06, 15.6)) } }
      const end = i === 0 ? 1.4 : len - 1.4
      for (const [s, h] of [[sm, 1.9], [end, 2.5]]) { const c = f.at(s, 0, -0.5); block(patina, c[0] - 1, c[1] - 1, c[0] + 1, c[1] + 1, 14.4, 14.4 + h * 0.75); const q = circle(c[0], c[1], 1, 8).map(([x, y]) => [x, y, 14.4 + h * 0.75] as V3); for (let k = 0; k < 8; k++) patina.tri(q[k], q[(k + 1) % 8], [c[0], c[1], 14.4 + h + 0.3]) }
    }
  })

  // The sign: the parapet between the turrets, LACKAWANNA on it, ERIE on a frame behind its top.
  {
    const len = L(R1, R2), f = wallFrame(R1, R2, 0), ring = ([[1.4, 0.2], [len - 1.4, 0.2], [len - 1.4, -0.7], [1.4, -0.7]] as Pt[]).map(([s, o]) => { const v = f.at(s, 0, o); return [v[0], v[1]] as XY })
    prism({ wall: red, win: null, roof: red, ring: ccw(ring), z0: 14.4, z1: 17.9, facade: null, bevel: 0 })
    band(red, ccw(ring), 17.55, 18, 0.35)
    const LX = [0, 3.2, 7.35, 10.95, 14.95, 19.05, 24.1, 28.25, 32.15, 36.1], EX = [0, 3.5, 7.35, 9.25]
    const letters = (text: string, xs: number[], cap: number, at: Place, back: boolean) => {
      word(rim, G, text, xs, cap, 0.45, at, !det, det ? patina : undefined)
      // the red trough with its tubes, inside the cream rim
      const inner = Object.fromEntries([...new Set(text)].map((ch) => [ch, G[ch].map((g) => ({ ring: inset(g.ring, det ? 0.042 : 0.052), holes: g.holes?.map((h) => inset(h, det ? -0.042 : -0.052)) }))]))
      word(neon, inner, text, xs, cap, 0.5, at, true)
      if (back) word(det ? patina : dark, Object.fromEntries(Object.entries(G).map(([c, g]) => [c, g.map((q) => ({ ring: q.ring.map(([u, v]) => [-u, v] as Pt), holes: q.holes?.map((h) => h.map(([u, v]) => [-u, v] as Pt)) }))])), text, xs.map((x) => -x), cap, 0, (u, v, w) => at(-u, v, -w), true)
    }
    letters('LACKAWANNA', LX, 2.7, (u, v, w) => f.at(4.2 + u, 14.95 + v, 0.45 + w), false)
    const at: Place = (u, v, w) => f.at(17.7 + u, 18.75 + v, -0.6 + w)
    letters('ERIE', EX, 2.45, at, true)
    // ERIE's frame: posts and stays behind the letters
    const bar = (p: Pt, q: Pt, o0: number, o1: number, t = 0.09) => { const sec = (s: number, z: number, o: number): V3[] => [[-t, 0], [t, 0], [t, t * 2], [-t, t * 2]].map(([i, j]) => f.at(s + i, z, o - j)); dark.sweep([sec(p[0], p[1], o0), sec(q[0], q[1], o1)]) }
    for (const s of det ? [18.4, 21, 23.6, 26, 28.8] : [18.6, 23.6, 28.6]) { bar([s, 17.9], [s, 20.9], -0.75, -0.75); if (det) bar([s, 14.4], [s, 20.4], -3, -0.95) }
    for (const z of det ? [18.7, 20] : [18.7]) { const g0 = f.at(17.6, z, -0.95), g1 = f.at(29.4, z, -0.95), hh = 0.12; dark.quad([g0[0], g0[1], z - hh], [g1[0], g1[1], z - hh], [g1[0], g1[1], z + hh], [g0[0], g0[1], z + hh]); dark.quad([g1[0], g1[1], z - hh], [g0[0], g0[1], z - hh], [g0[0], g0[1], z + hh], [g1[0], g1[1], z + hh]) }
    // The turrets: a brown aedicule with a gable, and a green lantern on it.
    for (const v of [R1, R2]) {
      const c: XY = [v[0] - 0.5, v[1] + 0.3], u: XY = [(R2[0] - R1[0]) / len, (R2[1] - R1[1]) / len], n: XY = [u[1], -u[0]]
      const sq = (h: number): XY[] => ccw([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [c[0] + (u[0] * i + n[0] * j) * h, c[1] + (u[1] * i + n[1] * j) * h] as XY))
      const r = (h: number, z: number) => sq(h).map(([x, y]) => [x, y, z] as V3)
      red.loft([r(1.7, 14.4), r(1.7, 17.6)])
      red.loft([r(2, 17.6), r(2, 18.1)]); red.cap(r(2, 17.6), false)
      patina.loft([r(2, 18.1), r(1.1, 18.8), r(1.05, 20.2), r(1.3, 20.3), r(0.9, 21)]); patina.cap(r(0.9, 21), true)
      if (det) {
        for (const [x, y] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const m: XY = [c[0] + (u[0] * x + n[0] * y) * 1.75, c[1] + (u[1] * x + n[1] * y) * 1.75], t: XY = [u[0] * y + n[0] * -x, u[1] * y + n[1] * -x], a: XY = [m[0] - t[0] * 1.5, m[1] - t[1] * 1.5], b: XY = [m[0] + t[0] * 1.5, m[1] + t[1] * 1.5], [p, q] = (b[1] - a[1]) * (m[0] - c[0]) - (b[0] - a[0]) * (m[1] - c[1]) > 0 ? [a, b] : [b, a]; rectPanel(dark, p, q, 1.5, 1.3, 14.9, 17.1, 0.02) }
        const rod = (rr: number, z: number): V3[] => circle(c[0], c[1], rr, 6).map(([x, y]) => [x, y, z] as V3)
        dark.loft([rod(0.1, 20.9), rod(0.05, 28)])
      }
    }
  }

  // The street side's five gables over their great windows, with green piers between.
  {
    const S: XY = [63.3, 20.3], T: XY = [115, 104.3], len = L(S, T), f = wallFrame(T, S, 0)
    const W = 8.3, FOOT = 12.3, APEX = 15.35
    const pts = [8.3, 27.5, 46.7, 66.2, 85.6].map((s) => len - s)
    pts.forEach((c, k) => {
      const P = (u: number, z: number, d: number) => f.at(c + u, z, d)
      const G5: Pt[] = [[-W - 0.6, 6.9], [W + 0.6, 6.9], [W + 0.6, FOOT], [0, APEX], [-W - 0.6, FOOT]]
      outlines(patina, [{ ring: G5 }], { depth: 0.5, place: (u, v, w) => P(u, v, w) })
      for (let i = 1; i < 4; i++) { const n: V3 = [-f.n[0], -f.n[1], 0], q = [G5[2], G5[3], G5[4]]; if (i === 1) patina.tri(P(q[0][0], q[0][1], 0), P(q[2][0], q[2][1], 0), P(q[1][0], q[1][1], 0), undefined, undefined, undefined, [n, n, n]) }
      // raking cornice
      const rake = (d: number, z0: number, z1: number, p = patina) => { for (const [ua, ub] of [[-W - 0.6, 0], [0, W + 0.6]]) { const za = ua < 0 ? FOOT : APEX, zb = ua < 0 ? APEX : FOOT; p.quad(P(ua, za + z0, d), P(ub, zb + z0, d), P(ub, zb + z1, d), P(ua, za + z1, d)); p.quad(P(ua, za + z1, d), P(ub, zb + z1, d), P(ub, zb + z1, 0), P(ua, za + z1, 0)); p.quad(P(ua, za + z0, 0), P(ub, zb + z0, 0), P(ub, zb + z0, d), P(ua, za + z0, d)) } }
      rake(1, -0.25, 0.5)
      if (det) {
        // the ironwork over the window and the frieze are in shadow under the cornice
        const line = (z: number): Pt[] => [[W + 0.6, FOOT + z], [0, APEX + z], [-W - 0.6, FOOT + z]]
        outlines(deep, [{ ring: [[-W - 0.6, 6.9], [W + 0.6, 6.9], ...line(-1.3)] }, { ring: [...line(-0.25), ...line(-1.1).reverse()] }], { depth: 0.53, flat: true, place: (u, v, w) => P(u, v, w) })
        rake(0.75, -1.3, -1.1)
      }
      // the window: a flat arch in five lights, red frames between
      const head = arc([0, 6.9], 7.7, 3.8, 0, 180, N)
      if (det) { outlines(patina, [{ ring: [...arc([0, 6.9], 8.15, 4.2, 0, 180, N), ...arc([0, 6.9], 7.7, 3.8, 180, 0, N)] }], { depth: 0.62, flat: true, place: (u, v, w) => P(u, v, w) }) }
      outlines(win, [{ ring: head }], { depth: 0.56, flat: true, place: (u, v, w) => P(u, v, w) })
      if (det) for (const u of [-6, -4.7, -3.2, -1.6, 0, 1.6, 3.2, 4.7, 6]) { const g = Math.abs(u) === 4.7, z1 = 6.9 + 3.8 * Math.sqrt(1 - (u / 7.7) ** 2), t = g ? 0.3 : 0.13, p = g ? patina : red; p.quad(P(u - t, 6.9, 0.66), P(u + t, 6.9, 0.66), P(u + t, z1, 0.66), P(u - t, z1, 0.66)) }
      if (det) { const u = (z: number) => 7.7 * Math.sqrt(1 - ((z - 6.9) / 3.8) ** 2); for (const z of [8.8]) red.quad(P(-u(z), z - 0.08, 0.64), P(u(z), z - 0.08, 0.64), P(u(z), z + 0.08, 0.64), P(-u(z), z + 0.08, 0.64)) }
      // FERRIES TO NEW YORK up one slope and down the other, stems upright
      if (det && k === 2) {
        const sl = (APEX - FOOT) / (W + 0.6), at: Place = (u, v, w) => P(u, APEX - Math.abs(u) * sl - 0.98 + v, 0.52 + w)
        word(red, G, 'FERRIES', [-7.05, -6.2, -5.55, -4.72, -3.82, -3.38, -2.55].map((x) => x), 0.52, 0.08, at, false)
        word(red, G, 'TO', [-0.42, 0.06], 0.45, 0.08, (u, v, w) => P(u, APEX - 0.92 + v, 0.52 + w), false)
        word(red, G, 'NEWYORK', [1.5, 2.26, 2.84, 4.12, 4.66, 5.27, 5.9], 0.52, 0.08, at, false)
      }
    })
    for (const s of [...pts.slice(1).map((c, i) => (c + pts[i]) / 2), len - 0.6 + 1.2, pts[4] - 9.7]) {
      const c = f.at(Math.min(s, len - 0.3), 0, 0.2)
      block(patina, c[0] - 1.05, c[1] - 1.05, c[0] + 1.05, c[1] + 1.05, 6.9, 13.7); block(patina, c[0] - 1.35, c[1] - 1.35, c[0] + 1.35, c[1] + 1.35, 13.7, 14.3, true)
    }
  }

  // The green south pavilion, standing over the water at the end of the river front.
  {
    const e: XY[] = ccw([[76.3, -43.9], [95, -57.5], [106.3, -38.6], [88.6, -27.5]]), t = e.map((_, i) => { const m: XY = [91.5, -42]; return [m[0] + (e[i][0] - m[0]) * 0.76, m[1] + (e[i][1] - m[1]) * 0.76] as XY })
    const b = grow(e, -0.8)
    prism({ wall: patina, win: null, roof: null, ring: b, z0: 4, z1: 12.5, facade: null, bevel: 0.2 })
    prism({ wall: wallPale, win: null, roof: wallPale, ring: grow(b, 0.3), z0: 0, z1: 4, facade: null, bevel: 0 })
    const r = (q: XY[], z: number) => q.map(([x, y]) => [x, y, z] as V3)
    patina.loft([r(e, 12.2), r(e, 12.6), r(t, 15.9)]); patina.cap(r(t, 15.9), true); patina.cap(r(e, 12.2), false)
    for (const [p, q] of edges(b)) { const len = L(p, q); for (const s of spread(1, len - 1, det ? 5 : 3)) { rectPanel(win, p, q, s, det ? 1.7 : 3, 6, 10.4); if (det) rectPanel(win, p, q, s, 1.3, 1.4, 3, 0.36) } }
    // the lower range beside it, a row of windows over the tracks' end
    const a: XY = [36, -35], c: XY = [66.5, -35]
    for (const s of spread(1, 29.5, det ? 12 : 6)) rectPanel(win, a, c, s, det ? 1.6 : 3.4, 8.6, 12.4)
    band(patina, [a, c, [66.5, -34], [36, -34]], 13.6, 14.4, 0.4)
  }

  // --- The clock tower (rebuilt 2008) ---
  {
    const cx = 68.8, cy = -9.2, Z = { roof: 18.2, sh: 45.4, cor: 46.6, bel: 48.2, eave: 53.4, top: 62.3 }
    const sq = (h: number, z: number): V3[] => [[cx - h, cy - h, z], [cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z]]
    red.loft([sq(3.5, 0), sq(3.5, Z.roof + 2), sq(3.05, 40.4), sq(3.35, 41), sq(3.35, Z.sh)])
    // Corner piers up the battered shaft.
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const c = (h: number, z: number): V3[] => { const x = cx + sx * h, y = cy + sy * h; return [[x - 0.6, y - 0.6, z], [x + 0.6, y - 0.6, z], [x + 0.6, y + 0.6, z], [x - 0.6, y + 0.6, z]] }
      red.loft([c(3.2, Z.roof), c(2.75, 40.4), c(2.95, Z.sh)])
    }
    // The cornice, a low gable over each clock, and the ledge under the belfry.
    red.loft([sq(3.6, Z.sh), sq(4.05, Z.sh + 0.5), sq(4.05, Z.cor)]); red.cap(sq(3.6, Z.sh), false)
    red.loft([sq(4.05, Z.cor), sq(2.8, Z.bel)]); red.cap(sq(2.8, Z.bel), true)
    const base: XY[] = sq(1, 0).map(([x, y]) => [x, y] as XY)
    edges(base).forEach(([a, b]) => {
      const n: XY = [(b[1] - a[1]) / 2, -(b[0] - a[0]) / 2], u: XY = [(b[0] - a[0]) / 2, (b[1] - a[1]) / 2]
      const h = (z: number) => (z < 40.4 ? 3.5 - (0.45 * Math.max(0, z - 20.2)) / 20.2 : 3.35)
      const at = (s: number, z: number, d: number): V3 => { const k = h(z) + d; return [cx + n[0] * k + u[0] * s, cy + n[1] * k + u[1] * s, z] }
      const quad = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => p.quad(at(s0, z0, d), at(s1, z0, d), at(s1, z1, d), at(s0, z1, d))
      // gable
      { const g: V3[] = [at(-2.6, Z.cor - 0.1, 0.8), at(2.6, Z.cor - 0.1, 0.8), at(0, Z.bel + 0.1, 0.8)], k: V3 = [cx + n[0] * 2.5, cy + n[1] * 2.5, Z.bel + 0.1]; red.tri(g[0], g[1], g[2]); red.tri(g[1], [cx + n[0] * 2.5 + u[0] * 2.6, cy + n[1] * 2.5 + u[1] * 2.6, Z.cor - 0.1], k); red.tri(g[1], k, g[2]); red.tri([cx + n[0] * 2.5 - u[0] * 2.6, cy + n[1] * 2.5 - u[1] * 2.6, Z.cor - 0.1], g[0], k); red.tri(g[0], g[2], k) }
      // the clock: a dark rim, the white dial lit from within, hands and hour marks
      const disc = (p: Part, r: number, d: number) => { for (let i = 0; i < N * 1.5; i++) { const t0 = (i / (N * 1.5)) * 2 * Math.PI, t1 = ((i + 1) / (N * 1.5)) * 2 * Math.PI; p.tri(at(0, 43.5, d), at(r * Math.cos(t0), 43.5 + r * Math.sin(t0), d), at(r * Math.cos(t1), 43.5 + r * Math.sin(t1), d)) } }
      disc(dark, 1.95, 0.1); disc(clock, 1.7, 0.18)
      const hand = (t: number, r0: number, r1: number, w: number) => { const q = (r: number, o: number) => at(Math.sin(t) * r + Math.cos(t) * o, 43.5 + Math.cos(t) * r - Math.sin(t) * o, 0.24); dark.quad(q(r0, -w), q(r0, w), q(r1, w), q(r1, -w)) }
      hand((10 / 12 + 1 / 72) * 2 * Math.PI, -0.3, 0.95, 0.12); hand((10 / 60) * 2 * Math.PI, -0.4, 1.4, 0.08)
      if (det) for (let i = 0; i < 12; i++) hand((i / 12) * 2 * Math.PI, 1.28, 1.6, 0.07)
      // the sunk channel and LACKAWANNA down it, from under the clock to the roofs
      quad(dark, -1.55, 1.55, 23.9, 40.2, 0.06)
      if (det) for (let i = 0; i < 10; i++) for (const s of [-1.15, 1.15]) for (const dz of [0.1, 0.7]) quad(rim, s - 0.2, s + 0.2, 38.25 - i * 1.494 + dz, 38.25 - i * 1.494 + dz + 0.4, 0.1)
      ;[...'LACKAWANNA'].forEach((ch, i) => {
        strokes(neon, SANS[ch], { lines: [0.105, 0.895], width: 0.21, depth: 0.14, flat: true, place: (x, y, w) => at((x - 0.4) * 1.16, 38.24 - i * 1.494 + y * 1.16, w) })
      })
      if (det) for (const s of [-1.75, 1.75]) quad(red, s - 0.2, s + 0.2, 21, 40.2, 0.2)
    })
    // The open belfry: corner posts round a dark core, then the pyramid and its rod.
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const x = cx + sx * 2.05, y = cy + sy * 2.05; block(red, x - 0.55, y - 0.55, x + 0.55, y + 0.55, Z.bel, Z.eave - 1) }
    if (det) for (const [x, y] of [[0, -2.2], [0, 2.2], [2.2, 0], [-2.2, 0]]) block(red, cx + x - 0.18, cy + y - 0.18, cx + x + 0.18, cy + y + 0.18, Z.bel, Z.eave - 1)
    block(dark, cx - 0.8, cy - 0.8, cx + 0.8, cy + 0.8, Z.bel, Z.eave - 1)
    red.loft([sq(2.65, Z.eave - 1), sq(2.65, Z.eave - 0.1), sq(3.1, Z.eave), sq(3.1, Z.eave + 0.3)]); red.cap(sq(2.65, Z.eave - 1), false)
    const eav = sq(3.1, Z.eave + 0.3), apex: V3 = [cx, cy, Z.top]
    for (let i = 0; i < 4; i++) red.tri(eav[i], eav[(i + 1) % 4], apex)
    const rod = (r: number, z: number): V3[] => circle(cx, cy, r, 6).map(([x, y]) => [x, y, z] as V3)
    dark.loft([rod(0.18, 61.9), rod(0.06, 68.2)])
    // the red beacon at the apex, seen in every night photo
    neon.loft([rod(0.05, 62.3), rod(0.36, 62.6), rod(0.36, 63.1), rod(0.05, 63.4)])
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: red, material: finish('hoboken-copper-brown', 0x80605a) },
    { part: patina, material: finish('hoboken-patina', 0x7fb09a) },
    { part: dark, material: finish('hoboken-dark', 0x5a5a5e) },
    { part: win, material: PALETTE.window },
    { part: pale, material: finish('hoboken-shed-roof', 0xd2d0c8) },
    { part: neon, material: finish('neon-lackawanna-red', 0xd4574a) },
    { part: clock, material: finish('neon-lantern', 0xf2efe6) },
    { part: cream, material: finish('sign-cream', 0xf3e6cf) },
    { part: gold, material: finish('sign-gilt', 0xd9b25a) },
    { part: deep, material: finish('hoboken-patina-deep', 0x5f8578) },
    { part: stucco, material: finish('hoboken-stucco', 0xc4b9a8) },
  ]
  return parts.filter((x) => x.part.triangles)
}

for (const det of [false, true]) {
  const id = `nyc-hoboken-terminal${det ? '.detail' : ''}`, parts = build(det), triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Hoboken Terminal', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: -1, osm: 'way/26808027', height: 68.2 })
  console.log(`${id}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (parts.length > materialLimit(parts.map((x) => x.material.name), det)) throw new Error('too many materials')
  if (triangles > (det ? 40000 : 6500) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}.glb`, import.meta.url).pathname, glb)
}
