/**
 * SoFi Stadium, Inglewood (2020, HKS) — procedural, CC0-1.0.
 * bun generators/la-sofi-stadium.ts
 *
 * One leaf-shaped canopy over the stadium, American Airlines Plaza and the
 * YouTube Theater. It comes down to the ground in a point at the north-east
 * and another at the south-east; its pale ETFE field sits inside a white
 * aluminium rim that rolls down on the west to two feet, with a long shallow
 * arch between them. Tall white columns carry the open sides. One measured
 * plan makes the low model and the detail.
 *
 * Map frame: x east, y north before the turn, built in a frame turned to
 * bearing 336, the bowl's long axis (OSM way/860635712, fitted). Anchor: area
 * centroid of OSM way/748790321. The data are metres east/north of the bowl's
 * centroid (-118.33900, 33.95341), turned to the anchor frame when stored.
 *
 * Base: y = 0 is 32.6 m NAVD88, 0.3 m under the lowest ground the map draws
 * under the model. The drawn ground stands at y = 12.9 at the north-east
 * point, 10.3 at the south-east one, about 4 and 8 at the south-west and
 * north-west feet, 5 on the south plaza and 12.4 along the east columns. All
 * walls and columns run down to y = 0, so none ends above the ground. The map
 * does not draw the excavated pit: its ground in the bowl rises to y = 8.8.
 *
 * Measured, USGS 3DEP lidar (CA_LosAngeles_1_B23, 1 m grid): the rim's plan
 * and height, the field's edge and height, the curl of both west corners, the
 * raised panels, louvres, both names on the roof and both points. Heights of
 * the low's roof against that lidar: median 0.1 m too low, nine tenths within
 * -0.85 and +0.3 m (the model before this one: 3.4 m too high, up to 11.7).
 * Measured, cameras solved on lidar points: the columns' places on the south,
 * the curl at the south-west foot, the west arch, the theater's plaza front.
 *
 * The west arch: aerial from the west, 7 February 2022 (52272561694). The
 * shell's edge leaves the ground about 95 m north of the bowl's centre, is
 * highest (y = 31) about 45 m south of it and is down again at 147 m south.
 * An office block hides much of the edge between about 15 m north and 95 m
 * south; that stretch is interpolated between the visible ends.
 *
 * The bowl counts only as far as it can be seen: through the open north,
 * east and south sides, under the west arch and dimly through the roof. So
 * the outer wall, the concourse slab, the club storey and the undersides and
 * frames of the two upper decks follow the photos; the stands are plain steps
 * that start above the drawn ground; the lower rows in the pit are left out.
 *
 * Photos (Wikimedia Commons), all used for shape and colour:
 * - from the west and from the south, 7 February 2022: "Aerial Photos of Los
 *   Angeles for SB56" 52272561694 and 52272789545 (usicegov, public domain)
 * - from the south, 19 April 2022: "2022 04 19 ind-den-lax 149z"
 *   (52342564248) (Doc Searls, CC BY 2.0)
 * - from the north-west, 21 July 2022: "Aerial view of SoFi Stadium (July
 *   2022)" (Benoît Prieur, CC0)
 * - from the south-east, 8 September 2022: "SoFi (52372640610)" (Ron Reiring,
 *   CC BY 2.0)
 * - the east side from the street, 18 March 2021: "SoFi Stadium
 *   (51162010487)" (Thank You (21 Millions+) views, CC BY 2.0)
 * - the east side at night, 29 August 2021: "SoFi Stadium East facade"
 *   (Redspork02, CC BY-SA 4.0)
 *
 * Lettering, detail only, "SoFi", the nine-dot mark, "Stadium" three times:
 * on the roof at the north, read from the north (21 July 2022, lidar); on the
 * roof at the south-east, read from the south (19 April 2022, lidar); on the
 * east fascia (18 March 2021; lit white, 29 August 2021). The letter shapes
 * and the mark's solid and open dots follow the fascia; its place along the
 * fascia is good to about 20 m. Seat lettering: none seen from outside.
 *
 * Published: 37 columns, 302 ETFE panels, the screen's underside 122 ft above
 * the field. The photos show 31 columns; the other six are not drawn.
 *
 * Estimated: the shell's inward lean on the west and its 1.2 m thickness, the
 * two front columns' 4.6 m from the south edge (solved only to a few metres),
 * the roof's 3 m depth with the beams below it, the oval screen's size and
 * height, the decks' length and rake, the frames' spacing, the theater's
 * sides away from the plaza and its ground floor, the south front's glazing.
 *
 * Left out: pictures and film on the roof and screen (both are blank),
 * sponsors' names, stairs and ramps of the plaza, lake and its letters,
 * pylons, planting, and the office block and garage on the west.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'

type XY = [number, number]

const BEARING = 336
const ANCHOR: XY = [38.56, -33.13] // OSM outline centroid, from the bowl centroid
const Y0 = 32.6 // NAVD88 height of y = 0, the lowest ground the map draws here

// ---------------------------------------------------------------------------
// Helpers. Everything is written in metres east/north of the bowl's centroid
// and turned to the anchor frame when a triangle is stored.

const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mid = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

const T = (BEARING * Math.PI) / 180, CO = Math.cos(T), SI = Math.sin(T)
const toModel = ([x, y, z]: V3): V3 => {
  const dx = x - ANCHOR[0], dy = y - ANCHOR[1]
  return [dx * CO - dy * SI, dx * SI + dy * CO, z]
}
const turn = ([x, y, z]: V3): V3 => [x * CO - y * SI, x * SI + y * CO, z]
/** The roof's own grid: u across the field, v along it. */
const uv = ([x, y]: XY): XY => [x * CO - y * SI, x * SI + y * CO]
const en = ([u, v]: XY): XY => [u * CO + v * SI, -u * SI + v * CO]

function tri(p: Part, a: V3, b: V3, c: V3, hint: V3, ns?: V3[]) {
  const n = cross(sub(b, a), sub(c, a))
  if (Math.hypot(...n) < 1e-4) return
  const flip = dot(n, hint) < 0, N = ns?.map(turn)
  if (flip) p.tri(toModel(a), toModel(c), toModel(b), undefined, undefined, undefined, N && [N[0], N[2], N[1]])
  else p.tri(toModel(a), toModel(b), toModel(c), undefined, undefined, undefined, N)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  tri(p, a, b, c, hint)
  tri(p, a, c, d, hint)
}
/** Upright wall of a plan ring between two heights; `out` +1 faces away from the ring's middle. */
function wall(p: Part, ring: XY[], z0: number | ((q: XY) => number), z1: number | ((q: XY) => number), out = 1, closed = true) {
  const z = (f: number | ((q: XY) => number), q: XY) => (typeof f === 'number' ? f : f(q))
  const c = centre(ring)
  for (let i = 0; i < ring.length - (closed ? 0 : 1); i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], n: V3 = [b[1] - a[1], a[0] - b[0], 0]
    const s = dot(n, [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0]) < 0 ? -out : out
    quad(p, at(a, z(z0, a)), at(b, z(z0, b)), at(b, z(z1, b)), at(a, z(z1, a)), [n[0] * s, n[1] * s, 0])
  }
}
const centre = (r: XY[]): XY => [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length]
/** Flat or raked band between two rings of the same count. */
function band(p: Part, a: XY[], za: number, b: XY[], zb: number, hint: V3, closed = true) {
  for (let i = 0; i < a.length - (closed ? 0 : 1); i++) {
    const j = (i + 1) % a.length
    quad(p, at(a[i], za), at(a[j], za), at(b[j], zb), at(b[i], zb), hint)
  }
}
/** Upright prism on a convex plan, open at the bottom. */
function prism(p: Part, ring: XY[], z0: number, z1: number, under = false) {
  wall(p, ring, z0, z1)
  for (let i = 1; i + 1 < ring.length; i++) {
    tri(p, at(ring[0], z1), at(ring[i], z1), at(ring[i + 1], z1), UP)
    if (under) tri(p, at(ring[0], z0), at(ring[i], z0), at(ring[i + 1], z0), DOWN)
  }
}
/** Square bar from a to b, w wide and h deep. */
function bar(p: Part, a: V3, b: V3, w: number, h: number) {
  const s = Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.01 ? unit([a[0], a[1], 0]) : unit([b[1] - a[1], a[0] - b[0], 0]), o: V3 = [s[0] * w / 2, s[1] * w / 2, 0]
  const n = unit(cross(s, sub(b, a))), k: V3 = [n[0] * h / 2, n[1] * h / 2, n[2] * h / 2]
  const c = (q: V3, i: number, j: number) => add(add(q, o, i), k, j)
  for (const [i, j, i2, j2] of [[1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1], [-1, 1, 1, 1]])
    quad(p, c(a, i, j), c(b, i, j), c(b, i2, j2), c(a, i2, j2), add([o[0] * (i + i2), o[1] * (i + i2), 0], k, j + j2))
}

const key = (q: V3) => q.map((c) => Math.round(c * 100)).join()
/** A surface whose shared corners get one smooth normal; can be asked for its height. */
class Sheet {
  tris: { p: Part; v: V3[]; flat: boolean }[] = []
  constructor(private hint: V3, private sum = new Map<string, V3>()) {}
  add(p: Part, a: V3, b: V3, c: V3, flat = false) {
    if (Math.hypot(...cross(sub(b, a), sub(c, a))) < 1e-3) return
    this.tris.push({ p, v: [a, b, c], flat })
  }
  quad(p: Part, a: V3, b: V3, c: V3, d: V3) { this.add(p, a, b, c); this.add(p, a, c, d) }
  z([x, y]: XY): number {
    let best = NaN
    for (const { v: [a, b, c] } of this.tris) {
      if ((x > a[0] && x > b[0] && x > c[0]) || (x < a[0] && x < b[0] && x < c[0])) continue
      const d = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      if (Math.abs(d) < 1e-6) continue
      const s = ((x - a[0]) * (c[1] - a[1]) - (y - a[1]) * (c[0] - a[0])) / d, t = ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / d
      if (s < -1e-4 || t < -1e-4 || s + t > 1.0001) continue
      best = a[2] + s * (b[2] - a[2]) + t * (c[2] - a[2])
    }
    return best
  }
  /** Add this sheet's normals to the sums; sheets that share a map meet without a crease. */
  sums() {
    const { sum } = this
    const norm = (v: V3[]) => { const n = cross(sub(v[1], v[0]), sub(v[2], v[0])); return dot(n, this.hint) < 0 ? ([-n[0], -n[1], -n[2]] as V3) : n }
    for (const { v } of this.tris) for (const q of v) sum.set(key(q), add(sum.get(key(q)) ?? [0, 0, 0], norm(v)))
    return this
  }
  write() {
    const { sum } = this
    for (const { p, v, flat } of this.tris) tri(p, v[0], v[1], v[2], this.hint, flat ? undefined : v.map((q) => unit(sum.get(key(q))!)))
  }
}

// ---------------------------------------------------------------------------
// Measured plan (lidar, 1 m grid).

// The rim, clockwise from the north-east point: the canopy's outer edge (east,
// north), the edge of the glazed field inside it, then heights over y = 0 at
// the outer edge and 5, 15 and 40 % of the way in. Rows 0, 24, 45 and 61 are
// the corners: north-east point, south-east point, south-west and north-west.
const RIM: number[][] = [
  [92.8, 204.3, 76.9, 172.3, 13.4, 13.5, 14.2, 18], [93.6, 192.5, 79.8, 163.2, 15.9, 16.2, 17.2, 21.1],
  [94.5, 180.8, 81.5, 152.7, 18.4, 19, 20.2, 24.2], [97, 157.3, 85, 132.8, 25.1, 25.9, 27.8, 30.7],
  [100.9, 134.1, 89.4, 113.1, 32.1, 32.8, 33.7, 36], [106.1, 111.1, 95.2, 93.7, 37, 37, 37.8, 39.6],
  [112.3, 88.3, 102.1, 74.8, 40.6, 40.9, 41.3, 42.5], [119.4, 65.7, 109.7, 56, 43.3, 43.5, 43.8, 44.7],
  [127.4, 43.5, 117.7, 37.4, 45.1, 45.2, 45.6, 46.1], [136.2, 21.6, 126, 18.9, 46.8, 46.8, 46.9, 47.1],
  [145.6, -0, 133.8, 0.3, 47, 47, 47.3, 47.6], [155.4, -21.5, 140.9, -18.6, 47.1, 47.1, 47.2, 47.6],
  [165.6, -42.9, 148.2, -37.4, 46.1, 46.2, 46.4, 47], [176.2, -64, 156.6, -55.7, 44.6, 44.6, 44.9, 45.8],
  [187.3, -84.9, 166.1, -73.6, 42.3, 42.5, 43, 44], [198.6, -105.6, 175.9, -91.3, 39.9, 40.1, 40.7, 42.3],
  [210.1, -126.2, 185.9, -108.9, 37.1, 37.2, 38.1, 39.9], [221.8, -146.8, 195.7, -126.6, 33.6, 33.9, 34.6, 37.1],
  [233.8, -167.2, 205.4, -144.4, 29.9, 30.3, 31.3, 33.9], [245.7, -187.6, 215, -162.1, 26, 26.4, 27.5, 30.6],
  [257.6, -208, 225, -179.8, 22, 22.4, 23.6, 27.2], [269.2, -228.6, 235, -197.4, 17.8, 18.2, 19.9, 23.2],
  [280.7, -249.2, 244.9, -215.1, 14.2, 14.6, 15.8, 20], [286.4, -259.6, 248.1, -225.9, 12.5, 12.8, 14.1, 18.3],
  [292, -270, 248.2, -235, 10.8, 11, 12.4, 16.6], [282.1, -267.8, 242.2, -238.7, 12.4, 12.8, 14.3, 18.1],
  [272.1, -265.6, 233.8, -239.6, 13.9, 14.6, 16.2, 19.7], [252.3, -261.2, 217.9, -237, 18.4, 18.9, 20.2, 23.7],
  [232.4, -256.9, 202.1, -233.8, 22.3, 22.7, 24, 27.3], [212.5, -252.6, 186.3, -230.2, 26.2, 26.6, 27.6, 30.5],
  [192.7, -248.1, 170.7, -226.1, 29.9, 30.4, 31.4, 33.6], [172.9, -243.4, 155.1, -221.8, 33, 33.4, 34.5, 36.7],
  [153.2, -238.5, 139.5, -217.5, 35.6, 36.2, 37.4, 39.3], [133.5, -233.4, 123.9, -213.4, 39.3, 39.3, 39.9, 41.1],
  [113.9, -228.1, 108.3, -209.3, 40.1, 40.6, 41.8, 42.8], [94.3, -222.6, 92.7, -204.8, 43, 43.1, 43.3, 44.1],
  [74.9, -216.7, 77.4, -199.7, 44.1, 44.2, 44.3, 44.8], [55.5, -210.5, 62.3, -193.9, 44.4, 44.4, 44.5, 45.3],
  [36.3, -203.9, 47.4, -187.7, 43.6, 43.6, 44.1, 45.2], [17.2, -196.9, 32.8, -180.8, 41.8, 41.8, 42.6, 44.2],
  [-1.5, -189.1, 18.6, -173.2, 38.6, 39, 40.1, 42.9], [-19.3, -179.6, 4.8, -164.8, 33.2, 34.2, 36.9, 41.8],
  [-28, -174.6, -1.8, -160.2, 32.4, 34.2, 36.8, 41.6], [-36.1, -168.5, -8.4, -155.6, 31.8, 34.5, 35.7, 41],
  [-44.5, -162.6, -14.9, -150.8, 30.4, 32, 34.3, 40.5], [-52.5, -156.5, -21.4, -146, 23.6, 26.5, 32.5, 39.7],
  [-62.9, -141.6, -34.2, -135.6, 33.6, 34.7, 36.8, 41.2], [-73.3, -126.8, -46.7, -124.9, 33.9, 35.3, 37.3, 41.4],
  [-83.4, -111.8, -58.6, -113.6, 34.8, 36.6, 38.3, 41.8], [-92.8, -96.3, -69.8, -101.7, 36.3, 38.1, 39.5, 42.4],
  [-101.3, -80.4, -79.9, -88.8, 37.7, 38.9, 40.4, 43], [-109.2, -64.1, -89, -75.1, 38.5, 39.2, 41, 43.4],
  [-116.6, -47.6, -97, -60.8, 38.5, 39.1, 41.2, 43.7], [-123.2, -30.8, -103.8, -45.9, 37.9, 38.8, 41, 43.8],
  [-129.1, -13.7, -109.4, -30.5, 37, 38.3, 40.6, 43.7], [-134.1, 3.7, -114.2, -14.8, 36.4, 37.6, 40.1, 43.3],
  [-138.2, 21.4, -118.3, 1.1, 36, 37, 39.5, 42.8], [-141.7, 39.1, -121.3, 17.2, 35.2, 36.2, 38.6, 42.3],
  [-144.6, 57, -122.5, 33.4, 33.9, 35.2, 37.5, 42], [-146.7, 75, -121.6, 49.7, 33.1, 34.5, 36.6, 41.8],
  [-147.7, 93, -118.8, 65.8, 33, 34.3, 36.3, 41.7], [-147.5, 111, -114.8, 81.7, 26, 29.5, 35.8, 42.6],
  [-144.4, 113.9, -113.5, 83.9, 31.8, 34.3, 38, 43.1], [-140.8, 115, -111.8, 86.7, 35.6, 37.3, 39.7, 44.1],
  [-135.5, 115.7, -109.3, 90.9, 39.6, 40.7, 42.3, 45.4], [-129.7, 116.2, -106.4, 95.7, 43.1, 43.1, 44.4, 46.5],
  [-113.5, 125.1, -96, 108.2, 46.7, 46.7, 47.2, 48.1], [-97.4, 134.3, -84.8, 119.9, 48, 48, 48.2, 48.7],
  [-81.3, 143.5, -72.4, 130.2, 48.1, 48.1, 48.3, 48.6], [-65.1, 152.5, -58.9, 139.1, 47.5, 47.5, 47.6, 48],
  [-48.5, 160.8, -44.5, 146.8, 46.5, 46.5, 46.6, 46.9], [-31.7, 168.5, -29.8, 153.8, 44.7, 44.7, 45, 45.4],
  [-14.5, 175.5, -14.8, 160.2, 42.4, 42.4, 42.6, 43.2], [2.9, 181.8, 0.4, 166.1, 39.1, 39.1, 39.5, 40.3],
  [20.6, 187.4, 15.9, 171.2, 35.3, 35.3, 35.8, 36.9], [38.5, 192.3, 31.6, 175.5, 30.4, 30.7, 31.2, 32.7],
  [56.5, 196.7, 47.4, 178.6, 24.8, 24.8, 25.8, 27.8], [74.6, 200.7, 63.4, 180.4, 18.1, 18.5, 19.6, 22.6],
  [83.7, 202.5, 70.9, 177.7, 15.8, 16, 16.9, 20.3],
]
const NE = 0, SE = 24, SW = 45, NW = 61

// The field's height over y = 0 every 18.3 m of the roof's grid, along u from
// -146.4 and along v from -353.2, without the raised panels.
const CELL = 18.3, U0 = -146.4, V0 = -353.2
const DOME: number[][] = [
  [33, 33, 33, 25.2, 22.5, 24.4, 27.5, 28.8, 27.6, 24.8, 21.2, 17.2, 16, 16.2, 16.5, 14.7, 14.1, 12.7],
  [44.4, 44.4, 39.7, 33.8, 28.9, 27, 28, 29.6, 29.9, 28.6, 26.5, 23.1, 22.2, 21.4, 19.8, 21, 18.4, 14.7],
  [42.9, 42.3, 41.1, 38.4, 34.9, 31.9, 30.6, 31.1, 32, 31.9, 30.8, 28.7, 27.4, 26.1, 27.3, 26, 21.2, 15.7],
  [39.3, 39.8, 40.2, 39.7, 38.3, 36.4, 34.6, 33.8, 34.1, 34.8, 34.4, 33.4, 32.1, 32.5, 31.4, 28.9, 23.2, 18.6],
  [34.6, 37.1, 38.7, 39.5, 39.6, 39.1, 38.3, 37.3, 36.9, 37.4, 38, 37.3, 37.2, 36.3, 34.7, 31.6, 25.3, 19.5],
  [27.9, 33.9, 36.8, 39, 40.1, 40.5, 40.6, 40.5, 40.3, 40, 41.1, 41.1, 40.8, 39.5, 37.5, 33.9, 27.5, 20.8],
  [20.5, 29.9, 34.8, 38.1, 40.3, 41.6, 42.2, 42.6, 42.7, 43.6, 43.8, 43.9, 43.4, 42.2, 40, 36.1, 29, 22.7],
  [15.1, 25.5, 32.8, 37.1, 40.2, 42.4, 43.5, 44.3, 45.1, 45.4, 45.6, 45.6, 45.2, 44.2, 42.1, 38.2, 31.4, 24.4],
  [13.9, 22.2, 30.8, 36.4, 40.4, 43.1, 44.9, 45.9, 46.5, 46.9, 47, 47, 46.7, 45.8, 43.7, 40.1, 36.1, 29.8],
  [15.8, 21.8, 29.1, 36.4, 40.8, 44, 46.5, 47.6, 48.1, 48.3, 48.2, 48.1, 47.8, 46.9, 44.9, 41.7, 38.7, 35.5],
  [17.7, 23.8, 29.4, 36.6, 41.6, 46.3, 48.2, 49.3, 49.7, 49.6, 49.4, 49.2, 48.7, 47.7, 45.8, 43.1, 40.5, 38],
  [18, 25.8, 32, 37, 44.9, 47.9, 49.8, 50.6, 50.9, 50.9, 50.4, 50, 49.3, 48.2, 46.6, 44.3, 42.1, 40],
  [18.1, 25.2, 34.6, 41.4, 46.8, 49.3, 50.6, 51.4, 51.7, 51.6, 51.1, 50.5, 49.7, 48.7, 47.2, 45.4, 43.6, 41.9],
  [22, 27.8, 34.1, 44.7, 47.7, 49.6, 51.3, 52.3, 52.4, 52.5, 52.2, 51.2, 50, 49.1, 48, 46.4, 44.9, 43.7],
  [26.4, 32.6, 39.1, 45.7, 48.3, 50.4, 51.9, 53.3, 53.2, 53.6, 53.1, 51.9, 50.8, 49.3, 48.2, 47.1, 46, 44.9],
  [33.4, 38.5, 42.8, 46.1, 48.6, 50.6, 52.1, 53.2, 53.6, 53.7, 53.2, 52.4, 51.2, 49.6, 48.3, 47.5, 46.4, 45.6],
  [31.6, 40.4, 45, 47, 49.4, 50.9, 52.4, 53.4, 53.8, 53.9, 53.4, 52.6, 51.4, 50, 48.4, 47.6, 46.5, 45.4],
  [28.1, 36.3, 46, 47.4, 49.6, 51.2, 52.6, 53.6, 54.1, 54, 53.5, 52.7, 51.6, 50.2, 49, 47.4, 46, 44.7],
  [29.7, 38, 46.4, 47.9, 50, 51.4, 52.8, 53.7, 54.1, 54.1, 53.5, 52.7, 51.5, 50, 48.9, 46.8, 45, 43.3],
  [31.3, 39.2, 46.5, 47.9, 50, 51.6, 52.8, 53.7, 54, 53.9, 53.3, 52.4, 51.3, 49.7, 48.5, 45.9, 43.6, 41.6],
  [30.9, 39.3, 46.6, 48, 50.1, 51.5, 52.7, 53.5, 53.8, 53.6, 52.9, 52, 50.7, 48.9, 47.7, 44.8, 42.3, 39.7],
  [30.2, 37.5, 46.6, 47.8, 49.8, 51.3, 52.4, 53.2, 53.4, 53.2, 52.4, 51.3, 50.1, 48.2, 46.8, 43.5, 40.5, 37.7],
  [34.2, 42.1, 46.1, 47.6, 49.5, 50.9, 52, 52.7, 52.9, 52.5, 51.7, 50.4, 49.1, 47.1, 45.1, 41.8, 38.4, 34.8],
  [37.1, 41.3, 44.7, 47, 49, 50.5, 51.5, 52.2, 52.2, 51.8, 50.8, 49.4, 48.2, 46.2, 43.8, 39.9, 35.4, 29.5],
  [31.5, 36.6, 41.7, 46.5, 48.6, 50.1, 51, 51.6, 51.5, 51, 49.8, 48.4, 46.7, 44.8, 42.4, 37.5, 30.8, 24.2],
  [28.1, 32.5, 37.4, 46.1, 48.1, 49.6, 50.7, 50.8, 50.5, 50, 48.7, 47.3, 45.3, 43.1, 40, 34.8, 28.1, 21.7],
  [25.4, 30.6, 38.5, 43.5, 48.1, 49.1, 50, 50.1, 49.5, 48.8, 47.4, 45.5, 43.6, 41.1, 37.1, 32, 25.4, 19.2],
  [25.5, 31.4, 35.6, 39.2, 46, 48.8, 49.3, 49.1, 48.4, 47.4, 45.9, 44.1, 41.8, 38.4, 34.2, 28.9, 22.1, 12.6],
  [24.9, 28.2, 31.8, 38.9, 45.4, 46.4, 48.1, 48.4, 48.1, 47.2, 45.6, 43.3, 40.4, 36.4, 31.3, 24.3, 19, 10.6],
]
function dome(p: XY): number {
  const [u, v] = uv(p), a = (u - U0) / CELL, b = (v - V0) / CELL, i = Math.floor(a), j = Math.floor(b)
  const k = (m: number, n: number) => DOME[Math.min(DOME.length - 1, Math.max(0, m))][Math.min(DOME[0].length - 1, Math.max(0, n))]
  const cr = (q: number[], t: number) => 0.5 * (2 * q[1] + (q[2] - q[0]) * t + (2 * q[0] - 5 * q[1] + 4 * q[2] - q[3]) * t * t + (3 * q[1] - q[0] - 3 * q[2] + q[3]) * t ** 3)
  return cr([-1, 0, 1, 2].map((m) => cr([-1, 0, 1, 2].map((n) => k(j + m, i + n)), a - i)), b - j)
}

// The skirt's lower edge on the west side, height over y = 0 by north: solved
// on the aerial from the west. 0 is a foot, run down into the ground.
const SKIRT: XY[] = [[-157, 0], [-150, 0], [-147, 4.2], [-141, 7.5], [-130, 12.8], [-119, 17.3], [-108, 21.2], [-100, 24.6], [-68, 30.2], [-46, 31.2],
  [-19, 30.9], [5, 30.2], [20, 28.1], [35, 25.9], [45, 23.8], [59, 19.8], [72, 15.6], [84, 12.7], [95, 10.2], [102, 6.5], [108, 0], [150, 0]]
/** The north-west lip beyond the roof's corner: plan and height of its upper edge. */
const LIP: V3[] = [[-147.6, 118, 23.6], [-147.6, 126, 19.4], [-147.3, 134, 14.4], [-147, 141.5, 9.4]]

// The same edge where the shell curls round the south-west foot, by east,
// traced on the aerial from the south.
const CURL: XY[] = [[-60, 0], [-43.5, 0], [-42.4, 7.2], [-40, 12.8], [-37.4, 17.5], [-33, 22.4], [-26.9, 27.2], [-19.5, 31.6], [-10.8, 34.8], [40, 40]]

// The bowl (OSM way/860635712), its centroid at the origin.
const BOWL: XY[] = [
  [-62.5, 138.9], [-72.7, 133.6], [-80.4, 128.2], [-87.6, 122.4], [-94.1, 116.0], [-101.2, 107.8], [-107.7, 97.0], [-112.8, 86.1],
  [-118.1, 73.5], [-121.6, 61.0], [-123.7, 49.3], [-124.9, 38.1], [-125.3, 27.8], [-125.2, 17.6], [-124.3, 7.8], [-122.9, -1.9],
  [-121.4, -11.0], [-119.2, -20.0], [-116.5, -28.8], [-113.3, -37.4], [-109.8, -46.0], [-105.9, -54.3], [-101.8, -62.3], [-97.2, -70.3],
  [-92.2, -78.2], [-87.0, -85.9], [-81.0, -93.5], [-74.9, -100.5], [-67.7, -108.2], [-60.2, -115.6], [-43.9, -126.4], [-26.7, -136.1],
  [-2.5, -145.6], [7.4, -147.2], [17.6, -148.4], [27.4, -148.2], [37.2, -147.4], [46.0, -145.5], [54.9, -143.1], [63.5, -139.5],
  [71.7, -135.1], [78.8, -130.7], [86.8, -124.3], [94.9, -116.4], [100.4, -109.9], [105.3, -102.5], [111.1, -92.8], [115.6, -79.6],
  [120.1, -66.3], [122.1, -57.2], [123.6, -48.0], [124.2, -37.8], [124.4, -27.6], [123.7, -17.8], [122.8, -7.9], [121.1, 1.3],
  [119.0, 10.5], [114.7, 28.5], [107.9, 45.9], [99.6, 62.2], [95.1, 70.1], [90.0, 77.9], [84.6, 85.5], [78.6, 92.9],
  [72.1, 100.9], [66.1, 107.1], [58.4, 113.6], [50.3, 119.7], [40.7, 126.4], [30.5, 132.4], [18.6, 138.0], [6.1, 142.3],
  [-5.6, 145.0], [-17.6, 146.4], [-27.9, 146.5], [-38.1, 145.7], [-47.2, 144.1], [-56.0, 141.3],
]
// Compression ring and the seam where the glazing ends on the south-east.
const RING: XY[] = [[-51.4, 143.3], [-29.8, 145.7], [-8.1, 145], [11.9, 140.7], [31.9, 132.7], [51.9, 120], [68.6, 105], [85.2, 83.3], [100.2, 56.7], [111.9, 33.3],
  [120.2, 10], [124.6, -13.3], [125.9, -33.3], [123.6, -56.7], [118.6, -76.7], [110.2, -96.7], [98.6, -113.3], [78.6, -133.3], [58.6, -145], [38.6, -149.3],
  [18.6, -149.3], [-1.4, -146.7], [-21.4, -140], [-39.8, -130], [-56, -116], [-73, -100], [-89, -79], [-101, -57], [-111, -33], [-118, -10], [-121.6, 15], [-121, 45], [-113, 70], [-101, 92], [-86, 113], [-69, 131]]
const OPAQUE: XY[] = [[195.2, -125], [197, -136.7], [195.9, -153.3], [188.6, -173.3], [175.2, -193.3], [155.2, -210], [139.6, -217.3]]
/** Openable roof panels, centre in cells of the grid (u, v). */
const VENTS: XY[] = [[-27.45, 113.4], [-64.05, 95.1], [-82.35, 58.5], [-82.35, 21.9], [-82.35, -14.7], [-82.35, -51.3], [-64.05, -87.9], [-27.45, -106.2],
  [27.45, -106.2], [64.05, -87.9], [82.35, -51.3], [82.35, -14.7], [82.35, 21.9], [82.35, 58.5], [64.05, 95.1], [27.45, 113.4]]
/** Raised louvre strips along the ring: outer edge, inner edge. */
const LOUVRES: [XY[], XY[]][] = [
  [[[-121, 19], [-117, -10], [-114.7, -30], [-111, -47], [-98, -74], [-71, -100]], [[-121, 19], [-111, -10], [-104.5, -30], [-98.5, -47], [-86.3, -73], [-71, -100]]],
  [[[65, 105], [87, 81], [103.2, 54.7], [115, 26.7], [121.5, -10]], [[65, 105], [79.5, 82.5], [94, 53], [108.7, 23], [121.5, -10]]],
]
// Columns whose feet and tops two aerials fix (south; the two at the edge set
// 4.6 m inside it like the other rows), and the rows the photos count (north, east).
const SOUTH: XY[] = [[-4, -162], [31, -183.4], [48.4, -203.2], [46, -160], [120, -225], [78.7, -144.3]]
const NORTH_E = [-114, -98, -81, -65, -48, -32, -15, 1.5, 18, 34, 50]
const EAST_N = Array.from({ length: 14 }, (_, k) => -62.3 + 17.3 * k)
// The YouTube Theater's walls: foot and top of each corner, clockwise from the west end of the plaza front.
const THEATER: [XY, XY][] = [[[136.5, -231], [144, -231]], [[131, -221], [139.5, -221]], [[142, -211], [146, -211]], [[166, -200], [166, -200]], [[184, -182], [184, -182]], [[192, -160], [192, -160]],
  [[203, -139], [203, -139]], [[222, -166], [222, -166]], [[240, -199], [240, -199]], [[250, -222], [250, -222]], [[251, -238], [251, -238]], [[241, -250.5], [241, -250.5]],
  [[222, -248], [222, -248]], [[200, -243.5], [200, -243.5]], [[177, -238.8], [177, -238.8]], [[150, -233.5], [150, -233.5]]]

// ---------------------------------------------------------------------------

type Node = { p: XY; q: XY; z: number[]; s: number }

function build(detail: boolean) {
  const etfe = new Part(), row = new Part(), alu = new Part(), stone = new Part(), win = new Part(), grey = new Part(), sign = new Part()

  // --- Rim nodes: the measured rows, plus every place where the field's edge
  // crosses the panel grid, so that roof, rim and soffit share their corners.
  const du = detail ? CELL / 2 : CELL, RISE = 6.1
  const vs: number[] = []
  for (let k = 0; k <= 40; k++) { vs.push(V0 + k * CELL); if (detail) vs.push(V0 + k * CELL + RISE) }
  const us = Array.from({ length: Math.round((24 * CELL) / du) }, (_, k) => U0 - 2 * CELL + k * du)
  const cuts = (a: XY, b: XY) => {
    const A = uv(a), B = uv(b), t: number[] = []
    for (const u of us) { const s = (u - A[0]) / (B[0] - A[0]); if (s > 0.004 && s < 0.996) t.push(s) }
    for (const v of vs) { const s = (v - A[1]) / (B[1] - A[1]); if (s > 0.004 && s < 0.996) t.push(s) }
    return t.sort((x, y) => x - y).filter((s, i, l) => !i || s - l[i - 1] > 1e-6)
  }
  const nodes: Node[] = []
  for (let i = 0; i < RIM.length; i++) {
    const a = RIM[i], b = RIM[(i + 1) % RIM.length]
    const extra = [OPAQUE[0], OPAQUE[OPAQUE.length - 1]].flatMap((o) => {
      const dx = b[2] - a[2], dy = b[3] - a[3], t = ((o[0] - a[2]) * dx + (o[1] - a[3]) * dy) / (dx * dx + dy * dy)
      return t > 0.01 && t < 0.99 && Math.hypot(a[2] + dx * t - o[0], a[3] + dy * t - o[1]) < 6 ? [t] : []
    })
    const ts = [0, ...cuts([a[2], a[3]], [b[2], b[3]]), ...extra].sort((x, y) => x - y)
    for (const t of ts) nodes.push({ p: [mix(a[0], b[0], t), mix(a[1], b[1], t)], q: [mix(a[2], b[2], t), mix(a[3], b[3], t)], z: [4, 5, 6, 7].map((k) => mix(a[k], b[k], t)), s: i + t })
  }
  const N = nodes.length
  const inward = (n: Node): XY => { const l = Math.hypot(n.q[0] - n.p[0], n.q[1] - n.p[1]); return [(n.q[0] - n.p[0]) / l, (n.q[1] - n.p[1]) / l] }

  // --- The field: the grid's cells cut by the field's edge.
  const relief = (p: XY) => { // the middle rows arch up and drop to the next
    if (!detail) return 0
    const [u, v] = uv(p), f = (((v - V0) / CELL) % 1 + 1) % 1
    if (Math.abs(u) > 47 || v < -95 || v > 106) return 0
    return 0.55 * (f < 1 / 3 ? f * 3 : (1 - f) * 1.5)
  }
  const roofZ = (p: XY) => dome(p) + relief(p)
  const near = (o: XY) => nodes.reduce((b, n, i) => (Math.hypot(n.q[0] - o[0], n.q[1] - o[1]) < Math.hypot(nodes[b].q[0] - o[0], nodes[b].q[1] - o[1]) ? i : b), 0)
  const o0 = near(OPAQUE[0]), o1 = near(OPAQUE[OPAQUE.length - 1])
  const chain: XY[] = []
  const arc: XY[] = [nodes[o0].q, ...OPAQUE.slice(1, -1), nodes[o1].q]
  for (let i = 0; i + 1 < arc.length; i++) for (const t of [0, ...cuts(arc[i], arc[i + 1])]) chain.push(mid(arc[i], arc[i + 1], t))
  chain.push(nodes[o1].q)
  const Q = nodes.map((n) => n.q)
  const glazed = [...Q.slice(o1), ...Q.slice(0, o0), ...chain.slice(0, -1)], white = [...Q.slice(o0, o1), ...chain.slice(1).reverse()]

  function field(sheet: Sheet, poly: XY[], part: (j: number) => Part, z: (p: XY) => number, U: number[], V: number[], flat: (c: XY) => boolean) {
    const P = poly.map(uv)
    let area = 0
    for (let i = 0; i + 1 < U.length; i++) for (let j = 0; j + 1 < V.length; j++) {
      let r = P
      for (const [ax, lim, s] of [[0, U[i], 1], [0, U[i + 1], -1], [1, V[j], 1], [1, V[j + 1], -1]]) {
        const out: XY[] = [], d = (q: XY) => { const e = (q[ax] - lim) * s; return Math.abs(e) < 1e-5 ? 0 : e }
        r.forEach((a, k) => {
          const b = r[(k + 1) % r.length], da = d(a), db = d(b)
          if (da >= 0) out.push(a)
          if (da * db < 0) out.push(mid(a, b, da / (da - db)))
        })
        r = out
        if (r.length < 3) break
      }
      r = r.filter((q, k) => { const o = r[(k + r.length - 1) % r.length]; return Math.hypot(q[0] - o[0], q[1] - o[1]) > 1e-4 })
      if (r.length < 3) continue
      const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      const A = r.reduce((s, q, k) => { const n = r[(k + 1) % r.length]; return s + q[0] * n[1] - q[1] * n[0] }, 0) / 2
      if (Math.abs(A) < 1e-3) continue
      if (A < 0) r.reverse()
      area += Math.abs(A)
      const m = centre(r)
      const put = (a: XY, b: XY, c: XY) => { const [x, y, w] = [a, b, c].map((g) => { const e = en(g); return at(e, z(e)) }); sheet.add(part(j), x, y, w, flat(m)) }
      const left = [...r]
      while (left.length > 3) { // ear clipping, best-shaped ear first
        let best = -1, score = -1
        left.forEach((b, k) => {
          const a = left[(k + left.length - 1) % left.length], c = left[(k + 1) % left.length], s = cr(a, b, c)
          if (s < 1e-6 || left.some((q) => q !== a && q !== b && q !== c && cr(a, b, q) > -1e-7 && cr(b, c, q) > -1e-7 && cr(c, a, q) > -1e-7)) return
          const w = s / Math.max((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, (c[0] - b[0]) ** 2 + (c[1] - b[1]) ** 2, (a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2)
          if (w > score) { score = w; best = k }
        })
        if (best < 0) break
        put(left[(best + left.length - 1) % left.length], left[best], left[(best + 1) % left.length])
        left.splice(best, 1)
      }
      if (left.length === 3) put(left[0], left[1], left[2])
    }
    const whole = Math.abs(P.reduce((s, q, k) => { const n = P[(k + 1) % P.length]; return s + q[0] * n[1] - q[1] * n[0] }, 0) / 2)
    if (Math.abs(area - whole) > 2) throw new Error(`field cut badly: ${area} of ${whole}`)
  }
  const shell = new Map<string, V3>(), top = new Sheet(UP, shell), soffit = new Sheet(DOWN)
  // Low: every other row of panels a shade lighter. Detail: the real joints.
  field(top, glazed, (j) => (detail || j % 2 ? etfe : row), roofZ, us, vs, (c) => detail && Math.abs(c[0]) < 50 && c[1] > -95 && c[1] < 106)
  field(top, white, () => alu, roofZ, us, vs, () => false)
  const DEEP = 3
  const cu = us.filter((_, k) => !detail || k % 2 === 0), cv = vs.filter((_, k) => !detail || k % 2 === 0)
  field(soffit, glazed, () => etfe, (p) => dome(p) - DEEP, cu, cv, () => false)
  field(soffit, white, () => alu, (p) => dome(p) - DEEP, cu, cv, () => false)

  // --- Rim, fascia and soffit.
  const west = (n: Node) => n.s >= SW - 5 && n.s <= NW
  const fascia = (n: Node) => (n.s < SE || n.s > NW ? 3.8 : Math.max(1.6, 3.8 - (n.s - SE) * 0.3))
  const over = (n: Node, k: number): V3 => (k === 4 ? at(n.q, roofZ(n.q)) : at(mid(n.p, n.q, [0, 0.05, 0.15, 0.4][k]), n.z[k]))
  const low = (n: Node, k: number): V3 => {
    if (k === 0) { const i = inward(n); return west(n) ? [n.p[0] + i[0] * 1.2, n.p[1] + i[1] * 1.2, n.z[0] - 0.3] : at(n.p, n.z[0] - fascia(n)) }
    return k === 4 ? at(n.q, dome(n.q) - DEEP) : at(mid(n.p, n.q, [0, 0.05, 0.15, 0.4][k]), Math.min(n.z[k] - DEEP, west(n) ? 99 : n.z[k] - DEEP))
  }
  const overRings = detail ? [0, 1, 2, 3, 4] : [0, 2, 3, 4], lowRings = detail ? [0, 2, 3, 4] : [0, 2, 4]
  for (let i = 0; i < N; i++) {
    const a = nodes[i], b = nodes[(i + 1) % N]
    for (let r = 0; r + 1 < overRings.length; r++) top.quad(alu, over(a, overRings[r]), over(b, overRings[r]), over(b, overRings[r + 1]), over(a, overRings[r + 1]))
    for (let r = 0; r + 1 < lowRings.length; r++) soffit.quad(alu, low(a, lowRings[r]), low(b, lowRings[r]), low(b, lowRings[r + 1]), low(a, lowRings[r + 1]))
    if (west(a) && west(b)) continue
    const o = inward(a), h: V3 = [-o[0], -o[1], 0]
    quad(alu, over(a, 0), over(b, 0), low(b, 0), low(a, 0), h)
  }
  soffit.sums().write()

  // --- The skirt: rolled in under the roof's west edge, down to two feet.
  {
    const lower = (n: number, T = SKIRT) => { const k = T.findIndex((q, i) => i && q[0] >= n), a = T[k - 1], b = T[k]; return mix(a[1], b[1], (n - a[0]) / (b[0] - a[0])) }
    const J = detail ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1]
    type Sec = { o: V3[]; i: V3[] }
    const section = (p: XY, z: number, d: XY, first?: V3, south = false, thick = 1.2): Sec => {
      const zl = Math.min(south ? lower(p[0], CURL) : lower(p[1]), z - 1), k = south ? 0.003 : p[1] > 90 ? 0.003 : p[1] < 0 ? 0.013 : mix(0.013, 0.003, p[1] / 90)
      const o = J.map((t): V3 => { const h = (z - zl) * t, w = Math.min(6, k * h * h); return [p[0] + d[0] * w, p[1] + d[1] * w, z - h] })
      const i = o.map((q): V3 => [q[0] + d[0] * thick, q[1] + d[1] * thick, q[2]])
      if (first) i[0] = first
      return { o, i }
    }
    const secs = nodes.filter(west).map((n) => section(n.p, n.z[0], inward(n), low(n, 0), n.s < SW))
    const lip = LIP.map((q, i) => section([q[0], q[1]], q[2], [1, 0], undefined, false, [2.4, 3.2, 3, 1.6][i]))
    const all = [...secs, ...lip], outer = new Sheet([-1, -0.6, 0.05], shell), inner = new Sheet([1, 0.6, -0.05])
    for (let s = 0; s + 1 < all.length; s++) {
      const a = all[s], b = all[s + 1]
      for (let j = 0; j + 1 < J.length; j++) {
        outer.quad(alu, a.o[j], b.o[j], b.o[j + 1], a.o[j + 1])
        inner.quad(alu, a.i[j], b.i[j], b.i[j + 1], a.i[j + 1])
      }
      const e = J.length - 1
      quad(alu, a.o[e], b.o[e], b.i[e], a.i[e], DOWN)
      if (s >= secs.length - 1) quad(alu, a.o[0], b.o[0], b.i[0], a.i[0], UP)
    }
    for (const [c, h] of [[all[0], [1, -0.4, 0]], [all[all.length - 1], [0, 1, 0]]] as [Sec, V3][])
      for (let j = 0; j + 1 < J.length; j++) quad(alu, c.o[j], c.o[j + 1], c.i[j + 1], c.i[j], h)
    top.sums()
    outer.sums().write()
    top.write()
    inner.sums().write()
    // the one post the aerial shows in the opening
    if (detail) prism(alu, disc([-116, -4], 0.7, 8), 0, soffit.z([-116, -4]) + 0.4)
  }

  // --- Joints, vents, louvres, the compression ring.
  const drape = (p: Part, line: XY[], w: number, z: (q: XY) => number, lift: number, closed = false, tilt = false, solid = false) => {
    const L = closed ? [...line, line[0]] : line
    const side = L.map((q, i): XY => {
      const a = L[i ? i - 1 : closed ? L.length - 2 : 0], b = L[i + 1 < L.length ? i + 1 : closed ? 1 : i], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [((b[1] - a[1]) / l) * w / 2, (-(b[0] - a[0]) / l) * w / 2]
    })
    for (let i = 0; i + 1 < L.length; i++) {
      const c = (k: number, s: number): V3 => { const q: XY = [L[k][0] + side[k][0] * s, L[k][1] + side[k][1] * s]; return at(q, z(tilt ? q : L[k]) + lift * (tilt ? 1 + 0.4 * s : 1)) }
      quad(p, c(i, 1), c(i + 1, 1), c(i + 1, -1), c(i, -1), UP)
      if (solid) for (const m of [1, -1]) quad(p, c(i, m), c(i + 1, m), add(c(i + 1, m), UP, -0.8), add(c(i, m), UP, -0.8), [side[i][0] * m, side[i][1] * m, 0])
      if (solid) for (const [k, o] of [[i, i - 1], [i + 1, i + 2]]) if (o < 0 || o === L.length) {
        const e = k === i ? i + 1 : i
        quad(p, c(k, 1), c(k, -1), add(c(k, -1), UP, -0.8), add(c(k, 1), UP, -0.8), [L[k][0] - L[e][0], L[k][1] - L[e][1], 0])
      }
    }
  }
  const dense = (l: XY[], step: number) => l.slice(1).flatMap((b, i) => { const a = l[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step); return Array.from({ length: n }, (_, k) => mid(a, b, k / n)) }).concat([l[l.length - 1]])
  const has = (poly: XY[], [x, y]: XY) => { let c = false; poly.forEach(([x1, y1], i) => { const [x2, y2] = poly[(i + poly.length - 1) % poly.length]; if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) c = !c }); return c }
  const inset = (r: XY[], d: number) => r.map(([x, y]): XY => { const k = 1 - d / Math.hypot(x, y); return [x * k, y * k] })
  const loop = [...RING, RING[0]]
  if (detail) {
    const grid = (lines: number[], other: number[], ax: 0 | 1, step: number) => {
      for (const s of lines) for (let k = 0; k + step < other.length; k += step) {
        const g = (o: number): XY => en(ax ? [o, s] : [s, o]), e = [g(other[k]), g(other[k + step])], h = e.map((q) => has(glazed, q))
        if (!h[0] && !h[1]) continue
        if (!h[0] || !h[1]) { // run on to the field's edge
          const i = h[0] ? 0 : 1; let lo = 0, hi = 1
          for (let m = 0; m < 14; m++) { const t = (lo + hi) / 2; if (has(glazed, mid(e[i], e[1 - i], t))) lo = t; else hi = t }
          e[1 - i] = mid(e[i], e[1 - i], lo)
        }
        drape(grey, e, 0.5, roofZ, 0.24)
      }
    }
    grid(cu, vs, 0, 1)
    grid(cv, us, 1, 1)
    const seam = (q: XY) => { const z = top.z(q); return Number.isNaN(z) ? dome(q) : z }
    drape(grey, nodes.map((n) => mid(n.q, n.p, 0.02)), 0.9, seam, 0.22, true, true)
    drape(grey, dense(OPAQUE.map((q, i) => (i ? q : arc[0])), 9), 0.6, seam, 0.24, false, false, true)
    // the ring's seam shows only where it runs clear of the field's edge
    drape(grey, dense(loop.slice(0, 24), 9).filter((q) => has(glazed, q)), 0.6, seam, 0.24, false, false, true)
    for (const c of VENTS) {
      const h = CELL / 2 - 0.5, r = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => en([c[0] + a, c[1] + b])), z = (q: XY) => dome(q) + 0.95
      wall(grey, r, (q) => dome(q) - 0.4, z)
      quad(etfe, at(r[0], z(r[0])), at(r[1], z(r[1])), at(r[2], z(r[2])), at(r[3], z(r[3])), UP)
      for (const s of [-1, 1]) for (const d of [-6.6, -2.2, 2.2, 6.6]) {
        const l = [en([c[0] + s * (h + 1.2), c[1] + d]), en([c[0] + s * (h + 8), c[1] + d])] as XY[]
        if (l.every((q) => has(glazed, q))) drape(grey, dense(l, 1.8), 0.45, seam, 0.27)
      }
    }
    for (const [a, b] of LOUVRES) {
      const A = curve(a, 4), B = curve(b, 4), z = (q: XY) => seam(q) + 1.1
      for (const [l, h] of [[A, 1], [B, -1]] as [XY[], number][]) for (let i = 0; i + 1 < l.length; i++) {
        const p = l[i], q = l[i + 1], o: V3 = [p[0] * h, p[1] * h, 0]
        quad(alu, at(p, seam(p) - 0.3), at(q, seam(q) - 0.3), at(q, z(q)), at(p, z(p)), o)
      }
      const rows = [0, 0.2, 0.4, 0.7, 1].map((t) => A.map((q, i) => mid(q, B[i], t)))
      for (const [l, m] of rows.slice(1).map((m, i) => [rows[i], m])) for (let i = 0; i + 1 < l.length; i++) quad(etfe, at(l[i], z(l[i])), at(l[i + 1], z(l[i + 1])), at(m[i + 1], z(m[i + 1])), at(m[i], z(m[i])), UP)
    }
    // below: the ring's box girder and the net of beams and cables, one line per panel joint
    const under = (q: XY) => { const z = soffit.z(q); return Number.isNaN(z) ? dome(q) - DEEP : z }
    const g0 = RING, g1 = inset(RING, 3)
    wall(alu, g0, (q) => under(q) - 2.4, (q) => under(q) + 0.5); wall(alu, g1, (q) => under(q) - 2.4, (q) => under(q) + 0.5, -1)
    g0.forEach((a, i) => { const j = (i + 1) % g0.length; quad(alu, at(a, under(a) - 2.4), at(g0[j], under(g0[j]) - 2.4), at(g1[j], under(g1[j]) - 2.4), at(g1[i], under(g1[i]) - 2.4), DOWN) })
    const net = (lines: number[], other: number[], ax: 0 | 1, d: number) => {
      for (const s of lines) for (let k = 0; k + 1 < other.length; k++) {
        const g = (o: number): XY => en(ax ? [o, s] : [s, o]), a = g(other[k]), b = g(other[k + 1])
        if (!has(glazed, a) || !has(glazed, b)) continue
        const n = en(ax ? [0, 1] : [1, 0]), P = (q: XY, i: number, z: number): V3 => [q[0] + n[0] * i, q[1] + n[1] * i, under(q) + z]
        quad(grey, P(a, 0.3, 0.1), P(b, 0.3, 0.1), P(b, 0, d), P(a, 0, d), [n[0], n[1], 0])
        quad(grey, P(a, -0.3, 0.1), P(b, -0.3, 0.1), P(b, 0, d), P(a, 0, d), [-n[0], -n[1], 0])
        for (const [q, o, z] of [[a, b, other[k - 1]], [b, a, other[k + 2]]] as [XY, XY, number | undefined][]) // close a beam's free end
          if (z === undefined || !has(glazed, g(z))) tri(grey, P(q, 0.3, 0.1), P(q, -0.3, 0.1), P(q, 0, d), [q[0] - o[0], q[1] - o[1], 0])
      }
    }
    net(cu, cv, 0, -1.1)
    net(cv, cu, 1, -0.8)
  } else {
    drape(alu, dense(loop.slice(0, 24), 9).filter((q) => has(glazed, q)), 2.4, (q) => top.z(q), 0.35, false, false, true)
  }

  // --- Columns: blades set square to the canopy's edge on the north and
  // east, near-round on the south plaza.
  const under = (q: XY) => { const z = soffit.z(q); return Number.isNaN(z) ? dome(q) - DEEP : z }
  const column = (c: XY, n: XY, long: number, short: number) => {
    const m = detail ? 14 : 8, k = (long - short) / 2
    const r = Array.from({ length: m }, (_, i): XY => {
      const a = ((i + 0.5) / m) * 2 * Math.PI, x = Math.cos(a) * short / 2 + Math.sign(Math.cos(a)) * k, y = Math.sin(a) * short / 2
      return [c[0] + n[0] * x - n[1] * y, c[1] + n[1] * x + n[0] * y]
    })
    wall(alu, r, 0, (q) => under(q) + 0.35)
  }
  const edgeAt = (ax: 0 | 1, v: number, from: number, to: number) => {
    for (let i = from; i !== to; i = (i + 1) % RIM.length) {
      const a = RIM[i], b = RIM[(i + 1) % RIM.length], t = (v - a[ax]) / (b[ax] - a[ax])
      if (t >= 0 && t <= 1) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return { p: [mix(a[0], b[0], t), mix(a[1], b[1], t)] as XY, n: [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] as XY } }
    }
    throw new Error('no edge there')
  }
  for (const [ax, list, from, to] of [[0, NORTH_E, NW, NE], [1, EAST_N, NE, SE]] as [0 | 1, number[], number, number][]) for (const v of list) {
    const { p, n } = edgeAt(ax, v, from, to)
    column([p[0] + n[0] * 4.6, p[1] + n[1] * 4.6], n, 6.4, 4)
  }
  for (const c of SOUTH) column(c, [1, 0], 6.2, 5.6)

  // --- The bowl: what the open sides show of it from the street, and a plain
  // stand below that, kept above the ground the map draws in the pit.
  {
    const per = BOWL.map((q, i) => { const n = BOWL[(i + 1) % BOWL.length]; return Math.hypot(n[0] - q[0], n[1] - q[1]) })
    const total = per.reduce((s, l) => s + l, 0)
    const along = (s: number): XY => { let i = 0; s = ((s % total) + total) % total; while (s > per[i]) s -= per[i++]; return mid(BOWL[i], BOWL[(i + 1) % BOWL.length], s / per[i]) }
    const M = detail ? 40 : 28, AISLE = 1.6
    const ring: XY[] = Array.from({ length: M }, (_, i) => i).flatMap((i) => (detail ? [along((i / M) * total), along((i / M) * total + AISLE)] : [along((i / M) * total)]))
    const outerRing = detail ? ring.filter((_, i) => i % 2 === 0) : ring
    const o = (d: number) => inset(outerRing, d), r = (d: number) => inset(ring, d)
    const WALL = 15, SLAB = 19.4, CLUB = 23.4
    o(1.5).forEach((a, i, l) => { // the south front is glazed below its white upper wall
      const b = l[(i + 1) % l.length], g = uv(mid(a, b, 0.5))[1] < -92 ? 12.6 : 0, h: V3 = [a[0], a[1], 0]
      if (g) quad(win, at(a, 0), at(b, 0), at(b, g), at(a, g), h)
      quad(alu, at(a, g), at(b, g), at(b, WALL), at(a, WALL), h)
    })
    band(grey, o(1.5), WALL, o(3.5), WALL, UP)
    wall(win, o(3.5), WALL, SLAB - 1.5)
    band(alu, o(3.5), SLAB - 1.5, o(-2.5), SLAB - 1.5, DOWN); wall(alu, o(-2.5), SLAB - 1.5, SLAB); band(grey, o(-2.5), SLAB, o(9), SLAB, UP)
    wall(alu, o(9), SLAB, CLUB)
    if (detail) { // concourse kiosks' openings in the club wall
      const c = o(8.9)
      c.forEach((a, i) => { if (i % 2) return; const b = c[(i + 1) % c.length], p = mid(a, b, 0.2), q = mid(a, b, 0.8); quad(win, at(p, SLAB + 0.05), at(q, SLAB + 0.05), at(q, SLAB + 2.9), at(p, SLAB + 2.9), [a[0] + b[0], a[1] + b[1], 0]) })
    }
    // stands: [outer inset, inner inset, inner height, outer height, steps]
    const stand = (d0: number, d1: number, z0: number, z1: number, steps: number, use: (i: number) => boolean) => {
      for (let k = 0; k < steps; k++) {
        const a = r(mix(d1, d0, k / steps)), b = r(mix(d1, d0, (k + 1) / steps)), z = mix(z0, z1, k / steps), zn = mix(z0, z1, (k + 1) / steps)
        for (let i = 0; i < ring.length; i++) {
          if (!use(i)) continue
          const j = (i + 1) % ring.length, p = detail && i % 2 === 0 ? stone : grey, inn: V3 = [-a[i][0], -a[i][1], 0]
          if (steps === 1) { quad(p, at(a[i], z), at(a[j], z), at(b[j], zn), at(b[i], zn), UP); continue }
          quad(p, at(a[i], z), at(a[j], z), at(b[j], z), at(b[i], z), UP)
          quad(p, at(b[i], z), at(b[j], z), at(b[j], zn), at(b[i], zn), inn)
        }
      }
    }
    const every = () => true, S = (n: number) => (detail ? n : 1)
    wall(stone, r(64), 0, 10.4, -1)
    stand(30, 64, 10.4, 16, S(11), every)
    wall(win, r(30), 16, 18.4, -1); wall(alu, r(30), 18.4, SLAB, -1)
    stand(14, 30, SLAB, CLUB - 0.3, S(6), every)
    wall(stone, r(14), CLUB - 0.3, CLUB, -1); { // its outer edge keeps to the club wall's straight pieces
      const w = o(9), edge = detail ? r(9).map((_, i) => mid(w[i >> 1], w[((i >> 1) + 1) % w.length], i % 2 ? (AISLE * M) / total : 0)) : w
      band(grey, r(14), CLUB, edge, CLUB, UP)
    }
    // upper decks, only on the two long sides
    const v = ring.map((q) => uv(mid(q, ring[(ring.indexOf(q) + 1) % ring.length], 0.5))[1])
    const deck = (i: number) => Math.abs(v[(i + ring.length) % ring.length]) < 97
    const D0 = 23.6, D1 = 31.6, IN = 20
    stand(1, IN, D0, D1, S(7), deck)
    const A = r(IN), B = r(1), C = r(0.2)
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      if (!deck(i)) continue
      const inn: V3 = [-A[i][0], -A[i][1], 0], out: V3 = [A[i][0], A[i][1], 0]
      quad(alu, at(A[i], D0 - 1.3), at(A[j], D0 - 1.3), at(A[j], D0), at(A[i], D0), inn)
      for (let k = 0, m = S(6); k < m; k++) { // the stepped underside
        const f = (p: XY[], q: number, t: number, z = t) => at(mid(p[q], C[q], t), mix(D0 - 1.3, D1 - 1.6, z)), t = k / m, e = (k + 1) / m
        if (m === 1) { quad(grey, f(A, i, 0), f(A, j, 0), f(A, j, 1), f(A, i, 1), DOWN); continue }
        quad(grey, f(A, i, e, t), f(A, j, e, t), f(A, j, e), f(A, i, e), out)
        quad(grey, f(A, i, t), f(A, j, t), f(A, j, e, t), f(A, i, e, t), DOWN)
      }
      quad(stone, at(C[i], D1 - 1.6), at(C[j], D1 - 1.6), at(C[j], D1 + 1), at(C[i], D1 + 1), out)
      quad(stone, at(B[i], D1), at(B[j], D1), at(B[j], D1 + 1), at(B[i], D1 + 1), inn)
      quad(stone, at(C[i], D1 + 1), at(C[j], D1 + 1), at(B[j], D1 + 1), at(B[i], D1 + 1), UP)
      for (const [e, k] of [[i - 1, i], [i + 1, j]]) if (!deck(e)) {
        const h: V3 = [ring[k][0] - ring[k === i ? j : i][0], ring[k][1] - ring[k === i ? j : i][1], 0]
        const low = (t: number) => mix(D0 - 1.3, D1 - 1.6, t), tb = (IN - 1) / (IN - 0.2), top = (t: number) => (t >= tb ? D1 + 1 : mix(D0 + 1, D1 + 1, t / tb))
        const ts = detail ? [0, 1, 2, 3, 4, 5].map((n) => n / 6).concat([tb, 1]) : [0, tb, 1]
        for (let n = 0; n + 1 < ts.length; n++) { // both faces of the end wall, down to the stepped underside
          const t = ts[n], e = ts[n + 1], zt = low(detail ? Math.min(n, 5) / 6 : t), ze = detail ? zt : low(e)
          for (const m of [1, -1]) quad(stone, at(mid(A[k], C[k], t), zt), at(mid(A[k], C[k], e), ze), at(mid(A[k], C[k], e), top(e)), at(mid(A[k], C[k], t), top(t)), [h[0] * m, h[1] * m, 0])
        }
      }
      if (detail && i % 2 === 0) { // raking frames that carry the deck
        const u = (d: number, z = 0): V3 => at(inset([ring[i]], d)[0], mix(D0 - 1.3, D1 - 1.6, (IN - d) / (IN - 0.2)) + z)
        bar(alu, u(13), u(0.6), 0.7, 0.9)
        bar(alu, at(inset([ring[i]], 4.5)[0], SLAB - 0.1), u(4.5, 0.2), 0.7, 0.7)
        bar(alu, at(inset([ring[i]], 4.5)[0], 23.6), u(9.4, 0.1), 0.45, 0.45)
      }
    }
    // the double-sided oval screen over the field, hung from the roof
    if (detail) {
      const el = (a: number, b: number) => Array.from({ length: 36 }, (_, i): XY => en([a * Math.cos((i / 36) * 2 * Math.PI), b * Math.sin((i / 36) * 2 * Math.PI)]))
      const X = el(21, 54), Y = el(19.4, 52.4), z0 = 35.1, z1 = 43
      wall(win, X, z0 + 0.6, z1 - 0.4); wall(win, Y, z0 + 0.6, z1 - 0.4, -1)
      for (const [a, b] of [[z0, z0 + 0.6], [z1 - 0.4, z1]]) { wall(grey, X, a, b); wall(grey, Y, a, b, -1) }
      band(grey, X, z0, Y, z0, DOWN); band(grey, X, z1, Y, z1, UP)
      for (let i = 0; i < 36; i += 4) { const c = mid(X[i], Y[i], 0.5); wall(grey, disc(c, 0.4, 5), z1 - 0.1, under(c) + 0.3) }
    }
  }

  // --- The YouTube Theater under the south-east point.
  {
    const foot = THEATER.map((c) => c[0]), head = THEATER.map((c) => c[1]), n = foot.length, LEDGE = 13.4
    const hz = head.map((q) => Math.max(LEDGE + 1, under(q) + 0.4)), m = centre(head)
    const front = (i: number) => i >= n - 5 || i === 0 // the plaza side
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = foot[i], b = foot[j], A = head[i], B = head[j]
      const h: V3 = [(a[0] + b[0]) / 2 - m[0], (a[1] + b[1]) / 2 - m[1], 0], e: V3 = [b[1] - a[1], a[0] - b[0], 0], o: V3 = dot(e, h) < 0 ? [-e[0], -e[1], 0] : e
      const lean = i === n - 1 || i < 3, steps = lean && detail ? 4 : 1
      for (let k = 0; k < steps; k++) { // the west end sweeps out towards its foot
        const f = (t: number, p: XY, q: XY, z: number): V3 => at(mid(p, q, 1 - (1 - t) ** 2), mix(LEDGE, z, t)), s = k / steps, t = (k + 1) / steps
        quad(alu, f(s, a, A, hz[i]), f(s, b, B, hz[j]), f(t, b, B, hz[j]), f(t, a, A, hz[i]), o)
      }
      quad(front(i) && i !== n - 5 && i !== 0 ? win : stone, at(a, 0), at(b, 0), at(b, LEDGE), at(a, LEDGE), o)
      tri(alu, at(A, hz[i]), at(B, hz[j]), at(m, Math.min(...hz)), UP)
      if (front(i)) { // the ledge that runs along the plaza front
        const l = Math.hypot(o[0], o[1]), w = 1.6, p = (q: XY, z: number, d = w): V3 => [q[0] + (o[0] / l) * d, q[1] + (o[1] / l) * d, z]
        const zb = LEDGE - 1.5
        quad(stone, p(a, zb), p(b, zb), p(b, LEDGE), p(a, LEDGE), o)
        quad(stone, p(a, LEDGE), p(b, LEDGE), p(b, LEDGE, -0.05), p(a, LEDGE, -0.05), UP)
        quad(stone, p(a, zb), p(b, zb), p(b, zb, -0.05), p(a, zb, -0.05), DOWN)
        for (const [q, s] of [[a, -1], [b, 1]] as [XY, number][]) quad(stone, p(q, zb), p(q, zb, 0), p(q, LEDGE, 0), p(q, LEDGE), [(b[0] - a[0]) * s, (b[1] - a[1]) * s, 0])
      }
    }
    // the long window over the plaza
    const a = foot[n - 1], b = foot[n - 2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), w: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], s = w[1] > 0 ? -0.12 : 0.12
    const P = (t: number, z: number): V3 => at([mix(a[0], b[0], t) + w[0] * s, mix(a[1], b[1], t) + w[1] * s], z)
    quad(win, P(0.03, 20.8), P(0.97, 21.3), P(0.97, 24.4), P(0.03, 26.6), [w[0] * s, w[1] * s, 0])
  }

  // --- The name, where the lidar and the photos have it.
  if (detail) {
    const { paths, rings, dots, width } = name()
    const onRoof = (c: [XY, XY, XY], long: number) => {
      const h = long / width, L = dense(bezier(c), 3), cum = [0]
      for (let i = 1; i < L.length; i++) cum.push(cum[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]))
      const all = cum[cum.length - 1]
      return (u: number, v: number, w: number): V3 => {
        const s = all / 2 + (u - width / 2) * h
        let i = 1; while (i < L.length - 1 && cum[i] < s) i++
        const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1]), p = mid(L[i - 1], L[i], t), d: XY = [(L[i][0] - L[i - 1][0]) / (cum[i] - cum[i - 1]), (L[i][1] - L[i - 1][1]) / (cum[i] - cum[i - 1])]
        const q: XY = [p[0] - d[1] * (v - 0.45) * h, p[1] + d[0] * (v - 0.45) * h]
        return at(q, dome(q) - 0.4 + w)
      }
    }
    const write = (place: (u: number, v: number, w: number) => V3, depth: number, out: V3) => {
      strokes(sign, paths, { width: 0.165, depth, place: (u, v, w) => toModel(place(u, v, w)) })
      strokes(sign, rings, { width: 0.065, depth, place: (u, v, w) => toModel(place(u, v, w)) })
      for (const [c, r] of dots) {
        const e = disc(c, r, 10)
        e.forEach((q, i) => {
          const n = e[(i + 1) % e.length], a = place(q[0], q[1], depth), b = place(n[0], n[1], depth), a0 = place(q[0], q[1], 0), b0 = place(n[0], n[1], 0), m = place(c[0], c[1], depth)
          tri(sign, a, b, m, out)
          quad(sign, a, b, b0, a0, sub(add(a, b, 1), add(m, m, 1)))
        })
      }
    }
    write(onRoof([[80.5, 111], [46.9, 137.5], [6.8, 155.5]], 88), 1.3, UP)
    write(onRoof([[54, -151], [84.8, -134.5], [111, -109.4]], 71.5), 1.3, UP)
    // on the east fascia, reading northwards
    const s0 = edgeAt(1, -20, NE, SE), k = 3.15, F = (n: number) => { const e = edgeAt(1, n, NE, SE), i = RIM.findIndex((q, m) => m < SE && q[1] >= n && RIM[m + 1][1] <= n), t = (n - RIM[i][1]) / (RIM[i + 1][1] - RIM[i][1]); return { ...e, z: mix(RIM[i][4], RIM[i + 1][4], t) } }
    const slope = Math.hypot(s0.n[0], s0.n[1]), dn = Math.abs(s0.n[0]) / slope
    write((u, v, w) => { const e = F(-20 + (u - width / 2) * k * dn); return [e.p[0] - e.n[0] * (w - 0.05), e.p[1] - e.n[1] * (w - 0.05), e.z - 3.5 + v * k] }, 0.5, [-s0.n[0], -s0.n[1], 0])
  }
  return { etfe, row, alu, stone, win, grey, sign }
}

function disc(c: XY, r: number, n: number): XY[] {
  return Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i / n) * 2 * Math.PI), c[1] + r * Math.sin((i / n) * 2 * Math.PI)])
}
/** Smooth curve through the points, n pieces between two. */
function curve(l: XY[], n: number): XY[] {
  const g = (i: number) => l[Math.max(0, Math.min(l.length - 1, i))]
  return l.slice(1).flatMap((_, i) => Array.from({ length: n }, (_, k): XY => {
    const t = k / n, c = (x: 0 | 1) => 0.5 * (2 * g(i)[x] + (g(i + 1)[x] - g(i - 1)[x]) * t + (2 * g(i - 1)[x] - 5 * g(i)[x] + 4 * g(i + 1)[x] - g(i + 2)[x]) * t * t + (3 * g(i)[x] - g(i - 1)[x] - 3 * g(i + 1)[x] + g(i + 2)[x]) * t ** 3)
    return [c(0), c(1)]
  })).concat([l[l.length - 1]])
}
/** Curve through three points. */
function bezier([a, b, c]: [XY, XY, XY]): XY[] {
  const k: XY = [2 * b[0] - (a[0] + c[0]) / 2, 2 * b[1] - (a[1] + c[1]) / 2]
  return Array.from({ length: 13 }, (_, i) => { const t = i / 12, s = 1 - t; return [s * s * a[0] + 2 * s * t * k[0] + t * t * c[0], s * s * a[1] + 2 * s * t * k[1] + t * t * c[1]] })
}

/** "SoFi", the nine-dot mark, "Stadium": cap height 1, from the photos of the fascia. */
function name() {
  const pen = new Pen(), rings: XY[][] = [], dots: [XY, number][] = []
  let x = 0
  const letter = (w: number, f: (g: Pen) => void, dot?: XY) => { const g = new Pen(); f(g); pen.add(g, x); if (dot) dots.push([[x + dot[0], dot[1]], 0.1]); x += w }
  const S = () => letter(0.76, (g) => g.moveTo([0.58, 0.72]).cubicTo([0.52, 0.98], [0.1, 0.98], [0.1, 0.71], 5).cubicTo([0.1, 0.46], [0.6, 0.56], [0.6, 0.28], 5).cubicTo([0.6, 0.02], [0.12, 0.02], [0.07, 0.27], 5))
  const i = () => letter(0.29, (g) => g.moveTo([0.09, 0]).lineTo([0.09, 0.68]), [0.09, 0.9])
  S()
  letter(0.72, (g) => g.circle([0.32, 0.35], 0.265, 0.27, 10))
  letter(0.64, (g) => { g.moveTo([0.09, 0]).lineTo([0.09, 0.917]).lineTo([0.55, 0.917]); g.moveTo([0.17, 0.5]).lineTo([0.5, 0.5]) })
  i()
  x += 0.14
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { // the mark's rings: top right, middle, bottom left
    const m: XY = [x + 0.16 + c * 0.33, 0.83 - r * 0.33]
    if (r + c === 2) { const n = Array.from({ length: 11 }, (_, k): XY => [m[0] + 0.122 * Math.cos((k / 10) * 2 * Math.PI), m[1] + 0.122 * Math.sin((k / 10) * 2 * Math.PI)]); rings.push(n) } else dots.push([m, 0.15])
  }
  x += 1.14
  S()
  letter(0.5, (g) => { g.moveTo([0.2, 0.9]).lineTo([0.2, 0.24]).quadTo([0.2, 0.08], [0.42, 0.085], 3); g.moveTo([0.02, 0.62]).lineTo([0.12, 0.62]); g.moveTo([0.28, 0.62]).lineTo([0.42, 0.62]) })
  letter(0.7, (g) => { g.moveTo([0.1, 0.53]).cubicTo([0.16, 0.7], [0.5, 0.7], [0.5, 0.42], 4).lineTo([0.5, 0]); g.moveTo([0.42, 0.37]).cubicTo([0.02, 0.36], [0.02, 0.08], [0.24, 0.08], 4).quadTo([0.36, 0.08], [0.42, 0.18], 2) })
  letter(0.78, (g) => { g.moveTo([0.6, 0]).lineTo([0.6, 1]); g.moveTo([0.52, 0.5]).cubicTo([0.42, 0.68], [0.08, 0.66], [0.08, 0.35], 4).cubicTo([0.08, 0.04], [0.42, 0.02], [0.52, 0.2], 4) })
  i()
  letter(0.7, (g) => { g.moveTo([0.09, 0.7]).lineTo([0.09, 0.3]).cubicTo([0.09, 0.03], [0.4, 0.02], [0.44, 0.24], 4); g.moveTo([0.52, 0.7]).lineTo([0.52, 0]) })
  letter(0.9, (g) => { g.moveTo([0.09, 0]).lineTo([0.09, 0.7]); g.moveTo([0.17, 0.42]).cubicTo([0.2, 0.68], [0.45, 0.68], [0.45, 0.42], 4).lineTo([0.45, 0]); g.moveTo([0.53, 0.42]).cubicTo([0.56, 0.68], [0.81, 0.68], [0.81, 0.42], 4).lineTo([0.81, 0]) })
  return { paths: pen.paths, rings, dots, width: x }
}

/** Palette, from daylight photos and NAIP: see the header. */
const materials = (b: ReturnType<typeof build>) => [
  { part: b.etfe, material: { name: 'glass', color: 0xd3d9dd, roughness: 0.3 } },
  { part: b.row, material: finish('sofi-etfe-panel', 0xd8dde0, 0.3) },
  { part: b.alu, material: finish('sofi-aluminium', 0xecebe7) },
  { part: b.stone, material: PALETTE.stone },
  { part: b.win, material: PALETTE.window },
  { part: b.grey, material: PALETTE.roof },
  { part: b.sign, material: finish('neon-sofi-white', 0xf7f7f4) },
].filter(({ part }) => part.triangles > 0)

if (import.meta.main) {
  for (const [file, detail, maxTris, maxBytes] of [['la-sofi-stadium.glb', false, 6500, 250000], ['la-sofi-stadium.detail.glb', true, 40000, 1500000]] as const) {
    const parts = materials(build(detail)), n = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('SoFi Stadium', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, osm: 'way/748790321' })
    for (const { part, material } of parts) console.log(material.name.padEnd(20), part.triangles)
    if (n > maxTris || glb.length > maxBytes || parts.length > 6) throw new Error(`Budget exceeded: ${n} triangles, ${glb.length} bytes, ${parts.length} materials`)
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
  }
}
