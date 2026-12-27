/**
 * L. Richardson Preyer Federal Building (United States Post Office and Court
 * House), 324 West Market Street, Greensboro, North Carolina. Murphy &
 * Olmsted, 1931-33. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-preyer-courthouse.ts
 *
 * Writes the low and the detail model. Frame: x along Market Street, y north
 * (bearing 2.9), metres about the middle of OSM way/325370727. Heights in this
 * file are above 249.96 m on the map's terrain; the model is written from Z0,
 * the lowest ground under it (north-west). The ground climbs 2 m to Market
 * Street, so the south front's walls run down into the hill.
 *
 * PLAN: published, 202 ft 8 in by 150 ft 4 in (nomination GF0034), against
 *   61.3 x 44.4 m in OSM; walls fitted at 60.5 x 45.0 without the pavilions.
 *   Roof parts from NC OneMap orthophotos, 2010 to the latest.
 * HEIGHTS (no lidar covers Greensboro; no published height was found): camera
 *   fit of three photos (SE, S, SW) solved together, residuals mostly under 5
 *   px; their eye heights agree with the terrain within 0.2 m. Wings 17.5,
 *   shoulders 20.3, towers 22.9, spine eaves 20.5, chimney 24.9, first-floor
 *   roof 9.8; each +/- 0.3 (chimney 0.5), so the towers stand 20 m over Market Street.
 * PUBLISHED, GF0034: five storeys on a granite basement, fifteen bays by
 *   nineteen, U-shaped upper floors, tile skirt roof with antefixes, eagle
 *   heads over federal shields, a courtroom on the east side with bridges at
 *   both ends, and how the north front differs from the south.
 * ESTIMATED: the north-east addition (way/325370733, after 2010), 9 m from
 *   its shadow, +/- 1.5, drawn plain; the slope of the tile roof; heights of
 *   courtroom, bridges and lift shafts, from the lean of the 2010 orthophoto,
 *   +/- 1 m; depths of reveals.
 * UNSEEN: the north front. It follows the south one with the differences the
 *   nomination gives (one door, stone grilles beside it); its stair is simple.
 *   The east side is seen only at its south end and from above: the rest of
 *   its walls are plain.
 * LEFT OUT: window air conditioners, aerials, railings, the seals on the
 *   window panels, notices, the lawn sign, the guard hut and the fence.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: UNITED
 *   STATES POST OFFICE AND COURT HOUSE, 0.38 m high, traced letter by letter
 *   from Highsmith's square-on photo, with its pointed O and angular S. The
 *   USA and GNC of the pierced grilles are 0.25 m, in the detail model only.
 * NIGHT: windows glow and the lanterns on the four stone standards are lit.
 * METAL: none. The doors' aluminium is satin and small.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Carol M. Highsmith, public domain (Library of Congress), 2014630086,
 *     2014630087 (grille), 2014630088, 2014630090
 *   Warren LeMay, CC0 (2 Sept 2019): L._Richardson_Preyer_Federal_Building,
 *     _Greensboro,_NC_(...).jpg; the catalog lists each one used
 *   panoramio user "Greensboro, NC (@gre…", CC BY-SA 3.0:
 *     L._Richardson_Preyer_Federal_Building_^_Court_House_-_panoramio.jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Hole, type Wall, type XY } from './dur-hill-building'
import { length, plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { Part } from './mesh'
import { PALETTE, finish } from './palette'

// ---- Shared with gso-guilford-courthouse.ts

/** A wall whose `s` counts from its middle: `c` is that middle, `side` the way it faces. */
export const facing = (k: Kit, side: 'n' | 's' | 'e' | 'w', out: number, mid = 0): Wall =>
  side === 's' ? k.wall([mid, -out], [mid + 1, -out]) : side === 'n' ? k.wall([mid, out], [mid - 1, out]) : side === 'e' ? k.wall([out, mid], [out, mid + 1]) : k.wall([-out, mid], [-out, mid - 1])
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
export const span = (a: number, b: number, z0: number, z1: number): Pt[] => [[a, z0], [b, z0], [b, z1], [a, z1]]

/** Capitals in a unit box. `angular` gives the pointed bowls of the Art Deco inscription. */
function capital(c: string, angular: boolean, n: number): Pen {
  const q = new Pen()
  const bowl = (from: number, to: number) => { q.moveTo([0.5 + 0.5 * Math.cos(from), 0.5 + 0.5 * Math.sin(from)]); for (let i = 1; i <= n; i++) { const a = from + ((to - from) * i) / n; q.lineTo([0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)]) } }
  switch (c) {
    case 'A': q.moveTo([0, 0]).lineTo([0.5, 1]).lineTo([1, 0]); q.moveTo([0.18, 0.34]).lineTo([0.82, 0.34]); break
    case 'C': case 'G':
      if (angular) q.moveTo([1, 0.78]).lineTo([0.62, 1]).lineTo([0, 0.6]).lineTo([0, 0.4]).lineTo([0.62, 0]).lineTo([1, 0.22]); else bowl(0.8, 5.5)
      if (c === 'G') q.moveTo([0.6, 0.42]).lineTo([1, 0.42]).lineTo([1, 0.1]); break
    case 'D': q.moveTo([0, 0]).lineTo([0, 1]); if (angular) q.lineTo([0.4, 1]).lineTo([1, 0.55]).lineTo([1, 0.45]).lineTo([0.4, 0]).lineTo([0, 0]); else q.lineTo([0.4, 1]).quadTo([1, 1], [1, 0.5], 3).quadTo([1, 0], [0.4, 0], 3).lineTo([0, 0]); break
    case 'E': q.moveTo([1, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([1, 0]); q.moveTo([0, 0.5]).lineTo([0.8, 0.5]); break
    case 'F': q.moveTo([1, 1]).lineTo([0, 1]).lineTo([0, 0]); q.moveTo([0, 0.5]).lineTo([0.8, 0.5]); break
    case 'H': q.moveTo([0, 0]).lineTo([0, 1]); q.moveTo([1, 0]).lineTo([1, 1]); q.moveTo([0, 0.5]).lineTo([1, 0.5]); break
    case 'I': q.moveTo([0.5, 0]).lineTo([0.5, 1]); break
    case 'L': q.moveTo([0, 1]).lineTo([0, 0]).lineTo([1, 0]); break
    case 'N': q.moveTo([0, 0]).lineTo([0, 1]).lineTo([1, 0]).lineTo([1, 1]); break
    case 'O': if (angular) q.moveTo([0.5, 0]).lineTo([1, 0.35]).lineTo([1, 0.65]).lineTo([0.5, 1]).lineTo([0, 0.65]).lineTo([0, 0.35]).lineTo([0.5, 0]); else q.circle([0.5, 0.5], 0.5, 0.5, n); break
    case 'P': case 'R':
      q.moveTo([0, 0]).lineTo([0, 1]); if (angular) q.lineTo([0.5, 1]).lineTo([1, 0.76]).lineTo([0.5, 0.45]).lineTo([0, 0.45]); else q.lineTo([0.6, 1]).quadTo([1, 1], [1, 0.74], 2).quadTo([1, 0.48], [0.6, 0.48], 2).lineTo([0, 0.48])
      if (c === 'R') q.moveTo([0.5, 0.46]).lineTo([1, 0]); break
    case 'S': if (angular) q.moveTo([1, 0.82]).lineTo([0.6, 1]).lineTo([0.05, 0.74]).lineTo([1, 0.3]).lineTo([0.4, 0]).lineTo([0, 0.18]); else q.moveTo([0.95, 0.8]).quadTo([0.85, 1], [0.5, 1], 2).quadTo([0.05, 1], [0.05, 0.74], 2).quadTo([0.05, 0.56], [0.5, 0.5], 2).quadTo([1, 0.44], [1, 0.25], 2).quadTo([1, 0], [0.5, 0], 2).quadTo([0.1, 0], [0, 0.22], 2); break
    case 'T': q.moveTo([0, 1]).lineTo([1, 1]); q.moveTo([0.5, 1]).lineTo([0.5, 0]); break
    case 'U': q.moveTo([0, 1]).lineTo([0, 0.3]); if (angular) q.lineTo([0.5, 0]).lineTo([1, 0.3]); else q.quadTo([0, 0], [0.5, 0], 3).quadTo([1, 0], [1, 0.3], 3); q.lineTo([1, 1]); break
    default: throw new Error(`no letter ${c}`)
  }
  return q
}
/** Letters at traced places, [letter, left, right] in metres along the wall; faces only. */
export function inscription(p: Part, w: Wall, letters: [string, number, number][], z: number, h: number, d: number, weight: number, angular = false) {
  for (const [c, a, b] of letters) {
    const pen = capital(c, angular, 10), m = weight / 2
    pen.paths = pen.paths.map((q) => q.map(([u, v]): Pt => [a + m + u * (b - a - weight), z + m + v * (h - weight)]))
    strokes(p, pen.paths, { width: weight, depth: 0, flat: true, place: (u, v) => w.p(u, v, d) })
  }
}

// ---- The building

const Z0 = 0.72
const X = 22.52, Y = 30.23, YI = 19.32
const WT = 3.9, BELT = 9.78, U0 = 10.04, U1 = 15.68, G0 = 4.82, G1 = 7.67, TOP = 17.48, SHO = 20.35, TT = 22.87
const PV = 0.87, EN = 1.22
const BAYS = [8.82, 11.71, 14.54, 17.42, 20.31], ENDS = [21.84, 24.67, 27.55], MID = [5.8, 8.65, 11.47, 14.49, 17.18]
const both = (l: number[]) => [...l.map((v) => -v), ...l]

/** Letters of the inscription: left and right edges in the enlarged photo (1660 px wide). */
const WORDS: [string, number, number][] = [
  ['U', 42, 96], ['N', 106, 152], ['I', 158, 184], ['T', 186, 222], ['E', 226, 256], ['D', 262, 304], ['S', 318, 356], ['T', 356, 392], ['A', 386, 432], ['T', 426, 464], ['E', 472, 504], ['S', 506, 540],
  ['P', 566, 602], ['O', 604, 648], ['S', 650, 690], ['T', 688, 722], ['O', 726, 780], ['F', 790, 828], ['F', 836, 872], ['I', 874, 898], ['C', 900, 940], ['E', 946, 978],
  ['A', 1002, 1048], ['N', 1050, 1094], ['D', 1100, 1144], ['C', 1158, 1202], ['O', 1206, 1250], ['U', 1254, 1296], ['R', 1300, 1338], ['T', 1336, 1370], ['H', 1406, 1446], ['O', 1450, 1494], ['U', 1498, 1540], ['S', 1542, 1576], ['E', 1580, 1608],
]

function build(detail: boolean) {
  const base = {
    stone: finish('limestone', 0xe8dcc8), granite: finish('granite', 0xd9d6cc), window: { ...PALETTE.window, color: 0x5f6e79 },
    grey: finish('grey-panels', 0x8b8985), tile: finish('roof-tile', 0xcb9b74), roof: { ...PALETTE.roof, color: 0xb4b3ae },
  }
  const k = new Kit(detail ? { ...base, carving: finish('carving', 0xbfb29c), dark: finish('grille-shadow', 0x57534d), alu: finish('aluminium', 0xc6c9ca, 0.6), lantern: finish('neon-lantern', 0xf3ecd9, 0.6) } : base, 'stone', detail)
  if (!detail) Object.assign(k.parts, { carving: k.parts.stone, dark: k.parts.grey, alu: k.parts.grey, lantern: k.parts.stone })
  const P = k.parts

  // ---- Windows: holes in the detail model, panels on the wall in the low one
  type Win = { s: number; w: number; z0: number; z1: number; panel?: [number, number]; bars?: number[]; mull?: boolean }
  const tall = (s: number, w = 1.48): Win => ({ s, w, z0: U0, z1: U1, panel: [12.4, 13.45], bars: [11.25, 14.6], mull: true })
  const ground = (s: number, w = 1.2): Win => ({ s, w, z0: G0, z1: G1, bars: [6.85] })
  const small = (s: number, w: number, z0: number, z1: number): Win => ({ s, w, z0, z1, bars: [(z0 + z1) / 2] })
  const wall = (w: Wall, s0: number, s1: number, z0: number, z1: number, wins: Win[] = [], m = 'stone', depth = 0.32) => {
    if (!detail) {
      w.rect(m, s0, s1, z0, z1)
      for (const h of wins) { w.rect('window', h.s - h.w / 2, h.s + h.w / 2, h.z0, h.z1, 0.03); if (h.panel) w.rect('grey', h.s - h.w / 2, h.s + h.w / 2, ...h.panel, 0.05) }
      return
    }
    w.face(s0, s1, z0, z1, wins.map((h): Hole => ({ s: h.s, w: h.w, z0: h.z0, z1: h.z1, depth, sheet: 'window', items: h.panel ? [[...h.panel, 'grey']] : [] })), m)
    for (const h of wins) {
      for (const z of h.bars ?? []) w.rect('grey', h.s - h.w / 2, h.s + h.w / 2, z - 0.04, z + 0.04, -depth + 0.03)
      if (h.mull) w.rect('grey', h.s - 0.07, h.s + 0.07, h.z0, h.z1, -depth + 0.05)
    }
  }
  // ---- Low carving, drawn flat on the wall
  const fret = (w: Wall, s0: number, s1: number, z = 8.55, h = 0.4, d = 0.02) => {
    if (!detail) return
    const n = Math.round((s1 - s0) / 1.15), u = (s1 - s0) / n, t = 0.07
    w.rect('carving', s0, s1, z, z + t, d); w.rect('carving', s0, s1, z + h - t, z + h, d)
    for (let i = 0; i < n; i++) { const a = s0 + i * u; w.rect('carving', a + 0.18 * u, a + 0.18 * u + t, z + t, z + h * 0.68, d); w.rect('carving', a + 0.18 * u, a + 0.62 * u, z + h * 0.5, z + h * 0.68, d); w.rect('carving', a + 0.8 * u, a + 0.8 * u + t, z + t, z + h - t, d) }
  }
  const lotus = (w: Wall, s0: number, s1: number, z = 16.62, d = 0.02) => {
    if (!detail) return
    const n = Math.round((s1 - s0) / 0.93)
    for (let i = 0; i < n; i++) { const c = s0 + ((i + 0.5) * (s1 - s0)) / n; plate(P.carving, w, ([[-0.24, 0], [0.24, 0], [0.31, 0.4], [0.14, 0.4], [0.1, 0.14], [-0.1, 0.14], [-0.14, 0.4], [-0.31, 0.4]] as Pt[]).map(([a, b]) => [c + a, z + b]), d) }
  }
  const holes = (w: Wall, shapes: Pt[][], d: number) => { for (const q of shapes) plate(P.dark, w, q, d) }
  /** The pierced panel of ring tracery below a tower's parapet. */
  const rings = (w: Wall, c: number, z0: number, z1: number, d = 0.015) => {
    if (!detail) { w.rect('grey', c - 0.6, c + 0.6, z0, z1, 0.03); return }
    const out: Pt[][] = [], r = 0.115, h = (z1 - z0) / 4
    for (const m of [-0.33, 0.33]) for (let j = 0; j < 4; j++) {
      const z = z0 + (j + 0.5) * h
      for (const e of [-0.2, 0, 0.2]) out.push(Array.from({ length: 6 }, (_, i): Pt => [c + m + e * 1.05 + (e ? 0.75 : 1) * r * Math.cos((i * Math.PI) / 3), z + r * Math.sin((i * Math.PI) / 3)]))
      if (j < 3) for (const e of [-0.105, 0.105]) out.push([[c + m + e - 0.05, z + h / 2], [c + m + e, z + h / 2 - 0.05], [c + m + e + 0.05, z + h / 2], [c + m + e, z + h / 2 + 0.05]])
    }
    holes(w, out, d)
  }
  /** Pierced panel with USA on top, three rows of diamonds and GNC below. */
  const usa = (w: Wall, c: number, d: number) => {
    if (!detail) { w.rect('grey', c - 0.31, c + 0.31, 4.95, 7.68, d + 0.03); return }
    const out: Pt[][] = [], u = 0.545
    for (let j = 0; j < 5; j++) {
      const z = 4.96 + j * u
      for (const e of [-0.26, -0.11, 0.11, 0.26]) for (const v of [0.03, 0.42]) out.push(span(c + e - 0.05, c + e + 0.05, z + v, z + v + 0.05))
      if (j === 0 || j === 4) {
        w.rect('dark', c - 0.31, c + 0.31, z + 0.13, z + 0.37, d + 0.015)
        const l: [string, number, number][] = j ? [['U', -0.29, -0.1], ['S', -0.08, 0.08], ['A', 0.09, 0.3]] : [['G', -0.3, -0.1], ['N', -0.08, 0.08], ['C', 0.1, 0.3]]
        inscription(P.stone, w, l.map(([a, b, e]) => [a, c + b, c + e]), z + 0.13, 0.24, d + 0.03, 0.055)
      } else for (const e of [-0.185, 0.185]) {
        const x = c + e, m = z + 0.25, s = 0.08, o = 0.125
        out.push([[x - s, m], [x, m - s], [x + s, m], [x, m + s]])
        for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) out.push([[x + a * o, m + b * o], [x + a * o, m + b * 0.03], [x + a * 0.03, m + b * o]])
      }
    }
    holes(w, out, d + 0.015)
  }
  /** The tall grille beside the pilasters: rows of slanting leaves about a stem, with waves between. */
  const leaves = (w: Wall, c: number, d: number) => {
    if (!detail) { w.rect('grey', c - 0.38, c + 0.38, 10.1, 15.75, d + 0.03); return }
    const out: Pt[][] = []
    for (let j = 0; j < 17; j++) {
      const z = 10.1 + j * 0.335, wave = j === 5 || j === 11
      for (const e of [-1, 1]) {
        if (wave) out.push(span(c + e * 0.22 - 0.16, c + e * 0.22 + 0.16, z + 0.03, z + 0.1), span(c + e * 0.22 - 0.16, c + e * 0.22 + 0.16, z + 0.19, z + 0.26))
        else out.push([[c + e * 0.07, z + 0.02], [c + e * 0.38, z + 0.12], [c + e * 0.38, z + 0.28], [c + e * 0.07, z + 0.2]])
      }
    }
    holes(w, out, d + 0.015)
  }
  /** Granite footing and the moulding on it. */
  const footing = (w: Wall, s0: number, s1: number, wins: Win[] = [], d = 0.08) => {
    // Outer corners meet the next side's footing.
    const end = w === west || w === east ? Y : X
    if (s0 === -end) s0 -= d; if (s1 === end) s1 += d
    wall(w.out(d), s0, s1, Z0, WT, wins, 'granite', 0.2)
    w.cross('granite', s0, Z0, WT, 0, d, false); w.cross('granite', s1, Z0, WT, 0, d, true)
    if (detail) { for (const [a, b, o] of [[WT, WT + 0.12, 0.16], [WT + 0.12, WT + 0.3, 0.07]]) { w.rect('stone', s0, s1, a, b, o); w.level('stone', s0, s1, b, 0, o); w.level('stone', s0, s1, a, 0, o, false) } } else w.level('granite', s0, s1, WT, 0, d)
  }

  const south = facing(k, 's', Y), north = facing(k, 'n', Y), west = facing(k, 'w', X), east = facing(k, 'e', X)

  // ---- The two long bars of the upper floors, and the first floor under them
  for (const w of [south, north]) for (const e of [-1, 1]) {
    const [a, b] = e < 0 ? [-X, -7.61] : [7.61, X], bays = BAYS.map((v) => v * e)
    // Basement grilles show on the falling ground: west half of Market Street, all of the north.
    const low = w === south && e > 0 ? [] : bays.map((s) => ({ ...small(s, 1.0, w === south ? 2.7 : 1.9, 3.15), bars: [] }))
    footing(w, a, b, detail ? low : [])
    wall(w, a, b, WT, BELT, bays.map((s) => ground(s)))
    wall(w, a, b, BELT, TOP, bays.map((s) => tall(s)))
    fret(w, a, b); lotus(w, a, b)
    if (detail) w.rect('carving', a, b, 9.68, BELT, 0.02)
  }
  // Ends. West: all windows down to the basement. East: the north end is behind the addition.
  {
    const w = west, ws = both(ENDS), mids = both(MID)
    footing(w, -Y, Y, [...ws, ...mids].map((s) => ({ ...small(s, 0.95, 1.75, 3.2), bars: [] })))
    wall(w, -Y, Y, WT, BELT, [...ws.map((s) => ground(s, 0.95)), ...mids.map((s) => ground(s, 1.04))])
    fret(w, -Y, -4.4); fret(w, 4.4, Y)
    for (const e of [-1, 1]) {
      const [a, b] = e < 0 ? [-Y, -YI] : [YI, Y]
      wall(w, a, b, BELT, TOP, ENDS.map((s) => tall(s * e, 1.3))); lotus(w, a, b)
      footing(east, a, b, [])
      wall(east, a, b, WT, BELT, e < 0 ? ENDS.map((s) => ground(s * e, 0.95)) : [])
      wall(east, a, b, BELT, TOP, ENDS.map((s) => tall(s * e, 1.3))); lotus(east, a, b)
    }
    // Parapet of the first-floor roof.
    w.level('stone', -YI, YI, BELT, -0.45, 0); w.behind('stone', -YI, YI, 9.4, BELT, -0.45)
    if (detail) w.rect('carving', -Y, Y, 9.62, 9.7, 0.02)
    // Postal lobby entrance: pilasters, three pierced panels, a carved pediment over a small door.
    for (const s of [-4.15, -1.35, 1.35, 4.15]) { w.block('stone', s - 0.28, s + 0.28, WT, 9.25, 0, 0.2); if (detail) for (const f of [-0.12, 0.12]) w.rect('carving', s + f - 0.03, s + f + 0.03, WT + 0.4, 8.8, 0.215) }
    for (const c of [-2.75, 0, 2.75]) {
      if (!detail) { w.rect('grey', c - 0.5, c + 0.5, 5.2, 7.65, 0.03); continue }
      const out: Pt[][] = []
      for (let j = 0; j < 4; j++) for (const u of [-0.3, 0.3]) { const z = 5.35 + j * 0.62, x = c + u; out.push([[x - 0.15, z], [x, z - 0.17], [x + 0.15, z], [x, z + 0.17]], span(x - 0.2, x + 0.2, z + 0.26, z + 0.33)) }
      holes(w, out, 0.015)
      if (c) holes(w, [0, 1, 2].flatMap((j) => [-0.22, 0.22].map((u): Pt[] => { const z = 1.95 + j * 0.45, x = c * 1.05 + u; return [[x - 0.13, z], [x, z - 0.15], [x + 0.13, z], [x, z + 0.15]] })), 0.1)
    }
    length(w, 'granite', -1.75, 1.75, Z0, 4.35, 0, 0.45)
    plate(P.granite, w, detail ? [[-1.85, 4.35], [1.85, 4.35], [1.85, 4.62], [1.1, 4.82], [0, 5.02], [-1.1, 4.82], [-1.85, 4.62]] : [[-1.85, 4.35], [1.85, 4.35], [0, 5.02]], 0.55, 0)
    w.rect(detail ? 'dark' : 'grey', -0.95, 0.95, 1.55, 3.75, 0.47)
    if (detail) { for (const e of [-0.47, 0.47]) { w.rect('alu', e - 0.43, e + 0.43, 1.55, 3.15, 0.48); w.rect('window', e - 0.33, e + 0.33, 1.75, 3.05, 0.495) } plate(P.carving, w, [[-0.7, 4.5], [0.7, 4.5], [0.4, 4.78], [0, 4.92], [-0.4, 4.78]], 0.57) }
    w.block('granite', -2.6, 2.6, Z0, 1.55, 0, 2.2)
  }
  // Walls that face the courts between the bars, west side; five bays each.
  for (const [w, e] of [[facing(k, 's', -YI), -1], [facing(k, 'n', -YI), 1]] as [Wall, number][]) {
    const [a, b] = e < 0 ? [-X, -7.4] : [7.4, X]
    wall(w, a, b, 9.4, TOP, BAYS.map((s) => tall(s * e))); lotus(w, a, b)
    w.rect('stone', e < 0 ? 7.4 : -X, e < 0 ? X : -7.4, 7.4, TOP)
  }
  for (const [y0, y1] of [[-Y, -YI], [YI, Y]]) k.roof(rect(-X, X, y0, y1), TOP, 16.95, 0.4, 'roof', 0.12)

  // ---- The entrance pavilions and their towers
  for (const w of [south, north]) {
    const front = w === south, pv = w.out(PV), en = w.out(EN)
    for (const e of [-1, 1]) {
      const strip = (z0: number, z1: number, inner: number, wins: Win[] = [], m = 'stone', d = PV) => { const [a, b] = e < 0 ? [-7.61, -inner] : [inner, 7.61]; wall(w.out(d), a, b, z0, z1, wins, m) }
      strip(Z0, WT, 4.95, [], 'granite'); strip(WT, BELT + 0.2, 4.95); strip(BELT + 0.2, 17.3, 4.35); strip(17.3, SHO, 4.4, [small(5.98 * e, 0.75, 17.65, 19.35)])
      w.cross('stone', 7.61 * e, Z0, SHO, -3.6, PV, e > 0)
      w.cross('stone', 4.35 * e, BELT + 0.2, 17.3, 0.3, PV, e < 0); w.cross('stone', 4.4 * e, 17.3, SHO + 0.55, 0, PV, e < 0)
      // Shoulders: an upper step set in a hand's breadth.
      const [a, b] = e < 0 ? [-7.61, -4.4] : [4.4, 7.61], [c, d] = e < 0 ? [-7.42, -4.4] : [4.4, 7.42]
      w.level('stone', a, b, SHO, -3.6, PV); w.block('stone', c, d, SHO, SHO + 0.55, -3.4, PV - 0.18)
      w.k.parts.stone.quad(w.p(7.61, TOP - 1, -3.6), w.p(7.31, TOP - 1, -3.6), w.p(7.31, SHO, -3.6), w.p(7.61, SHO, -3.6))
      w.k.parts.stone.quad(w.p(-7.31, TOP - 1, -3.6), w.p(-7.61, TOP - 1, -3.6), w.p(-7.61, SHO, -3.6), w.p(-7.31, SHO, -3.6))
      if (front) usa(w, 6.05 * e, PV); else if (detail) usa(w, 6.05 * e, PV); else w.rect('grey', 6.05 * e - 0.31, 6.05 * e + 0.31, 4.95, 7.68, PV + 0.03)
      leaves(w, 6.0 * e, PV)
      const [f0, f1] = e < 0 ? [-7.61, -4.95] : [4.95, 7.61]
      fret(pv, f0, f1, 8.65); lotus(pv, f0, f1)
    }
    // Entrance storey.
    const doors = front ? [-2.85, 0, 2.85] : [0]
    if (detail) {
      en.face(-4.95, 4.95, WT, BELT + 0.2, doors.map((s): Hole => ({ s, w: 1.72, z0: WT + 0.03, z1: 7.7, depth: 1.0, sheet: 'window' })))
      for (const s of doors) {
        const b = en.out(-1.0)
        b.rect('dark', s - 0.86, s + 0.86, 6.15, 6.6, 0.03)
        for (let i = -2; i <= 2; i++) b.rect('grey', s + i * 0.3 - 0.025, s + i * 0.3 + 0.025, 6.6, 7.7, 0.03)
        for (const e of [-0.42, 0.42]) { for (const [p0, p1, q0, q1] of [[-0.42, -0.32, 3.93, 6.15], [0.32, 0.42, 3.93, 6.15], [-0.32, 0.32, 3.93, 4.15], [-0.32, 0.32, 6.0, 6.15]]) b.rect('alu', s + e + p0, s + e + p1, q0, q1, 0.03) }
        for (const e of [-1, 1]) en.rect('granite', s + e * 0.92 - 0.06, s + e * 0.92 + 0.06, WT, 7.82, 0.015)
        en.rect('granite', s - 0.98, s + 0.98, 7.7, 7.82, 0.015)
      }
    } else { en.rect('stone', -4.95, 4.95, WT, BELT + 0.2); for (const s of doors) en.rect('window', s - 0.86, s + 0.86, WT, 7.7, 0.03) }
    en.rect('granite', -4.95, 4.95, Z0, WT)
    for (const e of [-1, 1]) w.cross('stone', 4.95 * e, Z0, BELT + 0.2, PV, EN, e > 0)
    w.level('stone', -4.95, 4.95, BELT + 0.2, 0.3, EN)
    if (!front) {
      // North: pierced stone panels beside the single door, under a shield each, and a pedimented lintel.
      if (detail) {
        for (const c of [-2.85, 2.85]) { holes(en, [0, 1, 2, 3].flatMap((j) => [-0.4, 0, 0.4].map((u): Pt[] => { const z = 4.9 + j * 0.6, x = c + u; return [[x - 0.15, z], [x, z - 0.24], [x + 0.15, z], [x, z + 0.24]] })), 0.015); plate(P.carving, en, [[c - 0.22, 7.95], [c, 7.45], [c + 0.22, 7.95], [c + 0.22, 8.2], [c - 0.22, 8.2]], 0.03) }
        plate(P.granite, en, [[-1.2, 7.82], [1.2, 7.82], [1.2, 8.02], [0, 8.35], [-1.2, 8.02]], 0.16, 0)
      } else for (const c of [-2.85, 2.85]) en.rect('grey', c - 0.55, c + 0.55, 4.6, 7.2, 0.03)
      fret(en, -4.95, 4.95, 8.65)
    } else {
      fret(en, -4.95, -3.85, 8.68); fret(en, 3.85, 4.95, 8.68)
      if (detail) inscription(P.dark, en, WORDS.map(([c, a, b]) => [c, (a - 825) * 0.00468, (b - 825) * 0.00468]), 8.7, 0.38, 0.02, 0.062, true)
    }
    // Second and third floors between four fluted pilasters, under a carved lintel.
    wall(w.out(0.3), -4.35, 4.35, BELT + 0.2, 17.3, [-2.85, 0, 2.85].map((s) => tall(s, 1.45)))
    w.block('stone', -4.35, 4.35, U1 + 0.02, 17.3, 0.3, 0.85, true)
    if (detail) { lotus(w.out(0.85), -4.0, 4.0, 16.75); for (const s of [-2.85, 0, 2.85]) { w.rect('carving', s - 0.88, s + 0.88, 15.85, 15.95, 0.87); for (let i = -4; i <= 4; i++) w.rect('carving', s + i * 0.2 - 0.045, s + i * 0.2 + 0.045, 16.02, 16.4, 0.87) } }
    for (const s of [-4.3, -1.43, 1.43, 4.3]) {
      w.block('stone', s - 0.47, s + 0.47, BELT + 0.2, 16.72, 0.3, EN - 0.05)
      if (detail) { w.block('stone', s - 0.52, s + 0.52, BELT + 0.2, 10.12, 0.3, EN); for (let i = -2; i <= 2; i++) w.rect('carving', s + i * 0.18 - 0.035, s + i * 0.18 + 0.035, 10.25, 16.6, EN - 0.035) }
      plate(P.stone, w, [[s - 0.52, 16.72], [s + 0.52, 16.72], [s + 0.52, 17.3], [s, 17.62], [s - 0.52, 17.3]], EN, 0)
      if (detail) { plate(P.carving, w, [[s - 0.1, 16.9], [s + 0.1, 16.9], [s + 0.36, 17.25], [s, 17.5], [s - 0.36, 17.25]], EN + 0.015); for (const e of [-0.36, 0.36]) plate(P.carving, w, Array.from({ length: 6 }, (_, i): Pt => [s + e + 0.1 * Math.cos((i * Math.PI) / 3), 16.88 + 0.1 * Math.sin((i * Math.PI) / 3)]), EN + 0.015) }
    }
    // Fourth floor, set back, and the tower wall above it.
    wall(w, -4.4, 4.4, 17.3, SHO, [-2.8, 0, 2.8].map((s) => small(s, 1.02, 17.45, 19.05)))
    w.rect('stone', -7.31, 7.31, SHO, TT)
    for (const s of [-2.8, 0, 2.8]) rings(w, s, 20.82, 22.05)
    for (const s of [-4.13, 4.13]) w.block('stone', s - 0.28, s + 0.28, 17.3, 20.7, 0, 0.45)
    for (const s of [-1.4, 1.4]) {
      w.block('stone', s - 0.36, s + 0.36, 17.3, 20.65, 0, 0.6)
      if (!detail) { w.block('stone', s - 0.17, s + 0.17, 20.65, 20.95, 0, 0.6); continue }
      for (const e of [-0.27, 0.27]) w.rect('carving', s + e - 0.03, s + e + 0.03, 19.6, 20.6, 0.615)
      // Federal shield, and the eagle's head in profile, beak to the west.
      plate(P.carving, w, [[s - 0.18, 20.45], [s - 0.18, 19.95], [s, 19.78], [s + 0.18, 19.95], [s + 0.18, 20.45]], 0.68, 0.6)
      for (const e of [-0.06, 0.06]) w.rect('stone', s + e - 0.02, s + e + 0.02, 19.95, 20.35, 0.69)
      plate(P.carving, w, [[s - 0.14, 20.65], [s + 0.17, 20.65], [s + 0.13, 20.85], [s + 0.1, 21.0], [s - 0.08, 21.02], [s - 0.19, 20.95], [s - 0.21, 20.8], [s - 0.16, 20.85], [s - 0.07, 20.82]], 0.72, 0.35, true)
      w.rect('dark', s - 0.08, s - 0.04, 20.92, 20.95, 0.725)
    }
    if (detail) {
      for (const [a, b] of [[-3.85, -1.8], [-1.0, 1.0], [1.8, 3.85]]) { w.rect('carving', a, b, 20.03, 20.1, 0.03); const m = (a + b) / 2; w.block('stone', m - 0.18, m + 0.18, 19.65, 20.2, 0, 0.3, true); for (const q of [-0.72, -0.42, 0.42, 0.72]) plate(P.carving, w, [[m + q - 0.1, 19.95], [m + q, 19.72], [m + q + 0.1, 19.95]], 0.03) }
      for (let s = -7.1; s < 7.2; s += 0.6) w.rect('carving', s - 0.08, s + 0.08, 22.52, 22.72, 0.015)
    }
    // Tower sides, back and roof.
    const [y0, y1] = front ? [-Y, -19.04] : [19.04, Y], ym = front ? -24.7 : 24.7
    for (const side of ['e', 'w'] as const) {
      const t = facing(k, side, 7.31), o = (y: number) => (side === 'e' ? y : -y), lo = Math.min(o(y0), o(y1)), hi = Math.max(o(y0), o(y1))
      wall(t, lo, hi, 16.95, TT, [-2.9, 0, 2.9].map((q) => small(o(ym) + q, 0.85, 17.5, 19.2)))
      rings(t, o(ym), 21.0, 22.25)
    }
    facing(k, front ? 'n' : 's', front ? y1 : -y0).rect('stone', -7.31, 7.31, 9.4, TT)
    k.roof(rect(-7.31, 7.31, y0, y1), TT, 22.35, 0.4, 'roof', 0.1)
    k.box(front ? rect(-7.0, -3, -27.0, -23.3) : rect(-5.8, -1.2, 25.4, 29.6), 22.35, 23.2, 'grey', 'roof')
  }
  turned(P.grey, [0, -27.6], [[0.11, 22.3], [0.06, 31.6]], detail ? 6 : 3)

  // ---- The spine between the towers: tile skirts, three storeys of windows over the first-floor roof
  {
    const rows: [number, number][] = [[10.2, 12.3], [13.6, 15.7], [17.48, 19.18]], ys = [0, ...both([2.9, ...MID])]
    for (const side of ['w', 'e'] as const) {
      const w = facing(k, side, 7.4)
      wall(w, -YI, YI, 9.4, 20.35, ys.flatMap((s) => rows.filter(([z]) => side === 'w' || z > 17).map(([z0, z1]) => small(s, 1.1, z0, z1))).filter((h) => side === 'w' || h.s < -9.6 || h.s > 11.9))
      if (detail && side === 'w') { for (let i = -4; i < 4; i++) { const s = (i + 0.5) * 2.87; w.block('stone', s - 0.22, s + 0.22, 9.4, 17.1, 0, 0.14) } lotus(w, -10, 10, 16.75) }
      const v = (s: number, z: number, d: number) => w.p(s, z, d)
      P.tile.quad(v(-19.04, 20.5, 0.35), v(19.04, 20.5, 0.35), v(19.04, 22.0, -5.0), v(-19.04, 22.0, -5.0))
      w.rect('stone', -19.04, 19.04, 20.35, 20.5, 0.35); w.level('stone', -19.04, 19.04, 20.35, 0, 0.35, false)
      if (detail) for (let s = -18.6; s <= 18.7; s += 1.4) plate(P.tile, w, [[s - 0.14, 20.42], [s + 0.14, 20.42], [s, 20.8]], 0.37)
    }
    k.lid(rect(-2.4, 2.4, -19.04, 19.04), 22.0, 'roof')
    if (detail) for (const [x, y, a, b] of [[-0.6, 16.6, 1.5, 0.8], [0.3, 5.3, 1.4, 1.2], [0.2, 0.3, 0.9, 1.0], [-0.6, -10.2, 1.4, 0.7], [-0.6, -12.3, 1.4, 0.7]]) k.box(rect(x - a, x + a, y - b, y + b), 22.0, 22.95, 'grey', 'roof')
    k.lid(rect(-X + 0.45, -7.4, -YI, YI), 9.4, 'roof')
  }

  // ---- East side: first floor and loading dock, courtroom, bridges, chimney, lift shafts, later addition
  {
    k.box(rect(7.4, 17.2, -YI, YI), 7.4, BELT, 'stone', 'roof')
    k.box(rect(17.2, X, -YI, YI), Z0, 7.6, 'stone', 'roof')
    if (detail) east.block('grey', -10, 13, 6.4, 6.75, 0, 1.5, true)
    const court = facing(k, 'e', 15.1, 1.15)
    wall(court, -10.15, 10.15, BELT, 20.2, [-5.75, -2.87, 0, 2.87, 5.75].map((s) => ({ s, w: 1.3, z0: 14.06, z1: 17.7, bars: [15.4, 16.8], mull: true })))
    for (const s of [-7.2, -4.31, -1.44, 1.44, 4.31, 7.2]) { court.block('stone', s - 0.3, s + 0.3, 12.2, 17.9, 0, 0.35, true); if (detail) plate(P.stone, court, [[s - 0.3, 17.9], [s + 0.3, 17.9], [s, 18.3]], 0.35, 0) }
    lotus(court, -10.15, 10.15, 19.3)
    facing(k, 'n', 11.3).rect('stone', -15.1, -7.4, BELT, 20.2); facing(k, 's', 9.0).rect('stone', 7.4, 15.1, BELT, 20.2)
    k.roof(rect(7.4, 15.1, -9, 11.3), 20.2, 19.6, 0.4, 'roof', 0.1)
    for (const [y0, y1] of [[-YI, -9], [11.3, YI]]) k.box(rect(12.9, 14.9, y0, y1), BELT, 17.2, 'stone', 'roof')
    k.box(rect(14.7, 18.3, -15, -12.3), 7.6, 15.5, 'stone', 'roof'); k.box(rect(15, 20.8, 16.7, YI), 7.6, 13.5, 'stone', 'roof')
    k.box(rect(14.9, 16.9, -9.5, -7.5), 7.6, 20.9, 'stone'); k.box(rect(15.15, 16.65, -9.25, -7.75), 20.9, 24.9, 'stone', 'roof')
    const add = rect(X, 31.1, 15.3, 30.5)
    k.box(add, Z0, 8.8, 'stone', 'roof'); k.roof(add, 9.0, 8.8, 0.35, 'roof', 0.08); k.course(add, [[0, 8.8], [0, 8.93]])
    if (detail) { k.box(rect(14.9, 20.6, 21.6, 25.8), 17.4, 20.0, 'grey', 'grey', true); for (const x of [16.3, 19.2]) turned(P.dark, [x, 23.7], [[1.05, 20.0], [1.05, 20.25]], 8) } else k.box(rect(14.9, 20.6, 21.6, 25.8), 16.95, 20.0, 'grey')
  }

  // ---- Steps
  {
    const land = 3.93, n = detail ? 6 : 3, foot = 2.72, y = (i: number) => EN + 1.25 + (i * 2.1) / n, w = south
    w.level('granite', -5.55, 5.55, land, EN, y(0))
    for (let i = 0; i <= n; i++) { const z = land - (i * (land - foot)) / (n + 1); w.rect('granite', -5.55, 5.55, i === n ? Z0 : z - (land - foot) / (n + 1), z, y(i)); if (i < n) w.level('granite', -5.55, 5.55, z - (land - foot) / (n + 1), y(i), y(i + 1)) }
    for (const e of [-6.2, 6.2]) {
      w.block('granite', e - 0.65, e + 0.65, Z0, 3.8, PV, 4.6)
      if (!detail) continue
      const [cx, cy] = w.p(e, 0, 3.3)
      standard([cx, cy], 3.8)
    }
    const nn = detail ? 9 : 4, up = 0.95, yy = (i: number) => EN + 1.3 + (i * 4.9) / nn
    north.level('granite', -2.0, 2.0, land, EN, yy(0))
    for (let i = 0; i <= nn; i++) { const h = (land - up) / (nn + 1), z = land - i * h; north.rect('granite', -2, 2, i === nn ? Z0 : z - h, z, yy(i)); if (i < nn) north.level('granite', -2, 2, z - h, yy(i), yy(i + 1)) }
    for (const e of [-1, 1]) { const c = e * 2.35; length(north, 'granite', c - 0.35, c + 0.35, Z0, 4.0, EN, yy(0) + 0.5); north.block('granite', c - 0.35, c + 0.35, Z0, 2.4, yy(0) + 0.5, yy(nn)) }
    if (detail) for (const s of [-2.05, 2.05]) { const [cx, cy] = west.p(s, 0, 1.7); standard([cx, cy], 1.55, 0.72) }
  }
  /** Stone standard with a carved cap and five lanterns. */
  function standard([x, y]: XY, z: number, f = 1) {
    const sq = (r: number, a: number, b: number, m: string, top = m) => k.box(rect(x - r, x + r, y - r, y + r), a, b, m, top)
    sq(0.36, z, z + 0.18, 'stone'); sq(0.26, z + 0.18, z + 1.85 * f, 'stone'); sq(0.3, z + 1.85 * f, z + 2.2 * f, 'carving')
    for (const [a, b, h] of [[0, 0, 0.42], [-0.2, -0.2, 0.32], [0.2, -0.2, 0.32], [0.2, 0.2, 0.32], [-0.2, 0.2, 0.32]]) { const r = a ? 0.075 : 0.11, q = rect(x + a - r, x + a + r, y + b - r, y + b + r); k.box(q, z + 2.2 * f, z + 2.2 * f + h, 'lantern', 'dark') }
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-preyer-courthouse'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['carving', 'dark', 'alu', 'lantern']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
