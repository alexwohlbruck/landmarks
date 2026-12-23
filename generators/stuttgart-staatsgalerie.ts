/**
 * Staatsgalerie Stuttgart: the Alte Staatsgalerie (1838-43 by Barth, rear
 * wings 1888) and James Stirling's Neue Staatsgalerie (1977-84) with the
 * Kammertheater, the administration block and the extension of 2002.
 *
 *   bun generators/stuttgart-staatsgalerie.ts
 *     -> models/stuttgart-staatsgalerie.glb and .detail.glb
 *
 * Frame: anchor 9.186943, 48.7801, bearing 24.5. Model west (-x) is the
 * Konrad-Adenauer-Strasse front, north (+y) the Alte Staatsgalerie, east
 * Urbanstrasse. Heights in this file are metres above 240 m a.s.l.; y = 0 is
 * 245.1 m, 0.3 m under the lowest map terrain below the footprint. The site
 * climbs 12 m to Urbanstrasse and the map's terrain already holds the front
 * terrace (249) and the rotunda court (249.7), so both are drawn as a thin
 * paved surface just over it.
 *
 * One model: the rendered wing way/100050191 joins the two buildings at
 * gallery level with a passage below (photo by GFreihalter; DOM1 roof 261 m).
 *
 * Sources
 * - OSM (ODbL): the outlines and parts listed in the catalog entry's `replaces`.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 *   (all roof, terrace, ramp and rotunda heights; roof layouts).
 * - Photos, commons.wikimedia.org/wiki/File:...
 *   "2024-07-19-Neue-Staatsgalerie-Stuttgart", Gunnar Klack, CC BY-SA 4.0 (terrace, foyer, ramps)
 *   "Neue Staatsgalerie Stuttgart 2014 01", Julian Herzog, CC BY 4.0 (foyer glass)
 *   "Neue Staatsgalerie", Jaimrsilva, CC BY-SA 4.0 (foyer from the south-west)
 *   "Neue Staatsgalerie Stuttgart 2014 02", Julian Herzog, CC BY 4.0 (Kammertheater, south front)
 *   "Neue Staatsgalerie Stuttgart 03", Immanuel Giel, CC BY-SA 4.0 (gallery end and cornice)
 *   "Neue Staatsgalerie Stuttgart 04", Immanuel Giel, CC BY-SA 4.0 (lantern stair)
 *   "Neue Staatsgalerie Stuttgart 05", Immanuel Giel, CC BY-SA 4.0 (theatre foyer bay)
 *   "Neue Staatsgalerie Stuttgart 16", Immanuel Giel, CC BY-SA 4.0 (theatre passage)
 *   "Hochterrasse Neue Staatsgalerie Stuttgart", Walt.cleanhard, CC BY-SA 4.0 (upper terrace)
 *   "Stuttgart-Neue Nationalgalerie-06-2007-gje", Gerd Eichmann, CC BY-SA 4.0 (street front)
 *   "Alte Staatsgalerie Stuttgart 2013 01", Julian Herzog, CC BY 4.0 (forecourt, centre block)
 *   "Alte Staatsgalerie Stuttgart 2013 02", Julian Herzog, CC BY 4.0 (same, further right)
 *   "20240519 Alte Staatsgalerie Stuttgart", Flocci Nivis, CC BY 4.0 (south street pavilion)
 *   "Stuttgart Alte Staatsgalerie 411", GFreihalter, CC BY-SA 4.0 (link between the two buildings)
 *   "Stuttgart-Alte Nationalgalerie-02-2007-gje", Gerd Eichmann, CC BY-SA 4.0 (forecourt)
 *   "Rotunde Neue Staatsgalerie Stuttgart", Walt.cleanhard, CC BY-SA 4.0 (rotunda panorama)
 *   "Stuttgart - Neue Staatsgalerie (35097435353)", Fred Romero, CC BY 2.0 (rotunda)
 *   "Stuttgart - Neue Staatsgalerie (35097448353)", Fred Romero, CC BY 2.0 (rotunda)
 *   "Stuttgart - Neue Staatsgalerie (35736940202)", Fred Romero, CC BY 2.0 (rotunda)
 *   "Stuttgart - Neue Staatsgalerie (35736927202)", Fred Romero, CC BY 2.0 (entrance canopy)
 *   "Stuttgart - Neue Staatsgalerie (35865740176)", Fred Romero, CC BY 2.0 (ramps, lantern stair, theatre)
 *   "Stuttgart - Neue Staatsgalerie (35906640945)", Fred Romero, CC BY 2.0 (court wall, cavetto, windows)
 *   "Stuttgart - Neue Staatsgalerie (35518540220)", Fred Romero, CC BY 2.0 (foyer)
 *   "Stuttgart 2053", Freepenguin, CC BY-SA 3.0 (theatre from the road)
 *
 * Measured: plan, storey and roof heights, ramps, ring wall, roof lights.
 * Estimated from photos: the stone patchwork (invented stretches in uneven
 * courses, larger than the real blocks), window sizes, tubes (0.6 m), canopy steelwork, the lantern
 * stair, the openings inside the rotunda, the two bridges to the 2002 block.
 * No photo found, left plain: Urbanstrasse fronts of the gallery and of the
 * administration block, all of the 2002 extension, the rear courts and the
 * north side of the Alte Staatsgalerie (mirrored from the south side).
 * Materials: six for the whole group, so pink also stands for the red steel
 * and doors, the sandstone tone for roofs, paving and the blue-grey cornice.
 * Left out: planting on the ring wall, the yellow mushroom column, lettering,
 * the equestrian monument (stands apart), the ventilation funnels.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
type Look = 'stone' | 'alte' | 'cream' | 'theatre'
type Hole = { s: number; w: number; h0: number; h1: number; kind?: 'win' | 'framed' | 'blind' | 'open' | 'door' | 'arch' }
const LIFT = -5.1, FOOT = -LIFT
const AXIS = 64.4 // the Alte Staatsgalerie is symmetrical about this line

function build(detail: boolean) {
  const stone = new Part(), dark = new Part(), glass = new Part(), green = new Part(), pink = new Part(), blue = new Part()
  let mirror = false
  const P = (p: P2, h: number): V3 => [p[0], p[1], h + LIFT]
  const flip = (a: V3): V3 => [a[0], 2 * AXIS - a[1], a[2]]
  const tri = (p: Part, a: V3, b: V3, c: V3, n?: V3[]) => {
    const area = Math.hypot((b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
    if (area < 1e-5) return
    if (!mirror) p.tri(a, b, c, undefined, undefined, undefined, n)
    else p.tri(flip(a), flip(c), flip(b), undefined, undefined, undefined, n && [n[0], n[2], n[1]].map((v) => [v[0], -v[1], v[2]] as V3))
  }
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3) => { tri(p, a, b, c); tri(p, a, c, d) }
  const at = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  /** Outward normal of a run walked with the building on its left. */
  const out = (a: P2, b: P2): P2 => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const face = (p: Part, a: P2, b: P2, h0: number, h1: number) => { if (h1 - h0 > 1e-4) quad(p, P(a, h0), P(b, h0), P(b, h1), P(a, h1)) }

  // ---- courses ---------------------------------------------------------------
  // Stirling's stone is a patchwork, not stripes: courses of uneven height, some all pale,
  // some with darker stretches of uneven length. Positive heights are mixed courses.
  const COURSES = (() => {
    const pattern = detail ? [-1.0, 0.85, -0.7, 0.5, 1.15, -1.3, 0.6, -0.95, 1.3, 0.55, -0.8, 0.7, -1.45, 1.0] : [-2.9, 1.5, -5.2, 1.1, -4.1, 1.7]
    const o: [number, number, boolean][] = []
    for (let h = 5.0, i = 0; h < 27; i++) { const d = pattern[i % pattern.length]; o.push([h, h + Math.abs(d), d > 0]); h += Math.abs(d) }
    return o
  })()
  const hash = (...v: number[]) => { const s = Math.sin(v.reduce((t, x, i) => t + x * [12.9898, 78.233, 37.719][i], 4.1)) * 43758.5453; return s - Math.floor(s) }
  /** Darker stretches [from, to] of one course on the wall a-b. */
  const stretches = (a: P2, b: P2, course: number): [number, number][] => {
    const l = dist(a, b)
    // on curved walls, whole facets, a few neighbours alike
    if (!detail && l < 9) return []
    if (l < 5) return hash(course, Math.floor((a[0] * 0.8 + a[1]) / 4.5)) < 0.42 ? [[0, l]] : []
    const o: [number, number][] = [], K = detail ? 1 : 4
    let s = -6 * K * hash(course, a[0], a[1])
    for (let i = 0; s < l; i++) {
      const d = K * (2.2 + 9 * hash(course + 0.5, a[0] + i, a[1]) ** 1.6), gap = K * (1.6 + 6.5 * hash(course + 0.7, a[0] + i, a[1]))
      const x0 = s < 1 ? 0 : s, x1 = s + d > l - 1 ? l : s + d
      if (x1 > 0.8 && x0 < l) o.push([x0, x1])
      s += d + gap
    }
    return o
  }
  const THEATRE = 14.75 // the theatre's stone base ends here, render above
  /** Course heights between h0 and h1 with their material, one plane, so nothing overlaps. */
  const courses = (look: Look, h0: number, h1: number): [number, number, Part][] => {
    const cuts = [h0, h1]
    const pick = (h: number): Part => {
      if (look === 'cream') return stone
      if (look === 'alte') return h < 9.7 || (h > 14.8 && h < (detail ? 15.3 : 16.2)) || (h > 15.9 && h < 16.2) || (detail && h > 20.3) ? dark : stone
      if (look === 'theatre' && h > THEATRE) return h > 23.25 ? dark : stone
      return stone
    }
    if (look === 'alte') cuts.push(9.7, 14.8, ...(detail ? [15.3, 15.9] : []), 16.2, ...(detail ? [20.3] : []))
    if (look === 'theatre') cuts.push(THEATRE, 23.25)
    const s = [...new Set(cuts.filter((c) => c >= h0 && c <= h1))].sort((x, y) => x - y)
    const o: [number, number, Part][] = []
    for (let i = 0; i < s.length - 1; i++) {
      const m = pick((s[i] + s[i + 1]) / 2), last = o[o.length - 1]
      if (last && last[2] === m) last[1] = s[i + 1]; else o.push([s[i], s[i + 1], m])
    }
    return o
  }
  /** The same for a stretch s0-s1 of the wall a-b, with the patchwork: [s0, s1, h0, h1, part]. */
  const patches = (look: Look, a: P2, b: P2, s0: number, s1: number, h0: number, h1: number): [number, number, number, number, Part][] => {
    const o: [number, number, number, number, Part][] = [], top = look === 'theatre' ? Math.min(h1, THEATRE) : h1
    if (look === 'cream' || look === 'alte') return courses(look, h0, h1).map(([p, q, m]) => [s0, s1, p, q, m])
    let z = h0
    COURSES.forEach(([c0, c1, mixed], i) => {
      const p = Math.max(c0, h0), q = Math.min(c1, top)
      if (!mixed || q - p < 0.05) return
      const run = stretches(a, b, i).map(([x, y]): P2 => [Math.max(x, s0), Math.min(y, s1)]).filter(([x, y]) => y - x > 0.05)
      if (!run.length) return
      if (p > z) o.push([s0, s1, z, p, stone])
      let s = s0
      for (const [x, y] of run) { if (x - s > 1e-3) o.push([s, x, p, q, stone]); o.push([x, y, p, q, dark]); s = y }
      if (s1 - s > 1e-3) o.push([s, s1, p, q, stone])
      z = q
    })
    if (top > z) o.push([s0, s1, z, top, stone])
    if (h1 > top) for (const [p, q, m] of courses(look, Math.max(h0, top), h1)) o.push([s0, s1, p, q, m])
    return o
  }
  /** A convex outline [s, h] on the wall a-b, cut into its courses. */
  const wallPoly = (a: P2, b: P2, poly: P2[], look: Look = 'stone') => {
    const l = dist(a, b), hs = poly.map((q) => q[1])
    const cut = (q: P2[], h: number, keep: 1 | -1, k: 0 | 1 = 1) => {
      const o: P2[] = []
      q.forEach((c, i) => {
        const d = q[(i + 1) % q.length], ic = (c[k] - h) * keep >= 0, id = (d[k] - h) * keep >= 0
        if (ic) o.push(c)
        if (ic !== id) { const t = (h - c[k]) / (d[k] - c[k]); o.push(k ? [c[0] + (d[0] - c[0]) * t, h] : [h, c[1] + (d[1] - c[1]) * t]) }
      })
      return o
    }
    const ss = poly.map((q) => q[0]), S0 = Math.min(...ss), S1 = Math.max(...ss)
    for (const [s0, s1, h0, h1, m] of patches(look, a, b, S0, S1, Math.min(...hs), Math.max(...hs))) {
      const q = cut(cut(cut(cut(poly, h0, 1), h1, -1), s0, 1, 0), s1, -1, 0).map((c) => P(at(a, b, c[0] / l), c[1]))
      for (let i = 1; i < q.length - 1; i++) tri(m, q[0], q[i], q[i + 1])
    }
  }

  // ---- shapes ----------------------------------------------------------------
  const offset = (path: P2[], d: number, closed = false): P2[] => path.map((p, i) => {
    const n = path.length, prev = i > 0 ? path[i - 1] : closed ? path[n - 1] : null, next = i < n - 1 ? path[i + 1] : closed ? path[0] : null
    const a = prev ? out(prev, p) : null, b = next ? out(p, next) : null
    if (!a || !b) { const m = (a ?? b)!; return [p[0] + m[0] * d, p[1] + m[1] * d] }
    const k = 1 + a[0] * b[0] + a[1] * b[1]
    return [p[0] + (a[0] + b[0]) * d / k, p[1] + (a[1] + b[1]) * d / k]
  })
  const earclip = (poly: P2[]): [P2, P2, P2][] => {
    const q = poly.map((c) => c), o: [P2, P2, P2][] = [], cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (q.length > 2) {
      let cut = false
      for (let i = 0; i < q.length; i++) {
        const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length], turn = cr(a, b, c)
        if (turn < -1e-9) continue
        if (turn > 1e-9 && q.some((s) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0)) continue
        if (turn > 1e-9) o.push([a, b, c])
        q.splice(i, 1); cut = true; break
      }
      if (!cut) throw new Error('not a simple polygon')
    }
    return o
  }
  const flat = (p: Part, poly: P2[], h: number | ((c: P2) => number), up = true) => {
    const z = (c: P2) => (typeof h === 'number' ? h : h(c))
    for (const [a, b, c] of earclip(poly)) if (up) tri(p, P(a, z(a)), P(b, z(b)), P(c, z(c))); else tri(p, P(a, z(a)), P(c, z(c)), P(b, z(b)))
  }
  const band = (p: Part, path: P2[], d1: number, d0: number, h0: number, h1: number, o: { closed?: boolean; bottom?: boolean; inner?: boolean; ends?: boolean; cope?: boolean } = {}) => {
    if (o.cope && !detail) { d1 = 0; o = { ...o, bottom: false } } // flush coping
    const A = offset(path, d1, o.closed), B = offset(path, d0, o.closed), n = path.length, m = o.closed ? n : n - 1
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % n
      face(p, A[i], A[j], h0, h1)
      if (o.inner !== false) face(p, B[j], B[i], h0, h1)
      quad(p, P(A[i], h1), P(A[j], h1), P(B[j], h1), P(B[i], h1))
      if (o.bottom !== false) quad(p, P(B[i], h0), P(B[j], h0), P(A[j], h0), P(A[i], h0))
    }
    if (!o.closed && o.ends !== false) { face(p, B[0], A[0], h0, h1); face(p, A[n - 1], B[n - 1], h0, h1) }
  }
  /** The inner side of a parapet whose outer side is the wall itself. */
  const inside = (p: Part, path: P2[], d: number, h0: number, h1: number) => { const B = offset(path, -d, true); B.forEach((q, i) => face(p, B[(i + 1) % B.length], q, h0, h1)) }
  const block = (p: Part, a: P2, b: P2, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, back = false, bottom = true, ends = true) => {
    const l = dist(a, b), n = out(a, b), c = (s: number, d: number): P2 => { const q = at(a, b, s / l); return [q[0] + n[0] * d, q[1] + n[1] * d] }
    const k = [c(s0, d1), c(s1, d1), c(s1, d0), c(s0, d0)]
    face(p, k[0], k[1], h0, h1); if (ends) { face(p, k[1], k[2], h0, h1); face(p, k[3], k[0], h0, h1) }
    if (back) face(p, k[2], k[3], h0, h1)
    quad(p, P(k[0], h1), P(k[1], h1), P(k[2], h1), P(k[3], h1))
    if (bottom) quad(p, P(k[3], h0), P(k[2], h0), P(k[1], h0), P(k[0], h0))
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, bottom = true) => block(p, [x0, y0], [x1, y0], 0, x1 - x0, -(y1 - y0), 0, h0, h1, true, bottom)
  const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

  const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
  const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
  const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  const add3 = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
  /** A square bar from A to B, w across, from d0 to d1 along `n` (made square to the bar). */
  const bar = (p: Part, A: V3, B: V3, n: V3, w: number, d0: number, d1: number, ends = true, capped = false) => {
    const t = unit(sub3(B, A)), s = unit(cross3(t, n)), m = cross3(s, t)
    const c = (o: V3, i: number, d: number): V3 => add3(add3(o, s, i * w / 2), m, d)
    const a = [c(A, -1, d0), c(A, 1, d0), c(A, 1, d1), c(A, -1, d1)], b = [c(B, -1, d0), c(B, 1, d0), c(B, 1, d1), c(B, -1, d1)]
    if (capped) for (const q of a) for (let k = 0; k < 3; k++) q[k] -= t[k] * 0.06 // stands proud of the gable behind it
    if (capped) for (const q of b) for (let k = 0; k < 3; k++) q[k] += t[k] * 0.06
    const slim = !detail && w < 0.5 && d0 > -0.2 && d1 < 0.21 // glazing bars in the light model: no back, no ends
    for (let i = slim && !capped ? 1 : 0; i < 4; i++) { const j = (i + 1) % 4; quad(p, a[i], b[i], b[j], a[j]) }
    if (capped || (ends && !slim)) { quad(p, a[0], a[1], a[2], a[3]); quad(p, b[3], b[2], b[1], b[0]) }
  }
  /** A round tube along points, smooth-shaded, with flat ends. */
  const tube = (p: Part, pts: V3[], r: number, n = detail ? 8 : 4) => {
    const ring = pts.map((q, i) => {
      const t = unit(sub3(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)])), s = unit(cross3(t, [0, 0, 1])), u = cross3(s, t)
      return Array.from({ length: n }, (_, k) => { const a = (2 * Math.PI * (k + 0.5)) / n, m = add3([s[0] * Math.cos(a), s[1] * Math.cos(a), s[2] * Math.cos(a)], u, Math.sin(a)); return [add3(q, m, r), m] as [V3, V3] })
    })
    for (let i = 0; i < ring.length - 1; i++) for (let k = 0; k < n; k++) {
      const j = (k + 1) % n, a = ring[i][k], b = ring[i][j], c = ring[i + 1][j], d = ring[i + 1][k]
      tri(p, a[0], b[0], c[0], [a[1], b[1], c[1]]); tri(p, a[0], c[0], d[0], [a[1], c[1], d[1]])
    }
    for (let k = 1; k < n - 1; k++) { const a = ring[0], b = ring[ring.length - 1]; tri(p, a[0][0], a[k][0], a[k + 1][0]); tri(p, b[0][0], b[k + 1][0], b[k][0]) }
  }

  // ---- walls with openings -----------------------------------------------------
  const ARC = detail ? 8 : 4
  /** The stone above a segmental arch, flush in the wall, dark like the real voussoirs. */
  const archHead = (c: (s: number, d?: number) => P2, o: Hole, depth: number) => {
    const s0 = o.s - o.w / 2, rise = o.w * 0.22, spring = o.h1 - rise, R = (o.w * o.w / 4 + rise * rise) / (2 * rise), y0 = o.h1 - R
    const pt = (k: number): P2 => { const s = -o.w / 2 + (o.w * k) / ARC; return [s, y0 + Math.sqrt(Math.max(0, R * R - s * s))] }
    for (let k = 0; k < ARC; k++) {
      const a = pt(k), b = pt(k + 1), top = o.h1 + 0.02
      quad(dark, P(c(s0 + o.w / 2 + a[0]), a[1]), P(c(s0 + o.w / 2 + b[0]), b[1]), P(c(s0 + o.w / 2 + b[0]), top), P(c(s0 + o.w / 2 + a[0]), top))
      if (depth) quad(dark, P(c(s0 + o.w / 2 + a[0], -depth), a[1]), P(c(s0 + o.w / 2 + b[0], -depth), b[1]), P(c(s0 + o.w / 2 + b[0]), b[1]), P(c(s0 + o.w / 2 + a[0]), a[1]))
    }
    return spring
  }
  const facade = (a: P2, b: P2, h0: number, h1: number, holes: Hole[] = [], look: Look = 'stone') => {
    const l = dist(a, b), n = out(a, b)
    const c = (s: number, d = 0): P2 => { const q = at(a, b, s / l); return [q[0] + n[0] * d, q[1] + n[1] * d] }
    const cutting = holes.filter((o) => detail || o.kind === 'open' || o.kind === 'arch')
    const hs = [...new Set([h0, h1, ...cutting.flatMap((o) => [o.h0, o.h1 + (o.kind === 'arch' ? 0.02 : 0)])])].filter((h) => h >= h0 && h <= h1).sort((x, y) => x - y)
    for (let i = 0; i < hs.length - 1; i++) {
      const row = cutting.filter((o) => o.h0 <= hs[i] + 1e-6 && o.h1 + (o.kind === 'arch' ? 0.02 : 0) >= hs[i + 1] - 1e-6).sort((x, y) => x.s - y.s)
      const runs: [number, number][] = []
      let s = 0
      for (const o of row) { runs.push([s, o.s - o.w / 2]); s = o.s + o.w / 2 }
      runs.push([s, l])
      for (const [r0, r1] of runs) if (r1 - r0 > 1e-3) for (const [x0, x1, z0, z1, m] of patches(look, a, b, r0, r1, hs[i], hs[i + 1])) face(m, c(x0), c(x1), z0, z1)
    }
    for (const o of holes) {
      const kind = o.kind ?? 'win', s0 = o.s - o.w / 2, s1 = o.s + o.w / 2
      if (kind === 'open') continue
      if (kind === 'arch') {
        const D = detail ? 0.45 : 0.3
        const spring = archHead(c, o, D)
        face(dark, c(s0), c(s0, -D), o.h0, spring); face(dark, c(s1, -D), c(s1), o.h0, spring)
        quad(dark, P(c(s0), o.h0), P(c(s1), o.h0), P(c(s1, -D), o.h0), P(c(s0, -D), o.h0))
        face(glass, c(s0, -D), c(s1, -D), o.h0, o.h1)
        continue
      }
      if (!detail) {
        if (kind === 'framed' || kind === 'blind') { face(dark, c(s0 - 0.34, 0.06), c(s1 + 0.34, 0.06), o.h0 - 0.1, o.h1 + 0.5); face(kind === 'blind' ? stone : glass, c(s0, 0.12), c(s1, 0.12), o.h0, o.h1) }
        else face(glass, c(s0, 0.06), c(s1, 0.06), o.h0, o.h1)
        continue
      }
      const D = kind === 'blind' ? 0.12 : kind === 'door' ? 0.3 : 0.24
      const rim = kind === 'framed' || kind === 'blind' ? dark : stone
      face(rim, c(s0), c(s0, -D), o.h0, o.h1); face(rim, c(s1, -D), c(s1), o.h0, o.h1)
      quad(rim, P(c(s0), o.h0), P(c(s1), o.h0), P(c(s1, -D), o.h0), P(c(s0, -D), o.h0))
      quad(rim, P(c(s0, -D), o.h1), P(c(s1, -D), o.h1), P(c(s1), o.h1), P(c(s0), o.h1))
      face(kind === 'blind' ? stone : glass, c(s0, -D), c(s1, -D), o.h0, o.h1)
      if (kind === 'framed' || kind === 'blind') { // sandstone surround, sill and hood
        block(dark, a, b, s0 - 0.3, s0, 0, 0.09, o.h0, o.h1 + 0.3, false, false); block(dark, a, b, s1, s1 + 0.3, 0, 0.09, o.h0, o.h1 + 0.3, false, false)
        block(dark, a, b, s0, s1, 0, 0.09, o.h1, o.h1 + 0.3, false, true, false)
        block(dark, a, b, s0 - 0.45, s1 + 0.45, 0, 0.26, o.h1 + 0.3, o.h1 + 0.5)
      }
      if (kind !== 'blind' && o.w > 0.9) { // casement and two transoms
        const x = o.s, H = o.h1 - o.h0
        block(stone, a, b, x - 0.05, x + 0.05, -D, -D + 0.08, o.h0, o.h1, false, false)
        for (const t of H > 2.2 ? [0.36, 0.7] : [0.5]) block(stone, a, b, s0, s1, -D, -D + 0.07, o.h0 + H * t - 0.04, o.h0 + H * t + 0.04, false, true, false)
      }
    }
  }
  const loop = (poly: P2[], h0: number, h1: number, look: Look, holes: Hole[][] = []) => poly.forEach((a, i) => facade(a, poly[(i + 1) % poly.length], h0, h1, holes[i] ?? [], look))

  /** Glass between two curves, base and top, with green mullions and rails. */
  const curtain = (base: P2[], hb: number, top: P2[], ht: number, bays: number, rows: number, w: number, open = false, capped = false) => {
    const re = (c: P2[], n: number): P2[] => {
      const L = [0]; for (let i = 1; i < c.length; i++) L.push(L[i - 1] + dist(c[i - 1], c[i]))
      return Array.from({ length: n + 1 }, (_, k) => { const s = (L[L.length - 1] * k) / n; let i = 1; while (i < c.length - 1 && L[i] < s) i++; return at(c[i - 1], c[i], (s - L[i - 1]) / (L[i] - L[i - 1])) })
    }
    const B = re(base, bays).map((q) => P(q, hb)), T = re(top, bays).map((q) => P(q, ht))
    const lerp3 = (a: V3, b: V3, t: number): V3 => add3(a, sub3(b, a), t)
    for (let i = 0; i < bays; i++) { quad(glass, B[i], B[i + 1], T[i + 1], T[i]); if (open) quad(glass, B[i + 1], B[i], T[i], T[i + 1]) }
    const nrm = (i: number): V3 => { const j = Math.min(i + 1, bays), k = Math.max(i - 1, 0); return unit(cross3(sub3(B[j], B[k]), sub3(T[i], B[i]))) }
    for (let i = 0; i <= bays; i++) bar(green, B[i], T[i], nrm(i), w, 0.02, detail ? 0.22 : 0.2, true, capped)
    for (let r = 0; r <= rows; r++) for (let i = 0; i < bays; i++) {
      const t = r / rows, a = lerp3(B[i], T[i], t), b = lerp3(B[i + 1], T[i + 1], t)
      bar(green, a, b, nrm(i), r === 0 || r === rows ? w * 1.5 : w * 0.8, 0.01, detail ? 0.2 : 0.14, false)
    }
  }

  /** Pink tube over a blue one on brackets, following a coping. */
  const rail = (pts: V3[], both: boolean, r = detail ? 0.3 : 0.36) => {
    const up = (q: V3, d: number): V3 => [q[0], q[1], q[2] + d]
    const o = (q: V3): V3 => q
    tube(pink, pts.map((q) => up(o(q), both ? 0.98 : 0.42)), r)
    if (both) tube(blue, pts.map((q) => up(o(q), 0.36)), r * 0.88)
    if (!detail) return
    for (let i = 0; i < pts.length - 1; i++) {
      const L = Math.hypot(...sub3(pts[i + 1], pts[i])), n = Math.max(1, Math.round(L / 3.2))
      for (let k = 0; k < n; k++) { const q = add3(pts[i], sub3(pts[i + 1], pts[i]), (k + 0.5) / n), t = unit(sub3(pts[i + 1], pts[i])); bar(dark, up(q, -0.02), up(q, both ? 0.86 : 0.3), t, 0.62, -0.06, 0.06, false) }
    }
  }

  /** Ridge roof over a rectangle; hips of the given depth at either end (0 = gable). */
  const ridge = (p: Part, x0: number, x1: number, y0: number, y1: number, along: 'x' | 'y', h0: number, h1: number, hip0: number, hip1: number, ribs = 0) => {
    const v = (s: number, c: number, h: number): V3 => along === 'x' ? P([s, c], h) : P([c, s], h)
    const [s0, s1, c0, c1] = along === 'x' ? [x0, x1, y0, y1] : [y0, y1, x0, x1], m = (c0 + c1) / 2
    const q = (pp: Part, ...a: V3[]) => { const o = along === 'x' ? a : [...a].reverse(); for (let i = 1; i < o.length - 1; i++) tri(pp, o[0], o[i], o[i + 1]) }
    const R0 = v(s0 + hip0, m, h1), R1 = v(s1 - hip1, m, h1)
    q(p, v(s0, c0, h0), v(s1, c0, h0), R1, R0); q(p, v(s1, c1, h0), v(s0, c1, h0), R0, R1)
    q(hip0 ? p : stone, v(s0, c1, h0), v(s0, c0, h0), R0); q(hip1 ? p : stone, v(s1, c0, h0), v(s1, c1, h0), R1)
    if (!ribs) return
    const up: V3 = [0, 0, 1], w = 0.16
    bar(dark, R0, R1, up, 0.4, -0.05, 0.14, true, true)
    if (hip0) for (const c of [c0, c1]) bar(dark, v(s0, c, h0), R0, up, 0.24, -0.05, 0.12)
    if (hip1) for (const c of [c0, c1]) bar(dark, v(s1, c, h0), R1, up, 0.24, -0.05, 0.12)
    const n = Math.round((s1 - s0) / ribs)
    for (let k = 1; k < n; k++) {
      const s = s0 + ((s1 - s0) * k) / n, f = Math.min(1, hip0 ? (s - s0) / hip0 : 1, hip1 ? (s1 - s) / hip1 : 1)
      if (f < 0.25) continue
      for (const c of [c0, c1]) bar(dark, v(s, c, h0), v(s, c + (m - c) * f, h0 + (h1 - h0) * f), up, w, -0.05, 0.1, false)
    }
  }

  // ================================================================ NEUE STAATSGALERIE
  // ---- terrace: a stone podium along the street, stairs sunk into its edge
  const T0 = 9.15 // top at the street edge; it rises a little inward to stay clear of the map's ground
  const ter = (c: P2) => T0 + Math.max(0, c[0] + 37.3) * 0.0413
  const SX = -41.2, NX = -37.3, SN = 4.1, SS = -42.5
  // west faces are walked southward
  facade([SX, 16.6], [SX, SN], FOOT, T0); facade([NX, SN], [NX, SS], FOOT, T0); facade([SX, SS], [SX, -84.0], FOOT, T0)
  wallPoly([-20.5, 17.9], [-39.6, 17.9], [[0, FOOT], [19.1, FOOT], [19.1, T0], [0, T0 + 0.696]]); facade([-39.6, 17.9], [SX, 16.6], FOOT, T0)
  face(dark, [SX, SN], [NX, SN], FOOT, T0); face(dark, [NX, SS], [SX, SS], FOOT, T0)
  flat(dark, [[SX, -84], [-20, -84], [-20, 17.9], [-39.6, 17.9], [SX, 16.6], [SX, SN], [NX, SN], [NX, SS], [SX, SS]], ter)
  // low kerb with the fat pink tube
  const kerb = (path: P2[], ends = true) => { band(dark, path, 0.04, -0.55, T0 - 0.35, T0 + 0.42, { bottom: false, ends }); const q = offset(path, -0.25); rail(q.map((c) => P(c, T0 + 0.42)), false) }
  kerb([[-24.2, 17.9], [-39.6, 17.9], [SX, 16.6], [SX, SN + 0.05]])
  kerb([[NX, SN], [NX, SS]]); kerb([[SX, SS], [SX, -83.6]])
  // the two flights down to the street, with their stone cheeks
  const flight = (y0: number, y1: number, h1: number) => { // y0 at the terrace, y1 at the foot
    const X0 = SX + 0.02, X1 = SX + 0.48, L = Math.abs(y1 - y0)
    const a: P2 = [SX, Math.max(y0, y1)], b: P2 = [SX, Math.min(y0, y1)], down = y1 < y0
    const t0 = down ? T0 + 0.35 : h1 + 0.9, t1 = down ? h1 + 0.9 : T0 + 0.35
    wallPoly(a, b, [[0, FOOT], [L, FOOT], [L, t1], [0, t0]])
    const A = P([X0 - 0.1, a[1]], t0), B = P([X0 - 0.1, b[1]], t1), up: V3 = [0, 0, 1]
    bar(dark, [A[0] + 0.3, A[1], A[2]], [B[0] + 0.3, B[1], B[2]], up, 0.72, -0.05, 0.16)
    quad(stone, P([X1, b[1]], FOOT), P([X1, a[1]], FOOT), P([X1, a[1]], t0), P([X1, b[1]], t1))
    const e = down ? b : a; face(dark, down ? [SX, e[1]] : [X1, e[1]], down ? [X1, e[1]] : [SX, e[1]], FOOT, h1 + 0.9)
    tube(pink, [[A[0] + 0.3, A[1], A[2] + 0.58], [B[0] + 0.3, B[1], B[2] + 0.58]], detail ? 0.3 : 0.36)
    const N = detail ? 14 : 5, hs = (k: number) => T0 - ((T0 - h1) * k) / N
    for (let k = 1; k < N; k++) {
      const p0 = y0 + ((y1 - y0) * (k - 1)) / N, p1 = y0 + ((y1 - y0) * k) / N, lo = Math.min(p0, p1), hi = Math.max(p0, p1), z = hs(k)
      quad(dark, P([X1, lo], z), P([NX, lo], z), P([NX, hi], z), P([X1, hi], z))
      const foot = k === N - 1 ? FOOT : hs(k + 1)
      if (down) face(dark, [X1, lo], [NX, lo], foot, z); else face(dark, [NX, hi], [X1, hi], foot, z)
    }
  }
  flight(SN, -15, 6.9); flight(SS, -36.2, 6.9)
  // the street gate: glazed gable on blue posts with red beams
  {
    const gx0 = -42.6, gx1 = -38.0, gy0 = -32.6, gy1 = -28.6
    for (const x of [gx0, gx1]) for (const y of [gy0, gy1]) box(blue, x - 0.32, x + 0.32, y - 0.32, y + 0.32, FOOT, 12.6, false)
    for (const y of [gy0, gy1]) box(pink, gx0 - 0.7, gx1 + 0.7, y - 0.24, y + 0.24, 12.6, 13.1)
    for (const x of [gx0, gx1]) box(pink, x - 0.24, x + 0.24, gy0 + 0.24, gy1 - 0.24, 12.6, 13.1)
    ridge(glass, gx0 - 0.7, gx1 + 0.7, gy0 - 0.5, gy1 + 0.5, 'x', 13.14, 14.5, 1.0, 1.0, detail ? 0.95 : 0)
    quad(dark, P([gx0 - 0.7, gy1 + 0.5], 13.14), P([gx1 + 0.7, gy1 + 0.5], 13.14), P([gx1 + 0.7, gy0 - 0.5], 13.14), P([gx0 - 0.7, gy0 - 0.5], 13.14))
  }

  // ---- foyer: the leaning wave of green-framed glass
  const F0 = 9.95, F1 = 16.55
  const baseW: P2[] = [[-31.5, -11.2], [-31.55, -13], [-31.2, -15.4], [-30.1, -17.7], [-28.3, -19.8], [-26.7, -21.5], [-25.5, -23.5], [-24.75, -25.8], [-24.5, -28.1]]
  const topW: P2[] = [[-28.35, -11.2], [-28.4, -13], [-28.1, -15], [-27.2, -17], [-26, -19], [-24.9, -21], [-24.15, -23], [-23.75, -25], [-23.6, -28.1]]
  const step = <T,>(q: T[]): T[] => (detail ? q : q.filter((_, i) => i % 2 === 0))
  curtain(baseW, F0, topW, F1, detail ? 21 : 8, detail ? 3 : 2, detail ? 0.15 : 0.34)
  band(dark, step(baseW), 0.55, -0.4, 8.9, F0, { bottom: false, inner: false, ends: true })
  { // battered pier at the north end, square one at the south
    const a: P2 = [-13.8, -10.3], b: P2 = [-32.1, -10.3], L = 18.3
    wallPoly(a, b, [[0, 9.0], [L, 9.0], [L - 3.75, 16.9], [0, 16.9]])
    const N: P2 = [-32.1, -10.3], S: P2 = [-32.1, -11.2], Nt: P2 = [-28.35, -10.3], St: P2 = [-28.35, -11.2]
    for (const [, , h0, h1, m] of patches('stone', N, S, 0, 0.9, 9.0, 16.9)) { const f = (h: number) => (h - 9) / 7.9; quad(m, P(at(N, Nt, f(h0)), h0), P(at(S, St, f(h0)), h0), P(at(S, St, f(h1)), h1), P(at(N, Nt, f(h1)), h1)) }
    wallPoly([-32.1, -11.2], [-26, -11.2], [[0, 9.0], [6.1, 9.0], [6.1, 16.9], [3.75, 16.9]])
    quad(dark, P(Nt, 16.9), P(St, 16.9), P([-13.8, -11.2], 16.9), P([-13.8, -10.3], 16.9))
    face(dark, [-26, -11.2], [-13.8, -11.2], 16.5, 16.9); face(dark, [-13.8, -11.2], [-13.8, -10.3], 14.7, 16.9)
    const sq: P2[] = [[-24.75, -28.1], [-24.75, -29], [-13.8, -29], [-13.8, -23.9]]
    facade(sq[0], sq[1], 9.0, 16.9); facade(sq[1], sq[2], 9.0, 16.9); facade(sq[2], [-13.8, -28.1], 11.9, 16.9); facade([-13.8, -28.1], sq[3], 11.9, F1)
    face(dark, [-13.8, -28.1], [-24.75, -28.1], 16.5, 16.9)
    face(dark, [-23.4, -28.1], [-24.75, -28.1], 9, 16.9)
    flat(dark, [[-24.75, -29], [-13.8, -29], [-13.8, -28.1], [-24.75, -28.1]], 16.9)
    facade([-13.8, -16.0], [-13.8, -11.2], 14.7, 16.55)
  }
  flat(dark, [...step(topW), [-13.8, -28.1], [-13.8, -11.2]], F1)
  // entrance under the canopy: two red revolving doors in a dark opening
  block(glass, [-20.6, -10.3], [-30, -10.3], 0.2, 6.4, -0.1, 0.07, 9.4, 12.5)
  for (const x of [-22.6, -25.0]) { const n = detail ? 12 : 6, ring: P2[] = Array.from({ length: n }, (_, k) => [x + 1.12 * Math.cos((2 * Math.PI * k) / n), -10.1 + 1.12 * Math.sin((2 * Math.PI * k) / n)]); ring.forEach((a, k) => face(pink, a, ring[(k + 1) % n], 9.2, 12.4)); flat(pink, ring, 12.4) }

  /** Stirling's entrance canopy: a blue beam, glazed gables behind it, a red A-frame on the wall. */
  const canopy = (A: P2, B: P2, depthA: number, depthB: number, h: number, gables: number, frame: [P2, P2, number]) => {
    // beam A-B with the wall on its left; depths to the wall at either end
    const n = out(A, B), L = dist(A, B), up: V3 = [0, 0, 1]
    bar(blue, P(A, h), P(B, h), up, 0.42, 0, 0.62)
    const inn = (s: number, f: number, z: number): V3 => { const q = at(A, B, s / L), d = (depthA + ((depthB - depthA) * s) / L) * f; return P([q[0] - n[0] * d, q[1] - n[1] * d], z) }
    for (let g = 0; g < gables; g++) {
      const s0 = (L * (g + 0.06)) / gables, s1 = (L * (g + 0.94)) / gables, m = (s0 + s1) / 2, under = detail ? -0.09 : 0, e = h + (detail ? 0.72 : 0.6), r = h + 1.95
      for (const [a, b] of [[s0, m], [m, s1]] as P2[]) {
        const za = a === m ? r : e, zb = b === m ? r : e
        const q = [inn(a, 0.05, za), inn(b, 0.05, zb), inn(b, 0.94, zb), inn(a, 0.94, za)]
        quad(glass, q[0], q[1], q[2], q[3]); quad(dark, add3(q[3], up, under), add3(q[2], up, under), add3(q[1], up, under), add3(q[0], up, under))
        const k = detail ? 4 : 0
        if (detail) for (let i = 0; i <= k; i++) { const f = 0.05 + (0.89 * i) / k; bar(dark, inn(a, f, za), inn(b, f, zb), up, 0.16, -0.12, 0.1) }
      }
      if (detail) for (const s of [s0, m, s1]) bar(dark, inn(s, 0.02, s === m ? r : e), inn(s, 0.97, s === m ? r : e), up, 0.2, -0.14, 0.12)
      if (detail) bar(dark, inn(s0, 0.1, e - 0.2), inn(s0, 1, e - 0.2), up, 0.26, -0.19, 0.1); if (detail) bar(dark, inn(s1, 0.1, e - 0.2), inn(s1, 1, e - 0.2), up, 0.26, -0.19, 0.1)
    }
    const [p0, p1, top] = frame, m = at(p0, p1, 0.5), r = detail ? 0.15 : 0.22
    tube(pink, [P(p0, h + 0.3), P(m, top)], r, detail ? 6 : 4); tube(pink, [P(p1, h + 0.3), P(m, top)], r, detail ? 6 : 4)
    if (detail) { tube(pink, [P(p0, h + 0.3), P(p1, h + 0.3)], r, 6); tube(pink, [P(at(p0, m, 0.5), h + 0.3 + (top - h - 0.3) * 0.5), P(at(p1, m, 0.5), h + 0.3 + (top - h - 0.3) * 0.5)], r * 0.9, 6); tube(pink, [P(p0, h + 0.4), P(at(p1, m, 0.5), h + 0.3 + (top - h - 0.3) * 0.5)], r * 0.8, 6) }
  }
  canopy([-23.6, 4.2], [-30.0, -9.2], 3.1, 6.5, 12.75, 3, [[-21.0, 5.2], [-21.0, 2.3], 21.6])

  // ---- the small drum with its glass cone
  const circ = (cx: number, cy: number, r: number, n: number, a0 = 0): P2[] => Array.from({ length: n }, (_, k) => [cx + r * Math.cos(a0 + (2 * Math.PI * k) / n), cy + r * Math.sin(a0 + (2 * Math.PI * k) / n)])
  {
    const c = circ(-13.9, -20.4, 4.5, detail ? 24 : 8)
    loop(c, 14.5, 18.05, 'stone')
    band(dark, c, 0.05, -0.4, 18.05, 18.25, { closed: true, bottom: false })
    const i = offset(c, -0.4, true), t = circ(-13.9, -20.4, 0.5, c.length)
    i.forEach((a, k) => { const j = (k + 1) % c.length; quad(glass, P(a, 18.1), P(i[j], 18.1), P(t[j], 19.5), P(t[k], 19.5)) })
    flat(dark, t, 19.5)
    if (detail) i.forEach((a, k) => { if (k % 2 === 0) bar(dark, P(a, 18.1), P(t[k], 19.5), [0, 0, 1], 0.14, -0.03, 0.1, false) })
  }

  // ---- decks round the rotunda
  const C: P2 = [4.2, -30.5], RO = 16.2, RI = 14.7, rad = Math.PI / 180, TOP = 21.8, DECK = 14.8, COURT = 9.97, RD = detail ? 15.6 : 15.1
  const cp = (r: number, deg: number): P2 => [C[0] + r * Math.cos(deg * rad), C[1] + r * Math.sin(deg * rad)]
  const arc = (r: number, from: number, to: number): P2[] => { const n = Math.max(1, Math.round(Math.abs(to - from) / (detail ? 10 : 28))); return Array.from({ length: n + 1 }, (_, k) => cp(r, from + ((to - from) * k) / n)) }
  flat(dark, [[-20.4, -10.3], [-13.8, -10.3], [-13.8, -28.9], ...arc(RD, 174, 6), [24.2, -28.8], [21.5, -21.3], [21.5, 1.9], [-20.4, 1.9]], DECK)
  const U0: P2 = [-28.3, -64.4], U1: P2 = [-20.0, -33], O0: P2 = [-31.5, -64.0], O1: P2 = [-23.25, -33], O2: P2 = [-22.2, -29]
  flat(dark, [U0, [22.5, -64.2], [22.5, -33], ...arc(RD, 351, 189), [-12, -33], U1], DECK)
  facade([-20.4, 1.9], [-20.4, -10.3], 9.0, 15.0); band(dark, [[-20.4, 1.9], [-20.4, -10.3]], 0.06, -0.5, 15.0, 15.2)
  facade([-13.8, -29], [-11.5, -29], 11.9, 14.8)
  // upper deck wall with both tubes; ramp up from the terrace and landing at its foot
  facade([-10.8, -33], U1, 12.0, 14.95); facade(U1, U0, 8.9, 14.95, [])
  facade(U0, [-22.6, -64.4], 8.9, 14.95, [{ s: 4.0, w: 0.7, h0: 10.9, h1: 11.9 }])
  facade([-22.6, -64.4], [-20.2, -64.4], 14.6, 14.95)
  band(dark, [[-11.3, -33], U1, U0, [-20.4, -64.4]], 0.06, -0.55, 14.95, 15.15, { cope: true })
  { const q = offset([U1, U0, [-21.4, -64.4]], -0.25); rail(q.map((c) => P(c, 15.15)), true) }
  const RH = 12.2
  quad(dark, P(O0, 9.45), P(U0, 9.75), P(U1, RH), P(O1, RH))
  flat(dark, [O2, O1, U1, [-10.8, -33], [-10.8, -29]], RH)
  {
    const L1 = dist(O2, O1), L = L1 + dist(O1, O0), h = (s: number) => (s < L1 ? RH + 0.3 : RH + 0.3 + ((9.75 - RH - 0.3) * (s - L1)) / (L - L1))
    wallPoly(O2, O1, [[0, 8.9], [L1, 8.9], [L1, h(L1)], [0, h(0)]])
    wallPoly(O1, O0, [[0, 8.9], [L - L1, 8.9], [L - L1, h(L)], [0, h(L1)]])
    const n = out(O1, O0), q = (c: P2, z: number): V3 => P([c[0] - n[0] * 0.22, c[1] - n[1] * 0.22], z)
    const pts = [q(O2, h(0)), q(O1, h(L1)), q(O0, h(L))]
    for (let i = 0; i < 2; i++) bar(dark, pts[i], pts[i + 1], [0, 0, 1], 0.6, -0.35, 0.14)
    rail([pts[0], pts[1], pts[2]].map((v) => [v[0], v[1], v[2] + 0.14] as V3), true)
  }

  // ---- the rotunda: a ring wall with real openings, open to the sky
  type Gap = [number, number, number, number, boolean?] // degrees from, to; heights; arched
  const gaps: Gap[] = [[-7.5, 7.5, 18.0, TOP], [174, 186, RH, 17.6, true], [205, 220, 15.35, 18.4], [310, 324, 15.35, 18.6], [271, 278, DECK, 17.4]]
  const breaks: number[] = []
  {
    const e = [...new Set(gaps.flatMap((g) => [((g[0] % 360) + 360) % 360, ((g[1] % 360) + 360) % 360]))].sort((a, b) => a - b)
    e.forEach((a, i) => { const b = i < e.length - 1 ? e[i + 1] : e[0] + 360, open = gaps.some((g) => Math.abs((((g[0] + 360) % 360) - a)) < 1e-6), n = open ? 1 : Math.max(1, detail ? Math.round((b - a) / 9) : Math.ceil((b - a) / 46)); for (let k = 0; k < n; k++) breaks.push(a + ((b - a) * k) / n) })
  }
  const RAMP0 = 174, RAMP1 = -7.5, ramp = (deg: number) => Math.min(18.0, RH + ((18.0 - RH) * (RAMP0 - deg)) / (RAMP0 - 10)), RP = 11.9
  breaks.forEach((a, i) => {
    const b = i < breaks.length - 1 ? breaks[i + 1] : breaks[0] + 360, m = (((a + b) / 2) + 360) % 360
    const g = gaps.find((q) => (m > q[0] && m < q[1]) || (m - 360 > q[0] && m - 360 < q[1]))
    const o0 = cp(RO, a), o1 = cp(RO, b), i0 = cp(RI, a), i1 = cp(RI, b), W = dist(o0, o1), w = dist(i0, i1)
    const floor = m < 174 && m > 7.5 ? ramp(b) - 0.4 : COURT - 0.3
    const lowO = m > 150 && m < 208 ? 11.9 : 14.6
    if (!g) {
      facade(o0, o1, lowO, TOP)
      const holes: Hole[] = m > 192 && m < 247 && detail && w > 2.2 ? [{ s: w / 2, w: 1.75, h0: COURT + 0.35, h1: COURT + 2.9, kind: 'arch' }] : []
      facade(i1, i0, floor, TOP, holes)
      quad(dark, P(o0, TOP), P(o1, TOP), P(i1, TOP), P(i0, TOP))
    } else {
      const arched = detail && !!g[4], hole: Hole = { s: W / 2, w: W - 0.002, h0: g[2], h1: g[3], kind: 'open' }
      if (g[3] < TOP) { const hd = g[3] + (arched ? 0.02 : 0); face0(o0, o1, hd, TOP); face0(i1, i0, hd, TOP); quad(dark, P(o0, TOP), P(o1, TOP), P(i1, TOP), P(i0, TOP)) }
      if (g[2] > lowO) facade(o0, o1, lowO, g[2])
      facade(i1, i0, Math.min(floor, g[2] - 0.2), g[2])
      if (arched) {
        const c1 = (s: number, d = 0): P2 => { const q = at(o0, o1, s / W), n = out(o0, o1); return [q[0] + n[0] * d, q[1] + n[1] * d] }, c2 = (s: number): P2 => at(i1, i0, s / w)
        archHead(c1, hole, 0); archHead(c2, { ...hole, s: w / 2, w: w - 0.002 }, 0)
        const rise = 0.22, A = 6
        const z = (t: number, ww: number) => { const r = ww * rise, R = (ww * ww / 4 + r * r) / (2 * r), x = (t - 0.5) * ww; return g[3] - R + Math.sqrt(R * R - x * x) }
        for (let k = 0; k < A; k++) { const t0 = k / A, t1 = (k + 1) / A; quad(dark, P(at(i0, i1, t0), z(t0, w)), P(at(i0, i1, t1), z(t1, w)), P(at(o0, o1, t1), z(t1, W)), P(at(o0, o1, t0), z(t0, W))) }
      } else if (g[3] < TOP) quad(dark, P(i0, g[3]), P(i1, g[3]), P(o1, g[3]), P(o0, g[3]))
      quad(dark, P(o0, g[2]), P(o1, g[2]), P(i1, g[2]), P(i0, g[2]))
      // jambs; a gap spans exactly one piece in both models
      facade(o0, i0, g[2], g[3]); facade(i1, o1, g[2], g[3])
    }
  })
  function face0(a: P2, b: P2, h0: number, h1: number) { facade(a, b, h0, h1) }
  // court floor
  { const c = [...arc(RP + 0.05, -7.5, 174), ...arc(RI + (detail ? 0.2 : 0.7), 174, 352.5)]; flat(dark, c, COURT) }
  { // the ramp round the north half, and the arched windows climbing under it
    const n = detail ? 18 : 6, win = detail ? [7, 8, 9, 10, 11, 12] : [2, 3, 4]
    for (let k = 0; k < n; k++) {
      const a = RAMP0 + ((RAMP1 - RAMP0) * k) / n, b = RAMP0 + ((RAMP1 - RAMP0) * (k + 1)) / n, ha = ramp(a), hb = ramp(b)
      const p0 = cp(RP, a), p1 = cp(RP, b), q0 = cp(RI + (detail ? 0.1 : 0.6), a), q1 = cp(RI + (detail ? 0.1 : 0.6), b), e0 = cp(RP + 0.4, a), e1 = cp(RP + 0.4, b), w = dist(p0, p1)
      quad(dark, P(e0, ha), P(e1, hb), P(q1, hb), P(q0, ha))
      // the face toward the court: walked west to east, court on the right
      if (win.includes(k)) {
        const sill = COURT + 0.4 + (k - win[0]) * (detail ? 0.42 : 0.9), top = Math.min(ha + 1.0, sill + 2.7)
        facade(p0, p1, COURT - 0.2, top, [{ s: w / 2, w: detail ? 1.5 : 2.4, h0: sill, h1: sill + 2.3, kind: detail ? 'arch' : 'win' }])
        wallPoly(p0, p1, [[0, top], [w, top], [w, hb + 1], [0, ha + 1]])
      } else wallPoly(p0, p1, [[0, COURT - 0.2], [w, COURT - 0.2], [w, hb + 1], [0, ha + 1]])
      quad(stone, P(e1, hb), P(e0, ha), P(e0, ha + 1), P(e1, hb + 1))
      quad(dark, P(p0, ha + 1), P(p1, hb + 1), P(e1, hb + 1), P(e0, ha + 1))
    }
    const a = cp(RP, RAMP0), b = cp(RP + 0.4, RAMP0), c = cp(RI, RAMP0), d = cp(RP, RAMP1), e = cp(RP + 0.4, RAMP1), f = cp(RI, RAMP1)
    facade(c, a, COURT - 0.2, RH); face(stone, b, a, RH, RH + 1); face(stone, d, e, 18, 19); facade(d, f, COURT - 0.2, 18)
    // landing inside the west gate, with its parapet
    const l0 = cp(RI + 0.2, 187), l1 = cp(12.6, 187)
    flat(dark, [cp(RI + 0.2, 187), l1, cp(12.6, RAMP0), cp(RI + 0.2, RAMP0)], RH)
    facade(l0, l1, COURT - 0.2, RH + 1); facade(l1, cp(12.6, RAMP0), COURT - 0.2, RH + 1)
    face(dark, cp(12.9, RAMP0), cp(12.9, 186), RH, RH + 1); face(dark, cp(12.9, 186), cp(RI, 186), RH, RH + 1)
    face(dark, cp(12.6, RAMP0), cp(12.9, RAMP0), RH, RH + 1)
    flat(dark, [cp(12.6, 187), cp(12.6, RAMP0), cp(12.9, RAMP0), cp(12.9, 186)], RH + 1); flat(dark, [l0, l1, cp(12.9, 186), cp(RI, 186)], RH + 1)
    // stair from the court to the south deck, against the ring
    const s0 = cp(14.2, 247), s1 = cp(14.2, 272), m = detail ? 12 : 5, nn = out(s0, s1)
    const at2 = (t: number, d: number): P2 => { const q = at(s0, s1, t); return [q[0] - nn[0] * d, q[1] - nn[1] * d] }
    for (let k = 0; k < m; k++) {
      const z = COURT + ((DECK - COURT) * (k + 1)) / m, zp = COURT + ((DECK - COURT) * k) / m
      const a0 = at2(k / m, 1.7), a1 = at2((k + 1) / m, 1.7), b0 = at2(k / m, -0.8), b1 = at2((k + 1) / m, -0.8)
      quad(dark, P(b0, z), P(b1, z), P(a1, z), P(a0, z)); face(dark, a0, b0, zp, z)
      face0(a1, a0, COURT - 0.2, z)
    }
    { const e0 = at2(1, 1.7), e1 = at2(1, -0.8); facade(e1, e0, COURT - 0.2, DECK) }
    if (detail) { bar(dark, P(at2(0, 1.65), COURT + 1.0), P(at2(1, 1.65), DECK + 1.0), [0, 0, 1], 0.08, -0.05, 0.05); for (let k = 0; k <= 4; k++) { const q = at2(0.02 + k * 0.24, 1.65), z = COURT + (DECK - COURT) * (0.02 + k * 0.24); bar(dark, P(q, z), P(q, z + 1), [1, 0, 0], 0.07, -0.035, 0.035, false) } }
    // sunken Doric gate in the north-west of the court
    const g = cp(7.6, 128), dir: P2 = [Math.cos(38 * rad), Math.sin(38 * rad)]
    for (const s of [-1.35, 1.35]) {
      const c: P2 = [g[0] + dir[0] * s, g[1] + dir[1] * s], n2 = detail ? 12 : 6, lo = circ(c[0], c[1], 0.62, n2), hi = circ(c[0], c[1], 0.52, n2)
      if (!detail) box(stone, c[0] - 0.55, c[0] + 0.55, c[1] - 0.55, c[1] + 0.55, COURT, COURT + 1.9, false)
      else lo.forEach((q, k) => { const j = (k + 1) % n2; quad(stone, P(q, COURT), P(lo[j], COURT), P(hi[j], COURT + 1.9), P(hi[k], COURT + 1.9)) })
      if (detail) box(dark, c[0] - 0.72, c[0] + 0.72, c[1] - 0.72, c[1] + 0.72, COURT + 1.9, COURT + 2.2)
    }
    const ga: P2 = [g[0] - dir[0] * 2.6, g[1] - dir[1] * 2.6], gb: P2 = [g[0] + dir[0] * 2.6, g[1] + dir[1] * 2.6]
    block(dark, ga, gb, 0, 5.2, -0.6, 0.6, COURT + (detail ? 2.2 : 1.9), COURT + 3.2, true)
    if (detail) for (const deg of [118, 104, 92, 79, 66, 214, 318]) { // the court's marble figures
      const c = cp(deg > 200 ? 12.6 : 10.4, deg), k = circ(c[0], c[1], 0.3, 6), k2 = circ(c[0], c[1], 0.2, 6), k3 = circ(c[0], c[1], 0.27, 6), k4 = circ(c[0], c[1], 0.12, 6), hd = circ(c[0], c[1], 0.16, 6)
      box(dark, c[0] - 0.42, c[0] + 0.42, c[1] - 0.42, c[1] + 0.42, COURT, COURT + 0.62)
      const z = COURT + 0.62, lofts: [P2[], number][] = [[k, z], [k2, z + 0.95], [k3, z + 1.35], [k4, z + 1.52], [hd, z + 1.68], [k4, z + 1.88]]
      for (let q = 0; q < lofts.length - 1; q++) for (let j = 0; j < 6; j++) { const jj = (j + 1) % 6, [A, za] = lofts[q], [B, zb] = lofts[q + 1]; quad(stone, P(A[j], za), P(A[jj], za), P(B[jj], zb), P(B[j], zb)) }
      flat(stone, k4, z + 1.88)
    }
  }
  // the public path out to Urbanstrasse
  { const y0 = -32.95, y1 = -28.75; flat(dark, [[19.6, y0], [41.4, y0], [41.4, y1], [19.6, y1]], 18.0); facade([41.4, y1], [37.1, y1], FOOT, 18); facade([19.4, y0], [24, y0], 14.6, 18.9); facade([24.2, y1], [19.4, y1], 14.6, 18.9)
    band(dark, [[19.4, y0], [24, y0]], 0.06, -0.41, 18.9, 19.05); band(dark, [[24.2, y1], [19.4, y1]], 0.06, -0.41, 18.9, 19.05)
    face0([24, y0 + 0.35], [19.4, y0 + 0.35], 18, 18.95); face0([19.4, y1 - 0.35], [24.2, y1 - 0.35], 18, 18.95)
    for (const y of [y1, y0 + 0.35]) { face(stone, [19.4, y], [19.4, y - 0.35], 14.6, 18.9); const x = y === y1 ? 24.2 : 24; face(stone, [x, y - 0.35], [x, y], 17.9, 18.9) } }

  // ---- the lantern stair on the south deck: a stone wedge with a green glazed front
  {
    const WX0 = -17.2, WX1 = -13.7, y0 = -36, y1 = -64, h = (y: number) => 15.0 + ((y0 - y) / (y0 + 62)) * 5.2, H1 = h(-62)
    wallPoly([WX1, y1], [WX1, y0], [[0, DECK - 0.1], [28, DECK - 0.1], [28, h(y0)], [2, H1], [0, H1]])
    wallPoly([WX1, y1], [WX1, y0], [[2, H1], [6.4, h(-57.6)], [6.4, 20.2], [2, 20.2]]); face(stone, [WX1, -57.6], [-16.2, -57.6], h(-57.6), 20.2)
    wallPoly([WX0, y0], [WX0, -57.74], [[0, DECK - 0.1], [21.74, DECK - 0.1], [21.74, h(-57.74)], [0, h(y0)]]) // its last metre stands behind the glass
    { const e: V3 = P([-16.42, -56.95], 18.95), f = P([-16.2, -57.6], 20.2), g = P([-16.2, -57.6], h(-57.6) - 0.05); tri(stone, e, f, g); tri(stone, e, g, f) }
    face(dark, [WX1, y0], [WX0, y0], DECK - 0.1, h(y0))
    quad(dark, P([WX0, -62], H1), P([WX1, -62], H1), P([WX1, y0], h(y0)), P([WX0, y0], h(y0)))
    const base: P2[] = [[-17.2, -54.6], [-19.0, -55.7], [-20.8, -57.6], [-22.2, -60.2], [-22.9, -63.2]], top: P2[] = [[-16.2, -57.6], [-17.2, -58.3], [-18.3, -59.5], [-19.3, -61.2], [-19.9, -63.2]]
    curtain(base, DECK, top, 20.2, detail ? 11 : 4, detail ? 2 : 1, detail ? 0.18 : 0.32, false, !detail)
    flat(dark, [...top, [-19.9, -64.0], [WX1, -64.0], [WX1, -57.6]], 20.2)
    // sloping end pier against the gallery
    wallPoly([-23.4, -64.1], [-19.6, -64.1], [[0, DECK], [3.8, DECK], [3.8, 20.4], [3.4, 20.4]]); wallPoly([-19.6, -63.3], [-23.4, -63.3], [[0, DECK], [3.8, DECK], [0.4, 20.4], [0, 20.4]])
    quad(dark, P([-23.4, -64.1], DECK), P([-20.0, -64.1], 20.4), P([-20.0, -63.3], 20.4), P([-23.4, -63.3], DECK)); quad(dark, P([-20, -64.1], 20.4), P([-19.6, -64.1], 20.4), P([-19.6, -63.3], 20.4), P([-20, -63.3], 20.4))
  }

  // ---- the gallery U with its concave cornice
  const GT = 23.5, CV = 21.85, CP = 2.0
  /** Cavetto along an inner wall: quarter curve out to a straight lip. */
  const cavetto = (path: P2[], caps: [boolean, boolean]) => {
    const n = detail ? 5 : 2, pr: P2[] = []
    for (let k = 0; k <= n; k++) { const t = (Math.PI / 2) * (k / n); pr.push([CP * (1 - Math.cos(t)), CV + 1.75 * Math.sin(t)]) }
    pr.push([CP, 24.0], [-0.5, 24.0], [-0.5, GT])
    const L = pr.map(([d]) => offset(path, d))
    for (let i = 0; i < path.length - 1; i++) for (let k = 0; k < pr.length - 1; k++) quad(dark, P(L[k][i], pr[k][1]), P(L[k][i + 1], pr[k][1]), P(L[k + 1][i + 1], pr[k + 1][1]), P(L[k + 1][i], pr[k + 1][1]))
    caps.forEach((c, e) => {
      if (!c) return
      const i = e ? path.length - 1 : 0, corner = P(L[0][i], 24.0)
      for (let k = 0; k < n + 1; k++) { const a = P(L[k][i], pr[k][1]), b = P(L[k + 1][i], pr[k + 1][1]); if (e) tri(stone, corner, b, a); else tri(stone, corner, a, b) }
      const j = L[pr.length - 2][i], g0 = P(L[0][i], GT); if (e) quad(stone, g0, P(j, GT), P(j, 24.0), corner); else quad(stone, P(j, GT), g0, corner, P(j, 24.0))
    })
  }
  const deckWin = (s: number[]): Hole[] => s.map((x) => ({ s: x, w: 1.7, h0: DECK + 0.1, h1: DECK + 4.2 }))
  { // north and east wing
    const p: P2[] = [[-20.5, 1.9], [21.5, 1.9], [21.5, -21.3], [24.2, -28.8]]
    facade(p[0], p[1], 9.0, CV, deckWin([14, 24, 34])); facade(p[1], p[2], DECK - 0.1, CV, deckWin([7, 15])); facade(p[2], p[3], DECK - 0.1, CV)
    cavetto(p, [true, true])
    facade(p[3], [37.1, -28.8], 14.6, GT); facade([37.1, -28.8], [37.1, 17.9], FOOT, GT); facade([37.1, 17.9], [-20.5, 17.9], FOOT, GT)
    facade([-20.5, 17.9], p[0], 8.9, GT, [{ s: 14.9, w: 0.45, h0: 21.9, h1: 23.0 }])
    flat(dark, [...p, [37.1, -28.8], [37.1, 17.9], [-20.5, 17.9]], GT)
    band(dark, [p[3], [37.1, -28.8], [37.1, 17.9], [-20.5, 17.9], [-20.5, 2.4]], 0.06, -0.4, GT, GT + 0.3, { cope: true })
  }
  { // south wing and its return
    const p: P2[] = [[22.5, -33], [22.5, -64], [-20.2, -64]]
    facade(p[0], p[1], DECK - 0.1, CV, deckWin([9, 20])); facade(p[1], p[2], DECK - 0.1, CV, deckWin([9, 18, 27]))
    cavetto(p, [true, true])
    facade([-20.2, -64], [-20.2, -79.8], 8.9, GT, [{ s: 1.1, w: 0.45, h0: 21.9, h1: 23.0 }])
    facade([-20.2, -79.8], [33.4, -79.8], FOOT, GT); facade([33.4, -79.8], [33.4, -53.1], FOOT, GT); face(stone, [33.4, -53.1], [36.9, -53.1], FOOT, GT); facade([36.9, -53.1], [36.9, -32.95], FOOT, GT); facade([36.9, -32.95], [22.5, -32.95], 14.6, GT)
    flat(dark, [[-20.2, -79.8], [33.4, -79.8], [33.4, -53.1], [36.9, -53.1], [36.9, -32.95], [22.5, -32.95], [22.5, -64], [-20.2, -64]], GT)
    band(dark, [[-20.2, -64.5], [-20.2, -79.8], [33.4, -79.8], [33.4, -53.1], [36.9, -53.1], [36.9, -32.95], p[0]], 0.06, -0.4, GT, GT + 0.3, { cope: true })
    if (detail) for (const y of [-68.4, -69.5]) box(dark, -20.9, -19.9, y - 0.4, y + 0.4, 22.0, 22.5) // stone spouts
  }
  /** The pale rooflight strip: low glazed ridge on an upstand, along a bent centre line. */
  const rooflight = (path: P2[], w: number) => {
    const pr: P2[] = [[w, GT], [w, 24.15], [0.9, 25.15], [-0.9, 25.15], [-w, 24.15], [-w, GT]], L = pr.map(([d]) => offset(path, d)), n = path.length
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < 5; k++) quad(stone, P(L[k][i], pr[k][1]), P(L[k][i + 1], pr[k][1]), P(L[k + 1][i + 1], pr[k + 1][1]), P(L[k + 1][i], pr[k + 1][1]))
    for (const i of [0, n - 1]) { const q = pr.map((_, k) => P(L[k][i], pr[k][1])); for (let k = 1; k < 5; k++) if (i) tri(stone, q[0], q[k + 1], q[k]); else tri(stone, q[0], q[k], q[k + 1]) }
    const up: V3 = [0, 0, 1]
    for (let i = 0; i < n - 1; i++) for (const s of [-1, 1]) bar(dark, P(offset(path, s * 0.9)[i], 25.15), P(offset(path, s * 0.9)[i + 1], 25.15), up, 0.24, -0.04, 0.1, false, true)
    for (let i = 0; i < n - 1; i++) {
      const a = path[i], b = path[i + 1], l = dist(a, b), N = Math.round(l / (detail ? 3.4 : 34)), nn = out(a, b), lo = i ? w + 0.6 : 0.5, hi = i < n - 2 ? l - w - 0.6 : l - 0.5
      for (let k = 0; k <= N; k++) { const q = at(a, b, (lo + ((hi - lo) * k) / N) / l); for (const s of [-1, 1]) bar(dark, P([q[0] + nn[0] * w * s, q[1] + nn[1] * w * s], 24.15), P([q[0] + nn[0] * 0.9 * s, q[1] + nn[1] * 0.9 * s], 25.15), up, detail ? 0.16 : 0.3, -0.04, 0.09, false) }
    }
  }
  rooflight([[-19, 10.6], [30.2, 10.6], [30.2, -22.6]], 4.7)
  rooflight([[28.3, -34.6], [28.3, -71.8], [-18.8, -71.8]], 4.6)

  // ---- theatre foyer: the bulging green bay under the terrace deck
  {
    const full: P2[] = [[-23.7, -68.8], [-24.4, -70], [-24.9, -71.3], [-25.3, -73.9], [-25.1, -76.8], [-24.6, -78.2], [-23.8, -79.9]], c = detail ? full : full.filter((_, i) => i % 2 === 0)
    const e = c[c.length - 1]
    facade([-22.6, -64.4], [-22.6, -68.8], 8.9, 14.7); facade([-22.6, -79.9], [-22.6, -84], 8.9, 14.7)
    curtain(c, 9.6, c, 14.5, detail ? 9 : 4, detail ? 2 : 1, detail ? 0.2 : 0.34)
    curtain([[-22.6, -68.8], c[0]], 9.6, [[-22.6, -68.8], c[0]], 14.5, 1, detail ? 2 : 1, detail ? 0.2 : 0.34); curtain([e, [-22.6, -79.9]], 9.6, [e, [-22.6, -79.9]], 14.5, 1, detail ? 2 : 1, detail ? 0.2 : 0.34)
    band(dark, [[-22.6, -68.8], ...c, [-22.6, -79.9]], 0.3, -0.2, 9.0, 9.6, { bottom: false, inner: false, ends: false })
    flat(dark, [[-22.6, -84], [-20.2, -84], [-20.2, -64.4], [-22.6, -64.4], [-22.6, -68.8], ...c, [-22.6, -79.9]], 14.7)
    if (detail) band(green, [[-22.6, -68.8], ...c, [-22.6, -79.9]], 0.2, -0.1, 14.5, 14.8, { ends: false })
  }

  // ---- Kammertheater: render over a banded base, a vaulted passage under it
  {
    const X0 = -41.3, X1 = 8.9, Y0 = -101, Y1 = -84, t0 = -36.2, t1 = -25.4, floor = 9.35, tw = t1 - t0
    const eyes = Array.from({ length: 9 }, (_, k): Hole => ({ s: 2.45 + k * 4.62, w: 0.75, h0: 21.4, h1: 22.15 }))
    // south front
    const S0: P2 = [X0, Y0], S1: P2 = [-1.4, Y0]
    facade(S0, S1, FOOT, 23.7, [...(detail ? eyes.slice(0, 8) : eyes.filter((_, k) => k % 2 === 0)), { s: (t0 + t1) / 2 - X0, w: tw, h0: floor, h1: 12.9, kind: 'open' }, { s: -21.2 - X0, w: 6.4, h0: 9.9, h1: 11.5 }], 'theatre')
    // north front toward the terrace
    const N0: P2 = [X1, Y1], N1: P2 = [X0, Y1]
    facade(N0, N1, FOOT, 23.7, [...eyes.slice(4, 9).map((o) => ({ ...o, s: o.s + 8.6 })), { s: X1 - (t0 + t1) / 2, w: tw, h0: floor, h1: 12.9, kind: 'open' }], 'theatre')
    { const n = detail ? 16 : 8, c = circ(0, 0, 1.0, n), y = Y1 + 0.06, x = -30.8, h = 17.0; for (let k = 1; k < n - 1; k++) tri(glass, P([x - c[0][0], y], h + c[0][1]), P([x - c[k][0], y], h + c[k][1]), P([x - c[k + 1][0], y], h + c[k + 1][1])) }
    // the passage: flat segmental vault, real opening through the block
    const A = detail ? 10 : 4, rise = 2.3, R = (tw * tw / 4 + rise * rise) / (2 * rise), z = (x: number) => 12.9 - R + Math.sqrt(R * R - (x - (t0 + t1) / 2) ** 2)
    for (let k = 0; k < A; k++) {
      const a = t0 + (tw * k) / A, b = t0 + (tw * (k + 1)) / A
      quad(dark, P([a, Y0], z(a)), P([b, Y0], z(b)), P([b, Y0], 12.9), P([a, Y0], 12.9)); quad(dark, P([b, Y1], z(b)), P([a, Y1], z(a)), P([a, Y1], 12.9), P([b, Y1], 12.9))
      quad(stone, P([a, Y1], z(a)), P([b, Y1], z(b)), P([b, Y0], z(b)), P([a, Y0], z(a)))
    }
    face(dark, [t0, Y0], [t0, Y1], floor, 12.9 - rise); face(dark, [t1, Y1], [t1, Y0], floor, 12.9 - rise)
    flat(dark, rect(t0, t1, Y0, Y1), floor); 
    face0([X0, Y1], [X0, Y0], FOOT, THEATRE); facade([X0, Y1], [X0, Y0], THEATRE, 23.7, [], 'theatre')
    // rear wing
    const wide = [3.6, 9.8, 15.6]
    facade(S1, [-1.4, -120.6], FOOT, 23.7, [...wide.flatMap((s) => [21.2, 17.7].map((h): Hole => ({ s, w: 2.6, h0: h, h1: h + 1.5 }))), ...(detail ? [6.4, 7.4, 12.6, 13.4].flatMap((s) => [21.6, 18.1].map((h): Hole => ({ s, w: 0.6, h0: h, h1: h + 0.65 }))) : [])], 'theatre')
    if (detail) for (const s of wide) for (const h of [22.7, 19.2]) block(blue, S1, [-1.4, -120.6], s - 1.45, s + 1.45, 0, 0.3, h, h + 0.22)
    facade([-1.4, -120.6], [16.9, -120.6], FOOT, 23.7, [], 'theatre'); facade([16.9, -120.6], [16.9, -115.2], FOOT, 23.7, [], 'theatre'); facade([16.9, -115.2], [X1, -115.2], FOOT, 23.7, [], 'theatre'); facade([X1, -115.2], N0, FOOT, 23.7, [], 'theatre')
    const all: P2[] = [S0, S1, [-1.4, -120.6], [16.9, -120.6], [16.9, -115.2], [X1, -115.2], N0, N1]
    flat(dark, all, 23.3); band(dark, all, 0.08, -0.4, 23.7, 23.87, { closed: true, cope: true }); inside(stone, all, 0.4, 23.3, 23.7)
    box(stone, 9.2, 11.4, -120.5, -115.4, 23.3, 27.5, false)
    if (detail) for (const y of [-85.8, -89.8, -94, -99]) box(stone, -39, -37.4, y - 0.7, y + 0.7, 23.3, 23.9, false)
    // the projecting box window
    const w0 = -16.9 - X0, w1 = -11.9 - X0
    block(stone, S0, S1, w0, w1, 0, 0.75, 13.3, 18.2)
    block(glass, S0, S1, w0 + 0.55, w1 - 0.55, 0.7, 0.82, 13.85, 17.65)
    if (detail) { const m = (w0 + w1) / 2; block(dark, S0, S1, m - 0.07, m + 0.07, 0.82, 0.92, 13.85, 17.65); block(dark, S0, S1, w0 + 0.55, w1 - 0.55, 0.82, 0.9, 15.68, 15.82) }
    canopy([-28.3, -103.2], [-18.1, -103.2], 2.2, 2.2, 11.75, 2, [[-18.0, -101.7], [-17.35, -101.7], 20.3])
    // red drum door and the mushroom column in the corner window
    { const n = detail ? 12 : 5, d = circ(-26.1, -100.35, 1.0, n); d.forEach((a, k) => face(pink, a, d[(k + 1) % n], floor, 11.7)); flat(pink, d, 11.7) }
    // steps from the forecourt
    const st = detail ? 12 : 2
    for (let k = 0; k < st; k++) { const h = floor - ((floor - 6.6) * (k + 1)) / (st + 1), y = Y0 - (7.2 * k) / st, y2 = Y0 - (7.2 * (k + 1)) / st; quad(dark, P([-33, y2], h), P([-23.6, y2], h), P([-23.6, y], h), P([-33, y], h)); face(dark, [-33, y2], [-23.6, y2], k === st - 1 ? FOOT : h - (floor - 6.6) / (st + 1), h); face(dark, [-23.6, y2], [-23.6, y], FOOT, h); face(dark, [-33, y], [-33, y2], FOOT, h) }
    bar(pink, P([-33.35, Y0], floor + 0.5), P([-33.35, Y0 - 7.4], 7.0), [0, 0, 1], 0.62, -0.4, 0.45); bar(pink, P([-33.35, Y0 - 7.4], 7.0), P([-33.35, Y0 - 11.46], 6.8), [0, 0, 1], 0.62, -0.4, 0.45)
    face(dark, [-33.6, Y0], [-33.6, Y0 - 11.4], FOOT, 6.75); face(dark, [-33.1, Y0 - 11.4], [-33.1, Y0 - 7.2], FOOT, 6.75); face(dark, [-33.6, Y0 - 11.4], [-33.1, Y0 - 11.4], FOOT, 6.75)
  }
  // glazed workshop roof between theatre and gallery, music block, their joints
  {
    face(stone, [8.9, -97.2], [10.98, -97.2], FOOT, 17.3); flat(dark, [[8.9, -97.2], [11.0, -97.2], [11.5, -96], [11.5, -79.8], [8.9, -79.8]], 17.3)
    face(dark, [-20.2, -79.8], [-20.2, -84], 14.6, 18.6)
    quad(green, P([-20.2, -84], 18.6), P([8.9, -84], 18.6), P([8.9, -79.8], 19.7), P([-20.2, -79.8], 19.7)); face(green, [8.9, -84], [8.9, -79.8], 17.2, 18.6); tri(green, P([8.9, -84], 18.6), P([8.9, -79.8], 18.6), P([8.9, -79.8], 19.7)); tri(dark, P([-20.2, -79.8], 18.6), P([-20.2, -84], 18.6), P([-20.2, -79.8], 19.7))
    const n = detail ? 14 : 3
    for (let k = 0; k < n; k++) { const x0 = -19.6 + (27.9 * k) / n, x1 = x0 + (27.9 / n) * 0.62; quad(glass, P([x0, -83.6], 18.76), P([x1, -83.6], 18.76), P([x1, -80.2], 19.65), P([x0, -80.2], 19.65)) }
    const m: P2[] = [[10.9, -79.8], [11, -97.2], [13, -97.3], [14.6, -96.8], [16.3, -95.7], [17.1, -94.3], [17.5, -92.7], [18.2, -91.6], [20.1, -90.9], [21.8, -90.1], [23.1, -88.6], [23.7, -86.6], [23.8, -84.1], [22.2, -84.1], [22.2, -79.8]]
    const q = detail ? m : m.filter((_, i) => ![2, 3, 5, 7, 9, 10, 12].includes(i))
    q.forEach((a, i) => { if (i < q.length - 1) facade(a, q[i + 1], FOOT, 23.8, [], 'cream') })
    flat(dark, q, 23.4); band(dark, q, 0.08, -0.35, 23.4, 23.95, { bottom: false })
  }

  // ---- administration block on Urbanstrasse
  {
    const a: P2[] = [[33.3, -59.6], [48.8, -52.1], [48.7, -23.6], [41.4, -23.8], [41.3, -32.95], [36.9, -32.95], [36.9, -53.1], [33.3, -53.1]]
    loop(a, FOOT, 35.2, 'cream'); flat(dark, a, 34.8); band(dark, a, 0.08, -0.35, 35.2, 35.6, { closed: true, cope: true }); inside(stone, a, 0.3, 34.8, 35.2)
    // two portholes over the passage, as seen from the court
    for (const h of [27.2, 31.0]) { const n = detail ? 14 : 5, c = circ(0, 0, 0.7, n), x = 41.28, y = -28.4; for (let k = 1; k < n - 1; k++) tri(glass, P([x, y - c[0][0]], h + c[0][1]), P([x, y - c[k][0]], h + c[k][1]), P([x, y - c[k + 1][0]], h + c[k + 1][1])) }
    box(dark, 39.4, 45.6, -50.5, -38.5, 34.8, 36.5, false)
  }

  // ---- bridge to the old building: rendered, open underneath
  {
    const a: P2[] = [[-14.2, 17.9], [-3.1, 17.9], [-4.6, 28.6], [-12.2, 28.6]], z0 = 14.3, z1 = 21.0
    facade(a[1], a[2], z0, z1, [], 'cream'); facade(a[3], a[0], z0, z1, [], 'cream')
    flat(dark, a, z0, false); flat(dark, a, z1 - 0.3)
    band(dark, [a[1], a[2]], 0.12, -0.3, z1, z1 + 0.3, { cope: true }); band(dark, [a[3], a[0]], 0.12, -0.3, z1, z1 + 0.3, { cope: true }); face(stone, [-4.9, 28.6], [-3.4, 17.9], z1 - 0.3, z1); face(stone, [-13.9, 17.9], [-11.9, 28.6], z1 - 0.3, z1)
    band(dark, [a[1], a[2]], 0.1, 0, z0, z0 + 0.5, { inner: false }); band(dark, [a[3], a[0]], 0.1, 0, z0, z0 + 0.5, { inner: false })
    for (const [x, y, r] of [[-8.6, 21.6, 2.0], [-8.2, 26.2, 1.35]]) { const n = detail ? 14 : 5, c = circ(x, y, r, n), d = circ(x, y, r * 0.6, n); c.forEach((p, k) => { const j = (k + 1) % n; face(dark, p, c[j], z1 - 0.3, z1 + 0.35); quad(stone, P(p, z1 + 0.35), P(c[j], z1 + 0.35), P(d[j], z1 + 0.9), P(d[k], z1 + 0.9)) }); flat(stone, d, z1 + 0.9) }
  }

  // ================================================================ ALTE STAATSGALERIE
  const row = (n: number, l: number, m: number): number[] => Array.from({ length: n }, (_, k) => m + ((l - 2 * m) * (k + 0.5)) / n)
  const LO: P2 = [10.1, 12.9], HI: P2 = [16.3, 19.1]
  /** Bay centres: `n` real bays, fewer and wider ones in the light model. */
  const few = (n: number) => (detail ? n : Math.ceil(n * 0.42))
  const bays = (xs: number[], blindTop: boolean, w = detail ? 1.4 : 2.2): Hole[] => xs.flatMap((s) => [{ s, w, h0: LO[0], h1: LO[1], kind: 'framed' as const }, { s, w, h0: HI[0], h1: HI[1], kind: (blindTop ? 'blind' : 'framed') as Hole['kind'] }])
  /** String courses and cornice round a run. */
  const mouldings = (path: P2[], top: number, closed = false) => {
    band(dark, path, 0.5, 0, top - 0.42, top, { closed, inner: false })
    if (!detail) return
    band(dark, path, 0.25, 0, top - 0.75, top - 0.42, { closed, inner: false })
    band(dark, path, 0.14, 0, 15.0, 15.3, { closed, inner: false }); band(dark, path, 0.18, 0, 15.95, 16.2, { closed, inner: false }); band(dark, path, 0.14, 0, 9.45, 9.7, { closed, inner: false })
  }
  /** A square pavilion: pilasters, high entablature, balustrade, small glass pyramid. */
  const pavilion = (x0: number, x1: number, y0: number, y1: number, cornice: number, holes: Hole[][], sides: boolean[], passage?: P2) => {
    const r = rect(x0, x1, y0, y1)
    r.forEach((a, i) => {
      const b = r[(i + 1) % 4], through = passage && (i === 0 || i === 2) ? [{ s: i === 0 ? (passage[0] + passage[1]) / 2 - x0 : x1 - (passage[0] + passage[1]) / 2, w: passage[1] - passage[0], h0: FOOT, h1: 8.7, kind: 'open' as const }] : []
      facade(a, b, FOOT, cornice, [...(holes[i] ?? []), ...through], detail || sides[i] ? 'alte' : 'cream')
      if (!sides[i]) return
      const l = dist(a, b)
      for (const s of detail ? [0.05, 2.35, l - 3.05, l - 0.75] : [0.05, l - 0.85]) { block(dark, a, b, s, s + 0.7, 0, 0.13, detail ? 16.2 : FOOT, cornice - 0.9, false, false); if (detail) block(dark, a, b, s, s + 0.7, 0, 0.13, 9.7, 14.8, false, false) }
    })
    mouldings(r, cornice, true)
    const bal = 0.95
    if (detail) {
      band(dark, r, 0.0, -0.42, cornice, cornice + 0.22, { closed: true, bottom: false }); band(dark, r, 0.04, -0.46, cornice + bal - 0.18, cornice + bal, { closed: true })
      r.forEach((a, i) => { const b = r[(i + 1) % 4], l = dist(a, b); for (const s of [0, l * 0.33, l * 0.67]) block(dark, a, b, Math.max(0.02, s - 0.4), s + 0.4, -0.4, -0.02, cornice + 0.22, cornice + bal - 0.18, true, false); if (sides[i]) for (let k = 0; k < l / 0.62; k++) { const s = 0.5 + k * 0.62; if (Math.abs(s - l * 0.33) > 0.6 && Math.abs(s - l * 0.67) > 0.6 && s > 0.6 && s < l - 0.6) block(stone, a, b, s - 0.12, s + 0.12, -0.33, -0.09, cornice + 0.22, cornice + bal - 0.18, true, false) } })
    } else r.forEach((a, i) => face(dark, a, r[(i + 1) % 4], cornice, cornice + bal))
    flat(dark, r, cornice + (detail ? 0.1 : bal))
    if (passage) { const [p0, p1] = passage, z = 8.7; face(dark, [p0, y0], [p0, y1], FOOT, z); face(dark, [p1, y1], [p1, y0], FOOT, z); flat(dark, [[p0, y0], [p1, y0], [p1, y1], [p0, y1]], z, false) }
  }
  const pyramid = (cx: number, cy: number, w: number, h0: number, h1: number) => {
    const a = rect(cx - w, cx + w, cy - w, cy + w), b = rect(cx - w * 0.42, cx + w * 0.42, cy - w * 0.42, cy + w * 0.42)
    a.forEach((p, i) => { const j = (i + 1) % 4; face(dark, p, a[j], h0 - 1.3, h0); quad(glass, P(p, h0), P(a[j], h0), P(b[j], h1), P(b[i], h1)); if (detail) bar(dark, P(p, h0), P(b[i], h1), [0, 0, 1], 0.22, -0.05, 0.12); if (detail) for (const t of [0.33, 0.67]) bar(dark, P(at(p, a[j], t), h0), P(at(b[i], b[j], t), h1), [0, 0, 1], 0.12, -0.04, 0.09, false) })
    flat(dark, b, h1); if (detail) band(dark, b, 0.1, -0.2, h1 - 0.02, h1 + 0.16, { closed: true })
  }
  // south arm; the north arm is its mirror image
  for (const m of [false, true]) {
    mirror = m
    // street pavilion, with the pavement passing through it
    const tall: Hole[] = [{ s: 6.6, w: 4.4, h0: HI[0], h1: 20.0, kind: 'blind' }, { s: 6.6, w: 3.9, h0: LO[0], h1: 13.3, kind: 'framed' }]
    pavilion(-54.7, -41.5, 28.6, 41.6, 22.35, [tall, [], tall, tall.map((o) => ({ ...o, s: 6.5 }))], [true, false, true, true], [-53.4, -49.4])
    pyramid(-48.1, 35.1, 3.9, 23.6, 26.0)
    // long gallery to the corner
    const G0: P2 = [-41.5, 29.2], G1: P2 = [-14.9, 29.2], g1: P2 = [-19.4, 41.0], g0: P2 = [-41.5, 41.0]
    facade(G0, G1, FOOT, 21.3, bays(row(few(7), 26.6, 0.6), true), 'alte'); facade(g1, g0, FOOT, 21.3, bays(row(few(6), 22.1, 0.6), true), 'alte')
    mouldings([G0, G1], 21.3); mouldings([g1, g0], 21.3)
    flat(dark, rect(-41.5, -14.9, 29.2, 41.0), 21.3)
    ridge(glass, -41.4, -15.0, 29.9, 40.3, 'x', 21.45, 23.7, 0, 0, detail ? 2.5 : 13)
    face(dark, [-41.4, 29.9], [-15, 29.9], 21.3, 21.45); face(dark, [-15, 40.3], [-41.4, 40.3], 21.3, 21.45)
    // corner pavilion
    pavilion(-14.9, -2.1, 28.6, 41.1, 22.35, [m ? [{ s: 6.4, w: 4.4, h0: HI[0], h1: 20.0, kind: 'blind' }] : [], [], [], []], [true, false, false, false])
    pyramid(-8.5, 34.8, 3.9, 23.6, 26.0)
    // rear gallery of 1888 under its glass ridge
    const R0: P2 = [-2.1, 29.4], R1: P2 = [25.3, 29.4]
    facade(R0, R1, FOOT, 21.8, bays(row(few(7), 27.4, 0.7), true), 'alte'); facade([25.3, 46.3], [-5.2, 46.3], FOOT, 21.8, [], 'alte'); facade([-5.2, 46.3], [-5.2, 41.1], FOOT, 21.8, [], 'alte')
    mouldings([R0, R1], 21.8); mouldings([[25.3, 46.3], [-5.2, 46.3], [-5.2, 41.1]], 21.8)
    flat(dark, [[-2.1, 29.4], [25.3, 29.4], [25.3, 46.3], [-5.2, 46.3], [-5.2, 41.1], [-2.1, 41.1]], 21.8)
    ridge(glass, -1.9, 25.2, 30.2, 45.4, 'x', 21.95, 25.5, 0, 0, detail ? 2.5 : 13.5)
    face(dark, [-1.9, 30.2], [25.2, 30.2], 21.8, 21.95); face(dark, [25.2, 45.4], [-1.9, 45.4], 21.8, 21.95)
    // end pavilion with a hipped glass roof
    const big: Hole[] = [{ s: 5.95, w: 5.2, h0: HI[0] + 0.3, h1: 20.9, kind: 'blind' }, { s: 5.95, w: 3.4, h0: LO[0], h1: 13.2, kind: 'framed' }]
    pavilion(25.3, 37.2, 28.8, 47.1, 23.4, [big, [], [], []], [true, true, true, false])
    ridge(glass, 26.0, 36.5, 29.6, 46.3, 'y', detail ? 24.4 : 24.35, 27.6, 5.2, 5.2, detail ? 2.1 : 0)
    if (detail) rect(26.0, 36.5, 29.6, 46.3).forEach((a, i, r) => face(dark, a, r[(i + 1) % 4], 23.4, 24.4))
    // pitched tile roof of the main range, meeting the centre block
    const M0: P2 = [-19.4, 56.1], M1: P2 = [-19.4, 41.0]
    facade(M0, M1, FOOT, 21.0, bays(row(few(4), 15.1, 0.5), false), 'alte'); mouldings([M0, M1], 21.0)
    facade([-5.2, 46.3], [-5.2, 57.6], FOOT, 21.0, [], 'alte'); mouldings([[-5.2, 46.3], [-5.2, 57.6]], 21.0)
    ridge(dark, -19.7, -4.9, 40.9, 57.4, 'y', 21.0, 23.75, 0, 0)
    // bridge to the 2002 building
    box(stone, 37.2, 42.5, 36.7, 39.2, 14.8, 20.2); band(dark, rect(37.2, 42.5, 36.7, 39.2), 0.08, -0.1, 20.2, 20.4, { closed: true })
  }
  mirror = false
  { // centre block and the rear wing behind it
    const X = -21.3, Y0 = 56.1, Y1 = 72.7, a: P2 = [X, Y1], b: P2 = [X, Y0], y = (v: number) => Y1 - v
    const front: Hole[] = [
      ...[70.3, 58.5].flatMap((v): Hole[] => [{ s: y(v), w: 1.45, h0: LO[0], h1: LO[1], kind: 'framed' }, { s: y(v), w: 1.45, h0: HI[0], h1: HI[1], kind: 'framed' }]),
      ...[67.05, 64.4, 61.75].map((v): Hole => ({ s: y(v), w: 2.05, h0: 16.3, h1: 20.95 })),
      { s: y(64.4), w: 7.4, h0: 9.2, h1: 14.6, kind: 'open' },
    ]
    facade(a, b, FOOT, 23.3, front, 'alte')
    facade([-19.4, Y1], a, FOOT, 23.3, [], 'alte'); facade(b, [-19.4, Y0], FOOT, 23.3, [], 'alte')
    face(stone, [-5.2, 71.2], [-5.2, Y1], 21, 23.3); face(stone, [-5.2, Y0], [-5.2, 57.6], 21, 23.3); face(stone, [-5.2, Y1], [-19.4, Y1], 21, 23.3); face(stone, [-19.4, Y0], [-5.2, Y0], 21, 23.3)
    // loggia
    const lx = X + 3.1, l0 = 60.7, l1 = 68.1
    facade([lx, l1], [lx, l0], 9.2, 14.6, detail ? [1.35, 3.7, 6.05].map((s): Hole => ({ s, w: 1.5, h0: 9.25, h1: 12.9, kind: 'door' })) : [{ s: 3.7, w: 5.6, h0: 9.25, h1: 12.9 }], 'cream')
    face(stone, [X, l1], [lx, l1], 9.2, 14.6); face(stone, [lx, l0], [X, l0], 9.2, 14.6)
    flat(dark, [[X, l0], [lx, l0], [lx, l1], [X, l1]], 9.2); flat(stone, [[X, l0], [lx, l0], [lx, l1], [X, l1]], 14.6, false)
    // pilasters below and above, columns between the openings
    for (const v of [72.35, 68.55, 60.25, 56.45]) { block(dark, a, b, y(v) - 0.34, y(v) + 0.34, 0, 0.16, 9.7, detail ? 14.8 : 21.7, false, false); if (detail) block(dark, a, b, y(v) - 0.34, y(v) + 0.34, 0, 0.16, 16.2, 21.7, false, false) }
    const col = (cx: number, cy: number, h0: number, h1: number, r: number) => {
      const n = detail ? 12 : 6, lo = circ(cx, cy, r, n), hi = circ(cx, cy, r * 0.84, n)
      lo.forEach((p, k) => { const j = (k + 1) % n; quad(dark, P(p, h0), P(lo[j], h0), P(hi[j], h1 - 0.4), P(hi[k], h1 - 0.4)) })
      box(dark, cx - r * 1.15, cx + r * 1.15, cy - r * 1.45, cy + r * 1.45, h1 - 0.4, h1)
      if (detail) { box(dark, cx - r * 1.3, cx + r * 1.3, cy - r * 1.3, cy + r * 1.3, h0, h0 + 0.25); for (const s of [-1, 1]) tube(dark, [P([cx - r * 1.2, cy + s * r * 1.35], h1 - 0.42), P([cx + r * 1.2, cy + s * r * 1.35], h1 - 0.42)], 0.17, 8) }
    }
    for (const v of [65.72, 63.08]) { col(X + 0.42, v, 9.2, 14.6, 0.4); block(dark, a, b, y(v) - 0.27, y(v) + 0.27, 0, 0.14, 16.2, 21.7, false, false) }
    // entablature, cornice, balustrade
    const top: P2[] = [[-19.4, Y1], a, b, [-19.4, Y0]]
    band(dark, top, 0.3, 0, 14.8, 16.2, { inner: false }); band(dark, top, 0.16, 0, 21.7, 23.1, { inner: false }); 
    const ring = rect(X, -5.2, Y0, Y1)
    band(dark, ring, 0.8, 0, 23.1, 23.6, { closed: true, inner: false }); flat(dark, ring, 23.6)
    if (detail) {
      band(dark, top, 0.05, -0.45, 23.6, 23.85, { bottom: false }); band(dark, top, 0.08, -0.5, 24.35, 24.55, {})
      for (const v of [Y1 - 0.45, 67.2, 61.6, Y0 + 0.45]) block(dark, a, b, y(v) - 0.42, y(v) + 0.42, -0.42, 0.02, 23.85, 24.35, true, false)
      for (let v = Y0 + 1.2; v < Y1 - 1; v += 0.5) if (Math.abs(v - 67.2) > 0.6 && Math.abs(v - 61.6) > 0.6) block(stone, a, b, y(v) - 0.12, y(v) + 0.12, -0.35, -0.08, 23.85, 24.35, true, false)
      for (let k = 0; k < 14; k++) block(stone, a, b, 0.7 + k * 1.12, 1.35 + k * 1.12, 0.16, 0.25, 22.15, 22.75) // palmette frieze as bosses
    } else band(dark, top, 0, -0.45, 23.6, 24.55, { bottom: false })
    // steps between their cheeks
    const n = detail ? 9 : 2
    for (let k = 0; k < n; k++) { const h = 9.2 - (2.0 * k) / n, x1 = X - (3.4 * k) / n, x0 = X - (3.4 * (k + 1)) / n; quad(dark, P([x0, 61.2], h - 0.02), P([x1, 61.2], h - 0.02), P([x1, 67.6], h - 0.02), P([x0, 67.6], h - 0.02)); face(dark, [x0, 67.6], [x0, 61.2], k === n - 1 ? FOOT : h - 2.0 / n - 0.02, h - 0.02) }
    for (const [v0, v1] of [[60.0, 61.2], [67.6, 68.8]]) box(dark, X - 3.5, X, v0, v1, FOOT, 9.3, false)
    // rear wing and the hipped tile roof over both
    const T: P2[] = [[-5.2, 57.6], [25.2, 57.6], [25.2, 71.2], [-5.2, 71.2]]
    for (let i = 0; i < 3; i++) facade(T[i], T[i + 1], FOOT, 23.0, [], 'alte')
    mouldings([T[0], T[1], T[2], T[3]], 23.0)
    flat(dark, [[-5.2, 57.0], [25.7, 57.0], [25.7, 71.8], [-5.2, 71.8]], 23.05)
    ridge(dark, -20.2, 25.6, 57.1, 71.7, 'x', 23.62, 26.3, 5.5, 5.5); face(dark, [-5.2, 57.1], [25.6, 57.1], 23.0, 23.62); face(dark, [25.6, 57.1], [25.6, 71.7], 23.0, 23.62); face(dark, [25.6, 71.7], [-5.2, 71.7], 23.0, 23.62)
  }

  // ---- extension of 2002 on Urbanstrasse
  {
    const a = rect(42.3, 52.2, 28.9, 100.1)
    loop(a, FOOT, 26.7, 'cream'); flat(dark, a, 26.7); band(dark, a, 0.12, -0.5, 26.7, 27.1, { closed: true, cope: true })
  }

  return writeGlb('stuttgart-staatsgalerie', [
    { part: stone, material: finish('staatsgalerie-travertine', 0xe9d8b1) },
    { part: dark, material: finish('staatsgalerie-sandstone', 0xd3bb92) },
    { part: glass, material: { ...PALETTE.window, color: 0x64798a } },
    { part: green, material: finish('staatsgalerie-green', 0x4fae52) },
    { part: pink, material: finish('staatsgalerie-pink', 0xdc6aa6) },
    { part: blue, material: finish('staatsgalerie-blue', 0x4a93d1) },
  ])
}

writeFileSync('models/stuttgart-staatsgalerie.glb', build(false))
writeFileSync('models/stuttgart-staatsgalerie.detail.glb', build(true))
