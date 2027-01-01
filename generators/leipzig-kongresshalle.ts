/**
 * Kongresshalle am Zoo, Leipzig: the assembly hall of 1900 in Pfaffendorfer Straße 31, rebuilt with a new northern
 * tract until 2015. Architect Heinrich Rust; rebuilding HPP Architekten, Gerd Heise (Wikipedia, "Kongreßhalle Leipzig").
 * Run: bun generators/leipzig-kongresshalle.ts (DRAFT=1 skips hidden-triangle removal and closing, ONLY=low|detail).
 *
 * Frame: metres from the anchor 12.371195 51.348925, bearing 292: the street front looks along -y (real ESE), +x runs
 * NNE along the street, +y into the zoo. y = 0 is 108.9 m above sea level, the pavement at both ends of the front; the
 * ground is 0.5-0.9 m higher at the tower and 1.6 m behind the building, which the walls cover.
 *
 * MEASURED: plan from OSM way/32459480 and its parts (OpenStreetMap contributors, ODbL); ridges, eaves and roof breaks
 *   from DOM1 and DGM1, roof lights and dormers from DOP20: https://www.geodaten.sachsen.de/ (GeoSN, DL-DE-BY-2.0).
 *   Ridge 28.3 m, tower 48.7 m to the tip of the vane; published: about 50 m (Wikipedia).
 *   Openings of the street front, tower and southern side: photos rectified on the wall planes (error about 0.3 m).
 * PHOTOS (Wikimedia Commons): Thomas Dahlstrøm Nielsen, "Kongresshalle (Leipzig).jpg" (CC BY 4.0); GFreihalter, "Leipzig
 *   Kongresshalle 130.jpg", "... 131.jpg", "Leipzig Kongresshalle132.jpg" (CC BY-SA 4.0); Dguendel, "Leipzig, die
 *   Kongresshalle.jpg" (CC BY 4.0); Aagnverglaser, "Kongresshalle Leipzig (2).jpg", "(3)", "(4)" (CC BY-SA 4.0); Frank
 *   Vincentz, "Leipzig - Zoo - Gründer-Garten - Kongresshalle (Parkhaus) 01 ies.jpg", "02 ies", "... - Eingang +
 *   Kongresshalle (Parkhaus) 01 ies.jpg" (CC BY-SA 3.0); Frank Lehmann, "Zoo Leipzig April 2018 (2).jpg" (CC BY-SA 4.0);
 *   Appaloosa, "Kongresshalle Zoo Leipzig.jpg" (CC BY-SA 3.0).
 * ESTIMATED: depth of the loggia, reveals and mouldings, colours, the northern half of the southern side (mirrored).
 * INVENTED: windows towards the zoo, of the two long northern wings and of the retail block: no open photo shows them.
 * Left out: carving of capitals and tympanum, flags, lamps, the ramp and benches in front of the tower, snow guards.
 * Materials: no bare metal in any photo; roofs of the lantern and ridge turret are dull dark green copper.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE } from './palette'
import { kit, range, type XY, type Win } from './leipzig-neues-rathaus'
import { write } from './leipzig-kroch-hochhaus'
import { strokes } from './lettering'
import { inscription } from './leipzig-hgb'

const PLASTER = finish('leipzig-kongresshalle-plaster', 0xebe5d8)
const STONE = finish('leipzig-kongresshalle-porphyry', 0xb38d7f)
const TILE = finish('leipzig-kongresshalle-tile', 0xa35943)
const DARK = finish('leipzig-kongresshalle-copper-frames', 0x4e5350)
const CONC = finish('leipzig-kongresshalle-concrete', 0xbfbaae)
const GLASS: MaterialSpec = { ...PALETTE.window, color: 0x5d6b70 }

/** A window: `sur` width of its stone frame, `v`/`bars` glazing bars, `ears` only for the sill. */
type W = Win & { sur?: number; bars?: number[] }

export function build(detail: boolean) {
  const wall = new Part(), sure = new Part(), sureTile = new Part(), sureWall = new Part() /* these three are not culled */, stone = new Part(), tile = new Part(), dark = new Part(), conc = new Part(), win = new Part()
  const { poly, face, mould, lathe } = kit(detail, stone, stone, tile, dark, win)
  type F = ReturnType<typeof face>
  const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]

  // ---- small parts ----
  function archivolt(f: F, c: number, zs: number, r0: number, r1: number, d0: number, d1: number, p = stone) {
    const n = detail ? (r0 > 1.2 ? 10 : 6) : 4, at = (r: number, i: number, d: number) => f.P(c + r * Math.cos((Math.PI * i) / n), zs + r * Math.sin((Math.PI * i) / n), d)
    for (const i of range(n)) {
      const a = (Math.PI * (i + 0.5)) / n, N: V3 = [f.u[0] * Math.cos(a), f.u[1] * Math.cos(a), Math.sin(a)]
      poly(p, [at(r0, i, d1), at(r1, i, d1), at(r1, i + 1, d1), at(r0, i + 1, d1)], f.n)
      poly(p, [at(r1, i, d0), at(r1, i, d1), at(r1, i + 1, d1), at(r1, i + 1, d0)], N)
      if (detail) poly(p, [at(r0, i, d0), at(r0, i, d1), at(r0, i + 1, d1), at(r0, i + 1, d0)], [-N[0], -N[1], -N[2]])
    }
  }
  /** Low model: a window laid on an uncut wall, its stone frame a shallow slab under the glass. */
  function laid(f: F, w: W, d: number) {
    const u = w.sur ?? 0, l = w.c - w.w / 2, r = w.c + w.w / 2, t = w.t, k = w.w * 0.3, g = w.glass ?? win
    const A = (o: number, c: number): XY[] => (w.arch ? [[l - o, w.b - o], [r + o, w.b - o], [r + o, t + o - c], [r + o - c, t + o], [l - o + c, t + o], [l - o, t + o - c]] : [[l - o, w.b - o], [r + o, w.b - o], [r + o, t + o], [l - o, t + o]])
    if (u) f.block(stone, l - u, r + u, w.b - u, t + u, d, d + 0.08, w.w > 1.4 ? 'lr' : ''); poly(g, A(0, k).map((x) => f.P(x[0], x[1], d + (u ? 0.15 : 0.07))), f.n)
  }
  function storey(f: F, p: Part, s0: number, s1: number, z0: number, z1: number, ws: W[], d = 0) {
    if (!detail) { f.wall(p, s0, s1, z0, z1, [], d); for (const w of ws) laid(f, w, d); return }
    f.wall(p, s0, s1, z0, z1, ws.map((w) => ({ ...w, v: 0, h: 0, frame: w.sur || undefined, raised: true })), d)
    for (const w of ws) {
      const l = w.c - w.w / 2, r = w.c + w.w / 2, u = w.sur ?? 0, D = d - (w.dep ?? 0.35), zs = w.arch ? w.t - w.w / 2 : w.t
      const hb = (w.v ?? 0) > 3 ? 0.035 : 0.055; for (const i of range(w.v ?? 0)) { const x = l + (w.w * (i + 1)) / (w.v! + 1), e = x - w.c, top = w.arch ? zs + Math.sqrt(Math.max(0, (w.w / 2) ** 2 - e * e)) : w.t; f.block(dark, x - hb, x + hb, w.b, top, D, D + 0.12, 'lr') }
      for (const z of w.bars ?? (w.h ? [w.b + (w.t - w.b) * 0.62] : [])) { const k = w.arch && z > zs ? Math.sqrt((w.w / 2) ** 2 - (z - zs) ** 2) : w.w / 2; f.block(dark, w.c - k, w.c + k, z - hb, z + hb, D, D + 0.14, 'tb') }
    }
  }
  /** Toothed corner stones along one end of a wall (e = -1 left, 1 right). */
  function quoins(f: F, e: number, z0: number, z1: number, d = 0, w = 0.5) {
    const q = (a: number, b: number, y0: number, y1: number, k: string) => f.block(stone, e < 0 ? a : f.w - b, e < 0 ? b : f.w - a, y0, y1, d, d + 0.08, k)
    q(-0.08, w, z0, z1, detail ? 'lrtb' : 'lr'); if (!detail) return
    const n = Math.max(1, Math.round((z1 - z0) / 1.25)), h = (z1 - z0) / n
    for (const i of range(n)) q(w, w + 0.34, z0 + h * (i + 0.25), z0 + h * (i + 0.75), e < 0 ? 'rtb' : 'ltb')
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom = false) => {
    const q: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    q.forEach((a, i) => { const f = face(a, q[(i + 1) % 4]); f.wall(p, 0, f.w, z0, z1) })
    if (top) poly(top, q.map(([x, y]): V3 => [x, y, z1]), UP)
    if (bottom) poly(p, q.map(([x, y]): V3 => [x, y, z0]), DN)
  }
  type Ring = [number, number, number, number, number]
  function shells(p: Part, rings: Ring[], top: Part | null) {
    const pts = rings.map(([x0, x1, y0, y1, z]): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]])
    for (let k = 0; k + 1 < pts.length; k++) for (const i of range(4)) { const j = (i + 1) % 4; poly(p, [pts[k][i], pts[k][j], pts[k + 1][j], pts[k + 1][i]], [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]][i] as V3) }
    if (top) poly(top, pts[pts.length - 1], UP)
  }
  /** A gable with a stone coping: `out` runs from its left foot over the top to the right foot. */
  function coped(f: F, out: XY[], t: number, d0: number, d1: number, mid: XY, back = true, ws: W[] = []) {
    const R = detail ? 0.1 : 0, m = out.length, nr = out.slice(1).map((b, i): XY => { const a = out[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] })
    const inn = out.map((p, i): XY => { const a = nr[Math.max(0, i - 1)], b = nr[Math.min(m - 2, i)], x = a[0] + b[0], z = a[1] + b[1], k = Math.min(1.6, 2 / Math.max(0.5, x * x + z * z)) * t; const q: XY = [p[0] - x * k, p[1] - z * k]; if (i === 0 || i === m - 1) q[1] = p[1]; return q })
    const P = (q: XY, d: number) => f.P(q[0], q[1], d)
    poly(stone, [P(out[0], d0), P(out[m - 1], d0), P(out[m - 1], d1 - R), P(out[0], d1 - R)], DN); if (detail) for (const i of [0, m - 1]) poly(stone, [P(out[i], d1 - R), P(inn[i], d1 - R), P(inn[i], d1), P(out[i], d1)], DN)
    for (let i = 0; i + 1 < m; i++) {
      const N: V3 = [f.u[0] * nr[i][0], f.u[1] * nr[i][0], nr[i][1]]
      poly(stone, [P(out[i], d1), P(out[i + 1], d1), P(inn[i + 1], d1), P(inn[i], d1)], f.n)
      poly(stone, [P(out[i], d0), P(out[i + 1], d0), P(out[i + 1], d1), P(out[i], d1)], N)
      if (detail) poly(stone, [P(inn[i], d1 - R), P(inn[i + 1], d1 - R), P(inn[i + 1], d1), P(inn[i], d1)], [-N[0], -N[1], -N[2]])
      poly(wall, [P(mid, d1 - R), P(inn[i], d1 - R), P(inn[i + 1], d1 - R)], f.n)
      if (back) poly(wall, [P(mid, d0), P(out[i], d0), P(out[i + 1], d0)], [-f.n[0], -f.n[1], 0])
    }
    poly(wall, [P(mid, d1 - R), P(inn[0], d1 - R), P(inn[m - 1], d1 - R)], f.n); if (back) poly(wall, [P(mid, d0), P(out[0], d0), P(out[m - 1], d0)], [-f.n[0], -f.n[1], 0])
    for (const w of ws) pane(f, w, d1 - R)
  }
  /** A small window laid on a wall: a stone frame standing out, glass between. */
  function pane(f: F, w: W, d: number) {
    const u = w.sur ?? 0, l = w.c - w.w / 2, r = w.c + w.w / 2, zs = w.arch ? w.t - w.w / 2 : w.t, n = detail ? 6 : 4, g = w.glass ?? win
    const A = (k: number): XY[] => w.arch ? [[l, w.b], [r, w.b], ...range(n + 1).map((i): XY => [w.c + (w.w / 2) * Math.cos((Math.PI * i) / n), zs + (w.w / 2) * Math.sin((Math.PI * i) / n)])] : [[l, w.b], [r, w.b], [r, w.t], [l, w.t]]
    if (!detail) { laid(f, { ...w, sur: 0 }, d); return } if (!u) { f.prism(g, A(0), d - 0.01, d + 0.08, false); return } poly(g, A(0).map((q) => f.P(q[0], q[1], d + 0.08)), f.n)
    if (w.arch) archivolt(f, w.c, zs, w.w / 2, w.w / 2 + u, d, d + 0.16); else f.block(stone, l - u, r + u, w.t, w.t + u, d, d + 0.16)
    for (const e of [-1, 1]) { const q = e < 0 ? l - u : r; f.block(stone, q, q + u, w.b, zs, d, d + 0.16, 'lr') } f.block(stone, l - u - 0.08, r + u + 0.08, w.b - 0.2, w.b, d, d + 0.22)
  }
  const finial = (x: number, y: number, z: number, h: number, p = dark) => { if (detail) lathe(p, x, y, [[0.07, z - 0.2], [0.05, z + h * 0.7], [0.15, z + h * 0.78], [0.15, z + h * 0.88], [0, z + h]], 4) }
  /** A low dormer with a flat tiled lid in a roof that rises by `m` from the height `ez` at the wall plane + `ov`. */
  function shed(f: F, s0: number, s1: number, z0: number, z1: number, ez: number, m: number, ov: number, n: number, lid = 0.3, p = dark, gap = detail ? 0.28 : 0.4) {
    const t0 = (z0 - ez) / m - ov, t1 = (z1 - lid * t0 - ez - m * ov) / (m - lid), zb = z1 + lid * (t1 - t0), w = (s1 - s0) / n
    const ws: W[] = !detail && gap < 1 ? [{ c: (s0 + s1) / 2, w: s1 - s0 - 0.5, b: z0 + 0.2, t: z1 - 0.1 }] : range(n).map((i): W => ({ c: s0 + w * (i + 0.5), w: w - gap, b: z0 + 0.25, t: z1 - 0.14 }))
    if (detail) { f.wall(p, s0, s1, z0 - 0.15, z1, ws.map((x) => ({ ...x, dep: 0.12, v: 0, h: 0 })), -t0); for (const x of ws) if (x.w > 0.5) f.block(dark, x.c - 0.04, x.c + 0.04, x.b, x.t, -t0 - 0.12, -t0 - 0.03, 'lr') } else storey(f, p, s0, s1, z0 - 0.15, z1, ws, -t0)
    for (const [s, e] of [[s0, -1], [s1, 1]]) poly(p, [f.P(s, z0 - 0.15, -t0), f.P(s, z1, -t0), f.P(s, zb, -t1)], [f.u[0] * e, f.u[1] * e, 0])
    const o = 0.22, a = s0 - o, b = s1 + o, F0 = -t0 + o, zf = z1 - lid * o, t2 = t1 + 0.12 / (m - lid), z2 = zb + 0.12 + lid * (t2 - t1)
    poly(tile, [f.P(a, zf + 0.12, F0), f.P(b, zf + 0.12, F0), f.P(b, z2, -t2), f.P(a, z2, -t2)], UP)
    poly(dark, [f.P(a, zf - 0.02, F0), f.P(b, zf - 0.02, F0), f.P(b, zf + 0.12, F0), f.P(a, zf + 0.12, F0)], f.n); poly(dark, [f.P(a, zf - 0.02, F0), f.P(b, zf - 0.02, F0), f.P(b, zb - 0.02, -t1), f.P(a, zb - 0.02, -t1)], DN)
    for (const [s, e] of [[a, -1], [b, 1]]) poly(dark, [f.P(s, zf - 0.02, F0), f.P(s, zf + 0.12, F0), f.P(s, z2, -t2), f.P(s, zb - 0.02, -t1)], [f.u[0] * e, f.u[1] * e, 0])
  }
  /** An eyebrow dormer: its tiled lid rises from the roof at both ends (`hw` from the middle `c`) to a level part `pw` wide. */
  function eyebrow(f: F, c: number, hw: number, pw: number, z0: number, z1: number, ez: number, m: number, ov: number, lid: number) {
    const o = 0.3, t0 = (z0 - ez) / m - ov, tf = t0 - o, t1 = (z1 - lid * tf - ez - m * ov) / (m - lid), zq = z1 + lid * (t1 - tf), u = o / (t1 - tf), g = 0.12
    const mix = (a: V3, b: V3): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], low = (a: V3): V3 => [a[0], a[1], a[2] - g]
    const [O, P, Q] = [0, 1, 2].map((i) => [-1, 1].map((e): V3 => i === 0 ? f.P(c + e * hw, z0 - m * o, -tf) : i === 1 ? f.P(c + e * pw, z1, -tf) : f.P(c + e * pw, zq, -t1))), O1 = O.map((p, i) => mix(p, Q[i])), P1 = P.map((p, i) => mix(p, Q[i]))
    poly(tile, [P[0], P[1], Q[1], Q[0]], UP); poly(dark, [P[0], P[1], low(P[1]), low(P[0])], f.n); poly(dark, [low(P[0]), low(P[1]), low(P1[1]), low(P1[0])], DN)
    poly(dark, [O1[0], O1[1], low(P1[1]), low(P1[0])], f.n)
    for (const i of [0, 1]) { const e = i ? 1 : -1; poly(tile, [O[i], P[i], Q[i]], [f.u[0] * e, f.u[1] * e, 1]); poly(dark, [O[i], P[i], low(P[i])], f.n); poly(dark, [O[i], low(P[i]), low(P1[i]), O1[i]], DN)
      if (detail) for (const [a, b] of [[1.3, 1.62], [1.72, 2.04]]) { const h = (x: number) => z0 + (z1 - g - z0) * Math.min(1, (hw - x) / (hw - pw)) - 0.1, q = ([[a, z0 + 0.1], [b, z0 + 0.1], [b, h(b)], [a, h(a)]] as XY[]).map(([x, z]): XY => [c + e * x, z]); f.prism(win, q, -t0, -t0 + 0.05, false) } }
  }
  /** A pointed little pavilion in a roof: dark timber with lights, a flared tile cap and a spike. */
  function pavilion(x: number, y: number, r: number, z0: number, z1: number, z2: number, spike = 1.2, turn = Math.PI / 8) {
    const n = detail ? 8 : 4, t = detail ? turn : turn ? Math.PI / 4 : 0
    lathe(dark, x, y, [[r, z0], [r, z1]], n, t, true); if (x < -40) lathe(sureTile, x, y, [[0, z0], [r, z0]], n, t, true)
    lathe(x < -40 ? sureTile : tile, x, y, [[r * 1.4, z1 - 0.06], [detail ? 0.06 : 0, z2]], n, t, true); lathe(x < -40 ? sureTile : dark, x, y, [[r * 0.9, z1 - 0.07], [r * 1.4, z1 - 0.06]], n, t, true)
    if (detail) for (const i of range(8)) { const a = turn + (Math.PI * (i + 0.5)) / 4, k = r * Math.cos(Math.PI / 8), u: XY = [-Math.sin(a), Math.cos(a)], h = r * 0.27, q = (s: number): XY => [x + Math.cos(a) * k + u[0] * s, y + Math.sin(a) * k + u[1] * s], g = face(q(-h), q(h)); g.block(win, 0, g.w, z1 - (z1 - z0) * 0.5, z1 - 0.18, 0, 0.07, 'lrtb') }
    if (detail && !turn) for (const i of range(5)) { // light hip tiles, towards the street
      const a = -Math.PI + (Math.PI * i) / 4, R = r * 1.4, w = 0.09, N: V3 = [Math.cos(a), Math.sin(a), 0.9], v: XY = [-Math.sin(a), Math.cos(a)], p = (q: number, s: number, h: number, z: number): V3 => [x + Math.cos(a) * (q + h) + v[0] * s, y + Math.sin(a) * (q + h) + v[1] * s, z + h]
      for (const e of [-1, 1]) poly(stone, [p(R - 0.05, e * w, -0.02, z1 - 0.06), p(R, 0, 0.07, z1 - 0.06), p(0.06, 0, 0.07, z2), p(0.06, e * 0.05, -0.02, z2)], [N[0] + v[0] * e, N[1] + v[1] * e, N[2]])
    }
    finial(x, y, z2, spike)
  }
  const gutter = (pts: XY[], z: number, loop = false, o = 0.45) => {
    mould(stone, pts, detail ? [[0, z - 0.75], [0.14, z - 0.68], [0.14, z - 0.4], [0.32, z - 0.26], [0.32, z - 0.24], [0, z - 0.24]] : [[0, z - 0.7], [0.3, z - 0.06]], loop, false)
    mould(dark, pts, detail ? [[0, z - 0.26], [o, z - 0.24], [o, z + 0.05], [-0.3, z + 0.1]] : [[0, z - 0.3], [o, z + 0.07], [-0.3, z + 0.12]], loop, true)
  }
  const band = (pts: XY[], z: number, o = 0.14, h = 0.3, loop = false, p = stone) => mould(p, pts, [[0, z - h], [o, z - h + 0.05], [o, z - 0.05], [0, z]], loop, true)
  /** A balustrade with stout posts at `ps`. */
  function balustrade(f: F, s0: number, s1: number, d: number, z: number, h: number, ps: number[]) {
    f.block(stone, s0, s1, z + h - 0.2, z + h, d - 0.36, d, 'tbklr'); f.block(stone, s0, s1, z - 0.02, z + 0.16, d - 0.34, d - 0.02, 'tklr')
    for (const p of ps) f.block(stone, p - 0.28, p + 0.28, z, z + h + 0.06, d - 0.4, d + 0.05, 'lrtk')
    const all = [s0, ...ps, s1].sort((a, b) => a - b)
    for (let i = 0; i + 1 < all.length; i++) { const a = all[i], b = all[i + 1], n = Math.floor((b - a) / (detail ? 0.5 : 2)); if (b - a < 0.8) continue
      for (const k of range(n)) { const q = f.P(a + ((b - a) * (k + 0.5)) / n, 0, d - 0.18); lathe(stone, q[0], q[1], detail ? [[0.1, z + 0.14], [0.14, z + 0.36], [0.08, z + h - 0.18]] : [[0.16, z + 0.14], [0.16, z + h - 0.18]], 4) } }
  }
  /** Flat-roofed modern block: `strips` lists the sides with a row of tall lights between concrete fins. */
  function block(pts: XY[], z: number, strips: Record<number, [number, number]>, step = 1.05) {
    pts.forEach((a, i) => {
      const f = face(a, pts[(i + 1) % pts.length]), s = strips[i]; if (!s) { storey(f, conc, 0, f.w, 0, z, []); return }
      const [b, t] = s, c: W = { c: f.w / 2, w: f.w - 1.2, b, t, dep: 0.45 }, n = Math.round(c.w / (detail ? step : step * 3.2))
      storey(f, conc, 0, f.w, 0, z, [c]); for (const k of range(n - 1)) { const x = 0.6 + (c.w * (k + 1)) / n, h = detail ? 0.16 : 0.35; f.block(conc, x - h, x + h, b, t, detail ? -0.45 : 0, detail ? 0.02 : 0.12, 'lr') }
      if (detail) f.block(dark, 0, f.w, 3.55, 3.63, -0.02, 0.07, 'tblr')
    })
    poly(conc, pts.map(([x, y]): V3 => [x, y, z]), UP)
    mould(dark, pts, [[0, z - 0.02], [0.07, z - 0.01], [0.07, z + 0.12], [-0.25, z + 0.13], [-0.25, z]], true, false)
  }
  /** A hipped or gabled roof from the corners of an eaves line to points of a ridge. */
  const slope = (p: Part, ...v: V3[]) => poly(p, v, UP)
  const row = (cs: number[], o: Omit<W, 'c'>): W[] => cs.map((c) => ({ c, ...o }))

  // ================= the tower =================
  const X0 = -40.9, X1 = -31.9, Y0 = -21.9, Y1 = -12.9
  {
    const f = face([X0, Y0], [X1, Y0]), L = face([X0, Y1], [X0, Y0]), R = face([X1, Y0], [X1, Y1]), B = face([X1, Y1], [X0, Y1]), c = 4.45, loop: XY[] = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]
    // portal: a deep arch in a stone field between pilasters, a grid of lights over the doors
    storey(f, wall, 0, 0.95, 0, 6.2, []); storey(f, wall, 8.5, f.w, 0, 6.2, []); storey(f, detail ? sureWall : wall, 0.95, 8.5, 0, 6.2, [{ c, w: 4.2, b: 1.3, t: 5.5, arch: true, dep: 1.0, glass: dark }])
    if (!detail) f.block(stone, c - 2.1, c + 2.1, 0, 1.3, 0, 0.1, 't')
    archivolt(f, c, 3.4, 2.03, 2.85, 0, 0.22); for (const e of [-1, 1]) { f.block(stone, c + e * 2.44 - 0.41, c + e * 2.44 + 0.41, 0, 3.4, 0, 0.16, 'lrt'); f.block(stone, c + e * 3.35 - 0.42, c + e * 3.35 + 0.42, 0, 5.8, 0, 0.35, 'lrt') }
    f.block(stone, 0.4, 8.75, 5.8, 6.08, 0, 0.45); f.block(stone, 0.25, 8.9, 6.08, 6.35, 0, 0.62)
    if (detail) {
      // the porphyry lining of the deep arch, and the steps
      const lin = (r: number): XY[] => [[c + r, 0], ...range(11).map((i): XY => [c + r * Math.cos((Math.PI * i) / 10), 3.4 + r * Math.sin((Math.PI * i) / 10)]), [c - r, 0]], o = lin(2.035), q = lin(1.96)
      for (let i = 0; i + 1 < o.length; i++) { const m = [(o[i][0] + o[i + 1][0]) / 2 - c, Math.max(0, (o[i][1] + o[i + 1][1]) / 2 - 3.4)], D = i && i < o.length - 2 ? 0.2 : 0.14; poly(stone, [f.P(...o[i], D), f.P(...o[i + 1], D), f.P(...q[i + 1], -1), f.P(...q[i], -1)], [-m[0] * f.u[0], -m[0] * f.u[1], -m[1]]) }
      f.block(stone, c - 2.1, c + 2.1, 0, 1.36, -1, 0.04, 't'); f.block(stone, c - 2.1, c + 2.1, 0, 1.24, 0, 0.34, 'tlr') // two worn steps; the pavement hides the lower one
      // four panelled leaves, a transom and a close grid over it, all dark
      f.block(dark, c - 2.1, c + 2.1, 1.3, 3.3, -1, -0.8, 't'); f.block(dark, c - 2.1, c + 2.1, 3.3, 3.55, -1, -0.68, 'tb')
      for (const i of range(4)) { const x = c - 1.56 + i * 1.04; f.block(dark, x - 0.38, x + 0.38, 1.48, 2.2, -0.8, -0.72); f.prism(dark, [[x - 0.38, 2.36], [x + 0.38, 2.36], [x + 0.38, 2.9], [x, 3.2], [x - 0.38, 2.9]], -0.8, -0.72, false) }
      for (const i of range(11)) { const x = -1.75 + i * 0.35, h = i === 3 || i === 7 ? 0.08 : 0.035; f.block(dark, c + x - h, c + x + h, 3.5, 3.4 + Math.sqrt(2.1 ** 2 - x * x), -1, h > 0.05 ? -0.84 : -0.9, 'lr') } for (const z of [3.9, 4.25, 4.6, 4.95]) { const k = Math.sqrt(2.1 ** 2 - (z - 3.4) ** 2); f.block(dark, c - k, c + k, z - 0.035, z + 0.035, -1, -0.88, 'tb') }
      for (const e of [-1, 1]) { const q = f.P(c + e * 3.35, 0, 0.35); archivolt(f, c + e * 3.35, 2.3, 0.14, 0.3, 0.35, 0.45); f.block(stone, c + e * 3.35 - 0.34, c + e * 3.35 + 0.34, 1.2, 1.5, 0.35, 0.5); lathe(wall, q[0], q[1] - 0.02, [[0.01, 5.0], [0.22, 5.15], [0.22, 5.3], [0.01, 5.45]], 6) }
    }
    // name board
    f.block(dark, c - 2.05, c + 2.05, 6.44, 6.98, 0, 0.16)
    if (detail) { const { pen, w } = inscription('KONGRESSHALLE'), k = 3.7 / w; strokes(wall, pen.paths, { width: 0.13, depth: 0.07, place: (u, v, t) => f.P(c - 1.85 + u * k, 6.56 + v * 0.3, 0.16 + t) }) }
    storey(f, wall, 0, f.w, 6.2, 11.9, detail ? [] : []); void 0
    // three round-headed lights in one frame
    f.block(stone, c - 2.3, c + 2.3, 7.15, 11.2, 0, 0.12); for (const x of [-1.5, 0, 1.5]) pane(f, { c: c + x, w: 1.0, b: 7.5, t: 10.8, arch: true }, 0.12)
    f.block(stone, c - 2.5, c + 2.5, 7.0, 7.3, 0, 0.34)
    if (detail) for (const x of [-1.5, 0, 1.5]) { f.block(dark, c + x - 0.05, c + x + 0.05, 7.5, 10.78, 0.2, 0.28, 'lr'); for (const z of [8.5, 9.2, 9.9]) f.block(dark, c + x - 0.5, c + x + 0.5, z - 0.05, z + 0.05, 0.2, 0.29, 'tb') }
    storey(f, wall, 0, f.w, 11.9, 19.3, [{ c: c + 0.1, w: 3.9, b: 12.5, t: 16.25, arch: true, dep: 0.55, sur: 0.48, v: 3, bars: [13.5, 14.2, 15.0] }])
    storey(L, wall, 0, L.w, 0, 19.3, row([2.4, 3.3, 5.7, 6.6], { w: 0.55, b: 17.4, t: 19.1, dep: 0.22, glass: dark })); for (const s of [2.85, 6.15]) L.block(stone, s - 0.85, s + 0.85, 17.15, 17.4, 0, 0.14)
    storey(R, wall, 0, R.w, 0, 19.3, []); storey(B, wall, 0, B.w, 14, 19.3, [])
    for (const [q, e] of [[f, -1], [f, 1], [L, 1], [L, -1], [R, -1], [R, 1], [B, 1], [B, -1]] as [F, number][]) { const b = (q === f && e < 0) || (q === L && e > 0) ? 0.7 : q === L ? 12 : q === B ? 18 : 15.3; quoins(q, e, b, 19.25) }
    // corbelled out by three rolls to the belfry storey
    mould(wall, loop, detail ? [[0, 19.2], [0.17, 19.4], [0.17, 19.75], [0.34, 19.95], [0.34, 20.3], [0.5, 20.5], [0.5, 21]] : [[0, 19.2], [0.5, 20.5], [0.5, 21]], true)
    if (detail) loop.forEach((p, i) => { const a = loop[(i + 3) % 4], b = loop[(i + 1) % 4], t = (q: XY): XY => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + ((q[0] - p[0]) / l) * 0.6, p[1] + ((q[1] - p[1]) / l) * 0.6] }; mould(stone, [t(a), p, t(b)], [[0, 19.2], [0.08, 19.2], [0.42, 19.95], [0.58, 20.5], [0.58, 21]], false, true) })
    const o = 0.5, u: XY[] = [[X0 - o, Y0 - o], [X1 + o, Y0 - o], [X1 + o, Y1 + o], [X0 - o, Y1 + o]]; band(u, 21.3, 0.14, 0.36, true)
    u.forEach((a, i) => { const g = face(a, u[(i + 1) % 4]); storey(g, wall, 0, g.w, 21, 25.65, row([3.2, 6.8], { w: 2.4, b: 21.9, t: 24.6, arch: true, dep: 0.5, v: 4, bars: [22.5, 23.1, 23.7] })); for (const e of [-1, 1]) quoins(g, e, 21.3, 25.4, 0, 0.65); for (const s of [3.2, 6.8]) { g.block(stone, s - 1.45, s + 1.45, 21.65, 21.9, 0, 0.2); if (detail) for (const e of [-1, 1]) g.block(stone, s + e * 1.42 - 0.2, s + e * 1.42 + 0.2, 21.9, 22.45, 0, 0.1) } })
    gutter([[-35.4, Y0 - o], u[1], u[2], u[3], u[0], [-37.25, Y0 - o]], 25.95)
    shells(tile, [[X0 - 0.95, X1 + 0.95, Y0 - 0.95, Y1 + 0.95, 25.98], [-40.15, -32.45, -20.85, -13.95, 27.8]], null)
    // the upper box with a scalloped gable to the street and to the zoo
    const bx: XY[] = [[-40.15, -20.85], [-32.45, -20.85], [-32.45, -13.95], [-40.15, -13.95]]; bx.forEach((a, i) => { const g = face(a, bx[(i + 1) % 4]); storey(g, wall, 0, g.w, 27.4, 30.75, i % 2 ? (i > 1 ? row([1.3, 5.9], { w: 0.34, b: 28.4, t: 29.6, glass: dark, dep: 0.2 }) : row([1.5, 3.45, 5.4], { w: 0.34, b: 28.4, t: 29.6, glass: dark, dep: 0.2 })) : []) })
    for (const i of [1, 3]) { const g = face(bx[i], bx[(i + 1) % 4]); quoins(g, -1, 27.6, 30.3, 0, 0.35); quoins(g, 1, 27.6, 30.3, 0, 0.35); g.block(dark, -0.3, g.w + 0.3, 30.35, 30.68, 0, 0.42, 'lrtbk') }
    shells(tile, [[-40.6, -32.0, -21.0, -13.8, 30.62], [-38.75, -33.85, -20.5, -14.3, 33.3], [-37.9, -34.7, -19.3, -15.5, 35.6]], tile)
    const arc = (a: XY, b: XY, k: number, n: number): XY[] => range(n).map((i) => { const t = i / n, m = Math.sin(Math.PI * t) * k, l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t - ((b[1] - a[1]) / l) * m, a[1] + (b[1] - a[1]) * t + ((b[0] - a[0]) / l) * m] })
    for (const [a, b] of [[bx[0], bx[1]], [bx[2], bx[3]]]) {
      const g = face(a, b), m = g.w / 2, n = detail ? 5 : 2
      const half: XY[] = [[-4.0, 27.3], [-4.0, 28.9], ...arc([-4.15, 28.9], [-3.15, 30.7], 0.42, n), ...arc([-3.15, 30.7], [-1.85, 32.1], 0.4, n), ...arc([-1.85, 32.1], [0, 33.2], 0.5, n)]
      const out: XY[] = [...half.map(([x, z]): XY => [m + x, z]), [m, 33.2], ...[...half].reverse().map(([x, z]): XY => [m - x, z])]
      coped(g, out, 0.34, -0.55, 0.32, [m, 30], true, detail ? row([m - 2.75, m - 1.3, m, m + 1.3, m + 2.75], { w: 0.3, b: 29.1, t: 30.3, glass: dark }).map((w, i) => ({ ...w, b: [29.1, 30.3, 31.1, 30.3, 29.1][i], t: [30.1, 31.3, 32.1, 31.3, 30.1][i] })) : [])
    }
    // the pointed gable standing on the eaves, with its little roof
    { const g = face([X0 - o, Y0 - o], [X1 + o, Y0 - o]), m = g.w / 2
      coped(g, [[m - 1.1, 25.3], [m - 1.15, 26.7], [m - 1.6, 27.8], [m - 1.6, 28.4], [m, 30.3], [m + 1.6, 28.4], [m + 1.6, 27.8], [m + 1.15, 26.7], [m + 1.1, 25.3]], 0.26, -1.7, 0.62, [m, 27.8], false, [{ c: m, w: 0.85, b: 26.9, t: 28.0, arch: true, sur: 0.16 }])
      if (detail) { g.prism(dark, range(6).map((i): XY => [m + 0.24 * Math.cos((Math.PI * i) / 3), 28.85 + 0.24 * Math.sin((Math.PI * i) / 3)]), 0.5, 0.58, false); for (const e of [-1, 1]) poly(dark, [g.P(m, 30.5, 0.68), g.P(m + e * 1.74, 28.43, 0.68), g.P(m + e * 1.74, 28.43, -1.5), g.P(m, 30.5, -1.5)], [e * 0.7, 0, 0.7]) } }
    // octagonal turret on the southern side
    { const x = -40.75, y = -17.4, t = Math.PI / 8, n = 8
      lathe(wall, x, y, [[1.3, 25.7], [1.3, 29]], n, t, true); lathe(stone, x, y, [[1.3, 28.85], [1.5, 29.05], [1.5, 29.2], [0.3, 29.2]], n, t, true)
      if (detail) { lathe(dark, x, y, [[1.32, 29.2], [1.32, 29.85], [1.2, 29.85], [1.2, 29.2]], n, t, true); lathe(dark, x, y, [[0.45, 29.2], [0.45, 30.8]], 6); for (const i of range(8)) { const a = t + (Math.PI * i) / 4; lathe(dark, x + 1.24 * Math.cos(a), y + 1.24 * Math.sin(a), [[0.1, 29.8], [0.1, 30.8]], 4, a) } } else lathe(dark, x, y, [[1.25, 29.2], [1.25, 30.8]], n, t, true)
      lathe(dark, x, y, detail ? [[0.3, 30.62], [1.3, 30.62], [1.62, 30.7], [1.58, 30.95], [1.15, 31.7], [0.85, 32.3], [0.3, 33.0], [0.07, 33.4]] : [[1.25, 30.62], [1.62, 30.7], [1.1, 31.8], [0, 33.4]], n, t, true); finial(x, y, 33.35, 1.1)
      const a = face([x - 1.2, y + 0.45], [x - 1.2, y - 0.45]); pane(a, { c: 0.45, w: 0.42, b: 26.4, t: 27.3, sur: detail ? 0.14 : 0 }, 0); if (detail) for (const k of [-1, 1]) { const q = Math.PI + (k * Math.PI) / 4, r = 1.3 * Math.cos(t), s = 0.17, v: XY = [-Math.sin(q), Math.cos(q)], b = face([x + Math.cos(q) * r - v[0] * s, y + Math.sin(q) * r - v[1] * s], [x + Math.cos(q) * r + v[0] * s, y + Math.sin(q) * r + v[1] * s]); pane(b, { c: s, w: 0.28, b: 27.7, t: 28.6, glass: dark }, 0) } }
    // copper base, open lantern, bell-shaped cap, vane
    { const x = -36.3, y = -17.4, t = Math.PI / 8, n = 8, q = 1.9
      lathe(dark, x, y, [[2.45, 33.4], [2.1, 35.2], [2.0, 37.0], [2.12, 37.05], [2.12, 37.25], [0, 37.25]], n, t, true)
      for (const i of range(n)) { const a = t + (2 * Math.PI * i) / n; lathe(dark, x + (q - 0.05) * Math.cos(a), y + (q - 0.05) * Math.sin(a), [[0.19, 37.2], [0.19, 39.7]], 4, a) }
      if (detail) for (const i of range(n)) { const p = (j: number): XY => [x + q * Math.cos(t + (Math.PI * j) / 4), y + q * Math.sin(t + (Math.PI * j) / 4)], g = face(p(i), p(i + 1)); g.block(dark, 0, g.w, 38.1, 38.22, -0.12, 0, 'tbk'); g.block(dark, 0, g.w, 37.62, 37.72, -0.1, -0.02, 'tbk'); for (const e of [0, 1]) g.prism(dark, [[e ? g.w : 0, 39.75], [e ? g.w : 0, 38.95], [e ? g.w - 0.28 : 0.28, 39.4], [g.w / 2, 39.55], [g.w / 2, 39.75]], -0.1, -0.02, true) }
      lathe(dark, x, y, detail ? [[0, 39.66], [1.9, 39.66], [2.18, 39.72], [2.16, 39.92], [1.85, 40.25], [1.78, 40.9], [1.5, 41.7], [1.02, 42.35], [0.86, 42.5], [0.98, 42.6], [0.8, 43.1], [0.48, 44.1], [0.4, 44.3], [0.47, 44.38], [0.2, 45.2], [0.08, 46.0]] : [[0, 39.66], [2.18, 39.72], [1.82, 40.4], [1.5, 41.7], [0.92, 42.5], [0.5, 44.3], [0.08, 46.0]], n, t, true)
      lathe(dark, x, y, [[0.09, 45.9], [0.27, 46.2], [0.08, 46.5], [0.04, 48.7]], detail ? 6 : 4)
      const g = face([x - 1, y], [x + 1, y]); g.prism(dark, [[0.2, 47.75], [0.55, 47.55], [1.1, 47.5], [1.75, 47.62], [2.05, 47.9], [1.7, 47.86], [1.15, 47.95], [0.75, 47.85]], -0.04, 0.04, true, [1.1, 47.7]) }
  }

  // ================= bay with the side door =================
  {
    const f = face([X1, Y0], [-27.2, Y0]), g = face([-27.2, Y0], [-27.2, -16.6]), c = 2.35
    storey(f, wall, 0, f.w, 0, 6.2, [{ c, w: 1.55, b: 1.1, t: 3.5, dep: 0.3, glass: dark }]); archivolt(f, c, 3.5, 0, 0.95, 0, 0.1); archivolt(f, c, 3.5, 0.78, 1.25, 0, 0.24); for (const e of [-1, 1]) f.block(stone, c + e * 1.01 - 0.24, c + e * 1.01 + 0.24, 0.6, 3.5, 0, 0.2, 'lrt')
    storey(f, wall, 0, f.w, 6.2, 10.9, row([2.25, 3.2], { w: 0.72, b: 7.7, t: 10.1, sur: 0.2, v: 0, h: 1, dep: 0.3 })); band([[X1, Y0], [-27.2, Y0], [-27.2, -19.8]], 6.5); band([[X1, Y0], [-27.2, Y0], [-27.2, -16.6]], 11.1)
    storey(f, wall, 0, f.w, 14.15, 15, []); storey(f, wall, 0, f.w, 10.9, 14.15, [{ c, w: 3.1, b: 11.5, t: 14.0, arch: true, dep: 0.45, sur: 0.34, v: 3, bars: [12.4] }]); storey(g, wall, 0, g.w, 0, 15, [])
    for (const [z0, z1] of [[0.6, 6.15], [6.55, 10.75]]) { quoins(f, 1, z0, z1); quoins(g, -1, z0, z1) }
    lathe(stone, -27.3, -21.8, detail ? [[0.44, 11.1], [0.42, 11.35], [0.31, 11.45], [0.28, 13.5], [0.44, 13.7], [0.5, 14.3]] : [[0.34, 11.1], [0.45, 14.3], [0, 14.35]], detail ? 10 : 6)
    gutter([[X1 - 0.1, Y0], [-27.2, Y0], [-27.2, -16.6]], 15.1)
    slope(tile, [X1, -22.35, 15.15], [-26.75, -22.35, 15.15], [X1, -18.6, 18.85]); slope(tile, [-26.75, -22.35, 15.15], [-26.75, -17.0, 15.15], [X1, -12.5, 18.85], [X1, -18.6, 18.85])
  }

  // ================= loggia, gallery and hall front =================
  {
    const a = -27.2, f = face([a, -19.8], [2.7, -19.8]), B = face([a, -16.9], [2.7, -16.9]), U = face([a, -16.6], [2.7, -16.6]), P = 5, FL = 1.6, zs = 3.95, hw = 2.02, rise = 1.75, cs = range(6).map((k) => P * k + 2.5)
    const n = detail ? 10 : 4, arc = (c: number, i: number, r = 0): XY => [c - (hw + r) * Math.cos((Math.PI * i) / n), zs + (rise + r) * Math.sin((Math.PI * i) / n)]
    // arcade
    cs.forEach((c) => { for (const i of range(n)) {
      const p = arc(c, i), q = arc(c, i + 1), x = arc(c, i, 0.34), y = arc(c, i + 1, 0.34), m = (Math.PI * (i + 0.5)) / n, N: V3 = [Math.cos(m), 0, -Math.sin(m)]
      poly(wall, [f.P(...p, 0), f.P(...q, 0), f.P(q[0], 6.3, 0), f.P(p[0], 6.3, 0)], f.n); poly(stone, [f.P(...p, 0.1), f.P(...q, 0.1), f.P(...q, -0.75), f.P(...p, -0.75)], N)
      if (detail) poly(wall, [f.P(...p, -0.75), f.P(...q, -0.75), f.P(q[0], 6, -0.75), f.P(p[0], 6, -0.75)], [0, 1, 0])
      poly(stone, [f.P(...p, 0.1), f.P(...q, 0.1), f.P(...y, 0.1), f.P(...x, 0.1)], f.n); if (detail) poly(stone, [f.P(...x, 0), f.P(...y, 0), f.P(...y, 0.1), f.P(...x, 0.1)], [-N[0], 0, -N[2]])
    } })
    for (const k of range(7)) {
      const s = P * k, s0 = k ? s - 0.48 : 0, s1 = k < 6 ? s + 0.48 : f.w - 0.12; f.block(wall, s0, Math.min(f.w, s + 0.48), zs, 6.3, -0.75, 0, 'lrb')
      const q = f.P(Math.min(s, 29.6), 0, -0.38), r = 0.46
      if (k < 6 || true) { f.block(stone, s0 - (k ? 0.1 : 0), s1, 3.62, zs, -0.85, 0.12, 'lrbtk'); if (detail) { lathe(sure, q[0], q[1], [[0.66, FL], [0.66, 1.8], [r + 0.08, 1.9], [r, 2.1], [r * 0.94, 2.98], [0.58, 3.12], [0.58, 3.3], [0.7, 3.5], [0.7, 3.64], [0, 3.65]], 10) } else lathe(stone, q[0], q[1], [[0.52, FL], [0.52, 3.64]], 6) }
    }
    // inside: floor, vault, back wall with its glazed doors, ends
    poly(conc, [[a, -22.2, FL], [2.7, -22.2, FL], [2.7, -16.9, FL], [a, -16.9, FL]], UP); poly(wall, [[a, -19.8, 5.95], [2.7, -19.8, 5.95], [2.7, -16.9, 5.95], [a, -16.9, 5.95]], DN)
    storey(B, wall, 0, B.w, FL, 6, cs.map((c): W => ({ c, w: 3.0, b: FL, t: 5.3, arch: true, dep: 0.35, v: 3, bars: [3.8], glass: dark }))); if (detail) for (const c of cs) for (const k of [-1.13, -0.37, 0.37, 1.13]) for (const [a, b] of [[1.72, 2.4], [2.52, 3.64]]) B.block(dark, c + k - 0.26, c + k + 0.26, a, b, -0.35, -0.29)
    for (const [x, e] of [[a, 1], [2.7, -1]]) poly(wall, [[x, -19.8, FL], [x, -16.9, FL], [x, -16.9, 6.3], [x, -19.8, 6.3]], [e, 0, 0])
    // gallery: three round-headed lights over each arch
    band([[a, -19.8], [2.7, -19.8]], 6.58, 0.16, 0.32)
    const tri = cs.flatMap((c) => [-1.42, 0, 1.42].map((x) => c + x))
    storey(f, wall, 0, f.w, 6.3, 9.0, [])
    cs.forEach((c) => { f.block(stone, c - 2.1, c + 2.1, 6.55, 7.9, 0, 0.1, 'lrt') }); for (const c of tri) { if (detail) archivolt(f, c, 7.9, 0, 0.7, 0, 0.1); else poly(stone, [f.P(c - 0.7, 7.85, 0.1), f.P(c + 0.7, 7.85, 0.1), f.P(c + 0.35, 8.58, 0.08), f.P(c - 0.35, 8.58, 0.08)], f.n); pane(f, { c, w: 0.84, b: 6.72, t: 8.32, arch: true }, 0.1); if (detail) { f.block(dark, c - 0.04, c + 0.04, 6.72, 8.3, 0.18, 0.25, 'lr'); f.block(dark, c - 0.42, c + 0.42, 7.5, 7.6, 0.18, 0.26, 'tb'); archivolt(f, c, 7.9, 0.42, 0.66, 0.1, 0.24) } }
    gutter([[a, -19.8], [2.7, -19.8]], 9.15, false, 0.4); slope(tile, [a, -20.2, 9.2], [2.7, -20.2, 9.2], [2.7, -16.6, 11.1], [a, -16.6, 11.1])
    // hall windows between pilasters
    storey(U, wall, 0, U.w, 10.8, 15, cs.map((c): W => ({ c, w: 3.2, b: 11.5, t: 13.85, arch: true, dep: 0.6, v: 5, bars: [12.55] })))
    for (const c of cs) U.block(stone, c - 1.9, c + 1.9, 11.2, 11.5, 0, 0.14, 'lrt')
    for (const k of range(7)) { const s = Math.min(U.w - 0.36, Math.max(0.36, P * k)); U.block(stone, s - 0.34, s + 0.34, 10.9, 14.45, 0, 0.24, 'lrt'); if (detail) { U.block(stone, s - 0.42, s + 0.42, 10.9, 11.35, 0, 0.34, 'lrt'); U.block(stone, s - 0.46, s + 0.46, 14.0, 14.4, 0, 0.36) } }
    gutter([[a, -16.6], [2.7, -16.6]], 15.1)
    // forecourt on a rubble base, its steps and balustrades
    const T = face([a, -22.2], [2.7, -22.2]), s0 = 13, s1 = 19.8
    const LD = 1.45, RUN = 1.95, FOOT = 0.78
    T.block(conc, 0, s0, 0, FL, -2.5, 0, 'lrt'); T.block(conc, s1, T.w, 0, FL, -2.5, 0, 'lrt'); T.block(conc, s0, s1, 0, FL, -2.5, LD, 'lrt'); T.block(stone, 0, s0, 1.25, FL + 0.02, 0, 0.1, 'lrtb'); T.block(stone, s1, T.w, 1.25, FL + 0.02, 0, 0.1, 'lrtb')
    balustrade(T, 0.1, s0, 0.08, FL, 0.95, [0.4, 4.6, 8.8, s0 - 0.3]); balustrade(T, s1, T.w - 0.1, 0.08, FL, 0.95, [s1 + 0.3, 25, T.w - 0.4])
    const ns = detail ? 6 : 2, tr = RUN / ns; for (const k of range(ns)) T.block(conc, s0, s1, 0, FOOT + ((FL - FOOT) * (ns - k)) / (ns + 1), LD, LD + tr * (k + 1), 'lrt')
    for (const [s, e] of [[s0, -1], [s1, 1]]) { // walls along the landing, raking down to the piers at the foot
      const P0 = (o: number, z: number, d: number) => T.P(s + o, z, d), w = 0.18, E1 = LD + RUN - 0.1, zl = 1.6, zt = FL + 0.95
      for (const o of [-w, w]) poly(stone, [P0(o, 0, 0), P0(o, 0, E1), P0(o, zl, E1), P0(o, zt, LD), P0(o, zt, 0)], [o, 0, 0]); poly(stone, [P0(-w, zt, LD), P0(w, zt, LD), P0(w, zl, E1), P0(-w, zl, E1)], UP); poly(stone, [P0(-w, zt, 0), P0(w, zt, 0), P0(w, zt, LD), P0(-w, zt, LD)], UP)
      const q = T.P(s + e * 0.1, 0, E1 + 0.3); lathe(stone, q[0], q[1], detail ? [[0.55, 0], [0.55, 1.75], [0.72, 1.78], [0.72, 1.95], [0.3, 2.25], [0.34, 2.35], [0, 2.5]] : [[0.55, 0], [0.6, 1.95], [0, 2.4]], 4, Math.PI / 4, true)
    }
  }

  // ================= northern block =================
  {
    const f = face([2.7, Y0], [19.3, Y0]), w = face([2.7, -16.6], [2.7, Y0]), e = face([19.3, Y0], [19.3, 9.4]), b = face([19.3, 9.4], [16.1, 9.4]), xs = [2.75, 6.5, 8.9, 11.3, 14.8], o = { w: 0.95, sur: 0.24, dep: 0.3, v: 1, h: 1 }
    storey(f, conc, 0, f.w, 0, 1.25, [], 0.06); storey(f, wall, 0, f.w, 1.2, 4.6, row(xs.slice(0, 4), { ...o, b: 1.7, t: 3.2 })); storey(f, wall, 0, f.w, 4.6, 7.35, row(xs.slice(0, 4), { ...o, b: 5.2, t: 6.95 })); storey(f, wall, 0, f.w, 7.35, 10.7, row(xs, { ...o, b: 7.9, t: 9.7 })); storey(f, wall, 0, f.w, 10.7, 15, row(xs, { ...o, b: 11.5, t: 13.3 }))
    poly(conc, [f.P(0, 1.25, 0.06), f.P(f.w, 1.25, 0.06), f.P(f.w, 1.25, 0), f.P(0, 1.25, 0)], UP)
    storey(w, wall, 0, w.w, 0, 15, []); for (const [q, k] of [[f, -1], [f, 1], [w, 1], [e, -1]] as [F, number][]) q.block(stone, k < 0 ? -0.1 : q.w - 0.62, k < 0 ? 0.62 : q.w + 0.1, 1.2, 14.4, 0, 0.1)
    const es = range(6).map((i) => 6.5 + i * 4.3); for (const [z0, z1, t0, t1] of [[0, 7.4, 2.2, 4.4], [7.4, 10.7, 7.9, 9.7], [10.7, 15, 11.5, 13.3]]) storey(e, wall, 0, e.w, z0, z1, z0 ? row(es.filter((s) => s > 12), { ...o, b: t0, t: t1 }) : [])
    storey(b, wall, 0, b.w, 0, 15, [])
    gutter([[2.7, -16.6], [2.7, Y0], [19.3, Y0], [19.3, 9.4], [16.1, 9.4]], 15.1)
    // small porch at the corner with a swept copper roof
    for (const s of [12.9, 16.3]) { f.block(stone, s - 0.45, s + 0.45, 0, 4.9, 0, 1.7, 'lrt') } f.block(stone, 12.45, 16.75, 4.0, 4.9, 0, 1.7); f.block(dark, 13.35, 15.85, 0, 3.4, 0, 0.14, 't'); f.block(win, 13.5, 15.7, 2.3, 3.2, 0.1, 0.22)
    { const r = (k: number, z: number): [number, number, number, number, number] => [2.7 + 14.6 - 2.5 * k, 2.7 + 14.6 + 2.5 * k, Y0 - 2.05 * k, Y0 + 0.2, z]; shells(dark, detail ? [r(1, 4.88), r(1, 5.02), r(0.55, 5.45), r(0.2, 6.1), r(0.05, 6.5)] : [r(1, 4.88), r(1, 5.02), r(0.5, 5.5), r(0.05, 6.5)], dark); poly(dark, [[14.8, Y0 - 2.05, 4.88], [19.8, Y0 - 2.05, 4.88], [19.8, Y0, 4.88], [14.8, Y0, 4.88]], DN) }
    // stair pavilion and round stair towards the modern part
    lathe(wall, 22.2, -13.85, [[3.2, 0], [3.2, 14.8]], 8, Math.PI / 8, true); lathe(dark, 22.2, -13.85, [[3.2, 14.6], [3.6, 14.75], [3.6, 14.95], [3.2, 15]], 8, Math.PI / 8, true); lathe(tile, 22.2, -13.85, [[3.6, 14.95], [1.7, 18.0], [0, 20.5]], 8, Math.PI / 8, true); finial(22.2, -13.85, 20.4, 1.2)
    if (detail) for (const i of range(4)) { const a = -Math.PI / 2 + (Math.PI * i) / 4, r = 3.2 * Math.cos(Math.PI / 8), v: XY = [-Math.sin(a), Math.cos(a)], g = face([22.2 + Math.cos(a) * r - v[0], -13.85 + Math.sin(a) * r - v[1]], [22.2 + Math.cos(a) * r + v[0], -13.85 + Math.sin(a) * r + v[1]]); for (const z of [8.2, 11.6]) pane(g, { c: 1, w: 0.8, b: z, t: z + 1.7, sur: 0.2 }, 0) }
    lathe(wall, 20.7, -17.3, [[1.6, 0], [1.6, 14.3]], detail ? 14 : 8); lathe(dark, 20.7, -17.3, [[1.6, 14.2], [1.8, 14.3], [1.8, 14.45], [0, 16.2]], detail ? 14 : 8)
  }

  // ================= main roof =================
  const EX = (z: number) => 19.7 - (z - 15.15) / 1.18 // the eastern hip, one plane with the northern block
  {
    const fr: XY[] = [[-17.0, 15.15], [-13.2, 18.2], [-9.4, 21.9], [-3.9, 28.3]], bk: XY[] = [[9.8, 15.15], [3.5, 20.4], [-3.9, 28.3]], xw = (z: number) => (z < 22.3 ? -36.5 : -36.5 + ((z - 22.3) * 3.5) / 6)
    for (const pr of [[...fr.slice(0, 3), [-9.05, 22.3] as XY, fr[3]], [bk[0], bk[1], [1.72, 22.3] as XY, bk[2]]]) for (let i = 0; i + 1 < pr.length; i++) { const [p, q] = [pr[i], pr[i + 1]]; slope(tile, [p[1] < 16 && p[0] < 0 ? X1 : xw(p[1]), p[0], p[1]], [EX(p[1]), p[0], p[1]], [EX(q[1]), q[0], q[1]], [q[1] < 16 && p[0] < 0 ? X1 : xw(q[1]), q[0], q[1]]) }
    slope(tile, [-33, -3.9, 28.3], [-36.5, -9.05, 22.3], [-36.5, 1.72, 22.3])
    slope(tile, [19.7, -22.35, 15.15], [19.7, 9.8, 15.15], [EX(20.4), 3.5, 20.4], [EX(28.3), -3.9, 28.3], [EX(25), -6.74, 25], [EX(25), -14, 25]) // east
    slope(tile, [2.3, -22.35, 15.15], [19.7, -22.35, 15.15], [EX(25), -14, 25]); slope(tile, [2.3, -22.35, 15.15], [EX(25), -14, 25], [EX(25), -6.5, 25], [2.3, -6.5, 15.15])
    poly(tile, [[-36.5, -12.9, 22.34], [-36.5, -9.05, 22.3], [-36.5, -12.9, 18.4]], [1, 0, 0])
    // ridge tiles
    if (detail) { const rt = (a: V3, b: V3) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(-(b[1] - a[1]) / l) * 0.2, ((b[0] - a[0]) / l) * 0.2]; for (const k of [-1, 1]) poly(tile, [[a[0] + k * n[0], a[1] + k * n[1], a[2] - 0.08], [b[0] + k * n[0], b[1] + k * n[1], b[2] - 0.08], [b[0], b[1], b[2] + 0.16], [a[0], a[1], a[2] + 0.16]], [k * n[0], k * n[1], 0.2]) }; rt([-33, -3.9, 28.3], [8.5, -3.9, 28.3]); rt([EX(25), -14, 25], [19.7, -22.35, 15.15]); rt([2.3, -22.35, 15.15], [EX(25), -14, 25]); rt([EX(25), -14, 25], [EX(25), -6.7, 25]) }
    // dormers of the street side: three wide ones with a pointed middle, four small ones above
    const S = face([X1, -16.6], [2.7, -16.6])
    for (const x of [-23, -13, -3]) { eyebrow(S, x - X1, 3.1, 1.75, 16.85, 17.9, 15.15, 0.8, 0.4, 0.2); pavilion(x, -14.25, 1.15, 16.2, 17.95, 20.3, 1.2, 0) }
    for (const x of [-27.5, -17.5, -7.5, 2.5]) pavilion(x, -7.9, 0.72, 22.8, 24.35, 26.3, 1.1, 0)
    shed(face([2.7, Y0], [19.3, Y0]), 9.5, 13.1, 16.9, 18.0, 15.15, 1.18, 0.45, 3, 0.3)
    // dormers of the back, flat lids seen in the aerial photo
    const Bk = face([9, 9.4], [-31, 9.4]); for (const x of [-23.2, -12.7, -2.2]) shed(Bk, 9 - x - 2.3, 9 - x + 2.3, 17.1, 18.5, 15.15, 0.833, 0.4, 4, 0.25)
    for (const x of [-27.5, -17.5, -7.5]) pavilion(x, 0.2, 0.72, 23.0, 24.4, 26.2, 1.1)
    // copper ridge turret with louvres, tiled ventilator at the western end
    { const x = -2.75, y = -3.9, t = Math.PI / 8; lathe(dark, x, y, detail ? [[1.55, 26.6], [1.45, 29.9], [1.72, 30.0], [1.72, 30.15], [1.4, 30.35], [1.35, 31.3], [1.65, 31.45], [1.55, 31.7], [1.15, 32.6], [0.75, 33.3], [0.95, 33.45], [0.55, 34.1], [0.1, 35.2]] : [[1.55, 26.6], [1.42, 31.3], [1.68, 31.45], [0.8, 33.4], [0, 35.3]], 8, t, true); finial(x, y, 35.0, 1.3)
      pavilion(-32.9, -3.9, 1.25, 26.6, 28.9, 30.2, 0.7)
      if (detail) for (const i of range(4)) { const a = (Math.PI * i) / 2, v: XY = [-Math.sin(a), Math.cos(a)], r = 1.43, g = face([x + Math.cos(a) * r - v[0] * 0.3, y + Math.sin(a) * r - v[1] * 0.3], [x + Math.cos(a) * r + v[0] * 0.3, y + Math.sin(a) * r + v[1] * 0.3]); for (const k of range(4)) g.block(dark, 0, g.w, 28.7 + k * 0.26, 28.85 + k * 0.26, -0.15, 0.1) } }
    // rear wing of the north with its gable to the zoo
    for (const k of [-1, 1]) slope(tile, [11.55, 12.1, 22.25], [11.55, -1, 22.25], [11.55 + k * 4.95, -1, 15.5], [11.55 + k * 4.95, 12.1, 15.5])
    for (const [x, k] of [[7, -1], [16.1, 1]]) { const g = k < 0 ? face([x, 12.3], [x, 9.4]) : face([x, 9.4], [x, 12.3]); storey(g, wall, 0, g.w, 0, 16.03, []); const q = 11.55 + k * 4.95, i = 11.55 + k * 4.5; poly(dark, [[q, 9.3, 15.5], [q, 12.1, 15.5], [i, 12.1, 16.02], [i, 9.3, 16.02]], DN) }
    { const g = face([16.1, 12.3], [7, 12.3]), m = g.w / 2; storey(g, wall, 0, g.w, 0, 15.2, [...row([m - 2.6, m, m + 2.6], { w: 1.4, b: 11.2, t: 13.6, arch: true, sur: 0.25, v: 1, h: 1 })]); coped(g, [[-0.35, 15.2], [-0.35, 16.0], [m, 22.85], [g.w + 0.35, 16.0], [g.w + 0.35, 15.2]], 0.36, -0.4, 0.1, [m, 17], true, row([m - 0.8, m + 0.8], { w: 0.85, b: 16.6, t: 18.4, arch: true, sur: 0.18 })) }
  }

  // ================= southern wing with its steep roof =================
  const WX = -47.5, EZ = 7.75, M = 1.28, RZ = (x: number) => EZ + M * (x + 47.9)
  {
    const s = face([WX, 12.2], [WX, -18.92]), f = face([-46.62, -19.8], [X0, -19.8]), at = (y: number) => 12.2 - y, mid = -3.85
    const ys = [-8.9, -12.3, -15.8].flatMap((y) => [y, 2 * mid - y]).map(at), gr = (c: number): W => ({ c, w: 1.7, b: 2.1, t: 3.9, arch: true, dep: 0.35, sur: 0.34, v: 3, bars: [2.95] }), pr = (c: number): W[] => !detail ? [{ c, w: 1.85, b: 5.1, t: 6.9, sur: 0.17 }] : [-0.56, 0.56].map((x) => ({ c: c + x, w: 0.78, b: 5.1, t: 6.9, dep: 0.3, sur: 0.17, h: 1 }))
    const lo = ys.filter((c) => c < at(0.2)), hi = ys.filter((c) => c > at(-7.9)), g0 = at(-0.1), g1 = at(-7.6)
    for (const [p, q, cs] of [[0, g0, lo], [g1, s.w, hi]] as [number, number, number[]][]) { storey(s, conc, p, q, 0, 1.25, [], 0.08); storey(s, wall, p, q, 1.2, 4.6, cs.map(gr)); storey(s, wall, p, q, 4.6, EZ, cs.flatMap(pr)); poly(conc, [s.P(p, 1.25, 0.08), s.P(q, 1.25, 0.08), s.P(q, 1.25, 0), s.P(p, 1.25, 0)], UP); s.block(stone, p, q, 1.25, 1.5, 0, 0.1, 'lrtb') }
    storey(f, conc, -0.96, f.w, 0, 1.25, [], 0.08); poly(conc, [f.P(-0.96, 1.25, 0.08), f.P(f.w, 1.25, 0.08), f.P(f.w, 1.25, 0), f.P(-0.88, 1.25, 0)], UP); f.block(stone, -0.88, f.w, 1.25, 1.5, 0, 0.1, 'lrtb'); storey(f, wall, 0, f.w, 1.2, 4.6, [gr(3.0)]); storey(f, wall, 0, f.w, 4.6, EZ, pr(3.0))
    // the corner: square below, cut off towards the octagonal turret
    storey(f, wall, -0.88, 0, 1.2, 5.2, []); const s2 = face([WX, -18.92], [WX, -19.8]); storey(s2, wall, 0, s2.w, 1.2, 5.2, []); storey(s2, conc, 0, s2.w + 0.08, 0, 1.25, [], 0.08); poly(conc, [s2.P(0, 1.25, 0.08), s2.P(0.96, 1.25, 0.08), s2.P(0.9, 1.25, 0), s2.P(0, 1.25, 0)], UP)
    const K: V3 = [WX, -19.8, 5.2], K1: V3 = [-46.62, -19.8, 6.5], K2: V3 = [WX, -18.92, 6.5]; poly(stone, [K, K1, K2], [-1, -1, 0.9]); poly(wall, [[-46.62, -19.8, 5.2], K, K1], [0, -1, 0]); poly(wall, [[WX, -18.92, 5.2], K, K2], [-1, 0, 0])
    quoins(f, -1, 1.6, 1.61); const cq = face([WX, -19.8], [X0, -19.8]), sq = face([WX, 12.2], [WX, -19.8]); quoins(cq, -1, 1.5, 4.9); quoins(sq, 1, 1.5, 4.9)
    { const x = -46, y = -18.3, t = Math.PI / 8, r = 1.5 / Math.cos(t); lathe(wall, x, y, [[r, 6.4], [r, 9.7]], 8, t, true); lathe(dark, x, y, [[r, 9.5], [2.05, 9.62], [2.05, 9.8], [r, 9.85]], 8, t, true); lathe(tile, x, y, detail ? [[2.1, 9.78], [1.75, 11.0], [1.3, 12.55], [1.42, 12.6], [0.75, 13.9], [0.08, 15.0]] : [[2.1, 9.78], [1.35, 12.5], [0, 15.0]], 8, t, true); finial(x, y, 14.9, 1.4)
      const a = face([-46.5, -19.8], [-45.5, -19.8]), b = face([WX, -17.8], [WX, -18.8]); for (const g of [a, b]) pane(g, { c: 0.5, w: 0.5, b: 8.0, t: 9.05, arch: true, sur: 0.16 }, 0); band([[WX, -17.7], [WX, -18.92], [-46.62, -19.8], [-45.4, -19.8]], 7.0, 0.1, 0.22) }
    gutter([[-46.9, 12.2], [WX, 12.2], [WX, -0.2]], EZ); gutter([[WX, -7.5], [WX, -16.8]], EZ); gutter([[-44.5, -19.8], [X0 + 0.1, -19.8]], EZ)
    // the steep roof
    const r0 = EZ + 0.06; slope(tile, [-47.9, 12.1, r0], [-36.5, 12.1, 22.34], [-36.5, -12.9, 22.34], [-47.9, -12.9, r0]); slope(tile, [-47.9, -12.9, r0], [-40.65, -12.9, r0 + 9.24], [-47.9, -20.2, r0])
    poly(dark, [[-47.9, -20.2, r0 - 0.03], [-44.4, -20.2, r0 - 0.03], [-44.4, -16.7, r0 - 0.03], [-47.9, -16.7, r0 - 0.03]], DN) // eaves under the corner turret
    slope(tile, [-47.9, -20.2, r0], [-40.65, -20.2, r0], [-40.65, -12.9, r0 + 9.24]); slope(tile, [-36.5, 12.1, 22.34], [-36.5, -2, 22.34], [-31.5, -2, 16.0], [-31.5, 12.1, 16.0])
    const E = face([X1 + 0.1, 9.4], [X1 + 0.1, 12.2]); storey(E, wall, 0, E.w, 0, 16.5, [])
    // dormers: a long band of lights under the top, a row of four, a low strip with a pavilion, on both sides of the gable
    shed(s, at(2.1), at(-12.7), RZ(-41.2), RZ(-41.2) + 2.1, EZ, M, 0.4, 5, 0.4, wall, 1.75)
    for (const k of [-1, 1]) { const y = (v: number) => at(mid + k * (v - mid)), pair = (a: number, b: number): XY => [Math.min(y(a), y(b)), Math.max(y(a), y(b))]; shed(s, ...pair(-12.5, -8.7), 12.0, 13.1, EZ, M, 0.4, 4, 0.35); shed(s, ...pair(-16.4, -9.0), 8.75, 9.5, EZ, M, 0.4, 7, 0.35); pavilion(detail ? -46.5 : -46.85, mid + k * (-12.4 - mid), 0.95, detail ? 8.6 : 9.6, 10.2, 12.2, 1.2) }
    shed(f, 2.2, f.w - 0.35, 8.75, 9.5, EZ, M, 0.4, 3, 0.35)
    // gable over the gate to the zoo, with scrolls
    { const g = face([WX, -0.1], [WX, -7.6]), m = g.w / 2, n = detail ? 4 : 2, arc = (a: XY, b: XY, k: number): XY[] => range(n).map((i) => { const t = i / n, o = Math.sin(Math.PI * t) * k, l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t - ((b[1] - a[1]) / l) * o, a[1] + (b[1] - a[1]) * t + ((b[0] - a[0]) / l) * o] })
      storey(g, conc, 0, g.w, 0, 1.25, [], 0.22); poly(conc, [g.P(0, 1.25, 0.22), g.P(g.w, 1.25, 0.22), g.P(g.w, 1.25, 0), g.P(0, 1.25, 0)], UP)
      storey(g, wall, 0, g.w, 1.2, 4.5, row([m - 2.5, m + 2.5], { w: 1.1, b: 1.5, t: 3.5, arch: true, dep: 0.4, glass: dark, sur: 0.25 }), 0.06); storey(g, wall, 0, g.w, 4.5, 8.9, [{ c: m, w: 1.9, b: 5.0, t: 8.3, arch: true, sur: 0.34, v: 3, bars: [5.9, 6.8, 7.5] }, ...row([m - 2.2, m + 2.2], { w: 1.1, b: 5.0, t: 7.7, arch: true, sur: 0.3, v: 1, bars: [5.9, 6.8] })], 0.06)
      for (const [q, e] of [[0, -1], [g.w, 1]]) poly(wall, [g.P(q, 0, 0.06), g.P(q, 8.9, 0.06), g.P(q, 8.9, -0.9), g.P(q, 0, -0.9)], [0, -e, 0]); quoins(g, -1, 4.2, 8.5, 0.06, 0.3); quoins(g, 1, 4.2, 8.5, 0.06, 0.3)
      const h: XY[] = [[-3.8, 8.9], ...arc([-3.9, 9.1], [-2.95, 11.0], 0.35), ...arc([-3.0, 11.0], [-1.75, 13.1], 0.3), ...arc([-1.55, 13.3], [0, 15.1], 0.55)], out: XY[] = [...h.map(([x, z]): XY => [m + x, z]), [m, 15.1], ...[...h].reverse().map(([x, z]): XY => [m - x, z])]
      coped(g, out, 0.34, -0.45, 0.16, [m, 10.5], true, row([m - 0.72, m + 0.72], { w: 0.85, b: 10.0, t: 11.7, arch: true, sur: 0.2 }))
      const c = mid, zr = 14.3, xr = -47.9 + (zr - EZ) / M; for (const k of [-1, 1]) slope(tile, [WX + 0.3, c, zr], [xr + 0.1, c, zr], [WX + 0.3, c + k * 3.75, 8.4]) }
    // rear gable of the wing
    { const g = face([X1 + 0.1, 12.2], [WX, 12.2]), X = (x: number) => X1 + 0.1 - x; storey(g, wall, 0, g.w, 0, 8, []); coped(g, [[-0.15, 8], [-0.15, 16.6], [X(-36.5), 23.0], [X(-47.85), 8.4], [X(-47.85), 8]], 0.36, -0.5, 0.1, [5.2, 12], true, [...row([2.6, 5.0], { w: 1.2, b: 11.4, t: 13.6, arch: true, sur: 0.24 }), ...row([4.0, 5.2], { w: 0.7, b: 17, t: 18.5, arch: true, sur: 0.18 })]) }
  }

  // ================= zoo side =================
  {
    const H = face([7, 9.4], [-31.8, 9.4]), cs = range(7).map((i) => 2.9 + i * 5.05)
    storey(H, wall, 0, H.w, 0, 15, row(cs, { w: 3.0, b: 11.3, t: 13.8, arch: true, dep: 0.5, v: 3, bars: [12.4] })); for (const i of range(8)) { const s = Math.min(H.w - 0.4, 0.4 + i * 5.05); H.block(stone, s - 0.32, s + 0.32, 10, 14.4, 0, 0.2, 'lrt') } gutter([[7, 9.4], [-31.95, 9.4]], 15.1)
    box(wall, -30, 7, 9.3, 12.4, 0, 9.9, conc); band([[7, 12.4], [-30, 12.4]], 10.0, 0.14, 0.3)
    { const g = face([2.85, 21.9], [-27.6, 21.9]), n = 8, p = g.w / n; storey(g, wall, 0, g.w, 0, 7.2, range(n).map((i): W => ({ c: p * (i + 0.5), w: 2.7, b: 2.6, t: 6.1, arch: true, dep: 0.4, sur: 0.3, v: 2, bars: [3.5, 4.75] }))); for (const q of [face([2.85, 12.4], [2.85, 21.9]), face([-27.6, 21.9], [-27.6, 12.4])]) storey(q, wall, 0, q.w, 0, 7.2, []); mould(stone, [[2.85, 18.3], [2.85, 21.9], [-27.6, 21.9], [-27.6, 18.3]], [[0, 7.0], [0.2, 7.05], [0.2, 7.4], [-0.3, 7.4], [-0.3, 7.28]], false, true); poly(conc, [[-27.6, 12.4, 7.3], [2.85, 12.4, 7.3], [2.85, 21.9, 7.3], [-27.6, 21.9, 7.3]], UP) }
    box(conc, -23.5, 1.3, 12.9, 17.8, 7.3, 8.75, conc); if (detail) for (const x of [-21, -17.5, -14, -9, -5.5, -2]) box(conc, x - 1.3, x + 1.3, 13.6, 17.2, 8.7, 9.15, dark)
    for (const [x0, x1] of [[-32.5, -27.6], [2.85, 8.0]]) { const q: XY[] = [[x0, 12.1], [x1, 12.1], [x1, 18.3], [x0, 18.3]]; q.forEach((a, i) => { const g = face(a, q[(i + 1) % 4]); storey(g, wall, 0, g.w, 0, 8.7, i === 2 ? [...row([g.w / 2 - 0.9, g.w / 2 + 0.9], { w: 1.1, b: 5.6, t: 7.6, sur: 0.2, v: 1, h: 1 })] : []); if (i === 2) pane(g, { c: g.w / 2, w: 1.7, b: 2.3, t: 4.3, arch: true, sur: 0.3 }, 0) }); gutter(q, 8.85, true, 0.35); shells(tile, [[x0 - 0.35, x1 + 0.35, 11.8, 18.65, 8.9], [(x0 + x1) / 2 - 0.05, (x0 + x1) / 2 + 0.05, 15.1, 15.3, 13.1]], tile); finial((x0 + x1) / 2, 15.2, 13, 1.1) }
    // round turret at the corner, two low gabled links
    lathe(wall, -43.8, 17.5, [[3.2, 0], [3.2, 6.6]], detail ? 20 : 10); lathe(dark, -43.8, 17.5, [[3.2, 6.45], [3.5, 6.5], [3.5, 6.72]], detail ? 20 : 10); lathe(tile, -43.8, 17.5, [[3.5, 6.7], [0, 10.9]], detail ? 20 : 10); finial(-43.8, 17.5, 10.8, 1.1)
    if (detail) for (const i of range(5)) { const a = Math.PI * (0.15 + i * 0.22), v: XY = [-Math.sin(a), Math.cos(a)], g = face([-43.8 + Math.cos(a) * 3.15 - v[0] * 0.45, 17.5 + Math.sin(a) * 3.15 - v[1] * 0.45], [-43.8 + Math.cos(a) * 3.15 + v[0] * 0.45, 17.5 + Math.sin(a) * 3.15 + v[1] * 0.45]); g.block(win, 0, g.w, 3.2, 5.3, -0.12, 0.14, 'lr'); g.block(stone, -0.18, g.w + 0.18, 2.95, 3.2, -0.05, 0.25); g.block(stone, -0.18, g.w + 0.18, 5.3, 5.55, -0.05, 0.22) }
    { const v = face([-40.6, 12.1], [-40.6, 17.5]); storey(v, wall, 0, v.w, 4, 6.6, []); const w = face([WX + 0.5, 17.5], [WX + 0.5, 12.1]); storey(w, wall, 0, w.w, 0, 6.6, []); for (const k of [-1, 1]) slope(tile, [-43.8, 12.2, 10.3], [-43.8, 17.5, 10.3], [-43.8 + k * 3.5, 17.5, 6.6], [-43.8 + k * 3.5, 12.2, 6.6]); poly(dark, [[-47.3, 12.2, 6.6], [-46.9, 12.2, 6.56], [-46.9, 17.5, 6.56], [-47.3, 17.5, 6.6]], DN)
      const g = face([-32.5, 17.5], [-40.6, 17.5]), m = g.w / 2; storey(g, wall, 0, g.w, 0, 5.9, row([1.6, m, g.w - 1.6], { w: 1.3, b: 2.6, t: 4.9, arch: true, sur: 0.24, v: 1, h: 1 })); coped(g, [[0, 5.9], [0, 6.2], [m, 8.9], [g.w, 6.2], [g.w, 5.9]], 0.28, -0.35, 0.08, [m, 6.5], true); for (const k of [-1, 1]) slope(tile, [-36.55, 12.2, 8.45], [-36.55, 17.3, 8.45], [-36.55 + k * 4.05, 17.3, 5.85], [-36.55 + k * 4.05, 12.2, 5.85]) }
  }

  // ================= northern tract =================
  {
    // glazed link and the flat part behind it
    const L: XY[] = [[19.25, -16.5], [29.85, -16.5], [28.2, -6.3], [25.8, 8.3], [25.2, 12.1], [22.4, 16.6], [19.4, 34.7], [21.6, 35.1]]; void L
    poly(conc, [[19.17, -16.5, 7.1], [29.95, -16.5, 7.1], [25.3, 12.2, 7.1], [19.17, 12.2, 7.1]], UP); poly(conc, [[23.3, 12.2, 7.1], [25.3, 12.2, 7.1], [21.6, 35, 7.1], [19.4, 34.7, 7.1]], UP)
    { const g = face([21.9, -16.5], [29.95, -16.5]); storey(g, conc, 0, g.w, 0, 7.1, [{ c: g.w / 2, w: g.w - 0.5, b: 1.25, t: 6.5, dep: 0.2, v: 6, bars: [2.6, 4.6] }]); g.block(dark, -0.05, g.w, 6.8, 7.2, 0, 0.14); for (const [p, q] of [[[19.25, -16.5], [21.9, -16.5]], [[22.5, 16.6], [23.3, 12.2]], [[21.9, 35.05], [19.3, 34.65]], [[19.17, 12.2], [19.17, 9.3]]] as [XY, XY][]) { const k = face(p, q); storey(k, conc, 0, k.w, 0, 7.1, []) } const h = face([23.3, 12.2], [19.17, 12.2]); storey(h, conc, 0, h.w, 0, 7.1, [{ c: h.w / 2, w: 3.4, b: 1.6, t: 6.5, dep: 0.2, v: 3, bars: [4.2] }]) }
    { const a: V3 = [26.3, -15.8, 7.3], b: V3 = [22.9, 9.8, 7.3], n = detail ? 14 : 0, G = face([a[0], a[1]], [b[0], b[1]]); G.block(win, 0, G.w, 7.0, 7.35, -1.9, 0, 'lrtk'); for (const i of range(n)) G.block(dark, (G.w * (i + 0.5)) / n - 0.06, (G.w * (i + 0.5)) / n + 0.06, 7.1, 7.45, -1.98, 0.08, 'lrt') }
    block([[36.9, 10.1], [25.9, 8.3], [28.3, -6.3], [39.3, -4.5]], 7.1, {})
    const A: XY[] = [[31.7, -27.2], [43.3, -27.1], [40.5, -10.1], [39.3, -4.5], [28.3, -6.3]]; block(A, 12.95, { 0: [8.3, 11.7], 1: [8.3, 11.7], 4: [8.3, 11.7] })
    { const g = face(A[0], A[1]); g.block(dark, 2.2, 9.4, 0.15, 3.2, 0, 0.1); g.block(win, 2.4, 9.2, 0.4, 3.0, 0.1, 0.17); if (detail) for (const i of range(4)) g.block(dark, 2.4 + 1.36 * (i + 1) - 0.05, 2.4 + 1.36 * (i + 1) + 0.05, 0.4, 3.0, 0.17, 0.24, 'lr') }
    const plant = (x0: number, x1: number, y0: number, y1: number, z: number, h: number) => { box(conc, x0, x1, y0, y1, z - 0.1, z + h, conc); if (detail) { for (const k of range(3)) { const y = y0 + ((y1 - y0) * (k + 0.5)) / 3; box(dark, x0 + 0.5, x1 - 0.5, y - 1.2, y + 1.2, z + h - 0.05, z + h + 0.25) } } }
    plant(33.6, 36.9, -23.5, -10.5, 12.95, 1.6)
    block([[11, 14.7], [22.5, 16.6], [19.5, 34.7], [8, 32.8]], 9.8, { 0: [5.6, 8.8], 3: [5.6, 8.8] }); plant(12.9, 16.2, 18.5, 30, 9.8, 1.6)
    // the small hall and the long wing, tiled
    const wing = (q: XY[], ez: number, ridge: [V3, V3], sides: [number, number][]) => {
      q.forEach((a, i) => { const g = face(a, q[(i + 1) % q.length]), n = sides.find((s) => s[0] === i)?.[1] ?? 0, N = detail ? n : Math.ceil(n / 2), cs = range(N).map((k) => (g.w * (k + 0.5)) / N), m = { sur: detail ? 0.2 : 0, dep: 0.3, v: 1, h: 1 }; storey(g, wall, 0, g.w, 0, 5.2, n ? row(cs, { ...m, w: detail ? 1.5 : 2.4, b: 2.2, t: 4.6, arch: true }) : []); storey(g, wall, 0, g.w, 5.2, ez, n ? row(cs, { ...m, w: detail ? 1.15 : 2.0, b: 5.9, t: 7.6 }) : []); if (n) band([a, q[(i + 1) % q.length]], 5.35, 0.1, 0.22) })
      gutter(q, ez + 0.1, true, 0.4); const o = q.map((p, i): V3 => { const c = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2], d = [p[0] - c[0], p[1] - c[1]], l = Math.hypot(...d); return [p[0] + (d[0] / l) * 0.42, p[1] + (d[1] / l) * 0.42, ez + 0.12] }), [r0, r1] = ridge
      slope(tile, o[0], o[1], r0); slope(tile, o[1], o[2], r1, r0); slope(tile, o[2], o[3], r1); slope(tile, o[3], o[0], r0, r1)
    }
    wing([[25.9, 8.3], [36.9, 10.1], [31.7, 42.2], [20.7, 40.4]], 8.2, [[30.1, 15.5, 14.6], [26.9, 35.8, 14.6]], [[1, 7]])
    wing([[15.3, 34], [31.7, 42], [25.5, 79.5], [8.5, 75.1]], 10.4, [[22.9, 44.3, 19.2], [18.7, 68.8, 19.2]], [[1, 9], [2, 4], [3, 10]])
    if (detail) { const g = face([25.5, 79.5], [8.5, 75.1]); for (const s of [5.5, 8.5, 11.5]) shed(g, s - 0.6, s + 0.6, 12.2, 13.4, 10.5, 0.83, 0.5, 1, 0.3) }
    // retail block at the far end
    block([[4.3, 77.0], [15.6, 78.8], [12.3, 98.7], [1.0, 96.8]], 9.75, { 0: [4.6, 8.6], 1: [4.6, 8.6], 2: [4.6, 8.6], 3: [4.6, 8.6] }, 1.6)
    { const q: XY[] = [[7.2, 81], [11.3, 81.7], [8.9, 96.1], [4.8, 95.4]]; q.forEach((a, i) => { const g = face(a, q[(i + 1) % 4]), n = detail ? Math.round(g.w / 1.6) : 1; storey(g, win, 0, g.w, 9.7, 11.4, []); if (detail) for (const k of range(n + 1)) { const s = Math.min(g.w - 0.05, Math.max(0.05, (g.w * k) / n)); g.block(dark, s - 0.05, s + 0.05, 9.75, 11.4, 0, 0.09, 'lr') } }); poly(win, q.map(([x, y]): V3 => [x, y, 11.45]), UP); mould(dark, q, [[0, 11.3], [0.12, 11.32], [0.12, 11.5], [-0.12, 11.52], [-0.12, 11.4]], true, false) }
    { const g = face([8.1, 77.6], [11.7, 78.2]); g.block(conc, 0.0, g.w, 0, 6, -0.4, 2.3, 'lrt') }
  }

  return [
    { part: wall, after: sureWall, material: PLASTER }, { part: stone, after: sure, material: STONE }, { part: tile, after: sureTile, material: TILE },
    { part: dark, material: DARK }, { part: conc, material: CONC }, { part: win, material: GLASS },
  ]
}

if (import.meta.main) await write('leipzig-kongresshalle', 'Kongresshalle am Zoo', build)
