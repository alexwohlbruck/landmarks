/**
 * Ministerio del Interior (MININT), Plaza de la Revolución, Havana —
 * procedural, CC0-1.0, no textures.
 *   bun generators/hav-minint.ts
 *
 * The 1953 slab (built as the Tribunal de Cuentas; MININT since the
 * 1960s) on the north side of the plaza: a nine-storey office slab behind
 * a deep concrete brise-soleil grid, and in front of its east part the
 * windowless stone tower that carries Enrique Ávila González's steel
 * portrait of Che Guevara (1993) with "Hasta la victoria siempre".
 *
 * Map frame: x east, y north, z up, metres; bearing 19°, the slab's axis.
 * Anchor at the area centroid of OSM way/23876196: -82.3862671,
 * 23.1256994. The model's -y face (facing 199°) is the front on the plaza.
 *
 * Evidence
 * - OSM (measured, turned by the bearing): way/23876196 (building=office,
 *   9 levels): slab x -35…34.2, y -6.8…10.4, its east part (x > 18) set
 *   back to y -1.6, and the tower block x 3.4…25.3 projecting to
 *   y -18…-20 (drawn square, front face y -18.6, 21.5 m wide). The
 *   buildings behind (way/403318782, way/403318781 with part
 *   way/23876197) are other MININT blocks and are not drawn.
 * - Published: the Che relief, Enrique Ávila González, 1993, steel,
 *   36 m high, 16 t, replacing painted cloth portraits (es.wikipedia "El
 *   Che Guevara en la cultura"); the script quotes Che's farewell letter.
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   - Cuba 2013-01-21 (8480534823).jpg, Guillaume Baviere, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Cuba_2013-01-21_(8480534823).jpg
 *     — the tower square-on from the plaza, near-orthographic; the relief
 *     was traced from it (below).
 *   - Cuba 2013-01-21 (8480534243).jpg, Guillaume Baviere, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Cuba_2013-01-21_(8480534243).jpg
 *     — the whole front: slab grid bays and storeys counted on it.
 *   - Ministry of the Interior of Cuba with flag.jpg, Martin Abegglen,
 *     CC BY-SA 2.0 https://commons.wikimedia.org/wiki/File:Ministry_of_the_Interior_of_Cuba_with_flag.jpg
 *   - Iconic image of Che Guevara at Revolution Square, Havana, Cuba
 *     (314096146).jpg, Paul Mannix, CC BY 2.0 (the tower's base and side)
 *     https://commons.wikimedia.org/wiki/File:Iconic_image_of_Che_Guevara_at_Revolution_Square,_Havana,_Cuba_(314096146).jpg
 *   - Plaza de la Revolución (La Havana, Cuba) 20250829 001.jpg, Germanramos2, CC BY-SA 4.0 (from the
 *     memorial; the tower's depth and the roof)
 *     https://commons.wikimedia.org/wiki/File:Plaza_de_la_Revoluci%C3%B3n_(La_Havana,_Cuba)_20250829_001.jpg
 *   - Relieve escultórico del Che Guevara en el edificio del Ministerio del
 *     Interior 01–08.jpg, Luis Alvaz, CC BY-SA 4.0 (close-ups: star, script)
 *
 * Numbers
 * - Tower: stone face 21.5 m (OSM) by 38.2 m (photo, its aspect 2160 ×
 *   3841 px, rectified) over a 3.5 m recessed ground floor (photo):
 *   top 41.7 m. Plain stone sides; the front is glazed and set back under
 *   the stone at ground level between stone piers (photo).
 * - Slab: 9 storeys of 3.6 m over a 4.4 m ground floor, roof 36.8, its
 *   parapet 37.4 (counted on the front photo, against the tower: 0.89 of
 *   its height). Grid: 10 bays of 3.85 m from the west end to the tower,
 *   each halved by a thinner mullion; per storey a floor band, a sun
 *   shelf two-thirds up, a tan spandrel under teal glazing; the seventh bay
 *   from the west is the blank tan stair core (photo). The back repeats
 *   the grid (estimated: seen only from the memorial). Plain end walls.
 *   Three roof penthouses (photo, positions measured; depths estimated).
 * - Relief: traced from the rectified photo (rods darker than 55/255,
 *   thinned to centre-lines, simplified to 7.5 cm), scaled to the 21.5 m
 *   face. It measures 33.6 m from the beret to the foot of the frame
 *   (published 36 m, which may count to the ground). Rods 0.35 m deep, 0.45 m off the wall (their
 *   shadows, photo). Where the utility pole hides the bottom bar it is
 *   drawn straight between its ends; the bars hidden by trees are run
 *   down to the soffit, as the photos show them entering the trees. The
 *   right-hand bar runs only from the jaw to the collar, with a stub
 *   under the bottom bar (Luis Alvaz 05, no pole in front). The bronze
 *   star on the beret is a 1.3 m plate. "Hasta la / victoria / siempre"
 *   is hand-traced as Pen centre-lines from Luis Alvaz's photo 05,
 *   warped into the same wall frame on four frame-bar crossings.
 *   Rods 0.42 m (face) and 0.3 m (frame, script), a little bolder than
 *   the real ones so they carry at map distance (STYLE.md).
 *
 * Rights: the portrait is Enrique Ávila González's artwork, itself after
 * Alberto Korda's 1960 photograph. Its geometry was traced and added at
 * the repository owner's explicit decision; see the pull request.
 *
 * Night: the tower face is floodlit so the rods read dark against it (the
 * relief is lit at rallies); slab windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { type Pt } from './lettering'
import { box, face, panel, proud, prism, relief, starPlate, quad, type XY } from './hav-plaza-kit'

const stone = new Part(), concrete = new Part(), glass = new Part(), tan = new Part(), roof = new Part(), steel = new Part()

// ---------------------------------------------------------------------------
// The slab.
const FRONT = -6.8, BACK = 10.4, WEST = -35, EAST = 34.2, EFRONT = -1.6, EX = 18.0
const GF = 4.4, ST = 3.6, NS = 9, ROOF = GF + NS * ST, PAR = ROOF + 0.6
const SLAB: XY[] = [[WEST, FRONT], [EX, FRONT], [EX, EFRONT], [EAST, EFRONT], [EAST, BACK], [WEST, BACK]]
prism(concrete, SLAB, 0, PAR, roof)

/** A brise-soleil face: `bays` bays from u0, the grid standing `D` proud. */
function grid(a: XY, b: XY, u0: number, bays: number, bw: number, blank: number[] = []) {
  const f = face(a, b), D = 0.85
  const u1 = u0 + bays * bw
  // Ground floor: dark glazing between the columns.
  for (let k = 0; k < bays; k++) panel(glass, f, u0 + k * bw + 0.4, u0 + (k + 1) * bw - 0.4, 0.3, GF - 0.5)
  for (let s = 0; s < NS; s++) {
    const z0 = GF + s * ST
    for (let k = 0; k < bays; k++) {
      const a0 = u0 + k * bw + 0.18, a1 = u0 + (k + 1) * bw - 0.18
      if (blank.includes(k)) { panel(tan, f, a0, a1, z0 + 0.15, z0 + ST - 0.15); continue }
      panel(tan, f, a0, a1, z0 + 0.15, z0 + 1.15)
      panel(glass, f, a0, a1, z0 + 1.15, z0 + ST - 0.15)
    }
    proud(concrete, f, u0, u1, z0 + 2.35, z0 + 2.5, 0.7) // sun shelf
  }
  for (let s = 0; s <= NS; s++) {
    const z = GF + s * ST
    proud(concrete, f, u0, u1, z - 0.16, z + 0.16, D) // floor band
  }
  for (let k = 0; k <= bays; k++) {
    const u = u0 + k * bw
    proud(concrete, f, Math.max(u0, u - 0.18), Math.min(u1, u + 0.18), GF - 0.16, ROOF, D) // major fin
    if (k < bays) proud(concrete, f, u + bw / 2 - 0.07, u + bw / 2 + 0.07, GF, ROOF, 0.55) // mullion
  }
}
// Front, west of the tower: 10 bays from the west end, the 7th blank.
const BW = 3.85
grid([WEST, FRONT], [EX, FRONT], 0, 10, BW, [6])
// Front, east of the tower (set back): two bays to the east end.
grid([EX, EFRONT], [EAST, EFRONT], 16.2 - 2 * 4.6 + 0.0, 2, 4.6)
// Back: 18 bays over the whole length.
grid([EAST, BACK], [WEST, BACK], 0, 18, (EAST - WEST) / 18)

// Roof penthouses (front photo; depths estimated).
for (const [x0, x1, h] of [[-27.1, -17.6, 2.6], [-12.6, -7.4, 3.0], [-4.5, 0.4, 4.2]] as [number, number, number][]) {
  box(concrete, x0, x1, -1.5, 5.5, PAR - 0.6, PAR - 0.6 + h, roof)
}

// ---------------------------------------------------------------------------
// The stone tower and its relief.
const TX0 = 3.5, TX1 = 25.0, TY0 = -18.6, TY1 = -4.0, TB = 3.5
const K = 21.5 / 21.9 // trace metres → wall metres
const TOP = TB + 38.9 * K
// Stone piers at the sides run to the ground; the front is recessed below TB.
box(stone, TX0, TX1, TY0, TY1, TB, TOP, roof, stone)
box(stone, TX0, TX0 + 1.0, TY0, TY1, 0, TB, null)
box(stone, TX1 - 1.0, TX1, TY0, TY1, 0, TB, null)
{
  const f = face([TX0 + 1.0, TY0 + 1.6], [TX1 - 1.0, TY0 + 1.6])
  panel(glass, f, 0, f.L, 0, TB, 0) // recessed glazed lobby
}
// A low parapet lip on the tower top.
box(stone, TX0, TX1, TY0, TY0 + 0.4, TOP, TOP + 0.5, stone)

const wall = (u: number, v: number, out: number): V3 => [TX0 + u, TY0 - out, TB + v]
const isScript = (p: Pt[]) => p.every(([u, v]) => u > 11 && u < 19.6 && v < 13.6 && v > 4.6)
const isBar = (p: Pt[]) => p.length === 2 && (Math.abs(p[0][0] - p[1][0]) < 0.15 || Math.abs(p[0][1] - p[1][1]) < 0.15)
relief(steel, { paths: CHE(), scale: K, wall, width: 0.42, depth: 0.35, standoff: 0.45 }, (p) => (isBar(p) || isScript(p) ? 0.3 : 0.42))
starPlate(tan, wall, 8.8 * K, 32.1 * K, 0.65, 0.45, 0.25)

// ---------------------------------------------------------------------------
const flood = (p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : n[1] < -0.7 && p[1] < TY0 + 0.1 ? 1 : 0.45)
const parts = [
  { part: stone, material: { ...finish('minint-stone', 0xe6e0d4), floodlight: flood } },
  { part: concrete, material: finish('minint-concrete', 0xf1eee6) },
  { part: glass, material: windowVariant(2, 0x6f9a98) }, // teal-green glazing
  { part: tan, material: finish('minint-spandrel', 0xd9c3a2) },
  { part: roof, material: PALETTE.roof },
  { part: steel, material: finish('relief-steel', 0x4a4f57) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 6500) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Ministerio del Interior', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 19, osm: 'way/23876196', height: TOP + 0.5,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-minint.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)

/** Che Guevara, traced (see header); u right from the tower face's west edge, v up from the stone's foot, photo metres. */

function CHE(): Pt[][] {
  return [
  [[4.75, 31.50], [4.50, 31.60], [4.72, 32.02], [5.80, 32.88], [6.42, 33.20], [8.15, 33.50], [8.82, 33.75], [9.70, 33.65], [10.43, 33.42], [11.03, 33.42], [11.88, 32.90], [13.25, 32.50], [14.85, 31.65], [15.38, 31.07], [15.72, 30.20], [16.48, 29.18], [16.62, 28.70], [16.60, 28.35], [13.85, 28.27], [13.80, 28.68], [13.45, 29.07], [12.57, 29.65], [12.05, 29.85], [10.15, 30.27], [7.70, 30.40], [5.92, 29.95], [5.47, 29.73], [5.28, 29.48], [5.08, 28.57], [5.03, 27.55], [5.28, 27.40], [5.62, 27.40], [6.38, 27.57], [6.67, 27.88], [7.83, 27.85], [8.12, 27.73], [8.28, 27.50], [8.32, 27.35], [8.18, 27.05], [7.28, 26.95], [6.55, 27.05], [6.42, 27.15], [6.42, 27.60], [6.67, 27.88]],
  [[4.50, 31.60], [4.05, 30.85], [4.00, 30.25], [3.75, 29.62], [3.77, 29.12], [4.08, 28.20], [3.90, 27.38], [2.77, 26.12], [2.27, 25.77], [1.90, 25.77], [1.48, 26.07]],
  [[5.12, 28.65], [3.98, 28.60]],
  [[16.62, 28.40], [16.80, 27.98], [16.80, 27.38], [16.60, 26.85], [16.10, 26.15], [16.12, 25.88], [16.70, 24.93], [16.95, 24.70], [17.38, 24.55], [17.85, 24.80]],
  [[13.85, 28.27], [13.88, 28.07], [13.57, 27.95]],
  [[13.88, 28.07], [13.93, 27.20], [13.82, 27.10], [13.53, 27.18], [13.03, 27.70], [12.57, 27.93], [11.85, 27.93], [10.25, 27.62], [10.05, 27.45], [10.15, 26.88], [11.12, 26.85], [11.45, 26.68], [11.88, 26.77], [11.90, 27.05]],
  [[5.28, 27.40], [5.15, 26.98], [4.80, 26.60], [4.62, 25.35], [4.65, 24.77], [4.97, 23.75], [4.95, 23.12], [5.20, 21.32], [3.02, 21.23], [2.62, 20.85], [2.17, 20.75], [1.88, 21.05], [1.80, 22.07], [2.33, 22.35], [2.35, 24.52], [2.58, 24.70], [2.55, 25.15], [2.25, 25.77]],
  [[6.85, 26.95], [6.80, 26.65], [6.60, 26.43], [6.15, 26.38], [6.12, 26.27]],
  [[7.25, 26.95], [7.42, 26.77], [7.33, 26.45]],
  [[10.15, 26.88], [10.15, 26.45], [9.85, 26.07]],
  [[11.93, 26.82], [12.18, 26.25], [13.50, 26.20], [13.88, 25.75], [13.78, 25.18], [13.20, 24.20], [12.85, 23.85], [12.78, 23.60], [12.28, 23.27]],
  [[5.85, 26.57], [6.05, 26.60], [6.42, 27.12], [6.17, 26.88]],
  [[11.68, 26.20], [12.15, 26.25], [12.18, 25.98]],
  [[1.95, 25.25], [1.98, 24.82], [2.35, 24.52]],
  [[17.32, 24.57], [17.12, 23.82], [17.27, 22.23], [17.10, 21.45], [16.70, 20.55], [16.25, 20.32], [16.07, 20.00], [16.20, 19.77], [16.65, 19.50], [16.52, 18.55], [16.18, 18.35], [15.82, 18.62], [15.15, 18.35], [15.00, 17.85]],
  [[8.40, 24.35], [9.50, 24.20], [10.10, 24.38], [10.28, 24.23], [10.05, 23.82], [10.10, 23.25], [9.88, 23.10], [9.85, 22.38], [8.82, 22.32], [7.72, 22.02], [7.50, 22.45], [8.35, 23.00], [8.53, 23.57]],
  [[12.78, 23.60], [12.85, 23.23], [12.30, 22.27], [12.07, 22.15], [11.47, 22.70], [10.55, 22.82], [10.07, 23.23]],
  [[0.90, 22.88], [0.90, 22.68], [1.20, 22.25], [1.80, 22.07]],
  [[17.27, 22.68], [14.10, 22.68]],
  [[7.50, 22.43], [6.95, 22.18], [6.85, 21.35]],
  [[9.82, 22.38], [10.35, 22.02], [11.15, 22.05], [11.28, 21.82], [11.22, 21.57], [10.88, 21.43], [9.82, 21.35], [9.68, 21.18], [8.68, 21.18]],
  [[2.30, 22.32], [2.88, 22.18], [3.10, 21.98], [3.08, 21.23]],
  [[5.22, 21.40], [5.88, 21.00], [5.83, 20.32], [5.60, 20.18]],
  [[10.22, 21.38], [10.25, 20.90], [10.95, 20.68], [11.12, 20.23], [10.90, 19.82], [10.45, 19.73], [9.88, 19.32], [8.75, 19.10], [7.70, 19.23], [6.97, 19.73], [6.53, 19.62], [6.30, 19.70], [5.83, 20.32]],
  [[9.72, 21.23], [9.85, 20.98], [10.25, 20.95]],
  [[5.50, 20.80], [5.33, 20.73], [5.30, 4.42], [0.90, 4.22], [0.15, 4.30], [0.17, 14.03], [0.30, 14.22], [1.30, 14.30], [5.33, 14.35]],
  [[5.35, 20.75], [5.38, 21.18]],
  [[2.15, 20.75], [2.05, 20.07], [1.77, 20.23], [1.45, 20.65]],
  [[11.12, 20.25], [14.07, 20.20]],
  [[2.08, 20.10], [2.15, 19.75], [2.88, 19.55], [2.92, 19.02], [3.45, 18.93], [3.62, 19.30]],
  [[9.88, 19.32], [9.93, 4.40]],
  [[3.45, 18.93], [3.67, 18.75], [3.98, 18.18], [3.73, 17.85], [2.92, 17.62], [2.40, 17.27], [1.68, 17.02], [0.33, 17.00]],
  [[16.18, 18.35], [15.95, 17.85], [15.60, 17.73]],
  [[5.35, 17.32], [9.95, 17.32]],
  [[15.20, 15.50], [16.98, 14.65], [17.18, 14.40], [18.02, 14.25]],
  [[0.12, 16.50], [0.42, 16.95]],
  [[0.17, 16.50], [0.25, 14.18]],
  [[15.10, 14.30], [17.07, 14.32]],
  [[5.35, 9.43], [9.93, 9.43]],
  [[19.75, 4.45], [21.62, 4.28]],
  [[0.17, 4.60], [0.17, 0.00]],
  [[5.31, 4.60], [5.31, 0.00]],
  [[9.94, 4.60], [9.94, 0.00]],
  [[9.94, 4.38], [21.65, 4.38]],
  [[14.30, 17.35], [15.15, 15.50]],
  [[14.40, 22.70], [14.40, 14.28]],
  [[14.40, 14.28], [18.00, 14.28]],
  [[14.40, 4.38], [14.40, 0.00]],
  [[11.96, 10.60], [11.87, 9.90], [11.75, 9.22]],
  [[11.82, 9.85], [12.25, 9.97], [12.68, 10.08]],
  [[12.75, 10.93], [12.68, 10.23], [12.59, 9.51]],
  [[13.04, 9.58], [13.19, 10.22], [13.58, 10.49], [14.00, 10.50], [14.19, 10.28], [14.06, 9.97]],
  [[14.89, 11.55], [14.77, 10.91], [14.63, 10.23], [14.85, 10.14], [15.33, 10.40], [16.00, 10.86]],
  [[14.37, 10.93], [15.09, 11.24], [15.81, 11.58]],
  [[16.56, 11.12], [17.01, 11.63], [17.35, 12.40], [17.60, 13.00], [17.63, 12.72], [17.37, 11.97], [17.12, 11.41], [17.37, 11.33]],
  [[18.13, 11.98], [17.87, 11.85], [17.90, 11.53], [18.19, 11.60], [18.33, 11.81], [18.35, 11.47], [18.69, 11.56]],
  [[11.69, 8.33], [11.73, 7.73], [11.81, 7.22], [12.08, 7.81], [12.46, 8.20], [12.92, 8.25], [13.27, 8.16]],
  [[13.08, 8.91], [13.10, 8.85]],
  [[13.52, 8.29], [13.75, 8.06], [14.17, 8.22]],
  [[14.37, 9.45], [15.23, 9.60], [16.08, 9.73]],
  [[15.28, 9.56], [14.99, 9.08], [14.77, 8.79], [14.85, 8.50], [15.13, 8.35], [15.52, 8.46], [15.67, 8.74], [15.52, 9.04], [15.15, 9.16]],
  [[15.71, 9.08], [16.10, 9.35], [16.31, 9.31], [16.44, 9.06], [16.81, 9.08], [17.21, 9.31], [17.73, 9.47], [18.15, 9.56], [18.40, 9.77], [18.29, 9.93], [18.04, 9.77], [17.94, 9.37]],
  [[11.92, 6.00], [12.06, 6.37], [11.83, 6.52], [11.60, 6.22], [11.65, 5.66], [11.88, 5.22], [11.67, 5.27]],
  [[11.67, 5.27], [12.06, 5.52], [12.46, 5.70], [12.97, 5.66], [13.42, 5.89], [13.88, 6.00], [14.27, 6.20], [14.65, 6.25], [15.13, 6.29], [15.52, 6.48], [15.81, 6.72], [15.92, 5.91]],
  [[15.81, 6.72], [16.19, 6.97], [16.58, 7.23], [16.88, 7.45], [17.06, 7.64], [16.90, 7.33], [16.87, 6.95], [17.15, 6.91], [17.46, 7.10]],
]
}
