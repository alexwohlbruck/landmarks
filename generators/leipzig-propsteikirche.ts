/**
 * Propsteikirche St. Trinitatis, Leipzig: the Catholic church of 2015 by Schulz
 * und Schulz, a tower and a church block on one triangular plinth of Rochlitz
 * porphyry, with a courtyard open to the ring road and to the south.
 *
 * Frame: x east, y north (UTM grid), z up, metres. Origin at 12.37328,
 * 51.33515; bearing 357.95. Heights in the code are over 112.6 m a.s.l., the
 * model stands on 112.5 (UP), the lowest ground, at the tower; the ground
 * rises to 3.5 in the east and every wall runs down to 0. No lift.
 *
 * Sources
 * - GeoSN (Landesamt fuer Geobasisinformation Sachsen), dl-de/by-2-0,
 *   https://www.geodaten.sachsen.de/: LoD2, DOM1, DGM1, DOP20 (plan, roofs).
 * - OpenStreetMap contributors, ODbL 1.0, relation 7211031 and its parts.
 * - Photos on Wikimedia Commons (the title after https://commons.wikimedia.org/wiki/File:):
 *   Leipzig - Propsteikirche St. Trinitatis 01.jpg - Architraveller, CC BY-SA 4.0: north-east
 *   Leipzig - Propsteikirche St. Trinitatis 02.jpg - Architraveller, CC BY-SA 4.0: south-east
 *   Leipzig - Propsteikirche St. Trinitatis 03.jpg - Architraveller, CC BY-SA 4.0: south
 *   Leipzig - Propsteikirche St. Trinitatis 05.jpg - Architraveller, CC BY-SA 4.0: east front
 *   Leipzig - Propsteikirche St. Trinitatis 08.jpg - Architraveller, CC BY-SA 4.0: north-west, dusk
 *   Leipzig (Rathausturm, Neues Rathaus) 33 ies.jpg - Frank Vincentz, CC BY-SA 3.0: courtyard and roofs from above
 *   Propsteikirche St. Trinitatis in Leipzig, the courtyard.jpg - Robert von Oliva, CC0-1.0: courtyard
 *   Lzg. Neue Propsteik. Nonnenmühlg.jpg - Martin Geisler, CC BY-SA 4.0: south front, cladding
 *   Lzg. Zwei Türme.jpg - Martin Geisler, CC BY-SA 4.0: tower
 *   St. Trinitatis Lzg. Namenszug.jpg - Martin Geisler, CC BY-SA 3.0: name on the east front
 *   Katholische Propstei St. Trinitatis (Leipzig).jpg - Aagnverglaser, CC BY-SA 4.0: overall
 *   Leipzig - Katholische Propstei St. Trinitatis.jpg - Fred Romero, CC BY 2.0: north-west, louvres, cross
 *   Leipzig - Martin-Luther-Ring - Propsteikirche 02 ies.jpg - Frank Vincentz, CC BY-SA 3.0: basin under the bridge
 *
 * Published: tower 50 m, north window 22 m long and 3 m high (German Wikipedia,
 * "Propsteikirche St. Trinitatis").
 * Measured: plan and heights from GeoSN (tower parapet 52.8 over the lowest
 * ground, 49.4 over the court); window bands, passages, louvres, lettering and
 * cross off photos with cameras fitted to the survey.
 * Estimated: the recess of the north window (6 m), the steps (six risers), the
 * parts of the courtyard's west and south windows no photo shows, the basin's
 * size, the exact rhythm of window posts, the order of the courses.
 * The west and south faces of the tower come from distant photos only.
 * The dark strip up the south face of the tower is read as solar panels (flush,
 * with a fine grid, like those on the roof), so it does not light up at night.
 * Simplified or left out: vertical joints and the stone's own pattern, blinds,
 * the writing in the north window, downlights, roof safety lines, the tree and
 * the water curtain in the court, the bells (hidden behind the louvres).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { quad, tri, walls, bar, type XY, type Facet } from './leipzig-thomaskirche'

const UP = 0.1 // all heights below are metres over 112.6 m a.s.l.; the model stands on 112.5
const COURT = 3.45, SOFFIT = 6.4, LOW = 11.95, LOWROOF = 11.7, HIGH = 24.2, HIGHROOF = 22.35, TOP = 52.8, TOPROOF = 48.8
const PROUD = (z: number) => (z < 12 ? 0.18 : 0.12) // how far the thin courses stand out: stronger near the ground
const SILL = COURT + 0.06 // glass walls stand on a low sill
const CEIL = SOFFIT + 0.1 // walls under the soffits end inside them

type P2 = readonly [number, number]
const on = (a: P2, b: P2, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const len = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** Where the lines a-b and c-d meet. */
const meet = (a: P2, b: P2, c: P2, d: P2): XY => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]); return [a[0] + r[0] * t, a[1] + r[1] * t] }
/** The line a-b moved `d` to its left (inwards of a counter-clockwise outline). */
const inset = (a: P2, b: P2, d: number): [XY, XY] => { const l = len(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; return [[a[0] + n[0] * d, a[1] + n[1] * d], [b[0] + n[0] * d, b[1] + n[1] * d]] }

// ---- plan, in grid metres from the anchor (x east, y north)
const T1: XY = [-50.2, 0.7], S0: XY = [40.52, -28.78], NE: XY = [48.8, 23.7], T2: XY = [-50.1, 9.3] // the four outer corners
const T4 = meet(T1, S0, [-45.1, -1], [-41.3, 10.6]), T3 = meet(NE, T2, [-45.1, -1], [-41.3, 10.6]) // the tower's east wall
const SE = meet(S0, NE, [16.57, -11.73], [41.9, -19.97]), NW = meet(NE, T2, [16.57, -11.73], [21.5, 19.7]), SW: XY = [16.57, -11.73] // the church
const K2: XY = [-3.7, -4.1], K1: XY = [-5.5, 8.1], K3: XY = [20.27, 11.81], K4: XY = [16.73, -10.73] // the courtyard
const PW = meet(T1, S0, [-2.2, -14.9], K2), PE = meet(T1, S0, [15.18, -20.55], SW) // the passage at the south front
const KN = meet(NE, T2, K2, K1) // north-east corner of the parish wing
const RECESS = 6 // the church's north window stands this far behind the front

/** An opening or a stretch where a front has no wall: s from, s to, z from, z to; the last pair says how much further a course that stands out runs at either end, to close a corner. */
type Gap = [number, number, number, number, [number, number]?]
type Span = [number, number]
const less = (a: Span[], b: Span[]): Span[] => b.reduce((r, [x, y]) => r.flatMap(([p, q]): Span[] => (y <= p + 1e-6 || x >= q - 1e-6 ? [[p, q]] : ([[p, Math.min(q, x)], [Math.max(p, y), q]] as Span[]).filter(([u, v]) => v - u > 1e-4))), a)

export function build(hi: boolean) {
  const stone = new Part(), joint = new Part(), frame = new Part(), glass = new Part(), granite = new Part(), gravel = new Part()
  const up = (p: Part, ...v: V3[]) => { const u = [0, 1].map((k) => v[1][k] - v[0][k]), w = [0, 1].map((k) => v[2][k] - v[0][k]), q = u[0] * w[1] - u[1] * w[0] >= 0 ? v : [...v].reverse(); for (let i = 1; i < q.length - 1; i++) tri(p, q[0], q[i], q[i + 1]) }
  const down = (p: Part, ...v: V3[]) => { const u = [0, 1].map((k) => v[1][k] - v[0][k]), w = [0, 1].map((k) => v[2][k] - v[0][k]), q = u[0] * w[1] - u[1] * w[0] >= 0 ? [...v].reverse() : v; for (let i = 1; i < q.length - 1; i++) tri(p, q[0], q[i], q[i + 1]) }
  const flat = (pts: P2[], z: number): V3[] => pts.map(([x, y]) => [x, y, z])
  const box = (p: Part, pts: XY[], z0: number, z1: number) => { for (const f of walls(pts, true)) quad(p, f.at(0, z0, 0), f.at(f.w, z0, 0), f.at(f.w, z1, 0), f.at(0, z1, 0)); up(p, ...flat(pts, z1)) }
  /** A rectangle round (x, y), `w` along `deg` and `h` across. */
  const plate4 = (x: number, y: number, w: number, h: number, deg: number): XY[] => { const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180); return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([u, v]): XY => [x + u * c - v * s, y + u * s + v * c]) }

  // The cladding: smooth stone, and every half metre or so a thin course that stands out over a dark joint.
  const courses: { z: number; d: number; p: Part }[] = []
  {
    const beat = [0.46, 0.66, 0.4, 0.56, 0.74, 0.44, 0.52]
    for (let z = 0, i = 0; z < 54; i++) {
      const h = hi ? beat[i % 7] * (z < 12 ? 1.15 : 0.92) : beat[(2 * i) % 7] + beat[(2 * i + 1) % 7], gap = hi ? 0.09 : 0.17
      courses.push({ z, d: 0, p: joint }); courses.push({ z: z + gap, d: 0, p: stone }); if (hi) courses.push({ z: z + h - 0.14, d: PROUD(z), p: stone }); z += h
    }
  }
  const clad = (f: Facet, z0: number, z1: number, gaps: Gap[] = []) => {
    const cuts = [...new Set([z0, z1, ...courses.map((c) => c.z), ...gaps.flatMap((g) => [g[2], g[3]])])].filter((z) => z >= z0 - 1e-6 && z <= z1 + 1e-6).sort((a, b) => a - b).filter((z, i, a) => !i || z - a[i - 1] > 1e-4)
    const corner = new Map<number, number>(), far = (s: number, by: number) => { if (by) corner.set(s + by, s); return s + by } // a shifted end and the corner it starts from
    const rows = cuts.slice(0, -1).map((a, i) => {
      const b = cuts[i + 1], m = (a + b) / 2, c = courses.findLast((q) => q.z <= m)!
      return { a, b, d: c.d, p: c.p, iv: less([[0, f.w]], gaps.filter((g) => g[2] < m && g[3] > m).map((g): Span => (g[4] ? [far(g[0], g[4][0] * c.d), far(g[1], -g[4][1] * c.d)] : [g[0], g[1]]))) }
    })
    const x = (s: number, d: number) => (!d && corner.has(s) ? corner.get(s)! : s < 1e-6 ? f.l(d) : s > f.w - 1e-6 ? f.r(d) : s)
    rows.forEach((r, i) => {
      for (const [a, b] of r.iv) {
        quad(r.p, f.at(x(a, r.d), r.a, r.d), f.at(x(b, r.d), r.a, r.d), f.at(x(b, r.d), r.b, r.d), f.at(x(a, r.d), r.b, r.d))
        if (!r.d) continue
        if (a > 1e-6 && !corner.has(a)) quad(r.p, f.at(a, r.a, r.d), f.at(a, r.b, r.d), f.at(a, r.b, 0), f.at(a, r.a, 0))
        if (b < f.w - 1e-6 && !corner.has(b)) quad(r.p, f.at(b, r.a, 0), f.at(b, r.b, 0), f.at(b, r.b, r.d), f.at(b, r.a, r.d))
      }
      if (!r.d) return
      for (const [a, b] of less(r.iv, rows[i + 1]?.d ? rows[i + 1].iv : [])) quad(r.p, f.at(x(a, r.d), r.b, r.d), f.at(x(b, r.d), r.b, r.d), f.at(x(b, 0), r.b, 0), f.at(x(a, 0), r.b, 0))
      for (const [a, b] of less(r.iv, rows[i - 1]?.d ? rows[i - 1].iv : [])) quad(joint, f.at(x(a, 0), r.a, 0), f.at(x(b, 0), r.a, 0), f.at(x(b, r.d), r.a, r.d), f.at(x(a, r.d), r.a, r.d))
    })
  }
  /** Where the ground stands against a front ([s, z] along it), from s0 to s1: plain stone without courses below it. */
  const earth = (f: Facet, line: Span[], s0: number, s1: number): Gap[] => {
    const n = Math.max(1, Math.round((s1 - s0) / 7)), g = (s: number) => { const i = Math.max(1, line.findIndex((q) => q[0] >= s)), [a, b] = [line[i - 1], line[i]]; return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]) }
    return Array.from({ length: n }, (_, i): Gap => { const a = s0 + ((s1 - s0) * i) / n, b = s0 + ((s1 - s0) * (i + 1)) / n, z = Math.max(g(a), g(b)) + 0.03; quad(stone, f.at(a, 0, 0), f.at(b, 0, 0), f.at(b, z, 0), f.at(a, z, 0)); return [a, b, 0, z] })
  }
  /** Glass `d` behind a front in a dark frame, with posts at `posts`. */
  const pane = (f: Facet, s0: number, s1: number, z0: number, z1: number, posts: number[], d = 0.3, sides = 'lrtb', rail = 0.1) => {
    const e0 = s0 < 1e-6, e1 = s1 > f.w - 1e-6, L = (k: number) => (e0 ? f.l(k) : s0), R = (k: number) => (e1 ? f.r(k) : s1), e = -d + 0.1
    if (sides.includes('b')) quad(frame, f.at(L(0), z0, 0), f.at(R(0), z0, 0), f.at(R(-d), z0, -d), f.at(L(-d), z0, -d))
    if (sides.includes('t')) quad(frame, f.at(L(-d), z1, -d), f.at(R(-d), z1, -d), f.at(R(0), z1, 0), f.at(L(0), z1, 0))
    if (sides.includes('l')) quad(frame, f.at(s0, z0, 0), f.at(s0, z0, -d), f.at(s0, z1, -d), f.at(s0, z1, 0))
    if (sides.includes('r')) quad(frame, f.at(s1, z0, -d), f.at(s1, z0, 0), f.at(s1, z1, 0), f.at(s1, z1, -d))
    quad(glass, f.at(L(-d), z0, -d), f.at(R(-d), z0, -d), f.at(R(-d), z1, -d), f.at(L(-d), z1, -d))
    if (!hi && posts.length > 12) posts = posts.filter((_, i) => i % 2 === 0)
    const post = (a: number, b: number) => { quad(frame, f.at(a, z0, e), f.at(b, z0, e), f.at(b, z1, e), f.at(a, z1, e)); quad(frame, f.at(a, z0, -d), f.at(a, z0, e), f.at(a, z1, e), f.at(a, z1, -d)); quad(frame, f.at(b, z0, e), f.at(b, z0, -d), f.at(b, z1, -d), f.at(b, z1, e)) }
    const h = hi ? 0.06 : 0.09; for (const s of posts) post(s - h, s + h)
    if (hi) for (const [a, b, t] of [[z0, z0 + rail, 1], [z1 - rail, z1, 0]]) { const m = t ? b : a; quad(frame, f.at(L(e), a, e + 0.01), f.at(R(e), a, e + 0.01), f.at(R(e), b, e + 0.01), f.at(L(e), b, e + 0.01)); if (t) quad(frame, f.at(L(e), m, e + 0.01), f.at(R(e), m, e + 0.01), f.at(R(-d), m, -d), f.at(L(-d), m, -d)); else quad(frame, f.at(L(-d), m, -d), f.at(R(-d), m, -d), f.at(R(e), m, e + 0.01), f.at(L(e), m, e + 0.01)) }
  }
  const even = (a: number, b: number, step: number) => { const n = Math.round((b - a) / step); return Array.from({ length: n - 1 }, (_, i) => a + ((b - a) * (i + 1)) / n) }
  /** The offices' rhythm: one wide light, then two or three narrow ones. */
  const rhythm = (a: number, b: number) => { const o: number[] = [], w = [2.3, 0.85, 0.85, 1.7, 0.85, 2.3, 0.85]; for (let s = a, i = 0; ; i++) { s += w[i % 7]; if (s > b - 0.6) return o; o.push(s) } }
  /** A wall's head from outside to inside: coping `w` wide and the upstand behind it. */
  const head = (pts: XY[], closed: boolean, w: number, zt: number, zr: number) => { for (const f of walls(pts, closed)) { quad(stone, f.at(f.l(0), zt, 0), f.at(f.r(0), zt, 0), f.at(f.r(-w), zt, -w), f.at(f.l(-w), zt, -w)); quad(stone, f.at(f.r(-w), zr, -w), f.at(f.l(-w), zr, -w), f.at(f.l(-w), zt, -w), f.at(f.r(-w), zt, -w)) } }
  /** A ceiling of long stone boards between two walls: `n` boards parallel to a-b, `depth` in all. */
  const boards = (a: XY, b: XY, depth: number, left: (o: number) => [P2, P2], right: (o: number) => [P2, P2], step = 0.82) => {
    const at = (o: number): [XY, XY] => { const q = inset(a, b, o); return [meet(...q, ...left(o)), meet(...q, ...right(o))] }
    const n = Math.round(Math.abs(depth) / step), g = 0.06 * Math.sign(depth), edges = depth < -RECESS ? [0, -RECESS, depth] : [0, depth]
    for (let i = 0; i < edges.length - 1; i++) { const m = (edges[i] + edges[i + 1]) / 2, q0 = inset(a, b, edges[i]), q1 = inset(a, b, edges[i + 1]), L = left(m), R = right(m); down(hi ? joint : stone, ...flat([meet(...q0, ...L), meet(...q0, ...R), meet(...q1, ...R), meet(...q1, ...L)], SOFFIT + (hi ? 0.07 : 0))) }
    if (hi) for (let i = 0; i < n; i++) { const o0 = (i * depth) / n, o1 = ((i + 1) * depth) / n - g, [p, q] = at(o0 + g / 1e4), [r, s] = at(o1); down(stone, ...flat([p, q, s, r], SOFFIT)) }
  }

  // ======================================================================
  // The four outer fronts
  // ======================================================================
  const [S, E, N, Wf] = walls([T1, S0, NE, T2], true)
  const tower = walls([T1, T4, T3, T2], true), church = walls([SW, SE, NE, NW], true)
  /** Half the angle between two fronts, as the mitre's share of a course's depth. */
  const turn = (a: Facet, b: Facet) => { const p = a.n(0), q = b.n(0); return Math.tan(Math.acos(p[0] * q[0] + p[1] * q[1]) / 2) }
  const t4 = len(T1, T4), pw = len(T1, PW), pe = len(T1, PE), se = len(S0, SE), nw = len(NE, NW), kn = len(NE, KN), t3 = len(NE, T3)
  const q1 = E.w - RECESS / Math.sin(Math.abs(Math.atan2(NE[1] - S0[1], NE[0] - S0[0]) - Math.atan2(NE[1] - T2[1], NE[0] - T2[0])))
  const lv: Span = [40.6, 47.5] // the belfry's louvres
  {
    const a = t4 + 0.3, b = S.w - 0.9, c = t4 + 38
    clad(S, 0, TOP, [...earth(S, [[0, 0.1], [18, 0.6], [35, 1.45], [51, 2.15], [68, 2.85], [96, 2.95]], 0, pw), ...earth(S, [[0, 0.1], [18, 0.6], [35, 1.45], [51, 2.15], [68, 2.85], [96, 2.95]], pe, S.w), [t4, S.w, LOW, TOP, [turn(S, tower[1]), 0]], [0.75, t4 - 0.8, 9.5, 51.2], [a, b, 8.5, 10.4], [a, c, 4.05, 5.9], [pw, pe, 0, SOFFIT]])
    // solar panels up the tower's south face, in a shallow recess: no window, so dark at night
    const [l, r, b0, b1] = [0.75, t4 - 0.8, 9.5, 51.2], q = [[l, b0], [r, b0], [r, b1], [l, b1]] as const, n = 13
    q.forEach(([x, y], i) => { const [u, v] = q[(i + 1) % 4]; quad(stone, S.at(x, y, 0), S.at(u, v, 0), S.at(u, v, -0.25), S.at(x, y, -0.25)) })
    quad(frame, S.at(l, b0, -0.25), S.at(r, b0, -0.25), S.at(r, b1, -0.25), S.at(l, b1, -0.25))
    if (hi) for (let i = 0; i < n; i++) { const z0 = b0 + ((b1 - b0) * i) / n + 0.04, z1 = b0 + ((b1 - b0) * (i + 1)) / n - 0.04; bar(frame, S, [l + 0.05, z0], [r - 0.05, z0], z1 - z0, -0.25, -0.16) }
    pane(S, a, b, 8.5, 10.4, rhythm(a, b)); pane(S, a, c, 4.05, 5.9, rhythm(a, c))
  }
  clad(E, 0, HIGH, [...earth(E, [[0, 2.85], [56, 3.45]], 0, q1), [0, se, LOW, HIGH, [0, turn(church[0], E)]], [6.9, 8.3, 6.75, 11.6], [q1, E.w, 0, SOFFIT]])
  pane(E, 6.9, 8.3, 6.75, 11.6, [])
  {
    const g = kn + 20.7, w0 = t3 - 12.3, w1 = t3 - 6.4
    clad(N, 0, TOP, [...earth(N, [[0, 3.35], [16, 2.95], [33, 2.65], [50, 2.15], [66, 1.65], [83, 0.95], [100, 0.45]], kn, N.w), [0, nw + 1, HIGH, TOP], [nw, t3, LOW, TOP, [turn(N, church[3]), turn(tower[1], N)]], [0, kn, 0, SOFFIT], [kn, g, SILL, SOFFIT], [nw + 0.1, kn - 0.4, 9.8, 10.45], [w0, w1, 8.6, 10.3], [t3 - 0.5, N.w, ...lv]])
    pane(N, nw + 0.1, kn - 0.4, 9.8, 10.45, even(nw, kn, 2.7), 0.25, 'lrtb', 0.06); pane(N, w0, w1, 8.6, 10.3, rhythm(w0, w1))
    // the hall's glass runs round the corner into the courtyard
    const [e, n] = walls([K2, KN, on(KN, T2, (g - kn) / len(KN, T2))])
    pane(e, 0, e.w, SILL, CEIL, even(0, e.w, 1.75), 0.18, 'ltb', 0.14); pane(n, 0, n.w, SILL, SOFFIT, even(0, n.w, 2.6), 0.18, 'rtb', 0.14)
    quad(stone, e.at(0, 0, 0), e.at(e.w, 0, 0), e.at(e.w, SILL, 0), e.at(0, SILL, 0))
  }
  clad(Wf, 0, TOP, [[0, 5.9, ...lv]])

  // ======================================================================
  // Tower
  // ======================================================================
  {
    const loop: XY[] = [T1, T4, T3, T2], e = walls(loop, true)[1], s0 = 3.4
    clad(e, LOWROOF, TOP, [[s0, e.w, ...lv]]); head(loop, true, 1, TOP, TOPROOF); up(gravel, ...flat(loop, TOPROOF))
    // dark chamber behind, stone slats round three sides
    const line: XY[] = [on(T4, T3, s0 / e.w), T3, T2, on(T2, T1, 5.9 / Wf.w)], F = walls(line), D = -0.9
    F.forEach((f, i) => {
      const l = (d: number) => (i ? f.l(d) : 0), r = (d: number) => (i < 2 ? f.r(d) : f.w), sheet = (p: Part, z: number, d0: number, d1: number, top: boolean) => (top ? up : down)(p, f.at(l(d0), z, d0), f.at(r(d0), z, d0), f.at(r(d1), z, d1), f.at(l(d1), z, d1))
      const face = (p: Part, d: number, z0: number, z1: number) => quad(p, f.at(l(d), z0, d), f.at(r(d), z0, d), f.at(r(d), z1, d), f.at(l(d), z1, d))
      face(frame, D, ...lv); sheet(frame, lv[0], 0, D, true); sheet(frame, lv[1], 0, D, false)
      if (i === 0) quad(frame, f.at(0, lv[0], 0), f.at(0, lv[0], D), f.at(0, lv[1], D), f.at(0, lv[1], 0)); if (i === 2) quad(frame, f.at(f.w, lv[0], D), f.at(f.w, lv[0], 0), f.at(f.w, lv[1], 0), f.at(f.w, lv[1], D))
      const n = hi ? 13 : 7, step = (lv[1] - lv[0]) / n
      for (let k = 0; k < n; k++) { const z = lv[0] + step * (k + 0.5), h = step * 0.22; face(stone, 0.06, z - h, z + h); sheet(stone, z + h, 0.06, -0.4, true); sheet(frame, z - h, 0.06, -0.4, false); quad(frame, f.at(r(-0.4), z - h, -0.4), f.at(l(-0.4), z - h, -0.4), f.at(l(-0.4), z + h, -0.4), f.at(r(-0.4), z + h, -0.4)) }
    })
    // the wall across the top, and the cross
    const a: XY = [-49.6, 3.6], b: XY = [-44.6, 2.2]; box(stone, [[a[0], a[1] - 0.5], [b[0], b[1] - 0.5], b, a], TOPROOF, TOP - 0.02)
    const x = walls([[-47.99, 4.75], [-47.61, 6.65]])[0], o = x.w / 2; for (const [p, q, w] of [[[o - 0.12, TOPROOF], [o + 0.12, TOPROOF], 59.8 - TOPROOF], [[o - 1.95, 57.8], [o + 1.95, 57.8], 0.24]] as [XY, XY, number][]) { const c: XY[] = [[p[0], p[1]], [q[0], q[1]]]; bar(frame, x, c[0], c[1], w, -0.12, 0.12); quad(frame, x.at(q[0], p[1], -0.12), x.at(p[0], p[1], -0.12), x.at(p[0], p[1] + w, -0.12), x.at(q[0], p[1] + w, -0.12)) }
  }

  // ======================================================================
  // Church
  // ======================================================================
  {
    const loop: XY[] = [SW, SE, NE, NW], F = walls(loop, true), w = F[3], s1 = len(NW, K3), s2 = len(NW, K4)
    clad(F[0], LOWROOF, HIGH); clad(w, SOFFIT, HIGH, [[0, s1, SOFFIT, LOWROOF], [s2, w.w, SOFFIT, LOWROOF]])
    head(loop, true, 0.9, HIGH, HIGHROOF); up(gravel, ...flat(loop, HIGHROOF))
    // glass roof along the east wall, solar panels, hatches
    const g = flat([[39.4, -17.2], [42.1, -17.2], [47.2, 16.6], [43.9, 16.6]], 0), zg = 23.85
    up(glass, ...g.map(([x, y]): V3 => [x, y, zg])); for (const f of walls(g.map(([x, y]): XY => [x, y]), true)) { quad(frame, f.at(0, HIGHROOF, 0), f.at(f.w, HIGHROOF, 0), f.at(f.w, zg, 0), f.at(0, zg, 0)) }
    if (hi) for (let i = 1; i < 14; i++) { const t = i / 14, a = on([39.4, -17.2], [43.9, 16.6], t), b = on([42.1, -17.2], [47.2, 16.6], t); box(frame, [[a[0], a[1] - 0.05], [b[0], b[1] - 0.05], [b[0], b[1] + 0.05], [a[0], a[1] + 0.05]], zg - 0.1, zg + 0.08) }
    for (let i = 0; i < 14; i++) {
      const t = i / 13, a = on([26.67, 19.2], [22.1, -8], t), b = on([42.5, 17.1], [38.1, -10.5], t), h = 0.62, z = HIGHROOF + 0.75, r = 0.14, m = 0.07
      const q: V3[] = [[a[0], a[1] - h, z], [b[0], b[1] - h, z], [b[0], b[1] + h, z + 2 * r], [a[0], a[1] + h, z + 2 * r]]; up(frame, ...q); down(frame, ...q.map(([x, y, c]): V3 => [x, y, c - m])); for (let k = 0; k < 4; k++) { const u = q[k], v = q[(k + 1) % 4]; quad(frame, [u[0], u[1], u[2] - m], [v[0], v[1], v[2] - m], v, u) }
      if (hi) for (const s of [0.06, 0.35, 0.65, 0.94]) { const c = on(a, b, s); box(frame, plate4(c[0], c[1] + 0.3, 0.12, 0.12, 0), HIGHROOF, z + 0.14) }
    }
    box(stone, plate4(31.9, 20.5, 1.3, 1.3, 8), HIGHROOF, 23.1)
    // the name over the east front, drawn in strokes that stand out of the courses
    if (hi) {
      const A: Record<string, [number, [number, number][][]]> = {
        S: [1.2, [[[1.15, 1.72], [0.85, 1.95], [0.35, 1.95], [0.08, 1.65], [0.15, 1.25], [1.02, 0.78], [1.15, 0.38], [0.85, 0.06], [0.3, 0.06], [0.02, 0.32]]]], T: [1.35, [[[0, 1.95], [1.35, 1.95]], [[0.68, 1.95], [0.68, 0]]]], '.': [0.25, [[[0.1, 0], [0.1, 0.28]]]],
        R: [1.25, [[[0.1, 0], [0.1, 1.95]], [[0.1, 1.95], [0.85, 1.95], [1.1, 1.65], [1.1, 1.3], [0.85, 1], [0.1, 1]], [[0.6, 1], [1.2, 0]]]], I: [0.25, [[[0.12, 0], [0.12, 1.95]]]], N: [1.35, [[[0.1, 0], [0.1, 1.95]], [[0.1, 1.95], [1.25, 0]], [[1.25, 0], [1.25, 1.95]]]], A: [1.5, [[[0, 0], [0.75, 1.95]], [[0.75, 1.95], [1.5, 0]], [[0.3, 0.7], [1.2, 0.7]]]],
      }
      let s = se + 21.3
      for (const c of 'ST. TRINITATIS') { if (c === ' ') { s += 0.5; continue } const [wd, L] = A[c]; for (const l of L) for (let i = 1; i < l.length; i++) { const p = l[i - 1], q = l[i], k = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [((q[1] - p[1]) / k) * 0.11, (-(q[0] - p[0]) / k) * 0.11]; bar(stone, E, [s + p[0] + n[0], 20.1 + p[1] + n[1]], [s + q[0] + n[0], 20.1 + q[1] + n[1]], 0.22, -0.02, 0.24) } s += wd + 0.55 }
    }
    // ground floor: a stone pier, the long north window, glass round the corner to the south passage
    const a = on(S0, NE, q1 / E.w), [u, v] = inset(T2, NE, -RECESS), b = meet(u, v, NW, SW), [n, x, y] = walls([a, b, SW, PE]), p = 0.95, y1 = y.w - 2
    for (const [f, e] of [[n, n.w], [x, x.w], [y, y1]] as const) quad(stone, f.at(0, 0, 0), f.at(e, 0, 0), f.at(e, SILL, 0), f.at(0, SILL, 0))
    quad(stone, n.at(0, SILL, 0), n.at(p, SILL, 0), n.at(p, CEIL, 0), n.at(0, CEIL, 0)); pane(n, p, n.w, SILL, CEIL, even(p, n.w, 1.6), 0.18, 'ltb', 0.14)
    pane(x, 0, x.w, SILL, CEIL, even(0, x.w, 1.9), 0.18, 'tb', 0.14); pane(y, 0, y1, SILL, CEIL, even(0, y1, 1.9), 0.18, 'rtb', 0.14)
    quad(stone, y.at(y1, 0, 0), y.at(y.w, 0, 0), y.at(y.w, CEIL, 0), y.at(y1, CEIL, 0))
  }

  // ======================================================================
  // Courtyard, bridge and passages
  // ======================================================================
  {
    const F = walls([K4, K2, K1, K3]) // south wing, parish wing, bridge, as the court sees them
    const a = 0.6, b = F[0].w - 0.5, c = F[1].w - 0.5
    clad(F[0], SOFFIT, LOW, [[a, b, 8.5, 10.4]]); pane(F[0], a, b, 8.5, 10.4, rhythm(a, b)); clad(F[1], SOFFIT, LOW, [[0.5, c, 8.5, 10.4]]); pane(F[1], 0.5, c, 8.5, 10.4, rhythm(0.5, c)); clad(F[2], SOFFIT, LOW)
    const W = walls([PW, K2])[0]; quad(stone, W.at(0, 0, 0), W.at(W.w, 0, 0), W.at(W.w, CEIL, 0), W.at(0, CEIL, 0))
    // ceilings
    const NS = len(K1, KN) // the bridge's depth, square to the front all but a hair
    boards([...T2] as XY, [...NE] as XY, -NS * 1.005, () => [K2, KN], (o) => (-o < RECESS ? [S0, NE] : [SW, NW]))
    boards(T1, S0, 0.07 + Math.abs((K4[0] - T1[0]) * ((S0[1] - T1[1]) / len(T1, S0)) - (K4[1] - T1[1]) * ((S0[0] - T1[0]) / len(T1, S0))), () => [PW, K2], () => [PE, SW])
    // copings and roofs of the low wings
    head([T4, S0, on(SE, S0, -0.06)], false, 0.7, LOW, LOWROOF); head([on(NW, T3, -0.01), T3], false, 0.7, LOW, LOWROOF); head([on(K4, K2, -0.03), K2, K1, on(K3, K1, -0.03)], false, 0.7, LOW, LOWROOF)
    up(gravel, ...flat([T4, PW, K2, KN, T3], LOWROOF)); up(gravel, ...flat([PW, S0, SE, SW, K4, K2], LOWROOF)); up(gravel, ...flat([K1, K3, NW, KN], LOWROOF))
    for (const [x, y, w, h, d] of [[-24.5, 9.9, 2.7, 1.5, 4], [-13, 11.5, 2.7, 1.5, 4], [-7.3, -5.9, 1.9, 1.7, -18], [18.7, -14.5, 1.6, 1.5, -18]]) box(stone, plate4(x, y, w, h, d), LOWROOF, 12.25)
    { const q: XY[] = [[21.3, -16.5], [36.9, -21.7], [37.7, -19.3], [22, -14.2]]; box(frame, q, LOWROOF, 12); const c = [29.5, -17.9]; up(glass, ...q.map(([x, y]): V3 => [c[0] + (x - c[0]) * 0.985, c[1] + (y - c[1]) * 0.9, 12.07])) ; for (const f of walls(q.map(([x, y]): XY => [c[0] + (x - c[0]) * 0.985, c[1] + (y - c[1]) * 0.9]), true)) quad(frame, f.at(0, 12, 0), f.at(f.w, 12, 0), f.at(f.w, 12.07, 0), f.at(0, 12.07, 0)) }
    // the court's floor, a storey over the ring road at the tower: six steps to the north, a slope to the south
    const [u, v] = inset(T2, NE, -2.1), line = (d: number): [XY, XY] => { const q = inset(T2, NE, -d); return [meet(...q, K2, KN), meet(...q, SW, NW)] }, g0 = line(2.1), pier = on(S0, NE, q1 / E.w); void u; void v
    up(granite, ...flat([K2, K4, g0[1], g0[0]], COURT)); up(granite, ...flat([meet(...inset(T2, NE, -RECESS), SW, NW), pier, NE, NW], COURT))
    { const f = walls([NE, NW])[0]; quad(granite, f.at(0, 0, 0), f.at(f.w, 0, 0), f.at(f.w, COURT, 0), f.at(0, COURT, 0)); const c = walls([NE, pier].reverse() as XY[])[0]; quad(granite, c.at(0, 0, 0), c.at(c.w, 0, 0), c.at(c.w, COURT, 0), c.at(0, COURT, 0)); const d = walls([NW, g0[1]])[0]; quad(granite, d.at(0, 0, 0), d.at(d.w, 0, 0), d.at(d.w, COURT, 0), d.at(0, COURT, 0)) }
    // each step ends where the rising ground reaches it
    const steps = hi ? 6 : 3, k = 6 / steps, end = (z: number) => Math.min(1, (56.5 - (16 + (3.2 - z) / 0.0176)) / 29.2)
    for (let i = 0; i <= steps; i++) {
      const z = COURT - i * k * 0.175, [a0, b0] = line(2.1 - (i - 1) * k * 0.35), [a1, b1] = line(2.1 - i * k * 0.35), t = end(z), q0 = on(a0, b0, t), q1 = on(a1, b1, t), f = walls([q1, a1])[0]
      if (i) { up(granite, ...flat([a0, q0, q1, a1], z)); const e = walls([q0, q1])[0]; quad(granite, e.at(0, 0, 0), e.at(e.w, 0, 0), e.at(e.w, z, 0), e.at(0, z, 0)) }
      quad(granite, f.at(0, 0, 0), f.at(f.w, 0, 0), f.at(f.w, z, 0), f.at(0, z, 0))
    }
    { const q: V3[] = [[...K2, COURT], [...PW, 2.6], [...PE, 3.05], [...K4, COURT]]; up(granite, q[0], q[1], q[2], q[3]); const f = walls([PW, PE])[0]; quad(granite, f.at(0, 0, 0), f.at(f.w, 0, 0), f.at(f.w, 3.05, 0), f.at(0, 2.6, 0)) }
    // the basin under the bridge's inner edge, and the steps' handrail
    const wall = on(K1, K3, 0.27), far = on(K1, K3, 0.8), out = inset(wall, far, 0.9), ins = inset(wall, far, -1.5), B: XY[] = [ins[0], ins[1], out[1], out[0]], top = COURT + 0.55
    for (const f of walls(B, true)) { quad(granite, f.at(0, COURT, 0), f.at(f.w, COURT, 0), f.at(f.w, top, 0), f.at(0, top, 0)); quad(granite, f.at(f.l(0), top, 0), f.at(f.r(0), top, 0), f.at(f.r(-0.4), top, -0.4), f.at(f.l(-0.4), top, -0.4)); quad(granite, f.at(f.r(-0.4), top - 0.2, -0.4), f.at(f.l(-0.4), top - 0.2, -0.4), f.at(f.l(-0.4), top, -0.4), f.at(f.r(-0.4), top, -0.4)) } up(frame, ...flat(B, top - 0.2))
    if (hi) { const rod = (p: V3, q: V3, r = 0.035) => { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...d), e = d.map((c) => c / l), s: V3 = Math.abs(e[2]) > 0.9 ? [1, 0, 0] : [-e[1] / Math.hypot(e[0], e[1]), e[0] / Math.hypot(e[0], e[1]), 0], t: V3 = [e[1] * s[2] - e[2] * s[1], e[2] * s[0] - e[0] * s[2], e[0] * s[1] - e[1] * s[0]], c = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([m, n]) => [0, 1, 2].map((k) => (s[k] * m + t[k] * n) * r)); for (let i = 0; i < 4; i++) { const m = c[i], n = c[(i + 1) % 4], P = (o: V3, w: number[]): V3 => [o[0] + w[0], o[1] + w[1], o[2] + w[2]]; quad(frame, P(p, m), P(p, n), P(q, n), P(q, m)) } }
      const a = on(...line(2.3), 0.2), b = on(...line(0.05), 0.2), h = 0.9; rod([...a, COURT - 0.05], [...a, COURT + h]); rod([...b, 2.2], [...b, 2.4 + h]); rod([...a, COURT + h], [...b, 2.4 + h]) }
  }

  const parts = [
    { part: stone, material: finish('rochlitz-porphyry', 0xc09585) },
    { part: joint, material: finish('rochlitz-porphyry-shade', 0x85604f) },
    { part: frame, material: finish('dark-bronze-frame', 0x2b2a2b) },
    { part: glass, material: { ...PALETTE.window, color: 0x3c474e } },
    { part: granite, material: finish('granite-grey', 0x7d7972) },
    { part: gravel, material: finish('porphyry-gravel', 0xb98472) },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 0.01) part.pos[i] += UP
  return parts
}

if (import.meta.main) {
  const only = process.env.ONLY, draft = !!process.env.DRAFT // DRAFT=1 skips the two slow last steps, ONLY=low|detail writes one file
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-propsteikirche.glb', 6400, 239.5e3], [true, 'leipzig-propsteikirche.detail.glb', 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t = n()
    // nothing is culled: hidden faces are few here, and the long thin courses must all stay
    const size = () => writeGlb('Propsteikirche St. Trinitatis Leipzig', parts)
    const t0 = n(), b0 = size().length
    if (!draft) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
