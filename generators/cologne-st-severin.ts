/**
 * St. Severin, Cologne: the tall Gothic west tower with its stair turret, the
 * Gothic nave with aisles and flying buttresses, the low Romanesque transept,
 * and the choir with its polygonal apse between two slim towers.
 *
 * Frame: x along the nave towards the choir (74.8 degrees true), y to the
 * north side, z up; z = 0 is the lowest ground at the walls (49.3 m a.s.l.).
 * The ground at the west door is 1.3 m higher, so doors and plinths stand on
 * that level and all walls run down to 0.
 *
 * Measured: the outline and the plan of the parts (OpenStreetMap ways
 * 248656007 and 690334882-893); eaves, ridges and roof planes (Geobasis NRW
 * DOM/DGM and LoD2, dl-de/zero-2-0): nave eaves 19.3 and ridge 27.2, west
 * tower eaves 43.9, tip of the slate 72.6, tips of the choir towers 45.
 * Read off photos against those heights (some 0.2-0.4 m): storeys, windows,
 * friezes, galleries, clocks, the turret, the apse.
 *
 * Photos used (Wikimedia Commons):
 *  - "2013-08-10 07-08-05 Ballonfahrt über Köln EH 0573.jpg", "... 07-08-52
 *    ... EH 0577.jpg", Eckhard Henkel, CC BY-SA 3.0 de: roofs, dormers, towers
 *  - "Ballonfahrt über Köln - Severinstraße, St Severin-RS-4035.jpg",
 *    Raimond Spekking, CC BY-SA 4.0: north side from above
 *  - "Köln St. Severin (01).jpg", "(02).jpg", Chris06, CC BY-SA 4.0: choir, west front
 *  - "Severeinskirche aus Severinstorburg 2009.jpg", Elke Wetzig, CC BY-SA 3.0: south side
 *  - "Köln Basilika St. Severin Turm 1.jpg", Zairon, CC BY-SA 3.0: west tower
 *  - "St-Severin-Portal-St-Severin-Köln.jpg", "St-Severin-Köln-Chorseite.jpg",
 *    "Kreuzgang Sankt Severin Köln.JPG", HOWI - Horsch, Willy, CC BY 3.0
 *  - "Köln, St. Severin (Außenansicht) (2).jpg", Cmcmcm1, CC BY-SA 4.0: south aisle, chapel
 *  - "Grundriss St. Severin Köln.jpg", Triptychon, CC BY-SA 4.0: plan
 *  - "Koeln in Bildern, Tafel 41. Die Severinskirche.jpg", public domain:
 *    south transept and the building beside it (before the war)
 *
 * Estimated: most of the north side below the clerestory (aisle windows,
 * transept gable, north-east chapel), which no photo shows well; the south
 * transept front, known only from the old plate and glimpses; roof slope of
 * the low buildings. Invented: the outside of the cloister walk on the north
 * aisle (its size is measured, its openings are known from inside only).
 * Left out: the parish building at the north transept (its own building),
 * gutters, crockets, the finer tracery. No free night photo was found, so
 * nothing is floodlit; only the windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { backing, inward } from './cologne-st-gereon'

/** One straight wall from (x0, y0) to (x1, y1), its outside on the right. */
export const wall = (x0: number, y0: number, x1: number, y1: number): Facet => K.walls([[x0, y0], [x1, y1]])[0]
const area = (c: Contour) => c.reduce((a, p, i) => a + p[0] * c[(i + 1) % c.length][1] - c[(i + 1) % c.length][0] * p[1], 0)

/** A wall slab from depth d0 to d1 (d1 outside), seen from both sides, with openings right through it. */
export function pierced(p: Part, f: Facet, outer: Contour, holes: Contour[], d0: number, d1: number) {
  const m = (c: Contour) => c.map(([s, z]): XY => [-s, z]).reverse()
  const g: Facet = { w: f.w, round: false, at: (s, z, d) => f.at(-s, z, d0 - d), l: (d) => -f.r(d0 - d), r: (d) => -f.l(d0 - d), n: (s) => f.n(-s).map((v) => -v) as V3 }
  K.plate(p, f, outer, holes, d1); K.plate(p, g, m(outer), holes.map(m), 0); K.reveal(p, f, outer, d0, outer, d1)
  for (const h of holes) K.reveal(p, f, h, d1, h, d0)
}
/** A slab between x0 and x1 with any outline in (y, z). */
export function slabX(p: Part, x0: number, x1: number, c: Contour, holes: Contour[] = []) { pierced(p, wall(x1, 0, x1, 1), area(c) > 0 ? c : c.slice().reverse(), holes, x0 - x1, 0) }

/** A buttress on a facet between s0 and s1: `prof` runs from the ground out and up to the wall, as [out, z]; closed but for its back. */
export function buttress(p: Part, f: Facet, s0: number, s1: number, prof: XY[], d = 0, coarse = false) {
  const c: XY[] = [[0, 0], ...(coarse ? [prof[0], [prof[0][0], prof[prof.length - 1][1] * 0.62] as XY, prof[prof.length - 1]] : prof)]
  for (let i = 1; i < c.length - 1; i++) {
    const [a, b] = [c[i], c[i + 1]]
    K.quad(p, f.at(s0, a[1], d + a[0]), f.at(s1, a[1], d + a[0]), f.at(s1, b[1], d + b[0]), f.at(s0, b[1], d + b[0]))
    K.tri(p, f.at(s1, 0, d), f.at(s1, b[1], d + b[0]), f.at(s1, a[1], d + a[0])); K.tri(p, f.at(s0, 0, d), f.at(s0, a[1], d + a[0]), f.at(s0, b[1], d + b[0]))
  }
}

/** A frieze of arches on small consoles that hangs `d` out in front of the wall: arch crowns at `za`, consoles down to `zc`. */
export function hang(p: Part, f: Facet, s0: number, s1: number, top: number, za: number, zc: number, n: number, o: { d?: number; leg?: number; rise?: number; seg?: number; base?: number; mitre?: [boolean, boolean] } = {}) {
  const D = o.d ?? 0.2, b = o.base ?? 0, pitch = (s1 - s0) / n, h = (o.leg ?? pitch * 0.2) / 2, w = pitch - 2 * h, rise = o.rise ?? w * 0.75, zs = za - rise, [m0, m1] = o.mitre ?? [false, false]
  const ring = (d: number): Contour => {
    const e0 = m0 ? f.l(d) : s0, e1 = m1 ? f.r(d) : s1, out: Contour = []
    for (let i = 0; i <= n; i++) {
      const s = s0 + i * pitch; out.push([i ? s - h : e0, zc], [i < n ? s + h : e1, zc])
      if (i < n && o.seg === 1) out.push([s + pitch / 2, za]) // the low model: a plain point
      else if (i < n) out.push(...K.pointed(s + pitch / 2, w, zc, zs, rise, o.seg ?? 3).slice(2).reverse())
    }
    return [...out, [e1, top], [e0, top]]
  }
  const A = ring(b), B = ring(b + D); K.plate(p, f, B, [], b + D); K.reveal(p, f, A, b, B, b + D)
}

/** A pointed window with tracery: `n` lights under a foiled roundel. Returns the outline for `plate`. */
export function gothic(p: { frame: Part; glass: Part }, f: Facet, d: number, o: { c: number; w: number; z0: number; zs: number; rise: number; n: number; seg?: number; splay?: number; depth?: number; trace?: boolean; bar?: number }): Contour {
  const { c, w, z0, zs, rise, n } = o, sp = o.splay ?? 0.22, seg = o.seg ?? 5, D = o.depth ?? 0.35, k = (w + 2 * sp) / w
  const out = K.pointed(c, w + 2 * sp, z0 - sp, zs, rise * k, seg), inn = K.pointed(c, w, z0, zs, rise, seg), at = d - D
  K.reveal(p.frame, f, out, d, inn, at)
  const b = o.bar ?? 0.13
  if (o.trace) {
    const lw = (w - (n + 1) * b) / n, holes: Contour[] = [], hw = (z: number) => { const h = w / 2, R = (h * h + rise * rise) / (2 * h); return h - R + Math.sqrt(R * R - z * z) }
    for (let i = 0; i < n; i++) holes.push(K.pointed(c - w / 2 + b + lw / 2 + i * (lw + b), lw, z0 + b, zs - lw * 0.75, lw * 0.75, 2))
    const r = Math.min(w * 0.23, rise * 0.27), zr = zs + b * 0.7 + r
    if (n < 4 || rise < w * 0.8) holes.push(K.roundel(c, zr + 0.02, r, 12, 4))
    else { // two small foils under a large one
      const q = w * 0.15, x = hw(b * 0.7 + q) * 0.5; for (const e of [-1, 1]) holes.push(K.roundel(c + e * x, zs + b * 0.7 + q, q, 8, 4))
      const R = w * 0.17; holes.push(K.roundel(c, zs + b * 1.6 + 2 * q + R * 0.85, R, 12, 4))
    }
    K.plate(p.frame, f, inn, holes, at); for (const h of holes) K.reveal(p.frame, f, h, at, h, at - 0.14)
    backing(p.glass, f, inn, [], at - 0.14)
  } else {
    backing(p.glass, f, inn, [], at)
    const m = w < 1.75 || zs < 3 ? 1 : z0 < 7 || n === 4 ? 2 : Math.min(n, 3); for (let i = 1; i < m; i++) { const s = c - w / 2 + (i * w) / m; K.bar(p.frame, f, [s + b / 2, z0], [s + b / 2, zs + rise * 0.55], b, at, at + 0.12, 'e') }
  }
  return out
}

/** Loft through square rings about (x, y): [half side, z] from bottom to top; pointed where the last half side is 0. */
export function post(p: Part, x: number, y: number, prof: [number, number][], turn = 0, n = 4) {
  const R = (h: number, z: number): V3[] => Array.from({ length: n }, (_, i): V3 => { const a = turn + ((i + 0.5) * 2 * Math.PI) / n, r = h / Math.cos(Math.PI / n); return [x + r * Math.cos(a), y + r * Math.sin(a), z] })
  for (let i = 0; i < prof.length - 1; i++) {
    const [h0, z0] = prof[i], [h1, z1] = prof[i + 1]
    if (h1 > 1e-6) for (let j = 0, a = R(h0, z0), b = R(h1, z1); j < n; j++) K.quad(p, a[j], a[(j + 1) % n], b[(j + 1) % n], b[j])
    else for (let j = 0, a = R(h0, z0); j < n; j++) K.tri(p, a[j], a[(j + 1) % n], [x, y, z1])
  }
  const [h, z] = prof[prof.length - 1]; if (h > 1e-6) p.cap(R(h, z), true)
}
/** A flat ring standing off a facet from depth d0 to d1: the dial of a clock. */
export function annulus(p: Part, f: Facet, c: number, z: number, r0: number, r1: number, d0: number, d1: number, n: number) {
  const q = (r: number, i: number): XY => { const a = (i * 2 * Math.PI) / n; return [c + r * Math.cos(a), z + r * Math.sin(a)] }
  for (let i = 0; i < n; i++) {
    const a = q(r0, i), b = q(r1, i), g = q(r1, i + 1), h = q(r0, i + 1)
    if (r0) K.quad(p, f.at(...a, d1), f.at(...b, d1), f.at(...g, d1), f.at(...h, d1)); else K.tri(p, f.at(...a, d1), f.at(...b, d1), f.at(...g, d1)); K.quad(p, f.at(...b, d0), f.at(...g, d0), f.at(...g, d1), f.at(...b, d1)); if (r0) K.quad(p, f.at(...h, d0), f.at(...a, d0), f.at(...a, d1), f.at(...h, d1))
  }
}

/** A flower of `n` round lobes. */
export function lobes(c: number, z: number, at: number, r: number, n: number, seg: number): Contour {
  const out: Contour = [], h = Math.PI / n, x = Math.min(1, (at * Math.sin(h)) / r), g = Math.PI - Math.asin(x) - (Math.PI / 2 - h) - 0.02 // half the arc of one lobe
  for (let k = 0; k < n; k++) for (let i = 0; i <= seg; i++) { const a = 2 * k * h + Math.PI / 2, b = a - g + (2 * g * i) / seg; out.push([c + at * Math.cos(a) + r * Math.cos(b), z + at * Math.sin(a) + r * Math.sin(b)]) }
  return out
}

const AX = 0.6 // the axis of nave and choir
const S0 = -4.97, N0 = 6.2 // clerestory walls

function build(hi: boolean) {
  const stone = new Part(), trim = new Part(), slate = new Part(), rust = new Part(), glass = new Part(), gold = new Part()
  const tw = { wall: stone, glass }, tr = { frame: trim, glass }
  const S = (a: number, b: number) => (hi ? a : b)
  /** The ball of a finial; in the low model a small double pyramid on a stem. */
  const knob = (p: Part, x: number, y: number, z: number, zb: number, q: number) => (hi ? K.ball(p, x, y, z, zb, q, 8) : post(p, x, y, [[0.05, z - 0.4], [q * 1.1, zb], [0, zb + q * 1.3]]))
  const string = (z: number, o = 0.18, h = 0.3): [number, number][] => (hi ? [[0, z - h * 0.6], [o, z - h * 0.15], [o, z], [0, z + h * 0.4]] : [[0, z - h * 0.6], [o, z], [0, z + h * 0.4]])

  /** A strip of quoins along one edge of a facet: dark blocks between courses of tuff, all in the wall's plane. */
  const quoins = (f: Facet, right: boolean, z0: number, z1: number, q: number, dark: Part, pitch: number, pale: Part = stone) => {
    const n = Math.max(1, Math.round((z1 - z0) / pitch)), h = (z1 - z0) / n, e = right ? f.r(0) : f.l(0), a = right ? e - q : e, b = right ? e : e + q
    for (let i = 0; i < n; i++) { const z = z0 + i * h; K.fill(pale, f, K.rect(a, b, z, z + h * 0.5), 0); K.fill(dark, f, K.rect(a, b, z + h * 0.5, z + h), 0) }
  }
  /** Wall from z0 to z1 with quoins at either edge. */
  const quoined = (f: Facet, z0: number, z1: number, holes: Contour[], o: { l?: boolean; r?: boolean; q?: number; dark?: Part; pitch?: number } = {}) => {
    const q = o.q ?? 0.6, L = o.l ?? true, R = o.r ?? true, d = o.dark ?? slate, pt = o.pitch ?? S(0.95, 5.6)
    if (hi) { // long and short dark blocks in turn, cut into the wall itself
      const n = Math.max(1, Math.round((z1 - z0) / pt)), h = (z1 - z0) / n, wd = (i: number) => (i % 2 ? q : q * 0.68), l = f.l(0), r = f.r(0), out: Contour = [[l, z0], [r, z0]]
      for (let i = 0; i < n && R; i++) { const a = z0 + (i + 0.5) * h, b = z0 + (i + 1) * h, e = r - wd(i); K.fill(d, f, K.rect(e, r, a, b), 0); out.push([r, a], [e, a], [e, b]); if (i < n - 1) out.push([r, b]) }
      if (!R) out.push([r, z1])
      if (!L) out.push([l, z1])
      for (let i = n - 1; i >= 0 && L; i--) { const a = z0 + (i + 0.5) * h, b = z0 + (i + 1) * h, e = l + wd(i); K.fill(d, f, K.rect(l, e, a, b), 0); if (i < n - 1) out.push([l, b]); out.push([e, b], [e, a], [l, a]) }
      return K.plate(stone, f, out, holes)
    }
    K.plate(stone, f, K.rect(f.l(0) + (L ? q : 0), f.r(0) - (R ? q : 0), z0, z1), holes); if (L) quoins(f, false, z0, z1, q, d, pt); if (R) quoins(f, true, z0, z1, q, d, pt)
  }
  /** A sunk field under a frieze of small round arches; plain in the low model. */
  const field = (s0: number, s1: number, z0: number, z1: number, n: number, o: { seg?: number; leg?: number; corbel?: number }): Contour => (hi ? K.friezeField(s0, s1, z0, z1, n, o) : K.rect(s0, s1, z0, z1))
  const slit = (f: Facet, c: number, z0: number, z1: number, w = 0.28): Contour => { const r = K.rect(c - w / 2, c + w / 2, z0, z1); K.reveal(stone, f, r, 0, r, -0.3); K.fill(slate, f, r, -0.3); return r }
  const ground = (f: Facet, z1: number, holes: Contour[] = []) => K.plate(stone, f, K.whole(f, 0, z1), holes)

  // ======================================================================== the west tower
  const TX = -31.07, TY = 1.02, H = 5.02, GAL = 20.3, EAVE = 43.5
  const U = K.walls(K.sq(TX, TY, H), true) // 0 south, 1 east, 2 north, 3 west
  const low = K.walls([[-26.3, -4.51], [-26.3, 6.52], [-36.56, 6.52], [-36.56, -4.51], [-26.3, -4.51]]) // 0 east, 1 north, 2 west, 3 south
  /** One bay of the upper tower: a tall sunk panel with a tracery head, or a panel under a louvred belfry window. */
  const bay = (f: Facet, c: number, w: number, belfry: boolean): Contour => {
    const e = 0.26, e0 = e, spring = 39.3, rise = w * 0.95 + 0.25, seg = S(5, 2), out = K.pointed(c, w + 2 * e, GAL + 0.5, spring, rise * ((w + 2 * e) / w), seg), d1 = -0.18, d2 = -0.4
    K.reveal(trim, f, out, 0, out, d1)
    if (!hi) { // one step in, plain mullions, the louvres as a sunk panel
      const l = K.rect(c - w / 2, c + w / 2, 34.4, spring + 0.6), hs = belfry ? [l] : []
      K.reveal(trim, f, out, 0, out, d2); K.plate(stone, f, out, hs, d2); for (const h of hs) { K.reveal(trim, f, h, d2, h, d2 - 0.3); K.fill(rust, f, h, d2 - 0.3) }
      for (const e of belfry ? [-0.5, 0.5] : [0]) K.quad(trim, ...([[c + (e * w) / 3 - 0.12, GAL + 0.5], [c + (e * w) / 3 + 0.12, GAL + 0.5], [c + (e * w) / 3 + 0.12, belfry ? 34.4 : spring + 0.6], [c + (e * w) / 3 - 0.12, belfry ? 34.4 : spring + 0.6]].map(([a, z]) => f.at(a, z, d2 + 0.09)) as [V3, V3, V3, V3]))
      K.bar(trim, f, [c - w / 2 - e0, 29], [c + w / 2 + e0, 29], 1.1, d2, d1 - 0.04, 'e'); return out
    }
    const n = belfry ? 3 : 2, bars = (z0: number, z1: number, at: number) => { for (let i = 1; i < n; i++) { const s = c - w / 2 + (i * w) / n + 0.08; K.bar(trim, f, [s, z0], [s, z1], 0.16, at, at + 0.16, 'e') } }
    const inn = belfry ? K.pointed(c, w, 34.4, spring, rise, seg) : K.pointed(c, w, GAL + 0.6, spring, rise, seg)
    const lower = K.rect(c - w / 2, c + w / 2, GAL + 0.6, 34.15)
    K.plate(trim, f, out, belfry ? [lower, inn] : [inn], d1)
    const lw = w / n - 0.2
    if (belfry) {
      const win = K.rect(c - 0.24, c + 0.24, 23.5, 24.6)
      K.reveal(trim, f, lower, d1, lower, d2); if (hi) { K.plate(stone, f, lower, [win], d2); K.reveal(trim, f, win, d2, win, d2 - 0.3); K.fill(slate, f, win, d2 - 0.3) } else K.fill(stone, f, lower, d2)
      for (let i = 1; i < 3; i++) { const s = c - w / 2 + (i * w) / 3 + 0.08; K.bar(trim, f, [s, GAL + 0.6], [s, 34.15], 0.16, d2, d2 + 0.12, 'e') }
      K.reveal(trim, f, inn, d1, inn, d2 - 0.5); backing(rust, f, inn, [], d2 - 0.5)
      if (hi) for (let z = 35.1; z < spring + 0.5; z += 0.86) K.bar(rust, f, [c - w / 2, z], [c + w / 2, z], 0.42, d2 - 0.5, d2 - 0.24, 'e')
      bars(34.4, spring - 0.2, d2 - 0.2)
    } else {
      K.reveal(trim, f, inn, d1, inn, d2); K.fill(stone, f, inn, d2); bars(GAL + 0.6, spring + 0.1, d2)
    }
    if (hi) { // the tracery in the head
      const zt = spring - 0.15, at = belfry ? d2 - 0.06 : d1 - 0.05
      const head: Contour = [...K.pointed(c, w, zt, spring, rise, seg)], r = w * 0.17, zr = spring + rise * 0.5, holes: Contour[] = [K.roundel(c, zr, r, 8, 4)]
      for (let i = 0; i < n; i++) { const s = c - w / 2 + (w * (i + 0.5)) / n; holes.push(K.pointed(s, lw, zt + 0.05, zt + 0.12, Math.min(lw * 0.7, rise * 0.5 - r - 0.1), 3)) }
      K.plate(trim, f, head, holes, at); for (const h of holes) K.reveal(trim, f, h, at, h, belfry ? at - 0.14 : d2)
      const u: Contour = [[c - w / 2, zt], [c + w / 2, zt]]; K.quad(trim, f.at(...u[0], at - 0.17), f.at(...u[1], at - 0.17), f.at(...u[1], at), f.at(...u[0], at))
    }
    // the band of quatrefoils half way up
    const zb = 29, zc = 30.1, bd = d1 - 0.04
    if (hi) {
      const m = belfry ? 3 : 2, hs = Array.from({ length: m }, (_, i) => K.roundel(c - w / 2 + (w * (i + 0.5)) / m, (zb + zc) / 2, 0.36, 8, 4))
      K.plate(trim, f, K.rect(c - w / 2, c + w / 2, zb, zc), hs, bd); for (const h of hs) { K.reveal(trim, f, h, bd, h, bd - 0.1); K.fill(slate, f, h, bd - 0.1) }
      for (const [z, q] of [[zb, 0], [zc, 1]]) { const P = [f.at(c - w / 2, z, d2), f.at(c + w / 2, z, d2), f.at(c + w / 2, z, bd), f.at(c - w / 2, z, bd)] as V3[]; if (q) K.quad(trim, P[3], P[2], P[1], P[0]); else K.quad(trim, P[0], P[1], P[2], P[3]) }
    } else K.bar(trim, f, [c - w / 2, zb], [c + w / 2, zb], zc - zb, d2, bd, 'e')
    return out
  }
  const clock = (f: Facet, c: number) => {
    const z = 32.65
    annulus(slate, f, c, z, S(1.12, 0), 1.55, -0.3, 0.12, S(20, 8)); annulus(gold, f, c, z, 0, 0.86, S(-0.3, 0.12), 0.2, S(16, 8))
    if (!hi) return
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, u = [Math.cos(a), Math.sin(a)], v = 0.09; K.bar(gold, f, [c + u[0] * 1.18 + u[1] * v, z + u[1] * 1.18 - u[0] * v], [c + u[0] * 1.5 + u[1] * v, z + u[1] * 1.5 - u[0] * v], v * 2, 0.11, 0.2) }
    for (const [a, l, h] of [[64, 1.35, 0.1], [-52, 0.95, 0.14]]) { const t = (a * Math.PI) / 180, u = [Math.cos(t), Math.sin(t)]; K.bar(gold, f, [c - u[0] * 0.3 + (u[1] * h) / 2, z - u[1] * 0.3 - (u[0] * h) / 2], [c + u[0] * l + (u[1] * h) / 2, z + u[1] * l - (u[0] * h) / 2], h, 0.19, 0.28) }
    annulus(gold, f, c, z, 0, 0.2, 0.18, 0.3, 8)
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 + 0.26, u = [Math.cos(a), Math.sin(a)]; K.bar(slate, f, [c + u[0] * 0.8 + u[1] * 0.05, z + u[1] * 0.8 - u[0] * 0.05], [c + u[0] * 1.16 + u[1] * 0.05, z + u[1] * 1.16 - u[0] * 0.05], 0.1, -0.05, 0.06) }
  }
  const bays: [number, number, boolean][][] = [[[5.66, 2.35, true], [8.3, 1.75, false]], [[1.9, 1.7, false], [5.02, 2.3, true], [8.14, 1.7, false]]]
  U.forEach((f, k) => {
    const b = bays[k ? 1 : 0]
    quoined(f, GAL, EAVE, b.map(([c, w, t]) => bay(f, c, w, t)), { l: k !== 0, r: k !== 3 })
    if (k !== 1) clock(f, b.find((v) => v[2])![0])
    // the hanging frieze and its long consoles
    const cs = k ? [0, 3.42, 6.62, f.w] : [4.3, 7.12, f.w]
    if (!hi) K.bar(trim, f, [k ? 0 : cs[0], 42.6], [f.w, 42.6], EAVE - 42.6, 0, 0.18)
    else for (let i = 0; i < cs.length - 1; i++) hang(trim, f, cs[i], cs[i + 1], EAVE, 43.0, 42.15, S(4, 2), { d: 0.22, leg: 0.16, seg: S(3, 1), mitre: [!!k && i === 0, i === cs.length - 2] })
    if (hi) for (const s of cs.slice(k ? 1 : 0, -1)) if (s > 4.2 || k) { K.bar(trim, f, [s - 0.24, 40.9], [s + 0.24, 40.9], 2.7, 0, 0.4); post(trim, ...(f.at(s, 0, 0.18).slice(0, 2) as XY), [[0.02, 40.3], [0.22, 40.95]]) }
  })
  // turret at the south-west corner
  const QX = -33.65, QY = -3.98, qr = 1.72, oct = K.ngon(QX, QY, qr), O = K.walls(oct, true) // side k faces k x 45 degrees
  ;[4, 5, 6, 7, 0].forEach((k) => {
    const f = O[k], out = k === 5 || k === 6 || k === 7, q = 0.42
    for (const [z0, z1] of [[0, GAL], [GAL, EAVE + 0.3]]) {
      const hs: Contour[] = []
      if (hi && k === 6) for (const z of z0 ? [24, 29.5, 35, 39.5] : [6, 11, 16]) hs.push(slit(f, f.w / 2, z, z + 0.9, 0.24))
      if (hi && k === 5) for (const z of z0 ? [26.5, 32, 37.5] : [8.5, 13.5]) hs.push(slit(f, f.w / 2, z, z + 0.9, 0.24))
      if (out) quoined(f, z0, z1, hs, { q, r: hi || k === 7, pitch: S(0.95, 5.6) }); else K.plate(stone, f, K.whole(f, z0, z1))
    }
  })
  const five = (r: number) => { const o = K.ngon(QX, QY, r); return [4, 5, 6, 7, 0, 1].map((k) => o[k]) as XY[] }
  K.moulding(trim, five(qr), false, [[0, 43.0], [0.3, 43.5], [0.3, 43.75], [0, 43.95]])
  if (hi) { K.moulding(trim, five(qr), false, string(32, 0.14)); [5, 6, 7].forEach((k) => hang(trim, O[k], 0, O[k].w, 43.2, 42.95, 42.2, 2, { d: 0.12, leg: 0.12, seg: 2, mitre: [true, true] })) }
  // its cabin above the eaves
  K.walls(K.ngon(QX, QY, 1.42), true).forEach((f) => {
    const w = hi ? K.pointed(f.w / 2, 0.62, 44.7, 46.1, 0.5, 3) : undefined
    if (w) { const s = K.rect(f.w / 2 - 0.12, f.w / 2 + 0.12, 45, 45.95); K.reveal(trim, f, w, 0, w, -0.12); K.plate(stone, f, w, [s], -0.12); K.reveal(trim, f, s, -0.12, s, -0.35); K.fill(slate, f, s, -0.35) }
    K.plate(trim, f, K.whole(f, 43.6, 47), w ? [w] : [])
  })
  { const r = K.ngon(QX, QY, qr + 0.28).map(([x, y]): V3 => [x, y, 43.75]); for (let i = 1; i < 7; i++) K.tri(trim, r[0], r[i], r[i + 1]) }
  K.spire(slate, K.ngon(QX, QY, 1.42), 46.95, [QX, QY, 48.9], { over: 0.22 }); if (hi) K.ball(gold, QX, QY, 48.9, 49.2, 0.13, 6)

  // eaves, spire, cross
  K.moulding(trim, K.sq(TX, TY, H), true, [[0, EAVE - 0.06], [0.42, EAVE + 0.15], [0.42, EAVE + 0.4], [0, EAVE + 0.4]])
  K.broachSpire(slate, TX, TY, H, EAVE + 0.36, 3.5, 47.1, 72.6, 0.5)
  if (hi) {
    for (const [x, y, a, b] of [[TX - H, TY + H, -1, 1], [TX + H, TY + H, 1, 1], [TX + H, TY - H, 1, -1], [TX - H, TY - H, -1, -0.2]]) { // gargoyles
      const u = [a / Math.hypot(a, b), b / Math.hypot(a, b)], q = (t: number, h: number, z: number): V3[] => [[-h, 0], [h, 0], [h, 2 * h], [-h, 2 * h]].map(([s, v]): V3 => [x + u[0] * t - u[1] * s, y + u[1] * t + u[0] * s, z + v])
      const r = [q(-0.2, 0.26, 42.9), q(0.9, 0.2, 43.0), q(1.5, 0.13, 43.15)]; r.forEach((g, i) => { if (i) for (let j = 0; j < 4; j++) K.quad(trim, r[i - 1][j], r[i - 1][(j + 1) % 4], g[(j + 1) % 4], g[j]) }); K.quad(trim, r[2][0], r[2][1], r[2][2], r[2][3])
    }
    const d = 62; { const z = d, y = TY - (3.5 * (72.6 - z)) / 25.5; K.block(slate, TX - 0.3, TX + 0.3, y - 0.35, y + 0.6, z - 0.5, z + 0.6) } // hatch on the south side
  }
  knob(gold, TX, TY, 72.5, 73.1, 0.3)
  { // the cross: four arms, each ending in three balls
    const z = 74.75, t = S(0.1, 0.16), rod = (a: V3, b: V3) => { const m = a.map((v, i) => Math.min(v, b[i]) - t), M = a.map((v, i) => Math.max(v, b[i]) + t); K.block(gold, m[0], M[0], m[1], M[1], m[2], M[2]) }
    rod([TX, TY, 73.3], [TX, TY, 75.9]); rod([TX - 1.05, TY, z], [TX + 1.05, TY, z]); rod([TX, TY - 1.05, z], [TX, TY + 1.05, z])
    if (hi) { const nub = (x: number, y: number, h: number, r = 0.17) => { const e: V3[] = [[x + r, y, h], [x, y + r, h], [x - r, y, h], [x, y - r, h]]; for (let i = 0; i < 4; i++) { K.tri(gold, e[i], e[(i + 1) % 4], [x, y, h + r]); K.tri(gold, e[(i + 1) % 4], e[i], [x, y, h - r]) } }
      nub(TX, TY, 76.1); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { nub(TX + a * 1.22, TY + b * 1.22, z); nub(TX + a * 0.92, TY + b * 0.92, z + 0.24, 0.12); nub(TX + a * 0.92, TY + b * 0.92, z - 0.24, 0.12) }
      for (const e of [-1, 1]) { nub(TX + e * 0.25, TY, 75.75, 0.12); nub(TX, TY + e * 0.25, 75.75, 0.12) } }
  }

  // ---- the lower storey with the portal
  {
    const f = low[2], c = 5.5, sg = S(7, 3), A = K.pointed(c, 5.6, 1.68, 13.2, 5, sg), B = K.pointed(c, 4.6, 1.68, 13.2, 4.2, sg), C = K.pointed(c, 3.6, 1.68, 13.2, 3.4, sg), D = -1.35
    if (hi) { K.reveal(trim, f, A, 0, A, -0.45); K.plate(stone, f, A, [B], -0.45); K.reveal(trim, f, B, -0.45, B, -0.9); K.plate(trim, f, B, [C], -0.9); K.reveal(stone, f, C, -0.9, C, D) } else K.reveal(trim, f, A, 0, C, D)
    const door = (e: number) => { const r: Contour = [[c + e * 0.85 - 0.72, 1.75], [c + e * 0.85 + 0.72, 1.75], [c + e * 0.85 + 0.72, 4.2], [c + e * 0.85, 4.5], [c + e * 0.85 - 0.72, 4.2]]; K.reveal(trim, f, r, D, r, D - 0.4); K.fill(rust, f, r, D - 0.4); if (hi) for (const s of [-0.36, 0, 0.36]) K.bar(rust, f, [c + e * 0.85 + s + 0.03, 1.75], [c + e * 0.85 + s + 0.03, 4.3], 0.06, D - 0.4, D - 0.33, 'e'); return r }
    const win = gothic({ frame: trim, glass }, f, D, { c, w: 3.2, z0: 7.2, zs: 13.2, rise: 3.0, n: 4, seg: sg, splay: 0.06, depth: 0.2, trace: hi, bar: 0.14 })
    const hs = [door(-1), door(1), win]
    if (hi) { // four seated figures under small arches
      for (let i = 0; i < 4; i++) {
        const s = c - 1.29 + i * 0.86, n = K.pointed(s, 0.7, 5.05, 6.2, 0.5, 3); K.reveal(trim, f, n, D, n, D - 0.35); K.fill(stone, f, n, D - 0.35); hs.push(n)
        const [x, y] = f.at(s, 0, D - 0.12); post(stone, x, y, [[0.27, 5.05], [0.25, 5.5], [0.17, 5.7], [0.16, 6], [0.1, 6.06], [0.13, 6.18], [0.08, 6.4]], 0, 6)
      }
      K.bar(trim, f, [c - 1.79, 4.78], [c + 1.79, 4.78], 0.16, D, D + 0.2); 
    }
    K.plate(trim, f, C, hs, D)
    low.forEach((g, k) => { if (k !== 0) quoined(g, 0, GAL, k === 2 ? [A] : [], { l: k !== 1, r: k !== 3 }); else K.plate(stone, g, K.whole(g, 8, GAL + 0.2)) })
    // plinth
    const pl: [number, number][] = [[0.14, 0], [0.14, 2.7], [0, 2.95]]
    K.moulding(trim, [[-26.9, 6.52], [-36.56, 6.52], [-36.56, 4.0]], false, pl); K.moulding(trim, [[-36.56, -1.96], [-36.56, -4.51], [-35.2, -4.51]], false, pl); K.moulding(trim, five(qr), false, pl)
    if (hi) for (const e of [-1, 1]) { const s = c + e * 4.05; K.bar(trim, f, [s - 0.85, 1.75], [s + 0.85, 1.75], 1.15, 0.1, 0.3); K.bar(stone, f, [s - 0.72, 1.87], [s + 0.72, 1.87], 0.9, 0.29, 0.37) } // notice boards
    // cornice, frieze, balustrade and pinnacles of the gallery
    const poly: XY[] = [[-26.3, 6.52], [-36.56, 6.52], [-36.56, -4.51]], ring: XY[] = [...poly, [-35.35, -4.51]], after: XY[] = [[-31.95, -4.51], [-26.3, -4.51]]
    const cor: [number, number][] = [[0, GAL - 0.35], [0.4, GAL - 0.05], [0.4, GAL + 0.2], [0, GAL + 0.2]]
    K.moulding(trim, ring, false, cor); K.moulding(trim, five(qr), false, cor); K.moulding(trim, after, false, cor)
    const top = GAL + 0.2, dk = (a: V3, b: V3, g: V3, d: V3) => K.quad(trim, a, b, g, d); dk([-36.6, -4.6, top], [-26.3, -4.6, top], [-26.3, 6.6, top], [-36.6, 6.6, top])
    for (const k of [1, 2]) { const g = low[k], n = 3; if (!hi) { K.bar(trim, g, [0, 19.2], [g.w, 19.2], GAL - 0.3 - 19.2, 0, 0.18); continue } for (let i = 0; i < n; i++) hang(trim, g, k === 1 && i === 0 ? 0.3 : (g.w * i) / n, (g.w * (i + 1)) / n, GAL - 0.2, GAL - 0.5, 18.75, S(3, 2), { d: 0.2, leg: 0.2, seg: S(4, 1), mitre: [k === 2 && i === 0, i === n - 1] }) }
    if (!hi) K.bar(trim, low[3], [4.75, 19.2], [low[3].w, 19.2], GAL - 0.3 - 19.2, 0, 0.18)
    else hang(trim, low[3], 4.75, low[3].w, GAL - 0.2, GAL - 0.5, 18.75, S(5, 3), { d: 0.2, leg: 0.2, seg: S(4, 1) })
    if (hi) [5, 6, 7].forEach((k) => hang(trim, O[k], 0, O[k].w, GAL - 0.2, GAL - 0.5, 18.75, 1, { d: 0.12, leg: 0.24, seg: 3, mitre: [true, true] }))
    const rail = (g: Facet, a: number, b: number, n: number, d = 0.24) => {
      const z0 = GAL + 0.15, z1 = 21.75, r = 0.42
      if (hi) pierced(trim, g, K.rect(a, b, z0, z1), Array.from({ length: n }, (_, i) => K.roundel(a + ((b - a) * (i + 0.5)) / n, (z0 + z1) / 2 - 0.06, r, 8, 4)), d - 0.2, d)
      else { K.fill(trim, g, K.rect(a - 0.1, b + 0.1, z0, z1), d); for (const [p0, q0, p1, q1] of [[d, z1, d - 0.2, z1], [d - 0.2, z1, d - 0.2, z0]]) K.quad(trim, g.at(a - 0.1, q0, p0), g.at(b + 0.1, q0, p0), g.at(b + 0.1, q1, p1), g.at(a - 0.1, q1, p1)) }
      if (hi) { K.bar(trim, g, [a, z1], [b, z1], 0.12, d - 0.27, d + 0.07); const q = d - 0.27; K.quad(trim, g.at(b, z1, q), g.at(a, z1, q), g.at(a, z1 + 0.12, q), g.at(b, z1 + 0.12, q)) }
    }
    const pin = (x: number, y: number, h = 0.24) => { post(trim, x, y, hi ? [[h, 20.4], [h, 22.4], [h * 1.35, 22.45], [h * 1.35, 22.6], [h * 0.7, 22.7], [h * 0.42, 23.9], [h * 0.95, 24.05], [h * 0.3, 24.35], [0, 24.75]] : [[h * 1.3, 20.4], [0, 24.7]]); if (hi) for (const z of [23, 23.45]) post(trim, x, y, [[0.02, z - 0.12], [h * 0.85, z], [0.02, z + 0.12]], Math.PI / 4) }
    const wf = low[2], nf = low[1], sf = low[3], P = (g: Facet, s: number, d = 0.14) => g.at(s, 0, d).slice(0, 2) as XY
    for (const [g, cs] of [[wf, [0, wf.w / 3, (2 * wf.w) / 3, wf.w]], [nf, [0.1, nf.w / 3, (2 * nf.w) / 3, nf.w]], [sf, [4.75, 7.5, sf.w - 0.1]]] as [Facet, number[]][]) {
      for (let i = 0; i < cs.length - 1; i++) rail(g, cs[i] + 0.1, cs[i + 1] - 0.1, 3)
      cs.slice(g === nf || g === sf ? 0 : 1, g === nf ? -1 : undefined).forEach((s) => pin(...P(g, s)))
      if (hi) cs.forEach((s) => { if (s > 0.5 && s < g.w - 0.5 && (g !== sf || s > 5)) { K.bar(trim, g, [s - 0.24, 18.0], [s + 0.24, 18.0], 2.2, 0, 0.36, 't'); post(trim, ...P(g, s, 0.16), [[0.02, 17.4], [0.22, 18.05]]) } })
    }
    pin(...P(wf, 0)); [5, 6, 7].forEach((k) => rail(O[k], O[k].l(0.24) + 0.02, O[k].r(0.24) - 0.02, 1))
  }

  // ======================================================================== nave and choir
  const EAV = 19.25, RIDGE = 27.2, slope = (RIDGE - EAV) / 5.95, WX = [-22.7, -15.35, -8.0, -0.9]
  const gw = (f: Facet, c: number, w: number, z0: number, zs: number, rise: number, n = 3, splay = 0.22): Contour => gothic(tr, f, 0, { c, w, z0, zs, rise, n, splay, seg: S(5, 2), trace: hi })
  const round = (f: Facet, c: number, w: number, z0: number, zs: number, d = 0, order = 0): Contour => K.window(tw, f, d, { c, w, z0, zs, seg: S(9, 3), depth: 0.35, splay: 0.16, order: S(order, 0) })
  const sW = wall(-26.3, S0, 12.5, S0), nW = wall(12.5, N0, -26.3, N0)
  K.plate(stone, sW, K.whole(sW, 9, EAV), WX.map((x) => gw(sW, x + 26.3, 2.5, 11.9, 16.1, 2.05)))
  K.plate(stone, nW, K.whole(nW, 9, EAV), WX.map((x) => gw(nW, 12.5 - x, 2.5, 11.9, 16.1, 2.05)))
  // choir: two blind arches on each side, a pair of windows and a single one
  const choir = (f: Facet, X: (x: number) => number) => {
    const b1 = X(15.92), b2 = X(22.6), fr: Contour[] = []
    for (const [c, two] of [[b1, true], [b2, false]] as [number, boolean][]) {
      const a = K.arch(c, 4.9, 9.6, 15.4, S(12, 4)), hs = two ? [round(f, c - 0.8, 1.0, 11.9, 16.55, -0.28), round(f, c + 0.8, 1.0, 11.9, 16.55, -0.28)] : [round(f, c, 2.0, 11.7, 16.2, -0.28)]
      const fld = field(c - 2.95, c + 2.95, 9.3, 18.95, S(9, 4), { seg: S(5, 2), leg: 0.2, corbel: 0.2 })
      K.reveal(trim, f, a, S(-0.12, 0), a, -0.28); K.plate(stone, f, a, hs, -0.28); fr.push(hi ? K.sink(stone, f, fld, 0, 0.12, [a], stone, trim) : a)
    }
    K.plate(stone, f, K.whole(f, 9, EAV), fr)
  }
  { const a = wall(12.5, S0, 26.6, S0), b = wall(26, N0, 12.5, N0); choir(a, (x) => x - 12.5); choir(b, (x) => 26 - x); K.plate(stone, wall(26, N0, 19.2, N0), K.rect(0, 6.8, 0, 9))
    // where tower, nave and aisles meet
    K.fill(stone, wall(-26.3, -4.4, -26.3, S0), K.rect(0, -4.4 - S0, 9, EAV), 0); K.fill(stone, wall(-26.9, -4.4, -26.9, S0), K.rect(0, -4.4 - S0, 0, 12.4), 0) }

  /** A wall whose corners are laid in grey stone, long and short in turn; plain in the low model. */
  const cornered = (f: Facet, z0: number, z1: number, holes: Contour[], L: boolean, R: boolean) => {
    if (!hi) return K.plate(stone, f, K.whole(f, z0, z1), holes)
    const n = Math.round((z1 - z0) / 0.62), h = (z1 - z0) / n, q = (i: number) => (i % 2 ? 0.2 : 0.38), l = f.l(0), r = f.r(0), out: Contour = []
    if (R) for (let i = 0; i < n; i++) { out.push([r - q(i), z0 + i * h], [r - q(i), z0 + (i + 1) * h]); K.fill(trim, f, K.rect(r - q(i), r, z0 + i * h, z0 + (i + 1) * h), 0) } else out.push([r, z0], [r, z1])
    if (L) for (let i = n - 1; i >= 0; i--) { out.push([l + q(i), z0 + (i + 1) * h], [l + q(i), z0 + i * h]); K.fill(trim, f, K.rect(l, l + q(i), z0 + i * h, z0 + (i + 1) * h), 0) } else out.push([l, z1], [l, z0])
    K.plate(stone, f, out, holes)
  }
  // ---- the apse
  const A: XY[] = [[30, AX - 5.57], [33.9, AX - 5.57], [38.03, AX - 2.7], [38.03, AX + 2.7], [33.9, AX + 5.57], [29.6, AX + 5.57]], ap = K.walls(A)
  ap.forEach((f, i) => {
    const wide = i > 0 && i < 4, L = 0.45, w = f.w, c = i === 0 ? w / 2 + 0.15 : i === 4 ? w / 2 - 0.3 : w / 2, m = wide ? L : 0.4, s0 = Math.max(0.45, c - (w / 2 - m) + (i === 0 ? 0.15 : 0)), s1 = Math.min(w - 0.45, c + (w / 2 - m) - (i === 4 ? 0.3 : 0))
    // crypt window and rubble plinth
    const cr = K.arch(c, 1.1, 1.02, 1.6, 6), pd = 0.22
    if (hi) { K.reveal(trim, f, cr, pd, cr, -0.45); backing(slate, f, cr, [], -0.45) }
    K.plate(trim, f, K.whole(f, 0, 2.3, pd), hi ? [cr] : [], pd); const sill = [f.at(f.l(pd), 2.3, pd), f.at(f.r(pd), 2.3, pd), f.at(f.r(0), 2.75, 0), f.at(f.l(0), 2.75, 0)] as V3[]; 
    K.quad(trim, sill[0], sill[1], sill[2], sill[3])
    // the lower storey: sixfoil in a round frame, under a frieze
    const zr = 8.2, R = wide ? 1.12 : 0.95, disc = K.roundel(c, zr, R + 0.18, S(18, 8)), foil = hi ? lobes(c, zr, R * 0.52, R * 0.36, 6, 5) : K.roundel(c, zr, R * 0.8, 6, 0)
    if (hi) { K.reveal(trim, f, disc, -0.14, disc, -0.3); K.plate(stone, f, disc, [foil], -0.3); K.reveal(trim, f, foil, -0.3, foil, -0.55); backing(glass, f, foil, [], -0.55) } else { K.reveal(trim, f, foil, -0.14, foil, -0.45); K.fill(glass, f, foil, -0.45) }
    if (hi) annulus(trim, f, c, zr, 0, 0.16, -0.55, -0.42, 8)
    const fld = field(s0, s1, 3.0, 10.05, wide ? S(6, 4) : S(5, 3), { seg: S(5, 2), leg: 0.22, corbel: 0.3 })
    K.sink(stone, f, fld, 0, 0.14, [hi ? disc : foil], stone, trim)
    cornered(f, 2.75, 10.2, [fld], i > 0, i < 4)
    // the upper storey: a window in a blind arch, over it four arches of the gallery
    const aw = wide ? 3.7 : 2.7, top = 16.75, bl = K.arch(c, aw, 10.95, top - aw / 2, S(12, 4)), wd = round(f, c, wide ? 1.75 : 1.35, 11.35, wide ? 14.7 : 14.75, -0.22, 0.2)
    K.reveal(trim, f, bl, 0, bl, -0.22); K.plate(stone, f, bl, [wd], -0.22)
    const gw2 = wide ? 1.45 : 1.3, gal = hi ? K.friezeField(c - gw2, c + gw2, 17.3, 18.4, 4, { seg: 5, leg: 0.24 }) : K.rect(c - gw2, c + gw2, 17.3, 18.25)
    K.reveal(stone, f, gal, 0, gal, -0.75); backing(slate, f, gal, [], -0.75)
    const pt = gw2 / 2, rr = (pt - pt * 0.24) / 2
    for (let k = -1; k <= 1; k++) { const [x, y] = f.at(c + k * pt, 0, -0.16), g = f.n(0); if (hi) K.column(trim, x, y, 17.3, 18.4 - rr + 0.03, 0.09, 6, Math.atan2(g[1], g[0]), true); else if (!k) K.bar(trim, f, [c + k * pt + 0.12, 17.3], [c + k * pt + 0.12, 18.25], 0.24, -0.6, -0.1, 'e') }
    cornered(f, 10.2, 16.95, [bl], i > 0, i < 4); K.plate(stone, f, K.whole(f, 16.95, EAV), [gal])
  })
  K.moulding(trim, A, false, string(10.4, 0.22, 0.45)); if (hi) K.moulding(trim, A, false, string(17.05, 0.13, 0.25))
  K.moulding(stone, A, false, hi ? [[0, 18.5], [0.14, 18.62], [0.14, 18.8], [0.4, 19.1], [0.4, 19.3], [0, 19.3]] : [[0, 18.6], [0.4, 19.1], [0.4, 19.3]])

  // ---- the main roof, one ridge from the tower to the apse
  {
    const z = EAV + 0.02, o = 0.42, s = AX - 5.57 - o, n = AX + 5.57 + o, E: V3[] = [[-26.36, s, z], [34.05, s, z], [38.5, AX - 2.92, z], [38.5, AX + 2.92, z], [34.05, n, z], [-26.36, n, z]], a: V3 = [-26.36, AX, RIDGE], b: V3 = [32.5, AX, RIDGE]
    K.quad(slate, E[0], E[1], b, a); K.tri(slate, E[1], E[2], b); K.tri(slate, E[2], E[3], b); K.tri(slate, E[3], E[4], b); K.quad(slate, E[4], E[5], a, b); K.tri(slate, E[5], E[0], a)
    for (let i = 1; i < 5; i++) K.tri(slate, E[0], E[i + 1], E[i])
    for (const p of [[[-26.2, S0], [30, S0]], [[29.6, N0], [-26.2, N0]]] as XY[][]) K.moulding(trim, p, false, [[0, EAV - 0.28], [0.36, EAV - 0.1], [0.36, EAV], [0, EAV]])
    // dormers
    const ry = (dy: number) => RIDGE - (dy * (RIDGE - z)) / (5.57 + o)
    const dormer = (x: number, k: number, dy: number, w: number, wallH: number, h: number, win: boolean) => {
      const ov = S(0.12, 0), sd = S(0.08, 0), y = (q: number) => AX + k * q, z0 = ry(dy) - 0.05, ze = z0 + wallH, zt = z0 + h, at = (zz: number) => ((RIDGE - zz) * (5.57 + o)) / (RIDGE - z) - 0.05
      const f = k < 0 ? wall(x - w / 2, y(dy), x + w / 2, y(dy)) : wall(x + w / 2, y(dy), x - w / 2, y(dy))
      const front: Contour = wallH ? [[0, z0], [w, z0], [w, ze], [w / 2, zt], [0, ze]] : [[0, z0], [w, z0], [w / 2, zt]], hs: Contour[] = []
      if (win) { const r = K.rect(w * 0.26, w * 0.74, z0 + 0.15, ze + 0.05); K.reveal(slate, f, r, 0, r, -0.18); K.fill(glass, f, r, -0.18); hs.push(r) }
      K.plate(slate, f, front, hs); const g = (s: number, zz: number, q: number): V3 => { const [a1] = [f.at(s, zz, 0)]; return [a1[0], y(q), zz] }
      if (wallH) { K.tri(slate, g(0, ze, dy), g(0, ze, at(ze)), g(0, z0, dy)); K.tri(slate, g(w, ze, at(ze)), g(w, ze, dy), g(w, z0, dy)) }
      const e = (wallH ? ze : z0) + S(0, 0.1), T: V3 = g(w / 2, zt, dy + ov), B: V3 = g(w / 2, zt, at(zt)), l = g(-sd, e - 0.1, dy + ov), r2 = g(w + sd, e - 0.1, dy + ov), lb = g(-sd, e - 0.1, at(e - 0.1)), rb = g(w + sd, e - 0.1, at(e - 0.1))
      K.quad(slate, l, T, B, lb); K.quad(slate, T, r2, rb, B)
      if (hi) { const u = (v: V3): V3 => [v[0], v[1], v[2] - 0.1]; K.quad(slate, u(T), T, l, u(l)); K.quad(slate, T, u(T), u(r2), r2); K.quad(slate, u(l), u(lb), u(B), u(T)); K.quad(slate, u(T), u(B), u(rb), u(r2)); K.quad(slate, u(l), l, lb, u(lb)); K.quad(slate, r2, u(r2), u(rb), rb) }
    }
    const lowRow = [-18.4, -11.8, -5.3, 1.3, 7.8, 14.4, 20.9], up = [-21.8, -14.9, -8.6, -1.9, 4.5, 11.2, 17.8]
    for (const x of lowRow) { dormer(x, -1, 4.45, 0.95, 0.95, 2.1, hi); if (x < 20) dormer(x, 1, 4.45, 0.95, 0.95, 2.1, hi) }
    if (hi) for (const k of [-1, 1]) for (const x of up) dormer(x, k, 1.95, 0.75, 0, 0.6, false)
    // ridge turret over the crossing
    K.block(slate, 6.75, 7.65, AX - 0.45, AX + 0.45, 26.3, 28.5); K.spire(slate, K.sq(7.2, AX, 0.45), 28.45, [7.2, AX, 29.6], { over: 0.18 })
    if (hi) { const x = 36.1; const zz = RIDGE - ((x - 32.5) * (RIDGE - z)) / 6; K.block(slate, x - 0.6, x + 0.35, AX - 0.35, AX + 0.35, zz - 0.8, zz + 0.45); K.gableRoof(slate, x - 0.9, x + 0.45, AX - 0.45, AX + 0.45, zz + 0.4, zz + 0.9, 'x', 0.08) }
  }

  // ======================================================================== the two choir towers
  for (const [C, k] of [[[[26.39, -8.38], [30.5, -8.03], [30.15, -3.92], [26.04, -4.27]], 0], [[[25.43, 5.7], [29.64, 5.28], [29.95, 9.46], [25.74, 9.88]], 2]] as [XY[], number][]) {
    const cx = C.reduce((a, p) => a + p[0], 0) / 4, cy = C.reduce((a, p) => a + p[1], 0) / 4, F = K.walls(C, true), low1 = [[0, 2.3], [2.3, 10.4], [10.4, 19.3], [19.3, 26]]
    F.forEach((f, i) => {
      const w = f.w, m = w / 2, inner = i === (k ? 0 : 2), zs = i === 1 || i === 3 ? [7.2, 13, 16.4, 20.9, 23.5] : [13, 16.4, 20.9, 23.5]
      if (!inner) {
        K.plate(trim, f, K.whole(f, 0, 2.3, 0.15), [], 0.15); K.quad(trim, f.at(f.l(0.15), 2.3, 0.15), f.at(f.r(0.15), 2.3, 0.15), f.at(f.r(0), 2.6, 0), f.at(f.l(0), 2.6, 0))
      }
      if (i !== 3) for (const [a, b] of low1.slice(1)) {
        const hs = hi && !inner ? zs.filter((z) => z > a && z < b).map((z) => slit(f, m, z, z + 0.85, 0.3)) : [], z0 = a === 2.3 ? 2.6 : a
        if (a === 10.4 && hi && !inner) quoined(f, z0, b, hs, { q: 0.5, dark: trim, pitch: 1.3 }); else K.plate(stone, f, K.whole(f, z0, b), hs)
      } else { const hs = hi ? zs.map((z) => slit(f, m, z, z + 0.85, 0.3)) : []; K.plate(stone, f, K.whole(f, 2.6, 26), hs) }
      // belfry stage
      const g = i === k, hs: Contour[] = []
      if (g) { // the window with tracery on the outer side
        const o = K.pointed(m, 1.9, 26.35, 28.7, 1.45, S(5, 2)), q = [-1, 1].map((e) => K.rect(m + e * 0.46 - 0.2, m + e * 0.46 + 0.2, 27.1, 28.45))
        K.reveal(trim, f, o, 0, o, -0.2)
        if (hi) {
          const l = [-1, 1].map((e) => K.pointed(m + e * 0.46, 0.7, 26.45, 28.35, 0.6, 3)); K.plate(trim, f, o, [...l, K.roundel(m, 29.28, 0.3, 8, 4)], -0.2)
          l.forEach((h, j) => { K.reveal(trim, f, h, -0.2, h, -0.36); K.plate(stone, f, h, [q[j]], -0.36); K.reveal(trim, f, q[j], -0.36, q[j], -0.6); K.fill(slate, f, q[j], -0.6) })
          const r = K.roundel(m, 29.28, 0.3, 8, 4); K.reveal(trim, f, r, -0.2, r, -0.36); K.fill(slate, f, r, -0.36)
        } else { K.plate(trim, f, o, q, -0.2); q.forEach((h) => { K.reveal(trim, f, h, -0.2, h, -0.5); K.fill(slate, f, h, -0.5) }) }
        hs.push(o)
      } else if (hi && !inner) hs.push(slit(f, m, 28.3, 29.2, 0.3))
      if (hi) for (const e of [-1, 1]) hs.push(slit(f, m + e * w * 0.125, 31.1, 31.95, 0.26))
      K.plate(stone, f, K.whole(f, 26, 33.1), hs)
      // four hanging arches on long shafts
      hang(trim, f, 0, w, 33.35, 32.75, 30.7, S(4, 3), { d: 0.2, leg: 0.24, rise: 0.55, seg: S(4, 1), mitre: [true, true] })
      // the open parapet
      K.plate(stone, f, [[f.l(0.2), 33.35], [f.r(0.2), 33.35], [f.r(0.2), 33.95], [f.l(0.2), 33.95]], [], 0.2); K.quad(trim, f.at(f.l(0), 33.35, 0), f.at(f.r(0), 33.35, 0), f.at(f.r(0.2), 33.35, 0.2), f.at(f.l(0.2), 33.35, 0.2))
      const W0 = f.l(0.2), W1 = f.r(0.2), n = S(8, 2), ho = Array.from({ length: n }, (_, j) => hi ? K.pointed(W0 + ((W1 - W0) * (j + 0.5)) / n, ((W1 - W0) / n) * 0.62, 34.12, 34.72, 0.36, 3) : K.rect(W0 + ((W1 - W0) * (j + 0.2)) / n, W0 + ((W1 - W0) * (j + 0.8)) / n, 34.12, 34.95))
      if (hi) pierced(trim, f, [[W0, 33.95], [W1, 33.95], [W1, 35.15], [W0, 35.15]], ho, -0.02, 0.2)
      else { K.plate(trim, f, K.rect(W0, W1, 33.95, 35.15), ho, 0.2); for (const h of ho) { K.fill(slate, f, h, 0.02) } const g2 = wall(...(f.at(W1, 0, 0).slice(0, 2) as XY), ...(f.at(W0, 0, 0).slice(0, 2) as XY)); K.plate(trim, g2, K.rect(0, g2.w, 33.95, 35.4)) }
    })
    for (const z of hi ? [10.4, 19.3, 26] : [19.3, 26]) K.moulding(trim, C, true, string(z, 0.2, 0.45), false)
    const up = (d: number, z: number) => F.map((f): V3 => f.at(f.l(d), z, d)), q = (z: number) => { const r = up(0.2, z); K.quad(slate, r[0], r[1], r[2], r[3]) }; q(34)
    K.moulding(trim, C, true, hi ? [[0.18, 35.1], [0.3, 35.2], [0.3, 35.4], [-0.1, 35.4], [-0.1, 35.1], [0.18, 35.1]] : [[0.18, 35.1], [0.3, 35.4], [0, 35.4]])
    K.spire(slate, K.ngon(cx, cy, 1.45), 34.02, [cx, cy, 45], { over: 0 }); knob(trim, cx, cy, 44.9, 45.6, 0.22); K.finialCross(trim, cx, cy, 45.7, 2.5, 1.0, S(0.1, 0.16))
    if (hi) for (const f of F) { // small beasts at the corners
      const [x, y] = f.at(f.l(0.2), 0, 0.2), u = [(x - cx) / 2.9, (y - cy) / 2.9]; post(trim, x + u[0] * 0.15, y + u[1] * 0.15, [[0.05, 30.35], [0.2, 30.6], [0.2, 30.85], [0.05, 31]], Math.atan2(u[1], u[0]) + Math.PI / 4)
    }
  }

  // ======================================================================== aisles, buttresses, flyers
  const SA = -10.58, NA = 11.75, za = 9.65
  {
    const f = wall(-26.9, SA, 2.4, SA), X = (x: number) => x + 26.9, g = wall(2.4, NA, -26.9, NA)
    K.plate(stone, f, K.whole(f, 0, za), [[-22.1, 2.5], [-16.05, 2.3], [-6.5, 2.5], [-0.75, 2.5]].map(([x, w]) => gw(f, X(x), w, 4.1, 6.7, 1.95)))
    K.plate(stone, g, K.whole(g, 0, za), [[-22.2, 2.5], [-7.4, 2.2], [-0.8, 2.2]].map(([x, w]) => gw(g, 2.4 - x, w, 6.3, 7.4, 1.6)))
    for (const h of [f, g]) { K.bar(trim, h, [0, za - 0.25], [h.w, za - 0.25], 0.25, 0, 0.28) }
    if (hi) { K.moulding(trim, [[-26.9, -5.7], [-26.9, SA], [-13.62, SA]], false, string(3.7, 0.12, 0.25)); K.moulding(trim, [[-9.03, SA], [2.33, SA]], false, string(3.7, 0.12, 0.25)) }
    // the sloping west walls
    const a = wall(-26.9, S0, -26.9, SA), b = wall(-26.9, NA, -26.9, N0), hw = 12.4
    K.plate(stone, a, [[0, 0], [a.w, 0], [a.w, za + 0.6], [0, hw + 0.1]], [gw(a, 2.95, 2.4, 4.1, 6.7, 2.0)]); K.plate(stone, b, [[0, 0], [b.w, 0], [b.w, hw + 0.1], [0, za + 0.6]], [gw(b, 2.75, 2.4, 4.1, 6.7, 2.0)])
    slabX(trim, -27, -26.37, [[SA - 0.25, za + 0.45], [SA - 0.25, za + 0.75], [S0 + 0.12, hw + 0.25], [S0 + 0.12, hw - 0.05]]); slabX(trim, -27, -26.37, [[NA + 0.25, za + 0.45], [NA + 0.25, za + 0.75], [N0 - 0.12, hw + 0.25], [N0 - 0.12, hw - 0.05]])
    slabX(stone, -26.85, -26.45, [[SA, za - 0.1], [SA, za + 0.55], [S0, hw + 0.05], [S0, 10]]); slabX(stone, -26.85, -26.45, [[NA, za - 0.1], [NA, za + 0.55], [N0, hw + 0.05], [N0, 10]])
    // roofs in brown sheet metal
    K.roofSlab(rust, [[-26.7, SA - 0.38, za + 0.12], [2.5, SA - 0.38, za + 0.12], [2.5, S0 + 0.1, 11.0], [-26.7, S0 + 0.1, 11.0]], 0.2)
    K.roofSlab(rust, [[2.5, NA + 0.38, za + 0.12], [-26.7, NA + 0.38, za + 0.12], [-26.7, N0 - 0.1, 11.1], [2.5, N0 - 0.1, 11.1]], 0.2)
    // piers with their flying buttresses
    for (const x of [-25.6, -19.05, -11.65, -4.17]) for (const k of [-1, 1]) {
      const y0 = k < 0 ? S0 : N0, y = (o: number) => y0 + k * o, e = 0.5, o1 = 4.75, o2 = k < 0 ? 6.95 : 6.75, zt = 13.7
      const lo = Math.min(y(o1), y(o2)), hiY = Math.max(y(o1), y(o2))
      const chapel = k < 0 && x === -11.65
      { const R = (z: number): V3[] => [[x - e, lo, z], [x + e, lo, z], [x + e, hiY, z], [x - e, hiY, z]]; trim.loft([R(chapel ? 7 : 0), R(zt)]) } if (hi) { K.gableRoof(trim, x - e - 0.1, x + e + 0.1, lo - 0.1, hiY + 0.1, zt - 0.08, zt + 0.6, 'y', 0.2); K.tri(trim, [x - e, lo, zt], [x + e, lo, zt], [x, lo, zt + 0.55]); K.tri(trim, [x + e, hiY, zt], [x - e, hiY, zt], [x, hiY, zt + 0.55]) }
      else { const a = (u: number, v: number): V3 => [x + u * e, v, zt], t = (v: number): V3 => [x, v, zt + 0.65], l = lo, h = hiY; K.quad(trim, a(1, l), a(1, h), t(h), t(l)); K.quad(trim, a(-1, h), a(-1, l), t(l), t(h)); K.tri(trim, a(-1, l), a(1, l), t(l)); K.tri(trim, a(1, h), a(-1, h), t(h)) }
      if (!chapel && hi) { const f1 = k < 0 ? wall(x - e, y(o2), x + e, y(o2)) : wall(x + e, y(o2), x - e, y(o2)); buttress(trim, f1, -0.06, 2 * e + 0.06, [[0.32, 0], [0.32, 3.6], [0, 4.3]]) }
      const under: XY[] = Array.from({ length: S(6, 2) }, (_, i): XY => { const t = (i / (S(6, 2) - 1)) * (Math.PI / 2); return [y(0.7 + (o1 - 0.7) * Math.sin(t)), 9.9 + 3.6 * Math.cos(t)] })
      if (hi) slabX(trim, x - e + 0.12, x + e - 0.12, [[y(-0.1), 13.5], ...under, [y(o1 + 0.1), 9.9], [y(o1 + 0.1), 13.0], [y(-0.1), 16.3]])
      else { // underside, back and two cheeks only: the ends are in pier and wall
        const P = [[y(-0.1), 13.5], [y(o1 + 0.1), 9.9], [y(o1 + 0.1), 13.0], [y(-0.1), 16.3]], a = P.map(([v, z]): V3 => [x - 0.38, v, z]), b = P.map(([v, z]): V3 => [x + 0.38, v, z]), Q = (...q: [V3, V3, V3, V3]) => (k > 0 ? K.quad(trim, ...q) : K.quad(trim, q[3], q[2], q[1], q[0]))
        Q(b[0], b[1], b[2], b[3]); Q(a[3], a[2], a[1], a[0]); Q(a[0], a[1], b[1], b[0]); Q(a[2], a[3], b[3], b[2])
      }
    }
  }
  // ---- the chapel on the south side
  {
    const x0 = -13.62, x1 = -9.03, y = -16.08, C: XY[] = [[x0, SA], [x0, y], [x1, y], [x1, SA]], F = K.walls(C), zt = 7.8
    F.forEach((f, i) => {
      const m = f.w / 2, hs = i < 2 ? [gw(f, m, 1.3, 2.4, 4.0, 1.05, 2, 0.16)] : [gw(f, m, 1.3, 2.4, 4.0, 1.05, 2, 0.16)]
      for (const e of hi ? [-0.95, 0.95] : [0]) { const r = K.rect(m + e - S(0.42, 1.2), m + e + S(0.42, 1.2), 5.8, 7.1); K.reveal(trim, f, r, 0, r, -0.25); K.fill(glass, f, r, -0.25); if (hi) K.bar(trim, f, [m + e - 0.42, 6.42], [m + e + 0.42, 6.42], 0.1, -0.25, -0.12, 'e'); hs.push(r) }
      K.plate(stone, f, K.whole(f, 0, zt), hs)
    })
    if (hi) K.moulding(trim, C, false, string(1.9, 0.1, 0.25)); K.moulding(trim, C, false, [[0, zt - 0.3], [0.25, zt - 0.1], [0.25, zt], [0, zt]])
    const z = zt - 0.02, q = 0.4, E: V3[] = [[x0 - q, SA + 0.1, z], [x0 - q, y - q, z], [x1 + q, y - q, z], [x1 + q, SA + 0.1, z]], m = (x0 + x1) / 2, a: V3 = [m, SA + 0.1, 9.35], b: V3 = [m, y + 2, 9.35]
    K.quad(slate, E[0], E[1], b, a); K.tri(slate, E[1], E[2], b); K.quad(slate, E[2], E[3], a, b); K.quad(slate, E[3], E[2], E[1], E[0])
    for (const [x, k] of [[x0, -1], [x1, 1]]) { const u = Math.SQRT1_2, c: XY = [x - k * 0.04, y + 0.04], h = 0.3, f = k < 0 ? wall(c[0] - u * h, c[1] + u * h, c[0] + u * h, c[1] - u * h) : wall(c[0] - u * h, c[1] - u * h, c[0] + u * h, c[1] + u * h); buttress(trim, f, 0, 2 * h, [[0.75, 0], [0.75, 2.8], [0.5, 3.3], [0.5, 4.4], [0, 5.3]], -0.3, !hi) }
  }
  // ---- the transept
  {
    const x0 = 2.33, x1 = 12.43, m = (x0 + x1) / 2, ze = 12.75, zr = 16.35, k = (zr - ze) / 5.05
    const end = (f: Facet, south: boolean) => {
      const w = f.w, c = w / 2, hs: Contour[] = [], z0 = south ? 7.2 : 8.7
      if (south) for (const s of [2.9, 7.2]) { const a = K.arch(s, 2.7, 1.6, 4.3, S(9, 3)); hs.push(K.sink(stone, f, a, 0, 0.2, [], stone, trim)) }
      for (const s of [2.9, 7.2]) { const fr = field(s - 1.75, s + 1.75, south ? 6.85 : 8.2, 12.25, S(6, 3), { seg: S(5, 2), leg: 0.22, corbel: 0.3 }); if (hi) hs.push(K.sink(stone, f, fr, 0, 0.16, [round(f, s, 1.0, z0 + 0.2, 10.9, -0.16)], stone, trim)); else hs.push(round(f, s, 1.0, z0 + 0.2, 10.9)) }
      if (hi) for (const s of [c - 1.35, c + 1.35]) { const o = K.friezeField(s - 0.75, s + 0.75, 13.35, 14.15, 3, { seg: 3, leg: 0.24 }); K.reveal(trim, f, o, 0, o, -0.18); K.fill(slate, f, K.rect(s - 0.75, s + 0.75, 13.35, 14.15), -0.18); hs.push(o) }
      K.plate(stone, f, [[0, 0], [w, 0], [w, ze], [c, zr], [0, ze]], hs)
      K.gableCoping(trim, inward(f, 0.3), c, c + 0.45, ze - 0.45 * k + 0.32, zr + 0.32, 0.34, 0.52)
      if (hi) K.moulding(trim, south ? [[x0, -12.12], [x1, -12.12]] : [[x1, 12.95], [x0, 12.95]], false, string(south ? 6.4 : 7.9, 0.16, 0.35))
      const [x, y] = f.at(c, 0, -0.05); if (hi) post(trim, x, y, [[0.22, zr + 0.1], [0.22, zr + 0.55], [0.1, zr + 0.75]]); K.finialCross(trim, x, y, zr + S(0.6, 0.2), S(1.1, 1.5), 0.7, 0.16, 'x')
    }
    end(wall(x0, -12.12, x1, -12.12), true); end(wall(x1, 12.95, x0, 12.95), false)
    for (const [a, b] of [[[x1, -12.12], [x1, S0]], [[x0, S0], [x0, -12.12]], [[x1, N0], [x1, 12.95]], [[x0, 12.95], [x0, N0]]] as [XY, XY][]) { const f = wall(...a, ...b); ground(f, ze); K.moulding(trim, [a, b], false, [[0, ze - 0.3], [0.28, ze - 0.12], [0.28, ze + 0.02], [0, ze + 0.02]]) }
    for (const [a, b] of [[-12.0, S0 + 0.1], [N0 - 0.1, 12.83]]) K.gableRoof(slate, x0 - 0.38, x1 + 0.38, a, b, ze - 0.38 * k, zr, 'y', 0.2)
  }
  // ---- the low building between transept and south tower, with buttresses
  {
    const y = -10.6, zt = 9.05, f = wall(12.43, y, 27.62, y), e = wall(27.62, y, 27.62, -7.6), X = (x: number) => x - 12.43, C = (o: number): XY[] => [[o, 0], [o, 1.6], [o - 0.14, 1.75], [o - 0.14, 4.9], [o * 0.62, 5.7], [o * 0.62, 6.9], [0, 8.3]]
    K.plate(stone, f, K.whole(f, 0, zt), [14.6, 19.45, 24.6].map((x) => gw(f, X(x), 1.7, 3.6, 6.7, 1.45, 3)))
    K.plate(stone, e, [[0, 0], [e.w, 0], [e.w, 9.5], [0, zt]])
    for (const x of [17.0, 21.95, 27.15]) buttress(stone, f, X(x) - 0.42, X(x) + 0.42, C(1.32), 0, !hi); buttress(stone, e, 0.05, 0.85, C(1.32), 0, !hi)
    K.moulding(trim, [[12.43, y], [27.62, y], [27.62, -7.9]], false, [[0, zt - 0.3], [0.32, zt - 0.08], [0.32, zt + 0.08], [0, zt + 0.08]])
    if (hi) for (const [a, b] of [[12.43, 16.55], [17.45, 21.5], [22.4, 26.7]]) K.moulding(trim, [[a, y], [b, y]], false, string(3.0, 0.12, 0.25))
    K.roofSlab(rust, [[12.52, y - 0.42, zt + 0.2], [28.0, y - 0.42, zt + 0.2], [28.0, S0 + 0.1, 9.95], [12.52, S0 + 0.1, 9.95]], 0.18)
  }
  // ---- the chapel in the north-east corner
  {
    const P: XY[] = [[19.25, N0 - 0.1], [19.35, 10.4], [18.3, NA], [12.4, NA]], F = K.walls(P), zt = 9.95
    F.forEach((f, i) => K.plate(stone, f, i ? K.whole(f, 0, zt) : [[0, 0], [f.w, 0], [f.w, zt + 0.05], [0, 10.9]], i === 0 ? [gw(f, 2.2, 1.3, 4.6, 7.0, 1.1, 2)] : []))
    K.moulding(trim, P, false, [[0, zt - 0.3], [0.3, zt - 0.08], [0.3, zt], [0, zt]]); K.roofSlab(rust, [[19.54, N0 - 0.1, 11.0], [19.75, 10.5, zt + 0.25], [18.45, NA + 0.42, zt + 0.1], [12.4, NA + 0.42, zt + 0.1], [12.4, N0 - 0.1, 11.0]], 0.2)
  }
  // ---- the south walk of the cloister along the north aisle
  {
    const x0 = -14.3, x1 = 6.38, y = 16.5, P: XY[] = [[x1, 12.9], [x1, y], [x0, y], [x0, NA]], F = K.walls(P), zt = 4.75, n = 5
    F.forEach((f, i) => {
      const hs: Contour[] = []; if (i === 1) for (let j = 0; j < n; j++) hs.push(gothic({ frame: trim, glass: slate }, f, 0, { c: (f.w * (j + 0.5)) / n, w: 2.5, z0: 1.55, zs: 2.75, rise: 1.45, n: 4, seg: S(5, 2), trace: hi, bar: 0.12 }))
      K.plate(stone, f, i === 1 ? K.whole(f, 0, zt) : [[0, 0], [f.w, 0], [f.w, i ? 5.64 : zt - 0.02], [0, i ? zt - 0.02 : 5.45]], hs)
      if (i === 1 && hi) for (let j = 1; j < n; j++) buttress(stone, f, (f.w * j) / n - 0.3, (f.w * j) / n + 0.3, [[0.6, 0], [0.6, 2.8], [0, 4]])
    })
    K.roofSlab(slate, [[x1 + 0.3, y + 0.35, zt + 0.1], [x0 - 0.3, y + 0.35, zt + 0.1], [x0 - 0.3, NA - 0.1, 5.75], [x1 + 0.3, NA - 0.1, 5.75]], 0.2)
  }

  return [
    { part: stone, material: finish('tuff-stone', 0xc5b294) },
    { part: trim, material: finish('trachyte-trim', 0x877a69) },
    { part: slate, material: finish('slate-and-basalt', 0x5b5d62) },
    { part: rust, material: finish('brown-copper-and-louvres', 0xa07f6c) },
    { part: glass, material: PALETTE.window },
    { part: gold, material: finish('gilded-metal', 0xd2ae5c) },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-severin.glb', 6450, 247e3], [true, 'cologne-st-severin.detail.glb', 38000, 1.43e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Severin', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
