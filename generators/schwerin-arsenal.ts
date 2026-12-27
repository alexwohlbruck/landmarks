/**
 * Arsenal am Pfaffenteich, Schwerin: the former grand-ducal arsenal on the
 * south-west shore of the Pfaffenteich, built 1840-44 to designs by Georg
 * Adolph Demmler and Hermann Willebrand in a castellated Tudor-Gothic
 * style, ochre-rendered brick; the Mecklenburg-Vorpommern interior
 * ministry since 1990, part of the Schwerin Residence Ensemble (UNESCO,
 * 2024). Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-arsenal.ts
 * Writes models/schwerin-arsenal.glb (Low) and
 * models/schwerin-arsenal.detail.glb (High).
 *
 * Frame: x across the complex (east = the lake front), y along it (north =
 * Wismarsche Strasse's north end), z up, metres; bearing 350.8 (the OSM
 * outline's long edges run at 170.8 deg true). Origin = the net-area
 * centroid of OSM relation/32557, 11.4104094 E, 53.6311625 N. z = 0 is the
 * lowest map ground under the footprint (42.43 m, on Alexandrinenstrasse);
 * the ground rises about 7 m to the west and north, read from the embedded
 * map terrain grid (T) so plinths, sills and doors start at the street.
 *
 * What makes it the Arsenal, and how each is drawn
 * 1. The crenellated ochre wings round the great courtyard: per bay a large
 *    round-headed ground-floor window (only where the street is low enough;
 *    the west front's ground floor is below Wismarsche Strasse), a string
 *    course, a tall arched recess holding a pair of round-headed windows
 *    under a roundel, roundels between the bays, the corbel frieze, cornice
 *    and merlons (Low: the recess as one window panel, merlons as a solid
 *    parapet; High: the paired windows with colonnette, bars, sills,
 *    archivolts, consoles every 1.6 m, merlons with slots).
 * 2. The four corner pavilions, a storey higher, each with a giant arched
 *    recess holding two tiers of paired windows, the square mezzanine
 *    windows and octagonal corner turrets with corbelled crenellated caps.
 * 3. The central risalit on the lake front: the square gate tower with its
 *    four corbelled turrets, the giant arched recess, the upper window pair
 *    and the crenellated top at 28.8 m; the flanking turrets; the arcaded
 *    porch of three arches (columns and steps in High).
 * 4. Low-pitched grey zinc roofs behind the parapets, flat roofs on the
 *    pavilions and the tower.
 * 5. The courtyards: plain rendered inner faces with window rows, the
 *    glazed light well at the eaves, the north courtyard open to the west.
 * 6. The white blocks on the north-west (the 1828 military hospital on
 *    Wismarsche Strasse) and the north range, inside the OSM outline and
 *    joined to the Arsenal above ground, so in this model: cream render,
 *    window rows, hipped zinc roofs; the round glass stair tower in the
 *    north courtyard; the dark round plant tower behind the gate tower.
 *
 * Sources
 * - OSM relation/32557 (outer way/218323032, inner courtyards way/27066778
 *   and way/222667900; building:colour #F56822) and its parts way/218323041
 *   (porch), 218323042 (tower), 218323044, 218323045, 218323046, 218323047,
 *   218323049 (pavilions, north range, risalit).
 * - de.wikipedia "Arsenal am Pfaffenteich": dates, architects, the 1990s
 *   restoration to the 1840s ochre.
 * - © GeoBasis-DE/M-V: DOM1/DGM1 (1 m) and the orthophoto (DOP): every
 *   height (wing parapets 17.3 m, pavilions 19.0, corner turrets 22.4,
 *   tower parapet 28.8, tower turrets 31.2, porch 6.5, court eaves 14.0,
 *   annex 19.4-20.3, plant tower 25.9 over z = 0), the courtyards, the
 *   turret positions and the roofs. UTM grid north is 2.88 deg west of true
 *   north; read in the turned frame.
 * - Photos (Wikimedia Commons): Aerial image of Arsenal am Pfaffenteich
 *   (view from the east).jpg (Carsten Steger, CC BY-SA 4.0); Arsenal am
 *   Pfaffenteich Schwerin 2026a.jpg (Whgler, CC BY 4.0); 2023 Arsenal
 *   Schwerin.jpg (Klaus Bärwinkel, CC BY-SA 4.0); Schwerin, das ehemalige
 *   Arsenal.jpg and ..., Bild 2.jpg (Dguendel, CC BY 4.0); Schwerin -
 *   Arsenal Ansicht Wismarsche Straße - panoramio.jpg (giggel, CC BY 3.0);
 *   20200102 Arsenal.jpg (Matthias Bethke, CC BY-SA 4.0); Arsenal am
 *   Pfaffenteich.jpg (Elmar Zenner, CC BY-SA 4.0); Schwerin Arsenal.JPG
 *   (Anaconda74, CC0); 2012.02.26.150843 Arsenal am Pfaffenteich
 *   Schwerin.jpg (Hermann Luyken, CC0); Schwerin am 25.2.2018 38.jpg, 39.jpg
 *   and 150.jpg (Christian Alexander Tietgen, CC BY 4.0); DE Schwerin
 *   Arsenal.JPG (Digr, CC BY 3.0); Schwerin - Arsenal ICE-Panorama
 *   Wismarsche Straße - panoramio.jpg (Edgar El, CC BY 3.0);
 *   Schwerinansicht.jpg (KulturkompassMV, CC BY 4.0).
 *
 * Measured, estimated, invented
 * - Measured (OSM, DOM, DOP): the plan, the courtyards, all main heights.
 * - From the photos: bay counts (east 7 + 7 either side of the risalit,
 *   south 6, west 11), window shapes and their heights, the porch arches.
 * - Estimated: the courtyard faces and the north front (no photo of them;
 *   window rows only), the north-east pavilion's turret on its west side,
 *   the hall roof in the north block (a low glazed roof at 10 m between the
 *   wings, from the DOM), the light well glazed at the eaves, the annex's
 *   window rows and roofs (the DOM's higher part at its north end is left
 *   out), the plant tower's cladding.
 * - Colour: the assignment called it pale render, but every photo since
 *   the restoration shows ochre-orange (OSM #F56822); sunlit ochre pulled
 *   to the palette's lightness, mouldings a shade lighter.
 * - Elevation 0.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, rect, orient, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Triangulation (the fixed ear clipper from schwerin-rathaus.ts) ========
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

// ===== The map's terrain (Mapterhorn z15, tools/terrain.ts grid, bearing 350.8, 6 m step), less BASE ==
const BASE = 2.8 // the lowest map ground under the plan, 39.63 + 2.8 = 42.43 m
const TGRID = `12.2 11.8 11.4 11.0 10.5 10.0 9.6 9.7 9.7 8.5 8.1 7.0 6.0 5.1 4.3 3.7 3.3 3.0 2.8 2.8 2.8 2.7 0.5 0.0 0.0 0.0
12.2 11.8 11.4 11.0 10.5 10.0 9.6 9.6 9.7 8.4 7.7 7.0 6.1 4.8 4.4 3.8 3.4 3.2 3.0 2.8 2.8 2.7 0.4 0.0 0.0 0.0
12.5 12.0 11.8 11.2 10.7 10.1 9.6 9.6 9.5 8.1 7.3 6.8 6.1 5.1 4.2 3.8 3.4 3.2 3.0 2.8 2.8 2.6 0.4 0.0 0.0 0.0
12.6 11.9 11.7 11.5 10.9 10.1 9.6 9.6 8.8 7.7 6.5 6.4 6.3 5.1 3.8 3.6 3.3 3.0 2.9 2.8 2.8 2.6 0.3 0.0 0.0 0.0
12.4 11.8 11.8 11.6 10.8 10.0 9.6 9.5 8.6 7.5 6.5 6.3 6.3 5.0 3.6 3.6 3.3 3.0 2.9 2.8 2.8 2.7 0.4 0.0 0.0 0.0
11.1 11.7 11.9 11.6 10.4 9.9 9.5 9.6 8.7 7.5 6.5 6.4 6.4 3.5 3.5 3.6 3.2 3.1 2.9 2.8 2.8 2.6 0.3 0.0 0.0 0.0
10.9 10.8 11.2 10.8 10.0 9.7 9.5 9.5 8.7 7.5 6.5 6.5 4.6 3.3 3.5 3.6 3.3 3.0 2.9 2.8 2.7 2.6 0.4 0.0 0.0 0.0
10.7 10.8 10.9 10.6 10.0 9.7 9.5 9.5 8.3 7.3 6.6 6.5 6.5 3.4 3.5 3.6 3.3 3.0 2.9 2.7 2.7 2.6 0.4 0.0 0.0 0.0
11.2 10.9 11.1 10.8 10.2 9.7 9.4 9.4 6.8 6.6 6.6 6.6 6.6 3.5 3.6 3.6 3.3 3.0 2.8 2.7 2.6 2.6 0.4 0.0 0.0 0.0
12.1 11.3 11.1 10.8 10.1 9.6 9.4 9.4 5.9 5.5 5.2 4.6 4.4 3.9 3.7 3.5 3.3 3.0 2.9 2.7 2.6 2.6 0.4 0.0 0.0 0.0
11.4 11.1 11.2 11.1 10.1 9.5 9.3 9.3 6.2 5.5 5.1 4.6 4.2 3.8 3.7 3.5 3.3 3.1 2.9 2.7 2.6 2.6 0.4 0.0 0.0 0.0
11.6 11.1 11.1 10.8 9.9 9.4 9.3 9.3 5.7 5.3 4.8 4.4 4.1 3.7 3.5 3.4 3.2 2.9 3.0 2.7 2.6 2.6 0.5 0.0 0.0 0.0
11.7 11.1 11.1 10.6 9.7 9.3 9.1 9.2 5.7 5.0 4.4 4.0 3.8 3.6 3.6 3.4 3.1 2.8 3.0 2.6 2.6 2.6 0.5 0.0 0.0 0.0
10.9 10.6 10.7 10.3 9.8 9.4 9.1 9.1 5.6 4.8 4.0 3.6 3.6 3.5 3.5 3.4 3.2 3.0 2.9 2.6 2.6 2.6 0.5 0.0 0.0 0.0
10.9 10.7 10.5 10.4 10.1 9.4 9.0 9.0 5.7 4.9 4.0 3.4 3.4 3.4 3.3 3.3 3.1 3.1 2.9 2.7 2.5 2.6 0.5 0.0 0.0 0.0
10.7 10.3 10.0 10.0 9.6 9.2 8.9 9.0 5.8 5.0 4.0 3.4 3.4 3.4 3.4 3.5 3.3 3.1 2.8 2.7 2.5 2.5 0.6 0.0 0.0 0.0
10.4 10.3 10.2 9.8 9.4 9.2 8.9 8.9 5.8 4.9 3.9 3.4 3.4 3.4 3.4 3.5 3.3 3.1 2.8 2.7 2.5 2.4 0.6 0.0 0.0 0.0
10.3 10.0 10.0 9.7 9.4 9.1 8.8 8.8 5.7 4.9 4.0 3.4 3.4 3.4 3.4 3.5 3.2 3.1 2.9 2.6 2.5 2.5 0.9 0.0 0.0 0.0
10.3 9.9 9.6 9.6 9.2 9.0 8.6 8.7 5.7 4.9 3.8 3.5 3.5 3.5 3.5 3.4 3.2 3.1 2.9 2.6 2.5 2.4 1.7 0.1 0.0 0.0
10.7 9.8 9.5 9.2 9.1 8.9 8.6 8.6 5.7 5.0 4.5 4.1 3.8 3.6 3.6 3.4 3.2 3.1 2.9 2.7 2.6 2.5 2.3 1.4 0.7 0.4
10.4 9.9 9.5 9.2 8.9 8.7 8.5 8.5 5.7 5.3 5.0 4.7 4.4 4.1 3.9 3.6 3.3 3.0 2.9 2.8 2.6 2.8 2.3 2.1 1.7 1.3
9.7 9.9 9.7 9.2 8.8 8.5 8.3 8.4 5.8 5.8 5.5 5.2 5.0 4.9 4.4 4.1 3.4 3.0 2.9 2.7 2.6 2.6 2.5 2.0 1.9 1.7
9.3 9.8 9.7 9.1 8.7 8.4 8.2 8.2 5.8 5.8 5.6 5.5 5.3 5.1 4.9 4.4 3.7 3.4 3.0 2.8 2.7 2.8 2.7 2.5 2.1 1.9
8.9 9.7 9.6 8.8 8.4 8.3 8.0 8.1 5.7 5.7 5.6 5.6 5.5 5.2 4.9 4.4 4.0 3.6 3.1 2.8 2.7 2.7 2.7 2.4 2.4 2.1
8.7 8.9 8.5 8.4 8.2 8.1 7.9 7.9 7.6 7.0 6.5 6.1 5.6 5.1 4.7 4.2 3.8 3.4 3.0 2.9 2.8 2.6 2.5 2.4 2.4 2.2
8.5 8.4 8.3 8.2 8.1 7.9 7.8 7.7 7.5 7.0 6.5 6.0 5.6 5.2 4.7 4.2 3.8 3.4 3.1 2.8 2.7 2.6 2.4 2.3 2.2 2.1`.split('\n').map((l) => l.trim().split(/\s+/).map(Number))
/** Map ground at (x, y), model z. Rows run from y = 75 (north) to -75, columns x = -75..75, 6 m apart. */
function T(x: number, y: number) {
  const c = Math.min(24.999, Math.max(0, (x + 75) / 6)), r = Math.min(24.999, Math.max(0, (75 - y) / 6))
  const c0 = Math.floor(c), r0 = Math.floor(r), fc = c - c0, fr = r - r0
  const g = (rr: number, cc: number) => TGRID[rr][cc]
  return g(r0, c0) * (1 - fc) * (1 - fr) + g(r0, c0 + 1) * fc * (1 - fr) + g(r0 + 1, c0) * (1 - fc) * fr + g(r0 + 1, c0 + 1) * fc * fr - BASE
}

// ===== Heights (model z) =====================================================
const W = { str0: 6.35, str1: 6.65, fr0: 15.9, fr1: 16.4, cn: 16.65, slot: 16.9, top: 17.4 } // wings
const P = { fr0: 17.5, fr1: 18.0, cn: 18.25, slot: 18.5, top: 19.0, roof: 17.9 } // pavilions, risalit sides
const TW = { str0: 18.55, str1: 18.85, fr0: 27.1, fr1: 27.6, cn: 27.85, slot: 28.3, top: 28.8 } // the tower
const COURT = 14.0 // courtyard walls (cornice top) and the roofs' inner eaves
const EAVE_O = 16.3, RIDGE = 17.25 // wing roofs: outer eave (behind the parapet), ridge
const TUR = { r: 0.75, col: 19.4, top: 22.4 } // corner turrets
const TT = { r: 0.8, z0: 18.3, col: 28.9, top: 31.2 } // tower turrets
const ANNEX = { wall: 16.3, ridgeW: 19.6, ridgeN: 20.4 }
const PCH = 0.3 // parapet thickness is 0.45; merlon pitch set per LOD

// ===== Plan (model frame: x across, y along the long axis, bearing 350.8) ====
const X = { w: -27.0, wp: -29.9, e: 26.7, ep: 29.55, rf: 28.6, tf: 28.85, cw: -12.0, ce: 11.5, nce: 14.8 }
const Y = { s: -62.05, sp: -64.85, swN: -54.9, seN: -55.0, wN: 16.3, nwN: 26.4, rS: -10.2, rN: 13.3, neS: 58.6, n: 69.3 }
const TOWER = { x0: 18.6, x1: X.tf, y0: -4.1, y1: 7.2 }
const PORCH = { x0: X.tf, x1: 32.4, y0: -3.2, y1: 7.0, top: 6.5 }

export function buildArsenal(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, archBand, fpoly, lathe, cyl, disc, obox, cap } = K
  const wall = new Part(), trim = new Part(), roof = new Part(), win = new Part(), cream = new Part(), dark = new Part()
  const ARC = detail ? 8 : 3
  const MP = detail ? 1.0 : 2.2, MG = detail ? 0.32 : 0.9 // merlon pitch and slot width

  // ----- helpers ---------------------------------------------------------------
  const shift = (F: Face, d: number) => face([F.a[0] + F.o[0] * d, F.a[1] + F.o[1] * d], [F.b[0] + F.o[0] * d, F.b[1] + F.o[1] * d])
  function holed(part: Part, F: Face, outer: XY[], holes: XY[][], d = 0) {
    for (const t of triangulate(outer, holes)) poly(part, t.map(([s, h]) => F.P(s, h, d)), F.N)
  }
  function reveal(part: Part, F: Face, hole: XY[], d0: number, d1: number, skipH?: number) {
    const r = orient(hole, true)
    for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length]
      if (skipH !== undefined && Math.abs(p[1] - skipH) < 1e-6 && Math.abs(q[1] - skipH) < 1e-6) continue
      const ds = q[0] - p[0], dh = q[1] - p[1]
      if (Math.hypot(ds, dh) < 1e-6) continue
      poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [F.t[0] * -dh, F.t[1] * -dh, ds])
    }
  }
  function archShape(s: number, w: number, h0: number, hs: number, n = ARC): XY[] {
    const pts: XY[] = [[s - w / 2, h0], [s + w / 2, h0]]
    for (let i = 0; i <= n; i++) pts.push([s + (w / 2) * Math.cos((Math.PI * i) / n), hs + (w / 2) * Math.sin((Math.PI * i) / n)])
    return pts
  }
  /** A rectangle [0,L]x[0,H] with round-headed notches from the ground (centres cs, width w, springing hs). */
  function notched(L: number, H: number, cs: number[], w: number, hs: number): XY[] {
    const pts: XY[] = [[0, 0]]
    for (const c of [...cs].sort((a, b) => a - b)) {
      pts.push([c - w / 2, 0], [c - w / 2, hs])
      for (let i = 1; i < ARC; i++) { const a = Math.PI - (Math.PI * i) / ARC; pts.push([c + (w / 2) * Math.cos(a), hs + (w / 2) * Math.sin(a)]) }
      pts.push([c + w / 2, hs], [c + w / 2, 0])
    }
    pts.push([L, 0], [L, H], [0, H])
    return pts
  }
  const rectShape = (s: number, w: number, h0: number, h1: number): XY[] => [[s - w / 2, h0], [s + w / 2, h0], [s + w / 2, h1], [s - w / 2, h1]]
  /** Glazing bars (detail): a mullion, and a transom at the springing. */
  function bars(F: Face, s: number, w: number, h0: number, hs: number, d: number, mull = true) {
    const b = 0.08
    if (mull) fbox(trim, F, s - b / 2, s + b / 2, h0, hs + w * 0.42, d, d + 0.05, 'kb')
    if (w > 1.2) fbox(trim, F, s - w / 2, s + w / 2, hs - b / 2, hs + b / 2, d, d + 0.05, 'klr')
  }
  type Open = { shape: XY[]; depth: number; back: Part | null; draw?: (Fb: Face) => XY[][] | void; flat?: boolean }
  /** A wall face from the outline with recessed openings: reveals and a back panel (or a callback that draws the back). */
  function facade(part: Part, F: Face, outer: XY[], opens: Open[]) {
    const flat = opens.filter((o) => o.flat && !detail && o.back)
    opens = opens.filter((o) => !(o.flat && !detail && o.back))
    holed(part, F, outer, opens.map((o) => o.shape))
    for (const o of flat) fpoly(o.back as Part, F, o.shape, 0.06)
    for (const o of opens) {
      reveal(part, F, o.shape, -o.depth, 0)
      if (o.back) fpoly(o.back, F, o.shape, -o.depth)
      const holes = o.draw ? o.draw(shift(F, -o.depth)) : undefined
      // a recess: its back is wall with the windows cut in (detail), or one window panel (low)
      if (!o.back && holes) {
        if (detail) holed(wall, shift(F, -o.depth), o.shape, holes)
        else { fpoly(wall, shift(F, -o.depth), o.shape, 0); for (const h of holes) fpoly(win, shift(F, -o.depth), h, 0.06) }
      }
    }
  }
  /** A pair of round-headed windows in an arched recess (the arched recess's back face Fb), with a roundel in its head. */
  function pairInRecess(Fb: Face, s: number, ww: number, gap: number, h0: number, hs: number, rnd: number | null, rr = 0.3): XY[][] {
    const shapes = [-1, 1].map((g) => archShape(s + g * (ww + gap) / 2, ww, h0, hs, detail ? 6 : ARC))
    if (detail) {
      // the two windows cut 0.14 into the recess back (the caller draws that back with these holes)
      for (const [i, sh] of shapes.entries()) {
        reveal(wall, Fb, sh, -0.14, 0)
        fpoly(win, Fb, sh, -0.14)
        bars(Fb, s + (i ? 1 : -1) * (ww + gap) / 2, ww, h0, hs, -0.14)
      }
      // the colonnette between them with its capital
      fbox(trim, Fb, s - 0.11, s + 0.11, h0, hs - 0.25, 0.02, 0.24, 'kbt')
      fbox(trim, Fb, s - 0.2, s + 0.2, hs - 0.25, hs + 0.02, 0, 0.3, 'k')
      fbox(trim, Fb, s - (ww + gap / 2 + 0.1), s + ww + gap / 2 + 0.1, h0 - 0.16, h0, 0, 0.18, 'k') // sill
      if (rnd !== null) disc(win, Fb, s, rnd, rr, 0.06, 10)
    }
    return shapes
  }
  /** A merlon row along a face from s0 to s1 (the band from z0 to slot, merlons to top), t thick into the face. */
  function crenel(part: Part, F: Face, s0: number, s1: number, z0: number, slot: number, top: number, t = 0.45, bold = false) {
    if (s1 - s0 < 0.3) return
    if (!detail && !bold) { fbox(part, F, s0, s1, z0, (slot + top) / 2, -t, 0, 'b'); return }
    fbox(part, F, s0, s1, z0, slot, -t, 0, 'b')
    const n = Math.max(1, Math.round((s1 - s0 + MG) / MP)), p = (s1 - s0 + MG) / n
    for (let i = 0; i < n; i++) {
      const a = s0 + i * p, b = a + p - MG
      fbox(part, F, a, b, slot, top, -t, 0, 'b')
    }
  }
  /** The corbel frieze (consoles in detail, a band in low) and the cornice slab along a face. */
  function frieze(F: Face, s0: number, s1: number, f0: number, f1: number, cn: number, out = 0.42, x0 = 0, x1 = 0) {
    if (detail) {
      fbox(trim, F, s0 - x0, s1 + x1, f0 - 0.14, f0, 0, 0.1, 'k')
      const n = Math.max(1, Math.round((s1 - s0) / 1.8))
      for (let i = 0; i < n; i++) {
        const c = s0 + ((i + 0.5) * (s1 - s0)) / n
        fbox(trim, F, c - 0.13, c + 0.13, f0, f1, 0, out - 0.12, 'k')
      }
      // the small arches between the corbels: a thin band with the arch soffits as a strip
      fbox(trim, F, s0 - x0, s1 + x1, f1 - 0.16, f1, 0, out - 0.14, 'k')
      fbox(trim, F, s0 - x0 - (x0 ? 0.1 : 0), s1 + x1 + (x1 ? 0.1 : 0), f1, cn, 0, out, 'k')
    } else fbox(trim, F, s0 - x0, s1 + x1, f0 + 0.15, cn, 0, out * 0.8, 'k')
  }
  /** A corner turret: octagonal shaft, a corbelled collar and a crenellated drum. */
  function turret(cx: number, cy: number, r: number, z0: number, zc: number, top: number, corbelFrom?: number, rings = true) {
    const n = detail ? 8 : 6, R = r * 1.38, zd = zc + 0.7, slot = detail ? top - 0.62 : top
    const prof: [number, number][] = []
    if (corbelFrom !== undefined) prof.push([0.05, corbelFrom], [r, z0])
    else prof.push([r, z0])
    prof.push([r, zc], [R, zd], [R, slot])
    lathe(wall, cx, cy, prof, n, { ph: Math.PI / 8 })
    if (detail) {
      // rings on the shaft, the collar's consoles
      if (rings) for (let z = zc - 3.2; z > z0 + 1.5; z -= 6.4) lathe(trim, cx, cy, [[r + 0.08, z - 0.12], [r + 0.08, z + 0.12]], n, { ph: Math.PI / 8, bottom: true })
      lathe(trim, cx, cy, [[R + 0.06, zd - 0.12], [R + 0.06, zd + 0.06]], n, { ph: Math.PI / 8, bottom: true })
    }
    // merlons round the drum
    const m = detail ? 8 : 0
    for (let i = 0; i < m; i++) {
      const a = (2 * Math.PI * (i + 0.25)) / m, w = ((2 * Math.PI * R) / m) * 0.58
      obox(wall, [cx + (R - 0.32) * Math.cos(a), cy + (R - 0.32) * Math.sin(a)], [cx + R * 0.985 * Math.cos(a), cy + R * 0.985 * Math.sin(a)], w, slot - 0.01, top, 'b')
    }
  }
  /** A gable roof over a rectangle, ridge along x (alongX) or y; eaves z0 (low side) and z1 (high side), ridge zr at fraction f. */
  function gable(x0: number, x1: number, y0: number, y1: number, alongX: boolean, zA: number, zr: number, zB: number, f = 0.5) {
    if (alongX) {
      const yr = y0 + (y1 - y0) * f
      poly(roof, [[x0, y0, zA], [x1, y0, zA], [x1, yr, zr], [x0, yr, zr]], [0, -1, 2])
      poly(roof, [[x0, yr, zr], [x1, yr, zr], [x1, y1, zB], [x0, y1, zB]], [0, 1, 2])
      for (const [x, n] of [[x0, -1], [x1, 1]] as [number, number][]) poly(wall, [[x, y0, Math.min(zA, zB) - 0.6], [x, y1, Math.min(zA, zB) - 0.6], [x, y1, zB], [x, yr, zr], [x, y0, zA]], [n, 0, 0])
    } else {
      const xr = x0 + (x1 - x0) * f
      poly(roof, [[x0, y0, zA], [xr, y0, zr], [xr, y1, zr], [x0, y1, zA]], [-1, 0, 2])
      poly(roof, [[xr, y0, zr], [x1, y0, zB], [x1, y1, zB], [xr, y1, zr]], [1, 0, 2])
      for (const [y, n] of [[y0, -1], [y1, 1]] as [number, number][]) poly(wall, [[x0, y, Math.min(zA, zB) - 0.6], [x1, y, Math.min(zA, zB) - 0.6], [x1, y, zB], [xr, y, zr], [x0, y, zA]], [0, n, 0])
    }
  }
  const G = (F: Face, s: number) => { const p = F.P(s, 0); return T(p[0], p[1]) }

  // ----- the bays ---------------------------------------------------------------
  /**
   * A wing facade from a to b with n bays: a large round-headed ground-floor window
   * (where the street allows), the string course, the arched recess with two windows
   * and a roundel in its head, roundels between the bays, frieze, cornice and merlons.
   */
  function wingFacade(a: XY, b: XY, n: number, opts: { lower?: boolean; crenel?: boolean; endPad?: number } = {}) {
    const F = face(a, b), L = F.L, pitch = L / n, pad = opts.endPad ?? 0
    const opens: Open[] = []
    // proportions from the photos: the lower windows tall round arches up to the string course,
    // the upper pair large round-arched windows filling most of a 4.6 m arched recess
    const RW = 4.6, R0 = 7.0, RS = 12.0, PW = 1.55, PG = 0.5, P0 = 7.2, PS = 11.9, RND = 13.5, LW = 2.4, LS = 4.9
    const lowerAt = (s: number) => { const sill = Math.max(1.0, Math.max(G(F, s), 0) + 0.35); return opts.lower !== false && LS - sill > 0.8 ? sill : null }
    for (let k = 0; k < n; k++) {
      const s = pitch * (k + 0.5), sill = lowerAt(s)
      if (sill !== null) opens.push({ flat: true, shape: archShape(s, LW, sill, LS), depth: 0.3, back: win, draw: detail ? (Fb) => { bars(Fb, s, LW, sill, LS, 0.0); fbox(trim, Fb, s - LW / 2, s + LW / 2, sill + 1.2, sill + 1.28, 0, 0.05, 'k') } : undefined })
      // the upper pair in its arched recess (Low: drawn flat on the wall, its two windows as separate panels)
      if (detail) opens.push({ shape: archShape(s, RW, R0, RS), depth: 0.3, back: null, draw: (Fb) => pairInRecess(Fb, s, PW, PG, P0, PS, RND, 0.3) })
    }
    facade(wall, F, [[0, 0], [L, 0], [L, W.fr0], [0, W.fr0]], opens)
    for (let k = 0; k < n; k++) {
      const s = pitch * (k + 0.5), sill = lowerAt(s)
      if (!detail) for (const g of [-1, 1]) fpoly(win, F, archShape(s + g * (PW + PG) / 2, PW, P0, PS), 0.06)
      // the pale archivolt (Low: its front only, 6 cm proud)
      if (detail) archBand(trim, F, s, RW, RS, 0.26, 0.1, ARC)
      else for (let i = 0; i < 3; i++) {
        const at = (r: number, j: number) => F.P(s + r * Math.cos((Math.PI * j) / 3), RS + r * Math.sin((Math.PI * j) / 3), 0.06)
        poly(trim, [at(RW / 2, i), at(RW / 2 + 0.32, i), at(RW / 2 + 0.32, i + 1), at(RW / 2, i + 1)], F.N)
      }
      if (detail && sill !== null) archBand(trim, F, s, LW, LS, 0.22, 0.08, ARC)
      if (k > 0) {
        // the oculi between the bays
        disc(win, F, pitch * k, 14.7, 0.42, 0.06, detail ? 8 : 6)
        if (detail) K.discRing(trim, F, pitch * k, 14.7, 0.42, 0.57, 0.1, 8)
      }
    }
    fbox(trim, F, pad, L - pad, W.str0, W.str1, 0, 0.16, 'k') // the string course
    if (detail) fbox(trim, F, pad, L - pad, 0, 0.55, 0, 0.08, 'kt')
    frieze(F, pad, L - pad, W.fr0, W.fr1, W.cn)
    if (opts.crenel !== false) crenel(wall, F, pad, L - pad, W.fr0, W.slot, W.top)
    return F
  }

  /** A pavilion face: two ground-floor windows, two small square ones, two tiers of paired windows in a great arched recess. */
  function pavFace(a: XY, b: XY, groups = 1, cut0 = TUR.r, cut1 = TUR.r) {
    const F = face(a, b), L = F.L
    const opens: Open[] = []
    const cs = Array.from({ length: groups }, (_, i) => (L * (i + 0.5)) / groups)
    for (const c of cs) {
      const g = Math.max(G(F, c), 0)
      for (const o of [-1.15, 1.15]) {
        const sill = Math.max(1.3, g + 0.35)
        if (3.6 - sill > 0.8) opens.push({ flat: true, shape: archShape(c + o, 1.5, sill, 3.6), depth: 0.3, back: win, draw: detail ? (Fb) => bars(Fb, c + o, 1.5, sill, 3.6, 0) : undefined })
        if (7.0 > g + 0.3) opens.push({ flat: true, shape: rectShape(c + o, 1.0, 7.0, 8.05), depth: 0.25, back: win })
      }
      opens.push({ shape: archShape(c, 4.1, 8.7, 14.5), depth: 0.32, back: null, draw: (Fb) => {
        const lo = pairInRecess(Fb, c, 1.15, 0.5, 8.95, 11.05, null)
        const hi = pairInRecess(Fb, c, 1.15, 0.5, 12.15, 14.25, 15.5, 0.3)
        fbox(trim, Fb, c - 1.75, c + 1.75, 11.7, 11.9, 0, 0.14, 'k') // the ledge between the tiers
        return [...lo, ...hi]
      } })
    }
    facade(wall, F, [[0, 0], [L, 0], [L, P.fr0], [0, P.fr0]], opens)
    for (const c of cs) {
      archBand(trim, F, c, 4.1, 14.5, 0.3, 0.12, detail ? 10 : 6)
      for (const g of [-1, 1]) {
        const sr = c + g * Math.min(L / groups / 2 - 1.5, 3.4)
        if (detail) disc(win, F, sr, 16.4, 0.36, 0.06, 12)
        if (detail) K.discRing(trim, F, sr, 16.4, 0.36, 0.5, 0.1, 8)
      }
    }
    fbox(trim, F, cut0 * 0.7, L - cut1 * 0.7, W.str0, W.str1, 0, 0.16, 'k')
    if (detail) fbox(trim, F, cut0 * 0.7, L - cut1 * 0.7, 0, 0.55, 0, 0.08, 'kt')
    frieze(F, cut0 * 0.7, L - cut1 * 0.7, P.fr0, P.fr1, P.cn)
    crenel(wall, F, cut0 * 0.6, L - cut1 * 0.6, P.fr0, P.slot, P.top) // into the turrets: no slit beside them
    return F
  }
  /** A plain face (stubs, inner sides) from z0 to the top of its frieze, with frieze and merlons on top if `top`. */
  function plainFace(a: XY, b: XY, z0: number, z1: number, hd: typeof P | null, cut0 = 0, cut1 = 0, part = wall) {
    const F = face(a, b)
    if (F.L < 0.05) return F
    fpoly(part, F, [[0, z0], [F.L, z0], [F.L, z1], [0, z1]], 0)
    if (hd) {
      frieze(F, Math.min(cut0 * 0.7, F.L / 2), Math.max(F.L - cut1 * 0.7, F.L / 2), hd.fr0, hd.fr1, hd.cn)
      crenel(wall, F, cut0 * 0.6, F.L - cut1 * 0.6, hd.fr0, hd.slot, hd.top)
    }
    return F
  }
  /** A courtyard face: walls to COURT, two rows of windows (flat panels in low, recessed in detail), a cornice. */
  function courtFace(a: XY, b: XY, rows: [number, number][], pitch = 3.3, z0 = 0) {
    const F = face(a, b), L = F.L
    const n = Math.max(1, Math.round(L / pitch)), p = L / n
    const opens: Open[] = []
    const panes: XY[][] = []
    for (let k = 0; k < n; k++) for (const [h0, h1] of rows) {
      const s = p * (k + 0.5)
      if (h0 < G(F, s) + 0.3) continue
      if (detail) panes.push(archShape(s, 1.15, h0, h1 - 0.575, 6))
      else if (h0 === rows[rows.length - 1][0]) panes.push(rectShape(s, 1.15, h0, h1))
    }
    fpoly(wall, F, [[0, z0], [L, z0], [L, COURT - 0.3], [0, COURT - 0.3]], 0)
    for (const sh of panes) fpoly(win, F, sh, 0.06)
    fbox(trim, F, 0, L, COURT - 0.3, COURT, 0, 0.25, 'k')
    return F
  }

  // ----- the outer fronts ---------------------------------------------------------
  // south: SW pavilion, the wing (6 bays), SE pavilion
  pavFace([X.wp, Y.sp], [-19.9, Y.sp])
  plainFace([-19.9, Y.sp], [-19.9, Y.s], 0, P.fr0, P, TUR.r, 0)
  wingFacade([-19.9, Y.s], [19.5, Y.s], 6)
  plainFace([19.5, Y.s], [19.5, Y.sp], 0, P.fr0, P, 0, TUR.r)
  pavFace([19.5, Y.sp], [X.ep, Y.sp])
  // east, along the Pfaffenteich: SE pavilion, 7 bays, the risalit, 7 bays, NE pavilion
  pavFace([X.ep, Y.sp], [X.ep, Y.seN])
  plainFace([X.ep, Y.seN], [X.e, Y.seN], 0, P.fr0, P, TUR.r, 0)
  wingFacade([X.e, Y.seN], [X.e, Y.rS], 7)
  wingFacade([X.e, Y.rN], [X.e, Y.neS], 7)
  plainFace([X.e, Y.neS], [29.7, Y.neS], 0, P.fr0, P, 0, TUR.r)
  pavFace([29.7, Y.neS], [29.7, Y.n])
  pavFace([29.7, Y.n], [12.0, Y.n], 2)
  // west, on Wismarsche Strasse (the ground floor is below the street there): NW pavilion, 11 bays, SW pavilion
  pavFace([-19.8, Y.nwN], [X.wp, Y.nwN], 1, TUR.r, TUR.r)
  pavFace([X.wp, Y.nwN], [X.wp, Y.wN])
  plainFace([X.wp, Y.wN], [X.w, Y.wN], 0, P.fr0, P, TUR.r, 0)
  wingFacade([X.w, Y.wN], [X.w, Y.swN], 11, { lower: false })
  plainFace([X.w, Y.swN], [X.wp, Y.swN], 0, P.fr0, P, 0, TUR.r)
  pavFace([X.wp, Y.swN], [X.wp, Y.sp])

  // the pavilions' inner faces above the wing roofs, their flat roofs, and turrets
  const pav = (x0: number, x1: number, y0: number, y1: number, inner: [XY, XY][], turrets: XY[]) => {
    for (const [a, b] of inner) plainFace(a, b, 13.7, P.fr0, P)
    cap(roof, rect(x0 + 0.45, x1 - 0.45, y0 + 0.45, y1 - 0.45), [], P.roof)
    for (const [x, y] of turrets) turret(x, y, TUR.r, 0, TUR.col, TUR.top, undefined, x !== 12.0)
  }
  pav(X.wp, -19.9, Y.sp, Y.swN, [[[-19.9, Y.s], [-19.9, Y.swN]], [[-19.9, Y.swN], [X.w, Y.swN]]], [[X.wp, Y.sp], [-19.9, Y.sp], [X.wp, Y.swN]])
  pav(19.5, X.ep, Y.sp, Y.seN, [[[X.e, Y.seN], [19.5, Y.seN]], [[19.5, Y.seN], [19.5, Y.s]]], [[19.5, Y.sp], [X.ep, Y.sp], [X.ep, Y.seN]])
  pav(X.wp, -19.8, Y.wN, Y.nwN, [[[X.w, Y.wN], [-19.8, Y.wN]], [[-19.8, Y.wN], [-19.8, 23.6]]], [[X.wp, Y.wN], [X.wp, Y.nwN], [-19.8, Y.nwN]])
  pav(12.0, 29.7, Y.neS, Y.n, [[[12.0, Y.n], [12.0, Y.neS]], [[12.0, Y.neS], [X.e, Y.neS]]], [[29.7, Y.neS], [29.7, Y.n], [12.0, Y.n]])

  // ----- the central risalit on the east front ---------------------------------------
  {
    const F = face([X.rf, Y.rS], [X.rf, Y.rN]) // s from the south end
    const sT0 = TOWER.y0 - Y.rS, sT1 = TOWER.y1 - Y.rS, L = F.L
    for (const [s0, s1, door] of [[0, sT0, true], [sT1, L, false]] as [number, number, boolean][]) {
      const c = (s0 + s1) / 2, g = Math.max(G(F, c), 0)
      const opens: Open[] = [
        door
          ? { shape: archShape(c - s0, 2.4, g + 0.3, 3.7), depth: 0.4, back: dark }
          : { shape: archShape(c - s0, 2.4, 1.3, 3.7), depth: 0.3, back: win, draw: detail ? (Fb) => bars(Fb, c - s0, 2.4, 1.3, 3.7, 0) : undefined },
        { shape: archShape(c - s0, 1.25, 7.3, 12.9), depth: 0.3, back: win, draw: detail ? (Fb) => bars(Fb, c - s0, 1.25, 7.3, 12.9, 0) : undefined },
      ]
      const slits = detail ? [-0.85, -0.3, 0.3, 0.85] : [-0.55, 0.55]
      for (const o of slits) opens.push({ flat: true, shape: rectShape(c - s0 + o, detail ? 0.22 : 0.3, 14.0, 15.9), depth: 0.2, back: win })
      const Fs = face([X.rf, Y.rS + s0], [X.rf, Y.rS + s1])
      facade(wall, Fs, [[0, 0], [s1 - s0, 0], [s1 - s0, P.fr0], [0, P.fr0]], opens)
      archBand(trim, Fs, c - s0, 2.4, 3.7, 0.25, 0.1, ARC)
      archBand(trim, Fs, c - s0, 1.25, 12.9, 0.2, 0.1, ARC)
      fbox(trim, Fs, door ? TUR.r * 0.7 : 0, s1 - s0 - (door ? 0 : TUR.r * 0.7), W.str0, W.str1, 0, 0.16, 'k')
      frieze(Fs, door ? TUR.r * 0.7 : 0, s1 - s0 - (door ? 0 : TUR.r * 0.7), P.fr0, P.fr1, P.cn)
      crenel(wall, Fs, door ? TUR.r * 0.6 : 0, s1 - s0 - (door ? 0 : TUR.r * 0.6), P.fr0, P.slot, P.top)
    }
    // the risalit's short sides and its back above the wing roofs
    plainFace([X.e, Y.rS], [X.rf, Y.rS], 0, P.fr0, P, 0, TUR.r)
    plainFace([X.rf, Y.rN], [X.e, Y.rN], 0, P.fr0, P, TUR.r, 0)
    plainFace([15.0, Y.rS], [X.e, Y.rS], 13.0, P.fr0, null)
    plainFace([X.e, Y.rN], [15.0, Y.rN], 13.0, P.fr0, null)
    plainFace([15.0, Y.rN], [15.0, Y.rS], 13.0, P.fr0, null)
    // (the west parapet runs the full length; the south and north ones butt against it and run on into the short sides' parapets)
    for (const [a, b, i0, i1] of [[[15.0, Y.rS], [X.e, Y.rS], 0.45, 0], [[X.e, Y.rN], [15.0, Y.rN], 0, 0.45], [[15.0, Y.rN], [15.0, Y.rS], 0, 0]] as [XY, XY, number, number][]) {
      const Fp = face(a, b)
      fbox(trim, Fp, 0, Fp.L, P.fr0, P.cn, 0, 0.3, 'k')
      crenel(wall, Fp, i0, Fp.L - i1, P.fr0, P.slot, P.top)
    }
    cap(roof, rect(15.45, X.rf - 0.45, Y.rS + 0.45, Y.rN - 0.45), [], P.roof)
    turret(X.rf, Y.rS, TUR.r, 0, TUR.col, TUR.top)
    turret(X.rf, Y.rN, TUR.r, 0, TUR.col, TUR.top)
  }

  // ----- the tower ---------------------------------------------------------------------
  {
    const { x0, x1, y0, y1 } = TOWER
    // its front, from the ground (behind the porch) to the frieze
    const F = face([x1, y0], [x1, y1]), L = F.L, c = L / 2
    const opens: Open[] = [
      { shape: archShape(c, 4.3, 7.3, 13.6), depth: 0.34, back: null, draw: (Fb) => pairInRecess(Fb, c, 1.15, 0.55, 7.6, 13.0, 14.75, 0.38) },
      { shape: archShape(c, 3.1, 20.9, 24.1), depth: 0.3, back: null, draw: (Fb) => pairInRecess(Fb, c, 1.0, 0.45, 21.1, 23.7, null) },
    ]
    for (const g of [-1, 1]) opens.push({ shape: archShape(c + g * 1.75, 1.3, 0.65, 3.3), depth: 0.3, back: dark }) // the doors behind the porch
    opens.push({ shape: archShape(c, 1.5, 0.65, 3.5), depth: 0.3, back: dark })
    facade(wall, F, [[0, 0], [L, 0], [L, TW.fr0], [0, TW.fr0]], opens)
    archBand(trim, F, c, 4.3, 13.6, 0.32, 0.12, detail ? 10 : 6)
    archBand(trim, F, c, 3.1, 24.1, 0.25, 0.1, ARC)
    for (const g of [-1, 1]) {
      disc(win, F, c + g * 3.75, 15.0, 0.42, 0.06, detail ? 12 : 8)
      if (detail) K.discRing(trim, F, c + g * 3.75, 15.0, 0.42, 0.56, 0.1, 12)
    }
    // the returns where the tower front stands proud of the risalit
    plainFace([X.rf, y0], [x1, y0], 0, P.fr0, null)
    plainFace([x1, y1], [X.rf, y1], 0, P.fr0, null)
    // the other three faces above the risalit roof
    const Fs = face([x0, y0], [x1, y0]), Fn = face([x1, y1], [x0, y1]), Fw = face([x0, y1], [x0, y0])
    for (const Fx of [Fs, Fn]) facade(wall, Fx, [[0, P.roof], [Fx.L, P.roof], [Fx.L, TW.fr0], [0, TW.fr0]], [
      { shape: archShape(Fx.L / 2, 1.3, 20.9, 24.2), depth: 0.3, back: win, draw: detail ? (Fb) => bars(Fb, Fx.L / 2, 1.3, 20.9, 24.2, 0) : undefined },
    ])
    for (const Fx of [Fs, Fn]) archBand(trim, Fx, Fx.L / 2, 1.3, 24.2, 0.22, 0.1, ARC)
    facade(wall, Fw, [[0, P.roof], [Fw.L, P.roof], [Fw.L, TW.fr0], [0, TW.fr0]], [
      { shape: archShape(Fw.L / 2, 3.1, 20.9, 24.1), depth: 0.3, back: null, draw: (Fb) => pairInRecess(Fb, Fw.L / 2, 1.0, 0.45, 21.1, 23.7, null) },
    ])
    archBand(trim, Fw, Fw.L / 2, 3.1, 24.1, 0.25, 0.1, ARC)
    for (const Fx of [F, Fs, Fn, Fw]) {
      fbox(trim, Fx, 0.55, Fx.L - 0.55, TW.str0, TW.str1, 0, 0.18, 'k')
      frieze(Fx, 0.55, Fx.L - 0.55, TW.fr0, TW.fr1, TW.cn)
      crenel(wall, Fx, TT.r * 0.6, Fx.L - TT.r * 0.6, TW.fr0, TW.slot, TW.top, 0.45, true)
    }
    fbox(trim, F, 0.55, L - 0.55, 6.6, 6.9, 0, 0.16, 'k')
    cap(roof, rect(x0 + 0.45, x1 - 0.45, y0 + 0.45, y1 - 0.45), [], TW.fr1)
    for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as XY[]) turret(x, y, TT.r, TT.z0, TT.col, TT.top, TT.z0 - 1.0)
  }

  // ----- the porch --------------------------------------------------------------------
  {
    const { x0, x1, y0, y1, top } = PORCH, t = 0.6, sp = 3.75, aw = 2.4
    const Ff = face([x1, y0], [x1, y1]), L = Ff.L
    const arches = [2.2, 5.1, 8.0].map((s) => archShape(s, aw, 0, sp))
    fpoly(wall, Ff, notched(L, top, [2.2, 5.1, 8.0], aw, sp), 0)
    for (const a of arches) reveal(wall, Ff, a, -t, 0, 0)
    const Fi = face([x1 - t, y1], [x1 - t, y0])
    fpoly(wall, Fi, notched(L, 5.3, [L - 8.0, L - 5.1, L - 2.2], aw, sp), 0)
    // the sides: one arch each
    for (const [a, b, ia, ib] of [[[x0, y0], [x1, y0], [x1 - t, y0 + t], [x0, y0 + t]], [[x1, y1], [x0, y1], [x0, y1 - t], [x1 - t, y1 - t]]] as [XY, XY, XY, XY][]) {
      const Fx = face(a, b), c = Fx.L / 2 - 0.1, arch = archShape(c, 1.9, 0, 3.4)
      fpoly(wall, Fx, notched(Fx.L, top, [c], 1.9, 3.4), 0)
      reveal(wall, Fx, arch, -t, 0, 0)
      const Fx2 = face(ia, ib), L2 = Fx2.L
      fpoly(wall, Fx2, notched(L2, 5.3, [a[0] === x0 ? L2 - c : Fx.L - c], 1.9, 3.4), 0)
    }
    cap(wall, rect(x0, x1 - t, y0 + t, y1 - t), [], 5.3, false) // the ceiling
    cap(roof, rect(x0, x1, y0, y1), [], top)
    const Fs = face([x0, y0], [x1, y0]), Fn = face([x1, y1], [x0, y1])
    for (const Fx of [Ff, Fs, Fn]) fbox(trim, Fx, 0, Fx.L, top - 0.45, top, 0, 0.2, 'k')
    // the impost band, on the piers only (it stops at the arches)
    for (const [Fx, cs, w] of [[Ff, [2.2, 5.1, 8.0], aw], [Fs, [Fs.L / 2 - 0.1], 1.9], [Fn, [Fn.L / 2 - 0.1], 1.9]] as [Face, number[], number][]) {
      let s0 = 0
      for (const c of [...cs, Fx.L + w / 2]) { const s1 = Math.min(c - w / 2, Fx.L); if (s1 - s0 > 0.05) fbox(trim, Fx, s0, s1, sp - 0.2, sp, 0, 0.08, 'k'); s0 = c + w / 2 }
    }
    if (detail) {
      // the porch's columns: round shafts with block capitals in front of the piers between the arches
      for (const s of [3.65, 6.55]) {
        const p = Ff.P(s, 0, 0.18)
        cyl(trim, p[0], p[1], 0.24, 0.22, 0, sp - 0.45, 10)
        fbox(trim, Ff, s - 0.36, s + 0.36, sp - 0.45, sp - 0.05, 0, 0.44)
        fbox(trim, Ff, s - 0.36, s + 0.36, 0, 0.3, 0, 0.44)
      }
      for (const s of [2.2, 5.1, 8.0]) archBand(trim, Ff, s, aw, sp, 0.2, 0.08, ARC)
      // three steps up into it
      for (let i = 0; i < 3; i++) fbox(trim, Ff, 0.2, L - 0.2, 0, 0.12 + i * 0.16, 0, 0.9 - i * 0.3, 'kb')
    }
  }

  // ----- the courtyards and the inner faces ------------------------------------------
  const ROWS: [number, number][] = [[1.6, 4.6], [7.6, 11.3]]
  // the big courtyard (clockwise, faces look in)
  courtFace([X.ce, -33.9], [X.cw, -33.9], ROWS)
  courtFace([X.cw, -33.9], [X.cw, -4.1], ROWS)
  courtFace([X.cw, -4.1], [X.ce, -4.1], ROWS)
  courtFace([X.ce, -4.1], [X.ce, -33.9], ROWS)
  // the light well: a glazed roof at the eaves
  cap(dark, rect(X.cw, X.ce, -52.7, -46.9), [], COURT)
  // the north courtyard (open to the west by the gap between the NW pavilion and the old hospital)
  courtFace([14.8, Y.neS], [14.8, 23.6], ROWS)
  courtFace([14.8, 23.6], [-19.8, 23.6], ROWS)
  courtFace([12.0, Y.neS], [14.8, Y.neS], ROWS)
  plainFace([-19.8, 23.6], [-19.8, Y.nwN], 0, P.fr0, P, 0, TUR.r)
  // the hall in the north block: a low glazed roof between taller walls
  {
    const r: XY[] = [[9.5, 6.0], [-17.0, 6.0], [-17.0, 12.0], [9.5, 12.0]]
    for (let i = 0; i < 4; i++) plainFace(r[i], r[(i + 1) % 4], 10.0, EAVE_O + 0.05, null)
    cap(dark, rect(-17.0, 9.5, 6.0, 12.0), [], 10.0)
    // flat roofs either side of the hall, level with the eaves
    cap(roof, rect(X.w + 0.45, -17.0, 6.0, 12.0), [], EAVE_O)
    cap(roof, rect(9.5, 15.0, 6.0, 12.0), [], EAVE_O)
  }

  // ----- the roofs: low-pitched zinc over the wings, extended under their neighbours ---
  gable(-19.9, 19.5, Y.s + 0.45, -52.7, true, EAVE_O, RIDGE, COURT, 0.45)
  gable(-17.3, 16.8, -46.9, -33.9, true, COURT, 16.3, COURT)
  gable(X.w + 0.45, X.cw, Y.s + 0.45, 1.0, false, EAVE_O, RIDGE, COURT, 0.5)
  gable(X.ce, X.e - 0.45, Y.s + 0.45, 1.0, false, COURT, RIDGE, EAVE_O, 0.5)
  gable(X.w + 0.45, 15.0, -4.1, 6.0, true, COURT, RIDGE - 0.1, EAVE_O, 0.5)
  gable(X.w + 0.45, 20.75, 12.0, 23.6, true, EAVE_O, RIDGE - 0.1, COURT, 0.5)
  gable(X.nce, X.e - 0.45, 13.0, Y.neS, false, COURT, RIDGE, EAVE_O, 0.5)

  // ----- the old hospital and annex (white, north and north-west) ---------------------
  {
    const rows = [3.2, 6.8, 10.4, 13.6], wh = 1.9
    const annexFace = (a: XY, b: XY, pitch = 3.4) => {
      const F = face(a, b), L = F.L, n = Math.max(1, Math.round(L / pitch)), p = L / n
      fpoly(cream, F, [[0, 0], [L, 0], [L, ANNEX.wall], [0, ANNEX.wall]], 0)
      for (let k = 0; k < n; k++) {
        const s = p * (k + 0.5), g = G(F, s)
        for (const h of rows) if (h > g + 0.3) {
          if (detail) K.pane(win, F, s, 1.2, h, h + wh, 0.06)
          else if (h === rows[0] || h === rows[2] || (h === rows[1] && rows[0] <= g + 0.3)) K.pane(win, F, s, 1.2, h, Math.min(h + wh + 3.6, 15.5), 0.06)
        }
      }
      fbox(cream, F, 0, L, ANNEX.wall - 0.35, ANNEX.wall, 0, 0.25, 'k')
      return F
    }
    // west block (the 1828 military hospital on Wismarsche Strasse)
    annexFace([-30.1, 67.5], [-30.1, 29.2], 3.5)
    annexFace([-30.1, 29.2], [-16.9, 29.2], 3.3)
    annexFace([-16.9, 29.2], [-16.9, 56.2], 3.4)
    annexFace([-16.9, 56.2], [-14.9, 58.4], 3.0)
    annexFace([-14.9, 58.4], [12.0, 58.4], 3.4)
    { const Fz = face([12.0, 58.4], [12.0, Y.neS]); fpoly(cream, Fz, [[0, 0], [Fz.L, 0], [Fz.L, ANNEX.wall], [0, ANNEX.wall]], 0) }
    annexFace([12.0, Y.n], [-16.9, 69.0], 3.4)
    annexFace([-16.9, 69.0], [-30.1, 67.5], 3.4)
    K.loftRoof(roof, -30.1, -16.9, 29.2, 67.5, ANNEX.wall, ANNEX.ridgeW - ANNEX.wall, { w: 2.2, e: 2.2, s: 2.2, n: 2.2 }, (t: number) => t, 1)
    cap(roof, [[-16.9, 56.2], [-14.9, 58.4], [-16.9, 58.4]], [], ANNEX.wall) // over the cut corner
    cap(roof, [[-30.1, 67.5], [-18.0, 67.5], [-18.0, 68.875]], [], ANNEX.wall) // over the slanted north end
    cap(roof, [[-16.9, 69.0], [12.0, 69.0], [12.0, Y.n]], [], ANNEX.wall)
    K.loftRoof(roof, -18.0, 12.0, 58.4, 69.0, ANNEX.wall, ANNEX.ridgeN - ANNEX.wall, { w: 2.2, e: 0.0, s: 2.4, n: 2.4 }, (t: number) => t, 1)
    // the glass stair tower in the north courtyard
    cyl(dark, -12.6, 54.4, 2.6, 2.6, 0, 20.0, detail ? 16 : 10)
    lathe(roof, -12.6, 54.4, [[2.75, 20.0], [2.75, 20.4], [0, 20.6]], detail ? 16 : 10, { bottom: true })
  }
  // the round plant tower behind the risalit (dark metal cladding)
  cyl(dark, 15.0, 1.5, 3.0, 3.0, 13.0, 25.6, detail ? 16 : 10)
  lathe(roof, 15.0, 1.5, [[3.1, 25.6], [3.1, 25.9], [0, 26.1]], detail ? 16 : 10, { bottom: true })

  return { wall, trim, roof, win, cream, dark }
}

if (import.meta.main) {
  const RENDER = finish('render-ochre', 0xe98d4c)
  const TRIM = finish('render-mouldings', 0xf3b886)
  const ZINC = finish('zinc', 0xa3adb5)
  const CREAM = finish('render-cream', 0xeee6d8)
  const DARK = { name: 'glass', color: 0x5d6a77, roughness: 0.3 } satisfies MaterialSpec
  for (const detail of [false, true]) {
    const m = buildArsenal(detail)
    writeModel(`models/schwerin-arsenal${detail ? '.detail' : ''}.glb`, 'schwerin-arsenal', [
      { part: m.wall, material: RENDER },
      { part: m.trim, material: TRIM },
      { part: m.roof, material: ZINC },
      { part: m.win, material: PALETTE.window },
      { part: m.cream, material: CREAM },
      { part: m.dark, material: DARK },
    ])
  }
}
