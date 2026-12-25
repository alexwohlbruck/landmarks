/**
 * Karstadt-Stammhaus, Wismar: the department store on the corner of Lübsche
 * Straße and Krämerstraße, built in 1907 and opened in 1908 to plans by Johannes
 * Busch, beside the shop where Rudolph Karstadt had started in 1881. A steel
 * frame with a sandstone pier front, four bays to the south and six to the
 * east, turns the corner in a quarter circle over the recessed entrance; hipped
 * tile mansard with ten zinc dormers.
 *
 * Model frame: x across to Krämerstraße, y along it to the north (bearing
 * 356.86), z up, metres; anchor 11.4646933, 53.8924248 (the OSM outline's
 * centroid); z = 0 is the lowest ground, at the north-east corner (9.3 m a.s.l.
 * DGM). The corner lies 1.45 m higher and the south-west end 1.8 m.
 *
 * Sources
 * - OpenStreetMap, way 189516139 (outline, 4 levels, wikidata Q102112124), (c)
 *   OpenStreetMap contributors, ODbL. One building; the cadastre agrees to 0.3 m
 *   apart from two light wells at the back. Lübsche Straße 3 next door, which
 *   the store also uses, is a separate house and is not modelled.
 * - (c) GeoBasis-DE/M-V: DOM1 1 m surface model and DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; 20 cm orthophoto,
 *   .../adv_dop ; the cadastre's building outline, .../alkis_wms
 * - Wikipedia (de), "Rudolph-Karstadt-Platz 1 (Wismar)" (dates, architect, steel
 *   frame, red tiles since 1941); on the store's future, Nordkurier, 22 July and
 *   18 December 2026; city portal wismar.m-vp.de (founded 1881, the
 *   historic office on the ground floor).
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), all opened:
 *   "Wismar-2026-09-msu-1-9269.jpg", "Wismar-2026-09-msu-1-9230.jpg" (dusk),
 *     Matthias Süßen, CC BY-SA 4.0
 *   "Wismar-LübscheStraße1-1-Bubo.jpg", Bubo, CC BY-SA 3.0
 *   "Wismar Karstadt 27.jpg", J.-H. Janßen, CC BY-SA 4.0; "MKr14881 Karstadt-Stammhaus
 *     (Wismar).jpg", Martin Kraft, CC BY-SA 4.0; "WikiDACH Oktober2015 msu-1157.jpg", CC BY-SA 3.0
 *   "Wismar Karstadt.jpg", "Karstadt-Stammhaus.JPG", CC BY-SA 3.0
 *   "Wismar Karstadt (01) 2006-09-28.JPG", CC BY-SA 2.5
 *   "Wismar 2010-Karstadt-Stammhaus- by-RaBoe-028.jpg", CC BY-SA 3.0 de
 *   "Aerial image of Wismar (view from the south).jpg", Carsten Steger, CC BY-SA 4.0
 *   (authors in the catalog entry's references)
 *
 * Measured: the plan (OSM, cadastre); ridge 28.9, the mansard's break at 23.4, the
 * valley and hips, the flat roofs and the stack at the back (DOM, orthophoto); dormer places.
 * Solved from "MKr14881" with a camera fitted to the plan (10 pier positions, 0.8 px
 * rms): the corner's radius, every storey height and the gutter at 20.45, which agrees
 * within 0.5 m at both ends and the corner. Scaled from photos: piers, windows,
 * shop fronts, cornice, dormers.
 * Estimated: the depth of the entrance recess.
 * Left out: all shop lettering and logos (the fascias are plain), the flagpole on
 * the ridge, snow guards, and the moulding on each pier beyond one step.
 * Doubt: no photo shows the walls to the yard or above the neighbours; they are
 * blank and take the front's stone colour.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type MaterialSpec, Part, type V3, writeGlb } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]

// ===== Plan ==================================================================
const E = 10.71, S = -14.95, W = -12.5, R = 2.45
const CX = E - R, CY = S + R // centre of the rounded corner
const NE = 16.36, NW: XY = [-7.41, 17.71] // the wall to Krämerstraße 4 is not square
const north = (x: number): number => NE + ((E - x) * (NW[1] - NE)) / (E - NW[0])

// ===== Heights above the lowest ground (DOM - 9.32 m) =========================
const SHOP = 6.1, BAND = 7.2, FRIEZE = 19.05, CORN = 19.55, EAVE = 20.45, RIDGE = 28.9
const ROWS: XY[] = [[7.4, 10.6], [11.55, 14.7], [15.85, 19.0]]
const OUT = 0.5 // the gutter's overhang
const BIN = 0.75, BZ = 23.4 // the break of the mansard: inset from the walls, height

// ===== Roof planes: z = a x + b y + c =========================================
type Plane = [number, number, number]
const RDX = 4.2, RDY = -7.55 // the two ridges
const along = (nx: number, ny: number, px: number, py: number, pz: number, s: number): Plane => [nx * s, ny * s, pz - s * (nx * px + ny * py)]
const STEEP = (BZ - EAVE) / (OUT + BIN) // the tiled skirt between the dormers
const sS = along(0, 1, 0, S - OUT, EAVE, STEEP), sE = along(-1, 0, E + OUT, 0, EAVE, STEEP)
const pS = along(0, 1, 0, S + BIN, BZ, (RIDGE - BZ) / (RDY - S - BIN)) // to Lübsche Straße
const pE = along(-1, 0, E - BIN, 0, BZ, (RIDGE - BZ) / (E - BIN - RDX)) // to Krämerstraße
const pW = along(1, 0, W, 0, 22.7, (RIDGE - 22.7) / (-5.3 - W)) // the hip over No. 3
const pB = along(0, -1, 0, RDY, RIDGE, 0.63) // behind the south ridge
const pV = along(1, 0, RDX, 0, RIDGE, 1.0) // behind the east ridge
const pN = along(0, -1, 0, NE, 22.6, (RIDGE - 22.6) / (NE - 9.3)) // the hip over No. 4
const at = (p: Plane, x: number, y: number): number => p[0] * x + p[1] * y + p[2]

function build(detail: boolean) {
  const stone = new Part(), tile = new Part(), zinc = new Part(), flatRoof = new Part(), win = new Part()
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
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0) => poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], dir(0, 0, 1))
    /** A box from depth d0 out to d1; `skip` leaves out hidden sides (b, r, t, l, f). `c` chamfers the upright edges. */
    const box = (part: Part, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = '', c = 0) => {
      if (!skip.includes('f')) quad(part, s0 + c, s1 - c, h0, h1, d1)
      for (const [s, k, n] of [[s0, 1, 'l'], [s1, -1, 'r']] as [number, number, string][]) if (!skip.includes(n)) {
        poly(part, [P(s, h0, d0), P(s, h0, d1 - c), P(s, h1, d1 - c), P(s, h1, d0)], dir(-k, 0))
        if (c) poly(part, [P(s, h0, d1 - c), P(s + k * c, h0, d1), P(s + k * c, h1, d1), P(s, h1, d1 - c)], dir(-k, 0, 1))
      }
      for (const [h, v, n] of [[h0, DOWN, 'b'], [h1, UP, 't']] as [number, V3, string][]) if (!skip.includes(n)) {
        poly(part, c ? [P(s0, h, d0), P(s1, h, d0), P(s1, h, d1 - c), P(s1 - c, h, d1), P(s0 + c, h, d1), P(s0, h, d1 - c)] : [P(s0, h, d0), P(s1, h, d0), P(s1, h, d1), P(s0, h, d1)], v)
      }
    }
    return { L, P, dir, quad, box }
  }
  type Face = ReturnType<typeof face>

  /** The street front as a path with its outside on the right, rounded at the corner. */
  const ARC = hi(12, 6)
  const round = (d: number, n = ARC): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = (-90 + (90 * i) / n) * (Math.PI / 180); return [CX + (R + d) * Math.cos(a), CY + (R + d) * Math.sin(a)] })
  const front = (d: number): XY[] => [[W, S - d], ...round(d), [E + d, NE]]
  /** A moulding along the whole front between depths d0 and d1. */
  function band(part: Part, z0: number, z1: number, d0: number, d1: number, skip = '') {
    const a = front(d0), b = front(d1), v = (p: XY, z: number): V3 => [p[0], p[1], z]
    for (let i = 0; i < a.length - 1; i++) {
      const o: V3 = [b[i + 1][1] - b[i][1], b[i][0] - b[i + 1][0], 0]
      poly(part, [v(b[i], z0), v(b[i + 1], z0), v(b[i + 1], z1), v(b[i], z1)], o)
      if (!skip.includes('b')) poly(part, [v(a[i], z0), v(a[i + 1], z0), v(b[i + 1], z0), v(b[i], z0)], DOWN)
      if (!skip.includes('t')) poly(part, [v(a[i], z1), v(a[i + 1], z1), v(b[i + 1], z1), v(b[i], z1)], UP)
    }
    // the ends show only past the side walls' edge
    const c = front(Math.max(d0, 0))
    if (!skip.includes('e') && d1 > 0) for (const [i, n] of [[0, [-1, 0, 0]], [a.length - 1, [0, 1, 0]]] as [number, V3][]) poly(part, [v(c[i], z0), v(b[i], z0), v(b[i], z1), v(c[i], z1)], n)
  }

  // ===== The front: wall plane, plain band, cornice ===========================
  const SET = 0.3 // the windows and spandrels lie this far behind the piers
  band(stone, BAND, CORN, -SET - 0.1, -SET, 'bte')
  band(stone, SHOP, BAND - 0.12, -SET, 0, 't'); band(stone, BAND - 0.12, BAND, -SET, 0.14)
  band(stone, FRIEZE + 0.1, CORN, -SET, -0.05, 't')
  band(stone, CORN, CORN + 0.2, -SET, 0.12, 't'); band(stone, CORN + 0.2, CORN + 0.42, -SET, 0.4, 't')
  band(zinc, CORN + 0.42, EAVE, -SET, OUT, 't')

  const south = face([W, S], [CX, S]), eastF = face([E, CY], [E, NE])
  const SP = south.L / 4, EP = (eastF.L - 0.35) / 6
  const PIER = 1.15
  /** One pier of the upper storeys, with a narrower raised middle close up. */
  const pier = (f: Face, s: number, w = PIER, top = FRIEZE + 0.1) => {
    f.box(stone, s - w / 2, s + w / 2, BAND, top, -SET, 0, 'bt', 0.1)
    if (detail) {
      f.box(stone, s - w / 2 + 0.24, s + w / 2 - 0.24, BAND, top - 0.1, 0, 0.1, 'bt', 0.04)
      f.box(stone, s - w / 2, s + w / 2, top, CORN, -0.05, 0.1, 'bt')
      f.box(stone, s - w / 2 - 0.1, s + w / 2 + 0.1, CORN - 0.55, CORN - 0.28, -0.05, 0.28, '')
      f.box(stone, s - w / 2 - 0.04, s + w / 2 + 0.04, CORN - 0.28, CORN, -0.05, 0.19, 't')
    }
  }
  /** A bay of three tall lights on each of the three floors, divided by two slim posts. */
  const bay = (f: Face, s0: number, s1: number) => {
    const post = 0.42, w = (s1 - s0 - 2 * post - 0.2) / 3
    for (let i = 0; i < 3; i++) {
      const a = s0 + 0.1 + i * (w + post)
      for (const [z0, z1] of ROWS) {
        if (detail) f.box(zinc, a, a + w, z0, z1, -SET, -SET + 0.06, '')
        const e = hi(0.07, 0), d = hi(-SET + 0.12, -SET + 0.06), m = z1 - (z1 - z0) * 0.3
        if (detail) { f.quad(win, a + e, a + w - e, z0 + e, m - 0.05, d); f.quad(win, a + e, a + w - e, m + 0.05, z1 - e, d) } else f.quad(win, a, a + w, z0, z1, d)
      }
      if (i) f.box(stone, a - post, a, BAND, FRIEZE + 0.1, -SET, -0.1, 'bt', 0.06)
    }
    if (detail) for (const [z0] of ROWS) f.box(stone, s0, s1, z0 - 0.16, z0 - 0.02, -SET, -0.16, 'lr')
  }
  const sPier = (i: number): number => (i === 0 ? 0.45 : i === 4 ? south.L - 0.45 : i * SP)
  const ePier = (i: number): number => (i === 0 ? 0.45 : i === 6 ? eastF.L - 0.45 : 0.1 + i * EP)
  for (const [f, n, at0] of [[south, 4, sPier], [eastF, 6, ePier]] as [Face, number, (i: number) => number][]) {
    const half = (i: number): number => (i === 0 || i === n ? 0.45 : PIER / 2)
    for (let i = 0; i <= n; i++) pier(f, at0(i), 2 * half(i))
    for (let i = 0; i < n; i++) bay(f, at0(i) + half(i), at0(i + 1) - half(i + 1))
  }

  // ===== The rounded corner: three curved lights a floor =======================
  {
    const p = (a: number, z: number, d: number): V3 => { const t = ((a - 90) * Math.PI) / 180; return [CX + (R + d) * Math.cos(t), CY + (R + d) * Math.sin(t), z] }
    const nrm = (a: number, u = 0, h = 0, o = 1): V3 => { const t = ((a - 90) * Math.PI) / 180; return [o * Math.cos(t) - u * Math.sin(t), o * Math.sin(t) + u * Math.cos(t), h] }
    const curve = (part: Part, a0: number, a1: number, z0: number, z1: number, d: number) => {
      // the panes follow the same facets as the wall behind them
      const step = 90 / ARC, cuts = [a0, ...Array.from({ length: ARC + 1 }, (_: unknown, i: number) => i * step).filter((c: number) => c > a0 + 0.1 && c < a1 - 0.1), a1]
      const q = (a: number, z: number): V3 => { // a point on the facet, not on the true arc
        const i = Math.min(ARC - 1, Math.floor(a / step + 1e-6)), f = a / step - i, u = p(i * step, z, d), v = p((i + 1) * step, z, d)
        return [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f, z]
      }
      for (let i = 0; i < cuts.length - 1; i++) poly(part, [q(cuts[i], z0), q(cuts[i + 1], z0), q(cuts[i + 1], z1), q(cuts[i], z1)], nrm((cuts[i] + cuts[i + 1]) / 2))
    }
    const lights: XY[] = [[6, 28], [34, 56], [62, 84]]
    for (const [a0, a1] of lights) for (const [z0, z1] of ROWS) {
      const m = z1 - (z1 - z0) * 0.3
      if (detail) { curve(zinc, a0, a1, z0, z1, -SET + 0.06); curve(win, a0 + 1.5, a1 - 1.5, z0 + 0.07, m - 0.05, -SET + 0.12); curve(win, a0 + 1.5, a1 - 1.5, m + 0.05, z1 - 0.07, -SET + 0.12) } else curve(win, a0, a1, z0, z1, -SET + 0.07)
    }
    for (const a of [31, 59]) {
      const b = 3, z0 = BAND, z1 = FRIEZE + 0.1, d = -0.1
      poly(stone, [p(a - b, z0, d), p(a + b, z0, d), p(a + b, z1, d), p(a - b, z1, d)], nrm(a))
      for (const k of [-1, 1]) poly(stone, [p(a + k * b, z0, -SET - 0.05), p(a + k * b, z0, d), p(a + k * b, z1, d), p(a + k * b, z1, -SET - 0.05)], nrm(a, k, 0, 0))
    }
    if (detail) {
      // the modillions under the cornice, round the corner and along both fronts
      for (const a of [9, 27, 45, 63, 81]) {
        const b = 2.6, z0 = CORN - 0.02, z1 = CORN + 0.2
        poly(stone, [p(a - b, z0, 0.34), p(a + b, z0, 0.34), p(a + b, z1, 0.34), p(a - b, z1, 0.34)], nrm(a))
        poly(stone, [p(a - b, z0, 0.06), p(a + b, z0, 0.06), p(a + b, z0, 0.34), p(a - b, z0, 0.34)], DOWN)
        for (const k of [-1, 1]) poly(stone, [p(a + k * b, z0, 0.06), p(a + k * b, z0, 0.34), p(a + k * b, z1, 0.34), p(a + k * b, z1, 0.06)], nrm(a, k, 0, 0))
      }
      for (const f of [south, eastF]) { const n = Math.round(f.L / 0.85); for (let i = 0; i < n; i++) { const s = (f.L * (i + 0.5)) / n; f.box(stone, s - 0.14, s + 0.14, CORN - 0.02, CORN + 0.2, 0.06, 0.34, 't') } }
    }
  }

  // ===== The ground floor: piers, shop fronts, the recessed corner entrance ====
  const SHOPD = -0.45, DEEP = -1.7
  /** A shop front between two piers: plain fascia over a display window. */
  const shop = (f: Face, s0: number, s1: number, g: number) => {
    f.quad(stone, s0, s1, 0, SHOP, SHOPD)
    f.box(zinc, s0 + 0.1, s1 - 0.1, 4.95, 5.95, SHOPD, SHOPD + 0.14)
    f.box(zinc, s0 + 0.1, s1 - 0.1, g + 0.5, 4.85, SHOPD, SHOPD + 0.06)
    if (detail) { const m = (s0 + s1) / 2; for (const [a, b] of [[s0 + 0.2, m - 0.04], [m + 0.04, s1 - 0.2]]) f.quad(win, a, b, g + 0.6, 4.75, SHOPD + 0.12) } else f.quad(win, s0 + 0.2, s1 - 0.2, g + 0.6, 4.75, SHOPD + 0.12)
    f.box(stone, s0, s1, 0, g + 0.4, SHOPD, -0.1, 'blr')
  }
  /** The side openings of the entrance: pale pane over glazed doors, set well back. */
  const porch = (f: Face, s0: number, s1: number, g: number) => {
    f.quad(zinc, s0, s1, 0, SHOP, DEEP)
    f.quad(flatRoof, s0 + 0.12, s1 - 0.12, g + 2.75, SHOP - 0.15, DEEP + 0.08)
    const n = 2, w = (s1 - s0 - 0.24) / n
    for (let i = 0; i < n; i++) f.quad(door, s0 + 0.12 + i * w + 0.06, s0 + 0.12 + (i + 1) * w - 0.06, g + 0.12, g + 2.6, DEEP + 0.08)
    poly(stone, [f.P(s0, SHOP, DEEP), f.P(s1, SHOP, DEEP), f.P(s1, SHOP, -SET), f.P(s0, SHOP, -SET)], DOWN)
  }
  const foot = (f: Face, s0: number, s1: number, d0: number, g: number) => {
    f.box(stone, s0, s1, 0, SHOP, d0, 0, 'bt', 0.1)
    if (detail) f.box(stone, s0 - 0.06, s1 + 0.06, 0, g + 0.75, d0, 0.08, 'b', 0.05)
  }
  for (const [f, n, at0, ground] of [[south, 4, sPier, (s: number) => 1.8 - 0.35 * (s / south.L)], [eastF, 6, ePier, (s: number) => 1.45 * (1 - s / eastF.L)]] as [Face, number, (i: number) => number, (s: number) => number][]) {
    const isS = f === south, open = isS ? 3 : 0 // the bay beside the corner
    const half = (i: number): number => (i === 0 || i === n ? 0.45 : 0.5)
    for (let i = 0; i <= n; i++) {
      const s = at0(i), corner = isS ? i === n : i === 0
      if (corner) continue
      const a = s - half(i), b = s + half(i), next = isS ? i === open : i === open + 1
      foot(f, a, b, next ? DEEP : SHOPD, ground(s))
    }
    for (let i = 0; i < n; i++) {
      const a = at0(i) + half(i), b = at0(i + 1) - half(i + 1), g = ground((a + b) / 2)
      if (i !== open) {
        if (!isS && i === 5) {
          // the narrow end bay: louvre and window over the service door
          f.quad(stone, a, b, 0, SHOP, SHOPD)
          f.box(zinc, a + 0.15, b - 0.15, 4.95, 5.95, SHOPD, SHOPD + 0.14); f.box(zinc, a + 0.15, b - 0.15, 3.0, 4.8, SHOPD, SHOPD + 0.06)
          f.quad(win, a + 0.3, b - 0.3, 3.15, 4.65, SHOPD + 0.12); f.box(zinc, a + 0.15, b - 0.15, 0, 2.75, SHOPD, SHOPD + 0.08, 'b')
        } else shop(f, a, b, g)
        poly(stone, [f.P(a, SHOP, SHOPD), f.P(b, SHOP, SHOPD), f.P(b, SHOP, -SET), f.P(a, SHOP, -SET)], DOWN)
      } else porch(f, a, b, 1.45)
    }
  }
  {
    // the corner: two heavy piers on the fronts and the main doors set straight between them
    const g = 1.45, w = 0.95
    foot(south, south.L - w, south.L, DEEP, g); foot(eastF, 0, w, DEEP, g)
    // close the backs of the piers towards the lobby
    poly(stone, [south.P(south.L - w, 0, DEEP), south.P(south.L, 0, DEEP), south.P(south.L, SHOP, DEEP), south.P(south.L - w, SHOP, DEEP)], south.dir(0, 0, -1))
    poly(stone, [eastF.P(0, 0, DEEP), eastF.P(w, 0, DEEP), eastF.P(w, SHOP, DEEP), eastF.P(0, SHOP, DEEP)], eastF.dir(0, 0, -1))
    const a: XY = [CX - 0.06, S + 0.4], b: XY = [E - 0.4, CY + 0.06], f = face(a, b)
    f.quad(zinc, 0, f.L, 0, SHOP, 0)
    f.quad(flatRoof, 0.3, f.L - 0.3, g + 2.9, SHOP - 0.2, 0.07)
    for (let i = 0; i < 4; i++) { const u = (f.L - 0.6) / 4; f.quad(door, 0.3 + i * u + 0.05, 0.3 + (i + 1) * u - 0.05, g + 0.12, g + 2.75, 0.07) }
    // the soffit of the curved band over the doors
    const arc = round(-SET), c: V3 = [CX, CY, SHOP]
    for (let i = 0; i < arc.length - 1; i++) poly(stone, [c, [...arc[i], SHOP], [...arc[i + 1], SHOP]], DOWN)
    poly(stone, [c, [CX - w, CY, SHOP], [CX - w, S + SET, SHOP], [CX, S + SET, SHOP]], DOWN); poly(stone, [c, [CX, CY + w, SHOP], [E - SET, CY + w, SHOP], [E - SET, CY, SHOP]], DOWN)
  }

  // ===== Roof =================================================================
  /** Clip a plan polygon to where f >= 0. */
  const clip = (q: XY[], f: (x: number, y: number) => number): XY[] => q.flatMap((a: XY, i: number): XY[] => {
    const b = q[(i + 1) % q.length], u = f(...a), v = f(...b), cut: XY[] = u * v < 0 ? [[a[0] + ((b[0] - a[0]) * u) / (u - v), a[1] + ((b[1] - a[1]) * u) / (u - v)]] : []
    return u >= 0 ? [a, ...cut] : cut
  })
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const lay = (part: Part, q: XY[], p: Plane) => {
    const r = q.filter((a: XY, i: number) => { const b = q[(i + 1) % q.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-4 })
    if (r.length > 2) poly(part, r.map(([x, y]: XY): V3 => [x, y, at(p, x, y)]), [-p[0], -p[1], 1])
  }
  const under = (p: Plane, q: Plane) => (x: number, y: number): number => at(q, x, y) - at(p, x, y)
  // the rounded corner: steep facets over the curved gutter, then a fan of facets up to the ridge
  const rim = round(OUT), brk = round(-BIN), J3: V3 = [RDX, RDY, RIDGE]
  const through = (a: V3, b: V3, c: V3): Plane => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], px = -n[0] / n[2], py = -n[1] / n[2]
    return [px, py, a[2] - px * a[0] - py * a[1]]
  }
  const apron: Plane[] = [
    ...rim.slice(0, -1).map((a: XY, i: number): Plane => through([...a, EAVE], [...rim[i + 1], EAVE], [...brk[i], BZ])),
    ...brk.slice(0, -1).map((a: XY, i: number): Plane => through([...a, BZ], [...brk[i + 1], BZ], J3)),
  ]
  const hull: Plane[] = [pS, sS, pE, sE, pW, pN, ...apron]
  const eave: XY[] = [[W, S - OUT], ...rim, [E + OUT, NE]] // convex plan of the roof over both streets
  const lowest = (p: Plane, q: XY[]): XY[] => hull.reduce((r: XY[], o: Plane) => (o === p ? r : clip(r, under(p, o))), q)
  for (const p of [pS, sS]) lay(tile, lowest(p, [...eave.slice(0, -1), [E + OUT, RDY], [W, RDY]]), p)
  for (const p of [pE, sE]) lay(tile, lowest(p, [...eave.slice(1), [RDX, NE], [RDX, S - OUT]]), p)
  for (const p of apron) lay(tile, lowest(p, [[RDX, RDY], [RDX, S - OUT], ...rim, [E + OUT, RDY]]), p)
  const YB = 7.1, XB = -5.1, BOX = 6.6 // the back of the south wing, and the lift blocks' corner
  for (const r of [rect(W, -9.7, S - OUT, 3.3), rect(-9.7, -5.3, S - OUT, YB)]) lay(tile, [pS, sS, pB].reduce((q: XY[], o: Plane) => clip(q, under(pW, o)), r), pW)
  for (const r of [rect(W, -9.7, RDY, 3.3), rect(-9.7, RDX, RDY, YB)]) lay(tile, clip(clip(r, under(pB, pW)), under(pV, pB)), pB)
  lay(tile, clip(clip(rect(XB, RDX, RDY, BOX + 8), under(pB, pV)), under(pV, pN)), pV)
  lay(tile, clip(clip([[-2.4, 9.3], [E + OUT, 9.3], [E + OUT, NE], [E, NE], [-2.4, north(-2.4)]], under(pN, pE)), under(pN, pV)), pN)
  lay(tile, clip(clip([[-2.4, BOX + 8], [RDX, BOX + 8], [RDX, NE], [-2.4, north(-2.4)]], under(pV, pN)), under(pV, pE)), pV)

  if (detail) {
    const cap = (p: V3, q: V3) => {
      const d: XY = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), n: XY = [(-d[1] / l) * 0.18, (d[0] / l) * 0.18]
      for (const s of [-1, 1]) poly(tile, [[p[0], p[1], p[2] + 0.15], [q[0], q[1], q[2] + 0.15], [q[0] + s * n[0], q[1] + s * n[1], q[2] - 0.13], [p[0] + s * n[0], p[1] + s * n[1], p[2] - 0.13]], [s * n[0], s * n[1], 0.15])
    }
    const K: V3 = [-5.3, RDY, RIDGE], M: V3 = [RDX, 9.3, RIDGE], w = W + 0.01, zw = at(pW, w, 0)
    const meet = (p: Plane, q: Plane, z: number): XY => { // where two planes reach height z
      const a = p[0], b = p[1], c = z - p[2], d = q[0], e = q[1], f = z - q[2], k = a * e - b * d
      return [(c * e - b * f) / k, (a * f - c * d) / k]
    }
    cap(K, J3); cap(J3, M); cap(K, [...meet(pS, pW, BZ), BZ]); cap([...meet(pS, pW, BZ), BZ], [...meet(sS, pW, zw), zw]); cap(K, [...meet(pB, pW, zw), zw]); cap(M, [...meet(pE, pN, BZ), BZ]); cap([...meet(pE, pN, BZ), BZ], [...meet(sE, pN, 22.62), 22.62])
    // ridge tiles run along the break of the mansard, and up from both ends of its curve
    const line: V3[] = [[meet(pW, pS, BZ)[0], S + BIN, BZ], ...brk.map((a: XY): V3 => [...a, BZ]), [E - BIN, meet(pN, pE, BZ)[1], BZ]]
    for (let i = 0; i < line.length - 1; i++) cap(line[i], line[i + 1])
    cap(J3, line[1]); cap(J3, line[line.length - 2])
  }

  // ===== Dormers ==============================================================
  /** A zinc dormer on the gutter line with two lights and a small hipped tile roof. */
  const dormer = (f: Face, s: number, p: Plane) => {
    const w = 0.9, z0 = EAVE + 0.15, z1 = 22.85, fr = 0.38, zr = 23.85, k = Math.hypot(p[0], p[1])
    // how far out of the wall the roof stands at height z
    const back = (z: number): number => (z < BZ ? OUT - (z - EAVE) / STEEP : -BIN - (z - BZ) / k)
    const v = (a: number, z: number, d: number): V3 => f.P(s + a, z, d)
    poly(zinc, [v(-w, EAVE, fr), v(w, EAVE, fr), v(w, z1, fr), v(-w, z1, fr)], f.dir(0, 0, 1))
    for (const q of [-1, 1]) {
      poly(zinc, [v(q * w, EAVE + (OUT - fr) * STEEP - 0.1, fr), v(q * w, z1, fr), v(q * w, z1, back(z1) - 0.05)], f.dir(q, 0))
      const g = q * 0.36
      poly(win, [v(g - 0.25, z0 + 0.45, fr + 0.06), v(g + 0.25, z0 + 0.45, fr + 0.06), v(g + 0.25, z1 - 0.25, fr + 0.06), v(g - 0.25, z1 - 0.25, fr + 0.06)], f.dir(0, 0, 1))
    }
    const W2 = w + 0.22, F = fr + 0.25, e = z1, t = 0.14, B = back(e) - 0.05, a0 = F - 0.95, top: V3 = v(0, zr, a0), end: V3 = v(0, zr, back(zr) - 0.05)
    poly(tile, [v(-W2, e + t, F), v(W2, e + t, F), top], f.dir(0, 1, 1))
    for (const q of [-1, 1]) {
      poly(tile, [v(q * W2, e + t, F), top, v(q * W2, e + t, back(e + t) - 0.05)], f.dir(q, 1))
      poly(tile, [top, end, v(q * W2, e + t, back(e + t) - 0.05)], f.dir(q, 1))
      poly(zinc, [v(q * W2, e, F), v(q * W2, e + t, F), v(q * W2, e + t, back(e + t) - 0.05), v(q * W2, e, B)], f.dir(q, 0))
    }
    poly(zinc, [v(-W2, e, F), v(W2, e, F), v(W2, e + t, F), v(-W2, e + t, F)], f.dir(0, 0, 1))
    poly(zinc, [v(-W2, e, F), v(W2, e, F), v(W2, e, B), v(-W2, e, B)], DOWN)
  }
  for (const x of [-9.4, -4.55, 0.4, 5.3]) dormer(south, x - W, pS)
  for (const y of [-10.4, -5.65, -1.0, 3.75, 8.4, 12.9]) dormer(eastF, y - CY, pE)

  // ===== The back: party walls, yard walls, lift blocks =======================
  const zTop = (x: number, y: number): number => Math.max(Math.min(at(pS, x, y), at(sS, x, y), at(pW, x, y), at(pB, x, y)), Math.min(at(pE, x, y), at(sE, x, y), at(pV, x, y), at(pN, x, y)))
  /** A blank wall up to the roof, its top following it through the given plan points. */
  const upTo = (pts: XY[], z = 0, h?: number) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1]
      poly(stone, [[...a, z], [...b, z], [...b, h ?? zTop(...b)], [...a, h ?? zTop(...a)]], [b[1] - a[1], a[0] - b[0], 0])
    }
  }
  const FLAT = 22.4, yB = RDY + (RIDGE - 22.7) / 0.63
  const kx = E + OUT - (22.6 - EAVE) / STEEP, ky = S - OUT + (22.7 - EAVE) / STEEP // where the skirt meets the side walls' eaves
  upTo([[E, NE], [kx, north(kx)], [RDX, north(RDX)], [-2.4, north(-2.4)]]); upTo([[-2.4, north(-2.4)], [NW[0], NW[1]]], 0, FLAT)
  upTo([NW, [NW[0], 14.0], [XB, 14.0]], 0, FLAT)
  upTo([[XB, 14.0], [XB, YB]], 0, 20)
  upTo([[XB, YB], [-9.7, YB], [-9.7, 3.3], [W, 3.3]]); upTo([[W, 3.3], [W, yB], [W, ky], [W, S]])
  // the skirt's open ends past the wall line
  const zs = EAVE + OUT * STEEP
  poly(tile, [[W, S - OUT, EAVE], [W, S, EAVE], [W, S, zs]], [-1, 0, 0]); poly(tile, [[E + OUT, NE, EAVE], [E, NE, EAVE], [E, NE, zs]], [0, 1, 0])
  const block = (part: Part, q: XY[], z0: number, z1: number, sides: Part = stone) => {
    q.forEach((a: XY, i: number) => { const b = q[(i + 1) % q.length]; poly(sides, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0]) })
    poly(part, q.map((a: XY): V3 => [...a, z1]), UP)
  }
  block(flatRoof, rect(XB, 2.4, BOX, 10.7), 19, 27.15); block(flatRoof, rect(XB, 0.4, 10.7, 14.4), 19, 25.9)
  poly(flatRoof, [[NW[0], NW[1], FLAT], [NW[0], 14, FLAT], [-2.4, 14, FLAT], [-2.4, north(-2.4), FLAT]], UP)
  poly(stone, [[-2.4, 14.4, FLAT], [-2.4, north(-2.4), FLAT], [-2.4, north(-2.4), zTop(-2.4, north(-2.4))], [-2.4, 14.6, zTop(-2.4, 14.6)], [-2.4, 14.4, 24]], [-1, 0, 0])
  block(stone, rect(W - 0.12, W + 0.7, 0.5, 3.36), 0, 26.3)

  return { stone, tile, zinc, flatRoof, win }
}

const MATERIALS: Record<string, MaterialSpec> = {
  stone: finish('karstadt-sandstone', 0xdac7a0),
  tile: finish('karstadt-tile', 0xc0715a),
  zinc: finish('karstadt-zinc', 0x6b747d),
  flatRoof: PALETTE.roof,
  win: PALETTE.window,
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail) as Record<string, Part>
  const glb = writeGlb('wismar-karstadt-stammhaus', Object.entries(parts).map(([k, part]: [string, Part]) => ({ part, material: MATERIALS[k] })))
  const file = join(import.meta.dir, '..', 'models', `wismar-karstadt-stammhaus${detail ? '.detail' : ''}.glb`)
  writeFileSync(file, glb)
  console.log(file, Object.values(parts).reduce((n: number, p: Part) => n + p.triangles, 0), 'triangles', glb.length, 'bytes')
}
