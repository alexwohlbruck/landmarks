/**
 * Wasserturm am Turnplatz, Wismar: the neo-Gothic brick water tower of the
 * former waterworks, opened in 1897. Not the old water tower in the
 * Lindengarten (wismar-alter-wasserturm). Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/wismar-wasserturm-1897.ts
 *
 * writes models/wismar-wasserturm-1897.glb (low) and .detail.glb (detail).
 *
 * Frame: x, y in plan, z up, metres; bearing 27.5, the axis of the machine hall
 * beside it and of the tower's four bays. z = 0 is the ground, 11.0 m in the
 * state grid, level to 0.2 m. Origin 11.471165 E, 53.888156 N, the centre of
 * the OSM circle. Elevation 0.
 *
 * Features
 * 1. The round, slightly flared shaft and the wider tank storey on a ring of
 *    dark brackets.
 * 2. Four projecting window bays, each between two striped piers with spires,
 *    under a stepped gable; the tile-capped battlement between them.
 * 3. Green glazed brick: the zigzag band at the foot, the diamonds under the
 *    arch frieze, the slanted band and lines round the tank storey.
 * 4. The frieze of pointed arches.
 * Secondary: triple lancets and single lancets under each bay, nine small
 * windows at the foot, the plastered plinth with its glazed ledge, the gabled
 * porch to the street, the flat roof cone. Detail only: striping of piers,
 * brackets and jambs, paired lights, small triangles in the zigzag, the mast.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/89704407, a circle of 6.9 m.
 * - (c) GeoBasis-DE/M-V: DOM1 surface model and DGM bare earth, 1 m,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; digital
 *   orthophoto, .../adv_dop ; cadastre (ALKIS), .../alkis_wms (a free-standing
 *   circle of 6.7 m; the machine hall stands 4 m off).
 * - Published: opened in November 1897, shut down in 1967, 28 m or 33.78 m
 *   high, https://de.wikipedia.org/wiki/Wasserturm_Wismar
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), opened and used:
 *   "Wismar Wasserturm 2022.jpg", Oberlausitzerin64, CC BY-SA 4.0 (SW)
 *   "Wismar Wasserturm 1.jpg", Oberlausitzerin64, 2015, CC BY-SA 4.0 (SE)
 *   "Wismar - Wasserturm Wismar - 20190911103500.png", Cimornocebo, 2019,
 *     CC BY-SA 4.0 (E)
 *   "Wismar Wasserturm 2008-03-13 017.jpg" (S), "... 2008-06-10 045.jpg" (NW),
 *     "... 2009-04-21 011.jpg" (SW), Niteshift, CC BY 3.0
 *   "Wismar Wasserturm am Turnplatz 2009-04-09 2.jpg", Detlef Schmidt,
 *     CC BY 3.0 (NW, the porch)
 *   "Wismar, Werkstraße-Turnplatz, Wasserwerk, Gebäude mit Wasserturm(1).JPG",
 *     Malchen53, 2013, CC BY-SA 3.0 (N)
 *
 * Measured: roof edge 29.4 m and apex 30.7 m, tank storey radius 6.05 m (DOM);
 * foot (OSM, ALKIS); the bays' directions (orthophoto shadows, and the hall
 * seen behind the tower in three photos). Scaled from the upright 2015 photo
 * between the ground and the battlement: every band, window and bracket, the
 * shaft's taper, the spires (33.6 m with the ball; published 33.78 m). The
 * published 28 m fits no edge that could be measured.
 *
 * Simplified: two spires are broken off in the photos; all eight are drawn
 * whole. Doubts: the porch is missing from the surface model, which is
 * unreliable in that shadow; it stands in the photos up to 2022. The bay to
 * the hall is seen only obliquely and is drawn like the others. The spacing
 * of the foot windows is 34 to 39 degrees in photos; 36 is used. No night
 * photo was found; only the windows glow.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
const RAD = Math.PI / 180

/** The wall's radius by height: flared foot, then a slow taper. */
const SHAFT: XY[] = [[0, 6.62], [2.2, 6.55], [5, 6.2], [7, 5.97], [10, 5.8], [18, 5.55], [24.5, 5.52]]
const DRUM = 6.05, DRUM0 = 24.5, WALK = 30.0
const radius = (z: number): number => {
  if (z > DRUM0) return DRUM
  for (let i = 1; i < SHAFT.length; i++) if (z <= SHAFT[i][0]) {
    const [z0, r0] = SHAFT[i - 1], [z1, r1] = SHAFT[i]
    return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
  }
  return 5.52
}

function build(detail: boolean) {
  const brick = new Part(), deep = new Part(), glaze = new Part(), roof = new Part(), win = new Part(), trim = new Part()
  const SEG = detail ? 48 : 24, W = 2 * Math.PI / SEG, AN = detail ? 5 : 3

  // ----- helpers -------------------------------------------------------------
  /** A point at azimuth a (clockwise from +y, radians) on a circle of the wall's own facets. */
  const at = (a: number, r: number, z: number): V3 => {
    const f = ((a % W) + W) % W, k = r * Math.cos(W / 2) / Math.cos(f - W / 2)
    return [k * Math.sin(a), k * Math.cos(a), z]
  }
  const on = (a: number, z: number, d: number): V3 => at(a, radius(z) + d, z)
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a: V3, i: number) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) part.tri(pts[0], pts[i], pts[i + 1])
  }
  /** A convex prism from outline a to the like outline b. */
  function prism(part: Part, a: V3[], b: V3[], ends = true) {
    const c = [0, 1, 2].map((k: number) => [...a, ...b].reduce((s: number, p: V3) => s + p[k], 0) / (2 * a.length))
    const face = (q: V3[]) => {
      const m = [0, 1, 2].map((k: number) => q.reduce((s: number, p: V3) => s + p[k], 0) / q.length)
      poly(part, q, [m[0] - c[0], m[1] - c[1], m[2] - c[2]])
    }
    if (ends) { face(a); face(b) }
    a.forEach((_: V3, i: number) => { const j = (i + 1) % a.length; face([a[i], a[j], b[j], b[i]]) })
  }
  /** Rings of [r, z] turned round the axis, smooth-shaded; outside is to the right of the way up. */
  function turn(part: Part, prof: XY[]) {
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], l = Math.hypot(r1 - r0, z1 - z0), nr = (z1 - z0) / l, nz = -(r1 - r0) / l
      for (let i = 0; i < SEG; i++) {
        const a = i * W, b = a + W, n = (t: number): V3 => [nr * Math.sin(t), nr * Math.cos(t), nz]
        const p0 = at(a, r0, z0), p1 = at(b, r0, z0), q0 = at(a, r1, z1), q1 = at(b, r1, z1), uv = [0, 0]
        if (r0 > 1e-6) part.tri(p0, p1, q1, uv, uv, uv, [n(a), n(b), n(b)])
        if (r1 > 1e-6) part.tri(p0, q1, q0, uv, uv, uv, [n(a), n(b), n(a)])
      }
    }
  }
  /** A proud band round the wall. */
  const ring = (part: Part, z0: number, z1: number, d = 0.07) => turn(part, [[radius(z0) - 0.05, z0], [radius(z0) + d, z0], [radius(z1) + d, z1], [radius(z1) - 0.05, z1]])
  /** A bar of width t on the wall between two points given as [azimuth, height]. */
  const bar = (part: Part, p: XY, q: XY, t: number, d = 0.07) => {
    const n = Math.max(1, Math.ceil(Math.abs(q[0] - p[0]) / (detail ? 0.1 : 0.2))), r = radius((p[1] + q[1]) / 2)
    const l = Math.hypot((q[0] - p[0]) * r, q[1] - p[1]), h = t / 2 * l / Math.max(0.01, Math.abs(q[0] - p[0]) * r)
    for (let i = 0; i < n; i++) {
      const s = (k: number): XY => [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]
      const a = s(i), b = s(i + 1), m = (a[0] + b[0]) / 2
      poly(part, [on(a[0], a[1] - h, d), on(b[0], b[1] - h, d), on(b[0], b[1] + h, d), on(a[0], a[1] + h, d)], [Math.sin(m), Math.cos(m), 0])
    }
  }
  /** A pointed outline, from the right foot round to the left: [across, height]. */
  const lancet = (w: number, z0: number, apex: number, rise = 0.95, n = AN): XY[] => {
    const r = w / 2, H = w * rise, R = (r * r + H * H) / (2 * r), sp = apex - H, top = Math.atan2(H, R - r), out: XY[] = [[r, z0]]
    for (let i = 0; i <= 2 * n; i++) { const t = (i <= n ? i : 2 * n - i) / n, x = r - R + R * Math.cos(top * t); out.push([i <= n ? x : -x, sp + R * Math.sin(top * t)]) }
    out.push([-r, z0])
    return out
  }
  const flat = (part: Part, a: number, o: XY[], d: number, off = 0) => poly(part, o.map(([x, z]: XY): V3 => on(a - (x + off) / radius(z), z, d)), [Math.sin(a), Math.cos(a), 0])
  /** A straight frame standing at azimuth a: s to the right seen from outside, r out from the axis. */
  const frame = (a: number) => {
    const N: V3 = [Math.sin(a), Math.cos(a), 0], T: V3 = [-Math.cos(a), Math.sin(a), 0]
    const P = (s: number, r: number, z: number): V3 => [N[0] * r + T[0] * s, N[1] * r + T[1] * s, z]
    const box = (part: Part, s0: number, s1: number, r0: number, r1: number, z0: number, z1: number) => {
      const q = (z: number): V3[] => [P(s0, r0, z), P(s1, r0, z), P(s1, r1, z), P(s0, r1, z)]
      prism(part, q(z0), q(z1))
    }
    const face = (part: Part, o: XY[], r: number, off = 0) => poly(part, o.map(([s, z]: XY): V3 => P(s + off, r, z)), N)
    return { N, T, P, box, face }
  }
  const BAYS = [0, 90, 180, 270].map((d: number) => d * RAD)

  // ===== Shaft ===============================================================
  turn(deep, [[7.0, 0], [6.95, 1.95]])
  turn(glaze, [[6.95, 1.92], [7.08, 1.92], [7.08, 2.02], [6.5, 2.3]])
  turn(brick, SHAFT.slice(1).filter(([z]: XY) => z < 23).map(([z, r]: XY): XY => [r, z]).concat([[radius(23), 23]]))
  turn(deep, [[5.52, 23], [5.52, DRUM0]])

  // The zigzag band at the foot.
  const t1 = detail ? 0.2 : 0.3
  ring(glaze, 5.0, 5.0 + t1); ring(glaze, 6.7 - t1, 6.7)
  {
    const n = 20, s = 2 * Math.PI / n, lo = 5.0 + t1, hi = 6.7 - t1
    for (let i = 0; i < n; i++) {
      const a = i * s
      bar(glaze, [a, lo + 0.06], [a + s / 2, hi - 0.06], detail ? 0.15 : 0.27); bar(glaze, [a + s / 2, hi - 0.06], [a + s, lo + 0.06], detail ? 0.15 : 0.27)
      if (detail) {
        const c = a + s / 2, w = 0.3 / 6.1
        poly(glaze, [on(c - w, lo, 0.07), on(c + w, lo, 0.07), on(c, lo + 0.34, 0.07)], [Math.sin(c), Math.cos(c), 0])
        poly(glaze, [on(a - w, hi, 0.07), on(a + w, hi, 0.07), on(a, hi - 0.34, 0.07)], [Math.sin(a), Math.cos(a), 0])
      }
    }
  }
  // The diamonds under the frieze.
  ring(glaze, 21.18, 21.4)
  {
    const n = detail ? 44 : 24, s = 2 * Math.PI / n, hi = 21.18, lo = 19.75
    for (let i = 0; i < n; i++) {
      const a = i * s, N: V3 = [Math.sin(a), Math.cos(a), 0]
      if (detail) {
        const m = (hi + lo) / 2
        for (const g of [-1, 1]) { bar(glaze, [a, lo], [a + g * s / 2, m], 0.12); bar(glaze, [a + g * s / 2, m], [a, hi - 0.06], 0.12) }
        poly(glaze, [on(a - 0.14 / 5.5, m, 0.07), on(a, m - 0.16, 0.07), on(a + 0.14 / 5.5, m, 0.07), on(a, m + 0.16, 0.07)], N)
      } else poly(glaze, [on(a - s * 0.36, 20.45, 0.07), on(a, 19.8, 0.07), on(a + s * 0.36, 20.45, 0.07), on(a, 21.1, 0.07)], N)
    }
  }
  // The frieze of pointed arches: a thicker skin cut out over blind arches.
  {
    const n = 24, s = 2 * Math.PI / n, D = 0.2, top = 23.05, foot = 21.5, pier = 0.2 / 5.5
    const w = (s - pier) * 5.5, arch = lancet(w, foot, 22.45, 0.64, detail ? 4 : 2).slice(1, -1), ringT = detail ? 0.3 : 0.26
    for (let i = 0; i < n; i++) {
      const c = i * s, N: V3 = [Math.sin(c), Math.cos(c), 0]
      const A = arch.map(([x, z]: XY): XY => [c + x / 5.5, z]), up = (z: number): number => Math.min(top - 0.12, z + ringT)
      for (let k = 0; k < A.length - 1; k++) {
        const [a0, z0] = A[k], [a1, z1] = A[k + 1]
        poly(deep, [on(a0, z0, D), on(a1, z1, D), on(a1, up(z1), D), on(a0, up(z0), D)], N)
        poly(brick, [on(a0, up(z0), D), on(a1, up(z1), D), on(a1, top, D), on(a0, top, D)], N)
        poly(deep, [on(a0, z0, D), on(a1, z1, D), on(a1, z1, -0.05), on(a0, z0, -0.05)], [0, 0, -1])
      }
      // The pier between this arch and the next, on its little bracket.
      const p0 = A[0][0], p1 = c + s - (A[0][0] - c), zs = A[0][1], m = (p0 + p1) / 2, M: V3 = [Math.sin(m), Math.cos(m), 0]
      poly(deep, [on(p0, zs, D), on(p1, zs, D), on(p1, up(zs), D), on(p0, up(zs), D)], M)
      poly(brick, [on(p0, up(zs), D), on(p1, up(zs), D), on(p1, top, D), on(p0, top, D)], M)
      const z2 = 21.42, e = 0.07 / 5.5
      prism(glaze, [on(p0 - e, z2, -0.05), on(p1 + e, z2, -0.05), on(p1 + e, z2, 0.1), on(p0 - e, z2, 0.1)], [on(p0 - e, zs + 0.02, -0.05), on(p1 + e, zs + 0.02, -0.05), on(p1 + e, zs + 0.02, D + 0.08), on(p0 - e, zs + 0.02, D + 0.08)])
    }
    turn(brick, [[radius(top) + D, top], [radius(top) - 0.05, top]])
  }

  // ===== The bracket ring ====================================================
  {
    const n = detail ? 48 : 28, s = 2 * Math.PI / n, hw = s * 0.31, tiers = detail ? 6 : 1, z0 = 23.05, z1 = DRUM0
    for (let i = 0; i < n; i++) for (let k = 0; k < tiers; k++) {
      const a = (i + 0.5) * s, za = z0 + (z1 - z0) * k / tiers, zb = z0 + (z1 - z0) * (k + 1) / tiers
      const d0 = detail ? 0.22 + 0.075 * (k + 0.5) : 0.2, d1 = detail ? d0 : 0.62
      const q = (z: number, d: number): V3[] => [at(a - hw, 5.45, z), at(a + hw, 5.45, z), at(a + hw, 5.52 + d, z), at(a - hw, 5.52 + d, z)]
      const part = k % 2 ? deep : glaze, lo = q(za, d0), hi = q(zb, d1), N: V3 = [Math.sin(a), Math.cos(a), 0], T: V3 = [Math.cos(a), -Math.sin(a), 0]
      poly(part, [lo[3], lo[2], hi[2], hi[3]], N)
      poly(part, [lo[1], lo[2], hi[2], hi[1]], T); poly(part, [lo[0], lo[3], hi[3], hi[0]], [-T[0], -T[1], 0])
      poly(part, lo, [0, 0, -1])
    }
    turn(deep, [[5.5, DRUM0], [DRUM + 0.1, DRUM0]])
    turn(glaze, [[DRUM + 0.1, DRUM0], [DRUM + 0.1, DRUM0 + 0.22], [DRUM - 0.02, DRUM0 + 0.22]])
  }

  // ===== Tank storey, parapet, roof ==========================================
  turn(brick, [[DRUM, DRUM0 + 0.1], [DRUM, WALK], [5.6, WALK], [5.6, 29.3]])
  turn(roof, [[5.7, 29.4], [0.8, 30.55]])
  turn(trim, [[0.9, 30.4], [0.9, 30.8], [0, 31.0]])
  ring(glaze, 25.72, 25.72 + (detail ? 0.2 : 0.28))
  if (detail) ring(glaze, 26.12, 26.26)
  const zb = 28.3, zt = 29.3, tb = detail ? 0.18 : 0.26
  ring(glaze, zb, zb + tb); ring(glaze, zt, zt + tb)
  for (const b of BAYS) {
    const n = detail ? 9 : 5
    for (let i = 0; i < n; i++) {
      const a = b + (19 + 53 * (i + 0.5) / n) * RAD, h = 3.4 * RAD
      bar(glaze, [a + h, zb + tb], [a - h, zt], detail ? 0.13 : 0.22)
    }
    // The battlement between two bays.
    const m = detail ? 7 : 5, p = 55 / m
    for (let i = 0; i < m; i++) {
      const a = b + (17.5 + p * (i + 0.5)) * RAD, w = p * 0.31 * RAD
      const q = (g: number, r0: number, r1: number, z: number): V3[] => [at(a - w - g, r0, z), at(a + w + g, r0, z), at(a + w + g, r1, z), at(a - w - g, r1, z)]
      prism(brick, q(0, 5.6, DRUM, WALK - 0.05), q(0, 5.6, DRUM, 30.46))
      prism(glaze, q(0.012, 5.5, DRUM + 0.13, 30.42), q(0.004, 5.66, DRUM - 0.04, 30.74))
    }
  }

  // ===== Windows =============================================================
  for (const b of BAYS) {
    // A single lancet between the bays.
    const c = b + 45 * RAD
    flat(win, c, lancet(0.62, 26.5, 28.22), 0.07)
    if (detail) flat(deep, c, [[0.42, 26.34], [0.42, 26.48], [-0.42, 26.48], [-0.42, 26.34]], 0.12)
    // Three lights under the bay, in striped jambs.
    const rows = detail ? 8 : 4, th = detail ? 0.14 : 0.26
    for (let i = 0; i < rows; i++) {
      const z = 16.75 + (18.35 - 16.75) * i / (rows - 1)
      for (const [x0, x1] of [[0.27, 0.67], [1.21, 1.5]]) for (const g of [-1, 1]) flat(glaze, b, [[g * x0, z], [g * x1, z], [g * x1, z + th], [g * x0, z + th]], 0.07)
    }
    flat(win, b, lancet(0.52, 16.62, 19.35), 0.13)
    for (const g of [-1, 1]) flat(win, b, lancet(0.52, 16.62, 18.8), 0.13, g * 0.94)
    const fs = frame(b), rs = radius(16.5)
    fs.box(glaze, -1.5, 1.5, rs - 0.5, rs + 0.16, 16.36, 16.58)
    // One light halfway down.
    flat(win, b, lancet(0.6, 9.0, 10.75), 0.07)
    if (detail) { const f = frame(b), r = radius(8.9); f.box(deep, -0.42, 0.42, r - 0.3, r + 0.14, 8.8, 8.97) }
  }
  for (let i = 0; i < 10; i++) {
    if (i === 5) continue // behind the porch
    const a = (106.5 + 36 * i) * RAD, o: XY[] = [[0.3, 2.9], [0.3, 4.28], [0, 4.42], [-0.3, 4.28], [-0.3, 2.9]]
    flat(win, a, o, 0.07)
    if (detail) flat(deep, a, [[0.4, 2.74], [0.4, 2.88], [-0.4, 2.88], [-0.4, 2.74]], 0.12)
  }

  // ===== The four bays =======================================================
  for (const b of BAYS) {
    const f = frame(b), F = 6.28, w = 1.5
    f.box(brick, -w, w, 5.5, F, 26, 30.45)
    f.box(brick, -0.62, 0.62, 5.66, F, 30.4, 31.75)
    const cap = (s0: number, s1: number, r: number, z: number) => {
      const q = (g: number, h: number): V3[] => [f.P(s0 - g, r - g, h), f.P(s1 + g, r - g, h), f.P(s1 + g, F + g, h), f.P(s0 - g, F + g, h)]
      prism(glaze, q(0.1, z - 0.03), q(-0.08, z + 0.22))
    }
    cap(-0.62, 0.62, 5.66, 31.75)
    for (const g of [-1, 1]) cap(Math.min(g * 0.74, g * 1.06), Math.max(g * 0.74, g * 1.06), 5.6, 30.45)
    f.box(glaze, -1.85, 1.85, 5.6, 6.82, 25.72, 26.02)
    for (const g of [-1, 1]) {
      // Pier set cornerwise, on a tapering bracket, with its spire and ball.
      const c = g * 1.5, R = 6.34, sq = (e: number, z: number): V3[] => [f.P(c - e, R, z), f.P(c, R - e, z), f.P(c + e, R, z), f.P(c, R + e, z)]
      prism(glaze, sq(0.1, 25.0), sq(0.46, 25.75))
      const n = detail ? 18 : 1
      for (let k = 0; k < n; k++) prism(k % 2 ? brick : glaze, sq(0.42, 26 + 5.7 * k / n), sq(0.42, 26 + 5.7 * (k + 1) / n), false)
      prism(brick, sq(0.52, 31.68), sq(0.52, 32.05))
      prism(glaze, sq(0.46, 32.03), sq(0.07, detail ? 33.3 : 33.56))
      if (detail) prism(glaze, sq(0.17, 33.22), sq(0.17, 33.56))
      // Windows: two bays of paired lights under an eye.
      const m = g * 0.56
      const eye = (r: number): XY[] => Array.from({ length: detail ? 14 : 10 }, (_: unknown, i: number): XY => { const t = 2 * Math.PI * i / (detail ? 14 : 10); return [r * Math.cos(t), 29.2 + r * Math.sin(t)] })
      if (detail) {
        for (const h of [-1, 1]) {
          f.face(win, lancet(0.33, 26.2, 28.72), F + 0.06, m + h * 0.215)
          for (const k of [-1, 1]) f.face(brick, [[0, 27.5], [0.165, 27.3], [0.165, 27.42], [0, 27.64]].map(([s, z]: number[]): XY => [k * s, z]), F + 0.13, m + h * 0.215)
        }
        f.face(deep, eye(0.4), F + 0.07, m)
        f.face(win, eye(0.26), F + 0.14, m)
      } else {
        f.face(win, lancet(0.74, 26.2, 28.6), F + 0.06, m)
        f.face(win, eye(0.32), F + 0.06, m)
      }
    }
    if (detail) for (let k = 0; k < 8; k++) f.box(glaze, -0.13, 0.13, F - 0.1, F + 0.07, 26.2 + 0.32 * k, 26.34 + 0.32 * k)
  }

  // ===== The porch to the street =============================================
  {
    const f = frame(270 * RAD), w = 1.35, F = 8.55, B = 5.8, e = 4.9, g = 6.75
    const o: XY[] = [[-w, 0], [w, 0], [w, e], [0, g], [-w, e]]
    prism(brick, o.map(([s, z]: XY): V3 => f.P(s, B, z)), o.map(([s, z]: XY): V3 => f.P(s, F, z)))
    for (const k of [-1, 1]) {
      const slab = (part: Part, r0: number, r1: number, t: number, s1: number) => {
        const m = (g - e) / w, q = (r: number): V3[] => [f.P(0, r, g + 0.02), f.P(0, r, g + t), f.P(k * s1, r, g + t - m * s1), f.P(k * s1, r, g + 0.02 - m * s1)]
        prism(part, q(r0), q(r1))
      }
      slab(roof, B, F - 0.3, 0.16, w + 0.12); slab(glaze, F - 0.3, F + 0.08, 0.26, w + 0.18)
    }
    f.box(brick, -0.36, 0.36, F - 0.62, F + 0.14, 6.2, 7.75)
    prism(glaze, [f.P(-0.46, F - 0.7, 7.72), f.P(0.46, F - 0.7, 7.72), f.P(0, F - 0.7, 8.35)], [f.P(-0.46, F + 0.22, 7.72), f.P(0.46, F + 0.22, 7.72), f.P(0, F + 0.22, 8.35)])
    f.face(glaze, lancet(1.5, 0, 3.75), F + 0.06)
    f.face(roof, lancet(1.1, 0, 3.45), F + 0.13)
  }
  // The aerial on the roof: a thin rod (no flag flies here in any photo, 2008 to 2022), kept
  // slim so it doesn't read as a bare flagpole.
  if (detail) prism(roof, [[0.4, 0.05, 30.6], [0.47, 0.17, 30.6], [0.33, 0.17, 30.6]], [[0.4, 0.09, 36], [0.43, 0.15, 36], [0.37, 0.15, 36]])

  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: brick, material: finish('wismar-red-brick', 0xaa6b56) },
    { part: deep, material: finish('dark-brick', 0x875f54) },
    { part: glaze, material: finish('green-glazed-brick', 0x4b5c54) },
    { part: roof, material: finish('roof-felt', 0x7d8085) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
  ]
  return parts
}

if (import.meta.main) {
  const id = 'wismar-wasserturm-1897'
  await Bun.write(`models/${id}.glb`, writeGlb(id, build(false)))
  await Bun.write(`models/${id}.detail.glb`, writeGlb(id, build(true)))
}
