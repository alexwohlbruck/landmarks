/**
 * Shared kit for the Plaza de la Revolución models (hav-minint, hav-mincom,
 * hav-minfar, hav-biblioteca-nacional, hav-palacio-revolucion,
 * hav-teatro-nacional): boxes, extruded OSM rings, facade grids and the
 * steel-rod reliefs that stand off the ministries' walls. CC0-1.0.
 *
 * Frame: x east, y north, z up, metres (Part maps it to glTF).
 */
import { Part, type V3 } from './mesh'
import { strokes, type Pt } from './lettering'

export type XY = [number, number]

export const quad = (p: Part, a: V3, b: V3, c: V3, d: V3) => p.quad(a, b, c, d)

/** An axis-aligned box; `top`/`bottom` pick the parts for its caps (null leaves one off). */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom: Part | null = null) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
  if (bottom) quad(bottom, [x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0])
}

/** Signed area, positive counter-clockwise from above. */
export const ringArea = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
export const ccw = (r: XY[]) => (ringArea(r) < 0 ? [...r].reverse() : [...r])

/** Ear-clipping triangulation of a simple ring (counter-clockwise). */
export function triangulate(ring: XY[]): [number, number, number][] {
  const idx = ring.map((_, i) => i), out: [number, number, number][] = []
  const a2 = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => a2(a, b, p) > 1e-9 && a2(b, c, p) > 1e-9 && a2(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let clipped = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const ar = a2(ring[i0], ring[i1], ring[i2])
      if (ar <= 1e-9) { if (Math.abs(ar) <= 1e-9) { idx.splice(k, 1); clipped = true; break } continue }
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inside(ring[j], ring[i0], ring[i1], ring[i2]))) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); clipped = true; break
    }
    if (!clipped) throw new Error('triangulation failed')
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

/** A flat cap over a ring at height z, facing up (or down). */
export function capRing(p: Part, ring: XY[], z: number, up = true) {
  const r = ccw(ring)
  for (const [a, b, c] of triangulate(r)) {
    if (up) p.tri([...r[a], z], [...r[b], z], [...r[c], z])
    else p.tri([...r[a], z], [...r[c], z], [...r[b], z])
  }
}

/** The walls of a ring between z0 and z1 (outward-facing), and optionally its roof. */
export function prism(walls: Part, ring: XY[], z0: number, z1: number, roof: Part | null = walls) {
  const r = ccw(ring)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    quad(walls, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  if (roof) capRing(roof, r, z1)
}

/** Offset a counter-clockwise ring outward by d (mitred). */
export function offsetRing(ring: XY[], d: number): XY[] {
  const r = ccw(ring), n = r.length
  return r.map((v, i) => {
    const a = r[(i - 1 + n) % n], b = r[(i + 1) % n]
    const l1 = Math.hypot(v[0] - a[0], v[1] - a[1]) || 1, l2 = Math.hypot(b[0] - v[0], b[1] - v[1]) || 1
    const n1 = [(v[1] - a[1]) / l1, -(v[0] - a[0]) / l1], n2 = [(b[1] - v[1]) / l2, -(b[0] - v[0]) / l2]
    const k = Math.max(0.3, 1 + n1[0] * n2[0] + n1[1] * n2[1])
    return [v[0] + (d * (n1[0] + n2[0])) / k, v[1] + (d * (n1[1] + n2[1])) / k] as XY
  })
}

/**
 * A wall face for facade work: `at(u, z, out)` is the point u metres along
 * the face from `a` toward `b`, at height z, `out` metres in front of it.
 * The face's outward side is to the right walking from a to b (a ring
 * counter-clockwise from above has every face outward this way).
 */
export function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const at = (u: number, z: number, out = 0): V3 => [a[0] + t[0] * u + n[0] * out, a[1] + t[1] * u + n[1] * out, z]
  return { L, t, n, at }
}

/** A flat panel on a face, `out` metres in front of it. */
export function panel(p: Part, f: ReturnType<typeof face>, u0: number, u1: number, z0: number, z1: number, out = 0.05) {
  quad(p, f.at(u0, z0, out), f.at(u1, z0, out), f.at(u1, z1, out), f.at(u0, z1, out))
}

/** A bar standing proud of a face: front and the two sides plus its top and bottom (a fin or a shelf). */
export function proud(p: Part, f: ReturnType<typeof face>, u0: number, u1: number, z0: number, z1: number, depth: number, out0 = 0) {
  const A = (u: number, z: number, o: number) => f.at(u, z, o)
  quad(p, A(u0, z0, out0 + depth), A(u1, z0, out0 + depth), A(u1, z1, out0 + depth), A(u0, z1, out0 + depth))
  quad(p, A(u0, z0, out0), A(u0, z0, out0 + depth), A(u0, z1, out0 + depth), A(u0, z1, out0))
  quad(p, A(u1, z0, out0 + depth), A(u1, z0, out0), A(u1, z1, out0), A(u1, z1, out0 + depth))
  quad(p, A(u0, z1, out0 + depth), A(u1, z1, out0 + depth), A(u1, z1, out0), A(u0, z1, out0))
  quad(p, A(u0, z0, out0), A(u1, z0, out0), A(u1, z0, out0 + depth), A(u0, z0, out0 + depth))
}

export type Relief = {
  /** Traced centre-lines, in the photo's metres: u right from the wall's left edge, v up from its foot. */
  paths: Pt[][]
  /** Scale from photo metres to the wall (the wall's measured width over the traced width). */
  scale: number
  /** The wall point for (u, v) in wall metres, `out` metres in front of the wall. */
  wall: (u: number, v: number, out: number) => V3
  width: number
  depth: number
  standoff: number
}

/**
 * Steel-rod relief: each traced line becomes a rod `width` wide and
 * `depth` deep, standing `standoff` off the wall, as Enrique Ávila's
 * portraits do (their shadows fall a rod's width or two below them).
 */
export function relief(p: Part, r: Relief, widthFor?: (path: Pt[]) => number) {
  for (const path of r.paths) {
    const w = widthFor ? widthFor(path) : r.width
    strokes(p, [path.map(([u, v]) => [u * r.scale, v * r.scale] as Pt)], {
      width: w,
      depth: r.depth,
      place: (u, v, w2) => r.wall(u, v, r.standoff + w2),
    })
  }
}

/** A five-pointed star plate (front and rim), point up, on a wall. */
export function starPlate(p: Part, wall: (u: number, v: number, out: number) => V3, cu: number, cv: number, R: number, out0: number, depth: number) {
  const pts: Pt[] = []
  for (let k = 0; k < 10; k++) {
    const a = Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 === 0 ? R : R * 0.38
    pts.push([cu + r * Math.cos(a), cv + r * Math.sin(a)])
  }
  const c = wall(cu, cv, out0 + depth)
  for (let k = 0; k < 10; k++) {
    const a = pts[k], b = pts[(k + 1) % 10]
    p.tri(c, wall(a[0], a[1], out0 + depth), wall(b[0], b[1], out0 + depth))
    quad(p, wall(a[0], a[1], out0), wall(b[0], b[1], out0), wall(b[0], b[1], out0 + depth), wall(a[0], a[1], out0 + depth))
  }
}
