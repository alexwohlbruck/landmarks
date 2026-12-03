/**
 * Teatro Tomás Terry, Parque Martí, Cienfuegos (1887–1890): the cream
 * neoclassical theatre front on the north side of the park, a five-arched
 * arcade under a balustraded balcony, tall windows between pilasters, the
 * cornice with the lettered frieze, and over the centre three round-headed
 * gables filled with gold Venetian mosaics. Original procedural geometry,
 * CC0-1.0.
 *   bun generators/cienfuegos-teatro-tomas-terry.ts
 *
 * Map frame: x along the front, y toward the back (north), z up, metres;
 * bearing 7. Anchor -80.452734, 22.146654 = area centroid of OSM
 * way/324152968.
 *
 * Plan (OSM, exact as tagged): way/324152968, the 37 x 46 m block with the
 * front pavilion 26 m wide projecting 4 m toward the park.
 *
 * Heights (no lidar), estimated from Anagoria's front view, scaled by the
 * pavilion's 26 m width and its five bays (corrected for the low camera):
 * the arcade storey to 8.5 m (arches 3.8 m wide, springing at 6.2), the
 * upper storey's tall windows to the cornice at 18, the balustrade to
 * 19.2; the mosaic gables 4.6–5 m wide to 23.6 and 24.4; pedestals with
 * urns over the pavilion's corners.
 * The body behind is drawn at the cornice height with a flat roof (no photo
 * shows the auditorium's roof).
 *
 * Ground: Mapterhorn is z12 here (about 30 m a pixel), a 3 m tilt across the
 * site; walls to y = 0, details from G = 1. Elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - 2012-Cienfuegos Teatro Tomas Terry.JPG, Anagoria, CC BY 3.0 (the
 *    front and east side from the park)
 *    https://commons.wikimedia.org/wiki/File:2012-Cienfuegos_Teatro_Tomas_Terry.JPG
 *  - Lateral del Teatro Tomás Terry - panoramio.jpg, DnTrotaMundos, CC BY
 *    3.0 (the west side and the front at an angle)
 *    https://commons.wikimedia.org/wiki/File:Lateral_del_Teatro_Tom%C3%A1s_Terry_-_panoramio.jpg
 *  - Teatro Tomás Terry - Cienfuegos - 01.jpg, Maesi64, CC0 (the
 *    auditorium; looked at for the hall's extent only)
 *    https://commons.wikimedia.org/wiki/File:Teatro_Tom%C3%A1s_Terry_-_Cienfuegos_-_01.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the back and the roofs have no photo; the mosaics' figures and
 * the lettering are drawn as flat gold panels; the urns and the masks are
 * simple blocks.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, offset, prism, save, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape } from './atl-tech-tower'
import { parapet } from './hav-castillo-real-fuerza'

const OUT: XY[] = [[20.94, -21.42], [20.89, 24.06], [-16.25, 23.95], [-16.2, -21.79], [-11.59, -21.78], [-11.58, -25.89], [14.66, -25.82], [14.65, -21.43]]
const STUCCO = { ...finish('terry-stucco', 0xf1e9d6), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.95) }
const wall = new Part(), win = new Part(), arch = new Part(), gold = new Part(), roof = new Part(), base = new Part()

const G = 1, ARC = G + 7.5, CORN = G + 17, PTOP = G + 18.2
prism(wall, OUT, 0, CORN, null, 0)
// the socle, the balcony line over the arcade, the cornice, the balustrade
base.loft([at(offset(OUT, 0.04), 0), at(offset(OUT, 0.04), G + 0.4)]) // a flush band, no ledge
wall.loft([at(OUT, ARC - 0.4), at(offset(OUT, 0.6), ARC), at(offset(OUT, 0.6), ARC + 0.5), at(OUT, ARC + 0.6)])
wall.loft([at(OUT, CORN - 1.0), at(offset(OUT, 0.8), CORN - 0.3), at(offset(OUT, 0.8), CORN), at(OUT, CORN)])
const inner = parapet(wall, null, OUT, CORN, PTOP, 0.5, 0.05, CORN)
prism(roof, inner, CORN - 0.5, CORN - 0.1, roof, 0)

// ── openings: the arcade and the tall windows above it, a bay every 5.2 m ──
const FRONT: [XY, XY] = [[-11.58, -25.89], [14.66, -25.82]]
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 8) continue
  const isFront = a[0] === FRONT[0][0] && a[1] === FRONT[0][1]
  const n = isFront ? 5 : Math.max(1, Math.round(L / 5.6)), w = L / n
  for (let k = 0; k < n; k++) {
    const s = w * (k + 0.5)
    if (isFront || i === 0 || i === 3) onWall(arch, a, b, archShape(s, isFront ? 3.8 : 3.2, G, G + 5.2, 10), 0.06) // the arcade
    else onWall(win, a, b, rectShape(s - 0.9, s + 0.9, G + 1.0, G + 4.4), 0.06)
    onWall(win, a, b, rectShape(s - 1.15, s + 1.15, ARC + 1.4, CORN - 2.4), 0.06)
  }
}
// the front's balcony and the lettered frieze (a gold band)
{
  const [a, b] = FRONT, L = Math.hypot(b[0] - a[0], b[1] - a[1])
  // with the outside to the right of a→b for onWall: the front faces -y, so run b→a
  onWall(wall, b, a, rectShape(1.0, L - 1.0, ARC + 0.6, ARC + 1.6), 0.9)
  onWall(gold, b, a, rectShape(L * 0.25, L * 0.75, CORN - 1.9, CORN - 1.2), 0.08)
}

// ── the three mosaic gables over the centre: round-headed, a gold panel in each ──
for (const [cx, w, top] of [[-4.6, 4.6, G + 22.6], [1.5, 5.0, G + 23.4], [7.6, 4.6, G + 22.6]] as [number, number, number][]) {
  const y0 = -25.85, r = w / 2, zs = top - r
  // the gable wall: a slab 0.8 m thick with a semicircular head
  const shape = archShape(0, w, PTOP - 0.3, zs, 10)
  const front = shape.map(([s, z]): V3 => [cx + s, y0, z]), back = shape.map(([s, z]): V3 => [cx + s, y0 + 0.8, z])
  for (let k = 1; k < front.length - 1; k++) { wall.tri(front[0], front[k], front[k + 1]); wall.tri(back[0], back[k + 1], back[k]) }
  for (let k = 0; k < front.length; k++) { const j = (k + 1) % front.length; wall.quad(front[k], back[k], back[j], front[j]) }
  const panel = archShape(0, w - 1.0, PTOP + 0.3, zs, 10).map(([s, z]): V3 => [cx + s, y0 - 0.06, z])
  for (let k = 1; k < panel.length - 1; k++) gold.tri(panel[0], panel[k], panel[k + 1])
}
// pedestals with urns over the pavilion's corners and the balcony piers
for (const x of [-11.0, 14.1]) {
  box(wall, x - 0.7, x + 0.7, -25.6, -24.2, PTOP - 0.2, PTOP + 1.2, wall, 0.15)
  box(wall, x - 0.4, x + 0.4, -25.3, -24.5, PTOP + 1.2, PTOP + 2.4, wall, 0.15)
}

await save('cienfuegos-teatro-tomas-terry', 'Teatro Tomás Terry', [
  { part: wall, material: STUCCO },
  { part: win, material: PALETTE.window },
  { part: arch, material: finish('terry-arcade', 0xd9b8a0) },
  { part: gold, material: finish('terry-mosaic', 0xcfa94e) },
  { part: roof, material: PALETTE.roof },
  { part: base, material: finish('terry-socle', 0xb07a6a) },
], { height: G + 23.4, anchor: [22.146654, -80.452734], bearing: 7 }, 5000)
