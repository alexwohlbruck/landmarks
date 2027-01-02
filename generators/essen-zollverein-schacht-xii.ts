/**
 * Zeche Zollverein, Schacht XII, Essen: the red double-trestle headframe
 * (Doppelbock, 1930-32, Fritz Schupp and Martin Kremmer) and the shaft hall it
 * stands over. Original procedural geometry, CC0-1.0. Writes the low and the
 * detail model, and exports the Schupp and Kremmer facade helpers used by
 * essen-zollverein-kohlenwaesche.
 *
 * Frame: x across, y along the headframe's long axis (bearing 9.7), metres,
 * y = 0 (height) at 48.8 m a.s.l., about 0.3 m under the lowest map terrain.
 *
 * Measured
 * - Outlines and bearing: OpenStreetMap ways 344127956 (hall), 60098441 (wing),
 *   60099736 (headframe) and its four footings 344127950/51/52/55 (ODbL).
 * - Heights and the upper plan: 1 m surface model DOM and terrain DGM, roof
 *   solids LoD2, orthophoto DOP, Geobasis NRW, dl-de/zero-2-0,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/ : crane platform 55.0
 *   and x +-2.95, y +-10.6; hall 22.6; brick tower 32.9; wing 18.8 / 18.0;
 *   legs at 25 m stand at x +-6, y +-14; court roofs 13-11.5 and 10.5.
 *   The hall ends at y = 7.3 there, not at the outline's 9.1.
 * - Portal outline, knees, girder, wheels (radius 3.45, axles at 47.2 and 38.8),
 *   decks: scaled off photo Z09, a near-level view from the west.
 * - Bracing levels (14.1, 23.7, 31.2, 37.4), window bands and bay lines of the
 *   south front: a pinhole camera fitted to photo MW (mean error 2 px); the east
 *   fronts from Z01 the same way.
 * Published: height 55 m, architects, 1930-32
 *   (https://de.wikipedia.org/wiki/Zeche_Zollverein).
 * Estimated: plate depths (0.95 m), member widths, spoke count, depth of the
 *   stairs and guide frame, the wheels standing on the centre line.
 * Not seen in any photo: the wing's north and court walls (drawn plain, to the
 *   ground; OSM tags the wing min_level 1, but its east front reaches the
 *   ground in Z01), the hall's north wall. The hall's west wall and the wing's
 *   west end touch the Wagenumlauf (way 1527262442), which stays on the map, so
 *   they stop 0.6 m short of it. Winding ropes and the garden walls are left out.
 *
 * Photos (Wikimedia Commons unless noted)
 * - Z01, Z02, Z03, Z06, Z07, Z08, Z09, Z11, Z13: "Essen Zeche Zollverein
 *   Foerdergeruest 01..13", Zairon, CC BY-SA 4.0; the sign is traced from Z02.
 * - "Foerdergeruest der Zeche Zollverein", Manfred Kopka, CC BY-SA 4.0
 * - "Essen (DE), Zeche Zollverein, Schacht XII -- 2022 -- 0001", Anil Oeztas, CC BY-SA 4.0
 * - "Zeche Zollverein - Foerdergeruest Schacht XII" (night), SimpleMinder, CC BY-SA 4.0
 * - MW: https://www.flickr.com/photos/49235015@N00/5277822555 (night), mwin, CC BY-SA 2.0
 * - https://www.flickr.com/photos/43091920@N03/4266097626, orangegelb345, CC BY 2.0
 * - https://www.flickr.com/photos/28577026@N02/38248716714, Allie_Caulfield, CC BY 2.0
 * - https://www.flickr.com/photos/88654826@N00/5263563270, Martin Lopatka, CC BY-SA 2.0
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'

export type P2 = [number, number]

// ---- shared helpers ------------------------------------------------------

const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const unit3 = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A flat convex polygon turned to face `n`. */
export function facet(p: Part, q: V3[], n: V3) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) { const k = cross3(sub3(q[i], q[0]), sub3(q[i + 1], q[0])); c = [c[0] + k[0], c[1] + k[1], c[2] + k[2]] }
  if (Math.hypot(...c) < 1e-7) return
  const r = dot3(c, n) < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < r.length; i++) if (Math.hypot(...cross3(sub3(r[i], r[0]), sub3(r[i + 1], r[0]))) > 1e-7) p.tri(r[0], r[i], r[i + 1])
}

/** Ear-clips a simple polygon (either winding) into triangles, counter-clockwise. */
export function ears(poly: P2[]): [P2, P2, P2][] {
  const area = poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  const q = area < 0 ? [...poly].reverse() : [...poly], out: [P2, P2, P2][] = []
  const cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (q.length > 2) {
    let cut = false
    for (let i = 0; i < q.length; i++) {
      const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length], turn = cr(a, b, c)
      if (turn < -1e-9) continue
      if (turn > 1e-9 && q.some((s) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0)) continue
      if (turn > 1e-9) out.push([a, b, c])
      q.splice(i, 1); cut = true; break
    }
    if (!cut) throw new Error('ears: not a simple polygon')
  }
  return out
}

/** A flat roof or floor at height h. */
export function flat(p: Part, poly: P2[], h: number, up = true) {
  for (const t of ears(poly)) { const [a, b, c] = t.map(([x, y]): V3 => [x, y, h]); if (up) p.tri(a, b, c); else p.tri(a, c, b) }
}

/** A closed straight member from a to b: `w` across, `h` along `up`. */
export function beam(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = [0, 0, 1], ends = true) {
  const d = unit3(sub3(b, a)), s = unit3(cross3(d, up)), u = cross3(s, d)
  const c = (q: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => q[k] + (s[k] * w * i) / 2 + (u[k] * h * j) / 2) as V3
  const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
  for (const [n, i0, j0, i1, j1] of [[s, 1, -1, 1, 1], [neg(s), -1, -1, -1, 1], [u, -1, 1, 1, 1], [neg(u), -1, -1, 1, -1]] as [V3, number, number, number, number][])
    facet(p, [c(a, i0, j0), c(b, i0, j0), c(b, i1, j1), c(a, i1, j1)], n)
  if (!ends) return
  for (const [q, n] of [[a, neg(d)], [b, d]] as [V3, V3][]) facet(p, [c(q, -1, -1), c(q, 1, -1), c(q, 1, 1), c(q, -1, 1)], n)
}

/** An upright box. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  beam(p, [x0, (y0 + y1) / 2, (z0 + z1) / 2], [x1, (y0 + y1) / 2, (z0 + z1) / 2], y1 - y0, z1 - z0)
}

export type FacadeParts = { brick: Part; steel: Part; glass: Part }
export type Ribbon = {
  /** Start and end along the wall, sill and head. */
  s0: number; s1: number; h0: number; h1: number
  /** Upright bars between the ends, and level bars (heights). */
  bars?: number; rails?: number[]
}
export type SteelGrid = {
  /** Upright members (metres along the wall) and level members (heights). */
  v?: number[]; h?: number[]
  /** Ribbon windows. Their edges should lie on the grid's lines or carry their own frame (`frame`). */
  win?: Ribbon[]
  frame?: boolean
  /** Member width and how far it stands proud. */
  w?: number; d?: number
  /** How deep the glass lies. */
  deep?: number
}

/**
 * The Schupp and Kremmer facade: a brick skin between proud red steel members,
 * with steel-framed ribbon windows set back in it. Walks from a to b with the
 * building on its left; every member has closed sides, every window jambs.
 */
export function steelFacade(P: FacadeParts, a: P2, b: P2, h0: number, h1: number, g: SteelGrid = {}, detail = true) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: P2 = [t[1], -t[0]]
  const at = (s: number, d: number, h: number): V3 => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d, h]
  const N: V3 = [n[0], n[1], 0], S: V3 = [t[0], t[1], 0], neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
  const face = (p: Part, s0: number, s1: number, z0: number, z1: number, d = 0) => { if (s1 - s0 > 1e-4 && z1 - z0 > 1e-4) facet(p, [at(s0, d, z0), at(s1, d, z0), at(s1, d, z1), at(s0, d, z1)], N) }
  /** A member standing off the plane d0 to d1; open at the back. */
  const bar = (p: Part, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, along: 'v' | 'h' | 'all') => {
    face(p, s0, s1, z0, z1, d1)
    if (along !== 'h') { facet(p, [at(s0, d0, z0), at(s0, d1, z0), at(s0, d1, z1), at(s0, d0, z1)], neg(S)); facet(p, [at(s1, d0, z0), at(s1, d1, z0), at(s1, d1, z1), at(s1, d0, z1)], S) }
    if (along !== 'v') { facet(p, [at(s0, d0, z0), at(s1, d0, z0), at(s1, d1, z0), at(s0, d1, z0)], [0, 0, -1]); facet(p, [at(s0, d0, z1), at(s1, d0, z1), at(s1, d1, z1), at(s0, d1, z1)], [0, 0, 1]) }
  }
  const win = g.win ?? [], D = g.deep ?? 0.18, w = g.w ?? 0.22, d = g.d ?? 0.09
  // the wall round the windows, in rows between their sills and heads
  const rows = [...new Set([h0, h1, ...win.flatMap((o) => [o.h0, o.h1])])].filter((z) => z >= h0 - 1e-6 && z <= h1 + 1e-6).sort((x, y) => x - y)
  for (let i = 0; i + 1 < rows.length; i++) {
    let s = 0
    for (const o of win.filter((o) => o.h0 <= rows[i] + 1e-6 && o.h1 >= rows[i + 1] - 1e-6).sort((x, y) => x.s0 - y.s0)) { face(P.brick, s, o.s0, rows[i], rows[i + 1]); s = o.s1 }
    face(P.brick, s, l, rows[i], rows[i + 1])
  }
  for (const o of win) {
    face(P.glass, o.s0, o.s1, o.h0, o.h1, -D)
    facet(P.steel, [at(o.s0, 0, o.h0), at(o.s0, -D, o.h0), at(o.s0, -D, o.h1), at(o.s0, 0, o.h1)], S)
    facet(P.steel, [at(o.s1, 0, o.h0), at(o.s1, -D, o.h0), at(o.s1, -D, o.h1), at(o.s1, 0, o.h1)], neg(S))
    facet(P.steel, [at(o.s0, 0, o.h0), at(o.s1, 0, o.h0), at(o.s1, -D, o.h0), at(o.s0, -D, o.h0)], [0, 0, 1])
    facet(P.steel, [at(o.s0, 0, o.h1), at(o.s1, 0, o.h1), at(o.s1, -D, o.h1), at(o.s0, -D, o.h1)], [0, 0, -1])
    const k = o.bars ?? 0, m = detail ? 0.045 : 0.07
    for (let i = 1; i <= k; i++) { const s = o.s0 + ((o.s1 - o.s0) * i) / (k + 1); bar(P.steel, s - m, s + m, o.h0, o.h1, -D, -D + 0.09, 'v') }
    for (const z of o.rails ?? []) bar(P.steel, o.s0, o.s1, z - 0.07, z + 0.07, -D, -D + 0.12, 'h')
    if (g.frame) for (const [s0, s1, z0, z1, k] of [[o.s0 - 0.16, o.s0, o.h0 - 0.16, o.h1 + 0.16, 'all'], [o.s1, o.s1 + 0.16, o.h0 - 0.16, o.h1 + 0.16, 'all'], [o.s0, o.s1, o.h0 - 0.16, o.h0, 'h'], [o.s0, o.s1, o.h1, o.h1 + 0.16, 'h']] as [number, number, number, number, 'all' | 'h'][]) bar(P.steel, s0, s1, z0, z1, 0, 0.07, k)
  }
  // corner posts wrap round the corner, so two walls meet in one solid post
  const v = g.v ?? [], first = v.some((s) => s - w / 2 < 0.02), last = v.some((s) => s + w / 2 > l - 0.02), e = d + 0.03
  for (const z of g.h ?? []) bar(P.steel, 0, l, z - w / 2, z + w / 2, 0, d, first && last ? 'h' : 'all')
  for (const s of v) bar(P.steel, s - w / 2 < 0.02 ? -e : s - w / 2, s + w / 2 > l - 0.02 ? l + e : s + w / 2, h0, h1, 0, e, 'v')
}

/** The path moved outward by d, corners mitred. Building on the left of the walk. */
export function offset(path: P2[], d: number, closed = true): P2[] {
  const out = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  return path.map((p, i) => {
    const n = path.length, prev = i > 0 ? path[i - 1] : closed ? path[n - 1] : null, next = i < n - 1 ? path[i + 1] : closed ? path[0] : null
    const a = prev ? out(prev, p) : null, b = next ? out(p, next) : null
    if (!a || !b) { const m = (a ?? b)!; return [p[0] + m[0] * d, p[1] + m[1] * d] }
    const k = 1 + a[0] * b[0] + a[1] * b[1]
    return [p[0] + ((a[0] + b[0]) * d) / k, p[1] + ((a[1] + b[1]) * d) / k]
  })
}

/**
 * The flat roof behind a red steel coping: a coping `up` metres high on the wall
 * top, standing `lip` proud, and the roof deck `sink` below its top. Walls must
 * reach at least top - 0.1.
 */
export function copedRoof(steel: Part, roof: Part, poly: P2[], top: number, o: { high?: number; lip?: number; wide?: number; sink?: number } = {}) {
  const { high = 0.4, lip = 0.12, wide = 0.45, sink = 0.45 } = o, A = offset(poly, lip), B = offset(poly, -wide), n = poly.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, d = [A[j][0] - A[i][0], A[j][1] - A[i][1]], N: V3 = [d[1], -d[0], 0], u = (p: P2, h: number): V3 => [p[0], p[1], h]
    facet(steel, [u(A[i], top - high), u(A[j], top - high), u(A[j], top), u(A[i], top)], N)
    facet(steel, [u(B[i], top - sink), u(B[j], top - sink), u(B[j], top), u(B[i], top)], [-N[0], -N[1], 0])
    facet(steel, [u(A[i], top), u(A[j], top), u(B[j], top), u(B[i], top)], [0, 0, 1])
    facet(steel, [u(A[i], top - high), u(A[j], top - high), u(poly[j], top - high), u(poly[i], top - high)], [0, 0, -1])
  }
  flat(roof, B, top - sink)
}

/** Extrudes flat outlines (u right, v up) off a wall: signs and other cut plates. Open at the back, which faces the wall. */
export function plate(p: Part, poly: P2[], depth: number, place: (u: number, v: number, w: number) => V3) {
  const o = place(0, 0, 0), N = sub3(place(0, 0, 1), o)
  for (const t of ears(poly)) facet(p, t.map(([u, v]) => place(u, v, depth)), N)
  const area = poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0), q = area < 0 ? [...poly].reverse() : poly
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; facet(p, [place(a[0], a[1], 0), place(b[0], b[1], 0), place(b[0], b[1], depth), place(a[0], a[1], depth)], sub3(place(b[1] - a[1], a[0] - b[0], 0), o)) })
}

/** A railing: posts and rails along a path, standing at the path's own heights. */
export function railing(p: Part, path: V3[], o: { high?: number; gap?: number; t?: number; rails?: number[] } = {}) {
  const { high = 1.1, gap = 2, t = 0.09, rails = [1, 0.52] } = o
  for (let i = 0; i + 1 < path.length; i++) {
    const a = path[i], b = path[i + 1], l = Math.hypot(...sub3(b, a)), n = Math.max(1, Math.round(l / gap)), at = (f: number, z: number): V3 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f + z]
    for (const r of rails) beam(p, at(0, high * r - t / 2), at(1, high * r - t / 2), t, t)
    const side: V3 = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? [0, 1, 0] : [1, 0, 0]
    for (let k = i ? 1 : 0; k <= n; k++) beam(p, at(k / n, -0.03), at(k / n, high - t), t, t, side)
  }
}

/** Shared finishes of the two Zollverein models. */
export const ZOLLVEREIN = {
  steel: finish('zollverein-steel', 0xad5647, 0.75),
  /** The same paint on what always lies in shadow: undersides, housings, machinery. */
  shade: finish('zollverein-steel-shade', 0x7e443a, 0.8),
  brick: finish('zollverein-brick', 0x8a5947),
}

// ---- the headframe and its hall -------------------------------------------

const H0 = 0 // every wall and foot runs down to y = 0
function build(detail: boolean) {
  const steel = new Part(), shade = new Part(), brick = new Part(), glass = new Part(), roof = new Part(), sign = new Part()
  const F: FacadeParts = { brick, steel, glass }

  // ---- portal: two plate frames, one on each side (x), each two half frames (y)
  const KNEE = 46.2, xo = (z: number) => 2.95 + Math.max(0, KNEE - z) * 0.158 // the outer face
  const T = 0.95, yc = (z: number) => 5.7 + (43.2 - z) * 0.403 // plate depth in x; the raking leg's centre line
  type St = [number, number, number] // z, inner y, outer y
  const legs: St[] = [0, 43.2].map((z) => [z, yc(z) - 0.98 + z * 0.0015, yc(z) + 0.98 - z * 0.0015])
  const knee: St[] = [[43.8, 4.5, 6.42], [44.2, 4.05, 6.28], [44.42, 3.5, 6.21], [44.5, 2.8, 6.18]]
  const girder: St[] = [[44.5, 0, 6.18], [45.3, 0, 5.95], [46.2, 0, 5.76], [46.9, 0, 5.65]]
  const post: St[] = [[46.9, 2.6, 5.65], [47.0, 3.2, 5.63], [47.3, 3.7, 5.58], [47.7, 3.93, 5.53], [48.3, 4.02, 5.48], [52.6, 4.15, 5.86]]
  const head: St[] = [[53.1, 4.05, 6.0], [53.42, 3.75, 6.3], [53.6, 3.3, 6.75], [53.65, 2.8, 7.0], [53.65, 0, 7.0], [54.25, 0, 10.6], [55, 0, 10.6]]
  const pick = (s: St[], keep: number[]) => (detail ? s : s.filter((_, i) => keep.includes(i)))
  const st: St[] = [...legs, ...pick(knee, [1, 3]), ...pick(girder, [0, 1, 3]), ...pick(post, [0, 2, 4, 5]), ...pick(head, [1, 3, 4, 5, 6])]
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    const O = (z: number, y: number): V3 => [sx * xo(z), sy * y, z], I = (z: number, y: number, k = T): V3 => [sx * (xo(z) - k), sy * y, z]
    for (let i = 0; i + 1 < st.length; i++) {
      const [z0, a0, b0] = st[i], [z1, a1, b1] = st[i + 1], leg = i === 0 && detail
      facet(steel, [O(z0, a0), O(z0, b0), O(z1, b1), O(z1, a1)], [sx, 0, 0])
      const out: V3 = [0, sy * (z1 - z0), b0 - b1], inn: V3 = [0, -sy * (z1 - z0), a1 - a0]
      if (b0 !== b1 || z0 !== z1) facet(steel, [O(z0, b0), O(z1, b1), I(z1, b1), I(z0, b0)], out)
      if ((a0 || a1) && (z0 !== z1 || a0 !== a1)) facet(steel, [O(z0, a0), O(z1, a1), I(z1, a1), I(z0, a0)], z0 === z1 ? [0, 0, a1 < a0 ? -1 : 1] : inn)
      if (!leg) { facet(steel, [I(z0, a0), I(z0, b0), I(z1, b1), I(z1, a1)], [-sx, 0, 0]); continue }
      // the raking leg is a channel: flanges at both edges, the web set back, stiffeners across it
      const fl = 0.26, back = 0.32
      for (const [c0, c1, d0, d1] of [[a0, a0 + fl, a1, a1 + fl], [b0 - fl, b0, b1 - fl, b1]]) facet(steel, [I(z0, c0), I(z0, c1), I(z1, d1), I(z1, d0)], [-sx, 0, 0])
      facet(steel, [I(z0, a0 + fl), I(z1, a1 + fl), I(z1, a1 + fl, back), I(z0, a0 + fl, back)], [0, sy, 0])
      facet(steel, [I(z0, b0 - fl), I(z1, b1 - fl), I(z1, b1 - fl, back), I(z0, b0 - fl, back)], [0, -sy, 0])
      facet(steel, [I(z0, a0 + fl, back), I(z0, b0 - fl, back), I(z1, b1 - fl, back), I(z1, a1 + fl, back)], [-sx, 0, 0])
      facet(steel, [I(z1, a1 + fl), I(z1, b1 - fl), I(z1, b1 - fl, back), I(z1, a1 + fl, back)], [0, 0, -1])
      for (let z = 2.6; z < 42.6; z += 2.67) { const k = xo(z) - (T + back) / 2 - 0.02; beam(steel, [sx * k, sy * (yc(z) - 0.8), z], [sx * k, sy * (yc(z) + 0.8), z], T - back - 0.04, 0.12) }
    }
    facet(steel, [O(55, 0), O(55, 10.6), I(55, 10.6), I(55, 0)], [0, 0, 1])
    facet(steel, [O(54.25, 10.6), O(55, 10.6), I(55, 10.6), I(54.25, 10.6)], [0, sy, 0])
    // the seams of the plates, and the concrete foot
    if (detail) for (const [z, o] of [[8.5, 0], [17.5, 0], [26.5, 0], [35.5, 0]] as P2[]) beam(steel, [sx * (xo(z) + 0.03), sy * (yc(z) - 1.02 + o), z + 0.41], [sx * (xo(z) + 0.03), sy * (yc(z) + 1.02), z - 0.41], 0.12, 0.16, [1, 0, 0])
  }
  // ends of the crane platform and the walkway across it
  for (const sy of [1, -1]) box(steel, -2.05, 2.05, Math.min(sy * 10.1, sy * 10.6), Math.max(sy * 10.1, sy * 10.6), 54.25, 55)
  box(steel, -2.05, 2.05, -5.0, -4.4, 54.3, 55.2) // the crane bridge
  box(steel, -0.9, 1.1, -5.6, -3.8, 55.2, 56.0)
  if (detail) { box(steel, -0.3, 0.6, -5.2, -4.2, 56.0, 56.5); for (const sx of [1, -1]) box(steel, sx * 2.45 - 0.3, sx * 2.45 + 0.3, -5.7, -3.7, 54.97, 55.35) }

  // ---- end plates between the portals, curving with them
  for (const sy of [1, -1]) {
    const z = detail ? [43.7, 44.5, 45.3, 46.2, 47.2] : [43.7, 45.3, 47.2], yo = (h: number) => (h < 43.8 ? 6.42 : h < 44.6 ? 6.1 : h < 45.4 ? 5.9 : h < 46.5 ? 5.7 : 5.56)
    for (let i = 0; i + 1 < z.length; i++) {
      const q = (h: number, sx: number, d: number): V3 => [sx * (xo(h) - T), sy * (yo(h) - 0.12 - d), h], dz = z[i + 1] - z[i], dy = yo(z[i + 1]) - yo(z[i])
      facet(steel, [q(z[i], -1, 0), q(z[i], 1, 0), q(z[i + 1], 1, 0), q(z[i + 1], -1, 0)], [0, sy * dz, -dy])
      facet(steel, [q(z[i], -1, 0.3), q(z[i], 1, 0.3), q(z[i + 1], 1, 0.3), q(z[i + 1], -1, 0.3)], [0, -sy * dz, dy])
      if (!i) facet(steel, [q(z[i], -1, 0), q(z[i], 1, 0), q(z[i], 1, 0.3), q(z[i], -1, 0.3)], [0, 0, -1])
      if (i === z.length - 2) facet(steel, [q(z[i + 1], -1, 0), q(z[i + 1], 1, 0), q(z[i + 1], 1, 0.3), q(z[i + 1], -1, 0.3)], [0, 0, 1])
    }
  }
  box(shade, -2.02, 2.02, -5.3, 5.3, 46.45, 46.85) // floor of the upper wheels

  // ---- the raking trestles' bracing
  const LV = [37.4, 31.2, 23.7, 14.1], inner = (z: number) => xo(z) - T * 0.75
  for (const sy of [1, -1]) {
    const at = (x: number, z: number): V3 => [x, sy * yc(z), z], up: V3 = [0, sy * 0.403, -1]
    LV.forEach((z, i) => {
      const lo = i < 3 ? LV[i + 1] : 1.4, k = inner(lo) - (i < 3 ? 0.35 : 0.2)
      beam(steel, at(-inner(z), z), at(inner(z), z), 0.75, 0.75, [0, 0, 1], false)
      for (const sx of [1, -1]) beam(steel, at(sx * 0.35, z - 0.2), at(sx * k, lo + (i < 3 ? 0.3 : 0)), 0.62, 0.62, up, false)
    })
    for (const sx of [1, -1]) beam(steel, at(sx * 0.4, 43.9), at(sx * 2.7, 38.4), 0.5, 0.45, up, false) // over the lower wheels
  }

  // ---- lower wheel platform
  const DK = 38.55
  box(shade, -3.75, 3.75, -5.9, 5.9, DK - 0.6, DK)
  for (const sy of [1, -1]) box(shade, -2.95, 2.95, sy > 0 ? 5.9 : -9.6, sy > 0 ? 9.6 : -5.9, DK - 0.45, DK - 0.02)

  // ---- winding wheels and their half-round housings
  const wheel = (y0: number, z0: number, R: number, tub: number, w: number) => {
    const n = detail ? 20 : 12, a0 = -0.16, a1 = Math.PI + 0.16, rw = detail ? 0.3 : 0.42, rx = detail ? 0.34 : 0.5
    const pt = (r: number, a: number, x: number): V3 => [x, y0 + r * Math.cos(a), z0 + r * Math.sin(a)]
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n, m = (a + b) / 2, o: V3 = [0, Math.cos(m), Math.sin(m)], h = rx / 2
      facet(steel, [pt(R, a, -h), pt(R, b, -h), pt(R, b, h), pt(R, a, h)], o)
      facet(steel, [pt(R - rw, a, -h), pt(R - rw, b, -h), pt(R - rw, b, h), pt(R - rw, a, h)], [0, -o[1], -o[2]])
      for (const s of [1, -1]) facet(steel, [pt(R - rw, a, s * h), pt(R, a, s * h), pt(R, b, s * h), pt(R - rw, b, s * h)], [s, 0, 0])
    }
    const S = detail ? 9 : 6
    for (let i = 0; i < S; i++) { const a = 0.05 + ((Math.PI - 0.1) * i) / (S - 1), e = detail ? 0.17 : 0.26; beam(steel, pt(0.2, a, 0), pt(R - rw * 0.7, a, 0), e, e, [1, 0, 0], false) }
    const H = detail ? 10 : 6
    for (let i = 0; i < H; i++) { const a = (2 * Math.PI * i) / H, b = (2 * Math.PI * (i + 1)) / H, r = 0.5; facet(steel, [pt(r, a, -0.45), pt(r, b, -0.45), pt(r, b, 0.45), pt(r, a, 0.45)], [0, Math.cos((a + b) / 2), Math.sin((a + b) / 2)]); for (const s of [1, -1]) facet(steel, [pt(0, 0, s * 0.45), pt(r, a, s * 0.45), pt(r, b, s * 0.45)], [s, 0, 0]) }
    // the housing: a half drum from its rim (level `tub`) down
    const Q = R + 0.28, c0 = Math.asin((z0 - tub) / Q), m = detail ? 12 : 7, k = (i: number) => Math.PI + c0 + ((Math.PI - 2 * c0) * i) / m
    const ring = Array.from({ length: m + 1 }, (_, i) => k(i))
    for (let i = 0; i < m; i++) { const e = (ring[i] + ring[i + 1]) / 2; facet(shade, [pt(Q, ring[i], -w), pt(Q, ring[i + 1], -w), pt(Q, ring[i + 1], w), pt(Q, ring[i], w)], [0, Math.cos(e), Math.sin(e)]) }
    for (const s of [1, -1]) facet(shade, ring.map((a) => pt(Q, a, s * w)), [s, 0, 0])
    facet(shade, [pt(Q, ring[0], -w), pt(Q, ring[m], -w), pt(Q, ring[m], w), pt(Q, ring[0], w)], [0, 0, 1])
  }
  for (const sy of [1, -1]) { wheel(sy * 4.3, 47.2, 3.45, 46.75, 0.5); wheel(sy * 5.4, 38.8, 3.45, 38.72, 0.75) }

  // ---- guide frame between the hall's tower and the wheel platform
  const TOP = 32.9
  box(shade, -3.4, 3.2, -3.0, 3.2, TOP - 0.6, 33.7)
  const posts: P2[] = [[-2.9, -2.75], [2.7, -2.75], [2.7, 2.9], [-2.9, 2.9]]
  posts.forEach((p, i) => {
    beam(shade, [p[0], p[1], 33.6], [p[0], p[1], DK - 0.5], 0.36, 0.36, [1, 0, 0], false)
    const q = posts[(i + 1) % 4]
    for (const z of detail ? [34.7, 36.1] : [35.6]) beam(shade, [p[0], p[1], z], [q[0], q[1], z], 0.26, 0.26, [0, 0, 1], false)
  })
  beam(shade, [-1, -4.3, 33.3], [-1, -4.9, 35.4], 1.7, 1.3, [0, 1, 0]) // the inclined chute south of it

  if (detail) {
    // railings of the crane platform, the wheel platforms, and the stair between them
    const e = 2.8, r = 10.45
    railing(steel, [[-e, -r, 55], [e, -r, 55], [e, r, 55], [-e, r, 55], [-e, -r, 55]], { gap: 1.9 })
    for (const sx of [1, -1]) {
      railing(steel, [[sx * 2.05, -2.6, 46.9], [sx * 2.05, 2.6, 46.9]], { gap: 1.75 })
      railing(steel, [[sx * 3.65, -5.75, DK], [sx * 3.65, 5.75, DK]], { gap: 1.9 })
    }
    for (const sy of [1, -1]) railing(steel, [[-2.85, sy * 6.9, DK - 0.02], [-2.85, sy * 9.5, DK - 0.02], [2.85, sy * 9.5, DK - 0.02], [2.85, sy * 6.9, DK - 0.02]], { gap: 1.9 })
    for (const [x, y0, y1, z0, z1] of [[-2.3, 1.7, -2.9, DK, 42.4], [-1.3, -3.4, -0.4, 42.4, 46.5]]) {
      for (const s of [-0.42, 0.42]) { beam(steel, [x + s, y0, z0 + 0.05], [x + s, y1, z1 + 0.05], 0.1, 0.28); beam(steel, [x + s, y0, z0 + 1.0], [x + s, y1, z1 + 1.0], 0.08, 0.08); for (const f of [0.08, 0.5, 0.92]) beam(steel, [x + s, y0 + (y1 - y0) * f, z0 + (z1 - z0) * f], [x + s, y0 + (y1 - y0) * f, z0 + (z1 - z0) * f + 1], 0.08, 0.08, [1, 0, 0], false) }
      const n = 11; for (let i = 1; i < n; i++) box(steel, x - 0.38, x + 0.38, y0 + ((y1 - y0) * i) / n - 0.14, y0 + ((y1 - y0) * i) / n + 0.14, z0 + ((z1 - z0) * i) / n - 0.03, z0 + ((z1 - z0) * i) / n + 0.05)
    }
    box(steel, -2.8, -0.8, -3.9, -2.85, 42.25, 42.42)
    for (const [x, y] of [[-2.7, -3.0], [-2.7, -3.8], [-0.9, -3.8]]) beam(steel, [x, y, DK - 0.05], [x, y, 43.4], 0.14, 0.14, [1, 0, 0])
    beam(steel, [-2.7, -3.8, 43.4], [-0.9, -3.8, 43.4], 0.09, 0.09); beam(steel, [-2.7, -3.8, 43.4], [-2.7, -3.0, 43.4], 0.09, 0.09)
  }

  // ---- shaft hall, its brick tower, and the wing round the north trestle
  const X0 = -13.4, X1 = 19, Y0 = -7.4, Y1 = 7.3, HT = 22.75, TW: P2 = [-4.05, 5.15]
  const lines = [20.4, 18.35, 16.3, 14.25, 12.2, 10.1, 8.05, 6, 3.95, 1.9]
  const lv = detail ? lines : [20.4, 16.3, 12.2, 8.05, 3.95]
  const gw = detail ? 0.22 : 0.32
  // south front: five ribbon bays, three tall windows
  const sv = [0.11, 4.9, 9.35, 14.0, 18.6, 23.1, 27.6, 32.29], half = 0.11
  const ribbon = (s0: number, s1: number, h0: number, h1: number, bars: number, rails?: number[]): Ribbon => ({ s0: s0 + half, s1: s1 - half, h0: h0 + half, h1: h1 - half, bars, rails })
  const south: Ribbon[] = []
  for (let i = 1; i < 6; i++) {
    south.push(ribbon(sv[i], sv[i + 1], 16.3, 20.4, detail ? 6 : 2, detail ? [18.35] : undefined))
    south.push(ribbon(sv[i], sv[i + 1], 12.2, 14.25, detail ? 6 : 2))
    if (i % 2) south.push(ribbon(sv[i], sv[i + 1], 1.9, 10.1, detail ? 6 : 2, detail ? [8.05, 6, 3.95] : [6]))
  }
  const south0: SteelGrid = { v: sv, h: detail ? lines : [20.4, 16.3, 14.25, 12.2, 10.1, 1.9], win: south, w: gw }
  steelFacade(F, [X0, Y0], [X1, Y0], H0, HT - 0.1, south0, detail)
  // east front: one tall window
  const el = Y1 - Y0
  steelFacade(F, [X1, Y0], [X1, Y1], H0, HT - 0.1, { v: [0.11, el * 0.286, el * 0.68, el - 0.11], h: lv, w: gw, win: [{ s0: el * 0.36, s1: el * 0.607, h0: 1.9 + half, h1: 20.4 - half, bars: detail ? 4 : 1, rails: detail ? lines.slice(1, -1) : [16.3, 12.2, 8.05, 3.95] }], frame: detail }, detail)
  steelFacade(F, [X1, Y1], [X0, Y1], H0, HT - 0.1, { v: detail ? [0.11, 4.7, 9.3, 27.8, 32.29] : [], h: detail ? lines.slice(0, 5) : [], w: gw }, detail)
  steelFacade(F, [X0, Y1], [X0, Y0], H0, HT - 0.1, { v: [0.11, el * 0.25, el * 0.5, el * 0.75, el - 0.11], h: detail ? lines.slice(0, 4) : [20.4], w: gw }, detail)
  // the roof on both sides of the tower
  copedRoof(steel, roof, [[X0, Y0], [TW[0], Y0], [TW[0], Y1], [X0, Y1]], HT)
  copedRoof(steel, roof, [[TW[1], Y0], [X1, Y0], [X1, Y1], [TW[1], Y1]], HT)
  // the tower
  const TB = HT - 0.6, tl = [24.5, 26.55, 28.6, 30.65], tv = [0.11, el * 0.286, el * 0.69, el - 0.11], tw = TW[1] - TW[0]
  const face: SteelGrid = { v: tv, h: detail ? tl : [30.65], w: gw, frame: detail, win: [{ s0: el * 0.367, s1: el * 0.62, h0: 23.1, h1: 30.65 - half, bars: detail ? 5 : 2, rails: detail ? tl.slice(0, 3) : [26.55] }] }
  steelFacade(F, [TW[1], Y0], [TW[1], Y1], TB, TOP - 0.1, face, detail)
  steelFacade(F, [TW[0], Y1], [TW[0], Y0], TB, TOP - 0.1, face, detail)
  const side: SteelGrid = { v: [0.11, tw / 2, tw - 0.11], h: detail ? tl : [26.55, 30.65], w: gw }
  steelFacade(F, [TW[0], Y0], [TW[1], Y0], HT - 0.1, TOP - 0.1, side, detail)
  steelFacade(F, [TW[1], Y1], [TW[0], Y1], HT - 0.1, TOP - 0.1, side, detail)
  copedRoof(steel, roof, [[TW[0], Y0], [TW[1], Y0], [TW[1], Y1], [TW[0], Y1]], TOP)

  // the wing: an L round the court, its inner corner rounded
  const WT = 18.95, wx = 18.2, wn = 32.1, ws = 23.9, wi = 13.1, ww = -13.4
  const arc = Array.from({ length: detail ? 6 : 3 }, (_, i): P2 => { const a = (Math.PI / 2) * (i / (detail ? 5 : 2)); return [wi - 3 + 3 * Math.cos(a), ws - 3 + 3 * Math.sin(a)] })
  const cut = 10.8, WL = 18.15 // the north arm is a little lower than the east arm
  const wing: P2[] = [[wx, Y1 + 0.12], [wx, wn], [cut, wn], [cut, ws - 0.16], ...arc.filter((p) => p[0] > cut + 0.1).reverse(), [wi, Y1 + 0.12]]
  const arm: P2[] = [[cut + 0.12, wn - 0.3], [ww, wn - 0.3], [ww, ws], [cut + 0.12, ws]]
  const wl = wn - Y1 - 0.12, wh = [17.0, 15.0, 13.05, 11.0, 9.0, 6.95, 4.8, 2.75], a1 = 4.2, a2 = 11.6, a3 = 19.0
  const ew: Ribbon[] = []
  for (let i = 0; i < 8; i += 2) for (const [s0, s1] of [[a1, a2], [a2, a3]]) ew.push(ribbon(s0, s1, wh[i + 1], wh[i], detail ? 10 : 3))
  steelFacade(F, wing[0], wing[1], H0, WT - 0.1, { v: [0.11, a1, a2, a3, wl - 0.11], h: wh, w: gw, win: ew }, detail)
  steelFacade(F, wing[1], wing[2], H0, WT - 0.1, { v: [0.11, wx - cut - 0.11], h: detail ? wh : [], w: gw }, detail)
  for (let i = 2; i < wing.length; i++) steelFacade(F, wing[i], wing[(i + 1) % wing.length], H0, WT - 0.1, {}, detail)
  copedRoof(steel, roof, wing, WT)
  steelFacade(F, arm[0], arm[1], H0, WL - 0.1, { v: detail ? [4.9, 9.7, 14.5, 19.3, 24.15] : [12, 24.1], h: detail ? wh : [], w: gw }, detail)
  steelFacade(F, arm[1], arm[2], H0, WL - 0.1, {}, detail)
  steelFacade(F, arm[2], arm[3], H0, WL - 0.1, {}, detail)
  copedRoof(steel, roof, arm, WL)

  // the low roofs in the court
  const slab = (x0: number, x1: number, y0: number, y1: number, h0: number, h1: number) => {
    const c = (x: number, y: number, h: number): V3 => [x, y, h]
    facet(roof, [c(x0, y0, h0), c(x1, y0, h1), c(x1, y1, h1), c(x0, y1, h0)], [0, 0, 1])
    facet(brick, [c(x0, y1, H0), c(x1, y1, H0), c(x1, y1, h1), c(x0, y1, h0)], [0, 1, 0])
    facet(brick, [c(x1, y0, H0), c(x1, y1, H0), c(x1, y1, h1), c(x1, y0, h1)], [1, 0, 0])
    facet(brick, [c(x0, y0, H0), c(x0, y1, H0), c(x0, y1, h0), c(x0, y0, h0)], [-1, 0, 0])
  }
  slab(-13.2, -4.2, Y1 + 0.1, 15, 13.4, 11.7)
  slab(8.4, wi, Y1 + 0.1, 17, 10.5, 10.5)

  // ---- the sign on the tower's east front, traced from Zairon's photo 02
  if (detail) {
    const K = 172, place = (u: number, v: number, w: number): V3 => [TW[1] + 0.02 + w, (u - 705) / K, 30.72 + (358 - v) / K]
    const put = (poly: number[][], dx = 0) => plate(sign, poly.map(([x, y]): P2 => [x + dx, y]), 0.24, place)
    const loop = (o: number[][], q: number[][], dx = 0) => o.forEach((a, i) => { const j = (i + 1) % o.length; put([a, o[j], q[j], q[i]], dx) })
    put([[103, 121], [125, 86], [195, 88], [180, 114], [130, 114]]); put([[152, 112], [182, 112], [146, 176], [118, 184]])
    put([[118, 184], [146, 168], [180, 180], [205, 215], [180, 226], [158, 196]]); put([[180, 226], [205, 215], [212, 250], [200, 300], [145, 349], [150, 316], [178, 284], [186, 250]])
    put([[158, 196], [122, 235], [122, 268], [150, 316], [145, 349], [110, 312], [99, 264], [108, 220], [146, 184]])
    const oo = [[245, 182], [300, 155], [355, 178], [355, 285], [302, 307], [245, 288]], oi = [[280, 188], [300, 181], [321, 196], [321, 279], [302, 284], [280, 270]]
    loop(oo, oi); loop(oo, oi, 310); put([[548, 180], [576, 156], [594, 172], [562, 198]])
    for (const dx of [0, 79]) put([[398, 125], [446, 104], [432, 136], [432, 279], [452, 290], [425, 307], [398, 295]], dx)
    for (const dx of [0, 258]) { put([[707, 178], [741, 164], [741, 276], [707, 290]], dx); put([[741, 164], [762, 154], [807, 212], [772, 212], [753, 187], [741, 192]], dx); put([[807, 212], [746, 262], [741, 248], [772, 212]], dx); put([[707, 290], [741, 276], [768, 285], [800, 267], [804, 280], [765, 307]], dx) }
    put([[834, 180], [860, 156], [879, 172], [879, 278], [896, 288], [921, 280], [885, 307], [847, 292], [847, 197]]); put([[879, 180], [903, 154], [931, 190], [905, 213], [893, 194], [879, 202]])
    for (const dx of [0, 83]) put([[1094, 182], [1118, 158], [1137, 172], [1137, 278], [1151, 288], [1128, 307], [1102, 292], [1102, 193]], dx)
    put([[1087, 133], [1115, 112], [1143, 133], [1115, 154]]); put([[1220, 178], [1240, 154], [1295, 174], [1295, 278], [1311, 283], [1285, 305], [1260, 291], [1260, 196], [1236, 183], [1220, 197]])
  }

  // night photos: warm light on the wheels' stage and the crane platform, less on the legs and the tower
  const lit = (p: V3) => (p[2] > 38 ? 0.75 : p[2] > 33 ? 0.4 : Math.abs(p[1]) > 7.6 && p[1] < 0 ? 0.28 : 0.2)
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: steel, material: { ...ZOLLVEREIN.steel, floodlight: (p) => lit(p) } },
    { part: shade, material: { ...ZOLLVEREIN.shade, floodlight: (p) => lit(p) * 0.8 } },
    { part: brick, material: { ...ZOLLVEREIN.brick, floodlight: (p, n) => (n[2] > 0.5 ? 0 : p[2] > 22 && Math.abs(n[0]) > 0.5 ? 0.45 : 0.18) } },
    { part: glass, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: sign, material: finish('neon-zollverein', 0xf2eee4) },
  ]
  return list.filter((p) => p.part.triangles)
}

if (import.meta.main) for (const [detail, file, maxT, maxB] of [[false, 'essen-zollverein-schacht-xii', 6500, 250_000], [true, 'essen-zollverein-schacht-xii.detail', 40_000, 1_500_000]] as [boolean, string, number, number][]) {
  const parts = build(detail), tris = () => parts.reduce((n, p) => n + p.part.triangles, 0), t0 = tris()
  closeUp(parts, roomFor(t0, maxT, writeGlb('size', parts).length, maxB))
  const glb = writeGlb('essen-zollverein-schacht-xii', parts, { license: 'CC0-1.0' })
  writeFileSync(new URL(`../models/${file}.glb`, import.meta.url), glb)
  console.log(file, t0, '->', tris(), 'triangles', glb.length, 'bytes')
}
