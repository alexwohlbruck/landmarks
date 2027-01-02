/**
 * Neues Kurzentrum, Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-kurzentrum.ts   (ONLY=low|detail, FAST=1 skips the closing step)
 *
 * The three white apartment blocks of 1966-69 behind the promenade, 14 storeys
 * and twice 8 to 10, on one base of shops: balcony rows between fins, gathered into white
 * frames with an open dark storey between them, hexagon reliefs on the balcony
 * fronts, brick fields and stacked balconies on the angled ends, a roof storey
 * under slanted dark hoods, pierced stair screens on the street side.
 *
 * One model: the podium (OSM way 368524944) carries the tall and the south block
 * and runs on through a glass pavilion into the north block (Hotel Roth and
 * Wuenschmann, ways 187988126 and 705552576), all above ground. The turquoise-
 * roofed office house beside it (way 187988123) is a building of its own.
 *
 * Frame: bearing 13.3, along the blocks; heights are authored in metres above sea
 * level and lowered by Z0. The streets lie at 8 to 8.5 m, the terrace at 12; the
 * map's terrain has a pit under the base, and y = 0 is 0.3 m under that (6.1 m).
 *
 * Sources
 * - Surface model bDOM20 (2024), terrain DGM1, LoD2, aerial: (c) GeoBasis-DE/
 *   LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - Outlines, levels: OSM (ODbL). The survey lies up to 2 m west of OSM; it is followed here.
 * - Years, three blocks: https://de.wikipedia.org/wiki/Westerland. No architect found.
 * - Photos, https://commons.wikimedia.org/wiki/File:...
 *   Luftaufnahmen_Nordseekueste_2012-05-by-RaBoe-162.jpg, Ra Boe / Wikipedia, CC BY-SA 3.0 de (west)
 *   Aerial_photograph_8135_DxO.jpg, Walter Rademacher, CC BY-SA 3.0 (west and south, 2012)
 *   Neues_Kurzentrum_Westerland_vom_Strand_au.jpg, Sebastian Martin Dicke, CC BY-SA 4.0 (south, 2015)
 *   Sylt_26.08.2013_10-40-56.JPG, Dirk Ingo Franke, CC BY 3.0 (north and east)
 *   Strandstrasse_Westerland_2015_W.jpg, Hans G. Oberlack, CC BY-SA 4.0 (north block, pavilion)
 *   Westerland_Friederichstrasse.jpg, Magnus Manske, CC BY-SA 3.0 (south block, street front)
 *   Sonnige_Friedrichstrasse.JPG, Woozifi, public domain (street front, 2005)
 *
 * Measured (surface model, LoD2): plan, all roof and terrace heights, end
 *   bulges, stair towers, podium edge. Measured on rectified photos: bays of the
 *   west fronts, storeys (2.61 m), frames, end walls of the tall block, south end
 *   of the south block, north end of the north block.
 * Estimated: balcony depth (1.5 m), hoods' section, bays of the east fronts, roof plant.
 * Invented: the east front of the south block (repeats its west front), the ends of
 *   the two lower blocks towards the car park, the street storeys on the east side.
 * Simplified: two wide hexagons for three or four; the base's shopfronts are even.
 * Left out: lettering, awnings, sunshades, terrace furniture, tenants' small aerials.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { bar, block, face, solid, write, type Wall, type XY } from './sylt-fernmeldeturm'

type M = Record<'white' | 'ochre' | 'brick' | 'grey' | 'dark' | 'window', Part>
/** Storey height, balcony depth, and the height above sea level that is y = 0. */
const P = 2.61, D = 1.5, Z0 = 6.1
const sum = (l: number[]) => l.reduce((a, b) => a + b, 0)
const cuts = (l: number[]) => l.reduce<number[]>((a, b) => [...a, a[a.length - 1] + b], [0])
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const outOf = (W: Wall) => sub(W(0, 1, 0), W(0, 0, 0))

/** Extrudes a polyline of (out, up) points along a wall; `n` gives each piece's outside. */
function run(p: Part, W: Wall, a0: number, a1: number, pts: XY[], n: XY[]) {
  n.forEach(([d, z], i) => {
    const [A, B] = [pts[i], pts[i + 1]]
    face(p, [W(a0, ...A), W(a1, ...A), W(a1, ...B), W(a0, ...B)], sub(W(0, d, z), W(0, 0, 0)))
  })
}
/** Triangles of a simple polygon, by clipping ears. */
function ears(q: XY[]): [XY, XY, XY][] {
  const area = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const turn = q.reduce((s, a, i) => s + a[0] * q[(i + 1) % q.length][1] - a[1] * q[(i + 1) % q.length][0], 0)
  const l = turn > 0 ? [...q] : [...q].reverse(), out: [XY, XY, XY][] = []
  while (l.length > 3) {
    const n = l.length, i = l.findIndex((b, k) => {
      const a = l[(k + n - 1) % n], c = l[(k + 1) % n]
      return area(a, b, c) > 1e-9 && !l.some((x) => x !== a && x !== b && x !== c && area(a, b, x) >= 0 && area(b, c, x) >= 0 && area(c, a, x) >= 0)
    })
    if (i < 0) throw new Error('polygon crosses itself')
    out.push([l[(i + n - 1) % n], l[i], l[(i + 1) % n]]); l.splice(i, 1)
  }
  return [...out, [l[0], l[1], l[2]]]
}
const lid = (p: Part, q: XY[], z: number) => { for (const t of ears(q)) face(p, t.map(([x, y]): V3 => [x, y, z]), [0, 0, 1]) }
/** The wall from A to B of an outline that runs counter-clockwise: a along, d out. */
const edge = (A: XY, B: XY): Wall => {
  const l = Math.hypot(B[0] - A[0], B[1] - A[1]), t = [(B[0] - A[0]) / l, (B[1] - A[1]) / l]
  return (a, d, z) => [A[0] + a * t[0] + d * t[1], A[1] + a * t[1] - d * t[0], z]
}
/** An upright whose ends are buried: front and two sides. A ledge: front, top and underside. */
function post(p: Part, W: Wall, a0: number, a1: number, d0: number, d1: number, z0: number, z1: number) {
  const o = W(0, 0, 0), n = (a: number, d: number, z = 0) => sub(W(a, d, z), o), q = (a: number, d: number, b: number, e: number, m: V3) => face(p, [W(a, d, z0), W(b, e, z0), W(b, e, z1), W(a, d, z1)], m)
  q(a0, d1, a1, d1, n(0, 1)); q(a0, d0, a0, d1, n(-1, 0)); q(a1, d0, a1, d1, n(1, 0))
}
const ledge = (p: Part, W: Wall, a0: number, a1: number, d0: number, d1: number, z0: number, z1: number) => run(p, W, a0, a1, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], [[0, -1], [1, 0], [0, 1]])
const FREE: Wall = (a, d, z) => [a, d, z]

/** A balcony on an end wall: the front follows `o` (along, out), the back stands at `back`. */
function tray(m: M, W: Wall, o: XY[], back: number, top: number, det: boolean, h = 0.9) {
  if (!det) {
    o.slice(1).forEach((B, i) => {
      const A = o[i], n = sub(W(-(B[1] - A[1]), B[0] - A[0], 0), W(0, 0, 0))
      face(m.white, [W(...A, top - h), W(...B, top - h), W(...B, top), W(...A, top)], n)
      for (const [z, u] of [[top, 1], [top - h, -1]]) face(m.white, [W(A[0], back, z), W(B[0], back, z), W(...B, z), W(...A, z)], [0, 0, u])
    })
    for (const [[a, d], x] of [[o[0], -1], [o[o.length - 1], 1]] as [XY, number][]) if (d - back > 0.2) face(m.white, [W(a, back, top - h), W(a, d, top - h), W(a, d, top), W(a, back, top)], sub(W(x, 0, 0), W(0, 0, 0)))
    return
  }
  const t = 0.14, floor = top - h + 0.16, n = o.length - 1, inn = o.map(([a, d]): XY => [a, d - t])
  for (let i = 0; i < n; i++) {
    const A = o[i], B = o[i + 1], C = inn[i], E = inn[i + 1]
    const nn = sub(W(-(B[1] - A[1]), B[0] - A[0], 0), W(0, 0, 0)), back2 = sub([0, 0, 0], nn)
    face(m.white, [W(...A, top - h), W(...B, top - h), W(...B, top), W(...A, top)], nn)
    face(m.white, [W(...C, floor), W(...E, floor), W(...E, top), W(...C, top)], back2)
    face(m.white, [W(...A, top), W(...B, top), W(...E, top), W(...C, top)], [0, 0, 1])
    face(m.white, [W(A[0], back, top - h), W(B[0], back, top - h), W(...B, top - h), W(...A, top - h)], [0, 0, -1])
    face(m.white, [W(A[0], back, floor), W(B[0], back, floor), W(...E, floor), W(...C, floor)], [0, 0, 1])
    const rail = (x: XY, o: number, z: number) => W(x[0], x[1] - o, top + z)
    face(m.dark, [rail(A, 0.04, 0.12), rail(B, 0.04, 0.12), rail(B, 0.04, 0.18), rail(A, 0.04, 0.18)], nn); face(m.dark, [rail(A, 0.1, 0.12), rail(B, 0.1, 0.12), rail(B, 0.1, 0.18), rail(A, 0.1, 0.18)], back2)
    for (const [z, u] of [[0.18, 1], [0.12, -1]]) face(m.dark, [rail(A, 0.04, z), rail(B, 0.04, z), rail(B, 0.1, z), rail(A, 0.1, z)], [0, 0, u])
  }
  for (const [[a, d], s] of [[o[0], 1], [o[n], -1]] as [XY, number][]) if (d - back > 0.2) {
    const n = sub(W(s, 0, 0), W(0, 0, 0)), q = (x: number, y0: number, y1: number, v: V3) => face(m.white, [W(x, back, y0), W(x, d - 0.01, y0), W(x, d - 0.01, y1), W(x, back, y1)], v)
    face(m.white, [W(a, back, top - h), W(a, d, top - h), W(a, d, top), W(a, back, top)], sub([0, 0, 0], n)); q(a + s * t, floor, top, n); face(m.white, [W(a, back, top), W(a + s * t, back, top), W(a + s * t, d - 0.01, top), W(a, d - 0.01, top)], [0, 0, 1])
  }
  for (const [a, d] of [[o[0][0] + 0.07, o[0][1]], [o[n][0] - 0.07, o[n][1]]]) post(m.dark, W, a - 0.025, a + 0.025, d - 0.095, d - 0.045, top - 0.03, top + 0.16)
}
/** A strip of doors behind balconies: frames and glass run the whole height, the balconies cut them into storeys. */
function strip(m: M, W: Wall, a0: number, a1: number, d: number, z0: number, z1: number, heads: number[], det: boolean) {
  if (!det) return post(m.window, W, a0, a1, d - 0.02, d + 0.1, z0, z1)
  post(m.dark, W, a0, a0 + 0.12, d - 0.02, d + 0.12, z0, z1); post(m.dark, W, a1 - 0.12, a1, d - 0.02, d + 0.12, z0, z1)
  face(m.window, [W(a0 + 0.1, d + 0.05, z0), W(a1 - 0.1, d + 0.05, z0), W(a1 - 0.1, d + 0.05, z1), W(a0 + 0.1, d + 0.05, z1)], outOf(W))
  for (const z of heads) ledge(m.white, W, a0 - 0.02, a1 + 0.02, d - 0.02, d + 0.16, z - 0.35, z)
  if (a1 - a0 > 1.3) post(m.dark, W, (a0 + a1) / 2 - 0.05, (a0 + a1) / 2 + 0.05, d + 0.03, d + 0.1, z0, z1)
}
/** A ribbon of glass in a raised frame. */
function ribbon(m: M, frame: Part, W: Wall, a0: number, a1: number, z0: number, z1: number, step: number, det: boolean, d = 0, sill = 0) {
  if (!det) return a1 - a0 > 3 ? ledge(m.window, W, a0, a1, d - 0.02, d + 0.1, z0, z1) : post(m.window, W, a0, a1, d - 0.02, d + 0.1, z0, z1)
  const f = 0.12, G = d + 0.05, O = d + 0.17
  face(m.window, [W(a0, G, z0), W(a1, G, z0), W(a1, G, z1), W(a0, G, z1)], outOf(W))
  const b = (x0: number, x1: number, y0: number, y1: number) => block(frame, W, x0, x1, d - 0.02, O, y0, y1, true)
  b(a0 - f, a0, z0 - f, z1 + f); b(a1, a1 + f, z0 - f, z1 + f); ledge(frame, W, a0, a1, d - 0.02, O, z0 - f, z0); ledge(frame, W, a0, a1, d - 0.02, O, z1, z1 + f)
  const n = Math.max(1, Math.round((a1 - a0) / step))
  for (let i = 1; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n; post(frame, W, a - 0.05, a + 0.05, G - 0.02, O - 0.03, z0, z1) }
  if (sill) ledge(frame, W, a0, a1, G - 0.02, O - 0.05, z0 + sill - 0.05, z0 + sill + 0.05)
}

type Bay = { w: number; kind?: 'lattice'; back?: 'ochre' }
type Side = { bays: Bay[]; box: XY; hex: boolean; skip?: XY[] }
type Levels = { T: number; low: number; g: XY[]; tops: number[] }
type End = (W: Wall, z: Levels) => void
type Slab = { u: XY; v: XY; roof: number; groups: XY[]; west: Side; east: Side; south: End; north: End }
/** Rim of the roof terrace, foot of the frames, the white frames and every balcony's top. */
const levels = (s: Slab): Levels => {
  const T = s.roof - 2.3, [i, k] = s.groups[s.groups.length - 1], n = i + k
  return { T, low: T - n * P - 0.9, g: s.groups.map(([a, b]): XY => [T - (a + b) * P - 0.9, T - a * P]), tops: Array.from({ length: n + 1 }, (_, j) => T - j * P) }
}

/** One long side: balconies between fins, set in white frames of several storeys with an open dark storey between. */
function side(m: M, W: Wall, L: number, S: Side, s: Slab, det: boolean) {
  const { T, low, g, tops } = levels(s), x = cuts(S.bays.map((b) => b.w)), top = s.roof, last = x.length - 1
  const free = (a: number) => !(S.skip ?? []).some(([p, q]) => a > p && a < q)
  face(m.window, [W(0.35, -D, low), W(L - 0.35, -D, low), W(L - 0.35, -D, T - 0.9), W(0.35, -D, T - 0.9)], outOf(W))
  for (const [i0, n] of s.groups) {
    const zt = T - i0 * P, zb = T - (i0 + n) * P - 0.9
    x.forEach((a, i) => {
      if (!free(a) || (!det && i && i !== last && i % 3)) return
      const w = i === Math.floor(x.length / 2) && L > 60 ? 0.15 : 0.07
      const [p, q] = i === 0 ? [0, 0.3] : i === last ? [L - 0.3, L] : [a - w, a + w]
      post(m.white, W, p, q, -D - 0.02, 0.1, zb, zt); if (det || !i || i === last) run(m.white, W, p, q, [[0, zb], [0.1, zb]], [[0, -1]])
      run(m.white, W, p, q, [[0.1, zt], [-D, zt]], [[0, 1]])
    })
    for (let k = 0; k <= n; k++) {
      const z = zt - k * P, h = k ? 0.9 : 1.15, fl = z - h + 0.16
      if (!det) { run(m.white, W, 0.05, L - 0.05, [[-D, z - h], [0, z - h], [0, z], [-D, fl]], [[0, -1], [1, 0], [0, 1]]); continue }
      run(m.white, W, 0.05, L - 0.05, [[-D, z - h], [0, z - h], [0, z], [-0.15, z], [-0.15, fl], [-D - 0.4, fl]], [[0, -1], [1, 0], [0, 1], [-1, 0], [0, 1]])
      if (!k) continue
      // hexagons on the balcony fronts to the sea, as shallow hipped fields
      S.bays.forEach((b, i) => {
        if (!S.hex) return
        const a0 = x[i] + 0.15, a1 = x[i + 1] - 0.15, c = z - 0.45, N = Math.max(2, Math.round(b.w / 2.1)), w = (a1 - a0) / N, e = 0.34, g = 0.31
        for (let j = 0; j < N; j++) {
          const l = a0 + j * w + 0.04, r = l + w - 0.08, A = W(l + e, 0.11, c), B = W(r - e, 0.11, c)
          for (const t of [-1, 1]) {
            const C = W(l + e, 0, c + t * g), E = W(r - e, 0, c + t * g), n = sub(W(0, 1, t * 0.3), W(0, 0, 0))
            face(m.white, [C, E, B, A], n); face(m.white, [W(l, 0, c), C, A], n); face(m.white, [W(r, 0, c), E, B], n)
          }
        }
      })
      run(m.dark, W, 0.2, L - 0.2, [[-0.09, z + 0.12], [-0.03, z + 0.12], [-0.03, z + 0.18], [-0.09, z + 0.18]], [[0, -1], [1, 0], [0, 1]])
    }
  }
  // the wall behind: a pier beside each window, mullions, heads
  S.bays.forEach((b, i) => {
    const a = x[i], e = x[i + 1]
    if (!free((a + e) / 2)) return
    if (b.kind) { // stairs: a pierced screen flush with the front
      for (const [zb, zt] of g) screen(m, W, a + 0.5, e - 0.5, zb + 0.35, zt - 0.35, det, () => block(m.white, W, a, e, -0.3, 0.04, zb, zt, true))
      return
    }
    const w = b.w * 0.17
    if (!det) return
    post(b.back ? m.ochre : m.grey, W, e - w, Math.min(e, L - 0.4), -D - 0.02, -D + 0.2, low, T - 0.95)
    const g0 = a + 0.1, g1 = e - w, n = S.hex && b.w > 4.6 ? 3 : 2
    for (let j = 1; j < n; j++) { const c = g0 + ((g1 - g0) * j) / n; post(m.dark, W, c - 0.05, c + 0.05, -D - 0.02, -D + 0.09, low, T - 0.95) }
  })
  // the open storeys are dark behind
  for (let j = 1; j < g.length; j++) {
    if (!det) block(m.dark, W, 0.4, L - 0.4, -D - 0.02, -D + 0.16, g[j][1] - 0.3, g[j - 1][0] + 0.1)
    else if (S.hex) S.bays.forEach((b, i) => post(m.dark, W, x[i + 1] - b.w * 0.17 - 0.06, Math.min(x[i + 1] + 0.03, L - 0.37), -D, -D + 0.28, g[j][1] - 0.5, g[j - 1][0] + 0.1))
  }
  if (det) {
    for (let j = 1; j < g.length; j++) block(m.dark, W, 0.33, L - 0.33, -D - 0.02, -D + 0.36, g[j][1] + 0.75, g[j - 1][0] + 0.1, true)
    for (const z of tops.slice(0, -1)) ledge(m.dark, W, 0.33, L - 0.33, -D - 0.02, -D + 0.12, z - 1.35, z - 0.88)
    // thin posts in the open storeys
    for (let j = 1; j < g.length; j++) x.slice(1, -1).forEach((a) => free(a) && block(m.white, W, a - 0.05, a + 0.05, -0.2, -0.1, g[j][1] - 0.02, g[j - 1][0] + 0.02, true))
  }
  // roof storey: glass under slanted hoods, white boxes at both ends
  const f = T - 1, i0 = S.box[0], i1 = last - S.box[1], c0 = x[i0], c1 = x[i1]
  run(m.window, W, 0.9, L - 0.9, [[-2.4, f], [-2.4, top - 0.2]], [[1, 0]])
  for (const [a, e, p, q] of [[1.03, c0, 0, i0], [c1, L - 1.03, i1, last]]) {
    block(m.white, W, a, e, -2.6, -0.7, top - 0.42, top + 0.13)
    for (let i = p; i <= q; i += det ? 1 : q - p) { const c = Math.min(Math.max(x[i], a + 0.12), e - 0.12); post(m.white, W, c - 0.12, c + 0.12, -2.5, -0.72, f - 0.05, top - 0.4) }
  }
  const cut = (a: number) => [W(a, -2.6, top - 0.28), W(a, -2.6, top + 0.02), W(a, -1.75, top + 0.02), W(a, -0.6, top - 0.75), W(a, -0.75, top - 0.92)]
  if (det) for (let i = i0; i < i1; i++) solid(m.dark, cut(x[i] + (i === i0 ? 0.02 : 0.2)), cut(x[i + 1] - (i === i1 - 1 ? 0.02 : 0.2)))
  else solid(m.dark, cut(c0 + 0.02), cut(c1 - 0.02))
  for (let i = i0 + 1; i < i1; i += det ? 1 : 4) {
    if (!det) { post(m.white, W, x[i] - 0.1, x[i] + 0.1, -2.5, -1.2, f - 0.05, top - 0.5); continue }
    const q = (o: number) => [W(o, -2.5, f - 0.05), W(o, -0.3, f - 0.05), W(o, -1.15, top - 0.8), W(o, -1.75, top - 0.35), W(o, -2.5, top - 0.35)]
    solid(m.white, q(x[i] - 0.08), q(x[i] + 0.08))
  }
}
/** A stair's pierced screen. */
function screen(m: M, W: Wall, a: number, e: number, z0: number, z1: number, det: boolean, wall: () => void) {
  wall()
  block(m.dark, W, a, e, 0, 0.07, z0, z1, true)
  if (!det) return
  const nx = 4, nz = Math.round((z1 - z0) / 1.3)
  for (let j = 0; j <= nx; j++) { const c = a + ((e - a) * j) / nx; post(m.white, W, c - 0.09, c + 0.09, 0, 0.17, z0 - 0.05, z1 + 0.05) }
  for (let j = 0; j <= nz; j++) { const c = z0 + ((z1 - z0) * j) / nz; ledge(m.white, W, a - 0.05, e + 0.05, 0, 0.14, c - 0.09, c + 0.09) }
}

function slab(m: M, s: Slab, det: boolean) {
  const [u0, u1] = s.u, [v0, v1] = s.v, L = v1 - v0, z = levels(s), { T, low } = z, top = s.roof, w = u1 - u0
  side(m, (a, d, h) => [u0 - d, v1 - a, h], L, s.west, s, det); side(m, (a, d, h) => [u1 + d, v1 - a, h], L, s.east, s, det)
  lid(m.dark, [[u0 + 0.1, v0], [u1 - 0.1, v0], [u1 - 0.1, v1], [u0 + 0.1, v1]], T - 1.08)
  block(m.dark, FREE, u0 + 1.7, u1 - 1.7, v0 + 0.95, v1 - 0.95, top - 0.3, top + 0.05)
  const ends: [Wall, End][] = [[(a, d, h) => [u0 + a, v0 - d, h], s.south], [(a, d, h) => [u1 - a, v1 + d, h], s.north]]
  for (const [W, f] of ends) {
    // the dark wall that shows in the open storeys; the roof storey stands 1 m back
    block(m.dark, W, 0.08, w - 0.08, -0.7, -0.3, low + 0.05, T - 0.5)
    block(m.white, W, 0.72, w - 0.72, -1.25, -1, T - 1.05, top + 0.13)
    f(W, z)
  }
}
type Plate = { p: Part; a0: number; a1: number; top: number }
/** An end wall's field in a white frame, `d0` to `d1` out, with a coloured plate on it. */
function field(m: M, W: Wall, a0: number, a1: number, d0: number, d1: number, zb: number, zt: number, plates: Plate[] = []) {
  const at = (a: number) => d0 + ((d1 - d0) * (a - a0)) / (a1 - a0)
  const q = (x0: number, x1: number, o: (a: number) => number, y0: number, y1: number) => [W(x0, o(x0), y0), W(x1, o(x1), y0), W(x1, o(x1), y1), W(x0, o(x0), y1)]
  solid(m.white, q(a0, a1, () => -0.35, zb, zt), q(a0, a1, at, zb, zt), true)
  for (const p of plates) solid(p.p, q(p.a0, p.a1, (a) => at(a) - 0.02, zb + 0.28, zt - p.top), q(p.a0, p.a1, (a) => at(a) + 0.07, zb + 0.28, zt - p.top), true)
}
const headsOf = (z: Levels, det: boolean) => (det ? z.tops.slice(0, -1).map((h) => h - 0.88) : [])

// ------------------------------------------------------------------ the tall block
const bays = (...l: number[]): Bay[] => l.map((w) => ({ w }))
const och = (...l: number[]): Bay[] => l.map((w) => ({ w, back: 'ochre' }))
const fit = (L: number, b: Bay[]) => { const k = L / sum(b.map((x) => x.w)); return b.map((x) => ({ ...x, w: x.w * k })) }
const LATTICE: Bay = { w: 4.3, kind: 'lattice' }

function tall(m: M, det: boolean) {
  const L = 73.3, end = (seg: number[], col: Part, rib: XY): End => (W, z) => {
    const x = cuts(seg), k = 0.2, c = x[2], s = x[3] - c
    z.g.forEach(([zb, zt], i) => {
      const top = i ? 0.35 : 1.15
      field(m, W, 0, c, 0, c * k, zb, zt, [{ p: col, a0: x[1], a1: c - 0.1, top }])
      field(m, W, x[3], x[5], 0, 0, zb, zt, [{ p: col, a0: x[3] + 0.1, a1: x[4], top }])
    })
    block(m.grey, W, c + 0.03, x[3] - 0.03, -0.4, -0.06, z.low + 0.1, z.T - 0.3)
    block(m.white, W, c, x[3], -0.35, 0.9, z.T - 1.15, z.T)
    for (const h of z.tops.slice(1)) tray(m, W, [[c, c * k], [x[3], x[3] * k]], -0.08, h, det)
    for (const [a, b] of [[0.03, 0.19], [0.29, 0.46], [0.56, 0.75], [0.83, 0.95]]) strip(m, W, c + a * s, c + b * s, -0.06, z.low + 0.1, z.T - 1.2, [], det)
    for (const h of headsOf(z, det)) ledge(m.white, W, c, x[3], -0.08, 0.1, h - 0.35, h)
    block(m.white, W, c + s / 2, c + s / 2 + 0.14, -0.08, 1.4, z.low + 0.1, z.T - 1)
    ribbon(m, m.white, W, rib[0], rib[1], z.T + 0.35, 53.35, 1.7, det, -1)
  }
  slab(m, {
    u: [-23, -2.9], v: [-29, 44.3], roof: 54, groups: [[0, 6], [7, 3], [11, 2]],
    west: { bays: fit(L, bays(5.2, 3.1, 5.2, 3.1, 3, 5.2, 4.2, 4.1, 4, 4.2, 4.1, 4.2, 5, 3.1, 3.05, 5.15, 3, 5.1)), box: [2, 2], hex: true },
    east: { bays: fit(L, [...och(4.8, 4.8, 4.8), LATTICE, ...bays(5.2, 5.2, 5.2, 5.2, 5.2, 5.2, 5.2), LATTICE, ...och(4.8, 4.8, 4.8)]), box: [2, 2], hex: false },
    south: end([1.7, 5.3, 9, 2.4, 1.7], m.brick, [7.9, 13.1]), north: end([1.7, 5.1, 7.2, 4.5, 1.6], m.ochre, [7, 12.2]),
  }, det)
  // on the roof: lift houses, tanks, masts and dishes
  block(m.dark, FREE, -9.6, -4.6, -14.2, -7.6, 53.9, 55.6); block(m.dark, FREE, -9.8, -5, 26, 31.5, 53.9, 57.3); block(m.grey, FREE, -11.6, -5.2, 21.5, 25.6, 53.9, 55.1)
  if (!det) return
  for (const [x, y, h] of [[-9.4, 31, 60.5], [-5.4, 26.4, 60], [-7.4, 28.8, 61.5], [-9.2, -13.8, 58.6], [-5, -8, 59.5], [-7.2, 22, 57.6]]) bar(m.grey, [x, y, 55], [x, y, h], 0.12, 0.12, [0, 1, 0])
  for (const [x, y, z] of [[-9.4, 31.35, 58.6], [-9.4, 31.35, 59.9], [-5.4, 26.75, 59.2], [-9.2, -14.15, 57]]) {
    const o = (d: number, r: number) => Array.from({ length: 8 }, (_, i): V3 => [x + r * Math.cos((i * Math.PI) / 4), y + d, z + r * Math.sin((i * Math.PI) / 4)])
    solid(m.white, o(-0.35, 0.3), o(0.2, 0.6))
  }
  for (let i = 0; i < 5; i++) block(m.grey, FREE, -13.2, -12.2, -26 + 11 * i, -23.4 + 11 * i, 53.95, 54.6)
}

// ------------------------------------------------------------- the two lower blocks
/** The end towards the car park: a stack of balconies between ochre fields. */
const inner = (m: M, det: boolean): End => (W, z) => {
  z.g.forEach(([zb, zt], i) => {
    const top = i ? 0.35 : 1.15
    field(m, W, 0, 7, 0, 0, zb, zt, [{ p: m.ochre, a0: 1.6, a1: 6.9, top }]); field(m, W, 13.5, 20.3, 0, 0, zb, zt, [{ p: m.ochre, a0: 13.6, a1: 18.7, top }])
  })
  block(m.grey, W, 7.03, 13.47, -0.4, -0.06, z.low + 0.1, z.T - 0.3); block(m.white, W, 7, 13.5, -0.35, 0.3, z.T - 1.15, z.T)
  for (const h of z.tops.slice(1)) tray(m, W, [[7, 1.3], [13.5, 1.3]], -0.08, h, det)
  for (const [a, b] of [[7.5, 9.6], [10.9, 13]]) strip(m, W, a, b, -0.06, z.low + 0.1, z.T - 1.2, [], det)
  for (const h of headsOf(z, det)) ledge(m.white, W, 7, 13.5, -0.08, 0.1, h - 0.35, h)
  ribbon(m, m.white, W, 6.5, 13.8, z.T + 0.35, z.T + 1.65, 1.8, det, -1)
}
function south(m: M, det: boolean) {
  const b = fit(48.3, bays(3.1, 4.5, 2.85, 5, 4.4, 3.85, 4.3, 4.05, 4.8, 3.05, 3.15, 5.3))
  slab(m, {
    u: [10.8, 31.1], v: [-68.9, -20.6], roof: 37.9, groups: [[0, 4], [5, 2]],
    west: { bays: b, box: [2, 2], hex: true }, east: { bays: b, box: [2, 2], hex: false }, north: inner(m, det),
    south: (W, z) => {
      z.g.forEach(([zb, zt], i) => {
        const top = i ? 0.35 : 1.15
        field(m, W, 0, 20.3, 0, 0, zb, zt, [{ p: m.ochre, a0: 1.6, a1: 6.6, top }, { p: m.ochre, a0: 13.1, a1: 18.6, top }])
      })
      // the middle is white through every storey
      block(m.white, W, 6.55, 13.15, -0.35, 0.12, z.low, z.T - 0.2)
      for (const h of z.tops.slice(1)) {
        tray(m, W, [[2.6, 0.35], [5.6, 1.8], [6.5, 0.9]], -0.02, h, det); tray(m, W, [[13.2, 0.9], [16.2, 1.8], [17.2, 0.6]], -0.02, h, det)
        ribbon(m, m.white, W, 7.3, det ? 11.3 : 12.7, h + 0.08, h + 1.38, 1.35, det, 0.12); if (det) ribbon(m, m.white, W, 11.75, 12.9, h + 0.08, h + 1.38, 0.6, det, 0.12)
      }
      for (const a of [3.2, 14]) {
        strip(m, W, a, a + 2.6, 0.07, z.low + 0.1, z.T - 1.2, headsOf(z, det), det)
        const r = (h: number) => [W(a - 0.6, -0.02, h), W(a + 3.3, -0.02, h), W(a + 2.4, 1.9, h)]
        solid(m.white, r(z.T - 1.05), r(z.T - 0.85))
      }
      for (const [a, e, st] of [[3.6, 6.6, 1.5], [7.3, 8.9, 0.8], [9.7, 17.6, 1.9]]) ribbon(m, m.white, W, a, e, z.T + 0.25, z.T + 1.75, st, det, -1)
    },
  }, det)
  block(m.dark, FREE, 23, 28.4, -46.4, -41, 37.8, 39.3)
  if (det) for (let i = 0; i < 5; i++) for (const u of [16, 20.6]) block(m.grey, FREE, u, u + 1.4, -66 + 9 * i, -63.6 + 9 * i, 37.9, 38.4)
}
function north(m: M, det: boolean) {
  const L = 49.2
  slab(m, {
    u: [12.8, 33.1], v: [40, 89.2], roof: 39.3, groups: [[0, 6], [7, 2]],
    west: { bays: fit(L, bays(4.25, 4.2, 4.25, 4.1, 5.25, 3.25, 3.1, 5.2, 4.2, 4.25, 3.2, 5.2)), box: [3, 2], hex: true },
    // two stair towers stand before this side
    east: { bays: bays(4.2, 4.2, 4.6, 4.45, 4.45, 4.45, 4.45, 4.6, 4.8, 4.5, 4.5), box: [2, 2], hex: false, skip: [[8.45, 12.95], [35.45, 40.15]] },
    south: inner(m, det),
    north: (W, z) => {
      const pk = 9, o = (a: number) => (a < pk ? 0.3 + (1.8 * (a - 1.6)) / (pk - 1.6) : 2.1 - (1.8 * (a - pk)) / (18.6 - pk))
      for (const [zb, zt] of z.g) { block(m.white, W, 0, 1.6, -0.35, 0.35, zb, zt); block(m.white, W, 18.6, 20.3, -0.35, 0.35, zb, zt) }
      block(m.grey, W, 1.55, 18.65, -0.6, 0, z.low + 0.12, z.T - 0.2)
      const q = (h: number) => ([[6.4, -0.02], [6.4, o(6.4) - 0.16], [pk, o(pk) - 0.16], [12.4, o(12.4) - 0.16], [12.4, -0.02]] as XY[]).map(([a, d]) => W(a, d, h))
      solid(m.grey, q(z.low + 0.12), q(z.T - 0.2))
      for (const h of z.tops) tray(m, W, [[1.6, o(1.6)], [pk, o(pk)], [18.6, o(18.6)]], -0.02, h, det, h === z.T ? 1.15 : 0.9)
      for (const a of [3.3, 14.2]) strip(m, W, a, a + 1.9, 0, z.low + 0.1, z.T - 1.2, headsOf(z, det), det)
      const c: Wall = (a, d, h) => W(pk + a, o(pk) - 0.16 + d - (a * 1.8) / (18.6 - pk), h)
      for (const h of z.tops.slice(1)) ribbon(m, m.dark, c, 0.7, 2.2, h + 0.18, h + 1.28, 0.8, det)
      ribbon(m, m.white, W, 1.2, 6.6, z.T + 0.2, z.T + 1.75, 1.3, det, -1); ribbon(m, m.white, W, 14.6, 19, z.T + 0.2, z.T + 1.75, 1.2, det, -1)
    },
  }, det)
  for (const v of [49.05, 76.25]) screen(m, (a, d, z) => [36.5 + d, v + a, z], 1.2, 3.5, 12.6, 36, det, () => block(m.white, FREE, 31, 36.5, v, v + 4.7, Z0, 37))
  block(m.grey, FREE, 17, 27, 78, 84.5, 39.2, 40.3)
  if (det) for (const [x, y, h] of [[18, 79, 44], [20, 83, 43], [22.5, 80, 45], [25, 83.6, 43.5], [26.4, 79, 44.5], [23.6, 84, 42.6]]) { bar(m.grey, [x, y, 40], [x, y, h], 0.14, 0.14, [0, 1, 0]); block(m.grey, FREE, x - 0.2, x + 0.2, y - 0.2, y + 0.2, h - 2, h - 0.2) }
}

// ----------------------------------------------------------------------- the base
type Style = 'sea' | 'white' | 'street' | 'quiet' | 'court' | 'none'
/** A flat-roofed body over an outline that runs counter-clockwise; each edge has its own front. */
function body(m: M, q: [number, number, Style][], z: number, det: boolean) {
  const xy = q.map(([a, b]): XY => [a, b])
  lid(m.dark, xy, z)
  q.forEach(([a, b, st], i) => {
    const B = xy[(i + 1) % q.length], W = edge([a, b], B), l = Math.hypot(B[0] - a, B[1] - b), rib = (p: Part, a0: number, a1: number, z0: number, z1: number, step: number, sill = 0) => ribbon(m, p, W, a0, a1, z0, z1, step, det, 0, sill)
    face(st === 'white' || st === 'street' ? m.white : m.grey, [W(0, 0, Z0), W(l, 0, Z0), W(l, 0, z), W(0, 0, z)], outOf(W))
    const cap = (h: number, out: number) => {
      if (det) for (const [e, n] of [[-0.05, -1], [l + 0.05, 1]]) face(m.white, [W(e, -0.25, z), W(e, 0, z - h), W(e, out, z - h), W(e, out, z + 0.18), W(e, -0.25, z + 0.18)], sub(W(n, 0, 0), W(0, 0, 0)))
      run(m.white, W, -0.05, l + 0.05, [[0, z - h], [out, z - h], [out, z + 0.18], [-0.25, z + 0.18], [-0.25, z]], [[0, -1], [1, 0], [0, 1], [-1, 0]])
    }
    if (st === 'sea') { cap(1.05, 0.45); rib(m.dark, 0.5, l - 0.5, 12.35, z - 1.25, det ? 1.5 : 4, 0.75) }
    if (st === 'white') { cap(0.4, 0.12); rib(m.dark, l * 0.42, l * 0.86, 11.3, 14.4, det ? 1.1 : 2.2, 1.2) }
    if (st === 'street') {
      cap(0.75, 0.15); rib(m.white, 0.7, l - 0.7, 13.2, 15, det ? 1.7 : 3.4, 0.55)
      block(m.white, W, 0.02, l - 0.02, -0.02, 1.3, 11.85, 12.2); rib(m.dark, 0.6, l - 0.6, a < -20 ? 9.3 : 9, 11.6, det ? 2.4 : 5)
    }
    if (st === 'quiet') { cap(0.35, 0.1); if (l > 6) rib(m.dark, 0.8, l - 0.8, 9.6, Math.min(11.2, z - 0.9), det ? 2.2 : 5) }
    if (st === 'court') { cap(0.35, 0.1); rib(m.dark, 1.2, l - 1.2, 12.95, z - 0.7, det ? 2.4 : 5) }
  })
}
function base(m: M, det: boolean) {
  body(m, [
    [-23.8, -67, 'white'], [-29.3, -86.6, 'street'], [-4, -81.2, 'street'], [8, -78.8, 'street'], [37.4, -72, 'street'], [39.4, -17, 'street'],
    [11.8, -16.3, 'none'], [11.8, -67.3, 'none'], [8.3, -66.8, 'court'], [1.9, -45, 'court'], [-3.4, -30, 'none'], [-3.9, -28, 'none'], [-3.9, 46.3, 'none'], [-20.6, 50, 'none'],
    [-20.6, 57, 'none'], [-31, 57.3, 'sea'], [-34.6, 52, 'sea'], [-36.2, 40, 'sea'], [-32, 23.5, 'sea'], [-37.3, 8.5, 'sea'], [-32, -8, 'sea'], [-36.8, -26, 'sea'], [-24.6, -62, 'sea'],
  ], 16, det)
  // the roofs one storey lower: between the tall and the south block, and north to the pavilion
  body(m, [[-3.95, -31, 'none'], [1.9, -45.2, 'none'], [8.3, -67, 'none'], [12, -67.3, 'none'], [12, -16.2, 'quiet'], [-3.95, -15.2, 'none']], 12.7, det)
  body(m, [[-20.6, 49, 'none'], [-3, 45.2, 'quiet'], [-2.8, 76.4, 'quiet'], [12.9, 76.4, 'none'], [12.9, 88.6, 'quiet'], [-20.6, 89, 'none']], 12.1, det)
  // under the tall block: its street side; under the south one: dark glass on the low roof
  const E: Wall = (a, d, z) => [-3.9 + d, -15 + a, z]
  block(m.dark, FREE, -21.6, -4.2, -28, 43.3, 15.9, 16.95); block(m.grey, E, 0, 59.3, -0.2, 0.02, 15.9, 16.95)
  ribbon(m, m.dark, E, 0.6, 58.6, 9.1, 11.6, det ? 2.4 : 5, det); block(m.white, E, 0, 59.2, -0.02, 0.22, 12.1, 12.7, true); ribbon(m, m.white, E, 0.6, 58.6, 13.5, 15.4, det ? 2.4 : 5, det)
  for (const a of [11.2, 30.4]) { block(m.white, E, a, a + 4.6, -0.02, 2.4, 11.75, 12.05); if (det) for (const c of [a + 0.15, a + 4.3]) block(m.white, E, c, c + 0.15, 2.1, 2.25, Z0, 11.8) }
  block(m.dark, FREE, 11.6, 30.1, -67.9, -21.6, 12.6, 16.5)
  const C: Wall = (a, d, z) => [11.6 - d, -21.6 - a, z]
  ribbon(m, m.dark, C, 1, 24, 13.1, 15.6, det ? 1.6 : 4, det); block(m.grey, C, 25, 45, -0.02, 0.2, 12.6, 16.3, true)
  // the north block stands on the street
  block(m.grey, FREE, 13.6, 32.3, 40.8, 88.4, Z0, 12.69)
  ribbon(m, m.white, (a, d, z) => [13.6 - d, 75.5 - a, z], 1, 33.5, 9.4, 11.6, det ? 1.9 : 5, det); ribbon(m, m.white, (a, d, z) => [13.6 + a, 40.8 - d, z], 1.2, 17.4, 9.4, 11.6, det ? 1.9 : 5, det)
  ribbon(m, m.dark, (a, d, z) => [32.3 - a, 88.4 + d, z], 1, 17.6, 9.2, 11.8, det ? 2.4 : 5, det)
  body(m, [[32.2, 40.2, 'quiet'], [37, 40.2, 'quiet'], [37, 77.3, 'none'], [42.8, 77.3, 'quiet'], [42.8, 88.9, 'quiet'], [32.2, 88.9, 'none']], 11.5, det)
  // the glass pavilion that joins it to the rest
  const pav: XY[] = [[-1, 80], [4, 76.7], [13.3, 76.7], [13.3, 88.3], [4, 88.3], [-1, 85]]
  solid(m.grey, pav.map(([x, y]) => [x, y, 12]), pav.map(([x, y]) => [x, y, 14.6]))
  const out = pav.map(([x, y]): XY => [x < 0 ? x - 0.4 : x, y + (y < 81 ? -0.35 : 0.35)])
  solid(m.white, out.map(([x, y]) => [x, y, 14.35]), out.map(([x, y]) => [x, y, 15.05]))
  solid(m.ochre, pav.map(([x, y]) => [x, y, 14.9]), pav.map(([x, y]) => [x, y, 15.13]))
  for (const i of [5, 0, 1, 3, 4]) { const A = pav[i], B = pav[(i + 1) % 6], l = Math.hypot(B[0] - A[0], B[1] - A[1]); ribbon(m, m.white, edge(A, B), 0.25, l - 0.35, 12.4, 14.15, det ? 1.5 : 2.6, det, 0, 0.8) }
  // the glass canopy over Friedrichstrasse
  const K = edge([-4, -81.2], [8, -78.8])
  block(m.white, K, 1, 11, 4.1, 4.3, 15.3, 15.55); block(m.grey, K, 1.1, 10.9, 0, 4.15, 15.38, 15.46)
  if (det) for (const a of [1, 10.8]) { block(m.white, K, a, a + 0.2, 0, 4.2, 15.3, 15.55); block(m.white, K, a, a + 0.2, 4.1, 4.3, Z0, 15.4) }
  if (det) for (let i = 1; i < 8; i++) block(m.white, K, 1.1 + 1.24 * i - 0.05, 1.1 + 1.24 * i + 0.05, 0, 4.2, 15.35, 15.53)
}

if (import.meta.main) for (const det of process.env.ONLY ? [process.env.ONLY === 'detail'] : [false, true]) {
  const m: M = { white: new Part(), ochre: new Part(), brick: new Part(), grey: new Part(), dark: new Part(), window: new Part() }
  const c = (n: string) => { if (process.env.COUNT) console.log(n, Object.values(m).reduce((s, p) => s + p.triangles, 0)) }
  tall(m, det); c('tall'); south(m, det); c('south'); north(m, det); c('north'); base(m, det); c('base')
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  await write('sylt-kurzentrum', 'Neues Kurzentrum, Westerland', [54.9085, 8.2995], 13.3, [
    { part: m.white, material: finish('panel-white', 0xf1efe9) }, { part: m.ochre, material: finish('brick-ochre', 0xb7965a) }, { part: m.brick, material: finish('brick-red', 0xa5644a) },
    { part: m.grey, material: finish('concrete', 0xc3c0b7) }, { part: m.dark, material: finish('roof-dark', 0x55585c) }, { part: m.window, material: PALETTE.window },
  ], det)
}
