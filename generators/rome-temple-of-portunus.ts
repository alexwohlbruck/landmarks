/**
 * Temple of Portunus (Tempio di Portuno, "Fortuna Virile"), Forum Boarium,
 * Rome: procedural, CC0-1.0, no textures.
 *   bun generators/rome-temple-of-portunus.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 342.6: +y points
 * north-north-west, out of the portico to its stair. Origin: the centroid of
 * the OSM outline way/251331418 at 12.4809039, 41.8892462. y = 0 is the
 * lowest ground the map draws.
 *
 * Modelled: the podium (3 m) on OSM's plan with the stair before it; the
 * tetrastyle Ionic portico (four columns across, one return each side), the
 * cella behind with engaged Ionic half-columns along its sides and back, all
 * on OSM's column bases (relation/3372972); the door; the entablature; the
 * gabled tiled roof with its pediments front and back.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: way/251331418 (building=temple, wikidata
 *   Q849241) and its parts: podium way/251331489 (3 m), cella way/251331419
 *   (3-10), entablature relation/3372967, 3372971, 3372968 (10-11.5), roof
 *   relation/3372969 (11.5-12.9 gabled), the column bases relation/3372972
 *   (18 rings), roof edge relation/3372970, the stair's brick steps
 *   way/251331466 and relation/3372974-3372983 (0.28-2.8 m).
 * - Published (Wikipedia en/it): Ionic, tetrastyle, pseudoperipteral, on a
 *   podium; travertine and tufa, once stuccoed.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Krzysztof Golik, "Temple of Portunus in Rome (2).jpg", CC BY-SA 4.0
 *     (the back end: half-columns, pediment, the tufa and travertine
 *     patchwork, the podium);
 *     https://commons.wikimedia.org/wiki/File:Temple_of_Portunus_in_Rome_(2).jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers: every height and position from OSM; the column diameter 0.9 m
 * (photo 1, against the 11.6 m width).
 *
 * Night: floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, rect, save, smooth, type XY } from './dc-wwii-memorial'

const wall = new Part()
const stone = new Part()
const tile = new Part()
const dark = new Part()

function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0) {
  prism(p, rect((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2), z0, z1, b)
}
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], n: number) {
  smooth(p, m => {
    m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
      const a = ((i + 0.5) / n) * Math.PI * 2
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
    })))
  }, 50)
}

const POD = 3.0, COL = 10.0, ENT = 11.5, RIDGE = 12.9
// Podium and stair.
box(stone, -5.5, 5.5, -10.9, 8.9, 0, POD, 0.1)
box(stone, -5.7, 5.7, -11.1, 9.1, POD - 0.35, POD, 0)
for (let i = 0; i < 6; i++) box(stone, -3.7, 3.7, 8.9, 12.2 - (3.3 * i) / 6, 0, 0.3 + (2.6 * (i + 1)) / 6)
// The cella.
box(wall, -4.45, 4.45, -9.75, 1.85, POD, COL)
dark.quad([-1.0, 1.88, POD], [1.0, 1.88, POD], [1.0, 1.88, POD + 5.0], [-1.0, 1.88, POD + 5.0])
// Free-standing portico columns and engaged half-columns.
const free: [number, number][] = [[-4.45, 7.55], [-1.55, 7.55], [1.45, 7.55], [4.4, 7.55], [-4.45, 4.75], [4.4, 4.75]]
const engaged: [number, number][] = []
for (const y of [1.85, -1.0, -3.9, -6.85, -9.8]) engaged.push([-4.45, y], [4.4, y])
engaged.push([-1.55, -9.8], [1.45, -9.8])
for (const [x, y] of [...free, ...engaged]) {
  lathe(stone, x, y, [[0.6, POD], [0.48, POD + 0.35], [0.45, POD + 0.35], [0.4, COL - 0.45], [0.55, COL - 0.1], [0.62, COL]], 8)
}
// Entablature and roof with pediments.
box(stone, -5.2, 5.1, -10.5, 8.2, COL, COL + 1.0)
box(stone, -5.8, 5.8, -11.1, 8.9, COL + 1.0, ENT, 0.12)
{
  const x0 = -5.8, x1 = 5.8, y0 = -11.1, y1 = 8.9
  tile.quad([x0, y0, ENT], [0, y0, RIDGE], [0, y1, RIDGE], [x0, y1, ENT])
  tile.quad([0, y0, RIDGE], [x1, y0, ENT], [x1, y1, ENT], [0, y1, RIDGE])
  stone.tri([x0, y1, ENT], [x1, y1, ENT], [0, y1, RIDGE])
  stone.tri([x1, y0, ENT], [x0, y0, ENT], [0, y0, RIDGE])
  // Raking cornices, front and back.
  for (const [y, d] of [[y1, 1], [y0, -1]] as const) for (const s of [-1, 1]) {
    const r: XY[] = [[s * 6.0, ENT - 0.05], [0, RIDGE + 0.12], [0, RIDGE - 0.4], [s * 5.0, ENT - 0.05]]
    extrude(stone, r, Math.min(y, y + d * 0.35), Math.max(y, y + d * 0.35), (u, v, w) => [u, w, v])
  }
}

const up = (n: V3) => (n[2] > 0.7 ? 0.45 : 1)
const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
await save('rome-temple-of-portunus', 'Temple of Portunus', [
  // Colours from photo 1, pulled to the palette's lightness: the warm tufa
  // and stucco of the walls, pale travertine columns and trim, terracotta.
  { part: wall, material: { ...finish('portunus-tufa', 0xcfae86), floodlight: lit(1) } },
  { part: stone, material: { ...finish('portunus-travertine', 0xe6dccb), floodlight: lit(1) } },
  { part: tile, material: PALETTE.terracotta },
  { part: dark, material: finish('portunus-dark', 0x5a4c42) },
], { bearing: 342.6, osm: 'way/251331418' })
