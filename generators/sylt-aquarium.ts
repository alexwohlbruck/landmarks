/**
 * Sylt Aquarium, Westerland (2004) - original procedural geometry, CC0-1.0, no textures.
 * bun generators/sylt-aquarium.ts   (writes the low and the detail GLB; helpers from sylt-fernmeldeturm.ts)
 *
 * Model frame: x east along the short side, y north along the long side, z up, metres; bearing 6.72.
 * Anchor 8.29782, 54.90108. z = 0 in the code is the floor, 4.85 m NHN; SUNK lifts it over y = 0.
 *
 * What makes it recognisable: a long white tank hall under a roof that rises and falls in one shallow
 * arch along its length; before it a two-storey glass hall under a flat, far-projecting roof; at its
 * corner a bistro like a ship's hull, timber boards leaning outwards with round portholes.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de (0.2 m
 * surface model and aerial 2024, 1 m ground, LoD2): plan of both halls, the flat roof (12.9 m NHN), the
 * roof boxes, the north terrace roof (7.2 m NHN), the pointed canopy at the entrance.
 * From two photos whose cameras were solved against measured corners (they agree to about 0.3 m):
 * the arch (13.2 m NHN at the north end, 15.0 in the middle, 10.2 at the south), white base to 8.9 m,
 * the east wall's level top at 13.3 m, hull, portholes, glazing pitch 2.17 m, porch, signs, windows.
 * Caution: the 2024 surface model shows the arched roof as a flat sheet at 10.5-11.0 m. That is a
 * matching fault on the plain white roof: LoD2 (peak 14.7 m) and the 2012 photo both show the arch.
 * Published: year 2004, Wikidata Q1424855.
 *
 * Photos (all evidence, https://commons.wikimedia.org/wiki/File:...)
 * - Sylt_Aquarium_(Westerland).jpg, Magnus Manske, CC BY-SA 3.0 (2006, from the north-east)
 * - Luftaufnahmen_Nordseekueste_2012-05-by-RaBoe-156.jpg, Ra Boe / Wikipedia, CC BY-SA 3.0 de (from the west)
 * No look-only sources. The category's other photos show fish.
 *
 * Doubts: no photo shows the south end (drawn plain, as the north end) or the glass hall's south
 * side; the small timber-clad block there is in LoD2 and just visible at the edge of the 2006 photo.
 * The entrance porch and both signs are as in 2006; the pointed canopy over it and the terrace roof
 * north of the hull are newer, known from the 2024 survey only, and drawn plain. The large fish on
 * the glass in 2006 are left out: stickers, and nothing shows they are still there. Bin shed and playground left out.
 * Night: the glass hall and the portholes glow, inferred from their use.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { strokes, type Pt } from './lettering'
import { bar, block, face, pane, solid, write, type Wall, type XY } from './sylt-fernmeldeturm'

type M = Record<'white' | 'timber' | 'sheet' | 'steel' | 'window' | 'blue', Part>
/** The floor over y = 0: the map's lowest ground at the building is about 0.1 m under it, and y = 0 another 0.3 m lower. */
const SUNK = 0.42
const NHN = 4.85

/** The arch: height of the roof's top along the hall. */
const ARCH: XY[] = [[-43.2, 10.15], [-37.5, 11.1], [-29.5, 12.45], [-22, 13.55], [-16, 14.3], [-9, 14.85], [-3, 15.03], [4, 14.9], [10, 14.5], [15.5, 13.95], [21.3, 13.2]]
const arch = (t: number) => { let i = 0; while (i < ARCH.length - 2 && t > ARCH[i + 1][0]) i++; const [a, b] = [ARCH[i], ARCH[i + 1]]; return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]) - NHN }
const W0 = -20.4, E0 = -1.2, S0 = -43.2, N0 = 21.3

function build(m: M, det: boolean) {
  const west: Wall = (a, d, z) => [W0 - d, a, z], north: Wall = (a, d, z) => [a, N0 + d, z], south: Wall = (a, d, z) => [a, S0 - d, z], east: Wall = (a, d, z) => [E0 + d, a, z]
  const quad = (p: Part, W: Wall, pts: XY[], d = 0) => { const o = W(0, 1, 0), c = W(0, 0, 0); face(p, pts.map(([a, z]) => W(a, d, z)), [o[0] - c[0], o[1] - c[1], o[2] - c[2]]) }
  // ---- the tank hall: white base, grey sheeting over it that follows the arch
  const base = 4.05, T = ARCH.map((a) => a[0]), H = 0.3
  quad(m.white, west, [[S0, -SUNK], [N0, -SUNK], [N0, base], [S0, base]])
  quad(m.white, south, [[W0, -SUNK], [E0, -SUNK], [E0, base], [W0, base]]); quad(m.sheet, south, [[W0, base], [E0, base], [E0, arch(S0) - 0.1], [W0, arch(S0) - 0.1]])
  quad(m.white, north, [[W0, -SUNK], [E0, -SUNK], [E0, base - 0.3], [W0, base - 0.3]]); quad(m.sheet, north, [[W0, base - 0.3], [E0, base - 0.3], [E0, arch(N0) - 0.1], [W0, arch(N0) - 0.1]])
  for (let i = 0; i < T.length - 1; i++) {
    const [a, b] = [T[i], T[i + 1]]
    quad(m.sheet, west, [[a, base], [b, base], [b, arch(b) - 0.1], [a, arch(a) - 0.1]])
    quad(a < -13 ? m.white : m.sheet, east, [[a, -SUNK], [b, -SUNK], [b, arch(b) - 0.1], [a, arch(a) - 0.1]])
    // the roof is a sheet with its own edge, a little past the walls
    const q = (x: number, lo: number, t: number): V3 => [x, t === S0 ? t - 0.3 : t === N0 ? t + 0.3 : t, arch(t) - lo]
    const l = W0 - 0.3, r = E0 + 0.1
    face(m.white, [q(l, 0, a), q(r, 0, a), q(r, 0, b), q(l, 0, b)], [0, 0, 1])
    face(m.white, [q(l, H, a), q(r, H, a), q(r, H, b), q(l, H, b)], [0, 0, -1])
    face(m.white, [q(l, H, a), q(l, H, b), q(l, 0, b), q(l, 0, a)], [-1, 0, 0]); face(m.white, [q(r, H, a), q(r, H, b), q(r, 0, b), q(r, 0, a)], [1, 0, 0])
    if (i === 0) face(m.white, [q(l, H, a), q(r, H, a), q(r, 0, a), q(l, 0, a)], [0, -1, 0])
    if (i === T.length - 2) face(m.white, [q(l, H, b), q(r, H, b), q(r, 0, b), q(l, 0, b)], [0, 1, 0])
  }
  // the east wall stands up level where the roof falls away behind it, its south end raked
  {
    const top = 13.3 - NHN, f = (x: number): V3[] => [[x, S0 - 0.35, -SUNK], [x, -13, -SUNK], [x, -13, top], [x, -41.9, top]]
    solid(m.white, f(E0 - 0.15), f(E0 + 0.25))
  }
  if (det) for (let t = S0 + 1.2; t < N0 - 0.5; t += 1.2) if (![15.3, 13.2, -15.4].some((q) => Math.abs(q - t) < 0.95)) block(m.sheet, west, t - 0.12, t + 0.12, -0.02, 0.07, base, arch(t) - 0.28, true)
  // the same sheeting on the north end, over and under its windows
  if (det) for (let x = W0 + 0.7; x < -5.2; x += 1.2) {
    const mid = x > -17.9 && x < -6.7, top = arch(N0) - 0.28
    for (const [z0, z1] of mid ? [[base - 0.3, 4.55], [6.35, top]] : [[base - 0.3, top]]) block(m.sheet, north, x - 0.12, x + 0.12, -0.02, 0.07, z0, z1, true)
  }
  /** A porthole: a steel ring on the wall with the glass set back in it. */
  const port = (W: Wall, a: number, z: number, r: number) => {
    const n = det ? 20 : 12, c = (q: number, d: number, i: number): V3 => W(a + q * Math.cos((2 * Math.PI * i) / n), d, z + q * Math.sin((2 * Math.PI * i) / n))
    const o = W(0, 1, 1), k = W(0, 0, 1), out: V3 = [o[0] - k[0], o[1] - k[1], o[2] - k[2]], ids = Array.from({ length: n }, (_, i) => i)
    face(m.window, ids.map((i) => c(r, 0.06, i)), out)
    for (const i of ids) {
      const j = i + 1, mid = c(1, 0, i + 0.5), cen = W(a, 0, z), rad: V3 = [mid[0] - cen[0], mid[1] - cen[1], mid[2] - cen[2]]
      face(m.steel, [c(r, 0.17, i), c(r, 0.17, j), c(r + 0.1, 0.17, j), c(r + 0.1, 0.17, i)], out)
      face(m.steel, [c(r + 0.1, -0.02, i), c(r + 0.1, -0.02, j), c(r + 0.1, 0.17, j), c(r + 0.1, 0.17, i)], rad)
      face(m.steel, [c(r, 0.06, i), c(r, 0.06, j), c(r, 0.17, j), c(r, 0.17, i)], [-rad[0], -rad[1], -rad[2]])
    }
  }
  port(west, 15.3, 5.75, 0.62); port(west, 13.2, 5.75, 0.62)
  // the flue duct up the west side, the boxes on the roof
  block(m.white, west, -15.9, -14.9, -0.05, 0.8, 4.3, arch(-15.4) + 0.35)
  const flat: Wall = (a, d, z) => [a, d, z]
  block(m.white, flat, -3.6, -2.4, 13.4, 14.8, arch(14) - 0.3, arch(14) + 0.7); block(m.white, flat, -12.4, -10.8, -10.7, -9.1, arch(-10) - 0.3, arch(-10) + 0.8)
  if (det) {
    // the steel landing on the west side
    block(m.steel, west, -12.4, -6.6, -0.02, 1.6, 3.55, 3.7)
    for (const a of [-12.2, -9.5, -6.8]) { block(m.steel, west, a - 0.06, a + 0.06, 1.4, 1.52, -SUNK, 3.6); block(m.steel, west, a - 0.04, a + 0.04, 1.42, 1.5, 3.65, 4.75) }
    block(m.steel, west, -12.24, -6.76, 1.42, 1.5, 4.7, 4.78)
  }
  // the ribbon window of the north end, and the small one beside the glass hall
  pane(m.steel, m.window, north, -17.6, -7, 4.6, 6.3, { det, f: 0.12, bars: [-15.8, -14, -12.3, -10.5, -8.8] })
  pane(m.steel, m.window, north, -4.6, -2.7, 5.05, 6.25, { det, f: 0.12 })

  // ---- the glass hall: dark posts every 2.17 m, two transoms
  const GE = 8.5, GN = 20.2, GS = -12.35, soffit = 12.55 - NHN, roof = 12.95 - NHN
  const ge: Wall = (a, d, z) => [GE + d, a, z], gn: Wall = (a, d, z) => [a, GN + d, z], gs: Wall = (a, d, z) => [a, GS - d, z]
  const curtain = (W: Wall, a0: number, a1: number, n: number, z0: number, half: boolean) => {
    quad(m.window, W, [[a0, z0], [a1, z0], [a1, soffit], [a0, soffit]])
    const w = det ? 0.1 : 0.16
    for (let i = 0; i <= n; i += half ? 2 : 1) { const a = a0 + ((a1 - a0) * i) / n; block(m.steel, W, a - w / 2, a + w / 2, -0.03, 0.12, z0, soffit, true) }
    for (const z of [2.85, 5.45]) if (z > z0) block(m.steel, W, a0, a1, -0.03, 0.11, z - w / 2, z + w / 2, true)
    block(m.steel, W, a0, a1, -0.03, 0.12, z0, Math.max(z0, 0) + 0.12, true)
  }
  curtain(ge, GS, GN, 15, -SUNK, !det); curtain(gn, E0, GE, 5, -SUNK, false); curtain(gs, 5.6, GE, 1, -SUNK, false)
  quad(m.white, gs, [[E0, -SUNK], [5.6, -SUNK], [5.6, soffit], [E0, soffit]])
  for (const [x, y] of [[GE, GN], [GE, GS]]) block(m.steel, flat, x - 0.14, x + 0.14, y - 0.14, y + 0.14, -SUNK, soffit)
  // double doors in the glass
  if (det) for (const c of [0.66, 5.02]) {
    for (const s of [-0.95, 0, 0.95]) block(m.steel, ge, c + s - 0.07, c + s + 0.07, 0.1, 0.18, 0.05, 2.5, true)
    block(m.steel, ge, c - 1, c + 1, 0.1, 0.18, 2.4, 2.55, true)
  }
  // ---- its flat roof, white edge and dark underside, notched round the tank hall
  {
    const RE = 11.45, RN = 25.1, RS = -13.35, RW = -5, slab = (x0: number, x1: number, y0: number, y1: number, sides: string) => {
      const c = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], lo = c(soffit), hi = c(roof)
      face(m.white, hi, [0, 0, 1]); face(m.steel, lo, [0, 0, -1])
      const n: Record<string, [number, V3]> = { s: [0, [0, -1, 0]], e: [1, [1, 0, 0]], n: [2, [0, 1, 0]], w: [3, [-1, 0, 0]] }
      for (const k of sides) { const [i, d] = n[k], j = (i + 1) % 4; face(m.white, [lo[i], lo[j], hi[j], hi[i]], d) }
    }
    slab(E0, RE, RS, N0 + 0.3, 'se'); slab(E0, RE, N0 + 0.3, RN, 'en'); slab(RW, E0, N0 + 0.3, RN, 'snw')
    if (det) {
      // a grey line in the roof's edge
      block(m.sheet, (a, d, z) => [RE + d, a, z], RS, RN, -0.02, 0.07, roof - 0.17, roof - 0.07, true); block(m.sheet, (a, d, z) => [a, RN + d, z], RW + 0.12, RE, -0.02, 0.07, roof - 0.17, roof - 0.07, true)
      for (const [x, y] of [[10.6, 21.8], [10.6, 17], [10.6, 12], [7.5, 24.2], [3.4, 24.2], [-0.8, 24.2]]) block(m.steel, flat, x - 0.1, x + 0.1, y - 0.1, y + 0.1, soffit - 0.35, soffit + 0.02)
    }
  }

  // ---- the bistro, a timber hull that leans outwards
  const h0 = 0.45, h1 = 5.1, cap = 5.22, deck = 4.5
  {
    // outline from the glass round to the tank hall: foot and rim
    const foot: XY[] = [[GE, 12.75], [9.85, 12.75], [9.85, 22.65], [-5.3, 22.65], [-5.3, N0]], rim: XY[] = [[GE, 12.2], [10.4, 12.2], [10.4, 23.2], [-6, 23.2], [-6, N0]], inn: XY[] = [[GE, 12.5], [10.1, 12.5], [10.1, 22.9], [-5.7, 22.9], [-5.7, N0]]
    const out: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]], up = ([x, y]: XY, z: number): V3 => [x, y, z], grow = ([x, y]: XY, g: number): XY => [x > 10 ? x + g : x < -5.5 ? x - g : x, y > 23 ? y + g : y < 13 ? y - g : y]
    for (let i = 0; i < 4; i++) {
      const j = i + 1, inset = ([x, y]: XY): XY => [x > 9 ? x - 0.12 : x < -5 ? x + 0.12 : x, y > 22 ? y - 0.12 : y < 13 ? y + 0.12 : y]
      face(m.timber, [up(foot[i], h0), up(foot[j], h0), up(rim[j], h1), up(rim[i], h1)], out[i])
      face(m.white, [up(inset(foot[i]), -SUNK), up(inset(foot[j]), -SUNK), up(inset(foot[j]), h0), up(inset(foot[i]), h0)], out[i])
      // the metal coping, then the parapet's inner side
      const a = grow(rim[i], 0.08), b = grow(rim[j], 0.08)
      face(m.white, [up(a, h1 - 0.05), up(b, h1 - 0.05), up(b, cap), up(a, cap)], out[i])
      face(m.white, [up(a, h1 - 0.05), up(b, h1 - 0.05), up(inn[j], h1 - 0.05), up(inn[i], h1 - 0.05)], [0, 0, -1])
      face(m.white, [up(a, cap), up(b, cap), up(inn[j], cap), up(inn[i], cap)], [0, 0, 1])
      face(m.white, [up(inn[i], deck), up(inn[j], deck), up(inn[j], cap), up(inn[i], cap)], out[i].map((x) => -x) as V3)
    }
    face(m.timber, [[9.85, 12.75, h0], [9.85, 22.65, h0], [-5.3, 22.65, h0], [-5.3, N0, h0], [GE, 12.75, h0]], [0, 0, -1])
    // the deck: beside the glass and before it
    face(m.sheet, [[GE, 12.5, deck], [10.1, 12.5, deck], [10.1, 22.9, deck], [GE, 22.9, deck]], [0, 0, 1])
    face(m.sheet, [[E0, GN, deck], [GE, GN, deck], [GE, 22.9, deck], [E0, 22.9, deck]], [0, 0, 1]); face(m.sheet, [[-5.7, N0, deck], [E0, N0, deck], [E0, 22.9, deck], [-5.7, 22.9, deck]], [0, 0, 1])
    // walls that lean: d is measured square to the ground
    const lean = 0.55 / (h1 - h0), he: Wall = (a, d, z) => [9.85 + (z - h0) * lean + d, a, z], hn: Wall = (a, d, z) => [a, 22.65 + (z - h0) * lean + d, z]
    for (const t of [15.8, 18.25, 20.7]) port(he, t, 1.85, 0.76)
    for (const s of [8.3, 5.5, 2.6, -0.4]) port(hn, s, 1.85, 0.76)
    // the boards, drawn three real ones to a strip, cut round the portholes and the door
    if (det) for (let i = 0; i < 11; i++) {
      const z0 = h0 + 0.03 + 0.42 * i, z1 = z0 + 0.36, g = (z: number) => (z - h0) * lean
      const strip = (W: Wall, a0: number, a1: number, ports: number[], door: boolean) => {
        const near = Math.max(0, z0 - 1.85, 1.85 - z1), c = near < 0.92 ? Math.sqrt(0.92 ** 2 - near ** 2) : 0
        let from = door && z0 < 2.7 ? 14.3 : NaN
        const put = (x: number, y: number) => {
          const q = (d: number): V3[] => [W(Number.isNaN(x) ? a0 - g(z0) + 0.04 : x, d, z0), W(Number.isNaN(y) ? a1 + g(z0) - 0.04 : y, d, z0), W(Number.isNaN(y) ? a1 + g(z1) - 0.04 : y, d, z1), W(Number.isNaN(x) ? a0 - g(z1) + 0.04 : x, d, z1)]
          solid(m.timber, q(-0.02), q(0.05), true)
        }
        if (c) for (const t of ports) { put(from, t - c); from = t + c }
        put(from, NaN)
      }
      strip(he, 12.75, 22.65, [15.8, 18.25, 20.7], true); strip(hn, -5.3, 9.85, [-0.4, 2.6, 5.5, 8.3], false)
    }
    // the bistro's door, a dark leaf in the boards, and its sign
    block(m.steel, he, 12.95, 14.25, -0.05, 0.12, 0.12, 2.65, true)
    if (det) pane(m.steel, m.window, he, 13.1, 14.1, 0.45, 2.5, { det, d: 0.1, f: 0.12 })
    const sg: Wall = (a, d, z) => [10.15 + d, a, z]
    block(m.white, sg, 12.55, 14.15, -0.3, 0.2, 2.75, 3.9)
    if (det) strokes(m.steel, word('aqua', true), { width: 0.17, depth: 0.05, place: (u, v, w) => sg(12.68 + u * 0.33, 0.2 + w, 2.98 + v * 0.42) })
    // the rail over the coping, the two posts under the roof
    const rz = 5.47, r = det ? 0.05 : 0.08
    if (det) {
      bar(m.steel, [10.25, 12.35, rz], [10.25, 23.05, rz], r, r, [0, 0, 1]); bar(m.steel, [10.25, 23.05, rz], [-5.85, 23.05, rz], r, r, [0, 0, 1])
      for (let i = 0; i <= 6; i++) bar(m.steel, [10.25, 12.4 + 1.77 * i, cap - 0.04], [10.25, 12.4 + 1.77 * i, rz], r, r, [1, 0, 0])
      for (let i = 1; i <= 9; i++) bar(m.steel, [10.25 - 1.77 * i, 23.05, cap - 0.04], [10.25 - 1.77 * i, 23.05, rz], r, r, [1, 0, 0])
    }
    for (const x of [9, -2.9]) block(m.steel, flat, x - 0.13, x + 0.13, 22.3, 22.56, deck - 0.05, soffit + 0.02)
  }

  // ---- the small timber-clad block at the south end of the glass hall, a terrace on it
  {
    const s0 = E0 + 0.2, foot: XY[] = [[s0, -16.2], [5.6, -16.2], [5.6, GS + 0.05], [s0, GS + 0.05]], rim: XY[] = [[s0, -16.7], [6.05, -16.7], [6.05, GS + 0.05], [s0, GS + 0.05]], P = (q: XY[], z: number): V3[] => q.map(([x, y]) => [x, y, z])
    const A = P(foot, -SUNK), B = P(rim, 4.8), I = P([[s0, -16.35], [5.7, -16.35], [5.7, GS + 0.05], [s0, GS + 0.05]], 4.92), D = I.map(([x, y]) => [x, y, 4.35] as V3), C = P(rim, 4.92)
    for (const i of [0, 1]) {
      const d: V3 = i ? [1, 0, 0] : [0, -1, 0], j = i + 1
      face(m.timber, [A[i], A[j], B[j], B[i]], d); face(m.white, [B[i], B[j], C[j], C[i]], d); face(m.white, [C[i], C[j], I[j], I[i]], [0, 0, 1]); face(m.white, [D[i], D[j], I[j], I[i]], d.map((x) => -x) as V3)
    }
    face(m.sheet, D, [0, 0, 1])
  }

  // ---- the entrance: a timber porch, the sign on it, the pointed canopy of the later rebuild
  {
    const x1 = 10.9, y0 = -7.9, y1 = -2.5, top = 3.1
    block(m.timber, flat, GE - 0.02, x1, y0, y0 + 0.38, -SUNK, top); block(m.timber, flat, GE - 0.02, x1, y1 - 0.38, y1, -SUNK, top)
    block(m.timber, flat, GE - 0.02, x1, y0 + 0.38, y1 - 0.38, top - 0.35, top)
    block(m.steel, ge, y0 + 0.38, y1 - 0.38, 0.1, 0.3, 0.02, top - 0.35, true)
    for (const c of det ? [-6.55, -5.2, -3.85] : [-5.2]) pane(m.steel, m.window, ge, c - (det ? 0.6 : 1.9), c + (det ? 0.6 : 1.9), 0.25, top - 0.55, { det, d: 0.3, f: 0.1 })
    const tri = (z: number): V3[] => [[GE - 0.02, -7.2, z], [13, -3.3, z], [GE - 0.02, 1.75, z]]
    solid(m.white, tri(top + 0.02), tri(top + 0.24))
    const sg: Wall = (a, d, z) => [10.2 + d, a, z]
    for (const a of [-6.3, -4]) block(m.steel, sg, a - 0.06, a + 0.06, -0.1, 0.02, top, 3.6)
    block(m.white, sg, -7.0, -3.3, 0, 0.16, 3.5, 4.95)
    // 1 letter unit is the height of a capital; the sign reads from south to north
    strokes(m.blue, word('SYLT', false), { width: 0.15, depth: 0.05, place: (u, v, w) => sg(-6.65 + u * 0.8, 0.16 + w, 4.17 + v * 0.6) })
    if (det) strokes(m.blue, word('aquarium', false), { width: 0.17, depth: 0.05, place: (u, v, w) => sg(-6.65 + u * 0.435, 0.16 + w, 3.72 + v * 0.36) })
  }

  // ---- the terrace roof north of the hull
  {
    const x0 = -0.3, x1 = 9, y0 = 24.4, y1 = 33, z = 2.35
    block(m.steel, flat, x0, x1, y0, y1, z - 0.14, z)
    if (det) for (let i = 0; i <= 8; i++) block(m.sheet, flat, x0 + 0.15 + (i * (x1 - x0 - 0.4)) / 8, x0 + 0.25 + (i * (x1 - x0 - 0.4)) / 8, y0 + 0.12, y1 - 0.12, z - 0.02, z + 0.08)
    for (const x of [x0 + 0.15, 4.35, x1 - 0.15]) for (const y of [y0 + 0.15, 28.7, y1 - 0.15]) block(m.steel, flat, x - 0.08, x + 0.08, y - 0.08, y + 0.08, -SUNK, z - 0.1)
  }
}

/** The signs' thin round sans as centre-lines, capitals one unit high; `slanted` for the bistro's script. */
function word(text: string, slanted: boolean): Pt[][] {
  const bowl: Pt[] = [[0.62, 0.45], [0.5, 0.64], [0.3, 0.68], [0.1, 0.56], [0.04, 0.34], [0.1, 0.12], [0.3, 0], [0.5, 0.04], [0.62, 0.22]]
  const G: Record<string, { w: number; p: Pt[][] }> = {
    S: { w: 0.95, p: [[[0.8, 0.92], [0.2, 0.95], [0.03, 0.8], [0.06, 0.6], [0.25, 0.52], [0.6, 0.5], [0.8, 0.4], [0.82, 0.18], [0.65, 0.05], [0.02, 0.05]]] },
    Y: { w: 0.95, p: [[[0, 0.98], [0.42, 0.45], [0.84, 0.98]], [[0.42, 0.45], [0.42, 0]]] },
    L: { w: 0.8, p: [[[0.05, 0.98], [0.05, 0.05], [0.68, 0.05]]] },
    T: { w: 0.85, p: [[[0, 0.95], [0.8, 0.95]], [[0.4, 0.95], [0.4, 0]]] },
    a: { w: 0.86, p: [bowl, [[0.62, 0.68], [0.62, 0]]] },
    q: { w: 0.86, p: [bowl, [[0.62, 0.68], [0.62, -0.35]]] },
    u: { w: 0.84, p: [[[0.05, 0.68], [0.06, 0.2], [0.2, 0.02], [0.42, 0.02], [0.6, 0.2]], [[0.61, 0.68], [0.61, 0]]] },
    r: { w: 0.55, p: [[[0.05, 0.68], [0.05, 0]], [[0.05, 0.4], [0.2, 0.62], [0.44, 0.66]]] },
    i: { w: 0.28, p: [[[0.07, 0.68], [0.07, 0]], [[0.07, 0.86], [0.07, 1]]] },
    m: { w: 1.1, p: [[[0.05, 0.68], [0.05, 0]], [[0.05, 0.5], [0.2, 0.66], [0.38, 0.64], [0.48, 0.48], [0.48, 0]], [[0.48, 0.5], [0.62, 0.66], [0.8, 0.64], [0.9, 0.48], [0.9, 0]]] },
  }
  let x = 0
  return [...text].flatMap((c) => { const g = G[c], o = x; x += g.w; return g.p.map((l) => l.map(([u, v]) => [o + u + (slanted ? v * 0.3 : 0), v] as Pt)) })
}

const COLOURS: Record<keyof M, MaterialSpec> = {
  white: finish('render-white', 0xeceeee),
  timber: finish('larch', 0xbfad99),
  sheet: finish('sheet-grey', 0xa9b0b7),
  steel: finish('steel-dark', 0x55616b),
  window: { name: 'window', color: 0x70848f, roughness: 0.35 },
  blue: finish('sign-blue', 0x3f86b8),
}

if (import.meta.main) for (const det of process.env.ONLY ? [process.env.ONLY === 'detail'] : [false, true]) {
  const m: M = { white: new Part(), timber: new Part(), sheet: new Part(), steel: new Part(), window: new Part(), blue: new Part() }
  build(m, det)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += SUNK
  await write('sylt-aquarium', 'Sylt Aquarium', [54.90108, 8.29782], 6.72, (Object.keys(m) as (keyof M)[]).map((k) => ({ part: m[k], material: COLOURS[k] })), det)
}
