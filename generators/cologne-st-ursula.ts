/**
 * St. Ursula, Köln: the Romanesque west tower with its baroque cap and crown, the nave, the north aisle and
 * transept, the tall Gothic choir and the wide Gothic aisle to the south.
 *
 *   bun generators/cologne-st-ursula.ts   (ONLY=low|detail: one level; OPEN=1: skip closing the backs)
 *
 * Frame: metres, x along the axis towards the choir (east), y north, z up; the origin lies on the ground at
 * 6.9542589, 50.9457067. The map turns the model by 357.75 degrees.
 *
 * Sources
 *   OpenStreetMap way/27780576 and its building parts, ODbL: the outline, the buttresses, what is replaced.
 *   Geobasis NRW surface model, terrain model and orthophoto, dl-de/zero-2-0: eaves, ridges, the plan.
 *   Photos on Wikimedia Commons, https://commons.wikimedia.org/wiki/File:
 *     Raimond Spekking, CC BY-SA 4.0: "St. Ursula Köln (5020-22).jpg" (from the east), "St. Ursula Köln (5014-16).jpg" (from
 *       the south-west), "St. Ursula, Köln-4316.jpg" (from the north, above), "St. Ursula und Hansahochhaus Köln.jpg" (from the south, above)
 *     Frank Vincentz, CC BY-SA 3.0: "Köln - Sankt Ursula 05 ies.jpg" (the cap), "Köln - Sankt Ursula 03 ies.jpg" (choir roof)
 *     Zairon, CC BY-SA 3.0: "Köln Basilika St. Ursula 2.jpg", "Köln Basilika St. Ursula 3.jpg" (south side)
 *     Quahadi, CC BY-SA 4.0: "St. Ursula (Köln) 153803.jpg" (west front)
 *     Warburg, CC BY-SA 3.0: "Cologne St Ursula 02.JPG" (foot of the west front, square on)
 *     Kathleen Palnau, CC BY-SA 3.0: "St. Ursula Köln, Außenansicht der Fenster.JPG" (south tracery)
 *     Jorge Franganillo, CC BY 4.0: "Cologne - Basilika St. Ursula.jpg" (night)
 *     "Koeln in Bildern, Tafel 58. Die Ursulakirche.jpg" (public domain, before the war: window order of the south aisle)
 *     Triptychon, CC BY-SA 4.0: "Grundriss St. Ursula Köln.jpg" (plan before the war)
 *   No look-only photo was used.
 *
 * Measured (surface model, about 0.3 m): roofs of nave, choir, aisles, transept and small apse; tower eaves 34.1 m,
 *   top of the cross 55.4 m (the surface model has 54.5 m near it).
 * Scaled from the aerial photo and the square-on west photo (0.2 to 0.4 m): the stages of tower and cap, clerestory, west front.
 * Estimated from photos in perspective (0.3 to 0.5 m): choir windows, buttress steps, south windows and portal.
 * From the pre-war plan only: the windows of the north aisle and the north transept. No open photo shows these walls;
 *   their heights and round or pointed heads are assumed.
 * Assumed: the south clerestory repeats the north; the night light on all sides but the tower and the west front.
 * Simplified: one colour for the patched tuff; the pale corner stones of the bell storey, the reddish pilasters of the
 *   clerestory and the iron grilles have no colour of their own; the crest is a row of posts; tracery without cusps;
 *   the hoops of the crown are a little thicker than they are.
 * Left out: gutters, downpipes, flagpoles, signs, the small niches at the foot of the choir.
 *
 * LIFT: none. The ground rises from about 0.1 m at the west front to 1.5 m at the choir. All walls run down to 0;
 * the west door stands at the ground there, the plinths rise with the street.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import { backing, sink, win } from './cologne-st-gereon'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'

const DEG = Math.PI / 180
const AY = 3.1 // the axis of nave and choir
const TX = -18.75, TY = 3.15 // the middle of the tower
const WX = -24.6 // the west front
const X0S = -24.1 // the west gable of the Gothic aisle

/** A flat-arched opening: a piece of a circle rising `rise` over the springing. */
const segArch = (c: number, w: number, z0: number, zs: number, rise: number, n: number): Contour => {
  const h = w / 2, R = (h * h + rise * rise) / (2 * rise), e = Math.asin(Math.min(1, h / R)), out: Contour = [[c - h, z0], [c + h, z0]]
  for (let i = 0; i <= n; i++) { const a = e - (2 * e * i) / n; out.push([c + R * Math.sin(a), zs + rise - R + R * Math.cos(a)]) }
  return out
}
/** A band of width `t` along a line, as a closed outline. */
const band = (l: XY[], t: number): Contour => {
  const n = l.map((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p, [(-(b[1] - a[1]) / q) * (t / 2), ((b[0] - a[0]) / q) * (t / 2)]] })
  return [...n.map(([p, m]): XY => [p[0] - m[0], p[1] - m[1]]), ...n.map(([p, m]): XY => [p[0] + m[0], p[1] + m[1]]).reverse()]
}

function build(hi: boolean) {
  const stone = new Part(), slate = new Part(), lead = new Part(), gold = new Part(), red = new Part(), glass = new Part()
  const w = { wall: stone, glass }, S = (n: number, low = 3) => (hi ? n : low)
  const face = (a: XY, b: XY): Facet => K.walls([a, b])[0]
  const hole = (f: Facet, c: Contour, d: number, depth: number, pane: Part, wall: Part = stone): Contour => { K.reveal(wall, f, c, d, c, d - depth); backing(pane, f, c, [], d - depth); return c }
  const string = (z: number, o = 0.16, h = 0.3): [number, number][] => (hi ? [[0, z - h * 0.5], [o, z - h * 0.2], [o, z + h * 0.2], [0, z + h * 0.6]] : [[0, z - h * 0.5], [o, z], [0, z + h * 0.6]])
  /** An upright slab: outline [r, z] from A towards B, `half` thick to either side; edges `top` picks go to another part. */
  const slice = (p: Part, A: XY, B: XY, half: number, c: Contour, cap: Part = p, top: (a: XY, b: XY) => boolean = () => false) => {
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n: XY = [(B[1] - A[1]) / l, -(B[0] - A[0]) / l], q = (P: XY, k: number): XY => [P[0] + n[0] * k, P[1] + n[1] * k]
    const R = face(q(A, half), q(B, half)), L = face(q(B, -half), q(A, -half))
    K.plate(p, R, c); K.plate(p, L, c.map(([s, z]): XY => [l - s, z]).reverse())
    c.forEach((a, i) => { const b = c[(i + 1) % c.length]; if (a[1] < 0.01 && b[1] < 0.01) return; K.quad(top(a, b) ? cap : p, L.at(l - a[0], a[1], 0), L.at(l - b[0], b[1], 0), R.at(b[0], b[1], 0), R.at(a[0], a[1], 0)) })
  }
  /** A round doorway in steps, each [width, depth of its wall]; the leaves stand at `back`. */
  const portal = (f: Facet, c: number, o: [number, number][], zs: number, back: number): Contour => {
    const C = o.map(([ww], i) => K.arch(c, ww, 0.04 + i * 0.02, zs, S(9)))
    o.forEach(([, d], i) => { const e = i < o.length - 1 ? o[i + 1][1] : -back; K.reveal(stone, f, C[i], d, C[i], e); if (i < o.length - 1) K.plate(stone, f, C[i], [C[i + 1]], e); else backing(slate, f, C[i], [], e) })
    return C[0]
  }
  /** Slats across an opening. */
  const louvres = (p: Part, f: Facet, c: number, ww: number, z0: number, z1: number, n: number, d0: number, d1: number) => { if (hi) for (let i = 0; i < n; i++) { const z = z0 + ((i + 0.35) * (z1 - z0)) / n; K.bar(p, f, [c - ww / 2, z], [c + ww / 2, z], ((z1 - z0) / n) * 0.42, d0, d1, 'e') } }

  /**
   * A Gothic window: splayed reveal, then a plate of tracery with its lights and foils cut through, glass behind.
   * `u` scales the tracery drawn for a window 2.25 m wide.
   */
  const gothic = (f: Facet, c: number, wi: number, z0: number, zs: number, o: { splay?: number; d?: number; two?: boolean } = {}): Contour => {
    const u = wi / 2.25, rise = 2.3 * u, sp = o.splay ?? 0.3, d = o.d ?? 0, seg = S(6, 2), a = K.pointed(c, wi + 2 * sp, z0 - sp * 0.6, zs, rise + sp * 1.3, seg), b = K.pointed(c, wi, z0, zs, rise, seg)
    const e = d - (hi ? 0.4 : 0.3)
    K.reveal(stone, f, a, d, b, e)
    if (!hi) {
      backing(glass, f, b, [], e - 0.15); K.reveal(stone, f, b, e, b, e - 0.15)
      if (u > 0.95) for (const s of [-1, 1]) K.bar(stone, f, [c + s * 0.36 * u + 0.09, z0], [c + s * 0.36 * u + 0.09, zs + 0.95 * u], 0.18, e - 0.15, e - 0.02, 'te')
      return a
    }
    const H: Contour[] = [], m = 0.13, n = o.two ? 2 : 3, lw = (wi - 0.12 - (n - 1) * m) / n
    for (let i = 0; i < n; i++) { const s = (i - (n - 1) / 2) * (lw + m), mid = n === 3 && i === 1; H.push(K.pointed(c + s, lw, z0 + 0.05, zs + (mid ? 0 : -0.35) * u, 0.5 * u, 3)) }
    if (o.two) H.push(K.roundel(c, zs + 1.02 * u, 0.5 * u, 12, 4))
    else H.push(K.roundel(c - 0.48 * u, zs + 0.76 * u, 0.36 * u, 9, 3), K.roundel(c + 0.48 * u, zs + 0.76 * u, 0.36 * u, 9, 3), K.roundel(c, zs + 1.47 * u, 0.4 * u, 12, 4))
    K.plate(stone, f, b, H, e)
    for (const h of H) K.reveal(stone, f, h, e, h, e - 0.14)
    backing(glass, f, K.rect(c - wi / 2, c + wi / 2, z0, zs + 1.95 * u), [], e - 0.14)
    return a
  }

  // ==== the tower
  // -- foot: only its long sides show over the aisle roofs, with two small windows to the north
  const H1 = 5.85, H2 = 5.5, tn = face([TX + H1, TY + H1], [TX - H1, TY + H1]), ts = face([TX - H1, TY - H1], [TX + H1, TY - H1])
  K.plate(stone, tn, K.rect(0, 2 * H1, 9, 14.7), [-17.1, -19.55].map((x) => win({ wall: stone, glass: slate }, tn, 0, { c: TX + H1 - x, w: 0.95, z0: 11.8, zs: 12.65, seg: S(6, 2), splay: hi ? 0.2 : 0, depth: 0.4 })))
  K.plate(stone, ts, K.rect(0, 2 * H1, 9, 14.7))
  { const e = face([TX + H1, TY - H1], [TX + H1, TY + H1]); K.plate(stone, e, K.whole(e, 9, 14.7)) } // it stands 0.3 m proud of the nave
  // -- the storey with the pointed blind arches
  const P1 = K.sq(TX, TY, H1), P2 = K.sq(TX, TY, H2)
  K.walls(P1, true).forEach((f, i) => { // 0 south, 1 east, 2 north, 3 west
    const A = [2.4, 5.85, 9.3].map((c, k) => {
      const inn: Contour[] = []
      if (k === 1 && i === 3) inn.push(sink(stone, f, K.arch(c, 1.4, 17, 19.2, S(7, 2)), hi ? -0.24 : -0.14, 0.5, hi ? [hole(f, K.arch(c + 0.12, 0.34, 17.2, 18.9, 3), -0.74, 0.12, red)] : []))
      if (k === 1 && i !== 3) inn.push(hole(f, K.arch(c, i === 0 ? 0.62 : 0.5, 16.4, 19.4, S(4, 2)), hi ? -0.24 : -0.14, 0.4, red))
      return sink(stone, f, K.pointed(c, 2.62, 14.95, 19.75, 1.5, S(6, 2)), 0, hi ? 0.24 : 0.14, i === 1 ? [] : inn)
    })
    K.plate(stone, f, K.whole(f, 14.7, 21.9), i === 1 ? [] : A)
  })
  // ledges in lead; the lower one runs along the front on a course of basalt
  const wz = K.walls(P1, true)
  K.moulding(slate, P1, true, [[0, 14.05], [0.12, 14.1], [0.3, 14.4], [0.3, 14.6]])
  K.moulding(lead, P1, true, [[0.3, 14.6], [0, 15]])
  if (hi) { // little corbels under the upper ledge
    for (const [i, f] of wz.entries()) if (i !== 1) for (let k = 0; k < 13; k++) K.bar(stone, f, [0.3 + k * 0.925 - 0.1, 21.52], [0.3 + k * 0.925 + 0.1, 21.52], 0.22, 0, 0.14, 't')
    K.moulding(stone, P1, true, [[0, 21.72], [0.24, 21.74], [0.24, 21.98]])
    K.moulding(lead, P1, true, [[0.24, 21.98], [0.36, 21.98], [0.36, 22.12], [-0.37, 22.9]])
  } else K.moulding(lead, P1, true, [[0, 21.7], [0.36, 21.98], [0.36, 22.12], [-0.37, 22.9]])
  // -- the bell storey: three fields under round-arched friezes, pairs of lights
  K.walls(P2, true).forEach((f, i) => {
    const D = hi ? -0.2 : 0, F: Contour[] = []
    for (const [k, c] of [2.32, 5.5, 8.68].entries()) {
      const inn: Contour[] = []
      if (i === 3 && k !== 1) inn.push(hole(f, K.rect(c - 0.33, c + 0.33, 29.4, 31.7), D, 0.4, slate))
      else if (hi) inn.push(K.biforium({ wall: stone, glass: slate, shaft: stone }, f, D, { c, w: i === 3 ? 1.2 : 1.36, z0: 29.1, zs: 31.15, lw: i === 3 ? 0.46 : 0.54, lz: 30.95, seg: 8, lseg: 4, step: 0.14, depth: 0.45, r: 0.09, sides: 5 }))
      else inn.push(hole(f, K.arch(c, 1.25, 29.1, 31.1, 3), D, 0.45, slate))
      if (i === 3 && k === 1) inn.push(hole(f, K.arch(c, 0.5, 32.02, 32.5, S(4, 2)), D, 0.25, red))
      if (k === 1 && (i === 0 || i === 3)) inn.push(win({ wall: stone, glass: slate }, f, D, { c, w: 1.0, z0: 23.75, zs: 26, seg: S(7, 2), depth: 0.4, splay: hi ? 0.18 : 0 }))
      if (k === 1 && i === 2) inn.push(hole(f, K.rect(c - 0.16, c + 0.16, 23.7, 26.3), D, 0.3, red))
      if (hi) { F.push(sink(stone, f, K.friezeField(c - 1.22, c + 1.22, 23.6, 33.25, 3, { seg: 5, leg: 0.2 }), 0, 0.2, inn)); if (i !== 3 || k === 1) { const n = 7; louvres(slate, f, c - 0.36, 0.54, 29.15, 31, n, D - 0.55, D - 0.36); louvres(slate, f, c + 0.36, 0.54, 29.15, 31, n, D - 0.55, D - 0.36) } } else F.push(...inn)
    }
    K.plate(stone, f, K.whole(f, 22, 34), F)
  })
  K.moulding(stone, P2, true, hi ? [[0, 33.5], [0.16, 33.58], [0.16, 33.72], [0.34, 33.8]] : [[0, 33.5], [0.4, 33.8]])
  K.moulding(red, P2, true, [[0.3, 33.8], [0.5, 33.86], [0.5, 34.06], [0.3, 34.06]])
  // -- the bell-shaped roof: a square at the eaves, an octagon under the gallery
  const oct = (h: number, k: number, z: number): V3[] => { const c = Math.max(0.02, h * k); return ([[-h + c, -h], [h - c, -h], [h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c]] as XY[]).map(([x, y]) => [TX + x, TY + y, z]) }
  const bell: [number, number, number][] = hi
    ? [[6.02, 0, 34.06], [6.02, 0, 34.16], [5.5, 0, 34.75], [5.12, 0, 35.55], [4.8, 0.02, 36.2], [4.5, 0.2, 36.8], [4.2, 0.4, 37.35], [3.85, 0.53, 37.85], [3.55, 0.586, 38.15]]
    : [[6.02, 0, 34.06], [5.3, 0, 35.1], [4.7, 0.05, 36.4], [4.2, 0.4, 37.35], [3.55, 0.586, 38.15]]
  const R0 = bell.map(([h, k, z]) => oct(h, k, z))
  for (let k = 0; k < R0.length - 1; k++) for (let i = 0; i < 8; i++) K.quad(slate, R0[k][i], R0[k][(i + 1) % 8], R0[k + 1][(i + 1) % 8], R0[k + 1][i])
  slate.cap(R0[0], false)
  for (const a of [0, 90, 180, 270]) { // red dormers
    const u = [Math.cos(a * DEG), Math.sin(a * DEG)], at = (o: number, s: number, z: number): V3 => [TX + u[0] * o - u[1] * s, TY + u[1] * o + u[0] * s, z], o = 5.4, b = 4.4, h = 0.36
    K.quad(red, at(o, -h, 35), at(o, h, 35), at(o, h, 35.95), at(o, -h, 35.95)); K.tri(red, at(o, -h, 35.95), at(o, h, 35.95), at(o, 0, 36.25))
    K.quad(lead, at(b, -h, 35), at(o, -h, 35), at(o, -h, 35.95), at(b, -h, 35.95)); K.quad(lead, at(o, h, 35), at(b, h, 35), at(b, h, 35.95), at(o, h, 35.95)); K.quad(lead, at(o, -h, 35), at(b, -h, 35), at(b, h, 35), at(o, h, 35))
    for (const s of [1, -1]) { const q: V3[] = [at(b, 0, 36.36), at(o + 0.15, 0, 36.36), at(o + 0.15, s * (h + 0.12), 35.88), at(b, s * (h + 0.12), 35.88)]; K.roofSlab(lead, s < 0 ? q.reverse() : q, 0.08) }
  }
  // -- the gallery
  const O = (r: number) => K.ngon(TX, TY, r), ring = (p: Part, r: number, prof: [number, number][]) => K.moulding(p, O(r), true, prof)
  ring(slate, 3.45, [[0, 38.05], [0.05, 38.4]]); ring(lead, 3.5, hi ? [[0, 38.35], [0.22, 38.5], [0.45, 38.52], [0.45, 38.74]] : [[0, 38.35], [0.45, 38.52], [0.45, 38.74]])
  lead.cap(O(3.95).map(([x, y]): V3 => [x, y, 38.74]), true)
  if (hi) for (const f of K.walls(O(3.5), true)) for (const s of [0.06, 1.45, 2.84]) K.bar(red, f, [s - 0.08, 38.12], [s + 0.08, 38.12], 0.3, -0.1, 0.24, 't')
  const box = (p: Part, r: number, z0: number, z1: number, t: number) => K.moulding(p, O(r), true, [[-t, z0], [t, z0], [t, z1], [-t, z1], [-t, z0]])
  if (hi) {
    box(gold, 3.72, 38.74, 38.88, 0.08); box(gold, 3.72, 39.5, 39.62, 0.07); box(red, 3.72, 39.62, 39.72, 0.12)
    K.walls(O(3.72), true).forEach((f) => { for (let i = 1; i < 8; i++) { const s = (i * f.w) / 8; for (const [a, b] of [[38.88, 39.5]]) { const h = 0.075; K.bar(gold, f, [s - h, a], [s + h, a], b - a, -0.05, 0.05, 't'); const g = f; K.quad(gold, g.at(s + h, a, -0.05), g.at(s - h, a, -0.05), g.at(s - h, b, -0.05), g.at(s + h, b, -0.05)) } } })
    for (const [x, y] of O(3.72)) { const a = Math.atan2(y - TY, x - TX), q = K.ngon(x, y, 0.15, 4, a), l = q.map(([X, Y]): V3 => [X, Y, 38.74]), t = q.map(([X, Y]): V3 => [X, Y, 39.8]); gold.loft([l, t]); gold.cap(t, true) }
  } else { box(gold, 3.72, 38.72, 39.6, 0.1); box(red, 3.72, 39.6, 39.74, 0.14) }
  // S-shaped scrolls between railing and drum
  for (const [x, y] of O(1)) {
    const a = Math.atan2(y - TY, x - TX), at = (r: number): XY => [TX + Math.cos(a) * r, TY + Math.sin(a) * r]
    const l: XY[] = hi ? [[3.26, 40.12], [3.38, 40.25], [3.54, 40.14], [3.54, 39.88], [3.34, 39.7], [3.08, 39.8], [2.98, 40.15], [2.86, 40.5], [2.72, 40.85], [2.78, 41.2], [3, 41.32], [3.17, 41.18], [3.12, 41], [2.98, 40.98]] : [[3.5, 39.75], [2.75, 40.4], [3, 41.3]]
    slice(gold, at(0), at(1), hi ? 0.17 : 0.18, band(l, hi ? 0.16 : 0.26))
  }
  // -- the drum with its louvres, cornice and dome
  K.walls(O(2.55), true).forEach((f) => {
    const c = f.w / 2, q = K.arch(c, 0.96, 41.15, 42.45, S(6, 2))
    K.plate(slate, f, K.whole(f, 38.74, 44.5), [hole(f, q, 0, 0.22, gold, gold)]); if (hi) for (let i = 0; i < 7; i++) { const z = 41.2 + i * 0.235, h = z < 42.35 ? 0.46 : Math.sqrt(Math.max(0.01, 0.23 - (z + 0.1 - 42.45) ** 2)) - 0.02; K.bar(gold, f, [c - h, z], [c + h, z], 0.1, -0.22, -0.05, 'e') }
  })
  ring(red, 2.55, hi ? [[0, 43.45], [0.13, 43.5], [0.13, 43.62], [0, 43.68]] : [[0, 43.4], [0.14, 43.55], [0, 43.7]])
  ring(gold, 2.55, hi ? [[0, 44.2], [0.12, 44.24], [0.12, 44.36], [0.32, 44.6], [0.32, 44.72]] : [[0, 44.2], [0.32, 44.7]])
  ring(red, 2.55, hi ? [[0.32, 44.7], [0.5, 44.78], [0.5, 44.9], [0.62, 44.98], [0.62, 45.14]] : [[0.32, 44.7], [0.62, 44.9], [0.62, 45.14]])
  const dome: [number, number][] = hi ? [[3.17, 45.14], [3.02, 45.45], [2.78, 45.95], [2.4, 46.5], [1.95, 46.95], [1.55, 47.25], [1.35, 47.55], [1.35, 47.7]] : [[3.17, 45.14], [2.75, 46], [2, 46.9], [1.35, 47.6]]
  slate.loft(dome.map(([r, z]) => O(r).map(([x, y]): V3 => [x, y, z]))); const dt = dome[dome.length - 1]
  lead.cap(O(dt[0]).map(([x, y]): V3 => [x, y, dt[1]]), true)
  // -- the open lantern under the crown
  for (const [x, y] of O(1.05)) { const a = Math.atan2(y - TY, x - TX), q = K.ngon(x, y, 0.14, 4, a); gold.loft([q.map(([X, Y]): V3 => [X, Y, dt[1] - 0.05]), q.map(([X, Y]): V3 => [X, Y, 50.1])]) }
  if (hi) for (const f of K.walls(O(1.12), true)) { const g = f; K.plate(gold, g, [[g.l(0), 50.1], [g.l(0), 49.55], [g.w * 0.28, 49.72], [g.w * 0.5, 49.9], [g.w * 0.72, 49.72], [g.r(0), 49.55], [g.r(0), 50.1]]); const b = [[g.r(-0.1), 50.1], [g.r(-0.1), 49.55], [g.w * 0.72, 49.72], [g.w * 0.5, 49.9], [g.w * 0.28, 49.72], [g.l(-0.1), 49.55], [g.l(-0.1), 50.1]] as XY[]; const e = face(g.at(g.w, 0, -0.1).slice(0, 2) as XY, g.at(0, 0, -0.1).slice(0, 2) as XY); K.plate(gold, e, b.map(([s, z]): XY => [g.w - s, z])); }
  red.cap(O(1.2).map(([x, y]): V3 => [x, y, 50.1]), false)
  ring(red, 1.2, hi ? [[0, 50.1], [0.14, 50.2], [0.14, 50.35], [0.34, 50.55], [0.34, 50.65], [0.52, 50.72], [0.52, 50.92]] : [[0, 50.1], [0.52, 50.6], [0.52, 50.92]])
  lead.cap(O(1.72).map(([x, y]): V3 => [x, y, 50.92]), true)
  // -- the crown: eight dark hoops set with gold balls, a gold ball and the cross on top
  const pearl = (x: number, y: number, z: number, r: number) => { const o = K.ngon(x, y, r * 0.95, hi ? 6 : 4).map(([a, b]): V3 => [a, b, z]), n = o.length; for (let i = 0; i < n; i++) { K.tri(gold, o[i], o[(i + 1) % n], [x, y, z + r]); K.tri(gold, o[(i + 1) % n], o[i], [x, y, z - r]) } }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 2 * Math.PI + Math.PI / 8, at = (r: number): XY => [TX + Math.cos(a) * r, TY + Math.sin(a) * r]
    const l: XY[] = hi ? [[1.5, 50.88], [1.68, 51.35], [1.7, 51.85], [1.55, 52.35], [1.2, 52.68], [0.8, 52.72], [0.45, 52.5], [0.15, 52.2]] : [[1.5, 50.88], [1.68, 52.1], [0.15, 52.7]]
    slice(slate, at(0), at(1), hi ? 0.07 : 0.1, band(l, hi ? 0.13 : 0.18))
    for (const [r, z, s] of hi ? [[1.62, 50.98, 0.2], [1.83, 51.6, 0.15], [1.74, 52.18, 0.13], [1.38, 52.7, 0.12], [0.95, 52.86, 0.1]] : [[1.68, 51.1, 0.3], [1.68, 52.3, 0.26]]) pearl(...at(r), z, s)
  }
  K.ball(gold, TX, TY, 51.2, 53.05, 0.46, S(10, 6))
  K.finialCross(gold, TX, TY, 53.4, 2, 1.25, hi ? 0.12 : 0.18, 'y')

  // ==== the west front: one wall across tower and aisles
  {
    const Y0 = 14.9, f = face([WX, Y0], [WX, -7.85]), s = (y: number) => Y0 - y, H: Contour[] = []
    const bays: [number, number, number, number, number, number][] = [[12.8, 2.72, 12.55, 0.7, 2, 3.05], [9.2, 3.45, 9.75, 0.7, 2, 3.05], [5.25, 3.3, 5.25, 0, 0, 0], [1.4, 3.3, 1.4, 1.1, 1.55, 3.05], [-2.4, 3.3, -2.9, 0.66, 1.9, 2.95], [-5.9, 2.62, -5.55, 0.66, 1.9, 2.95]]
    bays.forEach(([y, bw, wy, ww, z0, zs], k) => {
      const inn = k === 2
        ? portal(f, s(wy), hi ? [[2.8, -0.18], [2.3, -0.36], [1.76, -0.54]] : [[1.9, 0]], 2.25, 1.02)
        : win(w, f, hi ? -0.18 : 0, { c: s(wy), w: hi ? ww : ww + 0.2, z0, zs, seg: S(7, 2), depth: 0.3, splay: hi ? 0.2 : 0 })
      if (hi) H.push(sink(stone, f, segArch(s(y), bw, 0.02, 2.72, 4.06 - 2.72, 10), 0, 0.18, [inn])); else H.push(inn)
      if (k === 2 && hi) { const c = s(wy); for (const e of [-1, 1]) for (const [a, b] of [[0.35, 1.1], [1.2, 2.05]]) K.bar(slate, f, [c + e * 0.44 - 0.32, a], [c + e * 0.44 + 0.32, a], b - a, -1.04, -0.93); K.bar(slate, f, [c - 0.88, 2.15], [c + 0.88, 2.15], 0.14, -1.04, -0.85, 'e') }
    })
    for (const y of [12.55, 9.8, -5, -6.45]) H.push(win(w, f, 0, { c: s(y), w: hi ? 0.5 : 0.62, z0: 6.35, zs: 7.3, seg: S(6, 2), depth: 0.3, splay: hi ? 0.14 : 0 }))
    H.push(win(w, f, 0, { c: s(3.4), w: 1.05, z0: 9.3, zs: 11.3, seg: S(8), depth: 0.35, splay: hi ? 0.28 : 0 }))
    const top: Contour = [[s(-7.85), 8.45], [s(-4.95), 10.75], [s(-4.95), 12.7], [s(-2.7), 15.2], [s(-2.7), 14.7], [s(9), 14.7], [s(9), 13.2], [0, 8.75]]
    K.plate(stone, f, [[0, 0], [s(-7.85), 0], ...top], H)
    // the same wall from behind, over the aisle roofs, and its coping
    const b = face([WX + 0.75, -7.85], [WX + 0.75, Y0]), t = (y: number) => y + 7.85
    K.plate(stone, b, [[t(9), 9.5], [t(Y0), 7.5], [t(Y0), 8.75], [t(9), 13.2]]); K.plate(stone, b, [[0, 7.5], [t(-4.95), 9.5], [t(-4.95), 10.75], [0, 8.45]])
    const cop = (ya: number, za: number, yb: number, zb: number) => K.roofSlab(slate, [[WX - 0.14, ya, za], [WX - 0.14, yb, zb], [WX + 0.86, yb, zb], [WX + 0.86, ya, za]], 0.16)
    cop(15.1, 8.72, 9, 13.34); cop(-4.95, 10.88, -8, 8.44)
    if (hi) { // basalt pilasters with their caps, and the plinth
      for (const [y, h] of [[14.53, 0.3], [11.18, 0.19], [7.19, 0.22], [3.325, 0.205], [-0.5, 0.18], [-4.32, 0.2], [-7.53, 0.25]]) { K.bar(slate, f, [s(y) - h, 0], [s(y) + h, 0], 2.55, -0.02, 0.16); K.bar(slate, f, [s(y) - h - 0.16, 2.5], [s(y) + h + 0.16, 2.5], 0.18, -0.02, 0.26) }
      for (const [a, c] of [[14.2, 11.43], [10.97, 7.45], [6.9, 6.78], [3.75, 3.56], [3.08, -0.26], [-0.74, -4.13], [-4.53, -7.22]]) K.bar(slate, f, [s(a), 0], [s(c), 0], a > 7 ? 0.72 : 0.44, -0.18, 0.09)
    } else for (const [y, h] of [[14.53, 0.3], [11.18, 0.21], [7.19, 0.24], [3.325, 0.22], [-0.5, 0.2], [-4.32, 0.22], [-7.53, 0.25]]) K.bar(slate, f, [s(y) - h, 0], [s(y) + h, 0], 2.7, 0, 0.16)
    { const e = face([WX, -7.85], [X0S, -7.85]); K.plate(stone, e, K.whole(e, 0, 8.45)); for (const [y, z] of [[Y0, 8.75]]) { const n = face([WX + 0.75, y], [WX, y]); K.plate(stone, n, K.whole(n, 7.5, z)) } }
    // the stair beside the tower
    const X1 = -20.8, sf = face([WX, -4.95], [X1, -4.95]); K.plate(stone, sf, K.whole(sf, 9.5, 12.7)); const se = face([X1, -4.95], [X1, -2.7]); K.plate(stone, se, [[0, 9.5], [2.25, 9.5], [2.25, 15.2], [0, 12.7]])
    K.roofSlab(slate, [[WX - 0.12, -5.2, 12.56], [X1 + 0.15, -5.2, 12.56], [X1 + 0.15, -2.6, 15.45], [WX - 0.12, -2.6, 15.45]], 0.18)
  }

  // ==== the nave
  const NX0 = TX + H1 - 0.1, NX1 = 14.2, NH = 5.55, ZW = 17.85
  for (const side of [1, -1]) {
    const f = side > 0 ? face([NX1, AY + NH], [NX0, AY + NH]) : face([NX0, AY - NH], [NX1, AY - NH]), s = (x: number) => (side > 0 ? NX1 - x : x - NX0), H: Contour[] = []
    for (const x of [-9, -4.6, -0.2, 4.2, 8.6]) {
      const c = s(x)
      if (hi) {
        H.push(win(w, f, 0, { c, w: 1.02, z0: 12.05, zs: 14.05, seg: 8, depth: 0.3, splay: 0.24 }))
        for (const e of [-1, 1]) { H.push(sink(stone, f, K.arch(c + e * 1.47, 0.98, 12, 13.95, 6), 0, 0.2)); const [X, Y] = f.at(c + e * 0.86, 0, 0); K.engaged(slate, X, Y, 12, 13.95, 0.1, f.n(0)); const q = 0.14; K.quad(slate, f.at(c + e * 0.86 - q, 13.95, -0.1), f.at(c + e * 0.86 - q, 13.95, q), f.at(c + e * 0.86 + q, 13.95, q), f.at(c + e * 0.86 + q, 13.95, -0.1)) }
        if (x < 8) K.bar(stone, f, [c + (side > 0 ? -1 : 1) * 2.2 - 0.15, 12], [c + (side > 0 ? -1 : 1) * 2.2 + 0.15, 12], 1.9, -0.01, 0.07)
      } else H.push(win(w, f, 0, { c, w: 1.3, z0: 12.05, zs: 14.05, seg: 3, depth: 0.35 }))
    }
    K.plate(stone, f, K.whole(f, 9, ZW), H)
    if (hi) K.moulding(stone, side > 0 ? [[NX1, AY + NH], [NX0, AY + NH]] : [[NX0, AY - NH], [NX1, AY - NH]], false, [[0, 11.78], [0.14, 11.84], [0.14, 11.94], [0, 12]])
  }
  const nr = 24.4, sl = (nr - 17.55) / (NH + 0.45)
  for (const e of [1, -1]) { const q: V3[] = [[NX0, AY, nr], [NX0, AY - e * (NH + 0.45), 17.55], [NX1, AY - e * (NH + 0.45), 17.55], [NX1, AY, nr]]; K.roofSlab(slate, e < 0 ? q.reverse() : q, 0.22) }
  void sl
  if (hi) for (const [x, e] of [[-3.5, 1], [10.6, -1]]) { const y = AY + e * 4.2, z = nr - (4.2 * (nr - 17.55)) / 6; K.block(lead, x - 0.35, x + 0.35, y - 0.5, y + 0.5, z - 0.5, z + 0.62, 0.45, e > 0 ? 'n' : 's') }

  // ==== the choir
  const CX0 = 14, CXE = 32, XE = 35.1, CP: XY[] = [[CX0, AY - NH], [CXE, AY - NH], [XE, AY - 2.25], [XE, AY + 2.25], [CXE, AY + NH], [CX0, AY + NH]], CT = 18.1
  K.walls(CP).forEach((f, i) => {
    const long = i === 0 || i === 4, x = [16.55, 21.15, 25.7, 30.25], at = long ? x.map((v) => (i ? CXE - v : v - CX0)) : [f.w / 2]
    K.plate(stone, f, K.whole(f, 0, CT), at.map((c) => gothic(f, c, 2.2, 3.75, 13.2, { splay: hi ? 0.32 : 0.12 })))
  })
  if (hi) { K.moulding(stone, CP, false, [[0.18, 0], [0.18, 2.95], [0, 2.95]]); K.moulding(lead, CP, false, [[0.18, 2.95], [0.24, 2.95], [0.24, 3.06], [0, 3.4]]); K.moulding(stone, CP, false, [[0, 17.2], [0.14, 17.28], [0.14, 17.42], [0, 17.5]]) }
  K.moulding(stone, CP, false, hi ? [[0, 17.75], [0.14, 17.84], [0.14, 17.94], [0.34, 18.1]] : [[0, 17.7], [0.34, 18.1]])
  { // roof: two sides and a hip of three
    const e = K.walls(CP), o = 0.42, z = 18.1, q = [e[0].at(0, z, o), ...[1, 2, 3, 4].map((i) => e[i].at(e[i].l(o), z, o)), e[4].at(e[4].w, z, o)], A: V3 = [CXE, AY, 27.2], B: V3 = [CX0, AY, 27.2]
    const up = q.map(([x, y]): V3 => [x, y, z + 0.16]); for (let i = 0; i < 5; i++) K.quad(slate, q[i], q[i + 1], up[i + 1], up[i])
    K.quad(slate, up[0], up[1], A, B); K.quad(slate, up[4], up[5], B, A); for (const i of [1, 2, 3]) K.tri(slate, up[i], up[i + 1], A)
    for (let i = 1; i < 5; i++) K.tri(slate, q[0], q[i + 1], q[i])
    K.tri(slate, up[5], up[0], B); K.quad(slate, q[5], q[0], up[0], up[5])
    // the green crest along the ridge
    if (hi) {
      for (const [a, b] of [[27.12, 27.26], [27.62, 27.7]]) K.block(lead, CX0 + 0.08, CXE, AY - 0.06, AY + 0.06, a, b)
      for (let i = 0; i < 40; i++) { const x = CX0 + 0.22 + i * 0.451; K.block(lead, x - 0.07, x + 0.07, AY - 0.045, AY + 0.045, 27.2, 27.84) }
    } else K.block(lead, CX0 + 0.08, CXE, AY - 0.12, AY + 0.12, 27, 27.7)
    for (const x of [CX0 + 0.1, CXE - 0.1]) { // finials: a stem, an open bud
      const r = (h: number, d: number) => K.ngon(x, AY, d, S(8, 4)).map(([a, b]): V3 => [a, b, h]), L: [number, number][] = hi ? [[27.1, 0.16], [27.9, 0.1], [28.05, 0.2], [28.15, 0.1], [28.5, 0.3], [28.85, 0.36], [29.2, 0.24], [29.5, 0.08], [29.75, 0.03]] : [[27.1, 0.18], [28, 0.14], [28.7, 0.42], [29.6, 0.04]]
      const R = L.map(([h, d]) => r(h, d)); lead.loft(R); lead.cap(R[R.length - 1], true)
    }
  }
  const buttress = (x: number, y: number, a: number, foot = true) => {
    const at = (r: number): XY => [x + Math.cos(a) * r, y + Math.sin(a) * r], h = 0.475
    const c: Contour = foot
      ? hi ? [[-0.5, 0], [1.35, 0], [1.35, 2.95], [1.43, 2.95], [1.43, 3.05], [1.12, 4], [1.12, 8.3], [1.2, 8.3], [1.2, 8.4], [1, 8.95], [1, 12.9], [1.08, 12.9], [1.08, 13], [0.88, 13.5], [0.88, 19], [-0.5, 19]] : [[-0.5, 0], [1.35, 0], [1.35, 3], [1.1, 4], [1.1, 8.4], [0.88, 13.4], [0.88, 19], [-0.5, 19]]
      : [[-0.5, 9], [0.88, 9], [0.88, 19], [-0.5, 19]]
    slice(stone, at(0), at(1), h, c, lead, (p, q) => p[0] > q[0] && q[1] > p[1] && p[0] > 0 && q[1] < 14)
    const V = (r: number, s: number, z: number): V3 => [x + Math.cos(a) * r - Math.sin(a) * s, y + Math.sin(a) * r + Math.cos(a) * s, z]
    K.tri(stone, V(0.88, -h, 19), V(0.88, h, 19), V(0.88, 0, 19.72))
    for (const s of [1, -1]) { const o = h + 0.1, q: V3[] = [V(-1.1, 0, 19.9), V(1, 0, 19.9), V(1, s * o, 19), V(-1.1, s * o, 19)]; if (hi) K.roofSlab(lead, s < 0 ? q.reverse() : q, 0.1); else { const g: V3[] = [V(-1.1, 0, 19.72), V(0.88, 0, 19.72), V(0.88, s * h, 19), V(-1.1, s * h, 19)]; if (s < 0) g.reverse(); K.quad(lead, g[0], g[1], g[2], g[3]) } }
  }
  for (const x of [14.7, 18.85, 23.45, 28]) { buttress(x, AY + NH, Math.PI / 2, x > 15); buttress(x, AY - NH, -Math.PI / 2, x > 15) }
  for (const e of [1, -1]) { buttress(CXE, AY + e * NH, e * 68 * DEG); buttress(XE, AY + e * 2.25, e * 22 * DEG) }

  // ==== north aisle and north transept (no open photo shows their walls close up)
  {
    const f = K.walls([[6, 14.9], [WX, 14.9]])[0]
    K.plate(stone, f, K.whole(f, 0, 8.9), [4, 0, -3.9, -9, -14, -20.2].map((x) => win(w, f, 0, { c: 6 - x, w: hi ? 1.3 : 1.45, z0: 3.4, zs: 5.5, seg: S(8, 2), depth: 0.35, splay: hi ? 0.25 : 0 })))
    if (hi) { K.moulding(slate, [[6, 14.9], [WX, 14.9]], false, [[0.1, 0], [0.1, 1.1], [0, 1.2]]); K.moulding(stone, [[6, 14.9], [WX + 0.02, 14.9]], false, [[0, 8.3], [0.12, 8.4], [0.12, 8.54], [0, 8.6]]) }
    K.roofSlab(slate, [[WX + 0.4, 8.5, 11.35], [6.2, 8.5, 11.35], [6.2, 15.15, 8.98], [WX + 0.4, 15.15, 8.98]], 0.18)
    K.roofSlab(slate, [[6.07, 8.5, 11.33], [15.1, 8.5, 11.33], [15.1, 12.4, 9.95], [6.07, 12.4, 9.95]], 0.18)
    if (hi) for (let x = -23; x < 5.5; x += 1.9) K.roofSlab(slate, [[x - 0.05, 8.3, 11.52], [x + 0.05, 8.3, 11.52], [x + 0.05, 15.05, 9.11], [x - 0.05, 15.05, 9.11]], 0.12)
    const T = K.walls([[15, 8.65], [15, 18.9], [6, 18.9], [6, 8.65]])
    K.plate(stone, T[0], K.whole(T[0], 0, 10.7)); K.plate(stone, T[2], K.whole(T[2], 0, 10.7))
    K.plate(stone, T[1], [[0, 0], [9, 0], [9, 10.98], [4.5, 15.92], [0, 10.98]], [gothic(T[1], 4.5, 3.1, 3.8, 6.4, { splay: hi ? 0.35 : 0.1 })])
    K.gableCoping(stone, T[1], 4.5, 4.62, 10.95, 16.1, 0.26, 0.18)
    // its roof: gabled to the north, hipped towards the nave
    const z = 10.72, r = 16, A: V3 = [10.5, 18.95, r], B: V3 = [10.5, 13.9, r], q: V3[] = [[15.3, 18.95, z], [5.7, 18.95, z], [5.7, 9.9, z], [15.3, 9.9, z]]
    K.quad(slate, q[3], q[0], A, B); K.quad(slate, q[1], q[2], B, A); K.tri(slate, q[2], q[3], B); K.quad(slate, q[0], q[3], q[2], q[1])
  }

  // ==== south: the flat-roofed inner aisle with its small apse, and the Gothic aisle
  K.roofSlab(lead, [[WX + 0.55, -8.2, 10.93], [14.9, -8.2, 10.93], [14.9, -2.4, 11.1], [WX + 0.55, -2.4, 11.1]], 0.25)
  { const g = face([WX + 0.5, -4.9], [WX + 0.5, -7.95]); K.plate(stone, g, K.whole(g, 8, 11.16)) } // up to it behind the parapet
  const ie = face([15, -7.8], [15, -2.45]); K.plate(stone, ie, K.whole(ie, 0, 11.16))
  if (hi) { K.moulding(stone, [[15, -7.8], [15, -2.5]], false, [[0, 10.3], [0.16, 10.44], [0.16, 10.68], [0, 10.7]]); for (let x = -19; x < 14; x += 2.1) K.block(lead, x - 0.04, x + 0.04, -7.6, -2.6, 10.9, 11.13) }
  {
    const n = S(8, 5), r = 1.72, cy = -5.1, ap = K.arc(15, cy, r, -90, 90, n)
    K.walls(ap, false, true).forEach((f) => K.plain(stone, f, 0, 5.1)); K.moulding(stone, ap, false, [[0, 4.85], [0.14, 4.98], [0.14, 5.1]], true)
    const e = K.arc(15, cy, r + 0.24, -90, 90, n).map(([x, y]): V3 => [x, y, 5.05]); K.coneRoof(slate, e, [15, cy, 7.8], { round: true, floor: true })
    if (hi) for (const s of [1, -1]) K.bar(slate, ie, s > 0 ? [2.7, 7.8] : [2.7 - r - 0.26, 5.02], s > 0 ? [2.7 + r + 0.26, 5.02] : [2.7, 7.8], 0.12, 0, 0.14)
  }
  {
    const X0 = X0S, X1 = 15.05, YS = -17, YN = -7.75, RY = -12.1, RZ = 16.9, k = 1.35, F = K.walls([[X0, YN], [X0, YS], [X1, YS], [X1, YN]]), s = (x: number) => x - X0, ZT = 10.3
    // west gable
    const g = F[0], yy = (y: number) => YN - y
    const gx = hi ? [hole(g, K.pointed(yy(RY), 0.62, 10.6, 12.6, 0.8, 3), 0, 0.35, slate)] : [hole(g, K.rect(yy(RY) - 0.35, yy(RY) + 0.35, 10.6, 13), 0, 0.35, slate)]
    if (hi) gx.push(hole(g, K.rect(5.9, 7.5, 1.3, 2.3), 0, 0.12, slate)) // the notice case
    K.plate(stone, g, [[0, 0], [yy(YS), 0], [yy(YS), ZT], [yy(RY), RZ - 0.1], [0, RZ - 0.1 - yy(RY) * k]], gx)
    { const c = yy(RY), v = 0.3; for (const [a, b] of [[[yy(YS) + 0.3, RZ - (yy(YS) + 0.3 - c) * k], [c, RZ]], [[c, RZ], [-0.3, RZ - (c + 0.3) * k]]] as [XY, XY][]) K.fill(stone, g, [[b[0], b[1] - v * 1.6], [a[0], a[1] - v * 1.6], a, b], 0.16)
      const P: Contour = [[-0.3, RZ - (c + 0.3) * k - v * 1.6], [c, RZ - v * 1.6], [yy(YS) + 0.3, RZ - (yy(YS) + 0.3 - c) * k - v * 1.6], [yy(YS) + 0.3, RZ - (yy(YS) + 0.3 - c) * k], [c, RZ], [-0.3, RZ - (c + 0.3) * k]]
      P.forEach((a, i) => { const b = P[(i + 1) % 6]; K.quad(stone, g.at(...a, -0.3), g.at(...b, -0.3), g.at(...b, 0.16), g.at(...a, 0.16)) }) }
    // south wall
    const f = F[1], H: Contour[] = [4.6, 0.5, -3.35, -11.4, -15.8, -20.6].map((x) => gothic(f, s(x), 1.62, 3.75, 6.75, { splay: hi ? 0.26 : 0.1, d: 0 }))
    if (hi) { // the wide window: four lights in two pairs under one low arch
      const c = s(11.2), a = K.pointed(c, 4.7, 3.55, 6.7, 3.05, 8), b = K.pointed(c, 4.1, 3.75, 6.7, 2.7, 8), e = -0.4, L: Contour[] = []
      K.reveal(stone, f, a, 0, b, e)
      for (const q of [-1.5, -0.5, 0.5, 1.5]) L.push(K.pointed(c + q * 0.995, 0.86, 3.8, Math.abs(q) > 1 ? 6.2 : 6.6, 0.55, 3))
      L.push(K.roundel(c, 8.3, 0.8, 16, 4), K.roundel(c - 1.3, 7.35, 0.46, 9, 3), K.roundel(c + 1.3, 7.35, 0.46, 9, 3))
      K.plate(stone, f, b, L, e); for (const h of L) K.reveal(stone, f, h, e, h, e - 0.14); backing(glass, f, K.rect(c - 2.05, c + 2.05, 3.75, 9.15), [], e - 0.14); H.push(a)
    } else { const c = s(11.2); H.push(hole(f, K.pointed(c, 4.3, 3.7, 6.7, 2.8, 3), 0, 0.45, glass)); for (const q of [-1, 0, 1]) K.bar(stone, f, [c + q + 0.09, 3.7], [c + q + 0.09, 8.4], 0.18, -0.45, -0.25, 'te') }
    // portal bay under its gable, a little in front of the wall
    const px0 = -9.75, px1 = -5.05, pc = 2.35, PF = K.walls([[px0, YS], [px0, YS - 0.3], [px1, YS - 0.3], [px1, YS]])
    const p = PF[1], pz = 10.35, top = 14.75, inn: Contour[] = []
    { const seg = S(7, 2), o: [number, number, number][] = hi ? [[3.3, 2.75, 0], [2.95, 2.5, -0.25], [2.6, 2.25, -0.5]] : [[3, 2.6, 0], [2.6, 2.25, -0.5]], C = o.map(([ww, r]) => K.pointed(pc, ww, 0, 6.5, r, seg))
      for (let i = 0; i < o.length - 1; i++) { K.reveal(stone, p, C[i], o[i][2], C[i], o[i + 1][2], false); K.plate(stone, p, C[i], [C[i + 1].map(([a, b]): XY => [a, Math.max(b, 0.001)])], o[i + 1][2]) }
      const b = C[C.length - 1], d = -0.5
      K.reveal(stone, p, b, d, b, d - 0.3, false)
      const door = K.rect(pc - 1.28, pc + 1.28, 0.002, 3.5); K.fill(red, p, K.rect(pc - 1.31, pc + 1.31, 0, 3.6), d - 0.3)
      void door
      if (hi) {
        const L = [K.pointed(pc - 0.6, 1, 4, 6.3, 0.75, 4), K.pointed(pc + 0.6, 1, 4, 6.3, 0.75, 4), K.roundel(pc, 7.62, 0.55, 12, 4)]
        const up = b.map(([a, z]): XY => [a, Math.max(z, 3.6)]); K.plate(stone, p, up, L, d - 0.3); for (const h of L) K.reveal(stone, p, h, d - 0.3, h, d - 0.44); backing(glass, p, K.rect(pc - 1.25, pc + 1.25, 3.9, 8.3), [], d - 0.44)
        for (const e of [-1, 1]) for (const [z0, z1] of [[0.6, 1.6], [1.75, 3.2]]) K.bar(red, p, [pc + e * 0.65 - 0.48, z0], [pc + e * 0.65 + 0.48, z0], z1 - z0, d - 0.31, d - 0.22)
        K.bar(slate, p, [pc - 0.05, 0.3], [pc + 0.05, 0.3], 3.2, d - 0.31, d - 0.16)
        K.bar(stone, p, [pc - 1.3, 3.5], [pc + 1.3, 3.5], 0.22, d - 0.31, d - 0.1, 'e')
      } else { K.plate(glass, p, b.map(([a, z]): XY => [a, Math.max(z, 3.6)]), [], d - 0.3); K.bar(stone, p, [pc + 0.1, 3.6], [pc + 0.1, 7.6], 0.2, d - 0.3, d - 0.1, 'te') }
      inn.push(C[0].map(([a, z]): XY => [a, z])) }
    const PC = inn[0], rest: Contour = [[0, 0], PC[0], ...PC.slice(2).reverse(), PC[1], [4.7, 0], [4.7, pz], [pc, top - 0.1], [0, pz]]
    K.plate(stone, p, rest, [hole(p, K.roundel(pc, 12.3, 0.42, S(12, 6)), 0, 0.3, slate)])
    K.plain(stone, PF[0], 0, pz); K.plain(stone, PF[2], 0, pz)
    K.gableCoping(stone, p, pc, 2.55, pz + 0.08, top + 0.12, 0.3, 0.16)
    { const back = RY - (RZ - top) / k, z0 = pz - 0.3 // the gable's roof runs back into the main one
      for (const e of [1, -1]) { const xe = -7.4 + e * 2.6, xb: V3 = [xe, RY - (RZ - z0) / k + 0.4, z0], q: V3[] = [[-7.4, YS - 0.2, top + 0.1], [-7.4, back + 0.3, top + 0.1], xb, [xe, YS - 0.2, z0]]; K.roofSlab(slate, e > 0 ? q.reverse() : q, 0.14) } }
    K.plate(stone, f, K.whole(f, 0, ZT), [...H, K.rect(s(px0) + 0.15, s(px1) - 0.15, 0.4, 9.9)])
    // piers between the windows, string course, the set-back beside the wide window
    const pier = (x: number, h: number, d: number, z1: number) => { const q = (o: number, z: number): V3[] => [f.at(s(x) - h, z, o), f.at(s(x) + h, z, o)], [a, b] = q(d, 0), [c, e] = q(d, z1), [m, n] = q(0, z1 + d * 1.1), [u, v] = q(0, 0); K.quad(stone, a, b, e, c); K.quad(stone, c, e, n, m); K.quad(stone, u, a, c, u.slice(0, 2).concat(z1) as V3); K.tri(stone, u.slice(0, 2).concat(z1) as V3, c, m); K.quad(stone, b, v, v.slice(0, 2).concat(z1) as V3, e); K.tri(stone, e, v.slice(0, 2).concat(z1) as V3, n) }
    for (const x of [2.55, -1.45, -13.6, -18.2]) pier(x, 0.42, 0.34, 7.2)
    if (hi) { pier(-23.55, 0.5, 0.3, 7.2); pier(7.72, 0.98, 0.3, 7.25); pier(14.4, 0.66, 0.3, 7.25); pier(-4.98 + 0.3, 0.2, 0.2, 7.2) }
    if (hi) for (const [a, b] of [[-23.05, -18.62], [-17.78, -14.02], [-13.18, px0], [px1, -4.88], [-4.48, -1.87], [-1.03, 2.13], [2.97, 6.74], [8.7, 13.74]]) K.bar(stone, f, [s(a), 3.28], [s(b), 3.28], 0.16, -0.02, 0.12)
    if (hi) { K.moulding(slate, [[X0, YN], [X0, YS], [px0, YS]], false, [[0.1, 0], [0.1, 0.62], [0, 0.72]]); K.moulding(slate, [[px1, YS], [X1, YS], [X1, YN]], false, [[0.1, 0], [0.1, 1.3], [0, 1.4]]); K.moulding(stone, [[X0, YN], [X0, YS + 0.001]], false, [[0, 3.24], [0.14, 3.3], [0.14, 3.4], [0, 3.5]]) }
    K.plate(stone, F[2], [[0, 0], [F[2].w, 0], [F[2].w, 11.05], [0, 9.95]])
    if (hi) K.moulding(stone, [[X1, YS + 0.001], [X1, YN]], false, [[0, 3.24], [0.14, 3.3], [0.14, 3.4], [0, 3.5]])
    K.moulding(stone, [[X0, YS], [px0, YS]], false, string(9.62, 0.22, 0.36)); K.moulding(stone, [[px1, YS], [X1, YS], [X1, YN]], false, string(9.62, 0.22, 0.36))
    // roof with an eastern hip
    const o = 0.38, zS = RZ - (RY - (YS - o)) * k, zN = RZ - (YN + 0.05 - RY) * k, B: V3 = [12.7, RY, RZ], A: V3 = [X0 + 0.3, RY, RZ], q: V3[] = [[X0 + 0.3, YS - o, zS], [X1 + o, YS - o, zS], [X1 + o, YN + 0.05, zN], [X0 + 0.3, YN + 0.05, zN]]
    K.quad(slate, q[0], q[1], B, A); K.quad(slate, q[2], q[3], A, B); K.tri(slate, q[1], q[2], B); K.tri(slate, q[3], q[0], A); K.quad(slate, q[3], q[2], q[1], q[0])
  }

  return [
    { part: stone, material: { ...finish('tuff-stone', 0xc3b8a0), floodlight: flood } },
    { part: slate, material: finish('slate-basalt', 0x6d6f72) },
    { part: lead, material: finish('lead-patina', 0xa0b1ad) },
    { part: gold, material: { ...finish('gold-paint', 0xdba437), floodlight: () => 0.85 } },
    { part: red, material: { ...finish('red-paint', 0xa63c30), floodlight: ([, , z]: V3) => (z > 33 ? 0.8 : 0.25) } },
    { part: glass, material: PALETTE.window },
  ]
}
/** Night: the tower stands in warm light from top to bottom, the front below it gets less, the long sides least. */
function flood([x, y, z]: V3, n: V3) {
  const u = n[2] > 0.5 ? 0.3 : 1
  if (z > 13.5 && x < -12) return u * 0.6
  return u * (x < -24 && y < 15 ? 0.4 : 0.15)
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-ursula.glb', 5700, 243e3], [true, 'cologne-st-ursula.detail.glb', 38000, 1.48e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Ursula', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
