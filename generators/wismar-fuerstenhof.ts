/**
 * Fürstenhof, Wismar: the dukes of Mecklenburg's town residence, now the
 * local court, between St. Georgen and St. Marien. Two wings round a court
 * open to the south-east:
 * - the Neues Haus of 1553-54 (north, with a short return wing at the east
 *   end): pale plaster, two long friezes, terracotta window frames and
 *   pilasters, limestone portals either side of a through passage;
 * - the Altes Haus (west), red brick with white medieval surrounds;
 * - at the Neues Haus's west end, under the same roof and in the same OSM
 *   outline, a yellow baroque front of four axes.
 *
 * Model frame: x east, y north along the Neues Haus's axis (bearing 350.87),
 * z up, metres; anchor 11.4615987, 53.8907351 (the OSM outline's centroid);
 * z = 0 is the lowest ground, at the north-west corner (13.7 m a.s.l. DGM;
 * the court lies 0.8 m higher, the east end 1 m).
 *
 * Sources
 * - OpenStreetMap, way 91845313 (outline, levels, hipped tiled roof) and its
 *   parts 688827222, 688827223, 688827224, © OpenStreetMap contributors, ODbL.
 *   It carries wikidata Q1483313, which matches (Schloss der Renaissance in Wismar).
 * - © GeoBasis-DE/M-V: DOM1 1 m surface model and DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; 20 cm
 *   orthophoto, https://www.geodaten-mv.de/dienste/adv_dop
 * - Wikipedia (de), "Fürstenhof (Wismar)", for the names and dates.
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), all opened:
 *   "Fürstenhof Wismar 2021 007.jpg", "... 009.jpg", "... 010.jpg", "... 011.jpg", Don-kun, CC BY-SA 4.0
 *   "Wismar Fuerstenhof3.jpg", "Wismar Fuerstenhof4.jpg", "Wismar Fuerstenhof
 *     2008-06-10 017.jpg", "Wismar Fuerstenhof 2008-06-10a.jpg", Niteshift, CC BY 3.0
 *   "Wismar 2010-by-RaBoe-050.jpg", Ra Boe / Wikipedia, CC BY-SA 3.0 de
 *   "Wismar - duke manor - 20200816171933.jpg", "... 172443.jpg", QCA7, CC BY-SA 4.0
 *   "Wismar Fuerstenhof 08.jpg" (street portal), J.-H. Janßen, CC BY-SA 4.0
 *   "2012.02.25.111314", "... 111419 Amtsgericht Fürstenhof Wismar.jpg",
 *     "2012.02.25.112938 Amtsgericht Marienkirche Wismar.jpg", "2012.02.25.113109
 *     Amtsgericht Bliedenstrasse Wismar.jpg", "2012.02.25.114218 Georgenkirche
 *     Vor dem Fürstenhof Wismar.jpg", Hermann Luyken, CC0
 *   "Wismar Panorama Bliedenstrasse Fürstenhof.jpg", Schiwago, CC BY 2.5
 *   "Wismar-Fürstenhof1.jpg", Sten Porse, CC BY-SA 3.0
 *   "Georgenkirche Wismar 2021 001.jpg" (the yellow front), Don-kun, CC BY-SA 4.0
 *   "Wismar Marienkirche Panorama Georgenkirche.jpg", Mussklprozz, CC BY-SA 4.0,
 *     and "Wismar-St-Georgen-01.jpg", Störfix, CC BY-SA 3.0 de (roofs and east
 *     end from the St. Marien tower)
 *   "Wismar-2026-09-msu-1-9306.jpg" (north-west corner), Matthias Süßen, CC BY-SA 4.0
 *
 * Measured: the plan (OSM; the Altes Haus and the east end are not square to
 * the Neues Haus); every ridge, hip, eave and verge (DOM: ridge 24.6, cornice
 * 18.45, east eave 20.05, Altes Haus ridge 18.5 and eaves 10.65 / 11.4).
 * Scaled from photos on those: storeys, friezes, windows, doors, portals,
 * the street axes (perspective, +-0.3 m), the Altes Haus's openings.
 * Estimated: the upper windows at the south end of the Altes Haus's street
 * wall and the spacing of its north part.
 * Simplified: the friezes' figures are a repeated pair and beast, the portraits
 * plain medallions; the blue ground of the white bay's friezes is slate; the
 * painted red lines round the plaster panels, the portal's gilt inscription, its
 * iron gate and the stepped wall plane on the east end are left out.
 * Doubts: no photo shows the west wall of the yellow house, so it is blank.
 * No licensed night photo was found: only the windows glow.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type MaterialSpec, Part, type V3, writeGlb } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
type Kind = 'flat' | 'round' | 'pointed' | 'segment' | 'ogee'

// ===== Plan (OSM, in the model frame) ========================================
const N = 14.83, S = 0.67 // the Neues Haus's street and courtyard walls
const SPLIT = -7.2, N2 = 14.6 // west of here its street front is the yellow baroque house
const RED = -5.48, RX = 22.35, RY = -3.55 // the white-framed bay's west end, the return wing
const BAY = (RX - RED) / 6
const GATE = 10.78, GR = 1.45, GS = 3.3 // the passage: axis, radius, springing
/** The end walls, which are not square to the fronts. */
const ex = (y: number) => 30.46 - 0.0305 * (y - RY)
const wx = (y: number) => -19.25 - 0.0664 * (y - S)
/** The Altes Haus, 3.8 degrees off the Neues Haus: w across from its street wall, t north from its gable. */
const U: XY = [-0.066, 0.9978]
const A = (w: number, t: number): XY => [-17.32 + w * U[1] + t * U[0], -28.53 - w * U[0] + t * U[1]]
const AW = 13.75
const atY = (w: number, y: number) => (y + 28.53 + w * U[0]) / U[1]

// ===== Heights above y = 0, the lowest ground (13.7 m a.s.l.) ================
const EAVE = 18.45, BREAK = 19.2, RIDGE = 24.6, SIDE = 20.05 // the Neues Haus
const F1: XY = [7.35, 8.62], F2: XY = [13.1, 14.05] // the limestone and the terracotta frieze
const COURT = 0.75

function build(detail: boolean) {
  const plaster = new Part(), terra = new Part(), tile = new Part(), trim = new Part(), win = new Part(), dark = new Part()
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
    /** An outline standing out of the wall from d0 to d1, its sides included; `skip` leaves out edges. */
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
    /** A cushion with sloping sides, for relief that should catch the light. */
    const boss = (part: Part, s: number, h: number, rx: number, ry: number, d0: number, d1: number, n = 6, k = 0.5, turn = 0) => {
      const ring = (f: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + 0.5)) / n + turn; return [s + rx * f * Math.cos(a), h + ry * f * Math.sin(a)] })
      const a = ring(1), b = ring(k)
      flat(part, b, d1)
      a.forEach((p: XY, i: number) => { const j = (i + 1) % n; poly(part, [P(...p, d0), P(...a[j], d0), P(...b[j], d1), P(...b[i], d1)], dir(p[0] + a[j][0] - 2 * s, p[1] + a[j][1] - 2 * h, 0.5 * (rx + ry))) })
    }
    const arc = (part: Part, s: number, h: number, r0: number, r1: number, a0: number, a1: number, d: number, n: number) => {
      const p = (r: number, i: number): XY => { const v = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [s + r * Math.cos(v), h + r * Math.sin(v)] }
      for (let i = 0; i < n; i++) flat(part, [p(r0, i), p(r1, i), p(r1, i + 1), p(r0, i + 1)], d)
    }
    return { L, P, dir, flat, quad, solid, block, boss, arc }
  }
  type Face = ReturnType<typeof face>

  /** A moulding along a path whose outside is on the right, mitred at the corners. */
  function band(part: Part, path: XY[], z0: number, z1: number, d: number, opt: { top?: Part | null; ends?: boolean; bottom?: boolean } = {}) {
    const dirs = path.slice(1).map((b: XY, i: number): XY => { const a = path[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
    const out = path.map((p: XY, i: number): XY => {
      const a = dirs[Math.max(0, i - 1)], b = dirs[Math.min(dirs.length - 1, i)], k = d / (1 + a[0] * b[0] + a[1] * b[1])
      return [p[0] + k * (a[0] + b[0]), p[1] + k * (a[1] + b[1])]
    })
    const v = (p: XY, z: number): V3 => [p[0], p[1], z]
    dirs.forEach((o: XY, i: number) => {
      poly(part, [v(out[i], z0), v(out[i + 1], z0), v(out[i + 1], z1), v(out[i], z1)], [o[0], o[1], 0])
      if (opt.top !== null) poly(opt.top ?? part, [v(path[i], z1), v(path[i + 1], z1), v(out[i + 1], z1), v(out[i], z1)], UP)
      if (opt.bottom !== false) poly(part, [v(path[i], z0), v(path[i + 1], z0), v(out[i + 1], z0), v(out[i], z0)], DOWN)
    })
    if (opt.ends !== false) for (const [i, j, k] of [[0, 0, -1], [path.length - 1, dirs.length - 1, 1]]) {
      const o = dirs[j]
      poly(part, [v(path[i], z0), v(out[i], z0), v(out[i], z1), v(path[i], z1)], [-o[1] * k, o[0] * k, 0])
    }
  }

  // ===== Openings ============================================================
  /** The outline of an opening with its sill at z0 and its crown at z1. */
  function outline(kind: Kind, s: number, z0: number, z1: number, w: number): XY[] {
    const r = w / 2, base: XY[] = [[s - r, z0], [s + r, z0]]
    if (kind === 'flat') return [...base, [s + r, z1], [s - r, z1]]
    if (kind === 'ogee') return [...base, [s + r, z1 - 0.42 * w], [s + r * 0.62, z1 - 0.15 * w], [s, z1], [s - r * 0.62, z1 - 0.15 * w], [s - r, z1 - 0.42 * w]]
    if (kind === 'round') {
      const n = hi(10, w < 1 ? 4 : 8)
      return [...base, ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + r * Math.cos((Math.PI * i) / n), z1 - r + r * Math.sin((Math.PI * i) / n)])]
    }
    if (kind === 'segment') {
      const e = 0.2 * w, R = (r * r + e * e) / (2 * e), a = Math.asin(r / R), n = hi(6, 4)
      return [...base, ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + R * Math.sin(a - (2 * a * i) / n), z1 - R + R * Math.cos(a - (2 * a * i) / n)])]
    }
    // pointed: two arcs of radius 0.85 w
    const R = 0.85 * w, rise = Math.sqrt(R * R - (R - r) ** 2), top = Math.atan2(rise, R - r), n = hi(5, 3)
    const right = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s - (R - r) + R * Math.cos((top * i) / n), z1 - rise + R * Math.sin((top * i) / n)])
    return [...base, ...right, ...right.slice(0, -1).reverse().map(([x, z]: XY): XY => [2 * s - x, z])]
  }
  /** A window or glazed door, with an optional pale surround `e` wide and, close up, its dark frame. */
  function opening(f: Face, kind: Kind, s: number, z0: number, z1: number, w: number, e = 0, o: { frame?: Part; sur?: Part; glass?: Part; transom?: boolean; sill?: boolean; mull?: number } = {}) {
    if (e) f.solid(o.sur ?? trim, outline(kind, s, z0 - (o.sill ? e * 0.7 : 0), z1 + e, w + 2 * e), 0.08, 0, [0])
    const d = e ? 0.14 : 0.06
    f.flat(o.glass ?? win, outline(kind, s, z0, z1, w), d)
    if (!detail || o.glass) return
    const fr = o.frame ?? dark, b = 0.04, top = kind === 'flat' ? z1 : z1 - (kind === 'segment' ? 0.2 : kind === 'pointed' ? 0.77 : kind === 'round' ? 0.5 : 0.42) * w
    const m = o.mull ?? 1
    for (let i = 1; i <= m; i++) f.quad(fr, s - w / 2 + (w * i) / (m + 1) - b, s - w / 2 + (w * i) / (m + 1) + b, z0, top, d + 0.06)
    if (o.transom !== false) f.quad(fr, s - w / 2, s + w / 2, top - b, top + b, d + 0.121)
  }
  /** The pair or row of round-headed lights between terracotta colonnettes that fills every window here. */
  const LW = 0.64, GAP = 0.27
  function lights(f: Face, n: number, s: number, z0: number, z1: number, mat: Part, jamb = 0.24) {
    const W = n * LW + (n - 1) * GAP
    f.block(mat, s - W / 2 - jamb, s + W / 2 + jamb, z0, z1 + 0.3, 0.12, 'b')
    for (let i = 0; i < n; i++) {
      const c = s - W / 2 + LW / 2 + i * (LW + GAP)
      f.flat(win, outline('round', c, z0 + 0.02, z1, LW), 0.18)
      if (detail) f.quad(dark, c - LW / 2, c + LW / 2, z0 + (z1 - z0) * 0.62, z0 + (z1 - z0) * 0.62 + 0.07, 0.24)
    }
    if (detail) for (let i = 0; i <= n; i++) {
      const c = s - W / 2 - GAP / 2 + i * (LW + GAP)
      f.block(mat, c - 0.09, c + 0.09, z0, z1 - 0.46, 0.24, 'bt', 0.12)
      f.block(mat, c - 0.15, c + 0.15, z1 - 0.46, z1 - 0.28, 0.3, '', 0.12)
    }
    return W / 2 + jamb
  }
  /** A courtyard window: the lights under a flat projecting cornice. */
  function courtWindow(f: Face, n: number, s: number, z0: number, z1: number, mat = terra) {
    const h = lights(f, n, s, z0, z1, mat)
    f.block(mat, s - h - 0.12, s + h + 0.12, z1 + 0.28, z1 + 0.5, 0.3)
  }
  /** A palmette acroterion. */
  const palmette = (f: Face, s: number, z: number, k = 1, d = 0.34) =>
    f.solid(terra, [[s - 0.17 * k, z], [s + 0.17 * k, z], [s + 0.2 * k, z + 0.3 * k], [s, z + 0.56 * k], [s - 0.2 * k, z + 0.3 * k]], d, 0, [0])
  /** A street window: herm pilasters either side, entablature, palmettes and, on two floors, a pediment. */
  function streetWindow(f: Face, s: number, z0: number, z1: number, pediment: boolean) {
    const h = lights(f, 3, s, z0, z1, terra, 0.2), H = h + 0.42, top = z1 + 0.5
    for (const k of [-1, 1]) {
      const c = s + k * (h + 0.22)
      f.block(terra, c - 0.21, c + 0.21, z0, z1 + 0.26, 0.2, 'bt')
      if (detail) {
        f.block(terra, c - 0.17, c + 0.17, z0 + 0.08, z0 + 0.55, 0.28, '', 0.2)
        f.boss(terra, c, z0 + 0.55 + (z1 - z0) * 0.26, 0.16, (z1 - z0) * 0.24, 0.2, 0.32, 6, 0.6)
        f.boss(terra, c, z1 - 0.12, 0.15, 0.2, 0.2, 0.38, 6, 0.6)
        f.boss(terra, c, z0 + (z1 - z0) * 0.72, 0.19, 0.3, 0.2, 0.36, 6, 0.6)
      }
      palmette(f, c, top, hi(1, 1.1))
    }
    f.block(terra, s - H - 0.08, s + H + 0.08, z1 + 0.24, top, 0.36)
    if (pediment) {
      const w = h - 0.06, t: XY[] = [[s - w, top], [s + w, top], [s, top + 0.8]]
      f.solid(terra, t, 0.3, 0, [0])
      if (detail) {
        const L = Math.hypot(w, 0.8), nx = (0.8 / L) * 0.15, nz = (w / L) * 0.15
        for (const k of [-1, 1]) f.solid(terra, [[s + k * w, top], [s, top + 0.8], [s, top + 0.8 + nz * 1.1], [s + k * (w + nx), top + nz]], 0.42)
        f.boss(terra, s, top + 0.3, 0.2, 0.2, 0.3, 0.44, 8, 0.6)
      }
    }
  }
  /** A terracotta doorcase: arched door, entablature, shell lunette and palmette. */
  function doorcase(f: Face, s: number, z: number, leaf: Part) {
    f.block(terra, s - 1.22, s + 1.22, z - COURT, z + 3.65, 0.16, 'b')
    f.flat(leaf, outline('round', s, z, z + 3.3, 1.66), 0.22)
    if (detail) {
      for (const k of [-1, 1]) { f.block(terra, s + k * 1.06 - 0.16, s + k * 1.06 + 0.16, z - COURT, z + 3.55, 0.28, 'bt', 0.16); f.boss(terra, s + k * 1.02, z + 3.28, 0.14, 0.14, 0.16, 0.26, 8) }
      f.arc(terra, s, z + 2.47, 0.83, 0.98, 0, 180, 0.28, 10)
      if (leaf === dark) {
        f.quad(win, s - 0.7, s + 0.7, z + 2.5, z + 2.9, 0.28)
        for (const k of [-1, 1]) for (const [a, b] of [[0.2, 0.7], [0.85, 1.75], [1.9, 2.35]]) f.boss(dark, s + k * 0.4, z + (a + b) / 2, 0.42, (b - a) * 0.7, 0.22, 0.3, 4, 0.75)
      }
    }
    f.block(terra, s - 1.36, s + 1.36, z + 3.65, z + 4.35, 0.3)
    f.block(terra, s - 1.5, s + 1.5, z + 4.35, z + 4.5, 0.42)
    if (detail) for (let i = -2; i <= 2; i++) f.boss(terra, s + i * 0.46, z + 4.0, 0.2, 0.22, 0.3, 0.38, i % 2 ? 8 : 4, 0.6)
    const R = 1.12, n = hi(12, 6), half: XY[] = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + R * Math.cos((Math.PI * i) / n), z + 4.5 + R * Math.sin((Math.PI * i) / n)])
    f.solid(terra, half, 0.26, 0, [n])
    if (detail) {
      f.arc(terra, s, z + 4.5, 0.9, R, 0, 180, 0.38, 12)
      f.arc(terra, s, z + 4.5, 0.56, 0.66, 0, 180, 0.34, 8)
      for (let i = 0; i < 5; i++) { const a = (Math.PI * (i + 0.5)) / 5; f.boss(terra, s + 0.3 * Math.cos(a), z + 4.56 + 0.3 * Math.sin(a), 0.1, 0.1, 0.26, 0.36, 5) }
      for (const k of [-1, 1]) palmette(f, s + k * 1.3, z + 4.5, 0.7)
    }
    palmette(f, s, z + 4.5 + R, hi(1, 1.2))
  }

  // ===== Friezes =============================================================
  /**
   * Repeated relief figures on the limestone frieze: two robed people, then a rider on his horse,
   * each a few raised shapes (robe, head; body, legs, neck, head) so they read as figures.
   */
  function procession(f: Face, s0: number, s1: number, z0: number, z1: number, d: number) {
    const L = s1 - s0, n = Math.max(1, Math.round(L / 0.62)), p = L / n, h = z1 - z0, part = trim, b = z0 + 0.04
    /** A raised shape with sloping sides, so it catches the light on a frieze of its own colour. */
    const slab = (pts: XY[], t: number) => {
      const cs = pts.reduce((v: number, q: XY) => v + q[0], 0) / pts.length, ch = pts.reduce((v: number, q: XY) => v + q[1], 0) / pts.length
      const top = pts.map(([x, y]: XY): XY => [cs + (x - cs) * 0.55, ch + (y - ch) * 0.55])
      f.flat(part, top, d + t)
      pts.forEach((q: XY, i: number) => {
        const r = pts[(i + 1) % pts.length], ex = (q[0] + r[0]) / 2 - cs, ey = (q[1] + r[1]) / 2 - ch
        poly(part, [f.P(...q, d), f.P(...r, d), f.P(...top[(i + 1) % pts.length], d + t), f.P(...top[i], d + t)], f.dir(ex, ey, Math.hypot(ex, ey)))
      })
    }
    for (let i = 0; i < n; i++) {
      const c = s0 + p * (i + 0.5), k = i % 2 ? 1 : -1
      if (i % 3 === 2) {
        // the horse, walking towards k, and its rider
        const y = b + h * 0.42
        slab([[c - 0.24, y - h * 0.1], [c + 0.24, y - h * 0.1], [c + 0.27, y + h * 0.06], [c - 0.25, y + h * 0.08]], 0.08)
        for (const q of [-0.19, -0.1, 0.12, 0.2]) slab([[c + q - 0.025, b], [c + q + 0.025, b], [c + q + 0.03, y - h * 0.08], [c + q - 0.03, y - h * 0.08]], 0.06)
        slab([[c + k * 0.18, y], [c + k * 0.27, y + h * 0.06], [c + k * 0.36, y + h * 0.3], [c + k * 0.28, y + h * 0.3]], 0.08) // the neck
        f.boss(part, c + k * 0.36, y + h * 0.3, 0.07, h * 0.06, d, d + 0.09, 5, 0.6) // the head
        slab([[c - 0.07, y + h * 0.06], [c + 0.07, y + h * 0.06], [c + 0.05, y + h * 0.38], [c - 0.05, y + h * 0.38]], 0.1) // the rider
        f.boss(part, c, y + h * 0.45, 0.055, h * 0.06, d, d + 0.11, 6, 0.6)
      } else {
        // a standing figure in a long robe, turned a little
        slab([[c - 0.1, b], [c + 0.1, b], [c + 0.06 + k * 0.02, b + h * 0.68], [c - 0.06 + k * 0.02, b + h * 0.68]], 0.09)
        slab([[c - 0.09 + k * 0.02, b + h * 0.62], [c + 0.09 + k * 0.02, b + h * 0.62], [c + 0.07 + k * 0.02, b + h * 0.74], [c - 0.07 + k * 0.02, b + h * 0.74]], 0.1) // the shoulders
        f.boss(part, c + k * 0.03, b + h * 0.82, 0.06, h * 0.07, d, d + 0.11, 6, 0.6)
      }
    }
  }
  /** Portrait medallions on the upper frieze. */
  function medallions(f: Face, s0: number, s1: number, z: number, r: number, d: number, part: Part) {
    const n = Math.max(1, Math.round((s1 - s0) / 0.93)), p = (s1 - s0) / n
    for (let i = 0; i < n; i++) {
      const c = s0 + p * (i + 0.5)
      for (let j = 0, m = 8; j < m; j++) {
        const a = (2 * Math.PI * j) / m, b = (2 * Math.PI * (j + 1)) / m, q = (R: number, v: number, dd: number) => f.P(c + R * Math.cos(v), z + R * Math.sin(v), dd)
        poly(part, [q(r, a, d), q(r, b, d), q(r * 0.82, b, d + 0.09), q(r * 0.82, a, d + 0.09)], f.dir(Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0.6))
        poly(part, [q(r * 0.82, a, d + 0.09), q(r * 0.82, b, d + 0.09), q(r * 0.62, b, d + 0.02), q(r * 0.62, a, d + 0.02)], f.dir(-Math.cos((a + b) / 2), -Math.sin((a + b) / 2), 0.6))
      }
      f.boss(part, c, z, r * 0.4, r * 0.5, d, d + 0.1, 6, 0.5)
    }
  }
  /** The two friezes and their mouldings along a path. */
  function friezes(path: XY[], opt: { ends?: boolean } = {}, field = trim, mould = terra) {
    band(field, path, F1[0] + 0.2, F1[1] - 0.2, 0.1, { ends: field === trim, top: null, bottom: false })
    band(mould, path, F1[0], F1[0] + 0.25, 0.28, opt)
    band(mould, path, F1[1] - 0.24, F1[1], 0.3, opt)
    band(field === trim && mould === terra ? terra : field, path, F2[0] + 0.15, F2[1] - 0.15, 0.1, { ends: field === trim, top: null, bottom: false })
    band(mould, path, F2[0], F2[0] + 0.2, 0.28, opt)
    band(mould, path, F2[1] - 0.2, F2[1], 0.3, opt)
  }
  /** The main cornice: frieze, consoles and the dark gutter edge the roof rests on. */
  function cornice(path: XY[]) {
    band(terra, path, 17.62, 18.0, 0.16, { top: null })
    band(terra, path, 18.0, 18.22, 0.46, { top: null })
    band(dark, path, 18.22, EAVE, 0.6, { top: null })
    if (detail) for (let i = 0; i < path.length - 1; i++) {
      const f = face(path[i], path[i + 1]), n = Math.round(f.L / 0.78)
      for (let k = 0; k < n; k++) { const s = (f.L * (k + 0.5)) / n; f.block(terra, s - 0.13, s + 0.13, 17.78, 18.0, 0.4, 't', 0.16) }
    }
  }

  // ===== The Neues Haus: walls ===============================================
  /** A wall pierced by the passage's arch. */
  function pierced(f: Face, part: Part, s0: number, s1: number, z0: number, z1: number, c: number, d = 0, r = GR) {
    const n = hi(12, 8), p = (i: number): XY => [c + r * Math.cos((Math.PI * i) / n), GS + r * Math.sin((Math.PI * i) / n)]
    f.quad(part, s0, c - r, z0, z1, d); f.quad(part, c + r, s1, z0, z1, d)
    for (let i = 0; i < n; i++) { const a = p(i), b = p(i + 1); f.flat(part, [a, b, [b[0], z1], [a[0], z1]], d) }
  }
  const court = face([RED, S], [RX, S]), street = face([ex(N), N], [SPLIT, N])
  const retW = face([RX, S], [RX, RY]), retS = face([RX, RY], [ex(RY), RY]), east = face([ex(RY), RY], [ex(N), N])
  const yellow = face([SPLIT, N2], [wx(N2), N2]), west = face([wx(N2), N2], [wx(S), S]), above = face([wx(S), S], [RED, S])
  const sc = (x: number) => x - RED, ss = (x: number) => ex(N) - x

  pierced(street, plaster, 0, street.L, 0, EAVE - 0.1, ss(GATE))
  court.quad(tile, 0, BAY, 0, EAVE - 0.1)
  pierced(court, plaster, BAY, court.L, 0, EAVE - 0.1, sc(GATE))
  retW.quad(plaster, 0, retW.L, 0, EAVE - 0.1)
  retS.quad(plaster, 0, retS.L, 0, EAVE - 0.1)
  above.quad(plaster, 0, above.L, 9, EAVE - 0.1)
  yellow.quad(trim, 0, yellow.L, 0, 7.5)
  yellow.quad(plaster, 0, yellow.L, 7.5, EAVE - 0.1)
  poly(plaster, [[SPLIT, N2, 0], [SPLIT, N, 0], [SPLIT, N, EAVE - 0.1], [SPLIT, N2, EAVE - 0.1]], [-1, 0, 0])
  {
    const e = (y: number): number => y - RY
    east.flat(plaster, [[0, 0], [east.L, 0], [east.L, 18.6], [e(12.9), 19.28], [e(12.2), SIDE], [e(-1.2), SIDE], [e(-2), BREAK - 0.02], [0, 18.6]])
    const w = (y: number): number => ((N2 - y) / (N2 - S)) * west.L
    west.quad(trim, 0, west.L, 0, 7.5)
    west.flat(plaster, [[0, 7.5], [west.L, 7.5], [west.L, 18.6], [w(2.9), BREAK - 0.02], [w(4.32), 20.68], [w(11.6), 20.68], [w(12.9), 19.28], [0, 18.6]])
  }
  // the vaulted passage from the street to the court
  {
    const n = hi(12, 8), y0 = S - 0.34, y1 = N + 0.34
    for (const k of [-1, 1]) poly(dark, [[GATE + k * GR, y0, 0], [GATE + k * GR, y1, 0], [GATE + k * GR, y1, GS], [GATE + k * GR, y0, GS]], [-k, 0, 0])
    for (let i = 0; i < n; i++) {
      const p = (j: number, y: number): V3 => [GATE + GR * Math.cos((Math.PI * j) / n), y, GS + GR * Math.sin((Math.PI * j) / n)]
      poly(dark, [p(i, y0), p(i + 1, y0), p(i + 1, y1), p(i, y1)], [-Math.cos((Math.PI * (i + 0.5)) / n), 0, -Math.sin((Math.PI * (i + 0.5)) / n)])
    }
  }

  // ===== The Neues Haus: the courtyard side ==================================
  const inner: XY[] = [[RED + BAY, S], [RX, S], [RX, RY], [ex(RY), RY], [ex(RY + 1.6), RY + 1.6]]
  const bay1: XY[] = [[RED, S], [RED + BAY, S]]
  friezes(inner)
  friezes(bay1, {}, dark, trim)
  cornice([bay1[0], ...inner.slice(1)])
  const PW = 0.23
  const pilaster = (f: Face, s: number, part = terra, from = 0) => {
    f.block(part, s - PW, s + PW, from, 17.62, 0.18, 'bt')
    for (const [z0, z1, d] of [[F1[0] - 0.3, F1[0], 0.26], [F2[0] - 0.3, F2[0], 0.26], [17.4, 17.62, 0.26], [1.95, 2.25, 0.26]]) if (detail && z0 > from) f.block(part, s - PW - 0.06, s + PW + 0.06, z0, z1, d)
    if (detail) for (const [a, b] of [[2.5, 6.8], [8.9, 12.6], [14.3, 17.2]]) for (let z = a + 0.35; z < b; z += 0.72) if (z > from + 0.3) f.boss(part, s, z, 0.17, 0.26, 0.18, 0.26, 4, 0.5, Math.PI / 4)
  }
  pilaster(court, PW, trim)
  for (let i = 1; i < 6; i++) pilaster(court, i * BAY, terra, i === 3 || i === 4 ? 6.07 : 0) // the portal covers the feet of two
  pilaster(court, court.L - PW - 0.2)
  pilaster(retW, PW + 0.2); pilaster(retW, retW.L - PW - 0.35)
  pilaster(retS, 0.85); pilaster(retS, 6.1)
  // the sill course over the plinth, broken by the doors and the gate
  const course = (f: Face, part: Part, runs: [number, number][]) => { for (const [a, b] of runs) f.block(part, a, b, 1.72, 1.95, 0.24) }
  const D1 = 1.5 * BAY, D2 = 5.5 * BAY - 0.1, RD = 2.5
  course(court, trim, [[0, BAY]])
  course(court, terra, [[BAY, D1 - 1.22], [D1 + 1.22, sc(GATE) - 2.45], [sc(GATE) + 2.45, D2 - 1.22], [D2 + 1.22, court.L]])
  course(retW, terra, [[0, RD - 1.22], [RD + 1.22, retW.L]])
  course(retS, terra, [[0, retS.L]])
  for (let i = 0; i < 6; i++) {
    const s = (i + 0.5) * BAY, m = i ? terra : trim
    courtWindow(court, 3, s, F1[1], 11.1, m)
    courtWindow(court, 3, s, F2[1], 16.15, m)
    if (i === 0 || i === 2 || i === 4) courtWindow(court, 3, s, 1.95, 4.65, m)
  }
  doorcase(court, D1, COURT + 0.1, dark); doorcase(court, D2, COURT + 0.1, dark); doorcase(retW, RD, COURT + 0.1, plaster)
  courtWindow(retW, 2, 2.15, 10.1, 12.1)
  opening(retW, 'round', 0.8, 5.9, 6.75, 0.5, 0.15, { sur: terra, transom: false, mull: 0 })
  courtWindow(retS, 1, 2.8, 1.95, 3.9); courtWindow(retS, 2, 4.7, F1[1], 10.9); courtWindow(retS, 1, 5.3, F2[1], 15.8)
  if (detail) {
    for (let i = 1; i < 6; i++) { const a = i * BAY + PW, b = (i + 1) * BAY - (i === 5 ? 0.72 : PW); procession(court, a, b, F1[0] + 0.25, F1[1] - 0.24, 0.1); medallions(court, a, b, (F2[0] + F2[1]) / 2, 0.24, 0.1, terra) }
    procession(court, 2 * PW, BAY - PW, F1[0] + 0.25, F1[1] - 0.24, 0.1); medallions(court, 2 * PW, BAY - PW, (F2[0] + F2[1]) / 2, 0.24, 0.1, trim)
    for (const [f, a, b] of [[retW, 0.7, retW.L - 0.85], [retS, 1.1, 5.85], [retS, 6.35, retS.L - 0.05]] as [Face, number, number][]) { procession(f, a, b, F1[0] + 0.25, F1[1] - 0.24, 0.1); medallions(f, a, b, (F2[0] + F2[1]) / 2, 0.24, 0.1, terra) }
  } else court.quad(trim, 2 * PW, BAY - PW, F1[0] + 0.45, F1[1] - 0.44, 0.17)
  opening(above, 'flat', sc(-7.45) - sc(wx(S)), 14.4, 16.7, 1.25, 0.24, { sill: true, frame: trim })
  band(trim, [[wx(S), S], [RED, S]], 17.85, EAVE, 0.6, { top: null, ends: false })

  // ===== The Neues Haus: the street side =====================================
  const front: XY[] = [[ex(N - 1.6), N - 1.6], [ex(N), N], [SPLIT, N]]
  friezes(front); cornice(front)
  const WX = [27.2, 22.2, 16.4, GATE, 6.1, 1.1, -3.8]
  for (const x of WX) {
    if (x !== GATE) streetWindow(street, ss(x), 1.95, 4.45, true)
    streetWindow(street, ss(x), F1[1], 11.35, true)
    streetWindow(street, ss(x), F2[1], 16.3, false)
  }
  for (const [a, b] of [[0, ss(GATE) - 2.45], [ss(GATE) + 2.45, street.L]]) street.block(terra, a, b, 1.7, 1.95, 0.26)
  if (detail) {
    procession(street, 0.1, street.L - 0.1, F1[0] + 0.25, F1[1] - 0.24, 0.1)
    medallions(street, 0.1, street.L - 0.1, (F2[0] + F2[1]) / 2, 0.24, 0.1, terra)
  }

  // the two limestone portals
  for (const [f, c, g, inside] of [[street, ss(GATE), 0.55, false], [court, sc(GATE), COURT, true]] as [Face, number, number, boolean][]) {
    const W = 2.45, top = 5.75, part = trim
    pierced(f, part, c - W, c + W, 0, top, c, 0.34)
    for (const k of [-1, 1]) poly(part, [f.P(c + k * W, 0, 0), f.P(c + k * W, 0, 0.34), f.P(c + k * W, top, 0.34), f.P(c + k * W, top, 0)], f.dir(k, 0))
    f.block(part, c - W - 0.1, c + W + 0.1, top, top + 0.3, 0.6)
    for (const k of [-1, 1]) {
      const p = c + k * (W - 0.43)
      // pedestal, relief block, the figure and the cornice breaking out above it
      f.block(part, p - 0.45, p + 0.45, 0, g + 1.75, 0.75, 'b', 0.34)
      f.block(part, p - 0.5, p + 0.5, g + 1.75, g + 1.92, 0.85, '', 0.34)
      f.block(part, p - 0.4, p + 0.4, g + 1.92, g + 2.6, 0.68, 'b', 0.34)
      f.block(part, p - 0.46, p + 0.46, g + 2.6, g + 2.72, 0.78, '', 0.34)
      f.block(part, p - 0.55, p + 0.55, top, top + 0.301, 0.86, '', 0.6)
      for (const q of hi([-0.19, 0.19], [0])) {
        // embracing satyrs: a tapering body with its head
        const z0 = g + 2.72, h = top - z0 - 0.02, w = hi(1, 1.8), n = hi(7, 5)
        const prof: [number, number][] = detail ? [[0.11, 0], [0.12, 0.16], [0.21, 0.42], [0.15, 0.6], [0.21, 0.78], [0.09, 0.85]] : [[0.12, 0], [0.22, 0.45], [0.2, 0.82], [0.12, 1]]
        const ring = ([r, t]: [number, number]): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => { const a = (2 * Math.PI * i) / n; return f.P(p + q * (1 - 0.35 * Math.abs(t - 0.5)) + r * w * Math.cos(a), z0 + t * h, 0.52 + r * Math.sin(a)) })
        const loft = (rs: V3[][]) => { for (let j = 0; j < rs.length - 1; j++) for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + 0.5)) / n, m = (i + 1) % n; poly(part, [rs[j][i], rs[j][m], rs[j + 1][m], rs[j + 1][i]], f.dir(Math.cos(a), 0, Math.sin(a))) } }
        loft(prof.map(ring))
        if (detail) loft([[0.07, 0.84], [0.13, 0.91], [0.11, 0.98], [0.05, 1]].map((v: number[]) => ring([v[0], v[1]])))
      }
    }
    if (detail) {
      f.arc(part, c, GS, GR + 0.08, GR + 0.5, 0, 180, 0.42, 14)
      for (let i = 0; i < 9; i++) { const a = (Math.PI * (i + 0.5)) / 9; f.boss(part, c + (GR + 0.29) * Math.cos(a), GS + (GR + 0.29) * Math.sin(a), 0.15, 0.15, 0.42, 0.53, 6) }
      for (const k of [-1, 1]) { const q = c + k * (GR + 0.3); f.block(part, q - 0.34, q + 0.34, GS - 0.22, GS, 0.46, '', 0.34) }
    }
    if (!inside) {
      // the ducal arms between griffins, under the inscription and the bracket that breaks the frieze
      f.block(part, c - 2.4, c + 2.4, top + 0.3, F1[0], 0.14, 'bt')
      f.boss(part, c, 6.62, 0.55, 0.55, 0.14, hi(0.36, 0.3), 8, 0.6)
      if (detail) {
        f.boss(part, c, 6.4, 0.3, 0.36, 0.36, 0.46, 6, 0.7)
        for (const k of [-1, 1]) {
          f.boss(part, c + k * 1.12, 6.45, 0.4, 0.26, 0.14, 0.3, 6); f.boss(part, c + k * 0.88, 6.82, 0.17, 0.24, 0.14, 0.32, 6); f.boss(part, c + k * 1.45, 6.82, 0.24, 0.22, 0.14, 0.26, 5)
          f.block(part, c + k * 2.05 - 0.2, c + k * 2.05 + 0.2, 6.2, 7.0, 0.22, '', 0.14)
        }
      }
      const b: [number, number, number][] = [[0.22, 6.98, 0.3], [0.26, 7.25, 0.42], [0.42, 7.95, 0.62]]
      for (let i = 0; i < 2; i++) {
        const [w0, z0, d0] = b[i], [w1, z1, d1] = b[i + 1]
        poly(part, [f.P(c - w0, z0, d0), f.P(c + w0, z0, d0), f.P(c + w1, z1, d1), f.P(c - w1, z1, d1)], f.dir(0, -0.2, 1))
        for (const k of [-1, 1]) poly(part, [f.P(c + k * w0, z0, 0.1), f.P(c + k * w0, z0, d0), f.P(c + k * w1, z1, d1), f.P(c + k * w1, z1, 0.1)], f.dir(k, -0.2))
      }
      poly(part, [f.P(c - 0.22, 6.98, 0.1), f.P(c + 0.22, 6.98, 0.1), f.P(c + 0.22, 6.98, 0.3), f.P(c - 0.22, 6.98, 0.3)], DOWN)
      f.block(dark, c - 0.48, c + 0.48, 7.95, 8.05, 0.7, '', 0.1)
    } else {
      // two standing figures at the ends, two lions between them
      const z = top + 0.3
      const body = (s: number, d: number, prof: [number, number][], h: number, n: number) => {
        const ring = ([r, t]: [number, number]): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => f.P(s + r * Math.cos((2 * Math.PI * i) / n), z + t * h, d + r * Math.sin((2 * Math.PI * i) / n)))
        const rs = prof.map(ring)
        for (let j = 0; j < rs.length - 1; j++) for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + 0.5)) / n, m = (i + 1) % n; poly(part, [rs[j][i], rs[j][m], rs[j + 1][m], rs[j + 1][i]], f.dir(Math.cos(a), 0, Math.sin(a))) }
        poly(part, rs[rs.length - 1], UP)
      }
      const N1 = hi(8, 5)
      for (const k of [-1, 1]) {
        body(c + k * 2.05, 0.4, hi([[0.26, 0], [0.22, 0.35], [0.17, 0.55], [0.24, 0.76], [0.08, 0.83], [0.14, 0.91], [0.07, 1]], [[0.28, 0], [0.25, 0.75], [0.1, 1]]), 1.5, N1)
        if (detail) f.block(part, c + k * 1.75 - 0.2, c + k * 1.75 + 0.2, z + 0.95, z + 1.12, 0.42, '', 0.3)
        // the reclining lion: haunches, chest and maned head
        f.boss(part, c + k * 1.1, z + 0.3, 0.62, 0.34, 0, 0.5, hi(8, 5), 0.6)
        f.boss(part, c + k * 0.55, z + 0.42, 0.34, 0.4, 0, 0.56, hi(8, 5), 0.6)
        if (detail) { f.boss(part, c + k * 1.5, z + 0.42, 0.3, 0.34, 0, 0.44, 8, 0.6); f.boss(part, c + k * 0.3, z + 0.14, 0.34, 0.12, 0, 0.56, 6, 0.7) }
      }
    }
  }

  // ===== The yellow baroque house at the corner ==============================
  for (const s of [2.1, 5.15, 8.2, 11.25]) {
    const o = { frame: trim, sill: true }
    for (const [k, z0, z1, e] of [['flat', 2.0, 4.4, 0.2], ['flat', 7.95, 10.55, 0.22], ['segment', 11.35, 12.85, 0.2], ['flat', 14.45, 16.85, 0.22]] as [Kind, number, number, number][]) opening(yellow, k, s, z0, z1, 1.25, e, o)
    if (detail) for (const z of [4.6, 13.05]) yellow.solid(trim, [[s - 1.0, z], [s + 1.0, z], [s + 0.16, z + 0.5], [s - 0.16, z + 0.5]], 0.2)
  }
  band(trim, [[SPLIT, N2], [wx(N2), N2], [wx(S), S]], 17.85, EAVE, 0.6, { ends: false })
  band(trim, [[SPLIT, N2], [wx(N2), N2], [wx(S), S]], 13.7, 13.95, 0.16, { ends: false })
  band(trim, [[SPLIT, N2], [wx(N2), N2], [wx(S), S]], 7.4, 7.62, 0.12, { ends: false })
  yellow.block(trim, yellow.L - 1.0, yellow.L, 7.62, 17.85, 0.08, 'bt')
  west.block(trim, 0, 1.0, 7.62, 17.85, 0.08, 'bt')

  // ===== The plain east end ==================================================
  if (detail) yellow.block(dark, -0.1, 0.08, 0, 17.6, 0.62)
  for (const [y, n, z0, z1] of [[9.7, 2, 18.0, 19.65], [3.5, 2, 18.0, 19.65], [-2.45, 1, 17.0, 18.5], [9.7, 2, 14.2, 16.0], [3.5, 2, 14.2, 16.0], [-2.1, 2, 14.2, 16.0], [9.7, 2, 8.75, 11.25], [3.5, 2, 8.75, 11.25], [9.7, 2, 3.1, 5.3]]) {
    const s = y - RY
    for (const k of n === 2 ? [-1, 1] : [0]) opening(east, 'round', s + k * 0.52, z0, z1, 0.68, 0.14, { sur: terra, mull: 0, sill: true })
  }
  opening(east, 'round', 6.4 - RY, 8.9, 9.75, 0.55, 0.14, { sur: terra, mull: 0, transom: false })
  east.block(dark, 1.6, east.L - 1.6, 13.14, 13.26, 0.12); east.block(dark, 1.6, east.L - 1.6, 7.5, 7.64, 0.14)
  if (detail) { medallions(east, east.L - 1.5, east.L - 0.05, (F2[0] + F2[1]) / 2, 0.24, 0.1, terra); procession(east, east.L - 1.5, east.L - 0.05, F1[0] + 0.25, F1[1] - 0.24, 0.1) }

  // ===== The Neues Haus: roof ================================================
  {
    const X = (y: number) => ex(y) + 0.3, Wx = (y: number) => wx(y) - 0.2
    const J: V3 = [28, 6.3, 22.8], K: V3 = [28, 1.4, 22.8], AP: V3 = [27, 8, RIDGE], AQ: V3 = [-17.5, 8, RIDGE]
    const yn = N + 0.6, y2 = N2 + 0.6, ys = S - 0.6, xr = RX - 0.6, yr = RY - 0.6
    const V: V3 = [24, 2.9, BREAK], V2: V3 = [24, -2, BREAK]
    // street slope and its zinc foot
    poly(tile, [[Wx(12.9), 12.9, 19.3], [X(12.9), 12.9, 19.3], [X(12.2), 12.2, SIDE], AP, AQ, [Wx(11.6), 11.6, 20.7]], [0, 1, 1])
    poly(dark, [[SPLIT, yn, EAVE], [ex(N) + 0.6, yn, EAVE], [X(12.9), 12.9, 19.3], [SPLIT, 12.9, 19.3]], [0, 0.3, 1])
    poly(tile, [[SPLIT, y2, EAVE], [Wx(N2) - 0.4, y2, EAVE], [Wx(12.9), 12.9, 19.3], [SPLIT, 12.9, 19.3]], [0, 0.3, 1])
    poly(dark, [[SPLIT, yn, EAVE], [SPLIT, y2, EAVE], [SPLIT, 12.9, 19.3]], [-1, 0, 0])
    // court slope
    poly(tile, [[Wx(2.9), 2.9, BREAK], V, J, AP, AQ, [Wx(4.32), 4.32, 20.7]], [0, -1, 1])
    poly(dark, [[RED, ys, EAVE], [xr, ys, EAVE], V, [RED, 2.9, BREAK]], [0, -0.3, 1])
    poly(tile, [[Wx(S) - 0.4, ys, EAVE], [RED, ys, EAVE], [RED, 2.9, BREAK], [Wx(2.9), 2.9, BREAK]], [0, -0.3, 1])
    // the half-hip to the west, the hips and the return wing's own roof to the east
    poly(tile, [[Wx(11.6), 11.6, 20.7], [Wx(4.32), 4.32, 20.7], AQ], [-1, 0, 1])
    poly(dark, [[xr, ys, EAVE], [xr, yr, EAVE], V2, V], [-0.3, 0, 1])
    poly(tile, [V, V2, K, J], [-1, 0, 1])
    poly(dark, [[xr, yr, EAVE], [ex(RY) + 0.6, yr, EAVE], [X(-2), -2, BREAK], V2], [0, -0.3, 1])
    poly(tile, [V2, [X(-2), -2, BREAK], [X(-1.2), -1.2, SIDE], K], [0, -1, 1])
    poly(tile, [[X(-1.2), -1.2, SIDE], [X(6.3), 6.3, SIDE], J, K], [1, 0, 1])
    poly(tile, [J, [X(6.3), 6.3, SIDE], AP], [1, 0, 1]); poly(tile, [[X(6.3), 6.3, SIDE], [X(12.2), 12.2, SIDE], AP], [1, 0, 1])
    // the eaves and verges closed underneath
    const verge = (part: Part, pts: V3[], inner: (y: number) => number, k: number, h = 0.22) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], dn = (p: V3, x = p[0]): V3 => [x, p[1], p[2] - h]
        poly(part, [a, b, dn(b), dn(a)], [k, 0, 0]); poly(part, [dn(a), dn(b), dn(b, inner(b[1])), dn(a, inner(a[1]))], DOWN)
      }
    }
    verge(dark, [[X(-2), -2, BREAK], [X(-1.2), -1.2, SIDE], [X(12.2), 12.2, SIDE], [X(12.9), 12.9, 19.3]], ex, 1)
    verge(dark, [[ex(RY) + 0.6, yr, EAVE], [X(-2), -2, BREAK]], (y: number) => ex(y), 1, 0.2)
    verge(dark, [[X(12.9), 12.9, 19.3], [ex(N) + 0.6, yn, EAVE]], (y: number) => ex(y), 1, 0.2)
    verge(trim, [[Wx(S) - 0.4, ys, EAVE], [Wx(2.9), 2.9, BREAK], [Wx(4.32), 4.32, 20.7], [Wx(11.6), 11.6, 20.7], [Wx(12.9), 12.9, 19.3], [Wx(N2) - 0.4, y2, EAVE]], wx, -1)
    if (detail) {
      // capping tiles on the ridges and hips
      for (const [p, q] of [[AQ, AP], [J, K], [AQ, [Wx(11.6), 11.6, 20.7]], [AQ, [Wx(4.32), 4.32, 20.7]], [AP, [X(12.2), 12.2, SIDE]], [AP, J], [K, V2], [K, [X(-1.2), -1.2, SIDE]]] as [V3, V3][]) cap(p, q)
    }
  }
  function cap(p: V3, q: V3) {
    const d: XY = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), n: XY = [(-d[1] / l) * 0.17, (d[0] / l) * 0.17]
    for (const s of [-1, 1]) poly(tile, [[p[0], p[1], p[2] + 0.14], [q[0], q[1], q[2] + 0.14], [q[0] + s * n[0], q[1] + s * n[1], q[2] - 0.12], [p[0] + s * n[0], p[1] + s * n[1], p[2] - 0.12]], [s * n[0], s * n[1], 0.15])
  }

  // ===== The Altes Haus ======================================================
  {
    const at = (w: number, t: number, z: number): V3 => [...A(w, t), z]
    const R = 6.1, RZ = 18.5, HF = 15.0, o = 0.25, half = (RZ - HF) / 1.1186
    const aE = face(A(AW, 0), [RED, S]), aS = face(A(0, 0), A(AW, 0)), aW = face([wx(S), S], A(0, 0))
    aE.quad(terra, 0, aE.L, 0, 10.75); aW.quad(terra, 0, aW.L, 0, 11.75)
    aS.flat(tile, [[0, 0], [AW, 0], [AW, 10.85], [12, 11.85], [R + half, HF], [R - half, HF], [0.9, 12.65], [0, 11.75]])
    const end = (w: number) => atY(w, 2.2), q = (w: number, z: number): V3 => at(w, end(w), z)
    const eE: V3 = at(AW + 0.42, -o, 10.65), bE: V3 = at(12, -o, 11.9), fE: V3 = at(R + half, -o, HF), top: V3 = at(R, 2.9, RZ)
    const eW: V3 = at(-0.42, -o, 11.4), bW: V3 = at(0.9, -o, 12.685), fW: V3 = at(R - half, -o, HF)
    poly(tile, [bE, q(12, 11.9), q(R, RZ), top, fE], [1, 0, 1]); poly(tile, [eE, q(AW + 0.42, 10.65), q(12, 11.9), bE], [1, 0, 1])
    poly(tile, [bW, q(0.9, 12.685), q(R, RZ), top, fW], [-1, 0, 1]); poly(tile, [eW, at(-0.42, atY(-0.42, S), 11.4), at(0.9, atY(0.9, S), 12.685), bW], [-1, 0, 1])
    poly(tile, [fE, fW, top], [0, -1, 1])
    // eaves: the pale cove and gutter; verge boards round the gable
    band(dark, [A(AW, -o), [RED, S]], 10.2, 10.65, 0.42, { top: null }); band(dark, [[wx(S), S], A(0, -o)], 11.0, 11.4, 0.42, { top: null })
    const V = [eE, bE, fE, fW, bW, eW], W0 = [AW + 0.42, 12, R + half, R - half, 0.9, -0.42]
    for (let i = 0; i < 5; i++) {
      const a = V[i], b = V[i + 1], dn = (p: V3): V3 => [p[0], p[1], p[2] - 0.24], wl = (k: number): V3 => at(W0[k], 0, V[k][2] - 0.24)
      poly(dark, [a, b, dn(b), dn(a)], [0.06, -1, 0]); poly(dark, [dn(a), dn(b), wl(i + 1), wl(i)], DOWN)
    }
    if (detail) { cap(top, q(R, RZ)); cap(top, fE); cap(top, fW) }
    // the ribbons of roof lights on both slopes
    for (const [w0, w1, k] of [[12.0, 10.75, 1], [1.05, 2.3, -1]]) {
      const z = (w: number) => RZ - 1.1186 * Math.abs(w - R), n: XY = [0.746 * k, 0.666], t0 = 2.4, t1 = atY(w0, S) - 2.2
      const p = (w: number, t: number, h: number): V3 => at(w + n[0] * h, t, z(w) + n[1] * h), side = (u: number, v: number): V3 => [U[1] * u + U[0] * v, -U[0] * u + U[1] * v, 0]
      const slab = (part: Part, wa: number, wb: number, ta: number, tb: number, h0: number, h1: number) => {
        poly(part, [p(wa, ta, h1), p(wa, tb, h1), p(wb, tb, h1), p(wb, ta, h1)], [k * U[1], -U[0] * k, 1])
        poly(part, [p(wa, ta, h0), p(wa, tb, h0), p(wa, tb, h1), p(wa, ta, h1)], side(k, 0)); poly(part, [p(wb, ta, h0), p(wb, tb, h0), p(wb, tb, h1), p(wb, ta, h1)], [0, 0, 1])
        poly(part, [p(wa, ta, h0), p(wb, ta, h0), p(wb, ta, h1), p(wa, ta, h1)], side(0, -1)); poly(part, [p(wa, tb, h0), p(wb, tb, h0), p(wb, tb, h1), p(wa, tb, h1)], side(0, 1))
      }
      slab(dark, w0, w1, t0, t1, 0, 0.14)
      // single panes, raised; roof glass stays dark at night, so they share the frame's slate
      const m = 18, step = (t1 - t0) / m
      if (detail) for (let i = 0; i < m; i++) slab(dark, w0 - 0.1 * k, w1 + 0.1 * k, t0 + i * step + 0.12, t0 + (i + 1) * step - 0.12, 0.14, 0.24)
    }

    // the courtyard side, red brick with white medieval surrounds
    const E = (k: Kind, s: number, z0: number, z1: number, w: number, e = 0, mull = 1) => opening(aE, k, s, z0, z1, w, e, { mull })
    E('flat', 2.68, 6.45, 8.7, 1.25); E('flat', 5.87, 6.45, 8.7, 1.25)
    E('pointed', 10.0, 5.85, 8.7, 1.4, 0.48)
    for (const s of [14.64, 17.72, 20.91, 24.11]) { E('segment', s, 6.5, 8.8, 1.9, 0, 2); if (detail) aE.arc(terra, s, 6.45, 2.32, 2.62, 68, 112, 0.1, 6) }
    E('flat', 26.8, 6.55, 8.9, 1.1)
    E('ogee', 3.33, 2.3, 4.85, 0.98, 0.22)
    E('pointed', 7.4, 0.8, 4.15, 1.35, 0.5); E('round', 10.25, 0.6, 4.1, 1.75, 0.52, 2)
    for (const s of [13.3, 16.26, 19.33]) E('ogee', s, 2.2, 4.55, 1.08, 0.24)
    E('round', 23.99, 0.75, 4.05, 1.65, 0.42)
    if (detail) {
      for (const s of [1.17, 4.34, 7.2, 12.23, 16.14, 19.26, 22.46, 25.67]) aE.boss(terra, s, 9.2, 0.3, 0.3, 0, 0.1, 10, 0.75)
      aE.block(dark, 9.0, 12.0, 3.25, 3.37, 1.25) // the entrance canopy
      aE.block(dark, 9.1, 9.2, 0, 3.25, 1.2, 'tb', 1.1)
      court.block(dark, -0.16, 0.06, 0, 17.9, 0.44, 'b')
    }
    // the bare brick gable to the south
    for (const s of [5.0, 7.4, 9.7]) { opening(aS, 'segment', s, 11.7, 13.65, 1.1); opening(aS, 'flat', s, 6.9, 9.2, 1.15) }
    opening(aS, 'flat', 3.3, 2.2, 3.9, 0.8); opening(aS, 'flat', 7.4, 1.9, 3.9, 1.35)
    // the street side: a row of narrow hooded windows under a string course
    const Lw = aW.L, sw = (s: number) => Lw - s
    for (let i = 0; i < 9; i++) opening(aW, 'ogee', sw(6.1 + 2.8 * i), 1.7, 4.4, 1.05, hi(0.16, 0), { sur: terra })
    opening(aW, 'flat', sw(2.1), 2.0, 3.9, 1.3)
    aW.block(terra, 0, Lw, 5.6, 5.8, 0.1)
    for (const s of [3.2, 8.4, 13.6, 18.2]) opening(aW, 'flat', sw(s), 6.5, 8.9, 1.25, 0, { frame: trim })
    for (const s of [22.4, 26.2]) { opening(aW, 'segment', sw(s), 6.3, 8.4, 1.0); if (detail) aW.boss(trim, sw(s + 1.9), 8.8, 0.38, 0.38, 0, 0.08, 10, 0.85) }
    if (detail) aW.block(dark, sw(21.1) - 0.08, sw(21.1) + 0.08, 0, 11.0, 0.22, 'b')
  }

  return { plaster, terra, tile, trim, win, dark }
}

const MATERIALS: Record<string, MaterialSpec> = {
  plaster: finish('fuerstenhof-plaster', 0xe4dcb4),
  terra: finish('fuerstenhof-terracotta', 0xae6951),
  tile: finish('fuerstenhof-tile', 0xc47d60),
  trim: finish('fuerstenhof-limestone', 0xeee4d2),
  win: PALETTE.window,
  dark: finish('fuerstenhof-slate', 0x59636d),
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail) as Record<string, Part>
  const glb = writeGlb('wismar-fuerstenhof', Object.entries(parts).map(([k, part]: [string, Part]) => ({ part, material: MATERIALS[k] })))
  const file = join(import.meta.dir, '..', 'models', `wismar-fuerstenhof${detail ? '.detail' : ''}.glb`)
  writeFileSync(file, glb)
  console.log(file, Object.values(parts).reduce((n: number, p: Part) => n + p.triangles, 0), 'triangles', glb.length, 'bytes')
}
