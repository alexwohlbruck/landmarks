/**
 * Übersee-Museum, Bahnhofsplatz 13, Bremen. Built from 1891, the shell done in
 * 1893, by the city architects Ludwig Franzius, Ludwig Beermann and Heinrich
 * Flügel (all long dead), opened in 1896; an annex to the west with a second
 * court followed in 1908-11, when the front was changed too. Shown as it
 * stands now.
 *
 * Frame: x right, y forward, z up, metres, turned by the placement's bearing
 * of 308.15 degrees: the front looks to -y (south-east, Bahnhofsplatz), +x is
 * the side towards the tracks, -x the tram side. z 0 is the lowest map terrain
 * under the plan; on the map the ground climbs to about 0.9 m along the
 * front and 1.7 m at the rear corner by the tracks. The storeys below the
 * front's string course are set 0.3 m lower than first read from the photos
 * to stand on it (`settle`), and basement windows are left out where the
 * pavement reaches them.
 *
 * Sources
 *  - OSM way/247135794 and its parts. (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *  - Photos on Wikimedia Commons: Überseemuseum Bremen-IMG 9778.jpg (2014)
 *    and Der blaue Kontinent - Überseemuseum Bremen (2025).jpg
 *    (JoachimKohler-HB, CC BY-SA 4.0): front; Bremen-Uebersee-Museum 1.jpg
 *    (Jürgen Howaldt, CC BY-SA 2.0 de); Bremen, Überseemuseum und
 *    Hauptbahnhof.JPG and Bremen, Blick zum Bahnhofsplatz.JPG (Dguendel,
 *    CC BY 4.0): tram side; Bremen Uebersee Museum 0029-0036.JPG (Rami
 *    Tarawneh, CC BY 2.5): arcade, carving, sphinxes; 2012-08-08-fotoflug-
 *    bremen zweiter flug 1146/1150.JPG (CC BY 4.0): track side, rear and
 *    roofs, camera solved; Übersee-Museum Bremen 2026-01-31 01.jpg and
 *    2026-02-01 02.jpg (Leonhard Lenz, CC0): newest state and night lighting.
 *
 * Measured: plan (OSM), roofs (LoD2), storeys and bays (photos).
 * Estimated: the window behind the banner on the front (every photo shows a
 * banner there; it is left out), the ground floor of the pavilion on the track
 * side, the eight bays of the tram side's rear half (taken from the track
 * side), the height of the flue. Invented: motifs of the carved panels.
 * Not part of the model: the Übermaxx across the street and the glass bridge
 * to it (way/247135793), the totem pole and terrace in front.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, makeKit, orient, poly, rect, save, shift, triangulate, type Face, type Open, type XY } from './bremen-baumwollboerse'

// ===== Levels (metres over the lowest map terrain under the plan) ===========
const PLINTH = 2.3, S1 = 5.72, S2 = 10.1 // plinth mould; string of the long sides; string of the front
const CORN = 18.25, DECK = 18.6, RAIL = 19.5, TERR = 17.8
const FY = -52.8, GY = -53.85, RY = 69.2, PX = 25.4 // front, front gable, rear, side pavilions
const PY0 = 3.9, PY1 = 21.05, OV = 0.3, CD = 0.24

const mir = (p: XY[]): XY[] => [...p].reverse().map(([x, y]: XY): XY => [-x, y])

function build(detail: boolean) {
  const stone = new Part(), brick = new Part(), win = new Part(), roof = new Part(), white = new Part(), trim = new Part(), glass = win // trim: weathered dressings; the court roofs are window glass
  const K = makeKit(detail, trim, win, roof, detail ? 4 : 3), { flat, fbox, box, plate, lathe, limb, surround, wall, bar } = K

  // ===== Mitred bands along a path (outside is on the right) ================
  function offs(path: XY[], d: number, closed = false): XY[] {
    const n = path.length
    return path.map((p: XY, i: number): XY => {
      const a = closed || i > 0 ? path[(i + n - 1) % n] : null, b = closed || i < n - 1 ? path[(i + 1) % n] : null
      const no = (u: XY, v: XY): XY => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[1] - u[1]) / l, -(v[0] - u[0]) / l] }
      const m = a ? no(a, p) : no(p, b as XY), k = b ? no(p, b) : m, q = 1 + m[0] * k[0] + m[1] * k[1]
      return [p[0] + ((m[0] + k[0]) * d) / q, p[1] + ((m[1] + k[1]) * d) / q]
    })
  }
  /** Moulding with faces f(ront) t(op) u(nderside) k (back), ends capped with 'c'. */
  function band(part: Part, path: XY[], z0: number, z1: number, d: number, d0 = 0, faces = 'ftu', closed = false) {
    const A = offs(path, d0, closed), B = offs(path, d, closed), n = path.length, v = (p: XY, z: number): V3 => [p[0], p[1], z]
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, o: V3 = [path[j][1] - path[i][1], -(path[j][0] - path[i][0]), 0]
      if (faces.includes('f')) poly(part, [v(B[i], z0), v(B[j], z0), v(B[j], z1), v(B[i], z1)], o)
      if (faces.includes('k')) poly(part, [v(A[i], z0), v(A[j], z0), v(A[j], z1), v(A[i], z1)], [-o[0], -o[1], 0])
      if (faces.includes('t')) poly(part, [v(A[i], z1), v(A[j], z1), v(B[j], z1), v(B[i], z1)], [0, 0, 1])
      if (faces.includes('u')) poly(part, [v(A[i], z0), v(A[j], z0), v(B[j], z0), v(B[i], z0)], [0, 0, -1])
    }
    if (faces.includes('c')) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) poly(part, [v(A[i], z0), v(B[i], z0), v(B[i], z1), v(A[i], z1)], [path[i][0] - path[j][0], path[i][1] - path[j][1], 0])
  }
  const edges = (path: XY[]) => path.slice(1).map((b: XY, i: number) => face(path[i], b))

  /** A quad with rounded shading, wound to face `out`. */
  function soft(part: Part, q: V3[], n: V3[], out: V3) {
    const [a, b, c] = q, x: V3 = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    const o = x[0] * out[0] + x[1] * out[1] + x[2] * out[2] < 0 ? [0, 3, 2, 1] : [0, 1, 2, 3], u: number[] = [0, 0]
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 3]]) part.tri(q[o[i]], q[o[j]], q[o[k]], u, u, u, [n[o[i]], n[o[j]], n[o[k]]])
  }

  // ===== The parts of a bay =================================================
  type Row = { h0: number; h1: number; n: number }
  /** A stone window group in a hole of the wall, W wide over all, with rows of lights between mullions. */
  function group(F: Face, c: number, W: number, z0: number, z1: number, rows: Row[], fr = 0.24, plateOf: Part = trim) {
    const dep = rows[0].n > 3 ? 0.2 : 0.34
    if (detail) {
      const os = rows.map((r: Row): Open => ({ s: c, w: W - 2 * fr, h0: r.h0, h1: r.h1, fr: 0, dep }))
      wall(plateOf, F, rect(c - W / 2, c + W / 2, z0, z1), os)
    } else flat(plateOf, F, rect(c - W / 2, c + W / 2, z0, z1), 0.06)
    for (const r of rows) {
      const m = r.n > 3 ? 0.17 : 0.2, w = (W - 2 * fr - (r.n - 1) * m) / r.n
      for (let i = 0; i < r.n; i++) {
        const s = c - W / 2 + fr + i * (w + m)
        if (!detail) flat(win, F, rect(s, s + w, r.h0, r.h1), 0.12)
        else if (i) { fbox(trim, F, s - m, s, r.h0, r.h1, -dep, 0, 'ktb') }
      }
      if (detail) { fbox(trim, F, c - W / 2, c + W / 2, r.h0 - 0.13, r.h0, 0, 0.13, 'k'); if (r.h1 - r.h0 > 2.6) flat(roof, F, rect(c - W / 2 + fr, c + W / 2 - fr, r.h1 - 0.86, r.h1 - 0.76), -dep + 0.06) }
    }
  }
  /** Carved panel: a frame, scrolls to both sides and a head or cartouche. */
  function relief(F: Face, c: number, w: number, z0: number, z1: number, kind = 0) {
    if (!detail) return
    const G = F, h = z1 - z0, m = (z0 + z1) / 2
    fbox(trim, G, c - w / 2, c + w / 2, z1 - 0.06, z1, 0, 0.07, 'klrt'); if (kind) flat(trim, G, rect(c - w / 2, c + w / 2, z0, z1 - 0.06), 0.05)
    if (kind === 2) { // the figure panels of the pavilions: three beasts in low relief
      for (const k of [-1, 0, 1]) { const x = c + (k * w) / 3.1; plate(stone, G, [[x - 0.3, z0 + 0.12], [x - 0.2, z0 + 0.12], [x - 0.12, m - 0.1], [x + 0.1, m - 0.1], [x + 0.16, z0 + 0.12], [x + 0.26, z0 + 0.12], [x + 0.32, m + 0.12], [x + 0.1, z1 - 0.14], [x - 0.26, m + 0.16]], 0, 0.07) }
      return
    }
    const r = h * 0.36, at = (x: number, q: number, a: number) => G.P(x + q * Math.cos(a), m + q * Math.sin(a), 0.07)
    for (const k of [-1, 1]) {
      if (kind) { knob(G, c + k * w * 0.3, m, r * 0.7, 0.12, 5); continue }
      // a leafy scroll: an open ring round a bud, tied to the head by a stem
      const x = c + k * w * 0.32, n = 7, a0 = k > 0 ? Math.PI : 0
      for (let i = 0; i < n - 1; i++) { const [a, b] = [a0 + (2 * Math.PI * i) / n, a0 + (2 * Math.PI * (i + 1)) / n]; poly(stone, [at(x, r, a), at(x, r, b), at(x, r * 0.62, b), at(x, r * 0.62, a)], F.N) }
      poly(stone, [at(x, r * 0.36, 0), at(x, r * 0.36, 1.6), at(x, r * 0.36, 3.1), at(x, r * 0.36, 4.7)], F.N)
      poly(stone, [G.P(c + k * h * 0.36, m - 0.03, 0.07), G.P(x - k * r * 0.7, m - h * 0.36, 0.07), G.P(x - k * r * 0.9, m - h * 0.1, 0.07)], F.N)
      poly(stone, [G.P(c + k * h * 0.34, m + 0.1, 0.07), G.P(x - k * r * 0.75, m + h * 0.38, 0.07), G.P(x - k * r * 1.0, m + h * 0.14, 0.07)], F.N)
    }
    if (kind) plate(stone, G, [[c - 0.24, z0 + 0.1], [c + 0.24, z0 + 0.1], [c + 0.3, m], [c + 0.2, z1 - 0.1], [c - 0.2, z1 - 0.1], [c - 0.3, m]], 0, 0.1)
    else { knob(G, c, m + 0.02, h * 0.34, 0.2, 6) }
  }
  /** A blunt round boss: rim and a smaller front. */
  function knob(F: Face, s: number, z: number, r: number, d: number, n: number, part = stone) {
    const an = (i: number) => (2 * Math.PI * ((i % n) + 0.5)) / n, at = (q: number, i: number, e: number) => F.P(s + q * Math.cos(an(i)), z + q * Math.sin(an(i)), e)
    const no = (i: number): V3 => { const c = Math.cos(an(i)) * 0.7, v = Math.sin(an(i)) * 0.7; return [F.t[0] * c + F.o[0] * 0.714, F.t[1] * c + F.o[1] * 0.714, v] }
    for (let i = 0; i < n; i++) soft(part, [at(r, i, 0), at(r, i + 1, 0), at(r * 0.55, i + 1, d), at(r * 0.55, i, d)], [no(i), no(i + 1), no(i + 1), no(i)], [no(i)[0] + no(i + 1)[0], no(i)[1] + no(i + 1)[1], no(i)[2] + no(i + 1)[2]])
    poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(r * 0.55, i, d)), F.N)
  }
  /** Small pediment over a window: 't'riangular or 's'egmental. */
  function pediment(F: Face, c: number, w: number, z: number, h: number, kind: 't' | 's') {
    const a = w / 2 + 0.2, n = detail ? 5 : 4, top: XY[] = kind === 't' ? [[c + a, z + 0.22], [c, z + h], [c - a, z + 0.22]] : Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = (Math.PI * (0.14 + (0.72 * i) / n)); return [c + (a * Math.cos(t)) / Math.cos(Math.PI * 0.14), z + 0.22 + ((h - 0.22) * (Math.sin(t) - Math.sin(Math.PI * 0.14))) / (1 - Math.sin(Math.PI * 0.14))] })
    if (!detail) { plate(trim, F, [[c - a, z], [c + a, z], ...top], 0, 0.2); return }
    fbox(trim, F, c - a, c + a, z, z + 0.16, 0, 0.36)
    // the raking or curved cornice as one ring, and the field behind it
    const inn: XY[] = top.map(([s, q]: XY): XY => [c + (s - c) * 0.86, q - 0.2]), G = F
    inn[0] = [c + a - 0.36, z + 0.16]; inn[inn.length - 1] = [c - a + 0.36, z + 0.16]
    const T: XY[] = [[c + a, z + 0.16], ...top, [c - a, z + 0.16]], I: XY[] = [inn[0], ...inn, inn[inn.length - 1]]
    for (let i = 0; i < T.length - 1; i++) {
      const [p, q, r, s] = [T[i], T[i + 1], I[i + 1], I[i]]
      poly(trim, [G.P(p[0], p[1], 0.36), G.P(q[0], q[1], 0.36), G.P(r[0], r[1], 0.36), G.P(s[0], s[1], 0.36)], F.N)
      poly(trim, [G.P(p[0], p[1], 0), G.P(q[0], q[1], 0), G.P(q[0], q[1], 0.36), G.P(p[0], p[1], 0.36)], [F.t[0] * (q[1] - p[1]), F.t[1] * (q[1] - p[1]), p[0] - q[0]])
      if (Math.hypot(s[0] - r[0], s[1] - r[1]) > 1e-6) poly(trim, [G.P(s[0], s[1], 0.1), G.P(r[0], r[1], 0.1), G.P(r[0], r[1], 0.36), G.P(s[0], s[1], 0.36)], [F.t[0] * (s[1] - r[1]), F.t[1] * (s[1] - r[1]), r[0] - s[0]])
    }
    for (const t of triangulate(I.slice(1, -1))) poly(stone, t.map(([s, q]: XY) => G.P(s, q, 0.1)), F.N)
    const k = z + 0.2 + (h - 0.4) * 0.42, G1 = shift(F, 0.1)
    knob(G1, c, k, 0.22, 0.12, 5, stone)
  }
  type Bay = { c: number; W?: number; n?: number; top?: number; ped?: 't' | 's' }
  /**
   * The upper storeys of a brick wall: two tall rows with a carved panel
   * between them, a pediment, and a row of narrow lights under the cornice.
   */
  function upper(F: Face, s0: number, s1: number, bays: Bay[], top = 17.7, low = S1) {
    const L = bays.map((b: Bay) => ({ c: b.c, W: b.W ?? 2.62, n: b.n ?? 2, top: b.top ?? 4, ped: b.ped })).sort((a: { c: number }, b: { c: number }) => a.c - b.c)
    if (detail) { for (const t of triangulate(rect(s0, s1, low, top), L.flatMap((b: { c: number; W: number }) => [rect(b.c - b.W / 2, b.c + b.W / 2, low + 0.03, 13.45), rect(b.c - b.W / 2 + 0.1, b.c + b.W / 2 - 0.1, 15.12, 17.62)]))) poly(brick, t.map(([s, h]: XY) => F.P(s, h)), F.N) } else flat(brick, F, rect(s0, s1, low, top), 0)
    for (const b of L) {
      group(F, b.c, b.W, low + 0.03, 13.45, [{ h0: 6.0, h1: 8.9, n: b.n }, { h0: 10.35, h1: 13.15, n: b.n }])
      relief(F, b.c, b.W - 0.3, 9.12, 10.12)
      group(F, b.c, b.W - 0.2, 15.12, 17.62, [{ h0: 15.3, h1: 17.42, n: b.top }], 0.13)
      if (b.ped) pediment(F, b.c, b.W + 0.1, 13.5, 1.1, b.ped)
    }
    // pale courses between the windows
    if (!detail) return
    const xs = [s0, ...L.flatMap((b: { c: number; W: number }) => [b.c - b.W / 2, b.c + b.W / 2]), s1]
    for (const [a, h] of [[8.95, 0.24], [10.05, 0.26]]) for (let i = 0; i < xs.length; i += 2) if (xs[i + 1] - xs[i] > 0.15) flat(stone, F, rect(xs[i], xs[i + 1], a, a + h), 0.05)
  }
  /** Three rows of triple windows in a stone wall (corner blocks, tram-side pavilion). */
  function stoneRows(F: Face, s0: number, s1: number, cs: number[], W: number, z0 = S1, kind = 1, rows3 = true) {
    const holes = cs.flatMap((c: number) => [...(rows3 ? [rect(c - W / 2, c + W / 2, 5.86, 9.15)] : []), rect(c - W / 2, c + W / 2, 10.3, 13.7), rect(c - W / 2, c + W / 2, 15.0, 17.5)])
    if (detail) { for (const t of triangulate(rect(s0, s1, z0, 17.7), holes)) poly(stone, t.map(([s, h]: XY) => F.P(s, h)), F.N) } else flat(stone, F, rect(s0, s1, z0, 17.7), 0)
    const gr = (c: number, a: number, b: number, h0: number, h1: number) => {
      if (detail) { group(F, c, W, a, b, [{ h0, h1, n: 3 }], 0.24, stone); return }
      const w = (W - 0.88) / 3; for (const k of [-1, 0, 1]) flat(win, F, rect(c + k * (w + 0.2) - w / 2, c + k * (w + 0.2) + w / 2, h0, h1), 0.06)
    }
    for (const c of cs) {
      if (rows3) { gr(c, 5.86, 9.15, 6.05, 8.95); relief(F, c, W, 9.3, 10.1, kind) }
      gr(c, 10.3, 13.7, 10.5, 13.3); fbox(stone, F, c - W / 2 - 0.12, c + W / 2 + 0.12, 13.72, 13.9, 0, 0.3)
      relief(F, c, W, 14.0, 14.76, kind); gr(c, 15.0, 17.5, 15.15, 17.25)
    }
  }
  /** Sill of the basement windows: a hand above the pavement, which climbs to the rear and to the tracks. Where it leaves no height, no window. */
  const street = (F: Face, s: number) => { const p = F.P(s, 0), r = (p[0] + 22) / 44; return ((1 - r) * (0.99 + 0.003 * p[1]) + r * (0.98 + 0.0066 * p[1]) + 0.32) / 0.85 }
  /** Ground floor of the long sides: stone, or brick towards the tracks. */
  function ground(F: Face, s0: number, s1: number, part: Part, cs: number[], z1 = S1) {
    const os = cs.filter((c: number) => street(F, c) < 1.72).flatMap((c: number) => [-0.68, 0.68].map((k: number): Open => { const h = street(F, c); return { s: c + k, w: 0.95, h0: h, h1: Math.min(2.08, h + 0.9), fr: 0, dep: 0.45 } }))
    if (part === stone) { wall(trim, F, rect(s0, s1, 0, PLINTH - 0.1), os, trim); flat(stone, F, rect(s0, s1, PLINTH - 0.1, z1), 0) } else wall(part, F, rect(s0, s1, 0, z1), detail ? os : [], part)
  }
  const quoin = (F: Face, a: number, b: number, z0 = S1, z1 = 17.7) => fbox(stone, F, a, b, z0, z1, 0, 0.1, 'ktb')

  // ===== Main walls =========================================================
  const R1: XY[] = [[7.45, FY], [22.1, FY], [22.1, -37.1], [21.4, -37.1], [21.4, -21.2], [21, -21.2], [21, -12.5], [21.3, -12.5], [21.3, -4.7], [21, -4.7], [21, PY0]]
  const R2: XY[] = [[21, PY1], [21, 61.5], [22, 61.5], [22, 70], [13.4, 70], [13.4, RY], [-13.4, RY], [-13.4, 70], [-22, 70], [-22, 61.5], [-21, 61.5], [-21, PY1]]
  for (const M of [1, -1]) {
    const E = edges(M > 0 ? R1 : mir(R1)), e = (i: number) => E[M > 0 ? i : E.length - 1 - i]
    /** Place along an edge from its y (or, on the front, |x|). */
    const at = (F: Face, y: number) => Math.abs(y - F.a[1]), GF = M > 0 ? brick : stone
    // --- the front wing ---
    {
      const F = e(0), x = (v: number) => Math.abs(M * v - F.a[0]), cs = [9.4, 14.3, 19.1].map(x), os: Open[] = []
      for (const c of cs) os.push({ s: c, w: 2, h0: 3.1, h1: 5.8, fr: 0, dep: 0.3 }, { s: c, w: 2, h0: 6.62, h1: 7.9, head: 'round', hs: 6.9, fr: 0, dep: 0.3 }, ...[-0.6, 0.6].map((k: number): Open => ({ s: c + k, w: 0.8, h0: 1.12, h1: 1.85, fr: 0, dep: 0.35 })))
      wall(trim, F, rect(0, F.L, 0, PLINTH - 0.1), os.filter((o: Open) => o.h1 < 2.1), trim); wall(stone, F, rect(0, F.L, PLINTH - 0.1, S2), os.filter((o: Open) => o.h1 > 2.1), stone)
      if (detail) for (const c of cs) { surround(trim, F, { s: c, w: 2.0, h0: 6.62, h1: 7.9, head: 'round', hs: 6.9 }, 0.32, 0.05); fbox(stone, F, c - 1.12, c + 1.12, 5.8, 6.06, 0, 0.07); fbox(stone, F, c - 1.12, c + 1.12, 2.92, 3.1, 0, 0.12) }
      frontRows(F, 0, F.L, cs)
      const ps = [11.9, 16.8, 21.6].map(x)
      for (const p of ps) pilaster(F, p, p === ps[2] ? 0.9 : 0.72)
      // the side of the front wing: a bay like the front's and one of stone
      const G = e(1), y1 = at(G, -49.2), y2 = at(G, -41.3), m = at(G, -45.6), lo = Math.min(m, at(G, FY)), hi = Math.max(m, at(G, FY)), l2 = Math.min(m, at(G, -37.1)), h2 = Math.max(m, at(G, -37.1)), gs: Open[] = []
      for (const c of [y1, y2]) gs.push({ s: c, w: 1.5, h0: 3.0, h1: 6.0, fr: 0, dep: 0.35 }, { s: c, w: 1.5, h0: 6.5, h1: 7.9, head: 'round', hs: 7.15, fr: 0, dep: 0.35 }, ...[-0.6, 0.6].map((k: number): Open => ({ s: c + k, w: 0.6, h0: 1.12, h1: 1.85, fr: 0, dep: 0.35 })))
      wall(trim, G, rect(0, G.L, 0, PLINTH - 0.1), gs.filter((o: Open) => o.h1 < 2.1), trim); wall(stone, G, rect(0, G.L, PLINTH - 0.1, S2), gs.filter((o: Open) => o.h1 > 2.1), stone)
      if (detail) for (const c of [y1, y2]) surround(trim, G, { s: c, w: 1.5, h0: 6.5, h1: 7.9, head: 'round', hs: 7.15 }, 0.3, 0.05)
      frontRows(G, lo, hi, [y1]); pilaster(G, at(G, -52.32), 0.9)
      stoneRows(G, l2, h2, [y2], 3.1, S2, 1, false)
      // its short return to the rear
      const H = e(2); flat(trim, H, rect(0, H.L, 0, PLINTH - 0.1), 0); flat(stone, H, rect(0, H.L, PLINTH - 0.1, 17.7), 0)
    }
    // --- the long side, front half: 3 + 2 + 1 + 2 bays ---
    for (const [i, bays] of [[3, [[-34.4, 's'], [-29.4, 't'], [-24.4, 's']]], [5, [[-19.1, 't'], [-14.7, 't']]], [7, [[-8.6, 's']]], [9, [[-2.7, 't'], [1.6, 't']]]] as [number, [number, 't' | 's'][]][]) {
      const F = e(i), B = bays.map(([y, p]: [number, 't' | 's']): Bay => (i === 7 ? { c: at(F, y), W: 3.7, n: 3, ped: p, top: 4 } : { c: at(F, y), ped: p }))
      ground(F, 0, F.L, GF, B.map((b: Bay) => b.c)); upper(F, 0, F.L, B)
      if (i === 3) quoin(F, ...(M > 0 ? [F.L - 0.75, F.L] : [0, 0.75]) as [number, number])
      if (i === 7) { quoin(F, 0, 0.9); quoin(F, F.L - 0.9, F.L) }
    }
    for (const i of [4, 6, 8]) { const F = e(i); flat(M > 0 ? brick : trim, F, rect(0, F.L, 0, PLINTH - 0.1), 0); flat(GF, F, rect(0, F.L, PLINTH - 0.1, S1), 0); flat(stone, F, rect(0, F.L, S1, 17.7), 0) }
  }
  /** The two storeys of the front: single windows in brick, a hood on the lower. */
  function frontRows(F: Face, s0: number, s1: number, cs0: number[]) {
    const cs = [...cs0].sort((a: number, b: number) => a - b), W = 2.1, r = (c: number, a: number, b: number) => rect(c - W / 2, c + W / 2, a, b)
    if (detail) { for (const t of triangulate(rect(s0, s1, S2, 17.7), cs.flatMap((c: number) => [r(c, 10.28, 13.55), r(c, 15.0, 17.6)]))) poly(brick, t.map(([s, h]: XY) => F.P(s, h)), F.N) } else flat(brick, F, rect(s0, s1, S2, 17.7), 0)
    for (const c of cs) {
      group(F, c, W, 10.28, 13.55, [{ h0: 10.45, h1: 13.25, n: 1 }]); group(F, c, W, 15.0, 17.6, [{ h0: 15.1, h1: 17.4, n: 1 }])
      fbox(stone, F, c - 1.45, c + 1.45, 13.85, 14.12, 0, 0.32); if (detail) fbox(stone, F, c - 1.15, c + 1.15, 13.55, 13.85, 0, 0.1, 'kt')
    }
    const xs = [s0, ...cs.flatMap((c: number) => [c - W / 2, c + W / 2]), s1]
    fbox(stone, F, s0, s1, 14.68, 14.95, 0, 0.05, detail ? 'k' : 'klrtb')
    if (detail) for (let i = 0; i < xs.length; i += 2) flat(stone, F, rect(xs[i], xs[i + 1], 12.75, 12.98), 0.05)
  }
  function pilaster(F: Face, s: number, w: number) {
    const a = s - w / 2, b = s + w / 2
    if (!detail) { fbox(stone, F, a, b, S2, 17.7, 0, 0.18, 'ktb'); return }
    fbox(stone, F, a - 0.1, b + 0.1, S2, 11.15, 0, 0.3, 'kb'); fbox(stone, F, a - 0.05, b + 0.05, 11.15, 11.35, 0, 0.26)
    fbox(stone, F, a, b, 11.35, 17.05, 0, 0.18, 'ktb'); fbox(stone, F, a - 0.05, b + 0.05, 17.05, 17.4, 0, 0.26); fbox(trim, F, a - 0.12, b + 0.12, 17.4, 17.62, 0, 0.33)
    for (const k of [a, b]) knob(shift(F, 0.26), k, 17.32, 0.13, 0.06, 5, trim)
  }

  // --- the rear half: eight bays a side, corner blocks, five bays behind ---
  {
    const E = edges(R2)
    for (const [F, part] of [[E[0], brick], [E[10], stone]] as [Face, Part][]) {
      const B = Array.from({ length: 8 }, (_: unknown, i: number): Bay => ({ c: Math.abs(PY1 + 2.55 + i * 5.05 - F.a[1]), ped: i % 2 ? 't' : 's' }))
      ground(F, 0, F.L, part, B.map((b: Bay) => b.c)); upper(F, 0, F.L, B)
    }
    { const F = E[5], B = [-2, -1, 0, 1, 2].map((k: number): Bay => ({ c: F.L / 2 + k * 5.05, ped: 't', W: k ? 2.75 : 3.1 })); ground(F, 0, F.L, stone, B.map((b: Bay) => b.c)); upper(F, 0, F.L, B) }
    for (const i of [1, 4, 6, 9]) { const F = E[i]; flat(trim, F, rect(0, F.L, 0, PLINTH - 0.1), 0); flat(stone, F, rect(0, F.L, PLINTH - 0.1, 17.7), 0) }
    for (const i of [2, 3, 7, 8]) {
      const F = E[i], c = F.L / 2, d = i === 3 ? 1.75 : i === 7 ? F.L - 1.75 : 0 // the rear blocks have a door beside the inner corner
      stoneRows(F, 0, F.L, [c], 3.3)
      const os: Open[] = d ? [{ s: d, w: 1.2, h0: street(F, d) - 0.05, h1: 3.6, fr: 0, dep: 0.35, glass: 'door' }] : street(F, c) > 1.72 ? [] : [-0.7, 0.7].map((k: number): Open => ({ s: c + k, w: 0.9, h0: street(F, c), h1: Math.min(2.08, street(F, c) + 0.9), fr: 0, dep: 0.4 }))
      if (d) wall(stone, F, rect(0, F.L, 0, S1), os, stone); else { wall(trim, F, rect(0, F.L, 0, PLINTH - 0.1), os, trim); flat(stone, F, rect(0, F.L, PLINTH - 0.1, S1), 0) }
    }
  }

  // ===== Mouldings along the walls ==========================================
  const corniceRuns = [R1, mir(R1), R2]
  for (const r of corniceRuns) {
    band(stone, r, 17.7, DECK, 0, 0, 'f')
    band(stone, r, 17.95, CORN, 0.87)
    if (detail) band(stone, r, 17.62, 17.74, 0.12)
    if (detail) for (const F of edges(r)) { // scrolled brackets under the cornice
      if (F.L < 2) continue
      const n = Math.round((F.L - 0.6) / 1.25)
      for (let i = 0; i <= n; i++) { const s = 0.3 + ((F.L - 0.6) * i) / n; fbox(trim, F, s - 0.13, s + 0.13, 17.72, 17.95, 0, 0.7, 'kt') }
    }
  }
  const sideA = R1.slice(3), sideL = mir(R1).slice(0, 8)
  for (const r of [sideA, sideL, R2]) { band(trim, r, S1 - 0.32, S1, 0.2); if (detail) band(stone, r, 14.82, 15.05, 0.09) }
  for (const r of [R1.slice(0, 3), mir(R1).slice(-3)]) { band(stone, r, S2 - 0.33, S2, 0.35, 0, 'ftuc'); if (detail) band(stone, r, S2 - 1.0, S2 - 0.85, 0.1, 0, 'ftuc') }
  for (const r of [R1.slice(0, 4), mir(R1), R2.slice(1, 11)]) band(trim, r, PLINTH - 0.22, PLINTH, 0.13, 0, 'ftuc')

  // ===== Parapets ===========================================================
  function balustrade(path: XY[], pitch = 3.2) {
    if (!detail) { band(trim, path, DECK - 0.35, RAIL, -0.08, -0.36, 'ftkc'); return }
    band(trim, path, DECK - 0.35, DECK + 0.12, -0.08, -0.4, 'ftkc'); band(trim, path, RAIL - 0.16, RAIL, -0.02, -0.4, 'ftukc')
    for (const F of edges(path)) {
      if (F.L < 1) continue
      const n = Math.max(1, Math.round(F.L / pitch))
      for (let i = 0; i <= n; i++) { const s = 0.3 + ((F.L - 0.6) * i) / n; fbox(trim, F, s - 0.24, s + 0.24, DECK + 0.12, RAIL - 0.16, -0.37, -0.05, 'tb') }
      const g = (F.L - 0.6) / n
      for (let i = 0; i < n; i++) { const a = 0.3 + g * i + 0.24, b = 0.3 + g * (i + 1) - 0.24, m = Math.max(1, Math.round((b - a) / 0.6)); for (let k = 0; k < m; k++) baluster(F, a + ((b - a) * (k + 0.5)) / m) }
    }
  }
  /** A baluster with a belly, three-sided to save faces. */
  function baluster(F: Face, s: number) {
    const z = [DECK + 0.12, DECK + 0.36, RAIL - 0.16], w = [0.1, 0.17, 0.09]
    const an = (i: number) => ((i % 3) * 2 * Math.PI) / 3 + Math.PI, q = (j: number, i: number): V3 => F.P(s + w[j] * Math.sin(an(i)), z[j], -0.2 + w[j] * Math.cos(an(i)))
    const no = (i: number): V3 => [F.t[0] * Math.sin(an(i)) + F.o[0] * Math.cos(an(i)), F.t[1] * Math.sin(an(i)) + F.o[1] * Math.cos(an(i)), 0]
    for (let k = 0; k < 2; k++) for (let i = 0; i < 3; i++) soft(trim, [q(k, i), q(k, i + 1), q(k + 1, i + 1), q(k + 1, i)], [no(i), no(i + 1), no(i + 1), no(i)], [no(i)[0] + no(i + 1)[0], no(i)[1] + no(i + 1)[1], 0])
  }
  const b1: XY[] = [[8.4, FY], [22.1, FY], [22.1, -45.7]], b2: XY[] = [...R1.slice(3, 10), [21, 3.25]], b3: XY[] = [[21, 21.7], [21, 61.5]]
  for (const p of [b1, b2, b3]) { balustrade(p); balustrade(mir(p)) }
  balustrade([[13.4, RY], [-13.4, RY]])

  // ===== The four corner attics =============================================
  function attic(x0: number, x1: number, y0: number, y1: number, top: Part, pole: boolean) {
    const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0 = DECK - 0.35
    for (let i = 0; i < 4; i++) {
      const F = face(r[i], r[(i + 1) % 4]), c = F.L / 2, W = 3.4
      if (detail) { for (const t of triangulate(rect(0, F.L, z0, 23.1), [rect(c - W / 2, c + W / 2, 19.62, 21.6)])) poly(stone, t.map(([s, h]: XY) => F.P(s, h)), F.N); group(F, c, W, 19.62, 21.6, [{ h0: 19.75, h1: 21.4, n: 3 }], 0.24, stone) } else { flat(stone, F, rect(0, F.L, z0, 23.1), 0); for (const k of [-1, 0, 1]) flat(win, F, rect(c + k * 1.04 - 0.42, c + k * 1.04 + 0.42, 19.75, 21.4), 0.06) }
      if (detail) { knob(F, c, 22.7, 0.24, 0.1, 6); for (const k of [-1, 1]) flat(stone, F, rect(c + k * 0.95 - 0.6, c + k * 0.95 + 0.6, 22.6, 22.8), 0.07) } // garland on the parapet
    }
    if (detail) band(stone, r, 19.22, 19.4, 0.12, 0, 'ftu', true)
    band(trim, r, 21.75, 22.1, 0.42, 0, 'ftu', true); band(stone, r, 22.95, 23.15, 0.06, -0.4, 'ftuk', true); band(stone, r, 22.4, 22.95, 0, -0.4, 'k', true)
    const q = offs(r, -0.4, true); poly(top, q.map(([x, y]: XY): V3 => [x, y, 22.4]), [0, 0, 1])
    if (pole) limb(white, [(x0 + x1) / 2, (y0 + y1) / 2, 22.35], [(x0 + x1) / 2, (y0 + y1) / 2, 30.6], 0.08, 0.05, detail ? 6 : 4)
  }
  attic(13.45, 22.1, -45.7, -37.1, roof, true); attic(-22.1, -13.45, -45.7, -37.1, white, true)
  attic(13.4, 22, 61.5, 70, roof, false); attic(-22, -13.4, 61.5, 70, roof, false)

  // ===== Gabled roofs =======================================================
  /** A gabled body: F its front, D its depth, from z0; walls, cornice, roof. */
  function gable(F: Face, D: number, z0: number, E0: number, RZ: number, ov: number, tymp: Part, sideP: Part, back: Part, cd = 0.62) {
    const L = F.L, hw = L / 2 + ov, sl = (RZ - E0) / hw, zs = (s: number) => RZ - Math.abs(s - L / 2) * sl, T = 0.3, d1 = 1
    const prof = (d: number, k: number): V3[] => [F.P(-ov, E0 - k, d), F.P(L / 2, RZ - k, d), F.P(L + ov, E0 - k, d)]
    const [a, b, a2, b2] = [prof(d1, 0), prof(-D, 0), prof(d1, T), prof(-D, T)]
    for (const [i, u] of [[0, -1], [1, 1]]) {
      const o: V3 = [F.t[0] * u * sl, F.t[1] * u * sl, 1]
      poly(roof, [a[i], a[i + 1], b[i + 1], b[i]], o); poly(stone, [a2[i], a2[i + 1], b2[i + 1], b2[i]], [-o[0], -o[1], -1])
      poly(stone, [a[i], a[i + 1], a2[i + 1], a2[i]], F.N); poly(back, [b[i], b[i + 1], b2[i + 1], b2[i]], [-F.N[0], -F.N[1], 0])
    }
    poly(roof, [a[0], b[0], b2[0], a2[0]], [-F.t[0], -F.t[1], 0]); poly(roof, [a[2], b[2], b2[2], a2[2]], [F.t[0], F.t[1], 0])
    // gable walls and flanks above z0
    const zz = (s: number) => zs(s) - T
    for (const [part, d, k] of [[tymp, 0, 1], [back, -D, -1]] as [Part, number, number][]) flat(part, F, [[0, k > 0 ? 20.45 : z0], [L, k > 0 ? 20.45 : z0], [L, zz(L)], [L / 2, zz(L / 2)], [0, zz(0)]], d, k)
    for (const [s, k] of [[0, -1], [L, 1]]) poly(sideP, [F.P(s, z0, 0), F.P(s, z0, -D), F.P(s, zz(s), -D), F.P(s, zz(s), 0)], [F.t[0] * k, F.t[1] * k, 0])
    // cornice across the front and back along both eaves
    const w = (s: number, d: number): XY => { const p = F.P(s, 0, d); return [p[0], p[1]] }, path = [w(0, -D), w(0, 0), w(L, 0), w(L, -D)]
    band(stone, path, 20.15, 20.48, cd, 0, 'ftuc')
    if (detail) {
      band(stone, path, 19.72, 19.85, 0.14, 0, 'ftuc')
      edges(path).forEach((G: Face) => { const n = Math.round(G.L / 0.95); for (let i = 0; i <= n; i++) { const s = 0.15 + ((G.L - 0.3) * i) / n; fbox(trim, G, s - 0.13, s + 0.13, 19.85, 20.15, 0, cd - 0.12, 'kt') } })
      // brackets climbing under the raking cornice
      const n = Math.round(hw / 0.85)
      for (const k of [-1, 1]) {
        for (let i = 1; i < n; i++) { const s = L / 2 + k * (i / n) * (hw - 0.9), z = zz(s); poly4(F, s - 0.13, s + 0.13, z - 0.32, z, 0, 0.7, -k * sl) }
        bar(stone, F, [L / 2 + k * (hw - 1.5), zz(L / 2 + hw - 1.5) - 0.42], [L / 2, zz(L / 2) - 0.42], 0.14, 0, 0.12)
      }
    }
  }
  /** A bracket whose top follows a slope. */
  function poly4(F: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, sl: number) {
    const m = (s0 + s1) / 2, z = (s: number, q: number) => q + (s - m) * sl
    poly(trim, [F.P(s0, z(s0, z0), d1), F.P(s1, z(s1, z0), d1), F.P(s1, z(s1, z1), d1), F.P(s0, z(s0, z1), d1)], F.N)
    poly(trim, [F.P(s0, z(s0, z0), d0), F.P(s1, z(s1, z0), d0), F.P(s1, z(s1, z0), d1), F.P(s0, z(s0, z0), d1)], [0, 0, -1])
    for (const [s, k] of [[s0, -1], [s1, 1]]) poly(trim, [F.P(s, z(s, z0), d0), F.P(s, z(s, z0), d1), F.P(s, z(s, z1), d1), F.P(s, z(s, z1), d0)], [F.t[0] * k, F.t[1] * k, 0])
  }

  // --- the front pavilion ---
  {
    const F = face([-7.45, GY], [7.45, GY]), c = F.L / 2, sill = 2.45
    const arches = [-4.6, 0, 4.6].map((k: number): Open => ({ s: c + k, w: 2.6, h0: sill, h1: 7.95, head: 'round', hs: 6.65, fr: 0, dep: 0.95 }))
    if (detail) wall(stone, F, rect(0, F.L, 0, S2), arches)
    else wall(stone, F, rect(0, F.L, 0, S2), arches.map((o: Open): Open => ({ ...o, glass: 'none' })))
    for (const o of arches) {
      const G = shift(F, -0.95)
      if (!detail) flat(win, F, K.shape(o), -0.95)
      else {
        // glazing bars and door leaves
        for (const k of [-0.42, 0.42]) fbox(roof, G, o.s + k * 1.3 - 0.05, o.s + k * 1.3 + 0.05, sill, 7.55, 0, 0.1, 'ktb')
        fbox(roof, G, o.s - 1.3, o.s + 1.3, 4.85, 4.97, 0, 0.12, 'klr'); fbox(roof, G, o.s - 1.3, o.s + 1.3, 6.6, 6.7, 0, 0.09, 'klr')
        surround(trim, F, { ...o, h0: 6.65 }, 0.36, 0.1)
        for (const k of [-1, 1]) fbox(stone, F, o.s + k * 1.52 - 0.24, o.s + k * 1.52 + 0.24, 6.4, 6.65, 0, 0.22) // imposts
        // the mask on the keystone
        plate(stone, F, [[o.s - 0.2, 7.78], [o.s + 0.2, 7.78], [o.s + 0.3, 8.42], [o.s - 0.3, 8.42]], 0, 0.3)
        const M = shift(F, 0.3); knob(M, o.s, 8.12, 0.27, 0.16, 7); fbox(stone, M, o.s - 0.045, o.s + 0.045, 8.02, 8.18, 0.1, 0.25); for (const k of [-1, 1]) { knob(M, o.s + k * 0.24, 8.32, 0.12, 0.12, 5); fbox(stone, M, o.s + k * 0.1 - 0.06, o.s + k * 0.1 + 0.06, 8.2, 8.25, 0.1, 0.19) }
      }
    }
    for (const k of [-6.88, -2.3, 2.3, 6.88]) {
      const w = Math.abs(k) > 5 ? 1.08 : 0.96, s = c + k
      if (!detail) { fbox(stone, F, s - w / 2, s + w / 2, 0, 8.5, 0, 0.16, 'kb'); continue }
      fbox(stone, F, s - w / 2 - 0.06, s + w / 2 + 0.06, 0, sill + 0.15, 0, 0.26, 'kb')
      for (let i = 0; i < 7; i++) fbox(stone, F, s - w / 2, s + w / 2, 2.62 + i * 0.82, 2.62 + i * 0.82 + 0.74, 0, 0.16)
      fbox(stone, F, s - w / 2 - 0.08, s + w / 2 + 0.08, 8.36, 8.56, 0, 0.26)
    }
    if (detail) for (const k of [-1.52, 1.52]) { const p = F.P(c + k, 0, 0.42); lathe(stone, p[0], p[1], [[0.34, 0], [0.34, 2.95], [0.27, 3.05], [0.22, 3.2], [0.19, 6.1], [0.27, 6.25], [0.3, 6.4]], 8); fbox(stone, F, c + k - 0.36, c + k + 0.36, 6.4, 6.65, 0.2, 0.8, 'k') }
    const path: XY[] = [[-7.45, FY], [-7.45, GY], [7.45, GY], [7.45, FY]]
    band(stone, path, S2 - 0.33, S2 + 0.05, 0.42); if (detail) band(stone, path, 8.62, 8.8, 0.24)
    for (const G of [face([-7.45, FY], [-7.45, GY]), face([7.45, GY], [7.45, FY])]) flat(stone, G, rect(0, G.L, 0, S2), 0)
    if (detail) letters(shift(F, 0), c, 9.25)
    // upper storeys: stone, single windows, a giant order
    const xs = [-4.6, 0, 4.6], W = 2.4, hs = xs.flatMap((x: number) => [rect(c + x - W / 2, c + x + W / 2, 10.3, 13.55), rect(c + x - W / 2, c + x + W / 2, 15.0, 17.85)])
    if (detail) { for (const t of triangulate(rect(0, F.L, S2, 20.45), hs)) poly(stone, t.map(([s, h]: XY) => F.P(s, h)), F.N) } else flat(stone, F, rect(0, F.L, S2, 20.45), 0)
    for (const x of xs) {
      const s = c + x, w = x ? 1.6 : 1.8
      if (detail) {
        for (const [z0, z1, h0, h1] of [[10.3, 13.55, 10.45, 13.25], [15.0, 17.85, 15.15, 17.5]]) { group(F, s, W, z0, z1, [{ h0, h1, n: 1 }], (W - w) / 2, stone); for (const k of [-1, 1]) fbox(stone, F, s + k * (w / 2 + 0.2) - 0.13, s + k * (w / 2 + 0.2) + 0.13, h0, h1, 0, 0.12, 'ktb') }
        fbox(stone, F, s - 1.42, s + 1.42, 13.95, 14.15, 0, 0.36); fbox(stone, F, s - 1.2, s + 1.2, 13.55, 13.95, 0, 0.16, 'kt')
        relief(F, s, 2.0, 14.25, 14.95, 1)
        if (x) { pediment(F, s, 2.35, 18.0, 0.85, 's') } else {
          fbox(stone, F, s - 1.75, s + 1.75, 18.0, 18.2, 0, 0.3)
          // the arms of Bremen between two lions
          const G2 = F; plate(trim, G2, [[s - 0.32, 18.35], [s, 18.2], [s + 0.32, 18.35], [s + 0.34, 18.95], [s - 0.34, 18.95]], 0, 0.22); fbox(trim, G2, s - 0.26, s + 0.26, 18.95, 19.2, 0, 0.26)
          for (const k of [-1, 1]) { plate(trim, G2, [[s + k * 0.4, 18.22], [s + k * 1.0, 18.22], [s + k * 0.95, 18.6], [s + k * 0.62, 18.95], [s + k * 0.4, 18.9]], 0, 0.15); knob(shift(F, 0.12), s + k * 0.6, 18.95, 0.17, 0.14, 6, trim) }
        }
      } else { for (const [h0, h1] of [[10.45, 13.25], [15.15, 17.5]]) flat(win, F, rect(s - w / 2, s + w / 2, h0, h1), 0.06); fbox(stone, F, s - 1.42, s + 1.42, 13.95, 14.2, 0, 0.36); fbox(stone, F, s - 1.42, s + 1.42, 18.0, 18.35, 0, 0.3) }
    }
    for (const k of [-6.7, -2.55, 2.55, 6.7]) {
      const s = c + k, sq = Math.abs(k) > 5
      fbox(stone, F, s - 0.62, s + 0.62, S2 + 0.05, 11.75, 0, 0.72, 'k'); if (detail) fbox(stone, F, s - 0.7, s + 0.7, 11.75, 11.92, 0, 0.8)
      const z = detail ? 11.92 : 11.75
      if (sq) { fbox(stone, F, s - 0.44, s + 0.44, z, 19.0, 0, 0.4, 'kt') } else { const p = F.P(s, 0, 0.36); lathe(stone, p[0], p[1], detail ? [[0.52, z], [0.52, 12.08], [0.43, 12.2], [0.42, 14.5], [0.36, 18.9], [0.42, 19.0]] : [[0.43, z], [0.37, 19.0]], detail ? 10 : 6, { top: false }) }
      fbox(trim, F, s - 0.52, s + 0.52, 19.0, 19.32, 0, 0.84)
      if (detail) for (const u of [-1, 1]) for (const d of [0.84]) knob(shift(F, d), s + u * 0.46, 19.08, 0.19, 0.07, 7)
    }
    fbox(stone, F, 0, F.L, 19.32, 19.72, 0, 0.72, 'k')
    gable(F, FY - GY + 15.1, DECK - 0.4, 20.95, 23.9, 0.85, stone, stone, white)
    // sides of the block below the deck, in front of the wing's wall
    for (const G of [face([-7.45, FY], [-7.45, GY]), face([7.45, GY], [7.45, FY])]) flat(stone, G, rect(0, G.L, S2, DECK - 0.4), 0)

    // the open steps and the two sphinxes
    const ST = 1.0, n = 8, rise = (sill - ST + 0.12) / n, tr = 0.34, y0 = GY - 0.8
    const N = detail ? n : 5, rr = (rise * n) / N, tt = (tr * n) / N
    for (let i = 0; i < N; i++) { const z = ST - 0.12 + rr * (i + 1), y = y0 - tt * (N - i - 1); poly(stone, [[-6.1, y - tt * 0, z], [6.1, y, z], [6.1, i === N - 1 ? GY : y + tt, z], [-6.1, i === N - 1 ? GY : y + tt, z]], [0, 0, 1]); poly(stone, [[-6.1, y, i ? z - rr : 0], [6.1, y, i ? z - rr : 0], [6.1, y, z], [-6.1, y, z]], [0, -1, 0]) }
    for (const k of [-1, 1]) {
      const x = 6.85 * k, y1 = GY - 0.26, yF = GY - 3.9
      box(stone, x - 0.76, x + 0.76, yF, y1, 0, 2.35, 'b'); if (detail) box(stone, x - 0.84, x + 0.84, yF - 0.08, y1, 2.35, 2.52, '')
      const z = detail ? 2.52 : 2.35
      sphinx(x, yF + 0.25, z)
    }
  }
  /** A reclining sphinx looking away from the house. */
  function sphinx(x: number, y: number, z: number) {
    const b = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => box(trim, x + x0, x + x1, y + y0, y + y1, z + z0, z + z1, 'b')
    if (!detail) { b(-0.42, 0.42, 0.5, 3.0, 0, 0.75); b(-0.32, 0.32, 0.45, 1.05, 0.75, 1.65); return }
    limb(trim, [x, y + 0.9, z + 0.46], [x, y + 2.7, z + 0.42], 0.44, 0.5, 8)
    for (const k of [-1, 1]) { limb(trim, [x + k * 0.27, y - 0.05, z + 0.12], [x + k * 0.27, y + 0.95, z + 0.2], 0.12, 0.17, 6); limb(trim, [x + k * 0.36, y + 1.95, z + 0.16], [x + k * 0.38, y + 2.8, z + 0.36], 0.15, 0.36, 6); limb(trim, [x + k * 0.17, y + 0.52, z + 0.86], [x + k * 0.17, y + 0.36, z + 0.84], 0.17, 0.06, 6) }
    lathe(trim, x, y + 0.82, [[0.4, z + 0.1], [0.44, z + 0.8], [0.3, z + 1.08], [0.15, z + 1.16], [0.15, z + 1.25], [0.25, z + 1.38], [0.26, z + 1.62], [0.15, z + 1.8]], 8)
    plate(trim, face([x - 0.5, y + 0.72], [x + 0.5, y + 0.72]), [[0.12, z + 1.02], [0.26, z + 1.02], [0.3, z + 1.78], [0.7, z + 1.78], [0.74, z + 1.02], [0.88, z + 1.02], [0.8, z + 1.7], [0.62, z + 1.92], [0.38, z + 1.92], [0.2, z + 1.7]], -0.3, 0, true) // the headcloth
    fbox(trim, face([x - 0.5, y + 0.56], [x + 0.5, y + 0.56]), 0.46, 0.54, z + 1.42, z + 1.56, -0.05, 0.08)
  }
  /** The inscription, thin strokes in the frieze over the entrance. */
  function letters(F: Face, c: number, z: number) {
    const G: Record<string, number[][]> = { U: [[0, 1, 0, 0.15], [0, 0.15, 0.2, 0], [0.2, 0, 0.45, 0], [0.6, 1, 0.6, 0]], B: [[0, 0, 0, 1], [0, 1, 0.5, 0.8], [0.5, 0.8, 0, 0.55], [0, 0.55, 0.6, 0.3], [0.6, 0.3, 0, 0]], E: [[0.6, 1, 0.1, 0.8], [0.1, 0.8, 0.1, 0.2], [0.1, 0.2, 0.6, 0], [0.1, 0.5, 0.5, 0.5]], R: [[0, 0, 0, 1], [0, 1, 0.55, 0.78], [0.55, 0.78, 0, 0.5], [0.2, 0.5, 0.6, 0]], S: [[0.55, 0.9, 0.1, 0.9], [0.1, 0.9, 0.1, 0.6], [0.1, 0.6, 0.55, 0.4], [0.55, 0.4, 0.5, 0.08], [0.5, 0.08, 0, 0.08]], M: [[0, 0, 0, 0.8], [0, 0.8, 0.4, 0.9], [0.4, 0.9, 0.4, 0], [0.4, 0.9, 0.8, 0.8], [0.8, 0.8, 0.8, 0]], '-': [[0, 0.5, 0.4, 0.5]] }
    const t = 'UBERSEE-MUSEUM', w = 0.45, tot = 6.0
    ;[...t].forEach((ch: string, i: number) => { const s0 = c - tot / 2 + (tot * i) / 13.4; for (const [a, b, d, e] of G[ch]) bar(roof, F, [s0 + a * w * 0.8, z + b * 0.36], [s0 + d * w * 0.8, z + e * 0.36], 0.035, 0, 0.045, true) })
    for (const k of [0.06, 0.24]) flat(roof, F, rect(c - tot / 2 + k, c - tot / 2 + k + 0.05, z + 0.42, z + 0.47), 0.045)
  }

  // --- the two side pavilions ---
  for (const M of [1, -1]) {
    const y = M > 0 ? [PY0, PY1] : [PY1, PY0], F = face([M * PX, y[0]], [M * PX, y[1]]), L = F.L, cs = [3.65, L / 2, L - 3.65], tram = M < 0, D = PX - 8.6
    gable(F, D, DECK - 0.4, 20.75, 23.75, OV, tram ? stone : brick, stone, white, CD)
    const r0 = face(tram ? [-21, PY1] : [21, PY0], tram ? [-PX, PY1] : [PX, PY0]), r1 = face(tram ? [-PX, PY0] : [PX, PY1], tram ? [-21, PY0] : [21, PY1])
    if (tram) {
      // an open arcade over the pavement: three arches and one at each end
      const ar = cs.map((s: number): Open => ({ s, w: 3.1, h0: 0, h1: 4.55, head: 'round', hs: 3.0, fr: 0, glass: 'none' }))
      const T = 0.85, zc = 4.9, holeWall = (G: Face, os: Open[], d: number, side: number, top: number) => {
        // open to the ground, so the arches cut the wall's lower edge
        const ring: XY[] = [[0, 0]]; for (const o of os) { const q = K.shape(o); ring.push(q[0], ...q.slice(2).reverse(), q[1]) }
        ring.push([G.L, 0], [G.L, top], [0, top]); const cl = ring.filter((p: XY, i: number) => { const n = ring[(i + 1) % ring.length]; return Math.hypot(p[0] - n[0], p[1] - n[1]) > 1e-6 })
        for (const t of triangulate(cl)) poly(stone, t.map(([s, h]: XY) => G.P(s, h, d)), [G.N[0] * side, G.N[1] * side, 0])
      }
      const intr = (G: Face, o: Open, t: number) => { const q = K.shape(o), v = [q[1], ...q.slice(2), q[0]]; for (let i = 0; i < v.length - 1; i++) { const [a, b] = [v[i], v[i + 1]]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6) continue; poly(trim, [G.P(a[0], a[1], -t), G.P(b[0], b[1], -t), G.P(b[0], b[1], 0), G.P(a[0], a[1], 0)], [-G.t[0] * (b[1] - a[1]), -G.t[1] * (b[1] - a[1]), b[0] - a[0]]) } }
      holeWall(F, ar, 0, 1, S1); for (const o of ar) intr(F, o, T)
      const inF = face([-PX + T, PY1 - T], [-PX + T, PY0 + T]); holeWall(inF, ar.map((o: Open): Open => ({ ...o, s: o.s - T })), 0, -1, zc)
      for (const G of [r0, r1]) {
        const far = G === r0, o: Open = { s: far ? 1.95 : G.L - 1.95, w: 3, h0: 0, h1: 4.55, head: 'round', hs: 3.05, fr: 0, glass: 'none' }
        holeWall(G, [o], 0, 1, S1); intr(G, o, T)
        const I = far ? face([-21, PY1 - T], [-PX + T, PY1 - T]) : face([-PX + T, PY0 + T], [-21, PY0 + T]); holeWall(I, [{ ...o, s: far ? o.s : o.s - T }], 0, -1, zc)
      }
      const back = face([-21, PY1], [-21, PY0]); wall(trim, back, rect(0, back.L, 0, zc), [{ s: L / 2, w: 1.8, h0: 1.2, h1: 3.6, fr: detail ? 0.2 : 0, dep: 0.3, glass: 'door', plain: true }])
      poly(trim, [[-PX + T, PY0 + T, zc], [-21, PY0 + T, zc], [-21, PY1 - T, zc], [-PX + T, PY1 - T, zc]], [0, 0, -1])
      stoneRows(F, 0, L, cs, 3.3, S1, 2)
      band(trim, [[-21, PY1], [-PX, PY1], [-PX, PY0], [-21, PY0]], S1 - 0.32, S1, 0.2)
      if (detail) { // the plinth mould breaks at the arches
        const xs = [0, ...ar.flatMap((o: Open) => [o.s - 1.55, o.s + 1.55]), L]; for (let i = 0; i < xs.length; i += 2) fbox(stone, F, xs[i], xs[i + 1], PLINTH - 0.22, PLINTH, 0, 0.13)
        for (const G of [r0, r1]) { const a = G === r0 ? 3.45 : 0.15; fbox(stone, G, a, a + 0.8, PLINTH - 0.22, PLINTH, 0, 0.13) }
      }
    } else {
      ground(F, 0, L, brick, cs); for (const G of [r0, r1]) flat(brick, G, rect(0, G.L, 0, S1), 0)
      upper(F, 0, L, cs.map((c: number): Bay => ({ c, ped: 't' }))); quoin(F, 0, 1.15); quoin(F, L - 1.15, L)
      band(trim, [[21, PY0], [PX, PY0], [PX, PY1], [21, PY1]], S1 - 0.32, S1, 0.2)
    }
    flat(tram ? stone : brick, F, rect(0, L, 17.7, 20.45), 0)
    // the returns: brick fields in stone
    for (const G of [r0, r1]) {
      flat(stone, G, rect(0, G.L, S1, DECK - 0.4), 0)
      const inner = G === r0 ? [0, G.L - 1.3] : [1.3, G.L]
      for (const [a, b] of [[6.3, 9.1], [10.5, 15.1], [15.5, 17.9]]) flat(brick, G, rect(inner[0], inner[1], a, b), 0.06)
      if (!tram && detail) for (const z of [6.9, 16.3]) flat(win, G, rect((inner[0] + inner[1]) / 2 - 0.7, (inner[0] + inner[1]) / 2 + 0.7, z, z + 0.6), 0.12)
    }
    if (detail) band(stone, [[M * 21, y[0]], [M * PX, y[0]], [M * PX, y[1]], [M * 21, y[1]]], 18.6, 18.78, 0.1)
    // windows of the gable towards the roof terrace
    const B = face([M * 8.6, y[1]], [M * 8.6, y[0]]); for (const s of [4.4, 8.6, 12.8]) flat(win, B, rect(s - 1.3, s + 1.3, TERR + 0.25, TERR + 2.2), 0.06)
    flat(white, B, rect(Math.abs(B.a[1] - (M > 0 ? 19.5 : 5.7)), Math.abs(B.a[1] - (M > 0 ? 5.7 : 19.5)), TERR, DECK - 0.4), 0)
  }

  // ===== Roofs ==============================================================
  {
    const out: XY[] = orient([...R1, [21, PY1], ...R2, [-21, PY1], [-21, PY0], ...mir(R1).slice(1)], true).filter((p: XY, i: number, r: XY[]) => { const n = r[(i + 1) % r.length]; return Math.hypot(p[0] - n[0], p[1] - n[1]) > 1e-6 })
    for (const t of triangulate(out, [[[-8.6, 5.7], [8.6, 5.7], [8.6, 19.5], [-8.6, 19.5]]])) poly(white, t.map(([x, y]: XY): V3 => [x, y, DECK]), [0, 0, 1])
    poly(roof, [[-8.6, 5.7, TERR], [8.6, 5.7, TERR], [8.6, 19.5, TERR], [-8.6, 19.5, TERR]], [0, 0, 1])
    for (const F of [face([8.6, 5.7], [-8.6, 5.7]), face([-8.6, 19.5], [8.6, 19.5])]) flat(white, F, rect(0, F.L, TERR, DECK), 0)
  }
  /** A glazed court roof: a low vault along the building on a glazed band. */
  function court(y0: number, y1: number, nx: number, ny: number) {
    const X = 8.45, n = detail ? 10 : 5, k0 = DECK + 0.4, z = (t: number) => 20.25 + 1.65 * (1 - (2 * t - 1) ** 2), yy = (t: number) => y0 + (y1 - y0) * t, ov = 0.35
    const zE = z(0) - ((z(1 / n) - z(0)) * ov * n) / (y1 - y0) // the vault runs on over the end walls
    const r: XY[] = [[-X, y0], [X, y0], [X, y1], [-X, y1]]
    for (let i = 0; i < 4; i++) flat(white, face(r[i], r[(i + 1) % 4]), rect(0, i % 2 ? y1 - y0 : 2 * X, DECK, k0), 0.05)
    band(white, r, k0 - 0.1, k0, 0.12, 0, 'ftu', true)
    for (let i = 0; i < n; i++) {
      const [a, b] = [i / n, (i + 1) / n], e = (t: number) => (t === 0 ? -ov : t === 1 ? ov : 0), q = (x: number, t: number, d: number): V3 => [x, yy(t) + e(t), (e(t) ? zE : z(t)) - d]
      poly(glass, [q(-X - ov, a, 0), q(X + ov, a, 0), q(X + ov, b, 0), q(-X - ov, b, 0)], [0, 0, 1])
      // underneath only the overhang shows
      for (const s of [-1, 1]) poly(white, [q(s * X, a, 0.18), q(s * (X + ov), a, 0.18), q(s * (X + ov), b, 0.18), q(s * X, b, 0.18)], [0, 0, -1])
      for (const s of [-1, 1]) { poly(white, [q(s * (X + ov), a, 0), q(s * (X + ov), b, 0), q(s * (X + ov), b, 0.18), q(s * (X + ov), a, 0.18)], [s, 0, 0]); poly(glass, [[s * X, yy(a), k0], [s * X, yy(b), k0], [s * X, yy(b), z(b) - 0.18], [s * X, yy(a), z(a) - 0.18]], [s, 0, 0]) }
    }
    for (const [t, s] of [[0, -1], [1, 1]]) { poly(white, [[-X, yy(t), z(t) - 0.18], [X, yy(t), z(t) - 0.18], [X, yy(t) + s * ov, zE - 0.18], [-X, yy(t) + s * ov, zE - 0.18]], [0, 0, -1]); poly(white, [[-X - ov, yy(t) + s * ov, zE], [X + ov, yy(t) + s * ov, zE], [X + ov, yy(t) + s * ov, zE - 0.18], [-X - ov, yy(t) + s * ov, zE - 0.18]], [0, s, 0]); poly(glass, [[-X, yy(t), k0], [X, yy(t), k0], [X, yy(t), z(t) - 0.18], [-X, yy(t), z(t) - 0.18]], [0, s, 0]) }
    // bars on the glass: raised strips that follow the vault
    const bw = detail ? 0.05 : 0.09, strip = (x0: number, x1: number, a: number, b: number) => poly(white, [[x0, yy(a), z(a) + 0.07], [x1, yy(a), z(a) + 0.07], [x1, yy(b), z(b) + 0.07], [x0, yy(b), z(b) + 0.07]], [0, 0, 1])
    for (let i = 1; i < (detail ? nx : 4); i++) { const x = -X + (2 * X * i) / (detail ? nx : 4); for (let k = 0; k < n; k++) strip(x - bw, x + bw, k / n, (k + 1) / n) }
    const m = detail ? ny : n
    for (let i = 1; i < m; i++) { const t = i / m, h = bw / (y1 - y0), lin = (u: number) => { const k = Math.min(n - 1, Math.floor(u * n)), f = u * n - k; return z(k / n) * (1 - f) + z((k + 1) / n) * f }; poly(white, [[-X, yy(t - h), lin(t - h) + 0.11], [X, yy(t - h), lin(t - h) + 0.11], [X, yy(t + h), lin(t + h) + 0.11], [-X, yy(t + h), lin(t + h) + 0.11]], [0, 0, 1]) }
    if (detail) for (const s of [-1, 1]) { const F = s > 0 ? face([X, y0], [X, y1]) : face([-X, y1], [-X, y0]), c = 17; for (let i = 1; i < c; i++) { const t = i / c, zt = Math.min(z(Math.max(0, t - 0.03)), z(Math.min(1, t + 0.03))) - 0.22; flat(white, F, rect(F.L * t - 0.05, F.L * t + 0.05, k0, zt), 0.06) } }
  }
  court(-22.7, 5.7, 6, 12); court(19.5, 47.9, 8, 22)
  // plant on the rear roof, skylights, the flue on the track side
  box(white, -4.9, 4.8, 52.6, 58.6, DECK, 21.0, 'bt'); box(roof, -5.0, 4.9, 52.5, 58.7, 21.0, 21.2, '')
  box(white, 2.4, 5.4, 59.6, 61.8, DECK, 20.4, 'b')
  if (detail) {
    flat(win, face([2.4, 59.6], [5.4, 59.6]), rect(0.4, 2.6, DECK + 0.4, DECK + 1.5), 0.06); flat(win, face([5.4, 61.8], [2.4, 61.8]), rect(0.4, 2.6, DECK + 0.4, DECK + 1.5), 0.06)
    for (const [x, y] of [[17.4, 58.8], [17.4, 55.7], [13.3, 55.6], [10.3, 53.8], [17.4, 48.9], [17.3, 45.5], [13, 40.4], [17.3, 40.4], [17.3, 33.2], [17.3, 27.5], [13, 24.4], [17.3, 24.4], [-13.3, 55.8], [-13.3, 40.6], [-13.4, 24.5], [17, -30.8], [-13.4, -39.2], [-12.4, -41.8], [-12.4, -44.6]]) { const h = 0.62; box(white, x - h, x + h, y - h, y + h, DECK, DECK + 0.3, 'bt'); lathe(glass, x, y, [[h * 1.36, DECK + 0.3], [h * 0.95, DECK + 0.5]], 4, { flat: true, ph: Math.PI / 4 }) }
    for (const [x, y] of [[-4.6, -37.0], [11.5, -36.6]]) box(white, x - 0.8, x + 0.8, y - 0.6, y + 0.6, DECK, DECK + 1.4, 'b')
    for (const M of [1, -1]) { const u = M * 14.5; box(white, u - 0.6, u + 0.6, 15.2, 16.4, 22.2, 22.75, 'b'); poly(glass, [[u - 0.5, 15.3, 22.79], [u + 0.5, 15.3, 22.79], [u + 0.5, 16.3, 22.79], [u - 0.5, 16.3, 22.79]], [0, 0, 1]) }
  }
  lathe(brick, 22.4, 25.6, !detail ? [[0.6, 0], [0.52, 26.2]] : [[0.6, 0], [0.6, 15.5], [0.68, 15.5], [0.68, 15.8], [0.56, 15.8], [0.52, 26.2]], detail ? 12 : 6)

  // The storeys above were read from the photos over an assumed pavement; set
  // against the map terrain, the lower ones sit a third of a metre lower.
  const KZ: XY[] = [[0, 0], [2.3, 1.95], [10.1, 9.8], [DECK, DECK]]
  const settle = (z: number) => { for (let i = 1; i < 4; i++) if (z < KZ[i][0]) return KZ[i - 1][1] + ((z - KZ[i - 1][0]) * (KZ[i][1] - KZ[i - 1][1])) / (KZ[i][0] - KZ[i - 1][0]); return z }
  for (const p of [stone, brick, win, roof, white, trim]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = settle(p.pos[i])
  // The front is floodlit from its string course and from the square (photos of January 2026).
  const lit = (p: V3, n: V3) => (p[1] < FY + 0.4 && n[1] < -0.3 ? (p[2] < 9.9 ? 0.1 + 0.5 * (p[2] / 9.9) ** 2 : Math.max(0.1, 0.85 - 0.1 * (p[2] - 9.9))) : 0)
  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [S(stone, { ...finish('sandstone', 0xcdc2b0), floodlight: lit }), S(brick, { ...finish('brick', 0xbf8767), floodlight: lit }), S(win, PALETTE.window), S(roof, finish('roof-tile', 0x716b69)), S(white, finish('roof-white', 0xd3d3cf)), S(trim, { ...finish('sandstone-weathered', 0xa39b8d), floodlight: lit })]
}
if (import.meta.main) await save('bremen-uebersee-museum', build)
