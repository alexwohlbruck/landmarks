/**
 * International Civil Rights Center & Museum, the former F. W. Woolworth
 * store of the 1960 sit-ins, 134 South Elm Street, Greensboro, North
 * Carolina. Charles C. Hartmann, 1929. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-woolworth.ts
 *
 * Writes the low and the detail model. Frame: x along February One Place, y
 * along Elm Street (bearing 3.4), metres about the middle of OSM
 * way/208101224. y = 0 is the pavement at the south-east corner, the lowest
 * ground; the map's terrain rises about 0.5 m to the west and north.
 *
 * TWO street fronts of one design: Elm Street (east) and February One Place
 * (south), with a gabled bay on each side of the corner.
 * HEIGHTS (no lidar covers Greensboro; no published height was found). Camera
 *   fit of four photos solved together with the OSM outline, residuals mostly
 *   under 5 px: parapet 10.3 +/- 0.1, frieze 9.0, windows 5.46 to 7.92, bronze
 *   cornice 5.2, red fascia 4.03 to 4.98, pilaster bases 1.06; corner gables
 *   to 12.4 +/- 0.2. Two storeys, as counted.
 * PLAN: OSM, which agrees with NC OneMap orthophotos. Window bays from the
 *   fit, +/- 0.15 m on Elm Street and +/- 0.3 at the west end.
 * ESTIMATED: the brick block at the back, seen from the north in one photo
 *   (13.3 +/- 0.7) with its plan from the orthophoto; heights of the roof
 *   plant; the west half's shopfront, drawn as plain windows
 *   because parked cars hide its lower half and any doors; the canopy's depth
 *   (1.7) and the globe (1.4 across), +/- 0.2.
 * UNSEEN: the west wall, drawn as plain brick. The north wall is painted
 *   brick without openings above the car park wall; its foot is hidden.
 * LEFT OUT: the carving of frieze, capitals and gable flutes; exhibition
 *   posters, window lettering, city banners, lamp posts, trees and markers.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish. F. W.
 * WOOLWORTH CO. and the W in a diamond are traced from the square-on 2024
 * photo, rectified through its solved camera; both fascias, the diamonds on
 * Elm Street only, as the photos show. The museum's own signs (the blade, the
 * canopy's name, FEBRUARY ONE ENTRANCE) are in the photos of 2017 to 2019,
 * and the edge of the blade in that of January 2024.
 * METAL: the gilded letters, which gleam in every photo, and the steel globe.
 *   The canopy and grey panels are matt coated sheet, the cornice and urns
 *   weathered bronze or dark stone: not bare metal.
 * NIGHT: no night photo was found, so only windows glow.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   BakedintheHole, CC BY 4.0 (3 Jan 2024): International_Civil_Rights_Center_&_Museum_ext.jpg
 *   Mx. Granger, CC0 (3 Apr 2018): International_Civil_Rights_Center_and_Museum.jpg
 *   Warren LeMay, CC0 (2 Sept 2019): Woolworth's_Building,_Greensboro,_NC_(...).jpg:
 *     48992689513, 48992691203, 48992696393, 48993232061
 *   Upstateherd, CC BY-SA 4.0 (2015): F.W._Woolworth's.jpg
 *   Flickr: chucka_nc, CC BY-SA 2.0, 15011338602; bobistraveling, CC BY 2.0, 42234330014
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { Pen, strokes, type Pt } from './lettering'
import type { Part, V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut } from './sf-de-young'

// ---- Shared with gso-kress-building.ts

/** A flat polygon on a wall at depth `d1`; with `d0`, its edges back to there, and with `back` its rear face. */
export function plate(p: Part, w: Wall, pts: Pt[], d1: number, d0 = d1, back = false) {
  const area = pts.reduce((a, q, i) => { const r = pts[(i + 1) % pts.length]; return a + q[0] * r[1] - r[0] * q[1] }, 0)
  const ring = area < 0 ? [...pts].reverse() : pts
  for (const [a, b, c] of earcut(ring as XY[])) {
    p.tri(w.p(...ring[a], d1), w.p(...ring[b], d1), w.p(...ring[c], d1))
    if (back) p.tri(w.p(...ring[c], d0), w.p(...ring[b], d0), w.p(...ring[a], d0))
  }
  if (d0 !== d1) ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; p.quad(w.p(...a, d0), w.p(...b, d0), w.p(...b, d1), w.p(...a, d1)) })
}
/** A turned shape as stacked rings of `n` sides, given as [radius, height]. */
export function turned(p: Part, [x, y]: XY, prof: [number, number][], n: number, top = true) {
  const ring = ([r, z]: [number, number]) => Array.from({ length: n }, (_, i): V3 => { const a = ((i + 0.5) / n) * 2 * Math.PI; return [x + r * Math.cos(a), y + r * Math.sin(a), z] })
  p.loft(prof.map(ring))
  if (top) p.cap(ring(prof[prof.length - 1]), true)
}
/** A free-standing length of wall: front, back, top and ends. */
export function length(w: Wall, m: string, s0: number, s1: number, z0: number, z1: number, d0: number, d1 = 0) {
  w.block(m, s0, s1, z0, z1, d0, d1)
  w.behind(m, s0, s1, z0, z1, d0)
}
/** A condensed sans of even strokes, cap height 1, for the museum's signs. */
export function sans(text: string): { pen: Pen; width: number } {
  const pen = new Pen(), W = 0.4
  const oval = (q: Pen) => q.moveTo([0, 0.2]).lineTo([0, 0.8]).quadTo([0, 1], [W / 2, 1], 2).quadTo([W, 1], [W, 0.8], 2).lineTo([W, 0.2]).quadTo([W, 0], [W / 2, 0], 2).quadTo([0, 0], [0, 0.2], 2)
  const g: Record<string, (q: Pen) => number> = {
    A: (q) => { q.moveTo([0, 0]).lineTo([0.22, 1]).lineTo([0.44, 0]); q.moveTo([0.08, 0.3]).lineTo([0.36, 0.3]); return 0.44 },
    B: (q) => { q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.24, 1]).quadTo([0.38, 1], [0.38, 0.76], 2).quadTo([0.38, 0.54], [0.24, 0.54], 2).lineTo([0, 0.54]); q.moveTo([0.24, 0.54]).quadTo([0.42, 0.54], [0.42, 0.27], 2).quadTo([0.42, 0], [0.24, 0], 2).lineTo([0, 0]); return 0.42 },
    C: (q) => { q.moveTo([W, 0.68]).lineTo([W, 0.8]).quadTo([W, 1], [W / 2, 1], 2).quadTo([0, 1], [0, 0.8], 2).lineTo([0, 0.2]).quadTo([0, 0], [W / 2, 0], 2).quadTo([W, 0], [W, 0.2], 2).lineTo([W, 0.32]); return W },
    E: (q) => { q.moveTo([0.34, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.34, 0]); q.moveTo([0, 0.52]).lineTo([0.3, 0.52]); return 0.34 },
    F: (q) => { q.moveTo([0.34, 1]).lineTo([0, 1]).lineTo([0, 0]); q.moveTo([0, 0.52]).lineTo([0.3, 0.52]); return 0.34 },
    G: (q) => { q.moveTo([W, 0.72]).lineTo([W, 0.8]).quadTo([W, 1], [W / 2, 1], 2).quadTo([0, 1], [0, 0.8], 2).lineTo([0, 0.2]).quadTo([0, 0], [W / 2, 0], 2).quadTo([W, 0], [W, 0.2], 2).lineTo([W, 0.46]).lineTo([0.22, 0.46]); return W },
    H: (q) => { q.moveTo([0, 0]).lineTo([0, 1]); q.moveTo([W, 0]).lineTo([W, 1]); q.moveTo([0, 0.52]).lineTo([W, 0.52]); return W },
    I: (q) => { q.moveTo([0, 0]).lineTo([0, 1]); return 0 },
    L: (q) => { q.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.32, 0]); return 0.32 },
    M: (q) => { q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.27, 0.2]).lineTo([0.54, 1]).lineTo([0.54, 0]); return 0.54 },
    N: (q) => { q.moveTo([0, 0]).lineTo([0, 1]).lineTo([W, 0]).lineTo([W, 1]); return W },
    O: (q) => { oval(q); return W },
    R: (q) => { q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.24, 1]).quadTo([W, 1], [W, 0.74], 2).quadTo([W, 0.48], [0.24, 0.48], 2).lineTo([0, 0.48]); q.moveTo([0.22, 0.48]).lineTo([0.42, 0]); return W },
    S: (q) => { q.moveTo([W, 0.72]).lineTo([W, 0.8]).quadTo([W, 1], [W / 2, 1], 2).quadTo([0, 1], [0, 0.76], 2).quadTo([0, 0.6], [W / 2, 0.51], 2).quadTo([W, 0.42], [W, 0.24], 2).quadTo([W, 0], [W / 2, 0], 2).quadTo([0, 0], [0, 0.2], 2).lineTo([0, 0.29]); return W },
    T: (q) => { q.moveTo([0, 1]).lineTo([0.42, 1]); q.moveTo([0.21, 1]).lineTo([0.21, 0]); return 0.42 },
    U: (q) => { q.moveTo([0, 1]).lineTo([0, 0.2]).quadTo([0, 0], [W / 2, 0], 2).quadTo([W, 0], [W, 0.2], 2).lineTo([W, 1]); return W },
    V: (q) => { q.moveTo([0, 1]).lineTo([0.22, 0]).lineTo([0.44, 1]); return 0.44 },
    Y: (q) => { q.moveTo([0, 1]).lineTo([0.22, 0.45]).lineTo([0.44, 1]); q.moveTo([0.22, 0.45]).lineTo([0.22, 0]); return 0.44 },
    '&': (q) => { q.moveTo([0.5, 0]).lineTo([0.1, 0.7]).quadTo([0.06, 1], [0.21, 1], 2).quadTo([0.36, 1], [0.32, 0.72], 2).lineTo([0.04, 0.42]).quadTo([-0.05, 0], [0.2, 0], 2).quadTo([0.38, 0], [0.46, 0.45], 2); return 0.5 },
  }
  let at = 0
  for (const c of text) {
    if (c === ' ') { at += 0.26; continue }
    const q = new Pen(), w = g[c](q)
    pen.add(q, at); at += w + 0.27
  }
  return { pen, width: at - 0.27 }
}
/** Write `text` in the sans from s0 to s1 along a wall, cap height `h`, faces only. */
export function label(p: Part, w: Wall, text: string, s0: number, s1: number, z: number, h: number, d: number, weight = 0.17) {
  const { pen, width } = sans(text), k = (s1 - s0) / width
  strokes(p, pen.paths, { width: weight, depth: 0, flat: true, place: (u, v) => w.p(s0 + u * k, z + v * h, d) })
}

// ---- The Woolworth letters, traced: convex pieces in cap heights from each letter's left end

type Piece = Pt[]
const bar = (x0: number, x1: number, y0: number, y1: number): Piece => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** Part of an oval ring, thick at the sides and thin at top and bottom. */
const ring = (cx: number, rx: number, ix: number, iy: number, a0: number, a1: number, n: number): Piece[] =>
  Array.from({ length: n }, (_, i) => {
    const [a, b] = [i, i + 1].map((j) => ((a0 + ((a1 - a0) * j) / n) * Math.PI) / 180)
    const o = (t: number): Pt => [cx + rx * Math.cos(t), 0.5 + 0.5 * Math.sin(t)], q = (t: number): Pt => [cx + ix * Math.cos(t), 0.5 + iy * Math.sin(t)]
    return [o(a), o(b), q(b), q(a)]
  })
function roman(c: string, detail: boolean): Piece[] {
  const n = detail ? 20 : 10, S = 0.06
  switch (c) {
    case 'F': return [bar(0.24, 0.56, 0, 1), bar(0, 0.72, 0, S), bar(0, 1.16, 1 - S, 1), [[1.13, 0.77], [1.22, 0.77], [1.24, 1], [0.98, 0.95]], bar(0.56, 0.88, 0.49, 0.55), bar(0.84, 0.91, 0.38, 0.66)]
    case 'W': return [bar(0, 0.52, 1 - S, 1), bar(0.78, 1.28, 1 - S, 1), bar(1.46, 1.88, 1 - S, 1),
      [[0.53, 0], [0.62, 0], [0.46, 0.95], [0.13, 0.95]], [[0.56, 0], [0.64, 0.02], [1.03, 0.95], [0.94, 0.95]],
      [[1.28, 0], [1.37, 0], [1.22, 0.95], [0.89, 0.95]], [[1.31, 0], [1.39, 0.02], [1.75, 0.95], [1.66, 0.95]]]
    case 'O': return ring(0.71, 0.71, 0.43, 0.45, 0, 360, n)
    case 'L': return [bar(0.12, 0.45, 0, 1), bar(0, 0.56, 1 - S, 1), bar(0, 1.16, 0, S), [[0.7, S], [1.16, 0], [1.18, 0.29], [1.09, 0.29]]]
    case 'R': return [bar(0.13, 0.46, 0, 1), bar(0, 0.6, 0, S), bar(0, 0.8, 1 - S, 1), bar(0.46, 0.8, 0.48, 0.54),
      ...ring(0.8, 0.48, 0.17, 0.4, 90, -90, n / 2).map((q) => q.map(([x, y]): Pt => [x, 0.48 + y * 0.52])),
      [[0.68, 0.5], [0.98, 0.5], [1.3, 0.08], [1.06, 0.02]], [[1.06, 0.02], [1.24, 0], [1.44, 0.03], [1.44, 0.1], [1.3, 0.08]]]
    case 'T': return [bar(0.49, 0.81, 0, 1), bar(0.36, 0.94, 0, S), bar(0.03, 1.27, 1 - S, 1), [[0, 0.76], [0.07, 0.76], [0.26, 0.95], [0.03, 1]], [[1.23, 0.76], [1.3, 0.76], [1.27, 1], [1.04, 0.95]]]
    case 'H': return [bar(0.12, 0.44, 0, 1), bar(1.01, 1.33, 0, 1), bar(0.44, 1.01, 0.49, 0.55), bar(0, 0.56, 0, S), bar(0, 0.56, 1 - S, 1), bar(0.89, 1.45, 0, S), bar(0.89, 1.45, 1 - S, 1)]
    case 'C': return [...ring(0.71, 0.71, 0.43, 0.45, 48, 318, Math.round(n * 0.8)), [[1.2, 0.72], [1.27, 0.72], [1.27, 1], [1.12, 0.86]], bar(1.14, 1.36, 0.2, 0.36)]
    default: return [Array.from({ length: detail ? 10 : 6 }, (_, i): Pt => { const a = (2 * Math.PI * i) / (detail ? 10 : 6); return [0.165 + 0.165 * Math.cos(a), 0.165 + 0.165 * Math.sin(a)] })]
  }
}
/** Where each letter starts along Elm Street (y, metres); the south sign is the same, 4% longer. */
const SIGN: [string, number][] = [['F', -3.93], ['.', -3.3], ['W', -2.34], ['.', -1.35], ['W', -0.4], ['O', 0.79], ['O', 1.84], ['L', 2.89], ['W', 3.6], ['O', 4.79], ['R', 5.86], ['T', 6.86], ['H', 7.86], ['C', 9.6], ['O', 10.66], ['.', 11.6]]
const CAP = 0.52

// ---- The building

const X = 22.04, S = -15.42, N = 15.35
const TOP = 10.28, FR = 9.35, FR0 = 9.0, HEAD = 7.92, SILL = 5.46, COR = 5.42, COR0 = 5.12, DECK = 8.75, WALLTOP = 9.65

function build(detail: boolean) {
  const stone = finish('limestone', 0xe5d7be), red = finish('woolworth-red', 0xb3283a), gold = finish('gold-leaf', 0xe6bd5c, 0.3, 1)
  const bronze = finish('dark-bronze', 0x4f5853), brick = finish('painted-brick', 0xab6a62)
  const low = { stone, red, gold, bronze, window: PALETTE.window, brick }
  const k = new Kit(detail ? { ...low, aqua: { ...PALETTE.glass, name: 'glass', color: 0xa8cbc3 }, panel: finish('grey-panel', 0xc3c4ca, 0.6), white: PALETTE.trim, roof: { ...PALETTE.roof, color: 0xb5b3ad }, steel: finish('stainless', 0xc9ccd0, 0.35, 1), sign: finish('sign-grey', 0x6f7271, 0.6) } : low, 'stone', detail)
  if (!detail) Object.assign(k.parts, { aqua: k.parts.window, panel: k.parts.stone, white: k.parts.stone, roof: k.parts.stone, steel: k.parts.bronze, sign: k.parts.bronze })
  const P = k.parts
  const east = k.wall([X, S], [X, N]), south = k.wall([-X, S], [X, S]), north = k.wall([X, N], [-X, N]), west = k.wall([-X, N], [-X, S])
  const onE = (y: number) => y - S, onS = (x: number) => x + X

  // Piers (with a palmette on the cornice), window groups, and the corner bays.
  type Front = { w: Wall; at: (c: number) => number; piers: number[]; urns: number[]; groups: number[]; single?: number; corner: number; ends: number[] }
  const fronts: Front[] = [
    { w: east, at: onE, piers: [-3.13, 1.43, 5.98, 10.56], urns: [-3.13, 1.43, 5.98, 10.56], groups: [-5.4, -0.85, 3.71, 8.27, 12.85], corner: -11.5, ends: [-7.93, 15.0] },
    { w: south, at: onS, piers: [9.25, 4.5, -0.2, -2.35, -6.9, -11.65, -16.4], urns: [9.3, 4.6, -0.05, -2.3, -6.85, -11.55, -16.2], groups: [11.55, 6.9, 2.2, -4.6, -9.3, -14.02, -18.7], single: -1.3, corner: 17.85, ends: [14.03, -21.55] },
  ]
  for (const f of fronts) {
    const { w, at } = f
    // Windows of the upper floor: clear glass in the middle, pale lights each side under a clear transom.
    const holes: Parameters<Wall['face']>[4] = [], clear: [number, number][] = [], pale: [number, number][] = []
    for (const c of f.groups) {
      if (detail) { clear.push([c - 0.84, c + 0.84]); pale.push([c - 1.92, c - 1.14], [c + 1.14, c + 1.92]) } else clear.push([c - 1.92, c + 1.92])
    }
    const c = f.corner
    if (detail) { clear.push([c - 1.12, c + 1.12]); pale.push([c - 2.05, c - 1.12], [c + 1.12, c + 2.05], [c - 3.25, c - 2.42], [c + 2.42, c + 3.25]) }
    else clear.push([c - 2.05, c + 2.05], [c - 3.25, c - 2.42], [c + 2.42, c + 3.25])
    if (f.single !== undefined) clear.push([f.single - 0.65, f.single + 0.65])
    if (detail) {
      for (const [a, b] of clear) holes.push({ s: at((a + b) / 2), w: b - a, z0: SILL, z1: HEAD, depth: 0.2, sheet: 'window', items: [[7.27, 7.34, 'panel']] })
      for (const [a, b] of pale) holes.push({ s: at((a + b) / 2), w: b - a, z0: SILL, z1: HEAD, depth: 0.2, sheet: 'aqua', items: [[7.27, 7.34, 'panel'], [7.34, HEAD, 'window']] })
      w.face(0, w.L, COR, FR0, holes)
      // Scalloped hood over each group and the stepped one over a narrow light.
      for (const g of [...f.groups.map((q) => [q - 2.0, q + 2.0]), [c - 2.15, c + 2.15]]) w.block('stone', at(g[0]), at(g[1]), 8.0, 8.12, 0, 0.09, true)
      for (const e of [-2.835, 2.835]) plate(P.stone, w, ([[-0.52, 7.98], [0.52, 7.98], [0.52, 8.12], [0.3, 8.14], [0.16, 8.3], [-0.16, 8.3], [-0.3, 8.14], [-0.52, 8.12]] as Pt[]).map(([u, v]) => [at(c + e) + u, v]), 0.08, 0)
      if (f.single !== undefined) for (const m of [-0.22, 0.22]) w.rect('panel', at(f.single + m) - 0.03, at(f.single + m) + 0.03, SILL, HEAD, -0.15)
    } else {
      w.rect('stone', 0, w.L, COR, FR0)
      for (const [a, b] of clear) w.rect('window', at(a), at(b), SILL, HEAD, 0.03)
      for (const g of f.groups) for (const m of [-0.99, 0.99]) w.rect('stone', at(g + m) - 0.15, at(g + m) + 0.15, SILL, HEAD, 0.05)
    }
    // Palmettes standing on the cornice.
    const fan: Pt[] = detail
      ? [[-0.36, 0], [0.36, 0], [0.34, 0.14], [0.2, 0.2], [0.32, 0.36], [0.26, 0.56], [0.14, 0.71], [0, 0.78], [-0.14, 0.71], [-0.26, 0.56], [-0.32, 0.36], [-0.2, 0.2], [-0.34, 0.14]]
      : [[-0.36, 0], [0.36, 0], [0.32, 0.4], [0, 0.8], [-0.32, 0.4]]
    const cornerPier = f.w === east ? S + 0.42 : X - 0.42
    for (const q of [...f.piers, ...f.ends, cornerPier]) plate(P.bronze, w, fan.map(([u, v]) => [at(q) + u * (q === cornerPier ? 1.15 : 1), COR + v * (q === cornerPier ? 1.1 : 1)]), 0.16, detail ? 0 : 0.16)
    // Parapet lengths between the urns, on the wall behind the frieze.
    const lo = Math.min(...f.ends), hi = Math.max(...f.ends), cuts = [...f.urns].sort((a, b) => a - b)
    const runs = [lo + 0.4, ...cuts.flatMap((u) => [u - 0.36, u + 0.36]), hi - 0.4]
    for (let i = 0; i < runs.length; i += 2) {
      length(w, 'stone', at(runs[i]), at(runs[i + 1]), FR, TOP, -0.65)
      if (detail) w.block('stone', at(runs[i]), at(runs[i + 1]), TOP - 0.14, TOP + 0.02, -0.65, 0.06, true)
    }
    w.level('stone', 0, w.L, FR, -0.65, 0); w.behind('stone', 0, w.L, DECK, FR, -0.65)
    const urn: [number, number][] = detail
      ? [[0.17, FR], [0.12, FR + 0.14], [0.26, FR + 0.36], [0.29, FR + 0.66], [0.21, FR + 0.88], [0.27, FR + 1.03]]
      : [[0.14, FR], [0.29, FR + 0.5], [0.24, FR + 1.03]]
    for (const u of f.urns) { const [x, y] = w.p(at(u), 0, -0.33); turned(P.bronze, [x, y], urn, detail ? 10 : 5) }
    // Capped piers on both sides of the gable and at the far end; the one on the corner is half hidden by a tree.
    const shell: Pt[] = detail ? [[-0.36, 0], [0.36, 0], [0.38, 0.3], [0.3, 0.62], [0.14, 0.84], [0, 0.9], [-0.14, 0.84], [-0.3, 0.62], [-0.38, 0.3]] : [[-0.37, 0], [0.37, 0], [0.3, 0.6], [0, 0.9], [-0.3, 0.6]]
    for (const e of [...f.ends, cornerPier]) {
      const s = Math.min(w.L - 0.42, Math.max(0.42, at(e)))
      length(w, 'stone', s - 0.4, s + 0.4, FR, 10.42, -0.7, 0.07)
      plate(P.stone, w, shell.map(([u, v]) => [s + u, 10.42 + v]), 0.05, -0.55, true)
    }
    // Gable over the corner bay: level shoulders, a rise with a curl at its foot, a palmette on the crown.
    const g: Pt[] = [[-3.6, FR], [3.6, FR], [3.6, 10.5], [2.55, 10.5], [2.45, 10.78], [2.2, 10.82], [1.0, 11.3], [0.45, 11.42], [-0.45, 11.42], [-1.0, 11.3], [-2.2, 10.82], [-2.45, 10.78], [-2.55, 10.5], [-3.6, 10.5]]
    plate(P.stone, w, g.map(([u, v]) => [at(c) + u, v]), 0, -0.55, true)
    plate(P.stone, w, shell.map(([u, v]) => [at(c) + u * 1.15, 11.4 + v * 1.12]), 0.08, -0.4, true)
    if (detail) {
      // Upright leaves in the gable and a wheel on each shoulder.
      for (let i = -5; i <= 5; i++) { const u = i * 0.39, h = 10.62 + (1 - Math.abs(i) / 5) * 0.55; w.block('stone', at(c) + u - 0.09, at(c) + u + 0.09, FR + 0.1, h, 0, 0.08) }
      for (const e of [-3.05, 3.05]) for (const [r, d] of [[0.42, 0.06], [0.2, 0.12]]) plate(P.stone, w, Array.from({ length: 12 }, (_, i): Pt => [at(c) + e + r * Math.cos((i * Math.PI) / 6), 9.92 + r * Math.sin((i * Math.PI) / 6)]), d, 0)
      // Hanging flutes on the piers beside the corner bay.
      for (const q of [f.ends[0], cornerPier]) for (const [m, z] of [[-0.2, 7.3], [0, 6.75], [0.2, 7.3]]) w.block('stone', at(q) + m - 0.05, at(q) + m + 0.05, z, FR0, 0, 0.07, true)
    }
  }
  // Frieze and bronze cornice run round the corner of both fronts.
  const L: XY[] = [[-X, S], [X, S], [X, N]]
  const run = (prof: [number, number][], m: string) => {
    for (let j = 0; j + 1 < prof.length; j++) {
      const [d0, z0] = prof[j], [d1, z1] = prof[j + 1], q = (i: number, d: number, z: number): V3 => [L[i][0] + (i > 0 ? d : 0), L[i][1] - (i < 2 ? d : 0), z]
      for (let i = 0; i < 2; i++) P[m].quad(q(i, d0, z0), q(i + 1, d0, z0), q(i + 1, d1, z1), q(i, d1, z1))
    }
    // The two far ends of the moulding.
    const end = (w: Wall, s: number, forward: boolean) => { for (let j = 1; j + 1 < prof.length; j++) { const t = [prof[0], prof[j], prof[j + 1]].map(([d, z]) => w.p(s, z, d)); if (forward) P[m].tri(t[0], t[1], t[2]); else P[m].tri(t[2], t[1], t[0]) } }
    end(east, east.L, true); end(south, 0, false)
  }
  run([[0, FR0], [0.1, FR0 + 0.04], [0.1, FR - 0.03], [0, FR]], 'stone')
  run(detail ? [[0, COR0], [0.1, COR0 + 0.02], [0.14, COR0 + 0.13], [0.26, COR0 + 0.2], [0.26, COR], [0, COR]] : [[0, COR0], [0.24, COR0 + 0.12], [0.24, COR], [0, COR]], 'bronze')

  // ---- Street floor
  const mid = (a: number, b: number) => (a + b) / 2
  /** Fluted pilaster: stone shaft on a dark base, under a bronze capital where `cap`. */
  const pilaster = (w: Wall, s: number, half: number, cap: boolean, base = 1.06) => {
    const top = cap ? 4.31 : COR0
    w.block('stone', s - half, s + half, base, top, 0, 0.1); w.block('bronze', s - half - 0.02, s + half + 0.02, 0, base, 0, 0.12)
    if (cap) w.block('bronze', s - half - 0.03, s + half + 0.03, 4.31, COR0, 0, 0.16, true)
    if (detail) { const n = Math.round(half / 0.09); for (let i = 0; i < n; i++) { const c = s - half + ((i + 0.5) * 2 * half) / n; w.block('stone', c - 0.045, c + 0.045, base, top, 0.1, 0.15) } }
  }
  // The corner pier turns the corner.
  for (const [w, s] of [[east, 0.45], [south, south.L - 0.45]] as [Wall, number][]) pilaster(w, s, 0.42, true)
  k.box([[X - 0.04, S - 0.12], [X + 0.12, S - 0.12], [X + 0.12, S + 0.04], [X - 0.04, S + 0.04]], 0, COR0, 'bronze')
  k.box([[X - 0.04, S - 0.15], [X + 0.15, S - 0.15], [X + 0.15, S + 0.04], [X - 0.04, S + 0.04]], 1.06, 4.31, 'stone')
  pilaster(east, onE(-7.93), 0.36, true); pilaster(south, onS(14.03), 0.38, true)
  for (const x of [9.27, 4.5, -0.2]) pilaster(south, onS(x), 0.25, false)

  // Museum windows on February One Place.
  const bays: [number, number][] = [[14.41, 21.17], [9.52, 13.65], [4.75, 9.02]]
  for (const [a, b] of bays) {
    const s0 = onS(a), s1 = onS(b), boxes = b - a > 5 ? [mid(a, b) - 1.65, mid(a, b) + 1.65] : [mid(a, b)]
    south.rect('stone', s0, s1, 4.35, COR0); south.rect('panel', s0, s1, 3.3, 4.35, 0.02)
    south.rect('bronze', s0, s1, 0, 0.62, 0.02); south.rect('aqua', s0, s1, 0.62, 3.3)
    for (const c of boxes) {
      const q = onS(c)
      if (!detail) continue
      length(south, 'panel', q - 0.95, q + 0.95, 1.02, 2.92, 0, 0.14); south.level('panel', q - 0.95, q + 0.95, 1.02, 0, 0.14, false)
      south.rect('window', q - 0.86, q + 0.86, 1.1, 2.84, 0.15)
      for (const e of [-0.95, 0.95]) south.rect('panel', q + e - 0.035, q + e + 0.035, 0.62, 3.3, 0.03)
    }
    if (detail) for (const z of [0.62, 3.24]) south.rect('panel', s0, s1, z, z + 0.08, 0.04)
  }
  // Side entrance under its own canopy, a dark lobby behind.
  {
    const s0 = onS(0.05), s1 = onS(4.25), c = mid(s0, s1)
    south.rect('stone', s0, s1, 4.35, COR0); south.rect('panel', s0, s1, 3.4, 4.35)
    if (detail) {
      south.rect('bronze', s0, s1, 0, 3.4, -1.6); south.rect('window', c + 0.1, c + 1.7, 0.1, 2.3, -1.55); south.rect('panel', c + 0.86, c + 0.94, 0.1, 2.3, -1.52)
      south.cross('bronze', s0, 0, 3.4, -1.6, 0, true); south.cross('bronze', s1, 0, 3.4, -1.6, 0, false); south.level('panel', s0, s1, 3.4, -1.6, 0, false)
    } else south.rect('window', s0, s1, 0, 3.4)
    south.block('panel', s0 - 0.35, s1 - 0.1, 3.42, 3.72, 0, 1.15, true)
    if (detail) label(P.sign, south, 'FEBRUARY ONE ENTRANCE', s0 - 0.15, s1 - 0.3, 3.76, 0.3, 1.1)
  }
  // Museum entrance on Elm Street.
  {
    const s0 = onE(S + 0.87), s1 = onE(-8.29), step = onE(-11.35), wall = onE(-8.95)
    east.rect('stone', s0, s1, 4.35, COR0); east.rect('panel', s0, s1, 3.3, 4.35)
    if (detail) {
      east.rect('panel', s0, step, 0, 0.3, 0.02); east.rect('aqua', s0, step, 0.3, 1.0); east.rect('window', s0, step, 1.0, 3.3)
      for (const s of [s0 + 0.05, step - 0.06]) east.rect('panel', s - 0.05, s + 0.05, 0.3, 3.3, 0.03)
      east.rect('panel', s0, step, 0.97, 1.05, 0.03)
      east.cross('window', step, 0.1, 3.3, -1.0, 0, true); east.level('panel', step, s1, 3.3, -1.0, 0, false)
      east.rect('window', step, wall, 0, 3.3, -1.0); east.rect('bronze', wall, s1, 0, 3.3, -0.3); east.cross('bronze', wall, 0, 3.3, -1.0, -0.3, false); east.cross('bronze', s1, 0, 3.3, -1.0, 0, false)
      const d = mid(step, wall)
      for (const e of [-0.95, 0, 0.95]) east.rect('panel', d + e - 0.05, d + e + 0.05, 0.05, 2.35, -0.96)
      for (const z of [0.05, 2.3]) east.rect('panel', d - 1, d + 1, z, z + 0.12, -0.95)
    } else { east.rect('window', s0, wall, 0.3, 3.3); east.rect('bronze', s0, s1, 0, 0.3); east.rect('bronze', wall, s1, 0.3, 3.3) }
    // Canopy: a wedge, deep at the wall and thin at its edge.
    const a = s0 - 0.05, b = onE(-7.6), O = 1.7, q = (s: number, z: number, d: number) => east.p(s, z, d), p = P.panel
    p.quad(q(a, 3.56, O), q(b, 3.56, O), q(b, 3.8, O), q(a, 3.8, O)); p.quad(q(a, 3.8, O), q(b, 3.8, O), q(b, 4.0, 0), q(a, 4.0, 0))
    p.quad(q(a, 3.28, 0), q(b, 3.28, 0), q(b, 3.56, O), q(a, 3.56, O))
    p.quad(q(a, 3.28, 0), q(a, 3.56, O), q(a, 3.8, O), q(a, 4.0, 0)); p.quad(q(b, 3.28, 0), q(b, 4.0, 0), q(b, 3.8, O), q(b, 3.56, O))
    if (detail) label(P.sign, east, 'INTERNATIONAL CIVIL RIGHTS CENTER & MUSEUM', a + 0.1, b - 0.1, 3.82, 0.36, O - 0.05, 0.18)
    // Globe of steel bands on the canopy.
    const c: V3 = [22.86, -13.4, 4.62], R = 0.74, bands: V3[][] = []
    const m = detail ? 16 : 8, circle = (f: (t: number) => V3) => bands.push(Array.from({ length: m + 1 }, (_, i) => f((i / m) * 2 * Math.PI)))
    for (let i = 0; i < (detail ? 5 : 3); i++) { const h = (i / (detail ? 5 : 3)) * Math.PI; circle((t) => [Math.cos(t) * Math.cos(h), Math.cos(t) * Math.sin(h), Math.sin(t)]) }
    for (const l of detail ? [-0.85, -0.42, 0, 0.42, 0.85] : [0]) circle((t) => [Math.cos(t) * Math.cos(l), Math.sin(t) * Math.cos(l), Math.sin(l)])
    const tilt = 0.4, turn = ([x, y, z]: V3): V3 => [x, y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt)]
    for (const line of bands) for (let i = 0; i < m; i++) {
      const [u, v] = [turn(line[i]), turn(line[i + 1])], n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n), h = (detail ? 0.032 : 0.05) / l
      const at = (w: V3, e: number): V3 => [c[0] + w[0] * R + n[0] * h * e, c[1] + w[1] * R + n[1] * h * e, c[2] + w[2] * R + n[2] * h * e]
      // Both sides, since one looks through it.
      P.steel.quad(at(u, -1), at(v, -1), at(v, 1), at(u, 1)); P.steel.quad(at(u, 1), at(v, 1), at(v, -1), at(u, -1))
    }
    // Blade sign beside the entrance, read upwards on both sides.
    const y = -7.72, x0 = X + 0.16, x1 = X + 1.02, z0 = 4.95, z1 = 9.5, t = 0.09
    k.box([[x0, y - t], [x1, y - t], [x1, y + t], [x0, y + t]], z0, z1, 'sign', 'sign', true)
    if (detail) {
      P.panel.quad([x0, y - t - 0.01, z0], [x0 + 0.05, y - t - 0.01, z0], [x0 + 0.05, y - t - 0.01, z1], [x0, y - t - 0.01, z1])
      for (const z of [5.5, 7.2, 9.0]) k.box([[X, y - 0.04], [x0, y - 0.04], [x0, y + 0.04], [X, y + 0.04]], z, z + 0.08, 'bronze', 'bronze', true)
      for (const e of [-1, 1]) for (const [text, x, h, a0, a1] of [['INTERNATIONAL CIVIL RIGHTS', 0.44, 0.27, 5.85, 9.3], ['CENTER & MUSEUM', 0.72, 0.17, 5.85, 7.55]] as [string, number, number, number, number][]) {
        const { pen, width } = sans(text), r = (a1 - a0) / width
        strokes(P.white, pen.paths, { width: 0.17, depth: 0, flat: true, place: (u, v, w) => [mid(x0, x1) + e * (0.43 - x + v * h), y + e * (t + 0.015 + w), a0 + u * r] as V3 })
      }
    }
  }

  // The two Woolworth fascias with their awnings and shop windows.
  const shop = (w: Wall, at: (c: number) => number, a: number, b: number, doors: number[], split: number[], letter: (y: number) => number, diamonds: number[]) => {
    const s0 = at(a), s1 = at(b)
    w.block('red', s0, s1, 4.05, 4.99, 0, 0.12, true); w.rect('stone', s0, s1, 4.99, COR0)
    if (detail) { w.block('bronze', s0, s1, 4.99, COR0, 0, 0.17, true); w.block('white', s0, s1, 3.97, 4.05, 0, 0.17, true) } else w.rect('stone', s0, s1, 3.9, 4.05)
    const face = 0.135, grow = detail ? 1 : 1.12
    const put = (pieces: Piece[], s: number, z: number, h: number, hx = h) => { for (const q of pieces) for (let i = 1; i + 1 < q.length; i++) { const t = [q[0], q[i], q[i + 1]].map(([u, v]) => w.p(s + u * hx, z + v * h, face)); const [p0, p1, p2] = [q[0], q[i], q[i + 1]]; if ((p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]) > 0) P.gold.tri(t[0], t[1], t[2]); else P.gold.tri(t[2], t[1], t[0]) } }
    for (const [c, y] of SIGN) put(roman(c, detail), at(letter(y)), 4.23 - (grow - 1) * 0.26, CAP * grow, CAP)
    for (const c of diamonds) {
      const h = detail ? 0.034 : 0.05, line = new Pen(), at0 = { width: h, depth: 0, flat: true, place: (u: number, v: number) => w.p(at(c) + u, 4.51 + v, face) }
      line.moveTo([-0.57, 0]).lineTo([0, 0.235]).lineTo([0.57, 0]).lineTo([0, -0.235]).lineTo([-0.57, 0])
      strokes(P.gold, line.paths, { ...at0, figure: true })
      if (detail) strokes(P.gold, new Pen().moveTo([-0.155, 0.09]).lineTo([-0.085, -0.15]).lineTo([0, 0.15]).lineTo([0.085, -0.15]).lineTo([0.155, 0.09]).paths, at0)
      if (!detail) put([[[-0.17, 0.12], [-0.1, 0.12], [-0.06, -0.15], [-0.1, -0.15]], [[-0.1, -0.15], [-0.06, -0.15], [0.035, 0.15], [-0.035, 0.15]], [[-0.035, 0.15], [0.035, 0.15], [0.1, -0.15], [0.06, -0.15]], [[0.06, -0.15], [0.1, -0.15], [0.17, 0.12], [0.1, 0.12]]], at(c), 4.51, 1)
    }
    // Striped awnings, nearly closed: a short slope and a valance, white and red by turns.
    for (let i = 0; i + 1 < split.length; i += 2) {
      const e0 = at(split[i]), e1 = at(split[i + 1]), n = Math.round((e1 - e0) / (detail ? 0.165 : 0.8)) | 1, O = 0.62
      for (let j = 0; j < n; j++) {
        const p = P[j % 2 ? 'red' : 'white'], u = e0 + ((e1 - e0) * j) / n, v = e0 + ((e1 - e0) * (j + 1)) / n
        p.quad(w.p(u, 3.82, O), w.p(v, 3.82, O), w.p(v, 3.98, 0.1), w.p(u, 3.98, 0.1)); p.quad(w.p(u, 3.58, O), w.p(v, 3.58, O), w.p(v, 3.82, O), w.p(u, 3.82, O))
      }
      const p = P.white
      p.quad(w.p(e0, 3.9, 0.1), w.p(e1, 3.9, 0.1), w.p(e1, 3.58, O), w.p(e0, 3.58, O))
      p.tri(w.p(e0, 3.98, 0.1), w.p(e0, 3.58, O), w.p(e0, 3.82, O)); p.tri(w.p(e1, 3.98, 0.1), w.p(e1, 3.82, O), w.p(e1, 3.58, O))
    }
    // Shop windows on a low dark sill, splayed in to recessed double doors.
    if (!detail) {
      w.rect('window', s0, s1, 0.42, 3.9); w.rect('bronze', s0, s1, 0, 0.42)
      for (const d of doors) w.rect('stone', at(d) - 0.95, at(d) + 0.95, 0, 2.2, 0.03)
      for (const d of doors) w.rect('window', at(d) - 0.78, at(d) + 0.78, 0.2, 2.02, 0.05)
      return
    }
    const G = 1.35, D = -1.15
    const edges = [s0, ...doors.flatMap((d) => [at(d) - G, at(d) + G]), s1]
    for (let i = 0; i < edges.length; i += 2) {
      const [e0, e1] = [edges[i], edges[i + 1]], n = Math.max(1, Math.round((e1 - e0) / 2.2))
      w.rect('window', e0, e1, 0.42, 3.97); w.rect('bronze', e0, e1, 0, 0.42, 0.02); w.rect('panel', e0, e1, 0.4, 0.47, 0.03)
      for (let j = 0; j <= n; j++) { const c = Math.min(e1 - 0.05, Math.max(e0 + 0.05, e0 + ((e1 - e0) * j) / n)); w.rect('panel', c - 0.05, c + 0.05, 0.42, 3.97, 0.03) }
    }
    for (const d of doors) {
      const c = at(d), h = 0.92
      for (const e of [-1, 1]) {
        const a = [c + e * G, 0] as Pt, b = [c + e * h, D] as Pt, [l, r] = e < 0 ? [a, b] : [b, a]
        P.window.quad(w.p(l[0], 0.42, l[1]), w.p(r[0], 0.42, r[1]), w.p(r[0], 3.5, r[1]), w.p(l[0], 3.5, l[1])); P.bronze.quad(w.p(l[0], 0, l[1]), w.p(r[0], 0, r[1]), w.p(r[0], 0.42, r[1]), w.p(l[0], 0.42, l[1]))
      }
      P.white.quad(w.p(c - h, 3.5, D), w.p(c + h, 3.5, D), w.p(c + G, 3.5, 0), w.p(c - G, 3.5, 0)); w.rect('white', c - G, c + G, 3.5, 3.97)
      w.rect('window', c - h, c + h, 0, 3.5, D)
      for (const [x0, x1, y0, y1] of [[-0.92, -0.78, 0, 2.2], [-0.09, 0.09, 0, 2.2], [0.78, 0.92, 0, 2.2], [-0.92, 0.92, 2.05, 2.2], [-0.92, 0.92, 0, 0.22], [-0.92, 0.92, 0.94, 1.0]]) w.rect('panel', c + x0, c + x1, y0, y1, D + 0.04)
    }
  }
  shop(east, onE, -7.57, 15.15, [-3.35, 3.7, 10.85], [-7.57, 3.62, 3.84, 15.15], (y) => y, [-5.62, 13.2])
  shop(south, onS, -20.95, -0.45, [], [-20.95, -0.45], (y) => -18.2 + (y + 3.93) * 1.04, [])
  // Dark jamb at the north end, stone at the west.
  east.rect('bronze', onE(15.15), east.L, 0, COR0, 0.02); south.rect('stone', 0, onS(-20.95), 0, COR0)

  // ---- Party walls, roof and the block at the back
  const ret = 0.85
  north.rect('stone', 0, ret, FR0, TOP + 0.12); north.rect('brick', 0, north.L, 0, FR0)
  length(north, 'brick', ret, 2.9, FR0, TOP + 0.1, -0.4); north.rect('brick', 2.9, north.L, FR0, WALLTOP)
  west.rect('brick', 0, west.L, 0, WALLTOP)
  for (const w of [north, west]) { const a = w === north ? 2.9 : 0; w.level(detail ? 'panel' : 'stone', a, w.L, WALLTOP, -0.35, 0); w.behind('brick', a, w.L, DECK, WALLTOP, -0.35) }
  k.lid([[-X, S + 0.6], [X - 0.6, S + 0.6], [X - 0.6, N], [-X, N]], DECK, 'roof')
  const back: XY[] = [[-5.7, 1.1], [7.2, 1.1], [7.2, N], [0.9, N], [0.9, 6.5], [-5.7, 6.5]]
  const block = (r: XY[], z: number) => { P.brick.loft([r.map(([x, y]): V3 => [x, y, DECK]), r.map(([x, y]): V3 => [x, y, z])]); k.roof(r, z, z - 0.25, 0.3, 'roof', 0.08, 'brick') }
  block(back, 13.3); block([[-16.5, 10.3], [0.9, 10.3], [0.9, N], [-16.5, N]], 12.7)
  // Long skylight hood and the ducts beside it.
  k.box([[-16.2, -3.6], [13.0, -3.6], [13.0, -0.2], [-16.2, -0.2]], DECK, DECK + 1.3, detail ? 'white' : 'stone')
  if (detail) {
    for (const [x0, y0, x1, y1, h] of [[-17.9, -6.4, -16.3, 0.4, 1.2], [13.1, -8.4, 14.5, 7, 1.1], [-13.5, -11.9, -12, -6.4, 0.9], [-12, -11.9, 13.1, -10.5, 0.9], [-2.3, -6.4, 13.1, -5, 0.9], [9.2, 5, 13.1, 6.2, 1.0], [7, -8.3, 9.4, -6.4, 1.2]]) k.box([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], DECK, DECK + h, 'panel')
    for (const y of [2.6, 5.7]) k.box([[-14, y - 1.2], [-11, y - 1.2], [-11, y + 1.2], [-14, y + 1.2]], DECK, DECK + 1.6, 'panel')
    k.box([[-7.5, -9.6], [-3.6, -9.6], [-3.6, -7.6], [-7.5, -7.6]], DECK, DECK + 1.6, 'white')
  }
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-woolworth', `gso-woolworth${detail ? '.detail' : ''}.glb`, 0, 0)
}
