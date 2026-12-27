/**
 * MetLife Building (200 Park Avenue, the former Pan Am Building) —
 * procedural, CC0-1.0, no textures. Low model and detail model.
 * bun generators/nyc-metlife-building.ts
 *
 * Map frame: x = model east (Lexington side), y = model north (up Park
 * Avenue), z up, metres. Placed at bearing 29°, the Manhattan grid. Anchor:
 * area centroid of the OSM outline way/137564642. The tower's long axis runs
 * across Park Avenue, east-west in the model frame.
 *
 * Signs. STYLE.md letters only famous signs; the user asked for the signs on
 * this building, so its own crown signs are lettered as the exception:
 * - "MetLife" in white letters on the south middle facet (m25, mj24, au24),
 *   traced from m25 rectified through a fitted camera: 26.8 m long, 5.6 m
 *   tall, in front of the crown's fins; the same on the north middle facet
 *   (he25, un26). Lit white at night (qu22, he25, eb19). 15% larger in the
 *   low model, to read from afar.
 * - MetLife's M (blue and green, overlapping in dark blue), 6.4 x 5.6 m,
 *   on the west end 1 m north of its middle (su21), traced from it
 *   rectified, and on the east end 3 m south of its middle (un26). Drawn lit
 *   like the letters: no night photo shows either end.
 *   The signs date from 2017, with LEDs (Wikipedia), and follow Pan Am's and
 *   MetLife's older ones on the same four faces.
 *
 * Evidence
 * - OSM: outline way/137564642; tower part way/137564641; base parts
 *   137565295 and 1487962793; four small piers 1487962789-92.
 * - Lidar: USGS 3DEP NY_NewYorkCity, flown 2014, in the model frame above
 *   the lowest ground at the footprint. Measured: roof 242.6 m, its edge
 *   243.0-243.3; the roof's edge in plan (x -47.7 to 47.8, y -33.5 to 9.7,
 *   its long sides breaking at x = -18 and 18); a ledge at 228.4 m behind the
 *   crown's fins; the cooling-tower well and its fans (240-241 m) in the west
 *   half of the roof; a penthouse at 244.1 m near the east end; the podium
 *   36.8 m at its edge, 45 m inside, 49 m north of the tower.
 * - Camera fitted to m25 (14 points, residuals 2-10 px of 4608): the fins'
 *   feet at 228.7 m (+-0.4), the upper mechanical floor 185.4-189.7 m (+-1.1),
 *   facet corners at x = +-18.2 (+-0.3) and ends at x = +-47.4 (+-0.7).
 * - Counted (m25, au24, su21): 24 bays of 1.5 m on the middle facets, 20 on
 *   each side facet, 16 on the ends; 10, 24 and 10 storeys of 3.9 m above,
 *   between and below the two mechanical floors, which puts the lower one at
 *   87.5-91.8 m and the tower's underside at 48.4 m, standing on columns over
 *   the podium (ea24, we25).
 * - Published: 246 m, 59 floors, Emery Roth & Sons with Walter Gropius and
 *   Pietro Belluschi, 1963 (Wikipedia).
 *
 * Changed from the first model (2026): the mechanical floors were at 106-111
 * and 179-184 m, the crown's foot at 233.5 m; the ends were at x = +-45.4 and
 * the facet corners at -19.0 and 21.6 (the OSM part's), which neither the
 * lidar nor the photos bear out. Height, anchor and bearing are unchanged.
 *
 * Photos (Wikimedia Commons; all EVIDENCE)
 * - m25 "Met Life Building 2025 006.jpg", Kidfly182, CC BY 4.0: the south crown and sign, August 2025; the camera fit.
 *   https://commons.wikimedia.org/wiki/File:Met_Life_Building_2025_006.jpg
 * - mj24 "Met Life Building July 2024.jpg", Kidfly182, CC BY 4.0: the crown and the fins.
 *   https://commons.wikimedia.org/wiki/File:Met_Life_Building_July_2024.jpg
 * - au24 "MGR7592 (54024812526).jpg", Bundesministerium für europäische und internationale Angelegenheiten, CC BY 2.0: the south front square on, September 2024.
 *   https://commons.wikimedia.org/wiki/File:MGR7592_(54024812526).jpg
 * - su21 "MetLife building rooftop view from The SUMMIT at One Vanderbilt.jpg", Rolf obermaier, CC BY-SA 4.0: the roof, the west end and its M, November 2021.
 *   https://commons.wikimedia.org/wiki/File:MetLife_building_rooftop_view_from_The_SUMMIT_at_One_Vanderbilt.jpg
 * - un26 "United Nations Headquarters viewed from LIC Riverwalk.jpg", Nanagrams, CC BY-SA 4.0: the east end with its M and the north sign, May 2026.
 *   https://commons.wikimedia.org/wiki/File:United_Nations_Headquarters_viewed_from_LIC_Riverwalk.jpg
 * - he25 "Helmsley Building in red, white, and blue.jpg", Jdforrester, CC BY 4.0: the north sign at night, March 2025.
 *   https://commons.wikimedia.org/wiki/File:Helmsley_Building_in_red,_white,_and_blue.jpg
 * - eb19 "07a.MetLife.NYC.28June2019 (48192522351).jpg", Elvert Barnes, CC BY-SA 2.0: the north sign at night, June 2019.
 *   https://commons.wikimedia.org/wiki/File:07a.MetLife.NYC.28June2019_(48192522351).jpg
 * - qu22 "Chrysler Building Metlife Building Sunrise From One Vanderbilt's Summit (52299082053).jpg", Anthony Quintano, CC BY 2.0: the south sign lit before sunrise.
 *   https://commons.wikimedia.org/wiki/File:Chrysler_Building_Metlife_Building_Sunrise_From_One_Vanderbilt's_Summit_(52299082053).jpg
 * - ea24 "MetLife Building September 2024 002.jpg", Kidfly182, CC BY 4.0: the tower on its columns over the podium.
 *   https://commons.wikimedia.org/wiki/File:MetLife_Building_September_2024_002.jpg
 * - we25 "Met Life Building 2025 003.jpg", Kidfly182, CC BY 4.0: the soffit and columns under one end.
 *   https://commons.wikimedia.org/wiki/File:Met_Life_Building_2025_003.jpg
 *
 * Estimated: the depth of the crown's gallery and of the recesses, the fans'
 * exact places, the podium's bays. Left out: the Park Avenue viaduct's
 * portals through the podium, the small roof plant, the aerials.
 */
import { ShapeUtils, Vector2 } from 'three'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Facade, massing, insetRing, circle, ring3 } from './nyc-570-lexington'
import { type Glyph, type Pt, arc, curve, outlines } from './outline-letters'

// The tower: a long octagon, the same on both sides (counter-clockwise from
// the south middle facet), with the bays of each facet.
const RING: XY[] = [[-18.2, -33.2], [18.2, -33.2], [47.5, -25.7], [47.5, 2.1], [18.2, 9.6], [-18.2, 9.6], [-47.5, 2.1], [-47.5, -25.7]]
const BAYS = [24, 20, 16, 20, 24, 20, 16, 20]
const FLOOR = 3.9
// [bottom, top, storeys]
const BLOCKS: [number, number, number][] = [[48.4, 87.4, 10], [91.8, 185.4, 24], [189.7, 228.7, 10]]
const FINS = 237.4, SOFFIT = 239.3, ROOF = 243

// "MetLife", metres from the middle of the word and up from its baseline.
const at = (g: Glyph, du: number): Glyph => ({ ring: g.ring.map(([u, v]) => [u + du, v]), holes: g.holes?.map((h) => h.map(([u, v]) => [u + du, v] as Pt)) })
function wordmark(n: number): Glyph[] {
  const e: Glyph = {
    ring: [[1.95, 1.62], ...arc([0, 2.02], 2.03, 2.13, 0, 318, 5 * n), [1.32, 1.13], ...curve([0.95, 1.12], [-0.6, 0.62], [-0.9, 1.62], n)],
    holes: [[...arc([-0.08, 2.4], 0.82, 0.68, 0, 180, 2 * n)]],
  }
  return [
    { ring: [[-13.4, 0], [-13.15, 5.5], [-11.95, 5.5], [-10.5, 2.95], [-9.1, 5.5], [-7.88, 5.5], [-7.62, 0], [-8.85, 0], [-9.05, 3.65], [-10.12, 1.4], [-10.92, 1.4], [-11.98, 3.65], [-12.2, 0]] },
    at(e, -5.08),
    { ring: [[-2.25, 1.3], ...curve([-2.25, 1.0], [-2.1, -0.15], [-0.85, -0.12], n), [0.1, 0.1], [0.32, 0.45], [-0.1, 0.98], ...curve([-0.45, 0.92], [-1.02, 0.85], [-1.02, 1.5], n),
      [-1.05, 2.92], [-0.1, 2.92], [-0.1, 4.02], [-1.05, 4.02], [-1.05, 5.0], [-2.25, 5.0], [-2.25, 4.02], [-2.88, 4.02], [-2.88, 2.92], [-2.25, 2.92]] },
    { ring: [[0.75, 0], [4.42, 0], [4.42, 1.1], [2.0, 1.1], [2.0, 5.6], [0.75, 5.6]] },
    { ring: [[4.85, 0], [6.02, 0], [6.02, 4.0], [4.85, 4.0]] },
    { ring: arc([5.44, 5.05], 0.7, 0.7, 0, 360 - 360 / (4 * n), 4 * n - 1) },
    { ring: [[7.18, 0], [8.42, 0], [8.42, 2.92], [9.3, 2.92], [9.3, 4.0], [8.42, 4.0], ...curve([8.42, 4.2], [8.5, 4.95], [9.45, 4.65], n), [9.95, 5.4], ...curve([9.3, 5.72], [7.18, 6.05], [7.18, 4.0], n + 1), [6.62, 4.0], [6.62, 2.92], [7.18, 2.92]] },
    at(e, 11.5),
  ]
}
// The M of the end walls: two leaves, and the lens where they overlap.
function leaves(n: number): { blue: Glyph; green: Glyph; lens: Glyph } {
  const down = (a: number, b: number, k: number): Pt[] => { // the blue leaf's curved edge, from its peak to its foot
    const P: Pt[] = [], c: [Pt, Pt, Pt, Pt] = [[-2.75, 5.6], [-0.6, 5.2], [1.05, 2.6], [1.0, 0]]
    for (let i = 0; i <= k; i++) { const t = a + (b - a) * i / k, s = 1 - t; P.push([0, 1].map((d) => s * s * s * c[0][d] + 3 * s * s * t * c[1][d] + 3 * s * t * t * c[2][d] + t * t * t * c[3][d]) as Pt) }
    return P
  }
  // where the edge crosses the middle
  let lo = 0, hi = 1
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (down(m, m, 1)[0][0] < 0) lo = m; else hi = m }
  const upper = down(0, lo, n), lower = down(lo, 1, n), flip = (p: Pt[]): Pt[] => p.map(([u, v]) => [-u, v])
  return {
    blue: { ring: [[-3.2, 0.25], [-2.95, 0], ...flip(lower).reverse(), ...upper.slice(0, -1).reverse(), [-3.2, 5.5]] },
    green: { ring: [[3.2, 0.25], [2.95, 0], ...[...lower].reverse(), ...flip(upper.slice(0, -1)).reverse(), [3.2, 5.5]] },
    lens: { ring: [...lower, ...flip(lower.slice(1)).reverse()] },
  }
}

function build(detail: boolean) {
  const concrete = new Part(), win = new Part(), roof = new Part(), dark = new Part(), fascia = new Part(), gallery = new Part(), podiumWin = new Part()
  const white = new Part(), blue = new Part(), lens = new Part(), green = new Part()
  const top = detail ? roof : concrete, brow = detail ? fascia : dark

  /** A closed wall on a ring, leaning if the rings differ. */
  const wall = (p: Part, a: XY[], z0: number, b: XY[], z1: number) => p.loft([ring3(a, z0), ring3(b, z1)])
  /** A flat band between an outer and an inner ring. */
  const band = (p: Part, outer: XY[], inner: XY[], z: number, up: boolean) => outer.forEach((_, i) => {
    const j = (i + 1) % outer.length, q: V3[] = [[...outer[i], z], [...outer[j], z], [...inner[j], z], [...inner[i], z]]
    if (up) p.quad(q[0], q[1], q[2], q[3]); else p.quad(q[3], q[2], q[1], q[0])
  })
  const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, lid = true) => {
    const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    wall(p, r, z0, r, z1); if (lid) p.cap(ring3(r, z1), true)
  }
  /** A facet's own frame: s along it from its left end, d out of the wall. */
  const facet = (i: number) => {
    const a = RING[i], b = RING[(i + 1) % 8], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const P = (s: number, d: number, z: number): V3 => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, z]
    const m = (L - BAYS[i] * 1.5) / 2 // the corner pier's share
    return { L, P, bay: (k: number) => m + k * 1.5, m, n: BAYS[i] }
  }

  // Podium: the outline at 37 m, a raised inner block at 45 m and a
  // mechanical block at 49 m (lidar).
  const OUTLINE: XY[] = [[-44.6, 55.5], [-45.1, 54.8], [-45.4, -40.4], [-44.4, -40.8], [-39.6, -40.8], [-39.6, -57.3],
    [39.1, -57.3], [39.1, -40.7], [45.2, -40.7], [45.4, 54.7], [44.7, 55.5]]
  const podium: Facade = detail
    ? { bay: 3.4, ratio: 0.66, floor: 4, group: 1, spandrel: 1.5, sill: 0.9, head: 0.9, ground: 6, minLength: 6 }
    : { bay: 4.5, ratio: 0.6, floor: 4, group: 2, spandrel: 1.6, sill: 1.5, head: 1.5, ground: 6, minLength: 6 }
  massing({
    wall: concrete, win: detail ? podiumWin : win, roof: top, facade: podium,
    polys: [[37, OUTLINE.map(([x, y]) => [Math.round(x * 2) / 2, Math.round(y * 2) / 2] as XY)]],
    boxes: [[-39.5, -39.5, 39, 43, 45], [-24, 12, 18, 40, 49]],
  })

  // The tower's foot: a dark recess and columns over the podium's roof.
  const deep = (d: number) => insetRing(RING, d)
  band(concrete, RING, deep(5), BLOCKS[0][0], false)
  wall(dark, deep(5), 37, deep(5), BLOCKS[0][0])

  // Three blocks of storeys, with the mechanical floors open between them.
  let storey = 0
  BLOCKS.forEach(([z0, z1, n], k) => {
    if (!detail) wall(concrete, RING, z0, RING, z1)
    let along = 0
    RING.forEach((_, i) => {
      const f = facet(i)
      if (detail) {
        // One sheet of glass, the piers and spandrels standing in front of it.
        const g = -0.42, uv = [[along, storey], [along + f.n, storey], [along + f.n, storey + n], [along, storey + n]]
        win.quad(f.P(f.m, g, z0), f.P(f.L - f.m, g, z0), f.P(f.L - f.m, g, z1), f.P(f.m, g, z1), uv)
        for (let b = 0; b < n; b++) {
          const lo = z0 + b * FLOOR, hi = lo + 1.5
          concrete.quad(f.P(0, -0.14, lo), f.P(f.L, -0.14, lo), f.P(f.L, -0.14, hi), f.P(0, -0.14, hi))
          concrete.quad(f.P(0, -0.14, hi), f.P(f.L, -0.14, hi), f.P(f.L, g, hi), f.P(0, g, hi))
        }
        for (let b = 1; b < f.n; b++) {
          const s = f.bay(b), w = 0.23
          concrete.quad(f.P(s - w, 0, z0), f.P(s + w, 0, z0), f.P(s + w, 0, z1), f.P(s - w, 0, z1))
          concrete.quad(f.P(s - w, g, z0), f.P(s - w, 0, z0), f.P(s - w, 0, z1), f.P(s - w, g, z1))
          concrete.quad(f.P(s + w, 0, z0), f.P(s + w, g, z0), f.P(s + w, g, z1), f.P(s + w, 0, z1))
        }
        // corner piers
        const c = f.m + 0.23
        for (const [s0, s1, s] of [[0, c, c], [f.L - c, f.L, f.L - c]]) {
          concrete.quad(f.P(s0, 0, z0), f.P(s1, 0, z0), f.P(s1, 0, z1), f.P(s0, 0, z1))
          if (s === c) concrete.quad(f.P(s, 0, z0), f.P(s, g, z0), f.P(s, g, z1), f.P(s, 0, z1))
          else concrete.quad(f.P(s, g, z0), f.P(s, 0, z0), f.P(s, 0, z1), f.P(s, g, z1))
        }
      } else {
        const rows = n === 24 ? 5 : 2, h = (z1 - z0) / rows
        for (let r = 0; r < rows; r++) for (let b = 0; b < f.n; b += 2) {
          const s0 = f.bay(b) + 0.5, s1 = f.bay(b + 2) - 0.5, lo = z0 + r * h + 1.5, hi = z0 + (r + 1) * h - 0.6
          win.quad(f.P(s0, 0.05, lo), f.P(s1, 0.05, lo), f.P(s1, 0.05, hi), f.P(s0, 0.05, hi))
        }
      }
      along += f.n
    })
    storey += n
    // The dark joint where the long sides fold.
    for (const i of [0, 1, 4, 5]) {
      const f = facet(i), e = facet((i + 7) % 8), w = detail ? 0.35 : 0.5
      dark.quad(f.P(0, 0.06, z0), f.P(w, 0.06, z0), f.P(w, 0.06, z1), f.P(0, 0.06, z1))
      dark.quad(e.P(e.L - w, 0.06, z0), e.P(e.L, 0.06, z0), e.P(e.L, 0.06, z1), e.P(e.L - w, 0.06, z1))
    }
    if (k === 2) return
    // The mechanical floor above it: dark, set back, with a column every four bays.
    const up = BLOCKS[k + 1][0]
    band(concrete, RING, deep(1.8), z1, true)
    band(concrete, RING, deep(1.8), up, false)
    wall(dark, deep(1.8), z1, deep(1.8), up)
    RING.forEach((_, i) => {
      const f = facet(i)
      for (let b = 0; b <= f.n; b += 4) {
        const s = b === 0 ? 0.75 : b === f.n ? f.L - 0.75 : f.bay(b), w = b === 0 || b === f.n ? 0.75 : 0.6
        concrete.quad(f.P(s - w, -0.1, z1), f.P(s + w, -0.1, z1), f.P(s + w, -0.1, up), f.P(s - w, -0.1, up))
        if (!detail) continue
        if (b !== 0) concrete.quad(f.P(s - w, -1.8, z1), f.P(s - w, -0.1, z1), f.P(s - w, -0.1, up), f.P(s - w, -1.8, up))
        if (b !== f.n) concrete.quad(f.P(s + w, -0.1, z1), f.P(s + w, -1.8, z1), f.P(s + w, -1.8, up), f.P(s + w, -0.1, up))
      }
    })
  })
  // Columns under the tower's ends, standing on the podium's lower roof.
  for (const x of [-43.6, 43.6]) for (const y of [-23.8, -17.8, -11.8, -5.8, 0.2]) box(concrete, x - 0.8, y - 0.7, x + 0.8, y + 0.7, 37, BLOCKS[0][0], false)

  // Crown: pale fins before dark louvres, a gallery set back behind them, and
  // the roof slab over all with its sloped edge.
  const foot = BLOCKS[2][1], step = detail ? 1 : 2, fw = detail ? 0.2 : 0.32
  band(concrete, RING, deep(1.1), foot, true)
  wall(dark, deep(1.1), foot, deep(1.1), FINS - 0.8)
  band(dark, deep(1.1), deep(2.8), FINS - 0.8, true)
  wall(detail ? gallery : dark, deep(2.8), FINS - 0.8, deep(2.8), SOFFIT)
  RING.forEach((_, i) => {
    const f = facet(i)
    for (let b = 0; b <= f.n; b += step) {
      const end = b === 0 || b === f.n, s = f.bay(b), a = b === 0 ? 0 : s - fw, c = b === f.n ? f.L : s + fw, d = -1.1
      concrete.quad(f.P(a, 0, foot), f.P(c, 0, foot), f.P(c, 0, FINS), f.P(a, 0, FINS))
      if (b !== 0) concrete.quad(f.P(a, d, foot), f.P(a, 0, foot), f.P(a, 0, FINS), f.P(a, d, FINS))
      if (b !== f.n) concrete.quad(f.P(c, 0, foot), f.P(c, d, foot), f.P(c, d, FINS), f.P(c, 0, FINS))
      if (detail || end) concrete.quad(f.P(a, 0, FINS), f.P(c, 0, FINS), f.P(c, d, FINS), f.P(a, d, FINS))
      if (detail) concrete.quad(f.P(c, d, FINS - 0.8), f.P(a, d, FINS - 0.8), f.P(a, d, FINS), f.P(c, d, FINS))
    }
  })
  const lip = insetRing(RING, -0.25), edge = deep(0.8)
  band(brow, lip, deep(2.8), SOFFIT, false)
  wall(brow, lip, SOFFIT, lip, SOFFIT + 2)
  wall(brow, lip, SOFFIT + 2, edge, ROOF)

  // Roof, with the open well of cooling-tower fans in its west half.
  const well: XY[] = [[-42.5, -22.5], [-12, -27.5], [-12, -1], [-42.5, -1]]
  const V = (r: XY[]) => r.map(([x, y]) => new Vector2(x, y)), hole = [...well].reverse(), all = [...edge, ...hole]
  for (const t of ShapeUtils.triangulateShape(V(edge), [V(hole)])) top.tri(...(t.map((i) => [...all[i], ROOF] as V3) as [V3, V3, V3]))
  const floor = detail ? 238.6 : ROOF - 0.6
  wall(top, hole, floor, hole, ROOF)
  dark.cap(ring3(well, floor), true)
  if (detail) for (const x of [-36.6, -29.8, -23.0, -16.2]) for (const y of [-16.4, -8.8]) {
    const o = circle(x, y, 3.0, 14), q = circle(x, y, 2.55, 14)
    wall(roof, o, floor, o, 240.9); band(roof, o, q, 240.9, true)
    dark.cap(ring3(q, 240.6), true)
    // the four blades
    for (let k = 0; k < 4; k++) {
      const t = (k * Math.PI) / 2 + 0.4, c = Math.cos(t), s = Math.sin(t)
      roof.quad([x - s * 0.3, y + c * 0.3, 240.7], [x + s * 0.3, y - c * 0.3, 240.7], [x + c * 2.5 + s * 0.3, y + s * 2.5 - c * 0.3, 240.7], [x + c * 2.5 - s * 0.3, y + s * 2.5 + c * 0.3, 240.7])
    }
  }
  if (detail) box(fascia, 33, -4.5, 41, 1.5, ROOF, 244.2)

  // The signs, standing just clear of the fins.
  const flat = !detail, n = detail ? 5 : 2
  const cx = 0, cy = -11.8, big = detail ? 1 : 1.15 // the low model's letters a little larger, to read from afar
  for (const side of [1, -1]) { // 1 south, -1 north
    outlines(white, wordmark(n), { depth: 0.55, flat, place: (u, v, w) => [cx + side * u * big, cy - side * (21.4 + 0.3 + w), 233.8 + (v - 2.8) * big] })
  }
  const M = leaves(detail ? 5 : 3)
  for (const [side, y] of [[1, cy + 1], [-1, cy - 3]]) { // 1 west, -1 east
    const place = (u: number, v: number, w: number): V3 => [cx - side * (47.5 + 0.3 + w), y - side * u, 229.0 + v]
    const o = { depth: 0.55, flat, place, side: dark }
    outlines(blue, [M.blue], o); outlines(green, [M.green], o); outlines(detail ? lens : blue, [M.lens], { ...o, side: undefined })
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: concrete, material: finish('metlife-concrete', 0xcfc8b9) },
    { part: win, material: { ...PALETTE.window, color: 0x525d66, ...(detail ? { panes: true } : {}) } },
    { part: dark, material: finish('metlife-louvre', detail ? 0x4a4f57 : 0x565c62) },
    { part: white, material: finish('neon-metlife-white', 0xf6f5f0) },
    { part: blue, material: finish('neon-metlife-blue', 0x1f87d8) },
    { part: green, material: finish('neon-metlife-green', 0x62b266) },
  ]
  if (detail) parts.push(
    { part: roof, material: finish('metlife-roof', 0xe3e5e6) },
    { part: fascia, material: finish('metlife-fascia', 0x77797a) },
    { part: gallery, material: { ...PALETTE.window, name: 'window-gallery', color: 0x4f5a62 } },
    { part: podiumWin, material: { ...PALETTE.window, name: 'window-podium', color: 0x56646f } },
    { part: lens, material: finish('neon-metlife-navy', 0x2a63b0) },
  )
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > (detail ? 40000 : 5000)) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('MetLife Building', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 29, osm: 'way/137564642', height: ROOF,
  })
  if (glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/nyc-metlife-building${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  return Bun.write(out, glb).then(() => {
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ` + parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  })
}
await build(false)
await build(true)
