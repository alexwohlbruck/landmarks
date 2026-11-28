/**
 * St. Paul's Basilica, Toronto (1887-89, Joseph Connolly; Italian
 * Renaissance Revival; the campanile 1905) — original procedural geometry,
 * CC0-1.0.  bun generators/tor-st-pauls-basilica.ts
 *
 * Imports the church helper `face` from tor-st-michaels-cathedral.ts
 * (merge that first).
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin at
 * the anchor on the ground. Bearing 343.3 (the Toronto street grid; the nave
 * runs along x). Anchor = area centroid of OSM way/43810897:
 * -79.3626699, 43.6556774. The facade faces west (-x) onto Power Street; the
 * campanile stands at its north-west corner (+y); Queen Street East is to
 * the south, past the rectory wing.
 *
 * Identity (from the photos):
 *  1. The square campanile of pale grey rusticated stone beside the facade:
 *     string courses, single then paired round-headed windows, the belfry of
 *     three round arches a face over a balustrade, and the deep overhanging
 *     green copper cornice with a low roof.
 *  2. The two-storey temple front: a pink-mauve facade framed by buff
 *     sandstone pilasters, entablatures and pediments; the central pediment
 *     with its Chi-Rho roundel and cross; lean-to half pediments over the
 *     aisle ends.
 *  3. Three round-headed portals with carved tympana, round-arched windows
 *     between them, and the upper arcade of three arches (a statue of St
 *     Paul in the centre niche); the wide flight of steps.
 *  4. Grey stone nave with round-arched clerestory windows above lean-to
 *     aisles, a low transept and a round apse.
 *
 * Plan: OSM way/43810897 and its parts, turned into this frame:
 *  nave way/972769460-461 x -28.5..20.7, y 1.9..12.7 (height 19, roof 3);
 *  aisles way/972769457, 459 y -3.6..1.9 / 12.7..17.4 (13, roof 3);
 *  transept way/972769452-455 x 5.2..15.8, y -7.9..22.6 (13, roof 3);
 *  apse way/972769448-450 x 20.3..24.9 (19); sacristy way/972769451, 456
 *  x 15.8..25.8, y -8..2.4 (10-13); north porches way/972769446-447 (6);
 *  platform and steps way/972769462-464 (1); tower way/972769466
 *  x -28..-20, y 17.4..24.9 (30) with its cornice/roof way/972769465
 *  (30-32, pyramidal); the rectory wing way/972769445 (2 levels),
 *  x -1.5..21.1, y -39.5..-3.5.
 *
 * Heights (no lidar in Canada):
 *  - OSM as above (published by mappers, untraceable; used as the check).
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    one site-plan polygon for the complex, average 17.5 m; no tiers.
 *  - measured in p1 (square-on west front, 36.7 px/m from the 20.7 m facade
 *    width, ground at the pavement): tower cornice top 28.9 (OSM 30),
 *    copper cornice 27.6-28.9, belfry arches 22.6-25.5 over a balustrade
 *    21.8-22.6, paired windows 17.4-19.9, string 15.5, single window
 *    11.2-13.1, string 8.4, west niche 1.6-7.1 (3 m wide); facade platform
 *    1.0, doors 1.0-4.5 (1.95 wide) under tympana to 6.7, lower windows
 *    3.3-5.6, entablature 7.6-8.8, aisle corner eaves 9.0, half pediments
 *    to 12.3, upper windows 10.4-12.5 in blind arches to 13.8, main cornice
 *    15.7, pediment apex 19.0 (OSM 19), cross top 21.
 *  - estimated: tower roof 28.9-29.5 (OSM 32, hidden behind the cornice in
 *    every photo); clerestory and aisle window rhythm from p3 (five bays
 *    west of the transept); rectory walls 9 m (2 levels, no photo).
 *  - ground: Mapterhorn z15 0.6-1.4 m across the site; elevation 0. The
 *    drawn terrain rises about 0.9 m to the facade front, so the platform
 *    is 1.2 m (photo: 1.0 above the street) and the steps are one
 *    chamfered block (terrain check: ok, ok).
 *
 * Colours (daylight photos, pulled to the palette's lightness): the tower,
 * side walls and the sandstone dressings share one pale buff-grey stone
 * (the dressings are a little yellower in reality); the facade's pink-mauve
 * stone and brick; dark grey roofs; the tower cornice's green copper; doors
 * the dark brown of the oak leaves, named `entrance` so they glow.
 * Night: the facade and tower are floodlit (washed); windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  p1 "St. Paul's Basilica.jpg", Óðinn, CC BY-SA 2.5 ca — the west front
 *     square-on with the tower.
 *     https://commons.wikimedia.org/wiki/File:St._Paul%27s_Basilica.jpg
 *  p2 "St Paul's Basilica, Toronto (46495700622).jpg", Enoch Leung,
 *     CC BY-SA 2.0 — from the north-west: tower, facade, north side.
 *     https://commons.wikimedia.org/wiki/File:St_Paul%27s_Basilica,_Toronto_(46495700622).jpg
 *  p3 "St Pauls, Toronto.jpg", SimonP, CC BY-SA 3.0 — from the south-west:
 *     facade and the south clerestory.
 *     https://commons.wikimedia.org/wiki/File:St_Pauls,_Toronto.jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: no photo of the east end, the apse or the rectory wing (drawn
 * from OSM, plain, with estimated windows and height); the transept ends
 * and porches are seen only far off in p2; the facade's columns, carving,
 * small roundels and the tower's corbel frieze are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { archShape, gableRoof, hipRoof, onWall, rectShape } from './atl-tech-tower'
import { box, ccw, cornice, prism, save, type XY } from './atl-flatiron-building'
import { face } from './tor-st-michaels-cathedral'

const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const disc = (s: number, z: number, r: number, n = 10): [number, number][] =>
  Array.from({ length: n }, (_, i) => [s + r * Math.cos((i / n) * Math.PI * 2), z + r * Math.sin((i / n) * Math.PI * 2)] as [number, number])

const stone = new Part(), pink = new Part(), slate = new Part(), copper = new Part(), win = new Part(), door = new Part()

// ── Key lines ──
const XF = -28.5 // facade plane
const YS = -3.2, YN = 17.4, YC = 7.1 // facade ends and centre
const NY0 = 1.7, NY1 = 12.5 // nave walls
const NX1 = 20.5 // nave east end (apse beyond)
const EAVE = 15.7, RIDGE = 19.0 // nave
const AE = 9.0, AR = 12.4 // aisle eave (outer) and lean-to top (at the nave)
const TRX0 = 5.2, TRX1 = 15.8 // transept
const PL = 1.2 // facade platform (1.0 above Power St; the model base is the lower ground to the south)
const W = (y: number) => YN - y // s along the west wall (north → south)
const WA: XY = [XF, YN], WB: XY = [XF, YS]

// ── Nave and clerestory ──
prism(stone, rect(XF, NX1, NY0, NY1), 0, EAVE, null, 0)
gableRoof(slate, null, XF, NX1, NY0, NY1, EAVE, RIDGE, 'x', 0.35, 0.35)
face(stone, [[NX1, NY0, EAVE], [NX1, NY1, EAVE], [NX1, (NY0 + NY1) / 2, RIDGE - 0.05]], [1, 0, 0])
cornice(stone, [[XF + 0.4, NY0], [NX1, NY0], [NX1, NY1], [XF + 0.4, NY1]], EAVE - 0.6, 0.6, 0.3, null)

// ── Aisles: lean-tos from the outer eave up to the nave wall ──
for (const [yo, yi] of [[YS, NY0], [YN, NY1]] as [number, number][]) {
  const sg = Math.sign(yo - yi), xe = TRX0
  prism(stone, rect(XF, xe, Math.min(yo, yi), Math.max(yo, yi)), 0, AE, null, 0)
  const o = yo + sg * 0.3, zo = AE - (0.3 * (AR - AE)) / Math.abs(yo - yi)
  face(slate, [[XF - 0.3, o, zo], [xe, o, zo], [xe, yi, AR], [XF - 0.3, yi, AR]], [0, sg, 1])
  face(slate, [[XF - 0.3, o, zo - 0.2], [xe, o, zo - 0.2], [xe, o, zo], [XF - 0.3, o, zo]], [0, sg, 0])
  face(stone, [[xe, yo, AE], [xe, yi, AE], [xe, yi, AR]], [1, 0, 0])
}

// ── Transept (low, gabled north–south) ──
prism(stone, rect(TRX0, TRX1, -7.9, 22.6), 0, 10, null, 0)
gableRoof(slate, stone, TRX0, TRX1, -7.9, 22.6, 10, 13, 'y', 0.3, 0.3)
{
  const xm = (TRX0 + TRX1) / 2
  // north end (south end meets the rectory): a tall round-headed window and an oculus
  const a: XY = [TRX1, 22.6], b: XY = [TRX0, 22.6]
  onWall(win, a, b, archShape(TRX1 - xm, 2.2, 3.2, 7.2), 0.06)
  onWall(win, a, b, disc(TRX1 - xm, 11.0, 0.7), 0.06)
  // a round-headed window on each side wall of the north arm, above the
  // porches (the south arm is boxed in by the rectory and the sacristy)
  const ym = (YN + 22.6) / 2
  onWall(win, [TRX0, 22.6], [TRX0, NY1], archShape(22.6 - ym, 1.4, 5.2, 8.3), 0.06)
  onWall(win, [TRX1, NY1], [TRX1, 22.6], archShape(ym - NY1, 1.4, 5.2, 8.3), 0.06)
}

// ── Apse: a half polygon with a half-cone roof, east of the nave ──
{
  const c: XY = [NX1, (NY0 + NY1) / 2], rx = 4.4, ry = (NY1 - NY0) / 2, n = 5
  const ring: XY[] = Array.from({ length: n + 1 }, (_, i) => {
    const a = -Math.PI / 2 + (Math.PI * i) / n
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)] as XY
  })
  for (let i = 0; i < n; i++) {
    const p = ring[i], q = ring[i + 1]
    face(stone, [[p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], EAVE], [p[0], p[1], EAVE]], [((p[0] + q[0]) / 2) - c[0], ((p[1] + q[1]) / 2) - c[1], 0])
    const L = Math.hypot(q[0] - p[0], q[1] - p[1])
    onWall(win, p, q, archShape(L / 2, 1.1, 10.4, 12.9), 0.06)
    const ov = 1.08
    const P = (r: XY, z: number): V3 => [c[0] + (r[0] - c[0]) * ov, c[1] + (r[1] - c[1]) * ov, z]
    face(slate, [P(p, EAVE - 0.15), P(q, EAVE - 0.15), [c[0], c[1], RIDGE]], [((p[0] + q[0]) / 2) - c[0], ((p[1] + q[1]) / 2) - c[1], 1])
  }
}

// ── East of the transept: north aisle bay and the sacristy ──
prism(stone, rect(TRX1, NX1, NY1, 17.1), 0, 10, slate, 0.3)
prism(stone, rect(TRX1, 25.8, -7.9, NY0), 0, 9.5, null, 0)
hipRoof(slate, TRX1, 25.8, -7.9, NY0, 9.5, 12.5, 0.3)
onWall(win, [25.8, -7.9], [25.8, NY0], archShape(2.8, 1.3, 3.0, 6.6), 0.06)
onWall(win, [25.8, -7.9], [25.8, NY0], archShape(6.8, 1.3, 3.0, 6.6), 0.06)
onWall(win, [TRX1, -7.9], [25.8, -7.9], archShape(5.0, 1.3, 3.0, 6.6), 0.06)

// ── North porches (one storey, hipped) ──
for (const [x0, x1, y0, y1] of [[1.2, 5.2, YN, 21.1], [TRX1, 19.5, 17.1, 20.9]] as [number, number, number, number][]) {
  prism(stone, rect(x0, x1, y0, y1), 0, 4.6, null, 0)
  hipRoof(slate, x0, x1, y0, y1, 4.6, 6.2, 0.25)
}
onWall(door, [1.2, 21.1], [1.2, YN], archShape(1.85, 1.5, 0, 2.6), 0.06)
onWall(win, [19.5, 17.1], [19.5, 20.9], archShape(1.9, 1.2, 1.4, 3.4), 0.06)

// ── Side windows: clerestory and aisles, five bays west of the transept ──
const BAYS = [-24.2, -18.4, -12.6, -6.8, -1.0]
for (const x of [...BAYS, 18.0]) {
  onWall(win, [XF, NY0], [NX1, NY0], archShape(x - XF, 1.2, 13.0, 14.6), 0.06)
  onWall(win, [NX1, NY1], [XF, NY1], archShape(NX1 - x, 1.2, 13.0, 14.6), 0.06)
}
for (const x of BAYS) {
  onWall(win, [XF, YS], [TRX0, YS], archShape(x - XF, 1.3, 3.4, 7.0), 0.06)
  if (x > -19.5) onWall(win, [TRX0, YN], [XF, YN], archShape(TRX0 - x, 1.3, 3.4, 7.0), 0.06)
}

// ── Rectory wing (way/972769445), two storeys, plain ──
{
  const R = ccw([[-0.65, -3.53], [5.35, -3.62], [5.21, -7.74], [10.28, -7.75], [15.64, -7.89], [18.45, -7.91], [18.44, -10.38], [15.45, -10.35], [15.44, -17.29], [17.19, -17.30], [17.20, -19.42], [21.13, -19.44], [21.12, -28.00], [16.69, -27.97], [16.69, -29.84], [8.01, -29.79], [8.00, -39.47], [-0.01, -39.43], [0.00, -30.66], [-1.55, -30.66], [-1.52, -17.78], [5.78, -17.81], [5.79, -11.37], [-0.73, -11.33]])
  prism(pink, R, 0, 9, slate, 0.3)
  cornice(stone, R, 8.4, 0.6, 0.25, null)
  for (let i = 0; i < R.length; i++) {
    const a = R[i], b = R[(i + 1) % R.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    if (L < 3.5 || (mid[1] > -8.2 && mid[0] > 4 && mid[0] < 19)) continue // hidden behind the transept/sacristy
    const k = Math.max(1, Math.floor(L / 3.2)), step = L / k
    for (let j = 0; j < k; j++) {
      const s = step * (j + 0.5)
      onWall(win, a, b, rectShape(s - 0.5, s + 0.5, 1.4, 3.4), 0.05)
      onWall(win, a, b, rectShape(s - 0.5, s + 0.5, 5.0, 7.0), 0.05)
    }
  }
}

// ── West front ──
// platform and steps: the map's terrain already rises about 0.9 m to the
// platform's front (Mapterhorn), so the steps are one block with a broad
// chamfered front rather than treads that would sink into it
box(stone, -31.4, XF, YS, YN, 0, PL, stone, 0.2)
// the pink walls (the front face of the nave and aisle prisms is stone: cover it)
onWall(pink, WA, WB, rectShape(0, YN - YS, PL, AE), 0.02)
onWall(pink, WA, WB, rectShape(W(NY1 + 0.45), W(NY0 - 0.45), AE, EAVE), 0.02)
// pilasters: the giant order at the centre block's edges, the aisle corners
for (const y of [NY0 - 0.0, NY1 + 0.0]) box(stone, XF - 0.45, XF, y - 0.5, y + 0.5, PL, EAVE - 0.6, null, 0.1)
for (const y of [YS + 0.45, YN - 0.45]) box(stone, XF - 0.45, XF, y - 0.45, y + 0.45, PL, AE - 1.2, null, 0.1)
// columns either side of the three portals
for (const d of [-1.45, 1.45]) for (const yc of [YC, YC - 7.0, YC + 7.0]) box(stone, XF - 0.3, XF, yc + d - 0.2, yc + d + 0.2, PL, 7.6, null, 0.08)
// entablatures: the lower one right across, the aisle eaves, the main cornice
box(stone, XF - 0.4, XF, YS - 0.1, YN + 0.1, 7.6, 8.8, stone, 0.15)
box(stone, XF - 0.5, XF, NY0 - 0.6, NY1 + 0.6, EAVE - 0.7, EAVE, stone, 0.15)
// portals: stone surround and carved tympanum, oak doors
for (const yc of [YC, YC - 7.0, YC + 7.0]) {
  onWall(stone, WA, WB, archShape(W(yc), 2.7, PL, 5.35), 0.04)
  onWall(door, WA, WB, rectShape(W(yc) - 0.97, W(yc) + 0.97, PL, 4.5), 0.08)
}
// the lower round-arched windows beside the centre portal, in blind arches
for (const d of [-2.75, 2.75]) {
  onWall(stone, WA, WB, archShape(W(YC + d), 1.9, 2.6, 5.45), 0.04)
  onWall(win, WA, WB, archShape(W(YC + d), 1.15, 3.3, 5.0), 0.08)
}
// upper arcade: three blind arches, windows either side, St Paul in the centre niche
for (const d of [-2.6, 0, 2.6]) {
  onWall(stone, WA, WB, archShape(W(YC + d), 2.4, 9.6, 12.6), 0.04)
  if (d === 0) {
    onWall(pink, WA, WB, archShape(W(YC), 1.5, 10.0, 12.2), 0.07)
    box(stone, XF - 0.45, XF - 0.05, YC - 0.3, YC + 0.3, 10.3, 12.1, stone, 0.12)
  } else onWall(win, WA, WB, archShape(W(YC + d), 1.05, 10.4, 11.95), 0.08)
}
for (const d of [-3.9, -1.3, 1.3, 3.9]) onWall(stone, WA, WB, disc(W(YC + d), 14.4, 0.36, 8), 0.06)
// central pediment: buff frame, pink tympanum, the Chi-Rho roundel, a cross
{
  const n: V3 = [-1, 0, 0], x = XF - 0.5, yl = NY0 - 0.6, yr = NY1 + 0.6
  face(stone, [[x, yl, EAVE], [x, yr, EAVE], [x, YC, RIDGE + 0.1]], n)
  // an even buff frame 0.5 m wide round the pink tympanum
  const sl = (RIDGE + 0.1 - EAVE) / (YC - yl), dv = 0.5 * Math.hypot(1, sl), k = 0.55, dy = (k + dv) / sl
  face(pink, [[x - 0.04, yl + dy, EAVE + k], [x - 0.04, yr - dy, EAVE + k], [x - 0.04, YC, RIDGE + 0.1 - dv]], n)
  face(stone, [[x, yl - 0.1, EAVE], [x + 0.6, yl - 0.1, EAVE], [x + 0.6, YC, RIDGE + 0.1], [x, YC, RIDGE + 0.1]], [0, -1, 2.4])
  face(stone, [[x + 0.6, yr + 0.1, EAVE], [x, yr + 0.1, EAVE], [x, YC, RIDGE + 0.1], [x + 0.6, YC, RIDGE + 0.1]], [0, 1, 2.4])
  onWall(stone, [x - 0.04, YN], [x - 0.04, YS], disc(W(YC), 16.95, 0.72, 12), 0.06)
  box(slate, x + 0.1, x + 0.4, YC - 0.13, YC + 0.13, RIDGE, 21.0, null, 0.04)
  box(slate, x + 0.1, x + 0.4, YC - 0.55, YC + 0.55, 20.05, 20.35, null, 0.04)
}
// aisle half pediments over the lean-tos
for (const [yo, yi] of [[YS, NY0 - 0.5], [YN, NY1 + 0.5]] as [number, number][]) {
  const x = XF - 0.42, n: V3 = [-1, 0, 0], sg = Math.sign(yo - yi)
  face(stone, [[x, yo, AE - 0.2], [x, yi, AE - 0.2], [x, yi, AR]], n)
  const sl = (AR - AE + 0.2) / Math.abs(yo - yi), dv = 0.45 * Math.hypot(1, sl), k = 0.5
  face(pink, [[x - 0.04, yo - sg * ((k + dv) / sl), AE - 0.2 + k], [x - 0.04, yi, AE - 0.2 + k], [x - 0.04, yi, AR - dv]], n)
  face(stone, [[x, yo, AE - 0.2], [x, yi, AR], [x + 0.5, yi, AR], [x + 0.5, yo, AE - 0.2]], [0, sg, 2])
  onWall(stone, [x - 0.04, YN], [x - 0.04, YS], disc(W(yi + (yo - yi) * 0.3), 10.15, 0.4, 8), 0.06)
}

// ── The campanile ──
{
  const TX0 = -28.0, TX1 = -20.0, TY0 = YN, TY1 = 24.9, TOP = 27.6
  const TR = rect(TX0, TX1, TY0, TY1)
  prism(stone, TR, 0, TOP, null, 0)
  cornice(stone, TR, 0, 1.2, 0.18, stone) // plinth
  for (const z of [8.3, 15.4, 21.4]) cornice(stone, TR, z, 0.35, 0.16, stone)
  cornice(stone, TR, 26.6, 0.4, 0.2, stone) // frieze under the copper cornice
  // the deep copper cornice and its low roof
  cornice(copper, TR, TOP, 1.3, 0.8, null)
  const Cx = (TX0 + TX1) / 2, Cy = (TY0 + TY1) / 2
  {
    const o = 0.55, h = 0.6
    const r: V3[] = [[TX0 - o, TY0 - o, TOP + 1.3], [TX1 + o, TY0 - o, TOP + 1.3], [TX1 + o, TY1 + o, TOP + 1.3], [TX0 - o, TY1 + o, TOP + 1.3]]
    for (let i = 0; i < 4; i++) copper.tri(r[i], r[(i + 1) % 4], [Cx, Cy, TOP + 1.3 + h])
  }
  const faces: [XY, XY][] = [[[TX0, TY0], [TX1, TY0]], [[TX1, TY0], [TX1, TY1]], [[TX1, TY1], [TX0, TY1]], [[TX0, TY1], [TX0, TY0]]]
  faces.forEach(([a, b], i) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = L / 2
    // belfry: three round arches over a balustrade
    for (const d of [-1.45, 0, 1.45]) onWall(slate, a, b, archShape(m + d, 1.05, 22.6, 25.0), 0.05)
    const nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L, tx = (b[0] - a[0]) / L, ty = (b[1] - a[1]) / L
    const P = (s: number, d: number): XY => [a[0] + tx * s + nx * d, a[1] + ty * s + ny * d]
    const q0 = P(m - 2.3, 0), q1 = P(m + 2.3, 0.3)
    box(stone, Math.min(q0[0], q1[0]), Math.max(q0[0], q1[0]), Math.min(q0[1], q1[1]), Math.max(q0[1], q1[1]), 21.75, 22.6, stone, 0.1)
    // paired windows, then a single window
    for (const d of [-0.75, 0.75]) onWall(win, a, b, archShape(m + d, 0.75, 17.4, 19.5), 0.05)
    onWall(win, a, b, archShape(m, 0.75, 11.2, 12.75), 0.05)
    if (i === 3) {
      // the west niche with its statue
      onWall(stone, a, b, archShape(m, 3.0, 1.2, 5.6), 0.04)
      onWall(pink, a, b, archShape(m, 2.2, 1.6, 5.3), 0.07)
      const c = P(m, 0.3)
      box(stone, c[0] - 0.3, c[0] + 0.2, c[1] - 0.3, c[1] + 0.3, 2.4, 4.6, stone, 0.12)
    } else if (i === 1 || i === 2) onWall(win, a, b, archShape(m, 0.75, 4.0, 5.8), 0.05)
  })
}

const lit = (p: V3, n: V3) => (n[2] > 0.75 ? 0.05 : p[0] < -27 ? 0.8 : 0)
await save('tor-st-pauls-basilica', "St. Paul's Basilica", [
  { part: stone, material: { ...finish('spb-stone', 0xd9d1c0), floodlight: lit } },
  { part: pink, material: { ...finish('spb-facade', 0xb8978c), floodlight: lit } },
  { part: slate, material: finish('spb-slate', 0x686f79) },
  { part: copper, material: { ...PALETTE.patina, floodlight: (p: V3) => (p[0] < -19 ? 0.4 : 0) } },
  { part: win, material: PALETTE.window },
  { part: door, material: { ...PALETTE.entrance, color: 0x7f5a46 } },
], { anchor: [43.6556774, -79.3626699], bearing: 343.3 }, 6500)
