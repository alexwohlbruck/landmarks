/**
 * Dortmunder U, Dortmund: the fermentation and storage tower of the Union
 * brewery (1926/27, Emil Moog), since 2010 the Zentrum für Kunst und
 * Kreativität (conversion: Gerber Architekten). Low and detail models.
 *
 * Frame: +y up, -z north, +x east, metres, turned 1.0 deg with the building
 * (bearing 1.0). The origin is the centroid of the OSM outline way/415553662,
 * 7.453134 E 51.515044 N. Heights below are above the street at the tower,
 * 90.52 m above sea level; G0 lifts them onto the map's ground (see Ground).
 *
 * Sources
 *  - OpenStreetMap, ODbL: outline way/415553662, parts way/698343161 to
 *    698343165, entrance way/415553661.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2 solids.
 *  - Wikimedia Commons photos:
 *  - U-Turm, Dortmund - panoramio.jpg — Sebastian “sebrem” B…, CC BY-SA 3.0 (south-west, 2010; camera solved: south front)
 *  - U-ja e Dortmundit.jpg — Dardanianwiki, CC BY-SA 4.0 (west and south, 2017; camera solved: west front)
 *  - U-Turm, Rückseite, Dortmund - panoramio.jpg — Sebastian “sebrem” B…, CC BY-SA 3.0 (east, 2010; camera solved: stair tower, east wing, foyer)
 *  - DO Dortmunder Union U.jpg — ZornigeAmeise2017, CC BY-SA 4.0 (the U and the crown, telephoto, 2019)
 *  - Dortmund U Turm von Reinoldi 8058 201709.jpg — Matthias Nonnenmacher, CC BY-SA 4.0 (east front, telephoto from the Reinoldikirche, 2017)
 *  - Dortmund - Dortmunder U.jpg — Fred Romero, CC BY 2.0 (east front, crown and stair tower)
 *  - Dortmunder U mit Animation.jpg — Dankersen, CC BY-SA 3.0 (south, 2010)
 *  - Union-Brauerei Dortmund.jpg — Dominik Wesche, CC BY-SA 3.0 (north-east, 2011: north side and roof)
 *  - Dortmunder U, Hbf.jpg — MOs810, CC BY 4.0 (north-east, 2025)
 *  - Dortmunder U, Germany (5681907774).jpg — yeowatzup, CC BY 2.0 (crown and U at night, 2011)
 *  - DEKT 2019.jpg — Ktiv, CC BY-SA 4.0 (at night, 2019)
 *  - Dortmunder U Autobahn.jpg — Daniel Grothe, CC BY 2.0 (at night, 2018)
 *  - Dortmunder U 01.10.2011.JPG — Rudko, CC0 (east side at night)
 *  - U Museumsnacht 2025 1.jpg — Itti, CC BY-SA 4.0 (the U and upper stage at night, 2025)
 *  - Dortmund-U39747.jpg — Rainer Halama, CC BY-SA 3.0 (south-west at night)
 *  - Goldenes-U-021.JPG — Mathias Bigge, CC BY-SA 3.0 (the U close up, 2007: its shape only)
 *  - Dortmunder U von hinten (2).jpg — Joehawkins, CC BY-SA 4.0 (west side, 2016)
 *  - Dortmund-U.jpg — Mdarge, CC BY-SA 3.0 (south-west, 2013)
 *  - Dortmunder "U" upon completion - panoramio.jpg — SV Zanshin, CC BY-SA 3.0 (east side, foyer)
 *  - DortmunderU20141.JPG — Eurext, CC BY-SA 4.0 (south-west, 2014)
 *  Looked at only, nothing taken from them (GFDL 1.2): photos by Mbdortmund.
 *
 * Measured
 *  - Plan of tower, wing, stair tower, foyer, bay and entrance: OSM and LoD2,
 *    checked on the orthophoto; saw-tooth roof lines: orthophoto.
 *  - Heights from the surface model: U 72.6, upper stage 57.0, crown 47.4,
 *    teeth 44.5, terrace 43.9, wing cornice 41.0, bay 15.6, foyer 6.2,
 *    entrance 5.3. OSM and Wikipedia give the building a round 70 m.
 *  - Windows, strips, string courses, crown openings: photos 162, 161 and 163
 *    with solved cameras (residuals mostly under 15 px, one of 26 px,
 *    in photos 1280 px wide).
 *  - The U: 5.6 m wide, 10.6 m high, scaled from the telephotos. Published:
 *    "nine metres high"; the photos and the surface model do not fit that.
 *
 * Estimated
 *  - North side: photo 165 shows its upper part only (two strips, a group of
 *    three windows, a tall dark panel). How far the panel and the strips run
 *    down is a guess, and so is the plain wall below the string course.
 *  - The number of screen openings in the crown's north side (10), the bars
 *    that hold the four U, the depth of reliefs and reveals, and the foot of
 *    the tower's east wall, which an office block hides.
 *
 * Simplified: brick and the red render of the lower third share a colour
 * (split by the string course; only the brick has courses), and the
 * brown metal of the hipped roofs shares the dark metal of the teeth. The
 * terrace's glass balustrade is drawn as its rails. No banners or lettering.
 *
 * Night: the U glows white (47, 127, 128, 155, 29; yellowish only in the dark
 * exposure 141) and the film screens ("Fliegende Bilder", Adolf Winkelmann)
 * are lit; the brick is dark, so no floodlight. The screens change all day:
 * plain window colour by day, a glow by night, no picture baked in. Of the
 * wall windows only those lit in photos 127 and 29 glow: the top row of the
 * tower's east wall, the stair slot, the lowest row of the south wall. The
 * others are dark panes. That the glass halls, the black box and the roof
 * teeth glow is assumed.
 *
 * Ground: the map's terrain under the building is flat to about half a metre;
 * walls run plain down to y = 0. A real terrace 2 m above the street covers
 * the foot of the entrance's western end. The underground car park
 * (way/713428033) and the office block to the south-east are not part of it.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { writeFileSync } from 'node:fs'

type XY = [number, number]
/** `lit`: a wall window that night photos show lit; the others are dark panes. */
type Rect = { s0: number; s1: number; z0: number; z1: number; lit?: boolean }

// ===== Heights (metres above the street at the tower) =======================
const G0 = 0.2 // the street on the map terrain, above y = 0 (see Ground)
const STR = { z0: 19.0, z1: 19.6 } // string course round the tower and the wing's west side
const STR_E = { z0: 12.7, z1: 13.25 } // the same on the wing's east and north sides
const LIP = 36.95 // top of the brick, underside of the crown's lip
const CROWN = { z0: 37.35, top: 47.4, open: [[38.85, 46.3]] as XY[], trough: 44.8 }
const UPPER = { z0: 48.6, top: 57.0, open: [[50.25, 52.45], [53.55, 55.95]] as XY[], trough: 54.2 }
const ROOF_UP = 49.35 // where the hipped roof meets the upper stage
const PED_TOP = 60.1
const U = { top: 72.6, bottom: 62.0, half: 2.8, inner: 0.95, front: 3.6, back: 2.84 }
const TERRACE = 43.9
const WING = { b0: 38.0, b1: 38.6, c0: 39.5, c1: 40.2, top: 41.0, ridge: 44.5 }

// ===== Plan (x along the south front, y along the east front) ===============
const SW: XY = [-10.7, -30.3], SE: XY = [19.9, -30.3], NE: XY = [19.8, -1.2], NW: XY = [-19.5, -1.3]
const P1: XY = [19.8, 0.85], P2: XY = [22.4, 1.6], P3: XY = [20.4, 8.9], P4: XY = [13.7, 6.9] // stair tower
const WD: XY = [6.9, 29.3], WC: XY = [-25.4, 22.9], WB: XY = [-24.5, 13.8] // wing
const UC: XY = [4.45, -15.5] // centre of the upper stage and the U

// ===== Kit ==================================================================
const sub = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const unit = (v: XY): XY => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l] }

/** A wall plane from a to b with the building on its left; s along it, d outwards. */
type Face = { a: XY; t: XY; n: XY; L: number; P: (s: number, z: number, d: number) => V3 }
function face(a: XY, b: XY): Face {
  const t = unit(sub(b, a)), n: XY = [t[1], -t[0]]
  return { a, t, n, L: Math.hypot(b[0] - a[0], b[1] - a[1]), P: (s, z, d) => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d, z] }
}
/** The line a-b moved out by d, met with the line b-c moved out by e. */
function mitre(a: XY, b: XY, c: XY, d: number, e = d): XY {
  const f = face(a, b), g = face(b, c)
  const p: XY = [b[0] + f.n[0] * d, b[1] + f.n[1] * d], q: XY = [b[0] + g.n[0] * e, b[1] + g.n[1] * e]
  const k = f.t[0] * g.t[1] - f.t[1] * g.t[0]
  if (Math.abs(k) < 1e-3) return p
  const w = sub(q, p), s = (w[0] * g.t[1] - w[1] * g.t[0]) / k
  return [p[0] + f.t[0] * s, p[1] + f.t[1] * s]
}
/** A closed outline moved out by d. */
const grow = (p: XY[], d: number): XY[] => p.map((b, i) => mitre(p[(i + p.length - 1) % p.length], b, p[(i + 1) % p.length], d))
const at = (p: XY, z: number): V3 => [p[0], p[1], z]

/** A flat polygon (convex, or star-shaped from its first corner), turned to face n. */
function poly(part: Part, pts: V3[], n: V3) {
  const q = pts.slice()
  let g: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) {
    const u = [0, 1, 2].map((k) => q[i][k] - q[0][k]), v = [0, 1, 2].map((k) => q[i + 1][k] - q[0][k])
    g = [g[0] + u[1] * v[2] - u[2] * v[1], g[1] + u[2] * v[0] - u[0] * v[2], g[2] + u[0] * v[1] - u[1] * v[0]]
  }
  if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0) q.reverse()
  for (let i = 1; i + 1 < q.length; i++) part.tri(q[0], q[i], q[i + 1])
}
/**
 * A box on a face. `skip` leaves sides out: l r (ends), t b (top, bottom),
 * k (the back, left out unless asked for with K), f (front).
 */
function box(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  const { P, t, n } = F, no = (c: string) => skip.includes(c)
  const N: V3 = [n[0], n[1], 0], T: V3 = [t[0], t[1], 0], M: V3 = [-t[0], -t[1], 0]
  if (!no('f')) poly(part, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], N)
  if (no('K')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], [-n[0], -n[1], 0])
  if (!no('l')) poly(part, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], M)
  if (!no('r')) poly(part, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], T)
  if (!no('t')) poly(part, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], [0, 0, 1])
  if (!no('b')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
}
/** A flat panel on a face. */
const panel = (part: Part, F: Face, r: Rect, d: number) =>
  poly(part, [F.P(r.s0, r.z0, d), F.P(r.s1, r.z0, d), F.P(r.s1, r.z1, d), F.P(r.s0, r.z1, d)], [F.n[0], F.n[1], 0])
/** A wall s0..s1, z0..z1 at depth d with rectangular openings, as a full grid (no T-joints). */
function wall(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, holes: Rect[], d = 0) {
  const cuts = (v: number[]) => [...new Set(v.map((x) => Math.round(x * 1e4) / 1e4))].sort((a, b) => a - b)
  const ss = cuts([s0, s1, ...holes.flatMap((h) => [h.s0, h.s1])]), zs = cuts([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])])
  for (let i = 0; i + 1 < ss.length; i++) for (let j = 0; j + 1 < zs.length; j++) {
    const s = (ss[i] + ss[i + 1]) / 2, z = (zs[j] + zs[j + 1]) / 2
    if (holes.some((h) => s > h.s0 && s < h.s1 && z > h.z0 && z < h.z1)) continue
    panel(part, F, { s0: ss[i], s1: ss[i + 1], z0: zs[j], z1: zs[j + 1] }, d)
  }
}
/** The four reveals of an opening, from depth d0 (inner) out to d1. */
function reveal(part: Part, F: Face, r: Rect, d0: number, d1: number) {
  const { P, t } = F
  poly(part, [P(r.s0, r.z0, d0), P(r.s0, r.z0, d1), P(r.s0, r.z1, d1), P(r.s0, r.z1, d0)], [t[0], t[1], 0])
  poly(part, [P(r.s1, r.z0, d0), P(r.s1, r.z0, d1), P(r.s1, r.z1, d1), P(r.s1, r.z1, d0)], [-t[0], -t[1], 0])
  poly(part, [P(r.s0, r.z0, d0), P(r.s1, r.z0, d0), P(r.s1, r.z0, d1), P(r.s0, r.z0, d1)], [0, 0, 1])
  poly(part, [P(r.s0, r.z1, d0), P(r.s1, r.z1, d0), P(r.s1, r.z1, d1), P(r.s0, r.z1, d1)], [0, 0, -1])
}
/**
 * A band along a wall line, z0..z1, from depth d0 out to d1, mitred at the
 * corners. Open paths may name the wall they run into at either end (its far
 * corner, and how far out it stands) and get end caps. `skip`: t b as in box.
 */
function band(part: Part, path: XY[], z0: number, z1: number, d0: number, d1: number, o: { closed?: boolean; prev?: XY; next?: XY; e0?: number; e1?: number; skip?: string } = {}) {
  const n = path.length, skip = o.skip ?? ''
  const pt = (i: number, d: number): XY => {
    const b = path[i], a = i > 0 ? path[i - 1] : o.closed ? path[n - 1] : o.prev, c = i < n - 1 ? path[i + 1] : o.closed ? path[0] : o.next
    if (a && c) {
      if (i === 0 && !o.closed) return mitre(a, b, c, o.e0 ?? 0, d)
      if (i === n - 1 && !o.closed) return mitre(a, b, c, d, o.e1 ?? 0)
      return mitre(a, b, c, d)
    }
    const f = a ? face(a, b) : face(b, c as XY)
    return [b[0] + f.n[0] * d, b[1] + f.n[1] * d]
  }
  const m = o.closed ? n : n - 1
  for (let i = 0; i < m; i++) {
    const j = (i + 1) % n, F = face(path[i], path[j])
    const i0 = pt(i, d0), i1 = pt(j, d0), o0 = pt(i, d1), o1 = pt(j, d1)
    poly(part, [at(o0, z0), at(o1, z0), at(o1, z1), at(o0, z1)], [F.n[0], F.n[1], 0])
    if (!skip.includes('t')) poly(part, [at(i0, z1), at(i1, z1), at(o1, z1), at(o0, z1)], [0, 0, 1])
    if (!skip.includes('b')) poly(part, [at(i0, z0), at(i1, z0), at(o1, z0), at(o0, z0)], [0, 0, -1])
    if (!o.closed && i === 0) poly(part, [at(i0, z0), at(o0, z0), at(o0, z1), at(i0, z1)], [-F.t[0], -F.t[1], 0])
    // where an end runs on past the wall it meets, its back shows
    if (!o.closed && i === 0 && o.prev && (o.e0 ?? 0) > 0) { const k = mitre(o.prev, path[0], path[1], -0.05, d0); poly(part, [at(i0, z0), at(k, z0), at(k, z1), at(i0, z1)], [-F.n[0], -F.n[1], 0]) }
    if (!o.closed && i === m - 1 && o.next && (o.e1 ?? 0) > 0) { const k = mitre(path[n - 2], path[n - 1], o.next, d0, -0.05); poly(part, [at(i1, z0), at(k, z0), at(k, z1), at(i1, z1)], [-F.n[0], -F.n[1], 0]) }
    if (!o.closed && i === m - 1) poly(part, [at(i1, z0), at(o1, z0), at(o1, z1), at(i1, z1)], [F.t[0], F.t[1], 0])
  }
}
/** An upright prism over a convex outline; the top may differ in height per corner. */
function prism(part: Part, p: XY[], z0: number | number[], z1: number | number[], o: { skip?: number[]; top?: Part; noTop?: boolean; bottom?: boolean } = {}) {
  const lo = (i: number) => (typeof z0 === 'number' ? z0 : z0[i]), hi = (i: number) => (typeof z1 === 'number' ? z1 : z1[i])
  p.forEach((a, i) => {
    if (o.skip?.includes(i)) return
    const j = (i + 1) % p.length, F = face(a, p[j])
    poly(part, [at(a, lo(i)), at(p[j], lo(j)), at(p[j], hi(j)), at(a, hi(i))], [F.n[0], F.n[1], 0])
  })
  if (!o.noTop) poly(o.top ?? part, p.map((q, i) => at(q, hi(i))), [0, 0, 1])
  if (o.bottom) poly(part, p.map((q, i) => at(q, lo(i))), [0, 0, -1])
}
/** A square bar between two points. */
function bar(part: Part, a: V3, b: V3, w: number) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), f = d.map((v) => v / l)
  let u = Math.abs(f[2]) > 0.95 ? [1, 0, 0] : [-f[1], f[0], 0]
  const ul = Math.hypot(u[0], u[1], u[2]); u = u.map((v) => v / ul)
  const v = [f[1] * u[2] - f[2] * u[1], f[2] * u[0] - f[0] * u[2], f[0] * u[1] - f[1] * u[0]]
  const c = (p: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => p[k] + (u[k] * i + v[k] * j) * w / 2) as V3
  const q: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  q.forEach((m, i) => {
    const n = q[(i + 1) % 4], o = [(m[0] + n[0]) / 2, (m[1] + n[1]) / 2]
    poly(part, [c(a, m[0], m[1]), c(a, n[0], n[1]), c(b, n[0], n[1]), c(b, m[0], m[1])], [0, 1, 2].map((k) => u[k] * o[0] + v[k] * o[1]) as V3)
  })
  poly(part, q.map((m) => c(a, m[0], m[1])), f.map((x) => -x) as V3)
  poly(part, q.map((m) => c(b, m[0], m[1])), f as V3)
}

// ===== The model ============================================================
export function build(detail: boolean) {
  const brick = new Part(), conc = new Part(), dark = new Part(), gold = new Part(), neon = new Part(), win = new Part()

  // ----- facade pieces --------------------------------------------------------
  /** A dark sash round a pane, and its bars (detail). */
  function sash(F: Face, r: Rect, d: number, w = 0.09, v = 0, h: number[] = []) {
    const o = d + 0.07
    box(dark, F, r.s0, r.s0 + w, r.z0, r.z1, d, o, 'ltb'); box(dark, F, r.s1 - w, r.s1, r.z0, r.z1, d, o, 'rtb')
    box(dark, F, r.s0 + w, r.s1 - w, r.z0, r.z0 + w, d, o, 'lrb'); box(dark, F, r.s0 + w, r.s1 - w, r.z1 - w, r.z1, d, o, 'lrt')
    for (let i = 1; i <= v; i++) { const s = r.s0 + ((r.s1 - r.s0) * i) / (v + 1); box(dark, F, s - w / 2, s + w / 2, r.z0 + w, r.z1 - w, d, o, 'tb') }
    for (const z of h) box(dark, F, r.s0 + w, r.s1 - w, z - w / 2, z + w / 2, d, o - 0.01, 'lr')
  }
  /** A casing round a window that sits on the wall instead of in it (detail). */
  function casing(F: Face, r: Rect) {
    const w = 0.1, d = 0.17
    box(dark, F, r.s0 - w, r.s0, r.z0 - w, r.z1 + w, 0, d); box(dark, F, r.s1, r.s1 + w, r.z0 - w, r.z1 + w, 0, d)
    box(dark, F, r.s0, r.s1, r.z0 - w, r.z0, 0, d, 'lr'); box(dark, F, r.s0, r.s1, r.z1, r.z1 + w, 0, d, 'lr')
  }
  const pane = (F: Face, p: Rect, d: number) => panel(p.lit ? win : dark, F, p, d)
  type Frame = Rect & { panes: Rect[] }
  /**
   * A brick or rendered wall with its windows. Frames are pale concrete
   * surrounds holding one or more panes; `plain` panes sit in the bare wall.
   * Detail: real openings with reveals; low: panels on the wall.
   */
  function facade(F: Face, z0: number, z1: number, frames: Frame[], plain: Rect[], d = 0, s0 = 0, s1 = F.L) {
    if (!detail) {
      panel(brick, F, { s0, s1, z0, z1 }, d)
      for (const f of frames) {
        box(conc, F, f.s0, f.s1, f.z0, f.z1, d, d + 0.1)
        for (const p of f.panes) pane(F, p, d + 0.16)
      }
      for (const p of plain) pane(F, p, d + 0.06)
      return
    }
    const RE = 0.3
    wall(brick, F, s0, s1, z0, z1, [...frames.flatMap((f) => f.panes), ...plain], d)
    for (const f of frames) {
      wall(conc, F, f.s0, f.s1, f.z0, f.z1, f.panes, d + 0.08)
      const { P, t } = F
      const e = (a: V3, b: V3, c: V3, g: V3, n: V3) => poly(conc, [a, b, c, g], n)
      e(P(f.s0, f.z0, d), P(f.s0, f.z0, d + 0.08), P(f.s0, f.z1, d + 0.08), P(f.s0, f.z1, d), [-t[0], -t[1], 0])
      e(P(f.s1, f.z0, d), P(f.s1, f.z0, d + 0.08), P(f.s1, f.z1, d + 0.08), P(f.s1, f.z1, d), [t[0], t[1], 0])
      e(P(f.s0, f.z1, d), P(f.s1, f.z1, d), P(f.s1, f.z1, d + 0.08), P(f.s0, f.z1, d + 0.08), [0, 0, 1])
      e(P(f.s0, f.z0, d), P(f.s1, f.z0, d), P(f.s1, f.z0, d + 0.08), P(f.s0, f.z0, d + 0.08), [0, 0, -1])
      for (const p of f.panes) { reveal(conc, F, p, d - RE, d + 0.08); pane(F, p, d - RE); if (p.lit) sash(F, p, d - RE) }
    }
    for (const p of plain) { reveal(brick, F, p, d - RE, d); pane(F, p, d - RE); if (p.lit) sash(F, p, d - RE) }
  }
  /** The old shaft's coursed brick (detail): raised courses between the windows. */
  function courses(F: Face, z0: number, z1: number, avoid: Rect[], s0 = 0, s1 = F.L) {
    if (!detail) return
    const n = Math.round((z1 - z0) / 0.92), p = (z1 - z0) / n
    for (let i = 0; i < n; i++) {
      const a = z0 + i * p + 0.14, b = a + p - 0.28
      let runs: XY[] = [[s0, s1]]
      for (const r of avoid) if (r.z0 < b + 0.02 && r.z1 > a - 0.02)
        runs = runs.flatMap(([u, v]): XY[] => (r.s1 <= u || r.s0 >= v ? [[u, v]] : ([[u, r.s0], [r.s1, v]] as XY[]).filter(([k, l]) => l - k > 0.05)))
      for (const [u, v] of runs) box(brick, F, u, v, a, b, 0, 0.05, (u === s0 ? 'l' : '') + (v === s1 ? 'r' : ''))
    }
  }
  /** One square framed window centred at s. */
  const framed = (s: number, z0: number, z1: number, w = 1.9): Frame =>
    ({ s0: s - w / 2, s1: s + w / 2, z0, z1, panes: [{ s0: s - 0.55, s1: s + 0.55, z0: z0 + 0.42, z1: z1 - 0.42 }] })
  /** A tall pale strip with windows at the given heights. */
  const strip = (s: number, w: number, z0: number, z1: number, wz: XY[]): Frame =>
    ({ s0: s - w / 2, s1: s + w / 2, z0, z1, panes: wz.map(([a, b]) => ({ s0: s - 0.5, s1: s + 0.5, z0: a, z1: b })) })

  // ----- crown stages -----------------------------------------------------------
  /**
   * A concrete screen storey: a closed frame with `bays[i]` openings on side
   * i in rows, the film screens set deep in them, nested raised frames, a
   * parapet with its inner face down to `trough`.
   */
  function crown(p: XY[], bays: number[], o: { z0: number; top: number; open: XY[]; trough: number }, ow: number, margin: number) {
    const g = 0.32, DEEP = 0.4, TH = 1.0
    const q = grow(p, -g), inner = grow(p, -TH)
    const zt = o.open[o.open.length - 1][1], top0 = zt + 0.5, bot1 = o.open[0][0] - 0.5
    p.forEach((a, i) => {
      const j = (i + 1) % p.length, F = face(a, p[j]), G = face(q[i], q[j])
      const sh = (q[i][0] - a[0]) * F.t[0] + (q[i][1] - a[1]) * F.t[1]
      const n = bays[i], pitch = (F.L - 2 * margin) / n
      const holes: Rect[] = []
      for (let k = 0; k < n; k++) { const c = margin + (k + 0.5) * pitch - sh; for (const [z0, z1] of o.open) holes.push({ s0: c - ow / 2, s1: c + ow / 2, z0, z1 }) }
      wall(conc, G, 0, G.L, bot1, top0, holes)
      for (const h of holes) {
        reveal(conc, G, h, -DEEP, 0)
        panel(win, G, h, -DEEP)
        if (detail) {
          sash(G, h, -DEEP, 0.1, h.z1 - h.z0 > 4 ? 1 : 0, h.z1 - h.z0 > 4 ? [h.z0 + 4.35] : [])
          // the bay's raised frame, stepping down in two rings
          const ring = (r0: number, r1: number, d: number) => {
            const o0 = { s0: h.s0 - r1, s1: h.s1 + r1, z0: h.z0 - r1, z1: h.z1 + r1 }, i0 = { s0: h.s0 - r0, s1: h.s1 + r0, z0: h.z0 - r0, z1: h.z1 + r0 }
            box(conc, G, o0.s0, i0.s0, o0.z0, o0.z1, 0, d); box(conc, G, i0.s1, o0.s1, o0.z0, o0.z1, 0, d)
            box(conc, G, i0.s0, i0.s1, o0.z0, i0.z0, 0, d, 'lr'); box(conc, G, i0.s0, i0.s1, i0.z1, o0.z1, 0, d, 'lr')
          }
          ring(0.17, 0.34, g); ring(0, 0.17, g * 0.45)
        }
      }
      // corner posts and the ribs between bays
      const w = detail ? 0.24 : 0.5, e = Math.max(detail ? 0.34 : 0.5, sh + 0.03)
      const e1 = Math.max(detail ? 0.34 : 0.5, F.L - sh - G.L + 0.03) // the sharp corner needs a wider post
      box(conc, F, 0, e, bot1, top0, -g, 0, 'ltb'); box(conc, F, F.L - e1, F.L, bot1, top0, -g, 0, 'rtb')
      for (let k = 1; k < n; k++) { const s = margin + k * pitch; box(conc, F, s - w / 2, s + w / 2, bot1, top0, -g, 0, 'tb') }
      if (o.open.length > 1) {
        const zm = (o.open[0][1] + o.open[1][0]) / 2, h = detail ? 0.1 : 0.2
        for (let k = 0; k < n; k++) {
          const u = k ? margin + k * pitch + w / 2 : e, v = k < n - 1 ? margin + (k + 1) * pitch - w / 2 : F.L - e1
          box(conc, F, u, v, zm - h, zm + h, -g, 0, 'lr')
        }
      }
      // inner face of the parapet
      const I = face(inner[j], inner[i])
      panel(conc, I, { s0: 0, s1: I.L, z0: o.trough - 0.3, z1: o.top }, 0)
      if (detail) for (let k = 0; k < n; k++) { // the open upper half of each bay, seen from behind
        const c = I.L - (margin + (k + 0.5) * pitch - ((inner[i][0] - a[0]) * F.t[0] + (inner[i][1] - a[1]) * F.t[1]))
        panel(dark, I, { s0: c - ow / 2, s1: c + ow / 2, z0: o.trough + 0.25, z1: zt }, 0.06)
      }
      poly(conc, [at(a, o.top), at(p[j], o.top), at(inner[j], o.top), at(inner[i], o.top)], [0, 0, 1])
    })
    band(conc, p, o.z0, bot1, -g, 0, { closed: true })
    band(conc, p, top0, o.top, -g, 0, { closed: true, skip: 't' })
    if (detail) band(conc, p, o.top - 0.32, o.top - 0.08, 0, 0.07, { closed: true })
    return inner
  }

  // ===== Tower ==================================================================
  const T = [SW, SE, NE, NW]
  const S = face(SW, SE), E = face(SE, NE), W = face(NW, SW)
  // South: five by three framed windows, a tall strip with five windows
  const sx = [6.3, 10.25, 14.15, 18.0, 21.8]
  const rowsS: XY[] = [[23.0, 25.15], [29.5, 31.65], [33.1, 35.25]]
  const fS = [...sx.flatMap((s) => rowsS.map(([a, b]) => framed(s, a, b))),
    strip(25.75, 1.7, STR.z1, 35.25, [[33.7, 34.95], [30.55, 31.8], [27.4, 28.65], [23.7, 24.95], [20.4, 21.65]])]
  facade(S, STR.z1, LIP, fS, [])
  courses(S, STR.z1, LIP - 0.2, fS)
  // West: four by three
  const wx = [22.3, 17.3, 12.2, 7.2].map((s) => W.L - s)
  const fW = wx.flatMap((s) => rowsS.map(([a, b]) => framed(s, a, b)))
  facade(W, STR.z1, LIP, fW, [])
  courses(W, STR.z1, LIP - 0.2, fW)
  // East: pale panels of three windows, three by three
  const fE: Frame[] = [6.65, 14.6, 22.6].flatMap((s) => ([[20.9, 23.1], [27.2, 29.4], [33.0, 35.25]] as XY[]).map(([a, b]): Frame =>
    ({ s0: s - 3.1, s1: s + 3.1, z0: a, z1: b, panes: [-2.2, 0, 2.2].map((k) => ({ s0: s + k - 0.5, s1: s + k + 0.5, z0: a + 0.42, z1: b - 0.42, lit: a > 32 })) })))
  facade(E, STR.z1, LIP, fE, [])
  courses(E, STR.z1, LIP - 0.2, fE)

  // The rendered base, standing out under its string course
  const OUT = 0.3
  const base = (a: XY, b: XY, prev: XY, next: XY, top: number, plain: Rect[], ePrev = OUT, eNext = OUT) => {
    const p = mitre(prev, a, b, ePrev, OUT), q = mitre(a, b, next, OUT, eNext), F = face(p, q)
    const sh = (p[0] - a[0]) * F.t[0] + (p[1] - a[1]) * F.t[1]
    facade(F, 0, top, [], plain.map((r) => ({ ...r, s0: r.s0 - sh, s1: r.s1 - sh })))
  }
  const sq = (s: number, z0: number, z1: number, w = 1.85): Rect => ({ s0: s - w / 2, s1: s + w / 2, z0, z1 })
  const zW: XY[] = [[8.0, 9.8], [12.1, 13.9], [16.3, 18.1]]
  base(SW, SE, NW, NE, STR.z0, sx.flatMap((s) => [{ ...sq(s + 0.1, 8.0, 10.0), lit: true }, sq(s + 0.1, 12.5, 14.5)]))
  base(SE, NE, SW, [NE[0] - 0.1, NE[1] + 29.1], STR.z0, [])
  base(NW, SW, WB, SE, STR.z0, zW.map(([a, b]) => sq(W.L - 22.2, a, b)))
  { // close the base's north end beside the stair tower
    const q = mitre(SE, NE, [NE[0] - 0.1, NE[1] + 29.1], OUT), F = face(q, [q[0] - 1, q[1]])
    panel(brick, F, { s0: 0, s1: 0.4, z0: 0, z1: STR.z0 }, 0)
  }
  const pathW = [WC, WB, NW, SW, SE, NE]
  band(conc, pathW, STR.z0, STR.z1, -0.05, OUT + 0.1, { prev: WD, e0: OUT + 0.1 })
  band(conc, [SE, NE], 16.9, 17.35, 0.2, OUT + 0.1, { prev: SW, e0: OUT + 0.1 })
  if (detail) { // the service door in the south wall
    const F = face(SW, SE)
    box(dark, F, 23.5, 24.9, 0, G0 + 2.3, OUT, OUT + 0.08, 'b')
  }

  // The crown: its lip, the screen storey, the hipped roof behind it
  band(conc, T, LIP, CROWN.z0, -0.1, 0.45, { closed: true })
  if (detail) band(conc, T, CROWN.z0, CROWN.z0 + 0.3, 0, 0.2, { closed: true })
  const inner = crown(T, [8, 8, 10, 8], CROWN, 2.42, 0.42)
  const sqr = (h: number): XY[] => [[UC[0] - h, UC[1] - h], [UC[0] + h, UC[1] - h], [UC[0] + h, UC[1] + h], [UC[0] - h, UC[1] + h]]
  const HU = 7.05
  /** A hipped roof between two outlines, with standing seams in detail. */
  function skirt(lo: XY[], zl: number, hi: XY[], zh: number, seam: number) {
    lo.forEach((a, i) => {
      const j = (i + 1) % 4, n: V3 = [face(a, lo[j]).n[0], face(a, lo[j]).n[1], 1]
      poly(dark, [at(a, zl), at(lo[j], zl), at(hi[j], zh), at(hi[i], zh)], n)
      if (!detail) return
      const mixP = (u: XY, v: XY, k: number): XY => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k]
      const L = Math.hypot(...sub(lo[j], a)), m = Math.round(L / seam)
      for (let k = 1; k < m; k++) bar(dark, at(mixP(a, lo[j], k / m), zl + 0.02), at(mixP(hi[i], hi[j], k / m), zh + 0.02), 0.12)
      bar(dark, at(a, zl), at(hi[i], zh), 0.24)
    })
  }
  skirt(inner, CROWN.trough, sqr(HU - 0.4), ROOF_UP + 0.25, 1.3)

  // Upper stage: four by two screens on every side
  const innerU = crown(sqr(HU), [4, 4, 4, 4], UPPER, 2.2, 0.45)
  skirt(innerU, UPPER.trough, sqr(3.7), 56.1, 1.3)

  // The pedestal under the U, with its stepped cornice
  const ped = sqr(3.8)
  prism(conc, ped, 55, PED_TOP - 0.05, { noTop: true })
  ped.forEach((a, i) => {
    const F = face(a, ped[(i + 1) % 4])
    if (detail) for (const s of [1.95, 5.65]) { const r: Rect = { s0: s - 1.05, s1: s + 1.05, z0: 56.6, z1: 57.75 }; panel(win, F, r, 0.06); sash(F, r, 0.06, 0.09, 1); casing(F, r) }
  })
  band(conc, ped, 58.45, 58.85, -0.05, 0.2, { closed: true })
  band(conc, ped, 59.05, 59.45, -0.05, 0.28, { closed: true })
  prism(conc, sqr(3.9), 59.45, PED_TOP)

  // ===== The U: four golden letters round a dark mast ===========================
  const ARC = detail ? 20 : 12
  /** The letter's outline inset by k: outer edge left-top to right-top, inner edge likewise; same count. */
  const letter = (k: number) => {
    const ro = U.half - k, ri = U.inner + k, zc = U.bottom + U.half, zt = U.top - k
    const out: XY[] = [[-ro, zt]], inn: XY[] = [[-ri, zt]]
    for (let i = 0; i <= ARC; i++) {
      const a = Math.PI + (Math.PI * i) / ARC, c = Math.cos(a), s = Math.sin(a)
      out.push([ro * c, zc + ro * s]); inn.push([ri * c, zc + ri * s])
    }
    out.push([ro, zt]); inn.push([ri, zt])
    return { out, inn }
  }
  const smooth = (i: number, z: number) => i >= 1 && i <= ARC + 1 && z < U.bottom + U.half + 0.01
  for (let side = 0; side < 4; side++) {
    const c = [1, 0, -1, 0][side], s = [0, 1, 0, -1][side] // front normal direction
    const nrm: XY = [c, s], tan: XY = [-s, c]
    const Pu = (u: number, z: number, d: number): V3 => [UC[0] + nrm[0] * d + tan[0] * u, UC[1] + nrm[1] * d + tan[1] * u, z]
    const N3: V3 = [nrm[0], nrm[1], 0], B3: V3 = [-nrm[0], -nrm[1], 0]
    const { out, inn } = letter(0)
    const zc = U.bottom + U.half
    for (let i = 0; i + 1 < out.length; i++) {
      // front rim and dark back
      poly(gold, [Pu(...out[i], U.front), Pu(...out[i + 1], U.front), Pu(...inn[i + 1], U.front), Pu(...inn[i], U.front)], N3)
      poly(dark, [Pu(...out[i], U.back), Pu(...out[i + 1], U.back), Pu(...inn[i + 1], U.back), Pu(...inn[i], U.back)], B3)
      // golden returns, smooth round the bowl
      for (const [line, sg] of [[out, 1], [inn, -1]] as [XY[], number][]) {
        const a = line[i], b = line[i + 1]
        const nn = (p: XY, k: number): V3 => {
          let u = p[0], w = p[1] - zc
          if (!smooth(k, p[1])) w = 0
          const l = Math.hypot(u, w) || 1
          u = (u / l) * sg; w = (w / l) * sg
          return [tan[0] * u, tan[1] * u, w]
        }
        const na = nn(a, i), nb = nn(b, i + 1), A = Pu(...a, U.back), B = Pu(...b, U.back), C = Pu(...b, U.front), D = Pu(...a, U.front)
        gold.tri(A, B, C, undefined, undefined, undefined, [na, nb, nb])
        gold.tri(A, C, D, undefined, undefined, undefined, [na, nb, na])
      }
    }
    for (const [i, up] of [[0, 1], [out.length - 1, 1]]) poly(gold, [Pu(...out[i], U.back), Pu(...out[i], U.front), Pu(...inn[i], U.front), Pu(...inn[i], U.back)], [0, 0, up])
    // the lit panels: one ribbon, cut at the real joints in detail
    const PF = U.front + 0.07
    /** Quads of the ribbon between two parameters along the letter (0..1 down the left arm, 1..2 the bowl, 2..3 up). */
    const point = (t: number, k: 'out' | 'inn'): XY => {
      const r = k === 'out' ? U.half - 0.17 : U.inner + 0.17, zt = U.top - 0.17
      if (t <= 1) return [-r, zt + (zc - zt) * t]
      if (t >= 2) return [r, zc + (zt - zc) * (t - 2)]
      const a = Math.PI * t
      return [r * Math.cos(a), zc + r * Math.sin(a)]
    }
    const piece = (t0: number, t1: number, steps: number) => {
      const e = (k: 'out' | 'inn', i: number) => point(t0 + ((t1 - t0) * i) / steps, k)
      for (let i = 0; i < steps; i++) poly(neon, [Pu(...e('out', i), PF), Pu(...e('out', i + 1), PF), Pu(...e('inn', i + 1), PF), Pu(...e('inn', i), PF)], N3)
      const edge = (p: XY, q: XY, n: V3) => poly(neon, [Pu(...p, U.front), Pu(...q, U.front), Pu(...q, PF), Pu(...p, PF)], n)
      for (let i = 0; i < steps; i++) for (const k of ['out', 'inn'] as const) {
        const p = e(k, i), q = e(k, i + 1), sg = k === 'out' ? 1 : -1
        const mu = (p[0] + q[0]) / 2, mz = Math.min(0, (p[1] + q[1]) / 2 - zc)
        edge(p, q, [tan[0] * mu * sg, tan[1] * mu * sg, mz * sg])
      }
      for (const [i, g] of [[0, -1], [steps, 1]]) {
        const p = e('out', i), q = e('inn', i), t = i ? t1 : t0
        const dirU = t <= 1 ? 0 : t >= 2 ? 0 : -Math.sin(Math.PI * t), dirZ = t <= 1 ? -1 : t >= 2 ? 1 : Math.cos(Math.PI * t)
        edge(p, q, [tan[0] * dirU * g, tan[1] * dirU * g, dirZ * g])
      }
    }
    if (detail) {
      // four panels down each arm, then the bowl's four fan panels
      const arm = [0, 0.243, 0.486, 0.729, 0.972], j = 0.006
      for (let k = 0; k < 4; k++) { piece(arm[k] + (k ? j : 0), arm[k + 1] - j, 1); piece(3 - arm[k + 1] + j, 3 - arm[k] - (k ? j : 0), 1) }
      const fan = [0.972, 1.33, 1.5, 1.67, 2.028], g = 0.006
      for (let k = 0; k < 4; k++) {
        const a = fan[k] + g, b = fan[k + 1] - g
        if (k === 0) { piece(a, 1, 1); piece(1, b, 6) } else if (k === 3) { piece(a, 2, 6); piece(2, b, 1) } else piece(a, b, 3)
      }
    } else { piece(0, 1, 1); piece(1, 2, ARC); piece(2, 3, 1) }
  }
  // Mast and struts
  const oct = Array.from({ length: 8 }, (_, i): XY => { const a = ((i + 0.5) * Math.PI) / 4; return [UC[0] + 1.35 * Math.cos(a), UC[1] + 1.35 * Math.sin(a)] })
  prism(dark, oct, PED_TOP - 0.1, 65.0)
  for (let side = 0; side < 4; side++) {
    const c = [1, 0, -1, 0][side], s = [0, 1, 0, -1][side]
    const Q = (u: number, z: number, d: number): V3 => [UC[0] + c * d - s * u, UC[1] + s * d + c * u, z]
    bar(dark, Q(0, 63.0, 1.0), Q(0, 63.0, U.back + 0.1), 0.5)
    if (detail) for (const k of [-1, 1]) {
      bar(dark, Q(k * 0.6, 64.2, 1.0), Q(k * 1.9, 66.4, U.back + 0.1), 0.22)
      bar(dark, Q(k * 0.6, 62.2, 1.0), Q(k * 1.7, 63.6, U.back + 0.1), 0.22)
      bar(dark, Q(k * 1.2, 64.6, 0.8), Q(k * 1.9, 69.4, U.back + 0.1), 0.2)
    }
  }
  if (detail) { const r = 2.35; const c = sqr(r); c.forEach((a, i) => bar(dark, at(a, 66.4), at(c[(i + 1) % 4], 66.4), 0.2)) ; c.forEach((a) => bar(dark, at(a, 66.4), [UC[0], UC[1], 64.8], 0.2)) }

  // ===== North wing =============================================================
  const wingE = face(P4, WD), wingN = face(WD, WC), wingNW = face(WC, WB), wingW = face(WB, NW)
  const ZT = WING.c0 + 0.1
  // West side: three pale strips with three windows each; plain below
  const ws = [12.7, 7.4, 2.3].map((s) => wingW.L - s)
  const zStr: XY[] = [[23.35, 24.7], [29.7, 31.0], [33.4, 34.75]]
  const fWW = ws.map((s) => strip(s, 1.75, STR.z1, 35.1, zStr))
  const frieze = (s: number): Rect => ({ s0: s - 0.45, s1: s + 0.45, z0: WING.b1 + 0.1, z1: WING.c0 - 0.1 })
  facade(wingW, STR.z1, WING.b0, fWW, []); facade(wingW, WING.b0, ZT, [], ws.map(frieze))
  courses(wingW, STR.z1, WING.b0 - 0.2, fWW)
  base(WB, NW, WC, SW, STR.z0, ws.slice(0, 2).flatMap((s) => zW.map(([a, b]) => sq(s, a, b))))
  facade(wingNW, STR.z1, ZT, [], [])
  base(WC, WB, WD, NW, STR.z0, [])
  // East side: four strips with five windows
  const es = [5.2, 10.1, 15.1, 20.0].map((s) => wingE.L - s)
  const zE: XY[] = [[13.5, 14.6], [17.6, 18.9], [23.8, 25.1], [30.2, 31.4], [33.8, 35.0]]
  // the cantilevered box, on the wall between these two points along it
  const BX = { s0: wingE.L - 14.1, s1: wingE.L - 4.6, lo: 20.3, hi: 27.4 }
  const clear = (s: number) => zE.filter(([a, b]) => !(s > BX.s0 - 0.6 && s < BX.s1 + 0.6 && b > BX.lo - 0.1 && a < BX.hi + 0.1))
  const fWE = es.map((s) => strip(s, 1.7, STR_E.z1, 35.4, clear(s)))
  facade(wingE, STR_E.z1, WING.b0, fWE, []); facade(wingE, WING.b0, ZT, [], es.map(frieze))
  courses(wingE, STR_E.z1, WING.b0 - 0.2, fWE)
  base(P4, WD, P3, WC, STR_E.z0, [], 0)
  // North side: two strips and a window group between them (upper part from photos, the rest plain)
  const fN: Frame[] = [strip(10.3, 1.7, STR_E.z1, WING.b0, zE.slice(1)), strip(21.3, 1.7, STR_E.z1, WING.b0, zE.slice(1)),
    { s0: 13.1, s1: 18.5, z0: 32.6, z1: 35.0, panes: [-1.8, 0, 1.8].map((k) => ({ s0: 15.8 + k - 0.5, s1: 15.8 + k + 0.5, z0: 33.0, z1: 34.6 })) }]
  facade(wingN, STR_E.z1, WING.b0, fN, []); facade(wingN, WING.b0, ZT, [], [3.2, 5, 6.8, 14, 17.5].map(frieze))
  box(dark, wingN, 26.7, 29.9, 20.5, 36.7, 0, 0.12) // a tall dark panel near the west corner, its foot unseen
  courses(wingN, STR_E.z1, WING.b0 - 0.2, fN)
  base(WD, WC, P4, WB, STR_E.z0, [])
  { // the west base stands on, above the lower north base: close its end
    const c = mitre(WD, WC, WB, OUT), F = face([c[0] + 1, c[1] + (WD[1] - WC[1]) / (WD[0] - WC[0])], c)
    box(brick, F, F.L - 0.32, F.L, STR_E.z0, STR.z0, -0.34, 0, 'rtb')
  }
  const pathE = [P4, WD, WC], ring = [P4, WD, WC, WB, NW]
  band(conc, pathE, STR_E.z0, STR_E.z1, -0.05, OUT + 0.1, { prev: P3, next: WB })
  band(conc, ring, WING.b0, WING.b1, -0.05, 0.18, { prev: P3 })
  band(conc, ring, WING.c0, WING.c1, -0.05, 0.25, { prev: P3 })
  band(conc, ring, WING.c1, WING.top, -0.6, 0.5, { prev: P3 })
  // Roof slab behind the cornice
  const zR = WING.top - 0.15
  poly(dark, [WB, NW, NE, P4, WD, WC].map((p) => at(p, zR)), [0, 0, 1])
  // both floors run on under the crown's recessed openings
  const under = (x0: number, x1: number, z: number) => poly(dark, [[x0, -1.15, z], [x1, -1.15, z], [x1, -2.05, z], [x0, -2.05, z]], [0, 0, 1])
  under(-18.85, -4, zR); under(-4, 19.45, TERRACE)
  { // the cornice's inner edge
    const c = ring.map((b, i) => i < 4 ? mitre(ring[i - 1] ?? P3, b, ring[i + 1], i ? -0.6 : 0, -0.6) : ((q: V3): XY => [q[0], q[1]])(wingW.P(wingW.L, 0, -0.6)))
    for (let i = 0; i < 4; i++) { const F = face(c[i + 1], c[i]); panel(conc, F, { s0: 0, s1: F.L, z0: zR - 0.05, z1: WING.top }, 0) }
  }

  // The saw-tooth roof: seven teeth, glazed upright to the north
  const NL: XY[] = [[-25.8, 22.5], [-24.9, 18], [-24.38, 14.9], [-23.46, 11.9], [-22.66, 9.37], [-21.64, 6.3], [-20.6, 3.35]]
  const NR: XY[] = [[6.9, 28.7], [8.17, 25.2], [8.98, 22.2], [9.9, 19.3], [10.7, 16.6], [11.6, 13.7], [12.52, 10.8]]
  const LAST: [XY, XY] = [[-19.4, 1.4], [13.05, 8.9]]
  const lerp = (a: XY, b: XY, k: number): XY => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
  for (let i = 0; i < 7; i++) {
    let a = NL[i], b = NR[i]
    const a2 = NL[i + 1] ?? LAST[0], b2 = NR[i + 1] ?? LAST[1]
    // set in from the walls: the gutter behind the cornice
    const ins = 0.75, L = Math.hypot(...sub(b, a))
    const f0 = lerp(a, b, ins / L), f1 = lerp(b, a, ins / L), L2 = Math.hypot(...sub(b2, a2)), g0 = lerp(a2, b2, ins / L2), g1 = lerp(b2, a2, ins / L2)
    a = f0; b = f1
    const dep = Math.hypot(...sub(g0, a)), k1 = 1 - 1.25 / dep, k2 = 1 - 0.22 / dep
    const at0 = lerp(a, g0, k1), bt0 = lerp(b, g1, k1), as = lerp(a, g0, k2), bs = lerp(b, g1, k2)
    const z0 = zR - 0.05, z1 = WING.ridge
    const Fn = face(b, a) // north face
    poly(dark, [at(a, z0), at(b, z0), at(b, z1), at(a, z1)], [Fn.n[0], Fn.n[1], 0])
    const g: Rect = { s0: 0.4, s1: Fn.L - 0.4, z0: z0 + 0.45, z1: z1 - 0.4 }
    panel(win, Fn, g, 0.06)
    if (detail) {
      sash(Fn, g, 0.06, 0.1, i ? 9 : 10); casing(Fn, g)
      const m = Math.round(Fn.L / 2.2) // standing seams over the top and down the slope
      for (let k = 1; k < m; k++) { const p = lerp(a, b, k / m), q = lerp(at0, bt0, k / m), r = lerp(as, bs, k / m); bar(dark, at(p, z1 + 0.01), at(q, z1 + 0.01), 0.1); bar(dark, at(q, z1 + 0.01), at(r, z0 + 0.1), 0.1) }
    }
    poly(dark, [at(a, z1), at(b, z1), at(bt0, z1), at(at0, z1)], [0, 0, 1])
    poly(dark, [at(at0, z1), at(bt0, z1), at(bs, z0), at(as, z0)], [-Fn.n[0], -Fn.n[1], 0.4])
    poly(dark, [at(a, z0), at(a, z1), at(at0, z1), at(as, z0)], [-1, -0.2, 0])
    poly(dark, [at(b, z0), at(b, z1), at(bt0, z1), at(bs, z0)], [1, 0.2, 0])
  }
  if (detail) { // the rail along the north cornice
    const r0 = mitre(P4, WD, WC, 0.35), r1 = mitre(WD, WC, WB, 0.35), n = 14
    bar(dark, at(r0, WING.top + 1.05), at(r1, WING.top + 1.05), 0.1)
    for (let k = 0; k <= n; k++) { const p = lerp(r0, r1, k / n); bar(dark, at(p, WING.top - 0.02), at(p, WING.top + 1.05), 0.09) }
  }

  // ===== Stair tower and roof terrace ===========================================
  const ST = [NE, P1, P2, P3, P4], PAR = 44.4
  const stE = face(P2, P3)
  const slotZ: XY[] = [[14.6, 16.4], [20.3, 21.6], [22.0, 23.5], [25.1, 26.7], [28.2, 29.8], [31.4, 32.9], [34.3, 37.6]]
  const slot = slotZ.map(([a, b]): Rect => ({ s0: 1.05, s1: 2.45, z0: a, z1: b, lit: true }))
  facade(stE, 0, PAR, [], slot)
  for (const F of [face(NE, P1), face(P1, P2), face(P3, P4)]) panel(brick, F, { s0: 0, s1: F.L, z0: 0, z1: PAR }, 0)
  if (detail) {
    for (let z = 19.9; z < 37.7; z += 0.5) for (const [a, b] of [[0.3, 1.0], [2.5, 3.65]]) box(brick, stE, a, b, z, z + 0.26, 0, 0.2)
    courses(stE, 19.6, 38.9, [{ s0: 0.2, s1: 3.75, z0: 19, z1: 38 }])
  } else { box(brick, stE, 0.3, 0.95, 19.6, 37.7, 0, 0.2); box(brick, stE, 2.55, 3.65, 19.6, 37.7, 0, 0.2) }
  for (const [a, b] of [[39.0, 39.55], [40.4, 40.95], [18.85, 19.3], [16.95, 17.4], [13.2, 13.7]] as XY[]) band(conc, ST, a, b, -0.05, 0.2, { next: WD })
  // terrace floor over the stair tower and east part, a lower one to the west
  const tx = -4, tl: XY = [tx, 1.4 + ((tx + 19.4) / 32.45) * 7.5]
  const terrace: XY[] = [[tx, -1.25], NE, P1, P2, P3, P4, [13.05, 8.9], tl]
  poly(dark, terrace.map((p) => at(p, TERRACE)), [0, 0, 1])
  const step = face(tl, [tx, -1.25]); panel(dark, step, { s0: 0, s1: step.L, z0: zR, z1: TERRACE }, 0)
  const back = face([13.05, 8.9], tl); panel(dark, back, { s0: 0, s1: back.L, z0: zR, z1: TERRACE }, 0)
  const gap = face(P4, [13.05, 8.9]); panel(dark, gap, { s0: 0, s1: gap.L, z0: zR, z1: TERRACE }, 0)
  // the brick parapet's inner side and top
  {
    const n = ST.length, i0 = ST.map((b, i) => mitre(ST[i - 1] ?? SE, b, ST[i + 1] ?? WD, -0.35))
    for (let i = 0; i + 1 < n; i++) {
      const F = face(i0[i + 1], i0[i])
      panel(brick, F, { s0: 0, s1: F.L, z0: TERRACE, z1: PAR }, 0)
      poly(brick, [at(ST[i], PAR), at(ST[i + 1], PAR), at(i0[i + 1], PAR), at(i0[i], PAR)], [0, 0, 1])
    }
    const end = face(ST[n - 1], i0[n - 1]); panel(brick, end, { s0: 0, s1: end.L, z0: TERRACE, z1: PAR }, 0)
  }
  { // balustrade round the terrace
    const p0 = ST.map((b, i) => mitre(ST[i - 1] ?? SE, b, ST[i + 1] ?? WD, -0.17)).concat([[12.9, 8.6]], [lerp([13.05, 8.75], tl, 0.98)])
    for (let i = 1; i + 1 < p0.length; i++) {
      const a = p0[i], b = p0[i + 1], z = i < 4 ? PAR : TERRACE, n = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / (detail ? 1.6 : 4)))
      bar(dark, at(a, 46.2), at(b, 46.2), 0.14)
      if (detail) bar(dark, at(a, 45.3), at(b, 45.3), 0.07)
      for (let k = 0; k <= n; k++) { const p = lerp(a, b, k / n); bar(dark, at(p, z - 0.05), at(p, 46.2), detail ? 0.1 : 0.14) }
    }
  }

  // ===== Low volumes and boxes ==================================================
  /** A glazed face in a dark box: the opening, its recess, panes, mullions. */
  function glazed(F: Face, z0: number, z1: number, m: number, n: number, transoms: number[], lowBars = 0, doors: number[] = []) {
    const r: Rect = { s0: m, s1: F.L - m, z0: z0, z1: z1 }
    return { r, draw: () => {
      reveal(dark, F, r, -0.25, 0); panel(win, F, r, -0.25)
      if (detail) {
        sash(F, r, -0.25, 0.1, n - 1, transoms)
        const w = (r.s1 - r.s0) / n, top = r.z0 + 2.45
        for (const k of doors) { // a double door filling one pane
          const u = r.s0 + k * w
          box(dark, F, u + 0.02, u + 0.2, r.z0, top, -0.25, -0.08, 'b'); box(dark, F, u + w - 0.2, u + w - 0.02, r.z0, top, -0.25, -0.08, 'b')
          box(dark, F, u + 0.2, u + w - 0.2, top - 0.2, top, -0.25, -0.08, 'lr'); box(dark, F, u + w / 2 - 0.08, u + w / 2 + 0.08, r.z0, top - 0.2, -0.25, -0.08, 'tb')
        }
      }
      else for (let i = 1; i <= lowBars; i++) { const s = r.s0 + ((r.s1 - r.s0) * i) / (lowBars + 1); box(dark, F, s - 0.09, s + 0.09, r.z0, r.z1, -0.25, -0.15, 'tb') }
    } }
  }
  // East foyer: a black box, glass to the square
  const foy: XY[] = [[19.9, -2.4], [25.1, -0.75], [16.5, 27.35], [8.0, 25.7], [13.6, 7.0]]
  prism(dark, foy, 0, 6.2, { skip: [1, 3, 4], noTop: true })
  poly(dark, [1, 2, 3, 4, 0].map((i) => at(foy[i], 6.2)), [0, 0, 1])
  { const F = face(foy[1], foy[2]), g = glazed(F, 0.15, 5.8, 0.35, 12, [], 5, [0, 5, 6, 10]); wall(dark, F, 0, F.L, 0, 6.2, [g.r]); g.draw() }
  // The cantilevered box over it
  {
    const a: XY = [wingE.P(BX.s1, 0, 0)[0], wingE.P(BX.s1, 0, 0)[1]], e: XY = [wingE.P(BX.s0, 0, 0)[0], wingE.P(BX.s0, 0, 0)[1]]
    const p: XY[] = [e, [16.4, 19.0], [14.6, 25.9], a]
    prism(dark, p, [BX.lo, 20.6, 20.6, BX.lo], [BX.hi, 25.7, 25.7, BX.hi], { skip: [1, 3], bottom: true })
    const F = face(p[1], p[2]), g = glazed(F, 20.95, 25.4, 0.25, 4, [], 1); wall(dark, F, 0, F.L, 20.6, 25.7, [g.r]); g.draw()
  }
  // West: the tall glazed bay and the low glass front beside it
  {
    const W0 = face(NW, SW), c = (F: Face, s: number, d: number): XY => { const q = F.P(s, 0, d); return [q[0], q[1]] }
    const b0 = c(W0, 1.0, 0), b1 = c(W0, 1.0, 3.3), b2 = c(W0, 5.5, 3.3), b3 = c(W0, 5.5, 0)
    prism(dark, [b0, b1, b2, b3], 0, 15.6, { skip: [1, 3] })
    const F = face(b1, b2), g = glazed(F, G0 + 0.1, 15.25, 0.3, 2, [G0 + 2.7, 6.1, 9.2, 12.3], 0); wall(dark, F, 0, F.L, 0, 15.6, [g.r]); g.draw()
    const l0 = c(wingW, 1.0, 0), l1 = c(wingW, 1.0, 3.0), l2 = c(W0, 1.0, 3.0)
    prism(dark, [l0, l1, l2, b0], 0, 6.4, { skip: [1, 2, 3] })
    const Fl = face(l1, l2), gl = glazed(Fl, G0 + 0.1, 6.0, 0.3, 9, [G0 + 2.7], 4); wall(dark, Fl, 0, Fl.L, 0, 6.4, [gl.r]); gl.draw()
  }
  // South: the glass entrance hall with its pale portal
  {
    const x0 = -15.5, x1 = 0.5, y0 = -36.75, y1 = -30.35, h = 5.35, px0 = -12.9, px1 = -10.0
    const parts: [XY, XY, number, number, number[]?][] = [[[x0, y1], [x0, y0], 4, 1], [[x0, y0], [px0, y0], 2, 0], [[px1, y0], [x1, y0], 8, 2, [0]], [[x1, y0], [x1, y1], 4, 1]]
    for (const [a, b, n, l, doors] of parts) {
      const F = face(a, b), g = glazed(F, G0 + 0.1, h - 0.3, 0.45, n, [1.45, 2.75, 4.0], l, doors)
      wall(dark, F, 0, F.L, 0, h, [g.r]); g.draw()
    }
    const F = face([px0, y1], [x0, y1]); panel(dark, F, { s0: 0, s1: F.L, z0: 0, z1: h }, 0)
    poly(dark, [[x0, y0, h], [px0, y0, h], [px0, y1, h], [x0, y1, h]], [0, 0, 1])
    poly(dark, [[px1, y0, h], [x1, y0, h], [x1, y1, h], [px1, y1, h]], [0, 0, 1])
    if (detail) for (let k = 0; k < 7; k++) { // skylights
      const x = px1 + ((x1 - px1) * (k + 0.5)) / 7, z = h + 0.06
      poly(win, [[x - 0.55, y0 + 0.35, z], [x + 0.55, y0 + 0.35, z], [x + 0.55, y0 + 5.9, z], [x - 0.55, y0 + 5.9, z]], [0, 0, 1])
    }
    const pt: XY[] = [[px0, y0 - 0.2], [px1, y0 - 0.2], [px1, y1], [px0, y1]]
    prism(conc, pt, 0, 6.65)
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: brick, material: finish('dortmunder-u-brick', 0x8c5444) },
    { part: conc, material: finish('dortmunder-u-concrete', 0xaba294) },
    { part: dark, material: finish('dortmunder-u-dark-metal', 0x565150) },
    { part: gold, material: finish('dortmunder-u-gold', 0xdba62e, 0.5) },
    { part: neon, material: finish('neon-dortmunder-u', 0xf3e8cc, 0.5) },
    { part: win, material: PALETTE.window },
  ]
  // Everything above was drawn from the street; lift it to the map's datum.
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 0.001) part.pos[i] += G0
  return parts
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const file = `models/dortmund-dortmunder-u${detail ? '.detail' : ''}.glb`
    const parts = build(detail)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-dortmunder-u', parts, { license: 'CC0-1.0' }))
    console.log(file, parts.reduce((n, p) => n + p.part.triangles, 0), 'triangles', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
