/**
 * Fernmeldeturm (Sender) Westerland, Sylt (Deutsche Bundespost, 1976), with the exchange building
 * its bridge leads to - original procedural geometry, CC0-1.0, no textures.
 * bun generators/sylt-fernmeldeturm.ts   (writes the low and the detail GLB)
 *
 * It is a round, tapering CONCRETE tower (not a steel mast), painted white with faded fields, that
 * carries three ring platforms, a head gallery and a red-and-white steel mast. A concrete bridge at
 * roof height joins it to the brick exchange. A link above ground keeps both in one model
 * (AGENTS.md, "One building per model"); the exchange is drawn plainly.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = the shaft's centre in the state
 * survey, 8.3069517, 54.9110189 (0.3 m from the centre of the OSM outline way/445481330). Heights
 * in the code are over the tower's own ground, 4.0 m NHN; SUNK lifts them over y = 0. The exchange is
 * drawn where the survey has it; the OSM outline way/443802666 lies about 2 m further south.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de (0.2 m
 * surface model 2024, 1 m ground, LoD2, 20 cm aerial): head gallery 75.1 m, top platform 67.5 m,
 * bridge top 18.1 m and its plan, the exchange's plan, roof 18.4 m, blue roof storeys 19.1 and
 * 21.55 m, the steel frame on its roof.
 * From three photos whose cameras were fitted together to those heights (they agree to a few pixels,
 * about 0.2 m): platforms 59.7 and 44.4 m, radii 5.45 (upper two) and 6.4 m, ledge 35.4 m, shaft
 * diameters 5.1 m at 12 m, 4.8 at 23, 4.35 at 34, 3.9 at 45, 3.15 at 62, 2.95 at 72, mast head
 * 91.9 m, tip 98.1 m (+-1), mast bands, painted fields.
 * Published: OSM and Wikidata (Q1683252) give a height of 90 m, no source named. The measured gallery
 * and the photos put the steel mast's head at 92 m and the whip's tip at 98 m; the model follows
 * the measurement. Year: Wikidata, https://de.wikipedia.org/wiki/Sender_Westerland.
 *
 * Photos (all evidence, https://commons.wikimedia.org/wiki/File:...)
 * - Sender_Westerland_Sylt_01.jpg (from the east) and _02.jpg (north-west), Helmlechner, CC0
 * - Sender_Westerland_am_17._Juni_2022.jpg, _am_18._Juni_2022.jpg, _am_18._Juni_2022_II.jpg,
 *   GerritR, CC BY-SA 4.0 (undersides of the platforms, the exchange's north and west fronts)
 * - Sender_Westerland.jpg, Magnus Manske, CC BY-SA 3.0 (2010, telephoto from the south-east)
 * - Sylt_24.08.2013_18-47-57.jpg, Dirk Ingo Franke, CC BY 3.0 (roof storeys)
 * - Westerland,_Sylt_4.jpg, Wilhelm II. Hohenzollern, CC BY-SA 4.0
 * No look-only sources.
 *
 * Estimated: number of ribs (20) and steel arms (16), azimuths of the small aerials (+-15 degrees),
 * window sizes. Inferred: the lower windows of the south front (only its top row is in a photo).
 * Left out: the blue fields on the west and north-west, weathered to near white in the 2022 photos;
 * the pale pink fields under 22 m (six materials; they have nearly faded to white), dishes
 * of the 2010 photo that are gone in 2024, the temporary scaffold, sheds, roof whips, cable runs.
 * No door is drawn at the tower's foot: no photo shows one.
 * Night: only the exchange's windows glow; no night photo was found, so no aircraft lights.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closed } from './close-backs'

export type XY = [number, number]
const RAD = Math.PI / 180
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]

/** A convex polygon facing `n`; slivers are dropped. */
export function face(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) {
    const g = crs(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))
    if (Math.hypot(...g) < 1e-6) continue
    if (dot(g, n) >= 0) p.tri(pts[0], pts[i], pts[i + 1]); else p.tri(pts[0], pts[i + 1], pts[i])
  }
}
/** Two matching convex outlines joined to a closed solid; `open` leaves the first one (against a wall) off. */
export function solid(p: Part, a: V3[], b: V3[], open = false) {
  const mean = (q: V3[]): V3 => [0, 1, 2].map((k) => q.reduce((s, v) => s + v[k], 0) / q.length) as V3
  const ca = mean(a), cb = mean(b), c = mean([ca, cb]), d = sub(cb, ca)
  if (!open) face(p, a, neg(d))
  face(p, b, d)
  a.forEach((_, i) => { const j = (i + 1) % a.length, q = [a[i], a[j], b[j], b[i]]; face(p, q, sub(mean(q), c)) })
}
/** A straight bar, `w` wide and `t` deep; `up` is roughly its deep direction. */
export function bar(p: Part, A: V3, B: V3, w: number, t: number, up: V3) {
  const d = sub(B, A), u = crs(d, up), ul = Math.hypot(...u), U = u.map((x) => (x / ul) * (w / 2)) as V3
  const v = crs(u, d), vl = Math.hypot(...v), V = v.map((x) => (x / vl) * (t / 2)) as V3
  const ring = (P: V3): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [0, 1, 2].map((k) => P[k] + i * U[k] + j * V[k]) as V3)
  solid(p, ring(A), ring(B))
}
/** Maps along a wall (a), out of it (d) and up (z) to the model. */
export type Wall = (a: number, d: number, z: number) => V3
/** A box on or beside a wall. */
export const block = (p: Part, W: Wall, a0: number, a1: number, d0: number, d1: number, z0: number, z1: number, open = false) =>
  solid(p, [W(a0, d0, z0), W(a1, d0, z0), W(a1, d0, z1), W(a0, d0, z1)], [W(a0, d1, z0), W(a1, d1, z0), W(a1, d1, z1), W(a0, d1, z1)], open)
/** A window: a frame that stands 0.15 m out of the wall with the glass set back in it; the low one is a thick pane. */
export function pane(frame: Part, glass: Part, W: Wall, a0: number, a1: number, z0: number, z1: number, o: { det: boolean; d?: number; f?: number; mid?: number[]; bars?: number[] }) {
  const d = o.d ?? 0, f = o.f ?? 0.1
  if (!o.det) { block(glass, W, a0, a1, d - 0.02, d + 0.09, z0, z1, true); return }
  face(glass, [W(a0, d + 0.07, z0), W(a1, d + 0.07, z0), W(a1, d + 0.07, z1), W(a0, d + 0.07, z1)], sub(W(0, 1, 0), W(0, 0, 0)))
  const b = (x0: number, x1: number, y0: number, y1: number) => block(frame, W, x0, x1, d - 0.02, d + 0.15, y0, y1, true)
  b(a0, a0 + f, z0, z1); b(a1 - f, a1, z0, z1); b(a0 + f, a1 - f, z0, z0 + f); b(a0 + f, a1 - f, z1 - f, z1)
  for (const z of o.mid ?? []) b(a0 + f, a1 - f, z - f / 2, z + f / 2)
  for (const a of o.bars ?? []) b(a - f / 2, a + f / 2, z0 + f, z1 - f)
}
/** A point at azimuth `a` (degrees), `r` from the axis, `s` clockwise beside it. */
const at = (a: number, r: number, z: number, s = 0): V3 => {
  const S = Math.sin(a * RAD), C = Math.cos(a * RAD)
  return [S * r + C * s, C * r - S * s, z]
}
/** A turned surface; outside is to the right of the way up. `pick` may send a cell to another part. */
function rev(p: Part, prof: XY[], n: number, pick?: (k: number, i: number) => Part) {
  for (let i = 0; i < prof.length - 1; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1], l = Math.hypot(r1 - r0, z1 - z0)
    if (l < 1e-6) continue
    const N = (a: number): V3 => { const q = at(a, (z1 - z0) / l, 0); return [q[0], q[1], -(r1 - r0) / l] }
    for (let k = 0; k < n; k++) {
      const a = (360 * k) / n, b = (360 * (k + 1)) / n, P = pick?.(k, i) ?? p
      const A = at(a, r0, z0), B = at(b, r0, z0), C = at(b, r1, z1), D = at(a, r1, z1)
      if (r0 > 1e-6) P.tri(A, B, C, undefined, undefined, undefined, [N(a), N(b), N(b)])
      if (r1 > 1e-6) P.tri(A, C, D, undefined, undefined, undefined, [N(a), N(b), N(a)])
    }
  }
}
/** A closed ring with a rectangular section. */
const ring = (p: Part, r0: number, r1: number, z0: number, z1: number, n: number) => rev(p, [[r0, z0], [r1, z0], [r1, z1], [r0, z1], [r0, z0]], n)

type M = Record<'white' | 'concrete' | 'steel' | 'brick' | 'blue' | 'window', Part>
/** Real ground at the tower over y = 0. The map's terrain has false pits, up to 4 m deep, under the exchange, and it puts y = 0 0.3 m under the deepest. */
const SUNK = 4.5
/** Ground along the exchange's two fronts, over the tower's. */
const FRONT = 0.3

const SHAFT: XY[] = [[2.72, -SUNK], [2.71, 0], [2.55, 12], [2.4, 23.3], [2.17, 34], [1.95, 45], [1.6, 62], [1.48, 72], [1.47, 74.9]]
const R = (z: number) => {
  let i = 0
  while (i < SHAFT.length - 2 && z > SHAFT[i + 1][1]) i++
  const [r0, z0] = SHAFT[i], [r1, z1] = SHAFT[i + 1]
  return r0 + ((r1 - r0) * (z - z0)) / (z1 - z0)
}
/** Rows of faded blue fields, eight to the round; drawn from north by east to south-west, where they still show. */
const FIELDS: XY[] = [[23.2, 25.8], [26.6, 29.4], [30.1, 31.5], [31.9, 33.2], [46.2, 48.5], [50.4, 53.2], [53.9, 57.2]]
/** Bare concrete: the foot and two bands. */
const BARE: XY[] = [[-SUNK, 12], [16.2, 18.1], [22.4, 23.2]]

function tower(m: M, det: boolean) {
  const n = det ? 40 : 24, step = n / 8
  // ---- the shaft, cut where its colours change, so no colour lies on another
  const zs = [...new Set([...SHAFT.map((s) => s[1]), ...FIELDS.flat(), ...BARE.flat()])].filter((z) => z <= 74.9).sort((a, b) => a - b)
  const within = (l: XY[], z: number) => l.some(([a, b]) => z > a && z < b)
  rev(m.white, zs.map((z) => [R(z), z]), n, (k, i) => {
    const z = (zs[i] + zs[i + 1]) / 2
    return within(BARE, z) ? m.concrete : within(FIELDS, z) && k % step !== 0 && k < 5 * step ? m.blue : m.white
  })

  // ---- two concrete platforms: rim, tapering ribs, hub, deck slabs with open joints
  for (const z of [67.5, 59.7]) {
    const r1 = 5.45, ribs = det ? 20 : 10
    ring(m.white, r1 - 0.32, r1, z - 0.42, z, n)
    rev(m.white, [[R(z - 1.2) - 0.05, z - 1.2], [2.14, z - 1.08], [2.12, z - 0.1], [R(z) - 0.05, z - 0.1]], n)
    const bands: XY[] = det ? [[2.05, 3.0], [3.22, 3.98], [4.2, 5.16]] : [[2.05, 5.16]]
    for (const [a, b] of bands) ring(m.concrete, a, b, z - 0.2, z - 0.06, n)
    for (let k = 0; k < ribs; k++) {
      const a = (360 * (k + 0.5)) / ribs, w = det ? 0.17 : 0.24, q = (s: number): V3[] => [at(a, 2.05, z - 0.95, s), at(a, r1 - 0.3, z - 0.4, s), at(a, r1 - 0.3, z - 0.12, s), at(a, 2.05, z - 0.12, s)]
      solid(m.concrete, q(-w), q(w))
    }
  }
  // ---- the lower, larger steel platform: white rim, raking struts, open grating
  {
    const z = 44.42, r1 = 6.4, arms = det ? 16 : 8, w = det ? 0.16 : 0.26
    ring(m.white, r1 - 0.12, r1, z - 0.8, z, n)
    ring(m.steel, 1.85, 2.4, 41.35, 41.6, n)
    if (det) for (const r of [2.5, 3.2, 3.9, 4.6, 5.3, 5.95]) ring(m.steel, r - 0.09, r + 0.09, z - 0.42, z - 0.3, 32)
    else ring(m.steel, 1.9, r1 - 0.1, z - 0.42, z - 0.28, n)
    for (let k = 0; k < arms; k++) {
      const a = (360 * (k + 0.5)) / arms, up: V3 = [0, 0, 1]
      bar(m.steel, at(a, 1.9, z - 0.54), at(a, r1 - 0.08, z - 0.54), w, 0.26, up)
      bar(m.steel, at(a, 2.3, 41.55), at(a, 5.5, z - 0.62), w, 0.18, up)
      if (det) bar(m.steel, at(a, 2.3, 41.5), at(a, 2.3, z - 0.5), 0.14, 0.14, at(a, 1, 0))
    }
  }
  // ---- the ledge under it
  ring(m.steel, 2.1, 2.72, 35.24, 35.4, n)
  if (det) {
    ring(m.steel, 2.3, 2.4, 36.35, 36.45, n)
    for (let k = 0; k < 16; k++) {
      const a = 22.5 * k
      bar(m.steel, at(a, 2.16, 34.72), at(a, 2.62, 35.26), 0.09, 0.09, [0, 0, 1])
      if (k % 2) bar(m.steel, at(a, 2.35, 35.38), at(a, 2.35, 36.37), 0.07, 0.07, at(a, 1, 0))
    }
  }
  // ---- the head gallery with its railing
  rev(m.white, [[1.42, 74.6], [2.36, 74.78], [2.44, 74.84], [2.44, 75.1], [0, 75.1]], n)
  {
    const t = det ? 0.055 : 0.09, posts = det ? 20 : 10
    ring(m.white, 2.32 - t / 2, 2.32 + t / 2, 76.2, 76.2 + t, det ? 40 : 20)
    if (det) ring(m.white, 2.3, 2.34, 75.32, 75.37, 40)
    for (let k = 0; k < posts; k++) bar(m.white, at((360 * k) / posts, 2.32, 75.05), at((360 * k) / posts, 2.32, 76.22), t, t, at((360 * k) / posts, 1, 0))
  }
  // ---- the mast in its warning colours, and the whip beside its head
  const box = (p: Part, x: number, y: number, h: number, z0: number, z1: number) => solid(p, ([[-h, -h], [h, -h], [h, h], [-h, h]] as XY[]).map(([a, b]) => [x + a, y + b, z0]), ([[-h, -h], [h, -h], [h, h], [-h, h]] as XY[]).map(([a, b]) => [x + a, y + b, z1]))
  box(m.brick, 0, 0, 0.27, 75.05, 80.3); box(m.white, 0, 0, 0.27, 80.3, 85.7); box(m.brick, 0, 0, 0.27, 85.7, 91.9)
  {
    const [x, y] = at(225, 0.42, 0), h = det ? 0.085 : 0.12
    box(m.steel, x, y, 0.2, 91.2, 92.6); box(m.white, x, y, h, 92.6, 95.1); box(m.brick, x, y, h, 95.1, 98.1)
  }
  // ---- the stack of aerials on the gallery
  {
    const [x, y] = at(50, 1.5, 0)
    if (det) { box(m.steel, x, y, 0.1, 75.05, 82.2); for (let i = 0; i < 4; i++) box(m.white, x + 0.34, y, 0.27, 77.6 + 1.15 * i, 78.6 + 1.15 * i) }
    else box(m.white, x, y, 0.28, 75.05, 82.1)
  }
  // ---- television aerials round the shaft: four sides, two tiers
  for (const a of [65, 155, 245, 335]) for (const z of [50.5, 53.6]) {
    const r = 2.75, h = 2.5, out = at(a, 1, 0)
    if (!det) { bar(m.steel, at(a, r, z), at(a, r, z + h), 0.22, 0.16, out); bar(m.steel, at(a, 1.6, z + 1.25), at(a, r, z + 1.25), 0.16, 0.16, [0, 0, 1]); continue }
    for (const s of [-0.62, 0, 0.62]) bar(m.steel, at(a, r, z, s), at(a, r, z + h, s), 0.06, 0.06, out)
    for (let i = 0; i < 5; i++) bar(m.steel, at(a, r, z + 0.05 + (i * (h - 0.1)) / 4, -0.68), at(a, r, z + 0.05 + (i * (h - 0.1)) / 4, 0.68), 0.05, 0.05, out)
    for (const d of [0.6, 1.9]) bar(m.steel, at(a, 1.6, z + d), at(a, r, z + d), 0.08, 0.08, [0, 0, 1])
    for (const s of [-1, 1]) bar(m.steel, at(a, r, z + 1.25 + s * 0.15), at(a, r + 0.75, z + 1.25 + s * 0.75), 0.1, 0.1, [0, 0, 1])
  }
  if (!det) return
  // ---- detail only: braced masts and whips on the platforms, panels under the steel one, yagis, ladder
  for (const z of [67.4, 59.6]) {
    const P = at(215, 4.3, z)
    bar(m.steel, P, [P[0], P[1], z + 3.9], 0.2, 0.2, [1, 0, 0])
    for (const q of [80, 170, 215, 310]) { const f = at(q, 1, 0); bar(m.steel, [P[0] + f[0], P[1] + f[1], z], [P[0], P[1], z + 2.7], 0.07, 0.07, [f[1], -f[0], 0]) }
  }
  { const P = at(215, 4.3, 71.2); bar(m.white, P, [P[0], P[1], 73.7], 0.08, 0.08, [1, 0, 0]) }
  for (const [a, r, z, h] of [[2, 3.2, 67.4, 2.6], [5, 4.6, 67.4, 3], [300, 4.8, 67.4, 2.2], [275, 4.9, 59.6, 2], [330, 4.7, 59.6, 1.4]]) bar(m.steel, at(a, r, z), at(a, r, z + h), 0.1, 0.1, at(a, 1, 0))
  /** A round dish: its rim faces azimuth `f`. */
  const dish = (P: V3, f: number, r: number) => {
    const o = at(f, 1, 0), s = at(f, 0, 0, 1), c = (d: number, q: number) => Array.from({ length: 12 }, (_, i) => { const t = (i * Math.PI) / 6; return [P[0] + o[0] * d + s[0] * q * Math.cos(t), P[1] + o[1] * d + s[1] * q * Math.cos(t), P[2] + q * Math.sin(t)] as V3 })
    solid(m.white, c(-0.3, r * 0.75), c(0, r)); bar(m.steel, [P[0] - o[0] * 0.2, P[1] - o[1] * 0.2, P[2]], [P[0] - o[0] * 0.2, P[1] - o[1] * 0.2, P[2] - 1.05], 0.12, 0.12, o)
  }
  dish(at(50, 4.9, 68.45), 320, 0.55); dish(at(20, 3.3, 60.65), 45, 0.62)
  for (const [a, z] of [[50, 37.6], [230, 37.6], [5, 38], [140, 37.6]]) {
    const W: Wall = (s, d, q) => at(a, d, q, s)
    block(m.white, W, -0.16, 0.16, 2.55, 2.78, z, z + 2.3)
    for (const d of [0.4, 1.9]) bar(m.steel, at(a, 1.9, z + d), at(a, 2.58, z + d), 0.08, 0.08, [0, 0, 1])
  }
  for (const [a, h, l] of [[28, 1.7, 3], [48, 1.2, 3], [190, 1.7, 3], [212, 1.2, 2.6]]) {
    bar(m.steel, at(a, 6.25, 44.35), at(a, 6.25, 44.4 + h), 0.1, 0.1, at(a, 1, 0))
    bar(m.white, at(a, 6.0, 44.4 + h), at(a, 6.2 + l, 44.4 + h), 0.09, 0.09, [0, 0, 1])
  }
  for (const a of [5, 185]) {
    bar(m.steel, at(a, 0.2, 85.2), at(a, 2.6, 85.2), 0.07, 0.07, [0, 0, 1])
    for (let i = 0; i < 6; i++) bar(m.steel, at(a, 0.9 + 0.32 * i, 84.9), at(a, 0.9 + 0.32 * i, 85.5), 0.05, 0.05, at(a, 1, 0))
  }
  for (const [a, z0, z1] of [[232, 18.15, 41.3], [320, 44.2, 58.6]]) {
    const off = 0.2
    for (const s of [-0.27, 0.27]) for (let z = z0; z < z1 - 0.1; z += 5.8) { const e = Math.min(z1, z + 5.8); bar(m.steel, at(a, R(z) + off, z, s), at(a, R(e) + off, e, s), 0.07, 0.07, at(a, 1, 0)) }
    for (let z = z0 + 0.4; z < z1; z += 0.8) bar(m.steel, at(a, R(z) + off, z, -0.27), at(a, R(z) + off, z, 0.27), 0.05, 0.05, [0, 0, 1])
    for (let z = z0 + 1.2; z < z1; z += 4.8) for (const s of [-0.27, 0.27]) bar(m.steel, at(a, R(z) - 0.05, z, s), at(a, R(z) + off, z, s), 0.05, 0.05, [0, 0, 1])
  }
}

/** The exchange: u along the north front from its west corner, v southwards. */
const O = (u: number, v: number, z: number): V3 => [-8.4 + 0.9875 * u + 0.1577 * v, -13.1 + 0.1577 * u - 0.9875 * v, z]
const LU = 39.85, LV = 36.3, TOP = 18.4

function exchange(m: M, det: boolean) {
  const north: Wall = (a, d, z) => O(a, -d, z), west: Wall = (a, d, z) => O(-d, a, z), south: Wall = (a, d, z) => O(a, LV + d, z), east: Wall = (a, d, z) => O(LU + d, a, z)
  const sheet = (p: Part, W: Wall, a0: number, a1: number, z0: number, z1: number, d = 0, back = false) => {
    const o = sub(W(0, 1, 0), W(0, 0, 0)); face(p, [W(a0, d, z0), W(a1, d, z0), W(a1, d, z1), W(a0, d, z1)], back ? neg(o) : o)
  }
  // ---- walls: brick to the north and west and round the south-west corner, concrete panels elsewhere
  const Z0 = -SUNK, turn = 17.5
  sheet(m.brick, north, 0, LU, Z0, TOP); sheet(m.brick, west, 0, LV, Z0, TOP)
  sheet(m.brick, south, 0, turn, Z0, TOP); sheet(m.concrete, south, turn, LU, Z0, TOP); sheet(m.concrete, east, 0, LV, Z0, TOP)
  // the parapet and the roof behind it
  const P = 0.35, roof = TOP - 0.25
  for (const [W, l] of [[north, LU], [west, LV], [south, LU], [east, LV]] as [Wall, number][]) {
    face(m.concrete, [W(0, 0, TOP), W(l, 0, TOP), W(l - P, -P, TOP), W(P, -P, TOP)], [0, 0, 1])
    sheet(m.concrete, W, P, l - P, roof, TOP, -P, true)
  }
  face(m.concrete, [O(P, P, roof), O(LU - P, P, roof), O(LU - P, LV - P, roof), O(P, LV - P, roof)], [0, 0, 1])
  // ---- storeys behind blue sheeting, the lift head and the open steel frame on the roof
  const store = (u0: number, u1: number, v0: number, v1: number, z: number) => {
    const s = (zz: number) => [O(u0, v0, zz), O(u1, v0, zz), O(u1, v1, zz), O(u0, v1, zz)]
    const lo = s(roof), hi = s(z), c: V3 = O((u0 + u1) / 2, (v0 + v1) / 2, 0)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(m.blue, [lo[i], lo[j], hi[j], hi[i]], sub([(lo[i][0] + lo[j][0]) / 2, (lo[i][1] + lo[j][1]) / 2, 0], c)) }
    face(m.concrete, hi, [0, 0, 1])
  }
  store(8, 15.3, 7.7, 28.9, 21.55); store(15.3, 39.2, 7.7, 28.9, 19.1); store(28.8, 33, 4.2, 7.7, 21.6)
  const deck: Wall = (a, d, z) => O(a, d, z)
  block(m.steel, deck, 16.6, 37, 9.5, 15.2, 21.2, 21.45)
  for (const u of det ? [16.9, 20.8, 24.8, 28.8, 32.8, 36.7] : [16.9, 23.5, 30, 36.7]) for (const v of [9.8, 14.9]) block(m.steel, deck, u - 0.11, u + 0.11, v - 0.11, v + 0.11, 19.05, 21.25)
  if (det) {
    for (const v of [9.6, 15.1]) { block(m.steel, deck, 16.6, 37, v - 0.04, v + 0.04, 22.35, 22.43); for (let i = 0; i < 11; i++) block(m.steel, deck, 16.7 + 2.02 * i - 0.04, 16.7 + 2.02 * i + 0.04, v - 0.04, v + 0.04, 21.4, 22.4) }
    const wb: Wall = (a, d, z) => O(8 - d, a, z)
    for (const a of [10.5, 13, 15.5, 21, 23.5]) pane(m.white, m.window, wb, a, a + 0.9, 19.7, 20.6, { det, f: 0.08 })
  }
  // ---- windows in pairs, tall white units on the ground floor, a white strip over each entrance
  const rows = [7.8, 12.28, 16.76], front = (W: Wall, bays: number[], ground: boolean) => {
    for (const a of bays) {
      for (const top of rows) {
        if (det) for (const s of [-0.8, 0.8]) pane(m.white, m.window, W, a + s - 0.66, a + s + 0.66, top - 1.55, top, { det, mid: [top - 1.05] })
        else pane(m.white, m.window, W, a - 1.46, a + 1.46, top - 1.55, top, { det })
      }
      if (!ground) continue
      block(m.white, W, a - 1.5, a + 1.5, -0.02, 0.1, -SUNK, 3.6, true)
      if (det) for (const s of [-0.74, 0.74]) pane(m.white, m.window, W, a + s - 0.62, a + s + 0.62, 1.25, 2.85, { det, d: 0.1 })
      else pane(m.white, m.window, W, a - 1.3, a + 1.3, 1.25, 2.85, { det, d: 0.1 })
    }
  }
  const run = (from: number, n: number) => Array.from({ length: n }, (_, i) => from + 3.6 * (i + 0.5))
  front(north, [...run(0.15, 7), ...run(28.9, 3)], true)
  front(west, [...run(0.1, 6), ...run(25.35, 3)], true)
  front(south, run(0.2, 4), false)
  for (const [W, a0] of [[north, 25.5], [west, 21.85]] as [Wall, number][]) {
    const a1 = a0 + 3.3, c = (a0 + a1) / 2
    block(m.white, W, a0, a1, -0.02, 0.1, 3.7, TOP - 1.4, true)
    for (const top of rows) for (const s of det ? [-0.8, 0.8] : [0]) pane(m.white, m.window, W, c + s - (det ? 0.7 : 1.4), c + s + (det ? 0.7 : 1.4), top - 1.55, top, { det, d: 0.1, mid: [top - 1.05] })
    // the entrance: a dark leaf in a white frame, on its threshold, under a small roof
    block(m.white, W, a0, a1, -0.02, 0.1, -SUNK, 3.5, true)
    block(m.steel, W, c - 0.95, c + 0.95, 0.08, 0.2, FRONT + 0.1, 2.75, true)
    if (det) { block(m.white, W, c - 0.05, c + 0.05, 0.18, 0.28, FRONT + 0.15, 2.7, true); for (const s of [-0.5, 0.5]) block(m.white, W, c + s - 0.4, c + s + 0.4, 0.18, 0.27, 1.25, 1.35, true) }
    block(m.white, W, a0 - 0.1, a1 + 0.1, -0.02, 0.9, 3.5, 3.7, true)
    block(m.concrete, W, c - 1.3, c + 1.3, -0.02, 1.1, -SUNK, FRONT + 0.12, true)
  }
  // ---- concrete panels, a joint between each; the dark louvre at the south wall's east end
  if (det) {
    const pz: XY[] = [[0.2, 4.85], [4.97, 9.35], [9.47, 13.85], [13.97, 18.2]]
    for (const [z0, z1] of pz) {
      for (let i = 0; i < 10; i++) block(m.concrete, east, 0.45 + 3.55 * i + 0.06, 0.45 + 3.55 * (i + 1) - 0.06, -0.02, 0.07, z0, z1, true)
      for (let i = 0; i < 5; i++) block(m.concrete, south, turn + 3.55 * i + 0.06, turn + 3.55 * (i + 1) - 0.06, -0.02, 0.07, z0, z1, true)
    }
  }
  block(m.steel, south, 35.5, 39.1, -0.02, 0.1, 5, 18.1, true)
  // ---- the bridge to the tower: a concrete trough that ends inside both
  const B: Wall = (a, d, z) => [a, d, z]
  block(m.concrete, B, -1.05, 2.55, -12.6, -1.4, 16.35, 18.1)
  if (det) for (let i = 0; i < 6; i++) block(m.concrete, B, -0.9, 2.4, -4.0 - 1.35 * i, -3.75 - 1.35 * i, 16.12, 16.4)
}

const COLOURS: Record<keyof M, MaterialSpec> = {
  white: finish('tower-white', 0xeeedea),
  concrete: finish('concrete', 0xb4b1ab),
  steel: finish('steel-dark', 0x59616b),
  brick: finish('brick', 0x9c5a4c),
  blue: finish('faded-blue', 0x9fb6cb),
  window: { name: 'window', color: 0x64798a, roughness: 0.35 },
}

/** Closes, checks the budget and writes models/<id>.glb or its detail file. */
export async function write(id: string, name: string, anchor: [number, number], bearing: number, parts: { part: Part; material: MaterialSpec }[], det: boolean) {
  const maxB = det ? 1_500_000 : 250_000, maxT = det ? 40_000 : 8_000
  const used = parts.filter((x) => x.part.triangles > 0)
  if (!process.env.FAST) closed(used, maxB)
  const triangles = used.reduce((s, x) => s + x.part.triangles, 0)
  const height = Math.max(...used.map((x) => { let h = 0; for (let i = 1; i < x.part.pos.length; i += 3) h = Math.max(h, x.part.pos[i]); return h }))
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor, bearing, height })
  if (triangles > maxT || glb.length > maxB) throw new Error(`${id}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${height.toFixed(2)} m high`)
}

if (import.meta.main) for (const det of process.env.ONLY ? [process.env.ONLY === 'detail'] : [false, true]) {
  const m: M = { white: new Part(), concrete: new Part(), steel: new Part(), brick: new Part(), blue: new Part(), window: new Part() }
  tower(m, det); exchange(m, det)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += SUNK
  await write('sylt-fernmeldeturm', 'Fernmeldeturm Westerland', [54.9110189, 8.3069517], 0, (Object.keys(m) as (keyof M)[]).map((k) => ({ part: m[k], material: COLOURS[k] })), det)
}
