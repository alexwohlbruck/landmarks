/**
 * Daikin Park, Houston (2000, HOK Sport with Molina & Associates; Minute
 * Maid Park until 2025, Enron Field before that), the Astros' ballpark.
 * Procedural, CC0-1.0, no textures.
 *   bun generators/hou-daikin-park.ts   (writes the low and the detail GLB)
 *
 * What makes it read as itself: the closed retractable roof, one high white
 * panel in the middle with a lower one either side, each step a face of
 * trusses in mint steel; steep mint slopes down to the rail on the east
 * and a tall glass wall in steel lattice on Crawford Street; the rails carried
 * north past the bowl on an arcade of arched steel bents that ends in a
 * raking frame on a stone abutment; fixed white roofs at both ends; brick
 * pavilions with arched windows and mint sheds along Texas Avenue; and the
 * open brick clock tower on the corner.
 *
 * Frame: x along the street grid's "east" (bearing 124.8, Texas Avenue), y
 * along its "north" (bearing 34.8, Crawford Street), z up, metres. Placed at
 * bearing 34.8 on the area centroid of OSM way/129025430. z = 0 is the
 * playing field; the streets are 7.1 to 7.3 m above it.
 *
 * Roof pose: closed (the usual pose, and the one in the USGS NAIP
 * orthophoto). The 2018 lidar caught the roof open, which gives the panels'
 * profiles; the closed positions come from NAIP's step lines and from photo
 * p07, which shows the closed step faces. The photos p01, p05, hi and en
 * show it open: they were used for the truss pattern and the colours only.
 *
 * Measured, USGS 3DEP lidar TX_Coastal_B1_2018 (2018 flight), metres above
 * the field:
 * - high panel: eave 55.2 at x -92.5, crest 76.1, 61.9 at x 69, then down to
 *   the rail at x 83.3; 75 m long, closed at y -64.2 to 10.8 (NAIP);
 * - lower panels: eave 48.1 at x -85, crest 63, 51 at x 73, down to x 80.6;
 *   closed at y -100.3 to -64.2 and 10.8 to 47.3;
 * - fixed south roof y -122 to -99: 46.1 at its crest, rising 0.163 m per
 *   metre towards the field; the north one (y 48 to 70.5) is its mirror;
 * - east deck 39.2 to 41.2, x 69 to 90.3, running north to y 124.5;
 * - wall on Crawford Street 17.9, the train's track on it 19.4;
 * - Texas Avenue pavilions: face y -131.2, eave 33.3, top 35.4; sheds 27.8
 *   to 34; clock tower 14.9 m square, roof 52; east pavilions to x 103.5;
 *   canopies about 15; north service wing 13.7 and 18.2.
 * Measured by fitting cameras to photos p01 (5 to 9 px of 2212) and p07 (1
 * to 6 px of 2576) and drawing the planes over them: truss nodes every
 * 12.8 m, 11 m deep; arcade bay 9.35 m and arch heights; windows, bands and
 * arches of the Texas Avenue front; the tower's stages; the pavilion, the
 * mint shed and the brick blocks on the north side.
 *
 * Published: roof 242 ft high; moving glass wall (Walter P Moore,
 * https://www.walterpmoore.com/projects/daikin-park); three independent
 * panels (https://www.uni-systems.com/projects/retractable-roof-minute-maid-park).
 *
 * Photos (Wikimedia Commons), compared against the renders:
 * - p01 "Minute Maid Park - Houston, Texas - DSC01317.JPG", Daderot, CC0
 *   (2012, roof OPEN: Texas Avenue front from above);
 * - p07 "Minute Maid Park exterior 2019-10-29.jpg", Thank You (21 Millions+)
 *   views, CC BY 2.0 (roof CLOSED: arcade, step faces, north side);
 * - p05 "Minute Maid Park outside nima.JPG", زرشک, CC BY-SA 3.0 (OPEN: the
 *   arcade, its end frame and the north side);
 * - hi "Aerial view in 2014 of Houston, Texas, ... LCCN2014632177.tif"
 *   (captioned Reliant Stadium, but it shows this park), Carol M.
 *   Highsmith, Library of Congress, public domain (2014, OPEN);
 * - en "Enron Stadium, Houston, Texas LCCN2011631609.tif", Carol M.
 *   Highsmith, public domain (inside, OPEN: truss faces);
 * - g10 "Houston, Texas (2024) - 10.jpg", Another Believer, CC BY-SA 4.0
 *   (2024, inside, CLOSED: glass wall, the train inside the glass);
 * - "The Plaza at Minute Maid Park.jpg" and "Minute Maid Park - Crawford
 *   Street at Texas Avenue.JPG", Brian Reading, CC BY-SA 3.0 (lattice of the
 *   glass wall, the street wall, the plaza canopy);
 * - "MinuteMaidParkExteriorHouston.JPG", WhisperToMe, public domain (a
 *   pavilion close up);
 * - "Entree du Minute Maid Park (3432269823).jpg", Mark Hodgins, CC BY 2.0
 *   (2009, the canopy at the home plate gate).
 *
 * Estimated: the fronts on the east side (their plan and heights are lidar,
 * no open photo shows them) and the concourse windows behind the arcade; the
 * height of the north-west brick blocks (28.4); the number of lattice bars in
 * the glass wall; the windows of the north wing; the hour on the clock.
 *
 * Left out: the train (it stands inside the closed glass); name signs and
 * advertising (every open photo of them shows an old name) and the
 * sponsor's clock face, drawn as a plain dial; the seats, scoreboards and
 * lights under the roof; the small mint arch by the abutment; Union Station
 * (OSM way/44129794), a separate building that the map draws itself.
 *
 * Elevation 0: the map's terrain already holds the pit of the field, so
 * y = 0 lands on it by itself. The walls run down to the field all round and
 * the streets cover their lowest 7 m.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'

type XY = [number, number]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mix = (a: V3, b: V3, t: number): V3 => add(a, sub(b, a), t)
/** Piecewise-linear profile through [x, z] points. */
const profile = (pts: XY[]) => (x: number) => {
  let i = 1
  while (i < pts.length - 1 && x > pts[i][0]) i++
  const [a, p] = pts[i - 1], [b, q] = pts[i]
  return p + ((q - p) * (x - a)) / (b - a)
}

// Roof profiles across x, lidar (header).
const P1: XY[] = [[-92.5, 55.2], [-76, 64.8], [-64, 69.9], [-48, 74.2], [-32, 76], [-24, 76.1], [-16, 75.4], [0, 73.2], [69, 61.9]]
const P2: XY[] = [[-85, 48.1], [-76, 52.3], [-64, 57.2], [-48, 61.3], [-32, 63], [-24, 62.9], [-16, 62.3], [0, 60.3], [73, 51]]
const FS: XY[] = [[-80, 36.8], [-64, 41.7], [-48, 45], [-32, 46.1], [-16, 45.4], [0, 44], [80.5, 37.2]]
const z1 = profile(P1), z2 = profile(P2), zs = profile(FS)
/** The fixed roofs: the south one, and the north one as its mirror in y = -25.75. */
const zFix = (x: number, y: number) => zs(x) + (y < -25.75 ? y + 119 : -51.5 - y + 119) * 0.163
// Panels, closed: the wide high one between two lower ones (NAIP); step faces.
const YA = -100.3, YB = -64.2, YC = 10.8, YD = 47.3
const SW = -119.5, NW = 68, EW = 79
const FOOT1: XY = [83.3, 39.4], FOOT2: XY = [80.6, 39.6]
const STREET = 7.1

export function build(detail: boolean) {
  const D = detail
  const brick = new Part(), roof = new Part(), stone = new Part(), mint = new Part(), win = new Part(), glass = new Part()
  /** A convex polygon facing `hint`. */
  const face = (p: Part, P: V3[], hint: V3, ns?: V3[]) => {
    const n: V3 = [0, 0, 0]
    for (let i = 1; i < P.length - 1; i++) { const g = cross(sub(P[i], P[0]), sub(P[i + 1], P[0])); n[0] += g[0]; n[1] += g[1]; n[2] += g[2] }
    let o = P.map((_, i) => i)
    if (dot(n, hint) < 0) o = o.reverse()
    for (let i = 1; i < o.length - 1; i++) {
      const [a, b, c] = [o[0], o[i], o[i + 1]]
      if (Math.hypot(...cross(sub(P[b], P[a]), sub(P[c], P[a]))) < 1e-6) continue
      p.tri(P[a], P[b], P[c], undefined, undefined, undefined, ns && [unit(ns[a]), unit(ns[b]), unit(ns[c])])
    }
  }
  /** A closed convex solid between two matching rings. */
  const solid = (p: Part, A: V3[], B: V3[], o: { a?: boolean; b?: boolean; pb?: Part; na?: V3[]; nb?: V3[] } = {}) => {
    const k = A.length, m: V3 = [0, 0, 0]
    for (const q of [...A, ...B]) for (let i = 0; i < 3; i++) m[i] += q[i] / (2 * k)
    const out = (P: V3[]): V3 => { const g: V3 = [0, 0, 0]; for (const q of P) for (let i = 0; i < 3; i++) g[i] += q[i] / P.length; return sub(g, m) }
    for (let i = 0; i < k; i++) { const j = (i + 1) % k, P = [A[i], A[j], B[j], B[i]]; face(p, P, out(P), o.na && [o.na[i], o.na[j], o.nb![j], o.nb![i]]) }
    if (o.a !== false) face(p, A, out(A), o.na)
    if (o.b !== false) face(o.pb ?? p, B, out(B), o.nb)
  }
  /** An axis-aligned box without the faces named in `skip` (w e s n b t); its top in `top`. */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '', top: Part = p) => {
    const has = (k: string) => !skip.includes(k)
    if (has('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (has('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (has('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (has('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (has('b') && z0 > 0.01) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
    if (has('t')) face(top, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  }
  /** A square bar from a to b, `w` across and `h` along `up`; thin bars get soft corners. */
  const bar = (p: Part, a: V3, b: V3, w: number, h = w, up: V3 = [0, 0, 1], caps = true) => {
    const d = unit(sub(b, a)), r = unit(cross(d, up)), u = cross(r, d)
    const C: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    const R = (q: V3): V3[] => C.map(([i, j]) => add(add(q, r, (i * w) / 2), u, (j * h) / 2))
    const N = (e: number): V3[] => C.map(([i, j]) => add(add(add([0, 0, 0], r, i), u, j), d, caps ? 0.5 * e : 0))
    solid(p, R(a), R(b), { a: caps, b: caps, na: N(-1), nb: N(1) })
  }
  /** A member lying on a wall with outward normal n: `w` wide, standing out `d`; no back, no ends. */
  const lay = (p: Part, a: V3, b: V3, n: V3, w: number, d: number, caps = false) => {
    const t = unit(cross(unit(sub(b, a)), n))
    const R = (q: V3): V3[] => [add(add(q, t, -w / 2), n, -0.12), add(add(q, t, -w / 2), n, d), add(add(q, t, w / 2), n, d), add(add(q, t, w / 2), n, -0.12)]
    const A = R(a), B = R(b), m = (k: number): V3 => (k === 0 ? [-t[0], -t[1], -t[2]] : k === 1 ? sub(n, t) : k === 2 ? add(n, t) : t)
    if (caps) for (const [q, s] of [[a, sub(a, b)], [b, sub(b, a)]] as const) face(p, [add(q, t, -w / 2), add(add(q, t, -w / 2), n, d), add(add(q, t, w / 2), n, d), add(q, t, w / 2)], s)
    for (let k = 0; k < 3; k++) face(p, [A[k], A[k + 1], B[k + 1], B[k]], k === 1 ? n : k ? t : m(0), [m(k), m(k + 1), m(k + 1), m(k)])
  }
  /** Local axes of a vertical wall: s along it, n outward. */
  type Wall = { o: XY; s: XY; n: XY }
  const wallS = (y: number): Wall => ({ o: [0, y], s: [1, 0], n: [0, -1] }), wallN = (y: number): Wall => ({ o: [0, y], s: [-1, 0], n: [0, 1] })
  const wallE = (x: number): Wall => ({ o: [x, 0], s: [0, 1], n: [1, 0] }), wallW = (x: number): Wall => ({ o: [x, 0], s: [0, -1], n: [-1, 0] })
  const at = (w: Wall, s: number, z: number, d = 0): V3 => [w.o[0] + w.s[0] * s + w.n[0] * d, w.o[1] + w.s[1] * s + w.n[1] * d, z]
  const nv = (w: Wall): V3 => [w.n[0], w.n[1], 0]
  const line = (p: Part, w: Wall, s0: number, z0: number, s1: number, zz1: number, wd: number, d: number, caps = D) => lay(p, at(w, s0, z0), at(w, s1, zz1), nv(w), wd, d, caps)
  /** A raised pane with closed sides, rectangular or with a round head of radius (s1-s0)/2 on top of z1. */
  const pane = (p: Part, w: Wall, s0: number, s1: number, z0: number, zt: number, d = 0.09, arch = false) => {
    const c = (s0 + s1) / 2, r = (s1 - s0) / 2, K = D ? 10 : 5
    const ring: XY[] = [[s0, z0], [s1, z0], [s1, zt], ...(arch ? Array.from({ length: K - 1 }, (_, i): XY => [c + r * Math.cos((Math.PI * (i + 1)) / K), zt + r * Math.sin((Math.PI * (i + 1)) / K)]) : []), [s0, zt]]
    if (z0 === zt) ring.splice(1, 1), ring.splice(ring.length - 1, 1)
    face(p, ring.map(([s, z]) => at(w, s, z, d)), nv(w))
    for (let i = 0; i < ring.length; i++) {
      const [a, b] = [ring[i], ring[(i + 1) % ring.length]], m: XY = [(a[0] + b[0]) / 2 - c, (a[1] + b[1]) / 2 - (z0 + zt + (arch ? r : 0)) / 2]
      face(p, [at(w, a[0], a[1], -0.05), at(w, b[0], b[1], -0.05), at(w, b[0], b[1], d), at(w, a[0], a[1], d)], [w.s[0] * m[0], w.s[1] * m[0], m[1]])
    }
  }
  /** A window: pane, and in the detail model its glazing bars; `head` is the round top. */
  const window = (w: Wall, s0: number, s1: number, z0: number, zt: number, head = false, cols = 3, rows = 1) => {
    pane(win, w, s0, s1, z0, zt, 0.09, head)
    if (!D) return
    const r = (s1 - s0) / 2, c = (s0 + s1) / 2
    for (let i = 1; i < cols; i++) { const s = s0 + ((s1 - s0) * i) / cols, top = head ? zt + Math.sqrt(r * r - (s - c) ** 2) : zt; line(mint, w, s, z0 + 0.08, s, top - 0.08, 0.13, 0.17, true) }
    for (let i = 1; i <= (head ? rows : rows - 1); i++) { const z = z0 + ((zt - z0) * i) / rows; if (z > z0) line(mint, w, s0 + 0.08, z, s1 - 0.08, z, 0.13, 0.23, true) }
  }
  /** The brick ring round an arched head. */
  const archTrim = (w: Wall, c: number, r: number, z: number) => {
    for (let i = 0; i < 8; i++) { const t = (k: number): V3 => at(w, c + (r + 0.28) * Math.cos((Math.PI * k) / 8), z + (r + 0.28) * Math.sin((Math.PI * k) / 8)); lay(brick, t(i), t(i + 1), nv(w), 0.5, 0.2, true) }
  }

  // -------------------------------------------------------------------------
  // Roof slabs: a profile across x, swept in y, closed all round.
  const xsOf = (a: XY[]) => a.map(([x]) => x)
  const slab = (p: Part, xs: number[], z: (x: number, y: number) => number, y0: number, y1: number, t: number, edge: Part = p) => {
    for (let i = 0; i + 1 < xs.length; i++) {
      const [a, b] = [xs[i], xs[i + 1]], q = (x: number, y: number, d = 0): V3 => [x, y, z(x, y) - d]
      face(p, [q(a, y0), q(b, y0), q(b, y1), q(a, y1)], [0, 0, 1]); face(p, [q(a, y0, t), q(b, y0, t), q(b, y1, t), q(a, y1, t)], [0, 0, -1])
      face(edge, [q(a, y0), q(b, y0), q(b, y0, t), q(a, y0, t)], [0, -1, 0]); face(edge, [q(a, y1), q(b, y1), q(b, y1, t), q(a, y1, t)], [0, 1, 0])
    }
    for (const [x, h] of [[xs[0], -1], [xs[xs.length - 1], 1]]) face(edge, [[x, y0, z(x, y0)], [x, y1, z(x, y1)], [x, y1, z(x, y1) - t], [x, y0, z(x, y0) - t]], [h, 0, 0])
  }
  slab(roof, xsOf(P1), (x) => z1(x), YB - 0.3, YC + 0.3, 0.7, mint)
  slab(roof, xsOf(P2), (x) => z2(x), YA - 0.3, YB + 0.5, 0.7, mint)
  slab(roof, xsOf(P2), (x) => z2(x), YC - 0.5, YD + 0.3, 0.7, mint)
  slab(roof, xsOf(FS), zFix, -122, -99.7, 0.7, mint)
  slab(roof, [...xsOf(FS).slice(0, -1), 79.1], zFix, 46.9, 70.5, 0.7, mint)

  // The steep mint east ends of the panels, down to the rails.
  const slope = (x: number, z: number, f: XY, y0: number, y1: number) => face(mint, [[x, y0, z], [x, y1, z], [f[0], y1, f[1] - 0.6], [f[0], y0, f[1] - 0.6]], [1, 0, 0.6])
  slope(69, 61.9, FOOT1, YB, YC); slope(73, 51, FOOT2, YA, YB + 0.5); slope(73, 51, FOOT2, YC - 0.5, YD)
  // Step faces. Below each, the next roof; the west returns are glazed.
  const GX1 = -89.8, GX2 = -83
  /** One panel end: white cladding between the roof and `low`, the truss on it. */
  const step = (w: Wall, top: (x: number) => number, low: (x: number) => number, x0: number, x1: number, xs: number[], foot: XY, own: number[]) => {
    const sg = w.s[0], X = [...new Set([x0, ...xs.filter((x) => x > x0 && x < x1), x1])].sort((a, b) => a - b)
    const pt = (x: number, z: number, d = 0) => at(w, x * sg, z, d)
    const O = [x0, ...own.filter((x) => x > x0 && x < x1), x1], XF = D ? X : O
    for (let i = 0; i + 1 < XF.length; i++) { const [a, b] = [XF[i], XF[i + 1]]; face(roof, [pt(a, low(a) - 0.6), pt(b, low(b) - 0.6), pt(b, top(b) - 0.3), pt(a, top(a) - 0.3)], nv(w)) }
    face(mint, [pt(x1, 38.4), pt(foot[0], foot[1] - 0.6), pt(x1, top(x1))], nv(w))
    if (low(x1) > 39) face(roof, [pt(x1, 38.4), pt(x1 - 0.01, 38.4), pt(x1 - 0.01, low(x1)), pt(x1, low(x1))], nv(w))
    // chords and web, top nodes every 12.8 m, bottom nodes between them
    const bot = (x: number) => Math.max(top(x) - 11, low(x) + 0.7), L = (p: Part, a: number, za: number, b: number, zb: number, wd: number, d: number) => line(p, w, a * sg, za, b * sg, zb, wd, d, D && Math.min(a, b) <= x0 + 0.01)
    const T: number[] = []; for (let x = x1 - 0.4; x > x0 - 1; x -= 12.8) T.push(Math.max(x, x0 + 0.4))
    if (T[T.length - 1] > x0 + 3) T.push(x0 + 0.4)
    for (let i = 0; i + 1 < O.length; i++) { const [a, b] = [O[i], O[i + 1]]; L(mint, a, top(a) - 1, b, top(b) - 1, 0.75, 0.55) }
    const BB = [...new Set([x0, ...T, ...T.map((x) => x - 6.4), ...X])].filter((x) => x >= x0 && x <= x1).sort((a, b) => a - b).filter((x, i, l) => D ? !i || x - l[i - 1] > 0.5 : O.includes(x))
    for (let i = 0; i + 1 < BB.length; i++) L(mint, BB[i], bot(BB[i]), BB[i + 1], bot(BB[i + 1]), 0.75, 0.55)
    T.forEach((x, i) => {
      const zt = top(x) - 1, m = i + 1 < T.length ? (x + T[i + 1]) / 2 : null, W = D ? 0.55 : 0.8
      if (m !== null) {
        const xn = T[i + 1]
        L(mint, x, zt, m, bot(m), W, 0.42); L(mint, xn, top(xn) - 1, m, bot(m), W, 0.34)
        if (D) {
          L(mint, m, bot(m), m, top(m) - 1, 0.4, 0.24)
          for (const [a, b] of [[x, m], [xn, m]]) { const q = (a + b) / 2, zq = (top(a) - 1 + bot(m)) / 2; L(mint, q, zq, q, top(q) - 1, 0.28, 0.15); L(mint, q + (m - a) * 0.02, zq, a + (m - a) * 0.72, top(a + (m - a) * 0.72) - 1, 0.28, 0.08) }
          pane(mint, w, m * sg - 1.1, m * sg + 1.1, bot(m) - 0.55, bot(m) + 0.75, 0.63)
        }
      }
      if (D) { L(mint, x, bot(x), x, zt, 0.45, 0.24); if (x < x1 - 1 && x > x0 + 1) pane(mint, w, x * sg - 1.1, x * sg + 1.1, zt - 0.75, zt + 0.5, 0.63) }
    })
    // the chord down the edge of the sloping end
    bar(mint, pt(x1 - 0.2, top(x1) - 0.8, 0.215), pt(foot[0], foot[1] - 1.6, 0.215), 0.75, 0.67, nv(w))
    { const h = bot(x1); line(mint, w, (x1 - 0.4) * sg, h, (x1 + ((foot[0] - x1) * (top(x1) - h)) / (top(x1) - foot[1]) - 0.6) * sg, h, 0.6, 0.49, true) }
  }
  const ux = [...new Set([...xsOf(P1), ...xsOf(P2)])].sort((a, b) => a - b)
  step(wallS(YB), z1, (x) => (x > 73 ? 39 : z2(x)), GX2, 69, ux, FOOT1, xsOf(P1)); step(wallN(YC), z1, (x) => (x > 73 ? 39 : z2(x)), GX2, 69, ux, FOOT1, xsOf(P1))
  const us = [...new Set([...xsOf(FS), ...xsOf(P2)])].sort((a, b) => a - b)
  step(wallS(YA), z2, (x) => zFix(x, YA), -78.5, 73, us, FOOT2, xsOf(P2)); step(wallN(YD), z2, (x) => zFix(x, 48.8), -79.5, 73, us, FOOT2, xsOf(P2))
  // glazed west returns of the panels
  const ret = (w: Wall, x0: number, x1: number, top: (x: number) => number) => {
    const sg = w.s[0]
    face(glass, [at(w, x0 * sg, 17.8), at(w, x1 * sg, 17.8), at(w, x1 * sg, top(x1) - 0.3), at(w, x0 * sg, top(x0) - 0.3)], nv(w))
    for (const x of D ? [x0 + 0.4, (x0 + x1) / 2, x1 - 0.2] : [x0 + 0.4]) line(mint, w, x * sg, 17.8, x * sg, top(x) - 0.65, x === (x0 + x1) / 2 ? 0.2 : 0.5, 0.3)
    for (let z = 23; z < top(x0) - 2; z += D ? 4.35 : 13) line(mint, w, x0 * sg, z, x1 * sg, z, D ? 0.25 : 0.6, 0.22)
  }
  ret(wallS(YB), GX1, GX2, z1); ret(wallN(YC), GX1, GX2, z1); ret(wallS(YA), GX2, -78.5, z2); ret(wallN(YD), GX2, -79.5, z2)

  // -------------------------------------------------------------------------
  // The moving glass walls: panes on girts between steel ladders that stand
  // out under the eaves.
  const glassWall = (x: number, eave: number, y0: number, y1: number, z: (x: number) => number, n: number) => {
    const w = wallW(x), S = (y: number) => -y, zt = z(x) - 0.5, H = zt - 17.8
    face(glass, [[x, y0, 17.8], [x, y1, 17.8], [x, y1, zt], [x, y0, zt]], [-1, 0, 0])
    const bay = (y1 - y0) / n, girts = D ? 8 : 3, gz = (i: number) => 19 + ((zt - 0.8 - 19) * i) / girts
    for (let i = 0; i <= girts; i++) line(mint, w, S(y1 - 0.02), gz(i), S(y0 + 0.02), gz(i), D ? 0.34 : 0.7, 0.34)
    for (let k = 0; k <= n; k++) {
      const y = Math.min(Math.max(y0 + bay * k, y0 + 0.4), y1 - 0.4)
      line(mint, w, S(y), 17.8, S(y), zt, D ? 0.7 : 0.9, 0.55, false)
      if (k < n) {
        // braces, a diamond over two bays and half the height
        const ya = y0 + bay * k, yb = ya + bay, tiers = D ? 4 : 2
        for (let i = 0; i < tiers; i++) { const up = (i + k) % 2 === 0, a = gz(0) + ((gz(girts) - gz(0)) * i) / tiers, b = gz(0) + ((gz(girts) - gz(0)) * (i + 1)) / tiers; line(mint, w, S(up ? ya : yb), a, S(up ? yb : ya), b, D ? 0.38 : 0.6, 0.44, D && (k === 0 || k === n - 1)) }
        if (D) for (let m = 1; m < 5; m++) line(mint, w, S(ya + (bay * m) / 5), 17.8, S(ya + (bay * m) / 5), zt, 0.14, 0.13, false)
      }
      if (D) {
        // the ladder: outer chord, foot tapering back to the wall, rungs
        const xo = eave + 0.35, R = 11, h = (i: number) => 23 + ((z(eave) - 1 - 23) * i) / R
        bar(mint, [xo, y, 23], [xo, y, z(eave) - 0.6], 0.3, 0.3, [0, 1, 0]); bar(mint, [x - 0.4, y, 18.4], [xo, y, 23], 0.28, 0.28, [0, 1, 0])
        for (let i = 0; i <= R; i++) {
          bar(mint, [xo, y, h(i)], [x - 0.4, y, h(i)], 0.17, 0.17, [0, 1, 0], false)
          if (i < R) bar(mint, [i % 2 ? xo : x - 0.4, y, h(i)], [i % 2 ? x - 0.4 : xo, y, h(i + 1)], 0.15, 0.15, [0, 1, 0], false)
        }
      }
    }
    // the bogie beam on the track wall
    box(mint, x - 0.75, x + 0.2, y0 + 0.05, y1 - 0.05, 17.7, 18.75, 'e')
  }
  glassWall(GX1, -92.5, YB, YC, z1, 8); glassWall(GX2, -85, YA, YB, z2, 4); glassWall(GX2, -85, YC, YD, z2, 4)

  // -------------------------------------------------------------------------
  // White walls under the fixed roofs, with their posts.
  const FX = xsOf(FS)
  const under = (w: Wall, y: number, x0: number, x1: number) => {
    const X = [x0, ...FX.filter((x) => x > x0 && x < x1), x1]
    for (let i = 0; i + 1 < X.length; i++) face(roof, [[X[i], y, 0], [X[i + 1], y, 0], [X[i + 1], y, zFix(X[i + 1], y) - 0.4], [X[i], y, zFix(X[i], y) - 0.4]], nv(w))
  }
  under(wallS(SW), SW, -78.5, EW); under(wallN(NW), NW, -79.5, EW)
  const flank = (w: Wall, x: number, y0: number, y1: number, zr: (y: number) => number, z0: number) => face(roof, [[x, y0, z0], [x, y1, z0], [x, y1, zr(y1)], [x, y0, zr(y0)]], nv(w))
  flank(wallW(-78.5), -78.5, SW, YA, (y) => zFix(-78.5, y) - 0.4, 0); flank(wallW(-79.5), -79.5, YD, NW, (y) => zFix(-79.5, y) - 0.4, 17.8)
  flank(wallE(EW), EW, SW, YA, (y) => zFix(EW, y) - 0.4, 0)
  flank(wallE(77.8), 77.8, YD, NW, (y) => zFix(77.8, y) - 0.4, 37.7)
  for (let k = 0; k < 13; k++) for (const s of [-1, 1]) {
    const x = -74 + 12.4 * k, y = s < 0 ? -121.3 : 69.8, yi = s < 0 ? SW : NW, z = zFix(x, y) - 0.5, zb = s < 0 ? 31 : x > 42 && x < 53 ? 36.1 : x > 11.8 && x < 42.5 ? 35.3 : 17.9
    if (!D && k % 2) continue
    bar(mint, [x, y, zb], [x, y, z], D ? 0.4 : 0.6, D ? 0.4 : 0.6, [0, 1, 0], false)
    if (!D) continue
    line(mint, s < 0 ? wallS(yi) : wallN(yi), s < 0 ? x : -x, zb, s < 0 ? x : -x, z, 0.35, 0.3)
    const R = Math.round((z - zb - 1) / 3)
    for (let i = 1; i <= R; i++) { const q = zb + ((z - zb) * i) / (R + 0.6); if (s > 0 || i === R) bar(mint, [x, y, q], [x, yi, q], 0.2, 0.2, [0, 0, 1], false); if (s > 0) bar(mint, [x, i % 2 ? y : yi, q], [x, i % 2 ? yi : y, q - (z - zb) / (R + 0.6)], 0.16, 0.16, [1, 0, 0], false) }
  }

  // -------------------------------------------------------------------------
  // The east roof deck with the rails, on its arcade.
  const ZD = profile([[69, 41.2], [72, 40.6], [76, 39.9], [84, 39.2], [90.3, 39.2]])
  slab(roof, [69, 72, 76, 84, 90.3], (x) => ZD(x), -100.1, YD + 0.15, 1.6, mint)
  slab(roof, [77.5, 90.3], () => 39.2, YD - 0.2, 124.7, 1.6, mint)
  // north of the roofs an open frieze carries the outer rail's girder
  if (!D) box(mint, 86.6, 90.3, YD + 0.3, 124.7, 39.1, 41.2, 'b')
  else {
    box(mint, 86.6, 90.3, YD + 0.3, 124.7, 40.6, 41.2)
    for (const x of [86.9, 90]) for (let i = 0; i <= 32; i++) {
      const y = 124.5 - i * 2.38; box(mint, x - 0.14, x + 0.14, y - 0.14, y + 0.14, 39.1, 40.7, 'bt')
      if (i) bar(mint, [x, i % 2 ? y : y + 2.38, 39.25], [x, i % 2 ? y + 2.38 : y, 40.65], 0.2, 0.2, [1, 0, 0], false)
    }
  }
  for (const [a, b] of [[YA, -10], [-10, 60], [60, NW]]) face(stone, [[EW, a, 0], [EW, b, 0], [EW, b, b === NW ? 37 : 38], [EW, a, b === NW ? 37 : 38]], [1, 0, 0])
  // the frames over the high panel's east end
  const top: V3 = [70.4, 0, 62.1], knee: V3 = [74.5, 0, 61.4], toe: V3 = [87, 0, 41]
  const on = (q: V3, y: number): V3 => [q[0], y, q[2]], sl = (t: number): V3 => [69 + 14.3 * t, 0, 61.9 - 22.5 * t]
  const F = [[1.6, 10.4], [-35.4, -26, -16.6], [-63.8, -54.6]]
  for (const g of F) g.forEach((y, i) => {
    const W = D ? 0.55 : 0.8
    bar(mint, on(top, y), on(knee, y), W); bar(mint, on(knee, y), on(toe, y), W); if (D) bar(mint, on(toe, y), [83, y, 40], W)
    const n = D ? 5 : 1
    for (let k = 0; k < n; k++) {
      const a = mix(knee, toe, k / n), b = add(sl((k + 0.6) / n), [0, 0, -0.4]), c = mix(knee, toe, (k + 1) / n)
      bar(mint, on(a, y), on(b, y), D ? 0.32 : 0.5, D ? 0.32 : 0.5, [0, 1, 0], false); if (D) bar(mint, on(b, y), on(c, y), 0.32, 0.32, [0, 1, 0], false)
      if (i && D) { const y0 = g[i - 1]; bar(mint, on(a, y0), on(a, y), 0.32, 0.32, [0, 0, 1], false); bar(mint, on(k % 2 ? a : c, y0), on(k % 2 ? c : a, y), 0.26, 0.26, [0, 0, 1], false) }
    }
  })
  if (D) for (const x of [84.6, 87.6]) box(mint, x - 0.2, x + 0.2, x > 86 ? -99.8 : -99.8, x > 86 ? YD - 0.1 : 124.4, 39.1, 39.5, 'b')
  // arcade: columns at the panels' module, 9.35 m, arches under the deck
  const AX = 89.2, AI = 79.6, MOD = 9.35, base = 18.4, tie = 28.6, spring = 32.4, R = MOD / 2 - 0.45
  const hidden = (y: number) => (y > -71 && y < -51.5) || (y > -0.4 && y < 20.5)
  const K = D ? 8 : 3
  for (const x of [AX, AI]) for (let k = 0; k <= 24; k++) {
    const y = 124.2 - MOD * k, free = y > NW
    if (x === AI && !free) continue
    if (hidden(y)) continue
    box(mint, x - 0.45, x + 0.45, y - 0.45, y + 0.45, base - 0.1, 37.7, k === 24 ? 'b' : 'bt')
    if (k === 24 || (x === AI && (!D || y - MOD < NW))) continue
    const ya = y - 0.35, yb = y - MOD + 0.35, c = y - MOD / 2
    if (hidden(y - MOD)) continue
    const P = (i: number, r = R, dx = 0): V3 => [x + dx, c + r * Math.cos((Math.PI * i) / K), spring + r * Math.sin((Math.PI * i) / K)]
    const h = D ? 0.21 : 0.3, N = (i: number, a: number, b: number): V3 => [a, b * Math.cos((Math.PI * i) / K), b * Math.sin((Math.PI * i) / K)]
    for (let i = 0; i < K; i++) {
      const o = (i + 0.5) / K * Math.PI, n: V3 = [0, Math.cos(o), Math.sin(o)]
      for (const m of [-1, 1]) {
        face(mint, [P(i, R - h, m * h), P(i + 1, R - h, m * h), P(i + 1, R + h, m * h), P(i, R + h, m * h)], [m, 0, 0], [N(i, m, -1), N(i + 1, m, -1), N(i + 1, m, 1), N(i, m, 1)])
        face(mint, [P(i, R + m * h, -h), P(i + 1, R + m * h, -h), P(i + 1, R + m * h, h), P(i, R + m * h, h)], [0, m * n[1], m * n[2]], [N(i, -1, m), N(i + 1, -1, m), N(i + 1, 1, m), N(i, 1, m)])
      }
    }
    if (!D) continue
    bar(mint, [x, ya, tie], [x, yb, tie], 0.36, 0.36, [0, 0, 1], false)
    // the lattice between arch and girder, and the braces under the tie
    const g = (i: number): V3 => [x, y - 0.5 - ((MOD - 1) * i) / 8, 37.65]
    for (const i of [1, 2, 3, 5, 6, 7]) { const q = P(i); bar(mint, q, g(i - (i < 4 ? 0.5 : -0.5)), 0.17, 0.17, [1, 0, 0], false); bar(mint, q, g(i + (i < 4 ? 0.45 : -0.45)), 0.17, 0.17, [1, 0, 0], false) }
    for (const [q, r] of [[ya, yb], [yb, ya]]) { bar(mint, [x, q, base + 0.6], [x, c, tie - 3.2], 0.24, 0.24, [1, 0, 0], false); bar(mint, [x, r, tie - 0.1], [x, (r + c) / 2, tie - 1.65], 0.24, 0.24, [1, 0, 0], false); bar(mint, [x, (r + c) / 2, tie - 1.65], [x, c, tie - 3.2], 0.24, 0.24, [1, 0, 0], false) }
  }
  if (D) for (let k = 0; k <= 24; k++) {
    const y = 124.2 - MOD * k, xi = y > NW + 1 ? AI + 0.3 : EW - 0.1
    if (hidden(y)) continue
    for (const z of [tie, 23.4]) bar(mint, [AX - 0.3, y, z], [xi, y, z], 0.3, 0.3, [0, 0, 1], false)
    bar(mint, [AX - 0.3, y, tie], [xi, y, 37.4], 0.26, 0.26, [0, 1, 0], false); bar(mint, [AX - 0.3, y, base + 0.3], [xi, y, tie], 0.26, 0.26, [0, 1, 0], false)
  }
  // the raking end frame on the north abutment
  {
    const T = (x: number): V3 => [x, 124.6, 37.7], B = (x: number): V3 => [x + (x > 84 ? 0.6 : -0.6), 130.4, 18.2], P = (x: number, t: number) => mix(T(x), B(x), t)
    for (const x of [AI, AX]) bar(mint, T(x), B(x), D ? 0.5 : 0.8, D ? 0.5 : 0.8, [0, 1, 0], false)
    const n = D ? 4 : 2
    for (let i = 0; i < n; i++) {
      const w = D ? 0.32 : 0.5
      bar(mint, P(AI, i / n), P(AX, (i + 1) / n), w, w, [0, 1, 0], false); bar(mint, P(AX, i / n), P(AI, (i + 1) / n), w, w, [0, 1, 0], false)
      if (i) { bar(mint, P(AI, i / n), P(AX, i / n), w, w, [0, 1, 0], false); if (D) for (const x of [AI, AX]) bar(mint, P(x, i / n), [x, 124.2, P(x, i / n)[2]], 0.26, 0.26, [0, 0, 1], false) }
      if (D) for (const x of [AI, AX]) bar(mint, P(x, (i + 1) / n), [x, 124.2, P(x, i / n)[2]], 0.24, 0.24, [1, 0, 0], false)
    }
  }
  // the pale base the arcade stands on, and its abutment with the battered end
  box(stone, EW - 0.2, 90.3, YA, 126, 0, base, 'n')
  {
    const E = 126, x0 = EW - 0.2, x1 = 90.3, prof: XY[] = [[E, base], [132, base], [136.6, STREET], [136.6, 0]]
    for (let i = 0; i + 1 < prof.length; i++) face(stone, [[x0, prof[i][0], prof[i][1]], [x1, prof[i][0], prof[i][1]], [x1, prof[i + 1][0], prof[i + 1][1]], [x0, prof[i + 1][0], prof[i + 1][1]]], [0, 1, 0.3])
    for (const [x, s] of [[x0, -1], [x1, 1]]) face(stone, [[x, E, 0], [x, E, base], [x, 132, base], [x, 136.6, STREET], [x, 136.6, 0]], [s, 0, 0])
    const n = unit([0, base - STREET, 4.6]), q = (x: number, t: number): V3 => mix([x, 132, base], [x, 136.6, STREET], t)
    if (D) { for (const x of [81.6, 84.6, 87.6]) lay(win, q(x, 0.16), q(x, 0.33), n, 0.7, 0.09); for (const t of [0.12, 0.42, 0.7]) lay(stone, q(x0 + 0.05, t), q(x1 - 0.05, t), n, 0.3, 0.07) }
  }

  // -------------------------------------------------------------------------
  // The wall along Crawford Street with the train's track on top.
  const WX = -90.4
  box(stone, WX, -79, -116, 126, 0, 17.9); box(stone, WX, WX + 0.6, YC, 125.9, 17.8, 18.6, 'b')
  face(stone, [[WX, 126, STREET + 4], [WX, 126, 17.9], [WX, 131.5, 17.9], [WX, 136, STREET + 4]], [-1, 0, 0]); face(stone, [[-79, 126, STREET + 4], [-79, 126, 17.9], [-79, 131.5, 17.9], [-79, 136, STREET + 4]], [1, 0, 0])
  face(stone, [[WX, 126, 17.9], [-79, 126, 17.9], [-79, 131.5, 17.9], [WX, 131.5, 17.9]], [0, 0, 1]); face(stone, [[WX, 131.5, 17.9], [-79, 131.5, 17.9], [-79, 136, STREET + 4], [WX, 136, STREET + 4]], [0, 1, 0.5])
  box(stone, WX, -79, 126, 136, 0, STREET + 4, 'st')
  box(stone, -85.4, -82.6, YD + 0.5, 124.5, 17.8, 19.2, 'b')
  if (D) for (const x of [-84.8, -83.3]) box(mint, x - 0.09, x + 0.09, YD + 0.6, 124.4, 19.1, 19.35, 'b')
  const ww = wallW(WX)
  for (let k = 0; k < 14; k++) {
    const y = -27 + 11.7 * k
    if (y > 126 || (y > 41 && y < 71)) continue
    window(ww, -y - 3.5, -y + 3.5, STREET + 0.1, 9.2, true, 4, 1)
    if (D) for (const d of [-2.6, 0, 2.6]) pane(win, ww, -y + d - 0.4, -y + d + 0.4, 14.2, 16.4)
  }
  if (D) for (const z of [10.9, 13.4, 17]) for (const [a, b] of [[-34.6, 46], [67, 125.9]]) if (z > 13) line(stone, ww, -a, z, -b, z, 0.22, 0.07)
  // the low block beside Union Station
  box(stone, -95.8, -89.4, -127.4, -64.3, 0, 19.2)

  // -------------------------------------------------------------------------
  // Texas Avenue: three brick pavilions, glazed links under mint sheds, a
  // corner lantern.
  type Bay = { c: number; r: number; tall?: boolean }
  /** A brick pavilion: x0..x1, y0..y1, fronts on the listed sides. */
  const pavilion = (x0: number, x1: number, y0: number, y1: number, fronts: { w: Wall; s0: number; s1: number; bays: Bay[]; plain?: boolean }[], eaves: string) => {
    box(stone, x0, x1, y0, y1, 0, 18.2, 't'); box(brick, x0, x1, y0, y1, 18.2, 28.9, 'bt'); box(stone, x0 - 0.15, x1 + 0.15, y0 - 0.15, y1 + 0.15, 28.9, 29.8)
    box(mint, x0 + 0.35, x1 - 0.35, y0 + 0.35, y1 - 0.35, 29.7, 33.1, 'bt')
    const e = (k: string) => (eaves.includes(k) ? 1.5 : 0)
    box(mint, x0 - e('w'), x1 + e('e'), y0 - e('s'), y1 + e('n'), 33, 33.45); box(mint, x0 + 0.1, x1 - 0.1, y0 + 0.1, y1 - 0.1, 33.4, 35.4, 'b', roof)
    for (const { w, s0, s1, bays, plain } of fronts) {
      { let a = s0; for (const { c, r } of [...bays.filter((b) => b.tall), { c: s1, r: 0 }]) { line(stone, w, a, 23.1, c - r, 23.1, 1, 0.16, true); a = c + r } }
      const inner: Wall = { ...w, o: [w.o[0] - w.n[0] * 0.35, w.o[1] - w.n[1] * 0.35] }
      if (D) {
        const n = Math.max(3, Math.round((s1 - s0) / 3.3)), L = s1 - s0 - 1.2
        pane(win, inner, s0 + 0.6, s1 - 0.6, 30.3, 32.7)
        for (let i = 0; i <= n; i++) { const s = s0 + 0.6 + (L * i) / n; line(mint, inner, s, 29.7, s, 33.05, 0.35, 0.3, false); bar(mint, at(w, s, 31.2, -0.1), at(w, s, 33.1, 1.2), 0.16, 0.16, [w.s[0], w.s[1], 0], false) }
        for (const z of [30.9, 31.5, 32.1]) line(mint, inner, s0 + 0.6, z, s1 - 0.6, z, 0.14, 0.17, false)
        for (const z of [12.9]) line(stone, w, s0, z, s1, z, 0.12, 0.07)
      }
      for (const { c, r, tall } of bays) {
        if (D) archTrim(w, c, r, 23.8)
        if (tall) { window(w, c - r, c + r, 21, 23.8, true, 4, 2); window(w, c - r, c + r, 15.9, 19.8, false, 4, 2); if (D) window(w, c - r, c + r, STREET + 0.1, 12.3, false, 4, 2); continue }
        window(w, c - r, c + r, 23.8, 23.8, true); window(w, c - r, c + r, 18.4, 22.3, false, 3, 2)
        if (!plain) window(w, c - r, c + r, 13.7, 16.5, false, 3, 1)
      }
    }
  }
  const YP = -131.2, sW = wallS(YP)
  const PAV: XY[] = [[-61.6, -33.8], [-9.9, 18.2], [42.1, 69.8]]
  const small = 2.4
  pavilion(...PAV[0], YP, SW + 0.1, [{ w: sW, s0: PAV[0][0], s1: PAV[0][1], bays: [{ c: -57.3, r: small }, { c: -50.8, r: small }, { c: -41, r: 2.75 }] }], 'wes')
  pavilion(...PAV[1], YP, SW + 0.1, [{ w: sW, s0: PAV[1][0], s1: PAV[1][1], bays: [-9.75, -3.25, 3.25, 9.75].map((d) => ({ c: 4.15 + d, r: small })) }], 'wes')
  pavilion(...PAV[2], YP, SW + 0.1, [{ w: sW, s0: PAV[2][0], s1: PAV[2][1], bays: [{ c: 46.4, r: small }, { c: 52.9, r: small }, { c: 62.7, r: 2.7, tall: true }] }], 'wes')
  // awnings over the pavement
  if (D) for (const [a, b] of [[-61, -45], [-9.4, 17.6], [42.6, 59]]) solid(mint, [[a, YP + 0.1, 11.6], [a, YP - 2.6, 10.6], [a, YP - 2.6, 10.8], [a, YP + 0.1, 12.6]], [[b, YP + 0.1, 11.6], [b, YP - 2.6, 10.6], [b, YP - 2.6, 10.8], [b, YP + 0.1, 12.6]])
  const YL = -127.5, sL = wallS(YL), pitch = 0.677, shedZ = (y: number) => 27.8 + (y + 128.6) * pitch
  for (const [x0, x1] of [[-77.3, PAV[0][0]], [PAV[0][1], PAV[1][0]], [PAV[1][1], PAV[2][0]]]) {
    box(stone, x0, x1, YL, SW + 0.1, 0, 27.6, 'ewnbt')
    // the shed roof, closed under its eave
    const xs = x0 < -70 ? -78.5 : x0 - 0.5, xe = x1 + 0.5
    if (x0 < -70) face(mint, [[xs, -128.6, 27.45], [xs, -128.6, 27.8], [xs, SW, shedZ(SW)], [xs, SW, 27.45]], [-1, 0, 0])
    face(mint, [[xs, -128.6, 27.8], [xe, -128.6, 27.8], [xe, SW, shedZ(SW)], [xs, SW, shedZ(SW)]], [0, -1, 1])
    face(mint, [[xs, -128.6, 27.8], [xe, -128.6, 27.8], [xe, -128.6, 27.45], [xs, -128.6, 27.45]], [0, -1, 0]); face(mint, [[xs, -128.6, 27.45], [xe, -128.6, 27.45], [xe, YL + 0.05, 27.45], [xs, YL + 0.05, 27.45]], [0, 0, -1])
    const c = (x0 + x1) / 2, wide = x1 - x0 > 20, n = wide ? 8 : 5
    window(sL, x0 + 0.3, x1 - 0.3, 24, 27.35, false, n, 2)
    if (wide) window(sL, x0 + 0.3, x1 - 0.3, 18.6, 22.3, false, n, 1); else window(sL, x0 + 1.5, x1 - 2, 18.6, 22.3, false, 3, 1)
    if (!D) window(sL, x0 + 1, x1 - 1, 13.9, 16.9); else if (wide) for (let i = 0; i < 4; i++) { const s = x0 + 0.6 + ((x1 - x0 - 0.4) * i) / 4; window(sL, s, s + 4.4, 13.9, 16.9, false, 3, 1) }
    if (D) {
      for (let s = x0 + 0.8; s < x1 - 0.2; s += 1.6) lay(mint, [s, -128.55, shedZ(-128.55)], [s, SW, shedZ(SW)], unit([0, -pitch, 1]), 0.12, 0.07)
      for (const z of [8.6, 11.2, 12.9, 17.6]) line(stone, sL, x0 + 0.05, z, x1 - 0.05, z, 0.12, 0.07)
      if (wide) {
        // the arched trusses either side of the middle column
        bar(mint, [c, YL - 0.75, 12.8], [c, YL - 0.75, 27.6], 0.55, 0.55, [0, 1, 0]); bar(mint, [x0 + 0.05, YL - 0.75, 22.3], [x1 - 0.05, YL - 0.75, 22.3], 0.3, 0.3, [0, 0, 1], false)
        const arc = (x: number) => 21.2 - 2.7 * (Math.abs(x - c) / (c - x0)) ** 2, N = 12
        for (let i = 0; i < N; i++) {
          const a = x0 + ((x1 - x0) * i) / N, b = x0 + ((x1 - x0) * (i + 1)) / N
          bar(mint, [a, YL - 0.75, arc(a)], [b, YL - 0.75, arc(b)], 0.32, 0.36, [0, 0, 1], false)
          if (i) bar(mint, [a, YL - 0.75, arc(a)], [a, YL - 0.75, 22.2], 0.17, 0.17, [0, 1, 0], false)
          const l = i < N / 2; if (i !== 5 && i !== 6) bar(mint, [l ? b : a, YL - 0.75, arc(l ? b : a)], [l ? a : b, YL - 0.75, 22.2], 0.16, 0.16, [0, 1, 0], false)
        }
        for (const x of [x0 + 0.3, x1 - 0.3]) bar(mint, [x, YL - 0.75, 18], [x, YL - 0.75, 22.4], 0.4, 0.4, [0, 1, 0]), bar(mint, [x, YL - 0.75, 18.4], [x, YL + 0.1, 18.4], 0.3, 0.3, [0, 0, 1], false)
      }
    }
  }
  // the low roof and set-back wall between the last pavilion and the clock tower
  box(stone, PAV[2][1] - 0.1, 77.7, YP + 0.3, SW + 0.1, 0, 13.7, 'wn'); if (D) { const w = wallS(SW); for (const z of [15.2, 20.6, 25.8]) window(w, 70.8, 77, z, z + 3.6, false, 4, 1) }
  // corner lantern
  {
    const x0 = -89.3, x1 = -76.8, y0 = -133.2, w = wallS(y0), v = wallW(x0), u = wallE(x1)
    box(stone, x0, x1, y0, SW, 0, 23.9); box(win, x0 + 0.4, x1 - 0.4, y0 + 0.4, SW - 0.1, 23.8, 27.75, 'bt')
    const n = 5
    for (let i = 0; i <= n; i++) for (const [q, a, b] of [[{ ...w, o: [0, y0 + 0.4] } as Wall, x0 + 0.72, x1 - 0.72], [{ ...v, o: [x0 + 0.4, 0] } as Wall, -y0 - 0.72, 121]] as const) if (D || i === 0 || i === n) { const s = a + ((b - a) * i) / n; line(mint, q, s, 23.8, s, 27.5, i === 0 || i === n ? 0.45 : 0.16, 0.14) }
    if (D) { line(mint, { ...w, o: [0, y0 + 0.4] }, x0 + 0.6, 24.9, x1 - 0.6, 24.9, 0.14, 0.22); line(mint, { ...v, o: [x0 + 0.4, 0] }, -y0 - 0.6, 24.9, 121, 24.9, 0.14, 0.22); line(stone, w, x0 + 0.02, 23.4, x1 - 0.02, 23.4, 0.9, 0.12); line(stone, v, -y0 - 0.02, 23.4, 120, 23.4, 0.9, 0.12) }
    window(w, -86.4, -80, STREET + 0.1, 13, true, 4, 2); if (D) pane(win, u, y0 + 1, -128.9, 18.6, 22.3)
    // hip roof, its ridge running back into the wall
    const a = x0 - 0.9, b = x1 + 0.9, f = y0 - 0.9, m = (a + b) / 2, h = (b - a) / 2, zr = 27.7 + h * pitch, back = SW + 0.05
    const e = 27.7
    face(mint, [[a, f, e], [b, f, e], [m, f + h, zr]], [0, -1, 1]); face(mint, [[a, f, e], [m, f + h, zr], [m, back, zr], [a, back, e]], [-1, 0, 1]); face(mint, [[b, f, e], [m, f + h, zr], [m, back, zr], [b, back, e]], [1, 0, 1])
    face(mint, [[a, f, e], [b, f, e], [b, back, e], [a, back, e]], [0, 0, -1]); face(mint, [[a, back, e], [b, back, e], [m, back, zr]], [0, 1, 0])
  }

  // -------------------------------------------------------------------------
  // The same pavilions on the east side (estimated fronts) and the north.
  const EP: [number, number, number, number][] = [[-61.8, -52, -72.4, -61.7], [1, 11.6, 11.5, 21.4]]
  for (const [a, b, c, d] of EP) {
    pavilion(90, 102, a, b, [{ w: wallE(102), s0: a, s1: b, bays: [{ c: (a + b) / 2, r: 2.7, tall: true }] }], 'esn')
    box(stone, 90, 100.6, c, d, 0, 18.2, 't'); box(brick, 90, 100.6, c, d, 18.2, 28.9, 'bt'); box(stone, 89.95, 100.7, c - 0.1, d + 0.1, 28.8, 29.6, '', roof)
    const w = wallE(100.6), s = c < -65 ? c + 5 : d - 5; line(stone, w, c, 23.1, d, 23.1, 1, 0.16); window(w, s - 3, s + 3, 18.6, 21.6, false, 4, 1); if (D) window(w, s - 3, s + 3, 13.7, 16.5, false, 4, 1)
  }
  box(stone, 90.2, 96.5, -52.1, 1.1, 0, 11.2, 'wsn'); box(stone, 90.2, 100.5, -76, -72.3, 0, 10.3, 'wn')
  if (D) for (let k = 0; k <= 23; k++) {
    // concourse glazing behind the arcade
    const y1 = 124.2 - MOD * k - 0.9, y0 = y1 - MOD + 1.8, w = wallE(EW)
    if (y1 > NW || hidden(y1) || hidden(y0)) continue
    for (const z of [19.4, 25.4, 31.2]) window(w, y0, y1, z, z + 3.4, false, 4, 1)
  } else for (const [a, b] of [[-99, -73], [-50, -2], [22.5, 67]]) window(wallE(EW), a, b, 25.4, 29, false)
  if (D) for (let y = -98; y < 124; y += 3.4) if (!hidden(y) && !(y > -76.5 && y < -72)) { if (y > 48 && y < 65) continue; pane(win, wallE(90.3), y, y + 0.8, 13.8, 16.4) }

  // North: pavilion, stair block, shed, brick blocks and the low service wing.
  pavilion(12, 42.3, NW - 0.1, 91, [{ w: wallN(91), s0: -42.3, s1: -12, bays: [{ c: -22.6, r: 2.7, tall: true }] }], 'wn')
  if (D) archTrim(wallN(91), -35.6, 2.5, 23.8)
  box(stone, 42.3, 53, NW - 0.1, 84, 0, 18.2, 'swt'); box(brick, 42.3, 53, NW - 0.1, 84, 18.2, 29.2, 'swb'); box(mint, 42.3, 52.9, NW - 0.1, 83.9, 29.1, 36.2, 's', roof)
  solid(mint, [[-38, 67.9, 18], [-38, 78.2, 18], [-38, 67.9, 28]], [[12, 67.9, 18], [12, 78.2, 18], [12, 67.9, 28]])
  if (D) { const n = unit([0, 10, 10.3]); for (let x = -37; x < 12; x += 1.6) lay(mint, [x, 78, 18.2], [x, 68.1, 27.8], n, 0.12, 0.07) }
  for (const [a, b, c, d] of [[-51, -38, NW - 0.1, 98], [-79.2, -51, NW - 0.1, 78], [-82, -57, 78, 94]]) {
    box(stone, a, b, c, d, 0, 18.3, 't'); box(brick, a, b, c, d, 18.3, 28.4, 'bt'); box(stone, a - 0.12, b + 0.12, c, d + 0.12, 28.4, 29.1, '', roof)
    line(stone, wallN(d), -b, 23.1, -a, 23.1, 0.9, 0.16)
  }
  { const w = wallN(98); window(w, 42.5, 47.5, 24.2, 27, false, 3, 1); if (D) window(w, 42.5, 47.5, 18.8, 21.6, false, 3, 1) }
  solid(mint, [[-81, 93.9, 18], [-81, 101.5, 18], [-81, 93.9, 23]], [[-61.5, 93.9, 18], [-61.5, 101.5, 18], [-61.5, 93.9, 23]]); box(stone, -80.8, -61.7, 93.9, 101, 0, 18.05, 'st')
  box(stone, -31, 41, NW, 125.7, 0, 18.2, 's', roof); box(stone, 41, 62, NW, 125.7, 0, 13.7, 'swn', roof); box(stone, -31, 71.5, 125.7, 144, 0, 13.7, 's', roof); face(stone, [[62, 125.7, 0], [71.5, 125.7, 0], [71.5, 125.7, 13.7], [62, 125.7, 13.7]], [0, -1, 0])
  box(stone, -39, -31, 98, 141, 0, 11.4, 'e', roof)
  for (const [a, b, c, d] of [[-31, 71.5, 143.5, 144], [71, 71.5, 125.7, 143.5], [-31, -30.5, 125.7, 143.5]]) box(stone, a, b, c, d, 13.6, 14.9, 'b')
  for (const [x0, x1] of [[-28, -8], [-4, 16], [20, 39]]) if (D) for (let x = x0; x < x1 - 1; x += 2.6) pane(win, wallN(125.7), -x - 1.6, -x, 15.1, 17)
  if (D) { const w = wallN(144); for (const z of [12.6]) line(stone, w, -71.4, z, 30.9, z, 0.12, 0.07); window(w, -58, -50.5, STREET, 11.6, false, 5, 3); for (let x = -26; x < 44; x += 7) pane(win, w, -x - 3, -x, 9.6, 12) }

  // -------------------------------------------------------------------------
  // The barrel canopies over the gates: a curved shell each side of a raised strip.
  const canopy = (P: (s: number, l: number, z: number) => V3, half: number, len: number, zc: number, rise: number, posts: number[]) => {
    const n = D ? 6 : 3, z = (s: number) => zc - rise * (s / half) ** 2, side = sub(P(1, 0, 0), P(0, 0, 0)), end = sub(P(0, 1, 0), P(0, 0, 0))
    const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
    for (const h of [-1, 1]) for (let i = 0; i < n; i++) {
      const a = h * (2 + ((half - 2) * i) / n), b = h * (2 + ((half - 2) * (i + 1)) / n), q = (s: number, l: number, d = 0) => P(s, l, z(s) - d)
      face(mint, [q(a, 0), q(b, 0), q(b, len), q(a, len)], [0, 0, 1]); face(mint, [q(a, 0, 0.25), q(b, 0, 0.25), q(b, len, 0.25), q(a, len, 0.25)], [0, 0, -1])
      for (const [l, e] of [[0, neg(end)], [len, end]] as const) face(mint, [q(a, l), q(b, l), q(b, l, 0.25), q(a, l, 0.25)], e)
      if (i === n - 1) face(mint, [q(b, 0), q(b, len), q(b, len, 0.25), q(b, 0, 0.25)], h > 0 ? side : neg(side))
      if (!i) face(mint, [q(a, 0), q(a, len), q(a, len, 0.25), q(a, 0, 0.25)], h > 0 ? neg(side) : side)
      if (D) for (const l of posts) bar(mint, q(a, l, 0.45), q(b, l, 0.45), 0.3, 0.45, end, i === n - 1 || !i)
    }
    const T = [P(-2.4, 0.1, zc + 0.55), P(2.4, 0.1, zc + 0.55), P(2.4, len - 0.1, zc + 0.55), P(-2.4, len - 0.1, zc + 0.55)]
    solid(mint, T.map((q): V3 => [q[0], q[1], q[2] - 0.25]), T)
    for (const l of posts) for (const s of [-half * 0.62, half * 0.62]) {
      bar(mint, P(s, l, 0), P(s, l, z(s) - 0.15), 0.5, 0.5, end, false)
      if (D) bar(mint, P(s, l, z(s) - 2.4), P(s * 0.62, l, z(s * 0.62) - 0.3), 0.26, 0.26, end, false)
      if (D) bar(mint, P(Math.sign(s) * 2.1, l, z(2.1) - 0.6), P(Math.sign(s) * 2.1, l, zc + 0.4), 0.25, 0.25, end)
    }
    if (D) for (const l of posts) bar(mint, P(-half * 0.62, l, zc - rise * 0.45), P(half * 0.62, l, zc - rise * 0.45), 0.24, 0.24, end, false)
  }
  canopy((s, l, z) => [-90.3 - l, 56.4 + s, z], 9.7, 34.9, 14.5, 4.1, [2.5, 12.5, 22.5, 32.4])
  canopy((s, l, z) => [-90.3 - l, -44.7 + s, z], 9.2, 34.3, 14.5, 4.1, [2.5, 12.5, 22.5, 31.8])
  canopy((s, l, z) => [90.2 + l, 56.4 + s, z], 9.3, 15.4, 14.5, 4.1, [2.5, 13])
  canopy((s, l, z) => [30.3 + s, -127.4 - l, z], 10.2, 12.2, 15.6, 5, [2.5, 10])
  // the low round-topped building by the tower
  {
    const n = D ? 8 : 4, y = (i: number) => -115.4 + (14.8 * i) / n, z = (i: number) => 12.8 - 1.8 * (2 * i / n - 1) ** 2
    for (let i = 0; i < n; i++) { face(mint, [[90.2, y(i), z(i)], [104.4, y(i), z(i)], [104.4, y(i + 1), z(i + 1)], [90.2, y(i + 1), z(i + 1)]], [0, 0, 1]); face(stone, [[104.4, y(i), 0], [104.4, y(i + 1), 0], [104.4, y(i + 1), z(i + 1)], [104.4, y(i), z(i)]], [1, 0, 0]); face(stone, [[90.2, y(i), 0], [90.2, y(i + 1), 0], [90.2, y(i + 1), z(i + 1)], [90.2, y(i), z(i)]], [-1, 0, 0]) }
    for (const [q, s] of [[y(0), -1], [y(n), 1]]) face(stone, [[90.2, q, 0], [104.4, q, 0], [104.4, q, 11], [90.2, q, 11]], [0, s, 0])
    window(wallE(104.4), -113.5, -102.5, STREET + 0.1, 10.6, false, 6, 1)
  }

  // -------------------------------------------------------------------------
  // The clock tower: four raking corner piers carrying an arched, banded top.
  {
    const cx = 85.75, cy = -124, B = 8.2, I = 3, U = 5.5, sg: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    const Q = (sx: number, sy: number, i: number, o: number, z: number): V3[] => [[i, i], [o, i], [o, o], [i, o]].map(([a, b]) => [cx + sx * a, cy + sy * b, z])
    const pier = (p: Part, i0: number, o0: number, za: number, i1: number, o1: number, zb: number, a = false, b = false) => { for (const [x, y] of sg) solid(p, Q(x, y, i0, o0, za), Q(x, y, i1, o1, zb), { a, b }) }
    pier(stone, I, B, 0, I, B, 18.3); pier(brick, I, B, 18.3, I, B, 23); if (D) pier(stone, I, B + 0.12, 23, I, B + 0.12, 24.1, true, true); pier(brick, I, B, D ? 24.1 : 23, I, B, 29.2)
    pier(stone, I, B + 0.12, 29.2, I, B + 0.12, 30.1, true, true)
    pier(brick, I, B, 30.1, I, U, 39.5)
    // glazed stair core between the piers
    box(win, cx - B + 0.7, cx + B - 0.7, cy - B + 0.7, cy + B - 0.7, 0, 29.9, '', roof)
    const sides: Wall[] = [wallS(cy - B + 0.7), wallN(cy + B - 0.7), wallE(cx + B - 0.7), wallW(cx - B + 0.7)]
    sides.forEach((w, k) => {
      const c = k < 2 ? cx * w.s[0] : cy * w.s[1]
      for (const z of D ? [12.4, 17.4, 23.5, 29.5] : [29.5]) line(z > 20 ? mint : stone, w, c - I - 0.05, z, c + I + 0.05, z, z > 20 ? 0.7 : 1.5, 0.3)
      if (D) { for (const d of [-1.5, 0, 1.5]) line(mint, w, c + d, STREET, c + d, 29.8, 0.13, 0.1); for (const z of [9.8, 15, 20.6, 26.6]) line(mint, w, c - I - 0.05, z, c + I + 0.05, z, 0.13, 0.18) }
    })
    // banded piers up to the springing, then the arched storey
    const zA = 43.4, zT = 47.6, bands: [Part, number, number][] = !D ? [[stone, 39.5, zA]] : [[stone, 39.5, 41], [brick, 41, 42.2], [stone, 42.2, zA]]
    for (const [p, a, b] of bands) pier(p, I, U, a, I, U, b)
    const n = D ? 10 : 4, arch = (i: number): XY => [-I * Math.cos((Math.PI * i) / n), zA + I * Math.sin((Math.PI * i) / n)]
    for (const w of [wallS(cy - U), wallN(cy + U), wallE(cx + U), wallW(cx - U)]) {
      const c = w.s[0] ? cx * w.s[0] : cy * w.s[1], back = sub([0, 0, 0], nv(w)), P = (s: number, z: number, d = 0) => at(w, c + s, z, d)
      for (const [d, h, o] of [[0, nv(w), U], [-(U - I), back, I]] as const) {
        for (const s of [-1, 1]) if (o > I) face(stone, [P(s * o, zA, d), P(s * I, zA, d), P(s * I, zT, d), P(s * o, zT, d)], h)
        for (let i = 0; i < n; i++) { const [a, b] = [arch(i), arch(i + 1)]; face(stone, [P(a[0], a[1], d), P(b[0], b[1], d), P(b[0], zT, d), P(a[0], zT, d)], h) }
      }
      for (let i = 0; i < n; i++) { const [a, b] = [arch(i), arch(i + 1)]; face(stone, [P(a[0], a[1]), P(b[0], b[1]), P(b[0], b[1], I - U), P(a[0], a[1], I - U)], [-w.s[0] * (a[0] + b[0]), -w.s[1] * (a[0] + b[0]), 2 * zA - a[1] - b[1] - 1]) }
      if (D) for (let i = 0; i < n; i++) { const g = (k: number): V3 => { const [s, z] = arch(k); return P(s * 1.17, zA + (z - zA) * 1.17) }; lay(stone, g(i), g(i + 1), nv(w), 0.9, 0.12, true) }
      // clock: a pale dial in a mint ring, on a bar across the arch
      const m = D ? 20 : 8, rr = 2.1, C = P(0, zA, -0.9)
      const disc = (r: number, d: number): V3[] => Array.from({ length: m }, (_, i) => P(r * Math.cos((2 * Math.PI * i) / m), zA + r * Math.sin((2 * Math.PI * i) / m), -0.9 + d))
      solid(mint, disc(rr, -0.25), disc(rr, 0.2)); face(roof, disc(rr * 0.78, 0.29), nv(w))
      { const a = disc(rr * 0.78, 0.29), b = disc(rr * 0.78, 0.15); for (let i = 0; i < m; i++) { const j = (i + 1) % m; face(roof, [a[i], a[j], b[j], b[i]], sub(a[i], add(C, nv(w), 0.29))) } }
      if (D) { lay(win, P(0, zA, -0.6), P(0.75, zA + 0.85, -0.6), nv(w), 0.16, 0.09); lay(win, P(0, zA - 0.05, -0.6), P(-0.35, zA + 1.45, -0.6), nv(w), 0.12, 0.17) }
      if (D) for (const s of [-1, 1]) bar(mint, P(s * (rr - 0.2), zA, -0.9), P(s * (I + 0.1), zA, -0.9), 0.25, 0.25, [0, 0, 1], false)
      // the braced ring where the piers turn upright
      if (D) bar(mint, P(-I - 0.1, 39.7, -0.8), P(I + 0.1, 39.7, -0.8), 0.35, 0.35, [0, 0, 1], false)
      if (D) { bar(mint, P(-I - 0.1, 37.6, -0.4), P(0, 38.7, -0.6), 0.25, 0.25, [0, 0, 1], false); bar(mint, P(I + 0.1, 37.6, -0.4), P(0, 38.7, -0.6), 0.25, 0.25, [0, 0, 1], false); for (const s of [-2, 0, 2]) bar(mint, P(s, 39.6, -0.8), P(s, 38.6 - Math.abs(s) * 0.36, -0.55), 0.18, 0.18, nv(w), false) }
      if (D) { for (const s of [-2.8, 0, 2.8]) pane(win, w, c + s - 0.25, c + s + 0.25, 48.6, 50.2); for (const s of [-4.4, -1.5, 1.5, 4.4]) bar(mint, P(s, 50.2, -0.1), P(s, 51.5, 1.5), 0.2, 0.2, [w.s[0], w.s[1], 0], false) }
      for (const z of D ? [45.2, 48, 50.7] : [48.6]) for (const [a, b] of z < 47 ? [[-U, -3.7], [3.7, U]] : [[-U, U]]) line(brick, w, c + a, z, c + b, z, z < 47 ? 1.1 : 0.7, 0.07)
    }
    face(stone, [[cx - I, cy - I, zT], [cx + I, cy - I, zT], [cx + I, cy + I, zT], [cx - I, cy + I, zT]], [0, 0, -1])
    box(stone, cx - U, cx + U, cy - U, cy + U, zT, 51.5, 'bt'); box(mint, cx - 7.45, cx + 7.45, cy - 7.45, cy + 7.45, 51.4, 52, '', roof)
  }
  return { brick, roof, stone, mint, win, glass }
}

type Parts = ReturnType<typeof build>
const materials = (p: Parts) => [
  { part: p.brick, material: finish('daikin-brick', 0xb8735a) },
  { part: p.roof, material: finish('daikin-roof', 0xeceae2) },
  { part: p.stone, material: finish('daikin-stone', 0xddccb0) },
  { part: p.mint, material: finish('daikin-mint', 0x8fbdb4) },
  { part: p.win, material: PALETTE.window },
  { part: p.glass, material: windowVariant(2, 0x66959b) },
]
if (import.meta.main) {
  for (const [detail, file, maxTris, maxBytes] of [[false, 'hou-daikin-park.glb', 6000, 256000], [true, 'hou-daikin-park.detail.glb', 40000, 1_500_000]] as const) {
    const parts = materials(build(detail)), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    for (const { part, material } of parts) console.log(material.name.padEnd(16), part.triangles)
    const glb = writeGlb('Daikin Park', parts, {
      license: 'CC0-1.0', bearing: 34.8, elevation: 0, anchor: [29.757215, -95.355253], height: 76.1,
      frame: 'Y up, -Z north, +X east, metres; origin at the field, at the outline centroid',
      osm: 'way/129025430',
    })
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
    if (tris > maxTris || glb.length > maxBytes) throw new Error('Budget exceeded')
  }
}
