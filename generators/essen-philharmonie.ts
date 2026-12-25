/**
 * Philharmonie Essen (Saalbau; rebuilt from 1949, reopened 2004): the concert hall under its
 * copper mansard, the curved foyer round its west end, the long south wing with the red portico
 * to the plaza, the glass pavilion in the east and the park entrance in the north.
 *
 * Frame: survey metres from 7.01067, 51.44590, u along the hall to the east-south-east, v to the
 * north-north-east, z over 96.64 m a.s.l.; `Out` moves them to the model's own frame (OX, OY, G).
 * Placed at bearing 26.64 (the v axis).
 *
 * Sources
 * - OSM way/25716223 (outline), way/1214067107 (glass pavilion, a part of it), way/165491033
 *   (canopy at the park entrance), way/165491034 (terrace over it), ODbL.
 *   https://www.openstreetmap.org/way/25716223
 * - Geobasis NRW, dl-de/zero-2-0, https://www.opengeodata.nrw.de/produkte/geobasis/
 *   DOM and DGM (1 m), DOP orthophoto (0.1 m), LoD2.
 * - Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>):
 *   Steffen Schmitz, CC BY-SA 4.0: "Essen, Saalbau, 2017-04 CN-01.jpg" to "CN-10.jpg"
 *     (01, 02, 08, 09 west front; 03, 10 hall from the south-west; 04 to 07 from the park)
 *   Wiki05, CC BY-SA 3.0: "Saalbau, Essen.JPG" (from the RWE tower, north-east),
 *     "Stadtgarten Essen von oben.JPG" (same place, wider)
 *   Thomas Robbin, CC BY-SA 3.0: "Saalbau Essen 01.jpg" (north, dusk), "Saalbau Essen 02.jpg" (curved west end, night)
 *   Jean Housen, CC BY-SA 4.0: "20181007 essen016.jpg" (north)
 *   Островский Александр, Киев, CC BY-SA 3.0: "NRW, Essen, Sudviertel - Philharmonie.jpg" (north)
 *
 * Measured: plan, roof heights and the mansard's profile (DOM, orthophoto); windows of the west
 * front, the hall's long sides, the north front, the southern half of the curve and the upper east
 * windows (photos with cameras fitted to the plan).
 * Estimated: depth of portico, reveals and loggia; the northern half of the curve, continued with
 * the same bays; the stair window's place on the north side; the lower east windows north of
 * v = -26, hidden by trees, continued with the bays beside them.
 * Not seen in any open photo: the south end (blank; the hotel stands against it).
 * Changed for the map: sills of the park entrance are up to 0.5 m higher, the map's terrain does
 * not have the sunken forecourt. The season poster on the north front is a blank board.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'essen-philharmonie'
type XY = [number, number]
/** The anchor in the survey frame. */
const OX = -6, OY = 4
/** Model height of survey height 0 (96.64 m a.s.l.): y = 0 is the map's lowest ground, at the park entrance in the north. */
const G = -1.0
const BASE = -G

// ===== Heights and plan, metres in the survey frame =========================
const PLAZA = 4.2, FLOOR = 4.8, TERRACE = 5.2
const LOW = 14, BLOCK = 17.4, ATTIC = 16.1, EAVE = 20.95
/** North and south line of the foyer ring, and the hall's walls. */
const N = 49.3, S = 7.6, HN = 42.3, HS = 14.3, HE = 6.5
const MID = 28.3

/** Points on the west front's curve: circle of radius r about (cu, MID), from the southern to the northern end. */
function arc(cu: number, r: number, half: number, n: number): XY[] {
  const a = Math.asin(half / r)
  return Array.from({ length: n + 1 }, (_, i): XY => { const t = -a + (2 * a * i) / n; return [cu - r * Math.cos(t), MID + r * Math.sin(t)] })
}

// ===== Triangulation (from essen-sanaa-gebaeude.ts) =========================
const area = (r: XY[]) => r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0)
const orient = (r: XY[], ccw: boolean) => (area(r) > 0 === ccw ? r : [...r].reverse())
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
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


class Out {
  constructor(public part: Part) {}
  /** A triangle that faces `n`. */
  tri(a: V3, b: V3, c: V3, n: V3) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    if (Math.hypot(...m) < 1e-5) return
    const q = (p: V3): V3 => [p[0] - OX, p[1] - OY, p[2] + G]
    if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] >= 0) this.part.tri(q(a), q(b), q(c)); else this.part.tri(q(a), q(c), q(b))
  }
  quad(a: V3, b: V3, c: V3, d: V3, n: V3) { this.tri(a, b, c, n); this.tri(a, c, d, n) }
  flat(p: XY[], z: number, up = 1, holes: XY[][] = []) { for (const t of triangulate(p, holes)) this.tri([...t[0], z], [...t[1], z], [...t[2], z], [0, 0, up]) }
  face(a: XY, b: XY, z0: number, z1: number, n: XY) { this.quad([...a, z0], [...b, z0], [...b, z1], [...a, z1], [n[0], n[1], 0]) }
  /** The sides of a prism over a plan polygon, facing out. */
  sides(p: XY[], z0: number, z1: number) { const r = orient(p, true); r.forEach((a, i) => { const b = r[(i + 1) % r.length]; this.face(a, b, z0, z1, [b[1] - a[1], a[0] - b[0]]) }) }
  prism(p: XY[], z0: number, z1: number, bottom = false) { this.sides(p, z0, z1); this.flat(p, z1); if (bottom) this.flat(p, z0, -1) }
  /** A box from corner to corner. */
  box(u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, bottom = false) { this.prism(rect(u0, u1, v0, v1), z0, z1, bottom) }
}
const rect = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]

/** The path moved sideways by `d` (to its left for side = 1), corners mitred. */
function offset(p: XY[], d: number, side: number, closed: boolean): XY[] {
  const n = p.length, nor = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(-(b[1] - a[1]) / l) * side, ((b[0] - a[0]) / l) * side] }
  return p.map((q, i) => {
    const a = closed || i > 0 ? nor(p[(i + n - 1) % n], q) : nor(q, p[i + 1]), b = closed || i < n - 1 ? nor(q, p[(i + 1) % n]) : a
    const k = d / Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1])
    return [q[0] + (a[0] + b[0]) * k, q[1] + (a[1] + b[1]) * k]
  })
}

/** An opening: centre along the wall (its u or v), sill, width, height. */
type Open = { c: number; z: number; w: number; h: number; of?: 'window' | 'pale' | 'dark' | 'red'; frame?: 'stone' | 'dark'; deep?: number; posts?: number[]; bars?: number[]; red?: number; cut?: boolean; jamb?: number }
/** Three tall windows side by side, the middle one wider: the building's motif. */
const triple = (c: number, z: number, h: number, step: number, side: number, mid: number, more: Partial<Open> = {}): Open[] => [
  { c: c - step, z, w: side, h, bars: [h * 0.25], ...more }, { c, z, w: mid, h, posts: [mid / 2], bars: [h * 0.25], ...more }, { c: c + step, z, w: side, h, bars: [h * 0.25], ...more },
]

function build(detail: boolean) {
  const P = { stone: new Part(), copper: new Part(), dark: new Part(), window: new Part(), red: new Part(), pale: new Part() }
  const O = Object.fromEntries(Object.entries(P).map(([k, p]) => [k, new Out(p)])) as Record<keyof typeof P, Out>
  const { stone, copper, dark, window, red, pale } = O

  /** A closed panel on a wall face, standing from depth `b0` out to `d`. */
  type At = (s: number, z: number, d: number) => V3
  const panel = (to: Out, Q: At, n: V3, s0: number, s1: number, z0: number, z1: number, d: number, b0: number, sides = [0, 1, 2, 3]) => {
    const c: XY[] = rect(s0, s1, z0, z1), mid = Q((s0 + s1) / 2, (z0 + z1) / 2, b0)
    to.quad(Q(...c[0], d), Q(...c[1], d), Q(...c[2], d), Q(...c[3], d), n)
    for (const j of sides) {
      const p = c[j], q = c[(j + 1) % 4], m = Q((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, b0)
      to.quad(Q(...p, b0), Q(...q, b0), Q(...q, d), Q(...p, d), [m[0] - mid[0], m[1] - mid[1], m[2] - mid[2]])
    }
  }
  /** A straight wall along u or v from a to b facing n, with openings placed by their u or v. */
  function wall(a: XY, b: XY, n: XY, z0: number, z1: number, open: Open[] = [], to = stone) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], k = Math.abs(e[0]) > Math.abs(e[1]) ? 0 : 1, nn: V3 = [n[0], n[1], 0]
    const Q: At = (s, z, d) => [a[0] + e[0] * s + n[0] * d, a[1] + e[1] * s + n[1] * d, z]
    const span = (o: Open) => { const m = (o.c - a[k]) / e[k]; if (m - o.w / 2 < 0.02 || m + o.w / 2 > L - 0.02 || o.z < z0 || o.z + o.h > z1) throw new Error(`opening at ${o.c} is off its wall`); return [m - o.w / 2, m + o.w / 2] }
    const cut = open.filter((o) => detail || o.cut)
    for (const t of triangulate([[0, z0], [L, z0], [L, z1], [0, z1]], cut.map((o) => { const [p, q] = span(o); return rect(p, q, o.z, o.z + o.h) })))
      to.tri(Q(...t[0], 0), Q(...t[1], 0), Q(...t[2], 0), nn)
    for (const o of open) {
      const [p, q] = span(o), t = o.z + o.h, pane = O[o.of ?? 'window'], top = t - (o.red ?? 0)
      if (!cut.includes(o)) { panel(pane, Q, nn, p, q, o.z, top, 0.07, -0.05); if (o.red) panel(red, Q, nn, p, q, top, t, 0.07, -0.05); continue }
      const deep = o.deep ?? 0.25, c = rect(p, q, o.z, t), mid = Q((p + q) / 2, (o.z + t) / 2, 0)
      for (let j = 0; j < 4; j++) {
        const x = c[j], y = c[(j + 1) % 4], m = Q((x[0] + y[0]) / 2, (x[1] + y[1]) / 2, 0)
        to.quad(Q(...x, 0), Q(...y, 0), Q(...y, -deep), Q(...x, -deep), [mid[0] - m[0], mid[1] - m[1], mid[2] - m[2]])
      }
      pane.quad(Q(p, o.z, -deep), Q(q, o.z, -deep), Q(q, t, -deep), Q(p, t, -deep), nn)
      if (o.red) panel(red, Q, nn, p, q, top, t, -0.08, -deep, [0])
      if (!detail) continue
      if (o.of === 'dark') { const m = Math.round(o.h / 0.35); for (let j = 1; j < m; j++) panel(dark, Q, nn, p, q, o.z + (o.h * j) / m - 0.04, o.z + (o.h * j) / m + 0.04, -deep + 0.08, -deep, [0, 2]); continue }
      const f = 0.07, d = -deep + 0.08, fr = O[o.frame ?? 'stone']
      for (const [s0, s1, y0, y1, side] of [[p, p + f, o.z, top, 1], [q - f, q, o.z, top, 3], [p + f, q - f, o.z, o.z + f, 2], [p + f, q - f, top - f, top, 0]]) panel(fr, Q, nn, s0, s1, y0, y1, d, -deep, [side])
      for (const x of o.posts ?? []) panel(fr, Q, nn, p + x - 0.04, p + x + 0.04, o.z + f, top - f, d + 0.02, -deep, [1, 3])
      for (const y of o.bars ?? []) panel(fr, Q, nn, p + f, q - f, o.z + y - 0.035, o.z + y + 0.035, d, -deep, [0, 2])
    }
  }
  /** A moulding swept along a path: `sec` is its section from the outside in, as [distance outward, height over z]. */
  function edge(to: Out, path: XY[], side: number, closed: boolean, z: number, sec: XY[]) {
    const lines = sec.map(([d]) => offset(path, d, side, closed)), n = path.length, V = (k: number, i: number): V3 => [...lines[k][i % n], z + sec[k][1]]
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, l = Math.hypot(path[j][0] - path[i][0], path[j][1] - path[i][1]), o: XY = [(-(path[j][1] - path[i][1]) / l) * side, ((path[j][0] - path[i][0]) / l) * side]
      for (let k = 0; k < sec.length - 1; k++) to.quad(V(k, i), V(k, j), V(k + 1, j), V(k + 1, i), [o[0] * (sec[k + 1][1] - sec[k][1]), o[1] * (sec[k + 1][1] - sec[k][1]), -(sec[k + 1][0] - sec[k][0])])
    }
    if (!closed) for (const i of [0, n - 1]) { const j = i ? i - 1 : 1; for (let k = 1; k < sec.length - 1; k++) to.tri(V(0, i), V(k, i), V(k + 1, i), [path[i][0] - path[j][0], path[i][1] - path[j][1], 0]) }
  }
  /** Copper coping over a pale moulding, the top edge of every wall. */
  const coping = (path: XY[], side: number, closed: boolean, z: number) => {
    edge(copper, path, side, closed, z, detail ? [[0, -0.2], [0.2, -0.2], [0.2, 0], [-0.35, 0.03], [-0.35, -0.5]] : [[0, -0.3], [0.2, 0], [-0.35, 0.03], [-0.35, -0.5]])
    if (detail) edge(stone, path, side, closed, z, [[0, -0.55], [0.09, -0.55], [0.09, -0.2]])
  }
  /** A flat roof block: plain walls on the sides in `w`, roof, coping. */
  const wallTop = (z: number) => z - 0.08
  const rail = (a: XY, b: XY, z: number, h: number, gap = 2.5) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(l / gap)), e: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], w = 0.03
    const bar = (z0: number) => dark.prism([[a[0] + e[1] * w, a[1] - e[0] * w], [b[0] + e[1] * w, b[1] - e[0] * w], [b[0] - e[1] * w, b[1] + e[0] * w], [a[0] - e[1] * w, a[1] + e[0] * w]], z0, z0 + 0.06, true)
    bar(z + h - 0.06); bar(z + h * 0.5)
    for (let i = 0; i <= m; i++) { const u = a[0] + ((b[0] - a[0]) * i) / m, v = a[1] + ((b[1] - a[1]) * i) / m; dark.box(u - 0.04, u + 0.04, v - 0.04, v + 0.04, z - 0.1, z + h - 0.02) }
  }

  // ----- foyer ring round the hall, its west end curved -----
  const on = (s: number, rad = 38.9): XY => [-18.3 - rad * Math.cos(s / 38.9), MID + rad * Math.sin(s / 38.9)]
  /** Bays along the curve (arc length from its apex): six windows, a broad pier, nine more. */
  const bays = [...Array.from({ length: 6 }, (_, i) => -17.3 + 2.13 * i), ...Array.from({ length: 9 }, (_, i) => -1.6 + 2.11 * i)]
  const STOPS = [-21.9, -19.6, ...bays.slice(0, 6), -4.45, ...bays.slice(6), 17.4, 19.6, 21.9], FRONT = STOPS.map((s) => on(s))
  FRONT[0] = [FRONT[0][0], S]; FRONT[FRONT.length - 1] = [FRONT[FRONT.length - 1][0], N]
  const uw = FRONT[0][0]
  const lowN = [1.75, -6.5, -14.7, -22.9, -31].flatMap((c) => [...triple(c, 9.65, 3.15, 2.05, 0.8, 1.75), ...triple(c, 5.45, 3.05, 2.05, 0.8, 1.75)])
  const lowS = [-29, -21.4, -13.7, -6.15].flatMap((c) => [...triple(c, 9.85, 3.05, 2.2, 0.85, 1.8), ...triple(c, 5.0, 4.2, 2.2, 0.85, 1.8, { red: 0.5, bars: [2.3] })])
  /** The tall stair window near the west end of both long sides. */
  const tall = (c: number): Open[] => [c - 2, c, c + 2].map((x) => ({ c: x, z: 8.2, w: 1.55, h: 5, bars: [1.0, 2.7], posts: x === c ? [0.78] : [], deep: 0.6 }))
  const vents: Open[] = [-45.55, -44.3, -42.95].flatMap((c) => [{ c, z: 9.5, w: 0.65, h: 0.8, of: 'dark' as const, deep: 0.12 }, ...(detail ? [{ c, z: 6.1, w: 0.65, h: 0.8, of: 'pale' as const, deep: 0.1 }] : [])])
  const exit: Open[] = [{ c: -37.3, z: 4.5, w: 1.8, h: 2.9, posts: [0.9], bars: [2.1], deep: 0.45 }, { c: -39.1, z: 4.5, w: 0.5, h: 2.9, bars: [2.1], deep: 0.45 }, { c: -35.5, z: 4.5, w: 0.5, h: 2.9, bars: [2.1], deep: 0.45 }].slice(0, detail ? 3 : 1)
  /** The projecting stone frame of the stair windows. */
  const ST = 0.3, sN: [number, number] = [-42.35, -35.65], sS: [number, number] = [-40.7, -33.9]
  wall([5.4, N], [sN[1], N], [0, 1], BASE, wallTop(LOW), lowN); wall([sN[0], N], [uw, N], [0, 1], BASE, wallTop(LOW))
  wall([uw, S], [sS[0], S], [0, -1], BASE, wallTop(LOW), [...vents, { c: -48.05, z: 4.3, w: 1.1, h: 1.9, of: 'dark', deep: 0.12 }]); wall([sS[1], S], [-3.2, S], [0, -1], BASE, wallTop(LOW), lowS)
  wall([sN[1], N + ST], [sN[0], N + ST], [0, 1], BASE, wallTop(LOW), tall(-39)); wall([sS[0], S - ST], [sS[1], S - ST], [0, -1], BASE, wallTop(LOW), [...tall(-37.3), ...exit])
  for (const [p, v, q] of [[sN, N, 1], [sS, S, -1]] as [[number, number], number, number][]) p.forEach((u, i) => stone.face([u, v], [u, v + q * ST], BASE, wallTop(LOW), [i ? 1 : -1, 0]))
  for (let i = 0; i < FRONT.length - 1; i++) {
    const a = FRONT[i], b = FRONT[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), c = (a[1] + b[1]) / 2, w = detail ? 1.35 : 1.25
    wall(a, b, [(a[1] - b[1]) / l, (b[0] - a[0]) / l], BASE, wallTop(LOW), bays.includes(STOPS[i]) ? [10.1, 4.95].map((z) => ({ c, z, w, h: 2.95, posts: [w / 2], bars: [1.45], deep: 0.32 })) : [])
  }
  if (detail) { // string courses, and a rainwater pipe on the broad pier
    for (const [i, j] of [[2, 8], [9, 18]]) for (const z of [8.3, 9.3]) edge(stone, FRONT.slice(i, j + 1), 1, false, z, [[-0.03, -0.1], [0.1, -0.1], [0.1, 0.1], [-0.03, 0.1]])
    for (const s of [-3.1, -17.9]) { const p = on(s, 38.92); copper.box(p[0] - 0.1, p[0] + 0.06, p[1] - 0.07, p[1] + 0.07, BASE, 13.3, true); copper.box(p[0] - 0.18, p[0] + 0.06, p[1] - 0.14, p[1] + 0.14, 13.2, 13.5, true) }
  }
  const EDGE: XY[] = [[-3.2, S], [sS[1], S], [sS[1], S - ST], [sS[0], S - ST], [sS[0], S], ...FRONT, [sN[0], N], [sN[0], N + ST], [sN[1], N + ST], [sN[1], N], [5.33, N]]
  dark.flat([[5.4, S], ...offset(EDGE, -0.25, 1, false), [5.4, N - 0.25]], LOW - 0.25)

  // the raised storey behind the curve: a band of windows under a far-reaching roof
  {
    const m = detail ? 16 : 6, inn = arc(-18.3, 36.9, 11, m), out = arc(-18.3, 38.5, 11.45, m)
    for (let i = 0; i < m; i++) {
      const n: XY = [inn[i][1] - inn[i + 1][1], inn[i + 1][0] - inn[i][0]]
      stone.face(inn[i], inn[i + 1], LOW - 0.4, 14.25, n); window.face(inn[i], inn[i + 1], 14.25, 15.95, n); stone.face(inn[i], inn[i + 1], 15.95, 16.62, n)
    }
    if (detail) for (const [u, v] of inn) stone.box(u - 0.12, u + 0.1, v - 0.09, v + 0.09, 14.1, 16.1)
    for (const q of [-1, 1]) stone.face([inn[0][0], MID + q * 11], [-40, MID + q * 11], LOW - 0.4, 16.62, [0, q])
    const R: XY[] = [[-40, MID - 11.45], ...out, [-40, MID + 11.45]]
    dark.flat(R, 16.95); edge(copper, R, 1, false, 17.0, [[-0.02, -0.45], [0.1, -0.45], [0.1, 0.03], [-0.25, 0.03], [-0.25, -0.2]]); stone.flat(R, 16.61, -1)
  }

  // ----- the hall: tall walls and the copper mansard -----
  const hallN = [1.8, -6.05, -13.85, -21.6, -29.35].flatMap((c, i): Open[] => detail ? triple(c, 14.1, 5.5, 1.72, 0.95, 2.0, { of: 'pale', bars: i % 2 ? [2.2] : [2.45] }) : [{ c, z: 14.1, w: 4.4, h: 5.5, of: 'pale' }])
  const R = 25.95, CU = -19.55
  const ring = (d: number): XY[] => {
    const n = detail ? 20 : 8, half = Math.max(0.0005, MID - HS - d), w = arc(CU, R - d, half, n)
    return [[HE - d, MID - half], ...w, [HE - d, MID + half]]
  }
  const HALL = ring(0), hw = HALL[1][0]
  wall([hw, HS], [HE, HS], [0, -1], LOW - 0.4, EAVE, hallN); wall([HE, HN], [hw, HN], [0, 1], LOW - 0.4, EAVE, hallN)
  stone.face([HE, HS], [HE, HN], LOW - 0.4, EAVE, [1, 0])
  for (let i = 1; i < HALL.length - 2; i++) stone.face(HALL[i], HALL[i + 1], LOW - 0.4, EAVE, [HALL[i][1] - HALL[i + 1][1], HALL[i + 1][0] - HALL[i][0]])
  const SEC: XY[] = detail ? [[-0.3, 20.9], [-0.3, 21.05], [0.6, 21.35], [1.4, 22.5], [2.3, 24.5], [3.3, 26.1], [3.1, 26.18], [3.1, 26.32], [7.5, 28.5], [13.9995, 29.95]] : [[-0.3, 20.9], [-0.3, 21.05], [0.8, 21.6], [2.2, 24.3], [3.3, 26.2], [7.5, 28.5], [13.9995, 29.95]]
  const RINGS = SEC.map(([d]) => ring(d))
  for (let k = 0; k < SEC.length - 1; k++) for (let i = 0; i < HALL.length; i++) {
    const j = (i + 1) % HALL.length, a = RINGS[k][i], b = RINGS[k][j], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    // the ring runs clockwise seen from above, so outside is to its left
    copper.quad([...a, SEC[k][1]], [...b, SEC[k][1]], [...RINGS[k + 1][j], SEC[k + 1][1]], [...RINGS[k + 1][i], SEC[k + 1][1]], l < 1e-6 ? [0, 0, 1] : [(-(b[1] - a[1]) / l) * (SEC[k + 1][1] - SEC[k][1]), ((b[0] - a[0]) / l) * (SEC[k + 1][1] - SEC[k][1]), SEC[k + 1][0] - SEC[k][0]])
  }
  HALL.forEach((_, i) => { const j = (i + 1) % HALL.length, q = ring(0.1); copper.quad([...RINGS[0][i], 20.9], [...RINGS[0][j], 20.9], [...q[j], 20.9], [...q[i], 20.9], [0, 0, -1]) })
  const hill = (d: number) => { let k = 1; while (k < SEC.length - 2 && SEC[k + 1][0] < d) k++; const [d0, z0] = SEC[k], [d1, z1] = SEC[k + 1]; return z0 + ((z1 - z0) * (d - d0)) / (d1 - d0) }
  const seam = (a: V3, b: V3, o: XY) => {
    const e: XY = [-o[1] * 0.04, o[0] * 0.04], p = (q: V3, t: number, h: number): V3 => [q[0] + e[0] * t, q[1] + e[1] * t, q[2] + h]
    copper.quad(p(a, -1, 0.06), p(a, 1, 0.06), p(b, 1, 0.06), p(b, -1, 0.06), [o[0], o[1], 2])
    for (const t of [-1, 1]) copper.quad(p(a, t, -0.04), p(b, t, -0.04), p(b, t, 0.06), p(a, t, 0.06), [e[0] * t, e[1] * t, 0])
    copper.quad(p(a, -1, -0.04), p(a, 1, -0.04), p(a, 1, 0.06), p(a, -1, 0.06), [o[0], o[1], 0]); copper.quad(p(b, -1, -0.04), p(b, 1, -0.04), p(b, 1, 0.06), p(b, -1, 0.06), [-o[0], -o[1], 0])
  }
  if (detail) {
    for (let v = HS + 0.9; v < HN - 0.5; v += 1.15) { const lim = Math.min(v - HS, HN - v, 13.9) - 0.15; for (let k = 1; k < SEC.length - 1 && lim - SEC[k][0] > 0.2; k++) { if (SEC[k + 1][0] <= SEC[k][0] + 0.01) continue; const d1 = Math.min(SEC[k + 1][0], lim); seam([HE - SEC[k][0], v, SEC[k][1]], [HE - d1, v, hill(d1)], [1, 0]) } }
    for (let i = 1; i < HALL.length - 1; i++) for (let k = 1; k < SEC.length - 2; k++) { if (SEC[k + 1][0] <= SEC[k][0] + 0.01) continue; const a = RINGS[k][i], b = RINGS[k + 1][i], l = Math.hypot(a[0] - b[0], a[1] - b[1]); seam([...a, SEC[k][1]], [...b, SEC[k + 1][1]], [(a[0] - b[0]) / l, (a[1] - b[1]) / l]) }
  }
  for (const s of [-1, 1]) {
    const v = (d: number) => (s < 0 ? HS + d : HN - d), bx = (to: Out, u0: number, u1: number, d0: number, d1: number, z0: number, z1: number) => to.box(u0, u1, Math.min(v(d0), v(d1)), Math.max(v(d0), v(d1)), z0, z1, true)
    for (const u of [-29.4, -21.7, -14, -6.4]) { bx(copper, u - 0.6, u + 0.6, 1.6, 3.6, 23.9, 25.55); bx(dark, u - 0.42, u + 0.42, 1.52, 1.8, 24.1, 25.35) }
    bx(copper, -36.2, -33.4, 1.25, 4.4, 21.9, 25.1)
    if (detail) for (const u of [-30.3, -21.2, -8.2]) { const d = 14 - 2.6; bx(dark, u - 0.8, u + 0.8, d - 0.6, d + 0.6, hill(d - 0.6) - 0.1, hill(d) + 0.45) }
    if (detail) for (const u of [-39.6, -36.6, -33.3, -17.8, -9.0, -2.1, 4.9]) { const y = s < 0 ? HS : HN; dark.box(u - 0.05, u + 0.05, y - 0.16, y + 0.16, 15.5, 15.6, true); window.box(u - 0.13, u + 0.13, y + s * 0.2 - 0.12, y + s * 0.2 + 0.12, 15.6, 15.86, true) } // wall lamps
    if (detail) { // standing seams
      for (let u = -40.6; u < 6; u += 1.15) {
        if (u > -36.8 && u < -33) continue
        const lim = Math.min(HE - 0.2 - u, u < -31.4 ? (R * R - 196 - (u - CU) ** 2) / (2 * (R - 14)) - 0.2 : 13.9, 13.9)
        for (let k = 1; k < SEC.length - 1 && lim - SEC[k][0] > 0.2; k++) { if (SEC[k + 1][0] <= SEC[k][0] + 0.01) continue; const d1 = Math.min(SEC[k + 1][0], lim); seam([u, v(SEC[k][0]), SEC[k][1]], [u, v(d1), hill(d1)], [0, s]) }
      }
      rail([-41, s < 0 ? S + 0.25 : N - 0.25], [s < 0 ? -3.4 : 5, s < 0 ? S + 0.25 : N - 0.25], LOW, 0.95, 2.6)
      // rainwater pipes
      const pipe = (u: number, w: number, z0: number, z1: number) => { const b = (d0: number, d1: number): [number, number] => [Math.min(w + s * d0, w + s * d1), Math.max(w + s * d0, w + s * d1)]; copper.box(u - 0.06, u + 0.06, ...b(-0.07, 0.15), z0, z1, true); copper.box(u - 0.14, u + 0.14, ...b(-0.07, 0.2), z1 - 0.1, z1 + 0.25, true) }
      for (const u of s < 0 ? [-41.3, -25.2, -9.9] : [4.9, -10.6, -27]) pipe(u, s < 0 ? S : N, s < 0 ? PLAZA - 1 : TERRACE - 0.1, 13.1)
      for (const u of [-25.6, -9.95, 5.5]) pipe(u, s < 0 ? HS : HN, LOW - 0.2, 20.2)
    }
  }

  // ----- the two blocks beside the hall's east end, the foyer between them -----
  const E = 35.5, B = 5.3
  const board: Open[] = []
  const small: Open[] = [19.9, 16.7, 13.5, 10.2].map((c) => ({ c, z: 15.1, w: 0.85, h: 0.95 }))
  /** Doors and windows at the back of the loggia. */
  const back: Open[] = [5.55, 9.7].flatMap((z) => [18.2, 14.5, 10.7].map((c): Open => ({ c, z, w: 1.75, h: 3.1, posts: [0.88], bars: [0.7, 2.1] })).concat((detail ? [16.35, 12.6] : []).map((c): Open => ({ c, z, w: 0.75, h: 3.1, bars: [0.7, 2.1] }))))
  wall([E, N], [B, N], [0, 1], BASE, wallTop(BLOCK), [...small, ...back, ...board])
  stone.face([E, 41.3], [E, N], BASE, wallTop(BLOCK), [1, 0]); stone.face([B, HN - 1], [B, N], LOW - 0.4, wallTop(BLOCK), [-1, 0]); stone.face([B, 41.3], [E, 41.3], 16, wallTop(BLOCK), [0, -1])
  dark.flat(rect(B + 0.25, E - 0.25, 41.55, N - 0.25), BLOCK - 0.25); coping([[B, 41.3], [E, 41.3], [E, N], [B, N]], -1, true, BLOCK)
  const S1 = 7.1, S2 = 15.4
  stone.face([E, S1], [E, S2], BASE, wallTop(BLOCK), [1, 0]); stone.face([B, S1], [E, S1], BASE, wallTop(BLOCK), [0, -1]); stone.face([B, S1], [B, S2], LOW - 0.4, wallTop(BLOCK), [-1, 0]); stone.face([B, S2], [E, S2], 16, wallTop(BLOCK), [0, 1])
  dark.flat(rect(B + 0.25, E - 0.25, S1 + 0.25, S2 - 0.25), BLOCK - 0.25); coping([[B, S1], [E, S1], [E, S2], [B, S2]], -1, true, BLOCK)
  dark.flat(rect(HE - 0.1, E - 0.1, S2 - 0.1, 41.4), 16.45)
  stone.face([E - 0.1, S2 - 0.1], [E - 0.1, 41.4], BASE, 16.45, [1, 0])
  { // the foyer over the stage: copper walls, the eastern one leaning
    const lo = rect(HE - 0.2, 14.0, 17, 39.6), hi = rect(HE - 0.2, 12.9, 17, 39.6), z = (p: XY) => (p[0] < 8 ? 19.9 : 19.4)
    lo.forEach((a, i) => { const j = (i + 1) % 4, n: V3 = [lo[j][1] - a[1], a[0] - lo[j][0], 1]; copper.quad([...a, 16.3], [...lo[j], 16.3], [...hi[j], z(hi[j])], [...hi[i], z(hi[i])], n) })
    dark.quad([...hi[0], 19.9], [...hi[1], 19.4], [...hi[2], 19.4], [...hi[3], 19.9], [0, 0, 1])
    if (detail) for (let v = 18; v < 39.5; v += 1.2) seam([14.0, v, 16.3], [12.9, v, 19.4], [1, 0])
  }
  for (const c of [19.2, MID, 37.5]) { // three glass pyramids with white ribs
    const p = rect(14.35, 17.95, c - 1.8, c + 1.8), t: V3 = [16.15, c, 17.6]
    stone.sides(offset(p, 0.12, -1, true), 16.3, 16.8); stone.flat(offset(p, 0.12, -1, true), 16.8)
    p.forEach((a, i) => { const b = p[(i + 1) % 4]; pale.tri([...a, 16.78], [...b, 16.78], t, [b[1] - a[1], a[0] - b[0], 2]); const l = Math.hypot(a[0] - t[0], a[1] - t[1]), e: XY = [(-(a[1] - t[1]) / l) * 0.1, ((a[0] - t[0]) / l) * 0.1]
      stone.quad([a[0] + e[0], a[1] + e[1], 16.9], [a[0] - e[0], a[1] - e[1], 16.9], [t[0] - e[0], t[1] - e[1], 17.72], [t[0] + e[0], t[1] + e[1], 17.72], [0, 0, 1])
      if (detail) for (const q of [-1, 1]) stone.quad([a[0] + q * e[0], a[1] + q * e[1], 16.75], [a[0] + q * e[0], a[1] + q * e[1], 16.9], [t[0] + q * e[0], t[1] + q * e[1], 17.72], [t[0] + q * e[0], t[1] + q * e[1], 17.5], [q * e[0], q * e[1], 0]) })
  }
  for (const [v, q] of [[45.3, 1], [11.2, -1]]) { // leaning white roof lights
    const a = rect(20.7, 23.7, v - 2.1, v + 2.1), b = rect(21.0, 23.4, v - 0.5 - q * 0.9, v + 0.5 - q * 0.9)
    a.forEach((p, i) => { const j = (i + 1) % 4; stone.quad([...p, 17.0], [...a[j], 17.0], [...b[j], 18.4], [...b[i], 18.4], [a[j][1] - p[1], p[0] - a[j][0], 1]) }); stone.flat(b, 18.4)
    const f = (u: number, t: number): V3 => { const y0 = v + q * 2.1, y1 = v - 0.9 * q + 0.5 * q; return [u, y0 + (y1 - y0) * t, 17.0 + 1.4 * t + 0.08] }
    pale.quad(f(21.3, 0.25), f(23.1, 0.25), f(23.0, 0.9), f(21.4, 0.9), [0, q, 1])
  }

  // ----- glass pavilion between the blocks, facing the park -----
  const PU = 39.1, PV0 = 17.4, PV1 = 39.3, PT = 19.1, PW = 19.1
  pale.sides(rect(PW, PU, PV0, PV1), BASE, PT)
  const inner = rect(PW + 3.8, PU - 3.8, PV0 + 3.8, PV1 - 3.8), outer = rect(PW, PU, PV0, PV1)
  outer.forEach((a, i) => { const j = (i + 1) % 4; pale.quad([...a, PT], [...outer[j], PT], [...inner[j], 18.75], [...inner[i], 18.75], [0, 0, 1]) })
  stone.sides(inner, 18.3, 18.95); inner.forEach((a, i) => { const j = (i + 1) % 4, q = offset(inner, -0.25, -1, true); stone.quad([...a, 18.95], [...inner[j], 18.95], [...q[j], 18.95], [...q[i], 18.95], [0, 0, 1]); stone.face(q[i], q[j], 18.3, 18.95, [a[1] - inner[j][1], inner[j][0] - a[0]]) })
  dark.flat(offset(inner, -0.2, -1, true), 18.4)
  for (const v of [30.9, 25.8]) stone.box(28.8, 31.2, v - 1.15, v + 1.15, 18.3, 19.1)
  edge(stone, outer, -1, true, PT, [[0.0, -0.3], [0.12, -0.3], [0.12, 0.08], [-0.2, 0.08], [-0.2, -0.1]])
  for (const [u, v] of outer.slice(1, 3)) stone.box(u - 0.3, u + 0.12, v - (v < MID ? 0.12 : 0.3), v + (v < MID ? 0.3 : 0.12), BASE, PT - 0.05)
  { // white glazing bars
    const rows = detail ? 12 : 5, h0 = TERRACE
    for (let i = 0; i < rows; i++) { const z = h0 + ((PT - h0) * i) / rows, w = detail ? 0.05 : 0.09; edge(stone, [[E - 0.2, PV0], [PU, PV0], [PU, PV1], [E - 0.2, PV1]], -1, false, z, [[-0.03, -w], [0.08, -w], [0.08, w], [-0.03, w]]) }
    for (const z of detail ? [17.65, 18.4] : [18.2]) edge(stone, [[E - 0.2, PV0], [PW, PV0], [PW, PV1], [E - 0.2, PV1]], 1, false, z, [[-0.03, -0.05], [0.08, -0.05], [0.08, 0.05], [-0.03, 0.05]])
    const m = detail ? 6 : 3
    for (let i = 1; i < m; i++) { const v = PV0 + ((PV1 - PV0) * i) / m; stone.box(PU - 0.1, PU + 0.1, v - 0.08, v + 0.08, BASE, PT - 0.2) }
    if (detail) for (let i = 0; i < 4; i++) { // rafters of the glazed rim
      const a = outer[i], b = outer[(i + 1) % 4], c = inner[i], d = inner[(i + 1) % 4], n = Math.round(Math.hypot(d[0] - c[0], d[1] - c[1]) / 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]), e: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      for (let k = 0; k <= n; k++) {
        const q: XY = [c[0] + ((d[0] - c[0]) * k) / n, c[1] + ((d[1] - c[1]) * k) / n], o: XY = [q[0] + e[1] * 3.65, q[1] - e[0] * 3.65], w = 0.05
        const p = (s: XY, t: number, z: number): V3 => [s[0] + e[0] * t, s[1] + e[1] * t, z]
        stone.quad(p(o, -w, PT + 0.07), p(o, w, PT + 0.07), p(q, w, 18.83), p(q, -w, 18.83), [0, 0, 1])
        for (const t of [-w, w]) stone.quad(p(o, t, PT - 0.05), p(q, t, 18.7), p(q, t, 18.83), p(o, t, PT + 0.07), [e[0] * t, e[1] * t, 0])
      }
    }
  }

  // ----- park loggia on the north side -----
  {
    const u0 = 7.75, u1 = 21.1, v1 = 51.45, z = TERRACE
    const piers: XY[] = [[u0, 8.2], [9.35, 9.7], [11.65, 12.15], [13.1, 13.55], [15.45, 15.95], [16.75, 17.25], [19.1, 19.55], [20.55, u1]]
    for (const [a, b] of piers) stone.box(a, b, v1 - 0.55, v1, z - 0.1, 13.15)
    for (const [z0, z1] of [[9.0, 9.6], [13.05, 13.9]]) stone.prism(rect(u0, u1, N - 0.1, v1), z0, z1, true)
    stone.box(u0, u1, N - 0.1, v1 + 0.05, BASE, 5.45)
    edge(copper, [[u1, N], [u1, v1], [u0, v1], [u0, N]], -1, false, 14.1, [[0, -0.2], [0.2, -0.2], [0.2, 0], [-0.5, 0.03], [-0.5, -0.4]]); copper.flat(rect(u0 + 0.3, u1 - 0.3, N - 0.05, v1 - 0.3), 14.0)
    if (detail) { for (let i = 0; i < piers.length - 1; i++) rail([piers[i][1] + 0.1, v1 - 0.28], [piers[i + 1][0] - 0.1, v1 - 0.28], 9.6, 0.95, 0.45); for (const u of [u0 + 0.2, u1 - 0.2]) rail([u, N + 0.1], [u, v1 - 0.65], 9.6, 0.95, 0.45) }
    else dark.box(u0 + 0.3, u1 - 0.3, v1 - 0.32, v1 - 0.24, 10.3, 10.5, true)
    // the framed season board, left blank
    stone.box(24, 29.6, N - 0.05, N + 0.38, 8, 13.4, true); dark.box(24.2, 29.4, N + 0.3, N + 0.46, 8.2, 13.2, true)
  }

  // ----- terrace with the park entrance below, and its glass canopies -----
  {
    const T = 55.8, u0 = -34, u1 = 33.1
    const glass: Open[] = [{ c: 14.75, z: 2.15, w: 9.2, h: 2.25, posts: [0.95, 1.9, 2.95, 3.9, 4.85, 5.7, 6.6, 7.4, 8.3], deep: 0.4, cut: true }, { c: 8.1, z: 1.7, w: 1.75, h: 2.25, posts: [0.88], cut: true },
      { c: 4, z: 2.65, w: 0.8, h: 1.3, frame: 'dark' }, { c: 2.1, z: 2.65, w: 1.75, h: 1.3, posts: [0.88], frame: 'dark' }, { c: 0.2, z: 2.65, w: 0.8, h: 1.3, frame: 'dark' },
      { c: 29, z: 3.1, w: 0.85, h: 1, frame: 'dark' }, { c: 26.8, z: 3.1, w: 1.8, h: 1, posts: [0.9], frame: 'dark' }, { c: 25, z: 3.1, w: 0.85, h: 1, frame: 'dark' }]
    wall([u1, T], [u0, T], [0, 1], BASE, TERRACE, glass)
    stone.face([u0, N - 0.2], [u0, T], BASE, TERRACE, [-1, 0]); stone.face([u1, N - 0.2], [u1, T], BASE, TERRACE, [1, 0]); stone.flat(rect(u0, u1, N - 0.2, T), TERRACE)
    edge(stone, [[u1, T], [u0, T]], -1, false, TERRACE + 0.12, [[0, -0.4], [0.12, -0.4], [0.12, 0], [-0.3, 0], [-0.3, -0.3]])
    if (detail) rail([u1 - 0.1, T - 0.1], [-33.6, T - 0.1], TERRACE + 0.1, 1.1, 1.15)
    // glass roofs on steel posts
    const roof = (a: number, b: number, v0: number, v1: number, z: number, n: number) => {
      pale.box(a + 0.06, b - 0.06, v0 + 0.09, v1 - 0.04, z, z + 0.08, true); dark.box(a, b, v1 - 0.12, v1 + 0.04, z - 0.18, z + 0.16, true); dark.box(a, b, v0 + 0.02, v0 + 0.16, z - 0.18, z + 0.16, true)
      for (let i = 0; i <= n; i++) { const u = a + 0.06 + ((b - a - 0.12) * i) / n; dark.box(u - 0.05, u + 0.05, v0 + 0.1, v1 - 0.06, z - 0.12, z + 0.15, true) }
    }
    roof(-3.4, 22.6, T - 0.05, 59.1, 4.7, detail ? 22 : 4); roof(-6.6, 6.4, 58.9, 62, 5.35, detail ? 9 : 2)
    const post = (u: number, v: number, z1: number) => dark.box(u - 0.08, u + 0.08, v - 0.08, v + 0.08, BASE, z1)
    for (const u of [19.5, 9.4]) post(u, 59.02, 4.62)
    for (const u of [5.6, -0.6, -6.2]) { post(u, 59.02, 5.27); post(u, 61.92, 5.27) }
  }

  // ----- link and low roofs between hall and south wing -----
  const W0 = -4.6, W1 = -5
  /** The upper storey's north-west corner, stepped back from its north side. */
  const NW = -1.6, NU = 4.7
  wall([-3.2, S], [-3.2, 0.6], [-1, 0], BASE, wallTop(LOW), [{ c: 4.15, z: 9.55, w: 6.2, h: 3.35, posts: [1.5, 3.05, 4.6], bars: [1.9], frame: 'stone', cut: true }, { c: 4.15, z: 4.9, w: 6.2, h: 4.1, posts: [1.5, 3.05, 4.6], bars: [2.4], cut: true }])
  dark.flat(rect(-3.12, 6, NW - 0.2, S + 0.4), LOW - 0.25)
  stone.sides(rect(B - 0.1, 16.3, 0.4, S1 + 0.1), LOW - 0.4, 15.8); dark.flat(rect(B - 0.1, 16.3, 0.4, S1 + 0.1), 15.8)
  stone.face([33.4, 0.5], [33.4, S1 + 0.1], BASE, wallTop(14.15), [1, 0]); dark.flat(rect(16, 33.2, 0.2, S1 + 0.1), 13.95); coping([[33.4, 1.05], [33.4, S1]], -1, false, 14.15)

  // ----- south wing: the portico to the plaza -----
  const V0 = -56.1, V1 = 0.7, F0 = -48.05, F1 = -6.9, R0 = -43.5, R1 = -11.2
  const little = (cs: number[]): Open[] => cs.map((c) => ({ c, z: 10.75, w: 0.85, h: 1.2, deep: 0.15 }))
  const pair = (cs: number[]): Open[] => cs.map((c) => ({ c, z: 5.85, w: 1.45, h: 1.75, posts: [0.72], deep: 0.2 }))
  wall([W0, V1], [W0, F1], [-1, 0], BASE, wallTop(LOW), [...little([-1.6, -5.45]), ...pair([-1.95, -5.2])])
  wall([W0, F0], [W0, V0], [-1, 0], BASE, wallTop(LOW), [...little([-49.55, -53.75]), ...pair([-49.9, -53.5])])
  stone.face([W1, F1], [W0, F1], BASE, wallTop(LOW), [0, 1]); stone.face([W1, F0], [W0, F0], BASE, wallTop(LOW), [0, -1]); stone.face([W0, V1], [-3, V1], BASE, wallTop(LOW), [0, 1])
  stone.face([W1, F1], [W1, R1], BASE, wallTop(LOW), [-1, 0]); stone.face([W1, R0], [W1, F0], BASE, wallTop(LOW), [-1, 0])
  stone.face([W1, R1], [W1, R0], 12.8, wallTop(LOW), [-1, 0])
  dark.flat([[W0 + 0.25, V0 + 0.1], [W0 + 0.25, F0 - 0.25], [W1 + 0.25, F0 - 0.25], [W1 + 0.25, F1 + 0.25], [W0 + 0.25, F1 + 0.25], [W0 + 0.25, V1 - 0.25], [-2.9, V1 - 0.25], [-2.9, V0 + 0.1]].map(([u, v]): XY => [u, v]), LOW - 0.25)
  { // the recess: red back wall, white plaster between the doors, stone piers
    const K = -3.1, D = 0.42
    stone.quad([W1, R0, 12.8], [W1, R1, 12.8], [K, R1, 12.8], [K, R0, 12.8], [0, 0, -1])
    stone.quad([W1, R0, FLOOR], [W1, R1, FLOOR], [K + 0.45, R1, FLOOR], [K + 0.45, R0, FLOOR], [0, 0, 1])
    const niche: Open[] = (detail ? [5.6, 8.0, 10.75] : []).map((z) => ({ c: -3.7, z, w: 0.7, h: 1.05, deep: 0.15 }))
    wall([W1, R1], [K, R1], [0, -1], BASE, 12.8, niche); wall([W1, R0], [K, R0], [0, 1], BASE, 12.8, niche)
    const doors = [-16.12, -20.58, -25.05, -29.5, -33.95, -38.45], tops: Open[] = doors.map((c) => ({ c, z: 9.75, w: 2.05, h: 2.0, posts: [0.5, 1.55], deep: 0.2 }))
    const HEAD = 8.5, WHITE = 9.25
    // red above, with the end bays' narrow windows
    wall([K, R1], [K, R0], [-1, 0], WHITE, 12.8, [...tops, { c: -12.45, z: 9.75, w: 1.2, h: 2, deep: 0.2 }, { c: -42.25, z: 9.75, w: 1.2, h: 2, deep: 0.2 }], red)
    // between door heads and window sills: red tabs over the doors, white panels between
    const xs = [-12.2, -15.05, -16.5, -19.55, -20.9, -23.95, -25.4, -28.35, -29.85, -32.85, -34.3, -37.25, -38.8, -40.1]
    let from = R1
    xs.concat(R0).forEach((x, i) => { (i % 2 ? stone : red).face([K, from], [K, x], HEAD, WHITE, [-1, 0]); from = x })
    // door zone
    const jambs = doors.map((c): XY => [c + 1.36, c - 1.36]), ends: XY[] = [[-11.6, -13.15], [-41.35, -43.05]]
    const all = [ends[0], ...jambs, ends[1]]
    from = R1
    all.forEach(([a, b], i) => {
      if (Math.abs(from - a) > 0.05) (i === 0 || i === all.length - 1 ? red : stone).face([K, from], [K, a], FLOOR, HEAD, [-1, 0])
      const c = (a + b) / 2, w = a - b
      // pale stone jambs, then the glazed doors set back
      dark.box(K - 0.1, K + D, a - 0.33, a, FLOOR, HEAD - 0.01); dark.box(K - 0.1, K + D, b, b + 0.33, FLOOR, HEAD - 0.01)
      window.face([K + D - 0.05, a], [K + D - 0.05, b], FLOOR, HEAD, [-1, 0]); red.quad([K, a, HEAD], [K, b, HEAD], [K + D, b, HEAD], [K + D, a, HEAD], [0, 0, -1])
      const g = K + D - 0.05, q = w / 2 - 0.33
      if (detail) {
        for (const v of [c - q + 0.05, c, c + q - 0.05]) dark.box(g - 0.1, g + 0.02, v - 0.05, v + 0.05, FLOOR, 7.0)
        for (const z of [5.75, 7.0]) dark.box(g - 0.1, g + 0.02, c - q, c + q, z, z + 0.1, true)
        for (const v of [c - q / 2, c + q / 2]) dark.box(g - 0.06, g + 0.02, v - 0.03, v + 0.03, 7.05, HEAD)
      } else dark.box(g - 0.1, g + 0.02, c - q, c + q, 6.95, 7.15, true)
      from = b
    })
    red.face([K, from], [K, R0], FLOOR, HEAD, [-1, 0])
    for (const v of [-14.05, -18.4, -22.8, -27.2, -31.6, -36.1, -40.55]) { dark.box(W1 + 0.06, W1 + 0.5, v - 0.23, v + 0.23, FLOOR - 0.1, 12.95); }
    if (detail) { // beam, lamps over the windows
      stone.box(W1 - 0.08, W1 + 0.55, R0 - 0.05, R1 + 0.05, 12.75, 13.3, true)
      for (const v of [-12.4, ...doors, -42.3]) dark.box(K - 0.3, K + 0.02, v - 0.13, v + 0.13, 12.05, 12.35, true)
    }
    const n = 4 // steps
    for (let i = 0; i < n; i++) dark.box(W1 - 0.35 * (n - i) - 0.1, W1, F0 + 3 - 0.35 * (n - i), F1 - 3 + 0.35 * (n - i), BASE, 4.05 + 0.18 * (i + 1) - 0.0)
  }
  for (const [a, b, u] of [[V1 - 0.07, F1, W0], [F1 + 0.07, R1 + 0.07, W1], [R0 - 0.07, F0 - 0.07, W1], [F0, V0 + 0.07, W0]]) dark.box(u - 0.07, u + 0.02, b, a, BASE, 4.95) // plinth
  // upper storey with its window band
  const AW = -3.05, AE = 25.4, A0 = -54, A1 = 0.55
  const full: Open[] = [77, 153, ...Array.from({ length: 22 }, (_, i) => 232 + 69.2 * i), 1766, 1838].map((x, i): Open => ({ c: -27.35 - (x - 964) / 47.3, z: 14.4, w: 0.9, h: 0.95, deep: 0.15, of: i > 1 && i < 24 ? 'pale' : 'window' }))
  const band = detail ? full : full.filter((_, i) => i % 2 === 0).map((o) => ({ ...o, c: o.c - 0.73, w: 2.2 }))
  wall([AW, NW], [AW, A0], [-1, 0], LOW - 0.4, wallTop(ATTIC), band)
  stone.face([AW, NW], [NU, NW], LOW - 0.4, wallTop(ATTIC), [0, 1]); stone.face([NU, NW], [NU, A1], LOW - 0.4, wallTop(ATTIC), [-1, 0]); stone.face([NU, A1], [AE, A1], LOW - 0.4, wallTop(ATTIC), [0, 1]); stone.face([AW, A0], [AE, A0], LOW - 0.4, wallTop(ATTIC), [0, -1]); stone.face([AE, A0], [AE, A1], LOW - 0.4, wallTop(ATTIC), [1, 0])
  const HOLE = rect(5.1, 16.2, -36.5, -0.4)
  dark.flat([[AW + 0.25, A0 + 0.25], [AE - 0.25, A0 + 0.25], [AE - 0.25, A1 - 0.25], [NU + 0.25, A1 - 0.25], [NU + 0.25, NW - 0.25], [AW + 0.25, NW - 0.25]], 15.88, 1, [HOLE]); coping([[AW, A0], [AE, A0], [AE, A1], [NU, A1], [NU, NW], [AW, NW]], -1, true, ATTIC)
  { // the sunk double-pitch roof over the small hall
    const [a, b, c, d] = [5.1, 16.2, -36.5, -0.4], r = 10.6, zl = 14.7, zr = 15.55
    dark.quad([a, c, zl], [r, c, zr], [r, d, zr], [a, d, zl], [0, 0, 1]); dark.quad([r, c, zr], [b, c, zl], [b, d, zl], [r, d, zr], [0, 0, 1])
    stone.face([a, c], [a, d], zl - 0.1, 15.9, [1, 0]); stone.face([b, c], [b, d], zl - 0.1, 15.9, [-1, 0]); stone.face([a, c], [b, c], zl - 0.1, 15.9, [0, 1]); stone.face([a, d], [b, d], zl - 0.1, 15.9, [0, -1])
    edge(copper, HOLE, -1, true, 16.06, [[0.3, -0.25], [0.3, 0], [-0.08, 0], [-0.08, -0.25], [0, -0.25]])
  }
  // east side and south end
  {
    const X = 33.7, Y = 33.25, Z = -47.6, many = (n: number, w: number) => Array.from({ length: n - 1 }, (_, i) => (w * (i + 1)) / n)
    const bay = (v0: number, v1: number, z: number, h: number, n: number, bars: number[] = []): Open => ({ c: (v0 + v1) / 2, z, w: v1 - v0, h, posts: many(n, v1 - v0), bars, deep: 0.35 })
    wall([Y, V0], [Y, Z], [1, 0], BASE, wallTop(LOW), [{ ...bay(-55.4, -47.75, 5.5, 7.9, 9, [2.1, 4.1, 6.1]), cut: true, deep: 0.12 }]); stone.face([Y, Z], [X, Z], BASE, wallTop(LOW), [0, -1])
    wall([X, Z], [X, 0.7], [1, 0], BASE, wallTop(LOW), [bay(-45.5, -40.1, 9.8, 3.2, 7, [0.6]), bay(-45.5, -40.1, 6.4, 2.3, 3),
      ...Array.from({ length: 16 }, (_, i): Open => ({ c: -37.95 + 2.29 * i, z: 10.4, w: 1.45, h: 2.55, posts: [0.48, 0.97], bars: [1.35], deep: 0.12 })),
      bay(-38.8, -30.6, 6.3, 2.4, 5), bay(-29.4, -26, 5.55, 3.1, 4, [2.2]), bay(-24.9, -16.7, 6.3, 2.4, 5), bay(-15.6, -7.4, 6.3, 2.4, 5), bay(-6.3, -1.2, 6.3, 2.4, 3)])
    stone.face([33.3, 0.7], [X, 0.7], BASE, wallTop(LOW), [0, 1])
  }
  stone.face([W0, V0], [33.25, V0], BASE, wallTop(14.0), [0, -1])
  dark.flat([[-3, V0 + 0.25], [33, V0 + 0.25], [33, -47.35], [33.45, -47.35], [33.45, 0.6], [25.1, 0.6], [25.1, A0 + 0.1], [-3, A0 + 0.1]], LOW - 0.24)
  coping([[33.7, 0.78], [33.7, -47.6], [33.25, -47.6], [33.25, V0], [W0, V0], [W0, F0], [W1, F0], [W1, F1], [W0, F1], [W0, V1], ...[[-3.2, V1] as XY], ...EDGE], 1, false, LOW)
  // plant on the roof
  for (const [v0, v1, n] of [[-9, -2.4, 5], [-20.4, -13, 5], [-35, -31.7, 3]]) {
    if (detail) { dark.box(25.55, 28.0, v0 + 0.15, v1 - 0.15, 14.5, 16.6, true); stone.box(25.5, 28.2, v0, v1, 16.5, 17.1, true); for (let i = 0; i <= n; i++) stone.box(28.0, 28.18, v0 + ((v1 - v0 - 0.18) * i) / n, v0 + ((v1 - v0 - 0.18) * i) / n + 0.18, 13.7, 16.6) } else stone.box(25.5, 28.2, v0, v1, 13.7, 17.1)
    if (detail) for (let i = 0; i < n; i++) for (const u of [26.2, 27.5]) { const v = v0 + ((v1 - v0) * (i + 0.5)) / n; dark.prism(Array.from({ length: 8 }, (_, k): XY => [u + 0.5 * Math.cos((k * Math.PI) / 4), v + 0.5 * Math.sin((k * Math.PI) / 4)]), 17.05, 17.2) }
  }
  stone.prism([[17.9, -27.6], [19.4, -27.6], [19.4, -48.4], [15.9, -51.4], [15.9, -53.4], [14.6, -53.4], [14.6, -51], [17.9, -47.9]], 15.8, 17)
  { const c: XY[] = Array.from({ length: 12 }, (_, k): XY => [10.4 + 2 * Math.cos((k * Math.PI) / 6), -40.5 + 2 * Math.sin((k * Math.PI) / 6)]), t = c.map(([u, v]): XY => [10.4 + (u - 10.4) * 0.94, -40.5 + (v + 40.5) * 0.94]); stone.sides(c, 15.8, 16.9); c.forEach((a, i) => { const j = (i + 1) % 12; stone.quad([...a, 16.9], [...c[j], 16.9], [...t[j], 17.1], [...t[i], 17.1], [a[0] - 10.4, a[1] + 40.5, 2]) }); stone.flat(t, 17.1) }
  return P
}

/** Warm floodlights on the fronts, strongest in the portico (night photos of 2017). */
const flood = (p: V3, n: V3) => {
  const u = p[0] + OX, v = p[1] + OY, z = p[2] - G
  if (Math.abs(n[2]) > 0.5) return 0
  if (u < -2 && v < R_N && v > -44 && z < 13) return 0.75
  if (z > 21.1) return 0
  if (u > 7 && u < 22 && v > 49 && n[1] > 0.7 && z > 5 && z < 13.5) return 0.8
  if (n[1] > 0.7 && v > 40) return z > 14 && u < 7 ? 0.6 : 0.4
  if (n[1] < -0.7 && v < 16 && v > 6 && u < 7) return z > 14 ? 0.6 : 0.4
  if (n[0] < -0.2 && u < -40 && z > 14) return z > 17 || u > -46 ? 0.5 : 0
  return n[0] < -0.5 && z < 14 && (u < -45 || (u < -2 && v < 2)) ? 0.35 : 0
}
const R_N = -11
const STONE = finish('limestone', 0xd5cdbf), COPPER = finish('copper-roof', 0x79b5a8), DARK = finish('roof-dark', 0x767370), RED = finish('plaster-red', 0x8a2230), PALE = finish('glazing-pale', 0x84a5a0)
for (const detail of [false, true]) {
  const m = build(detail)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.stone, material: { ...STONE, floodlight: flood } }, { part: m.copper, material: COPPER }, { part: m.dark, material: !detail ? DARK : { ...DARK, floodlight: (p: V3, n: V3) => (p[0] + OX < -2 && p[1] + OY < -11 && p[1] + OY > -44 && p[2] - G > 4.7 && p[2] - G < 13 ? flood(p, n) * 0.7 : 0) } },
    { part: m.window, material: PALETTE.window }, { part: m.red, material: { ...RED, floodlight: flood } }, { part: m.pale, material: PALE },
  ]
  const tris = parts.reduce((a, p) => a + p.part.triangles, 0), size = writeGlb(ID, parts).length
  closeUp(parts, detail ? roomFor(tris, 40000, size, 1_500_000) : roomFor(tris, 6500, size, 250_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, tris, '->', parts.reduce((a, p) => a + p.part.triangles, 0), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
