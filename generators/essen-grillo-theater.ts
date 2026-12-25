/**
 * Grillo-Theater, Essen: Heinrich Seeling's city theatre of 1892, rebuilt after
 * the war (1950) with a plain front, and the covered bridge from its rear over the
 * street towards the scenery store. The scenery store (Kulissenhaus, 1907) is a
 * building of its own and stays on the map.
 *
 * Frame: x along the axis, the front at +x (compass 97 degrees; bearing 6.8),
 * y to the north side, h in metres above sea level less 80.
 *
 * Measured: the outline from OpenStreetMap; eaves, ridges and roof shapes from
 * the state surface model, LoD2 and orthophoto (Geobasis NRW, dl-de/zero-2-0);
 * the front, the rear block and the bridge's north side by a joint camera
 * solution over licensed Commons photos of 2005 to 2026 (list in the catalog).
 * The red is the faded rose of the newest photo (September 2026) and of 2019,
 * between them and the deep red of 2012.
 *
 * Estimated or plain: no photo shows the south flank. The orthophoto gives its
 * stair, landing and stepped-out eaves; the plain door on the landing follows from
 * them, windows and relief there are not drawn. The west half of the north flank is
 * hidden by trees in every photo and stays plain; the bridge's south side repeats
 * the arches of the north side without its strips; the reliefs are simplified.
 * Left out: posters, flagpoles, lamps, terrace, the loose steel sculpture at the
 * bridge, roof plant.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes, type Pt } from './lettering'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]

const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const ringArea = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((ringArea(r) > 0) === ccw ? r : [...r].reverse())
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
function offset(ring: XY[], o: number): XY[] {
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

/** A convex polygon, wound to face `out`. */
function poly(part: Part, q: V3[], out: V3) {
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
function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  return { a, b, L, t, o, P, N }
}
type Face = ReturnType<typeof face>

/**
 * The facade kit. Everything takes the Part to draw into; `detail` says
 * whether this is the High LOD.
 */
function makeKit(detail: boolean) {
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
  return { fpoly, cap, walls, prism, band, fbox, box, lathe, archBand }
}


// ===== The theatre ==========================================================
// Everything below is authored in the solved photo frame: x along the axis
// (the front at +x), y to the north side, h = height a.s.l. less 80 m. The
// build moves it down by Z0 at the end.
const Z0 = 3.16 // y = 0: 0.3 m under the lowest map ground of the footprint
const BOT = Z0
const YF = 0.35 // the portico's axis
const SX = { x0: -19.3, x1: -4.1, s: -16.9, n: 16.65 } // rear block, side walls
const WX = -32.9 // rear front
const STG = { x0: -19.1, x1: -4.5, y0: -8.95, y1: 9.5 }
const NAVE = { x1: 23.9, y0: -7.05, y1: 7.55, eave: 21.45, ridge: 23.95 }
const PORT = { x0: 23.9, x1: 34.18, hw: 6.62 }
const AISLE = { x1: 23.45, s: -12.7, n: 12.85 }
const WING = { x0: 23.45, x1: 32.5, s: -14.35, n: 15.3 }
const GABLE_X = -11.55

/** n + 1 points on the circle through a, m, b, from a to b. */
function arc3(a: XY, m: XY, b: XY, n: number): XY[] {
  const d = 2 * (a[0] * (m[1] - b[1]) + m[0] * (b[1] - a[1]) + b[0] * (a[1] - m[1])), q = (p: XY) => p[0] * p[0] + p[1] * p[1]
  const cx = (q(a) * (m[1] - b[1]) + q(m) * (b[1] - a[1]) + q(b) * (a[1] - m[1])) / d, cy = (q(a) * (b[0] - m[0]) + q(m) * (a[0] - b[0]) + q(b) * (m[0] - a[0])) / d
  const r = Math.hypot(a[0] - cx, a[1] - cy), t0 = Math.atan2(a[1] - cy, a[0] - cx)
  let t1 = Math.atan2(b[1] - cy, b[0] - cx)
  while (t1 - t0 > Math.PI) t1 -= 2 * Math.PI
  while (t0 - t1 > Math.PI) t1 += 2 * Math.PI
  return Array.from({ length: n + 1 }, (_, i) => { const t = t0 + ((t1 - t0) * i) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] })
}

function build(detail: boolean) {
  const { fpoly, cap, prism, band, fbox, box, lathe, archBand } = makeKit(detail)
  const rose = new Part(), stone = new Part(), pale = new Part(), win = new Part(), dark = new Part(), glass = new Part()

  // Side faces: `at` is the model's own x or y, whatever way the face runs.
  type Side = { F: Face; g: number }
  const south = (y: number): Side => ({ F: face([0, y], [1, y]), g: 1 })
  const north = (y: number): Side => ({ F: face([0, y], [-1, y]), g: -1 })
  const east = (x: number): Side => ({ F: face([x, 0], [x, 1]), g: 1 })
  const west = (x: number): Side => ({ F: face([x, 0], [x, -1]), g: -1 })
  /** fbox by the model's own coordinate a0..a1 along the side. */
  const bx = (p: Part, S: Side, a0: number, a1: number, h0: number, h1: number, d0: number, d1: number, skip = 'k') => {
    const s = [a0 * S.g, a1 * S.g].sort((a, b) => a - b)
    fbox(p, S.F, s[0], s[1], h0, h1, d0, d1, skip)
  }
  /** Extrude a polygon given in (a, h) out of a side, from d0 to d1. */
  function plate(p: Part, S: Side, pts: XY[], d0: number, d1: number, rim = p) {
    const q = orient(pts.map(([a, h]): XY => [a * S.g, h]), true)
    fpoly(p, S.F, q, d1)
    q.forEach((a, i) => { const b = q[(i + 1) % q.length]; poly(rim, [S.F.P(a[0], a[1], d0), S.F.P(b[0], b[1], d0), S.F.P(b[0], b[1], d1), S.F.P(a[0], a[1], d1)], [S.F.t[0] * (b[1] - a[1]), S.F.t[1] * (b[1] - a[1]), a[0] - b[0]]) })
  }

  // ---- windows ---------------------------------------------------------------
  /** Pale glazing bars in front of a pane whose face is at depth d (High only). */
  function bars(S: Side, at: number, w: number, h0: number, h1: number, d: number, rows: number, rim = 0.07, foot = d) {
    if (!detail) return
    const e = d + 0.07, ends = foot < d ? 'k' : 'ktb'
    for (const g of [-1, 1]) bx(pale, S, at + g * (w / 2 - rim), at + g * (w / 2), h0, h1, foot, e, ends)
    bx(pale, S, at - w / 2 + rim, at + w / 2 - rim, h0, h0 + rim, foot, e, foot < d ? 'klr' : 'klrb')
    bx(pale, S, at - w / 2 + rim, at + w / 2 - rim, h1 - rim, h1, foot, e, foot < d ? 'klr' : 'klrt')
    bx(pale, S, at - 0.04, at + 0.04, h0 + rim, h1 - rim, d, e, 'ktb')
    for (let i = 1; i < rows; i++) { const h = h0 + ((h1 - h0) * i) / rows; for (const g of [-1, 1]) bx(pale, S, at + g * 0.04, at + g * (w / 2 - rim), h - 0.03, h + 0.03, d, e, 'klr') }
  }
  /** A square-headed window: the pane set back in a raised frame; a closed raised panel in the Low model. */
  function sash(S: Side, at: number, w: number, h0: number, h1: number, o: { f?: number; frame?: Part; rows?: number; base?: number } = {}) {
    const f = o.f ?? 0.24, fr = o.frame ?? stone, b = o.base ?? 0
    if (!detail) { bx(win, S, at - w / 2, at + w / 2, h0, h1, b, b + 0.12); return }
    if (f > 0) bx(win, S, at - w / 2, at + w / 2, h0, h1, b, b + 0.05, 'klrtb')
    else bx(win, S, at - w / 2 + 0.03, at + w / 2 - 0.03, h0 + 0.03, h1 - 0.03, b, b + 0.05, 'klrtb')
    if (f > 0) {
      for (const g of [-1, 1]) bx(fr, S, at + g * (w / 2), at + g * (w / 2 + f), h0 - f * 0.6, h1 + f, b, b + 0.2)
      bx(fr, S, at - w / 2, at + w / 2, h1, h1 + f, b, b + 0.2, 'klr')
      bx(fr, S, at - w / 2, at + w / 2, h0 - f * 0.6, h0, b, b + 0.2, 'klr')
    }
    bars(S, at, w, h0, h1, b + 0.05, o.rows ?? 2, 0.07, f > 0 ? b + 0.05 : b)
  }
  /** Two windows over each other in one tall stone surround, a stone spandrel between them. */
  function tall(S: Side, at: number, w = 1.08, W = 1.72) {
    const [a, b, c, d, top] = [8.98, 10.42, 11.6, 13.05, 13.36]
    if (!detail) {
      bx(stone, S, at - W / 2, at + W / 2, 9.0, top, 0, 0.1, 'kb')
      for (const [h0, h1] of [[a + 0.06, b], [c, d]]) bx(win, S, at - w / 2, at + w / 2, h0, h1, 0.1, 0.2)
      return
    }
    for (const g of [-1, 1]) bx(stone, S, at + g * (w / 2), at + g * (W / 2), a, top, 0, 0.2, 'kb')
    bx(stone, S, at - w / 2, at + w / 2, d, top, 0, 0.2, 'klr')
    bx(stone, S, at - w / 2, at + w / 2, b, c, 0, 0.12, 'klr')
    for (const [h0, h1] of [[a, b], [c, d]]) { bx(win, S, at - w / 2, at + w / 2, h0, h1, 0, 0.05, 'klrtb'); bars(S, at, w, h0, h1, 0.05, 3) }
  }
  /** A round-headed ring of points: sill h0, springing hs, width w. */
  const arched = (at: number, w: number, h0: number, hs: number, n = detail ? 8 : 5): XY[] => {
    const r: XY[] = [[at - w / 2, h0], [at + w / 2, h0]]
    for (let i = 0; i <= n; i++) r.push([at + (w / 2) * Math.cos((Math.PI * i) / n), hs + (w / 2) * Math.sin((Math.PI * i) / n)])
    return r
  }

  // ---- rear block ------------------------------------------------------------
  const M = -0.13 // its axis
  const aS = arc3([-31.0, -6.95], [-26.6, -13.0], [SX.x0, -15.75], 5)
  const aN = arc3([SX.x0, 15.5], [-26.6, 12.75], [-31.0, 6.4], 5)
  const REAR: XY[] = [[WX, -6.95], ...aS, [SX.x0, SX.s], [SX.x1, SX.s], [SX.x1, SX.n], [SX.x0, SX.n], ...aN, [WX, 6.4]]
  prism(rose, REAR, BOT, 16.84, { top: null })
  prism(stone, REAR, 16.84, 18.55, { top: null })
  const inner = offset(REAR, -0.4)
  REAR.forEach((a, i) => { const j = (i + 1) % REAR.length; poly(stone, [[a[0], a[1], 18.55], [REAR[j][0], REAR[j][1], 18.55], [inner[j][0], inner[j][1], 18.55], [inner[i][0], inner[i][1], 18.55]], [0, 0, 1]); poly(stone, [[inner[i][0], inner[i][1], 18.4], [inner[j][0], inner[j][1], 18.4], [inner[j][0], inner[j][1], 18.55], [inner[i][0], inner[i][1], 18.55]], [REAR[i][1] - REAR[j][1], REAR[j][0] - REAR[i][0], 0]) })
  cap(dark, inner, [], 18.4)
  band(stone, REAR, -0.02, 0.16, BOT, 6.92, { bottom: false })
  band(stone, REAR, -0.02, 0.24, 8.32, 8.98)
  if (detail) band(stone, REAR, -0.02, 0.34, 8.78, 8.9)
  band(stone, REAR, -0.02, 0.8, 17.15, 17.55)
  if (detail) { band(stone, REAR, -0.02, 0.34, 16.84, 17.15, { top: null }); band(stone, REAR, -0.02, 0.62, 17.02, 17.15, { top: null }) }
  // rustication: raised courses of the red base (High)
  const curveS = aS.slice(0, -1).map((a, i) => face(a, aS[i + 1])), curveN = aN.slice(0, -1).map((a, i) => face(a, aN[i + 1]))
  if (detail) for (const [F, x] of [...[...curveS, ...curveN].map((F): [Face, number] => [F, 0.02]), [face([SX.x0 + 3.7, SX.s], [SX.x1 - 3.15, SX.s]), 0], [face([SX.x1 - 3.15, SX.n], [SX.x0 + 3.7, SX.n]), 0]] as [Face, number][]) { for (const [h0, h1] of [[6.92, 7.33], [7.39, 7.81], [7.87, 8.32]]) fbox(rose, F, -x, F.L + x, h0, h1, 0, 0.15); for (const h of [7.33, 7.81]) fbox(dark, F, x ? -x : -0.1, F.L + (x || 0.1), h, h + 0.06, 0, 0.075, 'klrtb') }

  /** A pavilion of the old facade: pedestal, two Corinthian pilasters, a block of entablature. a0..a1 along the side. */
  function pavilion(S: Side, a0: number, a1: number, wide: 0 | 1) {
    const D = 0.36, W = [1.12, 0.92]
    bx(stone, S, detail ? a0 + 0.08 : a0, detail ? a1 - 0.08 : a1, BOT, 8.32, 0, detail ? D - 0.05 : D + 0.1, 'kb')
    bx(stone, S, a0 - 0.16, a1 + 0.16, 8.32, 8.98, 0, D + 0.22)
    if (detail) { for (const [h0, h1] of [[BOT, 6.86], [6.92, 7.33], [7.39, 7.81], [7.87, 8.32]]) bx(stone, S, a0 - 0.1, a1 + 0.1, h0, h1, 0, D + 0.1); for (const h of [6.86, 7.33, 7.81]) bx(dark, S, a0, a1, h, h + 0.06, 0, D + 0.03, 'ktb') }
    const P: [number, number][] = [[a0 + 0.12, a0 + 0.12 + W[wide ? 0 : 1]], [a1 - 0.12 - W[wide ? 1 : 0], a1 - 0.12]]
    for (const [p, q] of P) {
      bx(stone, S, p, q, 8.98, 15.2, 0, D, 'kbt')
      if (detail) {
        bx(stone, S, p - 0.1, q + 0.1, 8.98, 9.24, 0, D + 0.1, 'kb'); bx(stone, S, p - 0.05, q + 0.05, 9.24, 9.42, 0, D + 0.05)
        // the capital: a flaring bell, two volutes and an abacus
        const m = (p + q) / 2, hw = (q - p) / 2, bell = (h0: number, h1: number, w0: number, w1: number, d0: number, d1: number) => {
          const at = (g: number, w: number, d: number, h: number) => S.F.P((m + g * w) * S.g, h, d), T: V3 = [S.F.t[0] * S.g, S.F.t[1] * S.g, 0]
          poly(stone, [at(-1, w0, d0, h0), at(1, w0, d0, h0), at(1, w1, d1, h1), at(-1, w1, d1, h1)], S.F.N)
          for (const g of [-1, 1]) poly(stone, [at(g, w0, 0, h0), at(g, w0, d0, h0), at(g, w1, d1, h1), at(g, w1, 0, h1)], [T[0] * g, T[1] * g, 0])
          poly(stone, [at(-1, w0, 0, h0), at(1, w0, 0, h0), at(1, w0, d0, h0), at(-1, w0, d0, h0)], [0, 0, -1])
        }
        bell(15.2, 15.52, hw + 0.03, hw + 0.12, D + 0.04, D + 0.16)
        bell(15.42, 15.86, hw + 0.0, hw + 0.06, D + 0.02, D + 0.1)
        for (const g of [-1, 1]) for (const [r, d] of [[0.2, D + 0.3], [0.09, D + 0.36]]) {
          const c = m + g * (hw - 0.08), n = 8
          plate(stone, S, Array.from({ length: n }, (_, i): XY => [c + r * Math.cos((2 * Math.PI * i) / n), 15.7 + r * Math.sin((2 * Math.PI * i) / n)]), 0, d)
        }
        plate(stone, S, [[m - 0.13, 15.5], [m + 0.13, 15.5], [m + 0.16, 15.78], [m, 15.95], [m - 0.16, 15.78]], 0, D + 0.28)
        bx(stone, S, m - hw - 0.14, m + hw + 0.14, 15.86, 16.06, 0, D + 0.2)
      } else bx(stone, S, p - 0.1, q + 0.1, 15.2, 16.06, 0, D + 0.18)
    }
    bx(stone, S, a0, a1, 16.06, 17.15, 0, D, 'kt')
    if (detail) {
      bx(stone, S, a0 - 0.06, a1 + 0.06, 16.4, 16.5, 0, D + 0.08)
      const n = Math.round((a1 - a0) / 0.3)
      for (let i = 0; i < n; i++) { const c = a0 + ((i + 0.5) * (a1 - a0)) / n; bx(stone, S, c - 0.08, c + 0.08, 16.84, 17.02, D, D + 0.14, 'kt') }
      bx(stone, S, a0 - 0.2, a1 + 0.2, 17.02, 17.15, 0, D + 0.26, 'kt')
    }
    bx(stone, S, a0 - 0.45, a1 + 0.45, 17.15, 17.55, 0, D + 0.85)
    bx(stone, S, a0, a1, 17.55, 18.5, 0, D - 0.05, 'kb')
    return (P[0][1] + P[1][0]) / 2
  }
  /** The attic row: a window between flat strips, over a string course. */
  function attic(S: Side, ats: number[], a0: number, a1: number) {
    bx(stone, S, a0, a1, 13.86, 14.4, 0, 0.2, 'klr')
    bx(stone, S, a0, a1, 15.92, 16.22, 0, 0.16, 'klr')
    for (const at of ats) {
      sash(S, at, 1.06, 14.5, 15.8, { f: 0 })
      if (detail) for (const g of [-1, 1]) bx(stone, S, at + g * 0.53, at + g * 0.88, 14.4, 15.92, 0, 0.14, 'ktb')
    }
    if (detail) for (let i = 0; i + 1 < ats.length; i++) bx(rose, S, Math.min(ats[i], ats[i + 1]) + 1.12, Math.max(ats[i], ats[i + 1]) - 1.12, 14.5, 15.72, 0, 0.07)
  }
  // straight sides: three bays between two pavilions
  for (const S of [south(SX.s), north(SX.n)]) {
    const isS = S.g > 0
    const c1 = pavilion(S, SX.x0 - 0.1, -15.7, 1), c2 = pavilion(S, -7.15, SX.x1 + 0.1, 0), xs = [-14.45, -11.5, -8.5]
    for (const x of xs) tall(S, x)
    attic(S, xs, -15.7, -7.15)
    for (const c of [c1, c2]) {
      sash(S, c, 0.74, 14.54, 15.78, { f: 0 })
      if (isS) { // an arched window on the main floor and a pale door below
        plate(win, S, arched(c, 0.84, 9.05, 10.5), 0, detail ? 0.05 : 0.12)
        if (detail) { bx(pale, S, c - 0.04, c + 0.04, 9.05, 10.88, 0.05, 0.1, 'ktb'); for (const h of [9.55, 10.05, 10.5]) for (const g of [-1, 1]) bx(pale, S, c + g * 0.04, c + g * 0.42, h - 0.03, h + 0.03, 0.05, 0.1, 'kl') }
      } else { sash(S, c, 0.74, 11.6, 13.06, { f: 0, rows: 3 }); sash(S, c, 0.74, 9.05, 10.42, { f: 0, rows: 3 }) }
    }
    // doors stand at the street of their own side
    if (isS) for (const [c, w, g] of [[c1, 1.24, 5.72], [c2, 1.0, 5.3]]) {
      bx(stone, S, c - w / 2 - 0.22, c + w / 2 + 0.22, BOT, 8.1, 0.46, 0.6, 'kb'); if (detail) for (const k of [-1, 1]) bx(pale, S, c + k * 0.03, c + (k * w) / 2, g, 7.86, 0.6, 0.68)
      else bx(pale, S, c - w / 2, c + w / 2, g, 7.86, 0.6, 0.68)
    } else {
      bx(stone, S, c1 - 1.05, c1 + 1.05, BOT, 7.55, 0.46, 0.72, 'kb'); bx(dark, S, c1 - 0.6, c1 + 0.6, 4.25, 7.0, 0.72, 0.78)
      bx(stone, S, c2 - 0.8, c2 + 0.8, BOT, 6.4, 0.46, 0.66, 'kb'); bx(dark, S, c2 - 0.42, c2 + 0.42, 3.98, 6.05, 0.66, 0.72)
    }
    if (detail && isS) for (const x of [-17.4, -14.45, -11.5, -8.5, -5.6]) { // low round vents in the parapet
      const d = Math.abs(x + 11.5) > 4 ? 0.31 : 0
      plate(stone, S, Array.from({ length: 9 }, (_, i): XY => [x + 0.62 * Math.cos((Math.PI * i) / 8), 17.62 + 0.42 * Math.sin((Math.PI * i) / 8)]), d, d + 0.14)
      plate(dark, S, Array.from({ length: 9 }, (_, i): XY => [x + 0.44 * Math.cos((Math.PI * i) / 8), 17.64 + 0.25 * Math.sin((Math.PI * i) / 8)]), d + 0.14, d + 0.2)
    }
  }
  // the two curves: one bay to a facet. The north one has the attic row, the south one plain framed windows
  curveS.forEach((F) => { const S: Side = { F, g: 1 }, m = F.L / 2; tall(S, m); sash(S, m, 0.98, 14.42, 15.6, { f: 0.3 }) })
  curveN.forEach((F) => {
    const S: Side = { F, g: 1 }, m = F.L / 2
    tall(S, m); attic(S, [m], 0, F.L)
    if (detail) { for (const g of [-1, 1]) bx(rose, S, m + g * 1.1, m + g * (F.L / 2 - 0.08), 14.5, 15.72, 0, 0.07); bx(dark, S, m - 0.75, m + 0.75, 5.85, 6.62, 0.16, 0.24) }
  })
  // rear front: a pavilion each side of the bridge
  {
    const S = west(WX)
    for (const [a0, a1, wide] of [[2.35, 6.5, 0], [-7.05, -3.45, 1]] as [number, number, 0 | 1][]) {
      const c = pavilion(S, a0, a1, wide)
      sash(S, c, 0.8, 14.5, 15.8, { f: 0 })
      const n = detail ? 14 : 6, ring = (r: number): XY[] => Array.from({ length: n }, (_, i) => [c + r * Math.cos((2 * Math.PI * i) / n), 12.7 + r * Math.sin((2 * Math.PI * i) / n)])
      plate(stone, S, ring(0.52), 0, 0.12)
      if (detail) plate(rose, S, ring(0.36), 0.12, 0.17)
      bx(rose, S, c - 0.72, c + 0.72, 11.55, 11.85, 0, 0.16)
      if (detail) bx(rose, S, c - 0.72, c + 0.72, 13.72, 14.02, 0, 0.16)
    }
    bx(stone, S, -3.45, 2.35, 15.92, 16.22, 0, 0.16, 'klr')
  }
  // on its roof: the lantern over the rear stage and the lean-to at the stage wall
  box(pale, -28.5, -23.6, -3.4, 3.5, 18.4, 20.3, 'b')
  for (const S of [south(-3.4), north(3.5)]) for (let i = 0; i < (detail ? 5 : 1); i++) { const w = detail ? 0.8 : 4.3, c = detail ? -28.0 + 0.45 + i * 0.95 : -26.05; bx(dark, S, c - w / 2, c + w / 2, 18.95, 19.85, 0, 0.07) }
  bx(dark, west(-28.5), -3.0, 3.1, 18.95, 19.85, 0, 0.07)
  {
    const [x0, x1, y0, y1] = [-23.6, STG.x0, -4.6, 4.7]
    box(stone, x0, x1, y0, y1, 18.4, 20.5, 'bte')
    poly(pale, [[x0, y0, 20.5], [x1, y0, 21.6], [x1, y1, 21.6], [x0, y1, 20.5]], [-1, 0, 4])
    for (const [y, o] of [[y0, -1], [y1, 1]]) poly(stone, [[x0, y, 20.5], [x1, y, 20.5], [x1, y, 21.6]], [0, o, 0])
  }

  // ---- stage house -----------------------------------------------------------
  const ST: XY[] = [[STG.x0, STG.y0], [STG.x1, STG.y0], [STG.x1, STG.y1], [STG.x0, STG.y1]]
  prism(stone, ST, 17.4, 25.5, { top: null })
  band(rose, ST, -0.02, 0.06, 20.38, 20.78, { bottom: false })
  if (detail) band(stone, ST, -0.02, 0.3, 20.78, 21.1, { top: null })
  band(stone, ST, -0.02, 0.62, 21.1, 21.6)
  band(stone, ST, -0.02, 0.36, 24.72, 24.98)
  if (detail) band(stone, ST, -0.02, 0.2, 24.6, 24.72, { top: null })
  for (const S of [south(STG.y0), north(STG.y1)]) {
    for (const g of [-1, 1]) {
      const m = (STG.x0 + STG.x1) / 2
      bx(rose, S, m + g * 5.6, m + g * 6.5, 22.9, 24.02, 0, 0.08)
      bx(rose, S, m + g * 1.9, m + g * 4.7, 23.1, 23.88, 0, 0.08)
      if (detail) for (const e of [5.05, 7.0]) { bx(stone, S, m + g * (e - 0.2), m + g * (e + 0.2), 21.6, 24.6, 0, 0.16, 'kb'); bx(stone, S, m + g * (e - 0.26), m + g * (e + 0.26), 24.2, 24.6, 0, 0.26) }
    }
    if (detail) bx(rose, S, -16.4, -7.2, 24.42, 24.58, 0, 0.05)
  }
  for (const S of [west(STG.x0)]) {
    for (const v of [-3.3, 0, 3.3]) plate(rose, S, arched(0.27 + v, 1.5, 21.7, 22.75), 0, 0.08)
    for (const g of [-1, 1]) bx(rose, S, 0.27 + g * 6.5, 0.27 + g * 7.6, 22.9, 24.02, 0, 0.08)
    if (detail) bx(rose, S, 0.27 - 5.4, 0.27 + 5.4, 24.42, 24.58, 0, 0.05)
  }
  // its hipped metal roof with the smoke vent over the ridge
  const eave = (r: XY[], o: number, z0: number, z1: number) => { band(stone, r, -0.25, o, z0, z1, { top: null }) }
  eave(ST, 0.36, 25.5, 25.72)
  {
    const E = offset(ST, 0.36), y = 0.27, a: V3 = [-13.6, y, 28.75], b: V3 = [-10.0, y, 28.75], e = E.map(([x, yy]): V3 => [x, yy, 25.72])
    poly(pale, [e[0], e[1], b, a], [0, -1, 1]); poly(pale, [e[2], e[3], a, b], [0, 1, 1])
    poly(pale, [e[1], e[2], b], [1, 0, 1]); poly(pale, [e[3], e[0], a], [-1, 0, 1])
    // the vent: a ridged box running down both slopes
    const vent = (x0: number, x1: number, prof: XY[], floor: number, p: Part) => {
      for (const x of [x0, x1]) fanX(p, [[prof[0][0], floor], ...prof, [prof[prof.length - 1][0], floor]], x, x === x1 ? 1 : -1)
      for (let i = 0; i + 1 < prof.length; i++) poly(p, [[x0, prof[i][0], prof[i][1]], [x1, prof[i][0], prof[i][1]], [x1, prof[i + 1][0], prof[i + 1][1]], [x0, prof[i + 1][0], prof[i + 1][1]]], [0, prof[i][1] - prof[i + 1][1], prof[i + 1][0] - prof[i][0]])
      for (const k of [0, prof.length - 1]) poly(p, [[x0, prof[k][0], floor], [x1, prof[k][0], floor], [x1, prof[k][0], prof[k][1]], [x0, prof[k][0], prof[k][1]]], [0, k ? 1 : -1, 0])
    }
    vent(-13.8, -9.8, [[y - 4.9, 27.55], [y - 1.1, 29.2], [y + 1.1, 29.2], [y + 4.9, 27.55]], 26.4, pale)
    if (detail) for (const g of [-1, 1]) { // the open louvres below it
      const s = (d: number) => 28.75 - (3.03 * d) / 9.6
      vent(-13.5, -10.1, g < 0 ? [[y - 8.3, s(8.3) + 0.14], [y - 4.9, s(4.9) + 0.14]] : [[y + 4.9, s(4.9) + 0.14], [y + 8.3, s(8.3) + 0.14]], 25.9, dark)
    }
    // the nave's, across its ridge
    const nz = (d: number) => NAVE.ridge - ((NAVE.ridge - NAVE.eave) * d) / 7.5
    vent(11.1, 13.9, [[y - 3.6, nz(3.6) + 0.5], [y - 0.7, nz(0.7) + 0.55], [y + 0.7, nz(0.7) + 0.55], [y + 3.6, nz(3.6) + 0.5]], 22, pale)
  }
  // cross gables, north and south
  for (const [S, y] of [[south(-11.95), STG.y0], [north(12.2), STG.y1]] as [Side, number][]) {
    const len = Math.abs(S.F.a[1] - y), X = GABLE_X, hw = 4.95, P = (a: number, h: number, d: number) => S.F.P(a * S.g, h, d)
    plate(stone, S, [[X - hw, 18.4], [X + hw, 18.4], [X + hw, 21.55], [X, 24.2], [X - hw, 21.55]], -len, 0)
    // the roof: two slabs with an underside, over the gable's edge
    for (const g of [-1, 1]) {
      const z = (o: number, t: number) => 24.32 + t - (o * 2.72) / 5.45, q = [P(X, z(0, 0), 0.5), P(X + g * 5.6, z(5.6, 0), 0.5), P(X + g * 5.6, z(5.6, 0), -len), P(X, z(0, 0), -len)], u = [P(X, z(0, -0.32), 0.5), P(X + g * 5.6, z(5.6, -0.32), 0.5), P(X + g * 5.6, z(5.6, -0.32), -len), P(X, z(0, -0.32), -len)]
      const up: V3 = [S.F.t[0] * S.g * g * 0.5, S.F.t[1] * S.g * g * 0.5, 1]
      poly(pale, q, up); poly(stone, u, [-up[0], -up[1], -1])
      poly(stone, [q[0], q[1], u[1], u[0]], S.F.N); poly(stone, [q[1], q[2], u[2], u[1]], [up[0], up[1], 0])
    }
    // the big blind arch with its stone band, red spandrels, two round lights
    const n = detail ? 10 : 6, r = 1.3
    plate(rose, S, arched(X, 2 * r, 18.45, 21.3, n), 0, 0.07)
    archBand(stone, S.F, X * S.g, 2 * r, 21.3, 0.36, 0.26, n)
    for (const g of [-1, 1]) {
      bx(stone, S, X + g * r, X + g * hw, 21.0, 21.3, 0, 0.24)
      bx(rose, S, X + g * (r + 0.4), X + g * (hw - 1.35), 18.45, 20.95, 0, 0.06)
      bx(rose, S, X + g * (hw - 1.35), X + g * (hw - 0.02), 20.4, 20.78, 0, 0.06)
      plate(rose, S, [[X + g * 1.78, 21.42], [X + g * 3.75, 21.42], [X + g * 1.1, 22.72], [X + g * 1.55, 22.2]], 0, 0.07)
      const c = X + g * 2.38, k = detail ? 12 : 6, ring = (q: number): XY[] => Array.from({ length: k }, (_, i) => [c + q * Math.cos((2 * Math.PI * i) / k), 19.85 + q * Math.sin((2 * Math.PI * i) / k)])
      plate(stone, S, ring(0.62), 0.06, 0.16); plate(win, S, ring(0.4), 0.16, 0.2)
      if (detail) bx(stone, S, X + g * r, X + g * (r + 0.4), 18.45, 21.0, 0, 0.16, 'kb')
    }
    if (detail) plate(stone, S, [[X - 0.16, 22.45], [X + 0.16, 22.45], [X + 0.24, 23.05], [X - 0.24, 23.05]], 0, 0.36)
    if (detail) bx(rose, S, X - 0.45, X + 0.45, 18.6, 20.5, 0.07, 0.16)
  }

  // ---- auditorium, its aisles --------------------------------------------------
  const NV: XY[] = [[STG.x1 - 0.3, NAVE.y0], [NAVE.x1, NAVE.y0], [NAVE.x1, NAVE.y1], [STG.x1 - 0.3, NAVE.y1]]
  prism(rose, NV, 17.2, 21.0, { top: null })
  for (const S of [south(NAVE.y0), north(NAVE.y1)]) {
    bx(stone, S, STG.x1, NAVE.x1, 20.75, 21.05, 0, 0.12, 'klrt')
    bx(stone, S, STG.x1, NAVE.x1, 21.05, NAVE.eave, -0.3, 0.32, 'klt')
    if (detail) bx(stone, S, STG.x1, NAVE.x1, 19.4, 19.6, 0, 0.1, 'klr')
  }
  const RY = 0.27
  for (const [y, o] of [[NAVE.y0 - 0.32, -1], [NAVE.y1 + 0.32, 1]]) poly(pale, [[STG.x1, y, NAVE.eave], [NAVE.x1, y, NAVE.eave], [NAVE.x1, RY, NAVE.ridge], [STG.x1, RY, NAVE.ridge]], [0, o, 3])
  poly(pale, [[NAVE.x1, NAVE.y0 - 0.32, NAVE.eave], [NAVE.x1, NAVE.y1 + 0.32, NAVE.eave], [NAVE.x1, RY, NAVE.ridge]], [1, 0, 0])
  for (const [S, y, o] of [[south(AISLE.s), AISLE.s, NAVE.y0], [north(AISLE.n), AISLE.n, NAVE.y1]] as [Side, number, number][]) {
    const x0 = SX.x1, x1 = AISLE.x1
    bx(rose, S, x0, x1, BOT, 16.55, 0, 0, 'klrtb')
    bx(stone, S, x0, x1, 16.55, 17.5, 0, 0, 'klrtb')
    bx(stone, S, x0, x1, BOT, 5.0, 0, 0.14, 'klrb')
    bx(stone, S, x0, x1, 17.08, 17.64, 0, 0.62, 'klr')
    if (detail) { bx(stone, S, x0, x1, 16.55, 16.66, 0, 0.1, 'klr'); bx(stone, S, x0, x1, 16.94, 17.08, 0, 0.34, 'klrt') }
    bx(stone, S, 8.8, 17.0, 17.08, 17.64, 0.62, 1.15) // the eaves step out over the side entrance
    if (detail) bx(stone, S, 8.9, 16.9, 16.55, 17.08, 0, 0.5, 'kt')
    poly(dark, [[x0, y, 17.64], [x1, y, 17.64], [x1, o, 17.64], [x0, o, 17.64]], [0, 0, 1])
    // the side entrance, 3 m above the street, with its relief, and the windows beside it
    const D = 13.0, L = 6.85
    bx(stone, S, D - 1.2, D + 1.2, L, 10.75, 0, 0.16, 'kb')
    bx(dark, S, D - 0.82, D + 0.82, L, 10.3, 0.16, 0.22, 'kb')
    if (S.g < 0) relief(S, D, 1.75, 11.2, 12.75, 'pair')
    if (S.g < 0) for (const x of [13.0, 18.1, 20.9]) sash(S, x, 0.98, 14.05, 15.85, { f: 0.26, rows: 4 })
    if (S.g < 0) for (const x of [18.1, 20.9]) sash(S, x, 0.98, 8.55, 12.2, { f: 0.26, rows: 6 })
    // the double flight along the wall
    const n = detail ? 13 : 1, W = 2.2, foot = S.g > 0 ? [5.05, 4.5] : [3.75, 3.75]
    bx(stone, S, 11.2, 14.9, BOT, L, 0, W, 'kb')
    for (const [e, dir, run, g0] of [[11.2, -1, 3.9, foot[0]], [14.9, 1, 3.9, foot[1]]]) {
      if (!detail) plate(stone, S, [[e, BOT], [e + dir * run, BOT], [e + dir * run, g0], [e, L - 0.1]], 0, W)
      else for (let i = 0; i < n; i++) { const t = run / n, h = L - ((i + 1) * (L - g0)) / (n + 1); bx(stone, S, e + dir * i * t, e + dir * (i + 1) * t, BOT, h, 0, W, dir * S.g < 0 ? 'kbr' : 'kbl') }
      if (detail) { // handrail on posts
        const a = (u: number, h: number) => S.F.P((e + dir * u) * S.g, h, W - 0.2), b = (u: number, h: number) => S.F.P((e + dir * u) * S.g, h, W - 0.13)
        const H = (u: number) => L - (u * (L - g0)) / run + 0.85, s0 = -1.85
        for (const [u0, u1] of [[s0, 0], [0, run]]) {
          const z0 = u0 < 0 ? L + 0.85 : H(u0), z1 = u0 < 0 ? L + 0.85 : H(u1), N = S.F.N
          poly(dark, [b(u0, z0), b(u1, z1), b(u1, z1 + 0.08), b(u0, z0 + 0.08)], N); poly(dark, [a(u0, z0), a(u1, z1), a(u1, z1 + 0.08), a(u0, z0 + 0.08)], [-N[0], -N[1], 0])
          poly(dark, [a(u0, z0 + 0.08), a(u1, z1 + 0.08), b(u1, z1 + 0.08), b(u0, z0 + 0.08)], [0, 0, 1]); poly(dark, [a(u0, z0), a(u1, z1), b(u1, z1), b(u0, z0)], [0, 0, -1])
        }
        for (const u of [-1.0, -0.15, 1.35, 2.55, run - 0.45]) { const f = u <= 0 ? L - 0.3 : H(u) - 1.4; bx(dark, S, e + dir * u - 0.035, e + dir * u + 0.035, f, u <= 0 ? L + 0.87 : H(u) + 0.02, W - 0.2, W - 0.13, 'tb') }
      }
    }
  }
  box(stone, SX.x1, 7.3, -11.6, NAVE.y0, 17.64, 18.6, 'bnw')

  // ---- the post-war front ------------------------------------------------------
  /** A low relief: a slab with a few bold figures on it (High); the plain slab in the Low model. */
  function relief(S: Side, at: number, w: number, h0: number, h1: number, kind: 'pair' | 'angel' | 'couple', base = 0, slab = 0.14) {
    if (slab) bx(stone, S, at - w / 2, at + w / 2, h0, h1, base, base + slab)
    if (!detail) return
    const H = h1 - h0, d = base + slab, fig = (pts: XY[], e = 0.09) => { // a rounded body: a small crown, sloping to its outline
      const q = orient(pts.map(([u, v]): XY => [(at + (u * w) / 2) * S.g, h0 + v * H]), true), m: XY = [q.reduce((a, p) => a + p[0], 0) / q.length, q.reduce((a, p) => a + p[1], 0) / q.length]
      const c = q.map((p): XY => [m[0] + (p[0] - m[0]) * 0.45, m[1] + (p[1] - m[1]) * 0.45]), g = e * 1.8
      fpoly(stone, S.F, c, d + g)
      q.forEach((a, i) => { const j = (i + 1) % q.length, b = q[j]; poly(stone, [S.F.P(a[0], a[1], d), S.F.P(b[0], b[1], d), S.F.P(c[j][0], c[j][1], d + g), S.F.P(c[i][0], c[i][1], d + g)], [S.F.t[0] * (b[1] - a[1]) + S.F.N[0] * 0.01, S.F.t[1] * (b[1] - a[1]) + S.F.N[1] * 0.01, a[0] - b[0]]) })
    }
    const oval = (u: number, v: number, ru: number, rv: number, e = 0.12) => fig(Array.from({ length: 8 }, (_, i): XY => [u + ru * Math.cos((2 * Math.PI * i) / 8), v + rv * Math.sin((2 * Math.PI * i) / 8)]), e)
    if (kind === 'pair') { // two standing figures, heads together
      fig([[-0.8, 0.06], [-0.2, 0.06], [-0.12, 0.45], [-0.25, 0.76], [-0.6, 0.78], [-0.72, 0.45]]); oval(-0.42, 0.87, 0.14, 0.09)
      fig([[0.1, 0.06], [0.82, 0.06], [0.7, 0.5], [0.62, 0.78], [0.2, 0.74], [0.02, 0.42]]); oval(0.4, 0.86, 0.14, 0.09)
      fig([[-0.2, 0.48], [0.12, 0.6], [0.1, 0.7], [-0.24, 0.6]], 0.13)
    } else if (kind === 'angel') { // a figure flying, its wing raised
      fig([[-0.86, 0.3], [-0.3, 0.2], [0.2, 0.28], [0.36, 0.55], [0.1, 0.72], [-0.4, 0.56]]); oval(0.52, 0.66, 0.09, 0.15)
      fig([[0.02, 0.7], [0.3, 0.6], [0.0, 0.92], [-0.55, 0.92]], 0.07); fig([[0.36, 0.42], [0.86, 0.2], [0.86, 0.32], [0.42, 0.56]], 0.07)
    } else { oval(0, 0.5, 0.44, 0.44, 0.05); fig([[-0.3, 0.2], [0.02, 0.16], [0.02, 0.5], [-0.12, 0.62], [-0.28, 0.5]], 0.12); oval(-0.15, 0.72, 0.075, 0.13, 0.14); fig([[0.05, 0.16], [0.32, 0.24], [0.3, 0.55], [0.14, 0.62], [0.05, 0.46]], 0.12); oval(0.17, 0.74, 0.075, 0.13, 0.14) }
  }
  const E = east(WING.x1)
  const DOOR = 9.77, SILL = 4.65, PLAZA = 3.62
  for (const g of [-1, 1]) {
    const yo = g < 0 ? WING.s : WING.n, yi = g < 0 ? AISLE.s : AISLE.n, yp = YF + g * PORT.hw
    const ring: XY[] = orient([[WING.x0, yp], [WING.x1, yp], [WING.x1, yo], [WING.x0, yo]], true)
    const side: Side = g < 0 ? south(yo) : north(yo), back = west(WING.x0)
    prism(rose, ring, BOT, 16.55, { top: null })
    // frieze, cornice and parapet run round the three open sides
    const wrap = (h0: number, h1: number, d: number, p = stone, skip = '') => {
      bx(p, E, yp, yo + g * d, h0, h1, 0, d, 'k' + (g < 0 ? 'r' : 'l') + skip)
      bx(p, side, WING.x0 - d, WING.x1 + 0.05, h0, h1, 0, d, (g > 0 ? 'kl' : 'kr') + skip)
      bx(p, back, yi, yo, h0, h1, 0, d, 'klr' + skip)
    }
    prism(stone, ring, 16.55, 18.25, { top: null })
    wrap(17.08, 17.55, 0.72)
    if (detail) {
      wrap(16.94, 17.08, 0.36, stone, 't'); wrap(16.55, 16.66, 0.14)
      for (let y = Math.abs(yp) + 0.3; y < Math.abs(yo) - 0.1; y += 0.42) bx(stone, E, g * y - 0.12, g * y + 0.12, 16.72, 16.94, 0, 0.12, 'kt')
    }
    wrap(BOT, SILL - 0.15, 0.12, stone, 'b')
    // corner strips
    bx(stone, E, yo - g * 0.82, yo + g * 0.08, SILL - 0.15, 16.55, 0, 0.08, 'ktb')
    bx(stone, side, WING.x1 - 0.82, WING.x1 + 0.08, SILL - 0.15, 16.55, 0, 0.08, 'ktb'); bx(stone, side, WING.x0 - 0.08, WING.x0 + 0.82, SILL - 0.15, 16.55, 0, 0.08, 'ktb')
    bx(stone, back, yo - g * 0.82, yo + g * 0.08, SILL - 0.15, 16.55, 0, 0.08, 'ktb')
    // the roof tray and the glass dome
    const tray = offset(ring, -0.35)
    ring.forEach((a, i) => { const j = (i + 1) % 4; poly(stone, [[a[0], a[1], 18.25], [ring[j][0], ring[j][1], 18.25], [tray[j][0], tray[j][1], 18.25], [tray[i][0], tray[i][1], 18.25]], [0, 0, 1]); poly(stone, [[tray[i][0], tray[i][1], 17.75], [tray[j][0], tray[j][1], 17.75], [tray[j][0], tray[j][1], 18.25], [tray[i][0], tray[i][1], 18.25]], [ring[i][1] - ring[j][1], ring[j][0] - ring[i][0], 0]) })
    cap(dark, tray, [], 17.75)
    const cx = 28.3, cy = 0.1 + g * 10.35, n = 12, R = 3.3
    lathe(pale, cx, cy, [[R, 17.75], [R, 18.55]], n, { flat: true })
    lathe(glass, cx, cy, [[R, 18.55], [0, 20.25]], n, { flat: true })
    if (detail) for (let i = 0; i < n; i++) {
      const t = Math.PI / n + (2 * Math.PI * i) / n, c = Math.cos(t), s = Math.sin(t), q = (r: number, o: number, z: number): V3 => [cx + r * c - o * s, cy + r * s + o * c, z]
      for (const [o0, o1, z0, z1, nn] of [[-0.05, 0.05, 0.08, 0.08, [c, s, 2]], [-0.05, -0.05, 0, 0.08, [s, -c, 0]], [0.05, 0.05, 0, 0.08, [-s, c, 0]]] as [number, number, number, number, V3][]) poly(pale, [q(R - 0.1, o0, 18.56 + z0), q(R - 0.1, o1, 18.56 + z1), q(0.1, o1, 20.2 + z1), q(0.1, o0, 20.2 + z0)], nn)
    }
    // side door with its stone frame, relief and steps
    const c = YF + g * DOOR
    bx(stone, E, c - 1.12, c + 1.12, SILL - 0.16, 7.42, 0, 0.2, 'kb'); if (detail) for (const k of [-1, 1]) bx(dark, E, c + k * 0.025, c + k * 0.82, SILL, 7.12, 0.2, 0.28)
    else bx(dark, E, c - 0.82, c + 0.82, SILL, 7.12, 0.2, 0.28)
    relief(E, c, 1.72, 7.72, 9.62, 'pair')
    const m = detail ? 5 : 2
    for (let i = 0; i < m; i++) bx(stone, E, c - 1.6, c + 1.6, BOT, SILL - (i * (SILL - PLAZA)) / m, i ? 0.8 + ((i - 1) * 1.5) / (m - 1) : 0, 0.8 + (i * 1.5) / (m - 1), 'kb')
  }

  // the shell-limestone portico: four square piers, a deep recess, three windows from floor to lintel
  const pw = 0.98, PC = [-6.13, -2.07, 2.07, 6.13], back = 32.6, LINT = 20.44, S1 = south(YF - PORT.hw), N1 = north(YF + PORT.hw)
  for (const S of [S1, N1]) bx(stone, S, PORT.x0, PORT.x1, 17.4, 21.1, 0, 0, 'klrtb')
  for (const S of [S1, N1]) bx(stone, S, WING.x1, PORT.x1, BOT, 17.4, 0, 0, 'klrtb')
  const PE = east(PORT.x1), RE = east(back)
  poly(stone, [[PORT.x0, YF - PORT.hw, 17.4], [PORT.x0, YF + PORT.hw, 17.4], [PORT.x0, YF + PORT.hw, 21.1], [PORT.x0, YF - PORT.hw, 21.1]], [-1, 0, 0])
  PC.forEach((p, i) => { const y = YF + p; bx(stone, PE, y - pw / 2, y + pw / 2, BOT, LINT, back - PORT.x1, 0, 'ktb' + (i === 0 ? 'l' : i === 3 ? 'r' : '')) })
  bx(stone, PE, YF - PORT.hw, YF + PORT.hw, LINT, 21.1, 0, 0, 'klrtb')
  for (let i = 0; i < 3; i++) {
    const a = YF + PC[i] + pw / 2, b = YF + PC[i + 1] - pw / 2, m = (a + b) / 2, G = PLAZA + 0.1
    poly(stone, [[back, a, LINT], [back, b, LINT], [PORT.x1, b, LINT], [PORT.x1, a, LINT]], [0, 0, -1])
    bx(rose, RE, a, b, 7.72, LINT, 0, 0, 'klrtb')
    // ground floor: a stone block between the piers with a deep doorway
    const w = 0.86, d = 33.83 - back, IN = east(back)
    bx(stone, IN, a, m - w, BOT, 7.72, 0, d, 'kblt'); bx(stone, IN, m + w, b, BOT, 7.72, 0, d, 'kbrt'); bx(stone, IN, m - w, m + w, 6.52, 7.72, 0, d, 'klrt')
    bx(stone, IN, a, b, 7.72, 7.72, 0, d, 'fklrb')
    bx(stone, IN, m - w, m + w, BOT, G, 0, d, 'klrb')
    bx(dark, IN, m - w, m + w, G, 6.52, 0, 0, 'klrtb')
    for (const g of [-1, 1]) for (const [p, q] of detail ? [[0.06, 0.4], [0.46, 0.78]] : [[0.06, 0.78]]) bx(win, IN, m + g * p, m + g * q, G + 0.14, 6.36, 0, 0.07)
    if (detail) relief(IN, m, b - a - 0.1, 6.66, 7.62, i === 1 ? 'couple' : 'angel', d, 0)
    else bx(stone, IN, m - 1.1, m + 1.1, 6.78, 7.5, d, d + 0.1)
    // the window
    const [h0, h1] = [7.86, 19.03], hw = 1.09, rows = [8.39, 9.31, 10.29, 11.23, 12.09, 13.07, 14.08, 15.1, 16.04, 16.99, 17.94]
    const fd = 0.33, R2 = east(back)
    bx(pale, R2, m - hw, m + hw, h0, h1, 0, fd - 0.12, 'kf')
    bx(win, R2, m - hw + 0.1, m + hw - 0.1, h0 + 0.1, h1 - 0.1, fd - 0.12, fd - 0.12, 'klrtb')
    for (const g of [-1, 1]) bx(pale, R2, m + g * (hw - 0.1), m + g * hw, h0, h1, fd - 0.12, fd)
    bx(pale, R2, m - hw + 0.1, m + hw - 0.1, h0, h0 + 0.1, fd - 0.12, fd, 'klr'); bx(pale, R2, m - hw + 0.1, m + hw - 0.1, h1 - 0.1, h1, fd - 0.12, fd, 'klr')
    const mb = detail ? 0.055 : 0.09
    bx(pale, R2, m - mb, m + mb, h0 + 0.1, h1 - 0.1, fd - 0.12, fd - 0.02, 'ktb')
    rows.forEach((h, k) => { if (detail || k % 2 === 1) { const t = detail ? (k === 1 || k === 4 ? 0.08 : 0.045) : 0.1; for (const g of [-1, 1]) bx(pale, R2, m + g * mb, m + g * (hw - 0.1), h - t, h + t, fd - 0.12, fd - 0.03, 'klr') } })
    if (detail) { bx(rose, R2, m - hw - 0.22, m - hw - 0.12, h0, h1 + 0.22, 0, 0.08, 'kb'); bx(rose, R2, m + hw + 0.12, m + hw + 0.22, h0, h1 + 0.22, 0, 0.08, 'kb'); bx(rose, R2, m - hw - 0.12, m + hw + 0.12, h1 + 0.12, h1 + 0.22, 0, 0.08, 'klr')
      const rx = 33.6; for (const h of [8.02, 8.62]) box(dark, rx, rx + 0.05, a, b, h, h + 0.05, 'ns'); for (const y of [a + 0.4, m, b - 0.4]) box(dark, rx, rx + 0.05, y - 0.025, y + 0.025, 7.72, 8.62, 'bt') }
  }
  // lintel, its moulding and the roof behind
  const PR: XY[] = [[PORT.x0, YF - PORT.hw], [PORT.x1, YF - PORT.hw], [PORT.x1, YF + PORT.hw], [PORT.x0, YF + PORT.hw]]
  band(stone, PR, -0.3, 0.08, 21.1, 21.38, { top: null })
  band(stone, PR, -0.3, 0.28, 21.38, 21.68, { top: null })
  {
    const e = offset(PR, 0.28).map(([x, y]): V3 => [x, y, 21.68]), a: V3 = [PORT.x0 - 0.28, YF, NAVE.ridge - 0.02], b: V3 = [28.2, YF, NAVE.ridge - 0.02]
    poly(pale, [e[0], e[1], b, a], [0, -1, 2]); poly(pale, [e[2], e[3], a, b], [0, 1, 2]); poly(pale, [e[1], e[2], b], [1, 0, 2]); poly(pale, [e[3], e[0], a], [-1, 0, 0])
  }
  if (detail) sign()

  /** GRILLO-THEATER: a serif roman with thick and thin strokes, traced from the 2012 photo; 1 = cap height. */
  function sign() {
    const T = 0.16, H = 0.075, pc = 140, x = (v: number) => (v - 55) / pc
    const put = (paths: Pt[][], w: number) => strokes(pale, paths, { width: w, depth: 0.1, place: (u, v, d) => [PORT.x1 + d, YF - 3.63 + u * 0.555, 20.47 + v * 0.565] })
    const line = (w: number, ...p: Pt[]) => put([p], w)
    const serif = (c: number, v: number, hw = 0.16) => line(0.055, [c - hw, v ? 1 - 0.0275 : 0.0275], [c + hw, v ? 1 - 0.0275 : 0.0275])
    const stem = (c: number) => { line(T, [c, 0], [c, 1]); serif(c, 0); serif(c, 1) }
    const E_ = (l: number, r: number) => { const c = l + 0.16; stem(c); line(H, [c, 0.96], [r - 0.04, 0.96]); line(H, [c, 0.04], [r - 0.02, 0.04]); line(H, [c, 0.52], [r - 0.16, 0.52]); line(0.06, [r - 0.05, 0.99], [r - 0.03, 0.76]); line(0.06, [r - 0.05, 0.02], [r + 0.02, 0.26]); line(0.05, [r - 0.17, 0.62], [r - 0.17, 0.42]) }
    const R_ = (l: number, r: number) => { const c = l + 0.16; stem(c); const p = new Pen(); p.moveTo([c, 0.96]).lineTo([c + 0.2, 0.96]).arc([c + 0.2, 0.735], -Math.PI, 8).lineTo([c, 0.51]); put(p.paths, 0.1); line(T * 0.85, [c + 0.2, 0.5], [r - 0.08, 0.04]); line(0.055, [r - 0.13, 0.0275], [r + 0.03, 0.0275]) }
    const L_ = (l: number, r: number) => { const c = l + 0.16; stem(c); line(H, [c, 0.04], [r - 0.03, 0.04]); line(0.06, [r - 0.06, 0.02], [r + 0.01, 0.28]) }
    const T_ = (l: number, r: number) => { const c = (l + r) / 2; line(T, [c, 0], [c, 1]); serif(c, 0, 0.18); line(H, [l + 0.05, 0.96], [r - 0.05, 0.96]); line(0.06, [l + 0.06, 0.99], [l + 0.02, 0.74]); line(0.06, [r - 0.06, 0.99], [r - 0.02, 0.74]) }
    const O_ = (l: number, r: number, a0: number, a1: number) => { // a bowl, heavier at its sides
      const cx = (l + r) / 2, rx = (r - l) / 2 - 0.07, n = 18, k = Math.round(((a1 - a0) / 360) * n), at = (a: number): Pt => { const t = (a * Math.PI) / 180; return [cx + rx * Math.cos(t), 0.5 + 0.47 * Math.sin(t)] }
      for (let i = 0; i < k; i++) { const p = a0 + ((a1 - a0) * i) / k, q = a0 + ((a1 - a0) * (i + 1)) / k, m = Math.abs(Math.cos((((p + q) / 2) * Math.PI) / 180)); put([[at(p), at(q)]], 0.075 + 0.085 * m) }
    }
    O_(x(55), x(196), 48, 330); line(T * 0.9, [x(172), 0.03], [x(172), 0.42]); serif(x(172), 0, 0); line(0.055, [x(146), 0.43], [x(190), 0.43]); line(0.06, [x(172), 0.96], [x(174), 0.7])
    R_(x(205), x(330)); stem((x(352) + x(408)) / 2); L_(x(430), x(543)); L_(x(560), x(672)); O_(x(690), x(820), 0, 360)
    line(0.11, [x(852), 0.48], [x(912), 0.48]); T_(x(932), x(1047))
    { const l = x(1064) + 0.16, r = x(1198) - 0.16; stem(l); stem(r); line(H, [l, 0.52], [r, 0.52]) }
    E_(x(1218), x(1330))
    { const l = x(1345), r = x(1480), m = (l + r) / 2; line(0.075, [l + 0.12, 0.02], [m - 0.02, 0.98]); line(T, [r - 0.13, 0.02], [m, 0.98]); line(0.065, [l + 0.24, 0.34], [r - 0.24, 0.34]); serif(l + 0.12, 0, 0.13); serif(r - 0.13, 0, 0.15) }
    T_(x(1475), x(1590)); E_(x(1607), x(1720)); R_(x(1738), x(1862))
  }

  // ---- the bridge to the scenery store -----------------------------------------
  {
    const A: XY = [-35.6, 1.0], L = 9.79, D: XY = [-8.3 / L, -5.2 / L], N: XY = [-D[1], D[0]], wd = 3.45, END = 9.2, S0 = 0.5
    const at = (t: number, w: number): XY => [A[0] + D[0] * t + N[0] * w, A[1] + D[1] * t + N[1] * w]
    const NF = face(at(0, 0), at(END, 0)), SF = face(at(END, wd), at(0, wd)) // both face out
    const nN = detail ? 10 : 6, nS = detail ? 8 : 5, TOP = 14.7
    // openings, in t: the footway and the road
    const MI = 0.262 // the mitre where the north wall bends towards the theatre
    const small = { a: 0.6, b: 2.14, hs: 7.93, r: 0.77 }, big = { a: 2.9, b: 8.75, hs: 8.5, r: 1.46 }
    const archPts = (o: typeof small, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI - (Math.PI * i) / n; return [(o.a + o.b) / 2 + ((o.b - o.a) / 2) * Math.cos(t), o.hs + o.r * Math.sin(t)] as XY })
    const low = [[small.a, BOT], ...archPts(small, nS), [small.b, BOT], [big.a, BOT], ...archPts(big, nN), [big.b, BOT]] as XY[]
    const outline = (t0: number): XY[] => [[t0, BOT], ...low, [END, BOT], [END, TOP], [t0, TOP]]
    for (const [t0, w, F] of [[0, 0, NF], [S0 - 0.05, wd, SF]] as [number, number, Face][]) for (const t of triangulate(orient(outline(t0), true))) poly(rose, t.map(([u, h]): V3 => [...at(u, w), h]), F.N) // the same corners as the passages
    for (let i = 0; i + 1 < low.length; i++) {
      const p = low[i], q = low[i + 1]
      if (p[1] === BOT && q[1] === BOT) continue
      const P = at(p[0], 0), Q = at(q[0], 0), U = at(p[0], wd), V = at(q[0], wd), dt = q[0] - p[0], dh = q[1] - p[1]
      poly(rose, [[P[0], P[1], p[1]], [Q[0], Q[1], q[1]], [V[0], V[1], q[1]], [U[0], U[1], p[1]]], [D[0] * dh, D[1] * dh, -dt])
    }
    { const a = at(END, 0), b = at(END, wd); poly(rose, [[a[0], a[1], BOT], [b[0], b[1], BOT], [b[0], b[1], TOP], [a[0], a[1], TOP]], [D[0], D[1], 0]) }
    const JN = face([WX, 1.12], at(0, 0)), s0 = at(S0, wd), JS = face(s0, [WX, -2.25])
    for (const F of [JN, JS]) fbox(rose, F, F === JS ? -0.05 : 0, F.L, BOT, TOP, 0, 0, 'klrtb')
    // dark foot, string courses, keystones, strips
    const feet: [number, number][] = [[0, small.a + 0.06], [small.b - 0.06, big.a + 0.06], [big.b - 0.06, END + 0.06]] // the foot turns a little into each opening
    for (const [t0, t1] of feet) { fbox(stone, NF, t0 || -MI * 0.08, t1, BOT, 6.9, -0.06, 0.08, 'b'); if (t1 > S0) fbox(stone, SF, END - t1, END - Math.max(S0, t0), BOT, 6.9, -0.06, 0.08, 'b') }
    fbox(stone, JN, 0, JN.L + MI * 0.08, BOT, 6.9, 0, 0.08, 'kblr'); fbox(stone, JS, 0, JS.L, BOT, 6.9, 0, 0.08, 'kblr')
    for (const [F, a, b] of [[NF, 0, END], [SF, 0, END - S0], [JN, 0, JN.L], [JS, 0, JS.L]] as [Face, number, number][]) {
      for (const [h0, h1, d] of (detail ? [[10.36, 10.8, 0.14], [11.76, 12.0, 0.12], [13.93, 14.3, 0.12], [14.55, 14.98, 0.42]] : [[10.36, 10.8, 0.14], [13.93, 14.3, 0.12], [14.55, 14.98, 0.42]])) fbox(stone, F, F === NF ? -MI * d : a, F === JN ? b + MI * d : b, h0, h1, 0, d, 'k')
    }
    for (const [F, c] of [[NF, 5.82], [SF, END - 5.82]] as [Face, number][]) {
      plateF(F, [[c - 0.32, 9.98], [c + 0.32, 9.98], [c + 0.45, 10.85], [c - 0.45, 10.85]], 0.26)
      if (detail) if (F === NF) for (const s of [0.62, 2.2, 3.7, 7.6]) { fbox(stone, F, s - 0.19, s + 0.19, 12.0, 13.93, 0, 0.13, 'ktb') }
    }
    // the slate roof, its ridge bent with the walls
    const o = 0.42, mid = (t: number): XY => at(t, wd / 2), z0 = 14.98, z1 = 16.75
    const nn = [offPt(NF, END, o), offPt(NF, 0, o), [WX, 1.12 + o] as XY], rr = [mid(END), mid(0.25), [WX, -0.57] as XY], ss = [offPt(SF, END, o), offPt(SF, S0, o), [WX, -2.25 - o] as XY]
    nn[0] = at(END, -o); nn[1] = at(-0.12, -o); ss[0] = at(END, wd + o); ss[1] = at(S0 + 0.12, wd + o)
    const v = (p: XY, z: number): V3 => [p[0], p[1], z]
    for (let i = 0; i < 2; i++) for (const [e, up] of [[nn, 1], [ss, -1]] as [XY[], number][]) {
      poly(dark, [v(e[i], z0), v(e[i + 1], z0), v(rr[i], z1)], [0, up, 1]); poly(dark, [v(e[i + 1], z0), v(rr[i + 1], z1), v(rr[i], z1)], [0, up, 1])
    }
    const zw = z0 + ((z1 - z0) * o) / (wd / 2 + o)
    poly(rose, [v(at(END, 0), TOP), v(at(END, wd), TOP), v(at(END, wd), zw), v(rr[0], z1), v(at(END, 0), zw)], [D[0], D[1], 0])
    for (const [a, b] of [[-o, 0], [wd + o, wd]]) poly(stone, [v(at(END, a), z0), v(at(END, b), z0), v(at(END, b), zw)], [D[0], D[1], 0])
  }
  function plateF(F: Face, pts: XY[], d: number) { plate(stone, { F, g: 1 }, pts, 0, d) }
  function offPt(F: Face, s: number, d: number): XY { const p = F.P(s, 0, d); return [p[0], p[1]] }
  function fanX(p: Part, pts: XY[], x: number, o: number) { for (const t of triangulate(pts)) poly(p, t.map(([y, z]): V3 => [x, y, z]), [o, 0, 0]) }

  // ---- materials and night -------------------------------------------------------
  // The night photos show warm light in the portico and light from above on the two wings.
  const flood = (p: V3, n: V3) => {
    const h = p[2] + Z0
    if (p[0] > 32.55 && Math.abs(p[1] - YF) < 7 && h > 6 && n[2] < 0.5) return h > LINT + 0.02 ? 0.3 : p[0] > PORT.x1 - 0.02 && n[0] > 0.5 ? 0.22 : 0.45 + 0.25 * Math.max(0, (h - 8) / 12)
    if (p[0] > 32.4 && n[0] > 0.5 && h > 4) return 0.12 + 0.3 * Math.max(0, (h - 6) / 11)
    return 0
  }
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: rose, material: { ...finish('rose-render', 0xd2a3a4), floodlight: flood } },
    { part: stone, material: { ...finish('grey-stone', 0xb5b1ad), floodlight: flood } },
    { part: pale, material: { ...finish('pale-metal', 0xe8e9e6), floodlight: flood } },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('slate', 0x696c71) },
    { part: glass, material: PALETTE.glass },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= Z0
  return parts
}

for (const [detail, file, maxT, maxB] of [[false, 'essen-grillo-theater.glb', 6500, 250_000], [true, 'essen-grillo-theater.detail.glb', 40_000, 1_500_000]] as [boolean, string, number, number][]) {
  const parts = build(detail), extras = { title: 'Grillo-Theater, Essen', license: 'CC0-1.0' }
  const glb = writeGlb('essen-grillo-theater', parts, extras), n = parts.reduce((s, p) => s + p.part.triangles, 0)
  const added = closeUp(parts, roomFor(n, maxT, glb.length, maxB))
  const out = writeGlb('essen-grillo-theater', parts, extras)
  writeFileSync(new URL(`../models/${file}`, import.meta.url), out)
  console.log(file, n, '+', added, 'triangles', out.length, 'bytes')
}
