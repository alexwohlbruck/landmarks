/**
 * St. Christophorus, Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-christophorus.ts
 *
 * Catholic church, built 1997-1999, architect Dieter Georg Baumewerd: two high
 * curved brick walls inside two half-height ones, open at both ends round bronze
 * conchas, and a bell tower of three upright walls that never touch.
 *
 * Map frame: x along the church (20.4 degrees south of east), y to its left
 * (north), z up, metres. Bearing 20.4. Anchor 8.30138 54.905654. z = 0 is the
 * forecourt, 2.55 m (LIFT) above y = 0: the map's terrain has a hollow beside
 * the north wall, so the walls run down that far.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de: the arcs of the four walls, all wall
 * tops, both roofs, the tower's plan and height (0.2 m surface model, LoD2).
 * From photos, by fitting cameras to the measured corners: windows, open slots,
 * concrete beams, portholes, conchas, end porches, north porch, louvres, link
 * (about +-0.15 m).
 * Published (https://de.wikipedia.org/wiki/St._Christophorus_(Westerland)):
 * dates, architect, the scheme of four shells, two conchas and a free tower.
 * Estimated: depth of recesses and joints; joints are drawn wider than built.
 * Doubtful: the east half of the north outer wall is in no photo and stays
 * plain; the north-east glass porch repeats the other three. The parish hall
 * that touches the north wall is a separate building and is left out.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Westerland_St._Christophorus.jpg, Soeren Brandes, CC BY-SA 3.0: south-east
 * - Westerland_St._Christophorus_2.jpg, Tolanor, derivative work Rabanu, CC BY-SA 3.0: south-east
 * - Westerland_Sylt_St._Christopherus@20151230.JPG, Hajotthu, CC BY-SA 3.0: west-north-west
 * - WesterlandStChristophorusFriedhofNamenloseSeeleute.JPG, Bruehl, public domain: west
 * - Luftaufnahmen_-Sylt_Bahnhof_Westerland-_2012-05-by-RaBoe-151.jpg, Ra Boe / Wikipedia, CC BY-SA 3.0 DE: from the air
 */
import { type MaterialSpec, Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { archBand, type Face, flat, type Layer, poly, rect, relief, round, type UZ, write } from './sylt-st-severin'
import { flatHead, type Hole, wall } from './sylt-st-nicolai'

/** z = 0 is the forecourt. The drawn terrain has a hollow beside the north wall, 2.2 m lower, and that is y = 0. */
const LIFT = 2.55, BASE = -LIFT

type XY = [number, number]
/** The four curved walls: outer face radius, where it stands at the middle, half its angle, thickness. */
type Shell = { R: number; A: number; end: number; t: number }
const OUTER: Shell = { R: 41.4, A: 9.8, end: 0.5015, t: 0.55 }
const INNER: Shell = { R: 38.2, A: 7.78, end: 0.5604, t: 0.72 }
const PITCH = 0.0347, HALF = 0.00654
/** Angles along the inner shells: the wall stands on the ground from `pier` on; slots 14 and 15 are open right through. */
const PIER = 0.4749, S14: XY = [14.5 * PITCH - HALF, 14.5 * PITCH + HALF], S15: XY = [15.5 * PITCH - HALF, 15.5 * PITCH + HALF]
const LOW = 7.45, HEAD = 9.65, TOP = 12.85

/** s = 1 north, -1 south; a = angle from the middle, positive to the east. */
const on = (w: Shell, s: number, a: number, d: number): XY => [(w.R - d) * Math.sin(a), s * (w.A - w.R + (w.R - d) * Math.cos(a))]
/** The outer face as seen from outside; u is metres to the viewer's right. */
const shellFace = (w: Shell, s: number): Face => (u, z, d = 0) => [...on(w, s, (-s * u) / w.R, d), z] as V3
const steps = (a: number, b: number, size: number) => { const n = Math.max(1, Math.ceil((b - a) / size - 1e-6)); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n) }

/** An upright block on a convex plan. */
function prism(part: Part, plan: XY[], z0: number, z1: number, ends: { top?: Part | null; foot?: boolean } = {}) {
  const c: XY = [plan.reduce((n, p) => n + p[0], 0) / plan.length, plan.reduce((n, p) => n + p[1], 0) / plan.length]
  plan.forEach((p, i) => {
    const q = plan[(i + 1) % plan.length], m: XY = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    let n: XY = [q[1] - p[1], p[0] - q[0]]
    if (n[0] * (m[0] - c[0]) + n[1] * (m[1] - c[1]) < 0) n = [-n[0], -n[1]]
    poly(part, [[...p, z0], [...q, z0], [...q, z1], [...p, z1]], [...n, 0])
  })
  if (ends.top !== null) poly(ends.top ?? part, plan.map((p): V3 => [...p, z1]), [0, 0, 1])
  if (ends.foot) poly(part, plan.map((p): V3 => [...p, z0]), [0, 0, -1])
}
/** A block bent along a shell, from angle a0 to a1 and depth d0 to d1. */
function bent(part: Part, w: Shell, s: number, a0: number, a1: number, d0: number, d1: number, z0: number, z1: number, size: number, skip: { front?: boolean; foot?: boolean; top?: boolean; ends?: number[] } = {}) {
  const as = steps(a0, a1, size), at = (a: number, d: number, z: number): V3 => [...on(w, s, a, d), z]
  for (let i = 0; i < as.length - 1; i++) {
    const a = as[i], b = as[i + 1], m = (a + b) / 2, n: V3 = [Math.sin(m), s * Math.cos(m), 0]
    if (!skip.front) poly(part, [at(a, d0, z0), at(b, d0, z0), at(b, d0, z1), at(a, d0, z1)], n)
    poly(part, [at(a, d1, z0), at(b, d1, z0), at(b, d1, z1), at(a, d1, z1)], [-n[0], -n[1], 0])
    if (!skip.top) poly(part, [at(a, d0, z1), at(b, d0, z1), at(b, d1, z1), at(a, d1, z1)], [0, 0, 1])
    if (!skip.foot) poly(part, [at(a, d0, z0), at(b, d0, z0), at(b, d1, z0), at(a, d1, z0)], [0, 0, -1])
  }
  for (const [a, k] of [[a0, -1], [a1, 1]]) if (!skip.ends?.includes(a)) poly(part, [at(a, d0, z0), at(a, d1, z0), at(a, d1, z1), at(a, d0, z1)], [k * Math.cos(a), -k * s * Math.sin(a), 0])
}
/** The wall between two points, seen from the side to the right of the way from a to b. */
function between(a: XY, b: XY): { P: Face; l: number } {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), P = flat(a[0], a[1], (b[0] - a[0]) / l, (b[1] - a[1]) / l)
  return { P, l }
}
const offset = (a: XY, b: XY, t: number): XY[] => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(-(b[1] - a[1]) / l) * t, ((b[0] - a[0]) / l) * t]; return [a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]] }

export function build(detail: boolean): Layer[] {
  const brick = new Part(), shade = new Part(), pale = new Part(), glass = new Part(), bronze = new Part(), trim = new Part()
  const SIZE = detail ? 0.0347 : 0.0836

  // ------------------------------------------------------------ outer shells with their portholes
  const ports: Record<number, [number, number, number][]> = {
    [-1]: [[15.9, 2.3, 0.42], [5.97, 1.13, 0.42], [-0.25, 5.9, 0.35], [-17.1, 2.36, 0.42]], [1]: [[-17.5, 2.42, 0.42]],
  }
  for (const s of [-1, 1]) {
    const w = OUTER, P = shellFace(w, s), e = w.end * w.R, m = detail ? 20 : 8
    const holes = ports[s].map(([x, z, r]) => ({ u: -s * w.R * Math.asin(x / w.R), z, r, q: r + 0.05 }))
    wall(P, brick, steps(-e, e, SIZE * w.R), BASE, () => 7.5, holes.map((h): Hole => ({ head: flatHead(h.u, 2 * h.q, h.z + h.q), z0: h.z - h.q, depth: 0, jamb: brick })))
    for (const { u, z, r, q } of holes) {
      const ring = (k: number, i: number, d: number) => P(u + k * Math.cos((2 * Math.PI * i) / m), z + k * Math.sin((2 * Math.PI * i) / m), d)
      const sq = (i: number) => { const a = (2 * Math.PI * i) / m, k = q / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); return P(u + k * Math.cos(a), z + k * Math.sin(a), 0) }
      for (let i = 0; i < m; i++) {
        brick.quad(ring(r, i + 1, 0), ring(r, i, 0), sq(i), sq(i + 1))
        pale.quad(ring(r, i, 0), ring(r, i + 1, 0), ring(r - 0.09, i + 1, 0.1), ring(r - 0.09, i, 0.1))
        glass.tri(ring(r - 0.09, i, 0.1), ring(r - 0.09, i + 1, 0.1), P(u, z, 0.1))
      }
      // bricks set on end round it
      if (detail) for (let i = 0; i < 22; i++) archBand(shade, P, u, z, r + 0.01, r + 0.21, 0.06, 1, (i * 360) / 22 + 1.5, ((i + 1) * 360) / 22 - 1.5)
      else archBand(shade, P, u, z, r + 0.01, r + 0.21, 0.06, 8, 0, 360)
    }
    bent(brick, w, s, -w.end, w.end, 0, w.t, BASE, 7.5, SIZE, { front: true, foot: true, top: true })
    bent(bronze, w, s, -w.end - 0.002, w.end + 0.002, -0.1, w.t + 0.05, 7.5, 7.74, SIZE)
  }

  // ------------------------------------------------------------ inner shells
  for (const s of [-1, 1]) {
    const w = INNER, P = shellFace(w, s), us = (a: number, b: number) => steps(a * w.R, b * w.R, SIZE * w.R)
    const centres = Array.from({ length: 16 }, (_, i) => (i + 0.5) * PITCH).flatMap((a) => [-a, a])
    const strip = (a: number): Hole => ({ head: flatHead(a * w.R, 2 * HALF * w.R, 12.55), z0: HEAD, depth: 0.1, fill: brick, jamb: shade })
    const glazed = centres.filter((a) => Math.abs(a) < 14 * PITCH).map((a): Hole => ({ head: flatHead(a * w.R, 2 * HALF * w.R, HEAD), z0: LOW + 0.05, depth: 0.25, fill: glass, jamb: brick }))
    const strips = (lo: number, hi: number) => (detail ? centres.filter((a) => a > lo && a < hi).map(strip) : [])
    wall(P, brick, us(-S14[0], S14[0]), LOW - 0.15, () => TOP, [...glazed, ...strips(-S14[0], S14[0])])
    // toward the nave roof only the parapet shows
    const lo = 10
    for (const a of steps(-PIER, PIER, SIZE).slice(0, -1)) {
      const b = a + (2 * PIER) / (steps(-PIER, PIER, SIZE).length - 1), g = (k: number, z: number): V3 => [...on(w, s, k, w.t), z]
      poly(brick, [g(a, lo), g(b, lo), g(b, TOP), g(a, TOP)], [0, -s, 0])
    }
    for (const m of [-1, 1]) {
      const span = (a: number, b: number): XY => (m > 0 ? [a, b] : [-b, -a])
      // the pier beside the glass porch, down to the ground; its front above LOW belongs to the wall
      const [p0, p1] = span(PIER, S14[0])
      wall(P, brick, m * s < 0 ? us(PIER, S14[0]) : us(-S14[0], -PIER), BASE, () => LOW - 0.15)
      bent(brick, w, s, p0, p1, 0, w.t, BASE, HEAD, 1, { front: true, foot: true, top: true })
      bent(brick, w, s, p0, p1, 0, w.t, HEAD, TOP, 1, { front: true, foot: true, top: true, ends: [p0, p1] })
      // over the two open slots
      const [u0, u1] = m * s < 0 ? [S14[0], w.end] : [-w.end, -S14[0]]
      const cut = [S14[0], S14[1], S15[0], S15[1], w.end]
      wall(P, brick, cut.map((a) => (m * s < 0 ? a : -a) * w.R).sort((a, b) => a - b), HEAD, () => TOP, strips(u0, u1))
      for (let i = 0; i < 4; i++) { const [a, b] = span(cut[i], cut[i + 1]); bent(brick, w, s, a, b, 0, w.t, HEAD, TOP, 1, { front: true, top: true, foot: i % 2 === 1, ends: i === 3 ? [m > 0 ? a : b] : [a, b] }) }
      const [h0, h1] = span(S14[1], S15[0]), [e0, e1] = span(S15[1], w.end), [c0, c1] = span(S14[1], S15[1]), [k0, k1] = span(S15[0], S15[1])
      bent(brick, w, s, h0, h1, 0, w.t, 5.15, HEAD, 1, { foot: true, top: true })
      bent(brick, w, s, e0, e1, 0, w.t, BASE, HEAD, 1, { foot: true, top: true })
      bent(pale, w, s, c0, c1, -0.07, w.t + 0.07, 4.9, 5.15, 1)
      bent(pale, w, s, k0, k1, 0.02, w.t - 0.02, 5.15, 5.35, 1, { foot: true })
    }
    bent(pale, w, s, -w.end - 0.001, w.end + 0.001, -0.05, w.t + 0.05, TOP, TOP + 0.09, SIZE)
  }

  // ------------------------------------------------------------ roofs
  const n = detail ? 24 : 12, ts = Array.from({ length: n + 1 }, (_, i) => -1 + (2 * i) / n)
  const y = (w: Shell, d: number, x: number) => w.A - w.R + Math.sqrt((w.R - d) ** 2 - x * x)
  for (let i = 0; i < n; i++) {
    const [a, b] = [ts[i], ts[i + 1]]
    for (const s of [-1, 1]) {
      const p = (t: number): V3 => [17.52 * t, s * (y(INNER, 0, 17.52 * t) - 0.1), LOW], q = (t: number): V3 => [18.32 * t, s * (y(OUTER, OUTER.t, 18.32 * t) + 0.1), LOW]
      poly(pale, [p(a), p(b), q(b), q(a)], [0, 0, 1])
    }
    const r = (t: number, s: number): V3 => [17.3 * t, s * (y(INNER, INNER.t, 17.3 * t) + 0.1), 12.72 - 0.1514 * 17.3 * Math.abs(t)]
    poly(pale, [r(a, -1), r(b, -1), r(b, 1), r(a, 1)], [0, 0, 1])
  }

  // ------------------------------------------------------------ the two ends: bronze conchas, glass slits and porches
  for (const m of [-1, 1]) {
    const R = 2.44, half = Math.asin(2.1 / R), k = detail ? 8 : 6
    const Q = round(0, 0, R), C: Face = (u, z, d = 0) => { const p = Q(u, z, d); return m > 0 ? [p[0] + 16.46, p[1], z] : [-p[0] - 16.46, -p[1], z] }
    const as = Array.from({ length: k + 1 }, (_, i) => (-half + (2 * half * i) / k) * R)
    wall(C, bronze, as, BASE, () => 10.1)
    for (let i = 0; i < k; i++) for (const [z0, z1, out] of [[4.9, 5.5, 0.1], [9.85, 10.15, 0.06], ...(detail ? [[2.42, 2.48, 0.03], [7.72, 7.78, 0.03]] : [])]) relief(bronze, C, rect(as[i], as[i + 1], z0, z1), out)
    if (detail) for (const u of as.slice(1, -1)) for (const [z0, z1] of [[BASE, 4.9], [5.5, 9.85]]) relief(bronze, C, rect(u - 0.03, u + 0.03, z0, z1), 0.03)
    const edge = as.map((u): V3 => C(u, 10.1, 0))
    poly(pale, [[m * 17.3, 0, 10.1], [m * 17.3, -m * 3, 10.1], ...edge, [m * 17.3, m * 3, 10.1]], [0, 0, 1])
    for (const s of [-1, 1]) {
      const pair = (a: XY, b: XY) => { const p: XY = [m * a[0], s * a[1]], q: XY = [m * b[0], s * b[1]]; return m * s > 0 ? between(p, q) : between(q, p) }
      const slit = pair([17.68, 2.08], [17.2, 2.98])
      glass.quad(slit.P(0, BASE, 0), slit.P(slit.l, BASE, 0), slit.P(slit.l, 10.1, 0), slit.P(0, 10.1, 0))
      if (detail) for (const z of [2.5, 5.2, 7.75]) relief(bronze, slit.P, rect(0, slit.l, z - 0.04, z + 0.04), 0.06)
      const g = pair([17.42, 3.45], [18.28, 4.9]), a = 0.14, b = g.l - 0.14, c = g.l / 2
      wall(g.P, bronze, [0, g.l], BASE, () => LOW, [[0.08, 4.65], [5.35, 7]].flatMap(([z0, z1]) => (detail ? [[a, c - 0.03], [c + 0.03, b]] : [[a, b]]).map(([u0, u1]): Hole => ({ head: flatHead((u0 + u1) / 2, u1 - u0, z1), z0, depth: 0.1, fill: glass, jamb: bronze }))))
      if (detail) relief(bronze, g.P, rect(a, b, 2.3, 2.38), -0.02, 0.11)
    }
  }

  // ------------------------------------------------------------ north porch: a free wall with a gateway, glass behind it
  {
    const a: XY = [-14.3, 8.8], b: XY = [-9.4, 10.3], l = Math.hypot(b[0] - a[0], b[1] - a[1]), p = (t: number, d: number): XY => [a[0] + ((b[0] - a[0]) * t + (b[1] - a[1]) * d) / l, a[1] + ((b[1] - a[1]) * t - (b[0] - a[0]) * d) / l]
    const block = (t0: number, t1: number, d0 = 0, d1 = 0.6): XY[] => [p(t0, d0), p(t1, d0), p(t1, d1), p(t0, d1)]
    prism(brick, block(0, 1.65), BASE, 4.5, { top: null }); prism(brick, block(3.7, l), BASE, 4.5, { top: null })
    prism(brick, block(0, l), 4.5, 5.2, { top: null, foot: true }); prism(pale, block(-0.05, l + 0.05, -0.05, 0.65), 5.2, 5.29, { foot: true })
    const room: XY[] = [p(1.45, 0.55), p(3.9, 0.55), [-10.1, 8.35], [-12.55, 7.65]]
    prism(glass, room, BASE, 4.4, { top: null })
    prism(bronze, [p(1.35, 0.58), p(4, 0.58), [-10.0, 8.35], [-12.65, 7.6]], 4.4, 4.88, { foot: true, top: pale })
    const door = between(p(3.7, 0.55), p(1.65, 0.55))
    if (detail) for (const u of [0.05, 0.68, 1.36, 2]) relief(bronze, door.P, rect(u - 0.04, u + 0.04, 0, 4.4), 0.06)
    relief(bronze, door.P, rect(0, door.l, 2.3, 2.42), 0.08)
  }

  // ------------------------------------------------------------ bell tower: three upright walls that never touch, louvres between
  const TT = 22.3, sides: [XY, XY][] = [[[-17.8, -9.0], [-16.0, -15.4]], [[-15.2, -15.8], [-5.2, -12.9]], [[-5.3, -11.5], [-17.2, -8.4]]]
  for (const [a, b] of sides) {
    const { P, l } = between(a, b), t = 0.4, c = l / 2, h = 20.9, g = 0.07, plan = offset(a, b, t)
    const slot = (z0: number, z1: number): Hole => ({ head: flatHead(c, 2 * g, z1), z0, depth: 0.1, fill: shade, jamb: shade })
    // a cross of joints in each face
    wall(P, brick, [0, l], BASE, () => h - g, [slot(11, h - g - 0.001)])
    wall(P, brick, [0, l], h + g, () => TT, [slot(h + g + 0.001, TT - 0.02)])
    shade.quad(P(0, h - g, 0.1), P(l, h - g, 0.1), P(l, h + g, 0.1), P(0, h + g, 0.1))
    shade.quad(P(0, h - g, 0), P(l, h - g, 0), P(l, h - g, 0.1), P(0, h - g, 0.1)); shade.quad(P(l, h + g, 0), P(0, h + g, 0), P(0, h + g, 0.1), P(l, h + g, 0.1))
    // its back and its two ends, cut in at the joint
    const B = between(b, a).P, back: Face = (u, z, d = 0) => B(u, z, d - t)
    brick.quad(back(0, BASE), back(l, BASE), back(l, TT), back(0, TT))
    for (const [u, k] of [[0, 1], [l, -1]]) for (const [z0, z1, d] of [[BASE, h - g, 0], [h - g, h + g, 0.1], [h + g, TT, 0]]) {
      const q = [P(u, z0, t), P(u, z0, d), P(u, z1, d), P(u, z1, t)]
      brick.cap(k > 0 ? q : q.reverse(), true)
    }
    prism(pale, offset([plan[0][0], plan[0][1]], [plan[1][0], plan[1][1]], t).map((p, i): XY => { const q = P(i === 1 || i === 2 ? l + 0.04 : -0.04, 0, i > 1 ? t + 0.04 : -0.04); return [q[0], q[1]] }), TT, TT + 0.08, { foot: true })
  }
  poly(pale, [[-17.5, -9.1, 21.5], [-15.8, -15.1, 21.5], [-15.1, -15.5, 21.5], [-5.6, -12.75, 21.5], [-5.6, -11.65, 21.5], [-16.9, -8.75, 21.5]], [0, 0, 1])
  const slats = (P: Face, l: number, z0: number, z1: number) => { if (detail) for (const z of steps(Math.max(0.1, z0), z1, 0.32).slice(1, -1)) relief(bronze, P, rect(0.02, l - 0.02, z - 0.04, z + 0.04), 0.07) }
  const E = between([-5.8, -12.85], [-5.8, -11.5])
  ;[21.75, 10.4, 8.2, 7.35, 5.1, 4.3, 2.15, 1.3, BASE].forEach((z1, i, all) => {
    const z0 = all[i + 1]; if (z0 === undefined) return
    const part = i % 2 ? bronze : pale
    part.quad(E.P(0, z0, 0), E.P(E.l, z0, 0), E.P(E.l, z1, 0), E.P(0, z1, 0)); if (i % 2) slats(E.P, E.l, z0, z1)
  })
  const NW = between([-16.65, -8.65], [-17.45, -9.45]), SW = between([-15.95, -14.75], [-14.7, -15.45])
  bronze.quad(NW.P(0, BASE), NW.P(NW.l, BASE), NW.P(NW.l, 21.75), NW.P(0, 21.75)); slats(NW.P, NW.l, 0, 21.75)
  pale.quad(SW.P(0, BASE), SW.P(SW.l, BASE), SW.P(SW.l, 21.75), SW.P(0, 21.75))

  // ------------------------------------------------------------ the low link from the tower to the church
  {
    const a: XY = [-14.95, -6.75], b: XY = [-15.54, -8.95], c: XY = [-8.435, -10.85], d: XY = [-7.95, -8.8]
    const w = between(a, b), e = between(c, d), top = 4.55
    wall(w.P, brick, [0, w.l], BASE, () => top, [{ head: flatHead(0.78, 0.9, 4.45), z0: 0.02, depth: 0.12, fill: glass, jamb: trim }])
    relief(trim, w.P, rect(0.33, 1.23, 2.44, 2.56), -0.03, 0.13)
    if (detail) for (const u of [0.38, 1.18]) relief(trim, w.P, rect(u - 0.05, u + 0.05, 0.02, 2.44), -0.04, 0.13)
    wall(e.P, brick, [0, e.l], BASE, () => top, [{ head: flatHead(1.65, 0.3, 4.45), z0: 0.05, depth: 0.12, fill: glass, jamb: bronze }])
    prism(bronze, [[-14.9, -6.7], [-15.6, -8.95], [-8.36, -10.85], [-7.88, -8.75]], top, 4.85, { foot: true, top: pale })
  }

  const parts: Layer[] = ([
    [brick, finish('brick', 0xbd7552)], [shade, finish('brick-shade', 0x9c5e45)], [pale, finish('zinc', 0xb9b8b2)], [glass, PALETTE.window], [bronze, finish('bronze', 0x6b625a)], [trim, PALETTE.trim],
  ] as [Part, MaterialSpec][]).map(([part, material]) => ({ part, material }))
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return parts
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-christophorus', 'St. Christophorus, Westerland', detail, build(detail), { wikidata: 'Q1264338' })
