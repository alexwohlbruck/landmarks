/**
 * Skyline Center, 929 North Front Street, Wilmington, NC (2007): the former
 * headquarters of PPD, later Thermo Fisher Scientific, and since 2023 the
 * city's offices. Low and detail models, procedural, CC0-1.0.
 *   bun generators/ilm-skyline-center.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5.5 (354.5).
 * Origin -77.94977, 34.24636. y = 0 is the lowest ground under the footprint,
 * at the west end; the entrance plaza at the east end is 8.2 m higher and is
 * the map's own ground. Elevation 0. The heights in the code are above the
 * lidar's ground_min; LIFT takes them down the 0.2 m to y = 0.
 *
 * IDENTITY. OSM way/958652647 ("Skyline Center", 12 levels): one outline over
 * the tower and the low wings joined to its west side. The parking deck is a
 * separate building across the plaza (seen at the left of p1) and is not here.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid. The
 * north block with its curved front, roof 50.2 m; the south block, roof
 * 58.1 m, parapet 59.4 m; the glass tower and plant floor, 63.4 m, edge
 * 64.2 m; the wells in its roof; the west wing 16.7 m with its raised hall
 * 22.7-24 m; the two halls with sloping roofs, 15 to 19 m; the link 12.9 m.
 * The OSM outline is traced from an aerial in which the tower leans, so its
 * walls are 2 to 3.5 m north of the lidar's; the lidar is followed.
 * PUBLISHED: 193 ft (58.8 m), 12 floors, 2007
 * (https://www.wwaytv3.com/history-with-hud-construction-of-the-three-tallest-structures-in-wilmington/).
 * The lidar top is 55.8 m above the plaza and 64 m above the lowest ground,
 * so the published figure lies between, on the sloping street side.
 * SCALED from p1, p2 and p5 against those: 4.1 m storeys, the ribbon windows,
 * the four-bay grid on the south front, the metal frames on the glass fronts.
 * ESTIMATED: the lobby's recess and column count, the halls' glazing bars.
 * DOUBTS: no open photo shows the west end, or the north side of the low
 * wings: both are plain. The lidar has hardly any returns from the roof at
 * x -6..0; the 2020s NAIP aerial and p2 show ordinary roof there.
 * LEFT OUT: the PPD letters (the company has gone; no open photo shows
 * what replaced them), roof antennas and railings, the plaza.
 *
 * Photos (evidence, all Wikimedia Commons):
 *  p1 "Pharmaceutical Product Development Headquarters.jpg", EoRdE6, CC BY-SA 4.0: north-east
 *  p2 "Ppdtowerwilm.JPG", Itsmytimenow07, CC BY 3.0: south
 *  p3 "Riverfront, Wilmington, NC 28401, USA - panoramio.jpg", Idawriter, CC BY-SA 3.0: north-east
 *  p4 "Riverfront, Wilmington, NC 28401, USA - panoramio (2).jpg", Idawriter, CC BY-SA 3.0: south-east
 *  p5 "Northern downtown Wilmington NC.JPG", M Tirrell Rhines, CC BY-SA 3.0: south, level
 *  p6 "Northern wilmington nc riverfront.JPG", Itsmytimenow07, CC BY-SA 3.0: south-west
 * and USGS NAIP (public domain) for the roofs.
 * Night: windows glow; nothing else is lit (no night photo found).
 */
import { Part } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type XY, prism, capRing, outward, rect, extrudeShape, lathe } from './sea-tacoma-union-station'
import { box, panel, quadO } from './nash-tennessee-state-capitol'
import { writeLod, slab, edgeFace } from './ilm-federal-courthouse'

// ================================================================ helpers, also used by ilm-hotel-ballast

/** A ring moved out by d (in when negative), with true mitres at any angle. */
export function offset(r: XY[], d: number): XY[] {
  return r.map((p, i) => {
    const a = outward(r[(i + r.length - 1) % r.length], p), b = outward(p, r[(i + 1) % r.length])
    const k = d / (1 + a[0] * b[0] + a[1] * b[1])
    return [p[0] + k * (a[0] + b[0]), p[1] + k * (a[1] + b[1])]
  })
}
/** A flat-roofed block: walls to z1, a coping w wide, the roof down at zr. */
export function block(wall: Part, roof: Part, r: XY[], z0: number, zr: number, z1: number, w = 0.45) {
  prism(wall, null, r, z0, z1)
  capRing(wall, r, z0, false)
  const inn = offset(r, -w)
  r.forEach((a, i) => {
    const j = (i + 1) % r.length, b = r[j], c = inn[j], d = inn[i], n = outward(a, b)
    quadO(wall, [...a, z1], [...b, z1], [...c, z1], [...d, z1], [0, 0, 1])
    quadO(wall, [...d, zr], [...c, zr], [...c, z1], [...d, z1], [-n[0], -n[1], 0])
  })
  capRing(roof, inn, zr)
}
/** A (y, z) outline, counter-clockwise, drawn out from x0 to x1. Edges listed in `top` go to `roof`. */
export function along(wall: Part, roof: Part, prof: XY[], x0: number, x1: number, top: number[] = []) {
  prof.forEach((a, i) => {
    const b = prof[(i + 1) % prof.length]
    quadO(top.includes(i) ? roof : wall, [x0, ...a], [x1, ...a], [x1, ...b], [x0, ...b], [0, b[1] - a[1], a[0] - b[0]])
  })
  extrudeShape(wall, { o: [x1, 0, 0], n: [1, 0] }, prof, 0, 0, false)
  extrudeShape(wall, { o: [x0, 0, 0], n: [-1, 0] }, prof.map(([y, z]): XY => [-y, z]), 0, 0, false)
}
/** A band along an open line of walls (outside on the right), z0..z1, d0..d1 out from them. */
export function band(p: Part, line: XY[], z0: number, z1: number, d0: number, d1: number) {
  for (let i = 0; i + 1 < line.length; i++) {
    const a = line[i], b = line[i + 1]
    slab(p, edgeFace(a, b), 0, Math.hypot(b[0] - a[0], b[1] - a[1]), z0, z1, d0, d1)
  }
}
/** A sheet of glass along the same kind of line. */
export function sheet(p: Part, line: XY[], z0: number, z1: number, d = 0.06) {
  for (let i = 0; i + 1 < line.length; i++) {
    const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    panel(p, edgeFace(a, b), L / 2, L, z0, z1, d)
  }
}

// ================================================================ the model

const LIFT = -0.2
const PITCH = 4.1, WH = 2.65
const head = (k: number) => 56.5 - PITCH * k // the head of the k-th ribbon window from the top; ten in all
const SILL = 16.1 // underside of the glass fronts, top of the base

/** The north block's curved front, east to west. */
const CURVE: XY[] = [[48.8, 9.2], [44, 10.6], [40, 11.7], [34, 12.95], [28, 13.9], [22, 14.6], [16, 15.05], [8, 15.15], [0, 15.1]]
const NORTH: XY[] = [[-17.5, -11], [-8, -11], [-8, 0], [48.8, 0], ...CURVE, [0, 14.5], [-17.5, 14.5]]
const SOUTH: XY[] = [[-8.7, -25], [58.2, -25], [58.2, -13.8], [40, -13.8], [40, 0.9], [-8.7, 0.9]]
/** The glass tower's north front, east to west, and its narrow east end. */
const FRONT: XY[] = [[66, -2.3], [61, -0.3], [56, 0.95], [50, 1.95], [44, 2.65], [36, 3.2], [28, 3.4]]
const TOWER: XY[] = [[28, -14], [63.2, -14.4], ...FRONT]

function build(D: boolean) {
  const stone = new Part(), metal = new Part(), win = new Part(), sky = new Part(), roof = new Part(), line = new Part()

  // ---------------------------------------------------------------- the two stone blocks
  block(stone, roof, NORTH, 0, 50.2, 51.5)
  block(stone, roof, SOUTH, 0, 58.1, 59.4)

  /** One storey of ribbon window along a wall, with the projecting sill course over it and its mullions. */
  const ribbon = (l: XY[], k: number, s0 = 0.4, s1 = 0.4) => {
    const [a, b] = l, L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = edgeFace(a, b), z = head(k)
    panel(win, f, (s0 + L - s1) / 2, L - s0 - s1, z - WH, z, 0.06)
    if (!D) return
    slab(stone, f, 0, L, z, z + 0.3, 0, 0.3)
    const n = Math.round((L - s0 - s1) / 3)
    for (let i = 1; i < n; i++) slab(metal, f, s0 + ((L - s0 - s1) * i) / n - 0.07, s0 + ((L - s0 - s1) * i) / n + 0.07, z - WH, z, 0.06, 0.14)
  }
  for (let k = 0; k < 10; k++) {
    if (k < 2) { ribbon([[-8.7, -25], [58.2, -25]], k); ribbon([[-8.7, 0.9], [-8.7, -25]], k) } // p2, p6
    else {
      ribbon([[28.4, -25], [58.2, -25]], k, 0.3) // p2, p5
      if (k > 0) {
        ribbon([[-17.5, 14.5], [-17.5, -11]], k) // p6
        ribbon([[-17.5, -11], [-8.7, -11]], k, 0.4, 0.2)
        ribbon([[0, 14.5], [-17.5, 14.5]], k, 0.6) // p3
        ribbon([[48.8, 2.6], [48.8, 9.2]], k, 0, 1.1) // p1
      }
    }
    ribbon([[58.2, -25], [58.2, -14.4]], k, 0.4, 0) // p4
  }
  // the four-bay grid on the south front, two storeys to a panel (p2, p5), and its narrow return (p6)
  {
    const f = edgeFace([-8.7, -25], [58.2, -25]), w = edgeFace([-8.7, -11], [-8.7, -25]), B = 9.05, x0 = 0.55, z0 = head(9) - WH - 0.5, z1 = head(1) - WH
    for (let b = 0; b <= 4; b++) slab(stone, f, x0 + b * B - 0.55, x0 + b * B + 0.55, SILL - 0.2, z1, 0, 0.4)
    for (let k = 2; k < 10; k++) {
      const z = head(k)
      if (k % 2 === 0) { slab(stone, f, 0, x0 + 4 * B + 0.55, z + 0.25, z + 1.2, 0, 0.35); slab(stone, w, 0.3, 14, z + 0.25, z + 1.2, 0, 0.35) }
      for (let b = 0; b < 4; b++) for (const e of [-1, 1]) {
        const s = x0 + (b + 0.5) * B + e * 2.05
        panel(win, f, s, 3.3, z - 2.85, z + 0.2)
        if (D) slab(metal, f, s - 0.06, s + 0.06, z - 2.85, z + 0.2, 0.06, 0.14)
      }
      for (const s of [2.4, 6.2, 10.0, 12.7]) panel(win, w, s, s > 12 ? 1.5 : 2.6, z - 2.85, z + 0.2)
    }
    slab(stone, f, 0, x0 + 4 * B + 0.55, z0 - 0.7, z0 + 0.2, 0, 0.35)
  }

  // ---------------------------------------------------------------- the glass fronts
  /** A curtain wall: glass, a dark line at every floor, and in the detail model the pair of finer ones between. */
  const curtain = (l: XY[], z0: number, z1: number) => {
    sheet(sky, l, z0, z1)
    for (let k = -1; k < 10; k++) {
      const z = head(k)
      if (z < z1 - 0.3 && z > z0 + 0.5) band(line, l, z - 0.13, z + 0.13, 0.06, 0.2)
      if (D) for (const e of [1.95, 2.7]) if (z - e < z1 - 0.2 && z - e > z0 + 0.3) band(line, l, z - e - 0.05, z - e + 0.05, 0.06, 0.13)
    }
  }
  const jamb = (l: XY[], w: number, z0: number, z1: number, end: boolean) => {
    const [a, b] = end ? [l[l.length - 2], l[l.length - 1]] : [l[0], l[1]], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    slab(metal, edgeFace(a, b), end ? L - w : 0, end ? L : w, z0, z1, 0, 0.3)
  }
  // the north block's curved front in its metal frame (p1, p3)
  curtain(CURVE, SILL + 0.8, 50.7)
  band(metal, CURVE, 50.6, 51.6, 0, 0.3)
  band(metal, CURVE, SILL, SILL + 0.9, 0, 0.3)
  jamb(CURVE, 1.1, SILL + 0.9, 50.6, false)
  jamb(CURVE, 0.9, SILL + 0.9, 50.6, true)

  // the glass tower: open wells in its roof, louvred cornice, frame on the north front
  const W: XY[] = [[28, -14], [53, -14.25], [53, 1.45], [50, 1.95], [44, 2.65], [36, 3.2], [28, 3.4]]
  const E: XY[] = [[53, -14.25], [63.2, -14.4], [66, -2.3], [61, -0.3], [56, 0.95], [53, 1.45]]
  block(metal, roof, W, SILL, 63.4, 64.2, 0.5)
  block(metal, roof, E, SILL, 58.6, 64.2, 0.7)
  curtain(FRONT, SILL + 0.8, 62.3)
  const EAST: XY[] = [[58.2, -14.33], [63.2, -14.4], [66, -2.3]]
  curtain(EAST, SILL + 0.8, 62.3)
  sheet(sky, [[28, -14], [58.2, -14.33]], 59.6, 62.3)
  const all: XY[] = [[28, -14], [63.2, -14.4], ...FRONT, [28, -14]]
  for (let i = 0; i < 3; i++) if (D || i !== 1) band(metal, all, 62.3 + i * 0.7, 62.7 + i * 0.7, 0, 0.35)
  if (D) for (const z of [60.3, 61.2]) band(line, [[28, -14], [58.2, -14.33]], z, z + 0.15, 0.06, 0.16)
  band(metal, FRONT.slice(0, 6), 59.6, 60.5, 0, 0.25)
  slab(metal, edgeFace(FRONT[5], FRONT[6]), 0, 0.9, 51, 60.5, 0, 0.25)
  jamb(FRONT, 0.9, SILL, 59.6, false)
  band(metal, [...EAST, ...FRONT.slice(1, 4)], SILL, SILL + 0.9, 0, 0.25)
  // the dark slot where the tower meets the north block (p1, p3)
  {
    const f = edgeFace([56, 0.95], [50, 1.95])
    panel(win, f, 4.6, 2.9, SILL + 0.9, 50.6, 0.24)
    if (D) for (let k = 2; k < 10; k++) slab(line, f, 3.2, 6, head(k) - 0.1, head(k) + 0.1, 0.24, 0.3)
  }
  // the plant floor west of it, with its band of louvres (p1, p3, p5)
  box(metal, 3.4, -13, 28.4, 1.1, 50, 63.7, roof) // its north wall runs down to the lower roof (p1)
  panel(line, edgeFace([28, 1.1], [3.4, 1.1]), 12.6, 23.4, 59.6, 61.7)
  if (D) for (let i = 1; i < 12; i++) slab(metal, edgeFace([28, 1.1], [3.4, 1.1]), 0.9 + i * 1.95 - 0.07, 0.9 + i * 1.95 + 0.07, 59.6, 61.7, 0.06, 0.13)
  panel(line, edgeFace([3.4, -13], [28, -13]), 12.4, 22, 59.1, 60.3)
  if (D) { box(metal, 43, -10.5, 45.8, -0.5, 63.4, 64.5); box(metal, 47, -10.5, 49.8, -0.5, 63.4, 64.5) }

  // ---------------------------------------------------------------- the lobby floor on the plaza (p1, p2)
  prism(win, null, offset(TOWER, -2.6), 7.9, SILL)
  prism(stone, null, offset(TOWER, -2.5), 0, 8.9)
  for (const [x, y] of [[64, -3.2], [62, -13], [58.6, -1.3], [52.4, 0.1]] as XY[]) lathe(metal, x, y, [[0.6, 0], [0.6, SILL]], D ? 16 : 10)
  {
    const f = edgeFace([-8.7, -25], [58.2, -25]), e = edgeFace([58.2, -25], [58.2, -14.4])
    for (let b = 0; b < 9; b++) panel(win, f, 23.2 + b * 4.75 + 2.4, 3.7, 8.6, 14.6)
    if (D) for (let b = 0; b < 9; b++) slab(metal, f, 23.2 + b * 4.75 + 0.55, 23.2 + b * 4.75 + 4.25, 12, 12.2, 0.06, 0.16)
    for (const s of [2.9, 7.6]) panel(win, e, s, 3.7, 8.6, 14.6)
    slab(stone, f, 22.6, 66.9, 15.2, SILL, 0, 0.3)
    slab(stone, e, 0, 10.6, 15.2, SILL, 0, 0.3)
  }

  // ---------------------------------------------------------------- the west wing and the raised hall on it
  block(stone, roof, [[-67.2, -12], [-17, -12], [-17, 7.9], [-27.4, 7.9], [-27.4, 14.4], [-67.2, 14.4]], 0, 16.6, 17.2)
  along(metal, roof, [[-12.6, 16.6], [2, 16.6], [2, 23.3], [-4.5, 22.2], [-12.6, 23.7]], -72.4, -44.6, [2, 3])
  along(metal, roof, [[2.8, 23.45], [2.8, 23.95], [-4.5, 22.75], [-13.4, 24.35], [-13.4, 23.85], [-4.5, 22.2]], -73.3, -43.8, [1, 2])
  box(stone, -72.4, -12.6, -44.6, 2, 0, 16.6)
  sheet(win, [[-44.6, -12.2], [-44.6, 1.6]], 17.4, 21.9) // p3
  if (D) for (let i = 1; i < 6; i++) slab(metal, edgeFace([-44.6, -12.2], [-44.6, 1.6]), i * 2.3 - 0.08, i * 2.3 + 0.08, 17.4, 21.9, 0.06, 0.16)

  // the two halls along the south side: stone below, glass above, a roof tilting up to the front (p2)
  const hall = (x0: number, x1: number, yb: number, front: number, low: number, back: number) => {
    const y0 = -39.4, yl = -18.5, dip = yb < yl ? low : undefined
    const at = (y: number) => (dip === undefined && y > yl ? low + ((y - yl) / (yb - yl)) * (back - low) : low + ((yl - y) / (yl + 40.6)) * (front - low))
    const pts = (lift: number, a: number, b: number): XY[] => (yb > yl ? [[b, at(b) + lift], [yl, low + lift], [a, at(a) + lift]] : [[b, at(b) + lift], [a, at(a) + lift]])
    along(metal, metal, [[y0, 8.5], [yb, 8.5], ...pts(-0.55, y0, yb)], x0 + 1.2, x1 - 1.2)
    const up = pts(0, -40.7, yb), dn = pts(-0.55, -40.7, yb).reverse()
    along(metal, roof, [...dn, ...up], x0, x1, yb > yl ? [3, 4] : [2])
    box(stone, x0 + 1.2, y0, x1 - 1.2, yb, 0, 8.5)
    const l: XY[] = [[x0 + 1.2, y0], [x1 - 1.2, y0]], f = edgeFace(l[0], l[1]), L = l[1][0] - l[0][0], top = at(y0) - 1.5
    sheet(sky, l, 9, top)
    slab(metal, f, 0, L, 12.6, 12.8, 0.06, 0.2)
    const n = Math.round(L / (D ? 3 : 6))
    for (let i = 0; i <= n; i++) slab(metal, f, Math.max(0, (L * i) / n - 0.12), Math.min(L, (L * i) / n + 0.12), 9, top, 0.06, 0.2)
    for (const [a, b] of [[[x1 - 1.2, y0], [x1 - 1.2, y0 + 12]]] as XY[][]) sheet(sky, [a, b], 9, 14.2)
  }
  hall(-77.7, -25.8, -12, 19.2, 15.1, 16.2)
  hall(-19.2, 13.9, -25, 18.3, 14.1, 0)
  box(stone, -26.9, -32.4, -18.2, -11, 0, 12.9, roof)
  sheet(sky, [[-26.4, -32.4], [-18.6, -32.4]], 9.2, 12)
  block(stone, roof, rect(-18.2, -25.5, -8, -10.5), 0, 16.7, 17.1)
  // the stone storey they stand on, its ledge towards the parking lot (lidar, p2)
  box(stone, -74, -42.6, 12.7, -39, 0, 8.6)
  box(stone, -26.5, -39.2, -18, -32, 0, 8.6)
  {
    const f = edgeFace([-74, -42.6], [12.7, -42.6])
    slab(stone, f, 0, 86.7, 8.1, 8.6, 0, 0.3)
    for (let i = 0; i < 9; i++) panel(win, f, 6 + i * 5.2, 3.2, 2, 5.6) // p2: dark openings between piers at the car park
  }

  const parts = [stone, metal, win, sky, roof, line]
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] + LIFT)
  return writeLod('ilm-skyline-center', 'Skyline Center', [
    { part: stone, material: finish('skyline-precast', 0xdccdb9) },
    { part: metal, material: finish('skyline-metal', 0xc2ccd4, 0.6) },
    { part: win, material: PALETTE.window },
    { part: sky, material: windowVariant(2, 0x8fb0cb) },
    { part: roof, material: finish('skyline-roof', 0xd9dcdc) },
    { part: line, material: finish('skyline-lines', 0x5f7a92) },
  ], { bearing: 354.5, height: 64, replaces: ['way/958652647'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
