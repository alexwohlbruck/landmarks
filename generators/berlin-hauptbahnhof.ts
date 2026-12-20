/**
 * Berlin Hauptbahnhof (gmp von Gerkan, Marg und Partner, 1996-2006), with the
 * triangular DB tower on its west side: original procedural geometry, CC0-1.0.
 * bun generators/berlin-hauptbahnhof.ts
 * Writes models/berlin-hauptbahnhof.glb (low) and
 * models/berlin-hauptbahnhof.detail.glb (detail, detailZoom 16).
 *
 * Map frame, turned to BEARING 336.5: +y is compass 336.5, +x compass 66.5,
 * z up, metres. Origin 13.36945, 52.52502, 0.25 m from the centroid of OSM
 * relation/3600565. "North", "east" below are the model's own axes.
 *
 * Ground. z = 0 is the water of the Humboldthafen (30.8 m above sea level),
 * which the shed's east end spans; the streets are ZG = 3.85 m above it. The
 * walls run down to z = 0 and sink into the ground.
 *
 * Measured
 * - Heights: Berlin's surface model DOM1 (1 m grid, 2025). Shed crest 31,
 *   its springing 13.7 and its elliptical section every 30 m (SHED; the fit's
 *   median error is 0.1-0.15 m); hall eaves 27.7 and crest 31.3; offices 49.7,
 *   their plant 53.6; tower 64.2, drawn at 64 (OSM: 60 above the street).
 * - Plan: TrueDOP orthophoto (2024) and OSM: the offices' skewed outline,
 *   the canopies' edges, the photovoltaic fields, the tower's ring
 *   (way/60921236, outer way of relation/2670886), the revolving doors and
 *   the viaduct's east end (way/195099177).
 * Counted or scaled from photos
 * - The offices' frame: 20 bays, six beams, legs up to bay 6 and from bay 16,
 *   tie rods in five bays below and two above, wide-narrow-wide end faces.
 *   The west office is the east one turned by 180 degrees.
 * - The shed's 13 + 8 rib bays (the hall lies between), the raised bracing on
 *   their haunches, the glazed gables over the tracks, the tower's 15 x 3
 *   grid, the signs and the name.
 * Estimated
 * - Spacing of the viaduct's columns and their braces, the platforms' widths,
 *   the glass walls' pane grid (coarser than the real one), the purlins, the
 *   windows under the tracks, the rails and cradles on the tower.
 * Left out
 * - The thin stay cables of the canopies and glass walls (STYLE.md), the
 *   forecourts' stairs and terraces, the catenary. The tower's north-west
 *   face has no sign: no open photo shows it. The west gable's advertising
 *   panel is plain.
 *
 * The hall and the shed share one roof: each point takes the higher of the
 * two vaults and they meet along the groins, so nothing is open between
 * them. Glass walls close the hall at both ends and beside the office legs.
 *
 * Sources
 * - Geoportal Berlin, DOM1 2025, DGM1 2025 and TrueDOP 2024
 *   (dl-de/zero-2-0); OpenStreetMap (ODbL), checked against both.
 * - The Wikimedia Commons photos listed in the catalog entry.
 */
import { Pen, strokes, type Pt } from './lettering'
import { Part, type V3, type MaterialSpec } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { welded, fp, flen, type Face, type XY } from './berlin-kit'

export const BEARING = 336.5

// ---- heights above the Humboldthafen's water (DOM1 height - 30.8 m) --------
const ZG = 3.85 // street
const ZD = 13.7 // rail level on the viaduct, where the train shed's vault springs
const ZHE = 27.7, ZHC = 31.3 // north-south hall: eaves, crest
const ROWS = [11.75, 19.35, 26.95, 34.55, 42.15, 49.35] // the office frame's beams (two storeys a row)
const ZR = 49.7, ZP = 53.6 // office roof, roof plant
const ZT = 64 // DB tower

// ---- small kit ---------------------------------------------------------------
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** A quad that faces along `out`. */
function oq(p: Part, a: V3, b: V3, c: V3, d: V3, out: V3) {
  const n = crs(add(c, a, -1), add(d, b, -1))
  if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] >= 0) p.quad(a, b, c, d)
  else p.quad(a, d, c, b)
}
/** A closed bar from a to b; u and v are its half-width vectors. */
function bar(p: Part, a: V3, b: V3, u: V3, v: V3, caps = true) {
  const c = (q: V3, i: number, j: number) => add(add(q, u, i), v, j)
  oq(p, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), u)
  oq(p, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), add([0, 0, 0], u, -1))
  oq(p, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), v)
  oq(p, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), add([0, 0, 0], v, -1))
  if (caps) {
    const d = add(b, a, -1)
    oq(p, c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1), d)
    oq(p, c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), add([0, 0, 0], d, -1))
  }
}
/** A square rod of half-width r between two points. */
function rod(p: Part, a: V3, b: V3, r: number, caps = true) {
  const d = unit(add(b, a, -1)), u = unit(crs(d, Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1])), v = crs(d, u)
  bar(p, a, b, add([0, 0, 0], u, r), add([0, 0, 0], v, r), caps)
}
/** A round post. */
function post(p: Part, x: number, y: number, z0: number, z1: number, r: number, n: number) {
  const ring = (z: number): V3[] => Array.from({ length: n }, (_, i) => [x + r * Math.cos(2 * Math.PI * i / n), y + r * Math.sin(2 * Math.PI * i / n), z])
  p.loft([ring(z0), ring(z1)])
}
/** A closed prism over a counter-clockwise convex plan ring. */
function prism(p: Part, r: XY[], z0: number, z1: number, top: Part | null = p, bottom: Part | null = null) {
  const at = (z: number): V3[] => r.map(([x, y]) => [x, y, z])
  p.loft([at(z0), at(z1)])
  top?.cap(at(z1), true)
  bottom?.cap(at(z0), false)
}
/** A face of width w centred on c and looking along `out`. */
const faceAt = (c: XY, out: XY, w: number): Face => {
  const l = Math.hypot(...out), t: XY = [-out[1] / l, out[0] / l]
  return { a: [c[0] - t[0] * w / 2, c[1] - t[1] * w / 2], b: [c[0] + t[0] * w / 2, c[1] + t[1] * w / 2] }
}
/** A flat panel on a face, d proud of it. */
const panel = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) => p.quad(fp(f, s0, z0, d), fp(f, s1, z0, d), fp(f, s1, z1, d), fp(f, s0, z1, d))

// ---- the DB sign -------------------------------------------------------------
type P2 = [number, number]
/** Right-hand bowl of a D: a ring between an outer and an inner outline. */
function bowl(x: number, z: number, w: number, h: number, t: number, n: number): [P2[], P2[]] {
  const side = (i: number): P2[] => {
    const x0 = x + i, x1 = x + w - i, z0 = z + i, z1 = z + h - i, r = (z1 - z0) / 2, rx = Math.min(r, (x1 - x0) * 0.75)
    const o: P2[] = [[x0, z0]]
    for (let k = 0; k <= n; k++) { const a = -Math.PI / 2 + Math.PI * k / n; o.push([x1 - rx + rx * Math.cos(a), z0 + r + r * Math.sin(a)]) }
    o.push([x0, z1])
    return o
  }
  return [side(0), side(t)]
}
/** The DB logo, centred at (s, z) on a face: a rounded red box, the white field, the red letters. */
function dbSign(red: Part, white: Part, f: Face, s: number, z: number, w: number, D: boolean, d = 0.1, plain = false) {
  const h = w * 0.7, n = D ? 3 : 1, P = (q: P2, e: number) => fp(f, s + q[0] * h, z + q[1] * h, e)
  const rr = (i: number): P2[] => {
    const hx = 0.715 - i, hz = 0.5 - i, r = 0.16 - i * 0.8, o: P2[] = []
    for (const [sx, sz, a0] of [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]]) for (let k = 0; k <= n; k++) {
      const a = (a0 + 90 * k / n) * Math.PI / 180
      o.push([sx * (hx - r) + r * Math.cos(a), sz * (hz - r) + r * Math.sin(a)])
    }
    return o
  }
  const o = rr(0), i = rr(0.085), dz = plain ? d : d + 0.35
  for (let k = 0; k < o.length; k++) {
    const l = (k + 1) % o.length
    red.quad(P(o[k], dz), P(o[l], dz), P(i[l], dz), P(i[k], dz))
    if (!plain) {
      red.quad(P(o[k], d - 0.3), P(o[l], d - 0.3), P(o[l], dz), P(o[k], dz))
    }
  }
  if (!plain) for (let k = 1; k < i.length - 1; k++) white.tri(P(i[0], dz), P(i[k], dz), P(i[k + 1], dz))
  const m = D ? 8 : 4, t = 0.115
  for (const [a, b] of [bowl(-0.5, -0.3, 0.46, 0.6, t, m), bowl(0.06, -0.3, 0.44, 0.35, t * 0.95, m), bowl(0.06, -0.05 , 0.4, 0.35, t * 0.95, m)])
    for (let k = 0; k < a.length; k++) { const l = (k + 1) % a.length; red.quad(P(a[k], dz + 0.08), P(a[l], dz + 0.08), P(b[l], dz + 0.08), P(b[k], dz + 0.08)) }
}

/** The name on the hall's glass walls, traced from the north wall's photo: cap height 1, x-height 0.74. */
function nameLetters(): Pen {
  const all = new Pen(), X = 0.68, hp = Math.PI / 2
  const bowlL = (p: Pen, x: number) => p.moveTo([x, 0.07]).quadTo([x + 0.4, 0.0], [x + 0.4, 0.37], 4).quadTo([x + 0.4, 0.74], [x, 0.66], 4)
  const G: Record<string, [number, (p: Pen) => void]> = {
    B: [0.58, (p) => { p.moveTo([0.07, 0.5]).lineTo([0.3, 0.5]).arc([0.3, 0.715], Math.PI, 5).lineTo([0.07, 0.93]).lineTo([0.07, 0.07]).lineTo([0.3, 0.07]).arc([0.3, 0.285], Math.PI, 5) }],
    e: [0.52, (p) => { p.moveTo([0.07, 0.4]).lineTo([0.47, 0.4]).quadTo([0.46, 0.69], [0.27, 0.69], 3).quadTo([0.07, 0.68], [0.07, 0.37], 4).quadTo([0.07, 0.06], [0.29, 0.06], 4).lineTo([0.46, 0.11]) }],
    r: [0.33, (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 0.74]); p.moveTo([0.07, 0.48]).quadTo([0.13, X], [0.32, X], 3) }],
    l: [0.14, (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 1.04]) }],
    i: [0.14, (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 0.74]); p.moveTo([0.07, 0.88]).lineTo([0.07, 1.03]) }],
    n: [0.49, (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 0.74]); p.moveTo([0.07, 0.5]).quadTo([0.14, X], [0.27, X], 3).quadTo([0.42, X], [0.42, 0.46], 3).lineTo([0.42, 0]) }],
    h: [0.49, (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 1.04]); p.moveTo([0.07, 0.5]).quadTo([0.14, X], [0.27, X], 3).quadTo([0.42, X], [0.42, 0.46], 3).lineTo([0.42, 0]) }],
    u: [0.49, (p) => { p.moveTo([0.42, 0.74]).lineTo([0.42, 0]); p.moveTo([0.07, 0.74]).lineTo([0.07, 0.28]).quadTo([0.07, 0.06], [0.22, 0.06], 3).quadTo([0.35, 0.06], [0.42, 0.24], 3) }],
    H: [0.62, (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 1]); p.moveTo([0.55, 0]).lineTo([0.55, 1]); p.moveTo([0.07, 0.52]).lineTo([0.55, 0.52]) }],
    a: [0.5, (p) => { p.moveTo([0.09, 0.6]).quadTo([0.16, 0.69], [0.26, 0.68], 2).quadTo([0.42, 0.68], [0.42, 0.48], 3).lineTo([0.42, 0]); p.moveTo([0.42, 0.42]).quadTo([0.07, 0.42], [0.07, 0.22], 4).quadTo([0.08, 0.05], [0.22, 0.06], 3).quadTo([0.35, 0.08], [0.42, 0.22], 3) }],
    p: [0.52, (p) => { p.moveTo([0.07, -0.26]).lineTo([0.07, 0.74]); bowlL(p, 0.07) }],
    b: [0.52, (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 1.04]); bowlL(p, 0.07) }],
    t: [0.32, (p) => { p.moveTo([0.14, 0.95]).lineTo([0.14, 0.2]).quadTo([0.15, 0.04], [0.31, 0.07], 3); p.moveTo([0, X]).lineTo([0.31, X]) }],
    o: [0.54, (p) => { p.circle([0.27, 0.37], 0.2, 0.31, 12) }],
    f: [0.33, (p) => { p.moveTo([0.12, 0]).lineTo([0.12, 0.8]).arc([0.28, 0.8], -hp, 3).lineTo([0.34, 0.96]); p.moveTo([0, X]).lineTo([0.3, X]) }],
  }
  let u = 0
  for (const ch of 'Berlin Hauptbahnhof') {
    if (ch === ' ') { u += 0.75; continue }
    const g = new Pen()
    G[ch][1](g); all.add(g, u); u += G[ch][0] + 0.13
  }
  return all.translate(-u / 2)
}

// ---- the train shed ------------------------------------------------------------
/** Axis x, axis y, the section's turn (rad), half-width, rise: fitted to DOM1 (see the header). */
const SHED: [number, number, number, number, number][] = [
  [-189, 16.5, -0.06, 31.4, 15.7], [-160, 17.8, -0.021, 32.5, 16.2], [-130, 18.2, 0.019, 33.2, 16.8], [-100, 16.4, 0.058, 33.8, 17.1],
  [-71, 13.3, 0.08, 34.6, 17.3], [-51, 10.1, 0.06, 34.8, 17.4], [-20.3, 4.9, 0, 35, 17.55], [20.3, -6.2, 0, 35, 17.55],
  [45, -13.5, 0.2, 34, 17.2], [63, -20.3, 0.277, 33, 16.9], [91, -30.4, 0.318, 32.2, 16.5], [118.5, -41.5, 0.358, 31.5, 15.8],
]
type Sec = { c: XY; n: XY; a: number; b: number }
function secAt(x: number): Sec {
  let i = 0
  while (i < SHED.length - 2 && x > SHED[i + 1][0]) i++
  const p = SHED[i], q = SHED[i + 1], t = (x - p[0]) / (q[0] - p[0]), v = p.map((e, k) => e + (q[k] - e) * t)
  return { c: [x, v[1]], n: [Math.sin(v[2]), Math.cos(v[2])], a: v[3], b: v[4] }
}
/** A point on a section: angle from the north springing over the crest, d proud of the glass. */
const arc = (s: Sec, th: number, d = 0): V3 => [s.c[0] + s.n[0] * (s.a + d) * Math.cos(th), s.c[1] + s.n[1] * (s.a + d) * Math.cos(th), ZD + (s.b + d) * Math.sin(th)]
/** A point across a section at deck level, o metres north of the axis. */
const across = (s: Sec, o: number, z: number): V3 => [s.c[0] + s.n[0] * o, s.c[1] + s.n[1] * o, z]
/** The glass hall roof's height across the hall (DOM1). */
const hallZ = (x: number) => ZHC - (ZHC - ZHE) * Math.pow(Math.min(1, Math.abs(x) / 20.3), 1.6)

export function build(D: boolean) {
  const glass = new Part(), steel = new Part(), win = new Part(), conc = new Part(), roof = new Part(), red = new Part()
  const XH = 20.3

  // ===== East-west train shed ==================================================
  const NA = D ? 20 : 10
  const th = (j: number) => Math.PI * j / NA
  const rib = (s0: Sec, t: V3, w: number, d0: number, d1: number) => {
    for (let j = 0; j < NA; j++) {
      const a0 = arc(s0, th(j), d0), a1 = arc(s0, th(j + 1), d0), b0 = arc(s0, th(j), d1), b1 = arc(s0, th(j + 1), d1)
      const up = add(b0, a0, -1)
      oq(steel, add(b0, t, -w), add(b1, t, -w), add(b1, t, w), add(b0, t, w), up)
      if (D || d0 < -0.3) oq(steel, add(a0, t, -w), add(a1, t, -w), add(a1, t, w), add(a0, t, w), add([0, 0, 0], up, -1))
      oq(steel, add(a0, t, w), add(a1, t, w), add(b1, t, w), add(b0, t, w), t)
      oq(steel, add(a0, t, -w), add(a1, t, -w), add(b1, t, -w), add(b0, t, -w), add([0, 0, 0], t, -1))
    }
  }
  const along = (s: Sec): V3 => [s.n[1], -s.n[0], 0]
  const wings: [number, number, number][] = [[-189, -XH, 13], [XH, 118.5, 8]]
  for (const [x0, x1, bays] of wings) {
    const sub = D ? 2 : 1, n = bays * sub
    const secs = Array.from({ length: n + 1 }, (_, i) => secAt(x0 + (x1 - x0) * i / n))
    for (let i = 0; i < n; i++) for (let j = 0; j < NA; j++) {
      const a = arc(secs[i], th(j)), b = arc(secs[i + 1], th(j)), c = arc(secs[i + 1], th(j + 1)), d = arc(secs[i], th(j + 1))
      oq(glass, a, b, c, d, [0, Math.cos(th(j + 0.5)), Math.sin(th(j + 0.5))])
    }
    for (let i = 0; i <= n; i += sub) {
      const end = i === 0 ? x0 < -XH : i === n && x1 > XH
      rib(secs[i], along(secs[i]), end ? 0.45 : 0.28, D || end ? -0.35 : -0.05, 0.3)
    }
    // The photovoltaic fields on the south flank, bay by bay (orthophoto).
    for (let i = 0; i < bays; i++) {
      const xm = x0 + (x1 - x0) * (i + 0.5) / bays
      if (!(xm < -72 || xm > 60)) continue
      if (xm > 112) continue
      const A = secs[i * sub], B = secs[(i + 1) * sub], M = secs[i * sub + (D ? 1 : 0)], k = NA / 10
      const at = (u: number, j: number): V3 => {
        if (!D) return mix(arc(A, th(j), 0.3), arc(B, th(j), 0.3), u)
        return u < 0.5 ? mix(arc(A, th(j), 0.22), arc(M, th(j), 0.22), u * 2) : mix(arc(M, th(j), 0.22), arc(B, th(j), 0.22), u * 2 - 1)
      }
      const us = D ? [0.13, 0.5, 0.87] : [0.13, 0.87]
      for (let j = 6 * k; j < 8 * k - (D ? 1 : 0); j++) for (let q = 0; q < us.length - 1; q++) oq(roof, at(us[q], j), at(us[q + 1], j), at(us[q + 1], j + 1), at(us[q], j + 1), [0, 0, 1])
    }
    if (D) {
      // Purlins along the shed, and the raised bracing on the ribs' haunches.
      for (let j = 1; j < NA; j++) for (let i = 0; i < n; i++) {
        const t = th(j), v: V3 = [0, -Math.sin(t) * 0.07, Math.cos(t) * 0.07], a = arc(secs[i], t, 0.12), b = arc(secs[i + 1], t, 0.12)
        oq(steel, add(a, v), add(b, v), add(b, v, -1), add(a, v, -1), [0, Math.cos(t), Math.sin(t)])
      }
      for (let i = sub; i < n; i += sub) for (const side of [0, 1]) {
        if (Math.abs(secs[i].c[0]) < 46) continue
        const A = (u: number, d: number) => arc(secs[i], side ? Math.PI - u : u, d)
        const pts = [A(0.2, 0.28), A(0.36, 2.2), A(0.62, 2.4), A(0.88, 2.2), A(1.06, 0.28)]
        for (let k = 0; k < 4; k++) rod(steel, pts[k], pts[k + 1], 0.09, false)
        rod(steel, A(0.42, 0.28), pts[1], 0.13, false); rod(steel, A(0.62, 0.28), pts[2], 0.13, false); rod(steel, A(0.82, 0.28), pts[3], 0.13, false)
      }
    }
    // The glazed gable over the tracks at the shed's open end.
    const E = x0 < -XH ? secs[0] : secs[n], o = x0 < -XH ? -1 : 1, ax = along(E)
    const out: V3 = [ax[0] * o, ax[1] * o, 0], ZB = ZD + 6.6, t0 = Math.asin((ZB - ZD) / E.b)
    const ng = D ? 16 : 8, T = (k: number) => t0 + (Math.PI - 2 * t0) * k / ng, back = (p: V3) => add(p, out, -1.0)
    const low = (p: V3): V3 => [p[0], p[1], ZB]
    for (let k = 0; k < ng; k++) {
      const a = back(arc(E, T(k))), b = back(arc(E, T(k + 1)))
      if (k === 0) glass.tri(...(o > 0 ? [low(b), b, a] : [low(b), a, b]) as [V3, V3, V3])
      else if (k === ng - 1) glass.tri(...(o > 0 ? [low(a), b, a] : [low(a), a, b]) as [V3, V3, V3])
      else oq(glass, low(a), low(b), b, a, out)
      if (D && k > 0) bar(steel, add(low(a), out, 0.05), add(a, out, 0.05), add([0, 0, 0], [E.n[0], E.n[1], 0], 0.09), add([0, 0, 0], out, 0.12), false)
    }
    bar(steel, back(low(arc(E, t0, -0.25))), back(low(arc(E, Math.PI - t0, -0.25))), add([0, 0, 0], out, 0.35), [0, 0, 0.3])
    // Its backlit panel, with the DB sign at the east end.
    const g = faceAt([E.c[0] - out[0], E.c[1] - out[1]], [out[0], out[1]], 23)
    const f0 = fp(g, 0, 23.1, 0.35), f1 = fp(g, 23, 23.1, 0.35)
    bar(conc, f0, f1, add([0, 0, 0], out, 0.12), [0, 0, 1.65])
    if (o > 0) dbSign(red, conc, g, 11.5, 23.1, 4.4, D, 0.75)
  }

  // ===== The viaduct ============================================================
  {
    const xs = [-192, ...Array.from({ length: 5 }, (_, i) => -156 + 33.925 * i), XH, 45, 63, 91, 118.5]
    if (D) xs.splice(0, xs.length, -192, ...Array.from({ length: 13 }, (_, i) => -176 + 12.97 * i), XH, 32, 45, 54, 63, 77, 91, 105, 118.5)
    const S = xs.map(secAt)
    S.push({ c: [144.5, -52], n: [0.38, 0.925], a: 28.8, b: 0 }) // its end over the Humboldthafen, OSM way/195099177
    // Cross-section: deck, edge, fascia, sloping soffit.
    const cs = (s: Sec): V3[] => { const w = s.a + 1.5; return [across(s, w, ZD), across(s, w, ZD - 1.3), across(s, w - 4.5, ZD - 2.5), across(s, -(w - 4.5), ZD - 2.5), across(s, -w, ZD - 1.3), across(s, -w, ZD)] }
    for (let i = 0; i < S.length - 1; i++) {
      const a = cs(S[i]), b = cs(S[i + 1]), n = S[i].n
      const outs: V3[] = [[n[0], n[1], 0], [n[0] * 0.4, n[1] * 0.4, -1], [0, 0, -1], [-n[0] * 0.4, -n[1] * 0.4, -1], [-n[0], -n[1], 0]]
      for (let k = 0; k < 5; k++) oq(conc, a[k], b[k], b[k + 1], a[k + 1], outs[k])
      oq(roof, a[5], b[5], b[0], a[0], [0, 0, 1])
      // The three platforms between the tracks.
      for (const o of [12.5, -1.5, -19.5]) {
        const q = (s: Sec, e: number, z: number) => across(s, o + e, z), z = ZD + 0.95, A = S[i], B = S[i + 1]
        oq(conc, q(A, -4.4, z), q(B, -4.4, z), q(B, 4.4, z), q(A, 4.4, z), [0, 0, 1])
        for (const e of [-4.4, 4.4]) oq(conc, q(A, e, ZD), q(B, e, ZD), q(B, e, z), q(A, e, z), [n[0] * e, n[1] * e, 0])
        if (i === 0 || i === S.length - 2) { const K = i ? B : A; oq(conc, q(K, -4.4, ZD), q(K, 4.4, ZD), q(K, 4.4, z), q(K, -4.4, z), [i ? 1 : -1, 0, 0]) }
      }
      // The walkway's railing, outside the glass.
      if (D) for (const e of [1, -1]) {
        const w = (s: Sec) => e * (s.a + 1.35)
        if (Math.abs(S[i].c[0]) < 44 && Math.abs(S[i + 1].c[0]) < 44) continue
        rod(steel, across(S[i], w(S[i]), ZD + 1.1), across(S[i + 1], w(S[i + 1]), ZD + 1.1), 0.07, false)
        for (let k = 0; k < 4; k++) { const p = mix(across(S[i], w(S[i]), ZD), across(S[i + 1], w(S[i + 1]), ZD), k / 4); rod(steel, p, [p[0], p[1], ZD + 1.1], 0.06, false) }
      }
    }
    const A = cs(S[0]), Z = cs(S[S.length - 1])
    conc.cap(A, true); conc.cap(Z, false)
    // The columns under the open stretches, braced over the water (photos); spacing estimated.
    const rows: Sec[] = [-182, -169, -156, -143, -130, -117, -104, -91].map(secAt)
    const east: Sec[] = [92, 105, 118].map(secAt)
    east.push({ c: [130, -46.3], n: [0.366, 0.93], a: 30, b: 0 }, { c: [141, -50.7], n: [0.376, 0.926], a: 29, b: 0 })
    const list = D ? [...rows, ...east] : [...rows.filter((_, i) => i % 2 === 0), ...east.filter((_, i) => i % 2 === 0)]
    for (const s of list) for (const f of [-0.8, -0.27, 0.27, 0.8]) {
      const p = across(s, s.a * f, 0)
      post(conc, p[0], p[1], 0, ZD - 2.4, D ? 0.5 : 0.6, D ? 10 : 4)
      if (D && s.c[0] > 100) for (const e of [-1, 1]) rod(steel, [p[0], p[1], 0.8], add(across(s, s.a * f, ZD - 2.45), along(s), e * 5.6), 0.3, false)
    }
    // The closed part under the tracks, between the two forecourts.
    const ring: XY[] = []
    const xsN = [-61, -42, -20, XH, 45, 84], xsS = [59, 40, XH, -20, -42, -77]
    const edge = (x: number, side: number): XY => {
      let lo = x - 30, hi = x + 30
      for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2, s = secAt(m); if (s.c[0] + s.n[0] * side * (s.a - 3) < x) lo = m; else hi = m }
      const s = secAt(lo); return [x, s.c[1] + s.n[1] * side * (s.a - 3)]
    }
    for (const x of xsS.reverse()) ring.push(edge(x, -1))
    for (const x of xsN.reverse()) ring.push(edge(x, 1))
    conc.loft([ring.map(([x, y]) => [x, y, 0] as V3), ring.map(([x, y]) => [x, y, ZD - 2.3] as V3)])
    for (const [i, m] of [[0, 4], [4, 4], [6, 4], [10, 2]] as const) {
      const f: Face = { a: ring[i], b: ring[i + 1] }, L = flen(f)
      for (let k = 0; k < (D ? m : 1); k++) panel(win, f, 0.8 + (L - 1.2) * k / (D ? m : 1), (L - 1.2) * (k + 1) / (D ? m : 1), 8.7, 10.9, 0.08)
    }
  }

  // ===== The two office bridges ================================================
  const XI = 20.5, XO = 41.6, SK = 0.42, LS = 173, BAY = LS / 20
  const S1 = 6 * BAY, S2 = 16 * BAY, S2G = S2 - 6.5 // the legs end at bays 6 and 16; the north leg's glass runs on
  for (const turn of [1, -1]) {
    const P = (lx: number, s: number, z: number): V3 => { const y = -106 + (XO - lx) * SK + s; return turn > 0 ? [lx, y, z] : [-lx, -y - 1.5, z] }
    const V = (x: number, y: number): V3 => [x * turn, y * turn, 0]
    const ring = (l0: number, l1: number, s0: number, s1: number): XY[] => [[l0, s0], [l1, s0], [l1, s1], [l0, s1]].map(([l, s]) => { const p = P(l, s, 0); return [p[0], p[1]] as XY })
    const GI = XI + 1.4, GO = XO - 1.5, e = 1.7
    // Glass: the legs and the bridging block; the soffit between them.
    prism(win, ring(GI, GO, e, S1), 0, 34, null)
    prism(win, ring(GI, GO, S2G, LS - e), 0, 34, null)
    prism(win, ring(GI, GO, e, LS - e), 34, ZR - 0.6, null, roof)
    prism(roof, ring(XI + 0.15, XO - 0.15, 0.15, LS - 0.15), ZR - 0.6, ZR - 0.05, roof, roof)
    prism(roof, ring(XI + 6.4, XI + 14, 9, LS - 9.5), ZR - 0.05, ZP, roof)
    // The steel frame in front of it.
    const cw = 0.36, cd = 0.4, bh = 0.36
    const hallS = 10, hallN = 166 // along the inner faces, the hall hides the frame under its eaves
    for (const [lx, inner] of [[XO - cd, false], [XI + cd, true]] as [number, boolean][]) {
      for (let i = 0; i <= 20; i++) {
        const s = Math.min(LS - cw, Math.max(cw, i * BAY))
        const open = i > 6 && i < 16
        const z0 = open ? ROWS[3] - bh : inner && s > hallS && s < hallN ? ZHE - 0.5 : 0
        bar(steel, P(lx, s, z0), P(lx, s, ZR - 0.4), V(cd, 0), V(0, cw), false)
      }
      for (const [r, z] of ROWS.entries()) {
        const runs = r >= 3 ? [[0, LS]] : inner ? [[0, hallS], [hallN, LS]] : [[0, S1], [S2, LS]]
        for (const [a, b] of runs) bar(steel, P(lx, a + (r === 5 ? -0.04 : cw), z), P(lx, b - (r === 5 ? -0.04 : cw), z), V(cd * (r === 5 ? 1.12 : 0.9), 0), [0, 0, bh], r === 5 || r === 3)
      }
      // The tie rods of the bridging block: five bays from each support below, two above, falling to midspan.
      for (const [row, count] of [[3, 5], [4, 2]]) for (let k = 0; k < count; k++) for (const end of [0, 1]) {
        const s0 = end ? S2 - k * BAY : S1 + k * BAY, s1 = end ? s0 - BAY : s0 + BAY
        const hi = P(lx, s0 + (end ? -0.5 : 0.5), ROWS[row + 1] - 0.5), lo = P(lx, s1 + (end ? 0.5 : -0.5), ROWS[row] + 0.5)
        if (D && k < 4) for (const q of [-0.36, 0.36]) rod(steel, add(hi, [0, 0, q]), add(lo, [0, 0, q]), 0.16, false)
        else rod(steel, hi, lo, D ? 0.16 : 0.3, false)
      }
      if (D) {
        // Glazing on the glass behind: a floor line through each row, two mullions a bay.
        const gx = inner ? GI - 0.06 : GO + 0.06, o = V(inner ? -1 : 1, 0)
        const strip = (a: V3, b: V3, h: V3) => oq(steel, add(a, h, -1), add(b, h, -1), add(b, h), add(a, h), o)
        for (let i = 0; i < 20; i++) {
          const open = i >= 6 && i < 16, glassed = i === 15 && !inner, hid = inner && (i + 1) * BAY > hallS && i * BAY < hallN
          const zb = open && !glassed ? 34.2 : hid ? ZHE : ZG
          for (const f of [1 / 3, 2 / 3]) { const s = (i + f) * BAY; strip(P(gx, s, zb), P(gx, s, ZR - 0.7), V(0, 0.07)) }
        }
        for (const z of [7.8, 15.55, 23.15, 30.75, 38.35, 45.75]) {
          const runs = z > 34 ? [[e, LS - e]] : inner ? (z > ZHE ? [[e, S1], [S2G, LS - e]] : [[e, hallS], [hallN, LS - e]]) : [[e, S1], [S2G, LS - e]]
          for (const [a, b] of runs) strip(P(gx, a, z), P(gx, b, z), [0, 0, 0.16])
        }
      }
    }
    // The skewed end frames: wide, narrow, wide.
    const wide = XO - XI
    const m = unit(V(1, -SK)), nrm: V3 = [m[1], -m[0], 0]
    for (const s of [cw, LS - cw]) {
      for (const f of [0.415, 0.585]) bar(steel, P(XI + wide * f, s, 0), P(XI + wide * f, s, ZR - 0.4), add([0, 0, 0], m, cw), add([0, 0, 0], nrm, cw), false)
      for (const z of ROWS) bar(steel, P(XI + cd, s, z), P(XO - cd, s, z), add([0, 0, 0], nrm, cw * (z > 49 ? 1.12 : 0.9)), [0, 0, bh], false)
      if (D) {
        const near = s < 1, gs = near ? e - 0.07 : LS - e + 0.07, o = add([0, 0, 0], V(0, 1), near ? -1 : 1)
        const strip = (a: V3, b: V3, h: V3) => oq(steel, add(a, h, -1), add(b, h, -1), add(b, h), add(a, h), o)
        for (const f of [0.2, 0.36, 0.64, 0.8]) strip(P(XI + wide * f, gs, ZG), P(XI + wide * f, gs, ZR - 0.7), add([0, 0, 0], m, 0.07))
        for (const z of [7.8, 15.55, 23.15, 30.75, 38.35, 45.75]) strip(P(GI, gs, z), P(GO, gs, z), [0, 0, 0.16])
      }
    }
    // The cross-beams under the bridging block.
    for (let i = 7; i < 16; i += D ? 1 : 2) bar(steel, P(XI + cd, i * BAY, 33.85), P(XO - cd, i * BAY, 33.85), V(0, 0.5), [0, 0, 0.55], D)
  }

  // ===== The north-south hall ===================================================
  {
    const ySouth = (x: number) => -104 - 0.407 * x, yNorth = (x: number) => 102.2 - 0.427 * x
    const wS = (x: number) => -79 - 0.42 * x, wN = (x: number) => 78 - 0.42 * x
    const cy = (x: number) => 4.9 - 11.1 * (x + XH) / 40.6
    const groin = (x: number) => { const q = (hallZ(x) - ZD) / 17.55; return q >= 1 ? 0 : 35 * Math.sqrt(1 - q * q) }
    const zs = (x: number, y: number) => ZD + 17.55 * Math.sqrt(Math.max(0, 1 - ((y - cy(x)) / 35) ** 2))
    const n = D ? 18 : 10, X = (i: number) => -XH + 2 * XH * i / n, up: V3 = [0, 0, 1]
    const nm = D ? 8 : 4
    for (let i = 0; i < n; i++) {
      const x0 = X(i), x1 = X(i + 1), z0 = hallZ(x0), z1 = hallZ(x1), g0 = groin(x0), g1 = groin(x1)
      // One roof: the hall's barrel from each end to the groin, the shed's vault between the groins.
      oq(glass, [x0, ySouth(x0), z0], [x1, ySouth(x1), z1], [x1, cy(x1) - g1, z1], [x0, cy(x0) - g0, z0], up)
      oq(glass, [x0, cy(x0) + g0, z0], [x1, cy(x1) + g1, z1], [x1, yNorth(x1), z1], [x0, yNorth(x0), z0], up)
      for (let k = 0; k < nm; k++) {
        const q = (x: number, g: number, f: number): V3 => { const y = cy(x) + g * (2 * f - 1); return [x, y, g < 0.01 ? hallZ(x) : zs(x, y)] }
        if (g0 < 0.01 && g1 < 0.01) continue
        oq(glass, q(x0, g0, k / nm), q(x1, g1, k / nm), q(x1, g1, (k + 1) / nm), q(x0, g0, (k + 1) / nm), up)
      }
    }
    // Ribs across the roof, on the forecourts' skew; the end ribs are the canopies' edges.
    const ribs: [number, number][] = [[ySouth(0), 1], [-90, 0], [-78, 0], [-65.5, 0], [-53, 0], [-40.5, 0], [-28, 0], [28, 0], [40.5, 0], [53, 0], [65.5, 0], [78, 0], [90, 0], [yNorth(0), 1]]
    for (const [y0, edge] of ribs.filter((_, i) => D || [0, 2, 5, 8, 11, 13].includes(i))) for (let i = 0; i < n; i++) {
      const p = (x: number): V3 => [x, edge ? (y0 < 0 ? ySouth(x) : yNorth(x)) : y0 - 0.42 * x, hallZ(x)]
      const a = p(X(i)), b = p(X(i + 1)), w = edge ? 0.35 : 0.22
      if (!edge && Math.abs(y0) < 30) { const o = (q: V3) => Math.abs(q[1] - cy(q[0])) < groin(q[0]); if (o(a) || o(b)) continue }
      bar(steel, add(a, [0, 0, edge ? -0.05 : -0.05]), add(b, [0, 0, -0.05]), [0, w, 0], [0, 0, edge ? 0.4 : 0.25], false)
    }
    for (const sx of [-1, 1]) {
      const x = sx * XH
      bar(steel, [x, ySouth(x) - 0.3, ZHE - 0.1], [x, yNorth(x) + 0.3, ZHE - 0.1], [0.4, 0, 0], [0, 0, 0.45])
      // The gutter between the eaves and the offices, and the side walls in the gaps between legs and shed.
      const y0 = wS(x), y1 = wN(x), gx = sx * (XI + 1.45)
      oq(roof, [x, y0, ZHE - 0.2], [gx, y0, ZHE - 0.2], [gx, y1, ZHE - 0.2], [x, y1, ZHE - 0.2], up)
      oq(roof, [x, y0, ZHE - 0.4], [gx, y0, ZHE - 0.4], [gx, y1, ZHE - 0.4], [x, y1, ZHE - 0.4], [0, 0, -1])
      const g = groin(x), c = cy(x)
      const legS = sx > 0 ? -106 + (XO - XI) * SK + S1 : -(-106 + (XO - XI) * SK + LS) - 1.5 + (LS - S2G)
      const legN = sx > 0 ? -106 + (XO - XI) * SK + S2G : -(-106 + (XO - XI) * SK + S1) - 1.5
      for (const [from, to] of [[legS, c - g], [legN, c + g]]) {
        const dir = Math.sign(to - from), foot = c - dir * 35
        const ys = [foot, ...Array.from({ length: D ? 6 : 3 }, (_, k) => foot + (to - foot) * (1 - Math.cos(Math.PI / 2 * (k + 1) / (D ? 6 : 3))))]
        if ((foot - from) * dir > 0) oq(glass, [x, from - dir * 0.5, 0], [x, foot, 0], [x, foot, ZHE], [x, from - dir * 0.5, ZHE], [sx, 0, 0])
        for (let k = 0; k < ys.length - 1; k++) oq(glass, [x, ys[k], zs(x, ys[k])], [x, ys[k + 1], zs(x, ys[k + 1])], [x, ys[k + 1], ZHE], [x, ys[k], ZHE], [sx, 0, 0])
      }
    }
    if (D) for (let i = 2; i < n - 1; i += 2) for (const s of [-1, 1]) {
      // Purlins along the barrel.
      const x = X(i), z = hallZ(x) + 0.08, a = s < 0 ? ySouth(x) : cy(x) + groin(x), b = s < 0 ? cy(x) - groin(x) : yNorth(x)
      steel.quad([x - 0.09, a, z], [x + 0.09, a, z], [x + 0.09, b, z], [x - 0.09, b, z])
    }
    // The cable-net glass walls, closed against both offices, with the portals at the foot.
    for (const [w, o] of [[wS, -1], [wN, 1]] as [(x: number) => number, number][]) {
      const gx = XI + 1.45, xs = [-gx, ...Array.from({ length: n + 1 }, (_, i) => X(i)), gx], out: V3 = [0.39 * o, 0.92 * o, 0]
      for (let i = 0; i < xs.length - 1; i++) {
        const a = xs[i], b = xs[i + 1]
        oq(win, [a, w(a), 0], [b, w(b), 0], [b, w(b), hallZ(b) - 0.02], [a, w(a), hallZ(a) - 0.02], out)
      }
      const a: XY = o < 0 ? [-gx, w(-gx)] : [gx, w(gx)], b: XY = o < 0 ? [gx, w(gx)] : [-gx, w(-gx)], f: Face = { a, b }, L = flen(f)
      const nv = D ? 12 : 6
      for (let i = 1; i < nv; i++) { const s = L * i / nv, x = a[0] + (b[0] - a[0]) * i / nv; panel(steel, f, s - (D ? 0.06 : 0.12), s + (D ? 0.06 : 0.12), ZG + 3.4, hallZ(x) - 0.15, 0.07) }
      for (const z of D ? [10.5, 13.8, 17.1, 20.4, 23.7, 26.8] : [13.8, 20.4]) panel(steel, f, 0, L, z - (D ? 0.06 : 0.12), z + (D ? 0.06 : 0.12), D ? 0.14 : 0.07)
      const m = (x: number) => Math.hypot(x - a[0], w(x) - a[1])
      // Revolving doors where OSM maps them, under one steel transom.
      const doors = o < 0 ? [-7, -2.5, 1.8, 6.3] : [-14, -5, -1, 3, 7.5, 16.5]
      bar(steel, fp(f, 0.8, ZG + 3.3, 0.25), fp(f, L - 0.8, ZG + 3.3, 0.25), add([0, 0, 0], out, 0.25), [0, 0, 0.25])
      for (const x of doors) {
        const s = m(x), fr = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => bar(p, fp(f, (s0 + s1) / 2, z0, d / 2), fp(f, (s0 + s1) / 2, z1, d / 2), add([0, 0, 0], unit(add(fp(f, 1, 0, 0), fp(f, 0, 0, 0), -1)), (s1 - s0) / 2), add([0, 0, 0], out, d / 2))
        if (D) { fr(steel, s - 2, s - 1.75, 0, ZG + 3.05, 1.6); fr(steel, s + 1.75, s + 2, 0, ZG + 3.05, 1.6); fr(steel, s - 2, s + 2, ZG + 3.05, ZG + 3.6, 1.8); fr(steel, s - 0.1, s + 0.1, 0, ZG + 3.05, 1.3) }
        else fr(steel, s - 1.9, s + 1.9, 0, ZG + 3.1, 1)
      }
      dbSign(conc, conc, f, m(0), ZG + 13.2, 3.6, D, 0.22, true)
      if (D) strokes(conc, nameLetters().paths as Pt[][], { width: 0.14, depth: 0.09, place: (u, v, w) => fp(f, m(0) + u * 1.4, ZG + 8.9 + v * 1.4, 0.17 + w) })
    }
  }

  // ===== The DB tower (OSM relation/2670886, outer way/60921236) ================
  {
    // A triangular core between three screens that run past its corners like a pinwheel.
    const ring: XY[] = [[-62.89, -30.53], [-65.84, -32.58], [-71.58, -36.55], [-73.13, -35.95], [-73.25, -36.21], [-62.77, -40.81], [-62.43, -42.99], [-62.09, -42.99], [-63.83, -31.58], [-62.75, -30.83]]
    const at = (z: number): V3[] => ring.map(([x, y]) => [x, y, z])
    conc.loft([at(0), at(ZT)])
    const core: V3[] = [[-71.58, -36.55, ZT], [-62.77, -40.81, ZT], [-63.83, -31.58, ZT]]
    roof.cap(core, true)
    for (const r of [[0, 1, 8, 9], [1, 2, 8], [2, 3, 4], [2, 4, 5], [5, 6, 7], [5, 7, 8]]) roof.cap(r.map((i) => at(ZT)[i]), true)
    const faces: Face[] = [{ a: ring[4], b: ring[5] }, { a: ring[7], b: ring[8] }, { a: ring[0], b: ring[2] }]
    const lift = [0, 0, 0.12] // the third face's corner stands 10 cm proud of its chord
    const rows = D ? 15 : 8, zb = 8.2
    for (const [k, f] of faces.entries()) {
      const L = flen(f)
      for (let i = 0; i <= 3; i++) { const s = Math.min(L - 0.16, Math.max(0.16, L * i / 3)), w = i % 3 ? 0.1 : 0.16; panel(steel, f, s - w, s + w, 0, ZT, 0.2 + lift[k]) }
      for (let j = 0; j <= rows; j++) { const z = Math.min(ZT - 0.18, zb + (ZT - zb) * j / rows); panel(steel, f, 0, L, z - (D ? 0.1 : 0.14), z + (D ? 0.1 : 0.14), 0.13 + lift[k]) }
      if (k < 2) dbSign(red, conc, f, L * (k ? 0.52 : 0.4), ZT - 5.8, 5.4, D, 0.3)
    }
    // Parapet rail and the window-cleaning cradles on the roof.
    for (const f of faces) {
      const L = flen(f), a = fp(f, 0.3, ZT + 1.1, -0.2), b = fp(f, L - 0.3, ZT + 1.1, -0.2)
      rod(steel, a, b, D ? 0.08 : 0.12)
      for (let i = 0; i <= (D ? 5 : 2); i++) { const p = mix(a, b, i / (D ? 5 : 2)); rod(steel, [p[0], p[1], ZT - 0.2], p, D ? 0.06 : 0.1, false) }
    }
    if (D) for (const [x, y, dx, dy] of [[-69.5, -36.8, -1.8, -0.6], [-64.6, -38.2, 1.2, -1.4]]) {
      rod(steel, [x, y, ZT], [x, y, ZT + 2.6], 0.22); rod(steel, [x - dx, y - dy, ZT + 2.5], [x + dx, y + dy, ZT + 2.9], 0.18)
    }
  }
  return { glass, steel, win, conc, roof, red }
}

function write(detail: boolean, file: string, maxTris: number) {
  const b = build(detail), mat = (name: string, color: number, roughness = 0.85, doubleSided = false): MaterialSpec => ({ name, color, roughness, ...(doubleSided ? { doubleSided } : {}) })
  writeModel('Berlin Hauptbahnhof', 'berlin-hauptbahnhof', [
    { part: welded(b.glass, 25), material: mat('glass', 0x8fa8b6, 0.24, true) },
    { part: welded(b.steel, 25), material: mat('hbf-steel', 0x9c9792, 0.6) },
    { part: welded(b.win, 25), material: mat('window', 0x688e95, 0.35, true) },
    { part: welded(b.conc, 25), material: mat('hbf-concrete', 0xc9cac4) },
    { part: welded(b.roof, 25), material: mat('hbf-roof', 0x5d6670) },
    { part: welded(b.red, 25), material: mat('neon-db-red', 0xd8352b) },
  ], { bearing: BEARING, osm: 'relation/3600565', height: ZT }, maxTris, file)
}

if (import.meta.main) {
  write(false, 'berlin-hauptbahnhof', 6500)
  write(true, 'berlin-hauptbahnhof.detail', 40000)
}
