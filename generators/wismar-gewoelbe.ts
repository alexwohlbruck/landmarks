/**
 * Gewölbe, Runde Grube 4, Wismar: a half-timbered house of the 17th century
 * built as a bridge over the Runde Grube, the mill stream, by the old
 * harbour: original procedural geometry, CC0-1.0.
 * bun generators/wismar-gewoelbe.ts
 * Writes models/wismar-gewoelbe.glb (Low) and .detail.glb (High).
 *
 * Model frame: y along the ridge to the north-east, x out over the canal to
 * the south-east, z up, metres; bearing 36.2 (the cadastre's long walls; OSM's
 * shorter, shifted outline has 35.4). Origin = the centre of the
 * cadastral outline, 11.4605150 E, 53.8952274 N.
 * z = 0 is the canal's water level (0.2 m a.s.l.), which is also the lowest
 * ground the map's terrain shows under the house. The banks lie 1.1 m above
 * it (the street to the north-west 1.8 m), so both abutments sink into the
 * banks and the arches stand open over the canal. No water is modelled.
 *
 * What makes it the Gewölbe, and how each is drawn
 * 1. The house on its bridge: a dark rendered vault with two low arches,
 *    open right through, the boulder at the middle pier.
 * 2. Red infill and broad white timbers: 13 posts to a side, a V of braces
 *    under each window field, long braces at the ends and the middle.
 * 3. Two bays a side on slanting corbels: with six-light window strips under
 *    the drawn-down roof on the canal, with gables on the street.
 * 4. The steep red tiled roof with flared eaves and pale barge boards.
 * 5. The north-east gable: bare timber and brick over red plaster with an
 *    arched shop window and door, and the red and white shutters.
 * 6. The south-west gable: plain red boarding with a small door.
 * Detail model only: glazing bars, sills, gutters and downpipes, boards'
 * ribs, anchor plates, beam ends, the stoop's railing, the vent pipe.
 * Left out: the satellite dish, the hanging carved figure on a canal-side
 * corbel, the cafe's lanterns, the street's railing (not the house), the
 * herringbone of the bricks, the sag of ridge and beams.
 *
 * Night: no floodlight in the dusk photos; only the windows glow.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/95860325.
 * - (c) GeoBasis-DE/M-V: ALKIS cadastral map,
 *   https://www.geodaten-mv.de/dienste/alkis_wms; DOM1 surface model,
 *   https://www.geodaten-mv.de/dienste/dom_wcs; DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dgm_wcs; digital orthophoto 20 cm,
 *   https://www.geodaten-mv.de/dienste/adv_dop.
 * - Photos (Wikimedia Commons), opened and compared:
 *   ""Gewölbe" über Runde Grube (Mühlenbach) in Wismar" (from the south-east, sunlit; the canal side and the vault), JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:%22Gew%C3%B6lbe%22_%C3%BCber_Runde_Grube_(M%C3%BChlenbach)_in_Wismar.jpg
 *   "Wismar Runde Grube 4 Gewoelbe 11" (from the south-east, 2020s; the canal side whole), Jan-Herm Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Runde_Grube_4_Gewoelbe_11.jpg
 *   "Brückenhaus Wismar 2021 002" (square on from the south-east; the post spacing), Don-kun, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Br%C3%BCckenhaus_Wismar_2021_002.jpg
 *   "Wismar - Gewölbe - 20220728091844" (square on, close; timbers, windows and bays), Jojoo64, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_-_Gew%C3%B6lbe_-_20220728091844.jpeg
 *   "Das "Gewölbe" über der Runden Grube" (square on from the north-west; the street side), Frank Kuropka, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Das_%22Gew%C3%B6lbe%22_%C3%BCber_der_Runden_Grube.jpg
 *   "Wismar Gewoelbe 2010-01-26 092" (from the west, sunlit; street side and boarded gable), Niteshift, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Gewoelbe_2010-01-26_092.jpg
 *   "Wismar - Gewölbe - 20200816173953" (from the north; the north-east gable), QCA7, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_-_Gew%C3%B6lbe_-_20200816173953.jpg
 *   "Wismar - Gewölbe - 20200816173858" (from the north-west, close; bays and corbels), QCA7, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_-_Gew%C3%B6lbe_-_20200816173858.jpg
 *   "Wismar Gewoelbe 2008-06-12 005" (from the north-north-west; north-east gable and street side), Niteshift, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Gewoelbe_2008-06-12_005.jpg
 *   "Brückenhaus Wismar 2021 001" (from the east; canal side and north-east gable), Don-kun, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Br%C3%BCckenhaus_Wismar_2021_001.jpg
 *   "Brückenhaus Wismar 2021 003" (the vault, close), Don-kun, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Br%C3%BCckenhaus_Wismar_2021_003.jpg
 *   "Wismar Gewoelbe 2010-01-26 057" (from the south-east, sunlit; colours), Niteshift, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Gewoelbe_2010-01-26_057.jpg
 *   "Gewölbe (Wismar)-2026-06-msu--9141" (at dusk: no floodlight), Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Gew%C3%B6lbe_(Wismar)-2026-06-msu--9141.jpg
 *
 * Measured / estimated
 * - Plan: ALKIS, 14.3 x 5.8 m. OSM draws it 15.4 x 4.4-4.8 m and 1.2 m too
 *   far east; the orthophoto agrees with the cadastre.
 * - Heights: ridge 10.95 m and eaves about 7.05 m from DOM1 (10.7-10.8 and
 *   7-8 in 1 m cells) and photo proportions. Water, banks, street: DGM.
 * - Storeys, posts, windows, arches: scaled from the square-on photos by the
 *   14.3 m length. The vault's sill at 1.9 m likewise.
 * - Estimated: the bays' projection (0.85 m canal, 0.8 m street), jetties,
 *   the vault's north-west face (a mirror of the canal side: the street
 *   railing hides it, but light shows through both arches).
 * - The infill red lies between the sunlit photos (0xd47759, 0xbc5c45).
 */
import { type MaterialSpec, Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type Face, face, type Op, poly, save, type XY } from './wismar-alter-schwede'

// x = out over the canal (south-east), y = along the ridge to the north-east
const W = 2.9, L = 7.15, SILL = 1.9, FLOOR = 4.75
const RIDGE = 10.95, KX = 2.3, KZ = 7.95, EX = 3.45, EZ = 7.05, VERGE = 7.78
/** The posts of both long walls, from the south-west end. */
const U = [0.22, 1.35, 2.55, 3.72, 4.88, 6.05, 7.2, 8.45, 9.62, 10.78, 11.95, 13.1, 14.16]
const BAYS: [number, number][] = [[2, 5], [7, 10]]
const P0 = 0.07 // how far the timbers stand out of the infill
const T = 0.18 // their width

const roofAt = (x: number) => { const a = Math.abs(x); return a < KX ? RIDGE - ((RIDGE - KZ) * a) / KX : KZ - ((KZ - EZ) * (a - KX)) / (EX - KX) }

/** Extrude a convex outline in (out, up) along a face from s0 to s1. */
export function across(part: Part, f: Face, s0: number, s1: number, pts: XY[], ends = true) {
  const c: XY = [pts.reduce((m: number, p: XY) => m + p[0], 0) / pts.length, pts.reduce((m: number, p: XY) => m + p[1], 0) / pts.length]
  pts.forEach((p: XY, i: number) => {
    const q = pts[(i + 1) % pts.length], n: XY = [q[1] - p[1], p[0] - q[0]], k = (p[0] - c[0]) * n[0] + (p[1] - c[1]) * n[1] < 0 ? -1 : 1
    poly(part, [f.P(s0, p[1], p[0]), f.P(s1, p[1], p[0]), f.P(s1, q[1], q[0]), f.P(s0, q[1], q[0])], [f.o[0] * n[0] * k, f.o[1] * n[0] * k, n[1] * k])
  })
  if (ends) for (const [s, m] of [[s0, -1], [s1, 1]] as XY[]) poly(part, pts.map((p: XY): V3 => f.P(s, p[1], p[0])), [f.t[0] * m, f.t[1] * m, 0])
}

function build(detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const red = new Part(), white = new Part(), tile = new Part(), base = new Part(), win = new Part(), brick = new Part()
  const hi = <X>(a: X, b: X): X => (detail ? a : b)
  const SE = face([W, -L], [W, L]), NW = face([-W, L], [-W, -L]), NE = face([W, L], [-W, L]), SW = face([-W, -L], [W, -L])

  // ----- timber kit: everything lies on a face at depth d and stands P0 out of it
  const post = (f: Face, s: number, z0: number, z1: number, d = 0, w = T) => f.block(white, s - w / 2, s + w / 2, z0, z1, d + P0, 'ktb', d)
  const rail = (f: Face, s0: number, s1: number, z: number, d = 0, w = T) => f.block(white, s0, s1, z - w / 2, z + w / 2, d + P0, 'klr', d)
  /**
   * A brace from A to B, each end cut level ('h', on a rail) or plumb ('v', against a post),
   * so it meets the member it stands on along a full edge instead of stopping short of it.
   */
  const strut = (f: Face, A: XY, ca: 'h' | 'v', B: XY, cb: 'h' | 'v', d = 0, w = 0.17) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n: XY = [(-u[1] * w) / 2, (u[0] * w) / 2]
    const end = (P: XY, c: 'h' | 'v', k: number): XY => {
      const o: XY = [P[0] + k * n[0], P[1] + k * n[1]], t = c === 'h' ? (P[1] - o[1]) / u[1] : (P[0] - o[0]) / u[0]
      return [o[0] + t * u[0], o[1] + t * u[1]]
    }
    const pts = [end(A, ca, 1), end(B, cb, 1), end(B, cb, -1), end(A, ca, -1)]
    const area = pts.reduce((m: number, p: XY, i: number) => { const q = pts[(i + 1) % 4]; return m + p[0] * q[1] - q[0] * p[1] }, 0)
    f.plate(white, area < 0 ? pts.reverse() : pts, d + P0, d)
  }
  /** A V between two posts: from their inner faces under the rail at z1 down to the middle of the foot. */
  const vee = (f: Face, a: number, b: number, z0: number, z1: number, d = 0, gap = 0.02, pw = T) => {
    const m = (a + b) / 2
    strut(f, [m - gap / 2 - 0.08, z0], 'h', [a + pw / 2, z1 - 0.12], 'v', d, 0.14)
    strut(f, [m + gap / 2 + 0.08, z0], 'h', [b - pw / 2, z1 - 0.12], 'v', d, 0.14)
  }
  /** A casement window: a pane in a pale frame, `n` casements wide, with one transom when tall. */
  const casement = (f: Face, s0: number, s1: number, z0: number, z1: number, n: number, d = 0, transom = false) => {
    const b = hi(0.07, 0.09), e = d + 0.12
    f.quad(win, s0 + b, s1 - b, z0 + b, z1 - b, d + 0.06)
    for (const [a, c, p, q] of [[s0, s0 + b, z0, z1], [s1 - b, s1, z0, z1], [s0 + b, s1 - b, z0, z0 + b], [s0 + b, s1 - b, z1 - b, z1]]) f.block(white, a, c, p, q, e, 'k', d)
    // a long strip keeps one bar between its window pairs in the low model
    for (let i = 1; i < n; i++) { if (!detail && (n < 6 || i % 2)) continue; const s = s0 + ((s1 - s0) * i) / n, w = hi(0.055, 0.06); f.block(white, s - w, s + w, z0 + b, z1 - b, e, 'ktb', d + 0.06) }
    if (detail && transom) f.block(white, s0 + b, s1 - b, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, e, 'klr', d + 0.06)
    if (detail) { // two glazing bars to a casement
      const k = transom ? [0.25, 0.75] : [1 / 3, 2 / 3]
      for (const t of k) f.block(white, s0 + b, s1 - b, z0 + (z1 - z0) * t - 0.02, z0 + (z1 - z0) * t + 0.02, d + 0.12, 'klr', d + 0.06)
      f.block(base, s0 - 0.06, s1 + 0.06, z0 - 0.05, z0, d + 0.17, 'k', d)
    }
  }

  // ----- the vault: two low arches through, under a projecting ledge ----------
  {
    const B = 0.17, y0 = -L - 0.8, y1 = L + 0.12, deep = 2 * (W + B), n = hi(6, 4)
    const a: Op = { c: 3.3 + 0.8, w: 2.8, z0: 0, zs: 0, za: 1.3, n, round: true }, b: Op = { c: 10.45 + 0.8, w: 2.15, z0: 0, zs: 0, za: 1.5, n, round: true }
    const len = y1 - y0, mid = 7.2 + 0.8
    const f = face([W + B, y0], [W + B, y1]), g = face([-W - B, y1], [-W - B, y0])
    const flip = (o: Op): Op => ({ ...o, c: len - o.c })
    f.cell(base, 0, mid, 0, SILL, a); f.cell(base, mid, len, 0, SILL, b)
    g.cell(base, 0, len - mid, 0, SILL, flip(b)); g.cell(base, len - mid, len, 0, SILL, flip(a))
    for (const o of [a, b]) f.reveal(base, o, 0, -deep, false)
    for (const [p, q] of [[0, a.c - a.w], [a.c + a.w, b.c - b.w], [b.c + b.w, len]] as XY[]) poly(base, [f.P(p, 0, 0), f.P(q, 0, 0), f.P(q, 0, -deep), f.P(p, 0, -deep)], [0, 0, -1])
    poly(base, [f.P(0, SILL, 0), f.P(len, SILL, 0), f.P(len, SILL, -deep), f.P(0, SILL, -deep)], [0, 0, 1])
    face([-W - B, y0], [W + B, y0]).quad(base, 0, deep, 0, SILL, 0); face([W + B, y1], [-W - B, y1]).quad(base, 0, deep, 0, SILL, 0)
    // the boulder that breaks the ice at the middle pier
    const s0 = a.c + a.w - 0.35, s1 = b.c - b.w + 0.2, m = (s0 + s1) / 2
    const lo: V3[] = [f.P(s0, 0, 0), f.P(m, 0, 1.0), f.P(s1, 0, 0)], up: V3[] = [f.P(s0 + 0.15, 0.3, 0), f.P(m, 0.24, 0.8), f.P(s1 - 0.15, 0.3, 0)]
    poly(base, [lo[0], lo[1], up[1], up[0]], [1, -0.6, 0.3]); poly(base, [lo[1], lo[2], up[2], up[1]], [1, 0.6, 0.3]); poly(base, up, [0.2, 0, 1]); poly(base, lo, [0, 0, -1])
    if (detail) { // wall-anchor plates
      for (const s of [1.6, 3.5, 5.05, 8.4, 10.7, 12.0, 14.4]) f.block(base, s - 0.16, s + 0.16, 1.28 + (s > 5 && s < 12.5 ? 0.14 : 0), SILL - 0.06, 0.07)
      f.block(base, 6.98, 7.42, 0.98, SILL + 0.06, 0.1)
      f.block(base, 0, len, SILL - 0.04, SILL + 0.05, 0.08, '', -0.16); g.block(base, 0, len, SILL - 0.04, SILL + 0.05, 0.08, '', -0.16)
    }
  }

  // ----- the house's infill --------------------------------------------------
  for (const f of [SE, NW]) f.quad(red, 0, f.L, SILL, 7.32, 0)
  for (const [f, d] of [[NE, 0], [SW, 0]] as [Face, number][]) {
    f.quad(red, 0, 2 * W, SILL, 7.3, d)
    const zk = roofAt(KX) - 0.15, gable = f === NE ? brick : red, e = f === NE ? 0.27 : 0
    f.flat(gable, [[0, 7.3], [2 * W, 7.3], [W + KX, zk], [W - KX, zk]], e); f.flat(gable, [[W - KX, zk], [W + KX, zk], [W, RIDGE - 0.15]], e)
  }

  // ----- the long walls' timbers, the same on both sides ----------------------
  for (const f of [SE, NW]) {
    const at = (u: number) => (f === SE ? u : f.L - u)
    const pair = (a: number, b: number): XY => (f === SE ? [at(a), at(b)] : [at(b), at(a)])
    const inBay = (i: number) => BAYS.some(([a, b]: [number, number]) => i >= a && i <= b)
    U.forEach((u: number, i: number) => { post(f, at(u), SILL, FLOOR, 0, i === 0 || i === 12 ? 0.28 : T); if (!inBay(i)) post(f, at(u), FLOOR, 7.2, 0, i === 0 || i === 12 ? 0.28 : T) })
    rail(f, 0, f.L, SILL + 0.1, 0, 0.2); rail(f, 0, f.L, 2.95); rail(f, 0, f.L, 4.5, 0, 0.16)
    for (const [a, b] of [[0, 2], [5, 7], [10, 12]] as XY[]) {
      const [s0, s1] = pair(U[a] + (a ? 0.1 : 0), U[b] - (b < 12 ? 0.1 : 0))
      rail(f, s0, s1, FLOOR + 0.13, 0, 0.26); rail(f, s0, s1, 5.82, 0, 0.17); rail(f, s0, s1, 7.2, 0, 0.18)
      const m = at(U[a + 1]), mid = a === 5
      // Every brace runs from a post's face to a rail, as on the photos. In the middle field: an
      // inverted V below (feet at the outer posts) and a V above (heads at the outer posts). In the
      // end fields: a V each storey; the outer brace climbs high, the one by the bay stops just over
      // the middle rail, under the window of that field.
      for (const s of [s0, s1]) {
        const k = Math.sign(m - s), end = Math.min(Math.abs(s - at(U[0])), Math.abs(s - at(U[12]))) < 0.01
        const inner = !mid && !end, sp = s + k * (end ? 0.14 : 0), mp = m - k * (T / 2)
        if (mid) strut(f, [sp + k * 0.18, SILL + 0.2], 'h', [mp, 3.95], 'v')
        else strut(f, [sp, inner ? 3.05 : 3.72], 'v', [mp - k * 0.16, SILL + 0.2], 'h')
        strut(f, [sp, inner ? 5.97 : 6.6], 'v', [mp - k * (mid ? 0 : 0.16), FLOOR + 0.26], mid ? 'v' : 'h')
      }
    }
    for (const [a, b] of BAYS) for (let i = a; i < b; i++) { const [s0, s1] = pair(U[i], U[i + 1]); vee(f, s0, s1, 2.0, 2.86) }
    f.block(red, at(f === SE ? 0 : 0.14), at(f === SE ? 0.14 : 0), SILL, 7.2, 0.13, 'k') // the boarding's edge
    if (detail) for (const [u, k] of [[U[0], 1], [U[12], -1]] as XY[]) { const g = f === SE ? k : -k; strut(f, [at(u) + g * 0.14, 3.95], 'v', [at(u) + g * 0.55, 4.42], 'h', 0, 0.13) }
    // windows between the posts
    const w = (a: number, b: number, z0: number, z1: number, n: number, t = true) => { const [s0, s1] = pair(a, b); casement(f, s0, s1, z0, z1, n, 0, t) }
    if (f === SE) { w(3.95, 4.72, 3.1, 4.36, 2); w(8.7, 9.45, 3.1, 4.36, 2); w(11.03, 11.78, 3.1, 4.36, 2); w(1.52, 2.1, 3.1, 4.3, 1); w(1.52, 2.0, 5.99, 7.04, 1); w(6.6, 7.05, 5.99, 7.04, 1) }
    else { w(2.78, 3.49, 3.1, 4.36, 2); w(11.01, 11.72, 3.1, 4.36, 2); w(1.52, 2.0, 5.99, 7.04, 1) }
    // ----- the bays -------------------------------------------------------------
    for (const [a, b] of BAYS) {
      const O = f === SE ? 0.85 : 0.8, [s0, s1] = pair(U[a] - 0.1, U[b] + 0.1), zt = f === SE ? 7.1 : 7.4
      const front = face([f.P(s0, 0, O)[0], f.P(s0, 0, O)[1]], [f.P(s1, 0, O)[0], f.P(s1, 0, O)[1]])
      f.block(red, s0, s1, FLOOR, zt, O, 'kt')
      const x = (i: number) => (f === SE ? U[a + i] - U[a] + 0.1 : U[b] - U[b - i] + 0.1), X = [0.11, x(1), x(2), front.L - 0.11]
      rail(front, 0, front.L, FLOOR + 0.13, 0, 0.26); rail(front, 0, front.L, 5.74, 0, 0.17); rail(front, 0, front.L, f === SE ? 7.0 : 7.18, 0, 0.18)
      for (let i = 0; i < 4; i++) post(front, X[i], FLOOR, f === NW || i % 3 === 0 ? 7.15 : 5.8, 0, i % 3 ? T : 0.22)
      for (let i = 0; i < 3; i++) vee(front, X[i], X[i + 1], FLOOR + 0.2, 5.72)
      if (f === SE) casement(front, X[0] + 0.12, X[3] - 0.12, 5.9, 6.92, 6)
      else for (let i = 0; i < 3; i++) casement(front, X[i] + 0.09, X[i + 1] - 0.09, 5.9, 7.09, 2)
      // the returns: a beam, a rail and the corner post
      for (const m of [-1, 1]) {
        const s = m < 0 ? s0 : s1, q = (d: number): XY => [f.P(s, 0, d)[0], f.P(s, 0, d)[1]], r = m < 0 ? face(q(0), q(O)) : face(q(O), q(0))
        rail(r, 0, r.L, FLOOR + 0.13, 0, 0.26); rail(r, 0, r.L, 5.74, 0, 0.17); post(r, m < 0 ? r.L - 0.11 : 0.11, FLOOR, zt, 0, 0.22)
        if (detail) strut(r, [m < 0 ? r.L - 0.22 : 0.22, 5.55], 'v', [m < 0 ? r.L - 0.48 : 0.48, FLOOR + 0.26], 'h', 0, 0.13)
      }
      // corbels: a beam end on a slanting strut under each post
      for (let i = 0; i < 4; i++) {
        const s = s0 + X[i], e = 0.1
        across(white, f, s - e, s + e, [[0, 3.9], [O + 0.02, 4.58], [O + 0.02, 4.74], [O - 0.16, 4.74], [0, 4.2]])
        f.block(white, s - e - 0.02, s + e + 0.02, 4.58, 4.74, O + 0.18, 'k', O - 0.1)
      }
      if (f === NW) { // the gable over it
        const c = front.L / 2, h = (s: number) => 9.85 - 1.22 * Math.abs(s - c) - 0.2
        front.flat(red, [[0, 7.48], [front.L, 7.48], [front.L, h(front.L)], [c, h(c)], [0, h(0)]], 0)
        rail(front, 0, front.L, 7.47, 0, 0.18)
        for (const m of [-1, 1]) {
          const p = c + m * 0.58
          post(front, p, 7.5, h(p) - 0.02, 0, 0.18); post(front, c + m * (c - 0.11), 7.1, 7.5, 0, 0.22)
          // the rafter under the barge board
          front.plate(white, [[c, h(c) - 0.26], [c + m * (c - 0.02), h(0) - 0.24], [c + m * (c - 0.02), h(0)], [c, h(c)]], P0)
        }
        rail(front, c - 0.6, c + 0.6, 7.96, 0, 0.14); casement(front, c - 0.49, c + 0.49, 8.08, 8.94, 2)
        if (detail) rail(front, c - 0.6, c + 0.6, 9.02, 0, 0.12)
      }
    }
  }

  // ----- the north-east gable: plaster below, bare timber and brick above ------
  {
    const C = W
    NE.block(brick, 0, 2 * W, FLOOR, 7.3, 0.14, 'k'); NE.quad(brick, 0, 2 * W, 7.2, 7.32, 0.27)
    poly(brick, [NE.P(0, 7.3, 0), NE.P(2 * W, 7.3, 0), NE.P(2 * W, 7.3, 0.27), NE.P(0, 7.3, 0.27)], [0, 0, -1])
    const d = 0.14, g = 0.27
    rail(NE, 0, 2 * W, FLOOR + 0.13, d, 0.26); rail(NE, 0, 2 * W, 5.8, d, 0.17); rail(NE, 0, 2 * W, 7.12, d, 0.16)
    NE.block(white, 0.14, 2 * W - 0.14, 7.24, 7.46, g + P0, 'k', 0.1)
    for (const s of [0.13, 1.15, 4.5, 2 * W - 0.13]) post(NE, s, FLOOR, 7.2, d, s > 1 && s < 5 ? 0.2 : 0.26)
    for (const [a, b] of [[0.26, 0.97], [2 * W - 0.26, 4.68]] as XY[]) strut(NE, [b, FLOOR + 0.26], 'h', [a, 6.7], 'v', d)
    for (let i = 0; i < 3; i++) { const a = 1.15 + i * 1.117; if (i) post(NE, a, FLOOR, 5.8, d, 0.18); vee(NE, a, a + 1.117, FLOOR + 0.2, 5.75, d) }
    casement(NE, 1.28, 4.37, 5.97, 7.02, 6, d)
    // the corner posts seen from the sides
    for (const [f, s] of [[face([W, L], [W, L + 0.14]), 0.07], [face([-W, L + 0.14], [-W, L]), 0.07]] as [Face, number][]) f.block(white, 0, 0.14, FLOOR, 7.3, 0.07, 'k')
    // gable: braced parapet, the little window with its painted shutters, king post
    rail(NE, 0.95, 2 * W - 0.95, 8.32, g, 0.15)
    const px = [0.75, 1.47, 2.185, 2.9, 3.615, 4.33, 5.05]
    px.forEach((s: number, i: number) => post(NE, s, 7.46, i === 0 || i === 6 ? 7.75 : 8.3, g, 0.15))
    for (let i = 1; i < 5; i++) vee(NE, px[i], px[i + 1], 7.5, 8.3, g, 0.1)
    if (detail) for (const m of [-1, 1]) strut(NE, [C + m * 2.0, 7.46], 'h', [C + m * 1.355, 8.17], 'v', g, 0.12)
    post(NE, C, 8.4, 10.45, g, 0.15); rail(NE, C - 1.2, C + 1.2, 9.28, g, 0.14)
    for (const m of [-1, 1]) {
      const [a, b] = m < 0 ? [C - 0.62, C - 0.09] : [C + 0.09, C + 0.62]
      casement(NE, a, b, 8.45, 9.2, 1, g, true)
      strut(NE, [C + m * 0.075, 9.95], 'v', [C + m * 0.6, 9.35], 'h', g, 0.12)
      const [p, q] = m < 0 ? [C - 1.17, C - 0.67] : [C + 0.67, C + 1.17]
      NE.block(red, p, q, 8.42, 9.22, g + 0.13, 'k', g)
      const cx = (p + q) / 2, cz = 8.82
      for (const [e, k] of [[p + 0.01, 1], [q - 0.01, -1]] as XY[]) NE.plate(white, [[e, 8.44], [cx - k * 0.01, cz], [e, 9.2]], g + 0.19, g + 0.13)
    }
    // barge boards are added with the roof; the rafters behind them
    for (const m of [-1, 1]) {
      NE.plate(white, [[C + m * KX, KZ - 0.45], [C, RIDGE - 0.6], [C, RIDGE - 0.18], [C + m * KX, KZ - 0.18]], g + P0, g)
    }
    if (detail) for (let i = 0; i < 6; i++) { const s = 0.35 + i * 1.02; NE.block(white, s - 0.1, s + 0.1, FLOOR - 0.14, FLOOR + 0.04, d + 0.12, 'k', 0); NE.block(white, s - 0.1, s + 0.1, 7.12, 7.28, g + 0.12, 'k', d) }
    // the arched shop window (left) and the arched door (right) in the plaster
    const big: Op = { c: 1.75, w: 0.88, z0: 2.1, zs: 3.55, za: 4.25, n: hi(5, 3), round: true }, door: Op = { c: 4.2, w: 0.6, z0: SILL, zs: 3.6, za: 4.2, n: hi(5, 3), round: true }
    NE.plate(win, NE.outline(big), 0.06); NE.plate(base, [[door.c - door.w, SILL], [door.c + door.w, SILL], [door.c + door.w, 3.42], [door.c - door.w, 3.42]], 0.07)
    NE.plate(win, NE.outline({ ...door, z0: 3.48 }), 0.06)
    NE.hood(white, { ...big }, 0.09, 0.13, { drop: 1.45, inner: true }); NE.hood(base, door, 0.1, 0.13, { drop: 1.6, inner: true })
    NE.block(white, big.c - big.w, big.c + big.w, big.z0 - 0.08, big.z0 + 0.08, 0.14); NE.block(base, door.c - door.w, door.c + door.w, 3.4, 3.5, 0.13)
    NE.block(white, big.c - 0.045, big.c + 0.045, big.z0 + 0.08, 4.19, 0.12, 'kt', 0.06); NE.block(white, big.c - 0.84, big.c + 0.84, 3.5, 3.6, 0.12, 'k', 0.06)
    if (detail) {
      for (const s of [-0.44, 0.44]) NE.block(white, big.c + s - 0.02, big.c + s + 0.02, big.z0 + 0.08, 3.96, 0.1, 'kt', 0.06)
      for (const z of [2.65, 3.08]) NE.block(white, big.c - 0.84, big.c + 0.84, z - 0.02, z + 0.02, 0.1, 'k', 0.06)
      // the stoop's iron railing
      for (const s of [3.35, 5.05]) for (let i = 0; i < 4; i++) NE.block(base, s - 0.025, s + 0.025, SILL - 0.1, 2.75, 1.16 - i * 0.3, 'b', 1.11 - i * 0.3)
      for (const s of [3.35, 5.05]) for (const z of [2.3, 2.75]) NE.block(base, s - 0.035, s + 0.035, z, z + 0.06, 1.2, '', 0.1)
    }
    NE.block(base, 3.2, 5.2, 0, SILL - 0.06, 1.25, 'k', 0.1); NE.block(base, 3.5, 4.9, 0, SILL - 0.4, 1.65, 'k', 1.2)
  }

  // ----- the south-west gable: red boarding with a door --------------------------
  {
    if (detail) for (let s = 0.2; s < 2 * W; s += 0.45) if (s < 0.75 || s > 1.75) SW.block(red, s - 0.04, s + 0.04, SILL, roofAt(s - W) - 0.22, 0.06, 'kb')
    else SW.block(red, s - 0.04, s + 0.04, 4.0, roofAt(s - W) - 0.22, 0.06, 'k')
    SW.block(red, 0.78, 1.62, SILL, 3.9, 0.08, 'kb')
    SW.quad(win, 1.0, 1.4, 3.05, 3.6, 0.14)
    for (const [a, b, p, q] of [[0.95, 1.0, 3.0, 3.65], [1.4, 1.45, 3.0, 3.65], [1.0, 1.4, 3.0, 3.05], [1.0, 1.4, 3.6, 3.65]]) SW.block(white, a, b, p, q, 0.2, 'k', 0.08)
    if (detail) { for (const s of [0.74, 1.66]) SW.block(base, s - 0.03, s + 0.03, SILL, 3.95, 0.1, 'kb'); SW.block(base, 0.71, 1.69, 3.92, 3.98, 0.12) }
  }

  // ----- roofs: closed slabs --------------------------------------------------
  {
    const th = 0.2, F = face([0, -VERGE], [0, VERGE]) // s along the ridge, d = +x
    for (const m of [-1, 1]) {
      // the last strip at each verge is the pale barge board
      const quads: XY[][] = [[[0, RIDGE], [m * KX, KZ], [m * KX, KZ - th], [0, RIDGE - th]], [[m * KX, KZ], [m * EX, EZ], [m * EX, EZ - th * 0.7], [m * KX, KZ - th]]]
      for (const q of quads) across(tile, F, 0, F.L, q)
      for (const [a, b] of [[-0.07, 0], [F.L, F.L + 0.07]] as XY[]) {
        across(white, F, a, b, [[0, RIDGE - 0.02], [m * KX, KZ - 0.02], [m * KX, KZ - 0.36], [0, RIDGE - 0.38]])
        across(white, F, a, b, [[m * KX, KZ - 0.02], [m * EX, EZ - 0.02], [m * EX, EZ - 0.26], [m * KX, KZ - 0.36]])
      }
    }
    // the bays' roofs over the canal: the main slope carried on at a flatter pitch
    for (const [a, b] of BAYS) {
      const s0 = U[a] - 0.32 + VERGE - L, s1 = U[b] + 0.32 + VERGE - L
      across(tile, F, s0, s1, [[1.7, 8.83], [4.12, 7.2], [4.12, 7.04], [3.3, 7.0], [2.3, 7.7]])
      // the pale board along each edge
      if (detail) for (const s of [s0 - 0.06, s1]) across(white, F, s, s + 0.06, [[1.78, 8.75], [4.12, 7.17], [4.12, 7.0], [3.3, 7.35]])
    }
    // the two dormer roofs to the street
    for (const [a, b] of BAYS) {
      const c = (U[a] + U[b]) / 2 - L, x0 = -W - 0.8 - 0.32, D = face([x0, c + 10], [x0, c - 10]) // s = 10 - (y - c), d = -(x - x0)
      for (const m of [-1, 1]) {
        const p: XY[] = [[10, 9.85], [10 + m * 2.2, 9.85 - 1.22 * 2.2], [10 + m * 2.2, 9.85 - 1.22 * 2.2 - 0.18], [10, 9.65]]
        D.plate(tile, p, 0, -(0 - x0 - 0.55), true)
        D.plate(white, [[10, 9.84], [10 + m * 2.22, 9.84 - 1.22 * 2.22], [10 + m * 2.22, 9.84 - 1.22 * 2.22 - 0.28], [10, 9.5]], 0.07, 0, true)
      }
    }
    if (detail) {
      // ridge tiles and gutters
      for (const m of [-1, 1]) across(tile, F, 0, F.L, [[0, RIDGE + 0.1], [m * 0.17, RIDGE - 0.12], [0, RIDGE - 0.12]])
      const gut = (f0: Face, s0: number, s1: number, d: number, z: number) => across(base, f0, s0, s1, [[d - 0.02, z], [d + 0.13, z], [d + 0.1, z - 0.11], [d - 0.02, z - 0.11]])
      const o = VERGE - L
      for (const [p, q] of [[0, U[2] - 0.35], [U[5] + 0.35, U[7] - 0.35], [U[10] + 0.35, 2 * L]] as XY[]) { gut(F, p + (p ? o : 0), q + (q > 14 ? 2 * o : o), EX, EZ); gut(face([0, VERGE], [0, -VERGE]), 2 * VERGE - q - (q > 14 ? 2 * o : o), 2 * VERGE - p - (p ? o : 0), EX, EZ) }
      for (const [a, b] of BAYS) gut(F, U[a] - 0.3 + o, U[b] + 0.3 + o, 4.12, 7.19)
      // downpipes
      const pipe = (f0: Face, s: number, z0: number, z1: number) => f0.block(base, s - 0.045, s + 0.045, z0, z1, 0.2, 'k', 0.06)
      for (const u of [U[2] - 0.2, U[6], U[10] + 0.2]) pipe(SE, u, 1.2, 7.0)
      for (const u of [U[0] - 0.05, U[6], U[12] + 0.02]) pipe(NW, 2 * L - u, SILL, 7.0)
      // the clay vent on the roof by the boarded gable
      const v = face([1.5, -6.2], [1.5, -6.05]); v.block(tile, 0, 0.15, 8.7, 9.7, 0.15, '', 0)
    }
  }

  return [
    { part: red, material: finish('gewoelbe-red', 0xc8674b) },
    { part: white, material: finish('gewoelbe-timber', 0xe6e3db) },
    { part: tile, material: finish('gewoelbe-tile', 0xa05a49) },
    { part: base, material: finish('gewoelbe-base', 0x67625e) },
    { part: win, material: PALETTE.window },
    { part: brick, material: finish('gewoelbe-brick', 0xd2915f) },
  ]
}

if (import.meta.main) save('wismar-gewoelbe', 'Gewölbe, Wismar', build)
