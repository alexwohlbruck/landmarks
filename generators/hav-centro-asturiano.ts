/**
 * Palacio del Centro Asturiano (1924–1927, Manuel del Busto), now the Museo
 * Nacional de Bellas Artes – Arte Universal, on the east side of Parque
 * Central, La Habana: the white Spanish Renaissance revival block of four
 * storeys over an arcaded base, with the tall square tower and open
 * belvedere on its north-west corner over the park and round belvedere
 * turrets on the other corners. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-centro-asturiano.ts
 *
 * Identity: the lead's coordinate (-82.35890, 23.13910, OSM way/346405531
 * "Centro Asturiano") is the Sociedad Asturiana's restaurants, 200 m north.
 * The palace is OSM way/23872621 ("Museo Nacional de Bellas Artes (Arte
 * Universal)", 6 levels), which matches the es.wikipedia coordinate
 * (23.13764, -82.35782) and the photos below.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 350 so the
 * fronts run along the axes; origin at the anchor on the lowest ground.
 * Anchor -82.357771, 23.137179 = area centroid of OSM way/23872621.
 *
 * Plan (OSM, exact as tagged): the outline way/23872621; the corner towers
 * way/1203477403 (octagonal, 6.6 m, 9 levels, north-west), way/1203477402
 * (round, 6.4 m, 8 levels, north-east) and way/1203477401 (round, 8
 * levels, south-east); the roofs way/1414923040 (hipped), 1414923041 and
 * 1414923042 (flat) and the glass hipped skylight way/1414923043. The
 * south-west corner is rounded in OSM; Highsmith's photo shows a round
 * turret there too, drawn like the others.
 *
 * Heights (no lidar or open aerials cover Cuba), estimated from Carol M.
 * Highsmith's photo (the façade to the cornice 235 px, scaled as 23.5 m
 * for four storeys over the arcade, about 10 px a metre at the corner):
 * the arcaded base 6.5 m, the cornice at 23.5 with its balustrade to 24.7;
 * the NW tower's corner pavilion to 29.5, its arched stage to 35, the attic
 * stage to 39, the open belvedere to 44.5 (OSM: 9 levels); the round
 * turrets' open belvederes to 29.8 and their caps to 31 (OSM: 8 levels).
 *
 * Ground: Mapterhorn is only z12 (a 10 m rise across the block toward the
 * south-west that the flat park side doesn't have); walls to y = 0,
 * elevation 0. `terrain.ts check` reports the arcade's string course
 * (6.9 m) buried up to 3.2 m at the south-west corner: the terrain is wrong
 * for the site (docs/evidence.md), and the model is kept true to the photos.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Palacio del Centro Asturiano, Havana, Cuba LCCN2010638641.tif, Carol M.
 *    Highsmith, public domain (the NW corner and tower from the park)
 *    https://commons.wikimedia.org/wiki/File:Palacio_del_Centro_Asturiano,_Havana,_Cuba_LCCN2010638641.tif
 *  - Palacio del Centro Asturiano.jpg, El Toñio, CC BY-SA 2.0 (the tower
 *    close up)
 *    https://commons.wikimedia.org/wiki/File:Palacio_del_Centro_Asturiano.jpg
 *  - Havana - Centro Asturiano.jpg, Carlos Jordi (publisher), public domain
 *    (postcard: the park front, the turrets)
 *    https://commons.wikimedia.org/wiki/File:Havana_-_Centro_Asturiano.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the east and south fronts have no close photo; the roofs are from
 * OSM's parts (no aerial) and the skylight's glass is OSM's tag; the
 * sculpture, the cresting on the turrets and the window surrounds are left
 * out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, offset, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'
import { hipQuad, parapet } from './hav-castillo-real-fuerza'

const ANCHOR = { lng: -82.357771, lat: 23.137179 }, BEARING = 350
const F = (c: XY[]) => toFrame(c, ANCHOR, BEARING)
const OUT = F([[-82.3580248, 23.1368683], [-82.3580187, 23.1368628], [-82.3580112, 23.136859], [-82.3580028, 23.1368572], [-82.3579943, 23.1368576], [-82.357987, 23.1368597], [-82.3579805, 23.1368634], [-82.357527, 23.1369468], [-82.3574974, 23.1369887], [-82.3575237, 23.1374991], [-82.3580637, 23.1374178], [-82.358092, 23.1374136], [-82.3581086, 23.1374111], [-82.3581053, 23.1373895], [-82.3581026, 23.1373695], [-82.3580288, 23.1368968], [-82.3580309, 23.1368895], [-82.3580309, 23.136882], [-82.3580288, 23.1368748]])
const SKY = F([[-82.357931, 23.1371371], [-82.3578887, 23.1369831], [-82.3576379, 23.1370287], [-82.3576724, 23.1371799]])
const NROOF = F([[-82.3580388, 23.1373744], [-82.3580071, 23.1372107], [-82.357587, 23.1372796], [-82.3576187, 23.1374432]])

const STONE = { ...finish('asturiano-stone', 0xf0ebe0), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.9) }
const stone = new Part(), win = new Part(), roof = new Part(), glass = new Part(), dark = new Part()

const ARC = 6.5, CORN = 23.5, PTOP = 24.7
prism(stone, OUT, 0, CORN, null, 0)
stone.loft([at(OUT, ARC - 0.4), at(offset(OUT, 0.5), ARC), at(offset(OUT, 0.5), ARC + 0.4), at(OUT, ARC + 0.5)])
stone.loft([at(OUT, 17.6), at(offset(OUT, 0.35), 17.8), at(offset(OUT, 0.35), 18.1), at(OUT, 18.3)])
stone.loft([at(OUT, CORN - 1.0), at(offset(OUT, 0.8), CORN - 0.2), at(offset(OUT, 0.8), CORN), at(OUT, CORN)])
const inner = parapet(stone, null, OUT, CORN, PTOP, 0.6, 0.05, CORN)

// ── the roofs, from OSM's parts: flat terraces, the hipped north range, the glass skylight ──
prism(roof, inner, CORN - 0.5, CORN + 0.05, roof, 0)
hipQuad(roof, NROOF, CORN, CORN + 3.0, 0.2)
hipQuad(glass, SKY, CORN, CORN + 2.6, 0.1)

// ── the fronts: arched openings in the base, two storeys of tall windows with balconies,
// a band of small top-storey windows, a bay every 4.6 m ──
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 8) continue
  const n = Math.max(1, Math.round((L - 8) / 4.6))
  for (let k = 0; k < n; k++) {
    const s = 4 + ((L - 8) * (k + 0.5)) / n
    onWall(dark, a, b, archShape(s, 2.8, 0, 3.9, 8), 0.06)
    onWall(win, a, b, archShape(s, 1.5, ARC + 1.3, ARC + 4.6, 6), 0.06)
    onWall(stone, a, b, rectShape(s - 1.1, s + 1.1, ARC + 0.9, ARC + 1.25), 0.4) // balcony
    onWall(win, a, b, rectShape(s - 0.75, s + 0.75, ARC + 6.8, ARC + 10.2), 0.06)
    onWall(win, a, b, archShape(s, 1.1, 18.8, 21.0, 6), 0.06)
  }
}

// ── the NW tower: the corner pavilion, the arched stage, the attic, the open belvedere ──
{
  const c: XY = [-24.9, 26.6]
  const sq = (h: number): XY[] => [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]]
  prism(stone, sq(4.8), CORN - 2, 29.5, stone, 0.3)
  stone.loft([at(sq(4.8), 28.6), at(sq(5.3), 29.0), at(sq(5.3), 29.5), at(sq(4.8), 29.5)])
  prism(stone, sq(4.2), 29.5, 35.0, stone, 0.3)
  stone.loft([at(sq(4.2), 34.2), at(sq(4.7), 34.6), at(sq(4.7), 35.0), at(sq(4.2), 35.0)])
  prism(stone, sq(3.7), 35.0, 39.0, stone, 0.3)
  // the open belvedere: four corner piers, a cornice slab, a low parapet
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(stone, c[0] + sx * 3.4 - 0.75, c[0] + sx * 3.4 + 0.75, c[1] + sy * 3.4 - 0.75, c[1] + sy * 3.4 + 0.75, 39.0, 43.4, null, 0)
  box(dark, c[0] - 2.65, c[0] + 2.65, c[1] - 2.65, c[1] + 2.65, 39.0, 43.4, null, 0)
  box(stone, c[0] - 4.4, c[0] + 4.4, c[1] - 4.4, c[1] + 4.4, 43.4, 44.5, stone, 0.25)
  box(stone, c[0] - 3.4, c[0] + 3.4, c[1] - 3.4, c[1] + 3.4, 44.5, 45.1, stone, 0.2)
  // windows: a tall arched one per face in the arched stage, a pair in the pavilion
  const faces = (h: number, f: (a: XY, b: XY, L: number) => void) => {
    const r = sq(h)
    for (let i = 0; i < 4; i++) f(r[i], r[(i + 1) % 4], 2 * h)
  }
  faces(4.2, (a, b, L) => onWall(win, a, b, archShape(L / 2, 1.8, 30.4, 33.0, 8), 0.06))
  faces(4.8, (a, b, L) => { for (const f of [0.3, 0.7]) onWall(win, a, b, archShape(L * f, 1.2, 25.6, 27.6, 6), 0.06) })
  faces(3.7, (a, b, L) => onWall(win, a, b, rectShape(L / 2 - 1.0, L / 2 + 1.0, 36.0, 37.6), 0.06))
}

// ── the round belvedere turrets on the other corners ──
for (const c of [[27.3, 26.8], [18.7, -25.7], [-27.9, -27.4]] as XY[]) {
  revolve(stone, c, [[3.2, CORN - 2], [3.2, 26.0], [3.5, 26.2], [3.5, 26.6], [3.2, 26.65]], 14, 0, false, true)
  for (let k = 0; k < 6; k++) {
    const ang = (k * Math.PI) / 3, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
    const q = archShape(0, 1.6, 26.7, 28.4, 6).map(([s, z]): V3 => [c[0] + u[0] * 3.05 + t[0] * s, c[1] + u[1] * 3.05 + t[1] * s, z])
    for (let m = 1; m < q.length - 1; m++) dark.tri(q[0], q[m], q[m + 1])
  }
  revolve(stone, c, [[3.0, 26.6], [3.0, 29.4], [3.4, 29.6], [3.4, 30.0], [2.6, 30.05], [2.0, 30.7], [0.8, 31.0], [0, 31.05]], 14, 0, false, true)
}

await save('hav-centro-asturiano', 'Palacio del Centro Asturiano', [
  { part: stone, material: STONE },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: glass, material: PALETTE.glass },
  { part: dark, material: finish('asturiano-shade', 0x6f6a62) },
], { height: 45.1, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 5000)
