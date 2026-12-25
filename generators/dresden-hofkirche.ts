/**
 * Katholische Hofkirche (Kathedrale Ss. Trinitatis), Dresden. Gaetano Chiaveri, 1739-1755.
 *
 * Plan frame: x along the nave towards the tower (true bearing 64.1 deg, from
 * the OSM walls), y towards 334.1 deg. Origin at the centroid of OSM way/14879154.
 * y = 0 of the model is the lowest drawn ground under the plan, about 111.9 m a.s.l.
 *
 * Sources
 * - OSM way/14879154 and its building:parts: outline, tower plan.
 * - GeoSN DOM1, DGM1, LoD2, DOP20 (DL-DE-BY-2.0): heights, clerestory plan, roofs.
 * - Wikipedia's list of the 78 statues: where each figure stands.
 * - Commons photos by Bybbisch94, Nakonana, Daniel.zolopa, Dietmar Rabich,
 *   Hedwig Storch and Ralf Roletschek (titles in the catalog entry).
 *
 * Measured: aisle cornice 17.6, balustrade 20.1, aisle roof 17.9 to 23.9,
 *   clerestory 23.7 to 37.0 with its balustrade to 39.2, ridge 43.7, tower
 *   stages, cross top 83.6 (LoD2; OSM says 83.3), stadium plan of the clerestory.
 * Published: number, place and rough size of the statues. No published tower
 *   height was found, so the 83 to 86 m often quoted is settled by LoD2.
 * Estimated from photos: windows, frames, hoods, columns, onion profile, bell
 *   arch, arms, niches, the portal steps (set to clear the drawn forecourt).
 * Weathering: one sandstone for walls and pilasters, a browner and a blackened
 *   tone for odd stones, ledges, plinth, most statues and the upper tower. The base
 *   tone (0xc4b08c) is darker than the batch's normal sandstone, as in the photos.
 * Invented: the place of each odd stone, the statues' poses, the words of the gilt
 *   inscription (blocks only), the number of balusters, the unseen link roof.
 * Exaggerated: relief of window surrounds, width of the glazing bars (0.11 m, fewer
 *   than in reality), belfry openings about a fifth wide, cross arms.
 * Night: floodlit as in the two night photos: tower brightest, then the front and
 *   the clerestory, roofs dark. Their windows are dark but for one beside the portal
 *   and its fanlight, so the glass is a glass* material, which never glows.
 * Left out: the bridge to the Residenzschloss (its own building; the wall is kept
 *   plain at x -25.5 to -21.8 on the south side), stair rails, lamps, wires.
 * Doubts: colours of the shaded north side, depth of the bell chamber, the small
 *   roof lights. The nave roofs are dark grey metal; only onion and urns are green.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { PALETTE, finish } from './palette'
import { Part, writeGlb, type V3 } from './mesh'

// Plan frame: x along the nave towards the tower (true 64.1 deg), y towards 334.1 deg.
type P2 = [number, number]
type Kit = { S: Part; M: Part; D: Part; R: Part; P: Part; W: Part; G: Part }
type EdgeKind = 'w' | 'p'
type Vert = { p: P2; k: EdgeKind }

const CX = -0.35 // middle of the nave
const T: P2 = [40.7, -0.1] // tower axis

let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
const add = (a: P2, b: P2, s = 1): P2 => [a[0] + b[0] * s, a[1] + b[1] * s]
const unit = (a: P2, b: P2): P2 => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d] }
const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const at = (p: P2, z: number): V3 => [p[0], p[1], z]

/** Closed counter-clockwise polygon grown by d with limited mitres. */
function grow(poly: P2[], d: number): P2[] {
  const n = poly.length
  if (!d) return poly.map((p: P2): P2 => [p[0], p[1]])
  const o = poly.map((p: P2, i: number): P2 => {
    let h = (i + n - 1) % n, j = (i + 1) % n // past doubled points
    while (h !== i && dist(poly[h], p) < 1e-6) h = (h + n - 1) % n
    while (j !== i && dist(poly[j], p) < 1e-6) j = (j + 1) % n
    const u = unit(poly[h], p), v = unit(p, poly[j])
    const nu: P2 = [u[1], -u[0]], nv: P2 = [v[1], -v[0]]
    let m: P2 = [nu[0] + nv[0], nu[1] + nv[1]]
    const q = m[0] * m[0] + m[1] * m[1]
    const s = Math.min(2 / Math.max(q, 1e-6), 1.1)
    m = [m[0] * s, m[1] * s]
    return add(p, m, d)
  })
  // an edge that the offset has turned round collapses to the point where its neighbours meet, so rings never fold over themselves
  for (let r = 0; r < 12; r++) {
    let turned = false
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = o[i], b = o[j]
      if ((b[0] - a[0]) * (poly[j][0] - poly[i][0]) + (b[1] - a[1]) * (poly[j][1] - poly[i][1]) >= -1e-9) continue
      let m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      let h = (i + n - 1) % n, g = (j + 1) % n
      while (h !== i && dist(poly[h], poly[i]) < 1e-6) h = (h + n - 1) % n
      while (g !== j && dist(poly[g], poly[j]) < 1e-6) g = (g + 1) % n
      const u = unit(poly[h], poly[i]), v = unit(poly[j], poly[g]), c = u[0] * v[1] - u[1] * v[0]
      if (Math.abs(c) > 0.3) { const t = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / c; if (Math.abs(t) < 1.5 * Math.abs(d)) m = add(a, u, t) }
      o[i] = m; o[j] = m; turned = true
    }
    if (!turned) break
  }
  return o
}
/** Sweep a moulding, [outset, height] from bottom to top, round a polygon. */
function sweep(part: Part, poly: P2[], prof: [number, number][]) {
  const rings = prof.map(([d, z]: [number, number]) => grow(poly, d).map((p: P2) => at(p, z)))
  for (let k = 0; k + 1 < rings.length; k++) band(part, rings[k], rings[k + 1])
}
/** One band of a closed ring. Normals are shared between short neighbouring edges: soft corners, fewer vertices. */
function band(part: Part, lo: V3[], hi: V3[], upOnly = false, only: (i: number) => boolean = () => true) {
  const n = lo.length
  const flat = lo.map((a: V3, i: number): V3 => {
    const j = (i + 1) % n, e = Math.hypot(lo[j][0] - a[0], lo[j][1] - a[1]) < 1e-4 ? hi : lo, u = [e[j][0] - e[i][0], e[j][1] - e[i][1]], w = [hi[i][0] - a[0], hi[i][1] - a[1], hi[i][2] - a[2]]
    const c: V3 = [u[1] * w[2], -u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...c) || 1
    return [c[0] / l, c[1] / l, c[2] / l]
  })
  const L = lo.map((a: V3, i: number) => Math.hypot(lo[(i + 1) % n][0] - a[0], lo[(i + 1) % n][1] - a[1]))
  const corner = (v: number, e: number): V3 => { // normal of edge e at vertex v
    const a = (v + n - 1) % n
    if (L[a] > 8 || L[v] > 8 || flat[a][2] * flat[v][2] < 0) return flat[e]
    const s: V3 = [flat[a][0] + flat[v][0], flat[a][1] + flat[v][1], flat[a][2] + flat[v][2]], l = Math.hypot(...s)
    return l < 0.8 ? flat[e] : [s[0] / l, s[1] / l, s[2] / l]
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const point = L[i] < 1e-4 // an edge that starts from one point is a single triangle
    if (!only(i) || (point && Math.hypot(hi[j][0] - hi[i][0], hi[j][1] - hi[i][1]) < 1e-4)) continue
    const up: V3 = [0, 0, 1], fold = upOnly && flat[i][2] < 0.2 // tri() turns a folded roof face upwards
    const a = fold ? up : corner(i, i), b = fold ? up : corner(j, i)
    if (!point) part.tri(lo[i], lo[j], hi[j], undefined, undefined, undefined, [a, b, b])
    part.tri(lo[i], hi[j], hi[i], undefined, undefined, undefined, [a, b, a])
  }
}
/** Fan cap from a centre the polygon is star-shaped about. */
function fan(part: Part, poly: P2[], c: P2, z: number, up: boolean, zc = z) {
  poly.forEach((p: P2, i: number) => {
    const q = poly[(i + 1) % poly.length]
    if (up) part.tri(at(c, zc), at(p, z), at(q, z)); else part.tri(at(c, zc), at(q, z), at(p, z))
  })
}
/** Smooth-shaded solid of revolution: [radius, height]. */
function lathe(part: Part, c: P2, prof: [number, number][], n: number, lobes = 0, amp = 0, a0 = 0, sy = 1) {
  const pt = (k: number, i: number): V3 => {
    const a = a0 + (i / n) * 2 * Math.PI, r = prof[k][0] * (1 + (lobes ? amp * Math.cos(lobes * a) : 0))
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a) * sy, prof[k][1]]
  }
  const nr = (k: number, i: number): V3 => {
    if (prof[k][0] <= 1e-3) return [0, 0, k ? 1 : -1]
    const a = a0 + (i / n) * 2 * Math.PI, u = prof[Math.max(0, k - 1)], v = prof[Math.min(prof.length - 1, k + 1)]
    const dr = v[0] - u[0], dz = v[1] - u[1], l = Math.hypot(dr, dz) || 1
    const tw = lobes ? -lobes * amp * Math.sin(lobes * a) : 0
    const rx = Math.cos(a) + tw * Math.sin(a), ry = Math.sin(a) - tw * Math.cos(a), m = Math.hypot(rx, ry)
    return [(rx / m) * (dz / l), (ry / m) * (dz / l), -dr / l]
  }
  for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i < n; i++) {
    const a = pt(k, i), b = pt(k, i + 1), d = pt(k + 1, i + 1), e = pt(k + 1, i)
    if (prof[k][0] > 1e-3) part.tri(a, b, d, undefined, undefined, undefined, [nr(k, i), nr(k, i + 1), nr(k + 1, i + 1)])
    if (prof[k + 1][0] > 1e-3) part.tri(a, d, e, undefined, undefined, undefined, [nr(k, i), nr(k + 1, i + 1), nr(k + 1, i)])
  }
}
/** Oriented box: centre c, half-widths along u (hu) and across (hv). */
function box(part: Part, c: P2, u: P2, hu: number, hv: number, z0: number, z1: number, bottom = true, top = true) {
  const v: P2 = [-u[1], u[0]]
  const r: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]: number[]): P2 => [c[0] + u[0] * hu * i + v[0] * hv * j, c[1] + u[1] * hu * i + v[1] * hv * j])
  part.loft([r.map((p: P2) => at(p, z0)), r.map((p: P2) => at(p, z1))])
  if (top) part.cap(r.map((p: P2) => at(p, z1)), true)
  if (bottom) part.cap(r.map((p: P2) => at(p, z0)), false)
}
/** Thin bar between two 3D points, n-sided. */
function bar(part: Part, a: V3, b: V3, r0: number, r1: number, n = 4, open = false) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), w = d.map((x: number) => x / l) as V3
  const h: V3 = Math.abs(w[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const c = (p: V3, q: V3): V3 => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]
  let u = c(h, w); const m = Math.hypot(...u); u = u.map((x: number) => x / m) as V3
  const v = c(w, u)
  const ring = (p: V3, r: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => {
    const t = ((i + 0.5) / n) * 2 * Math.PI
    return [0, 1, 2].map((k: number) => p[k] + r * (u[k] * Math.cos(t) + v[k] * Math.sin(t))) as V3
  })
  const A = ring(a, r0), B = ring(b, r1)
  part.loft([A, B]); part.cap(A, false); if (!open) part.cap(B, true)
}

/** A vertical working plane on a wall: s along (to the right seen from outside), z up, o outwards. */
type Plane = { c: P2; u: P2; n: P2 }
const planeOf = (a: P2, b: P2): Plane => { const u = unit(a, b); return { c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u, n: [u[1], -u[0]] } }
const on = (w: Plane, s: number, z: number, o: number): V3 => [w.c[0] + w.u[0] * s + w.n[0] * o, w.c[1] + w.u[1] * s + w.n[1] * o, z]

/** Outline of an opening, counter-clockwise seen from outside, starting bottom right. */
function archPts(s0: number, hw: number, z0: number, spring: number, rise: number, n: number): P2[] {
  const o: P2[] = [[s0 - hw, z0], [s0 + hw, z0]]
  if (rise <= 0) return [...o, [s0 + hw, spring], [s0 - hw, spring]]
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI; o.push([s0 + hw * Math.cos(a), spring + rise * Math.sin(a)]) }
  return o
}
const ovalPts = (s0: number, z0: number, a: number, b: number, n: number): P2[] =>
  Array.from({ length: n }, (_: unknown, i: number): P2 => { const t = ((i + 0.5) / n) * 2 * Math.PI; return [s0 + a * Math.cos(t), z0 + b * Math.sin(t)] })
function pane(part: Part, w: Plane, pts: P2[], o = 0.06) {
  for (let i = 1; i + 1 < pts.length; i++) part.tri(on(w, ...pts[0], o), on(w, ...pts[i], o), on(w, ...pts[i + 1], o))
}
/** The side face of an outline's edge i, softly shaded where the outline curves. out 1 faces away, -1 inwards. */
function reveal(part: Part, w: Plane, pts: P2[], i: number, back: number, o: number, out: number) {
  const n = pts.length, j = (i + 1) % n
  const nor = (e: number): P2 => { const u = unit(pts[e], pts[(e + 1) % n]); return [u[1] * out, -u[0] * out] }
  const m = nor(i), soft = (e: number): V3 => {
    const q = nor(e), d = m[0] * q[0] + m[1] * q[1]
    const v: P2 = d > 0.55 && d < 0.9999 ? unit([0, 0], [m[0] + q[0], m[1] + q[1]]) : m
    return [w.u[0] * v[0], w.u[1] * v[0], v[1]]
  }
  const a = soft((i + n - 1) % n), b = soft(j), A = on(w, ...pts[i], back), B = on(w, ...pts[j], back), C = on(w, ...pts[j], o), D = on(w, ...pts[i], o)
  part.tri(A, B, C, undefined, undefined, undefined, [a, b, b]); part.tri(A, C, D, undefined, undefined, undefined, [a, b, a])
}
/** A raised frame round an outline: front face, outer and inner reveals. skipBase leaves the sill edge open. */
function frame(part: Part, w: Plane, inner: P2[], outer: P2[], o: number, back = 0, skipBase = false, deep = back) {
  const n = inner.length
  for (let i = skipBase ? 1 : 0; i < n; i++) {
    const j = (i + 1) % n
    part.quad(on(w, ...inner[i], o), on(w, ...outer[i], o), on(w, ...outer[j], o), on(w, ...inner[j], o))
    reveal(part, w, outer, i, back, o, 1); reveal(part, w, inner, i, deep, o, -1)
  }
  if (skipBase) for (const i of [0, 1]) {
    const a = inner[i], b = outer[i], q: V3[] = [on(w, ...a, back), on(w, ...b, back), on(w, ...b, o), on(w, ...a, o)]
    if (i === 0) part.quad(q[1], q[0], q[3], q[2]); else part.quad(q[0], q[1], q[2], q[3])
  }
}
/** A moulded surround as one splay, from the wall face up to its inner rim, and the deep reveal behind it. */
function splay(part: Part, w: Plane, inner: P2[], outer: P2[], o: number, open: boolean, deep = -DEEP) {
  const n = inner.length, dir = (i: number): V3 => { // slanted outwards, soft round the curve
    const e = (a: number): P2 => { const u = unit(outer[a], outer[(a + 1) % n]); return [u[1], -u[0]] }
    const a = e((i + n - 1) % n), b = e(i), soft = a[0] * b[0] + a[1] * b[1] > 0.5, m = soft ? unit([0, 0], [a[0] + b[0], a[1] + b[1]]) : unit([0, 0], [outer[i][0] - inner[i][0] || 1e-6, 0])
    return [w.u[0] * m[0] * 0.6 + w.n[0] * 0.8, w.u[1] * m[0] * 0.6 + w.n[1] * 0.8, m[1] * 0.6]
  }
  const N = inner.map((_: P2, i: number) => dir(i))
  for (let i = open ? 1 : 0; i < n; i++) {
    const j = (i + 1) % n, A = on(w, ...inner[i], o), B = on(w, ...outer[i], 0), C = on(w, ...outer[j], 0), E = on(w, ...inner[j], o)
    part.tri(A, B, C, undefined, undefined, undefined, [N[i], N[i], N[j]]); part.tri(A, C, E, undefined, undefined, undefined, [N[i], N[j], N[j]])
    reveal(part, w, inner, i, deep, o, -1)
  }
  if (open) for (const i of [0, 1]) part.tri(on(w, ...inner[i], 0), on(w, ...outer[i], 0), on(w, ...inner[i], o), undefined, undefined, undefined, [[0, 0, -1], [0, 0, -1], [0, 0, -1]])
}
/** A solid slab standing on the wall, from an outline that is convex or star-shaped about its middle. Edges listed in hidden get no side face. */
function slab(part: Part, w: Plane, pts: P2[], o: number, back = 0, hidden: number[] = []) {
  const c: P2 = [pts.reduce((s: number, p: P2) => s + p[0], 0) / pts.length, pts.reduce((s: number, p: P2) => s + p[1], 0) / pts.length]
  if (pts.length === 4) part.quad(on(w, ...pts[0], o), on(w, ...pts[1], o), on(w, ...pts[2], o), on(w, ...pts[3], o))
  pts.forEach((p: P2, i: number) => {
    const q = pts[(i + 1) % pts.length]
    if (pts.length !== 4) part.tri(on(w, ...c, o), on(w, ...p, o), on(w, ...q, o))
    if (hidden.includes(i)) return
    part.quad(on(w, ...p, back), on(w, ...q, back), on(w, ...q, o), on(w, ...p, o))
  })
}
/** A segmental hood: a bowed cornice bar over an opening. */
function hood(part: Part, w: Plane, s0: number, hw: number, z: number, rise: number, th: number, o: number, n = 3) {
  const lo: P2[] = [], hi: P2[] = []
  for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, y = rise * (1 - t * t); lo.push([s0 + t * hw, z + y]); hi.push([s0 + t * hw, z + y + th]) }
  for (let i = 0; i < n; i++) {
    part.quad(on(w, ...lo[i], o), on(w, ...lo[i + 1], o), on(w, ...hi[i + 1], o), on(w, ...hi[i], o))
  }
  const loop = [...lo, ...[...hi].reverse()]
  for (let i = 0; i < loop.length; i++) if (i !== n && i !== loop.length - 1) reveal(part, w, loop, i, 0, o, 1)
  part.quad(on(w, ...lo[0], 0), on(w, ...lo[0], o), on(w, ...hi[0], o), on(w, ...hi[0], 0))
  part.quad(on(w, ...lo[n], o), on(w, ...lo[n], 0), on(w, ...hi[n], 0), on(w, ...hi[n], o))
}
/** A pilaster strip without caps. */
function strip(part: Part, w: Plane, h: number, z0: number, z1: number, o: number, front = true) {
  if (front) part.quad(on(w, -h, z0, o), on(w, h, z0, o), on(w, h, z1, o), on(w, -h, z1, o))
  part.quad(on(w, h, z0, o), on(w, h, z0, 0), on(w, h, z1, 0), on(w, h, z1, o))
  part.quad(on(w, -h, z0, 0), on(w, -h, z0, o), on(w, -h, z1, o), on(w, -h, z1, 0))
}
const wbox = (part: Part, w: Plane, s0: number, s1: number, z0: number, z1: number, o: number, back = 0, hidden: number[] = []) => slab(part, w, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], o, back, hidden)
/** The same plane moved out (or, with a negative step, in). */
const push = (w: Plane, o: number): Plane => ({ ...w, c: add(w.c, w.n, o) })

// ------------------------------------------------------------------ stone
type Tone = 'S' | 'M' | 'D'
/** One sandstone in uneven courses: odd stones a shade browner, a few black, in small clusters and never as a stack.
 *  They are plates 6.5 cm in front of the plain face, one quad each. */
function mottle(k: Kit, a: P2, b: P2, z0: number, z1: number, p: number, base: Tone = 'S', course = 0.52, cut = z1, from = z0) { // only the part between from and cut shows
  const W = dist(a, b), m = Math.min(0.22, W * 0.12), w = W - 2 * m, u = unit(a, b), n: P2 = [u[1], -u[0]] // plates stay off the corners
  k[base].quad(at(a, from), at(b, from), at(b, cut), at(a, cut))
  if (!p) return
  let z = z0, run = 0, s = 0
  while (z < z1 - 0.01) {
    let e = z + course * (0.7 + 0.7 * rnd()); if (z1 - e < course * 0.6) e = z1
    if (rnd() < (run === 0 ? p : run < 3 ? 0.55 : 0)) {
      const x = rnd(), t: Tone = base === 'S' ? (x < 0.86 || course > 0.9 ? 'M' : 'D') : base === 'M' ? (x < 0.45 ? 'S' : 'D') : 'M'
      const l = Math.min(w, course * (1.1 + 1.6 * rnd())), free = w - l
      s = run ? Math.max(0, Math.min(free, s + (rnd() - 0.5) * 1.6 * course)) : rnd() < 0.5 ? free * rnd() : rnd() < 0.5 ? 0 : free
      const A = add(add(a, u, m + s), n, 0.065), B = add(add(a, u, m + s + l), n, 0.065)
      const lo = Math.max(z, from), hi = Math.min(e, cut); if (lo < hi - 0.01) k[t].quad(at(A, lo), at(B, lo), at(B, hi), at(A, hi)); run++
    } else run = 0
    z = e
  }
}
/** The faces of a closed plan in mottled stone; short faces stay whole, softly turned. */
function ringWall(k: Kit, poly: P2[], z0: number, z1: number, p: number, base: Tone, course = 0.55) {
  const L = poly.map((a: P2, i: number) => dist(a, poly[(i + 1) % poly.length]))
  band(k[base], poly.map((q: P2) => at(q, z0)), poly.map((q: P2) => at(q, z1)), false, (i: number) => L[i] < 1.8)
  poly.forEach((a: P2, i: number) => { if (L[i] >= 1.8) mottle(k, a, poly[(i + 1) % poly.length], z0, z1, p, base, course) })
}
/** A wall face with real openings, stacked on its middle line. Each is its right half, from the sill corner up to the crown. */
function holed(k: Kit, w: Plane, L: number, z0: number, z1: number, holes: P2[][], p: number) {
  const l = L / 2, hm = Math.max(...holes.flat().map((q: P2) => q[0])), c = l - hm > 0.7 ? hm + 0.12 : l, N: V3 = [w.n[0], w.n[1], 0]
  const t = (a: P2, b: P2, d: P2) => k.S.tri(on(w, ...a, 0), on(w, ...b, 0), on(w, ...d, 0), undefined, undefined, undefined, [N, N, N])
  const wallAt = (s: number): P2 => [w.c[0] + w.u[0] * s, w.c[1] + w.u[1] * s]
  if (c < l) { mottle(k, wallAt(-l), wallAt(-c), z0, z1, p); mottle(k, wallAt(c), wallAt(l), z0, z1, p) }
  let z = z0
  for (const h of holes) {
    const lo = h[0][1], hi = h[h.length - 1][1]
    if (lo > z + 0.01) mottle(k, wallAt(-c), wallAt(c), z, lo, p * 0.8)
    const top = Math.max(...h.map((q: P2) => q[0])), m = h.reduce((g: number, q: P2, i: number) => (q[0] >= top - 1e-6 ? i : g), 0)
    for (const s of [1, -1]) {
      const v = h.map((q: P2): P2 => [q[0] * s, q[1]]), A: P2 = [c * s, lo], B: P2 = [c * s, hi]
      const put = (a: P2, b: P2, d: P2) => (s > 0 ? t(a, b, d) : t(a, d, b))
      for (let i = 0; i < m; i++) put(A, v[i + 1], v[i])
      put(A, B, v[m])
      for (let i = m; i + 1 < v.length; i++) put(B, v[i + 1], v[i])
    }
    z = hi
  }
  if (z1 > z + 0.01) mottle(k, wallAt(-c), wallAt(c), z, z1, p * 0.8)
}
const archHole = (hw: number, sill: number, spring: number, rise: number, n = 3): P2[] =>
  [[hw, sill], ...Array.from({ length: n + 1 }, (_: unknown, i: number): P2 => { const a = (i / n) * Math.PI / 2; return [hw * Math.cos(a), spring + rise * Math.sin(a)] })]
const ovalHole = (z: number, a: number, b: number): P2[] => Array.from({ length: 5 }, (_: unknown, i: number): P2 => { const t = (i / 4 - 0.5) * Math.PI; return [a * Math.cos(t), z + b * Math.sin(t)] })
const DEEP = 0.4 // reveals
/** Glazing in a recess: a dark pane and a few flat bars 9 cm in front of it. */
function glazed(k: Kit, w: Plane, pts: P2[], hw: number, z0: number, spring: number, rise: number, nv: number, nh: number, s0 = 0) {
  const o = -DEEP, b = 0.055, bar4 = (a: P2, c: P2, d: P2, e: P2) => k.S.quad(on(w, ...a, o + 0.09), on(w, ...c, o + 0.09), on(w, ...d, o + 0.09), on(w, ...e, o + 0.09))
  pane(k.W, w, pts, o)
  for (let i = 1; i <= nv; i++) {
    const s = -hw + (2 * hw * i) / (nv + 1), z = spring + rise * Math.sqrt(Math.max(0, 1 - ((Math.abs(s) + b) / hw) ** 2)) + 0.03
    bar4([s0 + s - b, z0], [s0 + s + b, z0], [s0 + s + b, z], [s0 + s - b, z])
  }
  for (let i = 1; i <= nh; i++) { const z = z0 + ((spring - z0) * i) / (rise > 0 ? nh : nh + 1); bar4([s0 - hw, z - b], [s0 + hw, z - b], [s0 + hw, z + b], [s0 - hw, z + b]) }
}
/** Oval light with three crossing bars. */
function oculus(k: Kit, w: Plane, z: number, a: number, b: number, n: number) {
  pane(k.W, w, ovalPts(0, z, a, b, n), -DEEP)
  for (let i = 0; i < 3; i++) {
    const t = Math.PI / 6 + (i * Math.PI) / 3, d: P2 = [Math.cos(t), Math.sin(t)], e: P2 = [-d[1] * 0.045, d[0] * 0.045], x = d[0] * a, y = d[1] * b, f = -DEEP + 0.09
    k.S.quad(on(w, -x - e[0], z - y - e[1], f), on(w, x - e[0], z + y - e[1], f), on(w, x + e[0], z + y + e[1], f), on(w, -x + e[0], z - y + e[1], f))
  }
}
/** Curled ears that carry a hood down to the surround. */
function ears(part: Part, w: Plane, hw: number, z0: number, out: number, o: number, HW: number, Z: number, rise: number) {
  const top = (x: number) => Z + (rise * 4 / 3) * (1 - x / HW) + 0.05 // just inside the hood (half-width HW, foot Z)
  for (const s of [1, -1]) { const p: P2[] = [[(hw - 0.12) * s, z0], [(hw + out * 0.45) * s, z0], [(hw + out) * s, top(hw + out)], [(hw - 0.12) * s, top(hw - 0.12)]]; slab(part, w, s > 0 ? p : p.reverse(), o, 0, [s > 0 ? 2 : 0]) }
}
/** Flared capitals round every projecting pier of a plan, mitred at the corners. */
function capitals(part: Part, vs: Vert[], z0: number, z1: number, flare: number) {
  const n = vs.length, poly = vs.map((v: Vert) => v.p)
  const R = [[0, z0], [flare, z1 - 0.1], [0, z1]].map(([d, z]: number[]) => grow(poly, d).map((p: P2) => at(p, z)))
  const kind = (i: number) => vs[(i + n) % n].k
  for (let q = 0; q + 1 < R.length; q++) band(part, R[q], R[q + 1], false, (i: number) => kind(i) === 'p')
  for (let i = 0; i < n; i++) {
    if (kind(i) !== 'p') continue
    const j = (i + 1) % n
    if (kind(i - 1) !== 'p') part.tri(at(poly[i], z0), R[1][i], R[2][i])
    if (kind(j) !== 'p') part.tri(R[2][j], R[1][j], at(poly[j], z0))
  }
}

/** A wall panel between plan points with a real arched opening; inner points give its thickness. */
function pierced(out: Part, ins: Part, a: P2, b: P2, ai: P2, bi: P2, z0: number, z1: number, hw: number, sill: number, spring: number, n: number) {
  const w = planeOf(a, b), L = dist(a, b) / 2, wi = planeOf(ai, bi), Li = dist(ai, bi) / 2
  const th = (wi.c[0] - w.c[0]) * w.n[0] + (wi.c[1] - w.c[1]) * w.n[1]
  const arc = archPts(0, hw, sill, spring, hw, n).slice(2) // right springing to left springing
  const face = (part: Part, o: number, l: number, rev: boolean) => {
    const q = (p: P2[]) => { const v = p.map((x: P2) => on(w, x[0], x[1], o)); for (let i = 1; i + 1 < v.length; i++) rev ? part.tri(v[0], v[i + 1], v[i]) : part.tri(v[0], v[i], v[i + 1]) }
    if (sill > z0) q([[-l, z0], [l, z0], [l, sill], [-l, sill]])
    q([[hw, sill], [l, sill], [l, spring], [hw, spring]]); q([[-l, sill], [-hw, sill], [-hw, spring], [-l, spring]])
    const m = Math.floor(arc.length / 2)
    q([[l, spring], [l, z1], ...arc.slice(0, m + 1).reverse()].map((p: number[]): P2 => [p[0], p[1]]))
    q([[-l, z1], [-l, spring], ...arc.slice(m).reverse()].map((p: number[]): P2 => [p[0], p[1]]))
    q([[l, z1], [-l, z1], arc[m]])
  }
  face(out, 0, L, false); face(ins, th, Li, true)
  const edge: P2[] = [[hw, sill], ...arc, [-hw, sill]]
  for (let i = 0; i + 1 < edge.length; i++) ins.quad(on(w, ...edge[i], th), on(w, ...edge[i], 0), on(w, ...edge[i + 1], 0), on(w, ...edge[i + 1], th))
  if (sill > z0) ins.quad(on(w, -hw, sill, 0), on(w, hw, sill, 0), on(w, hw, sill, th), on(w, -hw, sill, th))
}

/** A soft three-sided limb through its joints, running to a point. */
function limb(part: Part, j: V3[], r: number[], foot = false) {
  const a = j[0], b = j[j.length - 1], d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], up = Math.abs(d[2]) > 0.8 * Math.hypot(...d)
  const cr = (p: V3, q: V3): V3 => { const c: V3 = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...c) || 1; return [c[0] / l, c[1] / l, c[2] / l] }
  const u = cr(d, up ? [1, 0, 0] : [0, 0, 1]), v = cr(d, u)
  const N = [0, 1, 2].map((i: number): V3 => { const t = (i / 3) * 2 * Math.PI, c = Math.cos(t), e = Math.sin(t); return [u[0] * c + v[0] * e, u[1] * c + v[1] * e, u[2] * c + v[2] * e] })
  const pt = (k: number, i: number): V3 => [j[k][0] + N[i][0] * r[k], j[k][1] + N[i][1] * r[k], j[k][2] + N[i][2] * r[k]]
  if (foot) part.tri(pt(0, 0), pt(0, 1), pt(0, 2), undefined, undefined, undefined, [[0, 0, -1], [0, 0, -1], [0, 0, -1]])
  for (let k = 0; k + 1 < j.length; k++) for (let i = 0; i < 3; i++) {
    const m = (i + 1) % 3
    if (r[k + 1] > 0) part.tri(pt(k, i), pt(k, m), pt(k + 1, m), undefined, undefined, undefined, [N[i], N[m], N[m]])
    else { part.tri(pt(k, i), pt(k, m), pt(k + 1, i), undefined, undefined, undefined, [N[i], N[m], N[i]]); continue }
    part.tri(pt(k, i), pt(k + 1, m), pt(k + 1, i), undefined, undefined, undefined, [N[i], N[m], N[i]])
  }
}

/** A robed figure about h tall, looking along f. */
function saint(k: Kit, c: P2, z: number, h: number, f: P2, detail: boolean, pose = Math.floor(rnd() * 5), light = false) {
  const x = rnd(), part = light || x < 0.14 ? k.S : x < 0.42 ? k.M : k.D, s = h / 3.5, v: P2 = [-f[1], f[0]]
  if (!detail) {
    const a = Math.atan2(f[1], f[0])
    lathe(part, c, [[0, z], [0.78 * s, z], [0.64 * s, z + 2.4 * s], [0, z + 2.95 * s]], 4, 0, 0, a + Math.PI / 4)
    lathe(part, c, [[0, z + 2.6 * s], [0.38 * s, z + 3.15 * s], [0, z + 3.6 * s]], 3, 0, 0, a)
    return
  }
  const lean = (pose % 3 - 1) * 0.12 * s
  const body: [number, number, number][] = [[0.66, 0, 0], [0.43, 1.7, 0.4], [0.54, 2.45, 0.8], [0, 3.02, 1]]
  const n = 5, ring = (q: [number, number, number]): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => {
    const t = ((i + 0.5) / n) * 2 * Math.PI, r = q[0] * s
    const a = r * Math.cos(t) * 0.8, b = r * Math.sin(t) * 1.12 + lean * q[2]
    return [c[0] + f[0] * a + v[0] * b, c[1] + f[1] * a + v[1] * b, z + q[1] * s]
  })
  const rings = body.map(ring)
  part.cap(rings[0], false)
  for (let q = 0; q + 1 < rings.length; q++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, N = (a: V3, m: number): V3 => [a[0] - c[0] - v[0] * lean * body[m][2], a[1] - c[1] - v[1] * lean * body[m][2], 0.1]
    const A = rings[q][i], B = rings[q][j], C = rings[q + 1][j], E = rings[q + 1][i]
    part.tri(A, B, C, undefined, undefined, undefined, [N(A, q), N(B, q), q + 2 < rings.length ? N(C, q + 1) : [0, 0, 1]])
    if (q + 2 < rings.length) part.tri(A, C, E, undefined, undefined, undefined, [N(A, q), N(C, q + 1), N(E, q + 1)])
  }
  const hc = add(c, v, lean * 1.15)
  lathe(part, hc, [[0, z + 2.8 * s], [0.27 * s, z + 3.18 * s], [0, z + 3.54 * s]], 5)
  const p3 = (a: number, b: number, zz: number): V3 => [c[0] + f[0] * a * s + v[0] * (b * s + lean), c[1] + f[1] * a * s + v[1] * (b * s + lean), z + zz * s]
  const arm = (side: number, e: V3, hnd: V3) => limb(part, [p3(0, side * 0.3, 2.42), p3(...e), p3(...hnd)], [0.2 * s, 0.2 * s, 0])
  const m = pose & 1 ? 1 : -1
  if (pose === 0) { arm(1, [0.15, 0.75, 1.95], [0.6, 0.35, 2.05]); arm(-1, [0.1, -0.85, 2.3], [0.45, -1.05, 2.95]) }
  else if (pose === 1) { arm(1, [0.2, 0.72, 1.9], [0.65, 0.2, 2.1]); arm(-1, [0.15, -0.75, 1.9], [0.6, -0.75, 1.5]); limb(part, [p3(0.62, -0.78, 0), p3(0.62, -0.7, 3.5)], [0.1 * s, 0], true) }
  else if (pose === 2) { arm(1, [0.2, 0.7, 1.9], [0.6, 0.1, 2.2]); arm(-1, [0.2, -0.7, 1.9], [0.6, -0.1, 2.0]); box(part, [p3(0.62, 0, 0)[0], p3(0.62, 0, 0)[1]], v, 0.26 * s, 0.1 * s, z + 1.9 * s, z + 2.45 * s) }
  else if (pose === 3) { arm(m, [0.3, m * 0.8, 2.1], [0.95, m * 0.75, 2.2]); arm(-m, [0, -m * 0.78, 1.9], [0.35, -m * 0.5, 1.5]) }
  else { arm(1, [0.1, 0.8, 1.95], [0.4, 0.95, 1.4]); arm(-1, [0.1, -0.9, 2.55], [0.1, -0.95, 3.25]) }
}
/** A seated figure (the four Virtues). */
function seated(k: Kit, c: P2, z: number, f: P2, detail: boolean) {
  const v: P2 = [-f[1], f[0]]
  lathe(k.D, c, [[0, z], [0.85, z], [0.7, z + 0.8], [0.4, z + 1.1], [0.5, z + 1.65], [0.18, z + 2], [0.24, z + 2.2], [0, z + 2.5]], detail ? 7 : 4)
  if (detail) { box(k.D, add(c, f, 0.7), v, 0.5, 0.35, z, z + 0.95); bar(k.D, [c[0] + v[0] * 0.4, c[1] + v[1] * 0.4, z + 1.6], [c[0] + v[0] * 1.1 + f[0] * 0.3, c[1] + v[1] * 1.1 + f[1] * 0.3, z + 2.1], 0.17, 0.1, 3) }
}

// ------------------------------------------------------------------ the aisle outline
/** Pilasters of the long walls: [centre from the middle, half-width]. */
const LONG: P2[] = [[20.5, 1.0], [14.1, 1.55], [7.05, 1.55], [0, 1.55], [-7.05, 1.55], [-14.1, 1.55], [-20.5, 1.0]]
function outline(detail: boolean): Vert[] {
  const N: Vert[] = []
  const w = (x: number, y: number) => N.push({ p: [x, y], k: 'w' }), p = (x: number, y: number) => N.push({ p: [x, y], k: 'p' })
  // the kind belongs to the edge that starts at the vertex, going east -> north -> west
  if (!detail) {
    const q: [number, number, EdgeKind][] = [[46.3, 2.9, 'p'], [47.1, 3.5, 'p'], [46.2, 5.0, 'w'], [43.4, 6.9, 'p'], [43.7, 8.3, 'p'], [41.2, 10.2, 'p'], [39.5, 10.5, 'w'], [39.6, 14.2, 'p'], [41.8, 15.6, 'p'],
      [39.7, 18.1, 'w'], [35.6, 21.9, 'p'], [34.3, 23.8, 'p'], [31.3, 23.3, 'w'], [28.3, 23.3, 'p'], [26.8, 23.8, 'p'], [26.8, 26.5, 'p'], [24.7, 26, 'w'], [-25.4, 26, 'p'], [-27.5, 26.5, 'p'], [-27.5, 23.6, 'p'],
      [-28.8, 23.2, 'w'], [-31.7, 23.2, 'p'], [-34.3, 23.7, 'p'], [-36, 21.7, 'w'], [-39.5, 18.2, 'p'], [-41.7, 16.4, 'p'], [-40.4, 14.2, 'w'], [-40.4, 10, 'p'], [-41.6, 8.8, 'w'], [-43.4, 7.1, 'p'], [-44.7, 6.0, 'w'], [-46.3, 3.7, 'p'], [-47, 1.9, 'w']]
    for (const [x, y, e] of q) N.push({ p: [x, y], k: e })
  } else {
  p(46.3, 2.9); p(47.2, 3.4); p(46.5, 5.2)
  w(45.2, 4.75); p(43.2, 6.6); p(43.9, 8.2); p(41.9, 8.75); p(41.2, 10.2)
  if (detail) { p(39.75, 10.3); w(39.35, 11.0); p(39.55, 14.0); p(41.2, 14.1) } else { w(39.5, 10.3); p(39.6, 14.2) }
  p(41.8, 15.6); p(39.9, 18.1); w(39.0, 18.1); p(35.6, 21.4); p(35.8, 22.4); p(34.3, 23.8)
  p(31.4, 23.85); w(31.3, 23.2); p(28.4, 23.2); p(28.3, 23.8); p(26.8, 23.8); p(26.8, 26.75); p(24.7, 26.75)
  w(24.7, 26.0)
  if (detail) for (const [c, h] of LONG) {
    p(CX + c + h, 26.0); p(CX + c + h, 26.8); p(CX + c - h, 26.8); w(CX + c - h, 26.0)
  }
  p(-25.4, 26.0); p(-25.4, 26.75); p(-27.5, 26.75); p(-27.5, 23.8); p(-28.8, 23.8)
  w(-28.8, 23.2); p(-31.7, 23.2); p(-31.9, 23.8); p(-34.3, 23.7); p(-36.0, 22.3)
  w(-36.0, 21.4); p(-39.4, 18.1); p(-40.2, 18.0); p(-41.7, 16.4)
  if (detail) { p(-41.1, 14.5); w(-40.25, 14.0); p(-40.25, 11.0); p(-40.4, 10.0) } else { w(-40.4, 14.4); p(-40.4, 10.0) }
  p(-41.4, 9.5); w(-42.1, 7.9)
  p(-43.4, 7.0); p(-44.5, 7.1)
  w(-44.6, 6.0); p(-46.0, 3.8); p(-46.8, 3.8); p(-47.2, 1.9)
  w(-46.8, 1.8)
  }
  const S = N.map((v: Vert): P2 => [v.p[0], -v.p[1]]).reverse()
  const kinds = N.map((v: Vert) => v.k)
  // mirrored: the edge from S[i] to S[i+1] is north edge n-2-i
  const n = N.length
  return [...N, ...S.map((q: P2, i: number): Vert => ({ p: q, k: i === n - 1 ? 'w' : kinds[n - 2 - i] }))]
}

// ------------------------------------------------------------------ the clerestory outline
type Bay = { a: P2; b: P2 }
function clerestory(detail: boolean): { poly: Vert[]; bays: Bay[]; piers: { c: P2; n: P2 }[] } {
  const R = 11.2, L = 18, poly: Vert[] = [], bays: Bay[] = [], piers: { c: P2; n: P2 }[] = []
  // arc length parameter round the stadium
  const pt = (t: number, o: number): P2 => {
    const q = Math.PI * R / 2, tot = 4 * (L + q)
    let u = ((t % tot) + tot) % tot
    const X = CX + 0.05
    if (u < q) { const a = u / R; return [X + L + (R + o) * Math.cos(a), (R + o) * Math.sin(a)] }
    u -= q
    if (u < 2 * L) return [X + L - u, R + o]
    u -= 2 * L
    if (u < 2 * q) { const a = Math.PI / 2 + u / R; return [X - L + (R + o) * Math.cos(a), (R + o) * Math.sin(a)] }
    u -= 2 * q
    if (u < 2 * L) return [X - L + u, -R - o]
    u -= 2 * L
    const a = 1.5 * Math.PI + u / R; return [X + L + (R + o) * Math.cos(a), (R + o) * Math.sin(a)]
  }
  const q = Math.PI * R / 2, half = 2 * (L + q), rad = Math.PI / 180
  const ts: number[] = []
  for (const s of [0, half]) ts.push(...[s + 19 * rad * R, s + 67.5 * rad * R, ...[14.4, 7.2, 0, -7.2, -14.4].map((x: number) => s + q + L - x), s + 2 * q + 2 * L - 67.5 * rad * R, s + 2 * q + 2 * L - 19 * rad * R])
  const h = 1.2, o = 0.5
  ts.forEach((t: number, i: number) => {
    if (detail) poly.push({ p: pt(t - h, 0), k: 'p' }, { p: pt(t - h, o), k: 'p' }, { p: pt(t + h, o), k: 'p' }, { p: pt(t + h, 0), k: 'w' })
    else if (Math.abs(t % half - half / 2) > 7.3 && i % 9 !== 2 && i % 9 !== 6) poly.push({ p: pt(t, 0), k: 'w' })
    const c = pt(t, 0.05), e = pt(t, 1.05); piers.push({ c, n: [e[0] - c[0], e[1] - c[1]] })
    const nt = i + 1 < ts.length ? ts[i + 1] : ts[0] + 2 * half
    const m = (t + nt) / 2, curved = nt - t > 7.5 || Math.abs(pt(m, 0)[1]) < R - 1e-6
    if (curved) { const a = pt(m - 2.35, 0), b = pt(m + 2.35, 0); poly.push({ p: a, k: 'w' }, { p: b, k: 'w' }); bays.push({ a, b }) }
    else bays.push({ a: pt(t + h, 0), b: pt(nt - h, 0) })
  })
  return { poly, bays, piers }
}

const mirror4 = (q: P2[]): P2[] => {
  // quarter x > 0, y > 0 counter-clockwise from the +x axis -> whole ring
  const h = [...q, ...[...q].reverse().map((p: P2): P2 => [-p[0], p[1]])]
  const r = [...h, ...[...h].reverse().map((p: P2): P2 => [p[0], -p[1]])]
  return r.filter((p: P2, i: number) => dist(p, r[(i + 1) % r.length]) > 1e-6)
}
const rel = (q: P2[]): P2[] => q.map((p: P2): P2 => [p[0] + T[0], p[1] + T[1]])

/** Walls round an outline between two heights; pilasters are the same stone as the wall. */
function walls(k: Kit, vs: Vert[], z0: number, z1: number, p: number, detail: boolean, skip: (i: number) => boolean = () => false, cap = z1) { // cap: foot of the capitals, which replace the pier behind them
  vs.forEach((v: Vert, i: number) => {
    if (skip(i)) return
    const q = vs[(i + 1) % vs.length].p, L = dist(v.p, q)
    mottle(k, v.p, q, z0, z1, !detail ? (v.k === 'p' && L > 1.6 ? p : 0) : L < 1.1 ? 0 : p, 'S', detail ? 0.52 : 1.1, v.k === 'p' ? cap : z1)
  })
}

/** Balustrade: solid piers, open balusters between, coping. */
function balustrade(k: Kit, vs: Vert[], z0: number, z1: number, inn: number, dark: number, open: boolean, skip: (m: P2) => boolean, flat: (p: P2) => boolean = () => false) {
  const poly = vs.map((v: Vert) => v.p), A = grow(poly, -0.12)
  // behind a shallow pier the inner face runs straight on
  const back = vs.map((v: Vert, i: number): P2 => {
    const a = vs[(i + vs.length - 1) % vs.length], b = vs[(i + 1) % vs.length]
    if (!open || !flat(v.p) || v.k !== 'p' || a.k !== 'p') return v.p
    return dist(a.p, v.p) < 0.95 ? a.p : dist(b.p, v.p) < 0.95 ? b.p : v.p
  }), B = grow(back, -inn)
  const n = vs.length
  const cop = 0.32, foot = 0.55
  const bay = (e: number) => open && vs[e].k !== 'p' && dist(poly[e], poly[(e + 1) % n]) >= 2 // carries balusters
  const solid = (i: number, a: number, b: number, D: boolean, top: boolean) => {
    const j = (i + 1) % n, m = D ? k.M : k.S
    const c = a === z0 ? a - 0.28 : a // runs down behind the cornice
    m.quad(at(A[i], c), at(A[j], c), at(A[j], b), at(A[i], b))
    if (dist(B[i], B[j]) > 1e-4) m.quad(at(B[j], a), at(B[i], a), at(B[i], b), at(B[j], b))
    if (top && dist(B[i], B[j]) > 1e-4) m.quad(at(A[i], b), at(A[j], b), at(B[j], b), at(B[i], b)); else if (top) m.tri(at(A[i], b), at(A[j], b), at(B[j], b))
    if (bay(i)) return
    if (skip(poly[(i + n - 1) % n]) || bay((i + n - 1) % n)) m.quad(at(B[i], c), at(A[i], c), at(A[i], b), at(B[i], b))
    if (skip(poly[j]) || bay(j)) m.quad(at(A[j], c), at(B[j], c), at(B[j], b), at(A[j], b))
  }
  if (!open) { vs.forEach((v: Vert, i: number) => { if (!skip(poly[i])) solid(i, z0, z1, v.k === 'p' || rnd() < dark, true) }); return }
  const Ao = grow(poly, 0.02), Bo = grow(back, -inn - 0.03)
  let tone = false // a pier and the stub beside it keep one tone
  vs.forEach((v: Vert, i: number) => {
    const j = (i + 1) % n, L = dist(poly[i], poly[j]), mid: P2 = [(poly[i][0] + poly[j][0]) / 2, (poly[i][1] + poly[j][1]) / 2]
    if (skip(poly[i])) return
    const D = i && L < 6 && !bay((i + n - 1) % n) && (v.k !== 'p' || vs[i - 1].k === 'p' || dist(poly[i - 1], v.p) < 1.9) ? tone : i > 0 && i < n - 1 && rnd() < dark, C = k.D
    tone = D
    if (v.k === 'p' || L < 2) { solid(i, z0, z1, D, true); return }
    // coping, a little proud
    C.quad(at(Ao[i], z1 - cop), at(Ao[j], z1 - cop), at(Ao[j], z1), at(Ao[i], z1))
    C.quad(at(Bo[j], z1 - cop), at(Bo[i], z1 - cop), at(Bo[i], z1), at(Bo[j], z1))
    C.quad(at(Ao[i], z1), at(Ao[j], z1), at(Bo[j], z1), at(Bo[i], z1))
    if (!bay((i + n - 1) % n)) C.quad(at(Bo[i], z1 - cop), at(Ao[i], z1 - cop), at(Ao[i], z1), at(Bo[i], z1))
    if (!bay(j)) C.quad(at(Ao[j], z1 - cop), at(Bo[j], z1 - cop), at(Bo[j], z1), at(Ao[j], z1))
    C.quad(at(Ao[j], z1 - cop), at(Ao[i], z1 - cop), at(Bo[i], z1 - cop), at(Bo[j], z1 - cop))
    solid(i, z0, z0 + foot, D, true)
    const u = unit(poly[i], poly[j]), cen: P2 = add(mid, [u[1], -u[0]], -(inn + 0.12) / 2)
    const e = 0.2
    const cnt = Math.max(3, Math.round((L - 2 * e) / 1.6)), lo = z0 + foot, hi = z1 - cop
    for (let c = 0; c < cnt; c++) {
      const p = add(cen, u, ((c + 0.5) / cnt - 0.5) * (L - 2 * e)), part = rnd() < 0.5 ? k.S : k.M
      lathe(part, p, [[0.14, lo], [0.28, lo + (hi - lo) * 0.38], [0.13, hi]], 3, 0, 0, Math.atan2(u[1], u[0]) + Math.PI / 2)
    }
  })
}

/** Column with base and capital, its shaft in two uneven tones. */
function column(k: Kit, c: P2, r: number, z0: number, z1: number, detail: boolean, cap: number, base: Tone = 'S') {
  if (!detail) { lathe(k[base], c, [...(z0 > 1 ? [[0, z0] as [number, number]] : []), [r, z0], [r * 0.92, z1], ...(z1 < 35 ? [[0, z1] as [number, number]] : [])], 5); return }
  const n = r > 0.5 ? 8 : 6, odd: Tone = base === 'S' ? 'M' : base === 'M' ? 'D' : 'M', end: Tone = base === 'S' ? 'M' : 'D'
  lathe(k[end], c, [[0, z0], [r * 1.35, z0], [r, z0 + r * 0.9]], n)
  const b = z0 + r * 0.9, e = z1 - cap, x = 0.25 + 0.5 * rnd(), flip = rnd() < 0.5, rr = (t: number): [number, number] => [r * (1 - 0.1 * t), b + (e - b) * t]
  lathe(k[flip ? odd : base], c, [rr(0), rr(x)], n); lathe(k[flip ? base : odd], c, [rr(x), rr(1)], n)
  lathe(k[end], c, [[r * 0.9, z1 - cap], [r * 1.45, z1], [0, z1]], n)
}

/** Lead sheet curve and buttress wall between the tower and the aisle parapet. */
function volute(k: Kit, side: number, detail: boolean) {
  const n = detail ? 9 : 4, x0 = 36.4, x1 = 38.3, top = 31.2, foot = 19.4, y0 = 9.2, y1 = 15.6
  const c: P2[] = Array.from({ length: n + 1 }, (_: unknown, i: number): P2 => { const t = (i / n) * Math.PI / 2; return [y1 - (y1 - y0 - 0.9) * Math.cos(t), top - (top - foot) * Math.sin(t)] })
  const v = (x: number, y: number, z: number): V3 => [x, side * y, z]
  const q = (m: Part, a: V3, b: V3, d: V3, e: V3) => side > 0 ? m.quad(a, b, d, e) : m.quad(e, d, b, a)
  for (let i = 0; i < n; i++) {
    const [a, b] = [c[i], c[i + 1]]
    q(k.S, v(x1, y0 - 1, a[1]), v(x1, y0 - 1, b[1]), v(x1, b[0], b[1]), v(x1, a[0], a[1]))
    q(k.S, v(x0, a[0], a[1]), v(x0, b[0], b[1]), v(x0, y0 - 1, b[1]), v(x0, y0 - 1, a[1]))
    q(k.S, v(x1, a[0], a[1]), v(x1, b[0], b[1]), v(x0, b[0], b[1]), v(x0, a[0], a[1]))
  }
  q(k.S, v(x1, y0 - 1, foot), v(x1, y0 - 1, 17), v(x1, y1, 17), v(x1, y1, foot))
  q(k.S, v(x0, y1, foot), v(x0, y1, 17), v(x0, y0 - 1, 17), v(x0, y0 - 1, foot))
  q(k.S, v(x1, y1, foot), v(x1, y1, 17), v(x0, y1, 17), v(x0, y1, foot))
  // the rolled head under its lead cover
  const m = detail ? 10 : 5, r = 1.25, cy = y0 + 1.0, cz = top + 1.0
  const ring = (x: number): V3[] => Array.from({ length: m }, (_: unknown, i: number): V3 => { const t = (i / m) * 2 * Math.PI; return v(x, cy + r * Math.cos(t), cz + r * Math.sin(t)) })
  const A = ring(x0 - 0.25), B = ring(x1 + 0.25)
  for (let i = 0; i < m; i++) {
    const j = (i + 1) % m, up = i / m < 0.5
    q(up ? k.R : k.D, A[i], A[j], B[j], B[i])
    if (i > 0 && j !== 0) { if (side < 0) { k.S.tri(B[0], B[j], B[i]); k.S.tri(A[0], A[i], A[j]) } else { k.S.tri(B[0], B[i], B[j]); k.S.tri(A[0], A[j], A[i]) } }
  }
}

function build(detail: boolean): Kit {
  seed = 11
  const dark = new Part() // blackened stone and the dark roofs share one material
  const k: Kit = { S: new Part(), M: new Part(), D: dark, R: dark, P: new Part(), W: new Part(), G: new Part() }

  // ---------------------------------------------------------------- aisles
  const O = outline(detail), oP = O.map((v: Vert) => v.p)
  if (detail) {
    ringWall(k, grow(oP, 0.42), 0, 2.1, 0.4, 'D', 0.7); sweep(k.D, oP, [[0.42, 2.1], [0, 2.7]])
    const cutBay = (i: number) => { const a = O[i], b = O[(i + 1) % O.length].p, L = dist(a.p, b), c = planeOf(a.p, b).c; return a.k === 'w' && L >= 1.4 && L < 20 && !(c[1] < -25 && c[0] < -21) }
    walls(k, O, 2.7, 14.4, 0.2, true, cutBay, 13.15)
    capitals(k.M, O, 13.15, 14.4, 0.42)
    // architrave, frieze, cornice
    sweep(k.S, oP, [[0, 14.4], [0.05, 16.1], [0.85, 17]])
    sweep(k.D, oP, [[0.85, 17], [0.85, 17.25], [-0.12, 17.65]])
  } else {
    walls(k, O, 0, 14.9, 0.1, false)
    sweep(k.S, oP, [[0, 14.9], [0.85, 17.1]])
    sweep(k.D, oP, [[0.85, 17.1], [-0.12, 17.65]])
  }
  const underTower = (p: P2) => p[0] > 39.3 && Math.abs(p[1]) < 10.25
  fan(k.R, grow(O.map((v: Vert) => v.p), 0.25), [CX, 0], 17.47, true) // deck under the aisle roof
  balustrade(k, O, 17.6, 20.1, 0.75, 0.35, detail, underTower, (p: P2) => Math.abs(p[1]) > 25.9 && Math.abs(p[0]) < 22)
  // the tower side of the parapet is a solid attic
  const attic = O.filter((v: Vert) => v.p[0] > 39.3 && Math.abs(v.p[1]) < 10.35).map((v: Vert) => v.p)
  {
    const s = [...attic.filter((p: P2) => p[1] < 0).sort((a: P2, b: P2) => a[1] - b[1]), ...attic.filter((p: P2) => p[1] > 0).sort((a: P2, b: P2) => a[1] - b[1])]
    const inset = s.map((p: P2): P2 => { const d = unit(p, T); return add(p, d, 0.35) })
    const poly: P2[] = [...inset, [37.4, inset[inset.length - 1][1]], [37.4, inset[0][1]]]
    if (detail) ringWall(k, poly, 17.3, 20.4, 0.14, 'S'); else sweep(k.S, poly, [[0, 17.3], [0, 20.4]])
    sweep(k.D, poly, [[0, 20.4], [0.2, 20.5], [0.2, 20.8], [-0.4, 21.1]])
    fan(k.D, grow(poly, -0.4), T, 21.1, true)
  }

  // ---------------------------------------------------------------- aisle roof and its pale stepped collar
  const C = clerestory(detail), cP = C.poly.map((v: Vert) => v.p)
  const near = (p: P2, r: number): P2 => {
    const x = Math.max(CX - 18, Math.min(CX + 18, p[0])), d = unit([x, 0], p); return [x + d[0] * r, d[1] * r]
  }
  {
    // the parapet's inner line, without the pilaster steps, taken all round
    const raw = grow(oP, detail ? -0.88 : -0.4).filter((p: P2, i: number) => detail ? O[i].k === 'w' || O[(i + oP.length - 1) % oP.length].k === 'w' || Math.abs(p[1]) < 25 : true)
    const pts: P2[] = []
    raw.forEach((p: P2) => { const l = pts[pts.length - 1]; if (!l || dist(l, p) > (detail ? 0.9 : 1.7)) pts.push(p) })
    // fan rounded ends: add points where the inner ring would cut a corner
    const ring: P2[] = []
    pts.forEach((p: P2, i: number) => {
      const q = pts[(i + 1) % pts.length]; ring.push(p)
      const a = near(p, 1), b = near(q, 1), x1 = CX + 18, x0 = CX - 18
      if ((p[0] - x1) * (q[0] - x1) < 0) ring.push([x1, p[1] + (q[1] - p[1]) * (x1 - p[0]) / (q[0] - p[0])])
      else if ((p[0] - x0) * (q[0] - x0) < 0) ring.push([x0, p[1] + (q[1] - p[1]) * (x0 - p[0]) / (q[0] - p[0])])
      else if (dist(a, b) > 0.45 && Math.max(Math.abs(p[0] - CX), Math.abs(q[0] - CX)) > 18.5) ring.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2])
    })
    for (let i = 0; i < ring.length; i++) { // no folds: drop the outer end of an edge that runs back against the clerestory
      const p = ring[i], q = ring[(i + 1) % ring.length], a = near(p, 14.6), b = near(q, 14.6)
      const u: P2 = [q[0] - p[0], q[1] - p[1]], d: P2 = [(a[0] + b[0] - p[0] - q[0]) / 2, (a[1] + b[1] - p[1] - q[1]) / 2]
      if ((u[0] * d[1] - u[1] * d[0]) / Math.hypot(...u) / Math.hypot(...d) > 0.35) continue
      ring.splice(dist(p, a) > dist(q, b) ? i : (i + 1) % ring.length, 1); i = -1
    }
    const step = (r: number, z: number): V3[] => ring.map((p: P2) => at(near(p, r), z))
    band(k.R, ring.map((p: P2) => at(p, detail ? 17.95 : 17.3)), detail ? step(14.6, 22.5) : step(15, 22.35), true)
    if (detail) {
      { const q = [step(15.02, 22.25), step(14.9, 22.75), step(13.0, 23.1), step(11.0, 23.95)]; for (let i = 0; i < 3; i++) band(k.S, q[i], q[i + 1]) }
    } else band(k.S, step(15, 22.35), step(11, 23.95))
    // skirt so the roof edge closes against the parapet
    if (detail) k.R.loft([ring.map((p: P2) => at(p, 17.3)), ring.map((p: P2) => at(p, 17.95))])
  }

  // ---------------------------------------------------------------- clerestory
  if (detail) {
    sweep(k.D, cP, [[0.18, 23.4], [0.18, 25.1], [0, 25.3]])
    walls(k, C.poly, 25.3, 34.3, 0.23, true, (i: number) => C.bays.some((b: Bay) => dist(C.poly[i].p, b.a) < 1e-6), 33.2)
    capitals(k.M, C.poly, 33.2, 34.3, 0.4)
    sweep(k.S, cP, [[0, 34.3], [0.05, 35.6], [0.75, 36.3]])
    sweep(k.D, cP, [[0.75, 36.3], [0.75, 36.5], [-0.12, 37]])
  } else {
    walls(k, C.poly, 23.4, 34.6, 0, false)
    for (const p of C.piers) strip(k.S, { c: add(p.c, p.n, -0.2), u: [-p.n[1], p.n[0]], n: p.n }, 1.15, 23.4, 35.8, 0.65)
    sweep(k.S, cP, [[0, 34.6], [0.7, 36.4]]); sweep(k.D, cP, [[0.7, 36.4], [-0.12, 36.95]])
  }
  fan(k.R, grow(C.poly.map((v: Vert) => v.p), 0.3), [CX, 0], 36.6, true) // deck: nothing shows through behind the cornice
  balustrade(k, C.poly, 36.9, 39.2, 0.7, 0.5, detail, () => false, () => true)
  {
    const inner = (r: number, z: number, m: number): V3[] => {
      const o: V3[] = []
      for (const s of [1, -1]) for (let i = 0; i <= m; i++) { const a = -Math.PI / 2 + (i / m) * Math.PI; o.push([CX + s * 18 + s * r * Math.cos(a), s * r * Math.sin(a), z]) }
      return o
    }
    const m = detail ? 12 : 6, r = 10.62
    const A = inner(r, 37.35, m), B = inner(0.0, 43.7, m)
    k.R.loft([inner(r, 36.4, m), A]); band(k.R, A, B)
    if (detail) { // standing seams on the ridge and hips
      bar(k.R, [CX - 18, 0, 43.7], [CX + 18, 0, 43.7], 0.16, 0.16, 4)
    }
  }
  for (const p of C.piers) {
    const u: P2 = [-p.n[1], p.n[0]]
    saint(k, add(p.c, p.n, detail ? -0.05 : 0.0), detail ? 39.42 : 39.15, 3.3, p.n, detail)
    if (detail) {
      box(k.D, add(p.c, p.n, -0.03), u, 0.75, 0.52, 39.18, 39.44)
      // swept foot under the pilaster
      const w: Plane = { c: add(p.c, p.n, -0.05), u, n: p.n }
      const f: P2[] = [[0.5, 25.4], [0.75, 24.6], [1.25, 24.0], [1.75, 23.7]]
      for (let i = 0; i < 3; i++) {
        const [a, b] = [f[i], f[i + 1]]
        k.P.quad(on(w, -0.55, b[1], b[0]), on(w, 0.55, b[1], b[0]), on(w, 0.55, a[1], a[0]), on(w, -0.55, a[1], a[0]))
        k.D.quad(on(w, 0.55, 23.2, b[0]), on(w, 0.55, 23.2, a[0]), on(w, 0.55, a[1], a[0]), on(w, 0.55, b[1], b[0]))
        k.D.quad(on(w, -0.55, 23.2, a[0]), on(w, -0.55, 23.2, b[0]), on(w, -0.55, b[1], b[0]), on(w, -0.55, a[1], a[0]))
      }
      k.D.quad(on(w, -0.55, 23.2, 1.75), on(w, 0.55, 23.2, 1.75), on(w, 0.55, 23.7, 1.75), on(w, -0.55, 23.7, 1.75))
    }
  }
  for (const b of C.bays) {
    const w = planeOf(b.a, b.b)
    if (!detail) {
      pane(k.W, w, archPts(0, 1.45, 25.6, 28.6, 1.4, 4)); pane(k.W, w, ovalPts(0, 33.0, 1.0, 1.05, 6))
      continue
    }
    // a round-headed light between two square ones, behind free posts
    holed(k, w, dist(b.a, b.b), 25.3, 34.3, [[[2.2, 25.65], [2.2, 28.5], [1.2, 28.5], ...archHole(1.2, 28.7, 28.7, 1.2).slice(1)], ovalHole(33.0, 1.0, 1.08)], 0.17)
    glazed(k, w, archPts(0, 1.02, 25.78, 28.7, 1.02, 6), 1.02, 25.78, 28.7, 1.02, 3, 3)
    splay(k.S, w, archPts(0, 1.02, 25.78, 28.7, 1.02, 6), archPts(0, 1.36, 25.78, 28.7, 1.36, 6), 0.3, true)
    for (const s of [-1, 1]) k.S.quad(on(w, s * 1.36, 25.78, s > 0 ? 0 : -DEEP), on(w, s * 1.36, 25.78, s > 0 ? -DEEP : 0), on(w, s * 1.36, 28.35, s > 0 ? -DEEP : 0), on(w, s * 1.36, 28.35, s > 0 ? 0 : -DEEP))
    for (const s of [-1, 1]) {
      glazed(k, w, archPts(s * 1.74, 0.39, 25.78, 28.32, 0, 0), 0.39, 25.78, 28.32, 0, 0, 2, s * 1.74)
      wbox(k.S, w, s > 0 ? 1.22 : -2.32, s > 0 ? 2.32 : -1.22, 28.32, 28.72, 0.36, -DEEP)
      wbox(k.S, w, s * 2.22 - 0.1, s * 2.22 + 0.1, 25.78, 28.32, 0.26, -DEEP, [0, 2])
    }
    wbox(k.S, w, -2.38, 2.38, 25.42, 25.78, 0.4, -DEEP)
    ears(k.S, w, 1.3, 29.7, 0.4, 0.42, 1.95, 30.55, 0.6)
    hood(k.S, w, 0, 1.95, 30.55, 0.6, 0.32, 0.62)
    slab(k.M, w, [[-0.35, 30.12], [0.35, 30.12], [0.55, 30.9], [-0.55, 30.9]], 0.5)
    oculus(k, w, 33.0, 0.8, 0.88, 8)
    splay(k.S, w, ovalPts(0, 33.0, 0.8, 0.88, 8), ovalPts(0, 33.0, 1.18, 1.26, 8), 0.32, false)
  }

  // ---------------------------------------------------------------- aisle bays
  type Edge = { a: P2; b: P2 }
  const edges: Edge[] = O.map((v: Vert, i: number) => ({ v, a: v.p, b: O[(i + 1) % O.length].p })).filter((e: { v: Vert; a: P2; b: P2 }) => e.v.k === 'w' && dist(e.a, e.b) < 20)
  if (!detail) for (const s of [1, -1]) { // the long walls of the low model are flat, with pilaster strips
    const xs = [24.7, ...LONG.flatMap(([c, h]: P2) => [CX + c + h, CX + c - h]), -25.4]
    for (let i = 0; i < xs.length; i += 2) edges.push(s > 0 ? { a: [xs[i], 26], b: [xs[i + 1], 26] } : { a: [xs[i + 1], -26], b: [xs[i], -26] })
    LONG.forEach(([c, h]: P2) => {
      strip(k.S, planeOf([CX + c + s, s * 26], [CX + c - s, s * 26]), h, 0, 16.4, 0.6, false)
      mottle(k, [CX + c + s * h, s * 26.6], [CX + c - s * h, s * 26.6], 0, 16.4, 0.1, 'S', 1.1)
    })
  }
  for (const e of edges) {
    const w = planeOf(e.a, e.b), L = dist(e.a, e.b), [x, y] = w.c, ay = Math.abs(y)
    if (L < 1.4) continue
    if (x > 45 && ay < 1) { // portal, sill at the top of its steps
      const Z = 2.6
      const wd = detail ? push(w, -0.56) : w
      pane(k.D, wd, archPts(0, 1.55, Z, 7.7, 0, 0)); pane(k.W, wd, archPts(0, 1.55, 7.7, 9.2, 0, 0))
      if (detail) {
        k.S.quad(on(w, -1.6, 2.7, 0), on(w, 1.6, 2.7, 0), on(w, 1.6, 2.7, -0.56), on(w, -1.6, 2.7, -0.56)) // threshold
        holed(k, w, L, 2.7, 14.4, [[[1.75, 2.7], [1.75, 9.4], [0, 9.4]]], 0.25)
        for (const s of [-1, 1]) { wbox(k.M, wd, s * 0.8 - 0.55, s * 0.8 + 0.55, Z + 0.4, Z + 2.2, 0.13, 0.06); wbox(k.M, wd, s * 0.8 - 0.55, s * 0.8 + 0.55, Z + 2.7, Z + 4.9, 0.13, 0.06) }
        frame(k.S, w, archPts(0, 1.55, Z, 9.2, 0, 0), archPts(0, 2.0, Z, 9.65, 0, 0), 0.45, 0, true, -0.56)
        wbox(k.S, w, -2.35, 2.35, 9.75, 10.35, 0.75); wbox(k.S, wd, -1.55, 1.55, 7.6, 7.78, 0.2, 0.06)
        frame(k.S, w, archPts(0, 1.0, 10.6, 12.5, 0.85, 8), archPts(0, 1.35, 10.6, 12.5, 1.2, 8), 0.3, 0, true)
        hood(k.S, w, 0, 1.7, 13.35, 0.5, 0.28, 0.42)
      } else wbox(k.S, w, -2.3, 2.3, 9.4, 10.1, 0.6)
      // broken pediment and the electoral arms breaking the parapet
      const f: Plane = { c: add([46.7, 0], [1, 0], 0), u: [0, 1], n: [1, 0] }
      const shield: P2[] = [[-0.5, 16.9], [0.5, 16.9], [1.35, 18.2], [1.5, 19.8], [0.9, 21.0], [0, 21.4], [-0.9, 21.0], [-1.5, 19.8], [-1.35, 18.2]]
      slab(k.S, f, shield, 0.35, -1.6)
      if (detail) {
        slab(k.M, f, shield.map((p: P2): P2 => [p[0] * 0.62, 19.2 + (p[1] - 19.2) * 0.62]), 0.55, 0.3)
        slab(k.G, f, [[-0.55, 21.55], [0.55, 21.55], [0.75, 22.3], [0.3, 22.15], [0, 22.55], [-0.3, 22.15], [-0.75, 22.3]], 0.1, -0.4)
        for (const [a, b, c] of [[0, 6, 5], [0, 5, 4], [0, 4, 3], [0, 3, 1], [1, 3, 2]]) { const t: P2[] = [[-0.55, 21.55], [0.55, 21.55], [0.75, 22.3], [0.3, 22.15], [0, 22.55], [-0.3, 22.15], [-0.75, 22.3]]; k.G.tri(on(f, ...t[a], -0.4), on(f, ...t[b], -0.4), on(f, ...t[c], -0.4)) }
        for (const s of [-1, 1]) {
          const n = 5
          for (let i = 0; i < n; i++) {
            const g = (t: number): P2 => [s * (1.7 + 2.9 * t), 17.5 + 2.1 * Math.sqrt(1 - t * t * 0.92)]
            const a = g(i / n), b = g((i + 1) / n), r: P2[] = s > 0 ? [[a[0], 17.3], [b[0], 17.3], b, a] : [[b[0], 17.3], [a[0], 17.3], a, b]
            slab(k.S, f, r, 0.3, -1.4)
          }
        }
      }
      continue
    }
    const tower = x > 42, long = ay > 25, diag = !long && !tower && Math.abs(Math.abs(w.u[0]) - Math.abs(w.u[1])) < 0.35 && ay > 15
    if (long) {
      if (y < 0 && x < -21) continue // plain wall: the bridge to the Residenzschloss lands here
      const nr = L < 3.7 ? 0.78 : 0.88
      if (!detail) { pane(k.W, w, archPts(0, nr + 0.12, 10.4, 13.3, 0, 0)); pane(k.W, w, archPts(0, nr + 0.16, 4.2, 8.3, 0, 0)) }
      else {
        const lo = nr + 0.04
        holed(k, w, L, 2.7, 14.4, [archHole(lo + 0.16, 4.15, 8.05, 0.42), archHole(nr + 0.16, 10.35, 12.95, 0.56)], 0.17)
        glazed(k, w, archPts(0, nr, 10.48, 12.9, 0.45, 4), nr, 10.48, 12.9, 0.45, 2, 2)
        splay(k.S, w, archPts(0, nr, 10.48, 12.9, 0.45, 4), archPts(0, nr + 0.32, 10.48, 12.9, 0.75, 4), 0.28, true)
        slab(k.S, w, [[-nr - 0.6, 13.62], [nr + 0.6, 13.62], [nr + 0.6, 13.86], [0, 14.34], [-nr - 0.6, 13.86]], 0.5)
        wbox(k.S, w, -nr - 0.45, nr + 0.45, 10.1, 10.48, 0.4, -DEEP)
        glazed(k, w, archPts(0, lo, 4.28, 8.0, 0.3, 4), lo, 4.28, 8.0, 0.3, 2, 3)
        splay(k.S, w, archPts(0, lo, 4.28, 8.0, 0.3, 4), archPts(0, nr + 0.36, 4.28, 8.0, 0.62, 4), 0.28, true)
        ears(k.S, w, nr + 0.3, 8.0, 0.3, 0.34, nr + 0.65, 8.9, 0.42)
        hood(k.S, w, 0, nr + 0.65, 8.9, 0.42, 0.28, 0.55)
        wbox(k.S, w, -nr - 0.45, nr + 0.45, 3.9, 4.28, 0.4, -DEEP)
        // side door in the bay next to the corner on the river side ("Eingang D")
        if (y > 0 && x > 21) {
          pane(k.D, w, archPts(0, 0.72, 0.4, 2.75, 0.5, 6), 0.57)
          frame(k.S, w, archPts(0, 0.72, 0.4, 2.75, 0.5, 6), archPts(0, 1.0, 0.4, 2.75, 0.8, 6), 0.7, 0, true)
        }
      }
      continue
    }
    if (tower || diag) { // niche with an evangelist or a Father of the Church
      const hw = tower ? 0.95 : 1.1
      pane(detail ? k.M : k.D, w, archPts(0, hw, 3.68, 6.7, hw, detail ? 6 : 5), detail ? -0.6 : 0.06)
      if (detail) {
        holed(k, w, L, 2.7, 14.4, [archHole(hw + 0.18, 3.5, 6.7, hw + 0.18), ...(tower || L < 2.3 ? [] : [ovalHole(11.6, 1.16, 0.86)])], 0.17)
        splay(k.S, w, archPts(0, hw, 3.68, 6.7, hw, 6), archPts(0, hw + 0.4, 3.68, 6.7, hw + 0.4, 6), 0.4, true, -0.6)
        ears(k.S, w, hw + 0.3, 7.4, 0.42, 0.44, hw + 0.8, 8.6, 0.55)
        hood(k.S, w, 0, hw + 0.8, 8.6, 0.55, 0.34, 0.66)
      }
      wbox(k.S, w, -hw - 0.5, hw + 0.5, 3.3, 3.68, 0.72, detail ? -0.6 : 0)
      saint(k, add(w.c, w.n, detail ? 0.08 : 0.38), 3.66, 3.3, w.n, detail, 2, true)
      if (tower) { if (detail) { slab(k.S, w, ovalPts(0, 11.6, 0.8, 1.15, 8), 0.4); slab(k.M, w, ovalPts(0, 11.6, 0.42, 0.65, 6), 0.55, 0.35) } continue }
    } else if (!detail) pane(k.W, w, archPts(0, 1.15, 3.6, 6.8, 1.1, 4))
    else {
      holed(k, w, L, 2.7, 14.4, [archHole(1.16, 3.45, 6.8, 1.16), ...(L < 2.3 ? [] : [ovalHole(11.6, 1.16, 0.86)])], 0.17)
      glazed(k, w, archPts(0, 0.98, 3.58, 6.8, 0.98, 6), 0.98, 3.58, 6.8, 0.98, 3, 3)
      splay(k.S, w, archPts(0, 0.98, 3.58, 6.8, 0.98, 6), archPts(0, 1.36, 3.58, 6.8, 1.36, 6), 0.3, true)
      ears(k.S, w, 1.28, 7.4, 0.4, 0.42, 1.72, 8.5, 0.5)
      hood(k.S, w, 0, 1.72, 8.5, 0.5, 0.32, 0.62); wbox(k.S, w, -1.45, 1.45, 3.2, 3.58, 0.42, -DEEP)
    }
    if (L < 2.3) continue
    if (!detail) { pane(k.W, w, ovalPts(0, 11.6, 1.0, 0.7, 6)); continue }
    oculus(k, w, 11.6, 1.0, 0.7, 8)
    splay(k.S, w, ovalPts(0, 11.6, 1.0, 0.7, 8), ovalPts(0, 11.6, 1.34, 1.04, 8), 0.3, false)
    hood(k.S, w, 0, 1.62, 12.64, 0.34, 0.24, 0.5)
  }

  // engaged columns and Ionic capitals of the giant order
  const giant: P2[] = [[46.6, 4.25], [43.15, 7.75], [41.55, 9.45], [40.75, 14.75]]
  for (const s of [1, -1]) for (const g of detail ? giant : giant.slice(0, 2)) column(k, [g[0] + (detail ? 0.12 : 0.3), s * g[1]], detail ? 0.78 : 0.85, detail ? 2.3 : 0, 14.4, detail, 1.15)

  // statues of the outer balustrade: 40 figures
  const outer: [number, number, number, number][] = []
  for (const s of [1, -1]) {
    for (const x of [20.5, 14.1, 7.05, 0, -7.05, -14.1, -20.5]) outer.push([CX + x, s * 26.3, 0, s])
    outer.push([25.8, s * 26.2, 0.3, s], [-26.4, s * 26.2, -0.3, s])
    outer.push([35.0, s * 22.7, 0.8, s], [33.2, s * 23.25, 0.2, s], [41.0, s * 15.4, 1, s * 0.3], [40.1, s * 17.0, 0.8, s * 0.8])
    outer.push([-34.8, s * 22.6, -0.8, s], [-33.0, s * 23.15, -0.2, s], [-40.9, s * 16.2, -1, s * 0.3], [-39.9, s * 17.4, -0.8, s * 0.8])
    outer.push([-41.2, s * 9.0, -0.8, s * 0.5], [-43.6, s * 6.5, -0.9, s * 0.5], [-46.3, s * 2.75, -1, s * 0.2])
  }
  outer.forEach(([x, y, fx, fy]: [number, number, number, number], i: number) => {
    if (!detail && [10, 12, 14, 16].includes(i % 20)) return // pairs become one bold figure in the low model
    const f = unit([0, 0], [fx, fy]), c: P2 = [x, y]
    saint(k, c, 20.05, 3.7, f, detail)
  })

  // steps to the portal, half an oval, over the real rise of the forecourt
  {
    const n = detail ? 6 : 3, m = detail ? 10 : 6
    for (let i = 0; i < n; i++) {
      const t = (i + 1) / n, a = 2.2 + 4.6 * t, b = 5.2 + 4.2 * t, z = 2.6 - (i * (detail ? 1.2 : 1)) / (n - 1)
      const prev = i / n, a0 = 2.2 + 4.6 * prev, b0 = 5.2 + 4.2 * prev
      const r: P2[] = Array.from({ length: m + 1 }, (_: unknown, j: number): P2 => { const g = (j / m - 0.5) * 4; return [46.2 + a * Math.cos(g), b * Math.sin(g)] })
      const low = i === n - 1 ? 0 : 2.6 - ((i + 1) * (detail ? 1.2 : 1)) / (n - 1) - 0.02
      const q: P2[] = r.map((_: P2, j: number): P2 => { const g = (j / m - 0.5) * 4; return [46.2 + (a0 - 0.02) * Math.cos(g), (b0 - 0.02) * Math.sin(g)] })
      for (let j = 0; j < m; j++) k.S.quad(at(r[j], low), at(r[j + 1], low), at(r[j + 1], z), at(r[j], z))
      // the returns towards the church wall
      k.S.quad(at(r[m], 0), at(q[m], 0), at(q[m], z), at(r[m], z)); k.S.quad(at(q[0], 0), at(r[0], 0), at(r[0], z), at(q[0], z))
      for (let j = 0; j < m; j++) i ? k.S.quad(at(q[j], z), at(r[j], z), at(r[j + 1], z), at(q[j + 1], z)) : k.S.tri(at([46.2, 0], z), at(r[j], z), at(r[j + 1], z))
    }
  }

  // small roof lights either side of the ends
  if (detail) for (const [x, y] of [[-35.8, -10.5], [-36, 12], [33.4, 14.5], [33.4, -14.5]]) {
    const c: P2 = [x, y]
    lathe(k.S, c, [[1.05, 19], [1.0, 22.6]], 8); lathe(k.R, c, [[1.35, 22.55], [0.75, 23.15], [0, 23.4]], 8)
    lathe(k.R, c, [[1.0, 22.5], [1.35, 22.55]], 8)
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 8, u: P2 = [Math.cos(a), Math.sin(a)]; pane(k.W, { c: add(c, u, 0.96), u: [-u[1], u[0]], n: u }, [[-0.27, 21.5], [0.27, 21.5], [0.27, 22.4], [-0.27, 22.4]]) }
  }

  // ---------------------------------------------------------------- tower
  // link between the clerestory and the tower
  {
    const r: P2[] = [[28, -4.6], [36, -5.4], [36, 5.4], [28, 4.6]]
    k.S.loft([r.map((p: P2) => at(p, 20)), r.map((p: P2) => at(p, 28.4))]); k.R.cap(r.map((p: P2) => at(p, 28.4)), true)
  }
  for (const s of [1, -1]) { volute(k, s, detail); seated(k, [37.35, s * 10.3], 33.35, [0.5, s * 0.87], detail) }
  // stage 1
  const s1half: P2[] = [[5.2, 2.9], [6.2, 3.4], [5.55, 5.05], [4.4, 4.6], [2.7, 6.2], [3.2, 7.8], [1.2, 8.6], [0.5, 9.5], [-3.6, 9.5], [-3.9, 7.8], [-5.8, 5.6], [-5.8, 3]]
  const S1 = rel([...s1half, ...[...s1half].reverse().map((p: P2): P2 => [p[0], -p[1]])])
  const nS1 = S1.length
  S1.forEach((a: P2, i: number) => { // all but the front face, which carries the bell arch
    if (i === nS1 - 1) return
    const b = S1[i + 1], face = i === 3 || i === nS1 - 5
    if (face && detail) holed(k, planeOf(a, b), dist(a, b), 17, 30.9, [archHole(0.94, 23.1, 26.3, 0.94)], 0.24)
    else mottle(k, a, b, 17, 30.9, dist(a, b) < 1 ? 0 : detail ? 0.24 : 0.07, 'S', detail ? 0.6 : 1.2, 30.9, detail && a[0] > 41 && b[0] > 41 ? 20.6 : 17) // the attic stands in front of the foot
    if (face) { // Peter and Paul in their niches
      const w = planeOf(a, b)
      pane(detail ? k.M : k.D, w, archPts(0, 0.8, 23.28, 26.3, 0.8, detail ? 8 : 5), detail ? -0.55 : 0.06)
      if (detail) { frame(k.S, w, archPts(0, 0.8, 23.28, 26.3, 0.8, 8), archPts(0, 1.08, 23.28, 26.3, 1.08, 8), 0.36, 0, true, -0.55); slab(k.S, w, [[-1.3, 27.7], [1.3, 27.7], [1.3, 27.95], [0, 28.5], [-1.3, 27.95]], 0.5) }
      wbox(k.S, w, -1.05, 1.05, 22.9, 23.28, 0.6, detail ? -0.55 : 0)
      saint(k, add(w.c, w.n, detail ? 0.05 : 0.32), 23.26, 2.9, w.n, detail, 1, true)
    }
  })
  {
    const a = S1[nS1 - 1], b = S1[0], ai: P2 = [a[0] - 1.7, a[1]], bi: P2 = [b[0] - 1.7, b[1]]
    pierced(k.S, k.D, a, b, ai, bi, 20.6, 30.9, 1.65, 22.4, 26.6, detail ? 10 : 6)
    k.D.quad(at(ai, 20.6), at(bi, 20.6), at(bi, 30.9), at(ai, 30.9)) // dark bell chamber
    if (detail) {
      const w = planeOf(a, b)
      frame(k.S, w, archPts(0, 1.65, 22.4, 26.6, 1.65, 10), archPts(0, 2.25, 22.4, 26.6, 2.25, 10), 0.25, 0, true)
      for (const s of [-0.75, 0.75]) box(k.D, [w.c[0] - 0.9, w.c[1] + s], [0, 1], 0.12, 0.12, 22.4, 27.9, false, false)
      lathe(k.D, [w.c[0] - 0.9, w.c[1]], [[0, 24.6], [0.85, 24.6], [0.62, 25.1], [0.5, 25.9], [0.2, 26.3], [0, 26.4]], 8)
      box(k.D, [w.c[0] - 0.9, w.c[1]], [0, 1], 1.7, 0.12, 26.3, 26.6)
    }
  }
  const mould = (poly: P2[], z0: number, z1: number, out: number, lip = 0.05) => { // entablature: light frieze, weathered cornice
    const h = z1 - z0
    if (detail) {
      sweep(k.S, poly, [[0, z0], [0.12, z0], [0.12, z0 + h * 0.28], [0, z0 + h * 0.3], [0, z0 + h * 0.55], [out * 0.45, z0 + h * 0.66]])
      sweep(k.D, poly, [[out * 0.45, z0 + h * 0.66], [out, z0 + h * 0.74], [out, z0 + h * 0.9], [lip, z1]])
    } else { sweep(k.S, poly, [[0, z0], [0.05, z0 + h * 0.45]]); sweep(k.D, poly, [[0.05, z0 + h * 0.45], [out, z0 + h * 0.82], [lip, z1]]) }
  }
  mould(S1, 30.9, 33.4, 0.8)
  fan(k.D, grow(S1, 0.05), T, 33.4, true)
  for (const s of [1, -1]) for (const g of [[5.85, 4.15], [3.0, 7.0], [2.05, 8.35]] as P2[]) column(k, [T[0] + g[0], T[1] + s * g[1]], detail ? 0.6 : 0.68, 21.0, 30.9, detail, 1.2, 'M')

  // stages 2 and 3 are open: corner piers, free columns, arches on four sides
  const S2 = !detail ? rel(mirror4([[4.1, 2.6], [4.95, 3.5], [4.2, 4.6], [2.0, 6.9], [0.75, 7.0]])) : rel(mirror4([[4.45, 0], [4.1, 2.95], [4.95, 3.5], [4.25, 4.6], [3.4, 4.15], [1.85, 5.6], [2.0, 6.8], [0.75, 7.0], [0.6, 5.95]]))
  const S3 = !detail ? rel(mirror4([[2.8, 1.9], [3.55, 2.95], [2.85, 3.8], [1.8, 3.1]])) : rel(mirror4([[3.1, 0], [2.75, 2.15], [3.55, 2.95], [2.85, 3.8], [2.0, 3.0], [0, 3.45]]))
  const core = (hx: number, hy: number, cx: number, cy: number, th: number, z0: number, z1: number, hwF: number, hwS: number, crown: number) => {
    const oct = (i: number): P2[] => rel([[hx - i, -cy + i * 0.41], [hx - i, cy - i * 0.41], [cx - i * 0.41, hy - i], [-cx + i * 0.41, hy - i], [-hx + i, cy - i * 0.41], [-hx + i, -cy + i * 0.41], [-cx + i * 0.41, -hy + i], [cx - i * 0.41, -hy + i]])
    const A = oct(0), B = oct(th), n = detail ? 7 : 4
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8
      if (i % 2 === 0) { const hw = i % 4 === 0 ? hwF : hwS; pierced(k.M, k.M, A[i], A[j], B[i], B[j], z0, z1, hw, z0, crown - hw, n); continue }
      mottle(k, A[i], A[j], z0, z1, detail ? 0.3 : 0.12, 'M', detail ? 0.6 : 1.2); k.M.quad(at(B[j], z0), at(B[i], z0), at(B[i], z1), at(B[j], z1))
    }
    return A
  }
  // podium of stage 2
  const pod = grow(S2, 0.3)
  if (detail) {
    ringWall(k, pod, 33.35, 35.7, 0.18, 'M'); sweep(k.D, pod, [[0, 35.7], [0.15, 35.8], [0.15, 36.1], [-0.2, 36.2]]); fan(k.D, grow(pod, -0.2), T, 36.2, true)
    for (const [c, u, hw] of [[[4.62, 0], [0, 1], 1.95], [[0, 6.42], [-1, 0], 0.45], [[0, -6.42], [1, 0], 0.45], [[-4.62, 0], [0, -1], 1.95]] as [P2, P2, number][]) {
      const w: Plane = { c: rel([c])[0], u, n: [u[1], -u[0]] }, m = Math.max(1, Math.round(hw * 2 / 0.7))
      for (let i = 0; i < m; i++) wbox(k.S, w, -hw + (i + 0.2) * 2 * hw / m, -hw + (i + 0.8) * 2 * hw / m, 34.1, 35.4, 0.42)
    }
  } else { sweep(k.M, pod, [[0, 33.35], [0, 36.2]]); fan(k.D, pod, T, 36.2, true) }
  core(3.6, 5.3, 2.35, 3.35, 0.5, 36.2, 44.6, 2.3, 1.85, 43.9)
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    const c2: P2[] = detail ? [[4.2, 3.75], [1.45, 6.35], [3.95, 2.75], [2.6, 5.0]] : [[4.2, 3.75], [1.3, 6.3]]
    for (const c of c2) column(k, [T[0] + sx * c[0], T[1] + sy * c[1]], detail ? 0.43 : 0.5, 36.2, 44.6, detail, 1.0, !detail || rnd() < 0.5 ? 'D' : 'M')
  }
  const S2m = S2.filter((p: P2) => Math.abs(p[0] - T[0]) > 0.7 || Math.abs(p[1] - T[1]) < 5) // the entablature bridges the narrow recess
  fan(k.D, S2m, T, 44.67, false); sweep(k.S, S2m, [[0, 44.67], [0, 44.6]]); mould(S2m, 44.6, 47, 0.85, -0.35)
  // attic parapet of stage 2 with bowed fronts and eight figures
  const par = grow(S2m, -0.25)
  fan(k.D, grow(S2m, 0.4), T, 46.65, true)
  if (detail) ringWall(k, par, 45.6, 48.6, 0.18, 'M'); else sweep(k.M, par, [[0, 45.6], [0, 48.6]])
  fan(k.D, grow(par, 0.05), T, 48.6, true, 48.75)
  if (detail) for (const [c, u, hw] of [[[4.2, 0], [0, 1], 1.9], [[-4.2, 0], [0, -1], 1.9]] as [P2, P2, number][]) {
    const w: Plane = { c: rel([c])[0], u, n: [u[1], -u[0]] }
    slab(k.S, w, [[-hw, 47.0], [hw, 47.0], [hw, 48.4], [hw * 0.6, 49.1], [0, 49.4], [-hw * 0.6, 49.1], [-hw, 48.4]], 0.25, -0.7)
    const b: V3[] = [[-hw, 48.4], [-hw * 0.6, 49.1], [0, 49.4], [hw * 0.6, 49.1], [hw, 48.4]].map((p: number[]) => on(w, p[0], p[1], -0.7)); for (let i = 1; i < 4; i++) k.S.tri(b[0], b[i], b[i + 1])
  }
  for (const sx of [1, -1]) for (const sy of [1, -1]) for (const c of [[4.25, 3.75], [1.3, 6.35]] as P2[]) {
    const p: P2 = [T[0] + sx * c[0], T[1] + sy * c[1]], f = unit(T, p)
    if (detail) box(k.D, p, [-f[1], f[0]], 0.55, 0.45, 48.5, 48.95)
    saint(k, p, detail ? 48.93 : 48.55, 2.7, f, detail)
  }
  // pedestal of the belfry with the founder's inscription
  const ped = grow(S3, 0.35)
  if (detail) { ringWall(k, ped, 48.6, 53, 0.18, 'M'); sweep(k.D, ped, [[0, 53], [0.2, 53.15], [0.2, 53.45], [-0.25, 53.6]]); fan(k.D, grow(ped, -0.25), T, 53.6, true) } else { sweep(k.M, ped, [[0, 48.6], [0, 53.6]]); fan(k.D, ped, T, 53.6, true) }
  {
    const r = 5.2, m = detail ? 6 : 2, pt = (i: number, o: number): P2 => { const a = (i / m - 0.5) * 0.7; return [T[0] - 1.0 + (r + o) * Math.cos(a), T[1] + (r + o) * Math.sin(a)] }
    const q = Array.from({ length: m + 1 }, (_: unknown, i: number) => pt(i, 0)), a0 = q[0], a1 = q[m]
    const block: P2[] = [...q, [T[0] + 2, a1[1]], [T[0] + 2, a0[1]]]
    k.M.loft([block.map((p: P2) => at(p, 48.4)), block.map((p: P2) => at(p, 53.75))]); fan(k.D, block, [T[0] + 3, T[1]], 53.75, true)
    if (detail) { // five gilt lines, broken into words, no letterforms
      const lines: [number, number[]][] = [[52.85, [-0.6, -0.35, -0.12, 0.12, 0.35, 0.6]], [52.05, [-1.5, -0.55, -0.35, 0.25, 0.45, 1.5]], [51.25, [-1.55, 0.75, 0.95, 1.5]], [50.45, [-1.2, 1.2]], [49.7, [-1.3, -0.95, -0.75, 1.3]]]
      for (const [z, s] of lines) for (let i = 0; i + 1 < s.length; i += 2) {
        const n = Math.max(1, Math.round((s[i + 1] - s[i]) / 0.38))
        for (let j = 0; j < n; j++) {
          const y0 = s[i] + (s[i + 1] - s[i]) * j / n, y1 = y0 + (s[i + 1] - s[i]) / n - (n > 1 ? 0.09 : 0)
          const X = (y: number) => { const a = Math.asin(y / r), f = (a / 0.7 + 0.5) * m, i0 = Math.min(m - 1, Math.max(0, Math.floor(f))), A = pt(i0, 0), B = pt(i0 + 1, 0); return A[0] + (B[0] - A[0]) * Math.max(0, Math.min(1, (T[1] + y - A[1]) / (B[1] - A[1]))) + 0.09 }
          k.G.quad([X(y0), T[1] + y0, z - 0.24], [X(y1), T[1] + y1, z - 0.24], [X(y1), T[1] + y1, z + 0.24], [X(y0), T[1] + y0, z + 0.24])
        }
      }
    }
  }
  core(2.45, 2.75, 1.7, 2.0, 0.35, 53.6, 60, 1.66, 1.38, 59.6)
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    const c3: P2[] = detail ? [[2.9, 3.05], [2.7, 1.95], [1.7, 2.9]] : [[2.85, 3.0]]
    for (const c of c3) column(k, [T[0] + sx * c[0], T[1] + sy * c[1]], detail ? 0.35 : 0.42, 53.6, 60, detail, 0.95, !detail || rnd() < 0.5 ? 'D' : 'M')
  }
  fan(k.D, S3, T, 60, false); mould(S3, 60, 62, 0.7)
  // curved attic with an oculus on each side
  const att = (s: number): P2[] => rel(mirror4([[2.95, 0], [2.7, 1.5], [1.7, 2.6], [0, 3.05]])).map((p: P2): P2 => [T[0] + (p[0] - T[0]) * s, T[1] + (p[1] - T[1]) * s])
  fan(k.D, grow(S3, 0.05), T, 62, true)
  k.M.loft([[1, 61.95], [0.93, 63.6], [0.86, 65.2], [0.7, 66.4], [0.6, 67.3]].filter((_: number[], i: number) => detail || i !== 1).map(([s, z]: number[]) => att(s).map((p: P2) => at(p, z))))
  fan(k.D, att(0.6), T, 67.3, true)
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2, n: P2 = [Math.cos(a), Math.sin(a)], w: Plane = { c: add(T, n, i % 2 ? 2.72 : 2.62), u: [-n[1], n[0]], n }
    slab(k.D, w, detail ? [[-1.35, 62.0], [1.35, 62.0], [1.2, 64.9], [0.7, 65.9], [0, 66.2], [-0.7, 65.9], [-1.2, 64.9]] : [[-1.3, 62.0], [1.3, 62.0], [1.1, 65.2], [0, 66.1], [-1.1, 65.2]], 0.35, -0.9)
    pane(k.W, w, ovalPts(0, 64.1, 0.5, 0.6, 8), 0.41)
    if (detail) { frame(k.S, w, ovalPts(0, 64.1, 0.5, 0.6, 8), ovalPts(0, 64.1, 0.78, 0.88, 8), 0.55, 0.35); hood(k.S, { ...w, c: add(w.c, n, 0.3) }, 0, 1.0, 65.1, 0.45, 0.22, 0.3, 4) }
  }
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    const p: P2 = [T[0] + sx * 2.85, T[1] + sy * 3.05], f = unit(T, p)
    if (detail) { box(k.D, p, f, 0.42, 0.42, 61.8, 64.6); box(k.D, p, f, 0.56, 0.56, 64.6, 64.95); lathe(k.P, p, [[0.25, 64.95], [0.62, 65.9], [0.42, 66.5], [0.2, 66.75], [0.42, 67.15], [0.15, 67.75], [0.3, 68.1], [0, 68.7]], 7) }
    else { box(k.D, p, f, 0.45, 0.45, 61.8, 64.9, false); lathe(k.P, p, [[0.35, 64.9], [0.68, 66], [0.28, 67], [0, 68.7]], 4) }
  }
  // onion: lobed bulb, long neck, gilt ball and cross
  const onion: [number, number][] = detail
    ? [[1.75, 67.25], [1.6, 68.2], [1.75, 68.75], [2.25, 69.3], [2.62, 70.1], [2.75, 71.0], [2.62, 71.9], [2.25, 72.7], [1.7, 73.5], [1.2, 74.2], [0.88, 75.0], [0.7, 76], [0.6, 77.2], [0.58, 78.1], [0.92, 78.45], [0.92, 78.9], [0.6, 79.15], [0.42, 79.6], [0.3, 80.1]]
    : [[1.75, 67.25], [1.65, 68.4], [2.5, 69.7], [2.75, 71], [2.45, 72.4], [1.6, 73.7], [0.9, 75], [0.62, 77.4], [0.9, 78.6], [0.4, 79.4], [0.3, 80.1]]
  lathe(k.P, T, onion.slice(0, detail ? 14 : 9), detail ? 24 : 10, detail ? 8 : 0, 0.045)
  lathe(k.P, T, onion.slice(detail ? 13 : 8), detail ? 12 : 10)
  if (detail) for (let i = 0; i < 4; i++) { // hatches on the bulb
    const a = i * Math.PI / 2, n: P2 = [Math.cos(a), Math.sin(a)], w: Plane = { c: add(T, n, 2.6), u: [-n[1], n[0]], n }
    slab(k.D, w, [[-0.36, 71.3], [0.36, 71.3], [0.36, 72.1], [-0.36, 72.1]], 0.3, -0.6)
  }
  lathe(k.G, T, detail ? [[0, 79.95], [0.4, 80.1], [0.64, 80.45], [0.68, 80.75], [0.55, 81.15], [0.3, 81.4], [0, 81.5]] : [[0, 79.95], [0.75, 80.7], [0, 81.5]], detail ? 12 : 7)
  const cr = detail ? 0.1 : 0.16
  box(k.G, T, [1, 0], cr, cr, 81.3, 83.6); box(k.G, T, [0, 1], 0.72, cr * 0.98, 82.5, 82.5 + 2.2 * cr)
  return k
}

const SAND = finish('hofkirche-sandstone', 0xc4b08c)
const AGED = finish('hofkirche-weathered', 0xa08c70)
const DARK = finish('hofkirche-dark', 0x6f665a) // blackened stone, ledges and the dark metal roofs
const PAT = { ...PALETTE.patina, color: 0x86b09c }
const GLASS = { name: 'glass-2', color: 0x56656f, roughness: 0.3 } // the night photos show dark windows; glass* never glows
const GOLD = finish('hofkirche-gold', 0xd9ae4a)

/** Night: the open stages of the tower brightest, then the front and the clerestory, long walls softer; roofs and ledges dark. */
const flood = (g: number) => (p: V3, n: V3) => {
  const x = p[0], z = p[2]
  if (n[2] > 0.6) return 0
  return g * (x > 30 ? (z > 66.5 ? 0.75 : z > 31 ? 1 : z > 20 ? 0.9 : z < 2.75 ? 0.5 : 0.75) : z > 23 ? 0.7 : z < 2.75 ? 0.35 : 0.5)
}
const write = (k: Kit, file: string) => {
  const glb = writeGlb('dresden-hofkirche', [
    { part: k.S, material: { ...SAND, floodlight: flood(1) } },
    { part: k.M, material: { ...AGED, floodlight: flood(1) } },
    { part: k.D, material: { ...DARK, floodlight: flood(1) } },
    { part: k.P, material: { ...PAT, floodlight: flood(0.9) } },
    { part: k.W, material: GLASS },
    { part: k.G, material: { ...GOLD, floodlight: flood(1) } },
  ])
  writeFileSync(join(import.meta.dir, '../models', file), glb)
  console.log(file, [...new Set(Object.values(k))].reduce((s: number, p: Part) => s + p.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB')
}
if (import.meta.main) {
  write(build(false), 'dresden-hofkirche.glb')
  write(build(true), 'dresden-hofkirche.detail.glb')
}
