/**
 * Raised block letters for signs on walls: original procedural geometry, CC0-1.0.
 *
 * A bold condensed sans with square-cut ends. Each letter is a set of convex
 * pieces in cap heights (1), so its corners stay clean; `w` is its width.
 * Pieces of one letter may overlap: they share one colour and one plane.
 */
import type { Part, V3 } from './mesh'

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
/** A convex polygon turned to face `n`, flat shaded. */
function fan(p: Part, q: V3[], n: V3) {
  const l = Math.hypot(n[0], n[1], n[2]), m: V3 = [n[0] / l, n[1] / l, n[2] / l]
  const pts = dot(cross(sub(q[1], q[0]), sub(q[2], q[0])), m) < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [m, m, m])
}
const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => fan(p, [a, b, c, d], n)

// they share one colour and one plane.
type P2 = [number, number]
const SW = 0.17 // stroke, in cap heights
const bar2 = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A slanting stroke with level ends: h wide at (x0, y0) and at (x1, y1), y0 < y1. */
const slant = (x0: number, y0: number, x1: number, y1: number, h: number): P2[] => [[x0, y0], [x0 + h, y0], [x1 + h, y1], [x1, y1]]
/** A quarter (or more) of an elliptical ring, from angle a0 to a1, stroke SW. */
function bend(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): P2[][] {
  const at = (r: number, a: number): P2 => [cx + (rx - r) * Math.cos(a), cy + (ry - r) * Math.sin(a)]
  return Array.from({ length: n }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n; return [at(0, a), at(0, b), at(SW, b), at(SW, a)] })
}
function glyph(ch: string, n: number): { w: number; bits: P2[][] } {
  const s = SW, H = Math.PI / 2, sl = 0.19
  switch (ch) {
    case 'W': return { w: 0.92, bits: [slant(0.17, 0, 0, 1, s), slant(0.17, 0, 0.415, 1, s), slant(0.66, 0, 0.415, 1, s), slant(0.66, 0, 0.83, 1, s)] }
    case 'M': return { w: 0.7, bits: [bar2(0, s, 0, 1), bar2(0.7 - s, 0.7, 0, 1), slant(0.26, 0.12, 0, 1, 0.18), slant(0.26, 0.12, 0.52, 1, 0.18)] }
    case 'A': return { w: 0.6, bits: [slant(0, 0, 0.205, 1, sl), slant(0.41, 0, 0.205, 1, sl), bar2(0.14, 0.46, 0.2, 0.35)] }
    case 'N': return { w: 0.54, bits: [bar2(0, s, 0, 1), bar2(0.54 - s, 0.54, 0, 1), slant(0.54 - 0.19, 0, 0, 1, 0.19)] }
    case 'E': return { w: 0.44, bits: [bar2(0, s, 0, 1), bar2(s, 0.44, 0, s), bar2(s, 0.44, 1 - s, 1), bar2(s, 0.4, 0.43, 0.43 + s)] }
    case 'T': return { w: 0.48, bits: [bar2(0, 0.48, 1 - s, 1), bar2(0.24 - s / 2, 0.24 + s / 2, 0, 1 - s)] }
    case 'H': return { w: 0.54, bits: [bar2(0, s, 0, 1), bar2(0.54 - s, 0.54, 0, 1), bar2(s, 0.54 - s, 0.43, 0.43 + s)] }
    case 'L': return { w: 0.42, bits: [bar2(0, s, 0, 1), bar2(s, 0.42, 0, s)] }
    case 'K': return { w: 0.55, bits: [bar2(0, s, 0, 1), slant(0.35, 0, 0.13, 0.55, 0.2), slant(0.13, 0.4, 0.35, 1, 0.2)] }
    case 'I': return { w: s, bits: [bar2(0, s, 0, 1)] }
    case 'R': return { w: 0.53, bits: [bar2(0, s, 0, 1), bar2(s, 0.26, 1 - s, 1), bar2(s, 0.26, 0.42, 0.42 + s), ...bend(0.26, 0.71, 0.25, 0.29, -H, H, 2 * n), slant(0.35, 0, 0.23, 0.45, 0.18)] }
    case 'D': return { w: 0.54, bits: [bar2(0, s, 0, 1), bar2(s, 0.25, 0, s), bar2(s, 0.25, 1 - s, 1), ...bend(0.25, 0.7, 0.29, 0.3, 0, H, n), ...bend(0.25, 0.3, 0.29, 0.3, -H, 0, n), bar2(0.54 - s, 0.54, 0.3, 0.7)] }
    case 'U': case 'Ü': return { w: 0.54, bits: [bar2(0, s, 0.28, 1), bar2(0.54 - s, 0.54, 0.28, 1), ...bend(0.27, 0.28, 0.27, 0.28, -2 * H, 0, 2 * n), ...(ch === 'Ü' ? [bar2(0.08, 0.22, 1.08, 1.22), bar2(0.32, 0.46, 1.08, 1.22)] : [])] }
    case 'C': return { w: 0.53, bits: [bar2(0, s, 0.3, 0.7), ...bend(0.265, 0.7, 0.265, 0.3, 0, 2 * H, 2 * n), ...bend(0.265, 0.3, 0.265, 0.3, -2 * H, 0, 2 * n), bar2(0.53 - s, 0.53, 0.64, 0.7), bar2(0.53 - s, 0.53, 0.3, 0.36)] }
    case 'S': return { w: 0.5, bits: [...bend(0.25, 0.71, 0.25, 0.29, 0.05, 3 * H, 3 * n), ...bend(0.25, 0.295, 0.25, 0.295, H, -2 * H - 0.05, 3 * n)] }
    case ' ': return { w: 0.26, bits: [] }
  }
  throw new Error(`no glyph ${ch}`)
}
/** Raised letters along a line: `place` maps (u, v) in cap heights and the depth d to the model. The open backs face the wall. */
export function lettering(p: Part, text: string, n: number, depth: number, place: (u: number, v: number, d: number) => V3) {
  let u = 0
  for (const ch of text) {
    const g = glyph(ch, n)
    for (const raw of g.bits) {
      const area = raw.reduce((q, a, i) => { const b = raw[(i + 1) % raw.length]; return q + a[0] * b[1] - b[0] * a[1] }, 0)
      const bit = area < 0 ? [...raw].reverse() : raw
      const f = bit.map(([x, y]) => place(u + x, y, depth)), b = bit.map(([x, y]) => place(u + x, y, 0))
      const out = sub(f[0], b[0])
      fan(p, f, out)
      const mid = f.reduce((q, v) => [q[0] + v[0] / f.length, q[1] + v[1] / f.length, q[2] + v[2] / f.length] as V3, [0, 0, 0] as V3)
      f.forEach((v, i) => {
        const j = (i + 1) % f.length
        const nn: V3 = cross(sub(f[j], v), out), m: V3 = [(v[0] + f[j][0]) / 2 - mid[0], (v[1] + f[j][1]) / 2 - mid[1], (v[2] + f[j][2]) / 2 - mid[2]]
        quad(p, b[i], b[j], f[j], v, dot(nn, m) < 0 ? [-nn[0], -nn[1], -nn[2]] : nn)
      })
    }
    u += g.w + 0.085
  }
}
