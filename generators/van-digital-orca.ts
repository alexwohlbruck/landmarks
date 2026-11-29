/**
 * Digital Orca (Douglas Coupland, 2009), Jack Poole Plaza by the Vancouver
 * Convention Centre, Coal Harbour, Vancouver: procedural, CC0-1.0, no
 * textures.
 *   bun generators/van-digital-orca.ts
 *
 * A killer whale leaping straight up, built of black and white cubes as if
 * it were a pixelated image: tail stock set in a stepped black plinth, the
 * body arching back, the white chin and belly to the front, black back,
 * white eye patches and a white saddle low on the flanks, one pectoral fin
 * hanging out low on one side and the other held out high on the far side.
 * Drawn as voxels about twice the real cube size (0.34 m against roughly
 * 0.25 m), so it keeps the pixel look within budget and reads at 200 px.
 *
 * Frame: x right (the orca's own right side, south-east), y the way its back
 * faces (north-east), z up, metres, turned to bearing 45: the belly faces
 * south-west, toward the plaza. Anchor: OSM node/2322709550
 * (tourism=artwork, "Digital Orca", Q1224775), lng -123.116709,
 * lat 49.289817. Elevation 0. replaces is empty: no OSM building is under
 * it (the Convention Centre's nearest part is 18 m away).
 *
 * Evidence
 *  - Published: 8 m (25 ft) tall; powder-coated aluminium cubes on a steel
 *    frame; 2009 (Wikipedia, "Digital Orca").
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - pop: popejon2, "Digital Orca, Douglas Coupland (4630303745).jpg",
 *      CC BY 2.0: near profile from the south: the arch of the body, row
 *      by row, at 0.0165 m/px (7.6 m over 460 px), and the low fin.
 *      https://commons.wikimedia.org/wiki/File:Digital_Orca,_Douglas_Coupland_(4630303745).jpg
 *    - pj: Philip Jama, "Digital Orca Vancouver.jpg", CC BY-SA 3.0: the
 *      belly side from the south-west: widths, both fins, the plinth.
 *      https://commons.wikimedia.org/wiki/File:Digital_Orca_Vancouver.jpg
 *    - th: Tony Hisgett, "Digital Orca (8048421110).jpg", CC BY 2.0: the
 *      back from the north, Convention Centre behind: the eye patch and
 *      the white saddle low on the flank.
 *      https://commons.wikimedia.org/wiki/File:Digital_Orca_(8048421110).jpg
 *    - kl: Kenny Louie, "Digital Whale (5326691170).jpg", CC BY 2.0: at
 *      night, floodlit white.
 *      https://commons.wikimedia.org/wiki/File:Digital_Whale_(5326691170).jpg
 *
 * Numbers
 *  - Height: the photos' 7.6 m to the top of the head, against the
 *    published 8 m (25 ft, probably rounded); 7.8 m here (23 voxels).
 *  - Estimated from pop and pj: the body's depth and lateral width at each
 *    height (the table below), the fins' reach (1.4 m low, 1.6 m high).
 *  - Orientation from where the three photos were taken: pj (from the
 *    south-west) sees the belly, th (from the north) the back, pop (from
 *    the south) a near profile with the belly to the west.
 *
 * Doubts
 *  - The black-white boundary is simplified into a few rules (belly front,
 *    eye patch, saddle); the real one has grey cubes along it.
 *  - The fins' exact angles are estimates from three photos.
 *  - Night: floodlit all over (kl), via `_FLOODLIGHT`.
 */
import { Part, writeGlb, type MaterialSpec } from './mesh'
import { finish } from './palette'

export const BEARING = 45
export const ANCHOR = { lng: -123.116709, lat: 49.289817 }

const S = 0.34 // voxel size
const black = new Part(), white = new Part()

// Body profile (z, front y, back y, half-width x), from pop and pj.
const PROFILE: [number, number, number, number][] = [
  [0.68, -0.6, 0.6, 0.35],
  [1.8, -0.15, 1.3, 0.55],
  [3.0, 0.0, 1.8, 0.8],
  [4.0, -0.15, 1.8, 0.95],
  [5.1, -0.6, 1.6, 0.95],
  [6.1, -1.0, 1.15, 0.85],
  [7.1, -1.15, 0.5, 0.6],
  [7.7, -0.9, 0.0, 0.35],
]
function profile(z: number) {
  if (z <= PROFILE[0][0]) return PROFILE[0]
  for (let i = 0; i + 1 < PROFILE.length; i++) {
    const a = PROFILE[i], b = PROFILE[i + 1]
    if (z <= b[0]) {
      const t = (z - a[0]) / (b[0] - a[0])
      return a.map((v, k) => v + (b[k] - v) * t) as [number, number, number, number]
    }
  }
  return null
}

// The voxel grid: 1 black, 2 white.
const NX = 16, NY = 14, NZ = 23, X0 = -8, Y0 = -7 // index offsets: x = (i + X0 + 0.5) * S
const grid = new Uint8Array(NX * NY * NZ)
const idx = (i: number, j: number, k: number) => (k * NY + j) * NX + i
const get = (i: number, j: number, k: number) => (i < 0 || j < 0 || k < 0 || i >= NX || j >= NY || k >= NZ ? 0 : grid[idx(i, j, k)])
const cx = (i: number) => (i + X0 + 0.5) * S, cy = (j: number) => (j + Y0 + 0.5) * S, cz = (k: number) => (k + 0.5) * S
const setAt = (x: number, y: number, z: number, c: number) => {
  const i = Math.floor(x / S) - X0, j = Math.floor(y / S) - Y0, k = Math.floor(z / S)
  if (i >= 0 && j >= 0 && k >= 0 && i < NX && j < NY && k < NZ) grid[idx(i, j, k)] = c
}

for (let k = 0; k < NZ; k++) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
  const x = cx(i), y = cy(j), z = cz(k)
  // the stepped plinth: two black steps (pj, pop)
  if (k === 0 && Math.abs(x) < 1.0 && y > -1.6 && y < 0.7) { grid[idx(i, j, k)] = 1; continue }
  if (k === 1 && Math.abs(x) < 0.7 && y > -1.0 && y < 0.75) { grid[idx(i, j, k)] = 1; continue }
  const p = profile(z)
  if (!p || k < 2) continue
  const [, f, b, w] = p
  const yc = (f + b) / 2, d = (b - f) / 2
  if ((x / w) ** 2 + ((y - yc) / d) ** 2 > 1) continue
  const t = (y - f) / (b - f) // 0 at the belly, 1 at the back
  let c = 1
  if (t < 0.35 && Math.abs(x) < 0.7 * w && z > 0.9 && z < 7.4) c = 2 // belly and chin, black flanks either side (pj)
  if (z > 6.1 && z < 6.9 && Math.abs(x) > 0.45 * w && t < 0.75) c = 2 // eye patches
  if (z > 1.5 && z < 3.2 && Math.abs(x) > 0.4 * w && t < 0.7) c = 2 // the saddle low on the flanks
  grid[idx(i, j, k)] = c
}
// Fins: a slab two voxels deep along a line.
function fin(a: [number, number, number], b: [number, number, number], thick = 0.5) {
  for (let s = 0; s <= 1.0001; s += 0.05) {
    const p = a.map((v, k) => v + (b[k] - v) * s) as [number, number, number]
    setAt(p[0], p[1], p[2], 1)
    setAt(p[0], p[1], p[2] - thick, 1)
  }
}
fin([-0.7, -0.5, 5.4], [-1.6, -1.5, 4.7]) // the low fin, on the left, toward the belly and down
fin([-0.7, -0.2, 5.4], [-1.5, -1.1, 4.7])
fin([0.7, 0.3, 6.6], [2.2, 0.9, 6.75]) // the high fin, on the right, held out level
fin([0.7, 0.6, 6.6], [2.0, 1.2, 6.75])
setAt(0, 1.95, 4.5, 1) // the small dorsal fin (pop)
setAt(0, 1.95, 4.2, 1)

// Only the faces between a filled voxel and an empty one.
const DIRS: [number, number, number][] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
for (let k = 0; k < NZ; k++) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
  const c = get(i, j, k)
  if (!c) continue
  const p = c === 1 ? black : white
  const x0 = (i + X0) * S, y0 = (j + Y0) * S, z0 = k * S, x1 = x0 + S, y1 = y0 + S, z1 = z0 + S
  for (const [dx, dy, dz] of DIRS) {
    if (get(i + dx, j + dy, k + dz)) continue
    if (dz === -1 && k === 0) continue // on the ground
    if (dx === 1) p.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
    if (dx === -1) p.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
    if (dy === 1) p.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
    if (dy === -1) p.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
    if (dz === 1) p.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
    if (dz === -1) p.quad([x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0])
  }
}

const lit = () => 0.85
const parts = [
  { part: black, material: { ...finish('orca-black', 0x4a4f57, 0.6), floodlight: lit } as MaterialSpec },
  { part: white, material: { ...finish('orca-white', 0xf2f1ec, 0.6), floodlight: lit } as MaterialSpec },
].filter((x) => x.part.triangles > 0)

if (import.meta.main) {
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Digital Orca', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-digital-orca.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
