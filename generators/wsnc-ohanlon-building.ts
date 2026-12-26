/**
 * O'Hanlon Building, 103 West Fourth Street, Winston-Salem, NC (1915, Willard
 * C. Northup): an eight-storey corner skyscraper of red-brown brick between a
 * buff terracotta base and a terracotta top storey under a deep bracketed
 * cornice, with a low gabled brick parapet above.
 *
 * Its OSM outline also takes in the two low buildings that join it: the
 * blank-panelled block on Liberty Street (north) and a narrow one on Fourth
 * Street (west). Replacing the outline hides them, so they are drawn too.
 *
 * Frame: x along Fourth Street (east), y along Liberty Street (north), metres,
 * turned to bearing 352.7. y = 0 (up) is 284.96 m NAVD88, the map's lowest
 * ground under the outline (west end); the pavement at the corner is 0.7 m
 * above it. In the code heights are metres above the lidar's lowest ground
 * (280.76 m) and `B` is taken off on the way out.
 *
 * Sources
 * - OpenStreetMap way/343485379, ODbL: the outline (37.4 x 30 m, three
 *   buildings in one). The lidar walls are 0.7 m outside it, centred on it.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 0.5 m
 *   grid. Measured: the plan of all three; the parapet 36.7, its raised middle
 *   37.0 to 37.2, the cornice 35.2 and its 1.1 m reach, the roof 35.5, the
 *   penthouse 38.9; the north block's front 14.9, roof 11.4; the west block's
 *   roof 13.8, parapet 14.3.
 * - National Register nomination (1984), https://files.nc.gov/ncdcr/nr/FY0767.pdf:
 *   the address, materials, eight bays by three, the pilastered base, the 1975
 *   three-part windows.
 * - NC OneMap orthophotos, "NC OneMap terms: free and unrestricted use",
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *   the pale roofs and the penthouse.
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/):
 *   File:O’Hanlon’s_Building,_Winston-Salem,_2025-02-28.jpg (south-east),
 *   File:O’Hanlon’s_Building,_Winston-Salem,_2025-03-01-1.jpg (Liberty Street front),
 *   File:O’Hanlon’s_Building,_Winston-Salem,_2025-03-01.jpg (south-east),
 *   File:Downtown_in_the_evening,_Winston-Salem,_2025-03-01.jpg (south-west, the west wall),
 *   File:131_West_4th_Street,_Winston-Salem,_2025-03-01-1.jpg (west wall and
 *   the west block), all Cbaile19, CC0
 *   File:O'Hanlon_Building,_Winston-Salem,_NC_(49030526058).jpg (north block),
 *   File:O'Hanlon_Building,_Winston-Salem,_NC_(49031030011).jpg (east, a sliver
 *   of the north wall),
 *   File:O'Hanlon_Building,_Winston-Salem,_NC_(49030526278).jpg, all Warren LeMay, CC0
 *   File:O'hanian_building.jpg (2014, before the awnings), Jeff Skidmore, CC BY-SA 3.0
 *
 * Measured from the photos, through camera positions solved from the lidar's
 * corners: the storeys (3.36 m apart), every window of the south, east and
 * west walls, the terracotta courses, the base.
 *
 * Estimated: the tower's north wall (one photo shows it edge-on: brick, columns
 * of single windows, the penthouse flush with it), where the columns stand is a
 * guess; the west block's front, mostly behind trees; ornament depths; which
 * south bays are doors.
 *
 * Doubts: no night photo was found, so only the windows are lit. Left out: the
 * carved name O'HANLON'S and rosettes, the patterned brick in the spandrels
 * beyond one raised panel, the rooftop dishes.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { Kit, type Face } from './wsnc-stevens-center'

const ID = 'wsnc-ohanlon-building'
const BRICK = finish('red-brick', 0xb07d66)
const TERRACOTTA = finish('stone', 0xefe4d0)
const RENDER = finish('trim', 0xe6e0d2)
const ROOF = finish('roof', 0xc9ced0)
const AWNING = finish('awning', 0x4c5056)
const B = 4.2

// The tower, then the outer edges of the low blocks.
const W = -11.65, E = 19.45, S = -15.6, N = -3.9
const LW = -19.45, LN = 15.6, LI = -10.4
const BASE = 11.1, BELT = 31.2, LIP = 35.25, DECK = 35.5, PAR = 36.7
const CX = 3.9, CY = -9.75
const southBays = [-12.8, -8.8, -5.3, -1.75, 1.75, 5.3, 8.8, 12.8].map((d) => CX + d)
/** Head and foot of the windows, seventh floor down to the second. */
const rows = Array.from({ length: 6 }, (_, i) => [30.4 - i * 3.36, 28.4 - i * 3.36])

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), trim = new Part(), window = new Part(), roof = new Part(), awning = new Part()
  const k = new Kit(B)

  /** A window on a front: a pane, and in the detail model its sill. */
  const pane = (f: Face, at: number, u: number, w: number, z0: number, z1: number, d = 0.05) => {
    k.panel(window, f, at, u - w / 2, u + w / 2, z0, z1, d)
    if (detail) k.slab(stone, f, at, u - w / 2 - 0.13, u + w / 2 + 0.13, z0 - 0.22, z0, 0, d + 0.15)
  }

  // ---- the tower -------------------------------------------------------------
  for (const [f, at, a, b] of [['s', S, W, E], ['e', E, S, N]] as [Face, number, number, number][]) {
    k.panel(stone, f, at, a, b, B, BASE); k.panel(brick, f, at, a, b, BASE, BELT)
    k.panel(stone, f, at, a, b, BELT, LIP); k.panel(brick, f, at, a, b, LIP, PAR)
  }
  k.panel(brick, 'w', W, S, N, 13.7, PAR); k.panel(brick, 'n', N, W, E, 11.3, PAR)
  k.box(roof, W + 0.4, E - 0.4, S + 0.4, N - 0.4, DECK, DECK, 't')
  // The inside of the parapet, then its coping with the raised middles.
  k.box(brick, W + 0.4, E - 0.4, S, S + 0.4, DECK, PAR, 'n'); k.box(brick, W + 0.4, E - 0.4, N - 0.4, N, DECK, PAR, 's')
  k.box(brick, W, W + 0.4, S + 0.4, N - 0.4, DECK, PAR, 'e'); k.box(brick, E - 0.4, E, S + 0.4, N - 0.4, DECK, PAR, 'w')
  k.box(brick, W, W + 0.4, S, N, PAR, PAR, 't'); k.box(brick, W, E, N - 0.4, N, PAR, PAR, 't')
  k.box(stone, W - 0.08, E + 0.08, S - 0.08, S + 0.46, PAR - 0.14, PAR + 0.04)
  k.box(stone, E - 0.46, E + 0.08, S + 0.46, N + 0.08, PAR - 0.14, PAR + 0.04)
  k.box(brick, -7, 15, S, S + 0.4, PAR, 36.95, 'nsew'); k.box(stone, -7.08, 15.08, S - 0.08, S + 0.46, 36.93, 37.1)
  // The low gable over Liberty Street.
  {
    const a = CY - 4.8, b = CY + 4.8, x0 = E - 0.4, z0 = 36.88, z1 = 37.2
    const ridge = (y0: number, za: number, y1: number, zb: number, part: Part, x: number, X: number, low: number) => {
      k.quad(part, [X, y0, low], [X, y1, low], [X, y1, zb], [X, y0, za]); k.quad(part, [x, y1, low], [x, y0, low], [x, y0, za], [x, y1, zb])
      k.quad(part, [x, y0, za], [X, y0, za], [X, y1, zb], [x, y1, zb])
    }
    for (const [y0, za, y1, zb] of [[a, z0, CY, z1], [CY, z1, b, z0]]) {
      ridge(y0, za, y1, zb, brick, x0, E, PAR)
      const X = E + 0.08, x = x0 - 0.06, t = 0.16
      k.quad(stone, [X, y0, za - 0.02], [X, y1, zb - 0.02], [X, y1, zb + t], [X, y0, za + t])
      k.quad(stone, [x, y1, zb - 0.02], [x, y0, za - 0.02], [x, y0, za + t], [x, y1, zb + t])
      k.quad(stone, [x, y0, za + t], [X, y0, za + t], [X, y1, zb + t], [x, y1, zb + t])
      k.quad(stone, [x, y1, zb - 0.02], [X, y1, zb - 0.02], [X, y0, za - 0.02], [x, y0, za - 0.02])
    }
    k.box(stone, x0 - 0.06, E + 0.08, a - 0.04, a + 0.14, PAR, z0 + 0.16, 'nsewt'); k.box(stone, x0 - 0.06, E + 0.08, b - 0.14, b + 0.04, PAR, z0 + 0.16, 'nsewt')
  }

  // The terracotta courses turn a metre round the back corners and stop.
  const course = (prof: [number, number][], ret = 1.05) => {
    k.run(stone, 's', S, W, E, prof, 1, 1); k.run(stone, 'e', E, S, N, prof, 1, 1)
    k.run(stone, 'w', W, S, S + ret, prof, 1, 0); k.run(stone, 'n', N, E - ret, E, prof, 0, 1)
  }
  k.panel(stone, 'w', W, S, S + 1.05, BELT, LIP, 0.03); k.panel(stone, 'n', N, E - 1.05, E, BELT, LIP, 0.03)
  course([[0, BELT - 0.05], [0.12, BELT + 0.02], [0.18, BELT + 0.2], [0.3, BELT + 0.3], [0.3, BELT + 0.45], [0, BELT + 0.5]])
  course([[0, 33.98], [0.1, 34.02], [0.12, 34.35], [0.3, 34.55], [1, 34.72], [1, 34.92], [1.12, 34.98], [1.12, LIP], [0, LIP + 0.12]], 1.6)
  for (const [f, at, a, b] of [['s', S, W, E], ['e', E, S, N]] as [Face, number, number, number][]) {
    // Brackets under the cornice, half as many and twice as wide in the low model.
    const n = Math.round((b - a) / (detail ? 1.12 : 2.24)), w = detail ? 0.24 : 0.5
    for (let i = 0; i < n; i++) { const u = a + ((b - a) * (i + 0.5)) / n; k.slab(stone, f, at, u - w, u + w, 34.36, 34.72, 0.1, 0.9) }
  }

  // Brick piers standing a little proud of the window bays.
  const eastBays: [number, number][] = [[CY - 3.36, 2.5], [CY, 1.2], [CY + 3.36, 2.5]]
  const south: [number, number][] = southBays.map((x) => [x, 2.3])
  const piers = (f: Face, at: number, a: number, b: number, bays: [number, number][]) => {
    let u = a
    for (const [c, w] of [...bays, [b + 0.3, 0] as [number, number]]) {
      const v = Math.min(b, c - w / 2 - 0.3)
      k.slab(brick, f, at, u, v, BASE + 0.3, BELT - 0.35, 0, 0.12)
      u = c + w / 2 + 0.3
    }
    k.slab(brick, f, at, a, b, BELT - 0.4, BELT, 0, 0.12)
  }
  piers('s', S, W, E, south); piers('e', E, S, N, eastBays)
  for (const [f, at, bays] of [['s', S, south], ['e', E, eastBays]] as [Face, number, [number, number][]][]) for (const [u, w] of bays) {
    if (!detail) { for (let i = 0; i < 6; i += 2) pane(f, at, u, w, rows[i + 1][1], rows[i][0]); continue }
    rows.forEach(([h, s], i) => {
      pane(f, at, u, w, s, h)
      // One raised brick panel in the spandrel, for the patterned brickwork.
      if (i < 5) k.slab(brick, f, at, u - w / 2 + 0.05, u + w / 2 - 0.05, rows[i + 1][0] + 0.3, s - 0.42, 0, 0.07)
    })
  }
  // The terracotta storey: paired windows between panels.
  const crown = (f: Face, at: number, us: number[], panels: [number, number][]) => {
    for (const u of us) pane(f, at, u, 1.05, 31.92, 33.65, 0.04)
    if (detail) for (const [a, b] of panels) k.slab(stone, f, at, a, b, 32.05, 33.55, 0, 0.07)
  }
  crown('e', E, [-4.05, -2.6, 0, 2.6, 4.05].map((d) => CY + d), [[-5.6, -4.85], [-1.8, -0.85], [0.85, 1.8], [4.85, 5.6]].map(([a, b]) => [CY + a, CY + b]))
  crown('s', S, southBays.flatMap((x) => [x - 0.7, x + 0.7]), [...southBays.slice(1).map((x, i) => [southBays[i] + 1.45, x - 1.45] as [number, number]), [W + 0.35, southBays[0] - 1.45], [southBays[7] + 1.45, E - 0.35]])

  // The west wall: one column of windows and three vents; the back: single windows.
  const single = [[34, 31.95], ...rows]
  for (const [h, s] of single) pane('w', W, -9.3, 1.05, s, h)
  if (detail) for (const y of [-7.3, -9.85, -12.4]) k.panel(awning, 'w', W, y - 0.25, y + 0.25, 35, 35.4, 0.04)
  for (const x of [16.7, 12.7, 5.65, -1.35, -8.9]) for (const [h, s] of single) if (s > 11.6) pane('n', N, x, 1.05, s, h)

  // The penthouse, flush with the back wall.
  k.box(awning, -7.25, 4.25, -11.4, N, DECK, 38.9, 'sew'); k.box(roof, -7.25, 4.25, -11.4, N, 38.9, 38.9, 't'); k.panel(brick, 'n', N, -7.25, 4.25, PAR, 39)
  k.box(brick, -7.25, 4.25, N - 0.35, N, 38.9, 39, 'sew'); k.box(stone, -7.35, 4.35, N - 0.45, N + 0.08, 39, 39.15)
  k.box(stone, -7.35, 4.35, -11.5, -11.1, 38.75, 39.05); k.box(stone, 3.95, 4.35, -11.1, N - 0.45, 38.75, 39.05); k.box(stone, -7.35, -6.95, -11.1, N - 0.45, 38.75, 39.05)
  if (detail) for (const x of [-7.15, -4.3, -1.5, 1.3, 4.15]) k.slab(stone, 's', -11.4, x - 0.1, x + 0.1, DECK, 38.75, 0, 0.08)

  // ---- the terracotta base -----------------------------------------------------
  const cornice: [number, number][] = [[0, 10.95], [0.12, 11], [0.3, 11.15], [0.42, 11.2], [0.42, 11.38], [0, 11.45]]
  k.run(stone, 's', S, W, E, cornice, 0, 1); k.run(stone, 'e', E, S, N, cornice, 1, 0)
  const string: [number, number][] = [[0, 10.18], [0.24, 10.2], [0.24, 10.45], [0, 10.5]]
  k.run(stone, 's', S, W, E, string, 0, 1); k.run(stone, 'e', E, S, N, string, 1, 0)
  const pilaster = (f: Face, at: number, a: number, b: number) => {
    k.slab(stone, f, at, a, b, B, 10.2, 0, 0.18)
    if (detail) { k.slab(stone, f, at, a - 0.06, b + 0.06, 9.7, 10.2, 0, 0.26); k.slab(stone, f, at, a - 0.05, b + 0.05, B, 5.35, 0, 0.25) }
  }
  /** One bay of the base: mezzanine lights, awning, shop window or door. */
  const shop = (f: Face, at: number, u: number, w: number, ground: number, door = false) => {
    const lights = w > 2.2 ? [[-0.5, -0.33], [-0.21, 0.21], [0.33, 0.5]] : [[-0.27, 0.27]]
    if (!detail) k.panel(window, f, at, u + lights[0][0] * w, u + lights[lights.length - 1][1] * w, 8.6, 10, 0.04)
    else for (const [a, b] of lights) {
      k.panel(window, f, at, u + a * w, u + b * w, 8.6, 9.62, 0.04)
      if (w > 2.2) k.panel(window, f, at, u + a * w, u + b * w, 9.75, 10.05, 0.04)
    }
    const g = w / 2 + 0.12
    k.panel(window, f, at, u - g, u + g, door ? ground + 0.05 : ground + 0.65, 7.75, 0.05)
    if (door && detail) { k.slab(awning, f, at, u - 0.75, u - 0.62, ground, 7.75, 0, 0.12); k.slab(awning, f, at, u + 0.62, u + 0.75, ground, 7.75, 0, 0.12); k.slab(awning, f, at, u - 0.75, u + 0.75, 7.0, 7.14, 0, 0.12) }
    hood(f, at, u - g - 0.1, u + g + 0.1, 8.45, 7.65, 1.1)
  }
  /** A closed awning: its rounded top, valance, ends and underside. */
  const hood = (f: Face, at: number, a: number, b: number, z1: number, z0: number, d: number) => {
    const n = detail ? 4 : 2
    const arc = Array.from({ length: n + 1 }, (_, i): [number, number] => { const t = (i / n) * (Math.PI / 2); return [d * Math.cos(t), z0 + 0.12 + (z1 - z0 - 0.12) * Math.sin(t)] })
    k.run(awning, f, at, a, b, [[0, z0], [d, z0], ...arc])
  }
  // The shorter middle bay on Liberty Street is a door.
  for (const [a, b] of [[S, S + 0.75], [CY - 1.75, CY - 1], [CY + 1, CY + 1.75], [N - 0.8, N]]) pilaster('e', E, a, b)
  shop('e', E, CY - 3.3, 2.75, 4.85); shop('e', E, CY, 1.6, 4.85, true); shop('e', E, CY + 3.3, 2.75, 4.8)
  const edges = [W, ...southBays.slice(1).map((x, i) => (x + southBays[i]) / 2), E]
  edges.forEach((x, i) => pilaster('s', S, i ? (i < 8 ? x - 0.35 : E - 0.75) : W, i ? (i < 8 ? x + 0.35 : E) : W + 0.75))
  // Fourth Street falls half a metre to the west.
  southBays.forEach((x, i) => shop('s', S, x, i === 0 || i === 7 ? 2.6 : 2.5, 4.4 + (0.45 * (x - W)) / (E - W), i === 1 || i === 6))

  // ---- the north block on Liberty Street -------------------------------------------
  const F = 14.9
  k.panel(trim, 'e', E, N, LN, B, F); k.box(trim, E - 0.5, E, N, LN, F, F, 't'); k.panel(trim, 'w', E - 0.5, N, LN, 11.4, F)
  k.panel(trim, 'n', LN, LI, E, B, 11.8); k.panel(trim, 'n', LN, E - 0.5, E, 11.8, F)
  k.box(trim, LI, E - 0.5, LN - 0.35, LN, 11.8, 11.8, 't'); k.panel(trim, 's', LN - 0.35, LI, E - 0.5, 11.4, 11.8)
  k.box(roof, LI, E - 0.5, N, LN - 0.35, 11.4, 11.4, 't')
  k.box(trim, -10.2, -7.2, 6.3, 11, 11.4, 13.7, 'nsewt')
  k.run(trim, 'e', E, N, LN, [[0, 13.3], [0.18, 13.4], [0.45, 13.7], [0.45, 13.85], [0, 13.95]], 0, 0)
  k.run(trim, 'e', E, N, LN, [[0, 9.15], [0.25, 9.25], [0.4, 9.45], [0.4, 9.6], [0, 9.65]], 0, 0)
  // Six blank panels between flat strips, and smaller ones over them.
  k.slab(trim, 'e', E, N, LN, 12.25, 12.55, 0, 0.14)
  for (let i = 0; i <= 6; i++) {
    const y = N + 0.45 + ((LN - N - 0.9) * i) / 6, w = i % 6 ? 0.28 : 0.45
    k.slab(trim, 'e', E, y - w, y + w, 9.6, 12.25, 0, 0.14)
    if (detail) { k.slab(trim, 'e', E, Math.max(N, y - w - 0.1), Math.min(LN, y + w + 0.1), 12.55, 13.35, 0, 0.1); k.slab(trim, 'e', E, y - w, y + w, 13.95, 14.7, 0, 0.08) }
  }
  k.slab(trim, 'e', E, N, LN, 14.7, F, 0, 0.1)
  k.run(awning, 'e', E, N + 0.9, LN - 0.5, [[0, 7.95], [1.15, 7.95], [1.15, 8.2], [0, 9.1]])
  for (const [y, w] of [[-1.6, 2.6], [1.5, 1.5], [5.4, 3.6], [9.2, 1.3], [12.9, 3.6]]) {
    k.panel(window, 'e', E, y - w / 2, y + w / 2, w < 2 ? 4.75 : 5.2, 7.9, 0.04)
    if (detail) { k.slab(trim, 'e', E, y - w / 2, y + w / 2, 6.95, 7.07, 0, 0.1); if (w > 2) k.slab(trim, 'e', E, y - 0.06, y + 0.06, 5.2, 7.9, 0, 0.1) }
  }

  // ---- the west block on Fourth Street ------------------------------------------------
  k.panel(trim, 's', S, LW, W, B, 14.5); k.panel(trim, 'w', LW, S, LN, B, 14.25); k.panel(trim, 'n', LN, LW, LI, B, 14.25)
  k.box(trim, LW, LW, S, S + 0.4, 14.25, 14.5, 'w'); k.box(trim, W, W, S, S + 0.4, 13.75, 14.5, 'e')
  k.panel(trim, 'e', LI, N, LN, 11.4, 14.25)
  k.box(roof, LW + 0.35, W, S + 0.4, N, 13.75, 13.75, 't'); k.box(roof, LW + 0.35, LI - 0.35, N, LN - 0.35, 13.75, 13.75, 't')
  k.box(trim, LW, W, S, S + 0.4, 13.75, 14.5, 'nt'); k.box(trim, LW, LW + 0.35, S + 0.4, LN, 13.75, 14.25, 'et')
  k.box(trim, LW + 0.35, LI, LN - 0.35, LN, 13.75, 14.25, 'st'); k.box(trim, LI - 0.35, LI, N, LN - 0.35, 13.75, 14.25, 'wt'); k.box(trim, W, LI, N, N, 13.75, 14.25, 's')
  k.run(trim, 's', S, LW, W, [[0, 13.3], [0.3, 13.55], [0.3, 13.75], [0, 13.85]])
  for (const x of [-17.5, -13.6]) pane('s', S, x, 1.7, 9.8, 11.8)
  k.panel(window, 's', S, LW + 0.6, W - 0.6, 4.95, 7.5, 0.04)
  if (detail) for (const x of [-17, -14.1]) k.slab(trim, 's', S, x - 0.12, x + 0.12, B, 7.5, 0, 0.1)
  hood('s', S, LW + 0.4, W - 0.4, 8.45, 7.65, 1.1)

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: brick, material: BRICK }, { part: stone, material: TERRACOTTA }, { part: trim, material: RENDER },
    { part: window, material: PALETTE.window }, { part: roof, material: ROOF }, { part: awning, material: AWNING },
  ]
  return writeGlb(ID, parts, { source: `generators/${ID}.ts` })
}

if (import.meta.main) {
  const dir = join(import.meta.dir, '..', 'models')
  writeFileSync(join(dir, `${ID}.glb`), build(false))
  writeFileSync(join(dir, `${ID}.detail.glb`), build(true))
}
