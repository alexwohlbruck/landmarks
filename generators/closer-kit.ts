/**
 * Shared pieces for close-up (detail) models: walls with real openings,
 * bars, parapets, turned profiles and lettering. Original code, CC0-1.0.
 *
 * Same frame as `mesh.ts`: x east, y north, z up, metres. Every face is
 * given its outward normal, so `Part.tri` settles the winding.
 */
import { Part, type MaterialSpec, type V3, writeGlb } from './mesh'

export type XY = [number, number]
export type Rect = { s0: number; s1: number; z0: number; z1: number }
/** A point of a turned profile: radius, height, its normal, and the part painting the edge that leaves it. */
export type Turn = { r: number; z: number; nr: number; nz: number; part?: Part }

export const TAU = Math.PI * 2
export const unit = (x: number, y: number): XY => { const l = Math.hypot(x, y) || 1; return [x / l, y / l] }
const unit3 = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }

/** A flat quad facing `n`. */
export function flat(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  shaded(p, [a, b, c, d], [n, n, n, n])
}
/** A quad with a normal per corner; a side that has collapsed to a point drops its triangle. */
export function shaded(p: Part, v: V3[], n: V3[]) {
  for (const [i, j, k] of [[0, 1, 2], [0, 2, 3]]) {
    const [a, b, c] = [v[i], v[j], v[k]]
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]
    if (Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) < 1e-7) continue
    p.tri(a, b, c, undefined, undefined, undefined, [n[i], n[j], n[k]])
  }
}

/** Per part, how many panes each storey has so far. */
const numbered = new WeakMap<Part, number[]>()
/** Numbers for a run of panes that no other glass of this part has, `z` being its foot. */
export function numbers(p: Part, across: number, floors: number, z: number): XY {
  const taken = numbered.get(p) ?? []
  numbered.set(p, taken)
  const low = Math.min(255 - floors, Math.max(0, Math.round(z / 4)))
  let from = 0
  for (let k = low; k < low + floors; k++) from = Math.max(from, taken[k] ?? 0)
  if (from + across > 255) from = 0
  for (let k = low; k < low + floors; k++) taken[k] = from + across
  return [from, low]
}
/**
 * Number the panes of the glass that `draw` adds to `p`, for `_PANES`:
 * `place` says how many panes along the sheet and how many storeys up a
 * point lies. A `round` sheet starts again at its seam.
 */
export function panes(p: Part, across: number, floors: number, z: number, draw: () => void, place: (at: V3) => XY, { round = false, from = numbers(p, across, floors, z) } = {}) {
  const first = p.pos.length / 3
  draw()
  for (let i = first; i < p.pos.length / 3; i += 3) {
    const at = [0, 1, 2].map((k) => place([p.pos[(i + k) * 3], -p.pos[(i + k) * 3 + 2], p.pos[(i + k) * 3 + 1]]))
    const most = Math.max(...at.map(([s]) => s))
    at.forEach(([s, up], k) => {
      p.uv[(i + k) * 2] = from[0] + (round && most - s > across / 2 ? s + across : s)
      p.uv[(i + k) * 2 + 1] = from[1] + up
    })
  }
}
/** Panes round a circle, for `panes`: `n` in a full turn between two heights. */
export const around = ([cx, cy]: XY, n: number, z0: number, z1: number, floors = 1) => ([x, y, z]: V3): XY =>
  [((Math.atan2(y - cy, x - cx) / TAU + 1 + 1e-9) % 1) * n, (z - z0) / (z1 - z0) * floors]

/**
 * An upright wall plane from `a` to `b`, counter-clockwise round the
 * building, so its outside is on the right hand. `at(s, z, d)` is the point
 * `s` metres along, `z` up and `d` out of the wall (negative: into it).
 */
export class Face {
  readonly length: number
  readonly n: V3
  private readonly d: XY
  constructor(readonly a: XY, b: XY) {
    this.length = Math.hypot(b[0] - a[0], b[1] - a[1])
    this.d = unit(b[0] - a[0], b[1] - a[1])
    this.n = [this.d[1], -this.d[0], 0]
  }
  at(s: number, z: number, d = 0): V3 {
    return [this.a[0] + this.d[0] * s + this.n[0] * d, this.a[1] + this.d[1] * s + this.n[1] * d, z]
  }
  /** How far along the wall a point is. */
  from([x, y]: V3) { return (x - this.a[0]) * this.d[0] + (y - this.a[1]) * this.d[1] }
  get along(): V3 { return [this.d[0], this.d[1], 0] }

  /** A flat rectangle standing `d` out of the wall. */
  panel(p: Part, r: Rect, d = 0) {
    flat(p, this.at(r.s0, r.z0, d), this.at(r.s1, r.z0, d), this.at(r.s1, r.z1, d), this.at(r.s0, r.z1, d), this.n)
  }
  /** Glass standing `d` out of the wall, `n` panes along and `floors` up. */
  glass(p: Part, r: Rect, d = 0, n = 1, floors = 1, holes: Rect[] = []) {
    const place = (v: V3): XY => [(this.from(v) - r.s0) / (r.s1 - r.s0) * n, (v[2] - r.z0) / (r.z1 - r.z0) * floors]
    panes(p, n, floors, r.z0, () => holes.length ? this.wall(p, r, holes) : this.panel(p, r, d), place)
  }
  /** A bar or block on the wall between depths `d0` and `d1`: front, ends, top and underside. */
  block(p: Part, r: Rect, d0: number, d1: number, sides = { ends: true, top: true, under: true }) {
    const t = this.along, v = (s: number, z: number, d: number) => this.at(s, z, d)
    this.panel(p, r, d1)
    if (sides.ends) {
      flat(p, v(r.s1, r.z0, d0), v(r.s1, r.z1, d0), v(r.s1, r.z1, d1), v(r.s1, r.z0, d1), t)
      flat(p, v(r.s0, r.z0, d0), v(r.s0, r.z1, d0), v(r.s0, r.z1, d1), v(r.s0, r.z0, d1), [-t[0], -t[1], 0])
    }
    if (sides.top) flat(p, v(r.s0, r.z1, d0), v(r.s1, r.z1, d0), v(r.s1, r.z1, d1), v(r.s0, r.z1, d1), [0, 0, 1])
    if (sides.under) flat(p, v(r.s0, r.z0, d0), v(r.s1, r.z0, d0), v(r.s1, r.z0, d1), v(r.s0, r.z0, d1), [0, 0, -1])
  }
  /** The wall itself with rectangular openings cut through it; no reveals. */
  wall(p: Part, area: Rect, holes: Rect[] = []) {
    const cuts = (lo: number, hi: number, at: number[]) => [...new Set([lo, hi, ...at.filter((v) => v > lo && v < hi)])].sort((x, y) => x - y)
    const ss = cuts(area.s0, area.s1, holes.flatMap((h) => [h.s0, h.s1])), zs = cuts(area.z0, area.z1, holes.flatMap((h) => [h.z0, h.z1]))
    for (let i = 0; i < ss.length - 1; i++) for (let k = 0; k < zs.length - 1; k++) {
      const s = (ss[i] + ss[i + 1]) / 2, z = (zs[k] + zs[k + 1]) / 2
      if (holes.some((h) => s > h.s0 && s < h.s1 && z > h.z0 && z < h.z1)) continue
      this.panel(p, { s0: ss[i], s1: ss[i + 1], z0: zs[k], z1: zs[k + 1] })
    }
  }
  /** The four sides of an opening going `depth` into the wall, and the glass that closes it, `n` panes along and `floors` up. */
  opening(jamb: Part, pane: Part | null, r: Rect, depth: number, n = 1, floors = 1) {
    const t = this.along, v = (s: number, z: number, d: number) => this.at(s, z, d)
    flat(jamb, v(r.s0, r.z0, -depth), v(r.s0, r.z1, -depth), v(r.s0, r.z1, 0), v(r.s0, r.z0, 0), t)
    flat(jamb, v(r.s1, r.z0, -depth), v(r.s1, r.z1, -depth), v(r.s1, r.z1, 0), v(r.s1, r.z0, 0), [-t[0], -t[1], 0])
    flat(jamb, v(r.s0, r.z0, -depth), v(r.s1, r.z0, -depth), v(r.s1, r.z0, 0), v(r.s0, r.z0, 0), [0, 0, 1])
    flat(jamb, v(r.s0, r.z1, -depth), v(r.s1, r.z1, -depth), v(r.s1, r.z1, 0), v(r.s0, r.z1, 0), [0, 0, -1])
    if (pane) this.glass(pane, r, -depth, n, floors)
  }
  /** Upright bars dividing `r` into `n` lights, standing between depths `d0` and `d1`. */
  uprights(p: Part, r: Rect, n: number, width: number, d0: number, d1: number) {
    for (let i = 1; i < n; i++) {
      const s = r.s0 + (r.s1 - r.s0) * i / n
      this.block(p, { s0: s - width / 2, s1: s + width / 2, z0: r.z0, z1: r.z1 }, d0, d1, { ends: true, top: false, under: false })
    }
  }
  /** Level bars dividing `r` into `n` storeys. */
  levels(p: Part, r: Rect, n: number, height: number, d0: number, d1: number) {
    for (let i = 1; i < n; i++) {
      const z = r.z0 + (r.z1 - r.z0) * i / n
      this.block(p, { s0: r.s0, s1: r.s1, z0: z - height / 2, z1: z + height / 2 }, d0, d1, { ends: false, top: true, under: true })
    }
  }
  /** Flat strips of joint on the wall, stopped where an opening interrupts them. */
  strip(p: Part, r: Rect, holes: Rect[], d = 0.03) {
    const upright = r.z1 - r.z0 > r.s1 - r.s0
    let runs: [number, number][] = [upright ? [r.z0, r.z1] : [r.s0, r.s1]]
    for (const h of holes) {
      if (upright ? h.s1 <= r.s0 || h.s0 >= r.s1 : h.z1 <= r.z0 || h.z0 >= r.z1) continue
      const [lo, hi] = upright ? [h.z0, h.z1] : [h.s0, h.s1]
      runs = runs.flatMap(([a, b]) => ([[a, Math.min(b, lo)], [Math.max(a, hi), b]] as [number, number][]).filter(([x, y]) => y - x > 0.05))
    }
    for (const [a, b] of runs) this.panel(p, upright ? { ...r, z0: a, z1: b } : { ...r, s0: a, s1: b }, d)
  }
}

/** Corners of a rectangle in plan, counter-clockwise. */
export const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** The wall planes round a counter-clockwise ring. */
export const faces = (ring: XY[]): Face[] => ring.map((a, i) => new Face(a, ring[(i + 1) % ring.length]))
export const arcXY = ([cx, cy]: XY, r: number, a0: number, a1: number, steps: number): XY[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = (a0 + (a1 - a0) * i / steps) * Math.PI / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  })
/** A counter-clockwise ring moved inward by `d` (outward when negative). */
export function inset(ring: XY[], d: number): XY[] {
  return ring.map((b, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], c = ring[(i + 1) % ring.length]
    const u = unit(b[1] - a[1], a[0] - b[0]), v = unit(c[1] - b[1], b[0] - c[0])
    const k = Math.max(0.35, 1 + u[0] * v[0] + u[1] * v[1])
    return [b[0] - (u[0] + v[0]) * d / k, b[1] - (u[1] + v[1]) * d / k]
  })
}
/** Fill a simple counter-clockwise ring at height `z`, by clipping ears. */
export function fill(p: Part, ring: XY[], z: number, up = true) {
  const n: V3 = [0, 0, up ? 1 : -1], left = ring.map((_, i) => i)
  const side = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const put = (i: number, j: number, k: number) =>
    p.tri([...ring[i], z], [...ring[j], z], [...ring[k], z], undefined, undefined, undefined, [n, n, n])
  while (left.length > 3) {
    const at = left.findIndex((_, i) => {
      const [a, b, c] = [left.at(i - 1)!, left[i], left[(i + 1) % left.length]]
      if (side(ring[a], ring[b], ring[c]) <= 1e-9) return false
      return !left.some((q) => q !== a && q !== b && q !== c
        && side(ring[a], ring[b], ring[q]) >= 0 && side(ring[b], ring[c], ring[q]) >= 0 && side(ring[c], ring[a], ring[q]) >= 0)
    })
    if (at < 0) throw new Error('fill: the ring crosses itself')
    put(left.at(at - 1)!, left[at], left[(at + 1) % left.length])
    left.splice(at, 1)
  }
  put(left[0], left[1], left[2])
}

/**
 * Walls between two rings of the same corners, `lo` at `z0` and `hi` at
 * `z1`. Corners turning less than 35° shade as a curve. `inward` faces the
 * walls to the inside, for the back of a parapet.
 */
export function shell(p: Part, lo: XY[], hi: XY[], z0: number, z1: number, inward = false) {
  const n = lo.length, flip = inward ? -1 : 1
  const N = lo.map((a, i): V3 => {
    const b = lo[(i + 1) % n], c = hi[i], [x, y] = unit(b[1] - a[1], a[0] - b[0])
    const lean = ((c[0] - a[0]) * x + (c[1] - a[1]) * y) / (z1 - z0 || 1)
    return unit3([x, y, -lean])
  })
  const at = (i: number, own: number): V3 => {
    const a = N[(i + n - 1) % n], b = N[i], k = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
    const m = k > Math.cos(35 * Math.PI / 180) ? unit3([a[0] + b[0], a[1] + b[1], a[2] + b[2]]) : N[own]
    return [m[0] * flip, m[1] * flip, m[2] * flip]
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, l = at(i, i), r = at(j, i)
    shaded(p, [[...lo[i], z0], [...lo[j], z0], [...hi[j], z1], [...hi[i], z1]], [l, r, r, l])
  }
}
/** A flat ring between two rings of the same corners, facing up or down. */
export function rim(p: Part, outer: XY[], inner: XY[], z: number, up = true) {
  const n: V3 = [0, 0, up ? 1 : -1]
  outer.forEach((_, i) => {
    const j = (i + 1) % outer.length
    flat(p, [...outer[i], z], [...outer[j], z], [...inner[j], z], [...inner[i], z], n)
  })
}
/** The top of a building: a chamfered coping of `width`, its back, and a roof `drop` below. */
export function parapet(wall: Part, roof: Part, ring: XY[], z: number, width: number, drop: number, bevel = 0.12) {
  const edge = inset(ring, bevel), back = inset(ring, width)
  shell(wall, ring, edge, z - bevel, z)
  rim(wall, edge, back, z)
  shell(wall, back, back, z - drop, z, true)
  fill(roof, back, z - drop)
}
/** An upright solid: walls, top, and a chamfer round the top edge. */
export function solid(wall: Part, top: Part, ring: XY[], z0: number, z1: number, bevel = 0.1) {
  const edge = bevel ? inset(ring, bevel) : ring
  shell(wall, ring, ring, z0, z1 - bevel)
  if (bevel) shell(wall, ring, edge, z1 - bevel, z1)
  fill(top, edge, z1)
}

export const turn = (r: number, z: number, nr: number, nz: number, part?: Part): Turn => {
  const [a, b] = unit(nr, nz)
  return { r, z, nr: a, nz: b, part }
}
/** Profile points round a circle's arc, from `f0` to `f1` degrees. */
export const roll = (r: number, z: number, rad: number, f0: number, f1: number, steps: number, part?: Part): Turn[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const f = (f0 + (f1 - f0) * i / steps) * Math.PI / 180
    return { r: r + rad * Math.cos(f), z: z + rad * Math.sin(f), nr: Math.cos(f), nz: Math.sin(f), part }
  })
/** Join profiles standing at successive angles (radians) round an axis, as a lathe does. */
export function lathe(fallback: Part, [cx, cy]: XY, sections: { a: number; pts: Turn[] }[]) {
  const P = (a: number, q: Turn): V3 => [cx + q.r * Math.cos(a), cy + q.r * Math.sin(a), q.z]
  const N = (a: number, q: Turn): V3 => [q.nr * Math.cos(a), q.nr * Math.sin(a), q.nz]
  for (let s = 0; s + 1 < sections.length; s++) {
    const A = sections[s], B = sections[s + 1]
    for (let k = 0; k + 1 < A.pts.length; k++)
      shaded(A.pts[k].part ?? fallback, [P(A.a, A.pts[k]), P(B.a, B.pts[k]), P(B.a, B.pts[k + 1]), P(A.a, A.pts[k + 1])],
        [N(A.a, A.pts[k]), N(B.a, B.pts[k]), N(B.a, B.pts[k + 1]), N(A.a, A.pts[k + 1])])
  }
}
/** One profile turned all the way round. */
export const turned = (fallback: Part, c: XY, pts: Turn[], segs: number, phase = 0) =>
  lathe(fallback, c, Array.from({ length: segs + 1 }, (_, i) => ({ a: phase + i / segs * TAU, pts })))

/**
 * A bar from `a` to `b`: its outer face and two flanks, `up` pointing away
 * from the surface it lies on.
 */
export function rod(p: Part, a: V3, b: V3, up: V3, width: number, height: number) {
  const t = unit3([b[0] - a[0], b[1] - a[1], b[2] - a[2]])
  const s = unit3([t[1] * up[2] - t[2] * up[1], t[2] * up[0] - t[0] * up[2], t[0] * up[1] - t[1] * up[0]])
  const n = unit3([s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]])
  const at = (v: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => v[k] + s[k] * i * width / 2 + n[k] * j * height) as V3
  flat(p, at(a, -1, 1), at(b, -1, 1), at(b, 1, 1), at(a, 1, 1), n)
  for (const i of [-1, 1]) flat(p, at(a, i, 0), at(b, i, 0), at(b, i, 1), at(a, i, 1), [s[0] * i, s[1] * i, s[2] * i])
}

const curve = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): XY[] =>
  arcXY([0, 0], 1, a0, a1, n).map(([x, y]) => [cx + x * rx, cy + y * ry])
/** A plain round sans, as strokes in a box one unit high; `w` is each letter's width. */
const LETTERS: Record<string, { w: number; strokes: XY[][] }> = {
  A: { w: 0.8, strokes: [[[0, 0], [0.4, 1], [0.8, 0]], [[0.14, 0.34], [0.66, 0.34]]] },
  B: { w: 0.55, strokes: [[[0, 0], [0, 1], [0.27, 1], ...curve(0.27, 0.76, 0.22, 0.24, 60, -90, 4), [0, 0.52]], [[0.27, 0.52], ...curve(0.27, 0.26, 0.28, 0.26, 60, -90, 4), [0, 0]]] },
  C: { w: 0.85, strokes: [curve(0.5, 0.5, 0.5, 0.5, 50, 310, 9)] },
  D: { w: 0.8, strokes: [[[0, 0], [0, 1], [0.3, 1], ...curve(0.3, 0.5, 0.5, 0.5, 70, -90, 7), [0, 0]]] },
  E: { w: 0.55, strokes: [[[0.55, 0], [0, 0], [0, 1], [0.55, 1]], [[0, 0.52], [0.48, 0.52]]] },
  F: { w: 0.52, strokes: [[[0, 0], [0, 1], [0.52, 1]], [[0, 0.52], [0.46, 0.52]]] },
  G: { w: 0.95, strokes: [[...curve(0.5, 0.5, 0.5, 0.5, 50, 350, 10), [0.56, 0.42]]] },
  H: { w: 0.7, strokes: [[[0, 0], [0, 1]], [[0.7, 0], [0.7, 1]], [[0, 0.52], [0.7, 0.52]]] },
  I: { w: 0.05, strokes: [[[0.025, 0], [0.025, 1]]] },
  K: { w: 0.65, strokes: [[[0, 0], [0, 1]], [[0.62, 1], [0, 0.42]], [[0.2, 0.6], [0.65, 0]]] },
  L: { w: 0.5, strokes: [[[0, 1], [0, 0], [0.5, 0]]] },
  M: { w: 0.95, strokes: [[[0, 0], [0.12, 1], [0.475, 0.2], [0.83, 1], [0.95, 0]]] },
  N: { w: 0.75, strokes: [[[0, 0], [0, 1], [0.75, 0], [0.75, 1]]] },
  O: { w: 1, strokes: [curve(0.5, 0.5, 0.5, 0.5, 0, 360, 12)] },
  P: { w: 0.55, strokes: [[[0, 0], [0, 1], [0.27, 1], ...curve(0.27, 0.74, 0.28, 0.26, 60, -90, 5), [0, 0.48]]] },
  R: { w: 0.6, strokes: [[[0, 0], [0, 1], [0.27, 1], ...curve(0.27, 0.74, 0.28, 0.26, 60, -90, 5), [0, 0.48]], [[0.25, 0.48], [0.6, 0]]] },
  S: { w: 0.58, strokes: [[...curve(0.29, 0.76, 0.26, 0.24, 40, 250, 6), ...curve(0.29, 0.26, 0.29, 0.26, 70, -140, 6)]] },
  T: { w: 0.65, strokes: [[[0, 1], [0.65, 1]], [[0.325, 0], [0.325, 1]]] },
  U: { w: 0.72, strokes: [[[0, 1], ...curve(0.36, 0.36, 0.36, 0.36, 180, 360, 6), [0.72, 1]]] },
  Y: { w: 0.7, strokes: [[[0, 1], [0.35, 0.48], [0.7, 1]], [[0.35, 0.48], [0.35, 0]]] },
}
/** How long `text` runs, in metres, at a cap height and letter gap. */
export const measure = (text: string, height: number, gap: number, space: number) =>
  [...text].reduce((s, c) => s + (c === ' ' ? space : (LETTERS[c]?.w ?? 0) * height + gap), -gap)
/**
 * Raised letters. `at(s, z)` is the point on the wall `s` metres along the
 * line of text and `n(s)` the wall's outward normal there, so a line can
 * follow a curved wall.
 */
export function letters(p: Part, text: string, o: { height: number; gap: number; space: number; stroke: number; raise: number },
  at: (s: number, z: number) => V3, n: (s: number) => V3) {
  let s = 0
  for (const c of text) {
    if (c === ' ') { s += o.space; continue }
    const glyph = LETTERS[c]
    if (!glyph) throw new Error(`no letter ${c}`)
    for (const line of glyph.strokes) for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]], e = unit(b[0] - a[0], b[1] - a[1]), k = o.stroke / 2 / o.height
      const P = ([x, y]: XY, sign: number) => at(s + (x + e[0] * k * sign) * o.height, (y + e[1] * k * sign) * o.height)
      rod(p, P(a, -1), P(b, 1), n(s + glyph.w * o.height / 2), o.stroke, o.raise)
    }
    s += glyph.w * o.height + o.gap
  }
}

/** Write a detail model after checking it against the detail budget and an envelope, if one is given. */
export async function writeCloser(id: string, name: string, parts: { part: Part; material: MaterialSpec }[], extras: Record<string, unknown>) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > 40_000) throw new Error(`${id}: ${triangles} triangles, over the detail budget`)
  for (const { part, material } of parts) if (!part.pos.every(Number.isFinite)) throw new Error(`${id}: a broken corner in ${material.name}`)
  for (const { part, material } of parts) {
    if (!/^window/.test(material.name)) continue
    for (let i = 0; i < part.uv.length; i += 6) if (part.uv.slice(i, i + 6).every((v) => v === 0)) throw new Error(`${id}: glass in ${material.name} without a pane number`)
    material.panes = true
  }
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...extras })
  if (glb.length > 1_500_000) throw new Error(`${id}: ${glb.length} bytes, over the detail budget`)
  await Bun.write(new URL(`../models/${id}.detail.glb`, import.meta.url).pathname, glb)
  console.log(`${id}.detail.glb: ${triangles} triangles, ${(glb.length / 1024).toFixed(0)} KiB; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
}

export type Bays = {
  z0: number; z1: number; floors: number; bays: number
  /** Width of the pier between bays; half of one stands at each end. */
  pier: number
  /** Height of the band of wall between storeys, centred on each floor line. */
  band: number
  /** How far the panes sit behind the wall. */
  depth?: number
  /** Lights in a bay, the width of the bar between them, and how far it stands back. */
  lights?: number; bar?: number; barDepth?: number
  /** How far the bands stand back from the piers' face. */
  bandDepth?: number
  /** False leaves out the bands' undersides, high up where nobody sees them. */
  under?: boolean
  /** Another finish for the bands, or for the piers between the outermost two. */
  bandPart?: Part; pierPart?: Part
}
/**
 * A storeyed wall with every window set back in it, cheaply: one sheet of
 * glass, piers and bands standing in front of it. About six triangles a
 * storey and six a pier, however many windows that makes.
 */
export function bays(f: Face, wall: Part, pane: Part, o: Bays) {
  const { z0, z1, floors, bays: n, pier, band, depth = 0.35, lights = 1, bar = 0.25, barDepth = (o.depth ?? 0.35) * 0.4, bandDepth = 0, under = true } = o
  const L = f.length, up = (z1 - z0) / floors, run: Rect = { s0: 0, s1: L, z0, z1 }
  f.glass(pane, run, -depth, n * lights, floors)
  const across = { ends: false, top: true, under: true }, upright = { ends: true, top: false, under: false }
  for (let k = 0; k <= floors; k++) {
    const z = z0 + k * up, lo = Math.max(z0, z - band / 2), hi = Math.min(z1, z + band / 2)
    if (hi > lo) f.block(o.bandPart ?? wall, { ...run, z0: lo, z1: hi }, -depth, -bandDepth, { ...across, top: k < floors, under: under && k > 0 })
  }
  for (let i = 0; i <= n; i++) {
    const s = i / n * L
    f.block(i > 0 && i < n ? o.pierPart ?? wall : wall, { ...run, s0: Math.max(0, s - pier / 2), s1: Math.min(L, s + pier / 2) }, -depth, i > 0 && i < n && o.pierPart ? -0.06 : 0, upright)
    if (i < n) for (let j = 1; j < lights; j++) {
      const m = s + pier / 2 + (L / n - pier) * j / lights
      f.block(wall, { ...run, s0: m - bar / 2, s1: m + bar / 2 }, -depth, -barDepth, upright)
    }
  }
}
/** A slim post of three faces standing on a wall at `p`, facing `n`, pointed at the top. */
export function post(p: Part, at: XY, n: XY, z0: number, z1: number, width: number, depth: number, tip = 0) {
  const t: XY = [-n[1], n[0]], c = (i: number, d: number): XY => [at[0] + t[0] * i * width / 2 + n[0] * d, at[1] + t[1] * i * width / 2 + n[1] * d]
  const [a, b, front] = [c(-1, 0), c(1, 0), c(0, depth)]
  for (const [u, v] of [[a, front], [front, b]] as [XY, XY][]) {
    const [x, y] = unit(v[1] - u[1], u[0] - v[0]), s = x * n[0] + y * n[1] < 0 ? -1 : 1
    const top = (q: XY) => q === front ? z1 + tip : z1
    flat(p, [...u, z0], [...v, z0], [...v, top(v)], [...u, top(u)], [x * s, y * s, 0])
  }
}

/** Mouldings run round a ring: `profile` is (out from the ring, height), bottom to top. */
export function mould(p: Part, ring: XY[], profile: [number, number][]) {
  for (let i = 0; i + 1 < profile.length; i++) {
    const [d0, z0] = profile[i], [d1, z1] = profile[i + 1]
    if (Math.abs(z1 - z0) < 1e-6) rim(p, inset(ring, -Math.max(d0, d1)), inset(ring, -Math.min(d0, d1)), z0, d1 < d0)
    else shell(p, inset(ring, -d0), inset(ring, -d1), z0, z1)
  }
}
/** Brackets or dentils under a cornice, `gap` apart along every face long enough to carry one. */
export function brackets(p: Part, ring: XY[], z0: number, z1: number, gap: number, width: number, out: number) {
  for (const f of faces(ring)) {
    const n = Math.max(f.length > gap * 0.6 ? 1 : 0, Math.round(f.length / gap))
    for (let i = 0; i < n; i++) {
      const s = (i + 0.5) / n * f.length
      f.block(p, { s0: s - width / 2, s1: s + width / 2, z0, z1 }, 0, out, { ends: true, top: false, under: true })
    }
  }
}
/**
 * A round-headed opening filling `r`: the wall over its head, the reveal,
 * and the pane behind. `r.z1` is the top of the wall above the arch.
 */
export function arch(f: Face, wall: Part, pane: Part | null, r: Rect, crown: number, depth: number, steps = 10) {
  const w = (r.s1 - r.s0) / 2, mid = (r.s0 + r.s1) / 2, spring = r.z1 - crown - w
  const at = (i: number): XY => { const a = Math.PI * i / steps; return [mid + w * Math.cos(a), spring + w * Math.sin(a)] }
  for (let i = 0; i < steps; i++) {
    const [a, b] = [at(i), at(i + 1)], m = Math.PI * (i + 0.5) / steps, t = f.along
    flat(wall, f.at(a[0], a[1]), f.at(b[0], b[1]), f.at(b[0], r.z1), f.at(a[0], r.z1), f.n)
    const c = -Math.cos(m), n: V3 = [t[0] * c, t[1] * c, -Math.sin(m)]
    flat(wall, f.at(a[0], a[1]), f.at(b[0], b[1]), f.at(b[0], b[1], -depth), f.at(a[0], a[1], -depth), n)
  }
  const t = f.along
  flat(wall, f.at(r.s0, r.z0), f.at(r.s0, spring), f.at(r.s0, spring, -depth), f.at(r.s0, r.z0, -depth), t)
  flat(wall, f.at(r.s1, r.z0), f.at(r.s1, spring), f.at(r.s1, spring, -depth), f.at(r.s1, r.z0, -depth), [-t[0], -t[1], 0])
  flat(wall, f.at(r.s0, r.z0), f.at(r.s1, r.z0), f.at(r.s1, r.z0, -depth), f.at(r.s0, r.z0, -depth), [0, 0, 1])
  if (pane) f.glass(pane, { ...r, z1: spring + w }, -depth)
}
/**
 * A wall that follows a bent line, with columns of windows at `holes`
 * (from, to along the line), one window a storey.
 */
export function bent(line: XY[], wall: Part, pane: Part, holes: [number, number][], o: { z0: number; z1: number; floors: number; band: number; depth?: number }) {
  const depth = o.depth ?? 0.3
  let from = 0
  const first = holes.map(() => numbers(pane, 1, o.floors, o.z0))
  for (let i = 0; i + 1 < line.length; i++) {
    const f = new Face(line[i], line[i + 1]), to = from + f.length
    const cuts = [0, f.length, ...holes.flat().map((h) => h - from).filter((h) => h > 0.02 && h < f.length - 0.02)].sort((a, b) => a - b)
    for (let k = 0; k + 1 < cuts.length; k++) {
      const [s0, s1] = [cuts[k], cuts[k + 1]], mid = from + (s0 + s1) / 2, whole: Rect = { s0, s1, z0: o.z0, z1: o.z1 }
      const hole = holes.find(([a, b]) => mid > a && mid < b)
      if (!hole) { f.wall(wall, whole); continue }
      // A pane goes on round the bend, so its parts share a number.
      const begins = hole[0] - from, wide = hole[1] - hole[0]
      panes(pane, 1, o.floors, o.z0, () => f.panel(pane, whole, -depth),
        (v) => [(f.from(v) - begins) / wide, (v[2] - o.z0) / (o.z1 - o.z0) * o.floors], { from: first[holes.indexOf(hole)] })
      for (let j = 0; j <= o.floors; j++) {
        const z = o.z0 + (o.z1 - o.z0) * j / o.floors
        f.block(wall, { s0, s1, z0: Math.max(o.z0, z - o.band / 2), z1: Math.min(o.z1, z + o.band / 2) }, -depth, 0, { ends: false, top: true, under: false })
      }
      const t = f.along
      if (Math.abs(from + s0 - hole[0]) < 0.05) flat(wall, f.at(s0, o.z0), f.at(s0, o.z1), f.at(s0, o.z1, -depth), f.at(s0, o.z0, -depth), t)
      if (Math.abs(from + s1 - hole[1]) < 0.05) flat(wall, f.at(s1, o.z0), f.at(s1, o.z1), f.at(s1, o.z1, -depth), f.at(s1, o.z0, -depth), [-t[0], -t[1], 0])
    }
    from = to
  }
}
