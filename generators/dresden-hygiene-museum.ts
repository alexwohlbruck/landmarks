/**
 * Deutsches Hygiene-Museum, Dresden. Wilhelm Kreis, 1928 to 1930; renovated by Coop Himmelb(l)au to
 * 2010. A white block with a pillared stone portal between two pylons, two low forward wings with
 * courts, and three long exhibition wings with clerestories round a rear court.
 *
 * Plan frame: x along the front (north-east), y to the rear (north-west), before the bearing of
 * 302.09 deg. Heights in the code are metres above 112.0 m a.s.l.; `G` sets them on the lowest map
 * terrain under the footprint (y = 0).
 *
 * Sources
 * - OSM relation/5651 and its parts (ODbL): outline, courts, wings, lantern, corner roofs.
 * - GeoSN DOM1 (all roof heights) and DOP20 (skylights, roof boxes, ramp) (DL-DE-BY-2.0).
 * - Commons photos, titles and licences in the catalog entry.
 *
 * Measured: outline, roof heights; from the square-on photos of the front and the north-east side the
 *   portal, window rows, bands, clerestories, round window and tall slit.
 * Estimated: the courts' walls and windows, the south-west side's exact spacing (the mirror of the
 *   north-east one; photos show the same features), depth of the portal, buildings and windows of the rear court.
 *   Lit portal doors and outer wing windows follow the one evening photo, of the south-west wing's
 *   forecourt side.
 * Simplified: `G` stands the model 0.3 m above the survey, and the portal steps rise 0.42 m instead of
 *   about 1 m, so that the map's coarser terrain does not bury them. The poster tower in the forecourt
 *   stands free of the building; its boards are plain, with bars for lettering.
 * Left out: banners, the LINGNER letters over a door, street furniture and the bronze Ballwerfer,
 *   which stands apart on the lawn.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { discShape, face, makeKit, offsetLine, poly, rect, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'

const G = -0.1
const CX = 1.25 // axis of the portal

export function build(hi: boolean) {
  const P = new Part(), S = new Part(), Z = new Part(), W = new Part(), L = new Part(), R = new Part()
  const kit = makeKit(hi)

  /** A strip of wall between two heights with openings. */
  const strip = (p: Part, F: Face, z0: number, z1: number, opens: Open[] = [], s0 = 0, s1 = F.L) => kit.wall(p, F, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], opens)
  /** Window bars in front of a pane at depth d: verticals at `at` (0..1), rails at heights. */
  const bars = (F: Face, s: number, w: number, z0: number, z1: number, d: number, at: number[], rails: number[] = [], b = 0.09) => {
    if (!hi) return
    for (const u of at) kit.fbox(Z, F, s - w / 2 + u * w - b / 2, s - w / 2 + u * w + b / 2, z0, z1, d, d + 0.08, 'ktb')
    for (const z of rails) kit.fbox(Z, F, s - w / 2, s + w / 2, z - b / 2, z + b / 2, d, d + 0.1, 'klr')
  }

  // ---------------------------------------------------------------- forward wings
  const PIT = 2.77
  /** One side of a low wing: stone plinth, small windows, a stone band of large windows, a slab cornice. */
  const wing = (a: XY, b: XY, o: { n?: number; plain?: boolean; gate?: number } = {}) => {
    const F = face(a, b), n = o.n ?? Math.round(F.L / PIT), p = F.L / n
    const row = (z0: number, z1: number, w: number, dep: number, part: Part): Open[] => Array.from({ length: n }, (_: unknown, i: number): Open => {
      bars(F, (i + 0.5) * p, w, z0, z1, -dep, [0.62], [], 0.1)
      return { shape: rectShape((i + 0.5) * p, w, z0, z1), depth: dep, back: z0 < 5 && !o.plain ? W : L, reveal: part }
    })
    const wu = Math.min(2.15, p - 0.5), wl = Math.min(1.6, p - 0.9)
    if (o.plain) { strip(P, F, 0, 10.5, [...row(3.2, 4.8, wl, 0.3, P), ...row(7.75, 9.75, wl, 0.3, P)]); return }
    strip(S, F, 0, 3.05); strip(P, F, 3.05, 7.5, o.gate ? row(3.25, 4.85, wl, 0.3, P).slice(0, 3) : row(3.25, 4.85, wl, 0.3, P)); strip(S, F, 7.5, 10.1, row(7.8, 9.8, wu, 0.22, S)); strip(P, F, 10.1, 10.5)
    if (hi) kit.fbox(S, F, 0, F.L, 7.42, 7.6, 0, 0.09, 'k')
    if (o.gate) {
      const g = o.gate, w = 1.45
      kit.fpoly(Z, F, [[g - w, 0], [g + w, 0], [g + w, 4.95], [g - w, 4.95]], 0.07)
      for (const q of [g - w - 0.25, g + w]) kit.fbox(S, F, q, q + 0.25, 0, 4.95, 0, 0.18, 'kbt')
      kit.fbox(S, F, g - w - 0.45, g + w + 0.45, 4.95, 5.15, 0, 0.5, 'k')
    }
  }
  const slab = (line: XY[], z0: number, z1: number, out_: number, part = S) => kit.run(part, line, [[0, z0], [out_, z0 + 0.04], [out_, z1], [-0.35, z1], [-0.35, z1 - 0.12]], { ends: true, back: [[-0.35, z0]] })
  const SWc = rect(-40.9, -23.7, -14.4, 2.4), NEc = rect(26, 42.7, -14.3, 2), NEd = rect(29.7, 43, -39.4, -22.6)
  const swLine: XY[] = [[-34.3, 11.8], [-49.2, 11.8], [-49.2, -48.8], [-17.9, -48.8], [-17.9, -22.1], [-14.6, -22.1], [-14.6, -19.6]]
  const neLine: XY[] = [[16.9, -19.6], [16.9, -22.7], [20.8, -22.7], [20.8, -48.8], [51.8, -48.8], [51.8, 12.2], [36.9, 12.2]]
  // the glazed side entrance splits the south-west wing towards the forecourt
  const E0 = -38.8, E1 = -36.1
  for (const l of [[...swLine.slice(0, 4), [-17.9, E0]], [[-17.9, E1], ...swLine.slice(4)], neLine] as XY[][]) slab(l, 10.5, 10.92, 0.45)
  for (const l of [swLine, neLine]) for (let i = 0; i + 1 < l.length; i++) {
    if (l[i][0] === -17.9 && l[i + 1][0] === -17.9) { wing(l[i], [-17.9, E0], { n: 3 }); wing([-17.9, E1], l[i + 1], { n: 5 }); continue }
    wing(l[i], l[i + 1], { n: Math.max(1, Math.floor(Math.hypot(l[i + 1][0] - l[i][0], l[i + 1][1] - l[i][1]) / PIT + 0.15)), gate: l[i][0] === 51.8 && l[i + 1][0] === 36.9 ? 11.55 : undefined })
  }
  {
    const F = face([-17.9, E0], [-17.9, E1]), w = F.L
    kit.fpoly(L, F, [[0, 4.6], [w, 4.6], [w, 10.8], [0, 10.8]], -0.3); kit.fpoly(W, F, [[0, 1.65], [w, 1.65], [w, 4.6], [0, 4.6]], -0.3); kit.fpoly(S, F, [[0, 0], [w, 0], [w, 1.65], [0, 1.65]], -0.3); kit.reveal(S, F, [[0, 0], [w, 0], [w, 10.86], [0, 10.86]], -0.35, 0); kit.fbox(Z, F, 0, w, 10.8, 11, -0.6, 0.02)
    for (const z of [4.6, 7.6, 10.72]) kit.fbox(Z, F, 0, w, z - 0.08, z + 0.08, -0.3, -0.16, 'klr')
    if (hi) for (const u of [0.05, 0.35, 0.65, 0.95]) kit.fbox(Z, F, u * w - 0.05, u * w + 0.05, 1.65, 4.6, -0.3, -0.18, 'ktb')
    kit.fbox(Z, F, -0.3, w + 0.3, 4.72, 4.86, -0.2, 1.1)
  }
  const DK = 10.8
  kit.cap(Z, [...offsetLine(swLine, -0.35), [-14.95, -14], [-23, -14], [-23, 10.4], [-34, 10.4]], DK, true, [SWc])
  kit.cap(Z, [[35, 10.4], [25.5, 10.4], [25.5, -13.5], [17.25, -13.5], ...offsetLine(neLine, -0.35)], DK, true, [NEc, NEd])
  for (const [c, main] of [[SWc, 'e'], [NEc, 'w'], [NEd, '']] as Array<[XY[], string]>) {
    // walls of a court, seen from inside it; the main block closes one side
    const [q0, q1, q2, q3] = c, sides: Array<[XY, XY, string]> = [[q1, q0, 's'], [q2, q1, 'e'], [q3, q2, 'n'], [q0, q3, 'w']]
    for (const [a, b, k] of sides) if (k !== main) { wing(a, b, { plain: true, n: Math.max(2, Math.round(face(a, b).L / 3.4)) }); kit.fbox(S, face(a, b), 0, face(a, b).L, 10.5, 10.92, -0.3, 0.2) }
  }
  box(P, 26, 37, -9, 0.6, 0, 3.8, 'btw'); kit.cap(Z, rect(26, 37.2, -9.2, 0.8), 4.05); kit.run(Z, [[26, -9], [37, -9], [37, 0.6], [26, 0.6]], [[0, 3.8], [0.2, 3.8], [0.2, 4.05]], { ends: false })
  function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') { kit.box(p, x0, x1, y0, y1, z0, z1, skip) }
  if (hi) for (const l of [swLine, neLine]) {
    // railing set in from the roof edge
    const r = offsetLine(l, -0.6)
    for (let i = 0; i + 1 < r.length; i++) {
      const F = face(r[i], r[i + 1]), n = Math.max(1, Math.round(F.L / 2.77))
      for (let k = 0; k <= n; k++) { const c = Math.min(F.L - 0.2, Math.max(0.2, (k * F.L) / n)); kit.fbox(Z, F, c - 0.035, c + 0.035, DK, DK + 1.12, -0.035, 0.035, 'b') }
      for (const z of [0.45, 0.78, 1.1]) kit.fbox(Z, F, 0, F.L, DK + z - 0.025, DK + z + 0.025, -0.025, 0.025, 'lr')
    }
  }
  // lantern of the lecture hall: a white wedge with a glazed end
  {
    const y0 = -39.9, y1 = -22.4, A: XY = [-41, DK], T: XY = [-29.3, 12.95], T2: XY = [-28.6, 12.95], E: XY = [-27.4, DK]
    const v = (q: XY, y: number): V3 => [q[0], y, q[1]]
    poly(P, [v(A, y0), v(T, y0), v(T, y1), v(A, y1)], [-0.2, 0, 1]); poly(P, [v(T, y0), v(T2, y0), v(T2, y1), v(T, y1)], [0, 0, 1])
    for (const y of [y0, y1]) poly(Z, [v(A, y), v(E, y), v(T2, y), v(T, y)], [0, y === y0 ? -1 : 1, 0])
    poly(L, [v(T2, y0), v(E, y0), v(E, y1), v(T2, y1)], [1, 0, 0.6])
    const n = hi ? 12 : 4
    for (let i = 0; i <= n; i++) { const y = y0 + ((y1 - y0) * i) / n; kit.extrude(Z, face([-28.7, y], [-27.2, y]), [[0, 12.9], [1.2, DK - 0.1], [1.42, DK - 0.1], [0.22, 13.02]], -0.06, 0.06) }
  }

  // ---------------------------------------------------------------- main block
  const YF = -19.4, YS = -14.6, TOP = 28.35, PX = [-15.4, -12.6, 15.1, 17.8], X0 = -23.7, X1 = 26, YR = 21.3
  {
    // south-west and north-east sides with a tall slit
    for (const [a, b, s] of [[[X0, YR], [X0, YS], YR + 10.35], [[X1, YS], [X1, YR], -10.35 - YS]] as Array<[XY, XY, number]>) {
      const F = face(a, b); strip(P, F, 0, TOP, [{ shape: rectShape(s, 2.1, 11.2, 20.7), depth: 0.3, back: L }])
      if (hi) for (let z = 12; z < 20.6; z += 0.8) kit.fbox(Z, F, s - 1.05, s + 1.05, z - 0.05, z + 0.05, -0.3, -0.2, 'klr')
    }
    strip(P, face([X0, YS], [PX[0] + 0.4, YS]), 0, TOP); strip(P, face([PX[3] - 0.4, YS], [X1, YS]), 0, TOP)
    if (hi) for (const s of [-21.4, -18.4]) { const F = face([X0, YS], [PX[0], YS]); kit.fbox(Z, F, s - X0 - 0.8, s - X0 + 0.8, 11.6, 12.3, 0, 0.08, 'k') }
    // pylons
    for (const [a, b] of [[PX[0], PX[1]], [PX[2], PX[3]]]) { box(P, a, b, -20.3, YS + 1.2, 0, 30.3, 'bt'); box(S, a - 0.06, b + 0.06, -20.36, YS + 1.26, 30.28, 30.42, '') }

    // portal
    const F = face([PX[1], YF], [PX[2], YF]), s0 = CX - PX[1], FL = 2.95, DEP = 2.6, OW = 4.24, B: Face = face([PX[1], YF + DEP], [PX[2], YF + DEP])
    const at = [-2, -1, 0, 1, 2].map((k: number) => s0 + k * 5.39)
    strip(P, F, 22.15, TOP)
    kit.fpoly(S, F, [[0, 22.15], [0, FL], ...at.flatMap((s: number): XY[] => [[s - OW / 2, FL], [s - OW / 2, 20.6], [s + OW / 2, 20.6], [s + OW / 2, FL]]), [F.L, FL], [F.L, 22.15]])
    for (const s of at) kit.reveal(S, F, rectShape(s, OW, FL, 20.6), -DEP, 0)
    if (hi) kit.fbox(S, F, 0, F.L, 22.1, 22.24, 0, 0.12, 'k')
    for (const s of at) {
      const a = s - OW / 2, b = s + OW / 2, dw = 2.8
      // glass hall above, in a dark frame
      const gz = 20.1, g = 10.7
      kit.fpoly(Z, B, [[a, 10.6], [b, 10.6], [b, 20.6], [a, 20.6]])
      kit.fpoly(L, B, [[a + 0.18, g], [b - 0.18, g], [b - 0.18, gz], [a + 0.18, gz]], 0.07)
      const w = OW - 0.36
      for (const z of hi ? [14.1, 17.1] : [14.1]) kit.fbox(Z, B, a + 0.18, b - 0.18, z - 0.06, z + 0.06, 0.07, 0.17, 'klr')
      for (const u of [0.33, 0.67]) kit.fbox(Z, B, a + 0.18 + u * w - 0.05, a + 0.18 + u * w + 0.05, g, hi ? 17.1 : 14.1, 0.07, 0.16, 'ktb')
      if (hi) for (const u of [0.33, 0.67]) kit.fbox(Z, B, a + 0.18 + u * w - 0.04, a + 0.18 + u * w + 0.04, 17.16, gz, 0.07, 0.14, 'ktb')
      // balcony with a bowed front
      kit.fbox(S, B, a, b, 10.3, 10.62, 0, 0.75, 'klr')
      const bow: XY[] = Array.from({ length: hi ? 9 : 4 }, (_: unknown, i: number) => { const t = Math.PI * (1 - i / ((hi ? 9 : 4) - 1)); return [s + 1.05 * Math.cos(t), 0.75 + 0.62 * Math.sin(t)] as XY })
      const bp = (q: XY, z: number) => B.P(q[0], z, q[1])
      for (let i = 0; i + 1 < bow.length; i++) {
        const u = bow[i], v = bow[i + 1], n: V3 = [(u[0] + v[0]) / 2 - s, -((u[1] + v[1]) / 2 - 0.75), 0]
        poly(S, [bp(u, 10.3), bp(v, 10.3), bp(v, 10.62), bp(u, 10.62)], n)
      }
      poly(S, bow.map((q: XY) => bp(q, 10.62)), [0, 0, 1]); poly(S, bow.map((q: XY) => bp(q, 10.3)), [0, 0, -1])
      if (hi) {
        const line: XY[] = [[a, 0.68], ...bow.map((q: XY): XY => [q[0], q[1] - 0.06]), [b, 0.68]]
        for (let i = 0; i + 1 < line.length; i++) { const u = B.P(line[i][0], 0, line[i][1]), v = B.P(line[i + 1][0], 0, line[i + 1][1]), f = face([u[0], u[1]], [v[0], v[1]]); if (f.L < 0.05) continue; for (const z of [10.95, 11.25, 11.6]) kit.fbox(Z, f, 0, f.L, z - 0.025, z + 0.025, -0.025, 0.025, 'lr'); kit.fbox(Z, f, -0.03, 0.03, 10.62, 11.6, -0.03, 0.03, 'tb') }
      }
      // mezzanine window and doors in a stone wall
      kit.wall(S, B, [[a, FL], [b, FL], [b, 10.6], [a, 10.6]], [{ shape: rectShape(s, dw, 7.9, 9.6), depth: 0.35, back: W }, { shape: rectShape(s, dw, FL + 0.04, 6.7), depth: 0.35, back: W }])
      bars(B, s, dw, 7.9, 9.6, -0.35, [0.25, 0.5, 0.75]); bars(B, s, dw, FL, 6.7, -0.35, [0.02, 0.2, 0.4, 0.6, 0.8, 0.98], [5.7], 0.12)
      if (!hi) for (const u of [0.33, 0.67]) kit.fbox(Z, B, s - dw / 2 + u * dw - 0.06, s - dw / 2 + u * dw + 0.06, FL, 6.7, 0.06, 0.14, 'ktb')
    }
    // steps in front
    const n = hi ? 5 : 3, x0 = -14.6, x1 = 16.9
    box(S, x0, x1, -21.3, YF + DEP + 0.05, 0, FL, 'bk')
    for (let i = 1; i < n; i++) box(S, x0, x1, -21.3 - (1.7 * i) / (n - 1), -21.3 - (1.7 * (i - 1)) / (n - 1), 0, FL - (0.42 * i) / (n - 1), 'bk')
    // ramp
    const RF = face([5.7, -21.2], [5.7, -45.4]), rs: XY[] = [[0, 0], [24.2, 0], [24.2, 1.95], [1.4, 2.98], [0, 2.98]]
    kit.extrude(S, RF, rs, -1.7, 0)
    if (hi) for (const d of [-1.62, -0.08]) {
      const zz = (s: number) => (s < 1.4 ? 2.98 : 2.98 - ((s - 1.4) * 1.03) / 22.8)
      for (let s = 1.4; s <= 24.2; s += 1.9) kit.fbox(Z, RF, s - 0.03, s + 0.03, zz(s) - 0.05, zz(s) + 1.02, d - 0.03, d + 0.03, 'b')
      for (const h of [0.55, 1]) { const q = (s: number, k: number): XY => [s, zz(s) + h + k]; kit.extrude(Z, RF, [q(1.4, -0.03), q(24.2, -0.03), q(24.2, 0.03), q(1.4, 0.03)], d - 0.03, d + 0.03) }
    }
  }
  // rear of the main block: two arms and a glazed stair hall between them
  {
    const XA = -6.9, XB = 8.8, YM = 15.4
    for (const [a, b, slit, cols] of [[[X1, YR], [XB, YR], 3.4, [10.7, 13.6]], [[XA, YR], [X0, YR], 14.4, [4.1, 7]]] as Array<[XY, XY, number, number[]]>) {
      const F = face(a, b), op: Open[] = [{ shape: rectShape(slit, 1.3, 13.6, 22.6), depth: 0.3, back: L }]
      for (const s of cols) for (const z of [8.6, 12.7, 17, 21.3]) op.push({ shape: rectShape(s, 1.8, z - 0.95, z + 0.95), depth: 0.3, back: L })
      strip(P, F, 0, TOP, op)
      if (hi) for (let z = 13.75; z < 21.2; z += 1.72) kit.extrude(P, F, [[slit - 0.65, z], [slit + 0.65, z + 0.55], [slit + 0.65, z + 1.4], [slit - 0.65, z + 0.85]], -0.4, -0.16)
    }
    strip(P, face([XB, YR], [XB, YM]), 0, TOP); strip(P, face([XA, YM], [XA, YR]), 0, TOP)
    const F = face([XB, YM], [XA, YM])
    kit.fpoly(L, F, [[0, 11.1], [F.L, 11.1], [F.L, TOP], [0, TOP]])
    const nv = 5
    for (let i = 0; i <= nv; i++) { const s = Math.min(F.L - 0.08, Math.max(0.08, (i * F.L) / nv)); kit.fbox(Z, F, s - 0.08, s + 0.08, 11.1, TOP, 0, 0.16, 'ktb') }
    for (const z of hi ? [13.2, 15.8, 18.4, 20.7, 26.8] : [20.7, 26.8]) kit.fbox(Z, F, 0, F.L, z - 0.08, z + 0.08, 0, 0.1, 'klr')
    // roof terrace before the glass, on a base that stands a little forward
    kit.cap(Z, rect(XA, XB, YM, YR), 11.1); box(P, XA - 1.2, XB + 0.3, YR - 0.3, YR + 0.9, 0, 11.35, 'b')

    // roof with its slab cornice
    const EV: XY[] = [[X0, YS], [-14, YS], [-14, YF], [16.4, YF], [16.4, YS], [X1, YS], [X1, YR], [XB, YR], [XB, YM], [XA, YM], [XA, YR], [X0, YR]]
    kit.run(S, EV, [[0, 28.22], [0.55, 28.32], [0.55, 28.82], [-0.7, 28.82]], { closed: true, top: P }); kit.run(P, EV, [[-0.7, 28.82], [-0.7, 27.7]], { closed: true })
    kit.cap(Z, offsetLine(EV, -0.7, true), 27.9)
  }
  {
    const RZ = 27.88
    // skylights
    const gable = (x0: number, x1: number, y0: number, y1: number, h: number, along: 'x' | 'y', n: number, pane: Part) => {
      box(Z, x0, x1, y0, y1, RZ, RZ + 0.45, 'bt')
      const F = along === 'x' ? face([x0, y0], [x1, y0]) : face([x1, y0], [x1, y1]), w = along === 'x' ? y1 - y0 : x1 - x0, m = w / 2
      const z = RZ + 0.45, q = (s: number, d: number, k: number) => F.P(s, k, -d), up: V3 = [0, 0, 1]
      poly(pane, [q(0, 0, z), q(F.L, 0, z), q(F.L, m, z + h), q(0, m, z + h)], add(F.N, up)); poly(pane, [q(0, w, z), q(F.L, w, z), q(F.L, m, z + h), q(0, m, z + h)], add([-F.N[0], -F.N[1], 0], up))
      poly(pane, [q(0, 0, z), q(0, w, z), q(0, m, z + h)], [-F.t[0], -F.t[1], 0]); poly(pane, [q(F.L, 0, z), q(F.L, w, z), q(F.L, m, z + h)], [F.t[0], F.t[1], 0])
      for (let i = 0; i <= n; i++) { const s = (i * F.L) / n, F2 = face([F.P(s, 0, 0)[0], F.P(s, 0, 0)[1]], [F.P(s, 0, -w)[0], F.P(s, 0, -w)[1]]); kit.extrude(Z, F2, [[-0.05, z - 0.02], [w + 0.05, z - 0.02], [w + 0.05, z + 0.1], [m, z + h + 0.12], [-0.05, z + 0.1]], -0.06, 0.06) }
    }
    const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
    gable(-0.4, 16.2, 0.6, 3.6, 0.55, 'x', hi ? 12 : 4, P); gable(-19, -14.6, -1.4, 10.6, 0.7, 'y', hi ? 10 : 4, L)
    for (const [x0, x1, y0, y1, h] of [[11, 13.2, -16, -14, 1.5], [-5, -2.8, -16, -14, 1.3], [16.5, 20.8, 14.6, 18.2, 1.2], [-19.5, -15, 17.4, 19.8, 1.3], [21, 23, 16, 18, 1.8]]) box(P, x0, x1, y0, y1, RZ, RZ + h)
  }
  // glazed galleries on both sides of the main block
  for (const m of [-1, 1]) {
    const xw = m < 0 ? X0 : X1, x = xw + m * 1.6, y0 = -4.5, y1 = 9.45
    const F = m < 0 ? face([x, y1], [x, y0]) : face([x, y0], [x, y1])
    strip(P, F, 10.7, 16.3); kit.fpoly(L, F, [[0, 16.3], [F.L, 16.3], [F.L, 18.3], [0, 18.3]])
    strip(P, m < 0 ? face([x, y0], [xw, y0]) : face([xw, y0], [x, y0]), 10.7, 18.3); strip(P, m < 0 ? face([xw, y1], [x, y1]) : face([x, y1], [xw, y1]), 10.7, 18.3)
    kit.cap(Z, rect(Math.min(x, xw), Math.max(x, xw), y0, y1), 18.3)
    kit.cap(P, rect(Math.min(x, xw), Math.max(x, xw), y0, y1), 10.7, false) // it hangs over the side courts
    const n = hi ? 12 : 5; for (let i = 0; i <= n; i++) { const s = Math.min(F.L - 0.05, Math.max(0.05, (i * F.L) / n)); kit.fbox(Z, F, s - 0.05, s + 0.05, 16.3, 18.3, 0, 0.1, 'k') }
    box(Z, Math.min(xw - m * 0.3, x + m * 0.4), Math.max(xw - m * 0.3, x + m * 0.4), y0 - 2.4, 9.32, 18.24, 18.55, '')
  }

  // ---------------------------------------------------------------- rear wings
  const XL = -34.3, XR = 36.9, YB = 108.8, IL = -22, IR = 25.9, YI = 89.7, Y0 = 9.4
  {
    const EO = 18.42, EI = 17.74
    /** Clerestory: glass with steel posts, between two heights. */
    const clere = (F: Face, s0: number, s1: number, z0: number, z1: number, pitch: number) => {
      kit.fpoly(L, F, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], -0.12)
      poly(Z, [F.P(s0, z0, -0.12), F.P(s1, z0, -0.12), F.P(s1, z0, 0), F.P(s0, z0, 0)], [0, 0, 1])
      const n = Math.max(1, Math.round((s1 - s0) / (hi ? pitch : pitch * 4)))
      for (let i = 0; i <= n; i++) { const s = Math.min(s1 - 0.06, Math.max(s0 + 0.06, s0 + ((s1 - s0) * i) / n)); kit.fbox(Z, F, s - 0.05, s + 0.05, z0, z1, -0.12, 0.04, 'tb') }
      if (hi) kit.fbox(Z, F, s0, s1, z0 - 0.08, z0 + 0.06, -0.1, 0.08, '')
    }
    /** Ground floor row of broad windows with a ledge above. */
    const ground = (F: Face, at: number[], extra: Open[] = []) => {
      const op: Open[] = [...extra]
      for (const s of at) { op.push({ shape: rectShape(s, 2.75, 1.7, 4.05), depth: 0.3, back: L }); bars(F, s, 2.75, 1.7, 4.05, -0.3, [0.33, 0.67], [], 0.1) }
      strip(S, F, 0, 1.55); return op
    }
    // long sides
    for (const [a, b, sign] of [[[XL, YB], [XL, Y0], -1], [[XR, Y0], [XR, YB], 1]] as Array<[XY, XY, number]>) {
      const F = face(a, b), s = (y: number) => (sign < 0 ? YB - y : y - Y0)
      const op = ground(F, Array.from({ length: 25 }, (_: unknown, i: number) => s(17.6 + i * 3.62)), [{ shape: discShape(s(19.5), 10.5, 2.33, hi ? 32 : 12), depth: 0.5, back: L, cut: true }])
      op.push({ shape: rectShape(s(14), 2.2, 1.6, 4.1), depth: 0.35, back: Z })
      for (const z of [7.9, 10.9]) op.push({ shape: rectShape(s(47), 1, z - 0.6, z + 0.6), depth: 0.3, back: L })
      strip(P, F, 1.55, 15.2, op); clere(F, 0, F.L, 15.2, EO, 1.2)
      kit.fbox(S, F, 0, F.L, 4.3, 4.48, 0, 0.16, 'k'); kit.fbox(S, F, sign < 0 ? 0 : F.L - 9, sign < 0 ? 9 : F.L, 9.1, 9.4, 0, 0.35, 'k')
      for (let i = 0; i < 4; i++) { const t = (i * Math.PI) / 4, c = Math.cos(t), e = Math.sin(t), r = 2.33, k = 0.07; kit.extrude(Z, F, [[s(19.5) - r * c + k * e, 10.5 - r * e - k * c], [s(19.5) + r * c + k * e, 10.5 + r * e - k * c], [s(19.5) + r * c - k * e, 10.5 + r * e + k * c], [s(19.5) - r * c - k * e, 10.5 - r * e + k * c]], -0.5, -0.42 + i * 0.012, { back: false }) }
    }
    // ends beside the main block, closed with grey panels
    for (const [a, b] of [[[XL, Y0], [X0 + 0.3, Y0]], [[X1 - 0.3, Y0], [XR, Y0]]] as Array<[XY, XY]>) {
      const F = face(a, b); strip(P, F, 0, 15.2); strip(Z, F, 15.2, 18)
      kit.fpoly(Z, F, a[0] < 0 ? [[0, 18], [F.L, 18], [0, EO]] : [[0, 18], [F.L, 18], [F.L, EO]])
      if (hi) for (let s = 1; s < F.L; s += 1.1) kit.fbox(Z, F, s - 0.04, s + 0.04, 15.2, 17.9, 0, 0.07, 'ktb')
    }
    // rear front: two tall bays between pillars, one with the museum's eye
    {
      const F = face([XR, YB], [XL, YB]), s = (x: number) => XR - x, piers = [32.9, 22.7, -19.8, -29.3]
      const op = ground(F, [1.75, 6.9, 11.3, ...Array.from({ length: 11 }, (_: unknown, i: number) => 16.7 + i * 3.75), 59.4, 63.6, 69])
      for (const [x1, x0] of [[32.9, 22.7], [-19.8, -29.3]]) op.push({ shape: [[s(x1) + 0.55, 11.9], [s(x0) - 0.55, 11.9], [s(x0) - 0.55, 15.06], [s(x1) + 0.55, 15.06]], depth: 0.12, back: L, cut: true })
      strip(P, F, 1.55, 15.2, op)
      const e = [0, ...piers.map(s), F.L]
      for (let i = 0; i < 5; i++) clere(F, e[i] + (i ? 0.5 : 0), e[i + 1] - (i < 4 ? 0.5 : 0), 15.2, EO, 1.2)
      for (const x of piers) kit.fbox(P, F, s(x) - 0.55, s(x) + 0.55, 0, 19.45, -0.4, 0.55, 'b')
      for (let i = 0; i < 5; i++) kit.fbox(S, F, e[i] + (i ? 0.55 : 0), e[i + 1] - (i < 4 ? 0.55 : 0), 9.1, 9.4, 0, i % 2 ? 0.25 : 0.4, 'k')
      if (hi) for (const [x1, x0] of [[32.9, 22.7], [-19.8, -29.3]]) { const a = s(x1) + 0.55, b = s(x0) - 0.55; for (let k = 1; k < 9; k++) kit.fbox(Z, F, a + (k * (b - a)) / 9 - 0.05, a + (k * (b - a)) / 9 + 0.05, 11.9, 15.1, -0.12, 0.04, 'ktb') }
      for (const [x1, x0] of [[32.9, 22.7], [-19.8, -29.3]]) kit.fbox(Z, F, s(x1) + 0.55, s(x0) - 0.55, 14.96, 15.22, -0.12, 0.08, 'lr')
      // the eye: a ring of rays round an iris
      const ex = s(27.8), ez = 15.1, n = hi ? 24 : 0, ringOf = (r: number, k: number): XY[] => discShape(ex, ez, r, k)
      if (hi) {
        for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 2 * Math.PI, c = Math.cos(t), q = Math.sin(t), w = 0.17; kit.extrude(R, F, [[ex + 1.65 * c + w * 0.7 * q, ez + 1.65 * q - w * 0.7 * c], [ex + 2.7 * c + w * q, ez + 2.7 * q - w * c], [ex + 2.7 * c - w * q, ez + 2.7 * q + w * c], [ex + 1.65 * c - w * 0.7 * q, ez + 1.65 * q + w * 0.7 * c]], 0.05, 0.19) }
        const o = ringOf(1.68, 24), h = ringOf(1.3, 24); kit.fpoly(R, F, o, 0.19, 1, [h]); kit.fpoly(R, F, o, 0.05, -1, [h]); kit.reveal(R, F, h, 0.05, 0.19); o.forEach((a: XY, i: number) => { const b = o[(i + 1) % o.length]; poly(R, [F.P(a[0], a[1], 0.05), F.P(b[0], b[1], 0.05), F.P(b[0], b[1], 0.19), F.P(a[0], a[1], 0.19)], [((a[0] + b[0]) / 2 - ex) * F.t[0], ((a[0] + b[0]) / 2 - ex) * F.t[1], (a[1] + b[1]) / 2 - ez]) })
        const lens: XY[] = [[ex - 1.1, ez], [ex - 0.5, ez - 0.5], [ex + 0.5, ez - 0.5], [ex + 1.1, ez], [ex + 0.5, ez + 0.5], [ex - 0.5, ez + 0.5]]; kit.extrude(R, F, lens, 0.05, 0.19)
      } else {
        for (let i = 0; i < 16; i++) { const t = ((i + 0.5) / 16) * 2 * Math.PI, c = Math.cos(t), q = Math.sin(t), w = 0.3; kit.fpoly(R, F, [[ex + 1.5 * c + w * 0.7 * q, ez + 1.5 * q - w * 0.7 * c], [ex + 2.7 * c + w * q, ez + 2.7 * q - w * c], [ex + 2.7 * c - w * q, ez + 2.7 * q + w * c], [ex + 1.5 * c - w * 0.7 * q, ez + 1.5 * q + w * 0.7 * c]], 0.17) }
        kit.fpoly(R, F, [[ex - 1.15, ez], [ex - 0.5, ez - 0.55], [ex + 0.5, ez - 0.55], [ex + 1.15, ez], [ex + 0.5, ez + 0.55], [ex - 0.5, ez + 0.55]], 0.17)
      }
    }
    // sides towards the rear court
    for (const [a, b, n] of [[[IL, YR + 0.01], [IL, YI], 17], [[IL, YI], [IR, YI], 11], [[IR, YI], [IR, YR + 0.01], 17]] as Array<[XY, XY, number]>) {
      const F = face(a, b), op: Open[] = [], p = F.L / n
      for (let i = 0; i < n; i++) op.push({ shape: rectShape((i + 0.5) * p, 2.2, 7.6, 9.4), depth: 0.3, back: L })
      strip(P, F, 0, 14.7, op); clere(F, 0, F.L, 14.7, EI, 1.2)
    }
    // mono-pitched roofs, falling to the court
    const o = 0.45, i = 0.25, top = [[[XL - o, Y0 - 0.2, 18.72], [IL + i, Y0 - 0.2, 18], [IL + i, YI - i, 18], [XL - o, YB + o, 18.72]], [[XL - o, YB + o, 18.72], [IL + i, YI - i, 18], [IR - i, YI - i, 18], [XR + o, YB + o, 18.72]], [[XR + o, YB + o, 18.72], [IR - i, YI - i, 18], [IR - i, Y0 - 0.2, 18], [XR + o, Y0 - 0.2, 18.72]]] as V3[][]
    const dn = (q: V3): V3 => [q[0], q[1], q[2] - 0.32]
    for (const q of top) { poly(Z, q, [0, 0, 1]); poly(Z, q.map(dn), [0, 0, -1]) }
    const edge = (a: V3, b: V3, n: V3) => poly(Z, [dn(a), dn(b), b, a], n)
    edge(top[0][0], top[0][3], [-1, 0, 0]); edge(top[0][0], top[0][1], [0, -1, 0]); edge(top[0][1], top[0][2], [1, 0, 0]); edge(top[1][0], top[1][3], [0, 1, 0]); edge(top[1][1], top[1][2], [0, -1, 0]); edge(top[2][0], top[2][3], [1, 0, 0]); edge(top[2][1], top[2][2], [-1, 0, 0]); edge(top[2][2], top[2][3], [0, -1, 0])
    // hipped caps over the two tall bays
    for (const [x0, x1] of [[-29.3, -19.8], [22.7, 32.9]]) {
      box(Z, x0, x1, 94.8, YB + 0.3, 18.1, 19.1, 'bt'); const c: XY[] = rect(x0, x1, 94.8, YB + 0.3), m = 3.4, d: XY[] = [[(x0 + x1) / 2, 94.8 + m + 1], [(x0 + x1) / 2, YB - m - 1]]
      const q = (v: XY, z: number): V3 => [v[0], v[1], z]
      poly(Z, [q(c[0], 19.1), q(c[1], 19.1), q(d[0], 19.55)], [0, -1, 5]); poly(Z, [q(c[2], 19.1), q(c[3], 19.1), q(d[1], 19.55)], [0, 1, 5]); poly(Z, [q(c[1], 19.1), q(c[2], 19.1), q(d[1], 19.55), q(d[0], 19.55)], [1, 0, 5]); poly(Z, [q(c[3], 19.1), q(c[0], 19.1), q(d[0], 19.55), q(d[1], 19.55)], [-1, 0, 5])
    }
    if (hi) for (const y of [24, 37, 50, 63, 76]) for (const x of [-29.5, 32.5]) { const z = 18.72 - (Math.min(x - XL + o, XR + o - x) / 12.7) * 0.72; box(Z, x - 0.8, x + 0.8, y, y + 1.3, z - 0.1, z + 0.32) }
    // court: terrace, steps, low gallery along the rear
    box(S, IL, 13.5, YR - 0.1, 50.6, 0, 2.95, 'b'); box(S, 13.5, IR, YR - 0.1, 53.8, 0, 2.95, 'b'); const ns = hi ? 5 : 3
    for (let k = 1; k < ns; k++) box(S, IL, 13.5, 50.6 + (3 * (k - 1)) / (ns - 1), 50.6 + (3 * k) / (ns - 1), 0, 2.95 - (1.75 * k) / ns, 'bf')
    box(P, IL, IR, 86.6, YI + 0.1, 0, 4.75, 'bk'); box(P, -5, 10, 86.4, YI + 0.1, 4, 10, 'bk'); kit.cap(Z, rect(-4.7, 9.7, 86.7, YI), 10.07)
    kit.fpoly(L, face([10, 86.6], [IR, 86.6]), rectShape(7.95, 14, 1.8, 4.1), 0.07); kit.fpoly(L, face([IL, 86.6], [-5, 86.6]), rectShape(8.5, 15, 1.8, 4.1), 0.07); kit.fpoly(L, face([-5, 86.4], [10, 86.4]), rectShape(7.5, 13.4, 5.4, 9.3), 0.07)
    if (hi) { const E = face([-5, 86.4], [10, 86.4]); for (let k = 0; k <= 10; k++) kit.fbox(Z, E, 0.8 + k * 1.34 - 0.05, 0.8 + k * 1.34 + 0.05, 5.4, 9.3, 0.07, 0.16, 'k') }
  }

  // ---------------------------------------------------------------- sign tower in the forecourt
  {
    const A: XY = [11.5, -42.3], B: XY = [14.6, -42.3], C: XY = [12, -39.6], T = [A, B, C]
    for (const q of T) box(Z, q[0] - 0.1, q[0] + 0.1, q[1] - 0.1, q[1] + 0.1, 0, 14.25, 'b')
    for (let i = 0; i < 3; i++) {
      const F = face(T[i], T[(i + 1) % 3])
      for (const z of [5, 8.05, 11.1, 14.15]) kit.fbox(Z, F, 0, F.L, z - 0.09, z + 0.09, -0.08, 0.08, 'lr')
      for (const [k, z] of [5.09, 8.14, 11.19].entries()) kit.fbox(k === 2 ? P : [R, Z][k % 2 === i % 2 ? 0 : 1], F, 0.1, F.L - 0.1, z, z + 2.87, -0.02, 0.02, 'lrtb')
      if (hi && i === 0) for (const [v, u1] of [[2, 2.4], [1.3, 1.9], [0.6, 2.1]]) kit.fbox(R, F, 0.35, u1, 11.19 + v, 11.19 + v + 0.34, 0.02, 0.09, 'k')
    }
  }
  for (const p of [P, S, Z, W, L, R]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] + G)
  return { P, S, Z, W, L, R }
}

if (import.meta.main) {
  // small lamps in the forecourt's paving catch the foot of the wings; the evening photo shows no other floodlight
  const wash = (p: V3) => (p[0] > -18.1 && p[0] < 21 && p[1] > -48.7 && p[1] < -20.4 && p[2] < 8 ? Math.max(0, 0.4 * (1 - (p[2] - 2.9) / 4.6)) : 0)
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-hygiene-museum${detail ? '.detail' : ''}.glb`, 'dresden-hygiene-museum', [
      { part: m.P, material: { ...finish('white-render', 0xf1efe9), floodlight: wash } },
      { part: m.S, material: finish('travertine', 0xb9b1a4) },
      { part: m.Z, material: finish('zinc-grey', 0x83898c) },
      { part: m.W, material: { name: 'window', color: 0x5d7177, roughness: 0.35 } },
      { part: m.L, material: { name: 'glass', color: 0x66817f, roughness: 0.24 } },
      { part: m.R, material: finish('museum-red', 0xb0453f) },
    ])
  }
}
