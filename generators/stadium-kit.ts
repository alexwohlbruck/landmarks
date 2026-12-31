/**
 * Shared geometry helpers for the stadium models: vectors, faces wound
 * towards a hint, oriented boxes, posts and ear clipping. The same helpers
 * the Dodger Stadium generator uses. CC0-1.0.
 */
import { Part, cross, sub, type V3 } from './mesh'

export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
const UP: V3 = [0, 0, 1]

/** A triangle wound to face `hint`; slivers are dropped. */
export function tri(p: Part, a: V3, b: V3, c: V3, hint: V3) {
  const n = cross(sub(b, a), sub(c, a))
  if (Math.hypot(...n) < 1e-7) return
  if (dot(n, hint) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}
export function quad(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  tri(p, a, b, c, hint)
  tri(p, a, c, d, hint)
}

/** An oriented box: centre, three unit axes, half extents; `skip` leaves out faces, e.g. '-2' for the underside. */
export function box(p: Part, c: V3, ax: [V3, V3, V3], h: [number, number, number], skip = '', face?: { key: string, part: Part }) {
  const P = (v: number[]) => add(add(add(c, mul(ax[0], v[0] * h[0])), mul(ax[1], v[1] * h[1])), mul(ax[2], v[2] * h[2]))
  for (let i = 0; i < 3; i++) for (const s of [1, -1]) {
    const key = `${s > 0 ? '+' : '-'}${i}`
    if (skip.includes(key)) continue
    const o = [0, 1, 2].filter(x => x !== i)
    const at = (a: number, b: number) => { const v = [0, 0, 0]; v[i] = s; v[o[0]] = a; v[o[1]] = b; return P(v) }
    quad(face?.key === key ? face.part : p, at(-1, -1), at(1, -1), at(1, 1), at(-1, 1), mul(ax[i], s))
  }
}
/** An upright post between two heights. */
export function post(p: Part, x: number, y: number, z0: number, z1: number, r: number, side: V3 = [1, 0, 0], r2 = r, skip = '-2') {
  box(p, [x, y, (z0 + z1) / 2], [side, unit(cross(UP, side)), UP], [r, r2, (z1 - z0) / 2], skip)
}

type DZ = [number, number]
/** Ear clipping of a simple polygon (either winding); returns index triples. */
export function earclip(q: DZ[]): [number, number, number][] {
  const ix = q.map((_, i) => i).filter(i => { const j = (i + 1) % q.length; return Math.hypot(q[i][0] - q[j][0], q[i][1] - q[j][1]) > 1e-6 })
  const cr = (a: DZ, b: DZ, c: DZ) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let area = 0
  ix.forEach((i, k) => { const j = ix[(k + 1) % ix.length]; area += q[i][0] * q[j][1] - q[j][0] * q[i][1] })
  const sg = Math.sign(area), out: [number, number, number][] = []
  while (ix.length > 3) {
    let best = -1, bq = -1
    for (let k = 0; k < ix.length; k++) {
      const a = ix[(k + ix.length - 1) % ix.length], b = ix[k], c = ix[(k + 1) % ix.length]
      const w = sg * cr(q[a], q[b], q[c])
      if (w < 1e-9) { if (Math.abs(w) < 1e-9 && bq < 0) { best = k; bq = 0 } continue }
      if (ix.some(i => i !== a && i !== b && i !== c && sg * cr(q[a], q[b], q[i]) > -1e-9 && sg * cr(q[b], q[c], q[i]) > -1e-9 && sg * cr(q[c], q[a], q[i]) > -1e-9)) continue
      const quality = w / (Math.hypot(q[a][0] - q[c][0], q[a][1] - q[c][1]) ** 2 + 1e-6)
      if (quality > bq) { bq = quality; best = k }
    }
    if (best < 0) throw new Error('earclip: not a simple polygon')
    const a = ix[(best + ix.length - 1) % ix.length], b = ix[best], c = ix[(best + 1) % ix.length]
    if (bq > 0) out.push([a, b, c])
    ix.splice(best, 1)
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}
