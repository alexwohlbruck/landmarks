/**
 * Deutsches Fußballmuseum, Dortmund (opened 2015): a long white
 * box of perforated aluminium on a glazed ground floor, opposite the station.
 * The east front leans out over the square with a big window and a display;
 * the west third of the roof slopes down. Low and detail models.
 *
 * Frame while drawing: x along the building (east-north-east), y towards the
 * station, z up, metres; bearing 347.1. Origin 7.45792 E 51.51623 N. Heights
 * are given above sea level and lowered by DATUM (80.7 m).
 *
 * One building, OSM way/320198903 with parts way/699483237, 699483244 and
 * 699483245. The house to the south, way/55482851, stands apart.
 *
 * Sources
 *  - OpenStreetMap, ODbL: the ways above.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos:
 *  - FussballmuseumOstDortmund.jpg — Kassandro, CC BY-SA 4.0, 2017
 *    https://commons.wikimedia.org/wiki/File:FussballmuseumOstDortmund.jpg
 *  - DFB Museum Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015
 *    https://commons.wikimedia.org/wiki/File:DFB_Museum_Dortmund.jpg
 *  - Deutsches Fußballmuseum.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015
 *    https://commons.wikimedia.org/wiki/File:Deutsches_Fu%C3%9Fballmuseum.jpg
 *  - Bauarbeiten DFB Museum.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015
 *    https://commons.wikimedia.org/wiki/File:Bauarbeiten_DFB_Museum.jpg
 *  - Architektur DFB Museum Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015
 *    https://commons.wikimedia.org/wiki/File:Architektur_DFB_Museum_Dortmund.jpg
 *  - Fassade DFB Museum.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015
 *    https://commons.wikimedia.org/wiki/File:Fassade_DFB_Museum.jpg
 *  - Dortmund. German Football Museum Deutsches Fußballmuseum.jpg — MOs810, CC BY 4.0, 2025
 *    https://commons.wikimedia.org/wiki/File:Dortmund._German_Football_Museum_Deutsches_Fu%C3%9Fballmuseum.jpg
 *  - German Football Museum.jpg — Rasulnrasul, CC BY-SA 4.0, 2015
 *    https://commons.wikimedia.org/wiki/File:German_Football_Museum.jpg
 *  - Dortmund Fußballmuseum.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Fu%C3%9Fballmuseum.jpg
 *  - Deutsches Fußballmuseum Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015
 *    https://commons.wikimedia.org/wiki/File:Deutsches_Fu%C3%9Fballmuseum_Dortmund.jpg
 *
 * Measured
 *  - Plan of the roof, its rim at 101.3 m above sea level, deck at 100.8 m, the
 *    fall to 93.4 m at the west end from x = -21 (surface model); solar panels,
 *    roof hatches, gutter and plant pit (orthophoto).
 *  - By fitting four cameras to photos at once (residuals up to 4 px of 1280):
 *    lower edge of the shell at 85.4 m, climbing to 92 m under the east front;
 *    lean of the east front (2.6 m) and west end (1.2 m); window, display, frame;
 *    ground-floor glass; the openings; ball and name on the north wall; the paths
 *    of the pale streaks in the perforation.
 * Counted in photos: 10 panes in the big window, 11 posts in the glass below.
 * Coarser than built: the shell has rectangular holes on a grid of about 0.51
 *    by 0.35 m, some 14,000 of them, larger and smaller so that pale streaks
 *    run across it. The model keeps the streaks but draws one opening per 0.85 by
 *    0.70 m (detail) or 1.70 by 1.05 m (low). Panel joints, in
 *    detail only, every 2.55 by 1.4 m (3.05 m on the west end), read from photos.
 * Estimated: depth of the window reveal and of the plant pit, the solar panels'
 *    height, glass set 0.45 m back under the long walls, post pitch along the middle
 *    of the south side, colour split of the ball's patches, place of the small
 *    white name on the south glass to about a metre.
 * Not seen in any photo: the ground floor on the north side (trees), taken as a
 *    mirror image of the south side, and the north half of the west end.
 * Left out: the display's changing pictures (it is plain dark), sponsors' signs, a
 *    faint coloured picture on the north wall in the 2015 photos, the steps, terrace, railings and white slabs
 *    on the square, which stand apart from the building.
 *
 * Night: all glass shares the map's window material and glows. On the 2015 night
 *    photo (German Football Museum.jpg) the ground floor and the display are
 *    bright and the big window is mostly dark; the display is left dark here
 *    because its pictures change.
 * Ground: the real floor lies at about 82.0 m on a terrace. The map's terrain
 *    smooths that terrace away towards the east, so the glass there runs down
 *    up to 1.3 m further than in reality.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { bar, block, box, face, poly, type Face, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

// ===== Heights: metres above sea level, turned into model heights ===========
const DATUM = 80.7
const Z = (asl: number) => asl - DATUM
const ROOF = Z(101.3), LOW = Z(93.4) // top edge of the shell; its west end
const EAVE = Z(85.4) // lower edge of the shell on three sides
const LIFT = Z(92.0) // the same edge under the east front, after its rise
const DECK = Z(100.8) // flat roof behind the rim
const TRANSOM = Z(86.05)

// ===== Plan ================================================================
const S = -13.2, N = 13 // long walls, upright
const XE = 43.5, SKEW = 1.2 / (N - S), LEAN = 2.6 / (ROOF - LIFT) // east front: skew in plan, leans outwards going up
const XW = -44.4, WLEAN = 1.2 / (LOW - EAVE)
const RIDGE = -21.3 // west of it the roof slopes
const RISE = 23 // where the lower edge starts to climb
const GX0 = -43.95, GX1 = 42, GS = S + 0.45, GN = N - 0.45 // ground-floor glass

const inside = (p: XY, q: XY[], m: number) => q.every((a: XY, i: number) => { // q counter-clockwise and convex
  const b = q[(i + 1) % q.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l >= m
})
const east = (y: number, z: number, d = 0): V3 => {
  const l = Math.hypot(1, SKEW, LEAN)
  return [XE + (z - LIFT) * LEAN + (y - S) * SKEW + d / l, y - (d * SKEW) / l, z - (d * LEAN) / l]
}
const west = (y: number, z: number, d = 0): V3 => { const l = Math.hypot(1, WLEAN); return [XW - (z - EAVE) * WLEAN - d / l, y, z - (d * WLEAN) / l] }
const NE: V3 = [1, -SKEW, -LEAN], NW: V3 = [-1, 0, -WLEAN]

export function build(detail: boolean) {
  const white = new Part(), hole = new Part(), steel = new Part(), win = new Part(), red = new Part(), gold = new Part()
  const up: V3 = [0, 0, 1], down: V3 = [0, 0, -1]
  const south = face([-60, S], [60, S]), north = face([60, N], [-60, N])
  const foot = (y: number) => XE + (y - S) * SKEW // east end of the shell's lower edge
  const edge = (x: number, y: number) => (x <= RISE ? EAVE : EAVE + ((x - RISE) * (LIFT - EAVE)) / (foot(y) - RISE))

  // ----- the shell: long walls
  const side = (y: number): XY[] => [[XW, EAVE], [RISE, EAVE], [foot(y), LIFT], [foot(y) + 2.6, ROOF], [RIDGE, ROOF], [west(0, LOW)[0], LOW]]
  for (const [y, n] of [[S, -1], [N, 1]] as [number, number][]) poly(white, side(y).map(([x, z]: XY): V3 => [x, y, z]), [0, n, 0])
  // west end and the long roof slope above it
  poly(white, [west(S, EAVE), west(N, EAVE), west(N, LOW), west(S, LOW)], NW)
  poly(white, [west(S, LOW), west(N, LOW), [RIDGE, N, ROOF], [RIDGE, S, ROOF]], [-0.3, 0, 1])

  // ----- half-tone of openings, drawn coarser than built
  type Zone = [number, number, number, number]
  const PX = detail ? 0.85 : 1.7, pz = detail ? 0.7 : 1.05
  /** Pale streaks: at height z above sea level less 79 m, a streak of half-width w is centred at c(z). */
  const tone = (s: number, z: number, bands: [number, number, number, number, number][]) => {
    let t = 1
    for (const [s0, z0, s1, z1, w] of bands) { const c = s0 + ((s1 - s0) * (z - z0)) / (z1 - z0); t *= 1 - 0.8 * Math.exp(-(((s - c) / w) ** 2)) }
    return Math.max(0.16, t)
  }
  /** Joints between the panels: every `step` along the wall and every 1.4 m up, cut at the shell's edges and round openings. */
  const joints = (P: (s: number, z: number, d: number) => V3, n: V3, shape: XY[], from: number, step: number, s0: number, s1: number, keep: Zone[]) => {
    const w = 0.028, back: V3 = [-n[0], -n[1], -n[2]]
    const run = (upright: boolean, c: number) => {
      const at = (t: number): XY => (upright ? [c, t] : [t, c]), [lo, hi] = upright ? [EAVE, ROOF] : [s0, s1], d = 0.05
      let open = NaN
      for (let t = lo; t <= hi + d; t += d) {
        const ok = t <= hi && inside(at(t), shape, 0.06) && !keep.some(([a, b, e, f]: Zone) => { const [x, z] = at(t); return x > a && x < b && z > e && z < f })
        if (ok && Number.isNaN(open)) open = t
        if (!ok && !Number.isNaN(open)) {
          const e = t - d
          if (e - open > 0.3) {
            const q = (upright ? [[c - w, open], [c + w, open], [c + w, e], [c - w, e]] : [[open, c - w], [e, c - w], [e, c + w], [open, c + w]]).map(([a, b]: number[]) => P(a, b, 0.065))
            poly(hole, q, n); poly(hole, q, back)
          }
          open = NaN
        }
      }
    }
    for (let x = from; x < s1; x += step) run(true, x)
    for (let z = EAVE + 1.4; z < ROOF; z += 1.4) run(false, z)
  }
  const dots = (P: (s: number, z: number, d: number) => V3, n: V3, shape: XY[], s0: number, s1: number, bands: [number, number, number, number, number][], keep: Zone[], dense = 1, px = PX, per = 3) => {
    if (detail) joints(P, n, shape, s0 + ((s1 - s0) - Math.floor((s1 - s0) / px) * px) / 2, px * per, s0, s1, keep)
    for (let i = 0; i < Math.floor((s1 - s0) / px); i++) for (let z = EAVE + pz / 2; z < ROOF; z += pz) {
      const s = s0 + ((s1 - s0) - Math.floor((s1 - s0) / px) * px) / 2 + (i + 0.5) * px, t = tone(s, z + DATUM - 79, bands) * dense
      const w = (px * (0.34 + 0.36 * t)) / 2, h = (pz * (0.16 + 0.5 * t)) / 2, m = 0.3
      const r: XY[] = [[s - w, z - h], [s + w, z - h], [s + w, z + h], [s - w, z + h]]
      if (!r.every((p: XY) => inside(p, shape, m))) continue
      if (keep.some(([a, b, c, d]: Zone) => s + w > a && s - w < b && z + h > c && z - h < d)) continue
      poly(hole, r.map(([a, b]: XY) => P(a, b, 0.065)), n)
      // beside an edge of the shell a passer-by can look behind it
      if (!r.every((p: XY) => inside(p, shape, 0.75))) poly(hole, r.map(([a, b]: XY) => P(a, b, 0.065)), [-n[0], -n[1], -n[2]])
    }
  }
  const z79 = (h: number) => Z(79 + h)
  const gapsS: Zone[] = [[27.4, 29.4, z79(17.1), z79(19.6)], [-18.6, -16.6, z79(7.35), z79(8.65)]]
  const gapsN: Zone[] = [[37.4, 39.7, z79(21.35), z79(22.0)], [2.6, 5.05, z79(20), z79(21)]]
  const logo: Zone[] = [[38.4, 41.1, z79(17.95), z79(20.65)], [39.5, 43.85, z79(16.15), z79(18.1)]]
  const wide = (q: Zone): Zone => [q[0] - 0.12, q[1] + 0.12, q[2] - 0.12, q[3] + 0.12]
  dots((x: number, z: number, d: number): V3 => [x, S - d, z], [0, -1, 0], side(S), XW - 1.2, XE + 2.6,
    [[-39, 15, -33.5, 7, 2.2], [-7.5, 22, -4, 14, 1.8], [18.5, 22, 15, 13, 2], [-45, 14, -47, 7, 2]], gapsS.map(wide))
  dots((x: number, z: number, d: number): V3 => [x, N + d, z], [0, 1, 0], side(N), XW - 1.2, XE + 3.8,
    [[24, 22, 18, 9, 2.4], [-1.5, 22, -4, 10, 2], [-33, 18, -29, 7, 2.2]], [...gapsN, ...logo].map(wide))
  dots(west, NW, [[-N, EAVE], [-S, EAVE], [-S, LOW], [-N, LOW]].map(([a, b]: number[]): XY => [a, b]), S, N, [[-12, 7, 6, 13, 3]], [], 0.75, detail ? 0.7625 : 1.7, 4)
  for (const [q, y, n] of [...gapsS.map((q: Zone) => [q, S, -1]), ...gapsN.map((q: Zone) => [q, N, 1])] as [Zone, number, number][]) {
    const e = y + n * 0.065, lip = 0.12
    poly(q[2] > Z(95) ? hole : steel, [[q[0], e, q[2]], [q[1], e, q[2]], [q[1], e, q[3]], [q[0], e, q[3]]], [0, n, 0])
    if (detail) for (const [a, b, c, d] of [[q[0] - lip, q[1] + lip, q[3], q[3] + lip], [q[0] - lip, q[1] + lip, q[2] - lip, q[2]], [q[0] - lip, q[0], q[2], q[3]], [q[1], q[1] + lip, q[2], q[3]]])
      block(white, a, b, Math.min(y, y + n * 0.14), Math.max(y, y + n * 0.14), c, d, '')
  }

  // ----- east front: a white frame round the big window and the dark display
  const fw = 0.75, w0 = Z(94.85), w1 = Z(100.45), l0 = Z(92.2), l1 = Z(94.35), deep = 0.3
  const E = (y0: number, y1: number, z0: number, z1: number, d = 0) => [east(y0, z0, d), east(y1, z0, d), east(y1, z1, d), east(y0, z1, d)]
  const a = S + fw, b = N - fw
  poly(white, E(S, N, w1, ROOF), NE); poly(white, E(S, a, LIFT, w1), NE); poly(white, E(b, N, LIFT, w1), NE)
  poly(white, E(a, b, l1, w0), NE); poly(white, E(a, b, LIFT, l0), NE)
  for (const [z0, z1, part] of [[w0, w1, win], [l0, l1, steel]] as [number, number, Part][]) {
    const d = part === win ? -deep : -0.1
    poly(part, E(a, b, z0, z1, d), NE)
    poly(white, [east(a, z0), east(b, z0), east(b, z0, d), east(a, z0, d)], up)
    poly(steel, [east(a, z1), east(b, z1), east(b, z1, d), east(a, z1, d)], down)
    poly(white, [east(a, z0), east(a, z1), east(a, z1, d), east(a, z0, d)], [0, 1, 0])
    poly(white, [east(b, z0), east(b, z1), east(b, z1, d), east(b, z0, d)], [0, -1, 0])
  }
  /** A flat bar standing d0..d1 off the front. */
  const post = (y: number, z0: number, z1: number, w: number, d0: number, d1: number) => {
    poly(steel, E(y - w, y + w, z0, z1, d1), NE)
    for (const s of [-1, 1]) poly(steel, [east(y + s * w, z0, d0), east(y + s * w, z1, d0), east(y + s * w, z1, d1), east(y + s * w, z0, d1)], [0, s, 0])
  }
  for (const y of [-10.68, -8.06, -5.59, -3.06, -0.49, 2.06, 4.64, 7.23, 9.83]) post(y, w0, w1, detail ? 0.05 : 0.08, -deep, -deep + 0.09)

  // ----- under the shell
  const inS: V3 = [GX1, GS, edge(GX1, S)], inN: V3 = [GX1, GN, edge(GX1, N)]
  poly(steel, [[foot(S), S, LIFT], [foot(N), N, LIFT], inN, inS], [-0.3, 0, -1])
  for (const [y, g, q] of [[S, GS, inS], [N, GN, inN]] as [number, number, V3][]) {
    poly(white, [[XW, y, EAVE], [RISE, y, EAVE], [RISE, g, EAVE], [GX0, g, EAVE]], down)
    poly(white, [[RISE, y, EAVE], [foot(y), y, LIFT], q, [RISE, g, EAVE]], [0.3, 0, -1])
  }
  poly(white, [[XW, S, EAVE], [XW, N, EAVE], [GX0, GN, EAVE], [GX0, GS, EAVE]], down)

  // ----- glazed ground floor
  const GF: [Face, (s: number) => number][] = [
    [face([GX0, GS], [GX1, GS]), (s: number) => edge(GX0 + s, S)],
    [face([GX1, GS], [GX1, GN]), (s: number) => inS[2] + ((inN[2] - inS[2]) * s) / (GN - GS)],
    [face([GX1, GN], [GX0, GN]), (s: number) => edge(GX1 - s, N)],
    [face([GX0, GN], [GX0, GS]), () => EAVE],
  ]
  GF.forEach(([F, top]: [Face, (s: number) => number], k: number) => {
    const br = k === 0 ? RISE - GX0 : k === 2 ? GX1 - RISE : F.L / 2, nn: V3 = [F.n[0], F.n[1], 0]
    poly(win, [F.P(0, 0, 0), F.P(F.L, 0, 0), F.P(F.L, top(F.L), 0), F.P(br, top(br), 0), F.P(0, top(0), 0)], nn)
    box(steel, F, 0, F.L, 0, 0.18, 0, 0.12, 'b')
    const n = Math.round(F.L / (detail ? 2.55 : 7.65)), w = detail ? 0.055 : 0.09, m = 0.09
    const at = k === 1 ? [0.06, 0.95, 3.5, 6.05, 8.65, 11.25, 13.85, 16.4, 19, 21.6, 24.15, F.L - 0.06].filter((_: number, i: number) => detail || i % 3 === 2 || i === 0 || i === 11) : Array.from({ length: n + 1 }, (_: unknown, i: number) => 0.06 + (i * (F.L - 0.12)) / n)
    for (const s of at) {
      poly(steel, [F.P(s - w, 0, m), F.P(s + w, 0, m), F.P(s + w, top(s + w) - 0.002, m), F.P(s - w, top(s - w) - 0.002, m)], nn)
      for (const e of [-1, 1]) poly(steel, [F.P(s + e * w, 0, 0), F.P(s + e * w, 0, m), F.P(s + e * w, top(s + e * w), m), F.P(s + e * w, top(s + e * w), 0)], [F.t[0] * e, F.t[1] * e, 0])
    }
    // the rail at first-floor height, where the glass is taller than that
    const x9 = RISE + ((TRANSOM + 0.1 - EAVE) * (foot(S) - RISE)) / (LIFT - EAVE)
    const [r0, r1] = k === 0 ? [x9 - GX0, F.L] : k === 1 ? [0, F.L] : k === 2 ? [0, GX1 - x9 - 0.2] : [0, 0]
    if (r1 > r0) box(steel, F, r0, r1, TRANSOM - 0.07, TRANSOM + 0.07, 0, 0.115)
    // black line of the shell's gutter over the glass
    if (k === 3 || k === 0 || k === 2) { const [q0, q1] = k === 0 ? [0, br] : k === 2 ? [br, F.L] : [0, F.L]; box(steel, F, q0, q1, EAVE - 0.16, EAVE, 0, 0.14, 't') }
  })
  // doors in the east front and the louvres at the south-west corner
  { const F = GF[1][0], [s0, s1, h] = [13.95, 18.9, Z(84.75)]
    box(steel, F, s0, s1, h, h + 0.16, 0, 0.2); for (const s of [s0, s1 - 0.16]) box(steel, F, s, s + 0.16, 0, h, 0, 0.2, 'b')
    if (detail) for (const s of [15.2, 16.42, 17.64]) box(steel, F, s - 0.04, s + 0.04, 0.18, h, 0, 0.12, 'bt')
    const G = GF[0][0], q = -37.27 - GX0
    box(steel, G, q, q + 2.45, 0.18, EAVE - 0.16, 0, 0.13, 'bt')
    if (detail) for (let z = 2.1; z < EAVE - 0.4; z += 0.32) box(steel, G, q + 0.1, q + 2.35, z, z + 0.1, 0.13, 0.22) }

  // ----- roof: rim, sunken deck, plant pit, solar panels
  const ix0 = RIDGE + 1, r1 = 1.6, iN = N - r1, iS = S + r1, ex = (y: number) => east(y, ROOF)[0] - 1.6
  const O: V3[] = [[RIDGE, S, ROOF], east(S, ROOF), east(N, ROOF), [RIDGE, N, ROOF]], I: V3[] = [[ix0, iS, ROOF], [ex(iS), iS, ROOF], [ex(iN), iN, ROOF], [ix0, iN, ROOF]]
  const inw: V3[] = [[0, 1, 0], [-1, 0, 0], [0, -1, 0], [1, 0, 0]], pit = [-11.2, 2.6, iS + 0.1, -8.4], floor = Z(98)
  const D = (p: V3): V3 => [p[0], p[1], DECK]
  for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; poly(white, [O[k], O[j], I[j], I[k]], up); poly(white, [I[k], I[j], D(I[j]), D(I[k])], inw[k]) }
  const [p0, p1, p2, p3] = pit
  poly(white, [[ix0, iS, DECK], [p0, iS, DECK], [p0, iN, DECK], [ix0, iN, DECK]], up)
  poly(white, [[p1, iS, DECK], [ex(iS), iS, DECK], [ex(iN), iN, DECK], [p1, iN, DECK]], up)
  poly(white, [[p0, iS, DECK], [p1, iS, DECK], [p1, p2, DECK], [p0, p2, DECK]], up)
  poly(white, [[p0, p3, DECK], [p1, p3, DECK], [p1, iN, DECK], [p0, iN, DECK]], up)
  poly(steel, [[p0, p2, floor], [p1, p2, floor], [p1, p3, floor], [p0, p3, floor]], up)
  const c: [number, number][] = [[p0, p2], [p1, p2], [p1, p3], [p0, p3]]
  for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; poly(white, [[...c[k], floor], [...c[j], floor], [...c[j], DECK], [...c[k], DECK]] as V3[], inw[k]) }
  for (const x of [-9.4, -4]) {
    block(white, x, x + 3.9, -11.1, -8.8, floor, Z(100.5), 'b')
    if (detail) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) block(steel, x + 0.35 + i * 1.15, x + 1.2 + i * 1.15, -10.95 + j * 1.1, -10.1 + j * 1.1, Z(100.5), Z(100.58), 'b')
  }
  // picture corners measured in the orthophoto, 1716 x 880 cut
  const U = (u: number, v: number): XY => {
    const e: XY = [0.9985, 0.055], du = u - 173, dv = v - 250
    return [-45.6 + (du * e[0] + dv * e[1]) / 15.7, 13 - (dv * e[0] - du * e[1]) / 15.6]
  }
  for (const [u0, v0, u1, v1, rows] of [[625, 330, 790, 372, 2], [625, 376, 790, 470, 5], [793, 422, 1085, 470, 3], [868, 376, 1085, 418, 2], [868, 345, 1088, 372, 2], [1155, 362, 1372, 392, 2], [1097, 445, 1312, 492, 3], [1155, 396, 1312, 441, 2], [1388, 374, 1488, 425, 3], [1402, 432, 1470, 480, 2], [618, 494, 780, 550, 3], [845, 507, 1082, 560, 3], [995, 565, 1082, 648, 4], [1145, 524, 1430, 606, 4], [1090, 612, 1350, 660, 2], [614, 578, 684, 630, 3], [1490, 452, 1566, 555, 4], [1446, 598, 1492, 672, 3]]) {
    const A = U(u0, v0), B = U(u1, v1), y0 = Math.min(A[1], B[1]), y1 = Math.max(A[1], B[1]), h = (y1 - y0) / rows
    if (!detail) { block(steel, A[0], B[0], y0, y1, DECK, DECK + 0.22, 'b'); continue }
    for (let i = 0; i < rows; i++) {
      const cols = Math.max(1, Math.round((B[0] - A[0]) / 5)), w = (B[0] - A[0]) / cols
      for (let j = 0; j < cols; j++) block(steel, A[0] + j * w, A[0] + (j + 1) * w - 0.12, y0 + i * h, y0 + (i + 1) * h - 0.14, DECK, DECK + 0.2, 'b')
    }
  }
  if (detail) {
    for (const [u, v, w, d] of [[828, 388, 2.45, 1.7], [1122, 398, 2.6, 2], [1357, 450, 4.2, 2.6], [592, 370, 2.4, 1.7], [582, 520, 2.4, 2], [818, 532, 2.4, 1.9], [1112, 550, 2.7, 2.3], [1505, 582, 2, 2.4]]) {
      const [x, y] = U(u, v); block(white, x - w / 2, x + w / 2, y - d / 2, y + d / 2, DECK, DECK + 0.45, 'b')
    }
    const [g0, g1] = [U(568, 478), U(1438, 522)]
    block(hole, g0[0], g1[0], (g0[1] + g1[1]) / 2 - 0.12, (g0[1] + g1[1]) / 2 + 0.12, DECK, DECK + 0.07, 'b')
  }

  // ----- ball and name near the north-east corner
  const L = (x: number, z: number, d: number): V3 => [x, N + d, z], ball: XY = [39.75, z79(19.3)], rr = 1.32
  const pt = (r: number, deg: number, d: number): V3 => L(ball[0] - r * Math.cos((deg * Math.PI) / 180), ball[1] + r * Math.sin((deg * Math.PI) / 180), d)
  const patch = (part: Part, q: [number, number][], d = 0.12) => poly(part, q.map(([r, t]: [number, number]) => pt(r * rr, t, d)), [0, 1, 0])
  const sides = detail ? 20 : 10
  const disc = Array.from({ length: sides }, (_: unknown, i: number): [number, number] => [1.05, (360 * i) / sides])
  patch(white, disc, 0.065)
  if (detail) {
    const pent = (r: number, t0: number): [number, number][] => [0, 72, 144, 216, 288].map((t: number): [number, number] => [r, t0 + t])
    patch(red, pent(0.42, 18), 0.125)
    for (const [i, part] of [[0, red], [1, steel], [2, red], [3, gold], [4, gold]] as [number, Part][]) {
      const t = 54 + 72 * i - 72 // middle of the patch between two corners of the pentagon
      patch(part, [[0.42, t - 30], [0.66, t - 34], [0.86, t - 20], [0.86, t + 20], [0.66, t + 34], [0.42, t + 30]], 0.125)
      patch(i === 1 || i === 0 ? steel : part, [[0.76, t + 36 - 9], [0.98, t + 36 - 22], [0.99, t + 36], [0.98, t + 36 + 22], [0.76, t + 36 + 9]], 0.125)
    }
  } else {
    patch(steel, [[0.95, 20], [0.95, 55], [0.95, 90], [0.95, 125], [0.95, 160]], 0.125)
    patch(red, [[0.92, 10], [0.92, 170], [0.92, 200], [0.92, 340]], 0.19)
    patch(gold, [[0.95, 205], [0.95, 235], [0.95, 270], [0.95, 305], [0.95, 335]], 0.125)
  }
  const rows: [string, number, number, number, number][] = [['DEUTSCHES', z79(17.62), 0.42, 3.0, 0.07], ['FUSSBALL', z79(16.93), 0.55, 4.25, 0.17], ['MUSEUM', z79(16.2), 0.55, 3.45, 0.17]]
  for (const [text, z, cap, width, stroke] of rows) {
    if (detail) word(steel, (u: number, v: number, w: number) => L(43.8 - u, z + v, w), text, width, cap, stroke)
    else if (stroke > 0.1) poly(steel, [L(43.8, z, 0.065), L(43.8 - width, z, 0.065), L(43.8 - width, z + cap, 0.065), L(43.8, z + cap, 0.065)], [0, 1, 0])
  }

  // the name again, small and white, on the south glass beside the post where the shell's edge climbs
  if (detail) {
    const pitch = (GX1 - GX0 - 0.12) / Math.round((GX1 - GX0) / 2.55), x0 = GX0 + 0.06 + Math.round((30.05 - GX0) / pitch) * pitch + 0.17
    const G = (u: number, z: number, w: number): V3 => [x0 + u, GS - w, z]
    for (const [text, asl, cap, width, stroke] of [['DEUTSCHES', 84.23, 0.16, 0.94, 0.03], ['FUSSBALL', 83.99, 0.2, 1.37, 0.06], ['MUSEUM', 83.73, 0.2, 1.16, 0.06]] as [string, number, number, number, number][])
      word(white, (u: number, v: number, w: number) => G(u, Z(asl) + v, w * 0.7), text, width, cap, stroke)
    const o = (rad: number, m: number, turn: number, d: number) => Array.from({ length: m }, (_: unknown, i: number) => G(1.24 + rad * Math.cos(turn + (2 * Math.PI * i) / m), Z(84.77) + rad * Math.sin(turn + (2 * Math.PI * i) / m), d))
    poly(white, o(0.38, 12, 0, 0.065), [0, -1, 0]); poly(hole, o(0.15, 5, 0.31, 0.13), [0, -1, 0])
    for (let i = 0; i < 5; i++) poly(hole, o(0.1, 5, 0.31, 0.13).map(([x, y, z]: V3): V3 => { const t = 0.31 + ((i + 0.5) * 2 * Math.PI) / 5; return [x + 0.27 * Math.cos(t), y, z + 0.27 * Math.sin(t)] }), [0, -1, 0])
  }

  return [
    { part: white, material: finish('museum-white-aluminium', 0xeceeef) },
    { part: hole, material: finish('museum-perforation-grey', 0x9aa0a7) },
    { part: steel, material: finish('museum-black-steel', 0x41454c) },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('museum-logo-red', 0xb03a36) },
    { part: gold, material: finish('museum-logo-gold', 0xd9a441) },
  ] as { part: Part; material: MaterialSpec }[]
}

/** Capitals of the museum's name; `place` maps metres along, up and out. */
function word(part: Part, place: (u: number, v: number, w: number) => V3, text: string, width: number, cap: number, stroke: number) {
  const pen = new Pen()
  const go = (x: number, ...q: XY[][]) => { for (const l of q) l.forEach((p: XY, i: number) => { i ? pen.lineTo([x + p[0], p[1]]) : pen.moveTo([x + p[0], p[1]]) }) }
  const G: Record<string, [number, XY[][]]> = {
    A: [0.72, [[[0, 0], [0.36, 1], [0.72, 0]], [[0.13, 0.3], [0.59, 0.3]]]],
    B: [0.6, [[[0, 0], [0, 1], [0.4, 1], [0.55, 0.87], [0.55, 0.66], [0.4, 0.53], [0, 0.53]], [[0.4, 0.53], [0.6, 0.38], [0.6, 0.14], [0.42, 0], [0, 0]]]],
    C: [0.6, [[[0.6, 0.86], [0.42, 1], [0.18, 1], [0, 0.78], [0, 0.22], [0.18, 0], [0.42, 0], [0.6, 0.14]]]],
    D: [0.64, [[[0, 0], [0, 1], [0.36, 1], [0.6, 0.82], [0.64, 0.5], [0.6, 0.18], [0.36, 0], [0, 0]]]],
    E: [0.5, [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.51], [0.45, 0.51]]]],
    F: [0.5, [[[0.5, 1], [0, 1], [0, 0]], [[0, 0.51], [0.45, 0.51]]]],
    H: [0.62, [[[0, 0], [0, 1]], [[0.62, 0], [0.62, 1]], [[0, 0.51], [0.62, 0.51]]]],
    L: [0.48, [[[0, 1], [0, 0], [0.48, 0]]]],
    M: [0.82, [[[0, 0], [0, 1], [0.41, 0.3], [0.82, 1], [0.82, 0]]]],
    S: [0.56, [[[0.54, 0.86], [0.4, 1], [0.16, 1], [0.02, 0.86], [0.04, 0.64], [0.52, 0.38], [0.56, 0.16], [0.4, 0], [0.14, 0], [0, 0.14]]]],
    T: [0.56, [[[0, 1], [0.56, 1]], [[0.28, 1], [0.28, 0]]]],
    U: [0.62, [[[0, 1], [0, 0.22], [0.16, 0], [0.46, 0], [0.62, 0.22], [0.62, 1]]]],
  }
  let x = 0
  for (const l of text) { go(x, ...G[l][1]); x += G[l][0] + 0.36 }
  const k = width / (x - 0.36)
  strokes(part, pen.paths, { width: stroke, depth: 0.1, place: (u: number, v: number, w: number): V3 => place(u * k, stroke / 2 + v * (cap - stroke), w) })
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const file = `models/dortmund-fussballmuseum${detail ? '.detail' : ''}.glb`
    const parts = build(detail)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-fussballmuseum', parts, { license: 'CC0-1.0' }))
    console.log(file, parts.reduce((n: number, p) => n + p.part.triangles, 0), 'triangles', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
