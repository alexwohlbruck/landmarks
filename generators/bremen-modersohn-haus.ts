/**
 * Paula-Becker-Modersohn-Haus, Bremen (53.0751707, 8.8061486; OSM relation
 * 2191760 and way 164333539, Q318983), now the Paula Modersohn-Becker Museum,
 * and the kit that the four modelled houses of Boettcherstrasse share.
 *
 * Bernhard Hoetger (1874-1949) built it in brick in 1926-1927. Front on Hinter
 * dem Schuetting: green render between ragged brick, the words KUNST SCHAU, and
 * over the way into the street the gilded relief "Der Lichtbringer". Behind it
 * the museum with two glazed roof ridges, the stair drum with a copper dome, a
 * terrace curving along the street with a coiled railing, the way through to
 * the Handwerkerhof, the court wall with its brick picture, and the tower with
 * the brick egg.
 *
 * Frame: this house and its three neighbours are written in one plan, metres
 * east (E) and north (N) of 53.0750, 8.8057, z up; write() turns and shifts it
 * to each model's anchor. Anchor E 30, N 19; bearing 234.9. z = 0 is the lowest
 * drawn ground, the street is at 0.3 and the court at about 0.7.
 * Seam: the wall to the Roselius house stands 0.65 m back from the shared line
 * E 9.9 N 11.6 - E 20.0 N 0.5, and so does that house's own wall. The walls to
 * the shop next door (way 231840088) stand 0.75 m back.
 *
 * Measured
 *   Plan, court and passages: OSM (c) OpenStreetMap contributors, ODbL.
 *   Heights of wings, drums and dome: LoD2 building model; rooflights and
 *     roof layout: DOP20 orthophoto 2023; both Landesamt GeoInformation Bremen,
 *     CC BY 4.0 (LoD2 plan shifted 0.19 m west, 0.84 m south to fit OSM).
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *     https://geodienste.bremen.de/wms_dop20_2023
 *   The egg's height (3.0 m on a 2.76 m base) is from cameras fitted
 *     together to three photos.
 *   The front and the court wall: from cameras fitted to the photos. The front's
 *     level top (10.5 m above the street) is from the photos; LoD2 has two
 *     gables there, which are the glazed ridges behind.
 * Estimated: relief depths, the brick clusters (their places from photos, each
 *   one simplified), sizes along the street wall, the green fields there.
 * Invented: the windows of the south-east walls, the look of the drum's far
 *   side and the seam walls. No open photo shows them.
 * Simplified: the gilded relief keeps the large bodies (figure, sword, dragon)
 *   placed from a rectified photo, its clouds and crowds are a few small
 *   solids; the bronzes are turned posts, the arms of 1571 lost their lions'
 *   detail. Six materials: the cobalt lanterns and the museum's blue sign board at
 *   the entrance have their own (no night photo shows either lit), so carved stone
 *   (tablet, arms) shares the grey-green render, and the egg, a paler
 *   brown in life, and the court wall's string course share the brick.
 * Low model: flat windows, a few broad ledges for the courses, a plain railing,
 *   no lettering.
 *
 * Photos, https://commons.wikimedia.org/wiki/File:<title>
 *   Hinter dem Schütting 10 - jh15.jpg - Godewind, CC BY-SA 4.0
 *   Northern facade of Paula Modersohn-Becker Museum.jpg - Vasyatka1, CC BY-SA 4.0
 *   Paula Modersohn-Becker Museum - Terasse jh15.jpg - Godewind, CC BY-SA 4.0
 *   Böttcherstraße bremen 2019-04-19 -3.jpg - Z thomas, CC BY-SA 4.0
 *   Bremen Böttcherstraße 8 DSC00011 A.jpg - Luccio1973 Rolf-Bernd Hechler, CC BY-SA 4.0
 *   Paula Modersohn-Becker Museum Fassade.jpg - Alraunenstern, CC BY-SA 4.0
 *   Bremen Paula Modersohn-Becker Museum Innenhof.jpg - Jardín de flores, CC BY-SA 4.0
 *   Muzej Paula Modersohn-Becker u Bremenu, Njemačka, prvi muzej na svijetu posvećen jednoj umjetnici 2024 06 44 46 692000.jpeg - Hana Gaon, CC BY-SA 4.0
 *   View of Böttcherstraße in Bremen (05).jpg - Vasyatka1, CC BY-SA 4.0
 *   View of Böttcherstraße in Bremen (06).jpg - Vasyatka1, CC BY-SA 4.0
 *   Modersohn-Becker Museum - Eingang.jpg - Godewind, CC BY-SA 4.0
 *   Böttcherstraße bremen 2019-04-19 -1.jpg - Z thomas, CC BY-SA 4.0
 *   Bremen Böttcherstraße 8 DSC00008.JPG - Luccio1973 Rolf-Bernd Hechler, CC BY-SA 4.0
 *   Bremen Böttcherstraße 8 DSC00012 A.jpg - Luccio1973 Rolf-Bernd Hechler, CC BY-SA 4.0
 *   Bremen Böttcherstraße 10 DSC00005 A.jpg - Luccio1973 Rolf-Bernd Hechler, CC BY-SA 4.0
 *   Bremen, Böttcherstraße, das Paula Modersohn-Becker Museum.JPG - Dguendel, CC BY 4.0
 *   Der Lichtbringer by Bernhard Hoetger in Bremen, Böttcherstraße 0456.jpg - Meisam, CC BY-SA 4.0
 *   Paula Modersohn-Becker Museum-Bötcherstraße-Bremen-2024-msu-8334-.jpg - Matthias Süßen, CC BY-SA 4.0
 *   HB Böttcherstraße 1.jpg - ZornigeAmeise2017, CC BY-SA 4.0
 *   Boettcherstr image 0019.JPG - Rami Tarawneh, CC BY 2.5
 *   Boettcherstr image 0039.JPG - Rami Tarawneh, CC BY 2.5
 *   Böttcherstraße in Bremen 1.JPG - Dr. Bernd Gross, CC BY-SA 3.0
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Cut, type Face, type XY, at, band, bar, box, disc, facing, fan, lathe, plane, plate, post, rect, relief, rim, round, open, save, strip, triangulate } from './bremen-liebfrauenkirche'
import { dropHidden } from './bremen-hidden'

// ================================================================ kit of the four Böttcherstrasse houses
/** A wall from plan point a to b, left to right seen from outside; u runs from 0 at a to l at b. */
export type Wall = Face & { l: number }
export function wall(a: XY, b: XY): Wall {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { x: a[0], y: a[1], nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l, l }
}
/** The same face moved d out of the wall. */
export const off = (f: Face, d: number): Face => ({ ...f, x: f.x + f.nx * d, y: f.y + f.ny * d })
/** The plan point at u on a face, d out of it. */
export const pt = (f: Face, u: number, d = 0): XY => { const p = at(f, u, 0, d); return [p[0], p[1]] }
/** Plan points on an arc from angle a to b (degrees). */
export const arc = (c: XY, r: number, a: number, b: number, n: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] })
/** A flat or sloped plan polygon with its height as a function of the point, facing up or down. */
export function deck(m: Part, p: XY[], z: number | ((q: XY) => number), down = false, holes: XY[][] = []) {
  const h = typeof z === 'number' ? () => z : z
  for (const t of triangulate(p, holes)) { const q = t.map((v: XY): V3 => [v[0], v[1], h(v)]); fan(m, down ? q.reverse() : q) }
}
/** Upright faces along a plan line, outside on its right hand. */
export function chain(m: Part, p: XY[], z0: number, z1: number, back = false) {
  for (let i = 0; i + 1 < p.length; i++) { const [a, b] = back ? [p[i + 1], p[i]] : [p[i], p[i + 1]]; m.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]) }
}
/** A plan line moved d to its left (into the building for a wall read left to right), mitred. */
export function inset(p: XY[], d: number, closed = false): XY[] {
  const n = p.length, dir = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
  return p.map((q: XY, i: number): XY => {
    const u = closed || i > 0 ? dir(p[(i + n - 1) % n], q) : dir(q, p[i + 1]), v = closed || i < n - 1 ? dir(q, p[(i + 1) % n]) : u
    const s: XY = [u[0] + v[0], u[1] + v[1]], k = 2 / Math.max(0.6, s[0] * s[0] + s[1] * s[1])
    return [q[0] + s[0] * k * d, q[1] + s[1] * k * d]
  })
}
/** A kerb or parapet along a plan line: outside, top and inside, from z0 (outside) and zi (inside) to z1. */
export function kerb(m: Part, p: XY[], t: number, z0: number, zi: number, z1: number, closed = false, ends = false, over = 0) {
  const o = over ? inset(p, -over, closed) : p, q = inset(p, t, closed), n = p.length
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n
    chain(m, [o[i], o[j]], z0, z1); chain(m, [q[i], q[j]], zi, z1, true)
    m.quad([o[i][0], o[i][1], z1], [o[j][0], o[j][1], z1], [q[j][0], q[j][1], z1], [q[i][0], q[i][1], z1])
    if (over) m.quad([p[i][0], p[i][1], z0], [p[j][0], p[j][1], z0], [o[j][0], o[j][1], z0], [o[i][0], o[i][1], z0])
  }
  if (ends && !closed) { chain(m, [q[0], o[0]], Math.min(z0, zi), z1); chain(m, [o[n - 1], q[n - 1]], Math.min(z0, zi), z1) }
}
/** Bands of brick courses standing out: n ledges between z0 and z1, their ends ragged in the detail model. */
export function ribs(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, n: number, d = 0.1, rag = 0) {
  const p = (z1 - z0) / n
  for (let i = 0; i < n; i++) { const s = rag ? ((i * 7) % 3) * rag : 0, t = rag ? ((i * 5) % 3) * rag : 0; box(m, f, u0 + s, u1 - t, z0 + p * (i + 0.18), z0 + p * (i + 0.72), 0, d) }
}
/** A stepped cluster of projecting bricks, w wide and h high about (u, z). */
export function cluster(m: Part, f: Face, u: number, z: number, w: number, h: number, d = 0.12, seed = 0) {
  const n = 5
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, k = 0.35 + 0.65 * (1 - Math.abs(t * 2 - 1)), s = (((i * 3 + seed) % 4) - 1.5) * w * 0.09; box(m, f, u - (w * k) / 2 + s, u + (w * k) / 2 + s, z - h / 2 + h * (t - 0.075), z - h / 2 + h * (t + 0.075), 0, d + ((i + seed) % 2) * 0.05) }
}
/** Soldier-course hood: a row of upright bricks over an opening, some hanging lower. */
export function hood(m: Part, f: Face, u0: number, u1: number, z: number, h: number, d: number, D: boolean) {
  box(m, f, u0, u1, z, z + h, 0, d)
  if (D) for (let u = u0 + 0.5, i = 0; u < u1 - 0.4; u += 0.62, i++) if (i % 3 !== 1) box(m, f, u, u + 0.24, z - (i % 2 ? 0.13 : 0.22), z, 0, d, 't')
}
export type Pane = { frame: Part; glass: Part; D: boolean }
/** A steel or timber window: nx lights by the transoms at the given fractions. Returns the cut for the wall. */
export function casement(k: Pane, f: Face, u0: number, u1: number, z0: number, z1: number, nx: number, tr: number[], depth = 0.24, w = 0.09, side?: Part): Cut[] {
  if (!k.D) {
    plane(k.glass, f, rect(u0, u1, z0, z1), 0.07)
    for (let i = 1; i < nx; i++) { const u = u0 + ((u1 - u0) * i) / nx; plane(k.frame, f, rect(u - 0.06, u + 0.06, z0, z1), 0.14) }
    return []
  }
  const g = -depth + 0.07
  for (let i = 0; i <= nx; i++) { const u = u0 + ((u1 - u0) * i) / nx, a = i === 0 ? u : i === nx ? u - w : u - w / 2; box(k.frame, f, a, a + w, z0, z1, -depth, g + 0.02, 'bt') }
  for (const t of [0, ...tr, 1]) { const z = z0 + (z1 - z0) * t, a = t === 0 ? z : t === 1 ? z - w : z - w / 2; box(k.frame, f, u0, u1, a, a + w, -depth, g, 'lr') }
  return [{ p: rect(u0, u1, z0, z1), d: -depth, m: k.glass, side }]
}
/** A wall face with recesses, its top line free: an outline of (u, z). */
export const face = (m: Part, f: Face, o: XY[], cuts: Cut[] = []) => relief(m, f, o, 0, cuts)
/** A wrought railing on a plan line: rails, posts and coils. */
export function railing(m: Part, p: XY[], z: number, h: number, D: boolean, step = 0.9) {
  for (let i = 0; i + 1 < p.length; i++) {
    const f = wall(p[i], p[i + 1]), two = (a: XY, b: XY, w: number, d: number) => bar(m, f, a, b, w, -d, d, false, true)
    two([0, z + h], [f.l, z + h], D ? 0.07 : 0.16, 0.04); if (D) two([0, z + 0.12], [f.l, z + 0.12], 0.05, 0.03)
    const n = Math.max(1, Math.round(f.l / step))
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5) * f.l) / n
      if (!D) { two([u, z], [u, z + h], 0.12, 0.04); continue }
      for (const s of [-0.3, -0.12, 0.3]) two([u + (s * f.l) / n, z], [u + (s * f.l) / n, z + h], 0.04, 0.02)
      const r = Math.min(0.2, h * 0.24), c: XY = [u + 0.1 * (j % 2 ? 1 : -1), z + h * (j % 2 ? 0.45 : 0.66)]
      coil(m, f, c, r)
    }
  }
}
/** A coil of flat iron, seen from both sides. */
export function coil(m: Part, f: Face, c: XY, r: number, turns = 1.6, w = 0.05) {
  const n = 9, p = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = i / n, a = t * turns * 2 * Math.PI; return [c[0] + r * (1 - 0.72 * t) * Math.cos(a), c[1] + r * (1 - 0.72 * t) * Math.sin(a)] })
  for (let i = 0; i < n; i++) bar(m, f, p[i], p[i + 1], w, -0.02, 0.02, false, true)
}
/** Turn the shared plan (metres east and north of 53.0750, 8.8057) into the model's frame about its anchor and write both files. */
export const HOME = { lat: 53.075, lng: 8.8057 }
const RAD = Math.PI / 180, MLNG = 111320 * Math.cos(HOME.lat * RAD), MLAT = 111320
export const anchor = (c: XY) => ({ lng: HOME.lng + c[0] / MLNG, lat: HOME.lat + c[1] / MLAT })
export function write(id: string, c: XY, bearing: number, low: [Part, MaterialSpec][], detail: [Part, MaterialSpec][]) {
  const b = bearing * RAD
  for (const [file, set] of [[`models/${id}.glb`, low], [`models/${id}.detail.glb`, detail]] as [string, [Part, MaterialSpec][]][]) {
    const used = set.filter(([p]: [Part, MaterialSpec]) => p.pos.length)
    for (const [p] of used) for (const [v, o] of [[p.pos, 1], [p.nrm, 0]] as [number[], number][]) for (let i = 0; i < v.length; i += 3) {
      const e = v[i] - o * c[0], n = -v[i + 2] - o * c[1]
      v[i] = e * Math.cos(b) - n * Math.sin(b); v[i + 2] = -(e * Math.sin(b) + n * Math.cos(b))
    }
    save(file, id, dropHidden(used.map(([part, material]: [Part, MaterialSpec]) => ({ part, material }))).map(({ part, material }: { part: Part; material: MaterialSpec }): [Part, MaterialSpec] => [part, material]))
  }
  const a = anchor(c); console.log(id, 'lng', a.lng.toFixed(7), 'lat', a.lat.toFixed(7), 'bearing', bearing)
}
/** One brick for the whole street. */
export const BRICK = finish('brick', 0x9e6854)
export const IRON = finish('dark-paint', 0x4f5d63)
export const TILE = finish('roof-tile', 0xb0755c)

// ================================================================ Der Lichtbringer
/** A round body through points [u, z, d, r, depth radius], smooth shaded and closed at both ends. */
type Knot = [number, number, number, number, number?]
function body(m: Part, f: Face, k: Knot[], n = 8) {
  const at3 = (u: number, z: number, d: number): V3 => at(f, u, z, d)
  const o0 = at3(0, 0, 0), dir = (u: number, z: number, d: number): V3 => { const p = at3(u, z, d), l = Math.hypot(u, z, d) || 1; return [(p[0] - o0[0]) / l, (p[1] - o0[1]) / l, (p[2] - o0[2]) / l] }
  const P: V3[][] = [], N: V3[][] = [], end = k.length - 1
  const ring = (c: Knot, s: number, T: V3, tip: number) => {
    const l = Math.hypot(T[0], T[1]) || 1, A: V3 = [-T[1] / l, T[0] / l, 0], B: V3 = [T[1] * A[2] - T[2] * A[1], T[2] * A[0] - T[0] * A[2], T[0] * A[1] - T[1] * A[0]], r = c[3] * s, q = (c[4] ?? c[3]) * s, o = tip * c[3] * 0.8
    const p: V3[] = [], v: V3[] = []
    for (let i = 0; i < n; i++) { const t = (i / n) * 2 * Math.PI, a = Math.cos(t), b = Math.sin(t), e = tip * 1.2; p.push(at3(c[0] + A[0] * r * a + B[0] * q * b + T[0] * o, c[1] + A[1] * r * a + B[1] * q * b + T[1] * o, c[2] + A[2] * r * a + B[2] * q * b + T[2] * o)); v.push(dir(A[0] * a + B[0] * b + T[0] * e, A[1] * a + B[1] * b + T[1] * e, A[2] * a + B[2] * b + T[2] * e)) }
    P.push(p); N.push(v)
  }
  for (let i = 0; i <= end; i++) {
    const a = k[Math.max(0, i - 1)], b = k[Math.min(end, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), T: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l]
    if (i === 0) { ring(k[i], 0.08, T, -1); if (n > 5) ring(k[i], 0.7, T, -0.7) }
    ring(k[i], 1, T, 0)
    if (i === end) { if (n > 5) ring(k[i], 0.7, T, 0.7); ring(k[i], 0.08, T, 1) }
  }
  const tri = (p: V3[], v: V3[]) => m.tri(p[0], p[1], p[2], undefined, undefined, undefined, v) // the winding follows the normals
  for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < n; j++) { const h = (j + 1) % n; tri([P[i][j], P[i][h], P[i + 1][h]], [N[i][j], N[i][h], N[i + 1][h]]); tri([P[i][j], P[i + 1][h], P[i + 1][j]], [N[i][j], N[i + 1][h], N[i + 1][j]]) }
  for (const i of [0, P.length - 1]) for (let j = 1; j + 1 < n; j++) { const a = [0, j, j + 1]; tri(a.map((q: number): V3 => P[i][q]), a.map((q: number): V3 => N[i][q])) }
}
/** Hoetger's gilded relief: the figure with the sword flying down from the upper right over the dragon. */
function lichtbringer(m: Part, f: Face, g0: number, g1: number, z0: number, z1: number, D: boolean) {
  const w = g1 - g0, h = z1 - z0, B = (k: Knot[], n?: number) => body(m, f, k.map(([u, v, d, r, q]: Knot): Knot => [g0 + u * w, z0 + v * h, 0.14 + (d - 0.14) * 0.76, r, (q ?? r) * 0.84]), n)
  if (!D) {
    plate(m, f, rect(g0, g1, z0, z1), 0, 0.14)
    B([[0.3, 0.52, 0.4, 0.36], [0.5, 0.62, 0.38, 0.36], [0.72, 0.78, 0.3, 0.24], [0.95, 0.95, 0.26, 0.11]], 5)
    B([[0.13, 0.46, 0.5, 0.26], [0.27, 0.5, 0.52, 0.26]], 5)
    B([[0.08, 0.38, 0.36, 0.15], [0.06, 0.25, 0.42, 0.14], [0.3, 0.27, 0.5, 0.12]], 4)
    B([[0.28, 0.26, 0.5, 0.09, 0.05], [0.88, 0.57, 0.36, 0.09, 0.05]], 4)
    B([[0.12, 0.12, 0.2, 0.12], [0.34, 0.1, 0.26, 0.2], [0.52, 0.14, 0.3, 0.28], [0.8, 0.1, 0.3, 0.26], [0.92, 0.26, 0.3, 0.2], [0.66, 0.32, 0.36, 0.16]], 5)
    return
  }
  // the ground with its slightly ragged edge
  const e: XY[] = [], jag = (i: number) => ((i * 7) % 5) * 0.008
  for (let i = 0; i < 9; i++) e.push([g0 + (w * i) / 9, z0 - 0.02 + jag(i)]); for (let i = 0; i < 9; i++) e.push([g1 - jag(i + 2), z0 + (h * i) / 9]); for (let i = 0; i < 9; i++) e.push([g1 - (w * i) / 9, z1 - jag(i + 1)]); for (let i = 0; i < 9; i++) e.push([g0 + jag(i + 3), z1 - (h * i) / 9])
  plate(m, f, e, 0, 0.14)
  // the sun and the clouds
  B([[0.13, 0.9, 0.13, 0.14, 0.07], [0.17, 0.9, 0.13, 0.14, 0.07]], 10)
  for (const [u, v, a, l, r] of [[0.1, 0.7, 1.9, 0.12, 0.09], [0.15, 0.62, 1.7, 0.1, 0.07], [0.25, 0.76, 2.0, 0.1, 0.09], [0.31, 0.68, 1.2, 0.12, 0.05], [0.4, 0.78, 1.3, 0.12, 0.08], [0.45, 0.91, 0.1, 0.09, 0.07], [0.52, 0.83, 0.6, 0.11, 0.08], [0.62, 0.9, 0.7, 0.1, 0.06], [0.72, 0.94, 0.5, 0.08, 0.05], [0.3, 0.88, 1.8, 0.07, 0.04], [0.86, 0.7, 2.6, 0.07, 0.04], [0.9, 0.62, 2.8, 0.07, 0.04], [0.05, 0.8, 1.3, 0.1, 0.04]]) {
    const c = Math.cos(a) * l * 0.5, s = Math.sin(a) * l * 0.5; B([[u - c, v - s, 0.14, r * 0.5], [u, v + 0.012, 0.17, r], [u + c, v + s, 0.14, r * 0.35]], 6)
  }
  // legs, trunk, shoulders
  B([[0.55, 0.69, 0.36, 0.27], [0.66, 0.775, 0.36, 0.24], [0.755, 0.845, 0.34, 0.165], [0.81, 0.885, 0.32, 0.155], [0.89, 0.935, 0.3, 0.115], [0.95, 0.97, 0.29, 0.07], [0.985, 0.985, 0.31, 0.075], [1.02, 1.0, 0.36, 0.05]], 10)
  B([[0.57, 0.63, 0.3, 0.24], [0.69, 0.71, 0.28, 0.2], [0.79, 0.785, 0.26, 0.14], [0.87, 0.86, 0.24, 0.12], [0.94, 0.92, 0.22, 0.07], [0.98, 0.94, 0.24, 0.05]], 8)
  B([[0.23, 0.51, 0.36, 0.25], [0.33, 0.55, 0.42, 0.37, 0.33], [0.42, 0.585, 0.42, 0.38, 0.33], [0.51, 0.64, 0.38, 0.31, 0.28], [0.6, 0.7, 0.35, 0.3, 0.29]], 12)
  // the arm stretched along the blade
  B([[0.36, 0.585, 0.62, 0.2], [0.44, 0.565, 0.7, 0.17], [0.53, 0.53, 0.74, 0.145], [0.6, 0.505, 0.74, 0.13], [0.67, 0.525, 0.68, 0.105], [0.73, 0.57, 0.6, 0.07]], 10)
  B([[0.735, 0.575, 0.59, 0.095, 0.05], [0.765, 0.605, 0.56, 0.085, 0.04]], 8); for (let i = 0; i < 4; i++) B([[0.76 + i * 0.014, 0.622 - i * 0.012, 0.55, 0.024], [0.785 + i * 0.014, 0.655 - i * 0.014, 0.52, 0.018]], 5)
  // the sword arm: shoulder behind the head, elbow at the left edge, fist on the hilt
  B([[0.17, 0.47, 0.32, 0.19], [0.09, 0.38, 0.38, 0.18], [0.055, 0.285, 0.46, 0.15], [0.12, 0.25, 0.54, 0.15], [0.21, 0.255, 0.6, 0.115], [0.265, 0.265, 0.62, 0.08]], 10)
  B([[0.27, 0.268, 0.61, 0.1], [0.305, 0.275, 0.62, 0.09]], 8); for (let i = 0; i < 4; i++) B([[0.262 + i * 0.02, 0.292 + i * 0.009, 0.69, 0.028], [0.275 + i * 0.02, 0.26 + i * 0.009, 0.72, 0.03], [0.29 + i * 0.02, 0.235 + i * 0.009, 0.67, 0.026]], 5)
  // the sword
  B([[0.2, 0.225, 0.6, 0.075], [0.215, 0.232, 0.6, 0.075]], 8); B([[0.21, 0.23, 0.6, 0.045], [0.345, 0.298, 0.6, 0.045]], 6)
  B([[0.3, 0.375, 0.58, 0.04, 0.05], [0.35, 0.345, 0.61, 0.05, 0.07], [0.368, 0.305, 0.62, 0.055, 0.08], [0.362, 0.255, 0.61, 0.05, 0.07], [0.335, 0.215, 0.58, 0.04, 0.05]], 6)
  B([[0.36, 0.306, 0.6, 0.095, 0.035], [0.84, 0.552, 0.44, 0.085, 0.03], [0.9, 0.583, 0.42, 0.03, 0.02]], 6); B([[0.38, 0.316, 0.63, 0.018], [0.8, 0.532, 0.48, 0.018]], 4)
  // the head, its face turned out, and the thick curls
  B([[0.13, 0.475, 0.56, 0.2, 0.2], [0.18, 0.485, 0.6, 0.25, 0.24], [0.25, 0.5, 0.62, 0.235, 0.23], [0.31, 0.51, 0.58, 0.15, 0.16]], 12); B([[0.3, 0.53, 0.45, 0.16], [0.36, 0.56, 0.42, 0.18]], 8)
  B([[0.2, 0.488, 0.83, 0.03], [0.245, 0.498, 0.88, 0.045], [0.255, 0.5, 0.86, 0.05]], 6); for (const s of [-1, 1]) { B([[0.185, 0.487 + s * 0.012, 0.83, 0.03], [0.19, 0.487 + s * 0.045, 0.79, 0.03]], 5); B([[0.21, 0.492 + s * 0.022, 0.81, 0.03], [0.21, 0.492 + s * 0.038, 0.8, 0.03]], 5) }
  B([[0.282, 0.482, 0.795, 0.024], [0.285, 0.505, 0.81, 0.03], [0.282, 0.528, 0.785, 0.024]], 5); B([[0.315, 0.505, 0.71, 0.05], [0.325, 0.515, 0.71, 0.05]], 6)
  for (let i = 0; i < 30; i++) { // thick locks combed back over the crown and round the face
    const a = 0.85 + (i / 30) * 4.6, q = i % 3, r = 0.27 + q * 0.03, d = 0.72 - q * 0.2, sw = i % 2 ? 0.5 : -0.35
    const p = (rr: number, t: number, dd: number, k: number): Knot => [0.19 + (Math.cos(t) * rr) / w, 0.487 + (Math.sin(t) * rr) / h, dd, k, k * 0.8]
    B([p(r - 0.05, a, d + 0.02, 0.05), p(r + 0.04, a + sw * 0.35, d - 0.02, 0.062), p(r + 0.12, a + sw * 0.4, d - 0.1, 0.045), p(r + 0.15, a + sw * 0.1, d - 0.17, 0.012)], 6)
  }
  // the dragon: tail, humps and coils, neck, open jaws, crest
  const back: Knot[] = [[0.1, 0.155, 0.2, 0.05], [0.17, 0.16, 0.26, 0.085], [0.25, 0.15, 0.3, 0.12], [0.3, 0.1, 0.3, 0.15], [0.37, 0.085, 0.32, 0.19], [0.44, 0.135, 0.36, 0.23], [0.52, 0.155, 0.38, 0.25], [0.6, 0.12, 0.36, 0.22], [0.67, 0.075, 0.34, 0.19], [0.75, 0.095, 0.36, 0.21], [0.83, 0.135, 0.4, 0.21], [0.9, 0.105, 0.38, 0.18], [0.95, 0.05, 0.32, 0.13]]
  B(back, 10); B([[0.8, 0.05, 0.28, 0.12], [0.93, 0.09, 0.32, 0.17], [0.985, 0.19, 0.36, 0.17], [0.965, 0.29, 0.42, 0.17], [0.89, 0.325, 0.48, 0.18], [0.82, 0.325, 0.52, 0.19]], 10)
  B([[0.84, 0.35, 0.54, 0.16], [0.77, 0.39, 0.58, 0.13], [0.69, 0.4, 0.6, 0.1], [0.63, 0.385, 0.6, 0.075], [0.605, 0.355, 0.6, 0.045]], 8); B([[0.84, 0.28, 0.5, 0.15], [0.75, 0.24, 0.54, 0.12], [0.66, 0.235, 0.56, 0.085], [0.59, 0.265, 0.56, 0.05]], 8)
  B([[0.78, 0.31, 0.55, 0.05, 0.03], [0.68, 0.31, 0.6, 0.04, 0.02], [0.6, 0.325, 0.62, 0.015]], 5)
  for (const [u, v, s] of [[0.64, 0.352, -1], [0.68, 0.355, -1], [0.72, 0.35, -1], [0.64, 0.272, 1], [0.68, 0.275, 1], [0.72, 0.282, 1]]) for (const d of [0.54, 0.66]) B([[u, v, d, 0.022], [u - 0.006, v + s * 0.03, d, 0.006]], 4)
  B([[0.76, 0.41, 0.7, 0.045], [0.775, 0.412, 0.7, 0.045]], 6)
  for (const [u, v, a, l, r] of [[0.8, 0.41, 1.9, 0.1, 0.06], [0.85, 0.4, 1.5, 0.13, 0.065], [0.9, 0.37, 1.1, 0.13, 0.06], [0.94, 0.33, 0.8, 0.08, 0.05]]) B([[u, v, 0.48, r], [u + Math.cos(a) * l * 0.6, v + Math.sin(a) * l * 0.55, 0.42, r * 0.7], [u + Math.cos(a) * l * 1.1, v + Math.sin(a) * l, 0.34, 0.012]], 6)
  for (let i = 2; i < back.length - 1; i++) for (const t of [0, 0.5]) { const a = back[i], b = back[i + 1], q = (j: number) => (a[j] as number) * (1 - t) + (b[j] as number) * t; B([[q(0), q(1) + (q(3) * 0.85) / h, q(2) + q(3) * 0.4, 0.055], [q(0) - 0.012, q(1) + (q(3) * 0.85) / h + 0.022, q(2) + q(3) * 0.45, 0.012]], 5) }
  for (const [u, s] of [[0.46, -1], [0.56, 1], [0.79, -1]]) { B([[u, 0.09, 0.5, 0.09], [u + s * 0.015, 0.045, 0.52, 0.06], [u - 0.02, 0.015, 0.54, 0.04]], 6) }
  // small crowds and houses under the sword and in the corner
  for (let i = 0; i < 26; i++) { const c = i < 14, u = c ? 0.02 + (i % 7) * 0.026 : 0.38 + ((i - 14) % 6) * 0.028, v = c ? 0.05 + Math.floor(i / 7) * 0.055 + (i % 2) * 0.012 : 0.235 + Math.floor((i - 14) / 6) * 0.03 + ((i - 14) % 6) * 0.007, k = (i * 5) % 3; box(m, f, g0 + u * w, g0 + u * w + 0.045, z0 + v * h, z0 + (v + 0.026) * h + k * 0.02, 0.14, 0.21 + k * 0.02) }
}

// ================================================================ the house
type Mats = { brick: Part; blue: Part; dark: Part; green: Part; gold: Part; win: Part }
const P1: XY = [51.5, 24.6], Q: XY = [40.78, 39.88] // the front on Hinter dem Schütting, bridge included
const A1: XY = [39.2, 35.8], B1: XY = [27.4, 27.4], C1: XY = [21.7, 22.0] // the street side
const TC: XY = [31.4, 16.3], TR = 2.5 // stair drum
const EC: XY = [14.52, 13.94], ER = 1.38 // egg tower
const S5: XY = [35.35, 13.4] // where the tall wing meets the low one, 0.75 off the shop next door
const ZD = 4.5, ZR = 8.5 // terrace, the museum's flat roof
const ZN = 9.4, ZF = 10.8, ZS = 15.4, ZW = 10.0 // walls: museum, its front, the tall wing, the wing beside the Roselius house

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), blue: new Part(), dark: new Part(), green: new Part(), gold: new Part(), win: new Part() }
  const { brick, blue, dark, green, gold, win } = M
  const stone = green // carved stone shares the weathered grey-green
  const K: Pane = { frame: dark, glass: win, D }
  const cap = (p: XY[], z: number, t = 0.34, closed = false) => kerb(dark, p, t, z, z, z + 0.12, closed, true, 0.07)

  // ================================================================ FRONT on Hinter dem Schütting
  const F = wall(P1, Q), f = F, L = F.l
  const U0 = 0.9, door0 = 14.0, pass0 = 16.75 // the shop door, the passage
  const RC = 1.3 // the rounded corner into the passage
  const turn = (a: number, b: number, r: number, n: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return pt(F, pass0 - RC + r * Math.sin(t), r * Math.cos(t) - RC) })
  const curved = (m: Part, a: number, b: number, r0: number, r1: number, z0: number, z1: number, n: number) => { const p = turn(a, b, r1, n), q = turn(a, b, r0, n); kerb(m, p, r1 - r0, z0, z0, z1, false, true); deck(m, [...p, ...q.reverse()], z0, true) }
  {
    // outline with the stepped top; the passage is cut from the outline
    const zl = 3.62
    const top: XY[] = [[L, ZF], [7.05, ZF], [7.05, 9.45], [4.3, 9.45], [4.3, 9.75], [3.3, 9.75], [3.3, 10.2], [1.75, 10.2], [1.75, 9.6], [U0, 9.6]]
    const o: XY[] = [[U0, 0], [pass0 - RC, 0], [pass0 - RC, zl], [L, zl], ...top]
    const cuts: Cut[] = []
    // the shop window and its door under the green field
    if (D) {
      cuts.push({ p: rect(9.1, 13.8, 0.85, 2.7), d: -0.35, m: win, side: dark })
      for (const u of [9.1, 11.05, 13.68]) box(dark, f, u, u + 0.12, 0.85, 2.7, -0.35, -0.12, 'bt')
      for (const z of [0.85, 2.18, 2.58]) box(dark, f, 9.1, 13.8, z, z + 0.12, -0.35, -0.16, 'lr')
      for (const [a, b, n] of [[9.22, 11.05, 3], [11.17, 13.68, 4]]) for (let i = 1; i < n; i++) { const u = a + ((b - a) * i) / n; box(dark, f, u - 0.06, u + 0.06, 2.3, 2.58, -0.35, -0.18, 'bt') }
      cuts.push({ p: rect(door0, 14.9, 0.3, 2.7), d: -0.75, m: win, side: brick })
      for (const u of [0.1, 0.36, 0.62]) box(dark, f, door0 + u, door0 + u + 0.07, 0.3, 2.7, -0.75, -0.6, 'bt')
      for (const z of [0.95, 1.6, 2.2]) box(dark, f, door0, 14.9, z, z + 0.07, -0.75, -0.62, 'lr')
      cuts.push({ p: rect(1.75, 4.9, 0.95, 2.45), d: -0.4, m: win, side: dark })
      for (const u of [1.75, 3.27, 4.78]) box(dark, f, u, u + 0.12, 0.95, 2.45, -0.4, -0.15, 'bt'); box(dark, f, 1.75, 4.9, 2.05, 2.15, -0.4, -0.18, 'lr')
      for (const u of [7.75, 8.5]) cuts.push({ p: rect(u - 0.28, u + 0.28, 0.3, 0.95), d: -0.12, m: dark })
      // the deep niche with its round pier
      cuts.push({ p: [[1.05, 2.75], [4.9, 2.75], [4.9, 6.4], [2.4, 6.4], [2.4, 5.9], [1.05, 5.9]], d: -0.55 })
    } else {
      plane(win, f, rect(9.1, 13.8, 0.85, 2.7), 0.07); plane(dark, f, rect(11.0, 11.16, 0.85, 2.7), 0.14); plane(dark, f, rect(door0, 14.9, 0.3, 2.7), 0.07)
      plane(win, f, rect(1.75, 4.9, 0.95, 2.45), 0.07); cuts.push({ p: rect(1.6, 4.9, 2.9, 6.3), d: -0.5 })
    }
    // the gilded relief of the bringer of light over the passage
    const g0 = 15.75, g1 = 18.5, z0 = 4.02, z1 = 7.3
    // the parapet opening
    const hole = rect(6.0, 6.85, 8.55, 9.1); if (D) cuts.push({ p: hole, d: -0.45, open: true })
    face(brick, f, o, cuts)
    // the back of the free-standing front wall, seen over the roof
    plane(brick, f, [[U0, 8.3], [L, 8.3], ...top], -0.45, D ? [hole] : [], true)
    rim(brick, f, [[L, 8.3], ...top, [U0, 8.3]], -0.45, 0, false, (a: XY, b: XY) => a[1] < 8.4 && b[1] < 8.4)
    for (const [a, b, z] of [[7.0, L, ZF], [4.3, 7.0, 9.45], [3.3, 4.3, 9.75], [1.75, 3.3, 10.2], [U0, 1.75, 9.6]]) { box(dark, f, a, b, z, z + 0.1, -0.52, 0.08); plane(dark, f, rect(a, b, z, z + 0.1), -0.52, [], true) }
    // the green field, its ragged edge and brick islands
    const fl: XY[] = D
      ? [[7.55, 3.14], [14.9, 3.14], [14.9, 3.55], [15.1, 3.75], [14.95, 4.3], [14.95, 6.6], [14.7, 6.75], [14.7, 7.3], [14.45, 7.5], [14.45, 8.2], [14.15, 8.4], [14.15, 9.2], [13.7, 9.35], [13.7, 9.75], [12.5, 9.75], [12.5, 10.0], [11.2, 10.0], [11.2, 9.75], [9.6, 9.75], [9.6, 9.95], [8.6, 9.95], [8.6, 9.6], [8.1, 9.6], [8.1, 8.9], [7.95, 8.7], [7.95, 7.2], [7.75, 7.0], [7.9, 6.8], [7.9, 4.6], [7.55, 4.3]]
      : [[7.6, 3.14], [14.95, 3.14], [14.95, 6.7], [14.4, 7.4], [14.0, 9.3], [13.0, 9.85], [8.4, 9.85], [7.95, 8.8]]
    plane(green, f, fl, 0.07)
    const isle = (p: XY[], d = 0.2) => plate(brick, f, p, 0, d)
    isle(D ? [[8.35, 6.55], [8.6, 6.2], [8.85, 6.2], [8.95, 5.75], [9.3, 5.75], [9.4, 5.45], [9.6, 5.2], [9.8, 5.5], [10.2, 5.45], [10.6, 5.6], [11.0, 5.4], [11.2, 4.95], [11.5, 4.7], [11.75, 5.0], [11.85, 5.45], [11.6, 5.95], [11.3, 6.25], [10.8, 6.45], [10.4, 6.6], [10.1, 6.4], [9.8, 6.65], [9.5, 6.95], [9.0, 7.1], [8.5, 7.0]] : [[8.4, 6.6], [9.2, 5.6], [11.2, 5.1], [11.7, 5.4], [11.2, 6.3], [9.2, 7.0]])
    if (D) {
      isle([[8.0, 7.75], [8.6, 7.6], [9.0, 7.7], [9.4, 7.95], [9.9, 7.9], [10.0, 8.15], [9.2, 8.15], [8.8, 7.95], [8.0, 8.0]])
      isle([[9.9, 8.2], [10.4, 7.95], [10.9, 8.1], [11.5, 8.2], [12.0, 8.4], [12.6, 8.35], [12.9, 8.6], [12.3, 8.75], [12.2, 9.2], [11.95, 9.6], [11.7, 9.2], [11.75, 8.75], [11.1, 8.5], [10.7, 8.45], [10.5, 9.0], [10.2, 9.3], [10.0, 8.9], [10.15, 8.5]])
      isle([[13.0, 8.15], [13.6, 8.3], [14.15, 8.55], [14.15, 8.8], [13.5, 8.65], [13.0, 8.45]])
    } else isle([[9.9, 8.2], [12.6, 8.4], [12.2, 9.2], [11.6, 8.8], [10.7, 8.6], [10.3, 9.1]])
    // KUNST SCHAU, incised in the render: two rising lines of bold strokes
    if (D) {
      const w = 0.1, ln = (p: XY[], u: number, z: number, k: number) => { for (let i = 0; i + 1 < p.length; i++) strip(dark, f, [u + p[i][0] * k, z + p[i][1] * k], [u + p[i + 1][0] * k, z + p[i + 1][1] * k], w, 0.13) }
      const A: Record<string, XY[][]> = {
        K: [[[0, 0], [0, 1]], [[0.6, 1], [0.05, 0.45], [0.65, 0]]], U: [[[0, 1], [0, 0.3], [0.15, 0.03], [0.45, 0.03], [0.6, 0.3], [0.6, 1]]], N: [[[0, 0], [0, 1], [0.6, 0], [0.6, 1]]],
        S: [[[0.6, 0.9], [0.3, 1], [0.05, 0.8], [0.3, 0.52], [0.6, 0.25], [0.35, 0], [0, 0.08]]], T: [[[0.3, 0], [0.3, 1]], [[-0.05, 1], [0.7, 1]]],
        C: [[[0.62, 0.9], [0.3, 1], [0.03, 0.7], [0.03, 0.3], [0.3, 0], [0.62, 0.1]]], H: [[[0, 0], [0, 1]], [[0.55, 0], [0.55, 1]], [[0, 0.5], [0.55, 0.5]]], A: [[[0, 0], [0.32, 1], [0.64, 0]], [[0.12, 0.35], [0.52, 0.35]]],
      }
      const word = (s: string, u: number, z: number, du: number, k: number) => [...s].forEach((c: string, i: number) => A[c].forEach((p: XY[]) => ln(p, u + du * i, z, k)))
      word('KUNST', 8.25, 4.32, 0.62, 0.56); word('SCHAU', 11.35, 3.95, 0.7, 0.62)
      for (const u of [8.35, 11.7]) box(dark, f, u, u + 0.07, 3.3, 3.75, 0.05, 0.24)
      for (const [a, b, z] of [[9.1, 14.95, 2.72]]) hood(brick, f, 7.4, 15.0, z, 0.36, 0.14, D), void a, void b
    } else box(brick, f, 7.4, 15.0, 2.76, 3.08, 0, 0.18)
    // left of the field: long ledges, the niche's round pier, the slate hood of the bay
    if (D) {
      ribs(brick, f, 5.05, 7.5, 3.1, 8.3, 14, 0.12, 0.07); ribs(brick, f, 5.1, 7.35, 0.35, 2.7, 7, 0.1, 0.08); ribs(brick, f, 1.1, 2.9, 7.4, 8.6, 4, 0.1, 0.06)
      hood(brick, f, 1.0, 4.95, 6.42, 0.3, 0.1, D); cluster(brick, f, 3.9, 8.0, 1.1, 0.9, 0.12, 1)
      const p = at(f, 1.75, 0, -0.42); lathe(brick, p[0], p[1], [[0.36, 2.75], [0.36, 3.3], [0.46, 3.32], [0.46, 3.45], [0.36, 3.47], [0.36, 5.3], [0.48, 5.32], [0.48, 5.5], [0.36, 5.52], [0.36, 5.9]], 10, 0, false)
      ribs(brick, f, 15.0, 15.4, 0.35, 3.4, 9, 0.1, 0.05)
    } else { for (const z of [3.5, 4.7, 5.9, 7.1]) box(brick, f, 5.05, 7.5, z, z + 0.4, 0, 0.16); for (const z of [0.6, 1.6]) box(brick, f, 5.1, 7.4, z, z + 0.4, 0, 0.14); const p = at(f, 2.1, 0, -0.3); lathe(brick, p[0], p[1], [[0.45, 2.9], [0.45, 6.3]], 6, 0, false) }
    box(green, f, 1.55, 5.0, 2.5, 2.72, 0, 0.55)
    // ragged bricks round the gilded relief, its lintel and hood
    if (D) { for (let i = 0; i < 12; i++) box(brick, f, 15.12 + (i % 3) * 0.09, 15.68, 4.1 + i * 0.29, 4.26 + i * 0.29, 0, 0.13 + (i % 2) * 0.05); ribs(brick, f, 14.75, L - 0.1, 7.5, 10.5, 9, 0.1, 0.09) } else box(brick, f, 14.9, L, 8.2, 8.7, 0, 0.16)
    hood(brick, f, 15.2, 16.7, 3.66, 0.3, 0.16, D); hood(brick, f, 16.7, L - 0.05, 3.66, 0.3, 0.16, false)
    box(brick, f, g0 - 0.1, L - 0.05, z1 + 0.02, z1 + 0.24, 0, 0.3)
    lichtbringer(gold, f, g0, g1, z0, z1, D)
    // the rounded corner of the passage with its tablet and the lit street sign
    chain(brick, turn(0, 90, RC, D ? 8 : 3), 0, zl); deck(green, [...turn(0, 90, RC, D ? 8 : 3), pt(f, pass0)], zl, true)
    curved(stone, 14, 62, RC, RC + 0.1, 1.4, 3.05, D ? 5 : 2)
    curved(dark, 5, 76, RC, RC + 0.3, 3.12, 3.48, D ? 7 : 3)
    if (D) {
      curved(win, 14, 67, RC + 0.29, RC + 0.37, 3.2, 3.4, 6)
      for (let i = 0; i < 7; i++) curved(dark, 18, 56 - (i % 3) * 5, RC + 0.05, RC + 0.17, 1.58 + i * 0.19, 1.63 + i * 0.19, 3)
      for (let i = 0; i < 4; i++) curved(brick, 1, 88 - (i % 2) * 7, RC - 0.02, RC + 0.08, 0.42 + i * 0.24, 0.55 + i * 0.24, 7)
    }
  }

  // ================================================================ BRIDGE over the street
  const J0 = pt(F, pass0), J1 = pt(F, L)
  const R0: XY = [38.95, 36.17], R1: XY = [37.83, 37.93] // its street-side corners
  {
    const zl = 3.62, zc = 3.5, r = wall(R1, R0)
    // passage: south jamb down to the ground, ceiling
    { const g = wall(J0, R0); chain(brick, [pt(g, RC), R0], 0, zl) } deck(green, [J0, R0, R1, J1], zl, true); void zc
    // street side: two round-headed lights over a lintel
    const cuts: Cut[] = []
    for (const u of [r.l / 2 - 0.42, r.l / 2 + 0.42]) if (D) { const p = round(u, 0.3, 5.2, 7.0, 6); cuts.push({ p, d: -0.2, m: win }); strip(dark, r, [u, 5.2], [u, 6.98], 0.06, -0.13); strip(dark, r, [u - 0.3, 6.0], [u + 0.3, 6.0], 0.06, -0.13) } else plane(win, r, round(u, 0.3, 5.2, 7.0, 3), 0.07)
    face(brick, r, [[0, zl], [r.l, zl], [r.l, 9.4], [0, 9.4]], cuts)
    hood(brick, r, 0.05, r.l - 0.05, 3.7, 0.35, 0.12, D)
    if (D) { ribs(brick, r, 0.1, r.l - 0.1, 7.5, 9.0, 5, 0.09, 0.08); box(dark, r, 0.2, r.l - 0.2, 4.9, 5.05, 0, 0.3) }
    // the end wall over the neighbour, and the roof
    chain(brick, [J1, R1], zl, 9.4); deck(dark, [J1, R1, R0, J0], 9.4); box(brick, r, 0, r.l, 9.4, 9.55, -0.3, 0.05); chain(brick, [R0, J0], ZR, 9.4); chain(brick, [A1, R0], ZR, 9.4)
  }

  // ================================================================ STREET SIDE: the museum's entrance and the green gable field
  const fA = wall([38.95, 36.17], A1), a = wall(A1, B1), b = wall(B1, C1)
  void fA
  {
    chain(brick, [R0, A1], 0, 9.4)
    // A: a wide porch under a brick lintel and a leaded apron
    const cuts: Cut[] = [], zt = 9.4, e0 = 1.6, e1 = 9.4
    cuts.push({ p: rect(e0, e1, 0, 3.5), d: -1.5, side: brick, m: brick, in: [{ p: rect(e0 + 1.2, e0 + 4.6, 0, 3.1), d: -1.75, m: win, side: dark }] })
    face(brick, a, [[0, 0], [a.l, 0], [a.l, zt], [0, zt]], cuts)
    if (D) for (const u of [e0 + 1.2, e0 + 2.3, e0 + 3.45, e0 + 4.5]) box(dark, a, u, u + 0.1, 0, 3.1, -1.75, -1.6, 'bt')
    plane(blue, a, rect(6.9, 8.0, 0.9, 2.6), -1.38); rim(stone, a, rect(6.9, 8.0, 0.9, 2.6), -1.5, -1.38)
    // lintel and apron
    const o0 = 0.9, o1 = 10.3, lip = 0.75
    box(brick, a, o0, o1, 3.5, 4.25, 0, lip); if (D) for (let u = o0 + 0.2, i = 0; u < o1 - 0.4; u += 0.42, i++) if (i % 3) box(brick, a, u, u + 0.2, 3.62 + (i % 2) * 0.12, 4.12, lip, lip + 0.09)
    box(dark, a, o0 - 0.06, o1 + 0.06, 3.38, 3.5, 0, lip + 0.08); box(dark, a, o0 - 0.06, o1 + 0.06, 4.25, 4.36, 0, lip + 0.12)
    const t0 = at(a, o0, 4.36, lip + 0.12), t1 = at(a, o1, 4.36, lip + 0.12), t2 = at(a, o1 - 0.5, 5.7, 0.02), t3 = at(a, o0 + 0.5, 5.7, 0.02)
    facing(dark, [t0, t1, t2, t3], [t0[0] + a.nx * 50, t0[1] + a.ny * 50, 60]); facing(dark, [t1, at(a, o1, 4.36, 0), t2], at(a, 60, 4, 0)); facing(dark, [at(a, o0, 4.36, 0), t0, t3], at(a, -60, 4, 0))
    if (D) for (let i = 1; i < 16; i++) { const t = i / 16, p = at(a, o0 + (o1 - o0) * t, 4.36, lip + 0.12), q = at(a, o0 + 0.5 + (o1 - o0 - 1) * t, 5.7, 0.02), s = 0.03; facing(dark, [at(a, o0 + (o1 - o0) * t - s, 4.45, lip + 0.12), at(a, o0 + (o1 - o0) * t + s, 4.45, lip + 0.12), at(a, o0 + 0.5 + (o1 - o0 - 1) * t + s, 5.78, 0.05), at(a, o0 + 0.5 + (o1 - o0 - 1) * t - s, 5.78, 0.05)], [p[0] + a.nx * 50, q[1] + a.ny * 50, 80]) }
    // above: green render with ragged brick, a field of curved ledges, the spiked lantern
    if (D) {
      plane(green, a, [[0.4, 6.0], [2.6, 6.0], [2.8, 6.5], [2.5, 6.9], [2.9, 7.4], [2.4, 7.9], [2.7, 8.4], [2.2, 9.0], [0.4, 9.0]], 0.07)
      ribs(brick, a, 3.4, 7.6, 6.0, 9.1, 13, 0.14, 0.12); plane(green, a, [[8.2, 6.0], [a.l - 0.05, 6.0], [a.l - 0.05, 8.7], [10.2, 8.9], [9.8, 8.4], [9.2, 8.6], [8.9, 7.9], [8.4, 7.6], [8.6, 6.9]], 0.07); cluster(brick, a, 9.6, 7.9, 1.6, 1.5, 0.2, 2)
    } else { plane(green, a, [[0.4, 6.0], [2.7, 6.0], [2.3, 9.0], [0.4, 9.0]], 0.07); for (const z of [6.4, 7.4, 8.4]) box(brick, a, 3.4, 7.6, z, z + 0.4, 0, 0.18); plane(green, a, [[8.3, 6.0], [a.l - 0.05, 6.0], [a.l - 0.05, 8.7], [9.2, 8.6]], 0.07) }
    const ln = at(a, 8.0, 0, 0.75); lathe(win, ln[0], ln[1], [[0.3, 7.5], [0.38, 7.6], [0.38, 8.6]], D ? 8 : 5, 0, false); lathe(dark, ln[0], ln[1], [[0, 7.1], [0.2, 7.45], [0.3, 7.5]], D ? 8 : 5, 0, false); lathe(dark, ln[0], ln[1], [[0.62, 8.6], [0.55, 8.78], [0, 9.05]], D ? 8 : 5); box(dark, a, 7.94, 8.06, 8.62, 8.74, 0, 0.5)
    if (D) for (let i = 0; i < 8; i++) { const t = (i / 8) * 2 * Math.PI; post(dark, ln[0] + 0.42 * Math.cos(t), ln[1] + 0.42 * Math.sin(t), 0.03, 0.05, 7.35, 8.62, t) }
    // B: green field, the oriel at the corner, ground-floor windows
    const cb: Cut[] = [...casement(K, b, 1.1, 2.0, 1.35, 2.5, 1, [0.5]), ...casement(K, b, 4.3, 6.0, 1.35, 2.5, 2, [])]
    face(brick, b, [[0, 0], [b.l, 0], [b.l, zt], [0, zt]], cb)
    plane(green, b, D ? [[0.05, 4.4], [4.5, 4.4], [4.5, 8.4], [4.1, 8.6], [3.4, 8.5], [2.9, 8.9], [1.6, 8.8], [1.2, 9.0], [0.05, 8.8]] : [[0.05, 4.4], [4.5, 4.4], [4.5, 8.6], [0.05, 8.9]], 0.07)
    if (D) { ribs(brick, b, 6.75, b.l - 0.05, 4.8, 9.1, 13, 0.1, 0.05); hood(brick, b, 0.1, 4.6, 4.05, 0.28, 0.12, D); cluster(brick, b, 6.0, 4.55, 1.5, 0.8, 0.14, 1) }
    const o = 4.9, w = 1.75, or = off(b, 0.75)
    for (const [m, z0, z1] of [[brick, 4.9, 5.75], [win, 5.75, 7.75]] as [Part, number, number][]) { plane(m, or, rect(o + 0.35, o + w - 0.35, z0, z1), 0); for (const [p, q] of [[at(b, o, 0, 0), at(or, o + 0.35, 0, 0)], [at(or, o + w - 0.35, 0, 0), at(b, o + w, 0, 0)]]) chain(m, [[p[0], p[1]], [q[0], q[1]]], z0, z1) }
    const tr = [pt(b, o), pt(or, o + 0.35), pt(or, o + w - 0.35), pt(b, o + w)]
    deck(brick, tr, 4.9, true); { const c0 = inset(tr, -0.1); c0[0] = pt(b, o - 0.12); c0[3] = pt(b, o + w + 0.12); chain(dark, c0, 7.75, 7.88); deck(dark, c0, 7.75, true); const tp = at(b, o + w / 2, 8.35, 0.02); for (let i = 0; i < 3; i++) facing(dark, [[...c0[i], 7.88], [...c0[i + 1], 7.88], tp], [tp[0] + b.nx * 40, tp[1] + b.ny * 40, 60]) }
    for (const s of [o + 0.35, o + w - 0.35]) { const p = pt(or, s); post(dark, p[0], p[1], 0.05, 0.05, 5.75, 7.75, Math.atan2(b.ny, b.nx), '') }
    if (D) { bar(dark, or, [o + w / 2, 5.75], [o + w / 2, 7.75], 0.07, 0, 0.04); bar(dark, or, [o + 0.35, 7.1], [o + w - 0.35, 7.1], 0.07, 0, 0.05); bar(dark, or, [o + 0.35, 5.8], [o + w - 0.35, 5.8], 0.1, 0, 0.06) }
  }

  // ================================================================ TERRACE between the street and the court
  const bulge = arc([22.35, 21.05], 1.3, 135, 215, D ? 8 : 4), b0 = bulge[0], b1 = bulge[bulge.length - 1]
  const curve: XY[] = [b1, [19.9, 18.62], [18.7, 17.6], [17.9, 17.0], [17.2, 16.62], [16.5, 16.35], [15.7, 16.2], [14.95, 16.15]]
  const court0: XY = [17.9, 12.0], court1: XY = [23.3, 15.72]
  const wave: XY[] = D ? [court1, [24.1, 16.18], [24.7, 16.25], [25.2, 16.05], [25.7, 15.6], [26.2, 15.1], [26.8, 14.72], [27.4, 14.5], [27.85, 14.25], [28.2, 13.55]] : [court1, [24.3, 16.2], [25.2, 16.0], [26.2, 15.05], [27.4, 14.45], [28.2, 13.55]]
  const round3: XY[] = D ? [C1, [25.1, 17.7], [25.55, 17.3], [26.1, 17.08], [26.7, 17.05], [27.4, 17.2], [28.4, 17.5], [29.7, 18.1]] : [C1, [25.2, 17.6], [26.1, 17.05], [27.2, 17.1], [29.7, 18.1]] // the museum's rounded corner towards the court
  const eT: XY = [EC[0] + ER * 0.77, EC[1] + ER * 0.638], eS: XY = [EC[0] - ER * 0.668, EC[1] + ER * 0.744]
  const pj = (t: number, s: number): XY => [19.4 + 0.783 * 1.2 * s + 0.622 * t, 18.3 + 0.622 * 1.2 * s - 0.783 * t] // the passage to the court
  {
    // the deck
    const dk: XY[] = [C1, ...bulge, ...curve.slice(1), eS, EC, eT, court0, ...wave, [29.2, 14.25], [29.6, 16.3], ...round3.slice(1).reverse()]
    deck(dark, dk, ZD)
    // where the passage crosses the curve
    const s0 = pj(-0.28, 1), s1 = pj(0.2, -1), c0: XY = [23.094, 15.578], c1: XY = [21.113, 14.213], zp = 3.5
    // street side: drum, windows between brick piers, the passage, the corner block
    chain(brick, [C1, b0], 0, ZD); for (let i = 0; i + 1 < bulge.length; i++) { const g = wall(bulge[i], bulge[i + 1]), m = i >= (D ? 2 : 1) && i < bulge.length - (D ? 3 : 2); if (m) { chain(brick, [bulge[i], bulge[i + 1]], 0, 1.35); chain(brick, [bulge[i], bulge[i + 1]], 2.6, ZD); chain(win, [bulge[i], bulge[i + 1]], 1.35, 2.6) } else chain(brick, [bulge[i], bulge[i + 1]], 0, ZD); void g }
    if (D) { const dr = arc([22.35, 21.05], 1.36, 135, 215, 8); chain(dark, dr, 2.52, 2.66); chain(dark, dr, 1.29, 1.42); for (let i = 0; i < 8; i++) if (i % 2 === 0) { const g = wall(dr[i], dr[i + 1]); box(brick, g, 0, 0.1, 2.75, 3.1, 0, 0.06) } }
    const w0 = wall(b1, s0), cw = w0.l > 1.2 ? casement(K, w0, 0.3, w0.l - 0.35, 0.95, 3.75, 1, [0.62]) : []
    face(brick, w0, rect(0, w0.l, 0, ZD - 0.35), cw)
    const lin = wall(s0, s1); face(brick, lin, rect(0, lin.l, zp, ZD - 0.35)); hood(brick, lin, 0.02, lin.l - 0.02, zp + 0.02, 0.4, 0.08, D)
    chain(brick, [s0, c0], 0, zp); chain(brick, [c1, s1], 0, zp); deck(green, [s0, s1, c1, c0], zp, true)
    const w1 = wall(s1, curve[3]), w2 = wall(curve[3], curve[5]), w3 = wall(curve[5], curve[7])
    face(brick, w1, rect(0, w1.l, 0, ZD - 0.35), w1.l > 0.8 ? casement(K, w1, 0.25, w1.l - 0.05, 0.6, 3.75, 1, [0.62]) : [])
    face(brick, w2, rect(0, w2.l, 0, ZD - 0.35), casement(K, w2, 0.25, w2.l - 0.15, 0.6, 3.75, 1, [0.62]))
    face(brick, w3, rect(0, w3.l, 0, ZD - 0.35))
    if (D) { for (const [g, u] of [[w1, 0.0], [w2, -0.1]] as [Wall, number][]) ribs(brick, g, u, u + 0.34, 0.4, 3.9, 9, 0.12); ribs(brick, w3, w3.l - 0.5, w3.l - 0.02, 0.4, 4.0, 9, 0.08); cluster(brick, w3, 0.8, 3.0, 0.7, 0.5, 0.08) }
    // green soffit band, brick kerb, railing with coils
    const edge: XY[] = [...bulge, ...curve.slice(1)]
    deck(green, [...edge, ...inset(edge, 0.3).reverse()], ZD - 0.35, true)
    kerb(green, edge, 0.3, ZD - 0.35, ZD - 0.35, ZD + 0.07, false, false, D ? 0.16 : 0.2); { const o = inset(edge, D ? -0.16 : -0.2), q = inset(edge, 0.3), k = edge.length - 1; chain(green, [o[k], q[k]], ZD - 0.35, ZD + 0.07) } kerb(brick, edge, 0.35, ZD + 0.07, ZD + 0.07, ZD + 0.28, false, true, 0.08); kerb(dark, edge, 0.38, ZD + 0.28, ZD + 0.28, ZD + 0.36, false, true, 0.12)
    railing(dark, D ? inset(edge, 0.1) : inset([bulge[0], b1, curve[2], curve[4], curve[7]], 0.12), ZD + 0.36, 0.95, D, 0.75)
    // the block under the egg tower with the bronze head
    const cb: XY[] = [curve[7], [14.95, 16.15], eS]
    void cb
    // court side: parapet running on into the wave, over shop windows and the passage
    const cw0 = wall(court0, c1), cw1 = wall(c0, court1)
    face(brick, cw0, rect(0, cw0.l, 0, ZD), casement(K, cw0, 0.5, cw0.l - 0.4, 0.95, 2.9, 2, []))
    face(brick, cw1, rect(0, cw1.l, 0, ZD)); { const g = wall(c1, c0); face(brick, g, rect(0, g.l, zp, ZD)) }
    const par: XY[] = [court0, ...wave]
    kerb(brick, par, 0.3, ZD, ZD, 5.55, false, false); kerb(dark, par, 0.34, 5.55, 5.55, 5.63, false, true, 0.05)
    deck(green, [...wave, ...inset(wave, 0.3).reverse()], 3.75, true); kerb(green, wave, 0.3, 3.75, 3.75, 4.0, false, true, 0.05); chain(brick, wave, 4.0, ZD)
    deck(green, [...wave, [29.7, 14.6], [30, 15.4], [29.6, 16.3], [28.1, 17.5], [26.7, 17.1], [25.7, 17.4]], 3.9, true)
    chain(brick, [court1, [25.7, 17.4], [26.7, 17.1], [28.1, 17.5], [29.6, 16.3], [30, 15.4], [29.7, 14.6]], 0, 3.9)
    { const g = wall([26.7, 17.1], [28.1, 17.5]); plane(dark, g, rect(0.2, 1.25, 0, 2.4), 0.07) }
    if (D) for (let i = 1; i + 1 < wave.length; i += 2) cluster(brick, wall(wave[i], wave[i + 1]), 0.3, 4.95, 0.5, 0.5, 0.07, i)
  }

  // ================================================================ MUSEUM: court corner, south-east side, roofs
  const SE: XY[] = [S5, [41.45, 17.55], [41.45, 18.35], pt(F, 0.9)], NW: XY[] = [J0, R0, A1, B1, ...round3]
  {
    const d = wall(C1, round3[1]) // onto the terrace, with its door
    const cuts = casement(K, d, 1.9, 4.4, ZD + 0.02, 7.0, 3, [0.35, 0.7])
    face(brick, d, rect(0, d.l, ZD, ZN), cuts)
    if (D) { hood(brick, d, 1.7, 4.6, 7.05, 0.3, 0.1, D); ribs(brick, d, 0.03, 0.75, 4.9, 9.0, 13, 0.1, 0.05); cluster(brick, d, 3.6, 8.4, 0.9, 0.7, 0.12); cluster(brick, d, 1.6, 8.7, 0.7, 0.4, 0.1, 2) }
    { const p = at(d, 1.25, 0, 0.12); lathe(dark, p[0], p[1], [[0.24, 7.6], [0.24, 8.9]], D ? 8 : 5) }
    chain(brick, round3.slice(1), ZD, ZN)
    if (D) for (let i = 1; i + 1 < round3.length; i++) { const g = wall(round3[i], round3[i + 1]); for (let k = 0; k < 9; k++) box(brick, g, 0, g.l, 6.5 + k * 0.3, 6.62 + k * 0.3, 0, 0.08) } else for (let i = 1; i + 1 < round3.length; i++) { const g = wall(round3[i], round3[i + 1]); for (const z of [6.8, 7.8, 8.6]) box(brick, g, 0, g.l, z, z + 0.3, 0, 0.14) }
    chain(brick, SE, 0, 9.0)
    { const g = wall(SE[2], SE[3]); for (const u of [2, 5, 8]) plane(win, g, rect(u - 0.6, u + 0.6, 5.2, 7.0), 0.07) } // invented: no photo of this side
    // flat roof with two long glazed ridges
    const roof: XY[] = [...NW, [31.4, 16.3], [33.9, 16.2], ...SE]
    deck(dark, roof, ZR)
    kerb(brick, [R0, A1, B1, C1, ...round3.slice(1)], 0.35, ZN - 0.4, ZR, ZN, false, true); cap([R0, A1, B1, C1, ...round3.slice(1)], ZN)
    kerb(brick, SE, 0.3, 9.0, ZR, 9.2)
    const ridge = (p: XY, q: XY, w: number, z: number, h: number) => { // a hipped rooflight house
      const g = wall(p, q), k = (u: number, d: number, zz: number): V3 => at(g, u, zz, d), e = 1.6
      const c = [k(0, w, z), k(g.l, w, z), k(g.l, -w, z), k(0, -w, z)], r0 = k(e, 0, z + h), r1 = k(g.l - e, 0, z + h), far: V3 = [r0[0], r0[1], 999]
      facing(dark, [c[0], c[1], r1, r0], far); facing(dark, [c[2], c[3], r0, r1], far); facing(dark, [c[1], c[2], r1], far); facing(dark, [c[3], c[0], r0], far)
      const s = Math.hypot(w, h), nx = h / s, nz = w / s, o = 0.09
      for (const sd of [1, -1]) { // the long glass on each slope
        const l = (u: number, t: number): V3 => k(u, sd * (w * (1 - t) + nx * o), z + h * t + nz * o), s0 = (u: number): V3 => k(u, sd * w * 0.15, z + h * 0.85), a = e + 0.5, n = D ? 8 : 1, p = (g.l - 2 * a) / n
        for (let i = 0; i < n; i++) { const u0 = a + p * i + (D ? 0.06 : 0), u1 = a + p * (i + 1) - (D ? 0.06 : 0); facing(win, [l(u0, 0.22), l(u1, 0.22), l(u1, 0.85), l(u0, 0.85)], far); facing(dark, [l(u0, 0.85), l(u1, 0.85), s0(u1), s0(u0)], k(g.l / 2, -sd * 50, z + 60)); for (const [v, t] of [[u0, -90], [u1, 90]]) facing(dark, [l(v, 0.22), l(v, 0.85), s0(v), k(v, sd * w * 0.78, z + h * 0.22)], k(t, 0, z)) }
      }
    }
    ridge([28.9, 22.6], [43.2, 33.2], 2.7, ZR, 2.9); ridge([35.7, 18.4], [47.3, 26.9], 2.4, ZR, 2.9)
    if (D) { post(brick, 31.2, 23.2, 1.0, 1.1, ZR, 10.1, 0.6); for (const u of [30.6, 31.1, 31.6]) post(dark, u, 23.2 + (u - 31) * 0.6, 0.12, 0.8, 10.1, 10.3, 0.6) }
  }

  // ================================================================ STAIR DRUM with its copper dome
  {
    const n = D ? 28 : 12, zt = 18.3, [x, y] = TC
    const prof: XY[] = [[TR, 7.9]]
    if (D) for (const [z0, z1, k] of [[15.9, 18.0, 8]] as [number, number, number][]) for (let i = 0; i < k; i++) { const z = z0 + ((z1 - z0) * i) / k; prof.push([TR, z], [TR + 0.1, z], [TR + 0.1, z + 0.13], [TR, z + 0.13]) } else prof.push([TR, 16.2], [TR + 0.16, 16.3], [TR + 0.16, 16.8], [TR, 16.9], [TR, 17.3], [TR + 0.16, 17.4])
    prof.push([TR, 18.1], [TR, zt])
    lathe(brick, x, y, prof, n, 0, false); deck(brick, arc(TC, TR, 0, 360, n).slice(0, -1), 7.9, true)
    lathe(dark, x, y, [[TR, zt], [TR + 0.18, zt], [TR + 0.18, zt + 0.16], [TR - 0.1, zt + 0.18]], n, 0, false)
    const dome: XY[] = []; const k = D ? 7 : 4; for (let i = 0; i <= k; i++) { const t = (i / k) * Math.PI * 0.5; dome.push([Math.max(0, 2.38 * Math.cos(t)), 18.46 + 1.9 * Math.sin(t)]) } dome[k][0] = 0
    lathe(green, x, y, dome, n, 0, false)
    // glazed bay onto the gallery below it
    const bay = arc(TC, TR - 0.12, 133, 232, D ? 9 : 4); chain(win, bay, ZD, 7.9); if (D) { const o = arc(TC, TR - 0.05, 133, 232, 9); for (const z of [ZD, 6.65, 7.78]) kerb(dark, [...o].reverse().reverse(), 0.1, z, z, z + 0.12); for (let i = 0; i < 10; i += 3) post(dark, o[i][0], o[i][1], 0.07, 0.07, ZD, 7.85, Math.atan2(o[i][1] - y, o[i][0] - x), ''); for (const z of [5.2, 5.75, 6.25]) chain(dark, o, z, z + 0.05) } else for (const p of [bay[1], bay[3]]) post(dark, p[0], p[1], 0.08, 0.08, ZD, 7.9, 0, '')
    // four brick piers with slate caps round the dome, copper boxes on it
    for (const d of [20, 110, 200, 290]) { const t = (d * Math.PI) / 180, p: XY = [x + 2.55 * Math.cos(t), y + 2.55 * Math.sin(t)]; post(brick, p[0], p[1], 0.36, 0.4, 16.9, 19.0, t); post(dark, p[0], p[1], 0.52, 0.56, 19.0, 19.16, t); post(dark, p[0], p[1], 0.44, 0.48, 19.16, 19.26, t) }
    for (const [d, r, z] of [[65, 1.3, 20.0], [155, 1.3, 20.0], [245, 1.3, 20.0], [335, 1.3, 20.0]]) { const t = (d * Math.PI) / 180; post(green, x + r * Math.cos(t), y + r * Math.sin(t), 0.4, 0.42, 19.2, z + 0.35, t) }
    post(green, x, y, 0.55, 0.55, 20.0, 21.2, 0.5)
    // slits and sunk panels towards the court
    const cf = (deg: number, r = TR): Face => { const t = (deg * Math.PI) / 180; return { x: x + r * Math.cos(t), y: y + r * Math.sin(t), nx: Math.cos(t), ny: Math.sin(t) } }
    const slot = (deg: number, w: number, z0: number, z1: number, o: number) => { const g = cf(deg, TR * Math.cos(Math.asin(Math.min(0.9, w / TR))) + 0.02); void o; plate(dark, g, rect(-w, w, z0, z1), -0.1, 0.3); plane(win, g, rect(-w + 0.08, w - 0.08, z0 + 0.08, z1 - 0.08), 0.37) }
    slot(195, 0.4, 11.9, 14.6, 0); slot(163, 0.2, 9.4, 11.2, 0); slot(178, 0.42, 17.41, 17.95, 0); slot(60, 0.35, 12.4, 14.2, 0)
    if (D) {
      for (const s of [-1, 1]) ribs(brick, cf(195 + s * 13.5), -0.16, 0.16, 11.2, 15.6, 15, 0.16)
      ribs(brick, cf(178), -0.42, 0.42, 9.0, 14.9, 19, 0.14, 0.04); cluster(brick, cf(160, TR - 0.1), 0, 15.0, 0.9, 1.2, 0.28, 1); cluster(brick, cf(160, TR - 0.1), 0, 13.2, 0.8, 0.8, 0.28, 2); cluster(brick, cf(222, TR - 0.1), 0, 12.5, 0.8, 0.9, 0.26, 3)
      for (let i = 0; i < 14; i++) box(brick, cf(130 + i * 8), -0.13, 0.13, 7.95 - (i % 3 === 1 ? 0.12 : 0), 8.4, 0, 0.1)
    } else { box(brick, cf(178), -0.45, 0.45, 9.0, 14.8, -0.2, 0.2) }
  }

  // ================================================================ TALL WING along the court, up to the Roselius house
  const K1: XY = [20.9, 8.5], K0: XY = [29.7, 14.6]
  {
    const w = wall(K0, K1), cuts: Cut[] = [], l = w.l
    const LO: [number, number][] = [[0.15, 2.3], [3.05, 5.95], [6.85, 9.6]], UP: [number, number][] = [[0.5, 2.1], [3.6, 5.8], [6.95, 9.15]]
    if (!D) for (const [u0, u1] of LO) { plane(win, w, rect(u0, u1, 5.1, 7.95), 0.07); plane(dark, w, rect((u0 + u1) / 2 - 0.07, (u0 + u1) / 2 + 0.07, 5.1, 7.95), 0.14) }
    else for (const [u0, u1] of LO) cuts.push(...casement(K, w, u0, u1, 5.1, 7.95, 3, [0.19, 0.38, 0.57, 0.77], 0.22, 0.09))
    for (const [u0, u1] of UP) { cuts.push(...casement(K, w, u0, u1, 8.55, 10.85, D ? 3 : 1, [0.27, 0.54, 0.78], 0.22, 0.08)); if (D) { railing(dark, [pt(w, u0 - 0.1, 0.18), pt(w, u1 + 0.1, 0.18)], 8.5, 0.8, true, 0.7) } }
    // ground floor: doors, a niche with a brick group
    for (const [u0, u1] of [[1.6, 3.0], [4.4, 5.6], [8.4, 9.6]]) cuts.push(...casement(K, w, u0, u1, 0.85, 3.0, D ? 2 : 1, [0.65]))
    // the brick picture over the windows, sunk and raised
    const z = 11.75
    if (D) {
      cuts.push({ p: rect(2.9, 3.35, z + 0.5, z + 2.4), d: -0.14 }, { p: rect(6.6, 7.25, z + 0.35, z + 1.5), d: -0.16 }, { p: [[7.7, z + 0.4], [8.35, z + 0.4], [8.35, z + 2.6], [7.7, z + 2.6]], d: -0.16 }, { p: rect(9.0, 9.7, z + 0.3, z + 2.0), d: -0.16 })
      cuts.push({ p: disc(5.35, z + 2.55, 0.27, 12), d: -0.14 })
    }
    face(brick, w, rect(0, l, 0, ZS), cuts)
    box(brick, w, 0.05, l - 0.05, 8.12, 8.34, 0, 0.12)
    if (D) {
      { const p = disc(5.35, z + 2.55, 0.38, 10); for (let i = 0; i < 10; i++) bar(brick, w, p[i], p[(i + 1) % 10], 0.18, 0, 0.24, true) }
      { const p: XY[] = [[4.3, z + 2.2], [4.55, z + 2.75], [5.0, z + 3.1], [5.95, z + 3.15], [5.95, z + 1.6]]; for (let i = 0; i < 4; i++) bar(brick, w, p[i], p[i + 1], 0.22, 0, 0.27, true) }
      bar(brick, w, [2.7, z + 2.35], [4.3, z + 2.2], 0.22, 0, 0.27, true); bar(brick, w, [2.75, z + 0.35], [2.75, z + 2.3], 0.24, 0, 0.27, true)
      ribs(brick, w, 3.6, 4.75, z + 0.35, z + 1.95, 6, 0.22); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) box(brick, w, 5.0 + i * 0.24, 5.12 + i * 0.24, z + 0.6 + j * 0.24, z + 0.72 + j * 0.24, 0, 0.28); ribs(brick, w, 4.95, 6.4, z + 0.05, z + 0.5, 3, 0.18)
      ribs(brick, w, 6.1, 7.4, z + 1.7, z + 3.2, 6, 0.2, 0.05); for (const u of [7.5, 8.45, 8.85]) box(brick, w, u, u + 0.16, z + 0.3, z + 2.8, 0, 0.28)
      plate(brick, w, rect(9.85, 10.55, z + 1.1, z + 2.2), 0, 0.24); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) box(brick, w, 9.93 + i * 0.16, 10.0 + i * 0.16, z + 1.18 + j * 0.2, z + 1.27 + j * 0.2, 0.24, 0.36)
      cluster(brick, w, 1.35, z + 2.5, 1.5, 1.1, 0.24, 1); bar(brick, w, [0.8, z + 1.5], [1.9, z + 0.9], 0.18, 0, 0.27, true); bar(brick, w, [1.9, z + 0.9], [2.2, z + 0.15], 0.18, 0, 0.27, true); ribs(brick, w, 0.25, 0.75, z + 0.2, z + 2.2, 7, 0.2); ribs(brick, w, 2.4, 3.9, z + 2.75, z + 3.3, 3, 0.2, 0.1)
      hood(brick, w, 0.1, l - 0.1, 11.0, 0.3, 0.1, D)
      for (const u of [2.67, 6.4]) { ribs(brick, w, u - 0.28, u + 0.28, 5.2, 7.9, 8, 0.12, 0.03); plate(brick, w, round(u, 0.55, 8.4, 9.2, 5), 0, 0.14); ribs(brick, w, u - 0.3, u + 0.3, 9.4, 10.8, 5, 0.11, 0.03) }
    } else {
      plate(brick, w, [[2.7, z + 0.3], [3.0, z + 0.3], [3.0, z + 2.2], [4.5, z + 2.2], [4.9, z + 2.9], [6.0, z + 2.9], [6.0, z + 1.6], [6.3, z + 1.6], [6.3, z + 3.2], [4.7, z + 3.2], [4.2, z + 2.5], [2.7, z + 2.5]], 0, 0.2); plate(brick, w, disc(5.45, z + 2.3, 0.4, 8), 0, 0.2)
      for (const q of [0.5, 1.2]) box(brick, w, 3.6, 5.6, z + q, z + q + 0.35, 0, 0.18); for (const u of [7.4, 8.4, 9.4]) box(brick, w, u, u + 0.35, z + 0.3, z + 2.8, 0, 0.2)
    }
    // the rest of the block
    const S0: XY = [16.68, 5.54], S1: XY = [20.04, 1.42], S2: XY = [23.8, 4.9], S3: XY = [31.9, 9.55], S4: XY = [31.6, 11.12]
    chain(brick, [K1, S0], ZW - 0.4, ZS); chain(brick, [S0, S1], 0, ZS); chain(brick, [S1, S2, S3, S4, S5], 0, ZS); chain(brick, [S5, [33.8, 16.4], [31.4, 16.3], K0], 8.5, ZS)
    const g = wall(S3, S4); void g
    { const e = wall(S2, S3); for (const u of [2, 5, 8]) plane(win, e, rect(u - 0.55, u + 0.55, 5.4, 7.4), 0.07) } // invented
    const top: XY[] = [K1, S0, S1, S2, S3, S4, S5, [33.8, 16.4], [31.4, 16.3], K0]
    kerb(brick, top, 0.35, ZS - 0.02, ZS - 0.4, ZS, true); kerb(dark, top, 0.4, ZS, ZS, ZS + 0.12, true, false, 0.07); deck(dark, inset(top, 0.3, true), ZS - 0.4)
    // rooflights seen in the aerial
    const rl = (c: XY, hx: number, hy: number, z0: number, ang: number) => { post(dark, c[0], c[1], hx, hy, z0, z0 + 0.5, ang); post(win, c[0], c[1], hx - 0.15, hy - 0.15, z0 + 0.5, z0 + 0.62, ang, 't') }
    const an = Math.atan2(6.1, 8.8); rl([26.9, 10.3], 3.0, 0.7, ZS - 0.4, an); rl([20.2, 4.9], 0.95, 0.95, ZS - 0.4, an)

    // ================================================================ WING beside the Roselius house and the egg tower
    const N0: XY = [10.38, 12.04], ds = wall(K1, eT), st = wall(eS, N0)
    const cd: Cut[] = []
    if (D) { cd.push({ p: rect(0.35, 1.35, 4.9 + 0.4, 7.2 - 0.3), d: -0.2, m: dark }, { p: rect(0.4, 1.4, 7.75, 9.55), d: -0.2, m: dark }) } else { plane(dark, ds, rect(0.35, 1.35, 5.3, 6.9), 0.07); plane(dark, ds, rect(0.4, 1.4, 7.75, 9.5), 0.07) }
    { const e = wall(K1, court0); cd.push(...casement(K, ds, 1.2, e.l - 0.6, 0.85, 3.0, 2, [0.7])) }
    face(brick, ds, [[0, 0], [ds.l, 0], [ds.l, ZW], [0, ZW]], cd)
    // iron balcony in the corner
    box(dark, ds, 0.05, 2.3, 7.5, 7.68, 0, 0.95); plane(dark, ds, rect(0.05, 2.3, 7.5, 7.51), 0.95); railing(dark, [pt(ds, 0.1, 0.9), pt(ds, 1.8, 0.9), pt(ds, 2.25, 0.5), pt(ds, 2.25, 0.02)], 7.68, 0.95, D, 0.7)
    // the coat of arms of 1571
    const cu = ds.l - 1.95
    plate(stone, ds, rect(cu - 1.35, cu + 1.35, 7.65, 9.05), 0, 0.12)
    if (D) { plate(brick, ds, [[cu, 7.95], [cu + 0.3, 8.2], [cu + 0.3, 8.75], [cu - 0.3, 8.75], [cu - 0.3, 8.2]], 0.12, 0.26); bar(stone, ds, [cu - 0.12, 8.3], [cu + 0.12, 8.65], 0.09, 0.26, 0.33, true); for (const s of [-1, 1]) { plate(stone, ds, (s > 0 ? [[0.4, 7.9], [0.95, 7.9], [1.0, 8.3], [0.8, 8.5], [0.72, 8.85], [0.45, 8.85], [0.36, 8.4]] : [[-0.95, 7.9], [-0.4, 7.9], [-0.36, 8.4], [-0.45, 8.85], [-0.72, 8.85], [-0.8, 8.5], [-1.0, 8.3]]).map(([u, v]: number[]): XY => [cu + u, v]), 0.12, 0.28); plate(gold, ds, disc(cu + s * 0.6, 8.68, 0.17, 8), 0.28, 0.35) } plane(green, ds, rect(cu - 0.75, cu + 0.75, 7.78, 7.9), 0.19); box(brick, ds, cu - 0.28, cu + 0.28, 9.0, 10.05, 0, 0.32) } else plate(brick, ds, disc(cu, 8.38, 0.4, 6), 0.12, 0.22)
    if (D) { box(brick, ds, cu - 1.35, cu + 1.3, 9.05, 9.3, 0, 0.2); cluster(brick, ds, 3.4, 7.6, 0.8, 1.6, 0.16, 1); ribs(brick, ds, 1.9, 2.5, 4.9, 7.2, 8, 0.12, 0.05); ribs(brick, ds, cu - 1.5, cu - 1.25, 5.2, 7.4, 8, 0.1); cluster(brick, ds, cu, 7.2, 1.0, 0.6, 0.12, 2) }
    // two bronzes on plinths on the terrace
    if (D) for (const u of [3.35, ds.l - 0.75]) { const p = pt(ds, u, 0.45); post(brick, p[0], p[1], 0.26, 0.26, ZD, 5.35, Math.atan2(ds.ny, ds.nx)); lathe(dark, p[0], p[1], [[0.16, 5.35], [0.14, 5.7], [0.19, 6.1], [0.12, 6.3], [0.2, 6.55], [0.07, 6.7], [0.11, 6.85], [0, 7.0]], 7) }
    // street wall
    const cs = [...casement(K, st, 0.9, 3.3, 5.1, 7.1, 2, [0.5]), ...casement(K, st, 0.8, 3.4, 0.8, 3.2, 2, [0.68])]
    const so: XY[] = [[0, 0], [st.l, 0], [st.l, 8.9], [3.4, 8.9], [3.4, 9.15], [2.4, 9.15], [2.4, 8.9], [1.2, 8.9], [1.2, 9.15], [0, 9.15]]
    face(brick, st, so, cs); rim(brick, st, so, -0.35, 0, false, (p: XY, q: XY) => p[1] < 8 || q[1] < 8); plane(brick, st, [[0, 8.3], [st.l, 8.3], ...so.slice(2)], -0.35, [], true)
    if (D) { ribs(brick, st, 0.05, 0.6, 5.0, 8.6, 11, 0.1, 0.06); ribs(brick, st, 3.6, st.l - 0.1, 0.4, 8.4, 22, 0.1, 0.09); hood(brick, st, 0.7, 3.5, 7.2, 0.3, 0.1, D); hood(brick, st, 0.6, 3.6, 3.3, 0.3, 0.1, D); box(dark, st, 0.55, 3.65, 4.55, 4.7, 0, 0.16); const p = pt(st, 0.3, 0.5); lathe(dark, p[0], p[1], [[0.1, 3.2], [0.17, 3.3], [0.17, 3.6], [0.06, 3.8]], 6); box(dark, st, 0.27, 0.33, 3.85, 3.92, 0, 0.55) }
    // seam to the Roselius house, roof, rooflight
    chain(brick, [N0, S0], 0, ZW - 0.5); kerb(brick, [N0, S0], 0.3, ZW - 0.5, 8.3, ZW - 0.1, false, true)
    const rf: XY[] = [K1, eT, EC, eS, N0, S0]
    deck(dark, rf, (q: XY) => (q === N0 || q === eS ? 8.55 : ZW - 0.35)); rl([16.6, 9.9], 1.45, 1.15, ZW - 0.6, Math.atan2(-6.5, 5.3))
    kerb(brick, [K1, eT], 0.3, ZW, ZW - 0.5, ZW + 0.02); cap([K1, eT], ZW)
    // the corner block with the bronze head
    const ce = curve[7], blk: XY[] = [ce, eS, EC, eT, [15.95, 15.35]]
    chain(brick, [[15.95, 15.35], ce, eS], ZD, 5.55); chain(brick, [ce, eS], 0, ZD); chain(brick, [eT, [15.95, 15.35]], ZD, 5.55); deck(brick, blk, 5.55); kerb(dark, [[15.95, 15.35], ce, eS], 0.2, 5.55, 5.55, 5.67, false, true, 0.08)
    lathe(dark, 15.0, 15.55, [[0.2, 5.6], [0.1, 5.78], [0.17, 5.98], [0.15, 6.15], [0, 6.27]], D ? 8 : 5)
    // the egg tower
    const n = D ? 24 : 12, [x, y] = EC
    lathe(brick, x, y, [[ER, ZD], [ER, 11.1]], n, 0, false)
    lathe(dark, x, y, [[ER, 11.1], [ER + 0.1, 11.1], [ER + 0.1, 11.22], [ER - 0.02, 11.24]], n, 0, false)
    const eh = 3.0, k = D ? 9 : 5, egg: XY[] = Array.from({ length: k + 1 }, (_: unknown, i: number): XY => { const t = ((i / k) * Math.PI) / 2; return [i === k ? 0 : ER * Math.cos(t), 11.24 + eh * Math.sin(t)] })
    lathe(brick, x, y, egg, n, 0, false)
    const ef = (deg: number, r = ER): Face => { const t = (deg * Math.PI) / 180; return { x: x + r * Math.cos(t), y: y + r * Math.sin(t), nx: Math.cos(t), ny: Math.sin(t) } }
    for (const d of [48, 91, 134]) { // three long lanterns of ribbed cobalt glass
      const p = pt(ef(d), 0, 0.05), a = (d * Math.PI) / 180, w = 0.2
      if (D) {
        lathe(blue, p[0], p[1], [[w, 8.95], [w, 10.55]], 10, 0, false)
        for (const s of [-60, -20, 20, 60]) { const t = a + (s * Math.PI) / 180; post(dark, p[0] + w * Math.cos(t), p[1] + w * Math.sin(t), 0.025, 0.025, 8.95, 10.55, t) }
        for (const [z, h] of [[8.89, 0.07], [10.54, 0.07]]) lathe(dark, p[0], p[1], [[0, z], [w + 0.05, z], [w + 0.05, z + h], [0, z + h]], 10, 0, false)
      } else lathe(blue, p[0], p[1], [[0, 8.9], [0.24, 8.9], [0.24, 10.6], [0, 10.6]], 6, 0, false)
    }
    // glass-brick band
    const gb = arc(EC, ER + 0.05, 20, 95, D ? 6 : 3); chain(win, gb, 6.85, 7.45); { const g2 = arc(EC, ER + 0.1, 17, 98, D ? 6 : 3); chain(brick, g2, 7.45, 7.55); chain(brick, g2, 6.75, 6.85); if (D) for (let i = 0; i <= 6; i++) { const g = wall(gb[Math.min(i, 5)], gb[Math.min(i, 5) + 1]); const u = i === 6 ? g.l : 0; strip(brick, g, [u, 6.85], [u, 7.45], 0.05, 0.05) } }
    if (D) { for (const [d, z, s] of [[30, 8.6, 1], [68, 8.3, 2], [110, 8.4, 3], [128, 8.1, 1], [64, 10.75, 2], [100, 10.8, 3], [150, 7.2, 2], [118, 6.3, 0]]) cluster(brick, ef(d), 0, z, 0.55, 0.55, 0.1, s); for (let i = 0; i < 10; i++) box(brick, ef(18 + i * 9), -0.07, 0.07, 7.62, 7.9 + (i % 3 === 1 ? 0.12 : 0), 0, 0.07) }
  }
  return M
}
export const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, BRICK],
  [m.blue, finish('cobalt-glass', 0x34508f)],
  [m.dark, IRON],
  [m.green, finish('green-render-and-copper', 0x7f9f8d)],
  [m.gold, finish('gilding', 0xc6a24c, 0.5)],
  [m.win, PALETTE.window],
]
if (import.meta.main) write('bremen-modersohn-haus', [30.0, 19.0], 234.9, spec(build(false)), spec(build(true)))
