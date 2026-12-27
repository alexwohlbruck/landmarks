/**
 * St. Kunibert, Cologne: the late Romanesque basilica on the Rhine. A galleried
 * apse between two square towers looks at the river, a long nave with aisles
 * runs west to a broad transept, and a tall tower stands over that transept.
 *
 *   bun generators/cologne-st-kunibert.ts
 *
 * Frame: metres, x along the nave to the east, y north, z up; y = 0 of the map
 * is 46.4 m above sea level, the ground at the apse. The square before the west
 * front lies 2 m higher. Every wall runs down to 0.
 *
 * Measured
 * - Plan: OSM way/316013323 and its parts, with the inner sides of the east
 *   towers corrected from the state's surface model and the photos.
 * - Eaves, ridges and tower heights: surface and terrain model of North
 *   Rhine-Westphalia (Geobasis NRW, dl-de/zero-2-0): west tower 45.8 m to the
 *   eaves and 56.4 to the point of the roof, east towers 37 and 46.4, nave 23.6
 *   and 32.3, transept 23.9 and 30.8 with its gables to 31.3.
 * - Storeys, windows, arches, strings and the apse with its eleven bays: read
 *   from photos (1), (4), (5) of Chris06 and 2036-38 and 5611 of R. Spekking
 *   after solving for the camera.
 *
 * Estimated
 * - The north side below the clerestory, from one photo of its wheel windows;
 *   the east walls of the transept; the crosses, the cock and the finials.
 * - Depths of niches and mouldings, and the arrangement of light and dark
 *   quoins, which is irregular in reality.
 * - Tones, sampled from photos in sun and under cloud.
 *
 * Invented or simplified
 * - The figures of the tympanum (Toni Zenz) are plain posts and the bronze door
 *   has eight plain panels. No single stones, no leaves on the capitals.
 * - The lead pattern of the windows is a plain grid.
 *
 * Left out: the kindergarten on the north aisle (way/316013321) and the brick
 * parish building (way/316013322), which have their own outlines in OSM.
 * No lamps: the free night photos show one light festival, not the everyday
 * lighting.
 *
 * Photos (Wikimedia Commons)
 * - "2026 St. Kunibert (Köln) (1)" to "(6)", Chris06, CC BY-SA 4.0
 * - "St. Kunibert Köln (2030-32)", "St. Kunibert Köln (2036-38)", "St. Kunibert
 *   Köln. Westfassade-5611", "St. Kunibert Köln - Westportal von Toni Zenz",
 *   Raimond Spekking, CC BY-SA 4.0
 * - "Cologne Germany St-Kunibert-01", "-11", "-12", CEphoto, Uwe Aranas, CC BY-SA 3.0
 * - "Köln, St. Kunibert (Außenansicht) (1)", Cmcmcm1, CC BY-SA 4.0
 * - "Köln Basilika St. Kunibert 1" and "3", Zairon, CC BY-SA 3.0
 * - "St. Kunibert (Köln) 20130605", Rolf Heinrich, CC BY 3.0
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { inward } from './cologne-st-gereon'
import { buttress, gothic, lobes, pierced, post, wall } from './cologne-st-severin'

const AY = -0.12 // the axis of the nave

/** A trefoil arch: a round lobe on two shoulders. `zs` is where the shoulders spring, `z` the centre of the lobe. */
function trefoil(c: number, w: number, z0: number, zs: number, z: number, r: number, seg: number): Contour {
  const h = w / 2, q = h - r * 0.72, a0 = Math.asin(Math.min(0.95, (z - zs - q * 0.75) / r)), out: Contour = [[c - h, z0], [c + h, z0]]
  for (let i = 0; i <= seg; i++) { const a = (Math.PI / 2) * (i / seg); out.push([c + h - q + q * Math.cos(a), zs + q * 0.75 * Math.sin(a)]) }
  for (let i = 0; i <= 2 * seg; i++) { const a = -a0 + ((Math.PI + 2 * a0) * i) / (2 * seg); out.push([c + r * Math.cos(a), z + r * Math.sin(a)]) }
  for (let i = seg; i >= 0; i--) { const a = (Math.PI / 2) * (i / seg); out.push([c - h + q - q * Math.cos(a), zs + q * 0.75 * Math.sin(a)]) }
  return out.filter((p, i) => { const b = out[(i + 1) % out.length]; return Math.hypot(p[0] - b[0], p[1] - b[1]) > 0.02 })
}

/** A contour on a curved wall with a point wherever it crosses a cut, so that its reveals bend with the wall. */
function bent(f: Facet, c: Contour): Contour {
  const k = f.cuts ?? 1, out: Contour = []
  c.forEach((a, i) => {
    const b = c[(i + 1) % c.length], t: number[] = []
    for (let j = 1; j < k; j++) { const q = ((f.w * j) / k - a[0]) / (b[0] - a[0]); if (q > 1e-3 && q < 1 - 1e-3) t.push(q) }
    out.push(a, ...t.sort((x, y) => x - y).map((q): XY => [a[0] + q * (b[0] - a[0]), a[1] + q * (b[1] - a[1])]))
  })
  return out
}

function build(hi: boolean) {
  const stone = new Part(), trim = new Part(), slate = new Part(), pale = new Part(), glass = new Part(), copper = new Part()
  const tw = { wall: stone, glass }, S = (a: number, b: number) => (hi ? a : b)
  const string = (z: number, o = 0.18, h = 0.3): [number, number][] => (hi ? [[0, z - h * 0.6], [o * 0.55, z - h * 0.5], [o, z - h * 0.1], [o, z], [0, z + h * 0.4]] : [[0, z - h * 0.6], [o, z], [0, z + h * 0.4]])
  const field = (s0: number, s1: number, z0: number, z1: number, n: number, o: { seg?: number; leg?: number; corbel?: number } = {}): Contour => (hi ? K.friezeField(s0, s1, z0, z1, n, { seg: 3, leg: 0.2, corbel: 0.24, ...o }) : K.rect(s0, s1, z0, z1))
  const round = (f: Facet, c: number, w: number, z0: number, zs: number, d = 0, order = 0, splay = 0.16, part = glass): Contour => K.window({ wall: stone, glass: part }, f, d, { c, w, z0, zs, seg: S(8, 3), depth: 0.35, splay, order: S(order, 0) })
  const slit = (f: Facet, c: number, z0: number, z1: number, d = 0, w = 0.34): Contour => { const r = K.rect(c - w / 2, c + w / 2, z0, z1); K.reveal(stone, f, r, d, r, d - 0.35); K.fill(slate, f, r, d - 0.35); return r }
  const lancet = (f: Facet, c: number, w: number, z0: number, zs: number, rise: number, d = 0): Contour => {
    const o = K.pointed(c, w + 0.7, z0 - 0.35, zs, rise * ((w + 0.7) / w), S(5, 2)), m = K.pointed(c, w + 0.36, z0 - 0.15, zs, rise * ((w + 0.36) / w), S(5, 2)), i = K.pointed(c, w, z0, zs, rise, S(5, 2))
    if (hi) { K.reveal(stone, f, o, d, o, d - 0.14); K.plate(stone, f, o, [m], d - 0.14); K.reveal(stone, f, m, d - 0.14, i, d - 0.5); K.fill(glass, f, i, d - 0.5); return o }
    K.reveal(stone, f, m, d, i, d - 0.4); K.fill(glass, f, i, d - 0.4); return m
  }
  /** Lead bars of a tall window, at depth d. */
  const leads = (f: Facet, c: number, w: number, z0: number, z1: number, d: number, n: number) => { if (hi) { for (let i = 1; i < n; i++) { const z = z0 + ((z1 - z0) * i) / n; K.bar(slate, f, [c - w / 2, z], [c + w / 2, z], 0.07, d, d + 0.07, 'e') } K.bar(slate, f, [c + 0.035, z0], [c + 0.035, z1], 0.07, d, d + 0.07, 'e') } }
  /** One storey of wall between pilasters: sunk fields under arches, the pilasters in stone `pil`. */
  const storey = (f: Facet, z0: number, z1: number, fz: [number, number], pil: [number, number][], p: Part, holes: (a: number, b: number, d: number) => Contour[], cut: Contour[] = []) => {
    const L = f.l(0), R = f.r(0), P = [...pil].sort((a, b) => a[0] - b[0]); let at = L
    const span = (a: number, b: number) => {
      if (b - a < 0.05) return
      if (b - a < 1.4) { K.fill(stone, f, K.rect(a, b, z0, z1), 0); return }
      const n = Math.max(3, Math.round((b - a) / 0.95)), q = field(a + 0.05, b - 0.05, fz[0], fz[1], n), hs = holes(a, b, S(-0.16, 0))
      K.plate(stone, f, K.rect(a, b, z0, z1), [...(hi ? [K.sink(stone, f, q, 0, 0.16, hs, stone, stone)] : hs), ...cut.filter((c) => c[0][0] > a && c[0][0] < b)])
    }
    if (!hi && p === stone) return void K.plate(stone, f, K.rect(L, R, z0, z1), [...holes(L, R, 0), ...cut])
    for (const [a, b] of P) { span(at, a); K.fill(p, f, K.rect(a, b, z0, z1), 0); at = b }
    span(at, R)
  }
  /** Quoins of light and dark blocks at one edge, long and short in turn, flush with the wall; returns the wall's outline without them. */
  const quoined = (f: Facet, z0: number, z1: number, holes: Contour[], L: boolean, R: boolean) => {
    if (!hi) { // long blocks only
      const n = 3, h = (z1 - z0) / n, q = 0.55, a = f.l(0), b = f.r(0)
      for (let i = 0; i < n; i++) { if (L) K.fill(i % 2 ? pale : trim, f, K.rect(a, a + q, z0 + i * h, z0 + (i + 1) * h), 0); if (R) K.fill(i % 2 ? pale : trim, f, K.rect(b - q, b, z0 + i * h, z0 + (i + 1) * h), 0) }
      return K.plate(stone, f, K.rect(a + (L ? q : 0), b - (R ? q : 0), z0, z1), holes)
    }
    const n = Math.round((z1 - z0) / 0.5), h = (z1 - z0) / n, q = (i: number) => [0.72, 0.42, 0.6, 0.36][i % 4], l = f.l(0), r = f.r(0), col = (i: number) => [trim, stone, trim, pale, stone, trim, pale][i % 7], out: Contour = []
    if (R) for (let i = 0; i < n; i++) { out.push([r - q(i), z0 + i * h], [r - q(i), z0 + (i + 1) * h]); K.fill(col(i), f, K.rect(r - q(i), r, z0 + i * h, z0 + (i + 1) * h), 0) } else out.push([r, z0], [r, z1])
    if (L) for (let i = n - 1; i >= 0; i--) { out.push([l + q(i), z0 + (i + 1) * h], [l + q(i), z0 + i * h]); K.fill(col(i), f, K.rect(l, l + q(i), z0 + i * h, z0 + (i + 1) * h), 0) } else out.push([l, z1], [l, z0])
    K.plate(stone, f, out, holes)
  }
  const plinth = (pts: XY[], z = 2.35, closed = false) => K.moulding(trim, pts, closed, [[0.14, 0], [0.14, z], [0, z + 0.2]])

  // ======================================================================== the western transept
  const X0 = -29.75, X1 = -15.72, YS = -18.75, YN = 18.5, EV = 23.9, ST = 12.75
  {
    const w = wall(X0, YN, X0, YS), c = w.w / 2, D = -0.16
    const pil: [number, number][] = [[0, 0.6], [c - 12.75, c - 11.9], [c - 6.7, c - 5.75], [c + 5.75, c + 6.7], [c + 11.9, c + 12.75], [w.w - 0.6, w.w]]
    // the portal: steps of pale stone with columns, a carved tympanum over a bronze door
    const sg = S(6, 2), G = 2.34, PA = K.pointed(c, 5.5, G, 7.2, 3.4, sg), PB = K.pointed(c, 4.7, G, 7.2, 2.95, sg), PC = K.pointed(c, 3.6, G, 7.2, 2.25, sg), dr = K.rect(c - 1.4, c + 1.4, G + 0.08, 6.3)
    K.plate(pale, w, PA, [PB], 0); K.reveal(pale, w, PB, 0, PB, -0.5); K.plate(pale, w, PB, [PC], -0.5); K.reveal(pale, w, PC, -0.5, PC, -0.95); K.plate(pale, w, PC, [dr], -0.95); K.reveal(pale, w, dr, -0.95, dr, -1.3); K.fill(slate, w, dr, -1.3)
    if (hi) {
      for (const e of [-1, 1]) for (const [u, d] of [[2.12, -0.32], [1.95, -0.62]]) { const [x, y] = w.at(c + e * u, 0, d); K.column(pale, x, y, G, 7.15, 0.13, 8, 0, true) }
      for (const e of [-1, 1]) K.bar(pale, w, [c + e * 2.4 - 0.45, 7.05], [c + e * 2.4 + 0.45, 7.05], 0.22, -0.5, 0.12)
      for (let i = 0; i < 2; i++) for (let k = 0; k < 4; k++) K.bar(trim, w, [c - 1.27 + i * 1.33, G + 0.35 + k * 0.95], [c - 0.06 + i * 1.33, G + 0.35 + k * 0.95], 0.8, -1.3, -1.22)
      { const [x, y] = w.at(c, 0, -0.85); post(pale, x, y, [[0.2, 6.75], [0.18, 7.5], [0.26, 8.1], [0.1, 8.3], [0.14, 8.45], [0.08, 8.65]], 0, 6) } // Christ between the crowd
      for (const u of [0.45, 0.8, 1.12]) for (const e of [-1, 1]) { const [x, y] = w.at(c + e * u, 0, -0.87); post(pale, x, y, [[0.15, 6.75], [0.13, 7.3], [0.07, 7.4], [0.1, 7.5], [0.05, 7.7]], 0, 5) }
    }
    const low = (f: Facet, a: number, b: number, d: number, cs: number[]) => cs.filter((s) => s > a && s < b).map((s) => round(f, s, 0.9, 5.75, 9.6, d, 0.16))
    // lower storey
    { const a = c - 5.75, b = c + 5.75, fr = field(a + 0.05, b - 0.05, 11.1, 12.3, 13); K.plate(stone, w, K.rect(a, b, 0, ST), [PA, ...(hi ? [K.sink(stone, w, fr, 0, 0.16, [], stone, stone)] : [])]) }
    storey({ ...w, l: () => 0, r: () => c - 5.75 }, 0, ST, [2.75, 12.3], pil.slice(0, 3), pale, (a, b, d) => low(w, a, b, d, [c - 15.25, c - 9.45]))
    storey({ ...w, l: () => c + 5.75, r: () => w.w }, 0, ST, [2.75, 12.3], pil.slice(3), pale, (a, b, d) => low(w, a, b, d, [c + 15.25, c + 9.45]))
    // upper storey: a pair of tall windows to a side, three in the middle
    storey(w, ST, EV, [13.35, 22.95], pil, stone, (a, b, d) => {
      const out: Contour[] = []
      for (const [u, q, zs] of [[-15.25, 1.35, 21.1], [-9.45, 1.35, 21.1], [-3.05, 1.15, 19.85], [0, 1.3, 21.5], [3.05, 1.15, 19.85], [9.45, 1.35, 21.1], [15.25, 1.35, 21.1]]) {
        const s = c + u; if (s < a || s > b) continue
        out.push(round(w, s, q, 13.95, zs, d, 0.16)); leads(w, s, q, 13.95, zs, d - 0.49, 7)
      }
      return out
    })
    // the gable walls to north and south
    for (const [y, k] of [[YS, 1], [YN, -1]]) {
      const f = k > 0 ? wall(X0, y, X1, y) : wall(X1, y, X0, y), m = f.w / 2, p: [number, number][] = [[0, 0.6], [m - 0.45, m + 0.45], [f.w - 0.6, f.w]]
      storey(f, 0, ST, [2.75, 12.3], p, pale, (a, b, d) => [m - 2.95, m + 2.95].filter((s) => s > a && s < b).map((s) => lancet(f, s, 1.15, 5.7, 9.9, 1.05, d)))
      storey(f, ST, EV, [13.35, 22.95], p, stone, (a, b, d) => [m - 2.95, m + 2.95].filter((s) => s > a && s < b).map((s) => { leads(f, s, 1.35, 14, 20.4, d - 0.5, 6); return lancet(f, s, 1.35, 14, 20.4, 1.3, d) }))
      // the gable, standing above the roof
      const O: Contour = [[0, EV], [f.w, EV], [f.w, 25.15], [f.w - 1.75, 25.15], [m, 31.0], [1.75, 25.15], [0, 25.15]], ni = K.arch(m, 1.5, 24.75, 27.3, S(8, 3))
      K.reveal(stone, f, ni, 0, ni, -0.16); K.fill(stone, f, ni, -0.16)
      K.plate(stone, f, O, [ni, slit(f, m - 2.15, 25, 26.35), slit(f, m + 2.15, 25, 26.35)])
      const g: Facet = { w: f.w, round: false, at: (s, z, d) => f.at(f.w - s, z, -0.6 - d), l: () => 0, r: () => f.w, n: (s) => f.n(s).map((v) => -v) as V3 }
      K.plate(stone, g, [[0, EV], [f.w, EV], [f.w, 25.15], [f.w - 1.75, 25.15], [m, 31.0], [1.75, 25.15], [0, 25.15]]); K.reveal(stone, f, O, -0.6, O, 0)
      const cap: Contour = [[-0.14, 25.05], [1.8, 25.05], [m, 30.9], [f.w - 1.8, 25.05], [f.w + 0.14, 25.05], [f.w + 0.14, 25.3], [f.w - 1.72, 25.3], [m, 31.3], [1.72, 25.3], [-0.14, 25.3]]
      pierced(pale, f, cap, [], -0.72, 0.13)
      K.fill(stone, f, [[0, EV - 0.1], [f.w, EV - 0.1], [f.w, 24.292], [m, 30.5], [0, 24.292]], -0.5) // closes the end of the roof behind it
    }
    // the sides to the east, north and south of the nave
    for (const [a, b, k] of [[YS, -6.5, 1], [6.3, YN, -1]]) {
      const f = wall(X1, a, X1, b), X = (u: number) => (k > 0 ? u : f.w - u), p: [number, number][] = [[X(0.3) - 0.3, X(0.3) + 0.3], [X(6.05) - 0.35, X(6.05) + 0.35]]
      const o = K.rect(Math.min(X(0), X(5.8)), Math.max(X(0), X(5.8)), 0, ST); K.plate(stone, f, K.rect(0, f.w, 0, ST), hi ? [round(f, X(3.2), 0.9, 5.75, 9.6)] : []); void o
      storey(f, ST, EV, [15.9, 22.95], p, stone, (s0, s1, d) => [X(3.2), X(9.1)].filter((s) => s > s0 && s < s1).map((s) => { leads(f, s, 1.25, 16.7, 20.7, d - 0.49, 5); return round(f, s, 1.25, 16.7, 20.7, d, 0.16) }))
    }
    K.quad(stone, [X0 - 0.1, -7, EV], [X0 + 0.5, -7, EV], [X0 + 0.5, 6.8, EV], [X0 - 0.1, 6.8, EV]) // the ledge before the tower
    const ring: XY[] = [[X1, 6.4], [X1, YN], [X0, YN], [X0, YS], [X1, YS], [X1, -6.55]]
    K.moulding(stone, ring, false, string(ST + 0.15, 0.24, 0.5)); K.moulding(stone, ring, false, hi ? [[0, 23.1], [0.16, 23.2], [0.16, 23.4], [0.36, 23.65], [0.36, EV], [0, EV]] : [[0, 23.1], [0.36, 23.65], [0.36, EV], [0, EV]])
    plinth([[X0, AY - 2.95], [X0, YS], [X1, YS], [X1, -13]]); plinth([[X1, 12.7], [X1, YN], [X0, YN], [X0, AY + 2.95]])
    for (const y of [[YS + 0.5, -5.9], [5.66, YN - 0.5]]) K.gableRoof(slate, X0 - 0.42, X1 + 0.42, y[0], y[1], EV + 0.02, 30.5, 'y', 0.18)
    // small lantern on the south arm
    const lx = (X0 + X1) / 2, ly = -16
    K.block(slate, lx - 0.8, lx + 0.8, ly - 0.8, ly + 0.8, 29.4, 31.6)
    K.walls(K.ngon(lx, ly, 0.75, S(8, 4)), true).forEach((f) => { const h = K.rect(0.09, f.w - 0.09, 31.9, 33.1); if (hi) { K.plate(pale, f, K.whole(f, 31.6, 33.4), [h]); K.reveal(pale, f, h, 0, h, -0.12); K.fill(slate, f, h, -0.12) } else K.plate(trim, f, K.whole(f, 31.6, 33.4)) })
    K.spire(pale, K.ngon(lx, ly, 0.75, S(8, 4)), 33.35, [lx, ly, 35.9], { over: 0.3 }); post(trim, lx, ly, [[0.05, 35.7], [0.05, 36.3], [0.14, 36.4], [0, 36.8]])
  }

  // ======================================================================== the west tower
  {
    const cx = -22.85, cy = AY, h = 6.65, F = K.walls(K.sq(cx, cy, h), true), Z0 = 35.1, TOP = 45.8 // 0 south, 1 east, 2 north, 3 west
    F.forEach((f, k) => {
      const m = f.w / 2, hs: Contour[] = []
      if (k !== 1 && (hi || k !== 2)) for (const e of [-1, 1]) {
        const o = K.arch(m + e * 2.95, 3.25, k === 3 ? 26.9 : 26.6, 30.55, S(12, 3)); K.reveal(stone, f, o, 0, o, -0.2); K.plate(stone, f, o, [slit(f, m + e * 2.95, 29.3, 31, -0.2)], -0.2); hs.push(o)
      }
      K.plate(stone, f, K.whole(f, 22, Z0), hs)
      const up = [-1, 1].map((e) => {
        const c = m + e * 2.9, o = gothic({ frame: trim, glass: slate }, f, 0, { c, w: 2.2, z0: 35.75, zs: 41.3, rise: 2.6, n: 3, seg: S(6, 2), splay: 0.32, depth: 0.5, trace: hi, bar: 0.2 })
        if (hi) { // the side lights are blind, the middle one has louvres
          for (const q of [-1, 1]) K.bar(trim, f, [c + q * 0.68 - 0.19, 35.9], [c + q * 0.68 + 0.19, 35.9], 5.3, -0.64, -0.56)
          for (let z = 36; z < 41; z += 0.62) K.bar(trim, f, [c - 0.27, z], [c + 0.27, z], 0.22, -0.64, -0.54, 'e')
        }
        return o
      })
      K.plate(stone, f, K.whole(f, Z0, TOP), up)
    })
    K.moulding(stone, K.sq(cx, cy, h), true, string(Z0 + 0.05, 0.28, 0.6))
    K.moulding(stone, K.sq(cx, cy, h), true, hi ? [[0, 45], [0.12, 45.1], [0.12, 45.3], [0.38, 45.6], [0.38, TOP], [0.3, TOP + 0.05]] : [[0, 45.1], [0.38, 45.6], [0.38, TOP], [0.3, TOP + 0.05]])
    K.fill(pale, { w: 1, round: false, at: (s, z) => [s, z, TOP + 0.05], l: () => 0, r: () => 1, n: () => [0, 0, 1] }, K.sq(cx, cy, h + 0.3), 0)
    K.broachSpire(slate, cx, cy, 5.75, TOP + 0.12, 4.25, 48.2, 56.4, 0)
    if (hi) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { // gargoyles
      const u = Math.SQRT1_2, at = (t: number, s: number, z: number): V3 => [cx + a * (h + t * u) - b * s * u * a * b, cy + b * (h + t * u) + s * u * a * b, z], r = [[-0.3, 0.26, 44.1], [0.5, 0.24, 44.25], [1.15, 0.13, 44.6]].map(([t, q, z]) => [at(t, -q, z), at(t, q, z), at(t, q, z + 2 * q), at(t, -q, z + 2 * q)])
      const c4 = (p: V3[]) => (a * b > 0 ? K.quad(trim, p[0], p[1], p[2], p[3]) : K.quad(trim, p[3], p[2], p[1], p[0]))
      for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) c4([r[i][j], r[i][(j + 1) % 4], r[i + 1][(j + 1) % 4], r[i + 1][j]]); c4(r[2])
    }
    post(trim, cx, cy, hi ? [[0.32, 55.9], [0.14, 57.2], [0.1, 58], [0.3, 58.15], [0.36, 58.4], [0.3, 58.65], [0.09, 58.8], [0.07, 62.9]] : [[0.3, 55.9], [0.1, 57.6], [0.09, 62.9]], 0, S(8, 4))
    K.block(trim, cx - 0.08, cx + 0.08, cy - 0.95, cy + 0.95, 60.75, 60.95)
    pierced(pale, wall(cx + 0.04, cy - 0.6, cx + 0.04, cy + 0.6), [[0.05, 63.5], [0.55, 62.85], [0.85, 63.05], [1.0, 63.8], [0.8, 63.75], [0.65, 63.4], [0.45, 63.45], [0.35, 64.0], [0.2, 63.85]], [], -0.09, 0) // the cock
  }

  // ======================================================================== nave and aisles
  const EN = 23.65, RI = 32.3, BX = [X1, -12, -5.9, 0.15, 6.4, 12.35, 18.2], AS = 12.1
  for (const k of [-1, 1]) {
    const y = k < 0 ? -6.55 : 6.35, f = k < 0 ? wall(X1, y, 18.25, y) : wall(18.25, y, X1, y), X = (x: number) => (k < 0 ? x - X1 : 18.25 - x), ya = k < 0 ? -12.83 : 12.58, g = k < 0 ? wall(X1, ya, 18.25, ya) : wall(18.25, ya, X1, ya)
    const cs = BX.slice(0, -1).map((a, i) => (a + BX[i + 1]) / 2), pil = BX.slice(1, -1).map((x): [number, number] => [X(x) - 0.25, X(x) + 0.25])
    storey(f, 15, EN, [16.05, 22.85], pil, stone, (a, b, d) => cs.map(X).filter((s) => s > a && s < b).map((s) => { leads(f, s, 1.35, 16.8, 20.5, d - 0.49, 5); return round(f, s, 1.35, 16.8, 20.5, d, 0.16) }))
    K.moulding(stone, k < 0 ? [[X1, y], [18.25, y]] : [[18.25, y], [X1, y]], false, [[0, 22.95], [0.14, 23.05], [0.14, 23.2], [0.4, 23.45], [0.4, EN], [0, EN]])
    // aisle: many-lobed rose windows in round frames, piers with a stepped foot between them
    const dx = X(-2.9), door = K.rect(dx - 0.65, dx + 0.65, 2.05, 4.75)
    if (k < 0) { K.reveal(trim, g, door, 0, door, -0.35); K.fill(slate, g, door, -0.35) }
    const hs = cs.slice(1).map((x) => {
      const s = X(x), o = K.roundel(s, 9.3, 2.0, 20), q = hi ? lobes(s, 9.3, 1.08, 0.44, 8, 5) : K.roundel(s, 9.3, 1.45, 8)
      if (!hi) { K.reveal(stone, g, K.roundel(s, 9.3, 1.75, 8), 0, q, -0.45); K.fill(glass, g, q, -0.45); return K.roundel(s, 9.3, 1.75, 8) }
      K.reveal(stone, g, o, 0, o, -0.16); K.plate(stone, g, o, [q], -0.16); K.reveal(stone, g, q, -0.16, q, -0.6)
      K.fill(glass, g, K.roundel(s, 9.3, S(1.6, 1.45), S(16, 8)), -0.6)
      if (hi) { for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8, u = [Math.cos(a), Math.sin(a)]; K.bar(slate, g, [s + u[0] * 0.5 + u[1] * 0.035, 9.3 + u[1] * 0.5 - u[0] * 0.035], [s + u[0] * 1.35 + u[1] * 0.035, 9.3 + u[1] * 1.35 - u[0] * 0.035], 0.07, -0.6, -0.53, 'e') } }
      return o
    })
    const fr = hi ? BX.slice(0, -1).map((a, i) => { const s0 = Math.min(X(a), X(BX[i + 1])) + 0.32, s1 = Math.max(X(a), X(BX[i + 1])) - 0.32; return K.sink(stone, g, K.friezeField(s0, s1, 11.36, 11.86, Math.round((s1 - s0) / 0.72), { seg: 2, leg: 0.2 }), 0, 0.12, [], stone, stone) }) : []
    K.plate(stone, g, K.whole(g, 0, AS), [...hs, ...fr, ...(k < 0 ? [door] : [])])
    K.moulding(stone, k < 0 ? [[X1, ya], [18.25, ya]] : [[18.25, ya], [X1, ya]], false, [[0, 11.86], [0.34, 12.0], [0.34, AS], [0, AS]])
    for (const x of BX.slice(1, -1)) { const s = X(x); if (k < 0) buttress(trim, g, s - 0.34, s + 0.34, [[0.75, 0], [0.75, 3.4], [0.45, 3.8], [0.45, 4.6], [0, 5.3]], 0, !hi); if (hi) K.bar(stone, g, [s - 0.2, k < 0 ? 5.32 : 0], [s + 0.2, k < 0 ? 5.32 : 0], k < 0 ? 6.58 : 11.9, 0, 0.12) }
    const z = AS + 0.05, a = ya + k * 0.4, b = y - k * 0.12, R: V3[] = k < 0 ? [[X1 - 0.1, a, z], [18.4, a, z], [18.4, b, 15.75], [X1 - 0.1, b, 15.75]] : [[18.4, a, z], [X1 - 0.1, a, z], [X1 - 0.1, b, 15.75], [18.4, b, 15.75]]
    K.roofSlab(slate, R, 0.2)
  }
  { // the long roof
    const o = 0.45, A: V3 = [-16.3, AY, RI], B: V3 = [28.55, AY, RI], z = EN + 0.03, s = -6.55 - o, n = 6.35 + o
    K.quad(slate, [-16.3, s, z], [28.55, s, z], B, A); K.quad(slate, [28.55, n, z], [-16.3, n, z], A, B); K.quad(slate, [28.55, s, z], [-16.3, s, z], [-16.3, n, z], [28.55, n, z]); K.tri(slate, [28.55, s, z], [28.55, n, z], B)
    if (hi) for (const k of [-1, 1]) for (const x of [-9.5, 0, 9.5]) { const y = (q: number) => AY + k * q, zr = (q: number) => RI - (q * (RI - z)) / 6.93, a: V3 = [x - 0.4, y(2.6), zr(2.6) - 0.03], b: V3 = [x + 0.4, y(2.6), zr(2.6) - 0.03], t: V3 = [x, y(2.6), zr(2.6) + 0.55], e: V3 = [x, y(2.05), zr(2.05) - 0.05]; if (k < 0) { K.tri(slate, a, b, t); K.tri(slate, b, e, t); K.tri(slate, a, t, e) } else { K.tri(slate, b, a, t); K.tri(slate, b, t, e); K.tri(slate, a, e, t) } }
  }

  // ======================================================================== the two east towers
  const TX0 = 18.2, TX1 = 29.14, TE = 37.05
  for (const [y0, y1, k] of [[-12.95, -4.95, -1], [4.75, 12.7, 1]]) {
    const C: XY[] = [[TX0, y0], [TX1, y0], [TX1, y1], [TX0, y1]], F = K.walls(C, true), side = k < 0 ? 0 : 2 // 0 south, 1 east, 2 north, 3 west
    F.forEach((f, i) => {
      const w = f.w, m = w / 2, outer = i === side, inner = i === (side + 2) % 4, long = i % 2 === 0, e = k < 0 ? 1 : -1 // e: which way the nave lies on the east face
      // lower storeys: round-headed windows in blind arches
      if (!inner) {
        const cs = i === 3 ? [] : outer ? [m - 2.45, m + 2.45] : [m - e * 1.22], hs = cs.map((c) => { const a = K.arch(c, 3.15, 2.75, 9.85, S(12, 3)); K.reveal(stone, f, a, 0, a, -0.3); K.plate(stone, f, a, [round(f, c, 1.1, 7.5, 9.35, -0.3, 0.2)], -0.3); return a })
        quoined(f, 0, 12.2, hs, i !== 3 && !(i === 1 && k > 0), i !== 3 && !(i === 1 && k < 0))
        const up = i === 3 ? [K.arch(m, 4.6, 12.95, 16.1, S(12, 3))] : cs.map((c) => K.arch(c, 3.15, 12.9, 17.0, S(12, 3)))
        up.forEach((a, j) => { K.reveal(stone, f, a, 0, a, -0.3); const hole = i === 3 ? [] : [round(f, cs[j], 1.3, 13.3, 17.0, -0.3, 0.2)]; K.plate(stone, f, a, hole, -0.3); if (i !== 3) leads(f, cs[j], 1.3, 13.3, 17, -0.79, 6) })
        quoined(f, 12.2, 19.8, up, i !== 3 && !(i === 1 && k > 0), i !== 3 && !(i === 1 && k < 0))
      }
      // third storey: two trefoil arches with a slit
      {
        const cs = long ? [m - 2.4, m + 2.4] : [m - 1.66, m + 1.66], W = long ? 3.0 : 2.45
        const hs = !hi && (inner || i === 3) ? [] : cs.map((c) => { const byApse = i === 1 && (c - m) * e > 0, z0 = byApse ? 22.35 : 20.95, a = hi ? trefoil(c, W, z0, 24.9, 26.55, 0.8, 5) : K.arch(c, W, z0, 25.7, 4); K.reveal(stone, f, a, 0, a, -0.34); K.plate(stone, f, a, inner || byApse ? [] : [slit(f, c, 22.8, 25.8, -0.34)], -0.34)
          if (hi) { for (const q of [-1, 1]) { const [x, y] = f.at(c + q * (W / 2 - 0.12), 0, -0.2); K.column(stone, x, y, z0, 24.95, 0.1, 6, 0, true) } if (!byApse) K.bar(trim, f, [c - W / 2 + 0.02, 20.35], [c + W / 2 - 0.02, 20.35], 0.55, 0, 0.12, '') }
          return a })
        K.plate(stone, f, K.whole(f, 19.8, 28.8), hs)
      }
      // belfry: two pointed arches, each over a pair of lights (three on the long sides)
      {
        const cs = long ? [m - 2.35, m + 2.35] : [m - 1.68, m + 1.68], W = long ? 3.5 : 2.6, n = long ? 3 : 2, lw = (W - 0.5) / n
        const hs = (!hi && (inner || i === 3) ? [] : cs).map((c) => {
          const a = K.pointed(c, W, 29.55, 33.75, long ? 2.05 : 1.75, S(6, 2)); K.reveal(stone, f, a, 0, a, -0.34)
          const li = Array.from({ length: n }, (_, j) => K.pointed(c - W / 2 + 0.25 + (j + 0.5) * lw, lw - 0.2, 31.7, long && j === 1 ? 33.8 : 33.3, lw * 0.75, S(4, 1))), open = (j: number) => long && j === 1
          const use = hi ? li : long ? [li[1]] : []
          K.plate(stone, f, a, use, -0.34)
          use.forEach((l, j) => { const o = open(hi ? j : 1); K.reveal(stone, f, l, -0.34, l, o ? -0.8 : -0.6); K.fill(o ? slate : stone, f, l, o ? -0.8 : -0.6); if (o && hi) for (let z = 31.95; z < 33.9; z += 0.5) K.bar(trim, f, [c - lw / 2 + 0.1, z], [c + lw / 2 - 0.1, z], 0.18, -0.8, -0.66, 'e') })
          if (hi) {
            for (let j = 1; j < n; j++) { const [x, y] = f.at(c - W / 2 + 0.25 + j * lw, 0, -0.26); K.column(stone, x, y, 31.7, 33.4, 0.09, 6, 0, true) }
            for (const q of [-1, 1]) K.bar(stone, f, [c + q * (W / 2 - 0.1) - 0.09, 31.7], [c + q * (W / 2 - 0.1) + 0.09, 31.7], 2.1, -0.34, -0.14)
            K.bar(stone, f, [c - 0.28, 29.55], [c + 0.28, 29.55], 1.8, -0.34, -0.2, 't')
          }
          K.bar(trim, f, [c - W / 2 - 0.05, 31.32], [c + W / 2 + 0.05, 31.32], 0.32, -0.34, 0.12)
          return a
        })
        const nf = long ? 13 : 9
        if (hi) hs.push(K.sink(stone, f, K.friezeField(0.35, w - 0.35, 35.95, 36.45, nf, { seg: 2, leg: 0.2 }), 0, 0.12, [], stone, stone))
        K.plate(stone, f, K.whole(f, 28.8, TE), hs)
      }
    })
    const open: XY[] = k < 0 ? [[TX0, -6.7], [TX0, y0], [TX1, y0], [TX1, -7.61]] : [[TX1, 7.37], [TX1, y1], [TX0, y1], [TX0, 6.5]]
    plinth(k < 0 ? open.slice(1) : open.slice(0, 3)); K.moulding(trim, open, false, string(12.35, 0.26, 0.6)); K.moulding(trim, open, false, string(20.0, 0.26, 0.55)); K.moulding(trim, C, true, string(28.95, 0.3, 0.6))
    K.moulding(stone, C, true, hi ? [[0, 36.5], [0.14, 36.6], [0.14, 36.75], [0.34, 36.95], [0.34, TE + 0.05], [0, TE + 0.05]] : [[0, 36.4], [0.34, 36.95], [0.34, TE + 0.05], [0, TE + 0.05]])
    const o = 0.42, z = TE + 0.02, cx = (TX0 + TX1) / 2, cy = (y0 + y1) / 2, E: V3[] = [[TX0 - o, y0 - o, z], [TX1 + o, y0 - o, z], [TX1 + o, y1 + o, z], [TX0 - o, y1 + o, z]]; K.coneRoof(slate, E, [cx, cy, 46.4], { closed: true, floor: true })
    // copper finials: a ribbed ball and a star
    post(copper, cx, cy, hi ? [[0.16, 46.0], [0.08, 46.6], [0.34, 46.85], [0.44, 47.15], [0.34, 47.45], [0.07, 47.65], [0.05, 48.4], [0.05, 49.1]] : [[0.1, 46.0], [0.42, 47.1], [0.06, 47.7], [0, 49.1]], 0, S(8, 4))
    if (hi) for (const [a, b, c] of [[0.42, 0.05, 0.05], [0.05, 0.42, 0.05]]) K.block(copper, cx - a, cx + a, cy - b, cy + b, 48.5 - c, 48.5 + c)
  }
  { // the gable between them
    const f = wall(TX1, -5, TX1, 4.8), m = AY + 5, r = 1.38
    const G: Contour = [[0, 21], [f.w, 21], [f.w, RI + 0.3 - r * (f.w - m)], [m, RI + 0.3], [0, RI + 0.3 - r * m]], hs = [K.arch(m, 1.5, 26.5, 30.1, S(8, 3)), K.arch(m - 2.1, 1.35, 25, 27.4, S(8, 3)), K.arch(m + 2.1, 1.35, 25, 27.4, S(8, 3))]
    for (const a of hs) { K.reveal(stone, f, a, 0, a, -0.34); K.fill(stone, f, a, -0.34) }
    K.plate(stone, f, G, hs); K.gableCoping(pale, inward(f, 0.6), m, 4.83, RI + 0.5 - r * 4.83, RI + 0.5, 0.24, 0.75)
    { const b = wall(TX1 - 0.5, 4.8, TX1 - 0.5, -5), mb = 4.8 - AY; K.plate(stone, b, [[0, 25], [b.w, 25], [b.w, RI + 0.3 - r * (b.w - mb)], [mb, RI + 0.3], [0, RI + 0.3 - r * mb]]) }
    const z = RI + 0.45; K.block(trim, TX1 - 0.12, TX1 - 0.02, AY - 0.05, AY + 0.05, z - 0.4, z + 3); K.block(trim, TX1 - 0.12, TX1 - 0.02, AY - 0.85, AY + 0.85, z + 1.85, z + 1.95)
    if (hi) for (const [y, q] of [[-0.85, 1.9], [0.85, 1.9], [0, 2.95], [0, 1.9]]) K.block(trim, TX1 - 0.15, TX1 + 0.01, AY + y - 0.17, AY + y + 0.17, z + q - 0.17, z + q + 0.17)
  }

  // ======================================================================== the apse
  {
    const cx = 29.1, cy = AY, R = 7.5, N = 11, step = 180 / N, cuts = S(2, 1)
    for (let i = 0; i < N; i++) {
      const f = K.curve(cx, cy, R, -90 + i * step, -90 + (i + 1) * step, cuts), w = f.w, c = w / 2, lit = i % 2 === 1, a = w - 0.52, sg = S(7, 3)
      const z2 = 9.2, A0 = K.arch(c, a, 2.75, 9.4, sg), A = bent(f, A0)
      // lower storey: blind arcade, its pilasters of light and dark blocks, the arches of trachyte
      K.reveal(trim, f, A, 0, A, -0.28); K.plate(stone, f, A, lit ? [round(f, c, 0.95, 7.0, 8.65, -0.28, 0.16, 0.12)] : [], -0.28)
      const q = (w - a) / 2, n = S(12, 2), hz = (z2 - 2.35) / n
      K.plate(trim, f, [...K.whole(f, 0, 2.75).slice(0, cuts + 1), ...K.whole(f, 0, 2.75).slice(cuts + 1)], [])
      for (const [s0, s1] of [[0, q], [w - q, w]]) for (let j = 0; j < n; j++) K.fill((j * 7 + (i + (s0 ? 1 : 0)) * 3) % 5 < 2 ? pale : (j * 7 + (i + (s0 ? 1 : 0)) * 3) % 5 < 4 ? trim : stone, f, K.rect(s0, s1, Math.max(2.75, 2.35 + j * hz), 2.35 + (j + 1) * hz), 0)
      const tp = K.whole(f, 0, 10.9).slice(cuts + 1)
      K.plate(trim, f, [[0, z2], [q, z2], ...A0.slice(2).reverse(), [w - q, z2], [w, z2], ...tp], [])
      // main storey: tall windows in deep niches between blind arches on columns
      const B = bent(f, lit ? K.arch(c, 1.78, 11.5, 16.55, sg) : K.arch(c, 1.6, 11.5, 16.1, sg)), d = lit ? -0.65 : -0.34
      K.reveal(stone, f, B, 0, B, d); if (lit) { const g = bent(f, K.arch(c, 1.5, 11.75, 16.35, sg)); K.plate(stone, f, B, [g], d); K.reveal(stone, f, g, d, g, d - 0.2); K.fill(glass, f, g, d - 0.2); if (hi) leads(f, c, 1.5, 11.75, 16.3, d - 0.2, 6) } else K.plate(stone, f, B, [], d)
      K.plate(stone, f, K.whole(f, 10.9, 18.7), [B])
      if (i) { const [x, y] = f.at(0, 0, 0.12), g = f.n(0), t = Math.atan2(g[1], g[0]); if (hi) { K.column(pale, x, y, 11.9, 16.0, 0.12, 6, t, false); post(trim, x, y, [[0.14, 15.9], [0.22, 16.2], [0.22, 16.35]], t + Math.PI / 4); post(trim, x, y, [[0.22, 11.45], [0.22, 11.65], [0.14, 11.95]], t + Math.PI / 4) } else K.bar(pale, f, [-0.13, 11.5], [0.13, 11.5], 4.8, 0, 0.2) }
      // the open gallery: pairs of arches between piers
      if (hi) K.dwarfGallery({ wall: stone, shaft: stone, glass: slate }, f, 18.95, 21.45, 2, { spring: 20.55, s0: 0.2, s1: w - 0.2, deep: 1.0, r: 0.11, seg: 5, leg: 0.28, sides: 6, dark: () => i > 0 && i < N - 1 })
      else { const o = bent(f, K.rect(0.14, w - 0.14, 18.95, 20.95)); K.plate(stone, f, K.whole(f, 18.7, 21.45), [o]); K.reveal(stone, f, o, 0, o, -0.5); K.fill(i && i < N - 1 ? slate : stone, f, o, -0.5); K.bar(stone, f, [c - 0.14, 18.95], [c + 0.14, 18.95], 2, -0.5, -0.05, 'e') }
      if (hi) K.plate(stone, f, K.whole(f, 18.7, 18.95))
    }
    const P = K.arc(cx, cy, R, -90, 90, N * cuts), P1 = K.arc(cx, cy, R, -90, 90, S(N * cuts, N))
    K.moulding(trim, P1, false, [[0.2, 0], [0.2, 2.0], [0.08, 2.35], [0, 2.5]], true); K.moulding(trim, P1, false, string(11.3, 0.24, 0.6), true); K.moulding(trim, P1, false, string(18.75, 0.18, 0.3), true)
    K.moulding(stone, P1, false, hi ? [[0, 21.3], [0.14, 21.4], [0.14, 21.6], [0.26, 21.75], [0.26, 21.95], [0.42, 22.22], [0, 22.34]] : [[0, 21.3], [0.42, 22.15], [0, 22.34]], true)
    K.coneRoof(slate, K.arc(cx, cy, R + 0.68, -90, 90, S(N * 2, N)).map(([x, y]): V3 => [x, y, 22.27]), [cx + 0.02, cy, 26.4], { round: true, floor: true })
  }
  { // the small chapel in the corner beside it
    const P: XY[] = [[34.45, 4.3], [35.7, 12.64], [29.0, 12.64]], F = K.walls(P)
    F.forEach((f, i) => {
      const hs = i ? [] : [3.6, 6.9].map((s) => { const r = K.rect(s - 0.5, s + 0.5, 4.75, 5.9); K.reveal(trim, f, r, 0, r, -0.3); K.fill(glass, f, r, -0.3); if (hi) for (const u of [-0.17, 0.17]) K.bar(slate, f, [s + u + 0.03, 4.75], [s + u + 0.03, 5.9], 0.06, -0.3, -0.23, 'e'); return r })
      K.plate(stone, f, K.whole(f, 0, 7.0), hs)
    })
    plinth(P, 1.2); K.moulding(stone, P, false, [[0, 6.75], [0.25, 6.9], [0.25, 7.0], [0, 7.0]])
    K.coneRoof(slate, [[34.75, 4.0, 7.02], [36.1, 13.15, 7.02], [28.72, 13.15, 7.02], [28.72, 4.0, 7.02]], [32.2, 10.0, 9.5], { closed: true, floor: true })
  }

  return [
    { part: stone, material: finish('tuff-stone', 0xcbbca0) },
    { part: trim, material: finish('trachyte', 0x807767) },
    { part: slate, material: finish('slate-and-openings', 0x54555b) },
    { part: pale, material: finish('light-stone-and-lead', 0xc8c4b8) },
    { part: glass, material: PALETTE.window },
    { part: copper, material: finish('green-copper', 0x6d9f8d) },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-kunibert.glb', 6450, 247e3], [true, 'cologne-st-kunibert.detail.glb', 38000, 1.43e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Kunibert', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
