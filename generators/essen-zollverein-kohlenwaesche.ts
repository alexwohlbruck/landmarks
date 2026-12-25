/**
 * Kohlenwaesche of Zeche Zollverein, Schacht XII, Essen (now the Ruhr Museum):
 * the coal washing plant of 1930-32 by Fritz Schupp and Martin Kremmer, with the
 * escalator OMA added in 2006, the two conveyor bridges with their corner house,
 * and the coking coal bunker (Kokskohlenbunker) the long bridge climbs to. The
 * bridges join all of it above ground, so it is one model. Original procedural
 * geometry, CC0-1.0. The facade helpers come from essen-zollverein-schacht-xii.
 *
 * Frame: x across, y along the block (bearing 9.7), metres, y = 0 (height) at
 * 48.6 m a.s.l., about 0.3 m under the lowest map terrain round the block.
 *
 * Measured
 * - Outlines and bearing: OpenStreetMap ways 35573623 (block), 344134931
 *   (escalator), 60098479 and 344134930 (bridges), 344134932 (corner house),
 *   35573624 (bunker), ODbL.
 * - Every height, the roof storey, the end towers, the slopes of both bridges and
 *   of the escalator (27 degrees), the bunker's real size (smaller than its OSM
 *   outline): surface model DOM and terrain DGM; skylights from the orthophoto DOP.
 *   Geobasis NRW, dl-de/zero-2-0, https://www.opengeodata.nrw.de/produkte/geobasis/
 * - Window bands, bay lines, concrete field, openings between the piers, trestle,
 *   trough of the escalator, sign: a pinhole camera fitted to photo HS (error 5 px,
 *   about 0.3 m); the north front the same way from photo TX (error 1 px).
 * Published: architects, 1930-32; escalator of 2006, 55 m long, rising to 24 m
 *   (https://de.wikipedia.org/wiki/Zeche_Zollverein).
 * Estimated: depths of reveals and members, glazing bars (fewer than in reality),
 *   the low glass strip of the roof storey, the bunker's south and north openings at
 *   the ground and the posts of its brick annex, spacing of the west side's five upper windows, foot of the escalator
 *   (column and struts, from photo TB), the closed stair behind it.
 * Left out: the coal bridges and towers on the north side and the Wagenumlauf (they
 *   stay on the map; the north front stops 0.6 m short of way 35573626), pipe
 *   bridges, the red service stair on the east front, open window sashes, the
 *   exhibition banner on the bunker, (low model) the two links on its west foot, visitors' railings on the roof's west side.
 *
 * Photos (Wikimedia Commons unless noted)
 * - HS: "Ruhrmuseum Kohlenwaescheanlage Coalwash Zeche Zollverein Essen", Helen Simonsson, CC BY-SA 3.0 (south-east)
 * - TX: "Kohlenwaesche-Ruhrmuseum-Zeche-Zollverein-2026", Tuxyso, CC BY-SA 4.0 (north)
 * - "Zeche Zollverein Kohlenwaesche", Der Be Pix, CC BY-SA 4.0 (escalator, dusk)
 * - "1374 zeche zollverein", Spyrosdrakopoulos, CC BY-SA 4.0 (south and west fronts)
 * - "20181007 essen083", Jean Housen, CC BY-SA 4.0 (escalator hood from inside)
 * - "RuhrMuseum", Nordenfan, CC BY-SA 4.0, and "Ruhrmusem schraeg", Maik Meid, CC BY-SA 3.0 (sign)
 * - "Essen (DE), Zeche Zollverein, Schacht XII -- 2022 -- 0014", Anil Oeztas, CC BY-SA 4.0 (north-east)
 * - "Essen Zeche Zollverein Foerdergeruest 01", Zairon, CC BY-SA 4.0 (east, behind the hall)
 * - "RuhrMuseumPanorama 01", Jedesto, CC BY-SA 4.0 (bunker's west side, from the roof)
 * - "0 Standort Schacht XII Kokskohlenbunker(A16)", Freddo213, CC BY 4.0 (east side, bunker)
 * - "Ruhr Museum - Zeche Zollverein Essen-7533", Raimond Spekking, CC BY-SA 4.0 (south-west)
 * - TB: https://www.flickr.com/photos/17997014@N00/4959901846, TijsB, CC BY-SA 2.0 (under the escalator)
 * - https://www.flickr.com/photos/63457884@N04/5785205361, Bochum1805, CC BY-SA 2.0 (south-east)
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { lettering } from './block-letters'
import { ZOLLVEREIN, beam, box, copedRoof, facet, flat, plate, railing, steelFacade, type FacadeParts, type P2, type Ribbon, type SteelGrid } from './essen-zollverein-schacht-xii'

const X0 = -18.2, X1 = 12.65, YS = -51, YC = -43.6, YT = 16, YE = 33.9, YN = 40.5 // block: west, east; south, end of the full-height brick, north tier, end towers, north
const TOP = 37.45, TIER = 46.0, TWR = 48.7

/** A part that passes everything on to `to`, moved by `f`: shears level walls into sloping bridges. */
const moved = (to: Part, f: (p: V3) => V3) => ({ tri: (a: V3, b: V3, c: V3) => to.tri(f(a), f(b), f(c)) }) as unknown as Part

function build(detail: boolean) {
  const steel = new Part(), brick = new Part(), conc = new Part(), glass = new Part(), dark = new Part(), orange = new Part()
  // six materials: the bridges' undersides share the brick's brown, the roofs and the lit sign the concrete's grey
  const shade = brick, roof = conc, letters = conc
  const F: FacadeParts = { brick, steel, glass }, C: FacadeParts = { brick: conc, steel: conc, glass: dark }, L: FacadeParts = { brick: conc, steel: dark, glass }, bin = new Part()
  const gw = detail ? 0.13 : 0.2, half = gw / 2

  // ---- the block ------------------------------------------------------------
  /** A wall of the block between u0 and u1 along x or y, outside facing `side`; windows and lines in the same coordinates. */
  type Win = [number, number, number, number, number?, number[]?] // from, to, sill, head, bars, rails
  const wall = (P: FacadeParts, side: 'S' | 'N' | 'E' | 'W', at: number, u0: number, u1: number, h0: number, h1: number, v: number[], h: number[], win: Win[], o: Partial<SteelGrid> = {}) => {
    const fwd = side === 'S' || side === 'E', pt = (u: number): P2 => (side === 'S' || side === 'N' ? [u, at] : [at, u]), s = (u: number) => (fwd ? u - u0 : u1 - u)
    const ribbons: Ribbon[] = win.map(([a, b, z0, z1, bars, rails]) => ({ s0: Math.min(s(a), s(b)), s1: Math.max(s(a), s(b)), h0: z0, h1: z1, bars, rails }))
    // glazing bars and frames in pale grey, only the grid on the brick in red
    const a = pt(fwd ? u0 : u1), b = pt(fwd ? u1 : u0)
    steelFacade(P === F ? { brick, steel: conc, glass } : P, a, b, h0, h1, { win: ribbons, w: gw, ...o }, detail)
    if (v.length || h.length) steelFacade({ brick: bin, steel: P.steel, glass: bin }, a, b, h0, h1, { v: v.map(s).sort((p, q) => p - q), h, w: gw }, detail)
  }
  /** Ribbon windows filling the bays between the uprights v. The low model runs one ribbon behind the uprights. */
  const band = (v: number[], z0: number, z1: number, rail?: number): Win[] => {
    const r = detail && rail ? [rail] : undefined
    if (!detail) return [[v[0] + half, v[v.length - 1] - half, z0 + half, z1 - half, 0, rail ? [rail] : undefined]]
    return v.slice(1).map((b, i): Win => [v[i] + half + (i ? 0.03 : 0.08), b - half - (i < v.length - 2 ? 0.03 : 0.08), z0 + half + 0.03, z1 - half - 0.03, Math.max(2, Math.round((b - v[i]) / 1.05) - 1), r])
  }
  const bays = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
  const B2 = [25.4, 29.3, 27.35] as const, B3 = [18.8, 22.9, 20.85] as const, B4 = [13, 14.9] as const, B5 = [7.7, 9.6] as const, B1 = [31.2, 35.4, 33.3] as const
  const MID = [29.3, 25.4, 22.9, 18.8]

  // south front
  const sv = bays(X0 + half, X1 - half, 5)
  wall(F, 'S', YS, X0, X1, 6, TOP - 0.1, sv, detail ? [...MID, 14.9, 13, 9.6, 7.7, 6.1] : [...MID, 14.9, 13, 9.6, 7.7, 6.15], [...band(sv, ...B2), ...band(sv, ...B3), ...band(sv, ...B4), ...band(sv, ...B5)])
  const open = (a: number, b: number): Win => [a, b, 0, 5.45, detail ? 2 : 0]
  const deep = { deep: 1.5, w: 0.1 }
  wall(C, 'S', YS, X0, X1, 0, 6, [], [], bays(X0, X1, 5).slice(0, 5).map((x) => open(Math.max(-16.5, x + 0.95), Math.min(11, x + 5.3))), deep)

  // long fronts: the same on both sides
  const vA = [YS + half, YC - half], vB = [...bays(YC + half, -19.2, 4), ...bays(-19.2, YT - half, 6).slice(1)], vU = vB.slice(4), vT = bays(YT + half, YE - half, 3)
  const K = Array.from({ length: 13 }, (_, k) => -42.25 + 6.1 * k)
  for (const side of ['E', 'W'] as const) {
    const x = side === 'E' ? X1 : X0
    wall(F, side, x, YS, YC, 6, TOP - 0.1, vA, detail ? [...MID, 14.9, 13, 9.6, 7.7, 6.1] : [...MID, 14.9, 13, 6.15], [...band(vA, ...B2), ...band(vA, ...B3), ...band(vA, ...B4), ...(side === 'W' ? band(vA, ...B5) : [])])
    wall(F, side, x, YC, YT, 17, TOP - 0.1, vB, detail ? [...MID, 17.1] : [...MID, 17.15], [...band(vU, ...B1), ...band(vB, ...B2), ...band(vB, ...B3)])
    if (detail) { // the upper band's own two lines
      const p: P2 = [x, -19.2], q: P2 = [x, YT]
      steelFacade({ brick: bin, steel, glass: bin }, side === 'E' ? p : q, side === 'E' ? q : p, 31, 35.6, { h: [31.2, 35.4], w: gw }, true)
    }
    wall(F, side, x, YT, YE, 17, TIER - 0.1, vT, detail ? [42.0, 38.1, 35.4, 31.2, ...MID, 17.1] : [42.0, 38.1, ...MID, 17.15], [...band(vT, 38.1, 42.0, 40.05), ...band(vT, ...B1), ...band(vT, ...B2), ...band(vT, ...B3)])
    // concrete under it: louvred windows, and deep openings between the bunker's piers
    const small = K.slice(1).map((y): Win => [y + 0.3, y + 3.9, 7.7, 9.55, detail ? 6 : 0])
    const high = side === 'W' ? [-36, -32, -28, -24, -20].map((y): Win => [y, y + 2.5, 12.2, 14.7, detail ? 2 : 0]) : []
    wall(L, side, x, YC, YE, 6, 17, [], [], [...(detail ? small : small.filter((_, i) => i < 12)), ...high], { frame: detail })
    wall(C, side, x, YS, YN, 0, 6, [], [], [[-49.2, -44.4, 0, 5.45, detail ? 2 : 0], ...K.map((y) => open(y, y + 4.2))], deep)
    wall(C, side, x, YE, YN, 6, TWR - 0.05, [], [], [])
  }

  // north front: concrete with a brick field between the two corner towers
  const NA = -11.7, NB = 6.3, nv = bays(NA + half, NB - half, 3)
  wall(F, 'N', YN, NA, NB, 31.9, 46.3, nv, detail ? [42.9, 41.9, 35.9, 33.9, 32] : [42.9, 41.9, 35.9, 33.9], [...band(nv, 33.9, 35.9), ...band(nv, 41.9, 42.9)])
  const nb: P2[] = [[-17.1, -12.6], [-11, -6.6], [-5, -0.6], [1.1, 5.5], [7, 11.4]]
  wall(L, 'N', YN, X0, X1, 6, 31.9, [], [], nb.map(([a, b]): Win => [a, b, 7.7, 9.65, detail ? 7 : 0]), { frame: detail })
  wall(C, 'N', YN, X0, X1, 0, 6, [], [], nb.map(([a, b]) => open(a, b)), deep)
  wall(C, 'N', YN, X0, NA, 31.9, TWR - 0.05, [], [], []); wall(C, 'N', YN, NB, X1, 31.9, TWR - 0.05, [], [], [])
  // the towers over the roofs
  copedRoof(conc, roof, [[X0, YE], [NA, YE], [NA, YN], [X0, YN]], TWR, { lip: 0.05, sink: 0.35, high: 0.25 })
  copedRoof(conc, roof, [[NB, YE], [X1, YE], [X1, YN], [NB, YN]], TWR, { lip: 0.05, sink: 1.2, high: 0.25, wide: 0.55 })
  for (const [a, b] of [[X0, NA], [NB, X1]]) wall(C, 'S', YE, a, b, TIER - 0.5, TWR - 0.05, [], [], [])
  wall(C, 'E', NA, YE, YN, 45.5, TWR - 0.05, [], [], []); wall(C, 'W', NB, YE, YN, 45.5, TWR - 0.05, [], [], [])
  // roof between them, with its rail
  flat(roof, [[NA, YE], [NB, YE], [NB, YN], [NA, YN]], 45.75)
  box(steel, NA + 0.02, NB - 0.02, YN - 0.42, YN + 0.12, 46.2, 46.5)
  if (detail) railing(steel, [[NA + 0.1, YN - 0.2, 46.45], [NB - 0.1, YN - 0.2, 46.45]], { gap: 1.9 })

  // roofs: the long block, the glazed storey on it, the north tier
  copedRoof(steel, roof, [[X0, YS], [X1, YS], [X1, YT], [X0, YT]], TOP, { sink: 0.4 })
  copedRoof(steel, roof, [[X0, YT], [X1, YT], [X1, YE], [X0, YE]], TIER)
  wall(F, 'S', YT, X0, X1, TOP - 0.45, TIER - 0.1, detail ? [X0 + half, -12.6, X1 - half] : [X0 + half, X1 - half], [42], [])
  const D: FacadeParts = { brick: dark, steel: dark, glass }, base = TOP - 0.45
  const [sx0, sx1, sy0, sy1] = [-12.2, 7.2, -14.9, YT - 0.4]
  wall(D, 'E', sx1, sy0, sy1, base, 45.9, bays(sy0 + half, sy1 - half, detail ? 5 : 1), [44.6], bays(sy0 + half, sy1 - half, detail ? 5 : 1).slice(1).map((b, i): Win => [bays(sy0 + half, sy1 - half, detail ? 5 : 1)[i] + half, b - half, 38.0, 39.4, detail ? 3 : 0]))
  wall(D, 'W', sx0, sy0, sy1, base, 45.9, bays(sy0 + half, sy1 - half, detail ? 5 : 1), [44.6], bays(sy0 + half, sy1 - half, detail ? 5 : 1).slice(1).map((b, i): Win => [bays(sy0 + half, sy1 - half, detail ? 5 : 1)[i] + half, b - half, 38.0, 39.4, detail ? 3 : 0]))
  wall(D, 'S', sy0, sx0, sx1, base, 45.9, bays(sx0 + half, sx1 - half, detail ? 3 : 1), [44.6], bays(sx0 + half, sx1 - half, detail ? 3 : 1).slice(1).map((b, i): Win => [bays(sx0 + half, sx1 - half, detail ? 3 : 1)[i] + half, b - half, 38.9, 40.2, detail ? 4 : 0]))
  wall(D, 'N', sy1, sx0, sx1, base, 45.9, [], [], [])
  copedRoof(dark, roof, [[sx0, sy0], [sx1, sy0], [sx1, sy1], [sx0, sy1]], 46.0, { sink: 0.4, high: 0.3 })
  const lump = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => box(p, x0, x1, y0, y1, z0, z1)
  lump(roof, -12, 10.8, -20.2, sy0 - 0.02, base - 0.1, 38.65)
  // the skylight ridges of the hall
  const rows = [...Array.from({ length: 5 }, (_, i) => -22.7 - 2.4 * i), ...Array.from({ length: 5 }, (_, i) => -38.6 - 2.4 * i)]
  for (const y of detail ? rows : rows.filter((_, i) => i % 2 === 0)) for (const [a, b] of detail ? [[-11.7, -2.2], [-1.2, 11.5]] : [[-11.7, 11.5]]) {
    const q = (x: number, d: number, z: number): V3 => [x, y + d, z], z0 = base - 0.05, z1 = 38.35
    for (const s of [1, -1]) facet(roof, [q(a, s * 0.95, z0), q(b, s * 0.95, z0), q(b, 0, z1), q(a, 0, z1)], [0, s, 1])
    for (const [x, n] of [[a, -1], [b, 1]]) facet(roof, [q(x, -0.95, z0), q(x, 0.95, z0), q(x, 0, z1)], [n, 0, 0])
  }
  if (detail) {
    // skylights and vents as the orthophoto shows them
    for (const [x, y, s] of [[-10, 27.4, 2.4], [-3, 27.4, 2.4], [4.2, 27.4, 2.4], [-15, 31, 1.6], [-15, 22, 1.6]]) lump(conc, x - s / 2, x + s / 2, y - s / 2, y + s / 2, TIER - 0.5, TIER + 0.3)
    for (const [x, y] of [[-8.5, 11], [3.5, 12.6], [3.5, 6.6], [-5, 0.7], [-0.7, 0.7], [-5, -5.3], [-0.7, -5.3]]) lump(conc, x - 0.8, x + 0.8, y - 0.8, y + 0.8, 45.55, 46.35)
    railing(steel, [[X1 - 0.25, -19.2, TOP - 0.05], [X1 - 0.25, YT - 0.2, TOP - 0.05]], { gap: 2.4 })
    // the lettering, on the corner's two sides
    const cap = 1.75, k = 1.06, gap = 0.3
    const W: Record<string, number> = { R: 0.53, U: 0.54, H: 0.54, M: 0.7, S: 0.5, E: 0.44 }, long = (t: string) => [...t].reduce((q, c) => q + W[c] + gap, -gap) * cap * k
    const put = (t: string, at: (along: number, v: number, d: number) => V3) => { let q = 0; for (const c of t) { const q0 = q; lettering(letters, c, 6, 0.24, (u, v, d) => at((q0 + u) * cap * k, 34.8 + v * cap, d)); q += W[c] + gap } }
    put('RUHR', (u, v, d) => [X1 - 0.75 - long('RUHR') + u, YS - 0.02 - d, v]); put('MUSEUM', (u, v, d) => [X1 + 0.02 + d, YS + 1.13 + u, v])
  }

  // ---- conveyor bridges -----------------------------------------------------
  /** A closed brick bridge from a to b (centre line), roof top za to zb, with a ribbon window under the eaves. */
  const conveyor = (a: P2, b: P2, za: number, zb: number, wide: number, depth: number, win: [number, number] | null, posts: number[]) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: P2 = [t[1], -t[0]], k = (zb - za) / l
    const f = (p: V3): V3 => [a[0] + t[0] * p[0] - n[0] * p[1], a[1] + t[1] * p[0] - n[1] * p[1], p[2] + za + k * p[0]], h = wide / 2
    const G: FacadeParts = { brick: moved(brick, f), steel: moved(steel, f), glass: moved(glass, f) }, st = G.steel, ro = moved(roof, f), sh = moved(shade, f)
    for (const s of [-1, 1]) {
      const v = s < 0 ? posts : posts.map((q) => l - q).reverse(), w = win && (s < 0 ? win : [l - win[1], l - win[0]])
      const cells = w ? [w[0], ...v.filter((q) => q > w[0] + 0.5 && q < w[1] - 0.5), w[1]] : []
      const wins = !w ? [] : detail ? cells.slice(1).map((c, i): Ribbon => ({ s0: cells[i] + 0.1, s1: c - 0.1, h0: -1.95, h1: -1.0, bars: Math.round((c - cells[i]) / 1.1) })) : [{ s0: w[0], s1: w[1], h0: -1.95, h1: -1.0 }]
      const a = (s < 0 ? [0, -h] : [l, h]) as P2, b = (s < 0 ? [l, -h] : [0, h]) as P2
      steelFacade({ brick: G.brick, steel: moved(conc, f), glass: G.glass }, a, b, -depth, -0.3, { win: wins }, detail)
      steelFacade({ brick: bin, steel: st, glass: bin }, a, b, -depth, -0.3, { v, h: detail ? [-0.93, -2.02, -depth + half] : [-depth + half], w: detail ? 0.12 : 0.2, d: 0.08 }, detail)
      const y = s * (h + 0.14), i = s * (h - 0.22)
      facet(st, [[0, y, -0.32], [l, y, -0.32], [l, y, 0], [0, y, 0]], [0, s, 0])
      facet(st, [[0, y, -0.32], [l, y, -0.32], [l, s * h, -0.32], [0, s * h, -0.32]], [0, 0, -1])
      facet(st, [[0, y, 0], [l, y, 0], [l, i, 0], [0, i, 0]], [0, 0, 1])
    }
    facet(ro, [[0, -h + 0.22, 0], [l, -h + 0.22, 0], [l, h - 0.22, 0], [0, h - 0.22, 0]], [0, 0, 1])
    facet(sh, [[0, -h, -depth], [l, -h, -depth], [l, h, -depth], [0, h, -depth]], [0, 0, -1])
    if (detail) { for (const q of posts) if (q > 1 && q < l - 1 && !(l > 60 && Math.abs(q - 34.05) < 0.5)) beam(sh, [q, -h + 0.12, -depth - 0.08], [q, h - 0.12, -depth - 0.08], 0.24, 0.3); for (let q = 6; q < l - 3; q += 7) box(moved(dark, f), q - 0.15, q + 0.15, -0.15, 0.15, -0.05, 0.4) }
  }
  const HX0 = 42.7, HX1 = 49.7, HY0 = -51.2, HY1 = -42.6, HT = 15.7, HB = 5.4
  conveyor([12.5, -47], [19.4, -47], 9.9, 9.9, 6.5, 3.6, null, detail ? [0.9, 6.8] : [])
  conveyor([19.4, -47], [HX0 + 0.05, -47], 9.9, 13.75, 6.5, 3.6, [0.6, 22.6], detail ? [0.1, 5.8, 11.6, 17.4] : [11.6])
  conveyor([46.2, HY1 - 0.05], [46.2, 26.2], 11.75, 37.0, 6, 4.3, [2.5, 62], detail ? bays(0.1, 68, 10) : bays(0.1, 68, 4))

  /** A steel portal in the plane through a and b: two tapering legs, a girder, haunches. */
  const portal = (a: P2, b: P2, top: number, leg: number, thick: number, haunch: number, p: Part) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: P2 = [t[1], -t[0]]
    const o: P2[] = [[0, 0], [leg * 0.75, 0], [leg, top - 0.8 - haunch], [leg + haunch * 0.75, top - 0.8], [l - leg - haunch * 0.75, top - 0.8], [l - leg, top - 0.8 - haunch], [l - leg * 0.75, 0], [l, 0], [l, top], [0, top]]
    for (const s of [1, -1]) plate(p, o, thick / 2, (u, v, w) => [a[0] + t[0] * u + n[0] * w * s, a[1] + t[1] * u + n[1] * w * s, v])
  }
  // the corner house on its four portals
  const pt = 0.5
  portal([HX0, HY0 + pt / 2], [HX1, HY0 + pt / 2], HB, 1.0, pt, 1.7, steel); portal([HX0, HY1 - pt / 2], [HX1, HY1 - pt / 2], HB, 1.0, pt, 1.7, steel)
  portal([HX1 - pt / 2, HY0 + pt], [HX1 - pt / 2, HY1 - pt], HB - 0.03, 0.9, pt, 1.7, steel); portal([HX0 + pt / 2, HY0 + pt], [HX0 + pt / 2, HY1 - pt], HB - 0.03, 0.9, pt, 1.7, steel)
  flat(shade, [[HX0, HY0], [HX1, HY0], [HX1, HY1], [HX0, HY1]], HB, false)
  const hh = detail ? [13.35, 11.75, 10.05, 8.05, 5.52] : [13.35, 11.75, 10.05, 8.05, 5.55], hw = (a: number, b: number): Win[] => [[a, b, 11.85, 13.25, detail ? 7 : 0], [a, b, 8.15, 9.95, detail ? 7 : 0]]
  wall(F, 'S', HY0, HX0, HX1, HB, HT - 0.1, [HX0 + half, HX1 - half], hh, hw(HX0 + 0.25, HX1 - 0.25))
  wall(F, 'E', HX1, HY0, HY1, HB, HT - 0.1, [HY0 + half, HY1 - half], hh, hw(HY0 + 0.8, HY1 - 2.4))
  wall(F, 'N', HY1, HX0, HX1, HB, HT - 0.1, [HX0 + half, HX1 - half], detail ? hh : [HB + 0.15], [])
  wall(F, 'W', HX0, HY0, HY1, HB, HT - 0.1, [HY0 + half, HY1 - half], detail ? hh : [HB + 0.15], [])
  copedRoof(steel, roof, [[HX0, HY0], [HX1, HY0], [HX1, HY1], [HX0, HY1]], HT)
  // supports of the bridges
  portal([19.6, -50.2], [19.6, -43.8], 6.4, 0.45, 0.4, 0.9, steel)
  const ty = -8.5, tx: P2 = [43.6, 48.8], tt = 11.75 + ((ty - HY1) * (37 - 11.75)) / (26.2 - HY1) - 4.25
  portal([tx[0] - 0.2, ty], [tx[1] + 0.2, ty], 6.1, 0.75, 0.6, 1.1, steel)
  for (const x of tx) beam(steel, [x, ty, 5.6], [x, ty, tt], 0.5, 0.5, [1, 0, 0], false)
  const lv = [6.1, 9.6, 13.1, 16.6, tt - 0.6]
  for (let i = 1; i < lv.length; i++) {
    const g = detail ? 0.22 : 0.32, m = (tx[0] + tx[1]) / 2
    beam(steel, [tx[0], ty, lv[i] - 0.1], [tx[1], ty, lv[i] - 0.1], 0.26, 0.26, [0, 0, 1], false)
    for (const x of tx) beam(steel, [m, ty, lv[i] - 0.15], [x, ty, lv[i - 1] + 0.1], g, g, [0, 1, 0], false)
  }

  // ---- the coking coal bunker the long bridge climbs to
  const [kx0, kx1, ky0, ky1] = [36.9, 56.2, 26.1, 40.9], KB = 29.4, KT = 39.6, e = 0.14
  const door = (a: number, b: number): Win => [a, b, 0, 5.6, detail ? 2 : 0]
  wall(C, 'S', ky0, kx0, kx1, 0, KB, [], [], [door(37.8, 42.4), door(44, 49), door(50.6, 54.3)], deep)
  wall(C, 'E', kx1, ky0, ky1, 0, 6.4, [], [], [door(28.2, 32.6), door(34.4, 38.7)], deep)
  wall(L, 'E', kx1, ky0, ky1, 6.4, KB, [], [], [[28, 32.8, 7.2, 9.0, detail ? 6 : 0], [34.4, 38.9, 7.2, 9.0, detail ? 6 : 0]], { frame: detail })
  wall(C, 'N', ky1, kx0, kx1, 0, KB, [], [], [door(37.8, 42.4), door(44, 49), door(50.6, 54.3)], deep)
  wall(C, 'W', kx0, ky0, ky1, 0, 6.4, [], [], [door(31.4, 33.8), door(34.9, 36.7)], deep)
  wall(L, 'W', kx0, ky0, ky1, 6.4, KB, [], [], [[31.7, 33.8, 6.9, 8.5, detail ? 3 : 0], [34.8, 36.7, 6.9, 8.5, detail ? 3 : 0]], { frame: detail })
  const kh = detail ? [37.55, 35.55, 33.9, 31.65, KB + half] : [37.55, 35.55, 33.9, 31.65, KB + 0.15], kb = (v: number[]): Win[] => [...band(v, 35.55, 37.55), ...band(v, 31.65, 33.9)]
  const kx = [kx0 - e + half, 43.0, 49.4, kx1 + e - half], ky = [ky0 - e + half, 31, 35.6, ky1 + e - half]
  wall(F, 'S', ky0 - e, kx0 - e, kx1 + e, KB, KT - 0.1, kx, kh, [...kb(kx.slice(2)), ...kb(kx.slice(0, 2))])
  wall(F, 'E', kx1 + e, ky0 - e, ky1 + e, KB, KT - 0.1, ky, kh, kb(ky)); wall(F, 'N', ky1 + e, kx0 - e, kx1 + e, KB, KT - 0.1, kx, kh, kb(kx)); wall(F, 'W', kx0 - e, ky0 - e, ky1 + e, KB, KT - 0.1, ky, kh, kb(ky))
  const ring: P2[] = [[kx0 - e, ky0 - e], [kx1 + e, ky0 - e], [kx1 + e, ky1 + e], [kx0 - e, ky1 + e]]
  flat(brick, ring, KB, false)
  copedRoof(steel, roof, ring, KT)
  // two low links towards the Wagenumlauf, cut 0.6 m short of it
  if (detail) for (const [y0, y1] of [[27.9, 31.1], [37.1, 40.3]]) {
    wall(F, 'S', y0, 34.5, kx0 + 0.05, 5.4, 9.9, [34.5 + half], [5.55], []); wall(F, 'N', y1, 34.5, kx0 + 0.05, 5.4, 9.9, [34.5 + half], [5.55], []); wall(F, 'W', 34.5, y0, y1, 5.4, 9.9, [y0 + half, y1 - half], [5.55], [])
    flat(brick, [[34.5, y0], [kx0 + 0.05, y0], [kx0 + 0.05, y1], [34.5, y1]], 5.4, false)
    copedRoof(steel, roof, [[34.5, y0], [kx0 + 0.05, y0], [kx0 + 0.05, y1], [34.5, y1]], 10.0)
  }
  // the brick annex along its south foot, on steel posts
  const [ax0, ax1, ay0, ay1] = [37.2, 56.3, 22.7, ky0 + 0.05]
  const ah = detail ? [5.55] : []
  wall(F, 'S', ay0, ax0, ax1, 5.4, 10.8, detail ? bays(ax0 + half, ax1 - half, 4) : [], ah, []); wall(F, 'E', ax1, ay0, ay1, 5.4, 10.8, [ay0 + half], ah, []); wall(F, 'W', ax0, ay0, ay1, 5.4, 10.8, [ay0 + half], ah, [])
  flat(brick, [[ax0, ay0], [ax1, ay0], [ax1, ay1], [ax0, ay1]], 5.4, false)
  copedRoof(steel, roof, [[ax0, ay0], [ax1, ay0], [ax1, ay1], [ax0, ay1]], 10.9)
  for (const x of bays(ax0 + 0.3, ax1 - 0.3, 4)) beam(steel, [x, ay0 + 0.3, 0], [x, ay0 + 0.3, 5.45], 0.45, 0.45, [1, 0, 0], false)

  // ---- the escalator: a dark steel trough under a glass hood ----------------
  const ax: P2 = [12.6, -24.5], u: P2 = [0.803, 0.596], END = 58.4
  const E = (s: number, t: number, z: number): V3 => [ax[0] + u[0] * s - u[1] * t, ax[1] + u[1] * s + u[0] * t, z]
  const top = (s: number) => 27.5 - 0.52 * Math.max(0, s - 9.3), mid = (s: number) => (s > 53.5 ? Math.max(0.9, top(s) - 2.2) : top(s) - 2.2), bot = (s: number) => Math.max(0, Math.min(22.9, 21.5 - 0.52 * (s - 9.3)))
  const S1 = 54.4, wb = 2.6, wt = 1.75, S0 = 4.5 // hood: wt at the roof, wb at the trough
  const cut = [S0, 9.3 - 1.4 / 0.52, 9.3, 49.4, S1], Nx = [-u[1], u[0]] as P2
  for (let i = 0; i + 1 < cut.length; i++) {
    const [a, b] = [cut[i], cut[i + 1]], dz = top(b) - top(a), dl = b - a
    for (const s of [1, -1]) facet(dark, [E(a, s * wb, a > 49 ? 0 : bot(a)), E(b, s * wb, bot(b)), E(b, s * wb, mid(b)), E(a, s * wb, mid(a))], [s * Nx[0], s * Nx[1], 0])
    if (a > 49) facet(dark, [E(a, -wb, 0), E(a, wb, 0), E(a, wb, bot(a)), E(a, -wb, bot(a))], [-u[0], -u[1], 0])
    if (a < 49) facet(dark, [E(a, -wb, bot(a)), E(b, -wb, bot(b)), E(b, wb, bot(b)), E(a, wb, bot(a))], [0, 0, -1])
    if (detail) {
      // what the glass shows: the dark deck and the two lit flights
      facet(dark, [E(a, -wb, mid(a) - 0.5), E(b, -wb, mid(b) - 0.5), E(b, wb, mid(b) - 0.5), E(a, wb, mid(a) - 0.5)], [-dz * u[0], -dz * u[1], dl])
      for (const s of [1, -1]) facet(dark, [E(a, s * wb, mid(a) - 0.5), E(b, s * wb, mid(b) - 0.5), E(b, s * wb, mid(b)), E(a, s * wb, mid(a))], [-s * Nx[0], -s * Nx[1], 0])
      for (const t of [-1.35, 1.35]) facet(orange, [E(a, t - 0.62, mid(a) - 0.2), E(b, t - 0.62, mid(b) - 0.2), E(b, t + 0.62, mid(b) - 0.2), E(a, t + 0.62, mid(a) - 0.2)], [-dz * u[0], -dz * u[1], dl])
      for (const t of [-1.35, 1.35]) for (const o of [-0.7, 0.7]) beam(dark, E(a, t + o, mid(a) + 0.05), E(b, t + o, mid(b) + 0.05), 0.12, 0.9)
    }
    for (const m of detail ? [1, -1] : [1]) for (const s of [1, -1]) facet(glass, [E(a, s * wb, mid(a)), E(b, s * wb, mid(b)), E(b, s * wt, top(b)), E(a, s * wt, top(a))], [s * m * Nx[0], s * m * Nx[1], 0.35 * m])
    // from above the glass shows the lit flights: open between its frames here, painted on in the low model
    if (!detail) for (const [t0, t1, p] of [[-wt, -0.6, orange], [-0.6, 0.6, dark], [0.6, wt, orange]] as [number, number, Part][]) facet(p, [E(a, t0, top(a)), E(b, t0, top(b)), E(b, t1, top(b)), E(a, t1, top(a))], [0, 0, 1])
  }
  // the flared entrance at the foot
  {
    const zt = top(S1), zm = mid(S1), w2 = 3.0
    if (!detail) facet(glass, [E(S1, -wt, zt), E(S1, wt, zt), E(END - 0.5, w2 - 0.2, 1.45), E(END - 0.5, -w2 + 0.2, 1.45)], [u[0], u[1], 0.7])
    for (const s of [1, -1]) {
      for (const m of detail ? [1, -1] : [1]) facet(glass, [E(S1, s * wt, zt), E(S1, s * wb, zm), E(END - 0.5, s * (w2 - 0.2), 1.45)], [s * m * Nx[0], s * m * Nx[1], 0.4 * m])
      facet(dark, [E(S1, s * wb, 0), E(END, s * w2, 0), E(END - 0.5, s * (w2 - 0.2), 1.45), E(S1, s * wb, zm)], [s * Nx[0], s * Nx[1], 0.1])
    }
    facet(dark, [E(END, -w2, 0), E(END, w2, 0), E(END - 0.5, w2 - 0.2, 1.45), E(END - 0.5, -w2 + 0.2, 1.45)], [u[0], u[1], 0.3])
    if (detail) {
      facet(dark, [E(S1, -wb, zm - 0.5), E(S1, wb, zm - 0.5), E(END - 0.5, w2 - 0.2, 1.45), E(END - 0.5, -w2 + 0.2, 1.45)], [0, 0, 1])
      for (const t of [-1.35, 1.35]) facet(orange, [E(S1, t - 0.62, zm - 0.2), E(S1, t + 0.62, zm - 0.2), E(END - 1.2, t + 0.62, 1.6), E(END - 1.2, t - 0.62, 1.6)], [0, 0, 1])
      for (const t of [-1, -0.33, 0.33, 1]) beam(dark, E(S1, t * wt, zt), E(END - 0.5, t * (w2 - 0.2), 1.45), 0.16, 0.16)
      for (const f of [0.35, 0.68]) { const w = wt + (w2 - 0.2 - wt) * f, s = S1 + (END - 0.5 - S1) * f, z = zt + (1.45 - zt) * f; beam(dark, E(s, -w, z), E(s, w, z), 0.14, 0.14) }
      beam(dark, E(S1, -wt - 0.1, zt), E(S1, wt + 0.1, zt), 0.26, 0.26)
    }
  }
  if (detail) {
    // frames of the hood, its edge tubes, and the vents along the ridge
    for (let s = 11; s < S1 - 1; s += 2.4) {
      for (const k of [1, -1]) beam(dark, E(s, k * wb, mid(s) - 0.02), E(s, k * wt, top(s)), 0.13, 0.13, [u[0], u[1], 0], false)
      beam(dark, E(s, -wt, top(s)), E(s, wt, top(s)), 0.13, 0.13, [0, 0, 1], false)
      if (Math.round((s - 11) / 2.4) % 5 !== 4 && s < S1 - 4) { const a = s + 0.35, b = s + 2.05; beam(dark, E(a, 0, top(a) + 0.12), E(b, 0, top(b) + 0.12), 1.3, 0.28) }
    }
    for (let i = 1; i + 1 < cut.length; i++) for (const k of [1, -1]) { beam(dark, E(cut[i], k * wt, top(cut[i])), E(cut[i + 1], k * wt, top(cut[i + 1])), 0.16, 0.16); beam(dark, E(cut[i], k * wb, mid(cut[i])), E(cut[i + 1], k * wb, mid(cut[i + 1])), 0.2, 0.2) }
  }
  // the landing box on the block's front
  const [lx, ly0, ly1] = [18.5, -26, -17.6]
  const lq: P2[] = [[X1 - 0.05, ly0], [lx, ly0], [lx, ly1], [X1 - 0.05, ly1]]
  for (let i = 0; i < 3; i++) {
    const [a, b] = [lq[i], lq[i + 1]], n: V3 = [b[1] - a[1], a[0] - b[0], 0]
    facet(dark, [[...a, 22.6], [...b, 22.6], [...b, 25.05], [...a, 25.05]] as V3[], n)
    if (detail) { facet(dark, [[...a, 24.5], [...b, 24.5], [...b, 25.05], [...a, 25.05]] as V3[], [-n[0], -n[1], 0]); for (const m of [n, [-n[0], -n[1], 0] as V3]) facet(glass, [[...a, 25.05], [...b, 25.05], [...b, 27.65], [...a, 27.65]] as V3[], m); beam(dark, [...a, 27.65], [...b, 27.65], 0.16, 0.16); beam(dark, [...a, 24.9], [...b, 24.9], 0.16, 0.2); for (const f of i === 1 ? [0, 0.33, 0.67, 1] : [0.5]) { const p: P2 = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; beam(dark, [...p, 24.9], [...p, 27.6], 0.15, 0.15, [1, 0, 0], false) } }
    else facet(glass, [[...a, 25.05], [...b, 25.05], [...b, 27.65], [...a, 27.65]] as V3[], n)
  }
  flat(dark, lq, 22.6, false); if (detail) flat(dark, lq, 24.5)
  flat(dark, lq, 27.65)
  // its feet: a column with two raking struts, and the steel stair behind
  for (const [s, w] of [[17, 1.1], [11.8, 0.7], [22.5, 0.7]]) beam(dark, E(17, 0, s === 17 ? 0 : 0.6), E(s, 0, bot(s) + 0.3), w, w, Nx.concat(0) as unknown as V3, false)
  beam(dark, E(20, 0, 0.6), E(33.5, 0, bot(33.5) + 0.2), 1.7, 0.45)
  if (detail) for (const t of [-0.8, 0.8]) beam(dark, E(20.3, t, 1.6), E(31.5, t, bot(33.5) + 0.2), 0.09, 0.09)

  // ---- the corner house's outside stair
  if (detail) {
    const y0 = HY0 - 1.35, y1 = HY0 - 0.25, y2 = HY0 - 2.5
    const flight = (xa: number, za: number, xb: number, zb: number, ya: number, yb: number) => {
      const n = 14
      for (const y of [ya, yb]) { beam(steel, [xa, y, za], [xb, y, zb], 0.09, 0.3); beam(steel, [xa, y, za + 1], [xb, y, zb + 1], 0.08, 0.08); for (const f of [0.02, 0.34, 0.66, 0.98]) beam(steel, [xa + (xb - xa) * f, y, za + (zb - za) * f], [xa + (xb - xa) * f, y, za + (zb - za) * f + 1], 0.08, 0.08, [0, 1, 0], false) }
      for (let i = 0; i <= n; i++) { const x = xa + ((xb - xa) * i) / n, z = za + ((zb - za) * i) / n; box(steel, x - 0.14, x + 0.14, ya + 0.04, yb - 0.04, z - 0.03, z + 0.05) }
    }
    flight(42.6, 11.0, 48.2, 6.0, y0, y1); flight(48.2, 5.9, 41.8, 0.7, y2, y0 - 0.06)
    box(steel, 41.2, 42.6, y0, HY0 - 0.02, 10.9, 11.05); box(steel, 48.2, 49.5, y2, HY0 - 0.02, 5.85, 6.0)
    railing(steel, [[42.6, y0 + 0.05, 11], [41.25, y0 + 0.05, 11], [41.25, HY0 - 0.1, 11]], { gap: 1.4 }); railing(steel, [[48.2, y2 + 0.05, 5.95], [49.45, y2 + 0.05, 5.95], [49.45, HY0 - 0.1, 5.95]], { gap: 1.4 })
    for (const x of [48.4, 49.3]) beam(steel, [x, y2 + 0.15, 0], [x, y2 + 0.15, 5.9], 0.2, 0.2, [1, 0, 0], false)
    beam(steel, [41.5, y0 + 0.1, 10.9], [42.75, y0 + 0.9, 9.6], 0.14, 0.14)
  }

  const signAt = (p: V3) => detail && p[2] > 34.7 && p[2] < 36.6 && (p[1] < YS - 0.01 || (p[0] > X1 + 0.01 && p[0] < X1 + 1 && p[1] < -38))
  const near = (p: V3) => p[0] > 13 && p[1] > -24 && p[1] < 22 // where the escalator's light falls
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: steel, material: { ...ZOLLVEREIN.steel, floodlight: (p) => (near(p) ? 0.3 : 0.06) } },
    { part: brick, material: { ...finish('kohlenwaesche-brick', 0x74503f), floodlight: (p, n) => (n[2] > 0.5 ? 0 : n[2] < -0.5 && near(p) ? 0.6 : 0.08) } },
    { part: conc, material: { ...finish('zollverein-concrete', 0xc6c2b8), floodlight: (p, n) => (signAt(p) ? 1 : n[2] > 0.5 ? 0 : p[2] < 17 && n[0] > 0.5 ? 0.3 : 0.1) } },
    { part: glass, material: finish('window-pale', 0x8b9dab, 0.4) },
    { part: dark, material: finish('kohlenwaesche-dark-steel', 0x434d57, 0.6) },
    { part: orange, material: finish('neon-escalator', 0xe8602c) },
  ]
  return list.filter((p) => p.part.triangles)
}

if (import.meta.main) for (const [detail, file, maxT, maxB] of [[false, 'essen-zollverein-kohlenwaesche', 6500, 250_000], [true, 'essen-zollverein-kohlenwaesche.detail', 40_000, 1_500_000]] as [boolean, string, number, number][]) {
  const parts = build(detail), tris = () => parts.reduce((n, p) => n + p.part.triangles, 0), t0 = tris()
  console.log(file, t0, parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
  closeUp(parts, roomFor(t0, maxT, writeGlb('size', parts).length, maxB))
  const glb = writeGlb('essen-zollverein-kohlenwaesche', parts, { license: 'CC0-1.0' })
  writeFileSync(new URL(`../models/${file}.glb`, import.meta.url), glb)
  console.log(file, t0, '->', tris(), 'triangles', glb.length, 'bytes')
}
