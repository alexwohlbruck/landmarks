/**
 * Petco Park, San Diego: the Padres' ballpark in East Village (HOK Sport with
 * Antoine Predock, opened 2004). An open bowl of navy seats under a thin
 * white steel canopy, wrapped in sandstone-clad buildings and towers with
 * staggered slot windows; white lattice light towers on the canopy and on
 * the two tall sandstone towers at the foul-line corners; the 1909 brick
 * Western Metal Supply Co. building built into the left-field corner, with
 * the left-field video board beside it; the right-field board and its light
 * tower on the back of the right-field stand. Original procedural geometry,
 * CC0-1.0.  bun generators/sd-petco-park.ts
 * writes the map model and its detail model (from zoom 16).
 *
 * Stadium rule (STYLE.md "Ground"): the model is the stands, roofs, towers
 * and the buildings round them. The field is the map's; nothing is drawn
 * inside the field ring.
 *
 * Frame: bearing 0 (the park sits square on the downtown street grid: 7th
 * Avenue on the west, K Street on the north, Park Boulevard on the east,
 * Imperial Avenue and the rail line on the south). x east, y north, z up,
 * metres. Origin = the lead's anchor -117.15687, 32.70718 (inside the field,
 * 10 m from the centroid of the outline's outer way). Home plate is at the
 * south (-17.5, -30), centre field to the north; the bowl is symmetric about
 * x = -16.5.
 *
 * Ground and elevation: y = 0 is the lowest ground under the outline, about
 * 3.4 m NAVD88 at the south-west corner (7th and Imperial), from the lidar
 * ground and the map's Mapterhorn terrain (which agree within 0.2 m). Every
 * lidar height below is "above ground_min" (2.52 m NAVD88) minus DZ = 0.9.
 * The field is at 4.7 m NAVD88, so 1.3 m above y = 0: it is level with the
 * streets on the south and west and about 4 m below K Street on the north.
 * It is not a sunken bowl (the site slopes up to the north-east), so
 * elevation stays 0 and the stands' outer walls on the K Street and Park
 * Boulevard sides simply run down into the slope.
 *
 * Evidence
 * - OSM: relation/1779874 (building=stadium; outer way/24616919 "Petco Park",
 *   leisure=stadium; inner way/37121669, the field, used here as the line
 *   where the lower bowl stops); way/613165145 (building:part, the stands,
 *   6 levels, stone, mapped from imagery); way/769800588 (Western Metal
 *   Supply Co. Building, 4 levels, brick; its height=8 tag is wrong, the
 *   lidar roof is 24 m).
 * - USGS 3DEP lidar CA_SanDiegoQL2_2014 (flown 2014, ten years after the
 *   park opened), 1 m and 0.25 m grids and cut into sections in this frame.
 *   Measured (metres above y = 0): the canopy, 41.2 at its back edge (BACK) to
 *   41.9, 12 m deep with its truss, in three pieces with gaps for the corner
 *   towers; the lower bowl 1.8 to 6, the club deck 11.3 to 14.6, the suites up
 *   to 18.4, the upper deck 22 to 32.6 on a floor at 24.2; the two corner
 *   towers, 16.5 by 9 m, fins to 59.5, lamps to 62; the four light banks on
 *   the canopy, 50.3 to 55.3; the sandstone buildings one by one: 7th Avenue
 *   22.7, the south-west block 24 with a stair tower to 33 and a wall that
 *   leans up from the street, the terrace building 22.7, the south tower 35.7
 *   with its lattice crown to 44, on Park Boulevard blocks of 24.4, 33, 22.7
 *   and 24.3 along an open alley with bridges at 24.2; the narrow strip 22.7
 *   behind the first-base stand; Western Metal's roof 24.2 with its lounge
 *   28.6 and 30.4; the stair tower beside it 33; the right-field stand in two
 *   tiers (2.9 to 9.7 and 15.5 to 25.3), its board 30 to 38 and lamps to 57.8.
 * - Published (Wikipedia, "Petco Park"; Padres): opened 2004; architects
 *   HOK Sport and Antoine Predock; sandstone from India; the Western Metal
 *   Supply Co. building (1909) kept as the left-field corner with seats on
 *   its roof; 2015 left-field video board 61.6 x 123.7 ft (18.8 x 37.7 m).
 * - USDA NAIP orthophoto (public domain): plan, roof and seat colours, the
 *   solar panels on the canopy, and what was built after the lidar flight.
 * - Photos (Wikimedia Commons), all EVIDENCE:
 *   "Interior of Petco Park looking over Downtown San Diego on August 12,
 *     2024.jpg" (So.estrada0508, CC BY-SA 4.0): the state modelled in the
 *     outfield: the left-field board with "petco park" over it, the ribbon
 *     boards, the two-tier left-field stand, the dark batter's eye under its
 *     sloping roof, the right-field board in three panels;
 *   "Petco Park (San Diego, CA).jpg" (Spatms, CC BY-SA 4.0, July 2018) and
 *     "Petco Park seen from San Diego Central Library.jpg" (Jonatan Svensson
 *     Glad, CC BY-SA 4.0, October 2016);
 *   "Petco Park, San Diego.jpg" (Bernard Gagnon, CC BY-SA 3.0; from the
 *     rail line on the south: the tall south tower and its lattice crown,
 *     the white steel frame and canopy, the corner towers with their light
 *     rigs, the sandstone wings and slot windows);
 *   "PetcoPark.jpg" (Aude, CC BY 2.0, 2004; from the convention centre on
 *     the south-west);
 *   "East Village, San Diego, CA, USA - panoramio (2).jpg" and "(3).jpg"
 *     (Mountain Mike Johans..., CC BY 3.0; from above the north-west: the
 *     Western Metal building, its painted SUPPLY CO. band and rooftop deck,
 *     the left-field board and the sandstone stair tower);
 *   "East Village, San Diego, CA, USA - panoramio (19).jpg" (Roman
 *     Eugeniusz, CC BY-SA 3.0; the left-field board and sandstone base from
 *     the street);
 *   "Petco Park altitude.jpg" (CC BY 2.0, Flickr), "PetcoBallParkByPhil
 *     Konstantin.jpg" (Phil Konstantin, CC BY-SA 3.0; aerial from the
 *     north-east), "Petco Park from above.jpg" (thegordons, CC BY-SA 2.0;
 *     from the north-east over the right-field board);
 *   "Petco Park dbj.jpg" (Luciof, CC BY-SA 3.0), "Petco-Park.jpg" (Allan
 *     Ferguson, CC BY 2.0; the steel frame and lettering on the east);
 *   "Petco Park San Diego 02.jpg" and "04.jpg" (GualdimG, CC BY-SA 4.0;
 *     inside, the canopy, decks and corner towers), "Petco park.jpg"
 *     (Lahti213, CC BY-SA 4.0), "Petco Park 2024.jpg" (IvanL04, CC0);
 *   "WCNA16 - San Diego Public Library 88.jpg" and "91.jpg" (Mitchazenia,
 *     CC BY-SA 4.0; the right-field board and light tower from behind);
 *   "PetcoParkNight.jpg" (Jamie Lantzy, CC BY-SA 3.0; night).
 *
 * Lettering: PETCO PARK in capitals on the steel over the home plate gate
 * (Gagnon photo), "petco park" over the left-field board (August 2024),
 * WESTERN METAL SUPPLY CO. on the painted band of the 1909 building and small
 * between two storeys of its 7th Avenue front, SAN DIEGO PADRES and WELCOME TO
 * PETCO PARK on the dugout roofs (aerial, May 2011). No lettering is laid out
 * in the seats in any photo, so none is drawn; advertising is left out.
 *
 * Estimated: the centre-field stage and batter's eye in their 2024 state (size
 * from NAIP, heights from the August 2024 photo; both are younger than the
 * lidar); the left-field upper tier and the 2015 board (published size, height
 * from the photo); the number and exact place of slot windows, building
 * windows, aisles and steel braces; the steel frame's member sizes; the
 * dugouts' size; Park Boulevard's fronts, which few photos show.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { Pen } from './lettering'
import { add, box, dot, mix, mul, post, quad, tri, unit } from './stadium-kit'
import { UP, bank, bar, chain, course, facade, loft, mass, sectionPen, sign, text, v3, type Hole, type Op, type Pn, type Sec, type XY } from './sf-oracle-park'

type Mat = 'sand' | 'white' | 'seats' | 'brick' | 'win' | 'lamp' | 'roof'
type P = Record<Mat, Part>
const AX: [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], D2 = Math.SQRT1_2
const flat = (d: XY): V3 => unit([d[0], d[1], 0])

// ---------------------------------------------------------------------------
// The field ring (OSM inner way/37121669), where the lower bowl stops.
const FIELD: XY[] = [
  [-17.5, -29.8], [-11.4, -28.4], [-3.6, -21.8], [15.1, -2.2], [29.9, 24.6], [51.2, 45.8], [51.2, 53.4], [47.5, 58.1], [47.5, 65],
  [50.7, 67.8], [50.6, 69.8], [20.1, 99.9], [-3.1, 104], [-29.4, 104.1], [-29.4, 102], [-48.8, 102], [-90, 60.2], [-90, 55.4],
  [-90.4, 51.6], [-67.7, 29.3], [-67.6, 24.1], [-47.8, -5.2], [-33, -20.5], [-26.2, -27.2],
]
/** The canopy's outer edge (lidar), from Western Metal in left field round home plate to right field. */
const BACK: XY[] = [
  [-119.6, 54.6], [-119.4, 28], [-118.5, 10], [-109, -6.3], [-99.2, -20.1], [-90, -32], [-80.8, -44], [-70.5, -54.3],
  [-60, -65.3], [-47, -73.6], [-32.1, -78.6], [-16.5, -81], [-0.7, -79.6], [13.9, -73.6], [26.5, -64.5], [37.5, -54.3],
  [47.8, -44], [56.5, -32], [65.3, -19.8], [73.1, -5.8], [81.5, 10], [85.9, 26], [87.2, 54.4],
]
const CUM = BACK.reduce<number[]>((c, p, i) => (c.push(i ? c[i - 1] + Math.hypot(p[0] - BACK[i - 1][0], p[1] - BACK[i - 1][1]) : 0), c), [])
const LEN = CUM[CUM.length - 1]
const SEG = BACK.slice(1).map((b, i): XY => { const a = BACK[i], l = CUM[i + 1] - CUM[i]; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] })
const NRM = BACK.map((_, i): XY => {
  const a = SEG[Math.max(0, i - 1)], b = SEG[Math.min(SEG.length - 1, i)], c = 1 + a[0] * b[0] + a[1] * b[1]
  return [(a[0] + b[0]) / c, (a[1] + b[1]) / c]
})
function plan(s: number) {
  let k = 0
  while (k < SEG.length - 1 && CUM[k + 1] < s) k++
  const t = (s - CUM[k]) / (CUM[k + 1] - CUM[k])
  return { p: [mix(BACK[k][0], BACK[k + 1][0], t), mix(BACK[k][1], BACK[k + 1][1], t)] as XY, n: [mix(NRM[k][0], NRM[k + 1][0], t), mix(NRM[k][1], NRM[k + 1][1], t)] as XY, k }
}
const at = (s: number, d: number, z: number): V3 => { const { p, n } = plan(s); return [p[0] + n[0] * d, p[1] + n[1] * d, z] }
const inward = (s: number): V3 => { const n = SEG[plan(s).k]; return [n[0], n[1], 0] }
const soft = (s: number, o: V3): V3 => {
  const k = CUM.findIndex(c => Math.abs(c - s) < 1e-6)
  return k <= 0 || k >= SEG.length ? o : unit([NRM[k][0], NRM[k][1], 0])
}
/** Along the stand, to the reader's right when looking at the field. */
const along = (s: number): V3 => unit(cross(inward(s), UP))
function wallAt(s: number) {
  const { p, n } = plan(s)
  let best = 54
  FIELD.forEach((a, i) => {
    const b = FIELD[(i + 1) % FIELD.length], ex = b[0] - a[0], ey = b[1] - a[1], det = n[0] * ey - n[1] * ex
    const t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / det, u = ((a[0] - p[0]) * n[1] - (a[1] - p[1]) * n[0]) / det
    if (u >= -1e-6 && u <= 1 + 1e-6 && t > 26 && t < best) best = t
  })
  return Math.max(31.4, best)
}
/** The gaps the two corner towers stand in (lidar), and the steel bents every 12 m between them. */
const GAP: [number, number][] = [[CUM[5] - 7.3, CUM[5] + 11], [CUM[16] + 2.6, CUM[18] - 1.6]]
const PIECES: [number, number][] = [[0, GAP[0][0]], [GAP[0][1], GAP[1][0]], [GAP[1][1], LEN]]
const BENTS = PIECES.flatMap(([a, b]) => { const n = Math.round((b - a - 1.6) / 12); return Array.from({ length: n + 1 }, (_, i) => a + 0.8 + ((b - a - 1.6) * i) / n) })

/** The grandstand: lower bowl, club deck and suites, the upper deck in three pieces, the open steel behind, the canopy. */
function stands(p: P, detail: boolean) {
  const { white, seats, roof, sand, win } = p, NA = 36
  const run = (a: number, b: number, sec: Sec, cap: Part, o: { extra?: number[], ways?: number[], hole?: Omit<Hole, 'k'>, seated?: boolean, shade?: boolean } = {}) => {
    const cor = [...CUM, ...(o.extra ?? [])].filter(c => c > a + 0.3 && c < b - 0.3), ev: { s: number, aisle?: boolean, cum?: boolean }[] = cor.map(s => ({ s, cum: true }))
    if (detail && o.seated) for (let i = 0; i < NA; i++) {
      let s = ((i + 0.5) * LEN) / NA
      for (const e of cor) if (Math.abs(e - s) < 1.3) s = e + (s < e ? -1.3 : 1.3)
      if (s > a + 2 && s < b - 2 && !(o.ways ?? []).some(h => Math.abs(h - s) < 2.2)) ev.push({ s: s + 0.6, aisle: true })
    }
    if (detail && o.hole) for (const h of o.ways ?? []) if (h > a + 3 && h < b - 3) ev.push({ s: h - 1.1 }, { s: h + 1.1 })
    ev.sort((x, y) => x.s - y.s)
    const ss = [a], cuts: (number | undefined)[] = [], minor = [false], holes: Hole[] = []
    for (const e of ev) { if (e.aisle) cuts[ss.length - 1] = e.s - 1.2; ss.push(e.s); minor.push(!e.cum) }
    ss.push(b); minor.push(false)
    if (detail && o.hole) for (const h of o.ways ?? []) { const k = ss.findIndex(s => Math.abs(s - h + 1.1) < 1e-9); if (k >= 0) holes.push({ ...o.hole, k }) }
    loft(ss, sec, cap, at, inward, { cuts, minor, holes, aisle: roof, bend: soft })
  }
  // the lower bowl, from the field ring back under the club deck (lidar sections west, south and east)
  const mains = [0, 14, ...CUM.slice(1, -1), LEN - 14, LEN].sort((a, b) => a - b).map(s => { const w = wallAt(s); return [s, w, Math.min(33, 29.8 + (w - 31.4) * 0.33), Math.min(4.4, 2.4 + (w - 31.4) * 0.25)] })
  const front = (s: number, c: number) => { for (let i = 1; i < mains.length; i++) if (s <= mains[i][0] + 1e-9) return mix(mains[i - 1][c], mains[i][c], (s - mains[i - 1][0]) / (mains[i][0] - mains[i - 1][0])); return mains[mains.length - 1][c] }
  const lower: Sec = s => {
    const { q, go, rows } = sectionPen(detail), w = wallAt(s), dc = Math.min(front(s, 2), w - 1.5), zc = front(s, 3)
    go(w, 0, seats, -1); go(w, 2.2, seats, -1)
    if (!detail) { go(w, 2.2, seats, 1); go(dc, zc + 0.2, seats, 1); go(26.5, 6, roof); go(22, 6, sand); go(22, 0, sand); return q }
    go(w - 0.25, 2.2, seats, -1); go(w - 0.25, 1.75, seats, -1)
    rows(w - 1, 1.75, dc, zc, 4, seats); go(dc, zc, roof, 1); rows(dc - 1.9, zc, 26.5, 6, 3, seats)
    go(26.5, 6, roof); go(22, 6, sand); go(22, 0, sand)
    return q
  }
  run(0, LEN, lower, white, { extra: [14, LEN - 14], seated: true })
  // the club deck and the suites, closed on top by the upper concourse at 24.2 m, open to the street below it
  const club: Sec = () => {
    const { q, go, rows } = sectionPen(detail)
    if (!detail) { go(22, 0, seats); go(22, 9.6, white); go(28, 10.2, white); go(28, 11.7, seats, 1); go(19.8, 14.8, win); go(19.8, 18.6, roof); go(20.3, 24.2, roof); go(0, 24.2, white); go(0, 23, sand); go(4.5, 23, sand); go(4.5, 0, sand); return q }
    go(22, 0, seats); go(22, 9.4, white); go(28, 10.2, white); go(28, 11.9, white); go(27.75, 11.9, white); go(27.75, 11.3, seats)
    rows(27.1, 11.3, 19.8, 14.6, 3, seats); go(19.8, 14.6, win); go(19.8, 18.4, white); go(20.3, 18.4, roof); go(20.3, 24.2, roof)
    go(0, 24.2, white); go(0, 23.3, white); go(4.5, 23.3, sand); go(4.5, 0, sand)
    return q
  }
  run(0, LEN, club, white, { seated: true })
  const upper: Sec = () => {
    const { q, go, rows } = sectionPen(detail)
    if (!detail) { go(20.3, 19, white); go(23.6, 20.9, white); go(23.6, 22.4, seats, 1); go(20.2, 24.3, roof); go(17.6, 25.6, seats, 1); go(5.3, 33.2, white); go(5, 31.4, white); go(14.5, 24.1, sand); return q }
    go(20.3, 19, white); go(23.6, 20.7, win); go(23.6, 21.6, white); go(23.6, 22.7, white); go(23.35, 22.7, white); go(23.35, 22, seats)
    rows(22.8, 22, 20.2, 23.9, 2, seats); go(20.2, 24.3, roof); go(17.6, 24.3, white); go(17.6, 25.5, seats)
    rows(17.6, 25.5, 7.2, 32.6, 5, seats); go(7.2, 32.6, roof); go(5.3, 32.6, white); go(5.3, 33.6, white); go(5.05, 33.6, white); go(5.05, 31.4, white); go(14.5, 25.2, sand); go(14.5, 24.1, sand)
    return q
  }
  const canopy = (g: [number, number, Part][]): Sec => () => g.map(([d, z, m]): Pn => ({ d, z, m }))
  for (const [a, b] of PIECES) {
    run(a, b, upper, white, { seated: true })
    // the canopy: white sheet, rising to the front, its open truss and front tube beyond it
    run(a, b, canopy(detail ? [[8.6, 41.4, white], [8.6, 41.85, white], [0, 41.2, white], [0, 40.6, white]] : [[11, 41.3, white], [11, 42, white], [0, 41.2, white], [0, 40.4, white]]), white)
    // the girder at the head of the raking columns, and the balcony band above it
    run(a, b, canopy([[0.9, 32.7, white], [0.9, 33.5, white], [0.2, 33.5, white], [0.2, 32.7, white]]), white)
    if (!detail) continue
    run(a, b, canopy([[0.8, 36.3, white], [0.8, 36.7, white], [0.4, 36.7, white], [0.4, 36.3, white]]), white)
    const st = [a, ...CUM.filter(c => c > a + 0.3 && c < b - 0.3), b]
    chain(white, st.map(s => at(s, 11.8, 42.1)), UP, 0.17, 0.17); chain(white, st.map(s => at(s, 10.2, 41.95)), UP, 0.09, 0.09)
  }
  // concourse floors in the open steel at 18.8 m, and at 9 m along 7th Avenue
  const slabAt = (a: number, b: number, z: number) => run(a, b, canopy([[4.4, z - 0.7, white], [4.4, z, roof], [-0.6, z, white], [-0.6, z - 0.7, white]]), white)
  if (detail) { slabAt(0, LEN, 18.8); slabAt(0, CUM[4], 9) }
  if (detail) for (const [a, b, z] of [...PIECES.map(([a, b]) => [a, b, 24.2]), [0, CUM[4], 18.8], [CUM[7], CUM[15], 18.8], [0, CUM[4], 9]] as [number, number, number][]) {
    // hand rails along the open concourses
    const st = [a + 0.4, ...CUM.filter(c => c > a + 1 && c < b - 1), b - 0.4]; chain(white, st.map(s => at(s, 0.05, z + 1.15)), UP, 0.06, 0.06); chain(white, st.map(s => at(s, 0.05, z + 0.6)), UP, 0.04, 0.04)
  }
  const foot = (s: number) => (s < CUM[8] - 2 || (s > CUM[14] + 4 && s < CUM[17]) ? 0 : 9)
  BENTS.forEach((s, i) => {
    const r = along(s), Q = (e: number, d: number, z: number) => add(at(s, d, z), mul(r, e)), low = foot(s), up = Math.sign(dot(r, sub(at(Math.min(LEN, s + 1), 0, 0), at(Math.max(0, s - 1), 0, 0))))
    // no arm reaches out past the end of its canopy
    const over = (e: number) => PIECES.some(([a, b]) => (Math.abs(s - a) < 2 && e * up < 0) || (Math.abs(s - b) < 2 && e * up > 0))
    if (!detail) { if (i % 2 === 0) { const c = at(s, 0.5, 0); post(white, c[0], c[1], low, 40.6, 0.55, r, 0.4, '-2+2') } else for (const e of [-1, 1]) if (!over(e)) bar(white, Q(0, 0.5, 24.2), at(s + e * up * 4.6, 0.55, 33), 0.3, 0.3, PIECES.some(([a, b]) => Math.min(Math.abs(s - a), Math.abs(s - b)) < 6) ? '-0' : '-0+0'); return }
    bar(white, Q(0, 0.5, low), Q(0, 0.5, 40.8), 0.28, 0.32, '-0+0')
    for (const e of [-1, 1]) {
      if (over(e)) continue
      bar(white, Q(0, 0.5, 24.2), Q(e * 4.7, 0.6, 33), 0.2, 0.2, '-0')
      bar(white, Q(0, 0.5, 18.8), Q(e * 3.7, 0.3, 23.65), 0.16, 0.16, '-0'); bar(white, Q(0, 0.5, low ? 9 : 9), Q(e * 4.3, 0.3, 18.45), 0.18, 0.18, '-0')
      bar(white, Q(0, 0.6, 36.5), Q(e * 5.6, 0.6, 40.8), 0.1, 0.12, '-0')
    }
    bar(white, Q(0, 0.5, 41), Q(0, 11.9, 42.05), 0.13, 0.16, '-0') // rib and front truss
    bar(white, Q(0, 5.1, 33.4), Q(0, 8.3, 41.55), 0.15, 0.15, '-0+0')
    bar(white, Q(0, 14.3, 24.9), Q(0, 1.2, 33.1), 0.2, 0.34, '-0') // raker under the upper deck
  })
  if (!detail) return
  // solar panels laid on the canopy between the bents (NAIP), none on the white ends
  for (let i = 1; i < BENTS.length; i++) {
    const a = BENTS[i - 1] + 0.7, b = BENTS[i] - 0.7
    if (b - a > 14 || !((a > 34 && a < GAP[0][0]) || (a > GAP[0][1] + 16 && b < GAP[1][0] - 13) || (a > GAP[1][1] + 3 && b < LEN - 29))) continue
    const st = [a, ...CUM.filter(c => c > a + 0.3 && c < b - 0.3), b]
    for (let k = 1; k < st.length; k++) {
      const g = [at(st[k - 1], 1.6, 41.36), at(st[k], 1.6, 41.36), at(st[k], 8, 41.84), at(st[k - 1], 8, 41.84)], h: V3 = [0, 0, 0.16], c = mul(add(g[0], g[2]), 0.5)
      quad(seats, add(g[0], h), add(g[1], h), add(g[2], h), add(g[3], h), UP)
      for (const [x, y] of [[0, 1], [2, 3], ...(k === 1 ? [[3, 0]] : []), ...(k === st.length - 1 ? [[1, 2]] : [])]) quad(seats, g[x], g[y], add(g[y], h), add(g[x], h), sub(mul(add(g[x], g[y]), 0.5), c))
    }
  }
  // ways in to the upper deck: pale boxes standing on the cross-walk, their stairs' dark mouths to the field
  for (let i = 1; i < NA; i += 2) {
    const s = (i * LEN) / NA
    if (GAP.some(([a, b]) => s > a - 3 && s < b + 3) || CUM.some(c => Math.abs(c - s) < 1.9) || s < 4 || s > LEN - 4) continue
    const o = inward(s), sd = along(s)
    box(white, at(s, 18.2, 25.5), [sd, o, UP], [1.7, 0.75, 1.2], '-2-1'); box(seats, at(s, 18.99, 25.35), [sd, o, UP], [0.85, 0.07, 1], '-1-2')
  }
  // mullions of the suites
  for (let i = 0; i < 44; i++) { const s = ((i + 0.5) * LEN) / 44; if (!CUM.some(c => Math.abs(c - s) < 0.5)) box(white, at(s, 19.9, 16.5), [along(s), inward(s), UP], [0.2, 0.14, 1.9], '-1-2+2') }
  // the two dugouts, named on their roofs for the crowd behind (photo of May 2011)
  for (const [a, b, t] of [[[-1.6, -19.7], [13, -4.4], 'SAN DIEGO PADRES'], [[-46.2, -7], [-34.4, -19.2], 'WELCOME TO PETCO PARK']] as [XY, XY, string][]) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = flat([b[0] - a[0], b[1] - a[1]]), c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]
    let f = unit(cross(UP, u)); if (dot(f, sub([-17, 20, 0], c)) < 0) f = mul(f, -1)
    const X = (x: number, y: number, z: number) => add(c, add(mul(u, x), add(mul(f, y), [0, 0, z])))
    box(roof, X(0, -1.7, 1.3), [u, f, UP], [l / 2, 1.6, 1.3], '-2'); box(seats, X(0, -1.6, 2.72), [u, f, UP], [l / 2 + 0.2, 1.8, 0.12])
    const w = text(t, 0.26, capitalW); sign(white, w, X(0, -1.6, 2.83), unit(cross(f, UP)), f, UP, 1.7, l - 1.2, 0.15, 0.09)
  }
  // PETCO PARK on the steel over the home plate gate (photo of March 2013)
  { const s = CUM[12] + 6, r = along(s), o = mul(inward(s), -1), c = add(at(s, 0, 34.9), mul(o, 0.5)); for (const z of [33.8, 36]) bar(white, add(c, add(mul(r, -11.4), [0, 0, z - 34.9])), add(c, add(mul(r, 11.4), [0, 0, z - 34.9])), 0.09, 0.09); sign(p.brick, text('PETCO PARK', 0.24, capitalW), add(c, mul(o, 0.1)), r, UP, o, 2.9, 22, 0.33, 0.3, true); sign(white, text('PETCO PARK', 0.24, capitalW), add(c, mul(o, 0.4)), r, UP, o, 2.9, 22, 0.17, 0.09) }
  // foul poles, 1.2 m wide mesh wings turned to home
  for (const [x, y, z] of [[-89.4, 55.8, 28], [50.9, 53.2, 28]]) { const w = flat([-17.5 - x, -14 - y]); post(sand, x, y, 0, z, 0.2, w); box(sand, [x + w[0] * 0.7, y + w[1] * 0.7, 16], [w, unit(cross(UP, w)), UP], [0.4, 0.06, 11.5]) }
}

/** A rack of lights: columns up through the canopy, a box truss on top, rows of lamps to the field. */
function rack(p: P, detail: boolean, a: XY, b: XY, toward: XY, cols: number, z0: number, zb: number, zt: number, rows = 3, brace = true, thick = 0.34) {
  const { white, lamp, seats } = p, L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = flat([b[0] - a[0], b[1] - a[1]]), f = flat(toward), Q = (t: number, w: number, z: number): V3 => [a[0] + u[0] * t + f[0] * w, a[1] + u[1] * t + f[1] * w, z], ax: [V3, V3, V3] = [u, f, UP]
  const at0 = Array.from({ length: cols }, (_, i) => thick + ((L - 2 * thick) * i) / (cols - 1))
  if (!detail) {
    for (const t of at0) { const q = Q(t, 0, 0); post(white, q[0], q[1], z0, zb + 0.1, 0.55, u, 0.28, '-2+2') }
    if (brace) for (let i = 1; i < cols; i++) { const m = (at0[i - 1] + at0[i]) / 2; for (const t of [at0[i - 1], at0[i]]) bar(white, Q(t, 0, Math.max(z0, zb - 10)), Q(m, 0, zb), 0.35, 0.35, '-0') }
    box(white, Q(L / 2, 1, (zb + zt) / 2), ax, [L / 2 + 0.25, 1.3, (zt - zb) / 2]); box(lamp, Q(L / 2, 2.4, (zb + zt) / 2), ax, [L / 2 - 0.6, 0.12, (zt - zb) / 2 - 0.5], '-1')
    return
  }
  for (const t of at0) bar(white, Q(t, 0, z0), Q(t, 0, zt), thick, thick, '-0')
  for (const z of [zb, zt]) { for (const w of [0, 2.4]) bar(white, Q(0, w, z), Q(L, w, z), 0.17, 0.17); for (const t of at0) bar(white, Q(t, 0, z), Q(t, 2.4, z), 0.14, 0.14, '-0+0') }
  const n = Math.round(L / 2.7), dz = (zt - zb - 0.3) / rows
  for (let i = 0; i < n; i++) { const t0 = (L * i) / n, t1 = (L * (i + 1)) / n; bar(white, Q(t0, 0, i % 2 ? zb : zt), Q(t1, 0, i % 2 ? zt : zb), 0.12, 0.12, '-0+0') }
  for (let r = 0; r < rows; r++) {
    const z = zb + 0.35 + dz * (r + 0.5) - 0.1
    if (r) bar(white, Q(0, 2.45, z - dz / 2), Q(L, 2.45, z - dz / 2), 0.09, 0.09)
    for (let i = 0; i < n; i++) { const c = (L * (i + 0.5)) / n; box(lamp, Q(c, 2.75, z), ax, [(L / n) * 0.42, 0.2, dz * 0.36], '-1'); box(seats, Q(c, 2.61, z), ax, [(L / n) * 0.42, 0.06, dz * 0.36], '-0+0+1-2+2') }
  }
  if (brace) for (let i = 1; i < cols; i++) { const m = (at0[i - 1] + at0[i]) / 2; for (const t of [at0[i - 1], at0[i]]) bar(white, Q(t, 0, Math.max(z0, zb - 9)), Q(m, 0, zb), 0.2, 0.2, '-0+0') }
}
/** The four racks on the canopy (lidar: 50.3 to 55.3 m). */
function racks(p: P, detail: boolean) {
  for (const [a, b, n] of [[[-118.6, 50], [-118.4, 23], 3], [[84.6, 24], [86.1, 51], 3], [[-76.9, -47], [-67, -57], 2], [[33.6, -57], [43.7, -47.1], 2]] as [XY, XY, number][]) {
    const u = flat([b[0] - a[0], b[1] - a[1]]); let f = unit(cross(UP, u)); if (dot(f, [-17 - a[0], 10 - a[1], 0]) < 0) f = mul(f, -1)
    rack(p, detail, a, b, [f[0], f[1]], n, 41, 50.3, 55.4)
  }
}

/** A corner tower: two sandstone fins with a lower block between them, balconies and a tall lamp mast on the field side. */
function tower(p: P, detail: boolean, c: XY, dir: XY) {
  const { sand, white, seats, roof, win } = p, f = flat(dir), u = unit(cross(f, UP)), ax: [V3, V3, V3] = [u, f, UP], Q = (t: number, k: number, z: number): V3 => [c[0] + u[0] * t + f[0] * k, c[1] + u[1] * t + f[1] * k, z]
  const R = (t0: number, t1: number, k0: number, k1: number): XY[] => [[t0, k0], [t1, k0], [t1, k1], [t0, k1]].map(([t, k]) => { const q = Q(t, k, 0); return [q[0], q[1]] })
  mass(sand, sand, R(-4.6, -2.5, -8.2, 7.2), 0, 59.5); mass(sand, sand, R(2.5, 4.6, -7, 8.2), 0, 59.5)
  mass(sand, roof, R(-2.5, 2.5, -5.4, 5.6), 0, 47.5)
  if (!detail) {
    for (const [t, k, z] of [[-3.5, -8.2, 30], [3.5, -7, 39], [0, -5.4, 34]] as [number, number, number][]) box(seats, Q(t, k - 0.05, z), ax, [0.9, 0.1, 0.8], '+1')
    for (let i = 0; i < 3; i++) box(white, Q(0, 6.8, 26 + i * 3.8), ax, [2.45, 1.6, 0.5])
    for (const t of [-2, 2]) bar(white, Q(t, 6.6, 33.9), Q(t, 6.6, 50.4), 0.4, 0.4, '-0+0')
    box(white, Q(0, 6.6, 56.4), ax, [2.45, 0.8, 6.2]); box(p.lamp, Q(0, 7.5, 56.4), ax, [2.2, 0.12, 5.8], '-1')
    return
  }
  // small square windows and slots on the street side
  const slot = (o: V3, q: V3, w: number, h: number) => { const r = unit(cross(UP, o)); box(seats, add(q, mul(o, 0.02)), [r, o, UP], [w, 0.08, h], '-1') }
  for (const [t, k, z] of [[-3.5, -8.2, 27], [-3.5, -8.2, 35.4], [3.5, -7, 30.5], [3.5, -7, 41], [0, -5.4, 33], [0, -5.4, 38.5]] as [number, number, number][]) slot(mul(f, -1), Q(t, k, z), 0.55, 0.5)
  for (const [s, k, z] of [[-1, -3, 27], [-1, -3, 35], [1, -2, 31], [1, -2, 39], [1, 3, 27.5], [-1, 3.4, 44]] as [number, number, number][]) slot(mul(u, s), Q(4.6 * s, k, z), 0.6, 0.5)
  // balconies of the tower suites, glazed behind
  box(win, Q(0, 5.66, 31), ax, [2.4, 0.1, 5.95], '-1-0+0')
  for (let i = 0; i < 4; i++) { const z = 25 + i * 3.7; box(white, Q(0, 7.35, z), ax, [2.48, 1.75, 0.2]); box(white, Q(0, 9, z + 0.75), ax, [2.48, 0.1, 0.6], '-2'); for (const s of [-1, 1]) box(white, Q(2.4 * s, 8.6, z + 0.75), ax, [0.08, 0.5, 0.6], '-2') }
  box(white, Q(0, 7.2, 39.6), ax, [2.48, 1.6, 0.16])
  // the lamp mast: a white truss standing in the notch
  for (const t of [-2.1, 2.1]) for (const k of [6.1, 7.6]) bar(white, Q(t, k, 39.7), Q(t, k, 62.6), 0.17, 0.17, '-0')
  for (let i = 0; i <= 7; i++) {
    const z = 41.6 + i * 3
    bar(white, Q(-2.1, 7.6, z), Q(2.1, 7.6, z), 0.11, 0.11, '-0+0'); for (const t of [-2.1, 2.1]) bar(white, Q(t, 6.1, z), Q(t, 7.6, z), 0.09, 0.09, '-0+0')
    if (i) { bar(white, Q(i % 2 ? -2.1 : 2.1, 6.1, z - 3), Q(i % 2 ? 2.1 : -2.1, 6.1, z), 0.1, 0.1, '-0+0'); if (i < 3) bar(white, Q(i % 2 ? 2.1 : -2.1, 7.6, z - 3), Q(i % 2 ? -2.1 : 2.1, 7.6, z), 0.1, 0.1, '-0+0') }
  }
  for (let r = 0; r < 7; r++) for (const t of [-1.25, 1.25]) { const z = 50.9 + r * 1.75; box(p.lamp, Q(t, 8.05, z), ax, [1.1, 0.22, 0.6], '-1'); box(seats, Q(t, 7.9, z), ax, [1.1, 0.07, 0.6], '-0+0+1-2+2') }
}

/** Openings spread along a wall: `n` bays, each `w` wide, at the given heights. */
const bays = (l: number, n: number, z: XY[], w: number, back: Part, bp: Part, detail: boolean, v = 1, off = 0, depth = 0.6): Op[] => Array.from({ length: n }, (_, i) => off + ((i + 0.5) / n) * (l - 2 * off)).flatMap(c => z.map(([z0, z1]): Op => ({ u0: c - w / 2, u1: c + w / 2, z0, z1, depth, back, bar: bp, v: detail ? v : 0, h: [], r: 0.1 })))
/** A building whose listed edges carry openings. */
function block(p: P, wall: Part, top: Part, g: XY[], z0: number, z1: number, faces: Record<number, Op[]>, par = 0, cap?: Part) {
  mass(wall, top, g, z0, z1 - par, { par, cap, skip: Object.keys(faces).map(Number) })
  const sg = Math.sign(g.reduce((s, a, i) => { const b = g[(i + 1) % g.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0))
  for (const [i, ops] of Object.entries(faces)) {
    const a = g[+i], b = g[(+i + 1) % g.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    facade(wall, a, b, [(sg * (b[1] - a[1])) / l, (-sg * (b[0] - a[0])) / l], z0, z1, ops)
  }
}
const len = (g: XY[], i: number) => Math.hypot(g[(i + 1) % g.length][0] - g[i][0], g[(i + 1) % g.length][1] - g[i][1])
/** Scattered slot windows on a wall: [distance along, height, half width, half height]. */
function slots(part: Part, a: XY, b: XY, out: XY, list: [number, number, number, number][]) {
  const u = flat([b[0] - a[0], b[1] - a[1]]), o: V3 = [out[0], out[1], 0]
  for (const [t, z, w, h] of list) box(part, [a[0] + u[0] * t + o[0] * 0.02, a[1] + u[1] * t + o[1] * 0.02, z], [u, o, UP], [w, 0.09, h], '-1')
}

/** The sandstone buildings between the stand and the streets, as the lidar has them. */
function buildings(p: P, detail: boolean) {
  const { sand, white, seats, roof, win } = p
  // 7th Avenue: the concourse deck and the long low office block
  mass(sand, roof, [[-119, 9], [-109, -6.3], [-99.2, -20.1], [-85.4, -38], [-109, -38], [-109, -14], [-119, -14]], 0, 24.05)
  { const g: XY[] = [[-119.3, -14], [-109, -14], [-109, -52], [-119.3, -52]]
    block(p, sand, roof, g, 0, 22.7, { 3: bays(38, detail ? 5 : 3, detail ? [[2.2, 6.4], [10.6, 14.6], [16.6, 20]] : [[10.6, 14.6], [16.6, 20]], detail ? 4.6 : 8, win, white, detail, 2, 0.6), 2: bays(10.3, 2, [[10.6, 14.6], [16.6, 20]], 3, win, white, detail) }, 0.8) }
  // the south-west building: its wall leans up from the street to a stair tower (lidar, photo from the rail line)
  { const T1: XY = [-96, -72], T2: XY = [-80.6, -50.2], B1: XY = [-104.4, -58.2], B2: XY = [-90, -49.6], zb = 4.5
    const g: XY[] = [T1, [-83, -87], [-75, -83.8], [-72.4, -72], [-66, -60.4], T2]
    mass(sand, roof, g, 0, 24.2, { skip: [5] })
    quad(sand, v3(T1, 24.2), v3(T2, 24.2), v3(B2, zb), v3(B1, zb), [-0.6, 0.6, 0.5]); quad(sand, v3(B1, 0), v3(B2, 0), v3(B2, zb), v3(B1, zb), [-0.5, 0.85, 0])
    tri(sand, v3(T1, 24.2), v3(B1, zb), v3(T1, zb), [-0.85, -0.5, 0]); quad(sand, v3(T1, 0), v3(B1, 0), v3(B1, zb), v3(T1, zb), [-0.85, -0.5, 0])
    tri(sand, v3(T2, 24.2), v3(B2, zb), v3(T2, zb), [0, 1, 0]); quad(sand, v3(T2, 0), v3(B2, 0), v3(B2, zb), v3(T2, zb), [0, 1, 0])
    const t: XY[] = [[-94.4, -73.6], [-86.6, -68], [-76, -81.4], [-82.9, -86.6]]
    mass(sand, roof, t, 23.9, 33); mass(sand, roof, [[-85, -59], [-78, -54], [-71.6, -61], [-79.6, -68.4]], 24, 27.6)
    slots(seats, t[3], t[0], [-0.766, -0.643], detail ? [[8.6, 27.3, 2.6, 0.55], [12.6, 30.5, 1.1, 0.4]] : [[8.6, 27.3, 2.8, 0.6]])
    if (detail) slots(seats, g[1], g[0], [-0.756, -0.655], [[4.5, 14, 0.6, 1.2], [14.5, 19, 0.5, 0.9], [10.6, 11.6, 0.5, 1], [3.2, 21.4, 1, 0.5]])
    if (detail) slots(seats, t[2], t[3], [0.641, -0.767], [[3.6, 28.6, 1.4, 0.45]]) }
  // the mid deck, the long terrace building on the south with its loggias, the planted wall in front of it
  mass(sand, roof, [[-72.4, -72], [-63.8, -62.2], [-60.8, -64.8], [-66, -72], [-47.6, -87.4], [-46.4, -98.4], [-73, -84.4]], 0, 18.7)
  { const g: XY[] = [[-79.6, -89.6], [-73, -84.4], [-46.5, -98.4], [-33, -105], [-30.4, -108.6], [-37.4, -118.2]], l = len(g, 5)
    const ops: Op[] = detail ? [
      ...bays(l * 0.46, 4, [[9.6, 13.4]], 4.6, seats, white, detail, 0, 1), ...bays(l * 0.5, 3, [[9.8, 13.2]], 6.6, win, white, detail, 3, 0).map(q => ({ ...q, u0: q.u0 + l * 0.48, u1: q.u1 + l * 0.48 })),
      { u0: 4, u1: 9, z0: 16.6, z1: 18.8, depth: 1, back: seats }, { u0: 11, u1: 24, z0: 18.2, z1: 18.7, depth: 0.5, back: seats }, ...bays(20, 2, [[16.2, 20]], 7, win, white, detail, 2, 0).map(q => ({ ...q, u0: q.u0 + 27, u1: q.u1 + 27, depth: 1.6 })),
    ].map(q => ({ ...q, u0: l - q.u1, u1: l - q.u0 })) : bays(l, 4, [[9.6, 13.4], [16.4, 19.6]], 8, win, white, detail, 0, 0.5)
    block(p, sand, roof, g, 0, 22.7, { 5: ops }, 0.5)
    if (detail) for (let i = 0; i < 3; i++) { const t = 0.52 + i * 0.16; course(white, [mix(-79.6, -37.4, t), mix(-89.6, -118.2, t)], [mix(-79.6, -37.4, t + 0.13), mix(-89.6, -118.2, t + 0.13)], [-0.561, -0.828], 13.5, 13.75, 1.6) } }
  { const g: XY[] = [[-83, -87], [-75.4, -100], [-68, -107.2], [-55, -118.4], [-35.4, -131], [-30.6, -127.6], [-37.4, -118.2], [-79.6, -89.6]]
    mass(sand, roof, g, 0, 9.4, { par: 0.8 })
    if (detail) for (const [i, z] of [[1, 6], [2, 6], [3, 6]] as XY[]) { const a = g[i], b = g[i + 1], l = len(g, i); slots(seats, a, b, [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], [[l / 2, z, l / 2 - 0.8, 0.28], ...(i === 3 ? [[14, 2.4, 3.8, 1.7] as [number, number, number, number]] : [])]) } }
  // the lower blocks behind them and the terrace round the back of the bowl
  mass(sand, roof, [[-61, -75], [-38, -80.4], [-33, -85], [-28.6, -97], [-33, -104.6], [-46.4, -98.2], [-47.6, -87.4]], 0, 13.6)
  mass(sand, roof, [[-66, -59.6], [-58, -62], [-47, -69], [-32, -74], [-16.5, -76.4], [0, -75], [12, -70], [26, -60], [33, -68], [28, -74.6], [15, -82.6], [-6, -92.6], [-12, -97], [-28.6, -97], [-33, -85], [-38, -80.4], [-61, -75], [-66, -72]], 0, 9.05)
  // the broad stair up from the home plate plaza
  { const a: XY = [-13.4, -97], b: XY = [-26.6, -97], n = detail ? 7 : 1, y1 = -113
    for (let i = 0; i < n; i++) { const z = 9.05 - ((i + (n > 1 ? 1 : 0)) * 7.4) / n, ya = -97 - (16 * i) / n, yb = -97 - (16 * (i + 1)) / n; if (n > 1) box(roof, [-20, (ya + yb) / 2, z / 2], AX, [6.6, (ya - yb) / 2, z / 2], '-2') }
    if (n === 1) { quad(roof, v3(a, 9.05), v3(b, 9.05), [b[0], y1, 1.6], [a[0], y1, 1.6], UP); for (const [q, s] of [[a, 1], [b, -1]] as [XY, number][]) quad(sand, v3(q, 0), [q[0], y1, 0], [q[0], y1, 1.6], v3(q, 9.05), [s, 0, 0]); quad(sand, [a[0], y1, 0], [b[0], y1, 0], [b[0], y1, 1.6], [a[0], y1, 1.6], [0, -1, 0]) } }
  // the south tower with its dark lattice crown, the park's sign from the street, its two lower shoulders and the bridge to the stand
  mass(sand, roof, [[-32.4, -109.6], [-27.6, -113], [-31.4, -121], [-37.6, -118]], 0, 33); mass(sand, roof, [[-32.4, -109.6], [-30.2, -106.8], [-14.6, -117.4], [-17.6, -122]], 0, 27.6)
  mass(white, roof, [[-20.8, -82], [-14.4, -81.6], [-28, -107.6], [-32.6, -104.8]], 22.6, 24.3, { under: true })
  { const c: V3 = [-25.2, -120.8, 0], ang = Math.atan2(-5.5, 9), ux: V3 = [Math.cos(ang), Math.sin(ang), 0], uy: V3 = [-Math.sin(ang), Math.cos(ang), 0], hx = 5.8, hy = 4.9, X = (x: number, y: number, z: number) => add(c, add(mul(ux, x), add(mul(uy, y), [0, 0, z])))
    box(sand, X(0, 0, 17.8), [ux, uy, UP], [hx, hy, 17.8], '-2+2'); box(roof, X(0, 0, 35.55), [ux, uy, UP], [hx, hy, 0.05], '-0+0-1+1-2')
    // horizontal slots wrap the street corner, a tall window over them (photo from the rail line)
    for (const z of detail ? [9.6, 15.4, 21.4, 27.4] : [12, 21, 28]) { box(seats, X(1.9, -hy - 0.03, z), [ux, uy, UP], [2.6, 0.1, 0.5], '+1') }
    if (detail) { box(seats, X(4.3, -hy - 0.03, 32.6), [ux, uy, UP], [0.55, 0.1, 1.9], '+1'); for (let i = 0; i < 9; i++) box(win, X(hx + 0.03, 0.6, 3 + i * 3.1), [ux, uy, UP], [0.1, 1, 1.2], '-0') }
    const top = 35.6, crown = 44, ex = hx - 0.15, ey = hy - 0.15
    if (!detail) box(seats, X(0, 0, (top + crown) / 2), [ux, uy, UP], [ex, ey, (crown - top) / 2], '-2')
    else {
      // an open thicket of struts in two staggered layers
      const cs: XY[] = [[-ex, -ey], [ex, -ey], [ex, ey], [-ex, ey]], zz = [top, top + 2.8, top + 5.6, crown]
      for (const k of [1, 0.84]) cs.forEach((a, i) => {
        const b = cs[(i + 1) % 4], n = 5, G = (t: number, z: number) => X(mix(a[0], b[0], t) * k, mix(a[1], b[1], t) * k, z)
        if (k === 1) { bar(seats, G(0, top), G(0, crown), 0.16, 0.16, '-0'); for (const z of zz.slice(1)) bar(seats, G(0, z - 0.1), G(1, z - 0.1), 0.12, 0.12, '-0+0') }
        for (let r = 0; r < 3; r++) for (let j = 0; j < n; j++) { const o = (r + (k < 1 ? 1 : 0)) % 2; bar(seats, G((j + (o ? 1 : 0)) / n, zz[r]), G((j + (o ? 0 : 1)) / n, zz[r + 1]), 0.09, 0.09, k < 1 ? '' : '-0+0'); if (k === 1 && j % 2 === r % 2) bar(seats, G((j + 0.5) / n, zz[r]), G((j + 0.5) / n, zz[r + 1]), 0.08, 0.08, '-0+0') }
      })
      for (let i = 1; i < 4; i++) { bar(seats, X(-ex + (2 * ex * i) / 4, -ey, crown - 0.1), X(-ex + (2 * ex * i) / 4, ey, crown - 0.1), 0.09, 0.09, '-0+0') }
    } }
  // Park Boulevard: separate buildings along an open alley, joined to the stand by bridges at 24 m
  { const g: XY[] = [[27.6, -75.4], [33, -69], [43, -61], [50, -58.6], [54.6, -57.6], [66.6, -66.2], [58, -76], [42, -89]]
    block(p, sand, roof, g, 0, 24.4, { 6: bays(len(g, 6), 3, [[9.6, 14], [15.4, 20.6]], detail ? 4.6 : 5, win, white, detail, 2, 0.8, 1), 7: bays(len(g, 7), 3, [[9.6, 13.4], [15.6, 19.4]], 4.2, win, white, detail, 1, 0.8, 0.8) }, 0.5)
    mass(sand, roof, [[32.6, -75.2], [35.8, -73], [43.8, -82.8], [41, -85]], 23.8, 33); mass(sand, roof, [[45, -64.6], [52, -60.2], [60, -67.2], [53.2, -74]], 23.8, 30)
    const k: XY[] = [[52.8, -57.6], [69, -43.6], [76.4, -50.2], [61, -65.8]]
    mass(sand, roof, k, 0, 33); if (detail) slots(seats, k[3], k[2], [0.711, -0.703], [[4, 20, 0.5, 1.1], [9, 26.6, 0.5, 1.1], [15, 14, 0.5, 1.1], [18.5, 22, 0.5, 1.1], [12.5, 30, 1.6, 0.4], [6, 11, 0.5, 1.1]])
    mass(white, roof, [[44, -44.4], [50, -37.6], [57, -36.6], [65.4, -46.6], [60.6, -50.8]], 22.7, 24.3, { under: true }) }
  mass(sand, roof, [[63, -44], [80, -15.4], [85, -20], [73, -40.6], [69, -43.6]], 0, 18.8)
  { const g: XY[] = [[69, -43.6], [73, -40.6], [85, -20], [92.6, -21.6], [76.4, -50.2]]
    block(p, sand, roof, g, 0, 22.7, { 3: bays(len(g, 3), detail ? 4 : 3, [[9.4, 13.6], [15.4, 19.6]], detail ? 5.4 : 7, win, white, detail, 2, 0.6) }, 0.5) }
  mass(sand, roof, [[79, -10], [82.6, -4.6], [90, -8.6], [86.4, -15]], 0, 33); mass(sand, roof, [[80, -15.4], [86.4, -15], [90, -8.6], [100.6, -14], [96, -21.6], [92.6, -21.6], [85, -20]], 0, 28.6)
  // the round-cornered block over the gate, its north side sloping down like the south-west one
  { const g: XY[] = [[77.4, 0.4], [80.6, 5.6], [91, 0.8], [95.6, 13], [110.4, 5.2], [100.6, -14], [90, -8.6], [82.6, -4.6]], A = g[3], B = g[4], C: XY = [117.6, 18], E2: XY = [102.4, 25.8], zb = 4.6
    mass(sand, roof, g, 0, 24.3, { skip: [3] }); mass(sand, roof, [[92.8, 1], [99.8, 6.4], [105, -1], [99, -7.4]], 24, 28)
    quad(sand, v3(A, 24.3), v3(B, 24.3), v3(C, zb), v3(E2, zb), [0.45, 0.85, 0.7]); quad(sand, v3(C, 0), v3(E2, 0), v3(E2, zb), v3(C, zb), [0.45, 0.85, 0])
    tri(sand, v3(A, 24.3), v3(E2, zb), v3(A, zb), [-0.88, 0.47, 0]); quad(sand, v3(A, 0), v3(E2, 0), v3(E2, zb), v3(A, zb), [-0.88, 0.47, 0])
    tri(sand, v3(B, 24.3), v3(C, zb), v3(B, zb), [0.88, -0.47, 0]); quad(sand, v3(B, 0), v3(C, 0), v3(C, zb), v3(B, zb), [0.88, -0.47, 0])
    slots(seats, g[5], g[4], [0.89, -0.455], detail ? [[3, 20, 0.5, 1], [7, 13, 0.5, 1], [12, 21, 2, 0.4], [16, 9, 0.5, 1], [18.6, 17, 0.5, 1]] : [[11, 20, 3, 0.5]]) }
  // the 9 m terraces beside the alley and behind right field, the narrow strip of offices on the back of the stand
  mass(sand, roof, [[57, -34], [64, -20], [72, -6], [80, 9], [85, 26], [86.6, 57], [101.8, 57], [102.4, 25.8], [95.6, 13], [91, 0.8], [80.6, 5.6], [77.4, 0.4], [79, -10], [80, -15.4], [63, -44]], 0, 9.05)
  mass(sand, roof, [[66.6, -68.4], [78.6, -52], [93.4, -22.4], [97, -23.8], [84.4, -52], [70, -71.6]], 0, 7.6)
  { const g: XY[] = [[87.4, 25], [87.4, 57], [93.2, 57], [93.2, 25]]; block(p, sand, roof, g, 9, 22.7, { 2: bays(32, detail ? 5 : 3, [[10.6, 13.6], [16, 20]], detail ? 4.4 : 7, win, white, detail, 2, 0.6) }) }
  // the long grey building over the right-field gate, its decks facing the field (lidar 21 to 24 m)
  { const g: XY[] = [[68.4, 57], [68.4, 66], [117, 66], [117, 57]]; mass(sand, roof, g, 0, 22.4, { par: 0.5 }); mass(sand, roof, [[84, 59.6], [113, 59.6], [113, 62.6], [84, 62.6]], 21.7, 24.2)
    if (detail) { for (const z of [12.6, 16.6, 20.6]) { box(white, [67.2, 61.5, z], AX, [1.4, 4.4, 0.25], '+0'); box(white, [65.9, 61.5, z + 0.8], AX, [0.1, 4.4, 0.6], '-2') } for (let i = 0; i < 6; i++) { box(win, [74 + i * 7.6, 66.02, 17], AX, [2.4, 0.09, 1.2], '-1'); box(win, [74 + i * 7.6, 66.02, 11], AX, [2.4, 0.09, 1.2], '-1') } } else box(white, [67.6, 61.5, 17.6], AX, [0.9, 4.4, 1.6], '+0') }
}

/** The heavy, painted capitals of the 1909 Western Metal Supply Co. band, and the round lower-case letters of the park's own sign. */
const glyph = (c: string): { pen: Pen, w: number } => {
  const p = new Pen(), T = Math.PI / 2
  if (c === ' ') return { pen: p, w: 0.32 }
  if (c === '.') return { pen: p.moveTo([0.05, 0]).lineTo([0.05, 0.14]), w: 0.1 }
  if (c === 'p') return { pen: p.moveTo([0, -0.32]).lineTo([0, 0.7]).moveTo([0.33, 0.34]).circle([0.33, 0.34], 0.33, 0.35, 12), w: 0.68 }
  if (c === 'e') return { pen: p.moveTo([0.04, 0.38]).lineTo([0.64, 0.38]).arc([0.34, 0.36], T * 3.3, 9), w: 0.68 }
  if (c === 't') return { pen: p.moveTo([0.16, 0.95]).lineTo([0.16, 0.12]).lineTo([0.24, 0.02]).lineTo([0.38, 0.02]).moveTo([0, 0.68]).lineTo([0.38, 0.68]), w: 0.38 }
  if (c === 'c') return { pen: p.moveTo([0.58, 0.56]).arc([0.34, 0.35], T * 3.1, 9), w: 0.6 }
  if (c === 'o') return { pen: p.circle([0.34, 0.35], 0.34, 0.35, 12), w: 0.68 }
  if (c === 'a') return { pen: p.circle([0.33, 0.35], 0.33, 0.35, 12).moveTo([0.66, 0.7]).lineTo([0.66, 0]), w: 0.68 }
  if (c === 'r') return { pen: p.moveTo([0, 0]).lineTo([0, 0.7]).moveTo([0, 0.42]).lineTo([0.14, 0.64]).lineTo([0.34, 0.68]), w: 0.36 }
  return { pen: p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.48, 0.7]).lineTo([0.04, 0.3]).moveTo([0.18, 0.42]).lineTo([0.52, 0]), w: 0.52 }
}

/** Western Metal Supply Co., 1909: brick, four storeys, its painted sign band, balconies to the field and the rooftop terrace. */
function western(p: P, detail: boolean) {
  const { brick, seats, white, win, roof, sand } = p, x0 = -120.6, x1 = -89.6, y0 = 56.2, y1 = 87.6, H = 24.2, T = 25.2
  const g: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  // west front (7th Avenue): seven bays of paired windows in four storeys; the storey bands and the corbelled cornice
  const west = y1 - y0, wops: Op[] = Array.from({ length: detail ? 7 : 6 }, (_, i) => ((i + 0.5) / (detail ? 7 : 6)) * (west - 1.6) + 0.8).flatMap(c => ([[2.5, 5.4], [7.6, 11], [12.8, 16], [17.8, 21]] as XY[]).map(([z0, z1]): Op => ({ u0: c - (detail ? 1.55 : 1.7), u1: c + (detail ? 1.55 : 1.7), z0, z1, depth: 0.5, back: win, bar: seats, v: detail ? 1 : 0, h: detail ? [z1 - 0.9] : [], r: 0.08 })))
  const east: Op[] = Array.from({ length: detail ? 7 : 5 }, (_, i) => ((i + 0.5) / (detail ? 7 : 5)) * (west - 1.6) + 0.8).flatMap(c => ((detail && c < 17 ? [[3.6, 6.8], [8.8, 11.8], [13.6, 16.8], [18.8, 21]] : [[13.4, 16.8], [18.8, 21]]) as XY[]).map(([z0, z1]): Op => ({ u0: c - 1.6, u1: c + 1.6, z0, z1, depth: 0.5, back: win, bar: seats, v: detail ? 1 : 0, h: [], r: 0.08 })))
  block(p, brick, roof, g, 0, T, { 1: east, 3: wops }, 1, sand)
  // the black band under the parapet and the painted name on three sides
  const S: [XY, XY, XY][] = [[[x1, y0], [x1, y1], [1, 0]], [[x1, y1], [x0, y1], [0, 1]], [[x0, y0], [x1, y0], [0, -1]]]
  for (const [a, b, o] of S) course(seats, a, b, o, 21.5, 24.1, 0.16)
  if (detail) {
    course(brick, [x0, y1], [x0, y0], [-1, 0], 21.7, 22.1, 0.2); course(brick, [x0, y1], [x0, y0], [-1, 0], 24.3, 24.9, 0.4); course(brick, [x0, y1], [x0, y0], [-1, 0], 6.2, 6.7, 0.2); course(brick, [x0, y1], [x0, y0], [-1, 0], 11.7, 12.05, 0.12)
    for (let i = 0; i < 24; i++) box(brick, [x0 - 0.12, y0 + 0.7 + (i * (west - 1.4)) / 23, 23.7], AX, [0.14, 0.24, 0.6], '+0')
    const wide = (t: string, gap: number) => text(t, gap, c => (c === '.' ? glyph(c) : capitalW(c)))
    sign(white, wide('WESTERN METAL SUPPLY CO.', 0.27), [x1 + 0.15, (y0 + y1) / 2, 22.8], [0, 1, 0], UP, [1, 0, 0], 1.6, 29.6, 0.2, 0.09)
    sign(white, wide('SUPPLY CO.', 0.27), [-114.1, y1 + 0.15, 22.8], [-1, 0, 0], UP, [0, 1, 0], 1.7, 11.6, 0.2, 0.09)
    sign(white, wide('SUPPLY CO.', 0.27), [-96.2, y0 - 0.15, 22.8], [1, 0, 0], UP, [0, -1, 0], 1.6, 12, 0.2, 0.09)
    sign(sand, text('WESTERN METAL SUPPLY CO.', 0.3, c => (c === '.' ? glyph(c) : capitalW(c))), [x0 - 0.02, (y0 + y1) / 2, 12.42], [0, -1, 0], UP, [-1, 0, 0], 0.55, 13, 0.14, 0.09)
    // north side: bricked-up openings, two loading doors, the fire ladder's landings on the west front
    for (const x of [-117.6, -114, -110.4]) box(seats, [x, y1 + 0.02, 16], AX, [1.2, 0.08, 0.12], '-1')
    for (const x of [-117.4, -112.4]) { box(roof, [x, y1 + 0.02, 2.6], AX, [1.9, 0.09, 2.2], '-1'); box(seats, [x, y1 + 0.3, 5.2], AX, [2.3, 0.4, 0.2], '-1') }
    for (const z of [7.4, 12.6, 17.6]) { box(seats, [x0 - 0.65, y0 + 6.7, z], AX, [0.65, 2.1, 0.08], '+0'); box(seats, [x0 - 1.25, y0 + 6.7, z + 1], AX, [0.05, 2.1, 0.06]); for (const y of [4.6, 8.8]) bar(seats, [x0 - 1.25, y0 + y, z], [x0 - 1.25, y0 + y, z + 1.05], 0.05, 0.05, '-0') }
    for (const z of [7.4, 12.6]) for (const y of [-0.35, 0.35]) bar(seats, [x0 - 0.9, y0 + 5.2 + y, z + 0.1], [x0 - 0.9, y0 + 8 + y, z + 5.1], 0.07, 0.07, '-0+0')
  }
  // three balconies of seats down the field side, splayed at their south end (photo of August 2024)
  for (const z of detail ? [7.4, 12.2, 17.2] : [11.4, 17]) {
    const q: XY[] = [[x1, 58], [-85.2, 58], [-85.2, 87.4], [x1, 87.4]]
    mass(white, seats, q, z, z + (detail ? 0.5 : 1.7), { under: true })
    if (!detail) continue
    for (let r = 0; r < 2; r++) box(seats, [x1 + 0.75 + r * 1.3, 72.7, z + 0.98 - r * 0.24], AX, [0.65, 14.3, 0.48 - r * 0.24], '-2-0')
    for (const [a, b] of [[q[0], q[1]], [q[1], q[2]], [q[2], q[3]]] as [XY, XY][]) { const u = flat([b[0] - a[0], b[1] - a[1]]), l = Math.hypot(b[0] - a[0], b[1] - a[1]); box(white, [(a[0] + b[0]) / 2 + u[1] * -0.08, (a[1] + b[1]) / 2 + u[0] * 0.08, z + 1], [u, unit(cross(UP, u)), UP], [l / 2, 0.08, 0.55], '-2') }
    for (let i = 0; i < 6; i++) { const y = 58.6 + i * 5.64; bar(white, [x1, y, z - 1.6], [-85.6, y, z - 0.02], 0.12, 0.16, '-0') }
  }
  // the roof: bleacher rows to the field, the lounge with its pergola
  if (detail) { for (let r = 0; r < 4; r++) box(seats, [-91.2 - r * 0.95, 71.6, 24.45 + r * 0.24], AX, [0.48, 13.6, 0.25 + r * 0.24], '-2') } else box(seats, [-92.6, 71.6, 24.7], AX, [1.9, 13.6, 0.5], '-2')
  mass(white, roof, [[-111, 57.6], [-97.4, 57.6], [-97.4, 68], [-111, 68]], 24, 28.6); mass(white, roof, [[-106.4, 59.4], [-97.8, 59.4], [-97.8, 64.6], [-106.4, 64.6]], 28.4, 30.4)
  if (!detail) { mass(white, white, [[-112, 67.9], [-97.4, 67.9], [-97.4, 77], [-112, 77]], 28.2, 28.8, { under: true }); return }
  box(win, [-104, 68.02, 26], AX, [5.6, 0.09, 1.5], '-1')
  for (const x of [-111.8, -104.8, -97.8]) { post(white, x, 76.8, 24.2, 28.6, 0.12); bar(white, [x, 68, 28.7], [x, 77.2, 28.7], 0.1, 0.16) }
  for (let i = 0; i < 7; i++) bar(white, [-112.2, 69 + i * 1.3, 28.95], [-97.4, 69 + i * 1.3, 28.95], 0.08, 0.1)
}
const HEAVY: Record<string, (p: Pen) => number> = {
  W: p => { p.moveTo([0, 1]).lineTo([0.2, 0]).lineTo([0.42, 0.86]).lineTo([0.64, 0]).lineTo([0.84, 1]); return 0.84 },
  E: p => { p.moveTo([0.5, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0]).moveTo([0, 0.5]).lineTo([0.42, 0.5]); return 0.5 },
  S: p => { p.moveTo([0.56, 0.82]).lineTo([0.42, 1]).lineTo([0.12, 1]).lineTo([0, 0.86]).lineTo([0, 0.64]).lineTo([0.56, 0.38]).lineTo([0.56, 0.14]).lineTo([0.44, 0]).lineTo([0.12, 0]).lineTo([0, 0.18]); return 0.56 },
  T: p => { p.moveTo([0, 1]).lineTo([0.6, 1]).moveTo([0.3, 1]).lineTo([0.3, 0]); return 0.6 },
  R: p => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.42, 1]).lineTo([0.56, 0.86]).lineTo([0.56, 0.62]).lineTo([0.42, 0.48]).lineTo([0, 0.48]).moveTo([0.3, 0.48]).lineTo([0.58, 0]); return 0.58 },
  N: p => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.56, 0]).lineTo([0.56, 1]); return 0.56 },
  M: p => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.36, 0.3]).lineTo([0.72, 1]).lineTo([0.72, 0]); return 0.72 },
  A: p => { p.moveTo([0, 0]).lineTo([0.32, 1]).lineTo([0.64, 0]).moveTo([0.14, 0.34]).lineTo([0.5, 0.34]); return 0.64 },
  L: p => { p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.46, 0]); return 0.46 },
  U: p => { p.moveTo([0, 1]).lineTo([0, 0.14]).lineTo([0.13, 0]).lineTo([0.44, 0]).lineTo([0.57, 0.14]).lineTo([0.57, 1]); return 0.57 },
  P: p => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.42, 1]).lineTo([0.56, 0.86]).lineTo([0.56, 0.58]).lineTo([0.42, 0.44]).lineTo([0, 0.44]); return 0.56 },
  Y: p => { p.moveTo([0, 1]).lineTo([0.31, 0.46]).lineTo([0.62, 1]).moveTo([0.31, 0.46]).lineTo([0.31, 0]); return 0.62 },
  D: p => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.4, 1]).lineTo([0.56, 0.84]).lineTo([0.56, 0.16]).lineTo([0.4, 0]).lineTo([0, 0]); return 0.56 },
  I: p => { p.moveTo([0.05, 0]).lineTo([0.05, 1]); return 0.1 },
  G: p => { p.moveTo([0.56, 0.78]).lineTo([0.56, 0.86]).lineTo([0.43, 1]).lineTo([0.13, 1]).lineTo([0, 0.86]).lineTo([0, 0.14]).lineTo([0.13, 0]).lineTo([0.43, 0]).lineTo([0.56, 0.14]).lineTo([0.56, 0.46]).lineTo([0.32, 0.46]); return 0.56 },
  K: p => { p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.54, 1]).lineTo([0.04, 0.44]).moveTo([0.2, 0.6]).lineTo([0.58, 0]); return 0.58 },
  C: p => { p.moveTo([0.56, 0.76]).lineTo([0.56, 0.86]).lineTo([0.43, 1]).lineTo([0.13, 1]).lineTo([0, 0.86]).lineTo([0, 0.14]).lineTo([0.13, 0]).lineTo([0.43, 0]).lineTo([0.56, 0.14]).lineTo([0.56, 0.26]); return 0.56 },
  O: p => { p.moveTo([0.13, 0]).lineTo([0, 0.14]).lineTo([0, 0.86]).lineTo([0.13, 1]).lineTo([0.44, 1]).lineTo([0.57, 0.86]).lineTo([0.57, 0.14]).lineTo([0.44, 0]).lineTo([0.13, 0]); return 0.57 },
  ' ': () => 0.12,
}
function capitalW(c: string): { pen: Pen, w: number } { const pen = new Pen(), w = HEAVY[c](pen); return { pen, w } }

/** Left field: the stair tower, the two-tier stand and the big video board of 2015. */
function leftField(p: P, detail: boolean) {
  const { sand, white, seats, roof, win } = p
  mass(sand, roof, [[-102, 87.6], [-93.6, 87.6], [-93.6, 97.6], [-102, 97.6]], 0, 24.7)
  { const g: XY[] = [[-107.6, 87.6], [-102, 87.6], [-102, 104.8], [-107.6, 104.8]]; mass(sand, roof, g, 0, 33.2)
    if (detail) { // the long upright slot and the slanting ones (photos from the north-west)
      for (let i = 0; i < 5; i++) box(seats, [-107.62, 91.4, 4.6 + i * 4.5], AX, [0.09, 0.22, 2], '+0')
      for (const z of [6.4, 11.8, 17.2, 22.6]) { const u = unit([0, -0.8, 0.62]); box(seats, [-107.62, 97.6, z], [u, [-1, 0, 0], unit(cross(u, [-1, 0, 0]))], [2.4, 0.09, 0.16], '-1') }
      for (const z of [8, 14.2, 20.4]) box(seats, [-107.62, 104.1, z], AX, [0.09, 0.55, 0.5], '+0'); for (const z of [8, 14.2, 20.4]) box(seats, [-106.9, 104.82, z], AX, [0.55, 0.09, 0.5], '-1')
      for (const [x, y] of [[-105.6, 101.5], [-104.4, 96], [-105.2, 92]]) box(roof, [x, y, 33.5], AX, [0.9, 0.7, 0.4], '-2')
    } else box(seats, [-107.62, 94, 15], AX, [0.1, 0.3, 11], '+0') }
  // the lower tier along the warning track, the upper one overhanging it behind a ribbon board
  const low: Sec = () => { const { q, go, rows } = sectionPen(detail); go(0, 0, seats); go(0, 3.4, seats); if (detail) { go(-0.25, 3.4, seats); go(-0.25, 2.7, seats); rows(-0.9, 2.7, -9, 5.8, 4, seats) } else go(0, 3.4, seats, 1); go(-9, 6, roof); go(-10, 6, sand); go(-10, 0, sand); return q }
  bank([-84.6, 66.2], [-50.4, 101.2], [-1, 1], low, white, roof, 5, detail)
  const high: Sec = () => {
    const { q, go, rows } = sectionPen(detail)
    if (!detail) { go(-10, 0, sand); go(-10, 6.6, white); go(-6, 7, win); go(-6, 8.6, seats, 1); go(-18, 13.8, roof); go(-19, 15.8, roof); go(-25.4, 15.8, white); go(-25.4, 0, sand); return q }
    go(-9.6, 0, sand); go(-9.6, 6.4, white); go(-6, 7, win); go(-6, 8.1, white); go(-6, 8.8, white); go(-6.25, 8.8, white); go(-6.25, 8, roof); go(-7.8, 8, seats)
    rows(-7.8, 8, -18, 13.6, 5, seats); go(-18, 13.6, roof); go(-18.8, 13.6, sand); go(-18.8, 15.8, roof); go(-25.4, 15.8, white); go(-25.4, 15, white); go(-23, 15, sand); go(-23, 0, sand)
    return q
  }
  bank([-83, 67.8], [-50.6, 101], [-1, 1], high, white, roof, 5, detail, (s, d) => (s === 0 ? s + Math.max(0, d - 10) * 0.2 : s))
  mass(sand, roof, [[-91.6, 91.6], [-93.2, 97.6], [-91, 117.6], [-66, 117.6], [-68.6, 115.6]], 0, 8.4)
  // the board: 37.7 by 18.8 m, dark behind, lit in front; the park's name on the panel over it, the lamps over that
  const A: XY = [-91.6, 91.8], B: XY = [-65.6, 118.6], u = flat([B[0] - A[0], B[1] - A[1]]), f: V3 = unit(cross(u, UP)), L = Math.hypot(B[0] - A[0], B[1] - A[1]), ax: [V3, V3, V3] = [u, f, UP], Q = (t: number, k: number, z: number): V3 => [A[0] + u[0] * t + f[0] * k, A[1] + u[1] * t + f[1] * k, z]
  box(seats, Q(L / 2, 0, 31.2), ax, [L / 2, 1.5, 9.7]); box(win, Q(L / 2, 1.56, 31.2), ax, [L / 2 - 0.5, 0.12, 9.2], '-1')
  for (const t of detail ? [3, 13.2, 24.4, L - 3] : [4, L - 4]) { const c = Q(t, 0.2, 0); post(white, c[0], c[1], detail ? 8.4 : 0, 21.6, 0.5, u, 0.5, '-2+2'); if (detail) { bar(white, Q(t, -0.4, 8.6), Q(t + (t > L / 2 ? -4.6 : 4.6), -0.4, 15), 0.2, 0.2); bar(white, Q(t, -3.4, 15.8), Q(t, -0.6, 21.8), 0.2, 0.2) } }
  const n0 = 13.4, n1 = 24.2
  if (detail) {
    for (const z of [26, 31, 36]) box(roof, Q(L / 2, -1.9, z), ax, [L / 2 - 1, 0.4, 0.12]); for (let i = 0; i <= 8; i++) bar(roof, Q(1.2 + (i * (L - 2.4)) / 8, -1.66, 21.8), Q(1.2 + (i * (L - 2.4)) / 8, -1.66, 40.6), 0.12, 0.16)
    box(seats, Q(19.4, 1, 44.1), ax, [9, 0.3, 2]); const t = text('petco park', 0.13, glyph)
    sign(white, t, Q(19.4, 1.28, 44.45), u, UP, f, 2.2, 15.6, 0.15, 0.12); for (const t2 of [12.4, 19.4, 26.4]) bar(white, Q(t2, 0.4, 40.8), Q(t2, 0.4, 44.6), 0.18, 0.18, '-0')
  } else box(seats, Q(19.4, 1, 43.4), ax, [9, 0.3, 2.6])
  const a = Q(n0, -0.6, 0), b = Q(n1, -0.6, 0); rack(p, detail, [a[0], a[1]], [b[0], b[1]], [f[0], f[1]], 2, 40.8, 54.6, 61, 5)
}

/** Right field: two tiers on the diagonal, the corner section to the foul pole, the three-panel board and its lamps. */
function rightField(p: P, detail: boolean) {
  const { sand, white, seats, roof, win } = p, G = (u: number, v: number, z: number): V3 => [(u + v) * D2, (v - u) * D2, z], V0 = 84.6
  // lower tier: straight along the wall, then turned round the corner to the foul pole
  const lowSec: Sec = () => {
    const { q, go, rows } = sectionPen(detail)
    if (!detail) { go(0, 0, seats); go(0, 3.4, seats, 1); go(-8, 6.1, seats, 1); go(-18.5, 9.8, roof); go(-24, 9.8, sand); go(-24, 0, sand); return q }
    go(0, 0, seats); go(0, 3.6, seats); go(-0.25, 3.6, seats); go(-0.25, 2.8, seats); rows(-0.9, 2.8, -7, 5.9, 3, seats); go(-7, 6, roof); rows(-9.4, 6, -18.5, 9.7, 4, seats); go(-18.5, 9.7, roof); go(-24, 9.7, sand); go(-24, 0, sand)
    return q
  }
  const place = (s: number, e: number, z: number): V3 => {
    const d = -e
    if (s <= 44.6) return G(-59 + s, V0 + d, z)
    if (s === 46) return [50.8 + d * 0.9, 66.6 + d * 0.42, z] // the bend
    return [51.4 + d, 57.2, z]
  }
  const inw = (s: number): V3 => (s < 45 ? [-D2, -D2, 0] : s < 47 ? unit([-0.9, -0.42, 0]) : [-1, 0, 0])
  const ss = [0], cuts: (number | undefined)[] = [], minor = [false]
  if (detail) for (let i = 1; i < 5; i++) { cuts[ss.length - 1] = i * 8.9 - 0.6; ss.push(i * 8.9 + 0.6); minor.push(true) }
  ss.push(44.6, 46, 48); minor.push(false, false, false); if (detail) { cuts[ss.length - 3] = 45.8; cuts[ss.length - 2] = 47.8 }
  loft(ss, lowSec, white, place, inw, { cuts, minor, aisle: roof, bend: (s, w) => (Math.abs(s - 46) < 0.1 ? unit([-0.9, -0.42, 0]) : w) })
  // upper tier: its north corner cut along the street, its south end running out behind the corner section
  const o: XY = [D2, D2], a = G(-59, V0 + 18.6, 0), b = G(-8.6, V0 + 18.6, 0)
  bank([a[0], a[1]], [b[0], b[1]], o, () => {
    const { q, go, rows } = sectionPen(detail)
    if (!detail) { go(-5.4, 9, white); go(0, 14, win); go(0, 16.6, seats, 1); go(-7.6, 19.2, seats, 1); go(-18.4, 25.6, white); go(-19.8, 25.6, white); go(-19.8, 24.4, white); go(-12, 18.4, sand); go(-12, 0, sand); go(-5.4, 0, sand); return q }
    go(-5.4, 9, white); go(0, 14, win); go(0, 15.2, white); go(0, 16.6, white); go(-0.25, 16.6, white); go(-0.25, 15.6, seats); rows(-0.9, 15.6, -6, 18.6, 2, seats); go(-6, 18.8, roof); go(-8.6, 18.8, white); go(-8.6, 20, seats)
    rows(-8.6, 20, -17.8, 25.3, 4, seats); go(-17.8, 25.4, roof); go(-19.8, 25.4, white); go(-19.8, 24.4, white); go(-12, 18.4, sand); go(-12, 0, sand); go(-5.4, 0, sand)
    return q
  }, white, roof, 6, detail, (s, d) => (s === 0 ? Math.max(0, d - 13.2) : s > 50 ? s + d * 0.34 : s))
  // the open white steel on its back, and the sandstone stair tower against it
  const deck = (z: number) => { const g = [[-44, 30.8], [-5, 30.8], [-4, 37.6], [-34, 37.6]].map(([u, v]): XY => { const q = G(u, V0 + v, 0); return [q[0], q[1]] }); mass(white, roof, g, z - 0.7, z, { under: true }) }
  if (detail) deck(9.4); deck(18.6)
  for (let i = 0; i < (detail ? 5 : 3); i++) {
    const u = detail ? -34 + i * 7.4 : -32 + i * 13
    bar(white, G(u, V0 + 37.6, 0), G(u, V0 + 37.6, 25), detail ? 0.28 : 0.5, detail ? 0.28 : 0.5, '-0+0')
    if (detail) { bar(white, G(u, V0 + 30.8, 18.7), G(u, V0 + 38, 24.4), 0.18, 0.18); for (const e of [-3.4, 3.4]) { bar(white, G(u, V0 + 37.6, 18.8), G(u + e, V0 + 37.4, 24.6), 0.16, 0.16); bar(white, G(u, V0 + 37.6, 9.6), G(u + e, V0 + 37.4, 18.1), 0.16, 0.16) } }
  }
  { const g: XY[] = [[60.4, 121.6], [67, 125.4], [75.4, 116.4], [73.6, 109.4], [69.6, 111.4]]; mass(sand, roof, g, 0, 23.7); mass(sand, roof, [[66.6, 120.6], [70.8, 121.2], [75, 116.5], [71.6, 113.4]], 23.5, 26.8)
    if (detail) slots(win, g[1], g[2], [0.731, 0.682], ([8.2, 11.9, 15.6, 19.3] as number[]).flatMap(z => [[1.6, z, 0.42, 1.1], [10.4, z - 0.6, 0.42, 1.1]] as [number, number, number, number][])) }
  // the terrace behind the corner, with its flagpoles
  mass(sand, roof, [[68.4, 66], [94.6, 66], [94.6, 84.6], [88, 91.6], [72, 83]], 0, 18.7, { par: 0 })
  if (detail) for (let i = 0; i < 7; i++) { post(white, 74 + i * 3, 71 + i * 1.6, 18.7, 27.4, 0.08); }
  // the board: three panels 35 m long on masts; the lamp tower rises through it (lidar 30 to 37.5, 52.7 to 57.7)
  const A = G(-41.4, V0 + 36.4, 0), B = G(-6, V0 + 36.4, 0), u: V3 = unit(sub(B, A)), f: V3 = [-D2, -D2, 0], L = Math.hypot(...sub(B, A)), Q = (t: number, k: number, z: number): V3 => add(add(A, mul(u, t)), add(mul(f, k), [0, 0, z])), ax: [V3, V3, V3] = [u, f, UP]
  if (detail) {
    for (const [x0, x1] of [[0, 9.6], [10.1, 25.3], [25.8, L]]) { box(seats, Q((x0 + x1) / 2, 0.4, 33.9), ax, [(x1 - x0) / 2, 0.7, 4]); box(win, Q((x0 + x1) / 2, 1.12, 33.9), ax, [(x1 - x0) / 2 - 0.25, 0.12, 3.75], '-1') }
    for (const t of [0.2, 7, 14.6, 20.8, 28.4, L - 0.2]) { bar(white, Q(t, -0.9, 25.3), Q(t, -0.9, 38.2), 0.2, 0.2, '-0'); bar(white, Q(t, -0.6, 28.4), Q(t, 1.6, 26), 0.14, 0.14) }
    for (const z of [29.8, 38]) bar(white, Q(0, -0.9, z), Q(L, -0.9, z), 0.16, 0.16)
    for (let i = 0; i < 9; i++) { const t = 2 + (i * (L - 4)) / 8; bar(white, Q(t, -0.6, 38.1), Q(t, 2.6, 38.5), 0.07, 0.07); box(roof, Q(t, 2.7, 38.6), ax, [0.7, 0.25, 0.12]) }
  } else { box(seats, Q(L / 2, 0.2, 33.9), ax, [L / 2, 0.9, 4]); box(win, Q(L / 2, 1.16, 33.9), ax, [L / 2 - 0.4, 0.12, 3.6], '-1') }
  const c0 = Q(12.2, -1.9, 0), c1 = Q(23.2, -1.9, 0); rack(p, detail, [c0[0], c0[1]], [c1[0], c1[1]], [f[0], f[1]], 2, 0, 51.8, 57.8, 4)
}

/** Centre field: the wall, the bullpens, the low seats and the batter's eye under its new roof (state of August 2024, estimated). */
function centreField(p: P, detail: boolean) {
  const { white, seats, roof, sand } = p
  const wall = (a: XY, b: XY, z: number, r = 0.2) => { const u = flat([b[0] - a[0], b[1] - a[1]]); box(seats, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z / 2], [u, unit(cross(UP, u)), UP], [Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, r, z / 2], '-2') }
  wall([-50.2, 102.3], [-29.4, 102.3], 3.4); wall([-29.4, 104.4], [-3.1, 104.4], 3.4); wall([-3.1, 104.4], [20.2, 100.2], 3.4)
  if (detail) { wall([-29.6, 102.3], [-29.6, 110.5], 3.4); wall([-49.6, 110.6], [-29.6, 110.6], 3.4); wall([-39.6, 102.5], [-39.6, 110.4], 2.6) }
  // the dark wall behind the pitcher, its two wings and the stage building with a metal roof falling to the field
  mass(sand, roof, [[-33, 112.8], [-4.6, 112.8], [-4.6, 118.4], [-33, 118.4]], 0, 5.6)
  box(seats, [-17.4, 119.8, 7], AX, [13, 1.5, 7], '-2')
  box(seats, [-32.4, 119.2, 4.4], AX, [2, 1.2, 4.4], '-2'); box(seats, [-2.6, 119.2, 4.4], AX, [1.8, 1.2, 4.4], '-2')
  if (detail) { for (const x of [-26, -10]) box(p.win, [x, 118.28, 10.2], AX, [2.6, 0.09, 0.8], '+1'); for (const z of [5.9, 13.9]) box(seats, [-17.4, 118.2, z], AX, [13, 0.18, 0.18], '+1') }
  mass(sand, roof, [[-28.6, 121.3], [-6.2, 121.3], [-6.2, 134.4], [-28.6, 134.4]], 0, 6.4)
  { const g: V3[] = [[-30, 118.6, 14.7], [-4.8, 118.6, 14.7], [-4.8, 136, 17.6], [-30, 136, 17.6]], t: V3 = [0, 0, 0.5]
    quad(roof, g[0], g[1], g[2], g[3], UP); quad(white, sub(g[0], t), sub(g[1], t), sub(g[2], t), sub(g[3], t), [0, 0, -1]); g.forEach((q, i) => { const e = g[(i + 1) % 4]; quad(white, sub(q, t), sub(e, t), e, q, [(q[0] + e[0]) / 2 + 17.4, (q[1] + e[1]) / 2 - 127.3, 0]) })
    if (detail) for (let i = 1; i < 12; i++) { const x = -30 + (25.2 * i) / 12; bar(roof, [x, 118.7, 14.75], [x, 135.9, 17.63], 0.07, 0.07) }
    for (const x of [-28, -6.8]) for (const y of detail ? [122.6, 128.6, 134] : [133.6]) post(white, x, y, 6.4, 14.5 + ((y - 118.6) * 2.9) / 17.4, detail ? 0.17 : 0.35, [1, 0, 0], detail ? 0.17 : 0.35, '-2+2') }
  // the rows beside it
  bank([-1.6, 105.4], [21.6, 101.2], [0.178, 0.984], () => { const { q, go, rows } = sectionPen(detail); go(0, 0, seats); go(0, 3.2, seats); rows(-0.6, 3.2, -8, 5.8, 3, seats); go(-8, 5.9, roof); go(-9.6, 5.9, sand); go(-9.6, 0, sand); return q }, seats, roof, 3, detail)
}

export function build(detail: boolean) {
  const p: P = { sand: new Part(), white: new Part(), seats: new Part(), brick: new Part(), win: new Part(), lamp: new Part(), roof: new Part() }
  const count = () => Object.values(p).reduce((s, q) => s + q.triangles, 0), log: string[] = []
  const step = (name: string, f: () => void) => { const n = count(); f(); log.push(`${name} ${count() - n}`) }
  step('racks', () => racks(p, detail)); step('stands', () => stands(p, detail))
  step('towers', () => { tower(p, detail, [-82.8, -28.4], [0.766, 0.643]); tower(p, detail, [50.4, -27.2], [-0.784, 0.62]) })
  step('buildings', () => buildings(p, detail)); step('western', () => western(p, detail)); step('left', () => leftField(p, detail)); step('right', () => rightField(p, detail)); step('centre', () => centreField(p, detail))
  console.log(log.join(', '))
  const lit = (amount: number) => (_: V3, n: V3) => (n[2] > 0.7 ? 0.15 : amount)
  if (!detail) p.sand.take(p.roof) // the low model's six materials: the roofs share the sandstone
  return [
    { part: p.sand, material: { ...finish('petco-sandstone', 0xd6bb94), floodlight: lit(0.35) } },
    { part: p.white, material: { ...finish('petco-white-steel', 0xf0efea), floodlight: lit(0.55) } },
    { part: p.seats, material: finish('petco-navy-seats', 0x46536a) },
    { part: p.brick, material: { ...finish('western-metal-brick', 0xa9624d), floodlight: lit(0.3) } },
    { part: p.win, material: PALETTE.window },
    { part: p.lamp, material: FLOODLIGHT },
    { part: p.roof, material: PALETTE.roof },
  ]
}

const REPLACES = ['relation/1779874', 'way/613165145', 'way/769800588']
if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Petco Park', parts, {
      license: 'CC0-1.0', bearing: 0, elevation: 0, anchor: [32.70718, -117.15687], height: 62.6,
      frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', replaces: REPLACES,
    })
    const out = new URL(`../models/sd-petco-park${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1_536_000 : 256_000)) throw new Error('Budget exceeded')
  }
}
