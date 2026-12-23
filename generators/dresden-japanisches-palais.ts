/**
 * Japanisches Palais, Dresden: the four-winged baroque palace of Augustus the
 * Strong's porcelain, begun 1715, enlarged from 1727 by Pöppelmann, Longuelune
 * and de Bodt. Hollow-curved two-tier copper roofs on the corner pavilions, a
 * pedimented portico on Palaisplatz, a columned centre to the garden and the
 * Elbe, and a court whose balconies rest on Chinese herms.
 *
 * Frame: x, y plan and z up, in metres; +y is the Palaisplatz front (bearing
 * 62.1), -y the garden. z = 0 is 111.0 m above sea level, the lowest terrain
 * under the footprint; the square and the court lie about 1.5 m higher.
 *
 * Measured: the outline and court from OpenStreetMap (relation 6169); eaves,
 * ridges, the profiles of the pavilion roofs and of both domes, chimneys and
 * terraces from Saxony's DOM1, DGM1 and LoD2 (GeoSN, DL-DE-BY-2.0).
 * Estimated from photos (Wikimedia Commons, credited in the catalog) and
 * Gurlitt's ground plan of 1903: storey heights, window sizes and bays,
 * columns, mouldings, balconies, sculpture and hoods.
 * Invented: the grouping of the relief figures and trophies.
 * Simplified: the weathering, drawn as darker corners and columns towards the
 * garden and the sides, where single stones are blackened in reality.
 * Left out: the faint frieze inscription, rainwater pipes, lamps, banners, the
 * court's garden and furniture. The windows stay dark at night, as in the dusk
 * photo used here; no floodlighting is documented.
 *
 *   bun generators/dresden-japanisches-palais.ts
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, makeKit, poly, rectShape, archShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

// Heights (y = 0 is 111.0 m a.s.l., the garden's foot; the square and the court lie at 1.5)
const PL = 3.45 // top of the plinth
const ST = [7.35, 8.1] // string course = floor of the balconies and terraces
const CO = [17.0, 19.0] // architrave to eaves
const RZ = 22.5 // wing ridges
const BAS = [1.75, 2.4], GR = [3.6, 6.5], MA = [9.1, 12.55], UP = [14.7, 16.15] // windows: basement, ground, main, upper floor
// Ridge lines
const RW = -29.7, RE = 29.9, RN = 19.9, RS = -21.2
// Corner pavilions: x0, x1, y0, y1
type Box = [number, number, number, number]
const PAV: Box[] = [[-36.62, -23.61, -31.58, -18.9], [24.05, 36.42, -31.45, -18.57], [24.51, 36.66, 13.85, 26.37], [-36.66, -24.18, 13.6, 25.9]]
// Upper court walls: the side wings stand back behind one-storey corridors
const CW = -24.4, CE = 24.1, CSO = -12.35, CSM = -11.6, CNO = 14.8, CNM = 14.25, GW = -21.6, GE = 21.3

type Kind = 'rect' | 'seg' | 'arch'
type Col = { s: number; w: number; g?: Kind; m?: Kind; u?: Kind; hood?: 'pagoda' | 'shell' | 'swan' | 'ledge'; blind?: boolean; base?: boolean; gz?: [number, number]; mz?: [number, number] }

export function build(detail: boolean) {
  const K = makeKit(detail), KD = makeKit(true)
  const { fpoly, wall, cap, prism, extrude, rustic, balustrade, limb } = K
  const S = new Part(), W = new Part(), D = new Part(), P = new Part(), C = new Part(), G = new Part(), skip = new Part()
  const { fbox, run, lathe, column, lump } = softKit(detail, { D, R: P, W: G }) // the batch's smooth-shaded versions
  let seed = 11
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const pt = (F: Face, s: number, d: number): XY => { const p = F.P(s, 0, d); return [p[0], p[1]] }

  // ===== openings =====
  /** The outline of a window head: flat, a shallow segment or a half circle. */
  const head = (k: Kind, s: number, w: number, z1: number, grow = 0): XY[] => {
    const h = w / 2 + grow, t = z1 + grow
    if (k === 'rect') return [[s + h, t], [s - h, t]]
    if (k === 'seg') return detail ? [[s + h, t - 0.26], [s + h * 0.5, t - 0.06], [s - h * 0.5, t - 0.06], [s - h, t - 0.26]] : [[s + h, t - 0.1], [s - h, t - 0.1]]
    const n = detail ? 5 : 4
    return Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + h * Math.cos((Math.PI * i) / n), z1 - w / 2 + h * Math.sin((Math.PI * i) / n)])
  }
  const shape = (k: Kind, s: number, w: number, z0: number, z1: number): XY[] => [[s - w / 2, z0], [s + w / 2, z0], ...head(k, s, w, z1)]
  /** The raised stone frame round a window, with mullion and transom. */
  function frame(F: Face, k: Kind, s: number, w: number, z0: number, z1: number, o: { b?: number; band?: boolean; bars?: boolean; part?: Part; sill?: number } = {}) {
    if (!detail) return
    const k0 = o.sill ?? -0.34 // where the sill starts; 0 over a deep opening, whose own floor runs on
    const b = o.b ?? 0.22, d = 0.1, Q = o.part ?? S
    if (o.band !== false) {
      const inn: XY[] = [[s + w / 2, z0], ...head(k, s, w, z1), [s - w / 2, z0]], out: XY[] = [[s + w / 2 + b, z0], ...head(k, s, w, z1, b), [s - w / 2 - b, z0]]
      for (let i = 0; i < inn.length - 1; i++) {
        const [a, c, e, f] = [inn[i], inn[i + 1], out[i + 1], out[i]], m: XY = [(e[0] + f[0]) / 2 - (a[0] + c[0]) / 2, (e[1] + f[1]) / 2 - (a[1] + c[1]) / 2], N: V3 = [F.t[0] * m[0], F.t[1] * m[0], m[1]]
        poly(Q, [F.P(a[0], a[1], d), F.P(f[0], f[1], d), F.P(e[0], e[1], d), F.P(c[0], c[1], d)], F.N)
        poly(Q, [F.P(f[0], f[1], 0), F.P(e[0], e[1], 0), F.P(e[0], e[1], d), F.P(f[0], f[1], d)], N)
        poly(Q, [F.P(a[0], a[1], -0.34), F.P(c[0], c[1], -0.34), F.P(c[0], c[1], d), F.P(a[0], a[1], d)], [-N[0], -N[1], -N[2]])
      }
      poly(W, [F.P(s - w / 2 - b, z0, k0), F.P(s + w / 2 + b, z0, k0), F.P(s + w / 2 + b, z0 + 0.02, d + 0.06), F.P(s - w / 2 - b, z0 + 0.02, d + 0.06)], [0, 0, 1])
      poly(W, [F.P(s - w / 2 - b, z0 - 0.14, 0), F.P(s + w / 2 + b, z0 - 0.14, 0), F.P(s + w / 2 + b, z0 + 0.02, d + 0.06), F.P(s - w / 2 - b, z0 + 0.02, d + 0.06)], [F.N[0], F.N[1], -0.4])
    }
    if (z1 - z0 > 1 && o.bars !== false) {
      fpoly(W, F, rectShape(s, 0.12, z0, k === 'arch' ? z1 - w / 2 : z1 - 0.07), -0.27)
      fpoly(W, F, rectShape(s, w, z0 + (k === 'arch' ? z1 - z0 - w / 2 - 0.06 : (z1 - z0) * 0.55), z0 + (k === 'arch' ? z1 - z0 - w / 2 + 0.08 : (z1 - z0) * 0.55 + 0.12)), -0.24)
    }
  }
  const hole = (k: Kind, s: number, w: number, z0: number, z1: number, back: Part = G, framed = false): Open => ({ shape: shape(k, s, w, z0, z1), depth: 0.34, back, reveal: framed ? skip : undefined })

  // ===== weathering: the darkened corners of the garden and side pavilions =====
  const quoin = (F: Face) => {
    const e = detail ? 0.18 : 0.1
    for (const [a, b, o] of [[-0.1, 1.05, 0], [F.L - 1.05, F.L + 0.1, 1]]) { fbox(W, F, o ? a : -e, o ? F.L + e : b, PL - 0.02, ST[0] + 0.05, 0, e, 'k'); fbox(W, F, a, b, ST[1], CO[0] + 0.05, 0, 0.1, 'ktb') }
  }

  // ===== hoods over the main windows =====
  /** A pagoda roof in relief: a fringed eave, a hollow slope and a knob. */
  function pagoda(F: Face, s: number, z: number, Q: Part) {
    const lv: Array<[number, number, number]> = detail ? [[1.28, 0.62, z], [1.32, 0.66, z + 0.3], [0.86, 0.46, z + 0.46], [0.56, 0.3, z + 0.82], [0.32, 0.2, z + 0.92], [0.12, 0.12, z + 1.25]] : [[1.3, 0.62, z], [1.3, 0.62, z + 0.3], [0.3, 0.2, z + 1.1]]
    const ring = ([h, d, y]: [number, number, number]): V3[] => [F.P(s - h, y, 0), F.P(s - h * 0.8, y, d), F.P(s + h * 0.8, y, d), F.P(s + h, y, 0)]
    for (let i = 0; i < lv.length - 1; i++) { const a = ring(lv[i]), b = ring(lv[i + 1]); for (let k = 0; k < 3; k++) poly(Q, [a[k], a[k + 1], b[k + 1], b[k]], [F.N[0] + (k - 1) * F.t[0] * 1.5, F.N[1] + (k - 1) * F.t[1] * 1.5, 0.1]) }
    poly(Q, ring(lv[0]), [0, 0, -1]); poly(Q, ring(lv[lv.length - 1]), [0, 0, 1])
  }
  function hoods(F: Face, c: Col, Q: Part) {
    if (c.hood === 'pagoda') pagoda(F, c.s, MA[1] + 0.18, Q)
    if (!detail) return
    if (c.hood === 'shell') { fbox(W, F, c.s - 1.25, c.s + 1.25, 13.35, 13.6, 0, 0.3, 'k'); for (const q of [-0.42, 0.42]) { const p = F.P(c.s + q, 0, 0.12); lump(Q, p[0], p[1], 12.95, 0.5, 0.18, 0.2, Math.atan2(F.t[1], F.t[0])) } }
    if (c.hood === 'ledge') fbox(W, F, c.s - 1.05, c.s + 1.05, 13.35, 13.58, 0, 0.26, 'k')
    if (c.hood === 'swan') extrude(W, F, [[c.s - 1.2, 13.15], [c.s + 1.2, 13.15], [c.s + 1.25, 13.4], [c.s + 0.85, 13.5], [c.s + 0.5, 13.85], [c.s, 14.05], [c.s - 0.5, 13.85], [c.s - 0.85, 13.5], [c.s - 1.25, 13.4]], 0, 0.38, { back: false })
  }

  /** A carved cartouche: a lobed plaque w wide with a boss in the middle, its foot hollowed over an arch. */
  function carve(F: Face, s: number, z: number, w: number, h: number, part: Part = W) {
    const o: XY[] = [[-0.5, -0.1], [-0.42, -0.34], [-0.2, 0.02], [0.2, 0.02], [0.42, -0.34], [0.5, -0.1], [0.4, 0.3], [0.26, 0.42], [0.17, 0.85], [0, 1], [-0.17, 0.85], [-0.26, 0.42], [-0.4, 0.3]]
    extrude(part, F, o.filter((_: XY, i: number) => detail || [1, 2, 3, 4, 6, 9, 12].includes(i)).map(([a, b]: XY): XY => [s + a * w, z + b * h]), 0, 0.16, { back: false })
    const p = F.P(s, 0, 0.18); lump(part, p[0], p[1], z + h * 0.45, detail ? 0.14 * w : 0.17 * w, 0.2, h * 0.36, Math.atan2(F.t[1], F.t[0]))
  }

  // ===== a stretch of facade from the ground to the architrave =====
  /** `dark` = share of blackened stone; `court` drops the frames' relief. */
  function facade(a: XY, b: XY, cols: Col[], o: { dark?: number; court?: boolean; from?: number; rust?: boolean; corner?: number } = {}) {
    const F = face(a, b), L = F.L, z0 = o.from ?? 0, bo: Open[] = [], go: Open[] = [], uo: Open[] = [], ct = !!o.court, old = (o.dark ?? 0) >= 0.45 && L > 5
    for (const c of cols) {
      const gz = c.gz ?? GR, mz = c.mz ?? MA
      if (c.base !== false && z0 < 1) bo.push(hole('rect', c.s, Math.min(c.w, 1.6), BAS[0], BAS[1]))
      if (c.g && z0 < 1) go.push(hole(c.g, c.s, c.w, gz[0], gz[1], G, true))
      if (c.m) uo.push(c.blind ? { shape: shape(c.m, c.s, c.w, mz[0], mz[1]), depth: 0.12, back: S } : hole(c.m, c.s, c.w, mz[0], mz[1], G, true))
      if (c.u) uo.push(hole(c.u, c.s, c.w, UP[0], UP[1], G, !ct))
    }
    const zs = ST[0] + 0.3
    const doors = cols.some((c: Col) => c.g && (c.gz ?? GR)[0] < PL)
    if (z0 < 1 && doors) { // doors cut through the plinth, which stands between them
      wall(S, F, [[0, 0], [L, 0], [L, zs], [0, zs]], [...bo, ...go])
      let x = -0.12; for (const c of [...cols, null]) { const e = c ? c.s - c.w / 2 - 0.24 : L + 0.12; if (e - x > 0.05) fbox(W, F, x, e, 0, PL, 0, 0.12, 'kb'); if (c) x = c.s + c.w / 2 + 0.24 }
    } else if (z0 < 1) {
      wall(W, F, [[-0.12, 0], [L + 0.12, 0], [L + 0.12, PL - 0.12], [-0.12, PL - 0.12]], bo, 0.12)
      poly(W, [F.P(-0.12, PL - 0.12, 0.12), F.P(L + 0.12, PL - 0.12, 0.12), F.P(L, PL, 0), F.P(0, PL, 0)], [F.N[0], F.N[1], 1])
      if (L < 1 && (detail || (a[0] > 0 && a[1] < -29))) for (const [g, s] of [[-1, 0], [1, L]]) poly(W, [F.P(s + g * 0.12, 0, 0.12), F.P(s + g * 0.12, PL - 0.12, 0.12), F.P(s, PL, 0), F.P(s, 0, 0)], [g * F.t[0], g * F.t[1], 0])
      wall(S, F, [[0, PL - 0.3], [L, PL - 0.3], [L, zs], [0, zs]], go)
    }
    wall(S, F, [[0, Math.max(z0, zs)], [L, Math.max(z0, zs)], [L, 18.5], [0, 18.5]], uo)
    for (const c of cols) {
      const gz = c.gz ?? GR, mz = c.mz ?? MA
      if (c.g && z0 < 1) frame(F, c.g, c.s, c.w, gz[0], gz[1])
      if (c.m && !c.blind) frame(F, c.m, c.s, c.w, mz[0], mz[1])
      if (c.u) frame(F, c.u, c.s, c.w, UP[0], UP[1], { band: !ct })
      hoods(F, c, old ? D : W)
      if (detail && c.hood === 'pagoda' || detail && c.hood === 'shell') fbox(old ? D : W, F, c.s - 0.65, c.s + 0.65, 8.3, 8.85, 0, 0.05, 'ktb')
    }
    // piers: rusticated below
    const e = [...cols.map((c: Col): [number, number] => [c.s - c.w / 2 - 0.26, c.s + c.w / 2 + 0.26])], ps: Array<[number, number]> = []
    let x = 0; for (const [p, q] of e) { ps.push([x, p]); x = q } ps.push([x, L])
    ps.forEach(([p, q]: [number, number], i: number) => {
      if (q - p < 0.3) return
      if (z0 < 1 && o.rust !== false) rustic(S, F, i === 0 ? -0.07 : p + 0.03, i === ps.length - 1 ? L + 0.07 : q - 0.03, PL + 0.05, 7.0, { soft: true, course: 1.0, d: 0.07, joint: 0.13 })
    })
    if (old && cols.some((c: Col) => c.hood === 'pagoda')) quoin(F)
    return F
  }
  const even = (L: number, n: number, pitch: number, c: Omit<Col, 's'>): Col[] => Array.from({ length: n }, (_: unknown, i: number): Col => ({ ...c, s: L / 2 + (i - (n - 1) / 2) * pitch }))
  const pavCols = (L: number): Col[] => even(L, 3, L * 0.289, { w: 1.7, g: 'seg', m: 'seg', u: 'seg' }).map((c: Col, i: number): Col => ({ ...c, hood: i === 1 ? 'pagoda' : 'shell' }))

  // ===== the outside, counter-clockwise from the garden's west corner =====
  const [SW, SE, NE, NW] = PAV
  const ring: XY[] = [
    [SW[0], SW[2]], [SW[1], SW[2]], [SW[1], -29.9], [-9.35, -29.9], [-9.35, -30.42], [9.32, -30.42], [9.32, -29.87], [SE[0], -29.87], [SE[0], SE[2]], [SE[1], SE[2]],
    [SE[1], SE[3]], [35.84, SE[3]], [35.84, -9.96], [36.24, -9.96], [36.24, 5.08], [35.89, 5.08], [35.89, NE[2]], [NE[1], NE[2]], [NE[1], NE[3]],
    [NE[0], NE[3]], [NE[0], 24.95], [9.36, 24.95], [-9.36, 24.76], [NW[1], 24.76], [NW[1], NW[3]], [NW[0], NW[3]], [NW[0], NW[2]], [-36.1, NW[2]], [-36.1, 4.94], [-36.65, 4.94], [-36.65, -9.88], [-35.98, -9.88], [-35.98, SW[3]], [SW[0], SW[3]],
  ]
  const len = (i: number) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]) }
  const plan: Record<number, [Col[], number]> = {
    0: [pavCols(len(0)), 0.6], 8: [pavCols(len(8)), 0.6], 9: [pavCols(len(9)), 0.5], 17: [pavCols(len(17)), 0.25], 18: [pavCols(len(18)), 0.12], 24: [pavCols(len(24)), 0.12], 25: [pavCols(len(25)), 0.3], 33: [pavCols(len(33)), 0.7],
    2: [even(len(2), 4, 3.6, { w: 1.5, g: 'seg', m: 'rect', u: 'seg', hood: 'ledge' }), 0.3], 6: [even(len(6), 4, 3.6, { w: 1.5, g: 'seg', m: 'rect', u: 'seg', hood: 'ledge' }), 0.35],
    20: [even(len(20), 4, 3.8, { w: 1.5, g: 'arch', m: 'seg', u: 'seg' }), 0.2], 22: [even(len(22), 4, 3.8, { w: 1.5, g: 'arch', m: 'seg', u: 'seg' }), 0.2],
  }
  for (const i of [11, 15, 27, 31]) plan[i] = [even(len(i), 3, 2.8, { w: 1.35, g: 'rect', m: 'rect', u: 'rect' }), i > 20 ? 0.45 : 0.3]
  for (const i of [13, 29]) plan[i] = [even(len(i), 3, 3.6, { w: 1.5, g: 'arch', m: 'arch', u: 'seg', hood: 'swan' }), 0.3]
  ring.forEach((a: XY, i: number) => {
    if (i === 4) return // the garden centre is drawn below
    const b = ring[(i + 1) % ring.length], p = plan[i]
    if (i === 21) { facade(a, b, [{ s: len(21) / 2, w: 2.2, base: false }], { dark: 0, rust: false }); return } // behind the portico
    facade(a, b, p ? p[0] : [], { dark: p ? p[1] : 0.4, rust: !!p })
  })

  // ===== mouldings =====
  const str = (k = 0): XY[] => detail ? [[0, ST[0]], [0.12, ST[0] + 0.05], [0.12, ST[0] + 0.2], [0.07, ST[1] - 0.24], [0.24 + k, ST[1] - 0.14], [0.24 + k, ST[1]], [0, ST[1] + 0.03]] : [[0, ST[0]], [0.2 + k, ST[1] - 0.3], [0.2 + k, ST[1]], [0, ST[1] + 0.02]]
  const corn: XY[] = detail ? [[0, 18.15], [0.2, 18.28], [0.3, 18.52], [0.64, 18.62], [0.64, 18.85], [0.72, CO[1]], [-0.3, CO[1] + 0.02]] : [[0, 18.1], [0.7, 18.65], [0.7, CO[1]], [-0.3, CO[1] + 0.02]]
  const arcv: XY[] = [[0, CO[0]], [0.15, CO[0] + 0.12], [0.15, CO[0] + 0.32], [0, CO[0] + 0.38]]
  const g0 = [...ring.slice(0, 4), ring[4], [-5.12, -30.42], [-5.12, -31.76], [5.05, -31.76], [5.05, -30.42], ...ring.slice(5, 22), [9.36, 31.75], [-9.36, 31.75], ...ring.slice(22)] as XY[]
  const gr = g0.filter((p: XY, i: number) => { const q = g0[(i + g0.length - 1) % g0.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.02 })
  run(W, gr, str(), { closed: true })
  // the cornice breaks forward over the garden front's column pairs and runs round the portico
  const cr = [...ring.slice(0, 5), [-4.98, -30.42], [-4.98, -31.7], [-2.05, -31.7], [-2.05, -30.42], [2.05, -30.42], [2.05, -31.7], [4.98, -31.7], [4.98, -30.42], ...ring.slice(5, 22), [9.36, 31.75], [-9.36, 31.75], ...ring.slice(22)] as XY[]
  run(S, cr, corn, { closed: true }); if (detail) run(W, cr, arcv, { closed: true })
  // the frieze where the entablature stands out over columns
  cr.forEach((a: XY, i: number) => { const b = cr[(i + 1) % cr.length]; if ([a, b].some((q: XY) => q[1] < -31 && Math.abs(q[0]) < 5 || q[1] > 31)) { const F = face(a, b); fpoly(S, F, rectShape(F.L / 2, F.L, CO[0], 18.5), 0) } })

  // ===== the court =====
  const cu: XY[] = [[CW, CSO], [CW, CNO], [-9.4, CNO], [-9.4, CNM], [9.4, CNM], [9.4, CNO], [CE, CNO], [CE, CSO], [7.9, CSO], [7.9, CSM], [-7.9, CSM], [-7.9, CSO]]
  run(S, cu, corn, { closed: true }); if (detail) run(S, cu, arcv, { closed: true })
  const cl = (i: number) => Math.hypot(cu[(i + 1) % 12][0] - cu[i][0], cu[(i + 1) % 12][1] - cu[i][1])
  const M2: [number, number] = [8.9, 12.9]
  const nCols = (F0: number, xs: number[]): Col[] => xs.map((q: number): Col => ({ s: Math.abs(q - F0), w: 1.6, g: 'arch', m: 'arch', u: 'seg', mz: M2 })).sort((p: Col, q: Col) => p.s - q.s)
  facade(cu[1], cu[2], nCols(CW, [-18.6, -15.0, -11.4]), { court: true, dark: 0 })
  facade(cu[2], cu[3], [], { rust: false, dark: 0 })
  facade(cu[3], cu[4], [{ s: 4.8, w: 1.7, g: 'arch', m: 'arch', u: 'seg', mz: M2 }, { s: 9.4, w: 2.1, g: 'arch', m: 'arch', u: 'seg', gz: [2.1, 6.8], mz: [8.9, 13.4], base: false }, { s: 14.0, w: 1.7, g: 'arch', m: 'arch', u: 'seg', mz: M2 }], { court: true, dark: 0 })
  facade(cu[4], cu[5], [], { rust: false, dark: 0 })
  facade(cu[5], cu[6], nCols(9.4, [11.4, 15.0, 18.6]), { court: true, dark: 0 })
  const side = (L: number): Col[] => even(L, 7, 3.72, { w: 1.6, m: 'arch', u: 'seg', mz: M2 }).map((c: Col, i: number): Col => ({ ...c, blind: i === 0 || i === 6 }))
  facade(cu[0], cu[1], side(cl(0)), { court: true, from: ST[1] - 0.9, dark: 0 })
  facade(cu[6], cu[7], side(cl(6)), { court: true, from: ST[1] - 0.9, dark: 0 })
  const sx = [13.2, 17.4, 9.6] // the garden wing's court side: arches between the herms
  facade(cu[7], cu[8], sx.map((q: number): Col => ({ s: CE - q, w: 1.6, g: 'arch', m: 'seg', u: 'seg', gz: [3.6, 6.5] })).sort((p: Col, q: Col) => p.s - q.s), { court: true, dark: 0, rust: false })
  facade(cu[8], cu[9], [], { rust: false, dark: 0 })
  facade(cu[9], cu[10], [-3.7, 0, 3.7].map((q: number): Col => ({ s: 7.9 + q, w: 1.9, g: 'arch', m: 'arch', u: 'seg', gz: [2.5, 6.7], mz: [8.9, 13.6], base: false })), { court: true, dark: 0, rust: false })
  facade(cu[10], cu[11], [], { rust: false, dark: 0 })
  facade(cu[11], cu[0], sx.map((q: number): Col => ({ s: q - 7.9, w: 1.6, g: 'arch', m: 'seg', u: 'seg', gz: [3.6, 6.5] })).sort((p: Col, q: Col) => p.s - q.s), { court: true, dark: 0, rust: false })
  // one-storey corridors along the side wings, seven arches each, with a terrace
  for (const e of [-1, 1]) {
    const x = e < 0 ? GW : GE, F = e < 0 ? face([x, CSO], [x, CNO]) : face([x, CNO], [x, CSO]), cs = even(F.L, 7, 3.72, { w: 1.75 })
    wall(S, F, [[0, 0], [F.L, 0], [F.L, ST[0] + 0.1], [0, ST[0] + 0.1]], cs.map((c: Col) => hole('arch', c.s, c.w, 3.5, 6.6, G, true)))
    for (const c of cs) frame(F, 'arch', c.s, c.w, 3.5, 6.6)
    fbox(W, F, 0, F.L, 0, 3.3, 0, 0.12, 'klrb')
    const xw = e < 0 ? CW : CE; cap(W, [[Math.min(x, xw), CSO], [Math.max(x, xw), CSO], [Math.max(x, xw), CNO], [Math.min(x, xw), CNO]], ST[1] - 0.25)
    for (let i = 0; i < 6; i++) herm(F, (cs[i].s + cs[i + 1].s) / 2, 0.55)
  }
  /** A Chinese herm: a tapering pilaster, a drop of ornament, and a bust with raised arms carrying the entablature. */
  function herm(F: Face, s: number, d: number) {
    if (detail) {
    const lv = [[0.34, 0.24, 3.3], [0.5, 0.42, 6.0], [0.5, 0.42, 6.1]]
    for (let i = 0; i < 1; i++) { const [a, b] = [lv[i], lv[i + 1]], A = (h: number, q: number, z: number): V3[] => [F.P(s - h, z, 0), F.P(s - h, z, q), F.P(s + h, z, q), F.P(s + h, z, 0)], p = A(a[0], a[1], a[2]), q = A(b[0], b[1], b[2]); for (let k = 0; k < 3; k++) poly(S, [p[k], p[k + 1], q[k + 1], q[k]], [F.N[0] * (k === 1 ? 1 : 0.1) + F.t[0] * (k - 1), F.N[1] * (k === 1 ? 1 : 0.1) + F.t[1] * (k - 1), 0]) }
    }
    if (detail) fbox(W, F, s - 0.5, s + 0.5, 0, 3.32, 0, 0.3, 'kb')
    if (detail) fbox(S, F, s - 0.52, s + 0.52, 6.95, ST[0] + 0.1, 0, d + 0.1, 'k')
    const rot = Math.atan2(F.t[1], F.t[0]), c = F.P(s, 0, 0.34)
    if (!detail) { lathe(D, c[0], c[1], [[0.01, 6.4], [0.24, 6.72], [0.16, 7.0]], 4, { rot, top: false }); lathe(W, c[0], c[1], [[0.01, 4.5], [0.42, 6.2], [0.2, 6.55]], 4, { rot, top: false, sy: 0.8 }); return }
    lathe(W, c[0], c[1], [[0.1, 4.5], [0.33, 5.45], [0.42, 6.2], [0.2, 6.48]], 6, { rot, sy: 0.75, top: false })
    lump(D, c[0], c[1], 6.68, 0.25, 0.25, 0.27, rot)
    for (const g of [-1, 1]) { limb(W, F.P(s + g * 0.38, 6.25, 0.4), F.P(s + g * 0.5, 6.62, 0.52), 0.11, 0.09); limb(W, F.P(s + g * 0.5, 6.62, 0.52), F.P(s + g * 0.18, 6.95, 0.5), 0.09, 0.07) }
  }
  // balcony along the garden wing, carried by herms, joined to the terraces
  {
    const bal: XY[] = [[GE, CNO], [GE, CSO + 1.05], [7.9, CSO + 1.05], [7.9, CSM + 1.0], [-7.9, CSM + 1.0], [-7.9, CSO + 1.05], [GW, CSO + 1.05], [GW, CNO]]
    run(W, bal, [[0, ST[0]], [0.28, ST[1] - 0.3], [0.28, ST[1] - 0.05], [-0.4, ST[1] - 0.04]], { ends: false })
    for (const [x0, x1, y] of [[GW, -7.9, CSO], [-7.9, 7.9, CSM], [7.9, GE, CSO]]) { cap(W, [[x0, y], [x1, y], [x1, y + (y === CSM ? 1 : 1.05)], [x0, y + (y === CSM ? 1 : 1.05)]], ST[0] + 0.02, false); cap(W, [[x0, y], [x1, y], [x1, y + 1.06], [x0, y + 1.06]], ST[1] - 0.25) }
    balustrade(W, bal, ST[1] - 0.05, 0.95, { t: 0.26, post: 3.75, postW: 0.6, pitch: 0.95 })
    const Fo = face([GE, CSO], [GW, CSO]), Fm = face([7.9, CSM], [-7.9, CSM])
    for (const q of [19.6, 15.4, 11.2]) for (const g of [-1, 1]) herm(Fo, GE - g * q, 0.7)
    for (const q of [6.9, 5.4, 1.85]) for (const g of [-1, 1]) herm(Fm, 7.9 - g * q, 0.7)
    for (let i = 0; i < (detail ? 5 : 2); i++) { const n = detail ? 5 : 2, h = 2.45 - ((i + 1) * 0.95) / n + 0.95 / n; fbox(W, Fm, 7.9 - 5.8, 7.9 + 5.8, 0.5, h, 0.3 + i * (1.9 / n), 0.3 + (i + 1) * (1.9 / n), 'kb') }
  }

  // ===== the garden centre =====
  {
    const F = face([-9.35, -30.42], [9.32, -30.42]), m = 9.35, sp: Col[] = [-6.65, 6.65].map((q: number): Col => ({ s: m + q, w: 2.2 }))
    wall(S, F, [[0, PL - 0.3], [F.L, PL - 0.3], [F.L, ST[0] + 0.3], [0, ST[0] + 0.3]], sp.map((c: Col) => hole('arch', c.s, c.w, 3.6, 6.75, G, true)))
    wall(W, F, [[0, 0], [F.L, 0], [F.L, PL - 0.12], [0, PL - 0.12]], sp.map((c: Col) => hole('rect', c.s, 1.6, BAS[0], BAS[1])), 0.12); poly(W, [F.P(0, PL - 0.12, 0.12), F.P(F.L, PL - 0.12, 0.12), F.P(F.L, PL, 0), F.P(0, PL, 0)], [0, -1, 1])
    wall(S, F, [[0, ST[0] + 0.3], [F.L, ST[0] + 0.3], [F.L, 18.5], [0, 18.5]], [m - 6.65, m, m + 6.65].map((s: number) => hole('arch', s, 2.25, 9.2, 14.5, G, true)))
    for (const c of sp) { frame(F, 'arch', c.s, c.w, 3.6, 6.75); if (detail) fbox(W, F, c.s - 1.2, c.s + 1.2, 8.25, 8.9, 0, 0.07, 'ktb') }
    for (const s of [m - 6.65, m, m + 6.65]) { frame(F, 'arch', s, 2.25, 9.2, 14.5, { b: 0.26 }); if (detail && s !== m) fbox(W, F, s - 1.35, s + 1.35, 15.9, 16.12, 0, 0.2, 'k') }
    for (const g of [-1, 1]) { // corner pilasters with their capitals
      const s = m + g * 8.6; fbox(W, F, s - 0.62, s + 0.62, 0, ST[0] + 0.1, 0, 0.5, 'kb'); fbox(W, F, s - 0.6, s + 0.6, ST[1], 9.9, 0, 0.42, 'k'); fbox(W, F, s - 0.5, s + 0.5, 9.9, 15.95, 0, 0.3, 'kb'); fbox(W, F, s - 0.6, s + 0.6, 15.95, CO[0] + 0.05, 0, 0.42, 'k')
      
    }
    // the projecting ground floor with the garden door
    const B = face([-5.12, -31.76], [5.05, -31.76]), bm = 5.12
    wall(S, B, [[0, 0], [B.L, 0], [B.L, ST[0] + 0.3], [0, ST[0] + 0.3]], [{ ...hole('arch', bm, 2.2, 2.08, 6.85), depth: 0.6 }]); frame(B, 'arch', bm, 2.2, 2.08, 6.85, { b: 0.3, sill: 0 })
    if (detail) { rustic(S, B, 0.05, bm - 1.45, PL + 0.05, 7.1, { soft: true, course: 0.88, d: 0.07, joint: 0.13 }); rustic(S, B, bm + 1.45, B.L - 0.05, PL + 0.05, 7.1, { soft: true, course: 0.88, d: 0.07, joint: 0.13 }) }
    for (const [a, b] of [[0, bm - 1.45], [bm + 1.45, B.L]]) { fbox(W, B, a - (a ? 0 : 0.1), b + (a ? 0.1 : 0), 0, PL, 0, 0.12, 'kb');  }
    for (const [a, b] of [[[-5.12, -30.42], [-5.12, -31.76]], [[5.05, -31.76], [5.05, -30.42]]] as XY[][]) { const Q = face(a, b); wall(S, Q, [[0, 0], [Q.L, 0], [Q.L, ST[0] + 0.3], [0, ST[0] + 0.3]]) }
    cap(W, [[-5.12, -31.76], [5.05, -31.76], [5.05, -30.42], [-5.12, -30.42]], ST[1] - 0.05)
    carve(B, bm, 6.95, 1.9, 0.95) // the mask over the door
    balustrade(W, [[-2.0, -31.6], [2.0, -31.6]], ST[1], 0.95, { t: 0.26, post: 9, postW: 0, pitch: 0.6 })
    for (const g of [-1, 1]) {
      const x = g * 3.5; fbox(W, face([x - 1.45, -31.72], [x + 1.45, -31.72]), 0, 2.9, ST[1] - 0.05, 9.6, -1.32, 0, 'kb')
      for (const q of [-0.76, 0.76]) column(W, x + q, -31.12, 0.45, 9.6, CO[0] + 0.05, { cap: W, capH: 1.15, n: detail ? 10 : 5 })
      cap(S, [[x - 1.46, -31.68], [x + 1.46, -31.68], [x + 1.46, -30.4], [x - 1.46, -30.4]], CO[0] + 0.02, false); cap(S, [[x - 1.46, -31.68], [x + 1.46, -31.68], [x + 1.46, -30.4], [x - 1.46, -30.4]], CO[0] + 0.1)
    }
    // medallion over the middle window
    carve(F, m, 14.85, 2.6, 1.7)
    for (let i = 0; i < 4; i++) { const h = 2.0 - i * 0.18, r = 1.9 + i * 0.36; if (detail || i === 0 || i === 2) prism(W, [[-r, -31.7], [-r, -32.0 - i * 0.36], [-r + 0.7, -32.7 - i * 0.36], [r - 0.7, -32.7 - i * 0.36], [r, -32.0 - i * 0.36], [r, -31.7]], 0.4, h) }
    // attic, right through to the court
    const AT = 21.65, at: XY[] = [[-9.25, -30.35], [9.25, -30.35], [9.25, -11.75], [-9.25, -11.75]]
    at.forEach((p: XY, i: number) => { const Q = face(p, at[(i + 1) % 4]); wall(W, Q, [[0, 18.7], [Q.L, 18.7], [Q.L, AT - 0.1], [0, AT - 0.1]]) })
    run(D, at, [[0, AT - 0.38], [0.2, AT - 0.2], [0.2, AT], [-0.6, AT + 0.02]], { closed: true }); cap(P, at, AT - 0.02)
    const A = face(at[0], at[1])
    if (detail) for (const g of [-1, 1]) for (let i = 0; i < 5; i++) fbox(D, A, 9.25 + g * (5.7 + i * 0.6) - 0.16, 9.25 + g * (5.7 + i * 0.6) + 0.16, 19.75, 21.1, 0, 0.1, 'k')
    // crowned arms between two trophies
    fbox(W, A, 9.25 - 2.9, 9.25 + 2.9, 19.0, AT, 0, 0.5, 'k')

    const mir = (h: XY[]): XY[] => [...h.map(([u, z]: XY): XY => [9.25 + u, AT + z]), ...[...h].reverse().filter(([u]: XY) => u > 0).map(([u, z]: XY): XY => [9.25 - u, AT + z])]
    // scrolls climbing to a shield, a crown with its arches and orb above
    extrude(D, A, mir([[3.0, 0], [3.05, 0.35], [2.6, 0.75], [2.2, 0.6], [2.25, 1.2], [1.8, 1.55], [1.4, 1.35], [1.3, 1.95], [0.85, 2.2], [0.42, 2.1], [0.4, 2.35], [0.78, 2.95], [0.5, 2.85], [0.42, 3.2], [0.12, 3.35], [0.12, 3.6]]), -0.1, 0.35)
    extrude(W, A, mir([[0.35, 0.3], [0.62, 0.7], [0.6, 1.5], [0.4, 1.8]]), 0.35, 0.5, { back: false })
    if (detail) { extrude(D, A, mir([[0.4, 2.33], [0.48, 2.52]]), 0.35, 0.5, { back: false }); for (const g of [-1, 1]) { extrude(D, A, [[0.8, 0.3], [2.3, 0.15], [2.0, 0.75], [1.45, 0.9], [1.1, 1.6], [0.8, 1.5]].map(([u, z]: number[]): XY => [9.25 + g * u, AT + z]), 0.35, 0.48, { back: false }) } }
    // two trophies: squat heaps of arms and banners
    for (const g of [-1, 1]) {
      const tx = g * 3.55, T = (h: XY[], d0: number, d1: number, Q: Part) => extrude(Q, A, h.filter((_: XY, i: number) => detail || ![2, 5, 9, 12].includes(i)).map(([u, z]: XY): XY => [9.25 + tx + g * u, 19.7 + z]), d0, d1, { back: d0 < 0 })
      prism(D, [[tx - 0.95, -31.45], [tx + 0.95, -31.45], [tx + 0.95, -30.3], [tx - 0.95, -30.3]], CO[1] - 0.1, 19.75)
      T([[-0.95, 0], [0.95, 0], [1.1, 0.5], [0.85, 0.8], [1.2, 1.25], [0.75, 1.35], [0.7, 1.9], [0.3, 1.65], [-0.1, 2.05], [-0.35, 1.6], [-0.85, 1.75], [-0.75, 1.2], [-1.15, 0.95], [-0.85, 0.6]], 0.1, 0.8, D)
      if (detail) { T([[-0.6, 0.15], [0.45, 0.1], [0.65, 0.65], [0.3, 1.2], [-0.35, 1.15], [-0.65, 0.65]], 0.8, 0.95, D); T([[-0.2, 0.4], [0.2, 0.4], [0.25, 0.75], [0, 0.95], [-0.25, 0.75]], 0.95, 1.05, D) }
    }
  }

  // ===== the portico on Palaisplatz =====
  {
    const X = 9.36, Y = 31.75, m = X, F = face([X, Y], [-X, Y]), E = [face([X, 24.9], [X, Y]), face([-X, Y], [-X, 24.7])]
    const deep = (s: number, w: number, z0: number, z1: number, k: Kind = 'arch', back: Part = D, depth = 1.5): Open => ({ shape: shape(k, s, w, z0, z1), depth, back, cut: true })
    wall(S, F, [[0, 0], [2 * X, 0], [2 * X, ST[0] + 0.3], [0, ST[0] + 0.3]], [deep(m - 5.55, 2.3, 0.3, 6.35, 'arch', W, 0.9), deep(m, 3.1, 0.3, 6.75), deep(m + 5.55, 2.3, 0.3, 6.35, 'arch', W, 0.9)])
    E.forEach((Q: Face) => wall(S, Q, [[0, 0], [Q.L, 0], [Q.L, ST[0] + 0.3], [0, ST[0] + 0.3]], [deep(Q.L / 2, 2.6, 0.3, 6.4, 'arch', W, 0.9)]))
    if (detail) for (const [a, b] of [[-0.08, m - 7.0], [m - 4.1, m - 1.95], [m + 1.95, m + 4.1], [m + 7.0, 2 * X + 0.08]]) rustic(S, F, a, b, 1.9, 7.1, { soft: true, course: 0.75, d: 0.08, joint: 0.12 })
    if (detail) E.forEach((Q: Face) => { for (const [a, b] of [[0.05, Q.L / 2 - 1.6], [Q.L / 2 + 1.6, Q.L + 0.08]].map(([u, v]: number[]) => Q.t[1] > 0 ? [u, v] : [u - 0.13, v - 0.13])) rustic(S, Q, a, b, 1.9, 7.1, { soft: true, course: 0.75, d: 0.08, joint: 0.12 }) })
    for (const [s, w, z] of [[m - 5.55, 2.3, 6.35], [m, 3.1, 6.75], [m + 5.55, 2.3, 6.35]]) carve(F, s, z + 0.02, w * 1.05, 0.82)
    cap(W, [[-X, 24.8], [X, 24.8], [X, Y], [-X, Y]], ST[1] - 0.04)
    // loggia: the wall behind the columns, with the great arch and two doors
    const X2 = 9.0, Y2 = 30.55, L = face([X2, Y2], [-X2, Y2]), l = X2
    wall(S, L, [[0, ST[1] - 0.2], [2 * X2, ST[1] - 0.2], [2 * X2, CO[0] + 0.1], [0, CO[0] + 0.1]], [deep(l - 5.35, 1.5, 9.4, 13.1, 'rect', W, 0.7), deep(l, 2.9, 9.4, 15.2, 'arch', D), deep(l + 5.35, 1.5, 9.4, 13.1, 'rect', W, 0.7)])
    frame(L, 'arch', l, 2.9, 9.4, 15.2, { b: 0.35, sill: 0 })
    for (const g of [-1, 1]) {
      const s = l + g * 5.35; if (detail) { frame(L, 'rect', s, 1.5, 9.4, 13.1, { b: 0.24, bars: false, sill: 0 }); fbox(W, L, s - 1.25, s + 1.25, 13.7, 14.0, 0, 0.35, 'k') }
    }
    carve(L, l, 15.45, 3.4, 1.35)
    for (const Q of [face([X2, 24.9], [X2, Y2]), face([-X2, Y2], [-X2, 24.7])]) {
      wall(S, Q, [[0, ST[1] - 0.2], [Q.L, ST[1] - 0.2], [Q.L, CO[0] + 0.1], [0, CO[0] + 0.1]], [deep(Q.L / 2, 2.5, 9.4, 14.6)]); frame(Q, 'arch', Q.L / 2, 2.5, 9.4, 14.6, { b: 0.3, bars: false, sill: 0 })
      for (const s of [0.55, Q.L - 0.55]) { fbox(S, Q, s - 0.55, s + 0.55, ST[1] - 0.05, 9.7, 0, 0.36, 'kb'); fbox(S, Q, s - 0.45, s + 0.45, 9.7, 15.95, 0, 0.2, 'kb'); fbox(W, Q, s - 0.55, s + 0.55, 15.95, CO[0] + 0.05, 0, 0.3, 'k') }
      carve(Q, Q.L / 2, 14.95, 2.8, 1.3)
    }
    cap(S, [[-X, 24.8], [X, 24.8], [X, Y], [-X, Y]], CO[0] + 0.02, false)
    // coupled giant columns on pedestals, balustrades between them
    for (const g of [-1, 1]) for (const [q, a, b] of [[3.02, 2.5, 3.55], [7.95, 7.4, 8.5]]) {
      const x = g * q; fbox(S, face([x + 1.05, Y - 0.05], [x - 1.05, Y - 0.05]), 0, 2.1, ST[1] - 0.05, 9.7, -1.2, 0, 'kb')
      if (detail) fbox(S, face([x + 1.1, Y], [x - 1.1, Y]), 0, 2.2, 9.5, 9.72, -1.2, 0, 'k')
      for (const c of [a, b]) column(S, g * c, 31.12, 0.42, 9.7, CO[0] + 0.05, { cap: W, capH: 1.1, n: detail ? 10 : 5 })
    }
    for (const [a, b] of [[6.9, 4.07], [1.97, -1.97], [-4.07, -6.9]]) balustrade(S, [[a, 31.5], [b, 31.5]], ST[1], 1.0, { t: 0.26, post: 9, postW: 0, pitch: 0.75 })
    // pediment
    const ap = 23.1, hw = X + 0.66, T = face([hw, Y + 0.1], [-hw, Y + 0.1]), slope = (ap - CO[1] - 0.2) / hw
    poly(S, [T.P(0.5, CO[1] - 0.05), T.P(2 * hw - 0.5, CO[1] - 0.05), T.P(hw, ap - 0.35)], T.N)
    for (const g of [-1, 1]) { const q = (u: number, z: number): XY => [hw + g * u, z]; extrude(S, T, [q(hw, CO[1]), q(hw, CO[1] + 0.22), q(0, ap), q(0, ap - 0.55), q(hw - 1.6, CO[1])], -0.4, 0.62); if (detail) extrude(S, T, [q(hw - 1.9, CO[1]), q(0, ap - 0.55), q(0, ap - 0.8), q(hw - 2.5, CO[1])], 0, 0.3, { back: false }) }
    for (const g of [-1, 1]) poly(P, [[g * (hw + 0.05), Y + 0.8, CO[1] + 0.3], [0, Y + 0.8, ap + 0.11], [0, 23, ap + 0.11], [g * (hw + 0.05), 23, CO[1] + 0.3]], [g * slope, 0, 1])
    for (const g of [-1, 1]) {
      const x = g * (hw + 0.05), y = Y + 0.8
      poly(P, [[x, y, CO[1] + 0.12], [x, y, CO[1] + 0.3], [0, y, ap + 0.11], [0, y, ap - 0.08]], [0, 1, 0]); poly(S, [[x, y, CO[1] - 0.02], [x, 23, CO[1] - 0.02], [x, 23, CO[1] + 0.3], [x, y, CO[1] + 0.3]], [g, 0, 0]); poly(P, [[x, y, CO[1] + 0.12], [0, y, ap - 0.08], [0, y - 0.1, ap - 0.08], [x, y - 0.1, CO[1] + 0.12]], [0, 0, -1])
    }
    const half: XY[] = [[0, 22.0], [0.55, 21.85], [0.7, 21.35], [1.35, 21.6], [1.75, 21.2], [2.0, 20.75], [2.7, 20.95], [3.1, 20.4], [3.9, 20.45], [4.5, 20.0], [5.2, 19.95], [6.0, 19.55], [7.1, 19.4], [7.4, 19.2]], T2 = face([X, Y + 0.1], [-X, Y + 0.1])
    const grp: XY[] = [...half.map(([u, z]: XY): XY => [m + u * 0.97, z + (u > 0 ? 0.05 : 0)]).reverse(), ...half.slice(1).map(([u, z]: XY): XY => [m - u, z])]
    extrude(W, T2, detail ? grp : grp.filter((_: XY, i: number) => i % 3 === 0 || i === grp.length - 1), 0, 0.14, { back: false })
    if (!detail) for (const [x, z, h] of [[0, 20.6, 1.1], [-2.3, 20.1, 0.75], [2.3, 20.1, 0.75], [-4.4, 19.65, 0.4], [4.4, 19.65, 0.4]]) lump(W, x, Y + 0.24, z, 0.75, 0.2, h)
    if (detail) for (const [x, z, h, a] of [[0, 19.25, 2.4, 0.05], [-1.35, 19.25, 2.0, -0.12], [1.3, 19.25, 2.05, 0.2], [-2.65, 19.25, 1.5, 0.3], [2.6, 19.25, 1.5, 0.15], [-3.9, 19.2, 1.1, 0.8], [3.85, 19.2, 1.1, -0.8], [-5.3, 19.2, 0.75, 1.15], [5.25, 19.2, 0.75, -1.15]]) {
      const at = (u: number, v: number, w: number): V3 => T2.P(m - x + (u * Math.cos(a) + v * Math.sin(a)) * h, z + (v * Math.cos(a) - u * Math.sin(a)) * h + 0.1 * Math.abs(a), w)
      limb(W, at(0, 0.05, 0.2), at(0, 0.7, 0.26), 0.2 * h * 0.8, 0.15 * h * 0.8); const c = at(0, 0.86, 0.3); lump(S, c[0], c[1], c[2], 0.09 * h, 0.1 * h, 0.11 * h)
      for (const g of [-1, 1]) limb(W, at(g * 0.12, 0.66, 0.26), at(g * 0.34, 0.5 + 0.2 * rnd(), 0.32), 0.055 * h, 0.04 * h, 3)
    }
    // attic behind it: corner pedestals with two seated figures, balustrades on the sides
    for (const g of [-1, 1]) {
      const x = g * 8.35; prism(S, [[x - 0.95, 28.9], [x + 0.95, 28.9], [x + 0.95, 30.9], [x - 0.95, 30.9]], CO[1] - 0.1, 21.4); prism(W, [[x - 1.08, 28.77], [x + 1.08, 28.77], [x + 1.08, 31.03], [x - 1.08, 31.03]], 21.4, 21.65, { bottom: true })
      KD.statue(D, x, 29.95, 21.6, 2.9, Math.PI / 2, { pose: 'seat', side: g > 0 ? 1 : -1 })
      if (detail) { limb(D, [x + g * 0.75, 30.3, 21.7], [x + g * 0.7, 30.2, 24.4], 0.06, 0.05); lump(D, x - g * 0.65, 30.2, 22.3, 0.35, 0.3, 0.55); lump(D, x, 29.9, 24.5, 0.2, 0.26, 0.18) }
      balustrade(S, g > 0 ? [[8.95, 24.0], [8.95, 28.9]] : [[-8.95, 28.9], [-8.95, 24.0]], CO[1] - 0.05, 1.45, { t: 0.3, post: 6, postW: 0.7, pitch: 0.65 })
      cap(P, g > 0 ? [[7.5, 23], [9.4, 23], [9.4, 31], [7.5, 31]] : [[-9.4, 23], [-7.5, 23], [-7.5, 31], [-9.4, 31]], CO[1] + 0.05)
    }
  }

  // ===== the side balconies on their consoles =====
  for (const e of [-1, 1]) {
    const F = e > 0 ? face([36.24, -9.96], [36.24, 5.08]) : face([-36.65, 4.94], [-36.65, -9.88]), c = F.L / 2
    fbox(W, F, c - 5.6, c + 5.6, ST[1] - 0.35, ST[1] + 0.03, 0, 1.5, 'k')
    balustrade(W, [pt(F, c - 5.45, 0.1), pt(F, c - 5.45, 1.32), pt(F, c + 5.45, 1.32), pt(F, c + 5.45, 0.1)], ST[1], 0.95, { t: 0.24, post: 3.8, postW: 0.6, pitch: 0.75 })
    for (const s of [-5.1, -1.8, 1.8, 5.1]) for (const g of detail ? [0] : [0]) {
      const u = c + s + g, sd: Array<[number, number]> = [[0, 6.1], [0.5, 6.4], [0.6, 6.9], [1.3, 7.25], [1.3, ST[1] - 0.3], [0, ST[1] - 0.3]]
      for (let i = 0; i < 4; i++) { const [a, b] = [sd[i], sd[i + 1]]; poly(W, [F.P(u - 0.36, a[1], a[0]), F.P(u + 0.36, a[1], a[0]), F.P(u + 0.36, b[1], b[0]), F.P(u - 0.36, b[1], b[0])], [F.N[0], F.N[1], -0.6]) }
      for (const q of [-1, 1]) for (const t of [[0, 1, 5], [1, 2, 5], [2, 3, 5], [3, 4, 5]]) poly(W, t.map((i: number) => F.P(u + q * 0.36, sd[i][1], sd[i][0])), [q * F.t[0], q * F.t[1], 0])
    }
  }

  // ===== roofs =====
  const OV = 0.64, EZ = CO[1] - 0.02
  /** Slope from an eaves line (given on the wall, moved out by the overhang) to a level ridge. The four wings meet in hips (under the pavilions) and valleys, so the roof is one closed ring. */
  const slope = (line: XY[], axis: 'x' | 'y', rv: number) => {
    const sgn = axis === 'y' ? Math.sign(line[0][1] - rv) : Math.sign(line[0][0] - rv), e = line.map(([x, y]: XY): V3 => axis === 'y' ? [x, y + sgn * OV, EZ] : [x + sgn * OV, y, EZ]), r = line.map(([x, y]: XY, i: number): V3 => { const end = i === 0 ? 0 : i === line.length - 1 ? 1 : -1; return axis === 'y' ? [end < 0 ? x : [RW, RE][end], rv, RZ] : [rv, end < 0 ? y : [RS, RN][end], RZ] })
    for (let i = 0; i < line.length - 1; i++) {
      const jog = Math.hypot(r[i][0] - r[i + 1][0], r[i][1] - r[i + 1][1]) < 1e-6
      if (jog) { const v: V3[] = [e[i], e[i + 1], r[i]]; poly(P, v, axis === 'y' ? [1, 0, 0] : [0, 1, 0]); poly(P, v, axis === 'y' ? [-1, 0, 0] : [0, -1, 0]); continue }
      poly(P, [e[i], e[i + 1], r[i + 1], r[i]], [0, 0, 1])
      if (detail) { const L = Math.hypot(e[i + 1][0] - e[i][0], e[i + 1][1] - e[i][1]), n = Math.round(L / 4); for (let k = 1; k < n; k++) { const f = k / n, a = [0, 1, 2].map((q: number) => e[i][q] + (e[i + 1][q] - e[i][q]) * f + (q === 2 ? 0.02 : 0)) as V3, b = [0, 1, 2].map((q: number) => r[i][q] + (r[i + 1][q] - r[i][q]) * f + (q === 2 ? 0.02 : 0)) as V3; seam(P, a, b) } }
    }
  }
  /** A standing seam: two narrow faces. */
  function seam(part: Part, a: V3, b: V3) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s: XY = [(-(b[1] - a[1]) / l) * 0.06, ((b[0] - a[0]) / l) * 0.06], up = 0.08
    const A: V3 = [a[0], a[1], a[2] + up], B: V3 = [b[0], b[1], b[2] + up]
    for (const g of [-1, 1]) poly(part, [[a[0] + g * s[0], a[1] + g * s[1], a[2] - 0.02], [b[0] + g * s[0], b[1] + g * s[1], b[2] - 0.02], B, A], [g * s[0] * 9, g * s[1] * 9, 0.3])
    poly(part, [[a[0] - s[0], a[1] - s[1], a[2] - 0.02], [a[0] + s[0], a[1] + s[1], a[2] - 0.02], A], [a[0] - b[0], a[1] - b[1], 0])
  }
  const wo = -36.6, eo = 36.4, so = -31.4, no = 26, ci = [CW + OV, CE - OV, CSO + OV, CNO - OV]
  slope([[wo, 24.76], [eo, 24.95]], 'y', RN)
  slope([[ci[0], CNO], [-9.4, CNO], [-9.4, CNM], [9.4, CNM], [9.4, CNO], [ci[1], CNO]], 'y', RN)
  slope([[wo, -29.9], [-9.35, -29.9], [-9.35, -30.42], [9.32, -30.42], [9.32, -29.87], [eo, -29.87]], 'y', RS)
  slope([[ci[0], CSO], [-7.9, CSO], [-7.9, CSM], [7.9, CSM], [7.9, CSO], [ci[1], CSO]], 'y', RS)
  slope([[-35.98, so], [-35.98, -9.88], [-36.65, -9.88], [-36.65, 4.94], [-36.1, 4.94], [-36.1, no]], 'x', RW)
  slope([[CW, ci[2]], [CW, ci[3]]], 'x', RW)
  slope([[35.84, so], [35.84, -9.96], [36.24, -9.96], [36.24, 5.08], [35.89, 5.08], [35.89, no]], 'x', RE)
  slope([[CE, ci[2]], [CE, ci[3]]], 'x', RE)

  /** Rings of a rectangle drawn in by an inset, joined with faces that share normals up the slope, so hollows and domes read smooth. */
  const rings = (part: Part, b: Box, lv: Array<[number, number, number]>, top: Part | null = part, seams = 0) => {
    const at = ([ix, iy, z]: [number, number, number]): V3[] => [[b[0] + ix, b[2] + iy, z], [b[1] - ix, b[2] + iy, z], [b[1] - ix, b[3] - iy, z], [b[0] + ix, b[3] - iy, z]]
    const out: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
    for (let s = 0; s < 4; s++) {
      const k = s % 2 ? 0 : 1, sl = lv.slice(1).map((v: [number, number, number], i: number): XY => { const di = v[k] - lv[i][k], dz = v[2] - lv[i][2], l = Math.hypot(di, dz) || 1; return [dz / l, di / l] })
      const nr = lv.map((_: unknown, i: number): V3 => { const p = sl[Math.max(0, i - 1)], q = sl[Math.min(sl.length - 1, i)], x = p[0] + q[0], z = p[1] + q[1], l = Math.hypot(x, z) || 1; return [(out[s][0] * x) / l, (out[s][1] * x) / l, z / l] })
      for (let i = 0; i < lv.length - 1; i++) {
        const A = at(lv[i]), B = at(lv[i + 1]), j = (s + 1) % 4
        part.tri(A[s], A[j], B[j], undefined, undefined, undefined, [nr[i], nr[i], nr[i + 1]]); part.tri(A[s], B[j], B[s], undefined, undefined, undefined, [nr[i], nr[i + 1], nr[i + 1]])
        if (detail && seams) for (let q = 1; q < seams; q++) { const f = q / seams, mix = (u: V3, v: V3): V3 => [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f, u[2] + 0.02]; seam(part, mix(A[s], A[j]), mix(B[s], B[j])) }
      }
    }
    if (top) poly(top, at(lv[lv.length - 1]), [0, 0, 1])
  }
  const same = (l: XY[]): Array<[number, number, number]> => l.map(([i, z]: XY) => [i, i, z])
  // the four "Japanese" corner roofs: a hollow skirt, a ledge, a second hollow roof and a small cap
  PAV.forEach((q: Box) => {
    const b: Box = [q[0] - OV, q[1] + OV, q[2] - OV, q[3] + OV], hx = (b[1] - b[0]) / 2, hy = (b[3] - b[2]) / 2, k = (i: number, z: number): [number, number, number] => [(i * hx) / 7, (i * hy) / 7, z]
    rings(P, b, (detail ? [[0, 18.98], [0.75, 19.55], [1.4, 20.35], [1.95, 21.35], [2.4, 22.5], [2.75, 23.55]] : [[0, 18.98], [1.25, 20.15], [2.1, 21.7], [2.75, 23.55]]).map((v: number[]) => k(v[0], v[1])), null, 4)
    poly(P, [[b[0], b[2], 18.98], [b[1], b[2], 18.98], [b[1], b[3], 18.98], [b[0], b[3], 18.98]], [0, 0, -1])
    rings(P, b, [k(2.75, 23.4), k(2.45, 23.55), k(2.45, 23.8)], null)
    rings(P, b, (detail ? [[2.45, 23.8], [3.5, 24.4], [4.4, 25.25], [5.05, 26.25], [5.45, 27.35]] : [[2.45, 23.8], [4.1, 24.9], [5.45, 27.35]]).map((v: number[]) => k(v[0], v[1])), null, 3)
    rings(P, b, [k(5.45, 27.3), k(5.15, 27.45), k(5.15, 27.75), k(6.0, 28.15)])
    if (detail) limb(D, [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2, 28.1], [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2, 30.2], 0.04, 0.03, 3)
    // two hatches on each outer slope
    for (const o of [0, 1]) for (const u of [-1.15, 1.15]) {
      const sx2 = q[0] < 0 ? -1 : 1, sy2 = q[2] < 0 ? -1 : 1, mx = (b[0] + b[1]) / 2, my = (b[2] + b[3]) / 2
      const front: XY = o ? [sx2 > 0 ? b[1] - 1.45 : b[0] + 1.45, my + u] : [mx + u, sy2 > 0 ? b[3] - 1.45 : b[2] + 1.45], n: XY = o ? [sx2, 0] : [0, sy2]
      hatch(front, n, 20.75, 0.95, 0.65, 1.1)
    }
  })
  /** A small hatch: dark front, copper lid falling back into the slope. */
  function hatch(c: XY, n: XY, z: number, w: number, h: number, l: number) {
    const F = face([c[0] + (n[1] * w) / 2, c[1] - (n[0] * w) / 2], [c[0] - (n[1] * w) / 2, c[1] + (n[0] * w) / 2])
    const s = F.o[0] * n[0] + F.o[1] * n[1] > 0 ? 1 : -1, d = (v: number) => v * s, ov = detail ? 0.18 : 0
    poly(D, [F.P(0, z - 0.15, 0), F.P(w, z - 0.15, 0), F.P(w, z + h, 0), F.P(0, z + h, 0)], [n[0], n[1], 0])
    poly(P, [F.P(0, z + h, d(ov)), F.P(w, z + h, d(ov)), F.P(w, z + h + 0.12, d(-l)), F.P(0, z + h + 0.12, d(-l))], [0, 0, 1])
    if (detail) poly(P, [F.P(0, z + h, d(ov)), F.P(w, z + h, d(ov)), F.P(w, z + h, 0), F.P(0, z + h, 0)], [0, 0, -1])
    for (const g of [0, w]) poly(P, [F.P(g, z - 0.15, 0), F.P(g, z + h, 0), F.P(g, z + h + 0.12, d(-l)), F.P(g, z - 0.15, d(-0.1))], [(g ? 1 : -1) * F.t[0], (g ? 1 : -1) * F.t[1], 0])
  }
  for (const x of [-20.4, -13.6, 13.6, 20.4]) hatch([x, 23.1], [0, 1], 20.65, 1.0, 0.5, 1.5)
  for (const x of [-15.5, 15.5]) { hatch([x, -27.2], [0, -1], 20.35, 1.0, 0.5, 1.7); hatch([x, -15.2], [0, 1], 20.6, 1.0, 0.5, 1.6) }
  for (const y of detail ? [-12.5, -2.5, 6] : [-2.5]) { hatch([-34, y], [-1, 0], 20.4, 1.0, 0.5, 1.5); hatch([34, y], [1, 0], 20.4, 1.0, 0.5, 1.5); hatch([-26.4, y], [1, 0], 20.6, 1.0, 0.5, 1.4); hatch([26.4, y], [-1, 0], 20.6, 1.0, 0.5, 1.4) }

  // the two cloister-vaulted centre roofs with their flat lanterns
  const vault = (part: Part, b: Box, z0: number, z1: number, ix: number, iy: number) => {
    const n = detail ? 6 : 4, lv = Array.from({ length: n + 1 }, (_: unknown, i: number): [number, number, number] => { const a = (Math.PI / 2) * (i / n) * 0.93; return [(ix * (1 - Math.cos(a))) / (1 - Math.cos(1.461)), (iy * (1 - Math.cos(a))) / (1 - Math.cos(1.461)), z0 + ((z1 - z0) * Math.sin(a)) / Math.sin(1.461)] })
    rings(part, b, lv, null, 6)
    rings(part, b, [[ix, iy, z1 - 0.05], [ix + 0.35, iy + 0.35, z1 + 0.45], [ix + 0.35, iy + 0.35, z1 + 0.75], [ix - 0.05, iy - 0.05, z1 + 0.8], [ix - 0.05, iy - 0.05, z1 + 1.1]])
    if (detail) { const hs: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const [p, q] of hs) for (let i = 0; i < n; i++) { const at = (v: [number, number, number]): V3 => [p ? b[1] - v[0] : b[0] + v[0], q ? b[3] - v[1] : b[2] + v[1], v[2]]; limb(part, at(lv[i]), at(lv[i + 1]), 0.13, 0.13, 4) } }
    if (detail) limb(D, [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2, z1 + 1], [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2, z1 + 3], 0.04, 0.03, 3)
  }
  vault(P, [-8.45, 8.35, -29.6, -13.6], 21.62, 27.4, 5.2, 4.9)
  prism(C, [[-8.05, 14.45], [7.95, 14.45], [7.95, 28.75], [-8.05, 28.75]], 18.8, 21.0); run(C, [[-8.05, 14.45], [7.95, 14.45], [7.95, 28.75], [-8.05, 28.75]], [[0, 20.6], [0.2, 20.8], [0.2, 21.0], [-0.2, 21.02]], { closed: true })
  vault(C, [-7.95, 7.85, 14.55, 28.65], 21.0, 27.3, 4.8, 3.9)

  // chimneys with their iron crowns, on the ridges
  const stacks: XY[] = [[-17.4, RN], [17.1, RN], [-20.8, RS], [-12.9, RS], [12.3, RS], [20.8, RS]]
  for (const y of [-15.6, -6.6, 1.6, 10.6]) stacks.push([RW, y], [RE, y - 0.2])
  for (const [x, y] of stacks) {
    const q = (h: number): XY[] => [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]]
    prism(D, q(0.52), 21.9, 24.2); prism(D, q(0.62), 24.2, 24.42, { bottom: true })
    if (detail) { for (const g of [0, 1, 2, 3]) { const a = (Math.PI / 2) * g + Math.PI / 4; limb(D, [x + 0.42 * Math.cos(a), y + 0.42 * Math.sin(a), 24.4], [x + 0.36 * Math.cos(a), y + 0.36 * Math.sin(a), 25.1], 0.05, 0.05, 3) } lathe(D, x, y, [[0.52, 25.05], [0.24, 25.4], [0.08, 25.55], [0.13, 25.75], [0, 26.1]], 6, { bottom: true }) }
    else lathe(D, x, y, [[0.3, 24.4], [0, 25.8]], 4)
  }
  return { S, W, D, P, C, G }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-japanisches-palais${detail ? '.detail' : ''}.glb`, 'dresden-japanisches-palais', [
      { part: m.S, material: finish('sandstone', 0xd5c7ab) },
      { part: m.W, material: finish('sandstone-weathered', 0xb1a187) },
      { part: m.D, material: finish('sandstone-black', 0x6f665a) },
      { part: m.P, material: finish('patina', 0x9cbaa6) },
      { part: m.C, material: finish('copper-grey', 0x8a9079) },
      { part: m.G, material: { ...PALETTE.window, name: 'glass' } },
    ])
  }
}
