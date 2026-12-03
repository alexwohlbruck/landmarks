/**
 * Cristo de La Habana (1958, Jilma Madera), on the Casablanca hill across
 * the harbour from Old Havana: the white Carrara marble Christ standing in
 * a long robe with a mantle over his left shoulder, his right hand raised
 * in blessing beside his shoulder and his left hand on his chest, on a
 * stepped square pedestal. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-cristo.ts
 *
 * Map frame: x across the figure, y the way it faces, z up, metres; turned
 * to bearing 245 so the figure faces Old Havana across the bay (west-
 * south-west; the photos from the Malecón and the old town see it face
 * on). Anchor: OSM node/1551270928 (historic=monument, height 20).
 *
 * Heights: OSM 20 for the whole (published: about 20 m, the statue some
 * 17 m on its pedestal; es.wikipedia "Cristo de La Habana"). From Tony
 * Hisgett's distant view the pedestal is 0.19 of the statue: pedestal
 * 3.2 m, statue 16.8 m. The proportions of the figure (shoulders 0.31 of
 * the statue's height across the arms, hem 0.32, waist 0.23, head 0.12 tall, depth
 * about half the width) are measured from Rod Delisle's and Balaenicactus's
 * front views. The pedestal is drawn from y = 0 to 4.0: the hilltop slopes
 * about 1 m across it on the z12 terrain, the real plaza is level.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Christ of Havana.jpg, Rod Delisle, CC BY-SA 4.0 (front, close)
 *    https://commons.wikimedia.org/wiki/File:Christ_of_Havana.jpg
 *  - El Cristo de La Habana.jpg, Balaenicactus, CC0 (front, with pedestal)
 *    https://commons.wikimedia.org/wiki/File:El_Cristo_de_La_Habana.jpg
 *  - Cristo de la Habana Casablanca (3216233502).jpg, Tony Hisgett, CC BY
 *    2.0 (the whole figure and pedestal from below the hill)
 *    https://commons.wikimedia.org/wiki/File:Cristo_de_la_Habana_Casablanca_(3216233502).jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Night: the statue is floodlit (STONE carries _FLOODLIGHT, strongest on
 * the front); OSM maps no building under it, so replaces is empty.
 *
 * Doubts: the back has no photo; the robe's folds, the hair and the face
 * are drawn as simple masses; the mantle is one sloping fold.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { box, save } from './atl-flatiron-building'

const MARBLE = { ...finish('cristo-marble', 0xf1ede4), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : n[1] > 0.2 ? 1 : 0.7) }
const stone = new Part()

const P0 = 4.0 // the statue's foot (pedestal top)
const H = 16.8
// the pedestal: a lower block and a stepped upper block
box(stone, -4.2, 4.2, -4.2, 4.2, 0, 2.6, stone, 0.2)
box(stone, -3.5, 3.5, -3.5, 3.5, 2.6, 3.5, stone, 0.15)
box(stone, -3.1, 3.1, -3.1, 3.1, 3.5, P0, stone, 0.1)

/** An elliptical ring: half-width a (x), half-depth b (y), centred at (0, dy), height z. */
const ring = (a: number, b: number, z: number, dy = 0, n = 16): V3[] => Array.from({ length: n }, (_, i) => {
  const t = (i / n) * Math.PI * 2
  return [a * Math.cos(t), dy + b * Math.sin(t), z]
})
// the body as lofted ellipses, from the robe's hem to the neck: [half-width, half-depth, dy, height above the foot]
const prof: [number, number, number, number][] = [
  [2.65, 1.7, 0.2, 0], [2.7, 1.75, 0.25, 0.8], [2.4, 1.5, 0.1, 3.5], [2.05, 1.3, 0, 7.0],
  [1.95, 1.25, 0, 9.5], [2.1, 1.3, 0, 11.6], [2.25, 1.35, -0.05, 13.0], [2.05, 1.25, -0.1, 13.8],
  [1.3, 0.95, -0.1, 14.25], [0.55, 0.55, -0.05, 14.5],
]
const rings = prof.map(([a, b, dy, z]) => ring(a, b, P0 + z, dy))
stone.loft(rings)
// the shoulders' top
{
  const top = rings[rings.length - 1], c: V3 = [0, -0.05, P0 + 14.55]
  for (let i = 0; i < top.length; i++) stone.tri(top[i], top[(i + 1) % top.length], c)
}
// the head and hair: an egg on the neck
{
  const hp: [number, number, number][] = [[0.5, 0.55, 14.4], [0.78, 0.88, 14.9], [0.82, 0.95, 15.6], [0.78, 0.9, 16.2], [0.6, 0.72, 16.6], [0.3, 0.38, 16.8]]
  const hr = hp.map(([a, b, z]) => ring(a, b, P0 + z, -0.05, 12))
  stone.loft(hr)
  const t = hr[hr.length - 1], c: V3 = [0, -0.05, P0 + 16.85]
  for (let i = 0; i < t.length; i++) stone.tri(t[i], t[(i + 1) % t.length], c)
}
// the mantle: a fold falling diagonally across the front from the left shoulder (-x) to the right knee
{
  const q = (a: V3, b: V3, c: V3, d: V3) => stone.quad(a, b, c, d)
  const f = 0.35
  q([0.9, 1.45 + f, P0 + 5.0], [1.6, 1.25 + f, P0 + 5.5], [-0.9, 1.4 + f, P0 + 13.2], [-1.7, 1.3 + f, P0 + 12.8])
  q([1.6, 1.25 + f, P0 + 5.5], [1.6, 1.25, P0 + 5.5], [-0.9, 1.4, P0 + 13.2], [-0.9, 1.4 + f, P0 + 13.2])
  q([0.9, 1.45, P0 + 5.0], [0.9, 1.45 + f, P0 + 5.0], [-1.7, 1.3 + f, P0 + 12.8], [-1.7, 1.3, P0 + 12.8])
}
// the right arm (the figure's right is +x as it faces +y): the sleeve down the side, the
// forearm raised in front of the shoulder, the blessing hand up (drawn bold)
box(stone, 1.85, 2.6, -0.55, 0.55, P0 + 10.0, P0 + 13.6, stone, 0.25)
box(stone, 1.75, 2.6, 0.2, 1.8, P0 + 10.0, P0 + 11.0, stone, 0.25)
box(stone, 1.75, 2.5, 1.2, 2.0, P0 + 10.3, P0 + 13.4, stone, 0.25)
box(stone, 1.8, 2.45, 1.35, 1.9, P0 + 13.4, P0 + 14.9, stone, 0.15)
// the left arm: the sleeve at the side, the forearm across the body, the hand on the chest
box(stone, -2.6, -1.85, -0.55, 0.55, P0 + 10.4, P0 + 13.6, stone, 0.25)
box(stone, -2.5, -0.3, 1.1, 1.8, P0 + 10.6, P0 + 11.6, stone, 0.25)
box(stone, -0.7, 0.4, 1.05, 1.65, P0 + 11.3, P0 + 12.8, stone, 0.15)

await save('hav-cristo', 'Cristo de La Habana', [
  { part: stone, material: MARBLE },
], { height: P0 + H, anchor: [23.14399, -82.344949], bearing: 245 }, 5000)
