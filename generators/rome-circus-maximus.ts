/**
 * Circus Maximus (Circo Massimo), Rome: what stands at its curved
 * south-east end. Procedural, CC0-1.0, no textures. The track and the
 * grass are the map's.
 *   bun generators/rome-circus-maximus.ts
 *
 * Map frame: x east, y north, z up, metres (bearing 0). Origin: the
 * centroid of the excavated remains relation/10785077 at 12.4885953,
 * 41.8847643. y = 0 is the lowest ground the map draws under the model.
 *
 * Modelled: the excavated remains of the curved end (OSM relation/10785077):
 * the outer curved wall of the cavea's substructures with the comb of radial
 * walls on its outer side, in brick, broken to two levels; the lower
 * southern stretch of the same ring (OSM way/818515551, building=yes: the
 * low excavated cavea remains in photo 2's foreground) in brick, 2.2 m; the medieval Torre della Moletta (OSM way/202944669): the brick
 * shaft, the band of little corbelled arches, the rendered top storey with
 * its slit windows, the low hipped tile roof, the arched door.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: relation/10785077 (building=yes, the
 *   excavated hemicycle), way/818515551 (building=yes, the southern
 *   stretch), way/202944669 (building=yes, "Torre della Moletta", 4.9 m
 *   square).
 * - Published (Wikipedia it "Circo Massimo", "Torre della Moletta"): the
 *   curved end excavated and opened in 2016, the arcaded substructures of
 *   the cavea; the 12th-century Frangipane tower.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Krzysztof Golik, "Torre della Moletta in Rome.jpg", CC BY-SA 4.0 (the
 *     tower and the arcaded walls behind it, from the circus);
 *     https://commons.wikimedia.org/wiki/File:Torre_della_Moletta_in_Rome.jpg
 *   2 Rabax63, "CircusMaximusTower.jpg", CC BY-SA 4.0 (the tower square on:
 *     its stages, door, corbels and roof; the excavation's walls);
 *     https://commons.wikimedia.org/wiki/File:CircusMaximusTower.jpg
 * - Terrain: Mapterhorn z13, flat here within 1 m. It does not show the
 *   excavation, whose floor lies a few metres below the street; the walls
 *   are drawn at their height above that floor and stand that much above
 *   the drawn ground. Elevation 0.
 *
 * Numbers
 * - From OSM: every plan.
 * - Measured on photo 2 in the tower's OSM width (4.9 m): the corbel band at
 *   7.4-8.0 m, the top storey to 10.1, the roof to 11.1; the door 1.3 m.
 * - Measured on photo 1 (against the tower): the curved wall 4.8-5.6 m high,
 *   about half the tower.
 * - Estimated: the southern stretch's height (2.2 m), the broken levels.
 * - The tower's height: OSM's 4.9 m width and photo 2's height/width (2.2)
 *   give 11.1 m to the ridge, about twice the excavated walls (as photo 1
 *   shows); no published height was found. The corbel band (7.4-8.1 m)
 *   projects 0.5 m and the roof 0.85 m so they read (review).
 *
 * Night: the tower and the walls are floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, save, type XY } from './dc-wwii-memorial'

const brick = new Part()
const render = new Part()
const tile = new Part()
const dark = new Part()

const REMAINS: XY[] = [[-12.3, -18.6], [-2.8, -28.6], [-0.7, -25.1], [0.1, -25.6], [0.8, -24.7], [-0.1, -23.9], [1.4, -20.4], [4.5, -22.1], [5.0, -21.3], [1.7, -19.3], [2.8, -16.2], [6.6, -17.3], [5.7, -20.2], [9.5, -21.4], [10.1, -19.8], [11.3, -20.3], [11.7, -19.0], [14.3, -19.8], [14.7, -18.7], [15.3, -18.9], [16.2, -15.7], [16.5, -12.1], [5.1, -10.5], [5.8, -6.7], [9.9, -6.7], [9.9, -5.7], [6.0, -5.6], [5.3, -4.7], [5.4, -1.9], [11.1, -1.8], [11.1, -0.4], [5.5, -0.5], [5.5, 1.0], [10.6, 1.2], [10.6, 3.3], [12.1, 3.5], [12.1, 4.7], [5.3, 4.0], [5.0, 7.9], [10.4, 8.6], [10.3, 9.8], [4.9, 8.8], [4.4, 12.6], [10.0, 13.7], [9.8, 14.8], [4.2, 13.6], [3.2, 17.1], [5.4, 17.8], [5.0, 18.7], [3.0, 18.1], [1.7, 21.9], [3.7, 22.5], [3.3, 23.3], [1.4, 22.6], [-0.2, 26.3], [0.4, 26.6], [-0.0, 27.7], [-0.6, 27.4], [-2.5, 31.6], [-5.3, 29.8], [-7.6, 33.1], [-12.4, 29.5], [-12.0, 28.3], [-9.5, 29.6], [-6.5, 29.8], [-4.9, 26.8], [-8.8, 25.0], [-9.5, 24.0], [-10.5, 24.3], [-12.1, 23.3], [-8.9, 15.2], [-7.5, 15.7], [-6.8, 13.9], [-7.8, 13.3], [-5.8, 9.6], [-5.2, 5.8], [-5.3, -5.0], [-6.7, -11.3], [-9.4, -18.7], [-11.9, -17.8]]
const SOUTH: XY[] = [[20.7, -17.0], [19.9, -16.3], [12.1, -26.6], [7.5, -23.2], [-9.8, -49.6], [-7.3, -52.4], [-18.7, -65.0], [-16.9, -66.8], [-14.0, -65.2], [-4.4, -56.9], [2.7, -49.1], [9.3, -40.4], [15.6, -29.7]]
const TOWER: XY[] = [[-28.0, -11.3], [-24.8, -7.6], [-20.7, -11.1], [-24.0, -14.8]]

// The curved wall with its radial walls, and a higher broken stretch along
// the middle of the curve (the arcade's piers, photo 1).
extrude(brick, REMAINS, 0, 4.8, undefined, { caps: [false, true] })
prism(brick, [[-5.3, -5.0], [-5.2, 5.8], [-2.0, 5.8], [-1.8, -5.0]], 4.8, 5.6, 0)
prism(brick, [[-8.6, 13.0], [-5.8, 9.6], [-2.6, 10.4], [-5.4, 14.0]], 4.8, 5.5, 0)
prism(brick, [[-6.6, -11.3], [-5.3, -5.0], [-2.0, -5.0], [-3.2, -11.3]], 4.8, 5.4, 0)
extrude(brick, SOUTH, 0, 2.2, undefined, { caps: [false, true] })
// The great blind arches on the wall's inner (west) face toward the track
// (photo 1), as dark panels set in.
for (const [ax, ay, bx, by, f] of [[-6.7, -11.3, -5.3, -5.0, 0.5], [-5.3, -5.0, -5.2, 5.8, 0.22], [-5.3, -5.0, -5.2, 5.8, 0.72], [-5.8, 9.6, -7.8, 13.3, 0.5]] as number[][]) {
  const L = Math.hypot(bx - ax, by - ay), tx = (bx - ax) / L, ty = (by - ay) / L
  let nx = ty, ny = -tx
  if (nx > 0) { nx = -nx; ny = -ny }
  const cx = ax + (bx - ax) * f + nx * 0.05, cy = ay + (by - ay) * f + ny * 0.05, w = Math.min(1.5, L * 0.3)
  const pts: [number, number][] = [[-w, 0.3], [w, 0.3]]
  for (let k = 0; k <= 6; k++) pts.push([w * Math.cos((Math.PI * k) / 6), 3.4 + w * Math.sin((Math.PI * k) / 6)])
  const P = ([u, z]: [number, number]): V3 => [cx + tx * u, cy + ty * u, z]
  for (let k = 1; k < pts.length - 1; k++) {
    const A = P(pts[0]), B = P(pts[k]), Cc = P(pts[k + 1])
    const hx = (B[1] - A[1]) * (Cc[2] - A[2]) - (B[2] - A[2]) * (Cc[1] - A[1]), hy = (B[2] - A[2]) * (Cc[0] - A[0]) - (B[0] - A[0]) * (Cc[2] - A[2])
    if (hx * nx + hy * ny >= 0) dark.tri(A, B, Cc); else dark.tri(A, Cc, B)
  }
}

// The Torre della Moletta.
{
  const cx = TOWER.reduce((s, p) => s + p[0], 0) / 4, cy = TOWER.reduce((s, p) => s + p[1], 0) / 4
  const grow = (d: number): XY[] => TOWER.map(([x, y]) => {
    const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy)
    return [x + (dx / l) * d * Math.SQRT2, y + (dy / l) * d * Math.SQRT2] as XY
  })
  prism(brick, TOWER, 0, 7.4, 0)
  prism(render, grow(0.5), 7.4, 8.1, 0)
  prism(render, grow(0.1), 8.0, 10.1, 0)
  // The hipped roof, overhanging.
  const eave = grow(0.85).map(([x, y]) => [x, y, 10.0] as V3), apex: V3 = [cx, cy, 11.1]
  for (let i = 0; i < 4; i++) {
    const a = eave[i], b = eave[(i + 1) % 4]
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [apex[0] - a[0], apex[1] - a[1], apex[2] - a[2]]
    const n = e1[1] * e2[2] - e1[2] * e2[1] // z of the normal... wind upward
    if (e1[0] * e2[1] - e1[1] * e2[0] > 0) tile.tri(a, b, apex)
    else tile.tri(b, a, apex)
    void n
  }
  // The door on the south-east face and the slit windows of the top storey.
  const face = (i: number, u0: number, u1: number, z0: number, z1: number, out = 0.04) => {
    const [ax, ay] = TOWER[i], [bx, by] = TOWER[(i + 1) % 4]
    const L = Math.hypot(bx - ax, by - ay), tx = (bx - ax) / L, ty = (by - ay) / L
    const mx = (ax + bx) / 2 - cx, my = (ay + by) / 2 - cy, ml = Math.hypot(mx, my), nx = mx / ml, ny = my / ml
    const p = (u: number, z: number): V3 => [ax + tx * u + nx * out, ay + ty * u + ny * out, z]
    const A = p(u0, z0), B = p(u1, z0), Cc = p(u1, z1), D = p(u0, z1)
    // Counter-clockwise seen from outside: (B - A) x (D - A) must point along n.
    const cz = (B[0] - A[0]) * 0 // horizontal edge; test with the cross product's horizontal part
    const hx = (B[1] - A[1]) * (D[2] - A[2]), hy = -(B[0] - A[0]) * (D[2] - A[2])
    if (hx * nx + hy * ny >= 0) { dark.tri(A, B, Cc); dark.tri(A, Cc, D) } else { dark.tri(A, Cc, B); dark.tri(A, D, Cc) }
    void cz
  }
  face(3, 1.8, 3.1, 0, 2.2)
  for (let i = 0; i < 4; i++) for (const u of [1.3, 3.4]) face(i, u - 0.3, u + 0.3, 8.4, 9.8, 0.14)
}

const up = (n: V3) => (n[2] > 0.7 ? 0.45 : 1)
const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
console.log({ brick: brick.triangles, render: render.triangles, tile: tile.triangles, dark: dark.triangles })
await save('rome-circus-maximus', 'Circus Maximus', [
  // Colours from photos 1 and 2, pulled to the palette's lightness.
  { part: brick, material: { ...finish('circus-brick', 0xc89c7e), floodlight: lit(0.9) } },
  { part: render, material: { ...finish('moletta-render', 0xd9b590), floodlight: lit(1) } },
  { part: tile, material: PALETTE.terracotta },
  { part: dark, material: finish('moletta-dark', 0x6a5547) },
], { bearing: 0, osm: 'relation/10785077' })
