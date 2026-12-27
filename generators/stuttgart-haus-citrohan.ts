/**
 * Haus Citrohan, the single house Bruckmannweg 2 in the Weissenhofsiedlung,
 * Stuttgart (Le Corbusier and Pierre Jeanneret, 1927; UNESCO World Heritage).
 *
 *   bun generators/stuttgart-haus-citrohan.ts
 *     -> models/stuttgart-haus-citrohan.glb and .detail.glb
 *
 * Frame: anchor 9.1773984, 48.7997851 (centroid of OSM way/67888211), bearing
 * 7.8, x east (garden, toward the double house), n north. Heights `h` are
 * metres above 329.56 m a.s.l.; LIFT turns them into y. The map stands y = 0
 * at about h 4.65, 0.3 m under its lowest ground; the garden is at h 5.2.
 *
 * Sources
 * - OSM (ODbL): way/67888211, outline.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Weissenhof photo house citrohan east facade ... 2005-10-08.jpg", Shaqspeare, CC BY-SA 3.0
 *   "Stuttgart Bruckmannweg2 017 0801.jpg", "0954.jpg", Ludvig14, CC BY-SA 4.0 (east; north-east)
 *   "Weissenhof Corbusier Jeanneret 1.jpg" to "4.jpg", Andreas Praefcke, CC BY 3.0 (south, balcony)
 *   "2002-08-Haus-Citrohan-Weissenhofsiedlung-Le-Corbusier-Stuttgart.jpg", Gunnar Klack, CC BY-SA 4.0
 *   "Weissenhofsiedlung Stuttgart 2020-10-08 26.jpg", Z thomas, CC BY-SA 4.0 (street side)
 *   "Haeuser von Walter Gropius und Le Corbusier in der Weissenhofsiedlung.jpg", Willy Pragher,
 *     Landesarchiv BW, 1930, CC BY 3.0 (north and street sides; stair slot)
 *
 * The house is pale pink today, not white; the studio front is two tall
 * windows, one per storey, not one double-height one.
 * Measured: plan (OSM), roof level (DOM1), terrace plan (DOP20). Cameras of four
 * photos (2005, 0954, Jeanneret 2, 1930) were solved against those: windows,
 * stilts, soffit, openings, about 0.1 m, the 1930 one 0.2 m; the balcony's depth about 0.2 m.
 * Inferred: the closed part of the ground floor at the north-west, the stilt at
 * the north-east corner's exact inset, the lower window on the street side
 * (half hidden by plants), the back wall of the covered roof strip.
 * Left out: garden walls and hedges, the house number, the clothes frame.
 * Night: no evidence photo shows floodlighting; only windows glow.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb } from './mesh'
import { PALETTE, finish } from './palette'
import { houseKit, split, type Hole, type P2 } from './stuttgart-haus-le-corbusier'

const LIFT = -4.65, FOOT = 4.65

function build(detail: boolean) {
  const pink = new Part(), glass = new Part(), steel = new Part(), frame = new Part(), red = new Part(), blue = new Part()
  const { face, top, under, box, wall, bar, post, bend } = houseKit(detail, LIFT, glass, frame)
  const W = -3.42, E = 3.28, S = -5.62, N = 5.66, T = 0.24
  const SOF = 7.73, DECK = 12.85, SILL = 13.53, HEAD = 14.75, TOP = 15.35, CAP = TOP - 0.09, ROOF = 15.12
  const NB = -0.15, STRIP = -0.85 // terrace: south wall of the top storey, east wall of the covered strip

  // ---- the cube ---------------------------------------------------------
  // garden front, east: three windows, and the cut-out corner of the terrace
  const three = (s0: number, s1: number, k: number): Hole[] => [[8.99, 10.01], [11.35, 12.37], [13.73, 14.76]].map(([h0, h1]: number[]): Hole => ({ s0, s1, h0, h1, bars: split(s0, s1, k) }))
  const eh = three(0.2 - S, 2.55 - S, 2), O = NB
  wall(pink, [E, S], [E, N], SOF, SILL, eh.slice(0, 2))
  wall(pink, [E, O], [E, N], SILL, CAP, [{ ...eh[2], s0: 0.2 - O, s1: 2.55 - O, bars: [1.375 - O] }])
  face(pink, [E, S], [E, O], HEAD, CAP)
  // studio front, south: two storeys of glass, the balcony door, the terrace openings
  const a = -1.79 - W, b = 2.82 - W, posts = split(a, b, 4)
  wall(pink, [W, S], [E, S], SOF, SILL, [
    { s0: a, s1: b, h0: 8.08, h1: 9.95, bars: posts, rail: 9.05 }, { s0: a, s1: b, h0: 10.29, h1: 12.37, bars: posts, rail: 11.2 },
    { s0: -2.86 - W, s1: -2.27 - W, h0: 8.06, h1: 10.05, kind: 'win' },
  ])
  face(pink, [W, S], [-3.2, S], SILL, HEAD); face(pink, [-2.21, S], [-2.01, S], SILL, HEAD); face(pink, [W, S], [E, S], HEAD, CAP)
  // street front, west, to the ground: two slits and a window
  wall(pink, [W, N], [W, S], FOOT, CAP, [
    { s0: N - 4.42, s1: N - 4.24, h0: 11.35, h1: 12.42 }, { s0: N - 3.72, s1: N - 3.54, h0: 11.35, h1: 12.42 },
    { s0: N - 3.1, s1: N - 0.74, h0: 8.94, h1: 10.01, bars: [N - 1.92] }, { s0: N - 2.8, s1: N - 2.1, h0: 6.7, h1: 7.55 },
  ])
  // north: three bands and the tall slot of the stair; the wall reaches the ground only in front of the stair
  const SX = -1.6, nb = three(E - 2.82, E + 1.94, 4)
  wall(pink, [E, N], [SX, N], SOF, CAP, nb.map((o: Hole): Hole => ({ ...o, s1: E - SX - 0.06, bars: split(E - 2.82, E - SX, 4) })))
  wall(pink, [SX, N], [W, N], FOOT, CAP, [[5.7, 10.25], [10.5, 12.58], [12.83, 14.94]].map(([h0, h1]: number[]): Hole => ({ s0: 2.98 + SX, s1: 3.17 + SX, h0, h1 })))
  under(pink, W, E, S, N, SOF)

  // ---- roof terrace ---------------------------------------------------------
  const Wi = W + T, Ei = E - T, Si = S + T, Ni = N - T
  top(steel, Wi, Ei, Si, NB, DECK)
  // parapets, their dark sills, inner faces
  top(steel, STRIP, E, S, Si, SILL); top(steel, Ei, E, Si, O, SILL); top(steel, W + 0.22, STRIP, S, Si, SILL)
  face(pink, [Ei, Si], [Wi, Si], DECK, SILL); face(pink, [Ei, NB], [Ei, Si], DECK, SILL)
  if (detail) { box(steel, -2.01, E + 0.05, S - 0.05, S, SILL - 0.05, SILL, { n: null }); box(steel, E, E + 0.05, S, O, SILL - 0.05, SILL, { w: null, s: null }); box(steel, -3.2, -2.21, S - 0.05, S, SILL - 0.05, SILL, { n: null }) }
  // reveals of the openings
  face(pink, [-3.2, S], [-3.2, Si], SILL, HEAD)
  face(pink, [-3.2, Si], [Wi, Si], SILL, HEAD)
  face(pink, [-2.21, Si], [-2.21, S], SILL, HEAD); face(pink, [-2.01, S], [-2.01, Si], SILL, HEAD); face(pink, [-2.01, Si], [-2.21, Si], SILL, HEAD)
  face(pink, [Ei, O], [E, O], SILL, HEAD)
  // the beam round the open corner
  under(pink, W, E, S, Si, HEAD); under(pink, Ei, E, Si, O, HEAD)
  face(pink, [Ei, Si], [STRIP, Si], HEAD, CAP); face(pink, [Ei, NB], [Ei, Si], HEAD, CAP)
  // wall of the top storey behind the terrace, and the covered strip along the street
  face(pink, [STRIP, NB], [Ei, NB], DECK, CAP); face(frame, [Wi, NB], [STRIP, NB], DECK, HEAD)
  face(red, [Wi, Si], [Wi, NB], DECK, HEAD)
  under(pink, Wi, STRIP, Si, NB, HEAD)
  face(pink, [STRIP, Si], [STRIP, NB], DECK, CAP); face(pink, [STRIP - 0.16, NB], [STRIP - 0.16, Si], DECK, HEAD)
  face(pink, [STRIP - 0.16, Si], [STRIP, Si], DECK, HEAD)
  // ---- roofs and copings
  const o = detail ? 0.05 : 0
  /** A flat dark coping over a wall top; ends butt against the next one. */
  const cap = (x0: number, x1: number, n0: number, n1: number) => box(steel, x0, x1, n0, n1, CAP, TOP, {})
  const caps: [number, number, number, number][] = [
    [W - o, W + T, S - o, N + o], [E - T, E + o, S - o, N + o], [W + T, E - T, S - o, S + T], [W + T, E - T, N - T, N + o],
    [W + T, E - T, NB, NB + T], [STRIP - T, STRIP, S + T, NB],
  ]
  for (const c of caps) cap(...c)
  top(steel, Wi, Ei, NB + T, Ni, ROOF); top(steel, Wi, STRIP - T, Si, NB, ROOF)
  const inner = (x0: number, x1: number, n0: number, n1: number) => { face(steel, [x1, n0], [x0, n0], ROOF, CAP); face(steel, [x0, n0], [x0, n1], ROOF, CAP); face(steel, [x0, n1], [x1, n1], ROOF, CAP); face(steel, [x1, n1], [x1, n0], ROOF, CAP) }
  inner(Wi, Ei, NB + T, Ni); inner(Wi, STRIP - T, Si, NB)
  // chimney drum with its two flues, ladder to the roof, corner post, rails
  post(steel, 1.0, -2.1, 0.34, DECK, 15.1, detail ? 16 : 10)
  for (const [x, n, h] of [[0.9, -2.22, 15.75], [1.12, -1.95, 15.7]] as [number, number, number][]) post(frame, x, n, detail ? 0.1 : 0.13, 15.1, h, detail ? 10 : 6)
  box(steel, E - 0.13, E - 0.04, S + 0.04, S + 0.13, SILL, HEAD, { t: null, b: null })
  if (detail) {
    post(steel, 0.9, -2.22, 0.17, 15.75, 15.8, 10); top(steel, 0.8, 1.0, -2.32, -2.12, 15.8)
    under(steel, 0.75, 1.05, -2.37, -2.07, 15.75)
    for (const h of [13.72, 13.92]) {
      bar(steel, [E - 0.12, O], [E - 0.12, S + 0.1], h, h, 0.022); bar(steel, [E - 0.1, S + 0.12], [-2.01, S + 0.12], h, h, 0.022); bar(steel, [-2.21, S + 0.12], [-3.2, S + 0.12], h, h, 0.022)
    }
    for (const n of [-1.9, -3.7]) box(steel, E - 0.14, E - 0.1, n - 0.02, n + 0.02, SILL, 13.9, { t: null, b: null })
    for (const x of [1.3, -0.4]) box(steel, x - 0.02, x + 0.02, S + 0.1, S + 0.14, SILL, 13.9, { t: null, b: null })
    for (const x of [1.0, 1.4]) box(steel, x - 0.02, x + 0.02, NB - 0.2, NB - 0.16, DECK, TOP + 0.75, { b: null })
    for (let h = DECK + 0.3; h < TOP + 0.7; h += 0.3) box(steel, 1.02, 1.38, NB - 0.195, NB - 0.165, h, h + 0.03, { e: null, w: null })
    for (const x of [1.0, 1.4]) box(steel, x - 0.02, x + 0.02, NB - 0.17, NB, 14.6, 14.64, { n: null })
  }

  // ---- balcony at the studio's west corner --------------------------------------
  const BX = -2.21, BS = S - 1.0
  box(pink, W, BX, BS + 0.14, S, 7.8, 8.0, { n: null, s: null })
  box(pink, W, BX, BS, BS + 0.14, 7.8, 9.05, { })
  for (const x of [W + 0.05, BX - 0.05]) for (const h of detail ? [8.22, 8.44, 8.66, 8.88] : [8.75]) bar(steel, [x, S], [x, BS + 0.14], h, h, detail ? 0.022 : 0.04)

  // ---- the open ground floor --------------------------------------------------------
  const st: P2[] = [[-2.13, -5.42], [3.05, -5.42], [3.05, -2.72], [3.05, 0.06], [3.05, 2.76], [3.05, 5.44]]
  for (const [x, n] of st) post(steel, x, n, 0.14, FOOT, SOF, detail ? 14 : 8, false)
  // street wall seen from under the house: red
  face(red, [W + 0.3, S], [W + 0.3, -4.3], FOOT, SOF); face(pink, [W, S], [W + 0.3, S], FOOT, SOF)
  // red room with a rounded corner, then the blue wall
  const c0 = W + 0.3, r = 0.75
  wall(red, [c0, -4.3], [1.95 - r, -4.3], FOOT, SOF, [{ s0: 0.2, s1: 0.95, h0: 5.25, h1: 7.55, kind: 'door' }, { s0: 1.05, s1: 3.25, h0: 6.4, h1: 7.6, kind: 'grille', bars: split(1.05, 3.25, 7) }])
  bend(red, 1.95 - r, -4.3 + r, r, -Math.PI / 2, 0, FOOT, SOF)
  const bn = -4.3 + r
  wall(blue, [1.95, bn], [1.95, 1.9], FOOT, SOF, [{ s0: -1.65 - bn, s1: -1.23 - bn, h0: 6.3, h1: 7.0, kind: 'door' }, { s0: -0.83 - bn, s1: 1.55 - bn, h0: 6.35, h1: 7.35, kind: 'grille', bars: split(-0.83 - bn, 1.55 - bn, 8) }])
  face(pink, [1.95, 1.9], [SX, 1.9], FOOT, SOF); face(pink, [SX, 1.9], [SX, N], FOOT, SOF)

  return writeGlb('stuttgart-haus-citrohan', [
    { part: pink, material: finish('citrohan-pink', 0xecd9d1) },
    { part: glass, material: PALETTE.window },
    { part: steel, material: finish('citrohan-steel', 0x7f888e) },
    { part: frame, material: finish('citrohan-frame', 0x6d5048) },
    { part: red, material: finish('citrohan-red', 0x96503b) },
    { part: blue, material: finish('citrohan-blue', 0x93b5c8) },
  ])
}

if (import.meta.main) for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-haus-citrohan${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
