/**
 * Finanzministerialgebäude, Carolaplatz 1, Dresden-Neustadt: Otto Wanckel and Ottomar Reichelt, 1890-1896, seat of the Saxon
 * Ministry of Finance; damaged in 1945, rebuilt in the 1950s, restored 1992-1994.
 *
 * Frame: +x along the river front to the ESE, +y away from the Elbe, z up, metres; the front's axis is x = 0.
 *
 * Features, in order of identity:
 *  - the Elbe front: portico of four columns between rusticated piers, a pediment with Anton Dietrich's coloured tile picture
 *    on gold, a dark attic with two inscription tablets and a big curved copper roof with cresting and urns
 *  - four wings round two open courts and a glass-roofed hall, corner pavilions with small pediments and seated lions
 *  - the storeys: rusticated basement, round-arched ground floor with fanned voussoirs, first-floor windows under pediments,
 *    twin windows, pale frieze and bracketed cornice; brown old sandstone patched with pale new blocks
 *  - the Carolaplatz front with pale pilasters, coat of arms and brown portal; the same front, darker, to the west; the
 *    renewed plain middle of the north side; slate mansards with cresting
 *  - the terrace before the river front with two flights of steps and a grotto niche
 *
 * Sources. Plan: OpenStreetMap relation 6170 (ODbL). Heights: GeoSN DOM1 (roofs, eaves, pediments, terrace; dl-de/by-2-0).
 * Photos on Wikimedia Commons by NoRud, Jörg Blobelt, Kleeblatt187, Leonhard Lenz, Romzig, SchiDD, Jens Brück, X-Weinzar,
 * Xaver X. Dreißig and others, listed in the catalog entry.
 * Measured: outline (evened out to the symmetry the building has within 0.5 m), all roofs. Scaled from photos: storeys,
 * openings, mouldings, portico. Estimated: the north side's ground floor and porch (behind trees and a tram stop), the west
 * portal (taken from the east one), the walls of the courts and of the glazed hall, the grotto. Invented: which stones are pale.
 * The tile picture is cut to large flat shapes in the model's six colours, so its green and blue are missing.
 * Night: a photo of December 2025 shows the river front floodlit, white in the middle and dimmer on the wings, the roofs
 * dark and about half the windows lit; that the glazed hall is lit too is assumed.
 *
 *   bun generators/dresden-finanzministerium.ts
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, poly, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

// Heights: z = metres a.s.l. less 113.5, the lowest map terrain under the outline. The street lies at 0 (NW) to 1.9 (S)
const Z = { pl: 2.4, s1: 4.6, g0: 4.95, belt: 10.2, up: 10.9, cap: 20.1, fr: 20.7, cor: 21.9, top: 23.1, att: 23.75 }
const ROOF = 28.3, HIGH = 31.3 // flat tops of the river, north and middle wings; of the end wings
const PW = 14.55, PY = -37.7 // portico
const CB = 19.8, CY = -35.9 // centre block
const EP = 70.5, SP = -33.5, NP = 34.5 // corner pavilions
const SW = -31.7, NW = 32.6 // wings
const CO = { x0: 19.4, x1: 51.2, y0: -19, y1: 20 } // courts
const RE = { x: 74.9, c: 0 }, RWx = -72.5, RWc = 0.6, RH = 8.85 // side risalits
const mir = (p: XY[]): XY[] => p.map(([x, y]: XY): XY => [-x, y]).reverse()

const SR: XY[] = [[CB, CY], [CB, SW], [50.9, SW], [50.9, SP], [56.1, SP], [56.1, SP - 0.9], [65.2, SP - 0.9], [65.2, SP], [EP, SP]]
const NR: XY[] = [[EP, NP], [65.2, NP], [65.2, NP + 0.95], [56.1, NP + 0.95], [56.1, NP], [50.9, NP], [50.9, NW], [20, NW], [20, 33.7], [13.9, 33.7], [13.9, 35.7]]
const ER: XY[] = [[EP, -RH], [RE.x, -RH], [RE.x, RH], [EP, RH]]
const WR: XY[] = [[-EP, RWc + RH], [RWx, RWc + RH], [RWx, RWc - RH], [-EP, RWc - RH]]
/** The street outline above the portico, from its east side round to its west side. */
const OPEN: XY[] = [[PW, CY], ...SR, ...ER, ...NR, ...mir(NR), ...WR, ...mir(SR), [-PW, CY]]
const RING: XY[] = [[-PW, PY], [PW, PY], ...OPEN]

/** The street outline cut open at the doors, as open lines from door to door. */
const DOORS: Array<[XY, number]> = [[[35.3, SW], 1.5], [[RE.x, 0], 2.2], [[0, 35.7], 1.35], [[RWx, RWc], 2.2], [[-35.3, SW], 1.5]]
const PARTS: XY[][] = (() => {
  const out: XY[][] = []; let cur: XY[] = []
  const n = RING.length
  for (let i = 0; i < n; i++) {
    const a = RING[i], b = RING[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    cur.push(a)
    for (const [p, w] of DOORS) { const s = (p[0] - a[0]) * t[0] + (p[1] - a[1]) * t[1], d = Math.abs((p[0] - a[0]) * t[1] - (p[1] - a[1]) * t[0]); if (d < 0.05 && s > 0 && s < l) { cur.push([a[0] + t[0] * (s - w), a[1] + t[1] * (s - w)]); out.push(cur); cur = [[a[0] + t[0] * (s + w), a[1] + t[1] * (s + w)]] } }
  }
  out[0] = [...cur, ...out[0]]
  return out
})()

type Hood = 'tri' | 'seg' | 'flat' | 'none'
type Bay = { s: number; g?: 'arch' | 'twin' | 'big' | 'none'; p?: 1 | 2 | 3; hood?: Hood; u?: 1 | 2 | 3 | 0; b?: boolean }

export function buildFinanzministerium(detail: boolean, log = false) {
  /** S pale sandstone, O old brown sandstone, R slate, copper and iron, W glass, G gold ground and oak, X red-brown sashes and robes */
  const S = new Part(), O = new Part(), R = new Part(), W = new Part(), G = new Part(), X = new Part()
  const all = [S, O, R, W, G, X]
  let last = 0
  const mark = (n: string) => { const t = all.reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n}: ${t - last}`); last = t }
  const { K, fpoly, cap, prism, extrude, lathe, lump, column, fbox, run, archBand, rectW, arch, sq, fl, roofQ, balustrade, strip } = softKit(detail, { D: O, R, W })
  let seed = 11
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const both = (f: (g: number) => void) => { f(-1); f(1) }

  // ================= small helpers =================
  type Box = [number, number, number, number] // s0, s1, z0, z1 kept clear
  const free = (s0: number, s1: number, z0: number, z1: number, keep: Box[]): XY[] => {
    let r: XY[] = [[s0, s1]]
    for (const [a, b, c, d] of keep) if (c < z1 - 0.02 && d > z0 + 0.02) r = r.flatMap(([p, q]: XY): XY[] => (b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]].filter(([u, v]: number[]) => v - u > 0.15) as XY[]))
    return r
  }
  /** A course: its face and the slanting underside, smooth over the edge; the slit above it shows the wall. */
  const course = (part: Part, F: Face, a: number, b: number, h0: number, h1: number, d: number) => {
    const P: V3[] = [F.P(a, h0 - 0.1, 0), F.P(b, h0 - 0.1, 0), F.P(b, h0, d), F.P(a, h0, d), F.P(b, h1, d), F.P(a, h1, d)], u: V3 = [F.o[0] * 0.6, F.o[1] * 0.6, -0.8], m: V3 = [F.o[0] * 0.9, F.o[1] * 0.9, -0.43]
    part.tri(P[0], P[1], P[2], undefined, undefined, undefined, [u, u, m]); part.tri(P[0], P[2], P[3], undefined, undefined, undefined, [u, m, m]); part.tri(P[3], P[2], P[4], undefined, undefined, undefined, [m, m, F.N]); part.tri(P[3], P[4], P[5], undefined, undefined, undefined, [m, F.N, F.N])
  }
  /** Rusticated courses standing proud with open joints; every few stones one is pale. */
  const courses = (F: Face, s0: number, s1: number, z0: number, z1: number, keep: Box[] = [], c0 = 0.66, d = 0.1, part: Part = O, pale = 0.3) => {
    if (!detail) return
    const n = Math.max(1, Math.round((z1 - z0) / c0)), c = (z1 - z0) / n, j = 0.07
    let old: XY[] = [], now: XY[] = [] // pale stretches of the course below and of this one: a pale stone likes pale neighbours
    for (let k = 0; k < n; k++, old = now, now = []) for (const [a, b] of free(s0, s1, z0 + k * c, z0 + (k + 1) * c, keep)) {
      const h0 = z0 + k * c + j, h1 = z0 + (k + 1) * c - j, l = b - a
      const by = old.find(([u, v]: XY) => u < b && v > a)
      if (part === O && l > 1.0 && rnd() < (by ? 0.62 : pale * 0.31)) { // a pale stretch, stepped against the one below
        const w = Math.min(l * 0.62, 0.55 + 1.1 * rnd()), left = by ? by[0] < a + 0.05 : rnd() < 0.5, m = left ? a + w : b - w
        now.push(left ? [a, m] : [m, b]); course(left ? S : O, F, a, m, h0, h1, d); course(left ? O : S, F, m, b, h0, h1, d)
      } else course(part, F, a, b, h0, h1, d)
    }
  }
  /** Loose pale stones let into a plain old wall, in small clusters. */
  const patches = (F: Face, s0: number, s1: number, z0: number, z1: number, p: number, keep: Box[] = [], part: Part = S) => {
    if (!detail || s1 - s0 < 0.4) return
    const n = Math.max(1, Math.round((z1 - z0) / 0.42)), c = (z1 - z0) / n; let on = 0, x = 0
    for (let k = 0; k < n; k++) {
      if (rnd() >= (on === 0 ? p * 0.33 : on < 2 ? 0.95 : on < 5 ? 0.5 : 0)) { on = 0; continue }
      const l = Math.min(s1 - s0, 0.35 + 0.6 * rnd()), fr = s1 - s0 - l
      x = on ? Math.max(0, Math.min(fr, x + (rnd() - 0.5) * 0.9)) : fr * rnd(); on++
      const a = s0 + x, b = a + l, h0 = z0 + k * c, h1 = h0 + c
      if (!keep.some(([u0, u1, v0, v1]: Box) => a < u1 && b > u0 && h0 < v1 && h1 > v0)) fpoly(part, F, [[a, h0], [b, h0], [b, h1], [a, h1]], 0.065)
    }
  }
  /** A sash with one upright and one crossbar. */
  const sash = (F: Face, c: number, w: number, z0: number, z1: number, d: number, up = true) => {
    if (!detail) return
    const t = z0 + (z1 - z0) * 0.68
    fpoly(X, F, rectShape(c, w, t - 0.07, t + 0.07), d + 0.09)
    if (up) fpoly(X, F, rectShape(c, 0.13, z0, z1), d + 0.16)
  }
  const E = (part: Part, F: Face, pts: XY[], d0: number, d1: number) => extrude(part, F, pts, d0, d1, { back: false })

  /** A wall stretch with real openings whose reveals share corners (half the bytes of the kit's). */
  const holed = (part: Part, F: Face, a: number, b: number, z0: number, z1: number, ops: Open[], rev: Part) => {
    const cut = ops.filter((o: Open) => !o.flat)
    fpoly(part, F, [[a, z0], [b, z0], [b, z1], [a, z1]], 0, 1, cut.map((o: Open) => o.shape))
    for (const o of ops) {
      if (o.flat) { fpoly(o.back!, F, o.shape, 0.07); continue }
      const q = o.shape, n = q.length, d = o.depth ?? 0.35, cs = q.reduce((s: number, p: XY) => s + p[0] / n, 0), cz = (Math.min(...q.map((p: XY) => p[1])) + Math.max(...q.map((p: XY) => p[1]))) / 2
      const N = q.map(([s, z]: XY): V3 => { const u = cs - s, v = cz - z, l = Math.hypot(u, v) || 1; return [(F.t[0] * u) / l, (F.t[1] * u) / l, v / l] })
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = F.P(q[i][0], q[i][1], 0), B = F.P(q[j][0], q[j][1], 0), C = F.P(q[j][0], q[j][1], -d), D = F.P(q[i][0], q[i][1], -d); rev.tri(A, B, C, undefined, undefined, undefined, [N[i], N[j], N[j]]); rev.tri(A, C, D, undefined, undefined, undefined, [N[i], N[j], N[i]]) }
      fpoly(o.back!, F, q, -d)
    }
  }
  // ================= bays =================
  const GW = 1.65, GS = 5.95, GP = 8.05 // ground-floor arches: width, sill, springing
  const P0 = 11.45, P1 = 14.6, U0 = 17.25, U1 = 19.45
  /** Wing widths of an upper window of n lights. */
  const lights = (n: number, one: number, tw: number): XY[] => (n === 1 ? [[0, one]] : n === 2 ? [[-tw * 0.66, tw], [tw * 0.66, tw]] : [[-1.42, 1.0], [0, 1.15], [1.42, 1.0]])
  const span = (n: number, one: number, tw: number) => (n === 1 ? one : n === 2 ? tw * 2.32 : 3.84)

  const fan = (F: Face, c: number, w: number, spring: number, top: number, part: Part = S) => { // voussoirs reaching up to the next joint
    if (!detail) return
    const n = 5, r0 = w / 2 + 0.02
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI * (0.06 + (0.88 * i) / n) + 0.03, a1 = Math.PI * (0.06 + (0.88 * (i + 1)) / n) - 0.03
      const out = (a: number): XY => { const x = Math.cos(a), y = Math.sin(a), r = Math.min((top - spring) / Math.max(y, 0.01), (w / 2 + 0.78) / Math.max(Math.abs(x), 0.01)); return [c + r * x, spring + r * y] }
      const inn = (a: number): XY => [c + r0 * Math.cos(a), spring + r0 * Math.sin(a)]
      const q = [inn(a0), out(a0), out(a1), inn(a1)], d = i === 2 ? 0.2 : 0.13, tone = part
const f = q.map(([x, z]: XY) => F.P(x, z, d)), g0 = q.map(([x, z]: XY) => F.P(x, z, 0)), m = (a0 + a1) / 2, nn = [-1, -1, 1, 1].map((g: number, k: number): V3 => { const h = k % 3 ? 0.35 : -0.35, u = -Math.sin(m) * g + Math.cos(m) * h, v = Math.cos(m) * g + Math.sin(m) * h; return [F.o[0] * 0.75 + F.t[0] * u * 0.6, F.o[1] * 0.75 + F.t[1] * u * 0.6, v * 0.6] })
      const T3 = (a: V3, b: V3, c: V3, na: V3, nb: V3, nc: V3) => { const l = (n: V3): V3 => { const h = Math.hypot(...n) || 1; return [n[0] / h, n[1] / h, n[2] / h] }; tone.tri(a, b, c, undefined, undefined, undefined, [l(na), l(nb), l(nc)]) }
      T3(f[0], f[1], f[2], nn[0], nn[1], nn[2]); T3(f[0], f[2], f[3], nn[0], nn[2], nn[3])
      for (const [k, e] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { T3(g0[k], g0[e], f[e], nn[k], nn[e], nn[e]); T3(g0[k], f[e], f[k], nn[k], nn[e], nn[k]) }
    }
  }
  const lowerOpens = (b: Bay): Open[] => {
    const o: Open[] = []
    if (b.b !== false) o.push(fl(sq(b.s, 1.2, 2.75, 4.05, 0.35)))
    if (b.g === 'twin') o.push(arch(b.s - 0.85, 1.25, GS, GP, 0.4), arch(b.s + 0.85, 1.25, GS, GP, 0.4))
    else if (b.g === 'big') o.push(arch(b.s, 2.2, 6.3, 8.5, 0.45))
    else if (b.g !== 'none') o.push(arch(b.s, GW, GS, GP, 0.4))
    return o
  }
  const lowerKeep = (b: Bay): Box[] => {
    const k: Box[] = []
    if (b.b !== false) k.push([b.s - 0.72, b.s + 0.72, 2.75, 4.6])
    if (b.g === 'none') return k
    const w = b.g === 'big' ? 2.2 : b.g === 'twin' ? 2.95 : GW, z = b.g === 'big' ? [6.3, 8.5] : [GS, GP]
    return [...k, [b.s - w / 2 - 0.12, b.s + w / 2 + 0.12, z[0] - 0.25, z[1]], [b.s - w / 2 - 0.82, b.s + w / 2 + 0.82, z[1], Z.belt - 0.02]]
  }
  const lowerTrim = (F: Face, b: Bay) => {
    if (!detail) return
    if (b.b !== false) { for (const i of [-0.6, 0.6]) fpoly(R, F, rectShape(b.s + i * 0.36, 0.08, 2.75, 4.05), 0.14); fpoly(S, F, [[b.s - 0.2, 4.05], [b.s + 0.2, 4.05], [b.s + 0.3, 4.6], [b.s - 0.3, 4.6]], 0.14) }
    if (b.g === 'none') return
    if (b.g === 'twin') {
      for (const g of [-1, 1]) { sash(F, b.s + g * 0.85, 1.25, GS, GP + 0.6, -0.4) }
      fbox(S, F, b.s - 0.22, b.s + 0.22, GS, GP + 0.1, 0, 0.16, 'k'); fan(F, b.s, 2.95, GP, Z.belt - 0.03)
      fbox(S, F, b.s - 1.65, b.s + 1.65, GS - 0.2, GS, 0, 0.2, 'k'); return
    }
    const w = b.g === 'big' ? 2.2 : GW, z0 = b.g === 'big' ? 6.3 : GS, sp = b.g === 'big' ? 8.5 : GP
    fpoly(X, F, rectShape(b.s, w, sp - 0.08, sp + 0.08), -0.29); fpoly(X, F, rectShape(b.s, 0.14, z0, sp + w / 2 - 0.05), -0.22)
    fan(F, b.s, w, sp, Z.belt - 0.03); fbox(S, F, b.s - w / 2 - 0.22, b.s + w / 2 + 0.22, z0 - 0.2, z0, 0, 0.2, 'k')
  }
  /** `one` joins the lights of a window into one opening, the mullions are set in later. */
  const upperOpens = (b: Bay, one = false): Open[] => one ? [sq(b.s, span(b.p ?? 1, 1.6, 1.05), P0, P1, 0.35), ...(b.u === 0 ? [] : [sq(b.s, span(b.u ?? 2, 1.3, 1.0), U0, U1, 0.35)])] : [
    ...lights(b.p ?? 1, 1.6, 1.05).map(([o, w]: XY) => sq(b.s + o, w, P0, P1, 0.35)),
    ...(b.u === 0 ? [] : lights(b.u ?? 2, 1.3, 1.0).map(([o, w]: XY) => sq(b.s + o, w, U0, U1, 0.35))),
  ]
  const hoodShape = (c: number, w: number, z: number, h: number, kind: Hood): XY[] => {
    if (kind === 'tri') return [[c - w / 2, z], [c + w / 2, z], [c, z + h]]
    const n = detail ? 6 : 4
    return [[c - w / 2, z], [c + w / 2, z], ...Array.from({ length: n - 1 }, (_: unknown, i: number): XY => { const u = 1 - (2 * (i + 1)) / n; return [c + (u * w) / 2, z + h * (1 - u * u)] })]
  }
  const upperTrim = (F: Face, b: Bay) => {
    const wp = span(b.p ?? 1, 1.6, 1.05), wu = span(b.u ?? 2, 1.3, 1.0), hood = b.hood ?? 'none', c = b.s
    if (!detail) { // a pale panel behind the glass stands for the surround
      const hw = wp / 2 + 0.42
      const top: XY[] = hood === 'tri' ? [[c + hw + 0.2, 15.1], [c, 16.15], [c - hw - 0.2, 15.1]] : hood === 'seg' ? [[c + hw + 0.2, 15.1], [c + hw * 0.55, 15.9], [c - hw * 0.55, 15.9], [c - hw - 0.2, 15.1]] : [[c + hw, 15.1], [c - hw, 15.1]]
      fpoly(S, F, [[c - hw, P0 - 0.1], [c + hw, P0 - 0.1], ...top], 0.07)
      if (b.u !== 0) fpoly(S, F, rectShape(c, wu + 0.6, U0 - 0.1, U1 + 0.35), 0.07)
      for (const o of upperOpens(b)) fpoly(W, F, o.shape, 0.14)
      return
    }
    for (const [o, w] of lights(b.p ?? 1, 1.6, 1.05)) sash(F, c + o, w, P0, P1, -0.35, w > 1.1)
    for (const g of [-1, 1]) fpoly(S, F, rectShape(c + g * (wp / 2 + 0.17), 0.34, P0, P1), 0.09)
    fbox(S, F, c - wp / 2 - 0.36, c + wp / 2 + 0.36, P1, P1 + 0.4, 0, 0.14, (hood === 'tri' || hood === 'seg') && (b.p ?? 1) === 1 ? 'klrt' : 'k')
    fbox(S, F, c - wp / 2 - 0.45, c + wp / 2 + 0.45, P0 - 0.2, P0, 0, 0.24, 'k')
    if (hood === 'flat') fbox(S, F, c - wp / 2 - 0.62, c + wp / 2 + 0.62, 15.3, 15.6, 0, 0.42, 'k')
    if (hood === 'tri' || hood === 'seg') {
      const w = wp + 1.5
      if ((b.p ?? 1) === 1) for (const g of [-1, 1]) { fbox(S, F, c + g * (wp / 2 + 0.52) - 0.17, c + g * (wp / 2 + 0.52) + 0.17, P0 - 0.1, 15.0, 0, 0.34, 'kt') }
      fbox(S, F, c - w / 2, c + w / 2, 15.0, 15.24, 0, 0.45, 'k')
      const o = hoodShape(c, w, 15.24, 0.95, hood), i = hoodShape(c, w - 0.8, 15.24, 0.66, hood)
      if (hood === 'tri') for (const g of [-1, 1]) {
        const x = c + (g * w) / 2, y = c + g * (w / 2 - 0.66), n: V3 = [F.t[0] * g, F.t[1] * g, 1.2]
        fpoly(S, F, [[x, 15.24], [c, 16.19], [c, 15.9], [y, 15.24]], 0.45); poly(S, [F.P(x, 15.24, 0), F.P(x, 15.24, 0.45), F.P(c, 16.19, 0.45), F.P(c, 16.19, 0)], n); poly(S, [F.P(y, 15.24, 0), F.P(y, 15.24, 0.45), F.P(c, 15.9, 0.45), F.P(c, 15.9, 0)], [-n[0], -n[1], -n[2]])
      }
      else {
        const ring = (q: XY[], d: number): V3[] => [...q.slice(1), q[0]].map(([x, z]: XY): V3 => F.P(x, z, d)), m = o.length, N = o.map((): V3 => F.N), up = Array.from({ length: m }, (_: unknown, k: number): V3 => { const u = 1 - (2 * k) / (m - 1), l = Math.hypot(u, 1); return [(F.t[0] * u) / l, (F.t[1] * u) / l, 1 / l] })
        strip(S, ring(o, 0.45), ring(i, 0.45), N, N); strip(S, ring(o, 0), ring(o, 0.45), up, up); strip(S, ring(i, 0.45), ring(i, 0), up.map(([x, y, z]: V3): V3 => [-x, -y, -z]), up.map(([x, y, z]: V3): V3 => [-x, -y, -z]))
      }
      fpoly(S, F, i, 0.08)
    }
    if (b.u === 0) return
    const l = lights(b.u ?? 2, 1.3, 1.0); sash(F, c, wu, U0, U1, -0.35, false)
    fbox(S, F, c - wu / 2 - 0.3, c + wu / 2 + 0.3, U1, U1 + 0.34, 0, 0.14, 'k')
    for (const g of [-1, 1]) fpoly(S, F, rectShape(c + g * (wu / 2 + 0.13), 0.26, U0 - 0.14, U1), 0.09)
    for (let i = 0; i < l.length - 1; i++) { const a = c + l[i][0] + l[i][1] / 2, e = c + l[i + 1][0] - l[i + 1][1] / 2; fpoly(S, F, [[a, U0], [e, U0], [e, U1], [a, U1]], -0.04) }
    const lp = lights(b.p ?? 1, 1.6, 1.05); for (let i = 0; i < lp.length - 1; i++) fpoly(S, F, [[c + lp[i][0] + lp[i][1] / 2, P0], [c + lp[i + 1][0] - lp[i + 1][1] / 2, P0], [c + lp[i + 1][0] - lp[i + 1][1] / 2, P1], [c + lp[i][0] + lp[i][1] / 2, P1]], -0.04)
  }

  /** One stretch of street front: both walls with their openings and trim. */
  const front = (F: Face, bays: Bay[], o: { up?: Part; upF?: Face; noUp?: boolean; pale?: number; keep?: Box[]; lowPale?: number; extra?: Open[] } = {}) => {
    const U = o.upF ?? F, up = o.up ?? O
    const cut = (f: (a: number, b: number, i: number) => void) => { const n = bays.length; for (let i = 0; i < Math.max(1, n); i++) f(i ? (bays[i - 1].s + bays[i].s) / 2 : 0, i < n - 1 ? (bays[i].s + bays[i + 1].s) / 2 : F.L, i) }
    if (detail) cut((a: number, b: number, i: number) => {
      const y = bays[i], ops = [...(y ? lowerOpens(y) : []), ...(o.extra ?? []).filter((e: Open) => e.shape[0][0] > a && e.shape[0][0] < b)]
      holed(O, F, a, b, 0, Z.belt + 0.1, ops, O)
      if (!o.noUp) holed(up, U, a, b, Z.belt + 0.1, Z.cap, y ? upperOpens(y, true) : [], S)
    })
    else { rectW(O, F, 0, F.L, 0, Z.belt + 0.1, [...bays.flatMap(lowerOpens), ...(o.extra ?? [])]); if (!o.noUp) rectW(up, U, 0, U.L, Z.belt + 0.1, Z.cap) }
    const keep = [...bays.flatMap(lowerKeep), ...(o.keep ?? [])]
    courses(F, 0, F.L, Z.pl, Z.s1, keep, 1.05, 0.13, O, 0.04); courses(F, 0, F.L, Z.g0, Z.belt, keep, 0.86, 0.1, O, (o.lowPale ?? 0.4) * 0.3)
    for (const b of bays) { lowerTrim(F, b); if (!o.noUp) upperTrim(U, b) }
    if (!o.noUp && up === O) { // patched stone between the windows
      const k: Box[] = bays.flatMap((b: Bay): Box[] => [[b.s - 1.7, b.s + 1.7, 11, 16.4], [b.s - 1.55, b.s + 1.55, 16.6, 20]])
      const n = Math.max(1, Math.round(F.L / 2.2)); for (let i = 0; i < n; i++) patches(U, (F.L * i) / n, (F.L * (i + 1)) / n, Z.up + 0.4, Z.cap, o.pale ?? 0.1, k)
    }
  }
  /** A flat pilaster on its pedestal. */
  const pilaster = (F: Face, c: number, w: number, part: Part, d = 0.2) => {
    if (!detail) { fpoly(part, F, rectShape(c, w - 0.15, Z.up, Z.cap), 0.07); return }
    fbox(part, F, c - w / 2 - 0.12, c + w / 2 + 0.12, Z.up, 12.6, 0, d + 0.12, 'kb'); K.fbox(part, F, c - w / 2, c + w / 2, 12.6, 19.4, 0, d, 'ktb')
    fbox(S, F, c - w / 2 - 0.04, c + w / 2 + 0.04, 19.4, 19.72, 0, d + 0.06, 'kt'); fbox(S, F, c - w / 2 - 0.17, c + w / 2 + 0.17, 19.72, 20.1, 0, d + 0.17, 'k')
  }
  /** A rusticated corner strip on the upper storeys. */
  const pier = (F: Face, s0: number, s1: number, pale = 0.35, d = 0.16, open = 0, wrap = false) => { // open: -1 or 1 where no courses go on round the corner; the strip ends flat there. wrap: its cap meets another round the corner
    if (!detail) return
    const a = open < 0 ? s0 + 0.002 : s0, b = open > 0 ? s1 - 0.002 : s1
    courses(F, a, b, Z.up + 0.45, 19.5, [], 0.86, d, O, pale * 0.6); fbox(S, F, wrap && s0 < 0.001 ? -d - 0.07 : a, wrap && s1 > F.L - 0.001 ? F.L + d + 0.07 : b, 19.55, 20.1, 0, d + 0.07, 'k')
    if (open) cheek(F, open < 0 ? a : b, d)
  }
  /** The flat end of a rusticated strip, seen from both sides through its joints. */
  const cheek = (F: Face, q: number, d: number) => { for (const g of [-1, 1]) poly(O, [F.P(q, Z.up, 0), F.P(q, Z.up, d + 0.005), F.P(q, 19.55, d + 0.005), F.P(q, 19.55, 0)], [F.t[0] * g, F.t[1] * g, 0]) }
  /** A square bead filling the outer corner between two rusticated fronts that look towards u and v, flush with their courses. */
  const corner = (p: XY, u: XY, v: XY, e: number, z0: number, z1: number, top = false) => {
    const m = 1 + u[0] * v[0] + u[1] * v[1]
    const at = (z: number): V3[] => [[p[0] + u[0] * e, p[1] + u[1] * e, z], [p[0] + ((u[0] + v[0]) * e) / m, p[1] + ((u[1] + v[1]) * e) / m, z], [p[0] + v[0] * e, p[1] + v[1] * e, z], [p[0], p[1], z], [p[0] + u[0] * e, p[1] + u[1] * e, z]], N: V3[] = [[u[0], u[1], 0], [(u[0] + v[0]) * Math.SQRT1_2, (u[1] + v[1]) * Math.SQRT1_2, 0], [v[0], v[1], 0], [-(u[0] + v[0]) * Math.SQRT1_2, -(u[1] + v[1]) * Math.SQRT1_2, 0], [u[0], u[1], 0]] // its inner sides close the joints
    strip(O, at(z0), at(z1), N, N); if (top) poly(O, at(z1).slice(0, 4), [0, 0, 1])
  }

  // ================= the river front =================
  const hoods = (k: number): Hood => (k % 2 ? 'seg' : 'tri')
  both((g: number) => {
    const at = (y: number, a: number, b: number) => (g > 0 ? face([a, y], [b, y]) : face([-b, y], [-a, y]))
    const sx = (F: Face, x: number) => (g > 0 ? x - F.a[0] : -x - F.a[0])
    // side bay of the centre block and its return
    { const F = at(CY, PW, CB), c = sx(F, 17.2); front(F, [{ s: c, hood: 'flat', p: 1, u: 2 }], { lowPale: 0.3 }); pier(F, ...(g > 0 ? [F.L - 1.15, F.L] : [0, 1.15]) as XY, 0.25, 0.16, g)
      const T = g > 0 ? face([CB, CY], [CB, SW]) : face([-CB, SW], [-CB, CY]); front(T, [], { lowPale: 0.3 }) }
    // wing with its portal
    { const F = at(SW, CB, 50.9), ax = Array.from({ length: 7 }, (_: unknown, k: number) => 21.95 + k * 4.45), pc = sx(F, ax[3])
      front(F, ax.map((x: number, k: number): Bay => ({ s: sx(F, x), g: k === 3 ? 'none' : 'arch', b: k !== 3, hood: hoods(k) })).sort((a: Bay, b: Bay) => a.s - b.s), { pale: 0.16, keep: [[pc - 3.15, pc + 3.15, 0, Z.belt]], extra: [arch(pc, 2.7, 1.9, 6.7, 0.6, X)] })
      portal(F, pc) }
    // corner pavilion
    { const F = at(SP, 50.9, EP), M = at(SP - 0.9, 56.1, 65.2)
      pavilion(F, M, sx(F, 53.5), sx(F, 60.65), sx(F, 67.95), g > 0 ? [sx(F, 56.1), sx(F, 65.2)] : [sx(F, 65.2), sx(F, 56.1)], true) }
  })
  function portal(F: Face, c: number) {
    if (detail) { fpoly(W, F, rectShape(c, 2.4, 5.0, 6.5), -0.52); fpoly(X, F, rectShape(c, 0.2, 1.9, 7.9), -0.44) }
    both((g: number) => {
      fbox(O, F, c + g * 2.35 - 0.8, c + g * 2.35 + 0.8, 0, 8.6, 0, 0.55, 'kbt')
      const p = F.P(c + g * 2.35, 0, 0.95); column(S, p[0], p[1], 0.42, 3.1, 8.6, { n: 8, capH: 0.6, closed: true })
      fbox(O, F, c + g * 2.35 - 0.62, c + g * 2.35 + 0.62, 0, 3.1, 0.5, 1.5, 'kb')
    })
    archBand(S, F, c, 2.7, 6.7, 0.35, 0.18); if (detail) { E(S, F, [[c - 0.25, 7.95], [c + 0.25, 7.95], [c + 0.4, 8.6], [c - 0.4, 8.6]], 0, 0.5) }
    fbox(S, F, c - 3.15, c + 3.15, 8.6, 9.4, 0, 1.4, 'k'); fbox(S, F, c - 3.4, c + 3.4, 9.4, 9.85, 0, 1.75, 'k')
    if (detail) for (let i = 0; i < 12; i++) fbox(S, F, c - 3 + i * 0.5, c - 2.75 + i * 0.5, 9.2, 9.4, 1.4, 1.62, 'kt')
  }
  /** A corner pavilion's end front: single, triple, single, with two columns carrying the middle's cornice. */
  function pavilion(F: Face, M: Face, a: number, m: number, b: number, mid: number[], south: boolean) {
    const o = { up: south ? S : O, upF: undefined }
    const L = face(F.a, [F.P(mid[0], 0)[0], F.P(mid[0], 0)[1]]), Q = face([F.P(mid[1], 0)[0], F.P(mid[1], 0)[1]], F.b)
    const lo = Math.min(a, b), hi = Math.max(a, b), h: Hood = 'flat'
    front(L, [{ s: lo, hood: h }], { up: O, pale: south ? 0.5 : 0.15 }); front(Q, [{ s: hi - mid[1], hood: h }], { up: O, pale: south ? 0.5 : 0.15 })
    front(M, [{ s: M.L / 2, g: 'twin', p: 3, u: 3, hood: south ? 'none' : 'seg' }], { up: o.up, upF: face([F.P(mid[0], 0)[0], F.P(mid[0], 0)[1]], [F.P(mid[1], 0)[0], F.P(mid[1], 0)[1]]) })
    for (const e of [0, 1]) { const s0 = e ? M.L : 0, T = e ? face([M.P(M.L, 0)[0], M.P(M.L, 0)[1]], [F.P(mid[1], 0)[0], F.P(mid[1], 0)[1]]) : face([F.P(mid[0], 0)[0], F.P(mid[0], 0)[1]], [M.P(0, 0)[0], M.P(0, 0)[1]]); rectW(O, T, 0, T.L, 0, Z.belt + 0.1); courses(T, 0, T.L, Z.pl, Z.s1, [], 1.05, 0.13, O, 0); courses(T, 0, T.L, Z.g0, Z.belt, [], 0.66)
      const p = M.P(s0 + (e ? -0.75 : 0.75), 0, -0.55); K.fbox(S, M, s0 + (e ? -1.45 : 0.05), s0 + (e ? -0.05 : 1.45), Z.up, 12.5, -0.9, 0.1, 'kb')
      column(S, p[0], p[1], 0.52, 12.5, Z.cap, { n: 9, capH: 1.0 }); if (detail) lathe(S, p[0], p[1], [[0.48, 12.98], [0.65, 13.1], [0.65, 14.3], [0.44, 14.62]], 8, { top: false }) }
    { const q = (s: number, d: number): V3 => { const r = M.P(s, Z.cap, d); return r }; poly(S, [q(0, 0), q(M.L, 0), q(M.L, -0.95), q(0, -0.95)], [0, 0, -1]); poly(O, [q(0, 0), q(M.L, 0), q(M.L, -0.95), q(0, -0.95)].map((v: V3): V3 => [v[0], v[1], Z.up]), [0, 0, 1]) }
    // the strip at the wing's side ends flat against a cheek, the outer one turns the corner
    const inner = Math.abs(L.a[0]) < 60 ? [L, 0.002] as const : [Q, Q.L - 0.002] as const, I = inner[0], q0 = inner[1]
    pier(L, I === L ? q0 : 0, 1.0, 0.4, 0.16, 0, true); pier(Q, Q.L - 1.0, I === Q ? q0 : Q.L, 0.4, 0.16, 0, true)
    if (detail) cheek(I, q0, 0.16)
  }
  mark('river front')

  // ================= portico =================
  { const F = face([-PW, PY], [PW, PY]), cs = [-10, -5, 0, 5, 10].map((x: number) => x + PW)
    front(F, cs.map((s: number, i: number): Bay => ({ s, g: 'big', b: i !== 2 && i !== 1 && i !== 3 })), { noUp: true, lowPale: 0.55 })
    both((g: number) => { const T = g > 0 ? face([PW, PY], [PW, CY]) : face([-PW, CY], [-PW, PY]); front(T, [], { noUp: true }) })
    const B = face([-PW, CY + 0.7], [PW, CY + 0.7]), y0 = CY + 0.7
    if (detail) {
      cs.forEach((s: number, i: number) => {
        const a = i ? s - 2.5 : 1, b = i < 4 ? s + 2.5 : B.L - 1
        rectW(S, B, a, b, Z.belt, 22.5, [sq(s, 1.65, 11.9, 14.7, 0.3), sq(s - 0.85, 1.35, 17.4, 19.85, 0.3), sq(s + 0.85, 1.35, 17.4, 19.85, 0.3)])
        sash(B, s, 1.65, 11.9, 14.7, -0.3); both((g: number) => sash(B, s + g * 0.85, 1.35, 17.4, 19.85, -0.3))
        both((g: number) => fbox(S, B, s + g * 1.03 - 0.18, s + g * 1.03 + 0.18, 11.9, 14.7, 0, 0.12, 'kbt')); fbox(S, B, s - 1.25, s + 1.25, 14.7, 15.1, 0, 0.16, 'k')
        fbox(S, B, s - 1.85, s + 1.85, 19.95, 20.35, 0, 0.14, 'k'); fbox(S, B, s - 1.8, s + 1.8, 17.1, 17.35, 0, 0.18, 'k')
      })
      K.fbox(S, B, 1, B.L - 1, 16.3, 16.6, 0, 0.12, 'klr')
    } else { rectW(S, B, 1, B.L - 1, Z.belt, 22.5); for (const s of cs) { fpoly(W, B, rectShape(s, 1.65, 11.9, 14.7), 0.07); both((g: number) => fpoly(W, B, rectShape(s + g * 0.85, 1.35, 17.4, 19.85), 0.07)) } }
    cap(S, [[-PW, PY], [PW, PY], [PW, y0], [-PW, y0]], Z.up); cap(S, [[-PW, PY], [PW, PY], [PW, y0], [-PW, y0]], 22.2, false)
    for (const x of [-7.6, -2.55, 2.55, 7.6]) column(S, x, PY + 0.85, 0.62, 11.95, 22.2, { n: 12, capH: 1.5 })
    for (const x of [-7.6, -2.55, 2.55, 7.6]) K.box(S, x - 0.85, x + 0.85, PY + 0.02, PY + 1.7, Z.up, 11.95, 'bk')
    both((g: number) => { // corner piers
      const a = g > 0 ? PW - 2.35 : -PW + 0.05, b = a + 2.3, P = K.box; P(O, a, b, PY + 0.1, y0 + 0.02, Z.up, 20.7, 'tb'); P(S, a - 0.05, b + 0.05, PY + 0.05, y0 + 0.02, 20.7, 22.2, 't')
      if (detail) { const f = face([a, PY + 0.1], [b, PY + 0.1]), i = g > 0 ? face([a, y0], [a, PY + 0.1]) : face([b, PY + 0.1], [b, y0]), e = g > 0 ? face([b, PY + 0.1], [b, CY]) : face([a, CY], [a, PY + 0.1])
        for (const [q, p] of [[f, 0.35], [i, 0.7], [e, 0.25]] as Array<[Face, number]>) courses(q, 0, q.L, 12.0, 20.6, [], 0.72, 0.13, O, p)
        for (const x of [a, b]) corner([x, PY + 0.1], [0, -1], [x > a ? 1 : -1, 0], 0.13, 12.0, 20.7, true)
        for (const q of [f, i, e]) { fbox(S, q, -0.12, q.L + 0.12, 21.8, 22.2, 0, 0.3, 'k'); for (let k = 0; k < 4; k++) { const s = (q.L * (k + 0.5)) / 4; E(S, q, [[s - 0.22, 20.9], [s + 0.22, 20.9], [s + 0.3, 21.5], [s, 21.75], [s - 0.3, 21.5]], 0.05, 0.24) } }
        K.fbox(S, f, -0.14, f.L + 0.14, Z.up, 12, 0, 0.14, 'kb') }
    })
    for (const [a, b] of [[-PW + 2.35, -8.45], [-6.75, -3.4], [-1.7, 1.7], [3.4, 6.75], [8.45, PW - 2.35]]) balustrade(S, [[a, PY + 0.45], [b, PY + 0.45]], Z.up, 1.05, { postW: 0, post: 9, pitch: 0.62, t: 0.3 })
    // entablature
    const ln: XY[] = [[-PW, CY + 0.5], [-PW, PY], [PW, PY], [PW, CY + 0.5]]
    for (let i = 0; i < 3; i++) { const f = face(ln[i], ln[i + 1]); rectW(S, f, 0, f.L, 22.2, 24.4) }
    run(S, ln, [[-0.02, 22.2], [0.14, 22.25], [0.14, 22.85], [0.22, 23.0], [-0.02, 23.02]], { ends: false })
    cornice(O, ln, 23.75, 24.9)
    // pediment with the tile picture, its roof running back through the attic
    pediment(face([-PW, PY], [PW, PY]), PW, PW + 0.95, 24.85, 6.85, 1.05, 1.15, 4.6, O)
    picture(face([-PW, PY], [PW, PY]))
  }
  /** Cornice with blocks under its shelf, z0..z1, along an open or closed line. */
  function cornice(part: Part, ln: XY[], z0: number, z1: number, closed = false) {
    const h = z1 - z0
    run(part, ln, detail ? [[-0.02, z0], [0.28, z0 + h * 0.24], [0.3, z0 + h * 0.5], [0.92, z0 + h * 0.55], [0.98, z1 - 0.16], [1.05, z1], [-0.75, z1 + 0.06]] : [[-0.02, z0 + 0.1], [1.0, z0 + h * 0.6], [1.05, z1], [-0.75, z1 + 0.06]], { closed, ends: false })
    if (detail) for (let i = 0; i < ln.length - (closed ? 0 : 1); i++) { const F = face(ln[i], ln[(i + 1) % ln.length]), n = Math.floor((F.L + 0.6) / 2.3); if (F.L < 1.5) continue; for (let k = 0; k < n; k++) { const s = ((k + 0.5) * F.L) / n; fbox(part, F, s - 0.26, s + 0.26, z0 + h * 0.26, z0 + h * 0.57, 0.27, 0.8, 'kt') } }
  }
  /** Pediment on a face about s = c: half width hw at the foot of the raking cornice, rise h, rake t thick and `over` deep; roof runs `back` metres in. */
  function pediment(F: Face, c: number, hw: number, z: number, h: number, over: number, t: number, back: number, rake: Part) {
    const sl = h / hw, inn = hw - t / sl
    fpoly(S, F, [[c - inn - 0.3, z], [c + inn + 0.3, z], [c, z + h - t + 0.15]], 0.1)
    both((g: number) => {
      const rk: XY[] = [[c + g * hw, z], [c, z + h], [c, z + h - t], [c + g * inn, z]]; fpoly(rake, F, rk, over) // its joint at the apex stays open, and so does the top of the small ones under their roofs
      for (const [i, j, u, w] of [[2, 3, -g * sl, -1], [3, 0, 0, -1], ...(hw < 6 ? [] : [[0, 1, g * sl, 1]])]) poly(rake, [F.P(...rk[i], 0), F.P(...rk[j], 0), F.P(...rk[j], over), F.P(...rk[i], over)], [F.t[0] * u, F.t[1] * u, w])
      const o = 0.07, a = F.P(c + g * (hw + 0.16), z - 0.16 * sl + o, over + 0.08), b = F.P(c, z + h + o, over + 0.08), d = F.P(c, z + h + o, -back), e = F.P(c + g * (hw + 0.16), z - 0.16 * sl + o, -back)
      roofQ(R, [a, b, d, e]); poly(R, [a, b, F.P(c, z + h - 0.12, over + 0.08), F.P(c + g * (hw + 0.16), z - 0.16 * sl - 0.12, over + 0.08)], F.N)
      poly(R, [a, e, F.P(c + g * (hw + 0.16), z - 0.16 * sl - 0.12, -back), F.P(c + g * (hw + 0.16), z - 0.16 * sl - 0.12, over + 0.08)], [F.t[0] * g, F.t[1] * g, 0])
      const u = (x: number, d: number): V3 => F.P(c + g * x, z + (hw - x) * sl - 0.12, d) // underside of the lead edge
      poly(R, [u(hw + 0.16, over + 0.08), u(0, over + 0.08), u(0, over - 0.02), u(hw + 0.16, over - 0.02)], [0, 0, -1]); poly(R, [u(hw + 0.16, over), u(hw - 0.2, over), u(hw - 0.2, -back), u(hw + 0.16, -back)], [0, 0, -1])
      if (detail) { const n = Math.round(hw / 1.3) // blocks hanging under the raking cornice
        for (let k = 1; k < n; k++) { const x = c + (g * inn * k) / n, y = (u: number) => z + sl * (inn - Math.abs(u - c)); fbox(rake, F, x - 0.2, x + 0.2, y(x) - 0.24, y(x) + 0.12, 0.1, over * 0.7, 'kt') } }
    })
  }
  /** Anton Dietrich's Saxonia with the sources and uses of the state's money, as flat shapes. Drawn in pixels of a crop of NoRud's photo. */
  function picture(F: Face) {
    const q = (p: number[][]): XY[] => p.map(([x, y]: number[]): XY => [PW + (x - 940) / 87, 25.2 + (408 - y) / 87]), at = (part: Part, d: number, p: number[][]) => { const xs = p.map((v: number[]) => v[0]), ys = p.map((v: number[]) => v[1]); if (detail || (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)) > 5500) fpoly(part, F, q(p), d) }
    at(G, 0.17, [[60, 408], [1820, 408], [940, 28]])
    const A = 0.24, B = 0.31, C = 0.38
    // Saxonia: cloak, robe, shield, sceptre
    at(R, A, [[835, 390], [840, 300], [865, 170], [900, 120], [975, 120], [1015, 180], [1030, 260], [1020, 340], [985, 392]])
    at(S, B, [[872, 390], [882, 240], [858, 190], [905, 125], [968, 125], [1005, 200], [975, 240], [975, 390]])
    at(X, B, [[905, 125], [912, 72], [935, 52], [958, 72], [965, 125]]); at(S, C, [[918, 112], [922, 78], [950, 78], [953, 112], [936, 124]])
    at(G, C, [[880, 215], [895, 195], [970, 195], [975, 218]])
    // seated women
    at(X, A, [[655, 392], [668, 330], [700, 262], [790, 255], [835, 300], [828, 385], [790, 392]])
    at(R, A, [[705, 254], [700, 205], [735, 172], [795, 172], [818, 215], [795, 254]])
    at(S, B, [[752, 172], [752, 135], [775, 128], [796, 145], [785, 172]]); at(S, B, [[672, 180], [690, 180], [700, 320], [752, 382], [715, 384], [682, 330]])
    at(X, A, [[1030, 385], [1032, 300], [1075, 258], [1170, 258], [1195, 290], [1130, 392]]); at(X, A, [[1105, 160], [1165, 160], [1225, 185], [1210, 240], [1165, 250]])
    at(S, B, [[1070, 262], [1072, 205], [1095, 175], [1150, 180], [1168, 262]]); at(S, B, [[1080, 172], [1078, 140], [1100, 127], [1116, 145], [1112, 172]])
    at(S, C, [[1122, 392], [1138, 285], [1192, 285], [1184, 392]])
    // huntsman, miner with his truck
    at(O, A, [[505, 402], [520, 330], [525, 255], [575, 225], [625, 250], [640, 330], [625, 402]]); at(X, B, [[510, 400], [535, 345], [600, 312], [640, 322], [620, 400]]); at(S, B, [[575, 238], [580, 205], [610, 205], [612, 245], [592, 258]])
    at(O, A, [[355, 378], [367, 332], [500, 332], [500, 378]]); at(R, A, [[395, 332], [410, 295], [480, 290], [500, 332]])
    for (const x of [382, 465]) at(R, B, [[x - 24, 384], [x, 362], [x + 24, 384], [x, 406]])
    at(R, A, [[92, 402], [110, 380], [210, 360], [260, 330], [345, 290], [395, 292], [355, 345], [330, 404]]); at(S, B, [[368, 302], [395, 296], [396, 330], [380, 340]])
    // builder with the model of the house, bridge, reclining figure with a wheel
    at(R, A, [[1240, 402], [1262, 330], [1240, 270], [1262, 225], [1325, 230], [1358, 280], [1365, 340], [1390, 402]]); at(S, B, [[1262, 232], [1262, 205], [1280, 196], [1296, 210], [1290, 240]])
    at(S, B, [[1220, 304], [1218, 280], [1340, 262], [1342, 292]]); at(S, B, [[1210, 335], [1405, 335], [1480, 375], [1480, 404], [1440, 404], [1425, 375], [1290, 360], [1255, 375], [1250, 404], [1210, 404]])
    at(X, A, [[1500, 404], [1540, 345], [1590, 318], [1680, 355], [1760, 385], [1755, 402]]); at(S, B, [[1410, 340], [1480, 332], [1510, 296], [1545, 312], [1530, 355], [1480, 358]]); at(R, A, [[1375, 300], [1400, 270], [1425, 300], [1400, 330]])
  }
  mark('portico')

  // ================= the side fronts =================
  for (const e of [1, -1]) {
    const c = e > 0 ? 0 : RWc, xw = e > 0 ? RE.x : RWx, pp = e > 0 ? S : O
    const ln = (x: number, a: number, b: number) => (e > 0 ? face([x, a], [x, b]) : face([x, b], [x, a]))
    const sy = (F: Face, y: number) => (e > 0 ? y - F.a[1] : F.a[1] - y)
    for (const h of [-1, 1]) {
      const lo = h < 0 ? SP : c + RH, hi = h < 0 ? c - RH : NP, F = ln(e * EP, lo, hi), n = 6, y0 = c + h * (RH + 1.55), y1 = h < 0 ? SP + 2.75 : NP - 2.95, ys = Array.from({ length: n }, (_: unknown, k: number) => y0 + ((y1 - y0) * k) / (n - 1))
      front(F, ys.map((y: number): Bay => ({ s: sy(F, y), hood: 'flat' })).sort((a: Bay, b: Bay) => a.s - b.s), { pale: e > 0 ? 0.08 : 0.03, lowPale: e > 0 ? 0.3 : 0.1 })
      for (let k = 0; k < n - 1; k++) pilaster(F, sy(F, (ys[k] + ys[k + 1]) / 2), 0.95, pp)
      const q = sy(F, h < 0 ? SP : NP); pier(F, Math.min(q, q + (q > 1 ? -1.35 : 1.35)), Math.max(q, q + (q > 1 ? -1.35 : 1.35)), e > 0 ? 0.3 : 0.1, 0.16, 0, true)
      const T = face(e * h < 0 ? [e * EP, c + h * RH] : [xw, c + h * RH], e * h < 0 ? [xw, c + h * RH] : [e * EP, c + h * RH]); front(T, [], { lowPale: 0.2, pale: 0 }); if (T.L > 3) courses(T, 0, T.L, Z.up + 0.45, 19.5, [], 0.86, 0.16, O, 0)
    }
    const F = ln(xw, c - RH, c + RH), m = F.L / 2, sill = e > 0 ? 2.2 : 1.3 // the map's ground stands at 1.8 before the east door
    front(F, [{ s: m - 5.35, g: 'none', p: 1, u: 2, b: false }, { s: m, g: 'none', b: false, p: 3, u: 3 }, { s: m + 5.35, g: 'none', p: 1, u: 2, b: false }], { up: O, keep: [[m - 2.5, m + 2.5, 0, 9.9], [m - 6.35, m - 4.35, 2.4, 9.2], [m + 4.35, m + 6.35, 2.4, 9.2]], extra: [arch(m, 3.5, sill, 6.2, 0.8, X)], lowPale: 0.2 })
    pier(F, 0, 1.75, 0.2, 0.16, e > 0 ? 0 : -1); pier(F, F.L - 1.75, F.L, 0.2, 0.16, e > 0 ? 0 : 1)
    both((g: number) => { pilaster(F, m + g * 3.25, 1.35, pp, 0.24) })
    if (e > 0 && detail) both((g: number) => { fpoly(S, F, rectShape(m + g * 5.35, 1.9, 14.95, 16.9), 0.066) })
    // portal: oak doors under an iron lunette, a round window over a basket grille on each side
    if (detail) {
      fpoly(R, F, arch(m, 3.3, 5.6, 6.2, 0.1).shape, -0.66); both((g: number) => { fbox(X, F, m + g * 0.85 - 0.72, m + g * 0.85 + 0.72, sill + 0.15, 3.1, -0.8, -0.68, 'k'); fbox(X, F, m + g * 0.85 - 0.72, m + g * 0.85 + 0.72, 3.4, 5.4, -0.8, -0.68, 'k'); fpoly(R, F, Array.from({ length: 8 }, (_: unknown, i: number): XY => [m + g * 0.85 + 0.38 * Math.cos((i * Math.PI) / 4), 4.4 + 0.38 * Math.sin((i * Math.PI) / 4)]), -0.6) })
      fbox(O, F, m - 0.07, m + 0.07, sill, 5.6, -0.8, -0.62, 'k')
    } else fpoly(R, F, arch(m, 3.5, 6.2, 6.2, 0.1).shape.slice(2), 0.13)
    archBand(S, F, m, 3.5, 6.2, 0.45, 0.24); both((g: number) => { fbox(S, F, m + g * 2.0 - 0.25, m + g * 2.0 + 0.25, sill, 6.2, 0, 0.24, 'kb'); fbox(S, F, m + g * 2.55 - 0.3, m + g * 2.55 + 0.3, sill, 8.7, 0, 0.36, 'kb') })
    if (detail) { lump(S, ...F.P(m, 8.15, 0.35), 0.42, 0.42, 0.55); fpoly(S, F, [[m - 2.25, 8.0], [m + 2.25, 8.0], [m + 2.25, 8.7], [m - 2.25, 8.7]], 0.1) }
    fbox(S, F, m - 3.0, m + 3.0, 8.7, 9.3, 0, 0.45, 'k'); fbox(S, F, m - 3.2, m + 3.2, 9.3, 9.65, 0, 0.75, 'k')
    both((g: number) => { const s = m + g * 5.35, disc = (r: number, z: number, n: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [s + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n)])
      fpoly(S, F, disc(0.95, 8.0, detail ? 12 : 6), 0.07); fpoly(R, F, disc(0.7, 8.0, detail ? 12 : 6), 0.14); fpoly(S, F, rectShape(s, 1.75, 3.0, 6.7), 0.07); fpoly(W, F, rectShape(s, 1.3, 3.5, 6.3), 0.14)
      if (detail) { for (let i = -2; i <= 2; i++) fbox(R, F, s + i * 0.36 - 0.05, s + i * 0.36 + 0.05, 3.0, 5.6, 0.14, i % 2 ? 0.42 : 0.5, 'k'); for (const z of [3.2, 4.2, 5.4]) fbox(R, F, s - 0.85, s + 0.85, z, z + 0.12, 0.14, 0.55, 'k') } })
    // steps up from the street
    { const n = detail ? 3 : 1, g0 = e > 0 ? 1.75 : 0.1, st = e > 0 ? 1.2 : 1.4; for (let k = 0; k < n; k++) fbox(S, F, m - 2.9 - k * 0.3, m + 2.9 + k * 0.3, 0, sill - ((sill - g0) * k) / n, 0, (st * (k + 1)) / n, 'kb') }
    // cornice pediment with the arms and two lions
    pediment(F, m, RH + 0.95, Z.top - 0.02, 3.95, 1.05, 0.95, e > 0 ? 9.5 : 7.2, e > 0 ? S : O)
    if (detail) { const l = (part: Part, s: number, z: number, a: number, b: number, n = 6) => { const p = F.P(s, z, part === S ? 0.26 : 0.16); lump(part, p[0], p[1], p[2], 0.3, a, b, Math.atan2(F.o[1], F.o[0]), n) }
      l(O, m, 24.35, 0.72, 0.95); l(S, m, 24.45, 0.42, 0.55); lump(O, ...F.P(m, 25.35, 0.2), 0.3, 0.42, 0.28, 0, 5)
      both((g: number) => { l(O, m + g * 1.45, 24.2, 0.55, 0.62); l(O, m + g * 1.3, 24.95, 0.34, 0.36, 5); l(O, m + g * 2.35, 23.85, 0.85, 0.36, 5); l(O, m + g * 3.5, 23.6, 0.6, 0.22, 5) }) } else fpoly(O, F, [[m - 2.6, 23.5], [m + 2.6, 23.5], [m + 1.4, 25.2], [m - 1.4, 25.2]], 0.18)
  }
  mark('side fronts')

  // ================= the north side =================
  both((g: number) => {
    const at = (y: number, a: number, b: number) => (g > 0 ? face([b, y], [a, y]) : face([-a, y], [-b, y]))
    const sx = (F: Face, x: number) => (g > 0 ? F.a[0] - x : F.a[0] + x) // x counted outwards
    { const F = at(NW, 20, 50.9), n = 7, ax = Array.from({ length: n }, (_: unknown, k: number) => 22.1 + k * 4.4)
      front(F, ax.map((x: number): Bay => ({ s: sx(F, x), p: 2, hood: 'tri' })).sort((a: Bay, b: Bay) => a.s - b.s), { pale: 0.08, lowPale: 0.2 }); for (let k = 0; k < n - 1; k++) pilaster(F, sx(F, (ax[k] + ax[k + 1]) / 2), 0.9, S, 0.16) }
    { const F = at(33.7, 13.9, 20); front(F, [{ s: sx(F, 17), hood: 'flat', p: 2 }], { up: S, lowPale: 0.4 }) 
      const T = g > 0 ? face([20, NW], [20, 33.7]) : face([-20, 33.7], [-20, NW]), V = g > 0 ? face([13.9, 33.7], [13.9, 35.7]) : face([-13.9, 35.7], [-13.9, 33.7]); front(T, [], { up: S }); front(V, [], { up: S }) }
    { const F = at(NP, 50.9, EP), M = at(NP + 0.95, 56.1, 65.2), m0 = sx(F, 56.1), m1 = sx(F, 65.2); pavilion(F, M, sx(F, 53.5), sx(F, 60.65), sx(F, 67.95), [Math.min(m0, m1), Math.max(m0, m1)], false) }
    for (const [y0, y1] of [[SW, SP], [NP, NW]]) { const s = y0 === SW, T = g > 0 ? (s ? face([50.9, y0], [50.9, y1]) : face([50.9, y0], [50.9, y1])) : (s ? face([-50.9, y1], [-50.9, y0]) : face([-50.9, y1], [-50.9, y0])); front(T, []) }
  })
  { const F = face([13.9, 35.7], [-13.9, 35.7]), m = F.L / 2
    front(F, [-10.4, -5.8, 0, 5.8, 10.4].map((s: number): Bay => ({ s: m + s, p: s ? 2 : 3, u: s ? 2 : 3, g: s ? 'arch' : 'none', b: s !== 0 })), { up: S, keep: [[m - 4.9, m + 4.9, 0, 7.5]], extra: [arch(m, 2.4, 1.0, 5.6, 0.6, X)], lowPale: 0.4 })
    // porch: two piers and a plain slab
    both((g: number) => { fbox(O, F, m + g * 3.65 - 1.25, m + g * 3.65 + 1.25, 0, 6.4, 0, 0.6, 'kb') }); fbox(S, F, m - 5.1, m + 5.1, 6.4, 7.1, 0, 0.85, 'k'); archBand(S, F, m, 2.4, 5.6, 0.3, 0.16); fbox(S, F, m - 2.3, m + 2.3, 0, 1.0, 0, 0.9, 'kb')
  }
  mark('north side')

  // ================= mouldings round the street fronts =================
  // plinth, string, belt: closed rings round the whole outline
  for (const l of PARTS) {
    run(O, l, detail ? [[0.32, 0], [0.32, Z.pl - 0.25], [0.14, Z.pl], [-0.02, Z.pl]] : [[0.3, 0], [0.3, Z.pl - 0.2], [-0.02, Z.pl]])
    if (detail) run(O, l, [[0, Z.s1], [0.3, Z.s1 + 0.1], [0.3, Z.g0 - 0.12], [0, Z.g0]])
  }
  run(O, RING, detail ? [[-0.02, Z.belt - 0.02], [0.18, Z.belt + 0.1], [0.2, Z.up - 0.3], [0.44, Z.up - 0.22], [0.46, Z.up - 0.04], [-0.3, Z.up + 0.04]] : [[-0.02, Z.belt], [0.44, Z.up - 0.15], [-0.3, Z.up + 0.04]], { closed: true })
  // beads in the outer corners, where the courses of two fronts end
  if (detail) RING.forEach((p: XY, i: number) => {
    const n = RING.length, a = RING[(i + n - 1) % n], b = RING[(i + 1) % n], u = face(a, p), v = face(p, b)
    if (u.t[0] * v.t[1] - u.t[1] * v.t[0] < 0.5) return
    const post = (z0: number, z1: number, d: number) => corner(p, u.o, v.o, d, z0, z1)
    post(Z.pl - 0.05, Z.s1 + 0.05, 0.13); post(Z.g0 - 0.1, Z.belt + 0.05, 0.1)
    if (p[0] > 70 || p[0] < -70 && p[0] > -71) post(Z.up, p[0] > 71 ? 20.58 : 19.6, 0.16)
  })
  // pale frieze, sill course, architrave, the main cornice
  for (let i = 0; i < OPEN.length - 1; i++) {
    const F = face(OPEN[i], OPEN[i + 1]), L = F.L
    if (L < 0.5) continue
    rectW(S, F, 0, L, Z.cap, 22.4)
  }
  const UP: XY[] = OPEN.filter(([x, y]: XY) => !(Math.abs(Math.abs(x) - 60.65) < 4.7 && (y < SP - 0.1 || y > NP + 0.1))) // without the pavilions' projecting middles
  if (detail) { run(S, UP, [[0, 16.8], [0.16, 16.95], [0, 17.12]], { ends: false }) }
  if (detail) run(S, OPEN, [[-0.02, Z.cap], [0.12, Z.cap + 0.02], [0.14, Z.cap + 0.45], [0.24, Z.fr - 0.1], [-0.02, Z.fr]], { ends: false })
  cornice(O, OPEN, Z.cor, Z.top)
  // low attic behind the cornice with its iron snow guard
  const ATT = OPEN.slice(2, OPEN.length - 2)
  run(O, ATT, [[0.05, Z.top], [0.05, Z.att], [-0.75, Z.att + 0.05]], { ends: false })
  if (detail) for (let i = 0; i < ATT.length - 1; i++) { const F = face(ATT[i], ATT[i + 1]); if (F.L < 4 || (Math.abs(ATT[i][1]) > 34.2 && Math.abs(ATT[i][1]) < 35.6) || Math.abs(ATT[i][0]) > 71) continue; const n = Math.max(1, Math.round(F.L / 9.5))
    K.fbox(R, F, 0, F.L, Z.att + 0.02, Z.att + 0.42, -0.4, -0.32, 'b'); for (let k = 0; k <= n; k++) { const s = Math.min(F.L - 0.35, Math.max(0.35, (F.L * k) / n)); fbox(O, F, s - 0.3, s + 0.3, Z.top + 0.05, Z.att + 0.12, 0, 0.18, 'b') } }
  mark('mouldings')

  // ================= roofs =================
  /** Hipped solid from a rectangle at z0 to its inset at z1. */
  const loft = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, i: { w: number; e: number; s: number; n: number }, top = true) => {
    const o: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], t: V3[] = [[x0 + i.w, y0 + i.s, z1], [x1 - i.e, y0 + i.s, z1], [x1 - i.e, y1 - i.n, z1], [x0 + i.w, y1 - i.n, z1]]
    const N: V3[] = [[0, -1, 0.2], [1, 0, 0.2], [0, 1, 0.2], [-1, 0, 0.2]]
    for (let k = 0; k < 4; k++) poly(part, [o[k], o[(k + 1) % 4], t[(k + 1) % 4], t[k]], N[k])
    if (top) roofQ(part, t)
    return t.map((p: V3): XY => [p[0], p[1]])
  }
  const lip = (r: XY[], z: number, d = 0.28) => run(R, r, detail ? [[0, z - 0.18], [d, z - 0.1], [d, z + 0.12], [-0.45, z - 0.01]] : [[0, z - 0.2], [d, z + 0.1], [-0.45, z - 0.01]], { closed: true })
  /** Iron cresting on posts between urns. */
  const urn = (x: number, y: number, z: number, h: number) => lathe(R, x, y, detail ? [[0.22, z], [0.17, z + h * 0.4], [0.3, z + h * 0.62], [0, z + h]] : [[0.24, z], [0.26, z + h * 0.6], [0, z + h]], detail ? 5 : 4)
  const crest = (a: XY, b: XY, z: number, urns: number, h = 1.9) => {
    const F = face(a, b)
    for (let k = 0; k <= urns; k++) { if (!detail && urns === 6 && k !== 3) continue; const p = F.P((F.L * k) / urns, 0); urn(p[0], p[1], z, k === urns / 2 ? h * 1.35 : h) }
    if (!detail) return
    for (const u of [0.25, 0.72]) K.fbox(R, F, 0, F.L, z + u, z + u + 0.07, -0.035, 0.035, 'lr')
    const n = Math.round(F.L / 2.4); for (let k = 1; k < n; k++) { const s = (F.L * k) / n; fpoly(R, F, [[s - 0.055, z], [s + 0.055, z], [s, z + 1.15]]); fpoly(R, F, [[s - 0.055, z], [s + 0.055, z], [s, z + 1.15]], 0, -1) }
  }
  both((g: number) => { // end wings
    const [x0, x1] = g > 0 ? [CO.x1 - 0.2, EP] : [-EP, -CO.x1 + 0.2], t = loft(R, x0, x1, SP, NP, Z.top, HIGH, g > 0 ? { w: 4.8, e: 6.4, s: 6.2, n: 6.4 } : { w: 6.4, e: 4.8, s: 6.2, n: 6.4 })
    lip(t, HIGH); const [a, b, c, d] = t, q = 0.55, ex = g > 0 ? b[0] - q : a[0] + q, ix = g > 0 ? a[0] + q : b[0] - q
    crest([ex, a[1] + q], [ex, d[1] - q], HIGH, 6); crest([Math.min(ex, ix), a[1] + q], [Math.max(ex, ix), a[1] + q], HIGH, 2); crest([Math.max(ex, ix), c[1] - q], [Math.min(ex, ix), c[1] - q], HIGH, 2)
  })
  { // the H of lower roofs: one flat top, slopes to the streets and to the courts
    const mx = 16.4, ix = 10, ys = -27.9, yi = -22, yn = 23, yo = 28.8, xe = 54.3
    cap(R, [[-xe, ys], [xe, ys], [xe, yi], [mx, yi], [mx, yn], [xe, yn], [xe, yo], [-xe, yo], [-xe, yn], [-mx, yn], [-mx, yi], [-xe, yi]], ROOF, true, [[[-ix, -17], [-ix, 17.9], [ix, 17.9], [ix, -17]]])
    poly(R, [[-xe, SW, Z.top], [xe, SW, Z.top], [xe, ys, ROOF], [-xe, ys, ROOF]], [0, -1, 1]); poly(R, [[-xe, NW, Z.top], [xe, NW, Z.top], [xe, yo, ROOF], [-xe, yo, ROOF]], [0, 1, 1])
    both((g: number) => {
      poly(R, [[g * CO.x0, CO.y0, 22.94], [g * (CO.x1 + 1.3), CO.y0, 22.94], [g * xe, yi, ROOF], [g * mx, yi, ROOF]], [0, 1, 1]); poly(R, [[g * CO.x0, CO.y1, 22.94], [g * (CO.x1 + 1.3), CO.y1, 22.94], [g * xe, yn, ROOF], [g * mx, yn, ROOF]], [0, -1, 1])
      poly(R, [[g * CO.x0, CO.y0, 22.94], [g * CO.x0, CO.y1, 22.94], [g * mx, yn, ROOF], [g * mx, yi, ROOF]], [g, 0, 1])
      // roof edge and wall over the glazed hall
      poly(R, [[g * ix, -17, ROOF], [g * ix, 17.9, ROOF], [g * 8.4, 17.9, 24.6], [g * 8.4, -17, 24.6]], [-g, 0, 1]); poly(S, [[g * 8.4, -17, 24.6], [g * 8.4, 17.9, 24.6], [g * 8.4, 17.9, 21.4], [g * 8.4, -17, 21.4]], [-g, 0, 0])
      // wooden lip of the lower roofs along the streets
      const w = (i: number): XY => (g > 0 ? [i, xe] : [-xe, -i]), [a, b] = w(19.3), [m, o] = w(15.9), F = face([a, ys], [b, ys]), N = face([o, yo], [m, yo]) // their inner ends run into the blocks in the middle
     ; for (const q of [F, N]) { const e = q.L; K.fbox(R, q, 0, e, ROOF - 0.12, ROOF + 0.12, -0.3, 0.2, 'lr') }
    })
    for (const [y, s] of [[-17, 1], [17.9, -1]]) poly(S, [[-ix, y, ROOF], [ix, y, ROOF], [8.4, y, 24.6], [8.4, y, 21.4], [-8.4, y, 21.4], [-8.4, y, 24.6]], [0, s, 0])
    // glass vault
    const n = detail ? 10 : 6, zv = (x: number) => 21.7 + 4.4 * Math.sqrt(Math.max(0, 1 - (x / 9.4) ** 2)) - 4.4 * Math.sqrt(1 - (8.4 / 9.4) ** 2), vx = Array.from({ length: n + 1 }, (_: unknown, i: number) => -8.4 + (16.8 * i) / n), top = (x: number) => 21.7 + ((zv(x) - 21.7) * 4.4) / (zv(0) - 21.7)
    for (let i = 0; i < n; i++) roofQ(W, [[vx[i], -17, top(vx[i])], [vx[i + 1], -17, top(vx[i + 1])], [vx[i + 1], 17.9, top(vx[i + 1])], [vx[i], 17.9, top(vx[i])]])
    if (detail) { for (let k = 1; k < 8; k++) { const y = -17 + (34.9 * k) / 8, bar = (e: number): V3[] => vx.map((x: number): V3 => [x, y + e, top(x) + 0.08]), N = vx.map((x: number): V3 => { const q = (top(x + 0.1) - top(x - 0.1)) / 0.2, l = Math.hypot(q, 1); return [-q / l, 0, 1 / l] }); strip(R, bar(-0.09), bar(0.09), N, N) }
      for (let i = 1; i < n; i++) roofQ(R, [[vx[i] - 0.06, -17, top(vx[i]) + 0.05], [vx[i] + 0.06, -17, top(vx[i]) + 0.05], [vx[i] + 0.06, 17.9, top(vx[i]) + 0.05], [vx[i] - 0.06, 17.9, top(vx[i]) + 0.05]]) }
    // flat skylight box behind the north block
    loft(R, -8.4, 8.4, 18.0, 23.4, ROOF - 0.02, 29.4, { w: 0.5, e: 0.5, s: 0.5, n: 0.5 })
    // north block: a wide part and a deeper middle
    const a = loft(R, -19.8, 19.8, 23.6, 33.6, Z.top, HIGH, { w: 5.7, e: 5.7, s: 0.8, n: 6.0 }), b = loft(R, -13.9, 13.9, 23.2, 35.6, Z.top, 31.65, { w: 5, e: 5, s: 1.0, n: 6 }); lip(a, HIGH); lip(b, 31.65); crest([8.3, 29.0], [-8.3, 29.0], 31.65, 2)
    // urns and cresting on the north wings
    if (detail) both((g: number) => crest(g > 0 ? [48, 28.2] : [-25, 28.2], g > 0 ? [25, 28.2] : [-48, 28.2], ROOF, 2))
  }
  // roof windows
  const roofLight = (F: Face, s: number, w: number, d0: number, z0: number, d1: number, z1: number, hip = false) => { const l = Math.hypot(d1 - d0, z1 - z0), n: XY = [-(z1 - z0) / l * Math.sign(d1 - d0), Math.abs(d1 - d0) / l], q = (e: number, h: number): V3[] => { const u = e / l, at = (t: number): XY => [d0 + (d1 - d0) * t + n[0] * h, z0 + (z1 - z0) * t + n[1] * h], a = at(-u), b = at(1 + u); return [F.P(s - w / 2 - e, a[1], a[0]), F.P(s + w / 2 + e, a[1], a[0]), F.P(s + w / 2 + e, b[1], b[0]), F.P(s - w / 2 - e, b[1], b[0])] }
    const nn: V3 = [F.o[0] * 0.6, F.o[1] * 0.6, 0.8]; poly(S, q(0.12, 0.07), nn); poly(R, q(0, 0.14), nn)
    if (hip) { const t = q(0, 0.14), b = q(0, 0); poly(R, [t[2], t[3], b[3], b[2]], [-F.o[0], -F.o[1], 0.5]); for (const [i, o, e] of [[1, 2, 1], [0, 3, -1]]) poly(R, [t[i], t[o], b[o], b[i]], [F.t[0] * e, F.t[1] * e, 0]) }
  } // the edges are for those beside a hip, where one looks along the roof under them
  if (detail) { const sl = (HIGH - Z.top) / 6.4, wd = (ROOF - Z.top) / 3.8
    for (const e of [1, -1]) { const F = e > 0 ? face([EP, SP], [EP, NP]) : face([-EP, NP], [-EP, SP]), c = e > 0 ? 0 : RWc; for (const h of [-1, 1]) for (let k = 0; k < 6; k++) { const y = c + h * (RH + 2.2 + k * 3.6), s = e > 0 ? y - SP : NP - y; for (const j of detail ? [-0.45, 0.45] : [0]) roofLight(F, s + j, detail ? 0.75 : 1.65, -1.6, Z.top + 1.6 * sl, -2.7, Z.top + 2.7 * sl, k === 5) } }
    const N = face([50.9, NW], [-50.9, NW]); if (detail) both((g: number) => { for (let k = 0; k < 7; k++) roofLight(N, 50.9 + g * (22.1 + k * 4.4), 0.85, -1.7, Z.top + 1.7 * (ROOF - Z.top) / 3.8, -2.7, Z.top + 2.7 * wd) })
    if (detail) both((g: number) => { for (let k = 0; k < 4; k++) loft(S, g * (25 + k * 6.4) - 0.7, g * (25 + k * 6.4) + 0.7, -25.6, -24.2, ROOF, ROOF + 0.45, { w: 0.15, e: 0.15, s: 0.15, n: 0.15 }) }) }
  mark('roofs')

  // ================= centre block: attic and curved copper roof =================
  { const x0 = CB - 0.3, y0 = CY + 0.35, y1 = -23.6, r: XY[] = [[-x0, y0], [x0, y0], [x0, y1], [-x0, y1]]
    prism(O, r, Z.top, 29.1, { top: null })
    run(O, r, detail ? [[0.35, Z.top], [0.35, 23.75], [0, 23.95]] : [[0.3, Z.top], [0, 23.9]], { closed: true })
    run(O, r, detail ? [[-0.02, 28.05], [0.22, 28.15], [0.62, 28.4], [0.62, 28.62], [-0.15, 28.7]] : [[-0.02, 28.05], [0.6, 28.4], [-0.15, 28.7]], { closed: true })
    run(S, r, [[0, 28.66], [0.07, 28.7], [0.07, 29.2], [-0.5, 29.25]], { closed: true })
    const F = face([-x0, y0], [x0, y0])
    both((g: number) => { const c = x0 + g * 17.0
      if (detail) {
        fbox(O, F, c - 1.75, c + 1.75, 24.35, 27.4, 0, 0.12, 'k'); fbox(R, F, c - 1.45, c + 1.45, 24.65, 27.1, 0.12, 0.19, 'k')
        const rows: number[][] = g < 0 ? [[7, 0.36], [7, 0.24], [7, 0.36]] : [[8, 0.36], [7, 0.24], [9, 0.3]]
        rows.forEach(([n, h]: number[], i: number) => { const z = 26.5 - i * 0.72, w = [2.3, 1.6, 2.2][i] / n; for (let k = 0; k < n; k++) { const s = c + (k - (n - 1) / 2) * w; fpoly(G, F, k % 3 === 1 ? [[s - w * 0.32, z], [s - w * 0.02, z], [s + w * 0.3, z + h], [s, z + h]] : k % 3 ? [[s - w * 0.3, z], [s + w * 0.3, z], [s + w * 0.3, z + h * 0.34], [s - w * 0.02, z + h * 0.34], [s - w * 0.02, z + h], [s - w * 0.3, z + h]] : [[s - w * 0.14, z], [s + w * 0.14, z], [s + w * 0.14, z + h], [s - w * 0.14, z + h]], 0.26) } })
      } else { fpoly(R, F, rectShape(c, 3.2, 24.5, 27.2), 0.07) }
      for (const s of [c + 2.2, c - 2.2]) patches(F, Math.max(0.25, s - 0.45), Math.min(F.L - 0.25, s + 0.45), 24, 28, 0.3)
      if (detail) { const s = g > 0 ? F.L - 0.25 : 0.25, [z0, z1] = g > 0 ? [26, 28] : [24.8, 26.4]; for (const e of [-1, 1]) poly(S, [F.P(s, z0, 0), F.P(s, z1, 0), F.P(s, z1, 0.065), F.P(s, z0, 0.065)], [F.t[0] * e, F.t[1] * e, 0]) } // closes them towards the corner
      const T = g > 0 ? face([x0, y0], [x0, y1]) : face([-x0, y1], [-x0, y0]); patches(T, 1, 5, 24, 28, 0.25); patches(T, 6, 11, 24.5, 28, 0.2)
    })
    // four-sided curved roof
    const prof: XY[] = detail ? [[0, 29.2], [0.75, 30.1], [1.5, 31.5], [2.3, 33.3], [3.3, 34.8], [4.7, 35.75]] : [[0, 29.2], [1.2, 31.0], [2.3, 33.4], [4.7, 35.75]]
    const R0 = { x: x0 - 0.1, y0: y0 + 0.1, y1: y1 - 0.1 }, k = (d: number, z: number): V3[] => { const f = 0.88 * d; return [[-R0.x + d, R0.y0 + f, z], [R0.x - d, R0.y0 + f, z], [R0.x - d, R0.y1 - f, z], [-R0.x + d, R0.y1 - f, z]] }
    const nr = (i: number, j: number): V3 => { const s = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (b[0] - a[0]) / l] }, a = s(prof[Math.max(0, j - 1)], prof[Math.max(1, j)]), b = s(prof[Math.min(prof.length - 2, j)], prof[Math.min(prof.length - 1, j + 1)]), h = (a[0] + b[0]) / 2, u = (a[1] + b[1]) / 2, l = Math.hypot(h, u), d: XY = [[0, -1], [1, 0], [0, 1], [-1, 0]][i] as XY; return [(d[0] * h) / l, (d[1] * h) / l, u / l] }
    for (let j = 0; j < prof.length - 1; j++) { const a = k(...prof[j]), b = k(...prof[j + 1]); for (let i = 0; i < 4; i++) { const m = (i + 1) % 4; R.tri(a[i], a[m], b[m], undefined, undefined, undefined, [nr(i, j), nr(i, j), nr(i, j + 1)]); R.tri(a[i], b[m], b[i], undefined, undefined, undefined, [nr(i, j), nr(i, j + 1), nr(i, j + 1)]) } }
    const t = k(4.7, 35.75).map((p: V3): XY => [p[0], p[1]]); run(R, t, detail ? [[0.01, 35.7], [-0.03, 36.3], [0.45, 36.55], [0.45, 36.75], [-0.4, 36.85]] : [[0.01, 35.7], [-0.03, 36.3], [0.45, 36.6], [-0.4, 36.85]], { closed: true }); cap(R, t.map(([x, y]: XY): XY => [x - Math.sign(x) * 0.38, y + (y < -29 ? 0.38 : -0.38)]), 36.84)
    if (detail) { // standing seams
      const seam = (q: (d: number, e: number) => XY, N: V3) => { for (let j = 0; j < prof.length - 1; j++) { const p = (i: number, e: number): V3 => { const n = nr([[0, -1], [1, 0], [0, 1], [-1, 0]].findIndex(([a, b]: number[]) => a === N[0] && b === N[1]), i), v = q(prof[i][0], e); return [v[0] + n[0] * 0.13, v[1] + n[1] * 0.13, prof[i][1] + n[2] * 0.13] }; const T: V3 = [Math.abs(N[1]), Math.abs(N[0]), 0], o = (e: number, i: number): V3 => { const v = q(prof[i][0], e); return [v[0], v[1], prof[i][1]] }; if (N[0] && j === prof.length - 2) poly(R, [o(-0.12, j + 1), o(0.12, j + 1), p(j + 1, 0)], [-N[0], -N[1], 0.5]); for (const e of [-1, 1]) poly(R, [o(e * 0.12, j), p(j, 0), p(j + 1, 0), o(e * 0.12, j + 1)], [T[0] * e, T[1] * e, 0.2]) } }
      for (let i = -5; i <= 5; i++) { const u = i * 2.45; seam((d: number, e: number): XY => [u + e, R0.y0 + 0.88 * d], [0, -1, 0]) }
      for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const v = -29.57 + (i - 1) * 1.3; seam((d: number, e: number): XY => [q * (R0.x - d), v + e], [q, 0, 0]) }
    }
    crest([t[0][0] + 1.5, t[0][1] + 0.6], [t[1][0] - 1.5, t[1][1] + 0.6], 36.85, 2, 2.1)
  }
  mark('attic and dome')

  // ================= pavilion pediments and lions =================
  both((g: number) => { for (const s of [-1, 1]) {
    const y = s < 0 ? SP - 0.9 : NP + 0.95, F = s < 0 ? (g > 0 ? face([56.1, y], [65.2, y]) : face([-65.2, y], [-56.1, y])) : (g > 0 ? face([65.2, y], [56.1, y]) : face([-56.1, y], [-65.2, y]))
    pediment(F, F.L / 2, 5.55, Z.top - 0.02, 2.75, 1.05, 0.75, 4.2, O)
    for (const x of [51.7, 69.6]) lion(g * x, y - s * 0.95, s < 0 ? -Math.PI / 2 : Math.PI / 2)
  } })
  /** A seated lion with a shield on the corner of the attic. */
  function lion(x: number, y: number, dir: number) {
    const f: XY = [Math.cos(dir), Math.sin(dir)], at = (a: number, b: number): XY => [x + f[0] * a - f[1] * b, y + f[1] * a + f[0] * b]
    if (!detail) { lathe(O, x, y, [[0.9, Z.top], [0.62, 24.9], [0, 25.9]], 4, { rot: dir }); return }
    K.box(O, x - 0.75, x + 0.75, y - 0.75, y + 0.75, Z.top, 23.95, 'b')
    const p = at(-0.25, 0), c = at(0.12, 0), h = at(0.3, 0)
lump(O, p[0], p[1], 24.45, 0.62, 0.58, 0.55, dir, 6); lump(O, c[0], c[1], 24.95, 0.4, 0.42, 0.75, dir, 6); lump(O, h[0], h[1], 25.7, 0.46, 0.36, 0.38, dir, 6); extrude(S, face(at(0.6, -0.4), at(0.6, 0.4)), [[0, 24.2], [0.4, 23.98], [0.8, 24.2], [0.8, 24.95], [0, 24.95]], -0.22, 0)
  }
  mark('lions')

  // ================= courts =================
  both((g: number) => {
    const x0 = g > 0 ? CO.x0 : -CO.x1, x1 = g > 0 ? CO.x1 : -CO.x0, r: XY[] = [[x0, CO.y0], [x0, CO.y1], [x1, CO.y1], [x1, CO.y0]]
    for (let i = 0; i < 4; i++) { const F = face(r[i], r[(i + 1) % 4]), n = Math.round(F.L / 4.4), ax = Array.from({ length: n }, (_: unknown, k: number) => ((k + 0.5) * F.L) / n)
      rectW(S, F, 0, F.L, 0, Math.abs(F.a[0]) > 51 && Math.abs(F.b[0]) > 51 ? 23.4 : 22.9, ax.flatMap((s: number): Open[] => [sq(s, 1.5, 6.0, 8.7), sq(s, 1.5, 11.5, 14.4), sq(s, 2.0, 17.3, 19.4)].slice(0, detail ? 4 : 0).map(fl)))
      if (!detail) for (const s of ax) for (const [z0, z1] of [[11.5, 14.4], [17.3, 19.4]]) fpoly(W, F, rectShape(s, 1.6, z0, z1), 0.07)
      if (detail) for (const s of ax) { fpoly(S, F, rectShape(s, 0.24, 17.3, 19.4), 0.14) }
    }
    if (detail) run(O, r, [[0, Z.belt], [0.16, Z.belt + 0.1], [0.16, Z.belt + 0.4], [0, Z.belt + 0.5]], { closed: true })
    run(S, r, [[-0.02, 22.1], [0.5, 22.7], [0.5, 22.95], [-0.5, 23.0]], { closed: true })
  })
  mark('courts')

  // ================= terrace on the river side =================
  { const zt = 5.1, y1 = PY - 0.02, fr = -43.1
    const T: XY[] = [[-4.9, y1], [-4.9, -41.6], [-3.6, fr], [3.6, fr], [4.9, -41.6], [4.9, y1]]
    prism(O, T, 0, zt)
    const F = face([-3.6, fr], [3.6, fr]); run(O, T, detail ? [[0, zt - 0.35], [0.2, zt - 0.2], [0.2, zt], [0, zt + 0.03]] : [[0, zt - 0.35], [0.18, zt], [0, zt + 0.02]], { ends: false })
    // parapet with a row of rings
    const pr = T.slice(1, 5), PL: XY[] = [[-4.9, -40.9], ...pr, [4.9, -40.9]]
    run(O, PL, [[-0.02, zt], [-0.02, zt + 0.98], [-0.35, zt + 0.98], [-0.35, zt]], { ends: detail })
    if (detail) { run(O, PL, [[-0.05, zt + 0.82], [0.08, zt + 0.86], [0.08, zt + 1.05], [-0.45, zt + 1.05], [-0.45, zt + 0.9]])
      for (let i = 0; i < PL.length - 1; i++) { const Q = face(PL[i], PL[i + 1]), n = Math.max(1, Math.round(Q.L / 0.62)); for (let k = 0; k < n; k++) { const s = ((k + 0.5) * Q.L) / n; fpoly(S, Q, Array.from({ length: 8 }, (_: unknown, j: number): XY => [s + 0.24 * Math.cos((j * Math.PI) / 4), zt + 0.45 + 0.24 * Math.sin((j * Math.PI) / 4)]), 0.05); fpoly(R, Q, Array.from({ length: 6 }, (_: unknown, j: number): XY => [s + 0.13 * Math.cos((j * Math.PI) / 3), zt + 0.45 + 0.13 * Math.sin((j * Math.PI) / 3)]), 0.12) } }
      courses(F, 0, F.L, 1.6, zt - 0.4, [[F.L / 2 - 1.35, F.L / 2 + 1.35, 0, 4.3]], 0.62, 0.1, O, 0.1)
      for (const [i, j] of [[1, 2], [3, 4]]) { const Q = face(T[i], T[j]); courses(Q, 0, Q.L, 1.6, zt - 0.4, [], 0.62, 0.1, O, 0.1); corner(i === 1 ? T[2] : T[3], i === 1 ? Q.o : F.o, i === 1 ? F.o : Q.o, 0.1, 1.6, zt - 0.27) } }
    // grotto niche with a mask on its keystone
    fpoly(R, F, arch(F.L / 2, 2.1, 1.6, 2.9, 0.1).shape, 0.07); archBand(O, F, F.L / 2, 2.1, 2.9, 0.32, 0.14)
    if (detail) { lump(S, ...F.P(F.L / 2, 4.15, 0.2), 0.28, 0.3, 0.42) }
    both((g: number) => { // a flight on each side between cheek walls
      const a = g > 0 ? 4.9 : -7.9, b = a + 3.0, n = detail ? 11 : 5, y0 = -39.4, y2 = -45.0, zb = 2.2
      K.box(O, a, b, y0, y1, 0, zt, 'fb')
      for (let i = 0; i < n; i++) { const h = zt - ((zt - zb) * (i + 1)) / (n + 1), p = y0 + ((y2 - y0) * i) / n, q = y0 + ((y2 - y0) * (i + 1)) / n, up = zt - ((zt - zb) * i) / (n + 1)
        poly(S, [[a, p, h], [b, p, h], [b, q, h], [a, q, h]], [0, 0, 1]); poly(S, [[a, p, h], [b, p, h], [b, p, up], [a, p, up]], [0, -1, 0]) }
      { const h = zt - ((zt - zb) * n) / (n + 1); poly(S, [[a, y2, 0], [b, y2, 0], [b, y2, h], [a, y2, h]], [0, -1, 0]) }
      for (const x of [a - 0.02, b - 0.38]) {
        const G0 = face([x, y0 + 1.7], [x, y2 - 0.3]), pts: XY[] = [[0, 0], [G0.L, 0], [G0.L, 3.05], [G0.L - 0.7, 3.05], [1.7, zt + 1.0], [0, zt + 1.0]]; extrude(O, G0, pts, -0.4, 0) }
    })
  }
  mark('terrace')
  return { S, O, R, W, G, X }
}

/** Night: lamps on the river side light the front white in the middle and dimmer on the wings; the attic and the roofs stay dark. */
const wash = (p: V3, n: V3) => (n[1] < -0.35 && p[1] < -30 ? (Math.abs(p[0]) < 20 ? (p[2] > 24 && p[1] > -36.5 ? 0.08 : 0.62) : p[2] < 5 ? 0.22 : 0.4) : p[1] < -30 && n[2] < 0.8 && p[2] < 23.5 ? 0.24 : 0)

if (import.meta.main) for (const detail of [false, true]) {
  const m = buildFinanzministerium(detail, true)
  writeModel(`models/dresden-finanzministerium${detail ? '.detail' : ''}.glb`, 'dresden-finanzministerium', [
    { part: m.S, material: { ...finish('sandstone', 0xdfd2bd), floodlight: wash } },
    { part: m.O, material: { ...finish('sandstone-old', 0xae997c), floodlight: wash } },
    { part: m.R, material: finish('slate', 0x63666d) },
    { part: m.W, material: PALETTE.window },
    { part: m.G, material: { ...finish('gold-tile', 0xd2963e), floodlight: (p: V3, n: V3) => (p[1] < -37 && p[2] > 24.5 ? 0.6 : wash(p, n)) } },
    { part: m.X, material: { ...finish('red-brown', 0x7f4b3b), floodlight: (p: V3, n: V3) => (p[1] < -37 && p[2] > 24.5 ? 0.5 : wash(p, n) * 0.4) } },
  ])
}
