/**
 * Postamt 5, Bremen (Rudolf Jacobs, 1923 to 1926): the former main post office
 * beside the station. A dark brick front of 17 bays on the square, a long side
 * on An der Weide with two lower ranges and two pavilions, and behind them the
 * flat-roofed striped brick building of the late 1980s along the tracks.
 *
 * Frame: x to the right of the front on the square (towards An der Weide),
 * y into the block, z up, metres; turned by the bearing 115.6. z 0 is the
 * lowest ground of the footprint; the street lies at 0.5, the track yard at 3.9.
 *
 * Measured: plan from OSM (way/237820955, ODbL) and the LoD2 model; eaves,
 * ridges, flat roofs, courts and roof houses from the LoD2 model; dormers,
 * skylights and roof lights placed on the 2023 orthophoto; window axes and
 * floor heights counted and scaled from the photos.
 * Estimated: the end pavilion's windows (repeated from the corner), the gate's
 * division, floor heights on the track side, the depth of all mouldings.
 * Invented: the plain court walls, which no open photo shows; the play court is
 * drawn as a plain floor.
 * Simplified: the coat of arms over the front (Richard Kuoehl, died 1961) is
 * blocked out from its outline only: a shield between two standing men, with
 * no copied carving; the frieze is a plain wave with bosses.
 * Left out: the black disc on struts and the kiosk on the square, signs and
 * banners, and the parcel hall with the saw-tooth roof, a building of its own.
 *
 * Sources: LoD2 building model and DOP20 orthophoto 2023, Landesamt
 * GeoInformation Bremen (CC BY 4.0); OpenStreetMap; dates from the German
 * Wikipedia article; and photos from Wikimedia Commons:
 *   XenonX3, CC0:
 *     Ehemaliges Hauptpostamt 5 in Bremen, Bahnhofsplatz 20.jpg
 *   Tarawneh, Public domain:
 *     Post bremen 2.jpg
 *   Florean Fortescue, CC BY 2.5:
 *     Post-Bremen-1.JPG
 *     Post-Bremen-2.JPG
 *     Post-Bremen-3.JPG
 *   Godewind, CC BY-SA 3.0:
 *     Postamt 5 - Wappen mit Schildträgern (2013).jpg
 *   JoachimKohler-HB, CC BY-SA 4.0:
 *     Ehem. Paketzentrum beim Hauptbahnhof Bremen (2022).jpg
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, face, rect, poly, triangulate, makeKit, save } from './bremen-baumwollboerse'

// heights in the model: LoD2 heights over the building's own ground + LG; the street lies at GS, the track yard at GT
const LG = 0.1, GS = 0.5, GT = 3.9
const RF = 22.5 + LG // flat roofs
const EV = 15.9, RD = 25.5 + LG // main eaves and ridges
const ER = 13.2 // eaves of the lower ranges on An der Weide
const YW = -59.2, XC = 39.5, XT = -44.7, YP = 47.5 // west front, south corner, track front, party wall

const on = (cx: number, cz: number, r: number, a: number): XY => [cx + r * Math.cos(a), cz + r * Math.sin(a)]
const range = (n: number) => Array.from({ length: n }, (_: unknown, i: number) => i)

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), roof = new Part(), win = new Part(), white = new Part(), buff = new Part()
  const K = makeKit(detail, stone, win, roof), { fbox, box, plate, lathe, limb } = K
  const D = <T,>(a: T, b: T): T => (detail ? a : b)

  /** Flat polygon with holes at depth d on a face. */
  const pane = (p: Part, F: Face, pts: XY[], d: number, holes: XY[][] = []) => { for (const t of triangulate(pts, holes)) poly(p, t.map(([s, h]: XY) => F.P(s, h, d)), F.N) }
  /** An arched opening's outline: feet z0, springing zs, top zt (circle through the feet of the arch). */
  function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
    const rise = zt - zs, r = (hw * hw + rise * rise) / (2 * rise), cz = zt - r, a = Math.asin(Math.min(1, hw / r)), A = rise > hw - 1e-6 ? Math.PI / 2 : a
    const p: XY[] = z0 < zs - 1e-6 ? [[c - hw, z0], [c + hw, z0]] : []
    for (const i of range(n + 1)) { const t = Math.PI / 2 - A + (2 * A * i) / n; p.push(on(c, cz, r, t)) }
    return p
  }
  /** A curved band between radii r0 < r1 and angles a0 < a1 (per radius), from depth d0 out to d1. skip: i(nner) o(uter) e(nds). */
  function band(p: Part, F: Face, cx: number, cz: number, r0: number, r1: number, a0: number, a1: number, n: number, d0: number, d1: number, skip = '', b0 = a0, b1 = a1, back = false) {
    const A = range(n + 1).map((i: number) => on(cx, cz, r0, a0 + ((a1 - a0) * i) / n)), B = range(n + 1).map((i: number) => on(cx, cz, r1, b0 + ((b1 - b0) * i) / n))
    const V = (a: number, b: number): V3 => [F.t[0] * a, F.t[1] * a, b]
    for (const i of range(n)) {
      const m = a0 + ((a1 - a0) * (i + 0.5)) / n, q = [A[i], A[i + 1], B[i + 1], B[i]]
      poly(p, q.map(([s, h]: XY) => F.P(s, h, d1)), F.N)
      if (back) poly(p, q.map(([s, h]: XY) => F.P(s, h, d0)), [-F.N[0], -F.N[1], 0])
      if (!skip.includes('o')) poly(p, [F.P(...B[i], d0), F.P(...B[i + 1], d0), F.P(...B[i + 1], d1), F.P(...B[i], d1)], V(Math.cos(m), Math.sin(m)))
      if (!skip.includes('i')) poly(p, [F.P(...A[i], d0), F.P(...A[i + 1], d0), F.P(...A[i + 1], d1), F.P(...A[i], d1)], V(-Math.cos(m), -Math.sin(m)))
    }
    if (!skip.includes('e')) for (const [i, k] of [[0, 1], [n, -1]] as XY[]) { const a = i ? a1 : a0; poly(p, [F.P(...A[i], d0), F.P(...B[i], d0), F.P(...B[i], d1), F.P(...A[i], d1)], V(Math.sin(a) * k, -Math.cos(a) * k)) }
  }
  /** A small pyramid stud on a face. */
  const stud = (p: Part, F: Face, q: XY, r: number, d0: number, d1: number) => { for (const i of range(4)) { const a = (Math.PI * i) / 2, m = a + Math.PI / 4; poly(p, [F.P(...on(q[0], q[1], r, a), d0), F.P(...on(q[0], q[1], r, a + Math.PI / 2), d0), F.P(q[0], q[1], d1)], [F.t[0] * Math.cos(m) + F.N[0] * 0.5, F.t[1] * Math.cos(m) + F.N[1] * 0.5, Math.sin(m)]) } }
  const ball = (p: Part, x: number, y: number, z: number, r: number, n = D(6, 5), k = 1) => lathe(p, x, y, D([[0, z - r * k], [r * 0.75, z - r * 0.66 * k], [r, z], [r * 0.75, z + r * 0.66 * k], [0, z + r * k]], [[0, z - r * k], [r, z], [0, z + r * k]]) as [number, number][], n, { top: false })
  const wall = (p: Part, a: XY, b: XY, z0: number, z1: number) => { const F = face(a, b); poly(p, [F.P(0, z0), F.P(F.L, z0), F.P(F.L, z1), F.P(0, z1)], F.N) }
  /** A face polygon at given (s, z, d) corners, with a normal of the face's outward and an upward share. */
  const slope = (F: Face, q: V3[], up = 1, along = 0) => poly(roof, q.map(([s, z, d]: V3) => F.P(s, z, d)), [F.N[0] * (along ? 0 : 1) + F.t[0] * along, F.N[1] * (along ? 0 : 1) + F.t[1] * along, up])

  // ===== windows ===============================================================
  /** A cross window in a stone frame: two casements over two. */
  function cross(F: Face, c: number, z0: number, z1: number, w: number) {
    const h = z1 - z0, f = 0.2, a = c - w / 2, b = c + w / 2, i0 = a + f, i1 = b - f, t = 0.09, zm = z0 + f + (h - 2 * f) * 0.47
    if (!detail) { pane(stone, F, rect(a, b, z0, z1), 0.06); pane(white, F, rect(a + 0.13, b - 0.13, z0 + 0.13, z1 - 0.13), 0.12); for (const k of [0, 1]) for (const j of [0, 1]) pane(win, F, rect(k ? c + 0.09 : i0 + 0.05, k ? i1 - 0.05 : c - 0.09, j ? zm + 0.09 : z0 + f + 0.05, j ? z1 - f - 0.05 : zm - 0.09), 0.18); return }
    fbox(stone, F, a, b, z1 - f, z1, 0, 0.24, 'k'); fbox(stone, F, a - 0.08, b + 0.08, z0, z0 + f, 0, 0.3, 'k'); for (const [p, q] of [[a, i0], [i1, b]] as XY[]) fbox(stone, F, p, q, z0 + f, z1 - f, 0, 0.24, 'ktb')
    pane(white, F, rect(i0, i1, z0 + f, z1 - f), 0.06)
    for (const [p, q] of [[i0 + t, c - t], [c + t, i1 - t]] as XY[]) for (const [u, v] of [[z0 + f + t, zm - t], [zm + t, z1 - f - t]] as XY[]) {
      pane(win, F, rect(p, q, u, v), 0.12); const m = (p + q) / 2; pane(white, F, rect(m - 0.03, m + 0.03, u, v), 0.18)
      for (const e of [1, 2]) pane(white, F, rect(p, q, u + ((v - u) * e) / 3 - 0.03, u + ((v - u) * e) / 3 + 0.03), 0.18)
    }
  }
  const stadium = (c: number, z: number, w: number, h: number, n: number): XY[] => { const r = h / 2, e = w / 2 - r; return [...range(n + 1).map((i: number) => on(c + e, z, r, -Math.PI / 2 + (Math.PI * i) / n)), ...range(n + 1).map((i: number) => on(c - e, z, r, Math.PI / 2 + (Math.PI * i) / n))] }
  /** A lying oval light under the eaves. */
  function oval(F: Face, c: number, z: number, w = 2.3) {
    if (!detail) { pane(stone, F, stadium(c, z, w, 1.3, 2), 0.06); pane(win, F, stadium(c, z, w - 0.5, 0.8, 2), 0.12); return }
    plate(stone, F, stadium(c, z, w, 1.36, 5), 0, 0.14); pane(white, F, stadium(c, z, w - 0.42, 0.94, 5), 0.2)
    const x = w / 2 - 0.3
    for (const k of [-1, 1]) { pane(win, F, k > 0 ? [[c + 0.08, z - 0.38], [c + x - 0.3, z - 0.38], [c + x, z - 0.12], [c + x, z + 0.12], [c + x - 0.3, z + 0.38], [c + 0.08, z + 0.38]] : [[c - 0.08, z + 0.38], [c - x + 0.3, z + 0.38], [c - x, z + 0.12], [c - x, z - 0.12], [c - x + 0.3, z - 0.38], [c - 0.08, z - 0.38]], 0.26); const m = c + (k * (x + 0.08)) / 2; for (const e of [-1, 1]) K.bar(white, F, [m - 0.3, z - 0.37 * e], [m + 0.3, z + 0.37 * e], 0.05, 0.26, 0.32, true) }
  }
  /** A round-headed shop light in a brick recess (ground floor of the lower ranges). */
  function shop(F: Face, c: number, door = false) {
    const A = F.P(0, 0, 0.12), B = F.P(F.L, 0, 0.12), G = door ? face([A[0], A[1]], [B[0], B[1]]) : F, g = GS + (door ? 0.15 : 1.0), zs = GS + 3.2, r = 0.95
    if (!detail) { pane(white, G, arch(c, r + 0.12, g, zs, zs + r + 0.12, 4), 0.06); pane(win, G, arch(c, r - 0.12, g + 0.15, zs, zs + r - 0.12, 4), 0.12); return }
    band(brick, F, c, zs, r + 0.12, r + 0.45, 0, Math.PI, 8, 0, 0.16, 'e'); for (const k of [-1, 1]) fbox(brick, F, c + (k < 0 ? -r - 0.45 : r + 0.12), c + (k < 0 ? -r - 0.12 : r + 0.45), GS + 0.6, zs, 0, 0.16, 'ktb')
    pane(white, G, arch(c, r + 0.1, g, zs, zs + r + 0.1, 8), 0.06); if (!door) fbox(stone, F, c - r - 0.12, c + r + 0.12, g - 0.18, g, 0, 0.16, 'k')
    for (const [p, q] of [[c - r + 0.06, c - 0.32], [c - 0.22, c + 0.22], [c + 0.32, c + r - 0.06]] as XY[]) { pane(win, G, rect(p, q, g + 0.1, zs - 0.12), 0.11); for (const e of [1, 2]) pane(white, G, rect(p, q, g + ((zs - g) * e) / 3 - 0.03, g + ((zs - g) * e) / 3 + 0.03), 0.17) }
    pane(win, G, arch(c, r - 0.08, zs + 0.06, zs + 0.061, zs + r - 0.04, 8), 0.11); for (const a of [0.3, 0.5, 0.7]) K.bar(white, G, [c, zs + 0.06], on(c, zs, r - 0.08, Math.PI * a), 0.06, 0.11, 0.17, true)
  }

  // ===== mouldings =============================================================
  function eaves(F: Face, z: number, s0: number, s1: number, d = 0.66) {
    fbox(stone, F, s0, s1, z - 0.42, z, 0, d, '')
    if (detail) { const n = Math.round((s1 - s0) / 1.15); for (const i of range(n)) { const c = s0 + ((s1 - s0) * (i + 0.5)) / n; fbox(stone, F, c - 0.16, c + 0.16, z - 0.66, z - 0.42, 0, d * 0.62, 'kt') } }
  }
  const frieze = (F: Face, s0: number, s1: number) => {
    fbox(stone, F, s0, s1, GS + 12.2, GS + 12.85, 0, 0.14, 'k'); if (!detail) return
    const n = Math.round((s1 - s0) / 0.9); for (const i of range(n)) { const c = s0 + ((s1 - s0) * (i + 0.5)) / n, e = i % 2 ? 1 : -1; stud(stone, F, [c, GS + 12.52 + 0.1 * e], i % 3 === 2 ? 0.15 : 0.2, 0.14, 0.3); K.bar(stone, F, [c + 0.14, GS + 12.52 + 0.16 * e], [c + (s1 - s0) / n - 0.14, GS + 12.52 - 0.16 * e], 0.12, 0.14, 0.24, true) }
  }
  /** Rusticated brick strip at a corner. */
  const quoin = (F: Face, s0: number, s1: number, z1 = GS + 12.1) => { if (!detail) { fbox(brick, F, s0, s1, GS + 0.6, z1, 0, 0.12, 'kb'); return } const n = 16, h = (z1 - GS - 0.6) / n; for (const i of range(n)) fbox(brick, F, s0, s1, GS + 0.6 + i * h, GS + 0.6 + (i + 0.72) * h, 0, 0.14, 'k') }
  const plinth = (F: Face, s0 = 0, s1 = F.L) => fbox(stone, F, s0, s1, 0, GS + 0.6, 0, 0.1, 'kb')
  const rows = (F: Face, cs: number[], w: number, zs: XY[]) => { for (const c of cs) for (const [a, b] of zs) cross(F, c, GS + a, GS + b, w) }
  /** A half-round roof light standing on a slope that rises k per metre from (z0 at depth 0.6). */
  function eyebrow(F: Face, c: number, z: number, r: number, z0: number, k: number) {
    const dOf = (h: number) => 0.6 - (h - z0) / k, d0 = dOf(z) + 0.05, df = d0 + D(0, 0.1), dr = df + D(0, F === S1 ? 0.06 : 0), n = D(8, 5), p = range(n + 1).map((i: number) => on(c, z, r, (Math.PI * i) / n))
    for (const i of range(n)) { const m = (Math.PI * (i + 0.5)) / n, a = p[i], b = p[i + 1]; poly(roof, [F.P(a[0], a[1], dr), F.P(b[0], b[1], dr), F.P(b[0], b[1], dOf(b[1]) - 0.15), F.P(a[0], a[1], dOf(a[1]) - 0.15)], [F.t[0] * Math.cos(m), F.t[1] * Math.cos(m), Math.sin(m)]) }
    pane(white, F, p, df); const q = r - 0.17
    if (!detail) { pane(win, F, arch(c, q, z + 0.12, z + 0.121, z + q, 4), df + 0.06); return }
    pane(win, F, arch(c, q, z + 0.12, z + 0.121, z + q, 8), d0 + 0.06); band(roof, F, c, z, r - 0.02, r + 0.12, 0, Math.PI, 8, d0 - 0.3, d0 + 0.14, 'e', 0, Math.PI, true)
    fbox(white, F, c - 0.09, c + 0.09, z + 0.1, z + q, d0 + 0.06, d0 + 0.13, 'kbt'); for (const a of [0.25, 0.75]) K.bar(white, F, [c, z + 0.1], on(c, z, q, Math.PI * a), 0.09, d0 + 0.06, d0 + 0.13, true); fbox(stone, F, c - r - 0.1, c + r + 0.1, z - 0.12, z, d0 - 0.2, d0 + 0.2, 'k')
  }
  /** A small gabled dormer of the lower ranges. */
  function dormer(F: Face, c: number) {
    const k = (RF - ER) / 8.9, dOf = (h: number) => 0.6 - (h - ER) / k, d0 = -0.9, zb = ER + (0.6 - d0) * k, w = 0.75, zt = zb + 1.75, zr = zt + 0.45
    const P = F.P
    poly(roof, [P(c - w, zb, d0), P(c + w, zb, d0), P(c + w, zt, d0), P(c, zr, d0), P(c - w, zt, d0)], F.N)
    for (const e of [-1, 1]) { poly(roof, [P(c + e * w, zb, d0), P(c + e * w, zt, d0), P(c + e * w, zt, dOf(zt))], [F.t[0] * e, F.t[1] * e, 0]); const o = D(0.12, 0), u = D(0.15, 0), b = dOf(zr) - 0.1, X = c + e * (w + o), zo = zt - o / 2; poly(roof, [P(X, zo, d0 + u), P(c, zr, d0 + u), P(c, zr, b), P(X, zo, b)], [F.t[0] * e, F.t[1] * e, 2]); if (detail) { poly(roof, [P(X, zo, d0 + u), P(c, zr, d0 + u), P(c, zr - 0.12, d0 + u), P(X, zo - 0.12, d0 + u)], F.N); poly(roof, [P(X, zo - 0.12, d0 + u), P(c, zr - 0.12, d0 + u), P(c, zr - 0.12, b), P(X, zo - 0.12, b)], [-F.t[0] * e, -F.t[1] * e, -2]); poly(roof, [P(X, zo - 0.12, d0 + u), P(X, zo, d0 + u), P(X, zo, b), P(X, zo - 0.12, b)], [F.t[0] * e, F.t[1] * e, 0]) } }
    pane(white, F, rect(c - 0.58, c + 0.58, zb + 0.1, zt - 0.06), d0 + 0.06); if (!detail) { pane(win, F, rect(c - 0.4, c + 0.4, zb + 0.28, zt - 0.22), d0 + 0.12); return }
    for (const e of [-1, 1]) { pane(win, F, rect(c + (e < 0 ? -0.48 : 0.06), c + (e < 0 ? -0.06 : 0.48), zb + 0.2, zt - 0.16), d0 + 0.12) }
    for (const e of [-1, 1]) fbox(white, F, c + e * 0.55 - 0.05, c + e * 0.55 + 0.05, zb + 0.1, zt - 0.06, d0, d0 + 0.22, 'ktb')
    for (const e of [1, 2]) pane(white, F, rect(c - 0.5, c + 0.5, zb + 0.1 + e * 0.5, zb + 0.16 + e * 0.5), d0 + 0.18)
  }

  // ===== the old post office: walls ============================================
  const W = face([-34.3, YW], [XC, YW]), s = (x: number) => x + 34.3, C = 2.65 // west front on the station square; axis of the porch
  const S1 = face([XC, YW], [XC, -42.7])
  const R1 = face([38.4, -42.7], [30.4, 0.4]), PV = face([31.5, 0.5], [26.4, 27.3]), R2 = face([25.6, 27.1], [17.2, 70.8]), EP = face([18.1, 70.9], [15.05, 86.4])
  const eIn = 19.5, eB = EP.P(EP.L, 0, -eIn), eA = EP.P(0, 0, -eIn)
  for (const [F, z] of [[W, EV], [S1, EV], [R1, ER], [PV, EV], [R2, ER], [EP, EV]] as [Face, number][]) wall(brick, [F.a[0], F.a[1]], [F.b[0], F.b[1]], 0, z)
  // the returns of the projecting parts
  wall(brick, [XC, -42.7], [36, -42.7], 0, EV); wall(brick, [29, -0.02], [31.5, 0.5], 0, EV); wall(brick, [26.4, 27.3], [23.5, 26.75], 0, EV); wall(brick, [15.5, 70.4], [18.1, 70.9], 0, EV)
  wall(brick, [EP.b[0], EP.b[1]], [eB[0], eB[1]], 0, EV); wall(brick, [-34.3, -52], [-34.3, YW], 0, EV)

  { // west front
    const cx = (i: number) => C + 4.2 * (i - 3), mid = range(7).map((i: number) => s(cx(i))), right = range(5).map((i: number) => s(20.5 + 3.95 * i)), left = range(5).map((i: number) => s(2 * C - 20.5 - 3.95 * i))
    rows(W, [...left, ...right], 2.1, [[1.35, 4.15], [5.4, 7.85], [9.1, 11.55]]); rows(W, mid, 2.0, [[9.1, 11.55]])
    for (const c of [...left, ...right, ...mid.filter((_: number, i: number) => i !== 3)]) oval(W, c, GS + 13.65)
    frieze(W, 0, s(C) - 1.9); frieze(W, s(C) + 1.9, W.L); eaves(W, EV, -0.66, W.L + 0.66); quoin(W, W.L - 1.35, W.L); quoin(W, 0, 1.35); plinth(W)
    for (const x of [-13.75, 19.05]) fbox(roof, W, s(x) - 0.08, s(x) + 0.08, GS + 0.6, EV - 0.7, 0, 0.38, 'kb')
    // the porch block with its terrace
    const V = face([-13.2, YW - 1.8], [18.5, YW - 1.8]), v = (x: number) => x + 13.2
    wall(brick, [-13.2, YW - 1.8], [18.5, YW - 1.8], 0, GS + 9.0); wall(brick, [-13.2, YW], [-13.2, YW - 1.8], 0, GS + 9.0); wall(brick, [18.5, YW - 1.8], [18.5, YW], 0, GS + 9.0)
    fbox(stone, V, -0.3, V.L + 0.3, GS + 8.0, GS + 8.3, -1.8, 0.3, 'k'); fbox(stone, V, -0.08, V.L + 0.08, GS + 9.0, GS + 9.12, -0.35, 0.08, ''); if (detail) fbox(stone, V, -0.14, V.L + 0.14, GS + 7.8, GS + 8.0, -1.8, 0.14, 'k')
    poly(roof, [V.P(0, GS + 8.38, -1.8), V.P(V.L, GS + 8.38, -1.8), V.P(V.L, GS + 8.38, -0.3), V.P(0, GS + 8.38, -0.3)], [0, 0, 1]); poly(brick, [V.P(0, GS + 8.3, -0.3), V.P(V.L, GS + 8.3, -0.3), V.P(V.L, GS + 9.0, -0.3), V.P(0, GS + 9.0, -0.3)], [0, 1, 0])
    for (const [a, b] of [[-13.19, -12.9], [18.2, 18.49]] as XY[]) { box(brick, a, b, YW - 1.5, YW, GS + 8.2, GS + 9.0, 'nb'); box(stone, a - 0.08, b + 0.08, YW - 1.46, YW, GS + 8.95, GS + 9.12, 'n') }
    rows(V, range(7).map((i: number) => v(cx(i))), 2.0, [[5.25, 7.55]]); rows(V, [0, 1, 5, 6].map((i: number) => v(cx(i))), 2.0, [[1.35, 4.15]]); fbox(stone, V, -0.1, V.L + 0.1, 0, GS + 0.72, -1.8, 0.1, 'kb')
    if (detail) for (const i of range(7)) for (const k of [-1, 1]) for (const [z0, z1] of i > 1 && i < 5 ? [[5.0, 7.8]] : [[1.1, 4.4], [5.0, 7.8]]) for (const j of range(4)) { const h = (z1 - z0) / 4; fbox(brick, V, v(cx(i)) + (k < 0 ? -1.45 + (j % 2) * 0.12 : 1.08), v(cx(i)) + (k < 0 ? -1.08 : 1.45 - (j % 2) * 0.12), GS + z0 + j * h, GS + z0 + (j + 0.7) * h, 0, 0.12, 'k') }
    for (const i of [2, 3, 4]) { // rusticated round portals
      const c = v(cx(i)), zs = GS + 2.95, r = 1.0
      if (!detail) { pane(stone, V, arch(c, 1.6, 0, zs, zs + 1.6, 6), 0.14); pane(win, V, arch(c, r, GS + 0.1, zs, zs + r, 5), 0.2); continue }
      const n = 11; for (const j of range(n)) band(stone, V, c, zs, r, j % 2 ? 1.5 : 1.62, (Math.PI * j) / n, (Math.PI * (j + 1)) / n, 1, 0, j % 2 ? 0.24 : 0.34, '')
      for (const k of [-1, 1]) for (const j of range(6)) { const h = (zs - GS) / 6, w = j > 1 && j % 2 ? 1.5 : 1.66; fbox(stone, V, c + (k < 0 ? -w : r), c + (k < 0 ? -r : w), GS + j * h, GS + (j + 1) * h, 0, j > 1 && j % 2 ? 0.24 : 0.34, j ? 'kb' : 'kbt') }
      pane(roof, V, arch(c, r, GS, zs, zs + r, 8), 0.06); pane(win, V, arch(c, r - 0.12, zs + 0.1, zs + 0.101, zs + r - 0.12, 8), 0.12); for (const k of [-1, 1]) pane(win, V, rect(c + (k < 0 ? -0.78 : 0.12), c + (k < 0 ? -0.12 : 0.78), GS + 1.0, zs - 0.15), 0.12)
    }
    arms(W, s(C))
  }
  /** Coat of arms on the frieze: an eagle shield between two standing men, a child above, a console below. Blocked out only. */
  function arms(F: Face, c: number) {
    const Z = (z: number) => GS + z, L = (a: V3, b: V3, r0: number, r1: number) => limb(stone, F.P(c + a[0], Z(a[1]), a[2]), F.P(c + b[0], Z(b[1]), b[2]), r0, r1, D(5, 4)), B = (x: number, z: number, d: number, r: number, k = 1) => { const P = F.P(c + x, 0, d); ball(stone, P[0], P[1], Z(z), r, D(6, 4), k) }
    plate(stone, F, [[c - 1.05, Z(12.3)], [c, Z(11.75)], [c + 1.05, Z(12.3)], [c + 1.05, Z(14.6)], [c - 1.05, Z(14.6)]], 0, 0.42)
    for (const k of [-1, 1]) {
      fbox(stone, F, c + k * 1.45 - 0.3, c + k * 1.45 + 0.3, Z(12.1), Z(12.75), 0, 0.7, 'k')
      if (!detail) { L([k * 1.45, 12.75, 0.4], [k * 1.42, 14.6, 0.42], 0.24, 0.34); B(k * 1.38, 14.95, 0.45, 0.2, 1.2); continue }
      L([k * 1.55, 12.75, 0.42], [k * 1.52, 13.85, 0.42], 0.12, 0.19); L([k * 1.33, 12.75, 0.5], [k * 1.37, 13.85, 0.46], 0.12, 0.19); L([k * 1.44, 13.75, 0.44], [k * 1.42, 14.7, 0.44], 0.25, 0.33); L([k * 1.42, 14.65, 0.44], [k * 1.4, 14.9, 0.46], 0.13, 0.1); B(k * 1.38, 15.0, 0.48, 0.17, 1.25)
      L([k * 1.7, 14.6, 0.44], [k * 1.82, 14.05, 0.42], 0.12, 0.09); L([k * 1.82, 14.05, 0.42], [k * 1.72, 13.6, 0.55], 0.09, 0.07); L([k * 1.15, 14.6, 0.5], [k * 0.8, 14.45, 0.6], 0.12, 0.08)
      for (const j of range(5)) fbox(stone, F, c + k * (0.32 + j * 0.13) - 0.06, c + k * (0.32 + j * 0.13) + 0.06, Z(12.75 - 0.05 * (4 - j) + 0.1), Z(14.2 - j * 0.03), 0.42, 0.54 - j * 0.015, 'kt') // feathers
      L([k * 0.16, 14.1, 0.5], [k * 0.85, 14.3, 0.5], 0.12, 0.08); L([k * 0.1, 13.2, 0.5], [k * 0.38, 12.4, 0.5], 0.13, 0.05); L([k * 0.35, 12.1, 0.3], [k * 0.95, 12.0, 0.35], 0.2, 0.14); B(k * 0.62, 11.95, 0.45, 0.16)
    }
    if (detail) { L([0, 13.1, 0.5], [0, 14.1, 0.52], 0.2, 0.25); L([0, 14.1, 0.5], [-0.06, 14.5, 0.55], 0.12, 0.1); L([-0.06, 14.48, 0.55], [-0.3, 14.42, 0.6], 0.09, 0.03); L([0, 13.1, 0.48], [0, 12.35, 0.46], 0.12, 0.2); fbox(stone, F, c - 0.24, c + 0.24, Z(11.55), Z(12.05), 0, 0.62, 'k'); L([-0.4, 14.95, 0.5], [0.35, 14.9, 0.5], 0.2, 0.16); B(-0.28, 15.2, 0.5, 0.15) }
    fbox(stone, F, c - 0.75, c + 0.75, Z(14.6), Z(14.78), 0, 0.6, 'k')
  }

  { // the corner's side on An der Weide, with a pedimented door
    const cs = [3.35, 8.25, 13.15]; rows(S1, cs, 1.75, [[5.4, 7.85], [9.1, 11.55]]); rows(S1, [cs[0], cs[2]], 1.75, [[1.35, 4.15]]); for (const c of cs) oval(S1, c, GS + 13.65, 2.0)
    frieze(S1, 0, S1.L); eaves(S1, EV, -0.66, S1.L + 0.66); quoin(S1, 0, 1.35); quoin(S1, S1.L - 1.35, S1.L); plinth(S1)
    const c = cs[1]; pane(win, S1, rect(c - 0.65, c + 0.65, GS + 0.1, GS + 3.4), 0.16); for (const k of [-1, 1]) fbox(stone, S1, c + (k < 0 ? -1.1 : 0.65), c + (k < 0 ? -0.65 : 1.1), GS, GS + 3.5, 0, 0.3, 'kb'); plate(stone, S1, [[c - 1.35, GS + 3.4], [c + 1.35, GS + 3.4], [c + 1.35, GS + 3.72], [c, GS + 4.45], [c - 1.35, GS + 3.72]], 0, 0.36); if (detail) { const P = S1.P(c, 0, 0.36); ball(stone, P[0], P[1], GS + 3.85, 0.22, 6); fbox(white, S1, c - 0.65, c + 0.65, GS + 2.3, GS + 2.42, 0.16, 0.24, 'k'); fbox(white, S1, c - 0.05, c + 0.05, GS + 0.1, GS + 3.4, 0.16, 0.24, 'ktb') }
  }
  for (const R of [R1, R2]) { // the two lower ranges: shop arches, two rows of lights, ten dormers
    const n = 13, cs = range(n).map((i: number) => 1.75 + ((R.L - 3.5) * i) / (n - 1)); rows(R, cs, 1.75, [[5.4, 7.7], [8.95, 11.25]]); cs.forEach((c: number, i: number) => shop(R, c, R === R1 && i === 11))
    eaves(R, ER, 0, R.L, 0.61); plinth(R); for (const i of range(10)) dormer(R, 2.4 + ((R.L - 4.8) * i) / 9)
    if (detail) { for (const i of range(4)) stud(stone, R, [cs[1 + i * 3] + 1.65, GS + 8.25], 0.3, 0, 0.22); fbox(roof, R, R.L / 2 + 1.6, R.L / 2 + 1.76, GS + 0.6, ER - 0.7, 0, 0.38, 'kb') }
  }
  { // the middle pavilion over the yard gate
    const L = PV.L, cs = range(7).map((i: number) => 2.7 + ((L - 5.4) * i) / 6); rows(PV, cs, 1.75, [[9.1, 11.55]]); rows(PV, [cs[0], cs[1], cs[5], cs[6]], 1.75, [[5.4, 7.85]]); for (const c of cs) oval(PV, c, GS + 13.65, 1.8)
    frieze(PV, 0, L); eaves(PV, EV, -0.66, L + 0.66); quoin(PV, 0, 1.3); quoin(PV, L - 1.3, L); for (const k of [0, 1]) plinth(PV, k ? L / 2 + 5.6 : 0, k ? L : L / 2 - 5.6)
    const g = [L / 2 - 5.2, L / 2 + 5.2]; pane(win, PV, rect(g[0], g[1], GS, GS + 4.4), 0.06); fbox(white, PV, g[0] - 0.3, g[1] + 0.3, GS + 4.4, GS + 4.75, 0, 0.52, 'k'); for (const q of [g[0] - 0.15, L / 2, g[1] + 0.15]) fbox(roof, PV, q - 0.25, q + 0.25, 0, q === L / 2 ? GS + 8.4 : GS + 4.4, 0, 0.32, 'kb')
    fbox(stone, PV, L / 2 - 3.6, L / 2 + 3.6, GS + 4.95, GS + 6.1, 0, 0.2, 'k'); for (const k of [-1, 1]) fbox(stone, PV, L / 2 + k * 2.0 - 1.45, L / 2 + k * 2.0 + 1.45, GS + 6.1, GS + 8.0, 0, 0.2, 'kb'); for (const k of [-1, 1]) pane(win, PV, rect(L / 2 + k * 2.0 - 1.1, L / 2 + k * 2.0 + 1.1, GS + 6.35, GS + 7.75), 0.26)
    if (detail) { for (const k of [-3, -1.5, 1.5, 3]) fbox(roof, PV, L / 2 + k * 1.3 - 0.06, L / 2 + k * 1.3 + 0.06, GS, GS + 4.4, 0.06, 0.16, 'ktb'); fbox(roof, PV, g[0], g[1], GS + 3.0, GS + 3.12, 0.06, 0.16, 'klr'); for (const k of [-1, 1]) fbox(stone, PV, L / 2 + k * 5.35 - 0.7, L / 2 + k * 5.35 + 0.7, 0, GS + 1.2, 0, 0.45, 'kb') }
  }
  { // the east pavilion
    const L = EP.L, cs = [3.0, L / 2, L - 3.0]; rows(EP, cs, 1.75, [[1.35, 4.15], [5.4, 7.85], [9.1, 11.55]]); for (const c of cs) oval(EP, c, GS + 13.65, 2.0)
    frieze(EP, 0, L); eaves(EP, EV, -0.66, L + 0.66); quoin(EP, 0, 1.35); quoin(EP, L - 1.35, L); plinth(EP)
    const E = face([EP.b[0], EP.b[1]], [eB[0], eB[1]]); eaves(E, EV, 0, E.L, 0.66); if (detail) frieze(E, 0, E.L)
  }

  // ===== roofs =================================================================
  { // hipped roof of the west wing
    const y0 = YW - 0.65, y2 = -42.05, x0 = -34.95, x1 = XC + 0.65, ry = -51.1, r0 = -27.5, r1 = 32.5, k = (RD - EV) / (y2 - ry), yb = ry + (RD - RF + 0.1) / k
    poly(roof, [[x0, y0, EV], [x1, y0, EV], [r1, ry, RD], [r0, ry, RD]], [0, -1, 1]); poly(roof, [[x1, y0, EV], [x1, y2, EV], [r1, ry, RD]], [1, 0, 1])
    poly(roof, [[x0, y0, EV], [r0, ry, RD], [r0 - ((RD - RF + 0.1) / (RD - EV)) * (r0 - x0), yb, RF - 0.1], [x0, yb, EV]], [-1, 0, 1])
    poly(roof, [[r0, ry, RD], [r1, ry, RD], [x1, y2, EV], [30, y2, EV], [30, yb, RF - 0.1], [r0 - 2.4, yb, RF - 0.1]], [0, 1, 1])
    poly(roof, [[x1, y0, EV], [x1, y2, EV], [XC, y2, EV], [XC, y0, EV]], [0, 0, -1]); poly(roof, [[x0, y0, EV], [-34.3, y0, EV], [-34.3, yb, EV], [x0, yb, EV]], [0, 0, -1]); poly(roof, [[30, -42.7, EV], [XC, -42.7, EV], [XC, y2, EV], [30, y2, EV]], [0, 0, -1])
    const sl = (RD - EV) / (ry - y0); for (const x of [-20, -12.55, -5.1, 2.45, 9.9, 17.35, 24.8]) eyebrow(W, s(x), 19.4, 1.4, EV, sl)
    const sh = (RD - EV) / (x1 - r1); eyebrow(S1, 8.1, 19.4, 1.1, EV, sh)
    if (detail) { limb(roof, [r0, ry, RD], [r1, ry, RD], 0.16, 0.16, 4); for (const [a, b] of [[[x0, y0, EV], [r0, ry, RD]], [[x1, y0, EV], [r1, ry, RD]], [[x1, y2, EV], [r1, ry, RD]]] as [V3, V3][]) limb(roof, a, b, 0.14, 0.14, 4) }
  }
  for (const R of [R1, R2]) slope(R, [[R === R1 ? -1.6 : -3, ER, 0.6], [R.L + 3, ER, 0.6], [R.L + (R === R1 ? 6.5 : 6), RF, -8.3], [R === R1 ? -7 : -6.5, RF, -8.3]])
  { // pavilion over the gate: hipped, with a flat cap towards the yard
    const L = PV.L, a = 7.4, b = L - 8.8, d = -9.3, e = -13.4, P = PV
    slope(P, [[-0.65, EV, 0.65], [L + 0.65, EV, 0.65], [b, RD, d], [a, RD, d]]); slope(P, [[-0.65, EV, 0.65], [a, RD, d], [a, RD, e], [-0.65, EV, e]], 1, -1); slope(P, [[L + 0.65, EV, 0.65], [b, RD, d], [b, RD, e], [L + 0.65, EV, e]], 1, 1)
    poly(roof, [P.P(a, RD, d), P.P(b, RD, d), P.P(b, RD, e), P.P(a, RD, e)], [0, 0, 1]); poly(roof, [P.P(-0.65, EV, e), P.P(L + 0.65, EV, e), P.P(b, RD, e), P.P(a, RD, e)], [-P.N[0], -P.N[1], 0])
    for (const c of [7.7, 13.3, 18.9]) eyebrow(P, c, 18.9, 1.05, EV, (RD - EV) / 9.95)
    for (const q of [-0.65, L - 1.35]) poly(roof, [P.P(q, EV, 0.65), P.P(q + 2, EV, 0.65), P.P(q + 2, EV, -3), P.P(q, EV, -3)], [0, 0, -1])
  }
  { // east pavilion: hip to the street, ridge running back
    const P = EP, L = P.L, m = L / 2, d = -8.6
    slope(P, [[-0.65, EV, 0.65], [L + 0.65, EV, 0.65], [m, RD, d]]); slope(P, [[-0.65, EV, 0.65], [m, RD, d], [m, RD, -eIn], [-0.65, EV, -eIn]], 1, -1); slope(P, [[L + 0.65, EV, 0.65], [m, RD, d], [m, RD, -eIn], [L + 0.65, EV, -eIn]], 1, 1)
    poly(brick, [P.P(-0.65, EV, -eIn), P.P(L + 0.65, EV, -eIn), P.P(m, RD, -eIn)], [-P.N[0], -P.N[1], 0]); wall(brick, [eB[0], eB[1]], [eA[0], eA[1]], 0, EV)
    poly(roof, [P.P(L, EV, 0.65), P.P(L + 0.65, EV, 0.65), P.P(L + 0.65, EV, -eIn), P.P(L, EV, -eIn)], [0, 0, -1]); poly(roof, [P.P(-0.65, EV, 0.65), P.P(0, EV, 0.65), P.P(0, EV, -eIn), P.P(-0.65, EV, -eIn)], [0, 0, -1])
    eyebrow(P, m, 19.1, 0.85, EV, (RD - EV) / 9.25)
  }

  // ===== the building of the 1980s behind: flat roofs, courts, track front =======
  const CT = 18.5 + LG, xq = -3.4, qe = EP.P(8.6, 0, -eIn), yq = qe[1], q1 = R1.P(-7, 0, -8.3), q2 = R1.P(R1.L + 6.4, 0, -8.3), q3 = R2.P(-6.4, 0, -8.3), q4 = R2.P(R2.L + 5.9, 0, -8.3)
  const court: XY[] = [[-16, -43.2], [11, -43.2], [11, -33], [7.8, -29.6], [2.4, -29.6], [2.1, 5.4], [-3.5, 23], [4.1, 23], [4.1, 34.7], [-16, 34.7]]
  const flatTop: XY[] = [[XT, -52.9], [-28.6, -52.9], [-28.6, -50.2], [32, -50.2], [q1[0], q1[1]], [q2[0], q2[1]], [q3[0], q3[1]], [q4[0], q4[1]], [qe[0], yq], [xq, yq], [xq, 68.6], [4.4, 68.6], [4.4, YP], [XT, YP], [XT, 5.9], [-32.3, 5.9], [-32.3, -15.2], [XT, -15.2]]
  for (const t of triangulate(flatTop, [court])) poly(roof, t.map(([x, y]: XY): V3 => [x, y, RF]), [0, 0, 1])
  for (const t of triangulate(court)) poly(stone, t.map(([x, y]: XY): V3 => [x, y, CT]), [0, 0, 1])
  court.forEach((a: XY, i: number) => { const b = court[(i + 1) % court.length]; wall(buff, b, a, CT, RF); if (detail) { const F = face(b, a); fbox(stone, F, 0, F.L, RF, RF + 0.18, -0.35, 0.06, '') } })
  // terrace open to the tracks and light court at the party wall
  poly(stone, [[XT, -15.2, CT], [-32.3, -15.2, CT], [-32.3, 5.9, CT], [XT, 5.9, CT]], [0, 0, 1]); wall(buff, [-32.3, 5.9], [-32.3, -15.2], CT, RF); wall(buff, [XT, 5.9], [-32.3, 5.9], CT, RF); wall(buff, [-32.3, -15.2], [XT, -15.2], CT, RF)
  poly(roof, [[xq, YP, CT], [4.4, YP, CT], [4.4, 68.6, CT], [xq, 68.6, CT]], [0, 0, 1]); wall(buff, [4.4, YP], [xq, YP], CT, RF); wall(buff, [4.4, 68.6], [4.4, YP], CT, RF); wall(buff, [xq, 68.6], [4.4, 68.6], CT, RF)
  wall(buff, [xq, yq], [xq, YP], 0, RF); wall(buff, [qe[0], yq], [xq, yq], 0, RF); wall(buff, [xq, YP], [xq, 68.6], CT, RF)
  wall(buff, [xq, YP], [XT, YP], 0, RF); wall(buff, [XT, -52.9], [-28, -52.9], 0, RF)
  // glass bridge across the courts
  { const A: XY[] = [[-7.0, CT], [-5, RD - 2], [-3.0, CT]], x0 = -33.9, x1 = 6.3
    for (const [p, q, n] of [[A[0], A[1], -1], [A[1], A[2], 1]] as [XY, XY, number][]) poly(win, [[x0, p[0], p[1]], [x1, p[0], p[1]], [x1, q[0], q[1]], [x0, q[0], q[1]]], [0, n, 0.4]); for (const k of [-1, 1]) poly(win, A.map(([y, z]: XY): V3 => [k > 0 ? x1 : x0, y, z]), [k, 0, 0])
    if (detail) { limb(white, [x0, -5, RD - 2], [x1, -5, RD - 2], 0.1, 0.1, 4); for (const i of range(9)) { const x = -15.6 + (17.4 * i) / 8; for (const [p, q] of [[A[0], A[1]], [A[1], A[2]]] as [XY, XY][]) limb(white, [x, p[0], p[1]], [x, q[0], q[1]], 0.08, 0.08, 4) } } }
  // plant rooms and lift housing
  const block = (p: Part, q: XY[], z0: number, z1: number) => { q.forEach((a: XY, i: number) => wall(p, a, q[(i + 1) % q.length], z0, z1)); for (const t of triangulate(q)) poly(roof, t.map(([x, y]: XY): V3 => [x, y, z1]), [0, 0, 1]) }
  block(stone, [[-34.8, -43.2], [-25.1, -43.2], [-25.1, -22.1], [-34.8, -22.1]], RF, RF + 2.8); block(stone, [[13, -9.1], [20, -8.9], [18.8, 0.8], [13, 0.7]], RF, RF + 2.7)
  block(stone, [[XT + 0.25, 12.1], [-24.8, 12.1], [-24.8, 26.9], [-31.5, 26.9], [-31.5, 34], [-37.4, 34], [-37.4, 37.2], [XT + 0.25, 37.2]], RF, 26 + LG)
  for (const [x, y] of [[2.3, -15.3], [2.3, -22.3], [2.4, -29.6]] as XY[]) lathe(win, x, y, [[1.9, CT], [1.9, RF + 0.1], [0, RF + 2.2]], 4, { flat: true, ph: 0, top: false, bottom: true })
  if (detail) {
    for (const [x, y, z] of [[-41.5, 21, 26 + LG], [-41.5, 15.2, 26 + LG], [-27, 38.3, RF], [-27.5, 32.4, RF], [-37.2, -31, RF], [-37.2, -34.6, RF], [14.2, -47, RF], [27, -45.2, RF]] as V3[]) lathe(stone, x, y, [[0.6, z], [0.6, z + 0.8], [1.2, z + 1.5], [1.2, z + 1.8]], 8)
    const sky: XY[] = [...range(9).map((i: number): XY => [-27.5 + i * 4.45, 42]), ...[36, 33.6, 31.2, 28.5, 25.6, 23, 20.6, 17.4, 14, 11.6, 9, 6.6].map((y: number): XY => [12.2, y]), ...[20.6, 17.4, 14, 11.6, 9, 6.6].map((y: number): XY => [8.4, y]), ...range(9).map((i: number): XY => [20, -28.4 + i * 1.6]), [18, -34], [22.4, -34], [25.8, -38], [14.2, -38], [14.2, -42]]
    for (const [x, y] of sky) box(white, x - 0.55, x + 0.55, y - 0.55, y + 0.55, RF, RF + 0.45, 'b')
    for (const [x, y] of [[-19.5, 16.8], [3.6, 16.6], [7.2, 24.2], [-30, 1]] as XY[]) box(stone, x - 0.9, x + 0.9, y - 1.6, y + 1.6, RF, RF + 1.5, 'b')
  }
  { // track front: buff brick with dark courses, ribbon windows, glazed gallery and canopy
    const T = face([XT, YP], [XT, -52.9]), t = (y: number) => YP - y, G = GT, terr: XY = [t(5.9), t(-15.2)], N = face([XT, -52.9], [-34.3, -52.9])
    for (const [a, b, z] of [[0, terr[0], RF], [terr[0], terr[1], CT + 0.9], [terr[1], T.L, RF]] as V3[]) { pane(buff, T, rect(a, b, 0, z), 0); fbox(stone, T, a, b, z, z + 0.2, -0.35, 0.12, '') }
    poly(buff, [T.P(terr[0], CT, -0.3), T.P(terr[1], CT, -0.3), T.P(terr[1], CT + 0.9, -0.3), T.P(terr[0], CT + 0.9, -0.3)], [1, 0, 0])
    wall(buff, [XT, 37.2], [XT, 12.1], RF + 0.2, 26 + LG); wall(buff, [XT + 0.25, 37.2], [XT, 37.2], RF, 26 + LG); wall(buff, [XT, 12.1], [XT + 0.25, 12.1], RF, 26 + LG); poly(roof, [[XT, 12.1, 26 + LG], [XT + 0.25, 12.1, 26 + LG], [XT + 0.25, 37.2, 26 + LG], [XT, 37.2, 26 + LG]], [0, 0, 1])
    const nb = D(18, 8), h = D(0.42, 0.75); for (const i of range(nb)) { const z = G + 0.9 + ((RF - G - 2.0) * i) / (nb - 1); if (z + h < CT + 0.8) pane(brick, T, rect(0, T.L, z, z + h), 0.06); else for (const [a, b] of [[0, terr[0]], [terr[1], T.L]] as XY[]) pane(brick, T, rect(a, b, z, z + h), 0.06); pane(brick, N, rect(0, N.L, z, z + h), 0.06) }
    const lights = (c: number, z0: number, z1: number, w: number, n: number) => { pane(stone, T, rect(c - w / 2, c + w / 2, z0, z1), 0.12); const u = (w - 0.2) / n; for (const i of range(D(n, 1))) pane(win, T, rect(c - w / 2 + 0.1 + D(u, 0) * i + 0.05, c - w / 2 + 0.1 + D(u * (i + 1), w - 0.2) - 0.05, z0 + 0.18, z1 - 0.18), 0.18) }
    for (const y of [45, 39, 32.4, 25.4, 18.4, 11.4, 4.6, -2.3, -9.2, -16.2, -23.6, -31]) { lights(t(y), G + 4.9 + 3.9, G + 4.9 + 7.6, y > 35 ? 3.2 : 5.2, y > 35 ? 2 : 4); if (y > -10) lights(t(y), G + 4.9, G + 7.4, y > 35 ? 2 : 3.2, 2); lights(t(y), G + 0.8, G + 3.0, 3.2, 3); if (detail) { fbox(white, T, t(y) - 2.7, t(y) + 2.7, G + 9.75, G + 9.85, 0.5, 0.58, ''); fbox(stone, T, t(y) - 2.7, t(y) + 2.7, G + 8.65, G + 8.75, 0, 0.6, 'k'); for (const j of range(6)) fbox(white, T, t(y) - 2.68 + j * 1.06, t(y) - 2.62 + j * 1.06, G + 8.75, G + 9.75, 0.5, 0.58, 'tb') } }
    for (const y of [-18.8, -21.9, -25.1, -29.2, -32.5, -37, -40.3]) lights(t(y), RF - 3.6, RF - 1.4, 1.7, 2); for (const y of [32, 27, 22, 17]) lights(t(y), RF - 3.2, RF - 1.6, 1.2, 1)
    // glazed gallery above the canopy, wrapping the corner
    const g0 = t(-12), g1 = T.L; fbox(win, T, g0, g1 + 0.01, G + 4.2, G + 6.6, 0, 1.6, 'kb'); fbox(roof, T, g0 - 0.2, g1 + 0.3, G + 6.6, G + 6.95, 0, 1.9, 'k'); fbox(roof, T, g0 - 0.1, g1 + 0.1, G + 4.0, G + 4.3, 0, 1.75, 'k')
    const ng = D(17, 7); for (const i of range(ng)) { const c = g0 + 0.1 + ((g1 - g0 - 0.2) * i) / (ng - 1); pane(white, T, rect(c - 0.08, c + 0.08, G + 4.3, G + 6.6), 1.66) }
    // canopy on struts
    for (const [a, b] of [[-0, T.L]] as XY[]) { poly(roof, [T.P(a, G + 4.0, 0), T.P(b, G + 4.0, 0), T.P(b, G + 3.4, 2.1), T.P(a, G + 3.4, 2.1)], [T.N[0], T.N[1], 3]); poly(roof, [T.P(a, G + 3.8, 0), T.P(b, G + 3.8, 0), T.P(b, G + 3.2, 2.1), T.P(a, G + 3.2, 2.1)], [0, 0, -1]); poly(roof, [T.P(a, G + 3.2, 2.1), T.P(b, G + 3.2, 2.1), T.P(b, G + 3.4, 2.1), T.P(a, G + 3.4, 2.1)], T.N); for (const q of [a, b]) poly(roof, [T.P(q, G + 3.8, 0), T.P(q, G + 3.2, 2.1), T.P(q, G + 3.4, 2.1), T.P(q, G + 4.0, 0)], [0, q === a ? 1 : -1, 0]) }
    if (detail) for (const i of range(15)) { const c = 1 + ((T.L - 2) * i) / 14; limb(stone, T.P(c, G + 2.4, 0), T.P(c, G + 3.35, 1.7), 0.07, 0.07, 4) }
    // the lattice sign near the corner
    const l0 = t(-43.1), l1 = t(-48.3); for (const i of range(D(9, 5))) { const n = D(8, 4), c = l0 + ((l1 - l0) * i) / n, z = RF - 5.2 + (4.4 * i) / n; fbox(buff, T, c - 0.09, c + 0.09, RF - 5.2, RF - 0.8, 0.5, 0.7, D('', 'k')); fbox(buff, T, l0, l1, z - 0.09, z + 0.09, 0.56, 0.76, D('', 'k')) }; for (const c of [l0 + 1, l1 - 1]) fbox(roof, T, c - 0.1, c + 0.1, RF - 2, RF - 1.8, 0, 0.5, 'k'); pane(roof, T, rect(l0, l1, RF - 5.2, RF - 0.8), 0.48)
    if (detail) { fbox(win, T, t(29.6) - 0.9, t(29.6) + 0.9, G + 4.9, G + 11.6, 0, 1.1, 'k'); lathe(roof, XT - 0.55, 29.6, [[1.1, G + 11.6], [0, G + 12.9]], 4, { flat: true, ph: Math.PI / 4, top: false }) }
    // narrow side towards the square, and the glass pavilion in the corner
    pane(stone, N, rect(4.2, 5.6, RF - 4.6, RF - 0.9), 0.12); pane(win, N, rect(4.35, 5.45, RF - 4.45, RF - 1.05), 0.18); pane(stone, N, rect(5.6, 9.2, G + 7.4, G + 11), 0.12); pane(win, N, rect(5.8, 9.0, G + 7.6, G + 10.8), 0.18)
    const bx = [-42.4, -34.5], by = [-57.8, -52.9]; box(win, bx[0], bx[1], by[0], by[1], G + 0.4, G + 3.2, 'tbn'); { const z = G + 3.2, o = 0.4, A: V3[] = [[bx[0] - o, by[0] - o, z], [bx[1], by[0] - o, z], [bx[1], by[1], z], [bx[0] - o, by[1], z]], r: V3 = [bx[0] + 2, by[1], z + 1.6], q: V3 = [bx[1], by[1], z + 1.6]; poly(roof, [A[0], A[1], q, r], [0, -1, 1]); poly(roof, [A[3], A[0], r], [-1, 0, 1]); poly(roof, A, [0, 0, -1]); poly(roof, [A[1], A[2], q], [1, 0, 0]) }
    box(stone, bx[0] - 0.1, bx[1] + 0.1, by[0] - 0.1, by[1], 0, G + 0.5, 'bn'); const nm = D(8, 4); for (const i of range(nm)) { const x = bx[0] + 0.1 + ((bx[1] - bx[0] - 0.2) * i) / (nm - 1); pane(white, face([0, by[0]], [1, by[0]]), rect(x - 0.06, x + 0.06, G + 0.5, G + 3.2), 0.06) }
  }

  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [S(brick, finish('brick', 0x8c6757)), S(stone, finish('limestone', 0xb7b09e)), S(roof, finish('roof-tile', 0x7c7168)), S(win, PALETTE.window), S(white, finish('white-enamel', 0xe9e7df)), S(buff, finish('buff-brick', 0xa37e61))].filter((p: { part: Part }) => p.part.triangles > 0)
}
if (import.meta.main) await save('bremen-postamt-5', build)
