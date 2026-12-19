/**
 * Alter Wasserturm, Wismar: the last brick tower of the medieval town wall, in
 * the Lindengarten, later the town's water tower. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/wismar-alter-wasserturm.ts
 *
 * writes models/wismar-alter-wasserturm.glb (low) and .detail.glb (detail).
 *
 * Frame: x east, y north, z up, metres; bearing 4 (the flat west front of the
 * OSM outline). Origin 11.47054 E, 53.89447 N. y = 0 is the ground, DGM 7.4 in
 * the state grid, level to 0.4 m under the tower. Elevation 0.
 *
 * Features
 * 1. The plan: a flat front to the town, a half round to the field side.
 * 2. The steep bell-cast tile roof, hipped over the front and conical behind,
 *    with a lead tip and ball.
 * 3. Four pairs of white blind lancets under the eaves in front, two pairs on
 *    each flank.
 * 4. The raking buttress at the south end of the front; the tile-capped
 *    buttress block on each flank.
 * Secondary: battered foot and plinth ring, loophole slits, the shuttered
 * hatch in the roof, the door on the south flank, gutter. Detail only: brick
 * arches round the niches, wall anchors, downpipes, set-offs, shutter bars.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/130632644. Plan only.
 * - (c) GeoBasis-DE/M-V, DOM1 surface model and DGM bare earth, 1 m,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; digital
 *   orthophoto, https://www.geodaten-mv.de/dienste/adv_dop .
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), opened and used:
 *   "Wismar-2026-09-msu-1-8737.jpg", Matthias Süßen, 2026, CC BY-SA 4.0 (W)
 *   "Wismar Bauhofstrasse 15a.jpg", E-W, 2018, CC BY-SA 3.0 (W)
 *   "Wismar Lindengarten ehemaliger Wasserturm.JPG", Assenmacher, 2015,
 *     CC BY-SA 4.0 (NW)
 *   "Wismar Alter Wasserturm 2009-04-21 014.jpg" (W), "... 015.jpg" (SW),
 *     "... 2008-03-13 043.jpg" (NW), "... 2010-01-26 078.jpg" (E), Niteshift,
 *     CC BY 3.0
 *   "Wismar Stadtbefestigung Wasserturm.jpg", Oberlausitzerin64, 2015,
 *     CC BY-SA 4.0
 *   "Wismar Wasserturm.JPG", Vwpolonia75 (Jens K. Müller), 2009, CC BY 3.0
 *   "Wismar Bauhofstrasse 09.jpg", J.-H. Janßen, 2019, CC BY-SA 4.0
 *
 * Measured: plan (OSM), eaves about 13 m and roof apex about 20 m (DOM, its
 * 1 m cells blur the tip, checked against wall proportions in the photos). Estimated from photos scaled on those: niches,
 * buttresses, slits, door, hatch, ball. Colours: sampled from sunlit photos,
 * pulled to the palette.
 *
 * Simplified: the pattern of black glazed headers is left out; the slits stand
 * on the wall as dark panes.
 * Doubts: the north-east quarter is seen in one winter photo only. No night
 * photo was found; the tower is not known to be lit, so only the slits glow.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

const WX = -1.8, CY = 0.7, H = 3.1, XC = 1.35 // the front, the axis, half the width, the half round's centre
const EAVE = 13.0, APEX: V3 = [0.45, CY, 20.3]
const FOOT = 0.5, BATTER = 8.5 // how far the foot spreads, and up to where

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), dark = new Part(), white = new Part(), win = new Part()
  const AN = detail ? 4 : 3

  // ----- solids --------------------------------------------------------------
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a: V3, i: number) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) part.tri(pts[0], pts[i], pts[i + 1])
  }
  const area2 = (p: XY[]): number => p.reduce((s: number, a: XY, i: number) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  /** Ear clipping by index, for outlines with shoulders. */
  function ears(p: XY[]): [number, number, number][] {
    const ix = p.map((_: XY, i: number) => i), out: [number, number, number][] = []
    if (area2(p) < 0) ix.reverse()
    const cr = (a: XY, b: XY, c: XY): number => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (ix.length > 3) {
      let cut = false
      for (let i = 0; i < ix.length; i++) {
        const a = ix[(i + ix.length - 1) % ix.length], b = ix[i], c = ix[(i + 1) % ix.length]
        if (cr(p[a], p[b], p[c]) <= 1e-9) continue
        if (ix.some((q: number) => q !== a && q !== b && q !== c && cr(p[a], p[b], p[q]) >= -1e-9 && cr(p[b], p[c], p[q]) >= -1e-9 && cr(p[c], p[a], p[q]) >= -1e-9)) continue
        out.push([a, b, c]); ix.splice(i, 1); cut = true; break
      }
      if (!cut) ix.splice(0, 1)
    }
    out.push([ix[0], ix[1], ix[2]])
    return out
  }
  /** A closed body between two like outlines; `flat` is the outline in its own plane. */
  function span(part: Part, flat: XY[], a: V3[], b: V3[], skip: 'a' | 'b' | null = null) {
    const c: V3 = [0, 1, 2].map((k: number) => [...a, ...b].reduce((s: number, p: V3) => s + p[k], 0) / (2 * a.length)) as V3
    const d: V3 = [b[0][0] - a[0][0], b[0][1] - a[0][1], b[0][2] - a[0][2]]
    const sg = Math.sign(area2(flat)), n = a.length
    // The outline's outward side, from its winding and the two end planes.
    const tri = ears(flat)[0]
    const u = [1, 2].map((k: number): V3 => [0, 1, 2].map((m: number) => a[tri[k]][m] - a[tri[0]][m]) as V3)
    const nn: V3 = [u[0][1] * u[1][2] - u[0][2] * u[1][1], u[0][2] * u[1][0] - u[0][0] * u[1][2], u[0][0] * u[1][1] - u[0][1] * u[1][0]]
    const fwd = nn[0] * d[0] + nn[1] * d[1] + nn[2] * d[2] > 0 // counter-clockwise seen from b
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, q = [a[i], a[j], b[j], b[i]]
      if (sg > 0 === fwd) part.quad(q[0], q[1], q[2], q[3])
      else part.quad(q[3], q[2], q[1], q[0])
    }
    for (const [i, j, k] of ears(flat)) {
      if (skip !== 'a') poly(part, [a[i], a[j], a[k]], [-d[0], -d[1], -d[2]])
      if (skip !== 'b') poly(part, [b[i], b[j], b[k]], d)
    }
    return c
  }
  function spin(part: Part, cx: number, cy: number, prof: XY[], n = 6, phase = 0) {
    const ring = ([r, z]: XY): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n), z])
    for (let k = 0; k < prof.length - 1; k++) {
      const a = ring(prof[k]), b = ring(prof[k + 1])
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        if (prof[k][0] > 1e-6) part.tri(a[i], a[j], b[j])
        if (prof[k + 1][0] > 1e-6) part.tri(a[i], b[j], b[i])
      }
    }
    if (prof[0][0] > 1e-6) part.cap(ring(prof[0]), false)
    if (prof[prof.length - 1][0] > 1e-6) part.cap(ring(prof[prof.length - 1]), true)
  }

  /** The wall from a to b, seen from its right-hand (outer) side: s along it, h up, d out. */
  function wall(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), T: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], N: V3 = [T[1], -T[0], 0]
    const mT: V3 = [-T[0], -T[1], 0]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + T[0] * s + N[0] * d, a[1] + T[1] * s + N[1] * d, h]
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0.06) =>
      poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N)
    /** A pointed arch of real arcs: rise is its height over the springing, in widths. */
    const head = (c: number, w: number, apex: number, d: number, rise = 0.8, n = AN): V3[] => {
      const r = w / 2, H = w * rise, R = (r * r + H * H) / (2 * r), sp = apex - H, top = Math.atan2(H, R - r), pts: V3[] = []
      for (let i = 0; i <= 2 * n; i++) {
        const t = (i <= n ? i : 2 * n - i) / n, x = r - R + R * Math.cos(top * t)
        pts.push(P(c + (i <= n ? -x : x), sp + R * Math.sin(top * t), d))
      }
      return pts
    }
    const lancet = (part: Part, c: number, w: number, h0: number, apex: number, d = 0.06, rise = 0.8, n = AN) =>
      poly(part, [P(c + w / 2, h0, d), P(c - w / 2, h0, d), ...head(c, w, apex, d, rise, n)], N)
    const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, from = 0) => {
      poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N)
      poly(part, [P(s0, h0, from), P(s0, h0, d), P(s0, h1, d), P(s0, h1, from)], mT)
      poly(part, [P(s1, h0, from), P(s1, h0, d), P(s1, h1, d), P(s1, h1, from)], T)
      poly(part, [P(s0, h1, from), P(s1, h1, from), P(s1, h1, d), P(s0, h1, d)], [0, 0, 1])
      poly(part, [P(s0, h0, from), P(s1, h0, from), P(s1, h0, d), P(s0, h0, d)], [0, 0, -1])
    }
    const surround = (part: Part, c: number, w: number, h0: number, apex: number, t: number, d: number, rise = 0.8) => {
      const o = [P(c - w / 2 - t, h0, d), ...head(c, w + 2 * t, apex + t * 1.15, d, rise), P(c + w / 2 + t, h0, d)]
      const i = [P(c - w / 2, h0, d), ...head(c, w, apex, d, rise), P(c + w / 2, h0, d)]
      const back = (p: V3): V3 => [p[0] - N[0] * d, p[1] - N[1] * d, p[2]]
      const mid = P(c, (h0 + apex) / 2)
      for (let k = 0; k < o.length - 1; k++) {
        const jamb = k === 0 || k === o.length - 2
        const ow: V3 = [(o[k][0] + o[k + 1][0]) / 2 - mid[0] - N[0] * d, (o[k][1] + o[k + 1][1]) / 2 - mid[1] - N[1] * d, jamb ? 0 : Math.max(0, (o[k][2] + o[k + 1][2]) / 2 - (apex - w))]
        poly(part, [o[k], o[k + 1], i[k + 1], i[k]], N)
        poly(part, [o[k], o[k + 1], back(o[k + 1]), back(o[k])], ow)
        poly(part, [i[k], i[k + 1], back(i[k + 1]), back(i[k])], [-ow[0], -ow[1], -ow[2]])
      }
    }
    return { P, N, L, quad, lancet, block, surround }
  }

  /** The tower's outline grown by e, counter-clockwise from the north-west corner. */
  const N = detail ? 20 : 12
  const plan = (e: number, z: number, front = e): V3[] => {
    const out: V3[] = [[WX - front, CY + H + e, z], [WX - front, CY - H - e, z]]
    for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + Math.PI * i / N; out.push([XC + (H + e) * Math.cos(a), CY + (H + e) * Math.sin(a), z]) }
    return out
  }
  const stack = (part: Part, rings: V3[][], bottom: boolean, top: boolean) => {
    part.loft(rings)
    if (bottom) part.cap(rings[0], false)
    if (top) part.cap(rings[rings.length - 1], true)
  }

  // ===== The shaft, battered at the foot =====================================
  const batter = (z: number): number => Math.max(0, FOOT * (1 - z / BATTER))
  stack(brick, [plan(FOOT, 0), plan(0, BATTER), plan(0, EAVE)], true, true)
  // The plinth ring round the field side.
  {
    const ring = (e: number, z: number): V3[] => {
      const out: V3[] = []
      for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + Math.PI * i / N; out.push([XC + (H + e) * Math.cos(a), CY + (H + e) * Math.sin(a), z]) }
      return out
    }
    stack(brick, [ring(0.78, 0), ring(0.7, 2.25), ring(0.2, 2.65)], true, true)
  }

  // ===== The roof ============================================================
  {
    const eave = plan(0.45, EAVE), at = (k: number, z: number): V3[] => eave.map(([x, y]: V3): V3 => [APEX[0] + (x - APEX[0]) * k, APEX[1] + (y - APEX[1]) * k, z])
    stack(tile, [at(1, EAVE - 0.05), at(1, EAVE + 0.12), at(0.79, 14.4), at(0.6, 15.95), at(0.045, APEX[2])], false, true)
    // The gutter board closes the eaves from below.
    stack(dark, [plan(0.1, EAVE - 0.22), plan(0.39, EAVE - 0.12), plan(0.51, EAVE - 0.12), plan(0.51, EAVE + 0.06)], true, true)
    spin(dark, APEX[0], APEX[1], [[0.27, 20.0], [0.09, 20.65], [0.06, 21.1], [0.15, 21.18], [0.18, 21.32], [0.14, 21.46], [0.04, 21.52]], detail ? 10 : 8)
    // The hatch in the front slope, right of the middle.
    const y = -0.15, w = 0.62, xf = -1.72
    const o: XY[] = [[xf, 14.4], [xf, 15.4], [xf + 1.5, 15.95], [xf + 1.5, 14.4]]
    span(tile, o, o.map(([x, z]: XY): V3 => [x, y - w, z]), o.map(([x, z]: XY): V3 => [x, y + w, z]))
    const f = wall([xf, y + w], [xf, y - w])
    f.quad(dark, 0.06, f.L - 0.06, 14.55, 15.33)
    f.quad(white, 0.17, f.L - 0.17, 14.65, 15.23, 0.12)
    if (detail) for (const s of [0.45, 0.8]) f.quad(dark, s - 0.025, s + 0.025, 14.65, 15.23, 0.18)
  }

  // ===== Walls ===============================================================
  const W = wall([WX, CY + H], [WX, CY - H]) // s runs south
  const S = wall([WX, CY - H], [XC, CY - H]) // s runs east
  const Nn = wall([XC, CY + H], [WX, CY + H]) // s runs west
  const niches = (f: ReturnType<typeof wall>, c: number, top = 12.4) => {
    for (const g of [-1, 1]) {
      f.lancet(white, c + g * 0.295, 0.36, 9.2, top, 0.06, 0.7)
      if (detail) f.surround(brick, c + g * 0.295, 0.36, 9.2, top, 0.1, 0.13, 0.7)
    }
    if (detail) f.block(brick, c - 0.62, c + 0.62, 9.06, 9.2, 0.1)
  }
  for (const s of [1.04, 2.41, 3.77, 5.14]) niches(W, s)
  for (const x of [-1.05, 0.65]) { niches(S, x - WX); niches(Nn, XC - x) }
  // One of the south niches is opened as a window.
  S.lancet(win, -1.05 - WX + 0.295, 0.28, 10.1, 11.2, 0.13, 0.7)

  // The raking buttress.
  {
    const y0 = CY - H - 0.02, y1 = y0 + 0.95, o: XY[] = [[WX + 0.2, 0], [-4.05, 0], [-3.95, 0.35], [WX - 0.16, 6.1], [WX + 0.2, 6.1]]
    span(brick, o, o.map(([x, z]: XY): V3 => [x, y0, z]), o.map(([x, z]: XY): V3 => [x, y1, z]))
  }
  // The tile-capped blocks on the flanks.
  for (const g of [-1, 1]) {
    const f = g < 0 ? wall([-0.35, CY - H], [2.15, CY - H]) : wall([2.15, CY + H], [-0.35, CY + H])
    const D = 1.2, out: XY[] = [[-0.6, 0], [D + 0.36, 0], [D + 0.32, 1.5], [D + 0.14, 1.75], [D + 0.1, 4.5], [D - 0.04, 4.7], [D - 0.04, 8.35], [0, 9.0], [-0.6, 9.0]]
    span(brick, out, out.map(([d, h]: XY): V3 => f.P(0, h, d)), out.map(([d, h]: XY): V3 => f.P(f.L, h, d)))
    const k = 0.65 / (D - 0.04), lid: XY[] = [[-0.3, 9.0 + 0.3 * k], [D + 0.1, 8.35 - 0.14 * k], [D + 0.1, 8.57 - 0.14 * k], [-0.3, 9.22 + 0.3 * k]]
    span(tile, lid, lid.map(([d, h]: XY): V3 => f.P(-0.08, h, d)), lid.map(([d, h]: XY): V3 => f.P(f.L + 0.08, h, d)))
    const b = wall([f.P(0, 0, D - 0.04)[0], f.P(0, 0, D - 0.04)[1]], [f.P(f.L, 0, D - 0.04)[0], f.P(f.L, 0, D - 0.04)[1]])
    b.quad(win, b.L / 2 - 0.16, b.L / 2 + 0.16, 6.1, 7.1)
  }
  // Loopholes in the half round.
  for (const a of [-42, 4, 48]) {
    const t = a * Math.PI / 180, r = H * Math.cos(Math.PI / 2 / N) + batter(6.5), c: XY = [XC + r * Math.cos(t), CY + r * Math.sin(t)], u: XY = [-Math.sin(t) * 0.16, Math.cos(t) * 0.16]
    wall([c[0] - u[0], c[1] - u[1]], [c[0] + u[0], c[1] + u[1]]).block(win, 0, 0.32, 6.0, 7.0, 0.12, -0.15)
  }
  // The door beside the raking buttress.
  {
    const c = 0.78
    S.block(brick, c - 0.58, c + 0.58, 0, 2.75, 0.64)
    S.lancet(dark, c, 0.85, 0.15, 2.35, 0.7, 0.25)
  }

  if (detail) {
    // Forked wall anchors.
    const anchor = (f: ReturnType<typeof wall>, s: number, h: number) => {
      const d = batter(h - 0.45) + 0.07
      f.block(dark, s - 0.05, s + 0.05, h - 0.45, h + 0.3, d, -0.05)
      f.block(dark, s - 0.24, s + 0.24, h + 0.18, h + 0.3, d + 0.06, -0.05)
      for (const g of [-1, 1]) f.block(dark, s + g * 0.21 - 0.05, s + g * 0.21 + 0.05, h + 0.02, h + 0.18, d, -0.05)
    }
    anchor(W, 0.85, 7.6); anchor(W, 5.35, 7.3); anchor(W, 3.2, 5.0)
    // Downpipes.
    const sq: XY[] = [[0, 0], [0.11, 0], [0.11, 0.11], [0, 0.11]], pipe = (h: number, d: number): V3[] => sq.map(([a, b]: XY): V3 => S.P(0.12 + a, h, d + b))
    span(dark, sq.map(([a, b]: XY): XY => [a, -b]), pipe(0.2, FOOT + 0.03), pipe(BATTER, 0.05)); span(dark, sq.map(([a, b]: XY): XY => [a, -b]), pipe(BATTER - 0.02, 0.05), pipe(EAVE - 0.25, 0.05))
    const t = 60 * Math.PI / 180, p: XY = [XC + (H + 0.12) * Math.cos(t), CY + (H + 0.12) * Math.sin(t)]
    spin(dark, p[0], p[1], [[0.08, 6.5], [0.08, EAVE - 0.25]], 6)
    // The string of brick under the niches' eaves.
    for (const f of [W]) f.block(brick, 0.1, f.L - 0.1, 12.52, EAVE - 0.33, 0.1)
  }

  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: brick, material: finish('wismar-brick', 0xa6735f) },
    { part: tile, material: finish('clay-tile', 0xbb6b50) },
    { part: dark, material: finish('dark-timber', 0x6a6266) },
    { part: white, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
  ]
  return parts
}

if (import.meta.main) {
  const id = 'wismar-alter-wasserturm'
  await Bun.write(`models/${id}.glb`, writeGlb(id, build(false)))
  await Bun.write(`models/${id}.detail.glb`, writeGlb(id, build(true)))
}
