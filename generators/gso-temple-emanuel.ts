/**
 * Temple Emanuel, 713 North Greene Street, Greensboro, North Carolina: the
 * congregation's synagogue in Fisher Park. Hobart Upjohn of New York; corner
 * stone 1923, in use 1924, dedicated June 1925. Original procedural geometry,
 * CC0-1.0.
 *
 *   bun generators/gso-temple-emanuel.ts
 *
 * Writes the low and the detail model, and exports the serif capitals that
 * gso-st-benedict.ts uses too. Frame: x along the hall to its portico (east,
 * bearing 3.25), y north, metres about 36.08124, -79.79135.
 *
 * PLAN: OSM outline way/1536609515 (hall, link, long wing, south wing) for the
 *   position; NC OneMap aerials of three years for the roofs. The aerials lie
 *   1.2 m north of OSM here, by the same amount for the whole building, so
 *   shapes are theirs and the place is OSM's.
 * HEIGHTS: camera fit of four photos solved together (front, north-east
 *   corner, courtyard twice), 60 points, residuals mostly under 4 px. Above
 *   the courtyard lawn: porch floor 1.5, column tops 8.42, eaves 9.6, gable
 *   13.1, wing eaves 5.6 and ridge 8.5; each +/- 0.4, less between each other.
 *   No lidar covers Greensboro and no published height was found.
 * COUNTED: six columns, wider apart in the middle; four pilasters; four arched
 *   windows a side in the hall and in the wing; eight marble steps.
 * MIRRORED: the hall's flanks; both are photographed, except the south-east
 *   corner behind a magnolia, drawn as the north-east one.
 * SIGN: the marble name slab on the lawn is the building's own, lettered in
 *   its traced capitals (this goes beyond "Famous signs" in STYLE.md). Placed
 *   by resecting the photo that shows it; the aerials of 2012-15 and the
 *   latest show it in the same spot.
 * TERRAIN: the model stands on the ground at the lawn sign, the lowest it
 *   touches; the foot of the steps then meets the map's ground there. The rear
 *   side door's sill is hidden by a hedge and set just over that ground.
 * ESTIMATED: the west end of the hall, the south wing (its north wall is seen
 *   from afar through the portico: three windows, eaves and ridge read there),
 *   the low flat block in the north-west corner (4 m).
 * NOT SEEN, left plain: the west and south sides of the wings.
 * LEFT OUT: hedges, basement windows and stair below the lawn, downpipes in
 *   the low model, the lace of the window grilles beside the door.
 * METAL: none; the ironwork is painted black and the roofs are slate-grey
 *   shingles.
 *
 * PHOTOS (evidence), Warren LeMay, CC0 (11 Oct 2019),
 *   https://commons.wikimedia.org/wiki/File:Temple_Emmanuel,_Fisher_Park,_
 *   Greensboro,_NC_(...).jpg:
 *   48987484653, 48987486523, 48988042646, 48988043361, 48988046486,
 *   48988239367, 48988240447, 48988241937
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Facts: https://synagoguesofthesouth.charleston.edu/synagogues/greensboro-nc-temple-emanuel-1924/
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { band, pierced, reveal, round, square } from './gso-market-street-church'
import { rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import { strokes, type Pt } from './lettering'
import type { Part, V3 } from './mesh'
import { PALETTE, finish } from './palette'

// ---- Shared with gso-st-benedict.ts

/** Walls whose `s` runs along the frame's axis: x for south, -x for north, y for east, -y for west. */
export const south = (k: Kit, y: number) => k.wall([0, y], [1, y])
export const north = (k: Kit, y: number) => k.wall([0, y], [-1, y])
export const east = (k: Kit, x: number) => k.wall([x, 0], [x, 1])
export const west = (k: Kit, x: number) => k.wall([x, 0], [x, -1])

/** Roman capitals: [width, strokes, serifs as (u, v) of their middles]. Heights are 1. */
const bowl = (x: number, r: number, z0: number, z1: number): Pt[] => Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 6, m = (z1 - z0) / 2; return [x + r * Math.cos(a), z0 + m + m * Math.sin(a)] })
const ring = (r: number, a0: number, a1: number, n: number): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [r + r * Math.cos(a), 0.5 + 0.5 * Math.sin(a)] })
const GLYPHS: Record<string, [number, Pt[][], Pt[]]> = {
  A: [0.84, [[[0, 0], [0.42, 1], [0.84, 0]], [[0.17, 0.36], [0.67, 0.36]]], [[0, 0], [0.84, 0]]],
  B: [0.56, [[[0, 0], [0, 1], ...bowl(0.26, 0.24, 0.53, 1).reverse(), [0, 0.53]], [[0, 0], ...bowl(0.28, 0.28, 0, 0.53)]], []],
  C: [0.8, [ring(0.43, 0.8, 2 * Math.PI - 0.8, 10)], []],
  D: [0.74, [[[0, 0], [0, 1], ...bowl(0.28, 0.46, 0, 1).reverse(), [0, 0]]], []],
  E: [0.5, [[[0.5, 0.86], [0.5, 1], [0, 1], [0, 0], [0.52, 0], [0.52, 0.14]], [[0, 0.52], [0.4, 0.52]]], []],
  H: [0.76, [[[0, 0], [0, 1]], [[0.76, 0], [0.76, 1]], [[0, 0.52], [0.76, 0.52]]], [[0, 0], [0, 1], [0.76, 0], [0.76, 1]]],
  I: [0, [[[0, 0], [0, 1]]], [[0, 0], [0, 1]]],
  L: [0.5, [[[0, 1], [0, 0], [0.5, 0], [0.5, 0.16]]], [[0, 1]]],
  M: [0.92, [[[0, 0], [0.1, 1], [0.46, 0.1], [0.82, 1], [0.92, 0]]], [[0, 0], [0.92, 0]]],
  N: [0.76, [[[0, 0], [0, 1], [0.76, 0], [0.76, 1]]], [[0, 0], [0.76, 1]]],
  O: [0.9, [ring(0.45, 0, 2 * Math.PI, 14)], []],
  P: [0.52, [[[0, 0], [0, 1], ...bowl(0.26, 0.26, 0.46, 1).reverse(), [0, 0.46]]], [[0, 0]]],
  R: [0.62, [[[0, 0], [0, 1], ...bowl(0.26, 0.26, 0.48, 1).reverse(), [0, 0.48]], [[0.26, 0.48], [0.62, 0]]], [[0, 0], [0.62, 0]]],
  S: [0.48, [[[0.45, 0.82], [0.36, 0.98], [0.2, 1], [0.04, 0.88], [0.05, 0.68], [0.24, 0.53], [0.44, 0.38], [0.46, 0.15], [0.3, 0.01], [0.12, 0.02], [0, 0.18]]], []],
  T: [0.72, [[[0, 0.86], [0, 1], [0.72, 1], [0.72, 0.86]], [[0.36, 1], [0.36, 0]]], [[0.36, 0]]],
  U: [0.74, [[[0, 1], [0, 0.32], [0.1, 0.08], [0.37, 0], [0.64, 0.08], [0.74, 0.32], [0.74, 1]]], [[0, 1], [0.74, 1]]],
}
/** Faces of a line of serif capitals filling s0..s1 at height h. */
export function roman(p: Part, w: Wall, text: string, s0: number, s1: number, z: number, h: number, d: number, weight = 0.13) {
  const gap = 0.26, space = 0.42
  let at = 0
  const runs = [...text].flatMap((c) => { if (c === ' ') { at += space; return [] } const x = at; at += GLYPHS[c][0] + gap; return [[x, GLYPHS[c]] as const] })
  const f = (s1 - s0) / (at - gap)
  for (const [x, [, paths, feet]] of runs) {
    const at = (u: number, v: number): V3 => w.p(s0 + (x + u) * f, z + weight * h * 0.5 + v * h * (1 - weight), d)
    // Stroke width is in cap heights, whatever the letters' set width is.
    const real = (q: Pt[]): Pt[] => q.map(([u, v]) => [(u * f) / h, v])
    const place = (u: number, v: number): V3 => at((u * h) / f, v)
    strokes(p, paths.map(real), { width: weight, depth: 0, flat: true, place })
    if (feet.length) strokes(p, feet.map(([u, v0]): Pt[] => { const v = v0 <= 0 ? v0 - weight / 4 : v0 >= 1 ? v0 + weight / 4 : v0; return [[(u * f) / h - 0.15, v], [(u * f) / h + 0.15, v]] }), { width: weight * 0.5, depth: 0, flat: true, place })
  }
}

// ---- The temple

const Z0 = -0.75
const HX0 = -8.4, HX1 = 21.96, FX = 24.58, YA = 17.49, HW = 5.97
const FLOOR = 1.5, SOFFIT = 8.42, EAVE = 9.6, RIDGE = 13.09, HK = 6.71
const COLS = [1.34, 3.59, 5.72], CX = 24.28
const BAYS = [5.18, 9.05, 12.92, 16.79]

function build(detail: boolean) {
  const base = {
    brick: finish('red-brick', 0xa0736a), marble: finish('marble', 0xe6e2d8, 0.7), white: finish('white-wood', 0xf3f4f3),
    roof: finish('slate-roof', 0x8a94a3), window: { ...PALETTE.window, color: 0x55657a }, dark: finish('dark-iron', 0x3f4247),
  }
  const k = new Kit(detail ? { ...base, pink: finish('pink-brick', 0xb3857d), shade: finish('relief-shade', 0xc3c9d2), stucco: finish('stucco', 0xc2c1ba), lantern: finish('neon-lantern', 0xf0d9a8, 0.6) } : base, 'brick', detail)
  if (!detail) Object.assign(k.parts, { pink: k.parts.brick, shade: k.parts.roof, stucco: k.parts.marble, lantern: k.parts.dark })
  const P = k.parts, V = (x: number, y: number, z: number): V3 => [x, y, z], n = detail ? 10 : 5
  const [S, N] = [YA - HW, YA + HW]

  /** A white sash window, round-headed or square: frame, glass set back and its main bars. */
  const sash = (w: Wall, s: number, h: number, z0: number, z1: number, o: { arch?: boolean; wall?: string; key?: number; ears?: boolean; bars?: number } = {}) => {
    const shape = o.arch ? round : square, t = 0.13, m = o.wall ?? 'brick', out = shape(s, h, z0, z1, n), glass = shape(s, h - t, z0 + t, z1 - t, n)
    if (!detail) { pierced(P.white, w, out, [], 0.03); pierced(P.window, w, glass, [], 0.06) }
    else {
      reveal(P[m], w, out, -0.08, 0); pierced(P.white, w, out, [glass], -0.08); reveal(P.white, w, glass, -0.16, -0.08); pierced(P.window, w, glass, [], -0.16)
      const g = h - t, mid = z0 + (z1 - z0) * 0.4, rise = o.arch ? g : 0
      w.rect('white', s - g, s + g, mid - 0.05, mid + 0.05, -0.12)
      for (let i = 1; i < (o.bars ?? 3); i++) { const u = -g + (2 * g * i) / (o.bars ?? 3); w.rect('white', s + u - 0.022, s + u + 0.022, z0 + t, z1 - t - rise + (o.arch ? Math.sqrt(g * g - u * u) - 0.02 : 0), -0.14) }
      if (o.arch) for (const z of [z0 + t + (mid - z0 - t) / 2, mid + (z1 - t - rise - mid) / 2, z1 - t - rise]) w.rect('white', s - g, s + g, z - 0.02, z + 0.02, -0.14)
    }
    w.block('white', s - h - 0.08, s + h + 0.08, z0 - 0.14, z0, 0, detail ? 0.1 : 0.06, detail)
    if (o.key) plate(P.white, w, [[s - 0.08, z1], [s + 0.08, z1], [s + 0.13, z1 + o.key], [s - 0.13, z1 + o.key]], 0.06, detail ? 0 : 0.06)
    if (o.ears && detail) for (const e of [-1, 1]) w.block('white', s + e * (h + 0.12) - 0.12, s + e * (h + 0.12) + 0.12, z1 - h - 0.1, z1 - h + 0.08, 0, 0.06)
    return out
  }
  /** Eave, ridge and far eave of a gabled roof along an axis, its slopes only. */
  const slopes = (a: V3[], b: V3[]) => { P.roof.quad(a[0], a[1], a[2], a[3]); P.roof.quad(b[0], b[1], b[2], b[3]) }

  // ---- Hall
  for (const e of [-1, 1]) {
    const w = e < 0 ? south(k, S) : north(k, N), s = (x: number) => -e * x, holes: Pt[][] = [], m = 'brick'
    for (const x of BAYS) holes.push(sash(w, s(x), 0.8, 2.56, 6.62, { arch: true, key: 0.42, ears: true, bars: 4 }))
    for (const x of [2.1, 19.92]) {
      if (e > 0 && x < 3) continue
      holes.push(sash(w, s(x), 0.36, 2.5, 4.2)); w.block('white', s(x) - 0.34, s(x) + 0.34, 5.3, 6.3, 0, 0.05)
    }
    const cut = e > 0 ? 1.13 : HX0, ends = [s(cut), s(HX1)].sort((a, b) => a - b), rear: Pt[][] = []
    pierced(P[m], w, square((ends[0] + ends[1]) / 2, (ends[1] - ends[0]) / 2, Z0, 8.96), detail ? holes : [])
    if (e > 0) {
      // Rear part, of pinker brick: a louvre, an oval over the side door, and windows on two floors.
      rear.push(sash(w, 0, 0.43, 2.05, 4.05, { wall: 'pink' }), sash(w, 4.7, 0.45, 1.95, 3.95, { wall: 'pink' }), sash(w, 4.7, 0.45, 5.8, 7.35, { wall: 'pink' }))
      w.rect('dark', -0.27, 0.27, 5.95, 7.6, 0.03); if (detail) w.block('white', -0.36, 0.36, 5.82, 5.95, 0, 0.08, true)
      const oval: Pt[] = Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n; return [2.25 + 0.38 * Math.cos(a), 6.92 + 0.56 * Math.sin(a)] })
      pierced(P.white, w, oval, [], 0.04); pierced(P.window, w, oval.map(([a, b]): Pt => [2.25 + (a - 2.25) * 0.72, 6.92 + (b - 6.92) * 0.8]), [], 0.06)
      pierced(P.white, w, round(2.25, 0.58, 1.2, 4.2, n), [], 0.05); pierced(P.window, w, [[1.8, 3.62], [2.7, 3.62], ...round(2.25, 0.45, 3, 4.07, n).slice(3, -1)], [], 0.07)
      plate(P.white, w, [[2.17, 4.2], [2.33, 4.2], [2.38, 4.6], [2.12, 4.6]], 0.06); w.block('marble', 1.5, 3, Z0, 1.2, 0, 0.7)
      pierced(P.pink, w, square((-1.13 - HX0) / 2, (-HX0 + 1.13) / 2, Z0, 8.96), detail ? rear : [])
    }
    if (detail) for (const x of e < 0 ? [3.1, 18.86] : [1.13, 6.4 - 12.8, 18.86]) w.block('dark', s(x) - 0.06, s(x) + 0.06, 0.2, SOFFIT, 0, 0.12)
    if (detail) for (const x of BAYS) band(P.dark, w, round(s(x), 0.8, 5.82, 6.62, n), round(s(x), 0.8, 5.82, 6.62, n).map(([a, b], i): Pt => (i < 2 ? [a, b] : [s(x) + (a - s(x)) * 1.03, 5.82 + (b - 5.82) * 1.03])), 0.01)
  }
  west(k, HX0).rect('brick', -N, -S, Z0, 8.96)

  // ---- Entablature all round, pediments and roof
  const body = rect(HX0, FX, S, N)
  k.course(body, detail ? [[0, 8.94], [0.14, 8.98], [0.14, 9.14], [0.2, 9.18], [0.2, 9.32], [0.6, 9.34], [0.6, 9.46], [HK - HW, EAVE], [0, EAVE]] : [[0, 8.94], [0.2, 9.3], [0.6, 9.34], [HK - HW, EAVE], [0, EAVE]], 'white')
  k.course(rect(HX1, FX, S, N), detail ? [[0, SOFFIT], [0.03, SOFFIT], [0.03, 8.62], [0.08, 8.66], [0.08, 8.98]] : [[0, SOFFIT], [0.05, SOFFIT], [0.05, 8.98]], 'white')
  if (detail) {
    k.course(body, [[0.15, 9.0], [0.15, 9.12]], 'shade')
    // Modillions, at their real spacing on the front and every other one along the sides.
    const f = east(k, FX), tooth = (w: Wall, s: number) => { w.rect('white', s - 0.09, s + 0.09, 9.2, 9.33, 0.5); w.cross('shade', s - 0.09, 9.2, 9.33, 0.2, 0.5, false); w.cross('shade', s + 0.09, 9.2, 9.33, 0.2, 0.5, true); w.level('shade', s - 0.09, s + 0.09, 9.2, 0.2, 0.5, false) }
    for (let i = 0; i < 31; i++) tooth(f, YA + (i - 15) * 0.41)
    for (const w of [south(k, S), north(k, N)]) for (let i = 0; i < 40; i++) { const x = FX - 0.2 - i * 0.82; tooth(w, w.u[0] * x) }
  }
  P.white.quad(V(HX1, S, SOFFIT), V(HX1, N, SOFFIT), V(FX, N, SOFFIT), V(FX, S, SOFFIT))
  const g = (y: number) => RIDGE - ((RIDGE - EAVE) * Math.abs(y)) / HK
  for (const [w, c, face] of [[east(k, FX), YA, 1], [west(k, HX0), -YA, 0]] as const) {
    plate(P.white, w, [[c - HW, EAVE], [c + HW, EAVE], [c, g(0) - 0.25]], 0)
    for (const e of [-1, 1]) {
      plate(P.white, w, [[c + e * (HK - 0.06), EAVE], [c, RIDGE - 0.03], [c, RIDGE - 0.36], [c + e * (HK - 0.7), EAVE]], HK - HW - 0.02, 0)
      if (detail && face) {
        plate(P.white, w, [[c + e * (HK - 0.7), EAVE], [c, RIDGE - 0.36], [c, RIDGE - 0.75], [c + e * (HK - 1.45), EAVE]], 0.12, 0)
        plate(P.shade, w, [[c + e * (HK - 1.18), EAVE], [c, RIDGE - 0.61], [c, RIDGE - 0.72], [c + e * (HK - 1.39), EAVE]], 0.13)
        for (let i = 0; i < 14; i++) { const y = 0.21 + i * 0.41, z = g(y) - 0.38; plate(P.white, w, [[c + e * y - 0.09, z - 0.13 + 0.047 * e], [c + e * y + 0.09, z - 0.13 - 0.047 * e], [c + e * y + 0.09, z - 0.047 * e], [c + e * y - 0.09, z + 0.047 * e]].map(([a, b]): Pt => [a, b]), 0.48); P.shade.quad(w.p(c + e * y - 0.09, z - 0.13 + 0.047 * e, 0.12), w.p(c + e * y + 0.09, z - 0.13 - 0.047 * e, 0.12), w.p(c + e * y + 0.09, z - 0.13 - 0.047 * e, 0.48), w.p(c + e * y - 0.09, z - 0.13 + 0.047 * e, 0.48)) }
      }
    }
  }
  const [rx0, rx1] = [HX0 - (HK - HW), FX + HK - HW]
  slopes([V(rx0, YA - HK, EAVE), V(rx1, YA - HK, EAVE), V(rx1, YA, RIDGE), V(rx0, YA, RIDGE)], [V(rx1, YA + HK, EAVE), V(rx0, YA + HK, EAVE), V(rx0, YA, RIDGE), V(rx1, YA, RIDGE)])
  {
    // Star of David in rays on an oval, in relief: drawn a shade darker, as its shadows make it.
    const w = east(k, FX), c = 10.8, oval = (f: number, m: number): Pt[] => Array.from({ length: m }, (_, i) => { const a = (i * 2 * Math.PI) / m; return [YA + 0.84 * f * Math.cos(a), c + 0.6 * f * Math.sin(a)] })
    if (detail) { band(P.shade, w, oval(0.94, 24), oval(1, 24), 0.04, 0.04, true); for (let i = 0; i < 28; i++) { const a = ((i + 0.5) * 2 * Math.PI) / 28, r = [0.86, 0.74][i % 2]; strokes(P.shade, [[[0.45 * Math.cos(a) * 0.84 / 0.72, 0.43 * Math.sin(a)], [0.84 * r * Math.cos(a), 0.6 * r * Math.sin(a)]]], { width: 0.035, depth: 0, flat: true, place: (u, v) => w.p(YA + u, c + v, 0.03) }) } }
    const star = (e: number): Pt[] => [90, 210, 330, 90].map((q) => [0.4 * Math.cos((q * Math.PI) / 180), e * 0.4 * Math.sin((q * Math.PI) / 180)])
    strokes(P.shade, [star(1), star(-1)], { figure: true, width: detail ? 0.07 : 0.1, depth: 0, flat: true, place: (u, v) => w.p(YA + u, c + v, 0.05) })
  }
  k.box(rect(-4.5, -3.5, 11.8, 12.8), 8.4, 13.1, 'brick'); k.box(rect(-4.58, -3.42, 11.72, 12.88), 13.1, 13.3, 'dark', 'dark', true)

  // ---- Portico: marble floor and steps, six columns, the wall behind
  {
    const w = east(k, HX1), H = 5.1, y0 = S - 0.1, y1 = N + 0.1
    k.box([[HX1, y0], [26, y0], [26, YA - H], [25, YA - H], [25, YA + H], [26, YA + H], [26, y1], [HX1, y1]], Z0, FLOOR, 'marble')
    for (let i = 1; i <= 8; i++) {
      const x = 25 + 0.35 * (i - 1), z = FLOOR - 0.155 * i, r = rect(x, x + 0.35, YA - H, YA + H)
      P.marble.quad(V(x, YA - H, z), V(x + 0.35, YA - H, z), V(x + 0.35, YA + H, z), V(x, YA + H, z)); k.wall(r[1], r[2]).rect('marble', 0, 2 * H, i === 8 ? Z0 : z - 0.155, z)
      if (x >= 26 - 1e-6 || x + 0.35 > 26) { const a = Math.max(x, 26); k.wall([a, YA - H], r[1]).rect('marble', 0, x + 0.35 - a, Z0, z); k.wall(r[2], [a, YA + H]).rect('marble', 0, x + 0.35 - a, Z0, z) }
      if (detail) k.wall([x + 0.351, YA - H], [x + 0.351, YA + H]).rect('shade', 0, 2 * H, z - 0.03, z)
    }
    for (const e of [-1, 1]) for (const o of COLS) {
      const y = YA + e * o, c: XY = [CX, y], q = (r: number) => rect(CX - r, CX + r, y - r, y + r)
      k.box(q(0.34), FLOOR, FLOOR + 0.12, 'marble')
      turned(P.marble, c, detail ? [[0.33, 1.62], [0.34, 1.68], [0.33, 1.74], [0.29, 1.78], [0.3, 1.84], [0.265, 1.88], [0.262, 4], [0.222, 7.66], [0.25, 7.69], [0.25, 7.74], [0.222, 7.77], [0.24, 7.97], [0.29, 8.0], [0.24, 8.05], [0.265, 8.2], [0.32, 8.3]] : [[0.31, 1.62], [0.265, 1.86], [0.225, 7.7], [0.32, 8.3]], detail ? 12 : 8, false)
      if (detail) for (let i = 0; i < 8; i++) { const a = ((i + 0.5) * Math.PI) / 4, u = [Math.cos(a), Math.sin(a)], b = (r: number, t: number, z: number): V3 => V(CX + r * u[0] - t * u[1], y + r * u[1] + t * u[0], z); P.shade.tri(b(0.275, -0.06, 7.98), b(0.275, 0.06, 7.98), b(0.24, 0, 7.8)) }
      k.box(q(0.32), 8.29, SOFFIT, 'marble', 'marble', true)
    }
    for (const e of [-1, 1]) for (const o of [5.72, 3.55]) { const y = YA + e * o; w.block('marble', y - 0.23, y + 0.23, FLOOR, 7.8, 0, 0.14); if (detail) { w.block('marble', y - 0.27, y + 0.27, FLOOR, 1.85, 0.14, 0.19); P.marble.quad(w.p(y - 0.23, 7.8, 0.14), w.p(y + 0.23, 7.8, 0.14), w.p(y + 0.31, 8.3, 0.3), w.p(y - 0.31, 8.3, 0.3)) } w.block('marble', y - 0.32, y + 0.32, detail ? 8.3 : 7.8, SOFFIT, 0, 0.3, true) }
    // The door under its fanlight, and a grilled window either side.
    const arch = round(YA, 1.2, FLOOR, 7.12, detail ? 14 : 8), holes: Pt[][] = [arch]
    if (detail) {
      const fan: Pt[] = [[YA - 1.04, 5.92], [YA + 1.04, 5.92], ...round(YA, 1.04, 5, 6.96, 14).slice(3, -1)], d = -0.12
      reveal(P.white, w, arch, d); pierced(P.white, w, arch, [fan], d); reveal(P.white, w, fan, d - 0.1, d); pierced(P.window, w, fan, [], d - 0.1)
      const bars: Pt[][] = Array.from({ length: 5 }, (_, i) => { const a = ((i + 1) * Math.PI) / 6; return [[0, 0], [1.03 * Math.cos(a), 1.03 * Math.sin(a)]] })
      bars.push(Array.from({ length: 9 }, (_, i): Pt => { const a = (i * Math.PI) / 8; return [0.55 * Math.cos(a), 0.55 * Math.sin(a)] }))
      strokes(P.white, bars, { figure: true, width: 0.045, depth: 0, flat: true, place: (u, v) => w.p(YA + u, 5.92 + v, d - 0.07) })
      w.rect('shade', YA - 0.012, YA + 0.012, FLOOR, 5.24, d + 0.02); w.rect('shade', YA - 1.14, YA + 1.14, 5.24, 5.28, d + 0.02)
      for (const e of [-1, 1]) for (const [a, b] of [[1.72, 2.2], [2.32, 2.55], [2.7, 4.35], [4.55, 5.05]]) band(P.shade, w, square(YA + e * 0.58, 0.36, a, b), square(YA + e * 0.58, 0.4, a - 0.04, b + 0.04), d + 0.02, d + 0.02, true)
      for (let i = 0; i < 6; i++) w.rect('shade', YA - 1.02 + i * 0.37, YA - 0.86 + i * 0.37, 5.42, 5.66, d + 0.02)
      band(P.pink, w, arch.slice(2), arch.slice(2).map(([a, b]): Pt => [YA + (a - YA) * 1.28, 5.92 + (b - 5.92) * 1.28]), 0.01, 0.01, 'line')
      // Hanging lantern of black iron.
      const l: XY = [23.25, YA]; turned(P.lantern, l, [[0.13, 5.85], [0.13, 6.42]], 6, false); turned(P.dark, l, [[0.02, 5.6], [0.17, 5.78], [0.17, 5.85], [0.1, 5.85]], 6, false); turned(P.dark, l, [[0.18, 6.42], [0.18, 6.48], [0.06, 6.75], [0.012, 6.8], [0.012, SOFFIT]], 6, false)
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, x = l[0] + 0.155 * Math.cos(a), y = l[1] + 0.155 * Math.sin(a); k.box(rect(x - 0.012, x + 0.012, y - 0.012, y + 0.012), 5.85, 6.42, 'dark') }
    } else { pierced(P.white, w, arch, [], 0.03); pierced(P.window, w, [[YA - 1.0, 5.94], [YA + 1.0, 5.94], ...round(YA, 1.0, 5, 6.94, 8).slice(3, -1)], [], 0.06) }
    plate(P.marble, w, [[YA - 0.1, 7.1], [YA + 0.1, 7.1], [YA + 0.16, 7.64], [YA - 0.16, 7.64]], 0.08, detail ? 0 : 0.08)
    for (const e of [-1, 1]) {
      const y = YA + e * 2.5; holes.push(sash(w, y, 0.38, 2.68, 4.28))
      if (detail) strokes(P.white, [[[-0.24, 2.85], [0.24, 3.45], [-0.24, 4.05]], [[0.24, 2.85], [-0.24, 3.45], [0.24, 4.05]], [[-0.24, 2.92], [0.24, 2.92]], [[-0.24, 4.0], [0.24, 4.0]]], { figure: true, width: 0.035, depth: 0, flat: true, place: (u, v) => w.p(y + u, v, -0.05) })
    }
    pierced(P.brick, w, square(YA, HW, Z0, SOFFIT), detail ? holes : [])
    if (detail) {
      // Black handrails on the steps.
      for (const o of [-5.0, -2.75, 2.75, 5.0]) {
        const y = YA + o, top = (x: number) => (x < 25 ? 2.35 : 2.35 - 0.443 * (x - 25)), X = [24.7, 25, 26.4, 27.8]
        for (const x of X) k.box(rect(x - 0.02, x + 0.02, y - 0.02, y + 0.02), x < 25.1 ? FLOOR : FLOOR - 0.443 * (x - 25) - 0.15, top(x), 'dark')
        for (let i = 0; i < 3; i++) { const [a, b] = [X[i], X[i + 1]], r = (x: number): V3[] => [V(x, y - 0.03, top(x) - 0.03), V(x, y + 0.03, top(x) - 0.03), V(x, y + 0.03, top(x) + 0.03), V(x, y - 0.03, top(x) + 0.03)], [p, q] = [r(a), r(b)]; for (let j = 0; j < 4; j++) { const m = (j + 1) % 4; P.dark.quad(p[j], q[j], q[m], p[m]) } }
      }
    }
  }

  // ---- Link and long wing: one ridge, four arched windows to the courtyard
  const WR = -3.75, wz = (x: number) => 8.5 - 0.513 * Math.abs(x - WR)
  const roofE = (x: number, y0: number, y1: number, f: (x: number) => number, top = f(WR)) => P.roof.quad(V(x, y0, f(x)), V(x, y1, f(x)), V(WR, y1, top), V(WR, y0, top))
  {
    const w = east(k, 1.55), l = east(k, 0), holes = [4.52, 0.56, -3.4, -7.36].map((y) => sash(w, y, 0.78, 1.55, 4.7, { arch: true, bars: 4 }))
    pierced(P.brick, w, square((6.75 - 10.2) / 2, (6.75 + 10.2) / 2, Z0, 5.4), detail ? holes : [])
    w.block('white', -10.2, 6.75, 5.3, 5.6, 0, 0.3, true)
    south(k, -10.2).rect('brick', 1.3, 1.55, Z0, 5.75); k.wall([1.55, 6.75], [0, 6.75]).rect('brick', 0, 1.55, Z0, 6.3)
    const up = [8.8, 10.3].map((y) => sash(l, y, 0.46, 4.95, 6.2, { wall: 'stucco' })), low = [sash(l, 10.98, 0.2, 1.65, 2.6)]
    pierced(P.brick, l, square((6.75 + S) / 2, (S - 6.75) / 2, Z0, 4.6), detail ? low : []); pierced(P.stucco, l, square((6.75 + S) / 2, (S - 6.75) / 2, 4.6, 6.4), detail ? up : [])
    l.block('white', 6.75, S, 6.15, 6.42, 0, 0.3, true)
    l.rect('white', 8.65, 10.1, 0, 3.1, 0.05); l.rect('window', 8.8, 9.95, 2.72, 3.0, 0.07); if (detail) { l.rect('shade', 9.36, 9.39, 0, 2.65, 0.07); turned(P.lantern, [0.16, 9.38], [[0.08, 3.22], [0.1, 3.45]], 6); turned(P.dark, [0.16, 9.38], [[0.13, 3.45], [0.02, 3.58]], 6); l.block('dark', 9.35, 9.41, 3.45, 3.52, 0, 0.16) }
    k.wall([-9.05, S], [-9.05, -10.2]).rect('brick', 0, S + 10.2, Z0, 5.6); k.wall([-9.05, -10.2], [-9.05, -13.9]).rect('brick', 0, 3.7, Z0, 4.8)
    roofE(1.92, -10.45, 6.75, wz); roofE(0.36, 6.75, S, wz); P.roof.quad(V(WR, -10.45, 8.5), V(WR, S, 8.5), V(-9.4, S, wz(-9.4)), V(-9.4, -10.45, wz(-9.4)))
    P.roof.tri(V(0.36, 6.75, wz(0.36)), V(1.92, 6.75, wz(1.92)), V(0.36, 6.75, wz(1.92))); P.roof.tri(V(1.92, 6.75, wz(1.92)), V(0.36, 6.75, wz(0.36)), V(0.36, 6.75, wz(1.92)))
    plate(P.brick, south(k, -10.2), [[-9.05, 4.4], [1.55, 4.4], [1.55, 5.75], [WR, 8.45], [-9.05, 5.75]], 0)
    for (const e of [-1, 1]) plate(P.white, south(k, -10.2), [[WR, 8.47], [WR + e * 5.65, wz(WR + 5.65) - 0.03], [WR + e * 5.65, wz(WR + 5.65) - 0.22], [WR, 8.28]], 0.23, 0)
    // Lower stretch with the double door, running into the south wing's roof.
    const m = east(k, 1.4), f = (x: number) => 7.3 - 0.46 * Math.abs(x - WR)
    m.rect('brick', -13.9, -10.2, Z0, 4.7); m.block('white', -13.6, -10.2, 4.5, 4.72, 0, 0.3, true)
    m.rect('white', -12.65, -11.05, 0, 2.95, 0.05); m.rect('window', -12.5, -11.2, 2.45, 2.82, 0.07); if (detail) { m.rect('shade', -11.86, -11.84, 0, 2.4, 0.07); for (const o of [-0.4, 0.4]) for (const [a, b] of [[0.3, 1.0], [1.2, 2.2]]) band(P.shade, m, square(-11.85 + o, 0.24, a, b), square(-11.85 + o, 0.28, a - 0.04, b + 0.04), 0.07, 0.07, true) }
    P.roof.quad(V(1.78, -13.6, f(1.78)), V(1.78, -10.2, f(1.78)), V(WR, -10.2, 7.3), V(WR, -18.6, 7.3)); P.roof.quad(V(WR, -18.6, 7.3), V(WR, -10.2, 7.3), V(-9.3, -10.2, f(-9.3)), V(-9.3, -13.6, f(-9.3)))
  }

  // ---- South wing
  {
    const r = rect(-13.6, 17.5, -24.55, -13.9), c = -19.22, H = 5.68, z = (d: number) => 7.65 - 0.484 * d, w = north(k, -13.9), holes = [9.8, 8.45, 3.65].map((x) => sash(w, -x, 0.56, 2.95, 4.52))
    pierced(P.brick, w, square(-1.95, 15.55, Z0, 4.9), detail ? holes : [])
    k.wall(r[0], r[1]).rect('brick', 0, 31.1, Z0, 4.9); k.wall(r[1], r[2]).rect('brick', 0, 10.65, Z0, 4.9); k.wall(r[3], r[0]).rect('brick', 0, 10.65, Z0, 4.9)
    for (const [q, s0, s1] of [[south(k, -24.55), -13.6, 17.5], [w, -17.5, 13.6]] as const) q.block('white', s0, s1, 4.68, 4.92, 0, 0.3, true)
    for (const [q, m] of [[east(k, 17.5), c], [west(k, -13.6), -c]] as const) { plate(P.white, q, [[m - 5.33, 4.9], [m + 5.33, 4.9], [m, 7.5]], 0.02); for (const e of [-1, 1]) plate(P.white, q, [[m, 7.62], [m + e * H, z(H) - 0.03], [m + e * H, z(H) - 0.22], [m, 7.43]], 0.28, 0) }
    slopes([V(-13.9, c - H, z(H)), V(17.8, c - H, z(H)), V(17.8, c, 7.65), V(-13.9, c, 7.65)], [V(17.8, c + H, z(H)), V(-13.9, c + H, z(H)), V(-13.9, c, 7.65), V(17.8, c, 7.65)])
  }
  k.box(rect(-12.8, -8.4, 4.25, 11.26), Z0, 4.2, 'brick', 'white')

  // ---- Marble name sign on the lawn, its face to the street
  {
    const x = 31.2, y = 32.75, w = east(k, x + 0.15)
    k.box(rect(x - 0.15, x + 0.15, y - 0.73, y + 0.73), Z0, -0.38, 'marble'); k.box(rect(x - 0.15, x + 0.15, y - 1.03, y + 1.03), -0.38, 0.07, 'marble', 'marble', true)
    if (detail) { roman(P.dark, w, 'TEMPLE', y - 0.82, y - 0.15, -0.21, 0.14, 0.01); roman(P.dark, w, 'EMANUEL', y - 0.02, y + 0.86, -0.21, 0.14, 0.01) }
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-temple-emanuel'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['pink', 'shade', 'stucco', 'lantern']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
