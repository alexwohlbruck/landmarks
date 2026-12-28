/**
 * Foundation Place, the former Cone Export and Commission Company Building, 330 South
 * Greene Street, Greensboro, North Carolina. Harry Barton, 1924. Red brick and pale
 * stone in a Tudor manner. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-foundation-place.ts
 *
 * Writes the low and the detail model. Frame: x across the block, the front on Greene
 * Street facing east, y north to Exchange Place (bearing 3.2), metres about the middle of
 * OSM way/208216425. Heights in the code are above 250.91 m; the model's y = 0 is 0.5 m
 * below that, at the foot of the front. The ground behind is up to 2 m higher.
 *
 * HEIGHTS (no lidar covers Greensboro; none published): four photos solved together on the
 *   OSM outline, eye heights from the terrain grid, 32 points, residuals mostly 1 to 2 px.
 *   Above y = 0: base course 2.8, string course 9.25, cornice 13.5, corner blocks 14.75,
 *   gable 16.55, chimney 16.45, all +/- 0.5 together and better against each other.
 *   Windows, portal, oriel and letters are read off rectified photos.
 * PLAN: OSM for the outline; NC OneMap orthophotos for the corner pavilions, chimney and roof.
 * ESTIMATED: how far the oriel, the piers and the pavilions stand out (0.8, 0.45, 0.45),
 *   heights of the roof boxes, the upper windows of the north side behind trees.
 * UNSEEN: the west wall, drawn as plain brick with the courses carried round, and the
 *   westernmost part of the north wall, mirrored from the south one.
 * LEFT OUT: brick texture, leaded panes, joints and tracery of the stone, the text of the
 *   two bronze plaques, shrubs, handrails of the front steps.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: the inscription over the
 *   door in its condensed Lombardic capitals, 0.22 m high (detail model only).
 * METAL: none; lanterns are green copper, gate and fire escape painted.
 * NIGHT: no night photo; the two lanterns and the windows glow.
 *
 * PHOTOS (evidence): Warren LeMay, CC0 (2 Sept 2019), commons.wikimedia.org/wiki/File:
 *   Foundation_Place_(Cone_Export_and_Commission_Building),_Greensboro,_NC_(...).jpg:
 *   48993212551, 48993212791, 48993407922, 48993408382, 48993408662
 * Architect and date: Wikipedia, "Harry Barton (architect)" (1924). The Downtown Greensboro
 *   nomination, files.nc.gov/ncdcr/nr/GF0042.pdf, calls it the Southern Life Insurance
 *   Company Building, ca. 1927, after a later owner.
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { pierced, reveal } from './gso-market-street-church'
import { plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'

const BASE = -0.5
const E = 14.3, W = -14.6, S = -13.75, N = 14.25
/** Pavilions at the corners, and the set-back between them. */
const PE = 8.15, PW = -8.05, IN = 0.45, MID = 0.12
const PLINTH = 2.3, STRING = 8.75, CORNICE = 13.0, DECK = 13.0
const box = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]

/** The inscription's letters, cap height 1: narrow Lombardic capitals, each with its width. */
const LETTERS: Record<string, [number, (p: Pen) => void]> = {
  C: [0.4, (p) => p.moveTo([0.4, 0.78]).quadTo([0.38, 1], [0.2, 1], 2).quadTo([0, 1], [0, 0.72], 2).lineTo([0, 0.28]).quadTo([0, 0], [0.2, 0], 2).quadTo([0.38, 0], [0.4, 0.22], 2)],
  E: [0.4, (p) => { LETTERS.C[1](p); p.moveTo([0, 0.5]).lineTo([0.34, 0.5]) }],
  O: [0.42, (p) => p.moveTo([0.21, 1]).quadTo([0, 1], [0, 0.72], 2).lineTo([0, 0.28]).quadTo([0, 0], [0.21, 0], 2).quadTo([0.42, 0], [0.42, 0.28], 2).lineTo([0.42, 0.72]).quadTo([0.42, 1], [0.21, 1], 2)],
  N: [0.46, (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0, 0.8]).quadTo([0.16, 1.05], [0.32, 0.9], 2).quadTo([0.4, 0.5], [0.3, 0.12], 2).lineTo([0.48, 0]) }],
  M: [0.66, (p) => { p.moveTo([0.18, 0]).quadTo([0, 0.1], [0, 0.55], 2).quadTo([0, 1], [0.2, 1], 2).quadTo([0.33, 1], [0.33, 0.7], 2).lineTo([0.33, 0]); p.moveTo([0.33, 0.8]).quadTo([0.4, 1.05], [0.56, 0.9], 2).lineTo([0.54, 0.12]).lineTo([0.68, 0]) }],
  X: [0.44, (p) => { p.moveTo([0, 1]).lineTo([0.44, 0]); p.moveTo([0.44, 1]).lineTo([0, 0]) }],
  P: [0.38, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.18, 1]).quadTo([0.38, 1], [0.38, 0.72], 2).quadTo([0.38, 0.45], [0.1, 0.45], 2) }],
  R: [0.42, (p) => { LETTERS.P[1](p); p.moveTo([0.16, 0.45]).lineTo([0.42, 0]) }],
  T: [0.44, (p) => { p.moveTo([0, 0.78]).lineTo([0.04, 1]).lineTo([0.4, 1]).lineTo([0.44, 0.78]); p.moveTo([0.22, 1]).lineTo([0.22, 0]) }],
  S: [0.36, (p) => p.moveTo([0.36, 0.8]).quadTo([0.34, 1], [0.18, 1], 2).quadTo([0, 1], [0, 0.76], 2).quadTo([0, 0.58], [0.18, 0.5], 2).quadTo([0.36, 0.42], [0.36, 0.24], 2).quadTo([0.36, 0], [0.18, 0], 2).quadTo([0.02, 0], [0, 0.2], 2)],
  I: [0.02, (p) => p.moveTo([0.01, 0]).lineTo([0.01, 1])],
  A: [0.44, (p) => { p.moveTo([0, 0]).lineTo([0.2, 1]).lineTo([0.44, 0]); p.moveTo([0.08, 0.36]).lineTo([0.35, 0.36]) }],
  Y: [0.4, (p) => { p.moveTo([0, 1]).lineTo([0, 0.68]).quadTo([0, 0.45], [0.2, 0.45], 2).lineTo([0.4, 0.5]); p.moveTo([0.4, 1]).lineTo([0.4, 0.25]).quadTo([0.38, 0], [0.04, 0.02], 2) }],
  '&': [0.4, (p) => { p.moveTo([0.26, 1]).lineTo([0.02, 0.42]).lineTo([0.42, 0.42]); p.moveTo([0.26, 1]).lineTo([0.26, 0]) }],
}
const TEXT = '.CONE.EXPORT.&.COMMISSION.COMPANY.'

function build(D: boolean) {
  const base = {
    brick: finish('red-brick', 0x9f6a58), stone: finish('limestone', 0xe2dac9), window: { name: 'window', color: 0x5f7482, roughness: 0.3 },
    roof: finish('pale-roof', 0xd2cabb), dark: finish('dark-iron', 0x53504f, 0.6), lantern: finish('neon-lantern', 0xdfae62, 0.5),
  }
  const k = new Kit(D ? { ...base, shade: finish('weathered-stone', 0xb9b0a0), patina: finish('green-copper', 0x7fa893), escape: finish('fire-escape', 0x7a6d64, 0.7), text: finish('inscription', 0x8f4c39), plant: finish('roof-plant', 0xc9d3cf), white: finish('white-roof', 0xf0eee8) } : base, 'brick', D)
  if (!D) Object.assign(k.parts, { shade: k.parts.stone, patina: k.parts.dark, escape: k.parts.dark, plant: k.parts.roof, white: k.parts.roof })
  const P = k.parts

  /** A block with a sloping top, for the base course's cap and the string courses. */
  const course = (w: Wall, s0: number, s1: number, z0: number, z1: number, d: number, m = 'stone') => {
    w.rect(m, s0, s1, z0, z1 - d * 0.7, d)
    P[m].quad(w.p(s0, z1 - d * 0.7, d), w.p(s1, z1 - d * 0.7, d), w.p(s1, z1, 0), w.p(s0, z1, 0))
    if (D) w.level(m, s0, s1, z0, 0, d, false)
    w.cross(m, s0, z0, z1 - d * 0.7, 0, d, false); w.cross(m, s1, z0, z1 - d * 0.7, 0, d, true)
  }
  /** Lights in rows between stone mullions: `rows` are the glass's bottoms and tops. */
  const lights = (w: Wall, s0: number, s1: number, n: number, rows: [number, number][], d = 0) => {
    const g = 0.17, a = (s1 - s0 - g * (n - 1)) / n, z0 = rows[0][0], z1 = rows[rows.length - 1][1]
    if (!D) { w.rect('stone', s0, s1, z0, z1, d + 0.03); for (const [p, q] of rows) for (let i = 0; i < n; i++) w.rect('window', s0 + i * (a + g), s0 + i * (a + g) + a, p, q, d + 0.06); return }
    // One sheet of glass, with the mullions and transoms in front of it.
    w.rect('window', s0, s1, z0, z1, d - 0.2)
    for (let i = 1; i < n; i++) w.block('stone', s0 + i * (a + g) - g, s0 + i * (a + g), z0, z1, d - 0.2, d - 0.03)
    for (let i = 1; i < rows.length; i++) w.block('stone', s0, s1, rows[i - 1][1], rows[i][0], d - 0.2, d - 0.02, true)
  }
  /** A pavilion window: stone surround toothed into the brick, and a label mould over it. */
  const hole = (s: number, z0: number, z1: number): Pt[] => [[s - 1.2, z0], [s + 1.2, z0], [s + 1.2, z1], [s - 1.2, z1]]
  const frame = (w: Wall, s: number, z0: number, z1: number, tr: number) => {
    const o = 0.3, top = z1 + 0.36, t = 0.025
    lights(w, s - 1.2, s + 1.2, 3, [[z0, tr - 0.09], [tr + 0.09, z1]])
    if (D) reveal(P.stone, w, hole(s, z0, z1), -0.2, t)
    for (const e of [-1, 1]) {
      const r = (a: number, b: number, p: number, q: number) => w.rect('stone', e > 0 ? s + a : s - b, e > 0 ? s + b : s - a, p, q, t)
      r(1.2, 1.2 + o, z0 - 0.12, top)
      if (D) for (let z = z0 + 0.2; z < z1 - 0.9; z += 0.85) r(1.2 + o, 1.2 + o + 0.12, z, z + 0.4)
      if (D) { w.block('stone', s + e * 1.6 - 0.1, s + e * 1.6 + 0.1, z1 - 0.3, top + 0.1, 0, 0.14, true); w.block('stone', s + e * 1.72 - 0.16, s + e * 1.72 + 0.16, z1 - 0.42, z1 - 0.28, 0, 0.15, true) }
    }
    w.rect('stone', s - 1.2, s + 1.2, z1, top, t); w.rect('stone', s - 1.2, s + 1.2, z0 - 0.12, z0, t)
    if (D) w.block('stone', s - 1.7, s + 1.7, top, top + 0.12, 0, 0.16, true); else w.rect('stone', s - 1.65, s + 1.65, top, top + 0.12, t)
  }
  const cellar = (w: Wall, s: number, half = 1.2) => { for (let i = -1; i <= 1; i++) { const a = s + i * half * 0.7; w.rect('window', a - half * 0.27, a + half * 0.27, -0.35, 1.35, 0.15); if (D) w.rect('dark', a - 0.02, a + 0.02, -0.35, 1.35, 0.165) } }
  const UP: [number, number, number] = [8.97, 11.5, 10.62], DN: [number, number, number] = [2.6, 6.15, 4.75]
  /** A brick wall with pavilion windows at the given places, and the courses across it. */
  const front = (w: Wall, bays: number[], cut?: [number, number], open: Pt[][] = []) => {
    const outer: Pt[] = [[0, BASE], [w.L, BASE], [w.L, CORNICE], [0, CORNICE]]
    pierced(P.brick, w, outer, [...open, ...(D ? bays.flatMap((s) => [hole(s, UP[0], UP[1]), hole(s, DN[0], DN[1])]) : [])])
    for (const s of bays) { frame(w, s, ...UP); frame(w, s, ...DN) }
    const runs: [number, number][] = cut ? [[0, cut[0]], [cut[1], w.L]] : [[0, w.L]]
    for (const [a, b] of runs) { course(w, a, b, BASE, PLINTH, 0.12); course(w, a, b, STRING - 0.2, STRING + 0.05, 0.12) }
    for (const s of bays) cellar(w, s)
    if (D && bays.length) for (const [a, b] of runs) w.rect('shade', a, b, 0.42, 0.46, 0.125)
  }
  /** Cornice and parapet: brick with a stone coping that steps, and pierced stone panels. */
  const parapet = (w: Wall, tops: [number, number][], panels: number[] = []) => {
    course(w, 0, w.L, CORNICE - 0.12, CORNICE + 0.14, 0.18)
    tops.forEach(([s, z], i) => {
      const e = tops[i + 1]?.[0] ?? w.L
      w.rect('brick', s, e, CORNICE, z - 0.1); w.behind('brick', s, e, DECK, z - 0.1, -0.35); w.block('stone', s, e, z - 0.1, z + 0.04, -0.4, 0.06, D)
      w.cross('brick', s, DECK, z - 0.1, -0.35, 0, false); w.cross('brick', e, DECK, z - 0.1, -0.35, 0, true)
    })
    for (const s of panels) {
      w.rect('stone', s - 1.65, s + 1.65, CORNICE + 0.16, 14.16, 0.03)
      if (D) for (let i = 0; i < 9; i++) { const c = s + (i - 4) * 0.32; plate(P.shade, w, [[c - 0.1, 13.34], [c + 0.1, 13.34], [c + 0.05, 13.65], [c + 0.1, 13.9], [c, 14.02], [c - 0.1, 13.9], [c - 0.05, 13.65]], 0.045) }
    }
  }
  const HI = 14.26, LO = 14.0
  const stepped = (L: number): [number, number][] => [[0, HI], [0.65, LO], [1.15, HI], [L - 1.15, LO], [L - 0.65, HI]]

  // ---- East front: two bays each side of the portal, oriel and gable
  const east = k.wall([E, S], [E, N]), v = (y: number) => y - S, mid = v(MID)
  // The brick is open behind the doorway and behind the oriel's glass.
  const s = mid, R = 0.25, c = 1.3, floor = 1.12
  const arch: Pt[] = [[s - c, floor], [s + c, floor], [s + c, 4.1], [s + c * 0.9, 4.42], [s + c * 0.65, 4.63], [s, 4.9], [s - c * 0.65, 4.63], [s - c * 0.9, 4.42], [s - c, 4.1]]
  front(east, [mid - 10.8, mid - 5.82, mid + 5.82, mid + 10.8], [mid - 3.0, mid + 3.0], [arch, [[mid - 2.3, 9.22], [mid + 2.3, 9.22], [mid + 2.3, 11.98], [mid - 2.3, 11.98]]])
  {
    const L = east.L, half: [number, number][] = [[0, HI], [0.65, LO], [1.15, HI], [5.25, LO], [6.4, HI], [10.35, LO]]
    const g = 2.75, cut = [...half, [mid - g, LO] as [number, number], [mid + g, LO] as [number, number], ...half.slice(1).reverse().map(([s], i, a): [number, number] => [L - s, i + 1 < a.length ? a[i + 1][1] : HI])]
    parapet(east, cut.filter(([s], i) => i === 0 || s > cut[i - 1][0] + 1e-6), [mid - 10.75, mid - 5.2, mid + 5.2, mid + 10.75])
    // The shaped gable, its coping and stone strips.
    const side: Pt[] = [[g, 14.35], [1.75, 14.95], [1.3, 15.05], [1.1, 15.3], [0.85, 15.42], [0.8, 15.75], [0.45, 16.0]]
    const top: Pt[] = [...side.map(([a, z]): Pt => [mid + a, z]), ...[...side].reverse().map(([a, z]): Pt => [mid - a, z])]
    plate(P.brick, east, [[mid - g, LO - 0.2], [mid + g, LO - 0.2], ...top], 0.085, -0.42, true)
    for (let i = 0; i < top.length - 1; i++) {
      const [a, b] = [top[i], top[i + 1]], q = (p: Pt, z: number, d: number) => east.p(p[0], p[1] + z, d)
      P.stone.quad(q(b, -0.02, 0.14), q(a, -0.02, 0.14), q(a, 0.12, 0.14), q(b, 0.12, 0.14)); P.stone.quad(q(a, 0.12, 0.14), q(a, 0.12, -0.42), q(b, 0.12, -0.42), q(b, 0.12, 0.14)); if (D) P.stone.quad(q(a, -0.02, -0.42), q(b, -0.02, -0.42), q(b, 0.12, -0.42), q(a, 0.12, -0.42))
    }
    for (const e of [-1, 1]) east.rect('stone', mid + e * 1.5 - 0.12, mid + e * 1.5 + 0.12, 12.4, 14.95, 0.11)
    // Flagpole on its bracket.
    const pole: XY = [E + 0.25, MID]
    turned(P.dark, pole, [[0.09, 14.5], [0.05, 18.4]], D ? 8 : 5); if (D) plate(P.dark, east, Array.from({ length: 8 }, (_, i): Pt => [mid + (i % 2 ? 0.2 : 0.38) * Math.cos((i * Math.PI) / 4), 14.75 + (i % 2 ? 0.2 : 0.38) * Math.sin((i * Math.PI) / 4)]), 0.2, 0.06)
  }
  {
    // Portal: a four-centred arch in a stone front between two gabled piers.
    const w = east
    pierced(P.stone, w, [[s - 3.0, BASE], [s + 3.0, BASE], [s + 3.0, 7.6], [s - 3.0, 7.6]], [arch], R)
    w.level('stone', s - 3, s + 3, 7.6, 0, R); for (const e of [-1, 1]) w.cross('stone', s + e * 3, BASE, 7.6, 0, R, e > 0)
    reveal(P.stone, w, arch, -0.7, R)
    pierced(P.dark, w, arch, [], -0.7)
    if (D) {
      // Iron gate, half way in: bars, rails and spikes.
      for (let i = 1; i < 14; i++) { const q = s - c + (2 * c * i) / 14; w.rect('escape', q - 0.02, q + 0.02, floor, i === 7 ? 3.9 : 3.5, -0.3) }
      for (const z of [1.2, 2.2, 3.2]) w.rect('escape', s - c, s + c, z, z + 0.05, -0.295)
      // Square moulding round the arch, sill of the inscription, small battlements above it.
      for (const [a, b, p, q] of [[s - 1.75, s + 1.75, 5.35, 5.5], [s - 1.75, s - 1.62, floor, 5.35], [s + 1.62, s + 1.75, floor, 5.35], [s - 2.0, s + 2.0, 5.62, 5.72], [s - 2.0, s + 2.0, 6.5, 6.68]]) w.block('stone', a, b, p, q, R, R + 0.12, true)
      for (let i = 0; i < 9; i++) w.block('stone', s - 1.95 + i * 0.44, s - 1.71 + i * 0.44, 6.68, 6.92, R, R + 0.1)
      // The inscription.
      const pen = new Pen(); let at = 0
      const dots: number[] = []
      for (const ch of TEXT) { if (ch === '.') { dots.push(at + 0.05); at += 0.24; continue } const [wd, f] = LETTERS[ch], q = new Pen(); f(q); pen.add(q, at); at += wd + 0.17 }
      const u = 3.36 / at, x = s - 1.68
      strokes(P.text, pen.paths, { width: 0.13, depth: 0, flat: true, place: (a, b) => w.p(x + a * u, 5.98 + b * 0.24, R + 0.015) })
      for (const d of dots) plate(P.text, w, [[x + d * u - 0.03, 6.1], [x + d * u, 6.06], [x + d * u + 0.03, 6.1], [x + d * u, 6.14]], R + 0.015)
    }
    for (const e of [-1, 1]) {
      const p = s + e * 2.45, h = 0.42, o = 0.5
      w.block('stone', p - h, p + h, BASE, 7.0, 0, o); w.block('stone', p - h - 0.08, p + h + 0.08, BASE, PLINTH, 0, o + 0.08)
      plate(P.stone, w, [[p - h, 7.0], [p + h, 7.0], [p, 7.95]], o)
      for (const t of [-1, 1]) { const a = w.p(p + t * h, 7.0, o), b = w.p(p, 7.95, o), a1 = w.p(p + t * h, 7.0, 0), b1 = w.p(p, 7.95, 0); if (t > 0) P.stone.quad(a, a1, b1, b); else P.stone.quad(b, b1, a1, a) }
      // Bronze plaque and copper lantern.
      w.rect('dark', p - 0.3, p + 0.3, 2.5, 3.25, o + 0.02)
      const q: XY = [E + o + 0.26, S + p]
      turned(P.lantern, q, [[0.13, 3.62], [0.15, 4.12]], 6, false)
      if (D) { turned(P.patina, q, [[0.03, 3.32], [0.18, 3.56], [0.18, 3.62]], 6); turned(P.patina, q, [[0.19, 4.12], [0.19, 4.17], [0.06, 4.34], [0.02, 4.5]], 6); k.box(box(E + o, E + o + 0.26, S + p - 0.04, S + p + 0.04), 3.34, 3.44, 'patina', 'patina', true); for (let i = 0; i < 6; i++) { const a = ((i + 0.5) / 6) * 2 * Math.PI, x = q[0] + 0.15 * Math.cos(a), y = q[1] + 0.15 * Math.sin(a); k.box(box(x - 0.015, x + 0.015, y - 0.015, y + 0.015), 3.62, 4.12, 'patina') } }
      else turned(P.patina, q, [[0.2, 4.12], [0.04, 4.4]], 6)
    }
    // Steps between two stepped cheek blocks.
    const n = D ? 6 : 3
    for (let i = 0; i < n; i++) { const z = 1.12 - (i * 1.4) / n; k.box(box(E, E + 0.95 + ((i + 1) * 2.0) / n, MID - 1.85 - i * 0.03, MID + 1.85 + i * 0.03), BASE, z, 'stone') }
    for (const e of [-1, 1]) for (const [a, z] of [[1.7, 1.4], [2.6, 0.75]]) { const y = MID + e * 2.35; k.box(box(E, E + a, y - 0.38, y + 0.38), BASE, z, 'stone') }
  }
  {
    // Oriel: corbelled out, a band of tracery panels, then lights on three canted sides.
    const ring = (o: number, h: number): XY[] => [[E, MID - h], [E + o, MID - h + o * 0.95], [E + o, MID + h - o * 0.95], [E, MID + h]]
    const at = (q: XY[], z: number) => q.map(([x, y]): V3 => [x, y, z]), R = ring(0.8, 2.4), skin = (a: V3[], b: V3[]) => { for (let i = 0; i < 3; i++) P.stone.quad(a[i], a[i + 1], b[i + 1], b[i]) }
    skin(at(ring(0.3, 1.7), 7.0), at(ring(0.45, 2.0), 7.35)); skin(at(ring(0.45, 2.0), 7.35), at(ring(0.88, 2.48), 7.85)); skin(at(ring(0.88, 2.48), 7.85), at(ring(0.88, 2.48), 8.0)); skin(at(ring(0.88, 2.48), 8.0), at(R, 8.05))
    skin(at(R, 8.05), at(R, 9.2)); skin(at(ring(0.88, 2.48), 9.1), at(ring(0.88, 2.48), 9.2)); k.lid(ring(0.88, 2.48), 9.2, 'stone')
    skin(at(ring(0.88, 2.48), 12.0), at(ring(0.88, 2.48), 12.3)); k.lid(ring(0.88, 2.48), 12.3, 'stone'); P.stone.cap(at(ring(0.88, 2.48), 12.0), false)
    for (let i = 0; i < 3; i++) {
      const w = k.wall(R[i], R[i + 1]), n = i === 1 ? 3 : 1, m = i === 1 ? 0.12 : 0.2
      if (D) for (const [a, b] of [[0, m], [w.L - m, w.L]]) { w.rect('stone', a, b, 9.2, 12); const j = a ? a : b; w.cross('stone', j, 9.2, 12, -0.2, 0, !a) }
      if (D) w.rect('stone', m, w.L - m, 11.85, 12, 0)
      else w.rect('stone', 0, w.L, 9.2, 12)
      lights(w, m, w.L - m, n, [[9.25, 10.75], [10.92, 11.85]])
      if (D) for (let j = 0; j < n; j++) { const c = ((j + 0.5) * w.L) / n, h = (w.L / n) * 0.38; for (const [r, f] of [[1, 'shade'], [0.72, 'stone']] as const) plate(P[f], w, [[c - h * r, 8.62], [c, 8.62 - 0.3 * r], [c + h * r, 8.62], [c, 8.62 + 0.3 * r]], r === 1 ? 0.012 : 0.022) }
    }
  }

  // ---- South side: two pavilions, and between them tall mullioned bays, a chimney and the fire escape
  /** Tall bays of lights over both storeys, with stone panels between the floors. */
  const tall = (w: Wall, s0: number, s1: number, n: number, low = true) => {
    const t = 0.025, lo: [number, number][] = [[2.6, 4.3], [4.55, 6.1], [6.25, 6.95]], up: [number, number][] = [[8.97, 10.45], [10.62, 11.5]], rows: [number, number][] = D ? lo : [[2.6, 4.35], [4.6, 6.95]]
    pierced(P.stone, w, [[s0 - 0.28, PLINTH], [s1 + 0.28, PLINTH], [s1 + 0.28, 11.9], [s0 - 0.28, 11.9]], D ? [[[s0, 2.6], [s1, 2.6], [s1, 6.95], [s0, 6.95]], [[s0, 8.97], [s1, 8.97], [s1, 11.5], [s0, 11.5]]] : [], t)
    lights(w, s0, s1, n, rows, t); lights(w, s0, s1, n, up, t)
    if (!D) return
    reveal(P.stone, w, [[s0, 2.6], [s1, 2.6], [s1, 6.95], [s0, 6.95]], -0.18, t); reveal(P.stone, w, [[s0, 8.97], [s1, 8.97], [s1, 11.5], [s0, 11.5]], -0.18, t)
    const a = (s1 - s0) / n; for (let i = 0; i < n; i++) w.rect('shade', s0 + i * a + 0.12, s0 + (i + 1) * a - 0.12, 7.35, 8.6, t + 0.01)
    w.block('stone', s0 - 0.45, s1 + 0.45, 11.9, 12.02, 0, 0.15, true)
    if (low) cellar(w, (s0 + s1) / 2, 1.2)
  }
  const flat = (w: Wall) => { w.rect('brick', 0, w.L, BASE, CORNICE); course(w, 0, w.L, BASE, PLINTH, 0.12) }
  const pav = (w: Wall, s: number) => { front(w, [s]); parapet(w, stepped(w.L), [s]) }
  const sm = k.wall([PW, S + IN], [PE, S + IN]), nm = k.wall([PE, N - IN], [PW, N - IN]), a = (u: number) => u - PW, b = (u: number) => PE - u
  /** Side walls pierced behind the tall bays, so that the glass can sit back. */
  const middle = (w: Wall, bays: [number, number, number][], tops: [number, number][]) => {
    pierced(P.brick, w, [[0, BASE], [w.L, BASE], [w.L, CORNICE], [0, CORNICE]], D ? bays.map(([s0, s1]): Pt[] => [[s0, 2.5], [s1, 2.5], [s1, 11.6], [s0, 11.6]]) : [])
    for (const [s0, s1, n] of bays) tall(w, s0, s1, n); course(w, 0, w.L, BASE, PLINTH, 0.12); parapet(w, tops)
  }
  pav(k.wall([W, S], [PW, S]), 3.35); pav(k.wall([PE, S], [E, S]), 3.25)
  middle(sm, [[a(-7.4), a(-6.0), 2], [a(-1.2), a(2.3), 4], [a(3.6), a(7.3), 5]], [[0, 13.85], [a(1.0), 13.7], [a(2.6), 13.85]])
  pav(k.wall([E, N], [PE, N]), 3.0); pav(k.wall([PW, N], [W, N]), 3.2)
  middle(nm, [[b(7.0), b(4.2), 4], [b(3.0), b(-0.6), 5], [b(-1.6), b(-5.2), 5]], [[0, 13.85]])
  // The pavilions' returns.
  for (const [p, q] of [[[PW, S], [PW, S + IN]], [[PE, S + IN], [PE, S]], [[PE, N], [PE, N - IN]], [[PW, N - IN], [PW, N]]] as [XY, XY][]) { const w = k.wall(p, q); w.rect('brick', 0, IN, BASE, HI - 0.05); w.behind('brick', -0.35, IN + 0.35, DECK, LO - 0.1, -0.02); w.rect('stone', 0, IN, BASE, PLINTH, 0.02); if (D) { w.rect('stone', 0, IN, STRING - 0.2, STRING, 0.02); w.rect('stone', 0, IN, CORNICE - 0.12, CORNICE + 0.05, 0.02) } }
  // West wall, unseen: plain, with the courses carried round.
  const west = k.wall([W, N], [W, S]); flat(west); course(west, 0, west.L, STRING - 0.2, STRING + 0.05, 0.12); parapet(west, [[0, HI], [6.55, 13.85], [west.L - 5.7, HI]])
  // Chimney: a brick pier with the courses round it.
  {
    const c = box(-4.75, -3.0, -14.0, -12.45), up = k.inset(c, 0.06)
    k.box(c, BASE, CORNICE + 0.1, 'brick', 'stone'); k.box(up, CORNICE, 15.95, 'brick', 'dark')
    k.box(k.inset(c, -0.1), BASE, PLINTH, 'stone'); k.course(c, [[0, CORNICE - 0.12], [0.16, CORNICE - 0.12], [0.16, CORNICE + 0.05], [0, CORNICE + 0.14]], 'stone')
    if (D) k.course(up, [[0, 15.75], [0.07, 15.75], [0.07, 15.95], [0, 15.95]], 'dark')
  }
  // Fire escape: a long flight up the wall, and a second one back to the top landing.
  {
    const slab = (p: Pt, q: Pt, y0: number, y1: number, t: number) => {
      const f = (r: Pt, y: number, z: number): V3 => [r[0], y, r[1] + z], c = P.escape, [l, r] = p[0] < q[0] ? [p, q] : [q, p]
      c.quad(f(l, y0, 0), f(r, y0, 0), f(r, y1, 0), f(l, y1, 0)); c.quad(f(l, y1, -t), f(r, y1, -t), f(r, y0, -t), f(l, y0, -t)); c.quad(f(l, y0, -t), f(r, y0, -t), f(r, y0, 0), f(l, y0, 0)); c.quad(f(r, y1, -t), f(l, y1, -t), f(l, y1, 0), f(r, y1, 0))
      c.quad(f(l, y1, -t), f(l, y0, -t), f(l, y0, 0), f(l, y1, 0)); c.quad(f(r, y0, -t), f(r, y1, -t), f(r, y1, 0), f(r, y0, 0))
    }
    const y0 = -15.1, y1 = -14.15, y2 = -14.1, y3 = -13.3
    const outer: [Pt, Pt][] = [[[8.9, 0], [5.6, 3.05]], [[5.6, 3.05], [3.5, 3.05]], [[3.5, 3.05], [-0.4, 5.9]], [[-0.4, 5.9], [-1.6, 5.9]]], inner: [Pt, Pt][] = [[[-0.4, 5.9], [1.4, 5.9]], [[1.4, 5.9], [4.6, 8.3]], [[4.6, 8.3], [7.6, 8.3]]]
    for (const [runs, l, h] of [[outer, y0, y1], [inner, y2, y3]] as const) for (const [p, q] of runs) {
      slab(p, q, l, h, D ? 0.16 : 0.28)
      if (!D) continue
      for (const z of [0.55, 1.05]) slab([p[0], p[1] + z], [q[0], q[1] + z], l, l + 0.05, 0.05)
      const m = Math.max(1, Math.round(Math.abs(p[0] - q[0]) / 1.5)); for (let i = 0; i <= m; i++) { const x = p[0] + ((q[0] - p[0]) * i) / m, z = p[1] + ((q[1] - p[1]) * i) / m; k.box(box(x - 0.03, x + 0.03, l, l + 0.05), z, z + 1.05, 'escape') }
    }
    slab([-1.6, 5.9], [-0.4, 5.9], y1, y3, 0.16)
    for (const [x, z] of [[-1.5, 5.8], [-0.5, 5.8], [3.6, 2.95], [5.5, 2.95]]) for (const y of D ? [y0 + 0.05, y1 - 0.05] : [y0 + 0.05]) k.box(box(x - 0.05, x + 0.05, y - 0.05, y + 0.05), BASE, z, 'escape')
  }
  // North door under a flat canopy.
  k.box(box(-6.8, 1.6, N - IN, N + 1.2), 1.9, 2.2, 'dark', 'dark', true)
  nm.rect('dark', b(1.2), b(-0.8), BASE, 1.9, 0.14)

  // ---- Roof
  const q = 0.35
  k.lid([[W + q, S + q], [PW, S + q], [PW, S + IN + q], [PE, S + IN + q], [PE, S + q], [E - q, S + q], [E - q, N - q], [PE, N - q], [PE, N - IN - q], [PW, N - IN - q], [PW, N - q], [W + q, N - q]], DECK, 'roof')
  k.box(box(-14.2, -8.2, 3.6, 11.3), DECK, 15.2, 'brick', 'white'); k.box(box(-14.2, -8.4, -12.5, -6.5), DECK, 13.4, 'white')
  for (const y of [4.4, -3.3]) { k.box(box(-3.4, 3.5, y - 1.25, y + 1.25), DECK, 14.9, 'plant'); if (D) for (const x of [-2.9, -2.0]) for (const o of [-0.55, 0.55]) turned(P.dark, [x, y + o], [[0.33, 14.9], [0.33, 14.95]], 8) }

  // Drop the low model's second names, so that each part is moved once; then stand it on its lowest ground.
  k.parts = Object.fromEntries(Object.keys(k.swatches).map((m) => [m, P[m]]))
  for (const p of Object.values(k.parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] - BASE)
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-foundation-place', `gso-foundation-place${d ? '.detail' : ''}.glb`, 0, 0)
