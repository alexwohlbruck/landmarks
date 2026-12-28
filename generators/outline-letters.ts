/**
 * Lettering and logos drawn as filled outlines, for signs whose letters are
 * not strokes of even width (`generators/lettering.ts` draws those). Trace
 * each letter's outline from a licensed photo, square-on or rectified.
 *
 *   outlines(white, [{ ring: [...], holes: [[...]] }], { depth: 0.4, place })
 *
 * `place(u, v, w)` maps the tracing onto the sign: u to the reader's right,
 * v up, w out of the sign face toward the reader, in model metres.
 */
import { ShapeUtils, Vector2 } from 'three'
import { Part, type V3, cross, sub } from './mesh'

export type Pt = [number, number]
export type Glyph = { ring: Pt[]; holes?: Pt[][] }

/** Points of an elliptical arc about c from angle a0 to a1 (degrees, counter-clockwise when a1 > a0). */
export function arc(c: Pt, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (a0 + (a1 - a0) * i / n) * Math.PI / 180
    return [c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)] as Pt
  })
}

/** Points of a quadratic Bézier from a to b through control c, both ends included. */
export function curve(a: Pt, c: Pt, b: Pt, n: number): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, s = 1 - t
    return [s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]] as Pt
  })
}

/** Fronts of the glyphs, and their sides too unless `flat`. */
export function outlines(part: Part, glyphs: Glyph[], o: { depth: number; place: (u: number, v: number, w: number) => V3; flat?: boolean; side?: Part }) {
  const origin = o.place(0, 0, 0)
  const dir = (u: number, v: number, w: number) => sub(o.place(u, v, w), origin)
  const facing = (p: Part, pts: V3[], want: V3) => {
    const n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))
    const q = n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0 ? pts : [...pts].reverse()
    for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
  }
  for (const g of glyphs) {
    // ShapeUtils wants the outline counter-clockwise and the holes clockwise.
    const turn = (r: Pt[], ccw: boolean) => (ShapeUtils.area(r.map(([x, y]) => new Vector2(x, y))) > 0) === ccw ? r : [...r].reverse()
    const ring = turn(g.ring, true), holes = (g.holes ?? []).map((h) => turn(h, false))
    const all = [ring, ...holes].flat()
    const tris = ShapeUtils.triangulateShape(ring.map(([x, y]) => new Vector2(x, y)), holes.map((h) => h.map(([x, y]) => new Vector2(x, y))))
    for (const t of tris) facing(part, t.map((i) => o.place(all[i][0], all[i][1], o.depth)), dir(0, 0, 1))
    if (o.flat) continue
    for (const r of [ring, ...holes]) for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      // the solid is on the left of every ring, so the outside is on the right
      facing(o.side ?? part, [o.place(a[0], a[1], 0), o.place(b[0], b[1], 0), o.place(b[0], b[1], o.depth), o.place(a[0], a[1], o.depth)], dir(b[1] - a[1], a[0] - b[0], 0))
    }
  }
}
