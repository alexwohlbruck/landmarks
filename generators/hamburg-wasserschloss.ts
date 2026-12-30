/**
 * Wasserschloss, Hamburg Speicherstadt (1905-1907, once the workshop and
 * lodging of the warehouses' hydraulic winch keepers, now a tea house and
 * restaurant): original procedural geometry, CC0-1.0.
 * bun generators/hamburg-wasserschloss.ts
 * Writes models/hamburg-wasserschloss.glb (Low: windows as panels on plain
 * walls) and models/hamburg-wasserschloss.detail.glb (High: recessed windows
 * with their glazing bars, the striped brickwork, sills, railings, gutters).
 *
 * Model frame: x along the island towards ENE (bearing 61.7), y NNW, z up,
 * metres; anchor 10.0001728 E, 53.5455832 N. Heights below are over the quay.
 *
 * What makes it the Wasserschloss, and how each is drawn
 * 1. The postcard view from Poggenmuehlenbruecke, over the island's ENE tip:
 *    the tall house behind the low gabled annex, both rising from the quay
 *    walls between two fleets.
 * 2. A steep slate hip roof with four copper cushion dormers, an iron
 *    cresting and three brick chimneys with a rendered band.
 * 3. The corner turret to the north: a chamfered corner that goes on over the
 *    eaves as an octagon with a clock, round windows and a copper cone.
 * 4. Brown and green glazed brick in stripes, a white rendered band under the
 *    eaves, pointed windows in brick arches, blind panels between them.
 * 5. The entrance front to the square (WSW): two portals under granite
 *    arches, on their pier a corbelled bay that ends in a copper lantern.
 * 6. NNW: the oriel with its dark ogee dome, the arch over the slanting quay
 *    and the granite corbels that carry the turret's corner.
 * 7. The annex, which belongs to the house (one outline in OSM, one roof up
 *    to its wall): gabled brick, a shed with a pent roof, the restaurant's
 *    terrace on the tip with an iron vent pipe and a stair to the water.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: the outline and its height, the
 *   quay lines, the stair at the NW corner (way/1529322602).
 * - City orthophoto (DOP 2024, dl-de/by-2-0): roofs, terrace, chimneys.
 * - The Commons photos named in the catalog. Six of them were solved together
 *   as cameras (residuals under 6 px): eaves 12.1, white band from 10.63,
 *   crest 19.0, turret eave 14.2, tip 19.6, annex eave 5.15 and ridge 6.65,
 *   and the place of nearly every window are measured in them.
 * Estimated: the depth of reveals and projections, the backs of the dormers,
 * the ground floor behind the trees on the WSW front, the SSE wall's lowest
 * courses. The stripes are coarser than the real ones (24 cm for about 15).
 * Six materials only: the granite (corbels, belts, portal arches, pier) shares
 * the annex brick's red, the green doors and glazed sills the slate's grey.
 * Left out: skylights, snow guards, the terrace's small balcony bulge, blind
 * niches in the bastion, signs' lettering, tables and planting.
 *
 * Ground: the quay stands LIFT = 4 m over y = 0. The map draws the ground
 * about 0.5 m high at the entrance and 3.7 m at the tip, where the real quay
 * is level. At 4 m the terrace stays clear of the hump and the quay walls
 * show as they do from the water; the stair at the tip is under the drawn
 * ground there. The square before the doors is too low in the map for them:
 * its first metre is drawn as a landing with a railing, an addition (it stops short of the mapped chestnut at x -15.7, y 3.5), reached
 * by the real NW stair, which here runs down to the drawn ground.
 *
 * Night: uplights at the foot of the walls and on the first-floor ledges, as
 * in the photos of 2014, 2015 and 2025; the copper is the brightest, the
 * quay stays dark. In those photos mostly the ground-floor windows are lit;
 * here all glow, since the material is shared.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
/** A point on a wall: s along it (left to right seen from outside), h up. */
type SH = [number, number]

/** The quay above y = 0, the lowest drawn ground (see Ground in the header). */
const LIFT = 4

// ===== Plan (model frame, metres; heights H above the quay) ==================
const SE: XY = [-2.83, -6.98], SW: XY = [-14.17, -6.66], NW: XY = [-14.1, 6.35]
const T2: XY = [-2.83, 5.0], T3: XY = [-3.5, 5.95] // the corner turret's chamfer
const TC: XY = [-4.3, 4.45] // the turret's axis
/** The turret's irregular octagon; its first three faces are the ENE front, the chamfer and the NNW front. */
const TURRET: XY[] = [[-2.83, 3.6], T2, T3, [-4.95, 6.005], [-5.77, 5.3], [-5.77, 3.9], [-5.1, 2.95], [-3.65, 2.895]]
/** The quay's NNW edge: past the annex, under the house's overhang, along the house. */
const QN: XY[] = [[24.5, -1.45], [12.1, 1.48], [-2.83, 4.98], [-9.3, 6.169], NW]
const BAY = { y: -0.155, w: 2.93, f: 1.12, d: 1.0 } // the WSW bay: centre, width at the wall, front width, projection

const EAVE = 12.1, BAND = 10.63, RIDGE = 19.0

function build(detail: boolean) {
  const brick = new Part(), red = new Part(), render = new Part(), slate = new Part(), copper = new Part(), win = new Part()
  const N = detail ? 4 : 2 // segments a side of an arch
  const R = detail ? 0.22 : 0.14 // depth of the window reveals

  // ===== Solids ===============================================================
  /** A convex planar polygon, its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const p = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < p.length - 1; i++) {
      const [a, b, c] = [p[0], p[i], p[i + 1]], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
      if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) > 1e-6) part.tri(a, b, c)
    }
  }
  const at = (r: XY[], h: number): V3[] => r.map(([x, y]): V3 => [x, y, h])
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const ngon = (cx: number, cy: number, r: number, n: number, ph = 0): XY[] =>
    Array.from({ length: n }, (_, i): XY => [cx + r * Math.cos(ph + (2 * Math.PI * i) / n), cy + r * Math.sin(ph + (2 * Math.PI * i) / n)])
  const grow = (r: XY[], c: XY, k: number): XY[] => r.map(([x, y]): XY => [c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k])
  /** A closed prism over a convex counter-clockwise ring. */
  function prism(part: Part, ring: XY[], h0: number, h1: number, top: Part | null = part, bottom = false) {
    part.loft([at(ring, h0), at(ring, h1)])
    if (top) poly(top, at(ring, h1), [0, 0, 1])
    if (bottom) poly(part, at(ring, h0), [0, 0, -1])
  }
  /** A stack of rings, closed on top and, if asked, underneath. */
  function stack(part: Part, rings: V3[][], bottom = false) {
    part.loft(rings)
    poly(part, rings[rings.length - 1], [0, 0, 1])
    if (bottom) poly(part, rings[0], [0, 0, -1])
  }
  /** A finial: a spike with a ball on it. */
  function finial(part: Part, x: number, y: number, h: number, H: number, r: number) {
    const n = detail ? 8 : 5, b = h + H * 0.62
    const prof: [number, number][] = detail ? [[r * 0.55, h], [r * 0.3, b - r], [r * 0.95, b - r * 0.5], [r * 0.95, b + r * 0.5], [r * 0.25, b + r], [0.012, h + H]] : [[r * 0.6, h], [r * 0.6, b], [0.02, h + H]]
    stack(part, prof.map(([q, z]) => at(ngon(x, y, q, n), z)))
  }
  /** A square bar between two points, closed all round. */
  function bar(part: Part, a: V3, b: V3, t: number) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), flat = Math.hypot(d[0], d[1])
    const s: V3 = flat < 1e-6 ? [1, 0, 0] : [d[1] / flat, -d[0] / flat, 0]
    const u: V3 = [(s[1] * d[2] - s[2] * d[1]) / l, (s[2] * d[0] - s[0] * d[2]) / l, (s[0] * d[1] - s[1] * d[0]) / l]
    const c = (p: V3): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]): V3 => [0, 1, 2].map((k) => p[k] + (s[k] * i + u[k] * j) * t / 2) as V3)
    const A = c(a), B = c(b), dir = (i: number): V3 => [0, 1, 2].map((k) => A[i][k] + A[(i + 1) % 4][k] - 2 * a[k]) as V3
    for (let i = 0; i < 4; i++) poly(part, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], dir(i))
    poly(part, A, [-d[0], -d[1], -d[2]]); poly(part, B, d as V3)
  }

  // ===== Walls with real openings ==============================================
  /** The head of an opening from its left springing to its right: a two-centred arch of width w and rise r, or flat. */
  function head(s: number, w: number, spring: number, r: number, n = N, blunt = false): SH[] {
    if (r <= 0) return [[s - w / 2, spring], [s + w / 2, spring]]
    const a = w / 2, half: SH[] = []
    // `blunt`: a depressed arch with a slight point. Otherwise low: one arc, tall: two arcs meeting in a point.
    if (blunt) {
      const m = n + 1, h = Array.from({ length: m + 1 }, (_, i): SH => { const t = (Math.PI / 2) * (i / m), x = Math.cos(t); return [a * x, r * (0.6 * Math.sin(t) + 0.4 * (1 - x))] })
      return [...h.map(([x, y]): SH => [s - x, spring + y]), ...h.slice(0, m).reverse().map(([x, y]): SH => [s + x, spring + y])]
    }
    if (r < a) {
      const q = (a * a + r * r) / (2 * r), t0 = Math.asin(a / q), m = 2 * n
      return Array.from({ length: m + 1 }, (_, i): SH => { const t = -t0 + (2 * t0 * i) / m; return [s + q * Math.sin(t), spring + r - q + q * Math.cos(t)] })
    }
    const q = (r * r + a * a) / (2 * a), t1 = Math.asin(Math.min(1, r / q))
    for (let i = 0; i <= n; i++) { const t = (t1 * i) / n; half.push([a - q + q * Math.cos(t), q * Math.sin(t)]) }
    const flatter = 0.3 // the upper arcs are nearly straight, as on a Tudor arch
    for (let i = 1; i < n; i++) { const u = i / n; half[i] = [half[i][0] * (1 - flatter) + a * (1 - u) * flatter, half[i][1] * (1 - flatter) + r * u * flatter] }
    half[n] = [0, r]
    return [...half.map(([x, y]): SH => [s - x, spring + y]), ...half.slice(0, n).reverse().map(([x, y]): SH => [s + x, spring + y])]
  }
  /** `cut`: a doorway or arch that is a real opening in the low model too, where windows are panels on the wall. */
  type Open = { sill: number; top: SH[]; cut?: boolean }
  const slot = (s: number, w: number, sill: number, spring: number, r = 0, n = N): Open => ({ sill, top: head(s, w, spring, r, n) })
  const cut = (q: Open): Open => ({ ...q, cut: true })
  const yAt = (line: SH[], s: number, left: boolean) => {
    for (let i = 0; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]]
      if (b[0] - a[0] < 1e-6) continue
      if (left ? s >= a[0] - 1e-6 && s < b[0] - 1e-6 : s > a[0] + 1e-6 && s <= b[0] + 1e-6) return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
    }
    return line[left ? 0 : line.length - 1][1]
  }

  /** A wall's frame: a to b runs left to right seen from outside, d is out of the wall. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const out: V3 = [o[0], o[1], 0]
    const dir = (ds: number, dh: number, dd = 0): V3 => [t[0] * ds + o[0] * dd, t[1] * ds + o[1] * dd, dh]
    const flat = (part: Part, q: SH[], d: number) => poly(part, q.map(([s, h]) => P(s, h, d)), out)
    /**
     * The wall itself, cut round its openings. It is built in upright strips
     * whose vertices are shared with the strips beside them, so no seam opens.
     */
    function wall(zones: [number, number, Part][], all: Open[] = [], top?: SH[]) {
      const opens = detail ? all : all.filter((q) => q.cut)
      const cap: SH[] = top ?? [[0, zones[zones.length - 1][1]], [L, zones[zones.length - 1][1]]]
      const xs = [0, L, ...cap.map((p) => p[0])], cuts = zones.slice(1).map((z) => z[0])
      for (const line of [cap, ...opens.map((q) => q.top)]) line.forEach((p, i) => {
        xs.push(p[0])
        const q = line[i + 1]
        if (q) for (const z of cuts) if ((p[1] - z) * (q[1] - z) < -1e-9) xs.push(p[0] + ((q[0] - p[0]) * (z - p[1])) / (q[1] - p[1]))
      })
      const X = xs.filter((x) => x > -1e-6 && x < L + 1e-6).sort((p, q) => p - q).filter((x, i, l) => !i || x - l[i - 1] > 1e-4)
      const cells: { i: number; l: [number, number]; r: [number, number]; part: Part }[] = [], V = X.map(() => [] as number[])
      for (let i = 0; i < X.length - 1; i++) {
        const m = (X[i] + X[i + 1]) / 2
        const here = opens.filter((q) => q.top[0][0] < m && q.top[q.top.length - 1][0] > m).sort((p, q) => p.sill - q.sill)
        let lo: [number, number] = [zones[0][0], zones[0][0]]
        const spans: [[number, number], [number, number]][] = []
        for (const q of here) { spans.push([lo, [q.sill, q.sill]]); lo = [yAt(q.top, X[i], true), yAt(q.top, X[i + 1], false)] }
        spans.push([lo, [yAt(cap, X[i], true), yAt(cap, X[i + 1], false)]])
        for (const [p, q] of spans) for (const [z0, z1, part] of zones) {
          const l: [number, number] = [Math.max(p[0], z0), Math.min(q[0], z1)], r: [number, number] = [Math.max(p[1], z0), Math.min(q[1], z1)]
          l[1] = Math.max(l[1], l[0]); r[1] = Math.max(r[1], r[0])
          if (l[1] - l[0] < 1e-4 && r[1] - r[0] < 1e-4) continue
          cells.push({ i, l, r, part }); V[i].push(...l); V[i + 1].push(...r)
        }
      }
      const chain = (i: number, [p, q]: [number, number]) => {
        const c = V[i].filter((h) => h >= p - 1e-5 && h <= q + 1e-5).sort((u, v) => u - v)
        return c.filter((h, k) => !k || h - c[k - 1] > 1e-4).map((h) => P(X[i], h))
      }
      for (const { i, l, r, part } of cells) {
        const A = chain(i, l), B = chain(i + 1, r)
        let p = 0, q = 0
        while (p < A.length - 1 || q < B.length - 1) {
          if (q >= B.length - 1 || (p < A.length - 1 && A[p + 1][2] <= B[q + 1][2])) { poly(part, [A[p], B[q], A[p + 1]], out); p++ } else { poly(part, [A[p], B[q], B[q + 1]], out); q++ }
        }
      }
    }
    /** An opening's outline, counter-clockwise from its lower left. */
    const outline = (q: Open): SH[] => [[q.top[0][0], q.sill], [q.top[q.top.length - 1][0], q.sill], ...[...q.top].reverse()]
    /** The four sides of an opening from the wall back to `depth`; `floor` false leaves out the sill. */
    function reveal(part: Part, q: Open, depth: number, floor = true, from = 0) {
      const o = outline(q)
      o.forEach((p, i) => {
        const r = o[(i + 1) % o.length]
        if ((i === 0 && !floor) || Math.hypot(r[0] - p[0], r[1] - p[1]) < 1e-4) return
        poly(part, [P(p[0], p[1], from), P(r[0], r[1], from), P(r[0], r[1], -depth), P(p[0], p[1], -depth)], dir(-(r[1] - p[1]), r[0] - p[0]))
      })
    }
    /** A box standing on the wall, closed on every side that shows. */
    function block(part: Part, s0: number, s1: number, h0: number, h1: number, d: number, from = 0) {
      poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], out)
      poly(part, [P(s0, h0, from), P(s0, h0, d), P(s0, h1, d), P(s0, h1, from)], dir(-1, 0))
      poly(part, [P(s1, h0, from), P(s1, h0, d), P(s1, h1, d), P(s1, h1, from)], dir(1, 0))
      poly(part, [P(s0, h1, from), P(s1, h1, from), P(s1, h1, d), P(s0, h1, d)], [0, 0, 1])
      poly(part, [P(s0, h0, from), P(s1, h0, from), P(s1, h0, d), P(s0, h0, d)], [0, 0, -1])
    }
    /** A sloping sill under a window. */
    function sill(part: Part, s: number, w: number, h: number, drop = 0.24) {
      const [p, q, d] = [s - w / 2, s + w / 2, 0.1]
      poly(part, [P(p, h - drop, d), P(q, h - drop, d), P(q, h, 0), P(p, h, 0)], dir(0, d, drop))
      poly(part, [P(p, h - drop, 0), P(q, h - drop, 0), P(q, h - drop, d), P(p, h - drop, d)], [0, 0, -1])
      poly(part, [P(p, h - drop, 0), P(p, h - drop, d), P(p, h, 0)], dir(-1, 0)); poly(part, [P(q, h - drop, 0), P(q, h - drop, d), P(q, h, 0)], dir(1, 0))
    }
    /** The brick arch round an opening's head, a band t wide standing d proud. */
    function hood(part: Part, s: number, w: number, spring: number, r: number, t = 0.19, d = 0.08, blunt = false) {
      const i = head(s, w, spring, r, N, blunt), o = head(s, w + 2 * t, spring, r + t * 1.05, N, blunt)
      if (!detail && w < 2) { if (spring + r > BAND) flat(part, [...o].reverse(), 0.06); return }
      for (let k = 0; k < i.length - 1; k++) {
        poly(part, [i[k], i[k + 1], o[k + 1], o[k]].map(([x, h]) => P(x, h, d)), out)
        const nrm = dir(-(o[k + 1][1] - o[k][1]), o[k + 1][0] - o[k][0])
        poly(part, [P(...o[k], 0), P(...o[k + 1], 0), P(...o[k + 1], d), P(...o[k], d)], nrm)
        poly(part, [P(...i[k], 0), P(...i[k + 1], 0), P(...i[k + 1], d), P(...i[k], d)], [-nrm[0], -nrm[1], -nrm[2]])
      }
      for (const k of [0, i.length - 1]) poly(part, [P(...i[k], 0), P(...i[k], d), P(...o[k], d), P(...o[k], 0)], [0, 0, -1])
    }
    /**
     * What stands in an opening: reveals, the glass and its white frame, with
     * `mull` mullions and transoms at the heights `tran`; `open` stops the
     * mullions at the first transom, under a one-light head.
     */
    function glaze(q: Open, mull = 1, tran: number[] = [], jamb: Part = brick, f = 0.1, depth = R, open = false) {
      if (detail || q.cut) reveal(jamb, q, depth)
      const o = outline(q)
      if (detail) flat(win, o, -depth)
      const s0 = q.top[0][0], s1 = q.top[q.top.length - 1][0], c = (s0 + s1) / 2, hTop = Math.max(...q.top.map((p) => p[1]))
      const ks = (s1 - s0 - 2 * f) / (s1 - s0), hm = (q.sill + hTop) / 2, kh = (hTop - q.sill - 2 * f) / (hTop - q.sill)
      const inn = o.map(([s, h]): SH => [c + (s - c) * ks, hm + (h - hm) * kh]), d = 0.06 - depth
      if (!detail) {
        flat(render, o, 0.12); flat(win, inn, 0.18)
        // The panels' edges, so none is seen from behind past a near corner.
        if (L < 3 || s1 > L - 1) for (const [part, l, d0, d1] of [[render, o, 0, 0.12], [win, inn, 0.12, 0.18]] as [Part, SH[], number, number][]) l.forEach((p, k) => {
          const q = l[(k + 1) % l.length]
          if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 1e-4) poly(part, [P(...p, d0), P(...q, d0), P(...q, d1), P(...p, d1)], dir(q[1] - p[1], p[0] - q[0]))
        })
        if (s1 - s0 > 1.1) flat(render, [[c - 0.05, inn[0][1]], [c + 0.05, inn[0][1]], [c + 0.05, hTop - 0.12], [c - 0.05, hTop - 0.12]], 0.24)
        return
      }
      o.forEach((p, i) => { const k = (i + 1) % o.length; if (Math.hypot(o[k][0] - p[0], o[k][1] - p[1]) > 1e-4) flat(render, [p, o[k], inn[k], inn[i]], d) })
      const hTopIn = (s: number) => yAt(inn.slice(2).reverse(), s, true)
      for (let k = 1; k <= mull; k++) {
        const x = s0 + f + ((s1 - s0 - 2 * f) * k) / (mull + 1), b = f > 0.09 ? 0.05 : 0.035
        flat(render, [[x - b, inn[0][1]], [x + b, inn[0][1]], [x + b, open ? tran[0] : hTopIn(x + b)], [x - b, open ? tran[0] : hTopIn(x - b)]], d)
      }
      for (const h of tran) flat(render, [[inn[0][0], h - 0.04], [inn[1][0], h - 0.04], [inn[1][0], h + 0.04], [inn[0][0], h + 0.04]], d)
    }
    /** A blind panel: rendered, set back in the brickwork. */
    const blind = (q: Open, part: Part = render, depth = 0.09, jamb: Part = brick) => { if (!detail) return flat(part, outline(q), L < 3 ? 0.06 : 0.12); reveal(jamb, q, depth); flat(part, outline(q), -depth) }
    /** A round window or dial standing on the wall as stepped discs. */
    function disc(part: Part, s: number, h: number, r: number, d: number, from = 0) {
      const n = detail ? 16 : 8, c = Array.from({ length: n }, (_, i): SH => [s + r * Math.cos((2 * Math.PI * i) / n), h + r * Math.sin((2 * Math.PI * i) / n)])
      flat(part, c, d)
      c.forEach((p, i) => { const q = c[(i + 1) % n]; poly(part, [P(...p, from), P(...q, from), P(...q, d), P(...p, d)], dir(q[1] - p[1], -(q[0] - p[0]))) })
    }
    return { L, P, out, dir, flat, wall, reveal, block, sill, hood, glaze, blind, disc, outline }
  }
  type Face = ReturnType<typeof face>
  /** A pointed window: its opening, for a window of width w from the sill to the apex. */
  const lancet = (s: number, w: number, sill: number, apex: number, k = 1.12): Open => slot(s, w, sill, apex - (w / 2) * k, (w / 2) * k)
  const springOf = (w: number, apex: number, k = 1.12) => apex - (w / 2) * k

  /** The glazed courses of the brickwork: thin redder bands, stopped at the openings. */
  function courses(f: Face, h0: number, h1: number, opens: Open[], from = 0.07, to = f.L - 0.07) {
    if (!detail) return
    for (let h = h0; h < h1 - 0.1; h += 0.24) {
      let free: [number, number][] = [[from, to]]
      for (const q of opens) {
        let l = q.top[0][0], r = q.top[q.top.length - 1][0]
        const hi = Math.max(...q.top.map((p) => p[1])), arched = q.top.length > 2
        if (h > hi + (arched ? 0.21 : 0.02) || h + 0.1 < q.sill - 0.26) continue
        // Clear of the reveal, of the sill, and of the brick arch, whose curve the ends follow.
        const m = h < q.sill ? 0.09 : arched && h + 0.1 > q.top[0][1] ? 0.21 : 0.08
        const g = h - 0.16
        if (arched && g > q.top[0][1]) for (let k = 0; k < q.top.length - 1; k++) {
          const [u, v] = [q.top[k], q.top[k + 1]], x = u[0] + ((v[0] - u[0]) * (g - u[1])) / (v[1] - u[1] || 1)
          if (u[1] <= g && v[1] > g) l = x
          if (u[1] > g && v[1] <= g) r = x
        }
        free = free.flatMap(([a, b]): [number, number][] => [[a, Math.min(b, l - m)], [Math.max(a, r + m), b]]).filter(([a, b]) => b - a > 0.1)
      }
      for (const [a, b] of free) f.block(red, a, b, h, h + 0.1, 0.06)
    }
  }

  // ===== The house: ENE front, turret chamfer, NNW, WSW and SSE fronts =========
  const fE = face(SE, T2), fT = face(T2, T3), fN = face(T3, NW), fW = face(NW, SW), fS = face(SW, SE)
  const body = (h0: number, h1 = EAVE): [number, number, Part][] => [[h0, BAND, brick], [BAND, h1, render]]
  const W2 = { sill: 8.95, apex: 11.0 }, W1 = { sill: 5.45, apex: 7.62 }

  { // ENE front, over the annex.
    const s2 = [2.04, 3.97, 5.53, 7.44, 9.03], o2 = s2.map((s) => lancet(s, 1.13, W2.sill, W2.apex))
    const s1 = [2.0, 3.97, 5.46, 7.5, 8.98], o1 = s1.map((s) => lancet(s, 1.18, W1.sill, W1.apex))
    const bl = [1.0, 2.97, 6.48, 9.97].map((s) => slot(s, 0.36, 8.95, 10.42, detail ? 0.08 : 0, 1))
    const w0 = slot(2.02, 1.18, 7.85, 8.68)
    const col = [lancet(11.24, 0.74, 10.58, 11.0), slot(11.24, 0.74, 9.47, 10.2), slot(11.24, 0.74, 7.0, 9.27), slot(11.24, 0.74, 6.02, 6.74), slot(11.24, 0.74, 5.0, 5.8)]
    const all = [...o2, ...o1, ...bl, w0, ...col]
    fE.wall(body(4.9), all)
    // The turret's stage over the eaves.
    face([-2.83, 3.6], T2).wall([[EAVE, 13.9, render]])
    for (const [k, o] of o2.entries()) { fE.glaze(o, 1, [10.21], brick, 0.1, R, true); fE.hood(brick, s2[k], 1.13, springOf(1.13, W2.apex), 0.63); fE.sill(slate, s2[k], 1.2, W2.sill, 0.22) }
    for (const o of o1) fE.glaze(o, 1, [6.75])
    for (const o of bl) fE.blind(o)
    fE.blind(w0)
    fE.glaze(col[0], 0); fE.blind(col[1]); fE.glaze(col[2], 0, detail ? [8.75, 7.95] : []); fE.blind(col[3]); fE.glaze(col[4], 0)
    fE.hood(brick, 11.24, 0.74, springOf(0.74, 11.0), 0.41, 0.14)
    // The two relieving arches over the paired first-floor windows, their tympana rendered.
    for (const [a, b] of [[3.97, 5.46], [7.5, 8.98]]) {
      const c = (a + b) / 2, big = head(c, 2.72, 7.12, 0.96, N + 2), h = head(a, 1.4, springOf(1.18, W1.apex), 0.78), g = head(b, 1.4, springOf(1.18, W1.apex), 0.78)
      for (const s of [a, b]) fE.hood(brick, s, 1.18, springOf(1.18, W1.apex), 0.66, 0.11)
      fE.hood(brick, c, 2.72, 7.12, 0.96, 0.17, 0.1)
      const xs = [...big, ...h, ...g].map((p) => p[0]).concat(c).filter((x) => x > a && x < b).sort((p, q) => p - q)
      const lo = (x: number) => Math.max(x < h[h.length - 1][0] ? yAt(h, x, true) : 0, x > g[0][0] ? yAt(g, x, true) : 0, 6.9)
      for (let i = 0; i < xs.length - 1; i++) if (xs[i + 1] - xs[i] > 0.01) fE.flat(render, [[xs[i], lo(xs[i])], [xs[i + 1], lo(xs[i + 1])], [xs[i + 1], yAt(big, xs[i + 1], false)], [xs[i], yAt(big, xs[i], true)]], 0.04)
    }
    courses(fE, 5.2, 10.5, [...all, slot(4.72, 3.1, 6.9, 8.2), slot(8.24, 3.1, 6.9, 8.2)], 0.22)
  }

  { // The chamfer of the corner turret.
    const m = fT.L / 2, o = [lancet(m, 0.46, 10.5, 11.0), slot(m, 0.46, 9.47, 10.03), slot(m, 0.46, 7.05, 9.23), slot(m, 0.46, 6.03, 6.76), slot(m, 0.46, 4.03, 5.81)]
    fT.wall([[1.9, BAND, brick], [BAND, 13.9, render]], o)
    fT.glaze(o[0], 0); fT.blind(o[1]); fT.glaze(o[2], 0, detail ? [8.75] : []); fT.blind(o[3]); fT.glaze(o[4], 0, detail ? [5.3] : [])
    fT.hood(brick, m, 0.46, springOf(0.46, 11.0), 0.26, 0.12)
    fT.sill(slate, m, 0.6, 4.03, 0.35)
    courses(fT, 2.1, 10.5, o)
  }

  const NS = (x: number) => (-3.5 - x) / ((3.5 - 14.1) / -fN.L) // s on the NNW front of a model x
  { // NNW front: few windows, a row of narrow blind panels, and the arch over the quay.
    const sm = NS(-7.28), w2 = lancet(sm, 1.2, 8.8, W2.apex), w1 = lancet(sm, 1.2, 5.25, 7.5)
    const pair = [NS(-6.65), NS(-7.86)].map((s) => lancet(s, 1.0, 2.68, 3.78, 1.12))
    const bl = [2.75, 3.27, 5.6, 6.08, 6.58, 7.04, 7.69, 8.26, 8.77, 9.3, 9.84, 10.38].map((s) => slot(NS(-2.83 - s), 0.36, 8.87, 10.42))
    const ba = lancet(0.95, 0.78, 8.84, 11.0)
    const corbel: Open = { cut: true, sill: -1, top: [[0, 1.9], [2, 1.9]] }
    const a0 = NS(-5.5), a1 = NS(-9.1), arch: Open = { cut: true, sill: -1, top: head((a0 + a1) / 2, a1 - a0, 1.02, 0.62, N + 1) }
    const all = [w2, w1, ...pair, ...bl, ba, corbel, arch]
    fN.wall(body(0), all)
    fN.glaze(w2, 1, [10.13], brick, 0.1, R, true); fN.hood(brick, sm, 1.2, springOf(1.2, W2.apex), 0.67); fN.sill(slate, sm, 1.3, 8.8)
    fN.glaze(w1, 1, [6.66]); fN.hood(brick, sm, 1.2, springOf(1.2, 7.5), 0.67); fN.sill(slate, sm, 1.3, 5.25)
    for (const [i, p] of pair.entries()) { fN.glaze(p, 1); fN.hood(brick, NS([-6.65, -7.86][i]), 1.0, springOf(1.0, 3.78), 0.56, 0.1) }
    for (const o of bl) fN.blind(o)
    fN.blind(ba); fN.hood(brick, 0.95, 0.78, springOf(0.78, 11.0), 0.44, 0.14)
    // The arch's soffit, run back into the quay wall, and its brick ring.
    fN.reveal(brick, { sill: 0, top: arch.top }, 1.1, false)
    fN.hood(red, (a0 + a1) / 2, a1 - a0, 1.02, 0.62, 0.26, 0.08)
    // The turret's stage over the eaves.
    face(T3, TURRET[3]).wall([[EAVE, 13.9, render]])
    fN.block(red, 0, NS(-10) - 0.25, 2.36, 2.54, 0.06); fT.block(red, 0, fT.L, 2.36, 2.54, 0.06)
    courses(fN, 3.1, 10.5, [...all, slot(NS(-11.9), 4.5, 0, 3.6)])
    courses(fN, 0.5, 2.3, [corbel, slot((a0 + a1) / 2, a1 - a0 + 0.3, 0, 1.75), slot(NS(-11.9), 4.6, 0, 5.5)])
    // The flank of the masonry between the corbels and the arch, out to the wall's face.
    const yf = detail ? 6.0255 : 5.98
    poly(brick, [[-5.5, 4.9, 0], [-5.5, yf, 0], [-5.5, yf, 1.95], [-5.5, 4.9, 1.95]], [1, 0, 0])
    // The step between the annex's long wall and the chamfer's edge.
    if (detail) poly(brick, [[-2.83, 4.97, 1.9], [-2.83, 5.0, 1.9], [-2.83, 5.0, 5.2], [-2.83, 4.97, 5.2]], [1, 0, 0])
    // The house overhangs the slanting quay here: granite corbels under the turret.
    const xe = detail ? -2.83 : -2.84 // flush with the annex wall's end
    for (const [h0, h1, k] of [[1.5, detail ? 1.9 : 1.92, 1], [1.02, 1.5, 0.78], [0.52, 1.02, 0.53], [0, 0.52, 0.27]]) {
      const y = (x: number) => 4.98 + (-2.83 - x) * 0.1838, p = (x: number, Y: number): XY => [x, y(x) + (Y - y(x)) * k]
      const ring: XY[] = [[xe, 4.9], p(xe, 5.0), p(-3.5, 5.95), p(-5.5 + (1 - k) * 0.6, 6.02), [-5.5 + (1 - k) * 0.6, 5.2]]
      prism(red, ring, h0, h1, red, true)
    }
  }

  { // WSW front: the entrance front to the square.
    const up = [1.9, 3.9, 9.1, 11.1], c = 6.5
    const o2 = up.map((s) => lancet(s, 1.14, W2.sill, W2.apex)), o1 = up.map((s) => lancet(s, 1.2, W1.sill, W1.apex))
    const bl = [0.9, 2.9, 4.8, 8.2, 10.1, 12.1].map((s) => slot(s, 0.34, 8.95, 10.42, detail ? 0.08 : 0, 1)), wp = up.map((s) => slot(s, 1.24, 7.95, 8.7))
    const arches = [4.75, 8.25].map((s): Open => ({ cut: true, sill: 0, top: head(s, 2.95, 3.62, 0.95, N, true) }))
    const door = cut(slot(1.76, 1.02, 0.12, 2.5)), l0 = [1.46, 2.06].map((s) => lancet(s, 0.4, 2.72, 3.7, 1.5))
    const gw = slot(11.2, 1.28, 1.2, 2.48), l1 = [10.88, 11.52].map((s) => lancet(s, 0.5, 2.72, 3.75, 1.5))
    const all = [...o2, ...o1, ...bl, ...wp, ...arches, door, ...l0, gw, ...l1]
    fW.wall(body(0), all)
    for (const [k, o] of o2.entries()) { fW.glaze(o, 1, [10.1], brick, 0.1, R, true); fW.hood(brick, up[k], 1.14, springOf(1.14, W2.apex), 0.64); fW.sill(slate, up[k], 1.24, W2.sill, 0.2) }
    for (const [k, o] of o1.entries()) { fW.glaze(o, 1, [6.78]); if (detail) fW.hood(brick, up[k], 1.2, springOf(1.2, W1.apex), 0.67, 0.16); fW.sill(slate, up[k], 1.3, W1.sill) }
    for (const o of [...bl, ...wp]) fW.blind(o)
    for (const o of [...l0, ...l1]) fW.glaze(o, 0, [3.2], brick, 0.07)
    fW.glaze(gw, 3, [1.85]); fW.sill(slate, 11.2, 1.36, 1.2, 0.18)
    // The small green door.
    fW.reveal(brick, door, 0.25); fW.flat(slate, fW.outline(door), -0.25)
    if (detail) { fW.flat(win, [[1.6, 1.3], [1.92, 1.3], [1.92, 2.2], [1.6, 2.2]], -0.19); fW.block(red, 1.15, 2.4, -0.02, 0.12, 0.35) }
    // The two portals under one granite pier: pointed arches with the signs' dark lunettes.
    for (const [i, o] of arches.entries()) {
      const s = [4.75, 8.25][i], [a, b] = [s - 1.475, s + 1.475], D = 0.5
      fW.reveal(red, o, D); fW.hood(red, s, 2.95, 3.62, 0.95, 0.2, 0.08, true)
      fW.flat(slate, [[a, 3.4], [b, 3.4], ...[...o.top].reverse()], -D)
      if (i === 0) {
        // Wasserschloss: a glazed doorway, its dark green leaf folded back to the north.
        fW.flat(win, [[a, 0], [b, 0], [b, 3.4], [a, 3.4]], -D)
        fW.block(slate, a, a + 0.6, 0.05, 3.3, 0.06 - D, -D)
        for (const [p, q, h0, h1] of [[a + 0.6, b, 2.42, 2.54], [a + 0.6, b, 3.3, 3.4], [a + 0.6, a + 0.72, 0, 3.3], [a + 1.42, a + 1.52, 0, 2.42], [b - 0.1, b, 0, 3.3]] as const) fW.block(slate, p, q, h0, h1, 0.06 - D, -D)
      } else {
        // Teekontor: a rendered infill with a door between two windows and three lights above.
        const g = face([NW[0] + (SW[0] - NW[0]) * (a / fW.L) + D, NW[1] + (SW[1] - NW[1]) * (a / fW.L)], [NW[0] + (SW[0] - NW[0]) * (b / fW.L) + D, NW[1] + (SW[1] - NW[1]) * (b / fW.L)])
        const w = [slot(0.31, 0.5, 0.95, 2.4), slot(2.64, 0.5, 0.95, 2.4), slot(0.31, 0.5, 2.72, 3.3), slot(2.64, 0.5, 2.72, 3.3), slot(1.475, 1.12, 2.72, 3.3)], dr = cut(slot(1.475, 1.12, 0.22, 2.4))
        g.wall([[0, 3.4, render]], [...w, dr])
        for (const [k, q] of w.entries()) g.glaze(q, k === 4 ? 3 : 1, k < 2 ? [1.45, 1.95] : [3.0], render, 0.05, 0.12)
        g.reveal(render, dr, 0.14); g.flat(slate, g.outline(dr), -0.14)
        if (detail) g.flat(win, [[1.08, 1.1], [1.87, 1.1], [1.87, 2.25], [1.08, 2.25]], -0.08)
        g.block(red, 0.85, 2.1, 0, 0.2, 0.42)
      }
    }
    courses(fW, 0.42, 5.0, [...all, slot(6.5, 7, -1, 5.1), slot(0, 0.02, -1, 4)])
    courses(fW, 5.2, 10.5, [...all, slot(c, BAY.w - 0.3, 4.9, 12)])
    for (const [p, q] of [[0, 1.12], [2.4, 3.05], [9.95, 10.48], [11.92, fW.L]]) fW.block(red, p, q, 3.62, 3.8, 0.06)
  }

  // The bay over the portals' pier: a granite corbel, three brick faces, a copper lantern.
  const [bs0, bs1, bf0, bf1] = [BAY.y + BAY.w / 2, BAY.y - BAY.w / 2, BAY.y + BAY.f / 2, BAY.y - BAY.f / 2]
  const xw = (y: number) => NW[0] + ((SW[0] - NW[0]) * (NW[1] - y)) / (NW[1] - SW[1])
  const bay: XY[] = [[xw(bs0), bs0], [xw(bf0) - BAY.d, bf0], [xw(bf1) - BAY.d, bf1], [xw(bs1), bs1]]
  {
    const at0: XY[] = [[xw(bs0) + 0.0, BAY.y + 0.36], [xw(bf0) - 0.12, BAY.y + 0.3], [xw(bf1) - 0.12, BAY.y - 0.3], [xw(bs1), BAY.y - 0.36]]
    const step = (k: number): XY[] => bay.map((p, i): XY => [at0[i][0] + (p[0] - at0[i][0]) * k, at0[i][1] + (p[1] - at0[i][1]) * k])
    const lv: [number, number][] = detail ? [[0, 3.55], [0, 3.75], [0.28, 4.0], [0.52, 4.28], [0.78, 4.56], [1.04, 4.8], [1.04, 5.05]] : [[0, 3.6], [0.5, 4.25], [1.04, 4.8], [1.04, 5.05]]
    const rings = lv.map(([k, h]) => at(step(k), h))
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < 3; j++) poly(red, [rings[i][j], rings[i][j + 1], rings[i + 1][j + 1], rings[i + 1][j]], j === 1 ? [-1, 0, -0.5] : j === 0 ? [-0.6, 1, -0.5] : [-0.6, -1, -0.5])
    poly(red, rings[0], [0, 0, -1]); poly(red, rings[rings.length - 1], [0, 0, 1])
    // The pier under it.
    fW.block(red, 6.225, 6.775, 0, 3.75, 0.12)
    for (let j = 0; j < 3; j++) {
      const f = face(bay[j], bay[j + 1]), w = j === 1 ? 0.72 : 0.52, m = j === 1 ? f.L / 2 : f.L / 2 + (j === 0 ? 0.06 : -0.06)
      const o = [lancet(m, w, 5.68, 7.98, 1.25), lancet(m, w, 9.2, 11.05, 1.25)]
      f.wall([[5.0, EAVE + 0.1, brick]], o)
      for (const q of o) { f.glaze(q, 0, detail ? [Math.max(...q.top.map((p) => p[1])) - 0.75] : []); f.sill(slate, m, w + 0.12, q.sill, 0.18) }
      if (detail) { f.hood(brick, m, w, springOf(w, 11.05, 1.25), w * 0.625, 0.13); f.hood(brick, m, w, springOf(w, 7.98, 1.25), w * 0.625, 0.13) }
      courses(f, 5.2, 11.9, o)
      if (detail) f.block(red, 0, f.L, 10.35, 10.47, 0.06)
    }
  }

  { // SSE front, over the fleet: tall blind arches run up from the first-floor windows.
    const S3 = [2.72, 5.5, 8.15], g = S3.map((s) => lancet(s, 1.26, 1.1, 3.93)), o1 = S3.map((s) => lancet(s, 1.24, 5.52, 7.66))
    const tall = S3.map((s) => lancet(s, 1.42, 7.95, 11.1)), bl = [0.78, 1.6, 4.25, 6.93, 9.6, 10.4].map((s) => slot(s, 0.36, 8.95, 10.45, detail ? 0.08 : 0, 1))
    const all = [...g, ...o1, ...tall, ...bl]
    fS.wall(body(0), all)
    for (const [k, s] of S3.entries()) {
      fS.glaze(g[k], detail ? 2 : 1, [1.75, 2.35, 2.95, 3.35].slice(0, detail ? 4 : 0)); fS.hood(brick, s, 1.26, springOf(1.26, 3.93), 0.71)
      fS.glaze(o1[k], 1, [6.84]); if (detail) fS.hood(brick, s, 1.24, springOf(1.24, 7.66), 0.7, 0.16)
      fS.sill(slate, s, 1.32, 5.52); fS.sill(slate, s, 1.36, 1.1, 0.2)
      fS.blind(tall[k]); fS.hood(brick, s, 1.42, springOf(1.42, 11.1), 0.8)
    }
    for (const o of bl) fS.blind(o)
    // The one narrow window in the middle arch.
    fS.block(render, 5.26, 5.74, 8.86, 10.36, 0.0, -0.09); fS.flat(win, [[5.34, 8.94], [5.66, 8.94], [5.66, 10.28], [5.34, 10.28]], 0.05)
    courses(fS, 0.42, 10.5, [...all, ...[1.2, 10.05].map((s) => slot(s, 0.02, -5, 13))]) // and stopped at the downpipes
    for (const [h0, h1] of [[3.58, 3.76]]) for (const [p, q] of [[0, 1.85], [3.59, 4.63], [6.37, 7.28], [9.02, fS.L]]) fS.block(red, p, q, h0, h1, 0.06)
    fS.block(red, 0, fS.L, -0.12, 0.3, 0.08)
    if (detail) for (const s of [1.2, 10.05]) { fS.block(slate, s - 0.055, s + 0.055, -3.4, 11.95, 0.15); fS.block(slate, s - 0.14, s + 0.14, 11.9, 12.2, 0.24) }
  }

  // ===== The corner turret over the eaves ======================================
  {
    for (let i = 3; i < 8; i++) face(TURRET[i], TURRET[(i + 1) % 8]).wall([[11.5, 13.9, render]])
    const k = (f: number, h: number) => at(grow(TURRET, TC, f), h)
    stack(brick, [k(1.0, 13.82), k(1.08, 13.95), k(1.08, 14.18)], true)
    const cone: V3[][] = detail ? [k(1.13, 14.16), k(1.13, 14.3), k(0.99, 14.62), k(0.87, 15.03), k(0.55, 16.06), k(0.24, 17.1), k(0.05, 17.85)] : [k(1.13, 14.16), k(1.13, 14.3), k(0.87, 15.03), k(0.05, 17.85)]
    stack(copper, cone, true)
    finial(copper, TC[0], TC[1], 17.8, 1.8, 0.16)
    // The clock to the ENE, a round window in the chamfer and in the NNW face.
    const e = face([-2.83, 3.6], T2), n = face(T3, TURRET[3])
    const cl = e.L / 2 - 0.04
    e.disc(brick, cl, 13.15, 0.5, 0.07); e.disc(copper, cl, 13.15, 0.37, 0.13, 0.07)
    if (detail) {
      e.flat(slate, [[cl - 0.03, 13.12], [cl + 0.03, 13.12], [cl + 0.02, 13.44], [cl - 0.02, 13.44]], 0.19)
      e.flat(slate, [[cl, 13.12], [cl + 0.03, 13.18], [cl - 0.22, 13.0], [cl - 0.2, 12.95]], 0.19)
    }
    for (const [f, s] of [[fT, fT.L / 2], [n, 0.95]] as [Face, number][]) { f.disc(brick, s, 13.15, 0.45, 0.07); f.disc(render, s, 13.15, 0.33, 0.13, 0.07); f.disc(win, s, 13.15, 0.24, 0.19, 0.13) }
    // The lucarne at the foot of the cone, on the clock's side.
    const [x0, x1, y0, w] = [-2.72, -3.6, 4.35, 0.3]
    const L = rect(x1, x0, y0 - w, y0 + w)
    prism(copper, L, 14.4, 15.0, null)
    for (const sg of [-1, 1]) poly(copper, [[x0 + 0.08, y0 + sg * (w + 0.12), 14.92], [x1, y0 + sg * (w + 0.12), 14.92], [x1, y0, 15.4], [x0 + 0.08, y0, 15.4]], [0, sg, 1])
    poly(copper, [[x0 + 0.08, y0 - w - 0.12, 14.92], [x0 + 0.08, y0 + w + 0.12, 14.92], [x0 + 0.08, y0, 15.4]], [1, 0, 0])
    poly(copper, [[x0 + 0.08, y0 - w - 0.12, 14.92], [x0 + 0.08, y0 + w + 0.12, 14.92], [x1, y0 + w + 0.12, 14.92], [x1, y0 - w - 0.12, 14.92]], [0, 0, -1])
    const lf = face([x0, y0 - w], [x0, y0 + w])
    lf.flat(slate, lf.outline(slot(0.3, 0.3, 14.48, 14.72, 0.16, 2)), 0.06)
  }

  // ===== Eaves and the main roof ===============================================
  const cornice: XY[] = [[-2.83, 3.75], SE, SW, bay[3], bay[2], bay[1], bay[0], NW, [-4.85, 6.001]]
  {
    // A profile swept along the walls, mitred at the corners, its ends closed.
    const sweep = (part: Part, prof: [number, number][], skip: [number, number][] = []) => {
      const n = cornice.length, nr = (i: number): XY => { const [a, b] = [cornice[i], cornice[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
      const off = cornice.map((_, i): XY => { if (!i) return nr(0); if (i === n - 1) return nr(n - 2); const [u, v] = [nr(i - 1), nr(i)], k = 1 + u[0] * v[0] + u[1] * v[1]; return [(u[0] + v[0]) / k, (u[1] + v[1]) / k] })
      const pt = (i: number, [d, h]: [number, number]): V3 => [cornice[i][0] + off[i][0] * d, cornice[i][1] + off[i][1] * d, h]
      for (let i = 0; i < n - 1; i++) for (let j = 0; j < prof.length - 1; j++) {
        const [p, q] = [prof[j], prof[j + 1]], u = nr(i)
        if (skip.some(([a]) => a === j)) continue
        // Outside of a profile walked upwards along its outer side.
        poly(part, [pt(i, p), pt(i + 1, p), pt(i + 1, q), pt(i, q)], [u[0] * (q[1] - p[1]), u[1] * (q[1] - p[1]), -(q[0] - p[0])])
      }
      const c = prof.map((p) => pt(0, p)), e = prof.map((p) => pt(n - 1, p))
      poly(part, c, [0, 1, 0]); poly(part, e, [1, 0, 0])
    }
    sweep(brick, [[0, 11.98], [0.13, 12.03], [0.13, 12.37], [0, 12.37]])
    sweep(copper, [[0, 12.36], [0.13, 12.36], [0.29, 12.46], [0.29, 12.58], [0, 12.58]])
  }
  /** Main roof planes: height over a point, from each eave line 0.25 m out of the wall. */
  const O = 0.25, EH = 12.55, rx = -8.5, ry0 = -1.6, ry1 = 0.85
  const cSE: XY = [SE[0] + O, SE[1] - O], cSW: XY = [SW[0] - O, SW[1] - O], cNW: XY = [NW[0] - O, NW[1] + O]
  const mE = (RIDGE - EH) / (cSE[0] - (rx + 0.2)), roofE = (x: number) => EH + (cSE[0] - x) * mE, mW = (RIDGE - EH) / (rx - 0.2 - cSW[0]), roofW = (x: number) => EH + (x - cSW[0]) * mW
  {
    const RS: V3[] = [[rx + 0.2, ry0, RIDGE], [rx + 0.2, ry1, RIDGE], [rx - 0.2, ry1, RIDGE], [rx - 0.2, ry0, RIDGE]]
    const v = (p: XY, h = EH): V3 => [p[0], p[1], h]
    // The ENE and NNW slopes stop inside the turret, where their hip runs into it.
    const cNE: XY = [cSE[0], NW[1] - 0.4 + O + 0.02], tk = 0.32, K: V3 = [cNE[0] + (RS[1][0] - cNE[0]) * tk, cNE[1] + (RS[1][1] - cNE[1]) * tk, EH + (RIDGE - EH) * tk]
    poly(slate, [v(cSE), v([cSE[0], 3.7]), K, RS[1], RS[0]], [1, 0, 1])
    poly(slate, [v([-4.9, 6.27]), v(cNW), RS[2], RS[1], K], [0, 1, 1])
    poly(slate, [v(cNW), v(cSW), RS[3], RS[2]], [-1, 0, 1])
    poly(slate, [v(cSW), v(cSE), RS[0], RS[3]], [0, -1, 1])
    poly(slate, RS, [0, 0, 1])
    if (detail) {
      // Where these two slopes run past the turret's walls, the gap under their open edge.
      const a = v([cSE[0], 3.7]), b = v([-4.9, 6.27]), on = (p: V3, t: number): V3 => [p[0] + (K[0] - p[0]) * t, p[1] + (K[1] - p[1]) * t, p[2] + (K[2] - p[2]) * t]
      const pa = on(a, (a[0] + 2.86) / (a[0] - K[0])), pb = on(b, (b[1] - 5.97) / (b[1] - K[1]))
      poly(slate, [a, pa, [pa[0], pa[1], EH]], [0, 1, 0]); poly(slate, [b, pb, [pb[0], pb[1], EH]], [1, 0, 0])
    }
    // The iron cresting on the crest.
    const [y0, y1] = [ry0 + 0.08, ry1 - 0.08], sd = detail ? [-0.16, 0.16] : [0]
    for (const y of [y0, y1]) for (const d of sd) bar(slate, [rx + d, y, RIDGE - 0.02], [rx + d, y, RIDGE + (detail ? 1.35 : 1.1)], detail ? 0.07 : 0.12)
    for (const d of sd) {
      if (!detail) { prism(slate, rect(rx - 0.05, rx + 0.05, y0, y1), RIDGE, RIDGE + 0.62); continue }
      for (const h of [0.14, 0.44, 0.66]) bar(slate, [rx + d, y0, RIDGE + h], [rx + d, y1, RIDGE + h], 0.055)
      for (let k = 1; k < 9; k++) bar(slate, [rx + d, y0 + ((y1 - y0) * k) / 9, RIDGE + 0.14], [rx + d, y0 + ((y1 - y0) * k) / 9, RIDGE + 0.66], 0.045)
    }
    if (detail) for (const y of [y0, y1]) bar(slate, [rx - 0.16, y, RIDGE + 0.66], [rx + 0.16, y, RIDGE + 0.66], 0.055)
  }

  /** A chimney: banded brick, a rendered band under the brick cap. */
  function chimney(x: number, y: number, dx: number, dy: number, h0: number, w0: number, w1: number, h1: number) {
    const r = (g: number) => rect(x - dx / 2 - g, x + dx / 2 + g, y - dy / 2 - g, y + dy / 2 + g)
    prism(brick, r(0), h0, w0, null); prism(render, r(0), w0, w1, null); prism(brick, r(0), w1, h1 - 0.14, null); prism(brick, r(0.06), h1 - 0.14, h1, brick, true)
    if (detail) { prism(brick, r(0.05), w1 - 0.02, w1 + 0.1, brick, true); for (let h = h0 + 0.3; h < w0 - 0.2; h += 0.24) prism(red, r(0.04), h, h + 0.1, red, true) }
  }
  chimney(-8.75, -3.75, 0.62, 1.45, 14.4, 17.86, 18.74, 19.12)
  chimney(-8.75, 3.2, 0.62, 1.4, 14.4, 17.86, 18.74, 19.12)
  chimney(-5.25, -0.42, 0.5, 0.5, 15.2, 17.89, 18.74, 19.28)
  prism(brick, rect(-7.95, -7.35, -1.05, 0.4), 17.6, 19.05) // the block behind the crest

  // ===== Dormers ================================================================
  /** A cushion roof in verdigris over a box, ogee to its peak. */
  function cushion(cx: number, cy: number, a: number, b: number, h: number, H: number) {
    const prof: [number, number][] = detail
      ? [[1.07, -0.02], [1.11, 0.07], [1.07, 0.3], [1.0, 0.48], [0.86, 0.6], [0.62, 0.69], [0.36, 0.77], [0.17, 0.87], [0.06, 1]]
      : [[1.09, 0], [1.04, 0.42], [0.62, 0.69], [0.08, 1]]
    // Rounded corners in plan, so the metal reads as blown rather than folded.
    const q = detail ? 0.16 : 0, ring = (k: number): XY[] => {
      const [x, y] = [a * k, b * k], c = q * Math.min(1, k)
      return c ? [[cx + x - c, cy - y], [cx + x, cy - y + c], [cx + x, cy + y - c], [cx + x - c, cy + y], [cx - x, cy + y], [cx - x, cy - y]] : rect(cx - x, cx + x, cy - y, cy + y)
    }
    stack(copper, prof.map(([k, f]) => at(ring(k), h + H * f)), true)
    finial(copper, cx, cy, h + H - 0.04, 0.62, 0.09)
  }
  function dormer(dirX: 1 | -1, y: number, w: number, panes: number, H: number) {
    const xf = dirX > 0 ? -2.72 : -14.28, xb = xf - dirX * 2.0, [h0, h1] = [12.6, 13.96]
    const f = dirX > 0 ? face([xf, y - w / 2], [xf, y + w / 2]) : face([xf, y + w / 2], [xf, y - w / 2])
    const pw = (w - 0.3 - 0.14 * (panes - 1)) / panes
    const o = Array.from({ length: panes }, (_, i) => slot(0.15 + pw / 2 + i * (pw + 0.14), pw, h0 + 0.22, h1 - 0.1))
    f.wall([[h0 - 0.2, h1, copper]], o)
    for (const q of o) f.glaze(q, 1, detail ? [13.5] : [], copper, 0.075, detail ? 0.14 : 0.1)
    for (const s of [-1, 1]) poly(copper, [[xf, y + (s * w) / 2, h0 - 0.2], [xb, y + (s * w) / 2, h0 - 0.2], [xb, y + (s * w) / 2, h1], [xf, y + (s * w) / 2, h1]], [0, s, 0])
    if (detail) f.block(copper, -0.06, w + 0.06, h0 + 0.02, h0 + 0.12, 0.09)
    cushion((xf + xb) / 2, y, 1.0, w / 2, h1, H)
  }
  dormer(1, -4.0, 1.27, 1, 0.95); dormer(1, -0.5, 2.42, 2, 1.35)
  dormer(-1, 3.35, 1.3, 1, 0.95); dormer(-1, -3.65, 1.3, 1, 0.95)
  { // The bay's lantern: three arched lights under a dome that runs back into the roof.
    const c: XY = [-14.0, BAY.y], r = grow(bay, c, 0.94), H1 = 14.05
    poly(copper, at([...bay, [-13.4, bs1], [-13.4, bs0]], detail ? 12.58 : 12.6), [0, 0, 1]) // level with the cornice, so no slit stays between them
    for (let j = 0; j < 3; j++) {
      const f = face(r[j], r[j + 1]), w = j === 1 ? 0.62 : 0.5, m = j === 1 ? f.L / 2 : f.L / 2 + (j === 0 ? 0.05 : -0.05), o = lancet(m, w, 12.78, 13.9, 1)
      f.wall([[12.55, H1, copper]], [o]); f.glaze(o, 0, detail ? [13.35] : [], copper, 0.075, 0.12)
      if (detail) f.hood(copper, m, w, springOf(w, 13.9, 1), w / 2, 0.09, 0.07)
    }
    for (const [p, s] of [[r[0], 1], [r[3], -1]] as [XY, number][]) poly(copper, [[p[0], p[1], 12.55], [-12.2, p[1], 12.55], [-12.2, p[1], H1], [p[0], p[1], H1]], [0, s, 0])
    const ring: XY[] = [r[0], r[1], r[2], r[3], [-11.9, r[3][1]], [-11.9, r[0][1]]], dc: XY = [-13.75, BAY.y]
    const prof: [number, number][] = detail ? [[1.03, H1 - 0.04], [1.08, 14.1], [1.07, 14.28], [0.98, 14.6], [0.8, 14.88], [0.52, 15.1], [0.22, 15.24], [0.07, 15.36]] : [[1.07, H1], [1.0, 14.5], [0.6, 15.05], [0.07, 15.36]]
    stack(copper, prof.map(([k, h]) => at(grow(ring, dc, k), h)), true)
    finial(slate, dc[0], dc[1], 15.3, 1.15, 0.13)
  }

  // ===== The oriel at the NW corner =============================================
  {
    const ring: XY[] = [[-9.75, 6.1], [-10.3, 7.25], [-13.05, 7.25], [-14.1, 6.95], [-14.1, 6.1]], c: XY = [-12.0, 6.35]
    for (let j = 0; j < 4; j++) {
      const f = face(ring[j], ring[j + 1]), m = j === 3 ? 0.42 : f.L / 2, w = [0.4, 1.3, 0.42, 0.42][j]
      const o = [slot(m, w, 1.0, 2.35), slot(m, w, 2.6, 3.4)]
      f.wall([[0, 3.62, brick]], o)
      for (const [k, q] of o.entries()) f.glaze(q, j === 1 ? 1 : 0, k ? [] : [1.75], brick, 0.08)
      courses(f, 0.4, 0.9, [], 0.25, f.L - 0.25); if (detail) { f.block(red, 0, f.L, 0.78, 0.94, 0.06); if (j === 1) courses(f, 1.1, 3.3, o) }
    }
    const k = (f: number, h: number) => at(ring.map(([x, y], i): XY => [c[0] + (x - c[0]) * f, i === 0 || i === 4 ? y : c[1] + (y - c[1]) * f]), h)
    // Granite corbel below, the dark ogee dome above; both die into the wall.
    stack(red, [k(0.8, -0.95), k(0.92, -0.6), k(1.05, -0.4), k(1.05, 0)], true)
    stack(render, [k(1.03, 3.56), k(1.05, 3.72)], true)
    const dome: [number, number][] = detail ? [[1.1, 3.72], [1.12, 3.84], [1.0, 4.05], [0.97, 4.48], [0.9, 4.84], [0.76, 5.12], [0.5, 5.38], [0.24, 5.63], [0.1, 5.94], [0.05, 6.14]] : [[1.1, 3.72], [1.0, 4.05], [0.88, 4.91], [0.45, 5.43], [0.06, 6.14]]
    stack(slate, dome.map(([f, h]) => at(ring.map(([x, y], i): XY => [c[0] + (x - c[0]) * f, i === 0 || i === 4 ? 6.1 : 6.1 + (y - 6.1) * f]), h)), true)
    if (detail) finial(slate, c[0], 6.12, 6.0, 0.75, 0.12)
  }

  // ===== The quay, the landing before the doors and the stair at the NW corner ==
  const LX = -15.1, BY = -7.78, BX = 24.5
  const quayWall = (a: XY, b: XY, h1 = 0) => face(a, b).wall([[-LIFT, h1 - 0.07, brick], [h1 - 0.07, h1, brick]]) // the top strip keeps the floodlight off the wall below
  {
    quayWall([LX, -6.6], SW); quayWall(SW, SE); quayWall(SE, [11.88, -7.41]); quayWall([11.88, -7.41], [BX, BY])
    quayWall([12.1, 1.48], [-2.83, 4.98]); quayWall([-2.83, 4.98], QN[3], 0); quayWall(QN[3], NW); quayWall(NW, [LX, 6.43]); quayWall([LX, 6.43], [LX, -6.6])
    // The niche's back wall under the house, down to the quay.
    const nb = face([-2.83, 4.98], QN[3])
    nb.wall([[0, 1.95, brick]])
    for (const s of [3.45, 4.2]) { nb.block(render, s - 0.3, s + 0.3, -0.42, 0.58, 0.05); nb.flat(win, [[s - 0.22, -0.34], [s + 0.22, -0.34], [s + 0.22, 0.5], [s - 0.22, 0.5]], 0.11) }
    // The landing: the first metres of the square before the doors.
    poly(red, at([[LX, -6.6], SW, NW, [LX, 6.43]], 0), [0, 0, 1])
    // Its coping.
    const cope = (a: XY, b: XY, e0 = 0, e1 = 0) => { const f = face(a, b); f.block(slate, -e0, f.L + e1, -0.24, 0.06, 0.08, detail ? -0.32 : -0.1) }
    cope([LX, 6.43], [LX, -6.6], 0, 0.08); cope([LX, -6.6], SW, 0.0, 0); cope(NW, [LX, 6.43], -0.05, 0.08)
    // The stair down the quay's NNW side to the drawn ground, solid to y = 0.
    const n = detail ? 22 : 8, run = 6.6, w: [number, number] = [5.1, 6.4], sx = LX - 0.08
    for (let i = 0; i < n; i++) {
      const xa = sx - (run * i) / n, xb = sx - (run * (i + 1)) / n, h = (-LIFT * (i + 1)) / (n + 1), up = (-LIFT * i) / (n + 1)
      poly(slate, [[xa, w[0], h], [xb, w[0], h], [xb, w[1], h], [xa, w[1], h]], [0, 0, 1])
      poly(slate, [[xa, w[0], h], [xa, w[1], h], [xa, w[1], i ? up : -0.24], [xa, w[0], i ? up : -0.24]], [-1, 0, 0])
      const xo = i ? xa : LX
      for (const [y, s] of [[w[0], -1], [w[1], 1]]) poly(brick, [[xo, y, -LIFT], [xb, y, -LIFT], [xb, y, h], [xo, y, h]], [0, s, 0])
    }
    const e = sx - run
    poly(slate, [[e, w[0], -LIFT], [e, w[1], -LIFT], [e, w[1], (-LIFT * n) / (n + 1)], [e, w[0], (-LIFT * n) / (n + 1)]], [-1, 0, 0])
  }

  /** An iron railing along a line of points at one height. */
  function railing(pts: XY[], h: number, step = 0.3) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), p = (s: number): XY => [a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L]
      if (!detail) { bar(slate, [...a, h + 0.98], [...b, h + 0.98], 0.1); const n = Math.max(1, Math.round(L / 2.4)); for (let k = i ? 1 : 0; k <= n; k++) bar(slate, [...p((L * k) / n), h], [...p((L * k) / n), h + 0.98], 0.1); continue }
      bar(slate, [...a, h + 1.05], [...b, h + 1.05], 0.07); bar(slate, [...a, h + 0.16], [...b, h + 0.16], 0.05)
      const n = Math.max(1, Math.round(L / 1.5)), m = Math.max(1, Math.round(L / n / step))
      for (let k = i ? 1 : 0; k <= n; k++) bar(slate, [...p((L * k) / n), h], [...p((L * k) / n), h + 1.15], 0.09)
      for (let k = 0; k < n; k++) for (let j = 1; j < m; j++) bar(slate, [...p((L * (k + j / m)) / n), h + 0.16], [...p((L * (k + j / m)) / n), h + 1.05], 0.04)
    }
  }
  railing([[-14.45, -6.5], [LX + 0.12, -6.47], [LX + 0.12, 5.0]], 0.05)
  railing([[LX + 0.12, 6.3], [-14.35, 6.2]], 0.05)
  { // The handrail of the NW stair, on its open side.
    const n = detail ? 5 : 3, sx = LX - 0.08, h = (s: number) => -LIFT * (0.045 + 0.91 * s)
    const p = (s: number, z: number): V3 => [sx - 0.12 - 6.3 * s, 6.3, h(s) + z]
    bar(slate, [LX + 0.12, 6.3, 1.08], p(0, 1.02), detail ? 0.07 : 0.1); bar(slate, p(0, 1.02), p(1, 1.0), detail ? 0.07 : 0.1)
    for (let k = 0; k <= n; k++) bar(slate, p(k / n, -0.25), p(k / n, 1.02), detail ? 0.07 : 0.1)
  }

  // ===== The annex, its shed and the terrace on the island's tip ================
  const ASE: XY = [11.88, -7.41], ANE: XY = [12.1, 1.48]
  {
    const g = face(ASE, ANE), as = face(SE, ASE), an = face(ANE, [-2.83, 4.98])
    // The gable to the ENE.
    const lights: Open[] = [[2.2, 0.99], [3.47, 0.99], [5.47, 1.02], [6.72, 1.0]].map(([s, w]) => slot(s, w, 3.6, 4.46)), door = cut(slot(5.86, 1.9, 0, 2.43)), side = cut(slot(3.35, 0.75, 0, 2.05))
    g.wall([[0, 6.7, red]], [...lights, door, side], [[0, 5.15], [4.92, detail ? 6.7 : 6.62], [g.L, 5.15]])
    for (const o of lights) { g.glaze(o, 2, [4.05], red, 0.06, 0.16); if (detail) g.block(slate, o.top[0][0] - 0.05, o.top[1][0] + 0.05, 3.48, 3.6, 0.08) }
    g.reveal(red, door, 0.3); g.flat(win, g.outline(door), -0.3); g.reveal(red, side, 0.25); g.flat(slate, g.outline(side), -0.25)
    for (const [p, q, h0, h1] of [[4.91, 5.03, 0, 2.43], [6.69, 6.81, 0, 2.43], [5.8, 5.92, 0, 2.31], [4.91, 6.81, 2.31, 2.43]] as const) g.block(slate, p, q, h0, h1, 0.06 - 0.3, -0.3)
    // The two grey shutters folded back beside the door.
    for (const [p, q] of [[3.93, 4.86], [6.86, 7.8]]) {
      g.block(render, p, q, 0.08, 2.42, 0.08)
      if (detail) for (const h of [0.3, 2.1]) g.block(slate, p + 0.05, q - 0.05, h, h + 0.12, 0.14, 0.08)
    }
    // The long walls: small windows in pairs, two rows.
    const S0: [number, number][] = [[1.57, 0.9], [2.94, 0.94], [4.4, 1.0], [5.8, 0.96], [9.26, 0.9], [10.65, 0.94], [12.06, 0.92], [13.49, 0.96]], S1: [number, number][] = [[2.87, 0.9], [4.4, 0.93], [7.53, 0.91], [10.59, 0.94], [12.12, 1.0]]
    const N0: [number, number][] = [[1.7, 0.86], [3.02, 0.8], [4.37, 0.86], [5.73, 0.84], [12.1, 0.88], [13.66, 0.94]], N1: [number, number][] = [[2.99, 0.88], [4.4, 0.86], [10.6, 0.95], [12.18, 0.96]]
    for (const [f, lo, hi] of [[as, S0, S1], [an, N0, N1]] as [Face, [number, number][], [number, number][]][]) {
      const o0 = lo.map(([s, w]) => slot(s, w, 0.86, 1.98)), o1 = hi.map(([s, w]) => slot(s, w, 3.5, 4.44))
      f.wall([[0, detail ? 5.1 : 5.2, red]], [...o0, ...o1]) // up into the roof slab, not through it
      for (const o of o0) f.glaze(o, 1, [1.45], red, 0.08, 0.16); for (const o of o1) f.glaze(o, 1, [], red, 0.08, 0.16)
      f.block(slate, detail ? 0.01 : 0, f.L, -0.12, 0.12, 0.07)
      if (detail) for (const o of [...o0, ...o1]) f.block(red, o.top[0][0] - 0.06, o.top[1][0] + 0.06, o.sill - 0.12, o.sill, 0.07)
    }
    // The gabled roof: a 16 cm slab, its ridge falling a little towards the house.
    const T = 0.16, xo = 12.45, oh = 0.35, q = (x: number, y: number, h: number): V3 => [x, y, h]
    const s0 = q(-2.83, -6.98 - oh, 5.14), s1 = q(xo, -7.42 - oh, 5.1), n0 = q(-2.83, 4.98 + oh, 5.12), n1 = q(xo, 1.4 + oh, 5.1), r0 = q(-2.83, -2.0, 6.22), r1 = q(xo, -2.49, 6.8)
    const dn = (p: V3): V3 => [p[0], p[1], p[2] - T]
    for (const [u, v, w] of [[s0, s1, r1], [s0, r1, r0], [n1, n0, r1], [n0, r0, r1]]) { poly(slate, [u, v, w], [0, 0, 1]); poly(slate, [dn(u), dn(v), dn(w)], [0, 0, -1]) }
    for (const [u, v, o] of [[s0, s1, [0, -1, 0]], [n0, n1, [0, 1, 0]], [s1, r1, [1, 0, 0]], [r1, n1, [1, 0, 0]]] as [V3, V3, V3][]) poly(slate, [u, v, dn(v), dn(u)], o)
    // The ends of the eaves past the house's corners.
    for (const p of [n0, s0]) poly(slate, [p, r0, dn(r0), dn(p)], [-1, 0, 0])
    if (detail) { bar(slate, [-2.7, 5.37, 5.02], [12.4, 1.83, 5.0], 0.13); bar(slate, [-2.7, -7.38, 5.04], [12.4, -7.82, 5.0], 0.13) }
    // The low chimney on the ridge.
    prism(red, rect(3.75, 4.65, -1.75, -1.2), 6.0, 7.2, null); prism(slate, rect(3.67, 4.73, -1.83, -1.12), 7.2, 7.32, slate, true)
    // The shed under its pent roof, and the flue stack in the corner behind it.
    const sh: XY[] = [[detail ? 11.87 : 11.95, -7.42], [19.17, -7.62], [19.24, -4.77], [11.95, -4.57]]
    const top = [3.02, 3.02, 3.42, 3.42]
    sh.forEach((a, i) => { const k = (i + 1) % 4, b = sh[k], n: V3 = [b[1] - a[1], a[0] - b[0], 0]; if (i < 3) poly(red, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], top[k]], [a[0], a[1], top[i]]], n) })
    const e: V3[] = [[11.9, -7.8, 3.1], [19.5, -8.0, 3.1], [19.57, -4.42, 3.6], [11.9, -4.22, 3.6]]
    poly(slate, e, [0, 0, 1]); poly(slate, e.map((p): V3 => [p[0], p[1], p[2] - 0.14]), [0, 0, -1])
    for (const [i, o] of [[0, [0, -1, 0]], [1, [1, 0, 0]], [2, [0, 1, 0]], [3, [-1, 0, 0]]] as [number, V3][]) { const k = (i + 1) % 4; poly(slate, [e[i], e[k], [e[k][0], e[k][1], e[k][2] - 0.14], [e[i][0], e[i][1], e[i][2] - 0.14]], o) }
    if (detail) { const f = face(sh[1], sh[2]); f.block(render, 0.82, 1.95, 0.7, 1.36, 0.05); for (let k = 0; k < 4; k++) f.block(slate, 0.88, 1.89, 0.77 + k * 0.145, 0.82 + k * 0.145, 0.11, 0.05) }
    prism(red, rect(12.05, 12.85, -6.68, -5.78), 3.0, 6.72, null); prism(slate, rect(11.98, 12.92, -6.75, -5.71), 6.72, 6.86, slate, true)
    for (const y of [-6.45, -6.0]) prism(slate, ngon(12.45, y, 0.17, detail ? 10 : 6), 6.86, 7.6)
    if (detail) { prism(slate, ngon(13.3, -6.6, 0.08, 8), 3.1, 4.1); stack(slate, [at(ngon(13.3, -6.6, 0.14, 8), 4.1), at(ngon(13.3, -6.6, 0.03, 8), 4.24)], true) }
  }
  { // The terrace: a brick bastion with a granite coping, a stair let into its corner.
    const yS = -2.64, x0 = 21.5, n = detail ? 11 : 5, low = -2.2, nx = (x: number) => 1.48 - ((x - 12.1) * 2.93) / 12.4
    const B: XY = [BX, nx(BX)]
    // The deck, in two pieces round the notch, and the quay walls.
    poly(red, at([[11.9, -7.41], [BX, BY], [BX, yS], [11.9, yS]], 0), [0, 0, 1])
    poly(red, at([[11.9, yS], [x0, yS], [x0, nx(x0)], [12.1, 1.48], [11.9, 1.4]], 0), [0, 0, 1])
    quayWall([BX, BY], [BX, yS]); quayWall([x0, nx(x0)], ANE)
    for (const [p, q] of [[low, -0.07], [-0.07, 0]]) poly(brick, [[x0, yS, p], [BX, yS, p], [BX, yS, q], [x0, yS, q]], [0, 1, 0])
    for (let i = 0; i < n; i++) {
      const xa = x0 + ((BX - x0) * i) / n, xb = x0 + ((BX - x0) * (i + 1)) / n, up = (low * i) / n, h = (low * (i + 1)) / n
      poly(slate, [[xa, yS, h], [xb, yS, h], [xb, nx(xb), h], [xa, nx(xa), h]], [0, 0, 1])
      poly(slate, [[xa, yS, h], [xa, nx(xa), h], [xa, nx(xa), up], [xa, yS, up]], [1, 0, 0])
      poly(brick, [[xa, nx(xa), -LIFT], [xb, nx(xb), -LIFT], [xb, nx(xb), h], [xa, nx(xa), h]], [0.23, 1, 0])
    }
    // The lower landing before the bastion, and the last steps along its foot.
    const X1 = BX + 1.05, m = detail ? 8 : 3, y1 = nx(X1)
    poly(slate, at([[BX, yS], [X1, yS], [X1, y1], B], low), [0, 0, 1])
    poly(brick, [[BX, B[1], -LIFT], [X1, y1, -LIFT], [X1, y1, low], [BX, B[1], low]], [0.23, 1, 0]); poly(brick, [[X1, yS, -LIFT], [X1, y1, -LIFT], [X1, y1, low], [X1, yS, low]], [1, 0, 0])
    for (let i = 0; i < m; i++) {
      const ya = yS - (2.9 * i) / m, yb = yS - (2.9 * (i + 1)) / m, up = low - ((LIFT + low) * i) / (m + 1), h = low - ((LIFT + low) * (i + 1)) / (m + 1)
      poly(slate, at(rect(BX, X1, yb, ya), h), [0, 0, 1]); poly(slate, [[BX, ya, h], [X1, ya, h], [X1, ya, up], [BX, ya, up]], [0, -1, 0])
      poly(brick, [[X1, yb, -LIFT], [X1, ya, -LIFT], [X1, ya, h], [X1, yb, h]], [1, 0, 0])
      if (i === m - 1) poly(slate, [[BX, yb, -LIFT], [X1, yb, -LIFT], [X1, yb, h], [BX, yb, h]], [0, -1, 0])
    }
    const cope = (a: XY, b: XY, e0 = 0, e1 = 0) => { const f = face(a, b); f.block(slate, -e0, f.L + e1, -0.28, 0.06, 0.08, detail ? -0.35 : -0.1) }
    cope([19.3, -7.63], [BX, BY], 0, 0.08); cope([BX, BY], [BX, yS], 0, 0.06); cope([x0, nx(x0)], ANE)
    railing([[19.4, -7.48], [BX - 0.14, BY + 0.14], [BX - 0.14, yS - 0.12], [x0 + 0.1, yS - 0.12]], 0.05, 0.25)
    railing([[x0 - 0.1, nx(x0) - 0.16], [12.25, 1.28]], 0.05, 0.25)
    // The handrail on the stair's open side.
    const yo = (x: number) => nx(x) - 0.12, z = (x: number) => (low * (x - x0)) / (BX - x0)
    const xs = detail ? [x0 + 0.1, x0 + 1.05, x0 + 2.0, BX - 0.05] : [x0 + 0.1, BX - 0.05]
    bar(slate, [xs[0], yo(xs[0]), z(xs[0]) + 0.95], [xs[xs.length - 1], yo(BX), z(BX) + 1.0], detail ? 0.06 : 0.09)
    for (const x of xs) bar(slate, [x, yo(x), z(x) - 0.2], [x, yo(x), z(x) + 1.0], detail ? 0.06 : 0.09)
    // The iron vent pipe with its cap, on a corbel in the bastion's front.
    const V: XY = [BX - 0.12, -5.25], r = 0.37, k = detail ? 12 : 8
    prism(slate, ngon(...V, r, k), 0.05, 1.8, null); stack(slate, [at(ngon(...V, r + 0.12, k), 1.76), at(ngon(...V, r + 0.12, k), 1.86), at(ngon(...V, 0.13, k), 2.2), at(ngon(...V, 0.13, k), 2.42)], true)
    stack(slate, [at(ngon(...V, 0.2, k), -0.75), at(ngon(...V, 0.5, k), -0.35), at(ngon(...V, 0.5, k), 0.06)], true)
  }
  if (detail) {
    // The timber fenders on the quay walls.
    const post = (a: XY, b: XY, ss: number[]) => { const f = face(a, b); for (const s of ss) f.block(slate, s - 0.13, s + 0.13, -LIFT, -0.55, 0.22) }
    post(SW, SE, [3.4, 7.35]); post(SE, ASE, [2.6, 8.5, 12.4]); post(ASE, [BX, BY], [2.6, 6.2, 10.0])
    post(ANE, [-2.83, 4.98], [2.3, 5.4, 9.6, 14.6]); post([21.5, -0.741], ANE, [3.2, 7.4])
  }
  
  // Stand everything on the quay, LIFT above the lowest drawn ground.
  const parts = { brick, red, render, slate, copper, win }
  for (const part of Object.values(parts)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = Math.max(0, part.pos[i] + LIFT)
  return parts
}

// ===== Materials ==============================================================
if (import.meta.main) {
  const clamp = (v: number) => Math.min(1, Math.max(0, v))
  /** Uplights at the quay and on the first-floor ledges: bright low on the walls, softer above; nothing on the quay. */
  const wall = (p: V3, n: V3) => { const h = p[2] - LIFT; return h < -0.05 ? 0 : n[2] > 0.6 ? 0.1 : h > 14.3 ? 0.15 : h < 5.2 ? clamp(1 - 0.05 * h) : clamp(0.95 - 0.05 * (h - 5.2)) }
  const pale = (p: V3, n: V3) => { const h = p[2] - LIFT; return n[2] > 0.6 ? 0.2 : h > 14.3 ? 0.3 : h > 10 ? 0.95 : 0.85 }
  /** The copper: dormers and the bay's lantern brightly lit, the turret's cone fading upwards. */
  const cu = (p: V3, n: V3) => { const h = p[2] - LIFT; return n[2] > 0.95 ? 0.3 : h > 15.4 ? clamp(0.55 - 0.12 * (h - 15.4)) : 0.75 }
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('wasserschloss-brick', 0x7d6456), floodlight: wall } as MaterialSpec },
      { part: m.red, material: { ...finish('wasserschloss-annex-brick', 0x966c5a), floodlight: wall } as MaterialSpec },
      { part: m.render, material: { ...finish('wasserschloss-render', 0xe3e0d7), floodlight: pale } as MaterialSpec },
      { part: m.slate, material: { ...finish('wasserschloss-slate', 0x5d6065) } },
      { part: m.copper, material: { ...finish('wasserschloss-verdigris', 0x9ccab2, 0.6), floodlight: cu } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
    ]
    const name = detail ? 'hamburg-wasserschloss.detail' : 'hamburg-wasserschloss'
    const glb = writeGlb('hamburg-wasserschloss', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB:`, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
