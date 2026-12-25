/**
 * Flatiron Building (Fuller Building, 1902, D. H. Burnham), New York,
 * close-up model: original procedural geometry, CC0-1.0.
 * Run: bun generators/flatiron-building-detail.ts
 *
 * Same frame, outline and heights as `flatiron-building.ts` (OSM
 * way/264768896, bearing 18, 88 m). What it adds, from street photographs
 * of all three fronts and the prow:
 * - every window: paired lights between wide piers on all 22 storeys, the
 *   prow's single column with its narrow side lights;
 * - the three shallow bowed bays on each long front, eight storeys tall,
 *   with a cornice of their own;
 * - string courses at each storey, as the banded terracotta reads;
 * - the crown: a belt, a low storey, two-storey round-headed windows between
 *   pilasters, small attic windows, and a deep cornice on brackets;
 * - columns on the prow, the carved shield and figures over it;
 * - shop fronts and the columned entrances on both avenues.
 * Estimated: eleven pairs of windows on a long front and five on 22nd
 * Street, storey heights, the bays' depth (0.9 m).
 */
import { Part, type V3 } from './mesh'
import { arch, bays, bent, brackets, Face, fill, inset, mould, rim, shell, solid, turn, turned, writeCloser, type Rect, type XY } from './closer-kit'

const stone = new Part(), base = new Part(), crown = new Part(), window = new Part(), frame = new Part(), roof = new Part(), entrance = new Part()

/** The outline in the model's frame: OSM's, with straight runs merged. */
const RING: XY[] = [[12.72, -24.09], [13.27, -23.75], [13.85, -23.15], [14.23, -22.42], [14.38, -21.59], [3.19, 31.54], [2.13, 33.27],
  [1.29, 33.82], [0.82, 34.02], [-0.17, 34.23], [-0.66, 34.24], [-1.66, 34.1], [-2.59, 33.69], [-3.01, 33.41], [-3.73, 32.7], [-4.25, 31.85],
  [-13.77, -15.52], [-13.88, -16.48], [-13.72, -17.44], [-13.33, -18.32], [-12.7, -19.07], [-11.91, -19.61], [-11.47, -19.8], [11.29, -24.31], [12.12, -24.27]]
const fronts = [{ f: new Face(RING[4], RING[5]), n: 11 }, { f: new Face(RING[15], RING[16]), n: 11 }, { f: new Face(RING[22], RING[23]), n: 5 }]
const prow = RING.slice(5, 16), west = RING.slice(16, 23), east = [...RING.slice(23), ...RING.slice(0, 5)]
/** The rounded corners: lines of wall and where their windows stand. */
const corners: { line: XY[]; holes: [number, number][] }[] = [
  { line: prow, holes: [[2.2, 2.85], [4.05, 5.55], [6.75, 7.4]] },
  { line: west, holes: [[1.9, 3.4]] },
  { line: east, holes: [[1.5, 2.9]] },
]
const BASE = 17.4, SHAFT = 18.6, BELT = 66.6, LOW = 67.6, ARCH = 71.6, ATTIC = 80.4, CORNICE = 82.4, TOP = 86

// ------------------------------------------------------------ base, 0-18.6
mould(base, RING, [[0.25, 0], [0.25, 0.8], [0, 0.8]])
for (const { f, n } of fronts) {
  const step = f.length / n, mid = (n >> 1) * step
  // Shop fronts, tall panes between banded piers, with the entrance in the middle.
  bays(f, base, window, { z0: 0, z1: 5.4, floors: 1, bays: n, pier: 1.35, band: 1.3, depth: 0.55, lights: 2, bar: 0.18 })
  f.levels(frame, { s0: 0, s1: f.length, z0: 0.6, z1: 6.6 }, 2, 0.16, -0.55, -0.42)
  const door: Rect = { s0: mid + 0.7, s1: mid + step - 0.7, z0: 0, z1: 3.1 }
  f.panel(entrance, door, -0.4)
  f.block(base, { s0: mid - 0.7, s1: mid + step + 0.7, z0: 5, z1: 6 }, 0, 0.95)
  for (const s of [mid, mid + step]) {
    const p = f.at(s, 0, 0.5)
    turned(crown, [p[0], p[1]], [turn(0.5, 0, 1, 0), turn(0.5, 0.5, 1, 0), turn(0.38, 0.6, 1, 0.3), turn(0.34, 4.5, 1, 0), turn(0.52, 5, 1, -0.5)], 14)
  }
  bays(f, base, window, { z0: 5.4, z1: BASE, floors: 3, bays: n, pier: 1.55, band: 1.35, depth: 0.5, lights: 2, bar: 0.22 })
  for (const z of [5.4, 9.4, 13.4]) f.block(base, { s0: 0, s1: f.length, z0: z - 0.45, z1: z - 0.1 }, 0, 0.16)
  // Rustication: the piers' stones stand a little proud of their joints.
  for (let i = 0; i <= n; i++) for (let z = 1.1; z < BASE - 1; z += 0.98) {
    const s = i * step
    f.panel(base, { s0: Math.max(0, s - 0.62), s1: Math.min(f.length, s + 0.62), z0: z, z1: z + 0.74 }, 0.07)
    f.block(base, { s0: Math.max(0, s - 0.62), s1: Math.min(f.length, s + 0.62), z0: z, z1: z + 0.74 }, 0, 0.07, { ends: false, top: true, under: false })
  }
}
for (const { line, holes } of corners) {
  bent(line, base, window, holes, { z0: 0, z1: 5.4, floors: 1, band: 1.3 })
  bent(line, base, window, holes, { z0: 5.4, z1: BASE, floors: 3, band: 1.35 })
}
mould(crown, RING, [[0, BASE], [0.45, BASE + 0.3], [0.45, BASE + 0.65], [0.15, BASE + 0.8], [0.15, SHAFT], [0, SHAFT]])

// --------------------------------------------------------- shaft, 18.6-66.6
const FLOORS = 13, UP = (BELT - SHAFT) / FLOORS
for (const { f, n } of fronts) {
  const step = f.length / n
  bays(f, stone, window, { z0: SHAFT, z1: BELT, floors: FLOORS, bays: n, pier: 1.35, band: 1.65, depth: 0.42, lights: 2, bar: 0.7, barDepth: 0 })
  for (let k = 0; k < FLOORS; k++) for (const [dz, h] of [[-0.75, 0.26], [0.42, 0.3]]) {
    const z = SHAFT + k * UP + dz
    if (z > SHAFT) f.block(stone, { s0: 0, s1: f.length, z0: z, z1: z + h }, 0, 0.12, { ends: false, top: true, under: false })
  }
  if (n < 11) continue
  // Bowed bays, a wide window between two narrow ones, on storeys three to ten.
  for (const b of [2, 5, 8]) {
    const s0 = b * step - 0.15, s1 = (b + 1) * step + 0.15, z0 = SHAFT + 2 * UP, z1 = SHAFT + 10 * UP, out = 0.95
    const xy = (s: number, d: number): XY => { const p = f.at(s, 0, d); return [p[0], p[1]] }
    const plan = [xy(s0, 0), xy(s0 + 1.35, out), xy(s1 - 1.35, out), xy(s1, 0)]
    plan.slice(1).forEach((q, i) => {
      const g = new Face(plan[i], q)
      bays(g, stone, window, { z0, z1, floors: 8, bays: 1, pier: i === 1 ? 0.7 : 0.75, band: 1.5, depth: 0.25 })
      for (let k = 0; k < 8; k++) g.block(stone, { s0: 0, s1: g.length, z0: z0 + k * UP + 0.45, z1: z0 + k * UP + 0.7 }, 0, 0.1, { ends: false, top: true, under: false })
    })
    const foot = [xy(s0 + 0.5, 0), xy(s0 + 1.6, 0.35), xy(s1 - 1.6, 0.35), xy(s1 - 0.5, 0)]
    shell(crown, foot, plan, z0 - 1.1, z0)
    const lip = [xy(s0 - 0.2, 0), xy(s0 + 1.2, out + 0.3), xy(s1 - 1.2, out + 0.3), xy(s1 + 0.2, 0)]
    shell(crown, plan, lip, z1, z1 + 0.35); shell(crown, lip, lip, z1 + 0.35, z1 + 0.9); fill(crown, lip, z1 + 0.9)
  }
}
for (const { line, holes } of corners) bent(line, stone, window, holes, { z0: SHAFT, z1: BELT, floors: FLOORS, band: 1.5 })
{
  // String courses carry on round the corners.
  for (const { line } of corners) line.slice(1).forEach((b, i) => {
    const f = new Face(line[i], b)
    for (let k = 1; k < FLOORS; k++) f.block(stone, { s0: 0, s1: f.length, z0: SHAFT + k * UP - 0.35, z1: SHAFT + k * UP + 0.15 }, 0, 0.13, { ends: false, top: true, under: false })
  })
}
mould(crown, RING, [[0, BELT], [0.5, BELT + 0.3], [0.5, BELT + 0.6], [0.1, BELT + 0.7], [0.1, LOW], [0, LOW]])

// --------------------------------------------------------- crown, 67.6-82.4
for (const { f, n } of fronts) {
  const step = f.length / n
  bays(f, crown, window, { z0: LOW, z1: ARCH - 0.5, floors: 1, bays: n, pier: 1.9, band: 1.5, depth: 0.4, lights: 2, bar: 0.6, barDepth: 0 })
  for (let i = 0; i < n; i++) {
    const s = i * step, r: Rect = { s0: s + 0.85, s1: s + step - 0.85, z0: ARCH, z1: ATTIC }
    arch(f, crown, window, r, 0.7, 0.75)
    f.panel(crown, { s0: s, s1: r.s0, z0: ARCH, z1: ATTIC }); f.panel(crown, { s0: r.s1, s1: s + step, z0: ARCH, z1: ATTIC })
    // Bronze between the two storeys of each arch, and its uprights.
    f.block(frame, { ...r, z0: ARCH + 3.3, z1: ARCH + 4.4 }, -0.75, -0.55, { ends: false, top: true, under: true })
    f.uprights(frame, { ...r, z1: ATTIC - 1.4 }, 3, 0.2, -0.75, -0.6)
  }
  for (let i = 0; i <= n; i++) {
    const s = i * step, a = Math.max(0, s - 0.5), b = Math.min(f.length, s + 0.5)
    f.block(crown, { s0: a, s1: b, z0: ARCH, z1: ATTIC - 2.2 }, 0, 0.28)
    f.block(crown, { s0: Math.max(0, s - 0.68), s1: Math.min(f.length, s + 0.68), z0: ATTIC - 2.2, z1: ATTIC - 1.4 }, 0, 0.45)
    f.block(crown, { s0: Math.max(0, s - 0.68), s1: Math.min(f.length, s + 0.68), z0: ARCH, z1: ARCH + 0.7 }, 0, 0.42)
  }
  bays(f, crown, window, { z0: ATTIC, z1: CORNICE, floors: 1, bays: n * 2, pier: 1.1, band: 1.1, depth: 0.35 })
}
for (const { line, holes } of corners) {
  bent(line, crown, window, holes, { z0: LOW, z1: ARCH - 0.5, floors: 1, band: 1.5 })
  bent(line, crown, window, holes, { z0: ARCH, z1: ATTIC, floors: 2, band: 1.2 })
  bent(line, crown, window, holes, { z0: ATTIC, z1: CORNICE, floors: 1, band: 1 })
}
mould(crown, RING, [[0, ARCH - 0.5], [0.4, ARCH - 0.3], [0.4, ARCH], [0, ARCH]])
mould(crown, RING, [[0, ATTIC - 0.2], [0.3, ATTIC - 0.05], [0.3, ATTIC + 0.15], [0, ATTIC + 0.25]])
// Two pairs of columns, one over the other, frame the prow's upper windows.
for (const [z0, z1] of [[ARCH, ARCH + 4], [ARCH + 4.2, ATTIC - 0.2]]) for (const s of [3.45, 6.15]) {
  let left = s, i = 0
  while (left > Math.hypot(prow[i + 1][0] - prow[i][0], prow[i + 1][1] - prow[i][1])) { left -= Math.hypot(prow[i + 1][0] - prow[i][0], prow[i + 1][1] - prow[i][1]); i++ }
  const p = new Face(prow[i], prow[i + 1]).at(left, 0, 0.3)
  turned(crown, [p[0], p[1]], [turn(0.42, z0, 1, 0), turn(0.42, z0 + 0.35, 1, 0), turn(0.31, z0 + 0.4, 1, 0), turn(0.29, z1 - 0.5, 1, 0), turn(0.44, z1 - 0.1, 1, -0.4), turn(0.44, z1, 1, 0)], 12)
}
// The great cornice: frieze, brackets, a deep soffit, and the gutter's curve.
brackets(crown, inset(RING, -0.35), CORNICE + 0.45, CORNICE + 1.35, 1.25, 0.5, 1.0)
mould(crown, RING, [[0, CORNICE], [0.35, CORNICE + 0.25], [0.35, CORNICE + 1.35], [1.75, CORNICE + 1.35], [1.75, CORNICE + 1.9], [1.9, CORNICE + 2.2], [2.05, CORNICE + 2.8], [2.05, CORNICE + 3.1]])
const edge = inset(RING, -2.05), back = inset(RING, 0.5)
shell(crown, edge, inset(RING, 0), CORNICE + 3.1, TOP)
rim(crown, inset(RING, 0), back, TOP); shell(crown, back, back, TOP - 0.7, TOP, true); fill(roof, back, TOP - 0.7)

// -------------------------------------------------------------------- roof
{
  // The attic storey, set back 2.4 m behind the parapet.
  const attic: XY[] = [[8.6, -20.6], [11.2, -18.6], [2.0, 26.4], [0.4, 29.6], [-1.4, 29.6], [-2.9, 26.8], [-11.1, -14.6], [-9.6, -17]]
  const walls = attic.map((a, i) => new Face(a, attic[(i + 1) % attic.length]))
  for (const f of walls) {
    if (f.length > 8) bays(f, crown, window, { z0: TOP - 0.7, z1: 88, floors: 1, bays: Math.round(f.length / 3.4), pier: 1.5, band: 1.0, depth: 0.25 })
    else f.wall(crown, { s0: 0, s1: f.length, z0: TOP - 0.7, z1: 88 })
  }
  mould(crown, attic, [[0, 87.7], [0.3, 87.85], [0.3, 88.2]])
  fill(roof, inset(attic, -0.3), 88.2)
  solid(crown, roof, [[-3, -13], [3, -14.2], [4.4, -7], [-1.6, -5.8]], 88.1, 90.6)
  for (const [x, y] of [[2, 4], [0.6, 11], [4, -1]] as XY[]) solid(roof, roof, [[x - 0.9, y - 0.9], [x + 0.9, y - 0.9], [x + 0.9, y + 0.9], [x - 0.9, y + 0.9]], 88.1, 89.4)
}
{
  // Over the prow: a carved shield between two seated figures, on a plinth.
  const y = 32.2, z = TOP
  solid(crown, crown, [[-3, y - 0.8], [2.4, y - 0.8], [1.9, y + 0.9], [0.6, y + 1.4], [-1.2, y + 1.4], [-2.5, y + 0.9]], z, z + 0.7, 0.12)
  const shield: XY[] = [[-0.45, 0], [0.45, 0], [1.05, 0.9], [1.15, 2.2], [0.7, 2.5], [0.35, 3.1], [-0.35, 3.1], [-0.7, 2.5], [-1.15, 2.2], [-1.05, 0.9]]
  const at = ([x, h]: XY, d: number): V3 => [-0.3 + x, y + 0.3 + d, z + 0.7 + h]
  shield.forEach((p, i) => { const q = shield[(i + 1) % shield.length]; crown.quad(at(p, -0.3), at(q, -0.3), at(q, 0.35), at(p, 0.35)) })
  for (let i = 1; i + 1 < shield.length; i++) for (const [d, s] of [[-0.3, -1], [0.35, 1]]) {
    const n: V3 = [0, s, 0]
    crown.tri(at(shield[0], d), at(shield[i], d), at(shield[i + 1], d), undefined, undefined, undefined, [n, n, n])
  }
  for (const x of [-2.1, 1.5]) {
    turned(crown, [x, y + 0.1], [turn(0.7, z + 0.7, 1, 0), turn(0.62, z + 1.3, 1, 0.3), turn(0.4, z + 1.7, 1, 0.2), turn(0.46, z + 2.1, 1, 0.1), turn(0.2, z + 2.45, 0.5, 1), turn(0, z + 2.5, 0, 1)], 12)
    turned(crown, [x, y + 0.15], [turn(0, z + 2.4, 0, -1), turn(0.28, z + 2.6, 1, 0), turn(0.22, z + 2.85, 1, 0.8), turn(0, z + 2.95, 0, 1)], 10)
  }
}

const crownLight = ([, , z]: V3, n: V3) => n[2] > 0.7 || z < 82 ? 0 : 0.35
await writeCloser('flatiron-building', 'Flatiron Building', [
  { part: stone, material: { name: 'terracotta-shaft', color: 0xd3c5ab } },
  { part: base, material: { name: 'rusticated-base', color: 0xb8a98f } },
  { part: crown, material: { name: 'crown-cornice', color: 0xded2ba, floodlight: crownLight } },
  { part: window, material: { name: 'window', color: 0x5f6d77, roughness: 0.6 } },
  { part: frame, material: { name: 'bronze-frames', color: 0x7b6250 } },
  { part: roof, material: { name: 'roof', color: 0xa9a59d } },
  { part: entrance, material: { name: 'entrance', color: 0x5a5048 } },
], { bearing: 18, elevation: 0, height: 88.3 })
