/**
 * Stadtmauer, Stargarder Tor to Treptower Tor, Neubrandenburg: procedural, CC0-1.0.
 * bun generators/neubrandenburg-stadtmauer-suedwest.ts
 *
 * The south-western stretch of the medieval town wall: fieldstone under a
 * band of brick, three Wiekhäuser, one roofless square Wieke and the
 * half-round brick Wieke, open to the lane.
 *
 * Frame: x east, y north, z up, metres, about the middle of the section's
 * bounding box (13.2581, 53.555552), bearing 0. The tables are in metres
 * east and north of 53.5570, 13.2605, and `origin` is the anchor in them; the
 * kit (walls, houses, stones) comes from neubrandenburg-stadtmauer-ost.ts,
 * whose header explains it. The wall runs clockwise round the town, so the
 * field is on its left; a house's `north` gable is the one the wall arrives
 * at and `south` the one it leaves by, whatever the compass says.
 *
 * Ground: y = 0 is the lowest map terrain under the footprint (15.79 m a.s.l.).
 * Wall tops, doors and steps follow the terrain at each vertex, baked from
 * tools/terrain.ts; everything runs plain down to 0 and the map sets the
 * model 0.3 m down (SINK).
 *
 * Sources:
 * - OpenStreetMap (ODbL): walls way/39810152 270805918 471118455 463732843
 *   463732844 39810445; houses way/270805912 463732842 463732841. On the west
 *   side the official data put the wall 1 to 3 m further east, at the top of
 *   the bank; it stays on OSM so that it meets the gates and the map's
 *   streets, except for its last 15 m, which are moved up to 2 m west, to
 *   where the DOM1 and the Treptower Tor's low range have it.
 * - © GeoBasis-DE/M-V: DOM1 surface model, DGM bare earth and the 20 cm
 *   orthophoto (https://www.geodaten-mv.de/dienste/), read in December 2026.
 * - Photos from Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "19 Neubrandenburg 034.jpg" and "19 Neubrandenburg 035.jpg", Tilman2007,
 *   CC BY-SA 3.0 (270805912, by its sign "Wiekhaus 28"; beyond it the brick
 *   wall head at the street opening and the south gable of 463732842);
 *   "NB-Stadtmauer-und-Wiekhaus-02-06-2008-022.JPG" and "Neubrandenburg,
 *   Wiekhaus 2022-09-09.jpg", Botaurus-stellaris, public domain (the
 *   half-round Wieke from the field); "Neubrandenburg - Friedländer Tor -
 *   20200808184628.jpg", QCA7, CC BY-SA 4.0 (mislabelled: the gateway beside
 *   the Stargarder Tor), and "19 Neubrandenburg 027.jpg", Tilman2007, CC BY-SA
 *   3.0 (the gateway beside the Treptower Tor).
 *
 * Measured: the plan (OSM); ridge heights and directions and the half-round
 * Wieke's size (DOM1, orthophoto); wall height, fitted by eye to the DOM1,
 * whose 1 m cells read a thin wall low, and to the photos: about 4 m over the
 * lane on the south side, 5 to 6 m on the west side. 463732842 and 463732841
 * stand where the orthophoto and the DOM1 show their roofs, 6 m north and 1 m
 * south of the middle of their OSM outlines, and 463732842 is shorter (7.4 m,
 * not 10.6).
 * Estimated from photos: jetties, storeys, eaves, timber patterns, windows,
 * doors, the pier beside 270805912, the brick gable of 463732842, the
 * stepped wall head, the slots of the half-round Wieke.
 * Scaled from photos by the gates' widths: the pedestrian gateways beside the
 * Stargarder Tor (1.95 m wide, 3.1 m high, open) and the Treptower Tor (1.95 m
 * wide, 3.5 m high, closed by boards to 2.2 m as in the photo; the gate's low
 * range stands right behind it).
 * Typical, not photographed: all of 463732841; the field sides and north
 * gables of the other two, and the lane side of 463732842. The lane side of
 * the half-round Wieke is open by its plan (DOM1, orthophoto) and plain. The
 * square Wieke at x 0 to 6 is drawn from the orthophoto and the DOM1 alone.
 *
 * Two streets pass through real openings in the wall: at the south-west
 * corner (y -217 to -194) and at y -104 to -99.
 *
 * Detail model: the stones are irregular, five- and six-sided, about 1.2 by
 * 0.86 m, larger than in the eastern section because this wall is longer and
 * the file has to stay under 1.45 MB. The low model leaves out the
 * half-round Wieke's slots. Left out: lamps, gutters, signs, ivy.
 */
import type { V3 } from './mesh'
import { level, portal, save, type Face, type House, type Kit, type Node, type Section, type XY } from './neubrandenburg-stadtmauer-ost'

/** The pedestrian gateways beside the Stargarder Tor and the Treptower Tor. */
const STARGARDER: [Node, Node] = [[47.75, -310.439, 17.55, 4.3, 0.6, 17.55, 17.58], [45.8, -310.249, 17.53, 4.3, 0.6, 17.53, 17.55]]
const TREPTOWER: [Node, Node] = [[-358.55, -8.3, 17.13, 5.5, 0.6, 17.13, 17.1], [-358.625, -6.35, 17.13, 5.5, 0.6, 17.13, 17.13]]
/** [x, y, terrain at the lane foot, height over it, half thickness, terrain at the inner and the outer foot] */
const RUNS: Node[][] = [
  [ // from the Stargarder Tor
    [49.4, -310.6, 17.56, 4.3, 0.6, 17.56, 17.6], STARGARDER[0],
  ],
  [ // to the square Wieke
  STARGARDER[1], [41.2, -309.8, 17.5, 4.2, 0.6, 17.5, 17.48], [18, -309.5, 17.56, 4.12, 0.6, 17.56, 17.35],
  [6.2, -308.6, 17.63, 4.42, 0.6, 17.63, 17.64],
  ],
  [ // the square Wieke
  [6.3, -308.2, 17.68, 6.04, 0.5, 17.8, 17.63], [6.1, -311.6, 17.57, 6.15, 0.5, 17.75, 17.18], [-0.1, -311.2, 17.24, 6.48, 0.5, 17.75, 17.12], [0.1, -307.8, 17.67, 6.05, 0.5, 17.8, 17.5],
  ],
  [ // to the half-round Wieke
  [0, -308.2, 17.69, 4.42, 0.6, 17.69, 17.5], [-26, -306.8, 17.57, 4.22, 0.6, 17.57, 17.24], [-52.9, -305.3, 17.72, 4.03, 0.6, 17.72, 17.66],
  [-69.6, -303.3, 17.69, 4.06, 0.6, 17.69, 17.24], [-93, -297.7, 17.69, 4.06, 0.6, 17.69, 17.52], [-116.5, -292.1, 17.54, 4.13, 0.6, 17.54, 17.14],
  [-140, -286.5, 17.42, 4.25, 0.6, 17.42, 16.89], [-163.5, -280.9, 17.34, 4.26, 0.6, 17.34, 16.79], [-186.2, -275.3, 17.09, 4.45, 0.6, 17.09, 16.53],
  [-209, -269.7, 17.24, 4.28, 0.6, 17.24, 16.7], [-231.6, -264.1, 17.23, 4.04, 0.6, 17.23, 16.93], [-254.3, -258.5, 17.17, 4.11, 0.6, 17.17, 16.76],
  [-277, -252.8, 16.98, 4.37, 0.6, 16.98, 16.54], [-284.4, -251.0, 17.03, 4.37, 0.6, 17.03, 16.59],
  ],
  [ // to the street in the south-west corner
  [-291.6, -249.2, 17.18, 4.21, 0.6, 17.18, 16.89], [-299.8, -247.2, 16.79, 4.54, 0.6, 16.79, 16.32], [-313, -242.4, 16.74, 4.44, 0.6, 16.74, 16.27],
  [-326, -237.5, 16.86, 4.36, 0.6, 16.86, 16.65], [-335.4, -230.1, 16.88, 4.12, 0.6, 16.88, 16.62], [-344.8, -222.6, 16.59, 4.09, 0.6, 16.59, 16.27],
  [-348.5, -217.5, 16.73, 3.78, 0.6, 16.73, 16.75],
  ],
  [ // the west side, to the street at y -102
  [-354.8, -193.8, 16.65, 4.94, 0.6, 16.65, 16.63], [-355.2, -192, 16.63, 5.09, 0.6, 16.63, 16.63], [-358.7, -176, 16.33, 5.95, 0.6, 16.33, 15.96],
  [-362.2, -159.7, 15.9, 6.67, 0.6, 15.9, 15.56], [-362.5, -149, 15.97, 6.77, 0.6, 15.97, 15.62], [-362.7, -138.6, 16.52, 6.27, 0.6, 16.52, 16.04],
  [-362.7, -133.2, 16.58, 6.1, 0.6, 16.58, 16.16], [-363, -118, 16.46, 5.99, 0.6, 16.46, 16.08], [-363.3, -104.4, 16.66, 5.47, 0.6, 16.66, 16.75],
  ],
  [ // to the Treptower Tor
  [-363.2, -98.9, 16.72, 5.22, 0.6, 16.72, 16.75], [-362.8, -89, 16.28, 5.57, 0.6, 16.28, 16.07], [-362.5, -79.8, 16.37, 5.47, 0.6, 16.37, 16.11],
  [-362.1, -69.2, 16.37, 5.56, 0.6, 16.37, 15.92], [-361.6, -51.8, 16.47, 5.84, 0.6, 16.47, 15.98], [-360.5, -42, 16.8, 5.68, 0.6, 16.8, 16.26],
  [-359.5, -32.3, 16.93, 5.69, 0.6, 16.93, 16.7], [-358.8, -26, 17.0, 5.82, 0.6, 17.0, 16.7],
  [-358.1, -17.6, 17.12, 5.73, 0.6, 17.12, 16.81], [-358.4, -12.2, 17.12, 5.46, 0.6, 17.12, 16.76],
  TREPTOWER[0],
  ],
  [ // the last jamb, into the Treptower Tor's south side
  TREPTOWER[1], [-358.644, -5.85, 17.13, 5.5, 0.6, 17.13, 17.13],
  ],
]

const HOUSES: House[] = [
  { // "19 Neubrandenburg 034.jpg" and "035.jpg", "Wiekhaus 28"
    way: 270805912, c: [-362.7, -135.4], dir: [0, 1], ground: 16.7, L: 6.4, vi: -1.7, vo: 4.0, fall: 0.8,
    jetty: 2.8, base: 4.2, eave: 7.0, ridge: 10.1, rails: [3.75, 4.95, 8.3],
    lane: { posts: [-3.2, -2.1, -1.0, 0.1, 1.1, 2.15, 3.2], windows: [[-1.55, 3.85, 0.6, 0.85], [-1.55, 5.5, 0.6, 0.85], [1.65, 5.5, 0.6, 0.85]] },
    field: { posts: [-3.2, -1.9, -0.65, 0.65, 1.9, 3.2], braces: [[2.95, 4.4, 2.15, 6.7], [-2.95, 4.4, -2.15, 6.7]], windows: [[0, 5.3, 0.95, 0.95, 2]] },
    north: { posts: [-1.7, -0.55, 1.2, 2.6, 4.0], braces: [[-0.5, 7.1, 0.1, 8.3]], windows: [[-1.08, 3.9, 0.45, 0.85], [-1.08, 5.58, 0.45, 0.78], [0.75, 7.25, 0.5, 0.75]] },
    south: { posts: [-1.7, -0.55, 1.2, 2.6, 4.0], windows: [[-1.08, 5.58, 0.45, 0.78]] },
    shop: { u0: -2.5, u1: 2.5, door: 0.95, windows: [[-0.6, 1.35, 0.6, 0.95]] },
    piers: [{ side: 'north', len: 0.5, h: 6.7, brick: 1.4, slim: true }],
  },
  { // "19 Neubrandenburg 035.jpg", the house in the distance
    way: 463732842, c: [-362.1, -68.4], dir: [0.4, 10.6], ground: 16.5, L: 7.4, vi: -1.7, vo: 3.7, fall: 0.6,
    jetty: 2.7, base: 3.6, eave: 5.3, ridge: 8.9, rails: [3.55, 6.6, 7.7],
    lane: { posts: [-3.7, -2.5, -1.2, 0, 1.2, 2.5, 3.7], braces: [[3.4, 2.9, 2.7, 5.0]], windows: [[0.6, 3.8, 0.75, 0.95]] },
    field: { posts: [-3.7, -2.2, -0.75, 0.75, 2.2, 3.7], braces: [[3.4, 3.8, 2.5, 5.0], [-3.4, 3.8, -2.5, 5.0]], windows: [[0, 4.0, 1.0, 0.8, 2]] },
    north: { posts: [-1.7, -0.58], windows: [[-1.12, 3.85, 0.45, 0.75]] },
    south: { posts: [-1.7, -0.3, 1.0, 2.3, 3.7], windows: [[0.35, 5.7, 0.7, 0.75]] },
    shop: { u0: -2.4, u1: 2.4, door: -0.3, windows: [[1.4, 1.3, 0.6, 0.85]] },
    mason: { side: 'north', from: -0.28 },
  },
  { // no photo: the plain typical house
    way: 463732841, c: [-359.35, -30.3], dir: [0.7, 6.3], ground: 16.95, L: 7.2, vi: -1.4, vo: 3.0, fall: 0.4,
    jetty: 2.6, base: 3.5, eave: 5.5, ridge: 8.9, rails: [3.75, 6.6, 7.7],
    lane: { posts: [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6], braces: [[-3.35, 2.8, -2.6, 5.2], [3.35, 2.8, 2.6, 5.2]], windows: [[0.6, 4.0, 0.7, 0.95]] },
    field: { posts: [-3.6, -2.15, -0.7, 0.7, 2.15, 3.6], braces: [[3.3, 3.7, 2.45, 5.2], [-3.3, 3.7, -2.45, 5.2]], windows: [[0, 4.1, 0.95, 0.85, 2]] },
    north: { posts: [-1.4, -0.1, 0.95, 2.0, 3.0], windows: [[0.45, 5.65, 0.65, 0.75]] },
    south: { posts: [-1.4, -0.1, 0.95, 2.0, 3.0], windows: [[0.45, 5.65, 0.65, 0.75]] },
    shop: { u0: -2.4, u1: 2.4, door: -0.3, windows: [[1.4, 1.3, 0.6, 0.85]] },
  },
]

/** The half-round Wieke: a thick brick horseshoe on a fieldstone foot, open to the lane, with slots. */
const WIEKE = { c: [-288, -250.1] as XY, dir: [-22.8, 5.6] as XY, R: 3.85, r: 2.15, v: 1.25, ground: 17.15, out: 16.0, top: 9.0, foot: 1.0 }
function wieke(k: Kit, s: Section) {
  const w = WIEKE, D = Math.hypot(...w.dir), e: XY = [w.dir[0] / D, w.dir[1] / D], n: XY = [-e[1], e[0]]
  const C: XY = [w.c[0] - s.origin[0] + n[0] * w.v, w.c[1] - s.origin[1] + n[1] * w.v], g = level(s, w.ground), top = g + w.top, foot = level(s, w.out) + w.foot
  const N = k.detail ? 18 : 8, BACK = -0.75 - w.v
  /** The plan at radius r: a leg, half a circle, a leg; u along the wall, v outwards from the circle's middle. */
  const plan = (r: number): XY[] => [[-r, BACK], ...Array.from({ length: N + 1 }, (_: unknown, i: number): XY => [-r * Math.cos((Math.PI * i) / N), r * Math.sin((Math.PI * i) / N)]), [r, BACK]]
  const at = ([u, v]: XY, z: number): V3 => [C[0] + e[0] * u + n[0] * v, C[1] + e[1] * u + n[1] * v, z]
  const O = plan(w.R), I = plan(w.r), F = plan(w.R + 0.12)
  // Slots: facet, foot and head over the outside ground.
  const slots: [number, number, number][] = k.detail ? [[3, 3.4, 5.8], [8, 3.4, 5.8], [14, 3.4, 5.8], [9, 7.4, 8.5]] : []
  for (let i = 0; i + 1 < O.length; i++) {
    const [a, b] = [O[i], O[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), q: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m: XY = [-q[1], q[0]]
    const N3: V3 = [e[0] * m[0] + n[0] * m[1], e[1] * m[0] + n[1] * m[1], 0], S3: V3 = [e[0] * q[0] + n[0] * q[1], e[1] * q[0] + n[1] * q[1], 0]
    const f: Face = { at: (x: number, z: number, d: number) => at([a[0] + q[0] * x + m[0] * d, a[1] + q[1] * x + m[1] * d], z), s: S3, n: N3 }
    const flat = (x0: number, x1: number, z0: number, z1: number, d: number, mat: 'brick' | 'timber' = 'brick') => k.quad(mat, f.at(x0, z0, d), f.at(x1, z0, d), f.at(x1, z1, d), f.at(x0, z1, d), N3)
    let z = foot
    for (const [, lo, hi] of slots.filter((t: [number, number, number]) => t[0] + 1 === i).sort((p: number[], r: number[]) => p[1] - r[1])) {
      const z0 = foot - w.foot + lo, z1 = foot - w.foot + hi, x0 = L / 2 - 0.1, x1 = L / 2 + 0.1
      flat(0, L, z, z0, 0); flat(0, x0, z0, z1, 0); flat(x1, L, z0, z1, 0); flat(x0, x1, z0, z1, -0.4, 'timber')
      for (const [x, g2] of [[x0, 1], [x1, -1]]) k.quad('brick', f.at(x, z0, 0), f.at(x, z0, -0.4), f.at(x, z1, -0.4), f.at(x, z1, 0), [S3[0] * g2, S3[1] * g2, 0])
      k.quad('brick', f.at(x0, z0, 0), f.at(x1, z0, 0), f.at(x1, z0, -0.4), f.at(x0, z0, -0.4), [0, 0, 1])
      k.quad('brick', f.at(x0, z1, 0), f.at(x1, z1, 0), f.at(x1, z1, -0.4), f.at(x0, z1, -0.4), [0, 0, -1])
      z = z1
    }
    flat(0, L, z, top, 0)
    k.quad('brick', at(I[i], 0), at(I[i + 1], 0), at(I[i + 1], top), at(I[i], top), [-N3[0], -N3[1], 0])
    k.quad('brick', at(O[i], top), at(O[i + 1], top), at(I[i + 1], top), at(I[i], top), [0, 0, 1])
    k.quad('stone', at(F[i], 0), at(F[i + 1], 0), at(F[i + 1], foot), at(F[i], foot), N3)
    k.quad('stone', at(F[i], foot), at(F[i + 1], foot), at(O[i + 1], foot), at(O[i], foot), [0, 0, 1])
  }
  for (const j of [0, O.length - 1]) k.quad('brick', at(F[j], 0), at(I[j], 0), at(I[j], top), at(O[j], top), [-n[0], -n[1], 0])
}

/** The brick head of the wall at the street opening, stepped once and coped. */
function head(k: Kit, s: Section) {
  const o: XY = [-363.2 - s.origin[0], -98.9 - s.origin[1]], e: XY = [0.033, 0.9995], n: XY = [-0.9995, 0.033], g = level(s, 16.72)
  const at = (u: number, v: number, z: number): V3 => [o[0] + e[0] * u + n[0] * v, o[1] + e[1] * u + n[1] * v, z]
  const E: V3 = [e[0], e[1], 0], V: V3 = [n[0], n[1], 0], neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]
  const box = (u0: number, u1: number, v: number, z0: number, z1: number) => {
    for (const m of [-1, 1]) k.quad('brick', at(u0, m * v, z0), at(u1, m * v, z0), at(u1, m * v, z1), at(u0, m * v, z1), m > 0 ? V : neg(V))
    k.quad('brick', at(u0, -v, z0), at(u0, v, z0), at(u0, v, z1), at(u0, -v, z1), neg(E))
    k.quad('brick', at(u1, -v, z0), at(u1, v, z0), at(u1, v, z1), at(u1, -v, z1), E)
    k.quad('brick', at(u0, -v, z1), at(u1, -v, z1), at(u1, v, z1), at(u0, v, z1), [0, 0, 1])
  }
  box(-0.35, 1.15, 0.98, 0, g + 3.7)
  box(-0.15, 1.0, 0.84, g + 3.6, g + 5.75)
  for (const m of [-1, 1]) {
    k.quad('brick', at(-0.22, m * 0.92, g + 5.75), at(1.07, m * 0.92, g + 5.75), at(1.07, 0, g + 6.2), at(-0.22, 0, g + 6.2), [V[0] * m, V[1] * m, 1.5])
  }
  k.quad('brick', at(-0.22, -0.92, g + 5.75), at(1.07, -0.92, g + 5.75), at(1.07, 0.92, g + 5.75), at(-0.22, 0.92, g + 5.75), [0, 0, -1])
  k.tri('brick', at(-0.22, -0.92, g + 5.75), at(-0.22, 0.92, g + 5.75), at(-0.22, 0, g + 6.2), neg(E))
  k.tri('brick', at(1.07, -0.92, g + 5.75), at(1.07, 0.92, g + 5.75), at(1.07, 0, g + 6.2), E)
}

export const SECTION: Section = { origin: [-158.5, -161], datum: 15.79, runs: RUNS, houses: HOUSES, band: 0.6, stone: [1.2, 0.86, 5], extras: (k: Kit, s: Section) => { wieke(k, s); head(k, s); portal(k, s, ...STARGARDER, 2.0, 3.1); portal(k, s, ...TREPTOWER, 2.3, 3.5, 2.2) } }

if (import.meta.main) await save('neubrandenburg-stadtmauer-suedwest', 'Stadtmauer, Stargarder Tor to Treptower Tor', SECTION)
