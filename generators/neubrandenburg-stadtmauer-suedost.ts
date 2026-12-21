/**
 * Stadtmauer, Neues Tor to Stargarder Tor, Neubrandenburg: procedural, CC0-1.0.
 * bun generators/neubrandenburg-stadtmauer-suedost.ts
 *
 * The south-eastern stretch of the medieval town wall: fieldstone under a
 * thin band of brick, four Wiekhäuser, one roofless square Wieke, the side
 * walls of another, and the blocked arch that once led into it.
 *
 * Frame: x east, y north, z up, metres, about the middle of the section's
 * bounding box (13.263634, 53.555147), bearing 0. The tables are in metres
 * east and north of 53.5570, 13.2605, and `origin` is the anchor in them; the
 * kit (walls, houses, stones) comes from neubrandenburg-stadtmauer-ost.ts,
 * whose header explains it. The wall runs clockwise round the town, so the
 * field is on its left; a house's `north` gable is the one the wall arrives
 * at and `south` the one it leaves by, whatever the compass says.
 *
 * Ground: y = 0 is the lowest map terrain under the footprint (16.51 m a.s.l.).
 * Wall tops, doors and steps follow the terrain at each vertex, baked from
 * tools/terrain.ts; everything runs plain down to 0 and the map sets the
 * model 0.3 m down (SINK).
 *
 * Sources:
 * - OpenStreetMap (ODbL): walls way/495248304 264897836 264897835 463686624
 *   289229693 495251305; houses way/264897822 264897821 289229682 495251306.
 *   The official data put the wall about 1.5 m further east on the east side;
 *   it stays on OSM so that it meets the gates and the map's streets.
 * - © GeoBasis-DE/M-V: DOM1 surface model, DGM bare earth and the 20 cm
 *   orthophoto (https://www.geodaten-mv.de/dienste/), read in December 2026.
 * - Photos from Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   264897822: "Neubrandenburg, Wiekhaus-4.jpg", Dguendel, CC BY 3.0, and
 *   "Neubrandenburg Stadtmauer Wiekhäuser@199608 02.jpg", Hajotthu, CC BY-SA
 *   3.0. 264897821 (the wine bar): "20030708290DR Neubrandenburg
 *   Wiekhaus.jpg", Jörg Blobelt, CC0; field side "Neubrandenburg, Wiekhaus -
 *   Weinhaus.jpg", Dguendel, CC BY 3.0. 289229682 (the inn "Wiekhaus 45"; OSM
 *   numbers it 44): "20030708300DR Neubrandenburg Wiekhaus.jpg", Jörg
 *   Blobelt, CC0, and "Neubrandenburg, Wiekhaus - Restaurant 45.jpg",
 *   Dguendel, CC BY 3.0; field side "Neubrandenburg, Wiekhaus-3.jpg",
 *   Dguendel, CC BY 3.0 (by its sign). 495251306: field side "Neubrandenburg,
 *   Wiekhaus-2.jpg", Dguendel, CC BY 3.0 (by its geotag and two-storey field
 *   front). The order of the first three is confirmed by "19 Neubrandenburg
 *   010.jpg", Tilman2007, CC BY-SA 3.0, which looks north along the lane.
 *   The blocked arch: "Neubrandenburg, Stadtmauer und Neues Tor.jpg",
 *   Dguendel, CC BY 3.0. The gateway beside the Stargarder Tor: "Neubrandenburg
 *   - Friedländer Tor - 20200808184628.jpg", QCA7, CC BY-SA 4.0 (mislabelled).
 *
 * Measured: the plan (OSM); ridge heights and directions (DOM1, orthophoto);
 * wall height, fitted by eye to the DOM1, whose 1 m cells read a thin wall
 * low, and to the photos: 4.7 to 6 m over the lane on the east side, falling
 * to 3.7 to 4.5 m on the south side.
 * Estimated from photos: jetties, storeys, eaves, timber patterns, windows,
 * doors, piers, loopholes, the brick panel and its buttress, the 0.45 m band
 * of brick under the coping.
 * Scaled from that photo by the gate's width: the open pedestrian gateway
 * beside the Stargarder Tor (1.65 m wide, 3.1 m high) and the wall over it.
 * Typical, not photographed: the lane side of 495251306; the field side and
 * north gable of 264897822; the north gables of 264897821 and 289229682. The
 * square Wieke at x 166.6 to 172.1 and the two stubs beside the blocked arch
 * are drawn from the orthophoto and the DOM1 alone, plain.
 *
 * Detail model: the stones are irregular, five- and six-sided, about 1.08 by
 * 0.8 m, larger than in the eastern section because this wall is longer and
 * the file has to stay under 1.45 MB. Left out: lamps, gutters,
 * signs, flower boxes, terraces, ivy.
 */
import type { V3 } from './mesh'
import { level, portal, save, type Face, type House, type Kit, type Node, type Section, type XY } from './neubrandenburg-stadtmauer-ost'

const GATEWAY: [Node, Node] = [[61.35, -310.917, 17.47, 4.2, 0.6, 17.47, 17.5], [59.7, -310.972, 17.48, 4.2, 0.6, 17.48, 17.5]]
/** [x, y, terrain at the lane foot, height over it, half thickness, terrain at the inner and the outer foot] */
const EAST: Node[] = [
  [350.02, -95.71, 19.0, 4.73, 0.6, 19.0, 19.07], [349.6, -101.6, 19.05, 5.28, 0.6, 19.05, 19.06], [348.7, -107.3, 19.15, 6.0, 0.6, 19.15, 19.04],
  [347.8, -113.1, 19.08, 6.06, 0.6, 19.08, 19.03], [345.6, -127.2, 19.06, 5.93, 0.6, 19.06, 19.06], [343.4, -141.4, 19.0, 5.1, 0.6, 19.0, 19.06],
  [342.8, -146.1, 18.91, 4.99, 0.6, 18.91, 18.85], [341.6, -156, 18.75, 5.46, 0.6, 18.75, 18.62], [340.5, -165.8, 18.58, 5.66, 0.6, 18.58, 18.45],
  [339.1, -172.8, 18.46, 5.71, 0.6, 18.46, 18.28], [335.7, -183.7, 18.31, 5.74, 0.6, 18.31, 18.31], [332.3, -194.6, 18.04, 5.66, 0.6, 18.04, 18.1],
  [329.3, -205.1, 17.93, 5.55, 0.6, 17.93, 17.99], [325.8, -216.1, 17.71, 5.62, 0.6, 17.71, 17.69], [321.2, -226.5, 17.51, 5.57, 0.6, 17.51, 17.56],
  [318.4, -233.2, 17.42, 5.21, 0.6, 17.42, 17.44], [310.6, -245.8, 17.25, 5.13, 0.6, 17.25, 17.21], [302.8, -258.4, 17.13, 5.16, 0.6, 17.13, 16.99],
  [296.6, -266.1, 17.06, 4.82, 0.6, 17.06, 16.78], [289.1, -273.2, 17.13, 4.71, 0.6, 17.13, 16.8], [274.6, -283.4, 17.38, 4.52, 0.6, 17.38, 17.37],
  [264.3, -289.6, 17.47, 4.35, 0.6, 17.47, 17.0], [247.1, -297.9, 17.74, 4.09, 0.6, 17.74, 17.35], [231.6, -304.4, 17.84, 4.15, 0.6, 17.84, 17.41],
  [221.3, -307.7, 17.97, 4.14, 0.6, 17.97, 17.72], [211.7, -309.4, 18.0, 4.25, 0.6, 18.0, 17.7], [201.4, -310.3, 17.9, 4.46, 0.6, 17.9, 17.19],
  [186.8, -311.5, 17.82, 4.38, 0.6, 17.82, 17.12], [172.1, -312.8, 17.87, 4.28, 0.6, 17.87, 17.76],
]
const WIEKE: Node[] = [
  [172.1, -312.4, 17.83, 6.4, 0.5, 17.83, 17.76], [172.1, -315.3, 17.76, 6.47, 0.5, 17.83, 16.98], [166.6, -315.3, 17.03, 7.2, 0.5, 17.8, 16.86], [166.6, -312.5, 17.75, 6.48, 0.5, 17.83, 17.3],
]
const SOUTH: Node[] = [
  [166.6, -312.9, 17.78, 4.21, 0.6, 17.78, 17.29], [147, -313.4, 17.68, 3.92, 0.6, 17.68, 17.15], [128.9, -313.9, 17.84, 3.85, 0.6, 17.84, 17.53],
  [113.8, -313.6, 17.73, 4.05, 0.6, 17.73, 17.26], [98.6, -313.2, 17.71, 3.95, 0.6, 17.71, 17.68], [91.4, -313, 17.7, 3.86, 0.6, 17.7, 17.75],
  [78, -311.9, 17.58, 3.74, 0.6, 17.58, 17.72], [64.9, -310.8, 17.44, 4.1, 0.6, 17.44, 17.5], GATEWAY[0],
]
/** The pedestrian gateway beside the Stargarder Tor, and the jamb that runs into that gate's flank. */
const JAMB: Node[] = [GATEWAY[1], [58.85, -311.0, 17.48, 4.2, 0.6, 17.48, 17.5]]
/** The side walls that are left of the Wieke behind the blocked arch. */
const STUBS: Node[][] = [
  [[348.9, -107.35, 19.1, 5.36, 0.45, 19.1, 19.09], [352.25, -107.87, 18.8, 5.42, 0.45, 18.8, 18.76]],
  [[348.0, -113.15, 19.06, 5.37, 0.45, 19.06, 19.06], [351.35, -113.67, 18.83, 5.37, 0.45, 18.83, 18.8]],
]

const HOUSES: House[] = [
  { // "Neubrandenburg, Wiekhaus-4.jpg" and "Neubrandenburg Stadtmauer Wiekhäuser@199608 02.jpg"
    way: 264897822, c: [339.8, -169.3], dir: [-1.4, -7], ground: 18.5, L: 6.8, vi: -1.7, vo: 4.1, fall: 0.5,
    jetty: 2.7, base: 4.0, eaveLane: 5.25, eave: 6.9, ridgeAt: 1.9, ridge: 10.7, rails: [3.7, 5.4, 8.15, 9.45],
    lane: { posts: [-3.4, -2.4, -1.0, 0.2, 1.2, 2.3, 3.4], braces: [[2.95, 2.9, 2.45, 5.0]], windows: [[-1.7, 3.85, 0.95, 1.0, 2]] },
    field: { posts: [-3.4, -2.1, -0.7, 0.7, 2.1, 3.4], braces: [[3.2, 4.2, 2.3, 6.6], [-3.2, 4.2, -2.3, 6.6]], windows: [[0, 5.0, 1.0, 1.0, 2]] },
    south: { posts: [-1.7, -0.4, 1.0, 2.2, 3.5, 4.1], windows: [[-1.17, 3.95, 0.55, 0.95], [2.85, 6.9, 0.65, 0.85]] },
    north: { posts: [-1.7, -0.4, 1.0, 2.2, 4.1], windows: [] },
    shop: { u0: -2.55, u1: 1.9, door: -1.5, brick: true, windows: [[0.55, 1.35, 0.85, 0.95]] },
    piers: [{ side: 'south', len: 0.5, h: 6.3, brick: 0.7, slim: true }],
  },
  { // "20030708290DR Neubrandenburg Wiekhaus.jpg"; field side "Neubrandenburg, Wiekhaus - Weinhaus.jpg"
    way: 264897821, c: [330.7, -200.35], dir: [-2.8, -9.5], ground: 18.0, L: 9.8, vi: -1.6, vo: 4.9,
    jetty: 2.8, base: 4.5, eave: 7.0, ridge: 11.4, bay: { u0: -4.9, u1: 2.1, upper: 5.4 }, rails: [3.9, 5.2, 8.5, 9.9],
    lane: { posts: [-4.9, -3.75, -2.6, -1.4, -0.2, 1.0, 2.1],
      braces: [[-4.65, 5.55, -3.9, 6.75], [-3.9, 5.55, -4.65, 6.75], [-2.45, 5.55, -1.55, 6.75], [-1.55, 5.55, -2.45, 6.75], [-0.05, 5.55, 0.85, 6.75], [0.85, 5.55, -0.05, 6.75], [3.6, 5.55, 4.6, 6.75], [4.6, 5.55, 3.6, 6.75], [-4.6, 5.0, -4.1, 3.0]],
      windows: [[-3.17, 4.05, 0.75, 0.9], [0.4, 4.05, 0.8, 0.95], [1.5, 4.05, 0.75, 0.95]] },
    field: { posts: [-4.9, -3.6, -2.4, -1.2, 0.2, 1.3, 4.1, 4.9], braces: [[0.45, 4.7, 1.0, 6.7], [-4.65, 4.7, -3.9, 6.7]], windows: [[2.7, 5.55, 2.4, 1.05, 3]] },
    south: { posts: [-1.6, 0, 1.6, 3.3, 4.9], braces: [[4.6, 6.7, 3.6, 4.8]], windows: [[2.45, 5.5, 0.9, 1.0, 2]] },
    north: { posts: [-1.6, 0, 1.6, 3.3, 4.9], windows: [] },
    shop: { u0: -3.5, u1: 2.0, door: -2.35, windows: [[-1.0, 1.35, 0.75, 1.0], [0.1, 1.35, 0.75, 1.0], [1.2, 1.35, 0.75, 1.0]] },
    arch: { side: 'north', off: 1.1 }, slits: [[-2.9, 2.5, 2]],
  },
  { // "20030708300DR Neubrandenburg Wiekhaus.jpg", the inn "Wiekhaus 45"; field side "Neubrandenburg, Wiekhaus-3.jpg"
    way: 289229682, c: [319.8, -229.85], dir: [-2.8, -6.7], ground: 17.55, L: 7.2, vi: -1.5, vo: 4.4,
    jetty: 2.8, base: 4.2, eave: 6.4, ridge: 10.8, bay: { u0: -2.3, u1: 3.6, upper: 4.6 }, rails: [3.7, 5.2, 8.0, 9.3],
    lane: { posts: [-3.6, -2.3, -1.25, 0.45, 1.4, 2.5, 3.6], braces: [[2.75, 3.06, 3.2, 5.0]], windows: [[-0.4, 3.85, 1.3, 1.05, 2]] },
    field: { posts: [-3.6, -2.2, -0.8, 0.3, 3.2, 3.6], braces: [[-3.3, 4.4, -2.6, 6.2]], windows: [[1.75, 5.2, 2.4, 0.72, 3], [-1.5, 5.2, 0.7, 0.72]] },
    south: { posts: [-1.5, -0.2, 0.95, 2.15, 3.35, 4.4], braces: [[-1.25, 6.1, -0.5, 4.7], [0, 7.8, 0.7, 6.4]], windows: [[-1.12, 3.85, 0.46, 1.05], [1.55, 6.6, 0.75, 0.85], [2.75, 6.6, 0.7, 0.85]] },
    north: { posts: [-1.5, -0.2, 0.95, 2.15, 3.35, 4.4], braces: [[-1.25, 6.1, -0.5, 4.7]], windows: [[1.55, 6.6, 0.75, 0.85]] },
    shop: { u0: -3.0, u1: 2.4, door: -1.9, brick: true, windows: [[0.1, 1.35, 0.8, 1.0], [1.35, 1.35, 0.8, 1.0]] },
    piers: [{ side: 'south', len: 1.9, h: 5.8, brick: 0.6 }, { side: 'north', len: 1.3, h: 6.0, brick: 0.6 }], slits: [[2.0, 2.7, 1]],
  },
  { // "Neubrandenburg, Wiekhaus-2.jpg", its field side; the lane side is not photographed
    way: 495251306, c: [95.4, -313.1], dir: [-7.2, 0.2], ground: 17.7, L: 7.1, vi: -1.4, vo: 3.7, fall: 0.2,
    jetty: 2.6, base: 3.6, eaveLane: 6.0, eave: 7.6, ridgeAt: 2.1, ridge: 9.3, bay: { u0: -2.7, u1: 2.7, upper: 5.35 }, rails: [4.2, 6.5],
    lane: { posts: [-3.55, -2.7, -1.35, 0, 1.35, 2.7], windows: [[0.68, 3.75, 0.8, 0.95]] },
    field: { posts: [-3.55, -2.5, -1.4, -0.1, 2.2, 3.55], braces: [[3.3, 3.75, 2.5, 5.3], [-1.2, 3.75, -0.5, 5.3], [3.3, 5.6, 2.5, 7.4], [-3.3, 5.6, -2.75, 7.4]], windows: [[1.05, 3.85, 1.5, 1.2, 2], [0.75, 6.1, 0.7, 1.1]] },
    south: { posts: [-1.4, 0.4, 2.1, 3.7], braces: [[3.45, 3.75, 2.5, 5.3], [3.45, 5.6, 2.5, 7.4]], windows: [[1.48, 3.85, 0.7, 1.2], [1.2, 6.1, 0.75, 1.15]] },
    north: { posts: [-1.4, 0.4, 2.1, 3.7], windows: [] },
    shop: { u0: -2.2, u1: 2.2, door: -0.5, windows: [[1.2, 1.3, 0.6, 0.85]] }, notch: 2.0,
  },
]

/**
 * The blocked opening of the Wieke south of the Neues Tor: a brick panel in
 * the wall with a pointed blind arch, and a stepped brick buttress before it.
 */
function blockedArch(k: Kit, s: Section) {
  const a: XY = [348.7, -107.3], b: XY = [347.8, -113.1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [e[1], -e[0]]
  const c: XY = [(a[0] + b[0]) / 2 - s.origin[0], (a[1] + b[1]) / 2 - s.origin[1]], g = level(s, 19.12)
  const f: Face = { at: (u: number, z: number, d: number): V3 => [c[0] + e[0] * u + n[0] * (0.6 + d), c[1] + e[1] * u + n[1] * (0.6 + d), z], s: [e[0], e[1], 0], n: [n[0], n[1], 0] }
  k.rect('brick', f, -1.9, 1.9, 0, g + 5.95, 0.26, -0.1)
  // Two arcs struck from the opposite springings.
  const N = k.detail ? 6 : 2, r = 2.5, spring = g + 3.1, P = (w: number, i: number): XY => { const t = (Math.PI / 3) * (i / N); return [-1.25 + w * Math.cos(t), spring + w * Math.sin(t)] }
  for (const m of [1, -1]) for (let i = 0; i < N; i++) {
    const o = [P(r, i), P(r, i + 1), P(r + 0.28, i + 1), P(r + 0.28, i)].map(([u, z]: XY): XY => [m * u, z])
    k.board('brick', f, o, 0.4, 0.2)
  }
  k.rect('brick', f, -1.25, 1.25, 0, g + 3.3, 1.2, 0.2)
  const Z = g + 3.3, q = (u: number, z: number, d: number) => f.at(u, z, d)
  k.quad('brick', q(-1.35, Z, 1.32), q(1.35, Z, 1.32), q(1.35, Z + 0.75, 0.2), q(-1.35, Z + 0.75, 0.2), [n[0], n[1], 1])
  k.quad('brick', q(-1.35, Z - 0.12, 1.32), q(1.35, Z - 0.12, 1.32), q(1.35, Z, 1.32), q(-1.35, Z, 1.32), f.n)
  k.quad('brick', q(-1.35, Z - 0.12, 1.32), q(1.35, Z - 0.12, 1.32), q(1.35, Z - 0.12, 0.2), q(-1.35, Z - 0.12, 0.2), [0, 0, -1])
  for (const m of [-1, 1]) k.quad('brick', q(m * 1.35, Z - 0.12, 1.32), q(m * 1.35, Z, 1.32), q(m * 1.35, Z + 0.75, 0.2), q(m * 1.35, Z - 0.12, 0.2), [e[0] * m, e[1] * m, 0])
}

export const SECTION: Section = { origin: [207, -206], datum: 16.51, runs: [EAST, WIEKE, SOUTH, JAMB, ...STUBS], houses: HOUSES, band: 0.45, stone: [1.08, 0.8, 5], extras: (k: Kit, s: Section) => { blockedArch(k, s); portal(k, s, ...GATEWAY, 2.1, 3.1) } }

if (import.meta.main) await save('neubrandenburg-stadtmauer-suedost', 'Stadtmauer, Neues Tor to Stargarder Tor', SECTION)
