/**
 * Johanneskirche, Stuttgart-West: neo-Gothic basilica on a spit in the Feuersee
 * (Christian Friedrich von Leins, 1864-76); the spire was not rebuilt after the war.
 *
 *   bun generators/stuttgart-johanneskirche.ts
 *     -> models/stuttgart-johanneskirche.glb and .detail.glb
 *
 * Frame: anchor 9.164569, 48.773323, bearing 334: y (model north) runs along the
 * nave to the tower front on Gutenbergstrasse, x across it; the choir (-y) faces
 * the lake. The plan is mirrored about x = 0. Heights h are metres above the
 * street (274.4 m a.s.l.); LIFT turns them into y. The map's terrain is flat
 * under the church and falls to the lake 6 m or more outside it, on all sides.
 * Walls and openings come from makeKit in generators/stuttgart-altes-schloss.ts.
 *
 * Sources
 * - OSM (ODbL): way/24475575, traced buttress by buttress, and its parts.
 * - DOM1, DGM1, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *   Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "St John's Church, Stuttgart (15643365584).jpg", Filip Maljković from Pancevo, Serbia, CC BY-SA 2.0
 *   "Turm der Johanneskirche am Feuersee.jpg", Stfp, CC BY-SA 3.0
 *   "Johanneskirche Stuttgart Portal.jpg", Laserlicht, CC BY-SA 4.0
 *   "Evang. Johanneskirche Stuttgart, von der Johannesstraße aus gesehen.JPG", Bear62, CC BY 3.0
 *   "20170503 Stuttgart - Johanneskirche NO-Fassade.jpg", Zinnmann, CC BY-SA 4.0
 *   "Stuttgart dom1.JPG", LeonSiPL, CC BY-SA 3.0 de
 *   "Stuttgart dom2.JPG", LeonSiPL, CC BY-SA 3.0 de
 *   "Stuttgart - West - Johanneskirche - Ansicht von SSW im Mai (1).jpg", Roman Eisele, CC BY-SA 4.0
 *   "Stuttgart - West - Johanneskirche - Ansicht von OSO mit See quer.jpg", Roman Eisele, CC BY-SA 4.0
 *   "Johanneskirche Stuttgart Außenansicht.jpg", Laserlicht, CC BY-SA 4.0
 *   "Johanneskirche Stuttgart Gotische Verzierung.jpg", Laserlicht, CC BY-SA 4.0
 *   "Stuttgart - West - Johanneskirche - Chorschluss - Maßwerk-Fenster über östl. Eingang.jpg", Roman Eisele, CC BY-SA 4.0
 *   "Johanneskirche Night.jpg", Elkabubi, CC BY-SA 3.0
 *   "Johanneskirche am Feuersee - panoramio.jpg", qwesy qwesy, CC BY 3.0
 *
 * Measured: the plan (OSM); tower platform 40.3 m, nave ridge 27 and eaves 20.3,
 * transept ridge 23.7, aisles 14, choir ring 7, choir roof 21.5 (DOM1). The
 * octagon stands 2 m further north than OSM's part: DOM1 and the front photos agree.
 * The tower front (portals, gables, windows, gallery, bell openings) is scaled from
 * the frontal photo (15643365584) with a camera fitted to the tower's known sizes.
 * From photos: parapet top 41.5, every sill, arch and gablet height, the bell
 * stage, pinnacles, turrets, tracery (drawn as bold bars), colours.
 * Estimated: depths of recesses and reveals, the bell frame's thickness.
 * Mirrored: one half is built and reflected, so small differences between the
 * sides are lost. No photo shows the transepts' short returns towards the
 * tower: they stay plain.
 * Left out: scaffolding on the choir gable and netting (works of 2024), rain
 * pipes, the railing round the church, notice cases, the war memorial figure.
 * Night: floodlit from below ("Johanneskirche Night.jpg", 2011, and
 * the panoramio photo of 2016); only the shading of the light is estimated.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, type Hole, type P2 } from './stuttgart-altes-schloss'

type Win = Hole & { n?: number } // n: the lights of its tracery
const LIFT = 0.45, FOOT = -LIFT

function build(detail: boolean) {
  const wall = new Part(), tile = new Part(), copper = new Part(), glass = new Part(), door = new Part(), metal = new Part()
  const K = makeKit(detail, LIFT, { wall, pale: wall, glass })
  const { P, dist, at, on, out, face, flat, offset, block, arch, outline, panel, facade, ringArc, ring, turned, roof, slabV } = K
  const band: typeof K.band = (p, path, d1, d0, h0, h1, o) => { if (detail || d1 > 0.3 || p !== wall || h0 > 30) K.band(p, path, d1, d0, h0, h1, o) } // the low model has no thin mouldings
  const poly = (p: Part, v: V3[]) => { const L = (q: V3): V3 => [q[0], q[1], q[2] + LIFT]; for (let i = 1; i < v.length - 1; i++) p.tri(L(v[0]), L(v[i]), L(v[i + 1])) }
  const ngon = (c: P2, ap: number, n = 8, ph = Math.PI / 8): P2[] => Array.from({ length: n }, (_, i): P2 => { const t = ph + (i - 1) * 2 * Math.PI / n, r = ap / Math.cos(Math.PI / n); return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] })
  const SIDES: (1 | -1)[] = [1, -1], Q2 = Math.SQRT1_2
  /** The wall run p-q of the +x half, or its mirror image, still walked counter-clockwise. */
  const M = (e: 1 | -1, p: P2, q: P2): [P2, P2] => e > 0 ? [p, q] : [[-q[0], q[1]], [-p[0], p[1]]]
  const MF = (e: 1 | -1, p: P2, q: P2, h0: number, h1: number, holes: Win[] = [], part = wall) => { const [a, b] = M(e, p, q), l = dist(p, q); facade(a, b, h0, h1, holes.map((o: Win): Win => e > 0 ? o : { ...o, s: l - o.s }), part); for (const o of holes) if (o.head === 'point' && !o.through) trace(a, b, e > 0 ? o : { ...o, s: l - o.s }) }
  /** A traceried pointed window: rise of the arch 0.95 of its width. */
  const win = (s: number, h0: number, h1: number, w: number, n = 3): Win => ({ s, w, h0, h1, head: 'point', rise: w * 0.86, d: 0.5, n })
  /** A flat bar bent to a circle's arc, d off the wall: tracery inside a recess, where its sides never show. */
  const bar = (a: P2, b: P2, s: number, h: number, R: number, t0: number, t1: number, d: number, w: number, n: number, p = wall) => { const c = on(a, b), V = (t: number, r: number) => P(c(s + r * Math.cos(t), d), h + r * Math.sin(t)); for (let i = 0; i < n; i++) { const x = t0 + (t1 - t0) * i / n, y = t0 + (t1 - t0) * (i + 1) / n; p.quad(V(x, R), V(y, R), V(y, R - w), V(x, R - w)) } }
  /** The window's tracery: round-headed lights under an oculus, as bold bars at the depth of the glass. */
  const trace = (a: P2, b: P2, o: Win) => { if (!detail || (o.n ?? 1) < 2) return; const L = o.n ?? 1, w = o.w / L, sp = o.h1 - (o.rise ?? 1), D = -(o.d ?? 0.5), R = o.w * 0.25
    for (let k = 1; k < L; k++) block(wall, a, b, o.s - o.w / 2 + w * k - 0.07, o.s - o.w / 2 + w * k + 0.07, D, D + 0.12, o.h0, sp - 0.1, { top: false, bottom: false })
    for (let k = 0; k < L; k++) bar(a, b, o.s - o.w / 2 + w * (k + 0.5), sp - 0.15, w / 2, 0, Math.PI, D + 0.12, 0.13, 4)
    bar(a, b, o.s, Math.min(o.h1 - R * 1.75, sp + w * 0.4 + R), R, 0, Math.PI * 2, D + 0.12, 0.13, 8) }
  const string = (path: P2[], h: number, d = 0.16, t = 0.28, closed = false) => detail && band(wall, path, d, 0, h - t / 2, h + t / 2, { closed, inner: false })

  /** A buttress off a wall at c along n: stages [reach, top] with sloped caps; `tip` adds a pinnacle that high. */
  const pier = (c: P2, n: P2, hw: number, stages: [number, number][], base: number, tip = 0) => {
    const t: P2 = [-n[1], n[0]], q = (s: number, d: number): P2 => [c[0] + t[0] * s + n[0] * d, c[1] + t[1] * s + n[1] * d]
    const st = detail ? stages : [[stages[0][0], stages[stages.length - 1][1]] as [number, number]]
    let h = base
    st.forEach(([r, top]: [number, number], i: number) => {
      const nx = i < st.length - 1 ? st[i + 1][0] : tip ? r - 0.1 : 0, sl = Math.max(0.12, (r - nx) * 1.1)
      const a = q(hw, r), b = q(-hw, r), c0 = q(hw, -0.5), c1 = q(-hw, -0.5), e0 = q(hw, nx), e1 = q(-hw, nx)
      face(wall, b, a, h, top); face(wall, a, c0, h, top); face(wall, c1, b, h, top)
      wall.quad(P(b, top), P(a, top), P(e0, top + sl), P(e1, top + sl)); wall.tri(P(a, top), P(e0, top), P(e0, top + sl)); wall.tri(P(e1, top), P(b, top), P(e1, top + sl))
      if (nx === 0) { face(wall, e0, e1, top, top + sl); wall.quad(P(e1, top), P(e0, top), P(c0, top), P(c1, top)); face(wall, c0, c1, top - 0.8, top) }
      else { face(wall, e0, c0, top, top + sl); face(wall, c1, e1, top, top + sl); if (i === st.length - 1) { wall.quad(P(e1, top + sl), P(e0, top + sl), P(c0, top + sl), P(c1, top + sl)); face(wall, c0, c1, top > 13.2 && top < 18 ? 13.2 : top - 1.2, top + sl) } }
      h = top + sl
    })
    if (tip) pinnacle(q(0, st[st.length - 1][0] / 2 - 0.2), h - 0.05, Math.min(hw * 0.8, 0.42), tip, Math.atan2(n[1], n[0]), true)
  }
  /** A slender stone pinnacle: shaft, gablet, crocketed spire and finial; foot at h, H high, half width w. */
  const pinnacle = (c: P2, h: number, w: number, H: number, ph = 0, onPier = false) => {
    const y = (f: number) => h + H * f, k = Math.SQRT2 * w
    if (!detail && onPier) { turned(wall, c, [[k * 1.15, h], [0, y(1)]], 4, { phase: ph + Math.PI / 4 }); return }
    turned(wall, c, !detail ? [[k, h], [k, y(0.38)], [0, y(1)]] : w < 0.15 ? [[k, h], [k, y(0.4)], [0, y(1)]] : w < 0.34 ? [[k, h], [k, y(0.4)], [k * 0.34, y(0.85)], [k * 0.75, y(0.91)], [0, y(1)]] : [[k, h], [k, y(0.35)], [k * 1.3, y(0.37)], [k * 0.72, y(0.47)], [k * 0.2, y(0.87)], [k * 0.62, y(0.93)], [0, y(1)]], 4, { base: true, phase: ph + Math.PI / 4 })
  }
  /** The leafy cross on top of a gable. */
  const bloom = (c: P2, h: number, k = 1, ph = 0) => { if (detail) turned(wall, c, [[0.13 * k, h - 0.3], [0.12 * k, h + 0.32 * k], [0.4 * k, h + 0.62 * k], [0.12 * k, h + 0.84 * k], [0.0, h + 1.3 * k]], 4, { phase: ph, base: true }); else turned(wall, c, [[0.16 * k, h - 0.3], [0.3 * k, h + 0.6 * k], [0.0, h + 1.3 * k]], 4, { phase: ph, base: true }) }

  /** A gablet over a pointed window: a triangular slab with the arch cut out of its foot, free-standing above the wall. */
  const wimperg = (a: P2, b: P2, o: Hole, hw: number, ha: number, d1 = 0.28, d0 = -0.12, eye = 0.3, fin = 0.75, crockets = true, front = false) => {
    if (!detail && !front) { const c = on(a, b), base = o.h1 - (o.rise ?? 1), h = o.h1 - 0.25, k = hw * (ha - h) / (ha - base); slabV(wall, c(o.s - k), c(o.s + k), [[0, h], [2 * k, h], [k, ha]], d0, d1); return }
    const c = on(a, b), g = 0.13, rise = o.rise ?? 1, base = o.h1 - rise, q: Hole = { ...o, w: o.w + 2 * g, h1: o.h1 + g * 1.4, rise: rise + g * 1.4 }, T = (x: number) => ha - (ha - base) * Math.abs(x) / hw
    const A = arch(q, detail ? 6 : q.w > 4 ? 8 : 4).map(([s, h]: [number, number]): [number, number] => [s - o.s, h]).reverse(), L: [number, number][] = [[-hw, base], ...A, [hw, base]], V = (x: number, h: number, d: number) => P(c(o.s + x, d), h)
    for (let i = 0; i < L.length - 1; i++) {
      const [x0, y0] = L[i], [x1, y1] = L[i + 1]
      if (x1 - x0 > 1e-6) wall.quad(V(x0, y0, d1), V(x1, y1, d1), V(x1, T(x1), d1), V(x0, T(x0), d1))
      wall.quad(V(x0, y0, d0), V(x1, y1, d0), V(x1, y1, d1), V(x0, y0, d1))
    }
    { const y = o.h1 + 0.12, f = (ha - y) / (ha - base); wall.tri(V(hw * f, y, d0), V(-hw * f, y, d0), V(0, ha, d0)) } // its back, over the wall top
    for (const e of [-1, 1]) { const u = [V(e * hw, base, d0), V(e * hw, base, d1), V(0, ha, d1), V(0, ha, d0)]; if (e > 0) wall.quad(u[1], u[0], u[3], u[2]); else wall.quad(u[0], u[1], u[2], u[3]) }
    { // a raised coping, crockets and the eye
      const w = front ? 0.24 : 0.17, sl = Math.hypot(hw, ha - base), nx = (ha - base) / sl, ny = hw / sl
      slabV(wall, c(o.s - 1, 0), c(o.s + 1, 0), [[1 - hw, base], [1, ha - w * 1.6], [1 + hw, base], [1 + hw + nx * w, base + ny * w], [1, ha + w * 1.2], [1 - hw - nx * w, base + ny * w]], d0 - 0.05, d1 + (front ? 0.16 : 0.1))
      if (eye && detail) { bar(a, b, o.s, o.h1 + (ha - o.h1) * 0.36, eye + 0.06, 0, Math.PI * 2, d1 + 0.12, 0.12, 8); disc(glass, a, b, o.s, o.h1 + (ha - o.h1) * 0.36, eye - 0.08, d1 + 0.06, 6) }
      if (crockets && detail) { const n = Math.max(2, Math.round(sl / 1.25)); for (const e of [-1, 1]) for (let k = 1; k < n; k++) { const x = e * hw * (1 - k / n), h = base + (ha - base) * k / n; turned(wall, c(o.s + x + e * nx * 0.2, (d0 + d1) / 2), [[0.19, h + 0.1], [0.0, h + 0.44]], 3, { base: true }) } }
    }
    if (fin) bloom(c(o.s, (d0 + d1) / 2), ha + (detail ? 0.12 : 0), fin, Math.atan2(b[1] - a[1], b[0] - a[0]))
  }
  /** An upright disc on a wall. */
  const disc = (p: Part, a: P2, b: P2, s: number, h: number, R: number, d: number, n: number) => { const c = on(a, b), V = (t: number) => P(c(s + R * Math.cos(t), d), h + R * Math.sin(t)); for (let i = 0; i < n; i++) p.tri(P(c(s, d), h), V(i / n * 2 * Math.PI), V((i + 1) / n * 2 * Math.PI)) }
  /** A gable wall face over the run a-b: from h0 up to sloped edges, leaving out the box of the opening o. */
  const gableFace = (a: P2, b: P2, o: Hole | null, h0: number, hs: number, ha: number) => {
    const l = dist(a, b), c = on(a, b), T = (s: number) => hs + (ha - hs) * (1 - Math.abs(2 * s / l - 1)), xs = [0, ...(o ? [o.s - o.w / 2] : []), l / 2, ...(o ? [o.s + o.w / 2] : []), l]
    for (let i = 0; i < xs.length - 1; i++) { const [x, y] = [xs[i], xs[i + 1]], m = (x + y) / 2, h = o && Math.abs(m - o.s) < o.w / 2 ? o.h1 : h0; wall.quad(P(c(x), h), P(c(y), h), P(c(y), T(y)), P(c(x), T(x))) }
    if (o) facade(c(o.s - o.w / 2), c(o.s + o.w / 2), o.h0, o.h1, [{ ...o, s: o.w / 2 }])
  }
  /** The splayed jambs and arch between a wide opening O in the wall and the narrower I at depth D: stepped orders, one slope in the low model. */
  const splay = (a: P2, b: P2, O: Hole, I: Hole, D: number, n: number, m: number, sill = true) => {
    const c = on(a, b), N = detail ? n : 1, mix = (x: number, y: number, f: number) => x + (y - x) * f
    const at = (f: number): [number, number][] => outline({ s: O.s, w: mix(O.w, I.w, f), h0: mix(O.h0, I.h0, f), h1: mix(O.h1, I.h1, f), head: 'point', rise: mix(O.rise ?? 1, I.rise ?? 1, f) }, m)
    const strip = (A: [number, number][], da: number, B: [number, number][], db: number) => { // smooth along the curve, creased at the foot and the apex
      const m = A.length, z = [0, 0], V = (q: [number, number], d: number) => P(c(q[0], d), q[1]), F = A.map((_: [number, number], i: number) => { const j = (i + 1) % m; return [V(A[i], da), V(A[j], da), V(B[j], db), V(B[i], db)] })
      const N = F.map(([p, q, r]: V3[]): V3 => { const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], k = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / k, n[1] / k, n[2] / k] })
      const mid = (i: number, j: number): V3 => { const u = N[i], v = N[(j + m) % m]; if (u[0] * v[0] + u[1] * v[1] + u[2] * v[2] < 0.72) return u; const n = [u[0] + v[0], u[1] + v[1], u[2] + v[2]], k = Math.hypot(n[0], n[1], n[2]); return [n[0] / k, n[1] / k, n[2] / k] }
      for (let i = sill ? 0 : 1; i < m; i++) { const f = F[i], x = mid(i, i - 1), y = mid(i, i + 1); wall.tri(f[0], f[1], f[2], z, z, z, [x, y, y]); wall.tri(f[0], f[2], f[3], z, z, z, [x, y, x]) }
    }
    if (!detail) { strip(at(0), 0, at(1), -D); return }
    for (let k = 0; k < N; k++) { const A = at(k / N), B = at((k + 1) / N), x = -D * (k + 0.35) / N, y = -D * (k + 1) / N; strip(A, -D * k / N, A, x); strip(A, x, B, y) }
  }
  /** A pointed doorway cut into the plane a-b: nested orders, door leaves, a traceried tympanum. */
  const portal = (a: P2, b: P2, s: number, w: number, hd: number, h1: number, rise: number, dep: number, post = false, ir = 0.62) => {
    const c = on(a, b), o: Hole = { s, w, h0: 0.25, h1, head: 'point', rise }, D = -dep
    const back: [P2, P2] = [c(s - w / 2 - 0.05, D), c(s + w / 2 + 0.05, D)], m = w / 2 + 0.05, iw = w * ir
    facade(back[0], back[1], 0.25, h1 + 0.02, [{ s: m, w: iw, h0: 0.25, h1: hd, d: 0.22, fill: door }, { s: m, w: iw, h0: hd + 0.25, h1: hd + 0.25 + (h1 - hd) * 0.62, head: 'point', rise: (h1 - hd) * 0.6, d: 0.22 }])
    flat(wall, [back[0], c(s - w / 2 - 0.05, 0), c(s + w / 2 + 0.05, 0), back[1]], 0.25)
    if (!detail) splay(a, b, o, { s, w: iw + 0.1, h0: 0.25, h1: hd + 0.3 + (h1 - hd) * 0.62, head: 'point', rise: (h1 - hd) * 0.6 }, dep, 1, w > 3 ? 8 : 4, false)
    if (detail) {
      const n = w > 4 ? 4 : w > 2.9 ? 3 : 2; for (let k = 0; k < n; k++) { const f = (k + 0.6) / n, ww = w - (w - iw) * f * 0.92, r = rise * (1 - 0.3 * f), hh = h1 - (h1 - hd - 0.25 - (h1 - hd) * 0.62) * f * 0.92, d = D * (k + 1) / (n + 0.6)
        const A = arch({ s, w: ww, h0: 0.25, h1: hh, head: 'point', rise: r }, 6), t = 0.13, B = arch({ s, w: ww + 2 * t, h0: 0.25, h1: hh + t * 1.3, head: 'point', rise: r + t * 1.3 }, 6), N = A.length, G = (z: [number, number], e: number) => P(c(z[0], e), z[1])
        for (let i = 0; i < N - 1; i++) { wall.quad(G(B[i], d), G(B[i + 1], d), G(A[i + 1], d), G(A[i], d)); wall.quad(G(A[i], d - 0.16), G(A[i], d), G(A[i + 1], d), G(A[i + 1], d - 0.16)); wall.quad(G(B[i], d), G(B[i], d - 0.16), G(B[i + 1], d - 0.16), G(B[i + 1], d)) }
        for (const e of [-1, 1]) turned(wall, c(s + e * (ww / 2 + t / 2), d - 0.08), [[0.09, 0.25], [0.09, hh - r - 0.25], [0.16, hh - r + 0.04]], 5, { cap: true }) }
      const e0 = back, R = iw * 0.19, yc = hd + 0.25 + (h1 - hd) * 0.2
      for (const [x, y] of [[-R * 1.05, yc], [R * 1.05, yc], [0, yc + R * 1.75]]) ringArc(wall, e0[0], e0[1], m + x, y, R, 0, Math.PI * 2, -0.22, -0.1, 0.1, 6)
      block(wall, e0[0], e0[1], m - 0.03 - (post ? 0.16 : 0), m + 0.03 + (post ? 0.16 : 0), -0.22, post ? 0.1 : -0.14, 0.25, hd)
      if (post) { const p = c(s, D + 0.28); turned(wall, p, [[0.14, 1.65], [0.25, 1.9], [0.24, 2.3], [0.17, 2.95], [0.07, 3.2], [0.13, 3.38], [0.04, 3.58]], 6, { base: true, cap: true }) } // the figure on the middle post
      if (w > 2) for (const h of [0.25 + hd * 0.18, hd * 0.75]) for (const e of [-1, 1]) block(metal, e0[0], e0[1], m + e * iw * 0.29 - iw * 0.15, m + e * iw * 0.29 + iw * 0.15, -0.22, -0.155, h, h + 0.09) // strap hinges
    }
  }
  /** An octagonal stone turret: shaft, open lantern of eight posts, gablets and a spire. */
  const turret = (c: P2, ap: number, h0: number, hs: number, hl: number, tip: number, slits: number[] = []) => {
    const q = ngon(c, ap), n = 8
    for (let i = 0; i < n; i++) facade(q[i], q[(i + 1) % n], h0, hs, slits.length && i % 2 ? slits.map((h: number, k: number): Hole => ({ s: dist(q[0], q[1]) / 2, w: 0.42, h0: h + (i % 4) * 0.45, h1: h + (i % 4) * 0.45 + 1.0 + k * 0, d: 0.2, low: false })) : [])
    turned(wall, c, detail ? [[ap * 1.08, hs - 0.35], [ap * 1.28, hs - 0.1], [ap * 1.28, hs + 0.05]] : [[ap * 1.08, hs - 0.3], [ap * 1.28, hs + 0.05]], n, { smooth: false, phase: Math.PI / 8, cap: true })
    const pr = ap * 0.98
    for (let i = 0; i < n; i++) { const t = Math.PI / 8 + i * Math.PI / 4, p: P2 = [c[0] + pr * Math.cos(t), c[1] + pr * Math.sin(t)]; if (!detail && i % 2) continue; turned(wall, p, [[detail ? 0.17 : 0.3, hs], [detail ? 0.17 : 0.3, hl]], 4, { phase: t }) }
    const r = ngon(c, ap * 1.0), H = 0.9
    turned(wall, c, !detail ? [[0, hl - 0.02], [ap * 1.15, hl - 0.02], [0, tip]] : [[0, hl - 0.02], [ap * 1.2, hl - 0.02], [ap * 1.2, hl + 0.3], [ap * 0.95, hl + 0.45], [ap * 0.86, hl + (tip - hl) * 0.22], [ap * 0.42, hl + (tip - hl) * 0.62], ...(detail ? [[ap * 0.14, hl + (tip - hl) * 0.8], [ap * 0.36, hl + (tip - hl) * 0.87], [ap * 0.12, hl + (tip - hl) * 0.93]] as [number, number][] : []), [0.03, tip]], n, { smooth: false, phase: Math.PI / 8 })
    if (detail) for (let i = 0; i < n; i++) { const a = r[i], b = r[(i + 1) % n], l = dist(a, b); slabV(wall, a, b, [[0.02, hl - 0.2], [l - 0.02, hl - 0.2], [l / 2, hl + H + 0.45]], 0.02, 0.24); const t = Math.PI / 8 + (i - 1) * Math.PI / 4; turned(wall, [c[0] + (pr + 0.24) * Math.cos(t), c[1] + (pr + 0.24) * Math.sin(t)], [[0.17, hl - 0.25], [0.17, hl + 0.5], [0.0, hl + 1.65]], 4, { base: true, phase: t }) }
  }
  /** An arcaded parapet between posts. */
  const parapet = (path: P2[], h: number, H = 1) => {
    if (!detail) { for (let i = 0; i < path.length - 1; i++) face(wall, path[i], path[i + 1], h, h + H); for (let i = path.length - 1; i > 0; i--) face(wall, path[i], path[i - 1], h, h + H); return }
    band(wall, path, 0.12, -0.12, h, h + 0.14, { bottom: false, ends: false }); band(wall, path, 0.15, -0.15, h + H - 0.2, h + H)
    for (let i = 0; i < path.length - 1; i++) { const a = path[i], b = path[i + 1], l = dist(a, b), n = Math.max(2, Math.round(l / 1.05)), t = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 4; for (let k = 0; k <= n; k++) turned(wall, on(a, b)(0.1 + (l - 0.2) * k / n), [[0.1, h + 0.12], [0.1, h + H - 0.18]], 3, { phase: t }) }
  }

  // ======== nave, clerestory and the great roof
  const NX = 5.15, AX = 8.7, TX = 12.77, YE = -16.8, YT = 15.1, YF = 23.9, EN = 20.3, RN = 27.0
  const A1 = 14.0 /* aisle walls */, bays = [6.85, 10.95, 15.0]
  for (const e of SIDES) {
    MF(e, [NX, YE], [NX, YT], 13.4, EN, [-14.3, -9.55, 2.85, 6.9, 10.95].map((y: number) => win(y - YE, 15.6, 19.6, 1.9)))
    if (detail) for (const y of [-12, -7.1, 0.5, 4.9, 8.95, 12.2]) { const [a, b] = M(e, [NX, y - 0.3], [NX, y + 0.3]); block(wall, a, b, 0, 0.6, 0, 0.2, 14, EN - 0.3) }
    const [a, b] = M(e, [NX, YE], [NX, YT]); band(wall, [a, b], 0.22, 0, EN - 0.55, EN - 0.2, { inner: false })
  }
  const sN = (RN - EN) / NX, ov = 0.5, eE = EN - ov * sN * 0.6
  const pe = (x: number, y: number, h: number): V3 => [x, y, h]
  roof(tile, [[pe(NX + ov, YE + 0.3, eE), pe(NX + ov, YT, eE), pe(0, YT, RN), pe(0, YE + 0.3, RN)], [pe(-NX - ov, YT, eE), pe(-NX - ov, YE + 0.3, eE), pe(0, YE + 0.3, RN), pe(0, YT, RN)]], [[pe(NX + ov, YE + 0.3, eE), pe(NX + ov, YT, eE)], [pe(-NX - ov, YT, eE), pe(-NX - ov, YE + 0.3, eE)]], 0.2, ov)
  poly(wall, [pe(-NX - ov, YT, eE - 0.2), pe(0, YT, eE - 0.2), pe(0, YT, RN), pe(-NX - ov, YT, eE)].reverse()); poly(wall, [pe(0, YT, eE - 0.2), pe(NX + ov, YT, eE - 0.2), pe(NX + ov, YT, eE), pe(0, YT, RN)].reverse())
  face(wall, [NX, YT], [-NX, YT], 13.4, eE)
  // the east gable: rosette, coping, cross, and a stout pier at each corner
  { const a: P2 = [-NX, YE], b: P2 = [NX, YE], n: Hole | null = null
    face(wall, a, b, 7, EN - 0.6); gableFace(a, b, n, EN - 0.6, EN - 0.1, RN + 0.1)
    slabV(wall, a, b, [[-0.3, EN - 0.5], [NX, RN - 0.2], [2 * NX + 0.3, EN - 0.5], [2 * NX + 0.3, EN + 0.3], [NX, RN + 0.6], [-0.3, EN + 0.3]], -0.45, 0.14, copper)
    disc(glass, a, b, NX, 23.0, 0.95, 0.06, detail ? 16 : 8)
    if (detail) ringArc(wall, a, b, NX, 23.0, 1.2, 0, Math.PI * 2, 0, 0.16, 0.26, 16)
    if (detail) for (let k = 0; k < 6; k++) { const t = Math.PI / 6 + k * Math.PI / 3; bar(a, b, NX + 0.55 * Math.cos(t), 23 + 0.55 * Math.sin(t), 0.35, 0, Math.PI * 2, 0.125, 0.09, 6) }
    turned(wall, [0, YE - 0.1], [[0.24, RN + 0.4], [0.16, RN + 1.0], [0.1, RN + 1.2], [0.1, RN + 2.5]], 4, { smooth: false, cap: true, phase: Math.PI / 4 }); block(wall, [-0.55, YE - 0.1], [0.55, YE - 0.1], 0, 1.1, -0.1, 0.1, RN + 1.75, RN + 1.97, { back: true })
    for (const e of SIDES) { const c: P2 = [e * (NX + 0.1), YE - 0.1], sq = ngon(c, 0.85, 4, Math.PI / 4)
      for (let i = 0; i < 4; i++) face(wall, sq[i], sq[(i + 1) % 4], 7, 20.9)
      band(wall, sq, 0.2, 0, 20.6, 20.95, { closed: true, inner: false }); flat(wall, detail ? offset(sq, 0.2, true) : sq, detail ? 20.95 : 20.9)
      turned(wall, c, [[0.46, 20.9], [0.36, 25.8], [0.52, 25.95], [0.52, 26.25], [0.26, 26.8], [0, 27.1]], 8, { smooth: false, phase: Math.PI / 8 })
      for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) if (detail || x === e) pinnacle([c[0] + x * 0.6, c[1] + y * 0.6], 20.85, 0.2, 4.4)
    } }

  // ======== aisles
  const lowWin = (s: number): Hole => win(s, 2.7, 5.6, 1.7, 2), upWin = (s: number): Hole => win(s, 7.4, 13.2, 2.3)
  const YR = 17.5 // where the front bay begins
  for (const e of SIDES) {
    const y0 = 5.3, s = (y: number) => y - y0
    MF(e, [AX, y0], [AX, YR], FOOT, A1, bays.flatMap((y: number) => [lowWin(s(y + 0.05)), upWin(s(y + 0.05))]))
    const [a, b] = M(e, [AX, y0], [AX, YR]), l = dist(a, b)
    for (const y of bays) wimperg(a, b, upWin(e > 0 ? s(y + 0.05) : l - s(y + 0.05)), 1.62, 15.6)
    const joints = [5.55, 8.98, 13.07, 17.1]
    for (let i = 0; i < 3; i++) { const [c, d] = M(e, [AX - 0.16, joints[i] + 0.4], [AX - 0.16, joints[i + 1] - 0.4]); parapet([c, d], A1 - 0.02, 0.95) }
    band(wall, [a, b], 0.2, 0, A1 - 0.42, A1 - 0.08, { inner: false }); string([a, b], 6.5); band(wall, [a, b], 0.14, 0, FOOT, 1.0, { inner: false, bottom: false })
    flat(wall, e > 0 ? [[AX - 0.7, y0], [AX, y0], [AX, YR], [AX - 0.7, YR]] : [[-AX, y0], [-AX + 0.7, y0], [-AX + 0.7, YR], [-AX, YR]], A1)
    for (const y of [8.98, 13.07]) pier([e * AX, y], [e, 0], 0.52, [[1.05, 6.4], [0.85, 10.6], [0.7, 13.6]], FOOT, 4.4)
    // the aisle roof, tiled and flat, running in under the transept's flank roof
    const Rt = (x: number, y: number, h: number): V3 => [e * x, y, h], fl = (v: V3[]) => e > 0 ? v : [...v].reverse()
    poly(tile, fl([Rt(AX - 0.45, 0.2, 13.95), Rt(AX - 0.45, YR, 13.95), Rt(NX - 0.05, YR, 14.75), Rt(NX - 0.05, 0.2, 14.75)]))
    // the choir aisle's one bay, up to the stair turret
    MF(e, [AX, YE], [AX, -12.05], FOOT, A1, [lowWin(2.95), upWin(2.95)]); { const [a, b] = M(e, [AX, YE], [AX, -12.05]); wimperg(a, b, upWin(e > 0 ? 2.95 : 4.75 - 2.95), 1.62, 15.6); string([a, b], 6.5); band(wall, [a, b], 0.2, 0, A1 - 0.42, A1 - 0.08, { inner: false }); band(wall, [a, b], 0.14, 0, FOOT, 1.0, { inner: false, bottom: false }); parapet(offset([a, b], -0.16), A1 - 0.02, 0.95) }
    flat(wall, e > 0 ? [[AX - 0.7, YE], [AX, YE], [AX, -12.05], [AX - 0.7, -12.05]] : [[-AX, YE], [-AX + 0.7, YE], [-AX + 0.7, -12.05], [-AX, -12.05]], A1)
    poly(tile, fl([Rt(AX - 0.45, YE + 0.2, 13.95), Rt(AX - 0.45, -6.9, 13.95), Rt(NX - 0.05, -6.9, 14.75), Rt(NX - 0.05, YE + 0.2, 14.75)]))
    // its end wall towards the water: a tall window under a raked arcade, like the front's
    { const p: P2 = [NX, YE], q: P2 = [AX, YE]; MF(e, p, q, 7, 13.6, [win(1.95, 8.2, 12.9, 1.8)]); const [a, b] = M(e, p, q), l = dist(a, b), r = e > 0 ? [[0, 13.6], [l, 13.6], [l, 14.1], [0, 16.4]] : [[0, 13.6], [l, 13.6], [l, 16.4], [0, 14.1]]
      slabV(wall, a, b, r as [number, number][], -0.35, 0.002); if (detail) rake(a, b, e > 0 ? 0 : l, e > 0 ? l : 0, 16.4, 14.1, 5) }
  }
  /** A balustrade climbing a gable line, from (s0, y0) to (s1, y1) on the wall a-b. */
  function rake(a: P2, b: P2, s0: number, s1: number, y0: number, y1: number, n: number) {
    const lo = s0 < s1 ? [s0, y0, s1, y1] : [s1, y1, s0, y0], f = (d: number, t: number): [number, number][] => [[lo[0], lo[1] + d], [lo[2], lo[3] + d], [lo[2], lo[3] + d + t], [lo[0], lo[1] + d + t]]
    if (!detail) { slabV(wall, a, b, f(-0.05, 1.05), -0.28, 0); return }
    slabV(wall, a, b, f(-0.05, 0.2), -0.42, 0.14); slabV(wall, a, b, f(0.8, 0.24), -0.4, 0.12)
    for (let k = 0; k <= n * 2; k++) { const t = k / (n * 2), s = s0 + (s1 - s0) * (0.04 + 0.92 * t), h = y0 + (y1 - y0) * (0.04 + 0.92 * t), w = k % 2 ? 0.07 : 0.1; block(wall, a, b, s - w, s + w, -0.3, 0, h + 0.05, h + 0.92, { back: true, top: false, bottom: false }) }
  }

  // ======== transepts: a great gable between two lower flanks
  for (const e of SIDES) {
    const G0 = -6.7, G1 = -0.05, F0 = -12.05, F1 = 5.3, ES = 17.9, RT = 23.7, gm = (G0 + G1) / 2, GL = G1 - G0
    for (const [y0, y1] of [[F0, G0], [G1, F1]] as P2[]) {
      const l = y1 - y0, sw = y0 < G0 ? l / 2 + 0.1 : l / 2 + 0.05
      MF(e, [TX, y0], [TX, y1], FOOT, A1, [lowWin(sw), upWin(sw)])
      const [a, b] = M(e, [TX, y0], [TX, y1]); wimperg(a, b, upWin(e > 0 ? sw : l - sw), 1.62, 15.8)
      string([a, b], 6.5); band(wall, [a, b], 0.2, 0, A1 - 0.42, A1 - 0.08, { inner: false }); band(wall, [a, b], 0.14, 0, FOOT, 1.0, { inner: false, bottom: false }); parapet(offset([a, b], -0.16), A1 - 0.02, 0.95)
    }
    // returns to the aisles, the front one with a narrow window
    MF(e, [TX, F1], [AX, F1], FOOT, A1); MF(e, [AX, F0], [TX, F0], FOOT, A1, [upWin(1.85)]); { const [a, b] = M(e, [AX, F0], [TX, F0]); wimperg(a, b, upWin(e > 0 ? 1.85 : TX - AX - 1.85), 1.6, 15.7) }
    for (const [p, q] of [[[TX, F1], [AX, F1]], [[AX, F0], [TX, F0]]] as [P2, P2][]) { const [a, b] = M(e, p, q); string([a, b], 6.5); band(wall, [a, b], 0.2, 0, A1 - 0.42, A1 - 0.08, { inner: false }); if (detail) parapet(offset([a, b], -0.16), A1 - 0.02, 0.95) }
    // flank roofs, falling away from the gable block
    const Rt = (x: number, y: number, h: number): V3 => [e * x, y, h], fl = (v: V3[]) => e > 0 ? v : [...v].reverse()
    const cover = e > 0 ? copper : tile // sheet copper on the ENE side (orthophoto)
    poly(cover, fl([Rt(TX - 0.02, G1, 15.3), Rt(TX - 0.02, F1 - 0.02, 13.98), Rt(NX - 0.05, F1 - 0.02, 13.98), Rt(NX - 0.05, G1, 15.3)])); poly(cover, fl([Rt(TX - 0.02, F0 + 0.02, 13.98), Rt(TX - 0.02, G0, 15.3), Rt(NX - 0.05, G0, 15.3), Rt(NX - 0.05, F0 + 0.02, 13.98)]))
    for (const [y, h0, h1] of [[G1, 14, 15.3], [F0, 13.98, 15.3]] as V3[]) { const o1 = y === G1; const v = o1 ? [Rt(TX - 0.02, G1, 13.9), Rt(TX - 0.02, F1, 13.9), Rt(TX - 0.02, G1, h1)] : [Rt(TX - 0.02, F0, 13.9), Rt(TX - 0.02, G0, 13.9), Rt(TX - 0.02, G0, h1)]; void h0; poly(wall, fl(v)) }
    // the gable block
    const XG = TX + 0.12, [a, b] = M(e, [XG, G0], [XG, G1]), m = GL / 2, big: Hole = { s: m, w: 3.9, h0: 7.6, h1: 18.1, head: 'point', rise: 3.4, d: 0.6, lights: 4, tracery: false }
    face(wall, a, b, FOOT, 7.6); gableFace(a, b, big, 7.6, ES, RT + 0.1)
    MF(e, [NX - 0.4, G0], [XG, G0], 13.4, ES); MF(e, [XG, G1], [NX - 0.4, G1], 13.4, ES); face(wall, ...M(e, [TX - 0.1, G0], [XG, G0]), FOOT, 13.4); face(wall, ...M(e, [XG, G1], [TX - 0.1, G1]), FOOT, 13.4)
    slabV(wall, a, b, [[-0.25, ES - 0.4], [m, RT - 0.3], [GL + 0.25, ES - 0.4], [GL + 0.25, ES + 0.35], [m, RT + 0.65], [-0.25, ES + 0.35]], -0.5, 0.2)
    bloom(on(a, b)(m, -0.15), RT + 0.6, 1.6, Math.PI / 2)
    const g = 0.12
    roof(tile, [[Rt(XG - 0.4, G0 - g, ES - g), Rt(XG - 0.4, gm, RT), Rt(0.0, gm, RT), Rt(0.0, G0 - g, ES - g)].reverse(), [Rt(XG - 0.4, gm, RT), Rt(XG - 0.4, G1 + g, ES - g), Rt(0, G1 + g, ES - g), Rt(0, gm, RT)].reverse()].map((v: V3[]) => fl(v).map((q: V3): V3 => q)).map((v: V3[]) => [...v].reverse()))
    band(wall, M(e, [NX, G0], [XG - 0.5, G0]), 0.16, 0, ES - 0.45, ES - 0.12, { inner: false }); band(wall, M(e, [XG - 0.5, G1], [NX, G1]), 0.16, 0, ES - 0.45, ES - 0.12, { inner: false })
    // the window's gablet and its rose
    wimperg(a, b, { ...big }, 2.6, 21.0, 0.3, 0.02, 0.0, 1.0)
    if (detail) {
      const yr = 15.75, R = 1.42; ringArc(wall, a, b, m, yr, R, 0, Math.PI * 2, -0.6, -0.44, 0.15, 14); for (let k = 0; k < 6; k++) { const t = Math.PI / 6 + k * Math.PI / 3; bar(a, b, m + 0.84 * Math.cos(t), yr + 0.84 * Math.sin(t), 0.46, 0, Math.PI * 2, -0.49, 0.12, 7) } bar(a, b, m, yr, 0.45, 0, Math.PI * 2, -0.53, 0.1, 8)
      for (let k = 0; k < 4; k++) bar(a, b, m + (k - 1.5) * 0.975, 13.35, 0.49, 0, Math.PI, -0.48, 0.13, 6)
      for (const x of [-1.25, 1.25]) bar(a, b, m + x, 14.35, 0.34, 0, Math.PI * 2, -0.52, 0.1, 6)
      for (const x of [-1, 1]) for (const h of [8.6]) { // statue niches beside the window
        const s = m + x * 2.75; block(wall, a, b, s - 0.42, s - 0.3, 0, 0.22, h, h + 3.4); block(wall, a, b, s + 0.3, s + 0.42, 0, 0.22, h, h + 3.4); slabV(wall, on(a, b)(s - 0.5), on(a, b)(s + 0.5), [[0, h + 3.3], [1, h + 3.3], [0.5, h + 5.0]], 0, 0.26); block(wall, a, b, s - 0.4, s + 0.4, 0, 0.3, h - 0.3, h) }
      for (const x of [-2, -1.35, -0.7, 0.7, 1.35, 2]) { const h1 = RT - 0.5 - Math.abs(x) * (RT - ES) / m; block(wall, a, b, m + x - 0.07, m + x + 0.07, 0, 0.1, Math.max(21.1 - Math.abs(x) * 2.6, 18) + 0.4, h1) } // blind panels of the gable
      const n = 8; for (const x of [-1, 1]) for (let k = 1; k < n; k++) { const f = k / n; turned(wall, on(a, b)(m + x * (m + 0.2) * (1 - f), -0.15), [[0.25, ES + 0.3 + (RT + 0.3 - ES) * f], [0.0, ES + 0.78 + (RT + 0.3 - ES) * f]], 4, { smooth: false, base: true }) }
    }
    // portal block with its own gablet
    { const c = on(a, b), D = 0.78, w = 4.0, pa = c(m - w / 2, D), pb = c(m + w / 2, D), o: Hole = { s: w / 2, w: 2.7, h0: 0.25, h1: 5.9, head: 'point', rise: 2.0, through: true, d: 0.44 }
      facade(pa, pb, FOOT, 6.15, [o]); face(wall, c(m - w / 2, 0), pa, FOOT, 6.15); face(wall, pb, c(m + w / 2, 0), FOOT, 6.15); flat(wall, [c(m - w / 2, 0), pa, pb, c(m + w / 2, 0)], 6.15)
      portal(pa, pb, w / 2, 2.7, 3.6, 5.9, 2.0, 0.45); wimperg(pa, pb, o, 1.85, 8.0, 0.2, -0.1, 0.22, 0.75)
      if (detail) { band(wall, [c(m - w / 2, 0), pa, pb, c(m + w / 2, 0)], 0.1, 0, 5.85, 6.1, { inner: false }); const st: P2[] = [c(m - 1.7, D), c(m - 1.7, D + 0.6), c(m + 1.7, D + 0.6), c(m + 1.7, D)]; band(wall, st, 0, -0.55, FOOT, 0.24, { inner: false, bottom: false }) }
      for (const x of [-1, 1]) pinnacle(c(m + x * 1.72, D - 0.3), 6.1, 0.26, 3.1) }
    // buttresses: tall ones beside the gable, shorter ones on the flanks' corners
    for (const y of [G0 - 0.55, G1 + 0.5]) pier([e * TX, y], [e, 0], 0.62, [[1.15, 6.4], [0.95, 11.2], [0.8, 17.0]], FOOT, 6.4)
    pier([e * TX, F1 - 0.47], [e, 0], 0.52, [[1.05, 6.4], [0.85, 10.8], [0.7, 14.3]], FOOT, 5.8); pier([e * (TX - 0.5), F1], [0, 1], 0.52, [[1.05, 6.4], [0.85, 10.8], [0.7, 14.3]], FOOT, 5.8)
    pier([e * TX, F0 + 0.5], [e, 0], 0.52, [[1.05, 6.4], [0.85, 10.8], [0.7, 14.3]], FOOT, 5.8); pier([e * (TX - 0.5), F0], [0, -1], 0.52, [[1.05, 6.4], [0.85, 10.8], [0.7, 14.3]], FOOT, 5.8)
  }

  // ======== the front: raked aisle ends, corner chapels, lantern turrets
  const TH = 4.35, YB = 15.1, YC = 19.5
  for (const e of SIDES) {
    const Rt = (x: number, y: number, h: number): V3 => [e * x, y, h], fl = (v: V3[]) => e > 0 ? v : [...v].reverse()
    // the front wall is walked from east to west: outer corner first on the +x side
    const p: P2 = [AX, YF], q: P2 = [TH - 0.4, YF], l = dist(p, q), [a, b] = M(e, p, q), sf = e > 0 ? 2.75 : l - 2.75
    const o: Hole = { s: sf, w: 3.0, h0: 0.25, h1: 5.9, head: 'point', rise: 2.15, through: true, d: detail ? 0.85 : undefined }
    const wo: Hole = { s: sf, w: 2.86, h0: 6.7, h1: 12.75, head: 'point', rise: 2.35, through: true }, wi: Win = { s: sf, w: 2.05, h0: 7.0, h1: 12.28, head: 'point', rise: 1.88, d: 0.5, n: 3 }
    facade(a, b, FOOT, 13.9, [wo, o]); splay(a, b, wo, wi, 0.5, 2, detail ? 8 : 4); panel(glass, a, b, wi, detail ? 8 : 4, -0.5); trace(a, b, wi); portal(a, b, sf, 3.0, 3.6, 5.9, 2.15, 0.86, false, 0.56)
    const hi = 16.9, lo2 = 13.9; slabV(wall, a, b, (e > 0 ? [[0, 13.88], [l, 13.88], [l, hi], [0.9, lo2 + 0.2], [0, lo2 + 0.2]] : [[0, 13.88], [l, 13.88], [l, lo2 + 0.2], [l - 0.9, lo2 + 0.2], [0, hi]]) as [number, number][], -0.35, 0.002)
    rake(a, b, e > 0 ? l : 0, e > 0 ? 1.4 : l - 1.4, hi, 14.35, 6)
    wimperg(a, b, { ...o }, 2.25, 7.85, 0.45, 0.0, 0.26, 0.85, true, true); string(e > 0 ? [a, on(a, b)(0.55)] : [on(a, b)(l - 0.55), b], 6.2); band(wall, [a, b].map((v: P2): P2 => v), 0.002, 0, FOOT, FOOT + 0.01, { inner: false, top: false, bottom: false })
    if (detail) pinnacle(on(a, b)(sf + e * 1.72, 0.3), 4.4, 0.2, 3.2)
    // roof of the front bay
    poly(tile, fl([Rt(AX, YR - 0.1, 14.2), Rt(AX, YF - 0.3, 14.2), Rt(TH - 0.05, YF - 0.3, 17.0), Rt(TH - 0.05, YR - 0.1, 17.0)])); poly(wall, fl([Rt(TH - 0.05, YR - 0.1, 13.9), Rt(AX, YR - 0.1, 13.9), Rt(AX, YR - 0.1, 14.2), Rt(TH - 0.05, YR - 0.1, 17.0)]))
    MF(e, [NX, YT], [TH, YT], 13.4, 17.1); poly(tile, fl([Rt(NX, YT - 0.1, 14.75), Rt(NX, YR, 14.75), Rt(TH - 0.05, YR, 14.9), Rt(TH - 0.05, YT - 0.1, 14.9)])); MF(e, [AX, 22.8], [AX, YF], FOOT, 14.2)
    // corner chapel: half an octagon with a copper roof behind a pinnacled parapet
    const ch: P2[] = [[AX, 17.45], [11.0, 17.45], [12.5, 19.0], [12.5, 21.4], [11.0, 22.9], [AX, 22.9]], H = 13.4
    for (let i = 0; i < 5; i++) { const l = dist(ch[i], ch[i + 1]), hs = i > 0 && i < 4 ? [{ ...win(l / 2, 7.4, 11.8, 1.05, i === 2 ? 2 : 1), low: true }] : []; MF(e, ch[i], ch[i + 1], FOOT, H, hs) }
    const cp = e > 0 ? ch : ch.map((v: P2): P2 => [-v[0], v[1]]).reverse(); string(cp, 6.2); band(wall, cp, 0.24, 0, H - 0.45, H - 0.02, { inner: false }); band(wall, cp, 0.14, 0, FOOT, 1.1, { inner: false, bottom: false }); parapet(offset(cp, -0.1), H - 0.05, 1.0)
    flat(copper, cp, H); face(wall, ...M(e, [AX, 17.45], [AX, 22.9]), H, 14.2)
    { const r = offset(cp, -0.75), ap: V3 = [e * 9.7, 20.17, 17.0]; r[0] = [e > 0 ? AX - 1.6 : -ch[5][0] + 1.6, r[0][1]]; r[5] = [e > 0 ? AX - 1.6 : -AX + 1.6, r[5][1]]; for (let i = 0; i < 5; i++) { copper.quad(P(r[i], H - 0.02), P(r[i + 1], H - 0.02), P(r[i + 1], H + 0.7), P(r[i], H + 0.7)); poly(copper, [[...r[i], H + 0.7] as V3, [...r[i + 1], H + 0.7] as V3, ap]) }
      poly(copper, [[...r[5], H + 0.7] as V3, [...r[0], H + 0.7] as V3, ap]); if (detail) turned(metal, [ap[0], ap[1]], [[0.07, 16.8], [0.03, 18.6]], 4, { smooth: false, cap: true }) }
    for (const i of [1, 2, 3, 4]) { const n: P2 = [ch[i][0] - 10.2, ch[i][1] - 20.17], k = Math.hypot(n[0], n[1]); if (detail) pier([e * ch[i][0], ch[i][1]], [e * n[0] / k, n[1] / k], 0.3, [[0.45, 6.1], [0.36, 13.2]], FOOT, 3.4); else pinnacle([e * (ch[i][0] - n[0] / k * 0.1), ch[i][1] - n[1] / k * 0.1], H - 0.1, 0.28, 3.8, Math.atan2(n[1], e * n[0]), true) }
    // buttress and open lantern turret between aisle and chapel
    pier([e * 8.1, YF], [0, 1], 0.62, [[1.25, 6.4], [1.05, 9.8]], FOOT); { const c: P2 = [e * 8.1, YF + 0.1], sq = ngon(c, 0.72, 4, Math.PI / 4); for (let i = 0; i < 4; i++) face(wall, sq[i], sq[(i + 1) % 4], 9.5, 14.1); flat(wall, sq, 14.1)
      if (detail) for (let i = 0; i < 4; i++) slabV(wall, sq[i], sq[(i + 1) % 4], [[0.05, 13.0], [1.39, 13.0], [0.72, 15.0]], -0.1, 0.1)
      turret(c, 0.74, 14.0, 14.6, 17.4, 21.6) }
  }

  // ======== the choir: a low ring of gabled bays round the tall apse
  const RING = 7.0, Q: P2[] = [[8.9, -17.0], [7.6, -19.95], [6.25, -23.3], [3.1, -24.5], [0, -25.8]]
  for (const e of SIDES) {
    for (let i = 0; i < 4; i++) {
      const p = Q[i + 1], q = Q[i], l = dist(p, q), m = l / 2, [a, b] = M(e, p, q)
      if (i) { const o = win(m, 2.7, 5.4, 1.5, 2); MF(e, p, q, FOOT, RING, [o]); wimperg(a, b, { ...o, s: l / 2 }, 1.35, 7.7, 0.24, -0.12, 0.2, 0.7, false) }
      else { const o: Hole = { s: m, w: 1.5, h0: 0.35, h1: 3.7, head: 'point', rise: 1.15, through: true, d: 0.5 }, eye: Hole = { s: m, w: 0.85, h0: 4.6, h1: 5.45, head: 'oval', d: 0.35 }
        if (!detail) MF(e, p, q, FOOT, RING, [eye, { ...o, h1: 2.5, head: 'flat', through: false, fill: door }, { ...o, h0: 2.7, through: false, rise: 0.9 }]); else { MF(e, p, q, FOOT, RING, [o, eye]); portal(a, b, l / 2, 1.5, 2.45, 3.7, 1.15, 0.5) } if (detail) ring(wall, a, b, eye, 0.16, 0.12)
        const c = on(a, b); slabV(wall, a, b, [[l / 2 - 1.35, 5.9], [l / 2 + 1.35, 5.9], [l / 2, 8.1]], -0.12, 0.2); if (detail) slabV(wall, a, b, [[l / 2 - 1.5, 5.8], [l / 2 - 1.3, 5.8], [l / 2, 7.95], [l / 2 + 1.3, 5.8], [l / 2 + 1.5, 5.8], [l / 2, 8.3]], -0.16, 0.3); bloom(c(l / 2, 0.04), 8.2, 0.7) }
      band(wall, [a, b], 0.18, 0, RING - 0.4, RING - 0.08, { inner: false }); band(wall, [a, b], 0.14, 0, FOOT, 0.9, { inner: false, bottom: false }); if (detail) string([a, b], 2.35, 0.1, 0.2)
      parapet([on(a, b)(0.15, -0.16), on(a, b)(l - 0.15, -0.16)], RING - 0.02, 0.95)
    }
    // ring buttresses: the slim ones end in a pinnacle, the stout ones carry the flying arches
    const dir = (p: P2): P2 => { const k = Math.hypot(p[0], p[1] + 18); return [e * p[0] / k, (p[1] + 18) / k] }
    pier([e * Q[2][0], Q[2][1]], dir(Q[2]), 0.36, [[0.9, 5.2], [0.6, 7.2]], FOOT, 4.3)
    for (const [i, ap] of [[1, [4.3, -19.78]], [3, [1.78, -22.3]]] as [number, P2][]) {
      const n = dir([Q[i][0] * 2 - ap[0], Q[i][1] * 2 - ap[1]]), c: P2 = [e * Q[i][0], Q[i][1]], t: P2 = [-n[1], n[0]], V = (s: number, d: number): P2 => [c[0] + t[0] * s + n[0] * d, c[1] + t[1] * s + n[1] * d]
      pier(c, n, 0.55, [[1.25, 6.4], [1.1, 7.3]], FOOT); const box: P2[] = [V(0.5, -0.45), V(-0.5, -0.45), V(-0.5, 0.95), V(0.5, 0.95)]
      for (let k = 0; k < 4; k++) face(wall, box[k], box[(k + 1) % 4], 6.9, 13.6)
      band(wall, box, 0.14, 0, 13.3, 13.65, { closed: true, inner: false }); flat(wall, detail ? offset(box, 0.14, true) : box, detail ? 13.65 : 13.6)
      pinnacle(V(0, 0.25), 13.55, 0.46, 6.6, Math.atan2(n[1], n[0])); if (detail) { for (const s of [-0.42, 0.42]) pinnacle(V(s, 0.8), 13.55, 0.16, 2.6, Math.atan2(n[1], n[0])); band(wall, box, 0.09, 0, 10.1, 10.3, { closed: true, inner: false }) }
      const A: P2 = V(0, -0.3), B: P2 = [e * ap[0], ap[1]], L = dist(A, B) + 0.25, k = detail ? 6 : 3, prof: [number, number][] = []
      for (let j = 0; j <= k; j++) { const u = Math.PI / 2 * j / k; prof.push([L * (1 - Math.cos(u)) * 0.98 + 0.02, 10.6 + 4.1 * Math.sin(u)]) } prof.push([L, 16.1], [0, 13.3])
      const cc = on(A, B), B2 = cc(L); slabV(wall, A, B2, prof, -0.24, 0.24); slabV(copper, A, B2, [[0, 13.24], [L, 16.04], [L, 16.24], [0, 13.44]], -0.34, 0.34)
    }
    // stair turret at the aisle's corner
    turret([e * 8.85, -16.1], 1.45, FOOT, 14.3, 17.3, 23.2, [3.2, 8.4, 11.6]); { const q = ngon([e * 8.85, -16.1], 1.45); string(q, 6.5, 0.14, 0.26, true) }
  }
  pier([0, -25.8], [0, -1], 0.36, [[0.9, 5.2], [0.6, 7.2]], FOOT, 4.3)
  { const outer: P2[] = [...Q.map((p: P2): P2 => [-p[0], p[1]]), ...[...Q.slice(0, 4)].reverse()]; flat(copper, [...outer, [8.9, -16.6], [-8.9, -16.6]].reverse().reverse() as P2[], RING)
    const S: P2[] = [[-4.3, -16.7], [-4.3, -19.78], [-1.78, -22.3], [1.78, -22.3], [4.3, -19.78], [4.3, -16.7]], EA = 16.9
    for (let i = 0; i < 5; i++) {
      const a = S[i], b = S[i + 1], l = dist(a, b), side = i === 0 || i === 4, o = win(l / 2, 8.4, 15.6, side ? 1.7 : 2.15)
      facade(a, b, RING - 0.1, EA, [o]); trace(a, b, o); wimperg(a, b, o, side ? 1.3 : 1.6, 18.3, 0.24, -0.12, 0.24, 0.85, i % 2 === 1 || !side); band(wall, [a, b], 0.22, 0, EA - 0.45, EA - 0.08, { inner: false }); parapet([on(a, b)(0.3, -0.14), on(a, b)(l - 0.3, -0.14)], EA - 0.03, 0.8)
    }
    for (const i of [1, 2, 3, 4]) { const k = Math.hypot(S[i][0], S[i][1] + 18), n: P2 = [S[i][0] / k, (S[i][1] + 18) / k]; pier(S[i], n, 0.34, [[0.55, 16.4]], RING - 0.1, 4.0) }
    flat(copper, [...S], EA); const r = offset(S, -0.45); r[0] = [-3.85, -16.6]; r[5] = [3.85, -16.6]
    const T: V3 = [0, -18.7, 21.5], T0: V3 = [0, -16.6, 21.5], z = (p: P2): V3 => [p[0], p[1], EA + 0.35]
    for (let i = 0; i < 5; i++) face(copper, r[i], r[i + 1], EA - 0.02, EA + 0.35)
    poly(copper, [z(r[0]), z(r[1]), T, T0]); for (let i = 1; i < 4; i++) poly(copper, [z(r[i]), z(r[i + 1]), T]); poly(copper, [z(r[4]), z(r[5]), T0, T]) }

  // ======== the tower: square stage
  const G = 20.0, TS: P2[] = [[-TH, YB], [TH, YB], [TH, YF], [-TH, YF]], tc: P2 = [0, YC]
  { const x0 = 2.7, o: Hole = { s: x0, w: 5.0, h0: 7.6, h1: 19.0, head: 'point', rise: 4.6, through: true }, wi: Hole = { s: x0, w: 3.25, h0: 8.0, h1: 16.9, head: 'point', rise: 3.0 }
    facade([x0, YF + 0.35], [-x0, YF + 0.35], 7.6, G, [o]) // the wall between the buttresses, with its great arch
    const y1 = YF - 0.35; splay([x0, YF + 0.35], [-x0, YF + 0.35], o, wi, 1.1, 3, detail ? 12 : 8); { const a: P2 = [x0, y1 - 0.4], b: P2 = [-x0, y1 - 0.4]; panel(glass, a, b, wi, detail ? 12 : 8, 0); for (let k = 1; k < 4; k++) block(wall, a, b, x0 - 1.625 + k * 0.8125 - 0.07, x0 - 1.625 + k * 0.8125 + 0.07, 0, 0.14, 8, k === 2 ? 14.4 : 13.9, { bottom: false, top: false }) }
    if (detail) { const a: P2 = [x0, y1], b: P2 = [-x0, y1], f: P2 = [x0, YF + 0.35], g: P2 = [-x0, YF + 0.35]
      for (const x of [-0.81, 0.81]) { bar(a, b, x0 + x, 14.0, 0.81, 0, Math.PI, -0.33, 0.14, 8); bar(a, b, x0 + x, 14.05, 0.4, 0, Math.PI * 2, -0.36, 0.1, 6) } ringArc(wall, a, b, x0, 15.4, 0.68, 0, Math.PI * 2, -0.45, -0.3, 0.13, 12); for (let k = 0; k < 5; k++) { const t = Math.PI / 2 + k * Math.PI * 0.4; bar(a, b, x0 + 0.36 * Math.cos(t), 15.4 + 0.36 * Math.sin(t), 0.24, 0, Math.PI * 2, -0.37, 0.08, 6) }
      ring(wall, f, g, o, 0.16, 0.2)
      for (const x of [-2.12, 2.12]) { ringArc(wall, f, g, x0 + x, 18.78, 0.5, 0, Math.PI * 2, 0, 0.2, 0.16, 10); for (let k = 0; k < 4; k++) { const t = k * Math.PI / 2; bar(f, g, x0 + x + 0.2 * Math.cos(t), 18.78 + 0.2 * Math.sin(t), 0.2, 0, Math.PI * 2, 0.1, 0.08, 5) } }
      for (let k = 1; k < 9; k += 2) for (const e of [-1, 1]) { const A = arch(o, 20), p = A[e > 0 ? k : A.length - 1 - k]; block(wall, f, g, p[0] - 0.11, p[0] + 0.11, 0.0, 0.2, p[1] + 0.12, p[1] + 0.34) } }
    for (const e of [-1, 1]) face(wall, e > 0 ? [x0, YF - 0.4] : [-x0, YF + 0.35], e > 0 ? [x0, YF + 0.35] : [-x0, YF - 0.4], 7.5, G)
    face(wall, [TH, YF], [2.4, YF], FOOT, G); face(wall, [-2.4, YF], [-TH, YF], FOOT, G) }
  for (const e of SIDES) { MF(e, [TH, YB], [TH, YF], 13.4, G, [{ s: 5.6, w: 1.1, h0: 17.4, h1: 18.5, head: 'oval', d: 0.35 }]) }
  face(wall, TS[3], TS[3], FOOT, G); face(wall, [TH, YB], [-TH, YB].map((v: number) => v) as P2, 13.4, 13.4); face(wall, TS[0], TS[1], 20, 20)
  // main porch between the front buttresses
  { const X = 2.68, a: P2 = [X, 25.0], b: P2 = [-X, 25.0], o: Hole = { s: X, w: 5.0, h0: 0.25, h1: 7.6, head: 'point', rise: 3.6, through: true, d: detail ? 1.25 : undefined }
    facade(a, b, FOOT, 7.75, [o]); portal(a, b, X, 5.0, 3.55, 7.6, 3.6, 1.26, true, 0.56); flat(wall, [[-X, YF - 0.3], [X, YF - 0.3], [X, 25], [-X, 25]], 7.75)
    wimperg(a, b, o, 3.2, 10.15, 0.3, -0.25, 0.5, 1.2, true, true)
    if (detail) { const s: P2[] = [[2.2, 25], [2.2, 25.7], [-2.2, 25.7], [-2.2, 25]]; band(wall, s, 0, -0.65, FOOT, 0.24, { inner: false, bottom: false }) }
    for (const e of SIDES) { face(wall, e > 0 ? [X, YF] : [-X, 25], e > 0 ? [X, 25] : [-X, YF], FOOT, 7.75); pinnacle([e * 2.72, 25.6], 3.9, 0.24, 3.4)
      // the tall stepped buttresses: niche and pinnacle over the middle stage
      pier([e * 3.23, YF], [0, 1], 0.57, [[1.6, 7.9], [1.4, 14.3]], FOOT); { const c: P2 = [e * 3.22, YF + 0.55], sq = ngon(c, 0.5, 4, Math.PI / 4); for (let i = 0; i < 4; i++) face(wall, sq[i], sq[(i + 1) % 4], 14.0, 18.6)
        if (detail) { for (const x of [-0.42, 0.42]) turned(wall, [c[0] + x, c[1] + 0.62], [[0.09, 14.6], [0.09, 17.2]], 5, { cap: true, base: true }); slabV(wall, [c[0] + 0.6, c[1] + 0.5], [c[0] - 0.6, c[1] + 0.5], [[0, 17.1], [1.2, 17.1], [0.6, 18.9]], 0, 0.28) }
        flat(wall, sq, 18.6); pinnacle(c, 18.5, 0.3, 4.4) }
      if (detail) string(M(e, [TH, YB + 2.4], [TH, YF]), 16.6, 0.12, 0.24) } }
  // the gallery on top of the square
  band(wall, TS, 0.35, -0.1, G - 0.5, G, { closed: true, inner: false }); flat(wall, offset(TS, 0.35, true), G)
  { // across the front it stands out on a deep corbelled ledge, with an open balustrade between posts
    const x = 2.86, y0 = YF + 0.3, y1 = YF + 0.85, a: P2 = [x, y0], b: P2 = [-x, y0], V = (e: number, y: number, h: number) => P([e * x, y], h), r = (e: number) => [V(e, y0, G - 0.62), V(e, y1, G - 0.2), V(e, y1, G + 0.02), V(e, y0, G + 0.02)]
    const R = r(1), L = r(-1); for (let i = 0; i < 3; i++) wall.quad(R[i], L[i], L[i + 1], R[i + 1]); wall.quad(R[0], R[1], R[2], R[3]); wall.quad(L[3], L[2], L[1], L[0])
    block(wall, a, b, 0, 2 * x, 0.2, 0.55, G + 0.78, G + 1.0, { back: true, bottom: true }); for (const s of [0.16, x - 1.35, x + 1.35, 2 * x - 0.16]) block(wall, a, b, s - 0.16, s + 0.16, 0.24, 0.5, G, G + 0.8, { back: true, top: false, bottom: false })
    const n = detail ? 5 : 3, bal = (u: number, v: number, n: number) => { for (let k = 1; k < n; k++) turned(wall, on(a, b)(u + (v - u) * k / n, 0.37), [[detail ? 0.1 : 0.13, G], [detail ? 0.1 : 0.13, G + 0.8]], 4, {}) }
    bal(0.32, x - 1.51, detail ? 4 : 2); bal(x - 1.19, x + 1.19, detail ? 8 : 4); bal(x + 1.51, 2 * x - 0.32, detail ? 4 : 2); void n
  }
  for (const e of SIDES) parapet(M(e, [TH + 0.18, YB + 1.7], [TH + 0.18, YF - 1.7]), G - 0.02, 1.25)
  // four corner piers, freed from the octagon as pinnacles
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]) {
    const pt = (k: number): P2 => [tc[0] + x * k, tc[1] + y * k], bx = (k: number, r: number, h0: number, h1: number) => { const q = ngon(pt(k), r, 4, Math.PI / 4); for (let i = 0; i < 4; i++) face(wall, q[i], q[(i + 1) % 4], h0, h1); flat(wall, q, h1); return q }
    bx(3.68, 0.86, 14, 23.3); const q = bx(3.62, 0.76, 23.2, 27.5); band(wall, q, 0.16, 0, 27.2, 27.55, { closed: true, inner: false }); if (detail) flat(wall, offset(q, 0.16, true), 27.56)
    const u = bx(3.42, 0.54, 27.4, 30.6), v = ngon(pt(3.3), 0.4, 4, Math.PI / 4)
    if (detail) { for (let i = 0; i < 4; i++) { const g = ngon(pt(3.68), 0.86, 4, Math.PI / 4), a = g[i], b = g[(i + 1) % 4]; slabV(wall, a, b, [[0.3, 21.2], [1.42, 21.2], [1.42, 23.2], [0.86, 24.8], [0.3, 23.2]], -0.1, 0.12); slabV(wall, u[i], u[(i + 1) % 4], [[0.02, 29.9], [1.06, 29.9], [0.54, 31.9]], -0.12, 0.12)
        const k = ngon(pt(3.62), 0.76, 4, Math.PI / 4)[i]; pinnacle([k[0] + (pt(3.62)[0] - k[0]) * 0.1, k[1] + (pt(3.62)[1] - k[1]) * 0.1], 24.2, 0.13, 2.6) } }
    for (let i = 0; i < 4; i++) face(wall, v[i], v[(i + 1) % 4], 30.5, 33.4); pinnacle(pt(3.3), 33.3, 0.4, 4.3)
    // the web that ties the pinnacle to the octagon
    const n: P2 = [x * Q2, y * Q2]; block(wall, [tc[0] + n[0] * 3.3 - n[1] * 0.3, tc[1] + n[1] * 3.3 + n[0] * 0.3], [tc[0] + n[0] * 3.3 + n[1] * 0.3, tc[1] + n[1] * 3.3 - n[0] * 0.3], 0, 0.6, 0, 1.0, G - 0.1, 28.4)
  }
  // ======== the octagon and its open bell stage
  const O1 = 3.5, O2 = 3.3, HB = 31.3, HT = 39.5, DK = 40.3, PT = 41.5, oq = ngon(tc, O1), bq = ngon(tc, O2), iq = ngon(tc, O2 - 0.55)
  for (let i = 0; i < 8; i++) {
    const a = oq[i], b = oq[(i + 1) % 8], l = dist(a, b), c = on(a, b), card = i % 2 === 0
    facade(a, b, G - 0.1, HB - 0.2, i === 6 ? [{ s: l / 2, w: 0.9, h0: 28.8, h1: 30.2, d: 0.3 }] : []); wall.quad(P(a, HB - 0.2), P(b, HB - 0.2), P(bq[(i + 1) % 8], HB), P(bq[i], HB))
    const p = bq[i], q = bq[(i + 1) % 8], m = dist(p, q) / 2, o: Hole = { s: m, w: 1.8, h0: HB + 0.2, h1: 39.35, head: 'point', rise: 2.35, through: true }, oi: Hole = { ...o, w: 1.2, h0: HB + 0.35, h1: 38.5, rise: 1.5 }
    facade(p, q, HB, HT, [o]); const x = iq[(i + 1) % 8], y = iq[i], mi = dist(x, y) / 2; facade(x, y, HB, HT, [{ ...oi, s: mi }]); splay(p, q, o, oi, 0.55, 1, detail ? 8 : 4)
    if (detail) { band(wall, [p, q], 0.16, 0, HB + 0.02, HB + 0.18, { inner: false })
      for (const [A, B, s, d] of [[p, q, m, -0.3], [y, x, mi, 0]] as [P2, P2, number, number][]) { void A; void B; void s; void d } // tracery: a trefoil held by a bar, drawn from both sides
      for (const f of [0, 1]) { const A = f ? on(p, q)(2 * m, -0.53) : on(p, q)(0, -0.47), B = f ? on(p, q)(0, -0.53) : on(p, q)(2 * m, -0.47); for (const [u, h] of [[-0.24, 37.3], [0.24, 37.3], [0, 37.75]]) bar(A, B, m + u, h, 0.28, 0, Math.PI * 2, 0.045, 0.1, 6); block(wall, A, B, m - 0.6, m + 0.6, -0.03, 0.06, 36.9, 37.03) }
      if (card && i !== 6) { // blind arcade over the gallery
        for (const u of [-0.95, 0, 0.95]) { slabV(wall, c(l / 2 + u - 0.45), c(l / 2 + u + 0.45), [[0, 23.0], [0.45, 23.5], [0.9, 23.0], [0.45, 24.9]], 0, 0.22); for (const w of [-0.42, 0.42]) block(wall, a, b, l / 2 + u + w - 0.05, l / 2 + u + w + 0.05, 0, 0.16, 20, 23.1) }
      } else if (i !== 5 && i !== 6 && i !== 7) { slabV(wall, c(l / 2 - 0.5), c(l / 2 + 0.5), [[0, 23.0], [0.5, 23.5], [1, 23.0], [0.5, 24.9]], 0, 0.22); block(wall, a, b, 0.25, l - 0.25, 0, 0.3, 27.3, 27.62); parapet([c(0.4, 0.13), c(l - 0.4, 0.13)], 27.6, 0.95) } }
    if (i === 2) block(door, a, b, l / 2 - 0.3, l / 2 + 0.3, 0, 0.08, G, 22.2)
    if (card && i !== 6) { // clock and its gablet
      const R = 1.12, y = 25.95; slabV(wall, a, b, [[l / 2 - 1.36, 24.45], [l / 2 + 1.36, 24.45], [l / 2 + 1.36, 26.4], [l / 2, 29.7], [l / 2 - 1.36, 26.4]], -0.05, 0.3); if (detail) bloom(c(l / 2, 0.12), 29.6, 0.9, i * Math.PI / 4)
      disc(door, a, b, l / 2, y, R, 0.37, detail ? 16 : 8); if (detail) ringArc(wall, a, b, l / 2, y, R + 0.17, 0, Math.PI * 2, 0.3, 0.46, 0.2, 16)
      if (detail) { for (let k = 0; k < 12; k++) { const t = k * Math.PI / 6; ringArc(metal, a, b, l / 2, y, R - 0.1, t - 0.1, t + 0.1, 0.37, 0.44, 0.26, 1) } block(metal, a, b, l / 2 - 0.05, l / 2 + 0.05, 0.37, 0.45, y - 0.15, y + 0.8); block(metal, a, b, l / 2 - 0.1, l / 2 + 0.55, 0.37, 0.44, y - 0.05, y + 0.05)
        slabV(wall, a, b, [[l / 2 - 1.5, 26.3], [l / 2 - 1.28, 26.2], [l / 2, 29.3], [l / 2 + 1.28, 26.2], [l / 2 + 1.5, 26.3], [l / 2, 29.95]], 0.3, 0.42); ringArc(wall, a, b, l / 2, 28.05, 0.3, 0, Math.PI * 2, 0.3, 0.38, 0.09, 8); disc(door, a, b, l / 2, 28.05, 0.22, 0.36, 8) }
    }
    // corner buttresses with their pinnacles
    const t = Math.PI / 8 + (i - 1) * Math.PI / 4, n: P2 = [Math.cos(t), Math.sin(t)], R = O2 / Math.cos(Math.PI / 8)
    pier([tc[0] + n[0] * R, tc[1] + n[1] * R], n, 0.36, [[0.62, 28.3], [0.5, 34.2]], G, 3.4)
    // gargoyles
    if (detail) for (const [h, r, len] of [[39.75, 3.72, 1.25]]) { const k = r / Math.cos(Math.PI / 8) - 0.35, s: P2 = [-n[1], n[0]], V = (d: number, e: number): P2 => [tc[0] + n[0] * (k + d) + s[0] * e, tc[1] + n[1] * (k + d) + s[1] * e]; const L = [P(V(0, -0.13), h - 0.13), P(V(0, 0.13), h - 0.13), P(V(0, 0.13), h + 0.15), P(V(0, -0.13), h + 0.15)], E = [P(V(len, -0.08), h + 0.02), P(V(len, 0.08), h + 0.02), P(V(len, 0.08), h + 0.2), P(V(len, -0.08), h + 0.2)]
      for (let j = 0; j < 4; j++) { const g = (j + 1) % 4; wall.quad(L[g], E[g], E[j], L[j]) } wall.quad(E[0], E[1], E[2], E[3]) }
  }
  flat(wall, iq, HB); flat(wall, iq, HT - 0.35, false)
  // the flat top: a corbelled cornice, the deck and the openwork parapet
  turned(wall, tc, (!detail ? [[O2, HT - 0.45], [O2 + 0.42, HT + 0.25], [O2 + 0.55, DK]] : [[O2, HT - 0.55], [O2 + 0.12, HT - 0.45], [O2 + 0.12, HT - 0.1], [O2 + 0.42, HT + 0.25], [O2 + 0.42, DK - 0.2], [O2 + 0.55, DK - 0.1], [O2 + 0.55, DK]]).map(([r, h]: number[]): [number, number] => [r / Math.cos(Math.PI / 8), h]), 8, { smooth: false, phase: Math.PI / 8, cap: true })
  { const r = ngon(tc, O2 + 0.36); if (!detail) { for (let i = 0; i < 8; i++) { const a = r[i], b = r[(i + 1) % 8], l = dist(a, b); for (const f of [0, 0.5]) turned(wall, on(a, b)(l * f, -0.1), [[0.17, DK], [0.17, PT - 0.25]], 4, { phase: Math.PI / 4 + Math.atan2(b[1] - a[1], b[0] - a[0]) }) }
      band(wall, r, 0.04, -0.24, PT - 0.27, PT, { closed: true }); }
    else { band(wall, r, 0.06, -0.26, DK - 0.02, DK + 0.16, { closed: true, bottom: false }); band(wall, r, 0.08, -0.28, PT - 0.2, PT, { closed: true })
      for (let i = 0; i < 8; i++) { const a = r[i], b = r[(i + 1) % 8], l = dist(a, b), n = 6, w = (l - 0.3) / n; for (const s of [0.09, l - 0.09]) block(wall, a, b, s - 0.09, s + 0.09, -0.24, 0.04, DK + 0.1, PT - 0.15, { back: true, top: false, bottom: false })
        for (let k = 1; k < n; k++) turned(wall, on(a, b)(0.15 + w * k, -0.1), [[0.09, DK + 0.12], [0.09, PT - 0.5], [0.25, PT - 0.18]], 4, { phase: Math.PI / 4 + Math.atan2(b[1] - a[1], b[0] - a[0]) }) } } }
  // the steel bell frame with its three bells
  { const w = 0.95, w1 = 0.6, V = (x: number, y: number, h: number): V3 => { const k = w + (w1 - w) * (h - HB) / (HT - HB); return [tc[0] + x * k, tc[1] + y * k, h] }, H = [HB, 33.2, 35.1, 37.0, HT - 0.65]
    const beam = (a: V3, b: V3, r: number) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]), z = Math.abs(d[2]) / L > 0.9, u = z ? [1, 0, 0] : [-d[1], d[0], 0], ul = Math.hypot(u[0], u[1], u[2]), U = u.map((v: number) => v / ul * r), W = [(d[1] * U[2] - d[2] * U[1]) / L, (d[2] * U[0] - d[0] * U[2]) / L, (d[0] * U[1] - d[1] * U[0]) / L], q = (p: V3, i: number): V3 => { const [s, t] = [[1, 1], [-1, 1], [-1, -1], [1, -1]][i]; return [p[0] + U[0] * s + W[0] * t, p[1] + U[1] * s + W[1] * t, p[2] + U[2] * s + W[2] * t + LIFT] }
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; metal.quad(q(a, i), q(a, j), q(b, j), q(b, i)) } }
    const cs: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    for (let i = 0; i < 4; i++) { const [p, q] = [cs[i], cs[(i + 1) % 4]]; beam(V(p[0], p[1], HB - 0.1), V(p[0], p[1], HT - 0.36), detail ? 0.08 : 0.12); if (detail) for (let k = 0; k < 4; k++) { beam(V(p[0], p[1], H[k + 1]), V(q[0], q[1], H[k + 1]), 0.07); beam(V(p[0], p[1], H[k]), V(q[0], q[1], H[k + 1]), 0.05); if (i % 2) beam(V(q[0], q[1], H[k]), V(p[0], p[1], H[k + 1]), 0.05) } }
    for (const [h, r] of (detail ? [[31.9, 0.62], [33.7, 0.5], [35.5, 0.42]] : [[32.2, 0.7]]) as P2[]) turned(metal, tc, !detail ? [[r, h], [r * 0.45, h + 1.1], [0, h + 1.3]] : [[r, h], [r * 0.8, h + r * 0.4], [r * 0.6, h + r * 1.1], [r * 0.45, h + r * 1.5], [0.08, h + r * 1.7], [0.08, h + (detail ? 1.35 : 3)]], detail ? 8 : 5, { base: true }) }
  void at; void out

  // floodlit from below after dark (photos of 2011 and 2018): strongest low on the walls and at the gables
  const lit = (p: V3, n: V3) => Math.max(0, Math.min(1, (n[2] > 0.6 ? 0.12 : 0.62) - 0.004 * Math.max(0, p[2] - 20)))
  return writeGlb('stuttgart-johanneskirche', [
    { part: wall, material: { ...finish('johanneskirche-stone', 0xc8b088), floodlight: lit } },
    { part: tile, material: finish('johanneskirche-tile', 0xb4694f) },
    { part: copper, material: finish('johanneskirche-copper', 0xa3c4b2) },
    { part: glass, material: PALETTE.window },
    { part: door, material: finish('johanneskirche-door', 0x6f4636) },
    { part: metal, material: finish('johanneskirche-bell-metal', 0xb3a888) },
  ])
}

if (import.meta.main) for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-johanneskirche${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
