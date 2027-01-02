/**
 * Old Guilford County Courthouse, 301 West Market Street, Greensboro, North
 * Carolina. Harry Barton, 1918-20. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-guilford-courthouse.ts
 *
 * Writes the low and the detail model. Frame: x along Market Street, y north
 * (bearing 4.0), metres about the middle of OSM way/208219206. Heights in this
 * file are above 252.76 m on the map's terrain; the model is written from Z0,
 * the lowest ground under it (west). The lawn in front is about 1 m higher.
 *
 * PLAN: OSM traces the cornice, as NC OneMap orthophotos show; the walls stand
 *   0.94 m inside it (camera fit). Eleven bays on Market Street, five on the
 *   ends.
 * HEIGHTS (no lidar covers Greensboro; no published height was found): camera
 *   fit of four photos (N, NE, NW twice) solved together with the outline,
 *   residuals mostly under 5 px: cornice 16.25, balustrade 17.9, attic 19.7,
 *   pediment 19.2, columns 8.2 to 14.75; each +/- 0.35, so the attic stands
 *   18 m over the lawn. Checked against the terrain at the foot of the steps
 *   (1.5 read, 1.4 on the terrain).
 * STOREYS: a basement with windows, three storeys, and a low attic storey
 *   behind the balustrade: the five levels OSM gives.
 * MIRRORED: the south front, seen in no photo. The orthophotos show the same
 *   pedimented portico (green roof, same size) and steps, so it follows the
 *   north one, doors included. The east end follows the west one.
 * ESTIMATED: the west end's street floor, half hidden by scaffolding: only the
 *   hood with a balustrade over its middle window is drawn, no door; roof
 *   plant from the orthophotos, heights from shadows, +/- 0.5.
 * LEFT OUT: the 2019 scaffolding, banners, window air conditioners, railings,
 *   lawn lamps, the flag (it moves), house number 301 (0.2 m), the small discs
 *   and egg-and-dart of the entablature, the festoons in the window panels
 *   (drawn as plain sunk panels).
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: GUILFORD
 *   COURT HOUSE cut in the frieze, 0.34 m high, traced from LeMay's photo; in
 *   the detail model only, as it cannot be read from afar. Not on the south
 *   portico, whose frieze no photo shows.
 * COLOUR: stone from the sunlit west end (2019, after cleaning); the north
 *   front is always photographed in shade and looks bluer than it is.
 * METAL: none; the pediment roofs are green, weathered copper.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (2 Sept 2019): Guilford_County_Courthouse,_Greensboro,
 *     _NC_(...).jpg: 48993250296, 48993250681, 48993447577, 48993450867,
 *     48993451072
 *   Rhpotter, CC BY-SA 3.0: Guilford_County_Courthouse_(Greensboro,_North_Carolina)_1.jpg
 *   panoramio user "Greensboro, NC (@gre…", CC BY-SA 3.0:
 *     Old_Guilford_County_Courthouse_-_panoramio.jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Hole, type Wall, type XY } from './dur-hill-building'
import { facing, inscription, rect } from './gso-preyer-courthouse'
import { length, plate, turned } from './gso-woolworth'
import type { Pt } from './lettering'
import { PALETTE, finish } from './palette'

const Z0 = 0.35
const X = 25.43, Y = 11.08
/** Entablature front of the porticoes: half width and distance from the wall. */
const PX = 6.6, PD = 1.5
const BELT = 7.1, ARC = 14.75, COR = 16.25, RAIL = 17.9, ATT = 19.69
const LEDGE = 0.94
const BAYS = [8.76, 12.11, 15.49, 18.85, 22.28], PIL = [10.43, 13.8, 17.17, 20.56]

/** GUILFORD COURT HOUSE: letter edges in the enlarged photo. */
const WORDS: [string, number, number][] = [
  ['G', 48, 100], ['U', 118, 165], ['I', 176, 200], ['L', 222, 258], ['F', 276, 310], ['O', 318, 378], ['R', 398, 440], ['D', 456, 510],
  ['C', 745, 795], ['O', 804, 856], ['U', 874, 922], ['R', 940, 985], ['T', 992, 1042], ['H', 1328, 1376], ['O', 1390, 1442], ['U', 1456, 1506], ['S', 1524, 1562], ['E', 1582, 1620],
]

function build(detail: boolean) {
  const base = {
    stone: finish('pale-stone', 0xece7dc), shade: finish('stone-relief', 0xcdc8bd), window: { ...PALETTE.window, color: 0x4f6272 },
    oak: finish('oak-doors', 0xa97c55), copper: { ...PALETTE.copper, color: 0x8fb8ad }, roof: { ...PALETTE.roof, color: 0xdedfdc },
  }
  const k = new Kit(detail ? { ...base, frame: finish('dark-frames', 0x4a4f57), step: finish('granite-steps', 0xb9bcc0), plant: finish('roof-plant', 0x9b9fa2) } : base, 'stone', detail)
  if (!detail) Object.assign(k.parts, { frame: k.parts.window, step: k.parts.shade, plant: k.parts.shade })
  const P = k.parts
  const north = facing(k, 'n', Y), south = facing(k, 's', Y), west = facing(k, 'w', X), east = facing(k, 'e', X)

  type Win = [s: number, z0: number, z1: number, w: number]
  const wall = (w: Wall, s0: number, s1: number, z0: number, z1: number, wins: Win[]) => {
    if (!detail) { w.rect('stone', s0, s1, z0, z1); for (const [s, a, b, g] of wins) w.rect('window', s - g / 2, s + g / 2, a, b, 0.03); return }
    w.face(s0, s1, z0, z1, wins.map(([s, a, b, g]): Hole => ({ s, w: g, z0: a, z1: b, depth: 0.28, sheet: 'window' })))
    for (const [s, a, b, g] of wins) {
      const h = b - a, l = s - g / 2, r = s + g / 2
      w.rect('frame', s - 0.05, s + 0.05, a, b, -0.24)
      if (h > 1.6) for (const t of h > 2.2 ? [0.36, 0.7] : [0.34, 0.68]) w.rect('frame', l, r, a + t * h - 0.035, a + t * h + 0.035, -0.25)
      w.rect('frame', l, r, a, a + 0.09, -0.25)
    }
  }
  const upper = (s: number): Win[] => [[s, 7.81, 10.08, 1.9], [s, 11.52, 13.64, 1.9]]
  const street = (s: number): Win[] => [[s, 1.3, 2.7, 1.86], [s, 3.83, 6.24, 1.86]]
  /** Sunk panels between the storeys. */
  const panels = (w: Wall, s: number) => { w.rect('shade', s - 0.8, s + 0.8, 10.56, 11.02, 0.015); if (detail) plate(P.stone, w, [[s - 0.62, 10.92], [s - 0.32, 10.66], [s - 0.16, 10.76], [s, 10.62], [s + 0.16, 10.76], [s + 0.32, 10.66], [s + 0.62, 10.92], [s, 10.84]], 0.03) }
  /** Fluted Ionic pilaster on its pedestal. */
  const pilaster = (w: Wall, s: number) => {
    w.block('stone', s - 0.5, s + 0.5, BELT, 8.0, 0, 0.3)
    w.block('stone', s - 0.39, s + 0.39, 8.0, 14.25, 0, 0.2)
    if (!detail) { w.block('stone', s - 0.56, s + 0.56, 14.2, 14.62, 0, 0.34, true); return }
    w.block('stone', s - 0.47, s + 0.47, 8.0, 8.24, 0, 0.27)
    for (const f of [-0.22, 0, 0.22]) w.rect('shade', s + f - 0.04, s + f + 0.04, 8.5, 14.0, 0.212)
    ionic(w, s, 14.25, 0.36, 0.44)
  }
  /** Ionic capital seen from the front: abacus, cushion and two volutes. */
  const ionic = (w: Wall, s: number, z: number, d: number, half: number, back = 0) => {
    w.block('stone', s - half, s + half, z + 0.12, z + 0.32, back, d - 0.06, true); w.block('stone', s - half - 0.1, s + half + 0.1, z + 0.32, z + 0.42, back, d, true)
    for (const e of [-1, 1]) for (const [r, o, m] of [[0.2, 0.02, 'stone'], [0.09, 0.035, 'shade']] as [number, number, string][]) plate(P[m], w, Array.from({ length: 7 }, (_, i): Pt => [s + e * (half - 0.02) + r * Math.cos((i * Math.PI) / 3.5), z + 0.13 + r * Math.sin((i * Math.PI) / 3.5)]), d + o, m === 'stone' && back ? d - 0.14 : d + o)
  }
  /** Courses of the rusticated street floor, between the openings. */
  const joints = (w: Wall, s0: number, s1: number, gaps: number[], half: number, d = 0.012) => {
    if (!detail) return
    const cuts = [s0, ...gaps.flatMap((g) => [g - half, g + half]), s1]
    for (let i = 0; i < cuts.length; i += 2) if (cuts[i + 1] - cuts[i] > 0.1) for (let z = 4.2; z < 6.2; z += 0.5) w.rect('shade', cuts[i], cuts[i + 1], z, z + 0.05, d)
  }

  // ---- Walls: two fronts of ten windows beside the portico, two ends of five
  for (const w of [north, south]) for (const e of [-1, 1]) {
    const [a, b] = e < 0 ? [-X, -6.95] : [6.95, X], bays = BAYS.map((v) => v * e).sort((p, q) => p - q)
    wall(w, a, b, Z0, BELT, bays.flatMap(street)); wall(w, a, b, BELT, ARC, bays.flatMap(upper))
    joints(w, a, b, bays, 0.93)
    for (const s of bays) panels(w, s)
    for (const s of PIL) pilaster(w, s * e)
  }
  for (const w of [west, east]) {
    const bays = [-7.56, -3.81, 0, 3.81, 7.56]
    wall(w, -Y, Y, Z0, BELT, bays.flatMap(street)); wall(w, -Y, Y, BELT, ARC, bays.flatMap(upper))
    joints(w, -Y, Y, bays, 0.93)
    for (const s of bays) panels(w, s)
    for (const s of [-5.68, -1.9, 1.9, 5.68]) pilaster(w, s)
  }
  if (detail) for (const w of [north, south, west, east]) {
    // Broad corner piers, their caps in line with the capitals, and keystones over the street windows.
    const L = w === north || w === south ? X : Y, inner = L === X ? 23.95 : 9.1
    for (const e of [-1, 1]) { const [a, b] = e < 0 ? [-L, -inner] : [inner, L]; w.rect('shade', a, b, 14.28, 14.36, 0.02); w.rect('shade', a, b, 8.0, 8.07, 0.02) }
    for (const s of L === X ? [...BAYS, ...BAYS.map((v) => -v)] : [-7.56, -3.81, 0, 3.81, 7.56]) plate(P.stone, w, [[s - 0.14, 6.24], [s + 0.14, 6.24], [s + 0.2, 6.85], [s - 0.2, 6.85]], 0.14, 0)
  }
  // Water table and the belt between street floor and pilasters.
  const main = rect(-X, X, -Y, Y)
  k.course(main, detail ? [[0, 3.45], [0.14, 3.5], [0.14, 3.68], [0, 3.76]] : [[0, 3.5], [0.14, 3.55], [0, 3.76]])
  k.course(main, [[0, 6.82], [0.18, 6.88], [0.18, 7.06], [0, 7.12]])
  // Over the west end's middle window: a hood with a small balustrade.
  west.block('stone', -1.5, 1.5, 6.9, 7.12, 0, 0.7, true)
  balusters(west, -1.3, 1.3, 7.12, 7.75, 0.35, 0.6)
  for (const e of [-1.38, 1.38]) west.block('stone', e - 0.12, e + 0.12, 7.12, 7.85, 0.18, 0.65)

  // ---- Entablature and cornice, breaking forward over both porticoes
  const y1 = Y + PD, ring: XY[] = [[-X, -Y], [-PX, -Y], [-PX, -y1], [PX, -y1], [PX, -Y], [X, -Y], [X, Y], [PX, Y], [PX, y1], [-PX, y1], [-PX, Y], [-X, Y]]
  k.course(ring, detail
    ? [[0, ARC], [0.03, 14.92], [0.06, 15.12], [0.12, 15.14], [0.12, 15.2], [0, 15.22], [0, 15.56], [0.1, 15.6], [0.1, 15.64], [0.2, 15.66], [0.2, 15.82], [0.32, 15.86], [0.32, 16.02], [0.82, 16.02], [0.86, 16.1], [LEDGE, 16.2], [LEDGE, COR]]
    : [[0, ARC], [0, 15.56], [0.3, 15.8], [0.3, 15.98], [LEDGE, 16.02], [LEDGE, COR]])
  k.lid(k.inset(ring, -LEDGE), COR, 'stone')
  if (detail) {
    // Dentils as a shaded band, and modillions under the overhang.
    k.course(ring, [[0.206, 15.68], [0.206, 15.8]], 'shade')
    ring.forEach((a, i) => {
      const w = k.wall(a, ring[(i + 1) % ring.length]), n = Math.round(w.L / 0.95)
      if (w.L < 1) return
      for (let j = 0; j < n; j++) { const s = ((j + 0.5) * w.L) / n; w.rect('stone', s - 0.13, s + 0.13, 15.88, 16.02, 0.74); w.level('stone', s - 0.13, s + 0.13, 15.88, 0.32, 0.74, false); w.cross('stone', s - 0.13, 15.88, 16.02, 0.32, 0.74, false); w.cross('stone', s + 0.13, 15.88, 16.02, 0.32, 0.74, true) }
    })
  }

  // ---- Balustrade on the cornice, and the attic storey behind it
  function balusters(w: Wall, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, step = 0.44) {
    if (!detail) { w.rect('shade', s0, s1, z0, z1, d1); w.behind('shade', s0, s1, z0, z1, d0); w.level('stone', s0, s1, z1, d0, d1); return }
    length(w, 'stone', s0, s1, z1 - 0.16, z1, d0, d1); w.level('stone', s0, s1, z1 - 0.16, d0, d1, false)
    const n = Math.max(3, Math.round((s1 - s0) / step)), m = (d0 + d1) / 2, r = 0.075
    for (let i = 0; i < n; i++) { const s = s0 + ((i + 0.5) * (s1 - s0)) / n; w.rect('stone', s - r, s + r, z0, z1 - 0.16, m + r); w.behind('stone', s - r, s + r, z0, z1 - 0.16, m - r); w.cross('stone', s - r, z0, z1 - 0.16, m - r, m + r, false); w.cross('stone', s + r, z0, z1 - 0.16, m - r, m + r, true) }
  }
  const rails = (w: Wall, lo: number, hi: number, piers: number[], endLo: number, endHi: number) => {
    length(w, 'stone', lo, hi, COR, 17.02, -0.5, 0)
    const solid: [number, number, number][] = [[lo, lo + endLo, 18.05], ...piers.map((p): [number, number, number] => [p - 0.42, p + 0.42, 18.0]), [hi - endHi, hi, 18.05]]
    for (const [a, b, z] of solid) { length(w, 'stone', a, b, 17.02, z, -0.52, 0.03); w.cross('stone', a, 17.02, z, -0.52, 0.03, false); w.cross('stone', b, 17.02, z, -0.52, 0.03, true) }
    for (let i = 0; i + 1 < solid.length; i++) balusters(w, solid[i][1], solid[i + 1][0], 17.02, RAIL, -0.42, -0.08)
  }
  for (const w of [north, south]) { rails(w, -X, -7.4, PIL.map((v) => -v).reverse(), 1.9, 0.5); rails(w, 7.4, X, PIL, 0.5, 1.9) }
  for (const w of [west, east]) rails(w, -Y + 0.5, Y - 0.5, [-5.68, -1.9, 1.9, 5.68], 1.5, 1.5)
  const ax = 23.95, ay = 9.74
  for (const [w, L, bays] of [[facing(k, 'n', ay), ax, [...BAYS, ...BAYS.map((v) => -v)]], [facing(k, 's', ay), ax, [...BAYS, ...BAYS.map((v) => -v)]], [facing(k, 'w', ax), ay, [-7.56, -3.81, 0, 3.81, 7.56]], [facing(k, 'e', ax), ay, [-7.56, -3.81, 0, 3.81, 7.56]]] as [Wall, number, number[]][]) {
    w.rect('stone', -L, L, COR, 19.2)
    for (const s of bays) w.rect('window', s - 0.95, s + 0.95, detail ? 17.0 : 17.6, 18.6, 0.03)
  }
  const attic = rect(-ax, ax, -ay, ay)
  k.course(attic, detail ? [[0, 19.12], [0.12, 19.16], [0.12, 19.3], [0.36, 19.38], [0.38, 19.56]] : [[0, 19.2], [0.38, 19.4], [0.38, 19.56]])
  k.roof(k.inset(attic, -0.38), ATT, 19.45, 0.35, 'roof', 0.1)

  // ---- Porticoes
  for (const w of [north, south]) {
    const front = w === north
    // Street floor of the portico, with its three doors.
    const D = 1.87, b = w.out(D), doors = [-3.42, 0, 3.42]
    b.rect('stone', -6.95, 6.95, Z0, 2.75)
    if (detail) {
      b.face(-6.95, 6.95, 2.75, BELT, doors.map((s): Hole => ({ s, w: 1.82, z0: 2.77, z1: 6.3, depth: 0.4, sheet: 'frame' })))
      joints(b, -6.95, 6.95, doors, 1.45)
      for (const s of doors) {
        for (const e of [-0.44, 0.44]) { b.rect('oak', s + e - 0.41, s + e + 0.41, 2.79, 5.22, -0.37); b.rect('window', s + e - 0.25, s + e + 0.25, 3.85, 5.0, -0.355) }
        b.rect('window', s - 0.8, s + 0.8, 5.72, 6.22, -0.37)
        // Stone surround, consoles and a hood with a low gable.
        for (const e of [-1, 1]) { const [p, q] = e < 0 ? [s - 1.25, s - 0.91] : [s + 0.91, s + 1.25]; b.block('stone', p, q, 2.77, 6.55, 0, 0.1); b.block('stone', s + e * 1.33 - 0.12, s + e * 1.33 + 0.12, 5.75, 6.85, 0, 0.32, true) }
        b.block('stone', s - 0.91, s + 0.91, 6.3, 6.55, 0, 0.1)
        b.block('stone', s - 1.6, s + 1.6, 6.85, 7.08, 0, 0.55, true)
        plate(P.stone, b, [[s - 1.3, 7.08], [s + 1.3, 7.08], [s + 1.3, 7.2], [s, 7.42], [s - 1.3, 7.2]], 0.4, 0.05)
      }
    } else { b.rect('stone', -6.95, 6.95, 2.75, BELT); for (const s of doors) { b.rect('oak', s - 0.91, s + 0.91, 2.77, 5.5, 0.03); b.rect('window', s - 0.91, s + 0.91, 5.5, 6.3, 0.03); b.block('stone', s - 1.5, s + 1.5, 6.85, 7.1, 0, 0.5, true) } }
    for (const e of [-1, 1]) w.cross('stone', 6.95 * e, Z0, BELT, 0, D, e > 0)
    if (detail) { b.rect('stone', -7.0, 7.0, 6.85, 7.06, 0.03) }
    w.level('stone', -6.95, 6.95, BELT, 0, D)
    // Wall behind the columns.
    wall(w, -6.95, 6.95, BELT, ARC, [-3.42, 0, 3.42].flatMap(upper))
    for (const s of doors) panels(w, s)
    w.level('stone', -PX, PX, ARC, 0, PD, false)
    // Pedestals, the balustrades between them, and six columns: pairs at the ends.
    const peds: [number, number][] = [[-6.95, -4.55], [-2.32, -1.12], [1.12, 2.32], [4.55, 6.95]]
    for (const [p, q] of peds) length(w, 'stone', p, q, BELT, 8.08, 0.45, D)
    for (const [p, q] of peds) { w.cross('stone', p, BELT, 8.08, 0.45, D, false); w.cross('stone', q, BELT, 8.08, 0.45, D, true) }
    for (let i = 0; i < 3; i++) balusters(w, peds[i][1], peds[i + 1][0], BELT, 7.95, D - 0.45, D - 0.15, 0.4)
    for (const s of [-6.3, -5.12, -1.71, 1.71, 5.12, 6.3]) {
      const [x, y] = w.p(s, 0, 1.12)
      turned(P.stone, [x, y], detail ? [[0.52, 8.08], [0.52, 8.2], [0.44, 8.3], [0.42, 8.42], [0.36, 14.36]] : [[0.48, 8.08], [0.42, 8.4], [0.37, 14.4]], detail ? 12 : 8, false)
      if (detail) ionic(w, s, 14.33, 1.5, 0.42, 0.72); else w.block('stone', s - 0.55, s + 0.55, 14.38, ARC, 0.7, 1.5, true)
    }
    // Pediment, its raking cornice, and the copper roof running back to the attic.
    const h = PX + LEDGE, foot = COR, apex = 19.2, t = 0.62
    plate(P.stone, w, [[-PX, foot], [PX, foot], [0, 18.8]], PD + 0.02)
    plate(P.stone, w, [[-h, foot], [-h + 1.55, foot], [0, apex - t], [h - 1.55, foot], [h, foot], [0, apex]], PD + LEDGE, PD)
    const back = Y - ay
    for (const e of [-1, 1]) { const q = [w.p(0, apex, PD), w.p(0, apex, -back), w.p(e * h, foot, -back), w.p(e * h, foot, PD)] as const; if (e < 0) P.copper.quad(q[0], q[1], q[2], q[3]); else P.copper.quad(q[3], q[2], q[1], q[0]) }
    if (detail) {
      // Modillions under the rake, level as in the photo.
      const g = (apex - foot) / h
      for (let i = 0; i < 8; i++) for (const e of [-1, 1]) { const s = e * (0.35 + i * 0.7), z = apex - t - Math.abs(s) * g + 0.02; w.block('stone', s - 0.12, s + 0.12, z - 0.16, z + 0.1, PD, PD + 0.62, true) }
      // Arms of the county: a shield under a crest, garlands, and a fan of leaves on each side.
      plate(P.shade, w, [[-0.62, 17.0], [-0.3, 16.5], [0, 16.36], [0.3, 16.5], [0.62, 17.0], [0.62, 17.55], [-0.62, 17.55]], PD + 0.1, PD + 0.02)
      plate(P.stone, w, [[-0.36, 17.05], [-0.18, 16.7], [0, 16.6], [0.18, 16.7], [0.36, 17.05], [0.36, 17.42], [-0.36, 17.42]], PD + 0.2, PD + 0.1)
      plate(P.stone, w, [[-0.5, 17.55], [0.5, 17.55], [0.36, 17.8], [0.42, 18.05], [-0.42, 18.05], [-0.36, 17.8]], PD + 0.22, PD + 0.02)
      for (const e of [-1, 1]) for (const [a, l] of [[0.25, 1.15], [0.65, 1.1], [1.05, 0.9]]) { const c = 0.62, z = 16.5, dx = Math.cos(a), dz = Math.sin(a); plate(P.shade, w, [[e * c, z], [e * (c + dx * l * 0.7 + dz * 0.13), z + dz * l * 0.7 - dx * 0.13], [e * (c + dx * l), z + dz * l], [e * (c + dx * l * 0.7 - dz * 0.13), z + dz * l * 0.7 + dx * 0.13]], PD + 0.09, PD + 0.02) }
      if (front) inscription(P.frame, w, WORDS.map(([c, a, q]) => [c, (a - 893) * 0.00555, (q - 893) * 0.00555]), 15.215, 0.33, PD + 0.012, 0.048)
    }
    // Steps between cheek blocks.
    const land = 2.75, n = front ? (detail ? 9 : 4) : detail ? 5 : 3, low = front ? 1.5 : 2.0, d0 = front ? 2.9 : 4.1, tread = front ? 3.0 : 1.7
    const y = (i: number) => d0 + (i * tread) / n, cheek = front ? 4.6 : y(n), r = (land - low) / (n + 1)
    w.level('step', -5.6, 5.6, land, D, d0)
    for (let i = 0; i <= n; i++) { const z = land - i * r; w.rect('step', -5.6, 5.6, i === n ? Z0 : z - r, z, y(i)); if (i < n) { w.level('step', -5.6, 5.6, z - r, y(i), y(i + 1)); if (y(i + 1) > cheek) for (const e of [-1, 1]) w.cross('step', 5.6 * e, Z0, z - r, Math.max(cheek, y(i)), y(i + 1), e > 0) } }
    for (const e of [-6.25, 6.25]) w.block('stone', e - 0.65, e + 0.65, Z0, 3.4, D, cheek)
  }

  // ---- Roof: lift house, a lower room with a parapet, cooling units, flagpole
  k.box(rect(2.2, 4.6, -8.0, -0.3), 19.45, 22.4, 'stone', 'roof'); k.box(rect(-1.7, 2.2, -7.9, -2.5), 19.45, 20.6, 'stone', 'roof')
  k.box(rect(-6.5, -5.2, -5.0, -3.7), 19.45, 21.1, 'plant')
  if (detail) for (const [x, yy] of [[-7.7, 5.7], [-5.7, 5.0], [6.3, 5.2], [7.7, 3.4], [10.4, 3.7], [-15.0, -4.2], [-12.7, -4.0], [-12.0, -2.2], [19.4, 0.8], [18.7, -1.3], [19.4, -3.6]]) k.box(rect(x - 0.5, x + 0.5, yy - 0.5, yy + 0.5), 19.45, 20.6, 'plant')
  turned(P.shade, [0.1, 10.7], [[0.09, 18.6], [0.05, 25.8]], detail ? 6 : 3)

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-guilford-courthouse'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['frame', 'step', 'plant']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
