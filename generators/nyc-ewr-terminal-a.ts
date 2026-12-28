/**
 * Newark Liberty International Airport, Terminal A (opened December 2022, Grimshaw): low and detail models.
 * Procedural, CC0-1.0, no textures.   bun generators/nyc-ewr-terminal-a.ts
 *
 * Map frame: x = east, y = north, z up, metres over the apron; bearing 0. Anchor kept from the first
 * model: the centroid of OSM way/802991914, which outlines the headhouse, the core and three concourses.
 * The headhouse is drawn in its own (s, t) frame: s north along the kerb front, t inwards from the roof's edge.
 *
 * Reworked December 2026 from the 2025 model, which had no lidar and guessed every height.
 *
 * Signs: none is drawn. The one open photo of the outside shows no name on the building, only the
 * airlines' and shuttles' screens under the kerb canopy (jetBlue, United, American, Air Canada), whose
 * content changes. If a name sign exists on a side no open photo shows, it is missing here.
 *
 * Measured
 * - Lidar: USGS 3DEP NJ_NE6County_B23, flown 2023, tile J7B10, apron at 2.40 m NAVD88. The headhouse roof is
 *   24.3 m up, 276 m long at the kerb, and ends on OSM's outline (the 2025 model: 26.4 m, and 15 m further
 *   west); eleven raised diamond roof monitors to 26.5, 28 x 14 m on 17.4 m centres (it had twelve, flat);
 *   the core 20.3 (it had 18) with three more to 22.7 and plant to 25; the collars 16.3; the east concourse
 *   12.1 at the sides and 15.4 to 15.8 along its raised middle, the north and south ones 12.1, 13.3 and 16.9
 *   (it had flat 14 m boxes); the departures kerb 11.7; the kerb canopy 17.3 to 17.7, 235 m long.
 * - "Airtrain near new terminal A" through a camera fitted to the lidar (3 px of 3840): fifteen columns
 *   17.4 m apart, 13.7 m behind the roof's edge, the soffit 22.0 at them, the canopy's folded section.
 * - USGS NAIP: white roofs, the monitors' white tops with dark sides, the plan of the plant.
 *
 * Estimated: the soffit's folds between the columns; the columns' width; the V columns at the same
 * pitch as the tall ones; the end walls 2.5 m in from the roof's edge; the concourses' window bands
 * (no open photo outside), and their ends beyond the lidar tile (north of y 245, east of x 315), which
 * carry the same section on. The kerb deck is drawn as far as the V columns' feet; the road is the
 * map's. Jet bridges, the arrivals canopy across the road and the footbridge (OSM way/1131760432) are
 * not drawn. No open night photo: the glass and the canopy's downlights glow, the rest is dark.
 *
 * Photos: see the catalog's references. No bare metal: the fascias are painted grey.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { capPoly } from './nyc-570-lexington'
import { type XY, bar, rect, rod, save, wall } from './coney-kit'

const A: XY = [-144.6, -125.0], U: XY = [0.08649, 0.99625], N: XY = [U[1], -U[0]]
/** Headhouse frame to the map: s north along the kerb, t inwards. */
const at = (s: number, t: number): XY => [A[0] + U[0] * s + N[0] * t, A[1] + U[1] * s + N[1] * t]
const v3 = (s: number, t: number, z: number): V3 => [...at(s, t), z]

/** The roof's corners (s, t) and the glass box under it. */
const ROOF: XY[] = [[-3, 0], [27, 57], [246, 56], [273.5, 0]]
const PITCH = 17.4, GLASS = 15.2, COLUMNS = Array.from({ length: 15 }, (_, k) => 16.3 + k * PITCH)
const S0 = 8.5, S1 = 263 // the glass front's ends
const Z = { deck: 11.7, col: 22, mid: 22.9, soffit: 23.7, roof: 24.3, monitor: 26.5, core: 20.4 }

const CORE: XY[] = [[-88, -87.3], [-52.7, -71.8], [0.6, -49.9], [69.3, -21.7], [76.6, -22.1], [79.4, 8.7], [71.9, 9.3], [13.6, 46.1], [-32.1, 75], [-39.8, 79.8], [-73, 100]]
const COLLARS: XY[][] = [
  [[-39.8, 79.8], [-49.7, 108.8], [-71, 115.6], [-73, 100]],
  [[-90.1, -101.8], [-68.1, -98.8], [-52.7, -71.8], [-88, -87.3]],
]
const NORTH: XY[] = [[-71, 115.6], [-49.7, 108.8], [-55.8, 238], [-60.6, 337.9], [-82.1, 325.2]]
const EAST: XY[] = [[76.6, -22.1], [286.1, -40.6], [290.1, -54.2], [356.1, -59.9], [366.6, -39], [368, -23.6], [361.3, -2.3], [295.3, 3.4], [288.8, -9.7], [79.4, 8.7]]
const SOUTH: XY[] = [[-90.1, -101.8], [-137.2, -306.5], [-117.8, -322.6], [-85.4, -174.2], [-68.1, -98.8]]
/** The concourses' higher parts: [ring, height]. */
const RAISED: [XY[], number][] = [
  [[[73, -14.2], [295, -33.2], [296, -43.5], [352, -48.4], [354.8, -16.4], [299, -11.5], [297.5, -15.4], [73, 3.2]], 15.7],
  [[[-65, 114], [-59.5, 112.5], [-72, 316], [-77.5, 316]], 16.9],
  [[[-65, 114], [-77.4, 315], [-81.6, 315], [-71, 115.6]], 13.3],
  [[[-80.5, -102], [-124.6, -306], [-119.2, -307], [-75, -101]], 16.9],
  [[[-90.1, -101.8], [-136.6, -304], [-124.5, -305.5], [-80.5, -102]], 13.3],
]

const area = (r: XY[]) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0)
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

function build(det: boolean) {
  const roof = new Part(), grey = new Part(), glass = new Part(), panel = new Part(), soffit = new Part()
  const win = det ? new Part() : glass, fins = new Part(), lamp = new Part()

  /** A flat-roofed block with a grey edge and bands of windows [z0, z1]. */
  const block = (ring0: XY[], z0: number, z1: number, bands: [number, number][] = [], edge = 0.5) => {
    const ring = ccw(ring0)
    for (let i = 0; i < ring.length; i++) {
      const { L, at: f } = wall(ring[i], ring[(i + 1) % ring.length])
      rect(panel, f, 0, L, z0, z1 - edge, 0); rect(grey, f, 0, L, z1 - edge, z1, 0)
      if (L < 7) continue
      const n = Math.max(1, Math.round(L / (det ? 8.7 : 17.4))), w = L / n, g = det ? 0.35 : 0.7
      for (const [a, b] of bands) for (let k = 0; k < n; k++) rect(win, f, k * w + g, (k + 1) * w - g, a, b, 0.05)
    }
    capPoly(roof, ring, z1)
  }
  for (const r of [NORTH, EAST, SOUTH]) block(r, 0, 12.1, [[4, 6.8], [8.2, 11]])
  for (const [r, z] of RAISED) block(r, 12.1, z, z > 15 ? [[12.9, z - 0.9]] : [])
  for (const r of COLLARS) block(r, 0, 16.3, [[4, 6.8], [8.2, 14.8]])
  block(CORE, 0, Z.core, [[4, 6.8], [8.2, 11], [12.6, 18.6]], 0.7)

  /** A raised diamond monitor: glazed sides under a white lid with a grey edge. */
  const monitor = (r0: XY[], z0: number, z1: number) => {
    const r = ccw(r0)
    for (let i = 0; i < 4; i++) {
      const { L, at: f } = wall(r[i], r[(i + 1) % 4])
      rect(win, f, 0, L, z0, z1 - 0.6, 0); rect(grey, f, 0, L, z1 - 0.6, z1, 0.04)
    }
    capPoly(roof, r, z1)
  }
  for (const [x, y] of [[-22, 23], [-24, 1.8], [-26, -19.5]] as XY[]) monitor([[x - 16, y + 1.4], [x, y - 9], [x + 16, y - 1.4], [x, y + 9]], Z.core, 22.8)

  // Plant on the core's roof (lidar): two penthouses, the long duct, the four cooling units.
  const box = (r0: XY[], z0: number, z1: number) => {
    const r = ccw(r0)
    for (let i = 0; i < r.length; i++) { const f = wall(r[i], r[(i + 1) % r.length]); rect(grey, f.at, 0, f.L, z0, z1, 0) }
    capPoly(grey, r, z1)
  }
  const sq = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  box(sq(-70, 49, -52, 68), Z.core, 25); box(sq(-79, -63, -63, -42), Z.core, 25)
  if (det) {
    box([[-55, -30], [-52, -30], [-47.5, 53], [-50.5, 53]], Z.core, 25); box(sq(-56, -58, -51, -32), Z.core, 24.6)
    for (const [x, y] of [[12, 22], [22, 14], [4, 8], [32, 8]] as XY[]) for (const q of [1, -1]) box(sq(x - 3, y * q - 3 - 5, x + 5, y * q + 3 - 5), Z.core, 24)
  } else box(sq(4, -26, 34, 18), Z.core, 23.4)

  // --- The headhouse: the lower building up to the departures kerb ---
  const R = ROOF.map(([s, t]) => at(s, t)) // clockwise in (s, t), counter-clockwise on the map
  const lower = ccw(R)
  for (let i = 0; i < 4; i++) {
    const { L, at: f } = wall(lower[i], lower[(i + 1) % 4])
    rect(panel, f, 0, L, 0, Z.deck, 0)
    if (L > 200 || L < 70) rect(win, f, 2, L - 2, 1, 5.4, 0.05)
  }
  capPoly(panel, lower, Z.deck)
  { // the kerb's edge, out to the canopy's columns, on piers
    const e = wall(at(273.5, -5), at(-3, -5))
    bar(panel, e.at, 0, e.L, 10.6, Z.deck, -5, 0)
    if (det) for (const s of COLUMNS) { const c: XY[] = ccw([at(s - 0.6, -4.2), at(s - 0.6, -2.6), at(s + 0.6, -2.6), at(s + 0.6, -4.2)]); for (let k = 0; k < 4; k++) { const f = wall(c[k], c[(k + 1) % 4]); rect(panel, f.at, 0, f.L, 0, 10.6, 0) } }
  }
  // The hall's walls: dark glass between tall grey columns at the front, glass at the ends, a clerestory over the core.
  const box4: XY[] = [[S0, GLASS], [29.5, 54.5], [243.5, 54.5], [S1, GLASS]]
  const end = (a: XY, b: XY, z0: number, z1: number, p: Part) => {
    const f = wall(at(...a), at(...b)); rect(p, f.at, 0, f.L, z0, z1, 0); return f
  }
  const front = end(box4[3], box4[0], Z.deck, Z.mid + 0.1, glass) // s runs south along the front, as seen from the road
  const sf = (s: number) => S1 - s
  for (const s of COLUMNS) bar(grey, front.at, sf(s) - 0.9, sf(s) + 0.9, Z.deck, Z.col, 0, 0.75, 'lr')
  if (det) for (const s of [COLUMNS[0] - PITCH, ...COLUMNS]) for (let k = 1; k < 9; k++) {
    const q = sf(s + (k * PITCH) / 9)
    if (q > 0.3 && q < front.L - 0.3) bar(fins, front.at, q - 0.09, q + 0.09, 16.4, Z.mid, 0, 0.4, 'lr')
  }
  for (const [a, b] of [[box4[0], box4[1]], [box4[2], box4[3]]]) {
    const f = end(a, b, Z.deck, Z.soffit, panel)
    rect(glass, f.at, 1, f.L - 1, Z.deck + 0.8, Z.col, 0.05)
    if (det) for (let k = 1; k < 8; k++) bar(grey, f.at, (f.L * k) / 8 - 0.12, (f.L * k) / 8 + 0.12, Z.deck + 0.8, Z.col, 0, 0.15, 'lr')
  }
  { const f = end(box4[1], box4[2], Z.deck, Z.soffit, panel); const n = det ? 48 : 12, w = f.L / n; for (let k = 0; k < n; k++) rect(win, f.at, k * w + 0.5, (k + 1) * w - 0.5, 21.6, 23.2, 0.05) }

  // --- Its roof: a thin slab, a soffit folded down to every column, eleven monitors ---
  for (let i = 0; i < 4; i++) { const f = wall(lower[i], lower[(i + 1) % 4]); rect(grey, f.at, 0, f.L, Z.soffit, Z.roof, 0) }
  capPoly(roof, lower, Z.roof)
  const down = (a: V3, b: V3, c: V3) => {
    const n = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (n > 0) soffit.tri(a, c, b); else soffit.tri(a, b, c)
  }
  {
    const line: XY[] = [[S0, Z.mid], ...COLUMNS.flatMap((s, i): XY[] => (i < 14 ? [[s, Z.col], [s + PITCH / 2, Z.mid]] : [[s, Z.col]])), [S1, Z.mid]]
    const out = (i: number) => (i === 0 ? ROOF[0][0] : i === line.length - 1 ? ROOF[3][0] : line[i][0])
    for (let i = 0; i < line.length - 1; i++) {
      const a = v3(out(i), 0, Z.soffit), b = v3(out(i + 1), 0, Z.soffit), c = v3(line[i + 1][0], GLASS, line[i + 1][1]), d = v3(line[i][0], GLASS, line[i][1])
      down(a, b, c); down(a, c, d)
    }
    for (const [i, j] of [[0, 1], [3, 2]]) { // the overhang at the two ends
      const a = v3(...ROOF[i], Z.soffit), b = v3(...ROOF[j], Z.soffit), c = v3(...box4[j], Z.soffit), d = v3(...box4[i], Z.mid)
      down(a, b, c); down(a, c, d)
    }
    down(v3(...ROOF[1], Z.soffit), v3(...ROOF[2], Z.soffit), v3(...box4[2], Z.soffit)); down(v3(...ROOF[1], Z.soffit), v3(...box4[2], Z.soffit), v3(...box4[1], Z.soffit))
  }
  for (let k = 0; k < 11; k++) { const s = 48.8 + k * PITCH; monitor([at(s, 13.5), at(s + 7.1, 27.8), at(s, 42), at(s - 7.1, 27.8)], Z.roof, Z.monitor) }
  if (det) for (const s of [75, 109.5, 161.5, 196.5]) box([at(s - 1.8, 35), at(s + 1.8, 35), at(s + 1.8, 46), at(s - 1.8, 46)], Z.roof, 26.9)

  // --- The canopy over the kerb: one folded section from end to end, on V columns ---
  {
    const T: XY[] = [[3.4, 18.1], [-0.5, 17.6], [-3, 17.3], [-8.5, 17.75], [-9.9, 17.6], [-9.9, 17.3], [-4.8, 16.65], [-1.6, 16.65]] // (t, z): over the top outwards, back underneath
    const a = 18.2, b = 252.9
    for (let i = 0; i < T.length; i++) {
      const [t0, z0] = T[i], [t1, z1] = T[(i + 1) % T.length], up = i < 4
      const q: V3[] = [v3(a, t0, z0), v3(b, t0, z0), v3(b, t1, z1), v3(a, t1, z1)], n = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0])
      const p = i < 3 ? roof : grey
      if (i === 4) p.quad(v3(b, t0, z1), v3(a, t0, z1), v3(a, t0, z0), v3(b, t0, z0))
      else if (n > 0 === up) p.quad(q[0], q[1], q[2], q[3]); else p.quad(q[3], q[2], q[1], q[0])
    }
    for (const [s, q] of [[a, -1], [b, 1]]) for (const [i, j, k] of [[0, 1, 7], [1, 2, 7], [2, 6, 7], [2, 3, 6], [3, 4, 5], [3, 5, 6]]) {
      const w = [i, j, k].map((m) => v3(s, ...T[m]))
      if (q > 0) grey.tri(w[2], w[1], w[0]); else grey.tri(w[0], w[1], w[2])
    }
    for (let s = 250; s > 20; s -= PITCH) for (const [f, t] of [[-2.9, -1.8], [-3.7, -4.7]]) rod(grey, v3(s, f, Z.deck - 0.05), v3(s, t, 16.7), det ? 0.55 : 0.9)
    if (det) for (let s = 21; s < 252; s += PITCH / 4) for (const t of [-8.9, -7]) { // downlights
      const z = 17.3 - ((t + 9.9) * 0.65) / 5.1 - 0.02, r = 0.13, c = [v3(s - r, t, z), v3(s, t - r, z), v3(s + r, t, z), v3(s, t + r, z)], tip = v3(s, t, z - 0.14)
      for (let k = 0; k < 4; k++) lamp.tri(c[k], c[(k + 1) % 4], tip)
    }
  }
  return { roof, grey, glass, panel, soffit, win, fins, lamp }
}

for (const det of [false, true]) {
  const g = build(det)
  await save('Newark Liberty Terminal A', 'nyc-ewr-terminal-a', det, [
    { part: g.roof, material: finish('ewr-roof', 0xe3e4e1) },
    { part: g.grey, material: finish('ewr-grey', 0xa9b1b7) },
    { part: g.glass, material: { ...PALETTE.window, color: 0x55626c } },
    { part: g.panel, material: finish('ewr-panel', 0xcfd1ce) },
    { part: g.soffit, material: finish('ewr-soffit', 0x5a6067) },
    ...(det ? [
      { part: g.win, material: { ...PALETTE.window, name: 'window-2' } },
      { part: g.fins, material: finish('ewr-fins', 0x4c545c) },
      { part: g.lamp, material: finish('lamp-canopy', 0xa9b1b7) },
    ] : []),
  ], { bearing: 0, osm: 'way/802991914', height: 26.9 }, 6500)
}
