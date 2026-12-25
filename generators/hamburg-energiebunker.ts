/**
 * Energiebunker Wilhelmsburg, Hamburg-Wilhelmsburg (Neuhöfer Straße 7): the
 * former Flakturm VI (gun tower "G-Turm", 1943), converted 2010-2013 for the
 * IBA Hamburg by HHS Planer + Architekten into an energy centre, with a
 * solar-thermal array on a steel frame over the roof, a louvred photovoltaic
 * wall on the south face and the café and viewing terrace on the old gun
 * gallery. Built as it stands today. Original procedural geometry, CC0-1.0.
 *   bun generators/hamburg-energiebunker.ts
 * Writes models/hamburg-energiebunker.glb (Low) and
 * models/hamburg-energiebunker.detail.glb (High).
 *
 * Model frame: x east, y north, z up, metres, turned to bearing 3.85 (the
 * mean of the four long edges of the OSM outline way/263812524, 3.67-3.97
 * deg; the orthophoto grid, 0.8 deg off true north here, was not used for
 * it). Origin = the area centroid of that outline, 9.9898800 E,
 * 53.5099633 N.
 *
 * What makes it the Energiebunker, and how each is drawn
 * 1. The plain grey concrete block, 47 m square and 28 m to the gallery,
 *    on a slightly proud plinth.
 * 2. The cantilevered gun gallery ring (now the viewing terrace) at 32 m,
 *    57 m across with cut corners, a thick fascia and a sloping soffit
 *    back to the wall.
 * 3. The four round corner towers (open gun pits) to 41.6 m, joined by
 *    straight walls on each face.
 * 4. The solar-thermal array: rows of dark collectors tilted to the south on
 *    a galvanised steel frame over the whole roof, carried on legs that
 *    stand in the four gun pits.
 * 5. The photovoltaic wall on the south face: rows of dark panels as
 *    louvres on five galvanised lattice columns, from 15 m to the roof
 *    array, overhanging the gallery edge.
 * Secondary: the tall glazed slot on the west face, the black steel plates
 * that close old openings near the corners, the small square openings, the
 * louvred steel doors in the plinth, the gallery railing, the biomass flue
 * rising from the north-east pit.
 *
 * Sources
 * - OSM way/263812524 (outline, building=bunker, height 42, the gallery
 *   outline, 57 x 57 m) and its building:part ways: way/263812519 (body,
 *   to 32, +-23.6 m), way/1072953906 and way/263812525 (gallery slab 31-32
 *   and its upstand 32-33), way/263812520-523 (corner towers 32-42, mapped
 *   as circles of r 11.1 at +-14.3; see below), way/263812526 (between the
 *   towers, to 38) and
 *   way/263812515-518 (38-41 on it), way/1072953905 (0-8 over the whole
 *   outline: a plinth; the photos show a plinth only about 0.5 m proud of
 *   the body, see below).
 * - de.wikipedia "Hamburger Flaktürme"
 *   (https://de.wikipedia.org/wiki/Hamburger_Flakt%C3%BCrme): G-tower 57 x
 *   57 m, 41.6 m high; Energiebunker 2010-2013 by HHS Planer + Architekten,
 *   solar-thermal array over the building, photovoltaics on the south side,
 *   café with terrace at 30 m.
 * - Orthophoto: Freie und Hansestadt Hamburg, LGV, "DOP Zeitreihe belaubt"
 *   2024, 20 cm (https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt),
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0): plan of the
 *   roof array (x -23.5..23.1, y -26.4..25.3, 16 rows in four blocks), the
 *   south PV wall (outermost louvre at y -29.7, x -23.3..20.7, columns
 *   about 10 m apart), the flue over the north-east pit, the gallery.
 * - LoD2-DE (LGV, dl-de/by-2-0): the API timed out twice and answered
 *   502 (Bad Gateway) three times; no LoD2 height was used.
 * - Photos (Wikimedia Commons), opened and compared:
 *   p-s  "Energiebunker Wilhelmsburg Südseite.nnw", NordNordWest, CC BY-SA 3.0 de (S and W faces)
 *        https://commons.wikimedia.org/wiki/File:Energiebunker_Wilhelmsburg_S%C3%BCdseite.nnw.jpg
 *   p-n  "Energiebunker Wilhelmsburg Neuhöfer Straße", Pauli-Pirat, CC BY-SA 4.0 (N face, frontal)
 *        https://commons.wikimedia.org/wiki/File:Energiebunker_Wilhelmsburg_Neuh%C3%B6fer_Stra%C3%9Fe.jpg
 *   p-e  "Energiebunker in Hamburg-Wilhelmsburg", Minderbinder, CC BY 4.0 (E and N faces, 2023)
 *        https://commons.wikimedia.org/wiki/File:Energiebunker_in_Hamburg-Wilhelmsburg.jpg
 *   p-w  "Flakbunker Wilhelmsburg-1", Uwe Rohwedder, CC BY-SA 4.0 (W face)
 *        https://commons.wikimedia.org/wiki/File:Flakbunker_Wilhelmsburg-1.jpg
 *   p-nw "Flakbunker Wilhelmsburg-2", Uwe Rohwedder, CC BY-SA 4.0 (N and W faces)
 *        https://commons.wikimedia.org/wiki/File:Flakbunker_Wilhelmsburg-2.jpg
 *   p-no "Energiebunker Wilhelmsburg Nordseite", Pauli-Pirat, CC BY-SA 4.0 (N face from below)
 *        https://commons.wikimedia.org/wiki/File:Energiebunker_Wilhelmsburg_Nordseite.jpg
 *   p-pv "Energiebunker Wilhelmsburg Photovoltaikanlage (1)" and "(2)", Pauli-Pirat, CC BY-SA 4.0
 *        https://commons.wikimedia.org/wiki/File:Energiebunker_Wilhelmsburg_Photovoltaikanlage_(1).jpg
 *        https://commons.wikimedia.org/wiki/File:Energiebunker_Wilhelmsburg_Photovoltaikanlage_(2).jpg
 *   p-g  "Energiebunker Wilhelmsburg Aussichtsplattform (1)", Pauli-Pirat, CC BY-SA 4.0 (gallery)
 *        https://commons.wikimedia.org/wiki/File:Energiebunker_Wilhelmsburg_Aussichtsplattform_(1).jpg
 *   p-pit "Energiebunker-Wilhelmsburg-397-0061" and "-0065", Hinnerk Rümenapf, CC BY-SA 4.0 (gun pits, legs)
 *        https://commons.wikimedia.org/wiki/File:Energiebunker-Wilhelmsburg-397-0061-hinnerk-ruemenapf.jpg
 *        https://commons.wikimedia.org/wiki/File:Energiebunker-Wilhelmsburg-397-0065-hinnerk-ruemenapf.jpg
 *   p-cc0 "Ehemaliger Flakbunker Wilhelmsburg", CC0, 2019 (W face from the WNW)
 *        https://commons.wikimedia.org/wiki/File:Ehemaliger_Flakbunker_Wilhelmsburg.jpg
 *   p-far "Energiebunker (Hamburg-Wilhelmsburg).phb.ajb", Ajepbah, CC BY-SA 3.0 de (from afar, N)
 *        https://commons.wikimedia.org/wiki/File:Energiebunker_(Hamburg-Wilhelmsburg).phb.ajb.jpg
 *
 * Measured / published / estimated (metres above the street)
 * - Plan from OSM: body +-23.6, gallery +-28.5 with 2.1 m cut corners
 *   (matches the published 57 m), the walls between the towers at +-21.4
 *   (way/263812526).
 * - Towers: centres +-14.5, radius 9.1, from the frontal p-n (camera on
 *   the axis: tower width : gap between towers = 252 : 155 px, both at the
 *   towers' own depth, and the towers' outer sides flush with the body
 *   face). OSM's r 11.1 circles would put them 1.8 m past the body and
 *   only 6 m apart, which no photo shows; they seem traced from the
 *   paved walk round the towers on the deck (orthophoto). Pit radius 6.
 * - Tower tops 41.6 (published). Walls between the towers 39.4 (p-n: about
 *   2.2 m under the tower tops; OSM 38 with 41 strips). Gallery deck 32,
 *   upstand to 33 (OSM 31-33; published terrace "30 m"; p-n puts the
 *   upstand top 8.3 m under the tower tops), fascia from 30.6 (2.4 m with
 *   the upstand), soffit meeting the wall at 27.8 (p-n scaled by the 47.2 m
 *   body gives a 2.1 m fascia and 2.8 m drop; drawn a little heavier, as
 *   the lead's review of the photos asked). Overhang 4.9 m from OSM and
 *   the published 57 m, matching the orthophoto.
 * - Plinth 0-6.6, 0.35 m proud (p-s; OSM's 0-8 over the whole gallery
 *   outline is not what the photos show); a taller block 10 m high in the
 *   middle of the south face (p-s).
 * - Roof array: collectors from 43.4 to 45.0 (railing 44.5 in the detail),
 *   on girders 41.9-43.4 (p-n: the collector band's top about 3.5 m over
 *   the tower tops, the truss between; no published height; LoD2 not
 *   reachable). Rows tilted 27 deg to the south (estimated from p-e), 3.1 m
 *   deep on a 3.2 m pitch, closed as sawtooth prisms (dark riser at the
 *   high edge) so they read as one dark field from every side, as in the
 *   photos; the open frame under them is only suggested by the girders.
 *   Extent y -27.3..23.5 from the orthophoto, re-centred on the gallery
 *   outline (the first pass left it 1.9 m too far north).
 *   Pit floors 38 (estimated from p-pit).
 * - PV wall: louvres every 2 m (detail) / 4 m (low) from 15 m to 44 m
 *   (p-s, p-pv1), 2.4 m deep, at y -27.3..-29.7 (orthophoto), passing in
 *   front of the gallery fascia, five lattice columns.
 * - Openings: west glazed slot y -15.1..-10.4, 6.5-21.5 (p-w); black
 *   plates 18.5-22.3 at the N face ends, the E face's north end and the W
 *   face (p-n, p-e, p-w); a row of small openings at 21 m on the N face
 *   (p-n), two per tower at 39 m (p-n).
 * - Colours from the daylight photos pulled to the palette's lightness:
 *   concrete #aeada7 (p-s #afb1af lit, p-e #8b8980 overcast), collectors
 *   #4a5563 on both faces (p-e #2c3946, pulled to the charcoal limit; from
 *   above in the orthophoto they read lighter, reflecting the sky),
 *   galvanised steel #a9b0b4.
 * - Night: the café windows and the west glazing glow (window); the
 *   concrete is not floodlit in any photo found, and the collectors stay
 *   dark.
 * - Ground: the map's terrain rises about 8 m towards the east under the
 *   footprint (it carries the bunker itself); the real ground round it is
 *   level (all photos), so the model stands on a flat base. Elevation 0.
 *
 * Doubts
 * - The roof array's height is estimated from photos taken from the ground.
 * - The east face's ground floor (entrance, murals, painted pipes) is only
 *   in p-e and p-n at an angle; the entrance door is placed from p-e.
 * - The south plinth block's extent is from p-s alone.
 * - The steel frame under the collectors is drawn as girders, not its real
 *   space truss; the legs in the pits as one A-frame each.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Plan and heights ======================================================
const B = 23.6 // body half width
const BC = 0.4 // body corner bevel
const G = 28.5, GC = 2.1 // gallery half width, cut corners
const PL = 23.95, PLH = 6.6 // plinth half width and top
const SOF = 27.8 // soffit meets the wall
const FAS0 = 30.6, DECK = 32, UP = 33, UPW = 0.4 // fascia bottom, deck, upstand top and width
const TC = 14.5, TR = 9.1, TIN = 6.0 // tower centres, outer and pit radius
const TTOP = 41.6, PIT = 38 // tower top, pit floor
const CW = 21.4, CTOP = 39.4 // walls between towers, their top
const AX0 = -23, AX1 = 23, AY0 = -27.3, AY1 = 23.5 // roof array extent
const GIR0 = 41.9, GIR1 = 43.4, ROWS = 16, ROWD = 3.1, ROWRISE = 1.6
const PVY0 = -27.3, PVY1 = -29.7, PVX0 = -23.3, PVX1 = 20.7 // PV wall louvres
const PVCOL = [-22.6, -11.7, -0.8, 10.0, 20.0]
const OFF = 0.06

function build(detail: boolean) {
  const conc = new Part(), steel = new Part(), solar = new Part(), win = new Part(), door = new Part()
  const SEG = detail ? 48 : 28

  // ----- helpers ------------------------------------------------------------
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
    const c = [0, 1, 2].map((k) => all.reduce((s, p) => s + p[k], 0) / 8)
    const face = (q: V3[]) => {
      const m = [0, 1, 2].map((k) => q.reduce((s, p) => s + p[k], 0) / q.length)
      poly(part, q, [m[0] - c[0], m[1] - c[1], m[2] - c[2]])
    }
    face(b); face(t)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face([b[i], b[j], t[j], t[i]]) }
  }
  /** A square bar from a to b, w wide, its sides turned to the axes as far as they can be. */
  function bar(part: Part, a: V3, b: V3, w: number) {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    const L = Math.hypot(d[0], d[1], d[2])
    const u: V3 = [d[0] / L, d[1] / L, d[2] / L]
    const ref: V3 = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
    let p: V3 = [u[1] * ref[2] - u[2] * ref[1], u[2] * ref[0] - u[0] * ref[2], u[0] * ref[1] - u[1] * ref[0]]
    const pl = Math.hypot(p[0], p[1], p[2]); p = [p[0] / pl, p[1] / pl, p[2] / pl]
    const q: V3 = [u[1] * p[2] - u[2] * p[1], u[2] * p[0] - u[0] * p[2], u[0] * p[1] - u[1] * p[0]]
    const h = w / 2
    const ring = (o: V3) => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([s, t]) => [o[0] + p[0] * s + q[0] * t, o[1] + p[1] * s + q[1] * t, o[2] + p[2] * s + q[2] * t] as V3)
    hexa(part, ring(a), ring(b))
  }
  /** Chamfered square (octagon), counter-clockwise from above. */
  const oct = (e: number, c: number): XY[] => [
    [e, -e + c], [e, e - c], [e - c, e], [-e + c, e], [-e, e - c], [-e, -e + c], [-e + c, -e], [e - c, -e],
  ]
  const at = (r: XY[], z: number) => r.map(([x, y]) => [x, y, z] as V3)
  /** Flat ring between two rings with the same corner count. */
  function annulus(part: Part, outer: XY[], inner: XY[], z: number, up = true) {
    for (let i = 0; i < outer.length; i++) {
      const j = (i + 1) % outer.length
      poly(part, [[outer[i][0], outer[i][1], z], [outer[j][0], outer[j][1], z], [inner[j][0], inner[j][1], z], [inner[i][0], inner[i][1], z]], [0, 0, up ? 1 : -1])
    }
  }
  /** Smooth cylinder wall (outward, or facing the axis with `inward`) between angles. */
  function cyl(part: Part, cx: number, cy: number, r: number, z0: number, z1: number, n: number, inward = false, a0 = 0, a1 = 2 * Math.PI) {
    for (let i = 0; i < n; i++) {
      const t0 = a0 + ((a1 - a0) * i) / n, t1 = a0 + ((a1 - a0) * (i + 1)) / n
      const s = inward ? -1 : 1
      const n0: V3 = [Math.cos(t0) * s, Math.sin(t0) * s, 0], n1: V3 = [Math.cos(t1) * s, Math.sin(t1) * s, 0]
      const p = (t: number, z: number): V3 => [cx + r * Math.cos(t), cy + r * Math.sin(t), z]
      part.tri(p(t0, z0), p(t1, z0), p(t1, z1), [0, 0], [0, 0], [0, 0], [n0, n1, n1])
      part.tri(p(t0, z0), p(t1, z1), p(t0, z1), [0, 0], [0, 0], [0, 0], [n0, n1, n0])
    }
  }
  const circle = (cx: number, cy: number, r: number, n: number): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * i) / n), cy + r * Math.sin((2 * Math.PI * i) / n)] as XY)
  /** A flat panel d out from a wall facing `face` (x-, x+, y-, y+), between (s0, z0) and (s1, z1) along it. */
  function wallPanel(part: Part, face: 'x' | 'X' | 'y' | 'Y', plane: number, s0: number, s1: number, z0: number, z1: number, d = OFF) {
    if (face === 'x') poly(part, [[plane - d, s0, z0], [plane - d, s1, z0], [plane - d, s1, z1], [plane - d, s0, z1]], [-1, 0, 0])
    if (face === 'X') poly(part, [[plane + d, s0, z0], [plane + d, s1, z0], [plane + d, s1, z1], [plane + d, s0, z1]], [1, 0, 0])
    if (face === 'y') poly(part, [[s0, plane - d, z0], [s1, plane - d, z0], [s1, plane - d, z1], [s0, plane - d, z1]], [0, -1, 0])
    if (face === 'Y') poly(part, [[s0, plane + d, z0], [s1, plane + d, z0], [s1, plane + d, z1], [s0, plane + d, z1]], [0, 1, 0])
  }
  /** A panel on a tower's outer wall, centred at angle t, w wide. */
  function towerPanel(part: Part, cx: number, cy: number, t: number, w: number, z0: number, z1: number) {
    const r = TR + OFF, h = w / 2 / TR
    const p = (a: number, z: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
    poly(part, [p(t - h, z0), p(t + h, z0), p(t + h, z1), p(t - h, z1)], [Math.cos(t), Math.sin(t), 0])
  }

  /** A collector or louvre: a thin slab on quad b (counter-clockwise from above), dark on every face (seen from the street the backs and the row ends read as one dark field). */
  function slat(b: V3[], t: number) {
    const top = b.map(([x, y, z]) => [x, y, z + t] as V3)
    poly(solar, top, [0, 0, 1])
    poly(solar, b, [0, 0, -1])
    const c = [0, 1].map((k) => b.reduce((s, p) => s + p[k], 0) / 4)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      const m = [(b[i][0] + b[j][0]) / 2 - c[0], (b[i][1] + b[j][1]) / 2 - c[1]]
      poly(solar, [b[i], b[j], top[j], top[i]], [m[0], m[1], 0])
    }
  }

  // ===== 1. Plinth and body =====================================================
  const body = oct(B, BC), plinth = oct(PL, BC + (PL - B) * (2 - Math.SQRT2))
  conc.loft([at(plinth, 0), at(plinth, PLH)])
  annulus(conc, plinth, body, PLH)
  conc.loft([at(body, PLH), at(body, SOF)])
  // the taller block in the middle of the south face (p-s)
  box(conc, -5, 5, -PL - 1, -PL + 0.01, 0, 10, 'xXyt')

  // ===== 2. Gallery ===============================================================
  const gal = oct(G, GC), galIn = oct(G - UPW, GC - UPW * (Math.SQRT2 - 1))
  conc.loft([at(body, SOF), at(gal, FAS0)]) // the sloping soffit
  conc.loft([at(gal, FAS0), at(gal, UP)]) // fascia and upstand
  annulus(conc, gal, galIn, UP)
  conc.loft([at(galIn, DECK).reverse(), at(galIn, UP).reverse()]) // upstand's inner face, facing the deck
  conc.cap(at(galIn, DECK), true)

  // ===== 3. Corner towers and the walls between them ==============================
  const centres: XY[] = [[TC, TC], [-TC, TC], [-TC, -TC], [TC, -TC]]
  for (const [cx, cy] of centres) {
    cyl(conc, cx, cy, TR, DECK, TTOP, SEG)
    annulus(conc, circle(cx, cy, TR, SEG), circle(cx, cy, TIN, SEG), TTOP)
    cyl(conc, cx, cy, TIN, PIT, TTOP, SEG, true)
    conc.cap(at(circle(cx, cy, TIN, SEG), PIT), true)
  }
  // Walls between the towers: straight faces at +-CW, ending on the tower walls.
  const xe = TC - Math.sqrt(TR * TR - (CW - TC) ** 2) // where a wall meets a tower
  wallPanel(conc, 'Y', CW, -xe, xe, DECK, CTOP, 0)
  wallPanel(conc, 'y', -CW, -xe, xe, DECK, CTOP, 0)
  wallPanel(conc, 'X', CW, -xe, xe, DECK, CTOP, 0)
  wallPanel(conc, 'x', -CW, -xe, xe, DECK, CTOP, 0)
  // Their roof: the square +-CW less the four tower discs, fanned from the centre.
  {
    const ring: XY[] = []
    const ta = Math.atan2(CW - TC, xe - TC) // angle of the N wall's east end about the NE tower
    // Walk counter-clockwise round the centre: N wall east end -> NE tower arc -> E wall -> ...
    for (let k = 0; k < 4; k++) {
      const rot = (p: XY): XY => { const a = (k * Math.PI) / 2; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)] }
      // arc about the tower at (TC, TC) from the E wall's north end round to the N wall's east end (the side facing the centre)
      const aE = Math.atan2(xe - TC, CW - TC) // E wall's north end (x = CW, y = xe) about the tower
      const aN = ta // N wall's east end (x = xe, y = CW)
      // going counter-clockwise round the origin from the E wall to the N wall means the tower arc runs from aE down through 225 deg to aN
      const n = Math.max(4, Math.round(SEG / 3))
      const from = aE
      let to = aN
      if (to > from) to -= 2 * Math.PI
      for (let i = 0; i <= n; i++) {
        const a = from + ((to - from) * i) / n
        ring.push(rot([TC + TR * Math.cos(a), TC + TR * Math.sin(a)]))
      }
    }
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      poly(conc, [[0, 0, CTOP], [a[0], a[1], CTOP], [b[0], b[1], CTOP]], [0, 0, 1])
    }
  }

  // ===== 4. Roof array ============================================================
  // Girders N-S over the tower pits and over the walls between, an edge frame round it.
  const girX = [-TC, -4.8, 4.8, TC]
  const GW = detail ? 0.45 : 0.6
  for (const x of girX) box(steel, x - GW / 2, x + GW / 2, PVY0, AY1, GIR0, GIR1)
  box(steel, AX0, AX1, AY1 - GW, AY1, GIR1 - 0.6, GIR1, 'xXyYtb')
  box(steel, AX0, AX1, PVY0, PVY0 + GW, GIR1 - 0.6, GIR1, 'xXyYtb')
  box(steel, AX0, AX0 + GW, PVY0 + GW, AY1 - GW, GIR1 - 0.6, GIR1, 'xXtb')
  box(steel, AX1 - GW, AX1, PVY0 + GW, AY1 - GW, GIR1 - 0.6, GIR1, 'xXtb')
  // A-frame legs in each pit carry the outer girders; posts on the roof carry the inner ones.
  for (const [cx, cy] of centres) {
    for (const s of [-1, 1]) bar(steel, [cx, cy + s * 3.2, PIT], [cx, cy + s * 0.5, GIR0], detail ? 0.5 : 0.7)
    if (detail) for (const s of [-1, 1]) bar(steel, [cx + s * 3.2, cy, PIT], [cx + s * 0.3, cy, GIR0], 0.4)
  }
  for (const x of [-4.8, 4.8]) for (const y of detail ? [-18, -6, 6, 18] : [-12, 12]) box(steel, x - 0.25, x + 0.25, y - 0.25, y + 0.25, CTOP, GIR0, 'xXyY')
  // Collector rows: tilted to the south, rising ROWRISE over ROWD; four blocks in the detail model.
  const pitch = (AY1 - AY0) / ROWS
  const blocks: [number, number][] = detail
    ? [[AX0, -11.9], [-11.6, -0.15], [0.15, 11.6], [11.9, AX1]]
    : [[AX0, AX1]]
  const T = 0.15
  for (let r = 0; r < ROWS; r++) {
    const y0 = AY0 + r * pitch + (pitch - ROWD) / 2, y1 = y0 + ROWD
    for (const [x0, x1] of blocks) {
      // Each row is closed as a sawtooth prism: the tilted collector face, a dark riser at its
      // high (north) edge where the next row's back and frame sit, and dark ends. From the street
      // the real rows overlap into one dark field (p-e, p-n); open slats read as a cage at map scale.
      const z0 = GIR1, z1 = GIR1 + ROWRISE + T
      poly(solar, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1]], [0, -ROWRISE, ROWD])
      poly(solar, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
      poly(solar, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
      poly(solar, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1]], [-1, 0, 0])
      poly(solar, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0])
    }
  }
  if (detail) {
    // railing round the array's edge (maintenance walk), on the edge frame
    const RZ = GIR1 + 1.1
    for (const y of [AY1 - 0.3, PVY0 + 0.3]) box(steel, AX0, AX1, y - 0.06, y + 0.06, RZ - 0.1, RZ, 'xXyYtb')
    for (const x of [AX0 + 0.3, AX1 - 0.3]) box(steel, x - 0.06, x + 0.06, PVY0 + 0.24, AY1 - 0.24, RZ - 0.1, RZ, 'xXyYtb')
    for (let x = AX0 + 0.3; x <= AX1 - 0.29; x += (AX1 - AX0 - 0.6) / 12)
      for (const y of [AY1 - 0.3, PVY0 + 0.3]) box(steel, x - 0.06, x + 0.06, y - 0.06, y + 0.06, GIR1, RZ - 0.1, 'xXyY')
    // the biomass flue from the north-east pit through the array
    cyl(steel, 16.3, 15.6, 0.55, PIT, 49.5, 12)
    conc.cap(at(circle(16.3, 15.6, 0.55, 12), 49.5), true)
    cyl(steel, 16.3, 15.6, 0.9, 48.6, 49.0, 12)
    annulus(steel, circle(16.3, 15.6, 0.9, 12), circle(16.3, 15.6, 0.55, 12), 49.0)
    annulus(steel, circle(16.3, 15.6, 0.9, 12), circle(16.3, 15.6, 0.55, 12), 48.6, false)
  }

  // ===== 5. South PV wall ===========================================================
  const COLD = 1.0
  for (const x of PVCOL) {
    const cw = detail ? 0.25 : 0.45
    if (detail) {
      // two chords and diagonals
      for (const y of [PVY0, PVY0 - COLD + 0.3]) box(steel, x - cw / 2, x + cw / 2, y - 0.3, y, 14, GIR1, 'xXyYtb')
      for (let z = 14; z < GIR1 - 3; z += 3.2) {
        bar(steel, [x, PVY0 - 0.15, z], [x, PVY0 - COLD + 0.15, z + 3.2], 0.16)
      }
    } else box(steel, x - cw / 2, x + cw / 2, PVY0 - COLD, PVY0, 14, GIR1, 'xXyYtb')
    // brackets back to the wall, at the foot and below the gallery
    for (const z of [14, 23]) box(steel, x - 0.2, x + 0.2, PVY0, -B, z, z + 0.5, 'xXtb')
  }
  const LT = 0.12
  const louvreZ: number[] = []
  for (let z = 15; z <= 43.01; z += detail ? 2 : 4) if (!(z > FAS0 - 2.4 && z < UP + 0.6)) louvreZ.push(z)
  // at the gallery's level the louvres pass in front of the fascia
  for (const z of detail ? [29.4, 31.4] : [31]) {
    const y0 = PVY0 - COLD + 0.1, rise = (0.9 * (PVY1 - y0)) / (PVY1 - PVY0)
    const b: V3[] = [[PVX0, PVY1, z], [PVX1, PVY1, z], [PVX1, y0, z + rise], [PVX0, y0, z + rise]]
    slat(b, LT)
  }
  for (const z of louvreZ) {
    const b: V3[] = [[PVX0, PVY1, z], [PVX1, PVY1, z], [PVX1, PVY0 + 0.07, z + 0.9], [PVX0, PVY0 + 0.07, z + 0.9]]
    slat(b, LT)
    if (detail) box(steel, PVX0, PVX1, PVY0 - 0.25, PVY0, z + 0.9 + LT, z + 1.05 + LT, 'xXyYt')
  }

  // ===== 6. Openings, plates, doors =================================================
  // The tall glazed slot on the west face (p-w).
  wallPanel(win, 'x', -B, -15.1, -10.4, PLH + 0.2, 21.5)
  if (detail) {
    // mullion and transoms
    wallPanel(steel, 'x', -B, -12.85, -12.65, PLH + 0.2, 21.5, OFF * 2.2)
    for (const z of [10.5, 14.5, 18.5]) wallPanel(steel, 'x', -B, -15.1, -10.4, z, z + 0.2, OFF * 2.2)
  }
  // Black plates near the corners (p-n, p-e, p-w).
  wallPanel(solar, 'Y', B, -22.6, -19.0, 18.5, 22.3)
  wallPanel(solar, 'Y', B, 12.8, 22.6, 18.5, 22.3)
  wallPanel(solar, 'X', B, 15.6, 22.6, 18.5, 22.3)
  wallPanel(solar, 'x', -B, 5.7, 13.7, 18.8, 23.2)
  if (detail) {
    // small square openings: a row at 21 m on the N face (p-n), a few on the E and W faces
    for (const x of [-12.4, -8.4, -3.4, -0.5, 2.6, 7.7, 11.7]) wallPanel(win, 'Y', B, x - 0.45, x + 0.45, 20.6, 21.5)
    wallPanel(win, 'Y', B, 5.25, 6.15, 22.4, 23.3)
    // downpipes from the gallery (p-n, p-w)
    for (const s of [-5.6, 5.0]) {
      box(steel, s - 0.13, s + 0.13, B, B + 0.3, PLH, SOF + 0.4, 'xXYb')
      box(steel, B, B + 0.3, -s - 0.13, -s + 0.13, PLH, SOF + 0.4, 'yYXb')
      box(steel, -B - 0.3, -B, s - 0.13, s + 0.13, PLH, SOF + 0.4, 'yYxb')
    }
    for (const y of [-14, -8, -2, 4]) wallPanel(win, 'X', B, y - 0.45, y + 0.45, 20.6, 21.5)
    for (const y of [-6, -2, 2]) wallPanel(win, 'x', -B, y - 0.45, y + 0.45, 20.6, 21.5)
    // two small openings per tower, facing out, at 39 m (p-n)
    for (const [cx, cy] of centres) {
      for (const a of [cy > 0 ? Math.PI / 2 : -Math.PI / 2, cx > 0 ? 0 : Math.PI]) towerPanel(win, cx, cy, a, 0.8, 38.2, 39.0)
    }
    // café door and windows on the walls between the towers (p-g)
    wallPanel(door, 'Y', CW, -1.0, 1.0, DECK, DECK + 2.6)
    wallPanel(win, 'Y', CW, -4.5, -2.0, DECK + 1.0, DECK + 2.6)
    wallPanel(win, 'Y', CW, 2.0, 4.5, DECK + 1.0, DECK + 2.6)
    wallPanel(door, 'x', -CW, -1.0, 1.0, DECK, DECK + 2.6)
    wallPanel(win, 'x', -CW, 1.8, 4.5, DECK + 1.0, DECK + 2.6)
    // gallery railing on the upstand
    const rails = oct(G - UPW / 2, GC - (UPW / 2) * (Math.SQRT2 - 1))
    for (let i = 0; i < rails.length; i++) {
      const a = rails[i], b = rails[(i + 1) % rails.length]
      bar(steel, [a[0], a[1], UP + 1.0], [b[0], b[1], UP + 1.0], 0.1)
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 3))
      for (let k = 0; k < n; k++) {
        const t = k / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
        box(steel, x - 0.05, x + 0.05, y - 0.05, y + 0.05, UP, UP + 0.95, 'xXyY')
      }
    }
    // louvred steel doors in the plinth (p-s) and the east entrance (p-e)
    for (const x of [-17, -9, 12]) wallPanel(steel, 'y', -PL, x - 1.2, x + 1.2, 0, 3.6)
    wallPanel(door, 'X', PL, 14, 17.5, 0, 3.2)
  } else {
    wallPanel(door, 'X', PL, 14, 17.5, 0, 3.2)
  }

  return { conc, steel, solar, win, door }
}

const MATERIALS = (m: ReturnType<typeof build>) => [
  { part: m.conc, material: { ...finish('bunker-concrete', 0xaeada7) } as MaterialSpec },
  { part: m.steel, material: { ...finish('galvanised-steel', 0xa9b0b4, 0.55) } as MaterialSpec },
  { part: m.solar, material: { ...finish('solar-panel', 0x4a5563, 0.4) } as MaterialSpec },
  { part: m.win, material: { ...PALETTE.window } as MaterialSpec },
  { part: m.door, material: { ...PALETTE.entrance } as MaterialSpec },
]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = MATERIALS(build(detail)).filter((p) => p.part.triangles > 0)
    const name = detail ? 'hamburg-energiebunker.detail' : 'hamburg-energiebunker'
    const glb = writeGlb('hamburg-energiebunker', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
