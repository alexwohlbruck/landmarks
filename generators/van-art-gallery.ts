/**
 * Vancouver Art Gallery: the former Provincial Law Courts (Francis
 * Rattenbury, 1906-11; Thomas Hooper's annex, 1912; converted by Arthur
 * Erickson, 1983), 750 Hornby Street, Vancouver: procedural, CC0-1.0, no
 * textures.
 *   bun generators/van-art-gallery.ts
 *
 * A neoclassical block of pale grey granite: a central pavilion under a
 * square attic and a low grey-green dome, gabled wings under green copper
 * roofs with pedimented ends, flat-roofed corner pavilions behind
 * balustrades, a rusticated basement; on West Georgia Street the Ionic
 * portico (two columns in antis between square piers) under a pediment,
 * up a broad flight of steps flanked by the lions' plinths; on the Robson
 * Square side a tetrastyle portico on a terrace; and Hooper's gabled annex
 * to the south-west with its own pedimented portico.
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 45 (the
 * street grid): +y is West Georgia Street, -y Robson Street, -x Hornby
 * Street, +x Howe Street. Anchor: the area centroid of OSM way/69701736,
 * lng -123.1206309, lat 49.2828519. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/69701736 (Former Vancouver Law Courts National
 *    Historic Site, architect Francis Rattenbury, 1911, stone, roof
 *    #b8b1ab); parts 361964114 (the central spine, 20), 361964115 (the
 *    attic, 20-26), 361964116 (the dome), 361964117 and 361964119 (gabled
 *    wings, 18), 361964121/123/125/126 (corner pavilions, flat, 14),
 *    361964127 (the Georgia portico, 16), 380105927 and 380105931 (the
 *    annex, gabled, 18).
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 146765, tops above sea level: the dome 56.9; the spine 48.6,
 *    its pediments 50.5 and 49.9, the Georgia portico 48.7; the wings'
 *    ridges 47.8; the flat roofs 43.9; the annex's ridge 48.0, its ends
 *    44.0; the link 39.0. Heights here are those less Y0.
 *  - Mapterhorn terrain: y = 0 is 30.2 m above sea level; the streets
 *    round the block are level within 0.6 m.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - gtv: GoToVan, "Vancouver Art Gallery.jpg", CC BY 2.0 (the Georgia
 *      front face on: portico, steps, lions, wings and balustrades).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Art_Gallery.jpg
 *    - rs: "Vancouver Art Gallery Robson Square from third floor.jpg",
 *      public domain (the Robson Square side: the tetrastyle portico, the
 *      attic and dome, the green copper wing roof with its pedimented end).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Art_Gallery_Robson_Square_from_third_floor.jpg
 *    - dr: Dietmar Rabich, "Vancouver (BC, Canada), Art Gallery -- 2022 --
 *      1923.jpg", CC BY-SA 4.0 (from Robson Square: the annex and the main
 *      block side by side).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_Art_Gallery_--_2022_--_1923.jpg
 *    - jm: Joe Mabel, "Vancouver Art Gallery 01.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Art_Gallery_01.jpg
 *  No lidar point cloud or aerials (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - Lead review 1: the wings' copper roofs set back 1.6 m behind the
 *    balustrade; the attic (9.2 m square) and dome (8 m across) smaller,
 *    as gtv shows them; the Georgia portico with four Ionic columns, wider
 *    steps (eight treads, 28 m) and couchant lions on the cheek plinths.
 *  - The main floor is about 3 m over the street (gtv's basement storey);
 *    the Georgia steps (28 m wide, 7 m deep) and the lions' plinths are
 *    drawn outside the outline, as they stand, from gtv. The lions are
 *    simple blocks (body, mane, muzzle, paws) on their plinths.
 *  - The Robson-side terrace (inside the outline, no part) at the main
 *    floor's level, with steps down along its south-west edge.
 *  - Bays, columns and windows counted from gtv and rs; storeys grouped
 *    (basement row; the main storeys as one tall light per bay).
 *  - The attic 19-23 m and the dome to the lidar's 26.7 m, scaled from rs.
 *    The dome is drawn grey-green (rs, dr).
 *  - Night: the granite is floodlit; windows and doors glow.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { area, block, cap, lathe, panel, walls, type XY } from './chi-aon-center'

export const BEARING = 45
export const ANCHOR = { lng: -123.1206309, lat: 49.2828519 }
const Y0 = 30.2
const h = (asl: number) => asl - Y0
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

const FLOOR = 3.0 // the main floor over the street
const EAVE = h(43.9), RIDGE = h(47.8), SP_EAVE = 15.6, PED = h(50.4) // the pediments; the spine's flat top is drawn at 16.5 m under the attic
const ATT0 = 19.0, ATT1 = 22.0, DOME_TOP = h(56.9)

function build() {
  const stone = new Part(), win = new Part(), copper = new Part(), roof = new Part(), dome = new Part(), door = new Part()

  /** A gabled mass over a rectangle, ridge along x or y, with pediment gables (stone) and roof slopes. */
  const gabled = (x0: number, y0: number, x1: number, y1: number, eave: number, ridge: number, alongX: boolean, slope: Part, ends = true) => {
    block(stone, null, rect(x0, y0, x1, y1), 0, eave, 0)
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    if (alongX) {
      slope.quad([x0, y0, eave], [x1, y0, eave], [x1, cy, ridge], [x0, cy, ridge])
      slope.quad([x1, y1, eave], [x0, y1, eave], [x0, cy, ridge], [x1, cy, ridge])
      if (ends) { stone.tri([x0, y1, eave], [x0, y0, eave], [x0, cy, ridge]); stone.tri([x1, y0, eave], [x1, y1, eave], [x1, cy, ridge]) }
    } else {
      slope.quad([x1, y0, eave], [x1, y1, eave], [cx, y1, ridge], [cx, y0, ridge])
      slope.quad([x0, y1, eave], [x0, y0, eave], [cx, y0, ridge], [cx, y1, ridge])
      if (ends) { stone.tri([x0, y0, eave], [x1, y0, eave], [cx, y0, ridge]); stone.tri([x1, y1, eave], [x0, y1, eave], [cx, y1, ridge]) }
    }
  }
  /** A cornice band round a rectangle, proud by d, from z0 to z1. */
  const cornice = (r: XY[], z0: number, z1: number, d = 0.45) => {
    const o = ccw(r).map(([x, y], i, a) => {
      const cx = a.reduce((s, p) => s + p[0], 0) / a.length, cy = a.reduce((s, p) => s + p[1], 0) / a.length
      return [x + Math.sign(x - cx) * d, y + Math.sign(y - cy) * d] as XY
    })
    walls(stone, o, z0, z1)
    for (let i = 0; i < o.length; i++) {
      const j = (i + 1) % o.length, a = ccw(r)
      stone.quad([o[i][0], o[i][1], z1], [o[j][0], o[j][1], z1], [a[j][0], a[j][1], z1], [a[i][0], a[i][1], z1])
      stone.quad([a[i][0], a[i][1], z0], [a[j][0], a[j][1], z0], [o[j][0], o[j][1], z0], [o[i][0], o[i][1], z0])
    }
  }
  /** Windows on one face a→b: a basement row and one tall light per bay over the main floor. */
  const bays = (a: XY, b: XY, n: number, top: number, o: { basement?: boolean; tall?: number; fill?: number; skip?: (q: number) => boolean } = {}) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = (L - 2) / n, f = o.fill ?? 0.5
    for (let q = 0; q < n; q++) {
      if (o.skip?.(q)) continue
      const s0 = 1 + q * w + (w * (1 - f)) / 2, s1 = 1 + (q + 1) * w - (w * (1 - f)) / 2
      if (o.basement !== false) panel(win, a, b, s0, s1, 0.8, 2.3, 0.05)
      panel(win, a, b, s0, s1, FLOOR + 1.0, Math.min(top - 2.2, FLOOR + (o.tall ?? 7.6)), 0.05)
    }
  }
  /** A round column from z0 to z1 at (x, y), with a square base and capital. */
  const column = (x: number, y: number, z0: number, z1: number, r = 0.65, ionic = true) => {
    lathe(stone, x, y, [[r, z0 + 0.6], [r * 0.88, z1 - 0.9]], 10)
    block(stone, null, rect(x - r - 0.2, y - r - 0.2, x + r + 0.2, y + r + 0.2), z0, z0 + 0.6, 0)
    // the Ionic capital: volutes as a cushion wider across the front than deep, under a thin abacus
    if (ionic) block(stone, null, rect(x - r - 0.55, y - r * 0.8, x + r + 0.55, y + r * 0.8), z1 - 0.9, z1 - 0.3, 0)
    block(stone, null, rect(x - r - 0.25, y - r - 0.25, x + r + 0.25, y + r + 0.25), z1 - 0.3, z1, 0)
  }

  // ---- the corner pavilions: flat roofs behind balustrades ------------------------
  const PAV: XY[][] = [rect(14.5, -0.4, 36.1, 10.0), rect(14.2, 22.0, 35.8, 32.0), rect(-25.6, -0.9, -3.8, 9.8), rect(-25.4, 22.0, -4.1, 32.1)]
  for (const r of PAV) {
    block(stone, roof, r, 0, EAVE + 1.0, 0)
    cornice(r, EAVE - 1.1, EAVE - 0.5)
  }
  // ---- the gabled wings, ridges along x, pedimented ends on Hornby and Howe --------
  // the wings' copper roofs rise behind the balustrade (set back 1.6 m), pediments on the ends
  const BAL = EAVE + 1.0
  for (const [x0, y0, x1, y1] of [[14.4, 10.0, 35.4, 22.0], [-24.9, 9.8, -3.9, 22.0]]) {
    block(stone, roof, rect(x0, y0, x1, y1), 0, BAL, 0)
    const a0 = y0 + 1.6, a1 = y1 - 1.6, cy = (y0 + y1) / 2
    copper.quad([x0, a0, BAL], [x1, a0, BAL], [x1, cy, RIDGE], [x0, cy, RIDGE])
    copper.quad([x1, a1, BAL], [x0, a1, BAL], [x0, cy, RIDGE], [x1, cy, RIDGE])
    stone.tri([x0, a1, BAL], [x0, a0, BAL], [x0, cy, RIDGE])
    stone.tri([x1, a0, BAL], [x1, a1, BAL], [x1, cy, RIDGE])
  }
  cornice(rect(14.4, 10.0, 35.4, 22.0), EAVE - 1.1, EAVE - 0.5, 0.4)
  cornice(rect(-24.9, 9.8, -3.9, 22.0), EAVE - 1.1, EAVE - 0.5, 0.4)
  // ---- the central spine, gabled along y, pediments over both porticoes --------------
  block(stone, roof, rect(-3.9, -1.7, 14.5, 32.6), 0, SP_EAVE + 0.9, 0)
  cornice(rect(-3.9, -1.7, 14.5, 32.6), SP_EAVE - 1.2, SP_EAVE - 0.5, 0.5)
  // ---- the attic and the dome -----------------------------------------------------------
  const AT = rect(0.55, 11.15, 9.75, 20.35)
  block(stone, roof, AT, ATT0, ATT1, 0.3)
  cornice(AT, ATT1 - 0.8, ATT1 - 0.3, 0.3)
  for (let i = 0; i < 4; i++) panel(win, AT[i], AT[(i + 1) % 4], 3.4, 5.8, ATT0 + 0.8, ATT1 - 1.2, 0.05)
  {
    const cx = 5.15, cy = 15.75, R = 4.0, H = DOME_TOP - ATT1 - 1.0
    const prof: XY[] = [[R, ATT1], [R, ATT1 + 1.0]]
    for (let i = 1; i <= 6; i++) { const t = (i / 6) * (Math.PI / 2); prof.push([R * Math.cos(t), ATT1 + 1.0 + H * Math.sin(t)]) }
    prof[prof.length - 1] = [0, DOME_TOP]
    lathe(dome, cx, cy, prof.slice(1), 16)
    lathe(stone, cx, cy, prof.slice(0, 2), 16)
    lathe(dome, cx, cy, [[0.8, DOME_TOP - 0.3], [0.7, DOME_TOP + 0.8], [0, DOME_TOP + 0.9]], 8) // the lantern's cap
  }

  // ---- the Georgia portico, steps and lions -------------------------------------------
  {
    const y0 = 32.6, y1 = 36.9, x0 = -3.3, x1 = 13.0
    // the porch's floor, the back wall's doors, the piers and two columns in antis
    block(stone, null, rect(x0, y0, x1, y1), 0, FLOOR, 0)
    panel(door, [x1, y0], [x0, y0], 2.6, 13.7, FLOOR, FLOOR + 4.2, 0.05)
    panel(win, [x1, y0], [x0, y0], 2.6, 13.7, FLOOR + 4.6, SP_EAVE - 1.4, 0.05) // the porch's shadowed glazing over the doors
    block(stone, null, rect(x0, y0, x0 + 2.4, y1), FLOOR, SP_EAVE - 1.2, 0.2)
    block(stone, null, rect(x1 - 2.4, y0, x1, y1), FLOOR, SP_EAVE - 1.2, 0.2)
    for (const x of [-2.1, 2.8, 7.0, 11.8]) column(x, y1 - 1.0, FLOOR, SP_EAVE - 1.2, 0.75)
    // entablature and pediment over the porch
    block(stone, null, rect(x0 - 0.3, y0, x1 + 0.3, y1 + 0.3), SP_EAVE - 1.2, SP_EAVE, 0)
    const cx = (x0 + x1) / 2
    stone.tri([x1 + 0.3, y1 + 0.3, SP_EAVE], [x0 - 0.3, y1 + 0.3, SP_EAVE], [cx, y1 + 0.3, PED])
    roof.quad([x1 + 0.3, y1 + 0.3, SP_EAVE], [cx, y1 + 0.3, PED], [cx, y0, PED], [x1 + 0.3, y0, SP_EAVE])
    roof.quad([x0 - 0.3, y0, SP_EAVE], [cx, y0, PED], [cx, y1 + 0.3, PED], [x0 - 0.3, y1 + 0.3, SP_EAVE])
    stone.tri([x0 - 0.3, y0, SP_EAVE], [x1 + 0.3, y0, SP_EAVE], [cx, y0, PED])
    // the steps: six broad treads down to the street, and the lions on their plinths
    // the steps: eight broad treads down to Georgia Street between cheek walls
    for (let k = 0; k < 8; k++) block(stone, null, rect(x0 - 6.0, y1, x1 + 6.0, y1 + 0.9 * (k + 1)), 0, FLOOR - k * 0.36, 0)
    for (const lx of [x0 - 9.0, x1 + 6.0]) {
      // the cheek wall's plinth at the top of the steps, and its lion couchant facing the street
      block(stone, roof, rect(lx, y1, lx + 3.0, y1 + 4.4), 0, FLOOR + 1.2, 0.15)
      const c = lx + 1.5, b0 = FLOOR + 1.2
      block(stone, null, rect(c - 0.55, y1 + 0.6, c + 0.55, y1 + 3.2), b0, b0 + 1.0, 0.25) // body
      block(stone, null, rect(c - 0.65, y1 + 2.7, c + 0.65, y1 + 3.6), b0, b0 + 1.55, 0.3) // mane and head
      block(stone, null, rect(c - 0.35, y1 + 3.6, c + 0.35, y1 + 4.1), b0 + 0.6, b0 + 1.3, 0.15) // muzzle
      block(stone, null, rect(c - 0.5, y1 + 3.2, c + 0.5, y1 + 4.2), b0, b0 + 0.35, 0.1) // forepaws
    }
  }
  // ---- the Robson Square terrace and the tetrastyle portico ---------------------------
  {
    block(stone, roof, ccw([[-1.3, -13.6], [26.9, -12.7], [28.5, -1.7], [14.6, -1.6], [-3.7, -1.8], [-3.7, -0.9], [-20.7, -0.9], [-20.5, -13.9]]), 0, FLOOR - 0.2, 0.2)
    // steps down off its edge (two low treads inside the outline)
    block(stone, null, rect(1.0, -13.4, 24.0, -11.6), 0, 1.0, 0)
    block(stone, null, rect(1.0, -11.6, 24.0, -10.0), 0, 2.0, 0)
    // the curved stair on Howe (the outline's half-round)
    lathe(stone, 28.5, -6.0, [[4.4, 0], [4.4, 1.4], [3.0, 1.4], [3.0, FLOOR - 0.2], [0, FLOOR - 0.2]], 10)
    const y = -4.0
    for (const x of [-0.4, 3.6, 7.5, 11.4]) column(x + 1.15, y, FLOOR - 0.2, SP_EAVE - 1.2)
    block(stone, null, rect(-3.9, y - 1.0, 14.5, -1.7), SP_EAVE - 1.2, SP_EAVE, 0)
    stone.tri([-3.9, y - 1.0, SP_EAVE], [14.5, y - 1.0, SP_EAVE], [5.3, y - 1.0, PED])
    roof.quad([-3.9, -1.7, SP_EAVE], [-3.9, y - 1.0, SP_EAVE], [5.3, y - 1.0, PED], [5.3, -1.7, PED])
    roof.quad([14.5, y - 1.0, SP_EAVE], [14.5, -1.7, SP_EAVE], [5.3, -1.7, PED], [5.3, y - 1.0, PED])
    stone.tri([14.5, -1.7, SP_EAVE], [-3.9, -1.7, SP_EAVE], [5.3, -1.7, PED])
    panel(door, [-3.9, -1.7], [14.5, -1.7], 6.4, 12.0, FLOOR - 0.2, FLOOR + 4.0, 0.05)
    panel(win, [-3.9, -1.7], [14.5, -1.7], 6.4, 12.0, FLOOR + 4.8, SP_EAVE - 2.4, 0.05)
  }

  // ---- windows round the main block ---------------------------------------------------
  // Georgia front (y = 32): wings and pavilions
  bays([35.8, 32.0], [14.2, 32.0], 5, EAVE)
  bays([-4.1, 32.1], [-25.4, 32.1], 5, EAVE)
  // Robson side (y = -0.9, over the terrace: no basement row)
  bays([-25.6, -0.9], [-20.8, -0.9], 1, EAVE)
  bays([14.5, -0.4], [36.1, -0.4], 5, EAVE, { skip: (q) => q > 3 })
  // Hornby and Howe ends
  for (const [a, b] of [[[36.1, -0.4], [36.1, 10.0]], [[35.4, 10.0], [35.4, 22.0]], [[35.8, 22.0], [35.8, 32.0]]] as [XY, XY][]) bays(a, b, 3, EAVE)
  for (const [a, b] of [[[-25.4, 32.1], [-25.4, 22.0]], [[-24.9, 22.0], [-24.9, 9.8]], [[-25.6, 9.8], [-25.6, -0.9]]] as [XY, XY][]) bays(a, b, 3, EAVE)
  // the spine's flanks over the wings' ridges: clerestory lights
  for (const [a, b] of [[[14.5, 0], [14.5, 32]], [[-3.9, 32], [-3.9, 0]]] as [XY, XY][]) {
    const L = 32
    for (let q = 0; q < 4; q++) if (q !== 1 && q !== 2) panel(win, a, b, 2 + q * 7.6, 6 + q * 7.6, EAVE + 0.4, SP_EAVE - 1.6, 0.05)
    void L
  }

  // ---- Hooper's annex (1912): gabled along y, a cross wing, its portico on Robson ----
  {
    const AE = h(44.0), AR = h(48.0)
    gabled(-20.5, -48.2, -6.6, -13.8, AE, AR, false, copper, false)
    gabled(-25.2, -38.9, -1.2, -23.7, AE, AR, true, copper)
    cornice(rect(-20.5, -48.2, -6.6, -13.8), AE - 1.0, AE - 0.4, 0.4)
    cornice(rect(-25.2, -38.9, -1.2, -23.7), AE - 1.0, AE - 0.4, 0.4)
    // the link to the main block
    block(stone, roof, rect(-20.6, -13.9, -1.4, -0.9), 0, h(39.0), 0.2)
    // the portico on Robson: four columns, entablature and pediment
    const y0 = -52.8, y1 = -48.2, x0 = -20.5, x1 = -6.6
    block(stone, roof, rect(x0, y0, x1, y1), 0, 1.6, 0)
    for (const x of [-18.6, -15.2, -11.9, -8.5]) column(x, y0 + 1.0, 1.6, AE - 1.1, 0.55)
    block(stone, null, rect(x0, y0, x1, y1), AE - 1.1, AE, 0)
    const cx = (x0 + x1) / 2
    stone.tri([x0, y0, AE], [x1, y0, AE], [cx, y0, AR])
    stone.tri([x1, -48.2, AE], [x0, -48.2, AE], [cx, -48.2, AR])
    copper.quad([x1, y0, AE], [x1, y1, AE], [cx, y1, AR], [cx, y0, AR])
    copper.quad([x0, y1, AE], [x0, y0, AE], [cx, y0, AR], [cx, y1, AR])
    panel(door, [x0, y1], [x1, y1], 5.0, 8.9, 1.6, 5.6, 0.05)
    for (const [a, b, n] of [[[-6.6, -48.2], [-6.6, -38.9], 2], [[-1.2, -38.9], [-1.2, -23.7], 4], [[-6.6, -23.7], [-6.6, -13.8], 2], [[-20.5, -13.8], [-20.5, -23.7], 2], [[-25.2, -23.7], [-25.2, -38.9], 4], [[-20.5, -38.9], [-20.5, -48.2], 2], [[x0, y1], [x0 + 4.2, y1], 1], [[x1 - 4.2, y1], [x1, y1], 1]] as [XY, XY, number][])
      bays(a, b, n, AE, { tall: 7.0 })
  }

  const flood = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.15 : 0.65)
  return [
    { part: stone, material: { ...finish('vag-granite', 0xe2dfd8), floodlight: flood } as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: copper, material: PALETTE.copper as MaterialSpec },
    { part: roof, material: PALETTE.roof as MaterialSpec },
    { part: dome, material: finish('vag-dome', 0x93a39c) as MaterialSpec },
    { part: door, material: PALETTE.entrance as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Vancouver Art Gallery', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-art-gallery.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
