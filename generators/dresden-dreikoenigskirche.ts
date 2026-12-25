/**
 * Dreikönigskirche, Dresden-Neustadt: Matthäus Daniel Pöppelmann and George Bähr, 1732-1739; tower by Karl Moritz Haenel
 * and Frommherz Lobegott Marx, 1854-1857; burnt out in 1945, rebuilt 1984-1990 with the old exterior.
 *
 * Frame: +x along the long axis to the Hauptstraße front (ESE), +y to the NNE, z up, metres; the tower stands at -x.
 *
 * Features, in order of identity:
 *  - the slender blackened tower: bare shaft with the Three Magi, belfry-like first stage with free columns and louvred
 *    arches, the four Evangelists at its corners, four white dials, open belfry with columns and pediments, stone dome,
 *    lantern, obelisk spire, gilded ball and cross; its roof side renewed in pale stone
 *  - the long white and sandstone nave: rusticated ground floor, nine tall arched windows a side under curved hoods
 *  - the red mansard roof with its lip, two rows of arched dormers
 *  - the Hauptstraße front: coupled pilasters, curved portal hood, pediment with a gilded sunburst; the tower front with
 *    a broken segmental pediment and a cartouche; the balustraded terrace beside the tower
 *
 * Sources. Plan: OpenStreetMap way 24249616 (ODbL); window axes from the plan in Cornelius Gurlitt's volume of 1903. Heights:
 * GeoSN DOM1 (eaves, roof, terrace), LoD2 (tower ledges), 87.5 m to the cross as published; roofs from DOP20 (GeoSN,
 * dl-de/by-2-0). Photos on Wikimedia Commons by Albrecht Voß, -wuppertaler, VSchagow, Dguendel, Jörg Blobelt, Romzig, Kolossos,
 * Ricardalovesmonuments and others, listed in the catalog entry.
 * Measured: outline, eaves, roof (LoD2's upper mansard is 3.7 m too high, so the DOM was used), terrace. Scaled from photos:
 * tower stages (one telephoto from the Kreuzkirche), storeys, openings, mouldings, dormers. Estimated: tower plan, the
 * tower front's lower openings (taken from the other front, which Gurlitt's plan supports). Invented: which stones are pale,
 * the time on the dials. No night photo was found: the windows glow, as STYLE.md has it for facade windows.
 *
 *   bun generators/dresden-dreikoenigskirche.ts
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, discShape, face, poly, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

// Heights: z = metres a.s.l. less 113.8, the lowest map terrain under the outline; the street lies at 0.3 to 0.6
const Z = { pl: 1.15, belt: 5.6, up: 6.5, sill: 7.35, spr: 13.9, hood: 14.95, cap: 15.85, arc: 16.5, fr: 17.0, cor: 17.85, eave: 18.95 }
const RF = { x0: -24.4, x1: 33.15, y: 15.25, kx0: -16.2, kx1: 25.4, ky: 6.3, kz: 31.1, lip: 31.75, rx0: -11.8, rx1: 21, ridge: 36.1 }
const T: XY = [-27.2, 0] // the tower's axis
const X0 = -32.75, X1 = 33.2, Y = 15.22 // ground-floor walls
const RE = { x: 33.55, y: 6.35 }, RW = { x: -33.8, y: 6.5 } // centre blocks of the two fronts
const IN = 0.3 // the upper wall stands back
const AXES = [-29, -23.1, -15.3, -7.6, 0, 7.6, 15.3, 23.1, 29]

export function buildDreikoenigskirche(detail: boolean, log = false) {
  /** S pale sandstone, P white plaster, D blackened stone, lead and dark wood, R roof tile, W glass, G gold */
  const S = new Part(), P = new Part(), D = new Part(), R = new Part(), W = new Part(), G = new Part()
  const all = [S, P, D, R, W, G]
  let last = 0
  const mark = (n: string) => { const t = all.reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n}: ${t - last}`); last = t }
  const { K, fpoly, wall, cap, extrude, lathe, lump, limb, fbox, run, archBand, rectW, segm, statue, balustrade } = softKit(detail, { D, R, W })
  let seed = 7
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const both = (f: (g: number) => void) => { f(-1); f(1) }

  // ================= small helpers =================
  type Box = [number, number, number, number] // s0, s1, z0, z1 kept clear
  /** Free stretches of s0..s1 at height z0..z1 between the kept boxes. */
  const free = (s0: number, s1: number, z0: number, z1: number, keep: Box[]): XY[] => {
    let r: XY[] = [[s0, s1]]
    for (const [a, b, c, d] of keep) if (c < z1 - 0.02 && d > z0 + 0.02) r = r.flatMap(([p, q]: XY): XY[] => (b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]].filter(([u, v]: number[]) => v - u > 0.12) as XY[]))
    return r
  }
  /** Ashlar blocks standing proud with joints between, bond shifted every course. */
  const ashlar = (F: Face, s0: number, s1: number, z0: number, z1: number, keep: Box[], d = 0.1) => {
    if (!detail) return
    const n = Math.round((z1 - z0) / 0.6), c = (z1 - z0) / n, j = 0.035
    for (let k = 0; k < n; k++) for (const [a, b] of free(s0, s1, z0 + k * c, z0 + (k + 1) * c, keep)) {
      const m = Math.max(1, Math.round((b - a) / 3)), w = (b - a) / m, cut = [a, ...Array.from({ length: m - (k % 2 ? 0 : 1) }, (_: unknown, i: number) => a + (k % 2 ? i + 0.5 : i + 1) * w), b]
      for (let i = 0; i < cut.length - 1; i++) if (cut[i + 1] - cut[i] > 0.15) fbox(S, F, cut[i] + (i ? j : 0), cut[i + 1] - (i < cut.length - 2 ? j : 0), z0 + k * c + j, z0 + (k + 1) * c - j, 0, d, 'k')
    }
  }
  /** Odd stones in small clusters of courses that shift sideways. */
  const odd = (part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, p: number, keep: Box[] = [], d = 0.065) => {
    if (!detail || s1 - s0 < 0.3) return
    const n = Math.max(1, Math.round((z1 - z0) / 0.55)), c = (z1 - z0) / n; let on = 0, x = 0
    for (let k = 0; k < n; k++) {
      if (rnd() >= (on === 0 ? p : on < 4 ? 0.6 : 0)) { on = 0; continue }
      const l = Math.min(s1 - s0, 0.5 + 0.9 * rnd()), fr = s1 - s0 - l
      x = on ? Math.max(0, Math.min(fr, x + (rnd() - 0.5) * 1.2)) : fr * rnd(); on++
      const a = s0 + x, b = a + l, h0 = z0 + k * c, h1 = h0 + c
      if (keep.some(([u0, u1, v0, v1]: Box) => a < u1 && b > u0 && h0 < v1 && h1 > v0)) continue
      fpoly(part, F, [[a, h0], [b, h0], [b, h1], [a, h1]], d)
    }
  }
  const oddW = (part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, p: number, keep: Box[] = []) => { const n = Math.max(1, Math.round((s1 - s0) / 1.7)), w = (s1 - s0) / n; for (let i = 0; i < n; i++) odd(part, F, s0 + i * w, s0 + (i + 1) * w, z0, z1, p, keep) }
  /** Pale glazing bars, nx lights wide and nz high, over a pane at depth d. */
  const bars = (F: Face, c: number, w: number, z0: number, z1: number, nx: number, nz: number, d: number, rise = 0, part: Part = S, b = 0.13) => {
    if (!detail) return
    for (let i = 1; i < nx; i++) { const u = -1 + (2 * i) / nx; fpoly(part, F, rectShape(c + (u * w) / 2, b, z0, z1 - rise * u * u - 0.02), d + 0.07) }
    for (let k = 1; k < nz; k++) { const h = z0 + ((z1 - rise - z0) * k) / (nz - 0.35); fpoly(part, F, rectShape(c, w, h - b / 2, h + b / 2), d + 0.12) }
  }
  /** Points of a segmental head from right to left: half width w/2 + e, crown at z1 + e. */
  const seg = (c: number, w: number, z1: number, rise: number, e: number, n = detail ? 6 : 3): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const u = 1 - (2 * i) / n; return [c + u * (w / 2 + e), z1 + e - rise * u * u] })
  const band = (part: Part, F: Face, c: number, w: number, z1: number, rise: number, e: number, d: number) => { if (detail) extrude(part, F, [...seg(c, w, z1, rise, e), ...seg(c, w, z1, rise, 0).reverse()], 0, d, { back: false }) }

  // ================= openings =================
  const GW = 2.0, GT = 4.65, GB = 2.15 // ground-floor windows
  /** segm with a flat-crowned head in the low model, where two segments would read as a gable. */
  const arched = (c: number, w: number, z0: number, z1: number, rise: number, depth: number, back: Part): Open => { const g = segm(c, w, z0, z1, rise, depth, back); return detail ? g : { ...g, shape: [[c - w / 2, z0], [c + w / 2, z0], ...seg(c, w, z1, rise, 0)] } }
  type Item = { c: number; kind: 'win' | 'door' }
  const groundOpen = (o: Item): Open => arched(o.c, o.kind === 'win' ? GW : 1.85, o.kind === 'win' ? GB : 0.6, GT, 0.45, 0.4, o.kind === 'win' ? W : D)
  const groundKeep = (o: Item): Box[] => [[o.c - GW / 2 - 0.06, o.c + GW / 2 + 0.06, o.kind === 'win' ? GB : 0, 4.2], [o.c - 1.75, o.c + 1.75, 4.2, 5.25]]
  const groundTrim = (F: Face, o: Item) => {
    const { c } = o
    if (o.kind === 'win') bars(F, c, GW, GB, GT, 3, 4, -0.4, 0.45, S, 0.12)
    if (!detail) return
    for (let i = -2; i <= 2; i++) { // the fan of voussoirs over the head
      const q = (u: number, e: number): XY => { const v = u / 2.5; return e ? [c + v * 1.72, 5.22] : [c + (v * GW) / 2, GT + 0.02 - 0.45 * v * v] }
      extrude(S, F, [q(i - 0.46, 0), q(i + 0.46, 0), q(i + 0.46, 1), q(i - 0.46, 1)], 0, i ? 0.1 : 0.24, { back: false })
    }
    if (o.kind === 'door') {
      fpoly(W, F, seg(c, 1.75, GT - 0.06, 0.4, 0).concat([[c - 0.87, 3.75], [c + 0.87, 3.75]]), -0.33)
      for (const g of [-1, 1]) fbox(D, F, c + g * 0.45 - 0.36, c + g * 0.45 + 0.36, 0.95, 3.3, -0.4, -0.3, 'k')
      fbox(S, F, c - 1.15, c + 1.15, 0, 0.6, 0, 0.42, 'kb')
    } else fbox(S, F, c - 1.1, c + 1.1, GB - 0.2, GB, 0, 0.13, 'k')
  }
  const WW = 2.05
  const upOpen = (c: number, z0 = Z.sill): Open => segm(c, WW, z0, 14.55, 0.65, 0.4, W)
  /** Surround, bars, keystone and curved hood of an upper window. */
  const upTrim = (F: Face, c: number, z0 = Z.sill, nz = 8) => {
    if (!detail) { fpoly(S, F, [[c - 1.36, z0], [c + 1.36, z0], ...seg(c, 2.06, 14.55, 0.6, 0.33)], 0.07); fpoly(W, F, [[c - 1.02, z0], [c + 1.02, z0], ...seg(c, 2.05, 14.55, 0.65, 0)], 0.14); K.fbox(S, F, c - 1.55, c + 1.55, 14.78, 15.22, 0, 0.42, 'k'); return }
    bars(F, c, WW, z0, 14.55, 3, nz, -0.4, 0.65)
    for (const g of [-1, 1]) fbox(S, F, c + g * 1.19 - 0.165, c + g * 1.19 + 0.165, z0, 13.9, 0, 0.13, 'kb')
    band(S, F, c, WW, 14.55, 0.65, 0.33, 0.13)
    { const a = seg(c, WW, 14.55, 0.65, 0.33); fpoly(S, F, [[c - 1.3, 14.72], ...a.slice().reverse(), [c + 1.3, 14.72], [c + 0.8, 15.05], [c, 15.2], [c - 0.8, 15.05]], 0.08) }
    extrude(S, F, [[c - 0.17, 14.45], [c + 0.17, 14.45], [c + 0.3, 15.02], [c - 0.3, 15.02]], 0, 0.3, { back: false })
    const lo: XY[] = [[-1.65, 14.55], [-1.22, 14.62], [-0.8, 14.93], [0, 15.05], [0.8, 14.93], [1.22, 14.62], [1.65, 14.55]], hi: XY[] = lo.map(([s, z]: XY): XY => [s * 1.04, z + 0.42]), y = (q: XY[]) => q.map(([s, z]: XY): XY => [c + s, z])
    extrude(S, F, [...y(lo), ...y(hi).reverse()], 0, 0.5, { back: false })
    for (const g of [-1, 1]) { // lead cover behind the shoulders
      const a = c + g * 1.72, b = c + g * 0.62, e = c + g * 1.62
      poly(D, [F.P(a, 15.02, 0.56), F.P(b, 15.42, 0.56), F.P(b, 15.62, 0), F.P(e, 15.55, 0)], [F.N[0], F.N[1], 1]); poly(D, [F.P(a, 15.02, 0.56), F.P(e, 15.55, 0), F.P(e, 14.95, 0)], [F.t[0] * g, F.t[1] * g, 0.1]); if (detail) poly(D, [F.P(b, 15.42, 0.56), F.P(b, 15.62, 0), F.P(b, 15.32, 0)], [-F.t[0] * g, -F.t[1] * g, 0])
      poly(D, [F.P(a, 15.02, 0.56), F.P(b, 15.42, 0.56), F.P(b, 15.32, 0.5), F.P(a, 14.92, 0.5)], F.N)
    }
  }
  /** A pilaster with its pedestal, stepped capital and triglyph; `back` is the strip behind it. */
  const pil = (F: Face, c: number, w: number, back: XY | null) => {
    if (back) K.fbox(S, F, back[0], back[1], Z.up - 0.1, Z.cor + 0.1, 0, 0.14, 'kbt')
    const d = 0.32
    if (!detail) { K.fbox(S, F, c - w / 2, c + w / 2, Z.up - 0.1, Z.cor + 0.2, 0, d, 'kbt'); return }
    fbox(S, F, c - w / 2 - 0.12, c + w / 2 + 0.12, Z.up - 0.1, 7.75, 0, d + 0.12, 'kb'); fbox(S, F, c - w / 2 - 0.06, c + w / 2 + 0.06, 7.75, 7.95, 0, d + 0.06, 'kb')
    K.fbox(S, F, c - w / 2, c + w / 2, 7.95, Z.cap, 0, d, 'kbt')
    for (const [z0, z1, e] of [[Z.cap, 16.02, 0.05], [16.02, 16.2, 0], [16.2, 16.42, 0.1], [16.42, 16.6, 0.2]]) fbox(S, F, c - w / 2 - e, c + w / 2 + e, z0, z1, 0, d + e, 'k')
    K.fbox(S, F, c - w / 2, c + w / 2, 16.6, Z.cor + 0.1, 0, d - 0.02, 'kbt')
    for (const k of [-1, 0, 1]) fbox(S, F, c + k * 0.24 - 0.075, c + k * 0.24 + 0.075, 17.08, 17.8, d - 0.02, d + 0.07, 'k')
    fbox(S, F, c - 0.38, c + 0.38, 16.95, 17.05, d - 0.02, d + 0.1, 'k')
  }
  /** Socle and two-stepped architrave across an upper wall. */
  const strips = (F: Face, s0 = 0, s1 = F.L) => {
    K.fbox(S, F, s0, s1, Z.up - 0.1, Z.sill, 0, 0.08, 'kblr')
    if (detail) { K.fbox(S, F, s0, s1, 16.32, 16.55, 0, 0.07, 'klr'); K.fbox(S, F, s0, s1, 16.55, 16.85, 0, 0.13, 'klr') } else fpoly(S, F, [[s0, 16.35], [s1, 16.35], [s1, 16.85], [s0, 16.85]], 0.07)
  }

  // ================= the long sides =================
  both((g: number) => {
    const side = (y: number, a: number, b: number) => (g < 0 ? face([a, -y], [b, -y]) : face([b, y], [a, y]))
    const F = side(Y, X0, X1), U = side(Y - IN, X0 + IN, X1 - IN), s = (x: number) => (g < 0 ? x - X0 : X1 - x), u = (x: number) => (g < 0 ? x - X0 - IN : X1 - IN - x)
    const items: Item[] = AXES.map((x: number): Item => ({ c: s(x), kind: x === 0 ? 'door' : 'win' }))
    rectW(S, F, 0, F.L, 0, Z.up, items.map(groundOpen))
    for (const i of items) if (i.kind === 'win' || !detail) groundTrim(F, i)
    const dk: Box[] = [[s(0) - 1.7, s(0) + 1.7, 0, 6]]
    ashlar(F, 0, F.L, Z.pl, 5.45, [...items.flatMap((i: Item) => (i.kind === 'win' ? groundKeep(i) : dk))])
    { // side door: a plain frame carried into the belt
      const c = s(0)
      if (detail) {
        for (const e of [-1, 1]) { fbox(S, F, c + e * 1.2 - 0.27, c + e * 1.2 + 0.27, 0, 4.25, 0, 0.22, 'kb'); fbox(D, F, c + e * 0.45 - 0.36, c + e * 0.45 + 0.36, 0.95, 3.3, -0.4, -0.3, 'k') }
        band(S, F, c, 1.86, GT, 0.45, 0.54, 0.22); fpoly(W, F, seg(c, 1.75, GT - 0.06, 0.4, 0).concat([[c - 0.87, 3.75], [c + 0.87, 3.75]]), -0.33)
        fbox(S, F, c - 0.2, c + 0.2, GT - 0.05, 5.6, 0, 0.36, 'k'); fbox(S, F, c - 1.7, c + 1.7, 5.3, 5.62, 0, 0.3, 'k'); fbox(S, F, c - 1.25, c + 1.25, 0, 0.6, 0, 0.42, 'kb')
      }
    }
    rectW(P, U, 0, U.L, Z.up - 0.1, Z.cor + 0.1, detail ? AXES.map((x: number) => upOpen(u(x))) : [])
    strips(U); for (const x of AXES) upTrim(U, u(x))
    for (const x of [-19.2, 19.2]) pil(U, u(x), 1.1, [u(x) - 0.95, u(x) + 0.95])
    for (const [x, e] of [[X0 + IN, 1], [X1 - IN, -1]]) pil(U, u(x + e * 0.95), 1.1, [Math.min(u(x), u(x + e * 1.75)), Math.max(u(x), u(x + e * 1.75))])
    if (detail) {
      for (const x of [-3.4, 3.4]) fbox(S, U, u(x) - 0.42, u(x) + 0.42, Z.sill, Z.cor + 0.1, 0, 0.08, 'kbt')
      for (const x of [-26.1, -11.45, 11.45, 26.1]) { fbox(D, U, u(x) - 0.08, u(x) + 0.08, 6.6, Z.cor - 0.1, 0.12, 0.28, 't'); fbox(D, F, s(x) - 0.08, s(x) + 0.08, 0, 5.75, 0.08, 0.26, 'bt') }
    }
  })
  mark('sides')

  // ================= the two fronts =================
  for (const e of [1, -1]) {
    const A = e > 0 ? RE : RW, xw = e > 0 ? X1 : X0
    const fr = (x: number, a: number, b: number) => (e > 0 ? face([x, a], [x, b]) : face([x, -a], [x, -b]))
    for (const h of [-1, 1]) { // wings: a door by the centre, a window outside
      const lo = h < 0 ? -Y : A.y, hi = h < 0 ? -A.y : Y, F = fr(xw, lo, hi), U = fr(xw - e * IN, h < 0 ? -Y + IN : A.y, h < 0 ? -A.y : Y - IN), s = (v: number) => v - lo, u = (v: number) => v - (h < 0 ? -Y + IN : A.y)
      const items: Item[] = [{ c: s(h * 11.9), kind: 'win' }, { c: s(h * 8.3), kind: 'door' }]
      rectW(S, F, 0, F.L, 0, Z.up, items.map(groundOpen)); for (const i of items) groundTrim(F, i)
      ashlar(F, 0, F.L, Z.pl, 5.45, items.flatMap(groundKeep))
      rectW(P, U, 0, U.L, Z.up - 0.1, Z.cor + 0.1, detail ? [upOpen(u(h * 8.35)), upOpen(u(h * 11.75))] : [])
      strips(U); upTrim(U, u(h * 8.35)); upTrim(U, u(h * 11.75))
      const k = h < 0 ? 0 : U.L; pil(U, k - h * 0.8, 1.0, [Math.min(k, k - h * 1.45), Math.max(k, k - h * 1.45)])
      if (detail) { const q = s(h * (A.y + 0.18)); fbox(D, F, q - 0.08, q + 0.08, 0, 5.75, 0.05, 0.28, 'bt') }
    }
    const F = fr(A.x, -A.y, A.y), U = fr(A.x - e * IN, -A.y, A.y), m = A.y, pw = 2.65
    for (const h of [-1, 1]) {
      const a = h < 0 ? 0 : m + pw, b = h < 0 ? m - pw : 2 * m
      rectW(S, F, a, b, 0, Z.up); ashlar(F, a, b, Z.pl, 5.45, [])
      const p0: XY = [A.x, h * e * m], p1: XY = [xw - e * IN, h * e * m], R1 = h < 0 ? face(p1, p0) : face(p0, p1)
      rectW(S, R1, 0, R1.L, 0, Z.up); rectW(S, h < 0 ? face(p1, [A.x - e * IN, p0[1]]) : face([A.x - e * IN, p0[1]], p1), 0, R1.L - IN, Z.up - 0.1, Z.cor + 0.1)
      for (const v of [3.95, 5.55]) pil(U, m + h * v, 1.0, null)
      K.fbox(S, U, m + h * 4.7 - 1.65, m + h * 4.7 + 1.65, Z.up - 0.1, Z.cor + 0.1, 0, 0.14, 'kbt')
      if (detail) fbox(S, F, m + h * 4.7 - 0.5, m + h * 4.7 + 0.5, 2.1, 4.6, 0.1, 0.17, 'k') // banner boards, drawn as stone panels
    }
    rectW(P, U, 0, U.L, 6.9, Z.cor + 0.1, detail ? [upOpen(m, 10.5)] : [])
    strips(U); upTrim(U, m, 10.5, 5); fbox(S, U, m - 1.5, m + 1.5, 10.2, 10.5, 0, 0.22, 'k')

    // ---- portal: a proud slab with a round arch, door set deep
    const pt = 7.95, dp = 0.3, r = 1.5, sp = 6.0
    wall(S, F, [[m - pw, 0], [m + pw, 0], [m + pw, pt], [m - pw, pt]], [{ shape: archShape(m, 2 * r, 0.55, sp, detail ? 10 : 6), depth: 1.0, back: D, cut: true }], dp)
    for (const h of [-1, 1]) poly(S, [F.P(m + h * pw, 0, -0.35), F.P(m + h * pw, 0, dp), F.P(m + h * pw, pt, dp), F.P(m + h * pw, pt, -0.35)], [F.t[0] * h, F.t[1] * h, 0])
    poly(S, [F.P(m - pw, pt, -0.35), F.P(m + pw, pt, -0.35), F.P(m + pw, pt, dp), F.P(m - pw, pt, dp)], [0, 0, 1])
    const fan: XY[] = [[m - r + 0.12, sp - 0.35], [m + r - 0.12, sp - 0.35], ...Array.from({ length: 9 }, (_: unknown, i: number): XY => [m + (r - 0.12) * Math.cos((Math.PI * i) / 8), sp + (r - 0.12) * Math.sin((Math.PI * i) / 8)])]
    fpoly(D, F, fan, dp - 0.93); fpoly(W, F, discShape(m, sp + 0.55, 0.42, detail ? 10 : 6), dp - (detail ? 0.88 : 0.86))
    if (detail) {
      archBand(S, F, m, 2 * r, sp, 0.42, dp + 0.14, { n: 8 })
      for (const h of [-1, 1]) {
        fbox(S, F, m + h * (r + 0.21) - 0.21, m + h * (r + 0.21) + 0.21, 0.5, sp - 0.3, dp, dp + 0.14, 'kb'); fbox(S, F, m + h * (r + 0.21) - 0.3, m + h * (r + 0.21) + 0.3, sp - 0.3, sp, dp, dp + 0.24, 'k')
        for (const [z0, z1] of [[0.95, 2.1], [2.35, 4.0]]) fbox(z0 > 2 ? W : D, F, m + h * 0.62 - (z0 > 2 ? 0.34 : 0.45), m + h * 0.62 + (z0 > 2 ? 0.34 : 0.45), z0, z1, dp - 1, dp - (z0 > 2 ? 0.93 : 0.9), 'k')
      }
      fbox(D, F, m - r, m + r, 4.75, 5.05, dp - 1, dp - 0.75, 'k')
      for (let k = 0; k < 2; k++) fbox(S, F, m - 6.6 + k * 0.5, m + 6.6 - k * 0.5, 0, 0.53 + 0.17 * k, 0.1, 1.9 - k * 0.6, 'kb')
    }
    const angle = Math.atan2(F.o[1], F.o[0]), L3 = (s: number, z: number, d: number, a: number, b: number, c: number, part: Part = S) => lump(part, ...F.P(m + s, z, d), a, b, c, angle)
    if (e > 0) { // the curved hood over a winged shield
      const n = detail ? 14 : 6, cv = (w: number, z: number, h: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const v = -1 + (2 * i) / n, k = Math.abs(v) < 0.8 ? 0.5 + 0.5 * Math.cos((Math.PI * v) / 0.8) : 0; return [m + v * w, z + h * k] })
      const tier = (z: number, h: number, t: number, w: number, d: number, part: Part) => extrude(part, F, [...cv(w, z, h), ...cv(w, z + t, h).reverse()], -0.35, d, { back: false })
      if (detail) { tier(8.0, 1.5, 0.3, 2.75, 0.75, S); tier(8.3, 1.5, 0.35, 3.0, 1.1, S); tier(8.65, 1.5, 0.1, 3.05, 1.18, D) } else { tier(8.0, 1.5, 0.6, 2.95, 1.05, S); tier(8.6, 1.5, 0.12, 2.95, 1.05, D) }
      fpoly(S, F, [[m - 1.9, pt - 0.05], [m + 1.9, pt - 0.05], [m + 1.3, 8.8], [m + 0.6, 9.45], [m - 0.6, 9.45], [m - 1.3, 8.8]], dp - 0.02)
      if (detail) { L3(0, 8.55, 0.4, 0.3, 0.62, 0.75); L3(0, 8.6, 0.68, 0.1, 0.3, 0.34); for (const h of [-1, 1]) { L3(h * 0.85, 8.75, 0.45, 0.26, 0.3, 0.32); L3(h * 0.75, 8.05, 0.45, 0.22, 0.32, 0.35); L3(h * 1.55, 7.75, 0.42, 0.18, 0.55, 0.2); extrude(S, F, discShape(m + h * 2.3, 7.6, 0.3, 8), dp, dp + 0.4, { back: false }) } }
    } else { // consoles, broken segmental pediment, oval window in a cartouche
      for (const h of [-1, 1]) {
        const s = (v: number) => m + h * v, bx = (part: Part, a: number, b: number, z0: number, z1: number, d0: number, d1: number, sk = '') => fbox(part, F, Math.min(s(a), s(b)), Math.max(s(a), s(b)), z0, z1, d0, d1, sk)
        bx(S, 2.0, 2.6, 0.5, 7.0, dp, dp + 0.35, 'kb')
        if (detail) { bx(S, 1.95, 2.65, 6.2, 6.95, dp + 0.3, dp + 0.62, 'k'); extrude(S, F, discShape(s(2.3), 6.85, 0.24, 8), dp + 0.3, dp + 0.75, { back: false }) }
        bx(S, 1.75, 2.85, 7.0, 7.4, -0.2, dp + 0.55, 'k'); bx(S, 1.85, 2.75, 7.4, 7.95, -0.2, dp + 0.45, 'k'); bx(S, 1.1, 3.0, 7.95, 8.35, -0.2, dp + 0.85, 'k')
        const arcs = (o: number): XY[] => [[3.0, 8.35 + o], [2.5, 8.95 + o], [1.95, 9.35 + o], [1.3, 9.65 + o]]
        const q = arcs(0), sh: XY[] = [[s(3.0), 8.35], ...q.slice(1).map(([a, z]: XY): XY => [s(a), z]), [s(1.3), 8.35]]
        extrude(S, F, sh, -0.2, dp + 0.55, { back: false })
        const cr: XY[] = [...arcs(0), ...arcs(0.3).reverse()].map(([a, z]: XY): XY => [s(a), z]); extrude(S, F, cr, -0.2, dp + 0.95, { back: false })
      }
      fpoly(S, F, [[m - 1.4, pt - 0.05], [m + 1.4, pt - 0.05], [m + 1.1, 9.6], [m + 0.5, 10.1], [m - 0.5, 10.1], [m - 1.1, 9.6]], dp + 0.06)
      const ov = (a: number, b: number, n = detail ? 14 : 8): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [m + a * Math.cos((2 * Math.PI * (i + 0.5)) / n), 8.85 + b * Math.sin((2 * Math.PI * (i + 0.5)) / n)])
      if (detail) { const a = ov(0.55, 0.72), b = ov(0.8, 1.0); for (let i = 0; i < a.length; i++) { const j = (i + 1) % a.length; extrude(S, F, [a[i], b[i], b[j], a[j]], dp, dp + 0.5, { back: false }) } fpoly(W, F, a, dp + 0.14); L3(0, 7.5, 0.6, 0.24, 0.42, 0.5); L3(0, 10.05, 0.45, 0.28, 0.45, 0.3); for (const h of [-1, 1]) { L3(h * 0.95, 9.5, 0.5, 0.2, 0.24, 0.24); L3(h * 0.85, 8.05, 0.5, 0.2, 0.26, 0.24) } } else fpoly(W, F, ov(0.55, 0.72), dp + 0.13)
    }

    // ---- pediment
    const C = fr(A.x - e * IN, -A.y, A.y), o = 0.95, b = Z.eave - 0.05, ap = 21.75, th = 0.5, wd = m + o, back = -4.2
    fpoly(e > 0 ? S : P, C, [[m - wd + 0.5, b - 0.15], [m + wd - 0.5, b - 0.15], [m, ap + 0.1]], 0.02)
    const rk = (h: number, z: number, t: number, w: number): XY[] => [[m + h * w, b + z], [m, ap + z], [m, ap + z + t], [m + h * w, b + z + t]]
    for (const h of [-1, 1]) {
      if (detail) { extrude(S, C, rk(h, 0, 0.24, wd - 0.35), -0.3, 0.55); extrude(S, C, rk(h, 0.22, 0.3, wd), -0.3, o) } else extrude(S, C, rk(h, 0, th, wd), -0.3, o + 0.03)
      const a = C.P(m, ap + th + 0.06, o + 0.06), c = C.P(m + h * (wd + 0.06), b + th + 0.06, o + 0.06), a1 = C.P(m, ap + th + 0.06, back), c1 = C.P(m + h * (wd + 0.06), b + th + 0.06, back)
      poly(D, [a, c, c1, a1], [C.t[0] * h * 0.4, C.t[1] * h * 0.4, 1]); poly(D, [a, c, C.P(m + h * wd, b + th - 0.03, o + 0.02), C.P(m, ap + th - 0.03, o + 0.02)], C.N); if (detail) poly(D, [a1, c1, C.P(m + h * wd, b, back), C.P(m, ap, back)], [-C.N[0], -C.N[1], 0])
      poly(D, [c, c1, C.P(m + h * wd, b, back), C.P(m + h * wd, b, o - 0.04)], [C.t[0] * h, C.t[1] * h, 0]); if (detail) poly(D, [c, c1, C.P(m + h * wd, b, back), C.P(m + h * wd, b, o - 0.04)], [-C.t[0] * h, -C.t[1] * h, 0])
    }
    const LC = (s: number, z: number, d: number, a: number, q: number, c: number, part: Part = S) => lump(part, ...C.P(m + s, z, d), a, q, c, angle)
    if (e > 0) { // gilded rays round the triangle, two angels
      const n = detail ? 13 : 5
      for (let i = 0; i < n; i++) { const a = Math.PI * (0.17 + (0.66 * i) / (n - 1)), w = detail ? 0.055 : 0.17, lim = (ap - b - 0.32) / (Math.sin(a) + (Math.abs(Math.cos(a)) * (ap - b)) / (wd - 0.4)), R0 = 0.55, R1 = Math.min(3.6, lim) * (detail && i % 2 ? 0.86 : 1), q = (r2: number, t: number): XY => [m + r2 * Math.cos(a + t), b + 0.1 + r2 * Math.sin(a + t)]
        if (detail) extrude(G, C, [q(R0, -w), q(R1, -w), q(R1, w), q(R0, w)], 0.02, 0.17, { back: false }); else fpoly(G, C, [q(R0, -w), q(R1, -w), q(R1, w), q(R0, w)], 0.1) }
      if (detail) { for (const h of [-1, 1]) { LC(h * 1.55, b + 0.5, 0.3, 0.3, 0.5, 0.5); LC(h * 1.25, b + 1.12, 0.38, 0.17, 0.17, 0.2); LC(h * 2.15, b + 0.55, 0.22, 0.16, 0.5, 0.38); LC(h * 0.6, b + 1.45, 0.3, 0.16, 0.6, 0.24); LC(h * 0.7, b + 0.25, 0.3, 0.22, 0.4, 0.22); LC(h * 3.0, b + 0.2, 0.2, 0.15, 0.6, 0.18) } LC(0, b + 1.7, 0.32, 0.22, 0.4, 0.26); fpoly(G, C, [[m - 0.42, b + 0.45], [m + 0.42, b + 0.45], [m, b + 1.15]], 0.46); extrude(S, C, [[m - 0.5, b + 0.35], [m + 0.5, b + 0.35], [m, b + 1.25]], 0.02, 0.39, { back: false }) }
      else fpoly(S, C, [[m - 2.2, b + 0.05], [m + 2.2, b + 0.05], [m + 0.9, b + 1.3], [m - 0.9, b + 1.3]], 0.17)
    } else if (detail) { // cartouche with a cherub's head, books and palms
      LC(0, b + 0.9, 0.18, 0.2, 0.75, 0.85); fpoly(G, C, discShape(m, b + 0.85, 0.5, 10), 0.42); LC(0, b + 1.95, 0.3, 0.2, 0.22, 0.28)
      for (const h of [-1, 1]) { LC(h * 0.55, b + 1.75, 0.2, 0.15, 0.45, 0.25); LC(h * 0.95, b + 0.95, 0.2, 0.2, 0.22, 0.45); LC(h * 1.35, b + 0.5, 0.2, 0.18, 0.4, 0.4); LC(h * 2.3, b + 0.3, 0.16, 0.12, 0.8, 0.2); fpoly(G, C, [[m + h * 1.5, b + 0.95], [m + h * 2.2, b + 0.65], [m + h * 2.1, b + 0.55], [m + h * 1.45, b + 0.83]], 0.3) }
    } else fpoly(S, C, [[m - 2, b + 0.05], [m + 2, b + 0.05], [m + 0.6, b + 1.9], [m - 0.6, b + 1.9]], 0.12)
  }
  mark('fronts')

  // ================= belt, plinth, main cornice =================
  const halves: XY[][] = [
    [[RW.x, -2.65], [RW.x, -RW.y], [X0, -RW.y], [X0, -Y], [X1, -Y], [X1, -RE.y], [RE.x, -RE.y], [RE.x, -2.65]],
    [[RE.x, 2.65], [RE.x, RE.y], [X1, RE.y], [X1, Y], [X0, Y], [X0, RW.y], [RW.x, RW.y], [RW.x, 2.65]],
  ]
  for (const l of halves) run(S, l, detail ? [[0, 5.45], [0.12, 5.5], [0.12, 5.75], [0.45, 6.0], [0.45, Z.up], [-0.38, Z.up + 0.03]] : [[0, 5.55], [0.42, 6.0], [0.42, Z.up], [-0.35, Z.up + 0.02]], { ends: false })
  const plinth = (a: XY, b: XY, gaps: XY[]) => { if (!detail) return; const F = face(a, b); for (const [p, q] of free(0, F.L, 0, 1, gaps.map(([c, w]: XY): Box => [c - w, c + w, 0, 2]))) { fbox(S, F, p, q, 0, 0.75, 0, 0.18, 'kb'); fbox(S, F, p, q, 0.75, Z.pl, 0, 0.13, 'kb') } }
  plinth([X0, -Y], [X1, -Y], [[-X0, 1.3]]); plinth([X1, Y], [X0, Y], [[X1, 1.3]])
  for (const h of [-1, 1]) { plinth([X1, h < 0 ? -Y : RE.y], [X1, h < 0 ? -RE.y : Y], [[h < 0 ? Y - 8.3 : 8.3 - RE.y, 1.0]]); plinth([X0, h < 0 ? Y : -RW.y], [X0, h < 0 ? RW.y : -Y], [[h < 0 ? Y - 8.3 : 8.3 - RW.y, 1.0]]); plinth([RE.x, h < 0 ? -RE.y : 2.65], [RE.x, h < 0 ? -2.65 : RE.y], []); plinth([RW.x, h < 0 ? RW.y : -2.65], [RW.x, h < 0 ? 2.65 : -RW.y], []) }
  const UR: XY[] = [[X0 + IN, -Y + IN], [X1 - IN, -Y + IN], [X1 - IN, -RE.y], [RE.x - IN, -RE.y], [RE.x - IN, RE.y], [X1 - IN, RE.y], [X1 - IN, Y - IN], [X0 + IN, Y - IN], [X0 + IN, RW.y], [RW.x + IN, RW.y], [RW.x + IN, -RW.y], [X0 + IN, -RW.y]]
  run(S, UR, detail ? [[0, Z.cor - 0.05], [0.4, Z.cor], [0.4, 18.1], [0.55, 18.3], [0.55, 18.38], [0.88, 18.48], [0.88, 18.75], [0.98, 18.85]] : [[0, Z.cor], [0.9, 18.5], [0.95, Z.eave]], { closed: true })
  run(D, UR, detail ? [[0.98, 18.85], [1.02, 18.85], [1.02, Z.eave], [-0.45, Z.eave + 0.02]] : [[0.95, Z.eave], [-0.45, Z.eave + 0.02]], { closed: true })
  mark('mouldings')

  // ================= roof =================
  {
    const q = (x: number, y: number, z: number): V3 => [x, y, z], up: V3 = [0, 0, 1], e = Z.eave - 0.1
    both((g: number) => {
      poly(R, [q(RF.x0, g * RF.y, e), q(RF.x1, g * RF.y, e), q(RF.kx1, g * RF.ky, RF.kz), q(RF.kx0, g * RF.ky, RF.kz)], up)
      poly(R, [q(RF.kx0 - 0.2, g * (RF.ky + 0.2), RF.lip), q(RF.kx1 + 0.2, g * (RF.ky + 0.2), RF.lip), q(RF.rx1, 0, RF.ridge), q(RF.rx0, 0, RF.ridge)], up)
    })
    for (const [x, k, r] of [[RF.x0, RF.kx0, RF.rx0], [RF.x1, RF.kx1, RF.rx1]]) {
      poly(R, [q(x, -RF.y, e), q(x, RF.y, e), q(k, RF.ky, RF.kz), q(k, -RF.ky, RF.kz)], up)
      const l = k + Math.sign(k) * 0.2; poly(R, [q(l, -RF.ky - 0.2, RF.lip), q(l, RF.ky + 0.2, RF.lip), q(r, 0, RF.ridge)], up)
    }
    const kr: XY[] = [[RF.kx0, -RF.ky], [RF.kx1, -RF.ky], [RF.kx1, RF.ky], [RF.kx0, RF.ky]]
    run(D, kr, detail ? [[-0.05, RF.kz - 0.05], [0.3, RF.kz + 0.12], [0.3, RF.kz + 0.3], [0.45, RF.kz + 0.4], [0.45, RF.lip - 0.08], [0.15, RF.lip + 0.02]] : [[-0.05, RF.kz - 0.05], [0.42, RF.kz + 0.25], [0.42, RF.lip], [0.15, RF.lip + 0.02]], { closed: true })
    if (detail) { // ridge and hip tiles
      const rib = (a: V3, b: V3) => limb(R, a, b, 0.16, 0.16, 4)
      rib(q(RF.rx0, 0, RF.ridge), q(RF.rx1, 0, RF.ridge))
      both((g: number) => { for (const [x, k, r] of [[RF.x0, RF.kx0, RF.rx0], [RF.x1, RF.kx1, RF.rx1]]) { rib(q(x, g * RF.y, e), q(k, g * RF.ky, RF.kz)); rib(q(k + Math.sign(k) * 0.2, g * (RF.ky + 0.2), RF.lip), q(r, 0, RF.ridge)) } })
    }
    /** An arched dormer: F is its front plane, z the sill of its body, h its height to the crown. */
    const dormer = (F: Face, c: number, w: number, z: number, h: number, len: number) => {
      const rise = w * 0.22, out: XY[] = [[c - w / 2, z - 0.6], [c + w / 2, z - 0.6], ...seg(c, w, z + h, rise, 0, detail ? 6 : 3)]
      if (!detail) { extrude(D, F, out, -len, 0, { back: false }); fpoly(S, F, [[c - w / 2, z - 0.6], [c + w / 2, z - 0.6], ...seg(c, w, z + h - 0.13, rise, 0, 3)], 0.07); fpoly(W, F, [[c - w * 0.29, z + 0.4], [c + w * 0.29, z + 0.4], ...seg(c, w * 0.58, z + h - 0.45, rise * 0.6, 0, 2)], 0.14); return }
      extrude(D, F, out, -len, 0, { back: false })
      const win = segm(c, w * 0.56, z + 0.4, z + h - 0.5, rise * 0.7, 0.25, W)
      const fr2: XY[] = [[c - w / 2 - 0.02, z - 0.6], [c + w / 2 + 0.02, z - 0.6], ...seg(c, w + 0.04, z + h, rise, 0)]
      wall(S, F, fr2, [win], 0.3); const r = fr2; for (let i = 1; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], ds = b[0] - a[0], dh = b[1] - a[1]; poly(S, [F.P(a[0], a[1], 0), F.P(b[0], b[1], 0), F.P(b[0], b[1], 0.3), F.P(a[0], a[1], 0.3)], [dh * F.t[0], dh * F.t[1], -ds]) }
      const top: XY[] = [[c + w / 2 + 0.2, z + h - rise - 0.18], ...seg(c, w + 0.1, z + h, rise, 0.08), [c - w / 2 - 0.2, z + h - rise - 0.18]]
      extrude(S, F, [...top, ...top.map(([s, t]: XY): XY => [s, t - 0.24]).reverse()], 0.2, 0.5, { back: false })
      const lid = top.map(([s, t]: XY): XY => [c + (s - c) * 0.96, t - 0.05]); extrude(D, F, [...lid, ...lid.map(([s, t]: XY): XY => [s, t - 0.12]).reverse()], -len, 0.22, { back: false })
      bars(F, c, w * 0.56, z + 0.4, z + h - 0.5, 2, 4, 0.05, rise * 0.7, D, 0.07)
    }
    both((g: number) => {
      const f = (y: number) => (g < 0 ? face([RF.x0, -y], [RF.x1, -y]) : face([RF.x1, y], [RF.x0, y])), s = (x: number) => (g < 0 ? x - RF.x0 : RF.x1 - x)
      const A = f(14.3), B = f(9.9)
      for (let i = 0; i < 6; i++) dormer(A, s(-15.2 + 7.4 * i), 2.3, 19.95, 3.2, 3.2)
      for (let i = 0; i < 5; i++) dormer(B, s(-11.5 + 7.4 * i), 1.9, 25.9, 2.55, 2.6)
    })
    { const A = face([32.4, -15], [32.4, 15]), B = face([28.65, -15], [28.65, 15]); for (const v of [7.5, 22.5]) dormer(A, v, 2.3, 19.95, 3.2, 3.0); dormer(B, 15, 1.9, 25.9, 2.55, 2.4) }
  }
  { // terrace round the tower
    const y1 = Y - IN + 0.3, x0 = X0 + IN - 0.35, z = 19.1
    both((g: number) => { cap(D, g < 0 ? [[x0 + 0.1, -y1 + 0.1], [-23.6, -y1 + 0.1], [-23.6, -6], [x0 + 0.1, -6]] : [[x0 + 0.1, 6], [-23.6, 6], [-23.6, y1 - 0.1], [x0 + 0.1, y1 - 0.1]], z)
      const l: XY[] = [[x0, g * 7.4], [x0, g * y1], [-23.2, g * y1]], ln = g < 0 ? l : [...l].reverse()
      if (!detail) K.balustrade(D, ln, Z.eave - 0.05, 1.55, { t: 0.4 })
      else { K.balustrade(D, ln, Z.eave - 0.05, 1.5, { t: 0.36, post: 3.4, postW: 1.0, pitch: 0.5 }) }
    })
    // the lead-covered stair head south of the tower
    const q: XY[] = [[-29.3, -10.6], [-25.7, -10.6], [-25.7, -6.2], [-29.3, -6.2]], hz = [20.2, 20.2, 22.4, 22.4]
    const v = q.map(([x, y]: XY, i: number): V3 => [x, y, hz[i]]); poly(D, v, [0, -0.4, 1])
    q.forEach((a: XY, i: number) => { const j = (i + 1) % 4, F = face(a, q[j]); if (i !== 2) poly(D, [[...a, 19], [...q[j], 19], v[j], v[i]] as V3[], F.N) })
  }
  mark('roof')

  // ================= the tower =================
  /** Closed ring about the axis from a first-quadrant line running from the +x to the +y side. */
  const quad = (q: XY[], c: XY = T): XY[] => { const r = [...q].reverse(), m = (l: XY[], a: number, b: number) => l.map(([u, v]: XY): XY => [c[0] + a * u, c[1] + b * v]); return [...m(q, 1, 1), ...m(r, -1, 1), ...m(q, -1, -1), ...m(r, 1, -1)] }
  const sqr = (h: number): XY[] => quad([[h, h]])
  /** Walls over a ring: faces square to the axes and centred on them go to `front`, the rest are plain with odd stones. */
  const stage = (ring: XY[], z0: number, z1: number, front: (F: Face, c: number, part: Part) => void, tone: (F: Face) => Part) => ring.forEach((a: XY, i: number) => {
    const F = face(a, ring[(i + 1) % ring.length]), q = F.P(F.L / 2, 0), part = tone(F)
    if (Math.min(Math.abs(q[0] - T[0]), Math.abs(q[1] - T[1])) < 0.02 && F.L > 2) { front(F, F.L / 2, part); return }
    rectW(part, F, 0, F.L, z0, z1); if (F.L > 0.8) oddW(part === S ? D : S, F, 0.1, F.L - 0.1, z0 + 0.3, z1 - 0.3, part === S ? 0 : F.o[0] > 0.3 ? 0.3 : 0)
  })
  /** The roof side and its corners were renewed in pale stone, the rest is black. */
  const tone = (F: Face): Part => (F.o[0] > 0.3 ? S : D)
  const dark = (): Part => D
  /** Smoothly shaded loft of a ring about the axis: [scale, z] steps. */
  const loft = (part: Part, ring: XY[], prof: XY[]) => {
    const n = ring.length, m = prof.length, rm = ring.reduce((s: number, p: XY) => s + Math.hypot(p[0] - T[0], p[1] - T[1]), 0) / n
    const en = ring.map((p: XY, i: number): XY => { const a = face(ring[(i + n - 1) % n], p).o, b = face(p, ring[(i + 1) % n]).o, x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l] })
    const sl = prof.map((_: XY, k: number): XY => { const a = prof[Math.max(0, k - 1)], b = prof[Math.min(m - 1, k + 1)], dr = (b[0] - a[0]) * rm, dz = b[1] - a[1], l = Math.hypot(dr, dz) || 1; return [dz / l, -dr / l] })
    const pt = (k: number, i: number): V3 => [T[0] + (ring[i % n][0] - T[0]) * prof[k][0], T[1] + (ring[i % n][1] - T[1]) * prof[k][0], prof[k][1]], nr = (k: number, i: number): V3 => [en[i % n][0] * sl[k][0], en[i % n][1] * sl[k][0], sl[k][1]]
    for (let k = 0; k < m - 1; k++) for (let i = 0; i < n; i++) { part.tri(pt(k, i), pt(k, i + 1), pt(k + 1, i + 1), undefined, undefined, undefined, [nr(k, i), nr(k, i + 1), nr(k + 1, i + 1)]); part.tri(pt(k, i), pt(k + 1, i + 1), pt(k + 1, i), undefined, undefined, undefined, [nr(k, i), nr(k + 1, i + 1), nr(k + 1, i)]) }
  }
  const at = (u: number, v: number, k: number): XY => { let p: XY = [u, v]; for (let i = 0; i < k; i++) p = [-p[1], p[0]]; return [T[0] + p[0], T[1] + p[1]] } // turned k quarters
  const ccol = (part: Part, p: XY, r: number, z0: number, z1: number, h: number) => { // free column with a leafy capital
    if (!detail) { K.lathe(part, p[0], p[1], [[r, z0], [r * 0.9, z1 - h], [r * 1.35, z1]], 5, { top: false }); return }
    lathe(part, p[0], p[1], [[r * 1.32, z0], [r * 1.32, z0 + 0.18], [r * 1.05, z0 + 0.36], [r, z0 + 0.6], [r * 0.87, z1 - h - 0.08], [r * 1.05, z1 - h], [r * 0.9, z1 - h + 0.1], [r * 1.12, z1 - h * 0.45], [r * 1.4, z1 - 0.16]], 8, { top: false })
    lathe(part, p[0], p[1], [[r * 2, z1 - 0.16], [r * 2, z1]], 4, { bottom: true, ph: Math.PI / 4 })
  }
  const vase = (part: Part, p: XY, z: number, h: number, r: number) => lathe(part, p[0], p[1], detail ? [[r * 0.55, z], [r * 0.4, z + h * 0.1], [r * 1.0, z + h * 0.3], [r * 1.15, z + h * 0.36], [r * 0.7, z + h * 0.42], [r * 0.42, z + h * 0.5], [r * 0.5, z + h * 0.6], [r * 0.2, z + h * 0.82], [r * 0.25, z + h * 0.88], [0, z + h]] : [[r * 0.5, z], [r, z + h * 0.36], [r * 0.4, z + h * 0.55], [0, z + h]], detail ? 8 : 4, { bottom: true })
  const block = (part: Part, p: XY, w: number, z0: number, z1: number, rot = 0, top = true, bottom = false) => K.lathe(part, p[0], p[1], [[w * Math.SQRT1_2, z0], [w * Math.SQRT1_2, z1]], 4, { ph: Math.PI / 4 + rot, top, bottom })

  // ---- the shaft: black to the west, pale towards the roof, the boundary toothed
  for (const [h, z0, z1] of [[6.15, 18.9, 21.5], [5.95, 21.5, 26.0]]) sqr(h).forEach((a: XY, i: number, r: XY[]) => {
    const F = face(a, r[(i + 1) % 4]), ex = Math.abs(F.o[0]) > 0.5
    if (ex) { rectW(F.o[0] > 0 ? S : D, F, 0, F.L, z0, z1); if (F.o[0] < 0) { ashlarD(F, z0, z1) } return }
    const n = detail ? Math.round((z1 - z0) / 0.72) : 1, c = (z1 - z0) / n, pale = F.o[1] < 0 ? 1 : -1 // S wall runs west to east
    for (let k = 0; k < n; k++) {
      const t = F.L * 0.42 + (detail ? ((k * 7) % 5) * 0.32 - 0.6 + (z0 > 20 ? 0.5 : 0) : 0), b = pale > 0 ? t : F.L - t, [p, q] = pale > 0 ? [D, S] : [S, D]
      const y0 = z0 + k * c, y1 = y0 + c
      fpoly(p, F, [[0, y0], [b, y0], [b, y1], [0, y1]]); fpoly(q, F, [[b, y0], [F.L, y0], [F.L, y1], [b, y1]])
    }
  })
  /** Joints of the black shaft's coursed blocks, as shallow raised blocks. */
  function ashlarD(F: Face, z0: number, z1: number) {
    if (!detail) return
    const n = Math.round((z1 - z0) / 0.72), c = (z1 - z0) / n
    for (let k = 0; k < n; k++) for (let i = 0; i < 7; i++) { const w = F.L / 7, a = i * w + (k % 2 ? w / 2 : 0), b = Math.min(F.L, a + w); if (Math.abs((a + b) / 2 - F.L / 2) < 3.4 && z0 > 20) continue; fbox(D, F, a + 0.03, b - 0.03, z0 + k * c + 0.03, z0 + (k + 1) * c - 0.03, 0, 0.06, 'k') }
  }
  cap(D, sqr(6.15), 21.5)
  run(D, sqr(5.95), detail ? [[0, 25.75], [0.12, 25.8], [0.45, 26.15], [0.45, 26.4], [-1.5, 26.55]] : [[0, 25.8], [0.42, 26.15], [0.42, 26.4], [-1.5, 26.55]], { closed: true })
  { // the Three Magi
    const F = face([T[0] - 5.95, 5.95], [T[0] - 5.95, -5.95]), m = 5.95
    for (const v of [-2.55, 0, 2.55]) {
      if (detail) { fbox(D, F, m + v - 0.8, m + v + 0.8, 21.5, 25.8, 0, 0.12, 'kb'); for (const [w, z0, z1, d] of [[0.55, 21.6, 22.0, 0.55], [0.72, 22.0, 22.3, 0.85], [0.85, 22.3, 22.55, 1.05]]) fbox(D, F, m + v - w, m + v + w, z0, z1, 0, d, 'k'); extrude(D, F, [...seg(m + v, 1.9, 26.75, 0.3, 0), [m + v - 0.95, 26.15], [m + v + 0.95, 26.15]], 0, 0.75, { back: false }) }
      else K.fbox(D, F, m + v - 0.8, m + v + 0.8, 21.9, 22.55, 0, 1.0, 'k')
      const p = F.P(m + v, 0, detail ? 0.6 : 0.5); statue(D, p[0], p[1], 22.5, 3.1, Math.PI, { side: v < 0 ? 1 : -1 })
    }
  }
  mark('shaft')

  // ---- first stage
  const R1 = quad([[5.2, 3.75], [4.35, 4.35], [3.75, 5.2]])
  const E1 = quad([[5.5, 1.35], [6.05, 1.35], [6.05, 2.75], [5.5, 2.85], [5.5, 3.9], [4.8, 4.8], [3.9, 5.5], [2.85, 5.5], [2.75, 6.05], [1.35, 6.05], [1.35, 5.5]])
  stage(R1, 26.4, 37.0, (F: Face, c: number, part: Part) => {
    const w = 2.5, sp = 34.2, m = detail ? 8 : 4
    rectW(part, F, 0, F.L, 26.4, 37.0, detail ? [{ shape: archShape(c, w, 28.4, sp, m), depth: 0.65, back: D }] : [])
    const fan: XY[] = Array.from({ length: m + 1 }, (_: unknown, i: number): XY => [c + (w / 2 - 0.05) * Math.cos((Math.PI * i) / m), sp + (w / 2 - 0.05) * Math.sin((Math.PI * i) / m)])
    if (!detail) { fpoly(part === S ? D : S, F, archShape(c, w + 0.5, 28.4, sp, m), 0.07); fpoly(part === S ? S : D, F, archShape(c, w, 28.4, sp, m), 0.14); if (part === S) fpoly(D, F, archShape(c, w - 0.1, 28.4, sp, m), 0.21); fpoly(W, F, fan, part === S ? 0.28 : 0.21) }
    else {
      fpoly(W, F, fan, -0.58); for (let i = 1; i < 6; i++) { const a = (Math.PI * i) / 6, q = (r: number, k: number): XY => [c + r * Math.cos(a) - k * 0.04 * Math.sin(a), sp + r * Math.sin(a) + k * 0.04 * Math.cos(a)]; fpoly(D, F, [q(0.1, -1), q(1.18, -1), q(1.18, 1), q(0.1, 1)], -0.51) }
      for (let i = 0; i < 13; i++) { const z = 28.5 + i * 0.43; poly(D, [F.P(c - w / 2, z, -0.35), F.P(c + w / 2, z, -0.35), F.P(c + w / 2, z + 0.34, -0.6), F.P(c - w / 2, z + 0.34, -0.6)], [F.N[0], F.N[1], 0.6]) }
      fbox(D, F, c - 0.09, c + 0.09, 28.4, sp, -0.65, -0.28, 'kb'); fbox(D, F, c - w / 2, c + w / 2, sp - 0.12, sp + 0.08, -0.65, -0.28, 'klr')
      archBand(part, F, c, w, sp, 0.42, 0.22, { n: 8 }); for (const g of [-1, 1]) { fbox(part, F, c + g * (w / 2 + 0.17) - 0.17, c + g * (w / 2 + 0.17) + 0.17, 28.4, sp, 0, 0.16, 'kb'); fbox(part, F, c + g * (w / 2 + 0.2) - 0.25, c + g * (w / 2 + 0.2) + 0.25, sp - 0.05, sp + 0.2, 0, 0.3, 'k') }
      fbox(part, F, c - 0.24, c + 0.24, sp + w / 2 - 0.1, 36.8, 0, 0.42, 'k'); for (const g of [-1, 1]) lump(part, ...F.P(c + g * 0.95, 35.95, 0.12), 0.14, 0.6, 0.22, Math.atan2(F.o[1], F.o[0]))
    }
    for (const g of [-1, 1]) { // pilasters behind the columns
      const p = c + g * 3.3; fbox(part, F, p - 0.5, p + 0.5, 26.4, 28.4, 0, 0.45, 'kb')
      K.fbox(part, F, p - 0.42, p + 0.42, 28.4, 35.75, 0, 0.18, 'kbt'); if (detail) { fbox(part, F, p - 0.5, p + 0.5, 35.75, 36.35, 0, 0.27, 'k'); fbox(part, F, p - 0.58, p + 0.58, 36.35, 36.85, 0, 0.38, 'k') }
    }
    if (F.o[0] < 0.5) oddW(S, F, 0.15, F.L - 0.15, 28.8, 36.3, F.o[0] < -0.5 ? 0 : 0.12, [[c - 2.75, c + 2.75, 20, 40], [c - 3.8, c - 2.8, 20, 40], [c + 2.8, c + 3.8, 20, 40]])
  }, tone)
  for (let k = 0; k < 4; k++) {
    const part = k === 0 ? S : D
    for (const g of [-1, 1]) { ccol(part, at(5.6, g * 2.05, k), 0.44, 28.4, 36.9, 1.15); const p = at(5.6, g * 2.05, k); block(part, p, 1.2, 26.35, 28.4) }
    { const a = at(5.45, -1.5, k), b = at(5.45, 1.5, k); K.balustrade(part, [a, b], 26.5, 1.75, { t: 0.4, postW: 0, pitch: 0.45, post: 3 }) }
    // Evangelists on their corner pedestals
    const ep = k === 0 || k === 3 ? S : D, d = Math.PI / 4 + (k * Math.PI) / 2, p = at(4.9, 4.9, k)
    block(ep, at(4.8, 4.8, k), 2.3, 26.35, 28.48, Math.PI / 4); block(ep, p, 1.25, 28.45, 29.85, Math.PI / 4, false); block(ep, p, 1.55, 29.85, 30.1, Math.PI / 4, true, !detail); if (detail) cap(ep, [0, 1, 2, 3].map((i: number): XY => { const a = d + Math.PI / 4 + (i * Math.PI) / 2; return [p[0] + 1.09 * Math.cos(a), p[1] + 1.09 * Math.sin(a)] }), 29.85, false)
    statue(D, p[0], p[1], 30.05, 3.5, d, { side: k % 2 ? 1 : -1 })
  }
  const entab = (z0: number, z1: number, out: number, inn: number): XY[] => { const h = z1 - z0; return detail ? [[-inn, z0], [0, z0], [0, z0 + h * 0.22], [0.12, z0 + h * 0.27], [0.12, z0 + h * 0.33], [0, z0 + h * 0.36], [0, z0 + h * 0.62], [out * 0.4, z0 + h * 0.7], [out * 0.4, z0 + h * 0.76], [out * 0.92, z0 + h * 0.8], [out, z0 + h * 0.96], [out, z1]] : [[-inn, z0], [0, z0], [0, z0 + h * 0.6], [out, z0 + h * 0.85], [out, z1]] }
  run(D, E1, entab(36.8, 39.0, 0.9, 1.3), { closed: true })
  if (detail) E1.forEach((a: XY, i: number) => { const F = face(a, E1[(i + 1) % E1.length]); if (F.L > 1.0) { if (F.o[0] > 0.3) fpoly(S, F, [[0, 37.62], [F.L, 37.62], [F.L, 38.14], [0, 38.14]], 0.065); const n = Math.round(F.L / 0.55); for (let j = 0; j < n; j++) { const s = ((j + 0.5) * F.L) / n; fbox(D, F, s - 0.1, s + 0.1, 38.2, 38.45, 0.1, 0.5, 'kt') } } })
  run(D, E1, [[0.9, 39.0], [-1.3, 39.35]], { closed: true })
  mark('stage one')

  // ---- clock stage
  const R2 = quad([[5.3, 3.75], [4.4, 4.4], [3.75, 5.3]])
  const RC = quad([[5.3, 2.35], [5.55, 2.4], [5.55, 3.85], [4.6, 4.6], [3.85, 5.55], [2.4, 5.55], [2.35, 5.3]])
  stage(R2, 39.0, 44.4, (F: Face, c: number, part: Part) => {
    rectW(part, F, 0, F.L, 39.0, 44.4)
    const zc = 41.55, r = 1.62, n = detail ? 20 : 8, ring = (r0: number, r1: number, d0: number, d1: number, p: Part, m: number) => { for (let i = 0; i < m; i++) { const q = (R0: number, k: number): XY => { const a = (2 * Math.PI * k) / m; return [c + R0 * Math.cos(a), zc + R0 * Math.sin(a)] }; if (d1 - d0 > 0.05) extrude(p, F, [q(r0, i), q(r1, i), q(r1, i + 1), q(r0, i + 1)], d0, d1, { back: false }); else fpoly(p, F, [q(r0, i), q(r1, i), q(r1, i + 1), q(r0, i + 1)], d1) } }
    fpoly(P, F, discShape(c, zc, r, n), detail ? 0.2 : 0.14)
    if (detail) {
      ring(r - 0.02, r + 0.36, 0, 0.42, part, 16); ring(0.98, 1.03, 0.27, 0.27, D, 20)
      for (let i = 0; i < 12; i++) { const a = (Math.PI * i) / 6, u: XY = [Math.sin(a), Math.cos(a)]; for (const o of i % 3 ? [-0.05, 0.05] : [-0.09, 0, 0.09]) { const q = (R0: number, e: number): XY => [c + u[0] * R0 + u[1] * (o + e), zc + u[1] * R0 - u[0] * (o + e)]; fpoly(D, F, [q(1.12, -0.028), q(1.5, -0.028), q(1.5, 0.028), q(1.12, 0.028)], 0.27) } }
    } else ring(r, r + 0.35, 0, 0.09, part === S ? D : S, 8)
    for (const [a, l, w] of [[1.35, 1.0, 0.1], [2.8, 1.35, 0.075]]) { const u: XY = [Math.sin(a), Math.cos(a)], t: XY = [u[1] * w, -u[0] * w]; if (detail) fpoly(D, F, [[c - u[0] * 0.3 - t[0], zc - u[1] * 0.3 - t[1]], [c - u[0] * 0.3 + t[0], zc - u[1] * 0.3 + t[1]], [c + u[0] * l + t[0] * 0.4, zc + u[1] * l + t[1] * 0.4], [c + u[0] * l - t[0] * 0.4, zc + u[1] * l - t[1] * 0.4]], 0.33); else fpoly(D, F, [[c - t[0] * 1.6, zc - t[1] * 1.6], [c + t[0] * 1.6, zc + t[1] * 1.6], [c + u[0] * l, zc + u[1] * l]], 0.2) }
    // arched cornice over the dial
    const N = detail ? 8 : 4, arc = (R0: number): XY[] => Array.from({ length: N + 1 }, (_: unknown, i: number): XY => { const a = Math.PI * (0.13 + (0.74 * i) / N); return [c + R0 * Math.cos(a), zc + 0.15 + R0 * Math.sin(a)] })
    extrude(D, F, [...arc(2.55), ...arc(2.05).reverse()], 0, detail ? 0.8 : 0.7, { back: false }); if (detail) extrude(D, F, [...arc(2.78), ...arc(2.55).reverse()], -0.4, 1.0)
    for (const g of [-1, 1]) {
      const p = c + g * 3.1; K.fbox(part, F, p - 0.62, p + 0.62, 39.0, 43.7, 0, 0.25, 'kbt')
      if (detail) { fbox(D, F, p - 0.2, p + 0.2, 40.3, 42.6, 0.25, 0.4, 'k'); fpoly(part, F, rectShape(p, 0.22, 40.4, 42.5), 0.46); fbox(part, F, p - 0.75, p + 0.75, 39.3, 39.9, 0, 0.42, 'kb') }
    }
    oddW(part === S ? D : S, F, 0.1, F.L - 0.1, 39.5, 43.4, part === S ? 0.05 : 0, [[c - 3.8, c + 3.8, 0, 99]])
  }, tone)
  { // cornice between the arches
    const n = RC.length / 4
    for (let k = 0; k < 4; k++) { const l = RC.slice(k * n, k * n + n); run(D, l, detail ? [[-0.4, 43.55], [0.0, 43.6], [0.1, 43.8], [0.55, 43.95], [0.6, 44.25], [0.6, 44.3], [-1.2, 44.5]] : [[-0.3, 43.6], [0.58, 44.0], [0.58, 44.3], [-1.2, 44.5]]) }
  }
  run(D, R2, [[0, 44.38], [-1.2, 44.42]], { closed: true }) // closes the top between the corner cornices
  // attic with corner pedestals and urns
  const R3a = quad([[4.95, 3.6], [4.2, 4.2], [3.6, 4.95]])
  stage(R3a, 44.2, 45.9, (F: Face, c: number, part: Part) => { rectW(part, F, 0, F.L, 44.2, 45.9); if (detail) for (const g of [-1, 1]) { fbox(D, F, c + g * 2.9 - 0.45, c + g * 2.9 + 0.45, 44.4, 45.6, 0, 0.5, 'kb'); lump(D, ...F.P(c + g * 2.9, 45.95, 0.2), 0.3, 0.3, 0.32) } }, dark)
  run(D, R3a, detail ? [[0, 45.35], [0.12, 45.4], [0.4, 45.6], [0.4, 45.8], [-1.6, 45.95]] : [[0, 45.4], [0.36, 45.6], [0.36, 45.8], [-1.6, 45.95]], { closed: true })
  for (let k = 0; k < 4; k++) {
    const p = at(4.55, 4.55, k), pt = k === 0 ? S : D
    block(D, p, 1.5, 44.3, 47.7, Math.PI / 4, false); block(D, p, 1.85, 47.7, 48.05, Math.PI / 4, true, !detail); if (detail) { K.lathe(D, p[0], p[1], [[1.06, 47.7], [1.31, 47.7]], 4, { ph: Math.PI / 2, top: false }); for (const e of [-1, 1]) { const q = at(4.35 - e * 0.95, 4.35 + e * 0.95, k); lump(D, q[0], q[1], 46.5, 0.45, 0.45, 0.75); } }
    vase(pt, p, 48.0, 3.7, 0.95)
  }
  mark('clock stage')

  // ---- belfry, open on four sides
  const R3 = quad([[3.9, 2.65], [2.65, 3.9]]), ow = 2.3, si = 49.9, bs = 55.85, zc = 57.6, ih = 3.05
  run(D, quad([[4.55, 1.3], [4.75, 1.3], [4.75, 2.6], [4.3, 2.9], [4.6, 3.55], [3.55, 4.6], [2.9, 4.3], [2.6, 4.75], [1.3, 4.75], [1.3, 4.55]]), detail ? [[0, 45.85], [0, 49.7], [0.1, 49.75], [0.1, 50.0], [0, 50.05], [-1.35, 50.05]] : [[0, 45.85], [0, 50.05], [-1.35, 50.05]], { closed: true })
  stage(R3, 49.9, 58.4, (F: Face, c: number) => {
    const op: Open = { shape: archShape(c, ow, si + 0.15, bs, detail ? 8 : 4), depth: 3.9 - ih, back: null, cut: true, reveal: D }
    wall(D, F, [[0, 49.9], [F.L, 49.9], [F.L, 58.4], [0, 58.4]], [op]); fpoly(D, F, [[c - ih, si], [c + ih, si], [c + ih, zc], [c - ih, zc]], -(3.9 - ih), -1, [op.shape])
    if (detail) { archBand(D, F, c, ow + 0.07, bs, 0.32, 0.2, { n: 8 }); fbox(D, F, c - 0.2, c + 0.2, bs + ow / 2 + 0.03, 58.2, 0, 0.4, 'k'); for (const g of [-1, 1]) fbox(D, F, c + g * (ow / 2 + 0.16) - 0.2, c + g * (ow / 2 + 0.16) + 0.2, bs - 0.3, bs, 0, 0.24, 'k')
      for (const z of [50.75, 51.1]) fbox(D, F, c - ow / 2, c + ow / 2, z, z + 0.07, -0.4, -0.33, 'lr')
      const q: XY[] = [-1.05, 1.05].map((s: number): XY => { const p = F.P(c + s, 0, 0.72); return [p[0], p[1]] }); const z0 = 48.35; { const G2 = face(q[0], q[1]); for (let i = 0; i < 5; i++) { const s = (G2.L * (i + 0.5)) / 5; fbox(D, G2, s - 0.1, s + 0.1, z0, z0 + 1.2, 0, 0.1, 'k') } } }
  }, dark)
  { const r: XY[] = sqr(ih); cap(D, r, si + 0.02); cap(D, r, zc, false) }
  if (detail) { lathe(D, T[0], T[1], [[0.18, si], [0.18, 53.2], [0.35, 53.4], [0.12, 55.2]], 6); lathe(D, T[0], T[1], [[0.95, 53.4], [0.8, 53.7], [0.5, 54.6], [0.25, 54.9]], 10, { bottom: true }) }
  for (let k = 0; k < 4; k++) for (const [u, v] of [[4.3, -1.95], [4.3, 1.95], [3.8, 3.8]]) { const p = at(u, v, k); ccol(D, p, 0.4, 50.0, 58.35, 1.1) }
  const E3 = quad([[4.35, 1.35], [4.7, 1.35], [4.7, 2.5], [4.2, 2.8], [4.5, 3.5], [3.5, 4.5], [2.8, 4.2], [2.5, 4.7], [1.35, 4.7], [1.35, 4.35]])
  run(D, E3, entab(58.3, 59.9, 0.65, 1.4), { closed: true })
  if (detail) E3.forEach((a: XY, i: number) => { const F = face(a, E3[(i + 1) % E3.length]); if (F.L > 0.9) { const n = Math.round(F.L / 0.5); for (let j = 0; j < n; j++) { const s = ((j + 0.5) * F.L) / n; fbox(D, F, s - 0.09, s + 0.09, 59.3, 59.5, 0.1, 0.42, 'kt') } } })
  run(D, E3, [[0.65, 59.9], [-0.9, 60.2]], { closed: true })
  for (let k = 0; k < 4; k++) { // pediments
    const a = at(4.7, -3, k), b = at(4.7, 3, k), F = face(a, b), m = 3, zb = 59.88, za = 61.05
    fpoly(D, F, [[0.4, zb], [5.6, zb], [m, za]], 0.02)
    for (const h of [-1, 1]) extrude(D, F, [[m + h * 3.15, zb], [m, za], [m, za + 0.32], [m + h * 3.15, zb + 0.32]], -1.0, 0.65)
    if (detail) for (const h of [-1, 1]) for (let i = 1; i < 6; i++) { const s = m + h * i * 0.45, z = za - (Math.abs(s - m) * (za - zb)) / 3.15; fbox(D, F, s - 0.09, s + 0.09, z - 0.2, z + 0.02, 0.02, 0.5, 'k') }
  }
  const R5 = quad([[4.0, 3.15], [3.15, 4.0]])
  R5.forEach((a: XY, i: number) => { const F = face(a, R5[(i + 1) % 8]); rectW(D, F, 0, F.L, 59.9, 61.4) })
  run(D, R5, detail ? [[0, 61.0], [0.28, 61.15], [0.28, 61.4], [-1.2, 61.55]] : [[0, 61.05], [0.26, 61.4], [-1.2, 61.55]], { closed: true })
  for (let k = 0; k < 4; k++) { const p = at(3.75, 3.75, k); block(D, p, 0.95, 60.0, 62.1, Math.PI / 4, false); block(D, p, 1.2, 62.1, 62.3, Math.PI / 4, true, !detail); if (detail) K.lathe(D, p[0], p[1], [[0.67, 62.1], [0.85, 62.1]], 4, { ph: Math.PI / 2, top: false }); vase(D, p, 62.25, 2.5, 0.62) }
  mark('belfry')

  // ---- dome, lantern, spire
  const DR = quad(detail ? [[3.65, 0.8], [3.6, 1.75], [3.3, 2.65], [2.65, 3.3], [1.75, 3.6], [0.8, 3.65]] : [[3.6, 1.6], [3.05, 3.05], [1.6, 3.6]])
  loft(D, DR, detail ? [[1.0, 61.4], [0.995, 62.3], [0.96, 63.3], [0.88, 64.3], [0.77, 65.1], [0.64, 65.8], [0.52, 66.3]] : [[1.0, 61.4], [0.97, 63.1], [0.82, 64.9], [0.52, 66.3]])
  if (detail) for (let k = 0; k < 4; k++) { const pr: XY[] = [[1.0, 61.5], [0.995, 62.3], [0.96, 63.3], [0.88, 64.3], [0.77, 65.1], [0.64, 65.8], [0.52, 66.3]], d = Math.PI / 4 + (k * Math.PI) / 2, c = Math.cos(d), s = Math.sin(d)
    const f = (j: number, e: number, u: number): V3 => { const r = 4.21 * pr[j][0] + u; return [T[0] + r * c - e * s, T[1] + r * s + e * c, pr[j][1] + u * 0.5] }
    for (let j = 0; j < pr.length - 1; j++) { poly(D, [f(j, -0.4, 0.14), f(j, 0.4, 0.14), f(j + 1, 0.4, 0.14), f(j + 1, -0.4, 0.14)], [c, s, 0.7]); for (const e of [-0.4, 0.4]) poly(D, [f(j, e, 0.14), f(j + 1, e, 0.14), f(j + 1, e, -0.2), f(j, e, -0.2)], [-s * e, c * e, 0]) } }
  const LR = quad([[1.72, 1.05], [1.05, 1.72]])
  LR.forEach((a: XY, i: number) => { const F = face(a, LR[(i + 1) % 8]), m = F.L / 2, z = 67.8
    if (i % 2 === 0) { rectW(D, F, 0, F.L, 66.0, 69.3); if (detail) { fbox(D, F, m - 0.32, m + 0.32, 66.3, 68.6, 0, 0.3, 'kb'); lump(D, ...F.P(m, 68.75, 0.3), 0.3, 0.4, 0.4, Math.atan2(F.o[1], F.o[0])) } }
    else { wall(D, F, [[0, 66.0], [F.L, 66.0], [F.L, 69.3], [0, 69.3]], [{ shape: discShape(m, z, 0.45, 10), depth: 0.35, back: W }]); if (detail) for (let j = 0; j < 10; j++) { const q = (r: number, n: number): XY => [m + r * Math.cos((2 * Math.PI * (n + 0.5)) / 10), z + r * Math.sin((2 * Math.PI * (n + 0.5)) / 10)]; extrude(D, F, [q(0.45, j), q(0.68, j), q(0.68, j + 1), q(0.45, j + 1)], 0, 0.16, { back: false }) } }
  })
  run(D, LR, detail ? [[0.35, 66.1], [0.35, 66.3], [0.1, 66.45], [0, 66.45]] : [[0.3, 66.1], [0, 66.5]], { closed: true })
  run(D, LR, detail ? [[0, 69.0], [0.15, 69.1], [0.6, 69.35], [0.6, 69.65], [-1.0, 69.85]] : [[0, 69.0], [0.55, 69.35], [0.55, 69.65], [-1.0, 69.85]], { closed: true })
  for (let k = 0; k < 4; k++) { const p = at(1.62, 1.62, k); lathe(detail && k === 0 ? S : D, p[0], p[1], detail ? [[0.24, 69.6], [0.16, 70.0], [0.36, 70.4], [0.36, 70.75], [0.12, 71.15], [0.14, 71.35], [0, 72.0]] : [[0.24, 69.6], [0.34, 70.6], [0, 72.0]], detail ? 6 : 4) }
  { const o = (a: number, c: number): XY[] => quad([[a, c], [c, a]]), b0 = o(1.42, 0.72), b1 = o(0.6, 0.32), z0 = 69.7, z1 = 80.8
    b0.forEach((a: XY, i: number) => { const j = (i + 1) % 8, F = face(a, b0[j]), v: V3[] = [[...a, z0], [...b0[j], z0], [...b1[j], z1], [...b1[i], z1]]; poly(D, v, [F.N[0], F.N[1], 0.08])
      if (detail && i % 2) { const g = (u: number, w: number): V3 => { const l = (p: V3, q: V3, t: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t], x = l(l(v[0], v[1], u), l(v[3], v[2], u), w); return [x[0] + F.N[0] * 0.07, x[1] + F.N[1] * 0.07, x[2]] }
        for (const [u0, u1] of [[0.0, 0.2], [0.8, 1.0]]) { poly(D, [g(u0, 0.02), g(u1, 0.02), g(u1, 0.98), g(u0, 0.98)], F.N); for (const [e, h] of [[u0, -1], [u1, 1]]) { const q0 = g(e, 0.02), q1 = g(e, 0.98); poly(D, [q0, q1, [q1[0] - F.N[0] * 0.07, q1[1] - F.N[1] * 0.07, q1[2]], [q0[0] - F.N[0] * 0.07, q0[1] - F.N[1] * 0.07, q0[2]]], [F.t[0] * h, F.t[1] * h, 0]) } }
        for (let n = 0; n < 7; n++) if (rnd() < 0.55) { const w = 0.08 + n * 0.125; poly(F.o[0] > -0.5 ? S : D, [g(0.3, w), g(0.62, w), g(0.62, w + 0.06), g(0.3, w + 0.06)], F.N) } } })
    lathe(D, T[0], T[1], detail ? [[0.62, 80.55], [0.7, 80.75], [0.98, 80.95], [0.98, 81.15], [0.62, 81.35], [0.5, 81.75], [0.3, 82.0], [0.3, 82.75]] : [[0.62, 80.6], [0.98, 81.0], [0.5, 81.7], [0.3, 82.75]], detail ? 10 : 6, { bottom: true })
    lathe(G, T[0], T[1], Array.from({ length: (detail ? 8 : 4) + 1 }, (_: unknown, i: number, ar?: unknown): XY => { void ar; const n = detail ? 8 : 4, a = -Math.PI / 2 + (Math.PI * i) / n; return [i % n ? 0.88 * Math.cos(a) : 0, 83.6 + 0.92 * Math.sin(a)] }), detail ? 14 : 7)
    K.box(D, T[0] - 0.09, T[0] + 0.09, -0.09, 0.09, 84.4, 87.5, 'b'); K.box(D, T[0] - 0.08, T[0] + 0.08, -0.72, 0.72, 86.35, 86.55)
    if (detail) { for (const [y, z] of [[-0.75, 86.45], [0.75, 86.45], [0, 87.3]]) lump(G, T[0], y, z, 0.2, 0.2, 0.2); lump(G, T[0], 0, 86.45, 0.22, 0.26, 0.26) }
  }
  mark('dome and spire')
  return { S, P, D, R, W, G }
}

if (import.meta.main) for (const detail of [false, true]) {
  const m = buildDreikoenigskirche(detail, true)
  writeModel(`models/dresden-dreikoenigskirche${detail ? '.detail' : ''}.glb`, 'dresden-dreikoenigskirche', [
    { part: m.S, material: finish('sandstone', 0xd8c4a0) },
    { part: m.P, material: finish('plaster', 0xeeeae0) },
    { part: m.D, material: finish('sandstone-black', 0x6f665a) },
    { part: m.R, material: finish('roof-tile', 0xb0705a) },
    { part: m.W, material: PALETTE.window },
    { part: m.G, material: finish('gold', 0xd9ae4a) },
  ])
}
