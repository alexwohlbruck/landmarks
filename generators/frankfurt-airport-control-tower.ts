/**
 * Frankfurt Airport: the DFS air traffic control tower (the new tower by
 * Hangar 5, west of Terminal 1, in service since the mid-2010s; the 1956
 * tower on Terminal 1 is now the backup) — procedural, CC0-1.0, no textures.
 *
 *   bun generators/frankfurt-airport-control-tower.ts
 *
 * Map frame: x east, y north, metres (bearing 0). Anchor = centroid of the
 * OSM base outline way/129836215 (8.5579405, 50.045556). y = 0 is the
 * apron.
 *
 * Identity (photos): a slim grey concrete shaft with a tall blue DFS band
 * up its east face and an open zigzag steel stair up its south side; at the
 * top a big white box cantilevered north off the shaft on a diagonal
 * strut; on it a glazed lower cab, then the round upper cab with dark
 * glass under a flat white roof and antennas.
 *
 * Evidence
 * - OSM: way/129836215 (building "Kontrollturm (340)", the long base
 *   block), way/643536706 (building:part, man_made=tower, note "neuer
 *   Tower, Höhe geschätzt", height 70, a 15 m circle: the shaft with its
 *   stair). This is the tall tower; node/7180097018 is the 1956 tower,
 *   now the backup, and the RAMPCO apron towers are lower.
 * - Height: 70 m (OSM, marked estimated; photo proportions agree). No
 *   lidar or surface model (Hesse's are not on the evidence list).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Lufthansa_Technik_and_Frankfurt_Airport_DFS-tower.jpg and
 *     Frankfurt_Airport_DFS-tower_and_Lufthansa_Technik.jpg, Olga Ernst,
 *     CC BY-SA 4.0 (from the east across the apron: the box running north
 *     on its strut, the stair on the south side, the blue band);
 *   Frankfurt_Airport_Tower_(14573348454).jpg, Kiefer., CC BY-SA 2.0 (the
 *     head close: box, strut, both cabs);
 *   Frankfurt_Airport_Tower_02.jpg and Frankfurt_Airport_Tower.JPG, Ad
 *     Meskens, CC BY-SA 4.0 / 3.0 (the whole tower in profile).
 * - Proportions (scaled from Ernst's photo, 70 m overall): box 50-57 m,
 *   28 m long and about 14 m deep, 10 m south and 18 m north of the shaft's
 *   axis; lower cab 57-62.5 m, 16 m wide; round cab 62.5-68 m, 14.5 m
 *   across; roof and antennas to 70 m. Shaft 6.5 m square, stair frame
 *   4.5 m; the base block 7 m (photo, mostly hidden).
 * - Colours: very light concrete shaft, white box, cab platform and roofs
 *   (no cream), dark blue-grey cab glass, DFS blue band, grey steel stair.
 * Doubts: the box's depth (east-west) and the cabs' plan are read from
 *   profile photos only; the base block is barely seen; the 70 m is OSM's
 *   own estimate, not a published figure.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { clean, cap, walls, lathe, block, type XY } from './clt-terminal'

export const ANCHOR = { lng: 8.5579405, lat: 50.045556 }
export const BEARING = 0

const BASE: XY[] = [[-23.5, 36.5], [-3.9, -17.7], [5.6, -43.4], [23.5, -36.9], [-7.9, 49.2], [-19.0, 45.2]]
const C: XY = [8.5, -23.2] // the shaft's axis: the OSM tower part's centre

const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const at = (dx0: number, dy0: number, dx1: number, dy1: number) => rect(C[0] + dx0, C[1] + dy0, C[0] + dx1, C[1] + dy1)

export function build() {
  const conc = new Part(), white = new Part(), glass = new Part(), roof = new Part(), steel = new Part(), blue = new Part()
  // the base block
  block(conc, roof, BASE, 0, 7, 0.4)
  // the shaft
  block(conc, roof, at(-3.25, -3.25, 3.25, 3.25), 0, 50, 0.3)
  // the DFS band on the east face
  blue.quad([C[0] + 3.3, C[1] - 1.1, 9], [C[0] + 3.3, C[1] + 1.1, 9], [C[0] + 3.3, C[1] + 1.1, 47], [C[0] + 3.3, C[1] - 1.1, 47])
  // the open stair on the south side: posts, a zigzag of flights, landings
  const s0 = C[1] - 3.25, s1 = s0 - 4.5
  for (const [x, y] of [[-2.2, s1], [2.2, s1]] as XY[]) walls(steel, rect(C[0] + x - 0.25, y - 0.25 + 0.25, C[0] + x + 0.25, y + 0.25 + 0.25), 0, 50)
  for (let z = 7; z < 50; z += 3.5) {
    const up = Math.round(z / 3.5) % 2 === 0
    const xa = C[0] + (up ? -2.2 : 2.2), xb = C[0] + (up ? 2.2 : -2.2)
    const ya = s1 + 0.6, yb = s0 - 0.4
    // a flight: a slanted plank across the frame
    const P = (x: number, y: number, zz: number): V3 => [x, y, zz]
    steel.quad(P(xa, ya, z - 3.5), P(xb, ya, z), P(xb, yb, z), P(xa, yb, z - 3.5))
    steel.quad(P(xa, yb, z - 3.5), P(xb, yb, z), P(xb, ya, z), P(xa, ya, z - 3.5))
  }
  // the cantilevered box, north off the shaft, and its strut
  block(white, white, at(-7, -10, 7, 18), 50, 57, 0.4)
  const strut = (dx: number) => {
    const a: V3 = [C[0] + dx, C[1] + 3.25, 41], b: V3 = [C[0] + dx, C[1] + 13, 50]
    const w = 0.45
    const q = (o: number): V3[] => [[a[0] - w + o, a[1], a[2]], [a[0] + w + o, a[1], a[2]], [b[0] + w + o, b[1], b[2]], [b[0] - w + o, b[1], b[2]]]
    white.sweep([[a, [a[0] + w, a[1], a[2]], [a[0] + w, a[1] - 0.7, a[2] + 0.5], [a[0], a[1] - 0.7, a[2] + 0.5]], [b, [b[0] + w, b[1], b[2]], [b[0] + w, b[1] - 0.7, b[2] + 0.5], [b[0], b[1] - 0.7, b[2] + 0.5]]])
    void q
  }
  strut(-0.2)
  // the lower cab: glazed, slightly wider at the top (outward-leaning glass)
  const lc = at(-6.5, -4.5, 9.5, 9.5), lcTop = at(-7, -5, 10, 10)
  walls(glass, lc, 57, 62, lcTop)
  cap(white, lcTop, 62.5); walls(white, lcTop, 62, 62.5)
  // the round upper cab: dark glass leaning out, a white roof and rim
  const cx = C[0] + 1.5, cy = C[1] + 2.5
  lathe(glass, cx, cy, [[6.6, 62.5], [7.3, 67.2]], 16)
  lathe(white, cx, cy, [[7.3, 67.2], [7.7, 67.2], [7.7, 68], [0.01, 68]], 16)
  lathe(steel, cx, cy, [[1.6, 68], [1.6, 69], [0.01, 69]], 8)
  // antennas
  for (const [dx, dy, h] of [[-2.5, 1, 70], [2.8, -1.5, 69.6]] as [number, number, number][]) walls(steel, rect(cx + dx - 0.12, cy + dy - 0.12, cx + dx + 0.12, cy + dy + 0.12), 68, h)
  return [
    { part: conc, material: finish('fra-tower-concrete', 0xdedfdd) },
    { part: white, material: finish('fra-tower-white', 0xf3f4f4) },
    { part: glass, material: { name: 'window', color: 0x44566a, roughness: 0.35 } },
    { part: roof, material: finish('fra-tower-roof', 0xa9aeb2) },
    { part: steel, material: finish('fra-tower-steel', 0x9aa1a7, 0.6) },
    { part: blue, material: finish('neon-dfs-blue', 0x2f5fa8) },
  ]
}

if (import.meta.main) {
  const parts = build().filter((p) => p.part.triangles > 0)
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0)
  const glb = writeGlb('Frankfurt Airport control tower', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: BEARING, elevation: 0, height: 70 })
  console.log(`frankfurt-airport-control-tower.glb: ${tris} triangles, ${glb.length} bytes`)
  await Bun.write(new URL('../models/frankfurt-airport-control-tower.glb', import.meta.url).pathname, glb)
}
