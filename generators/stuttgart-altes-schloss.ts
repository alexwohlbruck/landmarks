/**
 * Altes Schloss, Stuttgart (medieval Duernitz block, Renaissance wings and
 * round towers 1553-1578 and later), now the Landesmuseum Wuerttemberg.
 *
 *   bun generators/stuttgart-altes-schloss.ts
 *     -> models/stuttgart-altes-schloss.glb and .detail.glb
 *
 * Frame: anchor 9.17947, 48.77701, bearing 33: u (model east) runs across the
 * Duernitz toward Karlsplatz, v (model north) along it toward the Planie.
 * Heights h are metres above 246 m a.s.l.; LIFT turns them into y. The street
 * lies near 0 on the east and south-east and near 2.7 on Schillerplatz. The
 * court floor is at 4.4 (survey); the map's own terrain is only 1 to 2.6
 * there, so the court is drawn as a floor of the model. The passages from
 * Schillerplatz and from the south are real openings.
 *
 * makeKit (walls with openings, roofs, railings) is exported and used by
 * generators/stuttgart-stiftskirche.ts.
 *
 * Sources
 * - OSM (ODbL): relation/22988 and the parts in it: plan.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 *   (surface 2016-04-06, updated 2023-02-11).
 * - Photos and drawings, all commons.wikimedia.org/wiki/File:...
 *   "Aerial image of the Old Castle Stuttgart (view from the east).jpg", Carsten Steger, CC BY-SA 4.0
 *   "StuttgartSchloss2018-05-08-15-06-56 (cropped).jpg", Rolf Kickuth, CC BY-SA 4.0
 *   "AltesSchlossStuttgart.JPG", BuzzWoof, Public domain
 *   "Altes Schloss, Stuttgart 011.1.jpg", Bybbisch94, Christian Gebhardt, CC BY-SA 4.0
 *   "Altes Schloss, Stuttgart 011.2.jpg", Bybbisch94, Christian Gebhardt, CC BY-SA 4.0
 *   "Stuttgart Karlsplatz Kaiser-Wilhelm-Denkmal als Reiterstatue mit Altem Schloss im Hintergrund.jpg", Schlaier, CC BY-SA 3.0
 *   "Stuttgart AltesSchloss03.JPG", Joachim Köhler, CC BY-SA 3.0
 *   "Vier Planzeichnungen von Achitekt E. Schwaderer über das Alte Schloss zu Stuttgart - LABW - Hauptstaatsarchiv Stuttgart N 200 Nr. 89 -1.jpg", E. Schwaderer, Hauptstaatsarchiv Stuttgart (LABW), CC BY 4.0
 *   "Vier Planzeichnungen von Achitekt E. Schwaderer über das Alte Schloss zu Stuttgart - LABW - Hauptstaatsarchiv Stuttgart N 200 Nr. 89 -2.jpg", E. Schwaderer, Hauptstaatsarchiv Stuttgart (LABW), CC BY 4.0
 *   "Arkadenhof Altes Schloss Stuttgart 2015 01.jpg", Julian Herzog (Website), CC BY 4.0
 *   "Arkadenhof Altes Schloss Stuttgart 2015 02.jpg", Julian Herzog (Website), CC BY 4.0
 *   "Altes Schloss, Stuttgart 013.24.jpg", Bybbisch94, Christian Gebhardt, CC BY-SA 4.0
 *   "Altes Schloss, Stuttgart 013.34.jpg", Bybbisch94, Christian Gebhardt, CC BY-SA 4.0
 *   "Arkadenhof Altes Schloss Stuttgart (2).jpg", Dr. Bernd Gross, CC BY-SA 4.0
 *   "Altes Schloss Stuttgart Außenansicht 2011.jpg", Kommunikation LMW, CC BY-SA 4.0
 *   "Stuttgart Altes Schloss 401.jpg", GFreihalter, CC BY-SA 4.0
 *   "Altes Schloss at Schillerplatz - Stuttgart - Germany 2017.jpg", José Luiz, CC BY-SA 4.0
 *
 * Measured: plan (OSM), ridges, eaves, tower tops, court and street levels
 * (DOM1, DGM1, LoD2): Duernitz ridge 37, tower eaves 30.8, 30.3 and 24.6, wing
 * ridges 26.5, gallery floors 4.4, 9.0 and 13.5. Scaled from photos against
 * those: windows, arches, gables, dormers, bays.
 * Estimated: gallery depth, window recesses, the stair bay on the north wall,
 * and walls no photo shows, which stay plain.
 * Simplified to fit the byte limit: columns are eight-sided and unfluted (they
 * are fluted), capitals plain rings,
 * cross windows have one transom, the patched tiles are two tones.
 * Left out: banners, ivy, lettering, coats of arms, the statues and the
 * equestrian monument in the court, cafe furniture.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type P2 = [number, number]
export type Head = 'flat' | 'round' | 'point' | 'seg' | 'basket' | 'oval'
/**
 * An opening in a wall run: centre `s` along it, width, sill, top (of the arch).
 * `fill`: what closes it. `through` leaves it open. `lights`: stone mullions + 1;
 * `cross`: pale transom; `ring`: stone surround standing proud.
 */
export type Hole = {
  s: number; w: number; h0: number; h1: number; head?: Head; rise?: number; d?: number
  fill?: Part; through?: boolean; lights?: number; cross?: boolean; ring?: number; tracery?: boolean; low?: boolean; barPart?: Part; deep?: boolean
}

/** Walls, openings, roofs and railings shared by the Schillerplatz models. */
export function makeKit(detail: boolean, LIFT: number, m: { wall: Part; pale: Part; glass: Part }) {
  const { wall, pale, glass } = m
  const P = (p: P2, h: number): V3 => [p[0], p[1], h + LIFT]
  const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  const at = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const out = (a: P2, b: P2): P2 => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const on = (a: P2, b: P2) => { const l = dist(a, b), n = out(a, b); return (s: number, d = 0): P2 => [a[0] + (b[0] - a[0]) * s / l + n[0] * d, a[1] + (b[1] - a[1]) * s / l + n[1] * d] }

  /** An upright face from a to b, seen from the right of the walk (building on the left). */
  const face = (p: Part, a: P2, b: P2, h0: number, h1: number) => { if (h1 - h0 > 1e-4 && dist(a, b) > 1e-4) p.quad(P(a, h0), P(b, h0), P(b, h1), P(a, h1)) }

  /** Flat polygon (counter-clockwise), ear-clipped, facing up or down. */
  const flat = (p: Part, poly: P2[], h: number, up = true) => {
    const q = poly.map((c) => c), cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (q.length > 2) {
      let cut = false
      for (let i = 0; i < q.length; i++) {
        const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length], turn = cr(a, b, c)
        if (turn < -1e-9) continue
        if (turn > 1e-9 && q.some((s) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0)) continue
        if (turn > 1e-9) { if (up) p.tri(P(a, h), P(b, h), P(c, h)); else p.tri(P(a, h), P(c, h), P(b, h)) }
        q.splice(i, 1); cut = true; break
      }
      if (!cut) throw new Error('flat: not a simple polygon')
    }
  }

  const offset = (path: P2[], d: number, closed = false): P2[] => path.map((p, i) => {
    const n = path.length, prev = i > 0 ? path[i - 1] : closed ? path[n - 1] : null, next = i < n - 1 ? path[i + 1] : closed ? path[0] : null
    const a = prev ? out(prev, p) : null, b = next ? out(p, next) : null
    if (!a || !b) { const k = (a ?? b)!; return [p[0] + k[0] * d, p[1] + k[1] * d] }
    const k = 1 + a[0] * b[0] + a[1] * b[1]
    return [p[0] + (a[0] + b[0]) * d / k, p[1] + (a[1] + b[1]) * d / k]
  })

  /** A band along a path between two offsets and two heights: ledges, copings, parapets, rails. */
  const band = (p: Part, path: P2[], d1: number, d0: number, h0: number, h1: number, o: { closed?: boolean; top?: boolean; bottom?: boolean; inner?: boolean; ends?: boolean } = {}) => {
    const A = offset(path, d1, o.closed), B = offset(path, d0, o.closed), n = path.length, k = o.closed ? n : n - 1
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % n
      face(p, A[i], A[j], h0, h1)
      if (o.inner !== false) face(p, B[j], B[i], h0, h1)
      if (o.top !== false) p.quad(P(A[i], h1), P(A[j], h1), P(B[j], h1), P(B[i], h1))
      if (o.bottom !== false) p.quad(P(B[i], h0), P(B[j], h0), P(A[j], h0), P(A[i], h0))
    }
    if (!o.closed && o.ends !== false) { face(p, B[0], A[0], h0, h1); face(p, A[n - 1], B[n - 1], h0, h1) }
  }

  /** A box standing off a wall run: s0..s1 along it, d0..d1 out from it. */
  const block = (p: Part, a: P2, b: P2, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, o: { back?: boolean; top?: boolean; bottom?: boolean } = {}) => {
    const c = on(a, b), k = [c(s0, d1), c(s1, d1), c(s1, d0), c(s0, d0)]
    face(p, k[0], k[1], h0, h1); face(p, k[1], k[2], h0, h1); face(p, k[3], k[0], h0, h1)
    if (o.back) face(p, k[2], k[3], h0, h1)
    if (o.top !== false) p.quad(P(k[0], h1), P(k[1], h1), P(k[2], h1), P(k[3], h1))
    if (o.bottom !== false) p.quad(P(k[3], h0), P(k[2], h0), P(k[1], h0), P(k[0], h0))
  }

  /** The arch curve of an opening from its right springing over the crown to the left one, as [s, h]. */
  const arch = (o: Hole, n: number): [number, number][] => {
    const a = o.w / 2, r: [number, number][] = [], kind = o.head ?? 'flat'
    if (kind === 'flat') return [[o.s + a, o.h1], [o.s - a, o.h1]]
    if (kind === 'oval') { const b = (o.h1 - o.h0) / 2; for (let i = 0; i <= n * 2; i++) { const t = -Math.PI / 2 + i / (n * 2) * 2 * Math.PI; r.push([o.s + a * Math.cos(t), o.h0 + b + b * Math.sin(t)]) } return r }
    if (kind === 'round') { for (let i = 0; i <= n; i++) { const t = Math.PI * i / n; r.push([o.s + a * Math.cos(t), o.h1 - a + a * Math.sin(t)]) } return r }
    if (kind === 'point') { // two arcs whose centres lie on the springing line
      const b = o.rise ?? a * 1.35, R = (a * a + b * b) / (2 * a), t1 = Math.atan2(b, R - a), k = Math.max(2, Math.round(n / 2))
      for (let i = 0; i <= k; i++) { const t = t1 * i / k; r.push([o.s + a - R + R * Math.cos(t), o.h1 - b + R * Math.sin(t)]) }
      for (let i = k - 1; i >= 0; i--) { const t = t1 * i / k; r.push([o.s - a + R - R * Math.cos(t), o.h1 - b + R * Math.sin(t)]) }
      return r
    }
    if (kind === 'seg') { const b = o.rise ?? a * 0.3, R = (a * a + b * b) / (2 * b), t0 = Math.asin(a / R); for (let i = 0; i <= n; i++) { const t = t0 - 2 * t0 * i / n; r.push([o.s + R * Math.sin(t), o.h1 - R + R * Math.cos(t)]) } return r }
    // basket: three centres, the haunches on 0.62 of the rise
    const b = o.rise ?? a * 0.6, q = 0.62 * b, R = ((a - q) ** 2 + b * b - q * q) / (2 * (b - q)), t0 = Math.atan2(R - b, a - q), h = o.h1 - b
    const side = Math.max(1, Math.round(n * 0.3)), top = Math.max(1, Math.round(n * 0.2)), L: [number, number][] = []
    for (let i = 0; i <= side; i++) { const t = t0 * i / side; L.push([a - q + q * Math.cos(t), q * Math.sin(t)]) }
    for (let i = 1; i <= top; i++) { const t = t0 + (Math.PI / 2 - t0) * i / top; L.push([R * Math.cos(t), b - R + R * Math.sin(t)]) }
    for (const [x, y] of L) r.push([o.s + x, h + y])
    for (const [x, y] of L.slice(0, -1).reverse()) r.push([o.s - x, h + y])
    return r
  }
  const outline = (o: Hole, n: number): [number, number][] => o.head === 'oval' ? arch(o, n).slice(0, -1) : [[o.s - o.w / 2, o.h0], [o.s + o.w / 2, o.h0], ...arch(o, n)]

  /** Fill the corners between an opening's box and its curve. */
  const spandrels = (p: Part, a: P2, b: P2, o: Hole, n: number, top = o.h1, d = 0, flip = false) => {
    const c = on(a, b), V = (q: [number, number]) => P(c(q[0], d), q[1]), T = (x: [number, number], y: [number, number], z: [number, number]) => flip ? p.tri(V(x), V(z), V(y)) : p.tri(V(x), V(y), V(z))
    const r = arch(o, n), s0 = o.s - o.w / 2, s1 = o.s + o.w / 2
    if (!o.head || o.head === 'flat') return
    if (o.head === 'oval') {
      const cs: [number, number][] = [[s1, o.h0], [s1, o.h1], [s0, o.h1], [s0, o.h0]], q = n / 2
      for (let k = 0; k < 4; k++) for (let i = k * q; i < (k + 1) * q; i++) T(cs[k], r[i + 1], r[i])
      return
    }
    for (let i = 0; i < r.length - 1; i++) { // vertical strips up to the box top
      const x0 = r[i], x1 = r[i + 1]
      if (Math.abs(x0[0] - x1[0]) < 1e-6) continue
      if (top - x0[1] > 1e-6) T(x1, x0, [x0[0], top]); if (top - x1[1] > 1e-6) T(x1, [x0[0], top], [x1[0], top])
    }
  }

  /** The filling panel of an opening at depth d. */
  const panel = (p: Part, a: P2, b: P2, o: Hole, n: number, d: number) => {
    const c = on(a, b), q = outline(o, n)
    if (o.head === 'point' || o.head === 'basket') { for (let i = 1; i < q.length - 1; i++) p.tri(P(c(q[0][0], d), q[0][1]), P(c(q[i][0], d), q[i][1]), P(c(q[i + 1][0], d), q[i + 1][1])); return }
    for (let i = 1; i < q.length - 1; i++) p.tri(P(c(q[0][0], d), q[0][1]), P(c(q[i][0], d), q[i][1]), P(c(q[i + 1][0], d), q[i + 1][1]))
  }

  const seg = (o: Hole) => o.head === 'basket' ? (detail ? 8 : 3) : o.head === 'seg' && o.w < 2.5 && !o.tracery ? (detail ? 4 : 2) : o.head === 'oval' ? (detail ? 6 : 4) : detail ? (o.w > 3 ? 12 : 8) : o.w > 3 ? 8 : 4

  /** A wall run with its openings: cut in, with reveals (detail), or flat panels on it (low). */
  const facade = (a: P2, b: P2, h0: number, h1: number, holes: Hole[] = [], part = wall) => {
    const l = dist(a, b), c = on(a, b)
    const cut = holes.filter((o) => detail || o.through || o.deep)
    if (!detail) for (const o of holes) if (!o.through && !o.deep && o.low !== false) panel(o.fill ?? glass, a, b, o, seg(o), 0.058)
    const hs = [...new Set([h0, h1, ...cut.flatMap((o) => [o.h0, o.h1])])].filter((h) => h >= h0 - 1e-6 && h <= h1 + 1e-6).sort((x, y) => x - y)
    for (let i = 0; i < hs.length - 1; i++) {
      if (hs[i + 1] - hs[i] < 1e-6) continue
      const row = cut.filter((o) => o.h0 <= hs[i] + 1e-6 && o.h1 >= hs[i + 1] - 1e-6).sort((x, y) => x.s - y.s)
      let s = 0
      for (const o of row) {
        if (o.s - o.w / 2 < s - 1e-6) throw new Error(`facade: openings overlap at s ${o.s.toFixed(2)} h ${hs[i].toFixed(2)} on ${a} ${b}`)
        face(part, c(s), c(o.s - o.w / 2), hs[i], hs[i + 1]); s = o.s + o.w / 2
      }
      if (s > l + 1e-6) throw new Error(`facade: opening past the end of ${a} ${b}`)
      face(part, c(s), b, hs[i], hs[i + 1])
    }
    for (const o of cut) {
      const n = seg(o); spandrels(part, a, b, o, n)
      if (o.through && o.d === undefined) continue
      const D = o.d ?? 0.28, q = outline(o, n), V = (k: number, d: number) => P(c(q[k % q.length][0], d), q[k % q.length][1])
      for (let i = 0; i < q.length; i++) if (detail || o.h0 > h0 + 0.01 || q[i][1] > o.h0 + 0.01 || q[(i + 1) % q.length][1] > o.h0 + 0.01) part.quad(V(i, 0), V(i + 1, 0), V(i + 1, -D), V(i, -D))
      if (o.through) continue
      panel(o.fill ?? glass, a, b, o, n, -D)
      const spring = o.head && o.head !== 'flat' ? Math.min(...arch(o, n).map((r) => r[1])) : o.h1, s0 = o.s - o.w / 2, bp = o.barPart ?? part
      const topAt = (s: number) => { // height of the opening above s
        const r = arch(o, n); for (let i = 0; i < r.length - 1; i++) if ((r[i][0] - s) * (r[i + 1][0] - s) <= 0 && r[i][0] !== r[i + 1][0] && r[i][1] + r[i + 1][1] > 2 * (o.h0 + 0.01)) return r[i][1] + (r[i + 1][1] - r[i][1]) * (s - r[i][0]) / (r[i + 1][0] - r[i][0]); return o.h1 }
      const L = o.lights ?? 1, w = o.w / L, bw = o.tracery ? 0.15 : L > 1 && o.w > 1.7 ? 0.24 : 0.1
      for (let k = 1; k < L; k++) block(bp, a, b, s0 + w * k - bw / 2, s0 + w * k + bw / 2, -D, -D + 0.14, o.h0, o.tracery ? spring + (topAt(s0 + w * k) - spring) * 0.45 : topAt(s0 + w * k) - 0.02, { bottom: false, top: !!o.tracery })
      if (o.tracery) { // lights with small round heads, and an oculus over them
        for (let k = 0; k < L; k++) ringArc(bp, a, b, s0 + w * (k + 0.5), spring - 0.1, w / 2 - 0.02, 0, Math.PI, -D, -D + 0.12, 0.13, 5)
        const R = o.w * 0.24; ringArc(bp, a, b, o.s, Math.min(o.h1 - R * 1.55, spring + w * 0.5 + R + 0.12), R, 0, Math.PI * 2, -D, -D + 0.12, 0.13, 10)
      }
      if (o.cross) for (let k = 0; k < L; k++) { const g = L > 1 ? bw / 2 : 0, h = o.h0 + (spring - o.h0) * 0.62; const e = on(a, b); face(pale, e(s0 + w * k + (k ? g : 0), -D + 0.07), e(s0 + w * (k + 1) - (k < L - 1 ? g : 0), -D + 0.07), h - 0.06, h + 0.06) }
    }
    if (detail) for (const o of holes) if (o.ring) ring(part, a, b, o, o.ring)
  }

  /** A flat ring sector standing off a wall. */
  const ringArc = (p: Part, a: P2, b: P2, s: number, h: number, R: number, t0: number, t1: number, d0: number, d1: number, w: number, n: number) => {
    const c = on(a, b), V = (t: number, r: number, d: number) => P(c(s + r * Math.cos(t), d), h + r * Math.sin(t))
    for (let i = 0; i < n; i++) {
      const x = t0 + (t1 - t0) * i / n, y = t0 + (t1 - t0) * (i + 1) / n
      p.quad(V(x, R, d1), V(y, R, d1), V(y, R - w, d1), V(x, R - w, d1))
      p.quad(V(x, R - w, d0), V(x, R - w, d1), V(y, R - w, d1), V(y, R - w, d0))
      p.quad(V(x, R, d1), V(x, R, d0), V(y, R, d0), V(y, R, d1))
    }
  }

  /** A stone surround round an opening, 0.08 m proud. */
  const ring = (p: Part, a: P2, b: P2, o: Hole, w: number, d = 0.08) => {
    const c = on(a, b), n = seg(o), q = outline(o, n), N = q.length, cx = o.s, cy = (o.h0 + o.h1) / 2
    const g = q.map(([s, h]): [number, number] => o.head === 'oval' ? [cx + (s - cx) * (1 + 2 * w / o.w), cy + (h - cy) * (1 + 2 * w / (o.h1 - o.h0))] : [s, h])
    if (o.head !== 'oval') { const r = q.map((_, i) => { const e = (i: number) => { const x = q[(i + N) % N], y = q[(i + 1 + N) % N], k = Math.hypot(y[0] - x[0], y[1] - x[1]) || 1; return [(y[1] - x[1]) / k, -(y[0] - x[0]) / k] }, u = e(i - 1), v = e(i), k = 1 + u[0] * v[0] + u[1] * v[1]; return [q[i][0] + (u[0] + v[0]) * w / k, q[i][1] + (u[1] + v[1]) * w / k] as [number, number] }); r.forEach((v, i) => { g[i] = v }) }
    for (let i = o.head === 'oval' ? 0 : o.fill && o.h0 < 0 ? 1 : 0; i < N; i++) {
      const j = (i + 1) % N, V = (z: [number, number], e: number) => P(c(z[0], e), z[1])
      p.quad(V(g[i], d), V(g[j], d), V(q[j], d), V(q[i], d)); p.quad(V(g[i], 0), V(g[j], 0), V(g[j], d), V(g[i], d)); p.quad(V(q[i], d), V(q[j], d), V(q[j], 0), V(q[i], 0))
    }
  }

  /** A round (or n-sided) mass by rings [radius, height], smooth-shaded round its axis. */
  const turned = (p: Part, c: P2, rings: [number, number][], n: number, o: { smooth?: boolean; phase?: number; cap?: boolean; base?: boolean } = {}) => {
    const V = (k: number, i: number): V3 => { const t = (o.phase ?? 0) + i / n * 2 * Math.PI; return P([c[0] + rings[k][0] * Math.cos(t), c[1] + rings[k][0] * Math.sin(t)], rings[k][1]) }
    for (let k = 0; k < rings.length - 1; k++) {
      const dr = rings[k][0] - rings[k + 1][0], dh = rings[k + 1][1] - rings[k][1], L = Math.hypot(dr, dh)
      if (L < 1e-6) continue
      const N = (i: number): V3 => { const t = (o.phase ?? 0) + i / n * 2 * Math.PI; return [dh / L * Math.cos(t), dh / L * Math.sin(t), dr / L] }
      for (let i = 0; i < n; i++) {
        const A = V(k, i), B = V(k, i + 1), C = V(k + 1, i + 1), D = V(k + 1, i), sm = o.smooth !== false && Math.abs(dh) > 1e-6
        const T = (x: V3, y: V3, z: V3, nn: V3[]) => sm ? p.tri(x, y, z, undefined, undefined, undefined, nn) : p.tri(x, y, z)
        if (rings[k][0] > 1e-6) T(A, B, C, [N(i), N(i + 1), N(i + 1)])
        if (rings[k + 1][0] > 1e-6) T(A, C, D, [N(i), N(i + 1), N(i)])
      }
    }
    const e = rings.length - 1
    if (o.cap && rings[e][0] > 1e-6) p.cap(Array.from({ length: n }, (_, i) => V(e, i)), true)
    if (o.base) p.cap(Array.from({ length: n }, (_, i) => V(0, i)), false)
  }

  /** Roof planes given as polygons [x, y, h], and the eaves edges that get a fascia and soffit; `caps` closes the eaves' ends. */
  const roof = (p: Part, planes: V3[][], eaves: V3[][] = [], drop = 0.24, inward = 0.9, caps = false) => {
    const L = (v: V3): V3 => [v[0], v[1], v[2] + LIFT]
    for (const q of planes) for (let i = 1; i < q.length - 1; i++) p.tri(L(q[0]), L(q[i]), L(q[i + 1]))
    for (const e of eaves) {
      const inn = offset(e.map((v): P2 => [v[0], v[1]]), -inward)
      if (caps) for (const end of [false, true]) {
        const i = end ? e.length - 1 : 0, a = e[i], b = e[end ? i - 1 : 1], same = (x: V3, y: V3) => Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 1e-6
        const pl = planes.find((q) => q.some((v) => same(v, a)) && q.some((v) => same(v, b))), j = pl ? pl.findIndex((v) => same(v, a)) : 0, c = pl && [pl[(j + 1) % pl.length], pl[(j + pl.length - 1) % pl.length]].find((v) => !same(v, b))
        let up = a[2] // the roof's height over the inner corner
        if (c) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; up -= (n[0] * (inn[i][0] - a[0]) + n[1] * (inn[i][1] - a[1])) / n[2] }
        const q: V3[] = [[a[0], a[1], a[2] - drop], a, [inn[i][0], inn[i][1], up], [inn[i][0], inn[i][1], a[2] - drop]], k = end ? q.reverse() : q
        p.quad(L(k[0]), L(k[1]), L(k[2]), L(k[3]))
      }
      for (let i = 0; i < e.length - 1; i++) {
        const a = e[i], b = e[i + 1], la: V3 = [a[0], a[1], a[2] - drop], lb: V3 = [b[0], b[1], b[2] - drop]
        p.quad(L(la), L(lb), L(b), L(a)); p.quad(L([inn[i][0], inn[i][1], la[2]]), L([inn[i + 1][0], inn[i + 1][1], lb[2]]), L(lb), L(la))
      }
    }
  }

  /** A railing: pale rails on balusters (detail) or a solid band (low). */
  const balustrade = (p: Part, path: P2[], h: number, o: { H?: number; pitch?: number; post?: number; closed?: boolean } = {}) => {
    const H = o.H ?? 1, half = 0.14
    if (!detail) { band(p, path, half, -half, h, h + H, { closed: o.closed, bottom: false }); return }
    band(p, path, half + 0.03, -half - 0.03, h, h + 0.16, { closed: o.closed, bottom: false }); band(p, path, half + 0.05, -half - 0.05, h + H - 0.17, h + H, { closed: o.closed })
    const n = o.closed ? path.length : path.length - 1
    for (let i = 0; i < n; i++) {
      const a = path[i], b = path[(i + 1) % path.length], l = dist(a, b), c = on(a, b), posts = o.post ? Math.max(1, Math.round(l / o.post)) : 1
      if (l < 0.3) continue
      for (let q = 0; q < posts; q++) {
        const s0 = l * q / posts, s1 = l * (q + 1) / posts
        if (o.post && (q || i || !o.closed)) block(p, a, b, Math.max(0, s0 - 0.16), Math.min(l, s0 + 0.16), -half, half, h + 0.16, h + H - 0.17, { back: true, top: false, bottom: false })
        const k = Math.max(1, Math.round((s1 - s0) / (o.pitch ?? 0.48)))
        for (let j = 1; j < k; j++) turned(p, c(s0 + (s1 - s0) * j / k), [[0.13, h + 0.16], [0.065, h + H - 0.17]], 4, { smooth: false, phase: Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 4 })
      }
    }
  }

  /** An upright slab with a silhouette: gables. Profile [s, h] counter-clockwise from outside. */
  const slabV = (p: Part, a: P2, b: P2, prof: [number, number][], d0: number, d1: number, rim = p) => {
    const c = on(a, b), q = prof.map((v): P2 => v), N = prof.length, V = (v: P2 | [number, number], d: number) => P(c(v[0], d), v[1])
    const cr = (x: P2, y: P2, z: P2) => (y[0] - x[0]) * (z[1] - x[1]) - (y[1] - x[1]) * (z[0] - x[0])
    while (q.length > 2) {
      let cut = false
      for (let i = 0; i < q.length; i++) {
        const x = q[(i + q.length - 1) % q.length], y = q[i], z = q[(i + 1) % q.length], t = cr(x, y, z)
        if (t < -1e-9) continue
        if (t > 1e-9 && q.some((s) => s !== x && s !== y && s !== z && cr(x, y, s) >= 0 && cr(y, z, s) >= 0 && cr(z, x, s) >= 0)) continue
        if (t > 1e-9) { p.tri(V(x, d1), V(y, d1), V(z, d1)); p.tri(V(x, d0), V(z, d0), V(y, d0)) }
        q.splice(i, 1); cut = true; break
      }
      if (!cut) throw new Error('slabV')
    }
    for (let i = 0; i < N; i++) { const j = (i + 1) % N; (i === 0 ? p : rim).quad(V(prof[i], d1), V(prof[i], d0), V(prof[j], d0), V(prof[j], d1)) }
  }

  /** A shed dormer on a roof plane: front centre at p (plan), facing n, the plane falling with `slope`. */
  const shed = (roofPart: Part, sill: P2, hs: number, n: P2, w: number, hf: number, slope: number, o: { back?: number; cheek?: Part; front?: Part } = {}) => {
    const t: P2 = [-n[1], n[0]], ms = o.back ?? 0.35, run = hf / (slope - ms), v = (s: number, d: number): P2 => [sill[0] + t[0] * s - n[0] * d, sill[1] + t[1] * s - n[1] * d]
    const A = v(-w / 2, 0), B = v(w / 2, 0), C = v(w / 2, run), D = v(-w / 2, run), top = hs + hf, ck = o.cheek ?? roofPart
    if (o.front) face(o.front, A, B, hs - 0.3, top); else if (detail) { facade(A, B, hs - 0.3, top, [{ s: w / 2, w: w - 0.3, h0: hs + 0.22, h1: top - 0.14, d: 0.1, cross: true }], pale) } else face(glass, A, B, hs - 0.3, top)
    ck.tri(P(B, hs - 0.3), P(C, hs + run * slope), P(B, top)); ck.tri(P(A, hs - 0.3), P(A, top), P(D, hs + run * slope))
    const g = detail ? 0.14 : 0, f = detail ? 0.18 : 0, E = (s: number, d: number, h: number) => P(v(s, d), h)
    roofPart.quad(E(-w / 2 - g, -f, top - f * ms), E(w / 2 + g, -f, top - f * ms), E(w / 2 + g, run, top + run * ms), E(-w / 2 - g, run, top + run * ms))
    if (detail) { roofPart.quad(E(-w / 2 - g, run, top + run * ms - 0.1), E(w / 2 + g, run, top + run * ms - 0.1), E(w / 2 + g, -f, top - f * ms - 0.1), E(-w / 2 - g, -f, top - f * ms - 0.1))
      roofPart.quad(E(-w / 2 - g, -f, top - f * ms - 0.1), E(w / 2 + g, -f, top - f * ms - 0.1), E(w / 2 + g, -f, top - f * ms), E(-w / 2 - g, -f, top - f * ms))
      for (const e of [-1, 1]) { const s = e * (w / 2 + g), q = [E(s, -f, top - f * ms - 0.1), E(s, run, top + run * ms - 0.1), E(s, run, top + run * ms), E(s, -f, top - f * ms)]; if (e > 0) roofPart.quad(q[0], q[1], q[2], q[3]); else roofPart.quad(q[3], q[2], q[1], q[0]) } }
  }

  /** Smooth normals for the flat facets of a round wall: call after its faces are in the part. */
  const roundWall = (p: Part, from: number, c: P2, R: number) => {
    for (let i = from; i < p.pos.length; i += 9) {
      const ny = p.nrm[i + 1]; if (Math.abs(ny) > 0.2) continue
      let ok = true
      for (let k = 0; k < 9; k += 3) { const r = Math.hypot(p.pos[i + k] - c[0], -p.pos[i + k + 2] - c[1]); if (r > R + 0.03 || r < R * 0.985 - 0.03) ok = false }
      if (!ok) continue
      for (let k = 0; k < 9; k += 3) { const x = p.pos[i + k] - c[0], y = -p.pos[i + k + 2] - c[1], r = Math.hypot(x, y); if (p.nrm[i + k] * x - p.nrm[i + k + 2] * y < 0) continue; p.nrm[i + k] = x / r; p.nrm[i + k + 1] = 0; p.nrm[i + k + 2] = -y / r }
    }
  }
  return { P, dist, at, out, on, face, flat, offset, band, block, arch, outline, spandrels, panel, facade, ringArc, ring, turned, roof, balustrade, slabV, shed, roundWall }
}

const LIFT = 0.45, FOOT = -LIFT

function build(detail: boolean) {
  const wall = new Part(), pale = new Part(), tile = new Part(), slate = new Part(), glass = new Part(), copper = new Part()
  const K = makeKit(detail, LIFT, { wall, pale, glass })
  const { P, dist, at, on, face, flat, offset, band, block, spandrels, arch, facade, turned, roof, balustrade, slabV, shed, roundWall } = K
  const COURT = 4.4, F1 = 9.0, F2 = 13.5, EAVE = 19.1

  // ---- window rows of the three outer wings
  const pair = (s: number, h0: number, h1: number, w = 1.95): Hole => ({ s, w, h0, h1, lights: 2, cross: true })
  const upper = (ss: number[]) => ss.flatMap((s) => [pair(s, 14.9, 17.1), pair(s, 10.0, 12.2)])
  const lower = (ss: number[]) => ss.map((s): Hole => ({ ...pair(s, 5.8, 7.3, 1.6), low: s < 17 }))
  const vents = (ss: number[], h: number) => ss.map((s): Hole => ({ s, w: 0.75, h0: h, h1: h + 0.7, low: false, d: 0.2 }))

  /** A stone dormer house on the eaves: front edge a-b, `depth` inward, hipped tile roof. */
  const pavilion = (a: P2, b: P2, depth: number, h0: number, hw1: number, wins: number[], o: { rise?: number; back?: boolean; side?: number[]; skip?: number; part?: Part } = {}) => {
    const h1 = hw1 + 0.08, l = dist(a, b), c = on(a, b), w = (s: number): Hole => pair(s, hw1 - 1.75, hw1 - 0.5, 1.5)
    facade(a, b, h0, h1, wins.map(w))
    facade(b, c(l, -depth), h0, h1, o.skip === 1 ? [] : (o.side ?? []).map(w)); facade(c(0, -depth), a, h0, h1, o.skip === 2 ? [] : (o.side ?? []).map((s) => w(depth - s)))
    const g = detail ? 0.45 : 0.05, hw = l / 2 + g, rise = o.rise ?? hw * 0.8, e = h1, q = (s: number, d: number, h: number): V3 => [...c(s, d), h] as V3
    const A = q(-g, g, e), B = q(l + g, g, e), C = q(l + g, -depth, e), D = q(-g, -depth, e), R0 = q(l / 2, g - Math.min(hw, depth * 0.7), e + rise), R1 = q(l / 2, -depth, e + rise)
    const cover = o.part ?? slate
    roof(cover, [[A, B, R0], [B, C, R1, R0], [D, A, R0, R1]], detail ? [[D, A, B, C]] : [], 0.2, 0.45, true)
    if (o.back) { face(wall, c(l, -depth), c(0, -depth), h0, h1); cover.tri(P([C[0], C[1]], e), P([D[0], D[1]], e), P([R1[0], R1[1]], e + rise)) }
  }

  // ---- outer walls, counter-clockwise from the north-east corner of the north wing
  const NE: P2 = [5.2, 37.8], NW: P2 = [-33.2, 40.4], W1: P2 = [-33.0, 8.5], W2: P2 = [-32.9, -1.7], SW: P2 = [-32.7, -34.0], SE: P2 = [10.4, -35.7], SI: P2 = [10.4, -28.6]
  const nS = [2.1, 5.6, 10.4, 13.7, 17.0, 20.6, 24.5, 28.4, 31.7, 35.6]
  const NARCH = 7.7
  facade(NE, NW, FOOT, EAVE, [...upper(nS), ...lower([2.1, 11.4, 16.6, 24.5, 31.7, 35.6]), ...vents([4.6, 11.4, 20.6, 28.4], 1.9),
    { s: NARCH, w: 3.5, h0: 1.2, h1: 6.6, head: 'round', through: true }])
  const wN = [2.4, 6.0, 9.7, 13.4, 17.0, 20.6, 24.2, 28.6]
  facade(NW, W1, FOOT, EAVE, [...upper(wN), ...lower([2.4, 9.7, 13.4, 20.6, 28.6]), ...vents([6.0, 17.0, 24.2], 2.7)])
  facade(W1, W2, FOOT, 13.9, [pair(1.6, 10.0, 12.2), pair(5.1, 10.0, 12.2), pair(8.6, 10.0, 12.2), { s: 4.5, w: 4.0, h0: 2.7, h1: 7.3, head: 'round', through: true }])
  const wS = [2.6, 6.2, 9.9, 13.6, 17.3, 20.9, 24.4]
  facade(W2, SW, FOOT, EAVE, [...upper(wS), ...lower([2.6, 6.2, 9.9, 13.6, 17.3, 20.9]), ...vents([4.4, 11.7, 19.1], 2.6)])
  const tall = (s: number): Hole => ({ s, w: 2.75, h0: 5.3, h1: 11.8, head: 'seg', rise: 0.8, d: 0.6, lights: 3, tracery: true })
  const sw = (s: number, w = 1.15): Hole => ({ s, w, h0: 14.2, h1: 16.5, lights: 1, cross: true })
  facade(SW, SE, FOOT, EAVE, [sw(7.6, 1.9), sw(10.6, 1.9), sw(14.2, 1.9), sw(17.2, 1.9), sw(33.0), sw(35.4), sw(37.8), sw(40.2), pair(8.0, 9.8, 12.0),
    tall(13.4), tall(17.9), tall(33.4), tall(37.8), ...vents([12.6, 33.4, 37.8], 1.1)])
  facade(SE, SI, FOOT, EAVE, [sw(2.2, 1.4), sw(5.2, 1.4), { s: 3.6, w: 1.5, h0: 6.5, h1: 11.0, head: 'point', d: 0.6, lights: 2 }, { s: 5.6, w: 1.5, h0: 0.35, h1: 2.6, fill: slate, d: 0.3 }])
  facade([4.9, 29.3], NE, FOOT, EAVE, [pair(2.2, 14.9, 17.1), pair(5.8, 14.9, 17.1), pair(2.2, 10.0, 12.2), pair(5.8, 10.0, 12.2)])
  // sloped water-table shelves under the chapel windows and a string over the plinth
  if (detail) { band(wall, [SW, at(SW, SE, 0.5)], 0.14, 0, EAVE - 0.45, EAVE - 0.2, { inner: false }); band(wall, [NE, NW, W1], 0.14, 0, EAVE - 0.45, EAVE - 0.2, { inner: false }); band(wall, [W2, [-32.75, -27.5]], 0.14, 0, EAVE - 0.45, EAVE - 0.2, { inner: false }) }

  // ---- the arcaded court: one arcade line, walked with the building on the left
  const A: P2[] = [[7.7, -21.4], [3.9, -21.2], [0.1, -21.0], [-3.8, -20.8], [-7.9, -20.6], [-11.8, -20.4], [-15.6, -20.2], [-18.1, -17.6], [-18.2, -13.7], [-18.3, -9.9], [-18.4, -5.6], [-18.5, -1.3], [-18.6, 3.4], [-18.7, 8.6], [-18.8, 12.9], [-18.9, 17.1], [-19.0, 21.2], [-15.3, 24.2], [-11.2, 23.8], [-7.2, 23.4], [-3.2, 23.0], [0.9, 22.6], [4.3, 22.2]]
  const iS = 11, iN = 13, last = A.length - 1
  const B0: P2 = [7.9, -23.9], B1: P2 = [-20.9, -23.0], B2: P2 = [-21.374, -1.3], B3: P2 = [-21.59, 8.6], B4: P2 = [-22.0, 27.4], B5: P2 = [4.7, 24.9]
  const wB = (v: number): P2 => at(B1, B4, (v + 23.0) / 50.4)
  const T = 0.55, back = offset(A, -T), AW = 0.3
  /** One bay of basket arch between columns i and i+1. */
  const bay = (i: number, spring: number, crown: number, top: number, ceil: number, a = A[i], b = A[i + 1], ba = back[i], bb = back[i + 1]) => {
    const l = dist(a, b), c = on(a, b), n = 8, o: Hole = { s: l / 2, w: l - 2 * AW, h0: spring, h1: crown, head: 'basket', rise: crown - spring }
    face(wall, a, c(AW), spring, top); face(wall, c(l - AW), b, spring, top); spandrels(wall, a, b, o, n, top)
    face(wall, c(AW, -T), ba, spring, ceil); face(wall, bb, c(l - AW, -T), spring, ceil); spandrels(wall, a, b, o, n, ceil, -T, true)
    const r = arch(o, n); for (let k = 0; k < r.length - 1; k++) wall.quad(P(c(r[k][0]), r[k][1]), P(c(r[k + 1][0]), r[k + 1][1]), P(c(r[k + 1][0], -T), r[k + 1][1]), P(c(r[k][0], -T), r[k][1]))
    wall.quad(P(a, spring), P(ba, spring), P(c(AW, -T), spring), P(c(AW), spring)); wall.quad(P(c(l - AW), spring), P(c(l - AW, -T), spring), P(bb, spring), P(b, spring))
  }
  /** A fluted column with capital, on a pedestal (ground) or rising out of the railing. */
  const column = (i: number, h0: number, spring: number, ground: boolean) => {
    const m = offset(A, -T / 2)[i]
    if (!detail) { turned(wall, m, [[0.33, h0], [0.33, spring]], 4, { smooth: false, phase: Math.PI / 4 }); return }
    const b = ground ? h0 + 0.95 : h0, dir = Math.atan2(A[Math.min(i + 1, last)][1] - A[Math.max(i - 1, 0)][1], A[Math.min(i + 1, last)][0] - A[Math.max(i - 1, 0)][0])
    if (ground) turned(wall, m, [[0.5, h0], [0.43, h0 + 0.28], [0.43, b]], 8, { smooth: false, phase: Math.PI / 8, cap: true })
    turned(wall, m, [[0.34, b], [0.28, spring - 0.6]], 8)
    turned(wall, m, [[0.3, spring - 0.6], [0.43, spring - 0.16]], 8, { smooth: false }); turned(wall, m, [[0.52, spring - 0.16], [0.52, spring]], 4, { smooth: false, phase: dir + Math.PI / 4, base: true, cap: true })
  }
  const LV = [{ f: COURT, s: 7.0, c: 8.2, t: F1 }, { f: F1, s: 11.75, c: 12.9, t: F2 }, { f: F2, s: 16.4, c: 17.75, t: EAVE }]
  /** In the low model each bay is a deep arched niche over a solid parapet. */
  const niches = (i: number) => {
    const l = dist(A[i], A[i + 1]), ks = [0, 1, 2].filter((k) => !(k === 2 && i >= iS && i < iN) && !(k === 0 && i >= 20))
    facade(A[i], A[i + 1], ks[0] ? F1 : COURT, ks.includes(2) ? EAVE : F2, ks.map((k): Hole => k === 0 && (i === 12 || i === 19)
      ? { s: l / 2, w: i === 12 ? 4.0 : 3.5, h0: COURT, h1: 7.9, head: 'round', through: true }
      : { s: l / 2, w: l - 0.75, h0: k ? LV[k].f + 1.0 : COURT, h1: LV[k].c, head: 'basket', rise: LV[k].c - LV[k].s, deep: true, d: 1.1, fill: k ? pale : wall }))
  }
  if (!detail) for (let i = 0; i < last; i++) niches(i)
  for (const [k, L] of LV.entries()) for (let i = 0; i < last; i++) {
    if (k === 2 && i >= iS && i < iN) continue
    if (k === 0 && i >= 20) continue
    if (detail) bay(i, L.s, L.c, L.t, L.c + 0.15)
  }
  if (detail) for (const [k, L] of LV.entries()) for (let i = 1; i < last; i++) if (!(k === 2 && i === 12) && !(k === 0 && i > 20)) column(i, L.f, L.s, k === 0)
  // gallery floors, ceilings, and the court paving the map's terrain lacks
  const gal = (p: P2[], b: P2[]) => [...p, ...b]
  const ring = gal(A, [B5, B4, B1, B0])
  if (detail) for (const h of [F1, F2]) flat(wall, ring, h); else flat(wall, [A[iS], A[12], A[iN], B3, B2], F2)
  if (detail) { flat(pale, ring, LV[0].c + 0.15, false); flat(pale, ring, LV[1].c + 0.15, false)
  flat(pale, gal(A.slice(0, iS + 1), [B2, B1, B0]), LV[2].c + 0.15, false); flat(pale, gal(A.slice(iN), [B5, B4, B3]), LV[2].c + 0.15, false) }
  flat(wall, [...A.slice(0, 1), [8.2, -21.6], [7.2, -3.8], [0.9, -3.8], [-0.2, 10.3], [4.7, 10.3], [4.7, 22.2], ...A.slice(1).reverse()].map((q): P2 => [q[0], q[1]]), COURT)
  flat(wall, ring, COURT)
  // railings of both galleries; on the ground step a low kerb
  for (const f of [F1, F2]) for (let i = 0; i < last; i++) { if (!detail) continue; const m = offset(A, -T / 2), c = on(m[i], m[i + 1]), l = dist(m[i], m[i + 1]); balustrade(wall, [c(0.3), c(l - 0.3)], f, { pitch: 0.5 }) }
  if (!detail) balustrade(wall, offset(A, -T / 2).slice(iS, iN + 1), F2)
  if (detail) for (const f of [F1, F2]) band(wall, A, 0.13, 0, f - 0.32, f - 0.02, { inner: false })
  band(wall, A.slice(0, iS + 1), 0.16, 0, EAVE - 0.55, EAVE - 0.2, { inner: false, top: false }); band(wall, A.slice(iN), 0.16, 0, EAVE - 0.55, EAVE - 0.2, { inner: false, top: false })
  // back walls behind the arcades: rough stone below, white plaster above
  const eye = (s: number, h: number, w = 1.5): Hole => ({ s, w, h0: h - w / 2, h1: h + w / 2, head: 'oval', ring: 0.32, d: 0.35 })
  const dr = (s: number, f: number, w = 1.2, t = 2.5): Hole => ({ s, w, h0: f + 0.02, h1: f + t, fill: slate, d: 0.25, ring: 0.26 })
  const gw = (s: number, f: number, w = 1.6): Hole => ({ s, w, h0: f + 0.95, h1: f + 2.95, lights: 2, cross: true, ring: 0.26 })
  // the surrounds are stone, so give each plaster wall its own ring pass
  const plaster = (a: P2, b: P2, h0: number, h1: number, hs: Hole[]) => { facade(a, b, h0, h1, hs.map((h) => ({ ...h, ring: undefined })), pale); if (detail) for (const h of hs) if (h.ring) K.ring(wall, a, b, h, h.ring) }
  const gate = 5.9, S = (u: number) => 7.9 - u, N = (u: number) => u + 22.0, W = (v: number) => v + 23.0
  const rib = (a: P2, b: P2, at0: number[], h: number, t: number) => { if (detail) for (const s of at0) { const n = on(a, b); const q = n(s); void q; block(wall, a, b, s - 0.12, s + 0.12, 0, t, h - 0.32, h, { top: false }) } }
  const cc = [LV[0].c + 0.15, LV[1].c + 0.15, LV[2].c + 0.15]
  if (detail) {
  facade(B0, B1, COURT, cc[0], [dr(S(2.0), COURT), { s: S(-5.8), w: 1.8, h0: COURT + 0.02, h1: COURT + 2.9, head: 'round', fill: slate, d: 0.3, ring: 0.45 }, dr(S(-13.7), COURT)])
  plaster(B0, B1, F1, cc[1], [gw(S(5.6), F1), gw(S(2.0), F1), dr(S(-1.9), F1, 1.4), gw(S(-9.8), F1), dr(S(-13.7), F1), { ...dr(S(-5.8), F1, 1.6, 2.7), ring: 0.5 }])
  plaster(B0, B1, F2, cc[2], [eye(S(5.6), 15.6), eye(S(2.0), 15.6), eye(S(-1.9), 15.6), eye(S(-5.8), 15.6), eye(S(-9.8), 15.6), dr(S(-13.7), F2)])
  const vS = [-15.7, -11.8, -7.7, -3.4]
  facade(B1, B4, COURT, cc[0], [dr(W(-15.7), COURT), gw(W(-11.8), COURT, 1.5), dr(W(-7.7), COURT, 1.6), gw(W(-3.4), COURT, 1.8), { s: W(gate), w: 4.0, h0: COURT, h1: 7.9, head: 'round', through: true }, gw(W(10.8), COURT, 1.8), dr(W(15.0), COURT), gw(W(19.0), COURT, 1.3)])
  plaster(B1, B4, F1, cc[1], [...vS.map((v) => eye(W(v), 11.1)), dr(W(1.0), F1), gw(W(4.6), F1), gw(W(8.0), F1), dr(W(11.6), F1), gw(W(15.0), F1), dr(W(18.8), F1)])
  plaster(B1, wB(-1.3), F2, cc[2], [...vS.slice(0, 3).map((v) => eye(W(v), 15.6)), dr(W(-3.4), F2)])
  plaster(wB(8.6), B4, F2, cc[2], [gw(2.4, F2), dr(5.6, F2), gw(8.4, F2), dr(11.8, F2)])
  facade(B4, B5, COURT, cc[0], [gw(N(-13.2), COURT, 1.8), dr(N(-9.3), COURT, 1.5), { s: N(-4.9), w: 3.5, h0: COURT, h1: 7.9, head: 'round', through: true }])
  plaster(B4, B5, F1, cc[1], [dr(N(-16.4), F1), gw(N(-13.2), F1), gw(N(-9.2), F1), gw(N(-5.2), F1), gw(N(-1.2), F1), dr(N(2.8), F1)])
  plaster(B4, B5, F2, cc[2], [dr(N(-16.4), F2), eye(N(-13.2), 15.6), eye(N(-9.2), 15.6), eye(N(-5.2), 15.6), eye(N(-1.2), 15.6), dr(N(2.8), F2)])
  for (const h of cc) { rib(B0, B1, A.slice(1, 6).map((q) => S(q[0])), h, 2.45); if (h !== cc[2]) rib(B1, B4, A.slice(8, 16).map((q) => W(q[1])), h, 2.5); else { rib(B1, wB(-1.3), A.slice(8, 11).map((q) => W(q[1])), h, 2.5); rib(wB(8.6), B4, A.slice(14, 16).map((q) => q[1] - 8.6), h, 2.5) }; rib(B4, B5, A.slice(18, 22).map((q) => N(q[0])), h, 2.6) }
  // the galleries' east end, and the annexe's back in the northern one
  face(wall, [7.7, -21.3], [7.75, -24.0], COURT, EAVE); face(wall, [4.3, 22.2], [0.9, 22.6], COURT, 9.0); face(wall, [0.9, 22.6], [-3.2, 23.0], COURT, 9.0); face(wall, A[20], back[20], 7.0, cc[0])
  // open ends of the top gallery onto the terrace, and the walls above the terrace
  bay(0, 16.4, 17.75, EAVE, cc[2], wB(8.6), A[iN], [wB(8.6)[0], 9.15], [A[iN][0], 9.15]); bay(0, 16.4, 17.75, EAVE, cc[2], A[iS], wB(-1.3), [A[iS][0], -1.85], [wB(-1.3)[0], -1.85])
  // the corner piers beside the terrace are closed on both open sides
  for (const [x, v, f] of [[A[iN], 9.15, 1], [A[iS], -1.85, -1]] as [P2, number, number][]) { const u: P2 = [x[0], v], w: P2 = [x[0] - T, x[1]]; if (f > 0) { face(wall, x, u, 16.4, cc[2]); face(wall, w, x, 16.4, cc[2]) } else { face(wall, u, x, 16.4, cc[2]); face(wall, x, w, 16.4, cc[2]) } }
  } else { face(wall, A[20], A[21], COURT, F1); face(wall, wB(8.6), A[iN], F2, EAVE); face(wall, A[iS], wB(-1.3), F2, EAVE) }
  facade(W1, wB(8.6), 13.9, EAVE, [dr(9.4, 13.9)]); facade(wB(-1.3), W2, 13.9, EAVE, [dr(2.4, 13.9)])
  // the terrace: deck, box over the lift, railing to the square
  flat(wall, [W2, B2, B3, W1], 13.9); face(wall, B2, B3, F2, 13.9)
  balustrade(wall, [[-32.75, 8.5], [-32.65, -1.7]], 13.9, { post: 3.4 })
  { const q: P2[] = [[-27.9, -1.4], [-24.4, -1.4], [-24.6, 8.4], [-28.1, 8.4]]; for (let i = 0; i < 4; i++) facade(q[i], q[(i + 1) % 4], 13.9, 16.8, i % 2 ? Array.from({ length: detail ? 6 : 3 }, (_, k): Hole => ({ s: (k + 0.5) * 9.8 / (detail ? 6 : 3), w: detail ? 1.3 : 2.7, h0: 14.3, h1: 16.3, d: 0.12 })) : [], slate); flat(pale, q, 16.8); if (detail) band(slate, q, 0.2, -0.2, 16.8, 17.0, { closed: true }) }

  // ---- the two gate passages: vaults that climb with the floor to the court
  const passage = (a: P2, b: P2, n: P2, m: P2, w: number, h0: number, t0: number, t1: number, steps: number, skewB: P2, skewA: P2) => {
    void n; void m
    const K0 = detail ? 12 : 8, prof = (c: P2, t: number, d: P2) => Array.from({ length: K0 + 1 }, (_, i): V3 => { const x = Math.PI * i / K0; return P([c[0] + d[0] * w / 2 * Math.cos(x), c[1] + d[1] * w / 2 * Math.cos(x)], t - w / 2 + w / 2 * Math.sin(x)) })
    const A0 = prof(a, t0, skewA), B0 = prof(b, t1, skewB)
    const g = (c: P2, d: P2, s: number): P2 => [c[0] + d[0] * w / 2 * s, c[1] + d[1] * w / 2 * s]
    for (let i = 0; i < K0; i++) slate.quad(B0[i], A0[i], A0[i + 1], B0[i + 1])
    // side walls down to the floor
    const R0 = g(a, skewA, 1), R1 = g(b, skewB, 1), L0 = g(a, skewA, -1), L1 = g(b, skewB, -1)
    slate.quad(P(R0, -0.4), A0[0], B0[0], P(R1, -0.4)); slate.quad(P(L1, -0.4), B0[K0], A0[K0], P(L0, -0.4))
    // floor: a ramp, then the steps up to the court
    const s0 = 0.18, rise = COURT - h0, cR = (t: number) => at(R0, R1, t), cL = (t: number) => at(L0, L1, t)
    let h = h0, t = 0
    const run = (t2: number, h2: number) => { wall.quad(P(cR(t), h), P(cR(t2), h2), P(cL(t2), h2), P(cL(t), h)); t = t2; h = h2 }
    run(s0 + 0.12, h0 + (steps ? 0.15 : rise * 0.4))
    if (steps && detail) { const dh = (COURT - h) / steps, dt = 0.4 / steps; for (let k = 0; k < steps; k++) { wall.quad(P(cR(t), h), P(cR(t), h + dh), P(cL(t), h + dh), P(cL(t), h)); h += dh; run(t + dt, h) } } else run(steps ? 0.7 : 0.85, COURT)
    run(1, COURT)
  }
  { const a = on(NE, NW)(NARCH), b = detail ? on(B4, B5)(N(-4.9)) : at(A[19], A[20], 0.5), d = (x: P2, y: P2): P2 => { const l = dist(x, y); return [(y[0] - x[0]) / l, (y[1] - x[1]) / l] }
    passage(a, b, a, b, 3.5, 1.2, 6.6, 7.9, 10, detail ? d(B5, B4) : d(A[20], A[19]), d(NE, NW))
    const a2 = on(W1, W2)(4.5), b2 = detail ? on(B1, B4)(W(gate)) : at(A[12], A[13], 0.5), e = d(W1, W2)
    passage(a2, b2, a2, b2, 4.0, 2.7, 7.3, 7.9, 0, detail ? d(B4, B1) : d(A[13], A[12]), e) }

  // ---- roofs of the wings
  const oN: V3[] = [[5.6, 38.3, EAVE], [-33.7, 40.9, EAVE], [-33.5, 8.0, EAVE], [-18.1, 8.0, EAVE], [-18.45, 20.95, EAVE], [-15.1, 23.7, EAVE], [4.6, 21.8, EAVE]]
  const rN: V3[] = [[-3.0, 30.7, 26.6], [-26.3, 32.8, 26.6], [-26.0, 15.6, 26.6]]
  roof(slate, [[oN[0], oN[1], rN[1], rN[0]], [oN[1], oN[2], rN[2], rN[1]], [oN[2], oN[3], rN[2]], [oN[3], oN[4], rN[1], rN[2]], [oN[4], oN[5], rN[1]], [oN[5], oN[6], rN[0], rN[1]], [oN[6], oN[0], rN[0]]], [[...oN, oN[0]].slice(0, 7), [oN[6], oN[0]]])
  const oS: V3[] = [[-17.8, -1.1, EAVE], [-33.4, -1.1, EAVE], [-33.2, -34.6, EAVE], [10.9, -36.3, EAVE], [10.9, -28.3, EAVE + 0.01], [7.8, -20.9, EAVE], [-15.4, -19.7, EAVE], [-17.6, -17.4, EAVE]]
  const rS: V3[] = [[-24.9, -8.2, 26.4], [-24.4, -26.9, 26.4], [7.6, -28.5, 26.4]]
  // the west arm was relaid in red tile, the south wing keeps its brown
  roof(tile, [[oS[0], oS[1], rS[0]], [oS[1], oS[2], rS[1], rS[0]], [oS[6], oS[7], rS[1]], [oS[7], oS[0], rS[0], rS[1]]], [[oS[6], oS[7], oS[0], oS[1], oS[2]]])
  roof(slate, [[oS[2], oS[3], rS[2], rS[1]], [oS[3], oS[4], rS[2]], [oS[4], oS[5], rS[2]], [oS[5], oS[6], rS[1], rS[2]]], [[[-32.3, -34.64, EAVE], oS[3], oS[4], oS[5], oS[6]]])

  // stone dormer houses: the large corner ones and the small ones between
  const PE = 21.7
  const nAt = on(NE, NW), wAt = on(NW, W1), sAt = on(W2, SW)
  pavilion(nAt(30.2), NW, 7.5, EAVE - 0.4, PE, [2.6, 5.7], { back: true }); pavilion(NW, wAt(9.6), 7.5, EAVE - 0.4, PE, [2.4, 6.4], { back: true })
  pavilion(nAt(21.6), nAt(25.9), 6, EAVE - 0.4, PE, [2.15]); pavilion(nAt(11.5), nAt(15.9), 6, EAVE - 0.4, PE, [2.2])
  pavilion(nAt(0.05), nAt(7.2), 7.4, EAVE - 0.4, PE, [2.0, 5.2], { side: [2.0], skip: 1, back: true })
  pavilion(wAt(13.4), wAt(17.8), 6, EAVE - 0.4, PE, [2.2]); pavilion(wAt(23.2), wAt(31.85), 4.9, EAVE - 0.4, PE, [2.3, 6.2], { back: true, side: [2.4], skip: 2, rise: 2.7 })
  pavilion(sAt(0.05), sAt(8.6), 4.9, EAVE - 0.4, PE, [2.3, 6.2], { back: true, side: [2.4], skip: 1, rise: 2.7, part: tile }); pavilion(sAt(13.4), sAt(17.8), 6, EAVE - 0.4, PE, [2.2], { part: tile }); pavilion(sAt(23.6), sAt(27.6), 6, EAVE - 0.4, PE, [1.6], { part: tile })
  { const a = A[iN], b = A[iN + 2]; pavilion(a, b, 6.6, EAVE - 0.15, 22.2, [2.2, 6.2], { back: true, side: [2.0, 4.8], skip: 1, rise: 3.2 }) }
  { const a = A[iS - 2], b = A[iS]; pavilion(a, b, 6.6, EAVE - 0.15, 22.2, [2.2, 6.4], { back: true, side: [2.0, 4.8], skip: 2, rise: 3.2, part: tile }) }
  { const c = on(SW, SE); pavilion(c(36.9), SE, 6.5, EAVE - 0.4, PE + 0.4, [3.1], { side: [3.2], skip: 2, back: true }) }
  // shed dormers
  const s1 = 0.92, sD = (u: number, n: P2, v: number, up: number, part = slate) => shed(part, [u, v], EAVE + up, n, 1.6, 1.75, s1, { back: 0.32 })
  for (const u of [-24.6, -20.2, -15.8, 0.8]) sD(u, [-0.04, -1], -34.0 - (u + 32.7) * 0.0395 + 0.7, 1.15)
  for (const u of [-13.8, -9.2, -4.2, 0.6]) sD(u, [0.045, 1], -20.7 - (u + 7.9) * 0.05 - 1.2, 1.5)
  for (const u of [-15.0, -10.8, -6.3]) sD(u, [-0.1, -1], 23.7 - (u + 15.1) * 0.095 + 1.2, 1.5)
  for (const v of [-14.6, -12.2]) sD(-18.0 - 1.2, [1, 0.03], v, 1.5, tile)

  // ---- stair turrets in the court corners
  for (const [c, r, e, top] of [[[-20.3, 26.4], 2.35, 23.9, 26.4], [[-19.9, -22.3], 2.5, 25.2, 27.4]] as [P2, number, number, number][]) {
    turned(wall, c, [[r, detail ? COURT : EAVE - 1], [r, e]], detail ? 20 : 9)
    turned(copper, c, detail ? [[r - 0.4, e - 0.02], [r + 0.38, e - 0.02], [r + 0.38, e + 0.1], [r * 0.5, (e + top) / 2 + 0.1], [0.12, top]] : [[r - 0.4, e], [r + 0.38, e], [0.12, top]], detail ? 20 : 9, { cap: true })
    if (detail) for (const t of [-0.9, 0.35, 1.2]) for (const h of [e - 1.9, e - 4.3]) { const a = c[0] < -20 ? -t : t, n: P2 = [Math.cos(a), Math.sin(a)], q: P2 = [c[0] + n[0] * r, c[1] + n[1] * r]; block(glass, [q[0] + n[1] * 0.35, q[1] - n[0] * 0.35], [q[0] - n[1] * 0.35, q[1] + n[0] * 0.35], 0, 0.7, -0.2, 0.05, h, h + 0.8) }
  }
  { // clock on the southern turret, looking into the court, and its finial
    const c: P2 = [-19.9, -22.3], n: P2 = [Math.cos(0.8), Math.sin(0.8)], t: P2 = [-n[1], n[0]], f = (s: number, d: number): P2 => [c[0] + n[0] * d + t[0] * s, c[1] + n[1] * d + t[1] * s]
    const a = f(-0.85, 2.62), b = f(0.85, 2.62)
    block(wall, a, b, 0, 1.7, -0.6, 0, 21.9, 24.6)
    const cc2 = on(a, b), R = 0.72, q = detail ? 16 : 8
    for (let i = 0; i < q; i++) { const x = i / q * 2 * Math.PI, y = (i + 1) / q * 2 * Math.PI; slate.tri(P(cc2(0.85, 0.07), 23.1), P(cc2(0.85 + R * Math.cos(x), 0.07), 23.1 + R * Math.sin(x)), P(cc2(0.85 + R * Math.cos(y), 0.07), 23.1 + R * Math.sin(y))) }
    if (detail) { K.ringArc(pale, a, b, 0.85, 23.1, R + 0.1, 0, Math.PI * 2, 0, 0.14, 0.12, 16); block(pale, a, b, 0.81, 0.89, 0.07, 0.14, 23.1, 23.65); block(pale, a, b, 0.5, 0.85, 0.07, 0.14, 23.06, 23.14); block(wall, a, b, -0.12, 1.82, -0.5, 0.14, 24.6, 24.75) }
    if (detail) { turned(copper, c, [[0.12, 27.35], [0.1, 27.9], [0.3, 28.1], [0.3, 28.3], [0.08, 28.5], [0.05, 29.6]], 6, { cap: true }); turned(copper, [-20.3, 26.4], [[0.12, 26.35], [0.05, 27.2]], 6, { cap: true }) } else turned(copper, c, [[0.16, 27.35], [0.12, 29.6]], 4, { cap: true })
  }

  // ---- the three round towers, built of upright facets that carry their windows
  const tower = (c: P2, r: number, n: number, foot: number, eave: number, tipH: number, ledges: number[], rows: [number, number, number, boolean?][], every: number, phase: number, keep: (t: number) => boolean, facets: number, over: number, part = slate) => {
    const R = r / Math.cos(Math.PI / n), v = (i: number): P2 => { const t = phase + (i - 0.5) / n * 2 * Math.PI; return [c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)] }
    const from = wall.pos.length
    for (let i = 0; i < n; i++) {
      const a = v(i), b = v(i + 1), t = phase + i / n * 2 * Math.PI, l = dist(a, b)
      facade(a, b, foot, eave, i % every === 0 && keep(t) ? rows.filter((w) => detail || w[2] > 0.95).map(([h0, h1, w, two]): Hole => ({ s: l / 2, w: Math.min(w, l - 0.12), h0, h1, lights: two ? 2 : 1, cross: h1 - h0 > 1.3, d: 0.3, head: two && detail ? 'seg' : 'flat', rise: 0.18 })) : [])
    }
    roundWall(wall, from, c, R)
    for (const h of ledges) turned(slate, c, detail ? [[r - 0.1, h - 0.28], [r + 0.3, h - 0.02], [r + 0.3, h + 0.16], [r - 0.1, h + 0.3]] : [[r - 0.05, h - 0.3], [r + 0.3, h], [r - 0.05, h + 0.3]], n, { smooth: false })
    // the eaves are round, the tile planes flat: an octagon grows out of the circle
    const f = Math.PI / facets, oct = (t: number, q: number) => { const x = ((t % (2 * f)) + 2 * f) % (2 * f) - f; return q * Math.cos(f) / Math.cos(x) * 1.03 }
    const e = r + over, rise = tipH - eave, ringAt = (k: number, i: number): V3 => { const t = phase + (i - 0.5) / n * 2 * Math.PI, q = k === 0 ? e : facets ? oct(t, e * 0.8) : e * 0.8; return P([c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)], k === 0 ? eave : eave + rise * (0.2 - 0.045)) }
    for (let i = 0; i < n; i++) {
      part.quad(ringAt(0, i), ringAt(0, i + 1), ringAt(1, i + 1), ringAt(1, i)); part.tri(ringAt(1, i), ringAt(1, i + 1), P(c, tipH))
      const a = ringAt(0, i), b = ringAt(0, i + 1), d = 0.24, lo = (q: V3): V3 => [q[0], q[1], q[2] - d]
      part.quad(lo(a), lo(b), b, a)
      const ia = P([c[0] + (a[0] - c[0]) * (r - 0.3) / e, c[1] + (a[1] - c[1]) * (r - 0.3) / e], eave - d), ib = P([c[0] + (b[0] - c[0]) * (r - 0.3) / e, c[1] + (b[1] - c[1]) * (r - 0.3) / e], eave - d)
      part.quad(ia, ib, lo(b), lo(a))
    }
    turned(copper, c, detail ? [[0.24, tipH - 0.35], [0.14, tipH + 0.4], [0.07, tipH + 1.4]] : [[0.24, tipH - 0.35], [0.1, tipH + 1.3]], detail ? 8 : 4, { cap: true })
  }
  const seN = detail ? 24 : 16, D45 = Math.PI / 4
  tower([32.5, -30.1], 8.35, seN, FOOT, 30.6, 39.4, [12.6, 23.3], [[8.2, 10.1, 1.3], [14.3, 17.2, 1.55, true], [19.4, 21.9, 1.55, true], [25.0, 26.9, 1.55, true], [28.4, 29.6, 0.8]], seN / 8, D45 / 2, (t) => { const x = ((t + Math.PI) % (2 * Math.PI)) - Math.PI; return x < 1.35 && x > -2.6 }, 8, 0.75)
  tower([27.3, 26.6], 7.25, seN, FOOT, 30.3, 37.4, [11.3, 22.6], [[3.4, 5.2, 0.85], [8.3, 9.9, 0.9], [12.9, 15.4, 1.42, true], [18.4, 21.0, 1.42, true], [24.2, 25.9, 1.35, true], [28.0, 29.3, 0.8]], seN / 8, D45 / 2, (t) => { const x = ((t + Math.PI) % (2 * Math.PI)) - Math.PI; return x > -0.3 && x < 2.5 }, 8, 0.7)
  tower([-32.3, -33.7], 4.95, 16, FOOT, 24.7, 32.6, detail ? [19.4, 22.35] : [22.35], [[7.8, 9.6, 1.4, true], [12.0, 14.2, 1.8, true], [15.9, 18.0, 1.8, true], [20.1, 21.6, 1.8, true], [23.0, 24.1, 1.0]], 2, D45 / 2 + Math.PI, (t) => { const x = ((t % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); return x > 2.2 && x < 5.6 }, 16, 0.65, tile)
  { const n: P2 = [-0.92, 0.39]; shed(tile, [-32.3 + n[0] * 3.5, -33.7 + n[1] * 3.5], 26.9, n, 1.1, 1.3, 1.45, { back: 0.5 }) }

  // ---- the chapel polygon: traceried stone, a timber-framed storey, a copper bell roof
  { const c: P2 = [-6.35, -35.35], ap = 4.1, R = ap / Math.cos(Math.PI / 8), v = (i: number, q = R): P2 => { const t = -Math.PI / 2 + (i - 0.5) * Math.PI / 4; return [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)] }
    const poly = Array.from({ length: 8 }, (_, i) => v(i))
    for (let i = 0; i < 8; i++) {
      const a = v(i), b = v(i + 1), l = dist(a, b), st = i === 0 || i === 1 || i === 7
      facade(a, b, FOOT, 21.6, st ? [{ s: l / 2, w: 1.5, h0: 5.3, h1: 11.6, head: 'round', d: 0.6, lights: 2, tracery: true }, { s: l / 2, w: 1.35, h0: 14.0, h1: 16.4, head: 'seg', rise: 0.2, d: 0.35, cross: true }, { ...pair(l / 2, 19.7, 20.9, 1.8), low: false }, ...(i ? [] : vents([l / 2], 1.2))] : i === 2 || i === 6 ? [{ ...pair(l / 2, 19.7, 20.9, 1.8), low: false }] : [])
      facade(a, b, 21.6, 25.9, [{ s: l / 2, w: 1.7, h0: 23.0, h1: 24.4, lights: 2, d: 0.14, barPart: pale }], pale)
      if (detail) { for (const s of [0.09, 0.78, l - 0.78, l - 0.09]) block(copper, a, b, s - 0.08, s + 0.08, 0, 0.06, 21.7, 25.7, { top: false, bottom: false }); block(copper, a, b, 0.17, l - 0.17, 0, 0.065, 22.65, 22.82); block(copper, a, b, 0.17, l - 0.17, 0, 0.065, 24.55, 24.72) }
    }
    const L = [...poly].map((q): P2 => q)
    band(wall, L, 0.14, 0, 4.0, 4.25, { closed: true, inner: false }); band(wall, L, 0.2, 0, 17.9, 18.25, { closed: true, inner: false }); band(slate, L, 0.16, 0, 21.45, 21.7, { closed: true, inner: false })
    turned(copper, c, detail ? [[R - 0.3, 25.88], [R + 0.55, 25.88], [R + 0.55, 26.05], [R - 0.15, 26.5], [R - 0.75, 27.6], [R - 1.8, 28.7], [1.2, 29.35], [0.18, 29.9]] : [[R - 0.3, 25.88], [R + 0.55, 25.88], [R - 0.15, 26.5], [R - 1.6, 28.6], [0.18, 29.9]], 8, { smooth: false, phase: Math.PI / 8 })
    turned(copper, c, detail ? [[0.16, 29.8], [0.14, 30.3], [0.42, 30.55], [0.48, 30.85], [0.3, 31.2], [0.09, 31.3], [0.07, 34.2]] : [[0.16, 29.8], [0.48, 30.8], [0.1, 31.3], [0.1, 34.2]], detail ? 8 : 4, { cap: true })
    block(copper, [c[0] - 0.7, c[1] + 0.05], [c[0] + 0.7, c[1] + 0.05], 0, 1.4, 0, 0.12, 33.2, 33.35, { back: true })
    // the link back to the wing roof
    const q: P2[] = [[-8.2, -32.2], [-4.5, -32.2], [-4.5, -27.5], [-8.2, -27.5]]; for (const i of [1, 3]) face(pale, q[i], q[(i + 1) % 4], 20, 25.35); roof(copper, [[[-8.6, -27.4, 25.3], [-8.6, -32, 25.3], [-6.35, -32, 26.25], [-6.35, -27.4, 26.25]], [[-4.1, -32, 25.3], [-4.1, -27.4, 25.3], [-6.35, -27.4, 26.25], [-6.35, -32, 26.25]]], [[[-8.6, -27.4, 25.3], [-8.6, -32, 25.3]], [[-4.1, -32, 25.3], [-4.1, -27.4, 25.3]]], 0.2, 0.5, true); copper.tri(P([-4.1, -27.4], 25.3), P([-8.6, -27.4], 25.3), P([-6.35, -27.4], 26.25)) }

  // ---- the Duernitz: outer walls, counter-clockwise
  const EV = 23.4, EG = 26.4
  const D: P2[] = [[6.0, -28.7], [24.8, -28.4], [31.0, -22.2], [29.4, 0.6], [28.2, 19.5], [27.6, 28.3], [20.4, 28.7], [3.4, 29.6], [4.2, 10.0], [4.9, -4.1], [6.6, -4.3], [7.4, -14.1], [7.9, -21.8], [5.8, -21.9]]
  const big = (s: number, h0: number, h1: number, w = 2.4, lights = 2): Hole => ({ s, w, h0, h1, lights, cross: true })
  const lancet = (s: number): Hole => ({ s, w: 1.5, h0: 6.6, h1: 10.8, head: 'point', d: 0.7 })
  facade(D[0], D[1], FOOT, EG, [6.6, 10.6, 14.4].flatMap((s) => [big(s, 14.2, 17.2), big(s, 19.8, 22.6)]).concat([lancet(8.2), lancet(13.6), big(9.0, 24.1, 25.5, 1.5), { s: 7.2, w: 1.5, h0: 0.3, h1: 2.6, fill: slate, low: false }]))
  face(wall, D[1], D[2], FOOT, EG)
  facade(D[2], D[3], FOOT, EV, [6.0, 9.6, 13.2, 16.8, 20.4].flatMap((s) => [big(s, 14.2, 17.2), big(s, 19.8, 22.6)]).concat([6.6, 13.2, 19.8].map(lancet)))
  facade(D[3], D[4], FOOT, EV, [big(1.6, 14.2, 17.2, 1.2, 1), big(1.6, 19.8, 22.6, 1.2, 1), big(11.8, 14.2, 17.2), big(11.8, 19.8, 22.6)])
  face(wall, D[4], D[5], FOOT, EG)
  facade(D[5], D[6], FOOT, EG); facade(D[6], D[7], FOOT, EG, [2.6, 9.4, 14.4].flatMap((s) => [big(s, 14.2, 17.2, 2.0), big(s, 19.8, 22.6, 2.0), big(s, 23.9, 25.4, 1.8)]).concat([lancet(12.0)]))
  facade(D[7], D[8], COURT - 1, EV, [8.6, 11.9, 15.6].flatMap((s) => [big(s, 14.0, 17.1), big(s, 20.0, 23.0)]).concat([{ s: 13.8, w: 1.4, h0: 8.92, h1: 11.4, fill: slate, d: 0.4 }]))
  face(wall, D[8], D[9], COURT - 1, EV)
  face(wall, D[9], D[10], COURT - 1, EV); facade(D[10], D[11], COURT - 1, EV, [2.6, 7.0].flatMap((s) => [big(s, 14.0, 17.1), big(s, 20.0, 23.0)]).concat([{ s: 6.6, w: 2.0, h0: COURT + 0.05, h1: 7.6, head: 'seg', fill: slate, d: 0.5 }]))
  facade(D[11], D[12], COURT - 1, EV, [2.0].flatMap((s) => [big(s, 14.0, 17.1), big(s, 20.0, 23.0)]).concat([{ s: 3.4, w: 1.4, h0: COURT + 0.05, h1: 7.0, fill: slate }]))
  face(wall, D[12], D[13], EAVE - 1, EG); face(wall, D[13], D[0], EAVE - 1, EG)
  // roof: steep hipped main body, cross wings to the court at both ends
  const R1: V3 = [16.6, 19.4, 37.1], R2: V3 = [19.5, -20.3, 37.1]
  const w0: V3 = [3.25, 23.3, EV], wm: V3 = [3.8, 9.9, EV], wn: V3 = [6.1, -4.3, EV], wo: V3 = [6.9, -14.1, EV], w1: V3 = [7.3, -22.0, EV], n0: V3 = [8.6, 29.75, EG], n1: V3 = [28, 28.7, EG], s0: V3 = [9.8, -29.05, EG], s2: V3 = [25.0, -28.8, EG], e0: V3 = [31.45, -22.2, EV], e1: V3 = [28.55, 20.5, EV]
  roof(tile, [[n1, n0, R1], [[3.95, 23.3, EV + 0.65], w0, R1, n0], [w0, wm, R1], [wm, wn, R2, R1], [wn, wo, R2], [wo, w1, R2], [w1, s0, R2], [s0, s2, R2], [s2, e0, R2], [e0, e1, R1, R2], [e1, n1, R1]], [[w0, wm, wn, wo, w1], [s0, s2, e0, e1, n1, n0]])
  for (const [e, f] of [[w0, 1], [w1, -1]] as [V3, number][]) { // the boxed eaves' ends beside the cross gables
    const q = [[e[0], EV], [e[0], EV - 0.24], [e[0] + 0.5, EV - 0.24], [e[0] + 0.5, EV + 0.42]].map(([u, h]): V3 => P([u, e[1]], h)), r = f > 0 ? q : [...q].reverse()
    tile.quad(r[0], r[3], r[2], r[1]) }
  const cross = (a: P2, b: P2, v0: number, v1: number, u1: number, dip = 0) => { // gable a-b faces the court
    const m = at(a, b, 0.5), g = 0.4, q = 30.5, sg = 1
    const A0: V3 = [a[0] + 0.3, v0 + g * sg, EG], B0: V3 = [b[0] + 0.3, v1 - g * sg, EG]
    roof(tile, [[A0, [u1, v0 + g, EG], [u1, m[1], q - dip], [m[0] + 0.3, m[1], q]].reverse() as V3[], [B0, [u1, v1 - g, EG], [u1, m[1], q - dip], [m[0] + 0.3, m[1], q]] as V3[]], [[[u1, v0 + g, EG], A0], [B0, [u1, v1 - g, EG]]], 0.24, 0.9, true)
    tile.tri(P([A0[0], A0[1]], EG), P([B0[0], B0[1]], EG), P([m[0] + 0.3, m[1]], q)); if (dip) tile.tri(P([u1, v0 + g - 2.2], EG), P([u1, v0 + g], EG), P([u1, v0 + g - 2.2], EG + 2.2 * (q - dip - EG) / (v0 + g - m[1])))
    void sg
    const l = dist(a, b), c = l / 2
    facade(a, b, F1, EG, [pair(c, 24.3, 25.7, 1.7), pair(c, 19.9, 22.0, 1.7)])
    scroll(a, b, EG, l, 4.9, -0.45, 0.1, [pair(c, 27.2, 28.4, 1.4)])
  }
  /** A Renaissance scrolled gable: stepped shoulders, a concave sweep, a round cap. */
  function scroll(a: P2, b: P2, h: number, l: number, H: number, d0: number, d1: number, wins: Hole[] = []) {
    const c = l / 2, k = detail ? 5 : 3, right: [number, number][] = [[l, h], [l, h + H * 0.2], [l - c * 0.12, h + H * 0.24]]
    for (let i = 0; i <= k; i++) { const t = i / k * Math.PI / 2; right.push([l - c * 0.14 - (c * 0.42) * Math.sin(t), h + H * 0.26 + H * 0.38 * (1 - Math.cos(t))]) }
    const r = c * 0.36, y = h + H - r; for (let i = 0; i <= k; i++) { const t = i / k * Math.PI / 2; right.push([c + r * Math.cos(t), y + r * Math.sin(t)]) }
    const left = right.slice(0, -1).reverse().map(([s, q]): [number, number] => [l - s, q])
    slabV(wall, a, b, ([[0, h], ...right, ...left] as [number, number][]).filter((q, i, z) => !(i === z.length - 1 && q[0] === 0 && q[1] === h)), d0, d1, copper)
    for (const w of wins) K.panel(glass, a, b, w, 4, d1 + 0.07)
    if (detail) for (const w of wins) { K.ring(wall, a, b, w, 0.12, 0.24); block(wall, a, b, w.s - 0.08, w.s + 0.08, d1 + 0.07, d1 + 0.16, w.h0, w.h1) }
  }
  face(wall, [3.72, 23.2], [11.5, 23.0], EV - 1, EG); face(wall, [11.5, -21.7], [5.8, -21.9], EV - 1, EG)
  cross([3.4, 29.6], [3.72, 23.2], 29.5, 23.2, 14, 1.4); cross([5.8, -21.9], [6.0, -28.7], -21.9, -28.6, 15)
  // small tile dormers in staggered rows
  const uE = (v: number, up: number) => 30.0 - 0.068 * (v + 0) + 0.45 - up / 1.12, uW = (v: number, up: number) => (v > -4.2 ? 4.4 - 0.044 * v : v > -14.1 ? 6.1 + (-4.2 - v) * 0.087 : 6.9 + (-14.1 - v) * 0.053) + up / 1.07
  const rowsE: [number, number[]][] = [[2.6, [-12.6, -6.2, 0.2, 12.2]], [6.0, [-15.8, -9.4, -3.0, 3.4]], [9.4, detail ? [-12.6, -6.2, 0.2, 6.6, 13.0] : [-9.4, 0.2, 9.8]]]
  for (const [up, vs] of rowsE) for (const v of vs) shed(tile, [uE(v, up) - 0.05, v], EV + up, [1, 0.07], 1.2, 1.0, 1.12, { back: 0.5 })
  for (const [up, vs] of [[2.6, [-13.0, -8.4, 13.0, 17.0]], [6.4, [-15.4, -10.8, 11.4, 15.6]]] as [number, number[]][]) for (const v of vs) shed(tile, [uW(v, up) + 0.05, v], EV + up, [-1, -0.07], 1.2, 1.0, 1.12, { back: 0.5 })

  // gabled bays on the terrace: over the southern one tile, the northern one with its two-arched porch
  const bayTower = (a: P2, b: P2, depth: number, eave: number, H: number, holes: Hole[], porch = 0) => {
    const l = dist(a, b), c = on(a, b), h0 = 13.0
    if (porch) { // columns and two round arches carry the bay
      const n = detail ? 8 : 6, w = (l - 0.9) / 2
      facade(a, b, h0, eave, [{ s: 0.3 + w / 2, w, h0, h1: porch, head: 'round', through: true }, { s: l - 0.3 - w / 2, w, h0, h1: porch, head: 'round', through: true }, ...holes]); void n
      for (const s of [0.3 + w / 2, l - 0.3 - w / 2]) { const o: Hole = { s, w, h0, h1: porch, head: 'round' }, r: [number, number][] = [[s + w / 2, h0], ...arch(o, w > 3 ? (detail ? 12 : 8) : detail ? 8 : 4), [s - w / 2, h0]]; for (let i = 0; i < r.length - 1; i++) wall.quad(P(c(r[i][0]), r[i][1]), P(c(r[i + 1][0]), r[i + 1][1]), P(c(r[i + 1][0], -1.6), r[i + 1][1]), P(c(r[i][0], -1.6), r[i][1])); K.panel(slate, a, b, o, detail ? 8 : 4, -1.6) }
      if (detail) { band(wall, [c(l * 0.2, 0.0), c(l * 0.2, 0.9), c(l * 0.8, 0.9), c(l * 0.8, 0)].reverse(), 0, -0.12, porch + 0.7, porch + 1.6); block(wall, a, b, l * 0.2, l * 0.8, 0, 0.9, porch + 0.5, porch + 0.7) }
    } else facade(a, b, h0, eave, holes)
    face(wall, b, c(l, -depth), h0, eave); face(wall, c(0, -depth), a, h0, eave)
    scroll(a, b, eave, l, H, -0.45, 0.08, [{ s: l / 2, w: 0.9, h0: eave + 0.9, h1: eave + 2.0 }])
    const q = eave + H * 0.62, e = 0.35, v = (s: number, d: number, h: number): V3 => [...c(s, d), h] as V3
    roof(tile, [[v(l + e, -0.2, eave), v(l + e, -9, eave), v(l / 2, -9, q), v(l / 2, -0.2, q)], [v(-e, -9, eave), v(-e, -0.2, eave), v(l / 2, -0.2, q), v(l / 2, -9, q)]], [[v(l + e, -0.2, eave), v(l + e, -9, eave)], [v(-e, -9, eave), v(-e, -0.2, eave)]], 0.2, 0.5, true)
    tile.tri(P(c(-e, -0.2), eave), P(c(l + e, -0.2), eave), P(c(l / 2, -0.2), q))
  }
  bayTower([32.4, 4.2], [31.9, 9.2], 6.4, 26.6, 4.2, [{ s: 2.5, w: 1.1, h0: 14.4, h1: 16.6, cross: true, low: false }, { s: 2.5, w: 1.1, h0: 19.8, h1: 22.2, cross: true }])
  bayTower([32.7, 16.6], [32.2, 21.9], 7.4, 27.0, 4.6, [{ s: 2.65, w: 1.5, h0: 18.2, h1: 21.2, lights: 2, d: 0.3 }, big(2.65, 23.8, 26.0, 1.8)], 16.6)

  // ---- the terrace block ("Archiv") in front, and the low walls of the old moat
  { const t: P2[] = [[27.5, 0.55], [39.6, 1.4], [37.8, 24.9], [27.0, 24.4]], TE = 13.0
    const w1 = (s: number): Hole => ({ s, w: 1.25, h0: 5.8, h1: 8.5, cross: true }), eyeT = (s: number): Hole => ({ s, w: 0.9, h0: 10.4, h1: 11.3, head: 'oval', d: 0.3, low: false })
    facade(t[0], t[1], FOOT, TE, [w1(5.5), w1(9.1), eyeT(7.3), { s: 7.1, w: 0.9, h0: 1.0, h1: 2.1, low: false }])
    facade(t[1], t[2], FOOT, TE, [{ ...w1(3.2), w: 2.3, lights: 2 }, ...[7.6, 11.4, 15.2, 19.2].map(w1), ...[3.0, 6.8, 10.6, 14.4, 18.2].map(eyeT), { s: 3.4, w: 1.4, h0: 0.15, h1: 2.4, fill: slate, d: 0.35, ring: detail ? 0.2 : undefined }, ...[7.6, 11.4, 15.2, 19.2].map((s): Hole => ({ s, w: 1.0, h0: 0.8, h1: 1.9, low: false }))])
    facade(t[2], t[3], FOOT, TE)
    flat(wall, t, TE)
    for (const [h, d] of [[4.7, 0.16], [9.6, 0.3]]) band(wall, t.slice(0, 3), d, 0, h, h + 0.3, { inner: false })
    band(wall, t.slice(0, 3), 0.32, -0.3, TE - 0.05, TE + 0.16)
    balustrade(wall, offset([t[0], t[1], t[2], [35, 24.75]], -0.18), TE + 0.16, { post: 2.9 })
    // walls of the moat: east, south and north feet
    const low = (p: P2[], h: number, doors: Hole[] = []) => { for (let i = 0; i < p.length - 1; i++) facade(p[i], p[i + 1], FOOT, h, i === 0 && p.length === 2 ? doors : []); const A1 = p, B1 = offset(p, -3.2); for (let i = 0; i < p.length - 1; i++) wall.quad(P(A1[i], h), P(A1[i + 1], h), P(B1[i + 1], h), P(B1[i], h)); band(wall, p, 0.12, -0.4, h, h + 0.35) }
    low([[33.6, -22.6], [31.9, 0.75]], 4.7)
    low([[10.4, -30.9], [24.7, -31.1]], 5.1, [{ s: 3.0, w: 1.6, h0: 0.35, h1: 2.6, fill: slate, low: false }, { s: 9.6, w: 1.6, h0: 0.35, h1: 2.6, fill: slate, low: false }, { s: 2.2, w: 0.7, h0: 3.3, h1: 4.1, low: false }, { s: 8.0, w: 0.7, h0: 3.3, h1: 4.1, low: false }])
    low([[21.4, 31.0], [4.9, 32.0]], 4.8)
    // stair bay with a lean copper roof on the north wall
    const q: P2[] = [[16.6, 30.4], [13.4, 30.6], [13.3, 28.0], [16.5, 27.9]]; for (const i of [0, 1, 3]) facade(q[i], q[(i + 1) % 4], 0, 18.4, i ? [] : [{ s: 1.6, w: 0.9, h0: 15.4, h1: 17.2, low: false }, { s: 1.6, w: 0.9, h0: 10.4, h1: 12.2, low: false }])
    roof(copper, [[[16.61, 30.7, 18.4], [13.39, 30.9, 18.4], [13.29, 28.5, 20.2], [16.51, 28.3, 20.2]]], [[[16.61, 30.7, 18.4], [13.39, 30.9, 18.4]]], 0.2, 0.5, true); wall.tri(P([16.6, 30.4], 18.4), P([16.5, 28.3], 20.1), P([16.5, 28.3], 18.4)); wall.tri(P([13.4, 30.6], 18.4), P([13.3, 28.5], 18.4), P([13.3, 28.5], 20.1)) }

  // ---- court side: the low annexe with its walkway, and the tall stair block
  { const q: P2[] = [[-3.2, 23.0], [-4.2, 9.6], [-1.0, 9.75], [4.3, 10]]
    facade(q[0], q[1], COURT, 9.0, [2.6, 5.9, 9.2].map((s): Hole => ({ s, w: 1.3, h0: 5.9, h1: 7.3, lights: 1, cross: true, low: false }))); facade(q[1], q[2], COURT, 9.0, [{ s: 1.6, w: 1.1, h0: 5.7, h1: 7.5 }])
    flat(wall, [[-4.2, 9.6], [4.3, 10], [4.3, 22.2], [0.9, 22.6], [-3.2, 23.0]], 9.0)
    band(wall, [[-3.237, 22.5], [-4.2, 9.6], [-0.9, 9.75]], 0, -0.4, 9.0, 9.9, { bottom: false, ends: true })
    const t: P2[] = [[-1.0, 9.8], [0.2, -4.4], [6.6, -4.1], [6.0, 10.0]], TT = 26.3, lv: [number, number][] = [[10.4, 12.2], [14.6, 16.3], [19.2, 20.9], [23.6, 25.2]]
    const wins = (ss: number[]) => ss.flatMap((s) => lv.map(([h0, h1]) => pair(s, h0, h1, 1.6)))
    facade(t[0], t[1], COURT, TT, [...wins([2.2, 5.4, 8.8, 12.0]), ...[5.4, 8.8, 12.0].map((s) => pair(s, 5.8, 7.4, 1.6)), { s: 1.9, w: 2.4, h0: COURT + 0.03, h1: 8.0, head: 'round', d: 0.8, fill: slate, ring: 0.4 }])
    facade(t[1], t[2], COURT, TT, [...wins([2.6]), pair(2.6, 5.8, 7.4, 1.6)]); facade(t[3], t[0], COURT, TT, wins([2.4])); face(wall, t[2], t[3], EV - 1, TT)
    flat(wall, t, TT)
    if (detail) band(wall, t, 0.18, 0, TT - 0.3, TT, { closed: true, inner: false })
    balustrade(wall, [t[3], t[0], t[1], t[2]].map((p, i): P2 => offset([t[3], t[0], t[1], t[2]], -0.16)[i]), TT, { H: 1.2, post: 2.4 })
    // the tiled lift house behind it
    const z: P2[] = [[6.0, 7.2], [6.4, -2.2], [16, -2.0], [15.8, 7.4]], EL = 31.0, RL = 35.6, m: P2 = [6.2, 2.5]
    face(tile, z[0], z[1], TT - 3, EL); face(tile, z[1], z[2], EV, EL); face(tile, z[3], z[0], EV, EL); tile.tri(P(z[0], EL), P(z[1], EL), P(m, RL))
    roof(tile, [[[6.1, -2.55, EL], [16, -2.35, EL], [16, 2.6, RL], [5.9, 2.5, RL]], [[15.8, 7.75, EL], [5.7, 7.55, EL], [5.9, 2.5, RL], [16, 2.6, RL]]], [[[6.1, -2.55, EL], [16, -2.35, EL]], [[15.8, 7.75, EL], [5.7, 7.55, EL]]], 0.2, 0.5, true)
    tile.tri(P([5.7, 7.55], EL), P([6.1, -2.55], EL), P([5.9, 2.5], RL)); tile.quad(P([6.4, -2.2], EL - 0.2), P([6.1, -2.55], EL - 0.2), P([5.7, 7.55], EL - 0.2), P([6.0, 7.2], EL - 0.2)); face(tile, [5.7, 7.55], [6.1, -2.55], EL - 0.2, EL)
    block(tile, [6.6, 4.2], [6.7, 0.8], 0, 3.4, -1.3, 0, RL - 2, 36.6, { back: true, bottom: false }); block(wall, [6.6, 4.2], [6.7, 0.8], -0.12, 3.52, -1.42, 0.12, 36.6, 36.85, { back: true }) }

  return writeGlb('stuttgart-altes-schloss', [
    { part: wall, material: finish('schloss-sandstone', 0xcdbb98) },
    { part: pale, material: finish('trim', 0xf0e8d8) },
    { part: tile, material: finish('schloss-red-tile', 0xbd7157) },
    { part: slate, material: finish('schloss-brown-tile', 0x8d7264) },
    { part: glass, material: PALETTE.window },
    { part: copper, material: finish('schloss-copper', 0x9cc2b0) },
  ])
}

if (import.meta.main) for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-altes-schloss${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
