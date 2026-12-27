/**
 * Timber framing for the houses at Neubrandenburg's town gates. Every member is cut off at the outline of its wall, so
 * rails and posts run up to the rafters and the corners instead of ending in the plaster.
 *
 * A wall is drawn in its own plane: s along it (the world's x or y), z up. `flip` is for walls that are seen with s
 * running to the left (those facing west and north).
 */
import type { Part, V3 } from './mesh'

type XY = [number, number]
export type Wall = { at: (s: number, z: number, d: number) => V3; flip: boolean; outline: XY[] }

/** Cuts a polygon to a convex outline, both counter-clockwise. */
function clip(p: XY[], outline: XY[]): XY[] {
  for (let i = 0; i < outline.length && p.length; i++) {
    const a = outline[i], b = outline[(i + 1) % outline.length], out: XY[] = []
    const side = (q: XY) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])
    for (let j = 0; j < p.length; j++) {
      const q = p[j], r = p[(j + 1) % p.length], x = side(q), y = side(r)
      if (x >= 0) out.push(q)
      if (x * y < 0) { const t = x / (x - y); out.push([q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t]) }
    }
    p = out
  }
  return p.filter((q, i) => { const r = p[(i + 1) % p.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > 1e-4 })
}

/** Carpentry on one wall. `solid` draws the members' sides as well as their fronts; the low models do without. */
export function carpenter(part: Part, wall: Wall, w: number, solid: boolean) {
  const board = (p: XY[], d: number, cut = true) => {
    const q = cut ? clip(p, wall.outline) : p
    if (q.length < 3) return
    const tri = (a: V3, b: V3, c: V3) => (wall.flip ? part.tri(a, c, b) : part.tri(a, b, c))
    const f = q.map(([s, z]) => wall.at(s, z, d))
    for (let i = 1; i + 1 < f.length; i++) tri(f[0], f[i], f[i + 1])
    if (!solid) return
    const g = q.map(([s, z]) => wall.at(s, z, 0))
    for (let i = 0; i < f.length; i++) { const j = (i + 1) % f.length; tri(g[i], g[j], f[j]); tri(g[i], f[j], f[i]) }
  }
  return {
    board,
    rail: (z: number, s0: number, s1: number, d = 0.07) => board([[s0, z - w / 2], [s1, z - w / 2], [s1, z + w / 2], [s0, z + w / 2]], d),
    post: (s: number, z0: number, z1: number, d = 0.075) => board([[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]], d),
    /** A brace between two points that lie on the middle lines of the timbers it runs into, which cover its ends. */
    brace: (a: XY, b: XY, d = 0.06) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * w * 0.42, y = ((b[0] - a[0]) / l) * w * 0.42
      board([[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]], d)
    },
    /** A rafter under the roof's edge from a up or down to b, given left to right; `h` its height measured plumb. */
    rafter: (a: XY, b: XY, h = w * 1.35, d = 0.085) => board([[a[0], a[1] - h], [b[0], b[1] - h], b, a], d, false),
    /** The corner post of a wall ending at s = c, wrapped round the corner so that no plaster shows between the two sides' posts. */
    corner: (c: number, dir: -1 | 1, z0: number, z1: number, d = 0.075) => {
      const a = c + dir * d, b = c - dir * (w - d)
      board([[Math.min(a, b), z0], [Math.max(a, b), z0], [Math.max(a, b), z1], [Math.min(a, b), z1]], d, false)
    },
  }
}
