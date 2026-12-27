/**
 * Haus Le Corbusier, the double house Rathenaustrasse 1-3 in the
 * Weissenhofsiedlung, Stuttgart (Le Corbusier and Pierre Jeanneret, 1927;
 * UNESCO World Heritage; the southern half is the Weissenhofmuseum).
 *
 *   bun generators/stuttgart-haus-le-corbusier.ts
 *     -> models/stuttgart-haus-le-corbusier.glb and .detail.glb
 * Also exports the wall, window and rail kit used by stuttgart-haus-citrohan.ts.
 *
 * Frame: anchor 9.1776813, 48.7998857 (centroid of OSM way/28005515), bearing
 * 8.2, x east (toward Rathenaustrasse), n north. Heights `h` are metres above
 * 327.72 m a.s.l.; LIFT turns them into y. The map stands y = 0 at h 2.10,
 * 0.3 m under its lowest ground at the retaining wall. The rear yard is at h 5.8,
 * the entrance terrace at h 4.97, the street corner at h 2.0.
 *
 * Sources
 * - OSM (ODbL): way/28005515, outline.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 *   (surface 2016, updated 2023): roof levels, ground, plan of the roof garden.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Stuttgart Rathenaustrasse1-3 017 0792.jpg", "0837", "0852", "0901", "0949", Ludvig14, CC BY-SA 4.0
 *   "20170820 Stuttgart - Rathenaustrasse 1, 3 - quer.jpg", Zinnmann, CC BY-SA 3.0 de
 *   "Weissenhof Corbusier 05.jpg", "06.jpg", Andreas Praefcke, CC BY 3.0 (south-west, rear)
 *   "Weissenhof Roof.jpg", "Weissenhof Roof Planters.jpg", Runner1928, CC BY-SA 3.0
 *   "Weissenhofsiedlung 10.jpg", BohunkaNika, CC BY-SA 4.0 (north end)
 *   "Stuttgart - Weissenhofsiedlung Weissenhofmuseum im Haus Le Corbusier (8).jpg", "(9).jpg", Fred Romero, CC BY 2.0
 *
 * Measured: the upper floor is 5.95 m deep and stands 0.9 m out over the OSM
 * outline, which follows the stilts. The cameras of seven photos were solved
 * against the outline length and the DOM1 roof level; window, soffit, parapet,
 * stilt and wall positions come from those (about 0.1 m, 0.2 m at the north end).
 * Inferred: the rear of the northern house repeats the southern one's (same
 * plan, no photo found); planting beds of the northern garden; the depth of the
 * cores under the house; step counts. The terrace is drawn 0.1 m high so that
 * the map's terrain stays under it.
 * Plain because no photo shows them: the north end wall, the north and west
 * walls of the stair volumes, the yard wall north of each stair volume.
 * One grey-brown serves for frames, doors, roofs, paving and the brown wall of
 * the roof garden; the pale grey core, garden stair and canopy roof are drawn
 * white, and the light paving comes out too dark, to stay at six materials.
 * The door at the north end is inferred from the steps a photo shows there.
 * Left out: the museum lettering, garden walls, gate and fences along the
 * street, garages, shrubs, paving joints.
 * Night: no evidence photo shows floodlighting; only windows glow.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type P2 = [number, number]
export type Hole = { s0: number; s1: number; h0: number; h1: number; kind?: 'win' | 'grille' | 'door'; bars?: number[]; rail?: number }
type Side = 'n' | 's' | 'e' | 'w' | 't' | 'b'

/** Shared by the two Weissenhof houses: axis-aligned walls, boxes, windows and rails. Heights are lifted by `lift`. */
export function houseKit(detail: boolean, lift: number, glass: Part, frame: Part) {
  const P = (x: number, n: number, h: number): V3 => [x, n, h + lift]
  const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  /** An upright face from a to b, seen from the right of the walk. */
  const face = (p: Part, a: P2, b: P2, h0: number, h1: number) => {
    if (h1 - h0 > 1e-4 && dist(a, b) > 1e-4) p.quad(P(a[0], a[1], h0), P(b[0], b[1], h0), P(b[0], b[1], h1), P(a[0], a[1], h1))
  }
  const top = (p: Part, x0: number, x1: number, n0: number, n1: number, h: number) => p.quad(P(x0, n0, h), P(x1, n0, h), P(x1, n1, h), P(x0, n1, h))
  const under = (p: Part, x0: number, x1: number, n0: number, n1: number, h: number) => p.quad(P(x0, n1, h), P(x1, n1, h), P(x1, n0, h), P(x0, n0, h))
  /** A box; `o` gives a side another part, or null to leave it out. */
  const box = (p: Part, x0: number, x1: number, n0: number, n1: number, h0: number, h1: number, o: Partial<Record<Side, Part | null>> = {}) => {
    const q = (k: Side): Part | null => (k in o ? o[k]! : p)
    const s = q('s'), n = q('n'), e = q('e'), w = q('w'), t = q('t'), b = q('b')
    if (s) face(s, [x0, n0], [x1, n0], h0, h1)
    if (e) face(e, [x1, n0], [x1, n1], h0, h1)
    if (n) face(n, [x1, n1], [x0, n1], h0, h1)
    if (w) face(w, [x0, n1], [x0, n0], h0, h1)
    if (t) top(t, x0, x1, n0, n1, h1)
    if (b) under(b, x0, x1, n0, n1, h0)
  }
  /** A box on a wall run a-b: s0..s1 along it, d0..d1 out from it. The back stays open against the wall. */
  const block = (p: Part, a: P2, b: P2, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, back = false) => {
    const l = dist(a, b), t: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    const c = (s: number, d: number): P2 => [a[0] + t[0] * s + t[1] * d, a[1] + t[1] * s - t[0] * d]
    const k = [c(s0, d1), c(s1, d1), c(s1, d0), c(s0, d0)]
    face(p, k[0], k[1], h0, h1); face(p, k[1], k[2], h0, h1); face(p, k[3], k[0], h0, h1)
    if (back) face(p, k[2], k[3], h0, h1)
    p.quad(P(...k[0], h1), P(...k[1], h1), P(...k[2], h1), P(...k[3], h1))
    p.quad(P(...k[3], h0), P(...k[2], h0), P(...k[1], h0), P(...k[0], h0))
  }
  /** A wall run with its windows: cut in and framed (detail), or flat panels on it (low). Holes are in metres from a. */
  const wall = (p: Part, a: P2, b: P2, h0: number, h1: number, holes: Hole[] = []) => {
    const l = dist(a, b), t: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    const c = (s: number, d = 0): P2 => [a[0] + t[0] * s + t[1] * d, a[1] + t[1] * s - t[0] * d]
    if (!detail) {
      face(p, a, b, h0, h1)
      for (const o of holes) {
        face(o.kind === 'door' ? frame : glass, c(o.s0, 0.06), c(o.s1, 0.06), o.h0, o.h1)
        // main posts only, as bold strokes
        if (o.kind !== 'grille') for (const f of o.bars ?? []) block(frame, a, b, f - 0.05, f + 0.05, 0, 0.12, o.h0, o.h1)
      }
      return
    }
    const hs = [...new Set([h0, h1, ...holes.flatMap((o: Hole) => [o.h0, o.h1])])].sort((x: number, y: number) => x - y)
    for (let i = 0; i < hs.length - 1; i++) {
      const row = holes.filter((o: Hole) => o.h0 <= hs[i] + 1e-6 && o.h1 >= hs[i + 1] - 1e-6).sort((x: Hole, y: Hole) => x.s0 - y.s0)
      let s = 0
      for (const o of row) { face(p, c(s), c(o.s0), hs[i], hs[i + 1]); s = o.s1 }
      face(p, c(s), b, hs[i], hs[i + 1])
    }
    for (const o of holes) {
      const D = 0.2, F = 0.1, kind = o.kind ?? 'win', { s0, s1 } = o
      face(p, c(s0), c(s0, -D), o.h0, o.h1); face(p, c(s1, -D), c(s1), o.h0, o.h1)
      p.quad(P(...c(s0), o.h0), P(...c(s1), o.h0), P(...c(s1, -D), o.h0), P(...c(s0, -D), o.h0))
      p.quad(P(...c(s0, -D), o.h1), P(...c(s1, -D), o.h1), P(...c(s1), o.h1), P(...c(s0), o.h1))
      face(kind === 'door' ? frame : glass, c(s0, -D), c(s1, -D), o.h0, o.h1)
      if (kind === 'door') { block(p, a, b, s0 + 0.1, s0 + 0.16, -D, -D + 0.08, (o.h0 + o.h1) / 2 - 0.15, (o.h0 + o.h1) / 2 + 0.05); continue }
      if (s1 - s0 < 0.3) continue // a slit: glass only
      const bar = (x0: number, x1: number, y0: number, y1: number, d = 0.1) => block(frame, a, b, x0, x1, -D, -D + d, y0, y1)
      const small = o.h1 - o.h0 < 0.5, w = small ? 0.05 : 0.07
      bar(s0, s1, o.h0, o.h0 + w); bar(s0, s1, o.h1 - w, o.h1)
      bar(s0, s0 + w, o.h0 + w, o.h1 - w); bar(s1 - w, s1, o.h0 + w, o.h1 - w)
      const xs = o.bars ?? [], bw = kind === 'grille' ? 0.03 : 0.06
      const cols = [s0 + w, ...xs.flatMap((x: number) => [x - bw, x + bw]), s1 - w]
      for (const x of xs) bar(x - bw, x + bw, o.h0 + w, o.h1 - w, F + 0.03)
      if (kind === 'win' && !o.rail) for (let i = 2; i < cols.length; i += 4) { // every other pane slides in its own sash
        const y0 = o.h0 + w, y1 = o.h1 - w, a0 = cols[i], a1 = cols[i + 1], q = 0.05
        if (small) break
        bar(a0, a1, y0, y0 + q, 0.07); bar(a0, a1, y1 - q, y1, 0.07); bar(a0, a0 + q, y0 + q, y1 - q, 0.07); bar(a1 - q, a1, y0 + q, y1 - q, 0.07)
      }
      if (o.rail) for (let i = 0; i < cols.length; i += 2) bar(cols[i], cols[i + 1], o.rail - 0.07, o.rail + 0.07)
      if (!small) block(frame, a, b, s0 - 0.04, s1 + 0.04, 0, 0.07, o.h0 - 0.06, o.h0) // metal sill
    }
  }
  /** A horizontal bar between two points at one or two heights. */
  const bar = (p: Part, a: P2, b: P2, ha: number, hb: number, r = 0.03) => {
    const l = dist(a, b), nx = (b[1] - a[1]) / l * r, nn = -(b[0] - a[0]) / l * r
    const A = (d: number, u: number): V3 => P(a[0] + nx * d, a[1] + nn * d, ha + u * r), B = (d: number, u: number): V3 => P(b[0] + nx * d, b[1] + nn * d, hb + u * r)
    p.quad(A(1, -1), B(1, -1), B(1, 1), A(1, 1)); p.quad(B(-1, -1), A(-1, -1), A(-1, 1), B(-1, 1))
    p.quad(A(1, 1), B(1, 1), B(-1, 1), A(-1, 1)); p.quad(A(-1, -1), B(-1, -1), B(1, -1), A(1, -1))
    p.quad(A(-1, -1), A(1, -1), A(1, 1), A(-1, 1)); p.quad(B(1, -1), B(-1, -1), B(-1, 1), B(1, 1))
  }
  /** An upright round post, `k` sides, smooth. */
  const post = (p: Part, x: number, n: number, r: number, h0: number, h1: number, k: number, cap = true) => {
    for (let i = 0; i < k; i++) {
      const u = (i / k) * Math.PI * 2, v = ((i + 1) / k) * Math.PI * 2, a: P2 = [x + Math.cos(u) * r, n + Math.sin(u) * r], b: P2 = [x + Math.cos(v) * r, n + Math.sin(v) * r]
      const na: V3 = [Math.cos(u), Math.sin(u), 0], nb: V3 = [Math.cos(v), Math.sin(v), 0]
      p.tri(P(...a, h0), P(...b, h0), P(...b, h1), undefined, undefined, undefined, [na, nb, nb])
      p.tri(P(...a, h0), P(...b, h1), P(...a, h1), undefined, undefined, undefined, [na, nb, na])
      if (cap) p.tri(P(x, n, h1), P(...a, h1), P(...b, h1))
    }
  }
  /** A quarter-round wall corner about (x, n), walked counter-clockwise from angle u0 to u1. */
  const bend = (p: Part, x: number, n: number, r: number, u0: number, u1: number, h0: number, h1: number) => {
    const k = detail ? 8 : 4
    for (let i = 0; i < k; i++) {
      const u = u0 + ((u1 - u0) * i) / k, v = u0 + ((u1 - u0) * (i + 1)) / k
      const a: P2 = [x + Math.cos(u) * r, n + Math.sin(u) * r], b: P2 = [x + Math.cos(v) * r, n + Math.sin(v) * r]
      const na: V3 = [Math.cos(u), Math.sin(u), 0], nb: V3 = [Math.cos(v), Math.sin(v), 0]
      p.tri(P(...a, h0), P(...b, h0), P(...b, h1), undefined, undefined, undefined, [na, nb, nb])
      p.tri(P(...a, h0), P(...b, h1), P(...a, h1), undefined, undefined, undefined, [na, nb, na])
    }
  }
  return { P, face, top, under, box, block, wall, bar, post, bend }
}

/** Evenly spaced glazing posts inside s0..s1. */
export const split = (s0: number, s1: number, n: number): number[] => Array.from({ length: n - 1 }, (_: unknown, i: number) => s0 + ((s1 - s0) * (i + 1)) / n)

const LIFT = -2.1, FOOT = 2.1

function build(detail: boolean) {
  const white = new Part(), glass = new Part(), blue = new Part(), red = new Part(), green = new Part(), grey = new Part()
  const { P, face, top, under, box, wall, bar, bend } = houseKit(detail, LIFT, glass, grey)
  const W = -1.62, WI = -1.3, E = 4.33, S = -12.69, N = 12.28
  const SOF = 7.98, DECK = 11.9, PAR = 12.77, WTOP = 13.72, OPEN = 14.06, TOP = 14.35, VTOP = 14.5
  const VW = -6.9, VE = 0.8, STEP = 2.34, HOUSE = 13.73 // the second house repeats the first this far north
  const VOL: P2[] = [[-7.29, -4.11], [6.44, 9.5]]

  // ---- the long box ------------------------------------------------------
  const strip = (a: number, b: number, k: number): Hole => ({ s0: a - S, s1: b - S, h0: 9.42, h1: 10.46, bars: split(a - S, b - S, k) })
  wall(white, [E, S], [E, N], SOF, PAR, [strip(-12.34, 1.18, 10), strip(1.5, 11.93, 8)])
  // south face in one plane: high wall at the west, parapet, high blade under the canopy
  wall(white, [W, S], [E, S], SOF, PAR, [{ s0: -0.23 - W, s1: 2.16 - W, h0: 9.42, h1: 10.46, bars: [0.965 - W] }])
  face(white, [E, N], [W, N], SOF, PAR)
  for (const [n0, n1, out] of [[S, S + 0.22, 's'], [N - 0.22, N, 'n']] as [number, number, Side][]) {
    const inn: Side = out === 's' ? 'n' : 's'
    // parapet: flat top between the west wall and the blade, mint inside
    top(white, WI, STEP, n0, n1, PAR)
    const y = out === 's' ? n1 : n0
    if (out === 's') face(green, [E - 0.62, y], [WI, y], DECK, PAR); else face(green, [WI, y], [E - 0.62, y], DECK, PAR)
    box(white, STEP, E, n0, n1, PAR, TOP, { [inn]: null, b: null })
    if (out === 's') face(green, [E, y], [STEP, y], PAR, OPEN); else face(green, [STEP, y], [E, y], PAR, OPEN)
    if (out === 's') face(green, [E - 0.25, y], [E - 0.62, y], 12.5, PAR); else face(green, [E - 0.62, y], [E - 0.25, y], 12.5, PAR)
  }
  // window parapet along the front, with the lower planter shelf behind it
  top(white, E - 0.25, E, S + 0.22, N - 0.22, PAR)
  face(white, [E - 0.25, N - 0.22], [E - 0.25, S + 0.22], 12.5, PAR)
  top(grey, E - 0.62, E - 0.25, S + 0.22, N - 0.22, 12.5)
  face(white, [E - 0.62, N - 0.22], [E - 0.62, S + 0.22], DECK, 12.5)
  if (detail) box(white, E, E + 0.05, S + 0.2, N - 0.2, PAR - 0.07, PAR, { w: null })
  // canopy slab: white edge, green underside
  box(white, STEP, E, S + 0.22, N - 0.22, OPEN, TOP, { b: green, t: null, n: null, s: null })
  { // its roof sits inside a low kerb
    const k = 0.16, h = TOP - 0.08, n0 = S + 0.22, n1 = N - 0.22
    if (detail) {
      top(white, STEP, STEP + k, n0, n1, TOP); top(white, E - k, E, n0, n1, TOP)
      face(white, [STEP + k, n0], [STEP + k, n1], h, TOP); face(white, [E - k, n1], [E - k, n0], h, TOP)
      face(white, [E - k, n0], [STEP + k, n0], h, TOP); face(white, [STEP + k, n1], [E - k, n1], h, TOP)
      top(white, STEP + k, E - k, n0, n1, h)
    } else top(white, STEP, E, n0, n1, TOP)
  }
  // soffit over the open ground floor
  under(white, WI, E, S, N, SOF)

  // ---- west wall and roof garden ---------------------------------------------
  /** Slits under the ceiling and the low studio windows, as one house's rear wall has them south of its stair. */
  const rear = (a: number, off: number): Hole[] => [[-9.74, -7.45], [-12.3, -10.03]].flatMap(([n0, n1]: number[]): Hole[] => {
    const s0 = a - (n1 + off), s1 = a - (n0 + off)
    return [{ s0, s1, h0: 10.12, h1: 10.4, bars: split(s0, s1, 2) }, { s0, s1, h0: 6.58, h1: 7.67, kind: 'grille', bars: split(s0, s1, 7) }]
  })
  for (const [n1, n0, holes] of [[N, 9.5, []], [6.44, -4.11, rear(6.44, HOUSE)], [-7.29, S, rear(-7.29, 0)]] as [number, number, Hole[]][]) {
    wall(white, [W, n1], [W, n0], FOOT, WTOP - 0.1, holes)
    face(grey, [WI, n0 === S ? S + 0.22 : n0], [WI, n1 === N ? N - 0.22 : n1], DECK, WTOP - 0.1)
    // coping, a little proud
    const o = detail ? 0.05 : 0
    box(n0 === -4.11 ? grey : white, W - o, WI + o, n0, n1, WTOP - 0.1, WTOP, { b: detail ? white : null, n: n1 === N ? white : null, s: n0 === S ? white : null })
  }
  face(white, [W, S], [WI, S], PAR, WTOP - 0.1); face(white, [WI, N], [W, N], PAR, WTOP - 0.1)
  face(white, [WI, S], [WI, S + 0.22], PAR, WTOP - 0.1); face(white, [WI, N - 0.22], [WI, N], PAR, WTOP - 0.1)
  // paving
  const I0 = S + 0.22, I1 = N - 0.22, IE = E - 0.62
  top(grey, WI, IE, I0, -7.29, DECK); top(grey, VE, IE, -7.29, -4.11, DECK); top(grey, WI, IE, -4.11, 6.44, DECK)
  top(grey, VE, IE, 6.44, 9.5, DECK); top(grey, WI, IE, 9.5, I1, DECK)
  // wall between the two roof gardens
  box(blue, WI, 1.9, 1.02, 1.24, DECK, WTOP - 0.1, { b: null, w: null, t: null })
  box(grey, WI + (detail ? 0.05 : 0), detail ? 1.95 : 1.9, detail ? 0.97 : 1.02, detail ? 1.29 : 1.24, WTOP - 0.1, WTOP, { b: detail ? grey : null, w: null })
  // posts of the canopy, beams back to the stair volumes
  const posts = [-9.8, -7.05, -4.35, -1.7, 1.13, 3.92, 6.57, 9.26]
  for (const n of posts) box(blue, 3.37, 3.59, n - 0.11, n + 0.11, DECK, OPEN, { t: null, b: null })
  for (const [n0, n1] of VOL) for (const n of [n0, n1 - 0.24]) box(white, VE, STEP, n, n + 0.24, 13.92, 14.28, { w: null })
  // planting beds
  const bed = (x0: number, x1: number, n0: number, n1: number, w = false) => {
    const t = 0.08, h = DECK + 0.42
    box(white, x0, x1, n0, n1, DECK, h, { b: null, t: null, w: w ? null : white })
    if (detail) {
      const y0 = w ? x0 : x0 + t
      top(white, y0, x1, n0, n0 + t, h); top(white, y0, x1, n1 - t, n1, h); top(white, x1 - t, x1, n0 + t, n1 - t, h); if (!w) top(white, x0, x0 + t, n0, n1, h)
      box(green, y0, x1 - t, n0 + t, n1 - t, h - 0.02, h + 0.16, { b: null, w: w ? null : green })
    } else top(green, x0, x1, n0, n1, h)
  }
  /** A bed with a half-round west end. */
  const round = (x0: number, x1: number, n0: number, n1: number) => {
    const r = (n1 - n0) / 2, c = (n0 + n1) / 2, x = x0 + r, h = DECK + 0.42
    face(white, [x, n0], [x1, n0], DECK, h); face(white, [x1, n0], [x1, n1], DECK, h); face(white, [x1, n1], [x, n1], DECK, h)
    bend(white, x, c, r, Math.PI / 2, Math.PI, DECK, h); bend(white, x, c, r, Math.PI, Math.PI * 1.5, DECK, h)
    top(green, x, x1, n0, n1, h)
    const m = detail ? 16 : 8
    for (let i = 0; i < m; i++) { const u = Math.PI / 2 + (Math.PI * i) / m, v = Math.PI / 2 + (Math.PI * (i + 1)) / m; green.tri(P(x, c, h), P(x + Math.cos(u) * r, c + Math.sin(u) * r, h), P(x + Math.cos(v) * r, c + Math.sin(v) * r, h)) }
  }
  bed(WI, -0.45, -12.2, -7.8, true); bed(0.5, 2.0, -12.0, -11.1); round(-0.1, 2.0, -10.7, -9.3); bed(0.5, 2.0, -8.9, -7.7)
  bed(0.1, 2.0, 3.6, 4.5); round(-0.3, 2.0, 4.8, 6.1); bed(WI, -0.45, 9.8, 11.9, true); bed(0.6, 2.0, 9.9, 11.6)

  // ---- stair volumes at the back --------------------------------------------------
  VOL.forEach(([n0, n1]: P2) => {
    const s = (x: number) => x - VW, a = s(-6.58), b = s(-1.76), d = s(-2.58)
    const holes: Hole[] = [
      { s0: a, s1: b, h0: 12.7, h1: 13.76, bars: split(a, b, 4) }, { s0: a, s1: b, h0: 9.32, h1: 10.4, bars: split(a, b, 4) },
      { s0: a, s1: d, h0: 6.55, h1: 7.67, kind: 'grille', bars: split(a, d, 11) }, { s0: d + 0.06, s1: b, h0: 5.6, h1: 7.67, kind: 'door' },
    ]
    const cut = VTOP - 0.09
    wall(green, [VW, n0], [W, n0], FOOT, cut, holes)
    face(green, [W, n0], [VE, n0], DECK, cut); face(green, [VE, n1], [W, n1], DECK, cut); face(green, [W, n1], [VW, n1], FOOT, cut)
    face(white, [VW, n1], [VW, n0], FOOT, cut); face(blue, [VE, n0], [VE, n1], DECK, cut)
    const o = detail ? 0.05 : 0, r = 0.18, h = VTOP - 0.12
    if (detail) {
      box(grey, VW - o, VE + o, n0 - o, n1 + o, cut, VTOP, { t: null, b: null })
      under(grey, VW - o, VE + o, n0 - o, n0, cut); under(grey, VW - o, VE + o, n1, n1 + o, cut); under(grey, VW - o, VW, n0, n1, cut); under(grey, VE, VE + o, n0, n1, cut)
      top(grey, VW - o, VE + o, n0 - o, n0 + r, VTOP); top(grey, VW - o, VE + o, n1 - r, n1 + o, VTOP); top(grey, VW - o, VW + r, n0 + r, n1 - r, VTOP); top(grey, VE - r, VE + o, n0 + r, n1 - r, VTOP)
      face(grey, [VE - r, n0 + r], [VW + r, n0 + r], h, VTOP); face(grey, [VW + r, n1 - r], [VE - r, n1 - r], h, VTOP); face(grey, [VW + r, n0 + r], [VW + r, n1 - r], h, VTOP); face(grey, [VE - r, n1 - r], [VE - r, n0 + r], h, VTOP)
      top(grey, VW + r, VE - r, n0 + r, n1 - r, h)
    } else box(grey, VW, VE, n0, n1, cut, VTOP, { b: null })
  })

  if (detail) box(grey, -4.3, -4.24, -5.7, -5.64, VTOP - 0.12, VTOP + 1.4, { b: null }) // aerial
  // ---- the open ground floor ----------------------------------------------------------
  const FLOOR = 4.97, WE = 3.5, DOOR = 5.75
  // west wall seen from under the house: red
  face(red, [WI, S], [WI, -6.95], FLOOR, SOF); face(white, [W, S], [WI, S], FLOOR, SOF)
  face(red, [WI, 9.4], [WI, N], FOOT, SOF); face(white, [WI, N], [W, N], FOOT, SOF)
  if (detail) { bend(red, WI, S + 0.5, 0.22, -Math.PI / 2, Math.PI / 2, FLOOR, SOF) } // the rounded pier at its end
  // pale core of the southern house, its corner rounded
  wall(white, [WI, -6.95], [0.6, -6.95], FLOOR, SOF, [{ s0: 0.2, s1: 1.05, h0: DOOR, h1: 7.75, kind: 'door' }])
  bend(white, 0.6, -6.15, 0.8, -Math.PI / 2, 0, FLOOR, SOF)
  wall(white, [1.4, -6.15], [1.4, 0.9], FLOOR, SOF, [{ s0: 6.17, s1: 7.0, h0: DOOR, h1: 7.7, kind: 'door' }])
  // and of the northern one, on the slope
  wall(white, [1.4, 1.16], [1.4, 8.6], FOOT, SOF, [{ s0: 0.55, s1: 1.45, h0: DOOR, h1: 7.75, kind: 'door' }])
  bend(white, 0.6, 8.6, 0.8, 0, Math.PI / 2, FOOT, SOF)
  wall(white, [0.6, 9.4], [WI, 9.4], FOOT, SOF, [{ s0: 0.9, s1: 1.75, h0: DOOR, h1: 7.75, kind: 'door' }])
  // red wall between the two entrances
  box(red, 1.4, 3.56, 0.9, 1.16, FOOT, SOF, { t: null, b: null, w: null })
  // entrance terrace on its white retaining wall
  top(grey, WI, WE - 0.3, S + 0.3, -6.95, FLOOR); top(grey, 0.6, WE - 0.3, -6.95, -6.15, FLOOR); top(grey, 1.4, WE - 0.3, -6.15, -0.9, FLOOR); top(grey, 3.1, WE - 0.3, -0.9, 0.9, FLOOR)
  face(white, [W, S], [WE, S], FOOT, FLOOR); face(white, [WE, S], [WE, 0.9], FOOT, FLOOR)
  top(white, WI, WE, S, S + 0.3, FLOOR); top(white, WE - 0.3, WE, S + 0.3, 0.9, FLOOR)
  // steps up to the two doors
  const steps = 5, rise = (DOOR - FLOOR) / steps
  for (let i = 0; i < steps; i++) { // each tread only as deep as it shows
    const h1 = FLOOR + rise * (i + 1), h0 = FLOOR, t = 0.28, near = 0.3 + t * (steps - i), far = i === steps - 1 ? 0 : near - t
    face(white, [WI, -6.95 - near], [-0.1, -6.95 - near], h1 - rise, h1); face(white, [-0.1, -6.95 - near], [-0.1, -6.95 - far], h0, h1); top(white, WI, -0.1, -6.95 - near, -6.95 - far, h1)
    face(white, [1.4 + near, -0.9], [1.4 + near, 0.9], h1 - rise, h1); face(white, [1.4 + far, -0.9], [1.4 + near, -0.9], h0, h1); top(white, 1.4 + far, 1.4 + near, -0.9, 0.9, h1)
  }
  for (let i = 0; i < 3; i++) { // and at the north end, against the red wall
    const near = 0.3 + 0.28 * (3 - i), far = i === 2 ? 0 : near - 0.28, h1 = DOOR - 0.18 * (2 - i), h0 = i ? h1 - 0.18 : FOOT
    face(white, [-0.1, 9.4 + near], [WI, 9.4 + near], h0, h1); face(white, [-0.1, 9.4 + far], [-0.1, 9.4 + near], FOOT, h1); top(white, WI, -0.1, 9.4 + far, 9.4 + near, h1)
  }
  // garden stair along the wall, from the gate up to the terrace
  const K = detail ? 14 : 7, sn0 = -5.7, sn1 = -0.75, sh0 = 2.45
  for (let i = 0; i < K; i++) {
    const n = sn0 + ((sn1 - sn0) * i) / K, m = sn0 + ((sn1 - sn0) * (i + 1)) / K, h1 = sh0 + ((FLOOR - sh0) * (i + 1)) / K - 0.02
    const hp = i ? sh0 + ((FLOOR - sh0) * i) / K - 0.02 : FOOT
    face(white, [WE, n], [WE + 1.1, n], hp, h1); face(white, [WE + 1.1, n], [WE + 1.1, m], FOOT, h1); top(white, WE, WE + 1.1, n, m, h1)
  }
  box(white, WE, WE + 1.1, sn1, 0.6, FOOT, FLOOR - 0.02, { b: null, w: null, s: null })
  if (detail) for (const n of [-10.9, -8.2, -5.5, -2.8]) box(grey, 2.42, 2.62, n - 0.1, n + 0.1, SOF - 0.07, SOF, { t: null }) // downlights
  // steel stilts: two channels with a gap, tied by plates
  const st = [-12.45, -9.74, -7.03, -4.34, -1.7, 3.92, 6.57, 9.26, 11.94], X = 3.36
  st.forEach((n: number, i: number) => {
    const h0 = i < 5 ? FLOOR : FOOT
    if (!detail) { box(blue, X - 0.13, X + 0.13, n - 0.11, n + 0.11, h0, SOF, { t: null, b: null }); return }
    for (const s of [-1, 1]) {
      const a = Math.min(s * 0.04, s * 0.14), b = Math.max(s * 0.04, s * 0.14)
      box(blue, X + a, X + b, n - 0.1, n + 0.1, h0, SOF, { t: null, b: null })
    }
    box(blue, X - 0.04, X + 0.04, n - 0.04, n + 0.04, h0, SOF, { t: null, b: null, e: null, w: null })
    for (const h of [5.95, 7.1]) box(blue, X - 0.09, X + 0.09, n - 0.135, n + 0.135, h, h + 0.24, {})
  })
  if (detail) {
    // wire fence between the stilts: top and bottom rail, thin uprights, along the front and round the south end
    const fence = (a: P2, b: P2, k: number) => {
      bar(grey, a, b, 5.88, 5.88, 0.03); bar(grey, a, b, 5.02, 5.02, 0.025)
      for (let i = 1; i < k; i++) { const x = a[0] + ((b[0] - a[0]) * i) / k, n = a[1] + ((b[1] - a[1]) * i) / k; box(grey, x - 0.014, x + 0.014, n - 0.014, n + 0.014, 5.04, 5.86, { t: null, b: null }) }
    }
    for (let i = 0; i < 4; i++) fence([X, st[i] + 0.1], [X, st[i + 1] - 0.1], 9)
    fence([WI, S + 0.24], [X - 0.14, S + 0.24], 14)
    // handrail of the garden stair, on the wall
    bar(grey, [WE + 0.1, sn0 + 0.2], [WE + 0.1, sn1 - 0.3], sh0 + 0.95, FLOOR + 0.85, 0.03)
    for (const f of [0.02, 0.5, 0.98]) { const n = sn0 + 0.2 + (sn1 - sn0 - 0.5) * f, h = sh0 + 0.95 + (FLOOR - 0.1 - sh0) * f; box(grey, WE - 0.01, WE + 0.12, n - 0.02, n + 0.02, h - 0.13, h - 0.02, { w: null }) }
  }
  // screen board between the two flats' windows
  box(white, E, E + 0.85, 1.28, 1.4, 9.35, 10.5, { w: null })

  return writeGlb('stuttgart-haus-le-corbusier', [
    { part: white, material: finish('corbusier-white', 0xefece4) },
    { part: glass, material: PALETTE.window },
    { part: blue, material: finish('corbusier-blue', 0x4f72a0) },
    { part: red, material: finish('corbusier-red', 0x9c4f3f) },
    { part: green, material: finish('corbusier-green', 0xd0ddc3) },
    { part: grey, material: finish('corbusier-grey', 0x81756c) },
  ])
}

if (import.meta.main) for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-haus-le-corbusier${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
