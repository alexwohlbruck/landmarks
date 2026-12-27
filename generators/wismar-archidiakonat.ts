/**
 * Archidiakonat, St.-Marien-Kirchhof 3, Wismar: the late Gothic brick house
 * beside St. Mary's, about 1450, burnt out in 1945 and rebuilt in the early
 * 1960s: original procedural geometry, CC0-1.0.
 * bun generators/wismar-archidiakonat.ts
 * Writes models/wismar-archidiakonat.glb (Low) and .detail.glb (High).
 * The brick-gable helpers come from generators/wismar-alter-schwede.ts.
 *
 * Model frame: y along the long churchyard wall to the north, x to the east,
 * z up, metres; bearing 19.42 (that wall in the cadastre). Origin = the
 * centroid of the house's own outline, 11.4641592 E, 53.8909620 N.
 *
 * Plan: a trapezoid, 7.0 m wide on Sargmacherstrasse, 9.4 m at the rear and
 * 12.3 m long, from the cadastral map (ALKIS). OSM's way/88516282 is drawn
 * some 2.5 m too narrow on the west (4.4 m at the north end); the
 * orthophoto and the surface model agree with the cadastre. The east wall
 * stands against No. 8, whose flat roof is at 13 m, so it is plain.
 *
 * What makes it the Archidiakonat, and how each is drawn
 * 1. The north gable: low shoulders and a tall battlemented middle, 16.7 m
 *    high, with two open rosettes and two open lancets against the sky.
 * 2. Its cream plastered lancets in pairs between brick piers, stacked up to
 *    four high, windows among them, a blind pair and rosette on each shoulder.
 * 3. The west front: six tall segmental windows, six pairs of lancets, and
 *    six deep arches with the roof's tiles running out through them under a
 *    stepped battlement, a turreted block at each end and in the middle.
 * 4. The bands of black glazed brick and the cream frieze with dark stars
 *    under a glazed cornice, round both fronts.
 * 5. The plain stepped south gable with its square modern windows, and the
 *    steep red tiled roof.
 * Left out: the plaques, the garden wall (not part of the house), the wire
 * stays, the green tint of a few glazed stones, glazing bars below two lights.
 *
 * Night: no night photo found and no floodlights seen, so only the windows
 * and the two wall lanterns glow.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/88516282.
 * - (c) GeoBasis-DE/M-V: ALKIS cadastral map,
 *   https://www.geodaten-mv.de/dienste/alkis_wms; DOM1 surface model,
 *   https://www.geodaten-mv.de/dienste/dom_wcs; DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dgm_wcs; digital orthophoto 20 cm,
 *   https://www.geodaten-mv.de/dienste/adv_dop.
 * - History: https://de.wikipedia.org/wiki/Archidiakonat_Wismar
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Wismar Archidiakonat 08" (from the north-west; measured), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Archidiakonat_08.jpg
 *   "St.-Marien-Kirchhof 3 in Wismar (1)", "(2)" (north-west; (2) measured)
 *     and "(3)" (south-west; measured), 2023, Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:St.-Marien-Kirchhof_3_in_Wismar_(1).jpg
 *     https://commons.wikimedia.org/wiki/File:St.-Marien-Kirchhof_3_in_Wismar_(2).jpg
 *     https://commons.wikimedia.org/wiki/File:St.-Marien-Kirchhof_3_in_Wismar_(3).jpg
 *   "Wismar, Marien Kirchhof 3" (west; measured), Malchen53, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_Marien_Kirchhof_3.JPG
 *   "Wismar Archidiakonat 07" (west, evening sun), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Archidiakonat_07.jpg
 *   "Archidiakonat Wismar 2026a" (south, 2026), Whgler, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Archidiakonat_Wismar_2026a.jpg
 *   "Archidiakonat Wismar" (north-west, 2026), Андрей Романенко, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Archidiakonat_Wismar.jpg
 *
 * Measured / estimated (z = 0 is the lowest ground, 15.1 m a.s.l.)
 * - Plan: ALKIS. Roof: DOM1, ridge 15.5 m.
 * - Facades: four photos whose cameras were fitted to the cadastral corners;
 *   every opening was read through them (two photos agree within 0.1 m).
 * - Estimated: the walls' thickness (0.35 m), the east eave (hidden), the
 *   back door's size (half hidden by the garden wall).
 * - Doubts: the east wall and the roof's east side show in no licensed photo
 *   except the orthophoto.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type Face, face, head, ngon, type Op, poly, save, shaft, type XY } from './wismar-alter-schwede'

const SW: XY = [-4.16, -6.36], SE: XY = [5.2, -5.98], NE: XY = [2.63, 7.66], NW: XY = [-4.16, 5.91]
const T = 0.35 // gable and parapet walls
const DIP = -0.1 // how deep windows and plaster lie in the brick

/** Where two walls' outer faces, pushed out by d, meet. */
function corner(f: Face, g: Face, d: number): XY {
  const a = f.P(0, 0, d), b = g.P(0, 0, d), k = f.t[0] * g.t[1] - f.t[1] * g.t[0]
  const s = ((b[0] - a[0]) * g.t[1] - (b[1] - a[1]) * g.t[0]) / k
  return [a[0] + f.t[0] * s, a[1] + f.t[1] * s]
}

function build(detail: boolean) {
  const brick = new Part(), glaze = new Part(), cream = new Part(), win = new Part(), tile = new Part(), brown = new Part()
  const hi = <U>(a: U, b: U): U => (detail ? a : b)
  const N = face(NE, NW), W = face(NW, SW), S = face(SW, SE), E = face(SE, NE)
  const q4 = hi(4, 2)

  // ----- helpers -------------------------------------------------------------
  /** A storey of wall between two heights with its openings side by side. */
  const row = (f: Face, s0: number, s1: number, z0: number, z1: number, ops: Op[], d = 0, back = false) => {
    let a = s0
    ops.forEach((o: Op, i: number) => { const b = i < ops.length - 1 ? (o.c + o.w + ops[i + 1].c - ops[i + 1].w) / 2 : s1; f.cell(brick, a, b, z0, z1, o, d, back); a = b })
    if (!ops.length) f.quad(brick, s0, s1, z0, z1, d, back)
  }
  /** An arch in alternating plain and glazed bricks (a plain dark band in the low model). */
  const arch = (f: Face, o: Op, b: number, d: number, n: number) => {
    if (!detail) { f.hood(glaze, o, b, d); return }
    const p = { ...o, n }, I = head(p), O = head(p, b)
    for (let i = 0; i < I.length - 1; i++) {
      const k = i % 2 ? brick : glaze, u: XY = [O[i + 1][1] - O[i][1], O[i][0] - O[i + 1][0]], e = i % 2 ? d - 0.04 : d
      f.flat(k, [I[i], O[i], O[i + 1], I[i + 1]], e)
      for (const [a, c, m] of [[O[i], O[i + 1], 1], [I[i], I[i + 1], -1]] as [XY, XY, number][]) poly(k, [f.P(...a, 0), f.P(...c, 0), f.P(...c, e), f.P(...a, e)], [f.t[0] * u[0] * m, f.t[1] * u[0] * m, u[1] * m])
      if (i % 2 === 0) for (const [a, c, m] of [[I[i], O[i], -1], [I[i + 1], O[i + 1], 1]] as [XY, XY, number][]) { const t: XY = [(I[i + 1][0] - I[i][0]) * m, (I[i + 1][1] - I[i][1]) * m]; poly(k, [f.P(...a, 0), f.P(...c, 0), f.P(...c, e), f.P(...a, e)], [f.t[0] * t[0], f.t[1] * t[0], t[1]]) }
    }
  }
  /** Glazed courses: short dark bands one above the other. */
  const courses = (f: Face, s0: number, s1: number, z0: number, z1: number, step = hi(0.32, 0.7), h = hi(0.13, 0.18), d = 0.06) => {
    for (let z = z0; z + h <= z1 + 1e-6; z += step) f.block(glaze, s0, s1, z, z + h, d)
  }
  /** A round-cornered colonnette of alternate glazed bricks, detail only. */
  const roll = (f: Face, s: number, z0: number, z1: number, w = 0.06) => { if (detail) for (let z = z0; z + 0.16 <= z1; z += 0.32) f.block(glaze, s - w, s + w, z, z + 0.16, 0.1) }
  /** A window with a plastered arch head above its frame. */
  const light = (f: Face, o: Op, glass = true, lights = 1) => {
    f.reveal(brick, o, 0, DIP)
    if (!glass) { f.fill(cream, o, DIP); return }
    f.quad(win, o.c - o.w, o.c + o.w, o.z0, o.zs, DIP)
    f.flat(cream, head(o), DIP)
    if (!detail && lights === 1) return
    const b = 0.05, d = DIP + 0.07
    f.block(brown, o.c - o.w, o.c + o.w, o.zs - 0.09, o.zs + 0.03, d, 'klr', DIP)
    for (const m of [-1, 1]) f.block(brown, o.c + m * (o.w - 0.04) - 0.04, o.c + m * (o.w - 0.04) + 0.04, o.z0, o.zs - 0.09, d, 'ktb', DIP)
    for (let k = 1; k < lights; k++) { const s = o.c - o.w + (2 * o.w * k) / lights; f.block(brown, s - b, s + b, o.z0, o.zs - 0.09, d, 'ktb', DIP) }
    if (lights > 1) for (let k = 0; k < lights; k++) f.block(brown, o.c - o.w + (2 * o.w * k) / lights + (k ? b : 0.08), o.c - o.w + (2 * o.w * (k + 1)) / lights - (k < lights - 1 ? b : 0.08), 3.17, 3.29, d, 'klr', DIP)
    else if (detail) f.block(brown, o.c - o.w + 0.08, o.c + o.w - 0.08, (o.z0 + o.zs) / 2 - 0.03, (o.z0 + o.zs) / 2 + 0.03, d, 'klr', DIP)
  }
  /** Four triangles' worth of battlement: closed boxes standing on the wall. */
  const merlons = (f: Face, list: [number, number][], z0: number, z1: number) => {
    for (const [a, b] of list) {
      f.block(brick, a, b, z0, z1, 0, 'b', -T)
      if (detail) f.block(brick, a - 0.05, b + 0.05, z1, z1 + 0.09, 0.07, '', -T - 0.07)
    }
  }
  /** A round hole through a wall panel: the panel is a square of half side h round it. */
  const ring = (k: number, n: number): XY => { const a = (2 * Math.PI * k) / n; return [Math.cos(a), Math.sin(a)] }
  const rosette = (f: Face, s: number, z: number, r: number) => {
    const n = hi(16, 10)
    shaftDisc(f, glaze, s, z, r, 0.07, n)
    if (detail) for (let k = 0; k < 6; k++) { const [c, e] = ring(k, 6); shaftDisc(f, brick, s + c * r * 0.6, z + e * r * 0.6, r * 0.2, 0.13, 6, 0.07) }
    if (detail) shaftDisc(f, brick, s, z, r * 0.16, 0.13, 6, 0.07)
  }
  function shaftDisc(f: Face, p: Part, s: number, z: number, r: number, d: number, n: number, d0 = 0) {
    f.plate(p, Array.from({ length: n }, (_: unknown, k: number): XY => { const [c, e] = ring(k + 0.5, n); return [s + r * c, z + r * e] }), d, d0)
  }

  // ----- the ground floor's windows and the two bands round both fronts ------
  const gfN: Op[] = ([[1.58, 0.79, 4.72], [3.97, 0.58, 4.8], [5.66, 0.6, 4.74]] as [number, number, number][]).map(([c, w, za]: [number, number, number]) => ({ c, w, z0: 1.85, zs: 4.38, za, n: hi(4, 3), round: true }))
  const gfW: Op[] = [1.6, 3.26, 4.93, 7.1, 8.8, 10.52].map((c: number) => ({ c, w: 0.585, z0: 2.1, zs: 4.32, za: 4.67, n: hi(4, 3), round: true }))
  const FR = 4.95, CT = 5.72 // frieze foot, cornice top
  row(N, 0, N.L, 0, CT, gfN); row(W, 0, W.L, 0, CT, gfW)
  for (const [f, ops] of [[N, gfN], [W, gfW]] as [Face, Op[]][]) {
    ops.forEach((o: Op, i: number) => {
      light(f, o, true, f === N && i === 0 ? 3 : 2)
      arch(f, o, 0.15, 0.12, 8)
      f.block(glaze, o.c - o.w - 0.08, o.c + o.w + 0.08, o.z0 - 0.12, o.z0, 0.1)
      if (detail) for (const m of [-1, 1]) courses(f, o.c + m * (o.w + 0.13) - 0.13, o.c + m * (o.w + 0.13) + 0.13, o.z0 + 0.05, o.zs - 0.1)
    })
    // the cream frieze and its dark stars
    const s0 = 0.3, s1 = f === N ? f.L - 0.3 : f.L - 0.6, n = Math.round((s1 - s0) / hi(0.4, 0.75))
    f.block(cream, s0, s1, FR, 5.33, 0.06)
    const star = (s: number, z: number, r: number, k: number) => f.plate(glaze, Array.from({ length: 4 }, (_: unknown, i: number): XY => { const [c, e] = ring(i, 4); return [s + r * c, z + r * k * e] }), 0.13, 0.06)
    for (let i = 0; i < n; i++) {
      const s = s0 + ((i + 0.5) * (s1 - s0)) / n
      if (!detail) { star(s, 5.14, 0.24, 0.72); continue }
      star(s, 5.24, 0.14, 0.64); if (i < n - 1) star(s + (s1 - s0) / n / 2, 5.04, 0.14, 0.64)
    }
  }
  // the glazed cornice in two steps, mitred round the corner
  for (const [d, z0, z1] of [[0.14, 5.36, 5.54], [0.26, 5.5, CT]] as [number, number, number][]) {
    const c = corner(N, W, d), a = N.P(0, 0, d), b = W.P(W.L, 0, d), q: XY[] = [NE, [a[0], a[1]], c, [b[0], b[1]], SW]
    for (let i = 0; i < 4; i++) {
      const u = q[i], v = q[i + 1], o: V3 = [u[1] - v[1], v[0] - u[0], 0], out: V3 = i === 0 ? [-N.t[0], -N.t[1], 0] : i === 3 ? [W.t[0], W.t[1], 0] : i === 1 ? N.N : W.N
      if (Math.hypot(o[0], o[1]) > 0) poly(glaze, [[u[0], u[1], z0], [v[0], v[1], z0], [v[0], v[1], z1], [u[0], u[1], z1]], out)
    }
    for (const [z, up] of [[z0, -1], [z1, 1]] as [number, number][]) { poly(glaze, [[NE[0], NE[1], z], [a[0], a[1], z], [c[0], c[1], z], [NW[0], NW[1], z]], [0, 0, up]); poly(glaze, [[NW[0], NW[1], z], [c[0], c[1], z], [b[0], b[1], z], [SW[0], SW[1], z]], [0, 0, up]) }
  }

  // ----- the north gable -----------------------------------------------------
  const C = 3.5, OFF = 0.28, HW = 0.205 // the gable's middle; the paired lights
  const EDGE = 1.76, STR = 11.38, SH = 11.66, TOP = 16.2 // half width of the tall part; shoulders' string and top; its top
  const lancet = (c: number, z0: number, za: number, w = HW): Op => ({ c, w, z0, zs: za - 0.33, za, n: q4 })
  const band = (c: number, z0: number, za: number): Op => ({ c, w: HW, z0, zs: za, za, n: 0 })
  for (const m of [-1, 1]) {
    const at = (a: number, b: number): XY => (m > 0 ? [C + a, C + b] : [C - b, C - a])
    // the middle pairs: x = the pair's inner and outer light
    for (const [x, outer] of [[0.72 - OFF, false], [0.72 + OFF, true]] as [number, boolean][]) {
      const c = C + m * x, [s0, s1] = outer ? at(0.72, 1.3) : at(0, 0.72)
      // the stack as seen: window, plaster, window, plaster, window or blind lancet, then the tall head
      const stack: [Op, boolean, number, number][] = [
        [lancet(c, 5.74, 7.43), !(m < 0 && !outer), CT, 7.5],
        [band(c, 7.56, 7.86), false, 7.5, 7.91],
        [lancet(c, 7.96, 9.52), true, 7.91, 9.58],
        [band(c, 9.64, 10.36), false, 9.58, 10.41],
        [lancet(c, 10.46, 11.84), !outer, 10.41, 11.9],
      ]
      for (const [o, glass, z0, z1] of stack) { N.cell(brick, s0, s1, z0, z1, o); light(N, o, glass); if (detail && o.n) N.hood(brick, o, 0.07, 0.07, { inner: true }) }
      const tall = lancet(c, 11.96, 14.42)
      N.cell(brick, s0, s1, 11.9, 14.47, tall); N.reveal(brick, tall, 0, DIP)
      if (detail) N.hood(brick, tall, 0.07, 0.07, { inner: true })
      if (outer) { // open above the sill
        const open: Op = { ...tall, z0: 13.1 }
        N.quad(cream, c - HW, c + HW, 11.96, 13.1, DIP)
        N.reveal(brick, open, DIP, -T); N.cell(brick, s0, s1, 9.0, 14.47, open, -T, true)
      }
      else { N.fill(cream, tall, DIP); N.quad(brick, s0, s1, 9.0, 14.47, -T, true) }
      // the thin brick sills across the plaster
      for (const z of [10.0, 12.45]) N.block(brick, c - HW, c + HW, z, z + 0.07, DIP + 0.07, 'klr', DIP)
    }
    { // the open rosette over each pair, and the arch that holds it
      const c = C + m * 0.72, z = 14.84, r = 0.29, h = 0.37, n = hi(16, 8)
      const sq = (k: number): XY => { const [x, y] = ring(k, n), g = h / Math.max(Math.abs(x), Math.abs(y)); return [c + x * g, z + y * g] }
      const on = (k: number, d = 0): XY => { const [x, y] = ring(k, n), q = d < 0 ? 0.36 : r; return [c + x * q, z + y * q] } // splayed, so it opens to the sky from below
      for (let k = 0; k < n; k++) {
        for (const [d, back] of [[0, false], [-T, true]] as [number, boolean][]) N.flat(brick, [on(k, d), sq(k), sq(k + 1), on(k + 1, d)], d, back)
        const a = on(k), b = on(k + 1), a1 = on(k, -1), b1 = on(k + 1, -1), [x, y] = ring(k + 0.5, n)
        poly(brick, [N.P(...a, 0), N.P(...b, 0), N.P(...b1, -T), N.P(...a1, -T)], [-N.t[0] * x, -N.t[1] * x, -y])
      }
      for (const [d, back] of [[0, false], [-T, true]] as [number, boolean][]) {
        const [s0, s1] = at(0, 1.3)
        N.quad(brick, s0, c - h, 14.47, TOP, d, back); N.quad(brick, c + h, s1, 14.47, TOP, d, back)
        N.quad(brick, c - h, c + h, 14.47, z - h, d, back); N.quad(brick, c - h, c + h, z + h, TOP, d, back)
      }
      // the dark cusped ring inside the hole
      const t: Op = { c, w: 0.56, z0: 0, zs: 14.5, za: 15.55, n: hi(4, 3) }
      arch(N, t, hi(0.15, 0.13), 0.12, 9)
      for (let k = 0; k < n; k++) { // the dark rim of the rosette
        const [x, y] = ring(k, n), [u, v] = ring(k + 1, n), [e, g] = ring(k + 0.5, n), R = r + hi(0.07, 0.08), d = 0.07
        N.flat(glaze, [[c + x * r, z + y * r], [c + x * R, z + y * R], [c + u * R, z + v * R], [c + u * r, z + v * r]], d)
        for (const [q, m] of [[R, 1], [r, -1]] as [number, number][]) poly(glaze, [N.P(c + x * q, z + y * q, 0), N.P(c + u * q, z + v * q, 0), N.P(c + u * q, z + v * q, d), N.P(c + x * q, z + y * q, d)], [N.t[0] * e * m, N.t[1] * e * m, g * m])
      }
    }
    // the tall part's outer piers, its back and its sides over the shoulders
    { const [s0, s1] = at(1.3, EDGE); N.quad(brick, s0, s1, 9.0, TOP, -T, true); N.quad(brick, s0, s1, STR, TOP, 0); const [a0, a1] = at(1.3, 1.58); N.quad(brick, a0, a1, CT, STR, 0) }
    poly(brick, [N.P(C + m * EDGE, SH, 0), N.P(C + m * EDGE, SH, -T), N.P(C + m * EDGE, TOP, -T), N.P(C + m * EDGE, TOP, 0)], [N.t[0] * m, N.t[1] * m, 0])
    // the shoulders: a window pair, a tall blind pair, a rosette under an arch
    const pc = 2.15, end = m > 0 ? N.L - C : C
    for (const [x, a, b] of [[pc - OFF, 1.58, pc], [pc + OFF, pc, 2.72]] as [number, number, number][]) {
      const c = C + m * x, [s0, s1] = at(a, b), lo = lancet(c, 5.74, 7.43), up = lancet(c, 7.62, 9.95)
      N.cell(brick, s0, s1, CT, 7.52, lo); light(N, lo); N.cell(brick, s0, s1, 7.52, 10.02, up); light(N, up, false)
      N.quad(brick, s0, s1, 10.02, STR, 0)
      N.block(glaze, c - HW, c + HW, 7.98, 8.06, DIP + 0.07, 'klr', DIP)
      if (detail) { N.hood(brick, lo, 0.07, 0.07, { inner: true }); N.hood(brick, up, 0.07, 0.07, { inner: true }) }
    }
    rosette(N, C + m * pc, 10.42, 0.33)
    arch(N, { c: C + m * pc, w: 0.6, z0: 0, zs: 10.05, za: 10.98, n: hi(4, 3) }, hi(0.15, 0.13), 0.12, 9)
    { const [s0, s1] = at(2.72, end); N.quad(brick, s0, s1, CT, STR, 0); courses(N, s0 + 0.06, s1, CT + 0.2, STR - 0.2) }
    { const [s0, s1] = at(EDGE, end); N.block(brick, s0, s1, STR, SH, 0, 'b' + (m > 0 ? 'l' : 'r'), -T); N.quad(brick, s0, s1, 9.0, STR, -T, true); N.block(glaze, s0, s1, STR - 0.08, STR + 0.06, 0.1, m > 0 ? 'lk' : 'rk') }
    merlons(N, m > 0 ? [[5.3, 5.66], [5.94, 6.32], [6.56, N.L]] : [[0, 0.38], [0.6, 0.97], [1.2, 1.64]], SH, 12.1)
    // the glazed colonnettes: at the pairs' mullions and the piers' edges
    for (const x of [0.17, 0.72, 1.27]) roll(N, C + m * x, CT + 0.1, 14.3)
    for (const x of [1.6, 2.15, 2.66]) roll(N, C + m * x, CT + 0.1, 9.9)
    roll(N, C + m * 1.5, CT + 0.1, 15.9, 0.08)
  }
  roll(N, C, CT + 0.1, 15.4, 0.07)
  poly(brick, [N.P(C - EDGE, TOP, 0), N.P(C + EDGE, TOP, 0), N.P(C + EDGE, TOP, -T), N.P(C - EDGE, TOP, -T)], [0, 0, 1])
  merlons(N, [0, 1, 2, 3, 4, 5].map((k: number): [number, number] => { const p = (2 * EDGE - 0.36) / 5; return [C - EDGE + k * p, C - EDGE + k * p + 0.36] }), TOP, 16.68)
  if (detail) { // glazed courses across the tall head, cellar vents
    for (const z of [15.72, 16.02]) N.block(glaze, C - EDGE, C + EDGE, z, z + 0.1, 0.06)
    for (const s of [2.1, 5.35]) { const o: Op = { c: s, w: 0.3, z0: 0.3, zs: 0.72, za: 0.82, n: 2, round: true }; N.plate(brown, N.outline(o), 0.07) }
  }

  // ----- the west front ------------------------------------------------------
  const pairs = [1.55, 3.17, 4.78, 7.19, 8.84, 10.48], EV = 8.2, PAR = 9.86
  const ups = pairs.flatMap((p: number) => [-0.31, 0.31].map((k: number): Op => ({ c: p + k, w: 0.215, z0: 5.8, zs: 6.93, za: 7.26, n: q4 })))
  row(W, 0, W.L, CT, EV, ups)
  for (const o of ups) { light(W, o); if (detail) W.hood(brick, o, 0.07, 0.07, { inner: true }) }
  const deep: Op[] = [1.3, 2.96, 4.63, 7.06, 8.8, 10.47].map((c: number) => ({ c, w: 0.72, z0: EV, zs: 8.92, za: 9.42, n: hi(5, 4), round: true }))
  row(W, 0, W.L, EV, PAR, deep)
  for (const o of deep) {
    W.reveal(brick, o, 0, -T, false)
    arch(W, o, hi(0.16, 0.14), 0.12, 9)
    // the roof's foot running out through the arch, over the gutter
    const l = o.c - o.w, r = o.c + o.w, P = W.P
    poly(tile, [P(l, 8.24, 0.36), P(r, 8.24, 0.36), P(r, 9.5, -T), P(l, 9.5, -T)], [W.N[0], W.N[1], 0.6])
    poly(tile, [P(l, 8.24, 0.36), P(r, 8.24, 0.36), P(r, 8.1, 0.36), P(l, 8.1, 0.36)], W.N)
    poly(brown, [P(l, 8.1, 0.36), P(r, 8.1, 0.36), P(r, 8.1, 0), P(l, 8.1, 0)], [0, 0, -1])
    for (const [s, m] of [[l, -1], [r, 1]] as [number, number][]) poly(brown, [P(s, 8.1, 0), P(s, 8.1, 0.36), P(s, 8.24, 0.36), P(s, 8.24 + (1.26 * 0.36) / (0.36 + T), 0)], [W.t[0] * m, W.t[1] * m, 0])
    if (detail) for (let k = 1; k < 7; k++) { const s = l + ((r - l) * k) / 7; poly(tile, [P(s - 0.05, 8.3, 0.36), P(s + 0.05, 8.3, 0.36), P(s + 0.05, 9.2, -0.22), P(s - 0.05, 9.2, -0.22)], [W.N[0], W.N[1], 0.6]) }
  }
  W.block(brown, 0.5, 11.22, 8.02, 8.17, 0.5, 'k', 0.3) // the gutter
  if (detail) W.block(brown, 5.82, 5.96, 0.1, 8.1, 0.42, 'k', 0.28)
  if (detail) for (const z of [0.6, 4.2, 7.6]) W.block(brown, 5.84, 5.94, z, z + 0.1, 0.28) // its downpipe
  // the battlement: a wall, three taller blocks, merlons in two heights
  W.quad(brick, 0, W.L, 9.0, PAR, -T, true)
  poly(brick, [W.P(0, PAR, 0), W.P(W.L, PAR, 0), W.P(W.L, PAR, -T), W.P(0, PAR, -T)], [0, 0, 1])
  for (const [a, b, z] of [[0, 0.95, 11.66], [5.26, 6.5, 10.95], [11.2, W.L, 11.66]] as [number, number, number][]) {
    W.block(brick, a, b, PAR, z, 0, 'b', -T)
    W.block(glaze, a, b, z - 0.36, z - 0.22, 0.1)
    rosette(W, (a + b) / 2 + (a === 0 ? 0.05 : 0), z === 10.95 ? 10.2 : 10.75, 0.31)
    merlons(W, [[a, a + 0.32], [b - 0.34, b]], z, z + 0.46)
  }
  merlons(W, [[1.12, 1.55], [2.8, 3.25], [4.5, 4.95], [6.86, 7.3], [8.6, 9.04], [10.4, 10.82]], PAR, 10.2)
  merlons(W, [[1.8, 2.54], [3.5, 4.24], [7.6, 8.35], [9.34, 10.08]], PAR, 10.56)
  // glazed courses on the corner piers and between the windows
  courses(W, 0, 0.5, CT + 0.2, 10.2); courses(W, 11.32, W.L, CT + 0.2, 10.2)
  courses(W, 11.35, W.L, 2.2, 4.8)
  for (const [a, b] of [[2.08, 2.2], [3.76, 3.86], [5.48, 5.7], [6.2, 6.36], [7.82, 8.0], [9.5, 9.74]] as [number, number][]) {
    for (const s of [a, b]) roll(W, s, CT + 0.1, 8.0)
    if (detail) courses(W, a - 0.1, b + 0.1, 7.5, 7.98, 0.24)
  }
  if (detail) for (const p of pairs) courses(W, p - 0.56, p + 0.56, 7.5, 7.98, 0.24) // the dark field over the lancets
  if (detail) { // the wall lanterns
    for (const s of [0.25, 11.75]) {
      W.block(brown, s - 0.04, s + 0.04, 3.95, 4.03, 0.75, 'k'); W.block(brown, s - 0.04, s + 0.04, 3.6, 3.95, 0.09, 'kt')
      const r = (k: number): XY[] => ngon(k, 6, 0.65)
      shaft(win, W, s, r(0.09), r(0.15), 4.03, 4.42, { closed: true }); shaft(brown, W, s, r(0.2), r(0.05), 4.42, 4.6, { closed: true, top: true, bottom: true })
    }
  }

  // ----- the south gable: plain, stepped -------------------------------------
  const sq = (s0: number, s1: number, z0: number, z1: number): Op => ({ c: (s0 + s1) / 2, w: (s1 - s0) / 2, z0, zs: z1, za: z1, n: 0 })
  const rowsS: [number, number, Op[]][] = [
    [0, 4.8, [sq(1.15, 2.3, 2.0, 3.97), sq(2.85, 3.96, 2.0, 3.95), sq(4.55, 5.58, 2.0, 3.95), sq(6.4, 7.46, 3.15, 3.99)]],
    [4.8, 8.0, [sq(1.14, 2.37, 5.58, 7.28), sq(2.82, 4.02, 5.58, 7.28), sq(4.53, 5.62, 5.58, 7.26), sq(6.36, 7.48, 5.55, 7.28)]],
    [8.0, 11.48, [sq(2.84, 4.0, 8.5, 9.78), sq(4.51, 5.64, 8.5, 9.75)]],
  ]
  for (const [z0, z1, ops] of rowsS) {
    row(S, 0, S.L, z0, z1, ops)
    for (const o of ops) {
      S.reveal(brick, o, 0, DIP); S.fill(win, o, DIP)
      S.block(brown, o.c - o.w - 0.04, o.c + o.w + 0.04, o.z0 - 0.1, o.z0, 0.08)
      const d = DIP + 0.07, l = o.c - o.w, r = o.c + o.w, b = hi(0.07, 0.09)
      S.block(brown, o.c - b, o.c + b, o.z0, o.za, d, 'ktb', DIP)
      if (detail) {
        for (const s of [l, r - b]) S.block(brown, s, s + b, o.z0, o.za, d, 'ktb', DIP)
        for (const z of [o.z0, o.za - b, ...(z0 === 0 && o.za - o.z0 > 1.5 ? [3.2] : [])]) { S.block(brown, l + b, o.c - b, z, z + b, d, 'klr', DIP); S.block(brown, o.c + b, r - b, z, z + b, d, 'klr', DIP) }
      }
    }
  }
  S.block(brown, 6.4, 7.3, 0.2, 2.45, 0.07) // the garden door
  S.quad(brick, 0, S.L, 9.0, 11.48, -T, true)
  poly(brick, [S.P(0, 11.48, 0), S.P(S.L, 11.48, 0), S.P(S.L, 11.48, -T), S.P(0, 11.48, -T)], [0, 0, 1])
  for (const [a, b, z0, z1] of [[1.4, 7.87, 11.48, 12.68], [2.42, 6.85, 12.68, 13.86], [3.25, 5.85, 13.86, 15.8]] as [number, number, number, number][]) S.block(brick, a, b, z0, z1, 0, 'b', -T)
  merlons(S, [[S.L - 0.42, S.L]], 11.48, 12.1)
  S.block(win, 4.55, 4.8, 11.8, 12.6, 0.06)
  if (detail) for (const [a, b, z] of [[0.36, 1.4, 11.48], [1.4, 2.42, 12.68], [2.42, 3.25, 13.86], [3.2, 5.9, 15.8], [5.85, 6.85, 13.86], [6.85, 7.87, 12.68], [7.87, S.L - 0.42, 11.48]] as [number, number, number][]) S.block(brick, a, b, z, z + 0.1, 0.08, '', -T - 0.08)

  // ----- the east wall against No. 8, the base, the roof ---------------------
  E.quad(brick, 0, E.L, 0, 9.5, 0)
  // the two gables' ends over the eave
  poly(brick, [S.P(S.L, 9.5, 0), S.P(S.L, 9.5, -T), S.P(S.L, 11.48, -T), S.P(S.L, 11.48, 0)], [S.t[0], S.t[1], 0])
  poly(brick, [N.P(0, 9.5, 0), N.P(0, 9.5, -T), N.P(0, STR, -T), N.P(0, STR, 0)], [-N.t[0], -N.t[1], 0])
  poly(brick, [SW, SE, NE, NW].map((p: XY): V3 => [p[0], p[1], 0]), [0, 0, -1])
  {
    const slope = (a: V3, b: V3, c: V3, d: V3, ox: number) => { // one smooth normal over a slightly twisted slope
      const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v: V3 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]
      let n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
      const l = Math.hypot(...n) * (n[0] * ox < 0 ? -1 : 1); n = [n[0] / l, n[1] / l, n[2] / l]
      tile.tri(a, b, c, undefined, undefined, undefined, [n, n, n]); tile.tri(a, c, d, undefined, undefined, undefined, [n, n, n])
    }
    const rN = N.P(C, 15.5, -T), rS = S.P(4.55, 15.4, -T)
    const wn: V3 = W.P(T * 0.8, 9.5, -T), ws: V3 = W.P(W.L - T, 9.5, -T), en = N.P(0, 9.5, -T), es = S.P(S.L, 9.5, -T)
    // the roof's north end, seen through the gable's open lancets
    poly(brick, [N.P(0, 9.5, -T - 0.01), N.P(N.L - 0.3, 9.5, -T - 0.01), N.P(C, 15.48, -T - 0.01)], N.N)
    slope(wn, ws, rS, rN, -1); slope(es, en, rN, rS, 1)
    const cap = (p: V3, dx: number, dz: number): V3 => [p[0] + dx, p[1], p[2] + dz]
    for (const m of [-1, 1]) poly(tile, [cap(rN, 0, 0.16), cap(rS, 0, 0.16), cap(rS, m * 0.16, -0.14), cap(rN, m * 0.16, -0.14)], [m, 0, 0.5])
  }

  return [
    { part: brick, material: finish('archidiakonat-brick', 0xa56b55) },
    { part: glaze, material: finish('archidiakonat-glaze', 0x494a48, 0.6) },
    { part: cream, material: finish('archidiakonat-plaster', 0xdccfb6) },
    { part: win, material: PALETTE.window },
    { part: tile, material: finish('archidiakonat-tile', 0xc97254) },
    { part: brown, material: finish('archidiakonat-frames', 0x71605a) },
  ]
}

if (import.meta.main) save('wismar-archidiakonat', 'Archidiakonat, Wismar', build)
