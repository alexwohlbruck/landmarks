/**
 * Flat Iron Building (1925-26, Albert C. Wirth; now The Flat Iron Hotel),
 * 20 Battery Park Avenue, Asheville, North Carolina — original procedural
 * geometry, CC0-1.0. bun generators/avl-flat-iron-building.ts writes
 * models/avl-flat-iron-building.glb (low) and .detail.glb (detail) from one
 * builder. Uses `Face`, `band`, `settle` and `save` from avl-city-hall.ts.
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of OSM
 * way/261447889, -82.555169 35.595015; bearing -15.5 (its Battery Park
 * Avenue wall). y = 0 is the ground at the Wall Street (south) tip, the
 * lowest the building touches; the prow stands 1.05 m higher and the
 * north-west corner 2.5 m. Elevation 0.
 *
 * Identity, in order: the wedge plan with its narrow cut prow; the deep
 * bracketed cornice under a green copper cresting; the pale limestone base
 * with a big arched window in the prow; buff brick with rows of small
 * windows, and the cream band under the attic; the red star on the roof.
 *
 * Evidence
 * - OSM way/261447889: the wedge, 4 real corners. It follows the CORNICE, not
 *   the walls: a camera fit over two photos (35 points, 3 px rms) puts the
 *   walls 0.98 m inside it. No height; "levels" 9.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in
 *   this frame; z here = lidar - (ground_min + 3.9). MEASURED: ground at the
 *   corners, roof deck 29.1, cresting 30.05, brick penthouse 33 and its
 *   extent, the fire stair's extent. It lies about 1.5 m south of OSM; the
 *   model follows OSM.
 * - From the same camera fit: storeys 2.88 apart, sills from 11.45, the
 *   cream band 25.25. Window spacing along each street front is measured
 *   from the telephoto views by cross-ratio.
 * - Photos (Wikimedia Commons):
 *   "Flatiron building in Asheville North Carolina as seen from the roof of
 *   the Woolworth Building.jpg" (Mangodrake, CC BY-SA 4.0): the prow and both
 *   fronts, 2024;
 *   "Flat Iron Hotel in Asheville.jpg" (Mangodrake, CC BY 4.0): the star and
 *   the louvred screen, 2025;
 *   "Asheville Flat Iron Building in Winter.jpg" (Mangodrake, CC BY-SA 4.0):
 *   the Wall Street front and the rebuilt roof plant, December 2024;
 *   "Flat Iron Building, Asheville, NC (46690391052).jpg", "(31801751967)",
 *   "(31801752487)", "(31801754027)" (Warren LeMay, CC0): the Battery Park
 *   front and base, the Wall Street base, the entrance, the west wall;
 *   "Flatiron Building Asheville.jpg" (Stilfehler, CC BY-SA 4.0): the base;
 *   "Asheville NC Sept 2020 Streetscape towards Flatiron Bldg.jpg"
 *   (Han Zheng, CC BY-SA 2.0): the Wall Street front.
 * - Published: 1925-26, Wirth (Wikipedia, "Flat Iron Building (Asheville,
 *   North Carolina)").
 * - ESTIMATED: heights inside the base; the depth of the new roof boxes and
 *   of the star behind the prow; the Wall Street ground-floor openings, half
 *   hidden by trees.
 * - Doubts: the shop awnings of 2019 are gone in the 2024 photos and are left
 *   out. The west fire stair is in the 2017 lidar and a 2019 photo; nothing
 *   later shows that side. It hangs over the neighbour's roof (way/379470270,
 *   10 m high in the lidar), so tools/overlap.ts lists that building: it is
 *   separate and stays on the map. The west wall under the fourth floor is unseen.
 *   The flat iron sculpture across Wall Street is a separate artwork.
 *
 * Night: windows glow; the star is a lit sign (`neon`), as its bulbs suggest
 * (no night photo found).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, inset, rect, walls, type XY } from './chi-aon-center'
import { Face, band, save, settle } from './avl-city-hall'

/** The cornice line, counter-clockwise: north-west, south tip, prow east, prow north. */
const CORNICE: XY[] = [[-13.99, 9.73], [-14.55, -19.29], [23.48, 5.39], [21.64, 10.36]]
const OUT = 0.98
const RING = inset(CORNICE, OUT)
const SETTLE = 0

const SILL = (k: number) => 11.5 + 2.88 * k
const HEAD = 1.68
const ATTIC: XY = [25.95, 27.6]
const BASE = 10.5 // underside of the base cornice

/** A Face whose t runs 0..L from a to b along a wall of a counter-clockwise ring. */
export function wallFace(a: XY, b: XY): { f: Face; L: number } {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { f: new Face(a, [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]), L }
}

/** A moulding along an open path (counter-clockwise, outside on the right), mitred at its corners. */
export function course(p: Part, path: XY[], z0: number, z1: number, out: number) {
  const n = path.length
  const nrm = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const o = path.map((c, i): XY => {
    const n1 = nrm(path[Math.max(0, i - 1)], path[Math.max(1, i)]), n2 = nrm(path[Math.min(n - 2, i)], path[Math.min(n - 1, i + 1)])
    const k = 1 + n1[0] * n2[0] + n1[1] * n2[1]
    return [c[0] + ((n1[0] + n2[0]) / k) * out, c[1] + ((n1[1] + n2[1]) / k) * out]
  })
  for (let i = 0; i < n - 1; i++) {
    const a = path[i], b = path[i + 1], c = o[i], d = o[i + 1]
    p.quad([...c, z0], [...d, z0], [...d, z1], [...c, z1])
    p.quad([...c, z1], [...d, z1], [...b, z1], [...a, z1])
    p.quad([...a, z0], [...b, z0], [...d, z0], [...c, z0])
  }
  p.quad([...path[0], z0], [...o[0], z0], [...o[0], z1], [...path[0], z1])
  p.quad([...o[n - 1], z0], [...path[n - 1], z0], [...path[n - 1], z1], [...o[n - 1], z1])
}

/** Wall t0..t1 x z0..z1 with one round-arched opening down to `sill`, its reveal `deep`, glazed at the back. */
export function arched(p: Part, glass: Part, f: Face, t0: number, t1: number, z0: number, z1: number, a: { t: number; r: number; spring: number; sill: number }, deep: number, seg: number) {
  f.panel(p, t0, a.t - a.r, z0, z1, 0)
  f.panel(p, a.t + a.r, t1, z0, z1, 0)
  f.panel(p, a.t - a.r, a.t + a.r, z0, a.sill, 0)
  const arc: XY[] = Array.from({ length: seg + 1 }, (_, i) => [a.t - a.r * Math.cos((i / seg) * Math.PI), a.spring + a.r * Math.sin((i / seg) * Math.PI)])
  for (let i = 0; i < seg; i++) p.quad(f.P(...arc[i]), f.P(...arc[i + 1]), f.P(arc[i + 1][0], z1), f.P(arc[i][0], z1))
  const edge: XY[] = [[a.t - a.r, a.sill], ...arc, [a.t + a.r, a.sill]]
  edge.forEach((b, i) => {
    const c = edge[(i + 1) % edge.length]
    p.quad(f.P(...b, 0), f.P(...b, -deep), f.P(...c, -deep), f.P(...c, 0))
  })
  f.poly(glass, [...edge].reverse(), -deep)
}

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), stone = new Part(), win = new Part(), green = new Part(), roof = new Part(), star = new Part()
  const [NW, S, E, NE] = RING
  const west = wallFace(NW, S), se = wallFace(S, E), prow = wallFace(E, NE), north = wallFace(NE, NW)
  const PAV = 5.7 // the stone returns this far along Wall Street
  const ses = (s: number) => se.L - s // Wall Street positions are measured back from the prow
  const split: XY = [E[0] + ((S[0] - E[0]) * PAV) / se.L, E[1] + ((S[1] - E[1]) * PAV) / se.L]

  // --- walls ------------------------------------------------------------------
  walls(brick, RING, BASE, 28)
  brick.quad([...NW, 0], [...S, 0], [...S, BASE], [...NW, BASE])
  brick.quad([...S, 0], [...split, 0], [...split, BASE], [...S, BASE])

  // --- the limestone base -----------------------------------------------------
  const seg = detail ? 12 : 8
  /** An arched mezzanine window on a ledge, over a shop door. */
  const portal = (f: Face, t0: number, t1: number, t: number, r: number, ground: number, w: number) => {
    arched(stone, win, f, t0, t1, 0, BASE, { t, r, spring: 7.55, sill: 6.75 }, 0.35, seg)
    f.box(stone, t - r - 0.25, t + r + 0.25, 6.4, 6.75, 0, 0.35)
    f.prism(stone, [[t - 0.18, 7.55 + r - 0.1], [t + 0.18, 7.55 + r - 0.1], [t + 0.32, BASE - 0.55], [t - 0.32, BASE - 0.55]], 0, 0.3)
    f.box(stone, t - w / 2 - 0.3, t + w / 2 + 0.3, 5.45, 5.75, 0, 0.12)
    f.panel(win, t - w / 2, t + w / 2, ground, 5.45, 0.05)
    if (!detail) return
    for (const q of [-1, 1]) {
      f.box(stone, t + q * (w / 2 + 0.15) - 0.15, t + q * (w / 2 + 0.15) + 0.15, ground, 5.45, 0, 0.12)
      f.box(stone, t + q * r * 0.34 - 0.05, t + q * r * 0.34 + 0.05, 6.75, 7.55 + r * 0.93, -0.35, -0.27) // glazing bars
      const m = t + q * 0.62 // a swag: two sagging halves
      f.prism(stone, [[m - 0.45, 6.2], [m - 0.2, 5.98], [m, 5.98], [m, 6.1]], 0, 0.1)
      f.prism(stone, [[m, 6.1], [m, 5.98], [m + 0.2, 5.98], [m + 0.45, 6.2]], 0, 0.1)
    }
    f.prism(stone, [[t - 0.16, 5.95], [t + 0.16, 5.95], [t + 0.16, 6.3], [t - 0.16, 6.3]], 0, 0.14)
    f.box(roof, t - r, t + r, 7.55, 7.63, -0.08, 0.04, true) // the iron balcony rail
    const n = Math.round(r / 0.18)
    for (let i = 0; i <= n; i++) { const x = t - r + 0.05 + ((2 * r - 0.1) * i) / n; f.box(roof, x - 0.03, x + 0.03, 6.75, 7.55, -0.04, 0.02, true) }
  }
  portal(prow.f, 0, prow.L, prow.L / 2, 1.3, 1.0, 2.1)
  portal(se.f, ses(PAV), se.L, ses(3.0), 1.2, 0.9, 1.5)
  portal(north.f, 0, 5.9, 3.1, 1.2, 1.1, 1.5)
  portal(north.f, 27.8, north.L, 30.3, 1.2, 2.3, 1.9)
  { // the bronze show window standing out of the prow
    const f = prow.f, t = prow.L / 2
    f.prism(green, [[t - 1.1, 0.7], [t + 1.1, 0.7], [t + 1.1, 4.75], [t - 1.1, 4.75]], 0, 0.5)
    f.panel(win, t - 0.92, t + 0.92, 1.75, 4.3, 0.55)
    f.box(green, t - 1.25, t + 1.25, 4.5, 4.75, 0, 0.65)
  }
  { // Battery Park Avenue: four shops with paired mezzanine windows over them
    const f = north.f
    f.panel(stone, 5.9, 27.8, 0, BASE, 0)
    for (const [i, c] of [8.7, 14.25, 19.7, 25.1].entries()) {
      const g = 1.2 + 0.33 * i
      f.panel(win, c - 2.2, c + 2.2, g + 0.5, 5.35, 0.05)
      for (const q of [-1, 1]) {
        f.panel(win, c + q * 1.15 - 0.85, c + q * 1.15 + 0.85, 6.85, 9.15, 0.05)
        if (detail) {
          f.box(stone, c + q * 1.15 - 0.06, c + q * 1.15 + 0.06, 6.85, 9.15, 0.05, 0.12)
          f.box(stone, c + q * 0.8 - 0.05, c + q * 0.8 + 0.05, g + 0.5, 5.35, 0.05, 0.14)
        }
      }
      if (detail) {
        f.box(stone, c - 2.2, c + 2.2, 4.35, 4.47, 0.05, 0.14)
        f.box(stone, c - 2.15, c + 2.15, 6.65, 6.85, 0, 0.16)
        f.box(stone, c - 1.2, c + 1.2, 5.75, 6.2, 0, 0.08)
      }
      f.box(stone, c - 2.35, c + 2.35, 5.35, 5.6, 0, 0.14)
    }
    // the hotel's flat canopy at the entrance
    f.box(roof, 28.7, 31.9, 4.9, 5.4, 0, 2.3)
  }
  course(stone, [split, E, NE, NW], BASE - 0.35, BASE, 0.18)
  course(stone, [split, E, NE, NW], BASE, BASE + 0.45, 0.4)
  course(stone, [split, E, NE, NW], BASE + 0.45, BASE + 0.85, 0.62)

  // --- windows: singles along each front, a pair at either end -------------------
  const N_T = [2.4, 3.86, 7.36, 10.05, 12.75, 15.45, 18.15, 20.85, 23.55, 26.25, 29.6, 31.05]
  const S_T = [2.27, 3.75, 7.1, 9.95, 12.8, 15.6, 18.4, 21.2, 24.0, 26.8, 29.6, 32.4, 35.8, 37.25, 40.2].map(ses)
  const W_T = [4.2, 6.4, 8.65, 10.75, 19.85]
  const fronts: { f: Face; ts: number[]; w: number }[] = [
    { f: north.f, ts: N_T, w: 1.08 }, { f: se.f, ts: S_T, w: 1.08 }, { f: prow.f, ts: [prow.L / 2], w: 1.35 }, { f: west.f, ts: W_T, w: 1.08 },
  ]
  for (const { f, ts, w } of fronts) for (const t of ts) {
    // The low model keeps every storey: tall paired panels turn six rows of small windows into stripes.
    const g = detail ? 0 : 0.1
    for (const [a, b] of [...[0, 1, 2, 3, 4].map((k): XY => [SILL(k), SILL(k) + HEAD]), ATTIC]) {
      f.panel(win, t - w / 2 - g, t + w / 2 + g, a - g, b + g, 0.05)
      if (detail) f.box(stone, t - w / 2 - 0.08, t + w / 2 + 0.08, a - 0.14, a, 0, 0.1)
    }
  }
  // Wall Street below the brick storeys: service windows and two doors
  for (const [i, t] of S_T.slice(2).entries()) {
    se.f.panel(win, t - 0.55, t + 0.55, 6.9, 8.9, 0.05)
    const door = i === 0 || i === 4
    if (door || i % 2 === 1 || detail) se.f.panel(win, t - 0.55, t + 0.55, door ? 0.8 - i * 0.06 : 2.9, 4.9, 0.05)
    if (detail) se.f.box(stone, t - 0.63, t + 0.63, 6.76, 6.9, 0, 0.1)
  }

  // --- the cream band, and carved panels between the attic windows ----------------
  band(stone, RING, 25.2, 25.75, 0.16)
  if (detail) for (const z of [14.0, 14.22]) band(brick, RING, z, z + 0.1, 0.07)
  const carved = (f: Face, t: number) => {
    f.box(stone, t - 0.36, t + 0.36, 26.0, 27.55, 0, 0.09)
    if (!detail) return
    f.prism(stone, [[t, 26.15], [t + 0.2, 26.5], [t + 0.12, 26.85], [t - 0.12, 26.85], [t - 0.2, 26.5]], 0.09, 0.18)
    f.prism(stone, [[t - 0.1, 26.9], [t + 0.1, 26.9], [t + 0.24, 27.4], [t - 0.24, 27.4]], 0.09, 0.18)
  }
  const between = (ts: number[]) => ts.slice(1).map((t, i) => [t, ts[i]]).filter(([a, b]) => Math.abs(a - b) > 2).map(([a, b]) => (a + b) / 2)
  if (detail) {
    for (const t of [0.9, ...between(N_T), north.L - 0.9]) carved(north.f, t)
    for (const t of [ses(0.8), ...between(S_T), 0.9]) carved(se.f, t)
    for (const t of [0.95, west.L - 0.95]) carved(west.f, t)
  }
  for (const q of [-1, 1]) carved(prow.f, prow.L / 2 + q * 1.35)

  // --- the cornice --------------------------------------------------------------
  walls(stone, RING, 28, 28.85)
  band(stone, RING, 28, 28.28, 0.18)
  band(stone, RING, 28.85, 29.1, OUT - 0.12)
  band(stone, RING, 29.1, 29.35, OUT)
  for (const { f, L } of [west, se, prow, north]) {
    const step = detail ? 0.78 : 2.4, n = Math.round((L - 0.4) / step)
    if (detail) for (let i = 0; i <= n; i++) { // the big brackets
      const t = 0.2 + ((L - 0.4) * i) / n
      f.prism(stone, [[t - 0.17, 28.4], [t + 0.17, 28.4], [t + 0.17, 28.85], [t - 0.17, 28.85]], 0, 0.72, false)
    }
  }
  if (!detail) band(stone, RING, 28.45, 28.85, 0.5)
  cap(roof, RING, 29.36)

  // --- the copper cresting: a pierced fence with raised posts ---------------------
  const crest = inset(CORNICE, 0.12), back = inset(CORNICE, 0.34)
  const T = detail ? 29.88 : 30.0
  walls(green, crest, 29.35, T)
  walls(green, [...back].reverse(), 29.35, T)
  crest.forEach((a, i) => { const j = (i + 1) % 4; green.quad([...a, T], [...crest[j], T], [...back[j], T], [...back[i], T]) })
  if (detail) crest.forEach((a, i) => {
    const { f, L } = wallFace(a, crest[(i + 1) % 4]), n = Math.round(L / 0.76)
    for (let k = 0; k <= n; k++) {
      const t = 0.12 + ((L - 0.24) * k) / n
      f.prism(green, [[t - 0.12, 29.35], [t + 0.12, 29.35], [t + 0.12, 29.98], [t, 30.1], [t - 0.12, 29.98]], -0.26, 0.05, true)
    }
  })

  // --- on the roof: the old brick penthouse, the new plant, the louvred screen ------
  const DECK = 29.36
  block(brick, roof, [[-8.5, -6.6], [-0.5, -6.6], [4.3, -2.6], [4.3, 4.4], [-8.5, 4.4]], DECK, 32.9, 0.15)
  block(roof, roof, rect(-12, -12.4, -7.4, -7.6), DECK, 32.4, 0.12)
  block(roof, roof, [[-7.2, -11.2], [-5.6, -11.2], [-2.6, -9.2], [-2.6, -6.7], [-7.2, -6.7]], DECK, 31.8, 0.12)
  block(stone, roof, rect(5.2, -0.6, 7.6, 2.4), DECK, 32.0, 0.12)
  const inner = inset(RING, 1.5), at = (a: XY, b: XY, x: number): XY => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])]
  const screen: XY[] = [at(inner[1], inner[2], 11.5), inner[2], inner[3], at(inner[2 + 1], inner[0], 11.5)]
  block(roof, roof, screen, DECK, 31.1, 0.1)
  if (detail) for (const z of [29.8, 30.2, 30.6]) band(roof, screen, z, z + 0.14, 0.08)

  // --- the red star on its frame, facing out over the prow ---------------------------
  {
    const f = new Face([14.2, 4.3], prow.f.n), z = 34.0, R = 1.5, r = 0.62
    for (const q of [-1, 1]) f.box(roof, q * 1.45 - 0.07, q * 1.45 + 0.07, 31.05, 34.5, -0.25, -0.1, true)
    f.box(roof, -1.45, 1.45, 32.25, 32.37, -0.24, -0.11, true)
    if (detail) f.box(roof, -1.45, 1.45, 31.6, 31.72, -0.24, -0.11, true)
    f.box(roof, -1.45, 1.45, 34.38, 34.5, -0.24, -0.11, true)
    const pt = (i: number, k: number): XY => { const a = Math.PI / 2 + (i * Math.PI) / 5, q = (i % 2 ? r : R) * k; return [q * Math.cos(a), z + q * Math.sin(a)] }
    const w = 0.66, o = 0.12
    for (let i = 0; i < 10; i++) {
      const a = pt(i, 1), b = pt(i + 1, 1), c = pt(i + 1, w), d = pt(i, w), P = (p: XY, u: number) => f.P(...p, u)
      star.quad(P(a, o), P(b, o), P(c, o), P(d, o))
      star.quad(P(d, -o), P(c, -o), P(b, -o), P(a, -o))
      star.quad(P(a, -o), P(b, -o), P(b, o), P(a, o))
      star.quad(P(d, o), P(c, o), P(c, -o), P(d, -o))
    }
  }

  // --- the fire stair on the west wall: hung over the low neighbour --------------------------
  {
    const f = west.f, D = 4.6, a = 11.4, b = 18.9
    for (const t of [a + 0.15, b - 0.15]) f.box(brick, t - 0.13, t + 0.13, SILL(0) - 0.35, 28.2, D - 0.28, D - 0.02, true)
    for (let k = 0; k < 6; k++) {
      const z = SILL(k) - 0.35
      f.box(brick, a, b, z, z + 0.32, 0, D, true)
      f.box(brick, a, b, z + 1.2, z + 1.32, D - 0.14, D, true)
      f.panel(roof, a, b, z + 0.32, z + 1.2, D - 0.15) // the dark mesh of the rail
      if (!detail) continue
      f.panel(win, 12.6, 13.6, SILL(k) - 0.03, SILL(k) + 2.05, 0.05) // the door
      for (let i = 1; i < 6; i++) { const t = a + ((b - a) * i) / 6; f.box(brick, t - 0.05, t + 0.05, z + 0.32, z + 1.2, D - 0.12, D - 0.02, true) }
      for (const t of [a, b - 0.1]) f.box(brick, t, t + 0.1, z + 1.2, z + 1.32, 0, D - 0.14, true)
      if (k < 5) { // the flight up to the next landing
        const n: V3[] = [f.P(14.2, z + 0.32, 1.2), f.P(14.2, z + 0.32, 2.4), f.P(18, z + 2.88, 2.4), f.P(18, z + 2.88, 1.2)]
        const m = n.map(([x, y, h]): V3 => [x, y, h + 0.22])
        brick.quad(n[3], n[2], n[1], n[0]); brick.quad(m[0], m[1], m[2], m[3])
        brick.quad(n[1], n[2], m[2], m[1]); brick.quad(n[3], n[0], m[0], m[3])
      }
    }
  }
  return { brick, stone, win, green, roof, star }
}

export const ANCHOR: [number, number] = [35.595015, -82.555169]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.brick, material: finish('avl-fi-buff-brick', 0xe3d0ac) }, { part: k.stone, material: PALETTE.stone },
      { part: k.win, material: PALETTE.window }, { part: k.green, material: finish('avl-fi-cresting-copper', 0x74b39a) },
      { part: k.roof, material: PALETTE.roof }, { part: k.star, material: finish('neon-star', 0xc4473a) },
    ]
    settle(parts, SETTLE)
    await save('avl-flat-iron-building', 'Flat Iron Building', ANCHOR, -15.5, parts, detail)
  }
}
