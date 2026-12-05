/**
 * Helpers shared by the Madrid batch's large historic buildings (Palacio de
 * Cibeles, Catedral de la Almudena, Palacio Real): massing from a table of
 * OSM building:part rings, copied into each generator as constants so the
 * generators run offline. Not a model on its own.
 *
 * A part is a counter-clockwise ring in the model frame with a base and top
 * height. Walls a neighbouring part hides (the point just outside the wall
 * lies inside a part that covers the same heights) are left out, so the
 * table can be extruded whole without paying for the walls between parts.
 */
import { Part, type V3 } from './mesh'
import { cap, inset, type XY } from './chi-aon-center'

export type Mass = { ring: XY[]; z0: number; z1: number; roof?: 'flat' | 'mansard' | 'pyramid' | 'hip' | 'gable'; rise?: number; tag?: string }

export const centroid = (r: XY[]): XY => [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length]

export function inside(pt: XY, poly: XY[]) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

/** Drop near-duplicate and collinear points (keeps the ring's shape to `tol` metres). */
export function simplify(r: XY[], tol = 0.35): XY[] {
  let pts = r.filter((p, i) => Math.hypot(p[0] - r[(i + 1) % r.length][0], p[1] - r[(i + 1) % r.length][1]) > 0.05)
  let changed = true
  while (changed && pts.length > 3) {
    changed = false
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i + pts.length - 1) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length]
      const L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1
      const d = Math.abs((c[0] - a[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (c[1] - a[1])) / L
      if (d < tol) { pts.splice(i, 1); changed = true; break }
    }
  }
  return pts
}

/** The wall a→b of a ring: a function for points s along it, z up, `out` outside. */
export function wallOf(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  return { L, u, n, P: (s: number, z: number, out = 0): V3 => [a[0] + u[0] * s + n[0] * out, a[1] + u[1] * s + n[1] * out, z] }
}

/** True if wall a→b of mass m, from z0 to z1, is hidden by another mass. */
function hidden(masses: Mass[], m: Mass, a: XY, b: XY, z0: number, z1: number) {
  const { L, P } = wallOf(a, b)
  const probes = [0.2, 0.5, 0.8].map((t) => P(L * t, 0, 0.3))
  return masses.some((q) => q !== m && q.z0 <= z0 + 0.01 && q.z1 >= z1 - 0.01 && probes.every((p) => inside([p[0], p[1]], q.ring)))
}

/**
 * Extrude the masses: walls into `wall` (hidden ones skipped), tops into
 * `roof` by each mass's roof shape. Returns the walls drawn, for windows.
 */
export function extrude(masses: Mass[], wall: Part, roof: Part, opts: { minWall?: number } = {}) {
  const drawn: { a: XY; b: XY; z0: number; z1: number; m: Mass }[] = []
  for (const m of masses) {
    const r = m.ring
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < (opts.minWall ?? 0.05)) continue
      if (hidden(masses, m, a, b, m.z0, m.z1)) continue
      wall.quad([a[0], a[1], m.z0], [b[0], b[1], m.z0], [b[0], b[1], m.z1], [a[0], a[1], m.z1])
      drawn.push({ a, b, z0: m.z0, z1: m.z1, m })
    }
    // a top that another mass covers is not drawn
    const c = centroid(r)
    if (masses.some((q) => q !== m && q.z0 <= m.z1 + 0.01 && q.z1 > m.z1 + 0.5 && inside(c, q.ring) && r.every((p) => inside(p, q.ring) || Math.hypot(p[0] - c[0], p[1] - c[1]) < 0.01))) continue
    topOf(roof, m, wall)
  }
  return drawn
}

/** The top of a mass: flat, a mansard (sloped ring then a flat), a pyramid or a hip to its inset. */
export function topOf(roof: Part, m: Mass, wall: Part = roof) {
  const r = m.ring, z = m.z1, rise = m.rise ?? 0
  if (!m.roof || m.roof === 'flat' || rise <= 0) { cap(roof, r, z); return }
  if (m.roof === 'gable' && r.length === 4) {
    // ridge along the longer pair of sides, the gable ends in the wall material
    const len = (i: number) => Math.hypot(r[(i + 1) % 4][0] - r[i][0], r[(i + 1) % 4][1] - r[i][1])
    const k = len(0) + len(2) >= len(1) + len(3) ? 0 : 1
    const [a, b, c, d] = [r[k], r[k + 1], r[(k + 2) % 4], r[(k + 3) % 4]]
    const mid = (p: XY, q: XY): V3 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z + rise]
    const mbc = mid(b, c), mda = mid(d, a)
    const P = (p: XY): V3 => [p[0], p[1], z]
    roof.quad(P(a), P(b), mbc, mda)
    roof.quad(P(c), P(d), mda, mbc)
    wall.tri(P(b), P(c), mbc)
    wall.tri(P(d), P(a), mda)
    return
  }
  if (m.roof === 'pyramid') {
    const [cx, cy] = centroid(r)
    for (let i = 0; i < r.length; i++) { const j = (i + 1) % r.length; roof.tri([r[i][0], r[i][1], z], [r[j][0], r[j][1], z], [cx, cy, z + rise]) }
    return
  }
  // mansard / hip: slope in by `rise` (mansard steep: in by rise/2.5) then flat
  const d = m.roof === 'mansard' ? rise / 2.5 : rise
  const span = Math.min(...r.map((p) => Math.hypot(p[0] - centroid(r)[0], p[1] - centroid(r)[1])))
  const ins = inset(r, Math.min(d, span * 0.8))
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    roof.quad([r[i][0], r[i][1], z], [r[j][0], r[j][1], z], [ins[j][0], ins[j][1], z + rise], [ins[i][0], ins[i][1], z + rise])
  }
  cap(roof, ins, z + rise)
}

/** A slender pinnacle: a square shaft of half-width w from z0 to z1 and a spike of `spike` above. */
export function pinnacle(p: Part, x: number, y: number, w: number, z0: number, z1: number, spike: number) {
  const r: XY[] = [[x - w, y - w], [x + w, y - w], [x + w, y + w], [x - w, y + w]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    p.quad([r[i][0], r[i][1], z0], [r[j][0], r[j][1], z0], [r[j][0], r[j][1], z1], [r[i][0], r[i][1], z1])
    p.tri([r[i][0], r[i][1], z1], [r[j][0], r[j][1], z1], [x, y, z1 + spike])
  }
}

/**
 * Window panels on the drawn walls longer than `minLen`: bays `bay` wide on a
 * `pitch`, one row per storey from `z0` (skipping storeys listed in `skip`).
 */
export function windows(win: Part, walls: { a: XY; b: XY; z0: number; z1: number }[], o: { storey: number; first: number; pitch: number; bay: number; minLen?: number; top?: number; skip?: (z: number) => boolean; filter?: (a: XY, b: XY) => boolean }) {
  for (const w of walls) {
    if (o.filter && !o.filter(w.a, w.b)) continue
    const { L, P } = wallOf(w.a, w.b)
    if (L < (o.minLen ?? 5)) continue
    const n = Math.max(1, Math.floor((L - 1.5) / o.pitch)), s0 = (L - n * o.pitch) / 2
    const hWin = o.storey * 0.55
    for (let z = Math.max(w.z0, o.first); z + hWin < w.z1 - 0.6 && z < (o.top ?? 1e9); z += o.storey) {
      if (o.skip?.(z)) continue
      for (let k = 0; k < n; k++) {
        const s = s0 + (k + 0.5) * o.pitch
        win.quad(P(s - o.bay / 2, z, 0.05), P(s + o.bay / 2, z, 0.05), P(s + o.bay / 2, z + hWin, 0.05), P(s - o.bay / 2, z + hWin, 0.05))
      }
    }
  }
}
