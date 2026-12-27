/**
 * St. Andreas, Köln: the Romanesque west building, nave, sacristy and octagonal crossing tower under a folded roof,
 * between two transepts that end in three sides of an octagon and the tall late Gothic choir.
 *
 *   bun generators/cologne-st-andreas.ts   (ONLY=low|detail: one level; OPEN=1: skip closing the backs)
 *
 * Frame: metres, x along the axis towards the choir (east), y north, z up; the origin lies on the ground at
 * 6.95484, 50.9419566. The map turns the model by 359.6 degrees.
 *
 * Sources
 *   OpenStreetMap way/25284355 and its building parts, ODbL: the outline, the buttresses, what is replaced.
 *   Geobasis NRW surface model, terrain model and orthophoto, dl-de/zero-2-0: eaves, ridges, hips, and where the walls
 *     stand (they lie up to 1 m, at the south wing of the west building 3 m, off the OSM outline).
 *   Photos and drawings on Wikimedia Commons, https://commons.wikimedia.org/wiki/File:
 *     Raimond Spekking, CC BY-SA 4.0: "St. Andreas Köln von oben.jpg" (from the south-east, above), "St. Andreas Köln (4314-16).jpg"
 *       (from the south-east), "St. Andreas, Köln. Ansicht von Westen (Andreaskloster)-0774.jpg" (west front, square on),
 *       "St. Andreas, Köln. Ansicht von Südwesten (Andreaskloster)-0773.jpg"
 *     Achim Raschka, CC BY-SA 4.0: "Köln St. Andreas 01.jpg" (from the south-west)
 *     Johan Bakker, CC BY-SA 4.0: "Koeln - Kirche St. Andreas 3.jpg" (from the north-west)
 *     Zairon, CC BY-SA 3.0: "Köln St. Andreas Vierungsturm.jpg" (from the north-east)
 *     Franz Krause 1912, public domain: "DKdm Stadt Köln Band6 Abt4 - 0059.jpg" (north elevation with a scale)
 *     "Köln St Andreas Grundriss 1916.jpg", public domain (plan)
 *   No look-only photo was used.
 *
 * Measured (surface model, about 0.3 m): all roofs, the foot of the tower's gables, the point of its slates (about 49 m).
 * Scaled from the 1912 elevation, whose choir, transept and nave eaves agree with the surface model, and from the
 *   square-on west photo (0.2 to 0.4 m): the storeys of tower and west front, choir and north windows, sacristy.
 * Estimated from photos in perspective (0.3 to 0.6 m): south transept, clerestory, stair beside the choir, the copper cross.
 * Assumed: the windows of the south aisle copy the north aisle (a brick house hides them in every photo); the backs of the
 *   west wings have one window each; no window is drawn on the lower south side of the west building, where the brick house
 *   touches it.
 * Simplified: one colour for old and new tuff; the grey-white ashlar only as the frame of the arches; the swirling
 *   tracery is a round trefoil; crockets are small cones; rose and quatrefoil without their lead lines.
 * Left out: the one-storey annexe by the sacristy, the brick houses and the shop to the south (buildings of their own), gutters,
 *   snow guards, lamps, the sarcophagi and stone balls on the square.
 * Night: only the windows glow. No open night photo was found, so nothing is floodlit.
 *
 * LIFT: none. The ground rises from about 0.1 to 0.9 m; all walls run down to 0 and the plinths stand above the ground.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import { backing, sink, win, quatrefoil } from './cologne-st-gereon'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'

const DEG = Math.PI / 180
const TX = 5.2, TY = -1.1 // the middle of the crossing tower
const CY = -0.5 // the axis of the choir
const NY = -1 // the axis of the nave
const WX = -28.8, WW = -27.05, WE = -17.9 // west front: its middle part, its wings, their back
const FN = 4, FS = -6.4, WN = 11.2, WS = -13.8 // y of the middle part and of the wings

function build(hi: boolean) {
  const stone = new Part(), slate = new Part(), dark = new Part(), pale = new Part(), copper = new Part(), glass = new Part()
  const w = { wall: stone, glass }, S = (n: number, low = 3) => (hi ? n : low)
  const face = (a: XY, b: XY): Facet => K.walls([a, b])[0]
  const hole = (f: Facet, c: Contour, d: number, depth: number, pane: Part, wall: Part = stone): Contour => { K.reveal(wall, f, c, d, c, d - depth); backing(pane, f, c, [], d - depth); return c }
  /** A closed roof over a convex eaves line: every side rises to the ridge A-B, or to the nearer end of it. */
  const roof = (p: Part, e: XY[], z: number, A: V3, B: V3, t = 0.18) => {
    const lo = e.map(([x, y]): V3 => [x, y, z]), up = e.map(([x, y]): V3 => [x, y, z + t]), n = e.length
    const d = (v: V3, q: V3) => Math.hypot(v[0] - q[0], v[1] - q[1]), near = up.map((v) => (d(v, A) < d(v, B) ? A : B))
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; K.quad(p, lo[i], lo[j], up[j], up[i]); if (near[i] === near[j]) K.tri(p, up[i], up[j], near[i]); else K.quad(p, up[i], up[j], near[j], near[i]) }
    for (let i = 1; i < n - 1; i++) K.tri(p, lo[0], lo[i + 1], lo[i])
  }
  /** A Gothic window: moulded reveal, a plate of tracery with lights and foils cut through, glass behind. `cross`: a band of tracery half-way up. */
  const gothic = (f: Facet, c: number, wi: number, z0: number, zs: number, o: { n?: number; rise?: number; splay?: number; cross?: number; foils?: number; d?: number } = {}): Contour => {
    const n = o.n ?? 3, rise = o.rise ?? wi * 0.95, sp = o.splay ?? 0.3, d = o.d ?? 0, seg = S(6, 2), e = d - (hi ? 0.42 : 0.3)
    const a = K.pointed(c, wi + 2 * sp, z0 - sp * 0.6, zs, rise + sp * 1.25, seg), b = K.pointed(c, wi, z0, zs, rise, seg)
    K.reveal(stone, f, a, d, b, e)
    if (!hi) {
      backing(glass, f, b, [], e - 0.15); K.reveal(stone, f, b, e, b, e - 0.15)
      for (let i = 1; i < n; i++) { const x = c - wi / 2 + (wi * i) / n; K.bar(stone, f, [x + 0.08, z0], [x + 0.08, zs + rise * 0.45], 0.16, e - 0.15, e - 0.02, 'te') }
      if (o.cross) K.bar(stone, f, [c - wi / 2, o.cross - 0.2], [c + wi / 2, o.cross - 0.2], 0.4, e - 0.15, e - 0.02, 'e')
      return a
    }
    const H: Contour[] = [], m = 0.12, lw = (wi - 0.14 - (n - 1) * m) / n, R = n === 2 ? Math.min(wi * 0.3, rise * 0.4) : Math.min(wi * 0.27, rise * 0.36), top = zs + rise - R * 1.62
    for (let i = 0; i < n; i++) {
      const s = c + (i - (n - 1) / 2) * (lw + m), mid = n === 3 && i === 1, h = mid || n === 2 ? 0 : 0.25
      const zt = Math.min(zs, top - R - lw * 0.75 - (mid ? 0.05 : 0)) - h * 0.4
      if (o.cross) H.push(K.pointed(s, lw, z0 + 0.06, o.cross - 0.35 - lw * 0.7, lw * 0.7, 3), K.pointed(s, lw, o.cross + 0.35, zt, lw * 0.7, 3)); else H.push(K.pointed(s, lw, z0 + 0.06, zt, lw * 0.7, 3))
      if (o.cross && i) H.push(K.roundel(s - (lw + m) / 2, o.cross + 0.03, 0.2, 4))
    }
    H.push(K.roundel(c, top, R, 12, o.foils ?? 3))
    if (n === 3) for (const k of [-1, 1]) { const x = wi * 0.34, r = wi * 0.07, q = zs + rise * 0.32; if (Math.hypot(x, q - top) > R + r + 0.06) H.push(K.roundel(c + k * x, q, r, 6)) }
    K.plate(stone, f, b, H, e)
    for (const h of H) K.reveal(stone, f, h, e, h, e - 0.14)
    backing(glass, f, b.map(([s, z]): XY => [s, z]), [], e - 0.14)
    return a
  }
  /** A buttress: outline [out, z] pushed `h` to either side of the line from (x, y) along `a`. Sloped tops go to `cap`. */
  const buttress = (p: Part, x: number, y: number, a: number, h: number, c: Contour, cap: Part = p) => {
    const l = 1, u: XY = [Math.cos(a), Math.sin(a)], n: XY = [u[1], -u[0]], q = (r: number, k: number): XY => [x + u[0] * r + n[0] * k, y + u[1] * r + n[1] * k]
    const R = face(q(0, h), q(l, h)), L = face(q(l, -h), q(0, -h))
    K.plate(p, R, c); K.plate(p, L, c.map(([s, z]): XY => [l - s, z]).reverse())
    c.forEach((A, i) => { const B = c[(i + 1) % c.length]; if ((A[1] < 0.01 && B[1] < 0.01) || (A[0] < 0 && B[0] < 0)) return; K.quad(B[0] < A[0] && A[0] > 0 && B[1] > A[1] ? cap : p, L.at(l - A[0], A[1], 0), L.at(l - B[0], B[1], 0), R.at(B[0], B[1], 0), R.at(A[0], A[1], 0)) })
  }
  /** A slim square pinnacle: shaft and pyramid. */
  const pinnacle = (p: Part, x: number, y: number, r: number, a: number, z0: number, z1: number, z2: number) => {
    const q = K.ngon(x, y, r, 4, a), at = (z: number) => q.map(([X, Y]): V3 => [X, Y, z]); p.loft([at(z0), at(z1)]); p.cap(at(z0), false)
    const o = K.ngon(x, y, r * 1.35, 4, a).map(([X, Y]): V3 => [X, Y, z1]); p.cap(o, false); K.coneRoof(p, o, [x, y, z2], { closed: true })
  }
  const fields = (f: Facet, l: [number, number, number][], z0: number, z1: number, d: number, inn: (a: number, b: number) => Contour[]): Contour[] => l.map(([a, b, n]) => sink(stone, f, K.friezeField(a, b, z0, z1, n, { seg: 5, leg: 0.24, corbel: 0.25 }), 0, d, inn(a, b)))

  // ==== the west front, middle part: three storeys and a gable
  const f = face([WX, FN], [WX, FS]), C = f.w / 2
  {
    const A: Contour[] = []
    // foot: three arches, the outer two with small windows, a quatrefoil in a ring in the middle
    for (const e of [-1, 1]) {
      const c = C + e * 3.05, q = K.arch(c, 2.3, 1.85, 3.75, S(10)), g = win(w, f, hi ? -0.18 : 0, { c, w: hi ? 0.66 : 0.8, z0: 2.5, zs: 3.5, seg: S(7), depth: 0.4, splay: hi ? 0.28 : 0 })
      A.push(hi ? sink(stone, f, q, 0, 0.18, [g]) : g)
    }
    if (hi) {
      const r = K.roundel(C, 3.3, 1.28, 24), r2 = K.roundel(C, 3.3, 1.02, 24), q = quatrefoil(C, 3.3, 0.42, 6)
      K.reveal(stone, f, r, -0.18, r2, -0.36); K.plate(stone, f, r2, [q], -0.36); K.reveal(stone, f, q, -0.36, q, -0.7); backing(glass, f, q, [], -0.7)
      A.push(sink(stone, f, K.arch(C, 2.7, 1.85, 4.05, 12), 0, 0.18, [r]))
    } else A.push(hole(f, K.roundel(C, 3.3, 0.85, 8), 0, 0.3, glass))
    K.plate(hi ? pale : stone, f, K.whole(f, 0, 6), A)
    // the hall windows between tall arches
    const B: Contour[] = []
    for (const [c, ww, aw, k] of [[C - 3.05, 1.12, 2.35, 0.35], [C, 1.3, 2.7, 0], [C + 3.05, 1.12, 2.35, -0.35]]) {
      const g = win(w, f, hi ? -0.22 : -0.12, { c: c + k, w: ww + (hi ? 0 : 0.15), z0: 8.5, zs: 10.8, seg: S(8), depth: 0.45, splay: hi ? 0.2 : 0, order: hi && !k ? 0.2 : 0 })
      B.push(sink(stone, f, K.arch(c, aw, 6.45, 11.15, S(12)), 0, hi ? 0.22 : 0.12, [g]))
      if (!hi) continue
      for (const z of [9.15, 9.8, 10.45]) K.bar(dark, f, [c + k - ww / 2, z], [c + k + ww / 2, z], 0.05, -0.68, -0.6, 'e')
    }
    K.plate(pale, f, K.whole(f, 6, 13), B)
    // the rose between blind arches, under a round-arched frieze
    const rose = (d: number): Contour => {
      if (!hi) return hole(f, K.roundel(C, 14.64, 1.15, 12), d, 0.3, glass)
      const r = K.roundel(C, 14.64, 1.32, 24), r2 = K.roundel(C, 14.64, 1.14, 24), six = Array.from({ length: 36 }, (_, i): XY => { const k = Math.floor(i / 6), t = (k * 60 - 90 + 30) * DEG, u = t + ((i % 6) / 6) * Math.PI - Math.PI / 2; return [C + Math.cos(t) * 0.64 + Math.cos(u) * 0.38, 14.64 + Math.sin(t) * 0.64 + Math.sin(u) * 0.38] })
      K.reveal(stone, f, r, d, r2, d - 0.2); K.plate(stone, f, r2, [six], d - 0.2); K.reveal(stone, f, six, d - 0.2, six, d - 0.5); backing(glass, f, six, [], d - 0.5)
      return r
    }
    if (hi) {
      const inn = [sink(stone, f, K.arch(C - 3.12, 1.9, 13.3, 14.85, 9), -0.16, 0.18), sink(stone, f, K.arch(C + 3.12, 1.9, 13.3, 14.85, 9), -0.16, 0.18), sink(stone, f, K.arch(C, 3.5, 13.3, 14.7, 16), -0.16, 0.18, [rose(-0.34)])]
      K.plate(stone, f, K.whole(f, 13, 18), [sink(stone, f, K.friezeField(0.95, f.w - 0.95, 13.12, 17.35, 9, { seg: 6, leg: 0.2, corbel: 0.3 }), 0, 0.16, inn)])
      for (const c of [-4.02, -2, 2, 4.02]) { const [x, y] = f.at(C + c, 0, -0.1); K.engaged(dark, x, y, 13.12, 14.85, 0.13, f.n(0)) }
    } else K.plate(stone, f, K.whole(f, 13, 18), [rose(0)])
    // gable
    const R = 25.1, zg = 18, hw = f.w / 2, k = (R - 18.75) / hw, G: Contour[] = []
    if (hi) {
      G.push(sink(stone, f, K.arch(C, 1.75, 18.6, 21.5, 9), 0, 0.2, [hole(f, K.rect(C - 0.42, C + 0.42, 18.72, 20.1), -0.2, 0.2, dark)]))
      for (const e of [-1, 1]) { G.push(sink(stone, f, K.arch(C + e * 2.02, 1.8, 18.6, 20, 9), 0, 0.2, [hole(f, K.rect(C + e * 2.02 - 0.07, C + e * 2.02 + 0.07, 19.3, 20.3), -0.2, 0.2, dark)])); for (const q of [0.98, 3.06]) { const [x, y] = f.at(C + e * q, 0, 0.06); K.engaged(dark, x, y, 18.6, 20, 0.11, f.n(0)) } }
    } else for (const [c, b, t] of [[C, 18.7, 20.1]]) G.push(hole(f, K.rect(c - 0.5, c + 0.5, b, t), 0, 0.2, dark))
    K.plate(stone, f, [[0, zg], [f.w, zg], [f.w, 19.07], [C, R + 0.01], [0, 19.07]], G)
    if (hi) for (const e of [-1, 1]) { const a: XY = [C + e * hw, 18.5], b: XY = [C, R - 0.56]; e < 0 ? K.bar(stone, f, a, [b[0], b[1]], 0.3, 0, 0.14, 'e') : K.bar(stone, f, b, a, 0.3, 0, 0.14, 'e') }
    void k
  }
  // its sides, in front of the wings
  for (const n of [1, 0]) {
    const g = n ? face([WW, FN], [WX, FN]) : face([WX, FS], [WW, FS]), c = g.w / 2
    K.plate(pale, g, K.whole(g, 0, 13), hi ? [sink(stone, g, K.arch(c, 0.95, 6.45, 11.8, 7), 0, 0.2)] : []); K.plate(stone, g, K.whole(g, 13, 18.75), hi ? [sink(stone, g, K.friezeField(c - 0.6, c + 0.6, 13.12, 17.35, 2, { seg: 5, leg: 0.2, corbel: 0.3 }), 0, 0.16)] : [])
  }
  // ==== the wings of the west building
  const windowPair = (g: Facet, cs: number[], fr: [number, number, number][]) => {
    const one = (c: number, d: number) => win(w, g, d, { c, w: hi ? 0.92 : 1.05, z0: 13.45, zs: 14.8, seg: S(8), depth: 0.42, splay: hi ? 0.22 : 0 })
    K.plate(stone, g, K.whole(g, 13, 18.4), hi ? fields(g, fr, 13.18, 17, 0.14, (a, b) => cs.filter((c) => c > a && c < b).map((c) => one(c, -0.14))) : cs.map((c) => one(c, 0)))
  }
  for (const n of [1, 0]) {
    const g = n ? face([WW, WN], [WW, FN]) : face([WW, FS], [WW, WS]), m = (s: number) => (n ? s : g.w - s) // measured from the outer corner
    windowPair(g, [m(3.75), m(6.2)], ([[1.4, 4.45, 3], [5.05, 7.1, 2]] as [number, number, number][]).map(([a, b, k]) => [Math.min(m(a), m(b)), Math.max(m(a), m(b)), k]))
    K.plate(pale, g, K.whole(g, 6, 13), [sink(stone, g, K.arch(m(2.85), 2.9, 6.45, 11, S(12)), 0, hi ? 0.22 : 0.12), sink(stone, g, K.arch(m(6.05), 1.95, 6.45, 11.45, S(9)), 0, hi ? 0.22 : 0.12)])
    const c = m(4.1), o: [number, number][] = hi ? [[3.3, 0], [2.85, -0.25], [2.4, -0.5]] : [[2.7, 0]], P = o.map(([ww], i) => K.arch(c, ww, 0.04 + i * 0.02, 2.35, S(10)))
    o.forEach(([, d], i) => { const e = i < o.length - 1 ? o[i + 1][1] : d - 0.35; K.reveal(stone, g, P[i], d, P[i], e); if (i < o.length - 1) K.plate(stone, g, P[i], [P[i + 1]], e); else backing(dark, g, P[i], [], e) })
    if (hi) { const d = -0.85; for (const e of [-1, 1]) for (const [a, b] of [[0.7, 1.35], [1.5, 2.15]]) K.bar(dark, g, [c + e * 0.56 - 0.44, a], [c + e * 0.56 + 0.44, a], b - a, d - 0.01, d + 0.09); K.bar(dark, g, [c - 1.18, 2.3], [c + 1.18, 2.3], 0.16, d - 0.01, d + 0.14, 'e'); K.bar(dark, g, [c - 0.05, 0.5], [c + 0.05, 0.5], 1.8, d - 0.01, d + 0.14) }
    K.plate(stone, g, K.whole(g, 0, 6), [P[0]])
    if (hi) for (let i = 0; i < 6; i++) { const l = i % 2 ? 0.55 : 1, a = m(0.08), b = m(l); K.bar(pale, g, [Math.min(a, b), 1.75 + i * 0.62], [Math.max(a, b), 1.75 + i * 0.62], 0.55, -0.01, 0.06) }
  }
  { // north side: two fields, a walled-up door with a small window
    const g = face([WE, WN], [WW, WN]), s = (x: number) => WE - x
    windowPair(g, [s(-21.1), s(-23.8)], [[0.7, 4.2, 4], [4.75, 8.3, 4]])
    K.plate(pale, g, K.whole(g, 6, 13), [[-20.75, 3], [-24.05, 3]].map(([x, b]) => sink(stone, g, K.arch(s(x), b, 6.5, 11, S(12)), 0, hi ? 0.22 : 0.12)))
    const wn = win(w, g, hi ? -0.18 : 0, { c: s(-20.3), w: 0.7, z0: 2.3, zs: 3.4, seg: S(7), depth: 0.35, splay: hi ? 0.12 : 0 })
    K.plate(stone, g, K.whole(g, 0, 6), [hi ? sink(stone, g, K.rect(s(-19.2), s(-21.3), 1.55, 4.6), 0, 0.18, [wn]) : wn])
    // south side: its foot stands against the brick house next door
    const q = face([WW, WS], [WE, WS]); windowPair(q, [q.w - 3.2, q.w - 5.9], [[0.85, 4.4, 4], [4.95, 8.45, 4]]); K.plate(pale, q, K.whole(q, 0, 13))
    // back, over the aisles
    for (const n of [1, 0]) { const e = n ? face([WE, NY], [WE, WN]) : face([WE, WS], [WE, NY]), c = n ? 8.6 : e.w - 8.6; K.plate(stone, e, K.whole(e, 0, 18.4), [win(w, e, 0, { c, w: 1, z0: 13.45, zs: 14.8, seg: S(8), depth: 0.4, splay: hi ? 0.22 : 0 })]) }
  }
  { // ledges round the west building, plinth and cornices
    const P: XY[] = [[WE, WN], [WW, WN], [WW, FN], [WX, FN], [WX, FS], [WW, FS], [WW, WS], [WE, WS]]
    K.moulding(dark, P, false, hi ? [[0, 5.62], [0.12, 5.72], [0.24, 5.95], [0.24, 6.08], [0, 6.42]] : [[0, 5.65], [0.24, 5.95], [0, 6.4]]); K.moulding(dark, P, false, hi ? [[0, 12.7], [0.12, 12.76], [0.24, 12.95], [0.24, 13.06], [0, 13.14]] : [[0, 12.7], [0.24, 13], [0, 13.14]])
    const pl: [number, number][] = hi ? [[0.4, 0], [0.4, 1.1], [0.3, 1.18], [0.3, 1.35], [0.15, 1.42], [0.15, 1.6], [0, 1.68]] : [[0.35, 0], [0.35, 1.15], [0, 1.6]]
    const run = (l: XY[]) => K.moulding(dark, l, false, pl), dn = WN - 4.1, ds = WS + 4.1, e = 1.72
    run([[WE, WN], [WW, WN], [WW, dn + e]]); run([[WW, dn - e], [WW, FN], [WX, FN], [WX, FS], [WW, FS], [WW, ds + e]]); run([[WW, ds - e], [WW, WS]])
    const co: [number, number][] = hi ? [[0, 17.45], [0.14, 17.55], [0.14, 17.72], [0.32, 17.95], [0.32, 18.35], [0, 18.36]] : [[0, 17.5], [0.3, 17.95], [0.3, 18.35], [0, 18.36]]
    K.moulding(stone, [[WE, WN], [WW, WN], [WW, FN]], false, co); K.moulding(stone, [[WW, FS], [WW, WS], [WE, WS]], false, co)
    K.moulding(stone, [[WW, FN], [WX, FN], [WX, FS], [WW, FS]], false, hi ? [[0, 17.5], [0.14, 17.62], [0.14, 17.8], [0.34, 18.05], [0.34, 18.42], [0, 18.55]] : [[0, 17.5], [0.34, 18.1], [0.34, 18.42], [0, 18.55]])
  }
  roof(slate, [[WW - 0.45, WS - 0.45], [WE + 0.45, WS - 0.45], [WE + 0.45, WN + 0.45], [WW - 0.45, WN + 0.45]], 18.32, [-22.6, -10, 23.2], [-22.6, 7.3, 23.2])

  // ==== the nave
  const NH = 4.65, NR = 25.1
  { // one roof from the gable to the crossing; the west part is a little wider
    const h = (FN - FS) / 2 + 0.44, y = (FN + FS) / 2, sl = 6.55 / h, X = WX - 0.2, z = NR - 6.55
    for (const e of [1, -1]) { const q: V3[] = [[X, y, NR + 0.1], [X, y + e * h, z + 0.1], [WW + 1, y + e * h, z + 0.1], [WW + 1, y, NR + 0.1]]; K.roofSlab(slate, e < 0 ? q : q.reverse(), 0.15) }
    K.tri(slate, [WW + 1, y - h, z], [WW + 1, y + h, z], [WW + 1, y, NR + 0.05])
    void sl
    const H = NH + 0.4; roof(slate, [[WW + 0.6, NY - H], [2.4, NY - H], [2.4, NY + H], [WW + 0.6, NY + H]], 18.4, [WW + 0.6, NY, NR], [-3, NY, NR])
  }
  for (const n of [1, 0]) {
    const g = n ? face([0.5, NY + NH], [WE, NY + NH]) : face([WE, NY - NH], [0.5, NY - NH]), s = (x: number) => (n ? 0.5 - x : x - WE), H: Contour[] = []
    const one = (x: number, d: number) => { const mid = x === -13.7 || x === -4.4; return win(w, g, d, { c: s(x), w: hi ? (mid ? 1.05 : 0.95) : 1.2, z0: 12.78, zs: mid ? 15.5 : 14.95, seg: S(8), depth: 0.35, splay: hi ? 0.2 : 0 }) }
    const X = [-16, -13.7, -11.4, -6.7, -4.4, -2.1]
    if (hi) for (const [a, b, k] of [[-17.75, -15, 3], [-14.7, -12.7, 2], [-12.4, -9.25, 3], [-8.95, -5.7, 3], [-5.4, -3.4, 2], [-3.1, -0.35, 3]]) { const l = Math.min(s(a), s(b)), r = Math.max(s(a), s(b)); H.push(...fields(g, [[l, r, k]], 12.56, 17.65, 0.13, () => X.filter((x) => x > a && x < b).map((x) => one(x, -0.13)))) }
    else H.push(...X.map((x) => one(x, 0)))
    K.plate(stone, g, K.whole(g, 9, 18.5), H)
    if (hi) K.moulding(dark, n ? [[0.5, NY + NH], [WE, NY + NH]] : [[WE, NY - NH], [0.5, NY - NH]], false, [[0, 12.3], [0.14, 12.36], [0.14, 12.46], [0, 12.54]])
    K.moulding(stone, n ? [[0.5, NY + NH], [WE, NY + NH]] : [[WE, NY - NH], [0.5, NY - NH]], false, hi ? [[0, 17.9], [0.12, 17.98], [0.28, 18.2], [0.28, 18.42]] : [[0, 17.9], [0.28, 18.2], [0.28, 18.42]])
  }

  // ==== the aisles with their flat metal roofs
  const pier = (x: number, y: number, a: number, z1: number, out: number, h = 0.5) => buttress(stone, x, y, a, h, hi ? [[-0.3, 0], [out, 0], [out, z1 * 0.42], [out - 0.18, z1 * 0.42 + 0.3], [out - 0.18, z1 - out * 0.8], [0, z1 + 0.15], [-0.3, z1 + 0.15]] : [[-0.3, 0], [out, 0], [out, z1 - out * 0.8], [0, z1 + 0.15], [-0.3, z1 + 0.15]], dark)
  {
    const y = 14.1, x0 = -14.6, g = face([0, y], [x0, y])
    K.plate(stone, g, K.whole(g, 0, 9.5), [-2.35, -7.05, -11.8].map((x) => gothic(g, -x, 2.5, 3.4, 6.1, { rise: 2.5, splay: hi ? 0.28 : 0.1, foils: 4 })))
    const k = face([x0, y], [x0, 12.8]), l = face([x0, 12.8], [WE - 0.08, 12.8]); K.plate(stone, k, K.whole(k, 0, 9.75)); { const v = face([WE - 0.08, 12.8], [WE - 0.08, WN]); K.plate(stone, v, K.whole(v, 0, 9.85)) } K.plate(stone, l, K.whole(l, 0, 9.75), [win(w, l, 0, { c: 1.65, w: hi ? 1.45 : 1.7, z0: 4.5, zs: 6.6, seg: S(9), depth: 0.45, splay: hi ? 0.3 : 0 })])
    for (const x of [-4.7, -9.4, -14.1]) pier(x, y, 90 * DEG, 8.2, 1.05)
    const co: [number, number][] = [[0, 9.05], [0.16, 9.2], [0.16, 9.4]]; K.moulding(stone, [[0, y], [x0, y], [x0, 12.8], [WE, 12.8]], false, co)
    K.roofSlab(slate, [[x0 - 0.25, 14.4, 9.65], [x0 - 0.25, 3.5, 12.1], [0.3, 3.5, 12.1], [0.3, 14.4, 9.65]], 0.2); K.roofSlab(slate, [[WE - 0.1, 13.1, 9.94], [WE - 0.1, 3.5, 12.1], [x0, 3.5, 12.1], [x0, 13.1, 9.94]], 0.2)
    if (hi) K.moulding(dark, [[0, y], [x0, y], [x0, 12.8], [WE, 12.8]], false, [[0.12, 0], [0.12, 1.15], [0, 1.25]])
  }
  {
    const y = -15.3, g = face([WE, y], [0.8, y]), s = (x: number) => x - WE
    K.plate(stone, g, K.whole(g, 0, 10), [-15.4, -10.45, -5.85, -1.6].map((x) => gothic(g, s(x), 2.3, 3.6, 6.4, { rise: 2.3, splay: hi ? 0.28 : 0.1, foils: 4 })))
    const k = face([WE, WS], [WE, y]); K.plate(stone, k, K.whole(k, 0, 10.1))
    for (const x of [-12.9, -8, -3.75]) pier(x, y, -90 * DEG, 8.8, 1.1)
    K.moulding(stone, [[WE, WS], [WE, y], [0.8, y]], false, [[0, 9.55], [0.16, 9.7], [0.16, 9.9]])
    const zz = (v: number) => 10.15 + ((v + 15.6) * 1.75) / 10.1
    K.roofSlab(pale, [[WE - 0.2, -15.6, zz(-15.6)], [0.9, -15.6, zz(-15.6)], [0.9, -5.4, zz(-5.4)], [WE - 0.2, -5.4, zz(-5.4)]], 0.2)
    if (hi) for (let x = -17.2; x < 0.4; x += 1.1) K.roofSlab(pale, [[x - 0.03, -15.55, zz(-15.55) + 0.07], [x + 0.03, -15.55, zz(-15.55) + 0.07], [x + 0.03, -5.5, zz(-5.5) + 0.07], [x - 0.03, -5.5, zz(-5.5) + 0.07]], 0.12)
    if (hi) K.moulding(dark, [[WE, y], [0.8, y]], false, [[0.12, 0], [0.12, 1.15], [0, 1.25]])
  }

  // ==== the transepts, each ending in three sides of an octagon
  const ARM = (cx: number, dir: 1 | -1, y0: number, yc: number, yt: number, inner: number, ridge: number, yr: number) => {
    const P: XY[] = dir > 0 ? [[cx + 6, y0], [cx + 6, yc], [cx + 2.5, yt], [cx - 2.5, yt], [cx - 6, yc], [cx - 6, inner]] : [[cx - 6, inner], [cx - 6, yc], [cx - 2.5, yt], [cx + 2.5, yt], [cx + 6, yc], [cx + 6, y0]]
    const F = K.walls(P), out = F.map((g) => g.at(g.l(0.35), 0, 0.35)).slice(1).map(([x, y]): XY => [x, y])
    const E: XY[] = dir > 0 ? [[cx + 6.35, NY], ...out, [cx - 6.35, NY]] : [[cx - 6.35, NY], ...out, [cx + 6.35, NY]]
    roof(slate, E, 18.4, [cx, NY, ridge], [cx, yr, ridge])
    K.moulding(stone, P, false, hi ? [[0, 17.85], [0.12, 17.93], [0.26, 18.2], [0.26, 18.42]] : [[0, 17.85], [0.26, 18.2], [0.26, 18.42]])
    return { P, F }
  }
  { // south: tall windows, buttresses to the eaves
    const { P, F } = ARM(6.5, -1, CY - 5.75, -15.9, -19.5, NY - NH, 22.4, -14.9)
    F.forEach((g, i) => {
      const W = i === 0 ? [[3.4, 1.5], [7.6, 1.5]].map(([s, ww]) => gothic(g, s, ww, 12, 15.1, { n: 2, rise: 1.5, splay: hi ? 0.25 : 0.1 })) : i < 4 ? [gothic(g, g.w / 2, i === 2 ? 2.75 : 2.7, 5.3, 14.7, { rise: 2.55, splay: hi ? 0.32 : 0.1 })] : [gothic(g, 2.55, 2.7, 5.3, 14.7, { rise: 2.55, splay: hi ? 0.32 : 0.1 }), gothic(g, 6.75, 1.5, 5.3, 15.2, { n: 2, rise: 1.6, splay: hi ? 0.25 : 0.1 })]
      K.plate(stone, g, K.whole(g, 0, 18.5), W)
    })
    const b: Contour = hi ? [[-0.3, 0], [1.4, 0], [1.4, 4.5], [1.2, 4.85], [1.2, 9.9], [1.28, 9.9], [1.28, 10], [1.05, 10.35], [1.05, 15.6], [1.13, 15.6], [1.13, 15.7], [0, 17.5], [-0.3, 17.5]] : [[-0.3, 0], [1.35, 0], [1.35, 4.6], [1.1, 5], [1.1, 15.6], [0, 17.5], [-0.3, 17.5]]
    for (const [x, y, a] of [[...P[1], -157.5], [...P[2], -112.5], [...P[3], -67.5], [...P[4], -22.5], [12.5, -11.35, 0]]) buttress(stone, x, y, a * DEG, 0.55, b, dark)
    const lo = P.slice(1); K.moulding(stone, lo, false, hi ? [[0.16, 0], [0.16, 4.5], [0, 4.85]] : [[0.16, 0], [0.16, 4.5], [0, 4.85]], false)
  }
  { // north: slimmer windows, low buttresses with flat strips over them
    const { P, F } = ARM(5.9, 1, CY + 5.75, 14.1, 17.4, NY + NH, 22.35, 13.9)
    F.forEach((g, i) => {
      const W = i === 4 ? [gothic(g, 2.7, 1.8, 11.3, 14.7, { rise: 1.7, splay: hi ? 0.28 : 0.1 })] : i ? [gothic(g, g.w / 2, 1.85, 5.8, 15, { rise: 1.9, splay: hi ? 0.28 : 0.1 })] : []
      K.plate(stone, g, K.whole(g, 0, 18.5), W)
    })
    for (const [x, y, a] of [[...P[1], 22.5], [...P[2], 67.5], [...P[3], 112.5], [...P[4], 157.5]]) buttress(stone, x, y, a * DEG, 0.5, hi ? [[-0.3, 0], [1.2, 0], [1.2, 5.3], [1.02, 5.6], [1.02, 8.9], [0.22, 10.3], [0.22, 17.8], [-0.3, 17.8]] : [[-0.3, 0], [1.1, 0], [1.1, 8.9], [0.2, 10.3], [0.2, 17.8], [-0.3, 17.8]], dark)
    K.moulding(dark, P.slice(1, 5), false, [[0.2, 0], [0.2, 1.35], [0, 1.5]])
  }
  { // the stair between choir and south transept
    const g = face([12.5, -8.6], [14.75, CY - 5.75]), c = g.w / 2
    K.plate(stone, g, K.whole(g, 0, 20.3), [4.4, 8, 11.2, 14.2, 18.9].map((z) => hole(g, z > 15 ? K.rect(c + 0.5, c + 0.72, z, z + 0.9) : K.arch(c - 0.1, 0.42, z, z + 0.55, S(5, 2)), 0, 0.3, glass)))
    if (hi) { K.moulding(dark, [[12.5, -8.6], [14.75, CY - 5.75]], false, [[0, 18.0], [0.2, 18.12], [0.2, 18.24], [0, 18.5]]); K.moulding(dark, [[12.5, -8.6], [14.75, CY - 5.75]], false, [[0, 9.6], [0.16, 9.7], [0.16, 9.8], [0, 10.1]]) }
    { const v = face([12.5, CY - 5], [12.5, -8.6]); K.plate(stone, v, K.whole(v, 17.5, 20.3)) }
    const t = K.walls([[12.5, -8.6], [14.75, CY - 5.75]])[0], q: V3[] = [t.at(-0.3, 20.35, 0.25), t.at(t.w + 0.3, 20.35, 0.25), [14.75, CY - 5, 21], [12.4, CY - 5, 21]]; K.roofSlab(slate, q, 0.18)
  }

  // ==== the choir
  const CP: XY[] = [[12, CY - 5.75], [30, CY - 5.75], [33.6, CY - 4.85], [35.7, CY - 1.8], [35.7, CY + 1.8], [33.6, CY + 4.85], [30, CY + 5.75], [11.8, CY + 5.75]], CF = K.walls(CP), ZT = 20.8
  {
    const o = 0.32, e = CF.map((g, i): XY => { const [x, y] = g.at(i ? g.l(o) : g.w * 0, 0, o); return [x, y] }), l = CF[6].at(CF[6].w, 0, o)
    roof(slate, [[9.4, e[0][1]], ...e.slice(1), [9.4, l[1]]], ZT - 0.1, [9.4, CY, 24.65], [30, CY, 24.65])
    const G = [[[3.35, 1.2, 2], [7.3, 2.75, 3], [11.9, 2.6, 3], [16.05, 2, 2]], [], [], [], [], [], [[1.95, 2, 2], [6.1, 2.6, 3], [10.7, 2.75, 3], [15.1, 2, 2]]]
    CF.forEach((g, i) => {
      const L = G[i].length ? G[i] : [[g.w / 2, i === 3 ? 1.9 : 1.85, 2]], W = L.map(([c, ww, n], k) => gothic(g, c, ww, i === 6 && k === 3 ? 15.2 : 6.35, 17, { n, rise: Math.min(2.9, ww * 1.25), splay: hi ? 0.36 : 0.12, cross: i === 6 && k === 3 ? undefined : 11.9 }))
      K.plate(stone, g, K.whole(g, 5, ZT), W)
      // the foot stands forward and carries blank panels
      const d = 0.28, inn: Contour[] = []
      if (hi) for (const [c, ww, n] of L) { if (i === 6 && c > 12 || i === 0 && c < 4) continue; const m = n + 1, p = ww / m; for (let j = 0; j < m; j++) inn.push(sink(dark, g, K.pointed(c - ww / 2 + (j + 0.5) * p, p - 0.14, 2.5, 5, 0.3, 2), d, 0.14)) }
      K.plate(dark, g, K.whole(g, 0, 5.62, d), inn, d)
    })
    K.moulding(dark, CP, false, hi ? [[0.28, 5.62], [0.42, 5.68], [0.42, 5.8], [0, 6.12]] : [[0.28, 5.62], [0.28, 5.7], [0, 6.12]]); if (hi) K.moulding(dark, CP, false, [[0.44, 0], [0.44, 1.7], [0.28, 1.9]])
    K.moulding(stone, [[9.4, CY - 5.75], ...CP.slice(1, 7), [9.4, CY + 5.75]], false, hi ? [[0, 20.2], [0.12, 20.28], [0.12, 20.4], [0.26, 20.55], [0.26, 20.72]] : [[0, 20.2], [0.26, 20.72]])
  }
  for (const [a, b] of [[[9.4, CY - 5.75], [12, CY - 5.75]], [[11.8, CY + 5.75], [9.4, CY + 5.75]], [[9.4, CY + 5.75], [9.4, CY - 5.75]]] as [XY, XY][]) { const g = face(a, b); K.plate(stone, g, K.whole(g, 18.6, ZT - 0.12)) } // its walls run on over the transepts to the tower
  const choirPier = (x: number, y: number, a: number) => {
    const u: XY = [Math.cos(a), Math.sin(a)], at = (r: number, s = 0): XY => [x + u[0] * r - u[1] * s, y + u[1] * r + u[0] * s]
    buttress(dark, x, y, a, 0.52, hi ? [[-0.3, 0], [1.5, 0], [1.5, 5.4], [1.22, 5.95], [1.22, 12.3], [1.1, 12.6], [1.1, 18.3], [0.75, 18.3], [0, 20.1], [-0.3, 20.1]] : [[-0.3, 0], [1.45, 0], [1.45, 5.4], [1.2, 5.95], [1.2, 18.4], [0, 20.1], [-0.3, 20.1]])
    if (!hi) { const p = at(1.12); pinnacle(dark, ...p, 0.3, a, 17.2, 18.3, 20.3); return }
    // a gablet on the head, a tall pinnacle in front, a pair below it
    const g = face(at(1.1, -0.52), at(1.1, 0.52)), b = face(at(0.6, 0.52), at(0.6, -0.52)), T: Contour = [[0, 18.3], [1.04, 18.3], [0.52, 19.85]]
    K.plate(dark, g, T); K.plate(dark, b, T); for (const e of [-1, 1]) { const q: V3[] = [[...at(1.2), 19.95], [...at(1.2, e * 0.6), 18.2], [...at(0.5, e * 0.6), 18.2], [...at(0.5), 19.95]]; K.roofSlab(dark, e > 0 ? q : q.reverse(), 0.1) }
    { const [X, Y] = at(1.0); K.ball(dark, X, Y, 19.85, 20.3, 0.17, 5) }
    { const [X, Y] = at(1.3); pinnacle(dark, X, Y, 0.17, a, 12.4, 14.2, 17.9); const [p, q] = at(1.3); K.ball(dark, p, q, 17.6, 18, 0.13, 4); const n = face(at(1.47, -0.33), at(1.47, 0.33)); void n }
    for (const e of [-1, 1]) { const [X, Y] = at(1.38, e * 0.22); pinnacle(dark, X, Y, 0.12, a, 5.45, 9.4, 12.2) }
    for (let i = 0; i < 6; i++) for (const e of [-1, 1]) { const z = 14.5 + i * 0.48, r = 0.23 * (1 - (z - 14.2) / 3.7), [X, Y] = at(1.3, e * (r + 0.05)); const q = K.ngon(X, Y, 0.06, 4, a).map(([p, s]): V3 => [p, s, z]); K.coneRoof(dark, q, [X, Y, z + 0.2], { closed: true, floor: true }) } // crockets
  }
  for (const x of [16.9, 21.75, 26.1]) { choirPier(x, CY - 5.75, -90 * DEG); if (x > 17) choirPier(x, CY + 5.75, 90 * DEG) }
  for (const [i, a] of [[1, -83], [2, -55], [3, -17.5], [4, 17.5], [5, 55], [6, 83]]) choirPier(...CP[i], a * DEG)

  // ==== the sacristy, a gabled house between the north transept and the choir
  {
    const x0 = 11.9, x1 = 17.7, xm = 14.8, y0 = CY + 5.75, y1 = 14.1, n = face([x1, y1], [x0, y1]), e = face([x1, y0], [x1, y1]), s = (x: number) => x1 - x
    const top: Contour = [[0, 0], [n.w, 0], [n.w, 12.12], [s(xm), 15.74], [0, 12.12]], H: Contour[] = []
    H.push(hi ? sink(stone, n, K.arch(s(xm), 4.4, 1.6, 4.9, 14), 0, 0.2, [gothic(n, s(xm), 2.2, 3.3, 5.1, { rise: 1.6, d: -0.2, splay: 0.25 })]) : gothic(n, s(xm), 2.2, 3.3, 5.1, { rise: 1.6, splay: 0.1 }))
    if (hi) { for (const c of [-1.75, 1.75]) H.push(sink(stone, n, K.arch(s(xm) + c, 1.25, 8.7, 10.6, 8), 0, 0.18)); H.push(sink(stone, n, K.arch(s(xm), 1.4, 8.7, 10.75, 8), 0, 0.18, [win(w, n, -0.18, { c: s(xm), w: 0.8, z0: 8.95, zs: 10.3, seg: 7, depth: 0.3, splay: 0.12 })]), sink(stone, n, K.arch(s(xm), 1.2, 12.1, 13.3, 8), 0, 0.18)) } else H.push(win(w, n, 0, { c: s(xm), w: 1, z0: 8.95, zs: 10.35, seg: 3, depth: 0.3 }))
    K.plate(stone, n, top, H)
    for (const v of [face([x0 - 0.3, y1], [x0 - 0.3, y0 - 0.3]), face([x0 - 0.3, y0 - 0.3], [x1, y0 - 0.3])]) K.plate(stone, v, K.whole(v, 0, 12)) // its two sides inside transept and choir
    const E = [hi ? sink(stone, e, K.arch(6.6, 1.5, 8.6, 10.2, 9), 0, 0.2, [hole(e, K.rect(6.15, 7.05, 8.75, 10.05), -0.2, 0.25, glass)]) : hole(e, K.rect(6.1, 7.1, 8.7, 10.1), 0, 0.3, glass), K.biforium({ wall: stone, glass, shaft: stone }, e, 0, { c: 2.6, w: 1.4, z0: 8.4, zs: 10, lw: 0.55, lz: 9.8, seg: S(8), lseg: S(4, 2), step: 0.12, depth: 0.3 })]
    K.plate(stone, e, K.whole(e, 0, 12), hi ? E : [E[0], E[1]])
    K.moulding(stone, [[x1, y0 + 0.4], [x1, y1], [x0, y1]], false, [[0, 7.75], [0.16, 7.85], [0.16, 7.98], [0, 8.12]])
    if (hi) K.moulding(dark, [[x1, y0 + 0.4], [x1, y1], [x0, y1]], false, [[0.14, 0], [0.14, 1.35], [0, 1.45]])
    if (hi) for (let i = 0; i < 8; i++) K.bar(stone, e, [0.7 + i * 1.05, 11.25], [0.95 + i * 1.05, 11.25], 0.35, 0, 0.14, 't')
    K.moulding(stone, [[x1, y0], [x1, y1]], false, [[0, 11.55], [0.2, 11.72], [0.2, 11.9], [0, 11.96]])
    K.roofSlab(slate, [[x1 + 0.35, y0 - 0.1, 11.85], [x1 + 0.35, y1 + 0.2, 11.85], [xm, y1 + 0.2, 15.9], [xm, y0 - 0.1, 15.9]], 0.22); K.roofSlab(slate, [[xm, y0 - 0.1, 15.9], [xm, y1 + 0.2, 15.9], [x0 - 0.1, y1 + 0.2, 12.15], [x0 - 0.1, y0 - 0.1, 12.15]], 0.22)
    if (hi) for (const k of [-1, 1]) { const a: XY = [s(xm) + k * 2.85, 11.75], b: XY = [s(xm), 15.3]; k < 0 ? K.bar(stone, n, a, b, 0.22, 0, 0.12, 'e') : K.bar(stone, n, b, a, 0.22, 0, 0.12, 'e') }
  }

  // ==== the crossing tower
  {
    const O = (r: number) => K.ngon(TX, TY, r, 8, 0), A = O(4.75), B = O(4.65), side = K.walls(A, true)
    side.forEach((g) => {
      const c = g.w / 2
      K.plate(stone, g, K.whole(g, 18, 23.45))
      const bi = (d: number) => (hi ? K.biforium({ wall: stone, glass: slate, shaft: stone }, g, d, { c, w: 1.4, z0: 24.35, zs: 25.65, lw: 0.46, lz: 25.5, seg: 9, lseg: 5, step: 0.14, depth: 0.45, r: 0.09, sides: 5 }) : hole(g, K.arch(c, 1.15, 24.4, 25.6, 3), d, 0.3, slate))
      const big = (d: number) => sink(stone, g, K.pointed(c, 2.5, 24, 25.85, 1.5, S(8, 3)), d, 0.16, [bi(d - 0.16)])
      K.plate(stone, g, K.whole(g, 23.45, 28.75), hi ? [sink(stone, g, K.friezeField(0.38, g.w - 0.38, 23.75, 28.2, 4, { seg: 6, leg: 0.22, corbel: 0.3 }), 0, 0.14, [big(-0.14)])] : [big(0)])
    })
    K.walls(B, true).forEach((g) => {
      const c = g.w / 2
      const tri3 = (d: number, ww: number, z0: number, zs: number, r: number): Contour => {
        const q = K.arch(c, ww, z0, zs, S(9)); if (!hi) return hole(g, q, d, 0.35, slate)
        const lw = (ww - 0.1 - 2 * r * 1.7) / 3, a = d - 0.16, L = [-1, 0, 1].map((k) => K.arch(c + k * (lw + r * 1.7), lw, z0 + 0.05, zs - (k ? 0.16 : 0) - lw * 0.1, 5))
        K.reveal(stone, g, q, d, q, a); K.plate(stone, g, q, L, a); for (const l of L) { K.reveal(stone, g, l, a, l, a - 0.45); backing(slate, g, l, [], a - 0.45) }
        for (const k of [-0.5, 0.5]) { const [x, y] = g.at(c + k * (lw + r * 1.7), 0, a + r * 0.6); K.column(stone, x, y, z0, zs - 0.1, r, 5, 0, false) }
        return q
      }
      K.plate(stone, g, K.whole(g, 28.75, 34.55), hi ? [sink(stone, g, K.friezeField(0.36, g.w - 0.36, 29.35, 34.05, 4, { seg: 6, leg: 0.22, corbel: 0.3 }), 0, 0.14, [tri3(-0.14, 2.05, 30.1, 32.35, 0.09)])] : [tri3(0, 1.75, 30.1, 32.2, 0)])
      // the gable
      K.plate(stone, g, [[0, 34.55], [g.w, 34.55], [c, 38.5]], [hi ? tri3(0, 0.95, 35.25, 36.35, 0.05) : hole(g, K.arch(c, 0.8, 35.25, 36.3, 2), 0, 0.3, slate)])
      if (hi) for (const k of [-1, 1]) { const a: XY = [c + k * (g.w / 2 - 0.16), 34.62], b: XY = [c, 38.2]; k < 0 ? K.bar(stone, g, a, b, 0.24, 0, 0.12, 'e') : K.bar(stone, g, b, a, 0.24, 0, 0.12, 'e') }
    })
    K.moulding(pale, A, true, hi ? [[0, 23.2], [0.2, 23.3], [0.2, 23.4], [0, 23.72]] : [[0, 23.2], [0.2, 23.35], [0, 23.72]])
    K.moulding(pale, A, true, hi ? [[0, 28.42], [0.12, 28.48], [0.24, 28.66], [0.24, 28.78], [-0.1, 29.25]] : [[0, 28.42], [0.24, 28.7], [-0.1, 29.25]])
    K.moulding(stone, B, true, hi ? [[0, 34.2], [0.12, 34.26], [0.12, 34.36], [0.28, 34.52], [0.28, 34.62], [0, 34.72]] : [[0, 34.2], [0.28, 34.6], [0, 34.72]])
    K.foldedHelm({ wall: new Part(), roof: slate }, B, 34.72, 3.95, [TX, TY, 49.2], 0.34)
    // the copper cross with four griffins at its foot, a flame on top
    const q = (z: number, r: number) => K.ngon(TX, TY, r, S(6, 4)).map(([x, y]): V3 => [x, y, z])
    copper.loft([q(48.7, 0.2), q(49.9, 0.1), q(54, hi ? 0.06 : 0.09)]); K.coneRoof(copper, q(54, 0.18), [TX, TY, 55], { closed: true, floor: true })
    K.block(copper, TX - 0.05, TX + 0.05, TY - 0.6, TY + 0.6, 53.2, 53.3)
    for (let i = 0; i < 4; i++) {
      const a = (45 + i * 90) * DEG, g = face([TX, TY], [TX + Math.cos(a), TY + Math.sin(a)]), t = hi ? 0.05 : 0.08
      const c: Contour = hi ? [[0.02, 50.3], [0.55, 50.55], [0.95, 50.5], [1.2, 50.75], [0.95, 50.85], [0.85, 51.35], [0.55, 51], [0.3, 51.5], [0.02, 50.95]] : [[0.02, 50.3], [1.15, 50.65], [0.4, 51.4]]
      const b = face([TX + Math.cos(a), TY + Math.sin(a)], [TX, TY]); K.plate(copper, g, c, [], t); K.plate(copper, b, c.map(([s, z]): XY => [1 - s, z]).reverse(), [], t)
      c.forEach((m, j) => { const n = c[(j + 1) % c.length]; K.quad(copper, g.at(...m, -t), g.at(...n, -t), g.at(...n, t), g.at(...m, t)) })
    }
  }

  return [
    { part: stone, material: finish('tuff-stone', 0xc9b99a) },
    { part: slate, material: finish('roof-slate', 0x7a7a75) },
    { part: dark, material: finish('trachyte', 0x82796f) },
    { part: pale, material: finish('pale-ashlar', 0xcfc6b2) },
    { part: copper, material: finish('copper-patina', 0x84b8a0) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-andreas.glb', 5700, 243e3], [true, 'cologne-st-andreas.detail.glb', 38000, 1.48e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Andreas', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
