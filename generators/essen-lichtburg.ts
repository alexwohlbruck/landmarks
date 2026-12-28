/**
 * Lichtburg, Essen: the cinema of 1928 behind a travertine office front, rebuilt
 * in 1950, with the north wing on Burgplatz and the adult education centre's
 * glass hall, which are one building with it above ground.
 *
 * Frame: x to the east along the north front, y to the north (bearing 359),
 * h in metres above sea level less 80.
 *
 * Measured: the outline from OpenStreetMap; roof heights, skylights and terrace
 * from the state surface model and orthophoto (Geobasis NRW, dl-de/zero-2-0);
 * fronts, sign and portal by a joint camera solution over licensed Commons
 * photos of 2005 to 2020 (list in the catalog).
 *
 * Estimated or plain: the depth of the entrance recess; the west end of the
 * terrace (hidden by a monument); the shop windows' division. No photo shows the
 * east side, the yard, the inner court or the ground floor of the rear south
 * wall: they stay plain. Left out: film titles and posters, shop names, banners,
 * umbrellas, spotlights, the panes of the two glass canopies, most roof plant.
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

/** The facade kit. Everything takes the Part to draw into. */
function makeKit() {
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
  return { fpoly, cap, walls, prism, band, fbox, box, lathe }
}


// ===== The building =========================================================
const Z0 = -4.73 // y = 0: 0.3 m under the lowest map ground of the footprint
const BOT = Z0
const SW: XY = [-36.4, -23.7], NWc: XY = [-33.3, 18.8] // the street front's corners
const WL = Math.hypot(NWc[0] - SW[0], NWc[1] - SW[1])
const ROWS: XY[] = [[10.8, 12.6], [14.3, 16.1], [17.8, 19.65]] // the three office floors
const AX = 21.2 // the sign and the portal, along the front
const FLOOR = 0.95
const PO = { a: 18.35, b: 24.1, top: 8.85 }

type Rect = [number, number, number, number] // a0 a1 h0 h1

function build(detail: boolean) {
  const { fpoly, cap, walls, prism, band, fbox, box, lathe } = makeKit()
  const stone = new Part(), pale = new Part(), dark = new Part(), win = new Part(), neon = new Part(), violet = new Part()

  // `at` runs from the west or south corner, whatever way the face runs.
  type Side = { F: Face; g: number }
  const W: Side = { F: face(SW, [2 * SW[0] - NWc[0], 2 * SW[1] - NWc[1]]), g: -1 }
  const S: Side = { F: face(SW, [-25.5, -23.6]), g: 1 }
  const N: Side = { F: face(NWc, [NWc[0] - 1, NWc[1]]), g: -1 }
  const SS: Side = { F: face([-26, -25.4], [-11.5, -25.4]), g: 1 } // south stair block
  const NN: Side = { F: face([-22.1, 20.6], [-23.1, 20.6]), g: -1 } // north stair block and wing
  const A0: XY = [-12.0, -25.28], A1: XY = [38.3, -23.1]
  const SA: Side = { F: face(A0, A1), g: 1 } // auditorium and rear offices
  const bx = (p: Part, S: Side, a0: number, a1: number, h0: number, h1: number, d0: number, d1: number, skip = 'k') => {
    const s = [a0 * S.g, a1 * S.g].sort((a, b) => a - b)
    fbox(p, S.F, s[0], s[1], h0, h1, d0, d1, skip)
  }
  const pt = (S: Side, a: number, h: number, d: number) => S.F.P(a * S.g, h, d)

  /** A wall (its outline in a, h) with rectangular openings, each with its reveals `dep` deep. */
  function wall(p: Part, S: Side, outline: XY[], holes: Rect[], dep: number) {
    const m = (r: XY[]) => r.map(([a, h]): XY => [a * S.g, h])
    for (const t of triangulate(m(outline), holes.map(([a, b, c, d]) => m([[a, c], [b, c], [b, d], [a, d]])))) poly(p, t.map(([s, h]) => S.F.P(s, h, 0)), S.F.N)
    for (const r of holes) reveal(p, S, r, dep)
  }
  function reveal(p: Part, S: Side, [a, b, c, d]: Rect, dep: number, skip = '') {
    const T: V3 = [S.F.t[0] * S.g, S.F.t[1] * S.g, 0], q = (a0: number, h0: number, a1: number, h1: number, n: V3) => poly(p, [pt(S, a0, h0, 0), pt(S, a1, h1, 0), pt(S, a1, h1, -dep), pt(S, a0, h0, -dep)], n)
    q(a, c, a, d, T); q(b, c, b, d, [-T[0], -T[1], 0]); if (!skip.includes('t')) q(a, d, b, d, [0, 0, -1]); q(a, c, b, c, [0, 0, 1])
  }
  /** A pane at depth d with raised glazing bars in front of it. */
  function pane(S: Side, [a, b, c, d]: Rect, at: number, o: { cols?: number; rows?: number; bar?: Part; rim?: number; hs?: number[] } = {}) {
    const bar = o.bar ?? pale, rim = o.rim ?? 0.08, cols = o.cols ?? 2, e = at + 0.07
    bx(win, S, a, b, c, d, at, at, 'klrtb')
    const lr = S.g > 0 ? 'lr' : 'rl'; bx(bar, S, a, a + rim, c, d, at, e, 'ktb' + lr[0]); bx(bar, S, b - rim, b, c, d, at, e, 'ktb' + lr[1])
    bx(bar, S, a + rim, b - rim, c, c + rim, at, e, 'klrb'); bx(bar, S, a + rim, b - rim, d - rim, d, at, e, 'klrt')
    for (let i = 1; i < cols; i++) { const m = a + ((b - a) * i) / cols; bx(bar, S, m - 0.05, m + 0.05, c + rim, d - rim, at, e, 'ktb') }
    for (const h of o.hs ?? Array.from({ length: (o.rows ?? 1) - 1 }, (_, i) => c + ((d - c) * (i + 1)) / (o.rows ?? 1))) for (let i = 0; i < cols; i++) {
      const x0 = a + ((b - a) * i) / cols + (i ? 0.05 : rim), x1 = a + ((b - a) * (i + 1)) / cols - (i < cols - 1 ? 0.05 : rim)
      bx(bar, S, x0, x1, h - 0.035, h + 0.035, at, e, 'klr')
    }
  }
  const lowPane = (S: Side, [a, b, c, d]: Rect, out = 0.1) => bx(win, S, a, b, c, d, 0, out, 'kb')

  /** An open ledge along a path (outside to the right), from the wall out to o. */
  function ledge(p: Part, path: XY[], o: number, z0: number, z1: number, top = p) {
    const out = path.map((_, i): XY => {
      const n = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
      const n0 = i ? n(path[i - 1], path[i]) : n(path[0], path[1]), n1 = i < path.length - 1 ? n(path[i], path[i + 1]) : n0, k = o / (1 + n0[0] * n1[0] + n0[1] * n1[1])
      return [path[i][0] + (n0[0] + n1[0]) * k, path[i][1] + (n0[1] + n1[1]) * k]
    })
    const v = (q: XY, z: number): V3 => [q[0], q[1], z]
    for (let i = 0; i + 1 < path.length; i++) {
      const a = path[i], b = path[i + 1], A = out[i], B = out[i + 1]
      poly(p, [v(A, z0), v(B, z0), v(B, z1), v(A, z1)], [b[1] - a[1], a[0] - b[0], 0])
      poly(top, [v(a, z1), v(b, z1), v(B, z1), v(A, z1)], [0, 0, 1]); poly(p, [v(a, z0), v(b, z0), v(B, z0), v(A, z0)], [0, 0, -1])
    }
    const e = path.length - 1
    poly(p, [v(path[0], z0), v(out[0], z0), v(out[0], z1), v(path[0], z1)], [path[0][0] - path[1][0], path[0][1] - path[1][1], 0])
    poly(p, [v(path[e], z0), v(out[e], z0), v(out[e], z1), v(path[e], z1)], [path[e][0] - path[e - 1][0], path[e][1] - path[e - 1][1], 0])
  }
  const plain = (p: Part, a: XY, b: XY, z0: number, z1: number) => fbox(p, face(a, b), 0, Math.hypot(b[0] - a[0], b[1] - a[1]), z0, z1, 0, 0, 'klrtb')
  /** A round bar between two points. */
  function rod(p: Part, a: V3, b: V3, r: number, n = 6) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), t = d.map((v) => v / l)
    const h = Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], cr = (x: number[], y: number[]) => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]
    let u = cr(t, h); const lu = Math.hypot(u[0], u[1], u[2]); u = u.map((v) => v / lu); const w = cr(t, u)
    const ring = (c: V3) => Array.from({ length: n }, (_, i): V3 => { const q = (2 * Math.PI * (i + 0.5)) / n; return [0, 1, 2].map((k) => c[k] + r * (Math.cos(q) * u[k] + Math.sin(q) * w[k])) as V3 })
    const A = ring(a), B = ring(b)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; poly(p, [A[i], A[j], B[j], B[i]], [0, 1, 2].map((k) => A[i][k] + A[j][k] - 2 * a[k]) as V3) }
    poly(p, A, t.map((v) => -v) as V3); poly(p, B, t as V3)
  }

  // ---- the front block -------------------------------------------------------
  const wc = Array.from({ length: 13 }, (_, i) => 5.73 + (i * (36.35 - 5.73)) / 12) // window centres on the street
  const FF: Record<'W' | 'S' | 'N', XY[]> = { W: [[2.2, 6.1], [7.6, 11.55], [13.0, 16.6], [26.0, 29.6], [31.0, 34.3], [35.7, 39.0]], S: [[1.6, 5.0], [6.05, 9.4]], N: [[1.2, 4.9], [6.2, 9.9]] }
  const FH: XY = [6.7, 8.62]
  const sill = (k: string, a: number) => (k === 'W' ? 1.95 - a * 0.041 : k === 'S' ? 1.75 : 0.45)
  const REC = 0.3
  function front(k: 'W' | 'S' | 'N', D: Side, L: number, L2: number, cs: number[], w: number, bnd: XY, slits: number[]) {
    const holes: Rect[] = [], tall = (a: number, b: number): Rect => [a, b, sill(k, (a + b) / 2), 5.35]
    if (!detail) {
      const out: XY[] = k === 'W' ? [[0, BOT], [PO.a, BOT], [PO.a, PO.top], [PO.b, PO.top], [PO.b, BOT], [L, BOT], [L, 23.45], [0, 23.45]] : [[0, BOT], [L2, BOT], [L2, 23.45], [0, 23.45]]
      wall(stone, D, out, [], 0)
      for (const [h0, h1] of ROWS) {
        for (const c of cs) lowPane(D, [c - w / 2, c + w / 2, h0 + 0.12, h1])
        bx(stone, D, bnd[0], bnd[1], h0 - 0.14, h0 + 0.12, 0, 0.18)
      }
      for (const [a, b] of FF[k]) { lowPane(D, [a, b, FH[0], FH[1]]); lowPane(D, tall(a, b)) }
      return
    }
    for (const [h0, h1] of ROWS) holes.push([bnd[0], bnd[1], h0, h1])
    for (const [a, b] of FF[k]) { holes.push([a, b, ...FH]); holes.push(tall(a, b)) }
    for (const c of slits) holes.push([c - 0.16, c + 0.16, 21.15, 22.3])
    const out: XY[] = k === 'W' ? [[0, BOT], [PO.a, BOT], [PO.a, PO.top], [PO.b, PO.top], [PO.b, BOT], [L, BOT], [L, 23.45], [0, 23.45]] : [[0, BOT], [L2, BOT], [L2, 23.45], [0, 23.45]]
    wall(stone, D, out, holes, REC)
    for (const c of slits) bx(win, D, c - 0.16, c + 0.16, 21.15, 22.3, -0.1, -0.1, 'klrtb')
    for (const [h0, h1] of ROWS) {
      const sorted = [...cs].sort((a, b) => a - b), e = [bnd[0], ...sorted.flatMap((c) => [c - w / 2, c + w / 2]), bnd[1]]
      for (const c of sorted) pane(D, [c - w / 2, c + w / 2, h0, h1], -REC)
      for (let i = 0; i < e.length; i += 2) bx(stone, D, e[i], e[i + 1], h0, h1, -REC, -0.12, 'ktb')
      // the raised stone frame round the whole row
      const r = 0.15
      for (const [a, b] of [[bnd[0] - r, bnd[0]], [bnd[1], bnd[1] + r]]) bx(stone, D, a, b, h0, h1, 0, 0.12, 'ktb')
      bx(stone, D, bnd[0] - r, bnd[1] + r, h1, h1 + 0.13, 0, 0.12); bx(stone, D, bnd[0] - r, bnd[1] + r, h0 - 0.14, h0, 0, 0.2)
    }
    for (const [a, b] of FF[k]) {
      pane(D, [a, b, ...FH], -REC, { cols: k === 'W' ? 4 : 3, bar: dark, rim: 0.1 })
      const [, , h0, h1] = tall(a, b)
      pane(D, [a, b, h0, 4.1], -REC, { cols: 3, bar: dark, rim: 0.1 }); pane(D, [a, b, 4.6, h1], -REC, { cols: 1, bar: dark, rim: 0.08 })
      bx(dark, D, a, b, 4.1, 4.6, -REC, -REC + 0.16)
    }
  }
  front('W', W, WL, WL, wc, 1.45, [4.93, 37.15], [8.5, 19.95, 29.9, 35.1])
  front('S', S, 10.9, S.F.L, [3.25, 5.95, 8.65], 1.55, [2.4, 9.5], [5.65])
  front('N', N, 11.5, 11.5, [3.4, 5.85, 8.3], 1.6, [2.5, 9.2], [5.95])
  plain(stone, [-25.8, -23.6], [-12.1, -23.6], 20.4, 23.45); plain(stone, [-12.1, -23.6], [-12.1, 18.8], 16.5, 23.45); plain(stone, [-12.1, 18.8], [-22, 18.8], 20.1, 23.45)

  // the flat roof, far out over the walls, round the inner court
  const EAVE: XY[] = [[-37.39, -24.48], [-11.28, -24.8], [-11.28, 19.58], [-34.17, 19.58]], COURT: XY[] = [[-25.4, -13.8], [-19.1, -13.8], [-19.1, 1.1], [-25.4, 1.1]]
  cap(stone, EAVE, [COURT], 23.42, false); walls(stone, EAVE, 23.42, 23.7)
  const E2 = offset(EAVE, 0.07), E3 = offset(EAVE, -0.55)
  walls(dark, E2, 23.7, 23.88)
  if (detail) { cap(dark, E2, [EAVE], 23.7, false); cap(dark, E2, [E3], 23.88); [...E3].reverse().forEach((a, i, r) => plain(dark, a, r[(i + 1) % 4], 23.7, 23.88)); cap(dark, E3, [COURT], 23.7) } else cap(dark, E2, [COURT], 23.88)
  { const zt = detail ? 23.7 : 23.88, C = [...COURT].reverse(); C.forEach((a, i) => plain(pale, a, C[(i + 1) % 4], 0.6, zt)); cap(dark, COURT, [], 0.6)
    if (detail) band(dark, COURT, 0.08, 0.35, 23.7, 24.0, { inner: true, bottom: false }) }
walls(pale, [[-18.9, 5.2], [-12.2, 5.2], [-12.2, 11.7], [-18.9, 11.7]], 23.6, 25.4); prism(dark, [[-19, 5.1], [-12.1, 5.1], [-12.1, 11.8], [-19, 11.8]], 25.4, 25.55, { bottom: true })
  const pyramid = (x: number, y: number, w: number, z: number, h: number) => {
    const q: XY[] = [[x - w, y - w], [x + w, y - w], [x + w, y + w], [x - w, y + w]]
    prism(pale, offset(orient(q, true), 0.1), z, z + 0.28)
    const zb = z + 0.28
    q.forEach((a, i) => { const b = q[(i + 1) % 4]; poly(dark, [[a[0], a[1], zb], [b[0], b[1], zb], [x, y, zb + h]], [b[1] - a[1], a[0] - b[0], 1]) })
    if (detail) for (const a of q) rod(pale, [a[0], a[1], zb], [x, y, zb + h + 0.02], 0.05, 4)
  }
  const ZR = detail ? 23.7 : 23.88
  for (const [x, y] of [[-30.3, 14.6], [-30.7, 9.1], [-31, 3.6], [-31.5, -2.5], [-32, -8.8], [-32.4, -14.3], [-32.9, -19.8], [-25.3, 15.7], [-19.1, 16.4], [-27.9, -20.6], [-23.8, -20.7], [-20.8, -20.6]]) pyramid(x, y, 1.3, ZR, 1.35)

  // the stone ledge over the first floor and the flat canopy over the shops, both open at the portal
  const wp = (a: number): XY => { const p = pt(W, a, 0, 0); return [p[0], p[1]] }
  const KS = (a: number): XY[] => [wp(a), SW, [-25.98, -23.6]], KN = (a: number): XY[] => [[-22.08, 18.8], NWc, wp(a)]
  for (const p of [KS(17.65), KN(24.95)]) { ledge(stone, p, 0.62, 8.86, 9.1); if (detail) ledge(dark, p, 0.68, 9.1, 9.17) }
  for (const p of [KS(17.6), KN(25.0)]) {
    if (detail) { ledge(stone, p, 1.05, 5.72, 5.95); ledge(dark, p, 1.25, 5.95, 6.33); ledge(dark, p, 1.32, 6.33, 6.4) } else ledge(dark, p, 1.25, 5.75, 6.4)
  }

  // ---- the portal --------------------------------------------------------------
  const RD = 3.3, UD = 1.2, a = PO.a, b = PO.b
  const T: V3 = [W.F.t[0] * W.g, W.F.t[1] * W.g, 0], nT: V3 = [-T[0], -T[1], 0]
  const across = (p: Part, h0: number, h1: number, d0: number, d1: number, s: number, n: V3) => poly(p, [pt(W, s, h0, d0), pt(W, s, h0, d1), pt(W, s, h1, d1), pt(W, s, h1, d0)], n)
  const level = (p: Part, h: number, d0: number, d1: number, up: number) => poly(p, [pt(W, a, h, d0), pt(W, b, h, d0), pt(W, b, h, d1), pt(W, a, h, d1)], [0, 0, up])
  for (const [s, n] of [[a, T], [b, nT]] as [number, V3][]) { across(stone, 5.6, PO.top, -UD, 0, s, n); across(stone, BOT, 5.6, -UD, 0, s, n); across(pale, BOT, 4.35, -RD, -UD, s, n) }
  level(stone, PO.top, -UD, 0, -1); level(stone, FLOOR, -RD, 0, 1); level(pale, 4.35, -RD, -UD, -1)
  bx(stone, W, a, b, BOT, FLOOR, 0, 0, 'klrtb')
  bx(pale, W, a, b, FLOOR, 4.35, -RD, -RD, 'klrtb')
  if (detail) pane(W, [a, b, 5.6, PO.top], -UD, { cols: 5, bar: dark, rim: 0.12 }); else bx(win, W, a, b, 5.6, PO.top, -UD, -UD, 'klrtb')
  // the board for the programme, drawn blank, with its strip of light
  bx(dark, W, a, b, 4.1, 5.6, -UD, -0.3, 'klr')
  if (detail) {
    bx(pale, W, a + 0.25, b - 0.25, 4.36, 5.18, -0.3, -0.22); bx(neon, W, a + 0.25, b - 0.25, 5.24, 5.42, -0.3, -0.18)
    for (let i = 1; i < 5; i++) { const s = a + 0.25 + ((b - a - 0.5) * i) / 5; bx(dark, W, s - 0.03, s + 0.03, 4.36, 5.18, -0.22, -0.15, 'ktb') }
  } else { bx(pale, W, a + 0.25, b - 0.25, 4.36, 5.18, -0.3, -0.22); bx(neon, W, a + 0.25, b - 0.25, 5.24, 5.42, -0.3, -0.18) }
  // a star of light tubes under the ceiling
  if (detail) {
    const cd = -(RD + UD) / 2 + 0.05, hx = (b - a) / 2 - 0.15, hd = (RD - UD) / 2 - 0.12, c = (a + b) / 2, n = 28
    for (let i = 0; i < n; i++) {
      const t = (2 * Math.PI * (i + 0.5)) / n, q = [Math.cos(t), Math.sin(t)], k = 1 / Math.max(Math.abs(q[0]) / hx, Math.abs(q[1]) / hd), P = (r: number) => pt(W, c + q[0] * r, 4.29, cd + q[1] * r)
      rod(neon, P(Math.min(0.5, k * 0.4)), P(k), 0.03, 4)
    }
    for (const [rx, ry] of [[0.95, 0.4], [0.5, 0.2]]) for (let i = 0; i < 16; i++) { const P = (j: number) => pt(W, c + rx * Math.cos((j * Math.PI) / 8), 4.24, cd + ry * Math.sin((j * Math.PI) / 8)); rod(neon, P(i), P(i + 1), 0.035, 4) }
    // doors in two pairs, the ticket booth between them, side showcases
    for (const [d0, d1] of [[a + 0.25, a + 2.05], [b - 2.05, b - 0.25]]) { bx(dark, W, d0, d1, FLOOR, 3.05, -RD, -RD + 0.08, 'kfb'); pane(W, [d0, d1, FLOOR, 3.05], -RD + 0.06, { cols: 2, bar: dark, rim: 0.12 }); for (const g of [-1, 1]) bx(pale, W, (d0 + d1) / 2 + g * 0.17 - 0.03, (d0 + d1) / 2 + g * 0.17 + 0.03, 1.6, 2.3, -RD + 0.13, -RD + 0.2) }
    { const m = pt(W, c, 0, -RD + 1.05); lathe(dark, m[0], m[1], [[0.8, FLOOR], [0.8, 1.95]], 16, { open: true }); lathe(pale, m[0], m[1], [[0.8, 1.95], [0.93, 1.95], [0.93, 2.03], [0.74, 2.03]], 16, { open: true }); lathe(win, m[0], m[1], [[0.74, 2.03], [0.74, 2.95]], 16, { open: true }); lathe(dark, m[0], m[1], [[0.74, 2.95], [0.96, 2.95], [0.96, 3.12]], 16) }
    for (const [s, g] of [[a, 1], [b, -1]]) { const P = (d: number, h: number, o: number) => pt(W, s + g * o, h, d); for (const [d0, d1] of [[-2.9, -2.15], [-1.95, -1.3]]) { const q = (o: number, n: V3, p: Part, e: number) => poly(p, [P(d0 + e, 1.6 + e, o), P(d1 - e, 1.6 + e, o), P(d1 - e, 3.0 - e, o), P(d0 + e, 3.0 - e, o)], n); const n = g > 0 ? T : nT; q(0.1, n, neon, 0.12)
      const O: XY[] = [[d0, 1.6], [d1, 1.6], [d1, 3.0], [d0, 3.0]], I: XY[] = [[d0 + 0.12, 1.72], [d1 - 0.12, 1.72], [d1 - 0.12, 2.88], [d0 + 0.12, 2.88]]
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m: XY = [(O[i][0] + O[j][0]) / 2 - (d0 + d1) / 2, (O[i][1] + O[j][1]) / 2 - 2.3], v: V3 = [W.F.N[0] * m[0], W.F.N[1] * m[0], m[1]]; poly(dark, [P(...O[i], 0.17), P(...O[j], 0.17), P(...I[j], 0.17), P(...I[i], 0.17)], n); poly(dark, [P(...O[i], 0), P(...O[j], 0), P(...O[j], 0.17), P(...O[i], 0.17)], v); poly(dark, [P(...I[i], 0.1), P(...I[j], 0.1), P(...I[j], 0.17), P(...I[i], 0.17)], v.map((x) => -x) as V3) } } }
    script(c)
    // the two showcases on the piers beside the portal, blank
    for (const [s0, s1] of [[16.92, 17.72], [24.72, 25.52]]) { bx(dark, W, s0, s1, 1.45, 3.05, 0, 0.18); bx(pale, W, s0 + 0.1, s1 - 0.1, 1.55, 2.72, 0.18, 0.24); word(W, s0 + 0.09, s1 - 0.09, 2.8, 0.17, 0.18) }
  } else { bx(win, W, a + 0.25, a + 2.05, FLOOR, 3.05, -RD, -RD + 0.1); bx(win, W, b - 2.05, b - 0.25, FLOOR, 3.05, -RD, -RD + 0.1); bx(neon, W, a + 0.8, b - 0.8, 4.2, 4.35, -RD + 0.5, -UD - 0.4, 'kt') }

  // the frame of neon tubes round the portal, broken by the sign's console
  const fr = (s0: number, s1: number, h0: number, h1: number, skip: string) => bx(pale, W, s0, s1, h0, h1, 0, 0.16, skip)
  fr(17.9, 18.33, 2.4, 9.25, 'k'); fr(24.12, 24.6, 2.4, 9.25, 'k'); fr(18.33, 20.92, 8.87, 9.25, 'klr'); fr(21.48, 24.12, 8.87, 9.25, 'klr')
  if (detail) for (const [p, q] of [[17.85, 20.92], [21.48, 24.65]]) bx(dark, W, p, q, 9.25, 9.34, 0, 0.3)
  for (const o of detail ? [0.09, 0.21, 0.33] : [0.22]) {
    const t = detail ? 0.045 : 0.13, l = 17.9 + o, r = 24.6 - o, h = 9.25 - o * 0.9
    for (const s of [l, r]) bx(violet, W, s - t, s + t, 2.45, h + t, 0.14, 0.26)
    bx(violet, W, l + t, 20.92, h - t, h + t, 0.14, 0.26, 'klr'); bx(violet, W, 21.48, r - t, h - t, h + t, 0.14, 0.26, 'klr')
  }

  // the raised glass canopy: ribs over two round tubes, hung from the wall
  const ribs = detail ? 6 : 4, line = (d: number) => 5.92 + ((d - 0.15) * 1.62) / 3.35
  for (let i = 0; i < ribs; i++) {
    const s = 18.42 + ((24.03 - 18.42) * i) / (ribs - 1), t = 0.05, q = (d: number, dz: number, o: number) => pt(W, s + o, line(d) + dz, d)
    for (const [o, n] of [[-t, nT], [t, T]] as [number, V3][]) poly(dark, [q(0.15, -0.12, o), q(3.5, -0.02, o), q(3.5, 0.1, o), q(0.15, 0.1, o)], n)
    poly(dark, [q(0.15, 0.1, -t), q(3.5, 0.1, -t), q(3.5, 0.1, t), q(0.15, 0.1, t)], [0, 0, 1]); poly(dark, [q(0.15, -0.12, -t), q(3.5, -0.02, -t), q(3.5, -0.02, t), q(0.15, -0.12, t)], [0, 0, -1])
    poly(dark, [q(3.5, -0.02, -t), q(3.5, -0.02, t), q(3.5, 0.1, t), q(3.5, 0.1, -t)], W.F.N); poly(dark, [q(0.15, -0.12, -t), q(0.15, -0.12, t), q(0.15, 0.1, t), q(0.15, 0.1, -t)], [-W.F.N[0], -W.F.N[1], 0])
  }
  const NR = detail ? 10 : 5
  rod(stone, pt(W, 17.45, 6.76, 2.2), pt(W, 24.95, 6.76, 2.2), 0.13, NR); rod(stone, pt(W, 18.36, 5.56, 0.2), pt(W, 24.09, 5.56, 0.2), 0.13, NR)
  bx(dark, W, 18.36, 24.09, 5.66, 5.94, 0.1, 0.2, ''); bx(dark, W, 18.37, 24.08, line(3.42) + 0.02, line(3.42) + 0.1, 3.38, 3.46, '')
  for (const [s, e] of [[17.6, 17.85], [24.8, 24.65]]) rod(dark, pt(W, s, 6.85, 2.2), pt(W, e, 9.2, 0.02), detail ? 0.03 : 0.045, 4)

  // ---- the sign ------------------------------------------------------------------
  // a blade across the pavement: nine lit boxes, a letter on each side of each
  const D0 = 0.9, D1 = 1.9, CELL = 1.29, H0 = 10.8
  bx(stone, W, AX - 0.28, AX + 0.28, 9.25, 9.72, 0, 1.88, 'k'); bx(stone, W, AX - 0.22, AX + 0.22, 8.72, 9.25, 0, 1.45, 'kt')
  bx(dark, W, AX - 0.34, AX + 0.34, 9.72, 9.8, 0, 1.94, 'k')
  bx(dark, W, AX - 0.1, AX + 0.1, 9.8, H0 + 9 * CELL - 0.21, D0 + 0.08, D1 - 0.08, 'b')
  bx(dark, W, AX - 0.24, AX + 0.24, H0 - 0.12, H0 + 0.02, D0 - 0.1, D1 + 0.12, ''); bx(dark, W, AX - 0.24, AX + 0.24, H0 + 9 * CELL - 0.18, H0 + 9 * CELL - 0.02, D0 - 0.1, D1 + 0.1, '')
  for (const h of [H0 - 0.16, ...[2, 5, 7].map((k) => H0 + k * CELL - 0.135), H0 + 9 * CELL - 0.07]) bx(dark, W, AX - 0.05, AX + 0.05, h - 0.04, h + 0.04, 0, D0 + 0.1, 'k')
  ;[...'LICHTBURG'].forEach((ch, i) => {
    const h0 = H0 + (8 - i) * CELL, h1 = h0 + CELL - 0.15
    bx(neon, W, AX - 0.17, AX + 0.17, h0, h1, D0, D1, '')
    for (const g of [-1, 1]) {
      // seen from the south the reader's right is the wall, from the north the street
      const m = (D0 + D1) / 2, place = (u: number, v: number, w: number) => pt(W, AX + g * (0.165 + w), h0 + 0.17 + v * 0.8, m + g * (u - 0.31) * 0.86)
      const L = letter(ch)
      if (detail) { strokes(dark, L, { width: 0.178, depth: 0.065, place }); strokes(neon, L, { width: 0.082, depth: 0.13, place }) } else strokes(dark, L, { width: 0.14, depth: 0.07, place })
    }
  })
  /** The sign's letters, after the 2013 to 2020 photos: cap height 1, about 0.6 wide. */
  function letter(c: string): Pt[][] {
    const p = new Pen(), k = (n: number) => (detail ? n : Math.max(2, Math.round(n / 2)))
    if (c === 'L') p.moveTo([0.17, 1]).lineTo([0.17, 0.04]).lineTo([0.54, 0.04])
    if (c === 'I') p.moveTo([0.31, 1]).lineTo([0.31, 0])
    if (c === 'C') p.moveTo([0.58, 0.96]).lineTo([0.46, 0.96]).cubicTo([-0.08, 0.96], [-0.08, 0.04], [0.46, 0.04], k(12)).lineTo([0.58, 0.04])
    if (c === 'H') p.moveTo([0.19, 1]).lineTo([0.19, 0]).moveTo([0.49, 1]).lineTo([0.49, 0]).moveTo([0.02, 0.66]).lineTo([0.49, 0.66])
    if (c === 'T') p.moveTo([0.31, 0.96]).lineTo([0.31, 0]).moveTo([0.09, 0.96]).lineTo([0.53, 0.96])
    if (c === 'B') p.moveTo([0.15, 0.04]).lineTo([0.15, 0.96]).lineTo([0.24, 0.96]).cubicTo([0.46, 0.96], [0.46, 0.6], [0.26, 0.58], k(7)).cubicTo([0.68, 0.56], [0.66, 0.04], [0.28, 0.04], k(9)).lineTo([0.15, 0.04])
    if (c === 'U') p.moveTo([0.13, 1]).lineTo([0.13, 0.26]).cubicTo([0.13, -0.03], [0.49, -0.03], [0.49, 0.26], k(8)).lineTo([0.49, 1])
    if (c === 'R') p.moveTo([0.14, 0]).lineTo([0.14, 0.96]).lineTo([0.28, 0.96]).cubicTo([0.62, 0.96], [0.62, 0.42], [0.28, 0.42], k(9)).lineTo([0.2, 0.42]).moveTo([0.3, 0.42]).lineTo([0.58, 0.02])
    if (c === 'G') p.moveTo([0.42, 0.96]).cubicTo([-0.05, 0.92], [-0.08, 0.04], [0.32, 0.04], k(12)).lineTo([0.49, 0.04]).lineTo([0.49, 0.72]).lineTo([0.4, 0.72])
    return p.paths
  }
  /** LICHTBURG in one line between a0 and a1 on a west face (reader's left is the higher a). */
  function word(S: Side, a0: number, a1: number, h: number, size: number, d: number) {
    const n = 9, st = (a1 - a0) / n
    ;[...'LICHTBURG'].forEach((ch, i) => strokes(pale, letter(ch).map((p) => p.filter((_, j) => p.length < 7 || j % 2 === 0 || j === p.length - 1)), { width: 0.15, depth: 0.07, place: (u, v, w) => pt(S, a1 - (i + 0.12) * st - u * size * 0.45, h + v * size, d + w) }))
  }
  /** The script over the doors, simplified to its main strokes. */
  function script(c: number) {
    const hv = new Pen(), th = new Pen(), i = (x: number) => hv.moveTo([x, 0.05]).lineTo([x, 0.62])
    hv.moveTo([0.62, 1.3]).cubicTo([0.3, 1.25], [0.45, 0.5], [0.22, 0.2], 8); th.moveTo([0.0, 0.05]).cubicTo([0.3, 0.45], [0.5, -0.15], [0.98, 0.18], 10); th.moveTo([0.1, 0.7]).cubicTo([0.15, 1.3], [0.55, 1.5], [0.85, 1.25], 8)
    i(1.2); hv.moveTo([1.2, 0.82]).lineTo([1.2, 0.95])
    hv.moveTo([1.85, 0.55]).cubicTo([1.4, 0.75], [1.4, -0.08], [1.88, 0.1], 8)
    hv.moveTo([2.1, 0.05]).lineTo([2.1, 1.05]); hv.moveTo([2.1, 0.5]).cubicTo([2.3, 0.7], [2.5, 0.65], [2.5, 0.4], 5).lineTo([2.5, 0.05])
    hv.moveTo([2.85, 0.92]).lineTo([2.85, 0.2]).quadTo([2.87, 0.05], [3.05, 0.1], 3); th.moveTo([2.68, 0.6]).lineTo([3.05, 0.6])
    hv.moveTo([3.3, 1.05]).lineTo([3.3, 0.08]).cubicTo([3.85, -0.05], [3.85, 0.75], [3.3, 0.55], 8)
    hv.moveTo([4.05, 0.62]).lineTo([4.05, 0.2]).cubicTo([4.08, 0.0], [4.4, 0.05], [4.45, 0.15], 5); i(4.45)
    i(4.8); hv.moveTo([4.8, 0.45]).quadTo([4.95, 0.68], [5.12, 0.56], 4)
    hv.moveTo([5.75, 0.55]).cubicTo([5.25, 0.8], [5.25, 0.0], [5.75, 0.15], 8); hv.moveTo([5.77, 0.65]).lineTo([5.77, -0.1]).cubicTo([5.75, -0.45], [5.4, -0.45], [5.35, -0.25], 6)
    const k = 0.5, place = (u: number, v: number, w: number) => pt(W, c + (2.9 - u) * k, 3.45 + v * k, -RD + w)
    strokes(dark, hv.paths, { width: 0.17, depth: 0.09, place }); strokes(dark, th.paths, { width: 0.09, depth: 0.08, place })
  }

  // ---- the south stair block -------------------------------------------------------
  {
    const X: Rect[] = [], bands: XY[] = [[6.9, 8.85], [10.95, 12.8], [14.4, 16.25], [18.0, 19.85]], cs = [5.55, 8.9, 12.2], w = 1.75
    const G: XY[] = [[3.75, 5.85], [6.55, 8.65], [9.35, 11.45]], top = 20.62, SB = 6.2
    const wl = (p: Part, h0: number, h1: number, hs: Rect[]) => wall(p, SS, [[0, h0], [14.5, h0], [14.5, h1], [0, h1]], hs, REC)
    if (detail) {
      for (const [h0, h1] of bands) X.push([4.5, 13.3, h0, h1])
      wl(pale, SB, top, [[2.1, 2.95, 6.9, 19.9], ...X])
      pane(SS, [2.1, 2.95, 6.9, 19.9], -REC, { cols: 1, rows: 12 })
      for (const [h0, h1] of bands) {
        for (const c of cs) pane(SS, [c - w / 2, c + w / 2, h0, h1], -REC, { rows: 2 })
        const e = [4.5, ...cs.flatMap((c) => [c - w / 2, c + w / 2]), 13.3]
        for (let i = 0; i < e.length; i += 2) bx(pale, SS, e[i], e[i + 1], h0, h1, -REC, -0.12, 'ktb')
        bx(stone, SS, 4.38, 13.42, h0 - 0.12, h0 + 0.05, 0, 0.12); bx(stone, SS, 4.38, 13.42, h1, h1 + 0.1, 0, 0.08)
        for (const q of [4.38, 13.3]) bx(stone, SS, q, q + 0.12, h0, h1, 0, 0.08, 'ktb')
      }
      const gh: Rect[] = [[1.4, 2.7, 3.9, 5.35], ...G.map(([p, q]): Rect => [p, q, 1.05, 5.35])]
      wl(stone, BOT, SB, gh); pane(SS, gh[0], -REC, { rows: 2 })
      for (const [p, q] of G) { pane(SS, [p, q, 3.95, 5.35], -REC, { rows: 2 }); bx(stone, SS, p, q, 2.9, 3.95, -REC, 0.02, 'klr'); bx(dark, SS, p, q, 1.05, 2.9, -REC, -REC, 'klrtb') }
    } else {
      wl(pale, SB, top, []); wl(stone, BOT, SB, []); lowPane(SS, [2.1, 2.95, 6.9, 19.9])
      for (const [h0, h1] of bands) for (const c of cs) lowPane(SS, [c - w / 2, c + w / 2, h0, h1])
      for (const [p, q] of G) lowPane(SS, [p, q, 3.95, 5.35])
    }
    for (const [p, h0, h1] of [[pale, SB, top], [stone, BOT, SB]] as [Part, number, number][]) { plain(p, [-26, -23.55], [-26, -25.4], h0, h1); plain(p, [-11.5, -25.4], [-11.5, -23.6], h0, h1) }
    plain(pale, [-11.5, -23.6], [-12.15, -23.6], 18, top + 0.2)
    const c3: XY[] = [[-26, -23.6], [-26, -25.4], [-11.5, -25.4], [-11.5, -23.6]]
    ledge(stone, c3, 0.22, top, top + 0.2, dark); cap(dark, c3, [], top + 0.2)
    ledge(stone, [[-26, -25.4], [-11.5, -25.4]], 0.3, 6.0, 6.3)
    if (detail) { rod(dark, [-26.3, -23.85, 9.17], [-26.3, -23.85, 20.3], 0.1, 8); box(dark, -26.5, -26.12, -24.05, -23.6, 19.7, 20.4); rod(dark, [-26.3, -23.85, 6.4], [-26.3, -23.85, 8.86], 0.1, 8) }
  }

  // ---- the auditorium and the rear offices ------------------------------------------
  {
    const EV = 18.15, L = SA.F.L, BELT = 3.6, sl = Array.from({ length: 10 }, (_, i) => 2.6 + i * 2.6), rows: XY[] = [[4.6, 6.1], [7.6, 9.2], [11.0, 12.6], [14.1, 15.7]]
    const rw = Array.from({ length: 9 }, (_, i) => 29.6 + i * 2.2)
    const holes: Rect[] = [...sl.map((c): Rect => [c - 0.42, c + 0.42, 4.4, 15.6]), ...rows.map(([p, q]): Rect => [28.6, 48.3, p, q])]
    const R: XY[] = [A0, A1, [36.1, -11.7], [27.1, -12.2], [27.1, 5.9], [-12.0, 5.9]]
    if (detail) {
      wall(pale, SA, [[0, BELT], [L, BELT], [L, EV], [0, EV]], holes, 0.16)
      for (const c of sl) pane(SA, [c - 0.42, c + 0.42, 4.4, 15.6], -0.16, { cols: 1, rows: 7, bar: dark })
      for (const [p, q] of rows) {
        const e = [28.6, ...rw.flatMap((c) => [c - 0.65, c + 0.65]), 48.3]
        for (const c of rw) pane(SA, [c - 0.65, c + 0.65, p, q], -0.16)
        for (let i = 0; i < e.length; i += 2) bx(pale, SA, e[i], e[i + 1], p, q, -0.16, -0.05, 'ktb')
        bx(stone, SA, 28.5, 48.4, p - 0.12, p + 0.05, 0, 0.12); bx(stone, SA, 28.5, 48.4, q, q + 0.1, 0, 0.08)
      }
    } else {
      wall(pale, SA, [[0, BELT], [L, BELT], [L, EV], [0, EV]], [], 0)
      for (const c of sl) lowPane(SA, [c - 0.42, c + 0.42, 4.4, 15.6]); for (const [p, q] of rows) for (let i = 0; i < 9; i += 1) lowPane(SA, [rw[i] - 0.65, rw[i] + 0.65, p, q])
    }
    plain(stone, A0, A1, BOT, BELT)
    for (const [i, j] of [[1, 2], [2, 3], [3, 4]]) { plain(pale, R[i], R[j], BELT, EV); plain(stone, R[i], R[j], BOT, BELT) }
    plain(pale, [27.1, 5.9], [-12.0, 5.9], 16.5, EV)
    ledge(stone, [A0, A1, R[2], R[3]], 0.28, EV, 18.5, dark); ledge(stone, [A0, A1], 0.3, BELT, BELT + 0.28)
    // roof: hipped at the west end, a gable at the east; flat over the offices
    const P: V3 = [-6, -8.6, 21.6], Q: V3 = [27.1, -8.6, 21.6], ys = A0[1] + ((27.1 - A0[0]) * (A1[1] - A0[1])) / (A1[0] - A0[0])
    const a1: V3 = [A0[0], A0[1], 18.5], b1: V3 = [27.1, ys, 18.5], c1: V3 = [27.1, 5.9, 18.9], d1: V3 = [-12, 5.9, 18.9]
    poly(dark, [a1, b1, Q], [0, -1, 5]); poly(dark, [a1, Q, P], [0, -1, 5]); poly(dark, [c1, d1, P], [0, 1, 5]); poly(dark, [c1, P, Q], [0, 1, 5]); poly(dark, [d1, a1, P], [-1, 0, 5])
    poly(pale, [[27.1, ys, 18.05], b1, Q, c1, [27.1, 5.9, 18.05]], [1, 0, 0]); poly(pale, [[27.1, 5.9, EV], [-12, 5.9, EV], d1, c1], [0, 1, 0]); poly(pale, [[-12, 5.9, EV], [-12, -23.4, EV], [-12, -23.4, 18.5], d1], [-1, 0, 0])
    cap(dark, [[27.1, ys], A1, R[2], R[3]], [], 18.5)
    box(pale, 26, 29.6, -17.2, -12.5, 18.3, 22.1, 'bt'); prism(dark, [[25.85, -17.35], [29.75, -17.35], [29.75, -12.35], [25.85, -12.35]], 22.1, 22.28, { bottom: true })
    for (const [x, y] of [[18, -21.4], [23.4, -21.1], [28.1, -20.9], [31.2, -20.8], [34.2, -17.2]]) { const z = x < 27 ? 18.5 + ((y - ys) * 3.1) / (-8.6 - ys) - 0.12 : 18.5; pyramid(x, y, 0.75, z, 0.9) }
  }

  // ---- the north stair block and the wing on Burgplatz ---------------------------------
  {
    const c3 = [7.4, 9.9, 12.5, 15.0, 17.45, 19.95, 22.4, 24.8, 27.2, 29.55, 31.9, 34.15, 36.45, 38.85], r1: XY = [14.1, 15.5], r2: XY = [10.8, 12.65], r3: XY = [6.75, 9.05]
    const c2 = Array.from({ length: 21 }, (_, i) => 7.35 + i * 1.6), SX: Rect = [2.6, 3.95, 9.6, 19.6]
    const out: XY[] = [[0, BOT], [42.07, BOT], [42.07, 17.0], [11, 17.0], [11, 20.4], [0, 20.4]]
    const win3: Rect[] = [...c3.map((c): Rect => [c - 0.58, c + 0.58, ...r1]), ...c2.map((c): Rect => [c - 0.5, c + 0.5, ...r2]), ...c3.map((c): Rect => [c - 0.8, c + 0.8, ...r3])], doors = c3.map((c): Rect => [c - 0.82, c + 0.82, 1.0, 4.95])
    if (detail) {
      wall(stone, NN, out, [SX, ...win3, ...doors], 0.22)
      pane(NN, SX, -0.22, { cols: 2, rows: 8 })
      c3.forEach((c, i) => { pane(NN, win3[i], -0.22, { cols: 1 }); pane(NN, win3[c3.length + c2.length + i], -0.22, { hs: [8.2] }); pane(NN, doors[i], -0.22, { hs: [3.6], bar: dark, rim: 0.1 }) })
      for (const c of c2) pane(NN, [c - 0.5, c + 0.5, ...r2], -0.22, { cols: 1, hs: [12.05] })
      for (const [a0, a1, h0, h1] of win3) bx(stone, NN, a0 - 0.08, a1 + 0.08, h0 - 0.12, h0, 0, 0.1)
    } else { wall(stone, NN, out, [], 0); for (const r of [SX, ...win3, ...doors]) lowPane(NN, r) }
    plain(stone, [-22.1, 20.6], [-22.1, 18.7], BOT, 20.4); plain(stone, [-11.1, 18.8], [-11.1, 20.6], 16.7, 20.4); plain(stone, [-12.15, 18.8], [-11.1, 18.8], 16.7, 20.62)
    const t: XY[] = [[-11.1, 18.8], [-11.1, 20.6], [-22.1, 20.6], [-22.1, 18.8]]
    ledge(stone, t, 0.2, 20.4, 20.62, dark); cap(dark, t, [], 20.62)
    ledge(stone, [[19.6, 20.6], [-11.1, 20.6]], 0.22, 17.0, 17.22); fbox(stone, face([-11.1, 20.35], [19.6, 20.35]), 0, 30.7, 16.8, 17.22, 0, 0, 'klrtb'); cap(stone, [[-11.1, 20.35], [19.6, 20.35], [19.6, 20.6], [-11.1, 20.6]], [], 17.22)
    cap(dark, [[-12.1, 5.9], [19.6, 5.9], [19.6, 20.35], [-12.1, 20.35]], [], 16.8)
    box(pale, -1.1, 6.6, 8.8, 15.9, 16.8, 18.9, 'b'); box(pale, 13, 21, 2.9, 12.1, 16.7, 22.4, 'b')
    // the stone porch and the canopy over the terrace
    const posts = [6.1, 8.62, 11.17, 13.75, 16.25, 18.75]
    for (const c of posts) bx(stone, NN, c - 0.24, c + 0.24, 0.95, 5.05, 0, 0.36, 'kbt')
    bx(stone, NN, 5.72, 19.13, 5.05, 5.38, 0, 0.55)
    const CO = 2.6, cl = (d: number) => 3.55 + d * 0.12
    for (const [d, r] of [[0.75, 0.07], [CO - 0.05, 0.05]]) rod(dark, pt(NN, 5.9, cl(d) + 0.03, d), pt(NN, 39.9, cl(d) + 0.03, d), r, detail ? 6 : 4)
    const nr = detail ? 23 : 9
    for (let i = 0; i < nr; i++) {
      const s = 6 + (33.8 * i) / (nr - 1), q = (d: number, z: number, o: number) => pt(NN, s + o, cl(d) + z, d), t = 0.045, X: V3 = [1, 0, 0]
      for (const g of [-1, 1]) poly(dark, [q(0, -0.2, g * t), q(CO, 0, g * t), q(CO, 0.09, g * t), q(0, 0.09, g * t)], [g * X[0], 0, 0])
      poly(dark, [q(0, 0.09, -t), q(CO, 0.09, -t), q(CO, 0.09, t), q(0, 0.09, t)], [0, 0, 1]); poly(dark, [q(0, -0.2, -t), q(CO, 0, -t), q(CO, 0, t), q(0, -0.2, t)], [0, 0, -1]); poly(dark, [q(CO, 0, -t), q(CO, 0, t), q(CO, 0.09, t), q(CO, 0.09, -t)], [0, 1, 0])
      if (detail && i % 2) rod(dark, q(1.9, 0.05, 0), pt(NN, s, 5.45, 0), 0.02, 4)
    }
  }

  // ---- the terrace over the restaurant -------------------------------------------------
  {
    const x0 = -15, x1 = 19.97, xg = 2.5, y0 = 20.5, y1 = 23.6
    prism(stone, [[x0, y0], [xg, y0], [xg, y1], [x0, y1]], BOT, 0.6, { top: null })
    box(stone, x0 - 0.05, x1, y0, y1 + 0.17, 0.6, 0.98, 's')
    const G: Side = { F: face([xg, y1 - 0.15], [xg - 1, y1 - 0.15]), g: -1 }, gl = x1 - xg
    if (detail) pane(G, [0, gl, BOT, 0.6], 0, { cols: 9, hs: [-1.0], bar: dark, rim: 0.12 }); else bx(win, G, 0, gl, BOT, 0.6, 0, 0, 'klrtb')
    const y = y1 + 0.02, n = detail ? 117 : 9
    box(dark, x0, x1, y - 0.03, y + 0.03, 1.9, 1.97); if (detail) box(dark, x0, x1, y - 0.02, y + 0.02, 1.08, 1.12)
    for (let i = 0; i <= n; i++) { const x = x0 + 0.03 + ((x1 - x0 - 0.2) * i) / n, r = detail ? (i % 9 ? 0.013 : 0.03) : 0.035; box(dark, x - r, x + r, y - r, y + r, 0.95, 1.9, 'tb') }
    rod(dark, [x0 + 0.02, y, 1.935], [x0 + 0.02, 20.6, 1.935], 0.035, 4); if (detail) for (let i = 1; i < 10; i++) box(dark, x0, x0 + 0.026, 20.6 + i * 0.3, 20.626 + i * 0.3, 0.95, 1.92, 'tb')
  }

  // ---- the adult education centre: the wing and its glass hall ----------------------------
  {
    const V: XY[] = [[19.55, 1.9], [44.9, 1.9], [44.9, 20.5], [19.55, 20.5]], I = offset(V, -0.4)
    V.forEach((a, i) => { const b = V[(i + 1) % 4]; if (i < 3) plain(stone, a, b, BOT, 22.55); else { plain(stone, a, b, BOT, 16); plain(pale, a, b, 16, 22.55) } }); band(stone, V, 0, 0.12, 22.55, 22.8, { top: null }); cap(stone, offset(V, 0.12), [I], 22.8)
    ;[...I].reverse().forEach((a, i, r) => plain(stone, a, r[(i + 1) % 4], 21.0, 22.8)); cap(dark, I, [], 21.0)
    box(stone, 37.7, 38.2, 2.2, 20.2, 21, 22.6, 'bns')
    const y1 = 26.75, x0 = 19.97, x1 = 39.12, top = 21.05
    const n: Side = { F: face([x1, y1], [x0, y1]), g: 1 }, w: Side = { F: face([x0, y1], [x0, 20.45]), g: 1 }, e: Side = { F: face([x1, 20.45], [x1, y1]), g: 1 }
    const rail = [...Array.from({ length: detail ? 13 : 7 }, (_, i) => 18.93 - 1.707 * (detail ? 12 - i : 12 - 2 * i)), top], rows = rail.length - 1, r = detail ? 0.045 : 0.09, t = 0.07
    for (const [D, cols] of [[n, 6], [w, 2], [e, 2]] as [Side, number][]) {
      const L = D.F.L
      bx(win, D, 0, L, BOT, top, 0, 0, 'klrtb')
      for (let i = 0; i <= rows; i++) bx(dark, D, -t, L + (D === n ? t : 0), rail[i] - r, i === rows ? top : rail[i] + r, 0, t, D === n ? 'k' : i === rows ? 'kt' : 'k')
      for (let i = 0; i <= cols; i++) { const s = (L * i) / cols, k = i === 0 ? [0, 2 * r] : i === cols ? [L - (D === n ? 2 * r : 0.3), L] : [s - r, s + r]; bx(dark, D, k[0], k[1], BOT, top, 0, t, 'ktb') }
    }
    box(win, x0, x1, 20.45, y1, BOT, top, 'nsewb')
    for (let i = 0; i <= 6; i++) { const x = x0 + ((x1 - x0) * i) / 6, s0 = Math.max(x0 - t, x - 0.08), s1 = Math.min(x1 + t, x + 0.08); box(dark, i ? s0 : x0 - t, i < 6 ? s1 : x1 + t, 20.45, y1 + t, top, top + 0.12, 'b') }
    for (let i = detail ? 0 : 3; i <= 3; i++) { const y = 20.55 + ((y1 - 20.55) * i) / 3; box(dark, x0, x1, y - 0.07, y + 0.07, top, top + 0.1, 'bew') }
    // the concrete frame round the hall's door
    if (detail) { box(stone, 26.5, 26.85, y1, 28.2, BOT, -1.45, 'bst'); box(stone, 28.95, 29.3, y1, 28.2, BOT, -1.45, 'bst'); box(stone, 26.5, 29.3, y1, 28.2, -1.45, -1.1, 's') } else box(stone, 26.5, 29.3, y1, 28.2, BOT, -1.1, 'bs')
  }

  // ---- materials and night -----------------------------------------------------------
  // At night the entrance recess is bright under its star of tubes; the fronts are not floodlit
  // (the red light of 22 June 2020 was a one-day action).
  const fW = (p: V3): [number, number, number] => { const x = p[0] - W.F.a[0], y = p[1] - W.F.a[1]; return [(x * W.F.t[0] + y * W.F.t[1]) * W.g, p[2] + Z0, x * W.F.N[0] + y * W.F.N[1]] }
  const flood = (p: V3) => {
    const [s, h, d] = fW(p)
    if (s < 16.9 || s > 25.6 || h < 0.9 || h > 10 || d < -3.4 || d > -0.05) return 0
    return h < 4.4 ? 1 : 0.2
  }
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: stone, material: { ...finish('lichtburg-travertine', 0xbab0a0), floodlight: flood } },
    { part: pale, material: { ...finish('lichtburg-plaster', 0xddd4c1), floodlight: flood } },
    { part: dark, material: finish('lichtburg-dark-metal', 0x686c70) },
    { part: win, material: PALETTE.window },
    { part: neon, material: finish('neon-lichtburg-white', 0xe6e2d2) },
    { part: violet, material: finish('neon-lichtburg-violet', 0xc795f4) },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= Z0
  return parts
}

for (const [detail, file, maxT, maxB] of [[false, 'essen-lichtburg.glb', 6500, 250_000], [true, 'essen-lichtburg.detail.glb', 40_000, 1_500_000]] as [boolean, string, number, number][]) {
  const parts = build(detail), extras = { title: 'Lichtburg, Essen', license: 'CC0-1.0' }
  const glb = writeGlb('essen-lichtburg', parts, extras), n = parts.reduce((s, p) => s + p.part.triangles, 0)
  const added = closeUp(parts, roomFor(n, maxT, glb.length, maxB))
  const out = writeGlb('essen-lichtburg', parts, extras)
  writeFileSync(new URL(`../models/${file}`, import.meta.url), out)
  console.log(file, n, '+', added, 'triangles', out.length, 'bytes')
}
