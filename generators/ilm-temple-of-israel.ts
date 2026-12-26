/**
 * Temple of Israel, 1 S. 4th Street at Market Street, Wilmington, North
 * Carolina (dedicated 1876, Moorish Revival): procedural, CC0-1.0. Low and
 * detail GLBs.
 * bun generators/ilm-temple-of-israel.ts
 *
 * Identity: OSM way/977924792, an unnamed Microsoft footprint at the
 * south-east corner of Market and South 4th Streets. Lidar and NAIP show the
 * only building there with two towers on its 4th Street end and a gabled
 * nave behind them, as in photos t1 and t2; p.o.w. node/357815116 "Temple of
 * Israel" lies within 10 m. Its neighbours are separate and not drawn.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 353.6. The
 * front faces west (x = -9.1). Origin: the footprint's area centroid.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurFlo_NOAA_14_2020, public domain), above
 * the ground at 15.0 m NAVD88: tower tops 16.9, domes 18.75, ridge 16.45 with
 * a 45-degree roof, eaves 9.8, towers 3.7 x 3.65 m and 14.3 m over both,
 * front landing 3.0 (4 m long) with a flight down to each side. The points
 * lie about 0.9 m east of the footprint; the model is centred on the
 * footprint, whose outline misses the towers' 0.7 m projections.
 * Terrain: the site rises 1.2 m from north-west to south-east, so everything
 * above the base is raised by LIFT, from the lowest ground to that at the walls.
 * PHOTO-SCALED on those heights: every window, hood and string course (t2 for
 * the towers and flank, t1 for the front), dome outline (2.5 m across), door.
 * ESTIMATED: four nave windows a side (three show on each side, t2 and t4;
 * the fourth from their spacing), the finials' height, basement windows, the
 * stair's step count. The rear (east) wall has no photo and is left plain.
 *
 * Photos (evidence, Wikimedia Commons; t1, t3-t7 CC BY-SA 3.0 by Jlewis52586):
 *  t1 "Facade Temple of Israel.jpg", https://commons.wikimedia.org/wiki/File:Facade_Temple_of_Israel.jpg (west front)
 *  t2 "Side view, Temple of Israel, Wilmington, NC IMG 4316.JPG", Billy Hathorn,
 *     CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Side_view,_Temple_of_Israel,_Wilmington,_NC_IMG_4316.JPG (north side, colour, gold domes)
 *  t3 "Street Temple.jpg", https://commons.wikimedia.org/wiki/File:Street_Temple.jpg (north-west, colour)
 *  t4 "View from the garden.jpg", https://commons.wikimedia.org/wiki/File:View_from_the_garden.jpg (south side)
 *  t5 "Windows of the Temple of Israel.jpg", https://commons.wikimedia.org/wiki/File:Windows_of_the_Temple_of_Israel.jpg (window close-up)
 *  t6 "Sanctuary Doors.jpg", https://commons.wikimedia.org/wiki/File:Sanctuary_Doors.jpg (the horseshoe door)
 *  t7 "Landscape Temple of Israel.jpg", https://commons.wikimedia.org/wiki/File:Landscape_Temple_of_Israel.jpg (south-west)
 * Aerial: USGS NAIP (public domain): grey slate roof, pale tower tops.
 *
 * Colours: warm off-white stucco, brown hoods, frames and bargeboards, grey
 * slate, oak doors. The domes were brown bronze in 2009 (t3) and gold in the
 * later t2; gold is drawn. They are smooth, clean metal in t2: metal 1.
 * Left out: leaded lozenge glazing, wall lanterns, the crescent in the door's
 * fanlight, downpipes. Night: windows lit; no floodlight evidence.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, flatShape, extrudeShape, lathe } from './sea-tacoma-union-station'
import { box, panel } from './nash-tennessee-state-capitol'
import { prismX, roofX, beam } from './ral-holy-name-of-jesus-cathedral'
import { writeLod, slab } from './ilm-federal-courthouse'
import { lift } from './ilm-st-pauls-lutheran-church'

const X0 = -8.7, X1 = 8.9, HW = 6.2, RIDGE = 16.45, EAVE = RIDGE - HW // nave, ridge along x
const TX0 = -9.1, TX1 = -5.4, TY0 = 3.5, TY1 = 7.15, TOP = 16.9 // towers, mirrored in y
const LAND = 3.0
/** The ground at the walls (15.0 m NAVD88) above y = 0, the lowest terrain under the footprint. */
const LIFT = 0.4
const TCX = (TX0 + TX1) / 2, TCY = (TY0 + TY1) / 2

type Lobe = [s: number, z: number, r: number]
/** The upper outline of overlapping circles, seen from (s, z), right to left, each grown by `t`. */
function lobes(list: Lobe[], s: number, z: number, t: number, n: number): XY[] {
  return Array.from({ length: n + 1 }, (_, i): XY => {
    const a = (Math.PI * i) / n, c = Math.cos(a), d = Math.sin(a)
    let far = 0
    for (const [ls, lz, lr] of list) {
      const x = ls - s, y = lz - z, r = lr + t, b = x * c + y * d, q = b * b - (x * x + y * y - r * r)
      if (q >= 0) far = Math.max(far, b + Math.sqrt(q))
    }
    return [s + far * c, z + far * d]
  })
}

async function build(detail: boolean) {
  const wall = new Part(), brown = new Part(), slate = new Part(), gold = new Part(), win = new Part(), door = new Part()
  const D = detail

  /** A raised hood along a run of circles. */
  const hood = (f: Face, list: Lobe[], s: number, z: number, gap: number, t: number, n: number) =>
    extrudeShape(brown, f, [...lobes(list, s, z, gap + t, n), ...lobes(list, s, z, gap, n).reverse()], 0, 0.13)
  const circle = (f: Face, s: number, z: number, r: number, n: number, d = 0.05) => flatShape(win, f, arc(s, z, r, 0, 360, n).slice(0, -1), d)
  /** Two leaded lights in a brown frame, with its sill. */
  const lights = (f: Face, s: number, w: number, z0: number, z1: number) => {
    panel(brown, f, s, w, z0, z1, 0.05)
    slab(brown, f, s - w / 2 - 0.06, s + w / 2 + 0.06, z0 - 0.12, z0, 0, 0.12)
    const b = 0.1, lw = (w - 3 * b) / 2
    for (const g of [-1, 1]) panel(win, f, s + (g * (lw + b)) / 2, lw, z0 + b, z1 - b, 0.08)
    if (D) { // the turned colonnettes on the jambs and between the lights
      for (const g of [-1, 0, 1]) slab(brown, f, s + g * (w / 2 - 0.05) - 0.055, s + g * (w / 2 - 0.05) + 0.055, z0, z1 - 0.02, 0.05, 0.15)
      slab(brown, f, s - w / 2, s + w / 2, z1 - 0.1, z1, 0.05, 0.12)
    }
  }
  // the three window types of the towers, bottom to top
  const trefoil = (f: Face, s: number, z = 0) => {
    lights(f, s, 1.47, 3.3 + z, 5.27 + z)
    for (const g of [-1, 1]) circle(f, s + g * 0.38, 5.53 + z, 0.28, D ? 12 : 7)
    circle(f, s, 5.95 + z, 0.17, D ? 10 : 6)
    hood(f, [[s - 0.42, 5.48 + z, 0.4], [s + 0.42, 5.48 + z, 0.4], [s, 5.85 + z, 0.38]], s, 5.4 + z, 0, 0.17, D ? 26 : 14)
  }
  const twin = (f: Face, s: number) => {
    lights(f, s, 1.47, 8.15, 10.0)
    for (const g of [-1, 1]) {
      const c = s + g * 0.38
      const head: Lobe[] = [[c - 0.12, 10.1, 0.17], [c + 0.12, 10.1, 0.17], [c, 10.37, 0.18]]
      flatShape(win, f, lobes(head, c, 10.0, 0, D ? 12 : 6), 0.05)
    }
    hood(f, [[s - 0.42, 10.35, 0.36], [s + 0.42, 10.35, 0.36], [s - 0.5, 10.1, 0.36], [s + 0.5, 10.1, 0.36], [s, 10.2, 0.32]], s, 10.0, 0, 0.17, D ? 26 : 14)
  }
  const pointed = (f: Face, s: number) => {
    lights(f, s, 1.47, 12.85, 14.75)
    for (const g of [-1, 1]) {
      const c = s + g * 0.38
      flatShape(win, f, [[c - 0.24, 14.78], [c + 0.24, 14.78], [c + 0.24, 14.98], [c, 15.32], [c - 0.24, 14.98]], 0.05)
    }
    const line = (o: number, zf: number): XY[] => [[s - 0.78 - o, zf], [s - 0.78 - o, 15.08 + o * 0.4], [s - 0.42, 15.48 + o], [s, 15.12 + o], [s + 0.42, 15.48 + o], [s + 0.78 + o, 15.08 + o * 0.4], [s + 0.78 + o, zf]]
    extrudeShape(brown, f, [...line(0.16, 14.8).reverse(), ...line(0, 14.8)], 0, 0.13)
  }

  // ============================================================ nave
  prismX(wall, X0, X1, [[-HW, 0], [HW, 0], [HW, EAVE - 0.3], [0, RIDGE - 0.3], [-HW, EAVE - 0.3]])
  // brown bargeboards and eaves under the slate
  roofX(brown, X0 - 0.1, X1 + 0.22, 0, HW, EAVE - 0.1, RIDGE - 0.1, 0.38, 0.42)
  roofX(slate, X0 - 0.1, X1 + 0.3, 0, HW, EAVE, RIDGE, 0.46, 0.14)
  // the front rakes overhang only between the towers and die into them (t1, t2)
  roofX(brown, X0 - 0.45, X0 - 0.1, 0, TY0, RIDGE - TY0 - 0.1, RIDGE - 0.1, 0, 0.42)
  roofX(slate, X0 - 0.53, X0 - 0.1, 0, TY0, RIDGE - TY0, RIDGE, 0, 0.14)
  for (const g of [-1, 1]) {
    const f: Face = { o: [0, g * HW, 0], n: [0, g] } // s = -g * x
    for (const x of [-3.6, -0.05, 3.5, 7.05]) {
      const s = -g * x
      // a tall light under a trefoil head
      panel(brown, f, s, 1.36, 3.35, 7.1, 0.05)
      slab(brown, f, s - 0.76, s + 0.76, 3.22, 3.35, 0, 0.13)
      if (D) { panel(win, f, s, 1.1, 3.5, 5.0, 0.08); panel(win, f, s, 1.1, 5.12, 6.95, 0.08) } else panel(win, f, s, 1.1, 3.5, 6.95, 0.08)
      const head: Lobe[] = [[s - 0.27, 7.3, 0.33], [s + 0.27, 7.3, 0.33], [s, 7.72, 0.45]]
      flatShape(win, f, lobes(head, s, 7.14, 0, D ? 22 : 12), 0.05)
      hood(f, head, s, 7.14, 0.2, 0.2, D ? 24 : 14)
      // basement window
      panel(win, f, s, 1.3, 0.9, 1.75, 0.06)
      if (D) for (const [a, b, c, d] of [[-0.75, 0.75, 1.75, 1.87], [-0.75, -0.63, 0.9, 1.75], [0.63, 0.75, 0.9, 1.75]]) slab(brown, f, s + a, s + b, c, d, 0, 0.1)
    }
  }

  // ============================================================ the centre of the front (s = -y)
  const F: Face = { o: [X0, 0, 0], n: [-1, 0] }
  {
    slab(wall, F, -TY0, TY0, 6.62, 6.86, 0, 0.12)
    for (const s of [-2.2, 2.2]) trefoil(F, s, -0.1)
    // the great double window
    panel(brown, F, 0, 3.2, 7.6, 10.4, 0.05)
    slab(brown, F, -1.7, 1.7, 7.45, 7.6, 0, 0.14)
    const heads: Lobe[] = []
    for (const g of [-1, 1]) {
      const c = g * 0.8
      for (const q of D ? [-1, 1] : [0]) panel(win, F, c + q * 0.35, D ? 0.6 : 1.34, 7.75, 10.28, 0.08)
      const head: Lobe[] = [[c - 0.24, 10.75, 0.5], [c + 0.24, 10.75, 0.5], [c, 11.4, 0.66]]
      flatShape(win, F, lobes(head, c, 10.45, 0, D ? 24 : 12), 0.05)
      heads.push(...head)
      if (D) slab(brown, F, c + g * 0.8 - 0.07, c + g * 0.8 + 0.07, 7.6, 10.4, 0.05, 0.16)
    }
    if (D) slab(brown, F, -0.08, 0.08, 7.6, 10.4, 0.05, 0.18)
    // its hood: one lobed line over both heads, dipping between them
    for (const g of [-1, 1]) {
      const own = heads.filter(([s]) => s * g > 0)
      const cut = (p: XY[]) => p.map(([s, z]): XY => [g > 0 ? Math.max(0, s) : Math.min(0, s), z])
      extrudeShape(brown, F, [...cut(lobes(own, g * 0.8, 10.45, 0.34, D ? 28 : 16)), ...cut(lobes(own, g * 0.8, 10.45, 0.12, D ? 28 : 16)).reverse()], 0, 0.13)
    }
    // the round window in the gable
    if (D) extrudeShape(brown, F, arc(0, 14.3, 0.46, 0, 360, 16).slice(0, -1), 0, 0.08)
    circle(F, 0, 14.3, 0.35, D ? 16 : 10, D ? 0.11 : 0.05)

    // the horseshoe door: oak leaves under a round fanlight
    const n = D ? 20 : 12, zc = 5.35
    extrudeShape(brown, F, [...arc(0, zc, 1.08, -32, 212, n), ...arc(0, zc, 0.92, -32, 212, n).reverse()], 0, 0.15)
    circle(F, 0, zc, 0.76, n)
    slab(brown, F, -0.78, 0.78, 4.6, 4.74, 0.04, 0.12)
    panel(door, F, 0, 1.5, LAND, 4.6, 0.07)
    if (D) {
      panel(brown, F, 0, 0.05, LAND, 4.6, 0.09)
      for (const g of [-1, 1]) slab(door, F, g * 0.38 - 0.1, g * 0.38 + 0.1, LAND + 0.2, 4.35, 0.07, 0.13)
    }
  }

  // ============================================================ towers and domes
  for (const g of [-1, 1]) {
    const y0 = g > 0 ? TY0 : -TY1, y1 = g > 0 ? TY1 : -TY0, cy = g * TCY
    box(wall, TX0, y0, TX1, y1, 0, TOP - 0.42, null)
    // moulded top, and strings on the three outer faces
    box(wall, TX0 - 0.12, y0 - 0.12, TX1 + 0.12, y1 + 0.12, TOP - 0.42, TOP)
    if (D) box(wall, TX0 - 0.06, y0 - 0.06, TX1 + 0.06, y1 + 0.06, TOP - 0.58, TOP - 0.42)
    for (const z of [6.85, 11.75]) {
      box(wall, TX0 - 0.13, y0 - 0.13, TX1 + 0.13, y1 + 0.13, z, z + 0.24)
      if (D) box(wall, TX0 - 0.07, y0 - 0.07, TX1 + 0.07, y1 + 0.07, z - 0.12, z)
    }
    for (const f of [{ o: [TX0, cy, 0], n: [-1, 0] }, { o: [TCX, g * TY1, 0], n: [0, g] }] as Face[]) { trefoil(f, 0); twin(f, 0); pointed(f, 0) }
    const n = D ? 24 : 14
    lathe(gold, TCX, cy, [[1.14, TOP], [1.26, TOP + 0.35], [1.28, TOP + 0.7], [1.19, TOP + 1.08], [0.95, TOP + 1.44], [0.58, TOP + 1.7], [0.22, TOP + 1.82], [0.06, TOP + 1.88], [0, TOP + 2.3]], n)
  }

  // ============================================================ the double stair along the front
  {
    const xo = TX0 - 1.45, half = 2.0, end = 6.3
    // landing back to the wall between the towers, and the solid stair front
    box(wall, xo, -half, X0 + 0.1, half, 0, LAND)
    const n = D ? 14 : 7
    for (const g of [-1, 1]) {
      const Y = (a: number, b: number): [number, number] => (g > 0 ? [a, b] : [-b, -a])
      const GR = g > 0 ? 0 : 0.35 // the ground at the foot: the south side is higher (lidar)
      for (let i = 0; i < n; i++) {
        const [a, b] = Y(half, half + ((end - half) * (n - i)) / n)
        const h = (LAND - GR) / (n + 1)
        box(wall, xo + 0.2, a, TX0 + 0.05, b, i ? GR + h * i : 0, GR + h * (i + 1))
      }
      // the landing's ends, behind the flights' heads between tower and centre wall
      prismX(wall, TX0, X0 + 0.05, [[g * half, 0], [g * TY0, 0], [g * TY0, LAND - ((LAND - GR) * (TY0 - half)) / (end - half)], [g * half, LAND]])
      const sec = (z: number): XY[] => [[g * half, 0], [g * (end + 0.1), 0], [g * (end + 0.1), GR + z], [g * half, LAND + z]]
      prismX(wall, xo, xo + 0.2, sec(0.05))
      if (D) {
        const rail = (p: V3, q: V3, m: number) => {
          beam(brown, p, q, 0.05, 0.9, 0.98)
          for (let i = 0; i <= m; i++) { const t = i / m, x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, z = p[2] + (q[2] - p[2]) * t; box(brown, x - 0.05, y - 0.05, x + 0.05, y + 0.05, z - 0.1, z + 0.92) }
        }
        rail([xo + 0.1, g * half, LAND], [xo + 0.1, g * (end + 0.05), GR + 0.05], 4)
        if (g > 0) rail([xo + 0.1, -half, LAND], [xo + 0.1, half, LAND], 3)
      }
    }
    // the ground-floor door under the landing
    const G: Face = { o: [xo, 0, 0], n: [-1, 0] }
    panel(door, G, 0, 1.15, 0.05, 2.15, 0.05)
    if (D) for (const [a, b, c, d] of [[-0.7, 0.7, 2.15, 2.27], [-0.7, -0.575, 0, 2.15], [0.575, 0.7, 0, 2.15]]) slab(brown, G, a, b, c, d, 0, 0.08)
  }

  lift([wall, brown, slate, gold, win, door], LIFT)
  await writeLod('ilm-temple-of-israel', 'Temple of Israel', [
    { part: wall, material: finish('temple-stucco', 0xe9e3d1) },
    { part: brown, material: finish('temple-brown', 0x8a7970) },
    { part: slate, material: PALETTE.roof },
    { part: gold, material: finish('gold-leaf', 0xe3bd62, 0.3, 1) },
    { part: win, material: PALETTE.window },
    { part: door, material: finish('temple-oak', 0x93705a) },
  ], { bearing: 353.6, height: TOP + 2.3 + LIFT, replaces: ['way/977924792'] }, detail)
}

if (import.meta.main) { await build(false); await build(true) }
