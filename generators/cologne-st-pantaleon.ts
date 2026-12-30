/**
 * St. Pantaleon, Cologne: the Ottonian westwork of about 1000 (porch, square central tower, two arms, two stair towers
 * that change from square to eight-sided to round), the nave with its aisles, both transepts, the choir of three sides
 * and the pavilion left of the Romanesque cloister.
 *
 *   bun generators/cologne-st-pantaleon.ts   (ONLY=low|detail: one level; OPEN=1: skip closing the backs)
 *
 * Frame: metres, x along the nave (towards the choir), y to its left, z up; the origin lies on the ground at
 * 6.9479927, 50.9285503. The map turns the model by 30.59 degrees.
 *
 * Sources
 *   OpenStreetMap way/10212387 and its building parts, ODbL: outline and what is replaced.
 *   Geobasis NRW, surface model, terrain model and orthophoto, dl-de/zero-2-0: eaves, ridges, tips and the ground.
 *   Ground plan on Commons, "Grundriss St. Pantaleon Köln", Triptychon, CC BY-SA 4.0: bays, piers, window places, small apse.
 *   Photos on Wikimedia Commons: CEphoto, Uwe Aranas, CC BY-SA 3.0 ("Cologne Germany St-Pantaleon-04", "-05");
 *     Elke Wetzig, CC BY-SA 3.0 ("St. Pantaleon Köln Nordseite 2009", "... Westwerk Nordannex Nordturm 2009",
 *     "St. Pantaleon Westwerk Südannex Südturm 2009", "St. Pantaleon Giebelfassade Südannex 2009", "St. Pantaleon Köln
 *     Südannex mit Südturm 2009", "... Übergang Saalkirche Westwerk Südannex Südturm 2009"); Chris06, CC BY-SA 4.0
 *     ("Cologne, exterior of St Pantaleon (9), (10), (13), (14), (15)", "2026 St. Pantaleon (Köln) (01), (02)");
 *     Atamari, CC BY-SA 3.0 ("Ballonfahrt Köln 20130810 238").
 *
 * Measured (surface model, about 0.3 m): porch ridge 21.5, arms 21.4, central tower eaves 30.1 and tip 36.5, stair towers
 *   to 42 without the finial, nave eaves 19.1 and ridge 30.4, aisles 9.5, transepts, pavilion.
 * Estimated from the photos (0.2 to 0.4 m): storeys, windows, friezes, pilasters, the cloister pavilion.
 * Assumed: trees and the park wall hide the south aisle and most of the choir from every open photo; the windows of the
 *   south aisle follow the plan, those of the choir and the south transept follow what shows between the branches.
 * Simplified: the red and pale wedge stones over the windows, friezes with a red edge instead of striped arches, the gate's
 *   leaves, one colour per wall where the masonry is patched.
 * Left out: the low wall under the pavilion's columns (the map's ground there stands higher than it), the cloister
 *   arcade in the neighbouring house, the park wall and its gates, the former monastery and the kindergarten (separate
 *   buildings; two of them touch the church), sarcophagi, gutters.
 *
 * LIFT: none. The ground lies between -0.1 m at the porch and 1.2 m at the choir; all walls run down to 0 and doors sit
 * at the height of the ground beside them.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { backing, inward, quatrefoil, sink, win } from './cologne-st-gereon'

const DEG = Math.PI / 180

function build(hi: boolean) {
  const stone = new Part(), brick = new Part(), red = new Part(), lead = new Part(), slate = new Part(), glass = new Part()
  const w = { wall: stone, glass }, wb = { wall: brick, glass }, S = (n: number, low = 3) => (hi ? n : low)
  const string = (z: number, o = 0.18): [number, number][] => (hi ? [[0, z - 0.2], [o * 0.6, z - 0.12], [o, z], [o, z + 0.08], [0, z + 0.2]] : [[0, z - 0.2], [o, z], [0, z + 0.2]])
  const eaves = (z: number, o: number): [number, number][] => (hi ? [[0, z - 0.42], [o * 0.5, z - 0.3], [o * 0.5, z - 0.16], [o, z - 0.08], [o, z + 0.04], [0, z + 0.04]] : [[0, z - 0.4], [o, z - 0.08], [o, z + 0.04], [0, z + 0.04]])
  const hole = (f: Facet, c: Contour, d: number, depth: number, pane: Part, wall: Part = stone): Contour => { K.reveal(wall, f, c, d, c, d - depth); backing(pane, f, c, [], d - depth); return c }
  /** A raised ring of red stone round the head of an arch. */
  const ring = (f: Facet, c: number, zs: number, r0: number, r1: number, d0: number, d1: number, seg: number) => {
    if (!hi) return
    const p = (r: number, i: number): XY => [c + r * Math.cos((Math.PI * i) / seg), zs + r * Math.sin((Math.PI * i) / seg)]
    for (let i = 0; i < seg; i++) {
      const a = p(r0, i), b = p(r1, i), g = p(r1, i + 1), h = p(r0, i + 1)
      K.quad(red, f.at(...a, d1), f.at(...b, d1), f.at(...g, d1), f.at(...h, d1)); K.quad(red, f.at(...b, d0), f.at(...g, d0), f.at(...g, d1), f.at(...b, d1)); K.quad(red, f.at(...h, d0), f.at(...a, d0), f.at(...a, d1), f.at(...h, d1))
    }
    for (const [i, e] of [[0, 1], [seg, -1]]) { const a = p(r0, i), b = p(r1, i); if (e > 0) K.quad(red, f.at(...a, d0), f.at(...b, d0), f.at(...b, d1), f.at(...a, d1)); else K.quad(red, f.at(...b, d0), f.at(...a, d0), f.at(...a, d1), f.at(...b, d1)) }
  }
  /** Red wedge stones, every other one, round the head of a window. */
  const wedges = (f: Facet, c: number, zs: number, r0: number, r1: number, n: number, d1 = 0.08) => {
    if (!hi) return
    for (let i = 0; i < n; i += 2) {
      const a0 = (Math.PI * (i + 0.12)) / n, a1 = (Math.PI * (i + 0.88)) / n, q: Contour = [[r0, a0], [r1, a0], [r1, a1], [r0, a1]].map(([r, a]): XY => [c + r * Math.cos(a), zs + r * Math.sin(a)])
      K.fill(red, f, q, d1); K.reveal(red, f, q, 0, q, d1)
    }
  }
  /** A frieze of hanging arches under `top`: a raised strip with a scalloped foot and red heads. */
  const hang = (f: Facet, s0: number, s1: number, top: number, n: number, o: { d?: number; h?: number; heads?: boolean; seg?: number; part?: Part } = {}) => {
    if (!hi) return
    const d = o.d ?? 0.14, st = (s1 - s0) / n, r = st / 2 - 0.07, h = o.h ?? r + 0.42, zb = top - h, seg = o.seg ?? 5, c: Contour = [[s1, top], [s0, top], [s0, zb]]
    for (let i = 0; i < n; i++) { const m = s0 + (i + 0.5) * st; for (let k = 0; k <= seg; k++) { const t = Math.PI * (1 - k / seg); c.push([m + r * Math.cos(t), zb + 0.12 + r * Math.sin(t)]) } if (i < n - 1) c.push([m + st / 2 - 0.0701 + 0.0001, zb], [m + st / 2 + 0.07, zb]) }
    c.push([s1, zb])
    const q = c.filter((p, i) => i === 0 || Math.hypot(p[0] - c[i - 1][0], p[1] - c[i - 1][1]) > 1e-3), P = o.part ?? stone
    K.plate(P, f, q, [], d); K.reveal(P, f, q.slice(1).concat([q[0]]), 0, q.slice(1).concat([q[0]]), d)
    if (o.heads !== false) for (let i = 0; i < n; i++) ring(f, s0 + (i + 0.5) * st, zb + 0.12, r + 0.02, r + 0.15, d, d + 0.06, seg)
  }
  const pier = (f: Facet, s: number, z0: number, z1: number, wd = 0.45, d = 0.26, p: Part = red) => K.bar(p, f, [s - wd / 2, z0], [s + wd / 2, z0], z1 - z0, 0, d)
  /** A round-headed window with a sloping splay and a red band over it. */
  const light = (f: Facet, c: number, wd: number, z0: number, zs: number, o: { splay?: number; band?: boolean; wall?: Part; glass?: Part; seg?: number; depth?: number } = {}): Contour => {
    const sp = o.splay ?? 0.3, seg = o.seg ?? S(8, 2); if (o.band !== false && wd > 0.9) { wedges(f, c, zs, wd / 2 + sp + 0.06, wd / 2 + sp + 0.36, 15); ring(f, c, zs, wd / 2 + sp + 0.37, wd / 2 + sp + 0.44, 0, 0.1, 9) } else if (o.band !== false) ring(f, c, zs, wd / 2 + sp + 0.1, wd / 2 + sp + 0.2, 0, 0.06, 8)
    return win({ wall: o.wall ?? stone, glass: o.glass ?? glass }, f, 0, { c, w: hi ? wd : wd + sp, z0, zs, depth: o.depth ?? 0.5, splay: hi ? sp : 0, seg })
  }
  /** A two-light Gothic window with a round eye. */
  const gothic = (f: Facet, c: number, wd: number, z0: number, zs: number, rise: number, wall: Part, lights = 2): Contour => {
    const o = K.pointed(c, wd + (hi ? 0.4 : 0), z0 - (hi ? 0.2 : 0), zs, rise + (hi ? 0.25 : 0), S(6, 2)), q = K.pointed(c, wd, z0, zs, rise, S(6, 2))
    if (hi) K.reveal(wall, f, o, 0, q, -0.4); else K.reveal(wall, f, o, 0, o, -0.45)
    backing(glass, f, hi ? q : o, [], hi ? -0.4 : -0.45)
    if (hi) {
      const lw = wd / lights
      for (let i = 1; i < lights; i++) K.bar(stone, f, [c - wd / 2 + i * lw - 0.05, z0], [c - wd / 2 + i * lw + 0.05, z0], zs - z0, -0.4, -0.27)
      for (let i = 0; i < lights; i++) { const m = c - wd / 2 + (i + 0.5) * lw, k = lw / 2, z = zs - 0.1; K.bar(stone, f, [m - k, z], [m, z + k * 1.2], 0.1, -0.4, -0.28); K.bar(stone, f, [m, z + k * 1.2], [m + k, z], 0.1, -0.4, -0.28) }
      const r = wd * 0.2, O = K.roundel(c, zs + rise * 0.42, r, 8), I = K.roundel(c, zs + rise * 0.42, r - 0.09, 8); K.plate(stone, f, O, [I], -0.27); K.reveal(stone, f, O, -0.4, O, -0.27); K.reveal(stone, f, I, -0.27, I, -0.4)
    }
    return o
  }
  const loft = (p: Part, rings: V3[][]) => p.loft(rings)
  const at = (p: XY[], z: number): V3[] => p.map(([x, y]) => [x, y, z])

  // ---- the porch
  const X0 = -36, X1 = -27.3, CY = -0.75, H = 7.1, E1 = 14.75, R1 = 21.5, sl = (R1 - E1) / H, ST = 8.6
  {
    const f = K.walls([[X0, CY + H], [X0, CY - H]])[0], c = H, o = K.arch(c, 7.8, 0, 2.6, S(16, 7))
    K.plate(stone, f, [[0, 0], o[0], ...o.slice(2).reverse(), o[1], [2 * H, 0], [2 * H, ST], [0, ST]])
    // the barrel vault runs back to the inner door
    const D = X1 - X0 - 0.3, door = K.rect(c - 1.05, c + 1.05, 0.58, 3.5), lun = K.arch(c, 1.9, 3.95, 4.2, S(8, 3))
    K.reveal(stone, f, o, 0, o, -0.9, false); K.reveal(brick, f, o, -0.9, o, -D, false); K.plate(brick, f, o, hi ? [hole(f, door, -D, 0.35, slate, red), sink(brick, f, lun, -D, 0.18, [], stone, red)] : [hole(f, door, -D, 0.35, slate, red)], -D)
    if (hi) {
      K.bar(red, f, [c - 1.5, 3.5], [c + 1.5, 3.5], 0.34, -D, -D + 0.14); for (const e of [-1, 1]) K.bar(red, f, [c + e * 1.25 - 0.18, 0], [c + e * 1.25 + 0.18, 0], 3.5, -D, -D + 0.12)
      ring(f, c, 2.6, 3.98, 4.14, 0, 0.06, 16)
      for (const e of [-1, 1]) { K.bar(red, f, [c + e * 4.12 - 0.3, 2.42], [c + e * 4.12 + 0.3, 2.42], 0.2, 0, 0.14) }
      // the iron gate with its leaves
      for (let i = 0; i < 15; i++) { const s = c - 3.64 + i * 0.52; K.bar(slate, f, [s - 0.025, 0.1], [s + 0.025, 0.1], i % 3 ? 2.15 : 2.35, -0.72, -0.67) }
      for (const z of [0.35, 1.9]) K.bar(slate, f, [c - 3.88, z], [c + 3.88, z], 0.07, -0.79, -0.72)
      for (let i = 0; i < 5; i++) { const m = c - 3.12 + i * 1.56, p = (k: number): XY => [m + 0.7 * Math.sin((k * Math.PI) / 4), 2.75 - 0.6 * Math.cos((k * Math.PI) / 4) - (k === 0 ? 0.25 : 0)]; for (let k = 0; k < 8; k++) K.bar(slate, f, p(k), p(k + 1), 0.07, -0.72, -0.67); for (const e of [-1, 0, 1]) K.bar(slate, f, [m - 0.03 + e * 0.05, 2.3], [m + 0.03 + e * 0.35, 2.95], 0.06, -0.72, -0.67) }
    }
    const bays = [0, 1, 2, 3].map((i) => 0.28 + (i * (2 * H - 0.56)) / 3)
    const wins = [0, 1, 2].map((i) => light(f, (bays[i] + bays[i + 1]) / 2, 1.25, 10.55, 12.1, { splay: 0.36 }))
    K.plate(stone, f, K.rect(0, 2 * H, ST, E1), wins)
    const n: [number, number, number][] = [[-2.15, 0.95, 17.6], [0, 1, 18.45], [2.15, 0.95, 17.6]]
    K.plate(stone, f, [[0, E1], [2 * H, E1], [H, R1]], n.map(([e, ww, top]) => {
      const a = K.arch(c + e, ww, 15.2, top - ww / 2, S(6, 2)); ring(f, c + e, top - ww / 2, ww / 2 + 0.08, ww / 2 + 0.2, 0, 0.06, 6)
      return hi ? sink(stone, f, a, 0, 0.5, [hole(f, K.rect(c + e - 0.11, c + e + 0.11, 15.35, top - 0.95), -0.5, 0.3, slate)]) : hole(f, a, 0, 0.4, slate)
    }))
    for (const b of [0.06, 2 * H - 0.06]) pier(f, b, 0, E1 - 0.1, 0.64, 0.26)
    for (const b of [bays[1], bays[2]]) pier(f, b, ST + 0.1, E1 - 0.1, 0.42, 0.26)
    hang(f, bays[0] + 0.25, bays[3] - 0.25, ST - 0.12, 11); for (let i = 0; i < 3; i++) hang(f, bays[i] + (i ? 0.21 : 0.25), bays[i + 1] - (i < 2 ? 0.21 : 0.25), E1 - 0.12, 4)
    K.moulding(red, [[X0, CY + H], [X0, CY - H]], false, string(E1, 0.3)); K.moulding(red, [[X1 + 0.15, CY + H], [X0, CY + H], [X0, CY - H], [X1 + 0.15, CY - H]], false, string(ST, 0.24))
    K.gableCoping(red, inward(f, 0.25), H, H + 0.36, E1 - 0.36 * sl + 0.33, R1 + 0.33, 0.36, 0.5)
    for (const m of [1, -1]) { const y = CY + m * H, g = K.walls(m > 0 ? [[X1, y], [X0, y]] : [[X0, y], [X1, y]])[0]; K.plain(stone, g, 0, E1); if (hi) { K.moulding(red, m > 0 ? [[X1 + 0.15, y], [X0, y]] : [[X0, y], [X1 + 0.15, y]], false, eaves(E1 - 0.24, 0.24)); pier(g, m > 0 ? g.w - 0.19 : 0.19, 0, E1 - 0.3, 0.38, 0.26) } }
    K.gableRoof(slate, X0 + 0.14, X1 + 0.6, CY - H - 0.3, CY + H + 0.3, E1 - 0.3 * sl, R1, 'x', 0.2)
    K.block(red, X0 - 0.12, X0 + 0.4, CY - 0.3, CY + 0.3, R1 - 0.1, R1 + 0.45)
    const x = X0 + 0.14, q = K.walls([[x, CY + 1], [x, CY - 1]])[0], z = R1 + 0.42, arm = 0.72, k = 0.2, a = 0.3 // the cross: four arms that widen
    const cr: Contour = [[1 - a, z], [1 + a, z], [1 + k, z + arm - k], [1 + arm, z + arm - a], [1 + arm, z + arm + a], [1 + k, z + arm + k], [1 + a, z + 2 * arm], [1 - a, z + 2 * arm], [1 - k, z + arm + k], [1 - arm, z + arm + a], [1 - arm, z + arm - a], [1 - k, z + arm - k]]
    K.plate(slate, q, cr, [], 0.12); K.plate(slate, K.walls([[x, CY - 1], [x, CY + 1]])[0], cr.map(([s, t]): XY => [2 - s, t]).reverse(), [], 0.12); K.reveal(slate, q, cr, -0.12, cr, 0.12)
  }

  // ---- the arms of the westwork
  const AX0 = -27.3, AX1 = -14.6, AE = 15.1, AR = 21.45, NY = 14.9, SY = -16.6, AH = (AX1 - AX0) / 2, AC = (AX0 + AX1) / 2, as = (AR - AE) / AH
  for (const m of [1, -1]) {
    const y = m > 0 ? NY : SY, yi = m > 0 ? 6.4 : -7.4, f = K.walls(m > 0 ? [[AX1, y], [AX0, y]] : [[AX0, y], [AX1, y]])[0], c = AH, base = m > 0 ? 0.8 : 0.2
    const lo = [-1.85, 1.85].map((e) => light(f, c + e, 1.05, base + 1.8, base + 4.1, { splay: 0.36 })), up = [-1.85, 1.85].map((e) => light(f, c + e, 1, 10.15, 11.95, { splay: 0.36 }))
    K.plate(stone, f, K.rect(0, 2 * AH, 0, ST), lo); K.plate(stone, f, K.rect(0, 2 * AH, ST, AE), up)
    K.plate(stone, f, [[0, AE], [2 * AH, AE], [AH, AR]], ([[-1.95, 0.95, 17.7], [0, 1, 18.55], [1.95, 0.95, 17.7]] as const).map(([e, ww, top]) => {
      ring(f, c + e, top - ww / 2, ww / 2 + 0.08, ww / 2 + 0.2, 0, 0.06, 6); const a = K.arch(c + e, ww, 15.55, top - ww / 2, S(6, 2))
      return hi ? sink(stone, f, a, 0, 0.45, [hole(f, K.rect(c + e - 0.11, c + e + 0.11, 15.7, top - 0.95), -0.45, 0.3, slate)]) : hole(f, a, 0, 0.4, slate)
    }))
    pier(f, c, 0, AE - 0.1, 0.42, 0.26); for (const s of [0.06, 2 * AH - 0.06]) pier(f, s, 0, AE - 0.1, 0.64, 0.26)
    for (const z of [ST, AE]) for (const e of [0, 1]) hang(f, e ? c + 0.27 : 0.44, e ? 2 * AH - 0.44 : c - 0.27, z - 0.12, 7)
    const run: XY[] = m > 0 ? [[AX1, y], [AX0, y]] : [[AX0, y], [AX1, y]]
    K.moulding(red, run, false, string(AE, 0.3)); K.moulding(red, run, false, string(ST, 0.24))
    K.gableCoping(red, inward(f, 0.25), AH, AH + 0.36, AE - 0.36 * as + 0.33, AR + 0.33, 0.36, 0.5)
    // the long sides, to the west and to the east
    for (const e of [-1, 1]) {
      const x = e < 0 ? AX0 : AX1, up1 = (e < 0) === (m > 0), ye = e > 0 ? yi : m > 0 ? 10.4 : -11.9, g = K.walls(up1 ? [[x, y], [x, yi]] : [[x, yi], [x, y]])[0], s = (v: number) => (up1 ? g.w - v : v) // distance from the tower
      const holes = e > 0 ? [light(g, s(5.6), 0.5, 11.9, 12.6, { splay: 0.14, seg: S(6, 2) })] : []
      K.plate(stone, g, K.whole(g, 0, AE), holes); K.moulding(red, up1 ? [[x, y], [x, ye]] : [[x, ye], [x, y]], false, eaves(AE - 0.24, 0.24)); pier(g, s(g.w - 0.19), 0, AE - 0.4, 0.38, 0.26)
      if (e < 0 && hi) { K.moulding(red, up1 ? [[x, y], [x, ye]] : [[x, ye], [x, y]], false, string(ST, 0.2)); for (const z of [ST, AE - 0.58]) hang(g, up1 ? 0.5 : 4.4, up1 ? g.w - 4.4 : g.w - 0.5, z - 0.12, 4) }
    }
    K.gableRoof(slate, AX0 - 0.3, AX1 + 0.3, m > 0 ? 6 : y + 0.14, m > 0 ? y - 0.14 : -7, AE - 0.3 * as, AR, 'y', 0.2)
  }

  // ---- the central tower
  const T: XY[] = [[-27.3, -7.4], [-15.3, -7.4], [-15.3, 6.4], [-27.3, 6.4]], TE = 30.1, TS = 25.2
  K.walls(T, true).forEach((f, i) => {
    const c = f.w / 2, holes: Contour[] = [], low: Contour[] = []
    for (const e of [-1, 1]) {
      const s = c + e * (i % 2 ? 2.7 : 2.55), o = K.arch(s, 2.3, TS + 0.3, TS + 1.75, S(10, 3))
      if (hi) {
        const l = [-1, 1].map((k) => { const q = K.arch(s + k * 0.49, 0.78, TS + 0.32, TS + 1.7, 6); hole(f, q, -0.22, 0.4, slate); for (let j = 0; j < 4; j++) K.bar(slate, f, [s + k * 0.49 - 0.38, TS + 0.55 + j * 0.36], [s + k * 0.49 + 0.38, TS + 0.55 + j * 0.36], 0.12, -0.62, -0.38); return q })
        holes.push(sink(stone, f, o, 0, 0.22, l)); K.engaged(stone, ...(f.at(s, 0, -0.2).slice(0, 2) as XY), TS + 0.32, TS + 1.74, 0.1, f.n(s)); ring(f, s, TS + 1.75, 1.22, 1.34, 0, 0.06, 8)
      } else holes.push(hole(f, o, 0, 0.45, slate))
    }
    for (const e of i % 2 ? [-1, 1] : [-1, 1]) if (i !== 1 && i !== 3) low.push(light(f, c + e * 3.6, 0.62, 19.9, 21.6, { splay: 0.12, seg: S(6, 2) }))
    K.plate(stone, f, K.whole(f, TS, TE), holes); K.plate(stone, f, K.whole(f, 9, TS), low)
  })
  K.moulding(red, T, true, string(TS, 0.26)); K.moulding(stone, T, true, eaves(TE - 0.02, 0.36))
  { const o = 0.52, e = at([[T[0][0] - o, T[0][1] - o], [T[1][0] + o, T[1][1] - o], [T[2][0] + o, T[2][1] + o], [T[3][0] - o, T[3][1] + o]], TE + 0.02), a: V3 = [-21.3, -0.5, 36.5]; K.coneRoof(slate, e, a, { closed: true, floor: true }); K.block(slate, a[0] - 0.09, a[0] + 0.09, a[1] - 0.09, a[1] + 0.09, 36.2, 37.2) }

  // ---- the two stair towers: square, eight-sided, round
  for (const [y, m] of [[7.85, 1], [-9.35, -1]]) {
    const x = -29.05, h = 2.72, bx0 = -31.75, TZ = 14, G = K.walls([[AX0, y + h], [bx0, y + h], [bx0, y - h], [AX0, y - h]])
    G.forEach((f, i) => {
      const holes: Contour[] = []; if (i === 1 && hi) for (const z of [2.6, 5.2, 9, 11.2]) { const s = m > 0 ? 1.45 : f.w - 1.45; holes.push(light(f, s, 0.32, z, z + 0.75, { splay: 0.16, glass: slate, seg: 5, band: false })); ring(f, s, z + 0.75, 0.4, 0.56, 0, 0.06, 5) }
      K.plate(stone, f, K.whole(f, 0, TZ), holes); if (hi && i !== (m > 0 ? 2 : 0)) { hang(f, 0.42, f.w - 0.42, ST - 0.12, i === 1 ? 5 : 4); hang(f, 0.42, f.w - 0.42, TZ - 0.22, i === 1 ? 5 : 4) }
      if (i === 1) for (const s of [0.22, f.w - 0.22]) pier(f, s, 0, TZ - 0.1, 0.4, 0.18)
    })
    const run: XY[] = [[AX0, y + h], [bx0, y + h], [bx0, y - h], [AX0, y - h]]
    K.moulding(red, run, false, string(ST, 0.22)); K.moulding(red, run, false, string(TZ - 0.05, 0.28))
    const q = (o: number): XY[] => [[AX0 + 0.3, y - o], [AX0 + 0.3, y + o], [x - o, y + o], [x - o, y - o]]; loft(lead, [at(q(h + 0.24), TZ + 0.1), at(q(2.1), TZ + 0.85)])
    // the eight-sided shaft
    const P = K.ngon(x, y, 2.62 / Math.cos(22.5 * DEG)), OZ = 27.3; K.walls(P, true).forEach((f, i) => K.plate(stone, f, K.whole(f, 14, OZ), hi && (i % 2 === 1 || i === (m > 0 ? 0 : 0)) ? [15.6, 19.6, 23.8].map((z) => hole(f, K.arch(f.w / 2, 0.24, z, z + 1, 3), 0, 0.35, slate)) : []))
    K.moulding(red, P, true, hi ? [[0, OZ - 0.35], [0.2, OZ - 0.15], [0.2, OZ], [-0.5, OZ + 0.5]] : [[0, OZ - 0.3], [0.2, OZ], [-0.5, OZ + 0.5]])
    // the round shaft in two storeys, the upper one with eight blind arches
    const r = 2.45, n = 8, cuts = S(3, 1), RZ = 33.1, DZ = 38.05, turn = -22.5
    for (let i = 0; i < n; i++) {
      const f = K.curve(x, y, r, turn + i * 45, turn + (i + 1) * 45, cuts), c = f.w / 2, low = i % 2 === (m > 0 ? 0 : 0) ? [light(f, c, 0.5, 29.4, 30.85, { splay: 0.24, glass: slate, seg: S(6, 2) })] : []
      K.plate(stone, f, K.whole(f, OZ, RZ), low)
      const l = hi ? hole(f, K.arch(c, 0.4, 34.9, 36.25, 5), -0.14, 0.4, slate) : hole(f, K.arch(c, 0.5, 34.9, 36.3, 2), 0, 0.4, slate)
      K.plate(stone, f, K.whole(f, RZ, DZ), hi ? [sink(stone, f, K.arch(c, f.w - 0.5, 33.55, 36.65, 8), 0, 0.14, [l])] : [l])
    }
    const C = K.arc(x, y, r, 0, 360, n * cuts).slice(0, -1); K.moulding(stone, C, true, hi ? [[0, RZ - 0.3], [0.24, RZ - 0.05], [0.24, RZ + 0.08], [0, RZ + 0.3]] : [[0, RZ - 0.25], [0.22, RZ], [0, RZ + 0.25]], true); K.moulding(stone, C, true, [[0, DZ - 0.45], [0.2, DZ - 0.3], [0.34, DZ - 0.05], [0.34, DZ + 0.02], [0, DZ + 0.02]], true)
    K.coneRoof(lead, K.arc(x, y, r + 0.48, 0, 360, S(16, 8)).slice(0, -1).map(([a, b]): V3 => [a, b, DZ + 0.02]), [x, y, 41.9], { closed: true, floor: true, round: !hi })
    // the pine cone on top
    K.block(slate, x - 0.07, x + 0.07, y - 0.07, y + 0.07, 41.6, 42.7); K.ball(slate, x, y, 42.5, 42.98, S(40, 40) / 100, S(8, 4))
  }

  // ---- the nave and the choir of three sides
  const N0 = 6.6, N1 = -8.9, NE = 19.1, NR = 30.4, W0 = -15.3, YR = -1.1, poly: XY[] = [[W0, N1], [32.4, N1], [35.8, -3.75], [35.8, 1.5], [32.4, N0], [W0, N0]], bays = [-11.9, -6.2, -0.7, 4.9, 10.6]
  const NF = K.walls(poly)
  NF.forEach((f, i) => {
    const holes: Contour[] = []
    if (i === 0 || i === 4) {
      const s = (x: number) => (i ? 32.4 - x : x - W0)
      for (const x of bays) holes.push(gothic(f, s(x), 1.35, 13.6, 16.3, 1.25, brick)); holes.push(i ? gothic(f, s(28.9), 1.7, 12, 16.2, 1.6, brick) : gothic(f, s(28.7), 1.9, 8.6, 16, 1.7, brick, 3))
    } else holes.push(gothic(f, f.w / 2, 2.6, 6, 15.4, 2.3, brick, 3))
    K.plate(brick, f, K.whole(f, 0, NE), holes); if (hi && i > 0 && i < 4) K.bar(red, f, [0.3, 3.4], [f.w - 0.3, 3.4], 0.25, 0, 0.14)
  })
  { const f = K.walls([[W0 - 0.02, N0], [W0 - 0.02, N1]])[0], z = (y: number) => NR - (Math.abs(y - YR) * (NR - NE + 0.05)) / (y > YR ? 8.12 : 8.22) - 0.02; K.plate(brick, f, [[0, 8], [f.w, 8], [f.w, z(N1)], [N0 - YR + 4.3, z(YR - 4.3)], [N0 - YR - 4.3, z(YR + 4.3)], [0, z(N0)]]) }
  K.moulding(stone, poly, false, eaves(NE, 0.34))
  for (const [i, x, y] of [[0, 32.4, N1], [1, 35.8, -3.75], [2, 35.8, 1.5], [3, 32.4, N0]]) { // buttress strips at the corners of the choir
    void i; const a = Math.atan2(y - YR, x - 29.4), u: XY = [Math.cos(a), Math.sin(a)], q = (r: number, s: number): XY => [x + u[0] * r - u[1] * s, y + u[1] * r + u[0] * s], P: XY[] = [q(-0.6, -0.62), q(0.42, -0.62), q(0.42, 0.62), q(-0.6, 0.62)]
    loft(brick, [at(P, 0), at(P, 16.9)]); loft(lead, [at(P, 16.9), at([q(-0.6, -0.62), q(-0.05, -0.62), q(-0.05, 0.62), q(-0.6, 0.62)], 17.6)])
  }
  {
    const o = 0.42, z = NE - 0.05, e: V3[] = [[W0, N1 - o, z], [32.62, N1 - o, z], [36.25, -3.9, z], [36.25, 1.65, z], [32.62, N0 + o, z], [W0, N0 + o, z]], A: V3 = [-10.3, YR, NR], B: V3 = [31.7, YR, NR], zw = 24.3, p: V3 = [W0, YR - (NR - zw) * ((YR - N1 + o) / (NR - z)), zw], q: V3 = [W0, YR + (NR - zw) * ((N0 + o - YR) / (NR - z)), zw]
    K.quad(slate, e[0], e[1], B, A); K.tri(slate, e[0], A, p); K.tri(slate, e[1], e[2], B); K.tri(slate, e[2], e[3], B); K.tri(slate, e[3], e[4], B); K.quad(slate, e[4], e[5], A, B); K.tri(slate, e[5], q, A); K.tri(slate, p, A, q)
  }

  // ---- the aisles
  for (const m of [1, -1]) {
    const y = m > 0 ? 13.8 : -15.7, x0 = AX1, x1 = 14, f = K.walls(m > 0 ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]])[0], s = (x: number) => (m > 0 ? x1 - x : x - x0), yi = m > 0 ? N0 : N1, zt = m > 0 ? 9.55 : 9.4, holes: Contour[] = [], run: XY[] = m > 0 ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]]
    for (const x of m > 0 ? [-6.2, -0.7] : [-11.9, -6.2, -0.7, 4.9, 10.6]) holes.push(light(f, s(x), 1.45, 3.4, 6.75, { splay: 0.22, band: false }))
    if (m > 0) holes.push(light(f, s(-11.4), 0.85, 5.7, 7.2, { splay: 0.2, band: false }))
    if (hi) for (const h of [...holes]) { const a = h.map((v) => v[0]), z = Math.min(...h.map((v) => v[1])); K.bar(slate, f, [Math.min(...a) - 0.12, z - 0.18], [Math.max(...a) + 0.12, z - 0.18], 0.16, 0, 0.16) }
    K.plate(stone, f, K.whole(f, 0, zt), holes); K.moulding(brick, run, false, [[0.12, 0], [0.12, 2], [0, 2.15]])
    if (hi) { const n = 26; for (let i = 0; i < n; i++) { const c = ((i + 0.5) * f.w) / n; if (m > 0 && x1 - c > 1 && x1 - c < 10.8) continue; K.bar(stone, f, [c - 0.12, zt - 0.6], [c + 0.12, zt - 0.6], 0.26, 0, 0.24, 't') } }
    if (m < 0) for (const x of [-9, -3.45, 2.1, 7.7]) pier(f, s(x), 2.1, zt - 0.3, 0.9, 0.16, stone)
    K.moulding(stone, run, false, eaves(zt, 0.3))
    const a: V3 = [x0 - 0.12, y + m * 0.45, zt - 0.02], b: V3 = [x1 + 0.12, y + m * 0.45, zt - 0.02], c: V3 = [x1 + 0.12, yi - m * 0.1, 12.2], d: V3 = [x0 - 0.12, yi - m * 0.1, 12.2]
    K.roofSlab(lead, m > 0 ? [a, d, c, b] : [a, b, c, d], 0.16)
  }

  // ---- the northern transept with its portal
  {
    const x0 = 13.9, x1 = 24.7, y = 16.3, z = 13.65, zr = 18, f = K.walls([[x1, y], [x0, y]])[0], c = 5.4, ss = (zr - z) / c
    const por = K.arch(3.45, 2.4, 1.2, 3.3, S(10, 3)), holes = [-3, 0, 3].map((e) => light(f, c + e, 1.4, 7.75, 10.2, { splay: 0.24, band: false }))
    K.reveal(stone, f, por, 0, por, -0.3); K.plate(stone, f, por, hi ? [hole(f, K.rect(2.5, 3.38, 1.24, 3.2), -0.3, 0.2, red), hole(f, K.rect(3.52, 4.4, 1.24, 3.2), -0.3, 0.2, slate)] : [hole(f, K.rect(2.6, 4.3, 1.24, 3.2), -0.3, 0.2, red)], -0.3); holes.push(por)
    K.plate(stone, f, K.rect(0, 2 * c, 0, z), holes)
    const up: Contour[] = []
    if (hi) {
      for (const h of holes.slice(0, 3)) { const a = h.map((v) => v[0]), q = Math.min(...h.map((v) => v[1])); K.bar(slate, f, [Math.min(...a) - 0.15, q - 0.2], [Math.max(...a) + 0.15, q - 0.2], 0.18, 0, 0.2) }
      for (const [e, q] of [[0, 16.35], [1.5, 15.45], [-1.5, 15.45], [1.85, 14.15], [-1.85, 14.15]]) up.push(hole(f, K.roundel(c + e, q, 0.19, 6), 0, 0.35, slate))
      up.push(hole(f, [[c, 13.95], [c + 0.62, 14.6], ...[1, 2, 3, 4].map((k): XY => [c + 0.62 * Math.cos((k * 36) * DEG), 14.6 + 0.42 * Math.sin((k * 36) * DEG)]), [c - 0.62, 14.6]], 0, 0.35, glass))
    } else up.push(hole(f, K.roundel(c, 14.5, 0.5, 5), 0, 0.35, glass))
    K.plate(stone, f, [[0, z], [2 * c, z], [c, zr]], up); K.gableCoping(stone, inward(f, 0.25), c, c + 0.42, z - 0.42 * ss + 0.33, zr + 0.33, 0.32, 0.47)
    if (hi) for (const s of [0.1, 2 * c - 0.1]) K.bar(stone, f, [s - 0.45, z - 0.55], [s + 0.45, z - 0.55], 0.4, 0, 0.3)
    for (const [p, q] of [[[x1, N0 - 0.1], [x1, y]], [[x0, y], [x0, N0 - 0.1]]] as [XY, XY][]) { const g = K.walls([p, q])[0]; K.plain(stone, g, 0, z); K.moulding(stone, [p, q], false, eaves(z - 0.2, 0.27)) }
    K.gableRoof(slate, x0 - 0.35, x1 + 0.35, N0 - 0.4, y - 0.1, z - 0.35 * ss, zr, 'y', 0.2)
  }
  const apse = (x: number, y: number, r: number, a0: number, a1: number, z: number, top: number, cap: Part, lit: number[], n: number, wz: [number, number, number]) => {
    const cuts = S(3, 2), pts = K.arc(x, y, r, a0, a1, n * cuts)
    for (let i = 0; i < n; i++) { const da = (a1 - a0) / n, f = K.curve(x, y, r, a0 + i * da, a0 + (i + 1) * da, cuts); K.plate(stone, f, K.whole(f, 0, z), lit.includes(i) ? [light(f, f.w / 2, wz[0], wz[1], wz[2], { splay: 0.2, band: false, seg: S(7, 2) })] : []) }
    K.moulding(stone, pts, false, eaves(z, 0.3), true); K.coneRoof(cap, K.arc(x, y, r + 0.4, a0, a1, n * cuts).map(([a, b]): V3 => [a, b, z - 0.02]), [x, y, top], { round: true, floor: true })
  }
  apse(24.65, 11.6, 3.55, -90, 90, 10.4, 12.7, lead, [1], 3, [1.2, 5.2, 7.6])

  // ---- the southern transept and its apse
  {
    const x0 = 14, x1 = 25, y = -17.9, z = 18.1, zr = 23.4, f = K.walls([[x0, y], [x1, y]])[0], c = 5.5, ss = (zr - z) / c
    K.plate(stone, f, [[0, 0], [2 * c, 0], [2 * c, z], [c, zr], [0, z]], [light(f, c - 2.7, 1.15, 10.9, 13.6, { splay: 0.2, band: false }), light(f, c, 1.3, 10.9, 14.6, { splay: 0.2, band: false }), light(f, c + 2.7, 1.15, 10.9, 13.6, { splay: 0.2, band: false })])
    K.gableCoping(red, inward(f, 0.25), c, c + 0.42, z - 0.42 * ss + 0.33, zr + 0.33, 0.32, 0.47)
    for (const [p, q] of [[[x0, N1 + 0.1], [x0, y]], [[x1, y], [x1, N1 + 0.1]]] as [XY, XY][]) { const g = K.walls([p, q])[0]; K.plain(stone, g, 0, z); K.moulding(stone, [p, q], false, eaves(z - 0.2, 0.27)) }
    K.gableRoof(slate, x0 - 0.35, x1 + 0.35, y + 0.1, -5.7, z - 0.35 * ss, zr, 'y', 0.2)
    // the buttress with its slated slope at the corner
    const b = K.sq(24.2, -18.7, 1), t: XY[] = [[23.2, -17.9], [25.2, -17.9], [25.2, -17.7], [23.2, -17.7]]; loft(stone, [at(b, 0), at(b, 12.7)]); loft(slate, [at(K.sq(24.2, -18.7, 1.12), 12.6), at(t, 15.6)]); K.quad(slate, ...(at(K.sq(24.2, -18.7, 1.12), 12.6).reverse() as [V3, V3, V3, V3]))
    if (hi) K.moulding(brick, [[x0, y], [23.1, y]], false, [[0.14, 0], [0.14, 2.2], [0, 2.4]])
  }
  apse(24.95, -13.4, 3.75, -90, 90, 15.4, 18.6, slate, [0, 1, 2], 3, [1.15, 8.4, 11.8])
  apse(29.1, -8.95, 1.6, 180, 360, 7.6, 9.3, slate, [1], 3, [0.45, 4.4, 5.4])

  // ---- the sacristy passage in the north-east
  {
    const x0 = 24.6, x1 = 32.8, y0 = 6.4, y1 = 11.05, G = K.walls([[x1, y0], [x1, y1], [x0, y1]])
    K.plate(brick, G[0], [[0, 0], [G[0].w, 0], [G[0].w, 7.4], [0, 9.5]], [light(G[0], G[0].w / 2, 1, 3, 4.8, { splay: 0.12, band: false, wall: brick })]); K.plain(brick, G[1], 0, 7.4)
    K.roofSlab(slate, [[x0, y1 + 0.1, 7.45], [x0, y0, 9.65], [x1 + 0.25, y0, 9.65], [x1 + 0.25, y1 + 0.1, 7.45]], 0.2)
  }

  // ---- the pavilion left of the cloister, open below
  {
    const pair = (m: number): Contour => [[m - 1.31, 0], [m + 1.31, 0], ...[m + 0.72, m - 0.72].flatMap((q) => K.arch(q, 1.18, 0, 1.95, S(8, 3)).slice(2))]
    const x0 = 1.4, x1 = 10.4, y0 = 13.8, y1 = 22.7, z = 9.25, sz = 4.6, G = K.walls([[x1, y0], [x1, y1], [x0, y1], [x0, y0]])
    for (const i of [0, 1, 2]) {
      const f = G[i], side = i !== 1, holes: Contour[] = [], c = f.w / 2
      if (side) { // one wide arch on each side
        const s = i === 0 ? f.w - 3.5 : 3.5, o = K.arch(s, 3.4, 0, 2.2, S(12, 4)); K.reveal(stone, f, o, 0, o, -0.6, false)
        K.plate(stone, f, [[0, 0], o[0], ...o.slice(2).reverse(), o[1], [f.w, 0], [f.w, sz], [0, sz]]); if (hi) { for (const e of [-1, 1]) K.bar(stone, f, [s + e * 2.05 - 0.3, 2.02], [s + e * 2.05 + 0.3, 2.02], 0.2, 0, 0.16) }
      } else { // two blind arches, each over two small ones on columns
        const ms = [c - 2.1, c + 2.1], line: XY[] = [[0, 0]]
        for (const m of ms) { const o = pair(m); K.reveal(stone, f, o, hi ? -0.18 : 0, o, -0.6, false); line.push(o[0], ...o.slice(2).reverse(), o[1]) }
        if (!hi) { for (const m of ms) { const [x, y] = f.at(m, 0, -0.3); K.block(stone, x - 0.13, x + 0.13, y - 0.13, y + 0.13, 0, 1.97) } K.plate(stone, f, [...line, [f.w, 0], [f.w, sz], [0, sz]]) }
        else {
          const big = [c - 2.1, c + 2.1].map((m) => K.arch(m, 3.5, 0, 2.12, 14))
          K.plate(stone, f, [[0, 0], ...big.flatMap((o): XY[] => [o[0], ...o.slice(2).reverse(), o[1]]), [f.w, 0], [f.w, sz], [0, sz]])
          big.forEach((o, k) => { K.reveal(stone, f, o, 0, o, -0.18, false); const l = line.slice(1).slice(k * (line.length - 1) / 2, (k + 1) * (line.length - 1) / 2); K.plate(stone, f, [o[0], ...l, o[1], ...o.slice(2)], [], -0.18) })
          for (const [s, d] of [...ms.map((m) => [m, -0.4]), [c - 0.42, -0.1], [c + 0.42, -0.1], [c - 0.18, 0.02], [c + 0.18, 0.02], [c - 3.72, -0.1], [c + 3.72, -0.1]]) { const [x, y] = f.at(s, 0, d); K.column(stone, x, y, 0, d === -0.4 ? 1.97 : 1.95, d === -0.4 ? 0.14 : 0.11, 6, Math.PI / 2, true) }
          for (const e of [-1, 1]) K.bar(stone, f, [c + e * 4.15 - 0.42, 1.72], [c + e * 4.15 + 0.42, 1.72], 0.2, 0, 0.14)
        }
      }
      // the upper storey
      if (hi) {
        const sq1 = (s: number) => { holes.push(hole(f, K.rect(s - 0.42, s + 0.42, 6.05, 7.05), -0.12, 0.35, glass)); K.bar(slate, f, [s - 0.03, 6.05], [s + 0.03, 6.05], 1, -0.47, -0.39); K.bar(slate, f, [s - 0.42, 6.5], [s + 0.42, 6.5], 0.06, -0.47, -0.39); ring2(s) }, ring2 = (s: number) => { const o = K.arch(s, 1.1, 7.45, 7.75, 8), q = K.arch(s, 0.8, 7.6, 7.75, 8); K.plate(stone, f, o, [q], -0.05); K.reveal(stone, f, o, -0.12, o, -0.05); K.reveal(stone, f, q, -0.05, q, -0.12) }
        const P = side ? [i === 0 ? [f.w - 0.35 - 3.2, f.w - 0.35] : [0.35, 3.55]] : [[0.35, 2.55], [2.9, 6.1], [6.45, 8.65]]
        for (const [a, b] of P) {
          const k = holes.length
          if (!side && a === 2.9) { const s = c, O = K.roundel(s, 6.75, 1.2, 20), I = K.roundel(s, 6.75, 0.85, 20); K.reveal(stone, f, I, -0.25, I, -0.45); backing(glass, f, I, [], -0.45); const Q = quatrefoil(s, 6.75, 0.34, 5); K.plate(stone, f, I, [Q], -0.34); K.reveal(stone, f, Q, -0.34, Q, -0.45); holes.push(sink(stone, f, O, -0.12, 0.13, [I])) } else sq1((a + b) / 2)
          const mine = holes.splice(k); holes.push(sink(stone, f, K.friezeField(a, b, 4.95, 8.75, !side && a === 2.9 ? 7 : side ? 7 : 5, { seg: 3, leg: 0.14 }), 0, 0.12, mine))
        }
      } else if (!side) { holes.push(hole(f, K.roundel(c, 6.75, 0.8, 8), 0, 0.4, glass)); for (const e of [-1, 1]) holes.push(hole(f, K.rect(c + e * 3 - 0.5, c + e * 3 + 0.5, 6, 7.1), 0, 0.4, glass)) }
      K.plate(stone, f, K.whole(f, sz, z), holes)
    }
    const run: XY[] = [[x1, y0], [x1, y1], [x0, y1], [x0, y0]]; K.moulding(stone, run, false, string(sz, 0.2)); K.moulding(stone, run, false, eaves(z, 0.3))
    // the open ground floor: inner faces of the walls and the ceiling
    const t = 0.6, I: XY[] = [[x0 + t, y0], [x0 + t, y1 - t], [x1 - t, y1 - t], [x1 - t, y0]], V = K.walls(I)
    { const f = V[0], s = f.w - 2.9, o = K.arch(s, 3.4, 0, 2.2, S(12, 4)); K.plate(stone, f, [[0, 0], o[0], ...o.slice(2).reverse(), o[1], [f.w, 0], [f.w, 4.3], [0, 4.3]]) }
    { const f = V[2], s = 2.9, o = K.arch(s, 3.4, 0, 2.2, S(12, 4)); K.plate(stone, f, [[0, 0], o[0], ...o.slice(2).reverse(), o[1], [f.w, 0], [f.w, 4.3], [0, 4.3]]) }
    { const f = V[1], c = f.w / 2, L: XY[] = [[0, 0]]; for (const m of [c - 2.1, c + 2.1]) { const o = pair(m); L.push(o[0], ...o.slice(2).reverse(), o[1]) } K.plate(stone, f, [...L, [f.w, 0], [f.w, 4.3], [0, 4.3]]) }
    K.quad(stone, [x0 + t, y0, 4.3], [x0 + t, y1 - t, 4.3], [x1 - t, y1 - t, 4.3], [x1 - t, y0, 4.3])
    const o = 0.55, zz = z + 0.02, e: V3[] = [[x1 + o, y0 - 0.2, zz], [x1 + o, y1 + o, zz], [x0 - o, y1 + o, zz], [x0 - o, y0 - 0.2, zz]], A: V3 = [5.9, 19.5, 12.3], B: V3 = [5.9, 16.6, 12.3]
    K.quad(slate, e[0], e[1], A, B); K.tri(slate, e[1], e[2], A); K.quad(slate, e[2], e[3], B, A); K.tri(slate, e[3], e[0], B); K.quad(slate, e[3], e[2], e[1], e[0])
    // the low link beside it
    const l = K.walls([[13.9, 16.1], [10.4, 16.1]])[0]; K.plate(stone, l, K.whole(l, 0, 4.9), [light(l, 1.9, 0.5, 2.3, 3.2, { splay: 0.1, band: false, glass: slate })]); K.roofSlab(lead, [[10.3, 16.35, 4.9], [10.3, 13.7, 5.9], [14, 13.7, 5.9], [14, 16.35, 4.9]], 0.16)
  }

  return [
    { part: stone, material: { ...finish('tuff-stone', 0xcfc1a5), floodlight: flood } },
    { part: brick, material: { ...finish('tuff-brick', 0xb0a18a), floodlight: flood } },
    { part: red, material: { ...finish('red-sandstone', 0x8a6456), floodlight: flood } },
    { part: lead, material: finish('lead-roof', 0xb0bac2) },
    { part: slate, material: finish('slate-dark', 0x5a5e64) },
    { part: glass, material: PALETTE.window },
  ]
}
/** Night: the west front is lit from its forecourt, the long sides only faintly. */
function flood([x, , z]: V3, n: V3) {
  const u = n[2] > 0.5 ? 0.25 : 1
  return u * (x < -26 ? Math.max(0.25, 0.85 - 0.016 * z) : Math.max(0.15, 0.4 - 0.008 * z))
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-pantaleon.glb', 5700, 243e3], [true, 'cologne-st-pantaleon.detail.glb', 38000, 1.515e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Pantaleon', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
