/**
 * Pyramid of Cestius (Piramide di Caio Cestio), Porta San Paolo, Rome:
 * procedural, CC0-1.0, no textures.
 *   bun generators/rome-pyramid-of-cestius.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 24.4 (the direction of
 * OSM's sides). Origin: the centroid of the OSM outline way/432946457 at
 * 12.4808539, 41.8764486. y = 0 is the lowest ground the map draws under it.
 *
 * Modelled: the pyramid of white Carrara marble blocks, 29.6 m square and
 * 36.4 m tall, with a slightly projecting plinth course at its foot. The
 * Aurelian Wall that runs into it is not drawn: OSM maps it as separate
 * city_wall buildings (way/1005826128, relation/13475200) outside the
 * pyramid's outline.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: way/432946457 (building=pyramid,
 *   height 36.4, "Piramide di Caio Cestio"), 29.6 m square.
 * - Published (Wikipedia en/it "Pyramid of Cestius"): 100 Roman feet
 *   (29.6 m) square and 125 feet (36.4 m) high; concrete faced with brick
 *   and white Carrara marble; built c. 18-12 BC.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Livioandronico2013, "Piramide Cestia.jpg", CC BY-SA 4.0 (a face square
 *     on: the slope, the colour, the wall meeting it);
 *     https://commons.wikimedia.org/wiki/File:Piramide_Cestia.jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers: plan from OSM; height published; plinth 0.6 m estimated.
 *
 * Night: floodlit.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { prism, rect, save } from './dc-wwii-memorial'

const marble = new Part()
const H = 36.4, A = 14.8, PL = 0.6
prism(marble, rect(0, 0, A + 0.25, A + 0.25), 0, PL, 0.1)
const c = (sx: number, sy: number): V3 => [sx * A, sy * A, PL]
const apex: V3 = [0, 0, H]
const ring = [c(-1, -1), c(1, -1), c(1, 1), c(-1, 1)]
for (let i = 0; i < 4; i++) marble.tri(ring[i], ring[(i + 1) % 4], apex)

const up = (n: V3) => (n[2] > 0.9 ? 0.5 : 1)
await save('rome-pyramid-of-cestius', 'Pyramid of Cestius', [
  // The weathered white marble of photo 1, warm grey, at the palette's lightness.
  { part: marble, material: { ...finish('cestius-marble', 0xe6ded0), floodlight: (_p: V3, n: V3) => up(n) } },
], { bearing: 24.4, osm: 'way/432946457' })
