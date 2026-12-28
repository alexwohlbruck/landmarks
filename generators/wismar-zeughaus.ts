/**
 * Zeughaus (Altes Zeughaus), Wismar: the arsenal the Swedish crown built in
 * 1700-01 to plans given to Erik Dahlbergh, now the city library. One long
 * plastered block of two storeys and nine axes under a hipped tile roof. The
 * court side (south-east) has wide horizontal windows of the 1934-35 rebuilding
 * and a rusticated portal under the arms of Charles XII; the street side
 * (north-west) has a gabled centre bay of 1869.
 *
 * Model frame: x along the building to the north-east, y to the street
 * (bearing 319.5), z up, metres; anchor 11.4578942, 53.8933150 (the OSM
 * outline's centroid); z = 0 is the lowest ground, on the street side (1.4 m
 * a.s.l., DGM). The court lies about 0.5 m higher.
 *
 * Sources
 * - OpenStreetMap, way 94239856 (outline, name), (c) OpenStreetMap contributors, ODbL.
 *   It covers exactly this one building but is 0.4-0.7 m short at the west end
 *   and leaves out the street side's centre bay.
 * - (c) GeoBasis-DE/M-V: DOM1 1 m surface model and DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; 20 cm orthophoto,
 *   .../adv_dop ; the cadastre's building outline, .../alkis_wms
 * - Wikidata Q439771; Wikipedia (de), "Altes Zeughaus Wismar" (dates, nine axes,
 *   the 1869 centre bay, the hall of 15 x 60 m, the arms of 1995).
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), all opened:
 *   "Zeughaus Wismar.JPG", DerJoshi, CC BY-SA 3.0 (court side, square on)
 *   "Zeughaus Wismar (1).JPG", "(3).JPG", "(4).JPG", "(5).JPG", Northside, CC BY-SA 3.0
 *   "Zeughaus.jpg", Skarpskalle, CC BY-SA 3.0
 *   "WappenSchweden.jpg" (the court arms), Meleagros, CC BY-SA 3.0
 *   "Wappen Zeughaus.jpg" (the street gable), Ollemarkeagle, CC BY 3.0
 *   "2023 Blick von St. Georgen (2).jpg" (roof from the south), Klaus Bärwinkel, CC BY-SA 4.0
 *   "Aerial image of Wismar (view from the south).jpg", Carsten Steger, CC BY-SA 4.0
 *
 * Look-only, NOT used for any shape or colour (not licensed for reuse): "2018_03
 * Wismar", enbodenumer, Flickr 40991523981, CC BY-NC-SA 2.0, and a photo on
 * visit-mv.com ("Zeughaus & Stadtbibliothek"), both of the street side; a photo
 * of the court side on wismar.m-vp.de. They show that the real street side is
 * richer than this model (shutters, window heads, a rusticated centre bay).
 *
 * Measured: the plan and the centre bay (cadastre), ridge 16.9, eave 9.0, the
 * kick at the foot of the roof and the 14 dormers' places (DOM, orthophoto).
 * Scaled from the licensed photos: everything on the court side (axes at 6.65,
 * 12.9, 19.25 and 25.6 m, fitted with the perspective of "(4)" and "(1)") and
 * the street gable with its tympanum, arms and dentil cornice.
 * The street side below the gable has no openly licensed photo, so it is kept
 * plain: two storeys of nine axes and a portal bay with lisenes, a rectangular
 * portal frame and a triangular gable are published (Wikipedia); the axes and
 * storey heights are taken over from the court side; the windows' square shape,
 * the portal's size and the lisenes' width are invented stand-ins.
 * Doubt: no photo shows the two end walls, so they are blank.
 * Left out: the flagpoles, the free-standing steel sign, which are not part of
 * the building, and the monogram on the court arms. No night photo was found:
 * only the windows and glazed doors glow.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type MaterialSpec, Part, type V3, writeGlb } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]

const HX = 31.2, HY = 8.18 // half the plan
const RX = 3.1, RD = 0.35 // the street side's centre bay: half width, projection
const COURT = 0.5
const AXES = [6.65, 12.9, 19.25, 25.6].flatMap((x: number) => [x, -x])
const LOW: XY = [1.8, 3.55], UPP: XY = [5.25, 7.05] // the two storeys' windows
// the roof
const OUT = 0.47, EAVE = 9.0, KY = 6.3, KX = 30, KZ = 10.6, HIP = 23.6, RIDGE = 16.9
const roofZ = (y: number): number => (y < KY ? RIDGE - ((RIDGE - KZ) / KY) * y : EAVE + ((HY + OUT - y) * (KZ - EAVE)) / (HY + OUT - KY))

function build(detail: boolean) {
  const plaster = new Part(), trim = new Part(), tile = new Part(), dark = new Part(), win = new Part(), gold = new Part()
  const blue = new Part(), red = new Part(), pale = new Part() // the arms' colours
  const door = win // the glazed doors share the windows' material
  const hi = <T>(a: T, b: T): T => (detail ? a : b)

  /** A planar convex polygon, its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a: V3, i: number) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const p = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < p.length - 1; i++) part.tri(p[0], p[i], p[i + 1])
  }
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

  /** A wall's frame: s from its left end seen from outside, d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const dir = (u: number, h: number, d = 0): V3 => [t[0] * u + o[0] * d, t[1] * u + o[1] * d, h]
    const flat = (part: Part, pts: XY[], d = 0) => poly(part, pts.map(([s, h]: XY) => P(s, h, d)), dir(0, 0, 1))
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0) => flat(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d)
    /** A convex outline standing out of the wall from d0 to d1; `skip` leaves out edges. */
    const solid = (part: Part, pts: XY[], d1: number, d0 = 0, skip: number[] = []) => {
      flat(part, pts, d1)
      const c: XY = [pts.reduce((v: number, p: XY) => v + p[0], 0) / pts.length, pts.reduce((v: number, p: XY) => v + p[1], 0) / pts.length]
      pts.forEach((p: XY, i: number) => {
        if (skip.includes(i)) return
        const q = pts[(i + 1) % pts.length], e: XY = [q[1] - p[1], p[0] - q[0]]
        const k = e[0] * (p[0] - c[0]) + e[1] * (p[1] - c[1]) < 0 ? -1 : 1
        poly(part, [P(...p, d0), P(...q, d0), P(...q, d1), P(...p, d1)], dir(k * e[0], k * e[1]))
      })
    }
    /** A box on the wall; `skip` leaves out hidden sides (b, r, t, l). */
    const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, skip = '', d0 = 0) =>
      solid(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d, d0, ['b', 'r', 't', 'l'].flatMap((c: string, i: number) => (skip.includes(c) ? [i] : [])))
    /** A cushion with sloping sides, for relief. */
    const boss = (part: Part, s: number, h: number, rx: number, ry: number, d0: number, d1: number, n = 8, k = 0.6, turn = 0) => {
      const ring = (f: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + 0.5)) / n + turn; return [s + rx * f * Math.cos(a), h + ry * f * Math.sin(a)] })
      const a = ring(1), b = ring(k)
      flat(part, b, d1)
      a.forEach((p: XY, i: number) => { const j = (i + 1) % n; poly(part, [P(...p, d0), P(...a[j], d0), P(...b[j], d1), P(...b[i], d1)], dir(p[0] + a[j][0] - 2 * s, p[1] + a[j][1] - 2 * h, 0.5 * (rx + ry))) })
    }
    return { L, P, dir, flat, quad, solid, block, boss }
  }
  type Face = ReturnType<typeof face>

  /** A moulding right round the block, mitred at the corners. */
  function ring(part: Part, z0: number, z1: number, d: number, top = true) {
    const c = (k: number): XY[] => [[-HX - k, -HY - k], [HX + k, -HY - k], [HX + k, HY + k], [-HX - k, HY + k]]
    const a = c(0), b = c(d), n: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]], v = (p: XY, z: number): V3 => [p[0], p[1], z]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      poly(part, [v(b[i], z0), v(b[j], z0), v(b[j], z1), v(b[i], z1)], [...n[i], 0])
      poly(part, [v(a[i], z0), v(a[j], z0), v(b[j], z0), v(b[i], z0)], DOWN)
      if (top) poly(part, [v(a[i], z1), v(a[j], z1), v(b[j], z1), v(b[i], z1)], UP)
    }
  }

  const court = face([-HX, -HY], [HX, -HY]), east = face([HX, -HY], [HX, HY])
  const street = face([HX, HY], [-HX, HY]), west = face([-HX, HY], [-HX, -HY])
  const cs = (x: number) => x + HX, ss = (x: number) => HX - x

  // ===== Walls, entablature, plinth, quoins ==================================
  for (const f of [court, east, street, west]) f.quad(plaster, 0, f.L, 0, EAVE - 0.1)
  ring(trim, 7.5, 7.82, 0.14)
  ring(trim, 7.82, 7.98, 0.26)
  ring(trim, 8.5, 8.72, 0.3, false)
  ring(trim, 8.72, EAVE - 0.12, OUT - 0.07, false)
  court.block(plaster, 0, cs(-2.6), 0, COURT + 0.45, 0.07, 'b'); court.block(plaster, cs(2.6), court.L, 0, COURT + 0.45, 0.07, 'b')
  for (const f of [court]) for (const end of [0, 1]) { // only the court side's corners are photographed
    const z0 = COURT + 0.45
    const q = (w: number, a: number, b: number, d: number, skip: string) => (end ? f.block(trim, f.L - w, f.L, a, b, d, skip + 'r') : f.block(trim, 0, w, a, b, d, skip + 'l'))
    if (!detail) q(0.95, z0, 7.5, 0.08, 'bt')
    else for (let i = 0, n = 13, h = (7.5 - z0) / n; i < n; i++) q(i % 2 ? 0.8 : 1.05, z0 + i * h + 0.04, z0 + (i + 1) * h - 0.04, 0.1, '')
  }
  /** The dentil blocks under the cornice. */
  const dentils = (f: Face, s0: number, s1: number, d0: number, step = 0.62) => {
    const n = Math.round((s1 - s0) / step)
    for (let i = 0; i < n; i++) { const s = s0 + ((s1 - s0) * (i + 0.5)) / n; f.block(trim, s - 0.13, s + 0.13, 8.3, 8.5, d0 + 0.26, 't', d0) }
  }
  if (detail) {
    dentils(court, 0.2, court.L - 0.2, 0); dentils(east, 0.2, east.L - 0.2, 0); dentils(west, 0.2, west.L - 0.2, 0)
    dentils(street, 0.2, ss(RX) - 0.1, 0); dentils(street, ss(-RX) + 0.1, street.L - 0.2, 0)
  }
  /** The pairs of small lights in the frieze over every other axis. */
  for (const x of [-19.25, -6.65, 6.65, 19.25]) {
    const f = court, s = cs(x)
    f.block(trim, s - 0.68, s + 0.68, 7.98, 8.5, 0.28, 'bt')
    for (const k of [-1, 1]) f.quad(win, s + k * 0.29 - 0.19, s + k * 0.29 + 0.19, 7.99, 8.49, 0.34)
  }

  // ===== The court side ======================================================
  for (const x of AXES) for (const [z0, z1] of [LOW, UPP]) {
    const s = cs(x), w = 1.75
    court.block(dark, s - w, s + w, z0, z1, 0.06)
    if (detail) {
      // two wide lights, each with a narrow outer one, and the two glazing bars across
      for (const [a, b] of [[-w + 0.1, -1.12], [-1.04, -0.05], [0.05, 1.04], [1.12, w - 0.1]]) court.quad(win, s + a, s + b, z0 + 0.1, z1 - 0.1, 0.12)
      for (const k of [0.3, 0.75]) court.block(dark, s - w + 0.1, s + w - 0.1, z0 + (z1 - z0) * k - 0.03, z0 + (z1 - z0) * k + 0.03, 0.18, 'lr', 0.12)
    } else for (const k of [-1, 1]) court.quad(win, s + k * 0.86 - 0.76, s + k * 0.86 + 0.76, z0 + 0.12, z1 - 0.12, 0.12)
    court.block(plaster, s - w - 0.45, s + w + 0.45, z1 + 0.05, z1 + 0.18, 0.3)
    if (detail && z0 === LOW[0]) for (const k of [-1, 1]) court.block(dark, s + k * 1.55 - 0.05, s + k * 1.55 + 0.05, 4.05, 4.65, 0.08)
  }
  {
    // the portal: rusticated piers, flat arch, entablature, and the arms under a curved hood
    const c = cs(0), g = COURT
    for (const k of [-1, 1]) {
      const n = hi(8, 1), h = 3.35 / n, a = k < 0 ? c - 2.6 : c + 1.33, b = a + 1.27
      court.block(trim, a, b, 0, g + 3.35, 0.14, 'bt')
      if (detail) for (let i = 0; i < n; i++) {
        court.block(plaster, a + (k < 0 ? 0 : 0.6), b - (k < 0 ? 0.6 : 0), g + i * h + 0.04, g + (i + 1) * h - 0.04, 0.3, '', 0.14)
        court.block(trim, a + (k < 0 ? 0.72 : i % 2 ? 0 : 0.12), b - (k < 0 ? (i % 2 ? 0 : 0.12) : 0.72), g + i * h + 0.04, g + (i + 1) * h - 0.04, 0.22, '', 0.14)
      }
    }
    court.block(trim, c - 1.33, c + 1.33, g + 3.0, g + 3.35, 0.14, 'lrt')
    court.quad(dark, c - 1.33, c + 1.33, 0, g + 3.0, 0.06)
    for (const k of hi([-0.95, -0.32, 0.32, 0.95], [-0.64, 0.64])) court.quad(door, c + k - hi(0.26, 0.53), c + k + hi(0.26, 0.53), g + 0.12, g + 2.3, 0.12)
    court.quad(door, c - 1.2, c + 1.2, g + 2.42, g + 2.9, 0.12)
    for (const z of hi([0.65, 1.2, 1.75], [])) court.block(dark, c - 1.22, c + 1.22, g + z - 0.03, g + z + 0.03, 0.18, 'lr', 0.12)
    court.block(plaster, c - 2.6, c + 2.6, g + 3.35, g + 4.05, 0.22, 'b')
    poly(plaster, [court.P(c - 2.6, g + 3.35, 0), court.P(c + 2.6, g + 3.35, 0), court.P(c + 2.6, g + 3.35, 0.22), court.P(c - 2.6, g + 3.35, 0.22)], DOWN)
    // keystone and, close up, the flared voussoirs
    court.solid(trim, [[c - 0.2, g + 2.95], [c + 0.2, g + 2.95], [c + 0.32, g + 4.05], [c - 0.32, g + 4.05]], 0.36, 0.14, [2])
    if (detail) for (const k of [-1, 1]) for (let i = 1; i <= 3; i++) {
      const a = (q: number) => c + k * (0.28 + 0.36 * (i - 1) + q), t = 0.1 * i
      court.solid(trim, [[a(0.02), g + 3.0], [a(0.32), g + 3.0], [a(0.32 + t), g + 3.45], [a(0.02 + t * 0.7), g + 3.45]], 0.3, 0.14)
    }
    court.block(plaster, c - 2.85, c + 2.85, g + 4.05, g + 4.22, 0.42)
    court.block(dark, c - 2.95, c + 2.95, g + 4.22, g + 4.36, 0.52)
    // the hood: straight shoulders and a segmental middle over a pale field
    const z = g + 4.36, n = hi(10, 6), R = 1.5, rise = 0.62, rr = (R * R + rise * rise) / (2 * rise), a0 = Math.asin(R / rr)
    const arc = (r: number, i: number): XY => { const a = -a0 + (2 * a0 * i) / n; return [c + (rr + r) * Math.sin(a), z + 1.05 + rise - rr + (rr + r) * Math.cos(a)] }
    const top = Array.from({ length: n + 1 }, (_: unknown, i: number) => arc(0, n - i))
    court.flat(plaster, [[c - R, z], [c + R, z], ...top], 0.1)
    for (const k of [-1, 1]) {
      poly(plaster, [court.P(c + k * R, z, 0), court.P(c + k * R, z + 1.05, 0), court.P(c + k * R, z + 1.05, 0.1), court.P(c + k * R, z, 0.1)], court.dir(k, 0))
      court.block(trim, k < 0 ? c - 1.95 : c + R, k < 0 ? c - R : c + 1.95, z + 0.95, z + 1.15, 0.36)
    }
    for (let i = 0; i < n; i++) court.solid(trim, [arc(-0.06, i), arc(-0.06, i + 1), arc(0.2, i + 1), arc(0.2, i)], 0.36, 0, [1, 3].filter((e: number) => (e === 1 ? i < n - 1 : i > 0)))
    // the arms of Charles XII: a crowned gilt cartouche on a blue shield, the gilt double C of his
    // monogram on it, blue flags and dark cannon barrels either side
    const A = z + 0.52
    /** A thin ring standing on a face: the monogram's letters drawn as one loop. */
    const ring = (f: typeof court, part: Part, s: number, h: number, rx: number, ry: number, t: number, d0: number, d1: number, n = 12) => {
      for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
        const at = (r: number, u: number): XY => [s + (rx + r) * Math.cos(u), h + (ry + r) * Math.sin(u)]
        f.solid(part, [at(-t, a), at(-t, b), at(0, b), at(0, a)], d1, d0)
      }
    }
    court.boss(gold, c, A, 0.46, 0.5, 0.1, 0.24, hi(12, 8), 0.82)
    court.boss(blue, c, A, 0.32, 0.36, 0.24, 0.31, hi(12, 8), 0.8)
    court.solid(gold, [[c - 0.3, A + 0.5], [c + 0.3, A + 0.5], [c + 0.46, A + 0.86], [c, A + 1.06], [c - 0.46, A + 0.86]], 0.28, 0.1)
    for (const k of [-1, 1]) {
      court.solid(blue, [[c + k * 0.5, A - 0.2], [c + k * 0.56, A + 0.28], [c + k * 1.2, A + 0.42], [c + k * 1.05, A - 0.05]], 0.18, 0.1)
      court.solid(dark, [[c + k * 0.48, A - 0.48], [c + k * 0.52, A - 0.3], [c + k * 1.08, A - 0.12], [c + k * 1.06, A - 0.28]], 0.2, 0.1)
    }
    if (detail) {
      court.solid(red, [[c - 0.24, A + 0.62], [c + 0.24, A + 0.62], [c + 0.34, A + 0.82], [c, A + 0.96], [c - 0.34, A + 0.82]], 0.32, 0.28) // the crown's cap
      for (const k of [-1, 0, 1]) court.boss(gold, c + k * 0.3, A + 0.92 - Math.abs(k) * 0.1, 0.09, 0.09, 0.28, 0.38, 6)
      for (const k of [-1, 1]) { ring(court, gold, c + k * 0.05, A, 0.17, 0.13, 0.035, 0.31, 0.35); court.boss(gold, c + k * 0.42, A - 0.4, 0.14, 0.14, 0.1, 0.22, 6) }
    }
  }
  if (detail) for (const x of [-16.1, 16.1]) court.block(dark, cs(x) - 0.06, cs(x) + 0.06, 0, 8.72, 0.42, 'bt', 0.3)
  if (detail) for (const x of [-16.1, 16.1]) poly(dark, [court.P(cs(x) - 0.06, 0, 0.3), court.P(cs(x) + 0.06, 0, 0.3), court.P(cs(x) + 0.06, 8.72, 0.3), court.P(cs(x) - 0.06, 8.72, 0.3)], court.dir(0, 0, -1))

  // ===== The street side =====================================================
  /** A plain stand-in: no open photo shows these windows. */
  const plainWindow = (s: number, [z0, z1]: XY, d: number) => {
    street.block(dark, s - 0.95, s + 0.95, z0, z1, d + 0.06, '', d)
    for (const k of hi([-1, 1], [0])) street.quad(win, s + k * 0.45 - hi(0.38, 0.83), s + k * 0.45 + hi(0.38, 0.83), z0 + 0.12, z1 - 0.12, d + 0.12)
  }
  for (const x of AXES) for (const z of [LOW, UPP]) plainWindow(ss(x), z, 0)
  {
    const c = ss(0), l = c - RX, r = c + RX, sides = (part: Part, a: number, b: number, z0: number, z1: number, d0: number, d1: number) => {
      for (const [s, k] of [[a, -1], [b, 1]]) poly(part, [street.P(s, z0, d0), street.P(s, z1, d0), street.P(s, z1, d1), street.P(s, z0, d1)], street.dir(k, 0))
    }
    street.quad(plaster, l, r, 0, EAVE, RD); sides(plaster, l, r, 0, EAVE, 0, RD)
    // plain lisenes, and the entablature breaking forward
    for (const k of [-1, 1]) { const a = k < 0 ? l : r - 0.9; street.block(trim, a, a + 0.9, 0, 7.5, RD + 0.12, 'bt', RD) }
    const mould = (z0: number, z1: number, d: number) => { street.block(trim, l - d, r + d, z0, z1, RD + 0.08 + d, '', 0) }
    mould(7.5, 7.82, 0.12); mould(7.82, 7.98, 0.24); mould(8.5, 8.72, 0.28); mould(8.72, EAVE + 0.02, 0.5)
    for (const k of [-1, 1]) street.block(trim, k < 0 ? l : r - 0.9, k < 0 ? l + 0.9 : r, 7.98, 8.5, RD + 0.16, 'bt', RD)
    if (detail) dentils(street, l + 1.1, r - 1.1, RD, 0.58)
    plainWindow(c, UPP, RD)
    // the portal in its rectangular frame
    for (const k of [-1, 1]) street.block(trim, k < 0 ? c - 1.75 : c + 1.25, k < 0 ? c - 1.25 : c + 1.75, 0, 3.1, RD + 0.14, 'bt', RD)
    street.block(trim, c - 1.75, c + 1.75, 3.1, 3.6, RD + 0.14, '', RD)
    street.quad(dark, c - 1.25, c + 1.25, 0, 3.1, RD + 0.06)
    for (const k of [-1, 1]) street.quad(door, c + k * 0.58 - 0.5, c + k * 0.58 + 0.5, 0.12, 2.98, RD + 0.12)
    // the gable: tympanum, raking cornice, gilt arms, and its own metal roof
    const G = 11.55, m = 0.7, w = (G - EAVE) / m, z = EAVE + 0.02
    street.flat(plaster, [[c - w + 0.4, z], [c + w - 0.4, z], [c, G - 0.28]], RD + 0.1)
    for (const k of [-1, 1]) {
      const p = (x: number, dz: number, d: number): V3 => street.P(c + k * x, G - m * x - dz, d)
      const lw = w - 0.05, fr = RD + 0.6, inn = RD + 0.1, n: V3 = street.dir(k * m, 1)
      poly(trim, [p(0, 0.1, fr), p(lw, 0.1, fr), p(lw - 0.75, 0.1 + 0.45, fr), p(0, 0.55, fr)], street.dir(0, 0, 1))
      poly(trim, [p(0, 0.55, fr), p(lw - 0.75, 0.55, fr), p(lw - 0.75, 0.55, inn), p(0, 0.55, inn)], [-n[0], -n[1], -n[2]])
      // the roof, back to where it meets the main slope
      const X = k * -1, q = (x: number, y: number): V3 => [X * x, y, G - m * x]
      const f = HY + RD + 0.68, back = (x: number): number => { const h = G - m * x; return h > KZ ? ((RIDGE - h) * KY) / (RIDGE - KZ) : HY + OUT - ((h - EAVE) * (HY + OUT - KY)) / (KZ - EAVE) }
      const kx = (G - KZ) / m
      poly(dark, [q(0, f), q(w, f), q(w, back(w)), q(kx, KY), q(0, back(0))], [X * m, 0, 1])
      poly(dark, [p(0, 0, RD + 0.68), p(w, 0, RD + 0.68), p(w, 0.1, RD + 0.68), p(0, 0.1, RD + 0.68)], street.dir(0, 0, 1))
      poly(dark, [p(0, 0.1, RD + 0.68), p(w, 0.1, RD + 0.68), p(w, 0.1, fr), p(0, 0.1, fr)], [-n[0], -n[1], -n[2]])
      // the raking eave is closed at its foot down to the cornice
      poly(trim, [p(w, 0.0, RD + 0.6), p(w, 0.0, -0.4), p(w, 0.1, -0.4), p(w, 0.1, RD + 0.6)], street.dir(k, 0))
    }
    // the gable's arms: a gilt frame round two oval shields, the right one Wismar's red and white
    // bars, the left one the bull's head beside the bars, pale blue scrolls either side, a mask on top
    const A = 9.75, F = RD + 0.1
    street.solid(gold, [[c - 0.72, A - 0.4], [c + 0.72, A - 0.4], [c + 0.74, A + 0.08], [c + 0.52, A + 0.3], [c - 0.52, A + 0.3], [c - 0.74, A + 0.08]], F + 0.06, F)
    street.solid(gold, [[c - 0.26, A + 0.28], [c + 0.26, A + 0.28], [c + 0.26, A + 0.52], [c - 0.26, A + 0.52]], F + 0.06, F)
    for (const k of [-1, 1]) street.boss(pale, c + k * 0.55, A - 0.06, 0.15, 0.24, F + 0.06, F + 0.1, hi(8, 6), 0.8)
    for (const k of [-1, 1]) {
      street.boss(gold, c + k * 0.2, A - 0.06, 0.2, 0.27, F + 0.06, F + 0.12, hi(12, 8), 0.88)
      street.boss(k > 0 ? red : trim, c + k * 0.2, A - 0.06, 0.15, 0.21, F + 0.12, F + 0.17, hi(12, 8), 0.95)
    }
    if (detail) {
      for (const [s0, s1] of [[0.1, 0.3], [-0.2, -0.08]] as XY[]) for (const h of [-0.12, 0.04]) street.block(s0 > 0 ? trim : red, c + s0, c + s1, A + h - 0.04, A + h + 0.03, F + 0.21, '', F + 0.17)
      street.boss(dark, c - 0.28, A - 0.04, 0.06, 0.08, F + 0.17, F + 0.22, 6) // the bull's head
      street.boss(pale, c, A + 0.4, 0.09, 0.09, F + 0.06, F + 0.12, 6) // the mask
    }
  }

  // ===== Roof ================================================================
  const EX = HX + OUT, EY = HY + OUT
  for (const k of [-1, 1]) {
    poly(tile, [[-KX, k * KY, KZ], [KX, k * KY, KZ], [HIP, 0, RIDGE], [-HIP, 0, RIDGE]], [0, k, 1])
    poly(tile, [[-EX, k * EY, EAVE], [EX, k * EY, EAVE], [KX, k * KY, KZ], [-KX, k * KY, KZ]], [0, k, 1])
    poly(tile, [[k * KX, -KY, KZ], [k * KX, KY, KZ], [k * HIP, 0, RIDGE]], [k, 0, 1])
    poly(tile, [[k * EX, -EY, EAVE], [k * EX, EY, EAVE], [k * KX, KY, KZ], [k * KX, -KY, KZ]], [k, 0, 1])
    poly(dark, [[-EX, k * EY, EAVE], [EX, k * EY, EAVE], [EX, k * EY, EAVE - 0.12], [-EX, k * EY, EAVE - 0.12]], [0, k, 0])
    poly(dark, [[k * EX, -EY, EAVE], [k * EX, EY, EAVE], [k * EX, EY, EAVE - 0.12], [k * EX, -EY, EAVE - 0.12]], [k, 0, 0])
    poly(dark, [[-EX, k * EY, EAVE - 0.12], [EX, k * EY, EAVE - 0.12], [EX, k * HY, EAVE - 0.12], [-EX, k * HY, EAVE - 0.12]], DOWN)
    poly(dark, [[k * EX, -HY, EAVE - 0.12], [k * EX, HY, EAVE - 0.12], [k * HX, HY, EAVE - 0.12], [k * HX, -HY, EAVE - 0.12]], DOWN)
  }
  /** Capping tiles along a ridge or hip. */
  const cap = (p: V3, q: V3) => {
    const d: XY = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), n: XY = [(-d[1] / l) * 0.2, (d[0] / l) * 0.2]
    for (const s of [-1, 1]) poly(tile, [[p[0], p[1], p[2] + 0.16], [q[0], q[1], q[2] + 0.16], [q[0] + s * n[0], q[1] + s * n[1], q[2] - 0.14], [p[0] + s * n[0], p[1] + s * n[1], p[2] - 0.14]], [s * n[0], s * n[1], 0.15])
  }
  if (detail) {
    cap([-HIP, 0, RIDGE], [HIP, 0, RIDGE])
    for (const a of [-1, 1]) for (const b of [-1, 1]) { cap([a * HIP, 0, RIDGE], [a * KX, b * KY, KZ]); cap([a * KX, b * KY, KZ], [a * EX, b * EY, EAVE]) }
  }
  /** A glazed dormer whose own tiled roof runs back into the slope. */
  const dormer = (x: number, k: number, yf: number, h: number) => {
    const w = 1.2, z0 = roofZ(yf) - 0.05, z1 = z0 + h, m = 0.25, s = (RIDGE - KZ) / KY, yb = (RIDGE - z1 - m * yf) / (s - m), zb = RIDGE - s * yb
    const v = (a: number, y: number, z: number): V3 => [x + a, k * y, z], out: V3 = [0, k, 0]
    poly(dark, [v(-w, yf, z0), v(w, yf, z0), v(w, yf, z1), v(-w, yf, z1)], out)
    for (const q of [-1, 1]) {
      const kink = yf > KY && yb < KY ? [v(q * w, KY, KZ)] : []
      poly(dark, [v(q * w, yf, z0), v(q * w, yf, z1), v(q * w, yb, zb), ...kink], [q, 0, 0])
      const g = q * 0.55
      poly(win, [v(g - 0.46, yf + 0.06, z0 + 0.2), v(g + 0.46, yf + 0.06, z0 + 0.2), v(g + 0.46, yf + 0.06, z1 - 0.2), v(g - 0.46, yf + 0.06, z1 - 0.2)], out)
      if (detail) for (const b of [0.45, 0.72]) {
        const c = z0 + h * b
        poly(dark, [v(g - 0.46, yf + 0.12, c - 0.03), v(g + 0.46, yf + 0.12, c - 0.03), v(g + 0.46, yf + 0.12, c + 0.03), v(g - 0.46, yf + 0.12, c + 0.03)], out)
        poly(dark, [v(g - 0.46, yf + 0.12, c + 0.03), v(g + 0.46, yf + 0.12, c + 0.03), v(g + 0.46, yf + 0.06, c + 0.03), v(g - 0.46, yf + 0.06, c + 0.03)], UP)
        poly(dark, [v(g - 0.46, yf + 0.12, c - 0.03), v(g + 0.46, yf + 0.12, c - 0.03), v(g + 0.46, yf + 0.06, c - 0.03), v(g - 0.46, yf + 0.06, c - 0.03)], DOWN)
      }
    }
    // roof slab with a small dark edge
    const W = w + 0.12, F = yf + 0.22, t = 0.12, zf = z1 - m * 0.22, y2 = yb - t / (s - m), z2 = RIDGE - s * y2
    poly(tile, [v(-W, F, zf + t), v(W, F, zf + t), v(W, y2, z2), v(-W, y2, z2)], [0, k * m, 1])
    poly(dark, [v(-W, F, zf), v(W, F, zf), v(W, F, zf + t), v(-W, F, zf + t)], out)
    poly(dark, [v(-W, F, zf), v(W, F, zf), v(W, yb, zb), v(-W, yb, zb)], DOWN)
    for (const q of [-1, 1]) poly(dark, [v(q * W, F, zf), v(q * W, F, zf + t), v(q * W, y2, z2), v(q * W, yb, zb)], [q, 0, 0])
  }
  for (const k of [-1, 1]) {
    for (const x of [-19.6, -6.6, 6.6, 19.6]) dormer(x, k, 7.7, 1.85)
    for (const x of [-13.2, 0, 13.2]) dormer(x, k, 4.45, 1.8)
  }
  /** A roof light lying on the steep part of a long slope (k = 1 street, -1 court). */
  const light = (x: number, k: number, y: number, w: number, h: number) => {
    const s = (RIDGE - KZ) / KY, l = Math.hypot(1, s), N = [k * s / l, 1 / l], p = (a: number, t: number, d: number): V3 => [x + a, k * (y + t / l) + N[0] * d, RIDGE - s * (y + t / l) + N[1] * d]
    const a = w / 2, b = h / 2
    poly(dark, [p(-a, -b, 0.1), p(a, -b, 0.1), p(a, b, 0.1), p(-a, b, 0.1)], [0, k * s, 1])
    poly(dark, [p(-a, b, 0), p(a, b, 0), p(a, b, 0.1), p(-a, b, 0.1)], [0, k, -s]); poly(dark, [p(-a, -b, 0), p(a, -b, 0), p(a, -b, 0.1), p(-a, -b, 0.1)], [0, -k, s])
    for (const q of [-1, 1]) poly(dark, [p(q * a, -b, 0), p(q * a, b, 0), p(q * a, b, 0.1), p(q * a, -b, 0.1)], [q, 0, 0])
  }
  light(22.6, -1, 4.9, 1.0, 2.4); light(25.6, -1, 5.3, 2.9, 1.2)
  if (detail) for (const k of [-1, 1]) for (const x of [-16.5, -9.9, -3.3, 3.3, 9.9, 16.5]) light(x, k, 4.0, 0.6, 0.6)

  return { plaster, trim, tile, dark, win, gold, blue, red, pale }
}

const MATERIALS: Record<string, MaterialSpec> = {
  plaster: finish('zeughaus-plaster', 0xc9ccd0),
  trim: finish('zeughaus-cream', 0xf1e8cf),
  tile: finish('zeughaus-tile', 0xc9745a),
  dark: finish('zeughaus-slate', 0x5f6975),
  win: PALETTE.window,
  gold: finish('zeughaus-gilt', 0xdcb454),
  blue: finish('zeughaus-arms-blue', 0x34508a),
  red: finish('zeughaus-arms-red', 0xa8463f),
  pale: finish('zeughaus-arms-pale-blue', 0x98a6ba),
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail)
  const list = Object.entries(parts as Record<string, Part>).map(([k, part]: [string, Part]) => ({ part, material: MATERIALS[k] }))
  const glb = writeGlb('wismar-zeughaus', list)
  const file = join(import.meta.dir, '..', 'models', `wismar-zeughaus${detail ? '.detail' : ''}.glb`)
  writeFileSync(file, glb)
  console.log(file, list.reduce((n: number, p: { part: Part }) => n + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
}
