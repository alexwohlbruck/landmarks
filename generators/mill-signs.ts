/**
 * Lettering and glazing shared by the Charlotte mill models
 * (clt-optimist-hall, clt-atherton-mill, clt-chadbourn-mill): the condensed
 * sans traced from the OPTIMIST HALL letters, which MILL SHOPS at Atherton
 * also resembles closely, helpers to set words, and window bars.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { Pen, strokes, type Pt } from './lettering'
import type { Built } from './clt-highland-park-mill-3'

/** A letter: its width in cap heights and its centre-lines, `n` segments to a quarter turn. */
export type Glyph = [number, (p: Pen, n: number) => void]
export type Place = (u: number, v: number, w: number) => V3

const Q = Math.PI / 2
/** Condensed capitals, cap height 1, drawn for a stroke of 0.17. */
export const CONDENSED: Record<string, Glyph> = {
  O: [0.48, (p, n) => p.moveTo([0.085, 0.24]).lineTo([0.085, 0.76]).arc([0.24, 0.76], -2 * Q, 2 * n).lineTo([0.395, 0.24]).arc([0.24, 0.24], -2 * Q, 2 * n)],
  P: [0.48, (p, n) => {
    p.moveTo([0.085, 0]).lineTo([0.085, 1])
    p.moveTo([0.085, 0.915]).lineTo([0.24, 0.915]).arc([0.24, 0.76], -Q, n).lineTo([0.395, 0.6]).arc([0.24, 0.6], -Q, n).lineTo([0.085, 0.445])
  }],
  T: [0.48, (p) => { p.moveTo([0, 0.915]).lineTo([0.48, 0.915]); p.moveTo([0.24, 0.915]).lineTo([0.24, 0]) }],
  I: [0.17, (p) => p.moveTo([0.085, 0]).lineTo([0.085, 1])],
  M: [0.66, (p) => {
    p.moveTo([0.085, 0]).lineTo([0.085, 1]); p.moveTo([0.575, 0]).lineTo([0.575, 1])
    p.moveTo([0.1, 0.97]).lineTo([0.33, 0.17]).lineTo([0.56, 0.97])
  }],
  S: [0.48, (p, n) => p.moveTo([0.395, 0.69]).lineTo([0.395, 0.76]).arc([0.24, 0.76], 2 * Q, 2 * n)
    .cubicTo([0.085, 0.5], [0.395, 0.52], [0.395, 0.24], 2 * n).arc([0.24, 0.24], -2 * Q, 2 * n).lineTo([0.085, 0.31])],
  H: [0.49, (p) => { p.moveTo([0.085, 0]).lineTo([0.085, 1]); p.moveTo([0.405, 0]).lineTo([0.405, 1]); p.moveTo([0.085, 0.5]).lineTo([0.405, 0.5]) }],
  A: [0.54, (p) => { p.moveTo([0.085, 0]).lineTo([0.245, 1]); p.moveTo([0.455, 0]).lineTo([0.295, 1]); p.moveTo([0.13, 0.24]).lineTo([0.41, 0.24]) }],
  L: [0.42, (p) => { p.moveTo([0.085, 0]).lineTo([0.085, 1]); p.moveTo([0.085, 0.085]).lineTo([0.42, 0.085]) }],
}

/** Split long steps, so that letters can follow a curved wall. */
function split(paths: Pt[][], max: number): Pt[][] {
  return paths.map((path) => path.flatMap((q, i) => {
    if (!i) return [q]
    const a = path[i - 1], k = Math.max(1, Math.ceil(Math.abs(q[0] - a[0]) / max - 1e-6))
    return Array.from({ length: k }, (_, j) => [a[0] + (q[0] - a[0]) * (j + 1) / k, a[1] + (q[1] - a[1]) * (j + 1) / k] as Pt)
  }))
}
export type SetOptions = { width: number; depth: number; detail: boolean; max?: number; back?: boolean; lines?: number[] }
const CAPS = new Set(Object.values(CONDENSED))
/** One letter with its lower left corner at the place's origin. */
export function letter(part: Part, g: Glyph, place: Place, o: SetOptions) {
  const pen = new Pen()
  g[1](pen, o.detail ? 3 : 1)
  strokes(part, o.max ? split(pen.paths, o.max) : pen.paths, { width: o.width, depth: o.depth, place, flat: !o.detail, back: o.back, lines: o.lines ?? (CAPS.has(g) ? [0.085, 0.915] : undefined) })
}
/** A word from u = 0, `gap` between letters and `space` for a blank; returns its width in cap heights. */
export function word(part: Part, font: Record<string, Glyph>, text: string, place: Place, o: SetOptions, gap = 0.12, space = 0.3) {
  let x = 0
  for (const c of text) {
    if (c === ' ') { x += space; continue }
    const at = x
    letter(part, font[c], (u, v, w) => place(at + u, v, w), o)
    x += font[c][0] + gap
  }
  return x - gap
}

/**
 * A few bold glazing bars on the upright rectangular panels in `win` up to 6 m
 * wide that start below `top` (so not on rooftop glass boxes): one about every
 * `pw` metres across and `ph` up, far coarser than the real sash. Panels are pairs of
 * triangles, as the mill kit's `window` and `quad` write them.
 */
export function glaze(win: Part, bars: Part, pw: number, ph: number, w = 0.09, top = Infinity) {
  for (let i = 0; i + 18 <= win.pos.length; i += 18) {
    const P = Array.from({ length: 6 }, (_, k) => win.pos.slice(i + 3 * k, i + 3 * k + 3)) // glTF x, z up, -y
    const zs = P.map((q) => q[1]), z0 = Math.min(...zs), z1 = Math.max(...zs)
    const a = P[0], b = P.reduce((m, q) => Math.hypot(q[0] - a[0], q[2] - a[2]) > Math.hypot(m[0] - a[0], m[2] - a[2]) ? q : m, a)
    const L = Math.hypot(b[0] - a[0], b[2] - a[2])
    if (z1 - z0 < 0.8 || z0 >= top || L < 0.6 || L > 6) continue
    const n = [win.nrm[i], -win.nrm[i + 2]], o = 0.025
    const at = (s: number, z: number): V3 => [a[0] + (b[0] - a[0]) * s / L + n[0] * o, -(a[2] + (b[2] - a[2]) * s / L) + n[1] * o, z]
    const bar = (s0: number, s1: number, y0: number, y1: number) => {
      const c = [at(s0, y0), at(s1, y0), at(s1, y1), at(s0, y1)]
      // Along a -> b, the panel faces the reader when the turn to its normal is clockwise.
      const e = [(b[0] - a[0]) / L, -(b[2] - a[2]) / L]
      if (e[1] * n[0] - e[0] * n[1] > 0) bars.quad(c[0], c[1], c[2], c[3])
      else bars.quad(c[3], c[2], c[1], c[0])
    }
    const nu = Math.max(1, Math.round(L / pw)), nz = Math.max(1, Math.round((z1 - z0) / ph))
    for (let k = 1; k < nu; k++) bar(L * k / nu - w / 2, L * k / nu + w / 2, z0, z1)
    for (let k = 1; k < nz; k++) { const z = z0 + (z1 - z0) * k / nz; bar(0, L, z - w / 2, z + w / 2) }
  }
}

/** Write a model's low or detail GLB, anchored at the origin, within `max` triangles. */
export async function ship(b: Built & { parts: { part: Part; material: MaterialSpec }[] }, detail: boolean, max: number) {
  const parts = b.parts.filter((p) => p.part.triangles > 0).map(({ part, material }) => {
    const out = new Part()
    out.pos = part.pos.map((v, i) => (i % 3 === 0 ? v - b.anchor[0] : i % 3 === 2 ? v + b.anchor[1] : v))
    out.nrm = part.nrm.slice(); out.uv = part.uv.slice()
    return { part: out, material }
  })
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb(b.name, parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', height: b.height,
  })
  if (triangles > max || parts.length > 6 || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`${b.id}: over budget: ${triangles} triangles, ${parts.length} materials, ${glb.length} bytes`)
  const out = new URL(`../models/${b.id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${b.parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
}
