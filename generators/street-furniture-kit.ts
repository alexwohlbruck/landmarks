/**
 * Street furniture as the map draws it: Parchment's bench and street lamp
 * (`web/scripts/build-3d-objects.mjs`, by Alex Wohlbruck, shared here by their
 * author under CC0-1.0), for a landmark that carries its own because the map
 * has none there or can't stand one on it, such as a deck over a road.
 *
 * Only for furniture that is part of the landmark. Where OSM has a bench or a
 * lamp on the ground, the map draws it: leave it out.
 *
 * Shapes are in metres in Parchment's frame: x along the bench, y up, z to its
 * back (a bench faces -z). `place` takes that to the model's map frame, so a
 * row can follow a bend or a slope.
 */
import { cross, sub, type Part, type V3 } from './mesh'

export type Place = (x: number, y: number, z: number) => V3
type ZY = [number, number]

/** Triangles wound for a right-handed `place`, turned round for a mirrored one. */
function pen(p: Part, place: Place) {
  const o = place(0, 0, 0), [x, y, z] = [place(1, 0, 0), place(0, 1, 0), place(0, 0, 1)].map((v) => sub(v, o)), c = cross(x, y)
  const mirrored = c[0] * z[0] + c[1] * z[1] + c[2] * z[2] < 0
  const tri = (a: V3, b: V3, d: V3) => { const [u, v, w] = [place(...a), place(...b), place(...d)]; if (mirrored) p.tri(u, w, v); else p.tri(u, v, w) }
  return { tri, quad: (a: V3, b: V3, c: V3, d: V3) => { tri(a, b, c); tri(a, c, d) } }
}

/** The colour Parchment draws its bench in by day. Its lamp post is 0x4d5c54; take the model's own dark iron where it has one. */
export const BENCH_COLOR = 0xe0ccad

// ---------------------------------------------------------------- bench ----
/**
 * The end panel's outline [z, y], counter-clockwise seen from +x's far side:
 * splayed legs, a seat shelf and a tall back with a rolled head. Parchment's
 * has 21 points; these are the 12 that make the silhouette. `HIDDEN` edges, the
 * soles and the one under the head, are left out.
 */
const PANEL: ZY[] = [[-0.34, 0], [-0.22, 0], [0.06, 0.4], [0.33, 0], [0.46, 0], [0.38, 0.45], [0.43, 1.02], [0.52, 1.04], [0.5, 1.14], [0.33, 1.15], [0.14, 0.68], [-0.34, 0.58]]
const HIDDEN = new Set([0, 3, 6]), BENT = [4, 5]
/** The panel's face cut up by hand. */
const FACE: [number, number, number][] = [[0, 1, 2], [0, 2, 11], [11, 2, 10], [2, 3, 5], [3, 4, 5], [2, 5, 10], [10, 5, 6], [10, 6, 9], [6, 8, 9], [6, 7, 8]]
/** Seat and back planks. In a row, the faces nobody sees are left out: the seat's underside and back edge, the back's lower edge. */
const SEAT: ZY[] = [[-0.33, 0.47], [0.24, 0.47], [0.26, 0.56], [-0.31, 0.58]]
const BACK: ZY[] = [[0.2, 0.66], [0.28, 0.65], [0.43, 1.06], [0.35, 1.08]]
const ROW: [ZY[], number[]][] = [[SEAT, [0, 1]], [BACK, [0]]]
const THICK = 0.03
/** From the front of the seat to the back of the head, either side of z = 0. */
export const BENCH_DEPTH = { front: -0.34, back: 0.52 }

function plank(p: Part, place: Place, outline: ZY[], x0: number, x1: number, skip: number[], ends = false) {
  const { quad } = pen(p, place)
  outline.forEach((a, i) => {
    if (skip.includes(i)) return
    const b = outline[(i + 1) % outline.length]
    quad([x0, b[1], b[0]], [x0, a[1], a[0]], [x1, a[1], a[0]], [x1, b[1], b[0]])
  })
  if (!ends) return
  const at = (x: number) => outline.map(([z, y]): V3 => [x, y, z]), [l, r] = [at(x0), at(x1)]
  quad(l[0], l[1], l[2], l[3]); quad(r[3], r[2], r[1], r[0])
}
/** One end panel, standing across the row at `x`. */
function panel(p: Part, place: Place, x: number) {
  const { tri, quad } = pen(p, place), at = (i: number, side: number): V3 => [x + side * THICK, PANEL[i][1], PANEL[i][0]]
  for (const [a, b, c] of FACE) { tri(at(a, -1), at(b, -1), at(c, -1)); tri(at(c, 1), at(b, 1), at(a, 1)) }
  PANEL.forEach((_, i) => { const j = (i + 1) % PANEL.length; if (!HIDDEN.has(i) && !BENT.includes(i)) quad(at(j, -1), at(i, -1), at(i, 1), at(j, 1)) })
  // The back leg runs on into the back, shaded as one bent piece.
  const o = place(0, 0, 0), out = (i: number): V3 => { const [[z0, y0], [z1, y1]] = [PANEL[i], PANEL[i + 1]], v = sub(place(0, z0 - z1, y1 - y0), o), l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
  const [lower, upper] = BENT.map(out), bend: V3 = [lower[0] + upper[0], lower[1] + upper[1], lower[2] + upper[2]].map((v, _, a) => v / Math.hypot(...a)) as V3
  for (const [i, n, m] of [[BENT[0], lower, bend], [BENT[1], bend, upper]] as [number, V3, V3][]) {
    const [a, b, c, d] = [at(i + 1, -1), at(i, -1), at(i, 1), at(i + 1, 1)].map((v) => place(...v))
    p.tri(a, b, c, undefined, undefined, undefined, [m, n, n]); p.tri(a, c, d, undefined, undefined, undefined, [m, n, m])
  }
}
/**
 * A row of benches end to end from x = `a` to `b`, each about `unit` long
 * (Parchment's own is 1.84), neighbours sharing the panel between them. About 50
 * triangles a bench. Returns how many it drew.
 */
export function benchRow(p: Part, place: Place, a: number, b: number, unit = 1.84): number {
  const n = Math.max(1, Math.round((b - a) / unit)), step = (b - a - 2 * THICK) / n, x = (i: number) => a + THICK + i * step
  for (let i = 0; i <= n; i++) panel(p, place, x(i))
  for (let i = 0; i < n; i++) for (const [o, skip] of ROW) plank(p, place, o, x(i) + THICK, x(i + 1) - THICK, skip)
  return n
}
/** The same row from afar: its seat and back alone, cut at `cuts`. */
export function benchRowFar(p: Part, place: Place, cuts: number[]) {
  for (let i = 1; i < cuts.length; i++) for (const [o, skip] of ROW) plank(p, place, o, cuts[i - 1], cuts[i], skip, i === 1 || i === cuts.length - 1)
}

// ----------------------------------------------------------- street lamp ----
/** Height of the lamp as Parchment models it. */
export const LAMP_HEIGHT = 4.42
/**
 * A classic post-top lantern: a footed, banded pole and four panes under a
 * pyramid roof, square to `place`. Scale it evenly for another height. Faces
 * that stand inside another part are left out.
 */
export function streetLamp(metal: Part, glass: Part, place: Place, far = false) {
  const drum = (p: Part, sides: number, r0: number, r1: number, y0: number, h: number, { top = false, under = false } = {}) => {
    const { tri, quad } = pen(p, place), square = sides === 4, k = square ? Math.SQRT2 : 1
    const ring = (r: number, y: number) => Array.from({ length: sides }, (_, i): V3 => { const a = ((i + (square ? 0.5 : 0)) / sides) * Math.PI * 2; return [Math.cos(a) * r * k, y, Math.sin(a) * r * k] })
    const [lo, hi] = [ring(r0, y0), ring(r1, y0 + h)]
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides
      quad(lo[j], lo[i], hi[i], hi[j])
      if (top) tri(hi[j], hi[i], [0, y0 + h, 0])
      if (under) tri(lo[i], lo[j], [0, y0, 0])
    }
  }
  if (far) {
    drum(metal, 4, 0.1, 0.07, 0, 3.5)
    drum(glass, 4, 0.16, 0.22, 3.5, 0.5)
    drum(metal, 4, 0.29, 0.03, 3.98, 0.4)
    return
  }
  drum(metal, 8, 0.2, 0.11, 0, 0.42)
  drum(metal, 8, 0.13, 0.13, 0.4, 0.06, { top: true })
  drum(metal, 8, 0.075, 0.06, 0.42, 2.98)
  for (const y of [1.3, 2.4]) drum(metal, 8, 0.085, 0.085, y, 0.06, { top: true })
  drum(metal, 8, 0.06, 0.12, 3.25, 0.15)
  drum(metal, 4, 0.11, 0.17, 3.4, 0.1, { top: true })
  drum(glass, 4, 0.16, 0.22, 3.5, 0.48)
  drum(metal, 4, 0.29, 0.29, 3.98, 0.04, { top: true, under: true })
  drum(metal, 4, 0.27, 0.06, 4.02, 0.24, { top: true })
  drum(metal, 8, 0.045, 0.015, 4.26, 0.16, { top: true })
}
