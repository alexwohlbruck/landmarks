/**
 * Yenidze, Dresden: cigarette factory in the form of a mosque. Martin Hammitzsch, 1908-1909.
 *
 * Plan frame: x east and y north before the bearing of 33.3 deg, so the long front on
 * Weisseritzstrasse looks to -x. y = 0 is the lowest drawn ground under the footprint;
 * the drawn ground at the walls lies 0.4 to 1.7 m above it. Low and detail share this code.
 *
 * Sources
 * - OSM way/33719917 (outline) and way/225824610 (chimney).
 * - GeoSN DOM1, DGM1, LoD2, DOP20 (DL-DE-BY-2.0): plan, roof edges, turret places, heights.
 * - Commons photos by Kolossos, Bybbisch94 / Christian Gebhardt, Fred Romero, Gerd Eichmann,
 *   VSchagow, Freddo213, Aktron, Kinsme and Joerg Blobelt (titles in the catalog entry).
 *
 * Measured: plan, eaves, flat roof, turret, chimney and drum heights (LoD2, DOM1); the
 *   dome's profile and the heights on it from a long-lens photo, scaled by LoD2.
 *   Published: 62 m in all.
 * Estimated from photos: storey lines, bay widths, all openings, portals, stripes, cresting,
 *   lettering, the folded corner pieces under the dome.
 * Invented or uncertain: the place of the north door and of the rear entrance along their
 *   walls, the windows of the east wing between its turrets, the exact tile ornament.
 * Simplified: fewer and wider courses, merlons, ribs and octagons than the real ones; one
 *   dark material serves windows, copper, doors, ironwork and the dome's letter band, so the
 *   corner cupola is bluer than its brown copper. In low the casements of a group are merged.
 * Colours: own plaster, pink and green tile; the batch's sandstones do not occur here.
 * Night: from two photos: the dome glows, drum and dome-base windows are lit, minaret and
 *   dome base are softly washed, the facade windows stay dark.
 */
import { Part, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { archShape, face, makeKit, offsetLine, orient, poly, rectShape, triangulate, writeModel, type Face, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

const TAU = Math.PI * 2
/** Storey lines: ground, plinth, string course, four floors, eaves, the raised parts' cornice. */
const Z = [0, 2.55, 7.35, 11.3, 15.5, 19.8, 23.5, 27.4]
const DOME: XY = [-1.3, 18.2]

export function buildYenidze(detail: boolean) {
  const S = new Part(), P = new Part(), G = new Part(), T = new Part(), A = new Part(), Au = new Part(), D = G
  const K = { ...makeKit(detail), ...softKit(detail, { D: P, R: T, W: G }) }
  const { fpoly, wall, cap, lathe, fbox, run, strip, limb } = K
  const add = (part: Part, a: V3, b: V3, c: V3, na: V3, nb: V3, nc: V3) => part.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])

  /** A convex fan over points that lie on a curved surface, one normal for all, so its corners are shared. */
  const fan = (part: Part, q: V3[], n: V3) => { const l = Math.hypot(n[0], n[1], n[2]), m: V3 = [n[0] / l, n[1] / l, n[2] / l]; for (let i = 1; i < q.length - 1; i++) add(part, q[0], q[i], q[i + 1], m, m, m) }
  // ---------------------------------------------------------------- windows
  type Kind = 'rect' | 'keel' | 'shoe' | 'round'
  /** The head of an opening from the right springing over the top to the left one; `n` halves. */
  function head(c: number, w: number, sp: number, kind: Kind): XY[] {
    const q: XY[] = kind === 'keel' ? (detail ? [[0.5, 0], [0.43, 0.31], [0, 0.66]] : [[0.5, 0.12], [0, 0.66]])
      : kind === 'shoe' ? (detail ? [[0.41, 0], [0.5, 0.2], [0.42, 0.55], [0.15, 0.74]] : [[0.5, 0.1], [0.28, 0.62]])
      : detail ? [[0.5, 0], [0.41, 0.29], [0.15, 0.48]] : [[0.5, 0], [0.28, 0.42]]
    const r = q.map(([x, y]: XY): XY => [c + x * w, sp + y * w]), l = q.filter(([x]: XY) => x > 0).reverse().map(([x, y]: XY): XY => [c - x * w, sp + y * w])
    return [...r, ...l]
  }
  type Group = { c: number; n: number; w: number; p: number; kind: Kind; z0: number; z1: number; lintel?: boolean }
  const shapeOf = (g: Group, i: number): XY[] => { const c = g.c + (i - (g.n - 1) / 2) * g.p; if (!detail && g.kind !== 'rect') { const a = head(c, g.w, g.z1, g.kind), w = g.kind === 'shoe' ? 0.41 : 0.5; return [[c - g.w * w, g.z0], [c + g.w * w, g.z0], ...a] }
    return g.kind === 'rect' ? rectShape(c, g.w, g.z0, g.z1) : [[c - g.w * (g.kind === 'shoe' ? 0.41 : 0.5), g.z0], [c + g.w * (g.kind === 'shoe' ? 0.41 : 0.5), g.z0], ...head(c, g.w, g.z1, g.kind)] }
  /** A window sill whose face runs back to the wall at its foot, so nothing shows from below. */
  function sill(F: Face, a: number, b: number, z: number, d: number) {
    const nr = (s: number, u: number): V3 => { const l = Math.hypot(0.4 * s, u, 1); return [(F.o[0] + F.t[0] * 0.4 * s) / l, (F.o[1] + F.t[1] * 0.4 * s) / l, u / l] }
    const [p, q, r, s] = [F.P(a, z, d + 0.16), F.P(b, z, d + 0.16), F.P(b, z - 0.2, d - 0.01), F.P(a, z - 0.2, d - 0.01)], [i, j] = [F.P(a, z, d - 0.31), F.P(b, z, d - 0.31)], n = [nr(-1, 0.6), nr(1, 0.6), nr(1, -0.2), nr(-1, -0.2)]
    add(S, s, r, q, n[3], n[2], n[1]); add(S, s, q, p, n[3], n[1], n[0]); add(S, p, q, j, n[0], n[1], n[1]); add(S, p, j, i, n[0], n[1], n[0]); add(S, s, p, i, n[3], n[0], n[0]); add(S, r, j, q, n[2], n[1], n[1])
  }
  /** One storey of one bay: the wall with its openings, pink surrounds, sill and glazing bars. */
  function cell(F: Face, s0: number, s1: number, z0: number, z1: number, gs: Group[], d = 0, wp: Part = S) {
    if (!detail) { for (const g of gs) { if (g.z1 - g.z0 < 1) continue
      const W = (g.n - 1) * g.p + g.w
      if (g.kind !== 'rect' && g.n !== 2) fpoly(P, F, rectShape(g.c, W + 0.55, g.z1 + 0.05, g.z1 + g.w * 0.9), d + 0.06)
      else if (g.lintel) fpoly(P, F, rectShape(g.c, W + 0.4, g.z1 - 0.1, g.z1 + 0.4), d + 0.06)
      if (g.kind === 'rect' && g.n > 1 && g.p < 1.5) { const m = W > 4 ? 3 : 2; for (let i = 0; i < m; i++) fpoly(G, F, rectShape(g.c + ((i - (m - 1) / 2) * (W + 0.3)) / m, (W + 0.3) / m - 0.3, g.z0, g.z1), d + 0.12); continue }
      for (let i = 0; i < g.n; i++) fpoly(G, F, shapeOf(g, i), d + 0.12)
    } return }
    for (const g of gs) if (g.z1 - g.z0 < 1) for (let i = 0; i < g.n; i++) fpoly(G, F, shapeOf(g, i), d + 0.12)
    const opens = gs.filter((g: Group) => g.z1 - g.z0 >= 1).flatMap((g: Group) => Array.from({ length: g.n }, (_: unknown, i: number) => ({ shape: shapeOf(g, i), })))
    fpoly(wp, F, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], d, 1, opens.map((o: { shape: XY[] }) => o.shape))
    for (const o of opens) { // the jambs and head smooth in one strip (a sill block hides the foot)
      const q = [...o.shape.slice(1), o.shape[0]], m = q.length, cx = (o.shape[0][0] + o.shape[1][0]) / 2, zs = q[1][1]
      if (m === 4) { const N: V3[] = [[-1, 0], [-0.7, -0.7], [0.7, -0.7], [1, 0]].map(([u, v]: number[]): V3 => [F.t[0] * u, F.t[1] * u, v]); strip(wp, q.map((k: XY) => F.P(k[0], k[1], d)), q.map((k: XY) => F.P(k[0], k[1], d - 0.3)), N, N); continue }
      const nn = q.map(([x, h]: XY): V3 => { const u = cx - x, v = Math.min(0, zs - h), l = Math.hypot(u, v) || 1; return [(F.t[0] * u) / l, (F.t[1] * u) / l, v / l] })
      strip(wp, q.map((k: XY) => F.P(k[0], k[1], d)), q.map((k: XY) => F.P(k[0], k[1], d - 0.3)), nn, nn)
    }
    for (const g of gs) {
      const W = (g.n - 1) * g.p + g.w, e = d - 0.23
      if (g.z1 - g.z0 < 1) continue
      const top = g.kind === 'rect' ? g.z1 : g.z1 + g.w * (g.kind === 'keel' ? 0.66 : g.kind === 'shoe' ? 0.76 : 0.5), tz = g.kind === 'rect' ? g.z0 + (g.z1 - g.z0) * 0.66 : g.z1 - 0.1
      fpoly(G, F, rectShape(g.c, W + 0.02, g.z0 - 0.01, top + 0.02), d - 0.3)
      if (g.z1 - g.z0 > 1.2) fpoly(S, F, rectShape(g.c, W + 0.02, tz, tz + 0.11), e)
      sill(F, g.c - W / 2 - 0.2, g.c + W / 2 + 0.2, g.z0, d)
      if (g.lintel) fbox(P, F, g.c - W / 2 - 0.22, g.c + W / 2 + 0.22, g.z1, g.z1 + 0.42, d, d + 0.08, 'k')
      for (let i = 0; i < g.n; i++) {
        const c = g.c + (i - (g.n - 1) / 2) * g.p, h = g.kind === 'rect' ? g.z0 + (g.z1 - g.z0) * 0.66 : g.z1 - 0.1, w = g.w
        if (g.z1 - g.z0 > 1.2) {
          if (w > 0.8) for (const x of w > 1.5 ? [-w / 6, w / 6] : [0]) // casements
            fpoly(S, F, rectShape(c + x, 0.09, g.z0, h), e)
        }
        if (g.kind !== 'rect') {
          const a = head(c, g.w, g.z1, g.kind), b = offsetLine(a, 0.24), m = a.length
          for (let k = 0; k < m - 1; k++) {
            const o: V3 = [F.o[0], F.o[1], 0]
            poly(P, [F.P(a[k][0], a[k][1], d + 0.08), F.P(b[k][0], b[k][1], d + 0.08), F.P(b[k + 1][0], b[k + 1][1], d + 0.08), F.P(a[k + 1][0], a[k + 1][1], d + 0.08)], o)
          }
        }
      }
    }
  }
  /** Pink courses on s0..s1, broken by the openings `cut` ([s0, s1, z0, z1]). */
  function bands(F: Face, s0: number, s1: number, z0: number, z1: number, d: number, cut: number[][] = [], pitch = 1.65, h = 0.52) {
    if (!detail) { pitch *= 2.6; h *= 2.2 }
    const n = Math.round((z1 - z0) / pitch), p = (z1 - z0) / n
    for (let k = 0; k < n; k++) {
      const a = z0 + (k + 0.5) * p - h / 2, b = a + h
      let x = s0
      for (const c of cut.filter((q: number[]) => q[2] < b + 0.02 && q[3] > a - 0.02).sort((u: number[], v: number[]) => u[0] - v[0])) { if (c[0] - 0.2 > x) fpoly(P, F, [[x, a], [c[0], a], [c[0], b], [x, b]], d); x = Math.max(x, c[1]) }
      if (s1 > x + 0.2) fpoly(P, F, [[x, a], [s1, a], [s1, b], [x, b]], d)
    }
  }

  // ---------------------------------------------------------------- facades
  /** Bay kinds. W wide window, Q four slim lights over a wide pair, T triple, U pair, V single, R the risalit, D portal bay, X six slim, P the stair bay with its own storeys. */
  type Bay = { k: 'W' | 'T' | 'U' | 'V' | 'R' | 'D' | 'X' | 'P'; s0: number; s1: number; top?: boolean; quiet?: boolean; gx?: number }
  /** A pilaster with its pink courses. At a `free` corner of the house, where one looks along the wall from behind, both colours lie in one plane; `top` closes one that ends below no cornice. */
  const pil = (F: Face, c: number, z1: number, w = 0.95, free = false, top = false) => {
    const l = c - w / 2, r = c + w / 2
    if (!detail || !free) { if (detail) fbox(S, F, l, r, 0, z1, 0, 0.14, 'kbt'); bands(F, l, r, detail ? 0.6 : 7.6, z1 - 0.2, detail ? 0.2 : 0.06); return }
    fbox(S, F, l, r, 0, z1, 0, 0.14, top ? 'fkb' : 'fkbt')
    const m = Math.round((z1 - 0.8) / 1.65), p = (z1 - 0.8) / m, nr = [-0.6, 0.6].map((k: number): V3 => { const q = Math.hypot(1, k); return [(F.o[0] + F.t[0] * k) / q, (F.o[1] + F.t[1] * k) / q, 0] }), st = (part: Part, a: number, b: number) => strip(part, [F.P(l, b, 0.14), F.P(r, b, 0.14)], [F.P(l, a, 0.14), F.P(r, a, 0.14)], nr, nr)
    let z = 0
    for (let k = 0; k < m; k++) { const a = 0.6 + (k + 0.5) * p - 0.26; st(S, z, a); st(P, a, a + 0.52); z = a + 0.52 }
    st(S, z, z1)
  }
  function bay(F: Face, b: Bay) {
    const c = (b.s0 + b.s1) / 2, w = b.s1 - b.s0, top = b.top ?? false, gs: Group[][] = [[], [], [], [], [], [], []]
    const g = (i: number, n: number, ww: number, p: number, kind: Kind, z0: number, z1: number, lintel = false) => gs[i].push({ c: c + (i < 2 ? b.gx ?? 0 : 0), n, w: ww, p, kind, z0, z1, lintel })
    if (b.k === 'W') { g(0, 1, 1.6, 0, 'rect', 1.35, 2.15); g(1, 1, 1.8, 0, 'rect', 3.5, 6.1); g(2, 1, 1.9, 0, 'rect', 7.9, 10.6); g(3, 1, 1.9, 0, 'rect', 11.95, 14.7); g(4, 1, 1.9, 0, 'rect', 16.2, 19); g(5, 2, 0.95, 1.42, 'round', 20.4, 22.2) }
    if (b.k === 'U') { g(0, 1, 1.6, 0, 'rect', 1.35, 2.15); g(1, 1, 1.9, 0, 'rect', 3.5, 6.1); g(2, 2, 0.95, 1.3, 'rect', 7.9, 10.6, true); g(3, 2, 1, 1.35, 'keel', 11.95, 14); g(4, 2, 1, 1.35, 'shoe', 16.2, 18.2); g(5, 3, 0.66, 0.95, 'round', 20.4, 22.3) }
    if (b.k === 'V') { g(1, 1, 0.95, 0, 'rect', 3.5, 6.1); g(2, 1, 1, 0, 'rect', 7.9, 10.6, true); g(3, 1, 1, 0, 'keel', 11.95, 14); g(4, 1, 1, 0, 'shoe', 16.2, 18.2); g(5, 1, 1, 0, 'round', 20.4, 22.2); if (top) g(6, 1, 0.9, 0, 'keel', 24.4, 26) }
    if (b.k === 'T' || b.k === 'D') {
      const q = Math.min(0.95, (w - 0.7) / 3.9), p = q * 1.36
      if (b.k === 'T') { g(0, 2, 1, 1.8, 'rect', 1.35, 2.15); g(1, 3, q, p, 'rect', 3.5, 6.1); g(2, 3, q, p, 'rect', 7.9, 10.6, true); g(3, 3, q, p, 'keel', 11.95, 14) }
      else { g(2, 3, 0.7, 1.2, 'rect', 9.1, 10.6); g(3, 3, q, p, 'rect', 11.95, 14.6, true) }
      g(4, 3, q, p, 'shoe', 16.2, 18.2); g(5, 3, q, p, 'round', 20.4, 22.2); if (top) g(6, 3, q, p, 'keel', 24.3, 26)
    }
    if (b.k === 'R') { g(2, 3, 1.55, 2.2, 'rect', 7.9, 10.6); g(3, 3, 1.45, 2.2, 'keel', 11.95, 13.75); g(4, 3, 1.45, 2.2, 'shoe', 16.2, 17.9); g(5, 3, 1.55, 2.2, 'round', 20.4, 22); g(6, 5, 0.9, 1.3, 'keel', 24.5, 26) }
    if (b.k === 'X' && !detail) { g(1, 2, 1.7, 2.7, 'rect', 3.7, 6.1); g(2, 6, 0.6, 0.88, 'rect', 7.9, 10.4, true); g(3, 3, 1.25, 1.7, 'keel', 11.95, 13.9); g(4, 3, 1.25, 1.7, 'shoe', 16.2, 18); g(5, 3, 1.25, 1.7, 'round', 20.4, 22.1); g(6, 3, 1.1, 1.7, 'keel', 24.5, 26) }
    if (b.k === 'X' && detail) { g(1, 2, 1.7, 2.7, 'rect', 3.7, 6.1); g(2, 6, 0.6, 0.88, 'rect', 7.9, 10.4, true); g(3, 3, 1.25, 1.7, 'keel', 11.95, 13.9); g(4, 3, 1.25, 1.7, 'shoe', 16.2, 18); g(5, 3, 1.25, 1.7, 'round', 20.4, 22.1); g(6, 5, 0.75, 1.1, 'keel', 24.5, 26) }
    if (b.k === 'P') { g(1, 2, 1, 1.4, 'keel', 10, 12.1); g(2, 2, 1, 1.4, 'shoe', 14.6, 16.7); g(3, 2, 1, 1.4, 'round', 18.9, 21.1) }
    const m = b.k === 'P' ? 4 : top ? 7 : 6, zz = b.k === 'P' ? [0, 9, 13.8, 18.2, Z[6]] : Z
    if (!detail) { if (top || !b.quiet) fpoly(S, F, [[b.s0, 0], [b.s1, 0], [b.s1, zz[m]], [b.s0, zz[m]]]) }
    for (let i = 0; i < m; i++) cell(F, b.s0, b.s1, zz[i], zz[i + 1], gs[i])
    if (b.k === 'P') { const q = (R: number): XY[] => Array.from({ length: 8 }, (_: unknown, i: number): XY => [c + R * Math.cos((TAU * (i + 0.5)) / 8), 22.75 + R * Math.sin((TAU * (i + 0.5)) / 8)]); fpoly(P, F, q(0.62), 0.06); fpoly(G, F, q(0.38), 0.12) }
    // the striped ground floor, its courses stopping at the windows
    const cut = [...gs[0], ...gs[1]].flatMap((q: Group) => Array.from({ length: q.n }, (_: unknown, i: number) => { const x = q.c + (i - (q.n - 1) / 2) * q.p; return [x - q.w / 2 - 0.02, x + q.w / 2 + 0.02, q.z0 - (detail ? 0.22 : 0), q.z1] }))
    if (detail && b.k !== 'R' && b.k !== 'D' && b.k !== 'P') bands(F, b.s0, b.s1, 0.9, 7, 0.06, cut, 1.5, 0.56)
  }
  const corn = (ln: XY[], z: number, o: { closed?: boolean; ends?: boolean } = {}) => {
    const a: XY[] = detail ? [[0, z - 0.25], [0.14, z - 0.2], [0.2, z + 0.15], [0.42, z + 0.3], [0.5, z + 0.62]] : [[-0.02, z - 0.25], [0.52, z + 0.35]]
    const b: XY[] = detail ? [[0.5, z + 0.62], [0.56, z + 0.62], [0.56, z + 0.78], [-0.45, z + 0.84]] : [[0.52, z + 0.35], [0.52, z + 0.72], [-0.45, z + 0.8]]
    run(S, ln, a, { ...o, ends: false }); run(D, ln, b, { ...o, ends: false })
    if (!o.closed && o.ends !== false) for (const e of [0, ln.length - 1]) { const F = e ? face(ln[e - 1], ln[e]) : face(ln[0], ln[1]); for (const t of triangulate([...a, ...b.slice(1), [-0.45, z - 0.25]])) poly(S, t.map(([d, h]: XY) => F.P(e ? F.L : 0, h, d)), [F.t[0] * (e ? 1 : -1), F.t[1] * (e ? 1 : -1), 0]) }
  }
  /** The stepped, pierced merlons of the cresting on a plan line, plates seen from both sides. */
  function crest(ln: XY[], z: number, h: number, d: number, closed = false, ends = true) {
    const L2 = offsetLine(ln, d, closed)
    if (detail) run(S, L2, [[0.07, z - 0.07], [0.07, z + h * 0.28], [-0.07, z + h * 0.28], [-0.07, z - 0.07]], { closed, ends })
    for (let i = 0; i < L2.length - (closed ? 0 : 1); i++) {
      const F = face(L2[i], L2[(i + 1) % L2.length]), n = Math.max(1, Math.round(F.L / (detail ? 1.58 : 3.4))), p = F.L / n
      for (let k = 0; k < n; k++) {
        const c = (k + 0.5) * p, u = p * 0.5, a = z + h * 0.2, y = (t: number) => z + h * t
        const q: XY[] = detail ? [[c - u * 0.78, a], [c + u * 0.78, a], [c + u * 0.36, y(0.6)], [c + u * 0.52, y(1)], [c - u * 0.52, y(1)], [c - u * 0.36, y(0.6)]] : [[c - u, y(-0.12)], [c + u, y(-0.12)], [c, y(1.1)]]
        fpoly(S, F, q, 0); fpoly(S, F, q, 0, -1)
      }
    }
  }
  const MAN: XY[] = detail ? [[-0.12, 24.05], [-0.3, 24.9], [-0.7, 25.9], [-1.25, 26.75], [-1.9, 27.3]] : [[-0.12, 24], [-0.62, 25.7], [-1.9, 27.3]]
  const mIn = (z: number) => { for (let i = 0; i < MAN.length - 1; i++) if (z <= MAN[i + 1][1]) return MAN[i][0] + ((z - MAN[i][1]) * (MAN[i + 1][0] - MAN[i][0])) / (MAN[i + 1][1] - MAN[i][1]); return -1.9 }
  /** A stretch of green mansard with its cresting below and above; dormers at [edge, s]. */
  function mansard(ln: XY[], dorm: Array<[number, number]>, ends = !detail) {
    run(T, ln, MAN, { ends: false })
    if (ends) for (const e of [0, 1]) { const F = e ? face(ln[ln.length - 2], ln[ln.length - 1]) : face(ln[0], ln[1]), sg = e ? 1 : -1; for (const t of triangulate([...MAN, [-1.9, 24.05]])) poly(S, t.map(([d, z]: XY) => F.P(e ? F.L - 0.08 : 0.08, z, d)), [F.t[0] * sg, F.t[1] * sg, 0]) }
    corn(ln, Z[6], { ends: true }); crest(ln, 24.3, 1.15, 0.22)
    const up = offsetLine(ln, -1.9)
    run(D, up, detail ? [[0.02, 27.1], [0.3, 27.2], [0.3, 27.42], [-0.35, 27.42], [-0.35, 27.2]] : [[0.3, 27.05], [0.3, 27.42], [-0.35, 27.25]], { ends: !detail }); crest(up, 27.42, 1.0, 0, false, false)
    for (const [i, s] of detail ? dorm : dorm.filter((_: unknown, k: number) => k % 2 === (dorm.length > 3 ? 1 : 0))) {
      const E = face(ln[i], ln[i + 1]), z0 = 24.45, f = mIn(z0) + 0.16, F = face(E.P(0, 0, f).slice(0, 2) as XY, E.P(E.L, 0, f).slice(0, 2) as XY), w = detail ? 1.35 : 1.7, z1 = 25.75
      const n = detail ? 6 : 3, arc = (r: number) => Array.from({ length: n + 1 }, (_: unknown, k: number): XY => [s + r * Math.cos((Math.PI * k) / n), z1 + r * Math.sin((Math.PI * k) / n)])
      const o = arc(w / 2), win = archShape(s, w * 0.63, z0 + 0.4, z1, detail ? 6 : 3), len = 1.15
      if (!detail) wall(P, F, [[s - w / 2, z0], [s + w / 2, z0], ...o], [{ shape: win, depth: 0.22, back: G }])
      else { // the reveal smooth round the bow, its sill flat
        const q = [...win.slice(1), win[0]], N = q.map(([x, h]: XY): V3 => { const u = s - x, v = Math.min(0, z1 - h), l = Math.hypot(u, v); return [(F.t[0] * u) / l, (F.t[1] * u) / l, v / l] })
        fpoly(P, F, [[s - w / 2, z0], [s + w / 2, z0], ...o], 0, 1, [win]); fpoly(G, F, win, -0.22); strip(P, q.map((k: XY) => F.P(k[0], k[1], 0)), q.map((k: XY) => F.P(k[0], k[1], -0.22)), N, N)
        poly(P, [F.P(...win[0], -0.22), F.P(...win[1], -0.22), F.P(...win[1], 0), F.P(...win[0], 0)], [0, 0, 1])
      }
      if (!detail) { const R = o.map((_: XY, k: number): V3 => { const a = (Math.PI * k) / n; return [F.t[0] * Math.cos(a), F.t[1] * Math.cos(a), Math.sin(a)] }), g0: XY[] = [[s + w / 2, z0], ...o, [s - w / 2, z0]], N: V3[] = [R[0], ...R, R[n]]; strip(D, g0.map((q: XY) => F.P(q[0], q[1], -1.1)), g0.map((q: XY) => F.P(q[0], q[1], 0)), N, N); continue }
      if (detail) { fpoly(S, F, rectShape(s, 0.85, z1 - 0.15, z1 - 0.04), -0.15); fpoly(S, F, rectShape(s, 0.09, z0 + 0.4, z1 - 0.15), -0.15) }
      for (const g of [-1, 1]) poly(P, [F.P(s + (g * w) / 2, z0, 0), F.P(s + (g * w) / 2, z1, 0), F.P(s + (g * w) / 2, z1, -len), F.P(s + (g * w) / 2, z0, -len * 0.3)], [g * F.t[0], g * F.t[1], 0])
      const R = arc(w / 2 + 0.1), nn = R.map((_: XY, k: number): V3 => { const a = (Math.PI * k) / n; return [F.t[0] * Math.cos(a), F.t[1] * Math.cos(a), Math.sin(a)] })
      strip(D, R.map((q: XY) => F.P(q[0], q[1], -len)), R.map((q: XY) => F.P(q[0], q[1], 0.05)), nn, nn)
      for (let k = 0; k < n; k++) { poly(D, [F.P(...o[k], 0), F.P(...R[k], 0.05), F.P(...R[k + 1], 0.05), F.P(...o[k + 1], 0)], F.N); }
      for (const g of [0, n]) poly(D, [F.P(...o[g], 0), F.P(...R[g], 0.05), F.P(...R[g], -len), F.P(...o[g], -len)], [0, 0, -1])
    }
  }
  /** The flat roofs behind the high cornice; in detail they cover its back edge. */
  const ZR = detail ? 28.29 : 28.1
  /** A raised part of the wall head: sides, back and roof of the attic behind the wall plane, cornice and cresting. */
  function raised(ln: XY[], depth: number, open: { ends?: boolean } = {}) {
    const q = offsetLine(ln, -depth), z0 = 23.4, z1 = ZR, m = ln.length - 1
    for (let i = 0; i < m; i++) { const F = face(q[i], q[i + 1]); poly(S, [F.P(0, 27.1), F.P(F.L, 27.1), F.P(F.L, z1), F.P(0, z1)], [-F.N[0], -F.N[1], 0]); poly(S, [[...ln[i], z1], [...ln[i + 1], z1], [...q[i + 1], z1], [...q[i], z1]] as V3[], [0, 0, 1]) }
    if (open.ends !== false) for (const e of [0, m]) { const F = e ? face(ln[m], q[m]) : face(q[0], ln[0]); poly(S, [F.P(0, z0), F.P(F.L, z0), F.P(F.L, z1), F.P(0, z1)], F.N) }
    const lp: XY[] = [q[0], ...ln, q[m]]
    corn(open.ends === false ? ln : lp, Z[7]); crest(open.ends === false ? ln : lp, 28.15, 1.1, 0.3)
  }
  const mid = (F: Face, s: number): XY => F.P(s, 0).slice(0, 2) as XY

  /** One of the two tiled portals: frame, round window in striped voussoirs, double door. `gz` = the ground outside. */
  function portal(F: Face, c: number, gz: number, w = 4.5) {
    const h = w / 2, d = 0.34, zt = 8.45, r = 0.98, cz = 6.05, E = face(mid(F, 0).map((v: number, i: number) => v + F.o[i] * d) as XY, mid(F, F.L).map((v: number, i: number) => v + F.o[i] * d) as XY)
    const door = rectShape(c, 1.9, 0, gz + 3.3), rose: XY[] = Array.from({ length: detail ? 16 : 10 }, (_: unknown, i: number): XY => { const a = (TAU * (i + 0.5)) / (detail ? 16 : 10); return [c + r * Math.cos(a), cz + r * Math.sin(a)] })
    if (detail) { fpoly(S, E, [[c - h, 0], [c - 0.95, 0], [c - 0.95, gz + 3.3], [c + 0.95, gz + 3.3], [c + 0.95, 0], [c + h, 0], [c + h, zt], [c - h, zt]], 0, 1, [rose]); K.reveal(S, E, rose, -0.3, 0); fpoly(G, E, rose, -0.3)
      K.reveal(S, E, door, -0.27, 0); fpoly(D, E, door, -0.27); fbox(S, E, c - 0.03, c + 0.03, gz, gz + 3.1, -0.27, -0.2, 'kbt')
      for (const g of [-1, 1]) for (const z of [0.4, 1.4, 2.35]) fbox(D, E, c + g * 0.48 - 0.32, c + g * 0.48 + 0.32, gz + z, gz + z + 0.75, -0.27, -0.17, 'k')
      fbox(S, E, c - 0.95, c + 0.95, 0, gz + 0.15, -0.27, -0.06, 'kblr')
    } else { fpoly(S, E, rectShape(c, w, 0, zt)); fpoly(G, E, rose, 0.12); fpoly(D, E, rectShape(c, 1.9, 0, gz + 3.3), 0.08) }
    fbox(S, F, c - h, c + h, 0, zt, 0, d, 'fkb')
    // voussoirs, alternately pink
    const n = detail ? 15 : 7, vr = Math.min(r + 0.62, h - 0.6)
    for (let i = 0; i < n; i += 2) { const a = -0.62 + ((Math.PI + 1.24) * i) / n, b = -0.62 + ((Math.PI + 1.24) * (i + 1)) / n, q = (R: number, t: number): XY => [c + R * Math.cos(t), cz + R * Math.sin(t)]; fpoly(P, E, [q(r + 0.08, a), q(vr, a), q(vr, b), q(r + 0.08, b)], 0.06) }
    // tile frame in two bands
    const t0 = h - 0.12, t1 = h - 0.55, zb = gz + 1.2
    for (const g of [-1, 1]) fpoly(T, E, [[c + g * t0, zb], [c + g * t1, zb], [c + g * t1, zt - 0.6], [c + g * t0, zt - 0.6]], 0.06)
    fpoly(T, E, [[c - t0, zt - 0.6], [c + t0, zt - 0.6], [c + t0, zt - 0.14], [c - t0, zt - 0.14]], 0.06)
    if (detail) {
      for (const g of [-1, 1]) { fpoly(T, E, rectShape(c + g * 1.2, 0.3, zb, gz + 3.75), 0.06); const m = Math.floor((zt - 0.6 - zb) / 0.62); for (let k = 0; k < m; k++) fpoly(S, E, Array.from({ length: 4 }, (_: unknown, i: number): XY => [c + g * (h - 0.335) + 0.19 * Math.cos((TAU * i) / 4), zb + 0.33 + k * 0.62 + 0.25 * Math.sin((TAU * i) / 4)]), 0.12) }
      fpoly(T, E, rectShape(c, 2.7, gz + 3.45, gz + 3.75), 0.06)
      const m = Math.floor((2 * t0) / 0.62); for (let k = 0; k < m; k++) fpoly(S, E, Array.from({ length: 4 }, (_: unknown, i: number): XY => [c - t0 + ((k + 0.5) * 2 * t0) / m + 0.25 * Math.cos((TAU * i) / 4), zt - 0.37 + 0.19 * Math.sin((TAU * i) / 4)]), 0.12)
      fpoly(S, E, [[c - 0.05, cz - r * 0.95], [c + 0.05, cz - r * 0.95], [c + 0.05, cz + r * 0.95], [c - 0.05, cz + r * 0.95]], -0.23)
      for (const y of [-0.4, 0.4]) fpoly(S, E, [[c - 0.85, cz + y - 0.05], [c + 0.85, cz + y - 0.05], [c + 0.85, cz + y + 0.05], [c - 0.85, cz + y + 0.05]], -0.23)
    }
    run(S, [E.P(c - h, 0).slice(0, 2) as XY, E.P(c + h, 0).slice(0, 2) as XY], [[0, zt - 0.05], [0.2, zt], [0.2, zt + 0.24], [-d, zt + 0.24]], { ends: true })
  }

  // ================= west front, Weisseritzstrasse =================
  const FW = face([-11.3, 38.48], [-10.9, -29.67]), sW = (y: number) => 38.48 - y
  const low = (F: Face, s0: number, s1: number) => { if (!detail) bands(F, s0, s1, 0.5, 7.1, 0.06, [], 0.82, 0.4) }
  const wing = (F: Face, list: Array<[Bay['k'], number, number, boolean?, number?]>) => { for (const [k, s0, s1, top, gx] of list) bay(F, { k, s0, s1, top, gx, quiet: true }); if (!detail) { let i = 0; while (i < list.length) { if (list[i][3]) { i++; continue } let j = i; while (j + 1 < list.length && !list[j + 1][3] && list[j + 1][1] === list[j][2]) j++; fpoly(S, F, rectShape((list[i][1] + list[j][2]) / 2, list[j][2] - list[i][1], 0, Z[6])); i = j + 1 } } }
  wing(FW, [['U', 0, 4.2], ['W', 4.2, 7.2], ['W', 7.2, sW(26.95)], ['T', sW(26.95), sW(21.2), true], ['T', sW(21.2), sW(15.2), true], ['T', sW(15.2), sW(9.7), true],
    ['W', sW(9.7), sW(5.6)], ['W', sW(5.6), sW(2.8)], ['W', sW(2.8), sW(-0.2)], ['D', sW(-0.2), sW(-5)], ['R', sW(-5), sW(-12.15), true], ['D', sW(-12.15), sW(-17.15)],
    ['W', sW(-17.15), sW(-19.95)], ['W', sW(-19.95), sW(-22.75)], ['W', sW(-22.75), sW(-25.5)], ['U', sW(-25.5), FW.L]])
  for (const y of [38, 34.3, -0.2, -5.48, -11.67, -17.15, -25.5, -29.2]) pil(FW, sW(y), y === -5.48 || y === -11.67 ? Z[7] - 0.2 : Z[6] - 0.2, 0.95, y === 38 || y === -29.2)
  portal(FW, sW(-2.6), 0.8); portal(FW, sW(-14.65), 0.95)
  { // the works entrance between the portals
    const c = sW(-8.57), gz = 0.8, dr = rectShape(c, 2.5, 0, gz + 3.7), off = 0.1
    if (detail) { K.reveal(S, FW, dr, 0, 0.3); fpoly(D, FW, dr, off); for (const g of [-1, 1]) for (const z of [0.4, 1.5, 2.6]) fbox(D, FW, c + g * 0.63 - 0.42, c + g * 0.63 + 0.42, gz + z, gz + z + 0.85, off, 0.2, 'k') } else fpoly(D, FW, dr, 0.08)
    for (const g of [-1, 1]) { fbox(S, FW, c + g * 1.5 - 0.25, c + g * 1.5 + 0.25, 0, gz + 3.7, 0, 0.3, 'kb'); fpoly(G, FW, rectShape(c + g * 2.35, 0.75, gz + 1, gz + 3.3), detail ? 0.07 : 0.08) }
    fbox(S, FW, c - 1.75, c + 1.75, gz + 3.7, gz + 4.2, 0, 0.34, 'k'); fpoly(T, FW, rectShape(c, 5.9, 6.35, 6.95), 0.07)
    const n = detail ? 11 : 5; for (let i = 0; i < n; i += 2) { const u = -2.95 + (5.9 * i) / n, v = u + 5.9 / n; fpoly(P, FW, [[c + u * 0.96, gz + 4.35], [c + v * 0.96, gz + 4.35], [c + v, 6.2], [c + u, 6.2]], 0.07) }
  }
  // ================= corner tower and south front =================
  const FD = face([-10.9, -29.67], [-7.38, -34.01]), FS = face([-7.38, -34.01], [12.28, -38.13])
  bay(FD, { k: 'T', s0: 0, s1: FD.L, top: true })
  const sB = 3.9, eB = FS.L - 3.7, st = (eB - sB) / 4
  wing(FS, [['U', 0, sB], ...[0, 1, 2, 3].map((i: number): [Bay['k'], number, number] => ['W', sB + i * st, sB + (i + 1) * st]), ['U', eB, FS.L]])
  for (const s of [0.5, sB, eB, FS.L - 0.5]) pil(FS, s, Z[6] - 0.2, 0.95, s < 1 || s > eB)
  // ================= east wing =================
  const FE = face([12.28, -38.13], [16.22, -18.63]), t1 = 5.75, t2 = 13.8
  wing(FE, [['U', 0, 5.0], ['X', t1, t2, true], ['U', 15.2, FE.L]])
  for (const [a, b] of [[5.0, t1], [t2, 15.2]]) fpoly(S, FE, [[a, 0], [b, 0], [b, Z[6]], [a, Z[6]]])
  for (const s of [0.5, FE.L - 0.5]) pil(FE, s, Z[6] - 0.2, 0.95, true)
  const FI = face([16.22, -18.63], [10.11, -17.36]), FJ = face([10.11, -17.36], [8.8, -15.44]), FR = face([8.8, -15.44], [8.74, 38.5]), sR = (y: number) => y + 15.44
  bay(FI, { k: 'T', s0: 0, s1: FI.L }); bay(FJ, { k: 'V', s0: 0, s1: FJ.L })
  pil(FI, 0.5, Z[6] - 0.2, 0.95, true); pil(FI, FI.L - 0.4, Z[6] - 0.2, 0.7)
  // ================= rear and north-east wing =================
  const wr = 3.95, tr = 5.2
  wing(FR, [['T', 0, tr], ...[0, 1, 2, 3].map((i: number): [Bay['k'], number, number, boolean, number] => ['W', tr + i * wr, tr + (i + 1) * wr, false, [0, -0.85, 0.85, 0][i]])])
  { const a = tr + 4 * wr; fpoly(S, FR, [[a, 0], [sR(9.7), 0], [sR(9.7), Z[6]], [a, Z[6]]]) }
  wing(FR, [['T', sR(9.7), sR(15.3), true], ['T', sR(15.3), sR(21), true], ['T', sR(21), sR(26.95), true], ['W', sR(26.95), sR(31)], ['W', sR(31), sR(33.9)]])
  bay(FR, { k: 'P', s0: sR(33.9), s1: FR.L })
  for (const s of [0.4, tr, tr + 2 * wr, sR(33.9), FR.L - 0.5]) pil(FR, s, Z[6] - 0.2, 0.95, s > sR(34), s > sR(34))
  portal(FR, sR(36.15), 0.95, 3.9)
  { // the rear entrance: tiled head on slim columns, keel-arched glazed door
    const c = tr + 2 * wr, gz = 1.6
    fbox(S, FR, c - 1.85, c + 1.85, 0, 7.2, 0, 0.42, 'kb'); fpoly(T, FR, [[c - 1.75, 3.9], [c - 1.3, 3.9], [c - 1.3, 6.3], [c + 1.3, 6.3], [c + 1.3, 3.9], [c + 1.75, 3.9], [c + 1.75, 7], [c - 1.75, 7]], 0.49)
    fpoly(G, FR, [[c - 1.05, gz], [c + 1.05, gz], ...head(c, 2.1, gz + 3.1, 'keel')], 0.49)
    for (const x of detail ? [-1.6, -1.27, 1.27, 1.6] : []) { const p = FR.P(c + x, 0, 0.55); lathe(S, p[0], p[1], [[0.17, gz - 1], [0.13, gz + 2.6], [0.2, gz + 2.9]], 6) }
    for (const x of detail ? [-0.35, 0.35] : []) fpoly(S, FR, rectShape(c + x, 0.1, gz, gz + 3.1), 0.55)
    if (detail) { fpoly(S, FR, rectShape(c, 2.1, gz + 3, gz + 3.12), 0.55); fbox(S, FR, c - 2, c + 2, 0, gz + 0.02, 0.42, 1.7, 'kb'); fbox(S, FR, c - 2.4, c + 2.4, 0, gz - 0.1, 1.7, 2.1, 'kb') }
  }
  // ================= north end =================
  const FN = face([8.74, 38.5], [-11.3, 38.48]), sN = (x: number) => 8.74 - x
  bay(FN, { k: 'V', s0: 0, s1: 3.4, top: true }); fpoly(S, FN, [[3.4, 0], [sN(2.3), 0], [sN(2.3), Z[7]], [3.4, Z[7]]])
  { const a = sN(2.3), b = sN(-5.4); bay(FN, { k: 'X', s0: a, s1: b, top: true }); const c = (a + b) / 2; fpoly(D, FN, rectShape(c, 1.8, 0.7, 2.95), 0.12); for (const g of [-1, 1]) fbox(S, FN, c + g * 1.05 - 0.14, c + g * 1.05 + 0.14, 0, 2.95, 0, 0.2, 'kb'); fbox(S, FN, c - 1.2, c + 1.2, 2.95, 3.2, 0, 0.24, 'k') }
  bay(FN, { k: 'U', s0: sN(-5.4), s1: FN.L }); pil(FN, 0.5, Z[7] - 0.2, 0.95, true); pil(FN, FN.L - 0.5, Z[6] - 0.2, 0.95, true)
  low(FW, 0, sW(-0.3)); low(FW, sW(-17), FW.L); low(FD, 0, FD.L); low(FS, 0, FS.L); low(FE, 0, FE.L); low(FI, 0, FI.L); low(FJ, 0, FJ.L); low(FR, 0, sR(34)); low(FN, 0, FN.L)
  // string course over the striped ground floor
  const str: XY[] = detail ? [[0, 7.05], [0.22, 7.15], [0.22, 7.4], [0, 7.5]] : [[0, 7], [0.28, 7.28], [0, 7.5]]
  for (const ln of [[mid(FW, 0), mid(FW, sW(-0.3))], [mid(FW, sW(-5)), mid(FW, sW(-12.15))], [mid(FW, sW(-17)), FD.a, FS.a, FE.a, FI.a, FJ.a, FR.a, mid(FR, sR(34.2))], [mid(FN, 0), mid(FN, FN.L)]]) run(S, ln as XY[], str, { ends: true })

  // ================= roofs =================
  const yW = (y: number): XY => mid(FW, sW(y)), xN = (x: number): XY => [x, 38.49]
  mansard([xN(-6), FW.a, yW(26.94)], [[0, 2.6], [1, 5.2], [1, 8.4]])
  mansard([yW(9.71), yW(-5)], [[0, 2.9], [0, 5.9], [0, 8.9], [0, 12.3]])
  mansard([yW(-12.15), yW(-29.67)], [[0, 2.5], [0, 6.4], [0, 9.4], [0, 12.2], [0, 15.4]])
  mansard([FS.a, FE.a, mid(FE, 5.3)], [[0, 2.2], [0, 5.4], [0, 8.4], [0, 11.4], [0, 14.6], [0, 17.6], [1, 2.7]])
  mansard([mid(FE, 14.4), FI.a, FJ.a, FR.a, [8.77, 9.71]], [[0, 2.9], [1, 3.3], [3, 1.6], [3, 3.6], [3, 6.2], [3, 9.2], [3, 12.4], [3, 15.4]])
  mansard([[8.76, 26.94], [8.74, 36.78]], [[0, 2.8], [0, 5.6]])
  raised([yW(-5), yW(-12.15)], 2.2); raised([mid(FR, sR(36.6)), FN.a, xN(-6)], 2.35); raised([mid(FE, 5.3), mid(FE, 14.4)], 2.4)
  { const F = face(mid(FR, sR(36.6)), FR.b); fpoly(S, F, [[0, Z[6] - 0.1], [F.L, Z[6] - 0.1], [F.L, Z[7]], [0, Z[7]]]) }
  const outl: XY[] = [FW.a, FD.a, FS.a, FE.a, FI.a, FJ.a, FR.a, FN.a]
  cap(S, offsetLine(outl, -1.55, true), 27.25)
  { // tower head: the diagonal and its returns
    const b1 = FW.P(FW.L - 4.4, 0).slice(0, 2) as XY, b2 = FS.P(3.6, 0).slice(0, 2) as XY, inn: XY = [-4.6, -28.6]
    const r = orient([FD.a, FD.b, [b2[0] - 0.6, b2[1] + 2.2], inn, [b1[0] + 2.2, b1[1]]], true)
    r.forEach((a: XY, i: number) => { const F = face(a, r[(i + 1) % r.length]); if (Math.abs(F.L - FD.L) < 0.01) return; poly(S, [F.P(0, 23.3), F.P(F.L, 23.3), F.P(F.L, ZR), F.P(0, ZR)], F.N) })
    cap(S, r, ZR); corn(r, Z[7], { closed: true }); crest(r, 28.15, 1.1, 0.3, true)
    // the little cupola: folded lantern, windows, ribbed copper dome
    const [x, y] = [-6.9, -30.2], n = 8
    lathe(S, x, y, [[2.7, 28], [2.55, 29.2], [2.05, 30.5], [2.05, 31.3]], n, { top: false, ph: 0 })
    if (detail) lathe(S, x, y, [[1.88, 31.05], [2.35, 31.2], [2.35, 31.4], [2, 31.45]], 16, { top: false })
    for (let i = 0; i < 8; i++) { const a = (TAU * (i + 0.5)) / 8, F = face([x + 2.7 * Math.cos(a - Math.PI / 8), y + 2.7 * Math.sin(a - Math.PI / 8)], [x + 2.7 * Math.cos(a + Math.PI / 8), y + 2.7 * Math.sin(a + Math.PI / 8)]), c = F.L / 2
      const at = (s: number, h: number): V3 => { const R = h < 29.2 ? 2.7 - ((h - 28) * 0.15) / 1.2 : h < 30.5 ? 2.55 - ((h - 29.2) * 0.5) / 1.3 : 2.05, d = (R - 2.7) * Math.cos(Math.PI / 8) + (detail ? 0.04 : 0.07); return F.P(s, h, d) }
      const pan = (q: XY[]) => fan(G, q.map(([s, h]: XY) => at(s, h)), F.N)
      if (detail) for (const g of [-1, 0, 1]) pan(archShape(c + g * 0.55, 0.36, 28.25, 28.95, 4)); else pan(rectShape(c, 1.3, 28.25, 29.1))
      if (detail) { pan(Array.from({ length: 6 }, (_: unknown, k: number): XY => [c + 0.17 * Math.cos((TAU * k) / 6) - 0.32, 29.65 + 0.17 * Math.sin((TAU * k) / 6)])); pan(Array.from({ length: 6 }, (_: unknown, k: number): XY => [c + 0.17 * Math.cos((TAU * k) / 6) + 0.32, 29.65 + 0.17 * Math.sin((TAU * k) / 6)])); pan(Array.from({ length: 6 }, (_: unknown, k: number): XY => [c + 0.17 * Math.cos((TAU * k) / 6), 30.15 + 0.17 * Math.sin((TAU * k) / 6)])) } }
    const prof: XY[] = detail ? [[2.1, 31.3], [2.32, 31.9], [2.28, 32.6], [2.0, 33.3], [1.4, 33.95], [0.6, 34.3], [0.12, 34.4]] : [[2.05, 31.2], [2.32, 32.1], [1.7, 33.6], [0.1, 34.4]]
    lathe(D, x, y, prof, detail ? 16 : 8, detail ? { ph: 0 } : { bottom: true })
    if (detail) for (let i = 0; i < 16; i++) { const a = (TAU * i) / 16; for (let k = 0; k < 5; k++) { const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], q = (r: number, z: number, b: number): V3 => [x + (r + 0.035) * Math.cos(a + b / r), y + (r + 0.035) * Math.sin(a + b / r), z]; poly(D, [q(r0, z0, -0.06), q(r0, z0, 0.06), q(r1, z1, 0.06), q(r1, z1, -0.06)], [Math.cos(a), Math.sin(a), 0.4]) } }
    lathe(D, x, y, [[0.1, 34.3], [0.06, 35.6]], 4, { top: false }); lathe(Au, x, y, [[0.05, 35.4], [0.18, 35.7], [0.05, 36.1]], 4, { bottom: true })
  }
  // ================= dome block =================
  const B: XY[] = [[-11.17, 26.95], [-11.13, 9.7], [8.78, 9.7], [8.76, 26.95]]
  for (const i of [1, 3]) { const F = face(B[i], B[(i + 1) % 4]); fpoly(S, F, [[0, 23.3], [F.L, 23.3], [F.L, 28.15], [0, 28.15]]) }
  cap(S, B, detail ? ZR : 28.2); corn(B, Z[7], { closed: true }); crest(B, 28.2, 1.35, 0.32, true)
  const [ox, oy] = DOME, ap = 8.5, tq = ap * Math.tan(Math.PI / 8), zr = 40.7
  const oct: XY[] = [[ap, -tq], [ap, tq], [tq, ap], [-tq, ap], [-ap, tq], [-ap, -tq], [-tq, -ap], [tq, -ap]].map(([x, y]: number[]): XY => [ox + x, oy + y])
  oct.forEach((a: XY, i: number) => {
    const F = face(a, oct[(i + 1) % 8])
    if (i % 2) { fpoly(S, F, [[0, 28.1], [F.L, 28.1], [F.L, zr], [0, zr]]); return }
    const c = F.L / 2, ns = i === 2 || i === 6, w = ns ? 1.05 : 0.85, h0 = ns ? 28.3 : 30, sp = ns ? 31.6 : 31.9
    const sh = [-1, 0, 1].map((g: number) => archShape(c + g * 1.75, w, h0, sp, detail ? 6 : 4)), o = [...sh, ...(ns ? ([[0.75, 34.3], [-0.75, 34.3], [0, 36.3]] as XY[]).map(([s, h]: XY): XY[] => Array.from({ length: 10 }, (_: unknown, k: number): XY => [c + s + 0.5 * Math.cos((TAU * k) / 10), h + 0.5 * Math.sin((TAU * k) / 10)])) : [])]
    wall(S, F, [[0, 28.1], [F.L, 28.1], [F.L, zr], [0, zr]], o.map((shape: XY[], k: number) => ({ shape, depth: 0.35, back: k < 3 ? A : G })))
    if (detail) for (const g of [-1, 0, 1]) { fpoly(S, F, rectShape(c + g * 1.75, w, sp - 0.1, sp + 0.04), -0.27); fpoly(S, F, rectShape(c + g * 1.75, 0.09, h0, sp - 0.1), -0.27) }
  })
  // folded corner pieces between the octagon and the block's corners
  const X = 9.75, Y = 8.55
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const v = (x: number, y: number, z: number): V3 => [ox + sx * x, oy + sy * y, z], tri = (a: V3, b: V3, c: V3, up = 0.4) => poly(S, [a, b, c], [sx * 0.7, sy * 0.7, up])
    for (const m of [0, 1]) {
      const q = (x: number, y: number, z: number) => (m ? v(y, x, z) : v(x, y, z)), out: V3 = m ? [0, sy, 0] : [sx, 0, 0]
      const e0: XY = [ap + 0.05, tq - 0.4], e2: XY = [ap + 0.05, 6.5], p: XY = [7.75, 4.3], n: XY = [7.1, 7.1], c: XY = [6.0, 6.0]
      tri(q(...e0, 37), q(...e2, 37), q(...p, 39.7)); tri(q(...e2, 37), q(...n, 36.6), q(...p, 39.7)); tri(q(...n, 36.6), q(...c, 38), q(...p, 39.7)) 
      poly(S, [q(...e0, 37), q(...p, 39.7), q(ap - 0.1, tq - 0.4, 37)], m ? [-sx, 0.1 * sy, 0.2] : [0.1 * sx, -sy, 0.2])
      poly(S, [q(...e0, 28.1), q(...e2, 28.1), q(...e2, 37), q(...e0, 37)], out); poly(S, [q(ap - 0.1, tq - 0.4, 28.1), q(...e0, 28.1), q(...e0, 37), q(ap - 0.1, tq - 0.4, 37)], m ? [-sx, 0, 0] : [0, -sy, 0])
      poly(S, [q(...e2, 28.1), q(...n, 28.1), q(...n, 36.6), q(...e2, 37)], m ? [sx, 0.2 * sy, 0] : [0.2 * sx, sy, 0])
      const k: XY = m ? [Y, X] : [X, Y]; tri(q(...e2, 33.4), q(...k, 28.4), q(...n, 34.6)); poly(S, [q(...e2, 28.1), q(...k, 28.1), q(...k, 28.4), q(...e2, 33.4)], out)
    }
  }
  run(S, oct, detail ? [[0, zr - 0.5], [0.1, zr - 0.4], [0.1, zr - 0.15], [0.3, zr], [0.3, zr + 0.2]] : [[0, zr - 0.4], [0.3, zr], [0.3, zr + 0.2]], { closed: true }); run(D, oct, [[0.3, zr + 0.2], [0.36, zr + 0.2], [0.36, zr + 0.34], [-0.5, zr + 0.42]], { closed: true })
  cap(S, offsetLine(oct, -0.45, true), zr + 0.38)
  // drum with thirty windows
  const R0 = 8.2, at = (r: number, a: number, z: number): V3 => [ox + r * Math.cos(a), oy + r * Math.sin(a), z], zd = 43.75
  lathe(S, ox, oy, detail ? [[R0, zr], [R0, 43.3], [R0 + 0.2, 43.45], [R0 + 0.28, zd]] : [[R0, zr], [R0, 43.3], [R0 + 0.28, zd]], detail ? 30 : 18, { top: false, ph: 0 })
  const nw = detail ? 30 : 18
  for (let i = 0; i < nw; i++) {
    const a0 = (TAU * i) / nw, F = face(at(R0, a0, 0).slice(0, 2) as XY, at(R0, a0 + TAU / nw, 0).slice(0, 2) as XY), c = F.L / 2
    fpoly(A, F, archShape(c, detail ? 0.95 : 1.3, 41.3, 42.5, detail ? 6 : 3), 0.07)
    if (detail) { fpoly(S, F, rectShape(c, 0.95, 42.4, 42.5), 0.13); fpoly(S, F, rectShape(c, 0.09, 41.3, 42.4), 0.13); const a = archShape(c, 0.95, 41.3, 42.5, 6), b = archShape(c, 1.42, 41.3, 42.5, 6); for (let k = 1; k < a.length; k++) { const j = (k + 1) % a.length; poly(S, [F.P(...a[k], 0.14), F.P(...b[k], 0.14), F.P(...b[j], 0.14), F.P(...a[j], 0.14)], F.N) } }
  }
  // ================= the great dome =================
  const PF: XY[] = [[8.62, 43.75], [8.66, 46.05], [8.55, 47.9], [8.38, 49.4], [8.12, 50.6], [7.62, 51.95], [6.75, 53.2], [5.6, 54.25], [4.2, 55.2], [2.6, 56.3], [1.2, 57.3], [0.62, 57.8]]
  const DN = detail ? 60 : 24, prof = detail ? PF.filter((_: XY, k: number) => k !== 3) : [0, 1, 3, 5, 7, 11].map((i: number) => PF[i])
  const slope = (k: number): XY => { const a = prof[Math.max(0, k - 1)], b = prof[Math.min(prof.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
  const shell = (part: Part, k0: number, k1: number, n: number) => { for (let k = k0; k < k1; k++) for (let i = 0; i < n; i++) {
    const a = (TAU * i) / n, b = (TAU * (i + 1)) / n, [u, w] = [slope(k), slope(k + 1)], nr = (s: XY, t: number): V3 => [s[0] * Math.cos(t), s[0] * Math.sin(t), s[1]]
    const p = [at(prof[k][0], a, prof[k][1]), at(prof[k][0], b, prof[k][1]), at(prof[k + 1][0], b, prof[k + 1][1]), at(prof[k + 1][0], a, prof[k + 1][1])], q = [nr(u, a), nr(u, b), nr(w, b), nr(w, a)]
    add(part, p[0], p[1], p[2], q[0], q[1], q[2]); add(part, p[0], p[2], p[3], q[0], q[2], q[3]) } }
  shell(D, 0, 1, DN); shell(A, 1, detail ? 7 : prof.length - 1, DN)
  if (detail) { // half the sides near the top: a ring that takes two to one, then thirty
    const nr = (k: number, t: number): V3 => { const s = slope(k); return [s[0] * Math.cos(t), s[0] * Math.sin(t), s[1]] }, v = (k: number, i: number) => at(prof[k][0], (TAU * i) / DN, prof[k][1]), w = (k: number, i: number) => nr(k, (TAU * i) / DN)
    for (let i = 0; i < DN; i += 2) { for (const [a, b, c] of [[[7, i], [7, i + 1], [8, i]], [[7, i + 1], [7, i + 2], [8, i + 2]], [[7, i + 1], [8, i + 2], [8, i]]]) add(A, v(a[0], a[1]), v(b[0], b[1]), v(c[0], c[1]), w(a[0], a[1]), w(b[0], b[1]), w(c[0], c[1])) }
    shell(A, 8, prof.length - 1, DN / 2)
  }
  { const r = Array.from({ length: DN }, (_: unknown, i: number) => at(PF[0][0], (TAU * i) / DN, PF[0][1])), q = Array.from({ length: DN }, (_: unknown, i: number) => at(R0 + 0.1, (TAU * i) / DN, PF[0][1])); for (let i = 0; i < DN; i++) { const j = (i + 1) % DN; poly(S, [q[i], q[j], r[j], r[i]], [0, 0, -1]) } }
  /** The dome's surface at height z, lifted by e; its chords are drawn with DN sides, so points between ribs dip by the sagitta. */
  const on = (a: number, z: number, e: number): V3 => { let k = 0; while (k < prof.length - 2 && z > prof[k + 1][1]) k++; const t = (z - prof[k][1]) / (prof[k + 1][1] - prof[k][1]), r = prof[k][0] + t * (prof[k + 1][0] - prof[k][0]), s = slope(k), v = slope(k + 1), n0 = s[0] + t * (v[0] - s[0]), n1 = s[1] + t * (v[1] - s[1]); return at(r + e * n0, a, z + e * n1) }
  const outN = (a: number, z: number): V3 => { const p = on(a, z, 0), q = on(a, z, 1); return [q[0] - p[0], q[1] - p[1], q[2] - p[2]] }
  const ribbon = (part: Part, pts: Array<[number, number]>, w: number, e: number) => { // a flat strip on the dome through [angle, z] points
    for (let i = 0; i < pts.length - 1; i++) {
      const [a0, z0] = pts[i], [a1, z1] = pts[i + 1], r = Math.hypot(on(a0, z0, 0)[0] - ox, on(a0, z0, 0)[1] - oy), dx = (a1 - a0) * r, dz = z1 - z0, l = Math.hypot(dx, dz), ux = (-dz / l) * w * 0.5, uz = (dx / l) * w * 0.5
      const r1 = Math.max(0.5, Math.hypot(on(a1, z1, 0)[0] - ox, on(a1, z1, 0)[1] - oy)), p = [on(a0 - ux / r, z0 - uz, e), on(a0 + ux / r, z0 + uz, e), on(a1 + ux / r1, z1 + uz, e), on(a1 - ux / r1, z1 - uz, e)], q = [outN(a0, z0), outN(a0, z0), outN(a1, z1), outN(a1, z1)]
      add(part, p[0], p[1], p[2], q[0], q[1], q[2]); add(part, p[0], p[2], p[3], q[0], q[2], q[3])
    }
  }
  const E1 = detail ? 0.08 : 0.16
  const zs = detail ? [50.7, 51.95, 53.2, 54.25, 55.2, 56.3, 57.2] : [49.6, 51.95, 54.25, 56.9]
  const nR = detail ? 60 : 12
  for (let i = 0; i < nR; i++) { const a = (TAU * i) / nR; ribbon(D, zs.slice(0, detail && i % 2 ? zs.length - 2 : zs.length).map((z: number): [number, number] => [a, z]), detail ? 0.17 : 0.24, E1) }
  if (detail) for (let i = 0; i < 60; i++) for (const g of [-1, 1]) { const a = (TAU * i) / 60, d = TAU / 60; ribbon(D, [[a, 49.35], [a + 2 * g * d, 50.7]], 0.15, 0.1 + (g > 0 ? 0 : 0.01)) }
  const rows = detail ? [46.65, 47.8, 48.85] : [46.9, 48.5], no = detail ? 18 : 15
  rows.forEach((z: number, k: number) => {
    if (detail) { const y = [46.12, 47.22, 48.32, 49.32][k]; ribbon(T, Array.from({ length: 61 }, (_: unknown, i: number): [number, number] => [(TAU * i) / 60, y]), 0.12, 0.09); if (k === 2) ribbon(T, Array.from({ length: 61 }, (_: unknown, i: number): [number, number] => [(TAU * i) / 60, 49.3]), 0.12, 0.09) }
    for (let i = 0; i < no; i++) {
      const a = (TAU * (i + (k % 2) / 2)) / no, r = 8.55, R = detail ? 0.44 : 0.45, m = detail ? 8 : 6, q = Array.from({ length: m }, (_: unknown, j: number) => on(a + (R * Math.cos((TAU * (j + 0.5)) / m)) / r, z + R * Math.sin((TAU * (j + 0.5)) / m), 0.1)), n = outN(a, z)
      fan(detail ? D : P, q, n); if (detail) fan(P, q.map((_: V3, t: number) => on(a + (0.31 * Math.cos((TAU * (t + 0.5)) / m)) / r, z + 0.31 * Math.sin((TAU * (t + 0.5)) / m), 0.17)), n)
      if (detail) { const b = a + Math.PI / no, s = 0.23; fan(T, [[-s, -s], [s, -s], [s, s], [-s, s]].map(([x, y]: number[]) => on(b + x / r, z + y, 0.12)), outN(b, z)) }
    }
  })
  // the name, five times round
  const LET: Record<string, { w: number; s: number[][] }> = { // strokes x0 y0 x1 y1 in letter heights
    Y: { w: 0.62, s: [[0.08, 0.98, 0.3, 0.6], [0.24, 0.6, 0.55, 0.6], [0.53, 1, 0.53, 0.18], [0.55, 0.2, 0.38, 0.09], [0.42, 0.085, 0, 0.085]] },
    E: { w: 0.56, s: [[0.085, 0, 0.085, 1], [0.1, 0.915, 0.56, 0.915], [0.1, 0.5, 0.48, 0.5], [0.1, 0.085, 0.56, 0.085]] },
    N: { w: 0.66, s: [[0.085, 0, 0.085, 1], [0.575, 0, 0.575, 1], [0.1, 0.92, 0.56, 0.08]] }, I: { w: 0.17, s: [[0.085, 0, 0.085, 1]] },
    D: { w: 0.62, s: [[0.085, 0, 0.085, 1], [0.1, 0.915, 0.44, 0.915], [0.1, 0.085, 0.4, 0.085], [0.535, 0.96, 0.535, 0.22], [0.55, 0.26, 0.38, 0.07]] },
    Z: { w: 0.64, s: [[0.02, 0.915, 0.62, 0.915], [0.53, 0.86, 0.11, 0.14], [0.02, 0.085, 0.64, 0.085]] },
  }
  const word = 'YENIDZE'.split(''), gap = 0.17, H = 1.7, W = word.reduce((s: number, l: string) => s + LET[l].w + gap, -gap), RL = 8.66
  const OUT: Record<string, number[][]> = {
    E: [[0, 0], [0.56, 0], [0.56, 0.17], [0.17, 0.17], [0.17, 0.415], [0.48, 0.415], [0.48, 0.585], [0.17, 0.585], [0.17, 0.83], [0.56, 0.83], [0.56, 1], [0, 1]], I: [[0, 0], [0.17, 0], [0.17, 1], [0, 1]],
    Z: [[0, 0], [0.64, 0], [0.64, 0.17], [0.24, 0.17], [0.62, 0.86], [0.62, 1], [0, 1], [0, 0.83], [0.4, 0.83], [0, 0.14]], N: [[0, 0], [0.17, 0], [0.17, 0.66], [0.49, 0], [0.66, 0], [0.66, 1], [0.49, 1], [0.49, 0.36], [0.17, 1], [0, 1]],
    Y: [[0, 0], [0.42, 0], [0.62, 0.15], [0.62, 1], [0.45, 1], [0.45, 0.68], [0.36, 0.68], [0.16, 1], [0, 1], [0.24, 0.52], [0.45, 0.52], [0.45, 0.24], [0.36, 0.17], [0, 0.17]],
  }
  /** Whether a point in letter heights lies inside a stroke: sides that end in another stroke are not drawn. */
  const within = ([x, y]: XY, [x0, y0, x1, y1]: number[]) => { const l = Math.hypot(x1 - x0, y1 - y0), u = ((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / l, v = ((y - y0) * (x1 - x0) - (x - x0) * (y1 - y0)) / l; return u > -1e-3 && u < l + 1e-3 && Math.abs(v) < 0.086 }
  for (let k = 0; k < 5; k++) {
    const a0 = (TAU * k) / 5 + 0.35, slot = TAU / 5
    let x = 0
    for (const l of word) { if (!detail && OUT[l]) { const am = a0 + ((x + LET[l].w / 2) * H) / RL; for (const t of triangulate(OUT[l] as XY[])) fan(S, t.map(([u, y]: XY) => at(RL + 0.1, a0 + ((x + u) * H) / RL, 44.05 + y * H)), [Math.cos(am), Math.sin(am), 0]) } else for (const [x0, y0, x1, y1] of LET[l].s) {
      const L = Math.hypot(x1 - x0, y1 - y0), px = (-(y1 - y0) / L) * 0.085, py = ((x1 - x0) / L) * 0.085, zl = 44.05, a = (u: number, o: number): number => a0 + ((x + u + o) * H) / RL
      const c: XY[] = [[a(x0, -px), zl + (y0 - py) * H], [a(x1, -px), zl + (y1 - py) * H], [a(x1, px), zl + (y1 + py) * H], [a(x0, px), zl + (y0 + py) * H]], am = (c[0][0] + c[2][0]) / 2
      // seen from outside, angles grow to the right-hand side of the wall, so the word reads left to right
      const fr = c.map(([b, z]: XY) => at(RL + (detail ? 0.3 : 0.1), b, z)), bk = c.map(([b, z]: XY) => at(RL - 0.05, b, z)), n: V3 = [Math.cos(am), Math.sin(am), 0]
      if (!detail) fan(S, fr, n)
      if (detail) { const N = fr.map((p: V3): V3 => { const m = [0, 1, 2].map((d: number) => p[d] - (fr[0][d] + fr[2][d]) / 2), l = Math.hypot(m[0], m[1], m[2]); return [m[0] / l, m[1] / l, m[2] / l] }); const C = N.map((p: V3): V3 => [0, 1, 2].map((d: number) => (n[d] + 0.5 * p[d]) / Math.sqrt(1.25)) as V3), loc: XY[] = [[x0 - px, y0 - py], [x1 - px, y1 - py], [x1 + px, y1 + py], [x0 + px, y0 + py]]; add(S, fr[0], fr[1], fr[2], C[0], C[1], C[2]); add(S, fr[0], fr[2], fr[3], C[0], C[2], C[3]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (LET[l].s.some((o: number[]) => o[0] !== x0 || o[1] !== y0 || o[2] !== x1 || o[3] !== y1 ? [loc[i], loc[j]].every((q: XY) => within(q, o)) : false)) continue; add(S, fr[i], fr[j], bk[j], C[i], C[j], N[j]); add(S, fr[i], bk[j], bk[i], C[i], N[j], N[i]) } }
    } x += LET[l].w + gap }
    const b = a0 + slot - ((slot - (W * H) / RL) / 2), r = 0.23; fan(S, Array.from({ length: 8 }, (_: unknown, i: number) => at(RL + (detail ? 0.3 : 0.1), b + (r * Math.cos((TAU * i) / 8)) / RL, 44.9 + r * Math.sin((TAU * i) / 8))), [Math.cos(b), Math.sin(b), 0])
  }
  // the gilt crown
  lathe(Au, ox, oy, detail ? [[0.95, 57.5], [0.72, 57.9], [0.5, 58.4], [0.5, 59], [0.62, 59.4], [0.85, 59.9], [0.85, 60.35]] : [[0.85, 57.5], [0.5, 58.4], [0.85, 59.9], [0.85, 60.4]], detail ? 12 : 8, {})
  if (detail) for (let i = 0; i < 8; i++) { const a = (TAU * i) / 8; lathe(Au, ox + 0.76 * Math.cos(a), oy + 0.76 * Math.sin(a), [[0.14, 60.3], [0.12, 60.65]], 4) }
  lathe(D, ox, oy, [[0.07, 60.2], [0.05, 62.2]], 4)

  // ================= turrets =================
  /** A shaft of n sides in alternating courses, only the sides from i0 to i1. In detail both colours lie in one surface, so no gap shows behind a course. */
  function shaft(cx: number, cy: number, r: number, z0: number, z1: number, n: number, i0: number, i1: number, pitch: number, h: number) {
    const m = Math.round((z1 - z0) / pitch), p = (z1 - z0) / m
    const f = (part: Part, a: number, b: number, from: number, to: number, e = 0) => { const N: V3[] = [], u: V3[] = [], v: V3[] = []; for (let i = from; i <= to; i++) { const t = (TAU * (i + 0.5)) / n, q = (z: number): V3 => [cx + (r + e) * Math.cos(t), cy + (r + e) * Math.sin(t), z]; N.push([Math.cos(t), Math.sin(t), 0]); u.push(q(b)); v.push(q(a)) } strip(part, u, v, N, N) }
    if (!detail) f(S, z0, z1, i0, i0 + n); else if (i1 < i0 + n) f(S, z0, z1, i1, i0 + n)
    for (let k = 0; k < m; k++) { const a = z0 + k * p; f(P, a + p - h, detail && k === m - 1 ? z1 : a + p - 0.02, i0, i1, detail ? 0 : 0.065); if (detail) f(S, k ? a - 0.02 : a, a + p - h, i0, i1) }
  }
  function turret(cx: number, cy: number, dir: number) {
    const n = 8, i0 = Math.round((dir / TAU) * 8) - 4 // sides facing out, dir = the middle of the outer arc
    shaft(cx, cy, 1.12, 0, 26.2, n, i0 + 1, i0 + 6, detail ? 1.35 : 6.5, detail ? 0.44 : 1.4)
    const m = detail ? 8 : 6
    if (!detail) lathe(S, cx, cy, [[1.12, 26.2], [1.66, 28.1], [1.5, 30.1], [0.9, 30.1], [0.84, 32.7], [1.14, 33.8], [0.62, 34.1], [0.68, 36.8], [0.18, 40]], m, { bottom: true, top: false })
    if (detail) lathe(S, cx, cy, detail ? [[1.12, 26.2], [1.27, 26.6], [1.27, 27], [1.45, 27.3], [1.45, 27.8], [1.66, 28.1], [1.66, 28.6], [1.5, 28.65], [1.5, 30.1]] : [[1.12, 26.2], [1.66, 28.2], [1.5, 30.1]], m)
    if (detail) lathe(S, cx, cy, detail ? [[0.9, 30], [0.84, 32.7], [1.12, 33.1], [1.12, 33.7]] : [[0.9, 29.9], [0.84, 32.8], [1.12, 33.2], [1.1, 34]], m)
    if (detail) lathe(S, cx, cy, detail ? [[0.62, 33.6], [0.58, 36.4], [0.74, 36.7], [0.74, 36.95], [0.2, 39.9]] : [[0.62, 33.9], [0.7, 36.8], [0.18, 40]], m, { top: false })
    lathe(T, cx, cy, detail ? [[0.24, 39.7], [0.33, 39.95], [0.15, 40.15], [0.1, 41.2], [0.2, 41.3], [0.09, 41.5]] : [[0.27, 39.7], [0.1, 41.5]], 4, { top: !detail })
    if (detail) lathe(Au, cx, cy, [[0.08, 41.4], [0.24, 41.95]], detail ? 4 : 3)
    if (detail) for (let i = 0; i < 8; i++) { const a = (TAU * i) / 8, c = Math.cos(Math.PI / 8), F = (r: number) => { const o: XY = [cx + r * c * Math.cos(a), cy + r * c * Math.sin(a)], t: XY = [-Math.sin(a), Math.cos(a)]; return face([o[0] - t[0], o[1] - t[1]], [o[0] + t[0], o[1] + t[1]]) }
      const g = F(1.5); fbox(S, g, 0.66, 1.34, 28.85, 29.95, 0, 0.09, 'kb'); const e = F(1.12); fbox(S, e, 0.76, 1.24, 33.65, 34.1, -0.22, 0, 'b')
      const w = F(0.87); if (i % 2 === 0) fpoly(G, w, archShape(1, 0.3, 31.6, 32.3, 4), 0.04)
      const b = (TAU * (i + 0.5)) / 8; lathe(S, cx + 1.48 * Math.cos(b), cy + 1.48 * Math.sin(b), [[0.19, 28.6], [0.13, 30.4], [0, 30.7]], 3) }
  }
  const TU: Array<[number, number, number]> = [[-11.55, 27.25, Math.PI], [-11.5, 9.1, Math.PI], [-5.4, 38.4, Math.PI / 2], [2.35, 38.4, Math.PI / 2], [9.0, 27.45, 0], [14.98, -24.5, 0], [13.35, -32.4, 0]]
  for (const [x, y, d] of TU) turret(x, y, d)

  // ================= the minaret chimney =================
  {
    const [x, y] = [11.55, 7.9], o = detail ? 1 : 0
    if (!o) K.prism(S, orient(Array.from({ length: 8 }, (_: unknown, i: number): XY => [x + 2.55 * Math.cos((TAU * (i + 0.5)) / 8), y + 2.55 * Math.sin((TAU * (i + 0.5)) / 8)]), true), 0, 7.2, {})
    const zb = o ? [1.5, 2.8, 4.1, 5.4, 6.6] : [3.4]
    for (let i = 0; i < 8; i++) {
      const a = (TAU * i) / 8, r = 2.55 * Math.cos(Math.PI / 8), t = 2.55 * Math.sin(Math.PI / 8), F = face([x + r * Math.cos(a) + t * Math.sin(a), y + r * Math.sin(a) - t * Math.cos(a)], [x + r * Math.cos(a) - t * Math.sin(a), y + r * Math.sin(a) + t * Math.cos(a)]), st = (part: Part, z0: number, z1: number, d = 0, e = 0) => fpoly(part, F, [[-e, z0], [F.L + e, z0], [F.L + e, z1], [-e, z1]], d)
      if (Math.cos(a) <= -0.8) { if (o) st(S, 0, 7.2); continue }
      if (!o) { for (const z of zb) st(P, z, z + 0.9, 0.06, 0.02); continue }
      for (const [k, z] of zb.entries()) { st(P, z, z + 0.5); st(S, k ? zb[k - 1] + 0.5 : 0, z) }
      st(S, 7.1, 7.2)
    }
    lathe(S, x, y, [[2.55, 7.1], [2.62, 7.3], [2.35, 7.6]], 8, { top: !detail })
    shaft(x, y, 2.35, 7.5, 27.3, 8, 0, 8, detail ? 1.27 : 3.3, detail ? 0.42 : 1.1)
    const balc = (r0: number, R: number, z0: number, z1: number) => {
      const zm = z1 - 1.5
      lathe(S, x, y, detail ? [[r0, z0], [r0 + (R - r0) * 0.35, z0 + 0.5], [r0 + (R - r0) * 0.4, z0 + 1.1], [R - 0.05, zm - 0.7], [R, zm - 0.3], [R, zm], [R - 0.15, zm + 0.05], [R - 0.15, z1]] : [[r0, z0], [R, zm - 0.2], [R - 0.1, z1]], 8, { bottom: true })
      if (detail) for (let i = 0; i < 8; i++) { const a = (TAU * i) / 8, c = Math.cos(Math.PI / 8), at2 = (r: number): Face => { const q: XY = [x + r * c * Math.cos(a), y + r * c * Math.sin(a)], t: XY = [-Math.sin(a), Math.cos(a)]; return face([q[0] - t[0], q[1] - t[1]], [q[0] + t[0], q[1] + t[1]]) }
        const h = (R - 0.15) * Math.sin(Math.PI / 8) - 0.22, F = at2(R - 0.15); fbox(S, F, 1 - h, 1 + h, zm + 0.25, z1 - 0.12, 0, 0.09, 'kb'); fpoly(D, F, rectShape(1, h * 0.7, zm + 0.45, z1 - 0.35), 0.15)
        const E = at2(r0); fbox(S, E, 0.62, 1.38, z0 + 0.35, zm - 0.6, -0.1, (R - r0) * 0.75, 'kt')
        const b = (TAU * (i + 0.5)) / 8; lathe(S, x + (R - 0.14) * Math.cos(b), y + (R - 0.14) * Math.sin(b), [[0.18, zm], [0.15, z1 + 0.25], [0, z1 + 0.55]], 4) }
    }
    balc(2.35, 2.95, 27.3, 31.3); shaft(x, y, 1.65, 31.2, 39.3, 8, 0, 8, detail ? 1.27 : 2.5, detail ? 0.42 : 0.85)
    balc(1.65, 2.25, 39.3, 42.6)
    const n = detail ? 12 : 8; shaft(x, y, 1.36, 42.5, 49, n, 0, n, detail ? 1.2 : 2.1, detail ? 0.42 : 0.8)
    lathe(S, x, y, detail ? [[1.36, 49], [1.5, 49.3], [1.55, 49.7], [1.78, 50.2], [1.78, 50.6]] : [[1.36, 49], [1.78, 50.2], [1.78, 50.6]], n, { bottom: !detail })
    lathe(S, x, y, detail ? [[1.2, 50.5], [1.18, 55.7], [1.34, 56.2], [1.37, 56.5], [1.56, 56.9], [1.56, 57.3]] : [[1.2, 50.5], [1.18, 55.7], [1.56, 56.9], [1.56, 57.3]], n)
    // gallery railing, wrought-iron cage, crescent
    if (detail) { for (const z of [50.95, 51.35, 51.75]) lathe(D, x, y, [[1.73, z - 0.05], [1.83, z - 0.05], [1.78, z + 0.05], [1.73, z - 0.05]], 12, { top: false }); for (let i = 0; i < 12; i++) { const a = (TAU * (i + 0.5)) / 12; limb(D, at0(x, y, 1.78, a, 50.5), at0(x, y, 1.78, a, 51.8), 0.05, 0.05, 3) } }
    else lathe(D, x, y, [[1.8, 50.6], [1.8, 51.5], [1.15, 51.55]], 8, { top: false })
    const C: XY[] = detail ? [[1.1, 57.2], [1.45, 57.9], [1.42, 58.6], [1.0, 59.4], [0.45, 60], [0.12, 60.7]] : [[1.15, 57.2], [1.5, 58.5], [0.12, 60.7]], nc = detail ? 10 : 4
    for (let i = 0; i < nc; i++) for (let k = 0; k < C.length - 1; k++) { const s = detail && k > 0 && k < 4 ? (i % 2 ? 0.16 : -0.16) : 0, f = (j: number) => (TAU * (i + 0.5)) / nc + (detail ? s * (j === 2 || j === 3 ? 1 : 0) : 0); limb(D, at0(x, y, C[k][0], f(k), C[k][1]), at0(x, y, C[k + 1][0], f(k + 1), C[k + 1][1]), detail ? 0.055 : 0.1, detail ? 0.055 : 0.1, 3) }
    if (detail) for (const [r, z] of [[1.45, 57.9], [1.42, 58.6], [1.0, 59.4]]) lathe(D, x, y, [[r - 0.05, z - 0.05], [r + 0.05, z - 0.05], [r, z + 0.05], [r - 0.05, z - 0.05]], 10, { top: false })
    lathe(D, x, y, [[0.12, 60.6], [0.06, 61.6]], 4)
    const m = detail ? 12 : 6, F = face([x - 1, y - 0.06], [x + 1, y - 0.06]), out: XY[] = [], inn: XY[] = []
    for (let i = 0; i < m; i++) { const a = (TAU * i) / m; out.push([1 + 0.48 * Math.cos(a), 62 + 0.48 * Math.sin(a)]); inn.push([1.08 + 0.27 * Math.cos(a), 62.06 + 0.27 * Math.sin(a)]) }
    fpoly(Au, F, out, detail ? 0.07 : 0, 1, [inn]); fpoly(Au, F, out, detail ? -0.07 : 0, -1, [inn]); if (detail) K.reveal(Au, F, inn, -0.07, 0.07)
    if (detail) out.forEach((p: XY, i: number) => { const q = out[(i + 1) % m], dx = q[0] - p[0], dy = q[1] - p[1]; poly(Au, [F.P(p[0], p[1], -0.07), F.P(q[0], q[1], -0.07), F.P(q[0], q[1], 0.07), F.P(p[0], p[1], 0.07)], [dy, 0, -dx]) })
  }
  function at0(x: number, y: number, r: number, a: number, z: number): V3 { return [x + r * Math.cos(a), y + r * Math.sin(a), z] }

  // ---- triangles that lie wholly inside a closed mass (turret shafts, wings, dome block, chimney) go
  if (detail) {
    const oct = (x: number, y: number, r: number, z: number, z0 = -1) => (p: V3) => p[2] < z && p[2] > z0 && [0, 1, 2, 3].every((k: number) => Math.abs((p[0] - x) * Math.cos((k * Math.PI) / 4) + (p[1] - y) * Math.sin((k * Math.PI) / 4)) < r * Math.cos(Math.PI / 8) - 0.002)
    const rect = (x0: number, x1: number, y0: number, y1: number, z: number) => (p: V3) => p[0] > x0 && p[0] < x1 && p[1] > y0 && p[1] < y1 && p[2] < z
    const mass = [...TU.flatMap(([x, y]: [number, number, number]) => [oct(x, y, 1.12, 26.2), oct(x, y, 1.45, 28.6, 27.3), oct(x, y, 1.45, 30.09, 27.3)]), oct(11.55, 7.9, 2.35, 27.3), rect(-10.5, 8.4, -28, 38.1, 23.4), rect(-10.75, 8.35, 10.1, 26.55, 28.15), (p: V3) => p[2] > 26.15 && rect(-11.12, 8.75, 9.75, 26.9, 28.15)(p)]
    for (const q of [S, P, G]) {
      const pos: number[] = [], nrm: number[] = [], uv: number[] = []
      for (let i = 0; i < q.triangles; i++) { const v = [0, 3, 6].map((k: number): V3 => [q.pos[i * 9 + k], -q.pos[i * 9 + k + 2], q.pos[i * 9 + k + 1]]); if (mass.some((m: (p: V3) => boolean) => v.every(m))) continue; pos.push(...q.pos.slice(i * 9, i * 9 + 9)); nrm.push(...q.nrm.slice(i * 9, i * 9 + 9)); uv.push(...q.uv.slice(i * 6, i * 6 + 6)) }
      q.pos = pos; q.nrm = nrm; q.uv = uv
    }
  }
  // ---- night: the dome glows from inside; the minaret and the dome's stone base are washed with light
  const lit = (p: V3): number => { const [x, y, z] = p, r = Math.hypot(x - ox, y - oy); if (Math.hypot(x - 11.55, y - 7.9) < 3.3) return z < 29 ? 0.05 : z < 32 ? 0.35 : 0.5; if (r < 9.4 && z > 43.8) return 0.4; if (r < 13 && z > 28.6) return 0.28; return z > 29 ? 0.18 : 0 }
  writeModel(`models/dresden-yenidze${detail ? '.detail' : ''}.glb`, 'dresden-yenidze', [
    { part: S, material: { ...finish('yenidze-plaster', 0xeadfca), floodlight: lit } },
    { part: P, material: { ...finish('yenidze-pink', 0xdb9f8b), ...(detail ? { floodlight: (p: V3) => (Math.hypot(p[0] - ox, p[1] - oy) < 9.2 && p[2] > 45 ? 0.55 : lit(p)) } : {}) } },
    { part: G, material: { ...finish('glass', 0x5b636a), roughness: 0.4 } },
    { part: T, material: { ...finish('yenidze-green-tile', 0x71875f), ...(detail ? { floodlight: (p: V3) => (p[2] > 45 && Math.hypot(p[0] - ox, p[1] - oy) < 9.2 ? 0.4 : 0) } : {}) } },
    { part: A, material: windowVariant(2, 0x625444) },
    { part: Au, material: { ...finish('yenidze-gold', 0xdcb04a), floodlight: () => 0.8 } },
  ])
}
if (import.meta.main) { buildYenidze(false); buildYenidze(true) }
