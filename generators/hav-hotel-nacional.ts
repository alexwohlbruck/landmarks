/**
 * Hotel Nacional de Cuba, Vedado, La Habana (1930; McKim, Mead & White):
 * the eight-storey eclectic hotel on the Taganana hill over the Malecón,
 * its long double-cross plan of pale ochre stucco with a balustraded
 * parapet, and the two towers over the wing crossings: square stages with
 * small round corner turrets under red tile domes, an arched belfry and a
 * red tile pyramid with its finial. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-hotel-nacional.ts
 *
 * Map frame: x along the main range (toward the south-east), y across it
 * (toward the north-east, the sea), z up, metres; bearing 45. Anchor
 * -82.380676, 23.143486 = area centroid of OSM way/23866797.
 *
 * Plan (OSM, exact as tagged): the outline way/23866797 (building=hotel, 8
 * levels, building:colour #cea470, roof red); over each crossing a 6 m
 * square tower part (way/965808694 and way/965808701, 12 levels) and four
 * round corner turrets 2.5 m across (way/965808695–698, 700, 702–704, 10
 * levels); way/965808699 (9 levels) is the north-west crossing's base.
 * The low round-ended wing way/965808705 (2 levels) is a separate block and
 * not drawn.
 *
 * Heights, measured from Carol M. Highsmith's front view (the pavilion's
 * eight storeys and parapet 265 px for 30 m, 8.8 px a metre) and checked
 * against momo's view from the Malecón, above the forecourt (G = 5 m above
 * y = 0, see Ground): the parapet at 30; the towers' square stage (9.6 m,
 * corner pilasters) to 36 with its small round turrets' red domes to
 * 40.6; the belvedere (6.6 m) with a tall round-arched opening on each face
 * to 43; the red tile hipped roof to 46 and the finial to 48 (the towers
 * add about 40% to the façade's height, as the photos show; OSM: 12 and
 * 10 levels).
 *
 * Ground: Mapterhorn z12 smears the hill: the ground under the footprint
 * rises 9 m from the west corner (y = 0) to the hilltop at the middle. The
 * real hotel stands on a level platform; the walls run down to y = 0 and
 * the doors and the first window band start at G = 5 m. Elevation 0.
 *
 * Colour: the pale warm ochre of the daylight photos (OSM's #cea470 is the
 * paint; pulled to the palette's lightness, #e9dcbe); the trim pale; the
 * roofs of the towers and turrets red tile.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Hotel Nacional de Cuba, Havana, Cuba LCCN2010638786.tif, Carol M.
 *    Highsmith, public domain (the entrance front from the drive)
 *    https://commons.wikimedia.org/wiki/File:Hotel_Nacional_de_Cuba,_Havana,_Cuba_LCCN2010638786.tif
 *  - Hotel Nacional de Cuba, Havana, Cuba-12May2012.jpg, momo from Hong
 *    Kong, CC BY 2.0 (the sea front from below the hill)
 *    https://commons.wikimedia.org/wiki/File:Hotel_Nacional_de_Cuba,_Havana,_Cuba-12May2012.jpg
 *  - Hotel Nacional de Cuba. Areal View.jpg, unknown, public domain (an
 *    early aerial of the entrance front and towers)
 *    https://commons.wikimedia.org/wiki/File:Hotel_Nacional_de_Cuba._Areal_View.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the parapet's cresting, the pediments over the pavilions and the
 * balconies are left out; the roofs are drawn flat (no photo shows them).
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, offset, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { archShape, onWall, pyramid, rectShape, revolve } from './atl-tech-tower'
import { parapet } from './hav-castillo-real-fuerza'

const ANCHOR = { lng: -82.380676, lat: 23.143486 }, BEARING = 45
const OUT = toFrame([[-82.3810435, 23.1434672], [-82.3808985, 23.1435772], [-82.3808372, 23.1435075], [-82.3808138, 23.1434809], [-82.3807176, 23.1433774], [-82.3806445, 23.1432941], [-82.3807835, 23.1431887], [-82.3806984, 23.143094], [-82.380542, 23.1432126], [-82.3804087, 23.143064], [-82.3803004, 23.1431463], [-82.3804216, 23.1432814], [-82.3802418, 23.1434177], [-82.3803445, 23.1435322], [-82.3805163, 23.1434019], [-82.3806264, 23.1435246], [-82.3807527, 23.1436654], [-82.3805995, 23.1437816], [-82.3806989, 23.1438923], [-82.3808764, 23.1437577], [-82.3810092, 23.1439057], [-82.3811141, 23.1438261], [-82.3809812, 23.143678], [-82.3811202, 23.1435725], [-82.3811308, 23.1435645], [-82.3810973, 23.1435271]], ANCHOR, BEARING)

const STUCCO = { ...finish('nacional-stucco', 0xe9dcbe), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.8) }
const wall = new Part(), trim = new Part(), win = new Part(), tile = new Part(), roof = new Part(), dark = new Part()

const G = 5, PAR = G + 30
// ── the body: walls to the cornice, a cornice band, the balustraded parapet; a base course ──
prism(wall, OUT, 0, PAR - 1.2, null, 0)
trim.loft([at(OUT, PAR - 2.4), at(offset(OUT, 0.5), PAR - 1.8), at(offset(OUT, 0.5), PAR - 1.2), at(OUT, PAR - 1.2)])
const inner = parapet(trim, null, OUT, PAR - 1.2, PAR, 0.5, 0.05, PAR - 1.2)
prism(roof, inner, PAR - 1.5, PAR - 1.15, roof, 0)
trim.loft([at(offset(OUT, 0.15), 0), at(offset(OUT, 0.15), G + 3.6), at(OUT, G + 3.8)])

// ── windows: a panel per bay over two storeys, four bands above the ground storey ──
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 4) continue
  const n = Math.max(1, Math.round((L - 1.5) / 3.6)), w = (L - 1.5) / n
  for (let k = 0; k < n; k++) {
    const s = 0.75 + w * (k + 0.5)
    onWall(win, a, b, rectShape(s - 0.75, s + 0.75, G + 0.8, G + 3.0), 0.16)
    for (let j = 0; j < 4; j++) onWall(win, a, b, rectShape(s - 0.8, s + 0.8, G + 4.6 + j * 6.0, G + 4.6 + j * 6.0 + 4.6), 0.06)
  }
}
// the entrance: the arched porch in the middle of the south-west (drive) front
{
  const i = OUT.findIndex((p, k) => { const q = OUT[(k + 1) % OUT.length]; return Math.abs(p[1] - q[1]) < 2 && p[1] < -8 && Math.abs(p[0] + q[0]) < 30 && Math.abs(q[0] - p[0]) > 10 })
  if (i >= 0) {
    const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), s = L / 2
    onWall(trim, a, b, archShape(s, 6.0, 0, G + 3.2, 10), 0.2)
    onWall(dark, a, b, archShape(s, 4.0, G, G + 3.0, 10), 0.26)
  }
}

// ── the towers over the crossings ──
function tower(c: XY) {
  const sq = (h: number): XY[] => [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]]
  const S1 = PAR + 6.0, B1 = PAR + 13.0
  // the square stage over the crossing (9.6 m), corner pilasters, a pair of windows a face, its cornice
  prism(wall, sq(4.8), PAR - 2, S1, trim, 0.3)
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(trim, c[0] + sx * 4.8 - 0.6, c[0] + sx * 4.8 + 0.6, c[1] + sy * 4.8 - 0.6, c[1] + sy * 4.8 + 0.6, PAR - 1, S1 - 0.6, null, 0)
  for (let i = 0; i < 4; i++) {
    const q = sq(4.8)
    for (const f of [0.33, 0.67]) onWall(win, q[i], q[(i + 1) % 4], archShape(9.6 * f, 1.2, PAR + 1.2, PAR + 3.6, 6), 0.06)
  }
  trim.loft([at(sq(4.8), S1 - 0.7), at(sq(5.3), S1 - 0.3), at(sq(5.3), S1), at(sq(4.8), S1)])
  // the small round turrets on its corners, with red tile domes
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const t: XY = [c[0] + sx * 4.3, c[1] + sy * 4.3]
    revolve(trim, t, [[1.2, S1], [1.2, S1 + 2.2], [1.4, S1 + 2.4], [1.4, S1 + 2.6]], 10, 0, true, true)
    revolve(tile, t, [[1.4, S1 + 2.6], [1.25, S1 + 3.3], [0.75, S1 + 3.9], [0.15, S1 + 4.15], [0, S1 + 4.6]], 10, 0, false, false)
  }
  // the belvedere: a tall round-arched opening on each face, its cornice, the red hipped roof, the finial
  const bq = sq(3.3)
  prism(wall, bq, S1, B1, null, 0)
  for (let i = 0; i < 4; i++) onWall(dark, bq[i], bq[(i + 1) % 4], archShape(3.3, 3.2, S1 + 1.0, S1 + 4.6, 10), 0.06)
  trim.loft([at(bq, B1 - 0.6), at(offset(bq, 0.5), B1 - 0.2), at(offset(bq, 0.5), B1 + 0.1), at(bq, B1 + 0.1)])
  pyramid(tile, c, 3.9, B1 + 0.1, B1 + 3.0)
  box(trim, c[0] - 0.18, c[0] + 0.18, c[1] - 0.18, c[1] + 0.18, B1 + 2.6, B1 + 5.0, null, 0)
}
tower([25.1, -4.4])
tower([-27.9, 0.2])

await save('hav-hotel-nacional', 'Hotel Nacional de Cuba', [
  { part: wall, material: STUCCO },
  { part: trim, material: { ...PALETTE.trim, floodlight: () => 0.6 } },
  { part: win, material: PALETTE.window },
  { part: tile, material: PALETTE.terracotta },
  { part: roof, material: PALETTE.roof },
  { part: dark, material: finish('nacional-shade', 0x6f6a62) },
], { height: PAR + 18, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 5000)
