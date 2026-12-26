/**
 * The Manor Inn (now the Manor Inn Apartments), 265 Charlotte Street, Albemarle
 * Park, Asheville — original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-manor-inn.ts   (writes the low and the detail GLB)
 *
 * A rambling resort inn of 1898-99 by Bradford L. Gilbert, with wings of 1903
 * (west, to Charlotte Street) and 1913-14 (rear): green shingled gables over
 * stucco and dark red half-timbering, in a wide arc round the forecourt.
 *
 * What makes it recognisable: the row of different gables (catslide, saltbox,
 * flared, gambrel), the tall ribbed brick chimney, the curved sun corridor with
 * its roof deck, the half-timbered bay, and the round porch at the south end.
 *
 * Map frame: x, y, z up, metres; catalog bearing 5. Anchor = centroid of OSM
 * way/978050213. Heights in the code are lidar metres over 655.5 m; `Z` turns
 * them into model heights, y = 0 being 2.6 there, the ground at the north-west
 * corner. The site climbs 10 m to the rear, so rear walls run into the hill.
 *
 * Evidence
 * - OSM way/978050213: position and plan. The lidar agrees with it within 0.5 m.
 * - National Register, "The Manor and Cottages" (BN0011): identity, dates, the
 *   three gables, the 1903 wing's chimney, the 1913-14 wing, the sun corridor.
 *   https://files.nc.gov/ncdcr/nr/BN0011.pdf
 * - Lidar NC_Phase5_Buncombe_2017, building class: every ridge, eave, dormer,
 *   chimney top and roof deck, measured to about 0.2 m.
 * - USGS NAIP: roof colours. Storey lines and windows: scaled from the photos
 *   between lidar eave and ground, about +-0.3 m.
 *
 * Photos (all evidence), https://commons.wikimedia.org/wiki/Category:Manor_Inn_Apartments,_Asheville
 *  - The Manor and Cottages, Bill Fitzpatrick, CC BY-SA 3.0 (forecourt)
 *  - Asheville North Carolina, Dfcoe, CC BY-SA 3.0 (west wing, saltbox gable)
 *  - Manor Inn, Asheville in Winter 2010 1-7, anoldent, CC BY-SA 2.0
 *  - Manor Inn, Asheville, NC, about 25 views of January 2019, Warren LeMay, CC0:
 *    west (39778022443, 46743338791, 46743338171), north side of the west wing
 *    (46743337601), south gable and porch (46743342151, 46743336171), entrance
 *    side (32868018578, 32868015668), rear wing (45827735325, 32868017438)
 *
 * Doubts: the rear wing's north and east sides and the kitchen block are not
 * photographed close up; their roofs are measured, their windows repeat the
 * seen sides, few and plain. The rubble stone plinths and porch piers are drawn
 * in the stucco colour, to stay within six materials. Left out: the steel fire
 * stairs at the west end, balconies, the stair to the west door, lattice
 * glazing, the retaining walls of the forecourt (not part of the building).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'avl-manor-inn'
type P2 = [number, number]
const Y0 = 2.6
const Z = (z: number) => z - Y0

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const ccw = (r: P2[]) => (r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? r : [...r].reverse())
/** An upright prism over a convex plan ring, its top optionally in another material. */
function prism(p: Part, ring: P2[], z0: number, z1: number, top: Part | null = p, bottom = false) {
  const at = (z: number) => ccw(ring).map(([x, y]): V3 => [x, y, Z(z)])
  p.loft([at(z0), at(z1)])
  if (top) top.cap(at(z1), true)
  if (bottom) p.cap(at(z0), false)
}
const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A rectangle turned so its long side runs along `d`. */
const turned = (c: P2, d: P2, l: number, w: number): P2[] => {
  const k = Math.hypot(...d), e: P2 = [d[0] / k, d[1] / k]
  return [[-l, -w], [l, -w], [l, w], [-l, w]].map(([a, b]): P2 => [c[0] + (e[0] * a - e[1] * b) / 2, c[1] + (e[1] * a + e[0] * b) / 2])
}

/** A wall from a to b, its outside on the right of a->b. */
type Wall = { a: P2; b: P2 }
const on = (w: Wall) => {
  const L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]), ex = (w.b[0] - w.a[0]) / L, ey = (w.b[1] - w.a[1]) / L
  return { L, ex, ey, at: (u: number, z: number, o: number): V3 => [w.a[0] + ex * u + ey * o, w.a[1] + ey * u - ex * o, Z(z)] }
}
/** Where along a wall the point (x, y) falls. */
const along = (w: Wall, x: number, y: number) => { const { ex, ey } = on(w); return (x - w.a[0]) * ex + (y - w.a[1]) * ey }
function shape(p: Part, w: Wall, pts: P2[], d: number) {
  const { ex, ey, at } = on(w)
  face(p, pts.map(([u, z]) => at(u, z, d)), [ey, -ex, 0])
}
/** A panel u0..u1, z0..z1 standing `d` proud of the wall, with sides back to `from` when it is thick. */
function panel(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, from = d) {
  const { ex, ey, at } = on(w)
  shape(p, w, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d)
  if (d - from < 0.02) return
  face(p, [at(u0, z0, from), at(u0, z0, d), at(u0, z1, d), at(u0, z1, from)], [-ex, -ey, 0])
  face(p, [at(u1, z0, from), at(u1, z0, d), at(u1, z1, d), at(u1, z1, from)], [ex, ey, 0])
  face(p, [at(u0, z1, from), at(u1, z1, from), at(u1, z1, d), at(u0, z1, d)], [0, 0, 1])
  face(p, [at(u0, z0, from), at(u1, z0, from), at(u1, z0, d), at(u0, z0, d)], [0, 0, -1])
}
/** A sloping bar on a wall, from (u0, z0) to (u1, z1). */
function bar(p: Part, w: Wall, u0: number, z0: number, u1: number, z1: number, t: number, d: number) {
  const l = Math.hypot(u1 - u0, z1 - z0), a = (-(z1 - z0) / l) * (t / 2), b = ((u1 - u0) / l) * (t / 2)
  shape(p, w, [[u0 - a, z0 - b], [u1 - a, z1 - b], [u1 + a, z1 + b], [u0 + a, z0 + b]], d)
}
const arc = (u: number, z: number, r: number, h: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i): P2 => [u + r * Math.cos((Math.PI * i) / n), z + h * Math.sin((Math.PI * i) / n)])

function build(det: boolean) {
  const m = { green: new Part(), roof: new Part(), red: new Part(), stucco: new Part(), window: new Part(), brick: new Part() }
  const seg = det ? 10 : 6

  /**
   * A wing under one roof. Each station is the roof's outline across the wing,
   * right eave to left eave, seen going from the first station to the last.
   * Green shingle walls from `zs` up overhang stucco ones below it.
   */
  function wing(stations: V3[][], zs: number, caps: [boolean, boolean], o: { low?: Part; up?: Part; inset?: number; hung?: boolean; deck?: Part } = {}) {
    const inset = o.inset ?? 0.45, low = o.low ?? m.stucco, up = o.up ?? m.green, n = stations[0].length
    const wallPt = (e: V3, i: V3): V3 => { const d = Math.hypot(i[0] - e[0], i[1] - e[1]), t = inset / d; return [e[0] + (i[0] - e[0]) * t, e[1] + (i[1] - e[1]) * t, e[2] + (i[2] - e[2]) * t] }
    const R = stations.map((s) => wallPt(s[0], s[1])), L = stations.map((s) => wallPt(s[n - 1], s[n - 2]))
    const xy = (p: V3): P2 => [p[0], p[1]]
    const foot = (w: Wall) => { // the storeys under the shingles, unless the wing hangs on another
      if (o.hung) return
      const { L: len, ex, ey, at } = on(w)
      face(low, [at(0, Y0, -0.2), at(len, Y0, -0.2), at(len, zs, -0.2), at(0, zs, -0.2)], [ey, -ex, 0])
      face(m.red, [at(0, zs, -0.2), at(len, zs, -0.2), at(len, zs, 0), at(0, zs, 0)], [0, 0, -1])
    }
    const wall = (a: V3, b: V3): Wall => {
      const w = { a: xy(a), b: xy(b) }, { L: len, ex, ey, at } = on(w)
      face(up, [at(0, zs, 0), at(len, zs, 0), at(len, b[2], 0), at(0, a[2], 0)], [ey, -ex, 0])
      foot(w)
      return w
    }
    const right: Wall[] = [], left: Wall[] = []
    for (let i = 1; i < stations.length; i++) { right.push(wall(R[i - 1], R[i])); left.push(wall(L[i], L[i - 1])) }
    const cap = (s: V3[], a: V3, b: V3): Wall => { // a gable end, a to b with the outside on the right
      const w = { a: xy(a), b: xy(b) }, { L: len, ex, ey, at } = on(w)
      const top = s.slice(1, n - 1).map((p): P2 => [along(w, p[0], p[1]), p[2]]).sort((p, q) => q[0] - p[0])
      const ring: P2[] = [[0, zs], [len, zs], [len, b[2]], ...top, [0, a[2]]], c: P2 = [len / 2, zs]
      for (let i = 1; i < ring.length; i++) { const p = ring[i], q = ring[(i + 1) % ring.length]; face(up, [at(c[0], c[1], 0), at(p[0], p[1], 0), at(q[0], q[1], 0)], [ey, -ex, 0]) }
      foot(w)
      return w
    }
    const k = stations.length - 1
    const start = caps[0] ? cap(stations[0], L[0], R[0]) : null, end = caps[1] ? cap(stations[k], R[k], L[k]) : null

    // the roof: its slopes, soffits, and red boards along eaves and gables
    const out = stations.map((s) => s.map((p): V3 => [...p]))
    const push = (s: V3[], w: Wall | null) => { if (w) { const { ex, ey } = on(w); for (const p of s) { p[0] += ey * 0.35; p[1] -= ex * 0.35 } } }
    push(out[0], start); push(out[k], end)
    const T = 0.28, dn = (p: V3, t = T): V3 => [p[0], p[1], p[2] - t], g = (p: V3): V3 => [p[0], p[1], Z(p[2])]
    for (let i = 1; i <= k; i++) {
      const A = out[i - 1], B = out[i]
      for (let j = 1; j < n; j++) {
        const top = o.deck && j === 2 ? o.deck : m.roof
        face(top, [g(A[j - 1]), g(B[j - 1]), g(B[j])], [0, 0, 1]); face(top, [g(A[j - 1]), g(B[j]), g(A[j])], [0, 0, 1])
        if (j === 1 || j === n - 1 || caps[0] || caps[1]) face(m.red, [g(dn(A[j - 1])), g(dn(B[j - 1])), g(dn(B[j])), g(dn(A[j]))], [0, 0, -1])
      }
      for (const [j, s] of [[0, 1], [n - 1, -1]]) { const a = A[j], b = B[j]; face(m.red, [g(a), g(b), g(dn(b)), g(dn(a))], [(b[1] - a[1]) * s, -(b[0] - a[0]) * s, 0]) }
    }
    for (const [s, w] of [[out[0], start], [out[k], end]] as [V3[], Wall | null][]) if (w) {
      const { ex, ey } = on(w)
      for (let j = 1; j < n; j++) face(m.red, [g(s[j - 1]), g(s[j]), g(dn(s[j], 0.4)), g(dn(s[j - 1], 0.4))], [ey, -ex, 0])
    }
    return { right, left, start: start!, end: end! }
  }
  /** Stations of a straight wing: ridge from a to b, `prof` = [offset, height] from right eave to left eave. */
  const straight = (a: P2, b: P2, prof: P2[]): V3[][] => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l
    return [a, b].map((p) => prof.map(([v, z]): V3 => [p[0] + nx * v, p[1] + ny * v, z]))
  }

  /** Windows in red frames: centre, width, bottom, top; `n` lights side by side. */
  const win = (w: Wall, u: number, width: number, z0: number, z1: number, d = 0, n = 1) => {
    const f = 0.13
    panel(m.red, w, u - width / 2 - f, u + width / 2 + f, z0 - f, z1 + f, d + 0.05)
    if (!det) n = 1
    const step = width / n
    for (let i = 0; i < n; i++) {
      const a = u - width / 2 + i * step + (i ? 0.07 : 0), b = u - width / 2 + (i + 1) * step - (i < n - 1 ? 0.07 : 0)
      panel(m.window, w, a, b, z0, z1, d + 0.09)
    }
    if (det) panel(m.red, w, u - width / 2, u + width / 2, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, d + 0.12)
  }
  /** Half-timbering: rails at `rails`, posts at `posts`, braces [u0, z0, u1, z1]. */
  const timber = (w: Wall, u0: number, u1: number, rails: number[], posts: number[], braces: [number, number, number, number][] = [], d = -0.2) => {
    const lo = Math.min(...rails), hi = Math.max(...rails)
    for (const r of rails) panel(m.red, w, u0, u1, r - 0.14, r + 0.14, d + 0.05)
    for (const p of posts) panel(m.red, w, Math.max(u0, p - 0.13), Math.min(u1, p + 0.13), lo, hi, d + 0.05)
    for (const b of braces) bar(m.red, w, ...b, 0.2, d + 0.05)
  }
  /** A small roofed dormer: plan ring, wall top, roof lifted at its back. */
  const dormer = (c: P2, dir: P2, w: number, depth: number, z0: number, z1: number, back: number, window = true) => {
    // dir points outward; the front stands at c
    const l = Math.hypot(...dir), e: P2 = [dir[0] / l, dir[1] / l], s: P2 = [-e[1], e[0]]
    const P = (a: number, b: number): P2 => [c[0] + s[0] * a - e[0] * b, c[1] + s[1] * a - e[1] * b]
    const at = (q: P2, z: number): V3 => [q[0], q[1], Z(z)]
    const f0 = P(-w / 2, 0), f1 = P(w / 2, 0), b0 = P(-w / 2, depth), b1 = P(w / 2, depth), front: Wall = { a: f0, b: f1 }
    face(m.green, [at(f0, z0), at(f1, z0), at(f1, z1), at(f0, z1)], [e[0], e[1], 0])
    face(m.green, [at(f0, z0), at(f0, z1), at(b0, back), at(b0, z0)], [-s[0], -s[1], 0])
    face(m.green, [at(f1, z0), at(f1, z1), at(b1, back), at(b1, z0)], [s[0], s[1], 0])
    const r = [P(-w / 2 - 0.25, -0.35), P(w / 2 + 0.25, -0.35), P(w / 2 + 0.25, depth), P(-w / 2 - 0.25, depth)], zz = [z1, z1, back, back]
    face(m.roof, r.map((q, i) => at(q, zz[i] + 0.12)), [0, 0, 1])
    face(m.red, r.map((q, i) => at(q, zz[i] - 0.1)), [0, 0, -1])
    for (const [i, j, n] of [[0, 1, [e[0], e[1], 0]], [0, 3, [-s[0], -s[1], 0]], [1, 2, [s[0], s[1], 0]]] as [number, number, V3][]) face(m.red, [at(r[i], zz[i] - 0.1), at(r[j], zz[j] - 0.1), at(r[j], zz[j] + 0.12), at(r[i], zz[i] + 0.12)], n)
    const side = on(front).ex * s[0] + on(front).ey * s[1] > 0 && on(front).ey * e[0] - on(front).ex * e[1] > 0 ? front : { a: f1, b: f0 }
    if (window) win(side, w / 2, w * 0.62, Math.max(z0, z1 - 1.3), z1 - 0.3, 0, 2)
  }
  /** A gabled dormer or bay head: ridge from the front c back over `depth`. */
  const gablet = (c: P2, dir: P2, half: number, eave: number, ridge: number, depth: number, z0: number, up = m.green) =>
    wing(straight(c, [c[0] - dir[0] * depth, c[1] - dir[1] * depth], [[-half - 0.35, eave - 0.2], [0, ridge], [half + 0.35, eave - 0.2]]), z0, [true, false], { up, inset: 0.35, hung: true })
  const stack = (c: P2, d: P2, l: number, w: number, z0: number, z1: number) => {
    prism(m.brick, turned(c, d, l, w), z0, z1 - 0.35)
    prism(m.brick, turned(c, d, l + 0.3, w + 0.3), z1 - 0.45, z1, m.brick, true)
  }

  // ==== the 1903 wing: a long roof that turns the corner into the inn ====
  const A = wing([
    [[-44, 1.4, 17.6], [-44, 8, 21], [-44, 14.8, 17.5]],
    [[-23.1, 1.4, 17.6], [-19.5, 8, 21], [-16, 14.8, 17.5]],
    [[-19, -7, 17.6], [-14, -3.5, 20.9], [-8.6, -0.5, 17.5]],
  ], 14.1, [false, false])
  const S = A.right[0], N = A.left[0], ux = (x: number) => along(S, x, 1.9), un = (x: number) => along(N, x, 14.3)
  // the south front: brick arches, a half-timbered storey, a shingled one
  for (const x of [-37.7, -34.4, -30.8, -27.3]) {
    const u = ux(x), door = x === -34.4
    shape(m.brick, S, [[u - 1.25, 5], [u + 1.25, 5], ...arc(u, 7.9, 1.25, 1.15, seg)], -0.15)
    shape(m.window, S, [[u - 0.85, door ? 7.3 : 5.6], [u + 0.85, door ? 7.3 : 5.6], ...arc(u, 7.9, 0.85, 0.75, seg)], -0.1)
    if (det || door) panel(m.red, S, u - 0.85, u + 0.85, door ? 5.1 : 7.6, door ? 7.3 : 7.8, -0.06)
    if (det) panel(m.red, S, u - 0.07, u + 0.07, door ? 5.2 : 5.6, 8.6, -0.05)
  }
  {
    const L = on(S).L, b: [number, number, number, number][] = []
    for (const x of [-35.7, -33.2, -30.9]) { const u = ux(x); b.push([u - 1, 11.7, u - 0.1, 10.4], [u + 1, 11.7, u + 0.1, 10.4]) }
    timber(S, ux(-39), L, [10.2, 11.85, 14.1], (det ? [-39, -37, -35.7, -33.2, -31.5, -29.3, -25.4, -24] : [-37, -33.2, -29.3, -25]).map(ux), det ? b : b.slice(0, 4))
    for (const [x, w, n] of [[-37.7, 1.5, 2], [-34.5, 1.7, 2], [-32.2, 0.8, 1], [-30.1, 0.8, 1]] as [number, number, number][]) win(S, ux(x), w, 12.1, 13.7, -0.2, n)
    for (const [x, w, n] of [[-37.7, 1.5, 2], [-31.2, 1.8, 2]] as [number, number, number][]) win(S, ux(x), w, 15.4, 17.05, 0, n)
    panel(m.red, S, ux(-34.7) - 0.65, ux(-34.7) + 0.65, 15.4, 17.1, 0.45, 0); panel(m.window, S, ux(-34.7) - 0.4, ux(-34.7) + 0.4, 15.75, 16.85, 0.5)
  }
  { // the two-storey bay under a half-timbered gable
    const c = -27.3, y = 1.9, ring: P2[] = [[c - 1.9, y + 0.3], [c - 1.9, y - 0.3], [c - 1, y - 1.1], [c + 1, y - 1.1], [c + 1.9, y - 0.3], [c + 1.9, y + 0.3]]
    prism(m.stucco, ring, 10, 17.4, m.stucco, true)
    for (let i = 0; i < 5; i++) {
      const w: Wall = { a: ring[i], b: ring[i + 1] }, l = on(w).L
      for (const [z0, z1] of [[9.95, 10.4], [13.35, 14.6], [17, 17.45]]) panel(m.red, w, 0, l, z0, z1, 0.06)
      if (i === 0 || i === 4) { panel(m.red, w, 0, l, 10.4, 17, 0.05); continue }
      for (const u of [0.09, l - 0.09]) panel(m.red, w, u - 0.13, u + 0.13, 10.3, 17.1, 0.06)
      for (const [z0, z1] of [[11.3, 13.2], [15, 16.8]]) win(w, l / 2, l - 0.75, z0, z1, 0, i === 2 ? 2 : 1)
    }
    const g = gablet([c, y - 1.1], [0, -1], 1.95, 17.4, 20, 5.5, 17.3, m.stucco), l = on(g.start).L
    for (const s of [-1, 1]) bar(m.red, g.start, l / 2 + s * 0.15, 18.2, l / 2 + s * 0.95, 17.5, 0.2, 0.05)
    panel(m.red, g.start, l / 2 - 0.12, l / 2 + 0.12, 17.4, 19.6, 0.05)
  }
  // the north side
  for (const x of [-35.5, -31.5, -27.5, -23.5]) {
    const u = un(x)
    shape(m.brick, N, [[u - 1.25, 6.8], [u + 1.25, 6.8], ...arc(u, 11.4, 1.25, 1.2, seg)], -0.15)
    shape(m.window, N, [[u - 0.8, 7.2], [u + 0.8, 7.2], ...arc(u, 11.4, 0.8, 0.8, seg)], -0.1)
    win(N, u, 1.2, 15, 16.8, 0, 2)
    if (det) win(N, u, 1.2, 3.8, 5, -0.2, 2)
  }
  for (const x of [-34.6, -27, -20]) dormer([x, 12.6], [0, 1], 3, 3.4, 17.8, 20.1, 20.5)
  dormer([-13.4, 6.4], [1, 0.45], 3, 3.4, 17.8, 20.3, 20.7)
  win(A.left[1], on(A.left[1]).L / 2, 1.8, 15, 16.7, 0, 2)
  win(A.right[1], 1.2, 1.4, 15, 16.7, 0, 2)
  // the catslide gable at its west end, with a dormer in the long slope
  const W = wing([[[-39.3, 1.1, 15.8], [-44.4, 1.1, 20.9], [-51, 1.1, 14.2]], [[-39.3, 15, 15.8], [-44.4, 15, 20.9], [-51, 15, 14.2]]], 10, [true, true])
  for (const [w, s] of [[W.start, 1], [W.end, 0]] as [Wall, number][]) {
    const u = (x: number) => along(w, x, s ? 1.4 : 14.7)
    if (s) {
      win(w, u(-45.2), 3.7, 15.2, 16.9, 0, 3); win(w, u(-48.5), 1.9, 11.5, 13.4, 0, 2); win(w, u(-44.5), 0.9, 11.5, 13.4)
      win(w, u(-47.4), 1.4, 7.8, 9.5, -0.2); win(w, u(-45), 0.9, 7.2, 9.5, -0.2)
    } else {
      for (const x of [-46.4, -43.4]) { win(w, u(x), 0.9, 15.2, 17); win(w, u(x), 0.9, 11.4, 13.4) }
      win(w, u(-48.8), 0.9, 11.4, 13.4); for (const x of [-47.5, -44.6, -41.8]) win(w, u(x), 0.55, 7.5, 9.2, -0.2)
    }
    win(w, u(-44.4), 0.4, 18.5, 19.5)
  }
  {
    const w = W.left[0].a[0] < -49 ? W.left[0] : W.right[0], u = (y: number) => along(w, -50.5, y)
    for (const y of [3.2, 8, 12.8]) { win(w, u(y), 1.4, 11.2, 13.1, 0, 2); win(w, u(y), 1.3, 7.2, 9.2, -0.2, 2) }
    dormer([-49.9, 8], [-1, 0], 5.8, 4.4, 14.6, 17.2, 19.3, false)
    const d: Wall = { a: [-49.9, 10.9], b: [-49.9, 5.1] }
    for (const o of [1.5, 4.3]) win(d, o, 1.5, 15.3, 16.8, 0, 2)
  }
  { // the great chimney: ribbed shaft on a wide foot, an arched window in its face
    const c = -41, y0 = 0.2
    prism(m.brick, rect(c - 2.5, c + 2, y0, 4), Y0, 11.6)
    m.brick.loft([rect(c - 2.5, c + 2, y0, 4).map(([x, y]): V3 => [x, y, Z(11.6)]), rect(c - 1.9, c + 1.8, y0 + 0.1, 3.6).map(([x, y]): V3 => [x, y, Z(14.6)])])
    prism(m.brick, rect(c - 1.9, c + 1.8, y0 + 0.1, 3.6), 14.6, 22.3)
    prism(m.brick, rect(c - 2.1, c + 2.1, y0 - 0.1, 3.8), 21.5, 23, m.roof, true)
    const w: Wall = { a: [c - 2.5, y0], b: [c + 2.4, y0] }
    for (const o of det ? [-1.6, -0.8, 0, 0.8, 1.6] : [-1.5, 0, 1.5]) panel(m.brick, w, 2.45 + o - 0.17, 2.45 + o + 0.17, Math.abs(o) > 1.2 ? 16.6 : 15.2, 21.6, 0.12, -0.2)
    for (const z of det ? [21.5, 20.7] : [21.5]) panel(m.brick, w, 0.45, 4.45, z - 0.14, z + 0.14, 0.2, -0.1)
    shape(m.window, w, [[2.1, 9.8], [2.9, 9.8], ...arc(2.5, 12.3, 0.4, 0.4, seg)], 0.05)
    panel(m.brick, w, 1.8, 3.2, 9.5, 9.75, 0.15, 0)
  }

  // ==== the inn of 1899: three gables joined by lower ranges ====
  // the porch in the corner
  prism(m.stucco, [[-24.7, -2.6], [-20, -2.6], [-20, 1.6], [-24.7, 1.6]], Y0, 14.6, null)
  face(m.roof, [[-25, -3, Z(14.8)], [-19.6, -3, Z(16.6)], [-19.6, 1.8, Z(16.6)], [-25, 1.8, Z(14.8)]], [0, 0, 1])
  face(m.red, [[-25, -3, Z(14.5)], [-19.6, -3, Z(14.5)], [-19.6, 1.8, Z(14.5)], [-25, 1.8, Z(14.5)]], [0, 0, -1])
  face(m.red, [[-25, -3, Z(14.5)], [-25, 1.8, Z(14.5)], [-25, 1.8, Z(14.8)], [-25, -3, Z(14.8)]], [-1, 0, 0])
  face(m.red, [[-25, -3, Z(14.5)], [-19.6, -3, Z(14.5)], [-19.6, -3, Z(16.6)], [-25, -3, Z(14.8)]], [0, -1, 0])
  { const w: Wall = { a: [-24.7, 1.6], b: [-24.7, -2.6] }; timber(w, 0, 4.2, [8.4, 11.2, 14.5], [0.15, 2.1, 4.05], [], 0); win(w, 1.1, 1.3, 11.7, 13.7, 0, 2); win(w, 3.1, 1.3, 11.7, 13.7, 0, 2); panel(m.red, w, 1.3, 2.9, 5.9, 8.2, 0.05) }

  const B = wing(straight([-21.2, -7.7], [-9.5, -0.6], [[-6.7, 14.9], [0, 22.1], [7.2, 14.9]]), 14.6, [true, true])
  {
    const w = B.start, L = on(w).L, c = L * (6.35 / 13) + 0.4 // under the apex
    win(w, c, 1.1, 18.9, 19.6, 0, 2); win(w, c + 2.2, 1.6, 16.1, 17.3, 0, 2); win(w, c - 0.9, 0.8, 16.1, 17.3)
    timber(w, 0.2, L - 0.2, [8.4, 9.6, 11.3, 14.45], (det ? [0.05, 0.2, 0.34, 0.5, 0.66, 0.8, 0.95] : [0.05, 0.34, 0.66, 0.95]).map((t) => t * L))
    win(w, L * 0.27, 2, 12.1, 13.7, -0.2, 3); win(w, L * 0.5, 1.1, 12.1, 13.7, -0.2); win(w, L * 0.73, 1.2, 11.7, 13.7, -0.2)
    for (const t of [0.27, 0.5]) win(w, t * L, 0.9, 9.8, 10.5, -0.2)
    panel(m.red, w, L * 0.7, L * 0.7 + 1, 8.4, 10.6, -0.1)
    win(B.end, on(B.end).L / 2, 1.5, 16.6, 18.2, 0, 2)
  }
  prism(m.green, [[-10.5, 0], [-8, -1.4], [-7, 0.4], [-9.5, 2.4]], Y0, 17.8, m.roof)
  stack([-15.8, -4.4], [11.7, 7.1], 2.6, 1.1, 19, 24.4)

  // the first range, its dormers on both slopes
  const H1 = wing(straight([-14.2, -6.2], [-7, -20], [[-5.8, 18], [0, 21.1], [6.4, 17.4]]), 14.6, [false, false])
  dormer([-16, -11.3], [-0.885, -0.466], 2.6, 3, 18.2, 20.2, 20.6); dormer([-8, -9.2], [0.885, 0.466], 2.4, 3, 18, 19.8, 20.3)
  for (const t of [0.35, 0.65]) win(H1.left[0], t * on(H1.left[0]).L, 1.2, 15.5, 17, 0, 2)

  // the tall flared gable, which stands to both fronts
  const C = wing(straight([-0.3, -22.4], [-17, -22.4], [[-7, 17.4], [-5.2, 19.1], [0, 25], [5.2, 19.1], [7, 17.4]]), 14.6, [true, true])
  {
    const e = C.start, w = C.end, L = on(e).L, c = L / 2
    // its shingles jut out over the windows, east and west
    for (const [f, z, h] of [[e, 22.3, 1.75], [w, 22.6, 1.55]] as [Wall, number, number][]) {
      const { ex, ey, at } = on(f), a = at(c - h, z, 0.55), b = at(c + h, z, 0.55), t = at(c, z + h * 1.13 + 0.2, 0.05)
      face(m.green, [a, b, t], [ey, -ex, 0.3]); face(m.green, [a, at(c - h, z, 0), at(c, z + h * 1.13 + 0.2, 0)], [-ex, -ey, 0.2]); face(m.green, [b, at(c + h, z, 0), at(c, z + h * 1.13 + 0.2, 0)], [ex, ey, 0.2])
      face(m.red, [a, b, at(c + h, z, 0), at(c - h, z, 0)], [0, 0, -1])
    }
    for (const o of [-0.95, 0.95]) win(e, c + o, 0.95, 20, 22, 0)
    for (const o of [-2.5, 2.5]) { // shingled bays over the entrance
      const u = c + o; panel(m.green, e, u - 1.1, u + 1.1, 15.3, 18.4, 0.6, 0); win(e, u, 1.7, 16, 17.7, 0.6, 2)
    }
    for (const o of [-1.6, 1.6]) win(w, c + o, 1.3, 19, 20.2, 0, 2)
    if (det) for (const o of [-1.6, 1.6]) panel(m.green, w, c + o - 0.95, c + o + 0.95, 20.45, 20.75, 0.35, 0)
    win(w, c, 1.4, 21.4, 22.1, 0, 2)
    timber(e, 0.3, L - 0.3, [11.7, 14.5], [0.4, 2, 3.6, 5.2, 8, 9.6, 11.2, 12.7])
    panel(m.window, e, c - 1.1, c + 1.1, 11.6, 14, -0.12); panel(m.red, e, c - 0.08, c + 0.08, 11.6, 14, -0.08)
    for (const u of [2.8, 4.4, 8.8, 10.4]) win(e, u, 0.9, 12.4, 14, -0.2)
  }
  stack([-9.6, -22.4], [1, 0], 1.6, 2.4, 23, 26.8)

  // the second range, with a brick stack on the garden side
  const H2 = wing(straight([-8.6, -24.6], [-15.6, -39], [[-6.1, 18.2], [0, 21.4], [7.1, 17.6]]), 14.6, [false, false])
  dormer([-15.4, -29.4], [-0.9, 0.436], 2.4, 3, 18.4, 20.3, 20.8); dormer([-5.7, -31.2], [0.9, -0.436], 2.4, 3, 18, 19.8, 20.5)
  stack([-6.7, -35], [-0.436, -0.9], 2.6, 1.6, Y0, 20.6)
  for (const [i, t] of [0.3, 0.62].entries()) { win(H2.left[0], t * on(H2.left[0]).L, 1.1, 15.5, 17, 0, 2); win(H2.left[0], t * on(H2.left[0]).L, i ? 1.1 : 0.9, 12.1, 13.8, -0.2, 2) }
  timber(H2.left[0], 0, on(H2.left[0]).L, [11.6, 14.4], [0.2, 2, 4, 6, 8, 10, 12])

  // the south gambrel
  const G = wing(straight([-22, -36.2], [-10.7, -42.6], [[-6.3, 14.3], [-4.7, 16.2], [-2.5, 19.7], [0, 21.7], [2.5, 19.7], [4.7, 16.2], [6.3, 14.3]]), 14.1, [true, true])
  for (const [w, east] of [[G.start, 0], [G.end, 1]] as [Wall, number][]) {
    const L = on(w).L, c = L / 2
    win(w, c, 1, 19.1, 19.8, 0, 2); win(w, c + (east ? 0 : 1.1), 1.7, 16.4, 17.8, 0, 2); win(w, c + (east ? 2.2 : -1.6), 0.8, 16.4, 17.6)
    if (det) panel(m.green, w, c - 2.6, c + 2.6, 18, 18.35, 0.35, 0)
    timber(w, 0.2, L - 0.2, [east ? 11.4 : 9.2, 11.7, 14], [0.3, 0.2 * L, 0.4 * L, 0.6 * L, 0.8 * L, L - 0.3])
    for (const t of [0.3, 0.7]) win(w, t * L, 1, 12, 13.6, -0.2)
  }
  { // its dormer and stack, over the round porch
    const n: P2 = [-0.4927, -0.8702], mid: P2 = [-16.35, -39.4]
    const at = (d: number, s = 0): P2 => [mid[0] + n[0] * d + 0.8702 * s, mid[1] + n[1] * d - 0.4927 * s]
    const g = gablet(at(5.1), n, 1.6, 17.9, 20, 4.6, 15.2)
    win(g.start, on(g.start).L / 2, 1.2, 16.3, 17.9, 0, 2)
    stack(at(3, -0.2), [0.8702, -0.4927], 2.2, 1.4, 19, 23.4)
    const c = at(3.9, -0.4), r = 6.4, base = Math.atan2(n[1], n[0]), k = 8
    const ring = (q: number, z: number) => Array.from({ length: k + 1 }, (_, i): V3 => { const t = base - Math.PI / 2 + (Math.PI * i) / k; return [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), Z(z)] })
    const flat = (q: number) => ring(q, 0).map(([x, y]): P2 => [x, y])
    prism(m.stucco, flat(r - 1.1), Y0, 10.2, null)
    prism(m.red, flat(r - 0.4), 10.1, 10.5, m.stucco, true)
    prism(m.red, flat(r), 13.75, 14.25, null, true)
    const lo = ring(r, 14.25), hi = ring(3.2, 15.3)
    for (let i = 0; i < k; i++) face(m.roof, [lo[i], lo[i + 1], hi[i + 1], hi[i]], [0, 0, 1])
    m.roof.cap(hi, true)
    const p = flat(r - 0.65)
    for (let i = 1; i < k; i++) if (det || i % 2) prism(m.red, turned(p[i], [1, 0], 0.34, 0.34), 10.5, 13.8, null)
    for (let i = 1; i < k - 1; i++) { // the first and last lengths are inside the gable
      const d: P2 = [p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]], q: P2 = [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2], l = Math.hypot(...d)
      prism(m.red, turned(q, d, l, 0.14), 11.45, 11.62, m.red, true)
      if (det) for (const w of [{ a: p[i], b: p[i + 1] }, { a: p[i + 1], b: p[i] }] as Wall[]) { bar(m.red, w, 0.1, 10.55, l - 0.1, 11.45, 0.12, 0.03); bar(m.red, w, 0.1, 11.45, l - 0.1, 10.55, 0.12, 0.03) }
    }
  }

  // ==== the curved sun corridor and its roof deck ====
  {
    const rim: P2[] = [[-19.3, -9.4], [-23.5, -13.3], [-25.8, -18.4], [-25.8, -24.2], [-23.9, -29.3], [-19.4, -33.2]], inner: P2[] = [[-12, -31], [-12, -11]]
    const grow = (d: number): P2[] => rim.map(([x, y]): P2 => { const l = Math.hypot(x + 14, y + 21.3); return [x + ((x + 14) / l) * d, y + ((y + 21.3) / l) * d] })
    prism(m.stucco, [...rim, ...inner], Y0, 14.3, null)
    prism(m.red, [...grow(0.75), ...inner], 14.3, 15, m.roof, true)
    const rail = grow(0.5)
    for (let i = 0; i < 5; i++) {
      const w: Wall = { a: rim[i], b: rim[i + 1] }, l = on(w).L, n = i === 0 || i === 4 ? 2 : 2, step = l / n
      for (const [z0, z1] of [[13.9, 14.35], [11.45, 11.7], [10, 10.25], [8.3, 8.6]]) panel(m.red, w, 0, l, z0, z1, 0.06)
      for (let j = 0; j <= n; j++) panel(m.red, w, Math.max(0, j * step - 0.16), Math.min(l, j * step + 0.16), 8.3, 14.3, 0.1)
      for (let j = 0; j < n; j++) {
        const a = j * step + 0.16, b = (j + 1) * step - 0.16, c = (a + b) / 2
        const k = det ? 3 : 1, s = (b - a) / k
        for (let q = 0; q < k; q++) { panel(m.window, w, a + q * s + 0.08, a + (q + 1) * s - 0.08, 11.85, 13.7, 0.05); panel(m.window, w, a + q * s + 0.08, a + (q + 1) * s - 0.08, 8.75, 9.95, 0.05) }
        if (det) { bar(m.red, w, a, 10.25, c, 11.45, 0.18, 0.05); bar(m.red, w, b, 10.25, c, 11.45, 0.18, 0.05); for (let q = 1; q < k; q++) panel(m.red, w, a + q * s - 0.08, a + q * s + 0.08, 8.6, 13.9, 0.06) }
        else bar(m.red, w, j ? a : b, 10.25, j ? b : a, 11.45, 0.2, 0.05)
      }
      if (i === 2) panel(m.red, w, l / 2 + 0.25, l / 2 + 1.7, 8.3, 10.1, 0.12)
      // the deck's railing
      const p = rail[i], q = rail[i + 1], d: P2 = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(...d)
      prism(m.red, turned([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d, L, 0.16), 15.85, 16.02, m.red, true)
      if (det) prism(m.red, turned([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d, L, 0.1), 15.15, 15.25, m.red, true)
      const c = det ? Math.round(L / 0.55) : Math.round(L / 2)
      for (let j = 0; j < c; j++) { const t = j / c, big = det ? j % 4 === 0 : true; prism(m.red, turned([p[0] + d[0] * t, p[1] + d[1] * t], d, big ? 0.2 : 0.09, big ? 0.2 : 0.09), 15, big ? 16.12 : 15.86, big ? m.red : null) }
    }
  }

  // ==== the entrance canopy, in green shingles on red posts ====
  {
    const r = rect(-0.4, 7, -26.2, -18.4), at = (q: P2[], z: number) => q.map(([x, y]): V3 => [x, y, Z(z)]), e = at(r, 14.3), t: V3[] = [[2.3, -22.3, Z(15.5)], [4.3, -22.3, Z(15.5)]]
    prism(m.red, r, 14, 14.3, null, true)
    face(m.green, [e[0], e[1], t[1], t[0]], [0, 0, 1]); face(m.green, [e[1], e[2], t[1]], [0, 0, 1]); face(m.green, [e[2], e[3], t[0], t[1]], [0, 0, 1]); face(m.green, [e[3], e[0], t[0]], [0, 0, 1])
    for (const x of det ? [1.2, 5.2, 6.4] : [1.2, 6.2]) for (const y of [-25.4, -19.2]) prism(m.red, turned([x, y], [1, 0], 0.36, 0.36), 10.8, 14.1, null)
    if (det) for (const x of [1.2, 5.2, 6.4]) prism(m.red, rect(x - 0.1, x + 0.1, -25.4, -19.2), 13.7, 14.05, null, true)
  }

  // ==== the stone link to the rear wing, all windows ====
  const K = wing(straight([-5.6, -17.2], [4.2, -0.7], [[-4.1, 15.6], [0, 16.7], [4, 15.6]]), 14.6, [false, false], { up: m.red })
  for (const w of [K.right[0], K.left[0]]) {
    const L = on(w).L, right = w === K.right[0]
    for (const t of [0.37, 0.56, 0.75]) win(w, t * L, 2.7, right ? 12.6 : 11.8, 14.5, -0.15, 3)
  }
  prism(m.stucco, rect(-2, 2.5, -1, 6), Y0, 15.7, null); prism(m.red, rect(-2.3, 2.5, -1.2, 6), 15.7, 16.1, m.roof, true)
  { const w: Wall = { a: [-2, 6], b: [-2, -1] }; win(w, 2, 2, 13, 15.2, 0, 2); win(w, 5, 2, 13, 15.2, 0, 2) }
  { // the block over the service passage
    const r: P2[] = [[-2, 9.5], [9, 9.5], [9, 13.2], [6, 19.4], [-0.3, 19.4], [-2.4, 13.4]], big = r.map(([x, y]): P2 => [x + (x - 3) * 0.07, y + (y - 14) * 0.07])
    prism(m.brick, r, Y0, 8.6, null); prism(m.green, r, 8.6, 14.7, null)
    const a = ccw(big).map(([x, y]): V3 => [x, y, Z(14.8)]), t: V3 = [3, 13, Z(16.5)]
    prism(m.red, big, 14.5, 14.8, null, true)
    a.forEach((p, i) => face(m.roof, [p, a[(i + 1) % a.length], t], [0, 0, 1]))
    const w: Wall = { a: [6, 19.4], b: [-0.3, 19.4] }, s: Wall = { a: [-0.3, 19.4], b: [-2.4, 13.4] }
    panel(m.window, w, 1.2, 5.1, 4.4, 8, 0.05); win(w, 3.15, 3.4, 12, 14, 0, 4); win(s, 3.2, 2, 12, 14, 0, 2)
  }

  // ==== the rear wing of 1913-14: a steep roof with a flat top, turning twice ====
  const D = wing([
    [[1, 0.8, 21], [1, 4.6, 24.8], [1, 5.2, 24.8], [1, 11, 20.8]],
    [[6.4, -3, 21], [6.4, 1.9, 25.3], [6.4, 5.1, 25.3], [6.4, 11, 20.8]],
    [[27.4, -3.2, 20.8], [25.9, 1.9, 25.8], [24.8, 5.1, 25.8], [23.2, 11, 20.8]],
    [[45.7, 9.7, 20.5], [40.3, 11.4, 25.7], [36.7, 13, 25.7], [31.6, 16.8, 20.9]],
    [[45.7, 23.8, 20.5], [40.3, 23.8, 25.7], [36.7, 23.8, 25.7], [31.6, 23.8, 20.9]],
  ], 12.2, [true, true], { deck: m.stucco })
  const front = D.right[1], fu = (x: number) => along(front, x, -2.6)
  // two full-height gables on the lawn, one at the back
  const g1 = wing(straight([9.2, -3.3], [9.2, 3], [[-3.5, 20.6], [0, 25.4], [3.5, 20.6]]), 12.2, [true, false], { low: m.green })
  const g2 = wing(straight([25.3, -4], [24.9, 3], [[-4, 20.4], [0, 25.5], [4, 20.4]]), 12.2, [true, false], { low: m.green })
  const g3 = wing(straight([9.2, 11.4], [9.2, 4], [[-3.3, 20.7], [0, 25.2], [3.3, 20.7]]), 12.2, [true, false], { low: m.green })
  {
    const a = g1.start, b = g2.start, u = (w: Wall, x: number) => along(w, x, w.a[1])
    win(a, u(a, 9), 1, 22, 23); win(a, u(a, 9), 2, 19.3, 21.1, 0, 2); win(a, u(a, 8.1), 1.9, 16.5, 18.2, 0, 2); if (det) { win(a, u(a, 10.9), 0.5, 19.9, 20.6); win(a, u(a, 10.8), 0.6, 17.2, 18) }
    win(b, u(b, 25.5), 0.9, 22, 23); win(b, u(b, 25.4), 4, 19.3, 21.1, 0, 4); win(b, u(b, 25.4), 5, 16.5, 18.2, 0, 5)
    win(front, fu(13.7), 1.9, 16.5, 18.2, 0, 2); win(front, fu(18.4), 3.1, 16.5, 18.2, 0, 3)
    const e1 = D.right[2], L = on(e1).L
    for (const [x, w] of [[14.1, 1], [18.4, 2.8]]) { // eyebrow dormers breaking the eave
      const g = gablet([x, -2.75], [0, -1], w / 2 + 0.45, 21, 21.9 + w * 0.15, 3.4, 19); win(g.start, on(g.start).L / 2, w, 19.4, 20.9, 0, w > 2 ? 3 : 1)
    }
    const e: P2 = [0.576, -0.817] // the outward side of the turned range
    for (const t of [0.36, 0.72]) {
      const p = on(e1).at(t * L, 0, 0.1), g = gablet([p[0], p[1]], e, 1.6, 21, 22.2, 3.4, 18.8)
      win(g.start, on(g.start).L / 2, 2.2, 19.2, 20.7, 0, 2); win(e1, t * L, 2.2, 16.5, 18.2, 0, 2); win(e1, t * L, 2.2, 13, 14.8, 0, 2)
    }
    const s = D.right[3], n = D.end, w = D.left[3], bk = D.left[1]
    for (const t of [0.2, 0.5, 0.8]) for (const z of [13, 16.5]) { win(s, t * on(s).L, 1.8, z, z + 1.7, 0, 2); if (t !== 0.5) win(n, t * on(n).L, 1.6, z, z + 1.7, 0, 2); if (z > 14) win(w, t * on(w).L, 1.5, z, z + 1.7, 0, 2) }
    win(n, on(n).L / 2, 1.8, 20.5, 22.2, 0, 2)
    win(g3.start, on(g3.start).L / 2, 1.7, 17.4, 19, 0, 2); win(g3.start, on(g3.start).L / 2, 1, 21.4, 22.6)
    for (const x of [4, 14.5]) { const q = along(bk, x, 10.6); if (q > 0) win(bk, q, 1.7, 17.4, 19, 0, 2) }
    const wl = D.start; for (const [z0, z1] of [[17.2, 18.8], [20, 21.4]]) for (const o of [-1.9, 1.9]) win(wl, on(wl).L / 2 + o, 1.4, z0, z1, 0, 2)
  }
  { // the lift and stair tower behind the bend
    const r: P2[] = [[20.4, 13], [24.4, 15.8], [29.5, 8.4], [25.5, 5.6]], c: P2 = [24.95, 10.7]
    prism(m.green, r, 12, 25.2, null)
    prism(m.red, r.map(([x, y]): P2 => [c[0] + (x - c[0]) * 1.07, c[1] + (y - c[1]) * 1.07]), 25.2, 25.7, m.stucco, true)
    const w: Wall = { a: r[1], b: r[0] }; for (const z of [18.2, 21.8]) win(w, on(w).L / 2, 2.2, z, z + 1.7, 0, 2)
  }
  // the kitchen block, its roof lantern and the tall stack
  prism(m.green, rect(18.6, 33.2, 9, 27.6), Y0, 15.7, null); prism(m.green, rect(10.6, 18.7, 17.6, 27.6), Y0, 15.7, null)
  prism(m.red, rect(18.3, 33.5, 9, 27.9), 15.7, 16.1, m.stucco, true); prism(m.red, rect(10.3, 18.3, 17.3, 27.9), 15.7, 16.1, m.stucco, true)
  prism(m.green, rect(10.6, 26.8, 21, 24.2), 16, 17.4, null); prism(m.red, rect(10.3, 27.1, 20.7, 24.5), 17.4, 17.7, m.stucco, true)
  { const w: Wall = { a: [10.6, 27.6], b: [10.6, 17.6] }; for (const u of [2, 5, 8]) for (const z of [8.8, 12.6]) win(w, u, 1.1, z, z + 1.6, 0, 2) }
  { const w: Wall = { a: [33.2, 27.6], b: [10.6, 27.6] }; for (const u of [3, 7, 11, 19]) win(w, u, 1.3, 12.6, 14.2, 0, 2) }
  for (const y of [21, 24.2]) { const w: Wall = y > 22 ? { a: [26.8, y], b: [10.6, y] } : { a: [10.6, y], b: [26.8, y] }; for (let i = 0; i < 4; i++) panel(m.window, w, 1 + i * 3.8, 3.8 + i * 3.8, 16.35, 17.2, 0.05) }
  stack([15.7, 26.9], [1, 0], 1.9, 1.9, 15.8, 25.6)

  { // the long porch on the lawn: a lean-to roof on stone piers
    const x0 = 3.6, x1 = 26.9, y0 = -7.8, y1 = -2.6, P = (x: number, y: number, z: number): V3 => [x, y, Z(z)]
    face(m.roof, [P(x0, y0, 15.7), P(x1, y0, 15.7), P(x1, y1, 16.3), P(x0, y1, 16.3)], [0, 0, 1])
    face(m.red, [P(x0, y0, 15.35), P(x1, y0, 15.35), P(x1, y1, 15.35), P(x0, y1, 15.35)], [0, 0, -1])
    face(m.red, [P(x0, y0, 15.35), P(x1, y0, 15.35), P(x1, y0, 15.7), P(x0, y0, 15.7)], [0, -1, 0])
    for (const [x, s] of [[x0, -1], [x1, 1]]) face(m.red, [P(x, y0, 15.35), P(x, y1, 15.35), P(x, y1, 16.3), P(x, y0, 15.7)], [s, 0, 0])
    for (const x of [4.4, 9.9, 15.6, 21.3, 26.2]) prism(m.stucco, turned([x, -7], [1, 0], 1.2, 1), 11, 15.4, null)
    for (const x of [7.2, 13, 18.6, 23.8]) win(x < 12 ? g1.start : x > 21.5 ? g2.start : front, x < 12 ? along(g1.start, x, -3) : x > 21.5 ? along(g2.start, x, -3.6) : fu(x), 1.9, 12.7, 14.9, 0, 2)
  }

  return writeGlb(ID, [
    { part: m.green, material: finish('manor-shingle', 0x6f9e88) },
    { part: m.roof, material: finish('manor-roof', 0xa07a68) },
    { part: m.red, material: finish('manor-timber', 0x87454c) },
    { part: m.stucco, material: finish('manor-stucco', 0xe3d3ae) },
    { part: m.window, material: PALETTE.window },
    { part: m.brick, material: finish('manor-brick', 0xc4664f) },
  ])
}

for (const det of [false, true]) await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url), build(det))
