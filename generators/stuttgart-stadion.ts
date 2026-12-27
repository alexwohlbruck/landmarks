/**
 * MHPArena (Neckarstadion), Stuttgart: a football ground of 1933 whose stands
 * lie under a ring of white membrane, hung between two steel compression rings
 * on forty leaning columns and a cable ring round the opening (roof 1993, second
 * ring over the pitch 2011; main stand rebuilt 2022-2024).
 *
 * Frame: x along the long axis towards azimuth 129.2 (Untertuerkheimer Kurve and
 * the SCHARRena hall), y towards 39.2 (Gegentribuene), main stand at -y; the
 * catalog's bearing is 39.2. Metres; anchor 48.792246, 9.232076.
 *
 * Measured:
 *  - Roof: every ring node, column axis, cable axis and the fabric's surface from
 *    DOM1 and DOP20, LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *    Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de. The forty axes
 *    are symmetric to both plan axes; heights are smooth functions of the axis,
 *    0.05-0.15 m off the survey (upper ring 49 m over the pitch at the main stand,
 *    41 opposite, 30 at the ends). OSM notes 47.1 and 38.5 m over the street.
 *  - Plan of stands, concourse, SCHARRena and business centre: OpenStreetMap
 *    contributors (ODbL), relation/9207449 and its parts; heights of the hall and
 *    the business centre: DOM1.
 *  - Seating profile of three sides, seat letters, gangways: a photo whose camera
 *    was solved from the pitch's lines (about 0.5 m).
 *
 * Photos (all https://commons.wikimedia.org/wiki/File:<title>):
 *  Arne Mueseler, "Stuttgart stadium.jpg", CC BY-SA 3.0 de (aerial, May 2022)
 *  Vincenzo.togni, "The MHP Arena and the renovated main stand of the stadium
 *    during a group match of the 2024 European Championship.jpg", CC BY 4.0
 *  Mpel24, "Stuttgart - Slovenija in Danska Euro 2024 match1.jpg", "... match3.jpg",
 *    "... Euro 2024.jpg", CC BY-SA 4.0
 *  RudolfSimon, "Mercedes-Benz Arena - Blick aus der Untertuerkheimer Kurve zur
 *    Cannstatter Kurve.jpg" (2018), "... Cannstatter Kurve zur Gegengerade.jpg"
 *    (2015), CC BY-SA 3.0
 *  Michael Barera, "Stuttgart Jul 2012 02/03/04/05 (Mercedes-Benz Arena).JPG", CC BY-SA 4.0
 *  Maxx1972, "MBArena.JPG", CC BY-SA 3.0; qwesy qwesy, "Mercedes-Benz Arena,
 *    Stuttgart - panoramio.jpg", CC BY 3.0; Florian K (uploader), "Gottlieb-Daimler-Stadion mit
 *    WM-Zeichen.JPG", CC BY-SA 3.0 (business centre)
 *  Zinnmann, "20181103 MB-Arena.jpg", CC BY-SA 3.0 (the roof lit at night)
 *
 * Estimated, simplified, and doubts:
 *  - No free photo shows the main stand's outside after the rebuild. Its section
 *    (upper tier to 27.6 m) and glazed back are inferred from 2012 photos and OSM.
 *  - Concourse storeys and their glazing, stair towers (places from the aerial),
 *    video walls, cable crosses and the light gantry are read by eye. Rows are
 *    fewer and deeper than real; aisles stand one to a roof axis.
 *  - The pitch is a slab as in ./rostock-ostseestadion.ts (the repo owner asked for
 *    it there), because the hole in the roof would show bare ground otherwise. Its
 *    surface, the survey's lowest point, lies about 2 m under the streets.
 *  - "STUTTGART" is spelt plainly; the real letters join the two Ts.
 *  - Left out: the sponsor's names on the ring (the photos show the old one),
 *    crests, boards, the deck along the hall to the north-east, the covered bridge
 *    to the south-west, fences.
 *  - The two kiosk canopies beside the business centre follow OSM's outline; no
 *    photo shows them, so their height (5.8 m over the pitch) is assumed.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, sub, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'

type P2 = [number, number]

// ---- frame ---------------------------------------------------------------------
// x along the long axis (towards azimuth 129.2, the Untertuerkheim end), y across it
// (towards 39.2, the Gegentribuene); the main stand is at -y. Heights are measured
// from the pitch, which lies LIFT above y = 0.
const LIFT = 0.3
/** Forty roof axes, ten to a quarter: axis 0 next to the short axis, 9 next to the long one. */
const full = (q: P2[]): P2[] => {
  const m = (a: number, b: number, l: P2[]) => l.map(([x, y]) => [x * a, y * b] as P2), r = [...q].reverse()
  return [...r, ...m(-1, 1, q), ...m(-1, -1, r), ...m(1, -1, q)]
}
const RING = full([[10.2, 111.2], [30.7, 110.2], [51, 107], [70.8, 102], [90, 93.3], [107.3, 81.8], [121.3, 67], [133, 50], [140.8, 30.2], [144.3, 10]])
const EDGE = full([[9.7, 104.5], [29.7, 103.5], [49.5, 101], [69, 96.5], [87.5, 89], [104, 78], [117.8, 64], [129, 47.5], [136.5, 29.2], [140, 9.7]])
const TENS = full([[8, 54], [24, 53.5], [40, 52.5], [53.5, 48.5], [63.5, 44], [71.5, 38.3], [78, 31.5], [83.5, 23.5], [87.2, 14.2], [89, 5]])
const HOLE = full([[7.8, 43.8], [22, 42.8], [36.5, 40.3], [46.8, 36.8], [54.5, 33], [60.3, 28.5], [64.3, 22.8], [67, 16.8], [69, 10.8], [69.8, 4]])
// stands: front wall, back of the lower tier, back of the upper tier, concourse
const FRONT = full([[7, 41.8], [21, 41.8], [35, 41.8], [49, 41.8], [60.5, 41.8], [64.6, 37.5], [64.6, 27], [64.6, 18], [64.6, 10.5], [64.6, 3.5]])
const MID = full([[9, 66], [27, 66], [45, 65.5], [61, 63], [75, 58], [85, 50], [90, 40], [92.5, 28.5], [94, 17], [94.5, 5.7]])
const BACK = full([[9.3, 91], [28.3, 90.3], [47.3, 88], [65.5, 84], [84, 77.5], [96, 65.5], [105.5, 52.5], [111, 38], [114.5, 23.5], [116, 7.8]])
const CONC = full([[10, 100.5], [30, 99.5], [48, 97.5], [68, 94], [86, 87], [102, 75.5], [114, 62], [123, 45.5], [128, 28], [130.4, 9.5]])
const HALL = full([[10, 100.5], [30, 99.5], [48, 97.5], [68, 94], [86, 87], [102, 75.5], [114, 62], [134.8, 49.5], [142.4, 31], [145.7, 10]])

const N = 40, w = (k: number) => ((k % N) + N) % N
const phi = (k: number) => (2 * Math.PI * (k + 0.5)) / N
/** Heights as measured in DOM1: a smooth function of the axis. */
const F = (c: number[], k: number) => { const p = phi(k); return c[0] + c[1] * Math.sin(p) + c[2] * Math.cos(2 * p) + c[3] * Math.sin(3 * p) + c[4] * Math.cos(4 * p) }
const ringZ = (k: number) => F([37.75, -4.81, -7.17, -0.77, 0.16], k)
const edgeZ = (k: number) => F([23.4, -4.65, -3.9, -0.7, 0.35], k)
const tensZ = (k: number) => F([30.9, -2.58, -0.95, -0.22, -0.3], k)
/** Fabric crown between two axes at steps from the outer edge to the tension ring, and how far the axis lies below it. */
const OUTER: [number, number[], number, number][] = [
  [0, [25, -4.65, -3.9, -0.7, 0.4], 1.7, 0], [0.08, [26.3, -4.57, -3.69, -0.7, 0.32], 2.6, 0.1], [0.2, [27.21, -4.29, -3.29, -0.57, 0.24], 2.4, 0.2],
  [0.35, [27.98, -3.94, -2.91, -0.47, 0.2], 2.12, 0.32], [0.5, [28.53, -3.6, -2.6, -0.37, 0.19], 1.87, 0.42], [0.65, [28.81, -3.25, -2.25, -0.3, 0.21], 1.7, 0.42],
  [0.8, [28.8, -2.9, -1.89, -0.24, 0.21], 1.42, 0.5], [1, [28.5, -2.5, -1.45, -0.17, 0.15], 1.2, 0.6],
]
const INNER: [number, number[], number, number][] = [
  [0, [28.2, -2.5, -1.45, -0.17, 0.15], 1.2, 0.6], [0.3, [29.45, -2.48, -0.3, -0.12, 0.1], 0.8, 0], [0.65, [29.88, -2.17, -0.36, -0.03, 0], 0.95, 0], [1, [29.4, -1.9, -0.3, -0.05, -0.1], 0.25, 0],
]
const table = (T: typeof OUTER, f: number, k: number): [number, number] => {
  let i = 0
  while (i < T.length - 2 && f > T[i + 1][0]) i++
  const a = T[i], b = T[i + 1], u = Math.max(0, (f - a[0]) / (b[0] - a[0])), g = (r: typeof a) => [F(r[1], k), r[2] - r[3] * Math.cos(2 * phi(k))]
  const p = g(a), q = g(b)
  return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]
}
const mix = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const at = (p: P2, z: number): V3 => [p[0], p[1], z + LIFT]
const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const UP: V3 = [0, 0, 1]

/** Fabric point in bay k (between axes k and k+1), s across the bay, f from the outer to the inner end. */
function fabric(T: typeof OUTER, A: P2[], B: P2[], k: number, s: number, f: number, sag: number): V3 {
  const g = T === OUTER ? f + 0.022 * 4 * s * (1 - s) * Math.max(0, 1 - f / 0.12) : f // the free edge is cut back between the axes
  const p = mix(mix(A[w(k)], B[w(k)], g), mix(A[w(k + 1)], B[w(k + 1)], g), s)
  const [crown, drop] = table(T, g, k + s)
  return at(p, crown + 6 * Math.min(0, f) - drop * 4 * (s - 0.5) ** 2 - sag * Math.abs(Math.sin(Math.PI * 7 * f)) * (T === OUTER ? 1 : 0))
}

// ---- drawing helpers -----------------------------------------------------------
/** Faces a polygon the way `n` points. */
function face(p: Part, ring: V3[], n: V3) {
  const c = cross(sub(ring[1], ring[0]), sub(ring[2], ring[0])), r = c[0] * n[0] + c[1] * n[1] + c[2] * n[2] < 0 ? [...ring].reverse() : ring
  if (r.length === 4) p.quad(r[0], r[1], r[2], r[3])
  else for (let i = 1; i + 1 < r.length; i++) p.tri(r[0], r[i], r[i + 1])
}
/** A smooth-shaded sheet over a grid; seen from the side where i to the right means j away. */
function sheet(p: Part, g: V3[][], flip = false) {
  const I = g.length - 1, J = g[0].length - 1
  const nn = g.map((row, i) => row.map((_, j) => { const n = unit(cross(sub(g[Math.min(I, i + 1)][j], g[Math.max(0, i - 1)][j]), sub(g[i][Math.min(J, j + 1)], g[i][Math.max(0, j - 1)]))); return (flip ? [-n[0], -n[1], -n[2]] : n) as V3 }))
  const t = (a: number[], b: number[], c: number[]) => { const q = flip ? [a, c, b] : [a, b, c]; p.tri(g[q[0][0]][q[0][1]], g[q[1][0]][q[1][1]], g[q[2][0]][q[2][1]], undefined, undefined, undefined, q.map((v: number[]) => nn[v[0]][v[1]])) }
  for (let i = 0; i < I; i++) for (let j = 0; j < J; j++) { t([i, j], [i + 1, j], [i + 1, j + 1]); t([i, j], [i + 1, j + 1], [i, j + 1]) }
}
/** A box beam from a to b; `side` is the direction of its width. */
function beam(p: Part, a: V3, b: V3, wd: number, ht: number, ends = false, side?: V3) {
  const d = unit(sub(b, a)), s = side ?? unit(cross(d, Math.abs(d[2]) > 0.95 ? [1, 0, 0] : UP)), u = unit(cross(s, d))
  const c = (o: V3, i: number, j: number): V3 => add(add(o, s, (i * wd) / 2), u, (j * ht) / 2)
  const q: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  q.forEach(([i, j], k) => { const [m, n] = q[(k + 1) % 4]; face(p, [c(a, i, j), c(a, m, n), c(b, m, n), c(b, i, j)], add([s[0] * (i + m), s[1] * (i + m), s[2] * (i + m)], u, j + n)) })
  if (ends) for (const [o, e] of [[a, -1], [b, 1]] as [V3, number][]) face(p, q.map(([i, j]) => c(o, i, j)), [d[0] * e, d[1] * e, d[2] * e])
}
/** A thin cable: three smooth sides. */
function cable(p: Part, a: V3, b: V3, r: number, n = 3, cap = false) {
  const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(d[2]) > 0.95 ? [1, 0, 0] : UP)), u = unit(cross(s, d))
  const dir = (k: number): V3 => { const t = (2 * Math.PI * k) / n + Math.PI / 2; return add([s[0] * Math.cos(t), s[1] * Math.cos(t), s[2] * Math.cos(t)], u, Math.sin(t)) }
  if (cap) face(p, Array.from({ length: n }, (_, k) => add(b, dir(k), r)), d)
  for (let k = 0; k < n; k++) {
    const e = dir(k), f = dir(k + 1), A = add(a, e, r), B = add(a, f, r), C = add(b, f, r), D = add(b, e, r)
    const o = cross(sub(B, A), sub(C, A)), ok = o[0] * (e[0] + f[0]) + o[1] * (e[1] + f[1]) + o[2] * (e[2] + f[2]) > 0
    if (ok) { p.tri(A, B, C, undefined, undefined, undefined, [e, f, f]); p.tri(A, C, D, undefined, undefined, undefined, [e, f, e]) }
    else { p.tri(A, C, B, undefined, undefined, undefined, [e, f, f]); p.tri(A, D, C, undefined, undefined, undefined, [e, e, f]) }
  }
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false, top = true) {
  const q = (z: number): V3[] => [[x0, y0, z + LIFT], [x1, y0, z + LIFT], [x1, y1, z + LIFT], [x0, y1, z + LIFT]], a = q(z0), b = q(z1)
  const n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  for (let k = 0; k < 4; k++) face(p, [a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]], n[k])
  if (top) face(p, b, UP)
  if (bottom) face(p, a, [0, 0, -1])
}
/** One bay of a strip from line a to line b: faces up when b lies inside a, outwards when b lies above a. */
const strip = (p: Part, a: (k: number) => V3, b: (k: number) => V3, k: number, s0 = 0, s1 = 1) => {
  const A = (t: number) => lerp3(a(k), a(k + 1), t), B = (t: number) => lerp3(b(k), b(k + 1), t)
  p.quad(A(s0), A(s1), B(s1), B(s0))
}
/** Unit direction outwards at an axis. */
const out = (k: number): V3 => { const a = RING[w(k - 1)], b = RING[w(k + 1)]; return unit([b[1] - a[1], a[0] - b[0], 0]) }

function build(detail: boolean) {
  const white = new Part(), conc = new Part(), red = new Part(), grass = new Part(), glass = new Part(), lamp = new Part(), dark = new Part()

  // ---- roof fabric ---------------------------------------------------------------
  const ss = detail ? [0, 1, 2, 3, 4, 5, 6].map((i) => i / 6) : [0, 0.25, 0.5, 0.75, 1], THICK = 0.22
  const down = (v: V3): V3 => [v[0], v[1], v[2] - THICK]
  /** The fabric; in the low model both rings meet in the same points at the tension ring. */
  const cloth = (T: typeof OUTER, A: P2[], B: P2[], k: number, s: number, f: number, sag: number): V3 => {
    if (detail || f !== (T === OUTER ? 1 : 0)) return fabric(T, A, B, k, s, f, sag)
    const e = (t: number) => fabric(OUTER, EDGE, TENS, k, t, 1, 0), h = s < 0.5 ? 0 : 0.5
    return s === h || s === 1 ? e(s) : lerp3(e(h), e(h + 0.5), (s - h) * 2)
  }
  for (let k = 0; k < N; k++) {
    for (const [T, A, B, fs, coarse] of [
      [OUTER, EDGE, TENS, detail ? Array.from({ length: 15 }, (_, i) => i / 14) : [0, 0.25, 1], detail ? [0, 0.08, 0.2, 0.5, 1] : [0, 1]],
      [INNER, TENS, HOLE, detail ? [-0.12, 0.02, 0.3, 0.5, 0.75, 1] : [0, 0.35, 1], detail ? [-0.12, 0.3, 0.65, 1] : [0, 1]],
    ] as [typeof OUTER, P2[], P2[], number[], number[]][]) {
      const sg = detail ? 0.3 : 0, st = !detail && T === INNER ? [0, 0.5, 1] : ss
      const top = st.map((s) => fs.map((f) => cloth(T, A, B, k, s, f, sg)))
      sheet(white, top)
      const su = detail ? st : [0, 0.5, 1], und = su.map((s) => coarse.map((f, j) => { const v = down(cloth(T, A, B, k, s, f, 0)), d = T === INNER ? (detail || j || s !== 0.5 ? 0 : 0.25) : T === OUTER ? (detail ? (j && j < coarse.length - 1 ? 0.36 : 0.02) : s === 0.5 ? 0.25 : 0) : 0; return [v[0], v[1], v[2] - d] as V3 }))
      sheet(white, und, true)
      // the fabric's two free edges
      for (const e of detail ? [0, fs.length - 1] : [T === OUTER ? 0 : fs.length - 1]) {
        const t = top.map((r) => r[e]), b = und.map((r) => r[e ? r.length - 1 : 0]), o = out(k + 0.5 > 39.5 ? 0 : k), n: V3 = e ? [-o[0], -o[1], 0] : o
        let i = 0, j = 0
        while (i < t.length - 1 || j < b.length - 1) {
          if (j === b.length - 1 || (i < t.length - 1 && st[i + 1] <= su[j + 1])) { face(white, [t[i], t[i + 1], b[j]], n); i++ } else { face(white, [t[i], b[j + 1], b[j]], n); j++ }
        }
      }
    }
    // steel arches that carry the fabric, seen from the seats
    if (detail) for (const f of [1, 2, 3, 4].map((i) => i / 5)) {
      const q = (s: number, d: number): V3 => { const v = fabric(OUTER, EDGE, TENS, k, s, f + d, 0); return [v[0], v[1], v[2] - THICK - 0.62] }
      const g = [0, 1, 2, 3, 4].map((i) => [q(i / 4, -0.003), q(i / 4, 0.003)])
      sheet(dark, g); sheet(dark, g, true) // seen from both sides
    }
  }

  // ---- compression rings, columns, cables ----------------------------------------
  const head = (k: number): V3 => at(RING[w(k)], ringZ(w(k)) - 0.65)
  const low = (k: number): V3 => { const o = out(w(k)), e = EDGE[w(k)]; return at([e[0] + o[0] * 1.3, e[1] + o[1] * 1.3], edgeZ(w(k)) - 0.55) }
  const loop = (p: Part, c: (k: number) => V3, wd: number, ht: number, k: number) => {
    const v = (j: number, i: number, u: number): V3 => { const o = out(w(j)), q = c(j); return [q[0] + (o[0] * i * wd) / 2, q[1] + (o[1] * i * wd) / 2, q[2] + (u * ht) / 2] }
    const q: P2[] = [[1, -1], [1, 1], [-1, 1], [-1, -1]]
    q.forEach(([i, u], e) => { const [m, n] = q[(e + 1) % 4]; 
      if (detail) { p.quad(v(k, i, u), v(k + 1, i, u), v(k + 1, m, n), v(k, m, n)); return }
      // the low model shares the corners, which saves two thirds of the bytes
      const nn = (j: number, a: number, b: number): V3 => { const o = out(w(j)); return unit([o[0] * a, o[1] * a, b]) }, A = v(k, i, u), B = v(k + 1, i, u), C = v(k + 1, m, n), D = v(k, m, n)
      p.tri(A, B, C, undefined, undefined, undefined, [nn(k, i, u), nn(k + 1, i, u), nn(k + 1, m, n)]); p.tri(A, C, D, undefined, undefined, undefined, [nn(k, i, u), nn(k + 1, m, n), nn(k, m, n)])
    })
  }
  const tens = (k: number): V3 => at(mix(TENS[w(k)], HOLE[w(k)], 0.38), tensZ(w(k)) + 0.35)
  const cab = (k: number, f: number): V3 => {
    if (f <= 0) return add(head(k), out(w(k)), -0.3)
    const a = low(k), b = tens(k), g = f < 0.12 ? 0.62 + ((0.36 - 0.62) * f) / 0.12 : f < 0.3 ? 0.36 + ((0.17 - 0.36) * (f - 0.12)) / 0.18 : 0.17 * ((1 - f) / 0.7) ** 1.3
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, b[2] + (head(k)[2] - b[2]) * g]
  }
  for (let k = 0; k < N; k++) {
    loop(white, head, 0.95, 1.3, k)
    loop(white, low, 0.8, 0.95, k)
    // the leaning column runs from the upper ring past the lower one to the ground
    const h = head(k), l = add(low(k), out(k), 0.55), t = (h[2] - 0.15) / (h[2] - l[2]), foot = lerp3(h, l, t), tan: V3 = [-out(k)[1], out(k)[0], 0]
    if (detail) beam(white, foot, h, 0.75, 0.95, false, tan); else cable(white, foot, h, 0.47, 4)
    const fs = detail ? [-1, 0.06, 0.15, 0.3, 0.55, 1] : [-1, 0.12, 1]
    for (let i = 0; i + 1 < fs.length; i++) cable(white, cab(k, fs[i]), cab(k, fs[i + 1]), detail ? 0.11 : 0.16, 3, i + 2 === fs.length)
    if (detail) cable(dark, tens(k), tens(k + 1), 0.16)
    if (detail) {
      // hangers, posts under the tension ring, and the light gantry below it
      for (const f of [0.15, 0.4]) {
        const c = cab(k, f), q = mix(EDGE[w(k)], TENS[w(k)], Math.min(1, f * 1.12)), [cr, dr] = table(OUTER, Math.min(1, f * 1.12), k)
        cable(white, c, at(q, cr - dr), 0.06)
      }
      const p0 = tens(k), g = (j: number, z: number, d: number): V3 => { const o = out(w(j)), q = TENS[w(j)], [c, s] = table(OUTER, 1, w(j)); return at([q[0] + o[0] * d, q[1] + o[1] * d], c - s + z) }
      const pf = g(k, -3.4, 0)
      cable(white, p0, pf, 0.14, 3, true)
      for (const [z, d] of [[-1.5, -0.6], [-3.1, -0.6], [-3.1, 0.6]] as [number, number][]) cable(dark, g(k, z, d), g(k + 1, z, d), 0.13)
      for (let i = 0; i < 4; i++) {
        const A = lerp3(g(k, -3.1, -0.6), g(k + 1, -3.1, -0.6), i / 4), B = lerp3(g(k, -1.5, -0.6), g(k + 1, -1.5, -0.6), (i + 0.5) / 4), C = lerp3(g(k, -3.1, -0.6), g(k + 1, -3.1, -0.6), (i + 1) / 4)
        cable(dark, A, B, 0.08); cable(dark, B, C, 0.08)
      }
      // lamps on the gantry
      for (const i of [0.27, 0.73]) { const c = lerp3(g(k, -2.9, -0.95), g(k + 1, -2.9, -0.95), i), o = out(k), t2: V3 = [-o[1], o[0], 0]; beam(lamp, add(c, t2, -0.7), add(c, t2, 0.7), 0.35, 0.6, true) }
    }
  }
  // the second tube inside the upper ring on both long sides
  for (const c of [10, 30]) {
    const D = [0, 1.5, 2.6, 3.1, 3.1, 2.6, 1.5, 0], q = (i: number): V3 => { const k = c - 4 + i, h = head(k), o = out(w(k)); return [h[0] - o[0] * D[i], h[1] - o[1] * D[i], h[2] - D[i] * 0.9] }
    for (let i = 0; i < 7; i++) { cable(white, q(i), q(i + 1), 0.28, detail ? 6 : 3); if (i) { if (detail) beam(white, head(c - 4 + i), q(i), 0.4, 0.4) } }
  }
  // cable crosses between columns
  if (detail) for (const k of [4, 14, 24, 34]) {
    const m = (j: number) => add(low(j), out(w(j)), 0.5)
    cable(white, add(head(k), UP, -0.6), m(k + 1), 0.08); cable(white, add(head(k + 1), UP, -0.6), m(k), 0.08)
  }
  // four floodlight racks on the inner fabric
  for (const [mx, my] of [[1, 1], [-1, 1], [1, -1], [-1, -1]] as [number, number][]) {
    const pa: P2 = [23 * mx, 49.2 * my], pb: P2 = [38.5 * mx, 46.6 * my], z = my > 0 ? 28.3 : 32.2
    const A = at(pa, z), B = at(pb, z), u = unit(sub(B, A)), n: V3 = [0, -my, 0]
    for (const q of [A, B]) beam(white, [q[0], q[1], q[2] - 0.9], [q[0], q[1], q[2] + 6], 0.4, 0.4, true, u)
    for (const h of detail ? [4.6, 5.9] : [5.2]) beam(white, [A[0], A[1], A[2] + h], [B[0], B[1], B[2] + h], 0.25, detail ? 0.3 : 1.5)
    if (!detail) lamp.lens([A[0], A[1], A[2] + 5.2], [B[0], B[1], B[2] + 5.2], 1.1, n, 0.19)
    const m = detail ? 10 : 0
    for (let i = 0; i < m; i++) {
      const c = add(lerp3(A, B, (i + 0.5) / m), [n[0] * 0.55, n[1] * 0.55, 5.3])
      beam(lamp, add(c, u, -0.5), add(c, u, 0.5), 0.5, 0.9, true)
    }
  }

  // ---- pitch ---------------------------------------------------------------------
  {
    const T = 0.7, r = (X: number, Y: number, z: number): V3[] => [[-X, -Y, z + LIFT], [X, -Y, z + LIFT], [X, Y, z + LIFT], [-X, Y, z + LIFT]]
    face(conc, FRONT.map((p) => at(p, T - 0.08)), UP)
    face(grass, r(57.5, 37.6, T), UP)
    for (let k = 0; k < 4; k++) { const a = r(57.5, 37.6, T - 0.08), b = r(57.5, 37.6, T), j = (k + 1) % 4; face(grass, [a[k], a[j], b[j], b[k]], [a[k][0] + a[j][0], a[k][1] + a[j][1], 0]) }
    const z = T + 0.07 + LIFT, h = detail ? 0.16 : 0.24
    const mark = (x0: number, x1: number, y0: number, y1: number) => face(white, [[x0 - h, y0 - h, z], [x1 + h, y0 - h, z], [x1 + h, y1 + h, z], [x0 - h, y1 + h, z]], UP)
    const arc = (cx: number, a0: number, a1: number, n: number) => { for (let i = 0; i < n; i++) { const q = (R: number, j: number): V3 => { const a = a0 + ((a1 - a0) * j) / n; return [cx + R * Math.cos(a), R * Math.sin(a), z] }; face(white, [q(9.15 - h, i), q(9.15 + h, i), q(9.15 + h, i + 1), q(9.15 - h, i + 1)], UP) } }
    for (const y of [-34, 34]) mark(-52.5, 52.5, y, y)
    for (const x of [-52.5, 0, 52.5]) mark(x, x, -34, 34)
    arc(0, 0, 2 * Math.PI, detail ? 32 : 10)
    for (const s of [-1, 1]) {
      for (const [half, deep] of detail ? [[20.16, 16.5], [9.16, 5.5]] : [[20.16, 16.5]]) { const x = s * (52.5 - deep); mark(x, x, -half, half); for (const y of [-half, half]) mark(Math.min(x, s * 52.5), Math.max(x, s * 52.5), y, y) }
      if (!detail) continue
      const m = s > 0 ? Math.PI : 0, a = Math.acos(5.5 / 9.15)
      arc(s * 41.5, m - a, m + a, 8)
      const g = (y: number, e: number, d = 0): V3 => [s * (52.6 + d), y, z + e]
      for (const y of [-3.66, 3.66]) { cable(white, g(y, 0), g(y, 2.46), 0.09, 6, true); cable(white, g(y, 2.44), g(y, 1.9, 1.6), 0.05, 3, true); cable(white, g(y, 0, 2), g(y, 1.92, 1.59), 0.05, 3, true) }
      for (const y of [-3.76, 3.76]) { cable(white, g(0, 2.44), g(y, 2.44), 0.09, 6, true); cable(white, g(0, 1.9, 1.6), g(y, 1.9, 1.6), 0.05, 3, true) }
      // team benches in front of the main stand
      const x = s * 13; box(dark, x - 5.5, x + 5.5, -41, -39.2, T - 0.1, T + 2.2)
    }
  }

  // ---- stands ----------------------------------------------------------------------
  const Z = { front: 2.3, mid: 12.2, fasc: 13.3, up: 14.4 }
  const main = (k: number) => { const j = w(k); return j >= 26 && j <= 33 } // axes of the main stand's upper tier
  const back = (k: number, m: boolean): P2 => { const j = w(k), p = BACK[j]; return m ? [p[0] * 1.02, p[1] - 6.2] : p }
  const topZ = (m: boolean) => (m ? 27.6 : 20.1)
  const gap = (k: number) => w(k) === 25 || w(k) === 33 // bays open above the lower tier
  const corner = (k: number) => [4, 14, 24, 34].includes(w(k)) // bays with a gangway through the lower tier
  const nw = (k: number) => { const j = w(k); return j >= 17 && j < 22 } // the standing terrace
  const CUT = 9 / 21 // on a row's edge
  const lowT = (k: number, f: number, dz = 0): V3 => at(mix(MID[w(k)], FRONT[w(k)], 1 - f), Z.front + (Z.mid - Z.front) * (detail ? f ** 1.12 : f) + dz)
  /** Seats between two lines; stepped in the detail model. `s0`-`s1` across the bay, lifted `d` off the rows. */
  const rows = (p: Part, L: (k: number, f: number) => V3, k: number, f0: number, f1: number, n: number, s0 = 0, s1 = 1, d = 0) => {
    const q = (f: number, s: number) => lerp3(L(k, f), L(k + 1, f), s), i0 = Math.round(f0 * n), i1 = Math.round(f1 * n)
    if (!detail) { const l = (v: V3): V3 => [v[0], v[1], v[2] + d]; p.quad(l(q(f1, s0)), l(q(f1, s1)), l(q(f0, s1)), l(q(f0, s0))); return }
    const o = out(k), g = (v: V3, z: number): V3 => [v[0] - o[0] * d, v[1] - o[1] * d, z + d]
    for (let i = i0; i < i1; i++) {
      const a = q(i / n, s0), b = q(i / n, s1), c = q((i + 1) / n, s1), e = q((i + 1) / n, s0), z = Math.max(c[2], e[2])
      p.quad(g(b, b[2] - (d ? d : 0)), g(a, a[2] - (d ? d : 0)), g(a, z), g(b, z)) // riser, towards the pitch
      p.quad(g(e, z), g(c, z), g(b, z), g(a, z))
    }
  }
  /** An aisle: a ramp over the row edges, closed at both sides. */
  const aisle = (L: (k: number, f: number) => V3, k: number, f0: number, n: number, s1: number, dn: number) => {
    const s0 = detail ? 0.02 : 0, up = detail ? Math.abs(L(k, 1)[2] - L(k, 0)[2]) / n + 0.12 : 0 // flush between the seats in the low model
    const fs = detail ? [f0, (f0 + dn) / 2, dn] : [f0, dn], q = (f: number, s: number, z: number): V3 => { const v = lerp3(L(k, f), L(k + 1, f), s); return [v[0], v[1], v[2] + z] }
    for (let i = 0; i + 1 < fs.length; i++) {
      const a = fs[i], b = fs[i + 1]
      conc.quad(q(b, s0, up), q(b, s1, up), q(a, s1, up), q(a, s0, up))
      if (detail) { conc.quad(q(a, s0, up), q(a, s0, -0.2), q(b, s0, -0.2), q(b, s0, up)); conc.quad(q(b, s1, up), q(b, s1, -0.2), q(a, s1, -0.2), q(a, s1, up)) }
    }
    if (dn < 1) conc.quad(q(dn, s1, up), q(dn, s0, up), q(dn, s0, -0.2), q(dn, s1, -0.2)) // its head, short of the parapet
    if (detail) { // the foot of the ramp stands a little proud of the first row
      const o = out(k), g = (s: number, z: number): V3 => add(q(f0, s, z), o, -0.08)
      conc.quad(g(s1, up), g(s1, -0.2), g(s0, -0.2), g(s0, up)); conc.quad(q(f0, s0, up), q(f0, s1, up), g(s1, up), g(s0, up))
      conc.tri(g(s0, up), g(s0, -0.2), q(f0, s0, -0.2)); conc.tri(g(s0, up), q(f0, s0, -0.2), q(f0, s0, up)); conc.tri(g(s1, up), q(f0, s1, up), q(f0, s1, -0.2)); conc.tri(g(s1, up), q(f0, s1, -0.2), g(s1, -0.2))
    }
  }
  /** The line behind an open corner's lower tier, its ends run a little into the stands beside it. */
  const rear = (k: number, z: number) => (j: number): V3 => {
    const a = add(at(MID[w(k)], z), out(w(k)), 0.6), b = add(at(MID[w(k + 1)], z), out(w(k + 1)), 0.6)
    return j === k ? add(a, unit(sub(b, a)), -0.25) : add(b, unit(sub(b, a)), 0.25)
  }
  const NL = 21, NU = 12
  for (let k = 0; k < N; k++) {
    const m = main(k) && main(k + 1), g = gap(k), cor = corner(k)
    const L = (z: number) => (j: number) => at(MID[w(j)], z), Fr = (z: number) => (j: number) => at(FRONT[w(j)], z)
    const f0 = cor ? CUT : 0
    if (!cor) strip(conc, Fr(Z.front), Fr(-LIFT), k)
    const wide = Math.hypot(...sub(lowT(k + 1, 0.7), lowT(k, 0.7))), walk = detail ? 0 : 0.02 + 1.3 / wide
    if (nw(k)) { rows(conc, lowT, k, 0, CUT, NL, walk); rows(red, lowT, k, CUT, 1, NL, walk) } else rows(red, lowT, k, f0, 1, NL, walk)
    // aisles: a pale strip beside each axis, on the seats
    aisle(lowT, k, f0, NL, 0.02 + 1.3 / wide, 1)
    if (cor) {
      // gangway: floor on the walk's level, two side walls and a dark mouth
      const e = (j: number, z: number) => at(mix(MID[w(j)], FRONT[w(j)], 1 - CUT), z), h = lowT(k, CUT)[2] - LIFT, zf = 0.8
      strip(conc, (j) => e(j, 1.6), Fr(zf), k)
      strip(dark, (j) => e(j, h), (j) => e(j, 1.6), k)
      const t = unit(sub(at(FRONT[w(k + 1)], 0), at(FRONT[w(k)], 0)))
      const floor = (j: number, f: number) => at(mix(MID[w(j)], FRONT[w(j)], 1 - f), zf + ((1.6 - zf) * f) / CUT), n = detail ? 9 : 1
      for (const [j, sg] of [[k, 1], [k + 1, -1]] as [number, number][]) for (let i = 0; i < n; i++) { // the side walls follow the rows' steps
        const a = (CUT * i) / n, b = (CUT * (i + 1)) / n, B = lowT(j, b), A = lowT(j, a)
        face(conc, [floor(j, a), floor(j, b), B, detail ? [A[0], A[1], B[2]] : A], [t[0] * sg, t[1] * sg, 0])
      }
    } else if (detail) {
      // stair mouths in the middle of the lower tier
      const c = 0.5, wd = 1.4 / wide, q = (f: number, s: number, z?: number): V3 => { const v = lerp3(lowT(k, f), lowT(k + 1, f), s); return z === undefined ? v : [v[0], v[1], z] }
      const z0 = q(CUT, c)[2] - 0.1, z1 = z0 + 2.6, s0 = c - wd, s1 = c + wd, fb = 0.64, zb = q(fb, c)[2] - 0.05, /* the roof runs into the rows behind */ o = out(k), i: V3 = [-o[0], -o[1], 0], tt = unit(sub(q(CUT, 1), q(CUT, 0)))
      face(conc, [q(CUT, s0, z0), q(CUT, s1, z0), q(CUT, s1, z1), q(CUT, s0, z1)].map((v) => add(v as V3, i, 0.08)), i)
      face(conc, [q(CUT, s0, z1), q(CUT, s1, z1), add(q(CUT, s1, z1), i, 0.08), add(q(CUT, s0, z1), i, 0.08)], UP)
      const y = (s: number, z: number) => add(q(CUT, s, z), i, 0.15)
      face(dark, [y(s0 + wd * 0.2, z0 + 0.15), y(s1 - wd * 0.2, z0 + 0.15), y(s1 - wd * 0.2, z1 - 0.35), y(s0 + wd * 0.2, z1 - 0.35)], i)
      face(conc, [q(CUT, s0, z1), q(CUT, s1, z1), q(fb, s1, zb), q(fb, s0, zb)], UP)
      for (const [s, e] of [[s0, -1], [s1, 1]] as [number, number][]) face(conc, [q(CUT, s, z0), q(CUT, s, z1), q(fb, s, zb), q(fb, s, z0)], [tt[0] * e, tt[1] * e, 0])
    }
    if (g) {
      // open corner beside the main stand: a parapet behind the lower tier
      const O = (z: number) => rear(k, z)
      strip(conc, L(Z.fasc), L(Z.mid), k); strip(conc, O(Z.fasc), L(Z.fasc), k); strip(conc, O(7.4), O(Z.fasc), k)
      continue
    }
    const zt = topZ(m), B = (z: number, d = 0) => (j: number) => add(at(back(j, m), z), out(w(j)), d)
    strip(dark, L(Z.fasc), L(Z.mid), k)
    if (detail) { // the fascia board stands out over the last rows
      const I = (z: number) => (j: number) => add(at(MID[w(j)], z), out(w(j)), -0.5)
      strip(white, I(Z.up), I(Z.fasc), k); strip(white, L(Z.up), I(Z.up), k); strip(white, I(Z.fasc), L(Z.fasc), k)
    } else strip(white, L(Z.up), L(Z.fasc), k)
    const upT = (j: number, f: number): V3 => lerp3(at(MID[w(j)], Z.up), at(back(j, m), zt), f)
    rows(red, upT, k, 0, 1, NU)
    if (detail) aisle(upT, k, 0, NU, 0.02 + 1.3 / wide, 0.96)
    // parapet, and the raking underside with its beams, seen from the street
    const P1 = zt + (m ? 1 : 0.8), under = (j: number, f: number): V3 => lerp3(at(MID[w(j)], Z.mid), add(at(back(j, m), zt - 1.7), out(w(j)), 0.4), f)
    strip(conc, B(P1), B(zt), k); strip(conc, B(P1, 0.4), B(P1), k); strip(conc, B(zt - 1.7, 0.4), B(P1, 0.4), k)
    const S = 0.58
    strip(conc, (j) => under(j, S), (j) => under(j, 1), k)
    if (detail) for (const s of [0, 0.25, 0.5, 0.75]) {
      const a = lerp3(under(k, S), under(k + 1, S), s), b = lerp3(under(k, 1), under(k + 1, 1), s), t = unit(sub(under(k + 1, 1), under(k, 1)))
      beam(conc, add(a, UP, -0.25), add(b, UP, -0.25), 0.45, 0.9, true, t)
    }
    // the storey under the rake: glass between concrete bands, set back
    const hall = [37, 38, 39, 0, 1].includes(w(k)), dz = hall ? 12.5 : 7.4, W = (z: number, d = 0) => (j: number) => { const q = under(j, S); return add([q[0], q[1], z + LIFT], out(w(j)), d) }
    const W1 = (j: number) => under(j, S)
    if (hall) strip(conc, W(dz), W1, k)
    else {
      const side = Math.abs(CONC[w(k)][1]) > 80 && Math.abs(CONC[w(k + 1)][1]) > 80, hi = m ? 18.9 : side ? 14.7 : 12
      strip(conc, W(dz), W(8.4), k); strip(conc, W(hi), W1, k)
      if (detail) for (let z = 8.4; z < hi - 1; z += 3.6) { strip(glass, W(z), W(Math.min(hi, z + 2.9)), k); if (z + 2.9 < hi - 1) strip(conc, W(z + 2.9), W(z + 3.6), k); else if (z + 2.9 < hi) strip(conc, W(z + 2.9), W(hi), k) }
      else strip(glass, W(8.4), W(hi), k)
      if (detail) for (let i = 0; i < 3; i++) { const s = (i + 0.5) / 3; const up = under(k, S)[2] - LIFT + 0.3; beam(conc, lerp3(W(dz - 0.1, 0.05)(k), W(dz - 0.1, 0.05)(k + 1), s), lerp3(W(up, 0.05)(k), W(up, 0.05)(k + 1), s), 0.25, 0.35) }
    }
    // cut ends of the upper tier beside the open corners
    for (const [j, e] of [[k, -1], [k + 1, 1]] as [number, number][]) if (gap(e < 0 ? k - 1 : k + 1)) {
      const t: V3 = [-out(w(j))[1] * e, out(w(j))[0] * e, 0], cut = (v: V3) => add(v, t, -0.015) // just inside the rows' ends
      const n = detail ? NU : 1
      const len = Math.hypot(...sub(at(back(j, m), 0), at(MID[w(j)], 0))), foot = (v: V3, f: number): V3 => [v[0], v[1], under(j, (f * len) / (len + 0.4))[2]] // the underside runs 0.4 m further out
      for (let i = 0; i < n; i++) { const A = upT(j, i / n), E = upT(j, (i + 1) / n); face(conc, [foot(A, i / n), foot(E, (i + 1) / n), E, detail ? ([A[0], A[1], E[2]] as V3) : A].map(cut), t) }
      face(conc, [foot(B(zt)(j), 1), under(j, 1), B(P1, 0.4)(j), B(P1)(j)].map(cut), t)
      if (detail) { const i = (z: number) => add(at(MID[w(j)], z), out(w(j)), -0.5); face(white, [i(Z.fasc), at(MID[w(j)], Z.fasc), at(MID[w(j)], Z.up), i(Z.up)], t) } // the fascia board's end
      const fc = (S * (len + 0.4)) / len, c = foot(upT(j, fc), fc) // on the facade's line
      face(conc, [at(MID[w(j)], 7.4), [c[0], c[1], 7.4 + LIFT] as V3, c, at(MID[w(j)], Z.mid)].map(cut), t)
      // the underside and the wall below it reach a few centimetres past the cut: closed from above and behind
      const o = out(w(j)), c0: V3 = [c[0], c[1], 7.4 + LIFT]
      face(conc, [cut(foot(at(MID[w(j)], 0), 0)), under(j, 1), cut(foot(B(zt)(j), 1))], UP)
      face(conc, [cut(c0), W(7.4)(j), W1(j), cut(c)], [-o[0], -o[1], 0])
    }
  }
  // two video walls under the inner edge of the outer fabric
  for (const s of [-1, 1]) {
    const x = s * 83, y0 = -5, y1 = 5, z0 = 17.6, z1 = 23.2, n: V3 = [-s, 0, 0]
    box(dark, Math.min(x, x + s), Math.max(x, x + s), y0, y1, z0, z1, true)
    if (detail) face(glass, [[x - s * 0.07, y0 + 0.4, z0 + 0.7], [x - s * 0.07, y1 - 0.4, z0 + 0.7], [x - s * 0.07, y1 - 0.4, z1 - 0.1], [x - s * 0.07, y0 + 0.4, z1 - 0.1]], n)
    for (const y of [-4, 4]) beam(dark, [x + s * 0.5, y, z1 + LIFT - 0.1], [x + s * 0.5, y, 26.2], 0.25, 0.25)
  }
  // STUTTGART in pale seats on the Gegentribuene's lower tier, read from the main stand
  {
    const G: Record<string, string[]> = {
      S: ['.###', '#...', '.##.', '...#', '###.'], T: ['#####', '..#..', '..#..', '..#..', '..#..'], U: ['#..#', '#..#', '#..#', '#..#', '.##.'],
      G: ['.###', '#...', '#.##', '#..#', '.###'], A: ['.##.', '#..#', '####', '#..#', '#..#'], R: ['###.', '#..#', '###.', '#.#.', '#..#'],
    }
    /** Height of the lower tier under a point: it curves up towards the corners. */
    const tier = (x: number, y: number) => {
      for (let k = 0; k < N; k++) {
        const [a, b, c, e] = [lowT(k, 1), lowT(k + 1, 1), lowT(k + 1, 0), lowT(k, 0)]
        if (Math.min(e[1], c[1]) < 0) continue
        for (const [p, q, r] of [[a, b, c], [a, c, e]]) {
          const D = (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]), s = ((x - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (y - p[1])) / D, t = ((q[0] - p[0]) * (y - p[1]) - (x - p[0]) * (q[1] - p[1])) / D
          if (s >= -1e-6 && t >= -1e-6 && s + t <= 1 + 1e-6) return p[2] + (q[2] - p[2]) * s + (r[2] - p[2]) * t - LIFT
        }
      }
      return 0
    }
    const poly3 = (v: V3[]) => { face(white, [v[0], v[1], v[2]], UP); face(white, [v[0], v[2], v[3]], UP) }
    const word = 'STUTTGART', pitch = 10.6, x0 = -((word.length - 1) * pitch) / 2, f0 = 0.6, f1 = 0.92
    ;[...word].forEach((c, i) => {
      const r = G[c], n = r[0].length, cw = 7 / n, cx = x0 + i * pitch
      r.forEach((line, j) => {
        for (let a = 0; a < n; a++) {
          if (line[a] !== '#' || line[a - 1] === '#') continue
          let b = a
          while (line[b + 1] === '#') b++
          const run = (q: number) => r[q]?.slice(a, b + 1) === '#'.repeat(b - a + 1) && r[q][a - 1] !== '#' && r[q][b + 1] !== '#'
          if (run(j - 1)) continue // drawn with the row above
          let e = j
          while (run(e + 1)) e++
          const u0 = cx - 3.5 + a * cw, u1 = cx - 3.5 + (b + 1) * cw, y = (f: number) => 41.8 + (65.8 - 41.8) * f, zz = (f: number) => Z.front + (Z.mid - Z.front) * (detail ? f ** 1.12 : f)
          const fa = f1 - ((f1 - f0) * (e + 1)) / 5, fb = f1 - ((f1 - f0) * j) / 5, d = detail ? 0.82 : 0.24
          const v = ([[u0, fa], [u1, fa], [u1, fb], [u0, fb]] as P2[]).map(([u, f]): V3 => at([u, y(f)], Math.max(zz(f), tier(u, y(f))) + d)); poly3(v)
        }
      })
    })
  }

  // ---- concourse, the hall under the south-east curve --------------------------------
  for (let k = 0; k < N; k++) {
    const hall = [37, 38, 39, 0, 1].includes(w(k)), g = gap(k), m = main(k) && main(k + 1), dz = hall ? 12.5 : 7.4, R = hall ? HALL : CONC
    // beside the hall the deck and the wall below it run on behind the hall's end wall
    const on = (j: number): V3 => { const s = w(k) === 36 && j === k + 1 ? 3 : w(k) === 2 && j === k ? -3 : 0, u = unit(sub(at(CONC[w(k + 1)], 0), at(CONC[w(k)], 0))); return [u[0] * s, u[1] * s, 0] }
    const C = (z: number, d = 0) => (j: number) => add(add(at(R[w(j)], z), out(w(j)), d), on(j), 1)
    const inner = (j: number): V3 => {
      if (g) return rear(k, dz)(j)
      const q = (i: number): V3 => lerp3(at(MID[w(i)], dz), add(at(back(i, m), dz), out(w(i)), 0.4), 0.58), a = q(k), b = q(k + 1)
      return add(j === k ? a : b, unit(sub(b, a)), Math.sign(on(j)[0] * (b[0] - a[0]) + on(j)[1] * (b[1] - a[1])) * 3)
    }
    strip(conc, C(dz), inner, k)
    if (g) for (const j of [k, k + 1]) { // the deck beside an open corner, up to the neighbour's set-back wall
      const q = add(lerp3(at(MID[w(j)], dz), add(at(back(j, main(j)), dz), out(w(j)), 0.4), 0.58), unit(sub(rear(k, 0)(k + 1), rear(k, 0)(k))), j === k ? -0.25 : 0.25)
      face(conc, [C(dz)(j), q, inner(j)], UP)
    }
    // parapet
    const pz = dz + 1
    strip(hall ? white : conc, C(pz), C(pz, -0.35), k)
    face(conc, [C(dz, -0.35)(k), C(dz, -0.35)(k + 1), C(pz, -0.35)(k + 1), C(pz, -0.35)(k)], [-out(k)[0], -out(k)[1], 0])
    if (hall) {
      strip(conc, C(-LIFT), C(3.2), k); strip(glass, C(3.2), C(5.4), k); strip(conc, C(5.4), C(11.2), k); strip(white, C(11.2), C(pz), k)
    } else {
      // the deck's edge, and under it a storey set back behind piers
      const back2 = -3.2, long = Math.abs(CONC[w(k)][1]) > 80 && Math.abs(CONC[w(k + 1)][1]) > 80
      strip(conc, C(6.2), C(pz), k); strip(dark, C(6.2, back2), C(6.2), k)
      strip(long ? glass : dark, C(2.6, back2), C(6.2, back2), k); strip(conc, C(-LIFT, back2), C(2.6, back2), k)
      const np = detail ? 2 : 0
      for (let i = 0; i < np; i++) { const s = (i + 0.5) / np, o = out(k), t: V3 = [-o[1], o[0], 0], q = lerp3(C(0, -0.7)(k), C(0, -0.7)(k + 1), s); beam(conc, [q[0], q[1], 0], [q[0], q[1], 6.4 + LIFT], 0.9, 0.7, false, t) }
    }
  }
  for (const [j, e] of [[2, 1], [37, -1]] as [number, number][]) { // the hall's two end walls
    const o = out(j), t: V3 = [-o[1] * e, o[0] * e, 0], q = lerp3(at(MID[j], 0), at(BACK[j], 0), 0.56), c = HALL[j], z = (p: P2 | V3, h: number): V3 => [p[0], p[1], h + LIFT]
    const i = add(at(c, 0), o, -0.35)
    face(white, [z(q, -LIFT), z(c, -LIFT), z(c, 12.5), z(q, 12.5)], t); face(white, [z(i, 12.45), z(c, 12.45), z(c, 13.5), z(i, 13.5)], t)
  }
  // stair towers: concrete boxes with a glazed face, on the Gegentribuene and at the corners
  const tower = (x: number, y: number, a: number, wd: number, dp: number, h: number) => {
    const c = Math.cos(a), s = Math.sin(a), q = (i: number, j: number, z: number): V3 => [x + c * i - s * j, y + s * i + c * j, z + LIFT]
    const r: P2[] = [[-wd / 2, -dp / 2], [wd / 2, -dp / 2], [wd / 2, dp / 2], [-wd / 2, dp / 2]]
    r.forEach(([i, j], n) => { const [i2, j2] = r[(n + 1) % 4], m: V3 = [c * (i + i2) - s * (j + j2), s * (i + i2) + c * (j + j2), 0]; face(conc, [q(i, j, -LIFT), q(i2, j2, -LIFT), q(i2, j2, h), q(i, j, h)], m) })
    face(conc, r.map(([i, j]) => q(i, j, h)), UP)
    const f = dp / 2 + 0.07, n: V3 = [-s, c, 0]
    face(glass, [q(-wd / 2 + 0.5, f, 3), q(wd / 2 - 0.5, f, 3), q(wd / 2 - 0.5, f, h - 0.8), q(-wd / 2 + 0.5, f, h - 0.8)], n)
    if (detail) for (let z = 4.5; z < h - 1.5; z += 1.5) beam(dark, q(-wd / 2 + 0.4, f + 0.12, z), q(wd / 2 - 0.4, f + 0.12, z), 0.24, 0.2, true)
  }
  for (const x of [40, 2, -14, -52]) tower(x, x === -52 ? 93.2 : x === 40 ? 95 : 96.8, x === -52 ? 0.12 : x === 40 ? -0.1 : 0, 5, 5.5, 16.6)
  for (const [k, h] of [[4.5, 15], [14.5, 15], [24.5, 12.6], [34.5, 12.6]] as [number, number][]) { const i = Math.floor(k), p = mix(CONC[i], CONC[w(i + 1)], 0.5), a = Math.atan2(p[1], p[0]); tower(p[0], p[1], a - Math.PI / 2, 5, 5, h) }

  // ---- business centre in front of the main stand --------------------------------------
  {
    const Y0 = -147.4, Y1 = -96
    box(conc, -16, -8.6, Y0, Y1, 4.8, 16.2, true); box(conc, 8, 16, Y0, Y1, 4.8, 16.2, true)
    box(conc, -8.6, 8, -141.2, Y1, -LIFT, 19.4)
    for (const x of [-15.2, 15.2]) for (const y of detail ? [-146.6, -134, -121, -108] : [-146.6]) box(conc, x - 0.35, x + 0.35, y - 0.35, y + 0.35, -LIFT, 4.9, false, false)
    box(glass, -14.6, -8.7, -145.8, Y1, -LIFT, 4.8, false, false); box(glass, 8.1, 14.6, -145.8, Y1, -LIFT, 4.8, false, false)
    box(dark, -5, 4.5, -138, -113, 19.3, 21)
    // concrete frame and canopy towards the street
    for (const x of [-8.2, 7]) box(conc, x, x + 0.6, -147.6, -141.3, -LIFT, 19.8)
    box(conc, -7.55, 6.95, -145.2, -141.3, 14.6, 15.2, true)
    // the round bay: two glazed storeys
    const cx = -14.5, cy = -132.6, R = 7.9, n = detail ? 14 : 4, a0 = Math.PI * 0.5, a1 = Math.PI * 1.5
    const p = (i: number, r: number, z: number): V3 => { const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a), z + LIFT] }
    const ringWall = (m: Part, r: number, z0: number, z1: number) => { for (let i = 0; i < n; i++) m.quad(p(i, r, z0), p(i + 1, r, z0), p(i + 1, r, z1), p(i, r, z1)) }
    ringWall(glass, R, -LIFT, 16)
    for (const [z0, z1] of [[4.4, 5.6], [10, 11], [15.4, 16.6]] as [number, number][]) {
      ringWall(dark, R + 0.6, z0, z1)
      for (let i = 0; i < n; i++) { dark.quad(p(i, R + 0.6, z1), p(i + 1, R + 0.6, z1), p(i + 1, R - 0.1, z1), p(i, R - 0.1, z1)); dark.quad(p(i, R - 0.1, z0), p(i + 1, R - 0.1, z0), p(i + 1, R + 0.6, z0), p(i, R + 0.6, z0)) }
      for (const [i, e] of [[0, 1], [n, -1]] as [number, number][]) { const a = i ? a1 : a0; face(dark, [p(i, R - 0.1, z0), p(i, R + 0.6, z0), p(i, R + 0.6, z1), p(i, R - 0.1, z1)], [Math.sin(a) * e, -Math.cos(a) * e, 0]) }
    }
    for (let i = 0; i < n; i++) dark.quad(p(i + 1, R - 0.1, 15.9), p(i, R - 0.1, 15.9), p(i, R - 0.1, 16.6), p(i + 1, R - 0.1, 16.6)) // the rim's inner side
    face(conc, [...Array.from({ length: n + 1 }, (_, i) => p(i, R, 16.02))], UP)
    if (detail) for (let i = 0; i <= n; i++) { const o = p(i, R + 0.12, 0); beam(dark, [o[0], o[1], 5.9], [o[0], o[1], 10.3], 0.12, 0.4); beam(dark, [o[0], o[1], 11.3], [o[0], o[1], 15.7], 0.12, 0.4) }
    // ribbon windows in the ribbed cladding
    for (const z of [7, 11.6]) {
      face(glass, [[16.05, -145, z], [16.05, -112, z], [16.05, -112, z + 1.7], [16.05, -145, z + 1.7]], [1, 0, 0])
      face(glass, [[-16.05, -121.5, z], [-16.05, -112.5, z], [-16.05, -112.5, z + 1.7], [-16.05, -121.5, z + 1.7]], [-1, 0, 0])
    }
    if (detail) for (let z = 5.8; z < 16; z += 0.85) if (Math.abs(z - 7.6) > 1.2 && Math.abs(z - 12.2) > 1.2) for (const s of [-1, 1]) {
      const y0 = s < 0 ? -122.8 : -147.2
      beam(conc, [s * 16.03, y0, z], [s * 16.03, -113, z], 0.14, 0.14, true)
      const f = s < 0 ? [-15.9, -8.9] : [8.3, 15.9]
      beam(conc, [f[0], -147.43, z], [f[1], -147.43, z], 0.14, 0.14, true)
    }
    if (detail) for (let i = 0; i < 6; i++) box(white, 1.6, 3.2, -135 + i * 3, -133.5 + i * 3, 20.9, 21.6)
  }
  // two canopies over round kiosks beside it, partly under the ring (OSM outlines, height assumed)
  for (const x of [-38.2, 38.9]) {
    const o: P2[] = [[-8.2, -8.3], [0, -10.2], [8.2, -8.3], [8.2, 9.2], [0, 11], [-8.2, 9.2]], y = -115.2 // counter-clockwise
    const q = (z: number): V3[] => o.map(([a, b]) => [x + a, y + b, z + LIFT]), a = q(5.4), b = q(5.8)
    face(conc, b, UP); face(conc, a, [0, 0, -1])
    o.forEach((_, i) => { const j = (i + 1) % 6; conc.quad(a[i], a[j], b[j], b[i]) })
    const n = detail ? 12 : 5, p = (i: number, z: number): V3 => [x + 4.6 * Math.cos((2 * Math.PI * i) / n), y - 3 + 4.6 * Math.sin((2 * Math.PI * i) / n), z + LIFT]
    for (let i = 0; i < n; i++) dark.quad(p(i, -LIFT), p(i + 1, -LIFT), p(i + 1, 5.42), p(i, 5.42))
  }
  return { white, conc, red, grass, glass, lamp, dark }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    // match nights light the fabric from below (2018 photo from the hill)
    const lit = (p: V3) => (p[2] > 18 && Math.hypot(p[0] / 141, p[1] / 105.5) < 1 ? 0.5 : 0)
    const glb = writeGlb('stuttgart-stadion', [
      { part: m.white, material: { ...finish('white-membrane', 0xf0f1ef, 0.8), floodlight: lit } }, { part: m.conc, material: finish('concrete', 0xb6b3aa, 0.9) }, { part: m.red, material: finish('red-seats', 0xa62f39, 0.8) },
      { part: m.grass, material: finish('grass', 0x74984f, 0.95) }, { part: m.glass, material: PALETTE.window }, { part: m.lamp, material: FLOODLIGHT }, { part: m.dark, material: finish('dark-steel', 0x5d6368, 0.7) },
    ])
    writeFileSync(new URL(`../models/stuttgart-stadion${detail ? '.detail' : ''}.glb`, import.meta.url), glb)
  }
}
