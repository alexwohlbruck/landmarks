/**
 * Palacio de Valle, Punta Gorda, Cienfuegos (1913–1917; Alfredo Colli for
 * Acisclo del Valle): the pale eclectic palace by the bay, its two storeys
 * of Moorish horseshoe and Gothic arches with an arcaded entrance porch,
 * and its three different towers: the tall octagonal Moorish tower at the
 * east end with balconies, a bracketed cornice and a ribbed red dome; the
 * crenellated tower at the west end under a red tile pyramid; and the
 * square open pavilion on the roof terrace under a red tile roof. Original
 * procedural geometry, CC0-1.0.
 *   bun generators/cienfuegos-palacio-de-valle.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 2.5. Anchor -80.451496,
 * 22.121379 = area centroid of OSM way/702108811.
 *
 * Plan (OSM, exact as tagged): way/702108811: the main block (27 x 13 m)
 * with a round tower at each end (7 m across, east and west), the bay on
 * the north side and the entrance wing to the south (10 x 9 m) joined by a
 * link. The round towers are drawn octagonal, as the photos show them.
 *
 * Heights (no lidar), estimated from Hyppolyte de Saint-Rambert's and
 * Colsu's photos, scaled by the towers' 7 m width: the two storeys to the
 * cornice at 10, the balustrade to 11; the east tower's stages to 15 (its
 * balcony), 19.5 (the arcaded top and bracketed cornice) and the ribbed
 * dome to 24 with its finial to 25; the west tower to its crenellations at
 * 16 and the red pyramid to 20; the roof pavilion (7 m square) to 15.5 and
 * its roof to 18.5. The entrance wing is one tall storey to 7 m.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Cienfuegos Cuba HDSR S5is Cuba2 070.jpg, Hyppolyte de Saint-Rambert,
 *    CC BY-SA 4.0 (the east tower and the front)
 *    https://commons.wikimedia.org/wiki/File:Cienfuegos_Cuba_HDSR_S5is_Cuba2_070.jpg
 *  - Palacio del Valle-1.jpg, Colsu, CC BY-SA 4.0 (the three towers over the
 *    trees from the bay)
 *    https://commons.wikimedia.org/wiki/File:Palacio_del_Valle-1.jpg
 *  - Cuba cienfuegos palacio de valle.jpg, DirkvdM, CC BY 1.0 (the roof
 *    terrace pavilion at dusk)
 *    https://commons.wikimedia.org/wiki/File:Cuba_cienfuegos_palacio_de_valle.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: which round tower carries which crown is read from Colsu's view
 * across the bay (the dome to the east, the pyramid to the west); the
 * roof pavilion's place on the terrace is estimated; the stucco
 * arabesques, tiles and cresting are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, capPoly, ccw, offset, prism, save, type XY } from './atl-flatiron-building'
import { archShape, onWall, pyramid, revolve } from './atl-tech-tower'

const MAIN: XY[] = ccw([[-10.55, -2.94], [16.41, -3.2], [16.43, 9.0], [11.3, 7.41], [6.46, 7.46], [6.49, 10.14], [-0.38, 10.22], [-0.41, 7.37], [-7.42, 7.44], [-10.55, 7.4]])
const WING: XY[] = ccw([[-2.66, -18.89], [7.28, -18.92], [7.31, -9.65], [4.98, -9.64], [5.0, -3.1], [-0.16, -3.1], [-0.19, -9.75], [-2.63, -9.73]])
const STONE = { ...finish('valle-stone', 0xf2e8de), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.9) }
const wall = new Part(), trim = new Part(), win = new Part(), tile = new Part(), roof = new Part()

const CORN = 10
const oct = (c: XY, r: number): XY[] => Array.from({ length: 8 }, (_, k) => [c[0] + r * Math.cos((k + 0.5) * Math.PI / 4), c[1] + r * Math.sin((k + 0.5) * Math.PI / 4)] as XY)

// ── the main block and the entrance wing ──
prism(wall, MAIN, 0, CORN, null, 0)
trim.loft([at(MAIN, 4.8), at(offset(MAIN, 0.3), 5.0), at(offset(MAIN, 0.3), 5.4), at(MAIN, 5.6)])
trim.loft([at(MAIN, CORN - 0.6), at(offset(MAIN, 0.6), CORN - 0.2), at(offset(MAIN, 0.6), CORN), at(MAIN, CORN)])
// the balustrade round the roof terrace and its floor
const inner = offset(MAIN, -0.4)
trim.loft([at(MAIN, CORN), at(MAIN, CORN + 1.0), at(inner, CORN + 1.0), at(inner, CORN)])
capPoly(roof, inner, CORN + 0.05, true)
prism(wall, WING, 0, 7, trim, 0.25)
for (const ring of [MAIN, WING]) {
  const top = ring === MAIN ? CORN : 7
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4) continue
    const n = Math.max(1, Math.round(L / 3.2)), w = L / n
    for (let k = 0; k < n; k++) {
      const s = w * (k + 0.5)
      onWall(win, a, b, archShape(s, w * 0.5, 0.8, 3.4, 8), 0.06)
      if (ring === MAIN) onWall(win, a, b, archShape(s, w * 0.42, 6.0, top - 2.4, 8), 0.06)
    }
  }
}

// ── the east tower: octagonal, balconied stages, arcaded top, bracketed cornice, ribbed red dome ──
{
  const c: XY = [14.9, 6.0]
  prism(wall, oct(c, 3.9), 0, 15, null, 0)
  trim.loft([at(oct(c, 3.9), CORN - 0.6), at(oct(c, 4.4), CORN - 0.2), at(oct(c, 4.4), CORN + 0.8), at(oct(c, 3.9), CORN + 0.9)])
  trim.loft([at(oct(c, 3.9), 14.4), at(oct(c, 4.5), 14.8), at(oct(c, 4.5), 15.9), at(oct(c, 3.4), 16.0)])
  prism(wall, oct(c, 3.4), 15, 19.5, null, 0)
  const o1 = oct(c, 3.9), o2 = oct(c, 3.4)
  for (let k = 0; k < 8; k++) {
    onWall(win, o1[k], o1[(k + 1) % 8], archShape(1.5, 1.2, 11.3, 13.2, 6), 0.06)
    onWall(win, o2[k], o2[(k + 1) % 8], archShape(1.3, 1.4, 16.4, 18.2, 6), 0.06)
  }
  // the bracketed cornice, the white drum and the ribbed red dome
  trim.loft([at(oct(c, 3.4), 19.3), at(oct(c, 4.6), 19.9), at(oct(c, 4.6), 20.4), at(oct(c, 3.0), 20.5)])
  wall.loft([at(oct(c, 3.0), 20.4), at(oct(c, 3.0), 21.3)])
  revolve(tile, c, [[3.05, 21.3], [2.95, 22.2], [2.5, 23.1], [1.6, 23.8], [0.5, 24.1], [0, 24.15]], 8, Math.PI / 8, true, false)
  revolve(trim, c, [[0.3, 24.0], [0.3, 24.6], [0, 25.2]], 6, 0, true, false)
}

// ── the west tower: octagonal with crenellations, under a red pyramid ──
{
  const c: XY = [-11.0, 7.9]
  prism(wall, oct(c, 3.7), 0, 16, null, 0)
  trim.loft([at(oct(c, 3.7), CORN - 0.6), at(oct(c, 4.1), CORN - 0.2), at(oct(c, 4.1), CORN + 0.6), at(oct(c, 3.7), CORN + 0.7)])
  const o = oct(c, 3.7)
  for (let k = 0; k < 8; k++) {
    onWall(win, o[k], o[(k + 1) % 8], archShape(1.4, 1.0, 11.6, 14.0, 6), 0.06)
    // a merlon at each corner
    box(trim, o[k][0] - 0.45, o[k][0] + 0.45, o[k][1] - 0.45, o[k][1] + 0.45, 16, 17.2, trim, 0.1)
  }
  pyramid(tile, c, 3.2, 16, 20.5, 8, Math.PI / 8)
  revolve(trim, c, [[0.15, 20.3], [0.15, 21.5], [0, 21.6]], 6, 0, true, false)
}

// ── the open pavilion on the roof terrace: four piers with arches, a red tile pyramid ──
{
  const c: XY = [3.0, 3.0], h = 3.4
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(wall, c[0] + sx * h - 0.8, c[0] + sx * h + 0.8, c[1] + sy * h - 0.8, c[1] + sy * h + 0.8, CORN, 15.0, null, 0)
  box(wall, c[0] - h - 0.8, c[0] + h + 0.8, c[1] - h - 0.8, c[1] + h + 0.8, 14.0, 15.5, null, 0.1, true)
  const sq: XY[] = [[c[0] - h - 0.8, c[1] - h - 0.8], [c[0] + h + 0.8, c[1] - h - 0.8], [c[0] + h + 0.8, c[1] + h + 0.8], [c[0] - h - 0.8, c[1] + h + 0.8]]
  for (let i = 0; i < 4; i++) onWall(win, sq[i], sq[(i + 1) % 4], archShape(h + 0.8, 4.0, 14.0, 14.0, 8), 0.04)
  pyramid(tile, c, h + 1.4, 15.5, 18.5)
}

await save('cienfuegos-palacio-de-valle', 'Palacio de Valle', [
  { part: wall, material: STONE },
  { part: trim, material: { ...PALETTE.trim, floodlight: () => 0.9 } },
  { part: win, material: PALETTE.window },
  { part: tile, material: finish('valle-tile', 0xa94e47) },
  { part: roof, material: PALETTE.roof },
], { height: 25.2, anchor: [22.121379, -80.451496], bearing: 2.5 }, 5000)
