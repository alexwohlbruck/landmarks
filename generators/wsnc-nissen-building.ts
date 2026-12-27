/**
 * Nissen Building, 310 West Fourth Street, Winston-Salem, NC (1926-27,
 * William L. Stoddart): eighteen storeys of buff brick between a pale
 * stone base and a limestone crown. Two parallel towers stand on one base
 * with a deep court between them, open to Fourth Street, and join at the back.
 * Now apartments.
 *
 * Frame: x along Fourth Street (east), y toward it (north), metres, turned to
 * bearing 352.2, the long axis of the OSM outline. y = 0 (up) is 284.18 m
 * NAVD88, the map's lowest ground under the footprint (a loading yard at the
 * south-west); the Fourth Street pavement is 3.1 m above it, so the shopfronts
 * start there. In the code heights are metres above the lidar's lowest ground
 * (283.58 m) and `B` is taken off on the way out.
 *
 * Sources
 * - OpenStreetMap way/334612949, ODbL: the 38.1 x 30.8 m outline.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 0.5 m
 *   grid. Measured: the court x +-4.6, y from -3.4, its deck at 12.8; the main
 *   cornice at 57.9 and the balustrade at 59.2; the set-back top storeys x
 *   5.4..18.2, their parapets at 69.7 and cut corners; roof decks 68.0 (east)
 *   and 69.6 (west); the south-west block at 75.4; the hipped roof's eaves
 *   75, top 77.1; the chimney 78.9; the rooftop plant.
 * - National Register nomination (1983), https://files.nc.gov/ncdcr/nr/FY0784.pdf:
 *   the materials, the two towers and their windows in 2-1-2, the modillioned
 *   cornice, balustrades and urns, the plain south front, the 1960s ground
 *   floor (since rebuilt again).
 * - NC OneMap orthophotos 2016-2027, "NC OneMap terms: free and unrestricted
 *   use", https://services.nconemap.gov/secure/rest/services/Imagery: roof
 *   colours, the pool and terrace on the west tower, the hipped roof's plan.
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/), all
 *   Cbaile19, CC0:
 *   File:Nissen_Building,_Winston-Salem,_2025-02-28-4.jpg (whole, north-east)
 *   File:Nissen_Building,_Winston-Salem,_2025-02-28-AM.jpg (crown, north-east)
 *   File:Nissen_Building,_Winston-Salem,_2025-02-28-AM-1.jpg (north-east, far)
 *   File:Nissen_Building,_Winston-Salem,_2025-02-28-3.jpg (top, south-west)
 *   File:Nissen_Building,_Winston-Salem,_2025-03-02.jpg (back, south-east)
 *   File:Nissen_Building,_Winston-Salem,_2025-03-02-1.jpg (back, south)
 *   File:Nissen_Building,_Winston-Salem,_2025-03-01.jpg (base, Fourth Street)
 *   File:Entrance_to_the_Nissen_Building,_Winston-Salem,_2025-03-01.jpg
 * - Photos on Flickr:
 *   https://www.flickr.com/photos/warrenlemay/49031225077/ (west side) and
 *   https://www.flickr.com/photos/warrenlemay/49031226092/ (court and
 *   balustrade), Warren LeMay, CC0
 *   https://www.flickr.com/photos/pasa/30935792923/ (night, from Fourth
 *   Street), Paul Sableman, CC BY 2.0: the floodlit top storeys, the four
 *   window bays at the back of the court.
 *
 * Measured from the photos, through camera positions solved from the lidar's
 * corners: the window columns of every front, and the storeys (3.43 m apart).
 * Published heights disagree (246 ft and 283 ft); the lidar gives 66 m from
 * Fourth Street to the towers' parapets and 74 m to the hipped roof.
 *
 * Estimated: the fourth window column on the court's sides (hidden in every
 * photo), ornament depths, the flagpoles (13 m, from one photo), the shopfront
 * widths behind the street trees.
 *
 * Doubts: the lower west wall is hidden by the neighbour and drawn plain brick.
 * Left out: the wall lanterns, the copper colour of the thin eaves, signs and
 * the inscription over the door, too small for the six materials.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Kit, type Face } from './wsnc-stevens-center'

const ID = 'wsnc-nissen-building'
const BRICK = finish('buff-brick', 0xc9b89d)
const LIMESTONE = finish('stone', 0xe8dfcd)
const WHITE = finish('trim', 0xfaf3e6)
const B = 0.6

// The plan, metres.
const W = -19, E = 18.9, S = -16.9, N = 14.6, C = 4.6, BACK = -3.4
// The hipped block at the back of the court.
const HX = 7, HY0 = S, HY1 = -4.6, EAVE = 74.7, HIP = 77.1
// Levels.
const STREET = 3.3, SHOP = 9.3, DECK = 12.8, BELT1 = 15.5, BELT2 = 49.1, CORNICE = 57.9, RAIL = 59.2, STRING = 61.3, TOP = 69.7
const FLOOR = 3.43
const brickRows = Array.from({ length: 10 }, (_, i) => 47.7 - i * FLOOR)
const crownRows = [54.6, 51.2], topRows = [66.4, 63]

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), trim = new Part(), window = new Part(), roof = new Part(), glass = new Part()
  const k = new Kit(B)

  // ---- walls, one front at a time ------------------------------------------
  // Pale floors to the third storey, brick shaft, limestone crown.
  const zones = (face: Face, at: number, u0: number, u1: number, from: number) => {
    if (from < SHOP) k.panel(stone, face, at, u0, u1, from, SHOP)
    k.panel(trim, face, at, u0, u1, Math.max(from, SHOP), BELT1)
    k.panel(brick, face, at, u0, u1, BELT1, BELT2)
    k.panel(stone, face, at, u0, u1, BELT2, CORNICE)
  }
  zones('e', E, S, N, B); zones('n', N, C, E, B); zones('n', N, W, -C, B)
  k.panel(stone, 'n', N, -C, C, B, SHOP); k.panel(trim, 'n', N, -C, C, SHOP, DECK)
  zones('w', C, BACK, N, DECK); zones('e', -C, BACK, N, DECK); zones('n', BACK, -C, C, DECK)
  k.panel(brick, 'w', W, BACK, N, B, BELT2); k.panel(stone, 'w', W, BACK, N, BELT2, CORNICE)
  k.panel(brick, 'w', W, S, BACK, B, 69.6)
  k.panel(brick, 's', S, W, E, B, CORNICE)
  k.box(roof, -C, C, BACK, N, DECK, DECK, 't')
  k.box(roof, W, -C, S, N, CORNICE, CORNICE, 't'); k.box(roof, C, E, S, N, CORNICE, CORNICE, 't'); k.box(roof, -C, C, HY1, BACK, CORNICE, CORNICE, 't')
  // The limestone turns the south-east corner.
  k.slab(stone, 's', S, 17.1, E, BELT2, CORNICE, 0, 0.06)
  k.slab(trim, 's', S, 17.1, E, SHOP, BELT1, 0, 0.06); k.slab(stone, 's', S, 17.1, E, B, SHOP, 0, 0.06)

  // Every cornice and belt runs round the same fronts, mitred at the corners.
  const round = (part: Part, prof: [number, number][], base = false, west = 0) => {
    if (base) { k.run(part, 'e', E, S, N, prof, 0, 1); k.run(part, 'n', N, W, E, prof, 0, 1); return }
    k.run(part, 'e', E, S, N, prof, 0, 1); k.run(part, 'n', N, C, E, prof, 1, 1); k.run(part, 'w', C, BACK, N, prof, -1, 1)
    k.run(part, 'n', BACK, -C, C, prof, -1, -1); k.run(part, 'e', -C, BACK, N, prof, -1, 1); k.run(part, 'n', N, W, -C, prof, west, 1)
  }
  const crownRound = (part: Part, prof: [number, number][]) => { round(part, prof, false, 1); k.run(part, 'w', W, BACK, N, prof, 0, 1) }
  crownRound(stone, [[0, 56.3], [0.25, 56.5], [0.25, 56.9], [0.8, 57.3], [0.95, 57.9], [0, 57.9]])
  crownRound(stone, [[0, BELT2 - 0.35], [0.22, BELT2 - 0.2], [0.22, BELT2 + 0.15], [0, BELT2 + 0.25]])
  round(trim, [[0, BELT1 - 0.7], [0.12, BELT1 - 0.6], [0.12, BELT1 - 0.1], [0.3, BELT1], [0.3, BELT1 + 0.2], [0, BELT1 + 0.25]])
  round(trim, [[0, 12.1], [0.15, 12.2], [0.4, 12.6], [0.4, DECK + 0.05], [0, DECK + 0.1]], true)
  round(stone, [[0, SHOP - 0.25], [0.2, SHOP - 0.15], [0.2, SHOP + 0.1], [0, SHOP + 0.15]], true)

  // The balustrade on the main cornice, and the one across the court.
  const spans: [Face, number, number, number, number, number][] = [
    ['e', E, S, N, 0, 1], ['n', N, C, E, 1, 1], ['w', C, BACK, N, -1, 1], ['n', BACK, -C, C, -1, -1], ['e', -C, BACK, N, -1, 1], ['n', N, W, -C, 1, 1], ['w', W, BACK, N, 0, 1],
  ]
  const balustrade = (part: Part, face: Face, at: number, u0: number, u1: number, m0: number, m1: number, z: number, h: number, d0: number, d1: number) => {
    const bar = (a: number, b: number, x = 0) => k.run(part, face, at, u0, u1, [[d0 - x, a], [d1 + x, a], [d1 + x, b], [d0 - x, b], [d0 - x, a]], m0, m1)
    if (!detail) { bar(z, z + h); return }
    bar(z, z + 0.22); bar(z + h - 0.24, z + h, 0.05)
    const a = u0 - m0 * d0, b = u1 + m1 * d0, n = Math.max(1, Math.round((b - a) / 3.1)), c = (d0 + d1) / 2
    for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n, w = 0.36; k.slab(part, face, at, Math.max(a - 0.1, u - w), Math.min(b + 0.1, u + w), z + 0.2, z + h - 0.2, d0, d1, 'k') }
    for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) {
      const u = a + ((b - a) * i) / n + 0.36 + ((b - a) / n - 0.72) * ((j + 0.5) / 5)
      k.post(part, face, at, u, c, 0.13, z + 0.22, z + h - 0.24)
    }
  }
  for (const [f, at, u0, u1, m0, m1] of spans) balustrade(stone, f, at, u0, u1, m0, m1, CORNICE, RAIL - CORNICE, 0.2, 0.55)
  balustrade(trim, 'n', N, -C, C, 0, 0, DECK, 1.4, -0.1, 0.22)
  if (detail) for (const [f, at, u0, u1] of spans) {
    // Modillions under the cornice.
    const n = Math.round((u1 - u0) / 0.95)
    for (let i = 0; i < n; i++) { const u = u0 + ((u1 - u0) * (i + 0.5)) / n; k.slab(stone, f, at, u - 0.2, u + 0.2, 56.75, 57.2, 0.2, 0.72) }
  }

  // ---- the set-back top storeys ---------------------------------------------
  const top = (s: number, deck: number, y0: number) => {
    // s = 1 the east tower, -1 the west; the inner side faces the court.
    const [x0, x1] = s > 0 ? [5.4, 18.2] : [-18.2, -5.4], n = 13.6, c = 1.8, r = 0.45
    const ring = (i: number): [number, number][] => [[x0 + i, y0], [x1 - i, y0], [x1 - i, n - c - i * 0.42], [x1 - c - i * 0.42, n - i], [x0 + c + i * 0.42, n - i], [x0 + i, n - c - i * 0.42]]
    const at = (p: [number, number][], z: number): V3[] => p.map(([x, y]) => [x, y, z])
    const o = ring(0), i = ring(r)
    // The storey behind the balustrade is square; above it the corners are cut.
    k.box(stone, x0, x1, y0, n, CORNICE, STRING, 'newt')
    k.loft(stone, [at(o, STRING), at(o, TOP)], [0])
    const lip = (z0: number, z1: number, d: number) => {
      const w = ring(-d), v = ring(-d * 0.4)
      k.loft(stone, [at(o, z0 - 0.25), at(v, z0), at(w, z0 + 0.15), at(w, z1), at(o, z1 + 0.08)], [0])
      if (s > 0) k.cap(stone, [[x1, y0, z0 - 0.25], [x1 + d * 0.4, y0, z0], [x1 + d, y0, z0 + 0.15], [x1 + d, y0, z1], [x1, y0, z1 + 0.08]])
    }
    lip(68.3, 68.75, 0.45)
    k.loft(stone, [at(i, deck).reverse(), at(i, TOP).reverse()], [4])
    for (let e = 1; e < 6; e++) { const f = (e + 1) % 6; k.quad(stone, [...o[e], TOP] as V3, [...o[f], TOP] as V3, [...i[f], TOP] as V3, [...i[e], TOP] as V3) }
    k.cap(roof, at(i, deck))
    k.run(stone, s > 0 ? 'e' : 'w', s > 0 ? x1 : x0, y0, n, [[0, STRING - 0.3], [0.2, STRING - 0.2], [0.2, STRING + 0.02], [0, STRING + 0.05]], 0, 1)
    k.run(stone, 'n', n, x0, x1, [[0, STRING - 0.3], [0.2, STRING - 0.2], [0.2, STRING + 0.02], [0, STRING + 0.05]], 1, 1)
    k.run(stone, s > 0 ? 'w' : 'e', s > 0 ? x0 : x1, y0, n, [[0, STRING - 0.3], [0.2, STRING - 0.2], [0.2, STRING + 0.02], [0, STRING + 0.05]], 0, 1)
    // The raised centre of the parapet with its cartouche, and the urns.
    const m = (x0 + x1) / 2
    k.box(stone, m - 2.2, m + 2.2, n - 0.45, n + 0.04, TOP - 0.1, TOP + 0.3); k.box(stone, m - 0.45, m + 0.45, n - 0.3, n + 0.4, TOP - 0.6, TOP + 0.95)
    for (const x of [x0 + 0.75, x1 - 0.75]) {
      k.box(stone, x - 0.45, x + 0.45, n - 1.2, n - 0.3, STRING, STRING + 0.35)
      k.lathe(stone, x, n - 0.75, detail ? [[0.3, 0.35], [0.22, 0.6], [0.62, 1.15], [0.68, 1.8], [0.42, 2.15], [0.5, 2.3], [0.18, 2.6], [0, 2.75]].map(([a, z]) => [a, STRING + z]) : [[0.3, 0.35], [0.66, 1.2], [0.66, 1.9], [0, 2.7]].map(([a, z]) => [a, STRING + z]), detail ? 10 : 6)
    }
    if (detail) k.lathe(roof, m + s * 0.5, 11, [[0.11, deck], [0.07, 82.4], [0.18, 82.5], [0.18, 82.75], [0, 82.85]], 6)
    // Three bays between flat piers on Fourth Street, with iron balconettes.
    for (const u of [-2.6, 0, 2.6]) bay('n', n, m + u, 1.3, topRows, 2.1)
    for (const u of [-3.9, -1.3, 1.3, 3.9]) k.slab(stone, 'n', n, m + u - 0.32, m + u + 0.32, STRING, 68.05, 0, 0.12)
    small('n', n, [m - 2.6, m, m + 2.6], 1.3)
    if (detail) for (const u of [-2.6, 0, 2.6]) k.slab(roof, 'n', n, m + u - 0.85, m + u + 0.85, 61.5, 62.25, 0.14, 0.5)
  }

  // ---- windows ---------------------------------------------------------------
  /** One column of windows: a pane per storey, or one panel per pair of storeys in the low model. */
  const bay = (face: Face, at: number, u: number, w: number, rows: number[], h = 1.9, d = 0) => {
    if (!detail) {
      for (let i = 0; i < rows.length; i += 2) {
        const a = rows[i], b = rows[Math.min(i + 1, rows.length - 1)]
        k.panel(window, face, at, u - w / 2, u + w / 2, b - h / 2, a + h / 2, d + 0.04)
      }
      return
    }
    for (const z of rows) {
      k.panel(trim, face, at, u - w / 2 - 0.13, u + w / 2 + 0.13, z - h / 2 - 0.1, z + h / 2 + 0.13, d + 0.03)
      k.panel(window, face, at, u - w / 2, u + w / 2, z - h / 2, z + h / 2, d + 0.055)
      k.slab(trim, face, at, u - w / 2 - 0.2, u + w / 2 + 0.2, z - h / 2 - 0.25, z - h / 2 - 0.08, 0, d + 0.15, 'b')
    }
  }
  /** The low windows behind the balustrade. */
  const small = (face: Face, at: number, us: number[], w: number) => {
    if (detail) for (const u of us) bay(face, at, u, w, [59.65], 1.6)
  }
  /** The crown: evenly spaced windows between pilasters. */
  const crown = (face: Face, at: number, us: number[], a: number, b: number) => {
    for (const u of us) bay(face, at, u, 1.35, crownRows)
    const edges = [a, ...us.slice(1).map((u, i) => (u + us[i]) / 2), b]
    edges.slice(1, -1).forEach((u) => {
      k.slab(stone, face, at, u - 0.42, u + 0.42, 49.55, 56.2, 0, 0.24)
      if (detail) k.slab(stone, face, at, u - 0.52, u + 0.52, 55.9, 56.25, 0, 0.32)
    })
    if (detail) for (const u of us) k.slab(stone, face, at, u - 0.5, u + 0.5, 52.45, 53.3, 0, 0.06)
  }

  const eastPairs = [-14.7, -12.2, -8.6, -6.1, -2.45, 0.05, 3.7, 6.2, 9.9, 12.4]
  for (const y of eastPairs) { bay('e', E, y, 1.2, brickRows); bay('e', E, y, 1.2, [13.95], 1.9) }
  crown('e', E, eastPairs.map((_, i) => -14.65 + i * 3.04), S, N)
  for (const m of [11.75, -11.8]) {
    for (const u of [-4.9, -2.75, 0, 2.75, 4.9]) { bay('n', N, m + u, 1.2, brickRows); bay('n', N, m + u, 1.2, [13.95], 1.9) }
    crown('n', N, [-5, -2.5, 0, 2.5, 5].map((u) => m + u), m - 7.1, m + 7.1)
  }
  for (const [f, at] of [['w', C], ['e', -C]] as [Face, number][]) {
    const ys = [0.6, 4.4, 8.3, 11.9]
    for (const y of ys) { bay(f, at, y, 1.25, brickRows); bay(f, at, y, 1.25, [13.95]) }
    crown(f, at, [-1.3, 1.9, 5.1, 8.3, 11.7], BACK, N)
  }
  const back = [-3.6, -1.2, 1.2, 3.6]
  for (const x of back) { bay('n', BACK, x, 1.15, brickRows); bay('n', BACK, x, 1.15, [13.95]) }
  crown('n', BACK, back, -C, C)
  // West: pairs in the front part, single columns in the plain back part.
  for (const y of [13.6, 11.15, 7.7, 5.25, 1.45, -1.05]) bay('w', W, y, 1.2, brickRows)
  crown('w', W, [13.4, 10.4, 7.4, 4.4, 1.4, -1.6].reverse(), BACK, N)
  const rear = [...topRows, 59.6, ...crownRows, ...brickRows]
  for (const y of [-4.7, -7.8, -10.95, -14.65]) bay('w', W, y, 1.15, rear)
  // South: six columns toward the east, blank brick toward the west.
  for (const x of [3, 6.5, 10.4, 12.35, 15.9]) bay('s', S, x, 1.15, [...rear, 13.5, 10.1])
  bay('s', S, -0.7, 1.15, rear, 1.35)
  // The slits of the low attic storey behind the main cornice.
  if (detail) {
    for (const x of [-0.7, 3, 6.5, 10.4, 12.35]) bay('s', S, x, 1.15, [56.75], 0.55)
    for (const y of [-4.7, -7.8, -10.95, -14.65]) bay('w', W, y, 1.15, [56.75], 0.55)
  }
  // The upper storeys' sides.
  const eastTop = [-14.65, -12, -8.4, -5.9, -2.2, 0.3, 4, 6.55, 10.3], westTop = [9.45, 6, 3.5, 0, -2.7]
  for (const y of eastTop) bay('e', 18.2, y, 1.2, topRows)
  for (const y of westTop) bay('w', -18.2, y, 1.2, topRows)
  small('e', 18.2, eastTop, 1.2); small('w', -18.2, westTop, 1.2)
  for (const y of [8.6, 5.6, 2, -1]) { bay('w', 5.4, y, 1.2, topRows); bay('e', -5.4, y, 1.2, topRows) }

  // ---- upper volumes ----------------------------------------------------------
  top(1, 68, S); top(-1, 69.6, HY1)
  // The plain south front carried up behind the towers.
  k.panel(brick, 's', S, 5.4, 18.2, CORNICE, TOP); k.box(brick, 5.4, 17.75, S, S + 0.45, 68, TOP, 'nt'); k.box(stone, 17.75, 18.2, S, S + 0.45, 68, TOP, 't')
  k.slab(stone, 's', S, 17.1, 18.2, CORNICE, TOP, 0, 0.06)
  // The back of the court: limestone, up to the hipped roof.
  k.panel(stone, 'n', HY1, -HX, HX, CORNICE, EAVE); k.panel(brick, 's', HY0, -HX, 5.4, CORNICE, EAVE); k.panel(brick, 's', HY0, 5.4, HX, TOP, EAVE)
  k.panel(brick, 'e', HX, HY0, HY1, 68, EAVE); k.panel(brick, 'w', -HX, HY0, HY1, 68, EAVE)
  k.run(stone, 'n', HY1, -5.4, 5.4, [[0, 69], [0.3, 69.3], [0.3, 69.7], [0, 69.8]])
  for (const x of back) bay('n', HY1, x, 1.15, [72.4, ...topRows, 59.7])
  const eaves: V3[] = [[-HX, HY0 - 0.35, EAVE], [HX + 0.45, HY0 - 0.35, EAVE], [HX + 0.45, HY1 + 0.45, EAVE], [-HX, HY1 + 0.45, EAVE]]
  const up = (z: number) => eaves.map(([x, y]) => [x, y, z] as V3)
  const crest: V3[] = [[-HX + 2.6, HY0 + 3, HIP], [HX - 2.6, HY0 + 3, HIP], [HX - 2.6, HY1 - 2.8, HIP], [-HX + 2.6, HY1 - 2.8, HIP]]
  k.cap(trim, eaves, false); k.loft(trim, [eaves, up(EAVE + 0.4)]); k.loft(roof, [up(EAVE + 0.4), crest]); k.cap(roof, crest)
  // The machine-room block at the south-west, its front corner sloped back.
  const R0 = -8.1, R1 = -9.5
  k.panel(brick, 's', S, W, -HX, CORNICE, 75.4); k.panel(brick, 'w', W, S, R1, 69.6, 75.4); k.panel(brick, 'w', W, R1, R0, 69.6, 73.7)
  k.quad(brick, [W, R0, 73.7], [W, R1, 73.7], [W, R1, 75.4], [W, R1, 75.4])
  k.panel(brick, 'n', R0, W, -HX, 69.6, 73.7); k.quad(roof, [W, R1, 75.4], [-HX, R1, 75.4], [-HX, R0, 73.7], [W, R0, 73.7])
  k.box(roof, W + 0.4, -HX, S + 0.4, R1, 75, 75, 't')
  k.box(trim, W, -HX, S, S + 0.4, 75, 75.4, 'nt'); k.box(trim, W, W + 0.4, S + 0.4, R1, 75, 75.4, 'et'); k.box(brick, W + 0.4, -HX, R1, R1, 75, 75.4, 's')
  k.box(roof, W, -HX, R0, BACK, 69.6, 69.6, 't')
  k.panel(brick, 'n', BACK, W, -18.2, CORNICE, 69.6)
  // Its louvres, and the raised brick panels round them.
  const louvre = (f: Face, at: number, u: number, z: number, h: number, w = 1.1) => {
    k.panel(roof, f, at, u - w / 2, u + w / 2, z - h / 2, z + h / 2, 0.05)
    if (detail) k.slab(trim, f, at, u - w / 2 - 0.1, u + w / 2 + 0.1, z - h / 2 - 0.2, z - h / 2, 0, 0.12)
  }
  for (const x of [-12.2, -10.2]) louvre('s', S, x, 72.6, 2.1)
  louvre('s', S, -10.1, 65.9, 0.9); louvre('s', S, -0.7, 72.7, 1.9); louvre('s', S, -0.7, 69.4, 1.4); louvre('s', S, 3, 69.4, 1.4)
  bay('s', S, 3, 1.15, [72.7]); louvre('w', W, -11.5, 72.6, 2.2); louvre('w', W, -15.2, 72.4, 2.2); bay('w', W, -11.5, 1.1, [68.9])
  if (detail) for (const [a, b, z] of [[-17.8, -16, 67.6], [-14.3, -7.9, 67.4], [-5.8, 5.2, 67.9]]) {
    for (const u of [a, b]) k.slab(brick, 's', S, u - 0.14, u + 0.14, z, 74.2, 0, 0.08)
    k.slab(brick, 's', S, a, b, z - 0.28, z, 0, 0.08)
  }
  // The chimney.
  k.box(brick, -7.1, -4.3, -17, -13.9, 74.5, 78.2, 'nsewb'); k.box(trim, -7.2, -4.2, -17.1, -13.8, 78.2, 78.9)

  // Rooftop: the cooling tower and plant on the east, the pool on the west.
  k.box(roof, 8.7, 14, -14.9, -9.8, 68, 72.2, 'nsewt'); k.box(trim, 9.6, 14.6, -6, -3.6, 68, 71, 'nsewt'); k.box(trim, 11.4, 14.2, 5.2, 7, 68, 69.3, 'nsewt')
  k.box(trim, -13.8, -9.8, -0.6, 6.4, 69.6, 69.78, 'nsewt'); k.box(glass, -13.3, -10.3, -0.1, 5.9, 69.8, 69.8, 't')
  if (detail) {
    // Glass-and-steel rail round the pool terrace, seats, cooling fans.
    for (const [f, at, a, b] of [['w', -17.7, BACK, 11.6], ['e', -5.9, BACK, 11.6], ['n', 13, -16, -7.6]] as [Face, number, number, number][]) {
      k.slab(trim, f, at, a, b, 70.75, 70.83, 0, 0.07, 'kb')
      const n = Math.round((b - a) / 1.6)
      for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; k.slab(trim, f, at, u - 0.04, u + 0.04, 69.6, 70.75, 0, 0.07, 'k') }
    }
    for (let i = 0; i < 6; i++) for (const x of [-16.3, -8.3]) k.box(trim, x - 0.8, x + 0.8, -0.8 + i * 1.5, i * 1.5 - 0.15, 69.6, 70, 'nsewt')
    for (const y of [-13.5, -11.2]) k.lathe(trim, 11.35, y, [[0.95, 72.2], [0.95, 72.6], [0, 72.6]], 10)
  }

  // ---- the street storeys --------------------------------------------------------
  // Second floor: windows in twos and threes.
  const group = (face: Face, at: number, u: number, n: number) => {
    const w = n === 3 ? 3.9 : 3
    if (!detail) { k.panel(window, face, at, u - w / 2, u + w / 2, 9.85, 11.75, 0.04); return }
    const cells = n === 3 ? [[-1.95, -0.98], [-0.72, 0.72], [0.98, 1.95]] : [[-1.5, -0.12], [0.12, 1.5]]
    for (const [a, b] of cells) k.panel(window, face, at, u + a, u + b, 9.85, 11.75, 0.04)
    k.slab(trim, face, at, u - w / 2 - 0.25, u + w / 2 + 0.25, 9.6, 9.82, 0, 0.2, 'b')
  }
  for (const [y, n] of [[-13.45, 3], [-7.35, 3], [-1.2, 3], [4.95, 3], [11.1, 2]]) group('e', E, y, n)
  for (const m of [11.75, -11.8]) { group('n', N, m - 4.6, 3); group('n', N, m, 2); group('n', N, m + 4.6, 3) }
  group('n', N, -2.3, 3); group('n', N, 2.3, 3)
  // Shopfronts: broad glass between stone piers, each under a flat hood.
  const shop = (face: Face, at: number, u: number, w: number, ground: number) => {
    k.panel(window, face, at, u - w / 2, u + w / 2, ground + 0.75, 7.7, 0.04)
    k.run(stone, face, at, u - w / 2 - 0.25, u + w / 2 + 0.25, [[0, 7.8], [0.12, 7.85], [0.38, 8.2], [0.38, 8.35], [0, 8.4]])
    if (!detail) return
    k.slab(roof, face, at, u - w / 2, u + w / 2, 6.55, 6.75, 0, 0.12)
    for (const t of [-0.5, -0.17, 0.17, 0.5]) k.slab(roof, face, at, u + t * w - 0.07, u + t * w + 0.07, ground + 0.75, 7.7, 0, 0.12)
  }
  for (const y of [-14.1, -10.2, -6.3, -2.4, 1.5, 5.4, 10.4]) shop('e', E, y, y > 9 ? 4 : 2.9, 3)
  for (const x of [16, 7.5, 2.3, -2.3, -7.5, -16.2]) shop('n', N, x, Math.abs(x) < 3 ? 3.5 : 3.8, STREET + 0.2)
  // The main door, framed in carved stone, in the west tower; a plain one in the east.
  const door = (m: number, grand: boolean) => {
    const w = grand ? 1.55 : 0.95, g = STREET + 0.25, h = grand ? 7.6 : 7.1
    k.panel(window, 'n', N, m - w, m + w, g, h, 0.05)
    k.slab(roof, 'n', N, m - w, m + w, 5.75, 5.95, 0, 0.13)
    if (detail) for (const u of grand ? [-1, 0, 1] : [0]) k.slab(roof, 'n', N, m + u - 0.07, m + u + 0.07, g, 5.75, 0, 0.13)
    if (!grand) return
    k.slab(stone, 'n', N, m - 2.1, m - w, B, h + 0.45, 0, 0.35); k.slab(stone, 'n', N, m + w, m + 2.1, B, h + 0.45, 0, 0.35)
    k.slab(stone, 'n', N, m - w, m + w, h, h + 0.45, 0, 0.35, 'b')
    k.slab(stone, 'n', N, m - 2.1, m + 2.1, h + 0.45, h + 1, 0, 0.3)
    k.run(stone, 'n', N, m - 2.1, m + 2.1, [[0, h + 1], [0.35, h + 1.05], [0.62, h + 1.35], [0.62, h + 1.5], [0, h + 1.55]])
    // The cartouche with its horns of plenty.
    k.slab(trim, 'n', N, m - 0.42, m + 0.42, h + 1.5, h + 2.55, 0, 0.42)
    if (detail) for (const s of [-1, 1]) { const [a, b] = s < 0 ? [m - 1.15, m - 0.4] : [m + 0.4, m + 1.15]; k.slab(trim, 'n', N, a, b, h + 1.5, h + 1.9, 0, 0.36) }
  }
  door(-11.8, true); door(11.75, false)

  const flood = (p: V3, n: V3) => (p[2] + B < CORNICE + 0.05 || n[2] > 0.7 ? 0 : p[2] + B < 63 ? 0.85 : 0.65)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: brick, material: BRICK },
    // The top storeys are floodlit from the terrace behind the balustrade.
    { part: stone, material: { ...LIMESTONE, floodlight: flood } },
    { part: trim, material: WHITE },
    { part: window, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: glass, material: PALETTE.glass },
  ]
  return writeGlb(ID, parts, { source: `generators/${ID}.ts` })
}

if (import.meta.main) {
  const dir = join(import.meta.dir, '..', 'models')
  writeFileSync(join(dir, `${ID}.glb`), build(false))
  writeFileSync(join(dir, `${ID}.detail.glb`), build(true))
}
