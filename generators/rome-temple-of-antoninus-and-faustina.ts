/**
 * Temple of Antoninus and Faustina, with the church of San Lorenzo in
 * Miranda built in its cella, Roman Forum, Rome: procedural, CC0-1.0, no
 * textures. One model: the church stands inside the temple.
 *   bun generators/rome-temple-of-antoninus-and-faustina.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 212.2: +y points
 * south-west, out of the portico toward the Via Sacra; +x points
 * north-west. The bearing is the direction of OSM's portico edges. Origin:
 * the centroid of the temple relation/1841090 at 12.4866383, 41.8920879.
 * y = 0 is the lowest ground the map draws under it (the stair's foot).
 *
 * Modelled: the podium under the portico, with the steep modern brick stair
 * (OSM relation/1841135); the ten Corinthian columns (six across the front,
 * two deep on each side) with grey-green cipollino shafts and white bases
 * and capitals; the white marble entablature with the inscription band
 * (DIVO ANTONINO ET DIVAE FAUSTINAE EX S C) and the cornice; the cella's
 * peperino side walls carried up as the church's walls (OSM
 * relation/1841086), the brick clerestory and the tiled gable roof; the
 * church's Baroque front: the lower storey behind the columns with its
 * pilasters, the green door and its pediment, and the upper storey rising
 * above the temple's entablature with its pilasters, the pedimented window,
 * the side volutes, the cornice and the broken scroll pediment with the
 * cross.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: relation/1841090 (building=temple, the
 *   portico's frame), relation/1841171 (the portico), relation/1841135 (the
 *   stair), relation/1841086 (building=church, height 32, "San Lorenzo de'
 *   Speziali in Miranda").
 * - Published (Wikipedia en/it): the portico of ten Corinthian columns of
 *   cipollino marble, about 17 m tall; the inscription; the church inside
 *   the cella since the 11th century, its front of 1602 by Orazio Torriani.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Jebulon, "Temple Antoninus & Faustina Forum Romanum, Rome, Italy.jpg",
 *     CC0 (the front: columns, stair, entablature, the church front above);
 *     https://commons.wikimedia.org/wiki/File:Temple_Antoninus_%26_Faustina_Forum_Romanum,_Rome,_Italy.jpg
 *   2 Tournasol7, "Temple of Antoninus and Faustina in Rome (3).jpg", CC BY-SA
 *     4.0 (from the south: the side, the cella's stone walls, the church's
 *     roof and buttresses, the scroll pediment);
 *     https://commons.wikimedia.org/wiki/File:Temple_of_Antoninus_and_Faustina_in_Rome_(3).jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers
 * - From OSM: the plan; the church's 32 m (the cross's top 33.5).
 * - Published: columns 17 m.
 * - Measured on photo 1 (columns 3.6 m apart = 165 px): the podium 4.5 m
 *   over the stair's foot; the entablature 2.3 m; the upper church front
 *   11.8 m wide, its cornice 7 m over the entablature, the scrolls to 2.4 m
 *   above that.
 * - Estimated: the clerestory and the roof, low behind the upper front
 *   (photo 2); the stair's first step 0.4 m (the map's ground); the return columns'
 *   depth (3.3 m apart, the second against the cella wall).
 *
 * Night: the portico and the church front are floodlit; the door and the
 *   window glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, prism, rect, save, smooth, type XY } from './dc-wwii-memorial'

const marble = new Part()
const cipollino = new Part()
const stone = new Part()
const brick = new Part()
const tile = new Part()
const win = new Part()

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
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], n: number) {
  smooth(p, m => {
    m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
      const a = ((i + 0.5) / n) * Math.PI * 2
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
    })))
  }, 50)
}

const C = -0.15 // the axis
const P = 4.5, BASE = P + 0.8, SHAFT = BASE + 14.2, CAP = SHAFT + 2.0, ENT = CAP + 2.3
const XL = -10.65, XR = 10.3, YF = 1.3, YW = -7.0, YB = -36.0 // portico sides, front, church front wall, back

// The podium under the portico, and the stair (12 flights' worth).
box(stone, XL, XR, YW - 0.5, YF, 0, P)
{
  const prof: XY[] = [[10.6, 0]]
  const N = 12
  for (let i = 0; i < N; i++) { const y = 10.6 - (9.3 * i) / N, z = 0.4 + ((P - 0.4) * (i + 1)) / N; prof.push([y, z], [y - 9.3 / N, z]) }
  prof.push([YF - 0.01, 0])
  extrude(brick, prof, -5.1, 6.1, (v, z, u) => [u, v, z], { caps: [false, false] })
  for (const x of [-5.6, 6.1]) box(stone, x, x + 0.5, YF, 10.6, 0, 1.0)
}

// The ten columns: six across the front, two deep on each side.
const COLS: [number, number][] = [-9.0, -5.4, -1.8, 1.8, 5.4, 9.0].map(x => [C + x, 0.0] as [number, number])
for (const s of [-1, 1]) for (const y of [-3.3, -6.3]) COLS.push([C + s * 9.0, y])
for (const [x, y] of COLS) {
  box(marble, x - 1.05, x + 1.05, y - 1.05, y + 1.05, P, P + 0.4)
  lathe(marble, x, y, [[0.95, P + 0.4], [0.82, BASE]], 8)
  lathe(cipollino, x, y, [[0.78, BASE], [0.68, SHAFT]], 8)
  lathe(marble, x, y, [[0.72, SHAFT], [1.0, SHAFT + 1.6], [1.25, CAP - 0.2]], 8)
  box(marble, x - 1.25, x + 1.25, y - 1.25, y + 1.25, CAP - 0.25, CAP)
}
// The entablature round the portico and its inscription band; the cornice.
box(marble, XL + 0.1, XR - 0.1, YW, YF - 0.3, CAP, CAP + 1.6)
for (const d of [1]) face(stone, [[C - 6.5, CAP + 0.55], [C + 6.5, CAP + 0.55], [C + 6.5, CAP + 1.35], [C - 6.5, CAP + 1.35]], (u, v) => [u, YF - 0.27, v], [0, d, 0])
box(marble, XL - 0.4, XR + 0.4, YW, YF + 0.3, CAP + 1.6, ENT, 0.2)

// The church: the cella's peperino walls, the brick clerestory, the roof.
const CX0 = -10.1, CX1 = 9.9
box(stone, CX0, CX1, YB, YW, 0, ENT - 0.5)
box(brick, CX0 + 0.4, CX1 - 0.4, YB + 0.4, YW - 0.5, ENT - 0.5, ENT + 1.0)
{
  const e = ENT + 1.0, r = ENT + 4.6, m = C
  quad(tile, [CX0, YB, e], [m, YB, r], [m, YW - 0.5, r], [CX0, YW - 0.5, e], [-1, 0, 2])
  quad(tile, [m, YB, r], [CX1, YB, e], [CX1, YW - 0.5, e], [m, YW - 0.5, r], [1, 0, 2])
  tri(brick, [CX0, YB, e], [CX1, YB, e], [m, YB, r], [0, -1, 0])
  // Buttresses along the sides (photo 2).
  for (const y of [-14, -21, -28]) for (const x of [CX0 - 0.8, CX1]) box(brick, x, x + 0.8, y - 0.7, y + 0.7, ENT - 0.5, ENT + 0.8)
}

// The church front, lower storey behind the columns (from the portico floor).
{
  const at = (u: number, v: number): V3 => [u, YW + 0.03, v]
  face(brick, [[CX0 + 1.5, P], [CX1 - 1.5, P], [CX1 - 1.5, CAP], [CX0 + 1.5, CAP]], (u, v) => [u, YW + 0.02, v], [0, 1, 0])
  for (const x of [-7.4, -3.4, 3.1, 7.1]) box(marble, C + x - 0.5, C + x + 0.5, YW, YW + 0.3, P, CAP)
  face(win, [[C - 1.2, P], [C + 1.2, P], [C + 1.2, P + 6.4], [C - 1.2, P + 6.4]], (u, v) => [u, YW + 0.06, v], [0, 1, 0])
  face(marble, [[C - 1.9, P + 6.6], [C + 1.9, P + 6.6], [C, P + 8.0]], (u, v) => [u, YW + 0.33, v], [0, 1, 0])
  void at
}
// The upper storey above the entablature, the volutes, the window, the
// cornice and the broken scroll pediment with the cross.
{
  const W = 5.9, Y = YW + 0.2, top = ENT + 7.0
  box(brick, C - W, C + W, Y - 1.0, Y, ENT, top)
  for (const x of [-5.4, -1.9, 1.9, 5.4]) box(marble, C + x - 0.45, C + x + 0.45, Y, Y + 0.3, ENT, top - 0.6)
  face(win, [[C - 1.0, ENT + 2.2], [C + 1.0, ENT + 2.2], [C + 1.0, ENT + 5.0], [C - 1.0, ENT + 5.0]], (u, v) => [u, Y + 0.04, v], [0, 1, 0])
  face(marble, [[C - 1.6, ENT + 5.2], [C + 1.6, ENT + 5.2], [C, ENT + 6.2]], (u, v) => [u, Y + 0.33, v], [0, 1, 0])
  box(marble, C - W - 0.4, C + W + 0.4, Y - 1.4, Y + 0.5, top - 0.6, top, 0.15)
  // The side volutes, quarter-round, from the entablature up the sides.
  for (const s of [-1, 1]) {
    const ring: XY[] = [[s * W, 0]]
    for (let k = 0; k <= 5; k++) { const a = (Math.PI / 2) * (k / 5); ring.push([s * (W + 2.2 * Math.cos(a)), 2.6 * Math.sin(a)]) }
    extrude(marble, ring.map(([u, v]) => [C + u, ENT + v] as XY), Y - 0.8, Y, (u, v, w) => [u, w, v])
  }
  // The broken pediment: two scrolls rising to the sides, the central
  // pedestal and the cross.
  for (const s of [-1, 1]) {
    const ring: XY[] = []
    for (let k = 0; k <= 6; k++) { const a = (Math.PI / 2) * (k / 6); ring.push([s * (W + 0.2 - 2.6 * (1 - Math.cos(a))), top + 2.4 * Math.sin(a)]) }
    ring.push([s * (W - 2.6 + 0.6), top + 2.4], [s * (W + 0.2 - 0.7), top])
    extrude(marble, ring.map(([u, v]) => [C + u, v] as XY), Y - 0.6, Y + 0.2, (u, v, w) => [u, w, v])
  }
  box(marble, C - 0.8, C + 0.8, Y - 0.8, Y + 0.2, top, top + 1.4)
  box(stone, C - 0.08, C + 0.08, Y - 0.4, Y - 0.24, top + 1.4, top + 3.2)
  box(stone, C - 0.6, C + 0.6, Y - 0.4, Y - 0.24, top + 2.4, top + 2.56)
}

const up = (n: V3) => (n[2] > 0.7 ? 0.45 : 1)
const lit = (k: number) => (p: V3, n: V3) => (p[1] > YW - 2 ? 1 : 0.35) * k * up(n)
console.log({ marble: marble.triangles, cipollino: cipollino.triangles, stone: stone.triangles, brick: brick.triangles, tile: tile.triangles, win: win.triangles })
await save('rome-temple-of-antoninus-and-faustina', 'Temple of Antoninus and Faustina', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: white
  // marble; grey-green cipollino shafts; grey-brown peperino; the church's
  // buff brick (its red-brick stair shares it); terracotta.
  { part: marble, material: { ...finish('antoninus-marble', 0xe9e2d5), floodlight: lit(1) } },
  { part: cipollino, material: { ...finish('cipollino', 0xb3b0a1), floodlight: lit(1) } },
  { part: stone, material: { ...finish('antoninus-peperino', 0xb0a28e), floodlight: lit(0.7) } },
  { part: brick, material: { ...finish('miranda-brick', 0xd4ae8e), floodlight: lit(0.9) } },
  { part: tile, material: PALETTE.terracotta },
  { part: win, material: PALETTE.window },
], { bearing: 212.2, osm: 'relation/1841090' })
