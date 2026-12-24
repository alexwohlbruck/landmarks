/**
 * Kapitol, Heide Park Resort, Soltau: the park's small United States Capitol,
 * a one-storey restaurant pavilion on the lake with six porticoes and a dome.
 *
 * Frame: metres, x east along the lake front, y north to the lake, z up,
 * turned by the bearing (7.5). Heights `h` are above the ground at the walls,
 * which stands G above y=0; the walls run down to y=0. The lake terrace, its
 * chains, the flags and the beds are left out.
 *
 * Sources
 * - Plan: OpenStreetMap way/127585702 (ODbL), checked against the aerials
 *   DOP20 of 2026-05-02 and 2024-09-06, LGLN, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com
 * - Heights: DOM1 minus DGM1, LGLN 2017, CC BY 4.0, same address.
 * - Lake front, dome and lantern: "KapitolHeidepark.JPG", Sakul5,
 *   CC BY-SA 3.0, 2010, https://commons.wikimedia.org/wiki/File:KapitolHeidepark.JPG
 * - South and west sides from the tower, roof, colonnade: "Heide Park Resort ,
 *   Soltau. - panoramio (67).jpg", also (43) to (46), (59) to (61) and (66);
 *   columns, hoods, dentils and balusters close up: (33) and (34). All Sami
 *   The Jaguar, CC BY 3.0, 26 June 2011, Wikimedia Commons.
 *
 * Measured: outline, roof 3.4, balustrade 4.15, pediments 4.6, balcony 5.95,
 * drum cornice 7.9, dome crown 10.7 (nDOM); 18 bays round the dome, 6 and 5
 * column porticoes, 1.66 m window rhythm (photos).
 * Estimated from photos: lantern (12.35) and spike (13.0), which the 1 m
 * height model missed; window and column sizes.
 * Invented: the east side is hidden in every photo and repeats the west; the
 * south door repeats the north one.
 *
 * Doubt: photos are from 2010 and 2011. The 2026 aerial confirms the plan,
 * white dome, dark roof and roof plant, not the wall details.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

const M = {
  white: finish('paint-white', 0xf6f4ee),
  shade: finish('paint-white-shade', 0xe0ddd5), // friezes, hoods, rib lines
  roof: finish('roof-felt', 0x6b6d70),
  gold: finish('eagle-gold', 0xc79a3c),
  window: PALETTE.window,
}
type K = keyof typeof M
const G = 0.85
const DX = 0.4, DY = 0.1 // the dome's axis

function build(detail: boolean) {
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>
  const pt = (x: number, y: number, h: number): V3 => [x, y, h <= -G ? 0 : h + G]
  const poly = (p: Part, pts: V3[], out: V3) => p.cap(pts, dot(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), out) >= 0)
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, faces = 'senwt') => {
    const a = [pt(x0, y0, h0), pt(x1, y0, h0), pt(x1, y1, h0), pt(x0, y1, h0)], b = [pt(x0, y0, h1), pt(x1, y0, h1), pt(x1, y1, h1), pt(x0, y1, h1)]
    ;['s', 'e', 'n', 'w'].forEach((f, i) => { if (faces.includes(f)) p.quad(a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]) })
    if (faces.includes('t')) p.cap(b, true)
    if (faces.includes('b')) p.cap(a, false)
  }
  /** A turned shape about an upright axis: [radius, height] from the foot up. */
  const lathe = (p: Part, x: number, y: number, prof: [number, number][], n: number, smooth = true, turn = 0) => {
    const at = (i: number, r: number, h: number) => { const t = ((i + turn) / n) * 2 * Math.PI; return pt(x + r * Math.cos(t), y + r * Math.sin(t), h) }
    for (let j = 0; j + 1 < prof.length; j++) {
      const [r0, h0] = prof[j], [r1, h1] = prof[j + 1], dr = r1 - r0, dh = h1 - h0
      const nn = (i: number): V3 => { const t = ((i + turn) / n) * 2 * Math.PI, l = Math.hypot(dr, dh); return [(dh / l) * Math.cos(t), (dh / l) * Math.sin(t), -dr / l] }
      for (let i = 0; i < n; i++) {
        const a = at(i, r0, h0), b = at(i + 1, r0, h0), c = at(i + 1, r1, h1), d = at(i, r1, h1)
        const N = smooth ? [nn(i), nn(i + 1)] : [nn(i + 0.5), nn(i + 0.5)]
        if (r0 > 0) p.tri(a, b, r1 > 0 ? c : d, undefined, undefined, undefined, [N[0], N[1], r1 > 0 ? N[1] : N[0]])
        if (r1 > 0) p.tri(a, c, d, undefined, undefined, undefined, [N[0], N[1], N[0]])
      }
    }
  }

  // ------------------------------------------------------------- outline ----
  // Counter-clockwise wall line; the cornice reaches OSM's outline.
  const X = 16.6, XP = 18.15, Y = 10.3, YP = 10.9, C0 = -3.8, C1 = 4.0
  const O: [number, number][] = [
    [-X, -Y], [C0, -Y], [C0, -YP], [C1, -YP], [C1, -Y], [X, -Y], [X, -4.6], [XP, -4.6], [XP, 3.7], [X, 3.7], [X, Y],
    [C1, Y], [C1, YP], [C0, YP], [C0, Y], [-X, Y], [-X, 4.4], [-XP, 4.4], [-XP, -4.0], [-X, -4.0],
  ]
  const n = O.length
  /** The outline moved out by d. */
  const off = (d: number, h: number) => O.map((p, i) => {
    const a = O[(i + n - 1) % n], b = O[(i + 1) % n]
    const nrm = (s: number[], e: number[]) => { const l = Math.hypot(e[0] - s[0], e[1] - s[1]); return [(e[1] - s[1]) / l, -(e[0] - s[0]) / l] }
    const u = nrm(a, p), v = nrm(p, b)
    return pt(p[0] + (u[0] + v[0]) * d, p[1] + (u[1] + v[1]) * d, h)
  })
  const ring = (p: Part, d0: number, h0: number, d1: number, h1: number) => {
    const a = off(d0, h0), b = off(d1, h1)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quad(a[i], a[j], b[j], b[i]) }
  }
  const FRIEZE = 2.82, ROOF = 3.42, RAIL = 4.16
  ring(S.white, 0, -G, 0, FRIEZE)
  ring(S.white, 0, FRIEZE, 0.1, FRIEZE); ring(S.shade, 0.1, FRIEZE, 0.1, 3.18)
  ring(S.white, 0.1, 3.18, 0.32, 3.2); ring(S.white, 0.32, 3.2, 0.32, ROOF); ring(S.white, 0.32, ROOF, -0.45, ROOF + 0.03)
  // The flat roof, in convex pieces inside the cornice.
  for (const [x0, x1, y0, y1] of [[-X, X, -Y, Y], [C0, C1, -YP, YP], [0, XP, -4.6, 3.7], [-XP, 0, -4.0, 4.4]]) { const k = 0.45, a = x0 ? x0 + k : 0, b = x1 ? x1 - k : 0; poly(S.roof, [pt(a, y0 + k, ROOF + 0.03), pt(b, y0 + k, ROOF + 0.03), pt(b, y1 - k, ROOF + 0.03), pt(a, y1 - k, ROOF + 0.03)], [0, 0, 1]) }

  // A run of wall: start, direction, outward normal, length.
  type Wall = { o: V3; d: V3; n: V3; l: number }
  const wall = (i: number): Wall => { const a = O[i], b = O[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0]; return { o: [a[0], a[1], 0], d, n: [d[1], -d[0], 0], l } }
  const on = (w: Wall, s: number, h: number, o: number): V3 => { const p = add(add(w.o, mul(w.d, s)), mul(w.n, o)); return pt(p[0], p[1], h) }
  const panel = (p: Part, w: Wall, s: number, h: number, hw: number, hh: number, o: number) =>
    p.quad(on(w, s - hw, h - hh, o), on(w, s + hw, h - hh, o), on(w, s + hw, h + hh, o), on(w, s - hw, h + hh, o))
  /** A block standing off a wall, without its back. */
  const slab = (p: Part, w: Wall, s: number, hw: number, h0: number, h1: number, o1: number, faces = 'ftbs') => {
    const c = (o: number) => [on(w, s - hw, h0, o), on(w, s + hw, h0, o), on(w, s + hw, h1, o), on(w, s - hw, h1, o)]
    const a = c(0), b = c(o1)
    p.quad(b[0], b[1], b[2], b[3])
    if (faces.includes('b')) p.quad(a[0], a[1], b[1], b[0])
    if (faces.includes('s')) { p.quad(a[1], a[2], b[2], b[1]); p.quad(a[3], a[0], b[0], b[3]) }
    if (faces.includes('t')) p.quad(a[2], a[3], b[3], b[2])
  }

  // ------------------------------------------------- windows and pilasters ----
  const WH = 1.44, HH = 0.68, HW = 0.36
  const win = (w: Wall, s: number) => {
    if (!detail) {
      panel(S.shade, w, s, WH + 0.04, HW + 0.13, HH + 0.13, 0.025)
      panel(S.window, w, s, WH, HW, HH, 0.05)
      return
    }
    panel(S.window, w, s, WH, HW, HH, 0.03)
    for (const q of [-1, 1]) slab(S.white, w, s + q * (HW + 0.05), 0.05, WH - HH - 0.05, WH + HH + 0.05, 0.07, 'fs')
    slab(S.white, w, s, HW, WH - HH - 0.06, WH - HH, 0.07, 'ftb'); slab(S.white, w, s, HW, WH + HH, WH + HH + 0.05, 0.07, 'fb')
    panel(S.white, w, s, WH, 0.018, HH, 0.045)
    for (const v of [-0.5, 0, 0.5]) panel(S.white, w, s, WH + v * HH, HW, 0.016, 0.045)
    // The little pediment hood, its brackets, and the panel below the sill.
    slab(S.shade, w, s, HW + 0.2, WH + HH + 0.09, WH + HH + 0.15, 0.13)
    const a = [on(w, s - HW - 0.22, WH + HH + 0.15, 0.14), on(w, s + HW + 0.22, WH + HH + 0.15, 0.14), on(w, s, WH + HH + 0.36, 0.14)]
    const b = [on(w, s - HW - 0.22, WH + HH + 0.15, 0), on(w, s + HW + 0.22, WH + HH + 0.15, 0), on(w, s, WH + HH + 0.36, 0)]
    S.white.tri(a[0], a[1], a[2]); poly(S.white, [a[1], b[1], b[2], a[2]], [0, 0, 1]); poly(S.white, [a[0], b[0], b[2], a[2]], [0, 0, 1])
    for (const q of [-1, 1]) slab(S.shade, w, s + q * (HW + 0.15), 0.035, WH + 0.2, WH + HH + 0.09, 0.09, 'fsb')
    slab(S.shade, w, s, HW, 0.22, 0.6, 0.03)
  }
  const pilaster = (w: Wall, s: number) => {
    if (!detail) { slab(S.white, w, s, 0.17, -0.1, FRIEZE, 0.2, 'fs'); slab(S.shade, w, s, 0.25, 2.6, FRIEZE, 0.26, 'fbt'); return }
    slab(S.white, w, s, 0.25, -0.1, 0.12, 0.28); slab(S.white, w, s, 0.21, 0.12, 0.22, 0.25)
    // A half-round shaft with a scroll capital.
    const N = 6, c = (i: number, h: number, r: number) => on(w, s + r * Math.cos(Math.PI * (1 - i / N)), h, 0.06 + r * Math.sin((Math.PI * i) / N) * 0.95)
    for (let i = 0; i < N; i++) S.white.quad(c(i, 0.22, 0.17), c(i + 1, 0.22, 0.17), c(i + 1, 2.6, 0.145), c(i, 2.6, 0.145))
    slab(S.white, w, s, 0.24, 2.74, FRIEZE, 0.27)
    for (const q of [-1, 1]) slab(S.shade, w, s + q * 0.17, 0.075, 2.58, 2.74, 0.25, 'fsb')
    slab(S.white, w, s, 0.1, 2.62, 2.74, 0.22, 'fb')
  }
  const PITCH = 1.66
  const sx = (w: Wall, x: number) => (x - w.o[0]) * w.d[0] // station on a north or south wall
  for (const [side, mid] of [[1, 2], [-1, 12]] as const) { // edge 2 south, 12 north
    const centre = wall(mid), flanks = side > 0 ? [wall(0), wall(4)] : [wall(10), wall(14)]
    // The glazed doors, three wide, between two windows.
    if (detail) {
      slab(S.shade, centre, sx(centre, 0.1), 1.82, -0.1, 2.12, 0.02, 'f')
      for (const q of [-1, 0, 1]) { panel(S.window, centre, sx(centre, 0.1 + q * 1.18), 1.02, 0.54, 0.98, 0.04); panel(S.shade, centre, sx(centre, 0.1 + q * 1.18), 1.02, 0.025, 0.98, 0.055) }
      slab(S.white, centre, sx(centre, 0.1), 1.9, 2.1, 2.24, 0.1)
    } else { panel(S.shade, centre, sx(centre, 0.1), 1.02, 1.8, 1.1, 0.025); for (const q of [-1, 0, 1]) panel(S.window, centre, sx(centre, 0.1 + q * 1.18), 1, 0.52, 0.98, 0.05) }
    for (const q of [-1, 1]) win(centre, sx(centre, 0.1 + q * 2.75))
    for (const w of flanks) {
      const q = Math.sign(w.o[0] + w.d[0] * w.l * 0.5)
      for (let k = 0; k < 7; k++) win(w, sx(w, q * (5.0 + k * PITCH)))
      for (let k = 0; k < 8; k++) if (detail || k < 3 || k > 6) pilaster(w, sx(w, q * (4.17 + k * PITCH)))
    }
  }
  for (const [e, k] of [[5, 4], [7, 5], [9, 4], [15, 4], [17, 5], [19, 4]] as const) {
    const w = wall(e), a = 0.35, step = (w.l - 2 * a) / k
    for (let i = 0; i < k; i++) win(w, a + step * (i + 0.5))
    for (let i = 0; i <= k; i++) pilaster(w, a + step * i)
  }
  if (detail) for (let i = 0; i < n; i++) { // dentils
    const w = wall(i)
    if (w.l < 2) continue
    const k = Math.round(w.l / 0.36)
    for (let j = 0; j < k; j++) { const s = ((j + 0.5) * w.l) / k, W = { ...w, o: add(w.o, mul(w.n, 0.1)) as V3 }; slab(S.white, W, s, 0.075, 3.04, 3.18, 0.1, 'fsb') }
  }

  // ---------------------------------------------------------- balustrade ----
  const upright = (x: number, y: number, r: number, h0: number, h1: number, sides: number) => {
    const c = (i: number, h: number): V3 => { const t = ((i + 0.5) / sides) * 2 * Math.PI; return pt(x + r * Math.cos(t), y + r * Math.sin(t), h) }
    for (let i = 0; i < sides; i++) S.white.quad(c(i, h0), c(i + 1, h0), c(i + 1, h1), c(i, h1))
  }
  for (let i = 0; i < n; i++) {
    const w = wall(i), W = { ...w, o: add(w.o, mul(w.n, -0.17)) as V3 }
    // The rails sit back from the edge: shorter at outer corners, longer at inner ones.
    const turn = (j: number) => { const [p, c, e] = [O[(j + n - 1) % n], O[j % n], O[(j + 1) % n]]; return (c[0] - p[0]) * (e[1] - c[1]) - (c[1] - p[1]) * (e[0] - c[0]) > 0 ? 0.17 : -0.17 }, s0 = turn(i), s1 = w.l - turn(i + 1)
    // Rails: outer and inner faces and a top.
    const prism = (h0: number, h1: number, half: number, bottom: boolean) => {
      const q = (s: number, h: number, o: number) => on(W, s, h, o)
      S.white.quad(q(s0, h0, half), q(s1, h0, half), q(s1, h1, half), q(s0, h1, half))
      if (detail || bottom || h0 > ROOF) S.white.quad(q(s1, h0, -half), q(s0, h0, -half), q(s0, h1, -half), q(s1, h1, -half))
      S.white.quad(q(s0, h1, half), q(s1, h1, half), q(s1, h1, -half), q(s0, h1, -half))
      if (bottom) S.white.quad(q(s0, h0, -half), q(s1, h0, -half), q(s1, h0, half), q(s0, h0, half))
    }
    prism(ROOF, ROOF + 0.12, 0.13, false); prism(RAIL - 0.13, RAIL, 0.14, detail)
    const bays = Math.max(1, Math.round(w.l / (detail ? 2.1 : 3))), step = (s1 - s0) / bays
    for (let b = 0; b <= bays; b++) {
      const c = on(W, s0 + b * step, 0, 0)
      if (b < bays) box(S.white, c[0] - 0.19, c[0] + 0.19, c[1] - 0.19, c[1] + 0.19, ROOF, RAIL + 0.04)
      if (b === bays) continue
      const k = Math.max(1, Math.round((step - 0.4) / (detail ? 0.38 : 0.85)))
      for (let j = 0; j < k; j++) {
        const p = on(W, s0 + b * step + 0.2 + ((step - 0.4) * (j + 0.5)) / k, 0, 0)
        if (detail) lathe(S.white, p[0], p[1], [[0.055, ROOF + 0.12], [0.085, ROOF + 0.27], [0.04, ROOF + 0.48], [0.06, RAIL - 0.13]], 5)
        else upright(p[0], p[1], 0.085, ROOF + 0.12, RAIL - 0.13, 3)
      }
    }
  }

  // ----------------------------------------------------------- porticoes ----
  const column = (x: number, y: number) => {
    if (!detail) {
      lathe(S.white, x, y, [[0.21, -G], [0.17, 2.62]], 6)
      box(S.shade, x - 0.26, x + 0.26, y - 0.2, y + 0.2, 2.6, FRIEZE, 'senwb')
      return
    }
    box(S.white, x - 0.27, x + 0.27, y - 0.27, y + 0.27, -G, 0.08)
    lathe(S.white, x, y, [[0.26, 0.08], [0.26, 0.15], [0.2, 0.18], [0.23, 0.24], [0.18, 0.28], [0.15, 2.58]], 10)
    box(S.white, x - 0.24, x + 0.24, y - 0.22, y + 0.22, 2.74, FRIEZE, 'senwbt')
    for (const q of [-1, 1]) box(S.shade, x + q * 0.17 - 0.08, x + q * 0.17 + 0.08, y - 0.21, y + 0.21, 2.56, 2.74, 'senwb')
    box(S.white, x - 0.1, x + 0.1, y - 0.19, y + 0.19, 2.6, 2.74, 'snb')
  }
  for (const s of [1, -1]) for (const [x0, x1, front, back, cols] of [[C0, 4.1, 12.9, YP, 6], [8.2, 15.55, 12.1, Y, 5], [-15.45, -8, 12.1, Y, 5]] as const) {
    const X0 = x0, y = (v: number) => s * v, lo = (a: number, b: number) => Math.min(a, b), hi = (a: number, b: number) => Math.max(a, b)
    const f = s > 0 ? 'n' : 's', yb = y(back - 0.02), yf = y(front)
    const a = X0 + 0.3, b = x1 - 0.3
    for (let i = 0; i < cols; i++) column(a + 0.12 + ((b - a - 0.24) * i) / (cols - 1), y(front - 0.52))
    // Entablature on three sides, soffit, cornice.
    const y3 = y(front - 0.24), yc = y(front)
    box(S.shade, a - 0.06, b + 0.06, lo(yb, y3), hi(yb, y3), FRIEZE, 3.18, `ew${f}b`)
    box(S.white, X0, x1, lo(yb, yc), hi(yb, yc), 3.18, ROOF, `ew${f}b`)
    if (detail) {
      const k = Math.round((b - a) / 0.36)
      for (let j = 0; j < k; j++) { const cx = a + ((b - a) * (j + 0.5)) / k, y0 = y3, y1 = y(front - 0.14); box(S.white, cx - 0.075, cx + 0.075, lo(y0, y1), hi(y0, y1), 3.04, 3.18, `ew${f}b`) }
    }
    // The pediment: raking cornice round a recessed field, and a gable roof.
    const m = (X0 + x1) / 2, top = 4.66, ho = 0.17, field = y(front - 0.16)
    poly(S.shade, [pt(X0 + 0.5, field, ROOF), pt(x1 - 0.5, field, ROOF), pt(m, field, top - 0.16)], [0, s, 0])
    for (const q of [-1, 1]) {
      const e = q < 0 ? X0 : x1, ei = e - q * 0.75
      poly(S.white, [pt(e, yc, ROOF), pt(ei, yc, ROOF), pt(m, yc, top - ho), pt(m, yc, top)], [0, s, 0])
      if (detail) poly(S.white, [pt(ei, yc, ROOF), pt(ei, field, ROOF), pt(m, field, top - ho), pt(m, yc, top - ho)], [0, 0, -1])
      const yr = y(back - 0.05)
      poly(S.white, [pt(e, yc, ROOF), pt(m, yc, top), pt(m, yr, top), pt(e, yr, ROOF)], [q * 0.3, 0, 1])
      poly(S.white, [pt(e, yr, ROOF), pt(m, yr, ROOF), pt(m, yr, top)], [0, -s, 0])
      if (detail) for (let j = 1; j < 11; j++) { const t = j / 11, cx = ei + (m - ei) * t, ch = ROOF + (top - ho - ROOF) * t; box(S.white, cx - 0.07, cx + 0.07, lo(field, y(front - 0.05)), hi(field, y(front - 0.05)), ch - 0.1, ch + 0.02, `ew${f}b`) }
    }
    poly(S.shade, [pt(X0 + 0.3, field, ROOF + 0.01), pt(x1 - 0.3, field, ROOF + 0.01), pt(x1 - 0.3, yc, ROOF + 0.01), pt(X0 + 0.3, yc, ROOF + 0.01)], [0, 0, 1])
    // The eagle on the two middle pediments.
    if (cols === 6) {
      const ey = y(front + 0.03), h = 3.86
      const pts = (l: number[][]) => l.map(([u, v]) => pt(m + u, ey, h + v))
      for (const q of [-1, 1]) {
        if (detail) for (const [u0, u1, v0, v1] of [[0.1, 1.05, 0.18, 0.3], [0.1, 0.86, 0.06, 0.14], [0.1, 0.64, -0.06, -0.02]]) poly(S.gold, pts([[q * u0, v0 - 0.12], [q * u1, v1 - 0.06], [q * (u1 - 0.12), v1 + 0.06], [q * u0, v0 + 0.03]]), [0, s, 0])
        else poly(S.gold, pts([[q * 0.05, -0.16], [q * 0.5, -0.1], [q * 1.05, 0.34], [q * 0.05, 0.2]]), [0, s, 0])
      }
      poly(S.gold, pts([[-0.13, -0.05], [0, -0.32], [0.13, -0.05], [0.1, 0.22], [0, 0.34], [-0.1, 0.22]]), [0, s, 0])
    }
  }

  // ---------------------------------------------------------------- dome ----
  const B = 18, seg = detail ? 54 : 18, turn = detail ? -1.5 : -0.5
  const ang = (i: number) => (i / B) * 2 * Math.PI
  const cyl = (i: number, dx: number, r: number, h: number): V3 => { // tangent plane at bay i
    const t = ang(i); return pt(DX + r * Math.cos(t) - dx * Math.sin(t), DY + r * Math.sin(t) + dx * Math.cos(t), h)
  }
  const RD = 3.05, flat = (r: number) => r * (detail ? Math.cos(Math.PI / 54) : Math.cos(Math.PI / 18))
  lathe(S.white, DX, DY, [[RD, ROOF], [RD, 7.5]], seg, true, turn)
  // Colonnade and balcony.
  const RB = 3.95
  lathe(S.white, DX, DY, detail ? [[RD, 5.0], [RB, 5.0], [RB, 5.22], [RB + 0.14, 5.24], [RB + 0.14, 5.36], [RD, 5.36]] : [[RD, 5.0], [RB + 0.08, 5.0], [RB + 0.08, 5.36], [RD, 5.36]], detail ? 54 : 18, false, turn)
  for (let i = 0; i < B; i++) {
    const c = cyl(i + 0.5, 0, RB - 0.22, 0)
    if (detail) {
      lathe(S.white, c[0], c[1], [[0.17, ROOF], [0.17, ROOF + 0.12], [0.11, ROOF + 0.16], [0.095, 4.86]], 8)
      box(S.shade, c[0] - 0.15, c[0] + 0.15, c[1] - 0.15, c[1] + 0.15, 4.84, 5.0, 'senwb')
    } else lathe(S.white, c[0], c[1], [[0.14, ROOF], [0.12, 5.0]], 4)
  }
  const RR = RB - 0.02
  lathe(S.white, DX, DY, [[RR - 0.1, 5.84], [RR + 0.09, 5.84], [RR + 0.09, 5.96], [RR - 0.1, 5.96], [RR - 0.1, 5.84]], detail ? 54 : 18, false, turn)
  for (let i = 0; i < B; i++) {
    const c = cyl(i + 0.5, 0, RR, 0)
    upright(c[0], c[1], 0.15, 5.36, 5.96, 4)
    const k = detail ? 4 : 1
    for (let j = 0; j < k; j++) {
      const p = cyl(i - 0.5 + (j + 1) / (k + 1), 0, RR * (detail ? 1 : 0.99), 0)
      if (detail) lathe(S.white, p[0], p[1], [[0.045, 5.36], [0.07, 5.48], [0.035, 5.66], [0.05, 5.84]], 5)
      else upright(p[0], p[1], 0.07, 5.36, 5.84, 3)
    }
  }
  // Arched windows in both storeys of the drum.
  const arch = (i: number, h0: number, h1: number, hw: number) => {
    const shape = (g: number, r: number) => {
      const N = detail ? 8 : 4, out: V3[] = [cyl(i, -hw - g, r, h0 - g), cyl(i, hw + g, r, h0 - g)]
      for (let k = 0; k <= N; k++) { const t = (k / N) * Math.PI; out.push(cyl(i, (hw + g) * Math.cos(t), r, h1 - hw + (hw + g) * Math.sin(t))) }
      return out
    }
    const nrm: V3 = [Math.cos(ang(i)), Math.sin(ang(i)), 0], r = flat(RD)
    poly(S.shade, shape(detail ? 0.09 : 0.11, r + 0.02), nrm); poly(S.window, shape(0, r + 0.045), nrm)
    if (detail) {
      const bar = (a: number, b: number, c: number, d: number) => poly(S.white, [cyl(i, a, r + 0.065, c), cyl(i, b, r + 0.065, c), cyl(i, b, r + 0.065, d), cyl(i, a, r + 0.065, d)], nrm)
      bar(-0.015, 0.015, h0, h1)
      for (const v of [0.33, 0.66]) bar(-hw, hw, h0 + (h1 - h0) * v - 0.015, h0 + (h1 - h0) * v + 0.015)
    }
  }
  for (let i = 0; i < B; i++) { arch(i, 3.75, 4.8, 0.28); arch(i, 6.02, 7.1, 0.29) }
  // Cornice, then the ribbed dome.
  lathe(S.white, DX, DY, detail ? [[RD, 7.5], [3.12, 7.5], [3.12, 7.68], [3.3, 7.72], [3.3, 7.86], [2.95, 7.95]] : [[RD, 7.6], [3.3, 7.65], [3.3, 7.88], [2.9, 7.95]], seg, false, turn)
  if (detail) lathe(S.shade, DX, DY, [[3.145, 7.52], [3.145, 7.58]], seg, true, turn)
  const DR = 2.93, H0 = 7.93, HD = 2.83, prof = (t: number): [number, number] => [DR * Math.cos(t), H0 + HD * Math.sin(t)]
  const T1 = 1.4, J = detail ? 9 : 5
  lathe(S.white, DX, DY, Array.from({ length: J + 1 }, (_, j) => prof((j / J) * T1)), seg, true, turn)
  const sph = (i: number, dx: number, t: number, o: number): V3 => { const [r, h] = prof(t); return cyl(i, dx, r + o * Math.cos(t), h + o * Math.sin(t)) }
  for (let i = 0; i < B; i++) {
    for (let j = 0; j < J; j++) { // a rib on every seam
      const t0 = (j / J) * T1, t1 = ((j + 1) / J) * T1, k = i + 0.5, w0 = 0.065 * (1 - t0 * 0.4), w1 = 0.065 * (1 - t1 * 0.4), o = detail ? 0.06 : 0.05, c = ang(k)
      S.shade.quad(sph(k, -w0, t0, o), sph(k, w0, t0, o), sph(k, w1, t1, o), sph(k, -w1, t1, o))
      if (detail) for (const q of [-1, 1]) poly(S.white, [sph(k, q * w0, t0, o), sph(k, q * w0, t0, -0.02), sph(k, q * w1, t1, -0.02), sph(k, q * w1, t1, o)], [-q * Math.sin(c), q * Math.cos(c), 0])
    }
    // The oval lights low in the dome.
    const oval = (g: number, o: number) => { const N = detail ? 12 : 6; return Array.from({ length: N }, (_, k) => { const a = (k / N) * 2 * Math.PI + (detail ? 0 : Math.PI / 6); return sph(i, (0.15 + g) * Math.cos(a), 0.31 + ((0.3 + g) / HD) * Math.sin(a), o) }) }
    const nrm: V3 = [Math.cos(ang(i)), Math.sin(ang(i)), 0.3]
    const lift = detail ? 0.03 : -0.005
    if (detail) poly(S.shade, oval(0.07, lift), nrm)
    poly(S.window, oval(0, lift + 0.02), nrm)
  }
  // Lantern.
  const top = prof(T1)[1]
  lathe(S.white, DX, DY, [[0.56, top - 0.06], [0.56, top + 0.12], [0, top + 0.12]], detail ? 18 : 8, false)
  for (let i = 0; i < (detail ? 8 : 6); i++) { const t = (i / (detail ? 8 : 6)) * 2 * Math.PI; upright(DX + 0.38 * Math.cos(t), DY + 0.38 * Math.sin(t), 0.06, top + 0.12, 11.72, detail ? 6 : 3) }
  if (detail) lathe(S.shade, DX, DY, [[0.2, top + 0.12], [0.2, 11.72]], 8)
  const cap = Array.from({ length: detail ? 7 : 4 }, (_, i): [number, number] => { const t = (i / (detail ? 6 : 3)) * (Math.PI / 2); return [i === (detail ? 6 : 3) ? 0 : 0.47 * Math.cos(t), 11.86 + 0.5 * Math.sin(t)] })
  lathe(S.white, DX, DY, [[0, 11.7], [0.5, 11.7], [0.5, 11.86], [0.45, 11.86]], detail ? 18 : 8, false)
  lathe(S.white, DX, DY, cap, detail ? 18 : 8)
  lathe(S.white, DX, DY, [[0.025, 12.3], [0.015, 13.0], [0, 13.0]], detail ? 6 : 3)

  // Roof plant, from the aerials.
  box(S.shade, -9.9, -8.2, -7.4, -6.3, ROOF, 4.4)
  if (detail) {
    box(S.shade, -9.0, -5.5, -6.1, -5.75, ROOF + 0.3, 4.05, 'senwtb'); box(S.roof, -9.6, -8.5, -7.45, -7.4, 3.6, 4.25, 's')
    for (const [x, y] of [[-12.6, -2.2], [-11.2, -3.6]]) lathe(S.shade, x, y, [[0.2, ROOF], [0.2, 3.75], [0.4, 3.78], [0.3, 3.92], [0, 3.98]], 10)
  }
  return (Object.keys(M) as K[]).map((k) => ({ part: S[k], material: M[k] }))
}

if (import.meta.main)
  for (const [detail, file, tris, bytes] of [[false, 'heidepark-kapitol', 6500, 250_000], [true, 'heidepark-kapitol.detail', 40_000, 1_500_000]] as const) {
    const parts = build(detail)
    const n = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Kapitol', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 7.5, elevation: 0, height: 13 + G,
    })
    console.log(file, n, 'triangles', glb.length, 'bytes', parts.map((p) => p.part.triangles).join(' '))
    if (n > tris || glb.length > bytes) throw new Error('over budget')
    await Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  }
