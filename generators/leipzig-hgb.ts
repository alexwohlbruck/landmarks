/**
 * Hochschule für Grafik und Buchkunst, Leipzig: the Royal Academy building of 1887-1890 in Wächterstraße 11.
 * Architects Otto Wanckel and Hugo Nauck after a first design by Otto Warth (Liste der Kulturdenkmale, 09295619).
 * Run: bun generators/leipzig-hgb.ts (DRAFT=1 skips hidden-triangle removal and closing, ONLY=low|detail).
 *
 * Frame: metres from the anchor 12.367957 51.333190, bearing 165.4: the street front looks along -y (real
 * NNW), +x is WSW (Grassistraße), +y runs into the courts. y = 0 is 109.47 m above sea level, the ground at the
 * western side; the street lies 0.2-0.6 m higher towards the east, which the plinth covers.
 *
 * MEASURED: plan from OSM way/44950086 (OpenStreetMap contributors, ODbL) and LoD2, equal within 0.3 m;
 *   cornices 20.6 m (front, corner blocks) and 19.2 m (side wings), mansard breaks, terraces 25.7/24.5/26.1 m,
 *   central roof 31.9 m, rear wings 21-23.5 m, glass roof 27.3 m: DOM1 and DGM1, https://www.geodaten.sachsen.de/
 *   (GeoSN, DL-DE-BY-2.0). LoD2 has one sloping lid here and was used for the walls only. DOP20 for roof lights.
 *   No published height was found.
 *   Every window, cornice and pilaster of the street sides: photo panoramas by Joachim Köhler (CC BY-SA 4.0),
 *   rectified on the wall planes from the known corners (error about 0.3 m): "Leipzig-Hauptgebäude-der-HGB-
 *   vNorden-IMG 0740...", "Leipzig-Hauptgebäude-der-HMT-vOsten-IMG 0854...", "Leipzig-Bundesverwaltungsgericht-
 *   vWesten-IMG 0782...", all 360x180G-PanoS-08-03-2025.jpg, Wikimedia Commons.
 * PHOTOS (Commons): Dguendel, "Leipzig, Hochschulgebäude Wächterstraße 11.jpg" (CC BY 4.0); Appaloosa, "LE HS
 *   Grafik Buchkunst.jpg" (CC BY-SA 3.0); Arthur Zalewski, "HGB Portal(c)ArthurZalewski.jpg" (CC BY-SA 4.0);
 *   Freddo213, "Wächterstraße 11 Leipzig.jpg" (CC BY-SA 4.0); Frank Vincentz, "Leipzig (Rathausturm, Neues
 *   Rathaus) 23 ies.jpg" (CC BY-SA 3.0; roofs and the eastern side).
 * ESTIMATED: depth of the loggia, pilasters and hoods, thickness of bars, colours.
 * INVENTED: the windows of the courts and of the rear wings; only one corner of a rear wing shows in a photo (brick,
 *   arched ground floor, toothed stone frames, two upper storeys, small attic windows), repeated on all of them.
 * Left out: the words NOT YET DEFINED painted on the terraces (temporary), the flags, reliefs of the friezes, the
 *   gate and the wall beside the western side, the rough face of the plinth stones.
 * Materials: no bare metal in any photo. The bars of the windows are nearly black, as on the street front.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE } from './palette'
import { kit, range, type XY, type Win } from './leipzig-neues-rathaus'
import { write } from './leipzig-kroch-hochhaus'
import { Pen, strokes } from './lettering'

const STONE = finish('leipzig-hgb-sandstone', 0xcec6b6)
const BRICK = finish('leipzig-hgb-brick', 0x9c604a)
const SLATE = finish('leipzig-hgb-slate', 0x666b72)
const FLAT = finish('leipzig-hgb-weathered-stone', 0x9d9485) // basement, steps, main cornice, top storey, porch wall; also the flat roofs
const DARK = finish('leipzig-hgb-dark-frame', 0x34312f)
const GLASS: MaterialSpec = { ...PALETTE.window, color: 0x56636f }

/** A window with what stands round it: `sur` stone frame, `hood` flat or pedimented. */
type W = Win & { sur?: number; hood?: 'f' | 'p'; hz?: number; hw?: number; bars?: number[]; vault?: boolean }

export function build(detail: boolean) {
  const stone = new Part(), brick = new Part(), slate = new Part(), flat = new Part(), dark = new Part(), win = new Part()
  const { poly, face, mould, lathe } = kit(detail, stone, stone, slate, dark, win)
  type F = ReturnType<typeof face>
  const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
  /** The same face east (e = -1) and west (e = 1) of the middle axis; `at` turns x or y into the distance along it. */
  const side = (e: number, a: XY, b: XY): F => (e > 0 ? face(a, b) : face([-b[0], b[1]], [-a[0], a[1]]))
  const S = (e: number, f: F, s: number) => (e > 0 ? s : f.w - s)

  // ---- small parts ----
  function archivolt(f: F, c: number, zs: number, r0: number, r1: number, d0: number, d1: number, p = stone) {
    const n = detail ? (r0 > 0.9 ? 8 : 6) : 4, at = (r: number, i: number, d: number) => f.P(c + r * Math.cos((Math.PI * i) / n), zs + r * Math.sin((Math.PI * i) / n), d)
    if (!detail && r0 && Math.abs(f.P(0, 0)[0]) > 57) for (const i of [0, n]) poly(p, [at(r0, i, d0), at(r1, i, d0), at(r1, i, d1), at(r0, i, d1)], DN)
    for (const i of range(n)) {
      const a = (Math.PI * (i + 0.5)) / n, N: V3 = [f.u[0] * Math.cos(a), f.u[1] * Math.cos(a), Math.sin(a)], M: V3 = [-N[0], -N[1], -N[2]]
      poly(p, [at(r0, i, d1), at(r1, i, d1), at(r1, i + 1, d1), at(r0, i + 1, d1)], f.n)
      poly(p, [at(r1, i, d0), at(r1, i, d1), at(r1, i + 1, d1), at(r1, i + 1, d0)], N)
      if (detail || (r0 && Math.abs(f.P(0, 0)[0]) > 57)) poly(p, [at(r0, i, d0), at(r0, i, d1), at(r0, i + 1, d1), at(r0, i + 1, d0)], M)
    }
  }
  /** A storey whose windows share sill and head: one sheet of glass behind the piers, cheaper than a hole for each. */
  function ribbon(f: F, p: Part, s0: number, s1: number, z0: number, z1: number, list: W[], d: number) {
    const ws = [...list].sort((x, y) => x.c - y.c), { b, t } = ws[0], D = d - (ws[0].dep ?? 0.35), l = ws[0].c - ws[0].w / 2, e = ws[ws.length - 1], r = e.c + e.w / 2
    const q = (g: Part, a: number, c: number, y0: number, y1: number, k: number) => poly(g, [f.P(a, y0, k), f.P(c, y0, k), f.P(c, y1, k), f.P(a, y1, k)], f.n)
    if (b > z0) q(p, s0, s1, z0, b, d); if (z1 > t) q(p, s0, s1, t, z1, d)
    q(ws[0].glass ?? win, l, r, b, t, D)
    poly(p, [f.P(l, b, D), f.P(r, b, D), f.P(r, b, d), f.P(l, b, d)], UP); poly(p, [f.P(l, t, D), f.P(r, t, D), f.P(r, t, d), f.P(l, t, d)], DN)
    let at = s0
    for (const [i, w] of [...ws, null].entries()) { const to = w ? w.c - w.w / 2 : s1; f.block(p, at, to, b, t, D, d, (i ? 'l' : '') + (w ? 'r' : '')); at = w ? w.c + w.w / 2 : s1 }
  }
  /** Low model: a row of windows set flush into the wall, which is cut round them. */
  function flush(f: F, p: Part, s0: number, s1: number, z0: number, z1: number, ws: W[], d: number) {
    const q = (g: Part, a: number, c: number, y0: number, y1: number) => { if (c - a > 1e-3 && y1 - y0 > 1e-3) poly(g, [f.P(a, y0, d), f.P(c, y0, d), f.P(c, y1, d), f.P(a, y1, d)], f.n) }
    if (!ws.length) { q(p, s0, s1, z0, z1); return }
    const b = Math.min(...ws.map((w) => w.b)), t = Math.max(...ws.map((w) => w.t)); q(p, s0, s1, z0, b); q(p, s0, s1, t, z1)
    let at = s0
    for (const w of [...ws].sort((x, y) => x.c - y.c)) { const l = w.c - w.w / 2, r = w.c + w.w / 2; q(p, at, l, b, t); q(p, l, r, b, w.b); q(p, l, r, w.t, t); q(w.glass ?? win, l, r, w.b, w.t); at = r }
    q(p, at, s1, b, t)
  }
  /** One storey of wall with its windows and their stone frames. */
  function storey(f: F, p: Part, s0: number, s1: number, z0: number, z1: number, ws: W[], d = 0) {
    if (!detail) { flush(f, p, s0, s1, z0, z1, ws, d) // the archivolts cover the square corners of the panes
    } else if (ws.length > 1 && ws.every((w) => !w.sur && !w.arch && !w.oval && w.b === ws[0].b && w.t === ws[0].t)) ribbon(f, p, s0, s1, z0, z1, ws, d)
    else f.wall(p, s0, s1, z0, z1, ws.map((w) => ({ ...w, v: 0, h: 0, frame: w.arch ? undefined : w.sur || undefined, raised: true })), d)
    for (const w of ws) {
      const l = w.c - w.w / 2, r = w.c + w.w / 2, u = w.sur ?? 0
      if (!detail) {
        if (u && w.arch) { archivolt(f, w.c, w.t - w.w / 2, w.w / 2, (w.w / 2) * 1.44, d, d + 0.16) }
      } else {
        // glazing bars, nearly black, in front of the glass
        const D = d - (w.dep ?? 0.35), zs = w.arch ? w.t - w.w / 2 : w.t
        for (const i of range(w.v ?? 0)) { const x = l + (w.w * (i + 1)) / (w.v! + 1), e = x - w.c, top = w.arch ? zs + Math.sqrt(Math.max(0, (w.w / 2) ** 2 - e * e)) : w.t; f.block(dark, x - 0.06, x + 0.06, w.b, top, D, D + 0.14, 'lr') }
        for (const z of w.bars ?? (w.h ? [w.b + (w.t - w.b) * 0.66] : [])) f.block(dark, l, r, z - 0.065, z + 0.065, D, D + 0.16, 'tb')
        if (u && w.arch) {
          const zs = w.t - w.w / 2
          archivolt(f, w.c, zs, w.w / 2, w.w / 2 + 0.38, d, d + 0.2)
          for (const e of [-1, 1]) { const q = e < 0 ? l - 0.34 : r; f.block(stone, q, q + 0.34, w.b, zs - 0.2, d, d + 0.16, 'lrb'); f.block(stone, q - 0.08, q + 0.42, zs - 0.22, zs, d, d + 0.28) }
          f.block(stone, w.c - 0.2, w.c + 0.2, w.t - 0.06, w.t + 0.62, d, d + 0.32)
        }
      }
      if (w.hood) {
        const hw = w.hw ?? w.w / 2 + 0.55, z = w.hz ?? w.t + 0.6, o = detail ? 0.42 : 0.34
        if (detail) { if (z > w.t + u + 0.05) f.block(stone, l - u + 0.02, r + u - 0.02, w.t + u, z, d, d + 0.1, 'lr'); f.block(stone, w.c - hw, w.c + hw, z, z + 0.2, d, d + o, w.hood === 'p' ? 'lrb' : 'lrtb') }
        if (w.hood === 'p') {
          const t = z + (detail ? 0.2 : 0), h = hw * 0.5, H = h + 0.12, ia = hw - (0.2 * hw) / H
          if (detail) { poly(stone, [f.P(w.c - ia, t, d + 0.2), f.P(w.c + ia, t, d + 0.2), f.P(w.c, t + H - 0.2, d + 0.2)], f.n); poly(stone, [f.P(w.c - hw, t, d), f.P(w.c + hw, t, d), f.P(w.c + hw, t, d + o), f.P(w.c - hw, t, d + o)], UP) } else f.prism(stone, [[w.c - hw, t], [w.c + hw, t], [w.c, t + h]], d, d + o, false)
          if (detail) for (const e of [-1, 1]) {
            const a: XY = [w.c + e * ia, t], m: XY = [w.c, t + H - 0.2], M: XY = [w.c, t + H], A: XY = [w.c + e * hw, t], N: V3 = [f.u[0] * e * H, f.u[1] * e * H, hw]
            poly(stone, [a, m, M, A].map((q) => f.P(q[0], q[1], d + o)), f.n); poly(stone, [f.P(...A, d), f.P(...A, d + o), f.P(...M, d + o), f.P(...M, d)], N); poly(stone, [f.P(...a, d), f.P(...a, d + o), f.P(...m, d + o), f.P(...m, d)], [-N[0], -N[1], -N[2]])
          }
        }
      }
    }
  }
  /** Courses of masonry standing out of the wall, interrupted by the openings. */
  function rustic(f: F, s0: number, s1: number, z0: number, z1: number, n: number, out: number, ws: W[] = []) {
    if (!detail) return
    const h = (z1 - z0) / n, p = z1 < 3.72 ? flat : stone
    for (const k of range(n)) {
      const a = z0 + h * k + 0.045, b = z0 + h * (k + 1) - 0.045
      let at = s0
      const cut = (l: number, r: number) => { if (l - at > 0.25) f.block(p, at, l, a, b, 0, out); at = r }
      for (const w of [...ws].sort((x, y) => x.c - y.c)) {
        if (w.arch && w.sur) { // up to the surround, its impost and the keystone
          const R = w.w / 2 + 0.38, zs = w.t - w.w / 2, x = a <= zs ? w.w / 2 + 0.43 : a < zs + R ? Math.sqrt(R * R - (a - zs) ** 2) + 0.02 : a < w.t + 0.62 ? 0.22 : 0
          if (w.b < b && x) cut(w.c - x, w.c + x)
        } else if (w.b - 0.1 < b && w.t > a) cut(w.c - w.w / 2 - 0.02, w.c + w.w / 2 + 0.02)
      }
      cut(s1, s1)
    }
  }
  /** Alternating corner stones at one end (e = -1: left end). */
  function quoins(f: F, e: number, z0: number, z1: number, free = '') {
    const q = (a: number, b: number, y0: number, y1: number, k: string) => f.block(stone, e < 0 ? a : f.w - b, e < 0 ? b : f.w - a, y0, y1, 0, 0.1, k)
    if (!detail) { q(0, 0.75, z0, z1, 'lr'); return }
    const n = 5, h = (z1 - z0) / n
    q(-0.1, 0.62, z0, z1, 'lr' + free)
    for (const i of [0, 2, 4]) q(0.62, 0.95, z0 + i * h, z0 + (i + 1) * h, e < 0 ? 'rtb' : 'ltb')
  }
  function pilaster(f: F, c: number, w: number, z0: number, z1: number, d = 0, o = 0.2, p = stone) {
    f.block(p, c - w / 2, c + w / 2, z0, z1, d, d + o, 'lr')
    if (!detail) return
    if (w > 0.58) f.block(stone, c - w / 2 - 0.1, c + w / 2 + 0.1, z0, z0 + 0.42, d, d + o + 0.1, 'lrt')
    f.block(p, c - w / 2 - 0.1, c + w / 2 + 0.1, z1 - 0.34, z1, d, d + o + 0.12)
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom = false) => {
    const q: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    q.forEach((a, i) => { const b = q[(i + 1) % 4], f = face(a, b); f.wall(p, 0, f.w, z0, z1) })
    if (top) poly(top, q.map(([x, y]): V3 => [x, y, z1]), UP)
    if (bottom) poly(p, q.map(([x, y]): V3 => [x, y, z0]), DN)
  }
  /** Rings of a rectangle, each with its own edges, joined by slopes; the last one is capped. */
  function shells(p: Part, rings: [number, number, number, number, number][], top: Part, skip = '') {
    const pts = rings.map(([x0, x1, y0, y1, z]): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]])
    for (let k = 0; k + 1 < pts.length; k++) for (const i of range(4)) { if (skip.includes('frbl'[i])) continue; const j = (i + 1) % 4; poly(p, [pts[k][i], pts[k][j], pts[k + 1][j], pts[k + 1][i]], [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]][i] as V3) }
    poly(top, pts[pts.length - 1], UP)
  }
  /** Thin post-and-rail fence along a line of points. */
  function rail(pts: XY[], z: number) {
    if (!detail) return
    for (let i = 0; i + 1 < pts.length; i++) {
      const f = face(pts[i], pts[i + 1]), n = Math.max(1, Math.round(f.w / 5))
      for (const h of [1.0]) f.block(flat, 0, f.w, z + h - 0.04, z + h + 0.04, -0.035, 0.035, 'tbklr')
      for (const k of range(n + 1)) { const s = Math.min(f.w - 0.04, Math.max(0.04, (f.w * k) / n)); f.block(flat, s - 0.04, s + 0.04, z - 0.03, z + 0.97, -0.03, 0.03, 'lrk') }
    }
  }
  /** Glazing lying on a slope: `a`, `b` the lower corners, `c` the upper right one; `n` lights in a dark frame. */
  function skylight(a: V3, b: V3, c: V3, n: number) {
    const sub = (p: V3, q: V3): V3 => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], L = (p: V3) => Math.hypot(...p)
    const U0 = sub(b, a), V0 = sub(c, b), w = L(U0), h = L(V0), U = U0.map((v) => v / w) as V3, V = V0.map((v) => v / h) as V3
    let N: V3 = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]]; if (N[2] < 0) N = [-N[0], -N[1], -N[2]]
    const P = (s: number, t: number, d: number): V3 => [0, 1, 2].map((i) => a[i] + U[i] * s + V[i] * t + N[i] * d) as V3
    const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
    const bar = (p: Part, s0: number, s1: number, t0: number, t1: number, d0: number, d1: number, only = s1 - s0 > t1 - t0 ? [0, 2] : [1, 3]) => {
      const q = (d: number) => [P(s0, t0, d), P(s1, t0, d), P(s1, t1, d), P(s0, t1, d)], A = q(d0), B = q(d1)
      poly(p, B, N); [neg(V), U, V, neg(U)].forEach((m, i) => !only.includes(i) ? 0 : poly(p, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], m))
    }
    if (!detail) { bar(win, 0, w, 0, h, 0, 0.12, [0]); return }
    poly(win, [P(0, 0, 0.07), P(w, 0, 0.07), P(w, h, 0.07), P(0, h, 0.07)], N)
    const all = [0, 1, 2, 3]; bar(dark, -0.08, w + 0.08, -0.08, 0.1, -0.05, 0.2, all); bar(dark, -0.08, w + 0.08, h - 0.1, h + 0.08, -0.05, 0.2, all)
    for (const i of range(n + 1)) { const s = (w * i) / n; bar(dark, s - 0.07, s + 0.07, 0.1, h - 0.1, -0.05, 0.2) }
  }
  /** A flat-topped slate dormer with a row of windows, `d` behind the wall plane. */
  function dormer(f: F, c: number, w: number, n: number, z0: number, z1: number, d: number, back: number) {
    const p = (w - 0.3) / n
    storey(f, slate, c - w / 2, c + w / 2, z0, z1, range(n).map((i) => ({ c: c - w / 2 + 0.15 + p * (i + 0.5), w: p - 0.34, b: z0 + 0.55, t: z1 - 0.3, v: 1, h: 1, dep: 0.25 })), -d)
    for (const e of [-1, 1]) poly(slate, [f.P(c + (e * w) / 2, z0, -d), f.P(c + (e * w) / 2, z1, -d), f.P(c + (e * w) / 2, z1, -back), f.P(c + (e * w) / 2, z0, -back)], [f.u[0] * e, f.u[1] * e, 0])
    f.block(slate, c - w / 2 - 0.16, c + w / 2 + 0.16, z1, z1 + 0.22, -back, -d + 0.22)
  }
  /** A standing robed figure looking along the wall's normal. */
  function figure(f: F, s: number, z: number, h: number, d: number) {
    const n = detail ? 6 : 4, R: [number, number, number, number][] = detail
      ? [[0.17, 0.14, 0, 0], [0.155, 0.13, 0.28, 0], [0.13, 0.11, 0.5, 0.01], [0.115, 0.095, 0.6, 0.01], [0.165, 0.105, 0.73, 0], [0.16, 0.095, 0.8, 0], [0.052, 0.05, 0.85, 0.005], [0.072, 0.078, 0.92, 0.015], [0.055, 0.06, 0.975, 0.01], [0, 0, 1, 0]]
      : [[0.17, 0.14, 0, 0], [0.13, 0.11, 0.55, 0], [0.17, 0.11, 0.78, 0], [0.06, 0.06, 0.84, 0], [0.075, 0.075, 0.92, 0], [0, 0, 1, 0]]
    const at = ([a, b, y, o]: number[], i: number) => f.P(s + h * a * Math.cos((2 * Math.PI * i) / n), z + h * y, d + h * (o + b * Math.sin((2 * Math.PI * i) / n)))
    const nm = (i: number): V3 => { const t = (2 * Math.PI * i) / n, k: V3 = [f.u[0] * Math.cos(t) + f.n[0] * Math.sin(t), f.u[1] * Math.cos(t) + f.n[1] * Math.sin(t), 0.15]; return k }
    for (let k = 0; k + 1 < R.length; k++) for (const i of range(n)) { const q = [at(R[k], i), at(R[k], i + 1), at(R[k + 1], i + 1), at(R[k + 1], i)], m = nm(i + 0.5); poly(stone, k + 2 === R.length ? q.slice(0, 3) : q, m, k + 2 === R.length ? [nm(i), nm(i + 1), m] : [nm(i), nm(i + 1), nm(i + 1), nm(i)]) }
    if (detail) for (const e of [-1, 1]) f.prism(stone, [[s + e * h * 0.13, z + h * 0.78], [s + e * h * 0.21, z + h * 0.74], [s + e * h * 0.2, z + h * 0.54], [s + e * h * 0.06, z + h * 0.47], [s + e * h * 0.05, z + h * 0.53], [s + e * h * 0.13, z + h * 0.58]], d + h * 0.02, d + h * 0.14, true, [s + e * h * 0.15, z + h * 0.57])
  }
  function column(f: F, s: number, d: number, z0: number, z1: number, r: number) {
    const q = f.P(s, 0, d)
    if (detail) { lathe(stone, q[0], q[1], [[r * 1.34, z0 - 0.02], [r * 1.3, z0 + 0.18], [r, z0 + 0.34], [r * 0.97, z0 + (z1 - z0) * 0.5], [r * 0.84, z1 - 0.34], [r * 1.2, z1 - 0.14]], 10); f.block(stone, s - r * 1.3, s + r * 1.3, z1 - 0.15, z1, d - r * 1.3, d + r * 1.3, 'lrbkt') }
    else { lathe(stone, q[0], q[1], [[r, z0], [r * 0.88, z1 - 0.3], [r * 1.25, z1]], 6) }
  }
  /** A balustrade from s0 to s1 in the plane d, with pedestals at `ps`. */
  function balustrade(f: F, s0: number, s1: number, d: number, z: number, h: number, ps: number[], gap = 0.72) {
    if (!detail) { f.block(stone, s0, s1, z, z + h, d - 0.3, d, 'lrtk'); return }
    f.block(stone, s0, s1, z, z + 0.14, d - 0.34, d - 0.04, 'tk'); f.block(flat, s0, s1, z + h - 0.16, z + h, d - 0.36, d - 0.02, 'tbk')
    for (const p of ps) f.block(flat, p - 0.3, p + 0.3, z, z + h + 0.1, d - 0.42, d + 0.04, 'lrtk')
    const all = [s0, ...ps, s1]
    for (let i = 0; i + 1 < all.length; i++) {
      const a = all[i] + (i ? 0.3 : 0), b = all[i + 1] - (i + 2 < all.length ? 0.3 : 0), n = Math.floor((b - a) / gap); if (n < 1) continue
      for (const k of range(n)) { const q = f.P(a + ((b - a) * (k + 0.5)) / n, 0, d - 0.19); lathe(stone, q[0], q[1], [[0.05, z + 0.13], [0.1, z + 0.34], [0.045, z + h - 0.15]], 4) }
    }
  }
  /** Steps from `top` down to the ground at `foot`. */
  const steps = (f: F, c: number, hw: number, d: number, top: number, n: number, tread: number, foot = 0) => { for (const k of range(n)) f.block(flat, c - hw, c + hw, 0, foot + ((top - foot) * (n - k)) / (n + 1) + 0.05, d, d + tread * (k + 1), 'lrt') }
  const modillions = (f: F, s0: number, s1: number, z: number, o: number) => { if (!detail) return; const n = Math.round((s1 - s0) / 3.1); for (const k of range(n)) { const s = s0 + ((s1 - s0) * (k + 0.5)) / n; f.block(flat, s - 0.2, s + 0.2, z - 0.34, z + 0.01, 0.1, o, 'lrb') } }

  // ---- heights from y = 0 ----
  const Z = { plinth: 3.72, str1: 8.85, str2: 14.2, brick2: 18.9, cor: 20.6, corS: 19.2 }
  const MAIN: XY[] = detail
    ? [[0, 18.85], [0.14, 18.95], [0.14, 19.2], [0.06, 19.24], [0.06, 19.72], [0.26, 20.0], [0.82, 20.04], [0.82, 20.34], [0.96, 20.6], [-0.3, 20.76]]
    : [[0, 18.85], [0.14, 19.9], [0.96, 20.15], [0.96, 20.6], [-0.3, 20.76]]
  const LOW_COR: XY[] = detail ? [[0, 17.95], [0.12, 18.02], [0.12, 18.2], [0.05, 18.24], [0.05, 18.6], [0.6, 18.78], [0.72, 19.2], [-0.3, 19.34]] : [[0, 17.95], [0.12, 18.6], [0.72, 18.8], [0.72, 19.2], [-0.3, 19.34]]
  const gnd = (c: number, w = 1.5): W => ({ c, w, b: 4.25, t: 7.0, v: 1, h: 1, dep: 0.42 })
  const cel = (c: number, w = 1.15): W => ({ c, w, b: 1.55, t: 2.5, dep: 0.45, glass: dark })
  const one = (c: number, hood: 'f' | 'p', w = 1.45): W => ({ c, w, b: 9.3, t: 11.9, v: 1, h: 1, dep: 0.4, sur: 0.27, hood, hz: 12.5, hw: 1.24 })
  const two = (c: number, hood: 'f' | 'p' = 'p', w = 1.15): W => ({ c, w, b: 14.4, t: 16.55, v: 1, h: 1, dep: 0.4, sur: 0.25, hood, hz: 17.0, hw: 1.02 })
  const big = (c: number, w = 2.25): W => ({ c, w, b: 14.4, t: 18.25, arch: true, v: 3, bars: [15.35, 16.3, 17.1], dep: 0.6, sur: 0.35 })

  /** Plinth and rusticated ground floor of a street face. */
  function base(f: F, ws: W[], cs: W[], s0 = 0, s1 = f.w, o0 = 1, o1 = 1) {
    storey(f, flat, s0, s1, 0, Z.plinth, detail ? cs : []); storey(f, stone, s0, s1, Z.plinth, Z.str1, ws)
    rustic(f, s0 - 0.07 * o0, s1 + 0.07 * o1, 2.6, 3.35, 1, 0.14, cs); rustic(f, s0 - 0.05 * o0, s1 + 0.05 * o1, 4.3, 8.15, 4, 0.09, ws)
  }
  /** The relief under an arch over a pair of lights. */
  function relief(f: F, c: number) {
    const w = 2.0, zs = 17.05
    if (!detail) { storey(f, stone, c - 1.45, c + 1.45, Z.str2, 16.72, [-0.52, 0.52].map((x) => ({ c: c + x, w: 0.72, b: 14.45, t: 16.3 })), 0.1); archivolt(f, c, zs, 0, w / 2 + 0.42, 0, 0.2); return }
    storey(f, stone, c - 1.45, c + 1.45, Z.str2, 16.72, [-0.52, 0.52].map((x) => ({ c: c + x, w: 0.72, b: 14.45, t: 16.3, h: 1, dep: 0.35 })), 0.06)
    f.block(stone, c - 1.5, c + 1.5, 16.72, 17.05, 0, 0.26)
    f.prism(stone, [...range(9).map((i): XY => [c + (w / 2 + 0.1) * Math.cos((Math.PI * i) / 8), zs + (w / 2 + 0.1) * Math.sin((Math.PI * i) / 8)])], 0, 0.05, false)
    archivolt(f, c, zs, w / 2 + 0.02, w / 2 + 0.42, 0, 0.2)
    if (detail) { f.prism(stone, range(8).map((i): XY => [c + 0.3 * Math.cos((Math.PI * i) / 4), zs + 0.5 + 0.38 * Math.sin((Math.PI * i) / 4)]), 0.05, 0.2, false); for (const e of [-1, 1]) f.prism(stone, [[c + e * 0.35, zs + 0.15], [c + e * 0.85, zs + 0.12], [c + e * 0.72, zs + 0.5], [c + e * 0.38, zs + 0.72]], 0.05, 0.15, false) }
  }

  // ---- the long front ----
  const PITCH = 3.69
  for (const e of [-1, 1]) {
    const f = side(e, [11.05, -22.45], [44.2, -22.45]), cs = range(9).map((i) => S(e, f, 27.2 + PITCH * (i - 4) - 11.05))
    base(f, cs.map((c) => gnd(c)), cs.map((c) => cel(c)))
    storey(f, brick, 0, f.w, Z.str1, Z.str2, cs.map((c, i) => one(c, i % 2 ? 'p' : 'f')))
    if (detail) f.block(stone, 0, f.w, Z.str1, 9.08, 0, 0.08, 't')
    for (const k of [-1, 1]) quoins(f, k, Z.str1, 13.75)
    storey(f, brick, 0, f.w, Z.str2, Z.brick2, cs.map((c, i) => (i % 2 ? big(c) : two(c))))
    cs.forEach((c, i) => { if (i % 2) for (const k of [-1, 1]) { pilaster(f, c + k * 1.86, 0.52, Z.str2, Z.brick2) } })
    if (detail) for (const k of [0.35, f.w - 0.35]) pilaster(f, k, 0.6, Z.str2, Z.brick2, 0, 0.12)
    modillions(f, 0.9, f.w - 0.9, 20.02, 0.74)
    // mansard with the studio windows, and the terrace behind it
    const x = (v: number) => e * v, prof: XY[] = [[-22.4, 20.7], [-21.35, 23.85], [-19.6, 25.72]]
    for (const k of [0, 1]) poly(slate, [[x(9), prof[k][0], prof[k][1]], [x(47), prof[k][0], prof[k][1]], [x(47), prof[k + 1][0], prof[k + 1][1]], [x(9), prof[k + 1][0], prof[k + 1][1]]], [0, -1, 0.6])
    poly(flat, [[x(6), -19.6, 25.72], [x(47), -19.6, 25.72], [x(47), -11.2, 25.72], [x(6), -11.2, 25.72]], UP)
    for (const i of range(9)) { const c = 27.2 + PITCH * (i - 4), q = (s: number, t: number): V3 => [x(c) + s, -22.4 + 1.05 * t, 20.7 + 3.15 * t]; skylight(q(-1.5, 0.1), q(1.5, 0.1), q(1.5, 0.93), 2) }
    rail(e > 0 ? [[11.2, -19.3], [46.6, -19.3]] : [[-46.6, -19.3], [-11.2, -19.3]], 25.72)
    // rear wall and its parapet
    for (const k of detail ? range(5) : []) { const c = 19.5 + k * 5.2; box(flat, Math.min(x(c - 0.45), x(c + 0.45)), Math.max(x(c - 0.45), x(c + 0.45)), -11.1, -10.2, 26.6, 27.05) }
    poly(flat, [[x(9), -11.2, 25.72], [x(44.3), -11.2, 25.72], [x(44.3), -11.2, 26.7], [x(9), -11.2, 26.7]], [0, -1, 0])
    poly(stone, [[x(9), -11.2, 20.5], [x(9), -9.9, 20.5], [x(9), -9.9, 26.7], [x(9), -11.2, 26.7]], [-e, 0, 0])
    poly(flat, [[x(9), -11.2, 26.7], [x(44.3), -11.2, 26.7], [x(44.3), -9.9, 26.7], [x(9), -9.9, 26.7]], UP)
  }

  // where the long front's terrace ends, a step above the roofs of the side wings
  for (const e of [-1, 1]) {
    poly(slate, [[e * 47, -20.5, 23.5], [e * 47, -11.2, 23.5], [e * 47, -11.2, 25.72], [e * 47, -19.6, 25.72]], [e, 0, 0])
    poly(slate, [[e * 44.3, -11.2, 19], [e * 47, -11.2, 19], [e * 47, -11.2, 25.72], [e * 44.3, -11.2, 25.72]], [0, 1, 0])
    poly(flat, [[e * 44.3, -11.2, 19], [e * 44.3, -9.9, 19], [e * 44.3, -9.9, 26.7], [e * 44.3, -11.2, 26.7]], [e, 0, 0])
  }

  // ---- corner blocks at the street ----
  for (const e of [-1, 1]) {
    const f = side(e, [44.2, -23.2], [58.7, -23.2]), m = f.w / 2, cs = [m - 3.72, m, m + 3.72], W0 = e > 0
    base(f, cs.map((c) => gnd(c)), cs.map((c) => cel(c)))
    storey(f, brick, 0, f.w, Z.str1, Z.str2, cs.map((c, i) => one(c, i === 1 ? 'p' : 'f')))
    for (const k of [-1, 1]) quoins(f, k, Z.str1, 13.75)
    storey(f, brick, 0, f.w, Z.str2, Z.brick2, W0 ? [two(cs[0]), big(cs[1]), two(cs[2])] : [two(cs[0]), two(cs[2])])
    if (!W0) relief(f, m)
    for (const s of detail ? [0.42, 1.25, m - 1.86, m + 1.86, f.w - 1.25, f.w - 0.42] : [0.8, f.w - 0.8]) pilaster(f, s, detail ? 0.52 : 1.2, Z.str2, Z.brick2)
    dormer(f, m, 9.4, 3, 21.2, 24.05, 0.75, 4)
    const g = side(e, [58.7, -23.2], [58.7, -13.7]), c = g.w / 2
    base(g, [], []); storey(g, brick, 0, g.w, Z.str1, Z.str2, W0 ? [] : [one(c, 'p')])
    if (W0) { g.block(stone, c - 0.75, c + 0.75, 10.6, 12.1, 0, 0.14, 'lrtb'); g.block(stone, c - 0.95, c + 0.95, 12.1, 12.3, 0, 0.26) }
    if (detail) for (const k of [-1, 1]) quoins(g, k, Z.str1, 13.75)
    storey(g, brick, 0, g.w, Z.str2, Z.brick2, W0 ? [big(c)] : []); if (!W0) relief(g, c)
    for (const s of detail ? [0.42, 1.25, c - 1.86, c + 1.86, g.w - 1.25, g.w - 0.42] : [0.8, g.w - 0.8]) pilaster(g, s, detail ? 0.52 : 1.2, Z.str2, Z.brick2)
    dormer(g, c, 4.9, 2, 21.2, 24.05, 0.75, 4)
    const b = side(e, [58.7, -13.7], [56.7, -13.7]); storey(b, flat, 0, b.w, 0, 3.72, []); storey(b, stone, 0, b.w, 3.72, Z.str1, []); storey(b, brick, 0, b.w, Z.str1, Z.brick2, []); rustic(b, -0.05, b.w, 4.3, 8.15, 4, 0.09)
    const h = side(e, [44.2, -22.45], [44.2, -23.2]); for (const [p, a, t] of [...(detail ? [[flat, 0, 3.72], [stone, 3.72, Z.str1]] : [[stone, 0, Z.str1]]), [brick, Z.str1, Z.brick2]] as [Part, number, number][]) storey(h, p, 0, h.w, a, t, [])
    block4(e, 44.2, 58.7, -23.2, -13.7)
    modillions(f, -0.5, f.w + 0.5, 20.02, 0.74); modillions(g, -0.5, g.w + 0.5, 20.02, 0.74)
  }
  /** Main cornice and mansard of a corner block. */
  function block4(e: number, x0: number, x1: number, y0: number, y1: number) {
    const [a, b] = e > 0 ? [x0, x1] : [-x1, -x0]
    mould(flat, [[a, y0], [b, y0], [b, y1], [a, y1]], MAIN, true)
    shells(slate, [[a + 0.1, b - 0.1, y0 + 0.1, y1 - 0.1, 20.7], [a + 1.0, b - 1.0, y0 + 1.0, y1 - 1.0, 21.5], [a + 2.0, b - 2.0, y0 + 2.0, y1 - 2.0, 24.5], [a + 3.0, b - 3.0, y0 + 3.0, y1 - 3.0, 26.1]], flat)
    rail([[a + 3.1, y0 + 3.1], [b - 3.1, y0 + 3.1], [b - 3.1, y1 - 3.1], [a + 3.1, y1 - 3.1], [a + 3.1, y0 + 3.1]], 26.1)
    if (detail) box(flat, (a + b) / 2 - 1, (a + b) / 2 + 1, (y0 + y1) / 2 - 0.5, (y0 + y1) / 2 + 0.5, 26.05, 26.6)
  }

  // ---- side wings ----
  for (const e of [-1, 1]) {
    const f = side(e, [56.7, -13.7], [56.7, 13.5]), cs = range(9).map((i) => (f.w * (i + 0.5)) / 9)
    base(f, cs.map((c) => gnd(c, 1.35)), cs.map((c) => ({ ...cel(c, 1.1), b: 1.15 })))
    storey(f, brick, 0, f.w, Z.str1, Z.str2, cs.map((c) => ({ ...one(c, 'f', 1.3), hw: 1.16, hz: 12.17 }))); storey(f, brick, 0, f.w, Z.str2, 18.0, cs.map((c) => ({ ...two(c, 'f', 1.25), t: 16.6, hw: 1.1, hz: 16.85 })))
    const h = (v: number) => e * v
    mould(flat, e > 0 ? [[56.7, -14.2], [56.7, 14]] : [[-56.7, 14], [-56.7, -14.2]], LOW_COR, false, false)
    for (const [p0, p1, n] of [[[56.6, 19.3], [55.5, 22.4], 1], [[55.5, 22.4], [53.4, 24.5], 1], [[44.2, 19.0], [45.5, 22.2], -1], [[45.5, 22.2], [47.7, 24.5], -1]] as [XY, XY, number][])
      poly(slate, [[h(p0[0]), -16.5, p0[1]], [h(p0[0]), 16.5, p0[1]], [h(p1[0]), 16.5, p1[1]], [h(p1[0]), -16.5, p1[1]]], [h(n), 0, 0.6])
    poly(flat, [[h(53.4), -17, 24.5], [h(53.4), 17, 24.5], [h(47.7), 17, 24.5], [h(47.7), -17, 24.5]], UP)
    for (const i of range(8)) { const y = -13.7 + (27.2 * (i + 1)) / 9, q = (s: number, t: number): V3 => [h(56.6 - 1.1 * t), y + s, 19.3 + 3.1 * t]; skylight(q(e * -1.15, 0.12), q(e * 1.15, 0.12), q(e * 1.15, 0.93), 2) }
    rail(e > 0 ? [[53.2, -14], [53.2, 14]] : [[-53.2, 14], [-53.2, -14]], 24.5)
    const g = side(e, [44.3, 13.6], [44.3, -9.9]); court(g, 5, 19.0)
    mould(stone, e > 0 ? [[44.3, 14], [44.3, -10]] : [[-44.3, -10], [-44.3, 14]], [[0, 18.7], [0.35, 18.95], [0.35, 19.2], [-0.3, 19.34]], false, false)
  }

  /** A brick wall towards a court: arched ground floor, two storeys, small windows above. */
  function court(f: F, n: number, top: number, z0 = 0, from = 0, attic = false) {
    if (!detail) n = Math.ceil(n * 0.5)
    const cs = range(n).map((i) => from + ((f.w - from) * (i + 0.5)) / n)
    storey(f, stone, 0, f.w, z0, Math.max(z0, 3.3), [])
    const row = (b: number, t: number, w: number, a: number, z: number) => {
      if (t > top || b < z0) { if (z > z0 && a < top) storey(f, brick, 0, f.w, Math.max(a, z0), Math.min(z, top), []); return }
      storey(f, brick, 0, f.w, a, z, cs.map((c) => ({ c, w, b, t, dep: 0.35 })))
    }
    if (detail) { row(4.0, 7.3, 1.6, 3.3, 8.6); row(9.3, 11.9, 1.45, 8.6, 13.9); row(14.5, 16.9, 1.45, 13.9, 17.8) }
    else { row(Math.max(9.3, z0 + 1), Math.min(16.9, top - 1), 1.6, 3.3, Math.min(17.8, top)) }
    if (detail) { if (attic) { row(18.3, 19.9, 1.1, 17.8, 20.9); if (top > 21) storey(f, brick, 0, f.w, 20.9, top, []) } else if (top > 21) row(19.8, 22.6, 1.45, 17.8, top); else if (top > 17.8) storey(f, brick, 0, f.w, 17.8, top, []) } else if (top > 17.8) storey(f, brick, 0, f.w, 17.8, top, [])
    if (detail && z0 < 13.9) f.block(stone, 0, f.w, 13.75, 14.05, 0, 0.14, 'tblr')
  }
  // rear walls of the long front
  for (const e of [-1, 1]) { const f = side(e, [17.4, -9.9], [9, -9.9]), g = side(e, [9, -10.1], [6, -10.1]); storey(f, brick, 0, f.w, 20.5, 26.7, []); storey(g, stone, 0, g.w, 20.5, 25.27, []) }
  for (const e of [-1, 1]) court(side(e, [44.3, -9.9], [17.4, -9.9]), 6, 26.7)

  // ---- rear corner blocks with the side entrances ----
  for (const e of [-1, 1]) {
    const f = side(e, [57.3, 13.5], [57.3, 25]), m = f.w / 2, cs = [m - 3.4, m, m + 3.4], FL = 2.1
    const arch = (c: number): W => ({ c, w: 1.3, b: 4.2, t: 7.0, arch: true, v: 1, h: 1, dep: 0.4, sur: 0.34 })
    const door: W = { c: m, w: 1.75, b: FL, t: 7.0, arch: true, v: 1, dep: 0.75, sur: 0.34 }, ends = [cs[0], cs[2]].map(arch)
    storey(f, flat, 0, f.w, 0, FL, [cel(cs[0]), cel(cs[2])].map((c) => ({ ...c, b: 1.1, t: 2.0 }))); storey(f, stone, 0, f.w, FL, Z.str1, [...ends, door])
    const gap: W = { c: m, w: 4.1, b: 0, t: 9 }
    rustic(f, -0.07, f.w + 0.07, 2.6, 3.35, 1, 0.14, [gap, ...[cs[0], cs[2]].map((c) => ({ ...cel(c), b: 1.1, t: 2.0 }))]); rustic(f, -0.05, f.w + 0.05, 4.3, 8.15, 4, 0.09, [gap, ...ends])
    f.block(dark, m - 0.87, m + 0.87, FL, 5.75, -0.75, -0.55, 'tb'); if (detail) for (const k of [-1, 1]) for (const [a, b] of [[FL + 0.3, FL + 1.1], [FL + 1.3, FL + 3.2]]) f.block(dark, m + k * 0.44 - 0.27, m + k * 0.44 + 0.27, a, b, -0.55, -0.48)
    // porch
    for (const k of [-1, 1]) { const s = m + k * 1.72; f.block(stone, s - 0.5, s + 0.5, 0, 3.7, 0, 2.05, 'lrt'); if (detail) { column(f, s, 1.5, 3.7, 7.55, 0.34); pilaster(f, s, 0.55, 3.7, 7.55, 0, 0.2) } else f.block(stone, s - 0.32, s + 0.32, 3.7, 7.55, 1.18, 1.82, 'lrk') }
    f.block(stone, m - 2.25, m + 2.25, 7.55, 8.35, 0, 1.95); f.block(stone, m - 2.5, m + 2.5, 8.35, 8.72, 0, 2.2)
    balustrade(f, m - 2.25, m + 2.25, 1.98, 8.72, 0.86, [m - 1.95, m + 1.95])
    for (const k of [-1, 1]) f.block(stone, m + k * 2.04 - 0.14, m + k * 2.04 + 0.14, 8.72, 9.56, 0, 1.6, 'lrt')
    f.block(flat, m - 1.22, m + 1.22, 0, FL, 0, 2.05, 'lrt'); steps(f, m, 1.22, 2.05, FL, detail ? (e > 0 ? 11 : 7) : 3, detail ? (e > 0 ? 0.31 : 0.487) : 1.13, e > 0 ? 0.1 : 0.95)
    for (const k of [-1, 1]) f.block(flat, m + k * 1.5 - 0.28, m + k * 1.5 + 0.28, 0, 1.1, 2.05, 3.4, 'lrt')
    if (detail) for (const k of [-1, 1]) { // handrails from the floor down to the foot
      const s = m + k * 1.05, P = (d: number, z: number) => f.P(s, z, d), pt: XY[] = [[1.5, FL + 0.95], [2.1, FL + 0.95], [5.4, 1.05]]
      for (let i = 0; i < 2; i++) { const [a, b] = [pt[i], pt[i + 1]], w = 0.04; for (const [dz, n] of [[w, UP], [-w, DN]] as [number, V3][]) poly(dark, [f.P(s - w, a[1] + dz, a[0]), f.P(s + w, a[1] + dz, a[0]), f.P(s + w, b[1] + dz, b[0]), f.P(s - w, b[1] + dz, b[0])], n); for (const q of [-1, 1]) poly(dark, [f.P(s + q * w, a[1] - w, a[0]), f.P(s + q * w, a[1] + w, a[0]), f.P(s + q * w, b[1] + w, b[0]), f.P(s + q * w, b[1] - w, b[0])], [f.u[0] * q, f.u[1] * q, 0]) }
      poly(dark, [f.P(s - 0.04, 1.01, 5.4), f.P(s + 0.04, 1.01, 5.4), f.P(s + 0.04, 1.09, 5.4), f.P(s - 0.04, 1.09, 5.4)], f.n); poly(dark, [f.P(s - 0.04, FL + 0.91, 1.5), f.P(s + 0.04, FL + 0.91, 1.5), f.P(s + 0.04, FL + 0.99, 1.5), f.P(s - 0.04, FL + 0.99, 1.5)], [-f.n[0], -f.n[1], 0])
      for (const [d, z0, z1] of [[2.0, FL, FL + 0.95], [3.7, 1.0, 2.05], [5.38, 0.0, 1.05]]) { const q = P(d, 0); lathe(dark, q[0], q[1], [[0.045, z0], [0.045, z1]], 4) }
    }
    storey(f, brick, 0, f.w, Z.str1, Z.str2, cs.map((c, i) => one(c, i === 1 ? 'p' : 'f'))); storey(f, brick, 0, f.w, Z.str2, Z.brick2, [two(cs[0]), two(cs[2])]); relief(f, m)
    for (const k of [-1, 1]) { if (detail) quoins(f, k, Z.str1, 13.75, 'k'); if (detail) pilaster(f, m + k * 1.78, 0.5, Z.str2, Z.brick2); pilaster(f, m + k * (m - 0.4), 0.5, Z.str2, Z.brick2) }
    dormer(f, m, 4.9, 2, 21.2, 24.05, 0.75, 4)
    // the side towards the rear
    const g = side(e, [57.3, 25], [39.4, 25]), a = (x: number) => S(e, g, 57.3 - x)
    if (e < 0) {
      base(g, [], [], 0, g.w, 0, 1); const ws = [46.8, 49.9].map(a)
      storey(g, brick, 0, g.w, Z.str1, Z.str2, ws.map((c) => one(c, 'f'))); storey(g, brick, 0, g.w, Z.str2, Z.brick2, ws.map((c) => two(c, 'f', 1.25)))
    } else { // a staircase: its windows stand between the storeys
      const ws = [49.5, 46.6].map(a), d: W = { c: a(46.6), w: 1.3, b: 3.9, t: 5.8, arch: true, v: 1, h: 1, sur: 0.34 }
      const low = ws.map((c): W => ({ c, w: 1.15, b: 7.0, t: 8.84, v: 1, sur: 0.25, dep: 0.35 }))
      storey(g, flat, 0, g.w, 0, 3.72, []); storey(g, stone, 0, g.w, 3.72, 6.5, [d]); rustic(g, -0.07, g.w, 2.6, 3.35, 1, 0.14); rustic(g, -0.05, g.w, 4.3, 8.15, 4, 0.09, [d, ...low.map((w) => ({ ...w, w: 1.7 }))])
      storey(g, stone, 0, g.w, 6.5, 9.5, ws.map((c): W => ({ c, w: 1.15, b: 7.0, t: 9.25, v: 1, h: 1, sur: 0.25, dep: 0.35, hood: 'p', hz: 9.95, hw: 1.0 })))
      storey(g, brick, 0, g.w, 9.5, 11.4, []); storey(g, brick, 0, g.w, 11.4, 16.3, ws.map((c): W => ({ c, w: 1.15, b: 11.85, t: 14.1, v: 1, h: 1, sur: 0.25, dep: 0.35, hood: 'f', hz: 14.85, hw: 1.0 })))
      storey(g, brick, 0, g.w, 16.3, Z.brick2, detail ? ws.map((c): W => ({ c, w: 0.95, b: 16.75, t: 17.7, oval: true, dep: 0.3 })) : [])
      if (!detail) for (const c of ws) g.block(win, c - 0.45, c + 0.45, 16.8, 17.7, 0, 0.14, 'lrt')
      else for (const c of ws) for (const [p, q, y0, y1] of [[-0.72, 0.72, 17.74, 17.98], [-0.72, 0.72, 16.5, 16.71], [-0.72, -0.5, 16.71, 17.74], [0.5, 0.72, 16.71, 17.74]]) g.block(stone, c + p, c + q, y0, y1, 0, 0.12)
    }
    if (detail) for (const k of [-1, 1]) { const o = 'k'; quoins(g, k, e > 0 ? 9.5 : Z.str1, 13.75, o); quoins(g, k, Z.str2 + 0.1, Z.brick2, o) }
    dormer(g, g.w / 2, 3.6, 2, 21.2, 24.05, 0.75, 4)
    court(side(e, [39.4, 25], [39.4, 13.6]), 2, Z.brick2); { const q = side(e, [39.4, 13.6], [44.3, 13.6]); court(q, 1, Z.brick2) }
    const q = side(e, [56.7, 13.5], [57.3, 13.5]); if (detail) storey(q, flat, 0, q.w, 0, 3.72, []); storey(q, stone, 0, q.w, detail ? 3.72 : 0, Z.str1, []); storey(q, brick, 0, q.w, Z.str1, Z.brick2, [])
    block4(e, 39.4, 57.3, 13.55, 25); modillions(f, -0.5, f.w + 0.5, 20.02, 0.74); modillions(g, -0.5, g.w + 0.5, 20.02, 0.74)
  }

  // ---- string courses along the streets ----
  const half: XY[] = [[11.05, -25.35], [11.05, -22.45], [44.2, -22.45], [44.2, -23.2], [58.7, -23.2], [58.7, -13.7], [56.7, -13.7], [56.7, 13.5], [57.3, 13.5], [57.3, 25], [39.4, 25], [39.4, 24]]
  const ring: XY[] = [...[...half].reverse().map(([x, y]): XY => [-x, y]), ...half]
  const strings = (z: number, o: number, h: number, pts = ring, ends = false) => !detail && z < 8 ? 0 : mould(stone, pts, detail ? [[0, z - h], [o, z - h * 0.45], [o, z], [0, z + 0.1]] : [[0, z - h], [o, z], [0, z + 0.05]], false, ends)
  const i0 = ring.findIndex((p) => p[0] === -11.05)
  strings(Z.plinth, 0.3, 0.42, [[-5.6, -25.35], ...ring.slice(0, i0 + 2).reverse()].reverse() as XY[], true); strings(Z.plinth, 0.3, 0.42, [[5.6, -25.35], ...ring.slice(i0 + 2)], true)
  strings(Z.str1, 0.32, 0.45, [...ring.slice(0, i0 + 2), [-5.6, -25.35]], true); strings(Z.str1, 0.32, 0.45, [[5.6, -25.35], ...ring.slice(i0 + 2)], true)
  strings(Z.str2, 0.34, 0.5, ring, true)
  mould(flat, [[-45, -22.45], [-10.5, -22.45]], MAIN, false, false); mould(flat, [[10.5, -22.45], [45, -22.45]], MAIN, false, false)

  // ---- the centre ----
  {
    const f = face([-11.05, -25.35], [11.05, -25.35]), o = 11.05, FL = 1.5, TOP = 8.3, R = 5.5
    for (const [a, b, c] of [[0, o - R, o - 7.35], [o + R, f.w, o + 7.35]]) {
      const g: W = { c, w: 1.42, b: 3.95, t: 6.75, arch: true, v: 1, h: 1, dep: 0.4, sur: 0.34 }
      base(f, [g], [cel(c)], a, b); storey(f, stone, a, b, Z.str1, Z.str1 + 0.02, [])
    }
    storey(f, stone, o - R, o + R, TOP, Z.str1 + 0.02, [])
    storey(f, stone, 0, f.w, Z.str1 + 0.02, Z.str2, range(5).map((i): W => ({ ...one(o + 3.62 * (i - 2), 'p', 1.35), b: 9.25 })))
    rustic(f, -0.05, f.w + 0.05, 9.0, 13.65, 4, 0.08, range(5).flatMap((i): W[] => { const c = o + 3.62 * (i - 2); return [{ c, w: 2.1, b: 9, t: 12.4 }, { c, w: 2.75, b: 12.4, t: 13.1 }, { c, w: 1.4, b: 13.1, t: 13.3 }] }))
    // upper storey: three arches between paired pilasters, two niches with figures
    storey(f, stone, 0, f.w, Z.str2, Z.brick2, [...[-1, 0, 1].map((i) => ({ ...big(o + 7.15 * i, 2.0), t: 18.0 })), ...(detail ? [-1, 1].map((k): W => ({ c: o + k * 3.5, w: 1.12, b: 14.55, t: 16.91, arch: true, dep: 0.5, glass: stone })) : [])])
    for (const x of detail ? [1.72, 2.5, 4.5, 5.28, 9.0, 9.82] : [2.1, 4.9, 9.4]) for (const k of [-1, 1]) pilaster(f, o + k * x, detail ? 0.56 : 1.1, Z.str2, Z.brick2, 0, 0.26)
    for (const k of [-1, 1]) {
      const c = o + k * 3.5, n = 8, r = 0.56, zs = 16.35
      if (detail) { archivolt(f, c, zs, r, r + 0.18, 0, 0.3); for (const q of [-1, 1]) f.block(stone, c + q * (r + 0.09) - 0.09, c + q * (r + 0.09) + 0.09, 14.55, zs, 0, 0.3, 'lr'); archivolt(f, c, 17.72, 0.34, 0.48, 0, 0.14); f.prism(stone, range(10).map((i): XY => [c + 0.44 * Math.cos((Math.PI * i) / 5), 17.72 + 0.44 * Math.sin((Math.PI * i) / 5)]), 0, 0.1, false) }
      f.block(stone, c - 0.7, c + 0.7, 14.25, 14.56, 0, 0.55); if (detail) figure(f, c, 14.55, 2.0, 0.12)
    }
    // sides of the centre, in front of the wings
    for (const e of [-1, 1]) {
      const g = side(e, [11.05, -25.35], [11.05, -22.3]); storey(g, flat, 0, g.w, 0, 3.72, []); storey(g, stone, 0, g.w, 3.72, Z.brick2, []); rustic(g, -0.07, g.w, 2.6, 3.35, 1, 0.14); rustic(g, -0.05, g.w, 4.3, 8.15, 4, 0.09); rustic(g, -0.05, g.w, 9.0, 13.65, 4, 0.08)
      for (const s of [0.42, 2.1]) pilaster(g, s, 0.56, Z.str2, Z.brick2, 0, 0.2); modillions(g, -0.5, g.w - 0.4, 20.02, 0.74)
    }
    mould(flat, [[-11.05, -19.5], [-11.05, -25.35], [11.05, -25.35], [11.05, -19.5]], MAIN, false, false); modillions(f, -0.5, f.w + 0.5, 20.02, 0.74)
    poly(flat, [[-11.05, -25.35, 20.745], [11.05, -25.35, 20.745], [11.05, -21, 20.745], [-11.05, -21, 20.745]], UP)

    // attic with its windows, the curved gable and the figures
    const A = face([-10.6, -25.0], [10.6, -25.0]), c = 10.6
    storey(A, flat, 0, A.w, 20.7, 24.4, [...[-2.1, 0, 2.1].map((x): W => ({ c: c + x, w: 1.35, b: 21.5, t: 23.35, v: 1, h: 1, dep: 0.4 })), ...[-7.95, -6.35, 6.35, 7.95].map((x): W => ({ c: c + x, w: 1.1, b: 21.5, t: 23.35, v: 1, h: 1, dep: 0.4 }))])
    for (const e of [-1, 1]) { const g = side(e, [10.6, -25.0], [10.6, -10]); storey(g, flat, 0, g.w, 20.7, 24.5, []) }
    if (detail) for (const x of [-3.15, -1.05, 1.05, 3.15, -8.75, -7.15, -5.55, 5.55, 7.15, 8.75]) A.block(flat, c + x - 0.24, c + x + 0.24, 21.1, 23.8, 0, 0.16, 'lrtb')
    mould(flat, [[-10.6, -19], [-10.6, -25.0], [10.6, -25.0], [10.6, -19]], detail ? [[0, 23.75], [0.12, 23.85], [0.12, 24.35], [0.42, 24.6], [0.42, 24.85], [0.5, 25.0], [-0.6, 25.2]] : [[0, 23.9], [0.45, 24.6], [0.45, 25.0], [-0.6, 25.2]], false, false)
    const rise = 2.35, hw = 5.7, rad = (hw * hw + rise * rise) / (2 * rise), zc = 25.05 + rise - rad, a0 = Math.asin(hw / rad), n = detail ? 16 : 8
    const arc = (r: number): XY[] => range(n + 1).map((i) => { const a = a0 - (2 * a0 * i) / n; return [c + r * Math.sin(a), zc + r * Math.cos(a)] })
    const out = arc(rad), inn = arc(rad - 0.62)
    A.prism(stone, [[c - hw, 24.9], [c + hw, 24.9], ...out], -1.6, 0.05, true, [c, 25])
    for (const i of range(n)) {
      const q = [out[i], out[i + 1], inn[i + 1], inn[i]], m = (a0 - (2 * a0 * (i + 0.5)) / n), N: V3 = [A.u[0] * Math.sin(m), A.u[1] * Math.sin(m), Math.cos(m)]
      poly(stone, q.map((x) => A.P(x[0], x[1], 0.5)), A.n); poly(stone, [A.P(...out[i], 0.5), A.P(...out[i + 1], 0.5), A.P(...out[i + 1], -0.2), A.P(...out[i], -0.2)], N)
      poly(stone, [A.P(...inn[i], 0.5), A.P(...inn[i + 1], 0.5), A.P(...inn[i + 1], 0), A.P(...inn[i], 0)], [-N[0], -N[1], -N[2]])
      poly(slate, [A.P(out[i][0], out[i][1] + 0.06, 0.3), A.P(out[i + 1][0], out[i + 1][1] + 0.06, 0.3), A.P(out[i + 1][0], out[i + 1][1] + 0.06, -2.9), A.P(out[i][0], out[i][1] + 0.06, -2.9)], N)
    }
    // the arms: a shield with a crown between two supporters
    const S1: XY[] = [[c - 0.5, 26.35], [c - 0.5, 25.6], [c, 25.2], [c + 0.5, 25.6], [c + 0.5, 26.35]]; A.prism(stone, S1, 0.04, 0.3, false)
    if (detail) { A.prism(stone, [[c - 0.35, 26.38], [c + 0.35, 26.38], [c + 0.45, 26.72], [c + 0.18, 26.6], [c, 26.78], [c - 0.18, 26.6], [c - 0.45, 26.72]], 0.04, 0.26, false, [c, 26.5])
      for (const k of [-1, 1]) { A.prism(stone, [[c + k * 0.62, 25.2], [c + k * 1.0, 25.25], [c + k * 1.15, 25.7], [c + k * 1.0, 26.2], [c + k * 0.95, 26.45], [c + k * 0.68, 26.4], [c + k * 0.6, 25.9]], 0.04, 0.24, false, [c + k * 0.85, 25.8]); A.prism(stone, [[c + k * 1.2, 25.2], [c + k * 2.1, 25.2], [c + k * 1.75, 25.7], [c + k * 1.3, 25.85]], 0.04, 0.16, false, [c + k * 1.5, 25.4]) } }
    for (const x of [-9.55, -4.95, 4.95, 9.55]) { A.block(stone, c + x - 0.55, c + x + 0.55, 20.58, 21.45, 0, 0.95, 'lrt'); figure(A, c + x, 21.4, 2.5, 0.5) }
    for (const k of [-1, 1]) { const q = A.P(c + k * 9.9, 0, -0.5); lathe(stone, q[0], q[1], detail ? [[0.45, 25.0], [0.45, 25.35], [0.25, 25.45], [0.5, 25.75], [0.55, 26.0], [0.3, 26.25], [0, 26.35]] : [[0.5, 25], [0.5, 25.9], [0, 26.3]], detail ? 8 : 5) }
    // the steep roof
    shells(slate, [[-10.35, 10.35, -24.45, -10.1, 25.19], [-8.3, 8.3, -22.3, -12.3, 28.0], [-6.1, 6.1, -20.2, -14.6, 31.85]], flat)
    rail([[-6, -20.1], [6, -20.1], [6, -14.7], [-6, -14.7], [-6, -20.1]], 31.85)
    for (const e of [-1, 1]) { const g = side(e, [10.9, -18.8], [10.9, -16.7]); for (const q of [side(e, [10.4, -18.8], [10.9, -18.8]), side(e, [10.9, -16.7], [10.4, -16.7])]) storey(q, slate, 0, q.w, 25.7, 28.0, []); storey(g, slate, 0, g.w, 25.7, 28.0, [{ c: g.w / 2, w: 1.2, b: 25.85, t: 27.6, glass: dark, dep: 0.3 }]); box(slate, e > 0 ? 7.2 : -10.5, e > 0 ? 10.5 : -7.2, -18.8, -16.7, 25.7, 27.98); box(slate, e > 0 ? 7.2 : -11.1, e > 0 ? 11.1 : -7.2, -19, -16.5, 28.0, 28.2, slate, true) }
    if (detail) for (const [x, y] of [[-1.4, -17.9], [0.9, -17.9], [-1.4, -16.4], [0.9, -16.4], [3.8, -18.6]]) box(flat, x - 0.6, x + 0.6, y - 0.5, y + 0.5, 31.8, 32.4)

    // the loggia behind the columns
    const yb = -24.1, B = face([-R, yb], [R, yb]), DZ = 5.45
    const col = (x: number): W[] => [{ c: R + x, w: 1.5, b: FL, t: 4.85, arch: true, dep: 0.8, sur: 0 }, { c: R + x, w: 1.06, b: 5.7, t: 6.76, oval: true, dep: 0.35 }]
    const gate: W = { c: R, w: detail ? 3.04 : 2.6, b: FL, t: detail ? 6.97 : 6.75, arch: true, dep: 0.9 }
    B.grid(flat, 0, B.w, FL, TOP, [col(-3.66), [gate], col(3.66)])
    for (const [x, w, t, dep] of [[-3.66, 1.5, 4.1, 0.8], [0, 2.6, DZ, 0.9], [3.66, 1.5, 4.1, 0.8]]) {
      B.block(dark, R + x - w / 2, R + x + w / 2, FL, t, -dep, -dep + 0.2, 'tb')
      if (detail) for (const k of [-1, 1]) for (const [a, b] of [[FL + 0.25, FL + 1.15], [FL + 1.35, t - 0.35]]) B.block(dark, R + x + (k * w) / 4 - w * 0.17, R + x + (k * w) / 4 + w * 0.17, a, b, -dep + 0.2, -dep + 0.27)
      archivolt(B, R + x, (x ? 4.85 : 6.75) - w / 2, w / 2, w / 2 + (x ? 0.32 : 0.46), x ? 0 : -0.9, 0.18)
      for (const k of [-1, 1]) { const q = R + x + k * (w / 2 + (x ? 0.16 : 0.23)), h = x ? 0.16 : 0.23, zs = (x ? 4.85 : 6.75) - w / 2; B.block(stone, q - h, q + h, FL, zs, x || !detail ? 0 : -0.9, 0.12, 'lr'); if (detail) B.block(stone, q - h - 0.1, q + h + 0.1, zs - 0.22, zs, 0, 0.3) }
      if (detail) B.block(stone, R + x - 0.17, R + x + 0.17, (x ? 4.85 : 6.75) - 0.04, (x ? 5.36 : 7.5), 0, 0.3)
    }
    if (detail) {
      for (const k of [-1, 1]) { // rings round the eyes, and the two winged figures over the arch
        const x = R + k * 3.66; for (const i of range(16)) { const p = (r: number, j: number): XY => [x + r * Math.cos((Math.PI * j) / 8), 6.23 + r * Math.sin((Math.PI * j) / 8)], a = (Math.PI * (i + 0.5)) / 8, N: V3 = [Math.cos(a), 0, Math.sin(a)]; poly(stone, [B.P(...p(0.56, i), 0.12), B.P(...p(0.92, i), 0.12), B.P(...p(0.92, i + 1), 0.12), B.P(...p(0.56, i + 1), 0.12)], B.n); poly(stone, [B.P(...p(0.92, i), 0), B.P(...p(0.92, i), 0.12), B.P(...p(0.92, i + 1), 0.12), B.P(...p(0.92, i + 1), 0)], N); poly(stone, [B.P(...p(0.56, i), 0), B.P(...p(0.56, i), 0.12), B.P(...p(0.56, i + 1), 0.12), B.P(...p(0.56, i + 1), 0)], [-N[0], 0, -N[2]]) }
        const q = (a: number, b: number): XY => [R + k * a, b]
        B.prism(stone, [q(1.78, 5.5), q(1.95, 6.2), q(1.72, 6.9), q(1.5, 7.25), q(1.38, 7.1), q(1.48, 6.6), q(1.66, 6.1)], 0, 0.16, false, q(1.68, 6.4)); B.prism(stone, range(8).map((i): XY => [R + k * 1.5 + 0.17 * Math.cos((Math.PI * i) / 4), 7.42 + 0.2 * Math.sin((Math.PI * i) / 4)]), 0, 0.2, false)
        B.prism(stone, [q(1.4, 7.1), q(0.62, 7.62), q(0.85, 7.8), q(1.35, 7.6)], 0, 0.12, false)
      }
    }
    for (const x of [-4.95, -2.2, 2.2, 4.95]) pilaster(B, R + x, 0.5, 3.2, TOP, 0, 0.06, flat)
    for (const e of [-1, 1]) { const g = side(e, [R, yb], [R, -25.35]); storey(g, flat, 0, g.w, FL, TOP, []) }
    // floor, pedestals, columns, entablature, balcony
    const PD = 1.28
    f.block(flat, o - 5.75, o + 5.75, 0, FL, -1.3, 1.95, 'lrt'); steps(f, o, 4.85, 1.95, FL, detail ? 6 : 3, detail ? 0.34 : 0.68, 0.55)
    for (const k of [-1, 1]) f.block(flat, o + k * 5.35 - 0.5, o + k * 5.35 + 0.5, 0, FL - 0.04, 1.95, 3.9, 'lrt')
    for (const x of [-4.95, -2.2, 2.2, 4.95]) { f.block(stone, o + x - 0.48, o + x + 0.48, FL, 3.2, PD - 0.48, PD + 0.48, 'lrtk'); if (detail) { f.block(stone, o + x - 0.56, o + x + 0.56, 3.02, 3.24, PD - 0.56, PD + 0.56, 'lrtbk'); f.block(stone, o + x - 0.56, o + x + 0.56, FL, FL + 0.24, PD - 0.56, PD + 0.56, 'lrtk') } column(f, o + x, PD, 3.22, 7.3, 0.34) }
    f.block(stone, o - 5.42, o + 5.42, 7.3, TOP, -1.3, PD + 0.4, 'lrbt'); f.block(flat, o - 5.75, o + 5.75, TOP, TOP + 0.34, -0.05, PD + 0.78)
    poly(flat, [f.P(o - 5.2, TOP + 0.41, 0), f.P(o + 5.2, TOP + 0.41, 0), f.P(o + 5.2, TOP + 0.41, PD + 0.3), f.P(o - 5.2, TOP + 0.41, PD + 0.3)], UP)
    balustrade(f, o - 5.4, o + 5.4, PD + 0.45, TOP + 0.34, 0.95, [o - 5.1, o - 2.2, o + 2.2, o + 5.1], 0.42)
    for (const k of [-1, 1]) f.block(stone, o + k * 5.18 - 0.14, o + k * 5.18 + 0.14, TOP + 0.34, TOP + 1.27, 0, PD + 0.05, 'lrt')
    if (detail) {
      const { pen, w } = inscription('HOCHSCHULE FÜR GRAFIK UND BUCHKUNST'), k = 8.7 / w
      strokes(flat, pen.paths, { width: 0.15, depth: 0.07, place: (u, v, t) => f.P(o - 4.35 + u * k, 7.63 + v * 0.33, PD + 0.4 + t) })
      for (const k of [-1, 1]) { const a = f.P(o + k * 3.5, 9.6, 0.1), b = f.P(o + k * 3.1, 14.0, 2.6), w = 0.05; for (const [dx, dy, N] of [[w, 0, [1, 0, 0]], [-w, 0, [-1, 0, 0]], [0, w, [0, 1, 0.5]], [0, -w, [0, -1, -0.5]]] as [number, number, V3][]) { const s = dx ? [[dx, w], [dx, -w]] : [[w, dy], [-w, dy]]; poly(dark, [[a[0] + s[0][0], a[1] + s[0][1], a[2]], [a[0] + s[1][0], a[1] + s[1][1], a[2]], [b[0] + s[1][0], b[1] + s[1][1], b[2]], [b[0] + s[0][0], b[1] + s[0][1], b[2]]], N) } poly(dark, [[b[0] - w, b[1] - w, b[2]], [b[0] + w, b[1] - w, b[2]], [b[0] + w, b[1] + w, b[2]], [b[0] - w, b[1] + w, b[2]]], [0, -0.5, 1]) }
    }
  }

  // ---- glass roof over the inner hall, the two rear wings and the low hall between them ----
  {
    const X = 6.2, y0 = -10.75, y1 = 1.6, zb = 25.0, top: V3 = [0, -4.2, 27.35], q: V3[] = [[-X, y0, zb], [X, y0, zb], [X, y1, zb], [-X, y1, zb]]
    const w = face([X, y1], [-X, y1]); storey(w, stone, 0, w.w, 14, zb, []); w.block(flat, -0.1, w.w + 0.1, zb - 0.25, zb + 0.05, -0.4, 0.15)
    for (const e of [-1, 1]) { const g = side(e, [X, y0], [X, y1]); storey(g, stone, 0, g.w, 14, zb, []); g.block(flat, 0, g.w, zb - 0.25, zb + 0.05, -0.4, 0.15) }
    q.forEach((a, i) => { const b = q[(i + 1) % 4], N = ([[0, -1, 2], [1, 0, 2], [0, 1, 2], [-1, 0, 2]] as V3[])[i]; poly(win, [a, b, top], N) })
    if (detail) { // ribs along the hips and down the slopes
      const rib = (a: V3, b: V3, r: number) => { const t = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...t) || 1, m: XY = [(-t[1] / l) * r, (t[0] / l) * r], h = 0.12; for (const k of [-1, 1]) { poly(flat, [[a[0] + k * m[0], a[1] + k * m[1], a[2] - 0.1], [a[0] + k * m[0], a[1] + k * m[1], a[2] + h], [b[0] + k * m[0], b[1] + k * m[1], b[2] + h], [b[0] + k * m[0], b[1] + k * m[1], b[2] - 0.1]], [k * m[0], k * m[1], 0]) } poly(flat, [[a[0] - m[0], a[1] - m[1], a[2] + h], [a[0] + m[0], a[1] + m[1], a[2] + h], [b[0] + m[0], b[1] + m[1], b[2] + h], [b[0] - m[0], b[1] - m[1], b[2] + h]], UP) }
      for (const a of q) rib(a, top, 0.1)
      q.forEach((a, i) => { const b = q[(i + 1) % 4]; for (const k of range(5)) { const t = (k + 1) / 6, lo: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, zb], m = i % 2 ? (lo[1] < top[1] ? (lo[1] - y0) / (top[1] - y0) : (y1 - lo[1]) / (y1 - top[1])) : 1 - Math.abs(lo[0]) / X; const hi: V3 = i % 2 ? [lo[0] + (top[0] - lo[0]) * m, lo[1], zb + 2.35 * m] : [lo[0], lo[1] + (top[1] - lo[1]) * m, zb + 2.35 * m]; if (m > 0.1) rib(lo, hi, 0.05) } })
    }
    const G = face([5.6, 25.4], [-5.6, 25.4]); court(G, 3, 14.0); poly(flat, [[-5.7, 1, 14.0], [5.7, 1, 14.0], [5.7, 25.4, 14.0], [-5.7, 25.4, 14.0]], UP); G.block(stone, 0, G.w, 13.8, 14.5, -0.35, 0.12, 'tbklr')
    box(stone, -5.7, 5.7, 1.5, 5.5, 13.9, 18.1, flat); if (detail) for (const [x, y] of [[0, 14], [-4, 8], [-4.2, 23]]) box(flat, x - 0.6, x + 0.6, y - 0.6, y + 0.6, 13.9, 14.5)
    for (const e of [-1, 1]) {
      const T = e < 0 ? 20.9 : 23.4, f = side(e, [17.4, -9.9], [17.4, 25.4]), g = side(e, [17.4, 25.4], [5.6, 25.4]), h = side(e, [5.6, 25.4], [5.6, 1.5]), x0 = e < 0 ? -17.4 : 5.6, x1 = e < 0 ? -5.6 : 17.4
      court(f, 7, T, 0, 0, true); court(g, 3, T, 0, 0, true); court(h, 4, T, 13.9)
      if (e < 0) {
        mould(stone, [[x1, 1.4], [x1, 25.4], [x0, 25.4], [x0, -10.2]], [[0, 20.4], [0.4, 20.75], [0.4, 21.0], [-0.2, 21.1]], false, false)
        shells(slate, [[x0 - 0.3, x1 + 0.3, -3, 25.7, 21.02], [-11.5, -11.5, -3, 20.6, 23.1]], slate, 'f')
        box(brick, x0 + 0.02, x1 - 0.02, -10.15, 1.5, 20.8, 22.9, flat); box(stone, x0 - 0.1, x1 + 0.1, -10.2, 1.6, 22.7, 22.95, flat, true)
        // round-backed roof lights, five on each slope and two over the end
        const barrel = (x: number, y: number, dx: number, dy: number, z: number, L: number, r: number) => { const n = detail ? 5 : 2, at = (i: number, l: number, k = 1): V3 => { const a = (Math.PI * i) / n; return [x + dx * l - dy * r * k * Math.cos(a), y + dy * l + dx * r * k * Math.cos(a), z + 0.45 + r * k * Math.sin(a)] }, low = (s: number, l: number): V3 => [x + dx * l - dy * r * s, y + dy * l + dx * r * s, z - 0.5]
          for (const i of range(n)) { const a = (Math.PI * (i + 0.5)) / n; poly(flat, [at(i, 0), at(i + 1, 0), at(i + 1, L), at(i, L)], [-dy * Math.cos(a), dx * Math.cos(a), Math.sin(a)]) }
          for (const s of [-1, 1]) poly(flat, [low(s, 0), low(s, L), at(s > 0 ? 0 : n, L), at(s > 0 ? 0 : n, 0)], [-dy * s, dx * s, 0])
          const k = detail ? 0.78 : 1, N: V3 = [-dx, -dy, 0]
          poly(flat, [low(1, 0), at(0, 0), at(n, 0), low(-1, 0)], N); if (detail) for (const i of range(n)) poly(flat, [at(i, 0), at(i + 1, 0), at(i + 1, 0, k), at(i, 0, k)], N)
          poly(win, range(n + 1).map((i) => at(i, 0, k)), N) }
        for (const y of [3.3, 7.1, 10.9, 14.7, 18.5]) for (const k of [-1, 1]) barrel(-11.5 + k * 5.0, y, -k, 0, 21.35, 4.5, 1.0)
        for (const x of [-10.5, -12.9]) barrel(x, 25.0, 0, -1, 21.25, 3.4, 0.85)
        // the bay at the end
        box(brick, -12.4, -5.9, 25.15, 27.6, 0, 19.2, null); box(stone, -12.6, -5.7, 25.22, 27.8, 19.2, 19.6, flat, true); for (const z of [3.3, 8.6, 13.9]) box(stone, -12.55, -5.75, 25.3, 27.75, z - 0.15, z + 0.15, stone, true)
        const b = face([-5.9, 27.6], [-12.4, 27.6]); for (const [p, t] of [[4.0, 7.3], [9.3, 11.9], [14.5, 16.9]]) for (const s of [1.75, 4.75]) { b.block(win, s - 0.75, s + 0.75, p, t, 0.02, 0.12, 'lrt'); if (detail) { b.block(stone, s - 1, s + 1, t, t + 0.3, 0, 0.2); b.block(stone, s - 1, s + 1, p - 0.2, p, 0, 0.2); b.block(stone, s - 1, s - 0.75, p, t, 0, 0.2, 'lr'); b.block(stone, s + 0.75, s + 1, p, t, 0, 0.2, 'lr'); b.block(dark, s - 0.06, s + 0.06, p, t, 0.12, 0.19, 'lr') } }
      } else {
        poly(flat, [[x0, -10.3, 23.4], [x1, -10.3, 23.4], [x1, 13.4, 23.4], [x0, 13.4, 23.4]], UP)
        poly(flat, [[x0 + 0.45, 13.75, 22.2], [x1 - 0.45, 13.75, 22.2], [x1 - 0.45, 24.95, 22.2], [x0 + 0.45, 24.95, 22.2]], UP)
        const P: XY[] = [[x0, 13.3], [x1, 13.3], [x1, 25.4], [x0, 25.4]], I: XY[] = [[x0 + 0.45, 13.75], [x1 - 0.45, 13.75], [x1 - 0.45, 24.95], [x0 + 0.45, 24.95]]
        P.forEach((a, i) => { const j = (i + 1) % 4; poly(stone, [[...a, 23.5], [...P[j], 23.5], [...I[j], 23.5], [...I[i], 23.5]] as V3[], UP); const k = face(I[j], I[i]); k.wall(brick, 0, k.w, 22.1, 23.5); const l = face(a, P[j]); l.block(stone, -0.08, l.w + 0.08, 23.25, 23.5, 0, 0.08, 'tb') })
        mould(stone, [[x1, -10.2], [x1, 25.4], [x0, 25.4], [x0, 1.4]], [[0, 20.9], [0.3, 21.15], [0.3, 21.4], [0, 21.5]], false, false)
        if (detail) for (const [x, y] of [[11, -3], [10.4, 2.5], [12.4, 3.1]]) box(flat, x - 0.5, x + 0.5, y - 0.5, y + 0.5, 23.3, 24.0)
        box(brick, 5.9, 12.8, 25.15, 27.6, 0, 13.2, null); box(stone, 5.7, 13.0, 25.22, 27.8, 13.2, 13.6, flat, true); for (const z of [3.3, 8.6]) box(stone, 5.75, 12.95, 25.3, 27.75, z - 0.15, z + 0.15, stone, true)
        const b = face([12.8, 27.6], [5.9, 27.6]); balustrade(b, 0, b.w, 0, 13.6, 0.95, [0.3, b.w - 0.3]); for (const [p, t] of [[4.0, 7.3], [9.3, 11.9]]) for (const s of [1.9, 5.0]) { b.block(win, s - 0.75, s + 0.75, p, t, 0.02, 0.12, 'lrt'); if (detail) { b.block(stone, s - 1, s + 1, t, t + 0.3, 0, 0.2); b.block(stone, s - 1, s + 1, p - 0.2, p, 0, 0.2); b.block(stone, s - 1, s - 0.75, p, t, 0, 0.2, 'lr'); b.block(stone, s + 0.75, s + 1, p, t, 0, 0.2, 'lr'); b.block(dark, s - 0.06, s + 0.06, p, t, 0.12, 0.19, 'lr') } }
      }
    }
  }
  return [
    { part: stone, material: STONE }, { part: brick, material: BRICK }, { part: slate, material: SLATE },
    { part: flat, material: FLAT }, { part: dark, material: DARK }, { part: win, material: GLASS },
  ]
}

/** The roman capitals of the inscription, as centre-lines one unit high. */
export function inscription(text: string) {
  const pen = new Pen(), H = Math.PI / 2
  const G: Record<string, [number, (p: Pen) => void]> = {
    A: [0.72, (p) => { p.moveTo([0, 0]).lineTo([0.36, 1]).lineTo([0.72, 0]); p.moveTo([0.14, 0.36]).lineTo([0.58, 0.36]) }],
    B: [0.5, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.2, 1]).arc([0.2, 0.77], -2 * H, 3).lineTo([0, 0.54]); p.moveTo([0.2, 0.54]).arc([0.2, 0.27], -2 * H, 3).lineTo([0, 0]) }],
    C: [0.72, (p) => { p.moveTo([0.72, 0.84]).cubicTo([0.3, 1.2], [0, 0.85], [0, 0.5], 3).cubicTo([0, 0.15], [0.3, -0.2], [0.72, 0.16], 3) }],
    D: [0.68, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.2, 1]).cubicTo([0.84, 1], [0.84, 0], [0.2, 0], 5).lineTo([0, 0]) }],
    E: [0.46, (p) => { p.moveTo([0.46, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.46, 0]); p.moveTo([0, 0.53]).lineTo([0.4, 0.53]) }],
    F: [0.44, (p) => { p.moveTo([0.44, 1]).lineTo([0, 1]).lineTo([0, 0]); p.moveTo([0, 0.53]).lineTo([0.38, 0.53]) }],
    G: [0.76, (p) => { p.moveTo([0.72, 0.84]).cubicTo([0.3, 1.2], [0, 0.85], [0, 0.5], 3).cubicTo([0, 0.1], [0.4, -0.12], [0.74, 0.1], 3).lineTo([0.74, 0.44]) }],
    H: [0.7, (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.7, 0]).lineTo([0.7, 1]); p.moveTo([0, 0.53]).lineTo([0.7, 0.53]) }],
    I: [0, (p) => { p.moveTo([0, 0]).lineTo([0, 1]) }],
    K: [0.58, (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.54, 1]).lineTo([0, 0.46]); p.moveTo([0.16, 0.62]).lineTo([0.58, 0]) }],
    L: [0.44, (p) => { p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.44, 0]) }],
    N: [0.72, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.72, 0]).lineTo([0.72, 1]) }],
    O: [0.84, (p) => { p.circle([0.42, 0.5], 0.42, 0.5, 10) }],
    R: [0.54, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.2, 1]).arc([0.2, 0.75], -2 * H, 3).lineTo([0, 0.5]); p.moveTo([0.2, 0.5]).lineTo([0.54, 0]) }],
    S: [0.46, (p) => { p.moveTo([0.42, 0.88]).cubicTo([0.15, 1.15], [-0.15, 0.75], [0.14, 0.58], 3).cubicTo([0.6, 0.38], [0.5, -0.02], [0.2, 0], 3).lineTo([0, 0.1]) }],
    T: [0.6, (p) => { p.moveTo([0, 1]).lineTo([0.6, 1]); p.moveTo([0.3, 1]).lineTo([0.3, 0]) }],
    U: [0.66, (p) => { p.moveTo([0, 1]).lineTo([0, 0.33]).arc([0.33, 0.33], 2 * H, 4).lineTo([0.66, 1]) }],
  }
  let u = 0
  for (const ch of text) {
    if (ch === ' ') { u += 0.34; continue }
    const [w, draw] = G[ch === 'Ü' ? 'U' : ch], q = new Pen(); draw(q)
    if (ch === 'Ü') for (const x of [0.2, 0.46]) q.moveTo([x, 1.1]).lineTo([x, 1.24])
    pen.add(q, u); u += w + 0.24
  }
  return { pen, w: u - 0.24 }
}

if (import.meta.main) await write('leipzig-hgb', 'Hochschule für Grafik und Buchkunst Leipzig', build)
