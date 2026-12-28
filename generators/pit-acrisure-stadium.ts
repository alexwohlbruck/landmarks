/**
 * Acrisure Stadium (Heinz Field until 2022), Pittsburgh (NFL, Pittsburgh
 * Steelers; 2001, HOK Sport with WTW Architects) — procedural, CC0-1.0, no
 * textures.  bun generators/pit-acrisure-stadium.ts
 *
 * Map frame: x across the field (east sideline +x), y along it towards the
 * closed north end, z up, metres. Placed at bearing 335°, the field's long
 * axis (OSM inner ring way/1455655481, minimum-area rectangle 155°/335°).
 * The anchor is the area centroid of the stadium outline (building=stadium
 * relation/19912629, outer way/559606216 less the field ring):
 * -80.015759, 40.446764. The field's centre is at the origin (lidar).
 *
 * z = 0 is the field. The lidar puts it 2.0-2.3 m below the streets and
 * plazas round the stadium, and the map's terrain (Mapterhorn) already has
 * that dip (field 0.0-0.4 m, the ground outside 2.2-3.4 m above the lowest
 * point), so `elevation` is 0, as for Lincoln Financial Field. The pitch is
 * the map's (STYLE.md, "Don't model the ground").
 *
 * What makes it read as itself, from the photos: the gold seats of a
 * horseshoe bowl open to the south, towards the Ohio River; the two long
 * sideline decks under pale roofs, hung from dark masts and propped by
 * yellow struts, their south ends standing up as steel "wings"; the band of
 * dark club seats under each deck; the north end's broad open deck; the two
 * octagonal ramp towers at the open end, each under a white umbrella; the
 * grey scoreboard block between them with the black "ACRISURE STADIUM"
 * band; buff precast stair towers against long glass walls.
 *
 * Evidence
 * - OSM: outline relation/19912629 (outer way/559606216, field ring
 *   way/1455655481); leisure=stadium way/24722790 (name, Q1067148). Three
 *   small buildings reach under the outline at the north and north-west
 *   (way/559606224, way/559606229, way/559606232: gate and service blocks
 *   against the outer wall) and are replaced too.
 * - Measured, lidar: USGS 3DEP PA_WesternPA_2_2019 (flown 2019), 1 m grid
 *   read in this frame (heights above the field, which is 2.4 m above the
 *   box's lowest return):
 *   - field wall at |x| 43 (40 near the corners), y -61..63;
 *   - lower bowl to 10-11 m at |x| 72 on the sidelines, 9 m at y 92 in the
 *     north and y -87 in the south;
 *   - upper decks: front edge 25 m high at |x| 76 at midfield, curving in to
 *     68 m at the ends; a walkway wall at 27-29.5 m; the ends cut on the
 *     diagonal;
 *   - roofs 49.6-50.5 m, from |x| 86 out to 112 at midfield, y -92..97; mast
 *     heads to 55-56 m;
 *   - outer walls and terraces at 27 m; stair heads of 35 m at (-120,-34),
 *     (120,51), (-91,98) and (88,102);
 *   - north deck 21 m at y 97 to 39 m at y 130, a booth to 42 m;
 *   - north corners: blocks of 27 m (west) and 23-27 m (east), and two ramp
 *     buildings of 23-27 m running off them to (-74,164) and (138,82);
 *   - the north-west board to 41.7 m;
 *   - south end: plaza deck at 9 m out to y -119, service blocks of 13 m,
 *     gate portals to 25 m, the scoreboard block x -23..23, y -104..-110,
 *     29-32.5 m, its sign standing 3-4 m before it;
 *   - ramp towers: octagons 37 m across the flats at (+-73.4, -103.5), top
 *     deck 25-27 m, umbrellas to 34.5-36 m.
 * - Measured, USGS NAIP orthophoto (0.38 m): plan; white roofs on both
 *   sidelines, octagonal white umbrellas, gold seats all round but for grey
 *   bleachers in the middle of the open end.
 * - Published (Wikipedia, "Acrisure Stadium"): opened 2001; HOK Sport; the
 *   open south end looking onto the Point; renamed 2022.
 * - Photos (Wikimedia Commons):
 *   Cbaile19, "Acrisure Stadium with Fort Pitt Bridge in foreground,
 *     Pittsburgh, 2024-05-27" (CC0, from the south across the river)
 *     https://commons.wikimedia.org/wiki/File:Acrisure_Stadium_with_Fort_Pitt_Bridge_in_foreground,_Pittsburgh,_2024-05-27.jpg
 *   Cbaile19, "Acrisure Stadium, 2022-11-01, 01" (CC0, from the south)
 *     https://commons.wikimedia.org/wiki/File:Acrisure_Stadium,_2022-11-01,_01.jpg
 *   Cbaile19, "Acrisure Stadium, 2023-03-01" (CC0, from the south-south-west)
 *     https://commons.wikimedia.org/wiki/File:Acrisure_Stadium,_2023-03-01.jpg
 *   Cbaile19, "Acrisure Stadium, North Shore, 2026-10-22" (CC0, river level)
 *     https://commons.wikimedia.org/wiki/File:Acrisure_Stadium,_North_Shore,_2026-10-22.jpg
 *   Cramerwiki, "Acrisure Stadium 2024" (CC0, river level)
 *     https://commons.wikimedia.org/wiki/File:Acrisure_Stadium_2024.jpg
 *   Tom Murphy VII, "Heinz Field (2005)" (public domain, from the
 *     south-west: the west stand's outside, roof and yellow struts)
 *     https://commons.wikimedia.org/wiki/File:Heinz_Field_(2005).jpg
 *   Bernard Gagnon, "Heinz Field01" (CC BY-SA 3.0, from the south-west)
 *     https://commons.wikimedia.org/wiki/File:Heinz_Field01.jpg
 *   Carol M. Highsmith, "Aerial view of Pittsburgh ... Heinz Field"
 *     (public domain, Library of Congress, from the west)
 *     https://commons.wikimedia.org/wiki/File:Aerial_view_of_Pittsburgh,_Pennsylvania,_with_a_focus_on_Heinz_Field,_the_home_statium_of_the_Pittsburgh_Steelers_National_Football_League_team_(highsm.58438).png
 *   Kimon Berlin, "Heinz Field (14128389727)" (CC BY-SA 2.0, from the
 *     south-west, high)
 *     https://commons.wikimedia.org/wiki/File:Heinz_Field_(14128389727).jpg
 *   Cbaile19, "Heinz Field, 2021-07-03" (CC0, river level)
 *     https://commons.wikimedia.org/wiki/File:Heinz_Field,_2021-07-03.jpg
 *   Added for the detail model:
 *   Tony Webster, "Heinz Field - Pittsburgh Steelers Football Stadium"
 *     (2019, CC BY-SA 2.0, from the south-west, close: tiers, ramp towers,
 *     scoreboard, masts)
 *     https://commons.wikimedia.org/wiki/File:Heinz_Field_-_Pittsburgh_Steelers_Football_Stadium_(48171586771).jpg
 *   thederek412, "Heinz Field pt. 2" (2020, public domain, from the south-
 *     west: struts, rakers, outer wall)
 *     https://commons.wikimedia.org/wiki/File:Heinz_Field_pt._2_(50200471746).jpg
 *   Christopher "Rice", "Heinz Field" (2013, CC BY-SA 2.0, river front)
 *     https://commons.wikimedia.org/wiki/File:Heinz_Field_(9986888424).jpg
 *   Tyrol5, "Heinz Field Panorama" (2014, CC BY-SA 3.0, inside)
 *     https://commons.wikimedia.org/wiki/File:Heinz_Field_Panorama.JPG
 *   Cbaile19, "Acrisure Stadium, North Shore, 2026-10-22-1" (CC0, river
 *     front: the present sign)
 *     https://commons.wikimedia.org/wiki/File:Acrisure_Stadium,_North_Shore,_2026-10-22-1.jpg
 *
 * Detail model (`.detail.glb`): stepped rows (one step for two or three real
 * rows), aisles, stair mouths, suite posts, lamp banks, roof seams, mast
 * stays and brackets, glazing bars, the ramps' decks and columns, the
 * portals' lattice, and the sign with the company's mark. The seats spell
 * nothing in any photo from 2013 to 2026.
 *
 * Estimated: what the roofs hide (the decks' backs at 46.7 m, the club tier's
 * rake and the suites' height, from the 2019 photo), the north deck's
 * underside and back wall, the inside of the ramp buildings, the east and
 * north outer walls (no close photo; they follow the west), the kitchens on
 * the terraces, the glazing pattern.
 * Left out: the field, flags, adverts and gate sponsors' names, the seat
 * numbers' boards, the statue and the riverside arch.
 * Doubts: the north deck's seats look paler than the others in some photos;
 * all are drawn in one gold.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { quad, prism, type XY } from './dc-nationals-park'
import { strokes } from './lettering'
import { aisle, beam, block, endCap, len2, mix, mix3, mouth, save, shell, solid, stepN, stepPts, text } from './phl-lincoln-financial-field'

type Parts = { seats: Part; conc: Part; buff: Part; steel: Part; roof: Part; win: Part; lamp: Part }
const v3 = (q: XY, z: number): V3 => [q[0], q[1], z]

// ---------------------------------------------------------------------------
// The sideline stands. A point is given by its stand (s = 1 east, -1 west),
// t = -1..1 along it from south to north, o metres outward from the upper
// deck's front edge, and its height. Lines curve in towards the ends and the
// ends are cut on the diagonal (lidar).
const side = (s: number, t: number, o: number, z: number): V3 => [s * (76.3 + o - 8.5 * (1 + 0.018 * o) * t * t), 3 + t * (75 + 0.53 * o), z]
const outward = (s: number, t: number): XY => { const a = side(s, t, 0, 0), b = side(s, t, 20, 0); return [b[0] - a[0], b[1] - a[1]] }
const along = (s: number, t: number, o: number): XY => { const a = side(s, t - 0.02, o, 0), b = side(s, t + 0.02, o, 0); return [b[0] - a[0], b[1] - a[1]] }
const TERRACE = 27, DECK_BACK = 31.5, DECK_TOP = 46.7, ROOF_IN = 10, ROOF_OUT = 35.5
const BAYS = 12 // the masts stand between them, 13 to a side (photos)

// The north stand: u = -1..1 from west to east, f = 0..1 from its front edge to its back.
const north = (u: number, f: number, z: number): V3 => {
  const a: XY = [49.5 * u + 0.5, 97 - 4.5 * u * u], b: XY = [64.5 * u + 1.5, 131 - 9 * u * u]
  return [mix(a[0], b[0], f), mix(a[1], b[1], f), z]
}

function build(D = false): Parts {
  const p: Parts = { seats: new Part(), conc: new Part(), buff: new Part(), steel: new Part(), roof: new Part(), win: new Part(), lamp: new Part() }
  const { seats, conc, buff, steel, roof, win } = p
  const N = D ? { lower: 11, club: 5, front: 2, upper: 13, northFront: 2, north: 10 } : { lower: 1, club: 1, front: 1, upper: 1, northFront: 1, north: 1 }
  const T = Array.from({ length: BAYS + 1 }, (_, k) => -1 + (2 * k) / BAYS)
  const TS = D ? T : T.filter((_, k) => k % 2 === 0) // the lofts' stations
  const fill = (part: Part, n: number) => Array<Part>(stepN(n)).fill(part)

  // -------------------------------------------------------------------------
  // The lower bowl: [front, top, height of the top], from the middle of the
  // south end round by the east to the north, mirrored in the west.
  const top = (t: number): XY => { const q = side(1, t, -4, 0); return [q[0], q[1]] }
  const right: [XY, XY, number][] = [
    [[0, -61.5], [0, -87], 9.3], [[14, -61.5], [14.5, -87], 9.3], [[27, -61], [28.5, -88], 9.5], [[31, -58.5], [39, -89], 10.3], [[34.5, -53], [51, -85], 11],
    [[37, -47], [60, -77.5], 11.2], [[38.5, -40], top(-1), 11], [[40.5, -27], top(-0.7), 10.6], [[42.2, -12], top(-0.35), 10.3], [[43, 3], top(0), 10.2],
    [[42.4, 18], top(0.35), 10.3], [[41, 35], top(0.7), 10.6], [[39.5, 47], top(1), 11], [[36.5, 57], [58.5, 82.5], 11.2], [[32, 62], [53.5, 87], 10.8], [[25, 63.5], [47.5, 89.5], 10],
    [[13, 63.5], [24, 91.5], 9.2], [[0, 63.5], [0, 92.5], 9],
  ]
  const ring = [...right, ...right.slice(1, -1).reverse().map(([a, b, z]): [XY, XY, number] => [[-a[0], a[1]], [-b[0], b[1]], z])]
  ring.push(ring[0])
  const row = ([a, b, z]: [XY, XY, number]): V3[] => {
    const o: XY = [(b[0] - a[0]) / len2(a, b), (b[1] - a[1]) / len2(a, b)]
    const w = b[1] < -72 ? 1.4 : 2.8 // the walkway runs in under the tier behind it
    return [v3(a, 0), v3(a, 1.5), ...stepPts(v3(a, 1.5), v3(b, z), N.lower), [b[0] + o[0] * w, b[1] + o[1] * w, z], [b[0] + o[0] * w, b[1] + o[1] * w, 8.6]]
  }
  for (let k = 0; k < ring.length - 1; k++) {
    // the bleachers in the middle of the open end are grey metal, the rest gold (NAIP 2022)
    const m = (ring[k][0][0] + ring[k + 1][0][0]) / 2, open = ring[k][0][1] < -60 && ring[k + 1][0][1] < -60
    const rows = fill(seats, N.lower)
    if (open) rows.forEach((_, i) => { if (Math.abs(m) < 14 || i < Math.floor(rows.length / 2)) rows[i] = steel })
    shell([row(ring[k]), row(ring[k + 1])], [conc, ...rows, conc, conc], [0, 0, 1], 1 + rows.length)
  }

  // -------------------------------------------------------------------------
  // The second tier with the suites behind it: dark club seats under the
  // sideline decks, gold seats in the corners and under the north deck.
  type Tier = { a: XY; b: XY; za: number; zb: number; z: number; club: boolean }
  const tier: Tier[] = []
  const at = (s: number, t: number, o: number): XY => { const q = side(s, t, o, 0); return [q[0], q[1]] }
  for (const t of TS) tier.push({ a: at(1, t, -2.6), b: at(1, t, 9.5), za: 11, zb: 18.8, z: 24, club: true })
  const NE: Tier[] = [
    { a: [65, 77.4], b: [75.3, 83.8], za: 11, zb: 18.6, z: 23, club: false },
    { a: [60.2, 83.8], b: [70.8, 90.2], za: 11.2, zb: 16.6, z: 23, club: false }, { a: [54.8, 88.4], b: [63.6, 96.6], za: 10.8, zb: 16.4, z: 23, club: false },
    { a: [48.2, 90.8], b: [55, 101.4], za: 10.2, zb: 16.4, z: 22.4, club: false }, { a: [24, 92.9], b: [27.5, 102.4], za: 10, zb: 15.4, z: 19.4, club: false }, { a: [0, 93.9], b: [0, 103.4], za: 10, zb: 15.4, z: 19.4, club: false },
  ]
  tier.push(...NE, ...NE.slice(0, -1).reverse().map((q): Tier => ({ ...q, a: [-q.a[0], q.a[1]], b: [-q.b[0], q.b[1]], z: q.z === 23 ? 27 : q.z })))
  for (const t of [...TS].reverse()) tier.push({ a: at(-1, t, -2.6), b: at(-1, t, 9.5), za: 11, zb: 18.8, z: 24, club: true })
  const tierRow = (q: Tier): V3[] => [v3(q.a, q.za - 2.6), v3(q.a, q.za + 0.7), ...stepPts(v3(q.a, q.za + 0.7), v3(q.b, q.zb), N.club), v3(q.b, q.zb + 0.9), v3(q.b, Math.min(q.zb + 3.1, q.z - 0.6)), v3(q.b, q.z), v3([q.b[0] + 0.05 * (q.b[0] - q.a[0]), q.b[1] + 0.05 * (q.b[1] - q.a[1])], q.z)]
  for (let k = 0; k < tier.length - 1; k++) shell([tierRow(tier[k]), tierRow(tier[k + 1])], [conc, ...fill(tier[k].club && tier[k + 1].club ? steel : seats, N.club), conc, win, conc, conc], [0, 0, 1], 1)
  // a skirt under the back lip, down behind the corner blocks' tops
  for (let k = 0; k < tier.length - 1; k++) {
    const [e, f] = [tier[k], tier[k + 1]].map((q) => tierRow(q).at(-1)!)
    quad(conc, [e, f, [f[0], f[1], f[2] - 1.6], [e[0], e[1], e[2] - 1.6]], [e[0], e[1], 0])
  }

  // -------------------------------------------------------------------------
  // The sideline stands' upper decks, terraces, outer walls and roofs.
  // Outer walls at the terrace's edge (OSM, lidar): the west one, and the
  // east one, its image turned half round.
  const wallW: XY[] = [[-100, -87], [-104.5, -75.5], [-107.5, -61.5], [-109.6, -47], [-110.4, -38], [-125, -30], [-113, 14], [-104.6, 51.8], [-99.5, 78], [-97.5, 91]]
  const wallE: XY[] = [[99.5, -87], [103, -80], [106, -65], [108.2, -51], [109.8, -30], [112, -12], [126, 46], [109, 54], [106.4, 65], [103, 80], [98, 92]]
  for (const s of [1, -1]) {
    const deck = (t: number): V3[] => [
      side(s, t, 9.5, 24), side(s, t, 0, 24), side(s, t, 0, 25.5), ...stepPts(side(s, t, 0, 25.5), side(s, t, 5, 27.4), N.front), side(s, t, 5, 29.6),
      ...stepPts(side(s, t, 5, 29.6), side(s, t, DECK_BACK, DECK_TOP), N.upper), side(s, t, DECK_BACK + 1.2, DECK_TOP), side(s, t, DECK_BACK + 1.2, DECK_TOP - 1.6), side(s, t, 11.5, TERRACE + 0.6), side(s, t, 11.5, TERRACE - 1),
    ]
    const parts = [conc, win, ...fill(seats, N.front), conc, ...fill(seats, N.upper), conc, conc, conc, conc]
    shell(TS.map(deck), parts, [0, 0, 1], parts.length - 4)
    for (const t of [-1, 1]) endCap(conc, [side(s, t, 11.5, t > 0 ? 22 : 24), ...(t > 0 ? [side(s, t, 9.5, 22)] : []), ...deck(t)], [0, t, 0])
    // the terrace and the walls below it
    const wall = s < 0 ? wallW : wallE
    const inner = TS.map((t): XY => at(s, t, 11.5))
    prism([...inner, ...[...wall].reverse()], 0, TERRACE, conc, conc)
    // the closed end of the lower tiers, seen from the plaza
    const q = tier[s > 0 ? 0 : tier.length - 1]
    endCap(conc, [side(s, -1, -2.6, 0), ...tierRow(q).slice(1), side(s, -1, 11.5, 24), side(s, -1, 11.5, 0)], [0, -1, 0])

    // the roof: a shallow arch, pale on top, dark below and on its edges
    const rt = (t: number): V3[] => [side(s, t, ROOF_IN, 48), side(s, t, ROOF_IN, 49.6), side(s, t, 22, 50.5), side(s, t, ROOF_OUT, 49.9), side(s, t, ROOF_OUT, 48.7), side(s, t, 22, 49.1), side(s, t, ROOF_IN, 48)]
    shell(TS.map(rt), [steel, roof, roof, steel, steel, steel], [0, 0, 1], 1)
    for (const t of [-1, 1]) endCap(steel, rt(t).slice(0, 6), [0, t, 0])

    // Masts behind the deck, thirteen to a side: a dark raker under the deck,
    // the mast's head over the roof, its stay, its bracket outside.
    T.forEach((t, k) => {
      const e = Math.abs(t) > 0.99, w = D ? 1 : 1.2
      if (D || k % 2 === 0) beam(steel, side(s, t, 12, 26.6), side(s, t, DECK_BACK + 1.4, 44.6), w, 2)
      beam(steel, side(s, t, DECK_BACK + 1.9, 43.4), side(s, t, DECK_BACK + 1.9, e ? 56 : 54.6), e ? 1.4 : 1.1, e ? 1.4 : 1.1)
      if (!D) return
      beam(steel, side(s, t, DECK_BACK + 1.9, e ? 55.6 : 54.2), side(s, t, 21, 50.6), 0.45, 0.45)
      beam(steel, side(s, t, DECK_BACK + 1.9, e ? 55.6 : 54.2), side(s, t, ROOF_OUT + 2.4, 49.4), 0.4, 0.4)
      beam(steel, side(s, t, ROOF_OUT + 2.4, 49.4), side(s, t, DECK_BACK + 1.9, 44.2), 0.45, 0.45)
    })
    // The yellow struts: they rise from feet on the terrace to the rakers' heads.
    for (let k = 1; k < BAYS; k += 2) {
      const c = side(s, T[k], 31, TERRACE)
      block(steel, [c[0], c[1]], along(s, T[k], 31), 0.7, 0.7, TERRACE - 0.2, TERRACE + 1.6)
      const f = side(s, T[k], 31, TERRACE + 1.2)
      for (const d of [-1, 1]) {
        beam(seats, f, side(s, T[k + d], DECK_BACK + 0.8, 43), 0.7, 0.7)
        if (D) beam(seats, f, side(s, T[k + d], 21.5, 34.2), 0.55, 0.55)
      }
    }
    // The dark frames on the stands' ends: the stringer under the rows, the
    // horn outside (river photos).
    for (const t of [-1, 1]) {
      const g = t * 1.006
      beam(steel, side(s, g, 1, 24.4), side(s, g, 5.4, 27.2), 0.9, 1.8)
      beam(steel, side(s, g, 5.4, 27.6), side(s, g, DECK_BACK + 1.6, 45.6), 0.9, 2.4)
      beam(steel, side(s, g, ROOF_IN, 50), side(s, g, DECK_BACK + 1.9, 55.6), 0.7, 0.7)
      const n: V3[] = [side(s, g, DECK_BACK + 1.9, 55.6), side(s, g, 38.5, 51), side(s, g, 37.6, 46.4), side(s, g, DECK_BACK + 1.6, 41)]
      for (let i = 0; i < 3; i++) beam(steel, n[i], n[i + 1], 0.6, 0.6)
      if (D) beam(steel, n[1], side(s, g, DECK_BACK + 1.9, 48), 0.45, 0.45)
    }
    facade(p, wall, D, s)
  }

  // -------------------------------------------------------------------------
  // The north stand: one broad deck in the open air (lidar, photos).
  const U = Array.from({ length: 9 }, (_, k) => -1 + k / 4)
  const nDeck = (u: number): V3[] => [
    north(u, 0.36, 19), north(u, 0, 19), north(u, 0, 21), ...stepPts(north(u, 0, 21), north(u, 0.18, 23), N.northFront), north(u, 0.18, 25.4),
    ...stepPts(north(u, 0.18, 25.4), north(u, 0.97, 38.6), N.north), north(u, 0.97, 39.8), north(u, 1, 39.8), north(u, 1, 36.6), north(u, 0.6, 22), north(u, 0.6, 0),
  ]
  const nParts = [conc, win, ...fill(seats, N.northFront), conc, ...fill(seats, N.north), conc, conc, conc, conc, conc]
  shell(U.map(nDeck), nParts, [0, 0, 1], nParts.length - 4)
  for (const u of [-1, 1]) endCap(conc, [north(u, 0.36, 0), ...nDeck(u)], [u, 0, 0])
  for (const u of D ? [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1] : [-1, 0, 1]) {
    beam(steel, north(u, 0.61, 21), north(u, 1.0, 35.8), 0.8, 1.8)
    if (D) beam(steel, north(u, 0.98, 0), north(u, 0.98, 35.4), 0.8, 0.8)
  }
  { const c = north(0, 0.985, 0); block(conc, [c[0], c[1]], [1, 0], 7, 2, 36, 42.4, true) } // the booth on the rim

  // -------------------------------------------------------------------------
  // The north corners: blocks behind the seats, stair heads, and the two
  // ramp buildings that run off them (lidar; OSM ways 559606224, 228, 229).
  prism([[52, 101], [55.2, 101.8], [63.8, 96.8], [71, 90.4], [76.1, 82.9], [89, 88.5], [98, 92], [100, 104], [88, 107], [63, 115.6], [60, 114]], 0, 22.94, conc, conc)
  prism([[79, 88], [89, 88.6], [97, 92], [98.5, 103], [86, 106.5], [84, 98]], 22.9, 26.6, conc, conc)
  ramps(p, [[-52, 101], [-55.2, 101.8], [-63.8, 96.8], [-71, 90.4], [-76.1, 82.9], [-88, 89], [-90, 101], [-84, 105.4], [-74, 114], [-61.6, 121], [-60, 119]], 27, D,
    [[-52.2, 101.2], [-55.2, 101.9], [-63.8, 96.9], [-71, 90.5], [-76.1, 83], [-87.5, 89], [-87.4, 99], [-82, 102.8], [-72.8, 111], [-62, 117.6], [-60.2, 117.2]])
  prism([[82.6, 102], [91, 98], [93.4, 104], [86, 106.8]], 22.9, 36, buff, conc)
  prism([[-98.4, 97.8], [-86, 93], [-84.2, 99.6], [-97.4, 102.4]], 0, 34.8, buff, conc)
  prism([[-43.5, 129.2], [-51, 128.2], [-58, 144], [-51, 147]], 0, 13, conc, conc)
  ramps(p, [[96, 103], [139.5, 88.4], [137, 75.4], [101, 88.6]], 26, D)
  ramps(p, [[-63, 122.6], [-79.6, 161], [-68.6, 166.4], [-51.6, 130.4]], 25, D)
  // The stair heads at the far corners of the outer walls, buff precast.
  prism([[-112, -38.4], [-126.4, -37.4], [-126.8, -29.6], [-112, -31]], 0, 35, buff, conc)
  prism([[112, 53.8], [128.6, 53.4], [127.6, 46.4], [112, 48.4]], 0, 35, buff, conc)
  prism([[-110, -63.4], [-110, -59.6], [-104, -59.6], [-104, -63.4]], 0, 29.6, buff, conc)
  // Two service blocks against the east wall (OSM ways 560599306, 560599307).
  prism([[108, -51], [112, -52], [119, -53], [117, -62], [105, -61]], 0, 7.2, buff, conc)
  prism([[108, -37], [121, -39], [119, -49], [113, -47], [107, -47]], 0, 6.8, buff, conc)

  // The north-west video board, on the corner block, towards the field.
  {
    const c: XY = [-66.6, 94.9], u: XY = [0.74, 0.67], n: XY = [0.67, -0.74]
    block(steel, c, u, 11, 1.1, 26.9, 41.7, true)
    block(win, [c[0] + n[0] * 1.16, c[1] + n[1] * 1.16], u, 10.2, 0.12, 29.2, 41, true)
  }

  // -------------------------------------------------------------------------
  // The open end: the plaza deck, 9 m up, between the rotundas.
  const plaza: XY[] = [[-66, -69.4], [-79, -77.6], [-74, -90], [-56, -95], [-55, -109], [-36, -109], [-36, -119], [31, -119], [31, -109], [55, -109], [56, -95], [74, -90], [79, -77.6], [66, -69.4], [60.5, -78.1], [51.4, -85.7], [39.2, -89.7], [28.6, -88.7], [0, -87.7], [-28.6, -88.7], [-39.2, -89.7], [-51.4, -85.7], [-60.5, -78.1]]
  prism(plaza, 0, 9, buff, conc)
  for (const s of [-1, 1]) block(buff, [s * 40.5, -103.4], [1, 0], 12.4, 4.4, 8.9, 13)
  scoreboard(p, D)
  for (const s of [-1, 1]) rotunda(p, s, D)
  if (D) details(p, T, ring, tier)
  return p
}

/** Glass and columns along an outer wall: precast base, dark arcade, curtain wall, plain band under the terrace. */
function facade(p: Parts, wall: XY[], D: boolean, s: number) {
  let drawn = false // the wall before this one has its columns
  for (let k = 0; k < wall.length - 1; k++) {
    const a = wall[k], b = wall[k + 1], l = len2(a, b), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    if (l < 7 || Math.abs(u[1]) < 0.7) { drawn = false; continue }
    const n: XY = u[1] * s > 0 ? [u[1], -u[0]] : [-u[1], u[0]], m = Math.max(1, Math.round(l / (D ? 9.2 : 14)))
    const at = (x: number, d: number): XY => [a[0] + u[0] * x + n[0] * d, a[1] + u[1] * x + n[1] * d]
    const panel = (part: Part, x0: number, x1: number, z0: number, z1: number, d: number, back = -0.1) => { // its back sits inside the wall, or inside the panel it lies on
      if (!D) { quad(part, [v3(at(x0, d), z0), v3(at(x1, d), z0), v3(at(x1, d), z1), v3(at(x0, d), z1)], [n[0], n[1], 0]); return }
      const c = at((x0 + x1) / 2, (d + back) / 2); block(part, c, u, (x1 - x0) / 2, (d - back) / 2, z0, z1, true)
    }
    panel(p.buff, 0.3, l - 0.3, 0.01, 4.4, D ? 0.35 : 0.12)
    panel(p.steel, 0.5, l - 0.5, 4.4, 8, 0.12)
    for (let i = 0; i < m; i++) {
      const x0 = (l * i) / m + 0.5, x1 = (l * (i + 1)) / m - 0.5
      if (x1 - x0 < 2) continue
      panel(p.win, x0, x1, 8.6, 22.4, 0.12)
      if (D) {
        for (const z of [11.4, 15.4, 18.8]) panel(p.steel, x0 + 0.1, x1 - 0.1, z, z + 0.3, 0.3, 0.06)
        for (const f of [1 / 3, 2 / 3]) { const x = mix(x0, x1, f); panel(p.steel, x - 0.12, x + 0.12, 8.7, 22.3, 0.24, 0.06) }
      }
    }
    // flat columns: the outermost ones get a side, or they show their backs past the wall's ends
    if (!D) for (const [x, e] of [[0.2, -1], [l - 0.2, 1]]) if (e < 0 ? !drawn : k === wall.length - 2) quad(p.steel, [v3(at(x, -0.1), 0.01), v3(at(x, 0.24), 0.01), v3(at(x, 0.24), 24), v3(at(x, -0.1), 24)], [u[0] * e, u[1] * e, 0])
    for (let i = drawn ? 1 : 0; i <= m; i++) { const x = Math.min(Math.max((l * i) / m, 0.6), l - 0.6); panel(p.steel, x - 0.4, x + 0.4, D ? 0.08 : 0.01, 24, D ? 0.9 : 0.24, -0.2) }
    drawn = true
  }
}

/** A ramp building: open decks round a dark core, the top one sloping over it. */
function ramps(p: Parts, poly: XY[], h: number, D: boolean, core?: XY[]) {
  const c: XY = [0, 1].map((i) => poly.reduce((m, q) => m + q[i], 0) / poly.length) as XY
  const inset = poly.map((q): XY => { const l = len2(c, q), f = (l - 2.8) / l; return [mix(c[0], q[0], f), mix(c[1], q[1], f)] })
  prism(core ?? inset, 0, h - 0.4, p.steel, p.steel)
  const n = D ? 5 : 3
  for (let k = 1; k <= n; k++) solid(poly, (h * k) / n - 1.5, (h * k) / n, p.conc, p.conc)
  if (D) for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length
    const l = len2(poly[i], poly[j]), m = Math.max(1, Math.round(l / 9))
    for (let k = 0; k < m; k++) { const h1 = (k + 0.5) / m, x = mix(poly[i][0], poly[j][0], h1), y = mix(poly[i][1], poly[j][1], h1), l2 = len2(c, [x, y]), f = (l2 - 1.5) / l2; block(p.steel, [mix(c[0], x, f), mix(c[1], y, f)], [poly[j][0] - poly[i][0], poly[j][1] - poly[i][1]], 0.35, 0.35, 0, h - 1) }
  }
}

/** The scoreboard block in the middle of the open end; its sign faces the river (2022, 2026 photos). */
function scoreboard(p: Parts, D: boolean) {
  const { conc, steel, win, roof, buff } = p, Y = -110 // its river face
  block(conc, [0, -107], [1, 0], 23, 3, 14, 29.1, true)
  block(conc, [1.6, -107], [1, 0], 6.7, 3.4, 28.9, 32.4, true)
  // the video board towards the field
  block(steel, [0, -103.8], [1, 0], 21.6, 0.5, 14.6, 28.6, true)
  block(win, [0, -103.35], [1, 0], 20.4, 0.25, 15.6, 27.6, true)
  // the club below, and the columns that carry the block
  block(buff, [0, -107], [1, 0], 17, 4, 8.9, 12.6)
  for (const x of [-19.7, -6.6, 6.6, 19.7]) block(steel, [x, Y - 0.7], [1, 0], 0.5, 0.5, 8.9, 29.4)
  // the sign: a dark band across the whole face
  block(steel, [0, Y - 4.2], [1, 0], 23, 0.4, 20.1, 23.4, true)
  for (const x of [-19.7, 6.6, 19.7]) block(steel, [x, Y - 2.4], [1, 0], 0.3, 1.5, 21.2, 22, true)
  // the open stair tower
  block(steel, [-6.6, Y - 2.3], [1, 0], 0.9, 0.7, 8.9, 32)
  for (const [x, y] of [[-8, -3.9], [-5.2, -3.9], [-8, -2.1], [-5.2, -2.1]]) block(conc, [x, Y + y + 0.7], [1, 0], 0.22, 0.22, 8.9, 36.4)
  if (D) for (let z = 12; z < 36.5; z += 3.4) block(conc, [-6.6, Y - 2.3], [1, 0], 1.7, 1.15, z, z + 0.5, true)
  block(conc, [7, Y - 0.9], [1, 0], 0.22, 0.22, 9, 46) // the flagpole
  // the club's front under the plaza's edge
  for (let k = 0; k < 6; k++) block(win, [-30 + k * 11 + 0.5, -119.1], [1, 0], 4.2, 0.15, 3, 7, true)
  block(conc, [-2.5, -119.4], [1, 0], 33.6, 0.5, 7.6, 10.1, true)
  // The gates' lattice portals beside it (lidar 25 m).
  for (const s of [-1, 1]) {
    for (const x of [33.4, 45.4]) block(conc, [s * x, -109.6], [1, 0], 0.7, 0.55, 0, 25)
    if (!D) block(conc, [s * 39.4, -109.6], [1, 0], 5.4, 0.3, 20.6, 24.8, true)
    else {
      for (const z of [20.4, 24.4]) block(conc, [s * 39.4, -109.6], [1, 0], 5.4, 0.3, z, z + 0.5, true)
      for (let k = 0; k < 5; k++) beam(conc, [s * 39.4 - 5.4 + k * 2.16, -109.6, k % 2 ? 20.8 : 24.5], [s * 39.4 - 5.4 + (k + 1) * 2.16, -109.6, k % 2 ? 24.5 : 20.8], 0.4, 0.4)
    }
  }
  if (!D) return
  // ACRISURE STADIUM with the company's peak mark, white on the band
  const { pen, length } = text('ACRISURE STADIUM', 0.41), h = 2.1, len = length * h
  const x0 = 2.6 - len / 2
  strokes(roof, pen.paths, { width: 0.16, depth: 0.2, place: (x, y, w): V3 => [x0 + x * h, Y - 4.58 - w, 20.7 + y * h] })
  const mx = x0 - 3.2
  strokes(roof, [[[-1.55, 0], [0, 2.5], [1.55, 0]]], { width: 0.62, depth: 0.2, place: (x, y, w): V3 => [mx + x, Y - 4.58 - w, 20.6 + y] })
  strokes(roof, [[[-0.5, 0.42], [0.95, 0.42]]], { width: 0.42, depth: 0.2, place: (x, y, w): V3 => [mx + x, Y - 4.58 - w, 20.6 + y] })
  // windows, in raised frames
  for (const [x, w] of [[-13.6, 4.6], [0.4, 2.4], [13.6, 4.8]]) { block(conc, [x, Y - 0.15], [1, 0], w + 0.25, 0.15, 14.9, 17.1, true); block(win, [x, Y - 0.36], [1, 0], w, 0.07, 15.2, 16.8, true) }
  // corrugated steel: a few shadow lines
  for (const z of [18, 19.2, 24.6, 26, 27.4]) block(conc, [0, Y - 0.08], [1, 0], 22.9, 0.1, z, z + 0.35, true)
}

/** A round ramp: four open octagonal decks on a precast base, a white umbrella over the top one. */
function rotunda(p: Parts, s: number, D: boolean) {
  const { conc, steel, buff, roof, win } = p, c: XY = [s * 73.4, -103.5]
  const oct = (r: number, n = 8, a0 = Math.PI / 8): XY[] => Array.from({ length: n }, (_, k): XY => [c[0] + Math.cos(a0 + (k * 2 * Math.PI) / n) * r, c[1] + Math.sin(a0 + (k * 2 * Math.PI) / n) * r])
  const R = 19.8, out = oct(R), core = oct(11.5)
  prism(core, 0, D ? 25.55 : 26, steel, steel)
  // precast base with glazed gates
  prism(oct(R - 1.4), 0, 8.7, buff, steel)
  const b = oct(R - 1.4)
  for (let k = 0; k < 8; k++) { const i = b[k], j = b[(k + 1) % 8], m: XY = [(i[0] + j[0]) / 2, (i[1] + j[1]) / 2], u: XY = [j[0] - i[0], j[1] - i[1]]; if (m[1] < -96) block(win, [m[0] + (m[0] - c[0]) * 0.006, m[1] + (m[1] - c[1]) * 0.006], u, 4.4, 0.16, 4, 7.6, true) }
  const levels = [13.6, 18, 22.2, 26.3]
  for (const z of levels) {
    if (!D) { solid(out, z - 1.5, z, conc, steel); continue }
    // a slab with a parapet standing on its edge: the ramp lies behind it
    solid(out, z - 1.1, z - 0.7, conc, steel)
    const i1 = oct(R - 0.35)
    for (let k = 0; k < 8; k++) {
      const l = (k + 1) % 8, q = (a: XY, h: number): V3 => [a[0], a[1], h], f = (a: XY, e: number): V3 => { const m: XY = [(out[k][0] + out[l][0]) / 2 - c[0], (out[k][1] + out[l][1]) / 2 - c[1]]; return [m[0] * e, m[1] * e, 0] }
      quad(conc, [q(out[k], z - 0.7), q(out[l], z - 0.7), q(out[l], z + 0.2), q(out[k], z + 0.2)], f(out[k], 1))
      quad(conc, [q(i1[k], z - 0.7), q(i1[l], z - 0.7), q(i1[l], z + 0.2), q(i1[k], z + 0.2)], f(out[k], -1))
      quad(conc, [q(out[k], z + 0.2), q(out[l], z + 0.2), q(i1[l], z + 0.2), q(i1[k], z + 0.2)], [0, 0, 1])
    }
  }
  if (D) for (const q of oct(R - 2)) block(steel, q, [1, 0], 0.4, 0.4, 8.6, 26)
  // the link to the sideline stand
  {
    const link: XY[] = [[s * 74, -86], [s * 79, -79.6], [s * 98.6, -89.2], [s * 92.4, -98], [s * 84, -94]]
    prism([[s * 76, -86], [s * 79.6, -81.4], [s * 95, -89], [s * 90, -95.5], [s * 84, -93]], 0, 25, steel, steel)
    for (const z of levels) solid(link, z - (D ? 1.1 : 1.5), z - 0.06, conc, steel)
  }
  // the umbrella on four trestles
  for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) block(steel, [c[0] + x * 7.4, c[1] + y * 7.4], [1, 0], 0.6, 0.6, 25.9, 31.5)
  const rim = oct(14.2), A = (k: number, r: number, z: number): V3 => { const q = rim[k % 8]; return [mix(c[0], q[0], r), mix(c[1], q[1], r), z] }
  const zs: [number, number][] = D ? [[0, 36], [0.12, 35.5], [0.4, 34.4], [0.72, 32.7], [1, 30.6]] : [[0, 36], [1, 30.6]]
  for (let k = 0; k < 8; k++) {
    // each gore's edge is drawn in between its corners
    const dip = (r: number, z: number): V3 => { const a = A(k, r, z), b = A(k + 1, r, z), m = mix3(a, b, 0.5), f = 1 - 0.07 * r; return [mix(c[0], m[0], f), mix(c[1], m[1], f), z + 0.5 * r] }
    for (let i = 0; i < zs.length - 1; i++) {
      const [r0, z0] = zs[i], [r1, z1] = zs[i + 1]
      for (const [P, Q, S, W] of [[A(k, r0, z0), A(k, r1, z1), dip(r1, z1), dip(r0, z0)], [dip(r0, z0), dip(r1, z1), A(k + 1, r1, z1), A(k + 1, r0, z0)]]) {
        const up = cross(sub(Q, S), sub(Q, W)), sg = up[2] > 0 ? 1 : -1, n: V3 = [up[0] * sg, up[1] * sg, up[2] * sg]
        quad(roof, r0 ? [P, Q, S, W] : [P, Q, S, S], Math.hypot(...n) > 1e-6 ? n : [0, 0, 1])
        const dn = (v: V3): V3 => [v[0], v[1], v[2] - 0.12]
        quad(roof, r0 ? [dn(P), dn(Q), dn(S), dn(W)] : [dn(P), dn(Q), dn(S), dn(S)], Math.hypot(...n) > 1e-6 ? [-n[0], -n[1], -n[2]] : [0, 0, -1])
        if (i === zs.length - 2) quad(roof, [Q, S, dn(S), dn(Q)], [Q[0] - c[0], Q[1] - c[1], 0])
      }
    }
  }
  if (D) block(roof, c, [1, 0], 1, 1, 35.7, 36.6)
}

/** Aisles, stair mouths, posts, plant on the terraces. */
function details(p: Parts, T: number[], ring: [XY, XY, number][], tier: { a: XY; b: XY; za: number; zb: number; z: number; club: boolean }[]) {
  const { conc, steel, roof, win } = p
  // lower bowl
  for (let k = 0; k < ring.length - 1; k++) {
    const [a0, b0, z0] = ring[k], [a1, b1, z1] = ring[k + 1], n = Math.max(1, Math.round(len2(b0, b1) / 11.5))
    for (let i = 0; i < n; i++) {
      const f = i / n, a: XY = [mix(a0[0], a1[0], f), mix(a0[1], a1[1], f)], b: XY = [mix(b0[0], b1[0], f), mix(b0[1], b1[1], f)], z = mix(z0, z1, f)
      aisle(conc, v3(a, 1.5), v3(b, z), 11, [-(b[1] - a[1]), b[0] - a[0]])
    }
  }
  // second tier
  for (let k = 1; k < tier.length - 1; k++) {
    const q = tier[k], u: XY = [-(q.b[1] - q.a[1]), q.b[0] - q.a[0]]
    aisle(conc, v3(q.a, q.za + 0.7), v3(q.b, q.zb), 5, u)
    const r = tier[k + 1], m: XY = [mix(q.b[0], r.b[0], 0.5), mix(q.b[1], r.b[1], 0.5)], o: XY = [q.b[0] - q.a[0] + r.b[0] - r.a[0], q.b[1] - q.a[1] + r.b[1] - r.a[1]], l = Math.hypot(...o)
    // posts between the suites
    for (const f of [0, 1 / 3, 2 / 3]) {
      const x = mix(q.b[0], r.b[0], f), y = mix(q.b[1], r.b[1], f), zb = mix(q.zb, r.zb, f)
      block(conc, [x - (o[0] / l) * 0.12, y - (o[1] / l) * 0.12], [r.b[0] - q.b[0], r.b[1] - q.b[1]], 0.22, 0.2, zb + 0.8, zb + 3.2, true)
    }
    if (q.club === r.club && k % 2) {
      const a: XY = [mix(q.a[0], r.a[0], 0.5), mix(q.a[1], r.a[1], 0.5)]
      mouth(p, v3([mix(a[0], m[0], 0.55), mix(a[1], m[1], 0.55)], mix((q.za + r.za) / 2 + 0.7, (q.zb + r.zb) / 2, 0.55)), o, 3, 2.6, 3.4)
    }
  }
  // sideline decks
  for (const s of [1, -1]) for (let k = 0; k < BAYS; k++) {
    const t = (T[k] + T[k + 1]) / 2, u = along(s, t, 10)
    for (const [t1, m] of [[t, true], [T[k + 1], false]] as [number, boolean][]) {
      if (t1 > 0.99) continue
      const w = along(s, t1, 10)
      if (m) aisle(conc, side(s, t1, 0, 25.5), side(s, t1, 5, 27.4), 2, w)
      // over a stair mouth the aisle starts behind its lintel
      const c = m && k % 2 ? 0.16 : 0
      aisle(conc, mix3(side(s, t1, 5, 29.6), side(s, t1, DECK_BACK, DECK_TOP), c), side(s, t1, DECK_BACK, DECK_TOP), 13 - (c ? 2 : 0), w)
    }
    if (k % 2) mouth(p, side(s, t, 4.6, 27.9), outward(s, t), 3.6, 3.4, 4.6)
    // posts between the deck's back wall and the roof
    for (const f of [0.25, 0.5, 0.75]) { const q = side(s, mix(T[k], T[k + 1], f), DECK_BACK + 0.6, 0); block(steel, [q[0], q[1]], u, 0.2, 0.2, DECK_TOP - 0.1, 49, true) }
    // lamp banks along the roof's inner edge
    const l = side(s, t, ROOF_IN - 0.5, 0)
    block(steel, [l[0], l[1]], along(s, t, ROOF_IN), 5.4, 0.45, 48.2, 49.3, true)
    const li = side(s, t, ROOF_IN - 1.02, 0)
    block(p.lamp, [li[0], li[1]], along(s, t, ROOF_IN), 5, 0.08, 48.4, 49.1, true)
    // roof seams
    for (const t1 of [T[k], t]) if (k || t1 === t) { const a = side(s, t1, ROOF_IN + 0.4, 49.7), b = side(s, t1, 22, 50.6), c = side(s, t1, ROOF_OUT - 0.4, 50); beam(roof, a, b, 0.3, 0.3); beam(roof, b, c, 0.3, 0.3) }
    // white kitchens on the terrace
    if (k % 2 === 0) { const c = side(s, t, 21, 0); block(roof, [c[0], c[1]], u, 4.6, 2.4, TERRACE - 0.1, TERRACE + 3.4); const f = side(s, t, 23.5, 0); block(steel, [f[0], f[1]], u, 2.6, 0.14, TERRACE + 1, TERRACE + 2.6, true) }
  }
  // north deck
  for (let k = 0; k <= 10; k++) {
    const u = -0.99 + 0.198 * k, d: XY = [1, -0.2 * u]
    aisle(conc, north(u, 0, 21), north(u, 0.18, 23), 2, d)
    const m = k % 2 === 1, c = m ? 0.2 : 0
    aisle(conc, mix3(north(u, 0.18, 25.4), north(u, 0.97, 38.6), c), north(u, 0.97, 38.6), 10 - (m ? 2 : 0), d)
    if (m) { const a = north(u, 0, 0), b = north(u, 1, 0); mouth(p, north(u, 0.17, 23.5), [b[0] - a[0], b[1] - a[1]], 3.6, 3.4, 4.8) }
  }
  for (let k = 0; k <= 16; k++) { const q = north(-1 + k / 8, 0.985, 0); block(steel, [q[0], q[1]], [1, 0], 0.12, 0.12, 39.7, 41) }
  for (let k = 0; k < 8; k++) { const a = north(-1 + k / 4, 0.985, 41), b = north(-1 + (k + 1) / 4, 0.985, 41); beam(steel, a, b, 0.14, 0.14) }
}

const materials = (p: Parts) => [
  { part: p.seats, material: finish('acrisure-gold', 0xe2b84a) },
  { part: p.conc, material: finish('acrisure-concrete', 0xd6d5d0) },
  { part: p.buff, material: finish('acrisure-precast', 0xdac9a6) },
  { part: p.steel, material: finish('acrisure-steel', 0x4a4f57) },
  { part: p.roof, material: finish('acrisure-roof', 0xeceeed) },
  { part: p.win, material: PALETTE.window },
  { part: p.lamp, material: FLOODLIGHT },
]

if (import.meta.main) {
  const id = 'pit-acrisure-stadium', name = 'Acrisure Stadium', extras = { bearing: 335, osm: 'relation/19912629', height: 56, elevation: 0 }
  await save(id, name, materials(build()), extras, 6500)
  const parts = materials(build(true)), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
  for (const { part, material } of parts) console.log(material.name.padEnd(20), part.triangles)
  if (tris > 40000) throw new Error(`Triangle budget exceeded: ${tris}`)
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > 1_500_000) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${id}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
