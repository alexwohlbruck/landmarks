/**
 * Sowjetischer Pavillon, Leipzig: the head building of hall 12 of the old trade fair, since 2019 the city archive.
 * A columned front hall (1923-24), the plastered portal and tower with the gilt spire and the red star (1950-52),
 * and the archive behind it. The state modelled is that of 2024.
 *
 * Model frame: x right seen from the street, y to the rear, z up; the front faces north-east (placement bearing 220.1).
 * Measured: plan from OSM way/865889976 and its parts, heights from DOM1 and LoD2 (GeoSN), the portal, bays, windows
 * and lettering from Commons photos scaled by the plan. Published: the star stands at about 64 m (Wikipedia).
 * Ground: the site falls about 3.3 m from the street to the rear, so y = 0 is the lowest ground; the walls run
 * plain down to it and doors, steps and windows sit at the height of the real street side.
 * The spire is gold leaf: it shines in "Leipzig-Messehalle-12-03.jpg".
 * Estimated: depth of the niches, glazing bars, the relief of the spire. Simplified: the motifs of the ceramic arch.
 * Invented: windows in the rear sides above the low wings. Left out: flags, lamps, bicycle stands, signs.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE } from './palette'
import { kit, range, type XY, type Win } from './leipzig-neues-rathaus'
import { write, limb } from './leipzig-kroch-hochhaus'
import { strokes, type Pt } from './lettering'

const PLASTER = finish('leipzig-pavilion-plaster', 0xdad5cf)
const STONE = finish('leipzig-pavilion-stone', 0xbfb8ab)
const GREY = finish('leipzig-pavilion-grey-stone', 0x7f7c75) // walls behind the columns, cornice, roofs, steps, lettering, opal glass
const GOLD = finish('leipzig-gold-leaf', 0xe8bf5a, 0.28, 1)
const RED = finish('leipzig-soviet-red', 0x8d4033) // the star and the ceramic arch of the portal
const GLASS: MaterialSpec = { ...PALETTE.window, color: 0x4e5a62 }

/** Heights below are metres above 122.96 m a.s.l., the zero of the DOM1 extract; the model's y = 0 lies BASE above that. */
const BASE = 2.03
const FLOOR = 6.25, SOFFIT = 16.9, EAVE = 18.95, FRONT = -23.9, SIDE = 41.1, PX = 43.65, PY = -26.9

export function build(detail: boolean) {
  const full = range(9).map(() => new Part()), half = range(9).map(() => new Part())
  const K = (P: Part[]) => kit(detail, P[0], P[1], P[2], P[2], P[5])
  const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
  type Kit = ReturnType<typeof K>
  const box = (k: Kit, p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o = 'frblt', top = p) => {
    if (x0 > x1) [x0, x1] = [x1, x0]
    const q = (a: V3[], n: V3, t = p) => k.poly(t, a, n)
    if (o.includes('f')) q([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (o.includes('b')) q([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (o.includes('l')) q([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (o.includes('r')) q([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (o.includes('t')) q([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], UP, top)
    if (o.includes('u')) q([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], DN)
  }
  const flat = (k: Kit, p: Part, x0: number, x1: number, y0: number, y1: number, z: number, n = UP) => k.poly(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], n)
  /** A flat roof with a raised edge: wall tops `w` wide, the roof `d` lower. */
  const tray = (k: Kit, edge: Part, roof: Part, x0: number, x1: number, y0: number, y1: number, z: number, d: number, w = 0.35) => {
    if (x0 > x1) [x0, x1] = [x1, x0]
    const A = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as XY[], B = [[x0 + w, y0 + w], [x1 - w, y0 + w], [x1 - w, y1 - w], [x0 + w, y1 - w]] as XY[]
    range(4).forEach((i) => {
      const j = (i + 1) % 4, n: V3 = [[0, 1, 0], [-1, 0, 0], [0, -1, 0], [1, 0, 0]][i] as V3
      k.poly(edge, [[...A[i], z], [...A[j], z], [...B[j], z], [...B[i], z]], UP)
      k.poly(edge, [[...B[i], z - d], [...B[j], z - d], [...B[j], z], [...B[i], z]], n)
    })
    flat(k, roof, x0 + w, x1 - w, y0 + w, y1 - w, z - d)
  }

  // =================================================================== one half, mirrored at the end
  {
    const [plaster, stone, grey, gold, red, win] = half, k = K(half), { poly, face, mould } = k
    type F = ReturnType<typeof face>

    /** The pair of windows of one bay in the wall behind the columns. */
    const bars = (f: F, w: Win, rows: number[]) => {
      if (!detail) return
      const D = -(w.dep ?? 0.2), l = w.c - w.w / 2, r = w.c + w.w / 2
      f.block(stone, w.c - 0.07, w.c + 0.07, w.b, w.t, D, D + 0.12, 'lr')
      for (const s of [l + 0.05, r - 0.05]) f.block(stone, s - 0.05, s + 0.05, w.b, w.t, D, D + 0.12, 'lr')
      for (const s of [-1, 1]) f.block(stone, w.c + (s * w.w) / 4 - 0.035, w.c + (s * w.w) / 4 + 0.035, w.b, w.t, D, D + 0.07, 'lr')
      rows.forEach((t) => { const z = w.b + (w.t - w.b) * t, m = Math.abs(t - 0.5) < 0.01 || t === 1 || t === 0, h = m ? 0.06 : 0.035; f.block(stone, l, r, Math.max(w.b, z - h), Math.min(w.t, z + h), D, D + (m ? 0.14 : 0.08), 'tb') })
    }
    const lower = (c: number, w = 1.5): Win => ({ c, w, b: 7.26, t: 10.1, dep: 0.22 }), upper = (c: number, w = 1.5): Win => ({ c, w, b: 12.3, t: 16.3, dep: 0.22 })
    const back = (f: F, cs: number[], w = 1.5, door = -1) => {
      const lo = cs.map((c, i): Win => (i === door ? { ...lower(c, w), b: FLOOR } : lower(c, w))), hi = cs.map((c): Win => (w < 1.5 ? { ...upper(c, w), t: 15.9 } : upper(c, w))) // the one in the passage ends below its ceiling
      f.wall(grey, 0, f.w, FLOOR - 0.1, 11.2, lo); f.wall(grey, 0, f.w, 11.2, SOFFIT, hi)
      lo.forEach((o, i) => bars(f, o, i === door ? [0, 0.28, 0.5, 0.75, 1] : [0, 0.25, 0.5, 0.75, 1])); hi.forEach((o) => bars(f, o, [0, 1 / 6, 1 / 3, 0.5, 2 / 3, 5 / 6, 1]))
      if (detail) for (const o of [...lo.filter((_, i) => i !== door), ...hi]) f.block(stone, o.c - o.w / 2 - 0.06, o.c + o.w / 2 + 0.06, o.b - 0.12, o.b, 0, 0.1, 'lrtb')
    }
    // ---- the colonnade: front and side
    const wallF = face([7.2, FRONT], [SIDE, FRONT]), wallS = face([SIDE, FRONT], [SIDE, -3.1])
    back(face([7.2, FRONT], [9.4, FRONT]), [1.1], 1.2)
    for (const [a, b] of [[7.26, 10.1], [12.3, 15.9]]) poly(half[7], [[7.7, FRONT + 0.28, a], [8.9, FRONT + 0.28, a], [8.9, FRONT + 0.28, b], [7.7, FRONT + 0.28, b]], [0, -1, 0]) // panes at the end of the narrow passage, kept
    back(face([12.4, FRONT], [SIDE, FRONT]), range(9).map((i) => 16.68 + 2.8 * i - 12.4), 1.5, 0)
    back(wallS, range(6).map((i) => 1.85 + 2.96 * i), 1.5)
    const col = (x0: number, x1: number, y0: number, y1: number, o = 'frbl') => box(k, stone, x0, x1, y0, y1, FLOOR - 0.1, SOFFIT, o)
    for (const i of range(10)) col(14.9 + 2.8 * i, 15.65 + 2.8 * i, PY, -25.5)
    col(12.4, 13.0, PY, -25.5, 'fr'); box(k, half[6], 12.4, 13.0, PY, -25.5, FLOOR - 0.1, SOFFIT, 'b') // in the narrow bay by the portal: kept from the step that drops hidden triangles
   ; col(42.15, PX, PY, -25.45)
    for (const i of range(7)) col(42.2, PX, -23.9 + 2.96 * i, -23.15 + 2.96 * i)
    box(k, stone, SIDE, PX, -3.1, -2.4, BASE, SOFFIT)
    poly(grey, [[12.4, -25.5, FLOOR], [12.4, FRONT, FLOOR], [12.4, FRONT, SOFFIT], [12.4, -25.5, SOFFIT]], [1, 0, 0])
    // floor, soffit with its beams, entablature, cornice
    flat(k, grey, 12.4, 44.25, -28.9, FRONT, FLOOR); flat(k, grey, SIDE, 44.25, FRONT, -3.1, FLOOR)
    poly(grey, [[18.5, -28.9, BASE], [44.25, -28.9, BASE], [44.25, -28.9, FLOOR], [18.5, -28.9, FLOOR]], [0, -1, 0])
    poly(grey, [[44.25, -28.9, BASE], [44.25, -2.4, BASE], [44.25, -2.4, FLOOR], [44.25, -28.9, FLOOR]], [1, 0, 0])
    poly(grey, [[44.25, -2.4, BASE], [PX, -2.4, BASE], [PX, -2.4, FLOOR], [44.25, -2.4, FLOOR]], [0, 1, 0]); flat(k, grey, PX, 44.25, -3.1, -2.4, FLOOR)
    flat(k, stone, 12.4, PX, PY, FRONT, SOFFIT, DN); flat(k, stone, SIDE, PX, FRONT, -2.4, SOFFIT, DN)
    if (detail) {
      for (const i of range(10)) box(k, stone, 15.1 + 2.8 * i, 15.45 + 2.8 * i, -25.5, FRONT, SOFFIT - 0.35, SOFFIT, 'lru')
      for (const i of range(7)) box(k, stone, SIDE, 42.2, -23.7 + 2.96 * i, -23.35 + 2.96 * i, SOFFIT - 0.35, SOFFIT, 'fbu')
    }
    const edge: XY[] = [[12.6, PY], [PX, PY], [PX, -2.4], [40.5, -2.4]]
    mould(stone, edge, [[0, SOFFIT], [0, 17.95]], false, false)
    mould(grey, edge, detail ? [[0, 17.95], [0.14, 17.98], [0.14, 18.14], [0.22, 18.2], [0.36, 18.42], [0.7, 18.74], [0.78, 18.76], [0.78, EAVE], [-0.4, 19.0]] : [[0, 17.95], [0.16, 18.1], [0.75, 18.74], [0.78, EAVE], [-0.4, 19.0]], false, false)
    // hipped roofs of the front hall
    const e0 = PY + 0.4, xe = PX - 0.4, R = 19.9, yr = -15.6
    poly(grey, [[18.1, e0, 19], [xe, e0, 19], [34, yr, R], [18.1, yr, R]], UP); poly(grey, [[xe, e0, 19], [xe, -5.3, 19], [34, yr, R]], UP); poly(grey, [[18.1, yr, R], [34, yr, R], [xe, -5.3, 19], [18.1, -5.3, 19]], UP)
    flat(k, grey, 12.6, 18.1, e0, FRONT, 19); flat(k, grey, 40.4, xe, -5.3, -2.8, 19)
    poly(stone, [[40.5, -2.4, 14.3], [41.1, -2.4, 14.3], [41.1, -2.4, 17], [40.5, -2.4, 17]], [0, 1, 0])

    // ---- between the hall roof and the tower
    box(k, plaster, 17.6, 18.4, FRONT, -5.3, 18.9, 21.0, 'frlb'); box(k, grey, 17.52, 18.48, FRONT - 0.08, -5.3, 21.0, 21.1, 'frltub')
    const gab: XY[] = [[FRONT, 19.65], [yr, 21.1], [-5.3, 19.95]]
    poly(plaster, [[12.7, FRONT, 18.9], [17.6, FRONT, 18.9], [17.6, FRONT, 19.65], [12.7, FRONT, 19.65]], [0, -1, 0])
    for (const i of [0, 1]) poly(grey, [[12.7, ...gab[i]], [17.6, ...gab[i]], [17.6, ...gab[i + 1]], [12.7, ...gab[i + 1]]], UP)
    if (detail) { box(k, plaster, 14.4, 16.0, -14.4, -12.8, 20.4, 21.5, 'frbl'); flat(k, win, 14.5, 15.9, -14.3, -12.9, 21.42); tray(k, plaster, win, 14.4, 16.0, -14.4, -12.8, 21.5, 0.08, 0.14) }
    box(k, plaster, 9.8, 12.7, FRONT + 0.05, -5.3, 18.9, 21.45, 'frb'); flat(k, plaster, 12.3, 12.7, FRONT + 0.05, -5.3, 21.45); flat(k, plaster, 9.8, 12.3, FRONT + 0.05, FRONT + 0.4, 21.45)
    poly(plaster, [[12.3, FRONT + 0.4, 21.1], [12.3, -5.3, 21.1], [12.3, -5.3, 21.45], [12.3, FRONT + 0.4, 21.45]], [-1, 0, 0]); flat(k, grey, 9.8, 12.3, FRONT + 0.4, -5.3, 21.1)

    // ---- portal
    const YF = -29.5, YW = -28.7, T1 = 19.2, T0 = 18.95, HEAD = 16.0, PL = 6.95
    const pier = (x0: number, x1: number, o: string) => {
      const c = (x0 + x1) / 2, g = 0.2, zb = PL + 0.15, zt = 18.2, f = face([x0, YF], [x1, YF])
      { // with a groove of triangular plan
        f.wall(plaster, 0, c - g - x0, PL, T1); f.wall(plaster, c + g - x0, f.w, PL, T1); f.wall(plaster, c - g - x0, c + g - x0, PL, zb); f.wall(plaster, c - g - x0, c + g - x0, zt, T1)
        for (const e of [-1, 1]) poly(plaster, [[c + e * g, YF, zb], [c, YF + 0.42, zb], [c, YF + 0.42, zt], [c + e * g, YF, zt]], [-e, -0.5, 0])
        poly(plaster, [[c - g, YF, zb], [c + g, YF, zb], [c, YF + 0.42, zb]], UP); poly(plaster, [[c - g, YF, zt], [c + g, YF, zt], [c, YF + 0.42, zt]], DN)
      }
      box(k, plaster, x0, x1, YF, YW, PL, T1, o)
      box(k, grey, x0 - 0.06, x1 + 0.06, YF - 0.06, YW, FLOOR - 0.1, PL, 'flrtb')
      box(k, plaster, x0, x1, YW, YW + 0.4, T0 + 0.1, T1, 'lrb')
      box(k, grey, x0 - 0.07, x1 + 0.07, YF - 0.07, YW + 0.5, T1, T1 + 0.1, 'flrbtu')
    }
    pier(4.0, 7.0, 'lr'); pier(9.6, 12.6, 'lr')
    const w = face([0, YW], [12.6, YW])
    w.wall(plaster, 0, 3.7, HEAD, T0); w.wall(plaster, 3.7, 7.3, FLOOR - 0.1, T0); w.wall(plaster, 7.3, 9.3, HEAD + 0.05, T0); w.wall(plaster, 9.3, 12.6, FLOOR - 0.1, T0)
    box(k, grey, 0, 12.6, YW - 0.06, YW + 0.4, T0, T0 + 0.1, 'fbtu'); flat(k, grey, 0, 12.6, YW, FRONT + 0.05, T0)
    box(k, plaster, 9.3, 12.6, YW, PY, FLOOR - 0.1, T0, 'r'); poly(plaster, [[12.6, PY, SOFFIT], [12.6, FRONT, SOFFIT], [12.6, FRONT, T0], [12.6, PY, T0]], [1, 0, 0])
    poly(grey, [[12.6, YW, T0], [12.6, PY, T0], [12.6, PY, T0 + 0.1], [12.6, YW, T0 + 0.1]], [1, 0, 0])
    // the side passages
    poly(plaster, [[7.3, YW, FLOOR], [7.3, FRONT, FLOOR], [7.3, FRONT, HEAD + 0.05], [7.3, YW, HEAD + 0.05]], [1, 0, 0]); poly(plaster, [[9.3, YW, FLOOR], [9.3, FRONT, FLOOR], [9.3, FRONT, HEAD + 0.05], [9.3, YW, HEAD + 0.05]], [-1, 0, 0])
    flat(k, plaster, 7.3, 9.3, YW, FRONT, HEAD + 0.05, DN)
    // the vaulted hall of the main door
    const RV = 3.7, ZS = 13.82, YL = -28.0, YC = -25.55, N = detail ? 12 : 6, an = range(N + 1).map((i) => (Math.PI / 2) * (i / N)), V = (a: number, y: number, r = RV): V3 => [r * Math.cos(a), y, ZS + r * Math.sin(a)]
    flat(k, plaster, 0, RV, YW, YL, HEAD, DN)
    poly(plaster, [[RV, YW, FLOOR], [RV, YL, FLOOR], [RV, YL, HEAD], [RV, YW, HEAD]], [-1, 0, 0])
    const zc = 10.0
    for (const [p, y0, y1] of [[stone, YL, YC], [red, YC, FRONT + 0.3]] as [Part, number, number][]) {
      poly(plaster, [[RV, y0, FLOOR], [RV, y1, FLOOR], [RV, y1, zc], [RV, y0, zc]], [-1, 0, 0])
      poly(p, [[RV, y0, zc], [RV, y1, zc], [RV, y1, ZS], [RV, y0, ZS]], [-1, 0, 0])
      for (const i of range(N)) { const a = (an[i] + an[i + 1]) / 2, n = (t: number): V3 => [-Math.cos(t), 0, -Math.sin(t)]; poly(p, [V(an[i], y0), V(an[i], y1), V(an[i + 1], y1), V(an[i + 1], y0)], n(a), [n(an[i]), n(an[i]), n(an[i + 1]), n(an[i + 1])]) }
    }
    poly(plaster, [[0, YL, HEAD], [RV, YL, HEAD], [RV, YL, 17.6], [0, YL, 17.6]], [0, 1, 0]) // back of the lintel, seen from inside
    { // the corners between the lintel and the arch
      const k0 = an.filter((a) => ZS + RV * Math.sin(a) < HEAD - 0.01), pts = k0.map((a): XY => [RV * Math.cos(a), ZS + RV * Math.sin(a)]); pts.push([Math.sqrt(RV * RV - (HEAD - ZS) ** 2), HEAD])
      for (let i = 0; i + 1 < pts.length; i++) poly(stone, [[pts[i][0], YL, pts[i][1]], [RV, YL, pts[i][1]], [RV, YL, pts[i + 1][1]], [pts[i + 1][0], YL, pts[i + 1][1]]], [0, -1, 0])
    }
    // glazing: one dark sheet and its bars
    const g = face([0, FRONT], [RV, FRONT]), G = 0.3
    poly(win, [[0, FRONT + G, FLOOR], [RV, FRONT + G, FLOOR], [RV, FRONT + G, ZS], ...an.slice(1).map((a) => V(a, FRONT + G))], [0, -1, 0])
    const ring = (p: Part, r0: number, r1: number, y: number, y1?: number) => { for (const i of range(N)) {
      poly(p, [V(an[i], y, r0), V(an[i], y, r1), V(an[i + 1], y, r1), V(an[i + 1], y, r0)], [0, -1, 0])
      if (y1 !== undefined) for (const [r, s] of [[r0, -1], [r1, 1]]) poly(p, [V(an[i], y, r), V(an[i], y1, r), V(an[i + 1], y1, r), V(an[i + 1], y, r)], [s * Math.cos(an[i]), 0, s * Math.sin(an[i + 1])])
    } }
    g.block(stone, 0, RV, 9.9, 10.4, -G, -G + 0.1, 'tb')
    for (const x of [1.06, 2.13, 3.13]) { g.block(stone, x - 0.05, x + 0.05, FLOOR, ZS, -G, -G + 0.2, 'lr'); ring(stone, x - 0.05, x + 0.05, FRONT + G - 0.2, FRONT + G) }
    for (const z of [8.35, 9.9, 10.4, ZS]) g.block(stone, 0, RV, z - 0.05, z + 0.05, -G, -G + 0.18, 'tb')
    if (detail) {
      g.block(stone, 0, 0.05, FLOOR, 8.35, -G, -G + 0.18, 'r'); g.block(stone, 0, 0.05, ZS + 1.06, ZS + RV, -G, -G + 0.18, 'r')
      const d: XY = [Math.SQRT1_2, Math.SQRT1_2]; for (const s of [-1, 1]) poly(stone, [1.06, 3.68].map((r): V3 => [d[0] * r + s * 0.035, FRONT + G - 0.18, ZS + d[1] * r - s * 0.035]).concat([1.06, 3.68].map((r): V3 => [d[0] * r + s * 0.035, FRONT + G, ZS + d[1] * r - s * 0.035]).reverse()), [s, 0, -s])
      poly(stone, [[d[0] * 1.06 - 0.035, FRONT + G - 0.18, ZS + d[1] * 1.06 + 0.035], [d[0] * 1.06 + 0.035, FRONT + G - 0.18, ZS + d[1] * 1.06 - 0.035], [d[0] * 3.68 + 0.035, FRONT + G - 0.18, ZS + d[1] * 3.68 - 0.035], [d[0] * 3.68 - 0.035, FRONT + G - 0.18, ZS + d[1] * 3.68 + 0.035]], [0, -1, 0])
      // ceramic relief on the side of the arch: blast furnace, pylon, star, vine leaves
      const q = face([RV, FRONT], [RV, YC]), m = 0.82, line = (p: Part, a: XY, b: XY, t = 0.05) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(-(b[1] - a[1]) / l) * t, ((b[0] - a[0]) / l) * t]; q.prism(p, [[a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], 0, 0.06, false) }
      for (const [i, h] of [[0, 0.36], [1, 0.34], [2, 0.3]]) q.block(stone, m - h, m + h, 10.1 + i * 0.3, 10.32 + i * 0.3, 0, 0.08)
      q.block(grey, m - 0.2, m + 0.2, 11.0, 11.55, 0, 0.07)
      for (const e of [-1, 1]) { line(grey, [m + e * 0.38, 11.6], [m + e * 0.13, 12.6]); line(grey, [m + e * 0.13, 12.6], [m + e * 0.13, 13.75]); line(grey, [m + e * 0.62, 11.0], [m + e * 0.5, 12.3], 0.06) }
      for (const [z, h] of [[12.9, 0.42], [13.25, 0.55], [13.6, 0.68]]) line(grey, [m - h, z], [m + h, z], 0.045)
      for (const i of range(3)) { line(grey, [m - 0.13, 12.6 + i * 0.38], [m + 0.13, 12.98 + i * 0.38], 0.03) }
      for (const [x, z] of [[0.3, 12.1], [-0.3, 12.1], [0.62, 12.62], [-0.62, 12.62], [0, 12.0], [0.5, 10.75], [-0.5, 10.75], [0.62, 10.3], [-0.62, 10.3]]) q.prism(stone, [[m + x - 0.1, z], [m + x, z - 0.12], [m + x + 0.1, z], [m + x, z + 0.14]], 0, 0.12, false)
      for (const t of [0.14, 0.32, 0.5, 0.68, 0.86, 1.04, 1.22, 1.4]) { const a = t, c = V(a, (FRONT + YC) / 2, RV - 0.05), T: V3 = [-Math.sin(a), 0, Math.cos(a)], s = 0.13; poly(stone, [[c[0] + T[0] * s, c[1], c[2] + T[2] * s], [c[0], c[1] + s, c[2]], [c[0] - T[0] * s, c[1], c[2] - T[2] * s], [c[0], c[1] - s, c[2]]], [-Math.cos(a), 0, -Math.sin(a)]) }
    }

    // ---- terrace in front of the portal and its steps
    const ys = -31.1
    flat(k, grey, 0, 18.5, ys, FRONT, FLOOR); flat(k, grey, 0, 3.7, FRONT, FRONT + 0.3, FLOOR)
    const nS = detail ? 5 : 3, zf = 5.5
    for (const i of range(nS)) { const t = 1.98 / nS; box(k, grey, 0, 18.5, ys - t * (i + 1), ys - t * i, i === nS - 1 ? BASE : FLOOR - ((FLOOR - zf) * (i + 2)) / (nS + 1), FLOOR - ((FLOOR - zf) * (i + 1)) / (nS + 1), 'frt') }
    poly(grey, [[0, ys, FLOOR - (FLOOR - zf) / (nS + 1)], [18.5, ys, FLOOR - (FLOOR - zf) / (nS + 1)], [18.5, ys, FLOOR], [0, ys, FLOOR]], [0, -1, 0])
    box(k, grey, 18.5, 18.85, ys - 2.0, -28.9, BASE, FLOOR + 0.05)
    if (detail) { // handrails
      const post = (x: number, y: number, z: number, h = 0.95) => box(k, half[8], x - 0.04, x + 0.04, y - 0.04, y + 0.04, z - 0.05, z + h, 'frbl')
      for (const i of range(10)) post(18.95 + 2.8 * i, -28.75, FLOOR); box(k, grey, 18.9, 44.19, -28.8, -28.7, FLOOR + 0.9, FLOOR + 1, 'frbltu')
      for (const x of [8.45, 17.9]) { post(x, ys + 0.2, FLOOR); post(x, ys - 1.9, zf + 0.2, 0.9); const a: V3[] = [[x, ys + 0.2, FLOOR + 0.95], [x, ys - 1.9, zf + 1.12]]; limb(grey, a, [0.05, 0.05], 4) }
    }

    // ---- tower body: pilaster strips and sunk fields
    const OUT = 0.42, BX = 9.85, Y0 = -23.65, Y1 = -5.35, B0 = 18.9, B1 = 29.4, mid = (Y0 + Y1) / 2
    const side = (f: F, c: number, h: number, both: boolean, z0: number) => { // c: middle of the face, h: half its width
      const s = h / (9.85 + OUT), z1 = z0 + 0.7
      f.wall(plaster, 0, f.w, z0, B1 - 0.05)
      const strip = (a: number, b: number, d: number, z: number, o: string) => { f.block(z < B1 && z > B1 - 1 ? grey : plaster, a, b, z0, z, 0, d, o); if (z === B1) f.block(grey, a - 0.03, b + 0.03, B1, B1 + 0.1, 0, d + 0.05, 'lrtb') }
      for (const e of both ? [-1, 1] : [1]) {
        const S = (a: number, b: number, d: number, z: number, o: string) => (e > 0 ? strip(c + a * s, c + b * s, d, z, o) : strip(c - b * s, c - a * s, d, z, o.replace('l', 'L').replace('r', 'l').replace('L', 'r')))
        S(3.42, 5.47, OUT, B1, 'lrt'); S(8.2, 9.85 + OUT, OUT, B1, 'lt'); S(5.47, 8.2, 0.32, z1, 't')
        S(5.47, 5.54, 0.2, B1 - 0.06, 'rt'); S(8.13, 8.2, 0.2, B1 - 0.06, 'lt')
        if (e > 0) f.block(plaster, both ? c - 3.42 * s : 0, c + 3.42 * s, z0, B1, 0, 0.28, 't'); if (e > 0) f.block(grey, both ? c - 3.42 * s : 0, c + 3.42 * s, B1, B1 + 0.1, 0, 0.33, 'tb')
      }
    }
    side(face([0, Y0], [BX, Y0]), 0, BX + OUT, false, B0)
    side(face([BX, Y0], [BX, Y1]), (Y1 - Y0) / 2, (Y1 - Y0) / 2 + OUT, true, 20.9)
    { const f = face([BX, Y1], [0, Y1]); // the back looks the same
      f.wall(plaster, 0, f.w, 20.4, B1 - 0.05); const m = f.w
      f.block(plaster, m - 3.42, m, 20.4, B1, 0, 0.28, 't'); f.block(plaster, m - 5.47, m - 3.42, 20.4, B1, 0, OUT, 'lrt'); f.block(plaster, -OUT, m - 8.2, 20.4, B1, 0, OUT, 'rt'); f.block(plaster, m - 8.2, m - 5.47, 20.4, 21.1, 0, 0.18, 't') }
    const ib = BX - 0.3, rt = 29.0
    poly(plaster, [[0, Y0, B1 - 0.05], [BX, Y0, B1 - 0.05], [ib, Y0 + 0.3, B1 - 0.05], [0, Y0 + 0.3, B1 - 0.05]], UP); poly(plaster, [[BX, Y0, B1 - 0.05], [BX, Y1, B1 - 0.05], [ib, Y1 - 0.3, B1 - 0.05], [ib, Y0 + 0.3, B1 - 0.05]], UP); poly(plaster, [[0, Y1, B1 - 0.05], [BX, Y1, B1 - 0.05], [ib, Y1 - 0.3, B1 - 0.05], [0, Y1 - 0.3, B1 - 0.05]], UP)
    poly(plaster, [[0, Y0 + 0.3, rt], [ib, Y0 + 0.3, rt], [ib, Y0 + 0.3, B1 - 0.05], [0, Y0 + 0.3, B1 - 0.05]], [0, 1, 0]); poly(plaster, [[ib, Y0 + 0.3, rt], [ib, Y1 - 0.3, rt], [ib, Y1 - 0.3, B1 - 0.05], [ib, Y0 + 0.3, B1 - 0.05]], [-1, 0, 0]); poly(plaster, [[0, Y1 - 0.3, rt], [ib, Y1 - 0.3, rt], [ib, Y1 - 0.3, B1 - 0.05], [0, Y1 - 0.3, B1 - 0.05]], [0, -1, 0])
    const YT = -14.6, q0 = YT - 3.5, q1 = YT + 3.5, ry = 29.3
    poly(grey, [[0, Y0 + 0.3, rt], [ib, Y0 + 0.3, rt], [3.5, q0, ry], [0, q0, ry]], UP); poly(grey, [[ib, Y0 + 0.3, rt], [ib, Y1 - 0.3, rt], [3.5, q1, ry], [3.5, q0, ry]], UP); poly(grey, [[ib, Y1 - 0.3, rt], [0, Y1 - 0.3, rt], [0, q1, ry], [3.5, q1, ry]], UP)
    void mid
    // base of the spire
    box(k, plaster, 0, 3.5, q0, q1, 29.2, 35.5, 'frb'); box(k, grey, 0, 3.57, q0 - 0.07, q1 + 0.07, 35.5, 35.62, 'frbtu')

    // ---- spire, drawn whole side by side: front and back halves, and the side face
    const S0 = 2.0, S1 = 0.5, ZA = 35.6, ZB = 61.2, hw = (z: number) => S0 + ((S1 - S0) * (z - ZA)) / (ZB - ZA)
    const nC = detail ? 13 : 1
    for (const i of range(nC)) {
      const a = ZA + ((ZB - ZA) * i) / nC, b = ZA + ((ZB - ZA) * (i + 1)) / nC, lip = detail ? 0.045 : 0, A = hw(a) + lip, B = hw(b)
      for (const s of [-1, 1]) { poly(gold, [[0, YT + s * A, a], [A, YT + s * A, a], [B, YT + s * B, b], [0, YT + s * B, b]], [0, s, 0.05]); if (detail && i) poly(gold, [[0, YT + s * A, a], [A, YT + s * A, a], [hw(a), YT + s * hw(a), a], [0, YT + s * hw(a), a]], DN) }
      poly(gold, [[A, YT - A, a], [A, YT + A, a], [B, YT + B, b], [B, YT - B, b]], [1, 0, 0.05]); if (detail && i) poly(gold, [[A, YT - A, a], [A, YT + A, a], [hw(a), YT + hw(a), a], [hw(a), YT - hw(a), a]], DN)
    }
    const o = 0.2, rb = 0.17 // ridged ribs on the middle of each face and along the edges
    for (const s of [-1, 1]) {
      const P = (x: number, d: number, z: number): V3 => [x, YT + s * (hw(z) + d), z]
      poly(gold, [P(0, o, ZA), P(rb, 0, ZA), P(rb * 0.7, 0, ZB), P(0, o * 0.7, ZB)], [0.7, s * 0.6, 0])
      const c = (x: number, y: number, z: number): V3 => [hw(z) + x, YT + s * (hw(z) + y), z], t = 0.2, u = 0.13
      for (const [p, r, n] of [[[0, -t], [u, -0.02], [1, -s * 0.5, 0]], [[u, -0.02], [-0.02, u], [1, s, 0]], [[-0.02, u], [-t, 0], [-0.5, s, 0]]] as [XY, XY, V3][]) poly(gold, [c(...p, ZA), c(...r, ZA), c(...r, ZB), c(...p, ZB)], n)
    }
    const M = (y: number, d: number, z: number): V3 => [hw(z) + d, YT + y, z]
    for (const e of [-1, 1]) poly(gold, [M(0, o, ZA), M(e * rb, 0, ZA), M(e * rb * 0.7, 0, ZB), M(0, o * 0.7, ZB)], [0.6, e * 0.7, 0])
  }

  // =================================================================== what is drawn whole
  {
    const [plaster, stone, grey, gold, red, win] = full, k = K(full), { poly, face, mould, lathe } = k, YT = -14.6
    // top of the spire: cup with leaves, mast, ball, star
    lathe(gold, 0, YT, [[0.5, 60.9], [0.66, 61.25], [0.66, 61.4]], detail ? 12 : 6); lathe(grey, 0, YT, [[0.66, 61.4], [0.3, 61.38]], detail ? 12 : 6)
    lathe(gold, 0, YT, detail ? [[0.36, 61.3], [0.19, 64.05], [0.27, 64.12], [0.33, 64.35], [0.27, 64.6], [0.14, 64.7], [0.14, 65.6]] : [[0.36, 61.3], [0.2, 64.0], [0.36, 64.35], [0.16, 64.7], [0.16, 65.6]], detail ? 12 : 6)
    const nL = detail ? 12 : 8
    for (const i of range(nL)) {
      const a = (2 * Math.PI * (i + 0.5)) / nL, c: V3 = [Math.cos(a), Math.sin(a), 0], t: V3 = [-Math.sin(a), Math.cos(a), 0], wd = detail ? 0.12 : 0.2
      const P = (r: number, s: number, z: number): V3 => [c[0] * r + t[0] * s, YT + c[1] * r + t[1] * s, z]
      const A = P(0.58, 0, 60.5), L = P(0.76, -wd, 61.5), Rr = P(0.76, wd, 61.5), T = P(0.9, 0, 62.6), O = P(0.84, 0, 61.5), I = P(0.7, 0, 61.5)
      for (const [x, y, z, n] of [[A, O, L, [c[0] - t[0], c[1] - t[1], 0]], [A, Rr, O, [c[0] + t[0], c[1] + t[1], 0]], [L, O, T, [c[0] - t[0], c[1] - t[1], 0]], [O, Rr, T, [c[0] + t[0], c[1] + t[1], 0]], [A, L, I, [-c[0] - t[0], -c[1] - t[1], 0]], [A, I, Rr, [-c[0] + t[0], -c[1] + t[1], 0]], [L, T, I, [-c[0] - t[0], -c[1] - t[1], 0]], [I, T, Rr, [-c[0] + t[0], -c[1] + t[1], 0]]] as [V3, V3, V3, V3][]) poly(gold, [x, y, z], n)
    }
    const RS = 1.5, ZC = 66.05, sp = (r: number, i: number): V3 => { const a = Math.PI / 2 + (Math.PI * i) / 5; return [r * Math.cos(a), YT, ZC + r * Math.sin(a)] }, rim = range(10).map((i) => sp(i % 2 ? RS * 0.4 : RS, i))
    for (const s of [-1, 1]) { const c: V3 = [0, YT + s * 0.34, ZC]; rim.forEach((p, i) => { const q = rim[(i + 1) % 10]; poly(red, [p, q, c], [0, s, 0]); if (detail) { limb(gold, [p, c], [0.02, 0.035], 4) } }) }
    if (detail) rim.forEach((p, i) => limb(gold, [p, rim[(i + 1) % 10]], i % 2 ? [0.05, 0.03] : [0.03, 0.05], 4))

    // ---- rear part: archive halls round an upper courtyard. The two sides differ by about a metre.
    const H = 21.0, MID = 17.4, LOW = 14.1, YE = 28.4
    const court: [number, number, number, number] = [-15.5, 14.1, 3.4, 20.3]
    const back = face([23.1, YE], [-24.4, YE]); back.wall(plaster, 0, back.w, BASE, H)
    for (const e of [-1, 1]) {
      const yb = e > 0 ? 4.9 : 1.5, xi = e > 0 ? 23.1 : 24.4, xs = e > 0 ? 29.25 : 29.55, xo = 41.6, xm = 40.5, F = (a: XY, b: XY) => (e > 0 ? face([a[0], a[1]], [b[0], b[1]]) : face([-b[0], b[1]], [-a[0], a[1]]))
      // high cross wing
      F([xm, -5.3], [xm, yb]).wall(plaster, 0, yb + 5.3, LOW - 0.6, H); { const f = F([xm, yb], [xi, yb]); f.wall(plaster, 0, f.w, LOW - 0.6, H); if (detail) { const c = e > 0 ? 3 : f.w - 3; f.block(win, c - 0.5, c + 0.5, 16.6, 17.9, 0, 0.06); f.block(plaster, c - 0.6, c + 0.6, 16.45, 16.6, 0, 0.12); f.block(plaster, c - 0.6, c + 0.6, 17.9, 18.05, 0, 0.12); for (const s of [-1, 1]) f.block(plaster, c + s * 0.55 - 0.05, c + s * 0.55 + 0.05, 16.6, 17.9, 0, 0.12) } }
      // clerestory above the lower strip of roof
      { const f = F([xi, yb], [xi, YE]), n = 6, L = f.w; f.wall(plaster, 0, L, MID - 0.3, H, range(n).map((i) => ({ c: (L * (i + 0.5)) / n, w: L / n - 0.7, b: 18.1, t: 19.7, dep: 0.25 }))); if (detail) for (const i of range(n)) for (const s of [-1, 1]) f.block(grey, (L * (i + 0.5)) / n + s * 0.55 - 0.05, (L * (i + 0.5)) / n + s * 0.55 + 0.05, 18.1, 19.7, -0.25, -0.13, 'lr') }
      { const f = F([xs, yb], [xs, YE]); f.wall(plaster, 0, f.w, LOW - 0.6, MID + 0.8) }
      flat(k, grey, e * xi, e * (xs - 0.35), yb, YE - 0.35, MID); flat(k, plaster, e * (xs - 0.35), e * xs, yb, YE, MID + 0.8); poly(plaster, [[e * (xs - 0.35), yb, MID], [e * (xs - 0.35), YE - 0.35, MID], [e * (xs - 0.35), YE - 0.35, MID + 0.8], [e * (xs - 0.35), yb, MID + 0.8]], [-e, 0, 0])
      { const f = F([xs, YE], [xi, YE]); f.wall(plaster, 0, f.w, BASE, MID + 0.8); flat(k, plaster, e * xi, e * (xs - 0.35), YE - 0.35, YE, MID + 0.8); poly(plaster, [[e * xi, YE - 0.35, MID], [e * (xs - 0.35), YE - 0.35, MID], [e * (xs - 0.35), YE - 0.35, MID + 0.8], [e * xi, YE - 0.35, MID + 0.8]], [0, -1, 0]) }
      // low wing with two storeys of offices
      { const f = F([xo, YE], [xs, YE]); f.wall(plaster, 0, f.w, BASE, LOW + 0.2) }
      const f = F([xo, -2.4], [xo, YE]), n = 7, bw = f.w / n, rows: XY[] = [[6.9, 8.7], [10.35, 12.25]]
      const ws = (b: number, t: number): Win[] => range(n).flatMap((i) => (detail ? [-1.07, 0, 1.07].map((s) => ({ c: bw * (i + 0.5) + s, w: 0.76, b, t, dep: 0.28 })) : [{ c: bw * (i + 0.5), w: 2.9, b, t }]))
      f.wall(plaster, 0, f.w, BASE, 9.6, ws(...rows[0])); f.wall(plaster, 0, f.w, 9.6, 12.95, ws(...rows[1]))
      f.block(plaster, 0, f.w, BASE, 6.3, 0, 0.1, 't')
      for (const i of range(n + 1)) { const s = Math.min(f.w - 0.2, Math.max(0.2, bw * i)); f.block(plaster, s - 0.2, s + 0.2, BASE, 12.95, 0, 0.18, 'lrt'); if (detail) f.block(grey, s - 0.06, s + 0.06, 5.0, 12.95, 0.18, 0.3, 'lrtb') }
      if (detail) for (const [b] of rows) for (const i of range(n)) f.block(grey, bw * (i + 0.5) - 1.55, bw * (i + 0.5) + 1.55, b - 0.12, b, 0, 0.12, 'lrtb')
      const line: XY[] = e > 0 ? [[xo, -2.4], [xo, YE]] : [[-xo, YE], [-xo, -2.4]]
      mould(plaster, line, [[0, 12.95], [0.36, 13.3], [0.36, 13.75], [0, 13.75]], false, true); mould(grey, line, [[0.36, 13.75], [0.42, 13.78], [0.42, 13.9], [0, 13.92]], false, true); flat(k, grey, e * (xo - 0.36), e * xo, -2.4, YE, 13.92)
      const g = F([xo - 0.35, -2.4], [xo - 0.35, YE]); g.wall(plaster, 0, g.w, 13.9, LOW + 0.2)
      const X = xo - 0.35, Z = LOW + 0.2
      flat(k, plaster, e * (X - 0.3), e * X, -2.4, YE, Z); poly(plaster, [[e * (X - 0.3), -2.4, LOW - 0.5], [e * (X - 0.3), YE - 0.3, LOW - 0.5], [e * (X - 0.3), YE - 0.3, Z], [e * (X - 0.3), -2.4, Z]], [-e, 0, 0])
      flat(k, plaster, e * xs, e * (X - 0.3), YE - 0.3, YE, Z); poly(plaster, [[e * xs, YE - 0.3, LOW - 0.5], [e * (X - 0.3), YE - 0.3, LOW - 0.5], [e * (X - 0.3), YE - 0.3, Z], [e * xs, YE - 0.3, Z]], [0, -1, 0])
      flat(k, grey, e * xs, e * (X - 0.3), yb, YE - 0.3, LOW - 0.5); flat(k, grey, e * xm, e * (X - 0.3), -2.6, yb, LOW - 0.5)
      poly(plaster, [[e * 40.4, -2.4, 13.5], [e * 41.1, -2.4, 13.5], [e * 41.1, -2.4, Z], [e * 40.4, -2.4, Z]], [0, -1, 0]); poly(plaster, [[e * 40.4, -2.1, 13.5], [e * X, -2.1, 13.5], [e * X, -2.1, Z], [e * 40.4, -2.1, Z]], [0, 1, 0]); flat(k, plaster, e * 40.4, e * X, -2.4, -2.1, Z)
      // roof plant
      if (detail) box(k, stone, e * 26, e * 31, -4.3, -2.9, 20.6, 21.7)
    }
    // the big roof with its hole, parapets all round
    const w = 0.35, r = H - 0.35, [cx0, cx1, cy0, cy1] = court, xl = -24.4, xr = 23.1
    const fr = face([-40.5, -5.3], [40.5, -5.3]); fr.wall(plaster, 0, fr.w, 18.9, H)
    flat(k, plaster, -40.5, 40.5, -5.3, -5.3 + w, H); poly(plaster, [[-40.5, -5.3 + w, r], [40.5, -5.3 + w, r], [40.5, -5.3 + w, H], [-40.5, -5.3 + w, H]], [0, 1, 0])
    for (const [e, yb, xi] of [[-1, 1.5, 24.4], [1, 4.9, 23.1]]) {
      flat(k, plaster, e * (40.5 - w), e * 40.5, -5.3 + w, yb, H); poly(plaster, [[e * (40.5 - w), -5.3 + w, r], [e * (40.5 - w), yb - w, r], [e * (40.5 - w), yb - w, H], [e * (40.5 - w), -5.3 + w, H]], [-e, 0, 0])
      flat(k, plaster, e * (xi - w), e * (40.5 - w), yb - w, yb, H); poly(plaster, [[e * (xi - w), yb - w, r], [e * (40.5 - w), yb - w, r], [e * (40.5 - w), yb - w, H], [e * (xi - w), yb - w, H]], [0, -1, 0])
      flat(k, plaster, e * (xi - w), e * xi, yb, YE, H); poly(plaster, [[e * (xi - w), yb - w, r], [e * (xi - w), YE - w, r], [e * (xi - w), YE - w, H], [e * (xi - w), yb - w, H]], [-e, 0, 0])
      flat(k, grey, e * (xi - w), e * (40.5 - w), -5.3 + w, yb - w, r)
    }
    flat(k, plaster, xl, xr, YE - w, YE, H); poly(plaster, [[xl, YE - w, r], [xr, YE - w, r], [xr, YE - w, H], [xl, YE - w, H]], [0, -1, 0])
    flat(k, grey, xl + w, xr - w, -5.3 + w, cy0 - w, r); flat(k, grey, xl + w, xr - w, cy1 + w, YE - w, r); flat(k, grey, xl + w, cx0 - w, cy0 - w, cy1 + w, r); flat(k, grey, cx1 + w, xr - w, cy0 - w, cy1 + w, r)
    const C = [[cx0, cy0], [cx1, cy0], [cx1, cy1], [cx0, cy1]] as XY[], D = [[cx0 - w, cy0 - w], [cx1 + w, cy0 - w], [cx1 + w, cy1 + w], [cx0 - w, cy1 + w]] as XY[], CF = 14.0
    range(4).forEach((i) => { const j = (i + 1) % 4, n = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][i] as V3, m = n.map((v) => -v) as V3
      poly(plaster, [[...C[i], CF], [...C[j], CF], [...C[j], H], [...C[i], H]], m); poly(plaster, [[...C[i], H], [...C[j], H], [...D[j], H], [...D[i], H]], UP); poly(plaster, [[...D[i], r], [...D[j], r], [...D[j], H], [...D[i], H]], n) })
    flat(k, grey, cx0, cx1, cy0, cy1, CF)
    if (detail) { box(k, stone, -11, -1.5, 5.2, 7.2, CF, CF + 0.5); box(k, stone, 1.5, 11, 5.2, 7.2, CF, CF + 0.5); box(k, stone, -0.9, 0.9, cy0, cy1, CF, CF + 0.15); box(k, plaster, -9.9, -6.2, -4.0, -2.9, r, 22.8) }

    // ---- STADTARCHIV / LEIPZIG on the lintel
    for (const [text, width, z] of [['STADTARCHIV', 5.84, 17.5], ['LEIPZIG', 3.39, 16.62]] as [string, number, number][]) roman(grey, text, width, detail ? 0.65 : 0.68, z, -28.7, detail)
  }

  // mirror the half
  half.forEach((h, i) => {
    const t = full[i], n = h.pos.length / 9
    t.pos.push(...h.pos); t.nrm.push(...h.nrm); t.uv.push(...h.uv)
    for (let q = 0; q < n; q++) for (const c of [0, 2, 1]) { const o = q * 9 + c * 3; t.pos.push(-h.pos[o], h.pos[o + 1], h.pos[o + 2]); t.nrm.push(-h.nrm[o], h.nrm[o + 1], h.nrm[o + 2]); t.uv.push(0, 0) }
  })
  for (const p of full) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= BASE
  return [PLASTER, STONE, GREY, GOLD, RED, GLASS].map((material, i) => ({ part: full[i], material, after: i === 1 ? full[6] : i === 5 ? full[7] : i === 2 ? full[8] : undefined }))
}

/** Bold roman capitals, thick and thin strokes with serifs, one unit high, centred on x = 0. */
function roman(p: Part, text: string, width: number, h: number, z: number, y: number, detail: boolean) {
  const B = 0.2, M = 0.16, T = 0.07, hi = 1 - T / 2, lo = T / 2
  const sf = (x: number, top: boolean, l = 0.19): [number, Pt[]] => [T, [[x - l, top ? hi : lo], [x + l, top ? hi : lo]]]
  const stem = (x: number): [number, Pt[]][] => [[B, [[x, 0], [x, 1]]], sf(x, true), sf(x, false)]
  const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = detail ? 9 : 5): Pt[] => range(n + 1).map((i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
  const G: Record<string, [number, [number, Pt[]][]]> = {
    S: [0.64, [[M, [...arc(0.32, 0.72, 0.22, 0.21, 35, 250), ...arc(0.32, 0.27, 0.24, 0.2, 70, -145)]], [T, [[0.54, 0.98], [0.54, 0.72]]], [T, [[0.05, 0.02], [0.05, 0.32]]]]],
    T: [0.86, [[B, [[0.43, 0], [0.43, 1]]], [T, [[0.02, hi], [0.84, hi]]], sf(0.43, false), [T, [[0.04, 1], [0.04, 0.74]]], [T, [[0.82, 1], [0.82, 0.74]]]]],
    A: [0.98, [[T, [[0.14, 0.03], [0.47, 0.98]]], [B, [[0.78, 0.0], [0.45, 1]]], [T, [[0.24, 0.32], [0.68, 0.32]]], sf(0.13, false, 0.13), sf(0.8, false, 0.18)]],
    D: [0.94, [...stem(0.24), [T, [[0.2, hi], [0.48, hi]]], [T, [[0.2, lo], [0.48, lo]]], [B, arc(0.46, 0.5, 0.36, 0.42, 80, -80)]]],
    R: [0.98, [...stem(0.24), [T, [[0.2, hi], [0.5, hi]]], [T, [[0.2, 0.5], [0.5, 0.5]]], [M, arc(0.5, 0.735, 0.2, 0.2, 90, -90, detail ? 6 : 4)], [B, [[0.5, 0.5], [0.8, 0.04]]], [T, [[0.72, lo], [0.97, lo]]]]],
    C: [0.9, [[M, arc(0.48, 0.5, 0.38, 0.43, 40, 320, detail ? 12 : 7)], [T, [[0.82, 0.98], [0.82, 0.68]]]]],
    H: [1.08, [...stem(0.22), ...stem(0.86), [T, [[0.22, 0.52], [0.86, 0.52]]]]],
    I: [0.44, stem(0.22)],
    V: [0.96, [[B, [[0.2, 1], [0.5, 0]]], [T, [[0.52, 0.02], [0.82, 0.97]]], sf(0.18, true, 0.17), sf(0.83, true, 0.13)]],
    L: [0.84, [...stem(0.24), [T, [[0.2, lo], [0.78, lo]]], [T, [[0.79, 0], [0.79, 0.28]]]]],
    E: [0.86, [...stem(0.24), [T, [[0.2, lo], [0.8, lo]]], [T, [[0.2, hi], [0.76, hi]]], [T, [[0.3, 0.52], [0.58, 0.52]]], [T, [[0.81, 0], [0.81, 0.26]]], [T, [[0.76, 1], [0.76, 0.74]]], [T, [[0.58, 0.64], [0.58, 0.4]]]]],
    P: [0.82, [...stem(0.24), [T, [[0.2, hi], [0.5, hi]]], [T, [[0.2, 0.46], [0.5, 0.46]]], [M, arc(0.48, 0.715, 0.22, 0.22, 90, -90, detail ? 6 : 4)]]],
    Z: [0.86, [[T, [[0.08, hi], [0.8, hi]]], [T, [[0.04, lo], [0.82, lo]]], [B, [[0.68, 0.97], [0.18, 0.03]]], [T, [[0.09, 1], [0.09, 0.76]]], [T, [[0.82, 0], [0.82, 0.28]]]]],
    G: [1.02, [[M, arc(0.48, 0.5, 0.38, 0.43, 40, 300, detail ? 12 : 7)], [T, [[0.82, 0.98], [0.82, 0.68]]], [B, [[0.76, 0.06], [0.76, 0.42]]], [T, [[0.6, 0.42], [0.96, 0.42]]]]],
  }
  const total = [...text].reduce((a, c) => a + G[c][0], 0), s = width / total
  let u = -total / 2
  for (const c of text) {
    const [w, list] = G[c], at = u
    for (const [width, path] of list) strokes(p, [path], { width, depth: 1, lines: [width / 2, 1 - width / 2], place: (a, b, d) => [(at + a) * s, y - d * 0.12, z + b * h], flat: !detail })
    u += w
  }
}

if (import.meta.main) await write('leipzig-sowjetischer-pavillon', 'Sowjetischer Pavillon Leipzig', build)
