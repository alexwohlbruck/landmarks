/**
 * Leuchtturm Kampen (Rotes Kliff), Sylt, 1855/56. Procedural, CC0-1.0.
 * bun generators/sylt-leuchtturm-kampen.ts
 * Also exports the small lighthouse kit used by sylt-leuchtturm-hoernum.ts.
 *
 * Frame: x east, y north, z up, metres, true north. Origin = centroid of OSM way/49962730 (r 4.5 m there), which agrees
 * with the state survey to 0.3 m. z = 0 is the ground; the site is flat to 0.1 m under the tower.
 *
 * Identity: slim white tower with one black band, tall white plinth with a ledge, flared gallery, dark lantern with
 * crossing white glazing bars and a black pointed roof, ring of mobile-phone aerials, corset rings of 1875.
 *
 * Measured. State surface model 2024 (above ground): platform under the lantern 33.2 m, eaves rail 37.4 m, roof about 38 m.
 *   LoD2 plan: 7.3 m across. Photo from the north-west (far off, nearly level) scaled with these: ledge 5.5 m, black band
 *   15.5 to 22.1 m, gallery deck 31.5 m, lantern 33.3 to 36.6 m, ball 39.3 m; radii 3.64 plinth, 3.48 to 3.03 shaft, 3.55
 *   gallery, 1.7 lantern. The photo from the east that shows the foot gives the same ledge and band within 0.3 m.
 * Published. Height 40 m (OSM; ibiblio Lighthouse Directory), first lit 1 March 1856, corset rings 1875, lantern 1929,
 *   black band 1953 (de.wikipedia.org/wiki/Leuchtturm_Kampen).
 * Estimated. Compass directions of windows (west and east), aerials and whip aerial, from three or four photos, +-10 degrees.
 *   The cipher of Frederik VII with crown and "1855" is traced from its photo.
 * Simplified. 30 even phone aerials for the real irregular ones; no cables; the tube cage round the lantern (photos to 2020)
 *   is gone in the 2026 photo and left out. The stair windows share the lantern's material, so they glow at night too.
 * Doubts. No night photo seen. The tower has no outside door in the photos: it is entered from the two keeper's houses that
 *   touch it (OSM way/49962728 and way/49962729), which are separate buildings and stay the map's.
 *
 * Sources
 *  - OpenStreetMap contributors, ODbL
 *  - Kampen Sylt Lighthouse 01.jpg, Unukorno, CC BY 4.0,
 *    https://commons.wikimedia.org/wiki/File:Kampen_Sylt_Lighthouse_01.jpg
 *  - Leuchtturm Kampen Bj 1856 südlich Kampen - Ansicht aus SSO, Wolfgang Pehlemann, CC BY-SA 3.0 DE,
 *    https://commons.wikimedia.org/wiki/File:Leuchtturm_Kampen_Bj_1856_s%C3%BCdlich_Kampen_-_Ansicht_aus_SSO_-_450_m_landein_von_Sylter_Westk%C3%BCste_-_Foto_Wolfgang_Pehlemann_IMG_4851.jpg
 *  - Leuchtturm Kampen from NW.jpg, Arnoldius, CC BY-SA 4.0,
 *    https://commons.wikimedia.org/wiki/File:Leuchtturm_Kampen_from_NW.jpg
 *  - Leuchtturm Kampen (von Wenningstedter Weg).jpg, Jorge Saturno, CC BY-SA 4.0,
 *    https://commons.wikimedia.org/wiki/File:Leuchtturm_Kampen_(von_Wenningstedter_Weg).jpg
 *  - Kampen Leuchtturm 1.jpg, Oberlausitzerin64, CC BY-SA 4.0,
 *    https://commons.wikimedia.org/wiki/File:Kampen_Leuchtturm_1.jpg
 *  - Kampen Leuchtturm Wappen.jpg, Oberlausitzerin64, CC BY-SA 4.0,
 *    https://commons.wikimedia.org/wiki/File:Kampen_Leuchtturm_Wappen.jpg
 *  - Kampen leuchtturm lighthouse sylt.jpg, Arne Müseler, CC BY-SA 3.0 DE,
 *    https://commons.wikimedia.org/wiki/File:Kampen_leuchtturm_lighthouse_sylt.jpg
 *  - Lighthouse Sylt (39098047901).jpg, dronepicr, CC BY 2.0,
 *    https://commons.wikimedia.org/wiki/File:Lighthouse_Sylt_(39098047901).jpg
 *  - bDOM20 surface model, DGM1, aerial photo and LoD2 buildings of Schleswig-Holstein, GeoBasis-DE/LVermGeo SH, CC BY 4.0,
 *    https://geodaten.schleswig-holstein.de
 * Look-only references: none.
 */
import { writeFileSync } from 'node:fs'
import { closed } from './close-backs'
import { strokes, type Pt } from './lettering'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

// ---- lighthouse kit, shared with sylt-leuchtturm-hoernum.ts. Azimuths are compass degrees; r is the distance from the axis.
const RAD = Math.PI / 180
/** The point `r` out along azimuth `az`, `u` to the right as seen from outside, at height `z`. */
export const at = (az: number, r: number, u: number, z: number): V3 => {
  const s = Math.sin(az * RAD), c = Math.cos(az * RAD)
  return [r * s - u * c, r * c + u * s, z]
}
/** Turns a profile of [r, z] about the axis. Going up, the surface looks outward; each step keeps its own hard edge. */
export function turn(p: Part, prof: [number, number][], n: number, smooth = true) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], l = Math.hypot(r1 - r0, z1 - z0)
    if (l < 1e-6) continue
    const nr = (z1 - z0) / l, nz = -(r1 - r0) / l
    for (let i = 0; i < n; i++) {
      const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n, am = (a0 + a1) / 2
      const P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
      const N = (a: number): V3 => { const b = smooth ? a : am; return [nr * Math.cos(b), nr * Math.sin(b), nz] }
      if (r0 > 1e-6) p.tri(P(r0, a0, z0), P(r0, a1, z0), P(r1, a1, z1), undefined, undefined, undefined, [N(a0), N(a1), N(a1)])
      if (r1 > 1e-6) p.tri(P(r0, a0, z0), P(r1, a1, z1), P(r1, a0, z1), undefined, undefined, undefined, [N(a0), N(a1), N(a0)])
    }
  }
}
/** A closed ring of rectangular section. */
export const hoop = (p: Part, r0: number, r1: number, z0: number, z1: number, n: number) =>
  turn(p, [[r0, z0], [r1, z0], [r1, z1], [r0, z1], [r0, z0]], n)
/** A closed box standing off the axis: radial r0..r1, across u0..u1, height z0..z1. */
export function block(p: Part, az: number, r0: number, r1: number, u0: number, u1: number, z0: number, z1: number) {
  const q = (r: number, u: number, z: number) => at(az, r, u, z)
  p.quad(q(r1, u0, z0), q(r1, u1, z0), q(r1, u1, z1), q(r1, u0, z1))
  p.quad(q(r0, u1, z0), q(r0, u0, z0), q(r0, u0, z1), q(r0, u1, z1))
  p.quad(q(r1, u1, z0), q(r0, u1, z0), q(r0, u1, z1), q(r1, u1, z1))
  p.quad(q(r0, u0, z0), q(r1, u0, z0), q(r1, u0, z1), q(r0, u0, z1))
  p.quad(q(r1, u0, z1), q(r1, u1, z1), q(r0, u1, z1), q(r0, u0, z1))
  p.quad(q(r0, u0, z0), q(r0, u1, z0), q(r1, u1, z0), q(r1, u0, z0))
}
/** A straight bar of `sides` faces between two points, its ends closed. */
export function bar(p: Part, a: V3, b: V3, r: number, sides = 4) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), w = d.map((x) => x / l)
  const h = Math.abs(w[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const e = [w[1] * h[2] - w[2] * h[1], w[2] * h[0] - w[0] * h[2], w[0] * h[1] - w[1] * h[0]], el = Math.hypot(e[0], e[1], e[2])
  const u = e.map((x) => x / el), v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
  const ring = (o: V3) => Array.from({ length: sides }, (_, i): V3 => {
    const t = (2 * Math.PI * (i + 0.5)) / sides, c = r * Math.cos(t), s = r * Math.sin(t)
    return [o[0] + u[0] * c + v[0] * s, o[1] + u[1] * c + v[1] * s, o[2] + u[2] * c + v[2] * s]
  })
  const A = ring(a), B = ring(b)
  p.loft([A, B]); p.cap(B, true); p.cap(A, false)
}
/** A gallery railing: hoops at the given heights on `posts` posts, with `fill` thin bars between each two posts. */
export function railing(p: Part, r: number, z: number, hoops: number[], posts: number, fill: number, n: number, t = 0.035) {
  const top = Math.max(...hoops), all = posts * (fill + 1)
  for (const h of hoops) hoop(p, r - t, r + t, z + h - t, z + h + t, n)
  for (let i = 0; i < all; i++) {
    const post = i % (fill + 1) === 0, w = post ? t : t * 0.6, hi = post ? top : fill ? [...hoops].sort((a, b) => a - b)[hoops.length > 2 ? hoops.length - 2 : hoops.length - 1] : top
    block(p, (360 * i) / all, r - w, r + w, -w, w, z - 0.05, z + hi)
  }
}
/** A dish aerial: a shallow drum looking outward, on an arm back to the wall. */
export function dish(p: Part, arm: Part, az: number, wall: number, z: number, r: number, out = 0.75) {
  const n = 14, ring = (d: number, k: number) => Array.from({ length: n }, (_, i): V3 => { const t = (2 * Math.PI * i) / n; return at(az, wall + d, k * r * Math.cos(t), z + k * r * Math.sin(t)) })
  const R = [ring(out - 0.3, 0.35), ring(out - 0.1, 1), ring(out, 1)]
  p.loft(R); p.cap(R[2], true); p.cap(R[0], false)
  block(arm, az, wall - 0.2, wall + out - 0.28, -0.06, 0.06, z - 0.06, z + 0.06)
}
/** A window in the shaft: a surround with closed sides standing off the wall, the glass set back inside it. `head` rounds the top. */
export function light(wall: Part, glass: Part, az: number, r: (z: number) => number, z0: number, z1: number, w: number, head: boolean, seg: number, frame = 0.14) {
  const path = (g: number): [number, number][] => {
    const h = w / 2 + g
    if (!head) return [[-h, z0 - g], [h, z0 - g], [h, z1 + g], [-h, z1 + g]]
    const c = z1 - w / 2, out: [number, number][] = [[-h, z0 - g], [h, z0 - g]]
    for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; out.push([h * Math.cos(t), c + h * Math.sin(t)]) }
    return out
  }
  hole(wall, glass, az, r, path(0), path(frame))
}
/** A round porthole, `d` across. */
export function porthole(wall: Part, glass: Part, az: number, r: (z: number) => number, z: number, d: number, seg: number, frame = 0.1) {
  const c = (k: number) => Array.from({ length: seg }, (_, i): [number, number] => { const t = (2 * Math.PI * (i + 0.5)) / seg; return [k * Math.cos(t), z + k * Math.sin(t)] })
  hole(wall, glass, az, r, c(d / 2), c(d / 2 + frame))
}
function hole(wall: Part, glass: Part, az: number, r: (z: number) => number, inner: [number, number][], outer: [number, number][]) {
  // The surround follows the round, tapering wall: `d` metres off it at every corner.
  const q = ([u, z]: [number, number], d: number) => at(az, Math.sqrt(r(z) ** 2 - u * u) + d, u, z), n = inner.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = outer[i], b = outer[j], c = inner[i], e = inner[j]
    wall.quad(q(a, 0.09), q(b, 0.09), q(e, 0.09), q(c, 0.09)) // face
    wall.quad(q(a, -0.1), q(b, -0.1), q(b, 0.09), q(a, 0.09)) // outside
    wall.quad(q(e, -0.1), q(c, -0.1), q(c, 0.09), q(e, 0.09)) // reveal
  }
  glass.cap(inner.map((p) => q(p, 0.045)), true)
}
/** A lantern's crossing glazing bars: `n` nodes a row, every other row turned half a step. */
export function lattice(p: Part, r: number, rows: number[], n: number, t: number, phase = 0) {
  const s = 360 / n
  for (let k = 0; k < rows.length - 1; k++) for (let i = 0; i < n; i++) {
    const a = phase + s * (i + (k % 2) / 2)
    for (const d of [-s / 2, s / 2]) bar(p, at(a, r, 0, rows[k]), at(a + d, r, 0, rows[k + 1]), t)
  }
}
export type Layer = { part: Part; material: MaterialSpec }
export function write(id: string, name: string, build: (detail: boolean) => Layer[], extras: Record<string, unknown>) {
  for (const detail of [false, true]) {
    const parts = closed(build(detail), detail ? 1500 * 1024 : 250 * 1024).filter((x) => x.part.triangles)
    const glb = writeGlb(name, parts, extras), file = `models/${id}${detail ? '.detail' : ''}.glb`
    writeFileSync(new URL(`../${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((s, x) => s + x.part.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}

// ---- Leuchtturm Kampen
const WEST = 280, EAST = 100 // the two lines of stair windows
/** The shaft's radius at height z. */
const SHAFT: [number, number][] = [[5.55, 3.48], [10.6, 3.33], [15.5, 3.2], [22.1, 3.03], [29.9, 2.9]]
const R = (z: number) => {
  if (z < 5.4) return 3.64
  for (let i = 1; i < SHAFT.length; i++) if (z <= SHAFT[i][0] || i === SHAFT.length - 1) {
    const [a, b] = [SHAFT[i - 1], SHAFT[i]]; return b[1] + ((z - b[0]) * (b[1] - a[1])) / (b[0] - a[0])
  }
  return 0
}

/** King Frederik VII's cipher and the year on the plinth's east side, traced in pixels of the photo "Kampen Leuchtturm Wappen". */
const CIPHER: { red: Pt[][]; gold: Pt[][]; dark: Pt[][] } = {
  red: [
    [[706, 905], [706, 1390]], [[690, 1055], [650, 1040], [630, 985], [660, 925], [730, 902], [800, 908], [860, 950], [888, 1010], [878, 1070], [830, 1112], [770, 1115], [725, 1080]],
    [[830, 922], [985, 922], [1000, 995]], [[625, 1138], [950, 1138]], [[735, 1200], [765, 1165], [820, 1158], [870, 1185], [910, 1245], [950, 1350], [1000, 1392], [1060, 1385], [1092, 1345], [1080, 1315]],
    [[706, 1345], [945, 1345]], [[720, 1385], [645, 1395], [602, 1360], [615, 1318]], [[680, 815], [965, 815]],
  ],
  gold: ([[675, 700, 692], [745, 675, 755], [820, 665, 820], [895, 675, 885], [965, 700, 948]] as const).map(([x, y, b]): Pt[] => [[b - 14, 790], [x - 28, y + 32], [x - 16, y], [x + 16, y], [x + 28, y + 32], [b + 14, 790]]),
  dark: [
    [[752, 1285], [805, 1405], [830, 1285]], [[862, 1280], [862, 1405]], [[902, 1280], [902, 1405]],
    [[642, 1850], [678, 1818], [678, 1945]], [[775, 1868], [748, 1845], [758, 1820], [792, 1820], [802, 1845], [748, 1900], [746, 1930], [775, 1948], [806, 1930], [802, 1898], [775, 1868]],
    [[915, 1820], [872, 1820], [868, 1870], [905, 1865], [922, 1895], [915, 1935], [880, 1948], [858, 1932]], [[1032, 1820], [989, 1820], [985, 1870], [1022, 1865], [1039, 1895], [1032, 1935], [997, 1948], [975, 1932]],
  ],
}
export function build(detail: boolean): Layer[] {
  const white = new Part(), black = new Part(), glass = new Part(), grey = new Part(), red = new Part(), gold = new Part()
  const n = detail ? 64 : 32
  // plinth with its ledge, then the shaft with the black band as a course of its own
  turn(grey, [[0, 0], [3.72, 0], [3.72, 0.55], [3.64, 0.62]], n)
  turn(white, [[3.64, 0.62], [3.64, 5.15], [3.86, 5.3], [3.86, 5.5], [3.5, 5.62]], n)
  turn(white, [[R(5.62), 5.55], [R(10.6), 10.6], [R(15.5), 15.5]], n)
  turn(black, [[R(15.5), 15.5], [R(22.1), 22.1]], n)
  // the flare, the cornice and the gallery deck, the drum and the platform under the lantern
  turn(white, [
    [R(22.1), 22.1], [R(29.7), 29.7], [2.98, 30.1], [3.12, 30.45], [3.36, 30.75], [3.42, 30.75], [3.42, 31.15], [3.58, 31.2], [3.58, 31.5], [3.5, 31.56],
    [2.42, 31.56], [2.42, 32.8], [2.62, 32.9], [2.62, 33.24], [2.54, 33.3], [0, 33.3],
  ], n)
  // corset rings of 1875
  for (const z of [7.95, 10.6, 11.65, 12.7, 15.5, 18.8, 22.1]) {
    const r = R(z), p = z > 15 && z < 22.05 ? black : white, off = z === 15.5 ? -0.06 : z === 22.1 ? 0.06 : 0
    hoop(p, r - 0.1, r + 0.08, z + off - 0.09, z + off + 0.09, n)
    if (detail) for (const az of [10, 82, 154, 226, 298]) for (const u of [-0.32, 0.32]) block(p, az, r - 0.1, r + 0.17, u - 0.13, u + 0.13, z + off - 0.15, z + off + 0.15)
  }
  // stair windows, alternately on the west and the east side; those in the black band have white surrounds
  const win = (az: number, z: number) => light(white, glass, az, R, z - 0.62, z + 0.62, detail ? 0.32 : 0.5, z < 15 || z > 22, detail ? 8 : 4, detail ? 0.13 : 0.2)
  for (const z of [9.75, 16.75, 23.35]) win(WEST, z)
  for (const z of [6.6, 13.7, 20.4]) win(EAST, z)

  // the king's cipher over a wooden board with the year, and the oak door to the gallery
  const sign = (u: number, v: number, w: number) => { const x = (u - 860) / 690; return at(EAST - 3, Math.sqrt(3.64 ** 2 - x * x) + w, x, 2.73 + (1890 - v) / 690) }
  block(gold, EAST - 3, 3.5, 3.72, -0.4, 0.4, 2.52, 2.94)
  if (detail) {
    strokes(red, CIPHER.red, { width: 40, depth: 0.07, place: sign, back: true })
    strokes(gold, CIPHER.gold, { width: 22, depth: 0.07, place: sign, back: true })
    strokes(black, CIPHER.dark, { width: 22, depth: 0.14, place: sign, back: true })
  } else {
    block(red, EAST - 3, 3.5, 3.75, -0.2, 0.2, 3.5, 4.15)
    block(gold, EAST - 3, 3.5, 3.75, -0.27, 0.27, 4.23, 4.5)
  }
  block(gold, EAST - 3, 2.3, 2.47, -0.32, 0.32, 31.5, 32.72)

  // lantern: glass drum, glazing bars, the narrow walk across it, the roof
  const L = 1.7, Z0 = 33.3, Z1 = 36.6
  turn(glass, [[L, Z0], [L, Z1]], detail ? 32 : 16, false)
  const rows = [Z0 + 0.05, Z0 + 1.1, Z0 + 2.2, Z1 - 0.02]
  if (detail) {
    lattice(white, L + 0.06, rows, 16, 0.04)
    hoop(white, L, L + 0.11, rows[2] - 0.04, rows[2] + 0.04, 32)
    hoop(white, L - 0.02, L + 0.14, Z0 - 0.05, Z0 + 0.12, 32)
  } else lattice(white, L + 0.08, [rows[0], (rows[0] + rows[3]) / 2, rows[3]], 10, 0.07)
  hoop(black, L - 0.05, 1.98, rows[1] - 0.04, rows[1] + 0.06, detail ? 32 : 16)
  hoop(white, L - 0.1, 2.05, Z1 - 0.05, Z1 + 0.13, n)
  turn(black, [[1.78, Z1 + 0.1], [1.78, Z1 + 0.25], [0.24, 38.35], [0.2, 38.42], [0.2, 38.5], [0.13, 38.52], [0.2, 38.62], [0.3, 38.78], [0.3, 38.9], [0.2, 39.08], [0.07, 39.16], [0.05, 39.35], [0, 39.4]], detail ? 32 : 16)
  if (detail) {
    for (let i = 0; i < 16; i++) bar(black, at(i * 22.5, 1.74, 0, Z1 + 0.27), at(i * 22.5, 0.25, 0, 38.36), 0.035)
    railing(white, 2.0, Z1 + 0.1, [0.25, 0.45, 0.65], 16, 0, 32, 0.025)
    bar(black, [0, 0, 39.3], [0, 0, 40.4], 0.025)
    // the whip aerial on the platform
    bar(black, at(35, 2.45, 0, 33.2), at(35, 2.45, 0, 41.4), 0.06, 6)
    bar(white, at(35, 2.45, 0, 41.4), at(35, 2.45, 0, 44.6), 0.03)
    railing(white, 3.3, 31.55, [0.1, 1.15], 20, 5, n)
  } else railing(white, 3.3, 31.5, [1.15], 14, 0, n, 0.06)

  // ring of mobile-phone aerials under the gallery
  const A0 = 28.05, A1 = 29.4, ra = R(28.7)
  hoop(grey, ra - 0.1, ra + 0.3, A0, A1, n)
  const count = detail ? 30 : 15
  for (let i = 0; i < count; i++) {
    const az = (360 * (i + 0.5)) / count, tall = i % 3 !== 1, w = detail ? (i % 4 === 2 ? 0.2 : 0.1) : 0.18
    block(white, az, ra + 0.2, ra + (tall ? 0.55 : 0.42), -w, w, A0 - (tall ? 0.15 : 0.02), A1 + (tall ? 0.3 : 0.06))
  }
  block(grey, 97, ra - 0.1, ra + 0.24, -0.65, 0.65, 26.7, 28.0)
  if (detail) {
    // dipole aerials with their reflector frames, two levels at three sides
    for (const az of [288, 214, 142]) for (const z of [26.1, 23.0]) {
      const r = R(z), g = 0.62, f = r + 0.3
      for (const s of [-1, 1]) {
        block(white, az, f - 0.03, f + 0.03, s * g - 0.03, s * g + 0.03, z - 0.7, z + 0.7)
        block(white, az, f - 0.03, f + 0.03, -g, g, z + s * 0.67 - 0.03, z + s * 0.67 + 0.03)
        block(white, az, r + 0.95, r + 1.02, s * 0.28 - 0.035, s * 0.28 + 0.035, z - 0.55, z + 0.55)
      }
      for (const u of [-0.21, 0.21]) block(white, az, f - 0.02, f + 0.02, u - 0.02, u + 0.02, z - 0.66, z + 0.66)
      block(white, az, r - 0.1, r + 0.97, -0.05, 0.05, z - 0.05, z + 0.05)
      block(white, az, r + 0.93, r + 0.99, -0.28, 0.28, z - 0.04, z + 0.04)
    }
    for (const [az, z] of [[190, 30.0], [190, 24.6], [56, 29.95], [56, 27.55]]) dish(white, white, az, R(z), z, 0.36)
  }
  return [
    { part: white, material: finish('white-paint', 0xf4f1ea) },
    { part: black, material: finish('black-paint', 0x46484e) },
    { part: glass, material: { name: 'window', color: 0x4f6170, roughness: 0.35 } },
    { part: grey, material: finish('grey-metal', 0xc3c6c6) },
    { part: red, material: finish('red-paint', 0xc9484b) },
    { part: gold, material: finish('gold-paint', 0xc09455) },
  ]
}
if (import.meta.main) write('sylt-leuchtturm-kampen', 'Leuchtturm Kampen', build, { anchor: [54.946225, 8.340688], bearing: 0, height: 39.4 })
