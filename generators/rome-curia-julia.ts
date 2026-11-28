/**
 * Curia Julia (Curia Iulia), the Senate house, Roman Forum, Rome:
 * procedural, CC0-1.0, no textures.
 *   bun generators/rome-curia-julia.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 140.8: +y points
 * south-east, out of the front with the bronze doors toward the Forum; +x
 * points south-west (toward Santi Luca e Martina); the bearing is the
 * direction of OSM's long side edges. Origin: the centroid of the OSM
 * outline relation/1841079 at 12.4853971, 41.8929602. y = 0 is the lowest
 * ground the map draws under it.
 *
 * Modelled: the tall plain brick box on OSM's plan (30.4 x 26.5 m, its
 * front's corner buttresses projecting 1.1 m and the recess in the back),
 * the gabled tiled roof with the pediments front and back under bold
 * raking cornices, the horizontal cornice; on the front, the three tall
 * windows set high (the side two with pale grilles), the bronze
 * doors in a pale frame and the flight of steps up to them; on the back,
 * the three round-headed windows; a round-headed window high on each side.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: relation/1841079 (building=yes,
 *   height 31, "Curia Iulia", wikidata Q1144514).
 * - Published (Wikipedia en "Curia Julia"): the hall 25.2 x 17.61 m inside;
 *   brick-faced concrete with a huge buttress at each angle; the lower front
 *   wall faced with marble slabs, the upper with stucco imitating marble
 *   blocks; a single flight of steps up to the bronze doors (modern
 *   replicas); roof, upper side walls and back are 1930s restorations.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Sonse, "Curia Julia, Roman Forum (31458139307).jpg", CC BY 2.0 (the
 *     front from the Forum, low sun: pediment, the three windows, the
 *     doors, the side wall's high window);
 *     https://commons.wikimedia.org/wiki/File:Curia_Julia,_Roman_Forum_(31458139307).jpg
 *   2 José Luiz, "Facade of Curia Julia - Rome 2016.jpg", CC BY-SA 4.0 (the
 *     back: pediment with its dentil cornice, the three round-headed
 *     windows, the buff brick);
 *     https://commons.wikimedia.org/wiki/File:Facade_of_Curia_Julia_-_Rome_2016.jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers
 * - The height: OSM's 31 m checked against photo 1 (the pediment is 0.215
 *   of the front's height above the ground; with 31 m to the apex the eaves
 *   stand at 24.3 m). The front is OSM's 30 m: photo 1's height/width
 *   (1.13, from below) agrees within its perspective. The coordinator's
 *   "~21 m" matches the hall's inner height, not the gable.
 * - Measured on photo 1 (front 30 m = 275 px): front windows 2.8 m wide,
 *   12.6 to 19.6 m, 6.3 m apart (reworked after review: taller than wide,
 *   higher); the doors 3.2 x 6.2 m. No photo shows the lower marble facing,
 *   so it is not drawn. On photo 2: the back windows 3.2 m wide, 5.5 to 15.3 m, close together in the
 *   back's recessed middle.
 * - Estimated: the steps (four, to 2.0 m, the first 0.65 m to clear the map's ground), the side windows.
 *
 * Night: floodlit; the windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { earcut, extrude, prism, rect, save, type XY } from './dc-wwii-memorial'

const brick = new Part()
const trim = new Part()
const tile = new Part()
const win = new Part()
const bronze = new Part()
const grille = new Part() // the two side windows' pale grilles

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) {
  tri(p, a, b, c, dir)
  tri(p, a, c, d, dir)
}
function face(p: Part, ring: XY[], at: (u: number, v: number) => V3, dir: V3) {
  for (const [i, j, k] of earcut(ring)) tri(p, at(...ring[i]), at(...ring[j]), at(...ring[k]), dir)
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0) {
  prism(p, rect((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2), z0, z1, b)
}
const roundHead = (u: number, w: number, v0: number, v1: number): XY[] => {
  const pts: XY[] = [[u - w, v0], [u + w, v0]]
  for (let k = 0; k <= 6; k++) pts.push([u + w * Math.cos((Math.PI * k) / 6), v1 + w * Math.sin((Math.PI * k) / 6)])
  return pts
}

const PLAN: XY[] = [[15.2, -13.2], [4.4, -13.4], [4.4, -10.9], [-8.7, -11.1], [-8.7, -13.4], [-15.2, -13.3], [-15.2, 12.8], [-8.8, 12.9], [-8.8, 11.8], [7.7, 12.0], [7.6, 13.1], [14.7, 13.3]]
const EAVE = 24.3, APEX = 31.0, X0 = -15.2, X1 = 15.2, XM = 0, YF = 12.0, YB = -13.3
const CX = -0.55 // the front's centre between the buttresses

extrude(brick, PLAN, 0, EAVE, undefined, { caps: [false, true] })

// The roof and the pediments, front and back.
{
  const y0 = YB - 0.4, y1 = 13.3 + 0.4, o = 0.5
  quad(tile, [X0 - o, y0, EAVE - 0.2], [XM, y0, APEX], [XM, y1, APEX], [X0 - o, y1, EAVE - 0.2], [-1, 0, 2.2])
  quad(tile, [XM, y0, APEX], [X1 + o, y0, EAVE - 0.2], [X1 + o, y1, EAVE - 0.2], [XM, y1, APEX], [1, 0, 2.2])
  for (const [y, d] of [[13.3, 1], [YB, -1]] as const) {
    tri(brick, [X0, y, EAVE], [X1, y, EAVE], [XM, y, APEX - 0.3], [0, d, 0])
    // The horizontal cornice and the raking cornices, bold and pale.
    box(trim, X0 - 0.6, X1 + 0.6, Math.min(y, y + d * 1.0), Math.max(y, y + d * 1.0), EAVE - 0.9, EAVE)
    for (const [xe, s] of [[X0 - 0.6, 1], [X1 + 0.6, -1]] as const) {
      const r: XY[] = [[xe, EAVE - 0.3], [XM, APEX + 0.3], [XM, APEX - 0.9], [xe + s * 2.4, EAVE - 0.3]]
      extrude(trim, r, Math.min(y, y + d * 1.1), Math.max(y, y + d * 1.1), (u, v, w) => [u, w, v])
    }
  }
  // The cornice along the side walls' eaves.
  for (const x of [X0, X1]) box(trim, x - 0.5, x + 0.5, YB, 13.3, EAVE - 0.6, EAVE)
}

// The front: the windows, the doors, the steps.
{
  const at = (y: number) => (u: number, v: number): V3 => [u, y, v]
  // Three tall windows, set high: the middle one dark, the side two with
  // pale grilles (photo 1).
  for (const dx of [-6.3, 0, 6.3]) face(dx ? grille : win, [[CX + dx - 1.4, 12.6], [CX + dx + 1.4, 12.6], [CX + dx + 1.4, 19.6], [CX + dx - 1.4, 19.6]], at(YF + 0.03), [0, 1, 0])
  face(trim, [[CX - 2.3, 2.0], [CX + 2.3, 2.0], [CX + 2.3, 8.4], [CX - 2.3, 8.4]], at(YF + 0.18), [0, 1, 0])
  face(bronze, [[CX - 1.6, 2.0], [CX + 1.6, 2.0], [CX + 1.6, 8.2], [CX - 1.6, 8.2]], at(YF + 0.21), [0, 1, 0])
  for (let i = 1; i <= 4; i++) box(trim, CX - 5.0, CX + 5.0, YF, YF + 3.6 - 0.9 * (i - 1), 0, 0.2 + 0.45 * i)
}
// The back's round-headed windows and one high on each side.
for (const x of [-6.2, -2.15, 1.9]) face(win, roundHead(x, 1.6, 5.5, 13.7), (u, v) => [u, -11.0 - 0.03, v], [0, -1, 0])
for (const [x, d] of [[X0, -1], [X1, 1]] as const) face(win, roundHead(8.0, 1.1, 15.0, 18.0), (u, v) => [x + d * 0.03, u, v], [d, 0, 0])

const up = (n: V3) => (n[2] > 0.7 ? 0.45 : 1)
const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
console.log({ brick: brick.triangles, trim: trim.triangles, tile: tile.triangles, win: win.triangles })
await save('rome-curia-julia', 'Curia Julia', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: buff
  // brick, pale marble and stucco, terracotta tiles, the bronze doors.
  { part: brick, material: { ...finish('curia-brick', 0xd4b996), floodlight: lit(0.9) } },
  { part: trim, material: { ...finish('curia-trim', 0xf0e7d8), floodlight: lit(1) } },
  { part: tile, material: PALETTE.terracotta },
  { part: win, material: PALETTE.window },
  { part: grille, material: windowVariant(2, 0xa9bfd1) },
  { part: bronze, material: finish('curia-bronze', 0x5d554a) },
], { bearing: 140.8, osm: 'relation/1841079' })
