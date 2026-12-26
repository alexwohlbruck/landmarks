/**
 * Bascom Lamar Lunsford Stage, the stage pavilion of Pack Square Park,
 * Asheville, North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-pack-square-pavilion.ts writes the low and detail GLBs.
 *
 * Map frame: x and y in plan, z up, metres. The placement's bearing is 76.14:
 * +y points at the court house side (the back), -y at the audience, +x south.
 *
 * WHICH BUILDING: OSM way/468922482, "Pack Square Park Pavilion", is the
 * park's flat-roofed visitor pavilion beside Market Street, 115 m west of the
 * stage. It is not this structure and is not replaced. OSM maps no building
 * for the stage, so `replaces` is empty.
 *
 * Identity, in order: the white tensile canopy, a saddle stretched between
 * two leaning arches on stone pedestals; the waving steel pergola that curves
 * behind it on paired stone columns; the broad steps; the stone wall with its
 * ceramic brackets.
 *
 * Evidence
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m; heights here
 *   are NAVD88 - 668.67, lowered at the end. MEASURED: position (corrected by
 *   the 1.7 m that this flight sits south of OSM in downtown), plaza 0.5,
 *   stage 1.7, side terraces 1.5, front arch top 9.0 and 6.3 m ahead of its
 *   feet, canopy middle 7.5, rear arch 8.1, pergola's plan curve and its 5.3
 *   to 6.2 m tops, over 7 m behind the stage.
 * - Photos (Wikimedia Commons): "Asheville NC 2022 Symphony in the Park -
 *   2.jpg" and "- 7.jpg" (anoldent, CC BY-SA 2.0): canopy, feet, pedestals,
 *   columns; "Pack Square Park 5.jpg" (Stilfehler, CC BY-SA 4.0) and
 *   "Buncombe County Courthouse and Asheville City Hall, Court Plaza,
 *   Asheville, NC - 53419470168.jpg" (w_lemay, CC BY-SA 2.0): the front, square
 *   on, for the column spacing (2.9 m), the wave and the steps; "Buncombe
 *   County Building and Asheville City Hall, night view, 21 April 2025.jpg"
 *   (Bill McMannis, CC BY 2.0): night; "Pack Square Park Asheville 3.jpg"
 *   (Stilfehler, CC BY-SA 4.0): the ceramic brackets.
 * - ESTIMATED: tube sizes (drawn a little thick), step count, column width.
 * - Left out: the concert's banner, speakers, lights and shade sails, which are
 *   temporary; the ceramic relief's pattern, drawn as plain brackets.
 * - Doubts: no photo shows the back; the pergola's lattice is drawn at about
 *   half its real density.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, lathe, walls, type XY } from './chi-aon-center'
import { save } from './avl-city-hall'
import { beam, box3, lower } from './avl-jackson-building'

export const ANCHOR: [number, number] = [35.595621, -82.549088]
export const BEARING = 76.14
/** The plaza, the lowest ground under the model, as a lidar height. */
const BASE = 0.2
const DECK = 1.7, SIDE = 1.5, WALL = 2.4
const R = 31.2, CY = 7 - R // the pergola's centreline: an arc about (0, CY)
const at = (x: number, r = R): XY => { const a = Math.asin(x / R); return [r * Math.sin(a), CY + r * Math.cos(a)] }
const wave = (x: number) => 5.7 + 0.42 * Math.cos((2 * Math.PI * x) / 6.5) + 1.0 * Math.exp(-((x / 5.5) ** 2))

function build(detail: boolean) {
  const skin = new Part(), stone = new Part(), step = new Part(), clay = new Part(), steel = new Part(), deck = new Part()

  // --- canopy ----------------------------------------------------------------
  const A = 6.6
  const front = (t: number): V3 => [A * Math.cos(t), -1.7 - 5.3 * Math.sin(t), 2.35 + 6.5 * Math.sin(t)]
  const rear = (t: number): V3 => [A * Math.cos(t), 0.3 + 5.2 * Math.sin(t), 2.35 + 5.6 * Math.sin(t)]
  const hub: V3 = [0, -0.7, 2.35]
  const fabric = (t: number, v: number, off: number): V3 => {
    const f = front(t), r = rear(t), k = 1 - 0.62 * v * (1 - v)
    const p = [0, 1, 2].map((i) => hub[i] + (f[i] + (r[i] - f[i]) * v - hub[i]) * k) as V3
    const d = p.map((q, i) => q - hub[i]), l = Math.hypot(...d)
    return p.map((q, i) => q + (d[i] / l) * off) as V3
  }
  const NT = detail ? 24 : 14, NV = detail ? 8 : 4, T0 = 0.2
  const tv = (i: number) => T0 + ((Math.PI - 2 * T0) * i) / NT
  for (const off of [0.05, -0.05]) for (let i = 0; i < NT; i++) for (let j = 0; j < NV; j++) {
    const q = [fabric(tv(i), j / NV, off), fabric(tv(i + 1), j / NV, off), fabric(tv(i + 1), (j + 1) / NV, off), fabric(tv(i), (j + 1) / NV, off)]
    const s = off > 0 ? 1 : -1
    const n = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => {
      const p = fabric(tv(a), b / NV, 0), u = fabric(tv(a) + 1e-3, b / NV, 0), v = fabric(tv(a), b / NV + 1e-3, 0)
      const e = [0, 1, 2].map((k) => u[k] - p[k]), g = [0, 1, 2].map((k) => v[k] - p[k])
      let m = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]
      const out = m.reduce((a, c, k) => a + c * (p[k] - hub[k]), 0) >= 0 ? s : -s, l = Math.hypot(...m)
      return m.map((c) => (c * out) / l) as V3
    })
    skin.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]])
    skin.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]])
  }
  /** A round tube through points. */
  const tube = (p: Part, pts: V3[], r: number, seg: number) => {
    const rings = pts.map((c, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]
      const d = [0, 1, 2].map((k) => b[k] - a[k]), l = Math.hypot(...d), e = d.map((q) => q / l)
      const h: V3 = Math.abs(e[2]) > 0.9 ? [0, 1, 0] : [0, 0, 1]
      let s = [e[1] * h[2] - e[2] * h[1], e[2] * h[0] - e[0] * h[2], e[0] * h[1] - e[1] * h[0]]; const m = Math.hypot(...s); s = s.map((q) => q / m)
      const u = [s[1] * e[2] - s[2] * e[1], s[2] * e[0] - s[0] * e[2], s[0] * e[1] - s[1] * e[0]]
      return { c, s, u }
    })
    // keep the frame from flipping between neighbours
    for (let i = 1; i < rings.length; i++) {
      const o = rings[i - 1], q = rings[i], dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
      const cs = dot(q.s, o.s), sn = dot(q.u, o.s), n = Math.hypot(cs, sn), S = q.s, U = q.u
      q.s = S.map((v, k) => (v * cs + U[k] * sn) / n); q.u = U.map((v, k) => (v * cs - S[k] * sn) / n)
    }
    const pt = (g: (typeof rings)[0], k: number): [V3, V3] => {
      const a = (2 * Math.PI * k) / seg, n = [0, 1, 2].map((i) => g.s[i] * Math.cos(a) + g.u[i] * Math.sin(a)) as V3
      return [g.c.map((v, i) => v + n[i] * r) as V3, n]
    }
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < seg; k++) {
      const [a, na] = pt(rings[i], k), [b, nb] = pt(rings[i], k + 1), [c, nc] = pt(rings[i + 1], k + 1), [d, nd] = pt(rings[i + 1], k)
      p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc]); p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
    }
    for (const [g, s] of [[rings[0], -1], [rings[rings.length - 1], 1]] as const) for (let k = 1; k < seg - 1; k++) {
      const q = [0, k, k + 1].map((j) => pt(g, j)[0]), w = [0, 1, 2].map((i) => (g.s[(i + 1) % 3] * g.u[(i + 2) % 3] - g.s[(i + 2) % 3] * g.u[(i + 1) % 3]) * s) as V3
      p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [w, w, w])
    }
  }
  const arch = (f: (t: number) => V3, n: number) => Array.from({ length: n + 1 }, (_, i) => f((Math.PI * i) / n))
  const side = detail ? 10 : 6
  tube(skin, arch(front, detail ? 28 : 16), 0.2, side); tube(skin, arch(rear, detail ? 28 : 16), 0.18, side)
  for (const d of [90, 57, 123]) { // ribs under the fabric, their ends standing past the front arch
    const t = (d * Math.PI) / 180, n = detail ? 8 : 4
    const f = front(t), stub = f.map((q, i) => q + (q - rear(t)[i]) * 0.035) as V3
    tube(skin, [stub, ...Array.from({ length: n + 1 }, (_, j) => fabric(t, j / n, -0.17))], 0.13, detail ? 8 : 5)
  }
  for (const s of [-1, 1]) { // the feet: a tie between the arches and a V up to the fabric's corner
    const m = (q: V3): V3 => [s * q[0], q[1], q[2]]
    const f = front(0.11), r = rear(0.12), top = fabric(0.42, 0.5, -0.05)
    tube(skin, [m(f), m([(f[0] + r[0]) / 2 - 0.15, (f[1] + r[1]) / 2, f[2] + 0.1]), m(r)], 0.12, detail ? 8 : 5)
    if (detail) for (const q of [f, r]) tube(skin, [m(q), m(top)], 0.1, 8)
    // stone pedestal with a pale cap
    const x0 = s > 0 ? 5.5 : -8.1, x1 = s > 0 ? 8.1 : -5.5
    box3(stone, x0, x1, -3.3, 1.7, BASE, 2.05, { ch: 0.05 }); box3(step, x0 - 0.1, x1 + 0.1, -3.4, 1.8, 2.05, 2.25, { bottom: true })
    for (const y of [-1.7, 0.3]) box3(skin, s * A - 0.3, s * A + 0.3, y - 0.3, y + 0.3, 2.25, 2.4)
  }

  // --- stage, steps and side terraces ------------------------------------------
  const arcPts = (x0: number, x1: number, r: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => at(x0 + ((x1 - x0) * i) / n, r))
  const plat = (p: Part, r: XY[], z0: number, z1: number) => { walls(p, r, z0, z1); cap(p, r, z1) }
  const inner = R - 1.5
  plat(stone, [[-6, -4.6], [6, -4.6], ...arcPts(6, -6, R + 1.6, 8)], BASE, DECK - 0.12)
  plat(deck, [[-5.95, -4.55], [5.95, -4.55], ...arcPts(5.95, -5.95, R + 1.3, 8)], DECK - 0.12, DECK)
  const n = detail ? 6 : 3
  for (let k = 0; k < n; k++) { // the flared flight in front
    const f = (k + 1) / (n + 1), w = 8.2 - 2.0 * f, y = -7.1 + 2.5 * f - 2.5 / (n + 1)
    plat(step, [[-w, y], [w, y], [w - 0.3, -4.5], [-w + 0.3, -4.5]], k ? 0.5 + (1.2 * k) / (n + 1) : BASE, 0.5 + (1.2 * (k + 1)) / (n + 1))
  }
  const m = detail ? 5 : 3
  for (const s of [-1, 1]) for (let k = 0; k < m; k++) {
    const z = 0.5 + ((SIDE - 0.5) * (k + 1)) / m, y = -1.6 + 0.4 * k * (5 / m) * 0.8, e = 18.4 - 0.35 * k
    const r: XY[] = [[6, y], [e, y], ...arcPts(e, 6, inner + 0.2, 6)]
    plat(step, s > 0 ? r : r.map(([a, b]) => [-a, b] as XY).reverse(), BASE, z)
  }

  // --- the wall, its ceramic brackets and the paired columns ---------------------
  const WX = 6.1 // where the wall meets the stage
  const COL = [3, 6, 8.9, 11.7, 14.6, 17.5], IN = R - 1.05, OUT = R + 1.05
  for (const s of [-1, 1]) {
    const seg = detail ? 10 : 6
    const ring = (o: number): XY[] => { const q = [...arcPts(19 + o, WX - o, inner - o, seg), ...arcPts(WX - o, 19 + o, R + 1.5 + o, seg)].reverse(); return s > 0 ? q : q.map(([a, b]) => [-a, b] as XY).reverse() }
    plat(stone, ring(0), BASE, WALL - 0.18)
    walls(step, ring(0.1), WALL - 0.18, WALL); cap(step, ring(0.1), WALL); cap(step, ring(0.1), WALL - 0.18, false)
    for (let b = 2; b < COL.length - 1; b++) { // brackets between the columns
      const a0 = COL[b] + 0.45, a1 = COL[b + 1] - 0.45, c = detail ? 6 : 1
      for (let i = 0; i < c; i++) {
        const u0 = a0 + ((a1 - a0) * i) / c, u1 = a0 + ((a1 - a0) * (i + (detail ? 0.68 : 1))) / c
        const q: XY[] = [at(u0, inner - 0.22), at(u1, inner - 0.22), at(u1, inner + 0.1), at(u0, inner + 0.1)]
        const g = s > 0 ? q : q.map(([x, y]) => [-x, y] as XY).reverse()
        walls(clay, g, SIDE + 0.05, WALL - 0.18); cap(clay, g, WALL - 0.18)
      }
    }
    for (const [i, x] of COL.entries()) for (const r of [IN, OUT]) {
      const [cx, cy] = at(s * x, r), z0 = i < 2 ? DECK : WALL, z1 = wave(x) - 0.22, h = detail ? 12 : 6, k = detail ? 0.21 : 0.24
      lathe(stone, cx, cy, detail ? [[k, z0 + 0.2], [k * 0.88, z1 - 0.35], [k * 0.88, z1 - 0.22], [k * 1.2, z1 - 0.12], [k * 1.2, z1]] : [[k, z0], [k * 0.9, z1]], h)
      cap(stone, Array.from({ length: 4 }, (_, j) => [cx + 0.24 * [-1, 1, 1, -1][j], cy + 0.24 * [-1, -1, 1, 1][j]] as XY), z1 + 0.001)
      if (detail) { box3(stone, cx - 0.3, cx + 0.3, cy - 0.3, cy + 0.3, z0, z0 + 0.2); box3(stone, cx - 0.28, cx + 0.28, cy - 0.28, cy + 0.28, z1 - 0.02, z1 + 0.1, { bottom: true }) }
    }
  }

  // --- the pergola: steel lines waving along the arc, with cross pieces --------------
  const END = 19.3, lines = detail ? [-1.6, -0.8, 0, 0.8, 1.6] : [-1.55, 0, 1.55], N = detail ? 56 : 28, wd = detail ? 0.1 : 0.17
  const P = (x: number, o: number): V3 => { const [a, b] = at(x, R + o); return [a, b, wave(Math.abs(x)) + 0.12 * (1 - (o / 1.6) ** 2)] }
  for (const o of lines) for (let i = 0; i < N; i++) beam(steel, P(-END + (2 * END * i) / N, o), P(-END + (2 * END * (i + 1)) / N, o), wd, wd)
  const rungs = detail ? 56 : 24
  for (let i = 0; i <= rungs; i++) {
    const x = -END + (2 * END * i) / rungs
    if (detail) { beam(steel, P(x, -1.75), P(x, 0), 0.07, 0.07); beam(steel, P(x, 0), P(x, 1.75), 0.07, 0.07) } else beam(steel, P(x, -1.7), P(x, 1.7), 0.14, 0.12)
  }

  lower([skin, stone, step, clay, steel, deck], BASE)
  return { skin, stone, step, clay, steel, deck }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const p = build(detail)
    await save('avl-pack-square-pavilion', 'Bascom Lamar Lunsford Stage', ANCHOR, BEARING, [
      { part: p.skin, material: { ...finish('stage-canopy', 0xf5f2ea), floodlight: () => 0.4 } },
      { part: p.stone, material: { ...finish('stage-granite', 0xc6c2b9), floodlight: (_p, n) => (n[1] > 0.5 ? 0.05 : 0.25) } },
      { part: p.step, material: PALETTE.stone },
      { part: p.clay, material: finish('stage-ceramic', 0xc49a78) },
      { part: p.steel, material: finish('stage-steel', 0xbcc3c9) },
      { part: p.deck, material: finish('stage-deck', 0x9a8c80) },
    ], detail)
  }
}
