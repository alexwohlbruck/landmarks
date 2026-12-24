/**
 * Wirtshaus des Admirals, Heide Park Resort, Soltau: a big thatched,
 * half-timbered inn, three wings and a round hall under one mass of roof.
 *
 * Frame: metres, x east, y north, z up, turned by the bearing (356, the line
 * of the south wing). Heights `h` are above the ground at the walls, which
 * stands G above y=0; the walls run down to y=0. Terraces, tables, awnings,
 * banners and planting are left out.
 *
 * Sources
 * - Plan: OpenStreetMap way/129229949 (ODbL), with ridges, dormers and
 *   chimneys from the aerials DOP20 of 2026-05-02 and 2024-09-06, LGLN,
 *   CC BY 4.0, https://ni-lgln-opengeodata.hub.arcgis.com
 * - Heights: DOM1 minus DGM1, LGLN 2017, CC BY 4.0, same address.
 * - South and east sides, colours, dormers, windows: "Heide Park Resort ,
 *   Soltau. - panoramio (49).jpg" and "(63).jpg", Sami The Jaguar, CC BY 3.0,
 *   26 June 2011, Wikimedia Commons, both from the park's viewing tower.
 *
 * Measured (nDOM): ridges 15.2 to 15.3, eaves about 2.6, round roof's
 * profile and its eave at 5.9, vane 19.6, chimneys 16.8 to 17.4, porch
 * ridges 8.6 and 8.7, the dormers' fronts and tops.
 * Estimated from photos: windows, timber pattern, thatch thickness.
 * Invented: the north and north-east walls and gables are in no photo; they
 * repeat the timbering and windows of the seen sides.
 *
 * Doubt: no open ground-level photo was found, and the two photos are from
 * 2011. The 2026 aerial shows the same roofs, dormers and chimneys.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

const M = {
  thatch: finish('thatch', 0x857b6e),
  timber: finish('timber-dark', 0x4d3b2d), // frame, dormer fronts, heather ridges
  brick: finish('brick-red', 0xa86e5c),
  white: finish('paint-white', 0xf0ebe0),
  gold: finish('vane-gold', 0xc79a3c),
  window: PALETTE.window,
}
type K = keyof typeof M
const G = 0.5
type P2 = [number, number]

function build(detail: boolean) {
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>
  /** A plan frame: origin, `u` along, `v` across (outward). */
  type F = { o: P2; u: P2; v: P2 }
  const P = (f: F, s: number, d: number, h: number): V3 => [f.o[0] + f.u[0] * s + f.v[0] * d, f.o[1] + f.u[1] * s + f.v[1] * d, h <= -G ? 0 : h + G]
  const dir = (f: F, s: number, d: number, h: number): V3 => [f.u[0] * s + f.v[0] * d, f.u[1] * s + f.v[1] * d, h]
  const poly = (p: Part, pts: V3[], out: V3) => p.cap(pts, dot(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), out) >= 0)
  const neg = (a: P2): P2 => [-a[0], -a[1]]
  /** A block in a frame, faces: a/b ends along, f front, k back, t top, u under. */
  const box = (p: Part, f: F, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, faces = 'abfkt') => {
    const c = (s: number, d: number, h: number) => P(f, s, d, h)
    if (faces.includes('f')) poly(p, [c(s0, d1, h0), c(s1, d1, h0), c(s1, d1, h1), c(s0, d1, h1)], dir(f, 0, 1, 0))
    if (faces.includes('k')) poly(p, [c(s0, d0, h0), c(s1, d0, h0), c(s1, d0, h1), c(s0, d0, h1)], dir(f, 0, -1, 0))
    if (faces.includes('a')) poly(p, [c(s0, d0, h0), c(s0, d1, h0), c(s0, d1, h1), c(s0, d0, h1)], dir(f, -1, 0, 0))
    if (faces.includes('b')) poly(p, [c(s1, d0, h0), c(s1, d1, h0), c(s1, d1, h1), c(s1, d0, h1)], dir(f, 1, 0, 0))
    if (faces.includes('t')) poly(p, [c(s0, d0, h1), c(s1, d0, h1), c(s1, d1, h1), c(s0, d1, h1)], [0, 0, 1])
    if (faces.includes('u')) poly(p, [c(s0, d0, h0), c(s1, d0, h0), c(s1, d1, h0), c(s0, d1, h0)], [0, 0, -1])
  }
  /** A flat panel on the plane d of a frame. */
  const panel = (p: Part, f: F, s0: number, s1: number, h0: number, h1: number, d: number) => box(p, f, s0, s1, d, d, h0, h1, 'f')

  // ------------------------------------------------------- walls, windows ----
  const pane = (f: F, s: number, h: number, hw: number, hh: number, d: number, cols = 2, rows = 3) => {
    const e = detail ? 0.09 : 0.13
    panel(S.white, f, s - hw - e, s + hw + e, h - hh - e, h + hh + e, d + 0.042)
    if (!detail) hw -= 0.03
    panel(S.window, f, s - hw, s + hw, h - hh, h + hh, d + 0.062)
    if (!detail) return
    for (let i = 1; i < cols; i++) { const x = s - hw + (2 * hw * i) / cols; panel(S.white, f, x - 0.022, x + 0.022, h - hh, h + hh, d + 0.082) }
    for (let i = 1; i < rows; i++) { const y = h - hh + (2 * hh * i) / rows; panel(S.white, f, s - hw, s + hw, y - 0.02, y + 0.02, d + 0.082) }
  }
  /** A half-timbered wall on d=0 of a frame, with windows and doors. */
  const wall = (f: F, s0: number, s1: number, top: number, wins: number[], doors: number[] = [], h1 = top) => {
    panel(S.brick, f, s0, s1, -G, h1, 0)
    const n = Math.max(1, Math.round((s1 - s0) / (detail ? 1.25 : 2.5))), w = detail ? 0.09 : 0.11
    for (let i = 0; i <= n; i++) {
      const s = s0 + w + ((s1 - s0 - 2 * w) * i) / n
      if ([...wins, ...doors].some((x) => Math.abs(x - s) < 0.62)) continue
      panel(S.timber, f, s - w, s + w, -G, h1, 0.02)
    }
    for (const h of detail ? [0.12, 0.85, top - 0.1] : [0.75]) panel(S.timber, f, s0, s1, h - 0.08, h + 0.08, 0.022)
    if (detail) for (const q of [0, 1]) { // corner braces
      const a = q ? s1 - 0.25 : s0 + 0.25, k = q ? -1 : 1
      poly(S.timber, [P(f, a, 0.021, top - 0.2), P(f, a + k * 0.2, 0.021, top - 0.2), P(f, a + k * 1.1, 0.021, 0.95), P(f, a + k * 0.9, 0.021, 0.95)], dir(f, 0, 1, 0))
    }
    for (const s of wins) pane(f, s, 1.55, 0.45, 0.55, 0)
    for (const s of doors) pane(f, s, 1.02, 0.5, 1.05, 0, 2, 4)
  }

  // --------------------------------------------------------------- roofs ----
  const T = 0.38 // the thatch's cut edge
  type End = { kind: 'open' } | { kind: 'gable'; ridge: number; wall: number } | { kind: 'hip'; run: number } | { kind: 'round' }
  /**
   * A ridged thatch roof: ridge from s=0 to s=L on d=0, half width W, one end
   * buried in its neighbour. Verge at s=L; the ridge may run on past it.
   */
  const roof = (f: F, L: number, W: number, H: number, E: number, end: End, heather = true) => {
    const g: F = { ...f, v: neg(f.v) }
    const rl = end.kind === 'gable' ? end.ridge : L, el = end.kind === 'hip' ? L + end.run : L
    for (const [i, q] of [f, g].entries()) {
      poly(S.thatch, [P(q, 0, 0, H), P(q, rl, 0, H), P(q, el, W, E), P(q, 0, W, E)], dir(q, 0, 0.5, 1))
      poly(S.thatch, [P(q, 0, W, E), P(q, el, W, E), P(q, el - (end.kind === 'hip' ? 0.1 : 0), W - 0.12, E - T), P(q, 0, W - 0.12, E - T)], dir(q, 0, 1, 0))
      const sl = end.kind === 'gable' ? end.wall : end.kind === 'hip' ? el - 0.12 : el // the level soffit stops at a gable's wall
      poly(S.timber, [P(q, 0, W - 0.12, E - T), P(q, sl, W - 0.12, E - T), P(q, sl, W - 1.3, E - T + 0.02), P(q, 0, W - 1.3, E - T + 0.02)], [0, 0, -1])
      if (end.kind === 'gable') { // verge: the cut edge of the thatch and its underside
        const t = T * 1.25, a = P(q, rl, 0, H), b = P(q, L, W, E), c = P(q, L, W, E - t), d = P(q, rl, 0, H - t)
        poly(S.thatch, [a, b, c, d], dir(q, 1, 0, 0))
        poly(S.thatch, [b, c, P(q, L - 1.6, W, E - t), P(q, L - 1.6, W, E)], dir(q, 0, 1, 0)); poly(S.thatch, [P(q, L - 1.6, W, E - t), P(q, L - 1.6, W, E - T), P(q, L - 1.6, W - 0.12, E - T)], dir(q, -1, 0, 0))
        poly(S.timber, [d, c, P(q, L - 1.6, W, E - t), P(q, L - 1.6, 0, H - t)], dir(q, 0, -0.5, -1))
      }
      if (i === 0 && end.kind === 'round') {
        const N = detail ? 14 : 8, at = (k: number, r: number, h: number) => P(f, L + r * Math.sin((k / N) * Math.PI), r * Math.cos((k / N) * Math.PI), h)
        for (let k = 0; k < N; k++) {
          const mid = dir(f, Math.sin(((k + 0.5) / N) * Math.PI), Math.cos(((k + 0.5) / N) * Math.PI), 0)
          poly(S.thatch, [at(k, W, E), at(k + 1, W, E), P(f, L, 0, H)], [mid[0], mid[1], 1])
          poly(S.thatch, [at(k, W, E), at(k + 1, W, E), at(k + 1, W - 0.12, E - T), at(k, W - 0.12, E - T)], mid)
          poly(S.timber, [at(k, W - 0.12, E - T), at(k + 1, W - 0.12, E - T), at(k + 1, W - 1.3, E - T), at(k, W - 1.3, E - T)], [0, 0, -1])
        }
      }
    }
    if (end.kind === 'hip') {
      const h: F = { o: [f.o[0] + f.u[0] * L, f.o[1] + f.u[1] * L], u: f.v, v: f.u }
      poly(S.thatch, [P(h, 0, 0, H), P(h, -W, end.run, E), P(h, W, end.run, E)], dir(h, 0, 0.5, 1))
      poly(S.thatch, [P(h, -W, end.run, E), P(h, W, end.run, E), P(h, W - 0.1, end.run - 0.12, E - T), P(h, -W + 0.1, end.run - 0.12, E - T)], dir(h, 0, 1, 0))
      poly(S.timber, [P(h, -W + 0.12, end.run - 0.12, E - T), P(h, W - 0.12, end.run - 0.12, E - T), P(h, W - 0.12, end.run - 1.3, E - T), P(h, -W + 0.12, end.run - 1.3, E - T)], [0, 0, -1])
    }
    if (heather) { // the rolled heather ridge
      const w = 0.62, dh = 0.95 * ((H - E) / W) * w
      const prof: P2[] = detail ? [[-w, -dh + 0.12], [-w * 0.55, 0.02], [0, 0.26], [w * 0.55, 0.02], [w, -dh + 0.12]] : [[-w, -dh + 0.14], [0, 0.26], [w, -dh + 0.14]]
      for (let i = 0; i + 1 < prof.length; i++) poly(S.timber, [P(f, 0, prof[i][0], H + prof[i][1]), P(f, rl + 0.05, prof[i][0], H + prof[i][1]), P(f, rl + 0.05, prof[i + 1][0], H + prof[i + 1][1]), P(f, 0, prof[i + 1][0], H + prof[i + 1][1])], dir(f, 0, prof[i][0] + prof[i + 1][0], 1))
      poly(S.timber, [...prof.map((p) => P(f, rl + 0.05, p[0], H + p[1])), P(f, rl + 0.05, 0, H - dh)], dir(f, 1, 0, 0))
    }
  }
  /**
   * An eyebrow dormer. The slope falls from H at d=0 by m per metre; the
   * front stands at d, `rise` above the slope, and its roof runs back at the
   * flatter pitch m2 until the slope catches it.
   */
  const eyebrow = (f: F, s: number, hw: number, d: number, H: number, m: number, rise: number, m2: number, panes: number, flare = 1) => {
    const base = H - m * d, prof: P2[] = [], k = detail ? 8 : 3
    for (let i = 0; i <= k; i++) { const t = i / k; prof.push([-hw - flare + (flare + 0.25) * t, 0.5 - 0.5 * Math.cos(Math.PI * t)]) }
    prof.push(...prof.map(([x, y]): P2 => [-x, y]).reverse())
    const lip = 0.36, over = 0.3
    const front = (i: number, dh = 0, dd = 0) => P(f, s + prof[i][0], d + dd * prof[i][1], base + rise * prof[i][1] - (m2 * dd + dh) * prof[i][1])
    const back = (i: number) => { const b = (rise * prof[i][1]) / (m - m2); return P(f, s + prof[i][0], d - b, base + m * b + 0.01) }
    for (let i = 0; i + 1 < prof.length; i++) {
      poly(S.thatch, [front(i, 0, over), front(i + 1, 0, over), back(i + 1), back(i)], dir(f, prof[i][0] + prof[i + 1][0] > 0.1 ? 0.3 : prof[i][0] + prof[i + 1][0] < -0.1 ? -0.3 : 0, 0.2, 1))
      poly(S.thatch, [front(i, 0, over), front(i + 1, 0, over), front(i + 1, lip, over), front(i, lip, over)], dir(f, 0, 1, 0))
      const lo = (j: number) => P(f, s + prof[j][0], d, base - 0.02)
      if (prof[i][1] + prof[i + 1][1] > 0) poly(S.timber, [lo(i), lo(i + 1), front(i + 1), front(i)], dir(f, 0, 1, 0))
      if (detail) poly(S.timber, [front(i, lip, over), front(i + 1, lip, over), front(i + 1, lip), front(i, lip)], [0, 0, -1])
    }
    const top = rise - lip - 0.12, hh = Math.min(0.78, (top - 0.22) / 2), hc = base + top - hh - 0.02, step = (2 * hw) / panes
    for (let i = 0; i < panes; i++) pane(f, s - hw + step * (i + 0.5), hc, step / 2 - 0.12, hh, d, 2, 3)
    // The sloped quarter lights at both ends.
    if (rise > 1.8) for (const q of [-1, 1]) for (const [p, g, o] of [[S.white, 0, 0.03], [S.window, 0.09, 0.055]] as [Part, number, number][]) {
      const a = s + q * (hw + 0.02 + g)
      poly(p, [P(f, a, d + o, hc - hh - 0.09 + g), P(f, a + q * (flare * 0.62 - g * 2.4), d + o, hc - hh - 0.09 + g), P(f, a, d + o, hc + hh * 0.75 - g)], dir(f, 0, 1, 0))
    }
    // A board under the sill.
    if (detail) box(S.brick, f, s - hw - 0.5, s + hw + 0.5, d, d + 0.12, base - 0.12, base + 0.05, 'ft')
  }
  /** A half-timbered gable: a wall to the eaves and its triangle, on d=0. */
  /** `under`: the verge's underside at the ridge and its fall, `out` how far the eaves run past the wall; the brick is closed up to them. */
  const gable = (f: F, W: number, E: number, H: number, under: number, fall: number, out: number, rows: [number, number[]][], wins: number[], doors: number[] = []) => {
    wall(f, -W, W, E, wins, doors)
    const u = (s: number) => under + 0.02 - Math.abs(s) * fall, X = W + out
    poly(S.brick, [P(f, 0, 0, u(0)), P(f, -W, 0, u(W)), P(f, -W, 0, E), P(f, W, 0, E), P(f, W, 0, u(W))], dir(f, 0, 1, 0))
    for (const q of [-1, 1]) poly(S.brick, [P(f, q * W, 0, u(X)), P(f, q * W, 0, u(W)), P(f, q * X, 0, u(X))], dir(f, 0, 1, 0))
    const half = (h: number) => (W * (H - h)) / (H - E)
    for (let h = E + 0.02; h < H - 1.2; h += detail ? 1.5 : 3) panel(S.timber, f, -half(h + 0.18), half(h + 0.18), h, h + 0.18, 0.022)
    const step = detail ? 1.3 : 2.6
    for (let s = -Math.floor(W / step) * step; s < W; s += step) {
      const t = H - ((Math.abs(s) + 0.1) * (H - E)) / W
      if (t > E + 0.4 && !rows.some(([, l]) => l.some((x) => Math.abs(x - s) < 0.6))) panel(S.timber, f, s - 0.09, s + 0.09, E, t, 0.02)
    }
    for (const [h, l] of rows) for (const s of l) pane(f, s, h, 0.45, 0.6, 0)
  }
  const chimney = (x: number, y: number, a: number, b: number, h0: number, h1: number, turn: P2) => {
    const f: F = { o: [x, y], u: turn, v: [-turn[1], turn[0]] }
    box(S.brick, f, -a, a, -b, b, h0, h1); box(S.white, f, -a - 0.16, a + 0.16, -b - 0.16, b + 0.16, h1, h1 + 0.16, 'abfktu')
    if (detail) { box(S.brick, f, -a - 0.06, a + 0.06, -b - 0.06, b + 0.06, h1 - 0.3, h1 - 0.12, 'abfktu'); box(S.timber, f, -a - 0.05, a + 0.05, -b - 0.05, b + 0.05, h0, h0 + 0.35) }
  }

  // ---------------------------------------------------------- south wing ----
  const J: P2 = [6, 4.5]
  const RX = 5.75, HS = 15.3, ES = 2.7, WS = 9.95, RUN = 9.2, SL = 26.9
  const sth: F = { o: [RX, J[1]], u: [0, -1], v: [1, 0] }, sthW: F = { ...sth, v: [-1, 0] } // east and west slopes
  roof(sth, SL, WS, HS, ES, { kind: 'hip', run: RUN })
  const mS = (HS - ES) / WS, hipS: F = { o: [RX, J[1] - SL], u: [1, 0], v: [0, -1] }, mH = (HS - ES) / RUN
  const at = (y: number) => J[1] - y
  eyebrow(sth, at(-8.9), 3.9, 8.4, HS, mS, 2.35, 0.68, 5) // the long one over the terrace
  eyebrow(sth, at(-4.0), 1.35, 5.5, HS, mS, 2.7, 0.5, 2)
  eyebrow(sth, at(-14.4), 1.35, 5.5, HS, mS, 2.7, 0.5, 2)
  eyebrow(sthW, at(-19.7), 4.0, 8.8, HS, mS, 2.4, 0.72, 5)
  eyebrow(hipS, 0.5, 3.5, 8.1, HS, mH, 2.2, 0.8, 5, 1.2)
  eyebrow(hipS, 0.1, 0.95, 4.4, HS, mH, 1.9, 0.6, 2, 0.9)
  const back = 1.15, wS = WS - back
  const eave = ES - 0.36
  wall({ o: [RX, J[1] - SL - RUN + back], u: [1, 0], v: [0, -1] }, -wS, wS, eave, [-5.6, -4.3, -1.3, 1.3, 4.3, 5.6], [0])
  wall({ o: [RX + wS, 0], u: [0, 1], v: [1, 0] }, J[1] - SL - RUN + back, -0.6, eave, [-28, -26.6, -14, -12.6, -10.2, -7.2, -4.8, -3.4], [-8.7])
  wall({ o: [RX - wS, 0], u: [0, -1], v: [-1, 0] }, 11.5, SL + RUN - J[1] - back, eave, [14.5, 15.9, 18.3, 21, 23.4, 24.8, 27.6, 29], [19.7])
  // The gabled porch towards the road.
  const pch: F = { o: [9, -19.8], u: [1, 0], v: [0, 1] }
  roof(pch, 9.4, 4.1, 8.7, 3.95, { kind: 'gable', ridge: 9.8, wall: 8.6 })
  gable({ o: [17.6, -19.8], u: [0, 1], v: [1, 0] }, 3.3, 3.95, 7.7, 8.225, 4.75 / 4.1, 0.8, [[4.8, [-0.6, 0.6]]], [-2, 2], [-0.55, 0.55])
  for (const q of [-1, 1]) wall({ o: [0, -19.8 + q * 3.3], u: [1, 0], v: [0, q] }, RX + wS, 17.6, 3.55, [])

  // -------------------------------------------------- the north-west hall ----
  const uB: P2 = [-0.876, 0.482], vB: P2 = [0.482, 0.876]
  const nw: F = { o: J, u: uB, v: vB }, nwS: F = { ...nw, v: neg(vB) }
  const HB = 15.2, EB = 2.9, WB = 9.7, LB = 24.6, mB = (HB - EB) / WB
  roof(nw, LB, WB, HB, EB, { kind: 'round' })
  eyebrow(nw, 11.6, 3.7, 8.3, HB, mB, 2.4, 0.62, 5)
  eyebrow(nwS, 19.4, 1.4, 5.3, HB, mB, 2.8, 0.5, 2)
  eyebrow(nwS, 21.6, 1.5, 8.7, HB, mB, 2.6, 0.55, 3)
  const wB = WB - back
  wall({ o: [J[0] + vB[0] * wB, J[1] + vB[1] * wB], u: uB, v: vB }, 4.5, LB, EB - 0.36, [6.6, 7.9, 11.6, 12.9], [9.75])
  wall({ o: [J[0] - vB[0] * wB, J[1] - vB[1] * wB], u: uB, v: neg(vB) }, 13, LB, EB - 0.36, [17.5, 19, 20.5, 22, 23.5])
  {
    const N = detail ? 14 : 8 // the round end's wall
    for (let k = 0; k < N; k++) {
      const p = (i: number): P2 => { const t = (i / N) * Math.PI, s = LB + wB * Math.sin(t), d = wB * Math.cos(t); return [J[0] + uB[0] * s + vB[0] * d, J[1] + uB[1] * s + vB[1] * d] }
      const a = p(k), b = p(k + 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      const o: P2 = [-(vB[0] * 0 + u[1]), u[0]], c: P2 = [(a[0] + b[0]) / 2 - (J[0] + uB[0] * LB), (a[1] + b[1]) / 2 - (J[1] + uB[1] * LB)]
      wall({ o: a, u, v: o[0] * c[0] + o[1] * c[1] > 0 ? o : neg(o) }, 0, l, EB - 0.36, k > 2 / 7 * N ? [l / 2] : [])
    }
  }
  // Its gabled porch to the north.
  const sP = 18.0 // station along the hall's ridge
  const po: P2 = [J[0] + uB[0] * sP, J[1] + uB[1] * sP]
  roof({ o: po, u: vB, v: uB }, 14.3, 4.6, 8.6, 3.2, { kind: 'gable', ridge: 14.8, wall: 13.4 })
  gable({ o: [po[0] + vB[0] * 13.4, po[1] + vB[1] * 13.4], u: uB, v: vB }, 3.8, 3.25, 7.7, 8.125, 5.4 / 4.6, 0.8, [[4.7, [-0.6, 0.6]]], [-2.4, 2.4], [-0.55, 0.55])
  for (const q of [-1, 1]) wall({ o: [po[0] + uB[0] * q * 3.8, po[1] + uB[1] * q * 3.8], u: vB, v: q > 0 ? uB : neg(uB) }, wB, 13.4, 2.85, q > 0 ? [] : [11.6])

  // ----------------------------------------------------- north-east wing ----
  const uC: P2 = [0.889, 0.457], vC: P2 = [0.457, -0.889]
  const ne: F = { o: J, u: uC, v: vC }
  const LC = 11.6, WC = 9.7, mC = (HB - EB) / WC, wC = WC - back
  roof(ne, LC, WC, HB, EB, { kind: 'gable', ridge: 12.8, wall: LC - 0.6 })
  eyebrow(ne, 8.1, 1.7, 6.4, HB, mC, 2.7, 0.55, 3, 1.2)
  const gl = LC - 0.6
  gable({ o: [J[0] + uC[0] * gl, J[1] + uC[1] * gl], u: vC, v: uC }, wC, EB - 0.36 + 0.9, HB - 0.55, HB - 0.475, mC, back, [[5.2, [-3.7, -2.4, -0.65, 0.65, 2.4, 3.7]], [8.7, [-1.9, -0.65, 0.65, 1.9]], [12, [0]]], [-6.6, -5.3, -2.6, 2.6, 5.3, 6.6], [-0.55, 0.55])
  wall({ o: [J[0] + vC[0] * wC, J[1] + vC[1] * wC], u: uC, v: vC }, 4.5, gl, EB - 0.36, [6.2, 7.5, 9.6])
  wall({ o: [J[0] - vC[0] * wC, J[1] - vC[1] * wC], u: uC, v: neg(vC) }, 4.5, gl, EB - 0.36, [6.4, 7.7, 9.7])

  // ---------------------------------------------------------- round hall ----
  const C: P2 = [-1.5, -0.7], prof: P2[] = [[12.55, 5.95], [11.4, 7.5], [10, 9.6], [8.4, 11.3], [6.6, 12.9], [4.2, 14.7], [1.9, 16.1], [0.75, 16.75]]
  const n = detail ? 40 : 24, polar = (i: number, r: number, h: number): V3 => { const t = (i / n) * 2 * Math.PI; return [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t), h <= -G ? 0 : h + G] }
  const seen = (i: number) => { const t = (((i + 0.5) / n) * 360) % 360; return t > 135 && t < 300 }
  const pr = detail ? prof : prof.filter((_, i) => ![2, 5].includes(i))
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) / n) * 2 * Math.PI, o: V3 = [Math.cos(t), Math.sin(t), 0]
    for (let j = 0; j + 1 < pr.length; j++) {
      const [r0, h0] = pr[j], [r1, h1] = pr[j + 1], q = (k: number): V3 => { const a = (k / n) * 2 * Math.PI, e = (jj: number) => { const A = pr[Math.max(0, jj - 1)], B = pr[Math.min(pr.length - 1, jj + 1)], l = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[1] - A[1]) / l, (A[0] - B[0]) / l] }, [er, eh] = e(j); return [er * Math.cos(a), er * Math.sin(a), eh] }
      const a = polar(i, r0, h0), b = polar(i + 1, r0, h0), c = polar(i + 1, r1, h1), d = polar(i, r1, h1), N = [q(i), q(i + 1)]
      S.thatch.tri(a, b, c, undefined, undefined, undefined, [N[0], N[1], N[1]]); S.thatch.tri(a, c, d, undefined, undefined, undefined, [N[0], N[1], N[0]])
    }
    if (!seen(i)) continue
    poly(S.thatch, [polar(i, 12.55, 5.95), polar(i + 1, 12.55, 5.95), polar(i + 1, 12.43, 5.55), polar(i, 12.43, 5.55)], o)
    poly(S.timber, [polar(i, 12.43, 5.55), polar(i + 1, 12.43, 5.55), polar(i + 1, 11.4, 5.55), polar(i, 11.4, 5.55)], [0, 0, -1])
    // Tall glazed bays between posts.
    const a = polar(i, 11.5, 0), b = polar(i + 1, 11.5, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f: F = { o: [a[0], a[1]], u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l], v: [o[0], o[1]] }
    panel(S.brick, f, 0, l, -G, 5.6, 0)
    panel(S.timber, f, 0, 0.2, -G, 5.6, 0.03); if (detail) panel(S.timber, f, l - 0.12, l, -G, 5.6, 0.03)
    for (const h of detail ? [0.65, 2.9, 5.45] : [2.9]) panel(S.timber, f, 0, l, h - 0.1, h + 0.1, 0.025)
    const w = (l - 0.62) / 4
    for (const h of [1.75, 4.15]) if (detail) for (const q of [-1, 1]) pane(f, l / 2 + 0.03 + q * (w + 0.03), h, w - 0.08, 0.85, 0, 2, 4)
    else pane(f, l / 2 + 0.1, h, l / 2 - 0.42, 0.85, 0)
  }
  { // one eyebrow in the round roof
    const v: P2 = [-0.88, -0.475]
    eyebrow({ o: C, u: [v[1], -v[0]], v }, 0, 0.8, 9.6, 20.9, 1.14, 1.75, 0.35, 2, 0.8)
  }
  // Weather vane: brick collar, gold ball, letters and cock.
  const vf: F = { o: C, u: [0.8, 0.6], v: [-0.6, 0.8] }
  const ringAt = (r0: number, h0: number, r1: number, h1: number, p: Part, k: number) => {
    const c = (i: number, r: number, h: number): V3 => [C[0] + r * Math.cos((i / k) * 2 * Math.PI), C[1] + r * Math.sin((i / k) * 2 * Math.PI), h + G]
    for (let i = 0; i < k; i++) { const m = ((i + 0.5) / k) * 2 * Math.PI, o: V3 = [Math.cos(m) * (h1 - h0), Math.sin(m) * (h1 - h0), r0 - r1]; poly(p, r1 > 0 ? (r0 > 0 ? [c(i, r0, h0), c(i + 1, r0, h0), c(i + 1, r1, h1), c(i, r1, h1)] : [c(i, 0, h0), c(i + 1, r1, h1), c(i, r1, h1)]) : [c(i, r0, h0), c(i + 1, r0, h0), c(i, 0, h1)], o) }
  }
  const k = detail ? 16 : 8
  ringAt(1.0, 16.55, 0.85, 17.05, S.brick, k); ringAt(0.85, 17.05, 0, 17.25, S.brick, k)
  ringAt(0.07, 17.2, 0.05, 19.0, S.timber, detail ? 8 : 4)
  const ball = detail ? 5 : 3
  for (let i = 0; i < ball; i++) { const a = (i / ball) * Math.PI, b = ((i + 1) / ball) * Math.PI, r = 0.32; ringAt(i ? r * Math.sin(a) : 0, 18.0 - r * Math.cos(a), i === ball - 1 ? 0 : r * Math.sin(b), 18.0 - r * Math.cos(b), S.gold, k) }
  const cock: P2[][] = [[[-0.5, 19.0], [0.2, 18.9], [0.45, 19.25], [-0.2, 19.3]], [[-0.5, 19.0], [-0.2, 19.3], [-0.55, 19.65], [-0.8, 19.3]], [[0.2, 19.1], [0.5, 19.25], [0.42, 19.65], [0.28, 19.55]]]
  for (const c of cock) for (const q of [1, -1]) poly(S.timber, c.map(([s, h]) => P(vf, s, 0, h)), dir(vf, 0, q, 0))
  if (detail) for (const [s, d] of [[0.75, 0], [-0.75, 0], [0, 0.75], [0, -0.75]]) { box(S.gold, vf, s - 0.12, s + 0.12, d - 0.12, d + 0.12, 18.25, 18.6, 'abfktu'); box(S.timber, vf, Math.min(0, s) - 0.02, Math.max(0, s) + 0.02, Math.min(0, d) - 0.02, Math.max(0, d) + 0.02, 18.38, 18.43, 'abfktu') }

  chimney(RX - 0.1, -18.6, 0.6, 0.85, 14.2, 16.75, [1, 0])
  chimney(9.3, 6.25, 0.85, 0.6, 14.2, 17.2, uC)
  chimney(-12.8, 14.6, 0.85, 0.6, 14.2, 16.8, uB)

  return (Object.keys(M) as K[]).map((k) => ({ part: S[k], material: M[k] }))
}

if (import.meta.main)
  for (const [detail, file, tris, bytes] of [[false, 'heidepark-wirtshaus-des-admirals', 6500, 250_000], [true, 'heidepark-wirtshaus-des-admirals.detail', 40_000, 1_500_000]] as const) {
    const parts = build(detail)
    const n = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Wirtshaus des Admirals', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 356, elevation: 0, height: 19.65 + G,
    })
    console.log(file, n, 'triangles', glb.length, 'bytes', parts.map((p) => p.part.triangles).join(' '))
    if (n > tris || glb.length > bytes) throw new Error('over budget')
    await Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  }
