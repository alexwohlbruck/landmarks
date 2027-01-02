/**
 * Nathanael Greene Monument, Guilford Courthouse National Military Park,
 * Greensboro (Francis Herman Packer, sculptor; dedicated July 3, 1915) —
 * procedural, CC0-1.0, no textures.
 * bun generators/gso-greene-monument.ts
 *
 * Map frame: x = model east, y = model north, z up, metres. The front (Athena
 * and the plaque) is model -y; bearing 81 turns it to face west-south-west.
 * y = 0 of the measurements below is the front of the bottom step; the anchor
 * is 4.0 m behind it, on the axis (constant Y0).
 *
 * Evidence
 * - OSM node/6407724345 (historic=monument): a point, no outline, so
 *   `replaces` is empty. It stands 0.9 m off the terrace's axis.
 * - NC OneMap orthophotos 2012-15, 2016-19 and latest (NC OneMap terms: free
 *   and unrestricted use): place, bearing (sides at 8 to 10 degrees off north)
 *   and the terrace's 13.0 m length.
 *   https://services.nconemap.gov/secure/rest/services/Imagery
 * - Published: "over 27 feet tall", granite base, bronze letters and statues,
 *   "It faces West" (Commemorative Landscapes of North Carolina,
 *   https://docsouth.unc.edu/commland/monument/34/).
 * - Photos: Riis2602, 2022 (CC BY-SA 4.0), the front; Upstateherd, 2015 (CC
 *   BY-SA 4.0), the front from its left; Wahkeenah, 2005 (public domain),
 *   Greene's left side; apm-wa on Mapillary 1101824105796208 (CC BY-SA 4.0),
 *   Greene's right side. Links are in the catalog's `references`.
 *
 * Measured: the four photos' cameras and the main sizes were solved together
 * (45 points, scale from the 27 ft and the 13.0 m), good to about 0.05 m in
 * height and 0.1 m in plan. Total 8.27 m; the bronze group 4.3 m with its
 * plinth (the 14 ft in the batch plan has no traced source). Horse and rider outlines agree within
 * 0.1 m between the two side photos.
 *
 * Ground: the map seats a model 0.3 m into its terrain, and that terrain rises
 * 0.3 m from the front to the back of a terrace the photos show standing clear
 * of level grass on both sides. The steps are only 0.12 to 0.16 m high, so the
 * stone runs down as a foundation: y = 0 is 0.4 m under the grass (constant F),
 * and every height here is measured from the grass. `elevation` stays 0.
 *
 * Estimated: thicknesses across the horse and figures, the wall's thickness,
 * the depth of the pedestal's rounded back. No photo shows the back: it is
 * plain. The bottom step is drawn 0.12 m high, as it shows above the grass.
 *
 * Lettering (the user's rule, beyond STYLE.md "Famous signs"): the detail
 * model letters the monument's name lines, NATHANAEL GREENE on the front and
 * GUILFORD COURT HOUSE on Greene's right. The rest of the inscriptions, with
 * letters under 0.09 m, and the plaque's text are left out.
 * The bronze is brown and weathered, so it is not `metal` (STYLE.md).
 *
 * The sculpture helpers (`limb`, `box`, `lay`) are shared with
 * gso-winston-monument.
 */
import { Part, writeGlb, sub, cross, type MaterialSpec, type V3 } from './mesh'
import { finish, materialLimit } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { TAU, smooth, solid, ellipsoid, slab, unit, add, mul, dot } from './nyc-columbus-monument'

// --- Shared helpers -------------------------------------------------------

/** One section of a limb: centre x, y, z, half-width across `ref`, half-depth. */
export type Station = [number, number, number, number, number?]

/**
 * A body or limb swept through elliptical sections. The first half-width lies
 * along `ref` (the figure's left-right axis unless given), the second across
 * it, both square to the path.
 */
export function limb(p: Part, st: Station[], n = 8, ref: V3 = [1, 0, 0]) {
  const c = st.map((s): V3 => [s[0], s[1], s[2]])
  solid(p, st.map((s, i) => {
    const t = unit(sub(c[Math.min(i + 1, c.length - 1)], c[Math.max(0, i - 1)]))
    const u = unit(sub(ref, mul(t, dot(ref, t)))), v = cross(t, u), b = s[4] ?? s[3]
    return Array.from({ length: n }, (_, k) => add(c[i], add(mul(u, s[3] * Math.cos((k * TAU) / n)), mul(v, b * Math.sin((k * TAU) / n)))))
  }))
}

/** A box from z0 to z1, its top drawn in by `bevel`; no underside. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bevel = 0, top = true) {
  const r = (d: number, z: number): V3[] => [[x0 + d, y0 + d, z], [x1 - d, y0 + d, z], [x1 - d, y1 - d, z], [x0 + d, y1 - d, z]]
  const rings = bevel ? [r(0, z0), r(0, z1 - bevel), r(bevel, z1)] : [r(0, z0), r(0, z1)]
  p.loft(rings)
  if (top) p.cap(rings[rings.length - 1], true)
}

// The monument's letters: upright roman capitals, cap height 1.
const GLYPHS: Record<string, [number, () => Pen]> = {
  A: [0.8, () => new Pen().moveTo([0, 0]).lineTo([0.4, 1]).lineTo([0.8, 0]).moveTo([0.16, 0.36]).lineTo([0.64, 0.36])],
  C: [0.78, () => new Pen().moveTo([0.78, 0.82]).quadTo([0.62, 1], [0.42, 1], 2).quadTo([0, 1], [0, 0.5], 3).quadTo([0, 0], [0.42, 0], 3).quadTo([0.62, 0], [0.78, 0.18], 2)],
  D: [0.75, () => new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).quadTo([0.75, 1], [0.75, 0.5], 3).quadTo([0.75, 0], [0.3, 0], 3).lineTo([0, 0])],
  E: [0.55, () => new Pen().moveTo([0.55, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.55, 0]).moveTo([0, 0.52]).lineTo([0.45, 0.52])],
  F: [0.55, () => new Pen().moveTo([0.55, 1]).lineTo([0, 1]).lineTo([0, 0]).moveTo([0, 0.52]).lineTo([0.45, 0.52])],
  G: [0.82, () => new Pen().moveTo([0.78, 0.84]).quadTo([0.62, 1], [0.42, 1], 2).quadTo([0, 1], [0, 0.5], 3).quadTo([0, 0], [0.42, 0], 3).quadTo([0.65, 0], [0.8, 0.14], 2).lineTo([0.8, 0.45]).lineTo([0.52, 0.45])],
  H: [0.75, () => new Pen().moveTo([0, 0]).lineTo([0, 1]).moveTo([0.75, 0]).lineTo([0.75, 1]).moveTo([0, 0.52]).lineTo([0.75, 0.52])],
  I: [0.02, () => new Pen().moveTo([0, 0]).lineTo([0, 1])],
  L: [0.5, () => new Pen().moveTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0])],
  N: [0.75, () => new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.75, 0]).lineTo([0.75, 1])],
  O: [0.9, () => new Pen().circle([0.45, 0.5], 0.45, 0.5, 10)],
  R: [0.65, () => new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.32, 1]).quadTo([0.62, 1], [0.62, 0.76], 2).quadTo([0.62, 0.5], [0.32, 0.5], 2).lineTo([0, 0.5]).moveTo([0.32, 0.5]).lineTo([0.65, 0])],
  S: [0.55, () => new Pen().moveTo([0.52, 0.86]).quadTo([0.4, 1], [0.27, 1], 2).quadTo([0, 0.98], [0.03, 0.74], 2).lineTo([0.52, 0.3]).quadTo([0.56, 0], [0.26, 0], 2).quadTo([0.1, 0], [0, 0.16], 2)],
  T: [0.7, () => new Pen().moveTo([0, 1]).lineTo([0.7, 1]).moveTo([0.35, 1]).lineTo([0.35, 0])],
  U: [0.72, () => new Pen().moveTo([0, 1]).lineTo([0, 0.35]).quadTo([0, 0], [0.36, 0], 2).quadTo([0.72, 0], [0.72, 0.35], 2).lineTo([0.72, 1])],
}
/** Lay `text` out from u = 0 and stretch its gaps so it is `width` letter units long. */
function lay(text: string, width: number): Pt[][] {
  const solidWidth = [...text].reduce((s, c) => s + (c === ' ' ? 0.45 : GLYPHS[c][0]), 0), gap = (width - solidWidth) / (text.length - 1)
  const out = new Pen()
  let u = 0
  for (const c of text) {
    if (c !== ' ') out.add(GLYPHS[c][1](), u)
    u += (c === ' ' ? 0.45 : GLYPHS[c][0]) + gap
  }
  return out.paths
}

// --- The monument ---------------------------------------------------------

const ID = 'gso-greene-monument', Y0 = 4.0
/** Depth of the foundation: the grass in front is this far above the model's y = 0. */
const F = 0.4
const ANCHOR = { lng: -79.8444687, lat: 36.1322247 }, BEARING = 81

type Mat = { granite: Part; fret: Part; brick: Part; bronze: Part; plaque: Part }

/** The pedestal's plan: flat sides x = ±w from y 6.32 to 8.24 and bowed ends. */
const PED = { w: 0.9, f: 6.32, b: 8.24, bow: 0.76 }
function pedestal(off: number, z: number, n: number): V3[] {
  const w = PED.w, T = 2 * Math.atan(PED.bow / w), R = w / Math.sin(T), k = 1 + off / w
  const cy = (PED.f + PED.b) / 2, pts: V3[] = []
  const at = (x: number, y: number): V3 => [x * k, cy + (y - cy) * (1 + off / 1.7), z]
  for (let i = 0; i <= n; i++) { const t = -T + (2 * T * i) / n; pts.push(at(R * Math.sin(t), PED.f + R * Math.cos(T) - R * Math.cos(t))) }
  for (let i = 0; i <= n; i++) { const t = -T + (2 * T * i) / n; pts.push(at(-R * Math.sin(t), PED.b - R * Math.cos(T) + R * Math.cos(t))) }
  return pts
}

/** A run of the Greek key band: `at(u, v)` gives a point on the wall and 0.02 m off it. */
function fret(p: Part, length: number, at: (u: number, v: number, w: number) => V3) {
  const units = Math.max(1, Math.round(length / 0.33)), s = length / units
  for (let i = 0; i < units; i++) {
    const x = (i + 0.14) * s, h = 0.13, a = 0.74 * s
    strokes(p, [[[x, 0], [x, h], [x + a, h], [x + a, 0.32 * h], [x + 0.45 * a, 0.32 * h], [x + 0.45 * a, 0.66 * h]]], { width: 0.026, depth: 0.02, place: at, flat: true })
  }
}

function architecture(m: Mat, det: boolean) {
  const g = m.granite, bev = det ? 0.02 : 0
  // Three steps round the front and sides; the terrace is paved in brick.
  const Z = [0.12, 0.27, 0.43], back = 7.0
  box(g, -6.52, 6.52, 0, back + 0.25, -F, Z[0], bev)
  box(g, -1.3, 1.3, -0.28, 0.02, -F, Z[0], bev) // under Athena's block it steps forward
  box(g, -6.03, 6.03, 0.49, back, Z[0], Z[1], bev)
  box(g, -5.59, 5.59, 0.95, back, Z[1], Z[2], 0, false)
  const o = [[-5.59, 0.95], [5.59, 0.95], [5.59, 6.5], [-5.59, 6.5]], i = [[-5.05, 1.32], [5.05, 1.32], [5.05, 6.5], [-5.05, 6.5]]
  const at = ([x, y]: number[]): V3 => [x, y, Z[2]]
  for (const k of [0, 1, 3]) { const j = (k + 1) % 4; g.quad(at(o[k]), at(o[j]), at(i[j]), at(i[k])) }
  m.brick.quad(at(i[0]), at(i[1]), at(i[2]), at(i[3]))

  // The wall behind, its base course and the end piers.
  for (const s of [-1, 1]) {
    const X = (a: number, b: number): [number, number] => (s < 0 ? [-b, -a] : [a, b])
    box(g, ...X(0.8, 5.12), 6.44, 7.0, Z[2], 1.36, bev)
    box(g, ...X(0.8, 5.12), 6.36, 7.06, -F, 0.68, bev)
    box(g, ...X(5.0, 6.02), 6.2, 7.27, -F, 0.68, bev)
    box(g, ...X(5.07, 5.93), 6.28, 7.19, 0.68, 1.36, bev)
    box(g, ...X(5.12, 5.86), 6.33, 7.14, 1.36, 1.53, det ? 0.03 : 0)
    if (det) {
      const [x0, x1] = X(1.02, 5.04)
      fret(m.fret, x1 - x0, (u, v, w) => [x0 + u, 6.44 - w, 1.19 + v])
      const [p0, p1] = X(5.11, 5.89)
      fret(m.fret, p1 - p0, (u, v, w) => [p0 + u, 6.28 - w, 1.19 + v])
      fret(m.fret, 0.83, (u, v, w) => [s * (5.93 + w), s < 0 ? 7.15 - u : 6.32 + u, 1.19 + v])
    }
  }

  // Greene's pedestal: base course, lower stage up to the wall's top, shaft.
  const n = det ? 14 : 8
  smooth(g, (q) => {
    solid(q, [pedestal(0.11, -F, n), pedestal(0.11, 0.62, n), pedestal(0.05, 0.68, n)])
    solid(q, [pedestal(0.05, 0.68, n), pedestal(0.05, 1.33, n), pedestal(0.02, 1.36, n)])
    solid(q, [pedestal(0, 1.36, n), pedestal(0, 3.44, n), pedestal(-0.03, 3.47, n)])
  }, 30)

  // Athena's block, with the bronze plaque on its front.
  box(g, -0.68, 0.68, 0.14, 1.62, 0.12, 0.3, bev)
  box(g, -0.65, 0.65, 0.17, 1.6, 0.3, 1.2, 0, false)
  box(g, -0.68, 0.68, 0.14, 1.62, 1.2, 1.4, bev)
  g.quad([-0.68, 1.62, 1.2], [0.68, 1.62, 1.2], [0.68, 0.14, 1.2], [-0.68, 0.14, 1.2])
  box(m.plaque, -0.57, 0.57, 0.13, 0.2, 0.3, 1.04)
  if (det) {
    fret(m.fret, 1.32, (u, v, w) => [-0.66 + u, 0.14 - w, 1.235 + v])
    for (const s of [-1, 1]) fret(m.fret, 1.44, (u, v, w) => [s * (0.68 + w), s < 0 ? 1.6 - u : 0.16 + u, 1.235 + v])
    // The name lines, in raised bronze letters.
    const line = (text: string, cap: number, width: number, place: (u: number, v: number, w: number) => V3) =>
      strokes(m.bronze, lay(text, width / cap), { width: 0.17, depth: 0.02, flat: true, place: (u, v, w) => place(u * cap, v * cap, w) })
    const w = PED.w, T = 2 * Math.atan(PED.bow / w), R = w / Math.sin(T)
    line('NATHANAEL GREENE', 0.095, 1.8, (u, v, d) => { const t = (u - 0.9) / R; return [(R + d) * Math.sin(t), PED.f + R * Math.cos(T) - (R + d) * Math.cos(t), 3.22 + v] })
    line('GUILFORD', 0.13, 1.25, (u, v, d) => [-w - d, 7.9 - u, 3.17 + v])
    line('COURT HOUSE', 0.13, 1.25, (u, v, d) => [-w - d, 7.9 - u, 2.98 + v])
  }
}

function greene(b: Part, det: boolean) {
  const N = det ? 14 : 8, L = det ? 8 : 5
  smooth(b, (q) => {
    // The bronze plinth the horse stands on.
    solid(q, [pedestal(-0.05, 3.47, N), pedestal(-0.05, 3.68, N), pedestal(0, 3.72, N), pedestal(-0.01, 3.84, N), pedestal(-0.12, 3.9, N)])

    // The horse: quarters, barrel and chest, then the arched neck and the
    // head hanging with the nose tucked in.
    limb(q, [[0, 9.03, 6.05, 0.13, 0.2], [0, 8.86, 6.03, 0.35, 0.44], [0, 8.52, 5.99, 0.46, 0.6], [0, 8.05, 5.98, 0.45, 0.54], [0, 7.5, 5.9, 0.5, 0.6], [0, 6.9, 5.9, 0.49, 0.67], [0, 6.42, 5.85, 0.45, 0.63], [0, 6.12, 5.8, 0.34, 0.46], [0, 5.97, 5.77, 0.16, 0.24]], N)
    limb(q, [[0, 6.95, 5.95, 0.36, 0.54], [0, 6.42, 6.16, 0.31, 0.57], [0, 6.0, 6.33, 0.26, 0.5], [0, 5.66, 6.42, 0.215, 0.43], [0, 5.42, 6.48, 0.16, 0.3], [0, 5.28, 6.5, 0.08, 0.16]], N)
    limb(q, [[0, 5.4, 6.7, 0.12, 0.18], [0, 5.3, 6.48, 0.19, 0.35], [0, 5.3, 6.2, 0.21, 0.38], [0, 5.37, 5.92, 0.165, 0.31], [0, 5.46, 5.66, 0.135, 0.22], [0, 5.52, 5.47, 0.12, 0.17], [0, 5.55, 5.38, 0.07, 0.1]], L + 2)
    for (const s of [-1, 1]) limb(q, [[s * 0.12, 5.2, 6.56, 0.07], [s * 0.17, 5.02, 6.5, 0.065, 0.05], [s * 0.21, 4.83, 6.39, 0.012]], det ? 6 : 4)
    // Legs. Its right hind (-x) stands a step ahead of the left.
    for (const [s, y] of [[1, 6.52], [-1, 6.38]] as Pt[]) {
      limb(q, [[s * 0.24, 6.5, 5.75, 0.2, 0.3], [s * 0.21, 6.5, 5.25, 0.14, 0.19], [s * 0.18, y, 4.85, 0.105, 0.12], [s * 0.17, y + 0.03, 4.4, 0.07, 0.08], [s * 0.16, y, 4.12, 0.085, 0.09], [s * 0.16, y - 0.05, 3.9, 0.11, 0.13]], L)
    }
    for (const [s, d] of [[1, 0], [-1, -0.82]] as Pt[]) {
      limb(q, [[s * 0.24, 8.45, 5.9, 0.24, 0.42], [s * 0.26, 8.5 + d * 0.3, 5.4, 0.18, 0.28], [s * 0.23, 8.85 + d * 0.85, 4.86, 0.095, 0.14], [s * 0.21, 8.8 + d, 4.4, 0.07, 0.09], [s * 0.2, 8.72 + d, 4.12, 0.085, 0.09], [s * 0.2, 8.68 + d, 3.9, 0.11, 0.13]], L)
    }
    limb(q, [[0, 8.96, 6.3, 0.07], [0, 9.1, 6.05, 0.1], [0, 9.1, 5.55, 0.12], [0, 9.02, 5.0, 0.1], [0, 8.94, 4.55, 0.03]], L)

    // Greene, upright, hands together over the withers.
    limb(q, [[0, 7.3, 6.3, 0.33, 0.36], [0, 7.28, 6.65, 0.33, 0.33], [0, 7.27, 6.85, 0.32, 0.29], [0, 7.24, 7.15, 0.37, 0.31], [0, 7.26, 7.4, 0.4, 0.25], [0, 7.24, 7.52, 0.2, 0.15], [0, 7.2, 7.68, 0.12, 0.13]], L + 4)
    ellipsoid(q, [0, 7.16, 7.81], [0.15, 0.17, 0.2], L + 2, det ? 6 : 4)
    for (const s of [-1, 1]) {
      limb(q, [[s * 0.34, 7.27, 7.47, 0.1], [s * 0.44, 7.29, 7.26, 0.135], [s * 0.47, 7.26, 6.96, 0.125], [s * 0.3, 6.98, s < 0 ? 6.93 : 6.83, 0.1], [s * 0.05, 6.74, s < 0 ? 6.96 : 6.79, 0.07]], L, [0, 1, 0])
      limb(q, [[s * 0.2, 7.3, 6.6, 0.2], [s * 0.43, 7.02, 6.4, 0.17], [s * 0.55, 6.97, 6.14, 0.13], [s * 0.67, 7.08, 5.78, 0.12], [s * 0.74, 7.12, 5.52, 0.085], [s * 0.76, 7.14, 5.38, 0.08]], L)
      limb(q, [[s * 0.75, 7.24, 5.36, 0.075, 0.07], [s * 0.79, 7.02, 5.38, 0.085, 0.075], [s * 0.83, 6.84, 5.36, 0.06, 0.05]], L)
    }
    // The cocked hat: a broad brim turned up, drooping at the sides.
    const hat = (z: number, rx: number, ry: number, droop: number, n = det ? 16 : 10) =>
      Array.from({ length: n }, (_, i): V3 => { const c = Math.cos((i * TAU) / n); return [rx * c, 7.17 + ry * Math.sin((i * TAU) / n), z - droop * c * c] })
    solid(q, [hat(7.92, 0.17, 0.18, 0), hat(7.97, 0.4, 0.33, 0.08), hat(8.06, 0.42, 0.34, 0.09), hat(8.2, 0.3, 0.24, 0.07), hat(8.27, 0.12, 0.12, 0.01)])
    // His coat tails behind the saddle.
    limb(q, [[0, 7.42, 6.72, 0.34, 0.14], [0, 7.72, 6.52, 0.4, 0.1], [0, 8.0, 6.47, 0.41, 0.05]], L + 3)
    // The saddle cloth, laid over the horse's back.
    const cloth = (y: number, a: number, h: number, zc: number): V3[] => {
      const n = det ? 10 : 6, P = (r: number, i: number): V3 => { const t = -0.12 + ((Math.PI + 0.24) * i) / n; return [(a + r) * Math.cos(t), y, zc + (h + r) * Math.sin(t)] }
      return [...Array.from({ length: n + 1 }, (_, i) => P(0.05, i)), ...Array.from({ length: n + 1 }, (_, i) => P(-0.05, n - i))]
    }
    const rings = [cloth(8.12, 0.46, 0.54, 5.99), cloth(7.5, 0.51, 0.61, 5.92), cloth(6.95, 0.5, 0.67, 5.91)]
    q.loft(rings)
    for (const [r, up] of [[rings[0], false], [rings[2], true]] as [V3[], boolean][]) {
      const n = r.length / 2
      for (let i = 0; i < n - 1; i++) { const [a, c, d, e] = [r[i], r[i + 1], r[2 * n - 2 - i], r[2 * n - 1 - i]]; if (up) q.quad(a, c, d, e); else q.quad(e, d, c, a) }
    }
    if (det) limb(q, [[0.6, 7.45, 6.6, 0.035], [0.68, 7.5, 6.0, 0.035], [0.7, 7.42, 5.3, 0.02]], 5) // his sword
  }, 60)
}

function athena(b: Part, det: boolean) {
  const n = det ? 14 : 8, L = det ? 7 : 5, y = 0.9
  smooth(b, (q) => {
    box(q, -0.33, 0.33, 0.5, 1.3, 1.4, 1.46, det ? 0.02 : 0)
    solid(q, [[1.46, 0.27, 0.25], [1.53, 0.24, 0.22]].map(([z, a, c]) => Array.from({ length: n }, (_, i): V3 => [a * Math.cos((i * TAU) / n), y + c * Math.sin((i * TAU) / n), z])))
    // Her robe, belted high, then the bust.
    limb(q, [[0, y, 1.5, 0.23, 0.2], [0, y, 1.62, 0.2, 0.18], [0, y, 2.36, 0.2, 0.17], [0, y, 2.39, 0.225, 0.19], [0, y, 2.55, 0.19, 0.155], [0, y, 2.64, 0.155, 0.125], [0, y, 2.84, 0.19, 0.145], [0, y, 2.97, 0.19, 0.11], [0, y, 3.03, 0.075, 0.07], [0, y - 0.01, 3.1, 0.06, 0.06]], n)
    if (det) for (let i = 0; i < 9; i++) { // folds of the robe
      const t = Math.PI * (1.08 + (0.84 * i) / 8), at = (r: number, z: number): Station => [0.2 * r * Math.cos(t), y + 0.175 * r * Math.sin(t), z, 0.018]
      limb(q, [at(1.08, 1.52), at(1.0, 1.9), at(0.98, 2.5)], 4)
    }
    ellipsoid(q, [0, y - 0.02, 3.17], [0.08, 0.1, 0.115], L + 1, det ? 6 : 4)
    limb(q, [[0, y - 0.1, 3.24, 0.09, 0.03], [0, y, 3.29, 0.1, 0.035], [0, y + 0.1, 3.2, 0.08, 0.05], [0, y + 0.12, 3.08, 0.05, 0.04]], L)
    // Her left arm behind the round shield; the palm in her right hand.
    limb(q, [[0.16, y, 2.94, 0.075], [0.26, y - 0.02, 2.7, 0.065], [0.3, y - 0.2, 2.68, 0.05]], L, [0, 1, 0])
    limb(q, [[-0.16, y, 2.94, 0.075], [-0.25, y - 0.01, 2.68, 0.065], [-0.34, y - 0.16, 2.58, 0.05]], L, [0, 1, 0])
    const disc = (r: number, d: number): V3[] => Array.from({ length: det ? 18 : 10 }, (_, i) => { const t = (i * TAU) / (det ? 18 : 10); return [0.33 + r * Math.cos(t), 0.68 - d, 2.72 + r * Math.sin(t)] as V3 })
    solid(q, [disc(0.3, -0.03), disc(0.31, 0.01), disc(0.27, 0.03), disc(0.1, 0.07)])
    if (!det) slab(q, [-0.36, 0.72, 2.34], [1, 0, 0], [0, 0, 1], [[-0.02, 0], [0.02, 0], [0.12, 0.4], [0.08, 0.75], [0.02, 0.95], [-0.08, 0.75], [-0.13, 0.4]], 0.04)
    else {
      limb(q, [[-0.42, 0.72, 2.32, 0.018], [-0.38, 0.72, 2.8, 0.018], [-0.34, 0.72, 3.27, 0.01]], 4)
      for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { // leaflets
        const z = 2.56 + i * 0.09, x = -0.4 + (z - 2.56) * 0.08, l = 0.17 - Math.abs(i - 2) * 0.016
        slab(q, [x, 0.72, z], [s * 0.72, 0, 0.69], [-s * 0.69, 0, 0.72], [[0, -0.012], [l * 0.6, -0.022], [l, 0], [l * 0.6, 0.022], [0, 0.012]], 0.016)
      }
    }
  }, 55)
}

function build(det: boolean): Mat {
  const m: Mat = { granite: new Part(), fret: new Part(), brick: new Part(), bronze: new Part(), plaque: new Part() }
  architecture(m, det)
  greene(m.bronze, det)
  athena(m.bronze, det)
  for (const p of Object.values(m)) for (let i = 2; i < p.pos.length; i += 3) { p.pos[i] += Y0; p.pos[i - 1] += F } // glTF y is up, z is -y
  return m
}

/** Write one level of detail, checked against STYLE.md's budget. */
export function save(id: string, name: string, det: boolean, list: { part: Part; material: MaterialSpec }[], extras: Record<string, unknown>) {
  const parts = list.filter((x) => x.part.triangles), triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', height: top, elevation: 0, replaces: [], ...extras })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB || parts.length > materialLimit(parts.map((x) => x.material.name), det)) throw new Error(`${id}: over budget: ${triangles} triangles, ${glb.length} bytes, ${parts.length} materials`)
  const out = new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${top.toFixed(2)} m; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  save(ID, 'Nathanael Greene Monument', det, [
    { part: m.granite, material: finish('greene-granite', 0xd9d5cd) },
    { part: m.fret, material: finish('greene-fret', 0xb3aca2) },
    { part: m.brick, material: finish('greene-brick', 0xb98671) },
    { part: m.bronze, material: finish('greene-bronze', 0x5d534a, 0.6) },
    { part: m.plaque, material: finish('greene-plaque', 0x4d4b49, 0.6) },
  ], { bearing: BEARING, anchor: ANCHOR })
}
