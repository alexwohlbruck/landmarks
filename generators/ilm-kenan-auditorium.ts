/**
 * Kenan Auditorium (Sarah Graham Kenan Auditorium), University of North
 * Carolina Wilmington: the campus concert hall and theatre. Low and detail
 * models, procedural, CC0-1.0.
 *   bun generators/ilm-kenan-auditorium.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 30.5, so the
 * front faces -x (west-north-west). Origin -77.875506, 34.229309; the code
 * works 5.5 m and 0.5 m off it. y = 0 is the lowest ground under the
 * footprint; heights in the code are above the lidar's ground_min and settle()
 * takes them down to it. Elevation 0.
 *
 * IDENTITY. OSM way/309003590 "Kenan Auditorium"; the portico's frieze reads
 * SARAH GRAHAM KENAN AUDITORIUM (p1). Dobo Hall, which also has a round
 * portico and turns up in the same photo sets, is another building. Kenan
 * Hall, south-east of here, is a third.
 *
 * FEATURES. The half-round white portico on fluted columns, with its deep
 * frieze, dentils and attic; the round steps; two tall glazed doorways behind;
 * the brick lobby block with a white entablature under a brick parapet and
 * two storeys of windows; the hall, and the taller stage house behind with a
 * white entablature of its own and a low block on each side.
 *
 * MEASURED: USGS lidar NC_HurricaneFlorence_2_2020, 0.5 m grid. Portico top
 * 9.1, radius 5; lobby 9.2, parapet 9.6, its middle 1.5 m forward; hall 10.5
 * to 10.8, parapet 11; stage house 17.8, parapet 18.4; side blocks 10.3,
 * parapet 11, a raised strip 11.2; portico floor 1.8. The lidar and the OSM
 * outline agree within a metre; the lidar is followed.
 * SOLVED from p1 (camera position fitted to lidar corners, 31 mm lens, about
 * 0.3 m of error): the columns' places, the doorways, the windows' sills and
 * heads, the heights of the entablatures.
 * MIRRORED: the right half of the front is mostly behind trees in p1; the two
 * ground-floor windows that show there match the left half.
 * ESTIMATED: the upper windows on the right, the terrace's length.
 * DOUBTS: one open photo was found, of the front. The sides and back of the
 * hall and stage house, and the side blocks, are plain brick; doors there are
 * unknown. The stage house's entablature shows on its front and south side
 * and is carried round it.
 * LEFT OUT: the name on the frieze (small raised letters), the 2023 banner,
 * planters, ramps.
 *
 * Photo (evidence):
 *  p1 "University of North Carolina Wilmington Main Campus (26 July 2023) 164.jpg",
 *     DiscoA340, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:University_of_North_Carolina_Wilmington_Main_Campus_(26_July_2023)_164.jpg
 * and USGS NAIP (public domain) for the roofs.
 * Night: windows glow; nothing else is lit (no night photo found).
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, rect, arc, lathe } from './sea-tacoma-union-station'
import { box, panel, column } from './nash-tennessee-state-capitol'
import { writeLod, slab } from './ilm-federal-courthouse'
import { block } from './ilm-skyline-center'
import { belt, dentils, settle } from './ilm-trask-coliseum'

const YC = 0.45, X0 = -19 // the portico's axis and the wall it stands against
const FLOOR = 1.8, ARCH = 7.3
const LOBBY: XY[] = [[-17.5, -14.9], [-9, -14.9], [-9, 15.8], [-17.5, 15.8], [-17.5, YC + 9.65], [X0, YC + 9.65], [X0, YC - 9.65], [-17.5, YC - 9.65]]
const HALL = rect(-9.3, -12, 16.3, 13.2)
const STAGE = rect(16.2, -10.9, 30.3, 11.8)

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), roof = new Part(), win = new Part(), stone = new Part(), rail = new Part()
  /** A half disc or its step, bulging to -x from the wall. */
  const half = (r: number, n = D ? 24 : 14): XY[] => arc(X0, YC, r, 90, 270, n)
  const drum = (p: Part, r: number, z0: number, z1: number, top: Part | null = p, under = true) => { prism(p, top, half(r), z0, z1); if (under) capRing(p, half(r), z0, false) }

  // ---------------------------------------------------------------- lobby, hall, stage house
  block(brick, roof, LOBBY, 0, 9.2, 9.65, 0.4)
  block(brick, roof, HALL, 0, 10.6, 11, 0.4)
  block(brick, roof, STAGE, 0, 17.8, 18.4, 0.5)
  for (const [y0, y1] of [[-15.4, -10.9], [11.8, 16.2]]) {
    block(brick, roof, rect(16.4, y0, 28.2, y1), 0, 10.3, 11, 0.4)
    box(brick, 21.3, y0 + 0.5, 23.3, y1 - 0.5, 10.2, 11.2, roof)
  }
  const entab = (r: XY[], z: number, h: number, sides?: number[]) => {
    belt(trim, r, z, z + h * 0.62, 0.1)
    belt(trim, r, z + h * 0.62, z + h, 0.45)
    if (D) dentils(trim, r, z + h * 0.62 - 0.2, z + h * 0.62, 0.1, 0.3, 0.55, 0.27, sides)
  }
  entab(LOBBY, 7.35, 1.1, [0, 2, 3, 5, 7])
  entab(STAGE, 16.4, 1.1)
  if (D) {
    belt(stone, LOBBY, 9.58, 9.74, 0.08, -0.41)
    belt(stone, HALL, 10.92, 11.08, 0.08, -0.41)
    belt(stone, STAGE, 18.32, 18.48, 0.08, -0.51)
    // the plant along the stage house roof (lidar)
    for (const x of [20.3, 25.9]) for (const y of [-4.5, 0, 4.5]) box(roof, x - 0.4, y - 1.2, x + 0.4, y + 1.2, 17.7, 18.2)
  }

  // ---------------------------------------------------------------- the front's windows and doorways (p1)
  const sash = (f: Face, s: number, z0: number, z1: number) => {
    slab(trim, f, s - 0.62, s + 0.62, z0 - 0.14, z1 + 0.12, 0, 0.08)
    panel(win, f, s, 0.92, z0, z1, 0.12)
    if (!D) return
    slab(trim, f, s - 0.46, s + 0.46, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, 0.12, 0.16)
    slab(trim, f, s - 0.03, s + 0.03, z0, z1, 0.12, 0.15)
    slab(stone, f, s - 0.72, s + 0.72, z0 - 0.26, z0 - 0.12, 0, 0.18)
  }
  const mid: Face = { o: [X0, YC, 0], n: [-1, 0] }, end: Face = { o: [-17.5, YC, 0], n: [-1, 0] }
  for (const e of [-1, 1]) {
    for (const [z0, z1] of [[2.65, 4.05], [5.4, 7]]) { sash(mid, e * 7.3, z0, z1); sash(end, e * 11.6, z0, z1) }
    const s = e * 2.2
    slab(trim, mid, s - 0.92, s + 0.92, FLOOR, 7.2, 0, 0.1)
    panel(win, mid, s, 1.5, 4.25, 7.05, 0.14)
    panel(win, mid, s, 1.1, 2.7, 3.75, 0.14)
    if (D) {
      for (const g of [-0.375, 0, 0.375]) slab(trim, mid, s + g - 0.025, s + g + 0.025, 4.25, 7.05, 0.14, 0.17)
      for (let k = 1; k < 6; k++) slab(trim, mid, s - 0.75, s + 0.75, 4.25 + k * 0.467 - 0.025, 4.25 + k * 0.467 + 0.025, 0.14, 0.17)
      slab(trim, mid, s - 0.05, s + 0.05, FLOOR, 3.85, 0.1, 0.18)
    }
    // pilasters where the portico meets the wall
    slab(trim, mid, e * 4.75 - 0.29, e * 4.75 + 0.29, FLOOR, ARCH, 0, 0.22)
    if (D) slab(trim, mid, e * 4.75 - 0.38, e * 4.75 + 0.38, ARCH - 0.25, ARCH, 0, 0.32)
  }

  // ---------------------------------------------------------------- the portico
  drum(trim, 4.8, ARCH, 8.12, null)
  if (D) {
    drum(trim, 4.88, 7.6, 7.68)
    for (let i = 0; i < 27; i++) { // dentils, block by block round the curve
      const a = ((90 + (i + 0.5) * (180 / 27)) * Math.PI) / 180, n: XY = [Math.cos(a), Math.sin(a)]
      slab(trim, { o: [X0 + 4.8 * n[0], YC + 4.8 * n[1], 0], n }, -0.13, 0.13, 7.92, 8.12, -0.05, 0.24)
    }
  }
  drum(trim, 5.25, 8.12, 8.5)
  drum(trim, 4.8, 8.5, 9.15, D ? stone : roof, false)
  if (D) { const o = half(4.8), i = half(4.45); for (const r of [o]) prism(stone, null, r.map(([x, y]): XY => [X0 + (x - X0) * 1.012, YC + (y - YC) * 1.012]), 9.08, 9.2); prism(roof, roof, i, 9.1, 9.2) }
  for (const a of [18, 52, 86]) for (const e of [-1, 1]) {
    const t = (a * Math.PI) / 180, x = X0 - 4.42 * Math.cos(t), y = YC + e * 4.42 * Math.sin(t)
    column(trim, trim, x, y, 0.3, FLOOR, ARCH, { ax: 0.86, ay: 0.86, capH: D ? 0.18 : 0.4, base: 0.16, segs: D ? 16 : 10 })
    if (D) {
      lathe(trim, x, y, [[0.38, FLOOR + 0.16], [0.38, FLOOR + 0.3], [0.31, FLOOR + 0.42]], 16)
      lathe(trim, x, y, [[0.26, 6.42], [0.31, 6.46], [0.31, 6.54], [0.27, 6.58], [0.27, 6.82], [0.42, 7.12]], 16)
    }
  }

  // ---------------------------------------------------------------- floor, round steps, terrace
  const n = D ? 5 : 3
  for (let i = 0; i < n; i++) drum(stone, 5.15 + (i * 1.9) / n, 0, FLOOR - (i * 0.95) / n, stone, false)
  for (const e of [-1, 1]) {
    const a = YC + e * 4.5, b = YC + e * 9.6, y0 = Math.min(a, b), y1 = Math.max(a, b)
    box(brick, -21.4, y0, X0, y1, 0, 1.55)
    box(stone, -21.5, y0 - 0.05, X0, y1 + 0.05, 1.55, FLOOR)
    if (!D) continue
    const line = (p: XY, q: XY) => { // a dark railing: two rails on posts
      const f: Face = { o: [...p, 0], n: [p[1] === q[1] ? 0 : -1, p[1] === q[1] ? e : 0] }, L = Math.hypot(q[0] - p[0], q[1] - p[1]), sg = p[1] === q[1] ? (e > 0 ? -1 : 1) * Math.sign(q[0] - p[0]) : -Math.sign(q[1] - p[1])
      const at = (u0: number, u1: number, z0: number, z1: number) => slab(rail, f, Math.min(sg * u0, sg * u1), Math.max(sg * u0, sg * u1), z0, z1, -0.04, 0.04)
      at(0, L, FLOOR + 0.92, FLOOR + 1); at(0, L, FLOOR + 0.12, FLOOR + 0.18)
      const k = Math.round(L / 0.6)
      for (let i = 0; i <= k; i++) at(Math.max(0, (L * i) / k - 0.03), Math.min(L, (L * i) / k + 0.03), FLOOR, FLOOR + 0.95)
    }
    line([-21.35, YC + e * 5.4], [-21.35, YC + e * 9.5])
    line([-21.35, YC + e * 9.5], [X0, YC + e * 9.5])
  }

  const parts = [brick, trim, roof, win, stone, rail]
  settle(parts, -5.5, -0.5, -0.6)
  return writeLod('ilm-kenan-auditorium', 'Kenan Auditorium', [
    { part: brick, material: finish('kenan-brick', 0xad6a5c) },
    { part: trim, material: finish('kenan-white', 0xf3f0e8) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: stone, material: finish('kenan-stone', 0xcdc3b4) },
    { part: rail, material: finish('kenan-railing', 0x4a4f57) },
  ], { bearing: 30.5, height: 17.9, replaces: ['way/309003590'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
