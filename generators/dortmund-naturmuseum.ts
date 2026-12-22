/**
 * Naturmuseum Dortmund, Münsterstraße 271: squares and octagons set into each
 *   other like a star, clad in grey gneiss, on a ground floor set back behind
 *   round columns (1980, Mechtild Gastreich-Moritz and Ulrich Gastreich), with
 *   the rust-red Corten steel and glass entrance of the 2014-2020 rebuild.
 *   Low and detail models. Uses the drawing kit exported by
 *   dortmund-opernhaus.ts.
 *
 * Frame while drawing: x along the long sides (true bearing 62.8), y at right
 *   angles to the north-west, z up, metres; bearing 332.8. Every wall of the
 *   building lies on one of the four directions 45 degrees apart. Origin
 *   7.45795 E 51.53586 N. Heights are given above sea level and lowered by
 *   DATUM.
 *
 * Scope: OSM way/25405572 and its seven parts: 934096135 (star), 507849113
 *   (high octagon), 507849111 (link), 507849109 (octagon of the hall),
 *   507849105 (offices), 904171437 (Corten block), 904171438 (glass foyer).
 *   They all join above ground. The octagonal escape stair on the north-west
 *   is not in OSM; it is tied to the star by a bridge and is drawn. Left out:
 *   the pit frame in the park, the Kita Burgweg, and a low fenced or roofed
 *   enclosure of about 5 by 6 m at x 8, y 28, which stands apart in deep
 *   shadow on the orthophoto and is in no photo.
 *
 * Sources
 *
 * - OpenStreetMap, ODbL: the ways named above.
 *
 * - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *   orthophoto (after the rebuild), LoD2 solids.
 *   https://www.opengeodata.nrw.de/produkte/geobasis/
 *
 * - Wikimedia Commons photos:
 *
 *   Eingangsbereich-Naturmuseum-Dortmund-2023.jpg — Tuxyso, CC BY-SA 4.0, 2023-01-03
 *     https://commons.wikimedia.org/wiki/File:Eingangsbereich-Naturmuseum-Dortmund-2023.jpg
 *   Museum für Naturkunde Dortmund.jpg — Lucas Kaufmann, CC BY-SA 3.0, 2013-11-14
 *     https://commons.wikimedia.org/wiki/File:Museum_f%C3%BCr_Naturkunde_Dortmund.jpg
 *   Dortmund Naturkundemuseum Frontansicht.jpg — Ralf Hüls, CC BY-SA 2.0 de, 2006-12-10
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Naturkundemuseum_Frontansicht.jpg
 *   Dortmund Naturkundemuseum Portal.jpg — Ralf Hüls, CC BY-SA 2.0 de, 2006-12-10
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Naturkundemuseum_Portal.jpg
 *
 * - Architects, dates, gneiss cladding and Corten entrance: TU Dortmund,
 *   Stadt Bauten Ruhr, https://stadt-bauten-ruhr.tu-dortmund.de/en/?p=1405
 *
 * Look-only sources: none used. Panoramax shows only the street, not the house.
 *
 * Measured: plan (OSM, within 0.3 m of the orthophoto), roofs at 81.45 (star),
 *   84.0 (high octagon), 78.45 (Corten block), 78.1 (hall), 76.3 (offices and
 *   link) and 74.35 m (foyer), skylights and plant on the roof, white upstand
 *   round the inner star (plan), plan and top of the escape stair.
 *
 * Read off photos, with the camera solved from the outline (2006 and 2013 to
 *   2 px, 2023 to 7 px): soffit over the columns 72.1 m, one column at each
 *   corner, white edge strips, upstand top 82.7 m, the tall windows on the
 *   west star, the four-light window on the south-west, the foyer's glazing
 *   lines, portal box and doors, Corten sheet rows of about 0.95 m, windows
 *   and doors beside the hall, corner windows at the west end of the offices.
 *
 * From before the rebuild only (2006, 2013), and not contradicted by the
 *   orthophoto: columns and shutters of the set-back ground floor, the
 *   windows on the west and south-west, the two small windows of the high
 *   octagon. The outside stair and old entrance on the south were removed and
 *   are not drawn.
 *
 * Estimated: depth of the set-back (1.2 m) and its running on along the north
 *   and east sides; flights of the escape stair (two turns); heights of roof
 *   plant to 0.3 m; windows on the long sides of the offices, which carry on
 *   the two rows and sizes of their west end. The other walls no photo shows
 *   (north and east star, link, yard side) are kept plain.
 *
 * Night: no night photo; windows, foyer and doors follow the catalog's
 *   default, the skylights stay dark, nothing is floodlit.
 *
 * Ground: y = 0 is the lowest map terrain under the house, in the yard on the
 *   north-east (68.7 m). The lawn on the west lies at 70.0, the entrance at
 *   69.5 m, 0.25 m higher on the map's terrain; doors and plinths start there.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, bar, block, box, face, flat, panel, poly, reveal, wall, type Face, type Rect, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

// ===== Heights: metres above sea level, turned into model heights ===========
const DATUM = 68.7
const Z = (asl: number) => asl - DATUM
const SOFFIT = Z(72.1)
type Level = { roof: number; top: number }
const STAR: Level = { roof: Z(81.45), top: Z(81.8) }, HIGH: Level = { roof: Z(84), top: Z(84.35) }, HALL: Level = { roof: Z(78.1), top: Z(78.45) }
const LOW: Level = { roof: Z(76.3), top: Z(76.65) }, CORTEN: Level = { roof: Z(78.45), top: Z(79) }, FOYER: Level = { roof: Z(74.35), top: Z(74.85) }

// ===== Plan, counter-clockwise from above ====================================
/** The star; the first 36 corners stand on columns or face the lawn, the last ones lie inside its neighbours. */
const starP: XY[] = [
  [6.21, 11.55], [10.43, 11.55], [10.43, 15.3], [12.84, 17.7], [10.43, 20.1], [10.43, 23.85], [6.68, 23.85], [4.26, 26.25], [1.88, 23.85], [-1.47, 23.85], [-3.55, 25.92],
  [-3.55, 29.72], [-7.34, 29.72], [-9.74, 32.11], [-12.12, 29.72], [-15.89, 29.72], [-15.89, 25.93], [-17.97, 23.85], [-21.27, 23.85], [-23.65, 26.25], [-26.03, 23.85], [-29.85, 23.85],
  [-29.85, 20.1], [-32.25, 17.71], [-29.87, 15.35], [-29.87, 12], [-31.95, 9.92], [-35.74, 9.92], [-35.74, 6.13], [-38.15, 3.73], [-35.74, 1.33], [-35.74, -2.42], [-31.93, -2.42],
  [-29.56, -4.78], [-27.2, -2.44], [-23.86, -2.44], [-21.56, -4.74], [-17.73, -4.74], [-15.31, -2.32], [-15.31, 1.05], [1.3, 1.05], [4.2, 5], [6.21, 8],
]
const UNDER = 35 // edges 0 .. 34 stand over the set-back ground floor
const highP: XY[] = [[2.36, -0.59], [6.2, -0.59], [8.57, 1.83], [8.57, 5.7], [6.2, 8.08], [2.36, 8.08], [-0.08, 5.67], [-0.08, 1.85]]
const hallP: XY[] = [[-6.88, -7.5], [-6.88, -12.9], [-3.05, -16.73], [2.35, -16.73], [6.18, -12.9], [6.18, -7.5], [2.35, -3.67], [-3.05, -3.67]]
const teeth = (x: number, y: number, w: number, d: number, n: number, s: number): XY[] => Array.from({ length: n }, (_: unknown, i: number) => [[x + i * s, y], [x + i * s + w, y + d], [x + i * s + 2 * w, y]] as XY[]).flat()
/** Offices and link in one, both at the same height; the last edges run inside the neighbours. */
const officeP: XY[] = [
  [-2.6, -15], [-2.6, -18.08], [-3.31, -18.08], [-3.31, -22.25], [8.1, -22.25], [8.1, -21.2], [9.75, -19.55], ...teeth(13.11, -19.55, 1.49, -1.46, 4, 4.5), [30.68, -19.55],
  [30.68, -14.5], [28.2, -14.5], [28.2, -13.25], [28.89, -13.25], [28.89, -7.23], [26.9, -7.23], [25.45, -5.8], [24.08, -7.15], [22.73, -5.8], [21.28, -7.23],
  [19.72, -7.23], [18.26, -5.8], [16.88, -7.15], [15.52, -5.8], [14.07, -7.23], [8.93, -7.23], [6.2, -4.5], [6.2, 1.5], [-7.2, 1.5], [-7.2, -1.5], [-1.5, -6],
]
const cortenP: XY[] = [[-21.1, -4.74], [-21.1, -10.4], [-15.88, -10.4], [-12.98, -7.5], [-6.88, -7.5], [-3.05, -3.67], [-3.05, -2.58], [-6.68, 1.05], [-15.31, 1.05], [-15.31, -2.32], [-17.73, -4.74]]
const foyerP: XY[] = [[-15.88, -10.4], [-10.02, -16.08], [-6.88, -12.9], [-6.88, -7.5], [-12.98, -7.5]]
/** White upstand round the inner star, from the high octagon and back to it. */
const UP: XY[] = [
  [2.4, 7.9], [2.4, 11.4], [7.3, 16.4], [10.5, 16.4], [11.6, 17.7], [10.4, 19], [7.35, 19], [5.5, 20.85], [5.5, 23.9], [4.2, 25], [2.8, 23.9], [2.8, 20.85], [-2.45, 20.85], [-8.5, 26.8], [-8.5, 29.8],
  [-9.8, 31], [-11, 29.8], [-11, 26.7], [-16.85, 20.85], [-22.4, 20.85], [-22.4, 23.9], [-23.75, 25], [-25.1, 23.9], [-25.1, 20.8], [-26.9, 19], [-30, 19], [-31.3, 17.7], [-30, 16.4], [-27, 16.4],
  [-27, 10.75], [-32.6, 5.1], [-35.6, 5.1], [-37, 3.75], [-35.7, 2.4], [-32.5, 2.4], [-30.9, 0.8], [-30.9, -2.2], [-29.55, -3.5], [-28.2, -2.2], [-28.2, 0.8], [-26.2, 2.8], [0, 2.8],
]
const off = (p: XY[], d: number[]): XY[] => p.map((b: XY, i: number): XY => {
  const n = p.length, j = (i + n - 1) % n, f = face(p[j], b), g = face(b, p[(i + 1) % n]), k = f.t[0] * g.t[1] - f.t[1] * g.t[0]
  const a: XY = [b[0] + f.n[0] * d[j], b[1] + f.n[1] * d[j]], q: XY = [b[0] + g.n[0] * d[i], b[1] + g.n[1] * d[i]]
  if (Math.abs(k) < 1e-3) return a
  const s = ((q[0] - a[0]) * g.t[1] - (q[1] - a[1]) * g.t[0]) / k
  return [a[0] + f.t[0] * s, a[1] + f.t[1] * s]
})
const same = (p: XY[], d: number) => off(p, p.map(() => d))
const octagon = (x: number, y: number, a: number): XY[] => { const h = a * Math.tan(Math.PI / 8); return [[x + a, y - h], [x + a, y + h], [x + h, y + a], [x - h, y + a], [x - a, y + h], [x - a, y - h], [x - h, y - a], [x + h, y - a]] }

export function build(D: boolean) {
  const stone = new Part(), rust = new Part(), trim = new Part(), roof = new Part(), win = new Part(), glass = new Part()
  const edge = (p: XY[], i: number) => face(p[i], p[(i + 1) % p.length])

  // ===== Stone walls: plain, with real bed joints in the detail model =======
  const G = 0.06 // joint depth and height
  const STREET = Z(69.75) // the paving before the entrance, on the map's terrain
  const JOINTS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((k: number) => Z(72.1 + 1.16 * k))
  /** One course of slabs with upright joints about every 1.2 m, half as many as the real ones. */
  const course = (F: Face, z0: number, z1: number, holes: Rect[]) => {
    const n = Math.round(F.L / 1.2), w = 0.05
    const cut = Array.from({ length: Math.max(0, n - 1) }, (_: unknown, k: number): Rect => ({ s0: (F.L * (k + 1)) / n - w / 2, s1: (F.L * (k + 1)) / n + w / 2, z0, z1 })).filter((g: Rect) => holes.every((h: Rect) => g.s1 < h.s0 - 0.05 || g.s0 > h.s1 + 0.05))
    wall(stone, F, 0, F.L, z0, z1, [...holes, ...cut])
    for (const g of cut) {
      panel(stone, F, g, -G)
      poly(stone, [F.P(g.s0, z1, 0), F.P(g.s1, z1, 0), F.P(g.s1, z1, -G), F.P(g.s0, z1, -G)], [0, 0, -1])
      for (const [s, o] of [[g.s0, 1], [g.s1, -1]]) poly(stone, [F.P(s, z0, 0), F.P(s, z0, -G), F.P(s, z1, -G), F.P(s, z1, 0)], [F.t[0] * o, F.t[1] * o, 0])
    }
  }
  /** Wall of edge i of p from z0 to z1, with openings. */
  const clad = (p: XY[], i: number, z0: number, z1: number, holes: Rect[] = []) => {
    const F = edge(p, i), n = p.length
    if (!D) { wall(stone, F, 0, F.L, z0, z1, holes); return }
    const turn = (a: Face, b: Face) => Math.atan2(a.t[0] * b.t[1] - a.t[1] * b.t[0], a.t[0] * b.t[0] + a.t[1] * b.t[1])
    const m0 = G * Math.tan(turn(edge(p, (i + n - 1) % n), F) / 2), m1 = G * Math.tan(turn(F, edge(p, (i + 1) % n)) / 2)
    let z = z0
    for (const j of [Z(72.1 - 1.16), ...JOINTS].sort((a: number, b: number) => a - b)) {
      if (j < z0 + 0.3 || j + G > z1 - 0.3) continue
      const mine = (a: number, b: number) => holes.filter((h: Rect) => h.z0 < b - 1e-6 && h.z1 > a + 1e-6).map((h: Rect): Rect => ({ ...h, z0: Math.max(h.z0, a), z1: Math.min(h.z1, b) }))
      course(F, z, j, mine(z, j))
      const cut = mine(j, j + G).sort((a: Rect, b: Rect) => a.s0 - b.s0)
      const runs: [number, number][] = []
      let s = 0
      for (const h of cut) { if (h.s0 > s + 1e-6) runs.push([s, h.s0]); s = h.s1 }
      if (F.L > s + 1e-6) runs.push([s, F.L])
      for (const [a, b] of runs) {
        const ia = a === 0 ? m0 : a, ib = b === F.L ? F.L - m1 : b
        poly(stone, [F.P(ia, j, -G), F.P(ib, j, -G), F.P(ib, j + G, -G), F.P(ia, j + G, -G)], [F.n[0], F.n[1], 0])
        poly(stone, [F.P(a, j, 0), F.P(b, j, 0), F.P(ib, j, -G), F.P(ia, j, -G)], [0, 0, 1])
        poly(stone, [F.P(a, j + G, 0), F.P(b, j + G, 0), F.P(ib, j + G, -G), F.P(ia, j + G, -G)], [0, 0, -1])
        if (a > 0) poly(stone, [F.P(a, j, 0), F.P(a, j, -G), F.P(a, j + G, -G), F.P(a, j + G, 0)], [F.t[0], F.t[1], 0])
        if (b < F.L) poly(stone, [F.P(b, j, 0), F.P(b, j, -G), F.P(b, j + G, -G), F.P(b, j + G, 0)], [-F.t[0], -F.t[1], 0])
      }
      z = j + G
    }
    course(F, z, z1, holes.filter((h: Rect) => h.z1 > z && h.z0 < z1).map((h: Rect): Rect => ({ ...h, z0: Math.max(h.z0, z) })))
  }
  /** White edge strip round a roof and the planted roof inside it; `inner` edges lie against or inside a neighbour and get none. */
  const lid = (p: XY[], L: Level, inner: number[] = [], w = 0.35, h = 0.32, mat = trim, out = 0.07) => {
    const no = (i: number) => inner.includes(i), n = p.length
    const o = off(p, p.map((_: XY, i: number) => (no(i) ? 0 : out))), q = off(p, p.map((_: XY, i: number) => (no(i) ? 0 : -w)))
    p.forEach((_: XY, i: number) => {
      if (no(i)) return
      const j = (i + 1) % n, F = edge(p, i), a = L.top - h
      poly(mat, [at(o[i], a), at(o[j], a), at(o[j], L.top), at(o[i], L.top)], [F.n[0], F.n[1], 0])
      poly(mat, [at(o[i], L.top), at(o[j], L.top), at(q[j], L.top), at(q[i], L.top)], [0, 0, 1])
      poly(mat, [at(q[i], L.top), at(q[j], L.top), at(q[j], L.roof), at(q[i], L.roof)], [-F.n[0], -F.n[1], 0])
      if (out) poly(mat, [at(o[i], a), at(o[j], a), at(p[j], a), at(p[i], a)], [0, 0, -1])
      // close the ends against a neighbour
      for (const [k, nb, s] of [[i, (i + n - 1) % n, -1], [j, j, 1]]) if (no(nb)) poly(mat, [at(o[k], a), at(p[k], a), at(q[k], L.roof), at(q[k], L.top), at(o[k], L.top)], [F.t[0] * s, F.t[1] * s, 0])
    })
    flat(roof, q, L.roof)
  }
  /** A framed window: pane set back, white frame, bars at the given places. */
  const pane = (F: Face, r: Rect, side: Part, sBars: number[] = [], zBars: number[] = [], dep = 0.22) => {
    const f = D ? 0.08 : 0.12
    panel(win, F, r, -dep); reveal(side, F, r, -dep, 0)
    if (!D && !sBars.length && !zBars.length) return
    const d1 = -dep + 0.08
    box(trim, F, r.s0, r.s1, r.z0, r.z0 + f, -dep, d1, 'lrb'); box(trim, F, r.s0, r.s1, r.z1 - f, r.z1, -dep, d1, 'lrt')
    box(trim, F, r.s0, r.s0 + f, r.z0 + f, r.z1 - f, -dep, d1, 'ltb'); box(trim, F, r.s1 - f, r.s1, r.z0 + f, r.z1 - f, -dep, d1, 'rtb')
    for (const z of zBars) box(trim, F, r.s0 + f, r.s1 - f, z - f / 2, z + f / 2, -dep, d1, 'lr')
    const zs = [r.z0 + f, ...zBars.flatMap((z: number) => [z - f / 2, z + f / 2]), r.z1 - f]
    for (const s of sBars) for (let i = 0; i < zs.length; i += 2) box(trim, F, s - f / 2, s + f / 2, zs[i], zs[i + 1], -dep, d1, 'tb')
  }

  // ===== The star over its columns ==========================================
  const starHoles: Record<number, Rect[]> = {
    23: [{ s0: 1.8, s1: 3.3, z0: Z(77.35), z1: Z(80.65) }, { s0: 1.8, s1: 3.3, z0: Z(73.1), z1: Z(76.45) }],
    35: [{ s0: 0.15, s1: 3.1, z0: Z(72.85), z1: Z(75.36) }, { s0: 0.15, s1: 3.1, z0: Z(70.3), z1: Z(71.9) }],
  }
  const starTop = STAR.top - 0.32
  for (let i = 0; i < 40; i++) clad(starP, i, i < UNDER ? SOFFIT : i < 36 ? 0 : i < 37 ? 0 : LOW.roof, starTop, starHoles[i] ?? [])
  clad(starP, 42, 0, starTop) // beside the high octagon
  lid(starP, STAR, [40, 41])
  {
    const F = edge(starP, 23), [a, b] = starHoles[23]
    pane(F, a, stone, [], [Z(78.15)]); pane(F, b, stone, [], [Z(73.95), Z(75.75)].slice(0, D ? 2 : 1))
    const S = edge(starP, 35), [c, d] = starHoles[35]
    pane(S, c, stone, [1.62], [Z(73.65)])
    // ground floor: two lights between louvred shutters
    panel(win, S, d, -0.22); reveal(stone, S, d, -0.22, 0)
    for (const [s0, s1] of [[d.s0, 0.85], [2.4, d.s1]]) {
      box(trim, S, s0, s1, d.z0, d.z1, -0.22, -0.12, (s0 === d.s0 ? 'l' : 'r') + 'tb')
      if (D) for (let k = 0; k < 9; k++) { const z = d.z0 + 0.1 + k * 0.165; box(trim, S, s0 + 0.06, s1 - 0.06, z, z + 0.07, -0.12, -0.06) }
    }
    box(trim, S, 1.58, 1.68, d.z0, d.z1, -0.22, -0.12, 'tb')
  }
  // soffit, set-back wall with white shutters, columns at every corner
  {
    const run = starP.slice(0, UNDER + 1)
    const deep = off(starP, starP.map((_: XY, i: number) => (i < UNDER ? -1.2 : i === UNDER ? 0 : 0)))
    const inner = deep.slice(0, UNDER + 1)
    for (let i = 0; i < UNDER; i++) poly(stone, [at(run[i], SOFFIT), at(run[i + 1], SOFFIT), at(inner[i + 1], SOFFIT), at(inner[i], SOFFIT)], [0, 0, -1])
    for (let i = 0; i < UNDER; i++) {
      const F = face(inner[i], inner[i + 1]), foot = Z(70.3)
      panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: SOFFIT }, 0)
      if (F.L < 0.9) continue
      const a = 0.25, b = F.L - 0.25
      box(trim, F, a, b, foot, SOFFIT, 0, 0.1, 't')
      if (D) { const c = Math.max(2, Math.round((b - a) / 1.1)); for (let k = 0; k <= c; k++) { const s = a + 0.05 + ((b - a - 0.1) * k) / c; box(trim, F, s - 0.05, s + 0.05, foot, SOFFIT, 0.1, 0.17, 't') } }
    }
    // the ends of the open floor: against the high octagon's side wall and beside the four-light window
    const s0 = inner[0], s1 = inner[UNDER]
    poly(stone, [at(run[0], 0), at(s0, 0), at(s0, SOFFIT), at(run[0], SOFFIT)], [face(run[0], run[1]).t[0], face(run[0], run[1]).t[1], 0])
    const e = face(run[UNDER - 1], run[UNDER]); poly(stone, [at(run[UNDER], 0), at(s1, 0), at(s1, SOFFIT), at(run[UNDER], SOFFIT)], [-e.t[0], -e.t[1], 0])
    const cs = same(starP, -0.3), K = D ? 12 : 8, r = 0.27
    for (let i = 1; i < UNDER; i++) {
      const [x, y] = cs[i], ring = (z: number): V3[] => Array.from({ length: K }, (_: unknown, k: number): V3 => [x + r * Math.cos((2 * Math.PI * k) / K), y + r * Math.sin((2 * Math.PI * k) / K), z])
      const b = ring(0), t = ring(SOFFIT)
      for (let k = 0; k < K; k++) { const l = (k + 1) % K, N = (v: V3): V3 => [(v[0] - x) / r, (v[1] - y) / r, 0]; stone.tri(b[k], b[l], t[l], undefined, undefined, undefined, [N(b[k]), N(b[l]), N(t[l])]); stone.tri(b[k], t[l], t[k], undefined, undefined, undefined, [N(b[k]), N(t[l]), N(t[k])]) }
    }
  }
  // white upstand round the inner star
  {
    const T = Z(82.7), o = off(UP, UP.map((_: XY, i: number) => (i < UP.length - 1 ? 0.12 : 0))), q = off(UP, UP.map((_: XY, i: number) => (i < UP.length - 1 ? -0.12 : 0)))
    for (let i = 0; i + 1 < UP.length; i++) {
      const F = face(UP[i], UP[i + 1])
      poly(trim, [at(o[i], STAR.roof), at(o[i + 1], STAR.roof), at(o[i + 1], T), at(o[i], T)], [F.n[0], F.n[1], 0])
      poly(trim, [at(q[i], STAR.roof), at(q[i + 1], STAR.roof), at(q[i + 1], T), at(q[i], T)], [-F.n[0], -F.n[1], 0])
      poly(trim, [at(o[i], T), at(o[i + 1], T), at(q[i + 1], T), at(q[i], T)], [0, 0, 1])
    }
  }

  // ===== High octagon, hall, offices and link ===============================
  const highHoles: Rect[] = [{ s0: 1.1, s1: 1.7, z0: Z(82.1), z1: Z(83.6) }, { s0: 2.9, s1: 3.5, z0: Z(82.1), z1: Z(83.6) }]
  highP.forEach((_: XY, i: number) => clad(highP, i, i === 1 || i === 2 || i === 3 ? 0 : i === 0 || i === 7 ? LOW.roof : i === 4 ? STAR.roof : STAR.roof, HIGH.top - 0.32, i === 6 ? highHoles : []))
  for (const r of highHoles) pane(edge(highP, 6), r, stone)
  lid(highP, HIGH)
  const door: Rect = { s0: 3.25, s1: 5.1, z0: STREET, z1: Z(71.88) }
  hallP.forEach((_: XY, i: number) => { if (i !== 7) clad(hallP, i, i === 1 ? 0 : i === 0 ? FOYER.roof : LOW.roof, HALL.top - 0.32, i === 1 ? [door] : []) })
  pane(edge(hallP, 1), door, stone, [4.17], [Z(70.4)])
  lid(hallP, HALL)

  const LO: [number, number] = [Z(70.4), Z(71.95)], HI: [number, number] = [Z(73.85), Z(75.35)]
  const two = (c: number, w: number): Rect[] => [LO, HI].map(([z0, z1]: [number, number]): Rect => ({ s0: c - w / 2, s1: c + w / 2, z0, z1 }))
  const recess: Rect[] = [{ s0: 1.87, s1: 2.98, z0: STREET, z1: Z(71.88) }, { s0: 1.87, s1: 2.98, z0: Z(72.98), z1: Z(75.4) }]
  const officeHoles: Record<number, Rect[]> = { 0: recess }
  // corner windows at the south-west corner, wrapping round it
  const W3 = edge(officeP, 2), S3 = edge(officeP, 3), RET = 0.55
  officeHoles[2] = [LO, HI].map(([z0, z1]: [number, number]): Rect => ({ s0: 3.08, s1: W3.L, z0, z1 }))
  officeHoles[3] = [...[LO, HI].map(([z0, z1]: [number, number]): Rect => ({ s0: 0, s1: RET, z0, z1 })), ...[2.9, 5.9, 8.9].flatMap((c: number) => two(c, 1.6))]
  const plainW: Record<number, [number, number][]> = {}
  officeP.forEach((a: XY, i: number) => {
    const F = edge(officeP, i)
    if (Math.abs(F.t[1]) > 0.01 || a[0] < 8.5 || a[0] > 27.5) return
    if (F.L > 5) plainW[i] = [[1.3, 1.4], [3.8, 1.4]]
    else if (F.L > 3) plainW[i] = [[F.L / 2, 1.9]]
    else if (F.L > 1.3) plainW[i] = [[F.L / 2, 1]]
  })
  for (const k of Object.keys(plainW)) officeHoles[Number(k)] = plainW[Number(k)].flatMap(([c, w]: [number, number]) => two(c, w))
  const NO = officeP.length, hidden = [NO - 1, NO - 2, NO - 3, NO - 4]
  officeP.forEach((_: XY, i: number) => { if (!hidden.includes(i)) clad(officeP, i, 0, LOW.top - 0.32, officeHoles[i] ?? []) })
  lid(officeP, LOW, hidden)
  pane(edge(officeP, 0), recess[0], stone, [], [Z(70.5)]); pane(edge(officeP, 0), recess[1], stone, [], [Z(73.9)])
  for (const r of officeHoles[3].filter((r: Rect) => r.s0 > 0)) pane(S3, r, stone)
  for (const k of Object.keys(plainW)) for (const r of officeHoles[Number(k)]) pane(edge(officeP, Number(k)), r, stone)
  for (const [z0, z1] of [LO, HI]) {
    const a = 3.08, b = W3.L, d = 0.12, f = 0.09
    panel(win, W3, { s0: a, s1: b - d, z0, z1 }, -d); panel(win, S3, { s0: d, s1: RET, z0, z1 }, -d)
    for (const [z, up] of [[z0, 1], [z1, -1]]) {
      poly(stone, [W3.P(a, z, 0), W3.P(b, z, 0), W3.P(b, z, -d), W3.P(a, z, -d)], [0, 0, up]); poly(stone, [S3.P(d, z, 0), S3.P(RET, z, 0), S3.P(RET, z, -d), S3.P(d, z, -d)], [0, 0, up])
    }
    poly(stone, [W3.P(a, z0, -d), W3.P(a, z0, 0), W3.P(a, z1, 0), W3.P(a, z1, -d)], [W3.t[0], W3.t[1], 0]); poly(stone, [S3.P(RET, z0, -d), S3.P(RET, z0, 0), S3.P(RET, z1, 0), S3.P(RET, z1, -d)], [-S3.t[0], -S3.t[1], 0])
    // corner post and frames
    box(trim, W3, b - d - 0.02, b - 0.01, z0, z1, -d - 0.01, -0.01, 'tbK')
    box(trim, W3, a, b - d - 0.02, z0, z0 + f, -d, -0.04, 'lrb'); box(trim, W3, a, b - d - 0.02, z1 - f, z1, -d, -0.04, 'lrt'); box(trim, W3, a, a + f, z0 + f, z1 - f, -d, -0.04, 'ltb')
    box(trim, S3, d + 0.01, RET, z0, z0 + f, -d, -0.04, 'lrb'); box(trim, S3, d + 0.01, RET, z1 - f, z1, -d, -0.04, 'lrt')
  }

  // ===== Corten block: sheets in rows, with open joints ======================
  const ROWZ = [0, Z(70.4), Z(71.32), Z(72.24), Z(73.16), Z(74.08), Z(75), Z(75.95), Z(76.9), Z(77.85), CORTEN.top]
  const sheets = (F: Face, z0: number, z1: number, hole?: Rect, width = 1.75) => {
    if (!D) { wall(rust, F, 0, F.L, z0, z1, hole ? [hole] : []); return }
    const g = 0.045, d = 0.06, zs = [z0, ...ROWZ.filter((z: number) => z > z0 + 0.3 && z < z1 - 0.3), z1]
    const c = Math.max(1, Math.round(F.L / width)), ss = hole ? [0, hole.s0, hole.s1, F.L] : Array.from({ length: c + 1 }, (_: unknown, k: number) => (F.L * k) / c)
    wall(rust, F, 0, F.L, z0, z1, hole ? [hole] : [], -d)
    for (let i = 0; i + 1 < zs.length; i++) for (let k = 0; k + 1 < ss.length; k++) {
      const a = ss[k] + (k ? g / 2 : 0), b = ss[k + 1] - (k + 2 < ss.length ? g / 2 : 0), lo = zs[i] + (i ? g / 2 : 0), hi = zs[i + 1] - (i + 2 < zs.length ? g / 2 : 0)
      if (!hole || a > hole.s1 || b < hole.s0 || lo >= hole.z1) { box(rust, F, a, b, lo, hi, -d, 0, i ? '' : 'b'); continue }
      if (hi > hole.z1 + 0.05) box(rust, F, a, b, hole.z1, hi, -d, 0)
    }
  }
  ;[[0, 0], [1, 0], [2, FOYER.roof], [3, FOYER.roof], [4, HALL.roof], [5, LOW.roof], [6, LOW.roof]].forEach(([i, z]: number[]) => sheets(edge(cortenP, i), z, CORTEN.top))
  lid(cortenP, CORTEN, [7, 8, 9, 10], 0.55, 0, rust, 0)

  // ===== Glass foyer and the Corten portal ==================================
  const FR = [STREET, Z(70.47), Z(71.31), Z(72.15), Z(73), Z(73.9)]
  for (const [i, bars] of [[0, [2.03, 4.08, 6.1]], [1, [2.2]]] as [number, number[]][]) {
    const F = edge(foyerP, i), b = D ? 0.045 : 0.07
    panel(win, F, { s0: 0, s1: F.L, z0: 0, z1: FOYER.top }, 0)
    FR.forEach((z: number, k: number) => { if (D || k % 2 === 0 || k === 5) box(trim, F, 0, F.L, k ? z - b : 0, z + b, 0, 0.08, k ? '' : 'b') })
    box(trim, F, 0, F.L, FOYER.top - 0.12, FOYER.top, 0, 0.08)
    for (const s of [0.05, ...bars, F.L - 0.05]) box(trim, F, s - 0.05, s + 0.05, FR[0] + b, FOYER.top - 0.12, 0, 0.065, 'tb')
  }
  lid(foyerP, FOYER, [2, 3, 4], 0.3, 0, trim, 0)
  {
    const F = edge(foyerP, 0), a = 2.5, b = 6.55, out = 1.75, top = Z(73.2)
    const p = (s: number, d: number): XY => { const q = F.P(s, 0, d); return [q[0], q[1]] }
    const fr = face(p(a, out), p(b, out)), le = face(p(a, 0), p(a, out)), ri = face(p(b, out), p(b, 0)), hole: Rect = { s0: 1, s1: 2.98, z0: STREET, z1: Z(72.13) }
    sheets(fr, 0, top, hole); sheets(le, 0, top); sheets(ri, 0, top)
    poly(rust, [F.P(a, top, 0), F.P(b, top, 0), F.P(b, top, out), F.P(a, top, out)], [0, 0, 1])
    pane(fr, hole, rust, [1.55, 1.99, 2.43], D ? [Z(70.75), Z(71.55)] : [Z(71.55)], 0.45)
  }

  // ===== Skylights: white octagonal curbs, glass pyramids with white ribs ====
  const sky = (x: number, y: number, a: number, ag: number, z0: number, z1: number, tip: number, curb = true) => {
    const o = octagon(x, y, a), g = octagon(x, y, ag), top: V3 = [x, y, tip], w = D ? 0.1 : 0.16
    o.forEach((p: XY, i: number) => {
      const j = (i + 1) % 8, F = face(p, o[j])
      if (curb) { panel(trim, F, { s0: 0, s1: F.L, z0, z1 }, 0); poly(trim, [at(p, z1), at(o[j], z1), at(g[j], z1), at(g[i], z1)], [0, 0, 1]) }
      poly(glass, [at(g[i], z1), at(g[j], z1), top], [F.n[0], F.n[1], 1])
      const up = (q: XY, t: number, lift = 0): V3 => [q[0] + (x - q[0]) * t, q[1] + (y - q[1]) * t, z1 + (tip - z1) * t + lift]
      bar(trim, up(g[i], 0, 0.02), up(g[i], 1, 0.02), w, false)
      if (!D) return
      bar(trim, up(g[i], 0.42, 0.02), up(g[j], 0.42, 0.02), 0.08, false)
      const m = (u: number): XY => [g[i][0] + (g[j][0] - g[i][0]) * u, g[i][1] + (g[j][1] - g[i][1]) * u]
      for (const u of ag > 3 ? [0.3, 0.7] : [0.5]) { const q = m(u), e = m(u); bar(trim, up(q, 0, 0.02), [e[0] + (x - e[0]) * 0.42, e[1] + (y - e[1]) * 0.42, z1 + (tip - z1) * 0.42 + 0.02], 0.07, false) }
    })
    bar(trim, [x, y, tip - 0.25], [x, y, tip + 0.12], ag > 3 ? 0.5 : 0.3)
  }
  const both: XY[] = [[-15.75, 8.95], [-3.85, 8.95], [-1.1, 11.7], [-1.1, 15.6], [-3.85, 18.35], [-7.75, 18.35], [-9.8, 16.3], [-11.85, 18.35], [-15.75, 18.35], [-18.5, 15.6], [-18.5, 11.7]]
  {
    const z1 = Z(82.65)
    both.forEach((p: XY, i: number) => { const F = face(p, both[(i + 1) % both.length]); panel(trim, F, { s0: 0, s1: F.L, z0: STAR.roof, z1 }, 0) })
    flat(trim, both, z1)
    for (const x of [-13.85, -5.75]) sky(x, 13.65, 3.7, 3.6, z1, z1 + 0.12, Z(84.75))
  }
  for (const [x, y] of [[-9.87, 23.45], [-23.8, 17.7], [4.1, 17.7], [-19.7, 7.75]]) sky(x, y, 1.85, 1.5, STAR.roof, Z(82.15), Z(83))
  sky(-29.6, 3.8, 2.35, 1.95, STAR.roof, Z(82.35), Z(83.45)); sky(-0.35, -10.15, 2.3, 1.95, HALL.roof, Z(78.7), Z(79.7))

  // ===== Plant and hatches on the roofs =====================================
  const S = STAR.roof
  block(trim, -15.7, -7.9, 19.4, 21.1, S, Z(82.75), 'b'); block(trim, -20, -15.7, 19.75, 20.45, S, Z(82.4), 'br'); block(trim, -20, -19.3, 18.95, 19.75, S, Z(82.4), 'bt'); block(trim, -20, -15.2, 18.45, 18.95, S, Z(82.4), 'b')
  poly(trim, [[-20, 18.95, Z(82.4)], [-19.3, 18.95, Z(82.4)], [-19.3, 19.75, Z(82.4)], [-20, 19.75, Z(82.4)]], [0, 0, 1])
  block(trim, -7.5, -4.9, 21.15, 21.95, S, Z(83.3), 'b'); block(trim, -7.1, -5.9, 19.6, 20.9, S, Z(83.6), 'b')
  block(trim, -16.4, -15.1, 4.7, 8.6, S, Z(83.9), 'b'); block(trim, -28.6, -24, 7.6, 9.1, S, Z(83.1), 'b'); block(trim, -20.7, -18.6, 3.05, 4.1, S, Z(83.2), 'b')
  if (D) {
    for (let k = 0; k < 4; k++) disc(roof, -15.75, 5.25 + k * 0.94, 0.36, Z(83.9), Z(84.02))
    for (const x of [-27.6, -26.3, -25]) disc(roof, x, 8.35, 0.5, Z(83.1), Z(83.22))
    for (const [x, y] of [[-9.8, 29.5], [-23.7, 23.6], [4.1, 24], [-36, 3.75]]) block(trim, x - 0.42, x + 0.42, y - 0.75, y + (y > 29 ? 0.7 : 0.3), S, Z(82.35), 'b')
    for (const [x, y, w] of [[-32.4, -0.8, 0.9], [-26.9, -0.8, 0.9], [-18.7, -1.2, 0.9], [-17.8, 1.8, 0.7]]) block(trim, x - w / 2, x + w / 2, y - w / 2, y + w / 2, S, S + 0.55, 'b')
    for (const [x, y] of [[3.4, 5.7], [5.1, 5.7], [4.8, 3.9], [5, 1.95]]) block(trim, x - 0.5, x + 0.5, y - 0.5, y + 0.5, HIGH.roof, HIGH.roof + 0.7, 'b')
    block(trim, -0.95, -0.7, -21.9, -18.9, LOW.roof, LOW.roof + 0.3, 'b'); block(trim, -0.7, 4.6, -19.15, -18.9, LOW.roof, LOW.roof + 0.3, 'bl')
    for (const [x, y] of [[19.4, -9.8], [19.1, -12.8], [7.35, -10.9]]) block(trim, x - 0.3, x + 0.3, y - 0.3, y + 0.3, LOW.roof, LOW.roof + 0.6, 'b')
    block(trim, -4.95, -4.05, -10.65, -9.75, HALL.roof, HALL.roof + 0.55, 'b')
  }
  for (const y of [-8.9, -11.55]) block(trim, 2.65, 4.35, y - 0.85, y + 0.85, HALL.roof, HALL.roof + 0.45, 'b')
  for (const y of [-8.35, -12.1]) block(trim, 9.35, 10.65, y - 0.65, y + 0.65, LOW.roof, LOW.roof + 0.45, 'b')

  // ===== Escape stair on the north-west: concrete core with a winding flight =
  {
    const cx = -28.6, cy = 27.5, R = 2.4, r = 1.25, core = octagon(cx, cy, r), outer = octagon(cx, cy, R), eave = Z(78.25), first = 6
    core.forEach((p: XY, i: number) => { const F = face(p, core[(i + 1) % 8]); panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: eave }, 0); poly(stone, [at(p, eave), at(core[(i + 1) % 8], eave), [cx, cy, Z(79.05)]], [F.n[0], F.n[1], 1]) })
    const N = 16, rise = (Z(77) - Z(70)) / N, sub = D ? 3 : 1
    for (let k = 0; k < N; k++) {
      const i = (first + k) % 8, j = (i + 1) % 8, z = Z(70) + rise * (k + 1)
      const mix = (a: XY, b: XY, u: number): XY => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
      for (let m = 0; m < sub; m++) {
        const u0 = m / sub, u1 = (m + 1) / sub, zz = z - rise + (rise * (m + 1)) / sub, zb = zz - 0.42
        const a = mix(core[i], core[j], u0), b = mix(core[i], core[j], u1), c = mix(outer[i], outer[j], u1), d = mix(outer[i], outer[j], u0), F = face(d, c)
        poly(stone, [at(a, zz), at(b, zz), at(c, zz), at(d, zz)], [0, 0, 1]); poly(stone, [at(a, zb), at(b, zb), at(c, zb), at(d, zb)], [0, 0, -1])
        const e0 = face(a, d), e1 = face(b, c)
        poly(stone, [at(a, zb), at(d, zb), at(d, zz), at(a, zz)], [e0.n[0], e0.n[1], 0]); poly(stone, [at(b, zb), at(c, zb), at(c, zz), at(b, zz)], [-e1.n[0], -e1.n[1], 0])
        panel(stone, F, { s0: 0, s1: F.L, z0: zb, z1: zz }, 0)
      }
      // parapet of the flight
      if (k < N - 1) { const F = face(outer[i], outer[j]); box(stone, F, 0, F.L, z - rise, z + 0.75, -0.14, 0.05, 'K') }
    }
    // bridge from the top of the stair into the star
    const from: XY = [-26.75, 26.0], to: XY = [-24.95, 24.93], B = face(from, to)
    box(stone, B, 0, B.L + 0.25, Z(76.75), Z(77), -0.6, 0.6, 'K')
    for (const d of [-0.6, 0.52]) box(stone, B, 0, B.L + 0.25, Z(77), Z(77.95), d, d + 0.08, 'Kb')
  }
  return { stone, rust, trim, roof, win, glass }
}
function disc(part: Part, x: number, y: number, r: number, z0: number, z1: number) {
  const n = 10, ring = (z: number): V3[] => Array.from({ length: n }, (_: unknown, k: number): V3 => [x + r * Math.cos((2 * Math.PI * k) / n), y + r * Math.sin((2 * Math.PI * k) / n), z])
  part.loft([ring(z0), ring(z1)]); part.cap(ring(z1), true)
}

export function specs(D: boolean): { part: Part; material: MaterialSpec }[] {
  const P = build(D)
  return [
    { part: P.stone, material: finish('naturmuseum-gneiss', 0x8e8b84) },
    { part: P.rust, material: finish('naturmuseum-corten', 0xb0603a) },
    { part: P.trim, material: finish('naturmuseum-trim', 0xe9e6de) },
    { part: P.roof, material: finish('naturmuseum-planted-roof', 0x85766b) },
    { part: P.win, material: PALETTE.window },
    { part: P.glass, material: PALETTE.glass },
  ]
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const file = `models/dortmund-naturmuseum${D ? '.detail' : ''}.glb`, s = specs(D)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-naturmuseum', s, { license: 'CC0-1.0' }))
    console.log(file, s.reduce((n: number, p: { part: Part }) => n + p.part.triangles, 0), 'triangles', s.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
