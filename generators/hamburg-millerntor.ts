/**
 * Millerntor-Stadion, Hamburg-St. Pauli (Heiligengeistfeld): FC St. Pauli's
 * stadium, rebuilt stand by stand 2006-2015 (Südtribüne 2007-08 by agn
 * Niederberghaus & Partner; Haupttribüne 2010 by SHA Scheffler Helbich with
 * the Kita "Piraten-Nest" in the south-west corner; Gegengerade 2012-13;
 * Nordtribüne 2015). Built as it stands now. Original procedural geometry,
 * CC0-1.0, no textures.  bun generators/hamburg-millerntor.ts
 *
 * Writes models/hamburg-millerntor.glb (Low, <= 6,500 triangles) and
 * models/hamburg-millerntor.detail.glb (High, drawn from zoom 16): stepped
 * terraces with their aisles, windows per storey, the gallery columns at
 * their real count with rails and stairs, solar panels in rows, the
 * floodlight lamps one by one.
 *
 * Model frame: x east, y north, z up, metres, turned to bearing 24.6 (the
 * long edges of the pitch, OSM way/239069216, 24.61; not the orthophoto
 * grid, which is 0.78 deg off true north here). Model +y runs to the
 * Nordtribüne, +x to the Gegengerade, -x to the Haupttribüne, -y to the
 * Südtribüne. Anchor = the pitch centre (centroid of way/239069216),
 * 9.967747 E, 53.554583 N.
 *
 * What makes it the Millerntor, and how each is drawn
 * 1. Four separate, near-equal box stands tight round the pitch, all about
 *    21 m to the roof edge, each with a flat grey cantilever roof edged by a
 *    pale mint-green fascia over a ribbon of glazing. The corners are OPEN
 *    on three sides (NE, NW, SE: photos and the orthophoto show a gap
 *    between the roofs, the SE one with the video wall); only the south-
 *    west corner is closed, by a corner terrace under a fan of roof with
 *    the Kita in its outer curve. (The lead's assignment expected a closed
 *    bowl with a continuous roof; the evidence says otherwise and is
 *    followed.)
 * 2. The white steel space frame on the Gegengerade roof: four pyramids in
 *    a row, four legs from the bay corners to an apex 5.2 m over the roof
 *    with a king post; a diamond chain in plan, four peaks in elevation.
 * 3. The Gegengerade's east front: deep brick frame round two open gallery
 *    decks on red columns, with red stairs zig-zagging between them.
 * 4. Red-brown Hamburg brick on every outer wall; brick wedges under the
 *    rakes at the open stand ends, with glass end screens above them.
 * 5. The Nordtribüne's big pale-framed glazed box on its north front over
 *    a low annex with the mural wall; the Haupt- and Südtribüne's rear
 *    blocks with brick piers, glazed bays and a projecting glazed top
 *    storey over a mint soffit; the Süd's pair of arched brick towers, one
 *    with the club crest, in the middle of its south front.
 * Secondary: solar panels on the Haupttribüne roof (outer half), the
 * Nordtribüne's 2025-26 "Regenbogensolar" array (see doubts), floodlight
 * gantries on the Gegengerade and Haupttribüne roofs, brown-red seats with
 * grey terraces and aisles, the video wall in the south-east gap.
 *
 * Sources
 * - OSM: leisure=stadium way/381109520 (capacity 29,546); grandstands
 *   way/52698260 (Haupttribüne), way/52698258 (Gegengerade), way/34168814
 *   (Südtribüne), way/369968881 (Nordtribüne) and their building:part ways
 *   369968882-369968906; Kita way/299562968 (building=kindergarten, 5
 *   levels) in the south-west corner; building=stadium way/1244916875, the
 *   low annex on the north front; pitch way/239069216; video wall
 *   way/975630999. No heights are tagged.
 * - Orthophoto: Freie und Hansestadt Hamburg, LGV, "DOP Zeitreihe belaubt"
 *   2024, 20 cm (https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt),
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0), turned into
 *   this frame and measured: roofs Nord y 60..92.4, Süd y -60..-99.4
 *   (rear strip -91..-99 lower), Gegengerade x 41.3..78.7, Haupttribüne
 *   x -40..-63 (solar on -52..-63) with its lower rear strip to -72.4; the
 *   truss nodes at x 54/76 and y 61/31/0.4/-29.6/-59.6, crossings at x 64.7;
 *   floodlight gantries (Gegengerade y 29, -23 at the front edge;
 *   Haupttribüne y 34, -19); the SW corner roof fan and the Kita's roof.
 * - Ground: LGV Digitales Geländemodell DGM1 (WMS HH_WMS_DGM1,
 *   GetFeatureInfo, dl-de/by-2-0): pitch 20.6-20.8 m, east plaza 20.5-21.0,
 *   north 20.9, south 19.8, west (school side) 18.7. The pitch is at street
 *   level, so elevation 0.
 * - LoD2-DE (LGV): the API timed out twice and answered 502 three times;
 *   no LoD2 height was used.
 * - Published (de.wikipedia "Millerntor-Stadion", CC BY-SA 4.0): the
 *   rebuild dates, architects, the Kita as corner building between Süd- and
 *   Haupttribüne, the last old floodlight masts pulled down in November
 *   2014 (none are modelled).
 * - Photos (Wikimedia Commons), all EVIDENCE, opened and compared:
 *   - Arne Müseler, "2024 10 04 0847 12 arne mueseler 00006-Verbessert-RR
 *     (54231541249).jpg", "... 0849 50 ... 00016 ... (54231528743).jpg"
 *     (CC BY-SA 2.0), "Germany Hamburg millerntorstadion.jpg", "Germany
 *     hamburg millerntorstadion aerial.jpg" (CC BY-SA 3.0 de): the whole
 *     stadium from the air, from the south-east and north-west.
 *   - ElLutzo, "Millerntor-Stadion vom Bunker Feldstraße.jpg" (CC BY-SA
 *     4.0, 2024); Uwe Rohwedder, "Millerntorstadion vom Bunker.jpg" (CC BY-
 *     SA 4.0, 2024); Andrzej Otrębski, "Hamburg widok z bunkra 3.jpg" (CC
 *     BY-SA 4.0, September 2026): the north front, the NE and NW gaps, the
 *     roofs, the rainbow solar array.
 *   - Lalpino, "Millerntor-Stadion-lateral.jpg" (CC BY 4.0, 2025): the
 *     Gegengerade front, columns, fascia and truss.
 *   - Ajepbah, "Millerntor-Stadion (Hamburg-St. Pauli).Gegengerade.1.ajb.jpg",
 *     ".Gegengerade.3.ajb.jpg", ".Südtribüne.ajb.jpg", ".Südtribüne -
 *     Gegengerade.ajb.jpg", "Millerntorstadion (Hamburg-St. Pauli).phb.ajb.jpg"
 *     (CC BY-SA 3.0 de, 2013): the Gegengerade elevation (scaled, below),
 *     the stand ends with brick wedges and glass screens.
 *   - Daniel from Glasgow, "Millerntor-Stadion, Hamburg (30498803037).jpg",
 *     "(30498899787)", "(44714633464)", "(45387186402)", "(45439169441)"
 *     (CC BY 2.0, 2018): the SE gap, the crest towers, the Gegengerade
 *     galleries.
 *   - el_loko, "Millerntor Gegengerade 2016.jpg" (CC BY 4.0) and
 *     Vincenzo.togni, "The Millerntor Stadium in 2022 before a game between
 *     FC St. Pauli and 1. FC Magdeburg.jpg" (CC BY-SA 4.0): the inside, the
 *     roof gantries, the terraces.
 *   - Pauli-Pirat, "Nordtribüne FC St. Pauli.jpg" (CC BY-SA 4.0, 2015);
 *     JoachimKohler-HB, "Blick vom Michel nach Nordosten.jpg" (CC BY-SA
 *     4.0); Brian Kohn, "Millerntor-Stadion-SW.JPG" (CC BY-SA 3.0 de, night).
 *   https://commons.wikimedia.org/wiki/Category:Millerntor-Stadion
 *  No commercial imagery.
 *
 * Heights (no LoD2, no lidar): photo-scaled from the near-orthographic east
 * elevation Gegengerade.1.ajb (its roof 121 m long in the orthophoto, 7.86
 * px/m): fascia 20.3-21.4, glazing ribbon 16.8-20.3, gallery opening
 * 4.7-14.9, upper deck 9.6, truss apex 26.6. The Nordtribüne from the
 * bunker photos (scaled on its 80 m roof): the same eave within a metre,
 * glazed box 3.5-16.2. Haupt- and Südtribüne rear blocks 17.6 to their
 * parapet (estimated from the 2024 aerials against the roof edge, 5
 * storeys); Kita to the same (OSM 5 levels). Rakes from 1.4 m at the front
 * row to 16 m at the back, estimated from the inside photos; gantries 7 m
 * over the roof, estimated.
 *
 * Doubts
 * - The Nordtribüne roof carries a rainbow solar array since 2025-26 (the
 *   2026 photo; the 2024 orthophoto and 2024 photos show a plain grey roof).
 *   Drawn in its real order from the pitch outward (grey, orange, light
 *   green, blue, lilac, grey), colours sampled from that photo and a little
 *   deepened, since low evening light washes them out there; the two grey
 *   outer bands share the roof's material.
 * - Ten materials, four over STYLE.md's six: the four solar colours. The
 *   array is the roof's best-known mark and has no likeness in the other six.
 * - The mint fascia and the white steel share one pale mint material
 *   (six-material cap): the fascia reads paler and the truss a touch green.
 * - Seat colours are simplified to blocks: brown-red seats, grey terraces
 *   and aisles; the lettering in the seats is left out, as are all murals
 *   (plain pale panels where large) and signs.
 * - The Haupttribüne's west front pier rhythm (7.5 m) is read from one
 *   aerial; the Kita's facade from the orthophoto outline only.
 * - The map's terrain (Mapterhorn) is wrong here: it dips 4-5 m into a bowl
 *   at the pitch and carries the Haupttribüne as an 11-15 m hump. DGM1
 *   shows the site level; the model is true to DGM1 and photos, so on the
 *   map its outer walls may stand partly in that false terrain.
 * - Night: the glazing ribbons, glazed boxes, windows and the gantry lamp
 *   faces are `window`; the terraces and the roof soffits carry floodlight.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar } from './milan-san-siro'
import { face as face0, vadd, vmul, vlerp, nrm3 } from './seoul-world-cup-stadium'

/** face(), with repeated corners dropped first, so its winding test never sees a zero-length edge. */
function face(p: Part, pts: V3[], n: V3) {
  const ring = pts.filter((a, i) => { const b = pts[(i + pts.length - 1) % pts.length]; return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-6 })
  if (ring.length >= 3) face0(p, ring, n)
}

const BEARING = 24.6
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const E = 0.06 // stand-off for every panel on a surface

// Heights
const ZF = 1.4 // front row of the terraces
const ZR = 16 // back row
const RIB0 = 16.8 // glazing ribbon
const SOFFIT = 20.3 // roof underside at its edges
const ROOF = 21.4 // fascia top
const ROOF_TOP = 21.25 // the roof sheet, just under the fascia's top edge
const BLOCK = 17.6 // Haupt/Süd rear blocks and the Kita
const APEX = 26.6

type XY = [number, number]
type Side = {
  name: 'east' | 'north' | 'west' | 'south'
  n: XY // outward
  t: XY // along, n turned +90
  d: number // front plane, from the pitch centre
  u0: number
  u1: number
  R: number // depth of the terrace
  rb: number // the stand roof's back edge
  V: number // outer facade
  open0: boolean // an open (end-walled) end at u0
  open1: boolean
}

const SIDES: Side[] = [
  { name: 'east', n: [1, 0], t: [0, 1], d: 40.5, u0: -59.6, u1: 61, R: 23, rb: 38.5, V: 38.5, open0: true, open1: true },
  { name: 'north', n: [0, 1], t: [-1, 0], d: 59.8, u0: -40, u1: 40, R: 23, rb: 32.6, V: 32.6, open0: true, open1: true },
  { name: 'west', n: [-1, 0], t: [0, -1], d: 40.6, u0: -59.6, u1: 59.4, R: 22.4, rb: 22.4, V: 31.4, open0: true, open1: false },
  { name: 'south', n: [0, -1], t: [1, 0], d: 59.4, u0: -40.6, u1: 40, R: 27, rb: 31.6, V: 39.4, open0: false, open1: true },
]

/** A point in a side's frame: u along, v out from the front plane, z up. */
const W = (s: Side, u: number, v: number, z: number): V3 => [s.t[0] * u + s.n[0] * (s.d + v), s.t[1] * u + s.n[1] * (s.d + v), z]
/** A direction in a side's frame. */
const Wn = (s: Side, du: number, dv: number, dz: number): V3 => [s.t[0] * du + s.n[0] * dv, s.t[1] * du + s.n[1] * dv, dz]
/** A quad in a side's frame, [u, v, z] corners, with its outward hint. */
function q(p: Part, s: Side, pts: [number, number, number][], n: [number, number, number]) {
  face(p, pts.map(([u, v, z]) => W(s, u, v, z)), Wn(s, n[0], n[1], n[2]))
}
/** A closed box in a side's frame. `skip` leaves faces off: 'b' bottom, 't' top, 'i' inner (-v), 'o' outer (+v), 'l' u0, 'r' u1. */
function sbox(p: Part, s: Side, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, skip = '') {
  if (!skip.includes('i')) q(p, s, [[u0, v0, z0], [u1, v0, z0], [u1, v0, z1], [u0, v0, z1]], [0, -1, 0])
  if (!skip.includes('o')) q(p, s, [[u0, v1, z0], [u1, v1, z0], [u1, v1, z1], [u0, v1, z1]], [0, 1, 0])
  if (!skip.includes('l')) q(p, s, [[u0, v0, z0], [u0, v1, z0], [u0, v1, z1], [u0, v0, z1]], [-1, 0, 0])
  if (!skip.includes('r')) q(p, s, [[u1, v0, z0], [u1, v1, z0], [u1, v1, z1], [u1, v0, z1]], [1, 0, 0])
  if (!skip.includes('t')) q(p, s, [[u0, v0, z1], [u1, v0, z1], [u1, v1, z1], [u0, v1, z1]], [0, 0, 1])
  if (!skip.includes('b')) q(p, s, [[u0, v0, z0], [u1, v0, z0], [u1, v1, z0], [u0, v1, z0]], [0, 0, -1])
}
/** A world axis-aligned closed box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const c = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  const a = c(z0), b = c(z1)
  const n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  for (let k = 0; k < 4; k++) face(p, [a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]], n[k])
  face(p, b, UP)
  face(p, a, DOWN)
}
/** The terrace's height at depth v. */
const rake = (s: Side, v: number) => ZF + ((ZR - ZF) * v) / s.R

function build(detail: boolean) {
  const brick = new Part(), pale = new Part(), roof = new Part(), win = new Part(), red = new Part(), slate = new Part()
  const peach = new Part(), lime = new Part(), sky = new Part(), lilac = new Part() // the rainbow solar array

  // =================================================================== stands
  for (const s of SIDES) {
    const { u0, u1, R, rb, V } = s
    const fullRoof = rb >= V

    // ---- the terrace
    // Seat colours by depth: brown-red seats, grey standing terraces.
    const seatFrom = s.name === 'west' ? 0 : s.name === 'north' ? 0.45 : s.name === 'east' ? 0.55 : 2
    const redBands: [number, number][] = s.name === 'south' ? [[0.42, 0.5], [0.78, 0.86]] : [[seatFrom, 1]]
    const isRed = (f: number) => redBands.some(([a, b]) => f >= a && f < b)
    const aisle = 1.3, block = detail ? 11 : 14
    {
      // stepped rows (8 broad tiers in the low model), each split into seat blocks and grey aisles
      const rows = detail ? Math.round(R / 0.8) : 8
      const cutsU: number[] = [u0]
      for (let u = u0 + block; u < u1 - 4; u += block) cutsU.push(u - aisle / 2, u + aisle / 2)
      cutsU.push(u1)
      for (let k = 0; k < rows; k++) {
        const v0 = (k * R) / rows, v1 = ((k + 1) * R) / rows
        const z0 = rake(s, v0), z1 = rake(s, v1)
        const rowRed = isRed((k + 0.5) / rows)
        for (let j = 0; j + 1 < cutsU.length; j++) {
          const a = cutsU[j], b = cutsU[j + 1]
          const p = j % 2 === 1 || !rowRed ? roof : red
          // riser, then tread
          q(p, s, [[a, v0, z0], [b, v0, z0], [b, v0, z1], [a, v0, z1]], [0, -1, 0])
          q(p, s, [[a, v0, z1], [b, v0, z1], [b, v1, z1], [a, v1, z1]], [0, 0, 1])
        }
        // the steps' ends sit on the open ends' glass screens, which close their profile
      }
    }
    // the low wall to the pitch
    q(roof, s, [[u0, 0, 0], [u1, 0, 0], [u1, 0, ZF], [u0, 0, ZF]], [0, -1, 0])

    // ---- the inner back wall over the top row: boxes and windows
    q(win, s, [[u0, R, ZR], [u1, R, ZR], [u1, R, SOFFIT], [u0, R, SOFFIT]], [0, -1, 0])
    if (detail)
      for (let u = u0 + 4; u < u1 - 1; u += 4) sbox(pale, s, u - 0.2, u + 0.2, R - 0.3, R, ZR, SOFFIT, 'bo')

    // ---- the rear block
    const top = fullRoof ? RIB0 : BLOCK
    // outer brick wall; the east front has its galleries cut out (below)
    if (s.name !== 'east') q(brick, s, [[u0, V, 0], [u1, V, 0], [u1, V, top], [u0, V, top]], [0, 1, 0])
    if (!fullRoof) {
      // flat roof of the rear block behind the stand roof, and its parapet
      q(roof, s, [[u0, rb, BLOCK], [u1, rb, BLOCK], [u1, V, BLOCK], [u0, V, BLOCK]], [0, 0, 1])
      // the glazing over it, at the stand roof's back edge
      q(win, s, [[u0, rb, BLOCK], [u1, rb, BLOCK], [u1, rb, SOFFIT], [u0, rb, SOFFIT]], [0, 1, 0])
    } else {
      q(win, s, [[u0, V, RIB0], [u1, V, RIB0], [u1, V, SOFFIT], [u0, V, SOFFIT]], [0, 1, 0])
      // mullions in the ribbon
      const step = detail ? 3.7 : 7.4
      for (let u = u0 + step; u < u1 - 1; u += step) sbox(pale, s, u - 0.12, u + 0.12, V, V + E + 0.04, RIB0, SOFFIT, 'ib')
    }
    // the ribbon's sill: a pale band where brick meets glass (the rear blocks have their parapet instead)
    if (fullRoof) sbox(pale, s, u0, u1, V, V + 0.25, RIB0 - 0.35, RIB0, 'i')

    // ---- the roof: a closed slab, sheet on top, soffit under, fascia round
    {
      const va = -0.6, vb = fullRoof ? V + 0.4 : rb + 0.3
      const ua = s.open0 ? u0 - 0.4 : u0, ub = s.open1 ? u1 + 0.4 : u1
      // fascia band all round (the closed corner's joins are drawn by the corner)
      q(pale, s, [[ua, va, SOFFIT], [ub, va, SOFFIT], [ub, va, ROOF], [ua, va, ROOF]], [0, -1, 0])
      q(pale, s, [[ua, vb, SOFFIT], [ub, vb, SOFFIT], [ub, vb, ROOF], [ua, vb, ROOF]], [0, 1, 0])
      if (s.open0) q(pale, s, [[ua, va, SOFFIT], [ua, vb, SOFFIT], [ua, vb, ROOF], [ua, va, ROOF]], [-1, 0, 0])
      if (s.open1) q(pale, s, [[ub, va, SOFFIT], [ub, vb, SOFFIT], [ub, vb, ROOF], [ub, va, ROOF]], [1, 0, 0])
      q(roof, s, [[ua, va, ROOF_TOP], [ub, va, ROOF_TOP], [ub, vb, ROOF_TOP], [ua, vb, ROOF_TOP]], [0, 0, 1])
      // the fascia's top lip, so the sheet doesn't show its edge
      q(pale, s, [[ua, va, ROOF], [ub, va, ROOF], [ub, va + 0.5, ROOF], [ua, va + 0.5, ROOF]], [0, 0, 1])
      q(slate, s, [[ua, va, SOFFIT], [ub, va, SOFFIT], [ub, vb, SOFFIT], [ua, vb, SOFFIT]], [0, 0, -1])
      if (detail) {
        // the cantilever girders under the roof, every 7.4 m
        for (let u = u0 + 3.7; u < u1; u += 7.4) sbox(pale, s, u - 0.25, u + 0.25, va + 0.3, R - 0.1, SOFFIT - 1.6, SOFFIT, 'to')
      }
    }

    // ---- open ends: brick wedge under the terrace, glass screen above it
    for (const [open, u, dir] of [[s.open0, u0, -1], [s.open1, u1, 1]] as [boolean, number, number][]) {
      if (!open) continue
      const n: [number, number, number] = [dir, 0, 0]
      // brick: the wedge under the slope, then the rear block
      q(brick, s, [[u, 0, 0], [u, R, 0], [u, R, ZR], [u, 0, ZF]], n)
      q(brick, s, [[u, R, 0], [u, V, 0], [u, V, top], [u, R, top]], n)
      // glass end screen over the back two thirds of the slope, both faces
      const vg = 0.3 * R
      const screen: [number, number, number][] = [[u, vg, rake(s, vg)], [u, R, ZR], [u, R, SOFFIT], [u, vg, SOFFIT]]
      q(win, s, screen, n)
      q(win, s, screen.map(([a, b, c]) => [a - dir * 0.08, b, c]), [-dir, 0, 0])
      // the ribbon round the end of the rear block
      if (fullRoof) q(win, s, [[u, R, RIB0], [u, V, RIB0], [u, V, SOFFIT], [u, R, SOFFIT]], n)
      else q(win, s, [[u, R, BLOCK], [u, rb, BLOCK], [u, rb, SOFFIT], [u, R, SOFFIT]], n)
      // a pale frame round the screen
      sbox(pale, s, u - (dir < 0 ? 0.3 : 0), u + (dir > 0 ? 0.3 : 0), vg - 0.3, vg, rake(s, vg), SOFFIT, 'b')
      // windows in the wedge's rear block
      for (const [z0, z1] of [[1.2, 3.4], [6, 8.4], [10.5, 12.9]] as [number, number][]) {
        const vv = (R + V) / 2
        q(win, s, [[u + dir * E, vv - 2.5, z0], [u + dir * E, vv + 2.5, z0], [u + dir * E, vv + 2.5, z1], [u + dir * E, vv - 2.5, z1]], n)
      }
    }
  }
  // =================================================================== Gegengerade (east)
  {
    const s = SIDES[0], { u0, u1, V } = s
    const ua = u0 + 3, ub = u1 - 3, D = 5 // the gallery recess, 5 m deep
    // brick frame round the recess
    q(brick, s, [[u0, V, 0], [u1, V, 0], [u1, V, 4.7], [u0, V, 4.7]], [0, 1, 0])
    q(brick, s, [[u0, V, 14.9], [u1, V, 14.9], [u1, V, RIB0], [u0, V, RIB0]], [0, 1, 0])
    q(brick, s, [[u0, V, 4.7], [ua, V, 4.7], [ua, V, 14.9], [u0, V, 14.9]], [0, 1, 0])
    q(brick, s, [[ub, V, 4.7], [u1, V, 4.7], [u1, V, 14.9], [ub, V, 14.9]], [0, 1, 0])
    // the recess: back wall (the stand's underside), floor, ceiling, sides
    q(slate, s, [[ua, V - D, 4.7], [ub, V - D, 4.7], [ub, V - D, 14.9], [ua, V - D, 14.9]], [0, 1, 0])
    q(roof, s, [[ua, V - D, 4.7], [ub, V - D, 4.7], [ub, V, 4.7], [ua, V, 4.7]], [0, 0, 1])
    q(slate, s, [[ua, V - D, 14.9], [ub, V - D, 14.9], [ub, V, 14.9], [ua, V, 14.9]], [0, 0, -1])
    q(brick, s, [[ua, V - D, 4.7], [ua, V, 4.7], [ua, V, 14.9], [ua, V - D, 14.9]], [1, 0, 0])
    q(brick, s, [[ub, V - D, 4.7], [ub, V, 4.7], [ub, V, 14.9], [ub, V - D, 14.9]], [-1, 0, 0])
    // the upper deck, its pale edge and the rails on both decks
    sbox(roof, s, ua, ub, V - D, V - 0.5, 9.2, 9.6, 'ilr')
    sbox(pale, s, ua, ub, V - 0.5, V - 0.3, 9.0, 9.6, 'lr')
    const cols = 16
    const colU = Array.from({ length: cols }, (_, k) => ua + 2 + ((ub - ua - 4) * k) / (cols - 1))
    for (const z of [4.7, 9.6]) {
      if (detail) {
        sbox(pale, s, ua, ub, V - 0.62, V - 0.48, z + 1.0, z + 1.12, 'lr')
        for (let u = ua + 1.5; u < ub; u += 1.5) if (colU.every((c) => Math.abs(c - u) > 0.7)) sbox(pale, s, u - 0.05, u + 0.05, V - 0.6, V - 0.5, z, z + 1.0, 'tb')
      } else sbox(pale, s, ua, ub, V - 0.62, V - 0.5, z + 0.75, z + 1.05, 'lr')
    }
    // red columns: 16 in the opening (7.4 m apart), on the facade line
    for (const u of colU) {
      sbox(red, s, u - 0.4, u + 0.4, V - 0.9, V - 0.1, 4.7, 14.9, 'tb')
    }
    // red stairs, zig-zag between the decks (and down to the ground in detail)
    for (let k = 0; k < 6; k++) {
      const uc = ua + 10 + ((ub - ua - 20) * k) / 5
      const dir = k % 2 ? 1 : -1
      bar(red, W(s, uc - dir * 3.2, V - 2.6, 4.9), W(s, uc + dir * 3.2, V - 2.6, 9.4), 1.4, 0.35, UP, true)
      bar(red, W(s, uc + dir * 3.2, V - 4.0, 9.8), W(s, uc - dir * 3.2, V - 4.0, 14.6), 1.4, 0.35, UP, true)
      // outside flights from the plaza up to the first deck
      bar(red, W(s, uc - dir * 6, V + 1.2, 0.15), W(s, uc - dir * 0.8, V + 1.2, 4.6), 1.4, 0.3, UP, true)
      sbox(red, s, uc - dir * 0.8 - 0.7, uc - dir * 0.8 + 0.7, V, V + 1.9, 4.3, 4.6, '')
      if (detail) {
        for (const side of [-0.62, 0.62]) bar(pale, W(s, uc - dir * 6, V + 1.2 + side, 1.1), W(s, uc - dir * 0.8, V + 1.2 + side, 5.5), 0.08, 0.08, UP, true)
      }
    }
    // ground floor: doors and windows between brick
    for (let k = 0; k < 15; k++) {
      const uc = u0 + 6 + ((u1 - u0 - 12) * k) / 14
      q(win, s, [[uc - 2.6, V + E, 0.3], [uc + 2.6, V + E, 0.3], [uc + 2.6, V + E, 2.8], [uc - 2.6, V + E, 2.8]], [0, 1, 0])
    }
    // pale band of banners under the upper deck rail (the rainbow ad band is left out)
    // the space frame on the roof
    const nodes = [-59.6, -29.5, 0.4, 30.5, 61]
    const vf = 13.5, vb = 35.5, vm = 24.5, zr = ROOF_TOP + 0.15
    const tube = detail ? 0.6 : 1.0
    for (let k = 0; k < 4; k++) {
      const a = nodes[k], b = nodes[k + 1], m = (a + b) / 2
      const apex = W(s, m, vm, APEX)
      for (const [u, v] of [[a, vf], [a, vb], [b, vf], [b, vb]] as XY[]) bar(pale, W(s, u, v, zr), apex, tube, tube, UP, true)
      bar(pale, W(s, m, vm, zr), apex, tube * 0.8, tube * 0.8, Wn(s, 1, 0, 0), true)
      // shoes on the roof
      for (const [u, v] of [[a, vf], [a, vb], [b, vf], [b, vb]] as XY[]) sbox(pale, s, u - 0.6, u + 0.6, v - 0.6, v + 0.6, ROOF_TOP, zr + 0.3, 'b')
      // ties along the roof between the feet, front and back, and across under the apex
      const tie = detail ? 0.3 : 0.5
      bar(pale, W(s, a, vf, zr + 0.25), W(s, b, vf, zr + 0.25), tie, tie, UP, true)
      bar(pale, W(s, a, vb, zr + 0.25), W(s, b, vb, zr + 0.25), tie, tie, UP, true)
      bar(pale, W(s, m, vf, zr + 0.25), W(s, m, vb, zr + 0.25), tie, tie, UP, true)
    }
  }

  // =================================================================== Nordtribüne
  {
    const s = SIDES[1], { V } = s
    // the glazed box: pale frame standing 0.4 m proud, glass inside
    const bu0 = -36, bu1 = 38, z0 = 3.5, z1 = 16.2, F = 0.9
    q(win, s, [[bu0, V + E, z0], [bu1, V + E, z0], [bu1, V + E, z1], [bu0, V + E, z1]], [0, 1, 0])
    sbox(pale, s, bu0 - F, bu1 + F, V, V + 0.45, z1, z1 + F, 'i')
    sbox(pale, s, bu0 - F, bu1 + F, V, V + 0.45, z0 - F, z0, 'i')
    sbox(pale, s, bu0 - F, bu0, V, V + 0.45, z0, z1, 'itb')
    sbox(pale, s, bu1, bu1 + F, V, V + 0.45, z0, z1, 'itb')
    const bays = 10
    for (let k = 1; k < bays; k++) {
      const u = bu0 + ((bu1 - bu0) * k) / bays
      sbox(pale, s, u - 0.3, u + 0.3, V, V + 0.3, z0, z1, 'itb')
    }
    if (detail) {
      // floor lines inside the box, and the slab edges
      for (const z of [7.6, 11.9]) sbox(slate, s, bu0, bu1, V, V + 0.2, z - 0.3, z + 0.3, 'ilr')
    }
    // the low annex with the mural wall (OSM way/1244916875): x -40..19
    const a0 = -19, a1 = 40, a2 = V + 3.4
    sbox(brick, s, a0, a1, V, a2, 0, 3.6, 'ib')
    q(pale, s, [[a0 + 0.5, a2 + E, 0.4], [a1 - 0.5, a2 + E, 0.4], [a1 - 0.5, a2 + E, 3.2], [a0 + 0.5, a2 + E, 3.2]], [0, 1, 0])
    q(roof, s, [[a0 + 0.3, V, 3.6 + E], [a1 - 0.3, V, 3.6 + E], [a1 - 0.3, a2 - 0.3, 3.6 + E], [a0 + 0.3, a2 - 0.3, 3.6 + E]], [0, 0, 1])
    // ground-floor doors on the east part
    for (const u of [-34, -28]) q(win, s, [[u - 2, V + E, 0.2], [u + 2, V + E, 0.2], [u + 2, V + E, 2.8], [u - 2, V + E, 2.8]], [0, 1, 0])
    // the rainbow solar array (2025-26), six bands, from the pitch outward
    const bands: Part[] = [roof, peach, lime, sky, lilac, roof]
    const va = 1.5, vb = V - 1.5
    for (let k = 0; k < bands.length; k++) {
      const a = va + ((vb - va) * k) / bands.length, b = va + ((vb - va) * (k + 1)) / bands.length
      if (!detail) q(bands[k], s, [[-38, a, ROOF_TOP + 0.25], [38, a, ROOF_TOP + 0.25], [38, b, ROOF_TOP + 0.25], [-38, b, ROOF_TOP + 0.25]], [0, 0, 1])
      else for (let u = -38; u < 38 - 0.1; u += 4) sbox(bands[k], s, u + 0.1, u + 3.9, a + 0.1, b - 0.1, ROOF_TOP + 0.08, ROOF_TOP + 0.3, 'b')
    }
  }

  // =================================================================== the rear fronts of Haupt- and Südtribüne
  for (const s of [SIDES[2], SIDES[3]]) {
    const { u0, u1, V } = s
    // projecting glazed top storey with a mint soffit
    const P = 1.4, zt0 = 14.2
    sbox(win, s, u0, u1, V, V + P, zt0, BLOCK, 'itb')
    q(pale, s, [[u0, V, zt0], [u1, V, zt0], [u1, V + P, zt0], [u0, V + P, zt0]], [0, 0, -1])
    sbox(pale, s, u0, u1, V, V + P + 0.1, BLOCK, BLOCK + 0.7, 'i')
    // brick piers and glazed bays below it
    const bay = 7.5
    const n = Math.round((u1 - u0) / bay)
    for (let k = 0; k < n; k++) {
      const a = u0 + ((u1 - u0) * k) / n, b = u0 + ((u1 - u0) * (k + 1)) / n
      const ca = a + 1.6, cb = b - 1.6
      if (s.name === 'south' && cb > -9 && ca < 9) continue // the tower pair
      if (detail) {
        for (const [z0, z1] of [[0.4, 3.4], [4.4, 6.9], [7.9, 10.4], [11.2, 13.7]] as [number, number][]) {
          const w = (cb - ca) / 2
          for (let j = 0; j < 2; j++) q(win, s, [[ca + j * w + 0.15, V + E, z0], [ca + (j + 1) * w - 0.15, V + E, z0], [ca + (j + 1) * w - 0.15, V + E, z1], [ca + j * w + 0.15, V + E, z1]], [0, 1, 0])
        }
        // pale spandrels between the storeys
        for (const z of [3.9, 7.4, 10.8]) sbox(pale, s, ca, cb, V, V + 0.15, z - 0.3, z + 0.3, 'ib')
      } else {
        q(win, s, [[ca, V + E, 0.4], [cb, V + E, 0.4], [cb, V + E, 6.9], [ca, V + E, 6.9]], [0, 1, 0])
        q(win, s, [[ca, V + E, 7.9], [cb, V + E, 7.9], [cb, V + E, 13.7], [ca, V + E, 13.7]], [0, 1, 0])
      }
    }
    // plant boxes on the rear block's flat roof (the 2024 aerials), detail only
    if (detail)
      for (let k = 0; k < 9; k++) {
        const u = u0 + 8 + ((u1 - u0 - 16) * k) / 8, v = s.rb + 2 + (k % 3) * 1.8
        sbox(k % 2 ? pale : roof, s, u - 1.1, u + 1.1, v, v + 1.4, BLOCK, BLOCK + 1.3, 'b')
      }
  }
  // Südtribüne: its west end beyond the Kita, then the pair of arched brick towers with the crest
  {
    const s = SIDES[3], { V } = s
    q(brick, s, [[s.u0, 32.4, 0], [s.u0, V, 0], [s.u0, V, BLOCK], [s.u0, 32.4, BLOCK]], [-1, 0, 0])
    for (const [z0, z1] of [[4.4, 6.9], [11.2, 13.7]] as XY[]) q(win, s, [[s.u0 - E, 34.5, z0], [s.u0 - E, 37.5, z0], [s.u0 - E, 37.5, z1], [s.u0 - E, 34.5, z1]], [-1, 0, 0])
    const TP = 2.9, TOP = 19.6, NA = detail ? 10 : 6
    for (const [a, b] of [[-7.4, -2.4], [2.6, 7.6]] as XY[]) {
      sbox(brick, s, a, b, V, V + TP, 0, TOP, 'ib')
      sbox(pale, s, a - 0.1, b + 0.1, V, V + TP + 0.1, TOP, TOP + 0.4, 'i')
      // a tall window with a semicircular head
      const c = (a + b) / 2, r = (b - a) / 2 - 0.8, zs = 15.2 - r
      const pts: [number, number, number][] = [[c - r, V + TP + E, 2.5], [c + r, V + TP + E, 2.5]]
      for (let k = 0; k <= NA; k++) {
        const t = (k / NA) * Math.PI
        pts.push([c + r * Math.cos(t), V + TP + E, zs + r * Math.sin(t)])
      }
      q(win, s, pts, [0, 1, 0])
      // brick string courses (dark band) in detail
      if (detail) for (const z of [7.2, 11.4]) sbox(slate, s, a, b, V + TP, V + TP + 0.12, z, z + 0.4, 'ib')
    }
    // the glazed bay between the towers, the red awning
    sbox(win, s, -2.4, 2.6, V, V + 1.6, 0, 16.4, 'ilrb')
    sbox(pale, s, -2.4, 2.6, V, V + 1.7, 16.4, 16.9, 'ilr')
    sbox(red, s, -2.2, 2.4, V + 1.6, V + 3.4, 3.1, 3.4, '')
    // the crest: a pale disc with a red centre on the west tower
    {
      const c: XY = [-4.9, 12.9], r = 1.9, N = detail ? 16 : 10
      const disc = (p: Part, rr: number, off: number) => {
        const pts: [number, number, number][] = []
        for (let k = 0; k < N; k++) {
          const t = (k / N) * Math.PI * 2
          pts.push([c[0] + rr * Math.cos(t), V + TP + off, c[1] + rr * Math.sin(t)])
        }
        q(p, s, pts, [0, 1, 0])
      }
      disc(pale, r, 0.24)
      disc(red, r * 0.6, 0.32)
    }
  }
  // Haupttribüne: two floodlight gantries; Gegengerade: two at the front edge
  const gantry = (s: Side, u: number, v: number) => {
    const z0 = ROOF_TOP, zt = ROOF_TOP + 7, w = 5.2
    // the lamp bar facing the pitch, and two legs with back struts
    sbox(pale, s, u - w, u + w, v - 0.6, v + 0.6, zt - 0.4, zt + 0.4, '')
    for (const du of [-w + 0.6, w - 0.6]) {
      bar(pale, W(s, u + du, v, z0), W(s, u + du, v, zt - 0.4), detail ? 0.35 : 0.5, detail ? 0.35 : 0.5, Wn(s, 0, 1, 0), true)
      bar(pale, W(s, u + du, v + 5, z0), W(s, u + du, v + 0.3, zt - 0.4), detail ? 0.3 : 0.45, detail ? 0.3 : 0.45, UP, true)
    }
    if (detail) {
      for (let k = 0; k < 8; k++) {
        const uc = u - w + 0.7 + ((2 * w - 1.4) * k) / 7
        sbox(slate, s, uc - 0.5, uc + 0.5, v - 1.2, v - 0.6, zt - 0.1, zt + 0.9, '')
        q(win, s, [[uc - 0.45, v - 1.2 - E, zt], [uc + 0.45, v - 1.2 - E, zt], [uc + 0.45, v - 1.2 - E, zt + 0.8], [uc - 0.45, v - 1.2 - E, zt + 0.8]], [0, -1, 0])
      }
    } else {
      sbox(slate, s, u - w + 0.3, u + w - 0.3, v - 1.3, v - 0.6, zt - 0.1, zt + 1, '')
      q(win, s, [[u - w + 0.4, v - 1.3 - E, zt], [u + w - 0.4, v - 1.3 - E, zt], [u + w - 0.4, v - 1.3 - E, zt + 0.9], [u - w + 0.4, v - 1.3 - E, zt + 0.9]], [0, -1, 0])
    }
  }
  gantry(SIDES[0], 29, 2.5)
  gantry(SIDES[0], -23, 2.5)
  gantry(SIDES[2], -34, 7.5)
  gantry(SIDES[2], 19, 7.5)

  // Haupttribüne solar panels on the outer half of the roof
  {
    const s = SIDES[2]
    const va = 11.5, vb = s.R - 0.6
    if (!detail) q(slate, s, [[s.u0 + 0.8, va, ROOF_TOP + 0.2], [s.u1 - 0.8, va, ROOF_TOP + 0.2], [s.u1 - 0.8, vb, ROOF_TOP + 0.2], [s.u0 + 0.8, vb, ROOF_TOP + 0.2]], [0, 0, 1])
    else for (let u = s.u0 + 0.8; u < s.u1 - 2.6; u += 2.5) sbox(slate, s, u, u + 2.2, va, vb, ROOF_TOP + 0.08, ROOF_TOP + 0.3, 'b')
  }

  // =================================================================== the closed south-west corner
  {
    const P0: XY = [-40.6, -59.4]
    const H = SIDES[2], S = SIDES[3]
    const N = detail ? 10 : 5
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    const ray = (t: number): XY => { const th = Math.PI + (t * Math.PI) / 2; return [Math.cos(th), Math.sin(th)] }
    const at = (t: number, v: number, z: number): V3 => { const d = ray(t); return [P0[0] + d[0] * v, P0[1] + d[1] * v, z] }
    const Rt = (t: number) => lerp(H.R, S.R, t)
    const rbt = (t: number) => lerp(H.rb, S.rb, t)
    const zr = (t: number, v: number) => ZF + ((ZR - ZF) * v) / Rt(t)
    // the corner terrace: a fan of seats
    for (let k = 0; k < N; k++) {
      const a = k / N, b = (k + 1) / N
      if (!detail) {
        face(red, [at(a, 0, ZF), at(a, Rt(a), ZR), at(b, Rt(b), ZR), at(b, 0, ZF)], [0, 0, 1])
      } else {
        const rows = 30
        for (let r = 0; r < rows; r++) {
          const f0 = r / rows, f1 = (r + 1) / rows
          const z1 = ZF + (ZR - ZF) * f1, z0 = ZF + (ZR - ZF) * f0
          const A0 = at(a, Rt(a) * f0, 0), B0 = at(b, Rt(b) * f0, 0), A1 = at(a, Rt(a) * f1, 0), B1 = at(b, Rt(b) * f1, 0)
          const cz = (p: V3, z: number): V3 => [p[0], p[1], z]
          const out = nrm3([(A0[0] + B0[0]) / 2 - P0[0], (A0[1] + B0[1]) / 2 - P0[1], 0])
          face(red, [cz(A0, z0), cz(B0, z0), cz(B0, z1), cz(A0, z1)], vmul(out, -1))
          face(red, [cz(A0, z1), cz(B0, z1), cz(B1, z1), cz(A1, z1)], UP)
        }
      }
      // the inner back wall (boxes) and the outer ribbon
      const d = nrm3([(ray(a)[0] + ray(b)[0]) / 2, (ray(a)[1] + ray(b)[1]) / 2, 0])
      face(win, [at(a, Rt(a), ZR), at(b, Rt(b), ZR), at(b, Rt(b), SOFFIT), at(a, Rt(a), SOFFIT)], vmul(d, -1))
      face(win, [at(a, rbt(a), BLOCK), at(b, rbt(b), BLOCK), at(b, rbt(b), SOFFIT), at(a, rbt(a), SOFFIT)], d)
      // the roof fan: sheet, soffit, fascia on the back
      const ra = rbt(a) + 0.3, rb2 = rbt(b) + 0.3
      face(roof, [at(a, 0, ROOF_TOP), at(a, ra, ROOF_TOP), at(b, rb2, ROOF_TOP), at(b, 0, ROOF_TOP)], UP)
      face(slate, [at(a, 0, SOFFIT), at(a, ra, SOFFIT), at(b, rb2, SOFFIT), at(b, 0, SOFFIT)], DOWN)
      face(pale, [at(a, ra, SOFFIT), at(b, rb2, SOFFIT), at(b, rb2, ROOF), at(a, ra, ROOF)], d)
    }
    // the corner roof's front: a pale edge from the Haupt roof's corner to the Süd roof's
    {
      const A: V3 = [P0[0] + 0.6, P0[1], 0], B: V3 = [P0[0], P0[1] + 0.6, 0]
      const n = nrm3([1, 1, 0])
      face(pale, [[A[0], A[1] - 0.4, SOFFIT], [B[0] + 0.4, B[1], SOFFIT], [B[0] + 0.4, B[1], ROOF], [A[0], A[1] - 0.4, ROOF]], n)
      face(roof, [[A[0], A[1] - 0.4, ROOF_TOP], [P0[0], P0[1], ROOF_TOP], [B[0] + 0.4, B[1], ROOF_TOP]], UP)
      face(slate, [[A[0], A[1] - 0.4, SOFFIT], [P0[0], P0[1], SOFFIT], [B[0] + 0.4, B[1], SOFFIT]], DOWN)
    }
    // the Kita "Piraten-Nest": from the roof's back curve out to the OSM outline
    const outer: XY[] = [[-71.8, -62.9], [-70.9, -66.5], [-69.2, -74.1], [-64.7, -81.7], [-57.6, -87.5], [-48.2, -92], [-40.6, -92]]
    // inner curve, sampled to match: the roof's back edge
    const M = outer.length - 1
    const inner: V3[] = outer.map((_, k) => { const t = k / M; return at(t, rbt(t), 0) })
    // the outer start meets the Haupt rear block at y -59.4..-62.9
    const outerFull: XY[] = [[-72, -59.4], ...outer]
    const innerFull: V3[] = [at(0, H.rb, 0), ...inner]
    const L = outerFull.length
    const KT = BLOCK
    for (let k = 0; k + 1 < L; k++) {
      const o0 = outerFull[k], o1 = outerFull[k + 1]
      const i0 = innerFull[k], i1 = innerFull[k + 1]
      const n: V3 = [o1[1] - o0[1], -(o1[0] - o0[0]), 0]
      const d = nrm3(n)
      // make it face away from the pitch corner
      const mid: XY = [(o0[0] + o1[0]) / 2 - P0[0], (o0[1] + o1[1]) / 2 - P0[1]]
      const out = d[0] * mid[0] + d[1] * mid[1] > 0 ? d : vmul(d, -1)
      face(brick, [[o0[0], o0[1], 0], [o1[0], o1[1], 0], [o1[0], o1[1], KT], [o0[0], o0[1], KT]], out)
      // the deck (the roof playground)
      face(roof, [[i0[0], i0[1], KT], [i1[0], i1[1], KT], [o1[0], o1[1], KT], [o0[0], o0[1], KT]], UP)
      // parapet with its fence line
      const po0 = vadd([o0[0], o0[1], 0], vmul(out, 0.12)), po1 = vadd([o1[0], o1[1], 0], vmul(out, 0.12))
      face(pale, [[po0[0], po0[1], KT - 0.5], [po1[0], po1[1], KT - 0.5], [po1[0], po1[1], KT + 0.8], [po0[0], po0[1], KT + 0.8]], out)
      face(pale, [[o0[0], o0[1], KT + 0.8], [o1[0], o1[1], KT + 0.8], [po1[0], po1[1], KT + 0.8], [po0[0], po0[1], KT + 0.8]], UP)
      face(pale, [[o0[0], o0[1], KT], [o1[0], o1[1], KT], [o1[0], o1[1], KT + 0.8], [o0[0], o0[1], KT + 0.8]], vmul(out, -1))
      // window bands per storey (grouped two-and-two in the low model)
      const seg = Math.hypot(o1[0] - o0[0], o1[1] - o0[1])
      if (seg < 2) continue
      const off = vmul(out, E)
      const bandsZ: [number, number][] = detail ? [[1, 3.1], [4.4, 6.4], [7.8, 9.8], [11.2, 13.2], [14.4, 16.4]] : [[1, 6.4], [7.8, 13.2], [14.4, 16.4]]
      const pieces = detail ? Math.max(1, Math.round(seg / 3.2)) : 1
      for (const [z0, z1] of bandsZ)
        for (let j = 0; j < pieces; j++) {
          const f0 = (j + 0.12) / pieces, f1 = (j + 0.88) / pieces
          const A = vadd(vlerp([o0[0], o0[1], 0], [o1[0], o1[1], 0], f0), off), B = vadd(vlerp([o0[0], o0[1], 0], [o1[0], o1[1], 0], f1), off)
          face(win, [[A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], [A[0], A[1], z1]], out)
        }
    }
  }

  // =================================================================== the video wall in the south-east gap
  {
    const c: XY = [47, -66]
    const f = nrm3([-0.62, 0.78, 0]) // toward the pitch
    const t: V3 = [f[1], -f[0], 0]
    const P = (a: number, b: number, z: number): V3 => [c[0] + t[0] * a + f[0] * b, c[1] + t[1] * a + f[1] * b, z]
    for (const a of [-2.2, 2.2]) bar(slate, P(a, 0.4, 0), P(a, 0.4, 6.4), 0.5, 0.5, f, true)
    // the screen box: slate case, lit face toward the pitch
    face(slate, [P(-4, 0, 6.2), P(4, 0, 6.2), P(4, 0, 11), P(-4, 0, 11)], vmul(f, -1))
    face(slate, [P(-4, 0, 11), P(4, 0, 11), P(4, 1, 11), P(-4, 1, 11)], UP)
    face(slate, [P(-4, 0, 6.2), P(4, 0, 6.2), P(4, 1, 6.2), P(-4, 1, 6.2)], DOWN)
    face(slate, [P(-4, 0, 6.2), P(-4, 1, 6.2), P(-4, 1, 11), P(-4, 0, 11)], vmul(t, -1))
    face(slate, [P(4, 0, 6.2), P(4, 1, 6.2), P(4, 1, 11), P(4, 0, 11)], t)
    face(slate, [P(-4, 1, 6.2), P(4, 1, 6.2), P(4, 1, 11), P(-4, 1, 11)], f)
    face(win, [P(-3.7, 1 + E, 6.5), P(3.7, 1 + E, 6.5), P(3.7, 1 + E, 10.7), P(-3.7, 1 + E, 10.7)], f)
  }

  // At night the terraces and the roof soffits are lit by the floodlights.
  const inBowl = (p: V3) => Math.abs(p[0]) < 80 && Math.abs(p[1]) < 100
  const terrace = (p: V3, n: V3) => (inBowl(p) && p[2] < ZR + 0.5 && n[2] > 0.3 ? 0.55 : 0)
  const soffit = (p: V3, n: V3) => (n[2] < -0.5 && p[2] > SOFFIT - 2 ? 0.45 : 0)
  return [
    { part: brick, material: finish('millerntor-brick', 0x934f41) },
    { part: pale, material: finish('millerntor-mint', 0xd0e9da) },
    { part: roof, material: { ...PALETTE.roof, color: 0xb4b9ba, floodlight: terrace } },
    { part: win, material: { ...PALETTE.window } },
    { part: red, material: { ...finish('millerntor-red', 0x923838), floodlight: terrace } },
    { part: slate, material: { ...finish('millerntor-slate', 0x56637a), floodlight: soffit } },
    { part: peach, material: finish('millerntor-solar-orange', 0xe0ba97, 0.6) },
    { part: lime, material: finish('millerntor-solar-green', 0xc6dba0, 0.6) },
    { part: sky, material: finish('millerntor-solar-blue', 0x93b2d3, 0.6) },
    { part: lilac, material: finish('millerntor-solar-lilac', 0xaca4da, 0.6) },
  ]
}

// Its own writer, not milan-san-siro's writeLods, which stops at six materials (see the doubts).
if (import.meta.main)
  for (const [file, detail, maxTris, maxBytes] of [
    ['hamburg-millerntor.glb', false, 6500, 250_000],
    ['hamburg-millerntor.detail.glb', true, 40_000, 1_500_000],
  ] as const) {
    const parts = build(detail)
    const tris = parts.reduce((n, x) => n + x.part.triangles, 0)
    const glb = writeGlb('Millerntor-Stadion', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; ground anchor', bearing: BEARING, elevation: 0, height: APEX,
    })
    if (tris > maxTris || glb.length > maxBytes || parts.length > 10)
      throw new Error(`${file}: over budget, ${tris} triangles, ${glb.length} bytes, ${parts.length} materials`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes, ${parts.length} materials`)
  }
