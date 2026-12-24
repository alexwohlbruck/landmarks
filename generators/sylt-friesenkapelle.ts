/**
 * Friesenkapelle, Wenningstedt, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-friesenkapelle.ts
 *
 * Village chapel by the pond, foundation stone December 1914, dedicated
 * 20 June 1915: a red-brick hall on a field-stone foot under a tall hipped
 * pantile roof (dark brown, never thatch), a broad tower across its south
 * end with a saddle roof, twin-arched louvred bell openings, the year 1914 in
 * iron, a gilt ball and a cross; a lower hipped vestry behind and a flat-roofed
 * boiler room on the west side.
 *
 * Frame: bearing 17.9 (the long walls), x = 0 at the OSM outline's centroid.
 * y = 0 is 16.98 m NHN; the paving lies at 0.35 (south) to 0.65 (north).
 *
 * Sources
 * - Surface model bDOM20 (2024), terrain DGM1, LoD2 building model, aerial:
 *   (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - OSM way/201413442 (ODbL), outline and identity; Wikidata Q54901539;
 *   https://de.wikipedia.org/wiki/Friesenkapelle_(Wenningstedt) for the dates.
 * - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *   20231019_xl_1439-Friesenkapelle_Wenningstedt.jpg and ..._2.jpg, Molgreen, CC BY-SA 4.0 (south-east; east)
 *   Friesenkapelle_Wennigstedt_Sylt@20180914_(1).JPG, Hajotthu, CC BY-SA 3.0 (north-east)
 *   Friesenkapelle_Wenningstedt_2026.jpg, Unukorno, CC BY 4.0 (west)
 *   Friesenkapelle_Wenningstedt.jpg, Helmlechner, CC0 (south-east)
 *   Friesenkapelle-Wenningstedt-Sylt.jpg, Berlin1011, CC BY-SA 4.0 (south, dusk)
 *   Friesenkapelle.jpg, Dr. Hans-Günther Bernstein, CC BY-SA 4.0 (south-west)
 *   Friesenkappelle_Wenningstedt.jpg, Orca FR, CC BY-SA 4.0 (south-west)
 *   Kirche_Weningstedt_1.jpg, John N., CC BY-SA 3.0 (south)
 *   Wenningstedt_church.jpg, Magnus Manske, CC BY-SA 3.0 (south-west)
 *   Wenningstedt-Braderup-Friesenkapelle-1953-08-29.jpg, Willi Kampf / SteveK, CC BY-SA 4.0 (1953, west)
 *
 * Measured (surface model): plan, hall ridge 10.55 and eaves 4.35, hips, tower
 *   plan and eaves, boiler room. Measured from photos by camera fit (about
 *   0.2 m): tower ridge 14.4, ball, cross, every opening, stone foot, strings,
 *   the vestry's ridge 8.8 and eaves (the surface model is poor in its shade).
 * Estimated: door sills and step heights, depths of reveals and niches.
 * Doubts: the north-west corner and the vestry's west wall are in no photo and
 *   stay plain; the boiler room's door is half hidden by a hedge; the hall's
 *   lower door leaves are hidden by roses. Left out: the three mosaic panels beside
 *   the east window (they would need two more colours), notice case, benches.
 */
import { cross, sub, Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { WHITE, GRANITE, archBand, box, flat, outline, poly, rect, relief, span, stroke, wall, write, type Face, type Layer, type Opening } from './sylt-st-severin'
import { ball, inset, plate, shell, turned } from './sylt-st-niels'

const CX = 0.55 // the long axis (ridge)
const HALL = { h: 5.95, y0: -8.9, y1: 6.6, ridge: 10.55, e: 6.6, ez: 4.35, s: -9.15, hip: 2.6, n: 6.95, t: 0.22 }
const TOWER = { x: 0.6, y: -7.6, hx: 3.6, hy: 1.95, step: 8.75, apex: 14.4 }
const REAR = { x0: -4.6, x1: 5.8, y1: 9.4, at: 0.6, e: 5.6, ez: 3.05, ridge: 8.8, hip: 5.55, n: 9.85, t: 0.2 }
const SILL = 0.76

function build(detail: boolean): Layer[] {
  const brick = new Part(), white = new Part(), tile = new Part(), granite = new Part(), glass = new Part(), gilt = new Part()
  const N = detail ? 10 : 6
  const all = [{ part: brick, to: () => 1e6 }]
  const stone = (z: number) => [{ part: granite, to: () => z }, { part: brick, to: () => 1e6 }]

  /** A roll of tiles along a roof edge from a to b. */
  const roll = (a: V3, b: V3, w: number, high: number, drop = 0.1) => {
    const d = sub(b, a), s = cross(d, [0, 0, 1]), l = Math.hypot(...s), o: V3 = [(s[0] / l) * w, (s[1] / l) * w, 0]
    const p = (q: V3, k: number, z: number): V3 => [q[0] + o[0] * k, q[1] + o[1] * k, q[2] + z]
    for (const k of [-1, 1]) poly(tile, [p(a, 0, high), p(b, 0, high), p(b, k, -drop), p(a, k, -drop)], [o[0] * k, o[1] * k, w])
    poly(tile, [p(a, 0, high), p(a, 1, -drop), p(a, -1, -drop)], [-d[0], -d[1], -d[2]]); poly(tile, [p(b, 0, high), p(b, 1, -drop), p(b, -1, -drop)], d)
  }
  /** A white casement: frame, panes set back in it and glazing bars. */
  const casement = (P: Face, u0: number, u1: number, z0: number, z1: number, cols: number, rows: number, f = 0.09) => {
    relief(glass, P, rect(u0 + f - 0.01, u1 - f + 0.01, z0 + f - 0.01, z1 - f + 0.01), 0.07)
    for (const [a, b, c, d] of [[u0, u1, z0, z0 + f], [u0, u1, z1 - f, z1], [u0, u0 + f, z0 + f, z1 - f], [u1 - f, u1, z0 + f, z1 - f]]) relief(white, P, rect(a, b, c, d), 0.15)
    if (!detail) return
    for (let i = 1; i < cols; i++) { const u = u0 + f + ((u1 - u0 - 2 * f) * i) / cols; relief(white, P, rect(u - 0.02, u + 0.02, z0 + f, z1 - f), 0.13) }
    for (let i = 1; i < rows; i++) { const z = z0 + f + ((z1 - z0 - 2 * f) * i) / rows; relief(white, P, rect(u0 + f, u1 - f, z - 0.02, z + 0.02), 0.135) }
  }
  /** Iron strap hinges: a bar with a curl at its end, `s` the side they run to. */
  const hinge = (P: Face, u: number, l: number, z: number, s: number) => {
    relief(tile, P, rect(Math.min(u, u + s * l), Math.max(u, u + s * l), z - 0.025, z + 0.025), 0.07)
    if (detail) for (const k of [-1, 1]) archBand(tile, P, u + s * l, z + k * 0.09, 0.045, 0.09, 0.07, 6, s > 0 ? -90 : 90, s > 0 ? 90 : 270)
  }

  /** A door's stone sill, from the door leaf out past the wall. */
  const sill = (P: Face, u: number, w: number, top: number, depth: number, out: number, wide = 0.12) => {
    relief(granite, P, rect(u - w / 2 - wide, u + w / 2 + wide, 0, top), out)
    relief(granite, inset(P, depth), rect(u - w / 2 + 0.005, u + w / 2 - 0.005, top - 0.1, top), depth + out / 2)
  }

  // ---- Hall: brick over a field-stone foot; the ends of the long walls stand 8 cm forward as piers
  const H = HALL, k = (H.ridge - H.ez) / H.e, hz = (x: number) => H.ridge - k * Math.abs(x - CX)
  const south = -6.1, north = 2.4, soffit = hz(CX + H.h) - 0.1
  const door = (u: number): Opening => ({ u, w: 1.2, z0: SILL - 0.07, z1: 3.85, head: 'round', n: N, fill: brick, depth: 0.4, reveal: brick })
  for (const s of [1, -1]) {
    // u runs north on the east side and south on the west side: mirror through s
    const x = CX + s * H.h, P = flat(x, 0, 0, s), R = inset(P, 0.08)
    const run = (Q: Face, a: number, b: number, o: Opening[] = []) => wall(Q, s > 0 ? [a, b] : [-b, -a], () => soffit, stone(1.2), o)
    const at = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a])
    run(P, H.y0, south, [door(-7.5 * s)])
    run(R, south, north)
    run(P, north, H.y1, s > 0 ? [{ u: 4.1, w: 1.8, z0: 0.75, z1: 3.24, head: 'flat', fill: white, depth: 0.12, reveal: brick }] : [])
    for (const [y, d] of [[south, 1], [north, -1]]) for (const [part, a, b] of [[granite, 0, 1.2], [brick, 1.2, soffit]] as [Part, number, number][]) {
      const q = P(y * s, a), r = R(y * s, a), up = (v: V3): V3 => [v[0], v[1], b]
      poly(part, [q, r, up(r), up(q)], [0, d, 0])
    }
    // the white cornice under the eaves
    relief(white, P, rect(...at(H.y0 - 0.1, H.y1 + 0.1), 4.02, 4.34), 0.36)
    relief(white, R, rect(...at(south, north), 3.86, 4.03), 0.2)
    // south door: brick arch, white beam, white door with iron straps, two steps
    const D = inset(P, 0.4), u = -7.5 * s
    archBand(brick, P, u, 3.25, 0.61, 0.85, 0.07, N)
    relief(white, D, rect(u - 0.6, u + 0.6, 3.05, 3.28), 0.36)
    relief(white, D, rect(u - 0.58, u + 0.58, SILL, 3.05), 0.09)
    for (const z of detail ? [1.05, 1.25, 1.95, 2.55, 2.75] : [1.15, 1.95, 2.65]) hinge(inset(D, -0.09), u + s * 0.5, detail ? 0.85 : 1, z, -s)
    sill(P, u, 1.2, SILL, 0.4, 0.45, 0.2); relief(granite, P, rect(u - 1.05, u + 1.05, 0, 0.56), 0.85)
    // four casements in one white frame, a brick sill under them
    const y0 = -4, y1 = 0.2, z0 = 2.35, z1 = 3.95, [a, b] = at(y0, y1), w = (y1 - y0 - 0.12) / 4
    relief(white, R, rect(a, b, z0, z1), 0.07)
    for (let i = 0; i < 4; i++) { const c = a + 0.06 + w * (i + 0.5); casement(inset(R, -0.07), c - 0.42, c + 0.42, z0 + 0.12, z1 - 0.14, 4, 4, detail ? 0.08 : 0.1) }
    relief(brick, R, rect(a - 0.05, b + 0.05, z0 - 0.16, z0), 0.14)
    // stepped brick strings on the piers
    for (const [c, d] of [[H.y0, -8.3], [-6.7, south]]) {
      const [e, f] = at(c, d); relief(brick, P, rect(e, f, 2.86, 2.95), 0.08)
      if (detail) for (const v of span(e + 0.08, f - 0.08, 0.2)) relief(brick, P, rect(v - 0.05, v + 0.05, 2.78, 2.87), 0.075)
    }
    if (s > 0) {
      const G = inset(P, 0.12)
      for (const [h, q] of [[3.24, 1], [4.96, -1]]) for (const z of [1.55, 2.9]) hinge(G, h, 0.6, z, q)
      relief(tile, G, rect(4.085, 4.115, 0.82, 3.22), 0.06)
      sill(P, 4.1, 1.8, 0.82, 0.12, 0.25)
      relief(tile, P, rect(4.02, 4.18, 3.4, 3.65), 0.14)
    }
  }
  const flank = flat(CX, H.y0, 1, 0), pane = (u: number): Opening => ({ u, w: 0.6, z0: 2.05, z1: 3.27, head: 'round', n: N, fill: brick, depth: 0.12, reveal: brick })
  const T = TOWER, g = [T.x - T.hx - 0.06 - CX, T.x + T.hx + 0.06 - CX]
  for (const [a, b, s] of [[-H.h, g[0] + 0.1, -1], [g[1] - 0.1, H.h, 1]]) {
    const u = s * 4.4 + 0.05, c = s * (H.h - 0.3)
    wall(flank, [a, b], (x) => hz(CX + x) - 0.12, stone(1.2), [pane(u)])
    casement(inset(flank, 0.12), u - 0.29, u + 0.29, 2.07, 2.95, 2, 3, 0.08)
    relief(brick, flank, rect(Math.min(c - s * 0.3, c + s * 0.3), Math.max(c - s * 0.3, c + s * 0.3), 4.12, 4.25), 0.12)
    relief(brick, flank, rect(Math.min(c - s * 0.35, c + s * 0.3), Math.max(c - s * 0.35, c + s * 0.3), 2.86, 2.95), 0.08)
    // white verge board
    const e = s * (H.h + 0.35), i = s < 0 ? g[0] : g[1]
    relief(white, flank, [[i, hz(CX + i) - 0.2], [i, hz(CX + i) - 0.4], [e, hz(CX + e) - 0.4], [e, hz(CX + e) - 0.2]], 0.16)
  }
  wall(flat(CX, H.y1, -1, 0), [-H.h, H.h], () => 4.6, stone(1.2))
  {
    const p = (x: number, y: number, z: number): V3 => [CX + x, y, z], e = H.e, i = H.h - 0.08
    shell(tile, [
      [p(0, H.s, H.ridge), p(e, H.s, H.ez), p(e, H.n, H.ez), p(0, H.hip, H.ridge)], [p(0, H.s, H.ridge), p(0, H.hip, H.ridge), p(-e, H.n, H.ez), p(-e, H.s, H.ez)],
      [p(0, H.hip, H.ridge), p(e, H.n, H.ez), p(-e, H.n, H.ez)],
    ], [p(0, H.s, H.ridge), p(e, H.s, H.ez), p(e, H.n, H.ez), p(-e, H.n, H.ez), p(-e, H.s, H.ez)],
      [[CX, H.y0 + 0.08], [CX + i, H.y0 + 0.08], [CX + i, H.y1 - 0.08], [CX - i, H.y1 - 0.08], [CX - i, H.y0 + 0.08]], H.t, (x, y) => Math.min(hz(x), H.ez + ((H.n - y) * (H.ridge - H.ez)) / (H.n - H.hip)))
    roll(p(0, -5.6, H.ridge), p(0, H.hip, H.ridge), 0.17, 0.09, 0.2)
    for (const s of [-1, 1]) roll(p(0, H.hip, H.ridge), p(s * e, H.n, H.ez), 0.17, 0.09, 0.2)
    if (detail) for (const s of [-1, 1]) for (const y of span(H.s + 0.2, H.n - 0.3, 0.42)) {
      const f = y < H.hip ? 0 : ((y - H.hip) / (H.n - H.hip)) * e, q = y < T.y + T.hy ? T.hx - 0.1 : f
      roll(p(s * q, y, hz(CX + q)), p(s * e, y, H.ez), 0.1, 0.05)
    }
  }

  // ---- Rear block with the vestry under its own hipped roof
  const B = REAR, rk = (B.ridge - B.ez) / B.e, rs = B.ez + rk * (B.e - 5.2) - 0.1
  const rE = flat(B.x1, 0, 0, 1), rN = flat(0, B.y1, -1, 0), rW = flat(B.x0, 0, 0, -1)
  wall(rE, [H.y1 - 0.1, B.y1], () => rs, all, [{ u: 8.05, w: 1.4, z0: 0.73, z1: 2.55, head: 'flat', fill: white, depth: 0.12, reveal: brick }])
  wall(rN, [-B.x1, -B.x0], () => rs, all); wall(rW, [-B.y1, -H.y1 + 0.1], () => rs, all)
  for (const [h, q] of [[7.4, 1], [8.7, -1]]) for (const z of [1.4, 2.3]) hinge(inset(rE, 0.12), h, 0.45, z, q)
  relief(tile, inset(rE, 0.12), rect(8.035, 8.065, 0.8, 2.53), 0.06)
  sill(rE, 8.05, 1.4, 0.8, 0.12, 0.2)
  for (const x of [2.68, 0.55]) {
    // glass blocks
    relief(glass, rN, rect(-x - 0.97, -x + 0.97, 2, 2.7), 0.07)
    if (detail) { for (let i = 1; i < 6; i++) relief(tile, inset(rN, -0.07), rect(-x - 0.97 + i * 0.323 - 0.015, -x - 0.97 + i * 0.323 + 0.015, 2, 2.7), 0.06); for (const z of [2.23, 2.47]) relief(tile, inset(rN, -0.07), rect(-x - 0.97, -x + 0.97, z - 0.015, z + 0.015), 0.065) }
  }
  casement(rN, 0.6, 1.55, 2, 2.72, 1, 1); casement(rN, 1.55, 2.5, 2, 2.72, 1, 1)
  {
    const p = (x: number, y: number, z: number): V3 => [B.at + x, y, z], e = B.e
    const E: V3[] = [p(-e, B.n, B.ez), p(-e, H.y1, B.ez), p(0, 3.55, B.ridge), p(e, H.y1, B.ez), p(e, B.n, B.ez)]
    shell(tile, [[p(0, 3.55, B.ridge), p(e, H.y1, B.ez), p(e, B.n, B.ez), p(0, B.hip, B.ridge)], [p(0, 3.55, B.ridge), p(0, B.hip, B.ridge), p(-e, B.n, B.ez), p(-e, H.y1, B.ez)],
      [p(0, B.hip, B.ridge), p(e, B.n, B.ez), p(-e, B.n, B.ez)]], E,
      [[B.x0 + 0.08, B.y1 - 0.08], [B.x0 + 0.08, H.y1], [B.at, 3.55], [B.x1 - 0.08, H.y1], [B.x1 - 0.08, B.y1 - 0.08]], B.t, (x, y) => Math.min(B.ridge - rk * Math.abs(x - B.at), B.ez + ((B.n - y) * (B.ridge - B.ez)) / (B.n - B.hip)))
    roll(p(0, 3.8, B.ridge), p(0, B.hip, B.ridge), 0.17, 0.09, 0.2)
    for (const s of [-1, 1]) {
      roll(p(0, B.hip, B.ridge), p(s * e, B.n, B.ez), 0.17, 0.09, 0.2)
      if (detail) for (const y of span(6.95, B.n - 0.3, 0.42)) { const f = y < B.hip ? 0 : ((y - B.hip) / (B.n - B.hip)) * e; roll(p(s * f, y, B.ridge - rk * f), p(s * e, y, B.ez), 0.1, 0.05) }
    }
    if (detail) { box(tile, 2.95, 3.65, 8.6, 9.55, 3.2, 4.25); for (let i = 0; i < 4; i++) relief(granite, flat(3.3, 9.55, -1, 0), rect(-0.28, 0.28, 3.55 + i * 0.16, 3.63 + i * 0.16), 0.06) }
  }

  // ---- Flat-roofed boiler room on the west side
  {
    const x0 = -8.7, x1 = CX - H.h + 0.05, y0 = 2.25, y1 = 5.2, W = flat(x0, 0, 0, -1)
    wall(flat(0, y0, 1, 0), [x0, x1], () => 3.8, all); wall(flat(0, y1, -1, 0), [-x1, -x0], () => 3.8, all)
    wall(W, [-y1, -y0], () => 3.8, all, [{ u: -3.6, w: 0.95, z0: 0.63, z1: 2.7, head: 'flat', fill: white, depth: 0.1, reveal: brick }])
    sill(W, -3.6, 0.95, 0.7, 0.1, 0.2)
    relief(tile, W, rect(-4.1, -3.1, 2.95, 3.55), 0.07)
    if (detail) for (let i = 0; i < 4; i++) relief(granite, inset(W, -0.07), rect(-4.02, -3.18, 3.01 + i * 0.13, 3.08 + i * 0.13), 0.06)
    const ring = (o: number, z: number): V3[] => [[x0 - o, y0 - o, z], [x1, y0 - o, z], [x1, y1 + o, z], [x0 - o, y1 + o, z]]
    white.loft([ring(0.32, 3.72), ring(0.32, 3.9)]); white.cap(ring(0.32, 3.72), false); tile.cap(ring(0.32, 3.9), true)
  }

  // ---- Tower: a broad block across the south end with a saddle roof along x
  const face = (i: number, o: number): [Face, number] => i % 2
    ? [flat(T.x + (i === 1 ? 1 : -1) * (T.hx + o), T.y, 0, i === 1 ? 1 : -1), T.hy + o]
    : [flat(T.x, T.y + (i ? 1 : -1) * (T.hy + o), i ? -1 : 1, 0), T.hx + o]
  const lights = [-1.46, 0, 1.46]
  for (let i = 0; i < 4; i++) {
    const [P, h] = face(i, 0.07)
    wall(P, [-h, h], () => T.step, stone(1.3), i ? [] : lights.map((u) => ({ u, w: 0.98, z0: 3.2, z1: 5.08, head: 'round' as const, n: N, fill: brick, depth: 0.12, reveal: brick })))
    const [Q, q] = face(i, 0)
    poly(brick, [P(-h, T.step), P(h, T.step), Q(q, T.step + 0.09), Q(-q, T.step + 0.09)], [0, 0, 1])
  }
  const [S] = face(0, 0.07)
  for (const u of lights) {
    casement(inset(S, 0.12), u - 0.47, u + 0.47, 3.24, 4.62, 4, 4)
    archBand(brick, S, u, 4.59, 0.5, 0.64, 0.07, N)
    if (detail) archBand(brick, S, u, 3.2, 0.5, 0.6, 0.07, N, 180, 360)
  }
  const prof: [number, number][] = [[0, T.apex], [1.55, 12.05], [2.27, 11.5]], tz = (b: number) => { const a = Math.abs(b); return a < 1.55 ? T.apex - (a * (T.apex - 12.05)) / 1.55 : 12.05 - ((a - 1.55) * 0.55) / 0.72 }
  const dz = T.step
  for (let i = 0; i < 4; i++) {
    const [P0, h] = face(i, 0), P = inset(P0, 0, dz), n = i % 2 ? [0] : i ? [-2.3, 2.3] : [-1.53, 1.53]
    const twin = i !== 2, us = i % 2 ? [-h, -1.55, 0, 1.55, h] : [-h, h]
    const niches: Opening[] = n.flatMap((c) => (twin ? [-0.51, 0.51] : [0]).map((d) => ({ u: c + d, w: twin ? 0.96 : 1.1, z0: (twin ? 10.69 : 9.4) - dz, z1: 11.18 - dz, head: 'round' as const, n: N, fill: brick, depth: 0.09, reveal: brick })))
    // the louvred bell openings, sunk into the wall
    if (twin) for (const c of n) niches.push({ u: c, w: 1.16, z0: 9.5 - dz, z1: 10.62 - dz, head: 'flat', fill: tile, depth: 0.2, reveal: tile })
    wall(P, us, (u) => tz(i % 2 ? u : h - (T.hx - T.hy)) - 0.12 - dz, all, niches)
    let from = -h
    for (const c of [...n, Infinity]) {
      // string course at the arches' feet, broken by the niches
      const half = twin ? 1.03 : 0.6, to = Math.min(c - half, h)
      if (to > from) relief(brick, P0, rect(from, to, 10.46, 10.56), 0.07)
      from = c + half
    }
    for (const c of n) {
      for (const d of twin ? [-0.51, 0.51] : [0]) archBand(brick, P0, c + d, 11.18 - (twin ? 0.48 : 0.55), twin ? 0.49 : 0.56, twin ? 0.6 : 0.68, detail ? 0.07 + 0.01 * Math.sign(d) : 0.07 + 0.01 * Math.sign(d), N)
      if (!twin) { casement(inset(P0, 0.09), c - 0.17, c + 0.17, 9.6, 10.15, 1, 1, 0.07); continue }
      relief(brick, P0, rect(c - 1.03, c + 1.03, 9.3, 9.4), 0.1)
      if (!detail) continue
      for (const d of [-1.05, 1.05]) relief(brick, P0, rect(c + d - 0.05, c + d + 0.05, 9.4, 10.7), 0.06)
      for (let j = 0; j < 7; j++) {
        const z = 9.55 + j * 0.15, L = (u: number, q: number, d: number) => P0(c + u, q, d)
        tile.quad(L(-0.58, z, 0.03), L(0.58, z, 0.03), L(0.58, z + 0.11, 0.17), L(-0.58, z + 0.11, 0.17)); tile.quad(L(0.58, z, 0.03), L(-0.58, z, 0.03), L(-0.58, z, 0.2), L(0.58, z, 0.2))
      }
    }
  }
  {
    const x0 = T.x - T.hx - 0.24, x1 = T.x + T.hx + 0.24, p = (x: number, b: number): V3 => [x, T.y + b, tz(b)], j = T.hy - 0.08
    const line = [-2.27, -1.55, 0, 1.55, 2.27], faces: V3[][] = []
    for (let i = 0; i < 4; i++) faces.push([p(x0, line[i]), p(x1, line[i]), p(x1, line[i + 1]), p(x0, line[i + 1])])
    const inn = (x: number, b: number): [number, number] => [x, T.y + Math.max(-j, Math.min(j, b))]
    shell(tile, faces, [...line.map((b) => p(x1, b)), ...[...line].reverse().map((b) => p(x0, b))], [...line.map((b) => inn(x1 - 0.32, b)), ...[...line].reverse().map((b) => inn(x0 + 0.32, b))], 0.2, (_, y) => tz(y - T.y))
    roll([x0, T.y, T.apex], [x1, T.y, T.apex], 0.17, 0.09, 0.29)
    if (detail) for (const s of [-1, 1]) for (const x of span(x0 + 0.12, x1 - 0.12, 0.42)) { roll([x, T.y, T.apex], [x, T.y + s * 1.55, 12.05], 0.1, 0.05); roll([x, T.y + s * 1.55, 12.05], [x, T.y + s * 2.27, 11.5], 0.1, 0.05) }
    for (const i of [1, 3]) for (let a = 0; a < 4; a++) {
      const [P0] = face(i, 0), l = line.map((b) => Math.max(-2.08, Math.min(2.08, b)))
      relief(white, P0, [[l[a], tz(l[a]) - 0.4], [l[a + 1], tz(l[a + 1]) - 0.4], [l[a + 1], tz(l[a + 1]) - 0.18], [l[a], tz(l[a]) - 0.18]], 0.14)
    }
  }
  // the year in iron anchors
  if (detail) {
    const P = S, y = 8.35, one = (u: number) => { stroke(tile, P, [u, y], [u, y + 0.46], 0.05, 0.07); stroke(tile, P, [u, y + 0.45], [u - 0.11, y + 0.33], 0.045, 0.075) }
    one(-2.45); one(0.68)
    archBand(tile, P, -0.95, y + 0.34, 0.07, 0.12, 0.07, 12, 0, 360); stroke(tile, P, [-0.855, y + 0.34], [-0.9, y], 0.05, 0.075)
    stroke(tile, P, [2.3, y], [2.3, y + 0.46], 0.05, 0.07); stroke(tile, P, [2.3, y + 0.45], [2.06, y + 0.15], 0.045, 0.075); stroke(tile, P, [2.04, y + 0.14], [2.4, y + 0.14], 0.045, 0.08)
    // rainwater pipes at the south-east corner and beside the hall
    relief(tile, S, rect(3.5, 3.6, 0.3, 11.2), 0.1)
  }
  // gilt ball and iron cross
  const n = detail ? 14 : 8, w = detail ? 0.09 : 0.13, C = flat(T.x, T.y, 1, 0)
  turned(tile, T.x, T.y, [[0, 14.2], [0.06, 14.2], [0.06, 14.8], [0, 14.8]], detail ? 8 : 6)
  ball(gilt, T.x, T.y, 15.05, 0.33, n)
  plate(tile, C, rect(-w / 2, w / 2, 15.3, 16.65), w); plate(tile, C, rect(-0.5, 0.5, 16.1, 16.1 + w), w + 0.02)
  if (detail) for (const [u, z] of [[-0.5, 16.145], [0.5, 16.145], [0, 16.65]]) ball(tile, T.x + u, T.y, z, 0.085, 6)

  return [
    { part: brick, material: finish('brick', 0xb0644e) }, { part: white, material: WHITE }, { part: tile, material: finish('roof-tile', 0x6f655f) },
    { part: granite, material: GRANITE }, { part: glass, material: PALETTE.window }, { part: gilt, material: finish('gilt', 0xd3a955) },
  ]
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-friesenkapelle', 'Friesenkapelle, Wenningstedt', detail, build(detail), { bearing: 17.9, elevation: 0, height: 16.7 })
