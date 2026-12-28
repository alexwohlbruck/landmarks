/**
 * Villa Hügel, Essen: the Krupp family's house, 1870-73. The cubic main house
 * with its lantern (belvedere), the lower ballroom wing and the Kleines Haus.
 *
 * Frame: x along the garden front, y to the forecourt, metres; the axis of
 * the main house is x = CX. Placed at bearing 339.3 so the garden front looks
 * south-south-east. y = 0 of the file is 94.0 m a.s.l., just under the lowest
 * map ground beneath the footprint; every wall runs down to it.
 *
 * Measured (Geobasis NRW, dl-de/zero-2-0): plan, roofs, wing, annexes,
 * terrace and bastions from the orthophoto and the surface model; storeys of
 * the roofs, lantern, chimneys and flagpoles from the surface model; ground
 * from the terrain model. Outline checked with OpenStreetMap way 31653712.
 * From photos, scaled between measured cornices: storey lines, window axes
 * and sizes, porches, loggias, balustrades, candelabra. Photos are listed in
 * the catalog entry.
 * Estimated: the court side of the Kleines Haus behind the trees, the inside
 * of the north porch, depths of the loggias, parapet details of the annexes.
 * Invented: nothing by intent; balusters and brackets are fewer and thicker
 * than built, the sphinxes and urns are simplified.
 * Left out: roof hatches, basement windows, figure reliefs, drainpipes,
 * hanging lanterns, garden sculpture.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
export const ringArea = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
export const orient = (r: XY[], ccw: boolean) => ((ringArea(r) > 0) === ccw ? r : [...r].reverse())
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h) => orient(h, false)).sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])))
  hs.forEach((h, hi) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      {
        // the bridge must leave b into the polygon's interior wedge (matters where b is a bridge's duplicate)
        const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
        const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
        if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      }
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      // drop a degenerate (collinear) vertex, or give up loudly
      const k = idx.findIndex((_, k2) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck with ${JSON.stringify(idx.map((i) => ring[i].map((v) => +v.toFixed(3))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i) => ring[i]))
  return tris
}


/** Each edge of a ring moved out by o (out = right of the direction of travel) and mitred. */
export function offset(ring: XY[], o: number): XY[] {
  const n = ring.length
  const offs = ring.map((a, i) => {
    const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    return [[a[0] + nn[0] * o, a[1] + nn[1] * o], [b[0] + nn[0] * o, b[1] + nn[1] * o]] as [XY, XY]
  })
  return offs.map((e, i) => {
    const f = offs[(i + n - 1) % n]
    const [p1, p2] = f, [p3, p4] = e
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    if (Math.abs(d) < 1e-9) return p3
    const tt = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
    return [p1[0] + tt * (p2[0] - p1[0]), p1[1] + tt * (p2[1] - p1[1])] as XY
  })
}
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A convex polygon, wound to face `out`. */
export function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-8) part.tri(a, b, c)
  }
}

/** A wall frame from a to b: s runs along it, d out of it (to the right of travel), h up. */
export function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  return { a, b, L, t, o, P, N }
}
export type Face = ReturnType<typeof face>

/**
 * The facade kit. Everything takes the Part to draw into; `detail` says
 * whether this is the High LOD.
 */
export function makeKit(detail: boolean) {
  const ARC = detail ? 8 : 6

  /** A simple (possibly concave) polygon given in a face's (s, h) plane at depth d, facing out (+1) or in (-1). */
  function fpoly(part: Part, F: Face, pts0: XY[], d: number, side = 1) {
    const pts = pts0.filter((p, i) => { const q = pts0[(i + pts0.length - 1) % pts0.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 })
    for (const t of triangulate(pts)) poly(part, t.map(([s, h]) => F.P(s, h, d)), [F.N[0] * side, F.N[1] * side, 0])
  }
  /** A flat cap over any simple ring with holes, at height z. */
  function cap(part: Part, outer: XY[], holes: XY[][], z: number, up = true) {
    for (const t of triangulate(outer, holes)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
  }
  /** Walls along a ring (counter-clockwise) from z0 to z1, facing out. */
  function walls(part: Part, ring: XY[], z0: number, z1: number) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
    })
  }
  /** A closed prism over a ring. */
  function prism(part: Part, ring0: XY[], z0: number, z1: number, o: { top?: Part | null; bottom?: boolean } = {}) {
    const ring = orient(ring0, true)
    walls(part, ring, z0, z1)
    const tp = o.top === undefined ? part : o.top
    if (tp) cap(tp, ring, [], z1, true)
    if (o.bottom) cap(part, ring, [], z0, false)
  }
  /** A band round a ring from offset o0 to o1 (out of the wall), z0 to z1: front, top, underside, and with `inner` the side towards the roof. */
  function band(part: Part, ring0: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean; inner?: boolean } = {}) {
    const ring = orient(ring0, true)
    const A = offset(ring, o0), B = offset(ring, o1), n = ring.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = ring[i], b = ring[j]
      const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
      poly(part, [[B[i][0], B[i][1], z0], [B[j][0], B[j][1], z0], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], out)
      if (opts.inner) poly(part, [[A[i][0], A[i][1], z0], [A[j][0], A[j][1], z0], [A[j][0], A[j][1], z1], [A[i][0], A[i][1], z1]], [-out[0], -out[1], 0])
      const tp = opts.top === undefined ? part : opts.top
      if (tp) poly(tp, [[A[i][0], A[i][1], z1], [A[j][0], A[j][1], z1], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], [0, 0, 1])
      if (opts.bottom !== false) poly(part, [[A[i][0], A[i][1], z0], [A[j][0], A[j][1], z0], [B[j][0], B[j][1], z0], [B[i][0], B[i][1], z0]], [0, 0, -1])
    }
  }
  /** A box in a face's frame: s0..s1 along, h0..h1 up, d0..d1 out. `skip` drops faces: f(ront) k(back) l r t b. */
  function fbox(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = '') {
    const P = F.P, N = F.N, T: V3 = [F.t[0], F.t[1], 0]
    if (!skip.includes('f')) poly(part, [P(s0, h0, d1), P(s1, h0, d1), P(s1, h1, d1), P(s0, h1, d1)], N)
    if (!skip.includes('k')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h1, d0), P(s0, h1, d0)], [-N[0], -N[1], 0])
    if (!skip.includes('l')) poly(part, [P(s0, h0, d0), P(s0, h0, d1), P(s0, h1, d1), P(s0, h1, d0)], [-T[0], -T[1], 0])
    if (!skip.includes('r')) poly(part, [P(s1, h0, d0), P(s1, h0, d1), P(s1, h1, d1), P(s1, h1, d0)], T)
    if (!skip.includes('t')) poly(part, [P(s0, h1, d0), P(s1, h1, d0), P(s1, h1, d1), P(s0, h1, d1)], [0, 0, 1])
    if (!skip.includes('b')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h0, d1), P(s0, h0, d1)], [0, 0, -1])
  }
  /** An axis-aligned box. */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
    // south face frame: s = x, d = -y
    fbox(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, -(y1 - y0), 0, skip.replace(/[nsew]/g, (c) => ({ s: 'f', n: 'k', w: 'l', e: 'r' })[c] as string))
  }
  /** A box between two plan points a-b, w wide (centred on the line). */
  function obox(part: Part, a: XY, b: XY, w: number, z0: number, z1: number, skip = '') {
    const F = face(a, b)
    fbox(part, F, 0, F.L, z0, z1, -w / 2, w / 2, skip)
  }
  /** A surface of revolution: profile [r, z] from bottom to top; capped where the radius doesn't close. */
  function lathe(part: Part, cx: number, cy: number, prof: [number, number][], n: number, opts: { bottom?: boolean; ph?: number; flat?: boolean; open?: boolean } = {}) {
    const ph = opts.ph ?? Math.PI / n
    const dir = Array.from({ length: n }, (_, i) => [Math.cos(ph + (2 * Math.PI * i) / n), Math.sin(ph + (2 * Math.PI * i) / n)])
    const at = (r: number, z: number, i: number): V3 => [cx + r * dir[i][0], cy + r * dir[i][1], z]
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], dz = z1 - z0, dr = r1 - r0, l = Math.hypot(dz, dr)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, m = [(dir[i][0] + dir[j][0]) / 2, (dir[i][1] + dir[j][1]) / 2], flat = opts.flat || n < 5
        const nn = (d: number[]): V3 => { const h = Math.hypot(d[0], d[1]); return [(d[0] / h) * dz / l, (d[1] / h) * dz / l, -dr / l] }
        const [ni, nj] = flat ? [nn(m), nn(m)] : [nn(dir[i]), nn(dir[j])]
        const a = at(r0, z0, i), b = at(r0, z0, j), c = at(r1, z1, j), d = at(r1, z1, i)
        if (r0 > 1e-6) part.tri(a, b, r1 > 1e-6 ? c : d, undefined, undefined, undefined, [ni, nj, nj])
        if (r1 > 1e-6) part.tri(a, c, d, undefined, undefined, undefined, [ni, nj, ni])
      }
    }
    const top = prof[prof.length - 1], ring = (r: number, z: number) => dir.map((_, i) => at(r, z, i))
    if (!opts.open && top[0] > 1e-6) poly(part, ring(top[0], top[1]), [0, 0, 1])
    if (opts.bottom && prof[0][0] > 1e-6) poly(part, ring(prof[0][0], prof[0][1]), [0, 0, -1])
  }
  const cyl = (part: Part, cx: number, cy: number, r0: number, r1: number, z0: number, z1: number, n: number) => lathe(part, cx, cy, [[r0, z0], [r1, z1]], n)

  /** A window panel on a face (rect), proud by d. */
  const pane = (part: Part, F: Face, s: number, w: number, h0: number, h1: number, d = 0.06) =>
    poly(part, [F.P(s - w / 2, h0, d), F.P(s + w / 2, h0, d), F.P(s + w / 2, h1, d), F.P(s - w / 2, h1, d)], F.N)
  /** A round-headed panel: jambs to `spring`, a semicircle over them. */
  function archPane(part: Part, F: Face, s: number, w: number, h0: number, spring: number, d = 0.06, n = detail ? ARC : 4) {
    const pts: V3[] = [F.P(s - w / 2, h0, d), F.P(s + w / 2, h0, d)]
    for (let i = 0; i <= n; i++) pts.push(F.P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n), d))
    poly(part, pts, F.N)
  }
  /** A round panel. */
  /** A round panel. */
  function disc(part: Part, F: Face, s: number, h: number, r: number, d = 0.06, n = ARC + 4) {
    poly(part, Array.from({ length: n }, (_, i) => F.P(s + r * Math.cos((2 * Math.PI * i) / n), h + r * Math.sin((2 * Math.PI * i) / n), d)), F.N)
  }
  /** An archivolt band round a round head (w the opening), R wide, d proud. */
  function archBand(part: Part, F: Face, s: number, w: number, spring: number, R: number, d: number, n = ARC) {
    const at = (r: number, i: number, dd: number) => F.P(s + r * Math.cos((Math.PI * i) / n), spring + r * Math.sin((Math.PI * i) / n), dd)
    for (let i = 0; i < n; i++) {
      poly(part, [at(w / 2, i, d), at(w / 2 + R, i, d), at(w / 2 + R, i + 1, d), at(w / 2, i + 1, d)], F.N)
      const m = (Math.PI * (i + 0.5)) / n
      poly(part, [at(w / 2 + R, i, 0), at(w / 2 + R, i + 1, 0), at(w / 2 + R, i + 1, d), at(w / 2 + R, i, d)], [Math.cos(m) * F.t[0], Math.cos(m) * F.t[1], Math.sin(m)])
      poly(part, [at(w / 2, i, 0), at(w / 2, i + 1, 0), at(w / 2, i + 1, d), at(w / 2, i, d)], [-Math.cos(m) * F.t[0], -Math.cos(m) * F.t[1], -Math.sin(m)])
    }
    // the band's feet
    for (const g of [-1, 1]) {
      const s0 = s + g * (w / 2), s1 = s + g * (w / 2 + R)
      poly(part, [F.P(Math.min(s0, s1), spring, 0), F.P(Math.max(s0, s1), spring, 0), F.P(Math.max(s0, s1), spring, d), F.P(Math.min(s0, s1), spring, d)], [0, 0, -1])
    }
  }
  /**
   * A balustrade along a-b on its outer side (the face's +d), h tall from z,
   * t thick: a solid parapet in the Low model; plinth, balusters, a rail
   * and posts every `post` metres in the High one.
   */
  function balustrade(part: Part, a: XY, b: XY, z: number, h: number, t = 0.32, post = 3.0, pitch = 1.0) {
    const F = face(a, b), L = F.L
    if (!detail) {
      fbox(part, F, 0, L, z, z + h, -t, 0, 'lrb')
      return
    }
    fbox(part, F, 0, L, z, z + 0.18, -t, 0, 'b') // plinth
    fbox(part, F, 0, L, z + h - 0.16, z + h, -t - 0.04, 0.04) // rail
    const np = Math.max(1, Math.round(L / post))
    const posts: number[] = []
    for (let k = 0; k <= np; k++) posts.push((L * k) / np)
    for (const p of posts) fbox(part, F, Math.max(0, p - 0.25), Math.min(L, p + 0.25), z + 0.18, z + h - 0.16, -t - 0.03, 0.03, 'tb')
    for (let k = 0; k < np; k++) {
      const s0 = (L * k) / np + 0.3, s1 = (L * (k + 1)) / np - 0.3, m = Math.max(1, Math.round((s1 - s0) / pitch))
      for (let i = 0; i < m; i++) {
        const c = s0 + ((i + 0.5) * (s1 - s0)) / m
        fbox(part, F, c - 0.15, c + 0.15, z + 0.18, z + h - 0.16, -t / 2 - 0.1, -t / 2 + 0.1, 'tb')
      }
    }
  }
  /** An urn on a post top (High only). */
  function urn(part: Part, x: number, y: number, z: number, s = 1) {
    lathe(part, x, y, [[0.2 * s, z], [0.16 * s, z + 0.12 * s], [0.3 * s, z + 0.35 * s], [0.26 * s, z + 0.6 * s], [0.12 * s, z + 0.72 * s], [0.16 * s, z + 0.8 * s], [0.0, z + 1.0 * s]], 8, { bottom: true })
  }
  /** A column: base, tapering shaft and capital. kind 'ionic' | 'corinthian' | 'tuscan'. */
  function column(part: Part, cx: number, cy: number, r: number, z0: number, z1: number, kind: 'ionic' | 'corinthian' | 'tuscan' = 'ionic') {
    const sq = (h: number, a: number, b: number, skip = '') => box(part, cx - r * h, cx + r * h, cy - r * h, cy + r * h, a, b, skip)
    if (!detail) { lathe(part, cx, cy, [[r * 1.1, z0], [r, z1]], 6, { open: true }); return }
    const n = 8, capH = kind === 'corinthian' ? r * 2.2 : r * 1.0, zs = z1 - capH
    sq(1.3, z0, z0 + 0.18, 'b')
    lathe(part, cx, cy, [[r * 1.25, z0 + 0.18], [r * 1.2, z0 + 0.34], [r, z0 + 0.44], [r * 0.86, zs]], n, { open: true })
    if (kind === 'corinthian') lathe(part, cx, cy, [[r * 0.9, zs], [r * 1.0, zs + capH * 0.45], [r * 1.35, zs + capH * 0.86]], n, { bottom: true, open: true })
    else if (kind === 'tuscan') lathe(part, cx, cy, [[r * 0.88, zs], [r * 1.2, zs + capH * 0.55]], n, { bottom: true, open: true })
    else { box(part, cx - r * 1.35, cx + r * 1.35, cy - r * 0.8, cy + r * 0.8, zs + capH * 0.1, zs + capH * 0.7) }
    sq(1.3, zs + capH * (kind === 'corinthian' ? 0.86 : kind === 'tuscan' ? 0.55 : 0.7), z1, 't')
  }
  return { ARC, fpoly, cap, walls, prism, band, fbox, box, obox, lathe, pane, archPane, archBand, balustrade, urn, column }
}

// ===== The villa =============================================================
// Heights: photo and DOM heights a.s.l. less 94.0 m (y = 0).
const CX = -20.65 // axis of the main house
const FORE = 3.7 // forecourt north, on the map terrain
const DECK = 3.95 // terrace floor, over the highest map ground under it
const FL = 4.7 // floor of the porches
const COR = 26.4, BAL = 28.0 // main cornice top, balustrade top
const K_COR = 24.2 // Kleines Haus cornice top
const ANN = 19.05 // annex parapet top
const LINK = { x0: 3.9, x1: 27.0, y0: -16.5, y1: -2.9, cor: 16.9, bal: 18.0 }
const KH = { x0: 30.3, x1: 50.3, y0: -14.4, y1: 11.7 }
const KX = 40.3
const LAN = { x0: CX - 6.65, x1: CX + 6.65, y0: -6.4, y1: 31.2, base: 27.6, eave: 35.2, crown: 36.6 }

const MAIN_HIGH: XY[] = [
  [-36.4, -15.2], [-4.9, -15.2], [-4.9, -5.2], [-4.1, -5.2], [-4.1, 30.2], [-4.9, 30.2], [-4.9, 40.2],
  [-11.5, 40.2], [-11.5, 40.5], [-29.8, 40.5], [-29.8, 40.2], [-36.4, 40.2], [-36.4, 29.5], [-36.0, 29.5],
  [-36.0, 17.9], [-40.0, 17.9], [-40.0, 6.6], [-36.0, 6.6], [-36.0, -5.0], [-36.4, -5.0],
]
// Low: the 0.3-0.4 m breaks of the north and west fronts are left out.
const MAIN_LOW: XY[] = [
  [-36.2, -15.2], [-4.9, -15.2], [-4.9, -5.2], [-4.1, -5.2], [-4.1, 30.2], [-4.9, 30.2], [-4.9, 40.4], [-36.2, 40.4],
  [-36.2, 17.9], [-40.0, 17.9], [-40.0, 6.6], [-36.2, 6.6],
]
const arcPts = (cx: number, cy: number, r: number, n: number): XY[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI + (Math.PI * i) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })

export function build(detail: boolean) {
  const MAIN = detail ? MAIN_HIGH : MAIN_LOW
  const K = makeKit(detail)
  const { fpoly, cap, prism, band, fbox, box, lathe, archBand, balustrade, column, urn } = K
  const stone = new Part(), sand = new Part(), copper = new Part(), win = new Part(), door = new Part(), iron = new Part()

  // Faces whose s is the model's own x (or y): S and E run up, N and W run down.
  const S = (y: number) => ({ F: face([0, y], [1, y]), g: 1 })
  const N = (y: number) => ({ F: face([0, y], [-1, y]), g: -1 })
  const Ea = (x: number) => ({ F: face([x, 0], [x, 1]), g: 1 })
  const We = (x: number) => ({ F: face([x, 0], [x, -1]), g: -1 })
  type Side = ReturnType<typeof S>

  // ---- windows ---------------------------------------------------------------
  type W = { head?: 'flat' | 'ped'; bold?: boolean; bars?: boolean; frame?: Part; lights?: number }
  /** A rectangular window: glass set back in a raised stone frame (High), a closed raised panel (Low). */
  function window_(sd: Side, at: number, w: number, h0: number, h1: number, o: W = {}, glass = win) {
    const F = sd.F, s = at * sd.g, fr = o.frame ?? stone, n = o.lights ?? 1
    if (!detail) {
      fbox(glass, F, s - w / 2, s + w / 2, h0, h1, 0, 0.12, 'kb')
      if (o.head === 'ped' && o.bold) fbox(fr, F, s - w / 2 - 0.4, s + w / 2 + 0.4, h1 + 0.25, h1 + 0.7, 0, 0.3, 'k')
      return
    }
    const j = 0.24
    fbox(glass, F, s - w / 2, s + w / 2, h0, h1, 0, 0.07, 'klrtb')
    for (const g of [-1, 1]) fbox(fr, F, Math.min(s + g * w / 2, s + g * (w / 2 + j)), Math.max(s + g * w / 2, s + g * (w / 2 + j)), h0 - 0.2, h1 + j, 0, 0.18, o.head ? 'kt' : 'k')
    fbox(fr, F, s - w / 2, s + w / 2, h1, h1 + j, 0, 0.18, o.head ? 'klrt' : 'klr')
    fbox(fr, F, s - w / 2, s + w / 2, h0 - 0.2, h0, 0, 0.18, 'klr')
    if (o.bars !== false) {
      for (let i = 1; i < 2 * n; i++) { const c = s - w / 2 + (w * i) / (2 * n), b = i % 2 ? 0.05 : 0.14; fbox(fr, F, c - b, c + b, h0, h1, 0.07, 0.14, 'ktb') }
      const t = h0 + (h1 - h0) * 0.64
      fbox(fr, F, s - w / 2, s + w / 2, t - 0.05, t + 0.05, 0.07, 0.15, 'klr')
    }
    const top = h1 + j
    if (o.head === 'flat') {
      fbox(fr, F, s - w / 2 - 0.45, s + w / 2 + 0.45, top, top + 0.27, 0, 0.42, 'k')
    } else if (o.head === 'ped') pediment(F, s, w + 1.0, top, 0.62, fr)
  }
  /** A low segmental pediment: a curved slab over a ledge. */
  function pediment(F: Face, s: number, w: number, z: number, rise: number, part = stone) {
    const n = 4, pt = (i: number, k: number): XY => { const u = -1 + (2 * i) / n; return [s + (u * w * k) / 2, z + 0.16 + (rise - 0.16) * (1 - u * u) * (k < 1 ? 0.55 : 1)] }
    fbox(part, F, s - w / 2, s + w / 2, z, z + 0.16, 0, 0.4, 'k')
    const ring: XY[] = [[s - w / 2, z + 0.16], [s + w / 2, z + 0.16]]
    for (let i = n - 1; i >= 1; i--) ring.push(pt(i, 1))
    fpoly(part, F, ring, 0.3)
    for (let i = 0; i < n; i++) {
      const a = pt(i, 1), b = pt(i + 1, 1), m = (i + 0.5) / n * 2 - 1
      poly(part, [F.P(a[0], a[1], 0), F.P(b[0], b[1], 0), F.P(b[0], b[1], 0.3), F.P(a[0], a[1], 0.3)], [F.t[0] * m * 0.4, F.t[1] * m * 0.4, 1])
    }
  }
  /** Two rows of lights in one tall frame, a stone spandrel between them. */
  function tiers(sd: Side, at: number, w: number, h0: number, h1: number, h2: number, h3: number, lights = 1) {
    window_(sd, at, w, h0, h3, { bars: false })
    const s = at * sd.g
    if (detail) fbox(stone, sd.F, s - w / 2, s + w / 2, h1, h2, detail ? 0.07 : 0.12, 0.17, 'klr')
    if (detail) for (const [a, b] of [[h0, h1], [h2, h3]]) for (let i = 1; i < 2 * lights; i++) { const c = s - w / 2 + (w * i) / (2 * lights), q = i % 2 ? 0.05 : 0.14; fbox(stone, sd.F, c - q, c + q, a, b, 0.07, 0.14, 'ktb') }
  }
  /** Three lights side by side between pilasters, `w` wide in all. */
  function triple(sd: Side, at: number, w: number, h0: number, h1: number, tiers = 1, fr = stone) {
    const c = w * 0.42, e = (w - c - 0.9) / 2
    if (!detail) { window_(sd, at, w, h0, h1); for (const g of [-1, 1]) fbox(fr, sd.F, at * sd.g + g * (c / 2 + 0.2) - 0.2, at * sd.g + g * (c / 2 + 0.2) + 0.2, h0, h1, 0.12, 0.2, 'ktb'); return }
    for (let t = 0; t < tiers; t++) {
      const a = h0 + ((h1 - h0 + 0.5) * t) / tiers, b = a + (h1 - h0 + 0.5) / tiers - 0.5
      window_(sd, at, c, a, b, { frame: fr })
      for (const g of [-1, 1]) window_(sd, at + g * (c / 2 + 0.45 + e / 2), e, a, b, { frame: fr, bars: false })
    }
  }
  /** A round-headed window with its archivolt; `w` the glass, R the band. */
  function arch(sd: Side, at: number, w: number, h0: number, spring: number, R: number, o: { posts?: number; d?: number } = {}) {
    const F = sd.F, s = at * sd.g, d = o.d ?? 0.2, n = detail ? 10 : 5, r = w / 2
    const ring: XY[] = [[s - r, h0], [s + r, h0]]
    for (let i = 0; i <= n; i++) { const p: XY = [s + r * Math.cos((Math.PI * i) / n), spring + r * Math.sin((Math.PI * i) / n)]; if (i > 0 && i < n || spring > h0 + 0.01) ring.push(p) }
    fpoly(win, F, ring, 0.07)
    archBand(stone, F, s, w, spring, R, d, n)
    if (detail && spring > h0 + 0.01) for (const g of [-1, 1]) fbox(stone, F, Math.min(s + g * r, s + g * (r + R)), Math.max(s + g * r, s + g * (r + R)), h0, spring, 0, d, 'ktb')
    if (detail) fbox(stone, F, s - r, s + r, h0 - 0.12, h0, 0, d, 'klr')
    if (o.posts) for (const g of [-1, 1]) {
      const c = g * o.posts, top = spring + Math.sqrt(r * r - (o.posts + 0.15) ** 2) - 0.02
      fbox(stone, F, s + c - 0.15, s + c + 0.15, h0, top, 0.07, 0.16, 'kb')
    }
    if (detail) {
      fbox(stone, F, s - 0.05, s + 0.05, h0, spring + r - 0.02, 0.07, 0.14, 'ktb')
      const z = spring > h0 + 0.01 ? spring : spring + r * 0.45, hw = spring > h0 + 0.01 ? r : Math.min(o.posts ?? r, r * 0.85)
      fbox(stone, F, s - hw + 0.02, s + hw - 0.02, z - 0.06, z + 0.06, 0.07, 0.15, 'klr')
    }
  }
  /** String course or cornice round a ring. */
  const string = (ring: XY[], z0: number, z1: number, d: number) => band(stone, ring, -0.02, d, z0, z1, detail ? {} : { bottom: false })
  /** A classical cornice: bed mould and corona, with brackets in the High model. */
  function cornice(ring: XY[], z0: number, z1: number, d: number, step = 1.5) {
    const m = z0 + (z1 - z0) * 0.5
    if (!detail) { band(stone, ring, -0.02, d, m, z1); return }
    band(stone, ring, -0.05, d * 0.35, z0, m, { top: null })
    band(stone, ring, -0.05, d, m, z1)
    if (detail && step) ring.forEach((a, i) => {
      const F = face(a, ring[(i + 1) % ring.length]), n = Math.round(F.L / step)
      if (n < 3) return
      for (let k = 0; k <= n; k++) { const c = 0.14 + ((F.L - 0.28) * k) / n; fbox(stone, F, c - 0.2, c + 0.2, m - (m - z0) * 0.75, m, d * 0.35, d * 0.85, 'kt') }
    })
  }
  /** Balustrades along a run of points. */
  const rail = (part: Part, pts: XY[], z: number, h: number, post = 4, t = 0.34) => { for (let i = 0; i + 1 < pts.length; i++) balustrade(part, pts[i], pts[i + 1], z, h, t, post) }
  /** An iron balcony rail between stone posts. */
  function balcony(pts: XY[], z: number, h: number, posts: XY[] = pts, rod = copper) {
    for (let i = 0; i + 1 < pts.length; i++) {
      const F = face(pts[i], pts[i + 1])
      if (detail) {
        fbox(rod, F, 0, F.L, z + h - 0.1, z + h, -0.12, 0)
        fbox(rod, F, 0, F.L, z + 0.12, z + 0.2, -0.1, -0.02)
        const n = Math.max(2, Math.round(F.L / 1.15))
        for (let k = 1; k < n; k++) { const c = (F.L * k) / n; fbox(rod, F, c - 0.035, c + 0.035, z - 0.02, z + h - 0.1, -0.095, -0.025, 'tb') }
      } else fbox(rod, F, 0, F.L, z, z + h, -0.14, 0, 'b')
    }
    if (detail || posts === pts) for (const [x, y] of posts) box(stone, x - 0.28, x + 0.28, y - 0.28, y + 0.28, z, z + h + 0.12, 'b')
  }
  /** A closed flight of steps along a face, from z0 (outer) up to z1 (at the face), each step down to 0. */
  function steps(F: Face, s0: number, s1: number, z0: number, z1: number, run: number) {
    const n = detail ? Math.max(2, Math.round((z1 - z0) / 0.2)) : 2
    for (let i = 0; i < n; i++) {
      const zt = z1 - ((z1 - z0) * (i + 1)) / (n + 1) , d0 = (run * i) / n, d1 = (run * (i + 1)) / n
      fbox(stone, F, s0, s1, 0, zt, d0, d1, i === n - 1 ? 'kb' : 'kb')
    }
  }
  /** A cast-iron candelabrum. Its globes are `window` glass: the map draws `lamp` only at night. */
  function candelabrum(x: number, y: number, z: number, h: number, arms = 3, foot = 0.9) {
    if (!detail && !arms) return
    box(stone, x - foot * 0.55, x + foot * 0.55, y - foot * 0.55, y + foot * 0.55, z, z + foot, 'b')
    const b = z + foot, n = detail ? 6 : 4, t = b + h
    if (!detail) { lathe(copper, x, y, [[0.3, b], [0.14, t]], 4); lathe(win, x, y, [[0.15, t - 0.1], [0.5, t + 0.35], [0, t + 0.9]], 4); return }
    lathe(copper, x, y, arms ? [[0.36, b], [0.28, b + 0.5], [0.1, b + 0.75], [0.12, t]] : [[0.16, b], [0.08, t]], n)
    const globe = (gx: number, gy: number, gz: number, r: number) => lathe(win, gx, gy, [[r * 0.4, gz], [r, gz + r * 0.8], [0, gz + r * 1.9]], 5, { bottom: true })
    globe(x, y, t - 0.03, 0.26)
    if (detail) for (let i = 0; i < arms; i++) {
      const a = (2 * Math.PI * i) / arms, gx = x + 0.55 * Math.cos(a), gy = y + 0.55 * Math.sin(a)
      K.obox(copper, [x, y], [gx, gy], 0.08, t - 0.42, t - 0.3, 'lr')
      globe(gx, gy, t - 0.32, 0.2)
    }
  }

  // ---- roofs -----------------------------------------------------------------
  /** A copper vent or finial. */
  const vent = (x: number, y: number, z: number, r: number, h: number, needle = 0) => {
    const n = detail ? 7 : 5
    lathe(copper, x, y, detail ? [[r * 0.62, z], [r * 0.55, z + h * 0.68], [r, z + h * 0.74], [r, z + h * 0.8], [r * 0.25, z + h]] : [[r * 0.6, z], [r * 0.9, z + h * 0.75], [0, z + h]], n)
    if (needle && detail) lathe(copper, x, y, [[0.05, z + h], [0.02, z + h + needle]], 4)
  }

  // ===== Main house ============================================================
  prism(stone, MAIN, 0, COR - 0.1, { top: null })
  if (detail) band(stone, MAIN, -0.05, 0.22, 0, 5.3, { bottom: false }) // plinth
  string(MAIN, 11.75, 12.15, 0.32)
  string(MAIN, 18.65, 18.95, 0.24)
  if (detail) {
    string(MAIN, 12.65, 12.85, 0.12)
    string(MAIN, 24.2, 24.38, 0.1)
  }
  cornice(MAIN, 24.95, COR, 0.8)
  cap(copper, offset(MAIN, -0.28), [], COR + 0.02)
  // balustrade on its plinth
  if (!detail) { band(stone, MAIN, -0.3, 0.05, COR, BAL, { bottom: false, inner: true }) } else {
  band(stone, MAIN, -0.42, 0.06, COR, 26.95, { bottom: false, inner: true })
  MAIN.forEach((a, i) => { const R = offset(MAIN, 0.03), p = R[i], q = R[(i + 1) % R.length]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 1) balustrade(stone, p, q, 26.95, BAL - 26.95, 0.3, 5, 1.15) }) }
  // hipped copper roof up to the lantern, and the west bay's hip dying into it
  {
    const A: XY[] = rect(-35.6, -4.95, -14.75, 39.75), B = rect(LAN.x0 + 0.05, LAN.x1 - 0.05, LAN.y0 + 0.05, LAN.y1 - 0.05), z0 = COR + 0.02, z1 = 29.0
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(copper, [[...A[i], z0], [...A[j], z0], [...B[j], z1], [...B[i], z1]], [0, 0, 1]) }
    const k = (z1 - z0) / (B[0][0] - A[0][0]), ax = -33.6, P: V3 = [ax, 12.25, z0 + (ax + 35.6) * k]
    const q: V3[] = [[-35.6, 17.4, z0], [-39.5, 17.4, z0], [-39.5, 7.1, z0], [-35.6, 7.1, z0]]
    for (let i = 0; i < 3; i++) poly(copper, [q[i], q[i + 1], P], [0, 0, 1])
  }
  // the lantern (belvedere): sandstone walls of glass under a segmental copper vault
  {
    const L = rect(LAN.x0, LAN.x1, LAN.y0, LAN.y1)
    prism(sand, L, LAN.base, LAN.eave, { top: null })
    band(sand, L, -0.05, 0.12, 28.6, 29.9)
    if (detail) band(sand, L, -0.05, 0.14, 33.75, 34.0)
    band(sand, L, -0.05, 0.3, 34.75, LAN.eave - 0.02)
    const n = detail ? 12 : 4, hw = 7.3, rise = LAN.crown - LAN.eave - 0.05, R = (hw * hw + rise * rise) / (2 * rise), zc = LAN.eave + 0.05 + rise - R
    const arc = (r: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = Math.asin(hw / R) * (1 - (2 * i) / n); return [CX + r * Math.sin(a), zc + r * Math.cos(a)] })
    const top = arc(R), bot = arc(R - 0.3), y0 = LAN.y0 - 0.5, y1 = LAN.y1 + 0.5
    for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [top[i], top[i + 1], bot[i], bot[i + 1]], m = (a[0] + b[0]) / 2 - CX
      poly(copper, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [m / R, 0, 1])
      poly(copper, [[c[0], y0, c[1]], [d[0], y0, d[1]], [d[0], y1, d[1]], [c[0], y1, c[1]]], [-m / R, 0, -1])
      for (const [y, o] of [[y0, -1], [y1, 1]]) poly(copper, [[a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], [c[0], y, c[1]]], [0, o, 0])
      for (const [y, o] of [[LAN.y0, -1], [LAN.y1, 1]]) {
        const xa = Math.max(LAN.x0, Math.min(LAN.x1, c[0])), xb = Math.max(LAN.x0, Math.min(LAN.x1, d[0]))
        const zz = (x: number) => zc + Math.sqrt((R - 0.15) ** 2 - (x - CX) ** 2)
        if (Math.abs(xa - xb) > 0.01) poly(sand, [[xa, y, LAN.eave - 0.05], [xb, y, LAN.eave - 0.05], [xb, y, zz(xb)], [xa, y, zz(xa)]], [0, o, 0])
      }
    }
    for (const i of [0, n]) poly(copper, [[top[i][0], y0, top[i][1]], [top[i][0], y1, top[i][1]], [bot[i][0], y1, bot[i][1]], [bot[i][0], y0, bot[i][1]]], [i ? -1 : 1, 0, 0])
    for (const sd of [S(LAN.y0), N(LAN.y1)]) if (detail) for (let i = -3; i <= 3; i++) lanternLight(sd, CX + i * 1.6, 1.1); else lights(sd, CX, 7, 1.6)
    if (detail) for (const sd of [S(LAN.y0), N(LAN.y1)]) fbox(sand, sd.F, CX * sd.g - 5.6, CX * sd.g + 5.6, 33.3, 33.75, 0, 0.2, 'k')
    const mid = (LAN.y0 + LAN.y1) / 2, groups: [number, number][] = [[-14.7, 3], [-7.95, 3], [0, 5], [7.95, 3], [14.7, 3]]
    for (const sd of [Ea(LAN.x1), We(LAN.x0)]) {
      for (const [c, m] of groups) if (!detail) lights(sd, mid + c, m, 1.85); else for (let i = 0; i < m; i++) lanternLight(sd, mid + c + (i - (m - 1) / 2) * 1.85, 1.2)
      if (detail) for (const [c, m] of groups) fbox(sand, sd.F, (mid + c) * sd.g - m * 0.925 + 0.1, (mid + c) * sd.g + m * 0.925 - 0.1, 33.3, 33.75, 0, 0.2, 'k')
      if (detail) for (const c of [-18.1, -11.35, -4.9, 4.9, 11.35, 18.1]) fbox(sand, sd.F, (mid + c) * sd.g - 0.4, (mid + c) * sd.g + 0.4, 29.9, 33.75, 0, 0.12, 'ktb')
    }
    for (const g of [-1, 1]) for (const y of [LAN.y0 + 0.5, 7.9, 17.4, LAN.y1 - 0.4]) lathe(stone, CX + g * 6.3, y, detail ? [[0.42, 35.1], [0.38, 37.1], [0.5, 37.12], [0.5, 37.35]] : [[0.55, 35.1], [0.5, 37.3]], detail ? 6 : 4)
    vent(CX, 28.0, 36.3, 1.15, 1.2, 1.6)
    vent(CX, -2.9, 36.3, 1.15, 1.2, 1.6)
    lathe(copper, CX - 0.4, 12.7, [[0.75, 36.4], [0.3, 37.6], [0.14, 38.6], [detail ? 0.09 : 0.14, 44.6]], detail ? 8 : 5)
  }
  /** Low: a row of m lights as one panel with the piers in front. */
  function lights(sd: Side, at: number, m: number, pitch: number) {
    const s = at * sd.g, w = m * pitch - 0.45
    fbox(win, sd.F, s - w / 2, s + w / 2, 29.95, 33.3, 0, 0.1, 'kb')
    if (m > 5) for (let i = 1; i < m; i++) { const c = s + (i - m / 2) * pitch; fbox(sand, sd.F, c - 0.24, c + 0.24, 29.95, 33.3, 0.1, 0.2, 'ktb') }
  }
  function lanternLight(sd: Side, at: number, w: number) {
    const s = at * sd.g, F = sd.F
    fbox(win, F, s - w / 2, s + w / 2, 29.9, 33.3, 0, 0.07, 'klrtb')
    for (const g of [-1, 1]) { const a = s + g * (w / 2 + 0.11); fbox(sand, F, a - 0.11, a + 0.11, 29.9, 33.3, 0, 0.2, 'ktb') }
    for (const z of [31.05, 32.2]) fbox(stone, F, s - w / 2, s + w / 2, z - 0.04, z + 0.04, 0.07, 0.14, 'klr')
  }

  const s0 = S(-15.2), n0 = N(detail ? 40.2 : 40.4), n1 = N(detail ? 40.5 : 40.4)
  // ---- windows by storey: 2nd floor, 1st floor, ground floor
  const f2 = (sd: Side, at: number, w = 1.15) => window_(sd, at, w, 19.65, 22.05, { head: 'flat' })
  const f1 = (sd: Side, at: number, w = 1.35) => window_(sd, at, w, 13.0, 16.0, { head: 'ped', bold: sd === s0 })
  const g0 = (sd: Side, at: number, w = 1.45) => window_(sd, at, w, 5.6, 8.95, { head: 'flat' })
  const both = [-1, 1]
  /** Ground floor with a white mezzanine light over a coupled window. */
  const mezz = (sd: Side, at: number) => {
    window_(sd, at, 2.05, 9.4, 10.75, { lights: 2 })
    window_(sd, at, 1.7, 5.0, 7.6, { lights: 1 })
  }
  // south, garden
  for (const x of [-12.15, -9.05, 9.05, 12.15]) { f2(s0, CX + x); f1(s0, CX + x); g0(s0, CX + x) }
  for (const x of [-3.35, 0, 3.35]) {
    f2(s0, CX + x, 1.25); f1(s0, CX + x, 1.4)
    window_(s0, CX + x, 1.85, FL + 0.08, detail ? 8.9 : 10.15, {}, door)
    if (detail) window_(s0, CX + x, 1.85, 9.35, 10.15, { bars: false })
  }
  { // two storeys of four columns
    const y0 = -19.3, cy = -18.65, xs = [-5.04, -1.68, 1.68, 5.04].map((x) => CX + x), R = (o: number, y: number): XY[] => rect(CX - 5.6 - o, CX + 5.6 + o, y - o, -15.1)
    prism(stone, R(0.1, y0), 0, FL)
    steps(face([CX - 4.2, y0 - 0.1], [CX + 4.2, y0 - 0.1]), 0, 8.4, DECK, FL, 1.5)
    for (const [z0, z1, z2, r, k] of [[FL, 10.65, 12.05, 0.42, 'tuscan'], [12.05, 17.8, 19.0, 0.35, 'corinthian']] as [number, number, number, number, 'tuscan' | 'corinthian'][]) {
      for (const x of xs) column(stone, x, cy, r, z0, z1, k)
      prism(stone, R(0, y0), z1, z2 - 0.3, { bottom: true, top: null })
      prism(stone, R(0.35, y0), z2 - 0.3, z2, { bottom: true })
    }
    const rp: XY[] = [[CX - 5.6, -15.15], [CX - 5.6, y0], [CX + 5.6, y0], [CX + 5.6, -15.15]]
    balcony(rp, 19.0, 1.1, [[CX - 5.42, y0 + 0.18], [CX - 1.7, y0 + 0.18], [CX + 1.7, y0 + 0.18], [CX + 5.42, y0 + 0.18]], detail ? iron : sand)
    if (detail) for (let i = 0; i < 3; i++) balcony([[xs[i] + 0.47, cy], [xs[i + 1] - 0.47, cy]], 12.05, 1.0, [], iron)
  }
  // north, forecourt
  for (const g of both) {
    f2(n0, CX + g * 11.85); f1(n0, CX + g * 11.85); mezz(n0, CX + g * 11.85)
    f2(n1, CX + g * 5.95); f1(n1, CX + g * 5.95); mezz(n1, CX + g * 6.5)
  }
  arch(n1, CX, 6.2, 20.05, 20.05, 0.85, { posts: 1.45, d: 0.4 })
  { // the three-light window over the porch, under the lunette's balcony
    const F = n1.F, s = -CX
    fbox(stone, F, s - 4.0, s + 4.0, 17.9, 19.95, 0, 0.6, 'k')
    for (const g of both) fbox(stone, F, s + g * 3.55 - 0.45, s + g * 3.55 + 0.45, 12.45, 17.9, 0, 0.36, 'ktb')
    triple(n1, CX, 5.8, 13.0, 16.0)
    if (detail) balcony([[CX + 3.9, 41.07], [CX - 3.9, 41.07]], 19.95, 0.5, [])
  }
  { // porte-cochere
    const y1 = 48.0, w = 5.2, R = (o: number): XY[] => rect(CX - w - o, CX + w + o, 40.3, y1 + o)
    prism(stone, R(0.1), 0, FL)
    steps(face([CX + 3.4, y1 + 0.1], [CX - 3.4, y1 + 0.1]), 0, 6.8, FORE, FL, 2.0)
    for (const g of both) {
      for (const [x, y] of [[4.65, 47.3], [3.45, 47.3], [4.65, 42.4]]) column(stone, CX + g * x, y, 0.43, FL, 11.1, 'corinthian')
      box(stone, CX + g * 3.5 - 0.5, CX + g * 3.5 + 0.5, 40.4, 41.0, FL, 11.1, 'nb'.replace('n', '')) // responds
      box(stone, CX + g * 4.3 - 0.65, CX + g * 4.3 + 0.65, y1 + 0.1, y1 + 1.4, 0, 4.9, 'b')
      candelabrum(CX + g * 4.3, y1 + 0.75, 4.9, 3.6, 3, 0.25)
    }
    prism(stone, R(0), 11.1, 12.1, { bottom: true, top: null })
    prism(stone, R(0.4), 12.1, 12.45, { bottom: true })
    // the glazed entrance at the back
    window_(n1, CX, 5.7, FL + 0.05, 10.9, { bars: false }, detail ? sand : win)
    if (detail) { // dark glass, a transom and door posts, set on the shaded reveal
      const F = n1.F, s = -CX
      for (const [a, b] of [[-2.75, -1.05], [-0.95, 0.95], [1.05, 2.75]]) { fbox(win, F, s + a, s + b, 8.5, 10.7, 0.07, 0.15, 'k'); fbox(a === -0.95 ? door : win, F, s + a, s + b, FL + 0.05, 8.35, 0.07, 0.15, 'kb') }
    }
    const P = (x: number, y: number): XY => [CX + x, y]
    balcony([P(w, 40.45), P(w, y1), P(-w, y1), P(-w, 40.45)], 12.45, 1.05, both.flatMap((g) => [P(g * 4.99, y1 - 0.18), P(g * 3.5, y1 - 0.18)]))
    if (detail) for (const g of both) for (const x of [4.9, 3.5]) lathe(copper, CX + g * x, y1 - 0.2, [[0.16, 13.6], [0.12, 13.75], [0.42, 14.1], [0.34, 14.2]], 8)
    // curved drive ramps either side, solid to the ground
    for (const g of both) ramp(CX, g, 5.3, detail ? 15.6 : 15.5, 40.4, 47.2, 44.6, FL - 0.02, FORE + 0.12)
  }
  /** A drive ramp from a porch's side to the forecourt, its outer kerb curved. */
  function ramp(cx: number, g: number, x0: number, x1: number, yi: number, yo: number, ye: number, z0: number, z1: number) {
    const n = detail ? 6 : 2
    const at = (i: number) => { const t = i / n; return { x: cx + g * (x0 + (x1 - x0) * t), o: yo + (ye - yo) * t * t, z: z0 + (z1 - z0) * t } }
    for (let i = 0; i < n; i++) {
      const a = at(i), b = at(i + 1)
      poly(sand, [[a.x, yi, a.z], [b.x, yi, b.z], [b.x, b.o, b.z], [a.x, a.o, a.z]], [0, 0, 1])
      poly(stone, [[a.x, a.o, 0], [b.x, b.o, 0], [b.x, b.o, b.z], [a.x, a.o, a.z]], [0, 1, 0])
      if (detail) K.obox(stone, [a.x, a.o - 0.2], [b.x, b.o - 0.2], 0.4, 0.2, b.z + 0.45)
    }
    const e = at(n)
    if (cx === KX) poly(stone, [[cx + g * x0, yi, 0], [e.x, yi, 0], [e.x, yi, e.z], [cx + g * x0, yi, z0]], [0, -1, 0]) // the areaway side
    poly(stone, [[e.x, yi, 0], [e.x, e.o, 0], [e.x, e.o, e.z], [e.x, yi, e.z]], [g, 0, 0])
    box(stone, e.x - 0.6, e.x + 0.6, e.o - 0.8, e.o + 0.4, 0, e.z + 0.35, 'b')
    candelabrum(e.x, e.o - 0.2, e.z + 0.35, 3.6, 3, 0.25)
  }
  // east, courtyard; west, park
  const e0 = Ea(-4.1), eN = Ea(-4.9)
  for (const d of [-9.1, -5.5, -1.8, 1.8, 5.5, 9.1]) { f2(e0, 12.2 + d); f1(e0, 12.2 + d); g0(e0, 12.2 + d, 1.35) }
  for (const y of [27.1, -2.0]) arch(e0, y, 4.0, 20.05, 20.05, 0.6, { posts: 1.0, d: 0.3 })
  triple(e0, -2.0, 4.2, 12.9, 17.6, 2)
  for (const y of [-10.6, 35.2]) f2(eN, y, 2.0)
  f1(eN, 35.2, 2.0); mezz(eN, 35.2)
  const w0 = We(detail ? -36.0 : -36.2), wC = We(detail ? -36.4 : -36.2), wB = We(-40.0)
  for (const y of [5.2, 2.35, -0.5, -3.35, 19.3, 22.15, 25.0, 27.85]) {
    f2(w0, y)
    tiers(w0, y, 1.25, 13.0, 15.2, 16.0, 17.4); tiers(w0, y, 1.3, 5.6, 7.9, 8.7, 10.2)
  }
  f2(wC, 34.9); f1(wC, 34.9); mezz(wC, 34.9); f2(wC, -10.2)
  { // the west bay: two storeys of great windows and the lunette with its round balcony
    const y = 12.25, F = wB.F, s = -y
    triple(wB, y, 7.4, 5.6, 10.6); triple(wB, y, 7.4, 12.95, 17.8)
    arch(wB, y, 6.4, 19.5, 19.5, 0.8, { posts: 1.45, d: 0.35 })
    if (detail) for (const g of both) { fbox(stone, F, s + g * 4.75 - 0.6, s + g * 4.75 + 0.6, 5.3, 11.75, 0, 0.25, 'ktb'); fbox(stone, F, s + g * 4.75 - 0.6, s + g * 4.75 + 0.6, 12.15, 18.65, 0, 0.2, 'ktb') }
    const n = detail ? 8 : 4, ring = (r: number, z: number): V3[] => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI / 2 + (Math.PI * i) / n; return [-39.98 + r * 0.8 * Math.cos(a), y + r * Math.sin(a), z] })
    const A = ring(0.5, 18.0), B = ring(1.7, 18.75), C = ring(1.7, 19.1), D = ring(1.7, 20.0)
    for (let i = 0; i < n; i++) {
      const m: V3 = [A[i][0] + A[i + 1][0] + 79.96, A[i][1] + A[i + 1][1] - 2 * y, 0]
      poly(stone, [A[i], A[i + 1], B[i + 1], B[i]], [m[0], m[1], -1]); poly(stone, [B[i], B[i + 1], C[i + 1], C[i]], m)
      if (detail) K.obox(copper, [D[i][0] + 0.08, D[i][1]], [D[i + 1][0] + 0.08, D[i + 1][1]], 0.08, 19.9, 20.0)
      if (detail) box(copper, D[i][0] + 0.05, D[i][0] + 0.12, D[i][1] - 0.035, D[i][1] + 0.035, 19.1, 19.92, 'tb')
    }
    poly(stone, C, [0, 0, 1]); poly(stone, A, [0, 0, -1])
    if (detail) for (const [sd] of [[S(6.6), 1], [N(17.9), 1]] as [Side, number][]) { window_(sd, -38.2, 1.5, 19.9, 21.3, { bars: false }); window_(sd, -38.2, 1.5, 22.2, 23.4, { bars: false }) }
  }

  // ===== Two-storey annexes ====================================================
  /** A block with the villa's strings, a cornice and a plain parapet. */
  function annex(x0: number, x1: number, y0: number, y1: number, top: number, strings = true) {
    const R = rect(x0, x1, y0, y1)
    prism(stone, R, 0, top - 0.9, { top: null })
    if (detail) band(stone, R, -0.05, 0.18, 0, 5.3, { bottom: false })
    if (strings && detail) { string(R, 11.75, 12.15, 0.3) }
    if (!detail) { band(stone, R, -0.35, 0.2, top - 0.95, top); cap(sand, offset(R, -0.35), [], top); return }
    band(stone, R, -0.05, 0.35, top - 1.05, top - 0.7)
    band(stone, R, -0.4, 0.05, top - 0.7, top, { bottom: false, inner: true })
    cap(sand, offset(R, -0.39), [], top - 0.68)
  }
  annex(-4.3, 0.3, 23.1, 31.2, ANN)
  annex(-41.1, -36.2, -13.9, -6.8, ANN)
  annex(-4.95, 4.1, -14.2, -6.2, ANN)
  annex(50.1, 54.4, -13.9, -7.2, 17.72)
  annex(26.9, 30.5, -14.0, -2.7, 16.3)
  if (detail) for (const pts of [
    [[-4.0, 31.0], [0.1, 31.0], [0.1, 23.3], [-4.0, 23.3]], [[-36.5, -13.7], [-40.9, -13.7], [-40.9, -7.0], [-36.5, -7.0]], [[-4.8, -14.0], [3.9, -14.0]],
  ] as XY[][]) balcony(pts.length === 4 && pts[0][0] > -5 ? [...pts].reverse() : pts, ANN - 0.02, 0.4, [])
  { // the north-east annex: a door and three tiers of three lights towards the court
    const sd = Ea(0.3), y = 27.15
    triple(sd, y, 4.4, 13.0, 17.4, 2)
    triple(sd, y, 4.4, 8.6, 10.6)
    for (const g of both) window_(sd, y + g * 1.75, 0.9, 5.3, 7.9, { bars: false })
    window_(sd, y, 1.5, FORE + 0.9, 7.9, {}, door)
    steps(face([0.48, y - 1.4], [0.48, y + 1.4]), 0, 2.8, FORE - 0.1, FORE + 0.9, 1.2)
  }
  { const a = We(-41.1), b = S(-13.9) // south-west annex, its bay window drawn as a shallow box
    f1(a, -10.35); f1(b, -38.8); g0(b, -38.8)
    box(stone, -42.0, -41.05, -12.3, -8.4, 0, 10.2, 'eb')
    box(stone, -42.2, -41.05, -12.5, -8.2, 10.2, 10.5, 'e')
    window_(We(-42.0), -10.35, 2.4, 5.8, 9.2) }
  { const sd = S(-14.2), x = -0.45 // the connector's garden front
    triple(sd, x, 4.4, 13.1, 15.8); triple(sd, x, 4.4, 5.7, 8.8)
    if (detail) pediment(sd.F, x, 5.6, 16.1, 1.0); else fbox(stone, sd.F, x - 2.7, x + 2.7, 16.1, 16.7, 0, 0.3, 'k') }
  { const sd = S(-13.9); f1(sd, 52.3, 1.3); g0(sd, 52.3, 1.3); const c = S(-14.0); window_(c, 28.65, 1.3, 11.9, 14.4, { head: 'ped' }); g0(c, 28.65, 1.3) }

  // ===== The link: ballroom wing ===============================================
  {
    const R = rect(LINK.x0, LINK.x1, LINK.y0, LINK.y1), c = LINK.cor, sd = S(LINK.y0), nd = N(LINK.y1), mid = (LINK.x0 + LINK.x1) / 2
    prism(stone, R, 0, c - 0.1, { top: null })
    if (detail) band(stone, R, -0.05, 0.18, 0, 4.9, { bottom: false })
    string(R, 10.45, 10.85, 0.32)
    cornice(R, 16.15, c, 0.5, 0)
    cap(copper, offset(R, -0.28), [], 17.2)
    if (!detail) { band(stone, R, -0.3, 0.05, c, LINK.bal, { bottom: false, inner: true }) }
    else band(stone, R, -0.36, 0.06, c, 17.32, { bottom: false, inner: true })
    if (detail) for (let i = 0; i < 4; i++) { const Q = offset(R, 0.03); balustrade(stone, Q[i], Q[(i + 1) % 4], 17.32, LINK.bal - 17.32 + 0.15, 0.3, i % 2 ? 6 : 4.5, 1.0) }
    box(stone, 5.9, 24.7, -10.4, -4.8, 17.2, 18.35, 'b')
    const bay = 4.5
    for (let i = -2; i <= 2; i++) {
      const x = mid + i * bay
      window_(sd, x, 1.75, 11.6, 14.4, detail ? { head: 'ped' } : {})
      arch(sd, x, 2.3, 4.85, 8.05, detail ? 0.34 : 0.3, { d: 0.2 })
    }
    for (let i = -2.5; i <= 2.5; i++) {
      const x = mid + i * bay * (Math.abs(i) > 2 ? 0.975 : 1)
      if (detail) fbox(stone, sd.F, x - 0.68, x + 0.68, 4.9, 10.45, 0, 0.14, 'ktb')
      for (const g of detail ? both : [0]) {
        const h = detail ? 0.28 : 0.65
        fbox(stone, sd.F, x + g * 0.38 - h, x + g * 0.38 + h, 10.85, 16.15, 0, 0.16, 'ktb')
        if (detail) fbox(stone, sd.F, x + g * 0.38 - 0.34, x + g * 0.38 + 0.34, 15.5, 16.0, 0, 0.26, 'k')
      }
    }
    if (detail) for (const x of [mid - 10.9, mid - 5.2, mid - 2.9, mid + 2.9, mid + 5.2, mid + 10.9]) {
      const w = Math.abs(x - mid) === 5.2 ? 0.95 : 0.35
      fbox(stone, nd.F, -x - w, -x + w, 11.1, 16.15, 0, 0.16, 'ktb')
      if (detail) fbox(stone, nd.F, -x - w - 0.06, -x + w + 0.06, 15.5, 16.0, 0, 0.26, 'k')
    }

    // the colonnade on the court: open bays with a ceiling and a shaded back
    const yF = 0.4, zc = 9.6, zt = 10.75, cz = 11.1
    const slab = (x0: number, x1: number, y1: number, y0: number, skip = '') => {
      box(stone, x0, x1, y0, y1, zc, zt, 't' + skip)
      box(stone, x0 - 0.02, x1 + 0.02, y0, y1 + 0.35, zt, cz, 'ts' + skip)
      box(copper, x0 - 0.02, x1 + 0.02, y0, y1 + 0.35, cz, cz + 0.05, 'bs')
    }
    slab(3.9, 26.0, yF, LINK.y1 + 0.02)
    box(stone, 3.9, 26.0, LINK.y1 + 0.02, yF, 0, FL, 'tb'); box(sand, 3.9, 26.0, LINK.y1 + 0.02, yF, FL - 0.05, FL, 'bnsew')
    for (const [a, b] of [[5.0, 9.9], [21.0, 25.9]]) {
      box(sand, a - 0.05, b + 0.05, LINK.y1 + 0.18, LINK.y1 + 0.27, FL, zc, 'tb')
      column(stone, (a + b) / 2, yF - 0.55, 0.36, FL, zc, 'ionic')
    }
    box(stone, 3.9, 5.0, LINK.y1 + 0.02, yF - 0.05, FL, zc, 'tb')
    box(stone, 25.9, 30.35, LINK.y1 + 0.02, yF, 0, zt, 'tb') // the room beside the Kleines Haus
    box(stone, 25.9, 30.35, LINK.y1 + 0.02, yF + 0.35, zt, cz, 'ts'); box(copper, 25.9, 30.35, LINK.y1 + 0.02, yF + 0.35, cz, cz + 0.05, 'bs')
    window_(N(yF), 28.3, 2.6, 6.0, 9.4, { lights: 1 })
    // the portal block
    const px = mid
    box(stone, px - 5.55, px + 5.55, LINK.y1 + 0.02, 1.7, 0, zt, 'tb')
    box(stone, px - 5.9, px + 5.9, LINK.y1 + 0.02, 2.05, zt, cz + 0.1, 'ts'); box(copper, px - 5.9, px + 5.9, LINK.y1 + 0.02, 2.05, cz + 0.1, cz + 0.16, 'bs')
    box(stone, px - 3.75, px + 3.75, 1.6, 2.5, 0, zt, 'stb')
    for (const g of both) {
      box(stone, px + g * 3.3 - 0.4, px + g * 3.3 + 0.4, 2.45, 3.1, 0, zc, 'stb')
      column(stone, px + g * 2.35, 2.85, 0.33, 4.3, zc, 'ionic')
      box(stone, px + g * 2.35 - 0.5, px + g * 2.35 + 0.5, 2.45, 3.3, 0, 4.3, 'sb')
    }
    box(stone, px - 3.75, px + 3.75, 2.45, 3.2, zc, zt, 'st'); box(stone, px - 4.05, px + 4.05, 1.9, 3.5, zt, cz + 0.2, ''); 
    { // its low copper hip
      const r: V3[] = [[px - 3.7, -2.7, cz + 0.2], [px + 3.7, -2.7, cz + 0.2], [px + 3.7, 3.2, cz + 0.2], [px - 3.7, 3.2, cz + 0.2]], a: V3 = [px - 0.8, -2.7, 12.3], b: V3 = [px + 0.8, -2.7, 12.3], a1: V3 = [px - 0.8, 0.6, 12.3], b1: V3 = [px + 0.8, 0.6, 12.3]
      poly(copper, [r[3], r[2], b1, a1], [0, 1, 1]); poly(copper, [r[0], r[3], a1, a], [-1, 0, 1]); poly(copper, [r[2], r[1], b, b1], [1, 0, 1]); poly(copper, [a, b, b1, a1], [0, 0, 1])
    }
    window_(N(2.5), px, 1.9, FORE + 0.5, 7.6, { head: 'ped' }, door)
    steps(face([px + 1.7, 2.5], [px - 1.7, 2.5]), 0, 3.4, FORE, FORE + 0.5, 1.1)
    // the connector's loggia, three columns between piers
    slab(-4.0, 3.9, 1.3, -6.1)
    box(stone, -4.0, 3.9, -6.1, 1.3, 0, FL, 'tb'); box(sand, -4.0, 3.9, -6.1, 1.3, FL - 0.05, FL, 'bnsew')
    box(sand, -4.0, 3.9, -6.05, -5.95, FL, zc, 'tb')
    box(stone, 3.1, 3.92, LINK.y1 + 0.05, 1.25, FL, zc, 'tb')
    for (const x of [-2.7, -0.75, 1.2]) column(stone, x, 0.75, 0.36, FL, zc, 'ionic')
  }

  // ===== Kleines Haus ==========================================================
  {
    const R = rect(KH.x0, KH.x1, KH.y0, KH.y1), c = K_COR
    prism(stone, R, 0, c - 0.1, { top: null })
    if (detail) band(stone, R, -0.05, 0.2, 0, 5.2, { bottom: false })
    string(R, 10.95, 11.35, 0.3); string(R, 16.65, 16.95, 0.24)
    if (detail) { string(R, 11.75, 11.9, 0.12); string(R, 22.0, 22.15, 0.1) }
    cornice(R, 23.05, c, 0.75, 1.4)
    // copper gutter wall with acroteria posts, hipped copper roof
    band(copper, R, 0.2, 0.62, c, c + 0.65, { bottom: false, inner: true })
    const Q = offset(R, 0.42), z0 = c + 0.3, r0 = -5.2, r1 = 2.3, zr = 27.4
    const e = offset(R, 0.3), a: V3 = [KX, r0, zr], b: V3 = [KX, r1, zr], v = (i: number): V3 => [...e[i], z0]
    poly(copper, [v(0), v(1), a], [0, -1, 1]); poly(copper, [v(1), v(2), b, a], [1, 0, 1]); poly(copper, [v(2), v(3), b], [0, 1, 1]); poly(copper, [v(3), v(0), a, b], [-1, 0, 1])
    for (let i = 0; i < 4; i++) {
      const F = face(Q[i], Q[(i + 1) % 4]), ps = detail ? [0, 1 / 3, 2 / 3] : [0]
      for (const p of ps) fbox(copper, F, p * F.L - 0.28, p * F.L + 0.28, c, c + 1.25, -0.28, 0.28, 'b')
      if (detail) { const n = Math.round(F.L / 1.65); for (let k = 1; k < n; k++) { const s = (F.L * k) / n; poly(copper, [F.P(s - 0.22, c + 0.64, 0.05), F.P(s + 0.22, c + 0.64, 0.05), F.P(s, c + 1.1, 0.05)], F.N); poly(copper, [F.P(s - 0.22, c + 0.64, 0.05), F.P(s + 0.22, c + 0.64, 0.05), F.P(s, c + 1.1, 0.05)], [-F.N[0], -F.N[1], 0]) } }
    }
    for (const [x, y] of [[36.7, 3.9], [44.4, 4.0], [36.8, -7.0], [44.4, -6.9]]) vent(x, y, 25.6, 0.72, 3.6, 2.2)
    lathe(copper, KX, -1.4, [[1.1, 27.2], [0.8, 27.9], [0.3, 28.5], [0.16, 30.2], [detail ? 0.08 : 0.13, 37.6]], detail ? 8 : 5)

    const f2k = (sd: Side, at: number, w = 1.25) => window_(sd, at, w, 17.85, 20.35, { head: 'flat' })
    const f1k = (sd: Side, at: number, w = 1.4) => window_(sd, at, w, 11.95, 14.85, { head: 'ped' })
    const g0k = (sd: Side, at: number, w = 1.45) => window_(sd, at, w, 6.0, 9.0, { head: 'flat' })
    const sd = S(KH.y0), nd = N(KH.y1), ed = Ea(KH.x1), wd = We(KH.x0)
    for (const g of both) { for (const q of [sd, nd]) { const o = q === sd ? 6.8 : 6.05; f2k(q, KX + g * o); f1k(q, KX + g * o); g0k(q, KX + g * o) } }
    for (const x of [-2, 0, 2]) window_(sd, KX + x, 1.1, 17.3, 20.35, x ? {} : {})
    fbox(stone, sd.F, KX - 3.3, KX + 3.3, 20.75, 21.05, 0, 0.4, 'k')
    window_(nd, KX, 2.9, 17.85, 20.35, { head: 'flat', lights: 2 }); window_(nd, KX, 2.9, 11.95, 14.85, { head: 'ped', lights: 2 })
    for (const y of [-3.5, 0.6, 4.7, 8.8]) { f2k(ed, y); f1k(ed, y); g0k(ed, y) }
    f2k(ed, -9.4, 2.3)
    window_(wd, 7.6, 2.4, 17.85, 20.35, { head: 'flat', lights: 2 }); window_(wd, -9.4, 2.4, 17.85, 20.35, { head: 'flat', lights: 2 })
    f2k(wd, -3.3, 1.1)
    arch(wd, 2.2, 1.8, 17.85, 19.6, 0.3)
    for (const [y, w, l] of [[7.6, 2.4, 2], [2.2, 1.3, 1]]) { tiers(wd, y, w, 12.1, 13.6, 14.4, 15.7, l); tiers(wd, y, w, 5.9, 7.4, 8.1, 9.5, l) }
    if (detail) for (const [q, xs] of [[sd, [-6.8, -2, 0, 2, 6.8].map((x) => KX + x)], [nd, [-6.05, -0.75, 0.75, 6.05].map((x) => KX + x)], [ed, [-9.4, -3.5, 0.6, 4.7, 8.8]], [wd, [-9.4, -3.3, 2.2, 7.6]]] as [Side, number[]][])
      for (const x of xs) fbox(win, q.F, x * q.g - 0.2, x * q.g + 0.2, 22.35, 22.75, 0, 0.08, 'k')

    // the garden bay: two storeys, two columns in antis each, a balcony on top
    const y0 = -17.0, bx = 3.55, bs = S(y0)
    const B = rect(KX - bx, KX + bx, y0, KH.y0 + 0.1)
    prism(stone, B, 0, 16.4, { top: null })
    if (detail) band(stone, B, -0.05, 0.15, 0, 5.0, { bottom: false }); band(stone, B, -0.05, 0.3, 10.9, 11.3)
    prism(stone, offset(B, 0.45), 16.4, 16.85, { bottom: true })
    for (const [z0_, z1_] of [[5.0, 9.9], [11.4, 15.7]]) {
      const F = bs.F
      if (detail) window_(bs, KX, 1.95, z0_ + (z0_ > 9 ? 0.75 : 0.05), z1_ - 0.6, {}, z0_ > 9 ? win : door)
      if (!detail) window_(bs, KX, 5.3, z0_ + 0.75, z1_ - 0.6)
      for (const g of both) {
        if (detail) window_(bs, KX + g * 2.1, 1.05, z0_ + 0.75, z1_ - 0.6, { bars: false })
        column(stone, KX + g * 1.3, y0 - 0.3, 0.3, z0_, z1_, z0_ > 9 ? 'corinthian' : 'ionic')
        fbox(stone, F, KX + g * 3.15 - 0.4, KX + g * 3.15 + 0.4, z0_ > 9 ? 10.9 : 3.0, z1_, 0, 0.54, 'ktb')
        if (z0_ > 9) fbox(stone, F, KX + g * 1.3 - 0.42, KX + g * 1.3 + 0.42, 10.9, z0_, 0, 0.62, 'k')
        else fbox(stone, F, KX + g * 1.3 - 0.45, KX + g * 1.3 + 0.45, 3.0, z0_, 0, 0.66, 'kb')
        if (!detail) continue
        if (z0_ > 9) window_(g > 0 ? Ea(KX + bx) : We(KX - bx), -15.7, 0.9, 12.2, 15.0, { bars: false }); else window_(g > 0 ? Ea(KX + bx) : We(KX - bx), -15.7, 0.9, 5.9, 9.2, { bars: false })
      }
      fbox(stone, F, KX - bx, KX + bx, z1_, z1_ + (z0_ > 9 ? 0.7 : 1.0), 0, 0.62, 'k')
    }
    steps(face([KX - 1.1, y0], [KX + 1.1, y0]), 0, 2.2, DECK, 5.0, 1.3)
    balcony([[KX - 3.8, -14.35], [KX - 3.8, y0 - 0.3], [KX + 3.8, y0 - 0.3], [KX + 3.8, -14.35]], 16.85, 1.0, [[KX - 3.62, y0 - 0.12], [KX - 1.1, y0 - 0.12], [KX + 1.1, y0 - 0.12], [KX + 3.62, y0 - 0.12]], detail ? iron : sand)

    // the north porch
    const py = 16.9, pw = 2.85, PR = (o: number): XY[] => rect(KX - pw - o, KX + pw + o, KH.y1 - 0.1, py + o)
    prism(stone, PR(0.1), 0, FL)
    steps(face([KX + 1.9, py + 0.1], [KX - 1.9, py + 0.1]), 0, 3.8, FORE, FL, 1.4)
    for (const g of both) {
      for (const y of [py - 0.45, KH.y1 + 0.4]) box(stone, KX + g * 2.4 - 0.4, KX + g * 2.4 + 0.4, y - 0.4, y + 0.4, FL, 9.6, 'tb')
      column(stone, KX + g * 1.45, py - 0.45, 0.3, FL, 9.6, 'ionic')
    }
    prism(stone, PR(0), 9.6, 10.4, { bottom: true, top: null }); prism(stone, PR(0.3), 10.4, 10.75, { bottom: true })
    band(stone, PR(0), -0.3, 0, 10.75, 11.4, { bottom: false, inner: true })
    window_(nd, KX, 3.0, FL + 0.05, 9.3, { lights: 2 }, detail ? win : win)
    if (detail) fbox(door, nd.F, -KX - 0.92, -KX + 0.92, FL + 0.05, 7.4, 0.07, 0.28, 'kb')
    for (const g of both) ramp(KX, g, 2.95, 9.4, 13.3, 16.4, 17.4, FL - 0.02, FORE + 0.12)
  }

  // ===== Terrace on the garden =================================================
  {
    const n = detail ? 10 : 5, a1 = arcPts(CX, -30.6, 5.5, n), a2 = arcPts(KX, -28.5, 4.0, n)
    const T: XY[] = [[-37.4, -13.6], [-37.4, -25.8], [CX - 5.5, -25.8], ...a1, [CX + 5.5, -25.8], [-4.9, -25.8], [-4.9, -23.6], [31, -23.6], [31, -25.2], [KX - 4, -25.2], ...a2, [KX + 4, -25.2], [50.15, -25.2], [50.15, -13.6]]
    prism(stone, T, 0, DECK, { top: sand })
    const r = 0.95
    const runs: XY[][] = [
      [[-37.2, -14.6], [-37.2, -25.6], [CX - 5.3, -25.6]], [...arcPts(CX, -30.6, 5.3, detail ? 10 : 5)], [[CX + 5.3, -25.6], [-5.1, -25.6], [-5.1, -23.4], [31.2, -23.4], [31.2, -25.0], [KX - 3.8, -25.0]],
      [...arcPts(KX, -28.5, 3.8, detail ? 10 : 5)], [[KX + 3.8, -25.0], [49.95, -25.0], [49.95, -14.8]],
    ]
    for (const q of runs) rail(stone, q, DECK, r, 4.5, 0.36)
    if (detail) for (const q of runs) for (let i = 0; i + 1 < q.length; i++) { const F = face(q[i], q[i + 1]); fbox(stone, F, 0, F.L, DECK - 0.35, DECK + 0.07, 0.2, 0.45) }
    // stairs off the bastions' necks, down to the garden paths
    for (const [x, g, y0, y1] of [[CX - 5.5, -1, -30.2, -26.6], [CX + 5.5, 1, -30.2, -26.6], [KX - 4, -1, -28.4, -26.0], [KX + 4, 1, -28.4, -26.0]] as number[][]) {
      const F = g > 0 ? face([x, y0], [x, y1]) : face([x, y1], [x, y0])
      steps(F, 0, y1 - y0, 2.4, DECK, 3.2)
      fbox(stone, F, g > 0 ? -0.45 : y1 - y0, g > 0 ? 0 : y1 - y0 + 0.45, 0, DECK - 0.4, 0, 3.4, 'kb')
    }
    for (const [x, y] of [[CX - 5.5, -29.9], [CX + 5.5, -29.9], [KX - 4, -28.3], [KX + 4, -28.3]]) { box(stone, x - 0.5, x + 0.5, y - 0.5, y + 0.5, DECK, DECK + 1.1); candelabrum(x, y, DECK + 1.1, 2.6, detail ? 3 : 0, 0.3) }
    if (detail) {
      // small lamps on the balustrade, urns, and the two bronze sphinxes by the portico
      for (const [x, y] of [[-37.0, -25.4], [-5.3, -23.6], [3.8, -23.6], [13.0, -23.6], [22.2, -23.6], [31.4, -25.2], [49.75, -24.8]]) { box(stone, x - 0.3, x + 0.3, y - 0.3, y + 0.3, DECK, DECK + 1.15, 'b'); candelabrum(x, y, DECK + 1.15, 1.2, 0, 0.12) }
      for (const g of both) {
        const x = CX + g * 5.1, y = -20.4
        box(stone, x - 0.5, x + 0.5, y - 0.9, y + 0.9, DECK - 0.02, DECK + 0.6, 'b')
        const z = DECK + 0.6
        lathe(sand, x, y + 0.35, [[0.42, z], [0.46, z + 0.45], [0.3, z + 1.1], [0.2, z + 1.35]], 8)
        lathe(sand, x, y - 0.05, [[0.12, z + 1.25], [0.3, z + 1.45], [0.28, z + 1.75], [0, z + 1.95]], 8, { bottom: true })
        for (const k of both) box(sand, x + k * 0.22 - 0.1, x + k * 0.22 + 0.1, y - 0.55, y - 0.3, z, z + 1.0, 'b'), box(sand, x + k * 0.22 - 0.12, x + k * 0.22 + 0.12, y - 0.85, y - 0.3, z, z + 0.2, 'b')
        fpoly(sand, face([x - 0.3, y - 0.3], [x + 0.3, y - 0.3]), [[0, z + 0.9], [0.6, z + 0.9], [0.5, z + 1.3], [0.1, z + 1.3]], 0)
      }
    }
  }
  return { stone, sand, copper, win, door, iron }
}

const ID = 'essen-villa-huegel'
const STONE = finish('limestone', 0xe9dfca)
const SAND = finish('sandstone', 0xc7bca6)
const COPPER = { ...PALETTE.patina, color: 0x9ccbb5 }
const DOOR: MaterialSpec = { name: 'entrance', color: 0x75594a, roughness: 0.8 }
const IRON: MaterialSpec = { name: 'iron', color: 0x6b7170, roughness: 0.7 }
if (import.meta.main) for (const detail of [false, true]) {
  const m = build(detail)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.stone, material: STONE }, { part: m.sand, material: SAND }, { part: m.copper, material: COPPER },
    { part: m.win, material: PALETTE.window }, { part: m.door, material: DOOR }, { part: m.iron, material: IRON },
  ].filter((p) => p.part.triangles > 0)
  const count = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = count(), size = writeGlb(ID, parts).length
  if (!process.env.RAW) closeUp(parts, detail ? roomFor(t0, 39900, size, 1_497_000) : roomFor(t0, 6400, size, 249_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, t0, '->', count(), 'triangles', size, '->', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
