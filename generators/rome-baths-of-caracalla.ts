/**
 * Baths of Caracalla (Terme di Caracalla), Rome: the central bath block's
 * ruins. Procedural, CC0-1.0, no textures.
 *   bun generators/rome-baths-of-caracalla.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 44.2: x runs along the
 * block's long axis (bearing 134.2, south-east), +y points north-east (the
 * long straight outer wall with the entrances), -y south-west, where the
 * caldarium's round walls stand out from the block. Origin: the centroid of
 * the OSM outline relation/2723446 at 12.4932025, 41.8794033. y = 0 is the
 * lowest ground the map draws.
 *
 * Modelled: OSM maps the ruins' footprint as walls and rooms with the open
 * courts (the two palaestrae, the natatio and the halls' open floors) as
 * holes; every edge of that footprint becomes a thick (4-5 m) brick wall,
 * broken to a stepped ragged top, its height by zone: the central halls
 * (frigidarium, tepidarium, basilicae) 17-28 m, the south-west rooms with
 * their exedrae 14-26 m, the palaestrae and outer enclosure 11-18 m. The
 * tall masses: the caldarium's two great piers (35 and 37 m), placed on the
 * two lobes OSM maps at the rotunda's junction with the block; the
 * tepidarium's arch walls between and beyond them; the frigidarium's cross
 * walls with great semicircular arches and their four piers (28-31 m); the
 * caldarium's south-west half as its low remains (6 m, way/202943222).
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: relation/2723446 (building=ruins,
 *   historic=thermae: the outer ring and its six courts), way/202943222
 *   (building=yes, the caldarium's curved walls), way/1008409131
 *   (building=ruins). The site itself is relation/13476232
 *   (historic=archaeological_site, not a building). The enclosure's outer
 *   precinct walls are not mapped as tall buildings and are left out.
 * - Published (Wikipedia en "Baths of Caracalla"): the central block about
 *   214 x 110 m; the walls standing to about 37 m; brick-faced concrete.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Ethan Doyle White, "Baths of Caracalla, facing Caldarium.jpg",
 *     CC BY-SA 4.0 (the tall piers flanking the view, the walls between);
 *     https://commons.wikimedia.org/wiki/File:Baths_of_Caracalla,_facing_Caldarium.jpg
 *   2 Vyacheslav Argenberg, "Rome, Italy, The Baths of Caracalla in
 *     Rome.jpg", CC BY 4.0 (inside: the arches, walls to their broken tops);
 *     https://commons.wikimedia.org/wiki/File:Rome,_Italy,_The_Baths_of_Caracalla_in_Rome.jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers
 * - From OSM: the plan.
 * - Published: the maximum height (37 m), given to the caldarium piers.
 * - Estimated from photos 1 and 2 (walls scaled against the piers): the
 *   central walls stand about 0.6-0.75 of the piers (20-28 m), the arch
 *   openings about 15 m wide springing at 12-13 m, the side masses beside
 *   the caldarium about 22 m; the outer walls 12-18 m. Which wall stands how
 *   high is a simplification: the real tops are ragged wall by wall.
 * - Rework 2 (after review: "a low, flat wall maze"): heights raised from
 *   11-16 m to the above, walls thickened from 3.4 to 4-5 m, short jogs
 *   dropped, the caldarium piers moved from invented spots onto the OSM
 *   lobes and widened to about 15 x 17 m (photo 1).
 *
 * Night: floodlit (the opera season's stage is in the caldarium).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { extrude, prism, rect, save, type XY } from './dc-wwii-memorial'

const brick = new Part()

const OUTER: XY[] = [[42.1, 48.8], [-57.1, 48.8], [-57.1, 37.6], [-59.0, 37.6], [-58.9, 48.8], [-66.1, 48.8], [-66.2, 16.0], [-59.0, 16.0], [-59.0, 22.1], [-57.2, 22.1], [-57.2, 11.2], [-49.4, 11.5], [-49.4, 23.3], [-33.1, 23.3], [-33.1, 25.4], [-7.7, 25.4], [-7.7, 17.1], [-10.9, 17.1], [-10.9, 7.9], [-14.5, 7.9], [-14.5, 17.1], [-28.4, 7.9], [-51.0, 7.8], [-49.4, -34.0], [-32.5, -34.0], [-32.5, -13.3], [-30.6, -11.2], [-28.2, -13.3], [-28.2, -23.5], [-17.4, -23.5], [-17.4, -25.3], [-28.2, -25.3], [-28.2, -30.0], [-17.4, -30.0], [-17.4, -27.1], [-16.2, -27.1], [-16.2, -31.6], [-28.2, -31.6], [-28.3, -41.0], [-22.6, -44.8], [-21.2, -48.7], [-16.0, -44.4], [-16.0, -38.0], [-10.6, -38.0], [-10.6, -41.6], [-9.4, -41.0], [-7.2, -46.0], [-11.8, -48.0], [-12.8, -45.7], [-20.8, -51.7], [-18.2, -54.5], [-18.3, -59.7], [-22.1, -63.3], [-25.6, -63.2], [-26.0, -65.2], [-28.6, -65.1], [-26.9, -57.2], [-23.1, -50.2], [-24.3, -45.9], [-27.8, -43.1], [-38.9, -42.9], [-41.6, -46.7], [-41.7, -59.7], [-43.5, -59.7], [-44.3, -42.4], [-60.9, -42.7], [-61.0, -62.3], [-66.5, -62.3], [-66.5, -57.4], [-63.3, -50.4], [-65.1, -45.0], [-70.8, -40.3], [-75.1, -38.9], [-84.0, -40.3], [-89.6, -45.2], [-91.1, -50.6], [-89.4, -56.0], [-85.9, -59.1], [-85.9, -62.3], [-94.7, -62.1], [-93.5, -56.7], [-94.3, -39.4], [-110.5, -38.9], [-110.5, -41.7], [-112.2, -41.8], [-112.1, -10.6], [-114.7, -2.3], [-112.1, 4.8], [-111.9, 50.2], [107.3, 50.4], [107.1, 2.2], [109.9, -4.5], [107.1, -9.7], [107.0, -44.0], [105.5, -44.0], [105.5, -40.5], [87.1, -40.5], [87.1, -59.0], [88.6, -59.0], [88.6, -63.4], [83.5, -63.4], [83.6, -56.8], [85.8, -50.8], [84.0, -45.4], [78.3, -40.7], [73.9, -39.3], [65.1, -40.7], [59.5, -45.5], [58.4, -53.8], [62.5, -59.0], [62.5, -63.4], [56.1, -63.5], [56.1, -43.0], [38.9, -43.0], [38.8, -52.6], [35.7, -52.6], [35.7, -43.0], [23.4, -43.0], [19.1, -45.9], [17.3, -50.7], [18.6, -55.7], [23.5, -61.3], [14.6, -63.8], [11.8, -58.7], [11.0, -54.3], [17.5, -44.6], [22.7, -41.2], [22.7, -27.1], [4.8, -27.1], [4.9, -15.6], [36.5, -15.6], [36.5, -17.7], [27.3, -17.7], [27.2, -33.8], [43.3, -33.8], [43.3, -17.7], [40.0, -17.7], [40.0, -15.5], [46.7, -15.5], [46.7, 1.0], [45.3, 0.9], [44.0, 4.9], [40.6, 7.7], [22.3, 6.2], [22.3, 7.9], [4.4, 7.9], [4.5, 25.5], [8.2, 25.4], [21.0, 17.1], [21.0, 25.5], [22.4, 25.5], [22.4, 28.5], [28.1, 28.5], [28.0, 25.5], [30.8, 25.5], [30.8, 17.1], [28.0, 14.6], [28.7, 13.0], [32.9, 10.2], [38.3, 10.6], [42.0, 15.9], [40.1, 19.7], [40.1, 25.5], [42.1, 25.5]]
const IN0: XY[] = [[62.8, 31.6], [74.1, 31.6], [74.1, 33.8], [75.5, 33.8], [75.5, 31.6], [105.7, 31.6], [105.8, 47.5], [93.9, 47.5], [93.9, 45.0], [90.6, 45.0], [90.6, 48.8], [75.5, 48.8], [75.5, 45.8], [74.2, 45.8], [74.2, 48.8], [62.8, 48.8]]
const IN1: XY[] = [[62.7, 6.2], [58.6, 6.0], [53.4, 2.6], [51.5, -6.5], [54.9, -11.8], [62.7, -13.8], [63.2, -28.3], [67.4, -34.9], [73.4, -36.8], [88.7, -37.3], [88.7, -29.8], [92.3, -29.8], [92.3, -27.1], [94.8, -27.1], [94.8, -29.0], [105.6, -29.0], [103.1, -12.2], [104.9, 0.2], [102.2, 8.5], [104.3, 11.8], [104.8, 17.8], [100.9, 20.8], [93.0, 20.1], [93.1, 29.9], [62.8, 29.9]]
const IN2: XY[] = [[59.5, -29.9], [54.4, -32.5], [48.8, -31.6], [44.4, -27.0], [45.1, -21.7], [51.4, -17.7], [57.0, -18.6], [61.5, -23.3], [61.6, -26.9]]
const IN3: XY[] = [[43.9, 10.2], [52.3, 10.2], [53.3, 17.4], [53.2, 10.2], [61.4, 10.2], [61.5, 48.8], [53.4, 48.8], [52.3, 37.9], [52.4, 48.8], [44.0, 48.8]]
const IN4: XY[] = [[-68.3, 30.4], [-97.9, 30.4], [-98.0, 21.0], [-110.3, 21.0], [-110.4, 3.8], [-112.7, -2.4], [-110.4, -9.5], [-110.5, -28.0], [-100.1, -28.0], [-100.1, -26.4], [-98.4, -26.4], [-98.4, -33.0], [-100.1, -33.0], [-100.1, -29.6], [-110.5, -29.6], [-110.5, -37.2], [-68.5, -37.2], [-68.5, -14.4], [-60.5, -12.8], [-57.9, -10.5], [-55.4, -4.0], [-57.3, 2.7], [-59.6, 5.3], [-68.4, 7.5]]
const IN5: XY[] = [[-68.3, 48.8], [-110.2, 48.7], [-110.3, 32.6], [-68.3, 32.7]]
const way_202943222: XY[] = [[-8.2, -90.9], [-7.6, -88.4], [-9.5, -87.7], [-11.2, -88.9], [-12.8, -87.8], [-13.2, -85.8], [-14.9, -84.9], [-15.5, -85.7], [-17.5, -84.2], [-21.5, -78.9], [-24.7, -80.4], [-23.6, -82.4], [-24.2, -83.1], [-22.3, -85.9], [-18.8, -88.8], [-17.0, -88.4], [-10.9, -89.8], [-7.0, -97.1], [-3.0, -98.6], [-0.9, -98.4], [2.7, -96.0], [4.4, -93.0], [10.6, -89.1], [17.5, -82.8], [20.9, -75.3], [19.9, -72.4], [19.1, -71.7], [17.7, -73.0], [19.4, -75.0], [18.4, -76.7], [16.4, -77.5], [15.3, -80.6], [11.9, -84.5], [8.1, -85.8], [7.8, -89.1], [3.3, -91.1], [0.3, -96.2], [-3.0, -97.1], [-6.1, -95.9]]
const way_1008409131: XY[] = [[3.8, -39.1], [10.6, -38.8], [9.8, -42.6], [7.8, -41.2], [6.5, -42.7], [8.8, -45.2], [8.2, -47.8], [9.4, -50.4], [7.0, -56.0], [3.4, -53.3], [2.1, -49.6], [1.5, -46.3], [2.8, -43.8], [1.8, -41.8]]

const HOLES = [IN0, IN1, IN2, IN3, IN4, IN5]
const inRing = (x: number, y: number, r: XY[]) => {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j]
    if ((yi > y) !== (yj > y) && x < xi + ((y - yi) * (xj - xi)) / (yj - yi)) c = !c
  }
  return c
}
const solid = (x: number, y: number) => inRing(x, y, OUTER) && !HOLES.some(h => inRing(x, y, h))
let seed = 11
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

/**
 * The standing height a wall at (x, y) is broken to, before its ragged top
 * (photos 1 and 2): the central halls (frigidarium, tepidarium, the
 * basilicae beside them) stand highest, the rooms along the south-west
 * front with their exedrae nearly as high, the palaestrae and the outer
 * enclosure lowest.
 */
function standing(r: XY[], x: number, y: number) {
  if (Math.abs(x) < 52 && y > -46 && y < 27) return 25
  if (y < -36) return Math.abs(x) < 75 ? 23 : 20
  if (r === OUTER && (y > 45 || Math.abs(x) > 100)) return 15
  if (r === IN4 || r === IN1) return 15.5
  return 17
}
/** A block of wall along a line, with a stepped broken top: the full length to 0.78 h, a shorter piece to h. */
function brokenWall(cx: number, cy: number, L: number, t: number, a: number, h: number) {
  const ux = Math.cos(a), uy = Math.sin(a)
  if (L < 11) { prism(brick, rect(cx, cy, L / 2, t / 2, a), 0, h, 0); return }
  const lo = h * (0.8 + 0.1 * rnd())
  prism(brick, rect(cx, cy, L / 2, t / 2, a), 0, lo, 0)
  const f = 0.45 + 0.2 * rnd(), off = (rnd() < 0.5 ? -1 : 1) * (1 - f) * L * 0.4
  prism(brick, rect(cx + ux * off, cy + uy * off, (L * f) / 2, t / 2 - 0.3, a), lo, h, 0)
}
// Every edge of the ruins' footprint (OSM) as a thick brick wall on its
// solid side, 4 to 5 m thick as the real walls are, roofless, in pieces of at most 30 m, each broken to its own
// height. Jogs under 6 m (10 m in the central halls) are left to the walls either side.
for (const r of [OUTER, ...HOLES]) for (let i = 0; i < r.length; i++) {
  const [ax, ay] = r[i], [bx, by] = r[(i + 1) % r.length]
  const L = Math.hypot(bx - ax, by - ay)
  const mx = (ax + bx) / 2, my = (ay + by) / 2, nx = -(by - ay) / L, ny = (bx - ax) / L
  if (L < (standing(r, mx, my) > 22 ? 10 : 6)) continue
  const s = solid(mx + nx * 0.8, my + ny * 0.8) ? 1 : -1
  const n = Math.ceil(L / 30)
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n, px = ax + (bx - ax) * t, py = ay + (by - ay) * t
    const base = standing(r, px, py), T = base > 20 ? 5 : 4
    const cx = px + s * nx * (T / 2), cy = py + s * ny * (T / 2)
    const h = base * (0.72 + 0.48 * rnd())
    brokenWall(cx, cy, L / n + (k === n - 1 || k === 0 ? T / 2 : 0.05), T, Math.atan2(by - ay, bx - ax), h)
  }
}
// The caldarium's south-west half: low remains only (OSM way/202943222);
// the ruin beside the tepidarium (way/1008409131).
extrude(brick, way_202943222, 0, 6, undefined, { caps: [false, true] })
extrude(brick, way_1008409131, 0, 12, undefined, { caps: [false, true] })

/** A wall from (x0, y0) to (x1, y1), thickness t, height h, with a semicircular arch of half-width w springing at sp, centred. */
function archWall(x0: number, y0: number, x1: number, y1: number, t: number, h: number, w: number, sp: number) {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux
  const ring: XY[] = [[0, 0], [L / 2 - w, 0], [L / 2 - w, sp]]
  for (let k = 1; k < 10; k++) { const a = Math.PI - (Math.PI * k) / 10; ring.push([L / 2 + w * Math.cos(a), sp + w * Math.sin(a)]) }
  ring.push([L / 2 + w, sp], [L / 2 + w, 0], [L, 0], [L, h], [0, h])
  extrude(brick, ring, -t / 2, t / 2, (u, v, q) => [x0 + ux * u + nx * q, y0 + uy * u + ny * q, v])
}
/** A great pier, centre (x, y), half-sizes hx, hy, turned by a, to h in three broken steps. */
function pier(x: number, y: number, hx: number, hy: number, a: number, h: number) {
  const c = Math.cos(a), s = Math.sin(a), at = (u: number, v: number): [number, number] => [x + u * c - v * s, y + u * s + v * c]
  prism(brick, rect(x, y, hx, hy, a), 0, h - 9, 0.4)
  prism(brick, rect(...at(-hx * 0.18, hy * 0.1), hx * 0.8, hy * 0.85, a), h - 9, h - 3.5, 0.4)
  prism(brick, rect(...at(-hx * 0.3, hy * 0.2), hx * 0.55, hy * 0.6, a), h - 3.5, h, 0.4)
}
// The caldarium's two great piers, the tallest masses of the ruin (photo 1;
// 37 m published): on the rotunda's ring at its junction with the block,
// where OSM maps them as the two lobes of the outline. Turned to the
// rotunda's radius (centre about (-2, -72)).
pier(-22.5, -55, 7.5, 8.5, Math.atan2(-55 + 72, -22.5 + 2) + Math.PI / 2, 35)
pier(16.5, -55, 7.5, 8.5, Math.atan2(-55 + 72, 16.5 + 2) - Math.PI / 2, 37)
// Between and beyond them, the walls of the tepidarium with their great
// round arches (photos 1 and 2): one across the caldarium's mouth, two along
// the central hall's south-west side.
archWall(-15, -44, 9, -44, 4.5, 24, 8, 11)
archWall(-30, -35, -4, -35, 4.5, 26, 8, 11)
archWall(4, -35, 30, -35, 4.5, 25, 8, 11)
// The frigidarium's cross walls at either end of the central hall, each a
// great arch (photo 2), and its piers rising above them.
archWall(-31, -28, -31, 8, 4.5, 28, 9, 13)
archWall(31, -28, 31, 8, 4.5, 26, 9, 13)
for (const [x, y, h] of [[-31, -30, 31], [-31, 10, 29], [31, -30, 30], [31, 10, 28]] as [number, number, number][]) pier(x, y, 6, 6, 0, h)
// The north-west and south-east basilicae's inner walls: tall, with an arch.
archWall(-52, -30, -52, 6, 4, 24, 7, 11)
archWall(46, -12, 46, 22, 4, 23, 7, 11)

const up = (n: V3) => (n[2] > 0.7 ? 0.5 : 1)
console.log({ brick: brick.triangles })
await save('rome-baths-of-caracalla', 'Baths of Caracalla', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: the
  // warm brick.
  { part: brick, material: { ...finish('caracalla-brick', 0xcc9d7e), floodlight: (_p: V3, n: V3) => up(n) } },
], { bearing: 44.2, osm: 'relation/2723446' }, 6500)
