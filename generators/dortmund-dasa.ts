/**
 * DASA Arbeitswelt Ausstellung, Dortmund-Dorstfeld: exhibition halls, glass
 * entrance rotunda and offices of the Federal Institute for Occupational Safety
 * and Health. Low and detail models.
 *
 * Frame: x along the long side (east), y north, z up, metres. Bearing 348.06 from
 * the OSM long side. Origin 7.42163985 E, 51.49834325 N, on the east wall of the
 * middle wing. z = 0 is 106.4 m above sea level, the lowest map terrain below the
 * model (a dip at the west portal); streets and courts lie about 1 m above it.
 *
 * One model: relation/1574888. Offices, glazed link, rotunda, halls, glazed walks
 * and the low boxes at the east end all join above ground. Left out as separate:
 * way/61161491 (metal-roofed pavilion in the south-east court, about 3 m clear of
 * the walls), the shed and the two crane booms in the north court, containers, the
 * lifeboat, and a low marquee round the glass box that the surface model shows but
 * the photo of 2026-08-05 does not.
 *
 * Measured: plan from OSM and the orthophoto; roof heights and rooflights from the
 * 1 m surface model; transoms, windows and canopy from photos.
 * Not seen in any photo, form only and walls plain: all south and east fronts, the
 * street side of the halls, the southern office block and the walls of the south
 * courts. Estimated: section of the glazed walks other than the one in photo
 * "DASA 18.02.2012 16-00-53", plant ducts, both escape stairs, brick as the wall
 * material of the eastern halls.
 *
 * Sources
 *  - OpenStreetMap, ODbL: relation/1574888.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos:
 *  - 2026-08-05 DASA Dortmund 01.jpg — Ziko van Dijk, CC BY-SA 4.0 (2026-08-05)
 *    https://commons.wikimedia.org/wiki/File:2026-08-05_DASA_Dortmund_01.jpg
 *  - Dasa 18.02.2012 13-36-44.JPG — Rudko, CC0 (2012-02-18)
 *    https://commons.wikimedia.org/wiki/File:Dasa_18.02.2012_13-36-44.JPG
 *  - Dasa 18.02.2012 16-00-53.JPG — Rudko, CC0 (2012-02-18)
 *    https://commons.wikimedia.org/wiki/File:Dasa_18.02.2012_16-00-53.JPG
 *  - DASA Dortmund Eingang 02028.jpg — Pelz, CC BY-SA 3.0 (2019-02-23)
 *    https://commons.wikimedia.org/wiki/File:DASA_Dortmund_Eingang_02028.jpg
 *  - DASA Dortmund Eingang 02029.jpg — Pelz, CC BY-SA 3.0 (2019-02-23)
 *    https://commons.wikimedia.org/wiki/File:DASA_Dortmund_Eingang_02029.jpg
 *  - DASA entrance.jpg — Marcin Wichary, CC BY 2.0 (2006-08-27)
 *    https://commons.wikimedia.org/wiki/File:DASA_entrance.jpg
 *  - DASA – Arbeitswelt Ausstellung.jpg — © 1971markus, CC BY-SA 4.0 (2019-02-23)
 *    https://commons.wikimedia.org/wiki/File:DASA_%E2%80%93_Arbeitswelt_Ausstellung.jpg
 *  - Dasa4-2.jpg — Dasa4.jpg: Ckde; derivative work: Regi51 (talk), CC BY 2.5 (2011-07-27)
 *    https://commons.wikimedia.org/wiki/File:Dasa4-2.jpg
 *  - Dasa4-3.jpg — Dasa4.jpg: Ckde; derivative work: Hic et nunc (talk), CC BY 2.5 (2011-07-28)
 *    https://commons.wikimedia.org/wiki/File:Dasa4-3.jpg
 *  - Dasa4.jpg — Ckde, CC BY 2.5 (undated)
 *    https://commons.wikimedia.org/wiki/File:Dasa4.jpg
 *  - Dortmund Dasa 7768.jpeg — Pelz, CC BY 3.0 (2014-03-08)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Dasa_7768.jpeg
 *  - Dortmund DASA1.jpg — Stahlkocher, CC BY-SA 3.0 (undated)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_DASA1.jpg
 *  - Dortmund DASA2.jpg — Stahlkocher, CC BY-SA 3.0 (undated)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_DASA2.jpg
 *  - Dortmund, DASA, Eingangsbereich.JPG — Malchen53, CC BY-SA 3.0 (2014-03-08)
 *    https://commons.wikimedia.org/wiki/File:Dortmund,_DASA,_Eingangsbereich.JPG
 *  - Mensch Arbeit Technik.jpg — Marcin Wichary, CC BY 2.0 (2006-08-27)
 *    https://commons.wikimedia.org/wiki/File:Mensch_Arbeit_Technik.jpg
 *  - Outside DASA – Arbeitswelt Ausstellung.jpg — Marcin Wichary, CC BY 2.0 (2006-08-27)
 *    https://commons.wikimedia.org/wiki/File:Outside_DASA_%E2%80%93_Arbeitswelt_Ausstellung.jpg
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, block, box, face, panel, poly, railing, reveal, roofed, wall, type Face, type Rect, type XY } from './dortmund-opernhaus'
import { Pen, strokes } from './lettering'
import { writeFileSync } from 'node:fs'

const ID = 'dortmund-dasa'

// ===== Measures (metres over 106.7 m above sea level; LIFT is added on writing)
// The lowest map terrain below the model, at the west portal, is 106.46 m. Feet stay at z = 0.
const LIFT = 0.3
// ====================
const G = 0.7 // street and court level round the halls
const ROOF = 11.65, TOP = 12.15 // the halls: roof felt, parapet
const RC: XY = [-61.6, 6.5], RR = 13.1, RI = 7.6 // rotunda: centre, drum, raised inner drum
/** Transoms of the curtain walls, from photos 097 and 174. */
const ROWS = [1.6, 3.25, 3.65, 4.5, 6.4, 6.8, 7.7, 9.3, 9.7, 10.7]

/** Lower-case sans letters of the banners: width, strokes (x-height 0.5, ascender 0.74). */
const GLYPHS: Record<string, [number, XY[][]]> = {
  M: [0.6, [[[0, 0], [0.05, 0.7], [0.3, 0.15], [0.55, 0.7], [0.6, 0]]]], A: [0.52, [[[0, 0], [0.26, 0.7], [0.52, 0]], [[0.1, 0.25], [0.42, 0.25]]]], T: [0.5, [[[0, 0.7], [0.5, 0.7]], [[0.25, 0.7], [0.25, 0]]]],
  e: [0.38, [[[0.01, 0.27], [0.38, 0.27], [0.36, 0.4], [0.2, 0.5], [0.05, 0.4], [0, 0.25], [0.05, 0.08], [0.2, 0], [0.36, 0.05]]]], n: [0.34, [[[0, 0], [0, 0.5]], [[0, 0.38], [0.18, 0.5], [0.34, 0.38], [0.34, 0]]]],
  s: [0.3, [[[0.29, 0.46], [0.12, 0.5], [0.02, 0.38], [0.15, 0.26], [0.3, 0.14], [0.17, 0], [0, 0.04]]]], c: [0.32, [[[0.32, 0.46], [0.18, 0.5], [0.04, 0.4], [0, 0.25], [0.04, 0.1], [0.18, 0], [0.32, 0.04]]]],
  h: [0.34, [[[0, 0], [0, 0.74]], [[0, 0.38], [0.18, 0.5], [0.34, 0.38], [0.34, 0]]]], r: [0.2, [[[0, 0], [0, 0.5]], [[0, 0.36], [0.2, 0.5]]]], b: [0.36, [[[0, 0.74], [0, 0], [0.2, 0], [0.34, 0.1], [0.36, 0.25], [0.32, 0.42], [0.18, 0.5], [0, 0.4]]]],
  i: [0.04, [[[0.02, 0], [0.02, 0.5]], [[0.02, 0.62], [0.02, 0.71]]]], t: [0.24, [[[0.08, 0.68], [0.08, 0.1], [0.14, 0], [0.24, 0.02]], [[0, 0.5], [0.24, 0.5]]]], k: [0.32, [[[0, 0], [0, 0.74]], [[0.3, 0.5], [0.03, 0.24]], [[0.1, 0.31], [0.32, 0]]]],
}

const rot = (r: number, deg: number): XY => [RC[0] + r * Math.cos((deg * Math.PI) / 180), RC[1] + r * Math.sin((deg * Math.PI) / 180)]
const arc = (c: XY, r: number, a: number, b: number, n: number): XY[] =>
  Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] })

export function build(detail: boolean) {
  const brick = new Part(), lit = new Part(), dark = new Part(), metal = new Part(), felt = new Part(), blue = new Part()

  /** A flat bar lying on a surface from a to b: `w` wide, `h` proud, n the surface normal. */
  const strip = (part: Part, a: V3, b: V3, w: number, h: number, n: V3, line = part === felt, sides = detail, caps = [false, false]) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2])
    const u = [(d[1] * n[2] - d[2] * n[1]) / l, (d[2] * n[0] - d[0] * n[2]) / l, (d[0] * n[1] - d[1] * n[0]) / l]
    const q = (p: V3, i: number, k: number): V3 => [0, 1, 2].map((m: number) => p[m] + (u[m] * i * w) / 2 + n[m] * k) as V3
    poly(part, [q(a, -1, h), q(b, -1, h), q(b, 1, h), q(a, 1, h)], n)
    for (const [on, p, k] of [[caps[0], a, -1], [caps[1], b, 1]] as [boolean, V3, number][]) if (on) poly(part, [q(p, -1, 0), q(p, 1, 0), q(p, 1, h), q(p, -1, h)], [d[0] * k, d[1] * k, d[2] * k])
    if (!sides || line) return
    for (const i of [-1, 1]) poly(part, [q(a, i, 0), q(b, i, 0), q(b, i, h), q(a, i, h)], [u[0] * i, u[1] * i, u[2] * i])
  }
  /** Curtain wall: a pane with white mullions; `n` bays, transoms at ROWS. */
  const curtain = (F: Face, s0: number, s1: number, z0: number, z1: number, glass: Part, n: number, o: { last?: boolean; w?: number; rows?: number[] } = {}) => {
    panel(glass, F, { s0, s1, z0, z1 }, 0)
    const w = o.w ?? (detail ? 0.075 : 0.13), N: V3 = [F.n[0], F.n[1], 0]
    for (let i = 0; i <= n - (o.last === false ? 1 : 0); i++) {
      const s = Math.min(s1 - w / 2, Math.max(s0 + w / 2, s0 + ((s1 - s0) * i) / n))
      strip(metal, F.P(s, z0, 0), F.P(s, z1, 0), w, detail ? 0.1 : 0.06, N, false, detail, [false, o.last !== false])
    }
    for (const z of o.rows ?? (detail ? ROWS : [3.45, 6.6, 9.5])) if (z > z0 + 0.3 && z < z1 - 0.3) strip(metal, F.P(s0, z, 0), F.P(s1, z, 0), w * 0.8, 0.06, N)
  }
  /** A window in a wall that stands at depth 0: turquoise frame, `n` lights. In the low model it lies on the wall. */
  const window = (F: Face, r: Rect, n: number, transom = false) => {
    if (!detail) { panel(blue, F, r, 0.05); panel(dark, F, { s0: r.s0 + 0.13, s1: r.s1 - 0.13, z0: r.z0 + 0.13, z1: r.z1 - 0.13 }, 0.1); return }
    reveal(brick, F, r, -0.3, 0); panel(dark, F, r, -0.3)
    const b = (s0: number, s1: number, z0: number, z1: number, skip: string) => box(blue, F, s0, s1, z0, z1, -0.3, -0.22, skip)
    b(r.s0, r.s1, r.z0, r.z0 + 0.12, 'lrb'); b(r.s0, r.s1, r.z1 - 0.1, r.z1, 'lrt')
    for (let i = 0; i <= n; i++) { const s = r.s0 + ((r.s1 - r.s0 - 0.1) * i) / n; b(s, s + 0.1, r.z0 + 0.12, r.z1 - 0.1, 'tb') }
    if (transom) b(r.s0 + 0.1, r.s1 - 0.1, r.z0 + 0.95, r.z0 + 1.05, 'lr')
    if (r.z1 - r.z0 > 4) for (let z = r.z0 + 1.3; z < r.z1 - 0.6; z += 1.3) b(r.s0 + 0.1, r.s1 - 0.1, z, z + 0.08, 'lr')
    if (!transom) box(metal, F, r.s0 - 0.06, r.s1 + 0.06, r.z0 - 0.07, r.z0, 0, 0.09)
  }
  const brickWall = (F: Face, z1: number, holes: { r: Rect; n: number; transom?: boolean }[], z0 = 0) => {
    wall(brick, F, 0, F.L, z0, z1, detail ? holes.map((h) => h.r) : [])
    for (const h of holes) window(F, h.r, h.n, h.transom)
  }
  /** Rooflight with a round top on a low upstand, from a to b. */
  const rooflight = (a: XY, b: XY, hw: number, z0: number, z1: number, up: number) => {
    const F = face(a, b), n = detail ? 8 : 4
    const sec: [number, number][] = [[hw, z0], ...Array.from({ length: n + 1 }, (_: unknown, i: number): [number, number] => [hw * Math.cos((i * Math.PI) / n), z0 + up + (z1 - z0 - up) * Math.sin((i * Math.PI) / n)]), [-hw, z0]]
    const nor = (i: number): V3 => { const t = (i * Math.PI) / n; return [F.n[0] * Math.cos(t), F.n[1] * Math.cos(t), Math.sin(t)] }
    for (let i = 0; i + 1 < sec.length; i++) {
      const [p, q] = [sec[i], sec[i + 1]], A = F.P(0, p[1], p[0]), B = F.P(F.L, p[1], p[0]), C = F.P(F.L, q[1], q[0]), D = F.P(0, q[1], q[0])
      if (i === 0 || i === sec.length - 2) { const k = i ? -1 : 1; poly(metal, [A, B, C, D], [F.n[0] * k, F.n[1] * k, 0]); continue }
      const m = nor(i - 1), k = nor(i)
      metal.tri(A, B, C, [0, 0], [0, 0], [0, 0], [m, m, k]); metal.tri(A, C, D, [0, 0], [0, 0], [0, 0], [m, k, k])
    }
    for (const [s, k] of [[0, -1], [F.L, 1]]) poly(metal, sec.map((p) => F.P(s, p[1], p[0])), [F.t[0] * k, F.t[1] * k, 0])
    if (detail) for (let i = 1; i < Math.round(F.L / 2.1); i++) { // joints of the glazing
      const s = (F.L * i) / Math.round(F.L / 2.1)
      for (let j = 1; j + 2 < sec.length; j++) { const t = ((j - 0.5) * Math.PI) / n; strip(felt, F.P(s, sec[j][1], sec[j][0]), F.P(s, sec[j + 1][1], sec[j + 1][0]), 0.07, 0.06, [F.n[0] * Math.cos(t), F.n[1] * Math.cos(t), Math.sin(t)]) }
    }
  }
  /** Glazed walk along a line: walls, rounded shoulders, ridge, white bars. */
  const walk = (pts: XY[], hw: number, z0: number, eave: number, ridge: number, ends: [boolean, boolean], pitch = 1.25) => {
    const N = pts.length, dir = (i: number): XY => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
    const sec: [number, number][] = [[hw, z0], [hw, eave], [hw * 0.62, eave + (ridge - eave) * 0.68], [0, ridge], [-hw * 0.62, eave + (ridge - eave) * 0.68], [-hw, eave], [-hw, z0]]
    const Q = (i: number, j: number): V3 => { const d = dir(i); return [pts[i][0] + d[0] * sec[j][0], pts[i][1] + d[1] * sec[j][0], sec[j][1]] }
    for (let i = 0; i + 1 < N; i++) {
      const F = face(pts[i], pts[i + 1])
      for (let j = 0; j + 1 < sec.length; j++) {
        const [p, q] = [sec[j], sec[j + 1]], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), a = dz / l, c = -dx / l
        const n: V3 = [F.n[0] * a, F.n[1] * a, c], A = Q(i, j), B = Q(i + 1, j), C = Q(i + 1, j + 1), D = Q(i, j + 1)
        poly(dark, [A, B, C, D], n)
        const mix = (u: V3, v: V3, t: number): V3 => [0, 1, 2].map((k: number) => u[k] + (v[k] - u[k]) * t) as V3
        const m = Math.max(1, Math.round(F.L / (detail ? pitch : pitch * 3.4)))
        if (detail || (j > 0 && j < 5)) for (let k = i || (!detail && ends[0]) ? 1 : 0; k <= m - (!detail && ends[1] && i + 2 === N ? 1 : 0); k++) { const t = Math.min(1 - 0.05 / F.L, Math.max(0.05 / F.L, k / m)); strip(metal, mix(A, B, t), mix(D, C, t), detail ? 0.11 : 0.22, detail ? 0.1 : 0.05, n) }
        if (j < 5) { const o = j === 2 ? 0 : (detail ? 0.06 : 0.1) / l, lo = (d: V3, a: V3) => mix(d, a, o); strip(metal, lo(D, A), lo(C, B), detail ? 0.12 : 0.2, detail ? 0.14 : 0.06, j === 2 ? [0, 0, 1] : n, false, true, [i === 0 && ends[0], i + 2 === N && ends[1]]) } // the band ends at the fold
        if (detail && (j === 0 || j === 5)) for (const z of ROWS) if (z > z0 + 0.4 && z < eave - 0.4) { const t = (z - p[1]) / (q[1] - p[1]); strip(metal, mix(A, D, t), mix(B, C, t), 0.07, 0.06, n) }
      }
    }
    for (const [on, i, k] of [[ends[0], 0, -1], [ends[1], N - 1, 1]] as [boolean, number, number][]) if (on) {
      const F = i ? face(pts[N - 2], pts[N - 1]) : face(pts[0], pts[1]), n: V3 = [F.t[0] * k, F.t[1] * k, 0]
      poly(dark, sec.map((_: unknown, j: number) => Q(i, j)), n)
      const c: V3 = [pts[i][0], pts[i][1], eave], In = (q: V3): V3 => { const h = 1 - 0.1 / hw; return [c[0] + (q[0] - c[0]) * h, c[1] + (q[1] - c[1]) * h, q[2] > eave + 0.01 ? q[2] - 0.12 : q[2]] } // the frame stays within the outline
      for (let j = 0; j + 1 < sec.length; j++) if (detail || j === 0 || j === 5) strip(metal, In(Q(i, j)), In(Q(i, j + 1)), 0.2, 0.06, n, false, true, [true, true])
      const e = face(Q(i, k > 0 ? 0 : 6).slice(0, 2) as XY, Q(i, k > 0 ? 6 : 0).slice(0, 2) as XY)
      for (const s of detail ? [0.25, 0.5, 0.75] : [0.5]) strip(metal, e.P(e.L * s, z0, 0), e.P(e.L * s, eave, 0), 0.1, 0.07, n)
      for (const z of detail ? ROWS : [4.5]) if (z > z0 && z < eave) strip(metal, e.P(0.1, z, 0), e.P(e.L - 0.1, z, 0), 0.08, 0.06, n)
      if (detail && z0 < 1 && ridge > 10.5) box(blue, e, e.L / 2 - 1, e.L / 2 + 1, z0, z0 + 2.4, 0, 0.12)
    }
  }
  const pyramid = (part: Part, c: XY[], z: number, apex: number) => {
    const m: XY = [(c[0][0] + c[1][0] + c[2][0] + c[3][0]) / 4, (c[0][1] + c[1][1] + c[2][1] + c[3][1]) / 4]
    c.forEach((p: XY, i: number) => { const q = c[(i + 1) % 4], F = face(p, q); poly(part, [[p[0], p[1], z], [q[0], q[1], z], [m[0], m[1], apex]], [F.n[0], F.n[1], 1]) })
    return m
  }
  const glassPyramid = (c: XY[], z0: number, z: number, apex: number) => {
    const m = pyramid(dark, c, z, apex)
    c.forEach((p: XY, i: number) => {
      const q = c[(i + 1) % 4], F = face(p, q), d = Math.hypot(m[0] - (p[0] + q[0]) / 2, m[1] - (p[1] + q[1]) / 2), l = Math.hypot(d, apex - z), n: V3 = [(F.n[0] * (apex - z)) / l, (F.n[1] * (apex - z)) / l, d / l]
      panel(metal, F, { s0: 0, s1: F.L, z0, z1: z }, 0)
{ // the hip: a folded ridge closed against both panes
        const o = c[(i + 3) % 4], w = detail ? 0.13 : 0.2, h = 0.12, f = 0.9, at = (t: number, r: XY, k: number): V3 => { const L = Math.hypot(r[0] - p[0], r[1] - p[1]); return [p[0] + (m[0] - p[0]) * t + ((r[0] - p[0]) / L) * k, p[1] + (m[1] - p[1]) * t + ((r[1] - p[1]) / L) * k, z + (apex - z) * t] }
        const a: V3 = [p[0], p[1], z + h], b: V3 = [m[0], m[1], apex + h], out: V3 = [p[0] - m[0], p[1] - m[1], 0]
        for (const r of [q, o]) { const g: V3 = [(p[0] + r[0]) / 2 - m[0], (p[1] + r[1]) / 2 - m[1], 1]; poly(metal, [at(0, r, w), at(f, r, w), b, a], g) }
        poly(metal, [at(0, q, w), at(0, o, w), a], out)
      }
      if (!detail) return
      for (let k = 1; k < 6; k++) { // glazing bars up the slope and across it
        const t = k / 6, a = F.P(F.L * t, z, 0), h = 1 - Math.abs(2 * t - 1), top: V3 = [a[0] + (-F.n[0] * d) * h, a[1] + (-F.n[1] * d) * h, z + (apex - z) * h]
        strip(metal, a, top, 0.07, 0.1, n)
        const w = k / 6, A: V3 = [p[0] + (m[0] - p[0]) * w, p[1] + (m[1] - p[1]) * w, z + (apex - z) * w], B: V3 = [q[0] + (m[0] - q[0]) * w, q[1] + (m[1] - q[1]) * w, z + (apex - z) * w]
        if (k < 6) strip(metal, A, B, 0.07, 0.06, n)
      }
    })
  }
  const rim = metal

  // ===== The western halls: two wedges and the wing between them ===============
  const nArc = arc([-62, 35.3], 4.8, 0, -104.5, detail ? 9 : 4), sArc = arc([-79.2, -35.5], 6.2, 76.4, 0, detail ? 9 : 4)
  const court: XY[] = [[-48.4, 19.9], [-38.4, 17.5], [-38.2, 16], [-31, 16.1], [-14.9, 12.2], [-22.2, -19.7], [-30.7, -17.6], [-30.7, -16.2], [-38, -16.3], [-56.5, -11.7], [-72.5, -7.8]]
  const west: XY[] = [[0.7, -35.4], [0.8, 35.3], ...nArc, [-64.9, 24.1], ...court, ...sArc]
  {
    const w = nArc.length + 1 // edge from the arc to the pylon foot
    const curved = [...Array(nArc.length - 1).keys()].map((i) => i + 2), curvedS = [...Array(sArc.length - 1).keys()].map((i) => i + 2 + nArc.length + 1 + court.length)
    const c0 = nArc.length + 3
    roofed(brick, felt, west, 0, TOP, { h: 0.6, w: 0.4, rim, skip: [...curved, ...curvedS, w, c0, c0 + 2, c0 + 3] })
    for (const i of [...curved, ...curvedS]) panel(brick, face(west[i], west[i + 1]), { s0: 0, s1: face(west[i], west[i + 1]).L, z0: 10.4, z1: TOP }, 0)
    // the cut corners lie a little lower, behind their own parapet
    roofed(brick, felt, [[-62, 35.3], nArc[nArc.length - 1], ...nArc.slice(1, -1).reverse(), nArc[0]], 0, 11.15, { h: 0.45, w: 0.3, rim, skip: [0, ...curved.map((i) => i - 1)] })
    roofed(brick, felt, [[-79.2, -35.5], sArc[sArc.length - 1], ...sArc.slice(1, -1).reverse(), sArc[0]], 0, 11.15, { h: 0.45, w: 0.3, rim, skip: curved.map((i) => i - 1) })

    // entrance front: corner glazing, slit windows, pylon with the three banners
    const L = face([-62, 35.3], nArc[nArc.length - 1]), P = face(west[w], west[w + 1])
    const slit = { s0: L.L - 1.35, s1: L.L - 0.15 }
    const holes = [{ s0: 0, s1: 1.4, z0: 0, z1: 9.5 }, { ...slit, z0: G, z1: 5.2 }, { ...slit, z0: 6.8, z1: 10.75 }]
    wall(brick, L, 0, L.L, 0, 11.15, holes)
    panel(dark, L, holes[0], -0.35); poly(brick, [L.P(0, 9.5, 0), L.P(1.4, 9.5, 0), L.P(1.4, 9.5, -0.35), L.P(0, 9.5, -0.35)], [0, 0, -1])
    poly(brick, [L.P(1.4, 0, 0), L.P(1.4, 9.5, 0), L.P(1.4, 9.5, -0.35), L.P(1.4, 0, -0.35)], [-L.t[0], -L.t[1], 0])
    box(metal, L, 0, 0.14, 0, 9.5, -0.35, 0, 'tb')
    for (const h of holes.slice(1)) { reveal(brick, L, h, -0.3, 0); panel(dark, L, h, -0.3) }
    if (detail) {
      for (const h of holes.slice(1)) for (let k = 0; k <= 4; k++) box(metal, L, h.s0, h.s1, h.z0 + ((h.z1 - h.z0 - 0.08) * k) / 4, h.z0 + ((h.z1 - h.z0 - 0.08) * k) / 4 + 0.08, -0.3, -0.24, 'lr')
      for (let k = 1; k <= 7; k++) box(metal, L, 0.1, 1.4, G + k * 1.22, G + k * 1.22 + 0.08, -0.35, -0.28, 'r')
      for (const s of [1.3]) box(metal, L, s, s + 0.1, 0, 9.5, -0.35, -0.27, 'tb')
      box(blue, L, 0.2, 1.25, G, G + 2.35, -0.35, -0.21); panel(dark, L, { s0: 0.35, s1: 1.1, z0: G + 0.2, z1: G + 2.15 }, -0.15)
      for (let k = 0; k < 5; k++) box(brick, L, slit.s0 - 0.1 + k * 0.28, slit.s0 + 0.12 + k * 0.28, 5.2, 5.6 + (k % 4 ? 0.2 : 0), 0, 0.06)
    }
    panel(brick, P, { s0: 0, s1: P.L, z0: 0, z1: TOP }, 0)
    box(brick, P, 0, P.L, 0, TOP + 0.2, 0, 0.12, 'b'); box(metal, P, -0.04, P.L + 0.04, TOP + 0.2, TOP + 0.3, -0.4, 0.18, 'K'); box(brick, P, 0, P.L, TOP - 0.1, TOP + 0.2, -0.36, 0, 'ftbK'); poly(brick, [P.P(0, TOP, -0.36), P.P(P.L, TOP, -0.36), P.P(P.L, TOP + 0.2, -0.36), P.P(0, TOP + 0.2, -0.36)], [-P.n[0], -P.n[1], 0])
    if (detail) for (let k = 0; k < 24; k++) box(brick, P, (P.L * k) / 24 + 0.02, (P.L * k) / 24 + 0.16, TOP - 0.3, TOP + 0.1, 0.12, 0.18)
    ;[0.95, 2.52, 4.1].forEach((s: number, i: number) => {
      box(metal, P, s, s + 1.06, 2.5, 10.85, 0.3, 0.36, 'K')
      if (!detail) return
      for (const z of [2.35, 10.87]) for (const e of [s - 0.06, s + 1]) box(dark, P, e, e + 0.12, z, z + 0.13, 0.12, 0.42)
      // the words run up the banner
      const pen = new Pen(), k = 0.98
      let x = 0
      for (const c of ['Mensch', 'Arbeit', 'Technik'][i]) { const [w, lines] = GLYPHS[c]; for (const l of lines) l.forEach((q: XY, j: number) => (j ? pen.lineTo([x + q[0], q[1]]) : pen.moveTo([x + q[0], q[1]]))); x += w + 0.17 }
      strokes(i === 1 ? blue : dark, pen.paths, { width: 0.085, depth: 0.05, place: (u: number, v: number, d: number): V3 => P.P(s + 0.86 - v * k, 3.3 + u * k, 0.36 + d) })
    })
  }
  // walls to the inner court (photo 081)
  {
    const tall = (s: number, w: number, z1: number) => ({ r: { s0: s, s1: s + w, z0: 1.5, z1 }, n: 2 })
    brickWall(face(court[0], court[1]), TOP, [tall(1.4, 1.6, 6.6), tall(4.2, 1.6, 6.6), tall(7, 2, 7.2)])
    brickWall(face(court[2], court[3]), TOP, [tall(0.5, 1.1, 6.2), tall(5.6, 1.1, 6.2)])
    // glazed bay below the cross vault
    const bay = face([court[2][0] + 1.9, court[2][1] - 0.7], [court[2][0] + 5.3, court[2][1] - 0.7])
    curtain(bay, 0, 3.4, 7, 11.4, dark, detail ? 3 : 2)
    box(metal, bay, 0, 3.4, 6.85, 7, -0.75, 0.05); box(metal, bay, 0, 3.4, 11.4, 11.6, -0.75, 0.05); box(dark, bay, 0, 3.4, 7, 11.4, -0.75, 0, 'ftb')
    brickWall(face(court[3], court[4]), TOP, [tall(1.4, 2.1, 7.4), tall(6.4, 2.1, 7.4), tall(11.4, 2.1, 7.4)])
  }
  // rooflights: slender round-topped ones on the halls, wider vaults across them
  const RL: [number, number, number, number][] = [
    [-52.2, 25, -50.3, 32.7], [-44.8, 22.9, -42.4, 32.6], [-28.2, 18.9, -24.9, 32.4], [-20.6, 17.2, -16.9, 32.5], [-13.2, 15.4, -9, 32.4], [-5.6, 13.4, -2.8, 25.2],
    [-12.2, 9.9, -1.6, 7.3], [-16.9, -14.1, -2.6, -17.4], [-18.7, -21.6, -2.6, -25.3], [-20.7, -29, -9.1, -32],
    [-68.4, -32, -64, -13], [-60.4, -32, -56.3, -15], [-52.5, -32, -48.7, -17], [-44.4, -32, -41, -18.7], [-27, -31.5, -24.9, -22.6],
    [45.3, -32, 50.4, -12.8], [53.7, -32, 58.3, -14.8], [62.4, -32, 66.4, -16.8], [70.8, -32, 74.4, -18.6], [79.4, -32, 82.2, -20.7],
  ]
  for (const [a, b, c, d] of RL) rooflight([a, b], [c, d], 1.05, ROOF, 14, 0.8)
  rooflight([-34.6, 16.2], [-34.6, 35.15], 1.7, ROOF, 13.45, 0.75)
  rooflight([-34.6, -35.25], [-34.6, -16.4], 1.7, ROOF, 13.45, 0.75)
  glassPyramid([[-13.9, -6.9], [-7.2, -8.7], [-5.6, -2], [-12.2, -0.2]], ROOF, 12.2, 14.1)

  // ===== Rotunda ==============================================================
  {
    const n = detail ? 64 : 32, st = 360 / n
    const low = (a: number) => (a >= 95 && a < 186 ? 0 : a >= 186 && a < 250 ? 8.8 : a >= 250 && a < 284 ? 9.5 : a >= 284 && a < 315 ? 0 : a >= 315 || a < 22.5 ? 0 : a < 50 ? 0 : 9.5)
    for (let i = 0; i < n; i++) {
      const a = i * st, m = a + st / 2, F = face(rot(RR, a), rot(RR, a + st)), up = m > 315 || m < 22.5
      const z1 = up ? 13.3 : 12, z0 = low(m)
      if (up && (m > 315 || m < 6)) panel(brick, F, { s0: 0, s1: F.L, z0, z1 }, 0)
      else curtain(F, 0, F.L, z0, z1, m >= 95 && m < 250 ? lit : dark, 1, { last: false })
      // eaves, outer roof
      const zi = up ? 14.2 : 12.9, e0 = rot(RR + 0.35, a), e1 = rot(RR + 0.35, a + st), i0 = rot(RI - 0.1, a), i1 = rot(RI - 0.1, a + st), E = face(e0, e1)
      panel(metal, E, { s0: 0, s1: E.L, z0: z1, z1: z1 + 0.3 }, 0)
      const b0 = rot(RR, a), b1 = rot(RR, a + st)
      poly(metal, [[b0[0], b0[1], z1], [b1[0], b1[1], z1], [e1[0], e1[1], z1], [e0[0], e0[1], z1]], [0, 0, -1])
      poly(metal, [[e0[0], e0[1], z1 + 0.3], [e1[0], e1[1], z1 + 0.3], [i1[0], i1[1], zi], [i0[0], i0[1], zi]], [0, 0, 1])
      if (detail && a !== 315 && a !== 22.5) strip(felt, [e0[0], e0[1], z1 + 0.3], [i0[0], i0[1], zi], 0.06, 0.06, [0, 0, 1])
      // raised inner drum with its glazed band and the shallow cone
      const D = face(rot(RI, a), rot(RI, a + st)), H = face(rot(RI + 0.3, a), rot(RI + 0.3, a + st)), apex: V3 = [RC[0], RC[1], 16.6]
      if (up) panel(metal, D, { s0: 0, s1: D.L, z0: 13.9, z1: 14.4 }, 0)
      if (!up) { panel(dark, D, { s0: 0, s1: D.L, z0: 12.7, z1: 14.4 }, 0); if (i % (detail ? 2 : 3) === 0) strip(metal, D.P(0.05, 12.8, 0), D.P(0.05, 14.4, 0), 0.09, 0.06, [D.n[0], D.n[1], 0]) }
      panel(metal, H, { s0: 0, s1: H.L, z0: 14.4, z1: 14.7 }, 0)
      poly(metal, [D.P(0, 14.4, 0), D.P(D.L, 14.4, 0), H.P(H.L, 14.4, 0), H.P(0, 14.4, 0)], [0, 0, -1])
      poly(metal, [H.P(0, 14.7, 0), H.P(H.L, 14.7, 0), apex], [0, 0, 1])
      if (detail) { const p = H.P(0, 14.7, 0); strip(felt, p, [p[0] + (apex[0] - p[0]) * 0.9, p[1] + (apex[1] - p[1]) * 0.9, 14.7 + 1.9 * 0.9], 0.06, 0.06, [0, 0, 1]) }
    }
    for (const [a, k] of [[315, -1], [22.5, 1]]) { // ends of the raised eastern part
      const p = rot(RR + 0.35, a), w = rot(RR, a), q = rot(RI - 0.1, a), t = (a * Math.PI) / 180
      poly(brick, [[w[0], w[1], 12], [w[0], w[1], 13.3], [p[0], p[1], 13.3], [p[0], p[1], 13.6], [q[0], q[1], 14.2], [q[0], q[1], 12.5]], [-Math.sin(t) * k, Math.cos(t) * k, 0])
      poly(metal, [[w[0], w[1], 12], [w[0], w[1], 12.36], [p[0], p[1], 12.3], [p[0], p[1], 12]], [Math.sin(t) * k, -Math.cos(t) * k, 0]) // end of the lower eave
    }
    const m = detail ? 12 : 6, lan = arc(RC, 0.55, 0, 360, m).slice(0, m), cap = arc(RC, 0.75, 0, 360, m).slice(0, m)
    const up3 = (p: XY[], z: number): V3[] => p.map((q: XY) => [q[0], q[1], z])
    felt.loft([up3(lan, 16.3), up3(lan, 17.6)]); metal.loft([up3(cap, 17.6), up3(cap, 17.75), up3(arc(RC, 0.12, 0, 360, m).slice(0, m), 18.1)]); metal.cap(up3(cap, 17.6), false); metal.cap(up3(arc(RC, 0.12, 0, 360, m).slice(0, m), 18.1), true)

    // tilting windows in pairs below the eaves (photos 000, 174)
    if (detail) for (const a of [112.5, 129.375, 146.25, 163.125]) for (const k of [0, 1]) {
      const F = face(rot(RR, a + k * st), rot(RR, a + (k + 1) * st))
      for (const [s0, s1, z0, z1] of [[0.04, 0.14, 10.75, 11.9], [F.L - 0.14, F.L - 0.04, 10.75, 11.9], [0.14, F.L - 0.14, 10.75, 10.85], [0.14, F.L - 0.14, 11.8, 11.9]]) box(blue, F, s0, s1, z0, z1, 0, 0.16)
    }
    // canopy: radial frames on posts with glass between them
    const A0 = 103, A1 = 161, k = detail ? 16 : 6, zi = 4.9, zo = 3.7, ro = 17.3, ri = 13.2
    for (let i = 0; i < k; i++) {
      const a = A0 + ((A1 - A0) * i) / k, b = A0 + ((A1 - A0) * (i + 1)) / k, p = rot(ro, a), q = rot(ro, b), r = rot(ri, b), s = rot(ri, a)
      const Q: V3[] = [[p[0], p[1], zo], [q[0], q[1], zo], [r[0], r[1], zi], [s[0], s[1], zi]]
      poly(dark, Q, [0, 0, 1]); poly(dark, Q.map((v: V3): V3 => [v[0], v[1], v[2] - 0.06]), [0, 0, -1])
      const F = face(p, q); box(metal, F, 0, F.L, zo - 0.16, zo + 0.08, -0.12, 0.05, i ? 'lK' : 'K')
    }
    for (let i = 0; i <= k; i++) {
      const a = A0 + ((A1 - A0) * i) / k, o = rot(ro - 0.05, a), q = rot(ri + 0.05, a), w = detail ? 0.09 : 0.16
      bar(metal, [o[0], o[1], zo + 0.1], [q[0], q[1], zi + 0.1], w)
      if (detail) { // truss above the glass
        const c = rot(15.2, a), zc = 5
        bar(metal, [o[0], o[1], zo + 0.1], [c[0], c[1], zc], 0.08); bar(metal, [c[0], c[1], zc], [q[0], q[1], zi + 0.35], 0.08)
        if (i < k) { const d = rot(15.2, a + (A1 - A0) / k); bar(metal, [c[0], c[1], zc], [d[0], d[1], zc], 0.08); const g = rot(ro - 0.05, a + (A1 - A0) / k); bar(metal, [c[0], c[1], zc], [g[0], g[1], zo + 0.1], 0.06) }
      }
      if (i % 2 === 0) bar(metal, [o[0], o[1], 0.4], [o[0], o[1], zo], detail ? 0.13 : 0.2)
    }
    // revolving door
    const c = rot(14.4, 138), dn = detail ? 20 : 8, dr = arc(c, 1.55, 0, 360, dn).slice(0, dn)
    dark.loft([up3(dr, 0.3), up3(dr, 3.1)]); const dr2 = arc(c, 1.65, 0, 360, dn).slice(0, dn); metal.loft([up3(dr2, 2.75), up3(dr2, 3.4)]); metal.cap(up3(dr2, 3.4), true); metal.cap(up3(dr2, 2.75), false)
  }

  // ===== Links round the rotunda ==============================================
  {
    const link = (p: XY[], z: number, glazed: [number, Part, number][], skip: number[]) => {
      roofed(brick, felt, p, 0, z + 0.3, { h: 0.3, w: 0.3, rim, skip: [...skip, ...glazed.map((g) => g[0])] })
      for (const [i, part, n] of glazed) { const F = face(p[i], p[(i + 1) % p.length]); curtain(F, 0, F.L, 0, z + 0.3, part, detail ? n : Math.ceil(n / 2)) }
    }
    link([[-64.7, 24.1], [-63.9, 18.9], [-58, 12], [-53.5, 14], [-52.2, 15.5], [-48.4, 19.9]], 9.8, [[0, lit, 4], [4, dark, 4]], [1, 2, 3, 5])
    link([[-72.5, -7.8], [-56.5, -11.7], [-58, -6.4], [-60, -2], [-68, -2]], 9.8, [[1, dark, 4]], [0, 2, 3])
    link([[-92.9, 1.6], [-91.4, -0.8], [-73.2, 3.2], [-73.2, 6.15]], 9.6, [[3, lit, 14]], [0, 2]) // the arm to the offices
    // glass box beside the entrance: sloping metal roof, white corner pier
    const W: XY[] = [[-80.6, 11.3], [-81.2, 8.5], [-81.3, 6.6], [-81.3, 4.3]], inner: XY = [-74.4, 9.95]
    for (let i = 0; i < 3; i++) { const F = face(W[i], W[i + 1]); curtain(F, 0, F.L, 0, 8.4, lit, detail ? 2 : 1, { last: i === 2 }); box(metal, F, 0, F.L, 8.4, 8.75, -0.1, 0.12, 'K') }
    const N = face(inner, W[0]); curtain(N, 0, N.L, 0, 8.4, lit, detail ? 5 : 2)
    poly(lit, [N.P(0, 8.4, 0), N.P(N.L, 8.4, 0), N.P(0, 9.5, 0)], [N.n[0], N.n[1], 0])
    poly(metal, [N.P(0, 9.5, 0.12), N.P(N.L, 8.4, 0.12), N.P(N.L, 8.75, 0.12), N.P(0, 9.85, 0.12)], [N.n[0], N.n[1], 0])
    poly(metal, [N.P(0, 9.5, 0.12), N.P(N.L, 8.4, 0.12), N.P(N.L, 8.4, 0), N.P(0, 9.5, 0)], [0, 0, -1])
    poly(metal, ([[-73.9, 9.96], [-80.6, 11.42], [-81.3, 8.5], [-81.42, 4.2], [-73.6, 5.9]] as XY[]).map((p: XY): V3 => [p[0], p[1], 8.75 + (p[0] + 80.6) * 0.1774]), [-0.177, 0, 1])
    bar(metal, [-80.62, 11.25, 0], [-80.62, 11.25, 8.65], 0.55)
    if (detail) {
      const door = (F: Face, s: number, w: number, z0: number, z1: number) => { for (const [a, b, c, d] of [[s, s + 0.1, z0, z1], [s + w - 0.1, s + w, z0, z1], [s + 0.1, s + w - 0.1, z1 - 0.1, z1], [s + 0.1, s + w - 0.1, z0, z0 + 0.1]]) box(blue, F, a, b, c, d, 0, 0.16) }
      door(N, 0.12, 1.02, G, G + 2.3); door(N, 3.95, 1, 1.75, 3.1); door(face(W[0], W[1]), 0.15, 1.15, 1.75, 3.1); door(face(W[2], W[3]), 0.15, 0.9, 1.75, 3.1); door(face(W[0], W[1]), 1.55, 1.15, 7, 7.6 + 0.6)
    }
    // metal deck with three skylights, and the plant yard in the corner behind it
    roofed(brick, metal, [[-80.8, 1.65], [-79, -2], [-77, -6], [-72.6, -8.2], [-66, -4], [-73.2, 3.2]], 7, 9.1, { h: 0.05, w: 0.2, rim, skip: [3, 4, 5] })
    for (const [x, y] of [[-77, 0.7], [-75.6, -1.8], [-74, -4.2]]) { const F = face([x - 1.4, y - 0.5], [x + 1.4, y + 0.3]); box(metal, F, 0, F.L, 9, 9.75, -0.95, 0, 'bK'); panel(dark, F, { s0: 0.12, s1: F.L - 0.12, z0: 9.15, z1: 9.62 }, 0.06) }
    roofed(brick, felt, [[-90.2, -0.3], [-88.2, -4.4], [-87.4, -10.5], [-84.2, -16.5], [-80, -20.6], [-75.8, -21.4], [-72.6, -8.2], [-77, -6], [-79, -2], [-80.8, 1.65]], 0, 7.4, { h: 0.2, w: 0.25, rim, skip: [5, 6, 7, 8, 9] })
    const pent = (a: XY, b: XY, w: number, z: number) => { const F = face(a, b), p: XY[] = [a, b, F.P(F.L, 0, -w).slice(0, 2) as XY, F.P(0, 0, -w).slice(0, 2) as XY]; roofed(metal, felt, p, 7.1, z, { h: 0.12, w: 0.25, rim }) }
    pent([-76.4, -18.9], [-74.1, -9.1], 2.6, 11.1); pent([-83.6, -14.8], [-79.1, -17.7], 2.2, 11.1)
    const duct = (a: XY, b: XY, w: number, z0: number, z1: number) => { const F = face(a, b), P = F.P; box(metal, F, 0, F.L, z0, z1, -w, 0, 'bK') }
    duct([-87.7, -2.4], [-85, -9], 1.2, 7.1, 8.8); duct([-85.6, -0.8], [-82.4, -8.4], 1.5, 7.1, 9.7); duct([-83.2, -0.5], [-80.6, -7], 1.1, 7.1, 9.1)
    if (detail) { duct([-86.6, -9.6], [-84.6, -13.2], 1.4, 7.1, 8.4); duct([-86.2, -4.4], [-80.4, -2], 0.8, 8.8, 9.5) }
  }

  // ===== Low boxes and the brick tower in the court (photo 081) ===============
  {
    const boxN: XY[] = [[-48.9, 3.4], [-42.3, 1.8], [-39.6, 11.3], [-48.7, 13.6]]
    roofed(brick, felt, boxN, 0, 7.3, { h: 0.4, w: 0.35, rim, skip: [1, 2] })
    const E = face(boxN[1], boxN[2]), N = face(boxN[2], boxN[3])
    const up = (s: number, w: number) => ({ r: { s0: s, s1: s + w, z0: 4.3, z1: 6.7 }, n: 3, transom: true }), open = (s: number, w: number): Rect => ({ s0: s, s1: s + w, z0: G, z1: 3.5 })
    const eU = [up(E.L - 7, 2.7), up(E.L - 3.5, 2.7)], nU = [0, 1, 2].map((i: number) => up(0.8 + i * 2.8, 1.6)), eO = [open(E.L - 7, 2.7), open(E.L - 3.5, 2.7)], nO = [0, 1, 2].map((i: number) => open(0.8 + i * 2.8, 2))
    for (const [F, U, O] of [[E, eU, eO], [N, nU, nO]] as [Face, typeof eU, Rect[]][]) {
      wall(brick, F, 0, F.L, 0, 7.3, [...(detail ? U.map((u) => u.r) : []), ...O])
      for (const u of U) window(F, u.r, u.n, true)
      for (const o of O) { reveal(brick, F, o, -0.75, 0); panel(dark, F, o, -0.75) }
    }
    if (detail) box(blue, E, E.L - 6.6, E.L - 5.6, G, G + 2.2, -0.75, -0.65)
    roofed(brick, felt, [[-53.7, -6.4], [-44.5, -8.6], [-42.6, -0.2], [-49.9, 1.6], [-51.5, -1.6]], 0, 7.3, { h: 0.4, w: 0.35, rim, skip: [2, 3] })
    roofed(brick, felt, [[-49.9, 1.6], [-41.6, -0.45], [-41.2, 2.24], [-49, 4.3]], 6.8, 10, { h: 0.3, w: 0.3, rim, skip: [1, 3] })
    poly(brick, [[-49.9, 1.6, 6.8], [-41.6, -0.45, 6.8], [-41.2, 2.24, 6.8], [-49, 4.3, 6.8]], [0, 0, -1])
    const T: XY[] = [[-39.9, -4.3], [-34.3, -0.2], [-37.4, 5.3], [-43.3, 1.9]], top = 13.1
    T.forEach((p: XY, i: number) => {
      const F = face(p, T[(i + 1) % 4]), g = [{ s0: 0.25, s1: 1.65, z0: 1.4, z1: 11 }, { s0: F.L - 1.65, s1: F.L - 0.25, z0: 1.4, z1: 11 }]
      wall(brick, F, 0, F.L, 0, top, g)
      for (const r of g) { reveal(brick, F, r, -0.2, 0); panel(dark, F, r, -0.2); if (detail) for (let k = 0; k <= 9; k++) box(metal, F, r.s0, r.s1, 1.4 + k * 1.055, 1.5 + k * 1.055, -0.2, -0.13, 'lr') }
    })
    roofed(brick, felt, T, 11.5, top, { h: 1.1, w: 0.5, rim, skip: [0, 1, 2, 3] })
    glassPyramid([[-39.7, -2], [-36.3, 0.4], [-38, 3.4], [-41.4, 1.5]], 12, 12.5, 13.7)
  }

  // ===== Glazed walks =========================================================
  walk([[-114.4, -4.9], [-91.2, 0.35]], 2.4, 0, 12.6, 14.4, [true, true], 1.5)
  walk([[-36, -0.3], [-18, -4.8]], 1.45, 0, 8.7, 10, [true, false])
  walk([[0.1, -4.95], [30.9, -12.42]], 1.55, 0, 8.7, 10, [false, false])
  walk(arc([17.95, 5.5], 41.6, 244.6, 295.4, detail ? 24 : 8), 1.55, 0, 8.6, 9.8, [false, false])
  walk([[43, -6.2], [84.9, -16.37]], 1.6, ROOF, 12.45, 13.55, [true, false])
  walk([[89, -17.4], [104.7, -20.4]], 1.5, 0, 10.42, 11.45, [false, true])

  // ===== North block between the halls ========================================
  roofed(brick, felt, [[0.8, 19.6], [7.6, 23.1], [7.6, 35.2], [0.8, 35.2]], 0, 11, { h: 0.35, w: 0.4, rim, skip: [1, 3] })
  roofed(brick, felt, [[28.6, 23.1], [35.1, 19.7], [35.1, 35.2], [28.6, 35.2]], 0, 11, { h: 0.35, w: 0.4, rim, skip: [1, 3] })
  roofed(brick, felt, [[7.6, 23.1], [28.6, 23.1], [28.6, 36.9], [7.6, 36.9]], 0, 13.3, { h: 0.6, w: 0.45, rim })
  for (const x of [6.35, 26.35]) roofed(brick, felt, [[x, 34], [x + 3.4, 34], [x + 3.4, 39.6], [x, 39.6]], 0, 13.55, { h: 0.5, w: 0.35, rim })

  // ===== The eastern halls ====================================================
  roofed(brick, felt, [[35.1, -35.5], [85.6, -35.6], [85.6, 35.3], [35.1, 35.3]], 0, TOP, { h: 0.6, w: 0.4, rim })
  { // entrance hall cube with its metal pyramid
    const c: XY[] = [[30, -13.8], [40.7, -16.6], [43.5, -5.5], [32.7, -2.7]], z = 15.6
    c.forEach((p: XY, i: number) => { const F = face(p, c[(i + 1) % 4]); panel(brick, F, { s0: 0, s1: F.L, z0: 0, z1: z }, 0); box(metal, F, -0.3, F.L + 0.3, z, z + 0.3, -0.2, 0.3, 'tK') })
    pyramid(metal, c.map((p: XY): XY => { const m: XY = [36.725, -9.65], l = Math.hypot(p[0] - m[0], p[1] - m[1]); return [p[0] + ((p[0] - m[0]) / l) * 0.42, p[1] + ((p[1] - m[1]) / l) * 0.42] }), z + 0.3, 18.4)
  }
  { // small cube where the glazed strips cross
    const c: XY[] = [[83.9, -18.8], [88.7, -20], [89.8, -15.3], [85, -14.1]], z = 13.6
    c.forEach((p: XY, i: number) => { const F = face(p, c[(i + 1) % 4]); panel(dark, F, { s0: 0, s1: F.L, z0: 9, z1: z }, 0); box(metal, F, -0.15, F.L + 0.15, z, z + 0.25, -0.2, 0.15, 'tKlr'); for (const s of [0, F.L]) strip(metal, F.P(s, 9, 0), F.P(s, z, 0), 0.12, 0.06, [F.n[0], F.n[1], 0]) })
    pyramid(metal, c.map((p: XY): XY => { const m: XY = [86.85, -17.05], l = Math.hypot(p[0] - m[0], p[1] - m[1]); return [p[0] + ((p[0] - m[0]) / l) * 0.2, p[1] + ((p[1] - m[1]) / l) * 0.2] }), z + 0.25, 15.3)
  }
  roofed(brick, felt, [[87.7, 20.4], [103.3, 20.4], [103.3, 35.3], [87.7, 35.3]], 0, 10.3, { h: 0.48, w: 0.4, rim })
  roofed(brick, felt, [[87.7, -35.6], [103.3, -35.6], [103.3, 0], [87.7, 0]], 0, 10.3, { h: 0.48, w: 0.4, rim })
  { // glazed strips between the high and the low halls
    const lay = (x0: number, x1: number, y0: number, y1: number, za: number, zb: number, along: 'x' | 'y', step: number) => {
      const z = (x: number, y: number) => (along === 'y' ? za + ((zb - za) * (x - x0)) / (x1 - x0) : za + ((zb - za) * (y - y0)) / (y1 - y0))
      const q = (x: number, y: number): V3 => [x, y, z(x, y)], sl = along === 'y' ? (zb - za) / (x1 - x0) : (zb - za) / (y1 - y0), l = Math.hypot(1, sl), n: V3 = along === 'y' ? [-sl / l, 0, 1 / l] : [0, -sl / l, 1 / l]
      poly(dark, [q(x0, y0), q(x1, y0), q(x1, y1), q(x0, y1)], n)
      const L = along === 'y' ? y1 - y0 : x1 - x0, m = Math.round(L / (detail ? step : step * 2))
      for (let i = 0; i <= m; i++) { const s = Math.min(L - 0.17, Math.max(0.17, (L * i) / m)); along === 'y' ? strip(metal, q(x0, y0 + s), q(x1, y0 + s), detail ? 0.16 : 0.3, 0.07, n, false, detail || i === 0 || i === m) : strip(metal, q(x0 + s, y0), q(x0 + s, y1), detail ? 0.16 : 0.3, 0.07, n, false, detail || i === 0 || i === m, [i === 0 || i === m, i === 0 || i === m]) }
    }
    lay(85.6, 87.7, -33.8, -19, 10.9, 10, 'y', 1.35); lay(85.6, 87.7, -15, 2.4, 10.9, 10, 'y', 1.35); lay(85.6, 87.7, 17.9, 33.5, 10.9, 10, 'y', 1.35)
    lay(87.7, 103.3, 0, 2.4, 10, 11.3, 'x', 1.2); lay(87.7, 103.3, 17.9, 20.4, 11.3, 10, 'x', 1.2)
    for (const [ya, yb] of [[0, 2.4], [20.4, 17.9]]) for (const [x, k] of [[87.7, -1], [103.3, 1]]) poly(dark, [[x, ya, 8.5], [x, yb, 8.5], [x, yb, 11.3], [x, ya, 10]], [k, 0, 0]) // their ends
    for (const F of [face([85.6, -33.8], [87.7, -33.8]), face([87.7, 33.5], [85.6, 33.5])]) { curtain(F, 0, F.L, 0, 10, dark, 2); poly(dark, F.n[1] < 0 ? [F.P(0, 10, 0), F.P(F.L, 10, 0), F.P(0, 10.9, 0)] : [F.P(0, 10, 0), F.P(F.L, 10, 0), F.P(F.L, 10.9, 0)], [F.n[0], F.n[1], 0]); if (detail) { box(blue, F, 0.4, 1.7, G, G + 2.4, 0, 0.12); panel(dark, F, { s0: 0.55, s1: 1.55, z0: G + 0.2, z1: G + 2.2 }, 0.17) } }
  }
  { // the tall hall with the round metal roof
    const x0 = 59.8, x1 = 105.6, y0 = 2.4, y1 = 17.9, ze = 15.2, zr = 18.35, n = detail ? 20 : 8, ym = (y0 + y1) / 2, h = (y1 - y0) / 2 + 0.15
    const R = (h * h + (zr - ze) ** 2) / (2 * (zr - ze)), th = Math.asin(h / R)
    const pt = (i: number): [number, number] => { const t = -th + (2 * th * i) / n; return [ym + R * Math.sin(t), zr - R + R * Math.cos(t)] }, no = (i: number): V3 => { const t = -th + (2 * th * i) / n; return [0, Math.sin(t), Math.cos(t)] }
    for (let i = 0; i < n; i++) {
      const [a, za] = pt(i), [b, zb] = pt(i + 1), m = no(i), k = no(i + 1), o = [0, 0], X0 = x0 - 0.15, X1 = x1 + 0.15
      metal.tri([X0, a, za], [X1, a, za], [X1, b, zb], o, o, o, [m, m, k]); metal.tri([X0, a, za], [X1, b, zb], [X0, b, zb], o, o, o, [m, k, k])
      poly(metal, [[X0, a, za], [X0, b, zb], [X0, ym, ze]], [-1, 0, 0]); poly(metal, [[X1, a, za], [X1, b, zb], [X1, ym, ze]], [1, 0, 0])
    }
    for (const [F, z] of [[face([x0, y0], [x1, y0]), 5], [face([x1, y0], [x1, y1]), 0], [face([x1, y1], [x0, y1]), 5], [face([x0, y1], [x0, y0]), ROOF - 0.1]] as [Face, number][]) { panel(brick, F, { s0: 0, s1: F.L, z0: z, z1: ze }, 0); poly(metal, [F.P(-0.15, ze, 0), F.P(F.L + 0.15, ze, 0), F.P(F.L + 0.15, ze, 0.15), F.P(-0.15, ze, 0.15)], [0, 0, -1]) }
    if (detail) for (let k = 1; k < 23; k++) for (let i = 0; i < n; i++) { const [a, za] = pt(i), [b, zb] = pt(i + 1), t = -th + (2 * th * (i + 0.5)) / n, x = x0 + (k * (x1 - x0)) / 23; strip(felt, [x, a, za], [x, b, zb], 0.05, 0.06, [0, Math.sin(t), Math.cos(t)]) }
  }
  for (const [y0, y1, c0, c1] of [[17, 27.7, 17.9, 26], [-8, 2.4, -6, 2.4]]) { // two low boxes at the east end and their sloping links
    roofed(brick, felt, [[105.4, y0], [115.7, y0], [115.7, y1], [105.4, y1]], 0, 6.3, { h: 0.65, w: 0.4, rim })
    const q = (x: number, y: number, z: number): V3 => [x, y, z]
    poly(metal, [q(103, c0, 9.7), q(105.6, c0, 6.1), q(105.6, c1, 6.1), q(103, c1, 9.7)], [0.7, 0, 0.7])
    for (const [y, n] of [[c0, -1], [c1, 1]]) poly(brick, [q(103, y, 0), q(105.6, y, 0), q(105.6, y, 6.1), q(103, y, 9.7)], [0, n, 0])
  }

  // ===== The offices ==========================================================
  {
    const N: XY[] = [[-113.9, -4.3], [-93, 0.7], [-93.2, 7.5], [-93.1, 10.6], [-92.4, 14.5], [-113.3, 19.4], [-114, 16.4], [-114.5, 13.7], [-114.8, 9.9], [-115, 5.6], [-114.6, 1.9], [-114.3, -0.9]]
    const S: XY[] = [[-106.3, -34.7], [-92.7, -34.7], [-93.5, -24.4], [-94.9, -18.1], [-96.5, -12.5], [-99.9, -3.3], [-113.2, -6.3], [-111.6, -10.8], [-108.9, -18.3], [-107.5, -23.9], [-106.7, -28.9]]
    const zt = 12.8
    roofed(brick, felt, N, 0, zt, { h: 0.7, w: 0.5, rim, skip: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }); roofed(brick, felt, S, 0, zt, { h: 0.7, w: 0.5, rim })
    /** Bays along a run of facets: the grid is set out on the whole length and each window falls on one facet. */
    const storeys = (F: Face, bays: number, w: number, wTop: number, g: number) => {
      const p = F.L / bays, H: { r: Rect; n: number; transom?: boolean }[] = []
      for (let i = 0; i < bays; i++) {
        const c = p * (i + 0.5), nl = w > 2.5 ? 3 : 2
        H.push({ r: { s0: c - g / 2, s1: c + g / 2, z0: 0.75, z1: 3.35 }, n: nl, transom: true })
        for (const z of [4.45, 7.1]) H.push({ r: { s0: c - w / 2, s1: c + w / 2, z0: z, z1: z + 1.55 }, n: nl })
        H.push({ r: { s0: c - wTop / 2, s1: c + wTop / 2, z0: 9.75, z1: 11.25 }, n: wTop > 2.5 ? 3 : 1 })
      }
      brickWall(F, zt, H)
      // flat piers between the bays, up to the sills of the top storey
      if (detail) for (let i = 0; i <= bays; i++) { const h = (p - g) / 2 - 0.12, a = Math.max(0, p * i - h), b = Math.min(F.L, p * i + h); if (b - a > 0.1) box(brick, F, a, b, 0, 9.42, 0, 0.1, 'b') }
    }
    storeys(face(N[4], N[5]), 7, 2, 1.3, 2.1)
    const q: XY = [-93.06, 2.7], E = face(N[1], q) // the first metres stand behind the glazed link
    panel(brick, E, { s0: 0, s1: E.L, z0: 0, z1: zt }, 0)
    for (const F of [face(q, N[2]), face(N[2], N[3]), face(N[3], N[4])]) storeys(F, 1, 2.6, 2.6, 2.6)
    for (const i of [5, 6, 7, 8, 9, 10, 11]) { const F = face(N[i], N[(i + 1) % N.length]); storeys(F, 1, 2, 1.3, 2.1) }
    // solar panels
    const solar = (c: XY, w: number, h: number, deg: number, nx: number, ny: number) => {
      const t = (deg * Math.PI) / 180, P = (x: number, y: number, z: number): V3 => [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t), z]
      poly(dark, [P(-w / 2, -h / 2, 12.35), P(w / 2, -h / 2, 12.35), P(w / 2, h / 2, 12.35), P(-w / 2, h / 2, 12.35)], [0, 0, 1])
      const e = [P(-w / 2, -h / 2, 0), P(w / 2, -h / 2, 0), P(w / 2, h / 2, 0), P(-w / 2, h / 2, 0)].map((v: V3): XY => [v[0], v[1]])
      e.forEach((p: XY, i: number) => { const F = face(p, e[(i + 1) % 4]); panel(metal, F, { s0: 0, s1: F.L, z0: 12.08, z1: 12.35 }, 0) })
      if (detail) { for (let i = 1; i < nx; i++) strip(metal, P(-w / 2 + (w * i) / nx, -h / 2, 12.35), P(-w / 2 + (w * i) / nx, h / 2, 12.35), 0.07, 0.1, [0, 0, 1]); for (let i = 1; i < ny; i++) strip(metal, P(-w / 2, -h / 2 + (h * i) / ny, 12.35), P(w / 2, -h / 2 + (h * i) / ny, 12.35), 0.07, 0.06, [0, 0, 1]) }
    }
    solar([-110.1, 8.8], 4.8, 8.8, 0, 3, 9); solar([-99.8, 8.8], 4.8, 8.8, 0, 3, 9); solar([-103.5, -13.6], 6.6, 9, 19, 4, 9); solar([-101, -23.3], 7, 8.8, 3, 4, 9)
    block(metal, -105.4, -103.4, 5.9, 7.7, 12.08, 13.3, 'b'); block(metal, -105.6, -104.2, 0.4, 4.6, 12.08, 13.6, 'b')
    // open escape stair on the south end
    const [x0, x1, y0, y1] = [-99.5, -94.2, -38.4, -34.9]
    for (const x of [x0, x1 - 0.16]) for (const y of [y0, y1 - 0.16]) block(metal, x, x + 0.16, y, y + 0.16, 0.3, 13.6, 'b')
    for (const z of [4, 7, 10, 13]) { box(metal, face([x0, y0], [x1, y0]), 0, x1 - x0, z, z + 0.14, y0 - y1, 0, 'K'); if (detail) railing(metal, [[x0 + 0.1, y1 - 0.1], [x0 + 0.1, y0 + 0.1], [x1 - 0.1, y0 + 0.1], [x1 - 0.1, y1 - 0.1]], z + 0.14, 1.05, 1.4, 2) }
    if (detail) for (const [a, b] of [[0.7, 4], [4.14, 7], [7.14, 10], [10.14, 13]]) for (const y of [y0 + 1.2, y0 + 2.2]) bar(metal, [x0 + 0.5, y, a], [x1 - 0.6, y, b], 0.16)
  }

  // ===== Escape stair south of the western hall, reached by a bridge ==========
  {
    const F = face([-39.6, -46.5], [-38.1, -46.5]); box(metal, F, 0, 1.5, 6.5, 6.7, -11.1, 0)
    block(metal, -45.8, -39.6, -46.5, -43.3, 6.3, 6.5, 'r'); poly(metal, [[-39.6, -46.5, 6.3], [-39.6, -43.3, 6.3], [-39.6, -43.3, 6.5], [-39.6, -46.5, 6.5]], [1, 0, 0])
    for (const [x, y] of [[-45.7, -46.4], [-45.7, -43.6], [-39.8, -46.4], [-39.8, -43.6], [-38.35, -41], [-38.35, -46.3]]) block(metal, x, x + 0.2, y, y + 0.2, 0.4, 6.32, 'bt')
    if (detail) { railing(metal, [[-39.5, -43.2], [-39.5, -35.5]], 6.7, 1.05, 1.8, 2); railing(metal, [[-38.2, -35.5], [-38.2, -46.4], [-45.7, -46.4], [-45.7, -43.4], [-41.5, -43.4]], 6.7, 1.05, 1.8, 2); for (const y of [-46, -45]) bar(metal, [-45.2, y, 1.2], [-40.4, y, 6.4], 0.18) }
  }

  for (const p of [brick, lit, dark, metal, felt, blue]) for (let v = 1; v < p.pos.length; v += 3) if (p.pos[v] > 0.55) p.pos[v] += LIFT

  return [
    { part: brick, material: finish('dasa-brick', 0xbd5d45, 0.9) },
    { part: lit, material: { ...PALETTE.window, color: 0x4d5f6e } },
    { part: dark, material: { ...PALETTE.glass, color: 0x566a79 } },
    { part: metal, material: finish('dasa-white-metal', 0xdfe3e5, 0.6) },
    { part: felt, material: finish('dasa-roofing', 0x9fa09d) },
    { part: blue, material: finish('dasa-turquoise', 0x3f9aa6, 0.7) },
  ] as { part: Part; material: MaterialSpec }[]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const file = `models/${ID}${detail ? '.detail' : ''}.glb`, parts = build(detail)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb(ID, parts, { license: 'CC0-1.0' }))
    console.log(file, parts.reduce((n: number, p) => n + p.part.triangles, 0), 'triangles', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
