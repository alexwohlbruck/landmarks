/**
 * St. Agnes, Cologne (Neusser Platz). Neo-Gothic hall church, 1896-1901, by Carl Rüdell and Richard Odenthal;
 * the vaults and roof were rebuilt after the war and the roof again after the fire of 1980.
 *
 * Frame: x east, y north, z up, turned so that the front with the tower looks to -y (south, on the square).
 *
 * Measured
 * - Plan: OSM way 155424472 and its building parts (ODbL).
 * - Heights: surface model of Geobasis NRW (bDOM/DOM, Datenlizenz Deutschland Zero 2.0): eaves 23, ridge 35.2,
 *   transept gables 36.2, tower gallery 30.7, parapet of the octagon 60.8, flat annexes 8 m over the square.
 * - Tower stages, windows, gables and porches: camera poses fitted to the photos below against that plan and those heights.
 * Estimated
 * - The backs of the tower stages, the louvres, the depths of the reveals, the flagpole (68 m), the number of crockets.
 * - The two chapels at the choir and the east annexe, which trees hide in part.
 * Simplified
 * - Statues, canopies and beasts are plain shapes; tracery follows the number of lights, not every cusp.
 * - Only the windows glow at night: no licensed night photo was found.
 *
 * Photos (Wikimedia Commons), all taken after 1980
 * - "St. Agnes (Köln) (12).jpg" to "(16).jpg", Chris06, CC BY-SA 4.0
 * - "StAgnesKölnNordwest.jpg", Kassandro, CC BY-SA 4.0
 * - "St. Agnes, Köln-4315.jpg", Raimond Spekking, CC BY-SA 4.0
 * - "Agneskirche Köln131.jpg", Arabsalam, CC BY-SA 4.0
 * - "Köln Pfarrkirche Sankt Agnes.JPG", HOWI - Horsch, Willy, CC BY 3.0
 * - "St Agnes Köln Kirchturm.jpg", Raymond - Raimond Spekking, CC BY-SA 3.0
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { dropHidden } from './cologne-rathaus'
import { backing } from './cologne-st-gereon'
import { annulus, pierced, wall } from './cologne-st-severin'

/** Height of a pointed arch over the point `s`. */
export const archTop = (c: number, w: number, zs: number, rise: number, s: number) => { const h = w / 2, R = (h * h + rise * rise) / (2 * h), x = Math.abs(s - c) + R - h; return zs + Math.sqrt(Math.max(0, R * R - x * x)) }

/**
 * A turned or many-sided thing on the axis (x, y): `prof` as [half width, z]
 * from the foot up. Its sides are shaded round, so corners share vertices and
 * a small pinnacle costs half the bytes.
 */
export function post(p: Part, x: number, y: number, prof: [number, number][], turn = 0, n = 4) {
  const k = 1 / Math.cos(Math.PI / n), A = Array.from({ length: n }, (_, i) => turn + ((i + 0.5) * 2 * Math.PI) / n)
  const at = (i: number, h: number, z: number): V3 => [x + h * k * Math.cos(A[i % n]), y + h * k * Math.sin(A[i % n]), z]
  for (let s = 0; s < prof.length - 1; s++) {
    const [h0, z0] = prof[s], [h1, z1] = prof[s + 1], l = Math.hypot(h1 - h0, z1 - z0) || 1, o = (z1 - z0) / l, u = (h0 - h1) / l
    const N = (i: number): V3 => [Math.cos(A[i % n]) * o, Math.sin(A[i % n]) * o, u]
    for (let i = 0; i < n; i++) {
      const a = at(i, h0, z0), b = at(i + 1, h0, z0), c = at(i + 1, h1, z1), d = at(i, h1, z1)
      if (h1 > 1e-6) { p.tri(a, b, c, undefined, undefined, undefined, [N(i), N(i + 1), N(i + 1)]); p.tri(a, c, d, undefined, undefined, undefined, [N(i), N(i + 1), N(i)]) } else p.tri(a, b, c, undefined, undefined, undefined, [N(i), N(i + 1), N(i)])
    }
  }
  const [h, z] = prof[prof.length - 1]; if (h > 1e-6) p.cap(A.map((_, i) => at(i, h, z)), true)
}

/** A buttress on a facet between s0 and s1: `prof` as [out, z] from its foot, at any height, up to the wall. Open to the wall. */
export function buttress(p: Part, f: Facet, s0: number, s1: number, prof: XY[], d = 0) {
  const z = prof[0][1], q = (s: number, [o, h]: XY) => f.at(s, h, d + o); if (z > 0.1) K.quad(p, q(s1, prof[0]), q(s0, prof[0]), q(s0, [0, z]), q(s1, [0, z]))
  for (let i = 0; i < prof.length - 1; i++) {
    const a = prof[i], b = prof[i + 1]; K.quad(p, q(s0, a), q(s1, a), q(s1, b), q(s0, b))
    K.tri(p, q(s1, [0, z]), q(s1, b), q(s1, a)); K.tri(p, q(s0, [0, z]), q(s0, a), q(s0, b))
  }
}

/** Drops what nobody can see. Glass, and the dark behind tracery, stays whole: a sliver of it may lie behind a mullion for most of its length. */
export const drop = (parts: { part: Part; material: { name: string } }[], keep: (z: number, name: string) => boolean = () => false) => { const l = parts.filter((p) => !/window|glass/.test(p.material.name)); return dropHidden(l.map((p) => p.part), 26, 1, (m, at) => keep(at[2], l[m].material.name)) }

/** Neo-Gothic pieces for a detail (`hi`) and a low model. */
export function gothicKit(hi: boolean) {
  const S = (a: number, b: number) => (hi ? a : b)
  /** Tracery: a splayed opening from `out` to `inn`, a plate of bars with holes, glass behind it. */
  const tracery = (p: { wall: Part; bars: Part; glass: Part }, f: Facet, d: number, out: Contour, inn: Contour, holes: Contour[], D = 0.4, back = 0.16): Contour => {
    K.reveal(p.wall, f, out, d, inn, d - D)
    if (holes.length) K.plate(p.bars, f, inn, holes, d - D)
    if (holes.length && back <= 0.1) { K.reveal(p.glass, f, inn, d - D, inn, d - D - back); backing(p.glass, f, inn, [], d - D - back); return out } // its rim belongs to the pane, so that `drop` leaves it
    for (const h of holes.length ? holes : [inn]) K.reveal(p.bars, f, h, d - D, h, d - D - back)
    backing(p.glass, f, inn, [], d - D - back); return out
  }
  /** A pointed window with `n` lights and foils over them; the low model keeps the mullions. */
  const win = (p: { wall: Part; bars: Part; glass: Part }, f: Facet, d: number, o: { c: number; w: number; z0: number; zs: number; rise: number; n?: number; splay?: number; depth?: number; seg?: number }): Contour => {
    const { c, w, z0, zs, rise } = o, n = Math.min(o.n ?? 1, S(9, 2)), sp = hi ? (o.splay ?? 0.25) : Math.min(0.12, o.splay ?? 0.12), seg = Math.min(o.seg ?? 9, S(w > 1.5 ? 4 : 3, w > 3 ? 2 : 1)), D = o.depth ?? S(0.4, 0.25), b = 0.13
    const out = K.pointed(c, w + 2 * sp, z0 - sp * 0.8, zs, rise + sp * 1.5, seg), inn = K.pointed(c, w, z0, zs, rise, seg)
    if (!hi && w <= 1.3) { K.fill(p.glass, f, inn, d); return inn }
    if (!hi) { // the splay takes the colour of the tracery
      K.reveal(p.bars, f, out, d, inn, d - D); backing(p.glass, f, inn, [], d - D)
      if (w > 1.5) for (let i = 1; i < n; i++) { const s = c - w / 2 + (w * i) / n; K.bar(p.bars, f, [s + 0.08, z0 + 0.05], [s + 0.08, zs + rise * 0.25], 0.16, d - D - 0.02, d - D + 0.09, 'e') }
      return out
    }
    if (n < 2) {
      tracery(p, f, d, out, inn, [], D, 0.1)
      for (let i = 1; i < n; i++) { const s = c - w / 2 + (w * i) / n; K.bar(p.bars, f, [s + 0.09, z0], [s + 0.09, zs + rise * 0.3], 0.18, d - D - 0.12, d - D, 'e') }
      return out
    }
    const lw = (w - (n + 1) * b) / n, at = (i: number) => c + (i - (n - 1) / 2) * (lw + b), H: Contour[] = []
    for (let i = 0; i < n; i++) H.push(K.pointed(at(i), lw, z0 + b, n === 2 ? zs - lw * 0.65 : zs - lw * 1.05, lw * 0.75, 2))
    if (n === 2) H.push(K.roundel(c, zs + rise * 0.3, Math.min(w * 0.27, rise * 0.3), 8, 4))
    else { const x = w * 0.19; H.push(K.roundel(c - x, zs + rise * 0.15, w * 0.145, 8, 4), K.roundel(c + x, zs + rise * 0.15, w * 0.145, 8, 4), K.roundel(c, zs + rise * 0.53, Math.min(w * 0.18, rise * 0.19), 8, 4)) }
    return tracery(p, f, d, out, inn, H, D, 0.08)
  }
  /** A pinnacle: shaft, collar, spirelet with crockets and a flower. */
  const pinnacle = (p: Part, x: number, y: number, h: number, z0: number, z1: number, o: { turn?: number; share?: number; rings?: number; hang?: number; foot?: boolean } = {}) => {
    const zs = z0 + (z1 - z0) * (o.share ?? 0.4), t = o.turn ?? 0, foot: [number, number][] = o.hang ? [[0.03, z0 - o.hang]] : []
    if (!hi) return post(p, x, y, [...(o.foot ? [[0.05, z0 - 1.2] as XY] : []), [h * 1.05, z0], [h * 1.05, zs], [0, z1]], t)
    const q = Math.min(0.7, (z1 - zs) * 0.28), r = Math.min(h * 0.95, 0.4)
    post(p, x, y, [...foot, [h, z0], [h, zs], [h * 1.28, zs + 0.1], [h * 0.72, zs + 0.3], [h * 0.26, z1 - q], [r * 0.85, z1 - q * 0.6], [0, z1]], t)
    const n = o.rings ?? 0; for (let i = 0; i < n; i++) { const k = (i + 0.6) / (n + 0.2), z = zs + 0.3 + (z1 - q - zs - 0.3) * k, a = h * (0.72 - 0.46 * k); post(p, x, y, [[0.02, z - 0.1], [a * 1.25 + 0.1, z + 0.06], [0.02, z + 0.12]], t) }
  }
  /** A stone flower on a stem. */
  const flower = (p: Part, x: number, y: number, z: number, h: number, r: number, turn = 0) => post(p, x, y, hi ? [[r * 0.42, z], [r * 0.3, z + h * 0.35], [r, z + h * 0.62], [r * 0.32, z + h * 0.71], [r * 0.6, z + h * 0.84], [0, z + h]] : [[r * 0.4, z], [r * 0.95, z + h * 0.6], [0, z + h]], turn)
  /** The coping of a gable, closed all round, with crockets on its back. */
  const coping = (p: Part, f: Facet, c: number, half: number, z0: number, top: number, th: number, d0: number, d1: number, crockets = 0, size = 0.3) => {
    const v = th * Math.hypot(1, (top - z0) / half); pierced(p, f, [[c - half, z0 - v], [c, top - v], [c + half, z0 - v], [c + half, z0], [c, top], [c - half, z0]], [], d0, d1)
    if (!hi) return
    const m = (d0 + d1) / 2, L = Math.hypot(half, top - z0), u: XY = [half / L, (top - z0) / L]
    for (const e of [-1, 1]) for (let i = 0; i < crockets; i++) { // little hooks that lean up the slope
      const t = ((i + 0.55) / crockets) * L, P = (a: number, b: number): XY => [c + e * (half - u[0] * (t + a) + u[1] * b), z0 + u[1] * (t + a) + u[0] * b]
      const k: Contour = [P(-size * 0.55, -0.06), P(size * 0.45, -0.06), P(size * 0.75, size * 1.05), P(-size * 0.15, size * 0.75)]; pierced(p, f, e < 0 ? k : k.reverse(), [], m - size * 0.35, m + size * 0.35)
    }
  }
  /** The coping of a gable for the low model: its front and its back slopes only. */
  const chevron = (p: Part, f: Facet, c: number, half: number, z0: number, top: number, v: number, d0: number, d1: number) => {
    const q = (s: number, z: number, d: number) => f.at(c + s, z, d), l = [q(-half, z0 - v, d1), q(0, top - v, d1), q(half, z0 - v, d1)], h = [q(-half, z0, d1), q(0, top, d1), q(half, z0, d1)], b = [q(-half, z0, d0), q(0, top, d0), q(half, z0, d0)]
    for (const i of [0, 1]) { K.quad(p, l[i], l[i + 1], h[i + 1], h[i]); K.quad(p, h[i], h[i + 1], b[i + 1], b[i]) }
  }
  /** A parapet of open tracery between two posts: foils, or pointed lights. Solid in the low model. */
  const rail = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, n: number, o: { d?: number; t?: number; arches?: boolean; cap?: Part; seg?: number; ring?: boolean } = {}) => {
    if (n > 4) n = Math.round(n * 0.85)
    const d = o.d ?? 0, t = o.t ?? 0.2, w = (s1 - s0) / n, H: Contour[] = []
    if (hi) for (let i = 0; i < n; i++) { const c = s0 + (i + 0.5) * w; H.push(o.arches ? K.pointed(c, w - 0.16, z0 + 0.14, z1 - 0.16 - (w - 0.16) * 0.75, (w - 0.16) * 0.7, 1) : K.roundel(c, (z0 + z1) / 2 - 0.02, Math.min(w / 2 - 0.05, (z1 - z0) / 2 - 0.1), 4)) }
    if (!hi) { const q = (s: number, z: number, e: number) => f.at(s, z, e); K.quad(p, q(s0, z0 - 0.09, d), q(s1, z0 - 0.09, d), q(s1, z1, d), q(s0, z1, d)); K.quad(p, q(s0, z1, d), q(s1, z1, d), q(s1, z1, d - t), q(s0, z1, d - t)); if (!o.ring) { K.quad(p, q(s0, z0, d - t), q(s0, z0, d), q(s0, z1, d), q(s0, z1, d - t)); K.quad(p, q(s1, z0, d), q(s1, z0, d - t), q(s1, z1, d - t), q(s1, z1, d)) } return K.quad(p, q(s1, z0, d - t), q(s0, z0, d - t), q(s0, z1, d - t), q(s1, z1, d - t)) }
    pierced(p, f, K.rect(s0, s1, z0 - 0.2, z1), H, d - t, d)
    if (hi) pierced(o.cap ?? p, f, K.rect(s0, s1, z1 - 0.02, z1 + 0.12), [], d - t - 0.07, d + 0.07)
  }
  /** A draped figure. */
  const statue = (p: Part, x: number, y: number, z: number, h: number, turn = 0) => post(p, x, y, (hi ? [[0.17, 0], [0.14, 0.62], [0.05, 0.82], [0.085, 0.9], [0, 1]] : [[0.16, 0], [0.13, 0.75], [0, 1]]).map(([a, b]): [number, number] => [a * h, z + b * h]), turn, S(5, 4))
  /** A small canopy: a hanging hexagon with gablets, drawn as a crown. */
  const canopy = (p: Part, x: number, y: number, z: number, r: number, h: number, turn = 0) => post(p, x, y, hi ? [[0.03, z + 0.12], [r, z], [r, z + h * 0.4], [r * 0.55, z + h * 0.5], [0, z + h]] : [[0.03, z], [r, z], [0, z + h]], turn, S(5, 4))
  /** The plinth at the foot of a wall: upright with a sloped top, one sloped face in the low model. */
  const plinth = (o: number, z: number): [number, number][] => (hi ? [[o, 0], [o, z], [0, z + 0.2]] : [[o, 0], [0.02, z + 0.1], [0, z + 0.1]].slice(0, 2) as [number, number][])
  /** A profile for a string course or cornice. */
  const string = (z: number, o = 0.18, h = 0.3): [number, number][] => (hi ? [[0, z - h * 0.6], [o, z - h * 0.1], [o, z + h * 0.1], [0, z + h * 0.4]] : [[0, z - h * 0.6], [o, z], [0, z + h * 0.4]])
  return { S, tracery, win, pinnacle, flower, coping, chevron, rail, statue, canopy, string, plinth }
}

const TY = -28.37 // the middle of the tower
const HX = 7.38, HY = 6.98 // half its width and depth
const DEG = Math.PI / 180

export function build(hi: boolean) {
  const stone = new Part(), red = new Part(), slate = new Part(), dark = new Part(), lead = new Part(), glass = new Part()
  const { S, tracery, win, pinnacle, flower, coping, chevron, rail, statue, canopy, string, plinth } = gothicKit(hi)
  const P = { wall: stone, bars: red, glass }, PD = { wall: stone, bars: red, glass: dark }
  /** A wall that looks east (e = 1) or west (-1) at |x|, with s as a function of y. */
  const side = (e: number, x: number, y0: number, y1: number) => ({ f: e > 0 ? wall(x, y0, x, y1) : wall(-x, y1, -x, y0), s: (y: number) => (e > 0 ? y - y0 : y1 - y) })
  /** A wall that looks south, or north, between |x0| and |x1| on side e. */
  const across = (e: number, south: boolean, x0: number, x1: number, y: number) => { const a = e > 0 ? x0 : -x1, b = e > 0 ? x1 : -x0; return { f: south ? wall(a, y, b, y) : wall(b, y, a, y), s: (x: number) => (south ? e * x - a : b - e * x) } }
  const slab = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, t = 0.3) => K.roofSlab(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], t)
  const at = (f: Facet, s: number, d: number) => f.at(s, 0, d).slice(0, 2) as XY
  /** A buttress in the direction `a` from (x, y); `prof` as [out, z] from the ground up to the wall. */
  const pier = (p: Part, x: number, y: number, a: number, h: number, prof: XY[]) => { const dx = -Math.sin(a), dy = Math.cos(a); buttress(p, wall(x - dx * h, y - dy * h, x + dx * h, y + dy * h), 0, 2 * h, [...prof.map(([o, z]): XY => [o + 0.3, z]), [0, prof[prof.length - 1][1]]], -0.3) }
  const strip = (p: Part, lo: V3[], up: V3[]) => { for (let i = 0; i < lo.length - 1; i++) K.quad(p, lo[i], lo[i + 1], up[i + 1], up[i]) }
  const flip = (e: number, l: XY[]): XY[] => (e > 0 ? l : l.map(([x, y]): XY => [-x, y]).reverse())
  /** A gabled front for a buttress or a niche. */
  const gablet = (p: Part, f: Facet, c: number, half: number, z0: number, top: number, d0: number, d1: number) => pierced(p, f, [[c - half, z0], [c + half, z0], [c, top]], [], d0, d1)

  // ==================================================================== the tower
  const plan = (a: number, b: number): XY[] => [[-a, TY - b], [a, TY - b], [a, TY + b], [-a, TY + b]]
  const M = 22.8, GAL = 30.7, Q = 1.5, T0 = K.walls(plan(HX, HY), true) // 0 south, 1 east, 2 north, 3 west
  const foot = (f: Facet): Contour => [[0, 0], [f.w, 0], [f.w, M], [f.w - Q, M], [f.w - Q, GAL], [Q, GAL], [Q, M], [0, M]]
  const course: [number, number][] = hi ? [[0, M - 0.35], [0.2, M - 0.15], [0.2, M + 0.08], [0, M + 0.3]] : [[0, M - 0.35], [0.2, M], [0, M + 0.3]]
  { // ---- the south side: the great window, seven lights that cross over into six
    const f = T0[0], c = f.w / 2, gw = 5.2, z0 = 13.9, zs = 21.3, ri = 4.75, n = S(9, 4)
    const O = K.pointed(c, 7.8, z0 - 0.3, zs, 6.35, n), Q1 = K.pointed(c, 6.7, z0 - 0.2, zs, 5.75, n), Q2 = K.pointed(c, 5.9, z0 - 0.1, zs, 5.25, n), I = K.pointed(c, gw, z0, zs, ri, n)
    const H: Contour[] = [], pitch = (gw - 0.14) / 7, lw = pitch - 0.14
    if (hi) {
      for (let i = 0; i < 7; i++) { const s = c + (i - 3) * pitch; H.push(K.rect(s - lw / 2, s + lw / 2, z0 + 0.12, 17.2), K.pointed(s, lw, 17.32, 20.45, 0.55, 3)) }
      for (let i = 0; i < 6; i++) {
        const s = c + (i - 2.5) * pitch, h = lw / 2, t = (x: number) => archTop(c, gw, zs, ri, x) - 0.2
        H.push([[s, 20.85], [s + h, 21.6], [s + h, t(s + h)], [s, t(s)], [s - h, t(s - h)], [s - h, 21.6]])
      }
      K.reveal(stone, f, O, 0, O, -0.3); K.plate(stone, f, O, [Q1], -0.3); K.reveal(stone, f, Q1, -0.3, Q2, -0.75); tracery(P, f, -0.75, Q2, I, H, 0.3)
    } else {
      K.reveal(stone, f, O, 0, I, -0.95); K.fill(glass, f, I, -0.95)
      for (let i = 1; i < 7; i += 2) { const s = c + (i - 3) * pitch; K.bar(red, f, [s + 0.08, z0], [s + 0.08, Math.min(24.6, archTop(c, gw, zs, ri, s) - 0.1)], 0.16, -0.95, -0.83, 'e') }
      K.bar(red, f, [c - gw / 2, 20.9], [c + gw / 2, 20.9], 0.4, -0.95, -0.76, 'e')
    }
    { const a = K.pointed(c, 7.9, 0, zs, 6.4, S(9, 3)), b = K.pointed(c, 8.7, 0, zs, 7.0, S(9, 3)); if (hi) pierced(dark, f, [...b.slice(2), ...a.slice(2).reverse()], [], -0.05, 0.16); else K.plate(dark, f, [...b.slice(2), ...a.slice(2).reverse()], [], 0.08) } // the hood
    K.plate(stone, f, foot(f), [O])
    for (const [a, b] of [[0, c - 4.2], [c + 4.2, f.w]]) K.moulding(dark, [at(f, a, 0), at(f, b, 0)], false, course)
    K.moulding(dark, [[HX, TY - HY], [HX, -21.75]], false, course); K.moulding(dark, [[-HX, -21.75], [-HX, TY - HY]], false, course)
    // rough quoins
    if (hi) for (const [g, l] of [[T0[0], true], [T0[0], false], [T0[1], true], [T0[3], false]] as [Facet, boolean][]) for (let i = 0; i < 11; i++) { const q = i % 2 ? 1.15 : 0.8, z = 9.3 + i * 1.2; K.bar(stone, g, [l ? 0 : g.w - q, z], [l ? q : g.w, z], 0.62, -0.02, 0.08) }
  }
  for (const k of [1, 3]) { // ---- the sides: a tall window below, a pair of slim ones and a figure above
    const f = T0[k], c = f.w / 2, u = [-1.4, 1.4].map((e) => win(PD, f, 0, { c: c + e, w: 0.75, z0: 23.7, zs: 26.6, rise: 0.75, splay: 0.12, seg: S(4, 2) }))
    K.plate(stone, f, foot(f), [win(P, f, 0, { c, w: 2.4, z0: 10.4, zs: 18.2, rise: 2.3, n: 3 }), ...u])
    const [x, y] = at(f, c, 0.28), t = f.n(0), a = Math.atan2(t[1], t[0])
    if (hi) { post(red, x, y, [[0.03, 22.9], [0.2, 23.2], [0.2, 24.6], [0.34, 24.9], [0.34, 25.05]], a, 6); statue(stone, x, y, 25.0, 2, a); canopy(red, x, y, 27.2, 0.42, 1.5, a) } else post(red, x, y, [[0.05, 22.9], [0.33, 26.6], [0, 28.9]], a)
  }
  K.plate(stone, T0[2], foot(T0[2]))
  // ---- the four corners over the string course: red piers with panels, gablets and pinnacles
  for (let k = 0; k < 4; k++) {
    const f = T0[k], r = T0[(k + 3) % 4], g = 0.16, [cx, cy] = plan(HX, HY)[k], ux = Math.sign(cx), uy = Math.sign(cy - TY)
    // the corner between side k (its left end) and the side before it (its right end)
    for (const [h, s0, s1, l] of [[f, g, Q, true], [r, r.w - Q, r.w - g, false]] as [Facet, number, number, boolean][]) {
      const m = (s0 + s1) / 2, pan = K.pointed(m, 0.72, 24.3, 27.1, 0.6, S(3, 1))
      K.plate(red, h, K.rect(s0, s1, M, GAL), hi ? [K.sink(red, h, pan, -g, 0.14)] : [], -g)
      const e = l ? s1 : s0, q: V3[] = [h.at(e, M, -g), h.at(e, M, 0), h.at(e, GAL, 0), h.at(e, GAL, -g)]; if (l) K.quad(stone, q[0], q[1], q[2], q[3]); else K.quad(stone, q[1], q[0], q[3], q[2])
      if (hi) { K.quad(dark, h.at(s0, M + 0.2, 0.02), h.at(s1, M + 0.2, 0.02), h.at(s1, 23.9, -g), h.at(s0, 23.9, -g)); coping(red, h, m, 0.66, 27.95, 29.5, 0.16, -g, 0.1, 2, 0.2); gablet(red, h, m, 0.6, 27.9, 29.3, -g, 0) }
    }
    pinnacle(red, cx - ux * 0.32, cy - uy * 0.32, S(0.36, 0.3), 28.2, 34.6, { share: 0.42, rings: 4, hang: 0.6, foot: true })
  }
  for (const x of [-HX, HX - Q]) for (const y of [TY - HY, TY + HY - Q]) { if (hi) slab(stone, x, x + Q, y, y + Q, M + 0.3, 0.6); else K.quad(stone, [x, y, M + 0.3], [x + Q, y, M + 0.3], [x + Q, y + Q, M + 0.3], [x, y + Q, M + 0.3]) } slab(lead, -HX, HX, TY - HY, TY + HY, GAL + 0.05)
  K.moulding(red, plan(HX - 0.02, HY - 0.02), true, hi ? [[0, GAL - 0.3], [0.22, GAL - 0.08], [0.22, GAL + 0.16], [0, GAL + 0.2]] : [[0, GAL - 0.3], [0.22, GAL], [0.22, GAL + 0.16], [0, GAL + 0.2]])
  // ---- the gallery with the clock gables
  T0.forEach((f, k) => {
    const c = f.w / 2, z0 = GAL + S(0.15, 0.3), top = 33.6
    for (const e of [-1, 1]) {
      const a = c + e * 3.3, b = c + e * (c - 1.32); rail(red, f, Math.min(a, b), Math.max(a, b), z0, top, 2, { arches: true, t: 0.26 })
      if (hi) K.bar(red, f, [Math.min(a, b), z0], [Math.max(a, b), z0], 0.5, -0.32, 0.07)
      const [x, y] = at(f, c + e * 3.0, 0.02); if (hi) { post(red, x, y, [[0.03, 28.4], [0.42, 28.9], [0.42, 29.15], [0.3, 29.3], [0.3, 31]]); pinnacle(red, x, y, 0.32, 30.9, 38.0, { share: 0.42, rings: 2 }) } else pinnacle(red, x, y, 0.36, 29.6, 37.8, { share: 0.45, foot: true })
    }
    if (k === 2) return // the roof of the nave stands here
    const half = 2.75, A = 36.9; pierced(stone, f, [[c - half, GAL - 0.02], [c + half, GAL - 0.02], [c, A]], [], -0.5, 0)
    coping(red, f, c, half + 0.12, GAL + 0.05, A + 0.35, 0.28, -0.56, 0.18, 5, 0.36)
    const [x, y] = at(f, c, -0.19); flower(red, x, y, A - 0.1, 3.1, 0.4)
    const z = 31.72; if (hi) annulus(stone, f, c, z, 1.32, 1.58, -0.02, 0.14, 18); annulus(dark, f, c, z, 0, S(1.34, 1.36), -0.02, S(0.07, 0.3), S(18, 8))
    if (hi) {
      for (let i = 0; i < 12; i++) { const a = i * 30 * DEG, u = [Math.cos(a), Math.sin(a)], v = 0.05; K.bar(stone, f, [c + u[0] * 0.9 + u[1] * v, z + u[1] * 0.9 - u[0] * v], [c + u[0] * 1.24 + u[1] * v, z + u[1] * 1.24 - u[0] * v], 2 * v, 0.05, 0.15) }
      for (const [a, l, h] of [[118, 1.12, 0.09], [-32, 0.72, 0.13]]) { const t = a * DEG, u = [Math.cos(t), Math.sin(t)]; K.bar(stone, f, [c - u[0] * 0.2 + (u[1] * h) / 2, z - u[1] * 0.2 - (u[0] * h) / 2], [c + u[0] * l + (u[1] * h) / 2, z + u[1] * l - (u[0] * h) / 2], h, 0.05, a > 0 ? 0.19 : 0.27) }
    }
  })
  for (const [x, y] of plan(HX - 0.72, HY - 0.72)) { // the solid corners of the gallery
    post(red, x, y, S(1, 0) ? [[0.72, GAL + 0.1], [0.72, 33.5], [0.8, 33.55], [0.8, 33.75]] : [[0.74, GAL + 0.1], [0.74, 33.75]])
    if (hi) for (const [a, b] of [[Math.sign(x), 0], [0, Math.sign(y - TY)]]) { const q = [x + a * 0.55 + (b ? Math.sign(x) * 0.55 : 0), y + b * 0.55 + (a ? Math.sign(y - TY) * 0.55 : 0)]; beast(dark, q[0], q[1], 33.62, 1.25, Math.atan2(b, a)) }
  }
  /** A crouching beast that looks out in the direction `a`. */
  function beast(p: Part, x: number, y: number, z: number, h: number, a: number) {
    if (!hi) return post(p, x, y, [[h * 0.24, z], [h * 0.2, z + h * 0.8], [0, z + h]], a)
    const f = wall(x, y, x + Math.cos(a), y + Math.sin(a)), w = h * 0.16
    pierced(p, f, [[-0.28, 0], [0.24, 0], [0.2, 0.5], [0.36, 0.66], [0.3, 0.86], [0.04, 1], [-0.12, 0.8]].map(([s, v]): XY => [s * h, z - 0.03 + v * h]), [], -w, w)
  }

  // ---- the octagon behind the gallery
  const oct = (r: number) => K.ngon(0, TY, r), R2 = 6.1, Z2 = 43 // side k looks to k x 45 degrees
  K.walls(oct(R2), true).forEach((f, k) => {
    const c = f.w / 2, H = k % 2 ? [] : [-0.88, 0.88].map((e) => {
      const w = 1.15, zs = 40.4, z0 = 37.1, r = win(PD, f, 0, { c: c + e, w, z0, zs, rise: 1.35, splay: 0.2, depth: S(0.3, 0.25), seg: S(4, 1) })
      return r
    })
    K.plate(stone, f, K.whole(f, GAL, Z2), H)
    if (hi && !(k % 2)) K.bar(dark, f, [c - 1.65, 36.6], [c + 1.65, 36.6], 0.26, 0, 0.16)
  })
  for (let k = 0; k < 8; k++) { // strips on its corners, piers and pinnacles above them
    const [x, y] = oct(R2)[k], a = (k - 0.5) * 45 * DEG, u = [Math.cos(a), Math.sin(a)]
    if (hi) pier(stone, x, y, a, 0.45, [[0.35, GAL], [0.35, 38.3], [0.12, 39.4], [0.12, 42.8], [0, 42.8]])
    if (hi) { const g = wall(x + u[1] * 0.45, y - u[0] * 0.45, x - u[1] * 0.45, y + u[0] * 0.45); gablet(stone, g, 0.45, 0.5, 38.1, 39.7, 0, 0.42) }
    if (hi) post(stone, x + u[0] * 0.02, y + u[1] * 0.02, [[0.04, 42.4], [0.28, 42.7], [0.28, 44.25], [0.34, 44.3], [0.34, 44.4]], a) // post of the parapet
  }
  K.roofSlab(lead, oct(R2 - 0.07).map(([x, y]): V3 => [x, y, Z2]), 0.3)
  if (hi) K.moulding(stone, oct(R2), true, string(Z2 - 0.1, 0.24, 0.4))
  K.walls(oct(R2 + S(0.12, 0)), true).forEach((f) => rail(dark, f, S(0.24, 0), f.w - S(0.24, 0), Z2 + S(-0.02, 0.09), 44.15, 4, { t: 0.18, ring: true }))
  // ---- the belfry: eight tall openings under gablets
  const R3 = 5.35, R4 = 4.2, B = K.walls(oct(R3), true)
  B.forEach((f) => {
    const c = f.w / 2, w = 2.3, z0 = 44.9, zs = 53.4, ri = 2.6, hw = 2.08, zg = 55, A = 59.8
    const n = S(5, 2), O = K.pointed(c, 3.4, z0 - 0.35, zs, 3.9, n), I = K.pointed(c, w, z0, zs, ri, n), H: Contour[] = []
    if (hi) { const lw = (w - 0.52) / 3; for (const i of [-1, 0, 1]) H.push(K.pointed(c + i * (lw + 0.13), lw, z0 + 0.1, 52.6, 0.5, 3)); H.push(K.roundel(c - 0.45, 53.85, 0.36, 8, 4), K.roundel(c + 0.45, 53.85, 0.36, 8, 4), K.roundel(c, 54.72, 0.42, 8, 4)) }
    if (hi) tracery(PD, f, 0, O, I, H, 0.55, 0.08); else { K.reveal(red, f, O, 0, I, -0.4); K.fill(dark, f, I, -0.4) }
    if (hi) for (let i = 0; i < 7; i++) K.bar(stone, f, [c - w / 2, 46 + i], [c + w / 2, 46 + i], 0.07, -0.63, -0.49, 'e')
    else for (const i of [0]) K.bar(red, f, [c + i + 0.08, z0], [c + i + 0.08, 54.4], 0.16, -0.42, -0.3, 'e')
    const foil = K.roundel(c, 58.0, 0.36, 9, 3)
    if (hi) { K.reveal(stone, f, foil, 0, foil, -0.14); K.fill(dark, f, K.roundel(c, 58.0, 0.38, 8), -0.14) }
    K.plate(stone, f, [[0, Z2 - 0.1], [f.w, Z2 - 0.1], [f.w, zg], [c + hw, zg], [c, A], [c - hw, zg], [0, zg]], hi ? [O, foil] : [O])
    { const g = f.at(c, 57.32, -0.34), h = f.at(c, A + 0.33, -0.34); K.tri(stone, f.at(c + hw + 0.05, zg + 0.1, -0.34), g, h); K.tri(stone, g, f.at(c - hw - 0.05, zg + 0.1, -0.34), h) } // the back of the gablet
    if (hi) coping(red, f, c, hw + 0.05, zg + 0.1, A + 0.35, 0.26, -0.4, 0.15, 3, 0.36)
    else chevron(red, f, c, hw + 0.1, zg + 0.15, A + 0.35, 0.6, -0.35, 0.12)
    const [x, y] = at(f, c, -0.12); if (hi) flower(red, x, y, A - 0.1, 1.75, 0.34)
  })
  B.forEach((f, k) => { // the roof behind the gablets, folded up over the heads of the openings
    const a = f.at(0, 54.95, 0), b = f.at(f.w, 54.95, 0), g = f.at(f.w / 2, 57.3, -0.34), m = f.at(f.w / 2, 57.4, -0.95), [p, q] = [oct(R4)[k], oct(R4)[(k + 1) % 8]].map(([x, y]): V3 => [x, y, 57.4])
    K.tri(lead, a, g, m); K.tri(lead, g, b, m); K.tri(lead, a, m, p); K.tri(lead, m, b, q); K.tri(lead, m, q, p)
  })
  K.walls(oct(R4), true).forEach((f) => K.plate(stone, f, K.whole(f, 55, 60.7)))
  for (let k = 0; k < 8; k++) {
    const a = (k - 0.5) * 45 * DEG, u = [Math.cos(a), Math.sin(a)], r = R3 / Math.cos(22.5 * DEG), q = R4 / Math.cos(22.5 * DEG), o = (d: number): XY => [u[0] * d, TY + u[1] * d]
    pier(stone, ...o(r), a, 0.42, [[0.85, Z2 - 0.1], [0.85, 46.2], [0.12, 47.9], [0, 47.9]]) // with a slab of slate on its slope
    if (hi) { const g = (d: number, h: number, z: number): V3 => [u[0] * d - u[1] * h, TY + u[1] * d + u[0] * h, z]; K.roofSlab(slate, [g(r + 0.98, -0.5, 46.12), g(r + 0.98, 0.5, 46.12), g(r - 0.05, 0.5, 48.52), g(r - 0.05, -0.5, 48.52)], 0.16) }
    pinnacle(red, ...o(r - 0.12), S(0.27, 0.32), 54.9, 60.0, { share: 0.36, rings: 1, hang: 0.7, turn: a })
    if (hi) beast(dark, ...o(r + 0.15), 53.7, 0.8, a)
    if (hi) pier(red, ...o(q), a, 0.28, [[0.14, 55.5], [0.14, 60.5], [0, 60.5]])
    const s = (R4 + 0.22) / Math.cos(22.5 * DEG); post(red, ...o(s), hi ? [[0.24, 60.6], [0.24, 62.15], [0.33, 62.2], [0.33, 62.35]] : [[0.3, 60.6], [0.26, 63.0], [0, 63.8]], a)
    if (hi) beast(dark, ...o(s + 0.05), 62.3, 1.5, a)
  }
  K.moulding(red, oct(R4), true, hi ? [[0, 60.2], [0.16, 60.3], [0.36, 60.6], [0.36, 60.85], [0, 60.85]] : [[0, 60.2], [0.36, 60.6], [0.36, 60.85], [0, 60.85]])
  K.roofSlab(lead, oct(R4 + 0.3).map(([x, y]): V3 => [x, y, 60.7]), 0.1)
  K.walls(oct(R4 + 0.26), true).forEach((f) => rail(red, f, S(0.2, 0), f.w - S(0.2, 0), 60.78, 62.05, 5, { arches: true, t: 0.18, ring: true }))
  if (hi) K.block(slate, -1.3, 0.4, TY - 0.6, TY + 1.8, 60.7, 63.4, 1.9, 'n'); post(stone, -1.0, TY - 1.2, hi ? [[0.07, 60.7], [0.05, 68], [0, 68.1]] : [[0.13, 60.7], [0, 69]])

  // ---- the great pinnacles on the corners of the gallery
  for (const [x, y] of plan(5.4, 5.3)) {
    if (!hi) { post(red, x, y, [[1.2, GAL], [1.0, 39], [0.55, 44], [0, 50.2]], 0, 4); continue }
    const e = 45 * DEG, ring = (r: number, h: number, a: number, z0: number, z1: number, share: number, rings: number) => { for (let i = 0; i < 4; i++) { const t = a + i * 90 * DEG; pinnacle(red, x + Math.cos(t) * r, y + Math.sin(t) * r, h, z0, z1, { share, rings, turn: t + e }) } }
    post(red, x, y, [[1.12, GAL], [1.12, 32.2], [1.0, 32.6], [1.0, 37.2], [0.85, 37.9], [0.85, 40.6], [0.7, 41.1], [0.62, 43.4], [0.72, 43.5], [0.72, 43.7], [0.5, 44.2], [0.13, 49.0], [0.4, 49.35], [0.14, 49.6], [0, 50.2]], 0, 8)
    ring(1.18, 0.26, 0, GAL, 41.2, 0.6, 1);
    K.walls(K.ngon(x, y, 1.0), true).forEach((f, k) => { if (k % 2) { const c = f.w / 2; gablet(red, f, c, 0.44, 36.4, 38.2, -0.3, 0.12) } })
    for (let i = 0; i < 5; i++) { const z = 44.9 + i * 0.82, r = 0.46 - i * 0.065; post(red, x, y, [[0.02, z - 0.12], [r + 0.16, z + 0.08], [0.02, z + 0.14]], i % 2 ? e : 0) }
  }

  // ==================================================================== the porch and the halls beside the tower
  const FY = -41.2, PX = 5.5, PT = 7.75
  {
    const f = wall(-PX, FY, PX, FY), c = PX, A = [-2.5, 2.5].map((e) => K.pointed(c + e, 3.95, 1.0, 4.0, 3.0, S(7, 3))), I = [-2.5, 2.5].map((e) => K.pointed(c + e, 3.5, 1.0, 4.0, 2.7, S(7, 3)))
    K.plate(stone, f, K.whole(f, 0, PT), A)
    A.forEach((a, i) => { K.reveal(stone, f, a, 0, I[i], -0.7); if (!hi) K.fill(dark, f, I[i], -0.7) })
    if (hi) { // the room behind: walls that look inwards, a floor and a ceiling
    const y0 = FY + 0.7, y1 = -36, X = 5, z0 = 1.0, zc = 7.2, b = wall(-X, y1, X, y1), i2 = wall(X, y0, -X, y0)
    const doors = [-2.5, 2.5].map((e) => { const o = K.pointed(X + e, 2.5, z0, 4.2, 1.7, S(5, 2)), d = K.rect(X + e - 0.85, X + e + 0.85, z0 + 0.02, 3.7); K.reveal(red, b, o, 0, o, -0.35); K.plate(stone, b, o, [K.sink(red, b, d, -0.35, 0.2, [], dark)], -0.35); return o })
    K.plate(stone, b, K.whole(b, z0, zc), doors)
    for (const [a, q] of [[[-X, y0], [-X, y1]], [[X, y1], [X, y0]]] as [XY, XY][]) K.plain(stone, wall(...a, ...q), z0, zc)
    K.plate(stone, i2, K.rect(0, 2 * X, z0 - 0.15, zc), I.map((k) => k.map(([s, z]): XY => [2 * X - (s - PX + X), Math.max(z, z0)]).reverse()).map((k) => k), 0)
    K.quad(stone, [-X, y0, zc], [-X, y1, zc], [X, y1, zc], [X, y0, zc]); K.quad(lead, [-X, y0, z0], [X, y0, z0], [X, y1, z0], [-X, y1, z0])
    }
    for (const e of [1, -1]) { const q = side(e, PX, FY, -35.35); K.plain(stone, q.f, 0, PT) }
    slab(lead, -PX, PX, FY, -35.35, PT + 0.05)
    // piers with figures under canopies, the grilles between them
    const fig = (x: number, y: number, a: number) => {
      if (!hi) return post(stone, x, y, [[0.6, 0], [0.4, 1.3], [0.46, 6.8], [0, 7.6]], a)
      post(dark, x, y, [[0.62, 0], [0.62, 1.0], [0.5, 1.2]], a); post(stone, x, y, [[0.36, 1.1], [0.3, 1.6], [0.3, 3.4], [0.52, 4.3], [0.52, 4.45]], a, 6)
      statue(stone, x, y, 4.4, 2.2, a); canopy(dark, x, y, 6.75, 0.44, 0.85, a)
    }
    const o = 0.3; for (const [x, y, a] of [[0, FY - o, 0], [-PX + 0.35, FY - o, 0], [PX - 0.35, FY - o, 0], ...(hi ? [[-PX - o, FY + 0.5, 0], [PX + o, FY + 0.5, 0]] : [])]) fig(x, y, a)
    if (hi) for (const e of [-2.5, 2.5]) {
      const L = c + e - 1.68, R = c + e + 1.68, d = -0.42; K.bar(dark, f, [L - 0.1, 3.72], [R + 0.1, 3.72], 0.1, d - 0.05, d + 0.05); K.bar(dark, f, [L - 0.1, 3.95], [R + 0.1, 3.95], 0.07, d - 0.04, d + 0.04)
      for (const z of [0.9, 1.75, 3.0]) K.bar(dark, f, [L, z], [c + e, z], 0.08, d - 0.04, d + 0.04)
      for (let i = 0; i <= 6; i++) K.bar(dark, f, [L + 0.08 + (i * 1.6) / 6, 0.85], [L + 0.08 + (i * 1.6) / 6, 3.75], 0.07, d - 0.035, d + 0.035)
    }
    if (hi) K.moulding(stone, [[-PX, FY], [PX, FY]], false, string(7.55, 0.14, 0.24))
  }
  const cor = (z: number, o = 0.25): [number, number][] => (hi ? [[0, z - 0.3], [o, z - 0.05], [o, z + 0.16], [0, z + 0.16]] : [[0, z - 0.3], [o, z + 0.05], [0, z + 0.16]])
  K.moulding(dark, [[-PX, -35.4], [-PX, FY], [PX, FY], [PX, -35.4]], false, cor(PT))
  { const F = K.walls([[-PX, -36.3], [-PX, FY], [PX, FY], [PX, -36.3]]); F.forEach((f, i) => rail(dark, f, i === 2 ? 0.04 : 0, i ? f.w : f.w - 0.04, PT + 0.1, 8.7, i === 1 ? 13 : 5, { d: 0.12, t: 0.22 })) }
  // the two bay turrets over it and the row of windows between them
  for (const e of [-1, 1]) {
    const l = K.ngon(e * 3.85, -35.55, 1.55), F = K.walls(l, true)
    ;[4, 5, 6, 7, 0].forEach((k) => {
      const f = F[k], c = f.w / 2, h: Contour[] = []; if (hi && k > 0 && k !== 4) h.push(win(P, f, 0, { c, w: 0.42, z0: 10.4, zs: 11.35, rise: 0.4, splay: 0.08, depth: 0.16, seg: 3 }))
      K.plate(stone, f, K.whole(f, 7.8, S(12, 13.2)), h); if (hi) K.plate(red, f, K.whole(f, 12.0, 13.2), hi ? [K.sink(red, f, K.pointed(f.w / 2, 0.8, 12.15, 12.7, 0.32, 1), 0, 0.1)] : [])
      if (hi) { const [x, y] = at(f, 0, 0.04); K.column(red, x, y, 8.1, 12.05, 0.09, 5) }
    })
    if (hi) K.moulding(dark, l, true, cor(13.25, 0.16)); K.coneRoof(dark, hi ? poly2(K.ngon(e * 3.85, -35.55, 1.6), 13.43) : poly2(K.ngon(e * 3.85, -35.55, 1.65), 13.2), [e * 3.85, -35.5, 14.1], { closed: true })
  }
  function poly2(l: XY[], z: number): V3[] { return l.map(([x, y]) => [x, y, z]) }
  {
    const f = wall(-2.4, -35.85, 2.4, -35.85), H = Array.from({ length: 5 }, (_, i) => win(P, f, 0, { c: 2.4 + (i - 2) * 0.76, w: 0.58, z0: 9.9, zs: 11.7, rise: 0.5, splay: 0.05, depth: 0.14, seg: S(3, 2) }))
    K.plate(red, f, K.whole(f, 7.8, 13.3), hi ? [...H, ...Array.from({ length: 5 }, (_, i) => K.sink(red, f, K.pointed(2.4 + (i - 2) * 0.76, 0.56, 12.45, 12.85, 0.26, 1), 0, 0.1))] : H)
    K.moulding(dark, [[-2.4, -35.85], [2.4, -35.85]], false, cor(13.35, 0.16)); K.roofSlab(dark, [[-2.4, -35.9, 13.5], [2.4, -35.9, 13.5], [2.4, -35.3, 13.75], [-2.4, -35.3, 13.75]], 0.2)
  }
  // ---- the halls left and right of the tower, each with an eight-sided bay
  for (const e of [-1, 1]) {
    const X = 12.5, Y0 = -36, Y1 = -21.4, cy = e < 0 ? -28.85 : -29.75, r = 2.3, ZH = 8
    const south = across(e, true, HX - 0.1, X, Y0), sc = south.s(8.75), a = K.pointed(sc, 2.7, 1.15, 3.6, 3.15, S(7, 3)), b = K.pointed(sc, 2.2, 1.15, 3.6, 2.8, S(7, 3))
    K.reveal(stone, south.f, a, 0, b, -0.5); if (hi) K.reveal(stone, south.f, b, -0.5, b, -1.7); K.fill(dark, south.f, K.rect(sc - 1.15, sc + 1.15, 0, 6.6), S(-1.7, -0.5))
    if (hi) { K.bar(stone, south.f, [sc - 1.1, 3.9], [sc + 1.1, 3.9], 0.22, -1.7, -1.5, 'e'); K.bar(red, south.f, [sc + 0.07, 0.6], [sc + 0.07, 3.9], 0.14, -1.7, -1.55, 'e') }
    K.plate(stone, south.f, K.whole(south.f, 0, ZH), [a]); { const q = side(-e, 0.1 - HX, Y0, -35.3); K.plain(stone, q.f, 0, ZH) } // and its return towards the porch
    const w = side(e, X, Y0, Y1), one = (y: number) => win(P, w.f, 0, { c: w.s(y), w: 1.15, z0: 3.4, zs: 5.5, rise: 0.95, n: 2, splay: 0.15 })
    K.plate(stone, w.f, K.whole(w.f, 0, ZH), hi ? [one(-24.6), one(-34)] : [])
    const l = K.ngon(e * 12.45, cy, r), F = K.walls(l, true); (e > 0 ? [6, 7, 0, 1, 2] : [2, 3, 4, 5, 6]).forEach((k) => {
      const f = F[k]; K.plate(stone, f, K.whole(f, 0, ZH), k % 4 === 2 ? [] : [win(P, f, 0, { c: f.w / 2, w: 1.1, z0: 3.4, zs: 5.5, rise: 0.9, n: 2, splay: 0.12 })])
      if (k % 4 !== 2) for (const s of k === (e > 0 ? 7 : 3) ? [0, f.w] : [f.w]) { const [x, y] = at(f, s, 0); if (hi) { K.column(red, x, y, 2.9, 7.3, 0.15, 8); post(red, x, y, [[0.02, 2.65], [0.2, 2.92]], 0, 6) }; }
    })
    const line: XY[] = flip(e, [[HX, Y0], [X, Y0], [X, cy - r - 0.02], [12.45 + 0.953, cy - r], [12.45 + r, cy - 0.953], [12.45 + r, cy + 0.953], [12.45 + 0.953, cy + r], [X, cy + r + 0.02], [X, Y1]])
    for (const l2 of [e > 0 ? [[8.75 + 1.4, Y0], ...line.slice(1)] : [...line.slice(0, -1), [-8.75 - 1.4, Y0]]] as XY[][]) { K.moulding(dark, l2, false, plinth(0.14, 1.15)); if (hi) K.moulding(dark, l2, false, string(3.0, 0.16, 0.26)) }
    K.moulding(dark, line, false, cor(ZH, 0.22))
    K.walls(line).forEach((f, i, a) => { if (f.w > 0.7) rail(dark, f, S(0.02, -0.04), f.w - S(0.02, -0.04), ZH + 0.1, 8.95, Math.max(1, Math.round(f.w / 1.05)), { d: 0.1, t: 0.18, ring: i > 0 && i < a.length - 1 }) })
    slab(lead, e > 0 ? HX - 0.17 : -0.04 - X, e > 0 ? X + 0.04 : 0.17 - HX, Y0 - 0.04, Y1 + 0.1, ZH + 0.07, 0.07); K.roofSlab(lead, K.ngon(e * 12.45, cy, r + 0.04).map(([x, y]): V3 => [x, y, ZH + 0.07]), 0.07)
    for (const y of [Y0 + 0.5]) { const q = side(e, X, y - 0.5, y + 0.5); buttress(stone, q.f, 0, 1, [[0.75, 0], [0.75, 5.8], [0, 7]]) }
  }

  // ==================================================================== the nave
  const NX = 13.85, Y0 = -21.4, Y1 = 5.4, EV = 23, RG = 35.2, bays = [-17.97, -11.42, -4.87, 1.65], lines = [-20.88, -14.7, -8.15, -1.6]
  const eave = (z: number): [number, number][] => (hi ? [[0, z - 0.45], [0.32, z - 0.12], [0.32, z + 0.1], [0, z + 0.1]] : [[0, z - 0.45], [0.32, z + 0.05], [0.24, z + 0.1]])
  const corbels = (f: Facet, a: number, b: number, z: number) => { if (!hi) return; const n = Math.max(1, Math.round((b - a) / 1.9)); for (let i = 0; i < n; i++) { const s = a + ((b - a) * (i + 0.5)) / n; K.bar(stone, f, [s - 0.12, z], [s + 0.12, z], 0.31, 0, 0.16, 't') } }
  const post2 = (x: number, y: number, a = 0) => { if (!hi) return post(dark, x, y, [...(a ? [[0.05, 22.6] as XY] : []), [0.42, 23], [0, 26.6]], a); post(stone, x, y, [[0.3, 22.9], [0.3, 24.45], [0.02, 24.9]], a); post(dark, x, y, [[0.24, 24.35], [0.24, 24.7], [0.12, 25.75], [0.24, 26.0], [0, 26.4]], a) }
  const spout = (x: number, y: number, a: number) => { if (hi) { const f = wall(x, y, x + Math.cos(a), y + Math.sin(a)); pierced(dark, f, [[-0.1, 22.3], [0.95, 22.55], [1.2, 22.75], [0.95, 22.95], [-0.1, 22.75]], [], -0.2, 0.2) } }
  for (const e of [-1, 1]) {
    const w = side(e, NX, Y0, Y1)
    K.plate(stone, w.f, K.whole(w.f, 0, EV), bays.map((y) => win(P, w.f, 0, { c: w.s(y), w: 2.6, z0: 9.7, zs: 18, rise: 2.65, n: 3, splay: 0.35 })))
    const ends: XY[] = e > 0 ? [[NX, Y0], [NX, Y1 - 0.4]] : [[-NX, Y1 - 0.4], [-NX, Y0]]
    K.moulding(stone, ends, false, eave(EV)); corbels(w.f, 0.3, w.f.w - 0.8, 22.25)
    if (e < 0) { K.moulding(dark, ends, false, plinth(0.16, 1.75)); if (hi) K.moulding(stone, ends, false, string(9.0, 0.2, 0.4)) }
    lines.forEach((y, i) => {
      buttress(stone, w.f, w.s(y) - 0.45, w.s(y) + 0.45, hi ? [[0.78, 0], [0.78, 8.8], [0.3, 9.8], [0.3, 21.6], [0, 22.2]] : [[0.78, 0], [0.78, 8.8], [0.3, 9.8], [0.3, 21.6], [0, 22.2]])
      post2(e * (NX + 0.2), y); spout(e * NX, y, e > 0 ? 0 : Math.PI); const b = i < 3 ? lines[i + 1] : Y1 - 0.35, s0 = w.s(y + 0.24), s1 = w.s(b - (i < 3 ? 0.24 : 0)); rail(dark, w.f, Math.min(s0, s1), Math.max(s0, s1), EV + 0.08, 24.2, 5, { d: 0.25, t: 0.18, })
    })
    // the south ends of the aisles, over the halls
    const s = across(e, true, HX - 0.1, NX, Y0); K.plate(stone, s.f, K.whole(s.f, 0, EV), [win(P, s.f, 0, { c: s.s(10), w: 1.9, z0: 9.9, zs: 17.8, rise: 1.9, n: 2, splay: 0.25 })])
    const cn = at(s.f, s.s(HX + 0.1), 0), cm = at(s.f, s.s(NX), 0); K.moulding(stone, e > 0 ? [cn, cm] : [cm, cn], false, eave(EV)); corbels(s.f, 0.4, s.f.w - 0.3, 22.25)
    const r0 = s.s(HX + 0.15), r1 = s.s(NX - 0.1); rail(dark, s.f, Math.min(r0, r1), Math.max(r0, r1), EV + 0.08, 24.2, 5, { d: 0.25, t: 0.18 })
    buttress(stone, s.f, s.s(12.75) - 0.5, s.s(12.75) + 0.5, [[0.9, 7.6], [0.9, 15.6], [0.25, 16.6], [0.25, 21.6], [0, 22.2]]); if (hi) gablet(stone, s.f, s.s(12.75), 0.55, 15.3, 17.6, 0, 0.95)
    post2(e * 12.2, Y0 - 0.2)
    // four hipped roofs across the aisle, each with a hatch at its foot
    for (const y of bays) {
      const z = EV + 0.15, h = 3.05, x0 = 3.4, xe = 13.25, xr = 11.15, t = 28.2, q = (x: number, yy: number, zz: number): V3 => [e * x, y + e * yy, zz]
      K.quad(slate, q(x0, -h, z), q(xe, -h, z), q(xr, 0, t), q(x0, 0, t)); K.quad(slate, q(xe, h, z), q(x0, h, z), q(x0, 0, t), q(xr, 0, t)); K.tri(slate, q(xe, -h, z), q(xe, h, z), q(xr, 0, t))
      if (hi) post(lead, e * xr, y, [[0.08, t - 0.2], [0.05, t + 0.35], [0.16, t + 0.5], [0, t + 0.85]])
      const a = e * 11.6, b = e * 13.35; if (hi) K.block(slate, Math.min(a, b), Math.max(a, b), y - 0.75, y + 0.75, z, 25.0); if (hi) slab(slate, Math.min(a, b) - 0.12, Math.max(a, b) + 0.12, y - 0.95, y + 0.95, 25.2, 0.2)
    }
  }
  slab(lead, -0.1 - NX, NX + 0.1, Y0 - 0.1, Y1 + 0.2, EV + 0.02, 0.1)

  // ==================================================================== the choir
  const U: XY[] = [[7.4, 17.8], [7.4, 30.1], [6.05, 34.35], [2.3, 36.95], [-2.3, 36.95], [-6.05, 34.35], [-7.4, 30.1], [-7.4, 17.8]], L: XY[] = [[8.5, 27.4], [8.4, 30.2], [6.75, 34.95], [2.6, 37.9], [-2.6, 37.9], [-6.75, 34.95], [-8.4, 30.2], [-8.5, 27.4]]
  {
    const F = K.walls(U), D = K.walls(L)
    F.forEach((f, i) => {
      const long = i === 0 || i === 6, y = (v: number) => (i ? 30.1 - v : v - 17.8)
      K.plate(stone, f, K.whole(f, 5, EV), long ? [21.3, 26.6].map((v) => win(P, f, 0, { c: y(v), w: 2.1, z0: 12.6, zs: 19, rise: 1.95, n: 2, splay: 0.3 })) : [win(P, f, 0, { c: f.w / 2, w: 2.1, z0: 10.9, zs: 19, rise: 1.95, n: 2, splay: 0.3 })])
      corbels(f, 0.6, f.w - 0.6, 22.25)
      if (long) { const m = y(24), s0 = i ? 0.3 : 0.9, s1 = i ? f.w - 0.9 : f.w - 0.3; rail(dark, f, s0, m - 0.24, EV + 0.08, 24.2, 5, { d: 0.25, t: 0.18 }); rail(dark, f, m + 0.24, s1, EV + 0.08, 24.2, 5, { d: 0.25, t: 0.18 }); post2(...at(f, m, 0.2)); buttress(stone, f, m - 0.45, m + 0.45, [[0.7, 9], [0.7, 17.4], [0.25, 18.6], [0.25, 21.8], [0, 22.3]]) }
      else rail(dark, f, 0.35, f.w - 0.35, EV + 0.08, 24.2, 5, { d: 0.25, t: 0.18 })
    })
    K.moulding(stone, [[7.4, 18.35], ...U.slice(1, 7), [-7.4, 18.35]], false, eave(EV)); K.roofSlab(lead, poly2([[7.5, 18.3], [7.5, 30.12], [6.12, 34.42], [2.34, 37.05], [-2.34, 37.05], [-6.12, 34.42], [-7.5, 30.12], [-7.5, 18.3]], EV + 0.02), 0.1)
    D.forEach((f, i) => {
      const mid = i > 0 && i < 6, c = f.w / 2, H: Contour[] = []
      if (hi && mid) { // a blind lancet, and a round-headed cellar light in a dark frame
        const o = K.pointed(c, 0.95, 4.3, 5.9, 0.75, 4), n = K.arch(c, 1.0, 0.75, 1.0, 6); K.reveal(stone, f, o, 0, o, -0.18); K.plate(stone, f, o, [], -0.18); H.push(o); K.bar(dark, f, [c - 0.7, 4.0], [c + 0.7, 4.0], 0.2, 0, 0.12)
        K.reveal(dark, f, n, 0.16, n, -0.3); K.fill(dark, f, n, -0.3); K.plate(dark, f, K.whole(f, 0, 1.55, 0.16), [n], 0.16); const a = f.l(0.16), b = f.r(0.16); K.quad(dark, f.at(a, 1.55, 0.16), f.at(b, 1.55, 0.16), f.at(f.r(0), 1.75, 0), f.at(f.l(0), 1.75, 0))
      } else { const a = f.l(0.16), b = f.r(0.16); K.plate(dark, f, K.whole(f, 0, 1.55, 0.16), [], 0.16); K.quad(dark, f.at(a, 1.55, 0.16), f.at(b, 1.55, 0.16), f.at(f.r(0), 1.75, 0), f.at(f.l(0), 1.75, 0)) }
      K.plate(stone, f, K.whole(f, S(1.5, 1.5), 9), H)
    })
    K.moulding(stone, L, false, hi ? [[0, 8.6], [0.18, 8.7], [0.18, 8.95], [0, 9.05]] : [[0, 8.6], [0.18, 8.9], [0, 9.05]])
    const up = [[7.4, 27.4], ...U.slice(1, 7), [-7.4, 27.4]] as XY[]; strip(stone, poly2(L, 9.0), poly2(up, 10.4))
    for (let i = 1; i < 7; i++) {
      const [x, y] = U[i], [lx, ly] = L[i], a = Math.atan2(F[i - 1].n(0)[1] + F[i].n(0)[1], F[i - 1].n(0)[0] + F[i].n(0)[0]), o = Math.hypot(lx - x, ly - y)
      pier(stone, x, y, a, 0.52, hi ? [[o + 0.72, 0], [o + 0.72, 8.6], [o + 0.82, 8.7], [o + 0.82, 8.9], [1.15, 10.4], [1.15, 17.2], [1.24, 17.3], [1.24, 17.45], [0.42, 18.9], [0.42, 23.1], [0, 23.1]] : [[o + 0.72, 0], [o + 0.72, 8.8], [1.1, 10.4], [1.0, 17.3], [0.05, 19.5]])
      if (hi) { const q = wall(x + Math.cos(a) * 1.15 + Math.sin(a) * 0.52, y + Math.sin(a) * 1.15 - Math.cos(a) * 0.52, x + Math.cos(a) * 1.15 - Math.sin(a) * 0.52, y + Math.sin(a) * 1.15 + Math.cos(a) * 0.52); gablet(stone, q, 0.52, 0.6, 10.2, 12.2, -0.4, 0.14) }
      post2(x + Math.cos(a) * 0.2, y + Math.sin(a) * 0.2, a); spout(x + Math.cos(a) * 0.2, y + Math.sin(a) * 0.2, a)
    }
  }
  { // ---- the roof: one ridge from the tower to the apse
    const z = EV + 0.15, E: XY[] = [[7.1, -22.7], [7.1, 30], [5.8, 34.1], [2.2, 36.6], [-2.2, 36.6], [-5.8, 34.1], [-7.1, 30], [-7.1, -22.7]], e = poly2(E, z), A: V3 = [0, -22.7, RG], B: V3 = [0, 30.3, RG]
    K.quad(slate, e[0], e[1], B, A); for (let i = 1; i < 6; i++) K.tri(slate, e[i], e[i + 1], B); K.quad(slate, e[6], e[7], A, B)
    if (hi) K.ball(lead, 0, 30.3, RG, 36.1, 0.24, 6); else post(lead, 0, 30.3, [[0.22, RG - 0.3], [0.22, 36], [0, 36.4]]); K.finialCross(dark, 0, 30.3, 36.1, 2.2, 1.5, S(0.11, 0.18), 'x')
    const vent = (x: number, y: number, q: number, h: number) => { const f = side(x > 0 ? 1 : -1, Math.abs(x), y - q, y + q); pierced(slate, f.f, [[0, 0], [2 * q, 0], [q, h]].map(([s, v]): XY => [s, v + RG - (Math.abs(x) * (RG - z)) / 7.1 - 0.1]), [], -1.0, 0) }
    if (hi) for (const s of [-1, 1]) for (const y of [-17.9, -11.4, -4.9, 1.7, 22, 27]) vent(s * 3.2, y, 0.45, 1.25)
    if (hi) for (const [x, y] of [[4.0, 35.0], [-4.0, 35.0], [0, 36.1], [6.3, 31.9], [-6.3, 31.9], [6.7, 26], [-6.7, 26]]) post(slate, x, y, hi ? [[0.55, z], [0.55, 24.7], [0.72, 24.75], [0, 27.3]] : [[0.62, 24.1], [0, 27.3]])
  }

  // ==================================================================== the transept
  const TX = 17.55, TC = 11.85, TA = 5.4, TB = 18.3
  { // its roof and side walls
    const z = EV + 0.15, x = TX - 0.35, a: V3 = [-x, TC, RG], b: V3 = [x, TC, RG]
    K.quad(slate, [-x, TA + 0.3, z], [x, TA + 0.3, z], b, a); K.quad(slate, [x, TB - 0.3, z], [-x, TB - 0.3, z], a, b); slab(lead, -TX + 0.1, TX - 0.1, TA - 0.1, TB + 0.1, EV + 0.02, 0.1)
    for (const e of [-1, 1]) {
      const n = across(e, false, 7.3, TX, TB), s = across(e, true, NX - 0.2, TX, TA), c = n.s(12.4), o = K.roundel(c, 16.3, 1.5, S(12, 6)), i = K.roundel(c, 16.3, 1.3, S(12, 6))
      if (!hi) K.fill(glass, n.f, i, 0); else tracery(P, n.f, 0, o, i, hi ? [K.roundel(c, 16.3, 0.4, 8), ...Array.from({ length: 6 }, (_, k) => K.roundel(c + Math.cos(k * 60 * DEG) * 0.82, 16.3 + Math.sin(k * 60 * DEG) * 0.82, 0.32, 6))] : [], S(0.35, 0.25), 0.14)
      K.plate(stone, n.f, K.whole(n.f, 0, EV), [S(1, 0) ? o : i]); K.plate(stone, s.f, K.whole(s.f, 0, EV))
      const lim = (f: typeof n, x0: number, x1: number, y: number): XY[] => { const p: XY = [e * x0, y], q: XY = [e * x1, y]; return (f === n) === (e > 0) ? [q, p] : [p, q] }
      K.moulding(stone, lim(n, 7.36, TX - 0.8, TB), false, eave(EV)); K.moulding(stone, lim(s, NX + 0.05, TX - 0.8, TA), false, eave(EV)); corbels(n.f, 1, n.f.w - 0.6, 22.25)
      const r = [n.s(S(8, 7.45)), n.s(16.6)].sort((p, q) => p - q); rail(dark, n.f, r[0], r[1], EV + 0.08, 24.2, 8, { d: 0.25, t: 0.18 })
      const t = [s.s(NX + S(0.5, 0.1)), s.s(16.6)].sort((p, q) => p - q); rail(dark, s.f, t[0], t[1], EV + 0.08, 24.2, 2, { d: 0.25, t: 0.18 })
    }
  }
  for (const e of [-1, 1]) { // ---- the two gables
    const { f, s } = side(e, TX, TA, TB), c = s(TC), w = 5.9, z0 = 11.05, zs = 17.7, ri = 4.1, AP = 36.2, ZK = 24.7
    const O = K.pointed(c, 6.8, z0 - 0.3, zs, 4.85, S(8, 4)), I = K.pointed(c, w, z0, zs, ri, S(8, 4)), H: Contour[] = []
    if (hi) {
      const b = 0.14, lw = (w - 7 * b) / 6; for (let i = 0; i < 6; i++) { const x = c + (i - 2.5) * (lw + b), m = i === 2 || i === 3; H.push(K.pointed(x, lw, z0 + 0.1, m ? 16.9 : 16.3, 0.55, 3)) }
      H.push(K.roundel(c - 1.55, 18.6, 0.97, 20, 5), K.roundel(c + 1.55, 18.6, 0.97, 20, 5), K.roundel(c, 20.12, 0.97, 20, 5), K.roundel(c, 18.4, 0.45, 9, 3))
    }
    if (!hi) { for (const x of [-1.9, 0, 1.9]) H.push(K.pointed(c + x, 1.55, z0 + 0.2, x ? 16 : 16.8, 0.7, 1)); H.push(K.roundel(c - 1.55, 18.6, 0.95, 6), K.roundel(c + 1.55, 18.6, 0.95, 6), K.roundel(c, 20.12, 0.95, 6)) }
    tracery(P, f, 0, O, I, H, S(0.6, 0.4), S(0.16, 0.08))
    const sm = [-1.32, 1.32].map((x) => win(P, f, 0, { c: c + x, w: 0.85, z0: 25.3, zs: 27.7, rise: 0.75, n: S(2, 1), splay: 0.16, depth: 0.25 }))
    K.plate(stone, f, [[0, 0], [f.w, 0], [f.w, ZK], [c, AP], [0, ZK]], [O, ...sm, K.rect(c - 3, c + 3, 1.2, 9.6)])
    // the gable stands free of the roof
    for (const k of [-1, 1]) { const h = f.w / 2, d = -0.5, a = [c + k * h, ZK] as XY, t = [c, AP] as XY, q: V3[] = [f.at(a[0], EV, d), f.at(c, EV, d), f.at(...t, d), f.at(...a, d)]; if (k > 0) K.quad(stone, q[0], q[1], q[2], q[3]); else K.quad(stone, q[1], q[0], q[3], q[2]) }
    coping(red, f, c, f.w / 2 + 0.12, ZK + 0.2, AP + 0.5, 0.34, -0.56, 0.2, 9, 0.5)
    for (const k of [0, f.w]) { pierced(red, f, K.rect(k - (k ? 0.75 : 0.25), k + (k ? 0.25 : 0.75), 22.78, 24.85), [], -0.9, 0.26); if (hi) pierced(dark, f, K.rect(k - (k ? 0.85 : 0.35), k + (k ? 0.35 : 0.85), 24.83, 25), [], -1, 0.36) }
    { const [x, y] = at(f, c, -0.18); flower(red, x, y, AP + 0.1, 2.9, 0.56) }
    // saint under a canopy, stepped sill
    { const [x, y] = at(f, c, 0.26); if (hi) { post(red, x, y, [[0.03, 24.2], [0.24, 24.6], [0.15, 24.8], [0.15, 26.1], [0.4, 26.6], [0.4, 26.85]], 0, 6); statue(stone, x, y, 26.8, 2.2); canopy(red, x, y, 29.3, 0.48, 1.7) } else post(red, x, y, [[0.05, 24.3], [0.34, 28.6], [0, 30.9]]) }
    if (hi) K.bar(dark, f, [c - 1.95, 24.75], [c + 1.95, 24.75], 0.2, 0, 0.16); if (hi) for (const k of [-1, 1]) { K.bar(dark, f, [c + k * 1.86 - 0.09, 24.05], [c + k * 1.86 + 0.09, 24.05], 0.75, 0, 0.16); const a = c + k * 1.8, b = c + k * 2.65; K.bar(dark, f, [Math.min(a, b), 23.9], [Math.max(a, b), 23.9], 0.18, 0, 0.16) }
    // buttresses at the corners
    for (const m of [s(5.88), s(17.85)]) { buttress(stone, f, m - 0.45, m + 0.45, hi ? [[1.7, 0], [1.7, 8.7], [1.8, 8.8], [1.8, 9], [1.15, 10.3], [1.15, 17], [1.25, 17.1], [1.25, 17.3], [0.85, 18.3], [0.85, 21.2], [0, 22.3]] : [[1.7, 0], [1.7, 8.9], [1.05, 10.2], [1.05, 20.8], [0, 22.3]]); if (hi) { gablet(stone, f, m, 0.55, 21, 22.4, 0, 0.95); gablet(stone, f, m, 0.55, 10.1, 12.1, 0.7, 1.28) } }
    // ---- the portal
    const d = 0.55, A = K.pointed(c, 5.4, 1.67, 6.2, 3.2, S(8, 4)), B2 = K.pointed(c, 4.5, 1.67, 6.2, 2.7, S(8, 4)), e1 = c - 3.7, e2 = c + 3.7
    K.plate(red, f, K.rect(e1, e2, 1.5, 9.85), [A], d); K.reveal(red, f, A, d, B2, -0.5); K.reveal(red, f, K.rect(e1, e2, 1.5, 9.85), 0, K.rect(e1, e2, 1.5, 9.85), d)
    const doors = [-1.08, 1.08].map((x) => { const r = K.rect(c + x - 0.93, c + x + 0.93, 1.74, 5.3); if (hi) K.sink(red, f, r, -0.5, 0.25, [], dark); else K.fill(dark, f, r, -0.5); return r }), ty = hi ? [-0.95, 0.95].map((x) => win(P, f, -0.5, { c: c + x, w: 1.0, z0: 5.95, zs: 6.75, rise: 0.75, n: 2, splay: 0.08, depth: 0.14 })) : [K.sink(red, f, K.pointed(c, 2.8, 6, 6.6, 1.5, 3), -0.5, 0.15, [], glass)]
    K.plate(stone, f, B2, [...doors, ...ty], -0.5); if (hi) { K.bar(red, f, [c - 2.2, 5.42], [c + 2.2, 5.42], 0.3, -0.5, -0.36, 'e'); for (const x of [-1.08, 1.08]) { K.bar(dark, f, [c + x + 0.04, 1.7], [c + x + 0.04, 5.25], 0.08, -0.76, -0.66, 'e'); for (const z of [2.3, 3.2, 4.1, 4.9]) K.bar(dark, f, [c + x - 0.9, z], [c + x + 0.9, z], 0.09, -0.76, -0.67, 'e') } }
    pierced(dark, f, K.rect(e1 - 0.12, e2 + 0.12, 0, 1.6), [], 0, d + 0.4); for (let i = 0; i < S(3, 1); i++) pierced(dark, f, K.rect(c - 3.0, c + 3.0, 0, 1.4 - i * S(0.2, 0.3)), [], 0, d + 0.75 + i * 0.35)
    for (const k of [-1, 1]) for (const m of S(2, 1) === 2 ? [3.05, 3.5] : [3.3]) {
      const [x, y] = at(f, c + k * m, d + (m === 3.5 ? 0.1 : 0.2)); if (!hi) continue; post(red, x, y, [[0.24, 1.5], [0.15, 1.9], [0.15, 5.1], [0.27, 5.6]], 0, 6); statue(stone, x, y, 5.55, 1.75); canopy(dark, x, y, 7.45, 0.3, 0.95)
    }
    if (hi) K.moulding(dark, [at(f, e1, 0), at(f, e1, d), at(f, e2, d), at(f, e2, 0)], false, cor(9.75, 0.16)); K.roofSlab(lead, [f.at(e1 + 0.07, 9.95, 0), f.at(e1 + 0.07, 9.95, d - 0.07), f.at(e2 - 0.07, 9.95, d - 0.07), f.at(e2 - 0.07, 9.95, 0)], 0.15)
    rail(stone, f, e1 + S(0.36, 0.3), e2 - S(0.36, 0.3), 9.85, 10.95, 6, { d: d + 0.1, t: 0.18 }); if (hi) for (const k of [e1 + 0.07, e2 - 0.07]) pinnacle(red, ...at(f, k, d - 0.12), S(0.16, 0.22), 9.8, 13.2, { share: 0.35, rings: 2 })
    // plinth beside it
    for (const [a, b] of [[0, e1], [e2, f.w]]) K.bar(dark, f, [a, 0], [b, 0], 1.75, 0, 0.16, 'e')
  }

  // ==================================================================== the chapels in the corners of the choir
  for (const e of [-1, 1]) {
    const q = e > 0 ? -0.65 : 0, cx = 13.85, cy = 25.75 + q, r = 3.05, ZC = 9.8, k = r * Math.tan(22.5 * DEG)
    const l: XY[] = [[16.4, TB - 0.3], [16.4, cy - r + 0.1], [cx + r, cy - k], [cx + r, cy + k], [cx + k, cy + r], [cx - k, cy + r], [cx - k - 1.0, cy + r - 0.65], [7.2, cy + r - 0.65]], line = flip(e, l), F = K.walls(line)
    F.forEach((f, i) => {
      const j = e > 0 ? i : F.length - 1 - i, two = j === 0
      const W = j <= 4 && f.w > 1.6 ? (two ? [e > 0 ? 2.4 : f.w - 2.4] : [f.w / 2]).map((c) => win(P, f, 0, { c, w: 1.2, z0: 4.1, zs: 7.6, rise: 1.15, splay: 0.22 })) : []
      K.plate(stone, f, K.whole(f, 0, ZC), W)
      if (f.w > 0.8) rail(stone, f, S(0.05, -0.05), f.w - S(0.05, -0.05), ZC + 0.1, 10.9, Math.max(1, Math.round(f.w / 0.95)), { d: 0.12, t: 0.16, arches: true, ring: true })
    })
    K.moulding(dark, line, false, plinth(0.16, 1.75)); if (hi) K.moulding(dark, line, false, string(3.6, 0.18, 0.3)); K.moulding(stone, line, false, cor(ZC, 0.2))
    K.roofSlab(lead, poly2(line, ZC + 0.06), 0.25)
    { const a = e * 7.3, b = e * 16.2, z = [10.0, 11.6], Y = [TB, cy + r - 0.8]; const t: V3[] = [[a, Y[0], z[1]], [b, Y[0], 10.6], [b, Y[1], z[0]], [a, Y[1], 10.9]]; K.roofSlab(lead, e > 0 ? t : t.slice().reverse(), 0.6) }
    K.spire(slate, K.ngon(e * cx, cy, 2.45), 10.25, [e * cx, cy, 15.7], { over: 0.1 }); if (hi) post(lead, e * cx, cy, [[0.1, 15.5], [0.14, 16.1], [0, 16.4]])
    for (const [i, a] of (hi ? [[2, -22.5], [3, 22.5], [4, 67.5], [5, 112.5]] : [[3, 22.5]]) as [number, number][]) { const [x, y] = l[i], t = (e > 0 ? a : 180 - a) * DEG; pier(stone, e * x, y, t, 0.32, hi ? [[0.8, 0], [0.8, 6.6], [0.2, 7.9], [0.2, 9.3], [0, 9.5]] : [[0.8, 0], [0.8, 6.6], [0, 8.4]]) }
  }

  // ==================================================================== the low annexe on the east side
  {
    const l: XY[] = [[NX, Y0 + 0.1], [18.9, Y0 + 0.1], [18.9, -19.75], [20.7, -17.85], [20.7, 1.45], [18.9, 3.45], [18.9, TA + 0.1]], F = K.walls(l), Z = 7.9
    F.forEach((f, i) => {
      const lan = (c: number, w = 0.95) => win(P, f, 0, { c, w, z0: 3.35, zs: 5.6, rise: 0.95, n: 2, splay: 0.18 }), y = (v: number) => v + 17.85
      const W = i === 3 ? [-16.2, -13, -9.75, -6.5, -3.2, 0.1].map((v) => lan(y(v))) : i === 2 ? [lan(f.w / 2, 0.8)] : [], c = f.w / 2
      if (i === 4 && !hi) { const o = K.pointed(c, 1.35, 1.25, 4.0, 1.15, 1); K.fill(dark, f, o, 0); W.push(o) } else if (i === 4) { const o = K.pointed(c, 1.35, 1.25, 4.0, 1.15, S(5, 2)), d = K.rect(c - 0.5, c + 0.5, 1.3, 3.7); K.reveal(red, f, o, 0, o, -0.25); K.plate(stone, f, o, [K.sink(red, f, d, -0.25, 0.18, [], dark), ...(hi ? [K.sink(red, f, K.pointed(c, 0.8, 3.95, 4.05, 0.7, 3), -0.25, 0.12, [], glass)] : [])], -0.25); W.push(o); coping(stone, f, c, 1.05, 4.1, 6.1, 0.2, 0, 0.22, 3, 0.22); const [x, y1] = at(f, c, 0.11); flower(stone, x, y1, 6.0, 0.95, 0.24); pierced(dark, f, K.rect(c - 0.85, c + 0.85, 0, 1.25), [], 0, 0.9) }
      if (i === 5 && hi) for (const z of [3.2, 6.0]) { const r = K.rect(c - 0.14, c + 0.14, z, z + 1.1); W.push(K.sink(stone, f, r, 0, 0.25, [], dark)) }
      K.plate(stone, f, K.whole(f, 0, Z), W); if (hi && i !== 4) { const n = Math.max(1, Math.round(f.w / 1.1)); for (let k = 0; k < n; k++) K.bar(stone, f, [f.w * ((k + 0.5) / n) - 0.1, 7.1], [f.w * ((k + 0.5) / n) + 0.1, 7.1], 0.6, 0, 0.11, 't') }
      rail(stone, f, S(0.03, -0.05), f.w - S(0.03, -0.05), Z + 0.1, 9.05, Math.max(1, Math.round(f.w / 0.85)), { d: 0.12, t: 0.18, ring: i > 0 && i < 5 })
    })
    K.moulding(dark, l, false, plinth(0.14, 1.2)); if (hi) K.moulding(dark, l, false, string(2.9, 0.16, 0.26)); K.moulding(stone, l, false, cor(Z, 0.2)); K.roofSlab(lead, poly2([[NX - 0.1, Y0 + 0.17], [18.83, Y0 + 0.17], [18.83, -19.72], [20.63, -17.82], [20.63, 1.42], [18.83, 3.42], [18.83, TA + 0.1], [NX - 0.1, TA + 0.1]], Z + 0.1), 0.25)
    if (hi) for (const y of [-14.6, -7.98, -1.55]) buttress(stone, F[3], y + 17.85 - 0.36, y + 17.85 + 0.36, hi ? [[1.05, 0], [1.05, 2.8], [0.85, 3.0], [0.85, 5.6], [0.2, 6.3], [0.2, 7.2], [0, 7.4]] : [[0.9, 0], [0.9, 5.6], [0, 6.6]])
    if (hi) for (const [i, a] of [[2, -67], [3, -22], [4, 22]] as [number, number][]) pier(stone, ...l[i], a * DEG, 0.32, hi ? [[0.8, 0], [0.8, 5.6], [0.15, 6.3], [0.15, 7.2], [0, 7.4]] : [[0.8, 0], [0.8, 5.6], [0, 6.6]])
    if (hi) for (const y of [-14.6, -7.98, -1.55]) pinnacle(red, 20.76, y, 0.24, 7.8, 10.7, { share: 0.45, rings: 1 })
  }

  return [
    { part: stone, material: finish('sandstone-ashlar', 0xcbc0aa) },
    { part: red, material: finish('red-sandstone', 0x7a645e) },
    { part: slate, material: finish('roof-slate', 0x63666c) },
    { part: dark, material: finish('basalt-and-openings', 0x57524f) },
    { part: lead, material: finish('lead-and-copper-roof', 0x969c94) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-agnes.glb', 6400, 249.3e3], [true, 'cologne-st-agnes.detail.glb', 38600, 1.49e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), gone = drop(parts, (z, m) => (m === 'basalt-and-openings' && z > 36 && z < 57) || (m === 'sandstone-ashlar' && z > 33 && z < 42.5)), size = () => writeGlb('St. Agnes', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, process.env.ALL ? undefined : roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing,', gone, 'hidden dropped )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
