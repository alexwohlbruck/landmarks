/**
 * Parus Business Centre ("The Sail"), Mechnykova Street 2, Kyiv, 2007: procedural, CC0-1.0.
 * bun generators/kyiv-parus.ts
 *
 * A lens of glass: two curved leaves that meet in sharp edges at the west and
 * east ends, a round stair shaft standing free in a gap of the south leaf, and
 * a podium whose west end is a glass drum.
 *
 * FRAME: x east, y north, z up, metres, turned to bearing 28 (x runs along the
 * tower). Anchor 30.52739 E 50.43755 N. y = 0 is the lowest drawn ground, at
 * the foot of the drum.
 * NO LIFT: the street really climbs, and the drawn ground with it, from 0 at
 * the drum to about 7 m along Mechnykova Street and 15 m up the boulevard. So
 * the shop windows' sills follow the drawn ground (groundN, groundS) and the
 * dark granite runs down to y = 0.
 *
 * SOURCES (Wikimedia Commons, commons.wikimedia.org/wiki/File:...)
 * [A] Буль. Леси Украинки (Киев).JPG, Artemka, CC BY-SA 4.0, 23 Oct 2013: from the air, west-north-west
 * [B] «Гулливер» и «Парус».JPG, Artemka, CC BY-SA 4.0, 28 July 2013: from the air, south-east
 * [C] Спортивная площадь (Киев).JPG, Artemka, CC BY-SA 4.0, 22 Aug 2013: from the west-south-west
 * [D] Початок бульвару Лесі Українки.jpg, Artemka, CC BY-SA 4.0, 21 Dec 2014: boulevard front, near
 * [E] Бульвар Лесі Українки, Київ.jpg, V_Sykov, CC BY 2.0, 2 Jan 2022: from the north-west, newest view, SPORT LIFE sign
 * [F] Parus Kyiv.jpg, Max (friend of mine), CC BY-SA 3.0, June 2007: whole north leaf
 * [G] Киев (2684209007).jpg, skhakirov from Donetsk, CC BY-SA 2.0, 12 July 2008: entrance
 * Night: [H] Киев, 2020 (116).jpg, V_Sykov, CC BY 2.0, 17 Aug 2020; Kyiv Ukraine - September 2012 Dark Night.jpg,
 * Sharon Hahn Darlin, CC BY 2.0.
 * LOOK-ONLY, nothing rests on it: Parus Business Centre in Kyiv City.jpg (Commons, but watermarked by another site).
 * Plan: OpenStreetMap way/23648473 and its parts (ODbL).
 *
 * PUBLISHED: roof 133.1 m, 33 floors, Serhii Babushkin and Oleksandr
 * Komarovskyi (uk.wikipedia.org/wiki/Парус_(хмарочос), which gives 149.6 m with
 * the aerial); 156 m with the spire (en.wikipedia.org/wiki/Parus_Business_Centre).
 * MEASURED FROM PHOTOS: cameras of [A], [B], [C], [D] fitted together (residuals
 * mostly 1 to 5 px) with the roof held at 133.1 m: podium parapet 35 m, where OSM says 22 m; shaft
 * 139.8 m; mast 155 to 156 m, which speaks for the 156 m; sign 137 to 144 m. The tower stands 9 m
 * further east on the podium than OSM draws it (OSM traced its leaning roof).
 * Counted: 25 storeys above the podium of 3.9 m, each three equal rows of panes.
 * The leaves are true arcs of 48.4 m and 46.5 m radius.
 * ESTIMATED: pane width (1.26 m, from square panes), bay widths of the podium,
 * depth of the second skin (0.6 m), of the recess and its galleries, sizes of
 * the roof plant, height and depth of the entrance canopy.
 * INVENTED: the entrance landing with its steps, which meets the drawn slope;
 * which offices are lit.
 *
 * NOT SEEN: the Mechnykova front east of the entrance (it repeats the boulevard
 * front) and the foot of the east end behind its neighbour (left plain).
 * NOT MODELLED: the bank's adverts of 2013/14 (the sign band is blank), cables, small roof gear.
 * STATE: no report of war damage to the tower was found; no open photo after
 * January 2022, so the sign may have changed since.
 * NIGHT, after [H]: scattered office floors (`window`; the rest is `glass`), red
 * and blue sign, a ring of white lamps on the roof edge.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { FLOODLIGHT, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { closeUp, roomFor } from './close-backs'

type P2 = [number, number]
const ROOF = 133.1, DECK = 34, PAR = 35, FLOORS = 25, GL_TOP = 131.5, PITCH = (GL_TOP - DECK) / FLOORS, LEDGE = DECK + 22 * PITCH
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const unit = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
const hash = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s) }

/** The map's ground along the north (Mechnykova) and south (boulevard) fronts, by x: the shop level follows it. */
const table = (t: P2[]) => (x: number) => { if (x <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return lerp(t[i - 1][1], t[i][1], (x - t[i - 1][0]) / (t[i][0] - t[i - 1][0])); return t[t.length - 1][1] }
const groundN = table([[-50, 2.1], [-40, 2.4], [-30, 2.9], [-20, 3.5], [-10, 4.2], [0, 4.6], [10, 4.8], [20, 5.5], [30, 6.3], [44, 7.4]])
const groundS = table([[-49, 0.4], [-40, 0.8], [-30, 1.7], [-20, 3.5], [-10, 5.8], [0, 8.4], [10, 10.8], [20, 12.7], [34, 14.6]])

// ---- plan: the two leaves are circular arcs through the lens's tips (OSM's lens as the fitted cameras place it) ----
const CX = -3.3, NR = 48.4, NY = -29.4, SR = 46.5, SY = 33.3
const NA = Math.asin(35.6 / NR), SA = Math.asin(35.6 / SR)
const north = (t: number, w = 0): P2 => { const a = lerp(-NA, NA, t); return [CX + (NR + w) * Math.sin(a), NY + (NR + w) * Math.cos(a)] }
const south = (t: number, w = 0): P2 => { const a = lerp(-SA, SA, t); return [CX + (SR + w) * Math.sin(a), SY - (SR + w) * Math.cos(a)] }
/** A wall line with the outside on its right, and the outward normal at each point. */
type Line = { p: P2[]; n: P2[] }
const arc = (f: (t: number, w?: number) => P2, a: number, b: number, n: number, w = 0): Line => {
  const t = Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n))
  return { p: t.map((s) => f(s, w)), n: t.map((s) => unit(f(s, 0), f(s, 1))) }
}
const straight = (a: P2, b: P2, n: number): Line => { const d = unit(a, b), o: P2 = [d[1], -d[0]], t = Array.from({ length: n + 1 }, (_, i) => i / n); return { p: t.map((s) => [lerp(a[0], b[0], s), lerp(a[1], b[1], s)]), n: t.map(() => o) } }
const at = (l: Line, i: number, w: number, z: number): V3 => { const k = Math.floor(Math.min(i, l.p.length - 1.000001)), f = i - k, q = Math.min(k + 1, l.p.length - 1), m: P2 = [lerp(l.n[k][0], l.n[q][0], f), lerp(l.n[k][1], l.n[q][1], f)]; return [lerp(l.p[k][0], l.p[q][0], f) + m[0] * w, lerp(l.p[k][1], l.p[q][1], f) + m[1] * w, z] }

/** A strip along a line from (w0, z0) to (w1, z1), smooth along the curve. `dir`: 1 when it faces the outside or up, -1 inside or down. */
function strip(part: Part, l: Line, w0: number, z0: number, w1: number, z1: number, dir = 1, smooth = true, i0 = 0, i1 = l.p.length - 1) {
  const dw = w1 - w0, dz = z1 - z0, L = Math.hypot(dw, dz) || 1, a = (dz / L) * dir, b = (-dw / L) * dir
  for (let i = i0; i < i1; i++) {
    const A = at(l, i, w0, z0), B = at(l, i + 1, w0, z0), C = at(l, i + 1, w1, z1), D = at(l, i, w1, z1)
    const e = unit(l.p[i], l.p[i + 1]), f: P2 = [e[1], -e[0]]
    const N = (k: number): V3 => { const m = smooth ? l.n[k] : f; return [m[0] * a, m[1] * a, b] }
    part.tri(A, B, C, undefined, undefined, undefined, [N(i), N(i + 1), N(i + 1)]); part.tri(A, C, D, undefined, undefined, undefined, [N(i), N(i + 1), N(i)])
  }
}
/** A solid rail along a line: front, top, bottom (and back), ends closed. */
function rail(part: Part, l: Line, w0: number, w1: number, z0: number, z1: number, back = false, ends = true) {
  strip(part, l, w1, z0, w1, z1); strip(part, l, w1, z1, w0, z1); strip(part, l, w0, z0, w1, z0)
  if (back) strip(part, l, w0, z0, w0, z1, -1)
  if (ends) { const e = l.p.length - 1; part.quad(at(l, 0, w0, z0), at(l, 0, w1, z0), at(l, 0, w1, z1), at(l, 0, w0, z1)); part.quad(at(l, e, w1, z0), at(l, e, w0, z0), at(l, e, w0, z1), at(l, e, w1, z1)) }
}
/** An upright post on a line at index `i` (fractions allowed), `b` wide, from w0 to w1. */
function post(part: Part, l: Line, i: number, b: number, w0: number, w1: number, z0: number, z1: number, caps = false) {
  const k = Math.min(Math.floor(i), l.p.length - 2), d = unit(l.p[k], l.p[k + 1]), h = b / 2
  const q = (s: number, w: number, z: number): V3 => { const p = at(l, i, w, z); return [p[0] + d[0] * s * h, p[1] + d[1] * s * h, z] }
  part.quad(q(-1, w1, z0), q(1, w1, z0), q(1, w1, z1), q(-1, w1, z1)); part.quad(q(-1, w0, z0), q(-1, w1, z0), q(-1, w1, z1), q(-1, w0, z1)); part.quad(q(1, w1, z0), q(1, w0, z0), q(1, w0, z1), q(1, w1, z1))
  if (caps) { part.quad(q(-1, w1, z1), q(1, w1, z1), q(1, w0, z1), q(-1, w0, z1)); part.quad(q(-1, w0, z0), q(1, w0, z0), q(1, w1, z0), q(-1, w1, z0)); part.quad(q(1, w0, z0), q(-1, w0, z0), q(-1, w0, z1), q(1, w0, z1)) }
}
/** A prism over a convex counter-clockwise ring. */
function prism(part: Part, r: P2[], z0: number, z1: number, top: Part | null = part, bottom = false) {
  const R = (z: number) => r.map(([x, y]): V3 => [x, y, z])
  part.loft([R(z0), R(z1)]); if (top) top.cap(R(z1), true); if (bottom) part.cap(R(z0), false)
}
const rect = (c: P2, d: P2, a: number, b: number): P2[] => { const n: P2 = [-d[1], d[0]]; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [c[0] + d[0] * s * a + n[0] * t * b, c[1] + d[1] * s * a + n[1] * t * b]) }
/** A bar between two points, `b` thick. */
function bar(part: Part, a: V3, b: V3, t: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), u = d.map((v) => v / L) as V3
  const s: V3 = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [u[1] / Math.hypot(u[0], u[1]), -u[0] / Math.hypot(u[0], u[1]), 0], v: V3 = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]], h = t / 2
  const ring = (p: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]): V3 => [0, 1, 2].map((k) => p[k] + (s[k] * i + v[k] * j) * h) as V3)
  const r0 = ring(a), r1 = ring(b); part.loft([r0, r1]); part.cap(r1, true); part.cap(r0, false)
}

type Kit = Record<'GL' | 'SP' | 'WN' | 'FR' | 'PN' | 'ST' | 'GR' | 'RF' | 'RU' | 'RED' | 'BLU' | 'FL', Part>
type Hole = { u0: number; u1: number; z0: number; z1: number; nx?: number; nz?: number[]; d?: number }

/**
 * A curtain wall: one sheet of vision glass per storey and facet, a darker spandrel row under it, and the light grid in
 * front. Every storey is three equal rows high (two vision, one spandrel), `bays` panes to a facet.
 */
let storeyBase = 0
function curtain(m: Kit, l: Line, z0: number, floors: number, pitch: number, bays: number, fine: boolean, o: { lit?: number; seed?: number; group?: number; ends?: boolean } = {}) {
  const g = fine ? 1 : o.group ?? 1, e = l.p.length - 1, seed = o.seed ?? 1
  for (let k = 0; k < floors; k += g) {
    const n = Math.min(g, floors - k), a = z0 + k * pitch, b = a + n * pitch, s = a + (fine ? pitch / 3 : n * pitch * 0.3)
    if (!fine) strip(m.SP, l, 0, a, 0, s, 1, false)
    else { // the spandrel row stands 0.1 m proud, with a splayed frame above and below
      strip(m.SP, l, 0.1, a + 0.05, 0.1, s - 0.05, 1, false); strip(m.FR, l, 0, a - 0.05, 0.1, a + 0.05); strip(m.FR, l, 0.1, s - 0.05, 0, s + 0.05)
    }
    // lit offices come in runs of a few bays on a few storeys
    const row = hash(k, seed) < (o.lit ?? 0)
    for (let i = 0; i < e; i++) {
      const lit = row && hash(Math.floor((i + seed) / 3) + k * 7, seed + 3) < 0.5
      if (fine && lit) { const v = [storeyBase + k, storeyBase + k + 1], A = at(l, i, 0, s), B = at(l, i + 1, 0, s), C = at(l, i + 1, 0, b), D = at(l, i, 0, b), u = (i + seed * 40) * bays; m.WN.quad(A, B, C, D, [[u, v[0]], [u + bays, v[0]], [u + bays, v[1]], [u, v[1]]]) }
      else if (lit) { const y = s + pitch * 0.67; strip(m.WN, l, 0, s, 0, y, 1, false, i, i + 1); if (b - y > 0.1) strip(m.GL, l, 0, y, 0, b, 1, false, i, i + 1) }
      else strip(m.GL, l, 0, s, 0, b, 1, false, i, i + 1)
    }
    if (fine) { const y = s + pitch / 3; strip(m.FR, l, 0, y - 0.05, 0.09, y); strip(m.FR, l, 0.09, y, 0, y + 0.05) }
  }
  const top = z0 + floors * pitch, step = fine ? 1 / bays : 1
  for (let i = o.ends ? 0 : step; i <= e - (o.ends ? 0 : step) + 1e-6; i += step) post(m.FR, l, Math.min(i, e), fine ? 0.08 : 0.28, 0, fine ? 0.15 : 0.2, z0, top, i < 1e-6 || i > e - 1e-6)
}

/** A flat wall from `a` to `b` (outside on the right) with one row of openings between z0 and z1: reveals, set-back glass and glazing bars. */
function wall(m: Kit, part: Part, a: P2, b: P2, u0: number, u1: number, z0: number, z1: number, holes: Hole[], fine: boolean, w = 0) {
  const d = unit(a, b), o: P2 = [d[1], -d[0]], P = (u: number, z: number, e = 0): V3 => [a[0] + d[0] * u + o[0] * (w + e), a[1] + d[1] * u + o[1] * (w + e), z]
  const Q = (g: Part, x0: number, x1: number, y0: number, y1: number, e = 0) => { if (x1 - x0 > 1e-3 && y1 - y0 > 1e-3) g.quad(P(x0, y0, e), P(x1, y0, e), P(x1, y1, e), P(x0, y1, e)) }
  let u = u0
  for (const h of holes) {
    Q(part, u, h.u0, z0, z1); Q(part, h.u0, h.u1, z0, h.z0); Q(part, h.u0, h.u1, h.z1, z1); u = h.u1
    const e = fine ? -(h.d ?? 0.35) : 0
    Q(m.GL, h.u0, h.u1, h.z0, h.z1, e)
    if (!fine) continue
    part.quad(P(h.u0, h.z0), P(h.u0, h.z0, e), P(h.u0, h.z1, e), P(h.u0, h.z1)); part.quad(P(h.u1, h.z0, e), P(h.u1, h.z0), P(h.u1, h.z1), P(h.u1, h.z1, e))
    part.quad(P(h.u0, h.z0), P(h.u1, h.z0), P(h.u1, h.z0, e), P(h.u0, h.z0, e)); part.quad(P(h.u0, h.z1, e), P(h.u1, h.z1, e), P(h.u1, h.z1), P(h.u0, h.z1))
    const t = 0.06, f = e + 0.12, nx = h.nx ?? 3
    for (let i = 1; i < nx; i++) { const c = lerp(h.u0, h.u1, i / nx); Q(m.FR, c - t, c + t, h.z0, h.z1, f); m.FR.quad(P(c - t, h.z0, e), P(c - t, h.z0, f), P(c - t, h.z1, f), P(c - t, h.z1, e)); m.FR.quad(P(c + t, h.z0, f), P(c + t, h.z0, e), P(c + t, h.z1, e), P(c + t, h.z1, f)) }
    for (const z of h.nz ?? []) { Q(m.FR, h.u0, h.u1, z - t, z + t, f - 0.03); m.FR.quad(P(h.u0, z + t, f - 0.03), P(h.u1, z + t, f - 0.03), P(h.u1, z + t, e), P(h.u0, z + t, e)); m.FR.quad(P(h.u0, z - t, e), P(h.u1, z - t, e), P(h.u1, z - t, f - 0.03), P(h.u0, z - t, f - 0.03)) }
  }
  Q(part, u, u1, z0, z1)
}

// ---- the sign's letters, traced from the photo of January 2022: cap height 1 ----
const W = 0.17
const LETTER: Record<string, [number, () => Pen]> = {
  S: [0.56, () => new Pen().moveTo([0.44, 0.74]).cubicTo([0.46, 0.99], [0.1, 1], [0.1, 0.74], 6).cubicTo([0.1, 0.55], [0.44, 0.47], [0.44, 0.26], 6).cubicTo([0.44, 0], [0.09, 0], [0.09, 0.27], 6)],
  P: [0.6, () => new Pen().moveTo([0.1, 0]).lineTo([0.1, 0.66]).cubicTo([0.1, 1], [0.5, 1], [0.5, 0.68], 7).cubicTo([0.5, 0.46], [0.36, 0.42], [0.25, 0.42], 4)],
  O: [0.64, () => new Pen().circle([0.3, 0.5], 0.2, 0.41, 14)],
  R: [0.64, () => { const p = new Pen().moveTo([0.1, 0]).lineTo([0.1, 0.66]).cubicTo([0.1, 1], [0.5, 1], [0.5, 0.7], 7).quadTo([0.49, 0.54], [0.26, 0.52], 4); p.moveTo([0.3, 0.52]).quadTo([0.51, 0.46], [0.51, 0.3], 4).lineTo([0.51, 0]); return p }],
  T: [0.58, () => { const p = new Pen().moveTo([0, 0.9]).lineTo([0.54, 0.93]); p.moveTo([0.27, 0.9]).lineTo([0.27, 0]); return p }],
  L: [0.4, () => new Pen().moveTo([0.1, 1]).lineTo([0.1, 0.24]).quadTo([0.1, 0.09], [0.36, 0.09], 4)],
  I: [0.28, () => new Pen().moveTo([0.1, 1]).lineTo([0.1, 0])],
  F: [0.64, () => { const p = new Pen().moveTo([0.1, 0]).lineTo([0.1, 0.62]).cubicTo([0.1, 0.99], [0.5, 1], [0.53, 0.68], 7); p.moveTo([0.1, 0.46]).lineTo([0.53, 0.46]); return p }],
  E: [0.56, () => { const p = new Pen().moveTo([0.52, 0.91]).cubicTo([0.1, 0.93], [0.06, 0.6], [0.3, 0.53], 6); p.moveTo([0.52, 0.52]).lineTo([0.3, 0.52]).cubicTo([0.02, 0.44], [0.04, 0.09], [0.52, 0.09], 7); return p }],
}
function sign(m: Kit, place: (u: number, v: number, w: number) => V3, h: number, fine: boolean) {
  let u = 0
  for (const [word, part] of [['SPORT', m.RED], ['LIFE', m.BLU]] as [string, Part][]) {
    const paths: Pt[][] = []
    for (const c of word) { const [adv, pen] = LETTER[c]; const u0 = u; paths.push(...pen().paths.map((l) => l.map(([a, b]): Pt => [u0 + a, b]))); u += adv + 0.06 }
    strokes(part, paths, { width: W, depth: 0.3, back: fine, flat: !fine, lines: [W / 2, 1 - W / 2], place: (a, b, w) => place(a * h, b * h, w) })
    u += 0.2
  }
  return u * h
}

export function model(fine: boolean) {
  const P = () => new Part()
  const GL = P(), WN = P(), PN = P(), GR = P(), RED = P(), BLU = P(), FL = P(), low = !fine
  const m: Kit = { GL, WN, PN, GR, RED, BLU, FL, SP: low ? GR : P(), FR: low ? PN : P(), ST: low ? PN : P(), RF: low ? PN : P(), RU: low ? GR : P() }
  const F = fine ? 16 : 8, BAYS = 4 // facets to a leaf, four bays of 1.26 m each in the detail model

  // ---- tower: two curved leaves ----
  const lit = 0.3
  const half = F / 2, skin = arc(north, 0.5, 0, half, 0.6), nE = arc(north, 1, 0.5, half), nW = arc(north, 0.5, 0, half)
  const sW = arc(south, 0, 0.5625, fine ? 9 : 5), sE = arc(south, 0.75, 1, F / 4)
  storeyBase = 0
  curtain(m, nE, DECK, 25, PITCH, BAYS, fine, { lit, seed: 1, group: 2 })
  curtain(m, skin, DECK, 22, PITCH, BAYS, fine, { lit, seed: 2, group: 2 })            // the second skin stands 0.6 m proud, up to the ledge
  storeyBase = 22; curtain(m, nW, LEDGE, 3, PITCH, BAYS, fine, { lit: 0.5, seed: 2, group: 3 }); storeyBase = 0
  curtain(m, sW, DECK, 25, PITCH, BAYS, fine, { lit, seed: 3, group: 2 })
  curtain(m, sE, DECK, 25, PITCH, BAYS, fine, { lit, seed: 4, group: 2 })
  rail(PN, skin, -0.62, 0.3, LEDGE - 0.25, LEDGE + 0.2)                              // white ledge on the skin
  const B = (l: Line, i: number, w: number): P2 => { const p = at(l, i, w, 0); return [p[0], p[1]] }
  { // the skin's east edge (a white upright) and the west corner
    const s = at(skin, 0, 0, 0), i = at(nW, 0, -0.1, 0), d = unit(skin.p[0], skin.p[1])
    prism(PN, ccw([[i[0], i[1]], [i[0] + d[0] * 0.25, i[1] + d[1] * 0.25], [s[0] + d[0] * 0.25 + 0, s[1] + 0.12], [s[0], s[1] + 0.12]]), DECK, LEDGE + 0.1, PN, true)
    const tip = north(0), e = B(skin, half, 0), ds = unit(south(0), south(0.02)), dn = unit(north(0), north(0.02)), os: P2 = [ds[1], -ds[0]], on: P2 = [-dn[1], dn[0]]
    const q = (p: P2, a: P2, s: number, b: P2, t: number): P2 => [p[0] + a[0] * s + b[0] * t, p[1] + a[1] * s + b[1] * t]
    prism(PN, ccw([q(tip, ds, 0.25, os, -0.2), q(tip, ds, 0.02, os, 0.2), q(e, ds, -0.25, os, 0.2), q(e, dn, 0.2, on, 0.2), q(e, dn, 0.3, on, -0.3)]), DECK, LEDGE + 0.2, PN, true)
    prism(PN, ccw([q(tip, ds, 1.35, os, 0), q(tip, dn, 0.2, on, 0), q(tip, dn, 0.2, on, 0.22), q(tip, ds, -0.25, os, 0.22), q(tip, ds, 1.35, os, 0.22)]), LEDGE, GL_TOP + 0.1, PN, true) // the broad white corner above the ledge
    const et = north(1), es = unit(south(1), south(0.98)), en = unit(north(1), north(0.98)), q2 = (a: number, b: number): P2 => [et[0] + es[0] * a + en[0] * b, et[1] + es[1] * a + en[1] * b]
    prism(PN, ccw([q2(0.3, 0), q2(0, 0.3), q2(-0.2, 0.3), q2(-0.24, -0.24), q2(0.3, -0.2)]), DECK, GL_TOP + 0.1, PN, true)
  }
  // ---- the recess between the south leaf's two parts, with a gallery on every storey ----
  const a = B(sW, sW.p.length - 1, 0), z = B(sE, 0, 0), b: P2 = [3.6, -8.6], c: P2 = [14.6, -4.4]
  for (const [p, q] of [[a, b], [b, c], [c, z]] as [P2, P2][]) PN.quad([...p, DECK], [...q, DECK], [...q, GL_TOP], [...p, GL_TOP])
  for (let k = 0; k < 25; k += fine ? 1 : 2) {
    const y = DECK + k * PITCH, g: P2[] = [[9.6, -11.2], [12.2, -12.1], [12.9, -12.9], [z[0] + 0.15, z[1] - 0.55], [z[0], z[1]], c, [9.6, -6.3]]
    if (k) { const R = (t: number) => g.map((p): V3 => [...p, t]); m.GR.loft([R(y - 0.3), R(y)]); m.GR.cap(R(y), true); m.GR.cap(R(y - 0.3), false) }
    const l = straight([12.9, -12.9], [z[0] + 0.15, z[1] - 0.55], 1); if (k) rail(PN, l, -0.12, 0.1, y - 0.38, y + 1, true)
    if (fine && k && hash(k, 9) < 0.6) prism(m.FR, rect([14.4, -9.6], unit([12.9, -12.9], z), 0.5, 0.3), y, y + 0.9) // air conditioners
  }
  // the white ladder of cables and rungs between the glass and the shaft
  for (const s of [-0.45, 0.45]) { const p = rect([0.75 + s, -14.1 - s * 0.2], [1, 0], 0.08, 0.08); prism(m.FR, p, DECK, GL_TOP + 0.3) }
  for (let y = DECK + 1; y < GL_TOP; y += fine ? PITCH / 2 : PITCH * 2) prism(m.FR, rect([0.75, -14.1], [1, -0.2], 0.45, 0.06), y, y + 0.14, m.FR, true)

  // ---- stair and lift shaft ----
  const C: P2 = [7.4, -16.55], d: P2 = [0.942, -0.336], n: P2 = [0.336, 0.942], RS = 6.36, TOP = 139.8
  const fl = (s: number): P2 => [C[0] + d[0] * s, C[1] + d[1] * s], ring: P2[] = Array.from({ length: (fine ? 14 : 8) + 1 }, (_, i) => { const t = (Math.PI * i) / (fine ? 14 : 8); return [C[0] + RS * (Math.cos(t) * d[0] + Math.sin(t) * n[0]), C[1] + RS * (Math.cos(t) * d[1] + Math.sin(t) * n[1])] })
  const round: Line = { p: ring, n: ring.map((p) => unit(C, p)) }
  strip(PN, round, 0, DECK, 0, TOP); m.RF.cap(ring.map((p): V3 => [...p, TOP - 0.01]), true)
  if (fine) { strip(PN, round, 0, TOP, 0, TOP + 0.5); strip(PN, round, 0, TOP + 0.5, -0.3, TOP + 0.5); strip(PN, round, -0.3, TOP, -0.3, TOP + 0.5, -1); rail(PN, straight(fl(-RS), fl(RS), 1), -0.3, 0, TOP - 0.01, TOP + 0.5, true) }
  { // flat side with its stair windows, one to a storey
    const A = fl(-RS), Z = fl(RS)
    if (fine) { for (let k = 0; k < 26; k++) wall(m, PN, A, Z, 0, 2 * RS, DECK + k * PITCH, DECK + (k + 1) * PITCH, [{ u0: 6.7, u1: 7.9, z0: DECK + k * PITCH + 1.2, z1: DECK + k * PITCH + 3, nx: 1, d: 0.25 }], true); PN.quad([...A, DECK + 26 * PITCH], [...Z, DECK + 26 * PITCH], [...Z, TOP], [...A, TOP]) }
    else wall(m, PN, A, Z, 0, 2 * RS, DECK, TOP, [{ u0: 6.8, u1: 7.8, z0: DECK + 1, z1: TOP - 5 }], false)
  }
  for (const [s, t, h] of fine ? [[-3, 1.6, 2.6], [-1.6, 2.2, 3.1], [-0.2, 1.7, 2.8], [1.1, 2.3, 3.2], [2.4, 1.6, 2.5], [0.4, 3.6, 2.9]] : [[-1.5, 2, 3], [1.5, 2, 3]]) { const q: P2 = [C[0] + d[0] * s + n[0] * t, C[1] + d[1] * s + n[1] * t]; const r = fine ? 0.3 : 0.6, o = Array.from({ length: fine ? 8 : 4 }, (_, i): P2 => { const g = (i * 2 * Math.PI) / (fine ? 8 : 4); return [q[0] + r * Math.cos(g), q[1] + r * Math.sin(g)] }); prism(m.FR, o, TOP - 0.01, TOP + h, GR) }

  // ---- roof: metal fascia round the whole lens, lamps along its edge ----
  const fN = arc(north, 1, 0, F), fS = arc(south, 0, 1, F)
  const tip = (sgn: number, w: number, y: number): V3 => { const x = north(sgn < 0 ? 0 : 1); return [x[0] + sgn * w * 1.35, x[1], y] }
  for (const l of [fN, fS]) { strip(PN, l, 0.45, GL_TOP, 0.45, ROOF); strip(PN, l, -0.1, GL_TOP, 0.45, GL_TOP); strip(PN, l, 0.45, ROOF, -0.35, ROOF); strip(PN, l, -0.35, ROOF - 0.7, -0.35, ROOF, -1) }
  for (const [s, l0, l1] of [[-1, fN, fS], [1, fS, fN]] as [number, Line, Line][]) { // the two sharp corners
    const e = l0.p.length - 1, q = (l: Line, i: number, w: number, y: number) => at(l, i, w, y), T0 = tip(s, 0.45, GL_TOP), T1 = tip(s, 0.45, ROOF)
    PN.quad(q(l0, e, 0.45, GL_TOP), T0, T1, q(l0, e, 0.45, ROOF)); PN.quad(T0, q(l1, 0, 0.45, GL_TOP), q(l1, 0, 0.45, ROOF), T1)
    PN.tri(q(l0, e, 0.45, ROOF), T1, tip(s, -0.35, ROOF)); PN.tri(T1, q(l1, 0, 0.45, ROOF), tip(s, -0.35, ROOF)); PN.tri(T0, q(l0, e, 0.45, GL_TOP), tip(s, -0.35, GL_TOP)); PN.tri(q(l1, 0, 0.45, GL_TOP), T0, tip(s, -0.35, GL_TOP))
  }
  const soffit = [a, z, c, b].map((p): V3 => [...p, GL_TOP]) ; PN.cap(soffit, false)
  { const g = F / 2, h = F * 0.75, r = [a, ...fS.p.slice(g + 1, h).filter((p) => p[0] > a[0] + 0.1), z]; for (let i = 1; i < r.length - 1; i++) PN.tri([...r[0], GL_TOP], [...r[i + 1], GL_TOP], [...r[i], GL_TOP]) }
  m.RF.cap([...fS.p, ...fN.p.slice(1, -1)].map((p): V3 => [...p, ROOF - 0.7]), true)
  for (const l of [fN, fS]) for (let i = fine ? 0.5 : 0.5; i < l.p.length - 1; i += fine ? 0.5 : 1) {
    const q = at(l, i, 0.3, 0); if (l === fS && q[0] > 0 && q[0] < 14) continue
    const o = unit([at(l, i, 0, 0)[0], at(l, i, 0, 0)[1]], [at(l, i, 1, 0)[0], at(l, i, 1, 0)[1]]), t: P2 = [-o[1], o[0]]
    if (fine) { prism(m.FR, rect([q[0] - o[0] * 0.3, q[1] - o[1] * 0.3], t, 0.06, 0.06), ROOF, ROOF + 0.75); prism(m.FR, rect([q[0] + o[0] * 0.05, q[1] + o[1] * 0.05], t, 0.06, 0.4), ROOF + 0.63, ROOF + 0.75, m.FR, true); prism(FL, rect([q[0] + o[0] * 0.5, q[1] + o[1] * 0.5], t, 0.16, 0.16), ROOF + 0.5, ROOF + 0.82, FL, true) }
    else prism(FL, rect([q[0], q[1]], t, 0.35, 0.16), ROOF - 0.01, ROOF + 0.45)
  }
  // ---- plant house and the sign's screen on the roof ----
  {
    const k = fine ? 8 : 4, pn = arc(north, 0.8, 0.22, k, -5.8), ps = arc(south, 0.24, 0.72, k, -7)
    const r = [...ps.p, ...pn.p]; prism(PN, r, ROOF - 0.7, 139.9)
    const low2 = rect([20.6, -1.2], unit([14, -4.6], [24, 1.2]), 6.2, 3.3); prism(PN, low2, ROOF - 0.7, 136.2)
    if (fine) {
      const A = low2[0], Z = low2[1], D = unit(A, Z), O: P2 = [D[1], -D[0]]
      for (let i = 0; i < 4; i++) { const u = 1.9 + i * 2.1, q = (s: number, w: number, y: number): V3 => [A[0] + D[0] * (u + s) + O[0] * w, A[1] + D[1] * (u + s) + O[1] * w, y]; GR.quad(q(-0.8, 0.08, 133.6), q(0.8, 0.08, 133.6), q(0.8, 0.08, 134.9), q(-0.8, 0.08, 134.9)); GR.quad(q(-0.8, 0, 134.9), q(-0.8, 0.08, 134.9), q(0.8, 0.08, 134.9), q(0.8, 0, 134.9)); GR.quad(q(-0.8, 0.08, 133.6), q(-0.8, 0, 133.6), q(0.8, 0, 133.6), q(0.8, 0.08, 133.6)) }
      for (const [x, y, s] of [[2, 2, 0.9], [7, 1.5, 1.1], [10, 2.2, 1.1], [16, 2.5, 1]]) { // dishes
        prism(m.FR, rect([x, y], [1, 0], 0.1, 0.1), 139.8, 140.9); const o = Array.from({ length: 10 }, (_, i): V3 => { const t = (i * Math.PI) / 5; return [x + s * Math.cos(t), y - 0.25 - 0.2 * Math.sin(t), 141 + s * Math.sin(t)] }), ctr: V3 = [x, y + 0.15, 141]
        for (let i = 0; i < 10; i++) { const j = (i + 1) % 10; m.FR.tri(ctr, o[i], o[j]); m.FR.tri(ctr, o[j], o[i]) }
      }
      prism(m.FR, rect([11.5, 5], [1, 0], 0.09, 0.09), 139.8, 149.5) // the second, thin aerial
      for (const x of [-12, -4, 4]) prism(PN, rect([x, 6.5], [1, 0], 2, 1.4), 139.8, 141.2, m.RF)
    }
    const IN = 5, zb = 137, zt = 144, kN = fine ? 16 : 8, kS = fine ? 10 : 5, corner: P2 = [-31.9, 3.24]
    const tN = (CX - corner[0]) / (NR - IN), tS = (CX - corner[0]) / (SR - IN), aN = -Math.asin(tN), aS = -Math.asin(tS)
    const sn = (g: number, w = 0): P2 => [CX + (NR - IN + w) * Math.sin(g), NY + (NR - IN + w) * Math.cos(g)], ss = (g: number, w = 0): P2 => [CX + (SR - IN + w) * Math.sin(g), SY - (SR - IN + w) * Math.cos(g)]
    const mk = (f: typeof sn, a0: number, a1: number, k: number): Line => { const t = Array.from({ length: k + 1 }, (_, i) => lerp(a0, a1, i / k)); return { p: t.map((g) => f(g)), n: t.map((g) => unit(f(g), f(g, 1))) } }
    const eN = aN + 38 / (NR - IN), eS = aS + 36.6 / (SR - IN), LN = mk(sn, eN, aN, kN), LS = mk(ss, aS, eS, kS)
    for (const l of [LN, LS]) { rail(PN, l, -0.2, 0, zb, zt, true) }
    prism(m.FR, [[corner[0] + 0.35, corner[1] + 0.25], [corner[0] - 0.25, corner[1]], [corner[0] + 0.35, corner[1] - 0.25]], zb - 0.1, zt + 0.1, m.FR, true)
    for (const [l, k] of [[LN, kN], [LS, kS]] as [Line, number][]) for (let i = 1; i < k; i += fine ? 2 : 4) { // struts down to the roof
      const t = at(l, i, -0.3, zb + 1), f = at(l, i, -0.28, ROOF - 0.7), g = at(l, i, 2.6, ROOF - 0.7); bar(m.FR, f, [f[0], f[1], zb + 1], 0.2); if (fine) bar(m.FR, g, [lerp(t[0], g[0], 0.12), lerp(t[1], g[1], 0.12), zb - 0.1], 0.16)
    }
    const H = 5.9, LEN = 34.2, off = 0.9
    sign(m, (u, v, w) => { const g = aN + (off + LEN - u - 1.2) / (NR - IN), p = sn(g, 0.07 + w); return [p[0], p[1], 137.6 + v] }, H, fine)
    sign(m, (u, v, w) => { const g = aS + (off + u) / (SR - IN), p = ss(g, 0.07 + w); return [p[0], p[1], 137.6 + v] }, H, fine)
  }
  // ---- lattice mast ----
  {
    const c: P2 = [-23, 3.7], s = 0.75, z0 = ROOF - 0.9, z1 = 151.6
    if (fine) {
      const q = (i: number): P2 => [c[0] + s * [-1, 1, 1, -1][i % 4], c[1] + s * [-1, -1, 1, 1][i % 4]]
      for (let i = 0; i < 4; i++) { bar(m.FR, [...q(i), z0], [...q(i), z1], 0.2); for (let k = 0; k < 9; k++) { const y = z0 + ((z1 - z0) * k) / 9, e = z0 + ((z1 - z0) * (k + 1)) / 9; bar(m.FR, [...q(i + (k % 2)), y], [...q(i + 1 - (k % 2)), e], 0.12); bar(m.FR, [...q(i), e], [...q(i + 1), e], 0.12) } }
      prism(m.FR, rect(c, [1, 0], 1.1, 1.1), z1, z1 + 0.25, m.FR, true); prism(m.FR, rect(c, [1, 0], 0.55, 0.55), z1 + 0.25, z1 + 1.3)
      for (const [x, y] of [[-1, -1], [1, -1], [0, 1]]) bar(m.FR, [c[0] + x, c[1] + y, z1], [c[0] + x, c[1] + y, 154.3], 0.14)
      bar(m.FR, [...c, z1 + 1.2], [...c, 156], 0.2)
    } else { prism(m.FR, rect(c, [1, 0], 0.6, 0.6), z0, z1); prism(m.FR, rect(c, [1, 0], 1, 1), z1, z1 + 1.2, m.FR, true); prism(m.FR, rect(c, [1, 0], 0.2, 0.2), z1 + 1.2, 156) }
  }

  // ---- podium ----
  const S0: P2 = [-49, -2.5], S1: P2 = [33.6, -30.33], E1: P2 = [44.05, 19.45], N1: P2 = [-47.8, 23.25], DC: P2 = [-47.4, 11.05], DR = 11.9, FAS = 33.5, BASE = 17.7
  const LS = Math.hypot(S1[0] - S0[0], S1[1] - S0[1]), LE = Math.hypot(E1[0] - S1[0], E1[1] - S1[1]), LN = Math.hypot(N1[0] - E1[0], N1[1] - E1[1])
  const sx = (u: number) => lerp(S0[0], S1[0], u / LS), nx = (u: number) => lerp(E1[0], N1[0], u / LN)
  // the round head on the square
  const k = fine ? 15 : 10, dq = (g: number, w = 0): P2 => [DC[0] + (DR + w) * Math.cos(g), DC[1] + (DR + w) * Math.sin(g)], g0 = Math.PI * 0.545, g1 = Math.PI * 1.455
  const drum: Line = (() => { const t = Array.from({ length: k + 1 }, (_, i) => lerp(g0, g1, i / k)); return { p: t.map((g) => dq(g)), n: t.map((g) => [Math.cos(g), Math.sin(g)] as P2) } })()
  const d4 = (FAS - BASE) / 4
  storeyBase = 30; curtain(m, drum, BASE, 4, d4, 2, fine, { lit: 0.4, seed: 5, ends: true })
  const first = drum.p[0], last = drum.p[k], ret: [P2, P2][] = [[N1, first], [last, S0]]
  for (const [p, q] of ret) { PN.quad([...p, BASE], [...q, BASE], [...q, FAS], [...p, FAS]); GR.quad([...p, 0], [...q, 0], [...q, BASE], [...p, BASE]) }
  // granite below the glass: a low window row, a tall one, pale strips on the piers
  for (let i = 0; i < k; i++) {
    const p = drum.p[i], q = drum.p[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), pier = (i % 3) === 2
    if (fine) {
      const pane = i % 3 !== 2 ? [0.25, L - 0.25] : null
      wall(m, GR, p, q, 0, L, 0, 11.3, pane ? [{ u0: pane[0], u1: pane[1], z0: 2.6, z1: 9.9, nx: 2, nz: [5, 7.4] }] : [], true); wall(m, GR, p, q, 0, L, 11.3, BASE, pane ? [{ u0: pane[0], u1: pane[1], z0: 12.7, z1: 15.2, nx: 2, nz: [14.4] }] : [], true)
      if (pier) for (const [y0, y1] of [[1.4, 10.2], [12.5, 15.4]]) { const l = straight(p, q, 1); rail(m.ST, { p: [lerp2(p, q, 0.34), lerp2(p, q, 0.66)], n: l.n }, 0, 0.1, y0, y1) }
    } else { const h = i % 2 ? [] : [0]; wall(m, GR, p, q, 0, L, 0, 11.3, h.map(() => ({ u0: 0.4, u1: L - 0.4, z0: 2.6, z1: 9.9 })), false); wall(m, GR, p, q, 0, L, 11.3, BASE, h.map(() => ({ u0: 0.4, u1: L - 0.4, z0: 12.7, z1: 15.2 })), false) }
  }
  rail(m.FR, drum, 0, 0.4, BASE - 0.35, BASE + 0.15)
  // the two long fronts
  const front = (A: P2, Z: P2, L: number, ground: (u: number) => number, glass: [number, number][], bays: [number, number, number], skip: [number, number] | null) => {
    for (const [u0, u1] of glass) {
      const q = (u: number): P2 => lerp2(A, Z, u / L), l = straight(q(u0), q(u1), Math.round((u1 - u0) / (fine ? 4.2 : 6.5)))
      storeyBase += 4; curtain(m, l, BASE, 4, d4, 3, fine, { ends: true })
      const c2 = Array.from({ length: Math.floor((u1 - u0) / 4.2) }, (_, i) => u0 + ((i + 0.5) * (u1 - u0)) / Math.floor((u1 - u0) / 4.2)), sill = (u: number) => Math.max(ground(u - 1.3), ground(u + 1.3)) + 0.45
      wall(m, GR, A, Z, u0, u1, 0, 11.6, c2.filter((u) => sill(u) < 7.2).map((u) => ({ u0: u - 1.3, u1: u + 1.3, z0: sill(u), z1: 9, nx: 2, nz: [7.4 < sill(u) + 1 ? 8 : 7.4] })), fine)
      wall(m, GR, A, Z, u0, u1, 11.6, BASE, c2.filter((u) => sill(u) < 12.4).map((u) => ({ u0: u - 1.3, u1: u + 1.3, z0: 12.8, z1: 15.3, nx: 2, nz: [14.5] })), fine)
    }
    const [b0, b1, n] = bays, w = (b1 - b0) / n, c = Array.from({ length: n }, (_, i) => b0 + (i + 0.5) * w)
    const row = (part: Part, z0: number, z1: number, h: number, s: number, t: number, nx2: number, nz: number[]) => wall(m, part, A, Z, b0, b1, z0, z1, c.filter((u) => (ground(u - h) + 0.5 < s && ground(u + h) + 0.5 < s)).map((u) => ({ u0: u - h, u1: u + h, z0: s, z1: t, nx: nx2, nz })), fine)
    row(m.ST, 29.3, FAS, 1.95, 30.1, 32.6, 3, [31.8]); row(m.ST, 25.4, 29.3, 1.95, 26.2, 28.7, 3, [27.9]); row(m.ST, BASE, 25.4, 1.8, 18.6, 24.8, 3, [20.7, 22.7])
    for (const [x0, x1] of skip ? [[b0, skip[0]], [skip[1], b1]] : [[b0, b1]]) wall(m, GR, A, Z, x0, x1, 11.6, BASE, c.filter((u) => u - 2 > x0 && u + 2 < x1 && Math.max(ground(u - 2), ground(u + 2)) < 12.3).map((u) => ({ u0: u - 1.9, u1: u + 1.9, z0: 12.8, z1: 15.3, nx: 4, nz: [14.5] })), fine)
    // shopfronts: their sills step down with the street
    const holes: Hole[] = []
    for (const u of c) { const s = Math.max(ground(u - 2), ground(u + 2)) + 0.45; if (s < 7.2 && !(skip && u + 2.2 > skip[0] && u - 2.2 < skip[1])) holes.push({ u0: u - 2, u1: u + 2, z0: s, z1: 9, nx: 3, nz: [7.4 < s + 1 ? 8 : 7.4] }) }
    if (!skip) wall(m, GR, A, Z, b0, b1, 0, 11.6, holes, fine)
    else { wall(m, GR, A, Z, b0, skip[0], 0, 11.6, holes.filter((h) => h.u1 < skip[0]), fine); wall(m, GR, A, Z, skip[1], b1, 0, 11.6, holes.filter((h) => h.u0 > skip[1]), fine) }
    const q = (u: number) => lerp2(A, Z, u / L)
    if (fine) { const l = straight(q(b0), q(b1), 1); rail(m.ST, l, 0, 0.12, BASE - 0.3, BASE + 0.1); rail(GR, l, 0, 0.1, 29.05, 29.45) }
  }
  front(S0, S1, LS, (u) => groundS(sx(u)), [[0, 12.6], [75.2, LS]], [12.6, 75.2, 11], null)
  for (const [u0, u1] of [[0.3, 52]]) { const l = straight(lerp2(S0, S1, u0 / LS), lerp2(S0, S1, u1 / LS), 1); rail(PN, l, 0, 0.35, 9.6, 10.9) } // the long sign band, left blank
  const EN: [number, number] = [50.6, 60.2]
  front(E1, N1, LN, (u) => groundN(nx(u)), [[0, 8.4], [LN - 12.6, LN]], [8.4, LN - 12.6, 13], EN)
  { // main entrance on Mechnykova street: a tall glazed front, PARUS on a steel rail, revolving doors, a cable-hung glass canopy
    const D = unit(E1, N1), O: P2 = [D[1], -D[0]], q = (u: number, w: number, y: number): V3 => [E1[0] + D[0] * u + O[0] * w, E1[1] + D[1] * u + O[1] * w, y], fl2 = 4.6, [e0, e1] = EN, r = (u0: number, u1: number, w0: number, w1: number): P2[] => [q(u0, w0, 0), q(u0, w1, 0), q(u1, w1, 0), q(u1, w0, 0)].map((p): P2 => [p[0], p[1]])
    const e = fine ? -0.5 : 0, Q = (g: Part, u0: number, u1: number, y0: number, y1: number, w: number) => g.quad(q(u0, w, y0), q(u1, w, y0), q(u1, w, y1), q(u0, w, y1))
    Q(GR, e0, e1, 0, fl2, 0); Q(GR, e0, e1, 13.4, BASE, 0); Q(GR, e0, e0 + 0.6, fl2, 13.4, 0); Q(GR, e1 - 0.6, e1, fl2, 13.4, 0); Q(m.WN, e0 + 0.6, e1 - 0.6, fl2, 13.4, e)
    if (fine) {
      GR.quad(q(e0 + 0.6, 0, fl2), q(e1 - 0.6, 0, fl2), q(e1 - 0.6, e, fl2), q(e0 + 0.6, e, fl2))
      GR.quad(q(e0 + 0.6, 0, fl2), q(e0 + 0.6, e, fl2), q(e0 + 0.6, e, 13.4), q(e0 + 0.6, 0, 13.4)); GR.quad(q(e1 - 0.6, e, fl2), q(e1 - 0.6, 0, fl2), q(e1 - 0.6, 0, 13.4), q(e1 - 0.6, e, 13.4)); GR.quad(q(e0 + 0.6, e, 13.4), q(e1 - 0.6, e, 13.4), q(e1 - 0.6, 0, 13.4), q(e0 + 0.6, 0, 13.4))
      const l = straight([q(e0 + 0.6, 0, 0)[0], q(e0 + 0.6, 0, 0)[1]], [q(e1 - 0.6, 0, 0)[0], q(e1 - 0.6, 0, 0)[1]], 6)
      for (let i = 1; i < 6; i++) post(m.FR, l, i, 0.12, e, e + 0.15, fl2, 13.4); for (const y of [7.25, 9.2, 11.4]) rail(m.FR, l, e, e + 0.12, y - 0.05, y + 0.05, false, false)
      for (const u of [e0 + 3.3, e1 - 3.3]) { const o = Array.from({ length: 12 }, (_, i): P2 => { const t = (i * Math.PI) / 6, p = q(u + 1.25 * Math.cos(t), -0.1 + 1.25 * Math.sin(t) * 0.9, 0); return [p[0], p[1]] }); const R = ccw(o); prism(m.GL, R, fl2, fl2 + 2.3, null); prism(m.FR, R.map((p) => { const c0 = q(u, -0.1, 0); return [c0[0] + (p[0] - c0[0]) * 1.05, c0[1] + (p[1] - c0[1]) * 1.05] as P2 }), fl2 + 2.3, fl2 + 2.65, m.FR, true) }
      // PARUS in Ukrainian capitals on two rails
      for (const y of [9.75, 10.65]) bar(m.FR, q(e0 + 0.2, 0.9, y), q(e1 - 0.2, 0.9, y), 0.1); for (const u of [e0 + 0.3, e1 - 0.3]) prism(m.FR, ccw(r(u - 0.3, u + 0.3, 0, 1.05)), 9.6, 10.8, m.FR, true)
      const pen = new Pen(); let x = 0
      const put = (adv: number, ...paths: Pt[][]) => { for (const p of paths) pen.paths.push(p.map(([a1, b1]) => [a1 + x, b1] as Pt)); x += adv }
      put(1.05, [[0.1, 0], [0.1, 0.9], [0.75, 0.9], [0.75, 0]]); put(1.05, [[0.05, 0], [0.42, 0.93], [0.5, 0.93], [0.87, 0]], [[0.2, 0.28], [0.72, 0.28]])
      put(0.95, [[0.1, 0], [0.1, 0.9], [0.45, 0.9], [0.66, 0.8], [0.7, 0.65], [0.62, 0.5], [0.45, 0.42], [0.12, 0.42]]); put(1, [[0.02, 1], [0.45, 0.36]], [[0.85, 1], [0.3, 0]])
      put(0.9, [[0.78, 0.78], [0.6, 0.91], [0.4, 0.92], [0.18, 0.76], [0.1, 0.5], [0.18, 0.24], [0.4, 0.08], [0.6, 0.09], [0.78, 0.22]])
      const s = 1.12, mid = (e0 + e1) / 2 - (x * s) / 2
      strokes(PN, pen.paths, { width: 0.19, depth: 0.2, back: true, place: (a1, b1, w) => q(mid + a1 * s, 1 + w, 9.75 + b1 * s) })
    }
    // landing in front of the doors, steps down to the west
    prism(GR, ccw(r(e0 - 0.5, e1 + 0.5, 0, 3.6)), 0, fl2); const st = fine ? 5 : 2; for (let i = 1; i < st; i++) prism(GR, ccw(r(e1 + 0.5 + ((i - 1) * 1.6) / st, e1 + 0.5 + (i * 1.6) / st, 0, 3.6)), 0, fl2 - (i * 0.85) / st)
    // canopy
    const c0 = 43, c1 = 66, cz = 14
    prism(m.GL, ccw(r(c0, c1, 0.1, 7.5)), cz, cz + 0.12, m.GL, true); for (const w of [0.2, 7.4]) bar(m.FR, q(c0, w, cz + 0.32), q(c1, w, cz + 0.32), 0.24)
    const nb = fine ? 8 : 3
    for (let i = 0; i <= nb; i++) { const u = lerp(c0 + 0.1, c1 - 0.1, i / nb); bar(m.FR, q(u, 0, cz + 0.32), q(u, 7.5, cz + 0.32), fine ? 0.18 : 0.25); if (fine || i % 3 === 0) bar(m.FR, q(u, 7.2, cz + 0.32), q(u, 0, cz + 9), fine ? 0.1 : 0.16) }
    if (fine) for (let j = 1; j < 5; j++) bar(m.FR, q(c0, j * 1.5, cz + 0.32), q(c1, j * 1.5, cz + 0.32), 0.12)
  }
  { // east end: curtain wall over a plain base, a red-brown escape stair in front
    const q = (u: number): P2 => lerp2(S1, E1, u / LE); storeyBase = 60
    curtain(m, straight(S1, E1, fine ? 12 : 6), BASE, 4, d4, 3, fine, { ends: true }); wall(m, PN, S1, E1, 0, LE, 0, BASE, [], fine)
    const l = straight(q(0), q(LE), 1), u0 = 27, u1 = 34.5, f0 = 13.2, R = (i: number, w: number, y: number) => at(l, i / LE, w, y)
    rail(PN, straight(q(0.1), q(LE - 0.1), 1), 0, 0.28, BASE - 0.25, BASE + 0.15)
    for (let j = 0; j < 5; j++) { // flights and landings
      const y0 = j ? f0 + j * d4 : 12.8, y1 = f0 + (j + 1) * d4, left = j % 2 === 0, ua = left ? u0 : u1, ub = left ? u1 : u0, s = Math.sign(ub - ua), t = 0.3
      for (const w of fine ? [0.35, 1.5] : [0.9]) bar(m.RU, R(ua + s * 0.9, w, y0), R(ub - s * 0.9, w, y1), t)
      if (fine) for (let g = 1; g < 10; g++) { const u = lerp(ua + s * 0.9, ub - s * 0.9, g / 10), y = lerp(y0, y1, g / 10); bar(m.RU, R(u, 0.4, y), R(u, 1.45, y), 0.14) }
      if (fine) bar(m.RU, R(ua + s * 0.9, 1.5, y0 + 1.1), R(ub - s * 0.9, 1.5, y1 + 1.1), 0.08)
      const p = [R(ub - 1, 0, 0), R(ub - 1, 1.6, 0), R(ub + 1, 1.6, 0), R(ub + 1, 0, 0)].map((v): P2 => [v[0], v[1]]); prism(m.RU, ccw(p), y1 - 0.12, y1 + 0.08, m.RU, true)
    }
    for (const u of [u0 - 0.9, u1 + 0.9]) { const p = R(u, 1.5, 0); bar(m.RU, [p[0], p[1], 0], [p[0], p[1], BASE + 4 * d4 - 0.4], 0.2) }
  }
  // fascia, coping and deck
  const head: P2[] = [S0, S1, E1, N1, ...drum.p], rg = head.map((_, i): P2 => { const p = head[(i + head.length - 1) % head.length], q = head[i], s = head[(i + 1) % head.length], d0 = unit(p, q), d1 = unit(q, s), o0: P2 = [d0[1], -d0[0]], o1: P2 = [d1[1], -d1[0]], k2 = 1 + o0[0] * o1[0] + o0[1] * o1[1]; return k2 < 0.35 ? [(o0[0] + o1[0]) * 0.7, (o0[1] + o1[1]) * 0.7] : [(o0[0] + o1[0]) / k2, (o0[1] + o1[1]) / k2] })
  const H = (w: number, y: number) => head.map((p, i): V3 => [p[0] + rg[i][0] * w, p[1] + rg[i][1] * w, y])
  PN.loft([H(0, FAS), H(0.3, FAS), H(0.3, PAR), H(-0.3, PAR), H(-0.3, DECK)])
  { // tiled deck, its outline is not convex at the notches beside the head
    const r = H(-0.25, DECK), nH = r.length, hub: V3 = [-30, 8, DECK]; for (let i = 0; i < nH; i++) m.RF.tri(r[i], r[(i + 1) % nH], hub)
  }
  { // plant on the deck: the grey house by the shaft, chillers at the east end
    const r: P2[] = [[19.5, -25], [30.5, -28.7], [35.2, -6.6], [24.5, -3.4]]; prism(PN, r, DECK, 38.4, m.RF)
    for (const x of fine ? [0, 1, 2, 3, 4, 5] : [0]) { const c: P2 = fine ? [36.6 + x * 0.68, -4 + x * 3.3] : [38.2, 4.2]; prism(m.FR, rect(c, unit([35, -6], [39.2, 15]), fine ? 1.35 : 9.5, 1.1), DECK, 36.1) }
    if (fine) for (let i = 0; i < 5; i++) { const p = lerp2([22, -24], [32, -9], i / 4); bar(m.FR, [p[0] - 2, p[1] + 2, 38.9], [p[0] + 1, p[1], 38.9], 0.4) }
  }

  const mats: [Part, MaterialSpec][] = [
    [GL, { name: 'glass', color: 0x4f6a88, roughness: 0.25 }], [WN, { name: 'window', color: 0x7088a0, roughness: 0.3, panes: fine }], [PN, finish('parus-panel', fine ? 0xb9bdc0 : 0xbdbfbd, 0.7)], [GR, finish('parus-granite', fine ? 0x44484a : 0x3d4a58, 0.55)],
    [RED, finish('neon-sport-red', 0xd2403a, 0.6)], [BLU, finish('neon-life-blue', 0x2b4cb0, 0.6)], [FL, FLOODLIGHT],
  ]
  if (fine) mats.push([m.SP, { name: 'glass-2', color: 0x2e425a, roughness: 0.3 }], [m.FR, finish('parus-frame', 0x9ba5ad, 0.6)], [m.ST, finish('parus-stone', 0xaeafa5, 0.9)], [m.RF, finish('parus-deck', 0xada79b, 0.95)], [m.RU, finish('parus-stair-red', 0x8d5646, 0.85)])
  return mats.map(([part, material]) => ({ part, material }))
}
const lerp2 = (a: P2, b: P2, t: number): P2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]
/** The ring turned counter-clockwise. */
function ccw(r: P2[]): P2[] { let s = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; s += p[0] * q[1] - q[0] * p[1] }); return s < 0 ? [...r].reverse() : r }

if (import.meta.main) for (const fine of [false, true]) {
  const parts = model(fine).filter((p) => p.part.triangles), id = 'kyiv-parus', name = 'Parus Business Centre'
  const tris = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = tris(), size = writeGlb(name, parts).length
  const n = closeUp(parts, roomFor(before, fine ? 38000 : 6300, size, fine ? 1.43e6 : 243000)), glb = writeGlb(name, parts)
  writeFileSync(join(import.meta.dir, `../models/${id}${fine ? '.detail' : ''}.glb`), glb)
  console.log(`${id} ${fine ? 'detail' : 'low'}: ${before} + ${n} closing triangles, ${(size / 1000).toFixed(0)} -> ${(glb.length / 1000).toFixed(0)} KB, ${parts.length} materials`)
}
