/**
 * DITIB-Zentralmoschee, Venloer Straße, Köln-Ehrenfeld. Original procedural
 * geometry, CC0-1.0.
 *
 * Paul Böhm's mosque (built 2009 to 2017): a dome of separate concrete shells with
 * glass between them, two minarets like rolled leaves, and two wings of
 * offices and shops round a raised court.
 *
 * One building: dome, wings and the hall between them stand on the same
 * raised court with shops and entrance under it, and OSM draws them with a
 * single outline. The minarets rise from the court and its stairs, two metres from the
 * shells; they have small outlines of their own in OSM and belong to the mosque.
 *
 * Identity, in order (with the photo that shows it):
 *  1. the dome and, on either side, two outer shells like petals, with curved
 *     glass between them (7489, "Köln -", msu-2024-0612);
 *  2. the hooked window in the dome with the slab before the prayer niche, and
 *     the strip of glass that runs from it over the top (same photos);
 *  3. the minarets, open at the top along a rising curve, with two gilt rings
 *     and a crescent (8527, 8530);
 *  4. the wide stairs to the court beside the timber doors (8527);
 *  5. the wings with their rhythm of upright slots (7489, DITIB-Central-Mosque-01).
 *
 * Not in the model: the light well and the small skylights in the court,
 * trees in tubs, banners, the joints in the concrete, the emblem on the round
 * sign.
 *
 * Frame: UTM grid axes, x east, y north, z up, metres; bearing 358.39.
 * Heights in the code are metres over the pavement (48.3 m above sea level).
 * FOOT: the ground falls 0.7 m to the north-west; all outer walls run down to
 * it. No lift is needed.
 *
 * Measured
 *  - the shells: spheres fitted to the digital surface model, 1 m (Geobasis
 *    NRW, dl-de/zero-2-0), all round one upright axis: radius 13.72 m (mean
 *    error 4 cm), 18.6 m and 24.3 m (5 cm). Their upper edges, roofs, court
 *    and stairs from the same model; plan from OSM way/151467218 (ODbL) and the
 *    aerial photo.
 *  - edges of the dome's window, the slab, the glass and the lower edges of
 *    the shells: read from two photos ("Köln -" and msu-2024-0612) with the
 *    cameras solved from known corners; the two agree within about 2 degrees.
 * Published
 *  - minarets 55 m; the top of the crescent is set there.
 * Scaled from photos
 *  - slots of the wings, rings, openings, doors, stairs and rails.
 * Estimated
 *  - the shells below their widest part, drawn in by 0.3 to 1 m; the north
 *    side mirrors the south side, turned by 4 degrees as the surface model
 *    shows.
 * Invented
 *  - the slots on the two walls to the sports ground, which no photo shows;
 *    the window to the court repeats the one to the street without its slab,
 *    seen only at an angle; the form of the fountain follows the aerial.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>)
 *  - DITIB-Zentralmoschee Köln - April 2015-7489.jpg, DITIB-Zentralmoschee Köln -
 *    Oktober 2018-8527.jpg and -8530.jpg (Raimond Spekking, CC BY-SA 4.0)
 *  - Cologne Germany DITIB-Central-Mosque-01.jpg (CEphoto, Uwe Aranas, CC BY-SA 3.0)
 *  - DITIB-Zentralmoschee Köln -.jpg (Asif Masimov, CC BY-SA 3.0)
 *  - DITIB-Zentralmoschee Köln-msu-2024-0612-.jpg (Matthias Süßen, CC BY-SA 4.0)
 */
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'cologne-zentralmoschee'
/** Heights in the code are metres over the pavement on Innere Kanalstraße (48.3 m a.s.l.); this one becomes y = 0. */
const FOOT = -0.7
const COURT = 6.1
type P2 = [number, number]

// ================ surfaces: s left to right seen from outside, t up, d out
type Surf = (s: number, t: number, d: number) => V3
/** Upright wall from a to b, seen from its right hand side; t = height. */
const wall = (a: P2, b: P2): Surf => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return (s, t, d) => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, t]
}
const south = (y: number): Surf => (s, t, d) => [s, y - d, t] // s = x
const north = (y: number): Surf => (s, t, d) => [-s, y + d, t] // s = -x
const east = (x: number): Surf => (s, t, d) => [x + d, s, t] // s = y
const west = (x: number): Surf => (s, t, d) => [x - d, -s, t] // s = -y
const flat = (z: number): Surf => (s, t, d) => [s, t, z + d]
const len2 = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])

const rect = (p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d = 0) => { if (s1 - s0 > 1e-4 && t1 - t0 > 1e-4) p.quad(f(s0, t0, d), f(s1, t0, d), f(s1, t1, d), f(s0, t1, d)) }
/** A box on a surface, without its back ('k' in `also` adds it); `skip` leaves out l, r, b, t. */
function bar(p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d0: number, d1: number, skip = '', also = '') {
  rect(p, f, s0, s1, t0, t1, d1)
  if (!skip.includes('l')) p.quad(f(s0, t0, d0), f(s0, t0, d1), f(s0, t1, d1), f(s0, t1, d0))
  if (!skip.includes('r')) p.quad(f(s1, t0, d1), f(s1, t0, d0), f(s1, t1, d0), f(s1, t1, d1))
  if (!skip.includes('b')) p.quad(f(s0, t0, d0), f(s1, t0, d0), f(s1, t0, d1), f(s0, t0, d1))
  if (!skip.includes('t')) p.quad(f(s0, t1, d1), f(s1, t1, d1), f(s1, t1, d0), f(s0, t1, d0))
  if (also.includes('k')) p.quad(f(s1, t0, d0), f(s0, t0, d0), f(s0, t1, d0), f(s1, t1, d0))
}
/** Triangles of a simple counter-clockwise polygon. */
function ears(q: P2[]): [number, number, number][] {
  const ix = q.map((_, i) => i), out: [number, number, number][] = []
  const area = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (ix.length > 3) {
    let best = -1, worst = -1
    for (let i = 0; i < ix.length; i++) {
      const [a, b, c] = [ix[(i + ix.length - 1) % ix.length], ix[i], ix[(i + 1) % ix.length]], A = area(q[a], q[b], q[c])
      if (A <= 1e-9) { if (Math.abs(A) <= 1e-9) { best = i; break } continue }
      if (ix.some((k) => k !== a && k !== b && k !== c && area(q[a], q[b], q[k]) >= -1e-9 && area(q[b], q[c], q[k]) >= -1e-9 && area(q[c], q[a], q[k]) >= -1e-9)) continue
      const w = A / Math.max(len2(q[a], q[b]), len2(q[b], q[c]), len2(q[c], q[a])) ** 2
      if (w > worst) { worst = w; best = i }
    }
    if (best < 0) throw new Error('polygon does not close')
    const n = ix.length, a = ix[(best + n - 1) % n], b = ix[best], c = ix[(best + 1) % n]
    if (Math.abs(area(q[a], q[b], q[c])) > 1e-9) out.push([a, b, c])
    ix.splice(best, 1)
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}
/** A polygon (s, t), counter-clockwise from outside, on a surface at d. */
const poly = (p: Part, f: Surf, q: P2[], d = 0) => { for (const [a, b, c] of ears(q)) p.tri(f(q[a][0], q[a][1], d), f(q[b][0], q[b][1], d), f(q[c][0], q[c][1], d)) }

// ================ the shells: spheres round one upright axis, below their widest part drawn in a little
const CX = 5.45, CY = -29.3
type Ball = { ze: number; R: number; draw: number }
const DOME: Ball = { ze: 21.2, R: 13.72, draw: 1 }, INNER: Ball = { ze: 15.2, R: 18.6, draw: 0.5 }, OUTER: Ball = { ze: 6.5, R: 24.3, draw: 0.3 }
const rad = (b: Ball, z: number) => (z > b.ze ? Math.sqrt(Math.max(0, b.R ** 2 - (z - b.ze) ** 2)) : b.R - b.draw * (1 - z / b.ze) ** 2)
/** Outward normal of a ball's surface as [radial, up]. */
const slope = (b: Ball, z: number): P2 => { const e = 0.01, k = (rad(b, z + e) - rad(b, z - e)) / (2 * e), l = Math.hypot(1, k); return Number.isFinite(k) ? [1 / l, -k / l] : [0, 1] }
const D2R = Math.PI / 180
/** A point on a ball: th = bearing round the axis, clockwise from north; d = off the surface. */
const on = (b: Ball, th: number, z: number, d = 0): V3 => { const [n, u] = slope(b, z), r = rad(b, z) + n * d, a = th * D2R; return [CX + r * Math.sin(a), CY + r * Math.cos(a), z + u * d] }
const nor = (b: Ball, th: number, z: number, s = 1): V3 => { const [n, u] = slope(b, z), a = th * D2R; return [s * n * Math.sin(a), s * n * Math.cos(a), s * u] }
const QIBLA = 127 // bearing of the axis of the whole figure
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
/** Value at x on a line through [x, y] points. */
const along = (q: P2[], x: number) => { if (x <= q[0][0]) return q[0][1]; for (let i = 1; i < q.length; i++) if (x <= q[i][0]) { const t = (x - q[i - 1][0]) / (q[i][0] - q[i - 1][0]); return q[i - 1][1] + t * (q[i][1] - q[i - 1][1]) } return q[q.length - 1][1] }

function build(hi: boolean) {
  const stone = new Part(), win = new Part(), steel = new Part(), gold = new Part(), wood = new Part(), floor = new Part()
  /** A grid of points with normals, as one smooth surface. */
  const net = (p: Part, P: V3[][], N: V3[][]) => {
    for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j + 1 < P[i].length; j++) {
      const [a, b, c, d] = [P[i][j], P[i][j + 1], P[i + 1][j + 1], P[i + 1][j]], [A, B, C, D] = [N[i][j], N[i][j + 1], N[i + 1][j + 1], N[i + 1][j]]
      const big = (u: V3, v: V3, w: V3) => Math.hypot(...cross(sub(v, u), sub(w, u))) > 1e-5
      if (big(a, b, c)) p.tri(a, b, c, undefined, undefined, undefined, [A, B, C]); if (big(a, c, d)) p.tri(a, c, d, undefined, undefined, undefined, [A, C, D])
    }
  }
  /** Rows of [bearing, height] on a ball. */
  const skin = (p: Part, b: Ball, rows: P2[][], d = 0, s = 1) => net(p, rows.map((r) => r.map(([t, z]) => on(b, t, z, d))), rows.map((r) => r.map(([t, z]) => nor(b, t, z, s))))
  /** A flat-sided quad that faces the way of n. */
  const face = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => { const g = add(cross(sub(b, a), sub(c, a)), cross(sub(c, a), sub(d, a))), s = g[0] * n[0] + g[1] * n[1] + g[2] * n[2]; if (Math.hypot(...g) < 1e-5) return; if (s >= 0) p.quad(a, b, c, d); else p.quad(a, d, c, b) }
  /** A square bar from a to b standing on a surface with normal n: three sides, h out, w wide, its foot `sink` below. */
  const batten = (p: Part, a: V3, b: V3, n: V3, w: number, h: number, sink = 0.05) => {
    const t = unit(sub(b, a)), s = unit(cross(n, t)), q = (o: V3, k: number, e: number) => add(add(o, s, (k * w) / 2), n, e)
    face(p, q(a, -1, h), q(a, 1, h), q(b, 1, h), q(b, -1, h), n)
    for (const k of [-1, 1]) face(p, q(a, k, -sink), q(a, k, h), q(b, k, h), q(b, k, -sink), [s[0] * k, s[1] * k, s[2] * k])
  }

  // ================ the four outer shells and the glass inside them
  /** A figure drawn for the south side; the north side mirrors it, four degrees nearer to the street's middle. */
  const side = (north: boolean) => (f: number) => (north ? QIBLA + 4 - f : QIBLA + f)
  function shell(b: Ball, T: number, north: boolean, rimPts: P2[], glass: { q: P2[]; inner: Ball; onto: P2[] }) {
    const S = side(north), n = hi ? 30 : 11, f0 = rimPts[0][0], f1 = rimPts[rimPts.length - 1][0]
    // columns, closer together where the rim is steep
    const F = [...new Set([f0, f1, ...(hi ? [1, 2, 3, 4, 5, 6.2, 7.6, 9, 10.5, 12, 13.5, 15].map((e) => f0 + e) : [2, 4.5, 8, 12.5, 17].map((e) => f0 + e)), ...(hi ? [1, 2.2, 3.5, 4.8, 6.2, 8] : [3, 7]).map((e) => f1 - e), ...Array.from({ length: n + 1 }, (_, i) => f0 + ((f1 - f0) * i) / n)])].sort((a, b) => a - b).filter((f, i, a) => i === 0 || f - a[i - 1] > (hi ? 0.6 : 1.5) || i === a.length - 1)
    const m = hi ? 10 : 5, rim = (f: number) => { const w = Math.min(1.8, f - f0, f1 - f); return [-1, -0.5, 0, 0.5, 1].reduce((q, e) => q + along(rimPts, f + e * w) / 5, 0) }
    const rows = (lo: (f: number) => number, k: number) => Array.from({ length: k + 1 }, (_, i) => F.map((f) => [S(f), lo(f) + (rim(f) - lo(f)) * (i / k)] as P2))
    skin(stone, b, rows(() => FOOT, m))
    const low = (f: number) => { const e = Math.min(f - f0, f1 - f), t = Math.min(1, Math.max(0, (e - 5) / 8)); return FOOT + (Math.max(FOOT, rim(f) - 4.5) - FOOT) * t }
    skin(stone, b, rows(low, m), -T, -1)
    // the edge: up one end, along the rim, down the other
    const post = (f: number) => Array.from({ length: m + 1 }, (_, k) => [f, FOOT + (rim(f) - FOOT) * (k / m)] as P2)
    const line: P2[] = [...post(f0).slice(0, -1), ...F.map((f) => [f, rim(f)] as P2), ...post(f1).reverse().slice(1)]
    for (let i = 0; i + 1 < line.length; i++) {
      const [p, q] = [line[i], line[i + 1]], A = on(b, S(p[0]), p[1]), B = on(b, S(q[0]), q[1]), a = on(b, S(p[0]), p[1], -T), c = on(b, S(q[0]), q[1], -T)
      const inside = on(b, S(Math.min(f1 - 2, Math.max(f0 + 2, p[0]))), p[0] === q[0] ? (p[1] + q[1]) / 2 : Math.min(p[1], q[1]) - 2)
      face(stone, A, B, c, a, sub(mix(A, B, 0.5), inside))
    }
    // the glass: from the inner face of this shell to the outer face of the next one in
    const L = [0]; for (let i = 1; i < glass.q.length; i++) L.push(L[i - 1] + Math.hypot(...sub(on(b, S(glass.q[i][0]), glass.q[i][1]), on(b, S(glass.q[i - 1][0]), glass.q[i - 1][1]))))
    const total = L[L.length - 1], step = hi ? 1.5 : 4.2, at = (l: number) => { const o: P2[] = L.map((x, i) => [x, i]); const u = along(o, l), i = Math.min(L.length - 2, Math.floor(u)), t = u - i, g = (q: P2[]): P2 => [q[i][0] + (q[i + 1][0] - q[i][0]) * t, q[i][1] + (q[i + 1][1] - q[i][1]) * t]; return [g(glass.q), g(glass.onto)] }
    const stops: number[] = Array.from({ length: Math.round(total / step) + 1 }, (_, i, ) => (total * i) / Math.round(total / step))
    // a floor band between 5 and 6.2 m on the street side
    const zAt = (z: number) => { for (let l = 0; l < total / 2; l += 0.02) if (at(l)[0][1] >= z) return l; return 0 }
    const b0 = zAt(5), b1 = zAt(6.2), cuts = [...stops.filter((l) => Math.abs(l - b0) > 0.5 && Math.abs(l - b1) > 0.5 && !(l > b0 && l < b1)), b0, b1].sort((x, y) => x - y)
    const M = hi ? 4 : 1, nodes = cuts.map((l) => { const [o, i] = at(l), A = on(b, S(o[0]), o[1], -T + 0.12), B = on(glass.inner, S(i[0]), i[1], -0.15); return Array.from({ length: M + 1 }, (_, k) => mix(A, B, k / M)) })
    const up = (i: number, k: number): V3 => { const I = Math.min(nodes.length - 2, i), t = sub(nodes[I + 1][k], nodes[I][k]), t0 = i > 0 && i < nodes.length - 1 ? sub(nodes[i][k], nodes[i - 1][k]) : t, a = sub(nodes[i][M], nodes[i][0]), s = add(unit(t), unit(t0)); return unit(north ? cross(s, a) : cross(a, s)) }
    const N = nodes.map((r, i) => r.map((_, k) => up(i, k)))
    { // under the end that stands over the stairs or the court
      const e = nodes[nodes.length - 1], [A, B] = [e[0], e[M]], w = sub(nodes[nodes.length - 2][0], A)
      face(stone, A, B, [B[0], B[1], FOOT], [A[0], A[1], FOOT], [-w[0], -w[1], 0])
    }
    for (let i = 0; i + 1 < nodes.length; i++) {
      const band = cuts[i] === b0, P2x = [nodes[i], nodes[i + 1]], Nx = [N[i], N[i + 1]]
      net(band ? steel : win, P2x, Nx)
      if (!hi) continue
      const foot = (a: V3, b: V3) => (i ? a : mix(a, b, 0.05)) // just clear of the lower edge of the glass
      for (let k = 1; k < M; k++) batten(steel, foot(nodes[i][k], nodes[i + 1][k]), nodes[i + 1][k], N[i][k], 0.12, 0.27)
      for (const k of [0, M]) { const o = k ? 0 : M, near = (r: V3[]) => mix(r[k], r[o], Math.min(0.3, 0.17 / Math.hypot(...sub(r[k], r[o])))), c = near(nodes[i + 1]), a = foot(near(nodes[i]), c); batten(steel, a, c, N[i][k], 0.2, 0.22) }
      if (i) batten(steel, nodes[i][0], nodes[i][M], N[i][0], 0.1, 0.23)
      if (hi && cuts[i] < b0) for (let k = 0; k < M; k++) { if (Math.hypot(...sub(nodes[i][k], nodes[i][k + 1])) < 1.5) continue; const c = mix(nodes[i + 1][k], nodes[i + 1][k + 1], 0.5), a = foot(mix(nodes[i][k], nodes[i][k + 1], 0.5), c); batten(steel, a, c, N[i][k], 0.08, 0.16) }
    }
  }
  for (const north of [false, true]) {
    shell(OUTER, 0.8, north, [[59.6, 7], [60.4, 10], [61.6, 13], [62.8, 16], [64.5, 17.8], [68, 18.7], [90, 19.8], [120, 21.8], [121.5, 17], [124, 10], [125.4, 7]],
      { q: [[62, FOOT], [62.4, 8], [64.6, 12.5], [69, 15.4], [78, 16.9], [90, 17.6], [116, 19.4], [118.6, 15], [121, 9], [122, 5.5]], inner: INNER, onto: [[63, FOOT], [63.5, 8], [68, 12], [75, 14.8], [84, 16.7], [92, 17.4], [115, 18.4], [117, 14.5], [119, 9], [120, 5.5]] })
    shell(INNER, 0.8, north, [[48.5, 7], [49.5, 12], [51.2, 14.6], [53.5, 16.8], [57, 19.6], [61, 22.4], [65, 24.6], [71, 25.8], [90, 26.1], [121, 27.1], [124.5, 25.8], [127, 23.6], [130, 20], [132, 16], [134, 7]],
      { q: [[51, FOOT], [51.4, 8], [53, 12.5], [56.5, 16.6], [62.5, 20], [72, 22.4], [90, 23.1], [118, 24], [123, 22.4], [127, 18.5], [129.4, 13.5], [131, 5.5]], inner: DOME, onto: [[47.5, FOOT], [46.5, 8], [50.5, 12.6], [59, 16.6], [72, 19.9], [88, 21.9], [100, 22.6], [118, 23.2], [123, 21.6], [127, 18], [130, 13], [132, 5.5]] })
  }

  // ================ the dome: two shells of it, parted by a strip of glass that opens into a wide window at either end
  const DISC = 7.4, zD = DOME.ze + Math.sqrt(DOME.R ** 2 - DISC ** 2), HOOK = 21.2
  // edges of the opening as bearings off the axis; the court side repeats it, turned by half a circle
  const right: P2[] = [[FOOT, -13.5], [6, -14.4], [11, -14.5], [17, -14], [HOOK, -11.6], [27, -8], [zD, -8]], strip: P2[] = [[HOOK, 0.6], [23.5, 1.6], [27.5, 4.2], [zD, 6]]
  const arch: P2[] = [[FOOT, 23.3], [6, 25.7], [11, 27.2], [15, 27.6], [17.2, 27], [19, 24.4], [20.2, 19.6], [20.9, 14], [HOOK, 9]]
  const T = 0.7, zs = hi ? [FOOT, 3, 6, 8.5, 11, 13, 15, 17.2, 18.2, 19, 19.7, 20.2, 20.6, 20.9, HOOK] : [FOOT, 6, 11, 15, 17.2, 19, 20.2, 20.9, HOOK]
  const up = hi ? Array.from({ length: 11 }, (_, i) => { const a0 = Math.asin((HOOK - DOME.ze) / DOME.R), a1 = Math.asin((zD - DOME.ze) / DOME.R); return DOME.ze + DOME.R * Math.sin(a0 + ((a1 - a0) * i) / 10) }) : [HOOK, 25.5, 29.6, zD]
  const cols = hi ? 34 : 10
  const slabL: P2[] = [[FOOT, 10], [5.5, 12.2], [11, 13.3], [17.6, 13.5]], slabR: P2[] = [[FOOT, -3.4], [5.7, -4], [11.3, -3], [16.8, -1.1]]
  for (const half of [0, 180]) {
    const th = (f: number) => QIBLA + half + f
    /** Bearings of the concrete between this opening's left edge and the next one's right edge. */
    const row = (l: number, z: number): P2[] => { const r = 180 + along(right, z); return Array.from({ length: cols + 1 }, (_, i) => [th(l + ((r - l) * i) / cols), z] as P2) }
    skin(stone, DOME, zs.map((z) => row(along(arch, z), z)))
    const lip = Array.from({ length: hi ? 4 : 2 }, (_, i, ) => i / (hi ? 4 : 2))
    const cap = up.map((z) => [...lip.map((t) => [th(along(strip, z) + (Math.max(9, along(strip, z) + 3) - along(strip, z)) * t), z] as P2), ...row(Math.max(9, along(strip, z) + 3), z)])
    skin(stone, DOME, cap)
    const rimD = cap[cap.length - 1]
    for (let i = 0; i + 1 < rimD.length; i++) { const A = on(DOME, ...rimD[i]), B = on(DOME, ...rimD[i + 1]); face(stone, A, B, on(DOME, ...rimD[i + 1], -T), on(DOME, ...rimD[i], -T), [CX - A[0], CY - A[1], 0.3]) }
    // reveals round the opening, and the edge of the disc
    const edge = (q: P2[], toward: number) => { for (let i = 0; i + 1 < q.length; i++) { const A = on(DOME, th(q[i][0]), q[i][1]), B = on(DOME, th(q[i + 1][0]), q[i + 1][1]), a = on(DOME, th(q[i][0]), q[i][1], -T), c = on(DOME, th(q[i + 1][0]), q[i + 1][1], -T), mid = on(DOME, th(toward), q[i][1] - 0.6); face(stone, A, B, c, a, sub(mid, mix(A, B, 0.5))) } }
    edge(zs.map((z) => [along(arch, z), z]), 0); edge([...zs, ...up.slice(1)].map((z) => [along(right, z), z]), 0); edge(up.map((z) => [along(strip, z), z]), -4)
    { const k = hi ? 3 : 1; for (let i = 0; i < k; i++) { const f = (t: number) => 0.6 + (8.4 * t) / k, A = on(DOME, th(f(i)), HOOK), B = on(DOME, th(f(i + 1)), HOOK); face(stone, A, B, on(DOME, th(f(i + 1)), HOOK, -T), on(DOME, th(f(i)), HOOK, -T), [0, 0, -1]) } }
    // the glass in it
    const z0 = half ? COURT - 0.4 : FOOT, G = -T + 0.12
    const zg = (hi ? [z0, 1.6, 3.4, 5, 6.2, 7.8, 9.4, 11, 12.6, 14.2, 15.8, 17.4, 19, 20.4, HOOK] : [z0, 5, 6.2, 11, 16, 19, 20.4, HOOK]).filter((z) => z === z0 || z > z0 + 0.6)
    const wide = (z: number): P2[] => { const l = z >= HOOK ? 14 : along(arch, z) + 3, r = along(right, z) - 3, n = hi ? 8 : 4; return Array.from({ length: n + 1 }, (_, i) => [th(r + ((l - r) * i) / n), z] as P2) }
    for (let i = 0; i + 1 < zg.length; i++) skin(zg[i] === 5 ? steel : win, DOME, [wide(zg[i]), wide(zg[i + 1])], G)
    const tall = (z: number): P2[] => { const l = along(strip, z) + 2, r = along(right, z) - 2; return [0, 0.5, 1].map((t) => [th(r + (l - r) * t), z] as P2) }
    skin(win, DOME, up.map(tall), G)
    if (hi) {
      const line = (f: (z: number) => number, za: number[], w: number) => { for (let i = 0; i + 1 < za.length; i++) batten(steel, on(DOME, th(f(za[i])), za[i], G), on(DOME, th(f(za[i + 1])), za[i + 1], G), nor(DOME, th(f(za[i])), za[i]), w, 0.17) }
      const lv = zg.filter((z) => z < HOOK)
      for (let k = 0; k < 9; k++) { const t = (k + 0.5) / 9, g = (z: number) => along(right, z) + 0.4 + (along(arch, Math.min(z, 14.2)) - along(right, z) - 0.8) * t
        // clear of the sides of the slab
        const f = (z: number) => { for (const e of half ? [] : [along(slabL, z), along(slabR, z)]) if (Math.abs(g(z) - e) < 0.8) return e + 0.8 * Math.sign(g(z) - e); return g(z) }
        line(f, lv.filter((z) => f(z) < along(arch, z) - 0.6), 0.11) }
      for (const z of zg.slice(1, -1)) { const l = along(arch, z), r = along(right, z); for (let i = 0; i < 6; i++) { const A = th(r + ((l - r) * i) / 6), B = th(r + ((l - r) * (i + 1)) / 6); batten(steel, on(DOME, A, z, G), on(DOME, B, z, G), nor(DOME, (A + B) / 2, z), 0.1, 0.15) } }
      for (const t of [0.27, 0.5, 0.73]) line((z) => along(right, z) + (along(strip, z) - along(right, z)) * t, up, 0.1)
      for (const z of up.slice(1, -1)) batten(steel, on(DOME, th(along(right, z)), z, G), on(DOME, th(along(strip, z)), z, G), nor(DOME, th(-3), z), 0.1, 0.15)
    }
    if (!half) { // the slab before the prayer niche
      const l = slabL, r = slabR, n = hi ? 5 : 2, k = hi ? 9 : 3
      const tz = (t: number) => 17.6 - 0.8 * t - 0.5 * Math.sin(Math.PI * t), rows = Array.from({ length: k + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => { const t = j / n, z = FOOT + (tz(t) - FOOT) * (i / k); return [th(along(l, z) + (along(r, z) - along(l, z)) * t), z] as P2 }))
      skin(stone, DOME, rows, 0.12); const O = 0.12, I = -T
      for (let i = 0; i < k; i++) for (const j of [0, n]) face(stone, ...([[i, O], [i + 1, O], [i + 1, I], [i, I]].map(([q, d]) => on(DOME, rows[q][j][0], rows[q][j][1], d)) as [V3, V3, V3, V3]), sub(on(DOME, th(j ? -30 : 40), 8), on(DOME, th(5), 8)))
      for (let j = 0; j < n; j++) face(stone, on(DOME, rows[k][j][0], rows[k][j][1], O), on(DOME, rows[k][j + 1][0], rows[k][j + 1][1], O), on(DOME, rows[k][j + 1][0], rows[k][j + 1][1], I), on(DOME, rows[k][j][0], rows[k][j][1], I), [0, 0, 1])
    } else { // the curved timber doors to the court, with their two medallions
      const a = 15, c = 24, z1 = 11.2, n = hi ? 4 : 2, q = (z: number) => Array.from({ length: n + 1 }, (_, i) => [th(a + ((c - a) * i) / n), z] as P2)
      skin(wood, DOME, [q(COURT), q(z1)], 0.35); for (const f of [a, c]) face(wood, on(DOME, th(f), COURT, -T), on(DOME, th(f), COURT, 0.35), on(DOME, th(f), z1, 0.35), on(DOME, th(f), z1, -T), sub(on(DOME, th(f === a ? -30 : 70), 8), on(DOME, th(20), 8)))
      for (let i = 0; i < n; i++) face(wood, on(DOME, q(z1)[i][0], z1, 0.35), on(DOME, q(z1)[i + 1][0], z1, 0.35), on(DOME, q(z1)[i + 1][0], z1, -T), on(DOME, q(z1)[i][0], z1, -T), [0, 0, 1])
      if (hi) { for (const f of [a + 0.6, (a + c) / 2, c - 0.6]) batten(wood, on(DOME, th(f), COURT, 0.35), on(DOME, th(f), z1, 0.35), nor(DOME, th(f), 8), 0.3, 0.1)
        for (const f of [a + 0.6, (a + c) / 2, c - 0.6]) { const w = 0.15 / rad(DOME, z1) / D2R; face(wood, on(DOME, th(f - w), z1, 0.3), on(DOME, th(f + w), z1, 0.3), on(DOME, th(f + w), z1, 0.45), on(DOME, th(f - w), z1, 0.45), [0, 0, 1]) }
        for (const f of [17.3, 21.7]) { const o = on(DOME, th(f), 7.9, 0.34), nn = nor(DOME, th(f), 7.9), s = unit(cross([0, 0, 1], nn)), v = cross(nn, s), pt = (k: number, r: number, d: number) => add(add(add(o, s, r * Math.cos((k * Math.PI) / 5)), v, r * Math.sin((k * Math.PI) / 5)), nn, d); for (let k = 0; k < 10; k++) { gold.tri(add(o, nn, 0.22), pt(k, 0.55, 0.2), pt(k + 1, 0.55, 0.2)); gold.quad(pt(k, 0.55, 0), pt(k + 1, 0.55, 0), pt(k + 1, 0.55, 0.2), pt(k, 0.55, 0.2)) } } }
    }
  }
  { // the glass disc on top
    const n = hi ? 32 : 20, m = hi ? 4 : 2, S = -0.3, zr = (r: number) => DOME.ze + Math.sqrt(DOME.R ** 2 - r * r), ring = (r: number): P2[] => Array.from({ length: n + 1 }, (_, i) => [(360 * i) / n, zr(r)] as P2)
    const R = Array.from({ length: m + 1 }, (_, i) => Math.max(0.02, (i ? DISC : DISC + 0.7) * (1 - i / m)))
    skin(win, DOME, R.map(ring), S)
    for (let i = 0; i < n; i++) { const q = ring(R[0]), [a, b] = [q[i], q[i + 1]]; face(win, on(DOME, ...a, S), on(DOME, ...b, S), on(DOME, ...b, -0.75), on(DOME, ...a, -0.75), nor(DOME, (a[0] + b[0]) / 2, DOME.ze)) }
    if (hi) {
      for (let i = 0; i < 16; i++) { const a = (360 * i) / 16; for (let k = 0; k < 3; k++) { const r0 = 7.3 - k * 1.9, r1 = r0 - 1.9; batten(steel, on(DOME, a, zr(r0), S), on(DOME, a, zr(r1), S), nor(DOME, a, zr(r0)), 0.1, 0.18) } }
      for (const r of [5.6, 3.7, 1.7]) for (let i = 0; i < 24; i++) { const a = 15 * i; batten(steel, on(DOME, a, zr(r), S), on(DOME, a + 15, zr(r), S), nor(DOME, a, zr(r)), 0.1, 0.15) }
      // the hub, and the smoke flaps round it standing open
      skin(stone, DOME, [ring(0.95), ring(0.02)], 0.06); for (let i = 0; i < n; i++) { const a = (360 * i) / n, b = (360 * (i + 1)) / n; face(stone, on(DOME, a, zr(0.95), S), on(DOME, b, zr(0.95), S), on(DOME, b, zr(0.95), 0.06), on(DOME, a, zr(0.95), 0.06), nor({ ...DOME }, (a + b) / 2, DOME.ze)) }
      for (let i = 0; i < 12; i++) { const a = 30 * i + 15, w = 0.42, c = on(DOME, a, zr(2.1), S), e = on(DOME, a, zr(3.3), S), t: V3 = [Math.cos(a * D2R) * w, -Math.sin(a * D2R) * w, 0], h: V3 = [0, 0, 0.55]; const q = [sub(c, t), add(c, t), add(add(e, t), h), add(sub(e, t), h)] as [V3, V3, V3, V3]; face(steel, ...q, [0, 0, 1]); face(steel, ...q, [0, 0, -1]); for (const k of [-1, 1]) face(steel, add(c, t, k), add(e, t, k), add(add(e, t, k), h), add(c, t, k), t.map((x) => x * k) as V3); face(steel, sub(e, t), add(e, t), add(add(e, t), h), add(sub(e, t), h), sub(e, c)) }
    }
  }
  // door and window in the outer shell on the corner
  for (const [f0, f1, z0, z1, n] of [[88.5, 98.5, FOOT, 4.8, 6], [109, 111.6, 2.6, 5.4, 1], [74.4, 79.4, 0.7, 5.2, 2]] as number[][]) {
    const q = (z: number, a = f0, b = f1) => Array.from({ length: 4 }, (_, i) => [QIBLA + a + ((b - a) * i) / 3, z] as P2)
    skin(win, OUTER, Array.from({ length: 5 }, (_, i) => q(z0 + ((z1 - z0) * i) / 4)), 0.08)
    if (!hi) { for (let i = 0; i < 3; i++) face(win, on(OUTER, q(z1)[i][0], z1), on(OUTER, q(z1)[i + 1][0], z1), on(OUTER, q(z1)[i + 1][0], z1, 0.08), on(OUTER, q(z1)[i][0], z1, 0.08), [0, 0, 1]); continue }
    for (let i = 0; i <= n; i++) { const f = QIBLA + f0 + ((f1 - f0) * i) / n, e = i === 0 || i === n; batten(steel, on(OUTER, f, z0), on(OUTER, f, z1), nor(OUTER, f, 3), e ? 0.24 : 0.1, e ? 0.24 : 0.17, 0) }
    for (const z of [z1, ...(n > 2 ? [2.6] : [])]) for (let i = 0; i < 3; i++) batten(steel, on(OUTER, q(z)[i][0], z), on(OUTER, q(z)[i + 1][0], z), nor(OUTER, q(z)[i][0] + 1, z), 0.2, 0.22, 0)
  }

  // ================ the minarets: a sheet of concrete rolled up, its edge rising to a point
  const minaret = (x: number, y: number, tip: number, turn: number) => {
    const R = 1.27, n = hi ? 20 : 8, sweep = 220, W = 0.16
    const at = (t: number, r: number): P2 => { const a = (tip + turn * sweep * t) * D2R; return [x + r * Math.sin(a), y + r * Math.cos(a)] }
    const ro = (t: number) => R + 0.3 * Math.max(0, 1 - t * 9), top = (t: number) => 53.2 - 10 * t ** 2.2
    const nn = (t: number, s = 1): V3 => { const a = (tip + turn * sweep * t) * D2R; return [s * Math.sin(a), s * Math.cos(a), 0] }
    const tt = Array.from({ length: n + 1 }, (_, i) => i / n), floorZ = 42.6
    const levels = [FOOT, 0]
    net(stone, levels.map((k, i) => tt.map((t) => [...at(t, ro(t)), i ? top(t) : FOOT] as V3)), levels.map(() => tt.map((t) => nn(t))))
    net(stone, levels.map((k, i) => tt.map((t) => [...at(t, ro(t) - W), i ? top(t) : floorZ] as V3)), levels.map(() => tt.map((t) => nn(t, -1))))
    for (let i = 0; i < n; i++) face(stone, [...at(tt[i], ro(tt[i])), top(tt[i])], [...at(tt[i + 1], ro(tt[i + 1])), top(tt[i + 1])], [...at(tt[i + 1], ro(tt[i + 1]) - W), top(tt[i + 1])], [...at(tt[i], ro(tt[i]) - W), top(tt[i])], [0, 0, 1])
    // the two edges and the recessed flat side between them
    const e0 = at(0, ro(0)), i0 = at(0, 0.8), e1 = at(1, R), i1 = at(1, 0.8), out = nn(0.5 + 180 / sweep)
    for (const [a, b, z, o] of [[e0, i0, top(0), at(1 + 30 / sweep, 1)], [e1, i1, top(1), at(1 + 30 / sweep, 1)]] as [P2, P2, number, P2][]) { face(stone, [...a, FOOT], [...b, FOOT], [...b, z], [...a, z], [o[0] - a[0], o[1] - a[1], 0]); face(stone, [...a, floorZ], [...b, floorZ], [...b, z], [...a, z], [a[0] - o[0], a[1] - o[1], 0]) }
    face(stone, [...i0, FOOT], [...i1, FOOT], [...i1, floorZ], [...i0, floorZ], [-out[0] * -1, -out[1] * -1, 0])
    face(stone, [...i0, top(0)], [...at(0, ro(0) - W), top(0)], [...at(0, ro(0) - W), top(0) - 0.01], [...i0, top(0) - 0.01], [0, 0, 1])
    for (let i = 0; i < n; i++) face(stone, [x, y, floorZ], [...at(tt[i], ro(tt[i]) - W), floorZ], [...at(tt[i + 1], ro(tt[i + 1]) - W), floorZ], [x, y, floorZ], [0, 0, 1])
    face(stone, [x, y, floorZ], [...i1, floorZ], [...i0, floorZ], [x, y, floorZ], [0, 0, 1])
    // two gilt rings on short arms
    const k = hi ? 32 : 10
    for (const z of [35, 41.2]) {
      const p = (i: number, r: number, h: number): V3 => { const a = (2 * Math.PI * i) / k; return [x + r * Math.sin(a), y + r * Math.cos(a), z + h] }, r0 = 1.68, r1 = 1.96, h = 0.2
      for (let i = 0; i < k; i++) { const o = p(i + 0.5, 1, 0), d: V3 = [o[0] - x, o[1] - y, 0]
        face(gold, p(i, r1, -h), p(i + 1, r1, -h), p(i + 1, r1, h), p(i, r1, h), d); face(gold, p(i, r0, -h), p(i + 1, r0, -h), p(i + 1, r0, h), p(i, r0, h), [-d[0], -d[1], 0])
        face(gold, p(i, r0, h), p(i + 1, r0, h), p(i + 1, r1, h), p(i, r1, h), [0, 0, 1]); face(gold, p(i, r0, -h), p(i + 1, r0, -h), p(i + 1, r1, -h), p(i, r1, -h), [0, 0, -1]) }
      for (const t of [0.12, 0.37, 0.62, 0.87]) { const a = at(t, R - 0.1), b = at(t, 1.75); batten(steel, [...a, z - 0.07], [...b, z - 0.07], [0, 0, 1], 0.14, 0.14, 0); face(steel, ...([[-1, a], [1, a], [1, b], [-1, b]].map(([s, q]) => { const d = nn(t); return [(q as P2)[0] + d[1] * 0.07 * (s as number), (q as P2)[1] - d[0] * 0.07 * (s as number), z - 0.07] as V3 }) as [V3, V3, V3, V3]), [0, 0, -1]) }
    }
    // crescent on a rod over the point
    const c = at(0, ro(0) - W / 2), z0 = top(0), u: V3 = [Math.cos(0.65), -Math.sin(0.65), 0], v: V3 = [Math.sin(0.65), Math.cos(0.65), 0]
    const slab = (q: P2[]) => { for (const s of [1, -1]) for (const [a, b, d] of ears(q)) { const V = (s > 0 ? [a, d, b] : [a, b, d]).map((i) => add([c[0] + u[0] * q[i][0], c[1] + u[1] * q[i][0], z0 + q[i][1]], v, s * 0.07)) as [V3, V3, V3]; gold.tri(...V, undefined, undefined, undefined, [v, v, v].map((w) => w.map((e) => e * s) as V3)) }
      q.forEach((a, i) => { const b = q[(i + 1) % q.length], P = (w: P2, s: number) => add([c[0] + u[0] * w[0], c[1] + u[1] * w[0], z0 + w[1]], v, s * 0.07); gold.quad(P(b, 1), P(b, -1), P(a, -1), P(a, 1)) }) }
    slab([[-0.07, -0.05], [0.07, -0.05], [0.07, 1], [-0.07, 1]])
    const m = hi ? 12 : 5, arc = (r: number, o: number, rev: boolean) => Array.from({ length: m + 1 }, (_, i) => { const a = -Math.PI / 2 + ((rev ? m - i : i) / m * 2 - 1) * 2.45; return [r * Math.cos(a), 1.5 + o + r * Math.sin(a)] as P2 })
    slab([...arc(0.5, 0, false), ...arc(0.39, 0.09, true)])
  }
  minaret(-19.6, -40.3, 20, -1); minaret(11.4, -2.8, 234, 1)

  // ================ the wings: slots from floor to eaves between concrete fins
  /** A wall with a row of upright slots, the windows set back in them. */
  const slots = (f: Surf, s0: number, s1: number, z0: number, z1: number, row: { a: number; b: number; w: number; pitch: number; t0: number; t1: number; bars?: number[] }[]) => {
    let s = s0
    for (const r of row) {
      const n = Math.max(1, Math.floor((r.b - r.a - r.w) / r.pitch + 0.01) + 1), a = r.a + (r.b - r.a - ((n - 1) * r.pitch + r.w)) / 2, D = -0.45, b = a + (n - 1) * r.pitch + r.w
      rect(stone, f, s, a, z0, z1); rect(stone, f, a, b, r.t1, z1); if (r.t0 > z0) rect(stone, f, a, b, z0, r.t0)
      for (let i = 0; i < n; i++) {
        const u = a + i * r.pitch, v = u + r.w
        if (i < n - 1) rect(stone, f, v, u + r.pitch, r.t0, r.t1)
        rect(win, f, u, v, r.t0, r.t1, D)
        stone.quad(f(u, r.t0, 0), f(u, r.t0, D), f(u, r.t1, D), f(u, r.t1, 0)); stone.quad(f(v, r.t0, D), f(v, r.t0, 0), f(v, r.t1, 0), f(v, r.t1, D))
        stone.quad(f(u, r.t1, D), f(v, r.t1, D), f(v, r.t1, 0), f(u, r.t1, 0)); if (r.t0 > FOOT) stone.quad(f(u, r.t0, 0), f(v, r.t0, 0), f(v, r.t0, D), f(u, r.t0, D))
        if (hi) for (const t of r.bars ?? []) if (t > r.t0 + 0.3 && t < r.t1 - 0.3) bar(wood, f, u, v, t - 0.16, t + 0.16, D, D + 0.2, 'lr')
      }
      s = b
    }
    rect(stone, f, s, s1, z0, z1)
  }
  const EAVE = 17.3, ROOF = 16.5, storeys = [2.9, 6, 9.2, 12.3], floors = [2.7, 4.9, 6.2, 8.5, 9.8, 12.1, 13.4]
  /** Parapet round a roof: its inner face, its top, and the roof surface. */
  const roof = (q: P2[]) => {
    const n = q.length, w = 0.4
    const N = q.map((a, i) => { const b = q[(i + 1) % n], l = len2(a, b); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] as P2 })
    const inn = q.map((a, i) => { const m = N[(i + n - 1) % n], k = N[i], h = 1 + m[0] * k[0] + m[1] * k[1]; return [a[0] + ((m[0] + k[0]) * w) / h, a[1] + ((m[1] + k[1]) * w) / h] as P2 })
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; stone.quad([...q[i], EAVE], [...q[j], EAVE], [...inn[j], EAVE], [...inn[i], EAVE]); stone.quad([...inn[j], ROOF], [...inn[i], ROOF], [...inn[i], EAVE], [...inn[j], EAVE]) }
    poly(floor, (s, t, d) => [s, t, ROOF + d], inn)
  }
  // west wing, a long wedge
  const W: P2[] = [[-45.7, -34.8], [-43.5, -36.6], [8.1, 26.4], [-6.5, 38.3]], wl = (a: P2, b: P2) => len2(a, b)
  slots(wall(W[0], W[1]), 0, wl(W[0], W[1]), FOOT, EAVE, [{ a: 1.5, b: 2.35, w: 0.8, pitch: 2, t0: 1, t1: 15, bars: floors }])
  slots(wall(W[1], W[2]), 0, wl(W[1], W[2]), FOOT, EAVE, [{ a: 0.7, b: 12.8, w: 0.95, pitch: 1.45, t0: FOOT, t1: 15, bars: storeys }, { a: 13.2, b: 79, w: 0.95, pitch: 1.45, t0: COURT + 0.1, t1: 15, bars: storeys }])
  slots(wall(W[2], W[3]), 0, wl(W[2], W[3]), FOOT, EAVE, [{ a: 3, b: 16, w: 0.8, pitch: 2.9, t0: 0.4, t1: 15, bars: floors }])
  slots(wall(W[3], W[0]), 0, wl(W[3], W[0]), FOOT, EAVE, [{ a: 1.5, b: wl(W[3], W[0]) - 1.6, w: 0.75, pitch: 1.45, t0: FOOT, t1: 15, bars: storeys }])
  roof(W)
  // the hall between the wings, with its field of roof lights
  const H: P2[] = [[1.2, 10.4], [9.1, 4.1], [19.6, 16.9], [11.8, 23.3]]
  slots(wall(H[0], H[1]), 0, wl(H[0], H[1]), COURT - 0.5, EAVE, [{ a: 8, b: 9, w: 0.9, pitch: 2, t0: 11.5, t1: 15 }]); slots(wall(H[1], H[2]), 0, wl(H[1], H[2]), COURT - 0.5, EAVE, []); rect(stone, wall(H[2], H[3]), 0, wl(H[2], H[3]), FOOT, EAVE); rect(stone, wall(H[3], H[0]), 0, wl(H[3], H[0]), COURT - 0.5, EAVE); roof(H)
  { const o: P2 = [(H[0][0] + H[2][0]) / 2, (H[0][1] + H[2][1]) / 2], u: P2 = [0.782, -0.624], v: P2 = [0.634, 0.773], f: Surf = (s, t, d) => [o[0] + u[0] * s + v[0] * t, o[1] + u[1] * s + v[1] * t, ROOF + d]
    bar(stone, f, -2.9, 2.9, -6.2, 6.2, 0, 0.45); if (hi) for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const a = s * 1.35, t = -4.8 + k * 2.4; bar(win, f, a - 1.05, a + 1.05, t - 0.95, t + 0.95, 0.45, 0.62) } else bar(win, f, -2.4, 2.4, -5.7, 5.7, 0.45, 0.6) }
  // east wing with its terrace cut in from the court
  const E: P2[] = [[12.8, 1], [34.1, -16.4], [44.6, -3.5], [23.4, 13.8]], ep = (s: number, t: number): P2 => { const u = s / len2(E[0], E[1]), v = t / 16.6; return [0, 1].map((k) => (E[0][k] * (1 - u) + E[1][k] * u) * (1 - v) + (E[3][k] * (1 - u) + E[2][k] * u) * v) as P2 }
  const eL = wl(E[0], E[1]), TER = 13.1, ta = 9.6, tb = 17.4, td = 9.1, ef = wall(E[0], E[1])
  slots(ef, 0, ta, FOOT, EAVE, [{ a: 1, b: ta - 0.6, w: 0.75, pitch: 1.45, t0: COURT + 0.1, t1: 15, bars: floors }]); slots(ef, ta, tb, FOOT, TER + 1, [{ a: ta + 0.4, b: 15.4, w: 0.75, pitch: 1.45, t0: COURT + 0.1, t1: 12, bars: floors }])
  slots(ef, tb, eL, FOOT, EAVE, [{ a: tb + 0.9, b: tb + 3.6, w: 0.75, pitch: 1.75, t0: 5.6, t1: 14.6, bars: floors }])
  { const s0 = tb + 1, D = 0.12; bar(wood, ef, s0, s0 + 2.4, 2.9, 5.2, 0, D); if (hi) { rect(win, ef, s0 + 1.05, s0 + 1.95, 3, 5, D + 0.07); bar(wood, ef, s0 + 0.9, s0 + 1.05, 2.9, 5.2, D, D + 0.2); bar(wood, ef, s0 + 1.95, s0 + 2.1, 2.9, 5.2, D, D + 0.2); bar(wood, ef, s0 + 1.05, s0 + 1.95, 5, 5.2, D, D + 0.2, 'lr') } }
  slots(wall(E[1], E[2]), 0, wl(E[1], E[2]), FOOT, EAVE, [{ a: 5.2, b: 16.2, w: 0.75, pitch: 1.45, t0: FOOT, t1: 14.9, bars: floors }])
  slots(wall(E[2], E[3]), 0, wl(E[2], E[3]), FOOT, EAVE, [{ a: 2, b: 25.3, w: 0.8, pitch: 2.9, t0: 0.4, t1: 15, bars: floors }])
  slots(wall(E[3], E[0]), 0, wl(E[3], E[0]), FOOT, EAVE, [{ a: 3, b: 14, w: 0.8, pitch: 2.9, t0: COURT + 0.1, t1: 15, bars: floors }])
  { // its roof goes round the terrace
    const eD = 16.6, w = 0.4, P = (s: number, t: number, z: number): V3 => [...ep(s, t), z], flatE = (p: Part, a: number, b: number, c: number, d: number, z: number) => p.quad(P(a, c, z), P(b, c, z), P(b, d, z), P(a, d, z))
    const ring: P2[] = [[0, 0], [ta, 0], [ta, td], [tb, td], [tb, 0], [eL, 0], [eL, eD], [0, eD]], n = ring.length
    const inn: P2[] = [[w, w], [ta - w, w], [ta - w, td + w], [tb + w, td + w], [tb + w, w], [eL - w, w], [eL - w, eD - w], [w, eD - w]]
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; stone.quad(P(...ring[i], EAVE), P(...ring[j], EAVE), P(...inn[j], EAVE), P(...inn[i], EAVE)); stone.quad(P(...inn[j], ROOF), P(...inn[i], ROOF), P(...inn[i], EAVE), P(...inn[j], EAVE)) }
    poly(floor, (s, t, d) => P(s, t, ROOF + d), inn)
    for (const [a, b] of [[ring[1], ring[2]], [ring[2], ring[3]], [ring[3], ring[4]]] as [P2, P2][]) { const f = wall(ep(...a), ep(...b)), l = len2(ep(...a), ep(...b)); slots(f, 0, l, TER, EAVE, l > 8.5 ? [{ a: 1, b: l - 1, w: 1.65, pitch: 2.4, t0: TER, t1: 15.6 }] : [{ a: 1, b: l - 1, w: 1.65, pitch: 2.2, t0: TER, t1: 15.6 }]) }
    flatE(floor, ta, tb, 0.4, td, TER); flatE(stone, ta, tb, 0, 0.4, TER + 1); stone.quad(P(tb, 0.4, TER), P(ta, 0.4, TER), P(ta, 0.4, TER + 1), P(tb, 0.4, TER + 1))
    if (hi) bar(stone, (s, t, d) => P(s, t, ROOF + d), 19.2, 24.2, 5, 7.4, 0, 1.5)
    if (hi) for (const [a, b, c, d, h] of [[4, 9, 9.6, 11, 1.7], [2.2, 4, 4.2, 9.2, 1.4], [21, 22.4, 9.5, 14.6, 1.3], [24, 25.2, 10, 14.8, 1]]) bar(stone, (s, t, e) => P(s, t, ROOF + e), a, b, c, d, 0, h)
  }
  // plant on the west wing's roof, and its round glass lantern
  const wf = (() => { const l = wl(W[1], W[2]), u: P2 = [(W[2][0] - W[1][0]) / l, (W[2][1] - W[1][1]) / l]; return ((s, t, d) => [W[1][0] + u[0] * s - u[1] * t, W[1][1] + u[1] * s + u[0] * t, ROOF + d]) as Surf })()
  for (const [a, b, c, d, h] of hi ? [[13, 18, 1.6, 4.6, 1.4], [21, 25.5, 1.4, 3, 1.6], [28, 29.5, 1.2, 5, 1.2], [38, 47, 1.2, 4, 1.7], [49, 53, 2, 4.4, 1.5], [55, 59, 1.4, 3.2, 1.3], [66, 70, 8, 10, 1.2]] : [[13, 18, 1.6, 4.6, 1.4], [38, 47, 1.2, 4, 1.7]]) bar(stone, wf, a, b, c, d, 0, h)
  { const [x, y] = [-26.4, -3.6], n = hi ? 20 : 8, r = 2.6, v = (i: number, q: number, z: number): V3 => { const a = (2 * Math.PI * i) / n; return [x + q * Math.cos(a), y + q * Math.sin(a), z] }
    for (let i = 0; i < n; i++) { stone.quad(v(i, r, ROOF), v(i + 1, r, ROOF), v(i + 1, r, 17.7), v(i, r, 17.7)); win.quad(v(i, r, 17.7), v(i + 1, r, 17.7), v(i + 1, 1.3, 18.7), v(i, 1.3, 18.7)); win.tri(v(i, 1.3, 18.7), v(i + 1, 1.3, 18.7), [x, y, 19]) } }
  // the round sign on the street corner
  if (hi) { const f = wall(E[1], E[2]), n = 20, q = Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return [2.6 + 0.8 * Math.cos(a), 14.5 + 0.8 * Math.sin(a)] as P2 }); poly(wood, f, q, 0.14); q.forEach((a, i) => { const b = q[(i + 1) % n]; wood.quad(f(...a, 0), f(...b, 0), f(...b, 0.14), f(...a, 0.14)) }) }

  // ================ the raised court, its stairs and doors
  const court: P2[] = [[-33.4, -24.2], [-28.2, -28.2], [-22.6, -21.4], [-17.6, -25.4], [-18.3, -29], [-18.4, -32.8], [-17.8, -36.4], [-8, -36.6], [2, -30], [8, -17], [14, -10], [22.4, -11.7], [24.7, -8.8], [12.8, 1], [23.4, 13.8], [8.1, 26.4]]
  poly(floor, (s, t, d) => [s, t, COURT + d], court)
  const low = (a: P2, b: P2, z0 = FOOT, z1 = COURT) => rect(stone, wall(a, b), 0, len2(a, b), z0, z1)
  low([-17.8, -36.4], [-11.5, -36.52]);  low([23.4, 13.8], [8.1, 26.4], FOOT, COURT); low([-28.2, -28.2], [-22.6, -21.4]); low([-22.6, -21.4], [-17.6, -25.4]); low([22.4, -11.7], [24.7, -8.8])
  const arcWall: P2[] = [[-17.6, -25.4], [-18.3, -29], [-18.4, -32.8], [-17.8, -36.4]]
  for (let i = 0; i < 3; i++) low(arcWall[i], arcWall[i + 1])
  { // the portal under the court
    const a: P2 = [-33.4, -24.2], b: P2 = [-28.2, -28.2], f = wall(a, b), l = len2(a, b); rect(stone, f, 0, l, 5, COURT); rect(stone, f, 0, 0.5, FOOT, 5); rect(stone, f, l - 0.5, l, FOOT, 5)
    rect(win, f, 0.5, l - 0.5, FOOT, 5, -0.5); rect(stone, f, 0.5, l - 0.5, 4.999, 5); stone.quad(f(0.5, 5, -0.5), f(l - 0.5, 5, -0.5), f(l - 0.5, 5, 0), f(0.5, 5, 0)); stone.quad(f(0.5, FOOT, 0), f(0.5, FOOT, -0.5), f(0.5, 5, -0.5), f(0.5, 5, 0)); stone.quad(f(l - 0.5, FOOT, -0.5), f(l - 0.5, FOOT, 0), f(l - 0.5, 5, 0), f(l - 0.5, 5, -0.5))
    // two leaves of studded timber standing open
    for (const s of [0.62, l - 0.62]) { bar(wood, f, s - 0.12, s + 0.12, FOOT, 4.7, -0.5, 1.6, '', '') }
    if (hi) { for (let i = 1; i < 4; i++) bar(steel, f, 0.9 + ((l - 1.8) * i) / 4 - 0.05, 0.9 + ((l - 1.8) * i) / 4 + 0.05, FOOT, 5, -0.5, -0.38); bar(steel, f, 0.9, l - 0.9, 3.1, 3.25, -0.5, -0.36, 'lr') }
  }
  /** Steps between two edges, from the foot to the top; `plan` gives [share of the way, height]. */
  const flight = (L: P2[], R: P2[], n: number, z: (t: number) => number) => {
    const pt = (q: P2[], t: number): P2 => { const k = q.map((_, i) => i / (q.length - 1)); return [along(k.map((x, i) => [x, q[i][0]] as P2), t), along(k.map((x, i) => [x, q[i][1]] as P2), t)] }
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, h = z(t1), h0 = i ? z(t0) : FOOT, a = pt(L, t0), b = pt(R, t0), c = pt(R, t1), d = pt(L, t1)
      floor.quad([...a, h], [...b, h], [...c, h], [...d, h]); if (h - h0 > 0.001) face(floor, [...a, h0], [...b, h0], [...b, h], [...a, h], [a[0] - d[0], a[1] - d[1], 0])
      face(stone, [...a, FOOT], [...d, FOOT], [...d, h], [...a, h], [a[0] - b[0], a[1] - b[1], 0]); face(stone, [...b, FOOT], [...c, FOOT], [...c, h], [...b, h], [b[0] - a[0], b[1] - a[1], 0])
    }
    return pt
  }
  const mainL: P2[] = [[-38.3, -40.6], [-34.6, -36], [-31.3, -32], [-28.2, -28.2], [-22.6, -21.4]], mainR: P2[] = [[-15.6, -42.8], [-17, -39.5], [-18, -35.6], [-18.35, -31], [-17.6, -25.4]], zm = (t: number) => 0.2 + (COURT - 0.2) * t
  const pm = flight(mainL, mainR, hi ? 24 : 7, zm)
  const eastL: P2[] = [[28.6, -21.8], [26, -17.4], [22.4, -11.7]], eastR: P2[] = [[33.7, -16.1], [30, -13.1], [24.7, -8.8]], ze = (t: number) => (t < 0.4 ? 0.05 + (2.85 * t) / 0.4 : t < 0.6 ? 2.9 : 2.9 + ((COURT - 2.9) * (t - 0.6)) / 0.4)
  flight(eastL, eastR, hi ? 20 : 6, ze)
  if (hi) {
    /** A handrail on posts over a line of points. */
    const rail = (q: V3[], posts: number, H = 1.05) => {
      for (let i = 0; i + 1 < q.length; i++) { const a = q[i], b = q[i + 1], l = Math.hypot(...sub(b, a)), n = Math.max(1, Math.round(l / posts)), t = unit(sub(b, a)), up: V3 = unit(sub([0, 0, 1], [t[0] * t[2], t[1] * t[2], t[2] * t[2]]))
        for (const h of [H, H * 0.5]) { const A = add(a, [0, 0, h]), B = add(b, [0, 0, h]); batten(steel, A, B, up, 0.07, 0.04, 0.04); const s = unit(cross(up, t)); face(steel, ...([[A, 1], [A, -1], [B, -1], [B, 1]].map(([o, k]) => add(add(o as V3, s, 0.035 * (k as number)), up, -0.04)) as [V3, V3, V3, V3]), [-up[0], -up[1], -up[2]]) }
        for (let k = i ? 1 : 0; k <= n; k++) { const o = mix(a, b, k / n), e = 0.035; steel.quad(add(o, [-e, -e, H]), add(o, [e, -e, H]), add(o, [e, e, H]), add(o, [-e, e, H])); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = add(o, [x * e, y * e, 0]), w: V3 = [-y * e, x * e, 0]; face(steel, add(sub(c, w), [0, 0, -0.25]), add(add(c, w), [0, 0, -0.25]), add(add(c, w), [0, 0, H]), add(sub(c, w), [0, 0, H]), [x, y, 0]) } }
      }
    }
    const lift = (q: P2[]) => q.map((p) => [...p, COURT] as V3)
    rail(lift([[-33, -24.6], [-28.3, -28], [-22.8, -21.5]]), 1.5); rail(lift(arcWall.map(([x, y]) => [x + 0.15, y] as P2)), 1.5)
    for (const t of [0.02, 0.34, 0.67]) { const line = Array.from({ length: 5 }, (_, i) => { const k = 0.06 + i * 0.22, a = pm(mainL, k), b = pm(mainR, k); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, zm(k)] as V3 }); rail(line, 2) }
    rail([0.02, 0.4, 0.6, 0.98].map((t) => { const p = pm(eastR, t); return [p[0] - 0.3, p[1] - 0.4, ze(t)] as V3 }), 2)
    // the oriel that looks out between the east wing and the outermost shell
    { const f = ef, s0 = tb - 1.5; bar(steel, f, s0, s0 + 2.2, 8.4, 11.6, 0, 1.6); bar(win, f, s0 + 0.2, s0 + 2, 8.7, 11.3, 1.6, 1.69, '') }
  }
  { // the fountain: a pool and a curved leaf of concrete over it
    const x = 1.6, y = 1.8, n = hi ? 24 : 8, v = (i: number, r: number, z: number): V3 => { const a = (2 * Math.PI * i) / n; return [x + r * Math.cos(a), y + r * Math.sin(a), z] }
    for (let i = 0; i < n; i++) { stone.quad(v(i, 3.9, COURT), v(i + 1, 3.9, COURT), v(i + 1, 3.9, COURT + 0.5), v(i, 3.9, COURT + 0.5)); stone.quad(v(i, 3.9, COURT + 0.5), v(i + 1, 3.9, COURT + 0.5), v(i + 1, 3.5, COURT + 0.5), v(i, 3.5, COURT + 0.5)); stone.quad(v(i + 1, 3.5, COURT + 0.2), v(i, 3.5, COURT + 0.2), v(i, 3.5, COURT + 0.5), v(i + 1, 3.5, COURT + 0.5)); win.tri(v(i, 3.5, COURT + 0.2), v(i + 1, 3.5, COURT + 0.2), [x, y, COURT + 0.2]) }
    const m = hi ? 8 : 4, k = hi ? 8 : 4, leaf = (r: number, s: number) => { const P: V3[][] = [], N: V3[][] = []; for (let i = 0; i <= k; i++) { const e = (i / k) * 1.45, R = r * Math.cos(e * 0.92), row: V3[] = [], nr: V3[] = []; for (let j = 0; j <= m; j++) { const a = (145 + (j / m - 0.5) * 170) * D2R; row.push([x - 1.4 + R * Math.cos(a), y + 1 + R * Math.sin(a), COURT + 0.2 + 4 * Math.sin(e)]); nr.push(unit([s * Math.cos(a) * Math.cos(e), s * Math.sin(a) * Math.cos(e), s * Math.sin(e) * 0.6])) } P.push(row); N.push(nr) } return [P, N] as const }
    const A = leaf(2, 1), B = leaf(1.84, -1); net(stone, A[0].map((r) => [...r]), A[1].map((r) => [...r])); net(stone, B[0].map((r) => [...r]), B[1].map((r) => [...r]))
    for (let i = 0; i < k; i++) for (const j of [0, m]) { const d = sub(A[0][i][j], A[0][i][j ? m - 1 : 1]); face(stone, A[0][i][j], A[0][i + 1][j], B[0][i + 1][j], B[0][i][j], d) }
    for (let j = 0; j < m; j++) face(stone, A[0][k][j], A[0][k][j + 1], B[0][k][j + 1], B[0][k][j], [0, 0, 1])
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: stone, material: finish('ditib-concrete', 0xcfc4ad) },
    { part: win, material: { ...PALETTE.window, color: 0x4a5d60 } },
    { part: steel, material: finish('ditib-steel', 0x565e62, 0.6) },
    { part: gold, material: finish('ditib-gilt', 0xc9a24b, 0.45) },
    { part: wood, material: finish('ditib-timber', 0x935c33) },
    { part: floor, material: finish('ditib-paving', 0xb0a48f) },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= FOOT
  return parts
}

for (const hi of [false, true]) {
  const parts = build(hi), title = 'DITIB-Zentralmoschee, Köln'
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0), bytes = writeGlb(title, parts).length
  if (!process.env.OPEN) closeUp(parts, roomFor(tris, hi ? 38000 : 6200, bytes, hi ? 1.43e6 : 239e3))
  const out = writeGlb(title, parts), n = parts.reduce((n, { part }) => n + part.triangles, 0)
  await Bun.write(`${import.meta.dir}/../models/${ID}${hi ? '.detail' : ''}.glb`, out)
  console.log(`${hi ? 'detail' : 'low'}: ${tris} triangles, ${n} closed, ${(out.length / 1000).toFixed(0)} KB`)
}
