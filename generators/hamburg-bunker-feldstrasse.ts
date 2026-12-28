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
 * 2. The cantilevered gallery ring round the corner towers at the top of the
 *    old body, its corners cut, with projecting gun boxes
 *    ("Schwalbennester") on corbels, and a parapet across the bays.
 * 3. The four octagonal corner drums (the old gun turrets) carrying the
 *    two-storey glass rotundas with sage bands.
 * 4. The stepped green pyramid: sage-edged terraces with window bands and
 *    planting strips, rising to the roof garden at 58 m, the first terrace
 *    on sage columns over a recessed colonnade storey.
 * 5. The Bergpfad, one unbroken walk of 4-5 m wide steel decks, concrete
 *    flights between steel strings and railings, from the
 *    street to the roof garden: stairs and a bridge up to the +y face, round the E
 *    corner, along +x in front of the stair tower, up the -y face, round
 *    the W corner, up -x to the old roof (33 m), on posts round the N drum,
 *    up +y to the first terrace, round the E rotunda, up +x and over the S
 *    rotunda's roof to the top (see `route`). What carries it (p50, p52, p02
 *    at full size): on the corner towers tapered plate arms out of the wall
 *    at the flights' ends, one on each corner's diagonal; across the
 *    recessed bays of -y and -x a truss from tower to tower, four wedge
 *    plates under the deck with an arm each, a straight tie through their
 *    feet, diagonals, and struts back to the bay's wall; posts elsewhere. On
 *    -x the deck ends over the recess 2 m under the old roof, joined to it by
 *    a stair 5.7 m wide, and a narrower stair goes on up from its inner side.
 * 6. The stair tower on +x: two concrete shafts, the taller with a bridge
 *    to the roof garden, and the open steel stair between them.
 * 7. The crossed stairs on -y from the old roof by a middle platform to
 *    two balconies on the first terrace.
 * Detail model adds: every step, the posts and rails of all railings, the
 *   inner railings, the trusses' struts and diagonals, the gallery's corbels and
 *   railings, window frames, the stair tower's flights, rotunda mullions.
 *
 * Sources
 * - OSM way/264581795 (outline, building=bunker, height 40.66, source Bing)
 *   and its building:part ways and relation/3555851 (the gallery ring,
 *   29-31 m); building=elevator way/1304018951 and way/1304018952 (the two
 *   lift shafts of the stair tower). All parts were mapped before 2024 and
 *   show the old roof; the extension is not in OSM. The Bergpfad is: its
 *   entry stairs way/1299460084 (36 steps), the bridge way/1299460085 and
 *   way/1299460087 (6 steps), which give the way up from Feldstrasse.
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
 *   p04 "2024 Hamburger Flaktürme in St. Pauli 03", Tulipasylvestris, CC BY 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:2024_Hamburger_Flakt%C3%BCrme_in_St._Pauli_03.jpg
 *   p09 "2024-08-30-Bunker-St-Pauli-Feldstr-Hamburg-1", Gunnar Klack, CC BY-SA 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:2024-08-30-Bunker-St-Pauli-Feldstr-Hamburg-1.jpg
 *   p10 "2024-08-30-Bunker-St-Pauli-Feldstr-Hamburg-2", Gunnar Klack, CC BY-SA 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:2024-08-30-Bunker-St-Pauli-Feldstr-Hamburg-2.jpg
 *   p12 "Bunker St Pauli Feldstrasse Hamburg", Miosta, CC BY 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:Bunker_St_Pauli_Feldstrasse_Hamburg.jpg
 *   p13 "Flakturm IV -Hamburg-2026-09-msu-8185", Matthias Süßen, CC BY-SA 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:Flakturm_IV_-Hamburg-2026-09-msu-8185.jpg
 *   p32 "Flakturm IV St. Pauli Bunker an der Feldstrasse 5", HMUHH, CC BY-SA 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:Flakturm_IV_St._Pauli_Bunker_an_der_Feldstrasse_5.jpg
 *   p34 "Flakturm IV St. Pauli Bunker an der Feldstrasse 7", HMUHH, CC BY-SA 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:Flakturm_IV_St._Pauli_Bunker_an_der_Feldstrasse_7.jpg
 *   p35 "Flakturm IV St. Pauli Bunker an der Feldstrasse 8", HMUHH, CC BY-SA 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:Flakturm_IV_St._Pauli_Bunker_an_der_Feldstrasse_8.jpg
 *   p54 "Hamburg bunkier Heiligengeistfeld 3", Andrzej Otrębski, CC BY-SA 4.0 (Bergpfad)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_bunkier_Heiligengeistfeld_3.jpg
 *
 * Measured / published / estimated (heights above the street)
 * - Body: corner towers to +-37 (published 75 m, OSM body part
 *   way/264581825 +-35.4; the orthophoto's gallery edge at about +-42 less
 *   the 4.5 m gallery), corner towers 22.5 m wide and middle bays 29 m wide
 *   recessed to +-32 (OSM outline at the gallery level; p49 and p24 give
 *   30 / 39 / 30 % of the face).
 * - Gallery ring 29.5-33 out to +-39.2, its gun boxes to +-41.3
 *   (orthophoto; OSM relation 29-31; p49 scaled by the 75 m face gives
 *   30.4-35).
 * - Old roof 33 to the drums; drums 19.5 m across (OSM turret parts) centred
 *   +-24.5, to 42.5 (p49: 42.3 before foreshortening); rotundas 42.5-50.8
 *   (p49: 51, two storeys).
 * - Terraces: top 58 (published); steps estimated from p49, p02 and p24
 *   (four sage-edged steps over the first terrace slab at 42-43.2), plan of
 *   each step and the roof lawn from the orthophoto on a 5 m grid. The top
 *   is shifted 1.5 m towards -x as the orthophoto shows.
 * - Stair tower: lift shafts from OSM (x 32.6-38.1); the tall shaft 61, the
 *   other 51, the open stair to 56, from p24 (ratios to the gallery top, which also give the rotunda top 51 and the mound 58).
 * - Bergpfad, read from photos from all sides and the orthophoto: lower
 *   deck 7.2 at the E corner, 10.8 past the stair tower (p24), 15.2 at the
 *   S corner, 17.8 / 20.8-21.7 / 24.7 up the -y face (p49), 27.2 at the W
 *   corner, 29.1 and 31 on -x (p02 and p52, 3.3-3.7 m over the corner deck;
 *   p09, about 13 steps from there up to the old roof), 34.1 and 37 on the
 *   upper stair, 37-38.3 round the N drum; deck 5 m
 *   wide, outer edge +-42 (orthophoto), narrower above the old roof.
 *   Estimated to about half a metre. The trusses' wedges at 2.9 and 9 m
 *   either side of the bays' middle and their ties at 16.9 and 26.2 from p49,
 *   p50 and p52; where the struts meet the bays' walls is inferred. The
 *   small platforms and hatches inside the recesses are left out.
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
 * - Ground: the real ground is level, 20.4-21.2 m NHN on every side (LGV
 *   Hamburg DGM1, 1 m bare-earth model, dl-de/by-2-0; 19.5-20.0 on the
 *   sports pitch off the W corner), and the photos agree: street to gallery
 *   underside measures 28.8 m on the +x face (p24) and 30.5 m on the -y face
 *   (p49). The map's terrain (Mapterhorn) is wrong here: it rises 11 m
 *   towards the E corner, a smeared remnant of the bunker itself, and the
 *   site draws it unfilled. The model therefore stands on a street datum
 *   LIFT = 4.5 m above y = 0, the walls, shafts, posts and the stairs'
 *   abutment running down to y = 0. That keeps the whole Bergpfad above the
 *   hump (lower deck 11.7 against ground of up to 10.9) and costs 4 m of
 *   plain concrete at the W corner. Where the hump stands at the foot of
 *   the entry stairs, 1.4 m under the datum, the first flight goes on down
 *   to it, eight steps more than the real 36. Still hidden: five windows of
 *   the lowest row round the E corner, and two more in part. Elevation 0.
 * - Heights: de.wikipedia's 38 m body and bunker-stpauli.de's 58 m total
 *   (the same site calls the old bunker "knapp 50 Meter", which no photo
 *   supports).
 *
 * Doubts
 * - The +y (Feldstraße) face is only in p41 (January 2024, before the
 *   planting grew in) and the aerials. The entry stairs and their bridge
 *   are in no photo: plan and steps are OSM's and the 2024 orthophoto's, the
 *   heights follow from the step counts (36 and 6, 16.5 cm each, which meet
 *   the lower deck at 7.2), the two landings are read from the orthophoto's
 *   bands, and the posts, railings and abutment are inferred.
 * - Above the old roof the walk is read mostly from the orthophoto: the
 *   strips and flights are certain, their joins round the E rotunda and
 *   over the S rotunda's roof are inferred. The wide ground stairs at the S
 *   corner are left out.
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
const GAL0 = 29.5, GALW = 39.2, BOXW = 41.3 // gallery underside, its outer edge, the gun boxes' outer edge
/** The street above y = 0; see Ground. */
const LIFT = 4.5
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
  function hexa(part: Part, b: V3[], t: V3[], skip = '') { // skip: 'b' the underside, 't' the top, 'w' the side on b[0]-b[1], 'e' that and the one across
    const all = [...b, ...t]
    const c: V3 = [0, 1, 2].map((k) => all.reduce((s, p) => s + p[k], 0) / 8) as V3
    const face = (q: V3[]) => {
      const m: V3 = [0, 1, 2].map((k) => q.reduce((s, p) => s + p[k], 0) / q.length) as V3
      poly(part, q, [m[0] - c[0], m[1] - c[1], m[2] - c[2]])
    }
    if (!skip.includes('b')) face(b)
    if (!skip.includes('t')) face(t)
    for (let i = skip.includes('w') ? 1 : 0; i < 4; i++) { if (skip.includes('e') && i % 2 === 0) continue; const j = (i + 1) % 4; face([b[i], b[j], t[j], t[i]]) }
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
  /** An opening in a ring wall: edge e (even = a straight side, odd = a chamfer), from a to b: x or y on a straight side, a fraction on a chamfer. */
  type Gap = { e: number; a: number; b: number }
  /** ringWall on an octagon with openings in it. */
  function gapWall(part: Part, outer: XY[], inner: XY[], z0: number, z1: number, gaps: Gap[]) {
    /** Whether an opening reaches the start (or end) corner of edge e, which leaves its neighbour's end bare. */
    const bare = (e: number, end: boolean) => {
      e = (e + 8) % 8
      const a = outer[e], b = outer[(e + 1) % 8], ax = e % 4 === 0 ? 1 : 0
      return gaps.some((g) => g.e === e && (e % 2 ? (end ? g.b >= 1 : g.a <= 0) : end === b[ax] > a[ax] ? g.b >= Math.max(a[ax], b[ax]) - 0.01 : g.a <= Math.min(a[ax], b[ax]) + 0.01))
    }
    for (let e = 0; e < 8; e++) {
      const ends = (r: XY[]): [XY, XY] => [r[e], r[(e + 1) % 8]]
      const ax = e % 4 === 0 ? 1 : 0, odd = e % 2 === 1
      const pt = (r: XY[], t: number): XY => {
        const [a, b] = ends(r)
        if (odd) return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
        return ax ? [a[0], t] : [t, a[1]]
      }
      const [oa, ob] = ends(outer), [ia, ib] = ends(inner), dir = odd ? 1 : Math.sign(ob[ax] - oa[ax])
      const gs = gaps.filter((g) => g.e === e).map((g) => (dir > 0 ? [g.a, g.b] : [g.b, g.a])).sort((p, q) => dir * (p[0] - q[0]))
      const first = odd ? 0 : oa[ax], last = odd ? 1 : ob[ax]
      let from = first
      for (const [g0, g1] of [...gs, [last, last]]) {
        if (dir * (g0 - from) > 0.01) {
          const s = from === first, f = g0 === last
          const A = s ? oa : pt(outer, from), B = f ? ob : pt(outer, g0), C = f ? ib : pt(inner, g0), D = s ? ia : pt(inner, from)
          const v = (p: XY, z: number): V3 => [p[0], p[1], z]
          const n: V3 = [B[1] - A[1], A[0] - B[0], 0]
          poly(part, [v(A, z0), v(B, z0), v(B, z1), v(A, z1)], n)
          poly(part, [v(D, z0), v(C, z0), v(C, z1), v(D, z1)], [-n[0], -n[1], 0])
          poly(part, [v(A, z1), v(B, z1), v(C, z1), v(D, z1)], [0, 0, 1])
          if (!s || bare(e - 1, true)) poly(part, [v(A, z0), v(D, z0), v(D, z1), v(A, z1)], [A[0] - B[0], A[1] - B[1], 0])
          if (!f || bare(e + 1, false)) poly(part, [v(B, z0), v(C, z0), v(C, z1), v(B, z1)], [B[0] - A[0], B[1] - A[1], 0])
        }
        from = g1
      }
    }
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
    const cut = 2.4, mid = (T + W) / 2
    const outer: XY[] = [[GALW, T], [GALW, GALW - cut], [GALW - cut, GALW], [T, GALW]]
    const inner: XY[] = [[W, T], [W, W], [W, W], [T, W]]
    const at = ([x, y]: XY, z: number): V3 => [sx * x, sy * y, z]
    for (let i = 0; i < 3; i++) {
      const [a, b, c, d] = [outer[i], outer[i + 1], inner[i + 1], inner[i]]
      poly(conc, [at(a, GAL0), at(b, GAL0), at(b, TOP), at(a, TOP)], [sx * (b[1] - a[1]), sy * (a[0] - b[0]), 0])
      poly(conc, [at(a, TOP), at(b, TOP), at(c, TOP), at(d, TOP)], [0, 0, 1])
      poly(conc, [at(a, GAL0), at(b, GAL0), at(c, GAL0), at(d, GAL0)], [0, 0, -1])
    }
    poly(conc, [at(outer[0], GAL0), at(inner[0], GAL0), at(inner[0], TOP), at(outer[0], TOP)], [0, -sy, 0])
    poly(conc, [at(outer[3], GAL0), at(inner[3], GAL0), at(inner[3], TOP), at(outer[3], TOP)], [-sx, 0, 0])
    // gun boxes ("Schwalbennester") at the middle of each outer face, their
    // outer corners cut, each on a corbel
    for (const flip of [false, true]) {
      const q = ([x, y]: XY, z: number): V3 => (flip ? at([y, x], z) : at([x, y], z))
      const ring: XY[] = !detail ? [[GALW - 0.4, mid - 2.5], [BOXW, mid - 2.2], [BOXW, mid + 2.2], [GALW - 0.4, mid + 2.5]] : [[GALW - 0.4, mid - 2.5], [BOXW - 0.9, mid - 2.5], [BOXW, mid - 1.5], [BOXW, mid + 1.5], [BOXW - 0.9, mid + 2.5], [GALW - 0.4, mid + 2.5]]
      const m = q([GALW, mid], 0)
      for (let i = 0; i < ring.length; i++) {
        const a = q(ring[i], 0), b = q(ring[(i + 1) % ring.length], 0), up = i === ring.length - 1
        const z0 = up ? TOP : GAL0 - 0.1, z1 = TOP + 0.9
        poly(conc, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], up ? [-sx * (flip ? 0 : 1), -sy * (flip ? 1 : 0), 0] : [(a[0] + b[0]) / 2 - m[0], (a[1] + b[1]) / 2 - m[1], 0])
      }
      poly(conc, ring.map((r) => q(r, TOP + 0.9)), [0, 0, 1])
      poly(conc, ring.map((r) => q(r, GAL0 - 0.1)), [0, 0, -1])
      // the corbel; on the -x face of the W corner the Bergpfad runs there instead
      if (!detail || (sx < 0 && sy < 0 && !flip)) continue
      const b = [q([W, mid - 0.9], GAL0 - 2.2), q([W, mid + 0.9], GAL0 - 2.2), q([W + 0.4, mid + 0.9], GAL0 - 2.2), q([W + 0.4, mid - 0.9], GAL0 - 2.2)]
      hexa(conc, b, [q([W, mid - 0.9], GAL0), q([W, mid + 0.9], GAL0), q([GALW + 0.9, mid + 0.9], GAL0), q([GALW + 0.9, mid - 0.9], GAL0)])
    }
  }

  // the parapet that closes the recessed bays at the gallery's level (p49)
  for (const g of [-1, 1]) box(conc, -T, T, g > 0 ? R : -R - 1.2, g > 0 ? R + 1.2 : -R, 31, TOP, (g > 0 ? 'Y' : 'y') + 'tb')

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
    // planting on the rotunda roof, a hedge ring inside the parapet
    const pr = reg(cx, cy, ROT_R + 0.35)
    // the Bergpfad crosses the S rotunda's roof, through two openings; no hedge on the two sides it crosses
    const open: Gap[] = sx > 0 && sy < 0 ? [{ e: 1, a: 0.55, b: 1 }, { e: 3, a: 0.45, b: 1 }] : []
    if (!detail && !open.length) {
      // from afar the planting covers the whole roof
      prism(sage, pr, ROT_TOP, ROT_TOP + 0.9)
      prism(fol, reg(cx, cy, ROT_R - 0.3), ROT_TOP + 0.9, ROT_TOP + 2.2)
      continue
    }
    grass.cap(reg(cx, cy, ROT_R).map(([x, y]) => [x, y, ROT_TOP] as V3), true)
    if (open.length) annulus(grass, pr, reg(cx, cy, ROT_R), ROT_TOP) // the sills of the openings
    gapWall(sage, pr, reg(cx, cy, ROT_R), ROT_TOP, ROT_TOP + 0.9, open)
    gapWall(fol, reg(cx, cy, ROT_R - 0.06), reg(cx, cy, ROT_R - 2.6), ROT_TOP, ROT_TOP + 2.2, open.length ? [{ e: 1, a: 0, b: 1 }, { e: 2, a: 27.9, b: 29 }, { e: 3, a: 0, b: 1 }] : [])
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
  /** Openings in each terrace's parapet and hedge where paths enter; CLEAR: only the hedge, where a path runs over it. */
  const GAPS: Gap[][] = [
    [{ e: 2, a: 3, b: 6 }, { e: 6, a: 10.7, b: 13.3 }, { e: 6, a: -13.3, b: -10.7 }],
    [],
    [{ e: 7, a: 0, b: 1 }],
    [{ e: 6, a: -5.5, b: -2.6 }],
    [{ e: 6, a: 4, b: 6.4 }, { e: 0, a: -8.2, b: -6.4 }, { e: 7, a: 0.76, b: 1 }],
  ]
  const CLEAR: Gap[][] = [[], [], [{ e: 6, a: 12, b: 14.6 }], [{ e: 6, a: -2.6, b: 7 }], []]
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
    if (GAPS[i].length) {
      prism(sage, par, s.z1 - 0.7, s.z1 + 0.04, false)
      annulus(sage, par, parIn, s.z1 + 0.04)
      gapWall(sage, par, parIn, s.z1 + 0.04, s.z1 + 1.0, GAPS[i])
    } else ringWall(sage, par, parIn, s.z1 - 0.7, s.z1 + 1.0)
    annulus(sage, par, ring, s.z1 - 0.7, false) // underside of the proud fascia
    annulus(grass, parIn, inner, s.z1)
    // hedge strip just inside the parapet
    // planting fills most of each terrace, as dense shrubs and small trees do (p49, p52)
    const room = next ? Math.min(s.ex - next.ex, s.ey - next.ey, (s.ex + s.ey - s.c - (next.ex + next.ey - next.c)) / Math.SQRT2) - 0.3 : 2.8
    const h0 = grow(SX, 0, s.ex, s.ey, s.c, -0.21), h1 = grow(SX, 0, s.ex, s.ey, s.c, -Math.min(3.4, room))
    gapWall(fol, h0, h1, s.z1, s.z1 + (next ? 2.8 : 2.2), [...GAPS[i], ...CLEAR[i]])
    // staggered sage planter boxes hung on the fascia of the straight faces (p52, p02)
    if (i > 0) {
      const fr = par
      for (let e = 0; e < 8; e += 2) {
        if (e === 6 && i > 2) continue // the Bergpfad runs there
        const p0 = fr[e], p1 = fr[(e + 1) % 8]
        const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), ux = (p1[0] - p0[0]) / L, uy = (p1[1] - p0[1]) / L, nx = uy, ny = -ux
        const at = (i + e / 2) % 2 ? [0.18, 0.62] : [0.38, 0.82]
        for (const f of at) {
          const sc = L * f, w = 3.2, z0 = s.z1 - 0.9, z1 = s.z1 + 1.0
          const P = (t: number, d: number, z: number): V3 => [p0[0] + ux * t + nx * d, p0[1] + uy * t + ny * d, z]
          const bb = [P(sc - w / 2, 0, z0), P(sc + w / 2, 0, z0), P(sc + w / 2, 1.2, z0), P(sc - w / 2, 1.2, z0)]
          hexa(sage, bb, bb.map(([x, y]) => [x, y, z1] as V3), 'w')
          const ft = [P(sc - w / 2 + 0.2, 0.2, z1), P(sc + w / 2 - 0.2, 0.2, z1), P(sc + w / 2 - 0.2, 1.0, z1), P(sc - w / 2 + 0.2, 1.0, z1)]
          hexa(fol, ft, ft.map(([x, y]) => [x, y, z1 + 1.3] as V3), 'b')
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
      if (z1 < 56) hexa(steel, [[xa, SH1 + 0.6, z0], [xb, SH1 + 0.6, z0], [xb, SH2 - 0.6, z1 - 0.2], [xa, SH2 - 0.6, z1 - 0.2]],
        [[xa, SH1 + 0.6, z0 + 0.3], [xb, SH1 + 0.6, z0 + 0.3], [xb, SH2 - 0.6, z1], [xa, SH2 - 0.6, z1]])
    }
    for (const y of [SH1 + 0.15, SH2 - 0.15]) box(steel, SXO - 0.4, SXO - 0.1, y - 0.15, y + 0.15, 0, 56, 'xXyYt')
  } else {
    box(steel, SXI, SXO - 0.5, SH1, SH2, 0, 56, 'xXYt')
  }
  // the steel stair face reads as stacked flights: horizontal slab edges
  if (detail) for (let z = 6.4; z < 56; z += 6.4) box(steel, SXO - 0.5, SXO - 0.2, SH1, SH2, z - 0.35, z, 'XYyt' + 'b')

  // ===== 6. The Bergpfad ======================================================
  const DT = 0.45 // deck thickness
  /** A straight beam w wide and h deep whose top runs from a to b. */
  function beam(a: V3, b: V3, w: number, h: number, part = steel, skip = '') {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, px = (-(b[1] - a[1]) / L) * w / 2, py = ((b[0] - a[0]) / L) * w / 2
    const q = (p: V3, s: number, z: number): V3 => [p[0] + s * px, p[1] + s * py, p[2] - z]
    hexa(part, [q(a, -1, h), q(a, 1, h), q(b, 1, h), q(b, -1, h)], [q(a, -1, 0), q(a, 1, 0), q(b, 1, 0), q(b, -1, 0)], skip)
  }
  /** A cantilever arm: a plate girder w wide whose level top runs from a to b, d0 deep at a, d1 at b. */
  function arm(a: V3, b: V3, d0 = 0.95, d1 = 0.35, w = 0.28) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), px = (-(b[1] - a[1]) / L) * w / 2, py = ((b[0] - a[0]) / L) * w / 2
    const q = (p: V3, s: number, z: number): V3 => [p[0] + s * px, p[1] + s * py, p[2] - z]
    hexa(steel, [q(a, -1, d0), q(a, 1, d0), q(b, 1, d1), q(b, -1, d1)], [q(a, -1, 0), q(a, 1, 0), q(b, 1, 0), q(b, -1, 0)], 'tw') // its top and its foot are hidden in the deck and the wall
  }
  /** Where the arms on a corner tower may stand at height top (their upper edge): nudged off a window there. */
  function besideWindows(v: number, top: number) {
    if (!ROWS.some((z) => top > z - 1.15 && top - 0.95 < z + 1.15)) return v
    const s = Math.sign(v), a = Math.abs(v), hit = towerT.find((t) => Math.abs(a - t) < 1.08)
    return hit === undefined ? v : s * (hit + (a < hit ? -1.08 : 1.08))
  }
  const post = (x: number, y: number, z0: number, z1: number, r = 0.15) => box(steel, x - r, x + r, y - r, y + r, z0, z1, 'xXyY')
  /** A railing along the edge a-b, set `inn` towards c: posts and two rails (detail), or one thin panel. */
  function railing(a: V3, b: V3, c: V3) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.3) return
    const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
    const sd = Math.sign((c[0] - a[0]) * -uy + (c[1] - a[1]) * ux) || 1
    const P = (t: number, d: number, z: number): V3 => [a[0] + ux * t - uy * sd * d, a[1] + uy * t + ux * sd * d, a[2] + ((b[2] - a[2]) * t) / L + z]
    const strip = (z0: number, z1: number, d0: number, d1: number, e = 0) => {
      poly(steel, [P(e, d0, z0), P(L - e, d0, z0), P(L - e, d0, z1), P(e, d0, z1)], [uy * sd, -ux * sd, 0])
      poly(steel, [P(e, d1, z0), P(L - e, d1, z0), P(L - e, d1, z1), P(e, d1, z1)], [-uy * sd, ux * sd, 0])
      if (detail) poly(steel, [P(e, d0, z1), P(L - e, d0, z1), P(L - e, d1, z1), P(e, d1, z1)], [0, 0, 1])
      if (detail) poly(steel, [P(e, d0, z0), P(L - e, d0, z0), P(L - e, d1, z0), P(e, d1, z0)], [0, 0, -1])
      // the hand rail's ends are closed; the lower rails end inside the posts
      if (detail && !e) for (const [t, n] of [[0, -1], [L, 1]]) poly(steel, [P(t, d0, z0), P(t, d1, z0), P(t, d1, z1), P(t, d0, z1)], [ux * n, uy * n, 0])
    }
    if (!detail) return strip(-0.02, 1.05, 0.04, 0.04)
    strip(1.0, 1.12, 0.02, 0.16)
    strip(0.5, 0.56, 0.05, 0.11, 0.08)
    strip(0.12, 0.18, 0.05, 0.11, 0.08)
    const n = Math.max(1, Math.round(L / 2.1))
    for (let k = 0; k <= n; k++) {
      const t = Math.min(Math.max((L * k) / n, 0.08), L - 0.08)
      const f = (z: number) => [P(t - 0.04, 0.04, z), P(t + 0.04, 0.04, z), P(t + 0.04, 0.12, z), P(t - 0.04, 0.12, z)]
      const lo = f(-0.02), hi = f(1.02)
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        poly(steel, [lo[i], lo[j], hi[j], hi[i]], [lo[i][0] + lo[j][0] - lo[0][0] - lo[2][0], lo[i][1] + lo[j][1] - lo[0][1] - lo[2][1], 0])
      }
    }
  }
  /** A station on the path: its wall-side edge, height and width; r: rails (o outer, i inner) and sup: supports, on the stretch to the next station. */
  type St = { x: number; y: number; z: number; w: number; r: string; sup?: 'wall' | 'ground' | 'free' | 'roof' | 'drum' | 'terrace' }
  /**
   * One unbroken walk through its stations. Neighbouring stretches share their
   * end sections (mitred where the walk turns), so there is no gap or overlap
   * anywhere; the walk's outer side is on the left going up. A stretch that
   * climbs more than 1 in 5 is a stair: concrete steps between steel strings.
   */
  function walk(st: St[], startCap = true) {
    const n = st.length, nl = (i: number): XY => { const a = st[i], b = st[i + 1], L = Math.hypot(b.x - a.x, b.y - a.y); return [-(b.y - a.y) / L, (b.x - a.x) / L] }
    const inn = st.map((p): V3 => [p.x, p.y, p.z])
    const out = st.map((p, i): V3 => {
      const a = nl(Math.max(0, i - 1)), b = nl(Math.min(n - 2, i))
      const mx = a[0] + b[0], my = a[1] + b[1], k = (2 * p.w) / (mx * mx + my * my)
      return [p.x + mx * k, p.y + my * k, p.z]
    })
    const dn = (p: V3, d: number): V3 => [p[0], p[1], p[2] - d]
    for (let i = 0; i < n - 1; i++) {
      const [a, b, c, d] = [inn[i], inn[i + 1], out[i + 1], out[i]], N = nl(i)
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dz = b[2] - a[2], stair = Math.abs(dz) / L > 0.2
      const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
      poly(steel, [dn(a, DT), dn(b, DT), dn(c, DT), dn(d, DT)], [0, 0, -1])
      const up = stair ? 0.14 : 0 // the strings stand over the steps' line
      const side = (p: V3, q: V3, s: number) => poly(steel, [dn(p, DT), dn(q, DT), dn(q, -up), dn(p, -up)], [N[0] * s, N[1] * s, 0])
      side(d, c, 1); if (st[i].r !== 'o' || st[i].sup !== 'wall' || detail) side(a, b, -1)
      if (stair && detail) {
        const k = Math.round(dz / 0.17), sw = 0.16
        const wn = (d[0] - a[0]) * N[0] + (d[1] - a[1]) * N[1], M: XY = [(d[0] - a[0]) / wn, (d[1] - a[1]) / wn] // along the mitred ends
        const E = (p: V3, t: number, s: number, z: number): V3 => [p[0] + ux * t + M[0] * s, p[1] + uy * t + M[1] * s, z]
        for (let j = 0; j < k; j++) {
          const t0 = (L * j) / k, t1 = (L * (j + 1)) / k, z0 = a[2] + (dz * j) / k + (j ? 0 : 0.03), z1 = a[2] + (dz * (j + 1)) / k - 0.02
          poly(conc, [E(a, t0, sw, z0 - 0.03), E(d, t0, -sw, z0 - 0.03), E(d, t0, -sw, z1), E(a, t0, sw, z1)], [-ux, -uy, 0])
          poly(conc, [E(a, t0, sw, z1), E(d, t0, -sw, z1), E(d, t1, -sw, z1), E(a, t1, sw, z1)], [0, 0, 1])
          if (j === k - 1) poly(conc, [E(a, L, sw, z1), E(d, L, -sw, z1), E(d, L, -sw, b[2]), E(a, L, sw, b[2])], [-ux, -uy, 0]) // the lip up to the deck
        }
        for (const [p, q, s] of [[a, b, 1], [d, c, -1]] as [V3, V3, number][]) {
          const w = (v: V3, z: number): V3 => [v[0] + N[0] * s * sw, v[1] + N[1] * s * sw, v[2] + z]
          poly(steel, [w(p, -0.2), w(q, -0.2), w(q, up), w(p, up)], [N[0] * s, N[1] * s, 0])
          poly(steel, [dn(p, -up), dn(q, -up), w(q, up), w(p, up)], [0, 0, 1])
          for (const [v, g] of [[p, -1], [q, 1]] as [V3, number][]) poly(steel, [v, w(v, 0), w(v, up), dn(v, -up)], [ux * g, uy * g, 0])
        }
      } else {
        const t = (p: V3) => dn(p, -up)
        poly(stair ? conc : steel, [t(a), t(b), t(c), t(d)], [0, 0, 1])
        if (stair) for (const [p, q, g] of [[a, d, -1], [b, c, 1]] as [V3, V3, number][]) poly(conc, [p, q, t(q), t(p)], [ux * g, uy * g, 0])
      }
      const rs = (p: V3): V3 => dn(p, -up)
      if (st[i].r.includes('o')) railing(rs(d), rs(c), a)
      if (detail && st[i].r.includes('i')) railing(rs(a), rs(b), d)

      // supports
      const sup = st[i].sup
      const at = (t: number, s: number): V3 => {
        const f = t / L, p: V3 = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + dz * f - DT]
        const w = st[i].w + (st[i + 1].w - st[i].w) * f
        return [p[0] + N[0] * w * s, p[1] + N[1] * w * s, p[2]]
      }
      if (sup === 'wall') {
        // tapered arms out of the corner towers' walls, under the level decks, at the flights' ends (p50); the bays have a truss, see bay()
        if (stair || (!detail && L < 9)) { /* a flight hangs between the decks at its ends */ } else {
          const onX = Math.abs(ux) > 0.5, t0 = onX ? a[0] : a[1], g = onX ? ux : uy, k = Math.max(1, Math.ceil((L - 0.7) / (detail ? 5.6 : 20)))
          const vs = Array.from({ length: k + 1 }, (_, j) => t0 + g * (0.35 + ((L - 0.7) * j) / k))
          if (L > 2 * T) vs.push(-T - 0.45, T + 0.45) // the deck over the whole bay, from tower to tower
          for (let v of vs) {
            if (Math.abs(v) < T + 0.3) { if (Math.abs(v) < T - 1 || L > 2 * T) continue; v = Math.sign(v) * (T + 0.45) }
            v = besideWindows(v, a[2] - DT)
            const t = (v - t0) * g, p = at(t, 0), o = at(t, 0.95), back = (onX ? Math.abs(p[1]) : Math.abs(p[0])) - W + 0.15
            arm([p[0] - N[0] * back, p[1] - N[1] * back, p[2] + 0.04], [o[0], o[1], o[2] + 0.04])
          }
        }
        // the arm on the diagonal of a corner
        if (detail && i > 0 && st[i - 1].sup === 'wall' && Math.abs(nl(i - 1)[0] * N[0] + nl(i - 1)[1] * N[1]) < 0.5) {
          const c0 = W - 0.1, sx = Math.sign(a[0]), sy = Math.sign(a[1]), z = a[2] - DT + 0.04
          arm([sx * c0, sy * c0, z], [a[0] + (d[0] - a[0]) * 0.95, a[1] + (d[1] - a[1]) * 0.95, z])
        }
      } else if (sup === 'drum') {
        if (detail) for (const f of [0.2, 0.8]) {
          const p = at(L * f, 0), o = at(L * f, 0.9)
          beam([p[0] - N[0] * 1.3, p[1] - N[1] * 1.3, p[2] - 2.6], [o[0], o[1], o[2] - 0.05], 0.22, 0.3)
        }
      } else if (sup) {
        const foot = sup === 'ground' || sup === 'free' ? 0 : sup === 'roof' ? TOP : STEPS[2].z1, k = Math.max(1, Math.round(L / (detail ? 4 : 20)))
        for (let j = 0; j < k; j++) for (const s of sup === 'ground' ? [0.94] : detail ? [0.08, 0.8] : [0.5]) {
          const p = at((L * (j + 0.5)) / k, s)
          if (p[2] - foot > 0.6) post(p[0], p[1], foot, p[2] + 0.04)
        }
      }
    }
    // the two ends of the walk
    for (const [i, g] of [[0, -1], [n - 1, 1]]) {
      if (i === 0 && !startCap) continue
      const N = nl(Math.min(i, n - 2))
      poly(steel, [dn(inn[i], DT), dn(out[i], DT), out[i], inn[i]], [N[1] * g, -N[0] * g, 0])
    }
  }

  // The route, clockwise from the street and once and three quarters round:
  // up the +y face, past the E corner, along +x in front of the stair tower,
  // up the whole -y face, round the W corner, up -x to the old roof, round
  // the N drum, up +y to the first terrace, round the E rotunda, up +x and
  // over the S rotunda's roof onto the top terraces.
  const A = W + 0.1, C = 5
  const N1 = 10.9, n1 = N1 * (Math.SQRT2 - 1), E1 = 10.75, e1 = E1 * (Math.SQRT2 - 1), DC = DRUM_C
  // The way up from Feldstrasse: OSM's 36 steps (way/1299460084), the bridge
  // (way/1299460085) and 6 more steps (way/1299460087) onto the deck along +y.
  // GROUND: the map's terrain at the foot, below the street datum (see Ground), so the first flight goes on down to it.
  const GROUND = -1.38, RISE = 5.9 / 3, GO = 5.2, run = (GO * -GROUND) / RISE
  const en = (x: number) => 53.73 - 0.1463 * (x + 14.93) // the stairs' edge on the bunker's side
  const entry: St[] = [
    { x: -15.2 - run, y: en(-15.2 - run), z: GROUND, w: 6, r: 'oi' },
    ...(detail ? [
      { x: -10, y: en(-10), z: RISE, w: 6, r: 'oi', sup: 'free' },
      { x: -8.2, y: en(-8.2), z: RISE, w: 6, r: 'oi', sup: 'free' },
      { x: -3, y: en(-3), z: 2 * RISE, w: 6, r: 'oi', sup: 'free' },
      { x: -1.2, y: en(-1.2), z: 2 * RISE, w: 6, r: 'oi', sup: 'free' },
    ] as St[] : []),
    { x: 4, y: en(4), z: 5.9, w: 6, r: 'oi' },
    { x: 4.63, y: en(4.63), z: 5.9, w: 6, r: 'oi', sup: 'free' },
    { x: 18.4, y: A, z: 6.2, w: C, r: 'o' },
    ...(detail ? [{ x: 20.8, y: A, z: 6.2, w: C, r: 'o' } as St] : []),
    { x: 23.4, y: A, z: 7.2, w: C, r: 'o', sup: 'ground' },
  ]
  {
    // the solid abutment under the first flight
    const x0 = entry[0].x + 0.4, x1 = -10.2, slope = (entry[1].z - GROUND) / (entry[1].x - entry[0].x)
    const top = (x: number) => GROUND + (x - entry[0].x) * slope - DT + 0.04
    const at = (x: number, d: number, z: number): V3 => [x + 0.1448 * d, en(x) + 0.9894 * d, z]
    const q = (z0: (x: number) => number): V3[] => [at(x0, 0.3, z0(x0)), at(x1, 0.3, z0(x1)), at(x1, 5.7, z0(x1)), at(x0, 5.7, z0(x0))]
    hexa(conc, q(() => -LIFT), q(top), 'b') // down to y = 0 once lifted
  }
  const STAIR0 = -2.6, STAIR1 = 3.1, DECK1 = 9.3 // on -x: the wide stair to the old roof between y STAIR0 and STAIR1, the deck's end
  const route: St[] = [
    ...entry,
    // E corner, +x
    { x: A, y: A, z: 7.2, w: C, r: 'o', sup: 'ground' },
    { x: A, y: 21, z: 7.2, w: C, r: 'o', sup: 'wall' },
    { x: A, y: 14.6, z: 10.8, w: C, r: 'oi', sup: 'ground' },
    { x: A, y: 12, z: 10.8, w: C, r: 'oi' },
    { x: 38.4, y: 9.5, z: 10.8, w: 3.7, r: 'oi' }, // it steps out round the stair tower
    { x: 38.4, y: 4.1, z: 10.8, w: 3.7, r: 'o', sup: 'ground' },
    { x: 38.4, y: -11.4, z: 10.8, w: 3.7, r: 'oi' },
    { x: A, y: -13.8, z: 10.8, w: C, r: 'o' },
    { x: A, y: -16, z: 10.8, w: C, r: 'o', sup: 'wall' },
    { x: A, y: -20, z: 12.9, w: C, r: 'o', sup: 'wall' },
    { x: A, y: -27.2, z: 12.9, w: C, r: 'o', sup: 'wall' },
    { x: A, y: -31.6, z: 15.2, w: C, r: 'o', sup: 'wall' },
    // S corner, -y
    { x: A, y: -A, z: 15.2, w: C, r: 'o', sup: 'wall' },
    { x: 33, y: -A, z: 15.2, w: C, r: 'o', sup: 'wall' },
    { x: 28, y: -A, z: 17.8, w: C, r: 'o', sup: 'wall' },
    { x: 21, y: -A, z: 17.8, w: C, r: 'o', sup: 'wall' },
    { x: 15.4, y: -A, z: 20.8, w: C, r: 'oi', sup: 'wall' },
    { x: -15.4, y: -A, z: 21.7, w: C, r: 'o', sup: 'wall' },
    { x: -21, y: -A, z: 24.7, w: C, r: 'o', sup: 'wall' },
    { x: -29.2, y: -A, z: 24.7, w: C, r: 'o', sup: 'wall' },
    { x: -34, y: -A, z: 27.2, w: C, r: 'o', sup: 'wall' },
    // W corner, -x, the deck wider here
    { x: -A, y: -A, z: 27.2, w: 5.6, r: 'o', sup: 'wall' },
    { x: -A, y: -14, z: 27.2, w: 5.6, r: 'oi' },
    { x: -A, y: -10, z: 29.1, w: 5.6, r: 'oi' },
    { x: -A, y: -7.6, z: 29.1, w: 5.6, r: 'oi' },
    { x: -A, y: -3.6, z: 31, w: 5.6, r: 'oi' },
    { x: -A, y: STAIR0, z: 31, w: 5.6, r: 'o' }, // the wide stair to the old roof leaves here
    { x: -A, y: DECK1, z: 31, w: 5.6, r: '' }, // the deck ends over the recess, 2 m under the old roof
  ]
  // The walk goes on from that deck by a narrower stair on its inner side, onto posts over the gallery.
  const upper: St[] = [
    { x: -A - 0.03, y: STAIR1 + 0.1, z: 31.01, w: 4.2, r: 'oi' },
    { x: -A - 0.03, y: 7.2, z: 34.1, w: 4.2, r: 'oi' },
    { x: -A - 0.03, y: 9.6, z: 34.1, w: 4.2, r: 'oi' },
    { x: -DC - N1, y: 14.2, z: 37, w: 4.2, r: 'oi', sup: 'roof' },
    // on posts over the gallery round the N drum
    { x: -DC - N1, y: 19.6, z: 37, w: 4.2, r: 'oi' },
    { x: -DC - N1, y: 22.4, z: 38.3, w: 4.2, r: 'oi', sup: 'roof' },
    { x: -DC - N1, y: DC + n1, z: 38.3, w: 4.2, r: 'oi', sup: 'roof' },
    { x: -DC - n1, y: DC + N1, z: 38.3, w: 4.2, r: 'oi', sup: 'roof' },
    { x: -DC + n1, y: DC + N1, z: 38.3, w: 4.2, r: 'oi', sup: 'roof' },
    { x: -13.6, y: 29.02, z: 38.3, w: 3, r: 'o' },
    // +y, along the first terrace's edge and up to it
    { x: -12, y: 29.02, z: 38.3, w: 2.9, r: 'o', sup: 'roof' },
    { x: -7, y: 29.02, z: 40.75, w: 2.9, r: 'o', sup: 'roof' },
    { x: -5, y: 29.02, z: 40.75, w: 2.9, r: 'o', sup: 'roof' },
    { x: 0, y: 29.02, z: 43.24, w: 2.9, r: 'o', sup: 'roof' },
    { x: DC - E1, y: 29.02, z: 43.24, w: 2.7, r: 'oi', sup: 'drum' },
    // round the E rotunda
    { x: DC - e1, y: DC + E1, z: 43.24, w: 2.7, r: 'o', sup: 'drum' },
    { x: DC + e1, y: DC + E1, z: 43.24, w: 2.7, r: 'o', sup: 'drum' },
    { x: DC + E1, y: DC + e1, z: 43.24, w: 2.7, r: 'o', sup: 'drum' },
    { x: DC + E1, y: DC - e1, z: 43.24, w: 2.7, r: 'o', sup: 'drum' },
    { x: 28.6, y: 13.4, z: 43.24, w: 2.7, r: 'oi' },
    // +x: two flights between the terraces and the stair tower
    { x: 28.6, y: 12.4, z: 43.24, w: 2.7, r: 'oi', sup: 'roof' },
    { x: 28.6, y: 5, z: 47, w: 2.7, r: 'oi', sup: 'roof' },
    { x: 28.6, y: -1.2, z: 47, w: 2.7, r: 'oi', sup: 'roof' },
    { x: 28.6, y: -8.8, z: 50.9, w: 2.7, r: 'oi', sup: 'roof' },
    { x: 28.6, y: -15, z: 50.9, w: 2.7, r: '' },
    // over the S rotunda's roof, and -y: the flight to the fourth terrace's level
    { x: 28.6, y: -17.55, z: 50.9, w: 2.7, r: '' },
    { x: 21, y: -17.55, z: 50.9, w: 2.7, r: 'oi' },
    { x: 12.6, y: -17.55, z: 54.6, w: 2.7, r: 'o', sup: 'terrace' },
    { x: -2.6, y: -17.55, z: 54.6, w: 2.7, r: 'o', sup: 'terrace' },
    { x: -5.5, y: -17.55, z: 54.6, w: 2.7, r: '' },
  ]
  walk(route)
  walk(upper)
  {
    // the deck's end railing, the one under the upper stair, and the posts under that stair's landing (p52)
    railing([-A - 5.6, DECK1, 31], [-A, DECK1, 31], [-A, 0, 31])
    if (detail) railing([-A, 5.2, 31], [-A, DECK1, 31], [-A - 3, 6, 31])
    if (detail) { post(-A - 0.22, 9.05, 30.9, 33.7, 0.18); post(-A - 4, 9.05, 30.95, 33.7, 0.12) }
    // the wide stair over the recess to the old roof (p09)
    walk([{ x: -A, y: STAIR0, z: 31.01, w: STAIR1 - STAIR0, r: 'oi' }, { x: -R, y: STAIR0, z: TOP, w: STAIR1 - STAIR0, r: '' }])
  }
  /**
   * The walk crosses the recessed bays on -y and -x on a truss from corner
   * tower to corner tower (p50, p52): a chord under the deck's inner edge, four
   * wedge plates hanging from it with an arm each out under the deck, a
   * straight tie through their feet, diagonals, and a strut and a leg from
   * each wedge back to the bay's wall. `under`: the deck's underside at v.
   */
  function bay(P: (v: number, out: number, z: number) => V3, w: number, line: XY[], tie: number, dir: number) {
    const C0 = W - 0.32 // the truss's plane, inside the towers' outer faces
    const under = (v: number) => { const i = Math.max(1, line.findIndex(([x]) => x >= v)), [a, b] = [line[i - 1], line[i]]; return a[1] + ((b[1] - a[1]) * (v - a[0])) / (b[0] - a[0]) }
    if (detail) for (let i = 1; i < line.length; i++) beam(P(line[i - 1][0], C0, line[i - 1][1] + 0.03), P(line[i][0], C0, line[i][1] + 0.03), 0.5, 0.42)
    const vs = detail ? [-9, -2.9, 2.9, 9] : [-6, 6]
    for (const v of vs) {
      const u = under(v) + 0.04, h = 0.13
      const sec: XY[] = [[W - 0.5, tie - 0.1], [W - 0.1, tie - 0.1], [W + 1.05, u], [W - 0.5, u]]
      const q = (s: number) => sec.map(([o, z]) => P(v + s * h, o, z))
      hexa(steel, q(-1), q(1))
      arm(P(v, W + 0.1, u), P(v, W + 0.1 + w * 0.95, u))
      if (!detail) continue
      const wall = P(Math.sign(v) * (Math.abs(v) > 5 ? 6.75 : 2.25), R - 0.1, u - 0.45)
      const at = Math.sign(v) * (Math.abs(v) > 5 ? 6.75 : 2.25), pl = (o: number) => [P(at - 0.4, o, u - 0.95), P(at + 0.4, o, u - 0.95), P(at + 0.4, o, u - 0.2), P(at - 0.4, o, u - 0.2)]
      hexa(steel, pl(R - 0.05), pl(R + 0.12)) // the anchor plate on the wall
      beam(P(v, C0, u - 0.45), wall, 0.2, 0.24)
      beam(P(v, C0, tie + 0.12), wall, 0.2, 0.24)
    }
    const n = vs.length, end = T + 0.1
    if (detail) for (const g of [-1, 1]) { // the truss's end plates on the towers' side faces
      const u = under(g * T), pl = (v: number) => [P(g * v, W - 0.75, u - 0.85), P(g * v, W - 0.08, u - 0.85), P(g * v, W - 0.08, u + 0.02), P(g * v, W - 0.75, u + 0.02)]
      hexa(steel, pl(T - 0.12), pl(T + 0.05))
    }
    const hid = detail ? '' : 'e' // these ends lie inside the plates and the towers
    beam(P(vs[0], C0, tie + 0.06), P(vs[n - 1], C0, tie + 0.06), 0.16, 0.16, steel, hid)
    beam(P(-end, C0, under(-T) - 0.3), P(vs[0], C0, tie + 0.1), 0.2, 0.24, steel, hid)
    beam(P(end, C0, under(T) - 0.3), P(vs[n - 1], C0, tie + 0.1), 0.2, 0.24, steel, hid)
    if (detail) for (let i = 0; i + 1 < n; i++) { const [a, b] = dir > 0 ? [vs[i], vs[i + 1]] : [vs[i + 1], vs[i]]; beam(P(a, C0, under(a) - 0.4), P(b, C0, tie + 0.1), 0.18, 0.22) }
  }
  bay((v, o, z) => [v, -o, z], C, [[-T - 0.1, 21.7 - DT], [T + 0.1, 20.8 - DT]], 16.9, 1)
  bay((v, o, z) => [-o, v, z], 5.6, [[-T - 0.1, 27.2 - DT], [-14, 27.2 - DT], [-10, 29.1 - DT], [-7.6, 29.1 - DT], [-3.6, 31 - DT], [T + 0.1, 31 - DT]], 26.2, -1)
  {
    // the turn onto the fourth terrace and the last flight back to the roof garden
    const z = 54.6, zt = STEPS[4].z1 + 0.08, e = { x: -5.5, w: 2.7 }
    railing([e.x, -20.25, z], [e.x, -13.5, z], [0, -17, z])
    box(steel, -5.5, -2.6, -17.55, -16.1, z - DT, z, 'xXtb')
    walk([
      { x: -5.5, y: -16.1, z, w: 2.6, r: '' }, { x: -2.6, y: -16.1, z, w: 2.6, r: 'i' },
      { x: 4, y: -16.1, z: zt, w: 2.6, r: 'i' }, { x: 6.5, y: -16.1, z: zt, w: 2.6, r: '' },
    ])
    railing([6.5, -16.1, zt], [6.5, -13.5, zt], [0, -15, zt])
    box(steel, 4.05, 6.35, -13.5, -12.2, zt - 0.3, zt, 'xXYtb')
    for (const x of [4.3, 6.2]) post(x, -15.8, STEPS[3].z1, zt - DT + 0.04)
    // the bridge from the tall lift shaft to the roof garden
    box(steel, 11.9, SXI + 0.1, -8.9, -6.5, zt - 0.5, zt, 'xyYtb')
    railing([13.4, -8.9, zt], [SXI, -8.9, zt], [SXI, -7, 0])
    railing([13.4, -6.5, zt], [SXI, -6.5, zt], [SXI, -7, 0])
  }
  // The stairs from the old roof to the first terrace on the -y face (p49):
  // two flights up to a middle platform, two more outward from it.
  for (const g of [-1, 1]) {
    const flight = (x0: number, z0: number, x1: number, z1: number, y0: number, y1: number) => {
      const k = detail ? Math.round((z1 - z0) / 0.17) : 0, q = (x: number, y: number, z: number): V3 => [g * x, y, z]
      if (detail) for (let j = 0; j < k; j++) {
        const xa = x0 + ((x1 - x0) * j) / k, xb = x0 + ((x1 - x0) * (j + 1)) / k, za = z0 + ((z1 - z0) * j) / k, zb = z0 + ((z1 - z0) * (j + 1)) / k
        poly(conc, [q(xa, y0, za - 0.01), q(xa, y1, za - 0.01), q(xa, y1, zb), q(xa, y0, zb)], [g * (x0 - x1), 0, 0])
        poly(conc, [q(xa, y0, zb), q(xa, y1, zb), q(xb, y1, zb), q(xb, y0, zb)], [0, 0, 1])
      } else poly(conc, [q(x0, y0, z0), q(x1, y0, z1), q(x1, y1, z1), q(x0, y1, z0)], [0, 0, 1])
      const up = detail ? 0.15 : 0
      for (const [y, s] of [[y0, -1], [y1, 1]]) {
        poly(conc, [q(x0, y, z0 - 0.4), q(x1, y, z1 - 0.4), q(x1, y, z1 + up), q(x0, y, z0 + up)], [0, s, 0])
        if (detail) { // the string's inner side and top
          const yi = y - s * 0.08
          poly(conc, [q(x0, yi, z0 - 0.05), q(x1, yi, z1 - 0.05), q(x1, yi, z1 + up), q(x0, yi, z0 + up)], [0, -s, 0])
          poly(conc, [q(x0, y, z0 + up), q(x1, y, z1 + up), q(x1, yi, z1 + up), q(x0, yi, z0 + up)], [0, 0, 1])
          for (const [x, z, o] of [[x0, z0, x0 - x1], [x1, z1, x1 - x0]]) poly(conc, [q(x, y, z), q(x, yi, z), q(x, yi, z + up), q(x, y, z + up)], [g * o, 0, 0])
        }
        if (detail) railing(q(x0, y, z0 + up), q(x1, y, z1 + up), q(x0, (y0 + y1) / 2, 0))
      }
      poly(conc, [q(x0, y0, z0 - 0.4), q(x1, y0, z1 - 0.4), q(x1, y1, z1 - 0.4), q(x0, y1, z0 - 0.4)], [0, 0, -1])
    }
    flight(11, TOP, 2.4, 38.4, -31.9, -30.6)
    flight(2.4, 38.4, 10.6, 43.24, -30.4, -29.05)
    const x0 = Math.min(g * 10.6, g * 13.4), x1 = Math.max(g * 10.6, g * 13.4)
    box(conc, x0, x1, -30.4, -28.9, 42.84, 43.24, detail ? 'xXyYtb' : 'xXytb')
    if (detail) railing([x0, -30.4, 43.24], [x1, -30.4, 43.24], [0, -29, 0])
    if (detail) railing([g * 13.4, -30.4, 43.24], [g * 13.4, -28.9, 43.24], [0, -29, 0])
    for (const y of [-30.2]) post(g * 13.2, y, TOP, 42.9)
    post(g * 10.9, -30.2, TOP, 42.9)
    for (const y of detail ? [-31.7, -29.3] : [-31.7]) post(g * 2.1, y, TOP, 38.05)
  }
  box(conc, -2.4, 2.4, -31.9, -29.05, 38.0, 38.4, 'xXyYtb')
  if (detail) railing([-2.4, -31.9, 38.4], [2.4, -31.9, 38.4], [0, -30, 0])
  // Railings on the old roof's edge over the recessed bays, and on the gallery (p49, p50).
  if (detail) {
    for (const [a, b] of [[[-T, -R - 1.1], [T, -R - 1.1]], [[R, -T], [R, -11.4]], [[R, 4.2], [R, T]], [[-R, -T], [-R, STAIR0]], [[-R, STAIR1], [-R, T]], [[-T, R + 1.1], [T, R + 1.1]]] as [XY, XY][]) railing([a[0], a[1], TOP], [b[0], b[1], TOP], [0, 0, 0])
    const mid = (T + W) / 2
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const run = (a: XY, b: XY) => railing([sx * a[0], sy * a[1], TOP], [sx * b[0], sy * b[1], TOP], [0, 0, 0])
      run([GALW, T], [GALW, mid - 2.6]); run([GALW, mid + 2.6], [GALW, GALW - 2.4]); run([GALW, GALW - 2.4], [GALW - 2.4, GALW])
      run([GALW - 2.4, GALW], [mid + 2.6, GALW]); run([mid - 2.6, GALW], [T, GALW])
    }
  }

  // The map's y = 0 is the lowest ground round the bunker. Lift everything
  // above the street by LIFT; the walls, shafts and posts run down to y = 0.
  for (const part of [conc, sage, win, steel, fol, grass]) for (let i = 1; i < part.pos.length; i += 3) if (Math.abs(part.pos[i]) > 1e-4) part.pos[i] += LIFT

  return { conc, sage, win, steel, fol, grass }
}

// ===== Materials ==============================================================
const inStairTower = (p: V3) => p[0] > 31.5 && p[0] < 38.3 && p[1] > -11.5 && p[1] < 4.3
const concLight = (p: V3, n: V3) => (inStairTower(p) ? 1 : n[2] > 0.6 ? 0.05 : 0.28)
const steelLight = (p: V3) => (inStairTower(p) ? 1 : 0.15)
const sageLight = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[2] > 40 + LIFT ? 0.55 : 0.3)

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
