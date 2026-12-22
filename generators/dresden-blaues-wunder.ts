/**
 * Loschwitzer Brücke, Dresden, known as the Blaues Wunder: the riveted steel
 * bridge over the Elbe between Blasewitz and Loschwitz, built 1891-93 to
 * designs by Claus Koepcke and Hans Manfred Krüger.
 *
 *   bun generators/dresden-blaues-wunder.ts
 *
 * Frame: x across (upstream, south-east, +), y along the bridge towards
 * Loschwitz, z up, metres; anchor 13.81006, 51.05337, bearing 58.2. z = 0 is
 * the lowest map terrain under the bridge, the Elbe at 105.5 m above sea
 * level.
 *
 * Measured
 * - Plan: OSM way/376265021 with its lookouts at the pylons and mid-span, the
 *   road and footway ways, and the DOP20 orthophoto.
 * - Heights: DOM1 (GeoSN). The line of the top chord every metre (CHORD), the
 *   cross struts between the trusses, the roofs on the pylons (145.0 m) and
 *   the roadway (ROAD). Ground: DGM1.
 * - Clearance under mid-span: OSM's seamark node, 11.3 m, puts the underside
 *   about 1.9 m below the roadway.
 *
 * Published: main span 146.68 m between the pylons, 280 m in all, roadway
 * 10.2 m between the trusses, 12 m wide before the footways went outside,
 * hinges at mid-span and on the pylons.
 *
 * Read from photos: which panel points the struts and the diagonals join, the
 * laced strings at half height, stair cages and their two balconies, the
 * canopies, brackets, railings, lanterns and the stone piers. Widths of the
 * members are estimated from them. The bays of the low girder at mid-span are
 * evenly spaced here. The abutments are plain: no photo shows them clear.
 *
 * Roadway heights: OSM has no `ele` on the road, so the map guesses its deck.
 * The model is built to the ROAD table; those are the values to tag. The
 * asphalt is the map's: the model has a slab 0.32 m under it and draws the
 * footways, asphalt downstream and timber upstream.
 *
 * Left out: the scaffolds of the repair of 2025-26, signs, wires, graffiti.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, sub, cross, len, lerp, type V3, type MaterialSpec } from './mesh'
import { piecewise } from './bridge-kit'

const SEA = 105.5
const road0 = piecewise([
  [-152, 116.5], [-140, 116.9], [-132, 117.1], [-124, 117.2], [-116, 117.4], [-104, 117.8], [-92, 118.05], [-80, 118.35], [-64, 118.58],
  [-44, 118.72], [-20, 118.82], [4.75, 118.88], [28, 118.78], [52, 118.68], [72, 118.55], [88, 118.35], [104, 118.0], [120, 117.6], [132, 117.35], [148, 117.2],
])
const road = (y: number) => road0(y) - SEA

const MID = 4.75, PYLON = 73.34, TRUSS = 5.9
/** Top of the upper chord by distance from the pylon, towards mid-span and towards the bank. */
const CHORD = {
  main: piecewise([[0, 141.8], [6.4, 139.5], [12.7, 136.7], [19, 133.9], [25.4, 131.3], [31.8, 128.5], [38.2, 126.0], [42.3, 124.5], [50, 122.1], [56, 121.0], [80, 121.0]]),
  side: piecewise([[0, 141.8], [6.4, 139.3], [12.7, 136.4], [19, 133.4], [25.4, 130.4], [31.8, 127.6], [38.2, 125.1], [42.3, 123.5], [49.5, 120.7], [55.5, 118.6]]),
}
/** Panel points on the chord, and where the strut and the diagonal from each one meet the deck. */
const NODES = [6.4, 12.7, 19, 25.4, 31.8, 38.2, 42.3]
const STRUT = [6.8, 14.4, 22.2, 29.5, 36.0, 42.0, 45.8]
const DIAG = [NaN, 2.2, 9.0, 17.4, 25.8, 32.8, 38.8]
/** Ends of the trusses, their covers and the deck, by distance from the pylon; the deck runs further at Blasewitz. */
const SIDE_END = 55.5, COVER_END = 60.05
const deckEnd = (e: number) => (e < 0 ? 65.3 : 60.9)

const bump = (y: number, at: number, half: number) => (Math.abs(y - at) < half ? Math.cos(((y - at) / half) * (Math.PI / 2)) ** 2 : 0)
/** Distance of the outer railing from the axis: wider downstream (-x), with lookouts at the pylons and mid-span. */
const outer = (s: number, y: number) =>
  (s < 0 ? 9.75 : 9.05) + 1.7 * (bump(y, MID - PYLON, 9) + bump(y, MID + PYLON, 9)) + 1.15 * bump(y, MID, 9)
/** And of the inner one, which goes round the stair cages. */
const inner = (y: number) => 6.75 + 1.35 * (bump(y, MID - PYLON, 4.5) + bump(y, MID + PYLON, 4.5))

function build(detail: boolean): { part: Part; material: MaterialSpec }[] {
  const steel = new Part(), blue = new Part(), dark = new Part(), stone = new Part(), wood = new Part(), lamp = new Part()

  // ---- helpers ----------------------------------------------------------
  const unit = (v: V3): V3 => {
    const l = len(v) || 1
    return [v[0] / l, v[1] / l, v[2] / l]
  }
  /** A convex polygon turned to face `n`: flat, or with one given normal. */
  const poly = (p: Part, pts: V3[], n: V3, as?: V3) => {
    let g: V3 = [0, 0, 0]
    for (let i = 1; i < pts.length - 1; i++) {
      const c = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))
      g = [g[0] + c[0], g[1] + c[1], g[2] + c[2]]
    }
    const back = g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0, r = back ? [...pts].reverse() : pts
    const m = as ?? unit(back ? [-g[0], -g[1], -g[2]] : g)
    for (let i = 1; i < r.length - 1; i++) if (len(cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))) > 1e-6) p.tri(r[0], r[i], r[i + 1], undefined, undefined, undefined, [m, m, m])
  }
  /**
   * A solid bar from a to b: `w` wide across the bridge or, for a bar that
   * itself runs across, along it; `h` the other way. Every bar is closed.
   */
  const bar = (p: Part, a: V3, b: V3, w: number, h: number, caps = true) => {
    const d = unit(sub(b, a)), side: V3 = Math.abs(d[0]) > 0.75 ? [0, 1, 0] : [1, 0, 0]
    const v = unit(cross(d, side)), u = unit(cross(v, d))
    const at = (q: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => q[k] + (u[k] * i * w) / 2 + (v[k] * j * h) / 2) as V3
    const c: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]], n: V3[] = [[-v[0], -v[1], -v[2]], u, v, [-u[0], -u[1], -u[2]]]
    for (let i = 0; i < 4; i++) {
      const [p0, p1] = [c[i], c[(i + 1) % 4]]
      poly(p, [at(a, ...p0), at(a, ...p1), at(b, ...p1), at(b, ...p0)], n[i], n[i])
    }
    if (caps) {
      poly(p, c.map((q) => at(a, ...q)), [-d[0], -d[1], -d[2]])
      poly(p, c.map((q) => at(b, ...q)), d)
    }
  }
  /** A slender three-sided rod, closed at neither end: both ends sit inside other members. */
  const rod = (p: Part, a: V3, b: V3, r: number) => {
    const d = unit(sub(b, a)), side: V3 = Math.abs(d[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1], u = unit(cross(d, side)), v = unit(cross(d, u))
    const dir = [0, 1, 2].map((i): V3 => {
      const t = (i / 3) * 2 * Math.PI + 0.5
      return [0, 1, 2].map((k) => u[k] * Math.cos(t) + v[k] * Math.sin(t)) as V3
    })
    const at = (q: V3, i: number): V3 => [0, 1, 2].map((k) => q[k] + dir[i][k] * r) as V3
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3
      p.tri(at(a, i), at(a, j), at(b, j), undefined, undefined, undefined, [dir[i], dir[j], dir[j]])
      p.tri(at(a, i), at(b, j), at(b, i), undefined, undefined, undefined, [dir[i], dir[j], dir[i]])
    }
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    poly(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    poly(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    poly(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
    poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  /** Rings [half width x, half width y, z] of an n-gon round a point, closed at both ends. */
  const turned = (p: Part, x: number, y: number, rings: [number, number][], n: number, turn = 0.5) => {
    const at = (k: number, i: number): V3 => {
      const a = ((i + turn) / n) * 2 * Math.PI
      return [x + rings[k][0] * Math.cos(a), y + rings[k][0] * Math.sin(a), rings[k][1]]
    }
    for (let k = 0; k < rings.length - 1; k++)
      for (let i = 0; i < n; i++) {
        const a = ((i + turn + 0.5) / n) * 2 * Math.PI
        poly(p, [at(k, i), at(k, i + 1), at(k + 1, i + 1), at(k + 1, i)], [Math.cos(a), Math.sin(a), (rings[k][0] - rings[k + 1][0]) * 2 + (rings[k][1] === rings[k + 1][1] ? (rings[k][0] > rings[k + 1][0] ? 1 : -1) : 0)])
      }
    poly(p, Array.from({ length: n }, (_, i) => at(0, i)), [0, 0, -1])
    poly(p, Array.from({ length: n }, (_, i) => at(rings.length - 1, i)), [0, 0, 1])
  }

  // ---- the four quarters of the trusses ------------------------------------
  // e is the bank (-1 Blasewitz, +1 Loschwitz); a distance d runs from its pylon.
  const HALF = [['main', -1], ['side', 1]] as const
  for (const e of [-1, 1]) {
    const py = MID + e * PYLON
    for (const [kind, way] of HALF) {
      const Y = (d: number) => py + e * way * d
      const top = (d: number) => CHORD[kind](d) - SEA
      const deck = (d: number) => road(Y(d))
      const CH = 0.72, CW = 0.86
      const seat = (d: number) => top(d) - CH * 0.55 // where members end, inside the chord
      const foot = (d: number) => deck(d) - 0.7 // and inside the girder under the deck
      const stop = kind === 'side' ? SIDE_END : PYLON - 0.12
      const knots = [0.05, ...NODES, ...(kind === 'side' ? [49.5, 55.5] : [50, 56, 64.6, stop])].filter((d) => d <= stop)
      for (const s of [-1, 1]) {
        const X = s * TRUSS
        // Upper chord: a riveted box, its joints on common corners.
        for (let i = 0; i < knots.length - 1; i++) {
          const [a, b] = [knots[i], knots[i + 1]], m = kind === 'main' && a >= 50 ? blue : steel
          const ring = (d: number): V3[] => [[X - CW / 2, Y(d), top(d) - CH], [X + CW / 2, Y(d), top(d) - CH], [X + CW / 2, Y(d), top(d)], [X - CW / 2, Y(d), top(d)]]
          const A = ring(a), B = ring(b), n: V3[] = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]]
          for (let k = 0; k < 4; k++) poly(m, [A[k], A[(k + 1) % 4], B[(k + 1) % 4], B[k]], n[k])
          if (i === 0) poly(m, A, [0, -e * way, 0])
          if (i === knots.length - 2) poly(m, B, [0, e * way, 0])
        }
        // Flange plates standing proud of the chord at its joints.
        if (detail)
          for (const d of NODES) {
            const slope = (top(d + 0.6) - top(d - 0.6)) / 1.2
            const a: V3 = [X, Y(d - 0.45), top(d) - 0.45 * slope - CH / 2], b: V3 = [X, Y(d + 0.45), top(d) + 0.45 * slope - CH / 2]
            bar(steel, a, b, CW + 0.14, CH + 0.14)
          }
        /** A laced member of the web: two legs with a zigzag between them, or one bar when seen from afar. */
        const web = (d0: number, z0: number, d1: number, z1: number, wide: number, laced: boolean, d = d0) => {
          const a: V3 = [X, Y(d0), z0], b: V3 = [X, Y(d1), z1]
          if (!detail) return rod(steel, a, b, 0.28)
          const g = wide / 2 - 0.07
          for (const t of [-1, 1]) bar(steel, [X + t * g, a[1], a[2]], [X + t * g, b[1], b[2]], 0.15, 0.32, d === NODES[0])
          if (!laced) return
          const L = len(sub(b, a)), n = Math.max(2, Math.round(L / 2.3))
          for (let i = 0; i < n; i++) {
            const f = (k: number): V3 => [X + (k % 2 ? g : -g), lerp(a[1], b[1], k / n), lerp(a[2], b[2], k / n)]
            rod(steel, f(i), f(i + 1), 0.055)
          }
        }
        NODES.forEach((d, i) => {
          web(d, seat(d), STRUT[i], foot(STRUT[i]), 0.72, i < 6)
          if (i === 0) web(d, seat(d), 0.25, deck(0) + 11.6, 0.72, true)
          else web(d, seat(d), DIAG[i], foot(DIAG[i]), 0.78, i < 6)
        })
        // Close to the ends the web has short bays.
        const low = kind === 'side' ? [49.2] : [49.6, 53.2, 56.8, 60.4, 64.0, 67.6, 71.0]
        low.forEach((d, i) => {
          const m = kind === 'main' ? blue : steel, w = 0.3
          for (const t of [-1.75, 1.75]) {
            if (d + t > stop) continue
            const a: V3 = [X, Y(d), seat(d)], b: V3 = [X, Y(d + t), foot(d + t)]
            if (detail) bar(m, a, b, w, 0.2, false)
            else rod(m, a, b, 0.2)
          }
          if (detail && kind === 'main' && i > 1 && d + 1.75 < stop - 0.6) bar(m, [X, Y(d + 1.75), seat(d)], [X, Y(d + 1.75), foot(d)], 0.16, 0.16, false)
        })
        // The post at the hinge in mid-span: the two halves stand a hand apart.
        if (kind === 'main') box(blue, X - 0.36, X + 0.36, Math.min(Y(stop), Y(stop - 0.55)), Math.max(Y(stop), Y(stop - 0.55)), deck(stop) - 1.85, top(stop) - 0.05)
        // The string at half height, from the pylon down to the deck.
        const S = (d: number): V3 => [X, Y(d), lerp(deck(0) + 10.2, deck(36) + 2.3, d / 36)]
        if (detail) {
          for (const h of [-0.22, 0.22]) bar(steel, [X, S(0.3)[1], S(0.3)[2] + h], [X, S(45.6)[1], S(45.6)[2] + h], 0.5, 0.1)
          for (let i = 0; i < 32; i++) {
            const f = (k: number): V3 => [X, S(0.3 + (k * 45.3) / 32)[1], S(0.3 + (k * 45.3) / 32)[2] + (k % 2 ? 0.22 : -0.22)]
            rod(steel, f(i), f(i + 1), 0.06)
          }
        } else bar(steel, S(0.3), S(45.6), 0.3, 0.36)
        // Where the side truss comes down, a stepped steel cover runs out over the anchorage.
        if (kind === 'side') {
          const steps: [number, number][] = detail ? [[SIDE_END - 1.2, 1.45], [56.4, 1.32], [57.8, 1.2], [59.0, 1.08]] : [[SIDE_END - 1.2, 1.3]]
          steps.forEach(([d, h], i) => {
            const d1 = steps[i + 1]?.[0] ?? COVER_END
            box(steel, X - 0.46 + i * 0.02, X + 0.46 - i * 0.02, Math.min(Y(d), Y(d1 + 0.05)), Math.max(Y(d), Y(d1 + 0.05)), deck(d) - 0.6, deck((d + d1) / 2) + h)
          })
        }
      }
      // Cross struts between the trusses at the panel points, and the wind bracing between those.
      const beam = (d: number, z: number, h: number, w: number) => bar(steel, [-TRUSS + 0.3, Y(d), z], [TRUSS - 0.3, Y(d), z], w, h, false)
      NODES.forEach((d, i) => {
        beam(d, top(d) - (i === 6 ? 0.42 : 0.3), i === 6 ? 0.62 : 0.4, 0.34)
        const p = i ? NODES[i - 1] : 0.6
        if (i < 7) for (const s of [-1, 1]) {
          const a: V3 = [s * (TRUSS - 0.3), Y(p), top(p) - 0.4 - (s > 0 ? 0 : 0.14)], b: V3 = [-s * (TRUSS - 0.3), Y(d), top(d) - 0.4 - (s > 0 ? 0 : 0.14)]
          if (detail) bar(steel, a, b, 0.2, 0.12, false)
          else rod(steel, a, b, 0.13)
        }
        // Lower struts of the sway frames, over the traffic.
        if (detail && i < 4) {
          const z = lerp(deck(0) + 10.2, deck(36) + 2.3, d / 36), at = lerp(d, STRUT[i], (seat(d) - z) / (seat(d) - foot(d)))
          if (z > deck(d) + 5) beam(at, z, 0.36, 0.3)
          for (const s of [-1, 1]) rod(steel, [s * (TRUSS - 0.3), Y(at), z], [0, Y(d), top(d) - 0.3], 0.09)
        }
      })
    }

    // ---- the pylon ---------------------------------------------------------
    const zd = road(py), apex = CHORD.main(0) - SEA
    for (const s of [-1, 1]) {
      const X = s * TRUSS
      // The upright edges of the two trusses, side by side.
      for (const t of [-1, 1]) {
        if (detail) {
          for (const g of [-0.3, 0.3]) bar(steel, [X + g, py + t * 0.62, zd - 1.6], [X + g, py + t * 0.62, apex - 0.5], 0.2, 0.42, false)
          for (let i = 0; i < 14; i++) {
            const f = (k: number): V3 => [X + (k % 2 ? 0.3 : -0.3), py + t * 0.62, lerp(zd - 0.6, apex - 0.9, k / 14)]
            rod(steel, f(i), f(i + 1), 0.06)
          }
        } else bar(steel, [X, py + t * 0.55, zd - 1.6], [X, py + t * 0.55, apex - 0.5], 0.62, 0.5, false)
      }
      // The three-cornered spring plates under the peak.
      const peak: [number, number][] = [[-2.1, apex - 1.5], [0, apex - 3.0], [2.1, apex - 1.5], [2.1, apex - 0.95], [0, apex - 0.1], [-2.1, apex - 0.95]]
      for (const t of [-1, 1]) poly(steel, peak.map(([y, z]): V3 => [X + t * 0.34, py + y, z]), [t, 0, 0])
      peak.forEach((a, i) => {
        const b = peak[(i + 1) % 6], n: V3 = [0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - (apex - 1.3)]
        poly(steel, [[X - 0.34, py + a[0], a[1]], [X + 0.34, py + a[0], a[1]], [X + 0.34, py + b[0], b[1]], [X - 0.34, py + b[0], b[1]]], n)
      })

      // Spiral stair in an open cage in front of the pylon, on a plated base.
      const cx = s * (TRUSS + 1.32), r = 0.98, base = zd + 5.2, gallery = apex - 5.2
      box(steel, cx - 0.92, cx + 0.92, py - 1.0, py + 1.0, zd - 0.3, base - 0.35)
      box(steel, cx - 1.04, cx + 1.04, py - 1.12, py + 1.12, base - 0.35, base)
      if (detail) {
        // Cross bracing standing on the plates of the base.
        for (const [x, n] of [[cx + s * 0.92, s]]) {
          for (const q of [-1, 1]) bar(steel, [x + n * 0.05, py - q * 0.8, zd + 0.4], [x + n * 0.05, py + q * 0.8, base - 0.7], 0.2, 0.14)
        }
        turned(steel, cx, py, [[0.13, base - 0.1], [0.13, gallery + 0.1]], 5)
        const posts = 8
        for (let i = 0; i < posts; i++) {
          const a = ((i + 0.5) / posts) * 2 * Math.PI, x = cx + r * Math.cos(a), y = py + r * Math.sin(a)
          rod(steel, [x, y, base - 0.1], [x, y, gallery + 0.1], 0.07)
        }
        const rise = gallery - base, turns = Math.round(rise / 2.9), n = turns * 8
        for (let i = 0; i < n; i++) {
          const at = (k: number, q: number, dz: number): V3 => {
            const a = (k / 8) * 2 * Math.PI * s
            return [cx + q * Math.cos(a), py + q * Math.sin(a), base + (k / n) * rise + dz]
          }
          // Winding treads as one solid ramp: upper and lower face and the outer string.
          poly(steel, [at(i, 0.1, 0.06), at(i, r, 0.06), at(i + 1, r, 0.06), at(i + 1, 0.1, 0.06)], [0, 0, 1])
          poly(steel, [at(i, r, -0.14), at(i + 1, r, -0.14), at(i + 1, 0.1, -0.14), at(i, 0.1, -0.14)], [0, 0, -1]) // split along the same diagonal as the top
          for (const [k, e] of [[0, -1], [n, 1]]) if (i === (k ? n - 1 : 0)) poly(steel, [at(k, 0.1, -0.14), at(k, r, -0.14), at(k, r, 0.06), at(k, 0.1, 0.06)], sub(at(k + e, r, 0), at(k, r, 0)))
          const m = sub(at(i + 0.5, r, 0), [cx, py, at(i + 0.5, r, 0)[2]])
          poly(steel, [at(i, r, -0.14), at(i + 1, r, -0.14), at(i + 1, r, 0.06), at(i, r, 0.06)], m)
        }
      } else turned(steel, cx, py, [[0.8, base - 0.1], [0.8, gallery + 0.1]], 6)
      // Two balconies, the lower on a flared bracket.
      turned(steel, cx, py, detail ? [[0.75, gallery - 0.75], [1.35, gallery - 0.3], [1.5, gallery - 0.2], [1.5, gallery]] : [[0.75, gallery - 0.7], [1.5, gallery - 0.15], [1.5, gallery]], detail ? 10 : 6)
      box(steel, Math.min(cx, X), Math.max(cx, X), py - 0.7, py + 0.7, gallery - 0.24, gallery - 0.04)
      const chamber = apex - 0.35
      box(steel, cx - 0.72, cx + 0.72, py - 0.8, py + 0.8, gallery - 0.05, chamber)
      box(steel, cx - 1.05, cx + 1.05, py - 1.7, py + 1.7, apex - 2.5, apex - 2.28)
      if (detail) {
        const rail = (pts: V3[], h: number) => {
          for (let i = 0; i < pts.length - 1; i++) {
            const [a, b] = [pts[i], pts[i + 1]]
            for (const q of [h, h * 0.5]) rod(steel, [a[0], a[1], a[2] + q], [b[0], b[1], b[2] + q], 0.04)
            rod(steel, a, [a[0], a[1], a[2] + h], 0.045)
          }
        }
        rail(Array.from({ length: 9 }, (_, i): V3 => {
          const a = (i / 8 - 0.5) * 1.5 * Math.PI + (s > 0 ? 0 : Math.PI)
          return [cx + 1.43 * Math.cos(a), py + 1.43 * Math.sin(a), gallery - 0.02]
        }), 1.0)
        rail([[cx - s * 0.9, py - 1.6, apex - 2.3], [cx + s * 0.98, py - 1.6, apex - 2.3], [cx + s * 0.98, py + 1.6, apex - 2.3], [cx - s * 0.9, py + 1.6, apex - 2.3]], 1.0)
      }
      // The canopy on the peak: a floor, posts, a shallow curved roof and a mast.
      const kx = s * (TRUSS + 0.55), floor = apex + 0.05
      box(steel, kx - 1.55, kx + 1.55, py - 1.45, py + 1.45, apex - 0.4, floor)
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bar(steel, [kx + i * 1.3, py + j * 1.2, floor - 0.1], [kx + i * 1.3, py + j * 1.2, floor + 2.45], 0.14, 0.14, false)
      const eave: V3[] = [[-1.75, -1.65, 0], [1.75, -1.65, 0], [1.75, 1.65, 0], [-1.75, 1.65, 0]].map(([x, y]): V3 => [kx + x, py + y, floor + 2.4])
      const upper: V3[] = [[-0.9, -0.85, 0], [0.9, -0.85, 0], [0.9, 0.85, 0], [-0.9, 0.85, 0]].map(([x, y]): V3 => [kx + x, py + y, floor + 2.92])
      const lip = eave.map((v): V3 => [v[0], v[1], v[2] + 0.16])
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4, n: V3 = [(eave[i][0] + eave[j][0]) / 2 - kx, (eave[i][1] + eave[j][1]) / 2 - py, 0]
        poly(dark, [eave[i], eave[j], lip[j], lip[i]], n)
        poly(dark, [lip[i], lip[j], upper[j], upper[i]], [n[0], n[1], 1])
      }
      poly(dark, upper, [0, 0, 1])
      poly(dark, eave, [0, 0, -1])
      if (detail) {
        const c: V3[] = [[-1.45, -1.35, 0], [1.45, -1.35, 0], [1.45, 1.35, 0], [-1.45, 1.35, 0]].map(([x, y]): V3 => [kx + x, py + y, floor])
        for (let i = 0; i < 4; i++) for (const q of [0.55, 1.05]) rod(steel, [c[i][0], c[i][1], floor + q], [c[(i + 1) % 4][0], c[(i + 1) % 4][1], floor + q], 0.045)
      }
      turned(steel, kx, py, [[0.09, floor + 2.8], [0.035, floor + 7.4]], 3)
    }
    // Between the two sides of the pylon: struts and crossed bars high over the traffic, a gangway on top.
    const levels = [zd + 7.2, zd + 12.4, zd + 17.6, apex - 0.75]
    levels.forEach((z, i) => {
      bar(steel, [-TRUSS + 0.25, py, z], [TRUSS - 0.25, py, z], detail ? 0.7 : 0.6, 0.55, detail)
      if (i) for (const s of [-1, 1]) {
        const a: V3 = [-s * (TRUSS - 0.3), py + s * 0.12, levels[i - 1]], b: V3 = [s * (TRUSS - 0.3), py + s * 0.12, z]
        bar(steel, a, b, 0.2, 0.2, false)
      }
    })
    box(steel, -TRUSS - 0.6, TRUSS + 0.6, py - 0.5, py + 0.5, apex - 0.28, apex - 0.12)
    if (detail)
      for (const t of [-1, 1]) {
        for (const q of [0.5, 1.0]) rod(steel, [-TRUSS + 0.9, py + t * 0.45, apex + q - 0.12], [TRUSS - 0.9, py + t * 0.45, apex + q - 0.12], 0.045)
        for (let i = 1; i < 6; i++) rod(steel, [lerp(-TRUSS + 0.9, TRUSS - 0.9, i / 6), py + t * 0.45, apex - 0.2], [lerp(-TRUSS + 0.9, TRUSS - 0.9, i / 6), py + t * 0.45, apex + 0.9], 0.045)
      }

    // ---- the river pier -----------------------------------------------------
    // A long sandstone pier with round heads, battered, under a cornice.
    const ground = e < 0 ? 1.2 : 2.2, foot = ground - 3.4, crown = zd - 2.0, n = detail ? 8 : 4
    const plan = (g: number, z: number): V3[] => [1, -1].flatMap((s) => Array.from({ length: n + 1 }, (_, i): V3 => {
      const a = lerp(-Math.PI / 2, Math.PI / 2, i / n)
      return [s * (7.0 + (1.95 + g) * Math.cos(a)), py + s * (1.95 + g) * Math.sin(a), z]
    }))
    const rings: [number, number][] = detail
      ? [[0.65, foot], [0.05, crown - 2.2], [0.3, crown - 1.95], [0.3, crown - 1.6], [0.02, crown - 1.45], [0.02, crown - 0.55], [0.42, crown - 0.32], [0.42, crown]]
      : [[0.65, foot], [0.05, crown - 0.6], [0.4, crown - 0.4], [0.4, crown]]
    const L = rings.map(([g, z]) => plan(g, z))
    for (let k = 0; k < L.length - 1; k++)
      for (let i = 0; i < L[0].length; i++) {
        const j = (i + 1) % L[0].length, d = sub(L[k][j], L[k][i])
        poly(stone, [L[k][i], L[k][j], L[k + 1][j], L[k + 1][i]], [d[1], -d[0], rings[k][0] > rings[k + 1][0] ? 0.3 : -0.3])
      }
    poly(stone, L[0], [0, 0, -1])
    poly(stone, L[L.length - 1], [0, 0, 1])
    for (const s of [-1, 1]) {
      // Bearings between the pier and the girders.
      box(dark, s * TRUSS - 0.75, s * TRUSS + 0.75, py - 1.1, py + 1.1, crown - 0.05, zd - 1.5)
      if (detail) {
        // The wreathed shield on each head, and dark weathered patches in the ashlar.
        const x = s * 8.95, z = crown - 1.05
        turned(stone, x, py, [[0.02, z - 0.85], [0.34, z - 0.45], [0.42, z], [0.34, z + 0.45], [0.02, z + 0.85]], 8)
      }
    }

    // ---- the abutment ---------------------------------------------------------
    const y0 = py + e * 52.8, y1 = py + e * (deckEnd(e) + 0.4), lo = e < 0 ? 1.8 : 2.6
    const [ya, yb] = [Math.min(y0, y1), Math.max(y0, y1)], zt = Math.min(road(ya), road(yb)) - 1.0
    box(stone, -9.35, 8.75, ya, yb, lo, zt)
    box(stone, -9.6, 9.0, ya - (e > 0 ? 0.25 : 0), yb + (e < 0 ? 0.25 : 0), zt - 0.02, zt + 0.34)
  }

  // ---- the deck -----------------------------------------------------------------
  const Y0 = MID - PYLON - deckEnd(-1), Y1 = MID + PYLON + deckEnd(1)
  // Stations: even along the straights, closer round the lookouts.
  const ys: number[] = []
  for (let y = Y0; y < Y1 - 0.5; ) {
    ys.push(y)
    const spots = [MID - PYLON, MID, MID + PYLON], near = spots.some((c) => y > c - 9.05 && y < c + 8.9)
    const next = Math.min(...spots.map((c) => c - 9).filter((c) => c > y + 0.1), Y1)
    y = near ? y + (detail ? 1.8 : 4.5) : Math.min(next, y + (detail ? 8 : 30))
  }
  ys.push(Y1)
  const G = 6.45, UNDER = -0.32
  for (let i = 0; i < ys.length - 1; i++) {
    const [a, b] = [ys[i], ys[i + 1]], za = road(a), zb = road(b)
    const across = (p: Part, x0: number, x1: number, h: number, up: number) => poly(p, [[x0, a, za + h], [x1, a, za + h], [x1, b, zb + h], [x0, b, zb + h]], [0, 0, up], [0, 0, up])
    // The slab under the map's roadway and between the trusses, closed below.
    across(dark, -5.35, 5.35, UNDER, 1)
    across(dark, -5.5, 5.5, UNDER - 0.32, -1)
    for (const s of [-1, 1]) {
      const wall = (p: Part, x: number, h0: number, h1: number, n: number) => poly(p, [[x, a, za + h0], [x, b, zb + h0], [x, b, zb + h1], [x, a, za + h1]], [n, 0, 0], [n, 0, 0])
      const m = Math.abs((a + b) / 2 - MID) < 24 ? blue : steel
      // Kerb beam and the plate the trusses rise from.
      wall(wood, s * 5.35, UNDER, 0.16, -s)
      across(dark, s * 5.35, s * G, 0.16, 1)
      // Main girder: outer and inner web and the bottom flange.
      wall(dark, s * G, -1.9, 0.16, s)
      wall(dark, s * 5.4, -1.9, UNDER - 0.3, -s)
      across(dark, s * 5.4, s * G, -1.9, -1)
      // Footway, its edge beam and its underside.
      const oa = s * outer(s, a), ob = s * outer(s, b)
      const strip = (p: Part, x: number, h: number, up: number) => poly(p, [[x, a, za + h], [oa, a, za + h], [ob, b, zb + h], [x, b, zb + h]], [0, 0, up], [0, 0, up])
      strip(s > 0 ? wood : dark, s * G, 0.2, 1)
      strip(dark, s * (G - 0.03), -0.1, -1)
      wall(dark, s * G, 0.1, 0.2, -s)
      const lip = 0.14
      const edge = (x: number, h0: number, x1: number, h1: number, n: V3) => poly(m, [[oa + s * x, a, za + h0], [ob + s * x, b, zb + h0], [ob + s * x1, b, zb + h1], [oa + s * x1, a, za + h1]], n)
      edge(lip, -0.32, lip, 0.26, [s, 0, 0])
      edge(-0.04, 0.26, lip, 0.26, [0, 0, 1])
      edge(-0.04, -0.32, lip, -0.32, [0, 0, -1])
      edge(-0.04, -0.32, -0.04, 0.26, [-s, 0, 0])
      if (!detail) {
        // From afar the railing is one solid rail on posts.
        const rail: V3[] = [[oa, a, za + 1.2], [ob, b, zb + 1.2]]
        bar(m, rail[0], rail[1], 0.12, 0.14)
        const posts = Math.max(1, Math.round((b - a) / 10))
        for (let k = 0; k < posts; k++) {
          const f = k / posts, x = lerp(oa, ob, f) + s * 0.03, y = lerp(a, b, f) + 0.06, z = lerp(za, zb, f)
          rod(m, [x, y, z + 0.15], [x, y, z + 1.2], 0.07)
        }
      }
    }
  }
  // Ends of the deck, closed.
  for (const [y, n] of [[Y0, -1], [Y1, 1]]) {
    const z = road(y)
    poly(dark, [[-5.4, y, z + UNDER - 0.32], [5.4, y, z + UNDER - 0.32], [5.4, y, z + UNDER], [-5.4, y, z + UNDER]], [0, n, 0])
    for (const s of [-1, 1]) {
      poly(dark, [[s * 5.35, y, z - 1.9], [s * G, y, z - 1.9], [s * G, y, z + 0.16], [s * 5.35, y, z + 0.16]], [0, n, 0])
      poly(steel, [[s * G, y, z - 0.32], [s * (outer(s, y) + 0.14), y, z - 0.32], [s * (outer(s, y) + 0.14), y, z + 0.26], [s * G, y, z + 0.26]], [0, n, 0]); if (detail) poly(steel, [[s * G, y, z - 0.32], [s * (outer(s, y) + 0.14), y, z - 0.32], [s * (outer(s, y) + 0.14), y, z + 0.26], [s * G, y, z + 0.26]], [0, -n, 0])
    }
  }
  // Cross girders under the slab and brackets under the footways.
  const bays = detail ? 84 : 0
  for (let i = 1; i < bays; i++) {
    const y = lerp(Y0, Y1, i / bays), z = road(y), m = Math.abs(y - MID) < 24 ? blue : steel
    if (i % 2 === 0) {
      const w = 0.16
      poly(dark, [[-5.45, y - w, z - 1.6], [5.45, y - w, z - 1.6], [5.45, y + w, z - 1.6], [-5.45, y + w, z - 1.6]], [0, 0, -1])
      for (const t of [-1, 1]) poly(dark, [[-5.45, y + t * w, z - 1.6], [5.45, y + t * w, z - 1.6], [5.45, y + t * w, z - 0.6], [-5.45, y + t * w, z - 0.6]], [0, t, 0])
    }
    for (const s of [-1, 1]) {
      const x0 = s * (G - 0.05), x1 = s * (outer(s, y) - 0.05), w = 0.1
      poly(m, [[x0, y - w, z - 1.75], [x0, y + w, z - 1.75], [x1, y + w, z - 0.36], [x1, y - w, z - 0.36]], [s * 0.5, 0, -1])
      for (const t of [-1, 1]) poly(m, [[x0, y + t * w, z - 1.75], [x1, y + t * w, z - 0.36], [x1, y + t * w, z - 0.05], [x0, y + t * w, z - 0.05]], [0, t, 0])
    }
  }

  // ---- railings, crash barriers and lanterns ----------------------------------
  if (detail) {
    for (const s of [-1, 1]) {
      // Along the outer edge and between footway and truss.
      for (const [line, gap] of [[(y: number) => s * outer(s, y), 0.72], [(y: number) => s * inner(y), 1.6]] as [(y: number) => number, number][]) {
        for (let i = 0; i < ys.length - 1; i++) {
          const [a, b] = [ys[i], ys[i + 1]], m = Math.abs((a + b) / 2 - MID) < 24 ? blue : steel
          bar(m, [line(a), a, road(a) + 1.24], [line(b), b, road(b) + 1.24], 0.1, 0.07, i === 0 || i === ys.length - 2)
          rod(m, [line(a), a, road(a) + 0.36], [line(b), b, road(b) + 0.36], 0.035)
          const n = Math.max(1, Math.round((b - a) / gap))
          for (let k = 0; k < n; k++) {
            const y = lerp(a, b, k / n), x = lerp(line(a), line(b), k / n), z = lerp(road(a), road(b), k / n)
            rod(m, [x, y, z + 0.1], [x, y, z + 1.24], k ? 0.026 : 0.045)
          }
        }
      }
      // Timber crash barriers beside the roadway.
      for (let i = 0; i < ys.length - 1; i++) {
        const [a, b] = [ys[i], ys[i + 1]]
        for (const h of [0.55, 0.95]) bar(wood, [s * 5.28, a, road(a) + h], [s * 5.28, b, road(b) + h], 0.09, 0.2, i === 0 || i === ys.length - 2)
      }
      for (let y = Y0 + 0.4; y < Y1; y += 3.18) box(wood, s * 5.4 - 0.08, s * 5.4 + 0.08, y - 0.08, y + 0.08, road(y) + 0.05, road(y) + 1.06)
    }
  }
  /** A pair of six-sided lanterns on a cross arm at height z. */
  const lanterns = (x: number, y: number, z: number, lit: boolean, along: boolean) => {
    for (const t of [-1, 1]) {
      const [lx, ly] = along ? [x, y + t * 0.55] : [x + t * 0.55, y]
      turned(dark, lx, ly, [[0.08, z - 0.05], [0.16, z + 0.12]], 6)
      turned(steel, lx, ly, [[0.15, z + 0.1], [0.24, z + 0.62]], 6)
      if (lit) turned(lamp, lx, ly, [[0.19, z + 0.1], [0.285, z + 0.61]], 6) // the light, drawn at night only
      turned(dark, lx, ly, [[0.31, z + 0.6], [0.12, z + 0.84], [0.03, z + 1.08]], 6)
    }
    if (along) bar(steel, [x, y - 0.62, z - 0.06], [x, y + 0.62, z - 0.06], 0.07, 0.07)
    else bar(steel, [x - 0.62, y, z - 0.06], [x + 0.62, y, z - 0.06], 0.07, 0.07)
  }
  for (const s of [-1, 1])
    for (const t of [-1, 1]) {
      // The plate over the hinge.
      if (detail && t > 0) box(blue, s * TRUSS - 0.34, s * TRUSS + 0.34, MID - 1.2, MID + 1.2, 121 - SEA - 0.1, 121 - SEA + 0.2)
      // On the low girders at mid-span: these four light the bridge at night.
      const y = MID + t * 9, x = s * TRUSS, z = 121 - SEA
      if (detail) {
        turned(blue, x, y, [[0.24, z - 0.1], [0.2, z + 0.25], [0.09, z + 0.6], [0.07, z + 2.6]], 6)
        lanterns(x, y, z + 2.55, true, false)
      } else {
        bar(blue, [x, y, z - 0.1], [x, y, z + 2.6], 0.16, 0.16)
        turned(lamp, x, y, [[0.1, z + 2.5], [0.34, z + 3.0], [0.1, z + 3.5]], 4)
        turned(dark, x, y, [[0.06, z + 2.55], [0.26, z + 3.0], [0.05, z + 3.45]], 4)
      }
      // And on the trusses, over the footways.
      if (detail)
        for (const way of [-1, 1])
          for (const i of [1, 4]) {
            const Y = MID + t * PYLON + t * way * lerp(NODES[i], STRUT[i], 0.78)
            bar(steel, [s * (TRUSS + 0.2), Y, road(Y) + 4.6], [s * (TRUSS + 0.95), Y, road(Y) + 4.6], 0.08, 0.08)
            lanterns(s * (TRUSS + 0.95), Y, road(Y) + 4.66, false, true)
          }
    }

  return [
    { part: steel, material: { name: 'steel', color: 0xa3b8bc, roughness: 0.6 } },
    { part: blue, material: { name: 'steel-blue', color: 0x7ba6c1, roughness: 0.55 } },
    { part: dark, material: { name: 'steel-dark', color: 0x5d666b, roughness: 0.8 } },
    { part: stone, material: { name: 'stone', color: 0x91806a, roughness: 0.95 } },
    { part: wood, material: { name: 'timber', color: 0x85705e, roughness: 0.95 } },
    { part: lamp, material: { name: 'lamp', color: 0xf3e9d2, roughness: 0.4 } },
  ]
}

if (import.meta.main)
  for (const [detail, file] of [[false, 'dresden-blaues-wunder.glb'], [true, 'dresden-blaues-wunder.detail.glb']] as [boolean, string][]) {
    const parts = build(detail)
    const glb = writeGlb(detail ? 'Blaues Wunder (detail)' : 'Blaues Wunder', parts)
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((s, p) => s + p.part.triangles, 0), 'triangles', glb.byteLength, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
