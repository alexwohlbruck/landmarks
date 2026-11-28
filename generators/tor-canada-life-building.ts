/**
 * Canada Life Building, Toronto (1931, Sproatt & Rolph), with its weather
 * beacon (1951). Original procedural geometry, CC0-1.0.
 * bun generators/tor-canada-life-building.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5: the building is square to Toronto's grid
 * and faces east onto University Avenue (+x). Anchor = centroid of OSM
 * way/34121572: -79.387574, 43.651674. Elevation 0.
 *
 * Identity (from the photos below):
 *  1. A broad eight-storey Beaux-Arts limestone block on University Avenue
 *     with a colonnaded entrance front, stepping up in the middle to the
 *     wings and centre block.                       (sokolov, socka)
 *  2. The square tower in setbacks over the centre: a pier-and-panel stage,
 *     an arcaded belvedere stage, a small top stage under a steep pyramid
 *     roof.                                          (socka, harris)
 *  3. The weather beacon: a mast on the pyramid's tip whose lights tell
 *     the forecast, the tower's lit crown and the lit "Canada Life" sign
 *     under it at night.                             (lund, harris)
 *
 * Plan and heights: OSM way/34121572 and its parts, turned into the frame:
 * end blocks 40 m (952503424/425), wings 51 (952503422/423), centre 56
 * (952503421), tower stages 66 (952503420), 82 (952503419), 85.3
 * (952503418), the pyramid roof 85.3-96.1 (952503409-412, 414-417), the
 * beacon's base 96.1-97.8 (952503413); the front colonnade's columns 6-19,
 * its entablature 19-21 and the porch 6 m (952503426-437, 963323263-266).
 * City of Toronto 3D Massing 2025 (lidar) agrees: crown tiers 82.6 and
 * 84.9, the centre 57.7, the wings about 53, the ends 35-38, and a top of
 * 101.7 m on the mast. The mast is drawn to 105 m: estimated from socka and
 * harris, where it stands about as tall as the pyramid (lidar under-reads
 * a thin mast).
 * Ground: Mapterhorn varies about 1 m under the footprint; ignored.
 * Estimated: window bays and storey groups (from sokolov and socka), the
 * belvedere's arches, the sign's size.
 * Left out: carving, the flagpoles, the sign's lettering (a plain lit
 * panel, as STYLE.md asks for signs that aren't the landmark).
 * Not this model: OSM way/42967298 (also named Canada Life, with parts
 * 42967299 and 952503406-408) is the separate newer office building behind
 * it to the west; the map keeps drawing it.
 *
 * Night: the mast is `neon-beacon`, the sign `neon-beacon` too (both lit
 * white), windows glow, and the tower's stone is floodlit (lund).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  sokolov  "Canada Life Building in Downtown Toronto.jpg", Maksim Sokolov,
 *           CC BY-SA 4.0 (from the east across University Avenue)
 *           https://commons.wikimedia.org/wiki/File:Canada_Life_Building_in_Downtown_Toronto.jpg
 *  socka    "Canada Life Building July 2012.jpg", George Socka, CC BY 2.0
 *           (from the south-east)
 *           https://commons.wikimedia.org/wiki/File:Canada_Life_Building_July_2012.jpg
 *  lund     "Canada Life Building, Toronto, Ontario (21814301396).jpg", Ken
 *           Lund, CC BY-SA 2.0 (at night, from the north-east)
 *           https://commons.wikimedia.org/wiki/File:Canada_Life_Building,_Toronto,_Ontario_(21814301396).jpg
 *  harris   "Canada Life Building (2784218595).jpg", Steve Harris,
 *           CC BY-SA 2.0 (the crown and mast)
 *           https://commons.wikimedia.org/wiki/File:Canada_Life_Building_(2784218595).jpg
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No lidar point cloud (none in Canada). No commercial imagery.
 *
 * Doubts: the mast's height; the west (rear) faces are drawn from OSM only.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, onWall, pyramid, rectShape } from './atl-tech-tower'
import { box, ccw, cornice, edgePanels, prism, save, type PanelOpts, type XY } from './atl-flatiron-building'

const stone = new Part(), win = new Part(), roof = new Part(), neon = new Part(), door = new Part(), band = new Part()

const R: Record<string, XY[]> = {
  all: [[-16.8, 1.8], [-16.8, 9.3], [-4.0, 9.3], [-4.4, 25.2], [-10.9, 25.2], [-11.0, 28.1], [-18.1, 28.0], [-18.3, 46.9], [12.9, 47.0], [13.0, 28.5], [12.4, 28.5], [12.6, 17.2], [13.0, 17.2], [13.1, -17.1], [13.1, -26.3], [13.6, -26.3], [13.9, -46.1], [-17.9, -46.5], [-17.9, -27.0], [-10.2, -26.9], [-10.2, -23.7], [-3.8, -23.6], [-3.8, -9.6], [-16.7, -9.9], [-16.8, -1.4]],
  wingN: [[-4.3, 28.2], [12.4, 28.5], [12.7, 9.6], [-4.0, 9.3], [-4.4, 25.2]],
  wingS: [[13.1, -26.3], [-3.7, -26.6], [-3.8, -9.6], [13.0, -9.4]],
  centre: [[12.7, 9.6], [13.0, -9.4], [-3.8, -9.6], [-16.7, -9.9], [-16.8, 9.3], [-4.0, 9.3]],
  t1: [[-5.8, 7.3], [9.3, 7.6], [9.5, -7.5], [-5.6, -7.7]],
  t2: [[-2.9, 4.5], [6.6, 4.7], [6.7, -4.7], [-2.9, -4.9]],
  t3: [[-1.4, -3.5], [5.4, -3.4], [5.3, 3.3], [-1.5, 3.3]],
}
for (const k in R) R[k] = ccw(R[k])

const BASE = 40, WING = 51, CENTRE = 56, T1 = 66, T2 = 82, T3 = 85.3, PYR = 96.1, CAB = 97.8, MAST = 105

/** Window panels on every face of a ring between z0 and z1, skipping short faces. */
function facade(ring: XY[], z0: number, z1: number, o: PanelOpts) {
  for (let i = 0; i < ring.length; i++) edgePanels(win, ring[i], ring[(i + 1) % ring.length], z0, z1, o)
}
const BAYS: PanelOpts = { group: 7.6, gap: 1.8, bay: 3.4, pier: 1.6, margin: 1.8, min: 5 }

// ── The eight-storey block over the whole footprint, the wings and the centre block ──
prism(stone, R.all, 0, BASE, roof, 0.4)
prism(band, R.all, 0, 6.2, null, 0) // the rusticated ground storey
cornice(stone, R.all, BASE - 1.0, 1.0, 0.45, roof)
facade(R.all, 7.2, BASE - 2.0, BAYS)
for (const r of [R.wingN, R.wingS]) {
  prism(stone, r, BASE, WING, roof, 0.4)
  cornice(stone, r, WING - 0.9, 0.9, 0.4, roof)
  facade(r, BASE + 1.2, WING - 1.6, { ...BAYS, group: 4.6 })
}
prism(stone, R.centre, BASE, CENTRE, roof, 0.4)
cornice(stone, R.centre, CENTRE - 0.9, 0.9, 0.4, roof)
facade(R.centre, BASE + 1.2, CENTRE - 1.6, { ...BAYS, group: 6.6 })

// ── The tower ──
prism(stone, R.t1, CENTRE, T1, null, 0)
cornice(stone, R.t1, T1 - 1.0, 1.0, 0.5, roof)
facade(R.t1, CENTRE + 1.0, T1 - 4.6, { group: 8.4, gap: 1.0, bay: 2.6, pier: 1.0, margin: 1.6 })
// the lit "Canada Life" sign under the cornice on the east and west faces (socka, lund)
for (const [a, b] of [[[9.3, -7.5], [9.4, 7.5]], [[-5.7, 7.3], [-5.6, -7.6]]] as [XY, XY][]) onWall(neon, a, b, rectShape(3.2, 11.8, T1 - 3.8, T1 - 1.6), 0.08)
// corner urns of the setback, as small blocks
for (const [x, y] of [[-5.0, -6.9], [8.7, -6.8], [8.5, 6.8], [-5.1, 6.6]] as XY[]) box(stone, x - 0.6, x + 0.6, y - 0.6, y + 0.6, T1, T1 + 2.4, stone, 0.25)
// the belvedere stage: three tall arches a side
prism(stone, R.t2, T1, T2, null, 0)
cornice(stone, R.t2, T2 - 0.9, 0.9, 0.45, roof)
for (let i = 0; i < 4; i++) {
  const a = R.t2[i], b = R.t2[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (let k = 0; k < 3; k++) onWall(win, a, b, archShape((L * (k + 0.5)) / 3, 1.9, T1 + 3.0, T2 - 3.4, 8), 0.06)
}
// the top stage and its pyramid roof
prism(stone, R.t3, T2, T3, null, 0)
for (let i = 0; i < 4; i++) {
  const a = R.t3[i], b = R.t3[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  onWall(win, a, b, rectShape(L / 2 - 1.2, L / 2 + 1.2, T2 + 0.6, T3 - 0.6), 0.06)
}
const C: XY = [1.95, -0.1]
pyramid(roof, C, 3.75, T3, PYR)
// the beacon: its cabin on the tip and the mast of lights (lit by forecast colours at night)
box(stone, C[0] - 0.85, C[0] + 0.85, C[1] - 0.8, C[1] + 0.8, PYR - 1.2, CAB, stone, 0.15)
{
  const n = 6, sec = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [C[0] + r * Math.cos((i * 2 * Math.PI) / n), C[1] + r * Math.sin((i * 2 * Math.PI) / n), z] as V3)
  const rings = [sec(0.55, CAB), sec(0.45, CAB + 3.2), sec(0.32, MAST - 1.5)]
  neon.loft(rings)
  for (let i = 0; i < n; i++) neon.tri(rings[2][i], rings[2][(i + 1) % n], [C[0], C[1], MAST])
}

// ── The entrance colonnade on University Avenue ──
box(stone, 13.0, 16.1, -17.1, -4.5, 0, 6, roof, 0.3)
box(stone, 13.0, 16.0, 4.8, 17.2, 0, 6, roof, 0.3)
box(stone, 13.0, 16.1, -4.6, 4.8, 4.0, 6.0, roof, 0.3, true) // the entrance canopy
onWall(door, [13.0, -4.5], [13.0, 4.7], rectShape(1.0, 8.2, 0, 3.8), 0.05)
box(stone, 12.9, 16.3, -17.2, 17.3, 19, 21, roof, 0.35) // the entablature
for (const y of [-16.6, -12.7, -9.0, -5.4, -1.8, 1.8, 5.4, 9.3, 12.8, 16.5]) {
  const ring: XY[] = Array.from({ length: 10 }, (_, i) => [15.0 + 0.7 * Math.cos((i * Math.PI) / 5), y + 0.7 * Math.sin((i * Math.PI) / 5)] as XY)
  prism(stone, ring, 6, 19, null, 0)
}
onWall(win, [13.0, -17.1], [13.0, 17.2], rectShape(1.5, 32.8, 7.2, 18.2), 0.05)

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[2] > CENTRE ? 0.85 : 0.35)
await save('tor-canada-life-building', 'Canada Life Building', [
  { part: stone, material: { ...finish('cl-limestone', 0xe4d9c4), floodlight: lit } },
  { part: band, material: { ...finish('cl-base', 0xcfc3ad), floodlight: lit } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: neon, material: finish('neon-beacon', 0xe6e2d6) },
  { part: door, material: PALETTE.entrance },
], { height: MAST, anchor: [43.651674, -79.387574], bearing: 343.5 }, 5000)
