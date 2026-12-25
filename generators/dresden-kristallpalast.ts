/**
 * Ufa-Kristallpalast (Cineplex), Dresden. Coop Himmelb(l)au, 1998: a leaning, faceted glass foyer
 * against two raw concrete blocks of cinemas, with folded screens of metal mesh hung in front of the
 * street side.
 *
 * Plan frame: x along St. Petersburger Strasse (north-east), y away from it (north-west), before the
 * bearing of 308.27 deg. Heights in the code are metres above 114.0 m a.s.l.; `G` lifts them onto the
 * lowest map terrain under the footprint (y = 0). The pavement around it lies at 0.7 to 1.2.
 *
 * Sources
 * - OSM way/379553581 and its parts (ODbL).
 * - GeoSN DOM1 and DOP20 (DL-DE-BY-2.0). LoD2 was not used: its outline is off by up to 14 m here.
 * - Commons and Panoramax photos, titles and licences in the catalog entry.
 *
 * Measured: every corner of the crystal, of both blocks and of the screens. Ten photos were resected
 *   together with OSM and DOM1; the corners come back within a few pixels, about 0.3 m. The glass
 *   facets came out flat to 0.13 m. Also from rays through the photos: canopy, poster band, letters,
 *   south-west stair, rows (2.09 m) and posts (2.35 m) of the grids.
 * Estimated: the stairs' inner sides, the low side of the crystal towards the smaller block (no photo
 *   shows it, only orthophoto and DOM1), depth of the ground floor, the inside: the folded concrete
 *   tower, lift, stairs, gallery, hanging double cone and red canvases stand about where night photos show them;
 *   how the flights and landings join up is inferred.
 * Simplified: the mesh is drawn solid, so of the stairs behind it only one plain flight is there; posters are plain colour
 *   fields, since they change; the kink in the south-west glass is left out.
 */
import { Part, type V3 } from './mesh'
import { strokes, type Pt } from './lettering'
import { finish } from './palette'
import { poly, triangulate, writeModel, type XY } from './dresden-semperoper'

const G = 0.6
const Z0 = -G
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]

// ---------------------------------------------------------------- the crystal's corners
const P1: V3 = [-9.5, 21.7, 32.3], P2: V3 = [-14.6, 24, 30.4], P3: V3 = [4.9, 8.5, 31.9]
const RV: V3 = [-17.2, 19.2, 26.8], K: V3 = [-30.7, 2.5, 27.3], KB: V3 = [-23.3, 2.4, 8.1]
const V: V3 = [-5.4, 27.3, 13.3], V2: V3 = [-6.2, 24.8, 9.8], D: V3 = [12.2, 26.4, 0.75], N0: V3 = [15.4, 25.4, 0.75]
const E: V3 = [24.6, 11.4, 6.8], E0: V3 = [25, 11.3, 0.75], W0: V3 = [-0.8, 19.5, 0.75]
const F: V3 = [1.2, 4, 26.6], C3: V3 = [3, 2.5, 26.6], S1: V3 = [-18.2, 3.2, 8.3], S2: V3 = [-0.8, 19.5, 9.4]
const H1: V3 = [20, 7, 0.75], H2: V3 = [11.8, 2.55, 0.75], H3: V3 = [3, 2.55, 15.9]
const AY = -16.1, BY = 2.5

export function build(hi: boolean) {
  const C = new Part(), M = new Part(), S = new Part(), L = new Part(), B = new Part(), R = new Part()

  /** A closed bar of triangular section lying on a face with normal n. */
  const rib = (p: Part, a: V3, b: V3, n: V3, w: number, h: number) => {
    const d = unit(add(b, a, -1)), s = unit(crs(d, n)), i = p === M ? -0.015 : -0.08 // backs of crossing bars must not share a plane
    const q = (c: V3): V3[] => [add(add(c, s, -w / 2), n, i), add(add(c, s, w / 2), n, i), add(c, n, h)]
    const A = q(a), Z = q(b), mid = (k: number, l: number): V3 => add(add(A[k], A[l]), add(A[0], add(A[1], A[2])), -2 / 3)
    for (const [k, l] of [[0, 1], [1, 2], [2, 0]]) poly(p, [A[k], A[l], Z[l], Z[k]], mid(k, l))
    poly(p, A, neg(d)); poly(p, Z, d)
  }
  /** A square bar between two points. */
  const bar = (p: Part, a: V3, b: V3, w: number, h = w, up: V3 = [0, 0, 1]) => {
    const d = unit(add(b, a, -1)); if (Math.abs(dot(d, up)) > 0.98) up = [1, 0, 0]
    const s = unit(crs(d, up)), t = unit(crs(s, d))
    const q = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]: number[]) => add(add(c, s, (i * w) / 2), t, (j * h) / 2))
    const A = q(a), Z = q(b), n = [neg(t), s, t, neg(s)]
    for (let k = 0; k < 4; k++) poly(p, [A[k], A[(k + 1) % 4], Z[(k + 1) % 4], Z[k]], n[k])
    poly(p, A, neg(d)); poly(p, Z, d)
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, f = 'nsewtb') => {
    if (f.includes('s')) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (f.includes('n')) poly(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (f.includes('w')) poly(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (f.includes('e')) poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (f.includes('t')) poly(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
    if (f.includes('b')) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  /** A flat polygon with any outline, standing on a line in plan: (u, z) to space by `at`. */
  const sheet = (p: Part, ring: XY[], at: (q: XY) => V3, n: V3) => { for (const t of triangulate(ring)) poly(p, t.map(at), n) }
  /** A folded solid: a side outline swept from `a` to `b`. */
  const extrude = (p: Part, ring: XY[], a: (q: XY) => V3, b: (q: XY) => V3) => {
    const o = add(b(ring[0]), a(ring[0]), -1)
    sheet(p, ring, a, neg(o)); sheet(p, ring, b, o)
    const cw = ring.reduce((s: number, q: XY, i: number) => { const r = ring[(i + 1) % ring.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0) < 0
    ring.forEach((q: XY, i: number) => {
      const r = ring[(i + 1) % ring.length], n: XY = cw ? [q[1] - r[1], r[0] - q[0]] : [r[1] - q[1], q[0] - r[0]]
      poly(p, [a(q), a(r), b(r), b(q)], add(a([q[0] + n[0], q[1] + n[1]]), a(q), -1))
    })
  }
  /** Concrete with the joints of its formwork: a quad a b c d (a-b below, d-c above). */
  const cast = (a: V3, b: V3, c: V3, d: V3, n: V3, rows: number[], cols: number) => {
    if (!hi) { poly(C, [a, b, c, d], n); return }
    const hgt = Math.hypot(...add(d, a, -1)), wid = Math.hypot(...add(b, a, -1)), jt = 0.02 / hgt, ju = 0.02 / wid
    const at = (u: number, v: number) => mix(mix(a, b, u), mix(d, c, u), v)
    const vs = [0, ...rows, 1]
    for (let r = 0; r + 1 < vs.length; r++) {
      const v0 = vs[r] + (r ? jt : 0), v1 = vs[r + 1] - (r + 2 < vs.length ? jt : 0)
      for (let k = 0; k < cols; k++) {
        const u0 = k / cols + (k ? ju : 0), u1 = (k + 1) / cols - (k + 1 < cols ? ju : 0)
        poly(C, [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], n)
        if (k + 1 < cols) poly(S, [at(u1, v0), at(u1 + 2 * ju, v0), at(u1 + 2 * ju, v1), at(u1, v1)], n)
      }
      if (r + 2 < vs.length) poly(M, [at(0, v1), at(1, v1), at(1, v1 + 2 * jt), at(0, v1 + 2 * jt)], n)
    }
  }
  /** Part of the line o + t d inside a convex polygon with normal n. */
  const clip = (ring: V3[], n: V3, o: V3, d: V3): [V3, V3] | null => {
    let lo = -1e9, hi_ = 1e9
    const c = ring.reduce((s: V3, q: V3) => add(s, q, 1 / ring.length), [0, 0, 0] as V3)
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], e = add(ring[(i + 1) % ring.length], a, -1); let m = crs(n, e); if (dot(m, add(c, a, -1)) < 0) m = neg(m)
      const f0 = dot(m, add(o, a, -1)), f1 = dot(m, d)
      if (Math.abs(f1) < 1e-9) { if (f0 < 0) return null; continue }
      const t = -f0 / f1; if (f1 > 0) lo = Math.max(lo, t); else hi_ = Math.min(hi_, t)
    }
    return hi_ - lo > 1.6 ? [add(o, d, lo), add(o, d, hi_)] : null
  }
  const out = (ring: V3[], away: V3): V3 => {
    let n: V3 = [0, 0, 0]
    ring.forEach((a: V3, i: number) => { const b = ring[(i + 1) % ring.length]; n = add(n, crs(a, b)) })
    n = unit(n); return dot(n, away) < 0 ? neg(n) : n
  }
  /** Glass pane with its bars: level rails at every row, posts along `dir` at a pitch. */
  const LEV = Array.from({ length: 16 }, (_: unknown, i: number) => 32 - i * 2.09)
  const glaze = (ring: V3[], away: V3, dir: V3, from: V3, pitch: number, o: { levels?: number[]; w?: number; heavy?: boolean } = {}) => {
    const n = out(ring, away), w = o.w ?? 0.13
    for (let i = 1; i + 1 < ring.length; i++) poly(L, [ring[0], ring[i], ring[i + 1]], n)
    const level = unit(crs([0, 0, 1], n)), up = unit(crs(n, level)), k = hi ? 1 : 2
    const org = ring[0];
    (o.levels ?? LEV).forEach((z: number, i: number) => {
      if (!hi && i % 3) return
      const seg = clip(ring, n, add(org, up, (z - org[2]) / up[2]), level), bold = o.heavy !== false && i % 3 === 0
      if (seg) rib(M, seg[0], seg[1], n, bold ? 0.2 : 0.1, bold ? 0.16 : 0.09)
    })
    const d = unit(add(dir, n, -dot(dir, n))), side = unit(crs(n, d))
    for (let i = -40; i <= 40; i++) {
      if (i % k || (i === 0 && from === P1)) continue // the edge itself has a heavier bar
      const seg = clip(ring, n, add(from, side, i * pitch), d); if (seg) rib(S, seg[0], seg[1], n, hi ? w : 0.18, 0.12)
    }
  }

  // ---------------------------------------------------------------- crystal: glass
  const lean = add(P1, N0, -1)
  glaze([P1, P3, E, N0], [1, 1, 0], lean, P1, 1.5)
  glaze([P1, N0, D, V, P2], [0, 1, 0], lean, P1, 1.5)
  for (const f of [[RV, P2, V, V2, KB], [RV, KB, K]] as V3[][]) glaze(f, [-1, 0, 0], add(K, KB, -1), K, 1.5)
  glaze([V, D, W0, V2], [-0.4, 0.2, -1], add(V, D, -1), V, 1.45, { heavy: false, w: 0.2, levels: LEV.filter((_: number, i: number) => i % 2 === 0) })
  glaze([E, E0, N0], [1, 1, 0], [0.12, 0, 1], E, 1.7, { heavy: false })
  glaze([P3, E, H1, H2, H3], [1, -1, 0], add(P3, E, -1), P3, 1.6)
  glaze([E, E0, H1], [1, -1, 0], [0, 0, 1], E, 1.7, { heavy: false })
  glaze([P3, H3, C3], [1, -1, 0], [0, 0, 1], P3, 1.6)
  // storefront under the overhang, and the glass gore beside it
  glaze([W0, [S1[0], S1[1], 0.75], S1, S2], [-1, 1, 0], [0, 0, 1], W0, 1.7, { heavy: false, levels: [2.9, 5.1, 7.1] })
  poly(L, [V2, W0, S2], [-1, 0.2, 0])
  // soffit
  poly(S, [V2, KB, S1], [0, 0, -1]); poly(S, [V2, S1, S2], [0, 0, -1])
  // edges
  const w = hi ? 0.3 : 0.5
  for (const [a, b] of [[P1, P3], [P1, P2], [P1, N0], [P3, E], [E, N0], [P2, V], [V, D], [V, V2], [V2, KB], [K, KB], [K, RV], [RV, P2], [E, E0], [P3, F], [F, C3], [V2, W0]] as Array<[V3, V3]>)
    bar(a === K && b === KB ? S : M, a, b, a === K && b === KB ? 0.5 : w)

  // ---------------------------------------------------------------- crystal: roof
  // the raised skylight: pale panes with double white bars above, slats below
  for (const ring of [[P1, P3, F, RV], [P1, RV, P2]] as V3[][]) {
    const n = out(ring, [0, 0, 1]), lo = ring.map((q: V3) => add(q, n, -0.25))
    for (let i = 1; i + 1 < ring.length; i++) { poly(S, [ring[0], ring[i], ring[i + 1]], n); poly(M, [lo[0], lo[i], lo[i + 1]], neg(n)) }
  }
  {
    // glass fields between the bars, laid over the white frame
    const nc = hi ? 14 : 7, nr = hi ? 9 : 4, ring: V3[] = [P1, P3, F, RV], n = out(ring, [0, 0, 1])
    const at = (u: number, v: number) => add(mix(mix(P1, P3, u), mix(RV, F, u), v), n, 0.09)
    const g = hi ? 0.1 : 0.12
    for (let c = 0; c < nc; c++) for (let r = 0; r < nr; r++)
      poly(L, [at((c + g) / nc, (r + g) / nr), at((c + 1 - g) / nc, (r + g) / nr), at((c + 1 - g) / nc, (r + 1 - g) / nr), at((c + g) / nc, (r + 1 - g) / nr)], n)
    const t = out([P1, RV, P2], [0, 0, 1]), at2 = (u: number, v: number) => add(mix(P2, mix(P1, RV, u), v), t, 0.09), m = hi ? 5 : 3
    for (let c = 0; c < m; c++) for (let r = hi ? 1 : 0; r < 2 * (hi ? 1 : 0) + 2; r++) {
      const q = 2 * (hi ? 1 : 0) + 2, a = 0.12
      poly(L, [at2((c + a) / m, (r + a) / q), at2((c + 1 - a) / m, (r + a) / q), at2((c + 1 - a) / m, (r + 1 - a) / q), at2((c + a) / m, (r + 1 - a) / q)], t)
    }
  }
  // flat part and its step over the concrete roof
  const KS: V3 = [K[0], BY, K[2]]
  for (const z of [0, -0.3]) for (const t of [[KS, C3, F], [KS, F, RV]] as V3[][]) poly(z ? M : S, t.map((q: V3) => add(q, [0, 0, z])), [0, 0, z ? -1 : 1])
  poly(S, [KS, add(KS, [0, 0, -0.3]), add(RV, [0, 0, -0.3]), RV], [-1, 0.6, 0])
  poly(S, [[KS[0], BY, 25.4], [KS[0], BY + 0.09, 25.4], add(KS, [0, 0.09, 0]), KS], [-1, 0, 0])
  for (const y of [0, 0.09]) poly(S, [[KS[0], KS[1] + y, 25.4], [C3[0], KS[1] + y, 25.4], [C3[0], KS[1] + y, C3[2] - y * 2], [KS[0], KS[1] + y, KS[2] - y * 2]], [0, y ? 1 : -1, 0])
  poly(M, [C3, F, P3], [0.6, -0.6, 0.3])
  if (hi) { const n = neg(out([P1, P3, F, RV], [0, 0, 1])); for (let i = 1; i < 16; i++) rib(S, add(mix(P1, RV, i / 16), n, 0.27), add(mix(P3, F, i / 16), n, 0.27), n, 0.22, 0.1) }

  // ---------------------------------------------------------------- plinth and floor of the foyer
  {
    const base: XY[] = [[D[0], D[1]], [W0[0], W0[1]], [S1[0], S1[1]], [S1[0], 2], [12, 2], [H1[0], H1[1]], [E0[0], E0[1]], [N0[0], N0[1]]]
    const c: XY = [5, 12], ring = base.map((q: XY): XY => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [q[0] + ((q[0] - c[0]) / l) * 0.35, q[1] + ((q[1] - c[1]) / l) * 0.35] })
    sheet(C, ring, (q: XY): V3 => [q[0], q[1], 0.95], [0, 0, 1])
    ring.forEach((q: XY, i: number) => { const r = ring[(i + 1) % ring.length]; if (i !== 3) poly(C, [[q[0], q[1], Z0], [r[0], r[1], Z0], [r[0], r[1], 0.95], [q[0], q[1], 0.95]], [(q[0] + r[0]) / 2 - c[0], (q[1] + r[1]) / 2 - c[1], 0]) })
  }

  // ---------------------------------------------------------------- inside the crystal
  box(C, -4.6, -1.6, 9.5, 12.5, 0.8, 27.2, 'nsew') // lift tower
  {
    // The folded concrete tower the landings are fixed to. Its back edge leans clear of the glass, which meets the
    // smaller block along H2-H3. Rings of west-back, east-back, east-front, west-front from the floor up.
    const YF = 6.9, tower = ([[0.8, 7, 6.6], [9, 5.4, 7.4], [14, 3, 5.6], [21.5, -1.1, 6.2]] as V3[]).map(([z, b, f]: V3): V3[] => [[-1.7, 2.4, z], [b, 2.4, z], [f, YF, z], [-0.5, YF, z]])
    for (let k = 0; k + 1 < tower.length; k++) for (const [a, n] of [[1, [1, -0.8, 0]], [2, [0, 1, 0]], [3, [-1, 0.2, 0]]] as Array<[number, V3]>) {
      const b = (a + 1) % 4, q = [tower[k][a], tower[k][b], tower[k + 1][b], tower[k + 1][a]]
      if (a === 1) { poly(C, [q[0], q[1], q[2]], n); poly(C, [q[0], q[2], q[3]], n) } else poly(C, q, n)
    }
    poly(C, tower[3], [0, 0, 1])
    // red canvases, flat on the tower's front and on the back wall
    const red = (y: number, ring: XY[]) => poly(R, ring.map(([x, z]: XY): V3 => [x, y, z]), [0, 1, 0])
    red(YF + 0.06, [[0.6, 9.4], [4.4, 9.4], [4.4, 14.6], [0.6, 14.6]])
    if (hi) { red(YF + 0.06, [[1.2, 17.4], [4.6, 17.4], [5, 21], [1.8, 21]]); red(2.46, [[-14.4, 17.6], [-10.6, 17.6], [-11.2, 23], [-13.6, 24]]) }

    // Stairs with solid parapets. Each flight ends flush on a landing, each landing sits on the concrete.
    const T = 0.14, PH = 1.05, SL = 0.32
    /** A flight along x from (x0, z0) up to (x1, z1) between y0 and y1. */
    const flight = (x0: number, z0: number, x1: number, z1: number, y0: number, y1: number) => {
      const g = Math.sign(x1 - x0), side: XY[] = [[x0, z0 - SL], [x1, z1 - SL], [x1, z1 + PH], [x0, z0 + PH]]
      if (!hi) { // one beam as deep as slab and parapets
        for (const [y, n] of [[y0, -1], [y1, 1]]) poly(S, side.map(([x, z]: XY): V3 => [x, y, z]), [0, n, 0])
        for (const [h, n] of [[-SL, -1], [PH, 1]]) poly(S, [[x0, y0, z0 + h], [x1, y0, z1 + h], [x1, y1, z1 + h], [x0, y1, z0 + h]], [0, 0, n])
        return
      }
      for (const y of [y0, y1 - T]) extrude(S, side, ([x, z]: XY): V3 => [x, y, z], ([x, z]: XY): V3 => [x, y + T, z])
      poly(C, [[x0, y0, z0 - SL], [x1, y0, z1 - SL], [x1, y1, z1 - SL], [x0, y1, z0 - SL]], [0, 0, -1])
      const n = Math.round((z1 - z0) / 0.36), dx = (x1 - x0) / n, dz = (z1 - z0) / n
      for (let k = 0; k < n; k++) {
        const x = x0 + k * dx, z = z0 + (k + 1) * dz
        poly(C, [[x, y0 + T, z], [x + dx, y0 + T, z], [x + dx, y1 - T, z], [x, y1 - T, z]], [0, 0, 1]); poly(C, [[x, y0 + T, z - dz], [x, y1 - T, z - dz], [x, y1 - T, z], [x, y0 + T, z]], [-g, 0, 0])
      }
    }
    /** A landing slab with parapets along the given stretches of its rim, each `[x0, y0, x1, y1]` along one axis. */
    const landing = (x0: number, x1: number, y0: number, y1: number, z: number, rails: number[][]) => {
      box(C, x0, x1, y0, y1, z - SL, z)
      for (const [a, b, c, d] of rails) {
        if (hi) box(S, a, c === a ? a + T : c, b, d === b ? b + T : d, z - SL - 0.02, z + PH)
        else for (const n of [-1, 1]) poly(S, [[a, b, z - SL], [c, d, z - SL], [c, d, z + PH], [a, b, z + PH]], a === c ? [n, 0, 0] : [0, n, 0])
      }
    }
    // From the foyer to the first landing before the tower, on past the lift to the second one over the soffit,
    // back between lift and tower to the third; a gallery along the back wall at the same level.
    const ya = 13.2, yb = 15.4, yc = 6.95, yd = 9.15
    flight(13.4, 0.95, 5.8, 5, ya, yb); landing(3.4, 5.8, YF, yb, 5, [[3.4, YF, 3.4, ya], [5.8 - T, YF, 5.8 - T, ya], [3.4, yb - T, 5.8, yb - T]])
    flight(3.4, 5, -6.8, 10, ya, yb); landing(-9.2, -6.8, 2.4, yb, 10, [[-9.2, 2.4, -9.2, yb], [-9.2, yb - T, -6.8, yb - T], [-6.8 - T, 2.4, -6.8 - T, yc]])
    landing(-6.8, -4.6, 9.7, 12.3, 10, hi ? [[-6.8, 9.7, -4.6, 9.7], [-6.8, 12.3 - T, -4.6, 12.3 - T]] : []) // to the lift
    flight(-6.8, 10, 1.6, 16, yc, yd); landing(1.6, 5.2, YF, yd, 16, [[1.6, yd - T, 5.2, yd - T], [5.2 - T, YF, 5.2 - T, yd]])
    landing(-15, -1.6, 2.4, 4.7, 16, [[-15, 4.7 - T, -1.6, 4.7 - T], [-15, 2.4, -15, 4.7]])
    // raking props under the long flight and the second landing
    if (hi) for (const [a, b] of [[[3.2, 17.4, 0.95], [1, 14.6, 5.8]], [[3.2, 17.4, 0.95], [-3, 14.6, 7.75]], [[-7, 11, 0.95], [-8, 14, 9.7]], [[-7, 11, 0.95], [-8, 7, 9.7]]] as Array<[V3, V3]>) bar(S, a, b, 0.26)
    // the hanging double cone: two rings, a platform and cables
    const ring = (c: V3, r: number, t: number) => { const n = hi ? 16 : 8, q = (i: number): V3 => [c[0] + r * Math.cos((i / n) * 2 * Math.PI), c[1] + r * Math.sin((i / n) * 2 * Math.PI), c[2]]; for (let i = 0; i < n; i++) bar(S, q(i), q(i + 1), t) }
    const cx = -8, cy = 17.5; ring([cx, cy, 20.2], 3.1, 0.2); ring([cx, cy, 13.6], 2.2, 0.2)
    const nn = hi ? 10 : 4
    for (let i = 0; i < nn; i++) { const t = (i / nn) * 2 * Math.PI; bar(S, [cx + 3.1 * Math.cos(t), cy + 3.1 * Math.sin(t), 20.2], [cx + 2.2 * Math.cos(t + Math.PI * 0.8), cy + 2.2 * Math.sin(t + Math.PI * 0.8), 13.6], hi ? 0.07 : 0.12) }
    for (let i = 0; i < 3; i++) { const t = (i / 3) * 2 * Math.PI; bar(S, [cx + 3.1 * Math.cos(t), cy + 3.1 * Math.sin(t), 20.2], [cx + 0.6 * Math.cos(t), cy + 0.6 * Math.sin(t), 27.2], 0.08) }
    // steel lattice behind the two big faces
    if (hi) for (const [a, b, c, d, away] of [[P1, P3, E, N0, [1, 1, 0]], [P1, P2, V, D, [0, 1, 0]]] as Array<[V3, V3, V3, V3, V3]>) {
      const n = out([a, b, c, d], away), at = (u: number, v: number) => add(mix(mix(a, b, u), mix(d, c, u), v), n, -1.15)
      const us = a === P1 && b === P3 ? [0.02, 0.25, 0.5, 0.75, 0.97] : [0.45, 0.93], m = 6
      us.forEach((u: number, i: number) => {
        for (let k = 0; k < m; k++) {
          bar(S, at(u, 0.03 + (k / m) * 0.92), at(u, 0.03 + ((k + 1) / m) * 0.92), 0.2)
          if (i) { bar(S, at(us[i - 1], 0.03 + (k / m) * 0.92), at(u, 0.03 + (k / m) * 0.92), 0.16); bar(S, at(us[i - 1], 0.03 + ((k + (i % 2)) / m) * 0.92), at(u, 0.03 + ((k + 1 - (i % 2)) / m) * 0.92), 0.12) }
        }
      })
    }
  }

  // ---------------------------------------------------------------- entrance funnel
  {
    const TL: V3 = [20.8, 18.9, 8.8], TR: V3 = [13.4, 24.7, 8.7], TI: V3 = [11.4, 21.4, 8.2], TB: V3 = [18.4, 13.4, 8.9]
    const BL: V3 = [18.7, 19.9, 6], BR: V3 = [15.6, 20.9, 5.9], BI: V3 = [13, 18.5, 6], BB: V3 = [17, 14.5, 6]
    /** A closed six-sided body; q = four corners of one end, then the four opposite them. */
    const body = (q: V3[], mats: Part[]) => {
      const f = [[0, 1, 2, 3], [7, 6, 5, 4], [1, 0, 4, 5], [2, 1, 5, 6], [3, 2, 6, 7], [0, 3, 7, 4]].map((k: number[]) => [[q[k[0]], q[k[1]], q[k[2]]], [q[k[0]], q[k[2]], q[k[3]]]])
      const inside = f.flat().reduce((v: number, t: V3[]) => v + dot(add(t[0], q[0], -1), crs(add(t[1], q[0], -1), add(t[2], q[0], -1))), 0) < 0
      f.forEach((ts: V3[][], k: number) => { for (const t of ts) { const n = crs(add(t[1], t[0], -1), add(t[2], t[0], -1)); poly(mats[k], t, inside ? neg(n) : n) } })
    }
    body([TL, TR, BR, BL, TB, TI, BI, BB], [M, M, M, M, M, M])
    const u: V3 = unit([N0[0] - E0[0], N0[1] - E0[1], 0]), n: V3 = [-u[1] * -1, -u[0], 0], o: V3 = n[0] < 0 ? neg(n) : n
    const pt = (s: number, d: number, z: number): V3 => add(add([E0[0], E0[1], z], u, s), o, d)
    const L0 = 7.2, L1 = 16.4 // along the foot of the glass
    // neck between the wedge and the poster band
    { const a = pt(L1 - 0.4, 0.7, 4.7), b = pt(L0 + 2, 0.7, 4.7), dn: V3 = [0, 0, -0.35], up: V3 = [0, 0, 0.1]; body([add(BL, up), add(BR, up), a, b, add(BL, dn), add(BR, dn), add(a, dn), add(b, dn)], [S, S, S, S, S, S]) }
    const slab = (p: Part, s0: number, s1: number, d0: number, d1: number, z0: number, z1: number) => bar(p, pt(s0, (d0 + d1) / 2, (z0 + z1) / 2), pt(s1, (d0 + d1) / 2, (z0 + z1) / 2), d1 - d0, z1 - z0)
    slab(M, L0, L1, 0.55, 1.05, 3.6, 4.8)
    const np = hi ? 10 : 5
    for (let i = 0; i < np; i++) { const p = (L1 - L0 - 0.3) / np, s = L0 + 0.15 + i * p; slab(S, s + 0.08, s + p - 0.08, 1.0, 1.12, 3.75, 4.65) }
    // portal: splayed steel cheeks, soffit and doors set back
    const dz = Z0
    for (const [s0, s1] of [[L0 + 0.6, L0 + 2.4], [L1 - 0.1, L1 - 2.2]]) bar(S, pt(s0, 0.65, dz), pt(s1 * 0.25 + s0 * 0.75, 0.6, 3.7), 0.5, 0.35, o)
    slab(M, L0 + 0.9, L1 - 0.9, 0.08, 0.6, 3.4, 3.62)
    slab(M, L0 + 1, L1 - 1, 0.1, 0.25, 0.8, 3.45)
    const nd = hi ? 4 : 2, pd = (L1 - L0 - 5) / nd
    for (let i = 0; i < nd; i++) for (const [a, b, z0, z1] of [[0.05, 0.13, 0.96, 3], [pd - 0.13, pd - 0.05, 0.96, 3], [0.13, pd - 0.13, 2.9, 3], [0.13, pd - 0.13, 0.96, 1.1]]) if (hi || z0 < 1) slab(S, L0 + 2.5 + i * pd + a, L0 + 2.5 + i * pd + b, 0.2, 0.34, z0, z1)
  }
  // low glazed box beside the smaller block
  {
    const q: XY[] = [[26.1, 7.7], [25.15, 11.25], [19.6, 7], [20.1, 2.4]]
    q.forEach((a: XY, i: number) => { const b = q[(i + 1) % 4], n: V3 = [a[1] < b[1] ? 1 : b[1] - a[1], a[0] - b[0], 0]; const c: V3 = [(a[0] + b[0]) / 2 - 22.6, (a[1] + b[1]) / 2 - 7, 0]; poly(M, [[a[0], a[1], Z0], [b[0], b[1], Z0], [b[0], b[1], 3.2], [a[0], a[1], 3.2]], dot(n, c) > 0 ? n : c); bar(S, [a[0], a[1], 3.35], [b[0], b[1], 3.35], 0.3) })
    poly(S, q.map((a: XY): V3 => [a[0], a[1], 3.42]), [0, 0, 1])
  }

  // ---------------------------------------------------------------- larger block
  const A1: V3 = [-39.8, AY, 26.2], A2: V3 = [-30.45, 2.395, 26.2], A3: V3 = [-34.5, AY, 12.1], A4: V3 = [-23.1, 2.395, 8.1]
  const CC: XY = [-20.8, AY], CL: XY = [-18.2, 3.2], XA = 3
  cast(A4, A3, A1, A2, [-1, 0.4, -0.3], [0.3, 0.64, 0.93], 9)
  cast([CC[0], AY, 12.1], [XA, AY, 12.1], [XA, AY, 26.2], [CC[0], AY, 26.2], [0, -1, 0], [0.33, 0.66], 6)
  poly(C, [A3, [CC[0], AY, 12.1], [CC[0], AY, 26.2], A1], [0, -1, 0])
  for (const s of [-1, 1]) poly(C, [A3, A4, [CL[0], CL[1], 8.2]], [0, 0, s]); poly(C, [A3, [CL[0], CL[1], 8.2], [CC[0], CC[1], 12.1]], [0, 0, -1])
  poly(C, [[XA, AY, 21], [XA, 2.4, 21], [XA, 2.4, 26.2], [XA, AY, 26.2]], [1, 0, 0])
  poly(C, [[CL[0], 2.4, Z0], [XA, 2.4, Z0], [XA, 2.4, 26.2], [-30.45, 2.4, 26.2], [A4[0], 2.4, A4[2]], [CL[0], 2.4, 8.4]].reverse() as V3[], [0, 1, 0])
  // core below the overhang, on a recessed glazed ground floor
  const GF = 3.9
  cast([CL[0], CL[1], GF], [CC[0], CC[1], GF], [CC[0], CC[1], 12.1], [CL[0], CL[1], 8.2], [-1, 0, 0], [0.3, 0.65], 7)
  poly(C, [[CC[0], AY, 5.9], [XA, AY, 5.9], [XA, AY, 12.1], [CC[0], AY, 12.1]], [0, -1, 0])
  poly(C, [[CC[0], AY, GF], [-13.6, AY, GF], [-13.6, AY, 5.9], [CC[0], AY, 5.9]], [0, -1, 0])
  poly(C, [[CC[0], AY, GF], [CL[0], CL[1], GF], [-13.6, CL[1], GF], [-13.6, AY, GF]], [0, 0, -1])
  for (const s of [-1, 1]) poly(C, [[-14, -18.4, 5.9], [4, -18.4, 5.9], [4, -13.4, 5.9], [-14, -13.4, 5.9]], [0, 0, s])
  poly(C, [[-13.6, AY, GF], [-13.6, -13.4, GF], [-13.6, -13.4, 5.9], [-13.6, AY, 5.9]], [1, 0, 0])
  {
    // glazed ground floor, south-west and street side
    const a: V3 = [-16.6, 0.4, 0], b: V3 = [-19.2, -14.2, 0], g: V3 = [2.8, -13.6, 0]
    poly(C, [[CL[0], CL[1], Z0], [CL[0] - 0.4, 0.4, Z0], [CL[0] - 0.4, 0.4, GF], [CL[0], CL[1], GF]], [-1, 0, 0]); poly(C, [[CL[0] - 0.4, 0.4, Z0], [a[0], a[1], Z0], [a[0], a[1], GF], [CL[0] - 0.4, 0.4, GF]], [0, -1, 0])
    for (const [p, q, n, z1, cnt] of [[a, b, [-1, 0.2, 0], GF, 7], [b, [-13.6, -13.4, 0], [0.2, -1, 0], GF, 3], [[-13.6, -13.4, 0], g, [0, -1, 0], 5.95, 8]] as Array<[V3, V3, V3, number, number]>) {
      const at = (t: number, z: number, d = 0): V3 => add([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z], unit(n), d)
      poly(M, [at(0, Z0), at(1, Z0), at(1, z1), at(0, z1)], n)
      const c = hi ? cnt : Math.ceil(cnt / 2)
      for (let i = 0; i <= c; i++) rib(S, at(i / c, 0.75), at(i / c, z1), unit(n), 0.16, 0.12)
      if (z1 > 5) { rib(S, at(0, 3.3), at(1, 3.3), unit(n), 0.2, 0.14); if (hi) for (let i = 2; i < 6; i++) { rib(S, at((i + 0.5) / c, 0.75), at((i + 0.5) / c, 3.3), unit(n), 0.12, 0.1) } }
      bar(C, at(0, 0.25), at(1, 0.25), 0.2, 1.2)
    }
    poly(M, [[2.8, AY, Z0], [2.8, -13.6, Z0], [2.8, -13.6, 5.9], [2.8, AY, 5.9]], [-1, 0, 0])
  }
  // roof: parapet, deck, membrane, plant
  const rim = (ring: V3[], drop: number, w_: number, skip: number[] = []) => {
    const c = ring.reduce((s: V3, q: V3) => add(s, q, 1 / ring.length), [0, 0, 0] as V3), n = ring.length
    const inn = ring.map((q: V3, i: number): V3 => {
      const e0 = unit(add(q, ring[(i + n - 1) % n], -1)), e1 = unit(add(ring[(i + 1) % n], q, -1)), m0: V3 = [-e0[1], e0[0], 0], m1: V3 = [-e1[1], e1[0], 0], k = 1 + m0[0] * m1[0] + m0[1] * m1[1]
      return [q[0] + ((m0[0] + m1[0]) * w_) / k, q[1] + ((m0[1] + m1[1]) * w_) / k, q[2]]
    })
    ring.forEach((q: V3, i: number) => {
      const j = (i + 1) % n; if (skip.includes(i)) return
      poly(C, [q, ring[j], inn[j], inn[i]], [0, 0, 1])
      const m: V3 = [c[0] - (q[0] + ring[j][0]) / 2, c[1] - (q[1] + ring[j][1]) / 2, 0]
      poly(C, [add(inn[i], [0, 0, -drop]), add(inn[j], [0, 0, -drop]), inn[j], inn[i]], m)
    })
    return inn.map((q: V3) => add(q, [0, 0, -drop]))
  }
  poly(C, rim([A1, [XA, AY, 26.2], [XA, 2.4, 26.2], A2], 0.4, 0.4), [0, 0, 1])
  const DA = 25.8
  box(S, -25, 2.2, -15.2, -2, DA - 0.05, DA + 0.14, 'nsewt')
  const plant = (x0: number, x1: number, y0: number, y1: number, h: number) => {
    box(S, x0, x1, y0, y1, DA, DA + h, 'nsewt')
    if (hi) for (let k = 0; k < 6; k++) { const z = DA + 0.15 + ((h - 0.35) * k) / 6; for (const [a, b, n] of [[[x0, y0, z], [x1, y0, z], [0, -1, 0]], [[x1, y0, z], [x1, y1, z], [1, 0, 0]], [[x0, y0, z], [x0, y1, z], [-1, 0, 0]], [[x0, y1, z], [x1, y1, z], [0, 1, 0]]] as Array<[V3, V3, V3]>) { const e = 0.04 / Math.hypot(b[0] - a[0], b[1] - a[1]); rib(M, mix(a, b, e), mix(b, a, e), n, 0.14, 0.07) } }
  }
  plant(-36.2, -33, -15, -10.4, 2.1); plant(-31, -27.6, -3.6, -1.2, 1.7); box(S, -28.3, -26, -14, -10.6, DA, DA + 1, 'nsewt')
  for (const x of [-15.4, -6.6]) {
    box(S, x, x + 8, -5.6, -2, DA, DA + 1.3, 'nsewt')
    const n = hi ? 5 : 0, sides = 10
    for (let i = 0; i < n; i++) for (const y of [-4.75, -2.95]) {
      const c: V3 = [x + 0.9 + i * 1.55, y, DA + 1.38], ring = Array.from({ length: sides }, (_: unknown, k: number): V3 => [c[0] + 0.6 * Math.cos((k / sides) * 2 * Math.PI), c[1] + 0.6 * Math.sin((k / sides) * 2 * Math.PI), c[2]])
      poly(M, ring, [0, 0, 1]); ring.forEach((q: V3, k: number) => { const r = ring[(k + 1) % sides]; poly(M, [add(q, [0, 0, -0.1]), add(r, [0, 0, -0.1]), r, q], [q[0] + r[0] - 2 * c[0], q[1] + r[1] - 2 * c[1], 0]) })
    }
    if (!hi) box(M, x + 0.4, x + 7.6, -5.2, -2.4, DA + 1.2, DA + 1.4, 'nsewt')
  }
  if (hi) for (const y of [-15.9]) { bar(S, [-32, y, 27.1], [2.5, y, 27.1], 0.07); for (let x = -32; x <= 2.5; x += 2.875) bar(S, [x, y, 26.1], [x, y, 27.1], 0.06) }

  // ---------------------------------------------------------------- smaller block
  const XB = 33, XC = 30.9, top = (x: number) => 21.6 + ((x - 3) / 30) * 2.5, ZB = 10.9
  cast([XC, AY, Z0], [XC, BY, Z0], [XC, BY, ZB], [XC, AY, ZB], [1, 0, 0], [0.45, 0.78], 6)
  cast([XB, AY, ZB], [XB, BY, ZB], [XB, BY, top(XB)], [XB, AY, top(XB)], [1, 0, 0], [0.33, 0.7], 6)
  poly(C, [[XC, AY, ZB], [XB, AY, ZB], [XB, BY, ZB], [XC, BY, ZB]], [0, 0, -1])
  cast([XA, AY, ZB], [XB, AY, ZB], [XB, AY, top(XB)], [XA, AY, top(XA)], [0, -1, 0], [0.5], 8)
  cast([XA, AY, Z0], [XC, AY, Z0], [XC, AY, ZB], [XA, AY, ZB], [0, -1, 0], [0.5], 7)
  cast([XB, BY, ZB], [XA, BY, ZB], [XA, BY, top(XA)], [XB, BY, top(XB)], [0, 1, 0], [0.35, 0.7, 0.94], 10)
  poly(C, [[XA, AY, Z0], [XA, BY, Z0], [XA, BY, ZB], [XA, AY, ZB]], [-1, 0, 0])
  cast([XC, BY, Z0], [XA, BY, Z0], [XA, BY, ZB], [XC, BY, ZB], [0, 1, 0], [0.45, 0.8], 9)
  poly(C, rim([[XA - 0.36, AY, top(XA - 0.36)], [XB, AY, top(XB)], [XB, BY, top(XB)], [XA - 0.36, BY, top(XA - 0.36)]], 0.35, 0.35, [3]), [0, 0, 1])

  // ---------------------------------------------------------------- mesh screens
  const T = 0.14
  const OUTER: XY[] = [[-41.4, 26.5], [-40.5, 22.9], [-37.2, 21.3], [-22.5, 13.6], [-13.7, 13.6], [-9.3, 11.5], [-5.1, 11.4], [10.4, 4], [24.55, 4.1], [24.6, 10.5], [36.4, 10.5], [36.4, 24], [3.5, 20.1], [3.5, 26.4]]
  const INNER: XY[] = [[-39.8, 22.8], [-35.8, 12.1], [-20.6, 12.1], [-20.6, 6], [1, 6], [1, Z0], [18, Z0], [18, 12], [2, 14.5], [-28, 22.8]]
  const END: XY[] = [[-19.4, 10.3], [-1.2, 10.3], [-0.3, 24], [-19.4, 24]]
  /** Pieces of the line axis = c inside a ring. */
  const cuts = (ring: XY[], ax: 0 | 1, c: number): XY[] => {
    const v: number[] = []
    ring.forEach((a: XY, i: number) => { const b = ring[(i + 1) % ring.length]; if ((a[ax] > c) !== (b[ax] > c)) v.push(a[1 - ax] + ((b[1 - ax] - a[1 - ax]) * (c - a[ax])) / (b[ax] - a[ax])) })
    v.sort((a: number, b: number) => a - b)
    return Array.from({ length: v.length / 2 }, (_: unknown, i: number): XY => [v[2 * i], v[2 * i + 1]])
  }
  const screen = (ring: XY[], at: (q: XY, d: number) => V3, n: V3, u0: number, z0 = 24.6) => {
    extrude(M, ring, (q: XY) => at(q, 0), (q: XY) => at(q, T))
    const on = (q: XY) => at(q, T), us = ring.map((q: XY) => q[0]), a = Math.min(...us), b = Math.max(...us)
    const pu = hi ? 2.36 : 4.72, pz = hi ? 1.36 : 4.08
    for (let u = u0; u < b - 0.4; u += pu) if (u > a + 0.4) for (const [p, q] of cuts(ring, 0, u + 1e-4)) if (q - p > 1) rib(M, on([u, p + 0.1]), on([u, q - 0.1]), n, hi ? 0.1 : 0.16, 0.12)
    for (let z = z0; z > 0.5; z -= pz) for (const [p, q] of cuts(ring, 1, z + 1e-4)) if (q - p > 1) rib(M, on([p + 0.1, z]), on([q - 0.1, z]), n, hi ? 0.16 : 0.24, 0.14)
  }
  const YO = -19.4, YI = -18.4
  screen(OUTER, (q: XY, d: number): V3 => [q[0], YO + 0.14 - d, q[1]], [0, -1, 0], -40.25)
  screen(INNER, (q: XY, d: number): V3 => [q[0], YI + 0.14 - d, q[1]], [0, -1, 0], -37.9)
  screen(END, (q: XY, d: number): V3 => [36.26 + d, q[0], q[1]], [1, 0, 0], -17)
  // pipe under the folded edge of the outer screen
  for (const [a, b] of [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]) bar(M, [OUTER[a][0], YO + 0.25, OUTER[a][1]], [OUTER[b][0], YO + 0.25, OUTER[b][1]], hi ? 0.24 : 0.34)
  // landings and brackets between concrete and screens
  box(C, -33.5, XA, YI + 0.12, AY, 11.95, 12.25); box(C, XA, 36.1, YO + 0.16, AY, 10.35, 10.7); box(C, XB, 36.1, AY, -1.5, 10.35, 10.7)
  box(C, -13.8, -13.5, YI + 0.12, AY, 5.9, 11.95, 'nsewtb') // end of the passage behind the mesh
  // the flight behind the mesh, closing the slot between the two landings
  extrude(C, [[18.2, 8], [18.2, 7.7], [6, 11.9], [2.9, 11.9], [2.9, 12.25], [6, 12.25]], (q: XY): V3 => [q[0], YI + 0.12, q[1]], (q: XY): V3 => [q[0], AY, q[1]])
  box(S, -37.4, -34.6, YI + 0.12, AY, 20.2, 21.7)
  const props: number[] = hi ? [-38.5, -33, -27.5, -22, -16.5, -11, -5.5, 1] : [-38, -24, -10, 1]
  for (const x of props) { bar(M, [x, YO + 0.2, 25], [x, AY + 0.1, 25], 0.18); bar(M, [x, YO + 0.2, 25.9], [x, AY + 0.1, 24.6], 0.14) }
  for (const x of hi ? [6, 12, 18, 24, 30] : [12, 26]) { bar(M, [x, YO + 0.2, top(x) - 2.2], [x, AY + 0.1, top(x) - 2.2], 0.18); if (hi) bar(M, [x, YO + 0.2, 14.5], [x, AY + 0.1, 14.5], 0.14) }
  for (const y of hi ? [-14, -9, -4] : [-9]) bar(M, [36.3, y, 21.5], [XB - 0.1, y, 21.5], 0.18)
  if (hi) for (const [x, z] of [[-36.6, 16.4], [-35, 13], [-31, 12.7]]) { bar(M, [x, YI + 0.1, z], [x + 0.4, AY + 0.1, z - 0.2], 0.16); bar(M, [x, YI + 0.1, z], [x + 2, AY + 0.1, z - 0.2], 0.12) }
  // lamps on arms
  if (hi) for (const [x, z] of [[-20.6, 26.4], [-15.8, 26.4], [-11.1, 26.4], [-6.4, 26.4], [-1.7, 26.4], [15, 21.5], [20, 22.1], [25, 22.7], [30, 23.3]]) { bar(S, [x, YO - 0.05, z - 0.6], [x, YO - 0.05, z + 0.75], 0.08); bar(S, [x, YO, z + 0.75], [x, YO - 1.7, z + 0.9], 0.08); bar(S, [x, YO - 1.5, z + 0.9], [x, YO - 2.1, z + 0.78], 0.36, 0.16) }

  // ---------------------------------------------------------------- posters and sign
  const PY = YO - 0.24
  for (const [x0, x1, z0, z1, f] of [[-23.3, -18.4, 17.1, 23.5, R], [-18.1, -13.2, 17.1, 23.5, B], [-12.9, -8.1, 17.1, 23.5, R], [-3.9, 1, 17.1, 23.5, B], [-11.1, 1.2, 12.3, 16.6, B]] as Array<[number, number, number, number, Part]>) {
    box(S, x0, x1, PY, YO, z0, z1, 'sewtb')
    const y = PY - 0.07, p = 0.18, t = z0 + (hi ? 1.1 : p) // picture over a pale title
    poly(f, [[x0 + p, y, t], [x1 - p, y, t], [x1 - p, y, z1 - p], [x0 + p, y, z1 - p]], [0, -1, 0])
    if (hi) poly(f, [[x0 + 0.7, y, z0 + 0.4], [x1 - 0.7, y, z0 + 0.4], [x1 - 0.7, y, z0 + 0.75], [x0 + 0.7, y, z0 + 0.75]], [0, -1, 0])
  }
  box(R, -19.4, -7.6, YI - 0.24, YI, 7, 11.1, 'sewtb')
  const sign = (at: (u: number, v: number, w: number) => V3) => {
    sayUfa(B, S, at, hi)
    // red lozenge with white letters
    const c: Pt = [3.6, 3.05], q: Pt[] = [[c[0], c[1] + 1.05], [c[0] - 1.05, c[1]], [c[0], c[1] - 1.05], [c[0] + 1.05, c[1]]]
    const o = add(at(0, 0, 1), at(0, 0, 0), -1)
    for (let i = 0; i < 4; i++) bar(R, at(q[i][0], q[i][1], 0.22), at(q[(i + 1) % 4][0], q[(i + 1) % 4][1], 0.22), hi ? 0.26 : 0.34, 0.26, o)
    if (hi) strokes(S, [[[3.05, 3.2], [3.05, 2.85], [3.25, 2.75], [3.4, 2.85], [3.4, 3.2]], [[3.75, 3.45], [3.62, 3.4], [3.58, 3.2], [3.58, 2.65]], [[3.48, 3.12], [3.75, 3.12]], [[3.85, 3.1], [4.1, 3.12], [4.12, 2.75]], [[4.1, 2.95], [3.88, 2.92], [3.86, 2.76], [4.1, 2.76]]], { width: 0.13, depth: 0.2, place: at, back: true })
    else poly(S, q.map((p: Pt) => at(c[0] + (p[0] - c[0]) * 0.6, c[1] + (p[1] - c[1]) * 0.6, 0.12)), o)
  }
  sign((u: number, v: number, d: number): V3 => [-37.1 + u, YO - 0.12 - d, 21.5 + v])
  sign((u: number, v: number, d: number): V3 => [36.52 + d, -17.1 + u, 18.9 + v])

  // ---------------------------------------------------------------- folded stairs
  // south-west: up along the core, round the corner and into the inner screen
  {
    const X0 = -25, X1 = -22.4
    const prof: XY[] = [[-4.4, Z0], [-4.2, 3.4], [-6, 4.4], [-15.1, 7.45], [-18.35, 7.45], [-18.35, 6.2], [-15.3, 6.2], [-6.6, 1.2], [-6.2, Z0]]
    extrude(S, prof, (q: XY): V3 => [X0 - 0.09, q[0], q[1]], (q: XY): V3 => [X0 + 0.09, q[0], q[1]])
    extrude(S, prof, (q: XY): V3 => [X1 - 0.09, q[0], q[1]], (q: XY): V3 => [X1 + 0.09, q[0], q[1]])
    // flight and landing, stepped above, smooth below
    const n = hi ? 14 : 5, st: XY[] = []
    for (let i = 0; i <= n; i++) { const y = -6.3 - (8.8 * i) / n, z = 1.2 + (5.05 * i) / n; if (i) st.push([y + 8.8 / n, z]); st.push([y, z]) }
    extrude(C, [[-6.3, Z0], ...st, [-18.2, 6.25], [-18.2, 6.02], [-15.3, 6.02], [-6.9, Z0]], (q: XY): V3 => [X0 + 0.09, q[0], q[1]], (q: XY): V3 => [X1 - 0.09, q[0], q[1]])
    box(C, X1, -20.6, -18.2, -15.4, 6.02, 6.25); box(S, X0 + 0.09, -20.6, -18.35, -18.17, 6.2, 7.45)
    // lower gallery
    box(C, -22, -13.6, -18.1, AY, 3.6, 3.9); box(C, -22, -20.6, AY, -12, 3.6, 3.9)
    box(S, -22.1, -19.6, -18.2, -18.05, 3.75, 5.2); box(S, -22.15, -22, -18.2, -12, 3.75, 5.2)
    box(M, -19.6, -13.6, -18.02, -16.2, 3.9, 6.05, 'nswet')
    for (let i = 0; i <= (hi ? 5 : 2); i++) { const x = -19.5 + (i * 5.8) / (hi ? 5 : 2); rib(S, [x, -18.02, 3.9], [x, -18.02, 5.95], [0, -1, 0], 0.14, 0.1) }
    // V-shaped columns
    for (const [y0, y1] of [[-13.2, -11.9], [-14, -15.6]]) bar(C, [-21.4, y0, 3.7], [-21.4, y1, Z0], hi ? 0.5 : 0.55)
    bar(C, [-19.2, 0.6, 3.95], [-19.4, -1, Z0], 0.45)
  }
  // north-east: two flights outside the core, the upper one under the end screen
  {
    const X0 = 33.5, X1 = 36
    const low: XY[] = [[-15.1, 1.15], [-15.1, 4.2], [-10.3, 5.5], [-5, 5.65], [-3, 5.65], [-3, 5.4], [-7.3, 5.4], [-12.6, 1.15]]
    const upr: XY[] = [[-14.2, 10.4], [-10.1, 9.9], [-6.5, 8.8], [-2.9, 7.2], [-2.9, 5.65], [-5.1, 5.65], [-10.6, 8.3], [-13.4, 9.4], [-14.2, 9.4]]
    extrude(S, low, (q: XY): V3 => [X0 - 0.09, q[0], q[1]], (q: XY): V3 => [X0 + 0.09, q[0], q[1]])
    extrude(S, upr, (q: XY): V3 => [X1 - 0.09, q[0], q[1]], (q: XY): V3 => [X1 + 0.09, q[0], q[1]])
    box(S, XC, X1 - 0.09, -3.1, -2.92, 5.65, 7.1)
    const n = hi ? 12 : 4, st: XY[] = []
    for (let i = 0; i <= n; i++) { const y = -14.6 + (8.4 * i) / n, z = 1.2 + (4.4 * i) / n; if (i) st.push([y - 8.4 / n, z]); st.push([y, z]) }
    extrude(C, [[-15, Z0], [-15, 1.2], ...st, [-3.1, 5.6], [-3.1, 5.32], [-6, 5.32], [-12.8, Z0]], (q: XY): V3 => [XC, q[0], q[1]], (q: XY): V3 => [X0 - 0.09, q[0], q[1]])
    extrude(C, [[-3.1, 5.6], [-5.1, 5.6], [-10.6, 8.3], [-13.4, 9.5], [-14.2, 9.5], [-14.2, 9.25], [-10.6, 8], [-5.1, 5.32], [-3.1, 5.32]], (q: XY): V3 => [X0 + 0.09, q[0], q[1]], (q: XY): V3 => [X1 - 0.09, q[0], q[1]])
    // street side, rising behind the screen
    const sd: XY[] = [[30.3, 1.1], [30.3, 4.3], [25.2, 5.8], [17.5, 9.5], [17.5, 8], [24.4, 4.2], [28.6, 1.1]]
    extrude(S, sd, (q: XY): V3 => [q[0], -18.9, q[1]], (q: XY): V3 => [q[0], -18.72, q[1]])
    const m = hi ? 14 : 4, s2: XY[] = []
    for (let i = 0; i <= m; i++) { const x = 29 - (11.3 * i) / m, z = 1.2 + (6.9 * i) / m; if (i) s2.push([x + 11.3 / m, z]); s2.push([x, z]) }
    extrude(C, [[30.2, Z0], [30.2, 1.2], ...s2, [17.7, 7.7], [28.2, Z0]], (q: XY): V3 => [q[0], -18.72, q[1]], (q: XY): V3 => [q[0], AY, q[1]])
    // corner landing with its gates and steps
    box(C, 29.5, 36, -19.2, -15.05, Z0, 1.18, 'nsewt')
    if (hi) { for (let i = 0; i < 2; i++) box(C, 30.2, 35.8, -19.2 - 0.35 * (2 - i), -19.15, Z0, 1.18 - 0.17 * (2 - i), 'swet') }
    for (const [a, b] of [[[30.75, -18.9, 1.18], [30.75, AY, 1.18]], [[31.1, -15.3, 1.18], [33.4, -15.3, 1.18]]] as Array<[V3, V3]>) {
      const u: V3 = [0, 0, 2.7]; bar(S, a, add(a, u), 0.12); bar(S, b, add(b, u), 0.12); bar(S, add(a, u), add(b, u), 0.12)
      if (hi) { bar(S, mix(a, b, 0.5), add(mix(a, b, 0.5), u), 0.1); for (let i = 1; i < 8; i++) bar(S, add(a, [0, 0, i * 0.33]), add(b, [0, 0, i * 0.33]), 0.035) }
    }
  }
  for (const p of [C, M, S, L, B, R]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] + G)
  return { C, M, S, L, B, R }
}

/** UFA-PALAST over a rule and DRESDEN, 10 m wide, baseline at v = 0.55. */
function sayUfa(blue: Part, grey: Part, at: (u: number, v: number, w: number) => V3, hi: boolean) {
  const g: Record<string, Pt[][]> = {
    U: [[[0, 1], [0, 0.3], [0.14, 0.07], [0.36, 0], [0.58, 0.07], [0.72, 0.3], [0.72, 1]]], F: [[[0, 0], [0, 1], [0.6, 1]], [[0, 0.52], [0.52, 0.52]]],
    A: [[[0, 0], [0.4, 1], [0.8, 0]], [[0.16, 0.32], [0.64, 0.32]]], '-': [[[0, 0.42], [0.3, 0.42]]], P: [[[0, 0], [0, 1], [0.45, 1], [0.64, 0.86], [0.64, 0.6], [0.45, 0.46], [0, 0.46]]],
    L: [[[0, 1], [0, 0], [0.55, 0]]], S: [[[0.62, 0.85], [0.36, 1], [0.08, 0.86], [0.1, 0.62], [0.56, 0.4], [0.6, 0.14], [0.32, 0], [0, 0.14]]], T: [[[0, 1], [0.76, 1]], [[0.38, 1], [0.38, 0]]],
    D: [[[0, 0], [0, 1], [0.35, 1], [0.66, 0.75], [0.66, 0.25], [0.35, 0], [0, 0]]], R: [[[0, 0], [0, 1], [0.45, 1], [0.62, 0.86], [0.62, 0.64], [0.45, 0.5], [0, 0.5]], [[0.36, 0.5], [0.64, 0]]],
    E: [[[0.56, 1], [0, 1], [0, 0], [0.56, 0]], [[0, 0.52], [0.5, 0.52]]], N: [[[0, 0], [0, 1], [0.66, 0], [0.66, 1]]],
  }
  const write = (p: Part, text: string, u0: number, u1: number, v0: number, h: number, width: number, depth: number) => {
    const wd = (c: string) => Math.max(...g[c].flat().map((q: Pt) => q[0])), total = [...text].reduce((s: number, c: string) => s + wd(c), 0)
    const k = h * 0.92, gap = (u1 - u0 - total * k) / (text.length - 1)
    let u = u0
    for (const c of text) { strokes(p, g[c].map((l: Pt[]) => l.map((q: Pt): Pt => [u + q[0] * k, v0 + q[1] * h])), { width, depth, place: at, back: true }); u += wd(c) * k + gap }
  }
  write(blue, 'UFA-PALAST', 0.15, 9.85, 0.55, 1.35, 0.22, 0.2)
  if (hi) write(grey, 'DRESDEN', 5.3, 9.9, -0.75, 0.8, 0.1, 0.12)
  strokes(blue, [[[0, 0.18], [10, 0.18]]], { width: 0.12, depth: 0.2, place: at, back: true })
}

if (import.meta.main) {
  // At night the foyer is brightly lit inside; the smaller block's side beside it catches some of it.
  const wash = (p: V3) => {
    const [x, y, z] = [p[0], p[1], p[2] - G]
    if (Math.hypot(x + 18.2, y - 3.2) < 0.05) return 0 // corner shared with the outer walls
    if (y > 2.45 && x < 25 && x > -28 && !(y < 2.52 && x > 12)) return z > 26.2 && y < 20 && x < 2 ? 0.3 : 1
    if (y > 2.398 && x <= 12) return 1
    if (y > 2.4) return 0.12
    return 0
  }
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-kristallpalast${detail ? '.detail' : ''}.glb`, 'dresden-kristallpalast', [
      { part: m.C, material: { ...finish('raw-concrete', 0xb4b2aa), floodlight: wash } },
      { part: m.M, material: { ...finish('mesh-slate', 0x737b80), floodlight: wash } },
      { part: m.S, material: { ...finish('galvanised-steel', 0xb4bcc0), floodlight: wash } },
      { part: m.B, material: finish('ufa-blue', 0x6169b0) },
      { part: m.R, material: { ...finish('ufa-red', 0x9b4d45), floodlight: wash } },
      { part: m.L, material: { name: 'glass', color: 0x4a7276, roughness: 0.24, opacity: 0.42, doubleSided: true } },
    ])
  }
}
