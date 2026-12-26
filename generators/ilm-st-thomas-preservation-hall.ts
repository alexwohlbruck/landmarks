/**
 * St. Thomas Preservation Hall, the former St. Thomas the Apostle Catholic
 * Church, 208 Dock Street, Wilmington, North Carolina (J. C. & R. B. Wood,
 * builders, 1845-1847): procedural, CC0-1.0. Low and detail GLBs.
 * bun generators/ilm-st-thomas-preservation-hall.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 354.7 (the long
 * side of the OSM outline). The gabled front faces north on Dock Street.
 * Origin: the centroid of OSM way/974386855, which is unnamed in OSM; the
 * house number, the photos and the battlemented gable roof in the lidar
 * identify it. Heights in the code are NAVD88; A() takes off BASE. The lowest
 * ground, at the south-west, is 9.5; the map seats a model 0.3 m into it, so
 * BASE is 9.2, which sets the doors and steps on the ground the map draws.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurFlo_NOAA_14_2020, public domain): roof ridge
 * 23.0, pitch 0.525, 19.9 where it meets the side parapets; merlons 20.95; front block
 * 23.85 and corner blocks 21.6; cross to 25.5; chimney 23.3; annex roof 15.8 to
 * 17.0, rising east, its south parapet 16.6; awning 15.4, 2.2 m deep; stair out
 * to 2.1 m; ground 10.3 to 10.7 at the front, 9.5 to 10.6 at the rear. The
 * lidar walls lie 0.6 m west and south of the OSM outline; the model keeps the
 * OSM position and the lidar's shape. The annex reaches 2 m further east than
 * OSM draws it (ground returns stop there).
 * PUBLISHED: dates and builders, Historic Wilmington Foundation plaque (p6).
 * PHOTO-SCALED on the lidar heights: every opening, the buttresses and their
 * set-offs, the count of merlons on the gables, the stair, the annex's windows.
 * Six side bays: read from p2 by projection (4.4 m each) and p3's merlon count.
 * ESTIMATED: the west side repeats the east side's windows (p2 shows it
 * through a tree); the annex's east and north walls and the far south-east are
 * unphotographed and plain; one basement window is seen on the west side, no
 * others are drawn.
 *
 * Photos (evidence, Wikimedia Commons, CC BY-SA 4.0):
 *  p1-p4 "Saint Thomas Preservation Hall - Wilmington, North Carolina 01..04.jpg",
 *     Farragutful, 18 January 2020: from the north-east, the north-west, the
 *     east side, the rear from the south-west
 *     https://commons.wikimedia.org/wiki/File:Saint_Thomas_Preservation_Hall_-_Wilmington,_North_Carolina_01.jpg (.. 04.jpg)
 *  p5 https://commons.wikimedia.org/wiki/File:Saint_Thomas_Preservation_Hall.jpg, Banjonosepicker, 6 December 2018 (front)
 *  p6 https://commons.wikimedia.org/wiki/File:St_Thomas_the_Apostle_Church_Plaque.jpg, Banjonosepicker, 6 December 2018 (plaque)
 * Aerial: USGS NAIP (public domain): pale grey roof.
 *
 * Left out: downpipes and hoppers, the plaque and house number, flower
 * baskets, the lattice screen and wires at the rear, cusps in the tracery.
 * Night: only the windows are lit; no night photo was found.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, onFace, flatShape, extrudeShape, arc } from './sea-tacoma-union-station'
import { box, panel, quadO, triO } from './nash-tennessee-state-capitol'
import { prismY, beam } from './ral-holy-name-of-jesus-cathedral'
import { pointedShape } from './ral-first-baptist-church'
import { writeLod, slab } from './ilm-federal-courthouse'

const BASE = 9.2
const A = (navd: number) => navd - BASE

const HW = 6.3, YF = 16.5, YR = -9.8 // half width, front and rear walls
const STRING = A(20.05), CREN = A(20.35), MER = A(20.95), RIDGE = A(23), K = 0.525
const T = 0.4 // parapet thickness
const TABLE = A(12.3) // the water table
const BAYS = [0, 1, 2, 3, 4, 5].map((k) => 14.15 - 4.4 * k)
const PIERS = [0, 1, 2, 3, 4].map((k) => 11.95 - 4.4 * k)
// annex
const AX0 = -2.65, AX1 = 8.35, AY = -16.7

/** An opening in a wall: its outline from the bottom centre round, and how deep it is set back. */
type Opening = { c: number; shape: XY[]; z0: number; z1: number; back: Part; depth: number }

async function build(detail: boolean) {
  const stucco = new Part(), roof = new Part(), white = new Part(), win = new Part(), dark = new Part(), awning = new Part()
  const SEG = detail ? 7 : 3

  /** A wall over s0..s1 from z0 to a broken top line, with openings really cut into it. */
  const wall = (f: Face, s0: number, s1: number, z0: number, top: XY[], openings: Opening[]) => {
    const topAt = (s: number) => {
      for (let i = 0; i + 1 < top.length; i++) if (s <= top[i + 1][0]) return top[i][1] + ((top[i + 1][1] - top[i][1]) * (s - top[i][0])) / (top[i + 1][0] - top[i][0])
      return top[top.length - 1][1]
    }
    const cs = [...new Set(openings.map((o) => o.c))].sort((a, b) => a - b)
    const piece = (a: number, b: number, c: number, side: -1 | 1) => {
      const stack = openings.filter((o) => o.c === c).sort((p, q) => p.z0 - q.z0)
      const line: XY[] = [[c, z0]]
      for (const o of stack) line.push([c, o.z0], ...o.shape.filter(([s]) => side * (s - c) > 1e-6).sort((p, q) => p[1] - q[1]), [c, o.z1])
      const inner = top.filter(([s]) => s > a + 1e-6 && s < b - 1e-6)
      const poly: XY[] = side < 0
        ? [...line, [c, topAt(c)], ...inner.reverse(), [a, topAt(a)], [a, z0]]
        : [...line, [c, topAt(c)], ...inner, [b, topAt(b)], [b, z0]]
      flatShape(stucco, f, poly, 0)
    }
    if (!cs.length) { flatShape(stucco, f, [[s0, z0], [s1, z0], ...[...top].reverse()], 0); return }
    cs.forEach((c, i) => {
      piece(i ? (cs[i - 1] + c) / 2 : s0, c, c, -1)
      piece(c, i + 1 < cs.length ? (c + cs[i + 1]) / 2 : s1, c, 1)
    })
    for (const o of openings) {
      flatShape(o.back, f, o.shape, -o.depth)
      o.shape.forEach((a, i) => { // the reveal looks into the opening
        const b = o.shape[(i + 1) % o.shape.length], m: XY = [o.c - (a[0] + b[0]) / 2, (o.z0 + o.z1) / 2 - (a[1] + b[1]) / 2]
        const p = onFace(f, 0, 0), q = onFace(f, m[0], m[1])
        quadO(stucco, onFace(f, a[0], a[1]), onFace(f, b[0], b[1]), onFace(f, b[0], b[1], -o.depth), onFace(f, a[0], a[1], -o.depth), [q[0] - p[0], q[1] - p[1], q[2] - p[2]])
      })
    }
  }
  const rectOpen = (c: number, w: number, z0: number, z1: number, back: Part, depth: number, rise = 0): Opening => {
    const h = w / 2, shape: XY[] = [[c - h, z0], [c + h, z0], [c + h, z1 - rise]]
    if (rise) shape.push([c + h * 0.5, z1 - rise * 0.25], [c, z1], [c - h * 0.5, z1 - rise * 0.25])
    shape.push([c - h, z1 - rise])
    return { c, shape, z0, z1, back, depth }
  }

  /** The hood mould over a pointed window: a band that stops on short returns. */
  const hood = (f: Face, c: number, w: number, zs: number) => {
    const o = pointedShape(c, w + 0.75, zs - 0.12, zs, 0.94, SEG).slice(2), i = pointedShape(c, w + 0.38, zs - 0.12, zs, 0.96, SEG).slice(2)
    const lo = (p: XY[]): XY[] => [[p[0][0], zs - 0.12], ...p, [p[p.length - 1][0], zs - 0.12]]
    extrudeShape(stucco, f, [...lo(o), ...lo(i).reverse()], 0, 0.09)
  }
  /** A pointed window of two lights over two, in white tracery. */
  const W = 1.6, R = 0.26
  const lancet = (f: Face, c: number): Opening => {
    const z0 = A(13.45), zt = A(15.85), zs = A(17.45)
    const lights = (d: number) => {
      for (const g of [-1, 1]) {
        panel(win, f, c + g * 0.37, 0.6, z0 + 0.12, zt - 0.05, d)
        flatShape(win, f, pointedShape(c + g * 0.37, 0.6, zt + 0.05, zs + 0.2, 0.85, detail ? 4 : 2), d)
      }
      flatShape(win, f, [[c, zs + 0.62], [c + 0.2, zs + 0.86], [c, zs + 1.16], [c - 0.2, zs + 0.86]], d)
    }
    lights(-R + 0.03)
    slab(stucco, f, c - 1.05, c + 1.05, z0 - 0.2, z0, 0, 0.16)
    if (detail) hood(f, c, W, zs)
    return { c, shape: pointedShape(c, W, z0, zs, 1, SEG), z0, z1: zs + W * Math.sqrt(0.75), back: white, depth: R }
  }

  /** A two-stage buttress with sloping set-offs: (distance out, height) up its profile. */
  const buttress = (f: Face, s: number, w: number, foot = 0) => {
    const prof: XY[] = [[0.62, foot], [0.62, A(16.0)], [0.34, A(16.4)], [0.34, A(19.75)], [0, A(20.05)]]
    const at = (g: number, [d, z]: XY): V3 => onFace(f, s + (g * w) / 2, z, d)
    const n: V3 = [f.n[0], f.n[1], 0], t: V3 = [-f.n[1], f.n[0], 0]
    for (let i = 0; i + 1 < prof.length; i++) {
      const [a, b] = [prof[i], prof[i + 1]]
      quadO(stucco, at(-1, a), at(1, a), at(1, b), at(-1, b), [n[0], n[1], 0.3])
      for (const g of [-1, 1]) quadO(stucco, at(g, [0, a[1]]), at(g, a), at(g, b), at(g, [0, b[1]]), [t[0] * g, t[1] * g, 0])
    }
    slab(stucco, f, s - w / 2 - 0.06, s + w / 2 + 0.06, foot, TABLE, 0, 0.68)
    if (detail) for (const [z, d] of [[A(15.84), 0.7], [A(19.62), 0.42]]) slab(stucco, f, s - w / 2 - 0.06, s + w / 2 + 0.06, z, z + 0.16, 0, d)
  }

  /** A parapet along a face: its sloping top, inner side, and merlons on it. `line` is the crenels' (s, z). */
  const parapet = (f: Face, line: XY[], zi: number, merlons: { s0: number; s1: number; z: number }[]) => {
    const n: V3 = [f.n[0], f.n[1], 0], back: V3 = [-n[0], -n[1], 0]
    const zAt = (s: number) => { for (let i = 0; i + 1 < line.length; i++) if (s <= line[i + 1][0]) return line[i][1] + ((line[i + 1][1] - line[i][1]) * (s - line[i][0])) / (line[i + 1][0] - line[i][0]); return line[line.length - 1][1] }
    for (let i = 0; i + 1 < line.length; i++) {
      const a = line[i], b = line[i + 1]
      quadO(stucco, onFace(f, a[0], a[1]), onFace(f, b[0], b[1]), onFace(f, b[0], b[1], -T), onFace(f, a[0], a[1], -T), [0, 0, 1])
      quadO(stucco, onFace(f, a[0], zi, -T), onFace(f, b[0], zi, -T), onFace(f, b[0], b[1], -T), onFace(f, a[0], a[1], -T), back)
    }
    for (const m of merlons) extrudeShape2(f, [[m.s0, zAt(m.s0) - 0.02], [m.s1, zAt(m.s1) - 0.02], [m.s1, m.z], [m.s0, m.z]])
  }
  /** A merlon: front, back, ends and top, no underside. */
  const extrudeShape2 = (f: Face, q: XY[]) => {
    const p = (i: number, d: number) => onFace(f, q[i][0], q[i][1], d), n: V3 = [f.n[0], f.n[1], 0], t: V3 = [-f.n[1], f.n[0], 0]
    quadO(stucco, p(0, 0.05), p(1, 0.05), p(2, 0.05), p(3, 0.05), n)
    quadO(stucco, p(0, -T - 0.02), p(1, -T - 0.02), p(2, -T - 0.02), p(3, -T - 0.02), [-n[0], -n[1], 0])
    quadO(stucco, p(0, 0.05), p(3, 0.05), p(3, -T - 0.02), p(0, -T - 0.02), [-t[0], -t[1], 0])
    quadO(stucco, p(1, 0.05), p(2, 0.05), p(2, -T - 0.02), p(1, -T - 0.02), t)
    quadO(stucco, p(3, 0.05), p(2, 0.05), p(2, -T - 0.02), p(3, -T - 0.02), [0, 0, 1])
    quadO(stucco, p(0, 0.05), p(1, 0.05), p(1, 0), p(0, 0), [0, 0, -1]) // the lip over the wall face
  }

  // ============================================================ roof
  prismY(roof, YR + 0.2, YF - 0.2, [[-HW + 0.2, RIDGE - K * HW], [0, RIDGE], [HW - 0.2, RIDGE - K * HW], [HW - 0.2, A(19.3)], [-HW + 0.2, A(19.3)]], false)

  // ============================================================ the two long sides
  for (const g of [-1, 1]) {
    const f: Face = { o: [g * HW, 0, 0], n: [g, 0] }, s = (y: number) => g * y
    const lo = Math.min(s(YR), s(YF)), hi = Math.max(s(YR), s(YF))
    wall(f, lo, hi, 0, [[lo, CREN], [hi, CREN]], BAYS.map((y) => lancet(f, s(y))))
    for (const y of PIERS) buttress(f, s(y), 0.75)
    buttress(f, s(YF - 0.42), 0.84)
    buttress(f, s(YR + 0.4), 0.8)
    slab(stucco, f, lo, hi, STRING, STRING + 0.16, 0, 0.12)
    if (detail) slab(stucco, f, lo, hi, 0, TABLE, 0, 0.06)
    const n = 34, pitch = (YF - YR - 1.3) / n
    parapet(f, [[lo, CREN], [hi, CREN]], A(19.4), Array.from({ length: n }, (_, k) => {
      const y = YR + 0.65 + (k + 0.5) * pitch
      return { s0: Math.min(s(y - 0.21), s(y + 0.21)), s1: Math.max(s(y - 0.21), s(y + 0.21)), z: MER }
    }))
    if (g < 0) { // the basement sash window in the first bay
      const c = s(BAYS[0])
      slab(white, f, c - 0.55, c + 0.55, A(10.75), A(12.2), 0, 0.09)
      for (const [a, b] of detail ? [[10.85, 11.42], [11.52, 12.1]] : [[10.85, 12.1]]) panel(win, f, c, 0.86, A(a), A(b), 0.11)
    }
  }
  // the chimney against the east side's third buttress, with its corbelled cap
  box(stucco, HW - 0.35, 1.85, HW + 0.72, 2.85, 0, A(23.0))
  box(stucco, HW - 0.42, 1.78, HW + 0.79, 2.92, A(23.0), A(23.3))
  if (detail) box(stucco, HW - 0.38, 1.81, HW + 0.76, 2.89, A(22.75), A(22.88))

  // ============================================================ the gables
  const gable = (f: Face, n: number, block: number, zBlock: number, openings: Opening[]) => {
    const zc = A(21.0), zb = A(23.0), zk = A(21.6), c = 5.62
    const line: XY[] = [[-HW, zc], [-c, zc], [-block, zb], [block, zb], [c, zc], [HW, zc]]
    wall(f, -HW, HW, 0, line, openings)
    const m = [{ s0: -block, s1: block, z: zBlock }]
    for (const g of [-1, 1]) {
      m.push({ s0: Math.min(g * c, g * HW), s1: Math.max(g * c, g * HW), z: zk })
      const pitch = (c - block) / (n + 0.42) // merlons 0.58 of the pitch, gaps 0.42, one gap at each end
      for (let k = 0; k < n; k++) {
        const s = block + (k + 0.71) * pitch, w = pitch * 0.29
        m.push({ s0: g * s - w, s1: g * s + w, z: zb + ((zc - zb) * (s - w - block)) / (c - block) + 0.42 })
      }
    }
    parapet(f, line, A(19.4), m)
    for (const g of [-1, 1]) { // the corner blocks' and walls' return faces over the lower side parapets
      const x = f.n[1] > 0 ? -g : g, y0 = f.o[1], y1 = y0 - f.n[1] * T
      quadO(stucco, [x * HW, y0, CREN], [x * HW, y1, CREN], [x * HW, y1, zc], [x * HW, y0, zc], [x, 0, 0])
    }
  }

  const N: Face = { o: [0, YF, 0], n: [0, 1] } // s runs west
  const S: Face = { o: [0, YR, 0], n: [0, -1] } // s runs east

  // --- the front: a tall three-light window, louvred above, between two lancets
  {
    const z0 = A(16.25), zt = A(18.75), zs = A(20.95), w = 2.0
    const big: Opening = { c: 0, shape: pointedShape(0, w, z0, zs, 1, SEG + 1), z0, z1: zs + w * Math.sqrt(0.75), back: white, depth: 0.3 }
    gable(N, 5, 0.88, A(23.85), [lancet(N, -3.9), big, lancet(N, 3.9)])
    const d = -0.27, lw = 0.5
    for (const c of [-0.6, 0, 0.6]) {
      panel(win, N, c, lw, z0 + 0.1, zt - 0.08, d)
      const h = c ? zs + 0.05 : zs + 0.35
      flatShape(detail ? dark : roof, N, pointedShape(c, lw, zt + 0.06, h, 0.85, detail ? 4 : 2), d)
      if (detail) for (let z = zt + 0.12; z < h; z += 0.17) panel(white, N, c, lw, z, z + 0.085, d + 0.02)
    }
    const kite = (c: number, z: number, a: number, h: number) => flatShape(detail ? dark : roof, N, [[c, z], [c + a, z + h * 0.45], [c, z + h], [c - a, z + h * 0.45]], d)
    kite(0, zs + 1.0, 0.18, 0.5)
    for (const g of [-1, 1]) kite(g * 0.33, zs + 0.52, 0.13, 0.46)
    slab(stucco, N, -1.45, 1.45, z0 - 0.22, z0, 0, 0.2)
    if (detail) hood(N, 0, w, zs)
  }
  for (const g of [-1, 1]) {
    buttress(N, g * 1.85, 0.8)
    buttress(N, g * (HW - 0.42), 0.84)
    slab(stucco, N, Math.min(g * 2.25, g * 5.46), Math.max(g * 2.25, g * 5.46), A(19.8), A(19.96), 0, 0.14)
    if (detail) slab(stucco, N, Math.min(g * 1.4, g * HW), Math.max(g * 1.4, g * HW), 0, TABLE, 0, 0.06)
  }
  // the cross
  const cy = YF - 0.2
  box(white, -0.11, cy - 0.1, 0.11, cy + 0.1, A(23.8), A(25.5))
  box(white, -0.45, cy - 0.095, 0.45, cy + 0.095, A(24.8), A(25.02))

  // --- the double stair, the door and its awning
  const L = A(12.4), LH = 1.35, RUN = 2.35, D1 = 2.15
  slab(white, N, -1.2, 1.2, L, A(14.95), 0, 0.1)
  slab(dark, N, -1.02, 1.02, L, A(14.82), 0, 0.14)
  if (detail) {
    for (const g of [-1, 1]) for (const [a, b] of [[0.15, 0.85], [1.0, 2.2]]) slab(dark, N, g * 0.5 - 0.33, g * 0.5 + 0.33, L + a, L + b, 0.14, 0.18)
    panel(white, N, 0, 0.03, L, A(14.82), 0.15)
  }
  box(roof, -LH, YF, LH, YF + D1 - 0.25, 0, L)
  const steps = detail ? 11 : 5
  for (const g of [-1, 1]) {
    const zg = g > 0 ? A(10.6) : A(10.3) // the pavement falls to the west
    for (let k = 0; k < steps; k++) {
      const a = LH + (k * RUN) / steps, b = LH + ((k + 1) * RUN) / steps, z = L - ((k + 1) * (L - zg)) / (steps + 1)
      box(roof, Math.min(g * a, g * b), YF, Math.max(g * a, g * b), YF + D1 - 0.25, 0, z)
    }
  }
  const wallTop: XY[] = [[-LH - RUN, A(11.0)], [-LH, L + 0.32], [LH, L + 0.32], [LH + RUN, A(10.7)]] // s runs west
  extrudeShape(stucco, N, [[-LH - RUN, 0], [LH + RUN, 0], ...[...wallTop].reverse()], D1 - 0.25, D1)
  {
    const at = (s: number, z: number, d: number) => onFace(N, s, z, d)
    quadO(stucco, at(-LH - RUN, 0, D1 - 0.25), at(LH + RUN, 0, D1 - 0.25), at(LH, L, D1 - 0.25), at(-LH, L, D1 - 0.25), [0, -1, 0])
    quadO(stucco, at(-LH - RUN, 0, D1 - 0.25), at(-LH, L, D1 - 0.25), at(-LH, L + 0.32, D1 - 0.25), at(-LH - RUN, A(11.0), D1 - 0.25), [0, -1, 0])
    quadO(stucco, at(LH + RUN, 0, D1 - 0.25), at(LH, L, D1 - 0.25), at(LH, L + 0.32, D1 - 0.25), at(LH + RUN, A(10.7), D1 - 0.25), [0, -1, 0])
    quadO(stucco, at(-LH, L, D1 - 0.25), at(LH, L, D1 - 0.25), at(LH, L + 0.32, D1 - 0.25), at(-LH, L + 0.32, D1 - 0.25), [0, -1, 0])
  }
  if (detail) {
    // raised borders round the wall's two sunk panels, and the iron rails
    for (const g of [-1, 1]) {
      const a = g > 0 ? 0.12 : -1.2, b = a + 1.08
      for (const [p, q, r, t] of [[a, b, A(11.0), A(11.07)], [a, b, A(12.0), A(12.07)], [a, a + 0.07, A(11.07), A(12.0)], [b - 0.07, b, A(11.07), A(12.0)]]) slab(stucco, N, p, q, r, t, D1, D1 + 0.05)
    }
    for (const d of [0.2, D1 - 0.12]) {
      const zp = (s: number) => { const a = Math.abs(s); return a <= LH ? L : L - ((a - LH) / RUN) * (L - (s < 0 ? A(10.6) : A(10.3))) }
      const P = (s: number): V3 => onFace(N, s, zp(s) + 0.95, d)
      const spots = d < 1 ? [] : [-LH, -0.45, 0.45, LH]
      const in0 = d < 1 ? 2.27 : LH // the wall-side rails start at the inner buttresses
      const line = [[-LH - RUN, -in0], [in0, LH + RUN], ...(d < 1 ? [] : [[-LH, LH]])]
      for (const [a, b] of line) beam(dark, P(a), P(b), 0.035, -0.035, 0.035)
      for (const s of [...spots, ...[-1, 1].flatMap((g) => [g * (in0 + 0.06), g * ((in0 + LH + RUN) / 2), g * (LH + RUN - 0.05)])]) {
        const q = onFace(N, s, 0, d)
        box(dark, q[0] - 0.03, q[1] - 0.03, q[0] + 0.03, q[1] + 0.03, zp(s) - 0.1, zp(s) + 0.93)
      }
    }
  }
  {
    // the burgundy awning: a barrel out from the wall, rounding down at its front
    const hw = 1.3, n = detail ? 10 : 6, zv = A(14.5), zs = A(14.8)
    const sect = (d: number, rise: number, half = hw): V3[] => [onFace(N, -half, zv, d), ...arc(0, 0, 1, 180, 0, n).map(([u, v]) => onFace(N, u * half, zs + v * rise, d)), onFace(N, half, zv, d)]
    const secs = [sect(0.02, 0.62), sect(1.55, 0.62), sect(2.0, 0.45), sect(2.25, 0.12)]
    for (let k = 0; k + 1 < secs.length; k++) for (let i = 0; i + 1 < secs[k].length; i++) {
      const [a, b, c, e] = [secs[k][i], secs[k][i + 1], secs[k + 1][i + 1], secs[k + 1][i]]
      quadO(awning, a, b, c, e, [(a[0] + b[0]) / 2, 0.2, (a[2] + b[2]) / 2 - A(14.2)])
    }
    const f = secs[3], z = secs[0]
    for (let i = 1; i + 1 < f.length; i++) triO(awning, f[0], f[i], f[i + 1], [0, 1, 0])
    quadO(awning, z[0], z[z.length - 1], f[f.length - 1], f[0], [0, 0, -1])
    const r = detail ? 0.035 : 0.05
    for (const g of [-1, 1]) box(dark, g * 1.22 - r, YF + D1 - 0.12 - r, g * 1.22 + r, YF + D1 - 0.12 + r, L + 0.3, zv)
  }

  // ============================================================ the rear gable: blind panels, a pierced vent, a paired sash
  {
    const vent: Opening = { c: 0, shape: [[-0.45, A(20.35)], [0.45, A(20.35)], [0.45, A(21.2)], [0, A(21.7)], [-0.45, A(21.2)]], z0: A(20.35), z1: A(21.7), back: dark, depth: 0.12 }
    gable(S, 6, 0.42, A(23.85), [
      rectOpen(-3.7, 1.7, A(10.65), A(12.2), white, 0.12), rectOpen(-3.7, 1.05, A(13.75), A(15.95), stucco, 0.22), rectOpen(-3.7, 1.05, A(17.6), A(19.65), stucco, 0.22),
      rectOpen(0, 0.95, A(17.6), A(19.4), stucco, 0.22), vent])
    if (detail) for (let i = 0; i < 4; i++) { // the vent's pierced brickwork
      slab(stucco, S, -0.45, 0.45, A(20.5) + i * 0.22, A(20.58) + i * 0.22, -0.12, -0.03)
      if (i) slab(stucco, S, -0.45 + i * 0.225 - 0.04, -0.45 + i * 0.225 + 0.04, A(20.35), A(21.2), -0.12, -0.04)
    }
    for (const g of [-1, 1]) for (const [a, b] of detail ? [[10.75, 11.38], [11.46, 12.1]] : [[10.75, 12.1]]) panel(win, S, -3.7 + g * 0.4, 0.68, A(a), A(b), -0.09)
    if (detail) slab(stucco, S, -HW, AX0, A(12.66), A(12.78), 0, 0.06)
  }

  // ============================================================ the two-storey annex
  {
    const f: Face = { o: [0, AY, 0], n: [0, -1] } // s runs east
    const w: Face = { o: [AX0, 0, 0], n: [-1, 0] } // s runs north to south: s = -y
    const zw = A(15.75), ze = A(17.1), P0 = A(16.6), P1 = A(17.5), kx = 1.6
    const sash = (g: Face, c: number, ww: number, z0: number, z1: number, d: number) => {
      for (const [a, b] of detail ? [[z0 + 0.08, (z0 + z1) / 2 - 0.04], [(z0 + z1) / 2 + 0.04, z1 - 0.22]] : [[z0 + 0.1, z1 - 0.22]]) panel(win, g, c, ww - 0.2, a, b, -d + 0.03)
      slab(stucco, g, c - ww / 2 - 0.08, c + ww / 2 + 0.08, z0 - 0.17, z0, 0, 0.08)
    }
    const line: XY[] = [[AX0, P0], [kx, P0], [AX1, P1]]
    wall(f, AX0, AX1, 0, line, [
      rectOpen(-1.2, 1.1, A(10.2), A(12.2), stucco, 0.2, 0.18), rectOpen(-1.2, 1.1, A(13.1), A(15.0), white, 0.1, 0.16),
      rectOpen(0.85, 1.05, A(9.95), A(12.15), white, 0.1, 0.16), rectOpen(0.85, 1.1, A(13.1), A(15.0), white, 0.1, 0.16),
      rectOpen(3.55, 1.05, A(10.45), A(12.2), stucco, 0.2), rectOpen(4.9, 1.0, A(13.75), A(15.9), white, 0.1),
      rectOpen(6.9, 1.05, A(10.6), A(12.2), stucco, 0.2),
    ])
    sash(f, -1.2, 1.1, A(13.1), A(15.0), 0.1); sash(f, 0.85, 1.1, A(13.1), A(15.0), 0.1); sash(f, 4.9, 1.0, A(13.75), A(15.9), 0.1)
    const s0 = -YR, s1 = -AY // the west wall
    wall(w, s0, s1, 0, [[s0, zw], [s1, zw]], [
      rectOpen(s0 + 1.0, 1.0, A(10.05), A(12.1), white, 0.1), rectOpen(s0 + 3.2, 0.95, A(10.2), A(12.15), stucco, 0.2, 0.16), rectOpen(s0 + 5.2, 0.95, A(10.2), A(12.15), stucco, 0.2, 0.16),
      rectOpen(s0 + 1.0, 0.95, A(13.1), A(15.0), white, 0.1), rectOpen(s0 + 5.2, 0.95, A(13.1), A(15.0), white, 0.1, 0.16),
    ])
    sash(w, s0 + 1.0, 0.95, A(13.1), A(15.0), 0.1); sash(w, s0 + 5.2, 0.95, A(13.1), A(15.0), 0.1)
    panel(win, w, s0 + 1.0, 0.72, A(10.15), A(11.95), -0.08) // the glazed side door
    // plain east wall and the short north return beyond the nave
    const E: Face = { o: [AX1, 0, 0], n: [1, 0] }
    flatShape(stucco, E, [[AY, 0], [YR, 0], [YR, ze], [AY + 0.3, ze], [AY + 0.3, P1], [AY, P1]], 0)
    const zAt = (x: number) => zw + ((ze - zw) * (x - AX0)) / (AX1 - AX0)
    flatShape(stucco, { o: [0, YR, 0], n: [0, 1] }, [[-AX1, 0], [-HW, 0], [-HW, zAt(HW)], [-AX1, ze]], 0)
    // the roof, falling west, with an eaves board, behind the south parapet
    quadO(roof, [AX0 - 0.15, AY + 0.3, zw], [AX1, AY + 0.3, ze], [AX1, YR, ze], [AX0 - 0.15, YR, zw], [0, 0, 1])
    box(roof, AX0 - 0.15, AY, AX0 + 0.05, YR, zw - 0.16, zw)
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]]
      quadO(stucco, [a[0], AY, a[1]], [b[0], AY, b[1]], [b[0], AY + 0.3, b[1]], [a[0], AY + 0.3, a[1]], [0, 0, 1])
      quadO(stucco, [a[0], AY + 0.3, zAt(a[0]) - 0.1], [b[0], AY + 0.3, zAt(b[0]) - 0.1], [b[0], AY + 0.3, b[1]], [a[0], AY + 0.3, a[1]], [0, 1, 0])
      if (detail) quadO(stucco, [a[0], AY - 0.07, a[1] - 0.16], [b[0], AY - 0.07, b[1] - 0.16], [b[0], AY - 0.07, b[1]], [a[0], AY - 0.07, a[1]], [0, -1, 0])
      if (detail) for (const z of [0, -0.16]) quadO(stucco, [a[0], AY - 0.07, a[1] + z], [b[0], AY - 0.07, b[1] + z], [b[0], AY, b[1] + z], [a[0], AY, a[1] + z], [0, 0, z ? -1 : 1])
    }
    if (detail) for (const [x, z, g] of [[AX0, P0, -1], [AX1, P1, 1]]) quadO(stucco, [x, AY - 0.07, z - 0.16], [x, AY, z - 0.16], [x, AY, z], [x, AY - 0.07, z], [g, 0, 0])
    quadO(stucco, [AX0, AY, zw - 0.16], [AX0, AY + 0.3, zw - 0.16], [AX0, AY + 0.3, P0], [AX0, AY, P0], [-1, 0, 0])
  }

  await writeLod('ilm-st-thomas-preservation-hall', 'St. Thomas Preservation Hall', [
    { part: stucco, material: finish('st-thomas-stucco', 0xc4826c) },
    { part: roof, material: finish('st-thomas-roof', 0xc3c8cb) },
    { part: white, material: finish('st-thomas-white', 0xf0eee8) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('st-thomas-iron', 0x4f4a4d) },
    { part: awning, material: finish('st-thomas-awning', 0x6b3f48) },
  ], { bearing: 354.7, height: A(25.5), replaces: ['way/974386855'] }, detail)
}

if (import.meta.main) { await build(false); await build(true) }
