/**
 * World War Memorial Stadium, Greensboro, North Carolina (Harry Barton and
 * Leonard White Jr., 1926; roof 1930), the ballpark of North Carolina A&T and
 * a National Register landmark. Procedural, CC0-1.0, no textures.
 * bun generators/gso-war-memorial-stadium.ts writes both levels.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -79.77775,
 * 36.07975, near second base. z = 0 is the pavement before the portal, which
 * is about the level of the field.
 *
 * What makes it read as itself: the portal toward Yanceyville Street, three
 * round arches under a lettered frieze between two battered pylons with
 * stepped tops and flags; the curved, panelled wall to each side; the white
 * roof on dark trusses rising toward the field; the long bare concrete stand
 * that makes the plan a reversed J.
 *
 * Evidence
 * - OSM way/479968174 (outline; up to 2 m off the aerial, which gives the plan).
 * - Measured, NC OneMap state orthophotos ("free and unrestricted use"), tiles
 *   dated 2026-03-01 and 2018-02-03: every plan position. The covered part is a
 *   ring about one centre, symmetrical about the portal, as the nomination says.
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - National Register nomination GF0375 (Davyd Foard Hood, 2000): the parts and
 *   their materials, bays, the 1930 roof, bronze letters, wreaths and plaques.
 *   https://files.nc.gov/ncdcr/nr/GF0375.pdf
 * - No usable lidar covers Greensboro. Heights come from a camera fit of w4 to
 *   the aerial plan: pylon shoulders 9.7, their tops 11, frieze 8.2, ledge
 *   6.95, arches 5.3, capitals 3.85, side walls 6.5 (+-0.4). The postcard gives 11.1
 *   and 6.5; the west wall's shadow in 2026 gives 6.9. Half-depth stands 5.6 (w3, and
 *   the north stand's shadow); the shadow of the north stand's front wall grows from
 *   1.3 to 2.4 northward, so that stand climbs 2 m with the ground. Roof 8.1 behind and 11 in front (w4).
 * - Photos:
 *   w4: Upstateherd, "World War Memorial Stadium.jpg", CC BY-SA 4.0 (2015)
 *     https://commons.wikimedia.org/wiki/File:World_War_Memorial_Stadium.jpg
 *   w3: Baseball Bugs, "WWMS19890625.JPG", public domain (1989, the south side)
 *     https://commons.wikimedia.org/wiki/File:WWMS19890625.JPG
 *   w2: Baseball Bugs, "WWMS arches.JPG", public domain (the portal)
 *     https://commons.wikimedia.org/wiki/File:WWMS_arches.JPG
 *   pc: "World War Memorial Stadium, Greensboro, N.C.", UNC Libraries Commons,
 *     public domain mark (postcard, the whole front)
 *     https://www.flickr.com/photos/122654055@N06/22476811113/
 * - WORLD WAR MEMORIAL STADIUM is lettered after w4 (an exception to STYLE.md's
 *   "Famous signs": the user asked for real signs).
 * - State modelled: 2026. The canvas awnings of 1989 are gone, and so are the
 *   benches of most of the uncovered stand; red seats line its back rows.
 * - Estimated: the back of the north stand (no photo), the dressing room's
 *   height, the light masts' height (31 and 27, from shadows).
 * - Left out: the field and its fences, the ticket kiosks, the plaques' names,
 *   the press box's fittings.
 */
import { Part, type V3 } from './mesh'
import { FLOODLIGHT, finish, PALETTE } from './palette'
import { box, prism, quad, type XY } from './dc-nationals-park'
import { mix, rake, wall, writeLod, type Pair } from './clt-stadium-kit'
import { word } from './dur-wallace-wade'
import { archivolt, Face, onWall, pierced, type Opening } from './gso-ballpark'

const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]
/** The portal's frame: u to the right seen from the street, v in toward the field. */
const M: XY = [-46, -52.6], U: XY = [0.614, -0.789], V: XY = [0.789, 0.614]
const loc = (u: number, v: number): XY => [M[0] + U[0] * u + V[0] * v, M[1] + U[1] * u + V[1] * v]
/** The covered stand is a ring about one centre: `t` degrees round from the portal's axis, `r` metres out. */
const RC = 69.3, ring = (t: number, r: number): XY => { const a = (t * Math.PI) / 180; return loc(r * Math.sin(a), RC - r * Math.cos(a)) }
const RO = 68, RI = 47.5, TOP = 6.5, BACK = 5.7, LOW = 5.6, FRONT = 1
const END = 33.2, ROOF_E = 11.8

async function build(D: boolean) {
  const wallP = new Part(), conc = new Part(), roof = new Part(), dark = new Part(), terra = new Part(), lamp = new Part()
  const stucco = D ? new Part() : wallP, bench = D ? new Part() : roof, bronze = D ? new Part() : dark, win = D ? new Part() : dark, shingle = D ? new Part() : dark, pole = D ? new Part() : roof
  const n = D ? 10 : 6
  const range = (a: number, b: number, k: number) => Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k)

  // ---- the covered ring and the open bays at its right-hand end
  const step = D ? 14 : 10, T = range(-END, END, step)
  const pair = (t: number): Pair => ({ f: ring(t, RI), b: ring(t, RO - 0.35) })
  rake(T.map(pair), FRONT, () => BACK, () => conc, D ? 14 : 0, null, () => false)
  /** Benches: pale strips along a stand from pair a to pair b, a fraction of the way up. */
  const benches = (A: Pair, B: Pair, t0: number, t1: number, k: number, zf: number, zb: number, p: Part) => {
    for (let i = 0; i < k; i++) { const t = t0 + ((t1 - t0) * (i + 0.5)) / k, w = ((t1 - t0) / k) * 0.27, z = zf + (zb - zf) * t + (D ? 0.5 : 0.16)
      quad(p, [v3(mix(A.f, A.b, t - w), z), v3(mix(B.f, B.b, t - w), z), v3(mix(B.f, B.b, t + w), z + (D ? 0 : (zb - zf) * 2 * w)), v3(mix(A.f, A.b, t + w), z + (D ? 0 : (zb - zf) * 2 * w))], UP) }
  }
  for (const [a, b] of [[ROOF_E + 0.6, 21.5], [22.7, END]]) benches(pair(a), pair(b), 0.05, 0.97, D ? 14 : 6, FRONT, BACK, bench)
  // the parapet: a wall with its back and top, bay by bay outside
  const BAYS = 6, bay = (END - 8) / 5.5
  const outer = (t0: number, t1: number, zt: number) => {
    const W = new Face(ring(t0, RO), ring(t1, RO)), I = new Face(ring(t1, RO - 0.35), ring(t0, RO - 0.35))
    W.flat(wallP, 0, W.L, 0, zt); I.flat(wallP, 0, I.L, BACK - 0.1, zt); quad(wallP, [W.p(0, zt), W.p(W.L, zt), I.p(0, zt), I.p(I.L, zt)], UP)
    return W
  }
  for (const side of [-1, 1]) for (let i = 0; i < BAYS; i++) {
    const a = Math.min(END, 8 + bay * (i - 0.5)), b = 8 + bay * (i + 0.5), [t0, t1] = side > 0 ? [Math.max(6.6, a), b] : [-b, -Math.max(6.6, a)]
    const W = outer(t0, t1, TOP), L = W.L
    // recessed panels read as a proud frame: piers, a frieze and the angled corners of the lower panel
    for (const s of side > 0 ? [L - 0.35] : [0]) W.slab(wallP, s, s + 0.35, 0, TOP - 0.3, 0, 0.14)
    for (const s of side < 0 ? [L - 0.35] : [0]) if (i || D) W.slab(wallP, s, s + 0.35, 0, TOP - 0.3, 0, 0.14)
    W.slab(wallP, 0, L, 4.75, 5.05, 0, 0.14); W.slab(wallP, 0, L, TOP - 0.45, TOP + 0.12, -0.1, 0.16)
    if (D) { for (const [s, k] of [[0.35, 1], [L - 0.35, -1]]) quad(wallP, [W.p(s, 4.75, 0.12), W.p(s + 0.7 * k, 4.75, 0.12), W.p(s, 4.05, 0.12), W.p(s, 4.05, 0.12)], W.n)
      for (const s of side > 0 ? [L - 0.18] : [0.18]) W.flat(terra, Math.max(0, s - 0.17), Math.min(L, s + 0.17), 5.05, 6.05, 0.17) }
    if (i > 0 && D) W.flat(conc, L / 2 - 0.65, L / 2 + 0.65, 2, 3.4, 0.05) // the blocked windows, painted over
  }
  // the end walls of the ring, and the front wall below the first row
  for (const [t, k] of [[END, 1], [-END, -1]]) { const q = pair(t), h: V3 = [(ring(t + k, 60)[0] - ring(t, 60)[0]), ring(t + k, 60)[1] - ring(t, 60)[1], 0]; const o = ring(t, RO)
    quad(wallP, [v3(q.f, 0), v3(o, 0), v3(o, TOP), v3(q.f, FRONT + 0.6)], h); quad(wallP, [v3(q.f, FRONT - 0.2), v3(o, BACK - 0.4), v3(o, TOP), v3(q.f, FRONT + 0.6)], [-h[0], -h[1], 0]) }
  wall(conc, T.map((t) => ring(t, RI)), 0, () => FRONT, 1); wall(conc, T.map((t) => ring(t, RI)), 0, () => FRONT, -1)
  // the walk before the seats, with its wall to the field
  { const a = range(-END, END, step), P = a.map((t) => ring(t, RI)), Q = a.map((t) => ring(t, 43.6))
    for (let i = 0; i < step; i++) quad(conc, [v3(P[i], 0.6), v3(P[i + 1], 0.6), v3(Q[i + 1], 0.6), v3(Q[i], 0.6)], UP)
    wall(wallP, Q, 0, () => 0.6, 1); wall(wallP, Q, 0, () => 0.6, -1) }

  // ---- the open stand on the left: one deep section, then the long half-depth stem
  const deep: Pair[] = [[[-40.5, -11.2], [-53.2, -10.6]], [[-40.2, -1], [-51, -0.2]], [[-37.7, 7], [-47.6, 9.8]], [[-33.6, 15.4], [-41.6, 20.4]]].map(([f, b]) => ({ f: f as XY, b: b as XY }))
  const stem: Pair[] = [[[-29.6, 18.4], [-39.6, 22.8]], [[-20, 27.6], [-31, 33.6]], [[-9.4, 36], [-17.6, 43.6]], [[3.4, 45.6], [-4.6, 53.6]], [[14.6, 54.6], [8.6, 63.4]], [[27.4, 64], [21.6, 73]], [[40.4, 73.6], [34.2, 82.2]]].map(([f, b]) => ({ f: f as XY, b: b as XY }))
  const south: Pair[] = [[[-4.8, -58.3], [-5.8, -69.8]], [[7, -59], [7, -71]]].map(([f, b]) => ({ f: f as XY, b: b as XY }))
  const stand = (P: Pair[], zb: number, rows: number, side: 1 | -1) => {
    rake(P, FRONT, () => zb - 0.7, () => conc, D ? rows : 0, null, () => false)
    const B = P.map((q) => q.b); wall(wallP, B, 0, () => zb, side); wall(wallP, B, zb - 0.8, () => zb, side > 0 ? -1 : 1)
    const o = P.map((q) => mix(q.b, q.f, 0.03)); for (let i = 0; i + 1 < B.length; i++) quad(wallP, [v3(B[i], zb), v3(B[i + 1], zb), v3(o[i + 1], zb), v3(o[i], zb)], UP)
    wall(conc, P.map((q) => q.f), 0, () => FRONT, side > 0 ? -1 : 1)
    for (const [q, r] of [[P[0], P[1]], [P[P.length - 1], P[P.length - 2]]]) { const h: V3 = [q.f[0] - r.f[0], q.f[1] - r.f[1], 0]; quad(wallP, [v3(q.f, 0), v3(q.b, 0), v3(q.b, zb), v3(q.f, FRONT)], h); quad(wallP, [v3(q.f, FRONT - 0.1), v3(q.b, zb - 0.8), v3(q.b, zb), v3(q.f, FRONT)], [-h[0], -h[1], 0]) }
  }
  stand(deep, TOP, 14, -1); stand(south, LOW, 11, 1)
  for (let i = 0; i < 3; i++) { const a = deep[i], b = deep[i + 1]; if (i) benches(a, b, 0.84, 0.98, D ? 3 : 1, FRONT, TOP - 0.7, terra) }
  // the floors of the three passages between the stands
  for (const P of [[ring(-END, RI), [-40.5, -11.2], [-53.2, -10.6], ring(-END, RO)], [[-33.6, 15.4], [-29.6, 18.4], [-39.6, 22.8], [-41.6, 20.4]], [ring(END, RI), [-4.8, -58.3], [-5.8, -69.8], ring(END, RO - 0.4)]] as XY[][]) quad(conc, P.map((p) => v3(p, 0.55)), UP)
  // the press box at the head of the deep section
  { const a: XY = [-53.2, -10.6], b: XY = [-51.2, -1], q = 0.17, A = mix(a, [-40.5, -11.2], q), B = mix(b, [-40.2, -1], q); prism([a, b, B, A], 0, TOP + 2.2, wallP, shingle)
    const F = new Face(B, A), G = F.n[0] > 0 ? F : new Face(A, B); G.flat(win, 0.5, G.L - 0.5, TOP + 0.4, TOP + 1.7, 0.05) }
  benches(south[0], south[1], 0.04, 0.95, D ? 11 : 5, FRONT, LOW - 0.7, bench)
  // the stem climbs with the ground toward its far end, by the shadows of its front and back walls
  const parts = [wallP, conc, dark, bench], from = parts.map((p) => p.pos.length)
  stand(stem, LOW, 11, -1)
  benches(stem[0], stem[1], 0.04, 0.95, D ? 11 : 5, FRONT, LOW - 0.7, bench); benches(stem[1], { f: mix(stem[1].f, stem[2].f, 0.55), b: mix(stem[1].b, stem[2].b, 0.85) }, 0.04, 0.95, D ? 11 : 5, FRONT, LOW - 0.7, bench)
  // the passages down through the stem, seen from above as dark cuts
  for (const [a, b, c, d] of [[[-15.8, 45.2], [-14.2, 46.4], [-11.2, 42], [-12.8, 40.8]], [[7.4, 62.6], [9, 63.8], [12.6, 59], [11, 57.8]]] as XY[][]) {
    const z = [LOW - 0.35, LOW - 0.35, 3.6, 3.6]; quad(dark, [a, b, c, d].map((p, i) => v3(p, z[i])), UP) }
  // the walk along the stem and its wall to the field
  { const P: XY[] = [ring(-END, RI), [-40.2, -1], [-37.7, 7], [-33.6, 15.4], [-29.6, 18.4], [-20, 27.6], [3.4, 45.6], [15.6, 55.4]], Q: XY[] = [ring(-END, 43.6), [-35.6, -2], [-33.4, 5.4], [-29.8, 12.4], [-26, 15.2], [-15.6, 25], [8.6, 43.4], [22.8, 54.6]]
    for (let i = 0; i + 1 < P.length; i++) quad(conc, [v3(P[i], 0.6), v3(P[i + 1], 0.6), v3(Q[i + 1], 0.6), v3(Q[i], 0.6)], UP)
    wall(wallP, Q, 0, () => 0.6, 1); wall(wallP, Q, 0, () => 0.6, -1); quad(wallP, [v3(P[7], 0), v3(Q[7], 0), v3(Q[7], 0.6), v3(P[7], 0.6)], [1, 1, 0]) }
  parts.forEach((p, j) => { for (let i = from[j]; i < p.pos.length; i += 3) if (p.pos[i + 1] > 0.01) p.pos[i + 1] += Math.min(2, Math.max(0, (p.pos[i] + 36) * 0.8 + (-p.pos[i + 2] - 18) * 0.6) * 0.028) })
  // the blind arcade of the south stand and the dugouts
  { const F = new Face([-5.8, -69.8], [7, -71]), W = F.n[1] < 0 ? F : new Face([7, -71], [-5.8, -69.8]); for (let i = 0; i < 3; i++) if (D) W.flat(conc, W.L * (i + 0.5) / 3 - 0.7, W.L * (i + 0.5) / 3 + 0.7, 2.2, 3.7, 0.05)
    for (let i = 0; i < 4; i++) W.slab(wallP, Math.max(0, (W.L * i) / 3 - 0.2), Math.min(W.L, (W.L * i) / 3 + 0.2), 0, LOW - 0.3, 0, 0.14); W.slab(wallP, 0, W.L, 4.3, 4.6, 0, 0.14); W.slab(wallP, 0, W.L, LOW - 0.35, LOW + 0.1, -0.1, 0.16) }
  for (const [a, b] of [[[-32.6, 2.2], [-27.6, 12]], [[-16.2, -47.4], [-5.2, -51.2]]] as [XY, XY][]) { const F = new Face(a, b), ax: [V3, V3, V3] = [[F.u[0], F.u[1], 0], F.n, UP], c = F.p(F.L / 2, 1.15, 0); box(shingle, c, ax, [F.L / 2, 1.1, 1.15]) }
  // the dressing room past the south stand
  { const P: XY[] = [[8.2, -70.6], [16.8, -68.7], [15.2, -62.6], [8.4, -63.9]]; prism(P, 0, 3, wallP, null); const c: XY = [12.2, -66.5], a = mix(P[0], P[3], 0.5), e = mix(P[1], P[2], 0.5), R0 = mix(a, c, 0.6), R1 = mix(e, c, 0.6), Z = 4.5
    const O = P.map((p): XY => mix(c, p, 1.1)); quad(shingle, [v3(O[0], 2.95), v3(O[1], 2.95), v3(R1, Z), v3(R0, Z)], [0, -1, 1]); quad(shingle, [v3(O[2], 2.95), v3(O[3], 2.95), v3(R0, Z), v3(R1, Z)], [0, 1, 1]); quad(shingle, [v3(O[1], 2.95), v3(O[2], 2.95), v3(R1, Z), v3(R1, Z)], [1, 0, 1]); quad(shingle, [v3(O[3], 2.95), v3(O[0], 2.95), v3(R0, Z), v3(R0, Z)], [-1, 0, 1]); quad(shingle, O.map((p) => v3(p, 2.95)), DOWN) }

  // ---- the roof of 1930: pale sheeting on dark trusses, rising toward the field
  { const A = range(-END - 0.3, ROOF_E, D ? 12 : 8), R0 = RO + 0.6, R1 = 49.8, Z0 = 8.1, Z1 = 11, t = 0.22
    for (let i = 0; i + 1 < A.length; i++) { const [a, b, c, d] = [ring(A[i], R0), ring(A[i + 1], R0), ring(A[i + 1], R1), ring(A[i], R1)], o: V3 = [a[0] - d[0], a[1] - d[1], 0]
      quad(roof, [v3(a, Z0), v3(b, Z0), v3(c, Z1), v3(d, Z1)], UP); quad(dark, [v3(a, Z0 - t), v3(b, Z0 - t), v3(c, Z1 - t), v3(d, Z1 - t)], DOWN)
      quad(dark, [v3(a, Z0 - t), v3(b, Z0 - t), v3(b, Z0), v3(a, Z0)], o); quad(dark, [v3(c, Z1 - t), v3(d, Z1 - t), v3(d, Z1), v3(c, Z1)], [-o[0], -o[1], 0]) }
    for (const [x, k] of [[A[0], -1], [ROOF_E, 1]]) { const a = ring(x, R0), d = ring(x, R1), e = ring(x + k, 60), g = ring(x, 60); quad(dark, [v3(a, Z0 - t), v3(d, Z1 - t), v3(d, Z1), v3(a, Z0)], [e[0] - g[0], e[1] - g[1], 0]) }
    // trusses with a level lower chord, on posts at the back wall and in the stand
    const K = D ? range(-END + 0.6, ROOF_E - 0.6, 9) : range(-END + 0.6, ROOF_E - 0.6, 5)
    for (const x of K) {
      const F = new Face(ring(x, RO - 0.2), ring(x, R1 + 0.6)), ax: [V3, V3, V3] = [[F.u[0], F.u[1], 0], F.n, UP], zr = (s: number) => Z0 + ((Z1 - Z0) * s) / F.L - t, w = D ? 0.09 : 0.16
      const bar = (s0: number, z0: number, s1: number, z1: number, h = w) => { const L = Math.hypot(s1 - s0, z1 - z0), c = (s1 - s0) / L, s = (z1 - z0) / L; box(dark, F.p((s0 + s1) / 2, (z0 + z1) / 2), [[F.u[0] * c, F.u[1] * c, s], F.n, [-F.u[0] * s, -F.u[1] * s, c]], [L / 2, h, h], true) }
      box(dark, F.p(0.2, (5.5 + zr(0)) / 2), ax, [w, w, (zr(0) - 5.5) / 2]); const sp = 12, zs = BACK - ((BACK - FRONT) * sp) / (RO - RI); box(dark, F.p(sp, (zs + zr(sp)) / 2), ax, [w * 1.2, w * 1.2, (zr(sp) - zs) / 2])
      bar(0.2, 7, sp, 7.6)
      if (D) { for (let i = 0; i < 4; i++) { const a = 0.2 + (11.8 * i) / 4, b = 0.2 + (11.8 * (i + 1)) / 4, lo = (s: number) => 7 + (0.6 * s) / 12; if (i % 2) bar(a, zr(a), b, lo(b), 0.06); else bar(a, lo(a), b, zr(b), 0.06) } bar(sp, 7.8, F.L - 1.5, zr(F.L - 1.5) - 0.05) }
    } }

  // ---- the portal
  const G = 6.1, B = 2.25, BT = 0.45, DP = 4.96, REC = 0.53, SH = 9.7
  const W = new Face(loc(-G - 0.3, REC), loc(G + 0.3, REC)), at = (u: number) => u + G + 0.3 // the wall between the pylons
  const arches: Opening[] = [-3.95, 0, 3.95].map((u) => ({ c: at(u), w: 2.5, sill: 0, spring: 4.05, rise: 1.25 }))
  pierced(stucco, stucco, dark, W, 0, W.L, 0, 6.65, arches, 1.5, n)
  W.slab(stucco, 0, W.L, 6.65, 6.95, 0, 0.25); W.flat(stucco, 0, W.L, 6.95, 8.05, 0.05); W.slab(stucco, 0, W.L, 8.05, 8.25, -0.6, 0.12)
  for (const u of [-5.8, -1.975, 1.975, 5.8]) { const h = Math.abs(u) > 3 ? 0.55 : 0.85; W.slab(stucco, at(u) - h, at(u) + h, 3.55, 3.85, 0, 0.16); if (D) { W.slab(stucco, at(u) - h + 0.05, at(u) + h - 0.05, 3.85, 3.95, 0, 0.1); W.slab(stucco, at(u) - h, at(u) + h, 0, 0.5, 0, 0.1) } }
  quad(stucco, [W.p(0, 8.25, -0.6), W.p(W.L, 8.25, -0.6), W.p(W.L, BACK, -0.6), W.p(0, BACK, -0.6)], [-W.n[0], -W.n[1], 0])
  if (D) {
    for (const o of arches) archivolt(stucco, W, o, n, 0.28, 0.06)
    // three sunk panels in the frieze, two eagles in terracotta below it
    for (const [a, b] of [[-5.55, -2.75], [-1.3, 1.3], [2.75, 5.55]]) { W.slab(stucco, at(a), at(b), 7.95, 8.05, 0.05, 0.13); W.slab(stucco, at(a), at(b), 6.95, 7.05, 0.05, 0.13); for (const s of [a - 0.08, b]) W.slab(stucco, at(s), at(s + 0.08), 6.95, 8.05, 0.05, 0.13) }
    for (const u of [-1.975, 1.975]) { W.flat(terra, at(u) - 0.42, at(u) + 0.42, 5.35, 6.35, 0.04); W.flat(stucco, at(u) - 0.3, at(u) + 0.3, 5.42, 6.2, 0.06); W.flat(terra, at(u) - 0.12, at(u) + 0.12, 5.55, 6, 0.08) }
  }
  for (const u of [-2.02, 2.02]) { // the wreaths
    const m = D ? 12 : 6, P = (q: number, r: number): V3 => W.p(at(u) + r * Math.sin((q / m) * 2 * Math.PI), 7.5 + r * Math.cos((q / m) * 2 * Math.PI), 0.12)
    for (let q = 0; q < m; q++) quad(bronze, [P(q, 0.38), P(q + 1, 0.38), P(q + 1, 0.23), P(q, 0.23)], W.n)
    if (D) W.flat(bronze, at(u) - 0.32, at(u) + 0.32, 7.02, 7.12, 0.12)
  }
  const face = { stem: D ? 0.14 : 0.19, thin: D ? 0.085 : 0.13, serif: 0.05, over: 0.05 }
  for (const [s, a, b] of [['WORLD WAR', -5.4, -2.85], ['MEMORIAL', -1.2, 1.25], ['STADIUM', 2.95, 5.4]] as [string, number, number][]) word(bronze, s, face, at(a), at(b), 7.26, 0.48, onWall(W), D ? 0.09 : 0.1, D ? 4 : 2, 0.12)
  // the pylons: battered shafts, stepped tops, tablets, slots and flags
  for (const k of [-1, 1]) {
    const c = k * (G + B), y = DP / 2, rect = (hu: number, hv: number, z: number): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => v3(loc(c + a * hu, y + b * hv), z))
    const band = (p: Part, A: V3[], Z: V3[]) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = loc(c, y); quad(p, [A[i], A[j], Z[j], Z[i]], [(A[i][0] + A[j][0]) / 2 - m[0], (A[i][1] + A[j][1]) / 2 - m[1], 0]) } }
    band(stucco, rect(B + 0.12, DP / 2 + 0.12, 0), rect(B + 0.12, DP / 2 + 0.12, 0.55)); quad(stucco, rect(B + 0.12, DP / 2 + 0.12, 0.55), UP)
    band(stucco, rect(B, DP / 2, 0.55), rect(B - BT, DP / 2 - BT, SH)); quad(stucco, rect(B - BT, DP / 2 - BT, SH), UP)
    for (const [i, z0, z1] of [[0.38, SH, SH + 0.4], [0.8, SH + 0.4, SH + 0.78], [1.2, SH + 0.78, SH + 1.2]]) { band(stucco, rect(B - BT - i, DP / 2 - BT - i, z0), rect(B - BT - i, DP / 2 - BT - i, z1)); quad(stucco, rect(B - BT - i, DP / 2 - BT - i, z1), UP) }
    /** A point on the battered street front, or on the outer side: q across, z up, d out. */
    const lean = (z: number) => (BT * Math.max(0, z - 0.55)) / (SH - 0.55)
    const frontP = (q: number, z: number, d: number): V3 => v3(loc(c + q, lean(z) - d), z), sideP = (q: number, z: number, d: number): V3 => v3(loc(c + k * (B - lean(z) + d), y + q * k), z)
    const pan = (P: typeof frontP, h: V3, p: Part, q0: number, q1: number, z0: number, z1: number, d: number) => quad(p, [P(q0, z0, d), P(q1, z0, d), P(q1, z1, d), P(q0, z1, d)], h)
    const hf: V3 = [-V[0], -V[1], 0], hs: V3 = [U[0] * k, U[1] * k, 0]
    for (const [P, h] of [[frontP, hf], [sideP, hs]] as [typeof frontP, V3][]) {
      for (const q of [-0.5, 0, 0.5]) pan(P, h, terra, q - 0.14, q + 0.14, 7.9, 9, 0.06)
      if (D) { pan(P, h, stucco, -1.35, 1.35, 9.2, 9.32, 0.08); for (const q of [-1.35, 1.23]) pan(P, h, stucco, q, q + 0.12, 7.4, 9.2, 0.08) }
    }
    const slab = (p: Part, q0: number, q1: number, z0: number, z1: number, d: number) => { const a = frontP; pan(a, hf, p, q0, q1, z0, z1, d); quad(p, [a(q0, z1, 0), a(q1, z1, 0), a(q1, z1, d), a(q0, z1, d)], UP); quad(p, [a(q0, z0, 0), a(q1, z0, 0), a(q1, z0, d), a(q0, z0, d)], DOWN); for (const [q, m] of [[q0, -1], [q1, 1]]) quad(p, [a(q, z0, 0), a(q, z0, d), a(q, z1, d), a(q, z1, 0)], [U[0] * m, U[1] * m, 0]) }
    pan(frontP, hf, terra, -0.62, 0.62, 1.05, 3.2, 0.06); pan(frontP, hf, bronze, -0.42, 0.42, 1.25, 3.02, 0.1); slab(stucco, -1.15, 1.15, 0.72, 0.95, 0.28); slab(stucco, -1.05, 1.05, 3.2, 3.6, 0.16)
    if (D) {
      quad(stucco, [frontP(-1.05, 3.6, 0.16), frontP(1.05, 3.6, 0.16), frontP(0, 3.95, 0.16), frontP(0, 3.95, 0.16)], hf); for (const q of [-1.05, 0.8]) slab(stucco, q, q + 0.25, 2.75, 3.2, 0.12)
      for (const q of [-1.45, 1.45]) { quad(bronze, [frontP(q - 0.2, 2.2, 0.1), frontP(q, 2, 0.1), frontP(q + 0.2, 2.2, 0.1), frontP(q, 2.95, 0.1)], hf); quad(bronze, [frontP(q - 0.2, 2.2, 0.1), frontP(q + 0.2, 2.2, 0.1), frontP(q + 0.12, 2.45, 0.1), frontP(q - 0.12, 2.45, 0.1)], hf) }
      for (const m of [-1, 1]) quad(bronze, [frontP(-0.3 * m - 0.05, 5.4, 0.08), frontP(-0.3 * m + 0.05, 5.4, 0.08), frontP(0.26 * m + 0.05, 6.15, 0.08), frontP(0.26 * m - 0.05, 6.15, 0.08)], hf)
    }
    pan(sideP, hs, win, -0.55, 0.55, 1.7, 3.3, 0.05)
    // the flagpole and its flag: the nation's on the left, the state's on the right
    const f = loc(c, y), z0 = SH + 1.2, z1 = 18, m = D ? 6 : 3, rg = (r: number, z: number): V3[] => Array.from({ length: m }, (_, i) => { const a = (i / m) * 2 * Math.PI; return [f[0] + r * Math.cos(a), f[1] + r * Math.sin(a), z] })
    pole.loft([rg(D ? 0.1 : 0.14, z0), rg(D ? 0.06 : 0.1, z1)])
    const fl = (p: Part, x0: number, x1: number, za: number, zb: number) => { for (const h of [1, -1]) quad(p, [[f[0] + x0, f[1] + x0 * 0.3 + h * 0.02, za], [f[0] + x1, f[1] + x1 * 0.3 + h * 0.02, za], [f[0] + x1, f[1] + x1 * 0.3 + h * 0.02, zb], [f[0] + x0, f[1] + x0 * 0.3 + h * 0.02, zb]], [-0.3 * h, h, 0]) }
    if (D && k < 0) { fl(shingle, 0.1, 1.1, z1 - 1.04, z1 - 0.2); for (let i = 0; i < 7; i++) fl(i % 2 ? bench : terra, i < 4 ? 1.1 : 0.1, 2.6, z1 - 0.2 - (i + 1) * 0.21, z1 - 0.2 - i * 0.21) }
    else if (D) { fl(shingle, 0.1, 0.95, z1 - 1.7, z1 - 0.2); fl(terra, 0.95, 2.6, z1 - 0.95, z1 - 0.2); fl(bench, 0.95, 2.6, z1 - 1.7, z1 - 0.95) }
  }

  // ---- the floodlight masts round the stands
  for (const [x, y, z1] of [[-36.8, -64.6, 31], [10.7, -69.9, 31], [-47.4, 20.5, 27], [-9, 53.6, 27]]) {
    const A = Math.atan2(5 - y, 15 - x), f: V3 = [Math.cos(A), Math.sin(A), 0], s: V3 = [-f[1], f[0], 0], ax: [V3, V3, V3] = [s, f, UP], m = D ? 8 : 4
    const rg = (r: number, z: number): V3[] => Array.from({ length: m }, (_, i) => { const a = (i / m) * 2 * Math.PI; return [x + r * Math.cos(a), y + r * Math.sin(a), z] })
    pole.loft([rg(0.42, 0), rg(0.24, z1 - 0.3)])
    const H = 4 * 0.95
    if (!D) { box(dark, [x + f[0] * 0.35, y + f[1] * 0.35, z1 - H / 2], ax, [2.1, 0.22, H / 2], true); box(lamp, [x + f[0] * 0.62, y + f[1] * 0.62, z1 - H / 2], ax, [1.9, 0.06, H / 2 - 0.15]); continue }
    for (let r = 0; r < 4; r++) { const z = z1 - 0.45 - 0.95 * r; box(pole, [x + f[0] * 0.35, y + f[1] * 0.35, z - 0.33], ax, [2.1, 0.1, 0.06], true)
      for (let q = 0; q < 7; q++) { const o = -1.8 + 0.6 * q, P = (d: number): V3 => [x + s[0] * o + f[0] * d, y + s[1] * o + f[1] * d, z]; box(dark, P(0.5), ax, [0.23, 0.15, 0.26], true); box(lamp, P(0.68), ax, [0.21, 0.05, 0.24]) } }
  }

  const X = (part: Part, material: { name: string; color: number; roughness?: number }) => ({ part, material })
  const mats = [
    X(wallP, finish('painted-wall', 0xddd2c4)), X(conc, finish('concrete', 0xbdb5a8)), X(roof, finish('white-roof', 0xf0eee6)), X(dark, finish('dark-steel', 0x4f5253)), X(terra, finish('terracotta', 0xb87565)), X(lamp, FLOODLIGHT),
    ...(D ? [X(stucco, finish('sand-cement', 0xd3c5a7)), X(bench, finish('aluminium-benches', 0xdcdcd6)), X(bronze, finish('dark-bronze', 0x55574f)), X(win, { ...PALETTE.window }), X(shingle, finish('slate-shingle', 0x6b7175)), X(pole, finish('galvanised', 0xa9b0b3))] : []),
  ]
  await writeLod('gso-war-memorial-stadium', 'World War Memorial Stadium', mats, {}, D)
  console.log(mats.map((m) => `${m.material.name} ${m.part.triangles}`).join(', '))
}
if (import.meta.main) { await build(false); await build(true) }
