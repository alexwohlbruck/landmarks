/**
 * Flakturm IV / Bunker Feldstraße, Hamburg-St. Pauli (Feldstraße 66): the
 * 1942 flak tower ("G-Turm") on the Heiligengeistfeld, since July 2024 the
 * "Grüner Bunker" with five stepped, planted storeys on its roof, the
 * REVERB hotel and the Bergpfad that winds up its outside. Built as it
 * stands today. Original procedural geometry, CC0-1.0.
 * bun generators/hamburg-bunker-feldstrasse.ts
 * Writes models/hamburg-bunker-feldstrasse.glb (Low) and
 * models/hamburg-bunker-feldstrasse.detail.glb (High).
 *
 * Model frame: x along 119 deg (the face towards the Heiligengeistfeld,
 * with the stair tower), y along 29 deg (the Feldstraße face), z up,
 * metres; catalog bearing 29 from the OSM outline way/264581795 (its edges
 * run at 29/119 deg; the orthophoto grid is 0.78 deg off and was not used
 * for the bearing). Origin = the area centroid of that outline,
 * 9.9700265 E, 53.5564253 N.
 *   -y (faces 209): the sports-pitch face, Bergpfad rising from S to W corner
 *   -x (faces 299): the U Feldstraße face, the Bergpfad's upper run
 *   +y (faces  29): Feldstraße
 *   +x (faces 119): Heiligengeistfeld, the tall stair and lift tower
 *
 * What makes it the Feldstraße bunker, and how each is drawn
 * 1. The massive grey concrete cube with four projecting corner towers and
 *    recessed middle bays, punched with small windows in sparse rows.
 * 2. The cantilevered gallery ring ("Schwalbennester") round the corner
 *    towers at the top of the old body, with projecting gun boxes.
 * 3. The four octagonal corner drums (the old gun turrets) carrying the
 *    two-storey glass rotundas with sage bands.
 * 4. The stepped green pyramid: sage-edged terraces with window bands and
 *    planting strips, rising to the roof garden at 58 m, the first terrace
 *    on sage columns over a recessed colonnade storey.
 * 5. The Bergpfad: steel decks with railings on brackets, zig-zagging up the
 *    -y and -x faces with a platform at the W corner, and the concrete
 *    stair/lift tower with its open steel stair on the +x face.
 *
 * Sources
 * - OSM way/264581795 (outline, building=bunker, height 40.66, source Bing)
 *   and its building:part ways and relation/3555851 (the gallery ring,
 *   29-31 m); building=elevator way/1304018951 and way/1304018952 (the two
 *   lift shafts of the stair tower). All parts were mapped before 2024 and
 *   show the old roof; the extension is not in OSM.
 * - de.wikipedia "Hamburger Flaktürme" (https://de.wikipedia.org/wiki/Hamburger_Flakt%C3%BCrme):
 *   footprint 75 x 75 m, height 38 m, extension by five storeys of about
 *   20 m, opened July 2024.
 * - bunker-stpauli.de (https://www.bunker-stpauli.de/): final height of the
 *   extension "rund 58 Meter", five pyramid-like storeys, Bergpfad 560 m.
 * - Orthophoto: Freie und Hansestadt Hamburg, LGV, "DOP Zeitreihe belaubt"
 *   2024, 20 cm (https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt),
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0). Resampled
 *   into the model frame for the plan of the terraces, roof lawn, pavilion,
 *   rotundas and Bergpfad.
 * - LoD2-DE (LGV, dl-de/by-2-0): the API timed out three times and answered
 *   502 once; no LoD2 height was used.
 * - Photos (Wikimedia Commons), opened and compared:
 *   p49 "HH-St.-Pauli Flak-Bunker von Südwesten, Jun 2025", An-d, CC BY-SA 4.0 (-y face, frontal)
 *     https://commons.wikimedia.org/wiki/File:HH-St.-Pauli_Flak-Bunker_von_S%C3%BCdwesten,_Jun_2025.jpg
 *   p50 "HH-St.-Pauli Flak-Bunker von Westen, Jun 2025", An-d, CC BY-SA 4.0 (-y and -x)
 *     https://commons.wikimedia.org/wiki/File:HH-St.-Pauli_Flak-Bunker_von_Westen,_Jun_2025.jpg
 *   p02 "2024 Hamburger Flaktürme in St. Pauli 01", Tulipasylvestris, CC BY 4.0 (-x face)
 *     https://commons.wikimedia.org/wiki/File:2024_Hamburger_Flakt%C3%BCrme_in_St._Pauli_01.jpg
 *   p52 "Hamburg bunkier Heiligengeistfeld 1", Andrzej Otrębski, CC BY-SA 4.0 (-x face with U Feldstraße)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_bunkier_Heiligengeistfeld_1.jpg
 *   p24 "Flakturm IV Hamburg 2024 September 10", Skgbl, CC0 (+x face, stair tower)
 *     https://commons.wikimedia.org/wiki/File:Flakturm_IV_Hamburg_2024_September_10.jpg
 *   p23 "Flakturm IV Hamburg 2024 September 09", Skgbl, CC0 (+x face from afar)
 *     https://commons.wikimedia.org/wiki/File:Flakturm_IV_Hamburg_2024_September_09.jpg
 *   p43 "Germany hamburg flakturm", Arne Müseler, CC BY-SA 3.0 de (aerial from the S)
 *     https://commons.wikimedia.org/wiki/File:Germany_hamburg_flakturm.jpg
 *   p08 "2024-07-05 Hamburg Bunker from St. Michael's Church", Jaller94, CC0 (from afar)
 *     https://commons.wikimedia.org/wiki/File:2024-07-05_Hamburg_Bunker_from_St._Michael%27s_Church.jpg
 *   p41 "Flakturm IV, Jan 2024 02", Aveaoz, CC BY-SA 4.0 (+y face)
 *     https://commons.wikimedia.org/wiki/File:Flakturm_IV,_Jan_2024_02.jpg
 *   p37 "Flakturm IV, Hamburg-St. Pauli-2025-12-msu-2--8170", Matthias Süßen, CC BY-SA 4.0 (night)
 *     https://commons.wikimedia.org/wiki/File:Flakturm_IV,_Hamburg-St._Pauli-2025-12-msu-2--8170.jpg
 *
 * Measured / published / estimated (heights above the street)
 * - Body: corner towers to +-37 (published 75 m, OSM body part
 *   way/264581825 +-35.4; the orthophoto's gallery edge at about +-42 less
 *   the 4.5 m gallery), corner towers 22.5 m wide and middle bays 29 m wide
 *   recessed to +-32 (OSM outline at the gallery level; p49 and p24 give
 *   30 / 39 / 30 % of the face).
 * - Gallery ring 29.5-33 out to +-41.5 (OSM relation 29-31, outline +-42.5;
 *   p49 scaled by the 75 m face gives 30.4-35).
 * - Old roof 33 to the drums; drums 19.5 m across (OSM turret parts) centred
 *   +-24.5, to 42.5 (p49: 42.3 before foreshortening); rotundas 42.5-50.8
 *   (p49: 51, two storeys).
 * - Terraces: top 58 (published); steps estimated from p49, p02 and p24
 *   (four sage-edged steps over the first terrace slab at 42-43.2), plan of
 *   each step and the roof lawn from the orthophoto on a 5 m grid. The top
 *   is shifted 1.5 m towards -x as the orthophoto shows.
 * - Stair tower: lift shafts from OSM (x 32.6-38.1); the tall shaft 61, the
 *   other 51, the open stair to 56, from p24 (ratios to the gallery top, which also give the rotunda top 51 and the mound 58).
 * - Bergpfad heights from p49 (-y: 15.5 at the S corner rising to 27.5 at
 *   the W corner) and p02/p52 (-x: 22 to 27.5), deck 3.4 m wide; the course
 *   between is simplified.
 * - Windows: rows at 3.5, 8.6, 14.3, 20.0, 25.5 m (p49 and p02, 5.6 m
 *   storeys), three per corner-tower face and five per middle bay.
 * - Colours from the daylight photos pulled to the palette's lightness:
 *   concrete #a9a59c, sage #b7c8a9 (terrace fascias, rotunda bands, columns),
 *   steel #aeb3b5.
 * - Planting: OSM maps no trees or planting on the terraces (one 2014 Bing
 *   tree node only), so terrace floors are `grass` and the planting along
 *   the edges is `foliage` hedge strips, no tree crowns.
 * - Night (p37, p13): the open stair in the stair tower glows gold top to
 *   bottom (floodlight 1 on its steel and shafts), the rotundas and terrace
 *   windows are lit, the concrete faintly.
 * - Ground: the map's terrain rises 8-10 m towards the +x side under and
 *   beside the footprint (it carries the bunker itself). The real ground is
 *   near level: street to gallery underside measures 28.8 m on the +x face
 *   (p24, 13.7 px/m from the 75 m face) and 30.5 m on the -y face (p49,
 *   16.9 px/m), the same within the error of the hidden +x foot. Terrain
 *   wrong for the site; the model stands on a flat base, elevation 0. On
 *   the map the lowest +x windows and the stair tower's foot sink into it,
 *   and `terrain.ts check` flags a 6.4 m steel ledge of the stair tower.
 * - Heights: de.wikipedia's 38 m body and bunker-stpauli.de's 58 m total
 *   (the same site calls the old bunker "knapp 50 Meter", which no photo
 *   supports).
 *
 * Doubts
 * - The +y (Feldstraße) face is only in p41 (January 2024, before the
 *   planting grew in) and the aerials; it is drawn like the others, without
 *   a Bergpfad.
 * - The Bergpfad's course on the -x face and round the corners is
 *   simplified; the wide ground stairs at the S corner are left out.
 * - The red club doors at the -y foot, the antennas, the fair signs and the
 *   murals are left out. Tree crowns on the terraces are not drawn.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Plan and heights =====================================================
const W = 37 // corner towers' outer faces
const R = 32 // recessed middle bays
const T = 14.5 // corner tower inner edge (|t| of the bays' edges)
const TOP = 33 // old roof deck / top of the gallery
const GAL0 = 29.5, GALW = 41.5 // gallery underside, outer edge
const DRUM_C = 24.5, DRUM_R = 9.75, DRUM_TOP = 42.5
const ROT_TOP = 50.8
const OFF = 0.06
const ROWS = [3.5, 8.6, 14.3, 20.0, 25.5]
const WIN_W = 1.3, WIN_H = 1.75
const SX = -1.5 // terraces shifted towards -x
/** Terrace steps: half extents, chamfer, base and top. */
const STEPS: { ex: number; ey: number; c: number; z0: number; z1: number }[] = [
  { ex: 29.5, ey: 28.5, c: 9, z0: 42, z1: 43.2 }, // first terrace slab on columns
  { ex: 27, ey: 25.5, c: 9, z0: 43.2, z1: 47 },
  { ex: 24, ey: 22, c: 8, z0: 47, z1: 50.8 },
  { ex: 19.5, ey: 17, c: 7, z0: 50.8, z1: 54.5 },
  { ex: 15, ey: 13, c: 5, z0: 54.5, z1: 58 },
]
const COLON = { ex: 23.5, ey: 22.5, c: 7 } // recessed colonnade storey 33-42

function build(detail: boolean) {
  const conc = new Part(), sage = new Part(), win = new Part(), steel = new Part(), fol = new Part(), grass = new Part()

  // ----- helpers -------------------------------------------------------------
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
      if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-7) part.tri(a, b, c)
    }
  }
  /** Axis-aligned box; `faces` picks x-, x+, y-, y+, top, bottom. */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, faces = 'xXyYtb') {
    if (faces.includes('x')) poly(part, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (faces.includes('X')) poly(part, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (faces.includes('y')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (faces.includes('Y')) poly(part, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (faces.includes('t')) poly(part, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
    if (faces.includes('b')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  /** A closed hexahedron from its bottom and top quads; faces point away from its centre. */
  function hexa(part: Part, b: V3[], t: V3[]) {
    const all = [...b, ...t]
    const c: V3 = [0, 1, 2].map((k) => all.reduce((s, p) => s + p[k], 0) / 8) as V3
    const face = (q: V3[]) => {
      const m: V3 = [0, 1, 2].map((k) => q.reduce((s, p) => s + p[k], 0) / q.length) as V3
      poly(part, q, [m[0] - c[0], m[1] - c[1], m[2] - c[2]])
    }
    face(b); face(t)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face([b[i], b[j], t[j], t[i]]) }
  }
  /** Chamfered rectangle (octagon), counter-clockwise from above. */
  const oct = (cx: number, cy: number, ex: number, ey: number, c: number): XY[] => [
    [cx + ex, cy - ey + c], [cx + ex, cy + ey - c], [cx + ex - c, cy + ey], [cx - ex + c, cy + ey],
    [cx - ex, cy + ey - c], [cx - ex, cy - ey + c], [cx - ex + c, cy - ey], [cx + ex - c, cy - ey],
  ]
  const grow = (cx: number, cy: number, ex: number, ey: number, c: number, d: number) => oct(cx, cy, ex + d, ey + d, c + d * (2 - Math.SQRT2))
  /** Regular octagon of across-flats 2r. */
  const reg = (cx: number, cy: number, r: number) => oct(cx, cy, r, r, r * (2 - Math.SQRT2))
  /** Prism walls (and caps) over a convex ring. */
  function prism(part: Part, ring: XY[], z0: number, z1: number, top = true, bottom = false) {
    const lo = ring.map(([x, y]) => [x, y, z0] as V3), hi = ring.map(([x, y]) => [x, y, z1] as V3)
    part.loft([lo, hi])
    if (top) part.cap(hi, true)
    if (bottom) part.cap(lo, false)
  }
  /** Flat annulus between two rings with the same corner count, facing up (or down). */
  function annulus(part: Part, outer: XY[], inner: XY[], z: number, up = true) {
    for (let i = 0; i < outer.length; i++) {
      const j = (i + 1) % outer.length
      const q: V3[] = [[outer[i][0], outer[i][1], z], [outer[j][0], outer[j][1], z], [inner[j][0], inner[j][1], z], [inner[i][0], inner[i][1], z]]
      poly(part, q, [0, 0, up ? 1 : -1])
    }
  }
  /** A wall ring between two rings from z0 to z1, top closed. */
  function ringWall(part: Part, outer: XY[], inner: XY[], z0: number, z1: number) {
    prism(part, outer, z0, z1, false)
    const lo = [...inner].reverse().map(([x, y]) => [x, y, z0] as V3), hi = [...inner].reverse().map(([x, y]) => [x, y, z1] as V3)
    part.loft([lo, hi])
    annulus(part, outer, inner, z1)
  }
  /** Panels on each edge of a ring, d out from it, between heights, inset from the edge ends; split at `bay` (0 = one panel). */
  function edgePanels(part: Part, ring: XY[], z0: number, z1: number, inset: number, d = OFF, bay = 0, gap = 0.5, minLen = 2) {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L - 2 * inset < minLen) continue
      const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = uy, ny = -ux
      const P = (s: number, z: number): V3 => [a[0] + ux * s + nx * d, a[1] + uy * s + ny * d, z]
      const n = bay > 0 ? Math.max(1, Math.round((L - 2 * inset) / bay)) : 1
      const w = (L - 2 * inset) / n
      for (let k = 0; k < n; k++) {
        const s0 = inset + k * w + (n > 1 ? gap / 2 : 0), s1 = inset + (k + 1) * w - (n > 1 ? gap / 2 : 0)
        poly(part, [P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1)], [nx, ny, 0])
      }
    }
  }
  /** Points along every edge of a ring, `step` apart, d out from it. */
  function alongRing(ring: XY[], step: number, d: number, inset = 1): { p: XY; n: XY; u: XY }[] {
    const out: { p: XY; n: XY; u: XY }[] = []
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
      const n = Math.max(1, Math.floor((L - 2 * inset) / step))
      for (let k = 0; k <= n; k++) {
        const s = inset + (L - 2 * inset) * (k / n)
        out.push({ p: [a[0] + ux * s + uy * d, a[1] + uy * s - ux * d], n: [uy, -ux], u: [ux, uy] })
      }
    }
    return out
  }

  // ===== 1. Body: cross-shaped plan, corner towers and recessed bays =========
  // Central square +-R and the four corner towers [T, W]^2.
  box(conc, -R, R, -T, T, 0, TOP, 'xX') // middle bays on +-x
  box(conc, -T, T, -R, R, 0, TOP, 'yY') // middle bays on +-y
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x0 = Math.min(sx * T, sx * W), x1 = Math.max(sx * T, sx * W)
    const y0 = Math.min(sy * T, sy * W), y1 = Math.max(sy * T, sy * W)
    // outer faces full height
    box(conc, x0, x1, y0, y1, 0, TOP, sx > 0 ? 'X' : 'x')
    box(conc, x0, x1, y0, y1, 0, TOP, sy > 0 ? 'Y' : 'y')
    // the side faces of the tower that look into the recessed bays (from R to W)
    const ry0 = Math.min(sy * R, sy * W), ry1 = Math.max(sy * R, sy * W)
    const rx0 = Math.min(sx * R, sx * W), rx1 = Math.max(sx * R, sx * W)
    box(conc, sx * T, sx * T, ry0, ry1, 0, TOP, sx > 0 ? 'x' : 'X') // faces the +-y bay
    box(conc, rx0, rx1, sy * T, sy * T, 0, TOP, sy > 0 ? 'y' : 'Y') // faces the +-x bay
    // roof over the corner tower outside the central square
    box(conc, sx > 0 ? R : -W, sx > 0 ? W : -R, y0, y1, TOP, TOP, 't')
    box(conc, x0 + (sx > 0 ? 0 : W - R), x1 - (sx > 0 ? W - R : 0), sy > 0 ? R : -W, sy > 0 ? W : -R, TOP, TOP, 't')
  }
  box(conc, -R, R, -R, R, TOP, TOP, 't')

  // ===== 2. Gallery ring round each corner tower ==============================
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const ax = (a: number, b: number): [number, number] => [Math.min(sx * a, sx * b), Math.max(sx * a, sx * b)]
    const ay = (a: number, b: number): [number, number] => [Math.min(sy * a, sy * b), Math.max(sy * a, sy * b)]
    // along the x-face (outside x = +-W), from y = T to GALW
    {
      const [x0, x1] = ax(W, GALW), [y0, y1] = ay(T, GALW)
      box(conc, x0, x1, y0, y1, GAL0, TOP, (sx > 0 ? 'X' : 'x') + 'yYtb')
    }
    {
      const [x0, x1] = ax(T, W), [y0, y1] = ay(W, GALW)
      box(conc, x0, x1, y0, y1, GAL0, TOP, (sy > 0 ? 'Y' : 'y') + (sx > 0 ? 'x' : 'X') + 'tb')
    }
    // gun boxes ("Schwalbennester") at the middle of each outer face, with a corbel
    const mid = (T + W) / 2
    {
      const [x0, x1] = ax(GALW, GALW + 2.2), [y0, y1] = ay(mid - 2.4, mid + 2.4)
      box(conc, x0, x1, y0, y1, GAL0, TOP + 0.9, 'xXyYtb')
      const [cx0, cx1] = ax(W, GALW + 1.2), [cy0, cy1] = ay(mid - 0.9, mid + 0.9)
      box(conc, cx0, cx1, cy0, cy1, GAL0 - 3.2, GAL0, (sx > 0 ? 'X' : 'x') + 'yYb')
    }
    {
      const [x0, x1] = ax(mid - 2.4, mid + 2.4), [y0, y1] = ay(GALW, GALW + 2.2)
      box(conc, x0, x1, y0, y1, GAL0, TOP + 0.9, 'xXyYtb')
      const [cx0, cx1] = ax(mid - 0.9, mid + 0.9), [cy0, cy1] = ay(W, GALW + 1.2)
      box(conc, cx0, cx1, cy0, cy1, GAL0 - 3.2, GAL0, (sy > 0 ? 'Y' : 'y') + 'xXb')
    }
  }

  // ===== Body windows ===========================================================
  const wins: { side: 'x' | 'X' | 'y' | 'Y'; ts: number[]; plane: number }[] = []
  const towerT = [W - 6.5, W - 11.3, W - 16.2]
  const bayT = [-9, -4.5, 0, 4.5, 9]
  for (const side of ['x', 'X', 'y', 'Y'] as const) {
    const s = side === side.toUpperCase() ? 1 : -1
    wins.push({ side, ts: [...towerT, ...towerT.map((t) => -t)], plane: s * W })
    wins.push({ side, ts: bayT, plane: s * R })
  }
  for (const { side, ts, plane } of wins) {
    const s = plane > 0 ? 1 : -1
    for (const t of ts) for (const z of ROWS) {
      if (side === 'X' && Math.abs(plane) < W && t > -12 && t < 5) continue // behind the stair tower
      const h = z === ROWS[0] ? WIN_H + 0.4 : WIN_H
      const t0 = t - WIN_W / 2, t1 = t + WIN_W / 2, z0 = z - h / 2, z1 = z + h / 2, p = plane + s * OFF
      if (side === 'x' || side === 'X') poly(win, [[p, t0, z0], [p, t1, z0], [p, t1, z1], [p, t0, z1]], [s, 0, 0])
      else poly(win, [[t0, p, z0], [t1, p, z0], [t1, p, z1], [t0, p, z1]], [0, s, 0])
      if (detail) {
        // a concrete reveal frame round each window, proud of the wall
        const f = 0.22, q = plane + s * 0.12
        const fr = (a0: number, a1: number, b0: number, b1: number) => {
          if (side === 'x' || side === 'X') box(conc, Math.min(plane, q), Math.max(plane, q), a0, a1, b0, b1, (s > 0 ? 'X' : 'x') + 'yYtb')
          else box(conc, a0, a1, Math.min(plane, q), Math.max(plane, q), b0, b1, (s > 0 ? 'Y' : 'y') + 'xXtb')
        }
        fr(t0 - f, t1 + f, z0 - f, z0) // sill
        fr(t0 - f, t1 + f, z1, z1 + f) // head
      }
    }
  }

  // ===== 3. Corner drums and rotundas =========================================
  const ROT_R = DRUM_R + 0.5
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const cx = sx * DRUM_C, cy = sy * DRUM_C
    prism(conc, reg(cx, cy, DRUM_R), TOP, DRUM_TOP, false)
    // glazed rotunda, two storeys, with sage bands
    prism(win, reg(cx, cy, ROT_R), DRUM_TOP, ROT_TOP, false)
    const bands: [number, number][] = [[DRUM_TOP, DRUM_TOP + 0.8], [46.3, 47.1], [ROT_TOP - 0.9, ROT_TOP]]
    bands.forEach(([z0, z1], k) => prism(sage, reg(cx, cy, ROT_R + 0.35), z0, z1, k < 2, true))
    grass.cap(reg(cx, cy, ROT_R).map(([x, y]) => [x, y, ROT_TOP] as V3), true)
    // planting on the rotunda roof, a hedge ring inside the parapet
    const pr = reg(cx, cy, ROT_R + 0.35)
    ringWall(sage, pr, reg(cx, cy, ROT_R), ROT_TOP, ROT_TOP + 0.9)
    ringWall(fol, reg(cx, cy, ROT_R - 0.06), reg(cx, cy, ROT_R - 2.6), ROT_TOP, ROT_TOP + 2.2)
    if (detail) {
      // mullions on the glazing: sage fins at each octagon corner and mid-edge
      for (const m of alongRing(reg(cx, cy, ROT_R), 3.9, 0.0, 0.0)) {
        const [px, py] = m.p, [nx, ny] = m.n, [ux, uy] = m.u
        const q = (s: number, d: number, z: number): V3 => [px + ux * s + nx * d, py + uy * s + ny * d, z]
        for (const [z0, z1] of [[DRUM_TOP + 0.8, 46.3], [47.1, ROT_TOP - 0.9]]) {
          hexa(sage, [q(-0.12, 0, z0), q(0.12, 0, z0), q(0.12, 0.2, z0), q(-0.12, 0.2, z0)], [q(-0.12, 0, z1), q(0.12, 0, z1), q(0.12, 0.2, z1), q(-0.12, 0.2, z1)])
        }
      }
    }
  }

  // ===== 4. Stepped terraces ==================================================
  // Recessed colonnade storey on the old roof, and the sage columns in front of it.
  {
    const ring = oct(SX, 0, COLON.ex, COLON.ey, COLON.c)
    prism(win, ring, TOP, STEPS[0].z0, false)
    // the floor slab between its two storeys, proud of the glazing
    prism(conc, grow(SX, 0, COLON.ex, COLON.ey, COLON.c, 0.3), 37.4, 38.1, true, true)
    // columns under the first terrace slab, on the straight faces between the drums
    const s0 = STEPS[0]
    const cols: XY[] = []
    for (const t of [-11, -3.7, 3.7, 11]) {
      cols.push([SX + s0.ex - 1.2, t], [SX - s0.ex + 1.2, t], [SX + t, s0.ey - 1.2], [SX + t, -s0.ey + 1.2])
    }
    for (const [x, y] of cols) box(sage, x - 0.35, x + 0.35, y - 0.35, y + 0.35, TOP, s0.z0, 'xXyY')
  }
  for (let i = 0; i < STEPS.length; i++) {
    const s = STEPS[i], next = STEPS[i + 1]
    const ring = oct(SX, 0, s.ex, s.ey, s.c)
    // the storey: walls, closed underneath where it overhangs
    prism(sage, ring, s.z0, s.z1, false, i === 0)
    // window band on each storey (not on the thin first slab)
    if (i > 0) {
      const z0 = s.z0 + 0.5, z1 = s.z1 - 1.0
      if (detail) edgePanels(win, ring, z0, z1, 0.9, OFF, 2.6, 0.45)
      else edgePanels(win, ring, z0, z1, 0.9)
    }
    // the terrace on its top: planted floor, sage parapet, hedge strip
    const inner = next ? oct(SX, 0, next.ex, next.ey, next.c) : oct(SX, 0, s.ex - 3.5, s.ey - 3.5, s.c - 3.5 * (2 - Math.SQRT2))
    const par = grow(SX, 0, s.ex, s.ey, s.c, 0.35)
    const parIn = grow(SX, 0, s.ex, s.ey, s.c, -0.15)
    // fascia: the parapet band stands 0.35 proud of the wall below and 1.0 over the floor
    ringWall(sage, par, parIn, s.z1 - 0.7, s.z1 + 1.0)
    annulus(sage, par, ring, s.z1 - 0.7, false) // underside of the proud fascia
    annulus(grass, parIn, inner, s.z1)
    // hedge strip just inside the parapet
    // planting fills most of each terrace, as dense shrubs and small trees do (p49, p52)
    const room = next ? Math.min(s.ex - next.ex, s.ey - next.ey, (s.ex + s.ey - s.c - (next.ex + next.ey - next.c)) / Math.SQRT2) - 0.3 : 2.8
    const h0 = grow(SX, 0, s.ex, s.ey, s.c, -0.21), h1 = grow(SX, 0, s.ex, s.ey, s.c, -Math.min(3.4, room))
    ringWall(fol, h0, h1, s.z1, s.z1 + (next ? 2.8 : 2.2))
    // staggered sage planter boxes hung on the fascia of the straight faces (p52, p02)
    if (i > 0) {
      const fr = par
      for (let e = 0; e < 8; e += 2) {
        const p0 = fr[e], p1 = fr[(e + 1) % 8]
        const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), ux = (p1[0] - p0[0]) / L, uy = (p1[1] - p0[1]) / L, nx = uy, ny = -ux
        const at = (i + e / 2) % 2 ? [0.18, 0.62] : [0.38, 0.82]
        for (const f of at) {
          const sc = L * f, w = 3.2, z0 = s.z1 - 0.9, z1 = s.z1 + 1.0
          const P = (t: number, d: number, z: number): V3 => [p0[0] + ux * t + nx * d, p0[1] + uy * t + ny * d, z]
          const bb = [P(sc - w / 2, 0, z0), P(sc + w / 2, 0, z0), P(sc + w / 2, 1.2, z0), P(sc - w / 2, 1.2, z0)]
          hexa(sage, bb, bb.map(([x, y]) => [x, y, z1] as V3))
          const ft = [P(sc - w / 2 + 0.2, 0.2, z1), P(sc + w / 2 - 0.2, 0.2, z1), P(sc + w / 2 - 0.2, 1.0, z1), P(sc - w / 2 + 0.2, 1.0, z1)]
          hexa(fol, ft, ft.map(([x, y]) => [x, y, z1 + 1.3] as V3))
        }
      }
    }
    if (!next) {
      // the roof garden: lawn inside, paths left as grass too; the pavilion on its +x side
      const lawn = oct(SX - 2, 1, s.ex - 7.5, s.ey - 6.5, 3)
      annulus(conc, inner, lawn, s.z1)
      grass.cap(lawn.map(([x, y]) => [x, y, s.z1] as V3), true)
    }
  }
  // Rooftop pavilion (hotel plant room / bar) at the +x side of the roof garden.
  box(conc, 4.5, 9.5, -7, 6, STEPS[4].z1, STEPS[4].z1 + 3.2, 'xXyYt')
  edgePanels(win, [[4.5, -7], [9.5, -7], [9.5, 6], [4.5, 6]], STEPS[4].z1 + 0.5, STEPS[4].z1 + 2.5, 0.8)

  // ===== 5. Stair and lift tower on the +x face ===============================
  const SH0 = -11.2, SH1 = -6.3, SH2 = -0.9, SH3 = 4.0, SXI = R, SXO = 38.1
  box(conc, SXI, SXO, SH0, SH1, 0, 61, 'xXyYt')
  box(conc, SXI, SXO, SH2, SH3, 0, 51, 'xXyYt')
  // the open steel stair between the shafts
  if (detail) {
    // landings and zig-zag flights, posts at the corners
    for (let z = 3.2; z < 56; z += 3.2) {
      box(steel, SXI + 0.4, SXO - 0.2, SH1, SH2, z - 0.2, z, 'xXyYtb')
      const z0 = z, z1 = z + 3.2, mid = (SXI + 0.4 + SXO - 0.2) / 2
      const xa = Math.floor(z / 3.2) % 2 ? SXI + 0.6 : mid, xb = xa + (mid - SXI - 0.8)
      hexa(steel, [[xa, SH1 + 0.6, z0], [xb, SH1 + 0.6, z0], [xb, SH2 - 0.6, z1 - 0.2], [xa, SH2 - 0.6, z1 - 0.2]],
        [[xa, SH1 + 0.6, z0 + 0.3], [xb, SH1 + 0.6, z0 + 0.3], [xb, SH2 - 0.6, z1], [xa, SH2 - 0.6, z1]])
    }
    for (const y of [SH1 + 0.15, SH2 - 0.15]) box(steel, SXO - 0.4, SXO - 0.1, y - 0.15, y + 0.15, 0, 56, 'xXyYt')
  } else {
    box(steel, SXI, SXO - 0.5, SH1, SH2, 0, 56, 'xXYt')
  }
  // the steel stair face reads as stacked flights: horizontal slab edges
  for (let z = 6.4; z < 56; z += 6.4) box(steel, SXO - 0.5, SXO - 0.2, SH1, SH2, z - 0.35, z, 'XYyt' + 'b')

  // ===== 6. The Bergpfad ======================================================
  const DT = 0.45 // deck thickness
  /** A deck segment running along x at y in [ya, yb], from (x0, z0) to (x1, z1). */
  function deckX(x0: number, z0: number, x1: number, z1: number, ya: number, yb: number, rail: number) {
    const b: V3[] = [[x0, ya, z0 - DT], [x1, ya, z1 - DT], [x1, yb, z1 - DT], [x0, yb, z0 - DT]]
    hexa(steel, b, b.map(([x, y, z]) => [x, y, z + DT] as V3))
    railX(x0, z0, x1, z1, rail)
  }
  function deckY(y0: number, z0: number, y1: number, z1: number, xa: number, xb: number, rail: number) {
    const b: V3[] = [[xa, y0, z0 - DT], [xb, y0, z0 - DT], [xb, y1, z1 - DT], [xa, y1, z1 - DT]]
    hexa(steel, b, b.map(([x, y, z]) => [x, y, z + DT] as V3))
    railY(y0, z0, y1, z1, rail)
  }
  function railX(x0: number, z0: number, x1: number, z1: number, y: number) {
    const s = y > 0 ? 1 : -1
    if (detail) {
      const n = Math.max(1, Math.round(Math.abs(x1 - x0) / 1.8))
      for (let k = 0; k <= n; k++) {
        const x = x0 + (x1 - x0) * (k / n), z = z0 + (z1 - z0) * (k / n)
        box(steel, x - 0.06, x + 0.06, y - 0.06 * s - 0.06, y - 0.06 * s + 0.06, z, z + 1.1, 'xXyYt')
      }
      const r: V3[] = [[x0, y - 0.1, z0 + 1.0], [x1, y - 0.1, z1 + 1.0], [x1, y + 0.1, z1 + 1.0], [x0, y + 0.1, z0 + 1.0]]
      hexa(steel, r, r.map(([a, b, c]) => [a, b, c + 0.12] as V3))
    } else {
      const r: V3[] = [[x0, y - 0.05, z0], [x1, y - 0.05, z1], [x1, y + 0.05, z1], [x0, y + 0.05, z0]]
      hexa(steel, r, r.map(([a, b, c]) => [a, b, c + 1.1] as V3))
    }
  }
  function railY(y0: number, z0: number, y1: number, z1: number, x: number) {
    if (detail) {
      const n = Math.max(1, Math.round(Math.abs(y1 - y0) / 1.8))
      for (let k = 0; k <= n; k++) {
        const y = y0 + (y1 - y0) * (k / n), z = z0 + (z1 - z0) * (k / n)
        box(steel, x - 0.06, x + 0.06, y - 0.06, y + 0.06, z, z + 1.1, 'xXyYt')
      }
      const r: V3[] = [[x - 0.1, y0, z0 + 1.0], [x + 0.1, y0, z0 + 1.0], [x + 0.1, y1, z1 + 1.0], [x - 0.1, y1, z1 + 1.0]]
      hexa(steel, r, r.map(([a, b, c]) => [a, b, c + 0.12] as V3))
    } else {
      const r: V3[] = [[x - 0.05, y0, z0], [x + 0.05, y0, z0], [x + 0.05, y1, z1], [x - 0.05, y1, z1]]
      hexa(steel, r, r.map(([a, b, c]) => [a, b, c + 1.1] as V3))
    }
  }
  /** Diagonal steel bracket from the wall at (wx, wy, wz) to the deck underside at (dx, dy, dz). */
  function strut(a: V3, b: V3, w = 0.3) {
    const ux = b[0] - a[0], uy = b[1] - a[1]
    const L = Math.hypot(ux, uy) || 1
    const px = (-uy / L) * w / 2, py = (ux / L) * w / 2
    const q = (p: V3, dz: number): V3[] => [[p[0] - px, p[1] - py, p[2] + dz], [p[0] + px, p[1] + py, p[2] + dz]]
    const [a0, a1] = q(a, 0), [b0, b1] = q(b, 0), [a2, a3] = q(a, w), [b2, b3] = q(b, w)
    hexa(steel, [a0, a1, b1, b0], [a2, a3, b3, b2])
  }
  const DY0 = -W - 4, DY1 = -W // -y face deck, from the wall out
  // -y face: rising from the S corner (+x) to the W corner (-x), p49 and p50.
  const pathS: [number, number][] = [[W + 6, 15.5], [26, 15.5], [16, 20], [-12, 22], [-22, 26.5], [-W, 27.5]]
  for (let i = 0; i < pathS.length - 1; i++) {
    const [x0, z0] = pathS[i], [x1, z1] = pathS[i + 1]
    deckX(x0, z0, x1, z1, DY0, DY1, DY0 + 0.1)
  }
  // platform cantilevered past the W corner, where the path turns onto the -x face (p49, p50)
  deckX(-W, 27.5, -W - 8, 27.5, DY0, -W + 4, DY0 + 0.1)
  railY(DY0, 27.5, -W + 4, 27.5, -W - 8 + 0.1)
  // S corner platform past the +x face, closed by its rail
  railY(DY0, 15.5, DY1, 15.5, W + 6 - 0.1)
  const zAt = (path: [number, number][], x: number) => {
    for (let i = 0; i < path.length - 1; i++) {
      const [x0, z0] = path[i], [x1, z1] = path[i + 1]
      if ((x - x0) * (x - x1) <= 0) return z0 + (z1 - z0) * ((x - x0) / (x1 - x0 || 1))
    }
    return path[path.length - 1][1]
  }
  /** The wall behind a deck at position t along a face: the recessed bay or a corner tower. */
  const wallAt = (t: number) => (Math.abs(t) < T ? R : W)
  /** Clear of the gun boxes' corbels. */
  const clear = (t: number) => Math.abs(Math.abs(t) - (T + W) / 2) > 1.6
  // the big V brackets under the deck (p50), from the wall to the deck's outer edge
  for (let x = -W + 3; x <= W - 1; x += detail ? 4 : 8) {
    if (!clear(x)) continue
    const z = zAt(pathS, x) - DT, w = wallAt(x)
    strut([x, -w, z - 4.5], [x, DY0 + 0.3, z - 0.3])
    if (detail && w === R) strut([x, -w, z - 4.5], [x, DY1 - 0.2, z - 0.3])
  }
  for (const x of detail ? [-W - 2.5, -W - 5, -W - 7.5] : [-W - 4, -W - 7.5]) strut([-W, -W + 2, 27.5 - DT - 3.5], [x, -W + 2, 27.5 - DT - 0.3])

  // -x face: from the W corner platform up across the middle bay onto the gallery top and on
  // to a platform at the N corner (p50, p02, p52)
  const DX0 = -W - 4, DX1 = -W
  const GT = TOP + DT // deck top where it rides on the gallery
  const pathW: [number, number][] = [[-W + 4, 27.5], [8, 31], [T, GT], [W - 3, GT]]
  for (let i = 0; i < pathW.length - 1; i++) {
    const [y0, z0] = pathW[i], [y1, z1] = pathW[i + 1]
    deckY(y0, z0, y1, z1, DX0, DX1, DX0 + 0.1)
  }
  deckY(W - 3, GT, W + 5, GT, DX0 - 3, DX1, DX0 - 3 + 0.1)
  railX(DX0 - 3, GT, DX1, GT, W + 5 - 0.1)
  for (let y = -W + 6; y <= T - 2; y += detail ? 4 : 8) {
    if (!clear(y)) continue
    const z = zAt(pathW, y) - DT, w = wallAt(y)
    strut([-w, y, z - 4.5], [DX0 + 0.3, y, z - 0.3])
    if (detail && w === R) strut([-w, y, z - 4.5], [DX1 + 0.2, y, z - 0.3])
  }
  // +x face: a short ramp up from the S corner platform round to the -y deck
  deckY(-W, 15.5, -11.2, 11, W, W + 3.4, W + 3.3)
  // A ramp up from the old roof onto the first terrace, on the -y and -x faces (central stairs, p49, p02).
  if (detail) {
    const y0 = -31.5, y1 = -28.3
    const b: V3[] = [[-6, y0, TOP], [6, y0, 42 - 0.4], [6, y1, 42 - 0.4], [-6, y1, TOP]]
    hexa(steel, b, b.map(([x, y, z]) => [x, y, z + 0.4] as V3))
  }

  return { conc, sage, win, steel, fol, grass }
}

// ===== Materials ==============================================================
const inStairTower = (p: V3) => p[0] > 31.5 && p[1] > -11.5 && p[1] < 4.3
const concLight = (p: V3, n: V3) => (inStairTower(p) ? 1 : n[2] > 0.6 ? 0.05 : 0.28)
const steelLight = (p: V3) => (inStairTower(p) ? 1 : 0.15)
const sageLight = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[2] > 40 ? 0.55 : 0.3)

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.conc, material: { ...finish('bunker-concrete', 0xa9a59c), floodlight: concLight } as MaterialSpec },
      { part: m.sage, material: { ...finish('bunker-sage', 0xb7c8a9), floodlight: sageLight } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.steel, material: { ...finish('bunker-steel', 0xaeb3b5, 0.6), floodlight: steelLight } as MaterialSpec },
      { part: m.fol, material: { ...finish('foliage-terrace', 0x62804a) } },
      { part: m.grass, material: { ...finish('grass-terrace', 0x8fae5c) } },
    ]
    const name = detail ? 'hamburg-bunker-feldstrasse.detail' : 'hamburg-bunker-feldstrasse'
    const glb = writeGlb('hamburg-bunker-feldstrasse', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
