/**
 * Walt Disney World Dolphin, Michael Graves, 1990. Procedural, CC0-1.0.
 * bun generators/wdw-dolphin.ts   (writes the low and the detail model)
 *
 * Frame: bearing 316.4, so the front to the lagoon faces -y and x runs
 * north-east along the building. The anchor is on the axis of the tower,
 * 7 m behind its front. y = 0 is the ground at the front, 1.5 m over the
 * lagoon (lidar 29.7 m NAVD88).
 *
 * This file also holds the pieces shared with wdw-swan.ts and
 * wdw-swan-dolphin-walkway.ts, which import it.
 *
 * Measured, USGS 3DEP lidar FL_Peninsular_FDEM_Orange_2018, less 1.5 m:
 *   tower apex 77.4 (published 78.3 m, CTBUH; 1% apart), its roofs 1.27 up per
 *   metre in, 20 m deep; main block 18.6 m deep, its parapet climbing evenly
 *   from 29.3 to 40, its roofs stepping at 27.2, 29.8, 32.4, 35 and 37.7;
 *   wings 24.5; urns 32.4 at the water; statues' tops 49.4, so 16.7 m over the
 *   plinth (the hotel says 56 ft, 17.1 m; other pages say 55 and 63 ft);
 *   the five shells of the stair, the tents, the bowl (11.9) and the lobby.
 * Plan: OSM way/295150465, whose two halves agree to 1 m and are mirrored.
 * Counted or scaled in photos: tower storeys 2.8 m with one window more each
 *   side per storey, 12 bays of dark glass eight storeys high, the balcony, the
 *   louvred strip; main block bays of 3.9 m and storeys of 2.67 m, lattice,
 *   portholes and arches; nine bays to a wing, balconies on every other window.
 * The leaf mural is traced from the photo of 2009 squared up on its window
 *   grid (the wall at an end of the front). The long walls between the wings
 *   take their skyline of leaf tips from the photo of 2005, with the same
 *   leaves repeated below it; that part is a likeness, not a tracing.
 * Colours: photos of 2014 to 2022. The tower was grey in 2005 while being
 *   painted green.
 * Night, photos of 2004, 2014 and 2022: urns, statues, fountain and sloping
 *   roofs floodlit, strings of lamps on the round towers.
 * Estimated: the rear, which no open photo shows (windows as on the front, no
 *   mural), the end walls, the lobby roofs' colour, the flat roofs' colour, the
 *   far side of the statues. The fountain has four dolphins as far as the
 *   photos show. No aerial could be had: the NAIP servers were down.
 * Left out: the convention centre (way/295150467), the canopy of the arrival
 *   court (way/1202902666, which the map draws), water jets, planting.
 * Lettering: no photo shows a name sign on the building, so there is none.
 *
 * Statues: designed by Graves, who says that "Gary Graham did the sculptures
 * used for building them", mouths turned up as if smiling:
 * https://mouseplanet.com/talking-with-architect-michael-graves-about-the-swan-and-dolphin/7720/
 * Sizes: https://swandolphin.com/more/art/
 * Height: https://www.skyscrapercenter.com/building/walt-disney-world-dolphin-resort/50664
 *
 * Photos, all openly licensed (none were look-only):
 *   Dolphin Plaza (15 July 2022), Eden, Janine and Jim, CC BY 2.0,
 *     https://www.flickr.com/photos/edenpictures/52218688430/
 *   Dolphin Fountain (11 July 2022), Eden, Janine and Jim, CC BY 2.0,
 *     https://www.flickr.com/photos/edenpictures/52210532944/
 *   Dolphin Reflection (14 July 2022), Eden, Janine and Jim, CC BY 2.0,
 *     https://www.flickr.com/photos/edenpictures/52214793132/
 *   Dolphin at Night (12 July 2022), Eden, Janine and Jim, CC BY 2.0,
 *     https://www.flickr.com/photos/edenpictures/52213366545/
 *   Dolphin by Night (14 July 2022), Eden, Janine and Jim, CC BY 2.0,
 *     https://www.flickr.com/photos/edenpictures/52218138509/
 *   Dolphin Hotel (49560737946).jpg (18 February 2020), Eden, Janine and Jim, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Dolphin_Hotel_(49560737946).jpg
 *   At Disney's Boardwalk 03.JPG (2014), Miosotis Jade, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:At_Disney%27s_Boardwalk_03.JPG
 *   Walt Disney Dolphin, February 2009.jpg (February 2009), Johnlp, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Walt_Disney_Dolphin,_February_2009.jpg
 *   Dolphin-hotel-2.jpg (January 2008), Traveler100, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Dolphin-hotel-2.jpg
 *   Wdw-dolphin-hotel.jpg (December 2005), Napnet, Public domain,
 *     https://commons.wikimedia.org/wiki/File:Wdw-dolphin-hotel.jpg
 *   DolphinHotel.jpg (April 2004), Pete Toscano, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:DolphinHotel.jpg
 *   Swan & Dolphin (December 2002), Dave & Margie Hill / Kleerup, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/the-consortium/3264574904/
 *   Swan & Dolphin (December 2002), Dave & Margie Hill / Kleerup, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/the-consortium/3264576878/
 *   Swan & Dolphin (December 2002), Dave & Margie Hill / Kleerup, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/the-consortium/3264573996/
 *   WDW Swan & Dolphin.jpg (May 2010, the architect's model), Dunderklumpen, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:WDW_Swan_&_Dolphin.jpg
 */
import { Part, cross, len, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { Face, faces, fill, inset, panes, rim, shaded, shell, type Rect, type XY } from './closer-kit'
import { PALETTE, finish, windowVariant } from './palette'

// ---------------------------------------------------------------------------
// Pieces shared with the Swan and the walkway.

/** Triangles of a simple counter-clockwise ring, by clipping ears. */
export function ears(ring: XY[]): [number, number, number][] {
  const left = ring.map((_, i) => i), out: [number, number, number][] = []
  const side = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  while (left.length > 3) {
    const k = left.length
    let at = left.findIndex((_, i) => {
      const [a, b, c] = [left[(i + k - 1) % k], left[i], left[(i + 1) % k]]
      if (side(ring[a], ring[b], ring[c]) <= 1e-9) return false
      return !left.some((q) => q !== a && q !== b && q !== c
        && side(ring[a], ring[b], ring[q]) >= 0 && side(ring[b], ring[c], ring[q]) >= 0 && side(ring[c], ring[a], ring[q]) >= 0)
    })
    // A corner on a straight line has no ear: drop it.
    if (at < 0) at = left.findIndex((_, i) => Math.abs(side(ring[left[(i + k - 1) % k]], ring[left[i]], ring[left[(i + 1) % k]])) <= 1e-9)
    else out.push([left[(at + k - 1) % k], left[at], left[(at + 1) % k]])
    if (at < 0) throw new Error('ears: the ring crosses itself')
    left.splice(at, 1)
  }
  if (side(ring[left[0]], ring[left[1]], ring[left[2]]) > 1e-9) out.push([left[0], left[1], left[2]])
  return out
}
const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
/** A flat shape painted on a wall: `pts` are (along, up), standing `d` out of it. */
export function paint(p: Part, f: Face, pts: XY[], d = 0) {
  const ring = area(pts) < 0 ? [...pts].reverse() : pts
  for (const t of ears(ring)) p.tri(...(t.map((i) => f.at(ring[i][0], ring[i][1], d)) as [V3, V3, V3]), undefined, undefined, undefined, [f.n, f.n, f.n])
}
/** One flat window, with a darker frame showing round it when `frame` is given. */
export function pane(p: Part, f: Face, s: number, z: number, w: number, h: number, d: number, frame?: Part) {
  if (frame) f.panel(frame, { s0: s - w / 2 - 0.13, s1: s + w / 2 + 0.13, z0: z - h / 2 - 0.13, z1: z + h / 2 + 0.13 }, d - 0.05)
  f.glass(p, { s0: s - w / 2, s1: s + w / 2, z0: z - h / 2, z1: z + h / 2 }, d)
}
/** A round window. */
export function porthole(p: Part, f: Face, s: number, z: number, r: number, d: number, n = 12) {
  const ring = Array.from({ length: n }, (_, i): XY => { const a = (i + 0.5) / n * 2 * Math.PI; return [s + r * Math.cos(a), z + r * Math.sin(a)] })
  panes(p, 1, 1, z, () => paint(p, f, ring, d), (v) => [(f.from(v) - s) / r / 2 + 0.5, (v[2] - z) / r / 2 + 0.5])
}
/** An axis-aligned box. `under` draws its bottom too. */
export function box(wall: Part, top: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) {
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  shell(wall, r, r, z0, z1)
  fill(top, r, z1)
  if (under) fill(wall, r, z0, false)
}
/** Walls and a flat roof behind a parapet, over any ring. */
export function block(wall: Part, roof: Part, ring: XY[], z0: number, z1: number, drop = 0.6, width = 0.35) {
  const back = inset(ring, width)
  shell(wall, ring, ring, z0, z1)
  rim(wall, ring, back, z1)
  shell(wall, back, back, z1 - drop, z1, true)
  fill(roof, back, z1 - drop)
}
const norm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/**
 * A smooth skin through a grid of points: rows of `grid` run along the form,
 * columns round it. `round` closes the columns. `out` says which way is
 * outward: 1 when (next column - this) x (next row - this) points out.
 */
export function skin(p: Part, grid: V3[][], round: boolean, out: 1 | -1 = 1) {
  const m = grid.length, n = grid[0].length
  const G = (i: number, j: number) => grid[Math.max(0, Math.min(m - 1, i))][round ? (j + n) % n : Math.max(0, Math.min(n - 1, j))]
  const N = grid.map((row, i) => row.map((_, j): V3 => {
    let u = sub(G(i, j + 1), G(i, j - 1)), v = sub(G(i + 1, j), G(i - 1, j))
    // At a pole every column is one point: borrow the turn of the next row.
    if (len(u) < 1e-6) u = sub(G(i ? i - 1 : 1, j + 1), G(i ? i - 1 : 1, j - 1))
    const c = norm(cross(u, v))
    return [c[0] * out, c[1] * out, c[2] * out]
  }))
  for (let i = 0; i + 1 < m; i++) for (let j = 0; j < (round ? n : n - 1); j++) {
    const k = (j + 1) % n
    shaded(p, [grid[i][j], grid[i][k], grid[i + 1][k], grid[i + 1][j]], [N[i][j], N[i][k], N[i + 1][k], N[i + 1][j]])
  }
}
/** Which `out` makes `skin` turn this grid's faces away from `from`, whichever way it was placed or mirrored. */
export function away(grid: V3[][], round: boolean, from: (row: number) => V3): 1 | -1 {
  let sum = 0
  for (let i = 0; i + 1 < grid.length; i++) for (let j = 0; j < grid[0].length - (round ? 0 : 1); j++) {
    const k = (j + 1) % grid[0].length, c = cross(sub(grid[i][k], grid[i][j]), sub(grid[i + 1][j], grid[i][j])), o = sub(grid[i][j], from(i))
    sum += c[0] * o[0] + c[1] * o[1] + c[2] * o[2]
  }
  return sum < 0 ? -1 : 1
}
/** A station of a body: centre (along, up), and its half-thickness in the profile plane and across. */
export type Station = { a: number; h: number; r: number; w: number }
/**
 * A body swept along a line that lies in one upright plane. `at(a, b, h)`
 * places it: a along, b across, h up. The ends are closed to a point.
 */
export function body(p: Part, line: Station[], at: (a: number, b: number, h: number) => V3, n: number) {
  const rows = line.map((s, i) => {
    const q = line[Math.max(0, i - 1)], t = line[Math.min(line.length - 1, i + 1)]
    const l = Math.hypot(t.a - q.a, t.h - q.h) || 1, ta = (t.a - q.a) / l, th = (t.h - q.h) / l
    return Array.from({ length: n }, (_, j): V3 => {
      const g = j / n * 2 * Math.PI, c = Math.cos(g) * s.r, d = Math.sin(g) * s.w
      return at(s.a - th * c, d, s.h + ta * c)
    })
  })
  const tip = (s: Station) => Array.from({ length: n }, () => at(s.a, 0, s.h))
  skin(p, [tip(line[0]), ...rows, tip(line.at(-1)!)], true, away(rows, true, (i) => at(line[i].a, 0, line[i].h)))
}
/** Straight-line reading of a table of (x, y) pairs. */
export const read = (t: XY[], x: number) => {
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const [a, b] = [t[i - 1], t[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, (x - a[0]) / (b[0] - a[0])) }
  return t.at(-1)![1]
}
/** A fluted bowl or shell round an upright axis: `profile` is (radius, height), `lobes` scallops deepening toward the rim. */
export function fluted(p: Part, [cx, cy]: XY, profile: [number, number][], lobes: number, depth: number, lift: number, per: number, inside?: { part: Part; z: number }) {
  const n = lobes * per, k = profile.length - 1
  const row = (r: number, z: number, t: number) => Array.from({ length: n }, (_, j): V3 => {
    const g = j / n * 2 * Math.PI, wave = Math.abs(Math.cos(g * lobes / 2)), R = r * (1 - depth * Math.sqrt(t) * (1 - wave))
    return [cx + R * Math.cos(g), cy + R * Math.sin(g), z + lift * t * t * (wave - 0.5)]
  })
  const rows = profile.map(([r, z], i) => row(r, z, i / k))
  skin(p, rows, true)
  if (!inside) return
  const [r, z] = profile[k]
  // The inner side runs down to the water, so that no rim stands open.
  const floor = row(r * 0.84, z, 1).map(([x, y]): V3 => [x, y, inside.z])
  skin(p, [rows[k], floor], true)
  fill(inside.part, floor.map(([x, y]): XY => [x, y]), inside.z)
}
/** Reflect a list of plan points about x = 0, keeping it counter-clockwise. */
export const mirror = (r: XY[]): XY[] => r.map(([x, y]): XY => [-x, y]).reverse()

// ---------------------------------------------------------------------------
// Colours, from the 2014 to 2022 daylight photos.
export const CORAL = finish('graves-coral', 0xe59063)
export const RED = finish('graves-red', 0xc25941)
export const GREEN = finish('graves-green', 0x94cba1)
export const SEA = finish('statue-green', 0x8da79b)
export const AQUA = finish('awning-aqua', 0xa6c7c4)
export const PALE = finish('graves-pale', 0xd3d8cd)
export const SHADE = finish('graves-shade', 0x4f5857)

// ---------------------------------------------------------------------------
// The Dolphin. x is north-east along the building, y north-west (away from
// the lagoon), z up from the ground at the front. All in metres.

const APEX = 77.4, FOOT = 41.9, SHOULDER = 24.2, TF = -7, TB = 13
const SLOPE = (APEX - SHOULDER) / FOOT
const MF = 6.9, MB = 25.5, END = 127.9
/** The main block's parapet, which climbs evenly from its ends to the tower. */
const par = (x: number) => 29.3 + 0.1057 * (END - Math.abs(x))
const WINGS = [98.7, 32.8], HALF = 9.65, WF = -33.4, WROOF = 24.5, WTOP = 25.4
const COL_Y = -36.8, COL_R = 3.45
const STOREY = 2.67, LATTICE = [5.6, 10.1] as const

/**
 * The banana-leaf mural, traced from the photo of 2009 squared up on its
 * window grid: (along, up) in metres from the top of the lattice at an end of
 * the wall, 18.75 m of it.
 */
const px = (l: number[]): XY[] => Array.from({ length: l.length / 2 }, (_, i): XY => [l[i * 2] / 40, (720 - l[i * 2 + 1]) / 40])
const LEAF_W = 18.75
const SILHOUETTE = px([0, 720, 0, 240, 28, 262, 52, 290, 78, 262, 100, 200, 122, 150, 135, 105, 152, 65, 185, 105, 212, 160, 236, 205, 262, 172, 330, 168, 388, 172, 402, 205, 432, 215, 440, 290, 452, 160, 466, 105, 522, 142, 546, 205, 562, 278, 590, 306, 600, 160, 640, 148, 656, 94, 682, 94, 694, 160, 724, 190, 750, 240, 750, 720])
const LEAVES: { tone: 'dark' | 'aqua' | 'pale' | 'coral'; at: XY[] }[] = [
  { tone: 'dark', at: px([100, 200, 122, 150, 135, 105, 152, 65, 152, 130, 118, 175, 158, 228, 130, 258, 104, 250]) },
  { tone: 'aqua', at: px([152, 65, 185, 105, 212, 160, 215, 260, 185, 270, 165, 180, 150, 160]) },
  { tone: 'pale', at: px([0, 240, 28, 262, 50, 292, 52, 400, 20, 330, 0, 300]) },
  { tone: 'dark', at: px([180, 278, 250, 290, 215, 330, 205, 400, 215, 480, 275, 495, 285, 560, 230, 610, 190, 575, 175, 515, 135, 495, 150, 440, 122, 400, 140, 350, 178, 340]) },
  { tone: 'aqua', at: px([282, 230, 300, 175, 350, 168, 330, 215, 290, 275, 330, 330, 370, 330, 372, 400, 330, 480, 295, 400, 286, 300, 215, 290, 222, 278]) },
  { tone: 'pale', at: px([122, 400, 150, 450, 172, 510, 205, 580, 190, 600, 130, 590, 60, 520, 90, 470]) },
  { tone: 'aqua', at: px([445, 200, 452, 160, 466, 105, 480, 160, 520, 200, 505, 260, 470, 360, 450, 340]) },
  { tone: 'pale', at: px([466, 105, 522, 142, 546, 205, 528, 200, 490, 168]) },
  { tone: 'dark', at: px([600, 205, 652, 222, 655, 280, 630, 300, 615, 365, 600, 372, 605, 300]) },
  { tone: 'aqua', at: px([655, 215, 700, 200, 745, 270, 690, 380, 625, 370, 655, 290]) },
  { tone: 'dark', at: px([290, 285, 355, 275, 320, 330, 335, 470, 345, 515, 325, 520, 300, 440]) },
  { tone: 'pale', at: px([380, 440, 450, 390, 530, 430, 525, 480, 440, 545, 420, 520, 350, 500]) },
  { tone: 'aqua', at: px([400, 545, 470, 500, 600, 480, 590, 600, 540, 560, 480, 560, 400, 640, 300, 700, 330, 620]) },
  { tone: 'dark', at: px([380, 560, 392, 572, 330, 660, 285, 712, 285, 690]) },
  { tone: 'dark', at: px([690, 385, 700, 395, 645, 515, 630, 512]) },
  { tone: 'pale', at: px([600, 380, 640, 400, 625, 500, 660, 620, 700, 700, 640, 660, 600, 560]) },
  { tone: 'dark', at: px([0, 610, 45, 620, 55, 718, 10, 718, 0, 690]) },
  { tone: 'pale', at: px([190, 580, 210, 620, 200, 718, 170, 718, 180, 640]) },
  { tone: 'coral', at: px([380, 718, 395, 702, 415, 702, 420, 718]) },
  { tone: 'pale', at: px([470, 580, 540, 700, 530, 718, 510, 718]) },
]
/** Leaf tips of the long wall between two wings, from the photo of 2005: higher and rougher than the end's. */
const LONG_TOPS: XY[] = [[0, 11.5], [1.2, 13.2], [3.4, 16.6], [3.9, 14], [4.2, 15.2], [6.2, 13.2], [9, 13.5], [11.4, 15.2], [12.1, 13], [12.7, 14.9], [13.6, 13.6], [14.8, 15.7], [17, 17], [19.2, 16.3], [20.4, 15.3], [19.9, 11.7], [21, 13.2], [23.9, 15.3], [24.4, 12.4], [24.6, 17.9], [27.4, 15.6], [28.3, 14.5], [30.5, 16.5], [32.2, 13], [33.3, 14.6], [35.5, 15.6], [37, 17.9], [38.6, 16], [40.3, 14], [42, 16.2], [43.4, 13.4], [45, 15], [46.65, 12.5]]

/** Cut a ring down to what lies under a line of heights: points over it are lowered. */
const under = (r: XY[], top: (s: number) => number): XY[] => r.map(([s, z]): XY => [s, Math.min(z, top(s) - 0.15)])

/** The storey rows of the main block whose windows fit under the parapet at `x`. */
const rows = (x: number) => Math.floor((par(x) - 14.55) / STOREY)
const rowZ = (k: number) => LATTICE[1] + 1.35 + k * STOREY

export function dolphin(detail: boolean) {
  const P = () => new Part()
  const coral = P(), red = P(), green = P(), sea = P(), win = P(), navy = P()
  // The low model has six materials, so the finer tones fall back on these.
  const aqua = detail ? P() : sea, pale = detail ? P() : sea, lime = detail ? P() : green
  const shade = detail ? P() : navy, roof = detail ? P() : sea, lamp = P()

  // --- Tower: a triangular prism on the green front between the inner wings.
  const slopeX = (z: number) => (APEX - z) / SLOPE
  const gable: XY[] = [[-24.8, 0], [24.8, 0], [24.8, SHOULDER - 0.1], [FOOT, SHOULDER], [0, APEX], [-FOOT, SHOULDER], [-24.8, SHOULDER - 0.1]]
  const front = new Face([0, TF], [1, TF]), back = new Face([0, TB], [-1, TB])
  paint(green, front, gable)
  paint(green, back, gable.map(([s, z]): XY => [s, Math.max(z, z < 1 ? 12.5 : z)]))
  // The metal roofs lie a little below the edges of the two gables, and are
  // seamed twice where they step.
  const EDGE = 0.5, DROP = 0.55
  for (const side of [-1, 1]) {
    const L = Math.hypot(1, SLOPE), n: V3 = [side * SLOPE / L, 0, 1 / L]
    const pt = (z: number, y: number, d = 0): V3 => [side * slopeX(z) - n[0] * d, y, z - n[2] * d]
    const quad = (p: Part, z0: number, z1: number, y0: number, y1: number, d: number) => shaded(p, [pt(z0, y0, d), pt(z0, y1, d), pt(z1, y1, d), pt(z1, y0, d)], [n, n, n, n])
    const seams = [SHOULDER, 43.2, 62.3, APEX - 0.4]
    for (const [y0, y1] of [[TF, TF + EDGE], [TB - EDGE, TB]]) {
      quad(green, SHOULDER, APEX, y0, y1, 0)
      const inner = y0 === TF ? y1 : y0, m: V3 = [0, y0 === TF ? 1 : -1, 0]
      shaded(green, [pt(SHOULDER, inner), pt(APEX, inner), pt(APEX, inner, DROP), pt(SHOULDER, inner, DROP)], [m, m, m, m])
    }
    for (let i = 0; i < 3; i++) quad(aqua, seams[i] + (i ? 0.5 : 0), seams[i + 1] - (i < 2 ? 0.5 : 0), TF + EDGE, TB - EDGE, DROP)
    for (const z of seams.slice(1, 3)) quad(shade, z - 0.5, z + 0.5, TF + EDGE, TB - EDGE, DROP)
    if (detail) for (let y = TF + 2.4; y < TB - 1; y += 2) for (let i = 0; i < 3; i++) quad(sea, seams[i] + 0.5, seams[i + 1] - 0.5, y, y + 0.14, DROP - 0.06)
  }
  box(green, green, -0.3, 0.3, TF, TB, APEX - 0.6, APEX)

  // Square windows, one more at each side every storey down.
  const FL = 2.8, BAY = 2.2, top = 72.6
  const GLASS = { s0: -13.2, s1: 13.2, z0: 23.8, z1: 46 }, STRIP = { s0: -1.75, s1: 1.75, z0: 54.6, z1: 68.3 }
  const towerWindows = (f: Face, isFront: boolean, lowest: number) => {
    const take = (x: number, z: number) => {
      if (z < SHOULDER + 1 && Math.abs(x) > 22) return false
      if (!isFront) return true
      if (Math.abs(x) < 2.2 && z > STRIP.z0 - 1 && z < STRIP.z1 + 1) return false
      if (Math.abs(x) < 13.4 && z > GLASS.z0 - 1 && z < 50) return false
      return !(Math.abs(x) < 2.6 && z < GLASS.z0)
    }
    for (let k = 0; top - k * FL > lowest; k++) {
      const z = top - k * FL
      if (detail) for (let i = 0; i < 2 * k + 2; i++) { const x = (i - k - 0.5) * BAY; if (take(x, z)) pane(win, f, x, z, 1.35, 1.35, 0.12, isFront ? shade : undefined) }
      else if (k % 2 === 0 && z - FL > (isFront ? lowest : 22)) for (let i = 0; i < k + 1; i++) {
        // Two bays by two storeys in the low model, centred on the axis.
        const x = (i - k / 2) * BAY * 2
        if (take(x, z) && take(x, z - FL)) f.panel(win, { s0: x - 1.45, s1: x + 1.45, z0: z - FL - 0.55, z1: z + 0.55 }, 0.12)
      }
    }
  }
  towerWindows(front, true, 13.5)
  towerWindows(back, false, 15)
  if (detail) {
    front.glass(navy, GLASS, 0.1, 12, 8)
    for (let i = 0; i <= 12; i++) { const s = GLASS.s0 + i * 2.2; front.panel(sea, { s0: s - 0.06, s1: s + 0.06, z0: GLASS.z0, z1: GLASS.z1 }, 0.16) }
    for (let i = 1; i < 16; i++) { const z = GLASS.z0 + i * 1.3875; front.panel(sea, { s0: GLASS.s0, s1: GLASS.s1, z0: z - 0.05, z1: z + 0.05 }, 0.16) }
    // Curtained rooms show as paler pairs of panes on every second line.
    front.block(green, { ...STRIP, s0: STRIP.s0 - 0.3, s1: STRIP.s0 }, 0, 0.45)
    front.block(green, { ...STRIP, s0: STRIP.s1, s1: STRIP.s1 + 0.3 }, 0, 0.45)
    front.panel(shade, STRIP, 0.1)
    for (let i = 1; i < 10; i++) { const z = STRIP.z0 + i * 1.37; front.panel(sea, { s0: STRIP.s0, s1: STRIP.s1, z0: z - 0.12, z1: z + 0.12 }, 0.18) }
    front.panel(sea, { ...STRIP, s0: -0.1, s1: 0.1 }, 0.2)
  } else {
    front.panel(navy, GLASS, 0.12)
    front.panel(navy, STRIP, 0.12)
  }
  front.block(red, { s0: GLASS.s0 - 0.2, s1: GLASS.s1 + 0.2, z0: GLASS.z0 - 0.6, z1: GLASS.z0 }, 0, 0.7)
  front.block(red, { s0: STRIP.s0 - 0.3, s1: STRIP.s1 + 0.3, z0: STRIP.z0 - 0.7, z1: STRIP.z0 }, 0, 0.9)
  // The long balcony over the glass wall.
  front.block(green, { s0: -13.6, s1: 13.6, z0: 45.9, z1: 47 }, 0, 2.6)
  if (detail) {
    front.panel(shade, { s0: -13, s1: 13, z0: 47, z1: 49.4 }, 0.1)
    front.block(green, { s0: -13.6, s1: 13.6, z0: 49.5, z1: 49.9 }, 2.2, 2.6)
    for (let i = 0; i <= 11; i++) { const s = -13.4 + i * 26.8 / 11; front.block(green, { s0: s - 0.2, s1: s + 0.2, z0: 47, z1: 49.5 }, 2.2, 2.6, { ends: true, top: false, under: false }) }
    for (let i = 0; i < 11; i++) { const s = -13.4 + (i + 0.5) * 26.8 / 11; front.panel(pale, { s0: s - 0.9, s1: s + 0.9, z0: 47, z1: 48.2 }, 2.35) }
  } else front.block(green, { s0: -13.6, s1: 13.6, z0: 47, z1: 49.9 }, 0, 2.6)

  // --- Main block, two halves alike.
  const STEPS: [number, number, number][] = [[26, 38.3, 37.7], [38.3, 63.8, 35], [63.8, 87.9, 32.4], [87.9, 114.2, 29.8], [114.2, END, 27.2]]
  for (const side of [-1, 1]) {
    const X = (x: number) => side * x
    const wallShape: XY[] = [[41.5, 0], [END, 0], [END, par(END)], [29.6, par(29.6)], [41.5, SHOULDER]]
    const rearShape: XY[] = [[24.6, 11.5], [END, 11.5], [END, par(END)], [24.6, par(24.6)]]
    const f = new Face([0, MF], [1, MF]), b = new Face([0, MB], [-1, MB])
    paint(coral, f, wallShape.map(([s, z]): XY => [X(s), z]))
    paint(coral, b, rearShape.map(([s, z]): XY => [-X(s), z]))
    paint(red, b, [[-X(26), 0], [-X(END), 0], [-X(END), 11.5], [-X(26), 11.5]])
    const e = side > 0 ? new Face([END, MF], [END, MB]) : new Face([-END, MB], [-END, MF])
    e.panel(coral, { s0: 0, s1: e.length, z0: LATTICE[1], z1: par(END) })
    e.panel(red, { s0: 0, s1: e.length, z0: 0, z1: LATTICE[1] })
    // Inner faces and tops of the parapets, and the stepped roof behind them.
    const T = 0.5
    const run = (a: V3, b1: V3, c: V3, d: V3, n: V3, p = coral) => shaded(p, [a, b1, c, d], [n, n, n, n])
    for (const [y, s] of [[MF, 1], [MB, -1]] as const) {
      const x0 = y === MF ? 29.6 : 24.6
      run([X(x0), y, par(x0)], [X(END), y, par(END)], [X(END), y + s * T, par(END)], [X(x0), y + s * T, par(x0)], [0, 0, 1])
      for (const [a, c, z] of STEPS) run([X(Math.max(a, x0)), y + s * T, z], [X(c), y + s * T, z], [X(c), y + s * T, par(c)], [X(Math.max(a, x0)), y + s * T, par(Math.max(a, x0))], [0, s, 0])
    }
    run([X(END), MF, par(END)], [X(END), MB, par(END)], [X(END - T), MB, par(END)], [X(END - T), MF, par(END)], [0, 0, 1])
    run([X(END - T), MF, 27.2], [X(END - T), MB, 27.2], [X(END - T), MB, par(END)], [X(END - T), MF, par(END)], [-side, 0, 0])
    STEPS.forEach(([a, c, z], i) => {
      run([X(a), MF + T, z], [X(c), MF + T, z], [X(c), MB - T, z], [X(a), MB - T, z], [0, 0, 1], roof)
      const next = STEPS[i + 1]
      if (next) run([X(c), MF + T, next[2]], [X(c), MB - T, next[2]], [X(c), MB - T, z], [X(c), MF + T, z], [side, 0, 0])
    })
    run([X(26), MF + T, 12], [X(26), MB - T, 12], [X(26), MB - T, 37.7], [X(26), MF + T, 37.7], [-side, 0, 0])
    run([X(24.6), MB, 11.5], [X(24.6), TB, 11.5], [X(24.6), TB, par(24.6)], [X(24.6), MB, par(24.6)], [-side, 0, 0])
    run([X(24.6), TB, 37.7], [X(24.6), MB - T, 37.7], [X(26), MB - T, 37.7], [X(26), TB, 37.7], [0, 0, 1], roof)

    // Red base: arches, portholes and the diagonal lattice over a glazed gallery.
    const spans: [number, number][] = [[42.5, 89.05], [108.35, END]]
    spans.forEach(([a, c], which) => {
      const s0 = side > 0 ? a : -c, s1 = side > 0 ? c : -a, w = c - a
      // The base stands just proud of the wall.
      const base = 0.25, lat: Rect = { s0: s0 + 0.5, s1: s1 - 0.5, z0: LATTICE[0], z1: LATTICE[1] - 0.45 }
      f.block(red, { s0, s1, z0: 0, z1: LATTICE[1] }, 0, base, { ends: true, top: true, under: false })
      const bays = Math.round(w / 3.9), bay = w / bays
      if (detail) {
        f.glass(navy, lat, base + 0.05, bays * 2, 2)
        const cells = Math.round((lat.s1 - lat.s0) / 2.05), cw = (lat.s1 - lat.s0) / cells, hh = (lat.z1 - lat.z0) / 2, t = 0.2
        for (let i = 0; i < cells; i++) for (const row of [0, 1]) for (const flip of [0, 1]) {
          const a0 = lat.s0 + (i + flip) * cw, a1 = lat.s0 + (i + 1 - flip) * cw, z = lat.z0 + row * hh
          paint(red, f, [[a0 - t, z], [a0 + t, z], [a1 + t, z + hh], [a1 - t, z + hh]], base + 0.16 + flip * 0.03)
        }
        for (let i = 0; i < bays; i++) porthole(win, f, s0 + (i + 0.5) * bay, 4.05, 0.72, base + 0.08, 12)
      } else {
        const n = Math.round(w / 5.8), cw = w / n
        f.panel(navy, lat, base + 0.1)
        for (let i = 0; i < n; i++) for (const flip of [0, 1]) {
          const a0 = s0 + (i + flip) * cw, a1 = s0 + (i + 1 - flip) * cw
          paint(red, f, [[a0 - 0.45, lat.z0], [a0 + 0.45, lat.z0], [a1 + 0.45, lat.z1], [a1 - 0.45, lat.z1]], base + 0.22 + flip * 0.05)
        }
      }
      const arches = Math.max(1, Math.round(w / 11.6)), aw = w / arches
      for (let i = 0; i < arches; i++) {
        const c0 = s0 + (i + 0.5) * aw, r = Math.min(aw, 12) / 2 - 0.9, n = detail ? 10 : 6
        const arc = Array.from({ length: n + 1 }, (_, j): XY => { const g = Math.PI * j / n; return [c0 + r * Math.cos(g), 2.75 * Math.sin(g) + 0.02] })
        const draw = () => paint(win, f, arc, base + 0.1)
        if (detail) panes(win, 6, 1, 0, draw, (v) => [(f.from(v) - c0 + r) / r * 3, v[2] / 2.8]); else draw()
      }
      // Mural: leaves over the coral, in the pattern of the photos.
      const o = LATTICE[1], topOf = (s: number) => which ? 99 : read(LONG_TOPS, side > 0 ? s - s0 : s1 - s)
      const put = (p: Part, r: XY[], d: number) => paint(p, f, r.map(([s, z]): XY => [s0 + s, o + z]), d)
      const tiles = which ? 1 : 3, tw = w / tiles, sx = tw / LEAF_W
      const place = (r: XY[], i: number): XY[] => r.map(([s, z]): XY => [(i + (((i % 2 === 0) === (side > 0)) !== !!which ? s : LEAF_W - s) / LEAF_W) * tw, z])
      if (which) put(lime, place(SILHOUETTE, 0), 0.1)
      else put(aqua, [[0, 0], [w, 0], ...LONG_TOPS.map(([s, z]): XY => [side > 0 ? s : w - s, z]).sort((p, q) => q[0] - p[0])], 0.1)
      // The long wall is the bluer of the two, so its ground and its leaves change places.
      const tone = { dark: sea, aqua: which ? aqua : lime, pale, coral }
      if (!which) LONG_TOPS.forEach(([s, z], i) => {
        const [a, b] = [LONG_TOPS[i - 1], LONG_TOPS[i + 1]]
        if (!a || !b || a[1] > z || b[1] > z) return
        // Each tip is a leaf of two halves on a dark rib.
        const q = (x: number, y: number): XY => [side > 0 ? x : w - x, y], foot = z - 6.5
        put(i % 4 === 1 ? pale : lime, under([[s, z - 0.1], [s - 0.75, z - 2.6], [s - 0.9, z - 4.6], [s - 0.2, foot]], (v) => read(LONG_TOPS, v)).map(([x, y]) => q(x, y)), 0.13)
        if (detail) put(sea, [q(s, z - 0.8), q(s + 0.12, z - 3), q(s - 0.1, foot - 1.5), q(s - 0.35, foot - 1.5), q(s - 0.12, z - 3)], 0.2)
      })
      for (let i = 0; i < tiles; i++) for (const [j, l] of LEAVES.entries()) {
        if (!detail && (!which || l.tone === 'coral' || j > 12 || (l.tone === 'dark' && j !== 3))) continue
        const r = under(place(l.at, i), (s) => topOf(s0 + s))
        try { put(tone[l.tone], r, l.tone === 'dark' ? 0.2 : 0.16) } catch { /* lowered into itself: leave the leaf out */ }
      }
      // Windows, one to a bay and storey.
      windowsOn(f, s0, bays, bay, detail ? 0.28 : 0.26)
    })
    function windowsOn(w: Face, s0: number, bays: number, bay: number, d: number, sign = 1, first = 0, framed = true) {
      for (let i = 0; i < bays; i++) {
        const s = s0 + (i + 0.5) * bay, n = rows(sign * s)
        if (detail) for (let k = first; k <= n; k++) pane(win, w, s, rowZ(k), 1.6, 1.6, d, framed ? shade : undefined)
        else for (let k = first; k <= n; k += framed ? 2 : 3) {
          const last = Math.min(k + (framed ? 1 : 2), n)
          w.panel(win, { s0: s - 0.95, s1: s + 0.95, z0: rowZ(k) - 0.75, z1: rowZ(last) + 0.75 }, d)
        }
      }
    }
    // Windows of the wall that shows beside the tower, over the wing.
    windowsOn(f, side > 0 ? 34.7 : -42.5, 2, 3.9, 0.12, 1, 6)
    // The rear, taken to be like the front without its base: no photo shows it.
    const rb = Math.round((END - 26) / 3.9), rw = (END - 26) / rb
    windowsOn(b, side > 0 ? -END : 26, rb, rw, 0.12, 1, 0, false)
    for (let i = 0; i < 4; i++) {
      const s = (i + 0.5) * e.length / 4
      if (detail) for (let k = -3; k <= 5; k++) pane(win, e, s, rowZ(k), 1.6, 1.6, 0.12, shade)
      else for (let k = -3; k <= 5; k += 3) e.panel(win, { s0: s - 0.95, s1: s + 0.95, z0: rowZ(k) - 0.75, z1: rowZ(k + 2) + 0.75 }, 0.12)
    }

    // --- The statue: a heraldic dolphin, head down, its tail over the end wall.
    const SX = 124.5, SY = 15.2, SZ = 32.7
    box(green, green, Math.min(X(115.6), X(127.2)), Math.max(X(115.6), X(127.2)), 9.6, 20.8, 27.2, SZ)
    fish(sea, detail ? shade : null, (a, bb, h) => [X(SX + a), SY + bb, SZ + h], detail)
  }

  // --- The four wings with their round balcony towers and shell urns.
  for (const cx of [-WINGS[0], -WINGS[1], WINGS[1], WINGS[0]]) {
    const inner = Math.abs(cx) < 50, x0 = cx - HALF, x1 = cx + HALF, MID = 10.2
    const ring: XY[] = [[x0, WF], [x1, WF], [x1, MF], [x0, MF]]
    const [ff, fr, , fl] = faces(ring)
    for (const f of [ff, fr, fl]) {
      f.panel(red, { s0: 0, s1: f.length, z0: 0, z1: MID })
      f.panel(coral, { s0: 0, s1: f.length, z0: MID, z1: WTOP })
    }
    const back = inset(ring, 0.4)
    rim(coral, ring, back, WTOP)
    shell(coral, back, back, WROOF, WTOP, true)
    fill(roof, back, WROOF)
    box(coral, roof, cx - 4.6, cx + 4.6, -30.6, -21, WROOF, 27.1)
    const outer = Math.sign(cx)
    for (const f of [fr, fl]) {
      const n = 9, bay = f.length / n, facing = Math.sign(f.n[0])
      // The inner sides of the two outer wings have balconies down to the ground.
      const plain = !inner && facing !== outer
      for (let i = 0; i < n; i++) {
        const s = (i + 0.5) * bay
        if (!plain) detail ? f.glass(navy, { s0: s - 1.1, s1: s + 1.1, z0: 0.3, z1: MID - 0.5 }, 0.1, 1, 3) : f.panel(navy, { s0: s - 1.15, s1: s + 1.15, z0: 0.3, z1: MID - 0.5 }, 0.12)
        for (let k = plain && detail ? -4 : 0; k < 5; k++) {
          const z = 11.8 + k * STOREY
          if (z < 0.8) continue
          if (detail) {
            pane(win, f, s, z, 1.7, 1.95, 0.12, shade)
            if (k < 0 ? true : (i + k) % 2 === 0) balcony(f, s, Math.max(0.26, z - 1.15), coral, pale, k < 0 ? bay / 2 : 1.35)
          } else if (k === 0 || k === 2) f.panel(win, { s0: s - 1, s1: s + 1, z0: z - 0.9, z1: z + (k ? 2 : 1) * STOREY + 0.9 }, 0.12)
        }
        if (plain && !detail) f.panel(win, { s0: s - 1, s1: s + 1, z0: 0.9, z1: MID - 0.6 }, 0.12)
      }
    }
    for (const s of [2.6, 2 * HALF - 2.6]) {
      if (detail) {
        ff.glass(navy, { s0: s - 1.3, s1: s + 1.3, z0: 0.3, z1: MID - 0.5 }, 0.1, 2, 3)
        for (let k = 0; k < 5; k++) pane(win, ff, s, 11.8 + k * STOREY, 2.5, 1.95, 0.12, shade)
      } else {
        ff.panel(navy, { s0: s - 1.35, s1: s + 1.35, z0: 0.3, z1: MID - 0.5 }, 0.12)
        for (const [a, c] of [[0, 1], [2, 4]]) ff.panel(win, { s0: s - 1.3, s1: s + 1.3, z0: 11 + a * STOREY, z1: 12.7 + c * STOREY }, 0.12)
      }
    }
    if (detail) for (const f of [ff, fr, fl]) f.block(coral, { s0: 0, s1: f.length, z0: WTOP - 0.5, z1: WTOP }, 0, 0.25)
    roundTower([cx, COL_Y])
  }
  // One face of a rail's end is enough: the one turned to the lagoon.
  function facingUs(n: V3) { return n[1] < 0 || (Math.abs(n[1]) < 0.1 && n[0] > 0) }
  function balcony(f: Face, s: number, z: number, slab: Part, rail: Part, half: number) {
    const D = 1.35, r = { s0: s - half, s1: s + half }
    f.block(slab, { ...r, z0: z - 0.25, z1: z }, 0, D)
    f.block(rail, { ...r, z0: z + 0.05, z1: z + 1.05 }, D - 0.06, D - 0.02, { ends: false, top: false, under: false })
    // The rail's back is seen from above.
    const v = (q: number, zz: number, d: number) => f.at(q, zz, d), m: V3 = [-f.n[0], -f.n[1], 0]
    shaded(rail, [v(r.s0, z, D - 0.06), v(r.s1, z, D - 0.06), v(r.s1, z + 1.05, D - 0.06), v(r.s0, z + 1.05, D - 0.06)], [m, m, m, m])
    const t = f.along
    for (const [q, k] of [[r.s0, -1], [r.s1, 1]]) {
      const n: V3 = [t[0] * k, t[1] * k, 0], w: V3 = [-n[0], -n[1], 0]
      const c = [v(q, z, 0), v(q, z, D), v(q, z + 1.05, D), v(q, z + 1.05, 0)]
      shaded(rail, c, facingUs(n) ? [n, n, n, n] : [w, w, w, w])
    }
  }
  function roundTower(c: XY) {
    const N = 24, LEVELS = 10, H = 23.9, up = H / LEVELS
    const ringAt = (r: number, n = N): XY[] => Array.from({ length: n }, (_, i): XY => { const g = (i + 0.5) / n * 2 * Math.PI - Math.PI / 2; return [c[0] + r * Math.cos(g), c[1] + r * Math.sin(g)] })
    /** A curved panel between two angles, as `n` flat pieces shaded round. */
    const arc = (p: Part, r: number, g0: number, g1: number, z0: number, z1: number, n: number, way: 1 | -1 = 1) => {
      for (let i = 0; i < n; i++) {
        const [a, b] = [g0 + (g1 - g0) * i / n, g0 + (g1 - g0) * (i + 1) / n]
        const pt = (g: number, z: number): V3 => [c[0] + r * Math.cos(g), c[1] + r * Math.sin(g), z], nn = (g: number): V3 => [way * Math.cos(g), way * Math.sin(g), 0]
        shaded(p, [pt(a, z0), pt(b, z0), pt(b, z1), pt(a, z1)], [nn(a), nn(b), nn(b), nn(a)])
      }
    }
    const cap = ringAt(COL_R + 0.35, detail ? N : 14)
    if (!detail) {
      const r = ringAt(COL_R, 14)
      shell(green, r, r, 0, H)
      // Two storeys of dark openings and pale railings at a time.
      for (let k = 0; k < 5; k++) for (let i = 0; i < 5; i++) {
        const g = -Math.PI / 2 + (i - 2) * Math.PI / 4, z = k * up * 2 + 0.4
        arc(navy, COL_R + 0.1, g - 0.3, g + 0.3, z + 1.9, z + 4, 1)
        arc(sea, COL_R + 0.1, g - 0.3, g + 0.3, z, z + 1.9, 1)
      }
    } else {
      const core = ringAt(COL_R - 1, 12)
      shell(shade, core, core, 0, H)
      const A0 = -Math.PI * 1.06, A1 = Math.PI * 0.06, G = (A1 - A0) / 6
      for (let i = 0; i <= 6; i++) {
        // Posts, with their returns, the whole height.
        const g = A0 + i * G, w = 0.11
        arc(green, COL_R, g - w, g + w, 0, H, 1)
        for (const s of [-1, 1]) {
          const q = g + s * w, n: V3 = [-Math.sin(q) * s, Math.cos(q) * s, 0]
          const pt = (r: number, z: number): V3 => [c[0] + r * Math.cos(q), c[1] + r * Math.sin(q), z]
          shaded(green, [pt(COL_R - 0.5, 0), pt(COL_R, 0), pt(COL_R, H), pt(COL_R - 0.5, H)], [n, n, n, n])
        }
        // The strings of lamps that ring the towers at night stand on the posts.
        if (i < 6 && i > 0) for (let k = 1; k <= LEVELS - 1; k += 2) bead(lamp, [c[0] + (COL_R + 0.1) * Math.cos(g), c[1] + (COL_R + 0.1) * Math.sin(g), k * up], 0.22, [Math.cos(g), Math.sin(g), 0])
      }
      for (let k = 0; k <= LEVELS; k++) {
        const z = k * up, z0 = Math.max(0, z - 0.2), z1 = Math.min(H, z + 0.2)
        arc(green, COL_R - 0.03, A0, A1, z0, z1, 12)
        if (k < LEVELS) for (let i = 0; i < 6; i++) arc(pale, COL_R - 0.12, A0 + i * G + 0.11, A0 + (i + 1) * G - 0.11, z1, z1 + 1.05, 2)
        // Floors, seen from above and below through the openings.
        if (k > 0 && k < LEVELS) for (let i = 0; i < 12; i++) {
          const [a, b] = [A0 + (A1 - A0) * i / 12, A0 + (A1 - A0) * (i + 1) / 12], pt = (r: number, g: number, zz: number): V3 => [c[0] + r * Math.cos(g), c[1] + r * Math.sin(g), zz]
          shaded(green, [pt(COL_R - 1, a, z0), pt(COL_R - 0.03, a, z0), pt(COL_R - 0.03, b, z0), pt(COL_R - 1, b, z0)], Array(4).fill([0, 0, -1]) as V3[])
        }
      }
    }
    shell(green, cap, cap, H, H + 1.5)
    fill(green, cap, H + 1.5)
    if (detail) fill(green, cap, H, false)
    const Z = H + 1.5
    const profile: [number, number][] = detail
      ? [[2.3, Z], [1.5, Z + 0.85], [2.3, Z + 1.6], [3.3, Z + 3.1], [4, Z + 4.7], [4.75, Z + 6], [5.3, Z + 6.6]]
      : [[2.2, Z], [1.5, Z + 0.9], [3.6, Z + 3.6], [5.3, Z + 6.6]]
    fluted(sea, c, profile, 8, 0.25, 1.3, detail ? 5 : 2, { part: roof, z: Z + 5.7 })
  }

  // --- The entrance court: striped tents, the stair of shells, the fountain.
  const spine: XY[] = [[-6.2, -26.2], [6.2, -26.2], [6.2, TF], [-6.2, TF]]
  block(coral, roof, spine, 0, 13.4)
  const sf = faces(spine)
  if (detail) for (const f of [sf[0], sf[1], sf[3]]) {
    // The striped awning over it, scalloped at the foot.
    const n = Math.round(f.length / 0.8), w = f.length / n
    f.block(coral, { s0: 0, s1: f.length, z0: 9.4, z1: 13.4 }, 0, 0.12, { ends: false, top: false, under: true })
    for (let i = 0; i < n; i += 2) paint(pale, f, [[i * w, 9.4], [(i + 0.5) * w, 8.9], [(i + 1) * w, 9.4], [(i + 1) * w, 13.4], [i * w, 13.4]], 0.18)
  }
  sf[0].panel(red, { s0: 0, s1: 12.4, z0: 0, z1: 1.2 }, 0.05)
  detail ? sf[0].glass(navy, { s0: 3.2, s1: 9.2, z0: 0.1, z1: 8.4 }, 0.12, 4, 3) : sf[0].panel(navy, { s0: 3.2, s1: 9.2, z0: 0.1, z1: 8.6 }, 0.12)
  // Five shells step down the red stair wall in front of the tower.
  const FALL: [number, number, number][] = [[-9, -12.8, 25.4], [-12.8, -16.9, 22.8], [-16.9, -20.9, 20.2], [-20.9, -24.6, 17.6], [-24.6, -28.6, 15.4]]
  FALL.forEach(([y1, y0, z], i) => {
    const wallTop = z - 1.7
    if (i < 4) {
      box(red, red, -1.7, 1.7, y0 + 1.4, i ? y1 + 1.4 : TF, 12.8, wallTop)
      if (detail) for (const f of [new Face([1.7, y0 + 1.4], [1.7, y1 + 1.4]), new Face([-1.7, y1 + 1.4], [-1.7, y0 + 1.4])])
        for (let q = 13.6; q < wallTop - 0.4; q += 1.1) zigzag(coral, f, q)
    }
    const c: XY = [0, (y0 + y1) / 2]
    fluted(sea, c, detail ? [[0.5, z - 1.9], [0.9, z - 1.5], [1.6, z - 0.7], [2.15, z - 0.1]] : [[0.6, z - 1.9], [2.15, z - 0.1]], 8, 0.16, 0.35, detail ? 3 : 1, detail ? { part: roof, z: z - 0.5 } : { part: sea, z: z - 0.4 })
  })
  function zigzag(p: Part, f: Face, z: number) {
    const n = 5, w = f.length / n
    for (let i = 0; i < n; i++) {
      const [a, b] = i % 2 ? [0.4, 0] : [0, 0.4]
      paint(p, f, [[i * w, z + a], [(i + 1) * w, z + b], [(i + 1) * w, z + b + 0.32], [i * w, z + a + 0.32]], 0.06)
    }
  }
  for (const side of [-1, 1]) {
    // A square tent each side, over a coral hall, with a terrace before it.
    const lo = side > 0 ? 6.2 : -23.2, hi = lo + 17, cx = side * 14.7, y0 = -19.6, y1 = TF
    const hall: XY[] = [[lo, y0], [hi, y0], [hi, y1], [lo, y1]], f = new Face([lo, y0], [hi, y0])
    f.panel(coral, { s0: 0, s1: 17, z0: 0, z1: 11.4 })
    box(red, roof, lo, hi, y0 - 2, y0, 0, 5.6)
    const g = new Face([lo, y0 - 2], [hi, y0 - 2])
    for (let i = 0; i < 4; i++) {
      const s = 2.1 + i * 4.25
      if (detail) {
        paintGlass(f, [[s - 1.6, 5.7], [s + 1.6, 5.7], [s + 0.9, 7.6], [s + 1.3, 10], [s - 1.3, 10], [s - 0.9, 7.6]])
        g.glass(navy, { s0: s - 1.5, s1: s + 1.5, z0: 0.2, z1: 4.4 }, 0.1, 2, 1)
      } else { f.panel(navy, { s0: s - 1.3, s1: s + 1.3, z0: 5.8, z1: 9.8 }, 0.12); g.panel(navy, { s0: s - 1.5, s1: s + 1.5, z0: 0.2, z1: 4.4 }, 0.12) }
    }
    if (detail) {
      const rail = (a: Face, d: number) => a.panel(pale, { s0: 0, s1: a.length, z0: 5.6, z1: 6.5 }, d)
      rail(g, 0.02)
      rail(new Face([hi, y0 - 1.9], [lo, y0 - 1.9]), 0)
    }
    const eave = inset(hall, -0.35), apex: V3 = [cx, (y0 + y1) / 2, 15.7]
    for (let i = 0; i < 4; i++) {
      const a = eave[i], b = eave[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = detail ? 2 * Math.round(L / 1.7) + 1 : 3
      for (let j = 0; j < n; j++) {
        const at = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z], part = j % 2 ? (detail ? pale : sea) : coral
        const [p, q] = [at(j / n, 11.4), at((j + 1) / n, 11.4)]
        part.tri(p, q, apex)
        if (i !== 2) part.quad(at(j / n, 10.4), at((j + 1) / n, 10.4), q, p)
      }
    }
  }
  function paintGlass(f: Face, r: XY[]) {
    panes(navy, 1, 1, r[0][1], () => paint(navy, f, r, 0.1), (v) => [Math.min(1, Math.max(0, (f.from(v) - r[0][0]) / 3.2)), Math.min(1, (v[2] - 5.7) / 4.3)])
  }

  // The fountain: a scalloped bowl on four cut-out dolphins, in a round pool.
  const FC: XY = [0, -35.7], POOL: XY = [0, -40]
  const circle = (c: XY, r: number, n: number): XY[] => Array.from({ length: n }, (_, i): XY => [c[0] + r * Math.cos(i / n * 2 * Math.PI), c[1] + r * Math.sin(i / n * 2 * Math.PI)])
  const kerb = circle(POOL, 11.2, detail ? 36 : 16), lip = circle(POOL, 10.3, detail ? 36 : 16)
  shell(red, kerb, kerb, 0, 1.4); rim(red, kerb, lip, 1.4); shell(red, lip, lip, 1.05, 1.4, true); fill(aqua, lip, 1.05)
  fluted(sea, FC, detail ? [[2.4, 7.2], [3.6, 7.5], [5.1, 8.5], [6.5, 9.9], [7.5, 11.2], [8, 11.7]] : [[2.4, 7.2], [5.6, 9], [8, 11.7]], detail ? 12 : 9, 0.1, 0.8, detail ? 4 : 2, { part: detail ? pale : sea, z: 11.1 })
  fill(sea, circle(FC, 2.4, 12), 7.2, false)
  for (let i = 0; i < 4; i++) {
    const g = Math.PI / 4 + i * Math.PI / 2, d: XY = [Math.cos(g), Math.sin(g)]
    cutout(aqua, FC, d)
  }
  /** One flat dolphin of the fountain, traced from the photo of July 2022, standing on a radius. */
  function cutout(p: Part, c: XY, d: XY) {
    const full: XY[] = [[-1.75, 0], [1.9, 0], [2.3, 1.15], [1.45, 1.5], [1.95, 2.3], [1.45, 3.4], [0.65, 4.2], [-0.5, 5.2], [-1.1, 6.5], [-1.05, 7.2], [-0.7, 7.5], [-0.25, 6.9], [0.15, 6.2], [1.45, 6], [1.2, 6.7], [1.6, 7.3], [0.55, 8.2], [-0.5, 8.6], [-1.45, 8.45], [-2.05, 7.7], [-2.15, 6.4], [-1.9, 4.5], [-2.05, 3.5], [-1.9, 1.9]]
    const shape = detail ? full : [0, 1, 2, 5, 7, 8, 12, 13, 15, 17, 19, 21, 22].map((i) => full[i])
    const R = 4.3, T = 0.45, n: XY = [-d[1], d[0]]
    const at = (a: number, h: number, t: number): V3 => [c[0] + d[0] * (R + a) + n[0] * t, c[1] + d[1] * (R + a) + n[1] * t, 1.05 + h * 0.94]
    for (const s of [-1, 1]) {
      const m: V3 = [n[0] * s, n[1] * s, 0]
      for (const t of ears(shape)) p.tri(...(t.map((i) => at(...shape[i], T * s)) as [V3, V3, V3]), undefined, undefined, undefined, [m, m, m])
      if (!detail) continue
      // The eye and the drawn lines are painted on.
      const mark = (r: XY[], part: Part, o: number) => { const q = area(r) < 0 ? [...r].reverse() : r; for (const t of ears(q)) part.tri(...(t.map((i) => at(...q[i], (T + o) * s)) as [V3, V3, V3]), undefined, undefined, undefined, [m, m, m]) }
      const eye = (r: number): XY[] => Array.from({ length: 10 }, (_, i): XY => [0.85 + r * Math.cos(i / 5 * Math.PI), 2 + r * 1.2 * Math.sin(i / 5 * Math.PI)])
      mark(eye(0.42), pale, 0.05); mark(eye(0.2), shade, 0.09)
      mark([[-1.5, 2.6], [-1, 3.3], [-0.9, 2.9], [-0.35, 3.6], [-0.3, 3.1], [0.3, 3.7], [0.35, 3.2], [0.9, 3.5], [0.35, 3.05], [0.2, 3.45], [-0.3, 2.95], [-0.4, 3.35], [-0.95, 2.75], [-1, 3.05]], sea, 0.05)
    }
    shape.forEach((a, i) => {
      const b = shape[(i + 1) % shape.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, nh = -(b[0] - a[0]) / l
      if (nh < -0.99 && a[1] === 0) return
      const m: V3 = [d[0] * nx, d[1] * nx, nh]
      shaded(p, [at(...a, -T), at(...b, -T), at(...b, T), at(...a, T)], [m, m, m, m])
    })
  }

  // --- The lobby and the arrival side, plain: lidar and OSM only.
  const lobby: XY[] = [[24.6, TB], [24.6, MB], [55.9, MB], [1.1, 79.8], [-9.4, 69.3], [-21.9, 81.7], [-47.9, 55.8], [-37, 44.6], [-37, 31.4], [-33.9, 31.4], [-33.9, MB], [-24.6, MB], [-24.6, TB]]
  block(coral, roof, lobby, 0, 13.4)
  block(coral, roof, [[26, MB], [55.5, MB], [40, 40.9], [30, 40.9]], 13, 15.6)
  const oct = (r: number) => circle([0, 34], r, 8).map(([x, y]): XY => { const g = Math.PI / 8, dx = x, dy = y - 34; return [dx * Math.cos(g) - dy * Math.sin(g), 34 + dx * Math.sin(g) + dy * Math.cos(g)] })
  shell(coral, oct(16.2), oct(16.2), 12.8, 15); shell(aqua, oct(16.6), oct(8.7), 15, 17.4)
  shell(coral, oct(8.4), oct(8.4), 17.2, 21.4); shell(aqua, oct(8.8), oct(5.4), 21.4, 23.6)
  shell(coral, oct(5.2), oct(5.2), 23.4, 25.9); shell(aqua, oct(5.5), oct(0.1), 25.9, 28.4)
  for (const [r, z] of [[16.6, 15], [8.8, 21.4], [5.5, 25.9]]) rim(aqua, oct(r), oct(r - 0.45), z, false)
  // The hall and canopy at the arrival court, square to the compass.
  const K = 43.6 * Math.PI / 180, turnTo = (e: number, n: number): XY => [e * Math.cos(K) + n * Math.sin(K) + 1.2, -e * Math.sin(K) + n * Math.cos(K)]
  const rectNE = (e0: number, e1: number, n0: number, n1: number) => [turnTo(e0, n0), turnTo(e1, n0), turnTo(e1, n1), turnTo(e0, n1)]
  const hall = rectNE(-73.5, -53.5, 16.5, 32.5), ridge = [turnTo(-66.5, 24.5), turnTo(-60.5, 24.5)]
  shell(coral, hall, hall, 12.6, 18.6)
  const over = inset(hall, -0.5), Z = 18.6
  const up3 = (q: XY, z: number): V3 => [q[0], q[1], z]
  aqua.quad(up3(over[0], Z), up3(over[1], Z), up3(ridge[1], 22.3), up3(ridge[0], 22.3))
  aqua.quad(up3(over[2], Z), up3(over[3], Z), up3(ridge[0], 22.3), up3(ridge[1], 22.3))
  aqua.tri(up3(over[1], Z), up3(over[2], Z), up3(ridge[1], 22.3))
  aqua.tri(up3(over[3], Z), up3(over[0], Z), up3(ridge[0], 22.3))
  rim(aqua, over, inset(hall, 0.02), Z, false)

  const near = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)))
  /** What the night photos show lit: the urns, statues, fountain, the sloping roofs from below and the walls at their feet. */
  const lit = (p: V3, n: V3) => {
    const [x, y, z] = [Math.abs(p[0]), p[1], p[2]]
    if (x > 114 && z > 32.8) return 1
    if (y < -30 && z > 25.6 && n[2] < 0.95) return 1
    if (x < 9 && y < -26 && z < 13) return 0.55
    if (z > SHOULDER - 1 && n[2] > 0.5 && n[2] < 0.75 && y > TF && y < TB + 0.1) return 0.35 + 0.5 * near(z, 50, 24)
    if (x < 3 && y < -8 && z > 13) return 0.35
    return 0
  }
  const wash = (p: V3, n: V3) => (p[1] > MF - 0.6 && p[1] < MF + 0.1 && n[1] < -0.9 && Math.abs(p[0]) < 60 && p[2] > 10 ? 0.35 * near(Math.abs(p[0]), 62, 42) : 0)
  const spec = (s: MaterialSpec, floodlight?: MaterialSpec['floodlight']) => ({ ...s, ...(floodlight ? { floodlight } : {}) })
  return [
    { part: coral, material: spec(CORAL, wash) }, { part: red, material: spec(RED) }, { part: green, material: spec(GREEN, wash) },
    { part: sea, material: spec(SEA, lit) }, { part: win, material: spec(PALETTE.window) }, { part: navy, material: spec(detail ? windowVariant(2, 0x353c4e) : finish('glass-navy', 0x353c4e, 0.35)) },
    ...(detail ? [
      { part: aqua, material: spec(AQUA, lit) }, { part: pale, material: spec(PALE, lit) }, { part: lime, material: spec(finish('leaf-green', 0xa3c08f), wash) },
      { part: shade, material: spec(SHADE) }, { part: roof, material: spec(PALETTE.roof) }, { part: lamp, material: spec(finish('lamp-tower', 0x93c39d)) },
    ] : []),
  ]
}

/** A small lamp: a four-sided point standing off a wall. */
export function bead(p: Part, c: V3, r: number, n: V3) {
  const t: V3 = [-n[1], n[0], 0], q = (i: number, j: number): V3 => [c[0] + t[0] * i * r, c[1] + t[1] * i * r, c[2] + j * r], tip: V3 = [c[0] + n[0] * r, c[1] + n[1] * r, c[2]]
  const ring = [q(-1, 0), q(0, -1), q(1, 0), q(0, 1)]
  ring.forEach((a, i) => p.tri(a, ring[(i + 1) % 4], tip))
}

/**
 * The dolphin on each end of the roof, about 16.5 m tall: a heavy head on the
 * plinth with its mouth outward, the body rising and bending over, and the
 * tail fanned out past the end wall. Heights and reach from the lidar, the
 * pose from the photos of 2009 and 2014.
 */
function fish(p: Part, dark: Part | null, at: (a: number, b: number, h: number) => V3, detail: boolean) {
  const line: Station[] = detail
    ? [{ a: 4.1, h: 1.7, r: 1, w: 1.3 }, { a: 3.4, h: 1.9, r: 1.8, w: 2.4 }, { a: 2, h: 2.5, r: 2.7, w: 3.5 }, { a: 0.4, h: 3.6, r: 3.4, w: 4 }, { a: -0.9, h: 5.4, r: 3.4, w: 3.8 }, { a: -1.6, h: 7.4, r: 3.05, w: 3.3 }, { a: -1.9, h: 9.3, r: 2.65, w: 2.85 }, { a: -1.8, h: 11.1, r: 2.3, w: 2.45 }, { a: -1.2, h: 12.8, r: 2, w: 2.15 }, { a: -0.1, h: 14.2, r: 1.7, w: 1.95 }, { a: 1.4, h: 14.9, r: 1.3, w: 1.9 }, { a: 2.8, h: 14.6, r: 0.85, w: 2.1 }]
    : [{ a: 3.6, h: 1.8, r: 1.6, w: 2 }, { a: 1, h: 3, r: 3, w: 3.6 }, { a: -1.5, h: 6.5, r: 3, w: 3.1 }, { a: -1.9, h: 10.4, r: 2.4, w: 2.6 }, { a: -0.4, h: 14, r: 1.75, w: 2 }, { a: 2.6, h: 14.6, r: 0.9, w: 2 }]
  body(p, line, at, detail ? 16 : 8)
  /** A flat fin with a thickness, from its outline in some plane. */
  const fin = (outline: V3[], t: V3) => {
    const c = outline.reduce<V3>((s, q) => [s[0] + q[0] / outline.length, s[1] + q[1] / outline.length, s[2] + q[2] / outline.length], [0, 0, 0])
    const up = outline.map((q): V3 => [q[0] + t[0], q[1] + t[1], q[2] + t[2]]), dn = outline.map((q): V3 => [q[0] - t[0], q[1] - t[1], q[2] - t[2]])
    const e = cross(sub(outline[1], outline[0]), sub(outline[2], outline[0])), s = e[0] * t[0] + e[1] * t[1] + e[2] * t[2] > 0
    const face = (r: V3[], ccw: boolean) => { for (const [i, j, k] of flatEars(outline, t, s)) ccw ? p.tri(r[i], r[j], r[k]) : p.tri(r[i], r[k], r[j]) }
    face(up, true); face(dn, false)
    outline.forEach((_, i) => {
      const j = (i + 1) % outline.length, m = norm(cross(sub(dn[j], dn[i]), t)), o = sub(up[i], c), f = m[0] * o[0] + m[1] * o[1] + m[2] * o[2] < 0 ? -1 : 1
      const nn: V3 = [m[0] * f, m[1] * f, m[2] * f]
      shaded(p, [dn[i], dn[j], up[j], up[i]], [nn, nn, nn, nn])
    })
  }
  const flatEars = (r: V3[], t: V3, _s: boolean) => {
    // Flatten on the plane across `t`, turned so that the list runs counter-clockwise seen from `t`.
    const n = norm(t), u = norm(Math.abs(n[2]) < 0.9 ? cross([0, 0, 1], n) : cross([1, 0, 0], n)), v = cross(n, u)
    const q = r.map((c): XY => [c[0] * u[0] + c[1] * u[1] + c[2] * u[2], c[0] * v[0] + c[1] * v[1] + c[2] * v[2]])
    if (area(q) >= 0) return ears(q)
    const back = q.map((_, i) => q.length - 1 - i)
    return ears([...q].reverse()).map(([a, b, c]): [number, number, number] => [back[a], back[b], back[c]])
  }
  const dir = (a: number, b: number, h: number): V3 => { const [o, q] = [at(0, 0, 0), at(a, b, h)]; return sub(q, o) }
  // The tail: two scalloped flukes, drooping outward.
  const tail: XY[] = detail
    ? [[0.2, 0], [0.7, 1.7], [2, 3.5], [3.9, 5.1], [4.7, 4.5], [5.4, 4.3], [5.5, 3.4], [6.2, 2.8], [5.9, 2], [6.4, 1.1], [5.8, 0]]
    : [[0.2, 0], [2, 3.4], [3.9, 5.1], [6.1, 3], [5.8, 0]]
  for (const s of [-1, 1]) fin(tail.map(([a, b]): V3 => at(a, b * s, 15.2 - 0.3 * (a - 1.6) - 0.06 * b)), dir(0.08, 0, 0.26))
  // The spined fin down its back, and a fin on each cheek.
  const spine: XY[] = detail
    ? [[-1.6, 1.5], [-4.2, 2.2], [-3.9, 3.4], [-5.2, 4.3], [-4.5, 5.2], [-5.6, 6.4], [-4.7, 7.1], [-5.3, 8.5], [-4.5, 9], [-4.7, 10.4], [-3.6, 11.4], [-2.4, 8], [-1.8, 4]]
    : [[-1.6, 1.5], [-5, 3.6], [-5.4, 6.4], [-4.8, 9.6], [-2.4, 8]]
  fin(spine.map(([a, h]): V3 => at(a, 0, h)), dir(0, 0.28, 0))
  for (const s of [-1, 1]) {
    const cheek: [number, number, number][] = detail
      ? [[0.6, 2.9, 2.4], [-0.6, 4.7, 1.2], [-1.3, 4.5, 2.1], [-2.2, 5.3, 2.4], [-1.9, 4.6, 3.3], [-2.4, 4.8, 4.4], [-1, 3, 4.4]]
      : [[0.6, 2.9, 2.2], [-1.6, 5.1, 1.8], [-2, 4.8, 4], [-1, 3, 4.4]]
    const q = cheek.map(([a, b, h]) => at(a, b * s, h))
    const n = norm(cross(sub(q[1], q[0]), sub(q.at(-1)!, q[0])))
    // Bring the fin's corners into one plane before giving it a thickness.
    const o = q[0], plane = q.map((v): V3 => { const k = (v[0] - o[0]) * n[0] + (v[1] - o[1]) * n[1] + (v[2] - o[2]) * n[2]; return [v[0] - n[0] * k, v[1] - n[1] * k, v[2] - n[2] * k] })
    fin(plane, [n[0] * 0.2, n[1] * 0.2, n[2] * 0.2])
  }
  if (!detail) return
  // Lips, and a ringed eye each side.
  for (const [h, r, a] of [[2.35, 0.42, 4.4], [1.05, 0.46, 4.2]]) {
    const arc = Array.from({ length: 9 }, (_, i) => { const g = (i / 8 - 0.5) * Math.PI; return { a: a - 1.7 + 1.7 * Math.cos(g), b: 2.1 * Math.sin(g), h: h + 0.55 * Math.sin(g) ** 2 } })
    const lips = arc.map((c, i) => Array.from({ length: 6 }, (_, j): V3 => {
      const g = j / 6 * 2 * Math.PI, e = (i / 8 - 0.5) * Math.PI, k = r * (i === 0 || i === 8 ? 0.15 : 1)
      return at(c.a + Math.cos(e) * Math.cos(g) * k, c.b + Math.sin(e) * Math.cos(g) * k, c.h + Math.sin(g) * k)
    }))
    skin(p, lips, true, away(lips, true, (i) => at(arc[i].a, arc[i].b, arc[i].h)))
  }
  for (const s of [-1, 1]) for (const [r, o, part] of [[0.95, 0.16, p], [0.5, 0.34, dark ?? p]] as const) {
    // Discs set on the cheek, bulging a little.
    const c = { a: 0.1, b: 3.3 * s, h: 6.3 }, N = 10
    const rows = [[1, 0], [0.75, o * 0.8], [0, o]].map(([k, out]) => Array.from({ length: N }, (_, j): V3 => {
      const g = j / N * 2 * Math.PI
      return at(c.a + r * k * Math.cos(g) + 0.12, c.b + s * (out + (part === p ? 0 : 0.12)) - s * 0.2 * (r * k * Math.sin(g)) - s * 0.3 * (r * k * Math.cos(g)), c.h + r * k * Math.sin(g))
    }))
    skin(part, rows, true, away(rows, true, () => at(c.a, 0, c.h)))
  }
}

/** Write a model at both levels, checking that nothing is broken. */
export async function writeBoth(id: string, name: string, make: (detail: boolean) => { part: Part; material: MaterialSpec }[]) {
  for (const detail of [false, true]) {
    const parts = make(detail)
    for (const { part, material } of parts) {
      if (!part.pos.every(Number.isFinite)) throw new Error(`${id}: a broken corner in ${material.name}`)
      if (detail && /^window/.test(material.name)) material.panes = true
    }
    const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground' })
    const file = `${id}${detail ? '.detail' : ''}.glb`
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(`${file}: ${parts.reduce((n, { part }) => n + part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KiB; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
  }
}

if (import.meta.main) await writeBoth('wdw-dolphin', 'Walt Disney World Dolphin', dolphin)
