/**
 * Hotel Olympia (Olympia Hotel), Drachenbahn 20, Kiel-Schilksee, 1972 (Olympic centre by Storch & Ehlers). Low and detail GLB.
 *
 *   bun generators/kiel-olympia-hotel.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM way/108015850 and the entrance roof
 * way/179295514 (ODbL); Wikimedia Commons:
 *   Gunnar Klack, CC BY-SA 4.0: "2024-08-29-Olympiazentrum-Schilksee-Hotel-Olympia-1.jpg" (south and west sides) and
 *   "...-2.jpg" (north and west sides), both of 2024 and the source of all colours
 *   Genet, CC BY-SA 3.0: "Kiel - Olympiazentrum N.JPG" (2008, east side)
 *   Friedrich Magnussen, Stadtarchiv Kiel, CC BY-SA 3.0 de: "Olympiazentrum Schilksee (Kiel 67.364).jpg" (1970s, east and
 *   south sides, roof house) and "Hotel Olympia in Schilksee (Kiel 53.050).jpg" (1972, the lettering whole)
 *
 * Measured: outline and the 34.5 m parapet from LoD2; storeys of 2.78 m, bays, bands and the stair towers' extra
 * 2.35 m from the two photos of 2024, whose cameras were solved against the outline (the photos had been
 * straightened, which stretched heights by 6 %; that is taken out again).
 * The building repeats itself when turned by 180 degrees: the photos show it for all four sides, so one half is
 * written and drawn twice.
 * Estimated: depths of balconies and bands, the roof house (2.6 m over the parapet, from its shadow and two photos).
 * Left out: awnings, glazing single tenants added, flower tubs, aerials, the planted strip to the boat hall.
 * The missing strokes of the 2024 lettering ("H", "l") are drawn whole.
 * The low model paints the balconies' side walls as concrete, so that the fronts stay calm from afar.
 * Night: lit windows only.
 *
 * Frame: x along the entrance front, bearing 333.93, anchor 10.16726 E 54.42962 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, type Face, finishModel, pt, triangulate } from './kiel-nikolaikirche'
import { from } from './kiel-schloss'
import { Pen, strokes } from './lettering'

type P2 = [number, number]
const B = 0.3 // the model's y = 0 in LoD2 heights
const T = 34.83, T2 = 37.18, DECK = T - 0.8, STEP = 2.78, OUT = 0.25
const joint = (k: number) => 34.09 - STEP * k // slab of storey k, counted from the roof
const top = (k: number) => (k ? joint(k) + 0.74 : T), low = (k: number) => joint(k) - 0.33 // a band's upper and lower edge
const turn = (p: P2): P2 => [1.9 - p[0], 0.36 - p[1]]

/** pier, window, panel, balcony, and the glazed ground floor of the entrance front */
type Kind = 'p' | 'w' | 'n' | 'b'
const SOUTH: [number, Kind][] = [[0.46, 'p'], [1.46, 'w'], [2.66, 'n'], [6.01, 'b'], [6.41, 'p'], [7.46, 'w'], [8.56, 'n'], [11.91, 'b'], [12.31, 'p'], [13.31, 'w'], [14.41, 'n'], [17.41, 'b'], [17.82, 'p']]
const WEST: [number, Kind][] = [[0.5, 'p'], [3.6, 'b'], [3.98, 'p'], [6.94, 'b'], [7.28, 'p'], [10.5, 'b'], [10.84, 'p'], [13.93, 'b'], [14.58, 'p']]

function build(detail: boolean) {
  // the low model keeps window and panel flush with the piers and lets only the balconies stand out
  const IN: Record<Kind, number> = { p: 0, w: detail ? -0.3 : 0, n: detail ? -0.12 : 0, b: -1.5 }, DF: Record<Kind, number> = { p: 0, w: detail ? OUT : 0, n: 0, b: OUT }
  const wall = new Part(), glass = new Part(), panel = new Part(), light = new Part(), steel = new Part(), blue = new Part()
  const q = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) => p.quad(pt(f, s0, z0, d), pt(f, s1, z0, d), pt(f, s1, z1, d), pt(f, s0, z1, d))
  /** Level strip between depths d0 < d1. */
  const flat = (p: Part, f: Face, s0: number, s1: number, d0: number, d1: number, z: number, up: boolean) => { if (d1 - d0 < 0.001) return; const a = pt(f, s0, z, d1), b = pt(f, s1, z, d1), c = pt(f, s1, z, d0), e = pt(f, s0, z, d0); if (up) p.quad(a, b, c, e); else p.quad(e, c, b, a) }
  /** A face at s between depths d0 < d1; `right` looks towards +s. */
  const cheek = (p: Part, f: Face, s: number, d0: number, d1: number, z0: number, z1: number, right: boolean) => { const a = pt(f, s, z0, d0), b = pt(f, s, z0, d1), c = pt(f, s, z1, d1), e = pt(f, s, z1, d0); if (right) p.quad(b, a, e, c); else p.quad(a, b, c, e) }

  /** A front of bays: bands at every storey, openings between them. `hall` is the entrance's ground floor. */
  const front = (f: Face, cells: [number, Kind][], hall: boolean) => {
    const C = cells.map(([s1, t], i) => ({ s0: i ? cells[i - 1][0] : 0, s1, t }))
    for (const c of C) if (c.t === 'p') q(wall, f, c.s0, c.s1, B, T, 0)
    for (let k = 0; k <= 12; k++) {
      const last = k === 12, bot = last ? B : low(k)
      if (!(last && hall)) for (let i = 0; i < C.length; i++) { // bands
        const c = C[i], d = DF[c.t]; if (c.t === 'p') continue
        if (!d) { if (detail || c.t === 'w') q(wall, f, c.s0, detail ? c.s1 : C[i + 1].s1, bot, top(k), 0); continue }
        const zb = last ? B : joint(k) - 0.05
        q(wall, f, c.s0, c.s1, zb, top(k), d)
        if (!last) wall.quad(pt(f, c.s0, bot, 0), pt(f, c.s1, bot, 0), pt(f, c.s1, zb, d), pt(f, c.s0, zb, d))
        for (const [s, r] of [[c.s0, false], [c.s1, true]] as const) { const v = [pt(f, s, zb, d), pt(f, s, top(k), d), pt(f, s, top(k), 0), pt(f, s, bot, 0)]; if (r) wall.quad(v[0], v[3], v[2], v[1]); else wall.quad(v[0], v[1], v[2], v[3]) }
        if (!k) flat(light, f, c.s0, c.s1, 0, d, T, true)
      }
      if (last) break
      // the opening under band k
      const b = low(k), gf = k === 11 && hall, a = gf ? B : top(k + 1), din = (t: Kind) => (gf && t !== 'p' ? -1.3 : IN[t])
      for (let i = 0; i < C.length; i++) {
        const c = C[i], di = din(c.t); if (c.t === 'p') continue
        const pair = !detail && !gf && c.t !== 'b', e1 = pair && c.t === 'w' ? C[i + 1].s1 : c.s1 // the low model covers window and panel at once
        if (!pair || c.t === 'w') flat(wall, f, c.s0, e1, di, 0, b, false)
        for (const [s, r, o] of [[c.s0, true, C[i - 1]], [c.s1, false, C[i + 1]]] as const) { const e = din(o.t); if (e > di) cheek(detail && c.t === 'b' && !gf ? panel : wall, f, s, di, e, a, b, r) }
        if (gf) {
          if (C[i - 1].t !== 'p') continue
          const s0 = c.s0, s1 = C[i + 2].s1; q(glass, f, s0, s1, a, b, di)
          if (detail) { const n = 4; for (let j = 0; j <= n; j++) { const s = Math.min(s1 - 0.05, Math.max(s0 + 0.05, s0 + ((s1 - s0) * j) / n)); box(steel, f, s - 0.05, s + 0.05, a, b, di + 0.09, di - 0.02) } box(steel, f, s0, s1, 2.45, 2.55, di + 0.07, di - 0.02); box(steel, f, s0, s1, a, a + 0.1, di + 0.07, di - 0.02) }
          continue
        }
        if (c.t === 'n') { q(panel, f, c.s0, c.s1, a, b, di); if (detail) flat(wall, f, c.s0, c.s1, di, 0, a, true)
          if (detail) { const n = 3; for (let j = 0; j < n; j++) { const w = (c.s1 - c.s0) / n, s = c.s0 + (j + 0.25) * w; box(panel, f, s, s + w / 2, a, b, di + 0.07, di - 0.02) } }
          continue }
        if (c.t === 'w') { q(glass, f, c.s0, c.s1, a, b, di); flat(wall, f, c.s0, e1, di, DF.w, a, true)
          if (detail) { const e = di + 0.09, g = di - 0.02; box(steel, f, c.s0, c.s0 + 0.09, a, b, e, g); box(steel, f, c.s1 - 0.09, c.s1, a, b, e, g); box(steel, f, c.s0, c.s1, b - 0.45, b - 0.37, e - 0.01, g) }
          continue }
        if (!detail) { q(glass, f, c.s0, c.s1, a, b, di); flat(wall, f, c.s0, c.s1, di, OUT, a, true); continue }
        // a hollow balcony, on the ground floor filled up, as the map's ground is higher there: parapet, floor, back wall with a door and a window
        const z = k === 11 ? a - 0.1 : joint(k + 1) - 0.02, th = 0.12, g = di
        flat(wall, f, c.s0, c.s1, th, OUT, a, true); q(wall, { o: pt(f, c.s1, 0, th), u: [-f.u[0], -f.u[1], 0], n: [-f.n[0], -f.n[1], 0] }, 0, c.s1 - c.s0, z, a, 0)
        flat(wall, f, c.s0, c.s1, di, th, z, true)
        for (const [s, o] of [[c.s0, C[i - 1]], [c.s1, C[i + 1]]] as const) cheek(panel, f, s, di, din(o.t), z, a, s === c.s1 ? false : true)
        for (const [s, o] of [[c.s0, C[i - 1]], [c.s1, C[i + 1]]] as const) { const e = din(o.t); if (e < th) cheek(wall, f, s, e, th, z, a, s === c.s1 ? false : true) }
        q(glass, f, c.s0, c.s1, z, b, g)
        const m = [c.s0 + (c.s1 - c.s0) * 0.38, c.s0 + (c.s1 - c.s0) * 0.69]
        for (const s of m) box(steel, f, s - 0.06, s + 0.06, z - 0.12, b - 0.12, g + 0.09, g - 0.02)
        box(steel, f, c.s0, c.s1, b - 0.12, b, g + 0.08, g - 0.02); box(wall, f, c.s0 + (c.s1 - c.s0) * 0.38 + 0.03, c.s1 + 0.07, z, joint(k + 1) + 0.9, g + 0.17, g - 0.02); box(steel, f, c.s0, c.s1, a + 0.12, a + 0.18, 0.02, -0.04); back(f, c.s0, c.s1, a + 0.12, a + 0.18, -0.04)
      }
    }
    if (detail) for (const c of C) q(light, f, c.s0, c.s1, T, T + 0.1, DF[c.t]) // the metal edge of the roof
  }
  /** Closes the back of a rail. */
  const back = (f: Face, s0: number, s1: number, z0: number, z1: number, d: number) => steel.quad(pt(f, s1, z0, d), pt(f, s0, z0, d), pt(f, s0, z1, d), pt(f, s1, z1, d))

  /** A blank wall of concrete slabs; in the detail model with open joints at every storey and about 1.6 m apart (1.2 m on the building). */
  const blank = (f: Face, s0: number, s1: number, zt: number, zb = B, edge = true) => {
    if (!detail) { q(wall, f, s0, s1, zb, zt, 0); return }
    const G = 0.07, W = 0.035, n = Math.max(1, Math.round((s1 - s0) / 1.6)), zs = [zb]
    for (let k = 12; k >= 0; k--) if (joint(k) > zb + 0.6 && joint(k) < zt - 0.6) zs.push(joint(k))
    zs.push(zt)
    q(wall, f, s0, s1, zb, zt, -G)
    for (let i = 0; i < n; i++) for (let j = 0; j + 1 < zs.length; j++) {
      const l = i === 0, r = i === n - 1, a = s0 + ((s1 - s0) * i) / n + (l ? 0 : W), b = s0 + ((s1 - s0) * (i + 1)) / n - (r ? 0 : W), u = zs[j] + (j ? W : 0), v = zs[j + 1] - (j + 2 < zs.length ? W : 0)
      q(wall, f, a, b, u, v, 0)
      if (!l) cheek(wall, f, a, -G, 0, u, v, false); if (!r) cheek(wall, f, b, -G, 0, u, v, true)
      if (j) flat(wall, f, a, b, -G, 0, u, false); if (j + 2 < zs.length) flat(wall, f, a, b, -G, 0, v, true)
    }
    if (edge) q(light, f, s0, s1, zt, zt + 0.1, 0)
  }

  const half: P2[] = [[-2.93, 15.48], [-12.4, 15.48], [-12.4, 0.9], [-10.72, 0.9], [-10.72, -0.88], [-15.17, -0.88], [-15.17, -4.3], [-13.3, -4.3], [-13.3, -4.93], [-13.86, -4.93], [-13.86, -13.11], [3.96, -13.11], [3.96, -11.68], [4.83, -11.68]]
  for (const t of [(p: P2) => p, turn]) {
    const h = half.map(t), nx = turn(t(half[0])), F = (i: number) => from(h[i], h[i + 1] ?? nx), L = (i: number) => { const a = h[i], b = h[i + 1] ?? nx; return Math.hypot(b[0] - a[0], b[1] - a[1]) }
    const south = t === turn
    blank(F(0), 0, L(0), T)
    front(F(1), WEST, false); front(F(10), SOUTH, !south)
    blank(F(9), 0, L(9), T); blank(F(13), 0, L(13), T)
    for (const i of [2, 3, 8, 11, 12]) { q(wall, F(i), 0, L(i), B, T, 0); if (detail) q(light, F(i), 0, L(i), T, T + 0.1, 0) }
    // the stair tower: a strip of glass on one side, a dark joint on the other
    const N = F(4), S = F(6), l = L(4), g0 = 2.78, g1 = 4.03, gd = -0.3
    q(wall, N, 0, g0, B, T2, 0); q(wall, N, g1, l, B, T2, 0); blank(F(5), 0, L(5), T2); blank(S, 0, L(6), T2)
    cheek(wall, N, g0, gd, 0, B, T2 - 0.15, true); cheek(wall, N, g1, gd, 0, B, T2 - 0.15, false); q(wall, N, g0, g1, T2 - 0.15, T2, 0); flat(wall, N, g0, g1, gd, 0, T2 - 0.15, false)
    if (detail) { q(light, N, 0, l, T2, T2 + 0.1, 0) }
    q(steel, N, g0, g1, B, 2.55, gd); q(steel, N, g0, g1, joint(0) + 0.4, T2 - 0.15, gd)
    for (let k = 0; k < 12; k++) { const b = joint(k) + (k ? -0.2 : 0.4), a = k === 11 ? 2.55 : joint(k + 1) + 0.2; q(glass, N, g0, g1, a, b, gd); if (k) q(steel, N, g0, g1, b, b + 0.4, gd)
      if (detail) for (const s of [g0 + 0.42, g0 + 0.83]) box(steel, N, s - 0.03, s + 0.03, a, b, gd + 0.07, gd - 0.02) }
    { const J = F(7); q(steel, J, 0, L(7), B, T, 0); if (detail) for (let k = 1; k < 12; k++) box(wall, J, 0, L(7), joint(k) - 0.2, joint(k) + 0.2, 0.08); if (detail) q(light, J, 0, L(7), T, T + 0.1, 0) }
    // its walls above the main roof
    const c = [[-10, -0.88], [-10, -4.3], [-13.3, -4.3], [-10.72, -0.88]].map((p) => t(p as P2))
    const E = from(c[1], c[0]), M = from(c[2], c[1]), O = from(c[0], c[3]), z = DECK
    q(wall, E, 0, 3.42, z, T2, 0); q(wall, M, 0, 3.3, z, T2, 0); q(wall, O, 0, 0.72, z, T2, 0)
    const r = ([[-15.17, -4.3], [-10, -4.3], [-10, -0.88], [-15.17, -0.88]] as P2[]).map(t), H = detail ? T2 + 0.1 : T2
    light.quad([...r[0], H], [...r[1], H], [...r[2], H], [...r[3], H])
    if (detail) { q(light, E, 0, 3.42, T2, H, 0); q(light, M, 0, 3.3, T2, H, 0); q(light, O, 0, 0.72, T2, H, 0) }
  }

  // ---- the main roof inside its parapet, the stair towers standing in it
  { const side: P2[] = [[-2.93, 15.48], [-12.4, 15.48], [-12.4, 0.9], [-10.72, 0.9], [-10.72, -0.88], [-10, -0.88], [-10, -4.3], [-13.3, -4.3], [-13.3, -4.93], [-13.86, -4.93], [-13.86, -13.11], [3.96, -13.11], [3.96, -11.68], [4.83, -11.68]]
    const plan = [...side, ...side.map(turn)], n = plan.length, open = (i: number) => i % 14 >= 4 && i % 14 <= 6, th = 0.32, H = detail ? T + 0.1 : T
    const nm = plan.map((p, i) => { const b = plan[(i + 1) % n], l = Math.hypot(b[0] - p[0], b[1] - p[1]); return [(b[1] - p[1]) / l, -(b[0] - p[0]) / l] })
    const ins = plan.map((p, i): P2 => { const j = (i + n - 1) % n, a = open(j) ? 0 : th, b = open(i) ? 0 : th; return [p[0] - nm[j][0] * a - nm[i][0] * b, p[1] - nm[j][1] * a - nm[i][1] * b] })
    for (let i = 0; i < n; i++) { if (open(i)) continue; const j = (i + 1) % n; light.quad([...plan[i], H], [...plan[j], H], [...ins[j], H], [...ins[i], H]); light.quad([...ins[j], DECK], [...ins[i], DECK], [...ins[i], H], [...ins[j], H]) }
    for (const t of triangulate(ins)) light.tri(...(t.map((p) => [p[0], p[1], DECK]) as [V3, V3, V3]))
    if (detail) for (const [f, cs] of [[from([-13.86, -13.11], [3.96, -13.11]), SOUTH], [from([-12.4, 15.48], [-12.4, 0.9]), WEST], [from(turn([-13.86, -13.11]), turn([3.96, -13.11])), SOUTH], [from(turn([-12.4, 15.48]), turn([-12.4, 0.9])), WEST]] as [Face, [number, Kind][]][])
      cs.forEach(([s1, k], i) => { if (!DF[k]) return; const s0 = cs[i - 1][0]; flat(light, f, s0, s1, 0, OUT, T + 0.1, true); cheek(light, f, s0, 0, OUT, T, T + 0.1, false); cheek(light, f, s1, 0, OUT, T, T + 0.1, true) })
    // the dark house for the plant
    const R = (z: number): V3[] => [[-3.9, -2.5, z], [4.9, -2.5, z], [4.9, 4.9, z], [-3.9, 4.9, z]], z1 = T + 2.6
    steel.loft([R(DECK), R(z1)]); steel.cap(R(z1), true) }

  // ---- the flat roof before the door
  { const x0 = -6.39, x1 = -3.02, y0 = -23, y1 = -12.4, z0 = 2.72, z1 = 3.08, C = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    steel.loft([C(z0), C(z1)]); steel.cap(C(z0), false); steel.cap(C(z1), true)
    for (const y of [-14.6, -18.6, -22.6]) for (const x of [x0 + 0.2, x1 - 0.2]) { const e = detail ? 0.07 : 0.09, P = (z: number): V3[] => [[x - e, y - e, z], [x + e, y - e, z], [x + e, y + e, z], [x - e, y + e, z]]; steel.loft([P(B), P(z0)]) }
    if (detail) { const f = from([x0, y1], [x0, y0]), p = new Pen(); p.moveTo([0, 0.75]).quadTo([0.02, 1], [0.27, 1]).quadTo([0.55, 1], [0.55, 0.74]).quadTo([0.55, 0.55], [0, 0]).lineTo([0.58, 0]); p.circle([1.05, 0.5], 0.28, 0.5, 12)
      strokes(light, p.paths, { width: 0.17, depth: 0.07, place: (u, v, d) => pt(f, 8.9 + u * 0.28, z0 + 0.05 + v * 0.26, d) }) } }

  // ---- "Hotel Olympia" on the blank wall beside the entrance
  { const word = (t: string): [Pen, number] => { const o = new Pen(); let u = 0
      for (const ch of t) { const p = new Pen(), n = detail ? 14 : 8, m = detail ? 5 : 3; let w = 0.55
        if (ch === 'H') { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.62, 0]).lineTo([0.62, 1]); p.moveTo([0, 0.52]).lineTo([0.62, 0.52]); w = 0.62 }
        if (ch === 'o') { p.circle([0.27, 0.35], 0.27, 0.35, n); w = 0.54 }
        if (ch === 't') { p.moveTo([0.16, 0.95]).lineTo([0.16, 0.12]).quadTo([0.17, 0], [0.34, 0], 3); p.moveTo([0, 0.68]).lineTo([0.34, 0.68]); w = 0.34 }
        if (ch === 'e') { p.moveTo([0.02, 0.38]).lineTo([0.54, 0.38]).quadTo([0.54, 0.7], [0.28, 0.7], m).quadTo([0, 0.7], [0, 0.35], m).quadTo([0, 0], [0.28, 0], m).quadTo([0.46, 0], [0.52, 0.15], 3); w = 0.54 }
        if (ch === 'l') { p.moveTo([0, 0]).lineTo([0, 1]); w = 0 }
        if (ch === 'O') { p.circle([0.4, 0.5], 0.4, 0.5, n); w = 0.8 }
        if (ch === 'y') { p.moveTo([0, 0.7]).lineTo([0.24, 0.02]); p.moveTo([0.48, 0.7]).lineTo([0.18, -0.2]).quadTo([0.14, -0.3], [0, -0.28], 2); w = 0.48 }
        if (ch === 'm') { p.moveTo([0, 0]).lineTo([0, 0.7]); for (const a of [0, 0.36]) p.moveTo([a, 0.45]).quadTo([a + 0.04, 0.7], [a + 0.2, 0.7], 3).quadTo([a + 0.36, 0.7], [a + 0.36, 0.48], 3).lineTo([a + 0.36, 0]); w = 0.72 }
        if (ch === 'p') { p.moveTo([0, -0.3]).lineTo([0, 0.7]); p.circle([0.27, 0.35], 0.27, 0.35, n); w = 0.54 }
        if (ch === 'i') { p.moveTo([0, 0]).lineTo([0, 0.7]); p.moveTo([0, 0.86]).lineTo([0, 1]); w = 0 }
        if (ch === 'a') { p.moveTo([0.04, 0.56]).quadTo([0.1, 0.7], [0.26, 0.7], 3).quadTo([0.48, 0.7], [0.48, 0.48], 3).lineTo([0.48, 0]); p.circle([0.24, 0.2], 0.24, 0.2, n - 2); w = 0.48 }
        o.add(p, u); u += w + 0.27 }
      return [o, u - 0.27] }
    const f = from([4.83, -15.12], [14.3, -15.12])
    for (const [t, z, cap, s0, len] of [['Hotel', 29.75, 1.6, 1.55, 5.3], ['Olympia', 27.85, 1.35, 1.5, 6]] as const) { const [p, w] = word(t), k = len / w, place = (d0: number) => (u: number, v: number, d: number): V3 => pt(f, s0 + u * k, z + v * cap, d0 + d)
      if (detail) { strokes(blue, p.paths, { width: 0.2, depth: 0.2, place: place(-0.02) }); strokes(light, p.paths, { width: 0.13, depth: 0.09, place: place(0.17) }) }
      else strokes(light, p.paths, { width: 0.2, depth: 0.14, place: place(-0.02) }) } }

  const parts = [
    { part: wall, material: finish('olympia-concrete', 0xada89c) },
    { part: glass, material: PALETTE.window },
    { part: panel, material: finish('olympia-panel', 0xc4c993) },
    { part: light, material: finish('olympia-light', 0xdcdcd7) },
    { part: steel, material: finish('olympia-steel', 0x74787a) },
    { part: blue, material: finish('olympia-blue', 0x3550a8) },
  ].filter((p) => p.part.pos.length)
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-olympia-hotel', detail, parts, detail ? 40_000 : 6_500, detail ? 1_490_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
