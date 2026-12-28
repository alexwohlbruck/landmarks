/**
 * Rudolf-Harbig-Stadion, Dresden (2007-09, Beyer Architekten / HBM): the home of Dynamo Dresden.
 *
 * Frame: x east, y north, z up before the bearing of 32.6 degrees; origin at the centre of the roof outline. So +x is the main
 *   stand with the glass front on Lennéstraße, -x the stand with DRESDEN in its seats, +y the standing terrace (K-Block).
 *   z = 0 is 112.6 m a.s.l., the lowest map terrain (the pitch); the plaza round the bowl lies about 4.5 m higher, the street 1 m.
 * Everything runs round one path: a rectangle of 68 x 108.2 m whose corners are fans of 15 degree steps, and a distance r from it.
 *
 * Measured: roof outline and opening (OSM relations 2437069, 22218480 and 22218481, DOP20); roof section, terrain (DOM1, DGM1);
 *   columns, struts, soffit and glass front by solving the cameras of two aerial and two street photos from the roof's corners;
 *   front wall, stair mouths, letters, crest and standing areas from an aerial photo and two photos from the pitch.
 * Published (de.wikipedia): 2007-09, one tier, 2,000 m2 of glass front, two video boards of 42 m2, floodlights in the roof.
 *   The old floodlight masts were taken down in December 2007.
 * Estimated: slope of the stands (0.55, between two camera solutions 1 m apart), row count, depth of the boxes in the main stand,
 *   the length of the box storeys, places of the video boards (corners read from two photos), truss members.
 * Invented: which seats are black in the lower rows (the photos show a scatter, denser towards the pitch), the rooms behind the glass.
 * Simplified: the crest's red is drawn dark (six materials); advertising, banners and sponsor boards are left out because they
 *   change; the stairs and ramps of the plaza belong to the ground. The opening is centred, in reality it lies about 0.5 m off.
 */
import { Part, type V3 } from './mesh'
import { strokes, type Pt } from './lettering'
import { finish, FLOODLIGHT } from './palette'
import { poly, triangulate, writeModel, type XY } from './dresden-semperoper'

const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]

// ---------------------------------------------------------------- the path
const CX = 34, CY = 54.1
type Side = 'E' | 'NE' | 'N' | 'NW' | 'W' | 'SW' | 'S' | 'SE'
type St = { c: XY; d: XY; side: Side; k: number } // k: metres along a straight, degrees in a corner
type RZ = [number, number]
const pt = (s: St, r: number, z: number): V3 => [s.c[0] + s.d[0] * r, s.c[1] + s.d[1] * r, z]

/** Stations counter-clockwise from the main stand's south end; each knows the side of the stretch that follows it. */
function path(ew: number[], ns: number[]): St[] {
  const out: St[] = []
  const straight = (ks: number[], c: (k: number) => XY, d: XY, side: Side) => { for (const k of ks) out.push({ c: c(k), d, side, k }) }
  const fan = (c: XY, a0: number, side: Side) => {
    for (let i = 0; i < 6; i++) {
      const a = a0 + i * 15, w = (a * Math.PI) / 180
      out.push({ c, d: [Math.cos(w), Math.sin(w)], side, k: i * 15 })
    }
  }
  const up = ew.filter((k: number) => k < CY - 0.01), right = ns.filter((k: number) => k < CX - 0.01)
  straight(up, (k: number): XY => [CX, k], [1, 0], 'E'); fan([CX, CY], 0, 'NE')
  straight(right.map((k: number) => k), (k: number): XY => [-k, CY], [0, 1], 'N'); fan([-CX, CY], 90, 'NW')
  straight(up, (k: number): XY => [-CX, -k], [-1, 0], 'W'); fan([-CX, -CY], 180, 'SW')
  straight(right, (k: number): XY => [k, -CY], [0, -1], 'S'); fan([CX, -CY], 270, 'SE')
  return out
}
const even = (h: number, n: number) => Array.from({ length: n + 1 }, (_: unknown, i: number) => -h + (2 * h * i) / n)
const BAYS = path(even(CY, 13), even(CX, 8)), SHELL = path([-CY], [-CX])

// ---------------------------------------------------------------- sections
const ROOF: RZ[] = [[44.9, 23.3], [42, 24.2], [39, 25.4], [36, 26.3], [33, 27.3], [30, 27.9], [27, 28.5], [24, 29.0], [21, 29.5], [18, 29.8], [15, 30.0], [5.6, 30.2]]
const roofZ = (r: number) => { for (let i = 1; i < ROOF.length; i++) if (r >= ROOF[i][0]) { const [a, b] = [ROOF[i - 1], ROOF[i]]; return a[1] + ((b[1] - a[1]) * (a[0] - r)) / (a[0] - b[0]) } return 30.2 }
const SK = 0.35 // thickness of the roof
const DECK = 4.85, EAVE = 22.5, COL = 38.4, HEAD = 17.9, FOOT = 40.2, WALL = 22
const R0 = 6.2, W0 = 2.5, R1 = 12, Z1 = 5.0, R2 = 13, Z2 = 6.1, R3 = 36.6 // stands: front wall, walkway, upper rows
const SL = 0.55, SLOW = (Z1 - W0) / (R1 - R0)
const up = (r: number) => Z2 + (r - R2) * SL
const RV = 17.2 // depth of a stair mouth
const PITCH = 0.95 // clears the map's terrain, which reaches 0.7 m there
// the stair mouths and corner gates, along the straights
const VEW = [-48.6, -24.8, 0, 24.8, 48.6], VNS = [-32.2, -12, 12, 32.2], VW = 1.8, GATE = 50.4, BOX = 44
const ewStops = [-CY, ...VEW.flatMap((v: number) => [v - VW, v + VW]), -BOX, BOX, CY].sort((a: number, b: number) => a - b)
const nsStops = [...new Set([-CX, ...VNS.flatMap((v: number) => [v - VW, v + VW]), CX].map((v: number) => +v.toFixed(3)))].sort((a: number, b: number) => a - b)
const BOWL = path(ewStops, nsStops)

export function build(hi: boolean) {
  const C = new Part(), S = new Part(), D = new Part(), Y = new Part(), G = new Part(), L = new Part(), lamp = new Part()

  /** A square bar; `n` = 3 gives a cheaper triangular one. */
  const bar = (p: Part, a: V3, b: V3, w: number, n = 4, ends: boolean | 'foot' = false) => {
    const d = unit(add(b, a, -1)), u: V3 = Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], s = unit(crs(d, u)), t = unit(crs(s, d))
    const o = Array.from({ length: n }, (_: unknown, i: number): V3 => { const q = (2 * Math.PI * i) / n + Math.PI / n; return add(add([0, 0, 0], s, Math.cos(q)), t, Math.sin(q)) })
    const R = (w / 2) * (n === 4 ? Math.SQRT2 : 1.2), A = o.map((v: V3) => add(a, v, R)), Z = o.map((v: V3) => add(b, v, R))
    for (let k = 0; k < n; k++) { const l = (k + 1) % n; poly(p, [A[k], A[l], Z[l], Z[k]], add(o[k], o[l])) }
    if (ends) poly(p, A, neg(d))
    if (ends === true) poly(p, Z, d)
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, f = 'nsewtb') => {
    if (f.includes('s')) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (f.includes('n')) poly(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (f.includes('w')) poly(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (f.includes('e')) poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (f.includes('t')) poly(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
    if (f.includes('b')) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  /** One strip between two stations, from (r, z) to (r, z), facing (dr, dz). */
  const strip = (p: Part, a: St, b: St, q: RZ, w: RZ, f: RZ) =>
    poly(p, [pt(a, ...q), pt(b, ...q), pt(b, ...w), pt(a, ...w)], [(a.d[0] + b.d[0]) * f[0], (a.d[1] + b.d[1]) * f[0], 2 * f[1]])
  const len2 = (a: St, b: St) => { const [q, w] = [pt(a, WALL, 0), pt(b, WALL, 0)]; return Math.hypot(q[0] - w[0], q[1] - w[1]) }
  const each = (list: St[], fn: (a: St, b: St, i: number) => void) => list.forEach((a: St, i: number) => fn(a, list[(i + 1) % list.length], i))
  /** A flat radial plate at one station: outline in (r, z), `w` thick. */
  const plate = (p: Part, s: St, ring: RZ[], w: number, skip: number[] = []) => {
    const t: V3 = [-s.d[1], s.d[0], 0], at = (q: RZ, k: number) => add(pt(s, q[0], q[1]), t, (k * w) / 2)
    for (const tr of triangulate(ring)) for (const k of [-1, 1]) poly(p, tr.map((q: RZ) => at(q, k)), k > 0 ? t : neg(t))
    const area = ring.reduce((m: number, q: RZ, i: number) => { const e = ring[(i + 1) % ring.length]; return m + q[0] * e[1] - e[0] * q[1] }, 0)
    ring.forEach((q: RZ, i: number) => {
      if (skip.includes(i)) return
      const e = ring[(i + 1) % ring.length], k = area > 0 ? 1 : -1, n: RZ = [(e[1] - q[1]) * k, -(e[0] - q[0]) * k]
      poly(p, [at(q, -1), at(e, -1), at(e, 1), at(q, 1)], [s.d[0] * n[0], s.d[1] * n[0], n[1]])
    })
  }

  // ============================================================== roof
  const prof = hi ? ROOF : [0, 2, 4, 7, 10, 11].map((i: number) => ROOF[i])
  const roofPath = hi ? BAYS : SHELL
  each(roofPath, (a: St, b: St) => {
    for (let i = 1; i < prof.length; i++) {
      const q = prof[i - 1], w = prof[i], glazed = i === prof.length - 1
      strip(S, a, b, q, w, [0.2, 1])
      if (hi) strip(glazed ? S : D, a, b, [q[0], q[1] - SK], [w[0], w[1] - SK], [-0.2, -1])
    }
    if (!hi) [0, 2, 4].forEach((i: number, k: number) => { const q = prof[i], w = prof[[2, 4, 5][k]]; strip(k === 2 ? S : D, a, b, [q[0], q[1] - SK], [w[0], w[1] - SK], [-0.2, -1]) })
    const inner = prof[prof.length - 1]
    strip(S, a, b, [inner[0], inner[1] - SK], inner, [-1, 0])
    // the white tube along the eave, then the ribbed soffit running in to the heads of the columns, and its dark back
    strip(S, a, b, [44.9, 23.3], [45.05, 22.9], [1, 0.4]); strip(S, a, b, [45.05, 22.9], [44.9, EAVE], [1, -0.4])
    strip(C, a, b, [44.9, EAVE], [38.7, HEAD], [0.7, -1])
    strip(D, a, b, [44.9, 23.3 - SK], [38.7, HEAD + 0.25], [-0.7, 1])
    strip(C, a, b, [38.7, HEAD], [38.7, HEAD + 0.25], [-1, 0])
    // the gutters that ring the roof, and the edge of the translucent strip
    for (const r of hi ? [37.5, 28.5, 15, 11.8, 8.7] : [37.5, 28.5, 15]) {
      const w = r > 15 ? 0.15 : 0.12, m = r > 30 ? D : C, h = r > 15 ? 0.14 : 0.08
      const z = (x: number) => (hi ? roofZ(x) : (() => { for (let i = 1; i < prof.length; i++) if (x >= prof[i][0]) { const [q, e] = [prof[i - 1], prof[i]]; return q[1] + ((e[1] - q[1]) * (q[0] - x)) / (q[0] - e[0]) } return 30.2 })())
      if (!hi) { strip(m, a, b, [r + w, z(r + w) + 0.06], [r - w, z(r - w) + 0.06], [0.2, 1]); continue }
      strip(m, a, b, [r + w, z(r + w) + 0.01], [r, z(r) + h], [1, 1]); strip(m, a, b, [r, z(r) + h], [r - w, z(r - w) + 0.01], [-1, 1])
    }
  })

  // ============================================================== columns, raking beams, struts, trusses
  const main = (s: St, i: number) => s.side === 'E' && i > 0 // behind the glass front there is a building instead
  BAYS.forEach((s: St, i: number) => {
    const n = BAYS[(i + 1) % BAYS.length]
    if (!main(s, i)) {
      const ring: V3[] = [], w = 0.5, t: XY = [-s.d[1], s.d[0]]
      const sides = hi ? 6 : 4
      for (let k = 0; k < sides; k++) { const q = (2 * Math.PI * (k + 0.5)) / sides, R = hi ? w : w * 1.3; ring.push([Math.cos(q) * R, Math.sin(q) * R, 0]) }
      const at = (v: V3, z: number): V3 => { const c = pt(s, COL, z); return [c[0] + s.d[0] * v[0] + t[0] * v[1], c[1] + s.d[1] * v[0] + t[1] * v[1], z] }
      const tip = (v: V3): V3 => [v[0] * 0.8, v[1] * 0.8, 0] // under the arm it carries
      ring.forEach((v: V3, k: number) => {
        const e = ring[(k + 1) % ring.length], m = add(v, e)
        poly(C, [at(v, DECK), at(e, DECK), at(tip(e), HEAD), at(tip(v), HEAD)], [s.d[0] * m[0] + t[0] * m[1], s.d[1] * m[0] + t[1] * m[1], 0])
      })
      if (!hi) plate(C, s, [[COL, HEAD], [WALL, HEAD - (R3 - WALL) * SL], [WALL, HEAD - (R3 - WALL) * SL - 1.3], [COL, HEAD - 1.4]], 0.7, [0, 1, 3])
      else plate(C, s, [[COL, HEAD], [R3, HEAD], [WALL, HEAD - (R3 - WALL) * SL], [WALL, HEAD - (R3 - WALL) * SL - 1.3], [36.9, HEAD - 1.2], [COL, HEAD - 1.2]], 0.7, [0, 1, 2, 5])
      // The struts lean out from the edge of the deck to the eave.
      const f = pt(s, FOOT, DECK), h = pt(s, 44.1 + (44.1 - FOOT) * 0.02, 22.0 + (22 - DECK) * 0.02)
      bar(D, f, h, hi ? 0.42 : 0.5, hi ? 6 : 3)
      if (hi && !main(n, 1)) { bar(D, pt(s, FOOT, DECK + 0.2), pt(n, 44.1, 21.8), 0.09, 3); bar(D, pt(n, FOOT, DECK + 0.2), pt(s, 44.1, 21.8), 0.09, 3) }
    }
    // girders under the roof: a chord rising from the back of the stand, posts and diagonals up to the sheeting
    const lo = (r: number) => 19.4 + (37.4 - r) * 0.425, top = (r: number) => roofZ(r) - SK - 0.12
    if (hi) {
      const rs = [37.4, 31.8, 26.2, 20.6, 15.6]
      bar(C, pt(s, 37.4, lo(37.4)), pt(s, 15.6, top(15.6)), 0.34, 3)
      bar(C, pt(s, 43, top(43)), pt(s, 37.4, lo(37.4)), 0.3, 3)
      rs.slice(0, 4).forEach((r: number, k: number) => {
        bar(C, pt(s, r, lo(r)), pt(s, r, top(r)), 0.16, 3, 'foot')
        if (k < 3) bar(C, pt(s, rs[k + 1], lo(rs[k + 1])), pt(s, r, top(r)), 0.15, 3, 'foot')
      })
      bar(C, pt(s, 15.6, top(15.6)), pt(s, 5.9, top(5.9) + 0.25), 0.26, 3)
      for (const r of [31.8, 20.6]) { bar(C, pt(s, r, lo(r)), pt(n, r, lo(r)), 0.2, 3); if (r > 30) continue; bar(C, pt(s, r, lo(r)), mix(pt(s, r, top(r) + 0.3), pt(n, r, top(r) + 0.3), 0.5), 0.14, 3); bar(C, pt(n, r, lo(r)), mix(pt(s, r, top(r) + 0.3), pt(n, r, top(r) + 0.3), 0.5), 0.14, 3) }
      bar(C, pt(s, 10, top(10)), pt(n, 10, top(10)), 0.16, 3)
    } else if (i % 2 === 0) bar(C, pt(s, 37.4, lo(37.4)), pt(s, 15.6, top(15.6)), 0.5, 3)
    // rows of floodlights where the girders reach the opening
    if (hi && i % 3 === 1) { const a = mix(pt(s, 14, 28.7), pt(n, 14, 28.7), 0.2), b = mix(pt(s, 14, 28.7), pt(n, 14, 28.7), 0.8); bar(S, a, b, 0.5, 4, true); lamp.lens(a, b, 0.4, add(pt(s, 13, 28.7), pt(s, 14, 28.7), -1), 0.31); bar(C, add(a, [0, 0, 0.25]), add(a, [0, 0, 1.1]), 0.1, 3); bar(C, add(b, [0, 0, 0.25]), add(b, [0, 0, 1.1]), 0.1, 3) }
  })
  // two video boards, hung in the south-east and north-west corners
  for (const k of [1, -1]) {
    const w = (45 * Math.PI) / 180, d: V3 = [Math.cos(w) * k, -Math.sin(w) * k, 0], t: V3 = [-d[1], d[0], 0], c: V3 = [(CX + 11 * Math.cos(w)) * k, -(CY + 11 * Math.sin(w)) * k, 0]
    const q = (u: number, v: number, z: number) => add(add([c[0], c[1], z], t, u), d, v)
    for (const v of [-0.4, 0.4]) poly(D, [q(-4.2, v, 22), q(4.2, v, 22), q(4.2, v, 27), q(-4.2, v, 27)], v > 0 ? d : neg(d))
    for (const u of [-4.2, 4.2]) poly(D, [q(u, -0.4, 22), q(u, 0.4, 22), q(u, 0.4, 27), q(u, -0.4, 27)], [t[0] * u, t[1] * u, 0])
    for (const z of [22, 27]) poly(D, [q(-4.2, -0.4, z), q(4.2, -0.4, z), q(4.2, 0.4, z), q(-4.2, 0.4, z)], [0, 0, z - 24])
    for (const u of [-3.4, 3.4]) bar(C, q(u, 0, 27), q(u, 0, 29.75), 0.25, 3)
  }

  // ============================================================== the bowl
  const inV = (a: St, b: St) => {
    const m = (a.k + b.k) / 2
    if (a.side === 'E' || a.side === 'W') return VEW.some((v: number) => Math.abs(m - v) < 0.1) && b.side === a.side
    if (a.side === 'N' || a.side === 'S') return VNS.some((v: number) => Math.abs(m - v) < 0.1)
    return a.k === 30 || a.k === 60
  }
  const isGate = (a: St) => (a.side === 'E' || a.side === 'W') && (Math.abs(a.k - GATE) < 0.01 || Math.abs(a.k + CY) < 0.01)
  const standing = (a: St) => a.side === 'N' || (a.side === 'SW' && a.k >= 15 && a.k < 60)
  const inBox = (a: St) => a.side === 'E' && a.k > -BOX - 0.01 && a.k < BOX - 0.01
  const RB = 21, LOW = 8, HIGH = 29
  const wallAt = (p: Part, s: St, ring: RZ[], sgn: number) => { const t: V3 = [-s.d[1] * sgn, s.d[0] * sgn, 0]; for (const tr of triangulate(ring)) poly(p, tr.map((q: RZ) => pt(s, q[0], q[1])), t) }
  /** The stepped rows run a little below a pit's smooth side wall: its other face shows there. */
  const lip = (s: St, q: RZ, w: RZ, sgn: number) => { if (hi) wallAt(C, s, [[q[0], q[1] - 0.55], [w[0], w[1] - 0.55], w, q], sgn) }
  each(BOWL, (a: St, b: St) => {
    const seat = standing(a) ? C : Y, v = inV(a, b), end = inBox(a) ? RB : R3
    // front wall, lower rows, or a gate through them
    if (isGate(a)) {
      strip(D, a, b, [R1, 1.15], [R1, Z1], [-1, 0]); strip(C, a, b, [R0, PITCH - 0.1], [R1, 1.15], [0, 1])
      wallAt(C, a, [[R0, PITCH - 0.1], [R1, 1.15], [R1, Z1], [R0, W0]], 1); wallAt(C, b, [[R0, PITCH - 0.1], [R1, 1.15], [R1, Z1], [R0, W0]], -1)
      lip(a, [R0, W0], [R1, Z1], -1); lip(b, [R0, W0], [R1, Z1], 1)
    } else {
      strip(C, a, b, [R0, PITCH - 0.1], [R0, W0], [-1, 0])
      if (hi) for (let i = 0; i < LOW; i++) {
        const dr = (R1 - R0) / LOW, dz = (Z1 - W0) / LOW, r = R0 + i * dr, z = W0 + i * dz
        strip(seat, a, b, [r, z], [r + dr, z], [0, 1]); strip(seat, a, b, [r + dr, z], [r + dr, z + dz], [-1, 0])
      } else strip(seat, a, b, [R0, W0], [R1, Z1], [-SLOW, 1])
    }
    strip(C, a, b, [R1, Z1], [R2, Z1], [0, 1])
    // upper rows; a stair mouth is a pit cut into them
    const r0 = v ? RV : R2
    if (v) {
      strip(C, a, b, [R2, Z1], [RV, Z1], [0, 1]); strip(Y, a, b, [RV, Z1], [RV, Z1 + 2.4], [-1, 0]); strip(D, a, b, [RV, Z1 + 2.4], [RV, up(RV)], [-1, 0])
      wallAt(C, a, [[R2, Z1], [RV, Z1], [RV, up(RV)], [R2, Z2]], 1); wallAt(C, b, [[R2, Z1], [RV, Z1], [RV, up(RV)], [R2, Z2]], -1)
      lip(a, [R2, Z2], [RV, up(RV)], -1); lip(b, [R2, Z2], [RV, up(RV)], 1)
    } else strip(C, a, b, [R2, Z1], [R2, Z2], [-1, 0])
    if (hi) {
      const dr = (R3 - R2) / HIGH
      for (let i = 0; i < HIGH; i++) {
        const ra = R2 + i * dr, rb = ra + dr
        if (ra >= end - 0.01 || rb <= r0 + 0.01) continue
        const s = Math.max(ra, r0), e = Math.min(rb, end)
        strip(seat, a, b, [s, up(ra)], [e, up(ra)], [0, 1]); if (rb <= end + 0.01) strip(seat, a, b, [e, up(ra)], [e, up(rb)], [-1, 0])
      }
      // where the pit's edge falls inside a row, close the step behind it
      if (v) { const i = Math.floor((RV - R2) / dr); wallAt(C, a, [[RV, up(R2 + i * dr)], [RV, up(RV)], [RV - 0.01, up(RV)]], 1) }
    } else strip(seat, a, b, [r0, up(r0)], [end, up(end)], [-SL, 1])
    // the board behind the last row, seen from both sides, and the concrete lid over the concourse
    if (!inBox(a)) {
      strip(standing(a) ? C : Y, a, b, [R3, up(R3)], [R3, up(R3) + 1.2], [-1, 0])
      if (!hi) strip(C, a, b, [R3, up(R3) + 1.2], [38.7, HEAD + 0.05], [1, 1])
      else {
      strip(C, a, b, [R3, up(R3) + 1.2], [R3 + 0.25, up(R3) + 1.2], [0, 1])
      strip(C, a, b, [R3 + 0.25, HEAD + 0.05], [R3 + 0.25, up(R3) + 1.2], [1, 0]); strip(C, a, b, [R3 + 0.25, HEAD + 0.05], [38.7, HEAD + 0.05], [0, 1])
      }
    }
    // from outside: underside of the stand, dark louvred wall, yellow kiosks, deck
    if (a.side !== 'E') {
      strip(C, a, b, [38.7, HEAD], [R3, HEAD], [0, -1]); strip(C, a, b, [R3, HEAD], [WALL, HEAD - (R3 - WALL) * SL], [SL, -1])
      const zt = HEAD - (R3 - WALL) * SL
      if (!hi) { strip(D, a, b, [WALL, 7.3], [WALL, zt], [1, 0]); strip(Y, a, b, [WALL, DECK], [WALL, 7.3], [1, 0]) }
      else { strip(D, a, b, [WALL, 7.6], [WALL, zt], [1, 0]); strip(Y, a, b, [WALL, 6.8], [WALL, 7.6], [1, 0]); strip(D, a, b, [WALL, DECK], [WALL, 6.8], [1, 0]) }
      strip(C, a, b, [WALL, DECK], [40.7, DECK], [0, 1])
      const street = (a.side === 'NE' && a.k < 45) || (a.side === 'SE' && a.k >= 45)
      if (street) { strip(C, a, b, [40.7, DECK - 0.45], [40.7, DECK], [1, 0]); strip(D, a, b, [40.7, 0], [40.7, DECK - 0.45], [1, 0]) } else strip(C, a, b, [40.7, 0], [40.7, DECK], [1, 0])
      // the flat bottom under the deck, which also tells the map that the bowl stands on one level
      for (const [q, w] of (hi ? [[WALL, 28], [28, 34], [34, 40.7]] : [[WALL, 40.7]])) strip(C, a, b, [q, 0], [w, 0], [0, -1])
      if (hi) { // yellow kiosk fronts and the railing of the deck
        for (const [u, w] of len2(a, b) > 5 ? [[0.12, 0.4], [0.56, 0.86]] : [[0.1, 0.9]]) {
          const q = (t: number, z: number): V3 => { const m = mix(pt(a, WALL + 0.06, z), pt(b, WALL + 0.06, z), t); return m }
          poly(Y, [q(u, DECK), q(w, DECK), q(w, 6.75), q(u, 6.75)], [a.d[0], a.d[1], 0])
        }
        for (const z of [DECK + 0.55, DECK + 1.1]) bar(C, pt(a, 40.55, z), pt(b, 40.55, z), 0.07, 3)
        bar(C, pt(a, 40.55, DECK), pt(a, 40.55, DECK + 1.1), 0.09, 3)
      }
    }
  })
  // aisles: a strip a hand above the row edges, with a rail; in the simple model only a line
  const aisle = (s: St, off: number, r0: number, r1: number, z: (r: number) => number, p: Part) => {
    const t: V3 = [-s.d[1], s.d[0], 0], q = (r: number, u: number, h: number) => add(pt(s, r, z(r) + h), t, off + u), n: V3 = [-s.d[0] * SL, -s.d[1] * SL, 1]
    if (hi) {
      poly(p, [q(r0, -0.6, 0.08), q(r1, -0.6, 0.08), q(r1, 0.6, 0.08), q(r0, 0.6, 0.08)], n)
      poly(p, [q(r0, -0.6, -0.1), q(r0, 0.6, -0.1), q(r0, 0.6, 0.08), q(r0, -0.6, 0.08)], [-s.d[0], -s.d[1], 0]) // its front edge, seen from below
      for (const u of r1 - r0 > 9 ? [-0.7, 0.7] : [0.7]) { bar(C, q(r0, u, 0.75), q(r1, u, 0.75), 0.07, 3); for (let i = 0; i <= 2; i += r1 - r0 > 9 ? 1 : 2) { const r = r0 + ((r1 - r0) * i) / 2; bar(C, q(r, u, 0), q(r, u, 0.75), 0.07, 3) } }
    } else poly(p === Y && !standing(s) ? C : p, [q(r0, -0.25, 0.07), q(r1, -0.25, 0.07), q(r1, 0.25, 0.07), q(r0, 0.25, 0.07)], n)
  }
  const at = (side: Side, k: number): St => side === 'E' ? { c: [CX, k], d: [1, 0], side, k } : side === 'W' ? { c: [-CX, -k], d: [-1, 0], side, k } : side === 'N' ? { c: [-k, CY], d: [0, 1], side, k } : { c: [k, -CY], d: [0, -1], side, k }
  const low = (r: number) => W0 + (r - R0) * SLOW
  for (const side of ['E', 'W', 'N', 'S'] as Side[]) for (const v of side === 'E' || side === 'W' ? VEW : VNS) for (const e of [-1, 1]) {
    const k = v + e * (VW + 0.75)
    if (Math.abs(k) > (side === 'E' || side === 'W' ? CY : CX) - 0.7) continue
    const boxed = side === 'E' && Math.abs(k) < BOX
    aisle(at(side, k), 0, R2 + 0.05, boxed ? RB - 0.1 : R3 - 0.1, up, Y)
    if (e > 0 && hi && Math.abs(k) < GATE - 1) aisle(at(side, k), 0, R0 + 0.05, R1 - 0.05, low, Y)
  }
  // ---- seats in other colours lie a hand above the row edges
  const dye = (p: Part, side: Side, k0: number, k1: number, r0: number, r1: number, z: (r: number) => number, h = 0.08) => {
    const [a, b] = [at(side, k0), at(side, k1)]
    poly(p, [pt(a, r0, z(r0) + h), pt(b, r0, z(r0) + h), pt(b, r1, z(r1) + h), pt(a, r1, z(r1) + h)], [-a.d[0] * SL, -a.d[1] * SL, 1])
  }
  // D R E S D E N on the west stand, nine rows high; the reader looks west, so his left is south (k grows southwards)
  const FONT: Record<string, string[]> = {
    D: ['11110', '11011', '11001', '11001', '11001', '11001', '11001', '11011', '11110'], R: ['11110', '11011', '11001', '11011', '11110', '11100', '11110', '11011', '11001'],
    E: ['11111', '11111', '11000', '11000', '11110', '11110', '11000', '11111', '11111'], S: ['01111', '11111', '11000', '11100', '01110', '00111', '00011', '11111', '11110'],
    N: ['11001', '11001', '11101', '11101', '11111', '10111', '10111', '10011', '10011'],
  }
  const RL0 = 20.2, RL1 = 28.6
  ;[...'DRESDEN'].forEach((c: string, i: number) => {
    const y = [-36.6, -24.8, -12.5, 0, 12.5, 24.8, 36.8][i], w = c === 'N' || c === 'D' ? 5.4 : i === 2 ? 4.4 : 3.7 // the narrow ones stand between two aisles
    FONT[c].forEach((row: string, j: number) => {
      const step = (RL1 - RL0) / 9, r1 = RL1 - j * step
      for (const m of row.matchAll(/1+/g)) {
        const u0 = y - w / 2 + (w * m.index!) / 5, u1 = u0 + (w * m[0].length) / 5
        dye(D, 'W', -u1, -u0, r1 - step * (hi ? 0.82 : 1), r1, up)
      }
    })
  })
  // black seats in the lower rows, denser towards the pitch
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const dr = (R1 - R0) / LOW
  for (const side of ['E', 'W', 'S'] as Side[]) {
    const len = side === 'S' ? CX : GATE - 0.6
    if (!hi) { dye(D, side, -len, len, R0 + 0.05, R0 + dr * 1.3, low, 0.16)
      const [a, b] = [at(side, -len), at(side, len)], z = low(R0 + 0.05) // its front edge, seen from the pitch
      poly(D, [pt(a, R0 + 0.05, z - 0.05), pt(b, R0 + 0.05, z - 0.05), pt(b, R0 + 0.05, z + 0.16), pt(a, R0 + 0.05, z + 0.16)], [-a.d[0], -a.d[1], 0])
      const r = R0 + dr * 1.3
      poly(D, [pt(a, r, low(r) - 0.05), pt(b, r, low(r) - 0.05), pt(b, r, low(r) + 0.16), pt(a, r, low(r) + 0.16)], [a.d[0], a.d[1], 0])
      for (const [s, o] of [[a, b], [b, a]]) poly(D, [pt(s, R0 + 0.05, z - 0.05), pt(s, r, low(r) - 0.05), pt(s, r, low(r) + 0.16), pt(s, R0 + 0.05, z + 0.16)], [s.c[0] - o.c[0], s.c[1] - o.c[1], 0])
      continue
    }
    for (let i = 0; i < LOW; i++) {
      const run: number[] = [] // neighbours in one row lie in one sheet
      const lay = () => {
        if (!run.length) return
        const k0 = run[0], k1 = run[run.length - 1] + 1, a = at(side, k0), b = at(side, k1), r = R0 + i * dr + 0.1, z = low(r) + 0.08, foot = W0 - 0.05
        dye(D, side, k0, k1, r, R0 + (i + 1) * dr - 0.04, low)
        if (i === 0) poly(D, [pt(a, r, foot), pt(b, r, foot), pt(b, r, z), pt(a, r, z)], [-a.d[0], -a.d[1], 0]) // front, seen from the pitch
        run.length = 0
      }
      for (let k = -len + 0.3; k < len - 1.2; k += 1.1) {
        const free = !(side === 'S' ? VNS : VEW).some((v: number) => k < v + VW + 1.55 && k + 1 > v + VW - 0.05)
        if (free && rnd() < [0.8, 0.55, 0.36, 0.24, 0.17, 0.12, 0.09, 0.07][i]) { run.push(k) } else lay()
      }
      lay()
    }
  }
  // the club's crest on the south stand: a black stripe, the shield, the D. u runs to the reader's right, who looks south.
  {
    const q = (u: number, r: number, h: number): V3 => [0.6 - u, -(CY + r), up(r) + h], n: V3 = [0, SL, 1]
    const fill = (p: Part, ring: XY[], h: number) => { for (const t of triangulate(ring)) poly(p, t.map((v: XY) => q(v[0], v[1], h)), n) }
    fill(D, [[-4, R2 + 0.2], [4.2, R2 + 0.2], [4.2, R3 - 0.2], [-4, R3 - 0.2]], 0.08)
    const shield: XY[] = [[-8, 27.6], [-3.4, 30.2], [0, 30.6], [6.6, 28.2], [7.2, 24], [4.6, 18.4], [0.4, 15.4], [-3.6, 19.2], [-6.4, 23.4]]
    const inset = (k: number) => shield.map(([u, r]: XY): XY => [u * k + 0.1 * (1 - k), 23.6 + (r - 23.6) * k])
    const o = inset(0.95), m = inset(0.83)
    fill(D, shield, 0.16)
    o.forEach((a: XY, i: number) => { const j = (i + 1) % o.length; fill(S, [a, o[j], m[j], m[i]], 0.24) })
    fill(S, [[-3.6, 28], [-1.2, 28], [0.3, 19.4], [-1.9, 19.4]], 0.24)
    for (const g of [[[-1.2, 28], [2.6, 27], [4.1, 24.8], [2.2, 24.8], [1.4, 25.9], [-0.95, 26.4]], [[4.1, 24.8], [3.3, 21], [1.2, 19.2], [0.3, 19.4], [0, 21], [1.4, 21.6], [2.2, 24.8]]] as XY[][]) fill(S, g, 0.24)
  }

  // ============================================================== main stand: two storeys of boxes
  {
    const y0 = -BOX, y1 = BOX, x1 = CX + RB, x2 = CX + 23.6, xb = CX + 38.7, zr = up(RB)
    const wall = (p: Part, x: number, a: number, b: number, z0: number, z1: number) => poly(p, [[x, a, z0], [x, b, z0], [x, b, z1], [x, a, z1]], [-1, 0, 0])
    wall(D, x1, y0, y1, zr - 0.5, 13.0)
    box(Y, x1 - 0.5, x1, y0, y1, 13.0, 14.2, 'wnsb'); poly(Y, [[x1 - 0.5, y0, 14.2], [x1, y0, 14.2], [x1, y1, 14.2], [x1 - 0.5, y1, 14.2]], [0, 0, 1])
    poly(C, [[x1, y0, 14.2], [x2, y0, 14.2], [x2, y1, 14.2], [x1, y1, 14.2]], [0, 0, 1])
    wall(D, x2, y0, y1, 14.2, 17.2); wall(S, x2, y0, y1, 17.2, 21.8)
    poly(C, [[x2, y0, 21.8], [xb, y0, 21.8], [xb, y1, 21.8], [x2, y1, 21.8]], [0, 0, 1])
    poly(C, [[xb, y0, HEAD], [xb, y1, HEAD], [xb, y1, 21.8], [xb, y0, 21.8]], [1, 0, 0])
    for (const [y, n] of [[y0, -1], [y1, 1]]) {
      poly(D, [[x1, y, zr - 0.5], [x2, y, up(23.6) - 0.5], [x2, y, 17.2], [x2, y, 14.2], [x1, y, 14.2]], [0, n, 0])
      poly(S, [[x2, y, up(23.6) - 0.5], [CX + R3, y, up(R3) - 0.5], [CX + R3, y, 21.8], [x2, y, 21.8]], [0, n, 0])
      poly(S, [[CX + R3, y, up(R3) - 0.5], [CX + R3, y, 21.8], [xb, y, 21.8], [xb, y, HEAD]], [0, n, 0])
    }
    if (hi) {
      for (let y = y0 + 2; y < y1; y += 4) { wall(S, x1 - 0.06, y, y + 0.35, zr, 13.0); wall(C, x1 - 0.06, y + 1.9, y + 2.05, zr, 13.0); wall(S, x2 - 0.06, y, y + 0.35, 14.2, 17.2); wall(C, x2 - 0.06, y + 1.9, y + 2.05, 14.2, 17.2) }
      for (let z = 17.8; z < 21.5; z += 0.6) wall(C, x2 - 0.05, y0, y1, z, z + 0.08)
      for (let y = y0 + 1; y < y1 - 7; y += 8) box(Y, x1 + 0.7, x1 + 1.2, y, y + 7.4, 14.2, 15.0, 'wtens')
    }
  }

  // ============================================================== glass front on Lennéstraße
  {
    const GY = 64.4, XF = CX + COL, zb = 4.9, zt = 18, g = (y: number, t: number, o = 0): V3 => [75.6 + 1.6 * t + o, y, zb + (zt - zb) * t]
    // street level, set back behind white columns; the slab over it
    poly(D, [[XF, -CY, 0], [XF, CY, 0], [XF, CY, 4.35], [XF, -CY, 4.35]], [1, 0, 0])
    box(C, XF - 2, 75.7, -GY, GY, 4.35, zb, 'nsetb')
    // behind the glass: back wall, floors, lid
    poly(C, [[XF, -CY, zb], [XF, CY, zb], [XF, CY, 17.6], [XF, -CY, 17.6]], [1, 0, 0])
    for (const s of [-1, 1]) {
      const y = s * CY // closes the building against the open concourse of the corner
      poly(D, [[CX + WALL, y, zb], [XF, y, zb], [XF, y, 17.6], [CX + R3, y, 17.85], [CX + WALL, y, HEAD - (R3 - WALL) * SL]], [0, s, 0])
      poly(D, [[XF, y, 0], [CX + 40.7, y, 0], [CX + 40.7, y, 4.35], [XF, y, 4.35]], [0, -s, 0]) // end of the corner's street wall
    }
    for (const z of [9.2, 13.5]) box(C, XF, 75.3 + 1.6 * (z - zb) / 13.1, -CY, CY, z - 0.35, z, 'nsetb')
    box(C, XF, 76.95, -CY, CY, 17.25, 17.6, 'nsetb')
    for (const [z0, z1] of [[5.6, 8.3], [9.8, 12.6], [14.1, 16.8]]) poly(D, [[XF + 0.06, -CY, z0], [XF + 0.06, CY, z0], [XF + 0.06, CY, z1], [XF + 0.06, -CY, z1]], [1, 0, 0])
    // grey wall over the terrace, up to the soffit
    const xw = CX + 40.6, zw = HEAD + ((40.6 - 38.7) * (EAVE - HEAD)) / 6.2
    poly(C, [[xw, -CY, 17.6], [xw, CY, 17.6], [xw, CY, zw + 0.02], [xw, -CY, zw + 0.02]], [1, 0, 0])
    for (const y of [-CY, CY]) poly(C, [[CX + R3, y, 17.85], [XF, y, 17.6], [xw, y, 17.6], [xw, y, zw + 0.02], [CX + 38.7, y, HEAD], [CX + R3, y, HEAD]], [0, y, 0]) // and its end
    poly(L, [g(-GY, 0), g(GY, 0), g(GY, 1), g(-GY, 1)], [1, 0, 0])
    const rows = hi ? 9 : 3, posts = hi ? 31 : 6
    for (let i = 0; i <= rows; i++) { const w = i % 3 === 0 || !hi ? 0.22 : 0.09; bar(S, g(-GY - 0.05, i / rows, 0.08), g(GY + 0.05, i / rows, 0.08), w, hi ? 4 : 3, true) }
    for (let i = 0; i <= posts; i++) { const y = -GY + (2 * GY * i) / posts, e = i === 0 || i === posts; bar(D, g(y, 0, -0.12), g(y, 1, -0.12), e ? 0.3 : 0.1, 3, e && !hi) }
    for (let y = -CY; y < CY + 1; y += (2 * CY) / (hi ? 13 : 6)) { bar(S, [74.6, y, 0], [74.6, y, 4.35], 0.55, hi ? 6 : 4) }
    if (hi) for (let y = -CY + 2; y < CY - 3; y += 4.16) if (Math.abs(y) > 7) poly(L, [[XF + 0.07, y, 1.2], [XF + 0.07, y + 3.6, 1.2], [XF + 0.07, y + 3.6, 4], [XF + 0.07, y, 4]], [1, 0, 0])
    // the name, 27 m long
    write(S, hi ? 'RUDOLF-HARBIG-STADION' : 'RUDOLF-HARBIG-STADION', 7.7, 35, 1.9, 0.33, (u: number, v: number, w: number) => g(u, (15 - zb + v) / 13.1, 0.22 + w), hi)
    if (hi) write(S, 'HIER IST HEIMAT.', 26, 35, 0.72, 0.15, (u: number, v: number, w: number) => g(u, (13.86 - zb + v) / 13.1, 0.22 + w), hi)
  }

  // gate letters on the dark wall, as photos of the two street corners show them
  if (hi) for (const [text, side, deg, wd] of [['C', 'SE', 7, 1.1], ['D4', 'SE', 37, 2.2], ['E1-E5', 'SE', 66, 4.2], ['J1', 'NE', 66, 1.8], ['J4', 'NE', 50, 1.8]] as [string, Side, number, number][]) {
    const w = ((deg + (side === 'SE' ? 270 : 0)) * Math.PI) / 180, base = Math.floor(deg / 15) * 15 + 7.5 + (side === 'SE' ? 270 : 0), bn = (base * Math.PI) / 180
    const n: V3 = [Math.cos(bn), Math.sin(bn), 0], t: V3 = [-n[1], n[0], 0], dist = WALL * Math.cos((7.5 * Math.PI) / 180), c: V3 = [CX, side === 'SE' ? -CY : CY, 0], off = WALL * Math.sin(w - bn)
    write(Y, text, -wd / 2, wd / 2, 1.3, 0.24, (u: number, v: number, k: number) => add(add([c[0], c[1], 8 + v], n, dist + k + 0.02), t, u + off), true)
  }

  // ============================================================== the pitch
  {
    const apron = SHELL.map((s: St) => pt(s, R0 + 0.02, PITCH - 0.1))
    for (const t of triangulate(apron.map((v: V3): XY => [v[0], v[1]]))) poly(C, t.map((v: XY): V3 => [v[0], v[1], PITCH - 0.1]), [0, 0, 1])
    box(G, -36.9, 36.9, -55.7, 55.7, PITCH - 0.1, PITCH, 'nsewt')
    const lw = hi ? 0.16 : 0.3, z = PITCH + 0.06
    const line = (x0: number, y0: number, x1: number, y1: number) => poly(S, [[Math.min(x0, x1) - lw / 2, Math.min(y0, y1) - lw / 2, z], [Math.max(x0, x1) + lw / 2, Math.min(y0, y1) - lw / 2, z], [Math.max(x0, x1) + lw / 2, Math.max(y0, y1) + lw / 2, z], [Math.min(x0, x1) - lw / 2, Math.max(y0, y1) + lw / 2, z]], [0, 0, 1])
    const X = 34, Q = 52.5
    line(-X, -Q, -X, Q); line(X, -Q, X, Q); line(-X + lw, 0, X - lw, 0)
    for (const s of [-1, 1]) {
      line(-X + lw, s * Q, X - lw, s * Q); line(-20.16, s * (Q - lw), -20.16, s * (Q - 16.5)); line(20.16, s * (Q - lw), 20.16, s * (Q - 16.5)); line(-20.16 + lw, s * (Q - 16.5), 20.16 - lw, s * (Q - 16.5))
      if (hi) {
        line(-9.16, s * (Q - lw), -9.16, s * (Q - 5.5)); line(9.16, s * (Q - lw), 9.16, s * (Q - 5.5)); line(-9.16 + lw, s * (Q - 5.5), 9.16 - lw, s * (Q - 5.5))
        for (const x of [-3.66, 3.66]) bar(S, [x, s * Q, PITCH], [x, s * Q, PITCH + 2.44], 0.14, 4)
        bar(S, [-3.73, s * Q, PITCH + 2.44], [3.73, s * Q, PITCH + 2.44], 0.14, 4, true)
      }
    }
    const N = hi ? 28 : 12
    for (let i = 0; i < N; i++) {
      const a = (2 * Math.PI * i) / N, b = (2 * Math.PI * (i + 1)) / N, q = (w: number, r: number): V3 => [Math.cos(w) * r, Math.sin(w) * r, z + 0.001]
      if (Math.abs(Math.sin((a + b) / 2)) < 0.01) continue
      poly(S, [q(a, 9.15 - lw / 2), q(b, 9.15 - lw / 2), q(b, 9.15 + lw / 2), q(a, 9.15 + lw / 2)], [0, 0, 1])
    }
  }
  for (const p of [C, S, D, Y, G, L]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i])
  return { C, S, D, Y, G, L, lamp }
}

/** A line of capitals between u0 and u1, `h` high, on a face given by `at`. */
function write(p: Part, text: string, u0: number, u1: number, h: number, width: number, at: (u: number, v: number, w: number) => V3, hi: boolean) {
  const g: Record<string, Pt[][]> = {
    U: [[[0, 1], [0, 0.25], [0.18, 0.03], [0.44, 0.03], [0.62, 0.25], [0.62, 1]]], F: [[[0, 0], [0, 1], [0.52, 1]], [[0, 0.52], [0.46, 0.52]]], M: [[[0, 0], [0, 1], [0.38, 0.35], [0.76, 1], [0.76, 0]]],
    A: [[[0, 0], [0.36, 1], [0.72, 0]], [[0.14, 0.3], [0.58, 0.3]]], '-': [[[0, 0.45], [0.3, 0.45]]], B: [[[0, 0], [0, 1], [0.42, 1], [0.56, 0.78], [0.42, 0.54], [0, 0.54]], [[0.42, 0.54], [0.6, 0.28], [0.42, 0], [0, 0]]],
    L: [[[0, 1], [0, 0], [0.5, 0]]], S: [[[0.56, 0.88], [0.32, 1], [0.06, 0.86], [0.1, 0.6], [0.52, 0.4], [0.55, 0.14], [0.3, 0], [0, 0.12]]], T: [[[0, 1], [0.64, 1]], [[0.32, 1], [0.32, 0]]],
    D: [[[0, 0], [0, 1], [0.32, 1], [0.62, 0.72], [0.62, 0.28], [0.32, 0], [0, 0]]], R: [[[0, 0], [0, 1], [0.42, 1], [0.58, 0.77], [0.42, 0.5], [0, 0.5]], [[0.34, 0.5], [0.6, 0]]],
    O: [[[0.22, 0], [0, 0.26], [0, 0.74], [0.22, 1], [0.48, 1], [0.7, 0.74], [0.7, 0.26], [0.48, 0], [0.22, 0]]], H: [[[0, 0], [0, 1]], [[0.62, 0], [0.62, 1]], [[0, 0.52], [0.62, 0.52]]], I: [[[0, 0], [0, 1]]],
    G: [[[0.62, 0.84], [0.4, 1], [0.2, 1], [0, 0.74], [0, 0.26], [0.2, 0], [0.4, 0], [0.62, 0.18], [0.62, 0.46], [0.36, 0.46]]], N: [[[0, 0], [0, 1], [0.62, 0], [0.62, 1]]], E: [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.52], [0.44, 0.52]]],
    C: [[[0.6, 0.84], [0.4, 1], [0.2, 1], [0, 0.74], [0, 0.26], [0.2, 0], [0.4, 0], [0.6, 0.16]]], J: [[[0.45, 1], [0.45, 0.2], [0.28, 0], [0.1, 0], [0, 0.18]]], '.': [[[0, 0], [0, 0.14]]],
    '1': [[[0, 0.78], [0.22, 1], [0.22, 0]]], '4': [[[0.44, 0], [0.44, 1], [0, 0.3], [0.6, 0.3]]], '5': [[[0.5, 1], [0.05, 1], [0, 0.55], [0.35, 0.6], [0.55, 0.32], [0.34, 0], [0, 0.08]]],
  }
  const wd = (c: string) => (c === ' ' ? 0.1 : Math.max(...g[c].flat().map((q: Pt) => q[0]))), total = [...text].reduce((s: number, c: string) => s + wd(c), 0)
  const k = h * 0.84, gap = (u1 - u0 - total * k) / Math.max(1, text.length - 1)
  let u = text.length === 1 ? (u0 + u1 - total * k) / 2 : u0
  for (const c of text) {
    if (c !== ' ') {
      const lines = g[c].map((l: Pt[]) => l.map((q: Pt): Pt => [u + q[0] * k, q[1] * h]))
      if (hi) strokes(p, lines, { width, depth: 0.15, place: at, back: true })
      else { // flat bars, no sides
        const flat = new Part(); strokes(flat, lines, { width, depth: 0.1, place: at }); const F = add(at(0, 0, 1), at(0, 0, 0), -1)
        for (let i = 0; i < flat.pos.length; i += 9) { const v = [0, 3, 6].map((j: number): V3 => [flat.pos[i + j], -flat.pos[i + j + 2], flat.pos[i + j + 1]]), n = unit(crs(add(v[1], v[0], -1), add(v[2], v[0], -1))); if (dot(n, F) > 0.7) poly(p, v, F) }
      }
    }
    u += wd(c) * k + gap
  }
}

if (import.meta.main) {
  // At night the name on the glass glows white and the concourse under the stands is dimly lit; the rest stays dark.
  const sign = (p: V3) => (p[0] > 76.55 && p[2] > 13.4 && p[2] < 17.2 && p[1] > 7 && p[1] < 36 ? 1 : 0)
  const concourse = (p: V3) => {
    const r = Math.hypot(Math.max(0, Math.abs(p[0]) - CX), Math.max(0, Math.abs(p[1]) - CY))
    return r > 21.9 && r < 22.6 && p[2] > 4.8 && p[2] < 9.9 && !(p[0] > 50 && Math.abs(p[1]) < CY) ? 0.55 : 0
  }
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-stadion${detail ? '.detail' : ''}.glb`, 'dresden-stadion', [
      { part: m.C, material: finish('stadium-concrete', 0xb0afa9) },
      { part: m.S, material: { ...finish('stadium-sheet', 0xdedcd6), floodlight: sign } },
      { part: m.D, material: { ...finish('stadium-dark', 0x4a4f57), floodlight: concourse } },
      { part: m.Y, material: { ...finish('stadium-yellow', 0xe3b041), floodlight: concourse } },
      { part: m.G, material: finish('grass', 0x7fa45c) },
      { part: m.L, material: { name: 'glass', color: 0x466f70, roughness: 0.2, opacity: 0.5, doubleSided: true } },
      { part: m.lamp, material: FLOODLIGHT },
    ])
  }
}
