/**
 * Gürzenich, Köln: the merchants' and dance hall of 1441-47 with its
 * battlements, corner turrets and hipped roof, the foyer wing of 1952-55
 * (Karl Band, Rudolf Schwarz) that wraps round the ruin of Alt St. Alban, and
 * the glass lift tower on the south side.
 *
 * Frame: x along the hall's long side (east), y north, z up; bearing 357.7
 * (from the OSM outline). Anchor 6.958463, 50.936691.
 *
 * Sources
 * - Plan: OpenStreetMap way/334084497, lift tower way/334084693 (ODbL).
 * - Heights, roofs, setbacks, lift tower: Geobasis NRW surface model, terrain
 *   model and orthophoto (https://www.wcs.nrw.de/geobasis/wcs_nw_dom,
 *   .../wcs_nw_dgm, https://www.wms.nrw.de/geobasis/wms_nw_dop; dl-de/zero-2-0).
 * - Photos, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:
 *   "Gürzenich Anbau Westfassade (8575-77).jpg", "Gürzenich Köln - Südseite-4864.jpg",
 *   "Gürzenich mit Aufzug (9099 100 101).jpg",
 *   "Gürzenich Köln - 3 Kronen in der Fassade-2391.jpg" (Raimond Spekking, CC BY-SA 4.0)
 *   "Gürzenich Ostfassade (8834-36).jpg" (Raymond - Raimond Spekking, CC BY-SA 3.0)
 *   "Köln, Gürzenich -- 2014 -- 1893.jpg" (Dietmar Rabich, CC BY-SA 4.0)
 *   "Bâtiment Gürzenich - Cologne (DEA2) - 2026-09-29 - 3.jpg", 5 (Chabe01, CC BY-SA 4.0)
 *   "Gürzenich.jpg" (Yair-haklai, CC BY-SA 4.0)
 *   "Cologne Gürzenich night.jpg" (Pedelecs, CC BY-SA 3.0), night
 *
 * Measured: plan, ridge (27.0 m) and roof slopes, wing and penthouse heights,
 * lift tower (17.4 m).
 * Read from photos scaled on the plan: strings at 9.2 and 14.7 m, battlements
 * 18.4 / 20.0 m, turrets 22.2 m, every window of the south, east and west
 * fronts, the wing's west front with its pierced concrete panels, colours.
 * Estimated: the ground floor of the wing's east front, its windows towards the
 * ruin's court, the lift's stairs, and
 * the windows of the west front's ground floor (seen only at a slant).
 * Simplified: the shield groups over the doors, the blackletter G and K.
 * Left out: Alt St. Alban (way/25048555), a church ruin of its own that only
 * touches the wing; the trees and the wall on the square.
 *
 * Ground: the streets fall from z = 1.9 in the west to 0 in the east, and the map's
 * terrain falls the same way (5.2 to 3.3 m above its lowest point nearby), so
 * no LIFT is needed. Heights count from 49.9 m a.s.l. Walls run to y = 0.
 *
 * Night: the hall is floodlit in warm light on all sides, its windows lit;
 * the wing gets only stray light and the glass of the lift stays dark.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { closeUp, roomFor } from './close-backs'
import { dropHidden } from './cologne-rathaus'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'

const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 4.3) * 43758.5453; return x - Math.floor(x) }
const X0 = -30.0, X1 = 24.45, Y0 = -25.67, Y1 = -1.75 // the hall
const S1 = 9.2, S2 = 14.7, SOLE = 18.4, TOP = 20.0

const sides = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => c.forEach((a, i) => { const b = c[(i + 1) % c.length]; K.quad(p, f.at(...a, d0), f.at(...b, d0), f.at(...b, d1), f.at(...a, d1)) })
const slab = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => { sides(p, f, c, d0, d1); K.fill(p, f, c, d1) }
/** A square rod between two points. */
function rod(p: Part, a: V3, b: V3, r: number, caps = true) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...u), h = Math.hypot(u[0], u[1])
  const s: V3 = h < 1e-6 ? [r, 0, 0] : [(-u[1] / h) * r, (u[0] / h) * r, 0], t: V3 = [(u[1] * s[2] - u[2] * s[1]) / l, (u[2] * s[0] - u[0] * s[2]) / l, (u[0] * s[1] - u[1] * s[0]) / l]
  const q = (c: V3): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [c[0] + s[0] * i + t[0] * j, c[1] + s[1] * i + t[1] * j, c[2] + s[2] * i + t[2] * j])
  const A = q(a), B = q(b); for (let i = 0; i < 4; i++) K.quad(p, A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]); if (!caps) return; K.quad(p, B[0], B[1], B[2], B[3]); K.quad(p, A[3], A[2], A[1], A[0])
}

export function build(hi: boolean) {
  const stone = new Part(), brick = new Part(), white = new Part(), slate = new Part(), win = new Part(), glass = new Part()
  const S = (n: number, low: number) => (hi ? n : low)
  const box = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, skip = '') => K.bar(p, f, [s0, z0], [s1, z0], z1 - z0, d0, d1, skip)

  const rear = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d: number) => K.quad(p, f.at(s1, z0, d), f.at(s0, z0, d), f.at(s0, z1, d), f.at(s1, z1, d))

  // ------------------------------------------------------------------ the hall's walls
  /** A stone-framed window of `n` lights with a transom; returns its hole. */
  const cross = (f: Facet, c: number, n: number, z0: number, z1: number, tr: number, w = n === 2 ? 2.15 : 1.0): Contour => {
    const q = K.rect(c - w / 2, c + w / 2, z0, z1), D = -0.34
    K.reveal(stone, f, q, 0, q, D); K.fill(win, f, q, D)
    if (n === 2) box(stone, f, c - 0.09, c + 0.09, z0, z1, D, -0.1, 'et')
    if (tr && (hi || n === 2)) box(stone, f, c - w / 2, c + w / 2, tr - 0.09, tr + 0.09, D, -0.12, 'e')
    if (hi && z0 < S1) { box(stone, f, c - w / 2 - 0.12, c + w / 2 + 0.12, z0 - 0.2, z0, 0, 0.1); box(stone, f, c - w / 2 - 0.12, c + w / 2 + 0.12, z1, z1 + 0.22, 0, 0.06) }
    return q
  }
  /** An upright rib of the blind tracery, and the little cusps that spring from it under each rail. */
  const rib = (f: Facet, s: number, z0: number, z1: number, l = true, r = true) => {
    box(stone, f, s - 0.075, s + 0.075, z0, z1, 0, 0.18, 't')
    for (const e of [l ? -1 : 0, r ? 1 : 0]) if (e) {
      const a = f.at(s + e * 0.06, z1 - 0.62, 0.02), b = f.at(s + e * 0.5, z1, 0.08), c = f.at(s + e * 0.06, z1, 0.1), a0 = f.at(s + e * 0.06, z1 - 0.62, 0), b0 = f.at(s + e * 0.5, z1, 0)
      if (e > 0) { K.tri(stone, a, b, c); K.quad(stone, a0, b0, b, a) } else { K.tri(stone, a, c, b); K.quad(stone, b0, a0, a, b) }
    }
  }
  /** One of the tilted stone shields with the three crowns of Köln. */
  const crowns = (f: Facet, c: number) => {
    const t = 0.09, R = (s: number, z: number): XY => [c + s * Math.cos(t) + z * Math.sin(t) * -1, 13.0 + s * Math.sin(t) + z * Math.cos(t)]
    slab(stone, f, [R(-0.4, -0.75), R(0.4, -0.75), R(0.44, 0.2), R(-0.44, 0.2)], 0, 0.14); slab(stone, f, [R(-0.44, 0.2), R(0.44, 0.2), R(0.4, 0.68), R(-0.4, 0.68)], 0, 0.2)
    for (const i of [-1, 0, 1]) slab(slate, f, [R(i * 0.26 - 0.08, 0.26), R(i * 0.26 + 0.08, 0.26), R(i * 0.26 + 0.12, 0.6), R(i * 0.26, 0.5), R(i * 0.26 - 0.12, 0.6)], 0.2, 0.3)
  }
  /** The parapet over the upper string: merlons between the gaps `cut` ([centre, width]); `high` raises pieces to a chimney. */
  const battlement = (f: Facet, cut: [number, number][], high: [number, number][] = []) => {
    let a = 0
    for (const [c, w] of [...cut, [f.w + 9, 18] as [number, number]]) {
      const b = Math.min(f.w, c - w / 2)
      box(stone, f, a, b, SOLE, TOP, -0.5, 0, 't'); K.quad(stone, f.at(b, SOLE, -0.5), f.at(a, SOLE, -0.5), f.at(a, TOP, -0.5), f.at(b, TOP, -0.5))
      const o = S(0.06, 0); box(slate, f, a - o, b + o, TOP, TOP + 0.16, -0.5 - o, o); K.quad(slate, f.at(b + o, TOP, -0.5 - o), f.at(a - o, TOP, -0.5 - o), f.at(a - o, TOP + 0.16, -0.5 - o), f.at(b + o, TOP + 0.16, -0.5 - o))
      if (hi && b < f.w) for (const [s, e] of [[b, 1], [c + w / 2, -1]]) box(slate, f, Math.min(s, s + e * 0.07), Math.max(s, s + e * 0.07), SOLE + 0.05, TOP, -0.57, 0.05), rear(slate, f, Math.min(s, s + e * 0.07), Math.max(s, s + e * 0.07), SOLE - 0.06, TOP, -0.57) // their slate-clad cheeks
      if (hi && b < f.w) box(slate, f, b, c + w / 2, SOLE - 0.06, SOLE + 0.08, -0.57, 0.07), rear(slate, f, b, c + w / 2, SOLE - 0.06, SOLE + 0.08, -0.57)
      a = c + w / 2
    }
    for (const [s0, s1] of high) { box(stone, f, s0, s1, 19.8, 21.35, -0.9, 0.13); K.quad(stone, f.at(s1, 19, -0.9), f.at(s0, 19, -0.9), f.at(s0, 21.35, -0.9), f.at(s1, 21.35, -0.9)); box(slate, f, s0 - 0.08, s1 + 0.08, 21.35, 21.5, -0.98, 0.21); K.quad(slate, f.at(s1 + 0.08, 21.35, -0.98), f.at(s0 - 0.08, 21.35, -0.98), f.at(s0 - 0.08, 21.5, -0.98), f.at(s1 + 0.08, 21.5, -0.98)) }
    K.quad(stone, f.at(0, SOLE, 0), f.at(f.w, SOLE, 0), f.at(f.w, SOLE, -0.5), f.at(0, SOLE, -0.5)); K.quad(stone, f.at(f.w, 17, -0.5), f.at(0, 17, -0.5), f.at(0, SOLE, -0.5), f.at(f.w, SOLE, -0.5))
  }
  const [so, ea, no, we] = K.walls([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], true)
  // the two short fronts: doors at both ends, four cross windows between, six above under a wall of blind tracery
  for (const [f, g] of [[ea, 0], [we, 2.32]] as [Facet, number][]) {
    const holes: Contour[] = [], up = [2.95, 6.55, 10.15, 13.75, 17.35, 20.95]
    for (const c of up) holes.push(cross(f, c, 2, 9.45, 14.3, 12.3))
    for (const c of up.slice(1, 5)) holes.push(g ? cross(f, c, 2, 3.4, 6.2, 5.2, 1.7) : cross(f, c, 2, 1.75, 5.5, 4.15))
    for (const c of [3.0, 21.0]) {
      const a = K.pointed(c, 3.1, g + 0.02, g + 3.1, 1.75, S(4, 2)), b = K.pointed(c, 2.25, g + 0.02, g + 3.05, 1.3, S(4, 2))
      K.reveal(stone, f, a, 0, b, -0.5); K.fill(brick, f, b, -0.5); holes.push(a)
      if (hi) { box(brick, f, c - 1.1, c + 1.1, g + 2.45, g + 2.6, -0.5, -0.38, 'e'); for (const o of [-0.55, 0, 0.55]) box(brick, f, c + o - 0.03, c + o + 0.03, g + 0.02, g + 2.45, -0.5, -0.43, 'et') }
      // the armorial group on its console under a pierced dark canopy
      if (!g) {
        box(stone, f, c - 0.42, c + 0.42, 5.35, 5.6, 0, 0.42)
        slab(white, f, [[c - 0.3, 5.6], [c + 0.3, 5.6], [c + 0.36, 6.35], [c - 0.36, 6.35]], 0.05, 0.36)
        for (const e of hi ? [-1, 1] : []) { slab(stone, f, [[c + e * 0.42 - 0.13, 5.6], [c + e * 0.42 + 0.13, 5.6], [c + e * 0.42 + 0.1, 6.9], [c + e * 0.42 - 0.1, 6.9]], 0.02, 0.28); slab(slate, f, e > 0 ? [[c + 0.6, 5.7], [c + 1.5, 5.25], [c + 1.75, 5.7], [c + 0.7, 6.3]] : [[c - 1.4, 5.3], [c - 0.6, 5.5], [c - 0.7, 6.1], [c - 1.6, 5.75]], 0, 0.1) }
        slab(stone, f, [[c - 0.25, 6.35], [c + 0.25, 6.35], [c, 7.25]], 0.05, 0.3)
        const lo = [f.at(c - 0.78, 7.1, 0), f.at(c - 0.55, 7.1, 0.75), f.at(c + 0.55, 7.1, 0.75), f.at(c + 0.78, 7.1, 0)], t = f.at(c, 9.35, 0.05)
        for (let i = 0; i < 3; i++) K.tri(slate, lo[i], lo[i + 1], t); K.quad(slate, lo[3], lo[2], lo[1], lo[0])
        if (hi) for (const [s, d] of [[-0.78, 0.08], [-0.55, 0.75], [0.55, 0.75], [0.78, 0.08]]) rod(slate, f.at(c + s, 7.0, d), f.at(c + s, 8.3, d), 0.05)
      }
      if (hi && g) box(stone, f, c - 1.65, c + 1.65, g + 4.95, g + 5.05, 0, 0.08)
    }
    if (hi && !g) for (const c of [10.15, 13.75]) holes.push(...[-0.5, 0.5].map((o) => { const q = K.rect(c + o - 0.42, c + o + 0.42, 0.56, 1.3); K.reveal(stone, f, q, 0, q, -0.2); K.fill(slate, f, q, -0.2); return q }))
    K.plate(stone, f, K.whole(f, 0, SOLE), holes)
    battlement(f, [4.75, 8.35, 11.95, 15.55, 19.15].map((c) => [c, 0.98]))
    if (hi) {
      for (let i = 1; i < 19; i++) { const s = 1.15 + i * 1.2 - 0.6; if (s > 1.6 && s < f.w - 1.6) rib(f, s, S2 + 0.1, 18.05); }
      box(stone, f, 1.0, f.w - 1.0, 18.05, 18.2, 0, 0.13, 'e')
      for (const c of [2.95, 6.55, 10.15, 13.75, 17.35, 20.95]) for (const e of [-1, 1]) { rib(f, c + e * 1.24, S1 + 0.15, 14.5, e < 0, e > 0) }
      for (const c of [2.95, 6.55, 10.15, 13.75, 17.35, 20.95]) rib(f, c, 18.2, TOP)
      for (const c of [1.0, 4.75, 8.35, 11.95, 15.55, 19.15, 22.9]) crowns(f, c)
      if (!g) K.moulding(stone, [f.at(12.3, 0, 0), f.at(12.9, 0, 0)].map(([x, y]): XY => [x, y]), false, [[0, 16.6], [0.14, 16.7], [0.14, 17.2], [0, 17.3]])
    }
  }
  { // the long south front: brick between stone ends
    const holes: Contour[] = [], f = so
    for (const [c, n] of [[4.6, 1], [9.0, 2], [13.5, 1], [20.0, 1], [24.5, 2], [29.6, 2], [34.7, 2], [39.4, 1], [45.4, 1], [49.8, 2]]) holes.push(cross(f, c, n, 9.5, 14.3, 12.2))
    for (const [c, n] of [[4.3, 1], [9.2, 2], [14.4, 2], [19.5, 2], [24.5, 2], [29.6, 2], [34.7, 2], [39.7, 2]]) holes.push(cross(f, c, n, 3.05, 5.55, 0, n === 2 ? 2.1 : 1.0))
    for (const c of [45, 49.8]) holes.push(cross(f, c, 2, 1.9, 5.45, 4.3, 2.0))
    if (hi) for (const s of [6.8, 11.8, 15.7, 18.4, 21.9, 25.8, 30.2, 33.2, 37.2, 42.3, 47.4]) { const q = K.rect(s - 0.07, s + 0.07, 7.35, 8.15); K.reveal(stone, f, q, 0, q, -0.2); K.fill(slate, f, q, -0.2); holes.push(q) }
    K.plate(stone, f, K.whole(f, 0, SOLE), holes)
    battlement(f, [4.5, 7.5, 10.4, 13.4, 19.9, 22.9, 31.1, 33.9, 36.9, 39.9, 45.0, 47.7, 50.4].filter((_, i) => hi || i % 2 === 0).map((c) => [c, 0.95]), [[15.6, 17.8], [41.4, 43.2]])
    if (hi) {
      for (const s of [1.75, 2.95, 4.0, 51.4, 52.5]) { if (s < 50 || s > 51) { rib(f, s, S2 + 0.1, 18.05); if (s !== 4.0) rib(f, s, S1 + 0.15, 14.5) } }
      crowns(f, 2.35); crowns(f, 52.0)
      for (const [a, b] of [[1, 4.0], [51.4, f.w - 1]]) { box(stone, f, a, b, 18.05, 18.2, 0, 0.13); box(stone, f, a, b, 12.13, 12.27, 0, 0.1) }
      // boulders of basalt in the foot of the wall
      let i = 0
      for (let r = 0; r < 7; r++) for (let s = 5.2 + (r % 2) * 0.35; s < 52; s += 0.72 + 0.42 * rnd(i)) {
        i++; const z = 0.3 + r * 0.5 + 0.1 * rnd(i + 5), a = 0.29 + 0.1 * rnd(i + 9), b = 0.2 + 0.05 * rnd(i + 3), g = 1.6 - s * 0.028
        if (z < g - 0.1 || z > g + 1.75 || holes.some((q) => s + a > q[0][0] - 0.2 && s - a < q[1][0] + 0.2 && z + b > q[0][1] - 0.25)) continue
        const m = f.at(s, z, 0.13), e = [0, 1, 2, 3, 4].map((k) => { const t = k * 1.2566 + rnd(i + k); return f.at(s + a * Math.cos(t), z + b * Math.sin(t), 0) }); for (let k = 0; k < 5; k++) K.tri(slate, e[k], e[(k + 1) % 5], m)
      }
    }
  }
  K.plain(stone, no, 0, 19.3); K.block(slate, X0 + 0.4, X1 - 0.4, Y1 - 0.42, Y1 + 0.07, 19.2, 19.45)
  for (const z of [S1, S2]) K.moulding(stone, [[X0, Y1], [X0, Y0], [X1, Y0], [X1, Y1]], false, hi ? [[0, z - 0.14], [0.2, z], [0.2, z + 0.06], [0, z + 0.24]] : [[0, z - 0.2], [0.22, z], [0, z + 0.25]])

  // ------------------------------------------------------------------ turrets
  /** A turret over a corner or on the wall: colonnettes on consoles, pointed arches, traceried panels, a dark cap. */
  const turret = (cx: number, cy: number, top: number, flag: boolean) => {
    const R = 1.38, P = (r: number) => K.ngon(cx, cy, r, 8, 0), out = P(R), F = K.walls(out, true), core = P(0.98), L = (q: XY[], z: number): V3[] => q.map(([x, y]) => [x, y, z])
    if (flag || hi) stone.loft([L(core, 14.8), L(core, 19)])
    F.forEach((f, i) => {
      const c = f.w / 2, q = K.pointed(c, 0.78, 17.55, 18.0, 0.85, S(4, 2))
      if (hi) K.reveal(stone, f, q, 0, q, -0.42, false)
      const z1 = flag ? 20.35 : top - 0.02
      if (hi) { // the wall over the arch: its lower edge follows the arch
        const arch = q.slice(1), lower: Contour = [[0, 17.55], q[0], ...arch.slice().reverse(), [f.w, 17.55]].filter((v, k, a) => k === 0 || Math.abs(v[0] - a[k - 1][0]) + Math.abs(v[1] - a[k - 1][1]) > 1e-6) as Contour
        const star = (z: number, h: number) => K.sink(stone, f, [[c, z - h], [c + 0.14, z - h * 0.35], [c + 0.4, z], [c + 0.14, z + h * 0.35], [c, z + h], [c - 0.14, z + h * 0.35], [c - 0.4, z], [c - 0.14, z - h * 0.35]], 0, 0.12)
        K.plate(stone, f, [...lower, [f.w, z1], [0, z1]], [star(19.62, 0.42)]); if (flag) K.plate(stone, f, K.whole(f, z1, top), [star(21.25, 0.72)])
      } else { K.plain(stone, f, 17.55, z1); if (flag) K.plain(stone, f, z1, top) }
      const j = (i + 1) % 8, u0 = L(out, 17.55), v0 = L(core, 17.55); if (!hi) K.quad(stone, u0[j], u0[i], v0[i], v0[j])
      const [x, y] = P(R - 0.16)[i], o = (r: number, z: number): V3[] => K.ngon(x, y, r, 4, i * 0.7854 + 0.3927).map(([a, b]) => [a, b, z])
      if (hi) { stone.loft([o(0.04, 14.75), o(0.18, 15.2), o(0.18, 15.35), o(0.11, 15.5), o(0.11, 17.2), o(0.19, 17.56)]); stone.cap(o(0.19, 17.56), true) } else stone.loft([o(0.05, 14.8), o(0.15, 15.3), o(0.15, 17.6)])
    })
    const cap = P(R + 0.09); if (hi) K.moulding(stone, out, true, [[0, 20.2], [0.12, 20.35], [0, 20.5]].map(([a, z]): [number, number] => [a, flag ? z : z - 1.3]))
    slate.loft([L(cap, top - 0.12), L(cap, top + 0.12)]); K.coneRoof(slate, L(cap, top + 0.12), [cx, cy, top + 0.3], { closed: true }); slate.cap(L(cap, top - 0.12), false)
    if (!flag) return
    rod(slate, [cx, cy, top], [cx, cy, 28.6], S(0.055, 0.09))
    if (hi) for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.7854, x = cx + 1.25 * Math.cos(a), y = cy + 1.25 * Math.sin(a); rod(slate, [x, y, top], [cx, cy, 24.6], 0.03, false); for (const k of [0.35, 0.7]) { const u = x + (cx - x) * k, v = y + (cy - y) * k, z = top + (24.6 - top) * k, q = K.ngon(u, v, 0.08, 4).map(([p, w]): V3 => [p, w, z]); for (let j = 0; j < 4; j++) { K.tri(slate, q[j], q[(j + 1) % 4], [u, v, z + 0.11]); K.tri(slate, q[(j + 1) % 4], q[j], [u, v, z - 0.11]) } } }
    const g = K.walls([[cx, cy], [cx + 0.9, cy + 0.35]])[0], h = (a: number, b: number, p: Part, dz: number) => { const q: Contour = [[a, 25.6 - dz], [b, 25.4 - dz - 0.2], [b, 28.1 - dz * 0.6], [a, 28.4 - dz * 0.3]]; slab(p, g, q, -0.03, 0.03); K.fill(p, { ...g, at: (s, z, d) => g.at(-s, z, -0.03 - d) }, q.map(([s, z]): XY => [-s, z]).reverse(), 0) }
    h(0.08, 0.5, brick, 0); h(0.5, 0.95, white, 0.6)
  }
  const e = 0.55; for (const [x, y] of [[X0 + e, Y0 + e], [X1 - e, Y0 + e], [X1 - e, Y1 - e], [X0 + e, Y1 - e]]) turret(x, y, 22.15, true)
  turret(X0 + 27.0, Y0 - 0.0, 20.35, false)

  // ------------------------------------------------------------------ the hall's roof
  {
    const x0 = X0 + 0.5, x1 = X1 - 0.5, y0 = Y0 + 0.5, y1 = Y1 - 0.5, z = 18.35, A: V3 = [-24.6, -13.85, 27], B: V3 = [19.45, -13.85, 27], a: V3 = [x0, y0, z], b: V3 = [x1, y0, z], c: V3 = [x1, y1, z], d: V3 = [x0, y1, z]
    K.quad(slate, a, b, B, A); K.quad(slate, c, d, A, B); K.tri(slate, b, c, B); K.tri(slate, d, a, A)
    if (hi) { rod(slate, [A[0], A[1], 27], [B[0], B[1], 27], 0.09); for (const [p, q] of [[a, A], [d, A], [b, B], [c, B]]) rod(slate, p, q, 0.08, false)
      for (const [x, y, s] of [[-18, -5.2, 1], [-12, -5.2, 1], [6.3, -5.2, 1], [12.4, -5.2, 1], [-13.6, -21.9, -1], [12.2, -21.9, -1]]) K.block(slate, x - 0.4, x + 0.4, y - 0.7, y + 0.7, 20, s > 0 ? 21.9 : 22.1) }
  }

  // ------------------------------------------------------------------ the post-war wing
  const W = K.walls([[-28.5, 15.33], [-28.5, Y1]])[0], w0 = 4.12, w1 = 5.41, w2 = 5.67, w3 = 11.78, w4 = 12.05, w5 = 13.36, wE = 17.25
  {
    const bands: [number, number][] = [[4.2, 4.57], [7.28, 7.66], [10.34, 10.7], [13.7, 14.2]], rows: [number, number][] = [[1.95, 4.2], [4.57, 7.28], [7.66, 10.34], [10.7, 13.7]]
    K.plate(brick, W, K.whole(W, 0, 13.9), [K.rect(w0, w5, 2.46, 13.8)]); K.reveal(brick, W, K.rect(w0, w5, 2.46, 13.8), 0, K.rect(w0, w5, 2.46, 13.8), -1.05); K.fill(stone, W, K.rect(w0, w5, 2.46, 13.8), -1.05)
    for (const [a, b] of bands) box(white, W, 0, wE, a, b, -0.3, 0.14)
    for (const [a, b] of [[w1, w2], [w3, w4]]) box(white, W, a, b, 0, 13.75, S(-0.86, -0.35), 0.14)
    rows.forEach(([a, b], r) => { // cast panels with slanting glass lozenges
      for (const [s0, s1] of [[w0, w1], [w2, w3], [w4, w5]]) {
        const d = r === 0 && s0 === w2 ? -0.85 : -0.22, q = K.rect(s0, s1, a - (r ? 0.05 : 0.95), b + 0.05), holes: Contour[] = []
        const n = Math.round((s1 - s0) / 0.62)
        if (hi) for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) {
          const c = s0 + ((i + 0.5) * (s1 - s0)) / n, z = a + (b - a) * (0.26 + 0.48 * k) + (i % 2 ? 0.16 : -0.16), m = (i + k) % 2 ? 1 : -1, H = 0.42, O: XY[] = [[-0.27, H], [-0.27, 0.04], [0.08, -H], [0.27, -0.3], [0.2, 0.1]]
          const l = (m > 0 ? O : O.map(([x, y]): XY => [-x, y]).reverse()).map(([x, y]): XY => [c + x, z + y]); K.reveal(stone, W, l, d, l, d - 0.12); K.fill(win, W, l, d - 0.12); holes.push(l)
        } else if (r) { const l = K.rect(s0 + (s1 - s0) * 0.25, s1 - (s1 - s0) * 0.25, a + 0.6, b - 0.6); K.reveal(stone, W, l, d, l, d - 0.12); K.fill(win, W, l, d - 0.12); holes.push(l) }
        K.plate(stone, W, q, holes, d)
      }
    })
    // terrace with its railing, the set-back glazed storey
    K.quad(slate, [-28.4, Y1, 14.08], [-26.2, Y1, 14.08], [-26.2, 15.33, 14.08], [-28.4, 15.33, 14.08])
    for (const z of [14.35, 15.1]) box(slate, W, 0, wE, z, z + 0.06, 0.02, 0.08)
    if (hi) { const n = 13, p = wE / n; for (let i = 0; i <= n; i++) rod(slate, W.at(i * p, 14.15, 0.05), W.at(i * p, 15.15, 0.05), 0.03); for (let i = 0; i < n; i++) { rod(slate, W.at(i * p, 14.4, 0.05), W.at((i + 1) * p, 15.12, 0.05), 0.02, false); rod(slate, W.at(i * p, 15.12, 0.05), W.at((i + 1) * p, 14.4, 0.05), 0.02, false) } }
    const f = K.walls([[-26.3, 15.33], [-26.3, Y1]])[0], holes: Contour[] = []
    for (const [a, b] of [[1.1, 5.7], [6.1, 11.6], [12.0, 16.4]]) { const q = K.rect(a, b, 14.35, 17.3); K.reveal(white, f, q, 0, q, -0.25); K.fill(win, f, q, -0.25); holes.push(q); if (hi) for (const k of [0.25, 0.5, 0.75]) box(slate, f, a + (b - a) * k - 0.04, a + (b - a) * k + 0.04, 14.35, 17.3, -0.25, -0.12, 'et') }
    K.plate(white, f, K.whole(f, 13.8, 17.8), holes); box(slate, f, 0, f.w, 17.75, 18.0, -0.3, 0.2)
    // roofs: a slope behind the parapet, the flat middle, the white penthouse and its bridge into the hall's roof
    K.quad(slate, [-26.4, Y1 - 0.25, 18], [-20, Y1 - 0.25, 19], [-20, 15.33, 19], [-26.4, 15.33, 18])
    K.quad(slate, [-20, Y1 - 0.25, 19], [18.8, Y1 - 0.25, 19], [18.8, 14.7, 19], [-20, 14.7, 19])
    const n1 = K.walls([[-14.1, 14.6], [-28.5, 15.33]])[0]; K.plate(brick, n1, [[0, 0], [n1.w, 0], [n1.w, 14.2], [12.2, 14.2], [12.2, 18], [5.9, 19], [0, 19]]); for (const [a, b] of bands.slice(1)) box(white, n1, 0, n1.w, a, b, 0, 0.12)
    const n2 = K.walls([[7.4, 14.6], [-14.1, 14.6]])[0]; const h2: Contour[] = []; if (hi) for (const z of [5.0, 8.4, 11.8, 15.2]) for (let s = 13.4; s < 20.8; s += 2.1) { const q = K.rect(s - 0.65, s + 0.65, z, z + 1.6); K.reveal(white, n2, q, 0, q, -0.25); K.fill(win, n2, q, -0.25); h2.push(q) }
    K.plate(brick, n2, K.whole(n2, 0, 19), h2); K.quad(slate, [-20, 14.55, 19], [-14.1, 14.55, 19], [-14.1, 14.85, 19], [-20, 15.1, 19])
    K.block(brick, -5.4, 3.2, 14.4, 17.1, 0, 17.9); K.block(slate, -5.5, 3.3, 14.5, 17.2, 17.8, 18.1)
    const pent = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => { K.block(white, x0, x1, y0, y1, z0, z1); K.quad(slate, [x0 + 0.35, y0 + 0.35, z1 + 0.06], [x1 - 0.35, y0 + 0.35, z1 + 0.06], [x1 - 0.35, y1 - 0.35, z1 + 0.06], [x0 + 0.35, y1 - 0.35, z1 + 0.06]); if (hi) K.walls([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]).forEach((g) => box(white, g, 0, g.w, z1 - 0.1, z1 + 0.25, -0.35, 0.06)) }
    pent(-19.2, 7.3, -2.05, 10.7, 18.9, 24.95); pent(-8.6, 2.5, -10.4, -1.4, 19.5, 24.3)
    if (hi) { // ribbed white cladding and plant
      for (const g of K.walls([[7.3, -2.05], [7.3, 10.7], [-19.2, 10.7], [-19.2, -2.05]])) for (let z = 20; z < 24.5; z += 0.75) box(white, g, 0, g.w, z, z + 0.3, 0, 0.09)
      for (const [x, y] of [[-14.5, 2], [-11, 2], [-5, 8], [-1, 8], [3, 3], [-9, 1.4]]) K.block(white, x - 0.6, x + 0.6, y - 0.8, y + 0.8, 24.95, 25.8)
    }
  }
  { // the east arm: long banded brick front under a zinc roof that slopes to the street
    const a: XY = [23.0, Y1], b: XY = [23.5, 36.75], f = K.walls([a, b])[0], E = 14.35, holes: Contour[] = []
    for (const [z0, z1] of [[5.9, 7.0], [9.4, 10.4]]) { // two strips of glass
      const q = K.rect(1.2, f.w - 1.2, z0, z1); K.reveal(white, f, q, 0, q, -0.3); K.fill(win, f, q, -0.3); holes.push(q)
      if (hi) for (let s = 2.6; s < f.w - 1.3; s += 1.4) box(white, f, s - 0.05, s + 0.05, z0, z1, -0.3, -0.12, 'et')
    }
    for (const c of [6, 12, 18, 24, 30]) { const q = K.rect(c - 1.9, c + 1.9, 0.02, 2.9); K.reveal(white, f, q, 0, q, -0.4); K.fill(win, f, q, -0.4); holes.push(q); if (hi) for (const o of [-0.95, 0, 0.95]) box(white, f, c + o - 0.05, c + o + 0.05, 0.02, 2.9, -0.4, -0.25, 'et') }
    K.plate(brick, f, K.whole(f, 0, E), holes)
    for (const [z, h] of [[3.45, 0.32], [5.6, 0.3], [7.0, 0.3], [9.1, 0.3], [10.4, 0.3], [13.75, 0.6]]) box(white, f, 0, f.w, z, z + h, 0, 0.14)
    const x0 = 7.3, m = 18.8, lean = (y: number): V3[] => { const x = a[0] + ((y - Y1) / 38.5) * 0.5; return [[m, y, 19], [x - 2.1, y, 16.8], [x + 0.2, y, E]] }, p = lean(Y1), q = lean(36.95)
    for (const i of [0, 1]) K.quad(slate, p[i], p[i + 1], q[i + 1], q[i])
    if (hi) for (let y = 0; y < 36.5; y += 1.8) { const l = lean(y); rod(slate, l[0], l[1], 0.05); rod(slate, l[1], l[2], 0.05) }
    K.quad(slate, [x0, 14.6, 19], [m, 14.6, 19], [m, 36.95, 19], [x0, 37.3, 19])
    const g = K.walls([[23.5, 36.75], [3.85, 37.35]])[0]; K.plate(brick, g, [[0, 0], [g.w, 0], [g.w, 15.8], [16.2, 15.8], [16.2, 19], [4.7, 19], [2.1, 16.8], [0, E]])
    // the lower strip along the ruin
    const cw = K.walls([[x0, 37.26], [x0, 14.6]])[0]; K.plain(white, cw, 15.7, 19)
    K.block(slate, x0 - 0.2, x0 + 0.1, 14.5, 37.28, 18.75, 19.02)
    if (hi) for (let t = 1.16; t < 21.4; t += 2.2) { box(win, cw, t, t + 1.7, 16.4, 18.4, 0, 0.08) }
    K.plate(win, { w: 0, round: false, at: (u, v, d) => [u, v, 15.8 + d], l: () => 0, r: () => 0, n: () => [0, 0, 1] }, [[3.35, 17.1], [x0 + 0.1, 17.1], [x0 + 0.1, 37.29], [3.85, 37.4], [3.85, 31.7], [3.35, 27.3], [3.4, 24.2]]); K.quad(slate, [3.2, 14.5, 15.8], [x0, 14.5, 15.8], [x0, 17.1, 15.8], [3.2, 17.1, 15.8])
    if (hi) for (let y = 18; y < 36.5; y += 1.5) K.block(slate, 3.55, x0, y - 0.05, y + 0.05, 15.75, 15.9)
    K.walls([[3.85, 37.35], [3.85, 31.7], [3.35, 27.3], [3.4, 24.2], [3.35, 17.1], [3.2, 14.6]]).forEach((h) => K.plain(brick, h, 0, 15.8))
    if (hi) for (const [x, y] of [[12, 3], [13.5, 9], [14, 14], [12.5, 19], [14.5, 25], [13.6, 31]]) { K.block(white, x - 0.55, x + 0.55, y - 0.9, y + 0.9, 18.95, 19.7); K.block(white, x + 1.4, x + 2.1, y + 1.2, y + 1.9, 18.95, 19.9) }
  }

  // ------------------------------------------------------------------ the glass lift tower
  {
    const x0 = -23.6, x1 = -18.95, y0 = -38.6, y1 = -30.9, z0 = 2.35, z1 = 17.4, B = K.walls([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true)
    K.block(slate, -25.5, -17.7, -39.9, -30.4, 0, z0)
    for (const f of B) K.plain(glass, f, z0, z1); K.quad(glass, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
    const px = [x0 + 0.5, x1 - 0.5], py = hi ? [y0 + 0.5, y0 + 2.9, y1 - 2.9, y1 - 0.5] : [y0 + 0.5, y1 - 0.5], lv = hi ? [4.9, 7.4, 9.75, 12.4, 14.9, 16.9] : [9.75, 16.9]
    for (const x of px) for (const y of py) K.block(slate, x - 0.13, x + 0.13, y - 0.13, y + 0.13, z0 - 0.05, 17.0)
    for (const z of lv) { for (const x of px) rod(slate, [x, y0 + 0.4, z], [x, y1 - 0.4, z], S(0.08, 0.12)); for (const y of [py[0], py[py.length - 1]]) rod(slate, [px[0], y, z], [px[1], y, z], S(0.08, 0.12)) }
    if (hi) {
      // the edges and joints of the panes
      for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) rod(white, [x, y, z0], [x, y, z1], 0.07)
      for (const z of [...lv.slice(0, 5), z1]) B.forEach((f, i) => { if (i !== 2 || (z !== 9.75 && z !== 12.4)) box(white, f, 0, f.w, z - (z === z1 ? 0.06 : 0.03), z + (z === z1 ? 0.07 : 0.03), -0.07, 0.07) })
      // stair flights round the lift shaft
      const fl = [2.35, 4.9, 7.4, 9.75, 12.4, 14.9]; fl.slice(0, 5).forEach((z, i) => { const n = fl[i + 1], u = i % 2, x = u ? x1 - 1.05 : x0 + 1.05, a = u ? y1 - 1.5 : y0 + 1.5, b = u ? y0 + 1.5 : y1 - 1.5
        for (const o of [-0.42, 0.42]) rod(slate, [x + o, a, z + 0.1], [x + o, b, n], 0.07); for (let k = 1; k < 9; k++) { const t = k / 9; K.block(slate, x - 0.4, x + 0.4, a + (b - a) * t - 0.13, a + (b - a) * t + 0.13, z + (n - z) * t - 0.04, z + (n - z) * t + 0.05) }
        K.block(slate, x0 + 0.6, x1 - 0.6, (u ? y0 : y1 - 1.2) + (u ? 0.45 : 0), (u ? y0 + 1.2 : y1) - (u ? 0 : 0.45), n - 0.08, n + 0.08) })
      K.block(white, -22.2, -20.3, -35.7, -33.8, 5.0, 7.3) // the car
      for (const x of [-22.35, -20.15]) for (const y of [-35.85, -33.65]) K.block(slate, x - 0.05, x + 0.05, y - 0.05, y + 0.05, z0, 16.9)
    } else K.block(slate, -22.3, -20.2, -35.8, -33.7, z0, 16.9)
    // the bridge to the upper hall
    const bx0 = -21.9, bx1 = -19.5, by = Y0 + 0.02
    K.block(slate, bx0, bx1, y1 - 0.05, by, 9.35, 9.75); K.block(slate, bx0, bx1, y1 - 0.05, by, 12.2, 12.4)
    for (const x of [bx0 + 0.06, bx1 - 0.06]) {
      const f = x < -21 ? K.walls([[x, by], [x, y1]])[0] : K.walls([[x, y1], [x, by]])[0]; K.plain(glass, f, 9.75, 12.2)
      if (hi) { for (let i = 0; i <= 4; i++) box(slate, f, Math.max(0, (i * f.w) / 4 - 0.05), Math.min(f.w, (i * f.w) / 4 + 0.05), 9.75, 12.2, -0.08, 0.03, 'e'); for (const z of [10.1, 10.45, 10.8]) box(slate, f, 0, f.w, z, z + 0.04, -0.09, -0.04) }
    }
    // the sign, reading upwards near the southern edge of both long sides: "Gürzenich Köln"
    if (hi) for (const f of [B[1], B[3]]) {
      const h = 0.62, at = f === B[3] ? f.w - 0.95 : 1.35, place = (u: number, v: number, w: number): V3 => f.at(at - v * h, 7.9 + u * h, 0.05 + w)
      const low = new Pen(), cap = new Pen(); let x = 0
      const o = (p: Pen, cx: number) => p.moveTo([cx - 0.24, 0.35]).lineTo([cx - 0.24, 0.52]).lineTo([cx - 0.1, 0.68]).lineTo([cx + 0.1, 0.68]).lineTo([cx + 0.24, 0.52]).lineTo([cx + 0.24, 0.16]).lineTo([cx + 0.1, 0]).lineTo([cx - 0.1, 0]).lineTo([cx - 0.24, 0.16]).lineTo([cx - 0.24, 0.35])
      const dots = (cx: number) => { for (const e of [-1, 1]) low.moveTo([cx + e * 0.13, 0.86]).lineTo([cx + e * 0.13, 0.98]) }
      const n = (a: number) => low.moveTo([a, 0]).lineTo([a, 0.68]).moveTo([a, 0.5]).lineTo([a + 0.17, 0.68]).lineTo([a + 0.34, 0.66]).lineTo([a + 0.42, 0.5]).lineTo([a + 0.42, 0])
      const L: Record<string, () => number> = {
        G: () => { cap.moveTo([x + 0.95, 1.1]).lineTo([x + 0.5, 1.25]).lineTo([x + 0.1, 0.9]).lineTo([x + 0.05, 0.3]).lineTo([x + 0.45, -0.1]).lineTo([x + 0.95, 0.15]).lineTo([x + 1.0, 0.6]).lineTo([x + 0.5, 0.65]).moveTo([x + 0.45, 1.05]).lineTo([x + 0.42, 0.2]); return 1.3 },
        K: () => { cap.moveTo([x + 0.2, -0.1]).lineTo([x + 0.25, 1.25]).moveTo([x - 0.05, 1.0]).lineTo([x + 0.45, 1.2]).moveTo([x + 0.25, 0.55]).lineTo([x + 0.9, 1.2]).moveTo([x + 0.45, 0.7]).lineTo([x + 0.95, -0.1]); return 1.2 },
        ü: () => { low.moveTo([x, 0.68]).lineTo([x, 0.18]).lineTo([x + 0.1, 0]).lineTo([x + 0.28, 0]).lineTo([x + 0.42, 0.18]).moveTo([x + 0.42, 0.68]).lineTo([x + 0.42, 0]); dots(x + 0.21); return 0.72 },
        ö: () => { o(low, x + 0.24); dots(x + 0.24); return 0.78 }, r: () => { low.moveTo([x, 0]).lineTo([x, 0.68]).moveTo([x, 0.45]).lineTo([x + 0.14, 0.66]).lineTo([x + 0.28, 0.66]); return 0.5 },
        z: () => { low.moveTo([x, 0.64]).lineTo([x + 0.38, 0.64]).lineTo([x, 0.05]).lineTo([x + 0.4, 0.05]); return 0.68 }, e: () => { low.moveTo([x, 0.36]).lineTo([x + 0.44, 0.36]).lineTo([x + 0.42, 0.55]).lineTo([x + 0.22, 0.68]).lineTo([x + 0.02, 0.52]).lineTo([x, 0.18]).lineTo([x + 0.18, 0]).lineTo([x + 0.42, 0.1]); return 0.72 },
        n: () => { n(x); return 0.72 }, i: () => { low.moveTo([x, 0]).lineTo([x, 0.68]).moveTo([x, 0.86]).lineTo([x, 0.98]); return 0.3 }, c: () => { low.moveTo([x + 0.42, 0.58]).lineTo([x + 0.22, 0.68]).lineTo([x + 0.02, 0.52]).lineTo([x, 0.18]).lineTo([x + 0.18, 0]).lineTo([x + 0.42, 0.1]); return 0.66 },
        h: () => { n(x); low.moveTo([x, 0.6]).lineTo([x, 1.02]); return 0.72 }, l: () => { low.moveTo([x, 0]).lineTo([x, 1.02]); return 0.3 }, ' ': () => 0.5,
      }
      for (const ch of 'Gürzenich Köln') x += L[ch]()
      strokes(white, low.paths, { width: 0.15, depth: 0.05, place }); strokes(brick, cap.paths, { width: 0.2, depth: 0.05, place })
    }
  }

  const lit = (x: number, y: number, z: number) => (y < -1.2 && y > -28 && x < 26 && z < 22.6 ? 1 : 0)
  const flood = (k: number) => ([x, y, z]: V3, n: V3) => k * (lit(x, y, z) ? (n[2] > 0.6 ? 0.25 : 0.85 - 0.02 * z) : 0.08)
  return [
    { part: stone, material: { ...finish('tuff-stone', 0xb3a68d), floodlight: flood(1) } },
    { part: brick, material: finish('red-brick', 0x8c5f4c) },
    { part: white, material: finish('white-concrete', 0xdfdbd0) },
    { part: slate, material: { ...finish('slate-roof', 0x5a636a), floodlight: flood(0.3) } },
    { part: win, material: PALETTE.window },
    { part: glass, material: { ...finish('glass', 0x9fc6cf), opacity: 0.3, doubleSided: true } },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-guerzenich.glb', 5600, 243e3], [true, 'cologne-guerzenich.detail.glb', 38000, 1.515e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), gone = process.env.OPEN ? 0 : dropHidden(parts.filter((p) => p.material.name !== 'glass').map((p) => p.part)), size = () => writeGlb('Gürzenich', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes)) // OPEN=1: a quick look without the last steps
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', gone, 'hidden ones dropped,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
