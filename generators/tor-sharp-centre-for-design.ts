/**
 * Sharp Centre for Design, OCAD University, Toronto (Will Alsop, 2004).
 * Original procedural geometry, CC0-1.0.
 * bun generators/tor-sharp-centre-for-design.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5 (the Toronto street grid; +x faces McCaul
 * Street, +y runs north up McCaul). Anchor = centroid of OSM way/27616814:
 * -79.391184, 43.652956. Elevation 0.
 *
 * Identity (from the photos below):
 *  1. The "tabletop": a long white box, two storeys deep, held 26 m up in
 *     the air over the older OCAD building and the lawn south of it.
 *                                                  (vagen, ray, mark, hisgett)
 *  2. Its pixel pattern: irregular black squares and rectangles scattered
 *     over white cladding on every face, the underside included, with pale
 *     grey-blue windows among them.               (vagen, ray, hisgett)
 *  3. The tall thin steel legs in pairs, splayed at different angles, in
 *     black, blue, purple, magenta, white and yellow.        (vagen, ray, mark)
 *  4. The broad red slab rising from the old building's south wall to the
 *     box's underside, and the black-clad cores.                 (vagen, mark)
 *
 * Plan: the box is OSM way/27616814 (84 x 31 m, square to the street
 * grid); the cores are its parts way/961216771 (south of the old building,
 * ground to box) and way/961216772 (through the old building, rising above
 * the box's roof as the black rooftop block in hisgett).
 * Heights (no lidar in Canada):
 *  - box underside 26 m (published: OCAD / Wikipedia "26 metres above the
 *    ground"); top 36 m from City of Toronto 3D Massing 2025
 *    (https://open.toronto.ca/dataset/3d-massing/, lidar-derived; the box
 *    tier averages 36.0 m, max 41.6 m over the rooftop core). OSM's
 *    height 26 / min_height 19 on the box disagree with both and are not used.
 *  - rooftop core block 36-39.5 m, estimated from hisgett.
 *  - leg feet and tops: estimated from vagen, ray and mark (placed by eye;
 *    no plan of the feet is published). The red slab from the old building's
 *    south wall at about 14 m (mark) up to the underside.
 *  - ground: Mapterhorn falls about 1.5 m from south-west to north-east.
 * The pattern: cells of 1.5 m on the walls, 2.0 m underneath (the real
 * squares are about 1 m; enlarged so they read at phone size). Blocks are
 * scattered and never touch along an edge, as on the real cladding (corners
 * may meet); mostly single squares, a few 2 x 1 bars; pale windows, some
 * two cells wide, in the middle four rows of each wall. Randomised with a
 * fixed seed, not traced square by square.
 *
 * Not modelled: the older OCAD Main Building under the north half of the
 * box (OSM way/225377144 with parts way/961216769, way/961216770; levels
 * 1-4 of 100 McCaul). It is the 1950s-60s brick block the box was added
 * to; the map draws it from OSM (4 levels), under the box's 26 m
 * underside. Kept out because the legs' colours need the six materials.
 * Purple legs are drawn in the black material (they read near-black in
 * shade in vagen) for the same reason; magenta legs share the red slab's red.
 *
 * Colours: white cladding #f0f0ec, black #4a4f57 (charcoal, the darkest
 * allowed), windows pale grey-blue, red #c4483a, yellow #e6c04a, blue
 * #4f93c8, from vagen and ray pulled to the palette's lightness.
 * Night: the windows glow (coloured in the night photo); the white box is
 * floodlit from below, its underside brightest (night).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  vagen    "Sharp Centre for Design August 2017 01.jpg", Arild Vågen,
 *           CC BY-SA 4.0 (from the south, on McCaul Street)
 *           https://commons.wikimedia.org/wiki/File:Sharp_Centre_for_Design_August_2017_01.jpg
 *  ray      "OntarioCollegeofArtandDesign.JPG", Raysonho @ Open Grid
 *           Scheduler / Grid Engine, CC0 (underside and legs from below)
 *           https://commons.wikimedia.org/wiki/File:OntarioCollegeofArtandDesign.JPG
 *  mark     "OCAD University - Toronto (26470705138).jpg", Mark, CC BY 2.0
 *           (from Grange Park, the west)
 *           https://commons.wikimedia.org/wiki/File:OCAD_University_-_Toronto_(26470705138).jpg
 *  hisgett  "Toronto 7 (8028092920).jpg", Tony Hisgett, CC BY 2.0 (the whole
 *           west face from Grange Park)
 *           https://commons.wikimedia.org/wiki/File:Toronto_7_(8028092920).jpg
 *  night    "Toronto - ON - Ontario College of Art & Design V1.jpg",
 *           Taxiarchos228, CC BY 3.0 (night, from the south)
 *           https://commons.wikimedia.org/wiki/File:Toronto_-_ON_-_Ontario_College_of_Art_%26_Design_V1.jpg
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the leg feet are placed by eye from three photos; the east and
 * north faces have no close photo of their own (the pattern is generated
 * the same way on every face).
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, ccw, prism, save, type XY } from './atl-flatiron-building'

const white = new Part(), black = new Part(), win = new Part(), red = new Part(), yellow = new Part(), blue = new Part()

// ── The tabletop (OSM way/27616814 in the turned frame) ──
const BOX: XY[] = ccw([[-16.56, 42.64], [15.02, 42.78], [15.73, -43.32], [-15.84, -43.46]])
const Z0 = 26, Z1 = 36
prism(white, BOX, Z0, Z1, white, 0.4, true)

// ── The pixel pattern: flush panels on each face ──
let seed = 20041
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
/**
 * A face from corner o, spanning U metres along u and V metres along v
 * (u × v points out of the face). Cells of `cell` metres; black blocks
 * (sometimes merged into bars and 2 x 2 blocks) and, in `winRows`, windows.
 */
function pattern(o: V3, u: V3, v: V3, U: number, V: number, cell: number, pBlack: number, winRows: number[], pWin: number, margin = 0.5) {
  const n = cross(u, v), nl = Math.hypot(...n), out: V3 = [(n[0] / nl) * 0.06, (n[1] / nl) * 0.06, (n[2] / nl) * 0.06]
  const cols = Math.floor((U - 2 * margin) / cell), rows = Math.floor((V - 2 * margin) / cell)
  const su = (U - cols * cell) / 2, sv = (V - rows * cell) / 2
  const used = new Set<string>()
  const quad = (p: Part, i0: number, j0: number, i1: number, j1: number, inset = 0) => {
    const a = add(add(add(o, u, su + i0 * cell + inset), v, sv + j0 * cell + inset), out)
    const b = add(a, u, (i1 - i0) * cell - 2 * inset), d = add(a, v, (j1 - j0) * cell - 2 * inset), c = add(b, v, (j1 - j0) * cell - 2 * inset)
    p.quad(a, b, c, d)
  }
  // Scattered as on the real cladding: a block never touches another along an edge (corners may meet).
  const block = (i0: number, j0: number, w: number, h: number) => {
    for (let a = i0 - 1; a <= i0 + w; a++) for (let b = j0; b < j0 + h; b++) used.add(`${a},${b}`)
    for (let a = i0; a < i0 + w; a++) { used.add(`${a},${j0 - 1}`); used.add(`${a},${j0 + h}`) }
  }
  const free = (i0: number, j0: number, w: number, h: number) => {
    if (i0 + w > cols || j0 + h > rows) return false
    for (let a = i0; a < i0 + w; a++) for (let b = j0; b < j0 + h; b++) if (used.has(`${a},${b}`)) return false
    return true
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (used.has(`${i},${j}`)) continue
    const r = rnd()
    if (winRows.includes(j) && r < pWin) {
      const w = free(i, j, 2, 1) && rnd() < 0.4 ? 2 : 1
      block(i, j, w, 1)
      quad(win, i, j, i + w, j + 1, 0.12)
      continue
    }
    if (r > pWin + pBlack) continue
    const s = rnd()
    let w = 1, h = 1
    if (s < 0.12 && free(i, j, 2, 1)) w = 2
    else if (s < 0.18 && free(i, j, 1, 2)) h = 2
    block(i, j, w, h)
    quad(black, i, j, i + w, j + h)
  }
}
{
  // corners, counter-clockwise from above: SW, SE, NE, NW
  const [sw, se, ne, nw] = BOX
  const faces: [XY, XY][] = [[sw, se], [se, ne], [ne, nw], [nw, sw]]
  for (const [a, b] of faces) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0]
    pattern([a[0], a[1], Z0], u, [0, 0, 1], L, Z1 - Z0, 1.5, 0.42, [1, 2, 3, 4], 0.14, 0.3)
  }
  // the underside, seen from below: u along the south edge, v toward the north (u × v points down)
  const L = Math.hypot(se[0] - sw[0], se[1] - sw[1]), u: V3 = [(se[0] - sw[0]) / L, (se[1] - sw[1]) / L, 0]
  const W = Math.hypot(nw[0] - sw[0], nw[1] - sw[1]), v: V3 = [(nw[0] - sw[0]) / W, (nw[1] - sw[1]) / W, 0]
  // u × v must point down: start at the SE corner running west, then north
  pattern([se[0], se[1], Z0], [-u[0], -u[1], 0], v, L, W, 2.0, 0.4, [], 0, 0.6)
}

// ── The cores (OSM way/961216771, way/961216772), black-clad ──
box(black, 6.34, 12.17, -8.47, -0.6, 0, Z0 + 0.2, black, 0.3)
box(black, -4.25, 8.73, 18.63, 24.66, 0, Z0 + 0.2, black, 0.3)
box(black, -4.25, 8.73, 18.63, 24.66, Z1 - 0.2, 39.5, black, 0.4) // the rooftop block (hisgett)

// ── The legs: pairs of round steel tubes (vagen, ray, mark) ──
function tube(p: Part, a: V3, b: V3, r = 0.6, n = 8) {
  // horizontal rings at the foot and the top, so the foot sits flat on the ground and the top flat in the underside
  const ang = (i: number) => (i / n) * Math.PI * 2
  const ring = (c: V3) => Array.from({ length: n }, (_, i): V3 => [c[0] + r * Math.cos(ang(i)), c[1] + r * Math.sin(ang(i)), c[2]])
  const A = ring(a), B = ring(b), nrm = (i: number): V3 => [Math.cos(ang(i)), Math.sin(ang(i)), 0]
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    p.tri(A[i], A[j], B[j], undefined, undefined, undefined, [nrm(i), nrm(j), nrm(j)])
    p.tri(A[i], B[j], B[i], undefined, undefined, undefined, [nrm(i), nrm(j), nrm(i)])
  }
}
const TOP = Z0 + 0.3
type Leg = [Part, XY, XY] // material, foot, top
const LEGS: Leg[] = [
  [black, [-10.5, -32], [-14, -26]], [blue, [-9.5, -33], [-6, -41]], // the west pair (vagen, ray)
  [black, [-2.5, -21], [-6, -13]], [black, [-2, -22], [0, -28]], // beside the red slab
  [black, [2.5, -31], [-0.5, -38]], [black, [3, -30], [5, -23]], // the purple pair, drawn black
  [white, [6.5, -20], [3.5, -13]], [white, [7, -21], [9, -28]], // the white pair
  [red, [12, -31], [13.5, -39]], [red, [12, -30], [13, -23]], // the magenta pair (vagen, ray)
  [yellow, [10, -13], [8, -18]], [yellow, [10.5, -12.5], [13.5, -10]], // the yellow pair (vagen, mark)
]
for (const [p, f, t] of LEGS) tube(p, [f[0], f[1], 0], [t[0], t[1], TOP], 0.7)

// ── The red slab: from the old building's south wall up to the underside (vagen, mark) ──
{
  const lo: V3 = [1, -9.2, 13.5], hi: V3 = [-6, -29, Z0 + 0.3], halfW = 2.4, halfT = 1.2
  const d = sub(hi, lo), l = Math.hypot(...d), w: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const side0 = cross(w, [0, 0, 1]), sl = Math.hypot(...side0), s: V3 = [side0[0] / sl, side0[1] / sl, side0[2] / sl]
  const up = cross(s, w)
  const corner = (c: V3, a: number, b: number) => add(add(c, s, a * halfW), up, b * halfT)
  const R0 = [corner(lo, -1, -1), corner(lo, 1, -1), corner(lo, 1, 1), corner(lo, -1, 1)]
  const R1 = [corner(hi, -1, -1), corner(hi, 1, -1), corner(hi, 1, 1), corner(hi, -1, 1)]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; red.quad(R0[j], R0[i], R1[i], R1[j]) }
  red.quad(R0[3], R0[2], R0[1], R0[0])
  // its foot: a short red block standing on the old building's south wall line down to the ground
  box(red, -1.4, 3.4, -10.4, -8.9, 0, 14.2, red, 0.2)
}

// The box is floodlit from below at night (night photo): the underside brightest, the walls lit from their foot.
const lit = (p: V3, n: V3) => (n[2] < -0.5 ? 0.85 : Math.abs(n[2]) < 0.3 ? Math.max(0.15, 0.6 - (p[2] - Z0) * 0.05) : 0.05)

await save('tor-sharp-centre-for-design', 'Sharp Centre for Design', [
  { part: white, material: { ...finish('sharp-white', 0xf0f0ec), floodlight: lit } },
  { part: black, material: finish('sharp-black', 0x4a4f57) },
  { part: win, material: { ...PALETTE.window, color: 0x9fb4c4 } },
  { part: red, material: finish('sharp-red', 0xc4483a) },
  { part: yellow, material: finish('sharp-yellow', 0xe6c04a) },
  { part: blue, material: finish('sharp-blue', 0x4f93c8) },
], { height: 39.5, anchor: [43.652956, -79.391184], bearing: 343.5 }, 5000)
