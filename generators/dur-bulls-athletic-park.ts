/**
 * Durham Bulls Athletic Park, Durham, North Carolina (HOK Sport, 1995;
 * enlarged 1998, new entrance storey 2014) — procedural, CC0-1.0, no
 * textures. bun generators/dur-bulls-athletic-park.ts writes both levels.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -78.90386,
 * 35.99143, the lead's point, on the outfield side of second base.
 * z = 0 is the plaza at the home-plate entrance, the lowest ground the
 * building touches. The field is F = 4.1 m above it (heights below written
 * h(x) are x metres above the FIELD). `elevation` is 0: the terrain already
 * shows the field cut into the hill and the plaza below it.
 *
 * What makes it read as itself: the brick entrance drum between two square
 * brick pavilions with green steel hoods; the bent green-grey roof round
 * home plate; navy seats on tan walls; the Blue Monster, a 32 ft navy wall in
 * left field with its video board; and on top of it the snorting bull sign.
 *
 * Evidence
 * - OSM: building=grandstand way/27473106 (plan of the stands and the roof),
 *   leisure=stadium way/433493705 (the site, not a building). OSM has no
 *   building for the entrance drum and pavilions, the ticket wing or the
 *   Blue Monster: their plans are from the aerial.
 * - Measured, NC OneMap state orthophoto (latest, read 2026-12-26; "free and
 *   unrestricted use"): every plan line here, to about 0.5 m.
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - Published (Wikipedia, "Durham Bulls Athletic Park"): the Blue Monster
 *   32 ft (9.75 m); its board 25.4 x 63 ft; 303 ft to left, 329 ft to right.
 * - No lidar covers Durham. Heights are from camera fits to the aerial plan:
 *   - photo dba45, taken from the top of the Blue Monster: the free fit puts
 *     the camera on the wall at 9.9 m over the field, against 9.75 published.
 *     Roof front edge 15.8 +- 1.1 (its shadow in the aerial, 17.2 m long,
 *     gives 15.0): 15.4 used. Roof bend 14.9; party-deck ridge 13.1 and eaves
 *     10.9 +- 0.8; upper stand 2.6 to 7.1 +- 0.6; masts by the deck 39.
 *   - photos lm07 and lm01, from the street corner: brick parapets 10.2 and
 *     11.0 +- 0.9 over the field, 14.5 over the plaza; storey lines and
 *     windows read off the same fits; the two masts behind home plate 53-60,
 *     56 used.
 *   - photo dba4: the sign scaled on the 32 ft wall: 9.4 m wide, its foot
 *     1.1 m and its horn tip 7.3 m over the wall (+- 0.4).
 * - Photos (Wikimedia Commons):
 *   dba45, dba41, dba48, dba3, dba4, dba5, dba26: DiscoA340, "Durham Bulls
 *     Athletic Park (April 2023) 45 / 41 / 48 / 3 / 4 / 5 / 26.jpg",
 *     CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Durham_Bulls_Athletic_Park_(April_2023)_45.jpg
 *   dbap10, dbap4: DiscoA340, "Panorama of Durham Bulls Athletic Park (April
 *     2023) 10 / 4.jpg", CC BY-SA 4.0 (the bowl; the entrance at night)
 *     https://commons.wikimedia.org/wiki/File:Panorama_of_Durham_Bulls_Athletic_Park_(April_2023)_10.jpg
 *   lm07, lm01, lm36, lm38: Warren LeMay, "Durham Bulls Athletic Park,
 *     Durham, NC (49161652207 / 49161415501 / 49160936218 / 49160938483).jpg",
 *     CC0
 *     https://commons.wikimedia.org/wiki/File:Durham_Bulls_Athletic_Park,_Durham,_NC_(49161652207).jpg
 *   flip: Baseball Bugs, "Durham Bull flip side.JPG", public domain (the
 *     older sign of the same design, square on from behind)
 *     https://commons.wikimedia.org/wiki/File:Durham_Bull_flip_side.JPG
 *   dba30, dba43: DiscoA340, "Durham Bulls Athletic Park (April 2023) 30 /
 *     43.jpg", CC BY-SA 4.0 (the present sign: floodlit at night; its back)
 *     https://commons.wikimedia.org/wiki/File:Durham_Bulls_Athletic_Park_(April_2023)_43.jpg
 *   sep22: DiscoA340, "Durham Bulls Athletic Park (September 2022).jpg",
 *     CC BY-SA 4.0 (the drum letters close up)
 *     https://commons.wikimedia.org/wiki/File:Durham_Bulls_Athletic_Park_(September_2022).jpg
 *   v3: Sisipherr, "Durham Bulls Athletic Park Bull v3.jpg", CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Durham_Bulls_Athletic_Park_Bull_v3.jpg
 *   sq14: JamesReyes, "Durham Bulls Athletic Park Durham.JPG", CC BY-SA 3.0
 *     (the drum square on: where each word starts and ends)
 *     https://commons.wikimedia.org/wiki/File:Durham_Bulls_Athletic_Park_Durham.JPG
 *   bull08: Baseball Bugs, "DurhamBull080526.JPG", public domain (its depth
 *     and posts) https://commons.wikimedia.org/wiki/File:DurhamBull080526.JPG
 * - The signs (an exception to STYLE.md's "Famous signs", as the user asked for
 *   buildings' own names and logos to be lettered). DURHAM BULLS [D] ATHLETIC
 *   PARK on the drum: capitals 0.6 m high, traced from lm36, placed by sq14.
 *   The bull: traced from dba4, squared up on its board (+- 0.15 m). HIT BULL
 *   WIN STEAK and HIT GRASS WIN SALAD are on the field side only; dba43 shows
 *   the back of the plank and the grass blank. The present sign is Michael
 *   Brown's hand-painted copy of the 2008 one, after a storm in October 2020:
 *   https://www.wral.com/durham-bulls-start-work-on-new-snorting-bull/19425221/
 *   Six materials bend its colours: the plank is cream with dark words (tan
 *   wood with white words in reality), the bull shares the brick, the grass the
 *   roof's green, and the yellow foul poles stay cream. The low model's words
 *   are plain strokes, larger than life.
 * - Estimated: the roof's rear eave (10.6; hidden in every photo), the press
 *   box line, the street wall south of the entrance (no photo square on), the
 *   deck and kitchen building on the south side, the right-field bar's height.
 * - Left out: the field (the map's), the office buildings beyond the outfield
 *   (separate buildings), the plaza food stalls, advertising, the
 *   Corner Store sign, the backstop net.
 */
import { Part, type V3 } from './mesh'
import { FLOODLIGHT, finish, PALETTE } from './palette'
import { box, prism, quad, triangulate, type XY } from './dc-nationals-park'
import { bullsLogo, ribbon, word, type Face } from './dur-durham-athletic-park'
import type { Pt } from './lettering'
import { endWall, mast, mix, panel, panels, railing, rake, subdivide, wall, writeLod, type Pair } from './clt-stadium-kit'

const F = 4.1
const h = (x: number) => F + x
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** Front of the seats from the left-field end round home plate to the right-field end. */
const FRONT: XY[] = [[-32.7, 82.7], [-68.6, 28.2], [-70.4, 24.5], [-70.4, 18.2], [-66.8, 10], [-60.5, 5.5], [17, -21.9]]
const unit = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
/** Mitred outward direction (away from the field) at each front point. */
const OUT: XY[] = FRONT.map((_, i) => {
  const n = (a: XY, b: XY): XY => { const u = unit(a, b); return [u[1], -u[0]] }
  const p = i ? n(FRONT[i - 1], FRONT[i]) : null, q = i < FRONT.length - 1 ? n(FRONT[i], FRONT[i + 1]) : null
  if (!p || !q) return (p ?? q)!
  const s: XY = [p[0] + q[0], p[1] + q[1]], k = 2 / (s[0] ** 2 + s[1] ** 2)
  return [s[0] * k, s[1] * k]
})
const off = (i: number, d: number): XY => [FRONT[i][0] + OUT[i][0] * d, FRONT[i][1] + OUT[i][1] * d]
const ring = (d0: number, d1: number): Pair[] => FRONT.map((_, i) => ({ f: off(i, d0), b: off(i, d1) }))
/** The third-base side in its own axes: s metres south from the left-field end, d back from the seats' front. */
const U3 = unit(FRONT[0], FRONT[1]), N3 = OUT[0]
const third = (s: number, d: number): XY => [FRONT[0][0] + U3[0] * s + N3[0] * d, FRONT[0][1] + U3[1] * s + N3[1] * d]

/** The main roof's front edge, bend and rear eave, at its seams (aerial). */
const ROOF: [XY, XY, XY][] = [
  [[-61.4, 57.1], [-72.3, 65.9], [-81.4, 71.6]], [[-77.7, 32.7], [-92.7, 40], [-101.4, 42.3]], [[-80, 25], [-95.5, 28.4], [-105, 29.5]],
  [[-80, 17.5], [-95.3, 15.3], [-104.8, 14.5]], [[-77.9, 10.2], [-91.8, 3.8], [-100.5, 0.5]], [[-73.6, 4.1], [-85.5, -6], [-92.3, -12.3]],
  [[-67.3, -0.9], [-76.8, -16.4], [-80.9, -22.3]], [[-40, -11.8], [-46, -26], [-48.2, -36.4]],
]
const ZI = h(15.4), ZC = h(14.9), ZO = h(10.6)

/** The entrance drum: centre, radius, and the direction it faces. */
const DC: XY = [-97.7, 9.8], DR = 14.2, D0 = 200.6
const drum = (deg: number, r = DR): XY => { const a = ((D0 + deg) * Math.PI) / 180; return [DC[0] + r * Math.cos(a), DC[1] + r * Math.sin(a)] }

/** The Blue Monster's line, from the left-field corner. */
const MA: XY = [-13.7, 103], MB: XY = [46.5, 78.5], ME = unit(MA, MB), MN: XY = [-ME[1], ME[0]] // MN points away from the field
const mon = (s: number, t = 0): XY => [MA[0] + ME[0] * s + MN[0] * t, MA[1] + ME[1] * s + MN[1] * t]
const ML = Math.hypot(MB[0] - MA[0], MB[1] - MA[1])

/** The entrance letters: wide capitals with small wedge serifs. The bull sign's: heavy slab serifs. The low model's: plain strokes. */
const SERIF: Face = { stem: 0.2, thin: 0.15, serif: 0.09, over: 0.07 }, SLAB: Face = { stem: 0.27, thin: 0.18, serif: 0.17, over: 0.1 }, PLAIN: Face = { stem: 0.24, thin: 0.2, serif: 0, over: 0 }

const SIGN: { sky: XY[]; cloud: XY[][]; body: XY[]; tail: XY[]; ears: XY[][]; inner: XY[][]; horns: XY[][]; muzzle: XY[]; lip: XY[]; eyes: XY[][]; lines: [Pt[], number][]; plank: XY[]; posts: XY[][] } = {
  sky: [[92, 108], [82, 111], [74, 115], [68, 123], [67, 134], [71, 143], [62, 149], [57, 160], [58, 172], [50, 180], [47, 194], [50, 208], [58, 218], [67, 223], [58, 232], [55, 245], [59, 266], [428, 266], [440, 252], [445, 236], [440, 220], [427, 208], [413, 204], [395, 205], [370, 205], [130, 200], [104, 150]],
  cloud: [
    [[97, 168], [86, 167], [76, 173], [71, 184], [60, 187], [54, 196], [52, 206], [60, 218], [72, 224], [86, 221], [95, 232], [92, 240], [84, 248], [80, 262], [122, 262], [124, 214], [106, 200], [102, 180]], [[96, 146], [91, 154], [92, 165], [100, 168], [100, 150]],
    [[188, 232], [240, 232], [252, 240], [258, 246], [266, 242], [273, 248], [274, 255], [280, 262], [185, 262], [178, 250], [172, 243], [172, 234]], [[296, 226], [316, 222], [328, 240], [324, 251], [312, 243], [308, 234]],
    [[354, 241], [366, 249], [380, 242], [388, 226], [402, 232], [402, 262], [362, 262], [368, 254], [354, 249]], [[404, 220], [414, 230], [424, 230], [426, 240], [433, 246], [432, 256], [425, 262], [410, 262], [410, 240]],
  ],
  body: [[117, 262], [119, 250], [116, 238], [118, 224], [115, 214], [106, 207], [100, 194], [98, 175], [96, 160], [94, 148], [90, 135], [87, 120], [84, 110], [80, 103], [70, 101], [62, 98], [58, 91], [59, 84], [56, 75], [56, 64], [60, 56], [61, 47], [57, 38], [55, 30], [60, 21], [66, 15], [76, 12], [88, 13], [100, 10], [112, 11], [122, 16], [128, 25], [131, 36], [136, 45], [150, 50], [165, 52], [178, 57], [190, 65], [202, 75], [212, 88], [220, 99], [232, 105], [250, 109], [270, 110], [290, 108], [310, 103], [330, 98], [350, 96], [370, 97], [384, 100], [394, 106], [401, 115], [405, 128], [405, 142], [403, 158], [400, 180], [400, 204], [404, 216], [409, 226], [415, 236], [418, 246], [414, 262], [398, 262], [397, 240], [390, 226], [383, 228], [381, 238], [374, 244], [366, 242], [360, 236], [355, 239], [353, 250], [345, 262], [318, 262], [324, 252], [326, 240], [320, 232], [313, 224], [290, 229], [265, 234], [240, 236], [215, 237], [190, 235], [174, 236], [172, 248], [178, 262], [152, 262], [147, 254], [143, 262]],
  tail: [[366, 98], [380, 94], [392, 95], [402, 101], [410, 112], [413, 126], [409, 140], [416, 146], [424, 155], [431, 165], [438, 170], [428, 174], [416, 169], [408, 158], [403, 142], [396, 118], [384, 104]],
  ears: [[[25, 38], [36, 41], [48, 40], [60, 38], [64, 50], [52, 55], [40, 54], [31, 48]], [[125, 40], [135, 37], [148, 43], [160, 46], [173, 44], [168, 53], [158, 58], [142, 59], [130, 55], [124, 46]]],
  inner: [[[31, 42], [44, 45], [56, 43], [58, 50], [50, 53], [39, 51]], [[128, 45], [140, 45], [152, 49], [165, 49], [156, 56], [142, 57], [132, 53]]],
  horns: [[[28, 1], [32, 10], [40, 17], [50, 21], [58, 22], [55, 30], [57, 38], [46, 35], [36, 26], [30, 14]], [[127, 24], [140, 24], [155, 20], [168, 14], [181, 9], [176, 20], [164, 31], [150, 38], [138, 40], [131, 36]]],
  muzzle: [[57, 72], [58, 62], [64, 55], [76, 53], [90, 54], [98, 60], [100, 70], [96, 79], [87, 84], [76, 81], [68, 82], [60, 80]],
  lip: [[61, 88], [68, 85], [78, 87], [84, 93], [76, 97], [64, 95]],
  eyes: [[[61, 34], [70, 32], [77, 37], [73, 41], [65, 40]], [[105, 38], [113, 34], [121, 32], [121, 40], [114, 43], [107, 42]]],
  lines: [
    [[[58, 26], [68, 31], [78, 35]], 3], [[[126, 24], [112, 30], [96, 36]], 3.4], [[[60, 84], [68, 82], [76, 83], [86, 87], [95, 79]], 2],
    [[[126, 60], [126, 72], [118, 80], [112, 84], [110, 94], [102, 101], [88, 102], [78, 100]], 2], [[[202, 172], [193, 161], [186, 163], [179, 178], [170, 194], [158, 220], [146, 238], [142, 254]], 2.2],
    [[[146, 238], [160, 238], [176, 236]], 2], [[[328, 172], [338, 176], [342, 188]], 2], [[[98, 148], [107, 164], [118, 184], [116, 212]], 1.8],
  ],
  plank: [[177, 189], [391, 189], [388, 193], [400, 194], [394, 198], [399, 203], [409, 205], [402, 209], [412, 215], [180, 215], [176, 206], [180, 202], [176, 198]],
  posts: [[[194, 214], [209, 214], [210, 264], [194, 264]], [[209, 214], [225, 214], [257, 264], [238, 264]], [[390, 214], [404, 214], [405, 264], [391, 264]]],
}
/** Drop the points of a closed outline that stand less than `tol` off the line between their neighbours kept. */
function simplify(P: XY[], tol: number): XY[] {
  const dp = (Q: XY[]): XY[] => {
    if (Q.length < 3) return Q
    const a = Q[0], b = Q[Q.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = Q.map((q) => Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / L), k = d.indexOf(Math.max(...d))
    return d[k] < tol ? [a, b] : [...dp(Q.slice(0, k + 1)).slice(0, -1), ...dp(Q.slice(k))]
  }
  const half = Math.floor(P.length / 2)
  return [...dp(P.slice(0, half + 1)).slice(0, -1), ...dp([...P.slice(half), P[0]]).slice(0, -1)]
}

async function build(D: boolean) {
  const brick = new Part(), green = new Part(), tan = new Part(), navy = new Part(), sky = new Part(), bull = brick, win = new Part(), lamps = new Part()

  /** A square-section member. */
  const beam = (p: Part, a: V3, b: V3, w: number) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), u: V3 = [d[0] / L, d[1] / L, d[2] / L]
    const s: V3 = Math.hypot(u[0], u[1]) > 0.01 ? [-u[1] / Math.hypot(u[0], u[1]), u[0] / Math.hypot(u[0], u[1]), 0] : [1, 0, 0]
    const v: V3 = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]]
    box(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [u, s, v], [L / 2, w / 2, w / 2], true)
  }
  /** A roof plate over a quad of points: top, underside and edges. */
  const plate = (p: Part, P: V3[], t: number, under: Part = p) => {
    const Q = P.map((q): V3 => [q[0], q[1], q[2] - t]), c: V3 = [0, 0, 0]
    for (const q of P) for (let k = 0; k < 3; k++) c[k] += q[k] / P.length
    quad(p, P, UP); quad(under, Q, DOWN)
    P.forEach((a, i) => { const j = (i + 1) % P.length, b = P[j]; quad(p, [a, b, Q[j], Q[i]], [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0]) })
  }
  /** A brick mass with a pale coping. */
  const mass = (poly: XY[], z0: number, z1: number, body: Part = brick) => { prism(poly, z0, z1 - 0.35, body, null); prism(poly, z1 - 0.35, z1, tan, tan) }
  /** A deck slab with an underside. */
  const slab = (p: Part, poly: XY[], z0: number, z1: number) => { prism(poly, z0, z1, p, p); for (const [i, j, k] of triangulate(poly)) quad(p, [at(poly[i], z0), at(poly[j], z0), at(poly[k], z0), at(poly[k], z0)], DOWN) }

  // ---- the bowl: lower stand, walkway, upper stand
  const step = D ? 7.5 : 10
  const low = subdivide(ring(0, 8.3), step), walk = subdivide(ring(8.3, 12.3), step)
  const upFull = ring(12.3, 23.5); { const e = FRONT.length - 1, k = 0.955; upFull[e] = { f: mix(off(e - 1, 12.3), off(e, 12.3), k), b: mix(off(e - 1, 23.5), off(e, 23.5), k) } }
  const up = subdivide(upFull, step)
  const aisle = (n: number) => (i: number) => i > 0 && i < n - 1
  rake(low, h(1.62), () => h(3), () => navy, D ? 8 : 4, tan, aisle(low.length), D ? 0.9 : 1.2)
  wall(brick, low.map((p) => p.f), h(-0.3), () => h(1.67), -1)
  for (let i = 0; i < walk.length - 1; i++) quad(tan, [at(walk[i].f, h(3)), at(walk[i + 1].f, h(3)), at(walk[i + 1].b, h(3)), at(walk[i].b, h(3))], UP)
  wall(tan, up.map((p) => p.f), h(3), () => h(4.05), -1)
  rake(up, h(3.9), () => h(7.1), () => navy, D ? 13 : 5, tan, aisle(up.length), D ? 0.9 : 1.2)
  const last = low.length - 1
  for (const [q, hint] of [[low[0], [0.8, 0.8, 0]], [low[last], [1, 0, 0]]] as [Pair, V3][]) endWall(tan, q, h(-0.3), h(1.67), h(3), hint)
  for (const [q, hint] of [[up[0], [0.8, 0.8, 0]], [up[up.length - 1], [1, 0, 0]]] as [Pair, V3][]) endWall(tan, q, h(-0.3), h(4.05), h(7.4), hint)
  for (const [q, hint] of [[walk[0], [0.8, 0.8, 0]], [walk[walk.length - 1], [1, 0, 0]]] as [Pair, V3][]) endWall(tan, q, h(-0.3), h(3), h(3), hint)
  if (D) {
    railing(green, up.map((p) => p.f), () => h(4.05), 5, 0.8)
    const { f, b } = up[0], z = (t: number) => h(4.1) + 3.3 * t
    beam(green, at(f, z(0) + 1), at(b, z(1) + 1), 0.12)
    for (let i = 0; i <= 5; i++) { const c = mix(f, b, i / 5); beam(green, at(c, z(i / 5) - 0.1), at(c, z(i / 5) + 1), 0.12) }
  }
  // dugouts, sunk against the front wall
  for (const [a, b, s] of [[[-65.4, 35.8], [-54, 55.4], 1], [[-57.2, 3.2], [-36.4, -4.6], 1]] as [XY, XY, number][]) {
    const u = unit(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = a[1] > 20 ? [u[1] * s, -u[0] * s] : [-u[1] * s, u[0] * s], m = mix(a, b, 0.5), ax: [V3, V3, V3] = [[u[0], u[1], 0], [n[0], n[1], 0], UP]
    box(navy, [m[0], m[1], h(1.45)], ax, [L / 2, 1.5, 0.12], true)
    box(brick, [m[0] - n[0] * 0.9, m[1] - n[1] * 0.9, h(0.5)], ax, [L / 2, 0.5, 0.85])
    if (D) for (let k = 0; k <= 6; k++) { const c = mix(a, b, 0.01 + 0.163 * k); beam(brick, [c[0] + n[0] * 1.35, c[1] + n[1] * 1.35, h(-0.3)], [c[0] + n[0] * 1.35, c[1] + n[1] * 1.35, h(1.4)], 0.16) }
  }

  // ---- press box and suites behind the upper stand, and the wall to the street
  const body = ROOF.map(([I, , O]) => ({ f: mix(I, O, 0.54), b: mix(I, O, 0.975) }))
  for (let i = 0; i < body.length - 1; i++) {
    const A = body[i], B = body[i + 1], face: V3 = [A.f[0] - A.b[0], A.f[1] - A.b[1], 0], back: V3 = [-face[0], -face[1], 0]
    quad(brick, [at(A.f, h(6.6)), at(B.f, h(6.6)), at(B.f, h(11.4)), at(A.f, h(11.4))], face)
    quad(brick, [at(A.b, 0), at(B.b, 0), at(B.b, h(9.9)), at(A.b, h(9.9))], back)
    quad(tan, [at(A.f, h(11.4)), at(B.f, h(11.4)), at(B.b, h(9.9)), at(A.b, h(9.9))], UP)
    const L = Math.hypot(B.f[0] - A.f[0], B.f[1] - A.f[1]), n = D ? Math.max(2, Math.round(L / 3.4)) : Math.max(1, Math.round(L / 9))
    panels(win, B.f, A.f, 0.3, L - 0.3, n, (L - 0.6) / n - (D ? 0.5 : 0.7), h(8.3), h(10.3))
    panel(tan, B.f, A.f, 0, L, h(7.5), h(7.9), 0.12)
  }
  quad(tan, [at(body[0].f, h(3)), at(body[0].b, h(3)), at(body[0].b, h(9.9)), at(body[0].f, h(11.4))], [-U3[0], -U3[1], 0])
  { const e = body[body.length - 1]; quad(tan, [at(e.f, h(3)), at(e.b, h(3)), at(e.b, h(9.9)), at(e.f, h(11.4))], [1, -0.4, 0]) }

  // ---- the bent roof and its trusses
  for (let i = 0; i < ROOF.length - 1; i++) {
    const [I, C, O] = ROOF[i], [J, E, P] = ROOF[i + 1]
    quad(green, [at(I, ZI), at(J, ZI), at(E, ZC), at(C, ZC)], UP); quad(green, [at(C, ZC), at(E, ZC), at(P, ZO), at(O, ZO)], UP)
    quad(green, [at(I, ZI - 0.4), at(J, ZI - 0.4), at(E, ZC - 0.4), at(C, ZC - 0.4)], DOWN); quad(green, [at(C, ZC - 0.4), at(E, ZC - 0.4), at(P, ZO - 0.4), at(O, ZO - 0.4)], DOWN)
    const f: V3 = [I[0] - O[0], I[1] - O[1], 0]
    quad(green, [at(I, ZI - 0.55), at(J, ZI - 0.55), at(J, ZI), at(I, ZI)], f); quad(green, [at(O, ZO - 0.4), at(P, ZO - 0.4), at(P, ZO), at(O, ZO)], [-f[0], -f[1], 0])
  }
  for (const [k, s] of [[0, 1], [ROOF.length - 1, -1]] as const) {
    const [I, C, O] = ROOF[k], n: V3 = k ? [1, -0.4, 0] : [0.55, 0.83, 0]
    quad(green, [at(I, ZI - 0.4), at(C, ZC - 0.4), at(C, ZC), at(I, ZI)], n); quad(green, [at(C, ZC - 0.4), at(O, ZO - 0.4), at(O, ZO), at(C, ZC)], n)
    if (s < 0) quad(tan, [at(mix(I, C, 0.55), h(11.4)), at(O, h(9.9)), at(O, ZO - 0.4), at(C, ZC - 0.4)], n) // the closed right-field gable
  }
  const frames: [XY, XY, XY][] = []
  for (let i = 0; i < ROOF.length - 1; i++) {
    const L = Math.hypot(ROOF[i + 1][1][0] - ROOF[i][1][0], ROOF[i + 1][1][1] - ROOF[i][1][1]), n = D ? Math.max(1, Math.round(L / 7.5)) : 1
    for (let k = 0; k < n; k++) frames.push([0, 1, 2].map((c) => mix(ROOF[i][c], ROOF[i + 1][c], k / n + (i || k ? 0 : 0.012))) as [XY, XY, XY])
  }
  frames.push(ROOF[ROOF.length - 1].map((p, c) => mix(p, ROOF[ROOF.length - 2][c], 0.012)) as [XY, XY, XY])
  for (const [I, C] of frames) {
    const foot = mix(I, C, 0.86), low = at(foot, h(11.5)), w = D ? 0.26 : 0.4
    beam(green, at(mix(I, C, 0.03), ZI - 0.7), low, w)
    beam(green, at(foot, h(7)), at(foot, ZC - 0.4), D ? 0.4 : 0.6)
    if (D) { const pt = (t: number): [V3, V3] => { const q = mix(I, foot, t); return [at(q, ZI - 0.5 * t - 0.4), at(q, ZI - 0.7 + (low[2] - ZI + 0.7) * t)] }
      for (const t of [0.35, 0.7]) { const [a, b] = pt(t), [c] = pt(t + 0.3 > 1 ? 0.99 : t + 0.33); beam(green, a, b, 0.2); beam(green, b, c, 0.2) } }
  }
  // the two gablets over the street
  for (const [a, b, tip] of [[[-97.6, 52.3], [-102.7, 44.2], [-94.8, 45.9]], [[-81.9, -25.6], [-74.9, -28.9], [-76.2, -21.5]]] as [XY, XY, XY][]) {
    const m = mix(a, b, 0.5), out: V3 = [m[0] - tip[0], m[1] - tip[1], 0], e = h(10.1), p = h(12.3), u = unit(a, b)
    quad(green, [at(a, e), at(m, p), at(tip, p + 0.2), at(mix(a, tip, 0.9), e + 1.6)], [-u[0], -u[1], 1.2]); quad(green, [at(b, e), at(m, p), at(tip, p + 0.2), at(mix(b, tip, 0.9), e + 1.6)], [u[0], u[1], 1.2])
    quad(green, [at(a, e), at(b, e), at(m, p), at(m, p)], out)
    for (const [q, r] of [[a, b], [b, a]] as [XY, XY][]) {
      const v = unit(q, r), o = unit(tip, m), c: XY = [q[0] + v[0] * 0.8 - o[0] * 0.9, q[1] + v[1] * 0.8 - o[1] * 0.9]
      box(brick, [c[0], c[1], h(7.6) / 2], [[v[0], v[1], 0], [-v[1], v[0], 0], UP], [0.8, 0.9, h(7.6) / 2])
      beam(green, at(c, h(7.6)), at(c, e), 0.45)
    }
    const g0 = mix(a, b, 0.2), g1 = mix(a, b, 0.8), bk: XY = [-(m[0] - tip[0]) * 0.1, -(m[1] - tip[1]) * 0.1], s = (q: XY): XY => [q[0] + bk[0], q[1] + bk[1]]
    beam(green, at(s(g0), h(7.6)), at(s(g1), e), 0.3); beam(green, at(s(g1), h(7.6)), at(s(g0), e), 0.3); beam(green, at(s(a), e - 0.1), at(s(b), e - 0.1), 0.35)
    slab(brick, [s(mix(a, b, 0.05)), s(mix(a, b, 0.95)), s(s(s(mix(a, b, 0.95)))), s(s(s(mix(a, b, 0.05))))], 0, h(7.3))
  }

  // ---- the third-base party deck, its roof and the brick wing along Blackwell Street
  prism([third(0, 23.4), third(0, 35.2), third(37.5, 35.2), third(37.5, 23.4)], 0, h(7.1), tan, tan)
  const PW: XY[] = [[-98.2, 60.5], [-70, 101.4], [-64, 97.7], [-91.8, 56.4]]
  mass(PW, 0, h(8.1))
  {
    const L = Math.hypot(PW[1][0] - PW[0][0], PW[1][1] - PW[0][1]), n = 7
    panels(win, PW[1], PW[0], 1.4, L - 1.4, n, 4.2, h(1.6), h(5.2)); panels(win, PW[1], PW[0], 1.4, L - 1.4, n, 4.2, 0.6, h(-0.4))
    if (D) for (let k = 0; k <= n; k++) { const s = 1.4 + ((L - 2.8) * k) / n; panel(brick, PW[1], PW[0], Math.max(0, s - 0.55), Math.min(L, s + 0.55), 0, h(7.7), 0.25) }
    panel(tan, PW[1], PW[0], 0, L, h(5.7), h(5.95), 0.1)
    // the open north end: gates under the deck between brick piers
    panel(win, third(0, 24.4), third(0, 34.6), 0.4, 9.8, h(0.6), h(5.8), 0.06); panel(green, third(0, 23.4), third(0, 35.2), 0.2, 11.7, h(6), h(7.1), 0.12)
    panel(win, PW[2], PW[1], 1, 6, 1.6, h(4.6), 0.06)
    const e = [third(0.4, 28.5), third(0.4, 30.9), third(0.4, 36.2)], s = [third(36.4, 28.5), third(36.4, 30.9), third(36.4, 36.2)]
    plate(green, [at(e[0], h(10.9)), at(s[0], h(10.9)), at(s[1], h(12.4)), at(e[1], h(12.4))], 0.25)
    plate(green, [at(e[1], h(13.2)), at(s[1], h(13.2)), at(s[2], h(11)), at(e[2], h(11))], 0.25)
    { const m = mix(e[1], s[1], 0.5); box(navy, [m[0] - N3[0] * 0.2, m[1] - N3[1] * 0.2, h(12.85)], [[U3[0], U3[1], 0], [N3[0], N3[1], 0], UP], [18, 0.15, 0.6], true) }
    const np = D ? 6 : 4
    for (let k = 0; k <= np; k++) {
      const t = 1 + (34.6 * k) / np, a = third(t, 29.3), b = third(t, 34.6)
      beam(green, at(a, h(7)), at(a, h(11)), D ? 0.3 : 0.45); beam(green, at(b, h(7)), at(b, h(11.3)), D ? 0.3 : 0.45)
      if (D) { beam(tan, at(third(t, 28.9), h(10.75)), at(third(t, 36), h(10.75)), 0.2); beam(tan, at(third(t, 30.9), h(10.75)), at(third(t, 30.9), h(12.9)), 0.2); beam(tan, at(third(t, 33.4), h(10.75)), at(third(t, 30.9), h(12.8)), 0.18) }
    }
    if (D) railing(green, [third(0.3, 23.6), third(0.3, 35)], () => h(7.1), 2.4)
  }

  // ---- the entrance: two brick pavilions, the drum between them
  const T = h(10.4), W: XY = [-118, 22.5], S: XY = [-112, 19.3], N: XY = [-114.3, 29], P1E: XY = [-108.3, 25.8]
  const C: XY = [-107.3, -15.2], L1: XY = [-104.7, -8.9], E1: XY = [-82.2, -24.4]
  mass([W, S, P1E, N], 0, T); mass([C, L1, [-100, -10.8], [-92, -14], [-82, -20], E1], 0, T)
  const IN: XY[] = [[-109.4, 20.7], [-107.6, 16.2], [-100.6, -3.2], [-102.3, -7.9], [-96, -12], [-88, -8], [-88, 24], [-104.5, 29], [-108.5, 25.5]]
  prism(IN, 0, h(9.6), brick, tan)
  const bay = (a: XY, b: XY, s0: number, s1: number, screen: boolean) => { // one hooded bay of a pavilion front
    const c = (s0 + s1) / 2, u = unit(a, b), n: V3 = [u[1], -u[0], 0], p = (s: number, o: number): XY => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o], w = s1 - s0, q = p(c, 0.35)
    panel(win, a, b, s0, s1, h(6.95), h(10)); box(green, [q[0], q[1], h(10.35)], [[u[0], u[1], 0], n, UP], [w / 2 + 0.3, 0.6, 0.2], true)
    if (D) { panel(green, a, b, s0, s1, h(8.35), h(8.55), 0.1); for (let k = 1; k < 4; k++) panel(green, a, b, s0 + (w * k) / 4 - 0.07, s0 + (w * k) / 4 + 0.07, h(6.95), h(10), 0.08) }
    panel(win, a, b, s0, s1, h(0.4), h(4.4))
    if (D) { panel(green, a, b, s0, s1, h(2.4), h(2.55), 0.1); panel(green, a, b, c - 0.07, c + 0.07, h(0.4), h(4.4), 0.08) }
    panel(win, a, b, s0 + 0.3, s1 - 0.3, 0.2, h(-1.3))
    if (screen) { const v = p(c, 0.4); box(navy, [v[0], v[1], h(5.6)], [[u[0], u[1], 0], n, UP], [w / 2 + 0.35, 0.4, 1.1], true); panel(win, a, b, s0 - 0.1, s1 + 0.1, h(4.7), h(6.5), 0.86); const g = p(c, 0.8); box(tan, [g[0], g[1], h(-0.75)], [[u[0], u[1], 0], n, UP], [w / 2 + 0.3, 0.8, 0.12], true) }
  }
  bay(W, S, 1.1, 5.7, true); bay(L1, C, 1.1, 5.7, true)
  const band = (a: XY, b: XY) => panel(tan, a, b, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), h(6.5), h(6.72), 0.09)
  band(W, S); band(L1, C); band(N, W); band(C, E1)
  bay(N, W, 2.2, 5.2, false)
  { // the south pavilion's long street side: five narrow hooded bays over open arches
    const Ls = Math.hypot(E1[0] - C[0], E1[1] - C[1])
    for (let k = 0; k < 5; k++) { const c = 2.7 + ((Ls - 5) * k) / 4, u = unit(C, E1), o: V3 = [u[1], -u[0], 0], q: XY = [C[0] + u[0] * c + o[0] * 0.35, C[1] + u[1] * c + o[1] * 0.35]
      panel(win, C, E1, c - 1.05, c + 1.05, h(6.95), h(9.9)); panel(win, C, E1, c - 1.4, c + 1.4, h(0.4), h(4.6)); box(green, [q[0], q[1], h(10.35)], [[u[0], u[1], 0], o, UP], [1.35, 0.6, 0.2], true)
      if (D) { panel(green, C, E1, c - 0.07, c + 0.07, h(6.95), h(9.9), 0.1); panel(green, C, E1, c - 1.05, c + 1.05, h(8.3), h(8.45), 0.1); panel(green, C, E1, c - 1.4, c + 1.4, h(4.1), h(4.3), 0.1) } }
  }
  const nd = D ? 20 : 14, lim = 51
  const arc = (p: Part, a0: number, a1: number, z0: number, z1: number, r: number, cap = false, under = false) => { // a curved panel or band on the drum
    const n = Math.max(1, Math.round(((a1 - a0) / (2 * lim)) * nd)), nrm = (d: number): V3 => { const q = drum(d, 1); return [q[0] - DC[0], q[1] - DC[1], 0] }
    for (let i = 0; i < n; i++) {
      const A = a0 + ((a1 - a0) * i) / n, B = a0 + ((a1 - a0) * (i + 1)) / n, m = nrm((A + B) / 2)
      quad(p, [at(drum(A, r), z0), at(drum(B, r), z0), at(drum(B, r), z1), at(drum(A, r), z1)], m, undefined)
      if (cap) quad(p, [at(drum(A, r), z1), at(drum(B, r), z1), at(drum(B, DR - 0.6), z1), at(drum(A, DR - 0.6), z1)], UP)
      if (under) quad(p, [at(drum(A, r), z0), at(drum(B, r), z0), at(drum(B, DR - 0.6), z0), at(drum(A, DR - 0.6), z0)], DOWN)
    }
    if (cap) for (const [d, s] of [[a0, -1], [a1, 1]] as const) { const u = nrm(d), t: V3 = [-u[1] * s, u[0] * s, 0]; quad(p, [at(drum(d, DR - 0.6), z0), at(drum(d, r), z0), at(drum(d, r), z1), at(drum(d, DR - 0.6), z1)], t) }
  }
  arc(brick, -lim, lim, 0, h(10.5), DR); arc(tan, -lim, lim, h(10.5), h(10.8), DR + 0.12, true)
  { const top: XY[] = Array.from({ length: nd + 1 }, (_, i) => drum(-lim + (2 * lim * i) / nd)); prism([...top, [-96, 0], [-96, 18]], h(9.6), h(10.55), brick, tan) }
  for (const [a, b] of [[-32, -19.5], [-15.5, 15.5], [19.5, 32]]) arc(green, a, b, h(10.8), h(11.2), DR + 0.75, true, true)
  // the name between its two brick ledges: separate cut-metal letters, pale faces on dark sides, and the team's D
  if (D) for (const [a, b] of [[4.95, 5.15], [6.32, 6.5]]) arc(brick, -lim, lim, h(a), h(b), DR + 0.14, true, true)
  { const on = (u: number, v: number, w: number): V3 => at(drum(u, DR + w), v), m = 180 / Math.PI / DR, cap = D ? 0.6 : 0.72, z0 = h(D ? 5.42 : 5.36)
    for (const [t, a, b] of [['DURHAM', -32.6, -17.4], ['BULLS', -15.8, -3.2], ['ATHLETIC', 3.5, 22.2], ['PARK', 24.1, 32.9]] as [string, number, number][]) {
      if (!D) { word(tan, t, PLAIN, a, b, z0, cap, on, 0.09, 0, 3); continue }
      word(navy, t, SERIF, a, b, z0, cap, on, 0, 0.13, 5, 0.09); word(tan, t, SERIF, a, b, z0, cap, on, 0.13, 0.05, 5)
    }
    bullsLogo({ blue: navy, white: tan, dark: brick, orange: brick }, (u, v, w) => on(u * m - 1.15, h(5.36) + v, 0.06 + w), D ? 0.45 : 0.5, false, 0.02, true) }
  const chord = (p: Part, deg: number, w: number, z0: number, z1: number, o = 0.07) => { const half = ((w / 2 / DR) * 180) / Math.PI, a = drum(deg - half, DR), b = drum(deg + half, DR); panel(p, a, b, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), z0, z1, o + (D ? 0.02 : 0.08)) }
  const side = (g: number) => Math.abs(g) === 25
  for (const g of [-25, -11, 0, 11, 25]) {
    chord(win, g, 2, h(6.6), h(9.3)); chord(win, g, side(g) ? 2.6 : 2.3, h(0.3), h(4))
    if (D) { chord(green, g, 0.14, h(6.6), h(9.3), 0.13); chord(green, g, 2, h(7.85), h(8), 0.13); if (!side(g)) { chord(green, g, 0.14, h(0.3), h(4), 0.13); chord(green, g, 2.3, h(2.1), h(2.25), 0.13) } }
    if (!side(g)) chord(win, g, 2.2, 0.2, h(-1.2)); else chord(navy, g, 2.7, h(0.2), h(1.2), 0.16)
  }
  arc(tan, -17, 17, h(-0.85), h(-0.6), DR + 1.5, true, true)
  // glazed links and the open stairs either side of the drum
  for (const [a, b] of [[IN[0], IN[1]], [IN[2], IN[3]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); panel(win, a, b, 0.1, L - 0.1, h(6.6), h(9.1)); panel(win, a, b, 0.1, L - 0.1, h(-0.1), h(3.6)); panel(green, a, b, 0, L, h(9.1), h(9.6), 0.3); if (D) { panel(green, a, b, L / 2 - 0.08, L / 2 + 0.08, h(6.6), h(9.1), 0.12); panel(green, a, b, 0, L, h(7.8), h(7.95), 0.12) } }
  for (const s of [-1, 1]) {
    const n = D ? 8 : 3, z = (i: number) => 0.9 + ((h(0) - 0.9) * i) / n, a = (i: number) => s * (25 + (24 * i) / n)
    for (let i = 0; i < n; i++) {
      const A = a(i), B = a(i + 1), o = (d: number) => drum(d, DR + 2.9), m: XY = mix(o(A), o(B), 0.5)
      quad(tan, [at(drum(A), D ? z(i + 1) : z(i)), at(drum(B), z(i + 1)), at(o(B), z(i + 1)), at(o(A), D ? z(i + 1) : z(i))], UP)
      if (D) quad(tan, [at(drum(A), z(i)), at(o(A), z(i)), at(o(A), z(i + 1)), at(drum(A), z(i + 1))], [drum(A - s)[0] - drum(A)[0], drum(A - s)[1] - drum(A)[1], 0])
      const hint: V3 = [m[0] - DC[0], m[1] - DC[1], 0], q = (d: number) => drum(d, DR + 3.25)
      quad(brick, [at(q(A), 0), at(q(B), 0), at(q(B), z(i + 1) + 0.9), at(q(A), z(i) + 0.9)], hint); quad(brick, [at(o(A), z(i)), at(o(B), z(i + 1)), at(o(B), z(i + 1) + 0.9), at(o(A), z(i) + 0.9)], [-hint[0], -hint[1], 0])
      quad(tan, [at(o(A), z(i) + 0.9), at(o(B), z(i + 1) + 0.9), at(q(B), z(i + 1) + 0.9), at(q(A), z(i) + 0.9)], UP)
    }
    const A = a(0), t: V3 = [drum(A - s)[0] - drum(A)[0], drum(A - s)[1] - drum(A)[1], 0]
    quad(brick, [at(drum(A, DR + 2.9), 0), at(drum(A, DR + 3.25), 0), at(drum(A, DR + 3.25), 1.8), at(drum(A, DR + 2.9), 1.8)], t); quad(tan, [at(drum(A), 0), at(drum(A, DR + 2.9), 0), at(drum(A, DR + 2.9), 0.9), at(drum(A), 0.9)], t)
  }
  // the low ticket hall north of the entrance, with its terrace and canopy
  {
    const a: XY = [-104, 45.3], poly: XY[] = [N, P1E, [-105, 29.5], [-102.7, 44.2], a], L = Math.hypot(N[0] - a[0], N[1] - a[1])
    mass(poly, 0, h(0.7)); panels(win, a, N, 0.8, L - 0.8, D ? 6 : 3, D ? 2 : 4.4, 0.3, h(-1.2))
    const u = unit(a, N), n: V3 = [u[1], -u[0], 0], m = mix(a, N, 0.5)
    box(tan, [m[0] + n[0] * 0.9, m[1] + n[1] * 0.9, h(-0.8)], [[u[0], u[1], 0], n, UP], [L / 2 - 0.3, 0.9, 0.12], true)
    if (D) railing(green, [mix(a, N, 0.02), mix(a, N, 0.98)], () => h(0.7), 2.5, 0.9)
    const w0: XY = body[2].b, w1: XY = mix(body[1].b, body[0].b, 0.04), Lw = Math.hypot(w1[0] - w0[0], w1[1] - w0[1])
    panels(win, w1, w0, 1, Lw - 1, D ? 4 : 2, D ? 2 : 4, h(2), h(4.6)); panels(win, w1, w0, 1, Lw - 1, D ? 4 : 2, D ? 2 : 4, h(6.8), h(9))
  }

  // ---- the first-base side: street wall, deck, kitchen block, canopy
  const PO: XY[] = [[-50.3, -38.9], [-26.6, -48.4], [-24.3, -42.7], [-16.7, -45.3], [-19.2, -51.6], [21.9, -68], [23.9, -63], [30.6, -65.4], [28.8, -70.2], [48.2, -78.4], [64.2, -42], [63, -36.2], [40.9, -44], [27.7, -46.4], [11.3, -46], [9.6, -43.2], [-47.4, -23.2]]
  prism(PO, 0, h(6.8), brick, null); prism(PO, h(6.8), h(7.1), tan, tan)
  const street = (a: XY, b: XY, n: number, w: number, z0: number, z1: number) => panels(win, a, b, 1, Math.hypot(b[0] - a[0], b[1] - a[1]) - 1, n, w, z0, z1)
  street(body[6].b, body[7].b, D ? 7 : 4, D ? 2.8 : 5, h(1.4), h(4.6)); street(body[6].b, body[7].b, D ? 7 : 4, D ? 2.1 : 5, h(6.9), h(9.2))
  street(PO[0], PO[1], D ? 5 : 3, D ? 2.8 : 5, h(2.6), h(5.2)); street(PO[4], PO[5], D ? 9 : 5, D ? 2.8 : 5.6, h(3.2), h(5.4)); street(PO[8], PO[9], D ? 4 : 2, D ? 2.8 : 6, h(3.6), h(5.6))
  const K: XY[] = [[19.5, -54.1], [40, -62.7], [36.4, -71.8], [28.6, -69.1], [30.5, -65], [24.1, -62.3], [21.4, -67.2], [14.1, -64.2]]
  mass(K, h(7), h(10.4))
  const CN: XY[] = [[-11, -41.4], [1.4, -46.8], [-0.5, -54.5], [-14.1, -49]]
  plate(green, CN.map((p) => at(p, h(10.4))), 0.35)
  for (const p of CN) { const c = mix(p, [-6, -48], 0.1); beam(green, at(c, h(7)), at(c, h(10.1)), 0.4) }
  if (D) { railing(green, [PO[4], PO[5]], () => h(7.1), 3.5); railing(green, [PO[1], PO[0]], () => h(7.1), 3.5); railing(green, [PO[8], PO[9], PO[10]], () => h(7.1), 3.5) }

  // ---- right field: the open stand, the bar at the foul pole, the outfield wall
  const RF = subdivide([{ f: [65.3, 30.6], b: [78, 26] }, { f: [46.3, -17.4], b: [59.5, -17.6] }], D ? 9 : 18); RF.push({ f: [43.6, -23.4], b: [50.3, -25] })
  rake(RF, h(3.2), () => h(6.8), () => navy, D ? 14 : 5, tan, (i) => i > 0 && i < RF.length - 1, D ? 0.9 : 1.2)
  wall(tan, RF.map((p) => p.f), F - 0.3, () => h(3.2), 1); wall(tan, RF.map((p) => p.b), F - 0.3, () => h(7.1), -1)
  endWall(tan, RF[0], F - 0.3, h(3.3), h(7.1), [0.3, 0.95, 0]); endWall(tan, RF[RF.length - 1], F - 0.3, h(3.3), h(7.1), [-0.2, -1, 0])
  const WL: XY[] = [[31.6, -28.1], [40, -25], [55, 8.3], [63.2, 31.4], [66.8, 40.6], [60.3, 61.5], [46.9, 77.6]]
  for (let i = 0; i < WL.length - 1; i++) {
    const a = WL[i], b = WL[i + 1], u = unit(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = mix(a, b, 0.5), ax: [V3, V3, V3] = [[u[0], u[1], 0], [-u[1], u[0], 0], UP]
    const up = i === WL.length - 2 ? 0.55 : 0 // where the bank behind is highest
    box(navy, [m[0], m[1], F + 1.25 + up / 2], ax, [L / 2 + 0.2, 0.45, 1.55 + up / 2]); box(tan, [m[0], m[1], F + 2.9 + up], ax, [L / 2 + 0.2, 0.5, 0.12])
  }
  prism([[32, -29], [40.4, -25.8], [43.4, -23.8], [49.5, -25.6], [45.9, -32.3], [33.2, -37.7]], F - 0.3, h(3.1), tan, tan)
  const BR: XY[] = [[33.2, -37.7], [45.9, -32.3], [50, -24.1], [55.9, -27.7], [52.3, -35], [35.9, -43.2]], bc: XY = [45, -34]
  prism(BR.map((p) => mix(p, bc, 0.08)), F - 0.3, h(6.2), brick, tan); slab(green, BR, h(9.6), h(10.1))
  for (let i = 0; i < 2; i++) { const a = mix(BR[i], bc, 0.08), b = mix(BR[i + 1], bc, 0.08), L = Math.hypot(b[0] - a[0], b[1] - a[1]); panel(win, b, a, 0.6, L - 0.6, h(3.5), h(5.2)); panel(navy, b, a, 0, L, h(5.5), h(6.9), 0.12) }
  for (const p of BR) { const c = mix(p, bc, 0.12); beam(green, at(c, h(6)), at(c, h(9.7)), D ? 0.3 : 0.45) }
  // the picnic corner's padded wall in left field
  { const P: XY[] = [[-31.6, 85.2], [-27, 87.3], [-22.2, 88.3], MA], z = [2, 2, 2, 2.6]
    for (let i = 0; i < 3; i++) { const u = unit(P[i], P[i + 1]), n: XY = [-u[1] * 0.35, u[0] * 0.35], a = P[i], b = P[i + 1], a2: XY = [a[0] + n[0], a[1] + n[1]], b2: XY = [b[0] + n[0], b[1] + n[1]]
      quad(navy, [at(a, h(-0.3)), at(b, h(-0.3)), at(b, h(z[i + 1])), at(a, h(z[i]))], [-n[0], -n[1], 0]); quad(navy, [at(a2, h(-0.3)), at(b2, h(-0.3)), at(b2, h(z[i + 1])), at(a2, h(z[i]))], [n[0], n[1], 0]); quad(tan, [at(a, h(z[i])), at(b, h(z[i + 1])), at(b2, h(z[i + 1])), at(a2, h(z[i]))], UP) } }

  // ---- the Blue Monster, its terrace and board
  const MZ = h(9.75)
  prism([mon(0), mon(ML), mon(ML, 2.2), mon(0, 2.2)], F - 0.3, MZ - 0.3, navy, null); prism([mon(0), mon(ML), mon(ML, 2.2), mon(0, 2.2)], MZ - 0.3, MZ, tan, tan)
  prism([mon(19, 2.2), mon(ML, 2.2), mon(ML, 7.4), mon(19, 7.4)], F, MZ - 0.5, brick, tan)
  panel(win, MA, MB, 20, 39.2, h(0.9), h(8.6), 0.12); panel(green, MA, MB, 42.6, 53, h(0.8), h(4.2), 0.12)
  if (D) {
    panel(tan, MA, MB, 43.2, 52.4, h(2.95), h(3.15), 0.16); panel(tan, MA, MB, 43.2, 52.4, h(1.9), h(2.1), 0.16)
    panel(brick, MA, MB, 4.6, 8.2, h(5.8), h(8.1), 0.12)
    railing(green, [mon(0.3, 0.6), mon(ML - 0.3, 0.6)], () => MZ, 4, 1); railing(green, [mon(ML - 0.3, 7.1), mon(19.3, 7.1), mon(19.3, 2.4)], () => MZ - 0.5, 4, 1.1)
  }
  for (const [p, u, z1] of [[mon(2.4, 0.2), ME, h(15.4)], [[36.2, -26.2], [0.41, 0.91], h(13)]] as [XY, XY, number][]) { // the foul poles, with the screen frame on the fair side
    beam(tan, at(p, F), at(p, z1), D ? 0.2 : 0.5)
    if (D) { const q: XY = [p[0] + u[0] * 0.75, p[1] + u[1] * 0.75], lo = z1 - 4.4; beam(tan, at(q, lo), at(q, z1), 0.14); for (const z of [lo, z1 - 2.4, z1 - 0.07]) beam(tan, at(p, z), at(q, z), 0.14) }
  }

  // ---- the snorting bull, traced from photo dba4 squared up on the board: u from the board's left end as the field sees it, v down, 442 units = 9.4 m
  const SC = 9.4 / 442, SB = MZ + 1.1, sc = mon(8.9, 1.4)
  const onBoard = (u: number, v: number, w: number): V3 => { const s = (u - 222) * SC; return [sc[0] + ME[0] * s + MN[0] * w, sc[1] + ME[1] * s + MN[1] * w, SB + (317 - v) * SC] }
  /** A cut-out board, both faces painted alike, `t` half thick. */
  const board = (p: Part, raw: XY[], t: number, edge: Part | null, tol = 3.5) => {
    const poly = D ? raw : simplify(raw, tol)
    for (const [i, j, k] of triangulate(poly)) for (const w of [-t, t]) { const [a, b, c] = [i, j, k].map((q) => onBoard(poly[q][0], poly[q][1], w)); quad(p, [a, b, c, c], [MN[0] * w, MN[1] * w, 0]) }
    if (!edge) return
    const area = poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
    poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], g = area > 0 ? 1 : -1, nu = (b[1] - a[1]) * g, nv = -(b[0] - a[0]) * g; quad(edge, [onBoard(...a, -t), onBoard(...b, -t), onBoard(...b, t), onBoard(...a, t)], [ME[0] * nu, ME[1] * nu, -nv]) })
  }
  /** Painted lines on both faces. */
  const line = (k: Pt[], width: number, t: number) => { for (const g of [-1, 1]) ribbon(navy, [k], width, 0, (u, v, w) => onBoard(u, v, g * (t + w))) }
  board(sky, SIGN.sky, 0.3, navy); for (const P of SIGN.cloud) board(tan, P, 0.34, null, 5)
  board(bull, SIGN.tail, 0.4, navy); board(bull, SIGN.body, 0.45, navy, 2)
  for (const P of SIGN.ears) board(bull, P, 0.5, navy); for (const P of SIGN.horns) board(tan, P, 0.55, navy, 2)
  board(tan, SIGN.muzzle, 0.5, null, 2)
  if (D) {
    for (const P of SIGN.inner) board(navy, P, 0.53, null); board(tan, SIGN.lip, 0.5, null)
    for (const P of SIGN.eyes) board(tan, P, 0.5, null)
  }
  const dot = (x: number, y: number, a: number, b: number, t: number) => board(navy, Array.from({ length: 10 }, (_, i): XY => [x + a * Math.cos(i * 0.628), y + b * Math.sin(i * 0.628)]), t, null, 0.6)
  dot(61, 65, 3, 5.5, 0.54); dot(87, 65, 5.5, 5.5, 0.54); dot(69, 37, D ? 2.6 : 5, D ? 3 : 4, 0.54); dot(114, 38, D ? 3 : 6, D ? 3.2 : 4, 0.54)
  if (D) for (const [k, w] of SIGN.lines) line(k, w, 0.55)
  for (const P of SIGN.posts) { board(tan, P, 0.56, null); for (const [i, j] of [[0, 3], [1, 2]]) line([P[i], P[j]], D ? 1.4 : 2, 0.58) } // the painted outline that parts the wood from the clouds
  board(tan, SIGN.plank, 0.6, navy)
  board(green, D ? [[1, 317], ...Array.from({ length: 45 }, (_, i): XY => [1 + i * 10.05, i % 2 ? 258 : 264]), [443, 317]] : [[1, 317], [1, 262], [443, 262], [443, 317]], 0.64, green)
  { // the words, on the field side only: the photos show the back of the plank and of the grass blank
    const face = (u: number, v: number, w: number) => onBoard(u, -v, -w), f = D ? SLAB : PLAIN, g = D ? 0 : 0.04
    word(navy, 'HIT BULL WIN STEAK', f, 194, 388, D ? -209 : -211, D ? 13 : 17, face, 0.62, D ? 0.04 : 0, D ? 4 : 2, g)
    word(tan, 'HIT GRASS WIN SALAD', f, D ? 130 : 90, D ? 329 : 360, D ? -288 : -300, D ? 13 : 22, face, 0.66, D ? 0.04 : 0, D ? 4 : 2, g)
  }
  for (const u of [-3.1, 0, 3]) { const p: XY = [sc[0] + ME[0] * u, sc[1] + ME[1] * u]; beam(navy, at(p, MZ - 0.1), at(p, SB), 0.55) }

  // ---- floodlight masts
  const c: XY = [-20, 40]
  for (const [p, z0, z1, w] of [[[-100, 54.2], 0, h(56), 5], [[-62.8, -33.9], 0, h(56), 5], [[-71.4, 103.4], 0, h(39), 5], [[-21, -46.6], 0, h(39), 5], [mon(ML - 1, 3), MZ - 0.6, h(35), 5]] as [XY, number, number, number][]) mast(tan, lamps, p, c, z0, z1, D, w)

  // At night floods light the drum round its name, and the whole of the bull sign.
  const onSign = (p: V3) => p[2] > MZ + 1 && Math.abs((p[0] - sc[0]) * ME[0] + (p[1] - sc[1]) * ME[1]) < 6 && Math.abs((p[0] - sc[0]) * MN[0] + (p[1] - sc[1]) * MN[1]) < 0.8
  const lit = (p: V3, n: V3) => { const r = Math.hypot(p[0] - DC[0], p[1] - DC[1]); return onSign(p) ? 0.8 : r > DR - 0.8 && r < DR + 0.4 && p[0] < -100 && Math.abs(n[2]) < 0.3 ? 0.85 - 0.04 * p[2] : 0 }
  const litName = (p: V3, n: V3) => (onSign(p) || (p[2] > h(5.2) && p[2] < h(6.25)) ? lit(p, n) : 0) // the pale letters, not the stairs below them
  await writeLod('dur-bulls-athletic-park', 'Durham Bulls Athletic Park', [
    { part: brick, material: { ...finish('dbap-brick', 0xc27c60), floodlight: lit } },
    { part: green, material: { ...finish('dbap-green', 0x7c9a8b), floodlight: litName } },
    { part: tan, material: { ...finish('dbap-concrete', 0xece2cd), floodlight: litName } },
    { part: navy, material: finish('dbap-navy', 0x46506f) },
    { part: sky, material: { ...finish('dbap-sky', 0x86c1e8), floodlight: litName } },
    { part: win, material: PALETTE.window },
    { part: lamps, material: FLOODLIGHT },
  ], { bearing: 0, osm: 'way/27473106', height: 60 }, D)
}
if (import.meta.main) { await build(false); await build(true) }
