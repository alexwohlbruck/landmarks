/**
 * Schloss Pillnitz, Dresden: the three palaces round the pleasure garden above
 * the Elbe. Pöppelmann's Wasserpalais (1720-21) on the river and Bergpalais
 * (1723-24) opposite it, with swept roofs, lantern chimneys and coves painted
 * with Chinese figures, each with two later wings; and the classicist Neues
 * Palais (1818-26) with its court, clock turret and chapel belfry, joined to
 * the old palaces' wings by two quarter-circle galleries.
 *
 * Frame: x, y plan and z up, in metres; +x is away from the garden through the
 * Neues Palais, -y the Elbe (`BEARING` turns it). Each palace is drawn in its
 * own frame: they stand 1 to 3 degrees apart. z = 0 is 108.15 m above sea
 * level, the river's edge below the water stairs; the plaza above them lies at
 * 4.35, the Neues Palais court at 5.25, the garden at 7.65. Walls run down to 0.
 *
 * Measured: outlines from OpenStreetMap (way 67147333 and its parts); eaves,
 * ridges, roof profiles, chimneys, the belfry, the water stairs and their walls
 * from Saxony's DOM1, DGM1, LoD2 and DOP20 (GeoSN, DL-DE-BY-2.0,
 * https://www.geodaten.sachsen.de/).
 * Estimated from photos (Wikimedia Commons, credited in the catalog): storey
 * heights, bays, window sizes, columns, mouldings, balconies, colours, and the
 * number and width of the steps.
 * Invented: the shapes of the painted figures (flat red or slate marks here), the
 * drawing of the sphinxes, minor windows on wall ends no photo shows.
 * Simplified: the grey-pink sandstone of the Neues Palais and the wings shares
 * the plaster colour (six materials); the black caps of the river walls share the
 * slate colour; the Bergpalais roof, streaked dark copper in reality, is slate
 * grey; columns are half round; ornament of the capitals and dormers is left out.
 * Night: only the windows glow. One evening photo shows the garden front of the
 * Neues Palais floodlit; it may be of an event, so that light is left out.
 *
 *   bun generators/dresden-schloss-pillnitz.ts
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, face, makeKit, offsetLine, poly, rect, rectShape, ringArea, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

const BEARING = 42.5
// Heights: z = metres a.s.l. less 108.15, the river's edge below the water stairs
const GARDEN = 7.65, FLOOR = 8.45, COURT = 5.25, PLAZA = 4.35
const EAVE = 16.7 // both old palaces: lip of the painted cove
const WEAVE = 16.3 // their wings

type Box = [number, number, number, number, number] // x0, x1, y0, y1, z

function build(detail: boolean) {
  const O = new Part(), P = new Part(), T = new Part(), S = new Part(), C = new Part(), W = new Part()
  const ALL = [O, P, T, S, C, W]
  const K = { ...softKit(detail, { D: P, R: S, W }), reveal: makeKit(detail).reveal }
  const { fpoly, cap, prism, fbox, lathe, column, lump, strip } = K
  const no = undefined
  const hyp = (...v: number[]) => Math.hypot(...v) || 1

  /** Draw in a palace's own frame: canonical (x, y) -> origin + (sx x, sy y), turned from bearing `deg` to the model's. */
  function at(ox: number, oy: number, sx: number, sy: number, deg: number, fn: () => void) {
    const from = ALL.map((p) => p.pos.length), a = ((deg - BEARING) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
    fn()
    ALL.forEach((p, k) => {
      for (let i = from[k]; i < p.pos.length; i += 3) {
        const x = ox + sx * p.pos[i], y = oy - sy * p.pos[i + 2], u = sx * p.nrm[i], v = -sy * p.nrm[i + 2]
        p.pos[i] = x * c + y * s; p.pos[i + 2] = x * s - y * c
        p.nrm[i] = u * c + v * s; p.nrm[i + 2] = u * s - v * c
      }
      if (sx * sy < 0) for (let i = from[k]; i < p.pos.length; i += 9) for (const A of [p.pos, p.nrm]) for (let j = 0; j < 3; j++) { const t = A[i + 3 + j]; A[i + 3 + j] = A[i + 6 + j]; A[i + 6 + j] = t }
    })
  }
  const tally = (name: string, fn: () => void) => {
    const n0 = ALL.reduce((s, p) => s + p.triangles, 0); fn()
    console.log(`  ${name}: ${ALL.reduce((s, p) => s + p.triangles, 0) - n0} triangles`)
  }

  // ----- roofs ---------------------------------------------------------------
  /** Swept roof: boxes from the eaves up, shading shared up each slope. `sides` picks from s e n w. */
  function rings(part: Part, B: Box[], top: Part | null = part, sides = 'senw') {
    const cor = (b: Box): V3[] => [[b[0], b[2], b[4]], [b[1], b[2], b[4]], [b[1], b[3], b[4]], [b[0], b[3], b[4]]]
    const out: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]], ins = (b: Box, i: number) => [-b[2], b[1], b[3], -b[0]][i]
    for (let i = 0; i < 4; i++) {
      if (!sides.includes('senw'[i])) continue
      const seg = B.slice(1).map((b, k): XY => { const dr = ins(B[k], i) - ins(b, i), dz = b[4] - B[k][4], l = hyp(dr, dz); return [dz / l, dr / l] })
      const nn = B.map((_, k): V3 => { const a = seg[Math.max(0, k - 1)], b = seg[Math.min(seg.length - 1, k)], x = a[0] + b[0], z = a[1] + b[1], l = hyp(x, z); return [(out[i][0] * x) / l, (out[i][1] * x) / l, z / l] })
      strip(part, B.map((b) => cor(b)[i]), B.map((b) => cor(b)[(i + 1) % 4]), nn, nn)
    }
    const b = B[B.length - 1]
    if (top && b[1] - b[0] > 0.05 && b[3] - b[2] > 0.05) poly(top, cor(b), [0, 0, 1])
  }
  /** Boxes from an eaves box to a top box along a hollow curve, `p` = how hollow. */
  function sweep(a: Box, b: Box, p: number, n: number, t0 = 0): Box[] {
    return Array.from({ length: n + 1 }, (_, k): Box => { const t = t0 + ((1 - t0) * k) / n, u = (1 - p) * t + p * t * t; return [0, 1, 2, 3].map((i) => a[i] + (b[i] - a[i]) * t).concat(a[4] + (b[4] - a[4]) * u) as Box })
  }
  /** Height of such a roof, and where a slope of it reaches height z (fraction of the way in). */
  const inset = (z0: number, z1: number, p: number, z: number) => { const u = (z - z0) / (z1 - z0); return p < 0.01 ? u : (-(1 - p) + Math.sqrt((1 - p) ** 2 + 4 * p * u)) / (2 * p) }
  /** Eaves: the roof's edge from the cornice lip `d`. */
  const gutter = (part: Part, line: XY[], z: number, d: number, closed = true) => { if (detail) K.run(part, line, [[d, z], [d + 0.12, z + 0.14]], { closed, ends: false }) }
  const LIP = detail ? 0.14 : 0, OUT = detail ? 0.12 : 0 // the roof's foot against the cornice lip: on the gutter (High) or closing on the lip itself

  // ----- chimneys, dormers ---------------------------------------------------
  /** A lantern chimney: square shaft open near its head, pagoda cap, ball and spike. */
  function lantern(x: number, y: number, z0: number, z1: number, r: number, o: { shaft?: Part; roof?: Part; tip?: Part; onion?: boolean; spike?: number } = {}) {
    z0 -= 0.9 // the foot well inside the sloping roof
    const sh = o.shaft ?? P, rf = o.roof ?? S, tip = o.tip ?? S, q = Math.SQRT2, sp = o.spike ?? 1.1, H = r * 1.5, ph = Math.PI / 4
    if (!detail) {
      lathe(sh, x, y, [[r * q, z0], [r * q, z1]], 4, { ph, top: false })
      lathe(rf, x, y, [[r * 1.7 * q, z1 - 0.06], [0, z1 + H + sp * 0.6]], 4, { ph })
      poly(rf, rect(x - r * 1.7, x + r * 1.7, y - r * 1.7, y + r * 1.7).map(([a, b]: XY): V3 => [a, b, z1 - 0.06]), [0, 0, -1])
      return
    }
    const h = Math.min(r * 2.1, (z1 - z0) * 0.55), F = face([x - r, y - r], [x + r, y - r]), zo = z1 - 0.1 - h
    if (r >= 0.58) {
      prism(sh, rect(x - r, x + r, y - r, y + r), z0, zo)
      for (const i of [0, 1]) for (const j of [0, 1]) fbox(sh, F, i ? r * 1.45 : 0, i ? 2 * r : r * 0.55, zo, z1, j ? -2 * r : -r * 0.55, j ? -r * 1.45 : 0, 'tb')
    } else {
      prism(sh, rect(x - r, x + r, y - r, y + r), z0, z1, { top: null })
      for (const G of [F, face([x + r, y - r], [x + r, y + r]), face([x + r, y + r], [x - r, y + r]), face([x - r, y + r], [x - r, y - r])]) fpoly(rf === C ? S : rf, G, [[r * 0.55, zo], [r * 1.45, zo], [r * 1.45, z1 - r * 0.7], [r, z1 - r * 0.3], [r * 0.55, z1 - r * 0.7]], 0.06)
    }
    const e = r * 1.75 * q
    lathe(rf, x, y, o.onion ? [[e * 0.9, z1 - 0.04], [e * 0.62, z1 + 0.2], [e * 0.86, z1 + H * 0.45], [e * 0.6, z1 + H * 0.95], [0.1, z1 + H * 1.25]] : [[e, z1 - 0.04], [e * 0.52, z1 + H * 0.3], [0.09, z1 + H]], o.onion ? 6 : 4, { ph, bottom: true })
    const t = z1 + H * (o.onion ? 1.2 : 0.95)
    lathe(tip, x, y, [[0.05, t], [0.18, t + sp * 0.36], [0, t + sp]], 3)
    if (o.onion) { lathe(tip, x, y, [[0.05, t + sp * 0.4], [0.05, t + sp * 1.02]], 3); fbox(tip, face([x - 0.4, y], [x + 0.4, y]), 0, 0.8, t + sp * 0.72, t + sp * 0.96, -0.04, 0.04, 'b') }
  }
  /** Gilt ball with a point on a roof corner. */
  const gilt = (x: number, y: number, z: number, h: number) => lathe(O, x, y, [[0.08, z], [0.1, z + h * 0.25], [0.27, z + h * 0.5], [0.08, z + h * 0.78], [0, z + h]], 4)
  /** A roof dormer looking along `dir` (s e n w), its front at (x, y), foot z0, with a pagoda cap or a round head. */
  function dormer(x: number, y: number, dir: 's' | 'e' | 'n' | 'w', z0: number, w: number, h: number, len: number, o: { wall?: Part; roof?: Part; tip?: Part | null; round?: boolean } = {}) {
    const wl = o.wall ?? P, rf = o.roof ?? S, u = { s: [1, 0], e: [0, 1], n: [-1, 0], w: [0, -1] }[dir] as XY
    const F = face([x - (u[0] * w) / 2, y - (u[1] * w) / 2], [x + (u[0] * w) / 2, y + (u[1] * w) / 2]), z1 = z0 + h, Q = F.P
    const L: V3 = [-u[0], -u[1], 0], Rr: V3 = [u[0], u[1], 0]
    if (!detail) {
      fpoly(wl, F, [[0, z0], [w, z0], [w, z1], [0, z1]])
      wl.tri(Q(0, z0), Q(0, z1), Q(0, z1, -len), no, no, no, [F.N, F.N, L]); wl.tri(Q(w, z0), Q(w, z1), Q(w, z1, -len), no, no, no, [F.N, F.N, Rr])
      fpoly(W, F, rectShape(w / 2, w * 0.5, z0 + h * 0.3, z1 - 0.12), 0.05)
      const e = 0.03, m = Q(w / 2, z1 + w * 0.5, -len * 0.75), a = [Q(-e, z1 - 0.03, -len), Q(-e, z1 - 0.03, e), Q(w + e, z1 - 0.03, e), Q(w + e, z1 - 0.03, -len)]
      const up = (n: V3): V3 => { const l = hyp(n[0], n[1], 0.9); return [n[0] / l, n[1] / l, 0.9 / l] }, d = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], 0], n = [up(L), up(d(L, F.N)), up(d(Rr, F.N)), up(Rr)], t: V3 = [0, 0, 1]
      for (const k of [0, 1, 2]) rf.tri(a[k], a[k + 1], m, no, no, no, [n[k], n[k + 1], t])
      return
    }
    const ww = w * 0.5, zs = z1 - 0.18 - ww * 0.3
    const shape: XY[] = [...rectShape(w / 2, ww, z0 + h * 0.28, zs).slice(0, 3), [w / 2, zs + ww * 0.3], [w / 2 - ww / 2, zs]]
    const zb = z0 - 0.5 // its foot well inside the roof
    const outer: XY[] = o.round ? [[0, zb], ...Array.from({ length: 6 }, (_, i): XY => [w / 2 + (w / 2) * Math.cos((Math.PI * i) / 5), z1 - w * 0.12 + w * 0.34 * Math.sin((Math.PI * i) / 5)])] : [[0, zb], [w, zb], [w, z1], [0, z1]]
    if (o.round) outer.splice(1, 0, [w, zb])
    fpoly(wl, F, outer); fpoly(W, F, shape, 0.05)
    for (const g of [0, w]) poly(wl, [Q(g, zb), Q(g, o.round ? z1 - w * 0.12 : z1), Q(g, o.round ? z1 - w * 0.12 : z1, -len), Q(g, zb, -len)], g ? Rr : L)
    if (o.round) {
      const cv = outer.slice(2), g = (d: number, e: number) => cv.map(([s, z], i): V3 => { const k = i % 5 ? e : e * 0.15; return Q(w / 2 + (s - w / 2) * (1 + k), z + k * 0.6, d) }), n = cv.map((_, i): V3 => { const a = (Math.PI * i) / 5; return [u[0] * Math.cos(a), u[1] * Math.cos(a), Math.sin(a)] })
      strip(rf, g(0.16, 0.16), g(-len, 0.16), n, n)
      strip(rf, g(0.16, 0.16), g(-0.02, -0.03), cv.map(() => F.N), cv.map(() => F.N))
      return
    }
    // pagoda cap: a hollow hip in front running back into the roof
    const e = 0.3, lev: Array<[number, number]> = [[e, -0.04], [-w * 0.18, 0.08 + w * 0.17], [-w * 0.5, 0.08 + w * 0.46]]
    const row = (k: number): V3[] => { const [d, z] = lev[k]; return [Q(-d, z1 + z, -len), Q(-d, z1 + z, d), Q(w + d, z1 + z, d), Q(w + d, z1 + z, -len)] }
    const nz = [2, 1.2, 0.7], nn = (k: number, v: V3): V3 => { const l = hyp(1, nz[k]); return [v[0] / l, v[1] / l, nz[k] / l] }
    for (let i = 0; i < 3; i++) { const v = [L, F.N, Rr][i]; strip(rf, lev.map((_, k) => row(k)[i]), lev.map((_, k) => row(k)[i + 1]), lev.map((_, k) => nn(k, v)), lev.map((_, k) => nn(k, v))) }
    poly(rf, row(0), [0, 0, -1])
    if (o.tip === null) return
    const p = Q(w / 2, 0, -w * 0.5), zt = z1 + 0.05 + w * 0.42
    lathe(o.tip ?? S, p[0], p[1], [[0.05, zt - 0.05], [0.15, zt + 0.3], [0, zt + 0.7]], 3)
  }

  /** An engaged column: six-sided and flaring to its capital (High), three smooth faces (Low). */
  const paired = (ss: number[]) => (detail ? ss : ss.filter((v, i) => i === 0 || v - ss[i - 1] > 1.25))
  function half3(part: Part, F: Face, s: number, d: number, r: number, z0: number, z1: number, ch: number) {
    const m = detail ? 3 : 2, prof: XY[] = detail ? [[r * 1.35, z0], [r, z0 + 0.4], [r * 0.86, z1 - ch], [r * 1.45, z1]] : [[r * 1.1, z0], [r, z1]]
    const rw = (q: number, z: number) => Array.from({ length: m + 1 }, (_, i): V3 => { const a = Math.PI * (1.08 - (1.16 * i) / m); return F.P(s + q * Math.cos(a), z, d + q * Math.sin(a) * (detail ? 1 : 0.8)) })
    const N = Array.from({ length: m + 1 }, (_, i): V3 => { const a = Math.PI * (1.08 - (1.16 * i) / m), u = Math.cos(a), v = Math.sin(a); return [F.t[0] * u + F.o[0] * v, F.t[1] * u + F.o[1] * v, 0] })
    for (let k = 0; k < prof.length - 1; k++) strip(part, rw(...prof[k]), rw(...prof[k + 1]), N, N)
    // at a wall's end the column is seen from the side and behind: close its back
    if (d > 0.3 && Math.min(s, F.L - s) < 2) for (let k = 0; k < prof.length - 1; k++) { const A = rw(...prof[k]), B = rw(...prof[k + 1]); poly(part, [A[0], A[m], B[m], B[0]], [-F.o[0], -F.o[1], 0]) }
  }

  /** The underside of a turned column's foot that stands free. */
  const foot = (part: Part, x: number, y: number, r: number, z: number, n: number) => { if (detail) poly(part, Array.from({ length: n }, (_, i): V3 => { const a = (Math.PI * (2 * i + 1)) / n; return [x + r * 1.4 * Math.cos(a), y + r * 1.4 * Math.sin(a), z] }), [0, 0, -1]) }

  // ----- walls ---------------------------------------------------------------
  type Win = { s: number; w: number; h0: number; h1: number; arch?: boolean; back?: Part; frame?: Part | null; fw?: number; hood?: number; bars?: [number, number]; low?: boolean; cut?: boolean; deep?: boolean; sill?: boolean }
  /** A bevelled frame round an opening: d proud at the opening, falling to the wall at its outer edge, and turning in there to depth `d0`. `sill: false` leaves out its foot on a ledge. */
  function ring(part: Part, F: Face, a: XY[], b: XY[], d: number, d0 = d, sill = true) {
    const c = <X,>(v: X[]) => (sill ? [...v, v[0]] : [...v.slice(1), v[0]]), n = b.length
    const m = c(b.map((_, i): V3 => { const p = b[(i + n - 1) % n], q = b[(i + 1) % n], x = q[1] - p[1], y = -(q[0] - p[0]), l = hyp(x, y) * 1.6; return [(F.t[0] * x) / l + F.o[0] * 0.78, (F.t[1] * x) / l + F.o[1] * 0.78, y / l] }))
    strip(part, c(a).map(([s, h]) => F.P(s, h, d)), c(b).map(([s, h]) => F.P(s, h, 0)), c(a).map(() => F.N), m)
    if (d0 < d) { const q = m.map((v): V3 => { const u = v[0] * F.t[0] + v[1] * F.t[1], l = hyp(u, v[2]); return [(-F.t[0] * u) / l, (-F.t[1] * u) / l, -v[2] / l] }); strip(part, c(a).map(([s, h]) => F.P(s, h, d0)), c(a).map(([s, h]) => F.P(s, h, d)), q, d0 < 0 ? q : c(a).map(() => F.N)) } // a shallow one shades into the frame
  }
  /** A wall from a to b with its windows: cut, framed and barred (High), flat panels (Low). */
  function wall(part: Part, a: XY, b: XY, z0: number, z1: number, wins: Win[] = []): Face {
    const F = face(a, b), n = detail ? 5 : 3, flatHead = (v: Win) => !detail && v.back === S
    const shp = (v: Win, g = 0): XY[] => (v.arch && !flatHead(v) ? archShape(v.s, v.w + 2 * g, v.h0 - (v.h0 > FLOOR + 0.3 ? g : 0), v.h1 - v.w / 2, n) : rectShape(v.s, v.w + 2 * g, v.sill === false ? v.h0 : v.h0 - g, v.h1 + g))
    const cut = (v: Win) => v.cut ?? (!!v.arch && v.back !== S)
    fpoly(part, F, [[0, z0], [F.L, z0], [F.L, z1], [0, z1]], 0, 1, detail ? wins.filter(cut).map((v) => shp(v)) : [])
    for (const v of wins) {
      const fr = v.frame === undefined ? P : v.frame, fw = v.fw ?? 0.16, back = v.back ?? W
      if (!detail) {
        if (v.low === false) continue
                fpoly(back, F, shp(v), 0.06)
        continue
      }
      // cut 24 cm into the wall, or a pane on it: deep in its frame (`deep`) or level with the frame's front
      const pd = cut(v) ? -0.24 : fr && !v.deep ? 0.11 : 0.05
      if (fr) ring(fr, F, shp(v), shp(v, fw), cut(v) ? 0.08 : v.deep ? 0.17 : pd, pd, v.sill)
      else if (cut(v)) K.reveal(part, F, shp(v), pd, 0)
      fpoly(back, F, shp(v), pd)
      const bd = pd + 0.06
      if (v.hood) { // a sloping hood
        const a = v.s - v.w / 2 - 0.3, b = v.s + v.w / 2 + 0.3, h = v.h1 + v.hood, H = fr ?? P, q = F.P
        poly(H, [q(a, h, 0), q(b, h, 0), q(b, h + 0.2, 0.22), q(a, h + 0.2, 0.22)], [F.N[0], F.N[1], -0.9]); poly(H, [q(a, h + 0.2, 0), q(b, h + 0.2, 0), q(b, h + 0.2, 0.22), q(a, h + 0.2, 0.22)], [0, 0, 1])
        for (const [s, g] of [[a, -1], [b, 1]]) poly(H, [q(s, h, 0), q(s, h + 0.2, 0), q(s, h + 0.2, 0.22)], [F.t[0] * g, F.t[1] * g, 0])
      }
      const [nx, ny] = v.bars ?? [1, 2], top = v.arch ? v.h1 - v.w / 2 : v.h1, bar = P
      if (back === S && nx) { fpoly(P, F, rectShape(v.s, 0.07, v.h0, v.h1 - 0.02), bd); if (v.arch && v.w < 1.62) fpoly(P, F, rectShape(v.s, v.w, top - 0.05, top + 0.05), bd) }
      if (back === W) {
        for (let i = 1; i <= nx; i++) fpoly(bar, F, rectShape(v.s - v.w / 2 + (v.w * i) / (nx + 1), 0.08, v.h0, v.arch ? v.h1 - 0.05 : v.h1), bd)
        for (let i = 1; i <= ny; i++) { const h = v.h0 + ((top - v.h0) * i) / (ny + (v.arch ? 0 : 1)); fpoly(bar, F, rectShape(v.s, v.w, h - 0.04, h + 0.04), bd) }
      }
    }
    return F
  }
  const row = (n: number, s0: number, s1: number, v: Omit<Win, 's'>): Win[] => Array.from({ length: n }, (_, i) => ({ ...v, s: s0 + ((i + 0.5) * (s1 - s0)) / n }))
  const list = (ss: number[], v: Omit<Win, 's'>): Win[] => ss.map((s) => ({ ...v, s }))
  /** A flat painted panel on a wall. */
  const panel = (part: Part, F: Face, s: number, w: number, h0: number, h1: number, d = 0.06) => fpoly(part, F, rectShape(s, w, h0, h1), d)
  /** Quoins: jointed blocks up a corner strip (High), one flat strip (Low). */
  function quoin(F: Face, s: number, w: number, z0: number, z1: number, part = P) {
    if (!detail) return
    const n = Math.round((z1 - z0) / 1.2), c = (z1 - z0) / n, base = part === P ? O : P
    fbox(part, F, s - w / 2, s + w / 2, z0, z1, 0, 0.07, 'kbt')
    for (let k = 1; k < n; k++) panel(base, F, s, w, z0 + k * c - 0.035, z0 + k * c + 0.035, 0.13)
  }
  /** Iron railing: rails, posts and scrollwork uprights (High), a pale band (Low). */
  function railing(part: Part, line: XY[], z: number, h = 0.95, o: { pitch?: number; low?: boolean; ends?: boolean } = {}) {
    if (!detail) { if (o.low !== false) K.run(part, line, [[0.05, z - 0.05], [0, z + h], [-0.05, z - 0.05]], { ends: false }); return }
    K.run(part, line, [[0, z + h - 0.12], [0.055, z + h], [-0.055, z + h], [0, z + h - 0.12]], { ends: !!o.ends })
    for (const [a, b] of [[0.06, 0.15], [0.15, 0.06]]) K.run(part, line, [[0, z + a], [0, z + b]], { ends: false }) // thin iron: both faces in one plane
    for (let i = 0; i < line.length - 1; i++) {
      const F = face(line[i], line[i + 1]), np = Math.max(1, Math.round(F.L / 2.4)), m = Math.max(1, Math.round(F.L / np / (o.pitch ?? 1.3)))
      for (let k = 0; k <= np; k++) { const c = Math.min(F.L - 0.05, Math.max(0.05, (F.L * k) / np)); for (const g of [1, -1]) fpoly(part, F, rectShape(c, 0.16, z - 0.06, z + h - 0.05), 0, g) }
      for (let k = 0; k < np * m; k++) { if (k % m === 0) continue; const c = (F.L * k) / (np * m); for (const g of [1, -1]) fpoly(part, F, rectShape(c, 0.1, z + 0.12, z + h - 0.05), 0, g) }
    }
  }
  /** The hollow painted cornice: a cove rising from the wall at z0 to its lip `o` out at z1, with painted figures (High). */
  const COVE: XY[] = detail ? [[0, 0], [0.14, 0.42], [0.5, 0.78], [1, 1]] : [[0, 0], [0.24, 0.55], [1, 1]]
  function cove(part: Part, line: XY[], z0: number, z1: number, o: number, c: { closed?: boolean; fig?: Part; skip?: number[] } = {}) {
    K.run(part, line, COVE.filter((_, i) => detail || c.fig || i !== 1).map(([d, z]) => [d * o, z0 + z * (z1 - z0)]), { closed: c.closed, ends: false })
    if (!detail || !c.fig) return
    const H = z1 - z0, n = line.length
    for (let i = 0; i < (c.closed ? n : n - 1); i++) {
      if (c.skip?.includes(i)) continue
      const F = face(line[i], line[(i + 1) % n]), m = Math.floor((F.L - 0.5) / 1.8)
      if (m < 1) continue
      for (let k = 0; k < m; k++) {
        const s = (F.L * (k + 0.5)) / m, nn: V3 = [F.N[0] * 0.8, F.N[1] * 0.8, -0.6]
        const q = (t: number): [number, number] => { const i = Math.min(2, Math.floor(t)), f = t - i, A = COVE[i], B = COVE[i + 1]; return [(A[0] + (B[0] - A[0]) * f) * o + 0.06, z0 + (A[1] + (B[1] - A[1]) * f) * H - 0.02] }
        const v = (ds: number, t: number) => { const [d, z] = q(t); return F.P(s + ds, z, d) }
        const tree = k % 3 === 1, a0 = tree ? 0.05 : 0.17, a1 = tree ? 0.05 : 0.12
        poly(c.fig, [v(-a0, 0.6), v(a0, 0.6), v(a1, 1.2), v(-a1, 1.2)], nn)
        poly(c.fig, tree ? [v(-0.32, 1.25), v(0.05, 1.08), v(0.34, 1.35), v(0, 1.75)] : [v(-a1 - 0.1, 1.2), v(a1, 1.2), v(0.08, 1.62), v(-0.08, 1.62)], nn)
      }
    }
  }

  // ===== The two old palaces' wings (four, built 1788-1791) ==================
  /** x from the outer end, the garden front at y = 0 looking to -y; `g` = ground behind, `rf` = roof metal. */
  function wing(rf: Part, g: number, river: boolean) {
    const L = 40.1, D = 11, z1 = WEAVE - 1.2
    const pw = [3.2, 6.5, 9.8], xs = [...pw, ...[0, 1, 2, 3, 4].map((i) => 13.93 + i * 3.06), ...pw.map((v) => L - v).reverse()]
    const tall: Omit<Win, 's'> = { w: 1.6, h0: FLOOR, h1: 12.1, arch: true, back: S, bars: [1, 0], deep: true, sill: false }, small: Omit<Win, 's'> = { w: 1.5, h0: 13.0, h1: 14.1, bars: [1, 0] }
    const Fg = wall(P, [0, 0], [L, 0], 0, z1, [...list(xs, tall), ...list(xs, { ...small, low: false })])
    const ye = [3.1, 5.5, 7.9]
    const Fe = wall(P, [0, D], [0, 0], 0, z1, [...list(ye, tall), ...list(ye, { ...small, low: false })])
    const Fi = wall(P, [L, 0], [L, D], 0, z1, [...list([2, 9], { ...small, low: false })])
    const lo: Omit<Win, 's'> = { w: 1.35, h0: 9.1, h1: 11.3, bars: [1, 0] }
    const Fr = wall(P, [L, D], [0, D], 0, z1, [...list(xs, lo), ...list(xs, { ...small, h1: 14.3, frame: null }), ...(river ? list(xs, { w: 1.1, h0: 6.3, h1: 7.4, low: false, frame: null, bars: [1, 1] }) : [])])
    // plinth and columns
    const col = [0.62, 1.62, 4.85, 8.15, 11.3, 12.4, 15.46, 18.52, 21.58, 24.64, 27.7, 28.8, 31.95, 35.25, 38.48, 39.48]
    for (const [F, ss] of [[Fg, col], [Fe, [0.62, 4.3, 6.7, 10.38]]] as Array<[Face, number[]]>) {
      if (detail) fbox(P, F, 0, F.L, 0, FLOOR, 0, 0.7, 'kb')
      for (const s of paired(ss)) half3(P, F, s, 0.08, 0.42, FLOOR, z1 - 0.1, 0.95)
    }
    const R0 = rect(0, L, 0, D)
    if (detail) { K.run(P, R0, [[0, z1 - 0.12], [0.7, z1 - 0.1], [0.74, z1 + 0.14], [0, z1 + 0.24]], { closed: true }); fbox(P, Fr, 0, L, FLOOR - 0.35, FLOOR + 0.05, 0, 0.14, 'k') }
    if (river) { // iron balcony over the basement
      fbox(P, Fr, 0.3, L - 0.3, FLOOR - 0.28, FLOOR, 0, 1.05, 'k')
      const a = Fr.P(0.35, 0, 1), b = Fr.P(L - 0.35, 0, 1); railing(P, [[a[0], a[1]], [b[0], b[1]]], FLOOR)
      if (detail) for (let i = 0; i < 12; i++) fbox(P, Fr, 1.4 + i * 3.38, 1.75 + i * 3.38, FLOOR - 0.8, FLOOR - 0.28, 0, 0.7, 'kt')
    }
    // white cove and roof
    cove(P, R0, z1, WEAVE, 1.3, { closed: true }); gutter(rf, R0, WEAVE, 1.3)
    const e = 1.3 + OUT, z = WEAVE + LIP, n = detail ? 4 : 2
    rings(rf, sweep([5, L - 5, -e, D + e, z], [5, L - 5, 5.5, 5.5, 20.75], 0.45, n), null, 'sn')
    for (const m of [0, 1]) {
      const f = (a: number, b: number): [number, number] => (m ? [L - b, L - a] : [a, b])
      rings(rf, sweep([...f(-e, 14.6), -e, D + e, z], [...f(4.6, 7), 5.1, 5.9, 22.85], 0.55, detail ? 4 : 3))
      const X = (v: number) => (m ? L - v : v)
      lantern(X(4.9), 5.5, 22.5, 24.7, 0.62, { roof: rf }); lantern(X(8.2), 5.5, 21.6, 24.3, 0.55, { roof: rf })
      if (detail) lantern(X(15), 5.5, 20.4, 22.9, 0.5, { roof: rf })
      const t = inset(z, 22.85, 0.55, 17.6), y = -e + t * (5.1 + e) - 0.05
      dormer(X(6.5), y, 's', 17.5, 1.7, 1.5, 3.2, { roof: rf }); dormer(X(6.5), D - y, 'n', 17.5, 1.7, 1.5, 3.2, { roof: rf })
      if (!m) dormer(-e + t * (4.6 + e) - 0.05, 5.5, 'w', 17.5, 1.7, 1.5, 3.2, { roof: rf })
      const t2 = inset(z, 20.75, 0.45, 17.5), y2 = -e + t2 * (5.45 + e) - 0.05
      for (const [yy, d] of [[y2, 's'], [D - y2, 'n']] as Array<[number, 's' | 'n']>) if (detail) dormer(X(17), yy, d, 17.4, 1.4, 1.25, 3, { roof: rf, round: true })
    }
  }

  // ===== Wasserpalais and Bergpalais, one design (Poeppelmann, 1720-1724) ====
  /** x from the axis, garden to -y, river (or park) to +y; garden wall of the end pavilions at y = 0. */
  function palace(o: { g: number; cluster: number; river: boolean }) {
    const HW = 30.3, C0 = 13.3, PV = 17.7, D = 9.4, DC = 10.3, GY = -2.6, PX = 6.3, PY = -7.3, zc = EAVE - 1.35
    const sh: Omit<Win, 's'> = { w: 1.35, h0: 9.1, h1: 11.35, back: S, bars: [1, 0], fw: 0.2, deep: true }
    const up: Omit<Win, 's'> = { w: 1.35, h0: 13.35, h1: 14.85, bars: [1, 1], fw: 0.2, deep: true }
    const door: Omit<Win, 's'> = { w: 1.55, h0: FLOOR, h1: 11.5, back: S, bars: [1, 0], frame: O, fw: 0.2, deep: true, sill: false }
    const big: Omit<Win, 's'> = { w: 2.3, h0: FLOOR, h1: 12.15, arch: true, back: S, bars: [1, 0], fw: 0.24, deep: true }
    const arc: Omit<Win, 's'> = { w: 2.1, h0: 13.1, h1: 14.9, arch: true, fw: 0.2, bars: [2, 1] }
    for (const m of [-1, 1]) {
      const X = (v: number) => m * v, W2 = (a: XY, b: XY, z0: number, z1: number, w: Win[] = [], p = O): Face => (m > 0 ? wall(p, a, b, z0, z1, w) : wall(p, [-b[0], b[1]], [-a[0], a[1]], z0, z1, w.map((v) => ({ ...v, s: hyp(b[0] - a[0], b[1] - a[1]) - v.s }))))
      const S1 = (F: Face, s: number) => (m > 0 ? s : F.L - s)
      const five = [1.95, 4.15, 6.35, 8.55, 10.75]
      // garden front: end pavilion, link bay
      const Fp = W2([PV, 0], [HW, 0], 0, zc, [...list(five, { ...sh, w: 1.5 }), ...list(five, { ...up, h0: 13.55 })])
      const Fk = W2([C0, 0], [PV, 0], 0, zc, [{ ...big, s: 2.2 }, { ...arc, s: 2.2 }])
      W2([C0, GY], [C0, 0], 0, zc, [])
      // end, river front, link bay
      const Fe = W2([HW, 0], [HW, D], 0, zc, [...list([2, 4.7, 7.4], sh), ...list([2, 4.7, 7.4], up)])
      const base = o.river ? list([1.95, 4.15, 6.35, 8.55, 10.75], { w: 1.2, h0: 5.75, h1: 6.9, bars: [3, 1] }) : []
      const Fo = W2([HW, D], [PV, D], 0, zc, [...list(five, sh), ...list(five, up), ...base])
      const Fl = W2([PV, D], [C0, D], 0, zc, [{ ...big, s: 2.2 }, { ...arc, s: 2.2 }])
      for (const F of [Fo, Fe]) for (const s of F === Fe ? [2, 4.7, 7.4] : five) panel(T, F, S1(F, s), 1.3, 11.85, 13)
      for (const F of [Fp, Fo, Fe]) for (const s of [0.42, F.L - 0.42]) quoin(F, s, 0.84, o.g + 0.1, zc)
      if (detail) for (const F of [Fk, Fl]) for (let k = 0; k < 3; k++) { const h = FLOOR + 0.8 + k * 1.1; for (const s of [0.42, F.L - 0.42]) panel(T, F, s, 0.84, h, h + 0.07, 0.06) }
      // pavilion balconies: garden first floor on a red cove, river raised ground floor on consoles
      const lineG: XY[] = m > 0 ? [[C0 + 0.05, -1.25], [HW + 0.2, -1.25], [HW + 0.2, 0]] : [[-HW - 0.2, 0], [-HW - 0.2, -1.25], [-C0 - 0.05, -1.25]]
      const gw: XY[] = m > 0 ? [[C0, 0], [HW, 0]] : [[-HW, 0], [-C0, 0]]
      cove(T, gw, 12.1, 12.75, 1.2, { fig: O })
      const b0 = m > 0 ? C0 : -HW - 0.25
      fbox(P, face([b0, 0], [b0 + HW - C0 + 0.25, 0]), 0, HW - C0 + 0.25, 12.75, 12.92, 0, 1.3, 'k')
      railing(P, lineG, 12.92)
      if (o.river) {
        const x0 = m > 0 ? PV + 0.3 : -HW - 1.1, x1 = m > 0 ? HW + 1.1 : -PV - 0.3, F = face([x1, D], [x0, D])
        fbox(P, F, 0, F.L, FLOOR - 0.22, FLOOR, 0, 1.1, 'k')
        railing(P, m > 0 ? [[HW + 1.05, 0.2], [HW + 1.05, D + 1.05], [PV + 0.3, D + 1.05]] : [[-PV - 0.3, D + 1.05], [-HW - 1.05, D + 1.05], [-HW - 1.05, 0.2]], FLOOR)
        const Fx = face([X(HW), 0], [X(HW), D]); fbox(P, Fx, 0, D, FLOOR - 0.22, FLOOR, m > 0 ? 0 : -1.1, m > 0 ? 1.1 : 0, '')
        if (detail) for (let i = 0; i < 6; i++) fbox(O, F, S1(F, 1.675 + i * 2.15) - 0.175, S1(F, 1.675 + i * 2.15) + 0.175, FLOOR - 0.85, FLOOR - 0.22, 0, 0.8, 'kt')
      }
    }
    // centre: garden wall behind the portico and beside it
    const side: Omit<Win, 's'> = { ...door, sill: true, w: 1.4, h0: 9.1, h1: 11.4 }
    const Fc = face([-C0, GY], [C0, GY])
    for (const x of [-C0, PX]) wall(P, [x, GY], [x + 7, GY], 0, zc, [...list(x < 0 ? [2, 4.7] : [2.3, 5], side), ...list(x < 0 ? [2, 4.7] : [2.3, 5], { ...up, w: 1.3, frame: O })])
    wall(O, [-PX, GY], [PX, GY], 0, zc, [...list([2.7, 9.9], { ...door, arch: true, w: 1.7, h1: 12, frame: P }), { ...door, s: PX, arch: true, w: 2, h1: 12.5, frame: P }, ...list([2.7, 6.3, 9.9], { ...up, w: 1.3, h0: 13.5, frame: P })])
    for (const s of [2, 4.7, 21.9, 24.6]) panel(T, Fc, s, 1.4, 11.85, 12.8)
    for (const s of [0.35, 6.35, 20.25, 26.25]) quoin(Fc, s, 0.5, o.g + 0.8, zc, O)
    // centre: river or park front with its long balcony
    const xs = [2.2, 5, 9.4, 13.3, 17.2, 21.6, 24.4]
    const Fo = wall(P, [C0, DC], [-C0, DC], 0, zc, [...list([2.2, 5, 21.6, 24.4], door), ...list([9.4, 13.3, 17.2], { ...door, arch: true, w: 1.75, h1: 11.6 }), ...list(xs, { ...up, frame: T }), ...(o.river ? list([2, 24.6], { w: 1.2, h0: 5.7, h1: 7, low: false }) : [])])
    for (const s of [7.2, 11.3, 15.3, 19.4]) { panel(T, Fo, s, 1.5, 9, 11.2); if (detail) panel(P, Fo, s, 1.2, 9.15, 11.05, 0.11); panel(T, Fo, s, 1.0, 13.3, 14.8); if (detail) panel(P, Fo, s, 0.7, 13.45, 14.65, 0.11) }
    for (const s of [0.3, 26.3]) quoin(Fo, s, 0.55, o.g + 0.8, zc, O)
    for (const m of [-1, 1]) wall(P, m > 0 ? [C0, D] : [-C0, DC], m > 0 ? [C0, DC] : [-C0, D], 0, zc)
    const bl: XY[] = [[C0 + 2.4, D + 0.02], [C0 + 0.4, DC], [-C0 - 0.4, DC], [-C0 - 2.4, D + 0.02]]
    cove(T, bl, 11.85, 12.7, 1.3, { fig: S, skip: [0, 2] })
    const bo = offsetLine(bl, 1.36)
    prism(P, [...bo, ...[...bl].reverse()], 12.7, 12.9, { bottom: true }); railing(P, offsetLine(bl, 1.28), 12.9)
    // main cove: ochre round the pavilions, red round the centre and the portico
    const line: XY[] = [[-HW, D], [-HW, 0], [-C0, 0], [-C0, GY], [-PX, GY], [-PX, PY], [PX, PY], [PX, GY], [C0, GY], [C0, 0], [HW, 0], [HW, D], [C0, D], [C0, DC], [-C0, DC], [-C0, D]]
    // split the closed line so its two colours meet on the mitres
    const part = (i0: number, i1: number, p: Part, fig: Part) => { // sides i0..i1 of the ring
      const full = COVE.map(([d]) => offsetLine(line, d * 1.35, true)), n = line.length
      for (let i = i0; i <= i1; i++) {
        const a = i % n, b = (i + 1) % n, F = face(line[a], line[b]), H = EAVE - zc
        const nn = COVE.map((_, k): V3 => { const A = COVE[Math.max(0, k - 1)], B = COVE[Math.min(COVE.length - 1, k + 1)], x = (B[1] - A[1]) * H, z = -(B[0] - A[0]) * 1.35, l = hyp(x, z); return [(F.o[0] * x) / l, (F.o[1] * x) / l, z / l] })
        strip(p, COVE.map(([, z], k): V3 => [...full[k][a], zc + z * H]), COVE.map(([, z], k): V3 => [...full[k][b], zc + z * H]), nn, nn)
        if (detail && F.L > 3) cove(new Part(), [line[a], line[b]], zc, EAVE, 1.35, { fig })
      }
    }
    part(0, 1, O, T); part(9, 11, O, T); part(15, 15, O, T); part(2, 8, T, S); part(12, 14, T, S)
    gutter(S, line, EAVE, 1.35)
    if (detail) K.run(P, line, [[0, zc - 0.16], [0.12, zc - 0.12], [0.12, zc + 0.02], [0, zc + 0.06]], { closed: true })
    // portico: architrave, ceiling, four marble columns, floor and steps
    prism(P, rect(-PX, PX, PY, GY), zc - 0.75, zc + 0.05, { top: null, bottom: true })
    for (const x of [-5.55, -1.95, 1.95, 5.55]) {
      if (detail) prism(P, rect(x - 0.62, x + 0.62, PY + 0.13, PY + 1.37), FLOOR, FLOOR + 0.5)
      column(P, x, PY + 0.75, 0.46, FLOOR + (detail ? 0.5 : 0), zc - 0.7, { n: detail ? 8 : 5, capH: 1.1 })
    }
    for (const x of [-5.7, 5.7]) panel(P, face([-6.3, GY], [6.3, GY]), x + 6.3, 0.8, FLOOR, zc - 0.7, 0.12)
    prism(P, rect(-C0, C0, GY - 1.6, GY), 0, FLOOR - 0.02); prism(P, rect(-PX - 0.2, PX + 0.2, PY - 0.1, GY - 1.6), 0, FLOOR)
    const ns = detail ? 4 : 1
    for (let k = 1; k <= ns; k++) prism(P, rect(-PX - 0.2 - k * 0.12, PX + 0.2 + k * 0.12, PY - 0.1 - k * (1.5 / ns), PY - 0.1 - (k - 1) * (1.5 / ns)), 0, FLOOR - (k * (FLOOR - GARDEN)) / (ns + 1))
    for (const m of [-1, 1]) railing(P, m > 0 ? [[PX + 0.4, GY - 1.5], [C0 - 0.1, GY - 1.5]] : [[-C0 + 0.1, GY - 1.5], [-PX - 0.4, GY - 1.5]], FLOOR, 0.9, { low: false })

    // roofs
    const e = 1.35 + OUT, z = EAVE + LIP, n = detail ? 4 : 3
    rings(S, sweep([-22, 22, -e, D + e, z], [-22, 22, 4.7, 4.7, 20.6], 0.45, n), null, 'sn')
    for (const m of [-1, 1]) {
      const f = (a: number, b: number): [number, number] => (m > 0 ? [a, b] : [-b, -a])
      rings(S, sweep([...f(PV - 1.2, HW + e), -e, D + e, z], [...f(23, 25.7), 4.3, 5.1, 23.4], 0.6, n))
      const X = (v: number) => m * v, y = -e + inset(z, 23.4, 0.6, 18.1) * (4.3 + e) - 0.05
      for (const x of [22, 26.4]) for (const [yy, d] of [[y, 's'], [D - y, 'n']] as Array<[number, 's' | 'n']>) dormer(X(x), yy + (d === 's' ? -0.25 : 0.25), d, 17.9, 1.75, 1.6, 3.2, { tip: O })
      const y2 = -e + inset(z, 20.6, 0.45, 17.8) * (4.65 + e) - 0.05
      for (const [yy, d] of [[y2, 's'], [D - y2, 'n']] as Array<[number, 's' | 'n']>) if (detail) dormer(X(15.9), yy, d, 17.7, 1.6, 1.5, 3, { round: true })
      if (o.cluster === 3) { lantern(X(22.6), 4.7, 22.6, 26.1, 0.55, { tip: O, spike: 1.3 }); lantern(X(24.35), 4.7, 23, 26.6, 0.6, { tip: O, onion: true, spike: 1.6 }); lantern(X(26.1), 4.7, 22.6, 26.1, 0.55, { tip: O, spike: 1.3 }) }
      else for (const x of [22.3, 26.2]) lantern(X(x), 4.7, 22.3, 25.8, 0.6, { tip: O, spike: 1.3 })
      if (detail) lantern(X(16.6), 4.7, 20.3, 22.4, 0.42, { tip: O, spike: 0.8 })
      if (detail) for (const yy of [-e - 0.05, D + e + 0.05]) gilt(X(HW + e), yy, z - 0.05, 0.9)
    }
    // centre block: hollow skirt, pale ledge, upper roof
    const sk = (x: number, y0: number, y1: number, q: XY[]): Box[] => q.map(([i, h]) => [-x + i, x - i, y0 + i, y1 - i, h]) as Box[]
    const PF: XY[] = detail ? [[0, z], [1.3, 17.9], [2.4, 19.2], [3.1, 20.6], [3.5, 22.3]] : [[0, z], [1.8, 18.3], [3.1, 20.6], [3.5, 22.3]]
    rings(S, sk(C0 + e, GY - e, DC + e, PF), null)
    rings(P, [[-C0 - e + 3.5, C0 + e - 3.5, GY - e + 3.5, DC + e - 3.5, 22.28], [-C0 - e + 3.25, C0 + e - 3.25, GY - e + 3.25, DC + e - 3.25, 22.36], [-C0 - e + 3.25, C0 + e - 3.25, GY - e + 3.25, DC + e - 3.25, 22.52]].filter((_, i) => detail || i !== 1) as Box[], null)
    rings(S, sweep([-C0 - e + 3.25, C0 + e - 3.25, GY - e + 3.25, DC + e - 3.25, 22.52], [-8, 8, 3.75, 3.95, 25.4], 0.45, detail ? 4 : 2))
    // portico wing with its own two stages
    const pk = (i: number, h: number): Box => [-PX - e + i, PX + e - i, PY - e + i, 6, h]
    rings(S, (detail ? [[0, z], [1.1, 17.6], [1.9, 18.7], [2.4, 19.9], [2.7, 21.2]] : [[0, z], [1.5, 18.1], [2.7, 21.2]]).map(([i, h]) => pk(i, h)), null, 'sew')
    if (detail) rings(P, [pk(2.7, 21.18), pk(2.5, 21.26), pk(2.5, 21.4)].filter((_, i) => detail || i !== 1), null, 'sew')
    const a = detail ? pk(2.5, 21.4) : pk(2.7, 21.2); rings(S, sweep(a, [0, 0, -2.2, 6, 23.3], 0.35, detail ? 4 : 2), null, 'sew')
    // skirt dormers: five to the river, two on the garden slope, two on the portico wing, one per end
    const yi = (h: number) => { for (let k = 1; k < PF.length; k++) if (h <= PF[k][1]) return PF[k - 1][0] + ((h - PF[k - 1][1]) / (PF[k][1] - PF[k - 1][1])) * (PF[k][0] - PF[k - 1][0]); return 3.5 }
    const i = yi(18.7) - 0.4
    for (const x of [-9.8, -4.6, 0, 4.6, 9.8]) dormer(x, DC + e - i, 'n', 18.6, 1.75, 1.65, 2.6, { tip: O })
    for (const m of [-1, 1]) { dormer(m * 10, GY - e + i, 's', 18.6, 1.75, 1.65, 2.6, { tip: O }); dormer(m * 2.9, PY - e + 1.7, 's', 18.3, 1.75, 1.6, 2.6, { tip: O }); if (detail) dormer(m * (PX + e - 1.8), -5.2, m > 0 ? 'e' : 'w', 18.4, 1.5, 1.5, 2.4, { tip: O }); if (detail) dormer(m * (C0 + e - i), 3.85, m > 0 ? 'e' : 'w', 18.6, 1.75, 1.65, 2.6, { tip: O }) }
    for (const m of [-1, 1]) lantern(m * 7.2, 3.85, 24.7, 27.6, 0.62, { tip: O, spike: 1.6 })
    lantern(0, 3.85, 24.9, 28.6, 0.8, { tip: O, onion: true, spike: 2.2 })
    if (detail) {
      for (const [x, y] of [[-11.6, -0.8], [11.6, -0.8], [-11.6, 8.5], [11.6, 8.5]]) gilt(x, y, 22.45, 0.9)
      for (const x of [-PX - e, PX + e]) gilt(x, PY - e, z - 0.05, 0.95)
      for (const x of [-C0 - e, C0 + e]) for (const y of [GY - e, DC + e]) gilt(x, y, z - 0.05, 0.95)
    }
  }
  /** Bergpalais: the low stone terrace and steps along the park front. */
  function parkTerrace() {
    const y0 = 9.4, y1 = 13.2
    prism(P, rect(-30, 30, y0, y1), 0, FLOOR - 0.06)
    if (detail) K.run(S, [[30, y0], [30, y1], [-30, y1], [-30, y0]], [[-0.02, FLOOR - 0.24], [0.14, FLOOR - 0.2], [0.14, FLOOR - 0.03], [-0.3, FLOOR]], { ends: false })
    const n = detail ? 4 : 1
    for (let k = 1; k <= n; k++) prism(P, rect(-7 - k * 0.1, 7 + k * 0.1, y1 + (k - 1) * (1.4 / n), y1 + k * (1.4 / n)), 0, FLOOR - 0.06 - k * (0.75 / (n + 1)))
    for (const m of [-1, 1]) {
      if (detail) prism(P, rect(m * 7.9 - 0.45, m * 7.9 + 0.45, y1 - 0.2, y1 + 0.7), 0, 9.3)
      railing(P, m > 0 ? [[29.8, y1 - 0.15], [8.4, y1 - 0.15]] : [[-8.4, y1 - 0.15], [-29.8, y1 - 0.15]], FLOOR - 0.06, 0.9)
      if (detail) { lathe(S, m * 7.9, y1 + 0.25, [[0.24, 9.3], [0.08, 9.55], [0.07, 11], [0.13, 11.05]], 6); lathe(P, m * 7.9, y1 + 0.25, [[0.13, 11.05], [0.24, 11.5]], 6, { top: false }); lathe(S, m * 7.9, y1 + 0.25, [[0.3, 11.48], [0.12, 11.75], [0, 12]], 6, { bottom: true }) }
    }
  }
  /** Wasserpalais: the raised river terrace with three arches and two flights down to the landing. */
  function riverTerrace() {
    const y0 = 9.35, y1 = 14.9, y2 = 18.1, xs = 5.6, xe = 14.4, X = 18
    // deck: arches between the flights
    const F = wall(P, [xs + 0.2, y1], [-xs - 0.2, y1], 0, FLOOR, [{ s: 5.8, w: 2.7, h0: PLAZA, h1: 7.5, arch: true, back: S, bars: [0, 0], fw: 0.25 }, ...list([1.9, 9.7], { w: 2, h0: PLAZA, h1: 7.2, arch: true, back: S, bars: [0, 0], fw: 0.25 })])
    if (detail) for (const s of [0.35, 3.65, 7.95, 11.25]) fbox(P, F, s - 0.25, s + 0.25, PLAZA - 0.5, 7.9, 0, 0.14, 'kb')
    const arcN = detail ? 6 : 3, corner = Array.from({ length: arcN + 1 }, (_, i): XY => { const a = (Math.PI / 2) * (i / arcN); return [X - 3.6 + 3.6 * Math.cos(a), y2 - 3.6 + 3.6 * Math.sin(a)] })
    for (const m of [-1, 1]) {
      const M = (p: XY[]): XY[] => (m > 0 ? p : p.map(([x, y]): XY => [-x, y]).reverse())
      const outer = M([[X, y0], ...corner, [xe, y2]]).filter((p, i, a) => !i || hyp(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.01)
      for (let i = 0; i < outer.length - 1; i++) { const G = face(outer[i], outer[i + 1]); poly(P, [G.P(0, 0), G.P(G.L, 0), G.P(G.L, FLOOR), G.P(0, FLOOR)], G.N) }
      cap(P, M([[xe, y0], [X, y0], ...corner, [xe, y2]]).filter((p, i, a) => !i || hyp(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.01), FLOOR)
      cap(P, rect(m > 0 ? 0 : -xe, m > 0 ? xe : 0, y0, y1), FLOOR)
      wall(P, m > 0 ? [xe, y1] : [-xs - 0.2, y1], m > 0 ? [xs + 0.2, y1] : [-xe, y1], 0, FLOOR)
      // flight: solid flank to the landing, steps behind it
      const G = m > 0 ? face([xe, y2], [xs, y2]) : face([-xs, y2], [-xe, y2]), L = xe - xs
      const fl: XY[] = m > 0 ? [[0, 0], [L, 0], [L, PLAZA + 0.35], [0, FLOOR + 0.3]] : [[0, 0], [L, 0], [L, FLOOR + 0.3], [0, PLAZA + 0.35]]
      fpoly(P, G, fl, 0.12); fpoly(P, G, fl, -0.18, -1)
      const [ta, tb] = m > 0 ? [[0, FLOOR + 0.3], [L, PLAZA + 0.35]] : [[0, PLAZA + 0.35], [L, FLOOR + 0.3]]
      poly(P, [G.P(ta[0], ta[1], 0.12), G.P(tb[0], tb[1], 0.12), G.P(tb[0], tb[1], -0.18), G.P(ta[0], ta[1], -0.18)], [0, 0, 1])
      for (const [q, h, g] of [[ta[0], ta[1], -1], [tb[0], tb[1], 1]]) poly(P, [G.P(q, 0, 0.12), G.P(q, h, 0.12), G.P(q, h, -0.18), G.P(q, 0, -0.18)], [g * G.t[0], g * G.t[1], 0])
      const n = detail ? 14 : 0, r = (FLOOR - PLAZA) / n, w = L / n
      if (!detail) { poly(P, [[m * xs, y1, PLAZA + 0.2], [m * xe, y1, FLOOR], [m * xe, y2, FLOOR], [m * xs, y2, PLAZA + 0.2]], [0, 0, 1]); poly(P, [[m * xs, y1, 0], [m * xs, y2, 0], [m * xs, y2, PLAZA + 0.2], [m * xs, y1, PLAZA + 0.2]], [-m, 0, 0]) }
      for (let k = 0; k < n; k++) {
        const x0 = xs + k * w, z = PLAZA + (k + 1) * r, a = m > 0 ? x0 : -x0 - w
        poly(P, [[a, y1, z], [a + w, y1, z], [a + w, y2, z], [a, y2, z]], [0, 0, 1])
        poly(P, [[m * x0, y1, k ? z - r : 0], [m * x0, y2, k ? z - r : 0], [m * x0, y2, z], [m * x0, y1, z]], [-m, 0, 0])
      }
      // railings: round the landing, down the flight, along the deck
      railing(P, M([[X - 0.15, y0], ...corner.map(([x, y]): XY => [x - 0.12, y - 0.12])]).filter((p, i, a) => !i || hyp(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.02), FLOOR, 0.95, { ends: true })
      const za = FLOOR + 0.3, zb = PLAZA + 0.35, R = face(m > 0 ? [xe, y2] : [-xe, y2], m > 0 ? [xs, y2] : [-xs, y2])
      const band = (a: number, b: number) => { for (const g of [1, -1]) poly(P, [R.P(0, za + a), R.P(L, zb + a), R.P(L, zb + b), R.P(0, za + b)], [0, g * (m > 0 ? R.N[1] : R.N[1]), 0]) }
      if (detail) { band(0.72, 0.85); band(0.02, 0.1); for (let k = 0; k <= 14; k++) { const q = Math.min(L - 0.06, Math.max(0.06, (L * k) / 14)), h = za + ((zb - za) * q) / L; for (const g of [1, -1]) fpoly(P, R, rectShape(q, k % 4 ? 0.1 : 0.14, h, h + 0.78), 0, g) } } else band(-0.05, 0.75)
    }
    // dark balustrade blocks and white iron between them over the arches
    railing(P, [[xe, y1 - 0.15], [-xe, y1 - 0.15]], FLOOR, 0.95)
    for (const x of [-5.4, -2.2, 2.2, 5.4]) prism(S, rect(x - 0.55, x + 0.55, y1 - 0.42, y1 + 0.1), FLOOR, FLOOR + 1.05)
  }
  /** Water stairs, curved quay walls and sphinxes, in the Wasserpalais's own axes. */
  function quay() {
    const L: XY[] = [[-83.6, -92.9], [-81.5, -96.2], [-78.6, -99], [-75.4, -101.2], [-72, -103], [-68.4, -104.9], [-64.8, -106.6]], R: XY[] = [[-23.5, -92.5], [-25.6, -95.6], [-28.65, -98.4], [-31.8, -100.9], [-35, -103], [-38.4, -104.9], [-42.2, -106.4]]
    const zt = 5.15
    for (const [l, flip] of [[L, false], [R, true]] as Array<[XY[], boolean]>) {
      const q = detail ? l : l.filter((_, i) => i % 2 === 0), ln = flip ? [...q].reverse() : q
      if (!detail) { K.run(P, ln, [[0.5, 0], [0.5, 4.05], [-0.5, 4.05], [-0.5, 0]]); K.run(S, ln, [[0.5, 4.05], [0.5, zt], [-0.5, zt], [-0.5, 4.05]]); continue }
      K.run(P, ln, [[0.45, 0], [0.45, 4.01], [-0.45, 4.01], [-0.45, 0]])
      K.run(S, ln, [[0.45, 4.01], [0.72, 4.2], [0.52, 4.4], [0.52, zt - 0.22], [0.66, zt - 0.18], [0.62, zt], [-0.6, zt], [-0.52, 4.01]])
    }
    for (const [x, m] of [[-63.2, 1], [-43.7, -1]] as Array<[number, number]>) {
      const y = -106.4
      prism(S, rect(x - 1.25, x + 1.25, y - 1.05, y + 1.05), 0, 4.15, { top: null })
      K.run(S, rect(x - 1.25, x + 1.25, y - 1.05, y + 1.05), [[0, 4.05], [0.24, 4.2], [0.06, 4.45], [0.02, 5.05], [0.26, 5.2], [0.2, 5.42], [-0.35, 5.6]].filter((_, i) => detail || i === 1 || i === 5 || i === 6) as XY[], { closed: true })
      cap(S, rect(x - 0.9, x + 0.9, y - 0.7, y + 0.7), 5.6)
      // sphinx lying across the pier, facing the stairs
      const f = m
      if (!detail) { lathe(S, x, y, [[0.95, 5.5], [0.42, 6.45], [0, 7.3]], 4, { sy: 0.6 }); continue }
      lump(S, x - 0.25 * f, y, 6.0, 0.95, 0.46, 0.5, 0, detail ? 7 : 5, detail ? 4 : 3)
      if (detail) lump(S, x - 0.75 * f, y, 6.05, 0.5, 0.55, 0.52, 0, 7, 4)
      lathe(S, x + 0.42 * f, y, [[0.42, 5.55], [0.38, 6.3], [0.2, 6.62]], detail ? 8 : 5, { sy: 1.05, sx: 0.85 })
      lump(S, x + 0.46 * f, y, 6.95, 0.27, 0.3, 0.38, 0, detail ? 6 : 5, detail ? 4 : 3)
      if (detail) { for (const g of [-1, 1]) { K.limb(S, [x + 0.35 * f, y + 0.27 * g, 5.72], [x + 1.02 * f, y + 0.27 * g, 5.7], 0.15, 0.12, 4); lump(S, x - 0.75 * f, y + 0.42 * g, 5.85, 0.42, 0.18, 0.32, 0, 5, 3) } }
    }
    // The steps run straight in the middle and sweep round to meet the walls along their length, as in the photos. Each
    // row is one level's edge from the west wall to the straight part and on to the east wall, laid on DGM1's contour
    // for that level so that the map's terrain never covers a tread.
    const n = detail ? 12 : 4, zs = 4.25, cx = -53.45
    const rows: XY[][] = [
      [[-75.2, -101.3], [-71, -101.6], [-68.8, -100.3], [-66.5, -97.8], [-61.6, -96.4], [-45.3, -96.4], [-40.5, -98.3], [-37.6, -100.9], [-35, -101.1], [-31.6, -100.7]],
      [[-73.2, -102.4], [-70.3, -102.9], [-67.4, -101.6], [-64.5, -99.1], [-61.6, -98.4], [-45.3, -98.4], [-41.3, -100], [-38, -102.2], [-35.5, -102.2], [-33, -101.7]],
      [[-70.6, -103.8], [-68.1, -103.8], [-65.9, -103.2], [-63.8, -101.4], [-61.6, -100.7], [-45.3, -100.7], [-42, -102.7], [-39.5, -103.4], [-37, -103.3], [-35, -103]],
      [[-68.7, -104.7], [-66.9, -104.8], [-65.1, -104.8], [-63.4, -104], [-61.6, -103], [-45.3, -103.1], [-43.2, -104.6], [-41.1, -104.9], [-39.5, -104.7], [-37.5, -104.4]],
      [[-65.6, -106], [-64.8, -106.2], [-64, -106.4], [-63, -106.5], [-61.6, -106.5], [-45.3, -106.5], [-44, -106.5], [-43, -106.4], [-42.2, -106.2], [-41.3, -106]],
    ]
    const edge = (k: number): XY[] => {
      const u = (k / n) * (rows.length - 1), i = Math.min(rows.length - 2, Math.floor(u)), f = u - i
      return rows[i].map(([x, y]: XY, q: number): XY => [x + (rows[i + 1][q][0] - x) * f, y + (rows[i + 1][q][1] - y) * f]).filter((_: XY, q: number) => detail || [0, 1, 3, 4, 5, 6, 8, 9].includes(q))
    }
    for (let k = 0; k < n; k++) {
      const a = edge(k), b = edge(k + 1), z = zs - (k * (zs - 0.55)) / n
      for (let i = 0; i < a.length - 1; i++) {
        poly(P, [[...a[i], z], [...a[i + 1], z], [...b[i + 1], z]], [0, 0, 1]); poly(P, [[...a[i], z], [...b[i + 1], z], [...b[i], z]], [0, 0, 1])
        const G = face(b[i], b[i + 1]); poly(detail ? S : P, [G.P(0, k === n - 1 ? 0 : z - (zs - 0.55) / n), G.P(G.L, k === n - 1 ? 0 : z - (zs - 0.55) / n), G.P(G.L, z), G.P(0, z)], G.N)
      }
    }
    for (let k = 0; k < (detail ? 3 : 1); k++) prism(P, [[cx - 3.6 + k * 0.7, -106], [cx - 2.4 + k * 0.5, -109.6 + k * 0.7], [cx + 2.4 - k * 0.5, -109.6 + k * 0.7], [cx + 3.6 - k * 0.7, -106]], k ? 0.23 + k * 0.32 : 0, 0.55 + k * 0.32)
  }
  /** Wasserpalais: the bowed one-storey link to a wing. */
  function bow(p: XY[], y: number) {
    const q = detail ? p : p.filter((_, i) => i % 2 === 0)
    for (let i = 0; i < q.length - 1; i++) {
      const L = hyp(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1])
      wall(P, q[i], q[i + 1], 0, 12.6, L > 1.6 ? [{ s: L / 2, w: 1.2, h0: 9.1, h1: 11.6, arch: true, back: S, bars: [1, 0] }] : [])
    }
    const a = q[0], b = q[q.length - 1]
    wall(P, [b[0], y], [a[0], y], 0, 12.6, list([hyp(b[0] - a[0], 0) / 2], { w: 1.7, h0: FLOOR, h1: 11.8, arch: true, back: S }))
    wall(P, [a[0], y], a, 0, 12.6); wall(P, b, [b[0], y], 0, 12.6)
    cap(P, [...q, [b[0], y], [a[0], y]], 12.6)
    K.run(P, q, [[0, 12.35], [0.3, 12.55], [0.3, 12.75], [-0.3, 12.75], [-0.3, 12.55]], { ends: false })
    railing(P, offsetLine(q, -0.1), 12.75, 0.9, { low: false })
  }
  /** Bergpalais: the glazed flat-roofed link to a wing. */
  function conservatory(x0: number, x1: number) {
    const y0 = 73.2, y1 = 82.3, L = x1 - x0, z1 = 13.3
    const n = Math.round(L / 1.9)
    wall(P, [x0, y0], [x1, y0], 0, z1, [...row(n, 0.2, L - 0.2, { w: L / n - 0.35, h0: FLOOR + 0.3, h1: detail ? 11 : 12.9, frame: null, bars: [1, 1] }), ...row(n, 0.2, L - 0.2, { w: L / n - 0.35, h0: 11.25, h1: 12.9, low: false, frame: null, bars: [1, 0] })])
    wall(P, [x1, y1], [x0, y1], 0, z1, row(3, 0.6, L - 0.6, { w: 1.4, h0: 9, h1: 11.6, arch: true, back: S, low: false }))
    wall(P, [x0, y1], [x0, y0], 0, z1); wall(P, [x1, y0], [x1, y1], 0, z1)
    cap(P, rect(x0, x1, y0, y1), z1)
    for (const l of [[[x0, y0], [x1, y0]], [[x1, y1], [x0, y1]]] as XY[][]) { K.run(P, l, [[0, z1 - 0.3], [0.22, z1 - 0.1], [0.22, z1 + 0.12], [-0.3, z1 + 0.12], [-0.3, z1 - 0.02]]); railing(P, offsetLine(l, -0.1), z1 + 0.1, 0.9, { low: false }) }
  }

  // ===== Neues Palais (Schuricht, 1818-1826) =================================
  const RY = 41.4, RI = 28.3, XC = 48.4
  /** One half, y = distance from the axis; north holds the chapel. */
  function half(north: boolean) {
    const arch: Omit<Win, 's'> = { w: 1.65, h0: FLOOR + 0.05, h1: 11.9, arch: true, bars: [1, 3], frame: P, fw: 0.2 }
    // corner pavilion with its giant order
    const x0 = 35.2, y0 = 29.4, y1 = 41.7, zc = 15.05, ze = 16.3
    const small: Omit<Win, 's'> = { w: 1.5, h0: 13, h1: 14.1, bars: [1, 0], frame: P, fw: 0.16, low: false }
    const Fg = wall(P, [x0, y1], [x0, y0], 0, zc, [...list([3.1, 6.15, 9.2], arch), ...list([3.1, 6.15, 9.2], small)])
    const Fn = wall(P, [XC, y1], [x0, y1], 0, zc, [...list([3.3, 6.6, 9.9], arch), ...list([3.3, 6.6, 9.9], small)])
    wall(P, [x0, y0], [XC, y0], 0, zc); wall(P, [XC, y0], [XC, y1], 0, zc)
    for (const [F, ss] of [[Fg, [0.5, 1.5, 4.62, 7.68, 10.8, 11.8]], [Fn, [0.6, 1.6, 4.95, 8.25, 11.6, 12.7]]] as Array<[Face, number[]]>) {
      if (detail) fbox(P, F, 0, F.L, 0, FLOOR - 0.02, 0, 0.9, 'kb')
      for (const s of paired(ss)) half3(P, F, s, 0.32, 0.42, FLOOR - 0.02, zc - 0.2, 0.9)
    }
    const rp = rect(x0, XC, y0, y1)
    K.run(P, rp, detail ? [[0, zc - 0.22], [0.94, zc - 0.2], [0.98, zc + 0.02], [0.33, zc + 0.12]] : [[0.3, zc - 0.3], [0.3, zc + 0.27]], { closed: true })
    cove(P, offsetLine(rp, detail ? 0.35 : 0, true), zc, ze, detail ? 1.05 : 1.4, { closed: true }); gutter(S, rp, ze, 1.4)
    const n = detail ? 5 : 3, e = 1.4 + OUT
    const PT: Box = [39.6, 44, 33.6, 37.7, 23.7]
    rings(S, sweep([x0 - e, XC + e, y0 - e, y1 + e, ze + LIP], PT, 0.72, n))
    for (const x of [40.2, 43.4]) for (const y of [34.2, 37.1]) lantern(x, y, 23.2, 25.7, 0.55)
    const q = inset(ze + LIP, 23.7, 0.72, 17.9)
    dormer(x0 - e + q * (PT[0] - x0 + e) - 0.1, 35.6, 'w', 17.8, 1.6, 1.5, 3); dormer(41.8, y1 + e - q * (y1 + e - PT[3]) + 0.1, 'n', 17.8, 1.6, 1.5, 3)
    if (detail) dormer(XC + e - q * (XC + e - PT[1]) + 0.1, 35.6, 'e', 17.8, 1.6, 1.5, 3)
    // Steps up to its outer front between raking cheeks that end in square pedestals (photos of both sides). The ground
    // falls away along the front, so the lower steps start further along, where they come out of it (`from`, off DGM1).
    const ns = 7, ys = y1 + 0.9, run = 2.98, drop = 1.36, yo = ys + run, zo = FLOOR - drop
    const from = (y: number, z: number) => (z > 7.6 ? 37 : Math.max(37, 39 + (7.4 - z) * 3.3 + (y - 44) * 1.1)), xo = from(yo, zo)
    if (detail) for (let k = 1; k <= ns; k++) {
      const a = ys + ((k - 1) * run) / ns, b = ys + (k * run) / ns, z = FLOOR - (k * drop) / ns, up = z + drop / ns, l = from(b, z)
      poly(P, [[l, a, z], [47, a, z], [47, b, z], [l, b, z]], [0, 0, 1]); poly(P, [[37, a, z], [47, a, z], [47, a, up], [37, a, up]], [0, 1, 0])
    } else { // one slope
      const t = 0.55, m = from(ys + run * t, FLOOR - drop * t)
      poly(P, [[37, ys, FLOOR], [47, ys, FLOOR], [47, yo, zo], [xo, yo, zo], [m, ys + run * t, FLOOR - drop * t]], [0, 0, 1])
      poly(P, [[47, y1, 0], [47, yo, 0], [47, yo, zo], [47, ys, FLOOR], [47, y1, FLOOR]], [1, 0, 0]); cap(P, rect(37, 47, y1, ys), FLOOR)
      poly(P, [[37, y1, 0], [37, ys, 0], [37, ys, FLOOR], [37, y1, FLOOR]], [-1, 0, 0])
    }
    poly(P, [[xo, yo, 0], [47, yo, 0], [47, yo, zo], [xo, yo, zo]], [0, 1, 0])
    if (detail) for (const [x, yb, zb] of [[36.7, ys + 1.3, 8.05], [47.3, yo - 0.5, zo + 0.45]]) {
      const e = 0.3, za = FLOOR + 0.12, q = (y: number, z: number): V3[] => [[x - e, y, z], [x + e, y, z]]
      for (const g of [-1, 1]) poly(P, [[x + g * e, y1, 0], [x + g * e, yb, 0], [x + g * e, yb, zb], [x + g * e, ys, za], [x + g * e, y1, za]], [g, 0, 0])
      poly(P, [...q(ys, za), ...q(yb, zb).reverse()], [0, 0, 1]); poly(P, [...q(y1, za), ...q(ys, za).reverse()], [0, 0, 1])
      prism(P, rect(x - 0.45, x + 0.45, yb - 0.1, yb + 0.8), 0, zb + 0.55)
    }

    // low range between the hall and the pavilion
    const xr = 36.2, ya = 12.2
    const F1 = wall(P, [xr, y0], [xr, ya], 0, 14.6, row(5, 0.6, 17, arch))
    if (detail) fbox(P, F1, 0, F1.L, 0, FLOOR, 0, 0.25, 'kb')
    const W2: Omit<Win, 's'> = { w: 1.3, h0: 9.35, h1: 11.7, bars: [1, 1], frame: P, fw: 0.16, hood: 0.35 }, W1: Omit<Win, 's'> = { w: 1.3, h0: 6.2, h1: 7.6, bars: [1, 0], frame: null, low: false }
    const two = (k: number, a: number, b: number) => [...row(k, a, b, W2), ...row(k, a, b, W1)]
    /** Court and outer fronts: plinth, jointed ground floor, sandstone band, cornice. */
    const dress = (F: Face, z: number, door?: [number, number]) => {
      if (detail) {
        for (const [a, b] of door ? [[0, door[0]], [door[1], F.L]] : [[0, F.L]]) fbox(P, F, a, b, 0, 5.7, 0, 0.16, 'kb'); fbox(P, F, 0, F.L, 8.0, 8.65, 0, 0.1, 'k')
          K.run(P, [[F.a[0], F.a[1]], [F.b[0], F.b[1]]], [[0, z - 1.4], [0.12, z - 1.36], [0.12, z - 1.2], [0, z - 1.16]])
      } else { panel(P, F, F.L / 2, F.L, 8, 8.65) }
    }
    dress(wall(P, [XC, 10], [XC, RI], 0, 15.3, two(5, 2.6, 18.2)), 15.3)
    // the long wing east: plain part, raised middle, plain part
    const xa = 67.5, xb = 90.3, xz = 109.9, zl = 15.3, zh = 17
    dress(wall(P, [XC, RI], [xa, RI], 0, zl, two(6, 0.2, 18.9)), zl)
    dress(wall(P, [xa, RY], [XC, RY], 0, zl, two(5, 0.4, 17.6)), zl)
    dress(wall(P, [xb, RI], [xz, RI], 0, zl, two(5, 0.4, 19.2)), zl)
    dress(wall(P, [xz, RY], [xb, RY], 0, zl, two(5, 0.4, 19.2)), zl)
    dress(wall(P, [xz, RI], [xz, RY], 0, zl, [...row(3, 1.2, 11.9, W1), { s: 6.55, w: 1.5, h0: 9.35, h1: 13, arch: true, bars: [1, 3], frame: P, fw: 0.3 }]), zl)
    // middle pavilion
    const ym = 42, yn = 27.6, mid = [...row(7, 0.6, 22.2, W2), ...row(7, 0.6, 22.2, { ...W2, h0: 13.9, h1: 14.9, hood: 0, bars: [1, 0], low: false }), ...row(7, 0.6, 22.2, W1).filter((_, i) => i !== 3), { s: 11.4, w: 1.9, h0: COURT, h1: 7.8, back: S, frame: P, bars: [1, 0] as [number, number] }]
    dress(wall(P, [xa, yn], [xb, yn], 0, zh, mid), zh, [10.1, 12.7])
    if (north) {
      const c = 11.4, sA = [-5.8, -2.9, 0, 2.9, 5.8].map((v) => c + v), F = wall(P, [xb, ym], [xa, ym], 0, zh, [...list(sA, { w: 1.75, h0: 9, h1: 12.9, arch: true, bars: [2, 4], frame: P, fw: 0.14 }), ...row(7, 0.6, 22.2, W1).filter((_, i) => i !== 3), { s: c, w: 2.3, h0: COURT, h1: 7.9, back: S, frame: P, fw: 0.3, bars: [0, 0] }])
      dress(F, zh, [9.9, 12.9])
      for (const s of sA) for (const g of [-1, 1]) panel(S, F, s + g * 1.2, 0.5, 9, 12.6, 0.1)
      if (detail) { K.run(P, [F.P(2.6, 0), F.P(20.2, 0)].map((p) => [p[0], p[1]]) as XY[], [[0, 14], [0.2, 14.1], [0.35, 14.35], [0, 14.42]]); for (const g of [-1, 1]) { const [x, y] = F.P(c + g * 1.6, 0, 0.45); column(P, x, y, 0.3, COURT - 0.5, 8, { n: 6, closed: true }); foot(P, x, y, 0.3, COURT - 0.5, 6) } }
    } else dress(wall(P, [xb, ym], [xa, ym], 0, zh, mid), zh, [10.1, 12.7])
    for (const [x, d] of [[xa, -1], [xb, 1]] as XY[]) { wall(P, d < 0 ? [x, ym] : [x, yn], d < 0 ? [x, yn] : [x, ym], 0, zh) }
    // eaves and roofs
    const eave = (l: XY[], z: number, closed = false) => { K.run(P, l, detail ? [[0, z - 0.75], [0.12, z - 0.6], [0.35, z - 0.2], [0.95, z]] : [[0, z - 0.7], [0.95, z]], { closed, ends: false }); gutter(S, l, z, 0.95, closed) }
    eave([[XC, 10], [XC, RI], [xa, RI]], zl); eave([[xa, RY], [XC, RY]], zl); eave([[xb, RI], [xz, RI], [xz, RY], [xb, RY]], zl); eave(rect(xa, xb, yn, ym), zh, true); eave([[xr, y0], [xr, ya]], 14.6)
    const g = 0.95 + OUT, m = detail ? 4 : 2, zr = 19.75
    rings(S, sweep([XC, xa, RI - g, RY + g, zl + LIP], [XC, xa, 34.3, 35.4, zr], 0.3, m), S, 'sn')
    // where it dies into the taller roofs only its upper part runs on, clear of their walls
    for (const [a, b, p] of [[44, XC, 0.3], [xa, 74, 0.3], [84, xb, 0.35]]) rings(S, sweep([a, b, RI - g, RY + g, zl + LIP], [a, b, 34.3, 35.4, zr], p, m - 1, 1 / m), S, 'sn')
    // the eaves stand out past the middle pavilion's walls: close their ends beside it
    if (detail) for (const [x, u] of [[xa, 1], [xb, -1]] as XY[]) for (const [y, q] of [[RI - g, 1], [RY + g, -1]] as XY[]) poly(P, [[x, y, zl + LIP], [x, y + 0.6 * q, zl + LIP + 0.28], [x, y + 0.6 * q, zl - 0.16], [x, y + 0.14 * q, zl]], [u, 0, 0])
    rings(S, sweep([xb, xz + g, RI - g, RY + g, zl + LIP], [xb, 104, 34.3, 35.4, zr], 0.35, m), S, 'sne')
    rings(S, sweep([XC - 0.4, XC + g, 8, 38, zl + LIP], [42.9, 42.95, 8, 38, zr], 0.3, m), null, 'e')
    rings(S, sweep([xr - g, xr + 1, 8, 38, 14.6 + LIP], [42.4, 42.95, 8, 38, zr], 0.3, m), S, 'w')
    rings(S, sweep([xa - g, xb + g, yn - g, ym + g, zh + LIP], [73.6, 84.2, 34, 35.6, 22.75], 0.5, detail ? 5 : 3))
    const sl = (y: number, top: number, z0: number, z1: number, p: number, z: number) => y + (top - y) * inset(z0, z1, p, z)
    const dy = sl(RI - g, 34.3, zl + LIP, zr, 0.3, 16.5), dz = sl(RY + g, 35.4, zl + LIP, zr, 0.3, 16.5)
    for (const x of detail ? [52.8, 56.6, 60.4, 64.2, 93, 96.6, 100.2, 103.8] : [54.5, 62, 98.3]) { dormer(x, dy - 0.1, 's', 16.4, 1.3, 1.25, detail ? 5 : 3.1, { tip: null }); dormer(x, dz + 0.1, 'n', 16.4, 1.3, 1.25, detail ? 5 : 3.1, { tip: null }) }
    if (detail) dormer(xz + g - (xz + g - 104) * inset(zl + LIP, zr, 0.35, 16.5) + 0.1, 34.85, 'e', 16.4, 1.3, 1.25, detail ? 5 : 3.1)
    const my = sl(yn - g, 34, zh + LIP, 22.75, 0.5, 18.4), mz = sl(ym + g, 35.6, zh + LIP, 22.75, 0.5, 18.4)
    for (const x of detail ? [72.6, 78.9, 85.2] : [74, 83.8]) { dormer(x, my - 0.1, 's', 18.3, 1.4, 1.35, 3); dormer(x, mz + 0.1, 'n', 18.3, 1.4, 1.35, 3) }
    for (const y of detail ? [16.5, 20.5, 24.5] : [20.5]) { dormer(XC + g - (XC + g - 42.95) * inset(zl + LIP, zr, 0.3, 16.5) + 0.1, y, 'e', 16.4, 1.3, 1.25, detail ? 5 : 3.1) }
    for (const y of detail ? [17.5, 23.5] : []) dormer(xr - g + (42.4 - xr + g) * inset(14.6 + LIP, zr, 0.3, 16.1) - 0.1, y, 'w', 16, 1.3, 1.25, detail ? 5 : 2.6)
    for (const y of detail ? [15.5, 21, 26.5] : []) lantern(42.7, y, 19.4, 21.9, 0.48)
    for (const x of detail ? [54, 60.5, 96, 101.6] : [57, 98]) lantern(x, 34.85, 19.4, 22, 0.5)
    if (detail) lantern(104, 34.85, 19.4, 22.6, 0.6)
    for (const x of [74.2, 83.6]) lantern(x, 34.8, 22.3, 24.9, 0.52)
    if (north) { // the chapel's copper belfry
      const bx = 78.9, by = 36.4
      prism(C, rect(bx - 1.5, bx + 1.5, by - 1.5, by + 1.5), 20.4, 23.2)
      rings(C, [[bx - 1.45, bx + 1.45, by - 1.45, by + 1.45, 22.95], [bx - 1.75, bx + 1.75, by - 1.75, by + 1.75, 23.1], [bx - 1.3, bx + 1.3, by - 1.3, by + 1.3, 23.5]])
      prism(S, rect(bx - 1.15, bx + 1.15, by - 1.15, by + 1.15), 23.4, 25.7)
      if (detail) for (const F of [face([bx - 1.15, by - 1.15], [bx + 1.15, by - 1.15]), face([bx + 1.15, by - 1.15], [bx + 1.15, by + 1.15]), face([bx + 1.15, by + 1.15], [bx - 1.15, by + 1.15]), face([bx - 1.15, by + 1.15], [bx - 1.15, by - 1.15])]) { for (const s of [0.18, 2.12]) fbox(C, F, s - 0.18, s + 0.18, 23.4, 25.7, 0, 0.1, 'ktb'); ring(C, F, archShape(1.15, 1.2, 23.75, 24.9, 6), archShape(1.15, 1.5, 23.6, 24.9, 6), 0.08) }
      lathe(C, bx, by, [[2.05, 25.6], [2, 25.75], [1.25, 26.25], [1.05, 26.8], [0.4, 27.3], [0.1, 27.9]], detail ? 8 : 4, { ph: Math.PI / 4, bottom: true })
      fbox(O, face([bx - 0.05, by], [bx + 0.05, by]), 0, 0.1, 27.8, 28.9, -0.05, 0.05); fbox(O, face([bx - 0.32, by], [bx + 0.32, by]), 0, 0.64, 28.35, 28.48, -0.05, 0.05)
    } else { // small copper cupola on the south wing
      rings(C, [[77.7, 80.1, 33.6, 36, 21.4], ...sweep([77.7, 80.1, 33.6, 36, 22.7], [78.5, 79.3, 34.4, 35.2, 23.9], 0.5, detail ? 3 : 1)]); prism(S, rect(78.45, 79.35, 34.35, 35.25), 23.8, 24.4); lathe(C, 78.9, 34.8, [[0.95, 24.35], [0.4, 24.8], [0.06, 25.3], [0, 26.2]], 4, { ph: Math.PI / 4, bottom: true })
    }
  }
  /** The domed hall's block between the halves. */
  function hall() {
    const x0 = 32.9, HY = 12.6, zc = 16.4, ze = 17.5
    const arch: Omit<Win, 's'> = { w: 1.75, h0: FLOOR + 0.05, h1: 12.1, arch: true, bars: [1, 3], frame: P, fw: 0.2 }
    const bays = [-9.15, -6.1, -3.05, 0, 3.05, 6.1, 9.15]
    const F = wall(P, [x0, HY], [x0, -HY], 0, zc, list(bays.map((v) => v + HY), arch))
    for (const m of [-1, 1]) wall(P, m > 0 ? [51, HY] : [x0, -HY], m > 0 ? [x0, HY] : [51, -HY], 0, zc)
    for (const y of [-11.95, ...(detail ? [-10.75, 10.75] : []), -7.62, -4.57, -1.52, 1.52, 4.57, 7.62, 11.95]) half3(P, F, HY - y, 0.5, 0.45, FLOOR - 0.02, zc - 0.2, 0.95)
    if (detail) for (const m of [-1, 1]) { column(P, x0 + 1, m * (HY + 0.3), 0.45, FLOOR - 0.02, zc - 0.2, { n: 8, capH: 0.95, closed: true }); foot(P, x0 + 1, m * (HY + 0.3), 0.45, FLOOR - 0.02, 8) }
    if (detail) for (const b of bays) ring(P, F, archShape(HY - b, 0.7, 13.8, 14, 6), archShape(HY - b, 1, 13.66, 14, 6), 0.06)
    prism(P, rect(x0 - 1.15, x0, -HY - 0.8, HY + 0.8), 0, FLOOR - 0.02)
    const ns = detail ? 5 : 1
    for (let k = 1; k <= ns; k++) prism(P, rect(x0 - 1.15 - k * (1.9 / ns), x0 - 1.15 - (k - 1) * (1.9 / ns), -HY + 0.4, HY - 0.4), 0, FLOOR - (k * 0.8) / (ns + 1))
    // entablature, then the attic with its two windows and the clock turret
    const l: XY[] = [[51, HY], [x0 - 0.3, HY], [x0 - 0.3, -HY], [51, -HY]]
    K.run(P, l, detail ? [[-0.3, zc - 0.22], [0.86, zc - 0.2], [0.9, zc + 0.02], [-0.02, zc + 0.12]] : [[0.3, zc - 0.3], [0.3, zc + 0.23]], { ends: detail })
    const all: XY[] = [[x0 - 0.3, -HY], [51, -HY], [51, HY], [x0 - 0.3, HY]]
    cove(P, all, zc - 0.05, ze, 1.2, { closed: true }); gutter(S, all, ze, 1.2)
    // court front: arched saloon windows, relief band, balcony on columns, plain ground floor
    const Fc = wall(P, [51, -HY], [51, HY], 0, zc, [...row(7, 0.9, 24.3, { w: 1.7, h0: 9.3, h1: 12.4, arch: true, bars: [1, 3], frame: P, fw: 0.18 }), ...row(7, 0.9, 24.3, { w: 1.25, h0: 6.2, h1: 7.6, bars: [1, 0], frame: null, low: false }).filter((_, i) => i < 2 || i > 4), ...row(3, 7.7, 17.5, { w: 1.4, h0: COURT, h1: 7.6, back: S, frame: P, bars: [1, 0] })])
    if (detail) { for (const [a, b] of [[0, 7.6], [17.6, Fc.L]]) fbox(P, Fc, a, b, 0, 5.7, 0, 0.16, 'kb'); fbox(P, Fc, 0, Fc.L, 8, 8.65, 0, 0.1, 'k') } else { panel(P, Fc, Fc.L / 2, Fc.L, 8, 8.65) }
    panel(T, Fc, Fc.L / 2, 17.5, 14, 14.9, 0.08)
    fbox(P, Fc, 7.9, 17.3, 8.65, 8.9, 0, 1.6, 'k'); if (detail) for (const s of [8.4, 11.2, 14, 16.8]) { const [x, y] = Fc.P(s, 0, 1.25); column(P, x, y, 0.32, COURT - 0.6, 8.68, { n: 6 }); foot(P, x, y, 0.32, COURT - 0.6, 6) }
    railing(S, [[51.1, -4.65], [52.5, -4.65], [52.5, 4.65], [51.1, 4.65]], 8.9, 0.9, { low: false })
    const FA = wall(P, [x0 - 0.1, 8.7], [x0 - 0.1, -8.7], ze - 0.2, 21, list([3.2, 14.2], { w: 1.2, h0: 18.7, h1: 20.1, arch: true, frame: P, low: false }))
    for (const m of [-1, 1]) wall(P, m > 0 ? [42, 8.7] : [x0 - 0.1, -8.7], m > 0 ? [x0 - 0.1, 8.7] : [42, -8.7], ze - 0.2, 21)
    K.run(P, [[40, 8.7], [x0 - 0.1, 8.7], [x0 - 0.1, -8.7], [40, -8.7]], [[0, 20.9], [0.3, 21.05], [0.42, 21.35], [-0.1, 21.4]], { ends: false }); cap(S, rect(x0 - 0.1, 42, -8.7, 8.7), 21.36)
    if (detail) { ring(P, FA, archShape(8.7, 1.5, 18.6, 19.4, 6), archShape(8.7, 1.8, 18.45, 19.4, 6), 0.07) }
    // roof to its railed platform
    const e = 1.2 + OUT, B0: Box = [x0 - 0.3 - e, 51 + e, -HY - e, HY + e, ze + LIP], B1: Box = [36.6, 47, -7.8, 7.8, 25.05]
    rings(S, sweep(B0, B1, 0.4, detail ? 5 : 3))
    railing(P, [[36.8, -7.6], [46.8, -7.6], [46.8, 7.6], [36.8, 7.6], [36.8, -7.6]], 25.05, 0.95, { low: false })
    prism(P, rect(40.9, 42.7, -0.9, 0.9), 25, 25.7, { top: null }); rings(S, [[40.7, 42.9, -1.1, 1.1, 25.65], [41.7, 41.9, -0.1, 0.1, 26.4]])
    const q = inset(B0[4], B1[4], 0.4, 18.9), xd = B0[1] - q * (B0[1] - B1[1]) + 0.1
    for (const y of detail ? [-6.2, 0, 6.2] : [-4, 4]) dormer(xd, y, 'e', 18.8, 1.5, 1.4, 3)
    if (detail) for (const m of [-1, 1]) dormer(43, m * (B0[3] - q * (B0[3] - B1[3]) + 0.1), m > 0 ? 'n' : 's', 18.8, 1.5, 1.4, 3)
    // clock turret
    const cx = 34.6, r = 1.4
    prism(P, rect(cx - r, cx + r, -r, r), 21, 28.2)
    if (!detail) { const Fk = face([cx - r, r], [cx - r, -r]); fpoly(S, Fk, Array.from({ length: 6 }, (_, i): XY => [r + 0.72 * Math.cos((Math.PI * i) / 3), 25 + 0.72 * Math.sin((Math.PI * i) / 3)]), 0.06); panel(S, Fk, r, 0.9, 26.2, 27.5) } else for (const Fk of [face([cx - r, r], [cx - r, -r]), face([cx - r, -r], [cx + r, -r]), face([cx + r, r], [cx - r, r]), face([cx + r, -r], [cx + r, r])]) {
      const disc = Array.from({ length: detail ? 14 : 8 }, (_, i): XY => { const a = (2 * Math.PI * i) / (detail ? 14 : 8); return [r + 0.72 * Math.cos(a), 25 + 0.72 * Math.sin(a)] })
      fpoly(S, Fk, disc, 0.06); fpoly(P, Fk, disc.map(([s, h]): XY => [r + (s - r) * 0.8, 25 + (h - 25) * 0.8]), 0.11)
      panel(S, Fk, r, 0.9, 26.2, 27.5); panel(S, Fk, r, 0.9, 22.4, 23.8)
      if (detail) { fbox(S, Fk, r - 0.04, r + 0.04, 24.95, 25.45, 0.1, 0.16); fbox(S, Fk, r, r + 0.36, 24.96, 25.04, 0.1, 0.16) }
    }
    K.run(P, rect(cx - r, cx + r, -r, r), [[0, 27.9], [0.3, 28.1], [0.36, 28.35], [-0.1, 28.4]], { closed: true })
    poly(S, rect(cx - r - 0.55, cx + r + 0.55, -r - 0.55, r + 0.55).map(([a, b]: XY): V3 => [a, b, 28.28]), [0, 0, -1])
    rings(S, sweep([cx - r - 0.55, cx + r + 0.55, -r - 0.55, r + 0.55, 28.28], [cx - 0.12, cx + 0.12, -0.12, 0.12, 30.7], 0.6, detail ? 5 : 2))
    lathe(O, cx, 0, [[0.12, 30.5], [0.08, 30.9], [0.24, 31.2], [0.07, 31.5], [0, 32.4]], detail ? 6 : 4); if (detail) fbox(O, face([cx, 0.5], [cx, -0.5]), 0, 1, 31.7, 32.1, -0.05, 0.05)
  }
  /** Quarter-circle gallery from the Neues Palais to the Bergpalais or Wasserpalais wing (model frame). */
  function gallery(inn: XY[], out: XY[]) {
    if (ringArea([...inn, ...[...out].reverse()]) < 0) { inn = [...inn].reverse(); out = [...out].reverse() }
    const z1 = 13.2
    const pick = (l: XY[]) => (detail ? l : l.filter((_, i) => i % 2 === 0 || i === l.length - 1))
    const a = pick(inn), b = pick(out)
    for (const l of [a, [...b].reverse()]) for (let i = 0; i < l.length - 1; i++) {
      const L = hyp(l[i + 1][0] - l[i][0], l[i + 1][1] - l[i][1]), n = Math.max(1, Math.round(L / (detail ? 4 : 5.5)))
      const F = wall(P, l[i], l[i + 1], 0, z1, L < 2.2 ? [] : row(n, 0, L, { w: Math.min(1.7, (L / n) * 0.5), h0: FLOOR + 0.2, h1: 11.5, arch: true, cut: false, bars: [1, 1], frame: P, fw: 0.3 }))
      if (detail) fbox(P, F, 0, L, 0, FLOOR - 0.1, 0, 0.14, 'kb')
      if (detail) fbox(S, F, 0.05, 1.1, z1 + 0.1, z1 + 1.1, -0.62, -0.08, 'b')
      if (detail) railing(S, [F.P(1.05, 0, -0.35), F.P(L, 0, -0.35)].map((p) => [p[0], p[1]]) as XY[], z1 + 0.12, 0.9)
    }
    cap(P, [...a, ...[...b].reverse()], z1)
    if (detail) for (const l of [a, [...b].reverse()]) K.run(P, l, [[0, z1 - 0.3], [0.25, z1 - 0.1], [0.25, z1 + 0.12], [-0.7, z1 + 0.12]], { ends: false })
  }

  const WD = 40.85, BD = 43.8
  tally('Wasserpalais', () => {
    at(-54, -74.9, 1, -1, WD, () => { palace({ g: PLAZA, cluster: 3, river: true }); riverTerrace() })
    at(-129.75, -63.85, 1, -1, WD, () => wing(C, COURT, true)); at(22.2, -63.85, -1, -1, WD, () => wing(C, COURT, true))
    at(0, 0, 1, 1, WD, () => {
      bow([[-94.2, -74.8], [-93, -76.8], [-91.2, -78.9], [-89, -80.7], [-84, -82]], -73.6); bow([[-23.9, -82], [-20.3, -80.8], [-17.6, -78.9], [-15.6, -76.8], [-14.4, -74.8]], -73.6)
    })
  })
  tally('water stairs', () => at(0, 0, 1, 1, WD, quay))
  tally('Bergpalais', () => {
    at(-58, 72.95, 1, 1, BD, () => { palace({ g: 7, cluster: 2, river: false }); parkTerrace() })
    at(-133.7, 62.1, 1, 1, BD, () => wing(S, 7, false)); at(18.9, 62.2, -1, 1, BD, () => wing(C, 7, false))
    at(0, 0, 1, 1, BD, () => { conservatory(-97.8, -88.35); conservatory(-27.65, -18.1) })
  })
  tally('Neues Palais', () => { at(0, -1.1, 1, 1, BEARING, () => { hall(); half(true) }); at(0, -1.1, 1, -1, BEARING, () => half(false)) })
  const arcs = (c: XY, r: number, a0: number, a1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i): XY => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] })
  tally('galleries', () => {
    gallery([[15.7, 62.4], ...arcs([34.6, 56], 19.3, 182, 268, 5), [35.5, 36.7]], [[19.5, 62.4], ...arcs([34.6, 56], 15.7, 182, 268, 5), [35.5, 40.3]])
    gallery([[35.8, -39], ...arcs([35, -58], 19, 92, 178, 5), [16.2, -64.2]].reverse() as XY[], [[35.8, -42.6], ...arcs([35, -58], 15.4, 92, 178, 5), [19.9, -64.2]].reverse() as XY[])
  })
  return [
    { part: O, material: finish('ochre-stucco', 0xdcb67e) },
    { part: P, material: finish('pale-plaster', 0xe9e0cf) },
    { part: T, material: finish('painted-red', 0xa9543c) },
    { part: S, material: finish('slate-roof', 0x6d7178) },
    { part: C, material: finish('patina', 0x9cbaa6) },
    { part: W, material: PALETTE.window },
  ]
}
for (const detail of [false, true]) writeModel(`models/dresden-schloss-pillnitz${detail ? '.detail' : ''}.glb`, 'Schloss Pillnitz', build(detail))
