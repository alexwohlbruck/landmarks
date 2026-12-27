/**
 * AT&T Building (the former Southern Bell building), 100 South Eugene Street,
 * Greensboro, North Carolina: a buff brick Art Deco telephone building of 1929 by
 * P. Thornton Marye, later built higher, and a windowless precast concrete block
 * added on its north side. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-att-building.ts
 *
 * Writes the low and the detail model. Frame: x across the block to the east (Eugene
 * Street), y north to Market Street (bearing 3.6), metres about 36.0722246, -79.7944418;
 * heights in the code are above 245.27 m and the model's y = 0 is 0.8 m above that, the
 * lowest ground, at the south-west corner. The Eugene Street pavement rises from 2 m
 * (south) to 5 m (north) above y = 0.
 *
 * HEIGHTS (no lidar covers Greensboro; none published that we may use): five photos
 *   solved together on the OSM outline, eye heights from the terrain grid, residuals
 *   1 to 3 px; a sixth, of the south wall, resected on the storeys. Above 245.27 m, each
 *   +/- 0.6 and much better against each other: brick block 33.35, its lower north and
 *   west parts 28.1, concrete block 28.7, east stair tower 31.2, west one 29.6, underside
 *   of the overhang 10.5. Windows, louvres, brackets and signs are read off rectified photos.
 * FROM SHADOWS in the aerial (+/- 1 m): lift penthouse, small roof boxes, cooling towers.
 * PLAN: OSM way/341248625, with set-backs, towers and roof levels from NC OneMap orthophotos.
 * ESTIMATED: depth of the battered base under the overhang (2.4), of the glazed entrance
 *   recess, and the height of the low west annexe (one photo shows its north edge only).
 * UNSEEN: the south wall west of the third window column and the annexe's south and west
 *   walls: plain. The slots of the north wall are blind: the photo from under them shows
 *   concrete between the ribs and no glass.
 * LEFT OUT: brick texture, camera, door plates and street furniture, trees and hedges,
 *   aerial mast, pipes between the cooling towers. The carved spandrels and the portal's
 *   ornament are much simplified.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: the AT&T globe on the
 *   stair tower (both models), and the small name board under it (detail). As in 2019; no
 *   later open photo was found.
 * METAL: none; louvres and frames are painted. NIGHT: no night photo; only windows glow.
 *
 * PHOTOS (evidence): Warren LeMay, CC0 (2 Sept 2019), commons.wikimedia.org/wiki/File:
 *   AT%26T_Building,_Greensboro,_NC_(...).jpg: 48992714703, 48992715533, 48992716073,
 *   48992721073, 48993255851, 48993260236, 48993261996, 48993263806, 48993452487,
 *   48993452617, 48993452767, 48993454692, 48993458432
 * Architect and date: North Carolina Architects & Builders, B000370 (drawings of 14 Sept
 *   1929) and P000203; it notes that some writers credit the partner Oliver Vinour with the
 *   design. No source we may use names the architect of the concrete block.
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { glazed, pierced, square, type Hole } from './gso-market-street-church'
import { label, plate } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'

const BASE = 0.8
/** The anchor in the frame above. */
const ANCHOR: XY = [-5, -4]
/** Brick block: east and south fronts, north wall, and the step between its tall and low parts. */
const E = 35.1, S = -40.35, N = -0.45, STEP = -12.3, WEST = -34.75, TALLW = -11.6
const LOW = 28.1, TALL = 33.35
/** Concrete block: fronts, the recess beside the brick, roof, and the overhang's edge band. */
const CE = 28.65, CR = 27.4, CN = 41.33, CW = -37.5, JOG = 5.36, TOP = 28.7, B0 = 10.5, B1 = 11.8
const box = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
/** Window heads of the upper storeys of the brick block; each window is 2.4 high. */
const HEADS = [12.6, 17.0, 21.6, 26.2, 30.9], HIGH = 2.4

/** The AT&T globe about (0, 0), radius 1: a disc, and the gaps between its bands drawn over it. */
const disc = (n: number): Pt[] => Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)])
/** Each gap: its left tip or edge, the middle of its curve above and below, and its right tip. */
const GAPS: [Pt, Pt, Pt, Pt, Pt][] = [
  [[-0.62, 0.79], [-0.02, 0.6], [0.66, 0.75], [-0.02, 0.45], [-0.6, 0.6]],
  [[-0.92, 0.4], [-0.15, 0.24], [0.84, 0.4], [-0.15, 0.0], [-0.88, 0.14]],
  [[-1.0, 0.02], [-0.1, -0.2], [0.98, 0.1], [-0.1, -0.42], [-0.96, -0.24]],
  [[-0.88, -0.44], [0, -0.6], [0.86, -0.36], [0, -0.72], [-0.78, -0.6]],
  [[-0.62, -0.74], [0.02, -0.82], [0.66, -0.66], [0.02, -0.9], [-0.54, -0.82]],
]
function globe(w: Wall, blue: string, gap: string, s: number, z: number, r: number, d: number, depth: number, n: number, seg: number) {
  const at = (p: Pt): Pt => [s + p[0] * r, z + p[1] * r], P = w.k.parts
  plate(P[blue], w, disc(n).map(at), d, depth ? d - depth : d)
  const curve = (a: Pt, m: Pt, b: Pt) => Array.from({ length: seg + 1 }, (_, i): Pt => {
    const t = i / seg, q = 1 - t, c = [2 * m[0] - (a[0] + b[0]) / 2, 2 * m[1] - (a[1] + b[1]) / 2]
    return at([q * q * a[0] + 2 * q * t * c[0] + t * t * b[0], q * q * a[1] + 2 * q * t * c[1] + t * t * b[1]])
  })
  for (const [l0, m0, tip, m1, l1] of GAPS) {
    const up = curve(l0, m0, tip), lo = curve(l1, m1, tip), p = P[gap], e = d + 0.02
    for (let i = 0; i < seg; i++) {
      p.tri(w.p(...lo[i], e), w.p(...lo[i + 1], e), w.p(...up[i], e))
      if (i < seg - 1) p.tri(w.p(...lo[i + 1], e), w.p(...up[i + 1], e), w.p(...up[i], e))
    }
  }
}

function build(D: boolean) {
  const base = {
    brick: finish('buff-brick', 0xc3b08f), concrete: finish('precast-concrete', 0xe0d9cb), rough: finish('ribbed-concrete', 0xb9b09c),
    window: { name: 'window', color: 0x4c5864, roughness: 0.3 }, roof: finish('gravel-roof', 0xa99f8f), blue: finish('att-blue', 0x1f8fd0, 0.6),
  }
  const k = new Kit(D ? { ...base, stone: finish('carved-limestone', 0xe2d5bb), shade: finish('joints', 0x8f8674), louvre: finish('grey-louvre', 0x9b9c98), white: finish('white-coping', 0xf1efe9), bronze: finish('bronze-frames', 0x665a50, 0.6), text: finish('sign-black', 0x4a4f57) } : base, 'brick', D)
  if (!D) Object.assign(k.parts, { stone: k.parts.concrete, shade: k.parts.rough, louvre: k.parts.roof, white: k.parts.concrete, bronze: k.parts.rough })
  const P = k.parts
  const all = (z: number) => (r: XY[]) => r.map(([x, y]): V3 => [x, y, z])
  /** Bars across a window: n upright, and one across the middle. */
  const bars = (w: Wall, s: number, h: number, z0: number, z1: number, n: number, d = -0.2, m = 'bronze') => {
    if (!D) return
    for (let i = 1; i < n; i++) { const c = s - h + (2 * h * i) / n; w.rect(m, c - 0.05, c + 0.05, z0, z1, d) }
    w.rect(m, s - h, s + h, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, d + 0.005)
  }
  /** A louvred opening: a grey panel, with its darker slats in the detail model. */
  const louvre = (w: Wall, s0: number, s1: number, z0: number, z1: number) => {
    w.rect('louvre', s0, s1, z0, z1, 0.03)
    if (D) { const n = Math.round((z1 - z0) / 0.45); for (let i = 0; i < n; i++) { const z = z0 + ((i + 0.25) * (z1 - z0)) / n; w.rect('shade', s0 + 0.08, s1 - 0.08, z, z + 0.18, 0.045) } }
  }

  // ---- Brick block: east front, its tall old part and the plainer north part
  type Col = { s: number; w: number; n?: number; rows?: number[]; wide?: number[]; vent?: number; carved?: number }
  /** Columns of windows with stone panels between them; returns the holes for the wall. */
  const columns = (w: Wall, cols: Col[], heads: number[]): Hole[] => cols.flatMap((c) => (c.rows ?? heads.map((_, i) => i)).flatMap((i): Hole[] => {
    const h = (c.wide?.includes(i) ? 1.45 : 1) * (c.w / 2), z1 = heads[i], z0 = z1 - HIGH
    if (c.vent === i) { louvre(w, c.s - h, c.s + h, z0, z1); return [] }
    bars(w, c.s, h, z0, z1, c.n ?? 2)
    if (D) w.block('stone', c.s - h - 0.08, c.s + h + 0.08, z0 - 0.14, z0, 0, 0.1, true)
    return [{ at: square(c.s, h, z0, z1) }]
  }))
  const spandrels = (w: Wall, cols: Col[], heads: number[]) => {
    for (const c of cols) {
      const rows = c.rows ?? heads.map((_, i) => i)
      for (const i of rows) if (rows.includes(i + 1)) {
        const h = (c.carved ?? c.w) / 2, z0 = heads[i] + 0.08, z1 = heads[i + 1] - HIGH - 0.16
        w.rect('stone', c.s - h, c.s + h, z0, z1, 0.03)
        // Carving, as flutes under a chevron.
        if (D) {
          for (const [o, a, b] of [[-0.6, 0.15, 0.6], [-0.2, 0.15, 0.3], [0.2, 0.15, 0.3], [0.6, 0.15, 0.6]]) w.rect('shade', c.s + o * h - 0.035, c.s + o * h + 0.035, z0 + a, z1 - b, 0.045)
          for (const e of [-1, 1]) plate(P.shade, w, [[c.s, z1 - 0.12], [c.s + e * h * 0.8, z1 - 0.42], [c.s + e * h * 0.8, z1 - 0.5], [c.s, z1 - 0.2]], 0.045)
        }
      }
    }
  }
  /** The ground storey's windows: a cut-cornered head with a stone tympanum, in a stepped stone surround. */
  const arch = (w: Wall, s: number, h: number, z0: number, top: number, vent = false): Hole[] => {
    const at = (o: number): Pt[] => [[s - h - o, z0], [s + h + o, z0], [s + h + o, top - 0.95 + o * 0.4], [s + h * 0.62, top - 0.18 + o], [s, top + o], [s - h * 0.62, top - 0.18 + o], [s - h - o, top - 0.95 + o * 0.4]]
    for (const e of [-1, 1]) {
      const x = (a: number, b: number): [number, number] => (e > 0 ? [s + a, s + b] : [s - b, s - a])
      w.rect('stone', ...x(h, h + 0.35), top - 1.9, top + 0.3, 0.03)
      plate(P.stone, w, [[s + e * h * 0.62, top + 0.3], [s + e * h, top + 0.3], [s + e * h, top - 0.95], [s + e * h * 0.62, top - 0.18]], 0.03)
    }
    plate(P.stone, w, [[s - h * 0.8, top + 0.75], [s - h * 0.8, top + 0.29], [s - h * 0.62, top - 0.18], [s, top], [s + h * 0.62, top - 0.18], [s + h * 0.8, top + 0.29], [s + h * 0.8, top + 0.75]], 0.035)
    if (D) {
      plate(P.stone, w, [[s - h, top - 0.95], [s + h, top - 0.95], [s + h * 0.62, top - 0.18], [s, top], [s - h * 0.62, top - 0.18]], -0.18)
      plate(P.shade, w, [[s - h * 0.7, top - 0.85], [s + h * 0.7, top - 0.85], [s + h * 0.45, top - 0.35], [s, top - 0.2], [s - h * 0.45, top - 0.35]], -0.17)
      for (const o of [-h / 3, h / 3]) w.rect('bronze', s + o - 0.08, s + o + 0.08, z0, top - 0.95, -0.18)
      w.rect('bronze', s - h, s + h, top - 1.75, top - 1.62, -0.175)
      if (vent) louvre(w.out(-0.2), s - h, s + h, z0, top - 0.95)
    }
    return [{ at: at(0) }]
  }
  /** Paired dark grooves up the brick. */
  const grooves = (w: Wall, at: number[], z0: number, z1: number) => { for (const s of at) w.rect('shade', s - (D ? 0.06 : 0.1), s + (D ? 0.06 : 0.1), z0, z1, 0.015) }
  const outline = (s1: number, tops: [number, number][]): Pt[] => { const r: Pt[] = [[0, 0], [s1, 0]]; let to = s1; for (const [s, z] of [...tops].reverse()) { r.push([to, z], [s, z]); to = s } return r }
  /** White coping along a stepped parapet, with the parapet's back. */
  const coped = (w: Wall, s1: number, tops: [number, number][], deck: number) => tops.forEach(([s, z], i) => {
    const e = tops[i + 1]?.[0] ?? s1
    w.block('white', s, e, z - 0.22, z + 0.04, -0.4, 0.07, D); w.behind('brick', s, e, deck, z - 0.2, -0.4)
    for (const [q, up] of [[s, false], [e, true]] as const) w.cross('brick', q, deck, z - 0.2, -0.4, 0, up)
  })

  const east = k.wall([E, S], [E, STEP]), v = (y: number) => y - S
  const eastTops: [number, number][] = [[0, 33.35], [v(-29), 33.2], [v(-19.55), 33.85], [v(-18), 33.1], [v(-13.8), 33.75]]
  const cols: Col[] = [{ s: v(-37.6), w: 1.5 }, { s: v(-32.1), w: 2.7, n: 3, carved: 1.3 }, { s: v(-27.15), w: 2.6, n: 3, carved: 1.3, vent: 3 }, { s: v(-22.05), w: 1.5 }, { s: v(-15.75), w: 1.5, wide: [2], vent: 3 }]
  const door = v(-15.9)
  glazed(east, 'brick', outline(east.L, eastTops), [...columns(east, cols, HEADS), ...arch(east, v(-38), 1.25, 5.3, 8.35), ...arch(east, v(-32.6), 1.25, 5.3, 8.35), ...arch(east, v(-27.65), 1.25, 5.3, 8.35), ...arch(east, v(-22.35), 1.3, 5.3, 8.35)], 0.25)
  spandrels(east, cols, HEADS)
  coped(east, east.L, eastTops, 32.5)
  grooves(east, D ? [v(-39), v(-38.7), v(-35), v(-34.1), v(-29.2), v(-23.7), v(-23.35), v(-18), v(-12.6)] : [v(-34.6), v(-29.2), v(-23.5), v(-18)], 9.9, 32.9)
  // Moulding over the two middle arches.
  east.block('stone', v(-35.2), v(-25.4), 9.3, 9.7, 0, 0.28, true)
  if (D) for (const y of [-34.3, -26.3]) plate(P.stone, east, [[v(y) - 0.25, 9.3], [v(y), 8.75], [v(y) + 0.25, 9.3]], 0.22, 0, true)
  {
    // The old main door, walled up: a gabled stone recess between carved piers, under a crest that runs up round the window above.
    const w = east, s = door
    w.block('stone', s - 2.15, s - 0.95, 0, 7.3, 0, 0.45); w.block('stone', s + 0.95, s + 2.15, 0, 7.3, 0, 0.45)
    w.block('stone', s + 2.15, s + 3.45, 0, 5.3, 0, 0.12)
    plate(P.stone, w, [[s - 2.15, 7.3], [s - 0.95, 7.3], [s, 8.55], [s + 0.95, 7.3], [s + 2.15, 7.3], [s + 1.75, 8.2], [s + 1.15, 8.5], [s + 0.95, 9.3], [s + 0.45, 9.55], [s, 10.0], [s - 0.45, 9.55], [s - 0.95, 9.3], [s - 1.15, 8.5], [s - 1.75, 8.2]], 0.4, 0)
    plate(P.stone, w, [[s - 0.95, 0], [s + 0.95, 0], [s + 0.95, 7.3], [s, 8.55], [s - 0.95, 7.3]], 0.05)
    if (D) {
      plate(P.shade, w, [[s - 0.95, 7.0], [s, 8.25], [s + 0.95, 7.0], [s + 0.95, 7.3], [s, 8.55], [s - 0.95, 7.3]], 0.12)
      for (const e of [-1, 1]) {
        w.block('shade', s + e * 1.55 - 0.16, s + e * 1.55 + 0.16, 6.6, 8.6, 0.4, 0.52, true)
        plate(P.stone, w, Array.from({ length: 8 }, (_, i): Pt => [s + e * 1.0 + 0.24 * Math.cos((i * Math.PI) / 4), 9.05 + 0.24 * Math.sin((i * Math.PI) / 4)]), 0.55, 0.4)
        plate(P.shade, w, [[s + e * 0.2, 8.95], [s + e * 0.65, 8.65], [s + e * 0.65, 9.3], [s + e * 0.2, 9.6]], 0.42)
      }
    }
    // Crest over the window above, and the finials on the piers.
    plate(P.stone, w, [[s - 1.55, 12.3], [s - 0.85, 12.75], [s + 0.85, 12.75], [s + 1.55, 12.3], [s + 1.55, 12.75], [s + 0.9, 13.2], [s + 0.3, 14.25], [s - 0.3, 14.25], [s - 0.9, 13.2], [s - 1.55, 12.75]], 0.12, D ? 0 : 0.12)
    for (const e of [-1, 1]) {
      plate(P.stone, w, [[s + e * 2.75 - 0.55, 13.1], [s + e * 2.75 + 0.55, 13.1], [s + e * 2.75 + 0.42, 14.4], [s + e * 2.75, 14.85], [s + e * 2.75 - 0.42, 14.4]], 0.3, D ? 0 : 0.3)
      if (D) plate(P.stone, w, [[s + e * 1.9 - 0.2, 15.7], [s + e * 1.9 + 0.2, 15.7], [s + e * 1.9, 16.6]], 0.15, 0)
    }
  }

  // North part, plain stone panels between its two columns of windows.
  const north = k.wall([E, STEP], [E, N]), n = (y: number) => y - STEP, NH = [12.4, 16.7, 21.1, 25.8]
  const ncols: Col[] = [{ s: n(-7.95), w: 1.85 }, { s: n(-3.0), w: 1.9 }]
  glazed(north, 'brick', square(north.L / 2, north.L / 2, 0, LOW), [...columns(north, ncols, NH), { at: square(n(-8.1), 1.28, 5.15, 7.7) }, { at: square(n(-3.05), 1.28, 5.15, 7.7) }], 0.25)
  for (const c of ncols) {
    const h = c.w / 2 + 0.02, x = c.s
    for (const [a, b] of [[7.8, 9.86], [12.45, 14.16], [16.75, 18.56], [21.15, 23.26], [25.85, 27.85]]) north.rect('stone', x - h, x + h, a, b, 0.03)
    if (D) { bars(north, x < 6 ? n(-8.1) : n(-3.05), 1.28, 5.15, 7.7, 3); north.block('stone', x - 1.4, x + 1.4, 5.0, 5.15, 0, 0.12, true) }
  }
  grooves(north, D ? [0.95, 1.5, 3.05, 7.95] : [1.2, 7.95], 5, 27.8)
  coped(north, north.L, [[0, LOW]], 27.4)

  // South front: three columns are in the photos, the rest is plain.
  const south = k.wall([TALLW, S], [E, S]), u = (x: number) => x - TALLW
  const southTops: [number, number][] = [[0, 33.1], [u(18.9), 33.45], [u(29.6), 33.75], [u(31.1), 33.45]]
  const scols: Col[] = [{ s: u(32.25), w: 1.5, wide: [] }, { s: u(26.9), w: 1.45 }, { s: u(21.25), w: 2.55, n: 3, rows: [0, 1, 2, 3], carved: 1.1 }, { s: u(15.65), w: 1.35, rows: [3], vent: 3 }]
  glazed(south, 'brick', outline(south.L, southTops), [...columns(south, scols, HEADS), ...arch(south, u(32.45), 1.35, 4.6, 8.1), ...arch(south, u(26.75), 1.3, 4.6, 8.1), ...arch(south, u(21.25), 1.25, 4.6, 8.1, true)], 0.25)
  spandrels(south, scols, HEADS)
  coped(south, south.L, southTops, 32.5)
  grooves(south, D ? [u(18.9), u(19.6), u(25.85), u(31.0), u(31.2)] : [u(19.2), u(31.1)], 9.9, 32.9)
  south.block('stone', u(18.9), u(23.6), 9.3, 9.6, 0, 0.28, true)
  if (D) for (const [x, h] of [[23.8, 0.35], [29.5, 0.12]]) south.block('stone', u(x) - h, u(x) + h, 7.6, 8.4, 0, 0.35, true)
  // The lower west part, and the walls between the roof levels.
  const sw = k.wall([WEST, S], [TALLW, S]), west = k.wall([WEST, N], [WEST, S])
  sw.rect('brick', 0, sw.L, 0, LOW); coped(sw, sw.L, [[0, LOW]], 27.4)
  west.rect('brick', 0, west.L, 0, LOW); coped(west, west.L, [[0, LOW]], 27.4)
  louvre(west, 1.35, 3.1, 23, 26.2)
  const brickN = k.wall([E, N], [WEST, N])
  brickN.rect('brick', 0, 10, 0, LOW); coped(brickN, brickN.L, [[0, LOW]], 27.4)
  brickN.rect('stone', 5.6, 7.7, B0, 18.2, 0.03)
  const deck = LOW - 0.7, high = TALL - 0.8
  k.lid([[WEST, S], [TALLW, S], [TALLW, -12.9], [-6, -12.9], [-6, -15.5], [10.5, -15.5], [10.5, -19], [23, -19], [23, STEP], [E, STEP], [E, N], [WEST, N]], deck, 'roof')
  k.lid([[TALLW, S], [E, S], [E, STEP], [23, STEP], [23, -19], [10.5, -19], [10.5, -15.5], [-6, -15.5], [-6, -12.9], [TALLW, -12.9]], high, 'roof')
  const back: XY[] = [[E, STEP], [23, STEP], [23, -19], [10.5, -19], [10.5, -15.5], [-6, -15.5], [-6, -12.9], [TALLW, -12.9], [TALLW, S]]
  for (let i = 0; i < back.length - 1; i++) { const w = k.wall(back[i], back[i + 1]), z = i < 2 ? 33.6 : TALL; w.rect('brick', 0, w.L, deck, z); coped(w, w.L, [[0, z]], high) }
  // Lift penthouse and a stair head.
  k.box(box(-6, 4, -19.5, -7.8), deck, 37.95, 'brick', 'roof'); k.roof(box(-6, 4, -19.5, -7.8), 38.4, 38.0, 0.35, 'roof', 0.1, 'white')
  k.box(box(-5.2, 1.3, -3.4, -0.6), deck, 30.4, 'brick', 'roof')
  if (D) for (const [x, y, a, h] of [[10, -29.5, 0.7, 1.2], [18.7, -38.6, 0.7, 0.9], [28.3, -38.8, 0.6, 0.9]]) k.box(box(x - a, x + a, y - a, y + a), high, high + h, 'white')
  k.box(box(-10.2, -6.8, -38.8, -30), high, high + 1.4, 'louvre')

  // ---- Low west annexe: a parapet round open cooling towers, over a loading bay
  {
    const r = box(-52.6, WEST, -39.9, N), top = 10.9
    k.wall(r[0], r[1]).rect('brick', 0, -52.6 * -1 + WEST, 0, top); k.wall(r[3], r[0]).rect('brick', 0, N + 39.9, 0, top)
    const f = k.wall(r[2], r[3])
    f.rect('concrete', 0, f.L, 8.9, top); f.level('rough', 0, f.L, 8.9, -3, 0, false); f.out(-3).rect('rough', 0, f.L, 0, 8.9)
    f.cross('brick', f.L, 0, 8.9, -3, 0, false); for (const s of [0, 6, 12, f.L - 0.5]) f.block('concrete', s, s + 0.5, 0, 8.9, -0.5, 0)
    P.concrete.loft([all(top)(r), all(top)(k.inset(r, 0.35)), all(9.3)(k.inset(r, 0.35))]); k.lid(k.inset(r, 0.35), 9.3, 'roof')
    for (const y of [-6.5, -16.8, -28]) {
      const q = box(-49, -44, y - 2.7, y + 2.7); k.box(q, 9.3, 13.3, 'louvre')
      const ring = (a: number, z: number) => Array.from({ length: D ? 16 : 8 }, (_, i): V3 => { const t = (2 * Math.PI * i) / (D ? 16 : 8); return [-46.5 + a * Math.cos(t), y + a * Math.sin(t), z] })
      P.louvre.loft([ring(1.9, 13.3), ring(1.9, 13.8)]); P.rough.cap(ring(1.9, 13.75), true)
    }
  }

  // ---- Concrete block. Its upper storeys hang out over a battered base on tapering brackets.
  const deckC = TOP - 0.75
  /** One side of the overhang: parapet in two steps, panels, edge band, and rib-framed slots. */
  const hung = (w: Wall, slots: number[], glass: boolean, brackets: number[], z = TOP) => {
    const L = w.L, F = -0.2
    w.block('concrete', 0, L, 27.5, z, -0.45, 0.1, true); w.block('concrete', 0, L, 25.95, 27.5, F, 0, true); w.rect('concrete', 0, L, B1, 25.95, F)
    w.block('rough', 0, L, B0, B1, F, 0.12); w.behind('concrete', 0, L, deckC, z, -0.45)
    if (D) w.block('white', 0, L, z - 0.12, z + 0.03, -0.45, 0.13)
    for (const s of slots) {
      for (const e of [-1, 1]) w.block('concrete', s + e * 0.36 - 0.09, s + e * 0.36 + 0.09, B1, 25.95, F, D ? 0.08 : 0.02)
      if (glass) for (const [a, b] of [[12.95, 15.6], [17.7, 20.4], [22.6, 24.9]]) w.rect('window', s - (D ? 0.24 : 0.27), s + (D ? 0.24 : 0.27), a, b, F + 0.03)
      else if (!D) w.rect('rough', s - 0.27, s + 0.27, B1, 25.95, F + 0.02)
      // The ribs flare at their feet round a sloping sill.
      if (D) for (const e of [-1, 1]) plate(P.concrete, w, [[s + e * 0.27, B1], [s + e * 0.6, B1], [s + e * 0.45, 13], [s + e * 0.27, 13]], 0.015)
    }
    if (D) {
      for (const y of [16.65, 21.25]) w.rect('shade', 0, L, y - 0.03, y + 0.03, F + 0.012)
      for (let i = 0; i < slots.length - 1; i++) { const m = (slots[i] + slots[i + 1]) / 2; w.rect('shade', m - 0.03, m + 0.03, B1, 25.95, F + 0.012) }
    }
    for (const s of brackets) {
      const f = (o: number, h: number, d: number): V3 => w.p(s + o, h, d), c = P.concrete
      const t0 = f(-0.92, B0, 0), t1 = f(0.92, B0, 0), b0 = f(-0.48, 7.7, -1.1), b1 = f(0.48, 7.7, -1.1), k0 = f(-0.92, B0, -2.6), k1 = f(0.92, B0, -2.6), j0 = f(-0.48, 7.7, -2.3), j1 = f(0.48, 7.7, -2.3)
      c.quad(b0, b1, t1, t0); c.quad(b1, j1, k1, t1); c.quad(j0, b0, t0, k0); c.quad(j0, j1, b1, b0)
    }
  }
  const eN = k.wall([CE, 20.5], [CE, CN]), nW = k.wall([CE, CN], [CW, CN]), wN = k.wall([CW, CN], [CW, 35.2])
  const eS = k.wall([CE, JOG], [CE, 11.8]), eR = k.wall([CR, N], [CR, JOG])
  hung(eN, [25.3, 30.12, 34.95, 39.85].map((y) => y - 20.5), true, [23.1, 27.85, 32.6, 37.4].map((y) => y - 20.5))
  const pitch = (nW.L - 2.96) / 13, slotsN = Array.from({ length: 14 }, (_, i) => 1.48 + i * pitch)
  hung(nW, slotsN, false, slotsN.slice(0, 13).map((s) => s + pitch / 2))
  hung(wN, [1.48], false, [3.93]); louvre(wN.out(-0.17), 2.1, 3.9, 21.6, 25.9)
  hung(eS, [6.95 - JOG], true, []); hung(eR, [3.1 - N], true, [])
  const jog = k.wall([CR, JOG], [CE, JOG]); jog.rect('concrete', 0, jog.L, B0, TOP)
  // Base: battered walls under the overhang, and its soffit.
  {
    const foot = 0.35, head = 2.4, z = 9.6
    const line = (o: number): XY[] => [[CE - o, 20.5], [CE - o, CN - o], [CW + o, CN - o], [CW + o, 35.2]]
    const lo = line(foot), hi = line(head), lip = line(head + 0.35)
    for (let i = 0; i < 3; i++) {
      P.rough.quad([...lo[i], 0], [...lo[i + 1], 0], [...hi[i + 1], z], [...hi[i], z])
      P.concrete.quad([...lip[i], z], [...lip[i + 1], z], [...lip[i + 1], B0], [...lip[i], B0]); P.rough.quad([...hi[i], z], [...hi[i + 1], z], [...lip[i + 1], z], [...lip[i], z])
      const a = line(-0.12)[i], b = line(-0.12)[i + 1]; P.concrete.quad([...lip[i], B0], [...lip[i + 1], B0], [...b, B0], [...a, B0])
    }
  }
  // Main west wall, flush panels and louvres down to the yard.
  const cw = k.wall([WEST, 26], [WEST, N]), y = (q: number) => 26 - q
  cw.rect('concrete', 0, cw.L, 0, TOP); cw.block('white', 0, cw.L, TOP - 0.15, TOP + 0.03, -0.45, 0.06); cw.behind('concrete', 0, cw.L, deckC, TOP, -0.45)
  for (const [a, b, c, d] of [[24.0, 18.8, 22.6, 27.0], [17.3, 16.0, 17.6, 22.4], [5.6, 2.8, 17.5, 22.4], [24.0, 21.9, 13, 17.5], [14.4, 13, 13.1, 17.5], [10, 7.3, 12.8, 17.5], [14.5, 13.1, 2.5, 8.2], [10, 7.3, 2.5, 8.2]]) louvre(cw, y(a), y(b), c, d)
  if (D) { for (const z of [12.75, 17.5, 22.4, 27.05]) cw.rect('shade', 0, cw.L, z - 0.03, z + 0.03, 0.012); for (let s = 2.9; s < cw.L; s += 2.93) cw.rect('shade', s - 0.03, s + 0.03, 2, TOP - 0.2, 0.011) }
  k.lid([[CR - 0.4, N], [CR - 0.4, JOG], [CE - 0.4, JOG], [CE - 0.4, CN - 0.4], [CW + 0.4, CN - 0.4], [CW + 0.4, 30], [WEST + 0.4, 30], [WEST + 0.4, N]], deckC, 'roof')
  brickN.rect('concrete', E - CR, brickN.L, LOW, TOP, 0.01); brickN.behind('concrete', E - CR, brickN.L, LOW, TOP, 0)
  // Shaft with two open wells on the roof, and vents.
  k.box(box(6.9, 13.2, N, 5), deckC, 29.7, 'concrete', 'white'); for (const [a, b] of [[0.3, 2.3], [2.7, 4.7]]) k.lid(box(7.4, 12.7, a, b), 29.72, 'shade')
  if (D) for (const [a, b, h] of [[-7.8, 6.2, 0.75], [-5.4, 38, 0.45], [16.6, 38, 0.45], [7, 17, 0.4], [13.2, 17, 0.4], [7, 10.8, 0.4], [13.2, 10.8, 0.4]]) k.box(box(a - h, a + h, b - h, b + h), deckC, deckC + 1.1, 'white')

  // ---- Entrance recess between the brick and the stair tower: a ribbed screen wall and dark glass
  {
    const f = k.wall([25.4, N], [25.4, 11.8]), sc = k.wall([32.4, N + 0.5], [25.4, N + 0.5])
    f.rect('window', 0, f.L, 5.0, B0, 0); f.rect('rough', 0, f.L, 0, 5.0, 0.01)
    if (D) { for (let s = 1.2; s < f.L; s += 2.3) f.rect('bronze', s - 0.06, s + 0.06, 5, B0, 0.05); for (const z of [7.4, 9.2]) f.rect('bronze', 0, f.L, z - 0.05, z + 0.05, 0.045) }
    P.concrete.quad([25.4, 11.8, B0], [CE + 0.12, 11.8, B0], [CE + 0.12, JOG, B0], [25.4, JOG, B0]); P.concrete.quad([25.4, JOG, B0], [CR + 0.12, JOG, B0], [CR + 0.12, N, B0], [25.4, N, B0])
    sc.block('rough', 0, sc.L, 0, 10.4, -0.5, 0)
    if (D) for (let s = 0.7; s < sc.L; s += 0.9) sc.rect('shade', s - 0.05, s + 0.05, 5, 10.3, 0.012)
  }

  // ---- Stair towers in ribbed concrete
  const tower = box(23.9, 31.0, 11.8, 20.5), TT = 31.2
  P.rough.loft([all(0)(tower), all(TT - 0.2)(tower)]); k.box(k.inset(tower, -0.06), TT - 0.2, TT, 'shade', 'louvre')
  const face = k.wall([31, 11.8], [31, 20.5]), side = k.wall([31, 20.5], [23.9, 20.5])
  if (D) {
    for (const s of [2.8, 5.9]) face.rect('shade', s - 0.04, s + 0.04, 0, TT - 0.2, 0.012)
    for (const z of [8.2, 12.9, 17.9, 22.8, 27.2]) { face.rect('shade', 0, face.L, z - 0.03, z + 0.03, 0.013); side.rect('shade', 0, side.L, z - 0.03, z + 0.03, 0.013) }
  }
  globe(face, 'blue', 'rough', 16.0 - 11.8, 28.7, 1.42, D ? 0.22 : 0.05, D ? 0.22 : 0, D ? 28 : 14, D ? 8 : 4)
  if (D) {
    face.block('white', 14.55 - 11.8, 17.1 - 11.8, 8.2, 9.75, 0, 0.15, true)
    globe(face, 'blue', 'white', 15.35 - 11.8, 8.98, 0.36, 0.17, 0, 14, 4)
    label(P.text, face, 'AT&T', 15.85 - 11.8, 16.7 - 11.8, 8.84, 0.3, 0.17, 0.2)
  } else face.rect('concrete', 14.55 - 11.8, 17.1 - 11.8, 8.2, 9.75, 0.05)
  {
    const r = box(-39.3, -32.3, 26, 35.2), T2 = 29.6, w = k.wall([-39.3, 35.2], [-39.3, 26])
    k.wall(r[0], r[1]).rect('rough', 0, 7, 0, T2 - 0.15); k.wall(r[1], r[2]).rect('rough', 0, 9.2, deckC, T2 - 0.15); k.wall(r[2], r[3]).rect('rough', 0, 7, 0, T2 - 0.15)
    const a = 35.2 - 28.5, b = 35.2 - 26.75, d = -0.35
    w.rect('rough', 0, a, 0, T2 - 0.15); w.rect('rough', b, w.L, 0, T2 - 0.15)
    w.cross('rough', a, 0, T2 - 0.15, d, 0, true); w.cross('rough', b, 0, T2 - 0.15, d, 0, false); w.rect('concrete', a, b, 0, T2 - 0.15, d)
    for (const [z0, z1] of [[9.7, 12], [14.1, 16.5], [18.6, 21.1], [23.3, 25.6], [27.7, 29.2]]) { w.rect('window', a, b, z0, z1, d + 0.04); if (D) { w.rect('white', a + 1.15, a + 1.22, z0, z1, d + 0.06); w.rect('white', a, b, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, d + 0.06) } }
    k.box(k.inset(r, -0.05), T2 - 0.15, T2, 'shade', 'louvre', true)
    if (D) for (const z of [17.2, 22, 26.4]) w.rect('shade', 0, a, z - 0.03, z + 0.03, 0.012)
  }
  // Drop the low model's second names, so that each part is moved once; then stand it on its lowest ground.
  k.parts = Object.fromEntries(Object.keys(k.swatches).map((m) => [m, P[m]]))
  for (const p of Object.values(k.parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] - BASE)
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-att-building', `gso-att-building${d ? '.detail' : ''}.glb`, ANCHOR[0], ANCHOR[1])
