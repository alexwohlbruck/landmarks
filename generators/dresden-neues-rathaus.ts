/**
 * Neues Rathaus, Dresden: Karl Roth and Edmund Bräter, 1905-1910; burnt out in 1945, rebuilt with plainer roofs 1948-1965.
 *
 *   bun generators/dresden-neues-rathaus.ts
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, face, offsetLine, poly, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

// Frame: true east and north, metres from 13.7405, 51.04805. Heights: z = metres a.s.l. less 113.7.
/** Eaves (top of the wall), ridges of the common wings, the south front and the south-east wing, flat roofs. */
const Z = { wall: 23.2, cor: 24.1, e: 24.5, r: 32.0, s: 37.2, x: 38.8, flat: 25.6 }
type Q = 'e' | 'r' | 's' | 'x'
const at = (x: number, y: number, q: Q): V3 => [x, y, Z[q]]
/** Corners of the streets' walls, counterclockwise from the south-west. */
const P: XY[] = [[-77.03, -42.92], [-55.42, -44.16], [-55.62, -47.54], [19.85, -51.87], [20.04, -48.5], [47.76, -50.59], [50.95, -44.49], [54.38, -46.4], [81.68, 2.69], [77.6, 4.85], [82.71, 13.75], [55.05, 29.21], [5.7, 52.37], [-34.75, 68.21], [-39.1, 57.06], [-54.92, 16.07], [-68.6, 16.91], [-76.28, -30.0]]
/** Courtyards, clockwise (the open side to the right of travel). */
const A: XY[] = [[-63.46, -30.75], [-57.73, 3.32], [-37.94, 2.14], [-39.41, -32.12], [-54.68, -31.25]]
const B: XY[] = [[-27.16, -29.2], [-26.19, 1.44], [-4.75, 0.23], [-6.05, -30.32]]
const C: XY[] = [[5.92, -34.73], [7.01, -0.47], [16.62, -0.95], [29.38, 28.04], [49.96, 18.38], [57.53, 14.1], [30.0, -36.12], [20.79, -35.59]]
const D: XY[] = [[-12.78, 13.44], [0.61, 41.54], [18.66, 33.08], [9.0, 12.09]]
const E: XY[] = [[-42.58, 15.3], [-28.13, 52.77], [-10.19, 45.77], [-25.02, 14.21]]
const TC: XY = [31.95, -2.9] // the tower's axis

export function buildRathaus(detail: boolean, log = false) {
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  /** S sandstone, D dark old stone, R tiles, C copper, W glass, G gold */
  const S = new Part(), Dk = new Part(), R = new Part(), Cu = new Part(), W = new Part(), G = new Part()
  const all = [S, Dk, R, Cu, W, G]
  let last = 0
  const mark = (n: string) => { const t = all.reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n}: ${t - last}`); last = t }
  const { K, cap, run, rectW, lathe, sq, fl, fbox, statue, P2, arch, strip } = softKit(detail, { D: Dk, R, W })
  const ring = (r: XY[], f: (F: Face, i: number) => void) => r.forEach((a: XY, i: number) => f(face(a, r[(i + 1) % r.length]), i))

  // ================= openings =================
  const frame = (F: Face, c: number, w: number, z0: number, z1: number, o = 0.3, part: Part = Dk) => { if (!detail) return; fbox(part, F, c - w / 2 - o, c - w / 2, z0, z1, 0, 0.14, 'kb'); fbox(part, F, c + w / 2, c + w / 2 + o, z0, z1, 0, 0.14, 'kb'); fbox(part, F, c - w / 2 - o - 0.12, c + w / 2 + o + 0.12, z1, z1 + 0.42, 0, 0.26, 'k'); fbox(part, F, c - w / 2 - o - 0.12, c + w / 2 + o + 0.12, z0 - 0.3, z0, 0, 0.24, 'k') }
  const cross = (F: Face, c: number, w: number, z0: number, z1: number, nx: number, nz: number, dep: number) => { if (!detail) return; for (let i = 1; i < nx; i++) { const s = c - w / 2 + (w * i) / nx; poly(S, [F.P(s - 0.06, z0, 0.07 - dep), F.P(s + 0.06, z0, 0.07 - dep), F.P(s + 0.06, z1, 0.07 - dep), F.P(s - 0.06, z1, 0.07 - dep)], F.N) } for (let i = 1; i < nz; i++) { const h = z0 + ((z1 - z0) * i) / nz; poly(S, [F.P(c - w / 2, h - 0.06, 0.13 - dep), F.P(c + w / 2, h - 0.06, 0.13 - dep), F.P(c + w / 2, h + 0.06, 0.13 - dep), F.P(c - w / 2, h + 0.06, 0.13 - dep)], F.N) } }
  type Row = [number, number] // sill, head
  /** A plain window in the new stone fronts: reveal, a flat surround, a cross of bars. */
  const win = (F: Face, c: number, w: number, z0: number, z1: number, o: { nx?: number; nz?: number; dep?: number; rim?: number; d?: number; flush?: boolean } = {}): Open => {
    const dep = o.flush ? -0.05 : o.dep ?? 0.3, d = o.d ?? 0, q = o.rim ?? 0.2
    if (detail) {
      if (q) K.fpoly(S, F, [[c - w / 2 - q, z0 - q], [c + w / 2 + q, z0 - q], [c + w / 2 + q, z1 + q], [c - w / 2 - q, z1 + q]], d + (o.flush ? 0.14 : 0.08), 1, [[[c - w / 2, z0], [c + w / 2, z0], [c + w / 2, z1], [c - w / 2, z1]]])
      cross(F, c, w, z0, z1, o.nx ?? 2, o.nz ?? 2, dep - d)
    }
    return o.flush ? fl(sq(c, w, z0, z1)) : sq(c, w, z0, z1, dep)
  }
  /** An arch's surround as one flat band standing proud of the wall. */
  const ringBand = (F: Face, c: number, r: number, z: number, w: number, d: number, part: Part = S, lip = false, rim = false) => { const n = 6, q = (e: number, k: number): XY => [c + e * Math.cos((Math.PI * k) / n), z + e * Math.sin((Math.PI * k) / n)]; for (let k = 0; k < n; k++) { const a = q(r, k), b = q(r, k + 1), g = (Math.PI * (k + 0.5)) / n; K.fpoly(part, F, [a, q(r + w, k), q(r + w, k + 1), b], d); if (lip) poly(part, [F.P(a[0], a[1], -0.02), F.P(b[0], b[1], -0.02), F.P(b[0], b[1], d), F.P(a[0], a[1], d)], [-F.t[0] * Math.cos(g), -F.t[1] * Math.cos(g), -Math.sin(g)]); if (rim) { const u = q(r + w, k), v = q(r + w, k + 1); poly(part, [F.P(u[0], u[1], -0.02), F.P(v[0], v[1], -0.02), F.P(v[0], v[1], d), F.P(u[0], u[1], d)], [F.t[0] * Math.cos(g), F.t[1] * Math.cos(g), Math.sin(g)]) } } }
  const flat = (o: Open[]) => (detail ? o : o.map(fl))
  const E0 = face(P[7], P[8])

  // ================= south fronts, rebuilt plainly about 1950 =================
  const ROWS: Row[] = [[3.8, 6.2], [8.4, 10.6], [12.2, 15.5], [17.3, 19.5]]
  /** The glazed storey under the eaves: wide openings between slim piers, a rail before them. */
  const band = (F: Face, s0: number, s1: number, n: number): Open[] => Array.from({ length: n }, (_: unknown, i: number): Open => {
    const u = (s1 - s0) / n, c = s0 + (i + 0.5) * u, w = u - 0.7; cross(F, c, w, 21.95, 23.15, Math.max(3, Math.round(w / 0.9)), 1, 0.6)
    if (detail) K.fpoly(Dk, F, [[c - w / 2, 22.45], [c + w / 2, 22.45], [c + w / 2, 22.53], [c - w / 2, 22.53]], -0.2)
    if (i && detail) fbox(Dk, F, c - u / 2 - 0.35, c - u / 2 + 0.35, 21.85, 23.2, 0, 0.08, 'kb')
    return sq(c, w, 21.95, 23.15, 0.6)
  })
  const axes = (s0: number, s1: number, n: number) => Array.from({ length: n }, (_: unknown, i: number) => s0 + ((i + 0.5) * (s1 - s0)) / n)
  const plain = (i: number, cs: number[], strip: [number, number, number] | null, rows = ROWS, w = 1.65, extra: Open[] = []) => {
    const F = face(P[i], P[(i + 1) % P.length]); rectW(S, F, 0, F.L, 0, Z.wall + 0.3, flat([...cs.flatMap((c: number) => rows.map(([z0, z1]: Row) => win(F, c, w, z0, z1, { nx: 2, nz: z1 - z0 > 3 ? 3 : 2, flush: z0 > 16 }))), ...(strip ? band(F, ...strip) : []), ...extra])); return F
  }
  const under = (i: number) => run(S, [P[i], P[i + 1]], detail ? [[-0.05, 21.0], [0.12, 21.05], [0.28, 21.4], [0.28, 21.65], [-0.05, 21.7]] : [[-0.05, 21.0], [0.28, 21.5], [-0.05, 21.7]], {})
  for (const i of [0, 1, 2, 3, 4, 5]) under(i)
  plain(0, axes(1.2, 20.6, 4), [0.5, 21.2, 5]); plain(1, [], null); plain(3, [], null)
  { // the main front of seventeen axes with the entrance in the middle
    const F = face(P[2], P[3]), cs = axes(0.6, F.L - 0.6, 17), mid = cs[8], tri = [cs[7], cs[8], cs[9]], extra: Open[] = []
    for (const c of tri) {
      const dr = K.ARC; void dr; extra.push(arch(c, 2.7, 1.7, 4.45, 0.7, W), sq(c, 3.0, 7.75, 10.6, 0.45), sq(c, 3.0, 11.5, 19.5, 0.45))
      if (detail) {
        for (const [z0, z1] of [[7.75, 10.6], [11.5, 19.5]]) for (const g of [-1, 1]) { fbox(S, F, c + g * 0.82 - 0.14, c + g * 0.82 + 0.14, z0, z1, -0.45, 0.22, 'bk'); cross(F, c + g * 1.24, 0.5, z0, z1, 1, Math.round((z1 - z0) / 1.6), 0.45) }
        cross(F, c, 1.36, 7.75, 10.6, 2, 2, 0.45); cross(F, c, 1.36, 11.5, 15.6, 2, 3, 0.45); cross(F, c, 1.36, 16.3, 19.5, 2, 3, 0.45); fbox(S, F, c - 1.5, c + 1.5, 15.6, 16.2, -0.45, 0.05, 'k'); fbox(Dk, F, c - 0.68, c + 0.68, 12.35, 12.45, -0.2, -0.1, ''); fbox(Dk, F, c - 0.68, c + 0.68, 17.1, 17.2, -0.2, -0.1, '')
        cross(F, c, 2.7, 1.7, 4.45, 4, 1, 0.7); fbox(Dk, F, c - 1.35, c + 1.35, 4.3, 4.6, -0.7, -0.5, 'k'); ringBand(F, c, 1.35, 4.45, 0.35, 0.1, S, true, true)
        for (const s of [c - 1.15, c - 0.4, c + 0.4, c + 1.15]) fbox(G, F, s - 0.03, s + 0.03, 2.4, 3.3, -0.62, -0.52, 'kb')
      } else for (const g of [-1, 1]) for (const [z0, z1] of [[7.75, 10.6], [11.5, 19.5]]) K.fpoly(S, F, [[c + g * 0.82 - 0.16, z0], [c + g * 0.82 + 0.16, z0], [c + g * 0.82 + 0.16, z1], [c + g * 0.82 - 0.16, z1]], 0.17)
    }
    rectW(S, F, 0, F.L, 0, Z.wall + 0.3, flat([...cs.filter((c: number) => !tri.includes(c)).flatMap((c: number) => ROWS.map(([z0, z1]: Row) => win(F, c, 1.65, z0, z1, { nx: 2, nz: z1 - z0 > 3 ? 3 : 2, flush: z0 > 16 }))), ...band(F, 0.4, F.L - 0.4, 17), ...extra]))
    // the balcony on four dark pillars, the steps under it
    K.fbox(Dk, F, mid - 7.2, mid + 7.2, 7.0, 7.55, -0.1, 2.35, 'k')
    for (const g of [-7.0, -2.35, 2.35, 7.0]) K.fbox(Dk, F, mid + g - 0.25, mid + g + 0.25, 1.6, 7.1, 1.65, 2.2, 'tb')
    const rail = (z0: number, z1: number, d0: number, d1: number, s0: number, s1: number, n: number) => { if (!detail) { K.fpoly(Dk, F, [[s0, z1 - 0.12], [s1, z1 - 0.12], [s1, z1], [s0, z1]], d1); return } fbox(Dk, F, s0, s1, z1 - 0.07, z1, d0, d1, ''); for (let i = 0; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / n; fbox(Dk, F, s - 0.025, s + 0.025, z0, z1 - 0.05, d0 + 0.02, d1 - 0.02, 'bt') } }
    rail(7.5, 8.55, 2.15, 2.23, mid - 7.1, mid + 7.1, 28); if (detail) for (const g of [-7.1, 7.03]) fbox(Dk, F, mid + g, mid + g + 0.07, 8.48, 8.55, 0, 2.2, '')
    K.fbox(S, F, mid - 7.6, mid + 7.6, 0, 1.7, -0.1, 2.9, 'kb'); K.fbox(S, F, mid - 7.6, mid + 7.6, 0, 1.53, 2.8, 3.25, 'kb'); K.fbox(S, F, mid - 7.6, mid + 7.6, 0, 1.36, 3.2, 3.6, 'kb')
    if (detail) { // RATHAUS, in strokes
      const L: Record<string, number[][]> = { R: [[0, 0, 0, 1], [0, 1, 0.55, 1], [0.55, 1, 0.55, 0.5], [0, 0.5, 0.55, 0.5], [0.2, 0.5, 0.6, 0]], A: [[0, 0, 0.3, 1], [0.3, 1, 0.6, 0], [0.12, 0.35, 0.48, 0.35]], T: [[0, 1, 0.6, 1], [0.3, 0, 0.3, 1]], H: [[0, 0, 0, 1], [0.58, 0, 0.58, 1], [0, 0.5, 0.58, 0.5]], U: [[0, 0.1, 0, 1], [0.55, 0.1, 0.55, 1], [0, 0, 0.55, 0]], S: [[0, 0, 0.5, 0], [0.5, 0, 0.5, 0.5], [0, 0.5, 0.5, 0.5], [0, 0.5, 0, 1], [0, 1, 0.5, 1]] }
      const h = 0.34; ['R', 'A', 'T', 'H', 'A', 'U', 'S'].forEach((ch: string, i: number) => { for (const [x0, y0, x1, y1] of L[ch]) { const l = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / l) * 0.03, ny = ((x1 - x0) / l) * 0.03, q = (x: number, y: number): XY => [mid + (i - 3.3) * 0.46 + x * h, 7.11 + y * h]; const a = q(x0, y0), b1 = q(x1, y1); K.fpoly(G, F, [[a[0] - nx, a[1] - ny], [b1[0] - nx, b1[1] - ny], [b1[0] + nx, b1[1] + ny], [a[0] + nx, a[1] + ny]], 2.42) } }) }
  }
  { // the wing over the Ratskeller, three of its axes in a flat raised frame
    const F = face(P[4], P[5]), a = 12.6, b = 26.0
    rectW(S, F, 0, F.L, 0, Z.wall + 0.3, flat([...axes(0.8, 12.0, 3).flatMap((c: number) => ROWS.map(([z0, z1]: Row) => win(F, c, 1.65, z0, z1, { nx: 2, nz: z1 - z0 > 3 ? 3 : 2, flush: z0 > 16 }))), ...band(F, 0.5, F.L - 0.4, 7)]))
    rectW(S, F, a, b, 0, 20.4, flat(axes(a + 0.7, b - 0.7, 3).flatMap((c: number, k: number) => ROWS.map(([z0, z1]: Row) => win(F, c, 1.95, z0, z1, { nx: 3, nz: z1 - z0 > 3 ? 3 : 2, d: 0.55 })).concat(k === 1 ? [sq(c, 1.7, 1.5, 3.2, 0.5)] : []))), 0.55)
    K.fbox(S, F, a, b, 0, 20.4, -0.1, 0.55, 'fbk')
    if (detail) { const n = 5; for (let i = 1; i < 3; i++) { const s = a + 0.7 + ((b - a - 1.4) * i) / 3; fbox(S, F, s - 0.3, s + 0.3, 1.2, 19.9, 0.55, 0.63, 'kb') } void n }
    const m = (a + b) / 2, arc: XY[] = Array.from({ length: 11 }, (_: unknown, i: number): XY => [m - 3.6 * Math.cos((Math.PI * i) / 10), 0.55 + 3.4 * Math.sin((Math.PI * i) / 10)]), ln = arc.map(([s, d]: XY) => P2(F, s, d)) // the walled steps down to the cellar
    run(S, ln, [[0, 0], [0, 2.05], [-0.3, 2.05], [-0.3, 0]], {}); cap(Dk, ln, 1.45)
  }
  { const F = plain(5, [3.3], [0.4, 6.6, 2], ROWS, 1.95); void F; plain(6, [], null, ROWS, 1, [arch(1.95, 2.6, 2.0, 4.9, 1.2, S)]) }

  mark('south')
  // ================= the south-east front: an arcade, the hall's tall windows, a gallery under the eaves =================
  {
    const F = E0, m = 0.95, u = (F.L - 2 * m) / 12, cs = axes(m, F.L - m, 12), deep = 2.4
    rectW(S, F, 0, F.L, 0, 9.9, [...cs.map((c: number, i: number): Open => ({ ...arch(c, 2.85, 1.95, 5.1, i > 3 && i < 8 ? 1.4 : deep, S), reveal: S, cut: true } as Open)), ...(detail ? (o: Open[]) => o : () => cs.map((c: number) => fl(sq(c, 3.1, 7.4, 9.35))))(cs.flatMap((c: number): Open[] => [sq(c - 1.32, 0.55, 7.35, 9.35, 0.3), sq(c + 1.32, 0.55, 7.35, 9.35, 0.3), { ...sq(c, 1.55, 7.45, 9.35, 0.3) }]))])
    for (const [i, c] of cs.entries()) {
      if (detail) { // the framed middle light of the first floor, arch bands, a shield between the arches
        for (const [s0, s1, z0, z1] of [[-1.0, -0.77, 7.2, 9.6], [0.77, 1.0, 7.2, 9.6], [-0.77, 0.77, 7.2, 7.45], [-0.77, 0.77, 9.35, 9.6]]) fbox(S, F, c + s0, c + s1, z0, z1, 0, 0.26, 'k')
        ringBand(F, c, 1.425, 5.1, 0.48, 0.1, S, true); fbox(S, F, c - 0.2, c + 0.2, 6.5, 7.05, 0, 0.2, 'k')
        for (const g of [-1, 1]) fbox(S, F, c + g * 1.84 - 0.42, c + g * 1.84 + 0.42, 4.95, 5.15, 0, 0.09, 'k')
        if (i > 1 && i < 10) { const s = c - u / 2; K.extrude(S, F, [[s, 5.75], [s + 0.45, 6.0], [s + 0.5, 7.0], [s - 0.5, 7.0], [s - 0.45, 6.0]], 0, 0.14, { back: false }); K.lump(S, ...F.P(s, 6.5, 0.14), 0.28, 0.06, 0.34, Math.atan2(F.t[1], F.t[0]), 6) }
      }
      if (i > 3 && i < 8) { // the gilded gates of the Goldene Pforte
        const d = -1.3, w = 1.42
        if (detail) {
          K.fpoly(W, F, archShape(c, 2.85, 1.95, 5.1, 8), -1.36)
          fbox(G, F, c - w, c + w, 4.35, 4.55, d, d + 0.1, 'k'); fbox(G, F, c - w, c + w, 3.72, 3.8, d, d + 0.08, 'k'); fbox(G, F, c - w, c + w, 2.95, 3.03, d, d + 0.08, 'k'); fbox(G, F, c - w, c + w, 1.97, 2.1, d, d + 0.08, 'k')
          for (let k = 0; k <= 12; k++) { const s = c - w + 0.03 + ((2 * w - 0.06) * k) / 12, e = k % 6 ? 0.03 : 0.07, top = 5.1 + Math.sqrt(Math.max(0, 1.42 ** 2 - (s - c) ** 2)); K.fpoly(G, F, [[s - e, 1.97], [s + e, 1.97], [s + e, top], [s - e, top]], d + 0.05) }
          for (const [z0, z1, n, h] of [[2.1, 2.95, 3, 0], [3.8, 4.35, 2, 0], [4.55, 6.45, 6, 1]] as number[][]) for (let k = 0; k < n; k++) { const z = z0 + ((k + 0.5) * (z1 - z0)) / n, x = h && z > 5.1 ? Math.sqrt(Math.max(0, 1.4 ** 2 - (z - 5.1) ** 2)) : w; K.fpoly(G, F, [[c - x, z - 0.045], [c + x, z - 0.045], [c + x, z + 0.045], [c - x, z + 0.045]], d + 0.1) }
          lathe(G, ...P2(F, c, d + 0.4), [[0.05, 4.95], [0.2, 5.05], [0.22, 5.5], [0.05, 5.65]], 6, { bottom: true })
        } else K.fpoly(G, F, archShape(c, 2.85, 1.95, 5.1, 4), d)
      } else if (detail) K.fpoly(W, F, [[c - 0.3, 3.2], [c + 0.3, 3.2], [c + 0.3, 5.2], [c - 0.3, 5.2]], -deep + 0.08)
    }
    run(S, [P[7], P[8]], detail ? [[-0.05, 9.75], [0.1, 9.8], [0.3, 9.95], [0.3, 10.15], [-0.05, 10.25]] : [[-0.05, 9.75], [0.3, 10.0], [-0.05, 10.25]], {})
    // the hall
    rectW(S, F, 0, F.L, 9.9, 20.7, flat(cs.map((c: number) => sq(c, 3.35, 10.25, 19.2, 0.35))))
    for (const c of cs) {
      if (detail) { cross(F, c, 3.35, 13.3, 19.2, 4, 2, 0.35); for (const g of [-1, 1]) { fbox(S, F, c + g * 2.04 - 0.22, c + g * 2.04 + 0.22, 10.25, 19.2, 0, 0.14, 'kb'); cross(F, c + g * 1.32, 0.7, 10.25, 13.3, 1, 3, 0.35) } }
      const e = 0.95, d = 0.5 // the stone-framed balcony windows
      if (detail) {
        for (const [s0, s1, z0, z1] of [[-e, -0.7, 10.2, 13.25], [0.7, e, 10.2, 13.25], [-0.7, 0.7, 12.85, 13.25]]) fbox(S, F, c + s0, c + s1, z0, z1, -0.34, d, 'k')
        fbox(S, F, c - e - 0.12, c + e + 0.12, 13.2, 13.4, -0.34, d + 0.14, 'k'); K.fpoly(W, F, [[c - 0.7, 10.2], [c + 0.7, 10.2], [c + 0.7, 12.85], [c - 0.7, 12.85]], 0.2); fbox(S, F, c - 0.05, c + 0.05, 10.2, 12.85, 0.2, 0.3, 'kbt')
        for (const z of [10.35, 11.25]) fbox(G, F, c - 0.78, c + 0.78, z - 0.04, z + 0.04, d + 0.1, d + 0.18, ''); for (const s of [-0.75, -0.25, 0.25, 0.75]) fbox(G, F, c + s - 0.03, c + s + 0.03, 10.35, 11.25, d + 0.1, d + 0.16, 'bt')
        for (const s of [-0.5, 0, 0.5]) K.fpoly(G, F, Array.from({ length: 6 }, (_: unknown, k: number): XY => [c + s + 0.19 * Math.cos((k * Math.PI) / 3), 10.8 + 0.34 * Math.sin((k * Math.PI) / 3)]), d + 0.14)
      } else { K.fpoly(S, F, [[c - e, 10.2], [c + e, 10.2], [c + e, 13.3], [c - e, 13.3]], 0.17); K.fpoly(W, F, [[c - 0.7, 11.2], [c + 0.7, 11.2], [c + 0.7, 12.85], [c - 0.7, 12.85]], 0.26); K.fpoly(G, F, [[c - 0.7, 10.3], [c + 0.7, 10.3], [c + 0.7, 11.2], [c - 0.7, 11.2]], 0.26) }
    }
    run(S, [P[7], P[8]], detail ? [[-0.05, 19.85], [0.12, 19.95], [0.2, 20.2], [0.5, 20.35], [0.5, 20.65], [-0.05, 20.75]] : [[-0.05, 19.85], [0.5, 20.4], [0.5, 20.65], [-0.05, 20.75]], {})
    // the gallery: three openings to a bay between slender fins
    rectW(S, F, 0, F.L, 20.7, Z.wall + 0.3, detail ? axes(m, F.L - m, 36).map((c: number) => sq(c, u / 3 - 0.32, 20.95, 23.1, 0.9)) : cs.map((c: number) => fl(sq(c, u - 0.4, 20.95, 23.1))))
    // terrace, steps, ramp wall and the two bronze lions
    K.fbox(S, F, 0.2, F.L - 0.2, 0, 1.95, -2.5, 1.9, 'kb'); K.fbox(S, F, m + 2 * u, F.L - m, 0, 1.78, 1.8, 2.3, 'kb'); K.fbox(S, F, m + 2 * u, F.L - m, 0, 1.61, 2.2, 2.7, 'kb'); K.fbox(S, F, m + 2 * u, F.L - m, 0, 1.44, 2.6, 3.1, 'kb')
    K.fbox(S, F, -5.5, m + 2 * u, 0, 1.75, 1.8, 3.6, 'b'); K.fbox(S, F, -5.5, m + 2 * u, 0, 2.05, 3.4, 3.65, 'b')
    if (detail) { fbox(Dk, F, -5.3, m + 2 * u, 2.95, 3.0, 3.5, 3.55, ''); for (let i = 0; i < 9; i++) { const s = -5.2 + i * 1.8; fbox(Dk, F, s, s + 0.05, 2.0, 3.0, 3.5, 3.55, 'b') } }
    for (const s of [m + 4 * u - 0.1, m + 8 * u + 0.1]) {
      K.fbox(S, F, s - 0.75, s + 0.75, 0, 2.75, 2.1, 4.0, 'b'); const g = Math.atan2(F.o[1], F.o[0]), q = (f: number, r: number, z: number): V3 => F.P(s + r, z, 3.0 + f)
      if (detail) {
        K.lump(Cu, ...q(-0.35, 0, 3.15), 0.62, 0.5, 0.5, g, 8, 5); K.limb(Cu, q(-0.4, 0, 3.0), q(0.2, 0, 4.2), 0.5, 0.4, 8); K.lump(Cu, ...q(0.28, 0, 4.45), 0.46, 0.44, 0.58, g, 8, 5); K.lump(Cu, ...q(0.62, 0, 4.5), 0.28, 0.21, 0.22, g, 6, 4)
        for (const r of [-0.26, 0.26]) { K.limb(Cu, q(0.35, r, 4.0), q(0.55, r, 2.75), 0.17, 0.15, 6); K.lump(Cu, ...q(-0.2, r * 1.6, 3.0), 0.5, 0.2, 0.32, g, 6, 4) }
        K.limb(Cu, q(0.5, (s < F.L / 2 ? -1 : 1) * 0.62, 2.8), q(0.36, (s < F.L / 2 ? -1 : 1) * 0.62, 4.0), 0.36, 0.38, 7); fbox(Dk, F, s - 0.8, s + 0.8, 2.7, 2.87, 2.05, 4.05, 'b')
      } else { K.limb(Cu, q(-0.3, 0, 2.7), q(0.25, 0, 4.5), 0.62, 0.42, 5); K.lump(Cu, ...q(0.35, 0, 4.4), 0.45, 0.42, 0.55, g, 5, 3) }
    }
  }

  mark('se front')
  // ================= the north-east block with its storey in the roof =================
  const NR: Row[] = [[1.9, 4.0], [6.7, 8.9], [11.4, 13.9], [16.0, 18.2]]
  const low = (i: number, cs: number[]) => { const F = face(P[i], P[i + 1]); rectW(S, F, 0, F.L, 0, 20.9, flat(cs.flatMap((c: number) => NR.map(([z0, z1]: Row) => win(F, c, 1.45, z0, z1, { nx: 2, nz: 2, flush: true }))))); return F }
  low(8, [2.6]); low(9, axes(0.8, 9.6, 2)); low(10, axes(1, 31, 7))
  run(S, [P[8], P[9], P[10], P[11]], detail ? [[-0.1, 20.2], [0.08, 20.25], [0.2, 20.5], [0.55, 20.7], [0.6, 21.0], [-0.1, 21.05]] : [[-0.1, 20.2], [0.6, 20.8], [0.6, 21.0], [-0.1, 21.05]], {})
  run(R, [P[8], P[9], P[10], P[11]], [[0.45, 20.95], [0.03, Z.e - 0.01], [-0.35, Z.e + 0.32]], {})
  for (const [i, cs] of [[9, axes(0.8, 9.6, 2)], [10, axes(1, 31, 7)]] as Array<[number, number[]]>) { const F = face(P[i], P[i + 1]); for (const c of cs) { K.fbox(S, F, c - 0.75, c + 0.75, 21.2, 23.1, -0.2, 0.5, 'kb'); K.fpoly(W, F, [[c - 0.5, 21.45], [c + 0.5, 21.45], [c + 0.5, 22.85], [c - 0.5, 22.85]], 0.57); if (detail) { fbox(S, F, c - 0.05, c + 0.05, 21.45, 22.85, 0.5, 0.63, 'kbt'); fbox(R, F, c - 0.9, c + 0.9, 23.05, 23.2, -0.2, 0.65, 'k') } } }

  mark('ne block')
  // ================= the fronts of 1910 in the old streets =================
  const old = (i: number, m0: number, m1: number, n: number, o: { gate?: number; balcony?: number; plaster?: boolean } = {}) => {
    const F = face(P[i], P[(i + 1) % P.length]), cs = axes(m0, F.L - m1, n), u = (F.L - m0 - m1) / n, opens: Open[] = []
    for (const [k, c] of cs.entries()) {
      if (o.plaster) { // the plastered recess towards the Kreuzkirche
        opens.push(arch(c, 2.0, 2.0, 4.0, 0.35, W), win(F, c, 1.5, 7.2, 9.1), win(F, c, 1.5, 11.4, 14.0, { nz: 3 }), win(F, c, 1.5, 15.9, 17.8), win(F, c, 1.5, 20.7, 22.5))
        if (detail) { cross(F, c, 2.0, 2.0, 4.3, 3, 2, 0.35); ringBand(F, c, 1.0, 4.0, 0.42, 0.12, Dk); for (const g of [-1, 1]) fbox(Dk, F, c + g * 1.21 - 0.21, c + g * 1.21 + 0.21, 2.0, 4.0, 0, 0.12, 'k'); fbox(Dk, F, c - 1.55, c + 1.55, 1.75, 2.0, 0, 0.28, 'k') }
        continue
      }
      const gate = o.gate === k
      opens.push(arch(c, 2.5, 0.5, 2.8, 0.45, gate ? Dk : W), ...(detail ? [fl(sq(c, 1.2, 4.95, 6.1))] : []), win(F, c, 1.5, 8.0, 9.85, { flush: true }), win(F, c, 1.5, 11.85, 14.6, { rim: 0 }), win(F, c, 1.5, 16.75, 18.65, { flush: true }), detail ? win(F, c, 1.5, 21.35, 23.0, { flush: true }) : sq(c, 1.5, 21.35, 23.0))
      if (!detail) continue
      ringBand(F, c, 1.25, 2.8, 0.42, 0.1); if (!gate) { fbox(Dk, F, c - 1.25, c + 1.25, 2.75, 2.95, -0.45, -0.3, 'k'); cross(F, c, 2.5, 0.5, 2.8, 2, 1, 0.45) }
      for (const g of [-1, 1]) { K.fpoly(S, F, [[c + g * 0.95 - 0.16, 11.85], [c + g * 0.95 + 0.16, 11.85], [c + g * 0.95 + 0.16, 14.7], [c + g * 0.95 - 0.16, 14.7]], 0.1); fbox(S, F, c + g * 0.95 - 0.26, c + g * 0.95 + 0.26, 14.7, 15.1, 0, 0.36, 'kt') }
      { // the bowed hood: a wedge leaning out from the wall and its smooth back
        const a = 6, q = (r: number, j: number, d: number): V3 => { const f = 1 - (2 * j) / a; return F.P(c + r * 1.32 * f, 15.08 + r * 1.0 * (1 - f * f), d) }, js = Array.from({ length: a + 1 }, (_: unknown, j: number) => j), nn = (o: number, u: number) => js.map((): V3 => [F.o[0] * o, F.o[1] * o, u])
        strip(S, js.map((j: number) => q(0.74, j, -0.01)), js.map((j: number) => q(1.02, j, 0.36)), nn(0.8, -0.6), nn(0.8, -0.6)); strip(S, js.map((j: number) => q(1.02, j, 0.36)), js.map((j: number) => q(1.06, j, -0.01)), nn(0.2, 0.98), nn(0.2, 0.98))
      }
    }
    rectW(S, F, 0, F.L, 0, Z.wall + 0.3, flat(opens))
    const cn = (z0: number, z1: number, d: number, part: Part = S, ln: XY[] = [P[i], P[(i + 1) % P.length]]) => run(part, ln, detail ? (d < 0.3 ? [[-0.03, z0], [d, z0 + 0.1], [d, z1], [-0.03, z1 + 0.06]] : [[-0.03, z0], [d * 0.35, z0 + (z1 - z0) * 0.3], [d, z0 + (z1 - z0) * 0.7], [d, z1], [-0.03, z1 + 0.06]]) : [[-0.03, z0], [d, z0 + (z1 - z0) * 0.7], [-0.03, z1 + 0.06]], {})
    if (o.plaster) { cn(5.9, 6.25, 0.25, Dk); cn(18.9, 19.7, 0.45, Dk); return }
    // one run round each stretch of old fronts, so the corners are mitred
    const way = i === 11 ? P.slice(11, 16) : i === 16 ? [P[16], P[17], P[0]] : null
    if (way) { cn(19.75, 21.0, 0.55, S, way); cn(10.6, 10.95, 0.22, S, way); if (detail) { cn(6.4, 6.65, 0.15, S, way); cn(11.62, 11.82, 0.18, S, way) } }
    for (let k = 0; k <= n; k++) { const s = m0 + k * u; fbox(S, F, s - 0.5, s + 0.5, 11.0, 19.8, 0, 0.16, 'kb'); if (detail) { fbox(S, F, s - 0.6, s + 0.6, 18.95, 19.3, 0, 0.26, 'kt'); if (k % n) K.fpoly(S, F, [[s - 0.42, 21.05], [s + 0.42, 21.05], [s + 0.42, 23.2], [s - 0.42, 23.2]], 0.12); else fbox(S, F, s - 0.42, s + 0.42, 20.98, 23.25, 0, 0.12, 'kbt') } }
    if (o.balcony !== undefined) {
      const c = cs[o.balcony], h = u * 1.7; K.fbox(S, F, c - h, c + h, 6.55, 7.05, -0.05, 1.35, 'k'); for (const k of [-1.5, -0.5, 0.5, 1.5]) K.extrude(S, F, [[c + k * u - 0.3, 5.35], [c + k * u + 0.3, 5.35], [c + k * u + 0.42, 6.55], [c + k * u - 0.42, 6.55]], 0, 0.85, { back: false })
      K.fbox(S, F, c - h + 0.05, c + h - 0.05, detail ? 7.75 : 7.05, 7.95, 1.05, 1.3, ''); if (detail) { for (let k = 0; k < 21; k++) lathe(S, ...P2(F, c - h + 0.4 + ((2 * h - 0.8) * k) / 20, 1.17), [[0.1, 7.05], [0.06, 7.25], [0.12, 7.45], [0.06, 7.75]], 5, { top: false }); for (const g of [-1, 1]) K.fbox(S, F, c + g * (h - 0.2) - 0.16, c + g * (h - 0.2) + 0.16, 7.05, 7.95, 0, 1.3, 'k'); for (const k of [-1, 0, 1]) fbox(S, F, c + k * u - 1.3, c + k * u + 1.3, 10.35, 10.6, 0, 0.5, 'k') }
    }
  }
  old(11, 0.8, 0.6, 13, { gate: 6, balcony: 6 }); old(12, 0.6, 1.0, 10); old(13, 0.7, 0.7, 3); old(14, 0.8, 0.6, 10); old(15, 0.6, 0.6, 3, { plaster: true }); old(16, 0.9, 0.2, 11, { gate: 5 }); old(17, 0.2, 0.9, 3)

  mark('old fronts')
  // ================= courtyards: plastered walls with plain windows =================
  const blocks: XY[][] = [[[-63.16, -17.47], [-55.79, -18.64], [-53.99, -7.38], [-61.36, -6.21]], [[-7.97, 23.54], [-3.07, 21.2], [-0.94, 25.67], [-5.84, 28.02]], [[-37.58, 32.11], [-31.25, 29.68], [-27.1, 40.55], [-33.43, 42.97]]]
  const inside = (q: XY, r: XY[], g = 0.8) => r.every((a: XY, i: number) => { const b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / L > -g })
  for (const r of [A, B, C, D, E]) ring(r, (F: Face) => {
    const n = Math.floor((F.L - 0.8) / (detail ? 4.2 : 5)), cs = n > 0 ? axes(0.6, F.L - 0.6, n) : []
    rectW(S, F, 0, F.L, 0, Z.wall + 0.3, cs.flatMap((c: number) => ([[2.2, 4.0], [6.6, 8.6], [11.2, 13.4], [15.8, 17.7], [20.3, 21.9]] as Row[]).filter(([z0, z1]: Row) => {
      const q = P2(F, c, 0.8); if (r === B && z0 < 13) return false; if (z0 < 26 && blocks.some((k: XY[]) => inside(q, k))) return false
      if (r === C && z0 < 25 && (Math.hypot(q[0] - TC[0], q[1] - TC[1]) < 12 || (q[0] > 38.5 && q[1] < 0.5 && q[1] > -19.5))) return false; void z1; return z0 > (detail ? 12 : 15)
    }).map(([z0, z1]: Row) => fl(sq(c, 1.4, z0, z1)))))
  })
  const eaves = (r: XY[], closed: boolean) => {
    run(S, r, detail ? [[-0.2, Z.wall], [0.1, Z.wall], [0.2, Z.wall + 0.4], [0.6, Z.wall + 0.6], [0.7, Z.cor]] : [[-0.2, Z.wall], [0.05, Z.wall], [0.7, Z.cor]], { closed, ends: false })
    run(R, r, [[0.7, Z.cor], [-0.35, Z.e + 0.32]], { closed, ends: false })
  }
  for (const r of [A, B, C, D, E]) eaves(r, true)
  eaves([...P.slice(11), ...P.slice(0, 9)], false)
  { // the ends of the high eaves and of the tiled storey where the two meet
    const end = (part: Part, i: number, far: boolean, q: XY[]) => { const F = face(P[i], P[i + 1]), g = far ? 1 : -1; poly(part, q.map(([d, z]: XY) => F.P(far ? F.L : 0, z, d)), [F.t[0] * g, F.t[1] * g, 0]) }
    const hi: XY[] = [[0, 22.9], [0.1, 22.9], ...(detail ? [[0.1, Z.wall], [0.2, Z.wall + 0.4], [0.6, Z.wall + 0.6]] as XY[] : [[0.05, Z.wall]] as XY[]), [0.7, Z.cor], [0, 24.58]], back: XY[] = [[-0.6, 22.9], [0, 22.9], [0, 24.58], [-0.35, Z.e + 0.32], [-0.6, Z.e + 0.32]], lo: XY[] = [[-0.02, 21.045], [0.444, 21.01], [0.219, 22.9], [-0.02, 22.9]], up: XY[] = [[0.1, 22.9], [0.219, 22.9], [0.184, 23.2], [0.1, 23.2]]
    end(S, 11, false, hi); end(S, 7, true, hi); end(R, 11, false, back); end(R, 7, true, back); end(R, 10, true, lo); end(R, 8, false, lo); end(R, 10, true, up); end(R, 8, false, up)
  }
  mark('walls')

  // ================= roofs =================
  const e = (p: XY) => at(p[0], p[1], 'e')
  const r1 = at(-70.2, -36.83, 'r'), r2 = at(-50.35, -38.08, 'r'), r3 = at(-63.12, 10.06, 'r'), r4 = at(-50.91, 9.32, 'r'), r5 = at(-31.49, 8.15, 'r'), r6 = at(-21.27, 7.53, 'r'), r7 = at(1.69, 6.24, 'r'), r8 = at(12.89, 5.48, 'r')
  const r10 = at(-33.82, -37.2, 'r'), r11 = at(-0.8, -39.1, 'r'), r12 = at(15.69, -41.62, 'r'), r13 = at(43.7, -43.64, 'r'), r14 = at(47.5, -37.59, 'r'), r15 = at(-31.36, 60.46, 'r'), r16 = at(-2.08, 49.01, 'r'), r17 = at(3.16, 46.96, 'r'), r18 = at(26.92, 35.8, 'r'), r19 = at(52.5, 23.8, 'r'), r20 = at(74.69, 10.97, 'r')
  const s1 = at(-47.0, -39.87, 's'), s2 = at(12.17, -43.26, 's'), x1 = at(67.71, -1.3, 'x'), x2 = at(49.23, -34.01, 'x')
  const b5 = at(-27.28, -32.83, 'e'), b6 = at(-6.21, -34.04, 'e'), n1 = at(63.16, 12.5, 'e'), n2 = at(36.44, -36.42, 'e'), n3 = at(38.5, -37.8, 'e'), n4 = at(76.76, 3.37, 'e')
  const p = P.map(e), a = A.map(e), b = B.map(e), c = C.map(e), d = D.map(e), f = E.map(e)
  const roofs: V3[][] = [
    [p[16], p[17], r1, r3], [a[0], a[1], r3, r1], [p[17], p[0], r1], [p[0], p[1], r2, r1], [a[4], a[0], r1, r2], // west wing and its south-west corner
    [p[2], p[3], s2, s1], [a[4], r2, p[1], p[2], s1], [p[3], p[4], r12, c[7], s2], [a[4], s1, s2, c[7], c[0], r11, b6, b5, r10, a[3]], [b[3], b[0], r10, r11], // south front
    [p[4], p[5], r13, r12], [n3, c[6], c[7], r12, r13], [p[5], p[6], r14, r13], [n3, r13, r14],
    [p[7], p[8], x1, x2], [p[8], p[9], n1, x1], [n1, n2, x2, x1], [x2, n2, n3, r14, p[6], p[7]], // south-east wing
    [p[10], p[11], r19, r20], [p[9], p[10], r20, n4], [c[4], n4, r20, r19],
    [p[11], p[12], r17, r18, r19], [c[4], r19, r18, c[3]], [d[2], r18, r17, d[1]], [d[2], d[3], r8, r18], [c[2], c[3], r18, r8], // Kreuzstrasse and north
    [p[14], p[15], r4, r15], [f[0], f[1], r15, r4], [p[13], p[14], r15], [p[12], p[13], r15, r16, r17], [d[1], r17, r16], [f[2], r16, r15, f[1]], [f[2], f[3], r6, r16], [d[0], d[1], r16, r6],
    [a[1], a[2], r5, r4, r3], [b[1], b[2], r7, r6, r5], [c[1], c[2], r8, r7], [p[16], r3, r4, p[15]], [f[0], r4, r5, r6, f[3]], [d[0], r6, r7, r8, d[3]], // the long middle wing
    [a[2], a[3], r10, r5], [b5, b[0], b[1], r5, r10], [b[2], b[3], b6, r11, r7], [c[0], c[1], r7, r11],
  ]
  for (const q of roofs) poly(R, q, [0, 0, 1])
  // the annexe behind the south-east wing and the link to the tower: flat roofs
  // it runs on under the slopes at both ends, so no gap opens beside them
  { const q: XY[] = [[29.2, -37.7], [41.6, -41.2], [68.2, 10.4], [58.3, 15.5], C[5], C[6]]; cap(Cu, q, Z.flat); for (const i of [3, 4, 5]) { const F = face(q[i], q[(i + 1) % 6]); rectW(S, F, 0, F.L, Z.e - 0.6, Z.flat) } }
  // small dormers: nine with bowed heads on the south-east roof, eight square ones over the main front
  const dorm = (i: number, ridge: V3, ss: number[], z: number, w: number, h: number, bow: boolean) => {
    const F = face(P[i], P[i + 1]), run0 = -((ridge[0] - P[i][0]) * F.o[0] + (ridge[1] - P[i][1]) * F.o[1]), k = run0 / (ridge[2] - Z.e), d0 = -(z - Z.e) * k + 0.02, d1 = -(z + h + (bow ? 0.3 : 0.1) - Z.e) * k - 0.1
    for (const s of ss) {
      const n = bow ? (detail ? 5 : 3) : 1, top: XY[] = bow ? Array.from({ length: n + 1 }, (_: unknown, j: number): XY => [s + (w / 2) * Math.cos((Math.PI * (0.12 + 0.76 * j / n))) * 1.07, z + h - 0.1 + 0.4 * Math.sin(Math.PI * (0.12 + 0.76 * j / n))]) : [[s + w / 2, z + h], [s - w / 2, z + h]]
      if (detail) K.extrude(bow ? S : Dk, F, [[s - w / 2, z - 0.3], [s + w / 2, z - 0.3], ...top], d1, d0, { back: false }); else K.fbox(bow ? S : Dk, F, s - w / 2, s + w / 2, z - 0.3, z + h, d1, d0, 'kb'); K.fpoly(W, F, [[s - w / 2 + 0.2, z + 0.1], [s + w / 2 - 0.2, z + 0.1], [s + w / 2 - 0.2, z + h - 0.15], [s - w / 2 + 0.2, z + h - 0.15]], d0 + 0.07)
    }
  }
  dorm(7, x1, axes(4.6, E0.L - 4.6, 9), 26.6, 1.15, 1.25, true); dorm(2, s1, axes(2.6, face(P[2], P[3]).L - 2.6, 8), 27.0, 1.2, 1.2, false)
  mark('roofs')

  // ================= stair towers in the courts, glass roof =================
  const box = (q: XY[], z: number, part: Part = S) => { ring(q, (F: Face) => rectW(part, F, 0, F.L, 0, z)); cap(Cu, q, z) }
  box([[-63.16, -17.47], [-55.79, -18.64], [-53.99, -7.38], [-61.36, -6.21]], 26.3)
  box([[-7.97, 23.54], [-3.07, 21.2], [-0.94, 25.67], [-5.84, 28.02]], 32.7)
  box([[-37.58, 32.11], [-31.25, 29.68], [-27.1, 40.55], [-33.43, 42.97]], 26.0)
  { const h = 11.8, k = 17.0, g1: V3 = [-14.99, -6.95, k], g2: V3 = [-15.74, -26.91, k].map((v: number, i: number) => (i === 1 ? -22.5 : v)) as V3, q = B.map(([x, y]: XY): V3 => [x, y, h]); poly(W, [q[1], q[2], g1], [0, 0, 1]); poly(W, [q[2], q[3], g2, g1], [0, 0, 1]); poly(W, [q[3], q[0], g2], [0, 0, 1]); poly(W, [q[0], q[1], g1, g2], [0, 0, 1]) }
  // the low storeys round the tower's foot: a bowed stair hall to the south, the link to the south-east wing
  { const bow: XY[] = [[29.6, -12.2], [30.6, -16.0], [33.2, -17.9], [36.6, -18.7], [39.8, -18.2]], q: XY[] = [...bow, [45.2, -6.5], [45.4, 3.2], [39.2, 4.1], [32, 0]]
    ring(q, (F: Face, i: number) => { if (i < 4 || i === 5 || i === 6) rectW(S, F, 0, F.L, 0, 21.6) }); cap(Dk, q, 21.6); run(S, bow, [[0, 21.0], [0.3, 21.35], [0.3, 21.75], [-0.4, 21.75]], {}) }
  box([[39.6, -18.4], [49.5, -0.4], [43.8, -0.4], [40.0, -8]], 25.3)
  box([[-49.55, -23.09], [-44.27, -23.32], [-43.59, -7.3], [-48.94, -7.16]], 6.0) // a low pavilion standing in the west court
  mark('courts')

  // ================= tower =================
  /** A corner of the octagon, `r` from the axis; faces 1, 3, 5 and 7 carry the dials. */
  const crn = (r: number, k: number, da = 0): XY => { const g = ((-4.6 + 45 * k + da) * Math.PI) / 180; return [TC[0] + r * Math.cos(g), TC[1] + r * Math.sin(g)] }
  const oct = (r: number): XY[] => Array.from({ length: 8 }, (_: unknown, k: number) => crn(r, k))
  const loft = (part: Part, prof: XY[]) => { // eight flat sides between rings [r, z]
    for (let k = 0; k < prof.length - 1; k++) { const u = oct(prof[k][0]), v = oct(prof[k + 1][0]); u.forEach((a: XY, i: number) => { const j = (i + 1) % 8, F = face(a, u[j]), l = Math.hypot(prof[k + 1][1] - prof[k][1], prof[k + 1][0] - prof[k][0]); const nz = (prof[k][0] - prof[k + 1][0]) / l, no = (prof[k + 1][1] - prof[k][1]) / l; poly(part, [[...a, prof[k][1]], [...u[j], prof[k][1]], [...v[j], prof[k + 1][1]], [...v[i], prof[k + 1][1]]] as V3[], [F.o[0] * no, F.o[1] * no, nz]) }) }
  }
  const T0 = 10.5, T1 = 10.0, T2 = 8.75
  const stone = (r: number, z0: number, z1: number, f: (F: Face, c: number, k: number) => Open[]) => ring(oct(r), (F: Face, k: number) => rectW(Dk, F, 0, F.L, z0, z1, detail ? f(F, F.L / 2, k) : f(F, F.L / 2, k).map(fl)))
  // shaft: small windows one over the other
  stone(T0, 0, 55.4, (F: Face, c: number) => ([[30, 1.35], [40, 1.35], [50.3, 1.6]] as XY[]).slice(detail ? 0 : 1).map(([h, w]: XY): Open => { if (detail) { if (h > 45) frame(F, c, w, h, h + 2.1, 0.3); else K.fpoly(Dk, F, [[c - w / 2 - 0.3, h - 0.3], [c + w / 2 + 0.3, h - 0.3], [c + w / 2 + 0.3, h + 2.4], [c - w / 2 - 0.3, h + 2.4]], 0.1, 1, [[[c - w / 2, h], [c + w / 2, h], [c + w / 2, h + 2.1], [c - w / 2, h + 2.1]]]) } cross(F, c, w, h, h + 2.1, 2, 2, 0.4); return sq(c, w, h, h + 2.1, 0.4) }))
  if (detail) { run(Dk, oct(T0), [[0, 49.2], [0.14, 49.3], [0.14, 49.55], [0, 49.65]], { closed: true })
    // stone lost in the war, patched pale: small single blocks, thickest low down
    ring(oct(T0), (F: Face) => { for (let i = 0; i < 5; i++) { const s = 0.5 + rnd() * (F.L - 1.4), l = 0.3 + 0.35 * rnd(), z = 26 + Math.floor(28 * rnd() ** 1.3) * 0.8; if (Math.abs(s + l / 2 - F.L / 2) < 1.75 || Math.abs(z - 49.4) < 0.7) continue; poly(S, [F.P(s, z, 0.07), F.P(s + l, z, 0.07), F.P(s + l, z + 0.4, 0.07), F.P(s, z + 0.4, 0.07)], F.N) } }) }
  mark('t shaft')
  // the storey with the paired columns, over a balustrade
  const star = (r: number, d: number): XY[] => Array.from({ length: 8 }, (_: unknown, k: number): XY[] => { const a = crn(r, k, -9), b = crn(r, k, 9), u = crn(r + d, k, -8.4), v = crn(r + d, k, 8.4); return [a, u, v, b] }).flat()
  run(Dk, detail ? star(T0 + 0.05, 0.6) : oct(T0 + 0.6), detail ? [[-0.5, 53.4], [0.02, 54.1], [0.02, 55.1], [0.16, 55.2], [0.16, 55.45], [-0.95, 55.5]] : [[-0.9, 53.4], [0.12, 54.3], [0.12, 55.45], [-0.95, 55.5]], { closed: true })
  if (detail) ring(oct(T0), (F: Face) => { for (let i = 0; i < 6; i++) { const s = F.L / 2 + (i - 2.5) * 0.7; fbox(Dk, F, s - 0.1, s + 0.1, 54.2, 55.15, 0, 0.2, 'kbt') } })
  stone(T0 - 0.25, 55.3, 64.4, (F: Face, c: number) => { frame(F, c, 2.1, 55.7, 59.8, 0.35); frame(F, c, 1.6, 61.1, 62.4, 0.3); cross(F, c, 2.1, 55.7, 59.8, 3, 3, 0.5); cross(F, c, 1.6, 61.1, 62.4, 2, 1, 0.4); return [sq(c, 2.1, 55.7, 59.8, 0.5), sq(c, 1.6, 61.1, 62.4, 0.4)] })
  for (let k = 0; k < 8; k++) for (const g of [-1, 1]) {
    const a = crn(T0 + 0.05, k, g * 5.2)
    if (detail) lathe(Dk, a[0], a[1], [[0.66, 55.4], [0.66, 55.8], [0.51, 56.0], [0.45, 61.8], [0.7, 62.6]], 7, { top: false }); else lathe(Dk, a[0], a[1], [[0.6, 55.3], [0.6, 62.7]], 4, { top: false, ph: 0 })
  }
  // the main entablature, broken forward over the columns, under a copper ledge
  const CR = T0 + 0.05
  run(Dk, detail ? star(CR, 0.6) : oct(CR + 0.6), detail ? [[-0.9, 62.5], [0.1, 62.5], [0.1, 63.7], [0.3, 64.1], [0.72, 64.35], [0.78, 64.85]] : [[-0.9, 62.5], [0.1, 62.5], [0.1, 63.7], [0.76, 64.85]], { closed: true })
  { const o = offsetLine(detail ? star(CR, 0.6) : oct(CR + 0.6), 0.82, true), v = oct(T1 - 0.2); o.forEach((q: XY, i: number) => { const j = (i + 1) % o.length, k = detail ? Math.floor(i / 4) : i, A: V3 = [...q, 64.85], B: V3 = [...o[j], 64.85], c0: V3 = [...v[k], 65.75], c1: V3 = [...v[(k + 1) % 8], 65.75]; poly(Cu, !detail || i % 4 === 3 ? [A, B, c1, c0] : [A, B, c0], [0, 0, 1]) }) }
  mark('t columns')
  // the attic with round windows, scrolls at its corners and a balustrade
  stone(T1, 65.3, 70.0, () => [])
  ring(oct(T1), (F: Face) => { const c = F.L / 2, disc = (r: number, z: number, n: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [c + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n)]); if (detail) K.extrude(Dk, F, disc(0.82, 67.4, 10), 0, 0.14, { back: false }); K.fpoly(W, F, disc(0.56, 67.4, detail ? 10 : 6), detail ? 0.2 : 0.1); if (detail) for (let i = 0; i < 7; i++) { const s = c + (i - 3) * 0.7; fbox(Dk, F, s - 0.11, s + 0.11, 69.15, 69.95, 0, 0.18, 'kbt') } })
  run(Dk, oct(T1), detail ? [[0, 68.75], [0.24, 68.9], [0.24, 69.1], [0, 69.2]] : [[0, 68.75], [0.2, 69.1], [0.1, 70.3], [-0.4, 70.3], [-0.4, 68.9]], { closed: true })
  if (detail) run(Dk, oct(T1), [[0, 69.9], [0.24, 69.95], [0.24, 70.3], [-0.4, 70.3], [-0.4, 68.9]], { closed: true })
  cap(Dk, oct(T1), 69.2)
  for (let k = 0; k < 8; k++) {
    const g = ((-4.6 + 45 * k) * Math.PI) / 180, a = crn(T1 + 0.1, k), tx = -Math.sin(g), ty = Math.cos(g), F = face([a[0] - tx * 0.75, a[1] - ty * 0.75], [a[0] + tx * 0.75, a[1] + ty * 0.75])
    fbox(Dk, F, 0, 1.5, 65.2, 70.6, -0.9, 0.12, 'b'); if (detail) { const u: XY[] = [[0.12, 65.2], [1.05, 65.2], [0.95, 66.3], [0.45, 67.3], [0.3, 68.6], [0.12, 68.7]]; for (const s of [0, 1.5]) poly(Dk, (s ? u : [...u].reverse()).map(([d, z]: XY) => F.P(s, z, d)), [F.t[0] * (s ? 1 : -1), F.t[1] * (s ? 1 : -1), 0]); for (let i = 1; i < 5; i++) poly(Dk, [F.P(0, u[i][1], u[i][0]), F.P(1.5, u[i][1], u[i][0]), F.P(1.5, u[i + 1][1], u[i + 1][0]), F.P(0, u[i + 1][1], u[i + 1][0])], [F.o[0], F.o[1], 0.3]) }
    for (const s of detail && k % 2 ? [-0.42, 0.42] : [0]) statue(Dk, a[0] + tx * s - Math.cos(g) * 0.35, a[1] + ty * s - Math.sin(g) * 0.35, 70.55, s > 0 ? 2.25 : 2.4, g + s * 0.8, { side: s > 0 ? 1 : -1, pose: s > 0 && k % 2 ? 'raise' : 'stand' })
  }
  mark('t attic')
  // the clock storey
  stone(T2, 69.0, 77.3, (F: Face, c: number, k: number) => { if (k % 2) return []; frame(F, c, 1.5, 72.9, 75.0, 0.3); cross(F, c, 1.5, 72.9, 75.0, 2, 3, 0.4); return [sq(c, 1.5, 72.9, 75.0, 0.4)] })
  for (let k = 0; k < 8; k++) { const F = face(crn(T2, k), crn(T2, k + 1)); for (const s of k % 2 ? [] : [0.05, F.L - 0.95]) fbox(Dk, F, s, s + 0.9, 69.1, 76.3, -0.1, 0.28, 'kb') }
  for (const k of [1, 3, 5, 7]) { const F = face(crn(T2, k), crn(T2, k + 1)), H = face(crn(T2, k + 2), crn(T2, k + 3)), u = F.P(F.L - 0.25, 0), v = H.P(0.25, 0); run(Dk, [[u[0], u[1]], crn(T2, k + 1), crn(T2, k + 2), [v[0], v[1]]], detail ? [[0.0, 76.0], [0.3, 76.3], [0.3, 76.6], [0.85, 76.9], [0.9, 77.35], [-0.6, 77.6]] : [[0, 76.0], [0.3, 76.4], [0.9, 77.3], [-0.6, 77.6]], {}) }
  for (const k of [1, 3, 5, 7]) { // dials under their bowed gables
    const F = face(crn(T2, k), crn(T2, k + 1)), c = F.L / 2, n = detail ? 10 : 6, w = 3.3, zc = 76.6
    const bow: XY[] = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const u = Math.cos((Math.PI * i) / n); return [c + w * u, 77.1 + 2.9 * Math.sin((Math.PI * i) / n) ** 0.85] })
    K.extrude(Dk, F, [[c - w + 0.1, 72.6], [c + w - 0.1, 72.6], ...bow], -1.9, 0.7)
    for (let i = 0; i < n; i++) { const o = bow.map(([s, z]: XY): XY => [c + (s - c) * 1.1, z + 0.45]); if (detail) K.extrude(Dk, F, [bow[i], o[i], o[i + 1], bow[i + 1]], -1.8, 1.15, { back: true }) }
    if (detail) for (const s of [0.35, 1.0, F.L - 1.0, F.L - 0.35]) lathe(Dk, ...P2(F, s, 0.85), [[0.3, 72.6], [0.3, 72.9], [0.24, 73.0], [0.2, 76.4], [0.32, 76.75]], 6, { top: false, bottom: true })
    if (detail) fbox(Dk, F, 0.05, F.L - 0.05, 72.25, 72.65, 0.3, 1.2, '')
    const disc = (r: number, m: number): XY[] => Array.from({ length: m }, (_: unknown, i: number): XY => [c + r * Math.cos((2 * Math.PI * i) / m), zc + r * Math.sin((2 * Math.PI * i) / m)]), m = detail ? 24 : 10
    if (detail) K.extrude(G, F, disc(2.2, m), 0.65, 0.84, { back: false }); K.fpoly(S, F, disc(2.02, m), detail ? 0.91 : 0.86)
    if (detail) for (let i = 0; i < 12; i++) { const g = (i * Math.PI) / 6, cs = Math.cos(g), sn = Math.sin(g), q = (r: number, e: number): XY => [c + r * cs - e * sn, zc + r * sn + e * cs]; K.fpoly(G, F, [q(1.45, -0.08), q(1.9, -0.08), q(1.9, 0.08), q(1.45, 0.08)], 0.98) }
    const hand = (g: number, l: number, e: number, d: number) => { const cs = Math.cos(g), sn = Math.sin(g), q = (r: number, v: number): XY => [c + r * cs - v * sn, zc + r * sn + v * cs]; K.fpoly(Dk, F, [q(-0.35, -e), q(l, -e * 0.6), q(l, e * 0.6), q(-0.35, e)], d) }
    hand(-0.62, 1.05, 0.13, detail ? 1.05 : 0.95); hand(1.9, 1.6, 0.1, detail ? 1.12 : 1.02)
  }
  mark('t clock')
  // the steep dark metal roof in two steps with its round dormers, then the bell-shaped copper dome
  loft(Dk, detail ? [[8.7, 77.45], [7.75, 78.6], [7.15, 81.5]] : [[8.7, 77.45], [7.6, 79], [7.15, 81.5]]); run(Dk, oct(7.1), [[-0.05, 81.35], [0.26, 81.5], [0.24, 81.75], [-0.3, 81.85]], { closed: true }); loft(Dk, [[7.0, 81.7], [6.4, 85.5]])
  for (let k = 0; k < 8; k++) for (const [r, z] of (k % 2 ? [[6.72, 83.6]] : [[6.72, 83.6], [7.45, 80.0]]) as XY[]) {
    const F = face(crn(r, k), crn(r, k + 1)), c = F.L / 2, o = (q: number, m = 7): XY[] => Array.from({ length: m }, (_: unknown, i: number): XY => [c + q * Math.cos((2 * Math.PI * i) / m), z + q * Math.sin((2 * Math.PI * i) / m)])
    if (detail) { K.extrude(Cu, F, o(0.68), -0.6, 0.4, { back: false }); K.fpoly(W, F, o(0.42), 0.48); K.extrude(Cu, F, [[c - 0.28, z - 1.2], [c + 0.28, z - 1.2], [c + 0.4, z - 0.45], [c - 0.4, z - 0.45]], -0.5, 0.5, { back: false }) }
    else K.fpoly(Cu, F, [[c - 0.55, z - 0.6], [c + 0.55, z - 0.6], [c + 0.6, z + 0.3], [c, z + 0.7], [c - 0.6, z + 0.3]], 0.42)
  }
  const bell: XY[] = detail ? [[6.3, 85.3], [6.75, 85.35], [6.72, 85.65], [6.5, 86.5], [6.15, 87.4], [5.55, 88.2], [4.85, 89.0], [4.3, 89.9], [4.05, 90.7], [3.85, 91.5], [3.45, 92.3], [2.7, 92.85], [1.6, 93.1], [1.45, 93.4], [1.15, 93.45]] : [[6.3, 85.3], [6.75, 85.6], [6.15, 87.4], [4.85, 89.0], [4.0, 91.0], [3.3, 92.5], [1.5, 93.2], [1.15, 93.4]]
  loft(Cu, bell)
  if (detail) for (let k = 0; k < 16; k += 2) for (let i = 2; i < 13; i++) { // standing seams at the arrises and between them
    const q = (j: number): V3 => { const r = bell[j][0], u = crn(r, k >> 1), v = crn(r, (k >> 1) + 1), h = k % 2 ? 0.5 : 0; return [u[0] + (v[0] - u[0]) * h, u[1] + (v[1] - u[1]) * h, bell[j][1]] }, a = q(i), b2 = q(i + 1), l = Math.hypot(b2[0] - a[0], b2[1] - a[1], b2[2] - a[2])
    if (k % 2 === 0 || i < 11) K.limb(Cu, a, b2, k % 2 ? 0.06 : 0.1, k % 2 ? 0.06 : 0.1, 3); void l
  }
  lathe(Cu, TC[0], TC[1], [[1.35, 93.1], [1.45, 93.5], [1.2, 93.7], [1.0, 94.6], [1.05, 94.9], [0.85, 95.25]], 8, { ph: ((-4.6) * Math.PI) / 180 })
  mark('t dome')
  { // the gilded town-hall man, one arm stretched out over the city, a horn of plenty in the other
    const [x, y] = TC, g = (293 * Math.PI) / 180, fx = Math.cos(g), fy = Math.sin(g), q = (f: number, s: number, z: number): V3 => [x + fx * f - fy * s, y + fy * f + fx * s, 95.2 + z]
    if (!detail) { lathe(G, x, y, [[0.5, 95.2], [0.45, 97.25], [0.68, 98.55], [0.25, 99.2], [0.36, 99.65], [0, 100.15]], 5, { rot: g, sx: 0.8 }); K.limb(G, q(0, -0.4, 3.4), q(1.6, -0.95, 4.3), 0.2, 0.12, 4) }
    else {
      // the weight on the right leg, the left one a step ahead
      K.limb(G, q(-0.12, -0.2, 0), q(-0.06, -0.24, 1.15), 0.15, 0.23, 7); K.limb(G, q(-0.06, -0.24, 1.05), q(-0.02, -0.19, 2.35), 0.22, 0.32, 7)
      K.limb(G, q(0.3, 0.3, 0), q(0.42, 0.27, 1.15), 0.14, 0.21, 7); K.limb(G, q(0.42, 0.27, 1.08), q(0.02, 0.19, 2.35), 0.21, 0.32, 7)
      K.lump(G, ...q(0.42, 0.3, 0.12), 0.32, 0.14, 0.13, g, 6, 3); K.lump(G, ...q(0.02, -0.2, 0.12), 0.32, 0.14, 0.13, g, 6, 3)
      lathe(G, x, y, [[0.3, 97.1], [0.46, 97.4], [0.46, 97.65], [0.4, 98.05], [0.6, 98.65], [0.52, 98.95], [0.2, 99.12], [0.2, 99.35]], 8, { rot: g, sx: 0.7, bottom: true }); K.lump(G, ...q(0.04, 0, 4.48), 0.33, 0.28, 0.42, g, 8, 5)
      K.limb(G, q(0, -0.48, 3.5), q(0.75, -0.8, 3.75), 0.2, 0.15, 6); K.limb(G, q(0.72, -0.79, 3.74), q(1.5, -0.95, 4.25), 0.15, 0.1, 6); K.lump(G, ...q(1.55, -0.96, 4.29), 0.22, 0.12, 0.1, g, 6, 3)
      K.limb(G, q(0, 0.52, 3.55), q(-0.05, 0.8, 2.75), 0.19, 0.14, 6); K.limb(G, q(-0.05, 0.8, 2.75), q(0.45, 0.66, 2.55), 0.14, 0.1, 6)
      K.limb(G, q(0.5, 0.5, 1.9), q(0.42, 0.75, 3.1), 0.08, 0.3, 7); K.lump(G, ...q(0.4, 0.78, 3.15), 0.34, 0.34, 0.26, g, 7); lathe(G, x, y, [[0.75, 95.2], [0.7, 95.35]], 8)
      K.limb(G, q(-0.35, 0.35, 0.05), q(-0.3, 0.25, 3.5), 0.3, 0.2, 6)
    }
  }
  mark('t figure')
  // two stair turrets at corners of the shaft
  for (const k of [2, 5]) {
    const [x, y] = crn(11.5, k), z = 51.9, n = detail ? 14 : 7
    K.lathe(Dk, x, y, [[1.4, 0], [1.4, z]], n, { top: false }); K.lathe(Dk, x, y, [[1.4, z - 0.45], [1.62, z - 0.2], [1.62, z + 0.05], [1.2, z + 0.1]], n, { top: false })
    lathe(Cu, x, y, [[1.6, z], [1.5, z + 0.5], [1.1, z + 1.05], [0.5, z + 1.4], [0.12, z + 1.5], [0, z + (detail ? 1.9 : 1.55)]], n)
    for (let i = 0; i < 4; i++) { const g = ((-4.6 + 45 * k + (i - 1.5) * 38) * Math.PI) / 180, tx = -Math.sin(g), ty = Math.cos(g), r = 1.47; const F = face([x + r * Math.cos(g) - tx * 0.22, y + r * Math.sin(g) - ty * 0.22], [x + r * Math.cos(g) + tx * 0.22, y + r * Math.sin(g) + ty * 0.22]); if (detail) K.fpoly(W, F, [[0, 50.0], [0.44, 50.0], [0.44, 51.0], [0, 51.0]], 0) }
  }
  mark('tower')
  return { S, Dk, R, Cu, W, G }
}

/** Night, after the photos of December 2025: the south-east front washed from below and its arcade aglow, the tower lit in its upper half, the rest dark. */
const NF = face(P[7], P[8])
const flood = (p: V3, n: V3): number => {
  const dx = p[0] - P[7][0], dy = p[1] - P[7][1], s = dx * NF.t[0] + dy * NF.t[1], d = dx * NF.o[0] + dy * NF.o[1]
  if (s < -0.3 || s > NF.L + 0.3 || d < -2.6 || d > 1 || p[2] > 21.2) return 0
  if (p[2] < 6.6 && d < -0.02) return p[2] < 1.9 ? 0.3 : 1
  if (p[2] < 1.96) return 0.15
  return p[2] < 9.8 ? 0.3 : n[2] < -0.5 ? 0.9 : p[2] < 19.3 ? 0.55 : 0.75
}
const high = (k: number) => (p: V3): number => (Math.hypot(p[0] - TC[0], p[1] - TC[1]) > 14 || p[2] < 52 ? 0 : k * Math.min(1, 0.35 + (p[2] - 52) / 12))
if (import.meta.main) for (const detail of [false, true]) {
  const m = buildRathaus(detail, true)
  writeModel(`models/dresden-neues-rathaus${detail ? '.detail' : ''}.glb`, 'dresden-neues-rathaus', [
    { part: m.S, material: { ...finish('sandstone', 0xb3a488), floodlight: (p: V3, n: V3) => Math.max(flood(p, n), high(0.8)(p)) } },
    { part: m.Dk, material: { ...finish('sandstone-black', 0x625a4f), floodlight: (p: V3, n: V3) => Math.max(flood(p, n), high(1)(p)) } },
    { part: m.R, material: finish('tiles', 0xc07a55) },
    { part: m.Cu, material: { ...finish('patina', 0x9cbaa6), floodlight: high(0.6) } },
    { part: m.W, material: { ...PALETTE.window, name: 'glass' } },
    { part: m.G, material: { ...finish('gold', 0xd9ae4a), floodlight: (p: V3, n: V3) => Math.max(flood(p, n), high(0.8)(p)) } },
  ])
}
