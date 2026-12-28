/**
 * Kauffman Stadium, Truman Sports Complex, Kansas City, Missouri (1973,
 * Kivett & Myers; renovated 2007-09): procedural, CC0-1.0.
 * bun generators/kc-kauffman-stadium.ts
 * Writes models/kc-kauffman-stadium.glb and .detail.glb.
 *
 * Map frame: x right, y forward, z up, metres, turned to bearing 47.3, the
 * line from home plate to the crown scoreboard (centre field). The building
 * is symmetric about x = 1.2; home plate is at (1.2, -32.7).
 * Origin: the area centroid of OSM way/1351194912 (leisure=stadium),
 * -94.4805413, 39.0514489.
 *
 * Ground and elevation: y = 0 is the field, 9.4 m below the plaza round the
 * stadium: lidar MO_FEMANRCS_1_2020 reads the grass at 260.6 m and the plaza
 * 9.2-10.6 m above it (median 9.4) all the way round. The map's terrain does
 * not have the pit: it is flat across the bowl at plaza level, so the catalog
 * elevation is -9.4 and the map covers everything below 9.4 m. The detail
 * model draws the field-level seats, the outfield seats and the fountain
 * basins at their real heights all the same (they show wherever the terrain
 * has the pit); the low model leaves them out.
 *
 * Measured (lidar, 0.5 m grid, heights above the field):
 *  - the upper deck: a front edge at 17.9 m, 28 m out behind home plate, 32 m
 *    deep there and running out to nothing 98 m either side; its rake falls
 *    from 0.70 to 0.57, so that the rim sweeps down from 41 m to 19 m;
 *  - the roof over its rear half, front edge 45.9 m, back edge 42.1-39 m,
 *    ending 85 m out on either side; the light trusses along its front edge
 *    at 46.3-49.1 m, carried on past the roof's ends by four raking struts
 *    from the rim;
 *  - the building round it: the home-plate block to 135.8 m out from the
 *    origin, its roof at 31.8-32.2 m with a set-back front; the roofed strip
 *    behind the ramps at 31.4 m; the terraces along the lines at 24.4 m;
 *  - two spiral ramps at (-61.1, -102.7) and (63.5, -102.7): 14.6 m radius
 *    round an open eye of 7 m, the top deck 24.1 m;
 *  - the crown scoreboard: 25 m wide, 7.4 m deep and narrower at the back, its
 *    top 44 m, the crown's tips 52.3 m;
 *  - the outfield light standards, four columns each, trusses 52.5-55.5 m;
 *  - field-level seats, fountain terraces and outfield seats to 10.2 m.
 * Published: 37,903 seats; opened 1973; renovated 2007-09, when the
 * 105 ft x 85 ft board with its crown went up (Wikipedia "Kauffman Stadium").
 * From photos: the crown (four tips with balls, three round scallops over a
 * plain band; 2014, 2017); the ribs under the rim; the slot of sky between
 * rim and roof (2013, 2019); aisles and stair mouths (2014, 2019); the canted
 * glass front with its fins, the seamed screens along the lines and the club's
 * script on the left-field one (2013); the board's ribbed back (2017).
 * Estimated: the club seats and suites under the deck, the booth over home
 * plate, the ground floor behind the ramps, the pitch of the ramps' helix,
 * the size of lamps and truss members, the lettering's strokes.
 *
 * Photos (evidence), newest first where they disagree:
 *  "Kauffman Stadium exterior July 26 2019.jpg" and "Kauffman Stadium pano
 *     July 26 2019.jpg", Jordano53, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Kauffman_Stadium_exterior_July_26_2019.jpg
 *     https://commons.wikimedia.org/wiki/File:Kauffman_Stadium_pano_July_26_2019.jpg
 *  "Truman Sports Complex Aerial.jpg" (2017), U.S. Air National Guard photo
 *     by Staff Sgt. Patrick Evenson, public domain
 *     https://commons.wikimedia.org/wiki/File:Truman_Sports_Complex_Aerial.jpg
 *  "Kauffman2017.jpg", Chibears85, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Kauffman2017.jpg
 *  "Kauffman Stadium Pano 2.JPG", "Kauffman Fountains pano.JPG", "Kauffman
 *     Stadium, Upper Deck seats.JPG" (2014), Mr.Konerko, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Kauffman_Stadium_Pano_2.JPG
 *     https://commons.wikimedia.org/wiki/File:Kauffman_Fountains_pano.JPG
 *     https://commons.wikimedia.org/wiki/File:Kauffman_Stadium,_Upper_Deck_seats.JPG
 *  "Kauffman Stadium 08-31-2013.jpg" (aerial), Ichabod, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Kauffman_Stadium_08-31-2013.jpg
 *  "Kauffman Stadium exterior.jpg", Justin Brockie, CC BY 2.0: taken before
 *     the renovation (uploaded July 2007), used only for the ribs under the
 *     rim, which the later photos still show
 *     https://commons.wikimedia.org/wiki/File:Kauffman_Stadium_exterior.jpg
 * Aerial: USGS NAIP (public domain): plan and roof colours.
 *
 * Colours: grey-beige concrete, near-white roofs and light columns, royal-blue
 * seats, charcoal recesses and board, the crown in a dull gold.
 * Left out: the field, water, signs, advertising and flags; the outfield
 * buildings that are OSM's own (Hall of Fame, taproom, concourse canopy,
 * gates). The right-centre walls stop short of the taproom (OSM
 * way/938224121). The seats spell nothing in any photo from 2013 to 2024.
 * Night: the board, and the glazing glow (`window`), and the lamps (`neon-floodlight`).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { finishGlb, writeModel, lathe, triangulate, ccw, type XY } from './sea-tacoma-union-station'
import { quad, prism, cylinder } from './dc-nationals-park'
import { Pen, strokes } from './lettering'
import { aisle, beam, block, mix, mix3, mouth, solid } from './phl-lincoln-financial-field'

type Parts = { conc: Part; white: Part; seats: Part; dark: Part; gold: Part; win: Part; lamp: Part }
const X0 = 1.2, HY = -32.7 // the axis of symmetry; home plate's y
const PLAZA = 9.4

// ---------------------------------------------------------------------------
// The bowl's lines, one half, distances from the axis (lidar). Station 0 is
// behind home plate, 9 the tip of the upper deck beside the outfield.
//   the upper deck's front edge x, y; the direction to the rim; the depth to
//   the rim; the rake; the field wall's distance in front of the deck's edge
type Ctl = { u: XY; dir: XY; L: number; k: number; w: number }
const UP: [XY, XY, number, number, number][] = [
  [[0, -74.5], [0, -1], 32, 0.7, 28.5], [[16.2, -72.5], [0.15, -0.989], 32.2, 0.69, 27.5], [[31.2, -64], [0.381, -0.924], 33.2, 0.67, 21],
  [[41.2, -52.5], [0.595, -0.804], 32.5, 0.65, 21], [[51.2, -40], [0.722, -0.692], 32, 0.65, 20.5], [[61.2, -24], [0.788, -0.616], 31.2, 0.65, 21],
  [[71.2, -8], [0.745, -0.667], 25.2, 0.61, 21.5], [[79.2, 6], [0.731, -0.682], 20.4, 0.595, 21.5], [[89.2, 22], [0.62, -0.785], 13.4, 0.57, 23],
  [[97.6, 38], [0.9, -0.436], 0.7, 0.5, 26],
]
const ctl = (i: number): Ctl => {
  const j = Math.abs(i), [u, dir, L, k, w] = UP[Math.min(9, j)], s = i < 0 ? -1 : 1
  if (j > 9) { const a = ctl(9), b = ctl(8); return { u: [2 * a.u[0] - b.u[0], 2 * a.u[1] - b.u[1]], dir: a.dir, L: a.L, k: a.k, w: a.w } }
  return { u: [u[0] * s, u[1]], dir: [dir[0] * s, dir[1]], L, k, w }
}
const spline = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
type St = Ctl & { q: number }
/** The bowl's lines at parameter q = 0..9 (one half; the caller mirrors). */
function at(q: number): St {
  const i = Math.min(8, Math.floor(q)), t = q - i, c = [ctl(i - 1), ctl(i), ctl(i + 1), ctl(i + 2)]
  const f = (g: (x: Ctl) => number) => spline(g(c[0]), g(c[1]), g(c[2]), g(c[3]), t), l = (g: (x: Ctl) => number) => mix(g(c[1]), g(c[2]), t)
  const e: XY = [l((x) => x.dir[0]), l((x) => x.dir[1])], n = Math.hypot(...e)
  return { q, u: [f((x) => x.u[0]), f((x) => x.u[1])], dir: [e[0] / n, e[1] / n], L: i >= 8 ? l((x) => x.L) : f((x) => x.L), k: l((x) => x.k), w: l((x) => x.w) }
}
const rimXY = (s: St): XY => [s.u[0] + s.dir[0] * s.L, s.u[1] + s.dir[1] * s.L]
/** 2n+1 stations of equal length along the rim, from the left tip round home to the right one. */
const NB = 25 // bays in a half: the rim's ribs stand about 7.6 m apart (photos)
const HALF: St[] = (() => {
  const fine = Array.from({ length: 901 }, (_, i) => at(i / 100)), len = [0]
  for (let i = 1; i < fine.length; i++) { const a = rimXY(fine[i - 1]), b = rimXY(fine[i]); len.push(len[i - 1] + Math.hypot(a[0] - b[0], a[1] - b[1])) }
  return Array.from({ length: NB + 1 }, (_, k) => {
    const want = (len[900] * k) / NB; let i = 1
    while (i < 900 && len[i] < want) i++
    return at((i - 1 + (want - len[i - 1]) / (len[i] - len[i - 1])) / 100)
  })
})()
type Side = St & { s: number }
const on = (s: St, side: number): Side => ({ ...s, s: side })
const P = (a: Side, d: number, z: number): V3 => [X0 + a.s * (a.u[0] + a.dir[0] * d), a.u[1] + a.dir[1] * d, z]
const outN = (a: Side): XY => [a.s * a.dir[0], a.dir[1]]
const alongN = (a: Side): XY => { const o = outN(a); return [-o[1], o[0]] }

// Heights: the deck's front edge, its slab, the parapet round the rim
const Z0 = 17.9, SLAB = 1.9, PARA = 1.0
const zd = (a: St, d: number) => Z0 + a.k * d
const zu = (a: St, d: number) => zd(a, d) - SLAB
const zr = (a: St) => zd(a, a.L) + PARA
const CORE = 14 // the closed building under the deck ends where the deck gets shallower than this
const dIn = 8
const dOut = (a: St) => Math.max(dIn + 0.8, a.L - 9)
/** Where the terrace round the lines meets the deck: under it, or at the rim where the deck is lower. */
const ringIn = (a: St) => Math.min(a.L + 0.15, Math.max(dOut(a) - 1, Math.min(8.7 / a.k, Math.max(dOut(a) - 0.6, 7.6 / a.k))))

/** Loft sections with the same number of points along stations; each face points away from the solid (`up` tells the side for edge `ref`). */
function loft(st: V3[][], parts: (Part | null)[], up: V3, ref: number) {
  const nrm = (i: number, k: number): V3 => {
    const a = st[k][i], b = st[k][i + 1], c = st[k + 1][i + 1], d = st[k + 1][i], e = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], f = [d[0] - b[0], d[1] - b[1], d[2] - b[2]]
    return [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]
  }
  for (let k = 0; k < st.length - 1; k++) {
    const r = nrm(ref, k), g = r[0] * up[0] + r[1] * up[1] + r[2] * up[2] >= 0 ? 1 : -1
    parts.forEach((p, i) => { if (!p) return; const n = nrm(i, k); if (Math.hypot(...n) > 1e-9) quad(p, [st[k][i], st[k + 1][i], st[k + 1][i + 1], st[k][i + 1]], [n[0] * g, n[1] * g, n[2] * g]) })
  }
}
type DZ = [number, number]
/** A flat closed piece standing in a station's plane, from its (d, z) outline, `h` thick to either side. */
function slice(p: Part, a: Side, poly: DZ[], h: number, sides: 'both' | 1 | -1 = 'both') {
  const q = ccw(poly as XY[]), t = alongN(a), T = (e: DZ, s: number): V3 => { const c = P(a, e[0], e[1]); return [c[0] + t[0] * s * h, c[1] + t[1] * s * h, c[2]] }
  for (const s of sides === 'both' ? [-1, 1] : [sides]) for (const [i, j, k] of triangulate(q)) quad(p, [T(q[i] as DZ, s), T(q[j] as DZ, s), T(q[k] as DZ, s), T(q[k] as DZ, s)], [t[0] * s, t[1] * s, 0])
  if (h > 0 && sides === 'both') for (let i = 0; i < q.length; i++) {
    const e = q[i] as DZ, f = q[(i + 1) % q.length] as DZ, o = outN(a), n: XY = [f[1] - e[1], -(f[0] - e[0])]
    quad(p, [T(e, -1), T(e, 1), T(f, 1), T(f, -1)], [o[0] * n[0], o[1] * n[0], n[1]])
  }
}

// ---------------------------------------------------------------------------
function build(D: boolean): Parts {
  const p: Parts = { conc: new Part(), white: new Part(), seats: new Part(), dark: new Part(), gold: new Part(), win: new Part(), lamp: new Part() }
  const { conc, white, seats, dark, gold, win } = p
  const half = D ? HALF : HALF.filter((_, k) => k % 2 === 0 || k === NB)
  const ring: Side[] = [...half.slice(1).reverse().map((a) => on(a, -1)), ...half.map((a) => on(a, 1))]
  const mid = half.length - 1

  // --- the upper deck: rows cut off by the falling rim ----------------------
  const STEP = 2 // one step for two or three real rows
  for (let k = 0; k < ring.length - 1; k++) {
    const A = ring[k], B = ring[k + 1], M = (t: number, d: number, za: number, zb: number): V3 => mix3(P(A, d, za), P(B, d, zb), t)
    if (!D) quad(seats, [P(A, 0, Z0), P(B, 0, Z0), P(B, B.L, zd(B, B.L)), P(A, A.L, zd(A, A.L))], [0, 0, 1])
    else for (let i = 0, even = Math.abs(A.L - B.L) < 0.7, last = even ? Math.floor((Math.min(A.L, B.L) - 0.75) / STEP) : 99; i <= last && i * STEP < Math.max(A.L, B.L); i++) {
      const d0 = i * STEP, d1 = d0 + STEP * (i === last ? 2 : 1), // the last step runs on to the parapet
         z = (s: St, j: number) => Z0 + s.k * STEP * (j + 0.5)
      // clip the step's (t, d) rectangle at the rim's line
      const box: XY[] = [[0, d0], [1, d0], [1, d1], [0, d1]], lim = (t: number) => mix(A.L, B.L, t), out: XY[] = []
      for (let e = 0; e < 4; e++) {
        const a = box[e], b = box[(e + 1) % 4], ga = lim(a[0]) - a[1], gb = lim(b[0]) - b[1]
        if (ga >= 0) out.push(a)
        if (ga * gb < 0) { const f = ga / (ga - gb); out.push([mix(a[0], b[0], f), mix(a[1], b[1], f)]) }
      }
      for (let j = 1; j < out.length - 1; j++) { const v = [out[0], out[j], out[j + 1]].map(([t, d]) => M(t, d, z(A, i), z(B, i))); if (Math.hypot(v[1][0] - v[2][0], v[1][1] - v[2][1]) > 1e-6) quad(seats, [v[0], v[1], v[2], v[2]], [0, 0, 1]) }
      let t0 = 0, t1 = 1
      if (A.L < d0) t0 = (d0 - A.L) / (B.L - A.L)
      if (B.L < d0) t1 = (d0 - A.L) / (B.L - A.L)
      if (t1 > t0) quad(seats, [M(t0, d0, z(A, i - 1), z(B, i - 1)), M(t1, d0, z(A, i - 1), z(B, i - 1)), M(t1, d0, z(A, i), z(B, i)), M(t0, d0, z(A, i), z(B, i))], [-outN(A)[0] - outN(B)[0], -outN(A)[1] - outN(B)[1], 0])
    }
  }
  // where neighbouring bays end on a different last step, the side of the higher one
  if (D) for (let k = 1; k < ring.length - 1; k++) {
    const S = ring[k], lastOf = (a: St, b: St) => (Math.abs(a.L - b.L) < 0.7 ? Math.floor((Math.min(a.L, b.L) - 0.75) / STEP) : 99), l0 = lastOf(ring[k - 1], S), l1 = lastOf(S, ring[k + 1]), t = alongN(S)
    const side: XY = t[0] * (ring[k + 1].s * ring[k + 1].u[0] - ring[k - 1].s * ring[k - 1].u[0]) + t[1] * (ring[k + 1].u[1] - ring[k - 1].u[1]) > 0 ? t : [-t[0], -t[1]] // toward the next bay
    for (let i = 0; i * STEP < S.L; i++) {
      const j0 = Math.min(i, l0), j1 = Math.min(i, l1); if (j0 === j1) continue
      const z = (j: number) => Z0 + S.k * STEP * (j + 0.5), d0 = i * STEP, d1 = Math.min(S.L, d0 + STEP), n = j0 > j1 ? 1 : -1
      quad(seats, [P(S, d0, z(j0)), P(S, d1, z(j0)), P(S, d1, z(j1)), P(S, d0, z(j1))], [side[0] * n, side[1] * n, 0])
    }
  }
  // its front: a concrete fascia; the slab's underside; the rim's parapet band
  loft(ring.map((a) => [P(a, 0.3, Z0 + 0.2), P(a, 0.3, Z0 + 0.9), P(a, -0.1, Z0 + 0.9), P(a, -0.1, zu(a, -0.1))]), [conc, conc, conc], [0, 0, 1], 1)
  const e = 0.35
  loft(ring.map((a) => [P(a, a.L - e, zu(a, a.L) - 0.4), P(a, a.L - e, zr(a)), P(a, a.L + e, zr(a)), P(a, a.L + e, zu(a, a.L) - 0.4), P(a, a.L - e, zu(a, a.L) - 0.4)]), [conc, conc, conc, conc], [0, 0, 1], 1)
  for (let k = 0; k < ring.length - 1; k++) {
    const A = ring[k], B = ring[k + 1], core = A.L > CORE && B.L > CORE
    const strip = (a0: number, a1: number, b0: number, b1: number) => quad(conc, [P(A, a0, zu(A, a0)), P(B, b0, zu(B, b0)), P(B, b1, zu(B, b1)), P(A, a1, zu(A, a1))], [0, 0, -1])
    if (core) { strip(-0.1, dIn, -0.1, dIn); strip(dOut(A), A.L + e, dOut(B), B.L + e) } else strip(-0.1, A.L + e, -0.1, B.L + e)
  }
  for (const a of [ring[0], ring[ring.length - 1]]) slice(conc, a, [[-0.1, Z0 - SLAB - 0.2], [a.L + e, zu(a, a.L) - 0.4], [a.L + e, zr(a)], [-0.1, zr(a)]], 0.25)

  // --- under the deck: club seats and suites to the field, the ribs outside --
  const co = ring.filter((a) => a.L > CORE), cm = (co.length - 1) / 2
  const suite = D ? 4 : 2
  for (let k = 0; k < co.length - 1; k++) {
    const A = co[k], B = co[k + 1], mids = Math.abs(k + 0.5 - cm) < suite
    let pr: (a: Side) => DZ[], parts: Part[]
    if (!D) { pr = (a) => [[1.2, 0], [1.2, 11.3], [1.2, 12.6], [1.2, zu(a, 1.2)]]; parts = [dark, conc, win] }
    else if (mids) { pr = (a) => [[dIn, 0], [dIn, 11.3], [1.2, 11.3], [1.2, 12.3], [2.6, 12.3], [2.6, 14.4], [1.2, 14.4], [1.2, 15.2], [2.6, 15.2], [2.6, zu(a, 2.6)]]; parts = [dark, conc, conc, conc, win, conc, conc, conc, win] }
    else { pr = (a) => [[dIn, 0], [dIn, 11.3], [1.2, 11.3], [1.2, 12.6], [1.6, 12.6], [1.6, 12.2], [3.1, 12.2], [3.1, 12.8], [4.6, 12.8], [4.6, 13.4], [6.4, 13.4], [6.4, zu(a, 6.4)]]; parts = [dark, conc, win, conc, conc, seats, seats, seats, seats, seats, win] }
    loft([A, B].map((a) => pr(a).map(([d, z]) => P(a, d, z))), parts, [-outN(A)[0] - outN(B)[0], -outN(A)[1] - outN(B)[1], 0], 0)
    // the back wall of the upper concourse, dark behind the ribs
    quad(dark, [P(A, dOut(A), 0), P(B, dOut(B), 0), P(B, dOut(B), zu(B, dOut(B))), P(A, dOut(A), zu(A, dOut(A)))], [outN(A)[0] + outN(B)[0], outN(A)[1] + outN(B)[1], 0])
  }
  for (const [a, s] of [[co[0], -1], [co[co.length - 1], 1]] as const) {
    slice(conc, a, [[0.9, 0], [ringIn(a) + 0.6, 0], [ringIn(a) + 0.6, zu(a, ringIn(a) + 0.6) + 0.25], [0.9, zu(a, 0.9) + 0.25]], 0.3)
    void s
  }
  if (D) for (let k = 1; k < co.length - 1; k++) {
    const a = co[k], m = Math.abs(k - cm)
    if (m === suite) slice(conc, a, [[0.9, 11.1], [dIn, 11.1], [dIn, zu(a, dIn) + 0.25], [0.9, zu(a, 0.9) + 0.25]], 0.2)
    else if (m < suite) { const c = P(a, 1.5, 0); block(conc, [c[0], c[1]], alongN(a), 0.18, 0.18, 12.2, 14.5); block(conc, [c[0], c[1]], alongN(a), 0.18, 0.18, 15.1, zu(a, 1.6)) }
    else { const c = P(a, 6.2, 0); block(conc, [c[0], c[1]], alongN(a), 0.22, 0.3, 13.3, zu(a, 6)) }
  }
  // the curved ribs under the rim
  const floor = (a: St) => (a.q < tC ? 30 : 24)
  for (const a of co.slice(1, -1)) {
    const d0 = dOut(a) - 0.2, d1 = a.L + e - 0.1, zf = floor(a), top = zu(a, a.L) - 0.3; if (zu(a, d0) < zf + 1) continue
    const c: DZ = [d0 + 1.8, Math.max(zf + 2, zu(a, d0 + 1.8) - 0.5)], n = D ? 5 : 2
    const poly: DZ[] = [[d0, zf], [d0 + 1.7, zf]]
    for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t, a0: DZ = [d0 + 1.7, zf + 0.6]; poly.push([s * s * a0[0] + 2 * s * t * c[0] + t * t * d1, s * s * a0[1] + 2 * s * t * c[1] + t * t * top]) }
    poly.push([d1, top + 0.25], [d0, zu(a, d0) + 0.3])
    slice(conc, a, poly, D ? 0.4 : 0.6)
  }

  roofs(p, D, ring)
  outer(p, D)
  ramps(p, D)
  scoreboard(p, D)
  lights(p, D)
  if (D) { seatDetail(p, ring, mid); field(p, ring) }
  return p
}

// ---------------------------------------------------------------------------
// The roof over the upper deck and the light trusses on its front edge.
const QR = 5.02 // it stops here; four struts carry the truss on from there
const RF = [19.5, 19.4, 20, 20.3, 18.6, 16.4, 16] // front edge, metres behind the deck's
const RB = [42.1, 42, 41.9, 41.9, 41.7, 39.8, 39] // height of its back edge
const lerpT = (t: number[], q: number) => { const i = Math.min(t.length - 2, Math.floor(q)); return mix(t[i], t[i + 1], q - i) }
const TRUSS: XY[] = [[41.2, -79], [51.2, -69], [61.2, -57], [68.2, -46], [73.4, -35], [76.6, -22], [78.6, -10], [79.4, -0.5]]
const TZ0 = 46.3, TZ1 = 49.1
function roofs(p: Parts, D: boolean, ring: Side[]) {
  const { conc, white, dark } = p
  const st = ring.filter((a) => a.q < QR - 0.12), end = at(QR)
  const all = [on(end, -1), ...st, on(end, 1)]
  const zb = (a: St) => lerpT(RB, a.q), T = 0.9
  const pr = (a: Side): DZ[] => { const f = lerpT(RF, a.q), b = a.L + 0.7; return [[f, 45.9 - T], [f, 45.9], [b, zb(a)], [b, zb(a) - 0.5]] }
  loft(all.map((a) => { const q = pr(a); return [...q, q[0]].map(([d, z]) => P(a, d, z)) }), [white, white, white, dark], [0, 0, 1], 1)
  for (const [a, s] of [[all[0], -1], [all[all.length - 1], 1]] as const) slice(white, a, pr(a), 0, s as 1 | -1)
  for (const a of all) {
    // posts between the rim and the roof, a slot of sky between them (photos)
    const c = P(a, a.L, 0), t = alongN(a)
    block(conc, [c[0], c[1]], t, 0.35, 0.3, zr(a) - 0.9, zb(a) - 0.3, true)
    if (!D) continue
    const [f, , b] = pr(a), g = (d: number) => mix(f[1], b[1] - 0.5, (d - f[0]) / (b[0] - f[0]))
    slice(dark, a, [[f[0] + 0.5, g(f[0] + 0.5) + 0.1], [b[0] - 0.2, g(b[0] - 0.2) + 0.1], [b[0] - 0.2, g(b[0] - 0.2) - 0.25], [f[0] + 0.5, g(f[0] + 0.5) - 0.5]], 0.22)
    slice(white, a, [[f[0] + 0.3, 45.75], [b[0] - 0.2, b[1] - 0.05], [b[0] - 0.2, b[1] + 0.2], [f[0] + 0.3, 46.1]], 0.2)
  }
  for (const s of [-1, 1]) {
    lightTruss(p, TRUSS.map(([x, y]): XY => [X0 + s * x, y]), TZ0, TZ1, D, [X0, -20])
    // the struts from the rim (lidar)
    for (const [r, q] of [[[93.2, -11.5, 31.8], [79.6, -4]], [[91, -20, 32.8], [78.3, -12.5]], [[88.8, -28, 34.5], [76.9, -20.5]], [[86.8, -36, 36.6], [74.9, -28.5]]] as [V3, XY][])
      beam(white, [X0 + s * r[0], r[1], r[2]], [X0 + s * q[0], q[1], TZ0 + 0.1], 0.75, 0.9)
  }
}
/** A light truss along a line: chords, posts and rows of lamps facing `to`; a plain bar with one long lens in the low model. */
function lightTruss(p: Parts, line: XY[], z0: number, z1: number, D: boolean, to: XY) {
  const { white, lamp, dark } = p
  void dark
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    let n: XY = [-u[1], u[0]]
    if (n[0] * (to[0] - a[0]) + n[1] * (to[1] - a[1]) < 0) n = [-n[0], -n[1]]
    const at3 = (t: number, o: number, z: number): V3 => [a[0] + u[0] * t + n[0] * o, a[1] + u[1] * t + n[1] * o, z]
    if (!D) { block(white, at3(l / 2, 0, 0).slice(0, 2) as XY, u, l / 2 + 0.3, 0.55, z0, z1, true); lamp.lens(at3(0.2, 0.55, (z0 + z1) / 2), at3(l - 0.2, 0.55, (z0 + z1) / 2), z1 - z0 - 0.8, [n[0], n[1], 0]); continue }
    for (const [o, z] of [[0.5, z0 + 0.15], [0.5, z1 - 0.15], [-0.5, z0 + 0.15], [-0.5, z1 - 0.15], [0.5, (z0 + z1) / 2]]) beam(white, at3(-0.12, o, z), at3(l + 0.12, o, z), 0.24, 0.24)
    const m = Math.max(1, Math.round(l / 3.7))
    for (let k = 0; k <= m; k++) {
      if (k < m || i === line.length - 2) {
        for (const o of [0.5]) beam(white, at3((l * k) / m, o, z0 + 0.1), at3((l * k) / m, o, z1 - 0.1), 0.2, 0.2)
        beam(white, at3((l * k) / m, -0.5, z1 - 0.15), at3((l * k) / m, 0.5, z1 - 0.15), 0.2, 0.2)
      }
      if (k < m) for (const z of [z0 + 0.75, z1 - 0.8]) for (const f of [0.27, 0.73]) { const c = at3((l * (k + f)) / m, 0.62, 0); block(lamp, [c[0], c[1]], u, 0.62, 0.25, z - 0.42, z + 0.42, true) }
    }
  }
}

// ---------------------------------------------------------------------------
// The building round the bowl (2009): the home-plate block, the roofed strip
// behind the ramps, the terraces along the lines. Its outer line comes from
// the lidar; a station's ray meets it at depth `O`.
type Zone = 'A' | 'G' | 'B' | 'C' // block, gap at the ramp, corner block, terrace
const EDGE: [XY, Zone][] = [ // each corner with the zone that follows it
  [[0, -135.8], 'A'], [[13.2, -135], 'A'], [[26.2, -131.5], 'A'], [[35.2, -126.8], 'A'], [[48.2, -118.5], 'A'], [[47.7, -101.5], 'G'], [[64.2, -88], 'G'], [[77.2, -71.3], 'B'], [[82.2, -71], 'B'], [[92.2, -50.5], 'C'], [[99.2, -20], 'C'], [[106, 0], 'C'], [[107.6, 12], 'C'],
]
/** The parameter whose ray passes through plan point c, and the depth there. */
function ray(c: XY): [number, number] {
  let a = 0, b = 9
  const f = (q: number) => { const s = at(q); return s.dir[0] * (c[1] - s.u[1]) - s.dir[1] * (c[0] - s.u[0]) }
  for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (f(m) > 0) a = m; else b = m }
  const s = at(a)
  return [a, (c[0] - s.u[0]) * s.dir[0] + (c[1] - s.u[1]) * s.dir[1]]
}
const CORNER = EDGE.map(([c, z]) => ({ c, z, r: c[0] ? ray(c) : ([0, 135.8 - 74.5] as [number, number]) }))
const tC = CORNER.find((c) => c.z === 'C')!.r[0]
const WELL: XY[] = [[0, -129.6], [8.2, -129.6], [8.21, -128.4], [33.2, -117.6]] // the roof's set-back edge over the front (lidar)
function hit(s: St, line: XY[]): number {
  let best = Infinity
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], den = s.dir[0] * ey - s.dir[1] * ex
    if (Math.abs(den) < 1e-9) continue
    const wx = a[0] - s.u[0], wy = a[1] - s.u[1], d = (wx * ey - wy * ex) / den, f = (wx * s.dir[1] - wy * s.dir[0]) / den
    if (f > -1e-6 && f < 1 + 1e-6 && d > 0) best = Math.min(best, d)
  }
  return best
}
type Sect = { a: Side; O: number }
function outer(p: Parts, D: boolean) {
  const qCore = Math.max(...HALF.filter((h, k) => (D || k % 2 === 0) && h.L > CORE).map((h) => h.q))
  const { conc, white, dark, win } = p
  const zq = (a: St, d: number) => 32.2 - 0.14 * (Math.max(d, 33) - 34) - 0.45 * Math.max(0, a.q - 1)
  const lineOf = (i: number): XY[] => [CORNER[i].c, CORNER[i + 1].c]
  for (const side of [-1, 1]) {
    const face: Record<Zone, XY[]> = { A: [], G: [], B: [], C: [] }
    for (let i = 0; i < CORNER.length - 1; i++) {
      const c0 = CORNER[i], c1 = CORNER[i + 1], z = c0.z
      const qs = [c0.r[0], ...HALF.map((h) => h.q).filter((q, k) => (D || k % 2 === 0) && q > c0.r[0] + 0.06 && q < c1.r[0] - 0.06), c1.r[0]]
      if (D && z === 'A') for (const w of WELL.slice(1)) { const q = ray(w)[0]; if (q > c0.r[0] + 0.004 && q < c1.r[0] - 0.004) qs.push(q) }
      qs.sort((a, b) => a - b)
      const se: Sect[] = qs.map((q, k) => { const s = at(q); return { a: on(s, side), O: k === 0 ? c0.r[1] : k === qs.length - 1 ? c1.r[1] : hit(s, lineOf(i)) } })
      const draw = (from: Sect[], pr: (x: Sect) => DZ[], parts: Part[]) => loft(from.map((x) => pr(x).map(([d, h]) => P(x.a, d, h))), parts, [0, 0, 1], 0)
      const inn = (x: Sect) => (z === 'C' ? ringIn(x.a) : dOut(x.a) - 1) // under the deck, or against the rim where the deck is lower
      let last: ((x: Sect) => DZ[]) | null = null
      if (z === 'A') {
        // canted glass between a tan band and the recessed ground floor (k1)
        const low = (x: Sect, t: number): DZ[] => [[x.O, 24.3], [x.O - 1.6, 13.6], [x.O - 3, 13.6], [x.O - 3, 0]].map(([d, h]) => [d, Math.min(h, t)] as DZ)
        const lowParts = [win, conc, dark]
        for (let k = 0; k < se.length - 1; k++) {
          const two = [se[k], se[k + 1]], w = two.map((x) => hit(x.a, WELL)), m = at((two[0].a.q + two[1].a.q) / 2), open = D && w[0] < 1e3 && w[1] < 1e3
          if (open) {
            const deep = m.u[0] + m.dir[0] * 56 < 8.2 ? 24.4 : 28, E = (x: Sect) => hit(x.a, WELL)
            const f = (x: Sect): DZ[] => { const q = E(x); return [[inn(x), zq(x.a, inn(x))], [33, zq(x.a, 33)], [q, zq(x.a, q)], [q, zq(x.a, q) - 0.9], [q - 0.5, zq(x.a, q) - 0.9], [q - 0.5, deep], [x.O - 0.6, deep], [x.O - 0.6, 28.9], [x.O, 28.9], ...low(x, 99)] }
            draw(two, f, [white, white, white, white, dark, conc, conc, conc, conc, ...lowParts])
            if (k === 0 || (k === se.length - 2 && i === 0)) void 0
          } else {
            const f = (x: Sect): DZ[] => [[inn(x), zq(x.a, inn(x))], [33, zq(x.a, 33)], [x.O, zq(x.a, x.O)], [x.O, zq(x.a, x.O) - 1.1], ...low(x, 99)]
            draw(two, f, [white, white, white, conc, ...lowParts])
            last = f
          }
          face.A.push([X0 + side * (two[0].a.u[0] + two[0].a.dir[0] * two[0].O), two[0].a.u[1] + two[0].a.dir[1] * two[0].O])
        }
        // the steps between the wells and the full roof
        if (D) for (const w of [WELL[1], WELL[3]]) {
          const [q, dw] = ray(w); if (q < c0.r[0] - 1e-6 || q > c1.r[0] + 1e-6) continue
          const a = on(at(q), side), O = hit(a, lineOf(i))
          if (w === WELL[1]) slice(conc, a, [[dw - 1.5, 24.2], [O - 0.3, 24.2], [O - 0.3, 28.9], [dw - 1.5, 28.9]], 0.3)
          else slice(conc, a, [[dw - 0.8, 27.8], [O - 0.02, 27.8], [O - 0.02, zq(a, O) + 0.08], [dw - 0.8, zq(a, dw - 0.8) + 0.08]], 0.3)
          if (w === WELL[3]) { const c = P(a, O - 0.35, 0); block(conc, [c[0], c[1]], alongN(a), 0.6, 0.6, 24.4, zq(a, O) + 0.15, true) }
        }
      } else {
        const zi = (x: Sect) => 31.4 - 0.05 * (x.O - x.a.L)
        const f = z === 'G' ? (x: Sect): DZ[] => [[inn(x), 31.4], [x.O, zi(x)], [x.O, zi(x) - 1.1], [x.O - 2.2, zi(x) - 1.1], [x.O - 2.2, 0]]
          : z === 'B' ? (x: Sect): DZ[] => [[inn(x), 31.4], [x.O, zi(x)], [x.O, zi(x) - 1.1], [x.O - 1.4, zi(x) - 1.1], [x.O - 1.4, 25], [x.O - 0.3, 25], [x.O - 0.3, 13], [x.O - 1.6, 13], [x.O - 1.6, 0]]
            : (x: Sect): DZ[] => [[inn(x), 24.4], [x.O - 0.8, 24.4], [x.O - 0.8, 25.4], [x.O - 0.3, 25.4], [x.O - 0.3, 13], [x.O - 1.6, 13], [x.O - 1.6, 0]]
        draw(se, f, z === 'G' ? [white, white, white, dark] : z === 'B' ? [white, white, white, conc, conc, conc, conc, dark] : [conc, conc, conc, conc, conc, dark])
        last = f
        // beyond the closed building under the deck, the ring's own back
        for (let k = 0; k < se.length - 1; k++) if (se[k + 1].a.q > qCore + 0.01) { const [x, y] = [se[k], se[k + 1]], h = f(x)[0][1]; quad(conc, [P(x.a, inn(x), 0), P(y.a, inn(y), 0), P(y.a, inn(y), h), P(x.a, inn(x), h)], [-outN(x.a)[0], -outN(x.a)[1], 0]) }
      }
      // close the section where the next zone is a different one
      const nx = CORNER[i + 1].z, cap = (x: Sect, f: (x: Sect) => DZ[], s: 1 | -1) => { const q = f(x); slice(z === 'A' || z === 'C' ? conc : dark, x.a, [[q[0][0], 0], ...q], 0, s) }
      if (last && (nx !== z || i === CORNER.length - 2)) cap(se[se.length - 1], last, side as 1 | -1)
      if (last && i > 0 && CORNER[i - 1].z !== z) cap(se[0], last, -side as 1 | -1)
      if (D) outerDetail(p, side, z, se, i)
    }
    if (D) royals(p, side)
    // the pier under the tip of the deck and the stair landings beside it (2019)
    const pier = on(at(8.45), side), c = P(pier, 4, 0)
    block(conc, [c[0], c[1]], alongN(pier), 0.8, 2.2, 0, zu(pier, 2) + 0.1)
    if (D) for (const h of [14.2, 19]) { solid([[97.4, 13.6], [105.6, 12.9], [102.4, 20.5], [98.2, 23.5]].map(([x, y]): XY => [X0 + side * x, y]), h, h + 0.5, conc, conc); for (const [x, y] of [[104.2, 14.2], [101.9, 19.9], [98.8, 22.2]] as XY[]) if (h > 15) block(conc, [X0 + side * x, y], [1, 0], 0.3, 0.3, 0, h + 0.1) }
  }
}
/** Fins on the front, seams on the screens, piers of the ground floor, posts behind the ramps. */
function outerDetail(p: Parts, side: number, z: Zone, se: Sect[], i: number) {
  const { conc, dark, white } = p
  const a = se[0], b = se[se.length - 1], A = P(a.a, a.O, 0), B = P(b.a, b.O, 0), l = Math.hypot(B[0] - A[0], B[1] - A[1]), u: XY = [(B[0] - A[0]) / l, (B[1] - A[1]) / l]
  let n: XY = [-u[1], u[0]]
  const o = outN(a.a)
  if (n[0] * o[0] + n[1] * o[1] < 0) n = [-n[0], -n[1]]
  const cs = n[0] * o[0] + n[1] * o[1] // the rays cross the wall at a slant
  const q = (t: number, d: number, h: number): V3 => [A[0] + u[0] * t + n[0] * d, A[1] + u[1] * t + n[1] * d, h]
  const xy = (t: number, d: number) => q(t, d, 0).slice(0, 2) as XY
  if (z === 'A') {
    const m = Math.round(l / 3)
    for (let k = i === 0 && side > 0 ? 0 : 1; k <= m; k++) if (k < m || i < 4) { const t = (l * k) / m; beam(conc, q(t, 0.02, 28.6), q(t, -0.05, 24.2), 0.2, 0.3); beam(conc, q(t, -0.05, 24.3), q(t, 0.02 - 1.62 * cs, 13.5), 0.18, 0.34) }
    const g = Math.max(1, Math.round(l / 8.5))
    for (let k = 0; k < g; k++) block(conc, xy((l * (k + 0.5)) / g, -2.2 * cs), u, 0.8, 0.6, 0, 13.7)
  } else if (z === 'C' || z === 'B') {
    const m = Math.max(1, Math.round(l / 3.6))
    for (let k = 1; k <= m; k++) block(dark, xy((l * (k - 0.5)) / m, -0.3 * cs), u, 0.09, 0.12, 13.1, z === 'B' ? 24.9 : 25.3, true)
    // the blue awnings' posts are left out; a rail on the terrace
    if (z === 'C') { beam(white, q(0, -0.55 * cs, 26.2), q(l, -0.55 * cs, 26.2), 0.12, 0.12); for (let k = 0; k <= Math.round(l / 6); k++) block(white, xy((l * k) / Math.round(l / 6), -0.55 * cs), u, 0.07, 0.07, 25.3, 26.2) }
  } else for (let k = 1; k < Math.round(l / 5); k++) block(conc, xy((l * k) / Math.round(l / 5), -1.6 * cs), u, 0.4, 0.4, 0, 29.6)
}

/** "Royals" in the club's script on the left-field screen (k1, 2013): paler than the panels, reading from outside. */
function royals(p: Parts, side: number) {
  if (side > 0) return // the 2017 aerial shows the right-field screen without it
  const line = CORNER.slice(8, 12).map(({ c }): XY => [X0 - c[0], c[1]]), len: number[] = [0]
  for (let i = 1; i < line.length; i++) len.push(len[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]))
  // seen from outside (the west) the word runs from the outfield end towards home
  const S = 7.2, start = 37, place = (u: number, v: number, w: number): V3 => {
    const s = start - u * S; let i = 0
    while (i < line.length - 2 && len[i + 1] < s) i++
    const t = (s - len[i]) / (len[i + 1] - len[i]), a = line[i], b = line[i + 1], l = len[i + 1] - len[i], n: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], g = n[0] < 0 ? 1 : -1
    return [mix(a[0], b[0], t) + n[0] * g * (w - 0.32), mix(a[1], b[1], t) + n[1] * g * (w - 0.32), 15.2 + v * S]
  }
  const pen = new Pen()
  // R with its swash, then o y a l s on a slightly rising line, the tail under them
  pen.moveTo([0.42, 1.06]).cubicTo([0.36, 0.7], [0.3, 0.45], [0.2, 0.2], 5)
  pen.moveTo([0.0, 0.82]).cubicTo([0.05, 1.3], [0.95, 1.35], [0.92, 0.92], 9).cubicTo([0.9, 0.68], [0.6, 0.6], [0.38, 0.62], 5)
  pen.moveTo([0.5, 0.62]).cubicTo([0.7, 0.5], [0.78, 0.2], [1.02, 0.24], 6)
  pen.circle([1.3, 0.46], 0.17, 0.23, 9)
  pen.moveTo([1.64, 0.72]).cubicTo([1.58, 0.4], [1.66, 0.22], [1.94, 0.42], 5)
  pen.moveTo([2.0, 0.74]).cubicTo([1.96, 0.4], [1.9, 0.05], [1.62, -0.06], 6)
  pen.circle([2.34, 0.5], 0.17, 0.22, 9)
  pen.moveTo([2.55, 0.74]).cubicTo([2.52, 0.45], [2.55, 0.28], [2.74, 0.4], 4)
  pen.moveTo([3.0, 1.2]).cubicTo([2.9, 0.8], [2.8, 0.36], [3.04, 0.34], 6)
  pen.moveTo([3.62, 0.78]).cubicTo([3.4, 0.9], [3.24, 0.68], [3.44, 0.56], 5).cubicTo([3.66, 0.44], [3.5, 0.26], [3.22, 0.36], 5)
  strokes(p.white, pen.paths, { width: 0.105, depth: 0.32, place })
}

// ---------------------------------------------------------------------------
/** The two spiral ramps (1973): a real helix of about three and a half turns round an open eye (lidar). */
function ramps(p: Parts, D: boolean) {
  const { conc } = p, C: XY = [62.3, -102.7], RO = 14.6, RI = 7, PITCH = 4.05, TOP = 24.1, N = D ? 16 : 10, turns = (TOP - 9.6) / PITCH, n = Math.round(turns * N), B = D ? 1.1 : 1.3, th = 0.55, wall = 0.3
  for (const s of [-1, 1]) {
    const sect = (k: number): V3[] => {
      const back = ((n - k) / N) * 2 * Math.PI, g = (50 * Math.PI) / 180 - back, z = TOP - (back / (2 * Math.PI)) * PITCH, c = Math.cos(g) * (s < 0 ? 1 : -1), q = Math.sin(g)
      const R = (r: number, h: number): V3 => [X0 + s * C[0] + r * c, C[1] + r * q, z + h]
      return [R(RI, -th), R(RI, B), R(RI + wall, B), R(RI + wall, 0), R(RO - wall, 0), R(RO - wall, B), R(RO, B), R(RO, -th), R(RI, -th)]
    }
    const st = Array.from({ length: n + 1 }, (_, k) => sect(k))
    loft(st, Array(8).fill(conc), [0, 0, 1], 3)
    for (const [q, o] of [[st[0], st[1]], [st[n], st[n - 1]]] as const) {
      const dir: V3 = [q[0][0] - o[0][0], q[0][1] - o[0][1], 0]
      for (const [i, j, k, l] of [[0, 3, 4, 7], [0, 1, 2, 3], [4, 5, 6, 7]]) quad(conc, [q[i], q[j], q[k], q[l]], dir)
    }
    // the columns between the turns
    for (let k = 0; k < (D ? 12 : 6); k++) {
      const g = (k / (D ? 12 : 6)) * 2 * Math.PI + 0.35, r = 13.6
      block(conc, [X0 + s * C[0] + r * Math.cos(g), C[1] + r * Math.sin(g)], [Math.cos(g), Math.sin(g)], 0.35, 0.35, 0, 20.4 + (((s < 0 ? 1 : -1) * Math.cos(g) > 0.75 ? 0 : 0)))
      if (D && k % 2) block(conc, [X0 + s * C[0] + 7.9 * Math.cos(g), C[1] + 7.9 * Math.sin(g)], [Math.cos(g), Math.sin(g)], 0.3, 0.3, 0, 20.4)
    }
  }
}

// ---------------------------------------------------------------------------
// The crown scoreboard (2008): 25 m wide, narrower at the back (lidar).
const SY = 108.2, BTOP = 44, FOOT = 16, VEE = 12.4
function scoreboard(p: Parts, D: boolean) {
  const { dark, gold, win, white } = p
  const plan: XY[] = [[-12.5, SY], [12.5, SY], [10, SY + 5.6], [7, SY + 7.4], [-7, SY + 7.4], [-10, SY + 5.6]].map(([x, y]) => [X0 + x, y])
  prism(plan, FOOT, BTOP, dark, dark)
  // the V-shaped foot
  const F = (x: number, y: number, z: number): V3 => [X0 + x, SY + y, z]
  for (const s of [-1, 1]) {
    quad(dark, [F(0, 0, VEE), F(s * 12.5, 0, FOOT), F(s * 10, 5.6, FOOT), F(0, 5.6, VEE)], [0, 0, -1])
    quad(dark, [F(0, 5.6, VEE), F(s * 10, 5.6, FOOT), F(s * 7, 7.4, FOOT), F(0, 7.4, VEE)], [0, 0, -1])
  }
  quad(dark, [F(-12.5, 0, FOOT), F(0, 0, VEE), F(12.5, 0, FOOT), F(12.5, 0, FOOT)], [0, -1, 0])
  quad(dark, [F(-7, 7.4, FOOT), F(0, 7.4, VEE), F(7, 7.4, FOOT), F(7, 7.4, FOOT)], [0, 1, 0])
  // the screen, set in a raised frame
  const scr: XY[] = [[-11.7, 43.2], [-11.7, 16.7], [0, 13.4], [11.7, 16.7], [11.7, 43.2]], w = 0.09
  for (let i = 1; i < 4; i++) quad(win, [F(scr[0][0], -w, scr[0][1]), F(scr[i][0], -w, scr[i][1]), F(scr[i + 1][0], -w, scr[i + 1][1]), F(scr[i + 1][0], -w, scr[i + 1][1])], [0, -1, 0])
  const rim: XY[] = [[-12.5, 44], [-12.5, 16], [0, 12.4], [12.5, 16], [12.5, 44]], fr = 0.3
  for (let i = 0; i < 5; i++) {
    const j = (i + 1) % 5
    quad(dark, [F(scr[i][0], -fr, scr[i][1]), F(scr[j][0], -fr, scr[j][1]), F(rim[j][0], -fr, rim[j][1]), F(rim[i][0], -fr, rim[i][1])], [0, -1, 0])
    const m: XY = [(scr[i][0] + scr[j][0]) / 2, (scr[i][1] + scr[j][1]) / 2]
    quad(dark, [F(scr[i][0], -fr, scr[i][1]), F(scr[j][0], -fr, scr[j][1]), F(scr[j][0], 0, scr[j][1]), F(scr[i][0], 0, scr[i][1])], [-m[0], 0, 28 - m[1]])
    quad(dark, [F(rim[i][0], -fr, rim[i][1]), F(rim[j][0], -fr, rim[j][1]), F(rim[j][0], 0, rim[j][1]), F(rim[i][0], 0, rim[i][1])], [m[0], 0, m[1] - 28])
  }
  // the pedestal
  prism([[-6.5, 1], [6.5, 1], [6.5, 5.8], [-6.5, 5.8]].map(([x, y]): XY => [X0 + x, SY + y]), 0, 14.6, dark, dark)
  // the crown: four tips, three round scallops, a plain band (2014, 2017)
  const TIP = 50.6, DIP = 46.3, hw = 0.55, y0 = -0.35, y1 = 0.6, c: XY[] = [[-12.5, BTOP], [12.5, BTOP]], tip = [-12.5 + hw, -4, 4, 12.5 - hw], sn = D ? 12 : 6
  for (let i = 3; i >= 1; i--) {
    c.push([tip[i] + hw, TIP])
    const a = tip[i - 1] + hw, b = tip[i] - hw, m = (a + b) / 2, r = (b - a) / 2
    for (let k = 0; k <= sn; k++) { const t = (k / sn) * Math.PI; c.push([m + r * Math.cos(t), TIP - (TIP - DIP) * Math.sin(t)]) }
  }
  c.push([tip[0] - hw, TIP])
  const q = ccw(c)
  for (const [i, j, k] of triangulate(q)) for (const [y, n] of [[y0, -1], [y1, 1]]) quad(gold, [F(q[i][0], y, q[i][1]), F(q[j][0], y, q[j][1]), F(q[k][0], y, q[k][1]), F(q[k][0], y, q[k][1])], [0, n, 0])
  for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; quad(gold, [F(a[0], y0, a[1]), F(b[0], y0, b[1]), F(b[0], y1, b[1]), F(a[0], y1, a[1])], [b[1] - a[1], 0, -(b[0] - a[0])]) }
  const bn = D ? 6 : 3, r = 0.85
  for (const t of tip) lathe(gold, X0 + t, SY + 0.12, [[0.3, TIP - 0.1], ...Array.from({ length: bn + 1 }, (_, k): [number, number] => { const g = -Math.PI / 2 + 0.36 + (k / bn) * (Math.PI - 0.36); return [Math.max(0, r * Math.cos(g)), TIP + 1.55 + r * Math.sin(g)] })], D ? 12 : 6)
  // the frame behind the crown
  prism([[-9.5, 1.6], [9.5, 1.6], [8.2, 5], [6, 6.6], [-6, 6.6], [-8.2, 5]].map(([x, y]): XY => [X0 + x, SY + y]), BTOP - 0.1, 46.1, dark, dark)
  if (!D) return
  // pale ribs down the sides and the back (2014 pano)
  for (let i = 1; i < 6; i++) {
    const a = plan[i], b = plan[(i + 1) % 6], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m = Math.max(2, Math.round(l / 1.15))
    for (let k = 0; k < m; k++) block(white, [a[0] + u[0] * (l * (k + 0.5)) / m, a[1] + u[1] * (l * (k + 0.5)) / m], u, 0.26, 0.16, FOOT + 0.7, BTOP - 0.7, true)
  }
  // the line score's strip under the picture
  for (const z of [19.6]) block(dark, [X0, SY - 0.1], [1, 0], 11.7, 0.16, z, z + 0.25, true)
}

/** The outfield light standards: four columns each under a curved truss (lidar). */
function lights(p: Parts, D: boolean) {
  const line: XY[] = [[11.4, 119.2], [24, 116.4], [36.8, 111.4], [48.8, 104.6]]
  for (const s of [-1, 1]) {
    const q = line.map(([x, y]): XY => [X0 + s * x, y])
    for (const c of q) if (D) { cylinder(p.white, c, 0.55, 0, 52.7, 10, p.white); block(p.conc, c, [1, 0], 1, 1, 0, 11.6) } else block(p.white, c, [1, 0], 0.6, 0.6, 0, 52.7)
    lightTruss(p, q, 52.5, 55.5, D, [X0, 0])
  }
  // the parapet at the edge of the concourse over the fountains
  for (const s of [-1, 1]) {
    const pt = (a: number, r: number, z: number): V3 => [X0 + s * r * Math.sin((a * Math.PI) / 180), HY + r * Math.cos((a * Math.PI) / 180), z]
    const as = Array.from({ length: D ? 9 : 6 }, (_, k) => 6.5 + (k * 22.5) / (D ? 8 : 5)), sec = (a: number) => [pt(a, 143.6, 0), pt(a, 143.6, 11.6), pt(a, 144.2, 11.6), pt(a, 144.2, 0)]
    loft(as.map(sec), [p.dark, p.conc, p.conc], [0, 0, 1], 1)
    for (const [a, o] of [[as[0], as[1]], [as[as.length - 1], as[0]]]) { const q = sec(a), r = sec(o); quad(p.conc, q, [q[0][0] - r[0][0], q[0][1] - r[0][1], 0]) }
  }
}

// ---------------------------------------------------------------------------
/** Detail in the upper deck: aisles, stair mouths, the booth over home plate, the rim's rail. */
function seatDetail(p: Parts, ring: Side[], mid: number) {
  const { conc, white, seats, win } = p
  const step = (a: Side, i: number): V3 => P(a, i * 2, zd(a, i * 2))
  for (let k = 1; k < ring.length - 1; k++) {
    const a = ring[k], m = Math.abs(k - mid), t = alongN(a), top = Math.floor((a.L - 0.75) / 2), booth = m <= 3
    if (m % 2 === 1 && a.L > 17) {
      // one aisle down to the stair mouth, two from there to the front
      aisle(conc, step(a, 6), step(a, top), top - 6, t, 1.2)
      mouth({ conc, steel: p.dark }, P(a, 7.4, zd(a, 7.4) - 0.2), outN(a), 3.4, 2.9, 4.6, 0.9)
      if (!booth) for (const j of [-1, 1]) {
        // on the straight rows between this station and the next
        const b = ring[k + j], on2 = (i: number): V3 => { const p0 = step(a, i), p1 = step(b, i), l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); return mix3(p0, p1, 2.5 / l) }
        const p0 = step(a, 2), p1 = step(b, 2)
        aisle(conc, on2(0.12), on2(5), 5, [p1[0] - p0[0], p1[1] - p0[1]], 1.1)
      }
    } else if ((m % 2 === 0 || a.L <= 17) && top >= 2 && !booth) aisle(conc, step(a, 0.12), step(a, top), top, t, 1)
    // the rail round the open rim
    if (a.q > QR + 0.05) { const b = ring[k + (k > mid ? -1 : 1)], h = 1.05; beam(white, P(a, a.L, zr(a) + h), P(b, b.L, zr(b) + h), 0.13, 0.13); const c = P(a, a.L, 0); block(white, [c[0], c[1]], t, 0.07, 0.07, zr(a) - 0.1, zr(a) + h) }
  }
  // the glazed booth in the deck's front over home plate (2014)
  const bo = ring.slice(mid - 3, mid + 4), pr = (): DZ[] => [[0.4, 18.2], [0.4, 18.9], [2.2, 19.5], [2.2, 21.4], [1.7, 21.4], [1.7, 21.8], [6.4, 23.7], [6.4, 20.5]]
  loft(bo.map((a) => pr().map(([d, z]) => P(a, d, z))), [seats, seats, win, conc, conc, seats, conc], [0, 0, 1], 5)
  for (const [a, s] of [[bo[0], -1], [bo[6], 1]] as const) slice(conc, a, [[0.35, 17.7], ...pr().slice(1).map(([d, z]): DZ => [d - (z < 21.6 && d < 2 ? 0.08 : 0), z === 21.4 ? z - 0.08 : z + 0.12]), [6.5, 20]], 0.2, 'both'), void s
  for (const a of bo.slice(1, -1)) { const c = P(a, 2.1, 0); block(conc, [c[0], c[1]], alongN(a), 0.16, 0.16, 19.4, 21.5) }
}

/** The field-level seats, the outfield and the fountain terraces at their real heights: the map's flat ground hides them. */
function field(p: Parts, ring: Side[]) {
  const { conc, white, seats, dark, gold } = p
  // near the foul poles the lower rows turn away from the deck above them (lidar)
  const bend = (a: Side): Side => {
    if (a.q <= 7) return a
    const T: [XY, number][] = [[UP[7][1], UP[7][4]], [[0.875, -0.485], 22.7], [[0.993, -0.115], 26]], i = a.q < 8 ? 0 : 1, t = a.q - 7 - i
    return { ...a, dir: [mix(T[i][0][0], T[i + 1][0][0], t), mix(T[i][0][1], T[i + 1][0][1], t)], w: mix(T[i][1], T[i + 1][1], t) }
  }
  // field-level seats: a front bank, a cross walk, a rear bank running in under the club
  const ext = [[97.6, 46], [96.5, 57]].map(([x, y]): St => ({ q: 9, u: [x, y], dir: [1, 0], L: 0, k: 0, w: y > 50 ? 20 : 25 }))
  const all: Side[] = [...[...ext].reverse().map((a) => on(a, -1)), ...ring.map(bend), ...ext.map((a) => on(a, 1))]
  const F = 5, G = 4, tip = (a: St) => Math.max(0, Math.min(1, (a.q - 7) / 2))
  const pr = (a: St): DZ[] => {
    const f = tip(a), z0 = mix(1.1, 2.2, f), out: DZ[] = [[-a.w, 0], [-a.w, z0 + 0.9], [-a.w + 0.3, z0 + 0.9]]
    const bank = (d0: number, d1: number, h0: number, h1: number, n: number) => { for (let i = 0; i < n; i++) { const h = mix(h0, h1, (i + 0.5) / n); out.push([mix(d0, d1, i / n), h], [mix(d0, d1, (i + 1) / n), h]) } }
    bank(-a.w + 0.3, -7, z0, 4.9, F); out.push([-7, 5], [-4.4, 5]); bank(-4.4, 5.2, 5.9, 9, G); out.push([5.2, 9.3], [8.06, 9.3])
    return out
  }
  const parts: Part[] = [dark, conc, conc, ...Array(2 * F - 1).fill(seats), conc, conc, conc, ...Array(2 * G - 1).fill(seats), conc, conc]
  loft(all.map((a) => pr(a).map(([d, z]) => P(a, d, z))), parts, [0, 0, 1], 1)
  for (const [a, s] of [[all[0], -1], [all[all.length - 1], 1]] as const) slice(conc, a, [...pr(a), [8.06, 0]], 0, s as 1 | -1)
  for (let k = 0; k < all.length - 1; k++) if (Math.min(all[k].L, all[k + 1].L) < CORE + 3) quad(conc, [P(all[k], 8.06, 0), P(all[k + 1], 8.06, 0), P(all[k + 1], 8.06, 9.3), P(all[k], 8.06, 9.3)], [all[k].s, 0, 0])
  for (let k = 2; k < all.length - 2; k += 2) { const a = all[k], q = pr(a); aisle(conc, P(a, -a.w + 0.3, mix(1.1, 2.2, tip(a))), P(a, -7, 4.9), F, alongN(a), 1.1); void q }
  // the dugouts' roofs
  for (const s of [-1, 1]) for (const k of [7, 8]) { const a = on(HALF[k], s), c = P(a, -a.w + 1.4, 0); block(seats, [c[0], c[1]], alongN(a), 4.2, 1.9, 0, 2.7) }
  // the outfield round home plate, angles in degrees from centre field
  const pt = (a: number, r: number, z: number): V3 => [X0 + r * Math.sin((a * Math.PI) / 180), HY + r * Math.cos((a * Math.PI) / 180), z]
  const arc = (a0: number, a1: number, n: number, rz: DZ[], m: Part[], ref: number) => {
    const st = Array.from({ length: n + 1 }, (_, k) => { const a = mix(a0, a1, k / n); return rz.map(([r, z]) => pt(a, r, z)) })
    loft(st, m, [0, 0, 1], ref)
    for (const [q, o] of [[st[0], st[1]], [st[n], st[n - 1]]]) {
      const h: V3 = [q[0][0] - o[0][0], q[0][1] - o[0][1], 0], flat = ccw(rz as XY[]), pts = flat.map(([r, z]) => { const i = rz.findIndex((v) => v[0] === r && v[1] === z); return q[i] })
      for (const [i, j, l] of triangulate(flat)) quad(conc, [pts[i], pts[j], pts[l], pts[l]], h)
    }
  }
  const rows = (r0: number, r1: number, z0: number, z1: number, n: number) => Array.from({ length: n }, (_, i): DZ[] => { const z = mix(z0, z1, (i + 0.5) / n); return [[mix(r0, r1, i / n), z], [mix(r0, r1, (i + 1) / n), z]] }).flat()
  const S = (n: number) => Array<Part>(2 * n - 1).fill(seats)
  // right-centre: the porch, the basins, the rear wall
  const basin: DZ[] = [[130.8, 0], [130.8, 7.5], [131.6, 7.5], [131.6, 6.6], [143.7, 6.6], [143.7, 0]]
  arc(8.5, 28.5, 6, [[126, 0], [126, 4], [126.4, 4], [126.4, 3.8], [130.9, 3.8], [130.9, 0]], [dark, conc, conc, conc, conc], 1)
  arc(8.5, 28.5, 6, basin, [dark, dark, dark, dark, conc], 1)
  // left-centre: four rows, the basins, a bank of seats behind
  arc(-28.5, -8.5, 6, [[126, 0], [126, 3], ...rows(126.4, 130.9, 2.6, 4.6, 3), [130.9, 0]], [dark, conc, ...S(3), conc], 1)
  arc(-19, -8.5, 3, basin, [dark, dark, dark, dark, conc], 1)
  arc(-28.5, -19, 3, [[130.8, 0], [130.8, 7.5], [131.6, 7.5], [131.6, 6.6], [135.4, 6.6], ...rows(135.4, 143.2, 7.4, 10.2, 4), [143.7, 10.2], [143.7, 0]], [dark, dark, dark, dark, conc, ...S(4), conc, conc], 1)
  // the black blocks between the falls
  for (const a of [11.5, 16.5, 21.5, 26.5, -11.5, -16.5, -21.5, -26.5]) { const c = pt(a, 131.4, 0); block(dark, [c[0], c[1]], [Math.cos((a * Math.PI) / 180), -Math.sin((a * Math.PI) / 180)], 2.6, 1.1, 0, 8.3) }
  // the seats by the taproom and by the Hall of Fame
  for (const s of [-1, 1]) arc(s * (s > 0 ? 29.5 : 42), s * (s > 0 ? 42 : 29.5), 4, [[121, 0], [121, 5.4], ...rows(121.4, 137, 4.7, 9.9, 7), [137, 0]], [dark, conc, ...S(7), conc], 1)
  // the batter's-eye wings at the scoreboard's foot and the wall in front
  arc(-8, 8, 4, [[126, 0], [126, 2.6], [127, 2.6], [130, 4.3], [140.4, 4.3], [140.4, 0]], [dark, conc, conc, conc, dark], 2)
  for (const s of [-1, 1]) {
    const w: XY[] = [[6.4, 109.4], [10.5, 107.6], [14, 104], [16.6, 99.2]], hz = [9.6, 9, 8, 7.4]
    for (let i = 0; i < 3; i++) { const a = w[i], b = w[i + 1], A: XY = [X0 + s * a[0], a[1]], B: XY = [X0 + s * b[0], b[1]], l = Math.hypot(B[0] - A[0], B[1] - A[1]); block(dark, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], [B[0] - A[0], B[1] - A[1]], l / 2 + 0.1, 0.2, 0, hz[i]) }
  }
  // the foul poles
  for (const s of [-1, 1]) block(gold, [X0 + s * 71.8, 38.5], [1, 0], 0.22, 0.22, 0, 27)
  // the two open roofs of the left- and right-field concourse the map does not have (lidar)
  for (const [q, z] of [[[[-68.5, 92], [-51.5, 103.5], [-34, 110.5], [-37, 117], [-54, 110], [-69.5, 101.5]], 15], [[[51.5, 99.5], [64, 93], [71.5, 86.5], [75, 91], [66, 98.5], [54, 104.5]], 14.4]] as [XY[], number][]) {
    solid(ccw(q), z - 0.6, z, white, white)
    for (const [x, y] of q) { const m = q.reduce((v, w): XY => [v[0] + w[0] / 6, v[1] + w[1] / 6], [0, 0]); block(conc, [mix(x, m[0], 0.08), mix(y, m[1], 0.08)], [1, 0], 0.25, 0.25, 0, z - 0.5) }
  }
  // the round bar under the left light standard
  cylinder(conc, [-43, 101.5], 5.6, 0, 11.6, 14, conc); cylinder(conc, [-43, 102.5], 0.8, 11.5, 15.7, 6); solid(Array.from({ length: 14 }, (_, i): XY => [-43 + 6.6 * Math.cos((i / 7) * Math.PI), 102.5 + 6.6 * Math.sin((i / 7) * Math.PI)]), 15.6, 16.1, white, white)
}

const NAME = 'Kauffman Stadium', EXTRAS = { bearing: 47.3, height: 55.5, elevation: -PLAZA, replaces: ['relation/12661405'] }
const materials = (p: Parts) => [
  { part: p.conc, material: finish('ks-concrete', 0xcdc4b3) },
  { part: p.white, material: finish('ks-roof', 0xf1efe9) },
  { part: p.seats, material: finish('ks-seats', 0x4f74a8) },
  { part: p.dark, material: finish('ks-charcoal', 0x585d65) },
  { part: p.gold, material: finish('ks-crown-gold', 0xbb9d58) },
  { part: p.win, material: PALETTE.window },
  { part: p.lamp, material: FLOODLIGHT },
]

if (import.meta.main) {
  const id = 'kc-kauffman-stadium'
  await writeModel(id, finishGlb(NAME, materials(build(false)), EXTRAS, 5000))
  const parts = materials(build(true)), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
  for (const { part, material } of parts) console.log(material.name.padEnd(16), part.triangles)
  const glb = writeGlb(NAME, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...EXTRAS })
  const out = new URL(`../models/${id}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
  if (tris > 40000 || glb.length > 1_500_000) throw new Error('Detail budget exceeded')
}
