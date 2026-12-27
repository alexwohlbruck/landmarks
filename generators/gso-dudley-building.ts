/**
 * Dudley Memorial Building, North Carolina A&T State University, Greensboro: a long brick
 * and limestone hall of 1930-31 with a hexastyle Ionic portico, by Charles C. Hartmann.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-dudley-building.ts
 *
 * Writes the low and the detail model. Frame: bearing 89, x along the front to the viewer's
 * right (south), y into the building from the front brick wall, metres; z is read over the
 * portico floor and the model's y = 0 is z = BASE.
 *
 * PLAN: OSM way/277756564, whose outline follows the cornice, and NC OneMap orthophotos of
 *   three flights, which agree within half a metre. Front wall 50.8 m, rear bay 22.2 x 2.8 m.
 * HEIGHTS: no lidar covers the town and none are published. Two photos from opposite sides
 *   (D0, D1) were solved together on 90 image points, residuals mostly under 4 px, with the wall
 *   length as the scale. Over the portico floor: entablature 7.75, cornice 9.7, parapet 10.9,
 *   portico parapet 11.1, ground at the north corner -3.05. Good to about 0.2 m.
 * FACTS (National Register nomination of the A&T historic district, GF0198.pdf): two storeys
 *   on a raised basement, twenty-one bays by five, fifteen steps, stone quoins (brick at the
 *   basement), splayed arches with keystones, a five-bay stone entrance, a nine-bay rear bay
 *   whose belt course is patterned brick, and an incised frieze.
 * FROM THE AERIALS ONLY: the rear wall: nine bays in the middle, five each side, three rows of
 *   windows; the roof deck and its vents, whose heights are estimates.
 * ESTIMATED: the depth of the walls under the cornice, the spacing of the five bays of each end,
 *   the lintels and entablature on the rear and the ends (as at the front corners).
 * UNSEEN: doors in the rear and the ends: none drawn. Trees hide the bay either side of the
 *   portico; D1 shows enough of the right-hand one.
 * LEFT OUT: the area walls and chiller behind the building, the blue DUDLEY sign on the lawn and
 *   the February One monument, which stand apart; glazing bars across the sashes.
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: DVDLEY · MEMORIAL ·
 *   BVILDING cut in the frieze, every letter's edges read off D0. Detail model only: the
 *   letters are 0.36 m high and vanish at the low model's distance.
 * NIGHT: D1 shows the portico washed with light, the windows and three lanterns lit.
 * METAL: none; the lanterns and door frames are painted.
 *
 * PHOTOS (evidence), commons.wikimedia.org/wiki/File: : Dudley_Memorial_Building.jpg (D0), Upstateherd,
 *   CC BY-SA 3.0, 10 March 2015, from the front left; Night_Snow_Dudley_1.jpg (D1), Cewatkin, CC BY-SA 3.0,
 *   17 January 2008, from the front right. Aerials: NC OneMap, free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const BASE = -3.65, X = 25.4, Y = 16.4, RX = 11.1, RY = 2.8
const ENT = 7.75, COR = 9.7, TOP = 10.9, PTOP = 11.1, WT = -0.12, WB = -0.74
/** Front edge of the portico's stone, its half width, and the columns' line and spacing. */
const PF = -3.02, PX = 6.8, CY = -2.62, PITCH = 2.57
const ANCHOR: XY = [0.25, 8.2]
/** Bays either side of the portico, and those of the rear bay and its flanks. */
const FRONT = Array.from({ length: 8 }, (_, i) => 22.94 - 2.16 * i)
const REAR = Array.from({ length: 9 }, (_, i) => (i - 4) * 2.26), FLANK = Array.from({ length: 5 }, (_, i) => 22.94 - 2.2 * i)
const ENDS = [-5.6, -2.8, 0, 2.8, 5.6]
const both = (l: number[]) => [...l.map((v) => -v), ...l]

/** The frieze's letters: left and right edges in metres from the middle, read off D0. */
const NAME: [string, number, number][] = [
  ['.', -5.96, -5.96], ['D', -5.51, -5.2], ['V', -5.05, -4.71], ['D', -4.52, -4.23], ['L', -4, -3.75], ['E', -3.6, -3.35], ['Y', -3.25, -2.92], ['.', -2.52, -2.52],
  ['M', -2.12, -1.73], ['E', -1.46, -1.22], ['M', -1.08, -0.67], ['O', -0.54, -0.16], ['R', 0.05, 0.36], ['I', 0.58, 0.58], ['A', 0.79, 1.13], ['L', 1.32, 1.55], ['.', 1.88, 1.88],
  ['B', 2.33, 2.58], ['V', 2.75, 3.1], ['I', 3.26, 3.26], ['L', 3.53, 3.76], ['D', 3.89, 4.19], ['I', 4.4, 4.4], ['N', 4.63, 4.97], ['G', 5.14, 5.5], ['.', 5.96, 5.96],
]
/** Roman capitals, cap height H, `w` wide. */
function letter(c: string, w: number, H: number): Pen {
  const q = new Pen()
  switch (c) {
    case '.': q.moveTo([-0.03, H / 2]).lineTo([0.03, H / 2]); break
    case 'A': q.moveTo([0, 0]).lineTo([w / 2, H]).lineTo([w, 0]); q.moveTo([w * 0.2, H * 0.34]).lineTo([w * 0.8, H * 0.34]); break
    case 'B': q.moveTo([0, 0]).lineTo([0, H]).lineTo([w * 0.45, H]).quadTo([w * 0.9, H], [w * 0.9, H * 0.77], 3).quadTo([w * 0.9, H * 0.54], [w * 0.45, H * 0.54], 3).lineTo([0, H * 0.54]); q.moveTo([w * 0.45, H * 0.54]).quadTo([w, H * 0.54], [w, H * 0.27], 3).quadTo([w, 0], [w * 0.45, 0], 3).lineTo([0, 0]); break
    case 'D': q.moveTo([0, 0]).lineTo([0, H]).lineTo([w * 0.35, H]).cubicTo([w * 1.2, H], [w * 1.2, 0], [w * 0.35, 0], 8).lineTo([0, 0]); break
    case 'E': q.moveTo([w, H]).lineTo([0, H]).lineTo([0, 0]).lineTo([w, 0]); q.moveTo([0, H * 0.52]).lineTo([w * 0.8, H * 0.52]); break
    case 'G': q.moveTo([w * 0.95, H * 0.84]).cubicTo([w * 0.65, H * 1.08], [0, H * 1.08], [0, H / 2], 6).cubicTo([0, -H * 0.08], [w * 0.7, -H * 0.08], [w, H * 0.12], 6).lineTo([w, H * 0.45]); break
    case 'I': q.moveTo([0, 0]).lineTo([0, H]); break
    case 'L': q.moveTo([0, H]).lineTo([0, 0]).lineTo([w, 0]); break
    case 'M': q.moveTo([0, 0]).lineTo([w * 0.12, H]).lineTo([w / 2, H * 0.08]).lineTo([w * 0.88, H]).lineTo([w, 0]); break
    case 'N': q.moveTo([0, 0]).lineTo([0, H]).lineTo([w, 0]).lineTo([w, H]); break
    case 'O': q.circle([w / 2, H / 2], w / 2, H / 2, 14); break
    case 'R': q.moveTo([0, 0]).lineTo([0, H]).lineTo([w * 0.4, H]).quadTo([w * 0.82, H], [w * 0.82, H * 0.76], 3).quadTo([w * 0.82, H * 0.5], [w * 0.4, H * 0.5], 3).lineTo([0, H * 0.5]); q.moveTo([w * 0.42, H * 0.5]).lineTo([w, 0]); break
    case 'V': q.moveTo([0, H]).lineTo([w / 2, 0]).lineTo([w, H]); break
    case 'Y': q.moveTo([0, H]).lineTo([w / 2, H * 0.48]).lineTo([w, H]); q.moveTo([w / 2, H * 0.48]).lineTo([w / 2, 0]); break
    default: throw new Error(`no letter ${c}`)
  }
  return q
}

/** The portico is washed with light from the lawn (D1). */
const lit = (p: V3, n: V3) => {
  const x = Math.abs(p[0] + ANCHOR[0]), y = p[1] + ANCHOR[1], z = p[2]
  return x < 7.4 && y < -0.2 && n[2] < 0.5 ? (n[1] < -0.3 ? 0.55 : 0.35) * (z > COR - BASE ? 0.6 : 1) : 0
}

function build(D: boolean) {
  const base = {
    brick: finish('dark-red-brick', 0x9b5a50), stone: { ...finish('cream-limestone', 0xddd3bf), floodlight: lit }, grey: finish('weathered-limestone', 0xb0aea7),
    roof: finish('pale-roof', 0xd4d6d5), window: { name: 'window', color: 0x8b979d, roughness: 0.35 }, frame: finish('white-frame', 0xecebe6),
  }
  const k = new Kit(D ? { ...base, cut: finish('carved-brown-stone', 0xb29c84), tan: { ...finish('tan-limestone', 0xd9c7a8), floodlight: lit }, iron: finish('black-iron', 0x4a4f57), lantern: finish('neon-lantern', 0xe6e3d6), door: { name: 'window-2', color: 0x4c5358, roughness: 0.35 }, steps: finish('granite-steps', 0xc9c0b8) } : base, 'brick', D)
  if (!D) Object.assign(k.parts, { cut: k.parts.stone, tan: k.parts.stone, iron: k.parts.grey, lantern: k.parts.stone, door: k.parts.window, steps: k.parts.stone })
  const P = k.parts, W = (a: XY, b: XY) => k.wall(a, b)

  /** A sash window: white frame and sill, glass, and in the detail model its bars. */
  const win = (w: Wall, s: number, half: number, z0: number, z1: number, d = 0, rail = z0 + (z1 - z0) * 0.58, bars = 3) => {
    if (!D) { w.rect('frame', s - half, s + half, z0, z1, d + 0.03); w.rect('window', s - half + 0.14, s + half - 0.14, z0 + 0.12, z1 - 0.1, d + 0.055); return }
    w.rect('frame', s - half, s + half, z0, z1, d + 0.045); w.block('frame', s - half - 0.07, s + half + 0.07, z0 - 0.12, z0, d, d + 0.13, true)
    const g = half - 0.12; w.rect('window', s - g, s + g, z0 + 0.07, z1 - 0.1, d + 0.07); w.rect('frame', s - g, s + g, rail - 0.04, rail + 0.04, d + 0.1)
    for (let i = 1; i <= bars; i++) { const x = s - g + (2 * g * i) / (bars + 1); w.rect('frame', x - 0.018, x + 0.018, z0 + 0.07, z1 - 0.1, d + 0.085) }
  }
  /** Splayed flat arch with its raised keystone and shoulders. */
  const lintel = (w: Wall, s: number) => {
    const d = D ? 0.05 : 0.04, m = (l: Pt[]) => [...l.map(([a, z]): Pt => [s + a, z]), ...[...l].reverse().map(([a, z]): Pt => [s - a, z])]
    plate(P.stone, w, m(D ? [[0.75, 3.57], [0.96, 3.97], [0.72, 3.97], [0.72, 3.9], [0.2, 3.9]] : [[0.75, 3.57], [0.95, 3.95]]), d)
    if (D) w.block('stone', s - 0.17, s + 0.17, 3.57, 4.11, 0, 0.1); else w.rect('stone', s - 0.17, s + 0.17, 3.9, 4.12, 0.04)
  }
  const bay = (w: Wall, s: number) => { win(w, s, 0.75, 0.97, 3.57); lintel(w, s); win(w, s, 0.75, 5.1, ENT); win(w, s, 0.67, -2.75, WB - 0.08, 0, -1.7) }

  // ---- Brick body, its stone base course, entablature and parapet.
  const ring: XY[] = [[-X, 0], [X, 0], [X, Y], [RX, Y], [RX, Y + RY], [-RX, Y + RY], [-RX, Y], [-X, Y]], walls = k.ring(ring)
  walls.forEach((w, i) => {
    w.rect('brick', 0, w.L, BASE, ENT)
    // The rear bay's course is of patterned brick.
    const m = i === 4 || i === 3 || i === 5 ? 'brick' : 'grey'
    if (D) { w.block(m, -0.1, w.L + 0.1, WB, WT, 0, 0.1, true); if (m === 'grey') w.block('grey', -0.14, w.L + 0.14, WT - 0.07, WT, 0.1, 0.14, true) } else w.rect(m, 0, w.L, WB, WT, 0.04)
  })
  k.course(ring, D ? [[0, ENT], [0.06, ENT], [0.06, 8.05], [0.09, 8.05], [0.09, 8.42], [0.16, 8.45], [0.16, 8.55], [0.05, 8.55], [0.05, 9.12], [0.2, 9.27], [0.2, 9.33]] : [[0, ENT], [0.06, ENT], [0.06, 9.12], [0.2, 9.32]], 'stone')
  k.course(ring, D ? [[0.2, 9.33], [0.48, 9.36], [0.5, 9.58], [0.1, COR], [0.1, 10.02], [0, 10.05]] : [[0.2, 9.32], [0.5, 9.36], [0.5, 9.58], [0.05, COR], [0.05, 10.04], [0, 10.05]], 'grey')
  k.course(ring, [[0, 10.05], [0, 10.74]], 'brick')
  if (D) k.course(ring, [[0, 10.74], [0.05, 10.74], [0.05, 10.85]], 'grey')
  k.roof(D ? k.inset(ring, -0.05) : ring, TOP, 9.95, 0.42, 'roof', D ? 0.05 : 0.16, 'grey')
  // Quoins, stone above the base course; long and short by turns in the detail model.
  for (const [i, ends] of [[0, [0, 1]], [1, [0, 1]], [2, [0]], [6, [1]], [7, [0, 1]]] as [number, number[]][]) for (const e of ends) {
    const w = walls[i]
    const q = (o: number, z0: number, z1: number, d: number) => { const [a, b] = e ? [w.L - o, w.L + d] : [-d, o]; D ? w.block('stone', a, b, z0, z1, 0, d, true) : w.rect('stone', e ? a : 0, e ? w.L : b, z0, z1, d) }
    if (!D) { q(0.88, WT, ENT, 0.03); continue }
    const n = 16, h = (ENT - WT) / n; for (let j = 0; j < n; j++) q(j % 2 ? 0.78 : 0.95, WT + j * h + 0.015, WT + (j + 1) * h - 0.015, 0.05)
  }
  // Grooves in the basement brick.
  if (D) for (const w of [walls[0], walls[1], walls[7]]) for (const z of [-1.25, -1.75, -2.25, -2.75]) w.rect('brick', 0, w.L, z, z + 0.05, 0.025)

  // ---- Bays.
  for (const x of both(FRONT)) if (Math.abs(x) > 7) bay(walls[0], x + X)
  for (const w of [walls[1], walls[7]]) for (const y of ENDS) bay(w, Y / 2 + y)
  for (const x of REAR) { const w = walls[4], s = RX + x; bay(w, s) }
  for (const s of FLANK) { bay(walls[2], X - s); bay(walls[6], s - RX) }

  // ---- Portico: podium, steps between sloping cheeks.
  const wf = W([-PX, PF], [PX, PF]), mid = PX
  {
    const pod = rect(-6.95, 6.95, -3.5, 0.1); k.box(pod, WB, 0, 'stone', 'steps'); k.ring(pod).forEach((w, i) => { if (i !== 2) w.rect('brick', 0, w.L, BASE, WB) })
    const n = D ? 15 : 5, rise = 2.35 / n, run = 4.6 / (n - 1), wrap = D ? 9 : 3
    for (let i = 1; i < n; i++) { const h = i <= wrap ? 5.95 : 6.55 + ((i - wrap) / (n - 1 - wrap)) * 0.95, y = -3.5 - run * i, z = -rise * i; k.box(rect(-h, h, y, -3.4), i === n - 1 ? BASE : z - rise, z, 'steps') }
    for (const e of [-1, 1]) {
      const x = e * 6.85, w = e > 0 ? W([x, -6.8], [x, 0]) : W([x, 0], [x, -6.8]), s = (y: number) => (e > 0 ? y + 6.8 : -y)
      plate(P.stone, w, [[s(-6.8), -1.62], [s(-6.8), -1.05], [s(-3.9), 0.02], [s(-3.4), 0.02], [s(-3.4), -1.62]], 0, -0.9, true)
      k.box(rect(Math.min(x, x - e * 0.9), Math.max(x, x - e * 0.9), -6.75, -3.45), BASE, -1.62, 'brick')
    }
  }
  // Six Ionic columns.
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * PITCH
    turned(P.stone, [x, CY], D ? [[0.65, 0], [0.65, 0.13], [0.57, 0.17], [0.55, 0.25], [0.61, 0.31], [0.61, 0.38], [0.5, 0.44], [0.5, 2.7], [0.385, 7.15], [0.43, 7.22]] : [[0.62, 0], [0.62, 0.3], [0.5, 0.42], [0.5, 2.7], [0.39, 7.25]], D ? 14 : 8, false)
    if (!D) { k.box(rect(x - 0.62, x + 0.62, CY - 0.42, CY + 0.42), 7.2, ENT, 'stone', 'stone', true); continue }
    k.box(rect(x - 0.52, x + 0.52, CY - 0.44, CY + 0.44), 7.62, ENT, 'stone', 'stone', true); k.box(rect(x - 0.42, x + 0.42, CY - 0.38, CY + 0.38), 7.2, 7.62, 'stone', 'stone', true)
    const w = W([x - 1, CY - 0.42], [x + 1, CY - 0.42]), disc = (s: number, z: number, r: number, m: number) => Array.from({ length: m }, (_, j): Pt => [s + r * Math.cos((j * 2 * Math.PI) / m), z + r * Math.sin((j * 2 * Math.PI) / m)])
    for (const e of [-1, 1]) { plate(P.stone, w, disc(1 + e * 0.45, 7.38, 0.26, 12), 0.03, -0.87, true); plate(P.cut, w, disc(1 + e * 0.45, 7.38, 0.17, 10), 0.035); plate(P.stone, w, disc(1 + e * 0.45, 7.38, 0.11, 8), 0.045) }
  }
  // Entablature on the columns, stone parapet over it, ceiling behind.
  {
    const r: XY[] = [[-PX, PF], [PX, PF], [PX, 0.25], [-PX, 0.25]]
    k.course(r, D ? [[0, ENT], [0, 7.95], [0.03, 7.95], [0.03, 8.13], [0.06, 8.13], [0.06, 8.33], [0.13, 8.37], [0.13, 8.49], [0, 8.49], [0, 9.14], [0.16, 9.3], [0.16, 9.36]] : [[0, ENT], [0, 8.35], [0.1, 8.35], [0.1, 8.49], [0, 8.49], [0, 9.14], [0.16, 9.36]], 'stone')
    k.course(r, [[0.16, 9.36], [0.44, 9.4], [0.46, 9.64], [0.02, 9.8], [-0.14, 9.8], [-0.14, D ? 10.86 : PTOP - 0.16]], 'grey')
    if (D) k.course(k.inset(r, 0.14), [[0, 10.86], [0.05, 10.89], [0.05, 11.02]], 'grey')
    k.roof(k.inset(r, D ? 0.09 : 0.14), PTOP, 10.3, 0.4, 'roof', D ? 0.08 : 0.16, 'grey')
    P.stone.quad([-PX, 0, ENT], [PX, 0, ENT], [PX, PF, ENT], [-PX, PF, ENT])
    if (D) for (const [c, a, b] of NAME) strokes(P.cut, letter(c, b - a, 0.36).paths, { width: 0.05, depth: 0, flat: true, place: (u, v) => wf.p(mid + a + u, 8.64 + v, 0.012) })
  }

  // ---- The five-bay stone wall behind the columns.
  {
    const h = 6.45, w = W([-h, -0.5], [h, -0.5]); w.rect('tan', 0, 2 * h, 0, ENT)
    for (const [a, b] of [[[-h, 0], [-h, -0.5]], [[h, -0.5], [h, 0]]] as [XY, XY][]) W(a, b).rect('tan', 0, 0.5, 0, ENT)
    for (const x of [-5.2, -2.65, 0, 2.65, 5.2]) win(w, h + x, 0.6, 5.25, 7.6, 0, 6.4, 1)
    for (const x of [-5.2, 5.2]) win(w, h + x, 0.6, 0.95, 3.15, 0, 2.1, 1)
    for (const x of [-2.65, 2.65]) win(w, h + x, 0.8, 0.95, 3.15, 0, 2.1, 3)
    if (D) { w.block('frame', h - 0.9, h + 0.9, 0, 3.2, 0, 0.05); for (const [a, b] of [[-0.8, -0.05], [0.05, 0.8]]) { w.rect('door', h + a, h + b, 0.1, 2.36, 0.06); w.rect('door', h + a, h + b, 2.5, 3.1, 0.06) } } else { w.rect('frame', h - 0.9, h + 0.9, 0, 3.2, 0.03); w.rect('window', h - 0.78, h + 0.78, 0.08, 3.08, 0.055) }
    // A bracketed hood over the door and over the window each side of it.
    for (const x of [-2.65, 0, 2.65]) {
      const s = h + x
      if (!D) { w.block('stone', s - 1.24, s + 1.24, 3.85, 4.12, 0, 0.32, true); continue }
      w.block('cut', s - 1.22, s + 1.22, 3.72, 3.94, 0, 0.12, true); w.block('cut', s - 1.27, s + 1.27, 3.94, 4.1, 0, 0.36, true)
      for (const e of [-1, 1]) {
        w.block('cut', s + e * 1.09 - 0.11, s + e * 1.09 + 0.11, 3.45, 3.94, 0, 0.3, true); w.block('cut', s + e * 1.09 - 0.08, s + e * 1.09 + 0.08, 3.08, 3.45, 0, 0.14, true)
        w.block('cut', s + e * 1.0 - 0.07, s + e * 1.0 + 0.07, 0, 3.4, 0, 0.05)
        // Scrolled acroteria on the ends of the hood.
        plate(P.cut, w, Array.from({ length: 7 }, (_, i): Pt => [s + e * 1.07 + 0.17 * Math.cos((i * Math.PI) / 6), 4.1 + 0.26 * Math.sin((i * Math.PI) / 6)]), 0.32, 0.2, true)
      }
    }
    // Three hanging lanterns.
    if (D) for (const x of [-2.65, 0, 2.65]) {
      const sq = (r: number) => rect(x - r, x + r, -1.6 - r, -1.6 + r)
      k.box(sq(0.02), 4.75, ENT, 'iron'); k.box(sq(0.15), 4.02, 4.62, 'lantern', 'iron'); k.box(sq(0.2), 4.62, 4.75, 'iron', 'iron', true); k.box(sq(0.18), 3.95, 4.02, 'iron', 'iron', true)
      for (const a of [-1, 1]) for (const b of [-1, 1]) { const [u, v] = [x + a * 0.15, -1.6 + b * 0.15]; k.box(rect(u - 0.02, u + 0.02, v - 0.02, v + 0.02), 4.02, 4.62, 'iron') }
    }
  }

  // ---- Vents and hatches on the roof, placed from the orthophotos.
  for (const [x, y, a, b, h] of [[-23.9, 3.6, 0.7, 0.45, 0.8], [-20.7, 8.2, 0.7, 0.5, 0.9], [-9.1, 3, 0.7, 0.5, 0.9], [-6.6, 4.6, 0.5, 0.6, 0.9], [8.6, 5, 0.6, 0.5, 0.8], [20, 7.5, 0.7, 0.5, 0.8], [11.2, 12.4, 0.5, 0.5, 0.7]]) k.box(rect(x - a, x + a, y - b, y + b), 9.95, 9.95 + h, 'grey')

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) { p.pos[i] -= BASE; p.pos[i - 1] -= ANCHOR[0]; p.pos[i + 1] += ANCHOR[1] }
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-dudley-building', `gso-dudley-building${d ? '.detail' : ''}.glb`, 0, 0)
