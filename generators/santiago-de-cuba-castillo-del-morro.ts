/**
 * Castillo de San Pedro de la Roca (El Morro), Santiago de Cuba —
 * procedural, CC0-1.0, no textures.
 * bun generators/santiago-de-cuba-castillo-del-morro.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor at the area
 * centroid of OSM relation/20345825's outer ring: -75.8701290, 19.9685323.
 *
 * Evidence
 * - OSM (measured): relation/20345825 (building=fort, historic=castle,
 *   wikidata Q910189), outer ring of ways 1016668422–1016668425: about
 *   54 × 73 m, the north battery to y 35, the south bastions to y -37.
 * - Published: built 1638–1700 to Juan Bautista Antonelli's design, on the
 *   headland at the mouth of Santiago Bay, its batteries terraced down the
 *   rock; UNESCO World Heritage 1997 (Wikipedia, "Castillo de San Pedro de
 *   la Roca").
 * - Photos (Wikimedia Commons; looked at, not traced):
 *   terraces and garitas over the sea, Peter Glogg, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Castillo_del_Morro_by_Glogg_4.jpg;
 *   the landward front over the moat, Adam Jones, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Castillo_de_San_Pedro_del_Morro_-_Near_Santiago_de_Cuba_-_Cuba_03.jpg;
 *   the walls from below the rock, BORE2190, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Castillo_de_San_Pedro_de_la_Roca.jpg;
 *   the headland from the sea, c. 1898, Rijksmuseum, CC0,
 *     https://commons.wikimedia.org/wiki/File:Gezicht_op_het_Castillo_de_San_Pedro_de_la_Roca_bij_Santiago_de_Cuba_Morro_Castle,_Santiago_(titel_op_object),_RP-F-2001-7-1002-22_(cropped).jpg.
 *
 * Numbers (estimated; no lidar or drawings)
 * - The fort is drawn as six terraces cut from the OSM outline, each a
 *   battered scarp with a cordon and a thick parapet, their tops following
 *   the ground as the map's terrain gives it (z12, 30 m across the
 *   footprint, falling west to the bay mouth) plus 6–10 m of wall: the
 *   west battery at 18, the middle terrace at 24, the south-west bastion
 *   at 26, the south-east bastion at 34, the north battery at 37 and the
 *   keep (the high block with the flag in the photos) at 38, its rooms
 *   rising to 42.2 and the chapel's roof to 43.
 * - Garitas on five salients (photos); the chapel a small gabled block on
 *   the keep's terrace.
 *
 * Doubts: the real terraces are more numerous and the rock below them is
 * part of the cliff; the map's z12 terrain smears the cliff, so the walls
 * are run down to y = 0 everywhere and the low sides read as tall scarps.
 * The interior ramps and stairs are left out.
 *
 * Night: floodlit stone (`_FLOODLIGHT` via coralStone).
 */
import { Part } from './mesh'
import { PALETTE } from './palette'
import { box, ccw, save, type XY } from './atl-flatiron-building'
import { archShape, hipRoof, rectShape, onWall } from './atl-tech-tower'
import { clip, coralStone, cordon, garita, OPENING, parapet, scarp } from './hav-castillo-real-fuerza'

const OUTER: XY[] = ccw([
  [-29.7, 21.7], [-27.8, 22.1], [-5.7, 26.6], [-6.5, 30.0], [9.0, 33.7], [17.7, 35.3], [16.5, 15.5], [8.8, 14.6], [9.4, 1.0],
  [10.1, -12.1], [18.2, -12.1], [24.1, -34.5], [10.4, -31.6], [3.6, -37.4], [-5.0, -26.3], [-18.6, -20.4], [-16.5, -10.0],
  [-13.7, -10.5], [-14.6, 8.4], [-14.9, 13.2], [-27.3, 14.0],
])

const fort = new Part(), wall = new Part(), dark = new Part(), roof = new Part(), dome = wall

type Zone = { name: string; fs: ((p: XY) => number)[]; top: number }
// Each zone is the OSM outline clipped by half-planes (keep where f >= 0).
const zones: Zone[] = [
  { name: 'west battery', fs: [(p) => -14 - p[0], (p) => p[1] + 10], top: 18 },
  { name: 'middle terrace', fs: [(p) => p[0] + 14, (p) => -4 - p[0], (p) => p[1] + 10, (p) => 15 - p[1]], top: 24 },
  { name: 'keep', fs: [(p) => p[0] + 4, (p) => p[1] + 10, (p) => 15 - p[1]], top: 38 },
  { name: 'north battery', fs: [(p) => p[1] - 15, (p) => p[0] + 14], top: 37 },
  { name: 'south-west bastion', fs: [(p) => -10 - p[1], (p) => 4 - p[0]], top: 26 },
  { name: 'south-east bastion', fs: [(p) => -10 - p[1], (p) => p[0] - 4], top: 34 },
]
for (const z of zones) {
  let ring = OUTER
  for (const f of z.fs) ring = clip(ring, f)
  if (ring.length < 3) continue
  const zc = z.top - 1.8
  scarp(fort, ring, 0, zc, 0.03)
  cordon(wall, ring, zc, 0.3)
  parapet(wall, fort, ring, zc + 0.3, z.top, 1.6, 0.4, z.top - 1.2)
}

// Garitas on the salients, facing out.
const sal: [XY, number][] = [[[24.1, -34.5], -0.9], [[-18.6, -20.4], -2.4], [[17.7, 35.3], 1.0], [[-29.7, 21.7], 2.4], [[3.6, -37.4], -1.6]]
const topAt = (p: XY) => (p[1] < -10 ? (p[0] < 4 ? 26 : 34) : p[0] < -14 ? 18 : p[1] > 15 ? 37 : p[0] < -4 ? 24 : 38)
for (const [c, ang] of sal) {
  const d: XY = [c[0] - Math.cos(ang) * 1.6, c[1] - Math.sin(ang) * 1.6], t = topAt(c)
  garita(wall, dome, dark, d, 1.3, t - 2.4, t, 2.4, ang)
}

// The keep's rooms: a tall block on the keep terrace with its doors and
// windows (the high building with the flag), and the chapel beside it.
{
  const z0 = 36.8, z1 = 42.2
  box(fort, -1, 8.5, -8, 6, z0, z1, wall, 0.3)
  for (const [a, b] of [[[-1, -8], [8.5, -8]], [[8.5, -8], [8.5, 6]], [[8.5, 6], [-1, 6]], [[-1, 6], [-1, -8]]] as [XY, XY][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (let s = 2; s < L - 1; s += 3.6) onWall(dark, a, b, rectShape(s - 0.5, s + 0.5, z0 + 2.6, z0 + 4.2), 0.05)
    onWall(dark, a, b, archShape(L / 2, 1.3, z0, z0 + 2.0, 6), 0.05)
  }
  // Chapel: a small block with a tiled hip roof, north of the rooms.
  box(fort, -1, 6, 8, 13.5, z0, z0 + 4.2, null, 0.3)
  hipRoof(roof, -1, 6, 8, 13.5, z0 + 4.2, z0 + 6.2, 0.3)
  onWall(dark, [6, 8], [6, 13.5], archShape(2.75, 1.2, z0, z0 + 2.2, 6), 0.05)
}

// Embrasures along the seaward (south and west) parapets.
for (const [a, b, t] of [[[-18.6, -20.4], [-5.0, -26.3], 26], [[3.6, -37.4], [10.4, -31.6], 32], [[10.4, -31.6], [24.1, -34.5], 32], [[-27.3, 14.0], [-29.7, 21.7], 14]] as [XY, XY, number][]) {
  const [p, q] = [b, a] // outside to the right when walking b→a on a counter-clockwise ring
  const L = Math.hypot(q[0] - p[0], q[1] - p[1])
  for (let s = 2.5; s < L - 2; s += 4.5) onWall(dark, p, q, rectShape(s - 0.45, s + 0.45, t - 0.9, t - 0.1), 0.08)
}

const STONE = coralStone('morro-stone', 0xd2c8b6)
const WALL = coralStone('morro-wall', 0xe2dacb)
await save('santiago-de-cuba-castillo-del-morro', 'Castillo de San Pedro de la Roca', [
  { part: fort, material: STONE },
  { part: wall, material: WALL },
  { part: roof, material: PALETTE.terracotta },
  { part: dark, material: OPENING },
], { height: 44.4, anchor: [19.9685323, -75.870129], bearing: 0 }, 5000)
