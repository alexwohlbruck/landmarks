/**
 * Wilmington Convention Center, 10 Convention Center Drive (Nutt Street),
 * Wilmington, NC (opened 2010). Low and detail models, procedural, CC0-1.0.
 *   bun generators/ilm-convention-center.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5.5 (354.5).
 * The code works in a survey frame about -77.95135, 34.24255 with heights
 * above the lidar's ground_min; OX, OY and LIFT move it to the placement
 * (-77.95124, 34.242667) and to y = 0, the lowest ground at the north-east.
 * Elevation 0.
 *
 * IDENTITY. OSM way/683439741, one outline, no parts. The parking deck
 * (way/591941304) stands against its south side and the Embassy Suites
 * (way/683439740) a metre off its south-west wing: separate buildings, not
 * modelled. A low link (roof 8.7 m) joins the hotel to the west wall; it is
 * not in OSM, no photo shows it, and it is left out.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid: every
 * wall, the brick ring's parapet (11.0), the white tier (13.0), the curved
 * hall roof (13.4 to 16.3), each canopy (9.3) and mast (13.3; 16 to 19.3 at
 * the porches) on all three open sides, the porches' saw-tooth fronts, the
 * terrace, the ramp, the roof plant. Raw points come back from the porch
 * fronts at every height and from the floor behind them: they are glass.
 * SCALED from photo c1 with a camera fitted to six lidar corners (6 px worst
 * error): the stone base and bands, the canopy fascia, mullions, transoms,
 * doors, mast brackets and the logo.
 * ESTIMATED: the river and west fronts are in no open photo. The lidar shows
 * the same parapet, canopies, masts and bay lengths there as on Nutt Street,
 * so they repeat its brick, bands and glass; doors are not drawn on them.
 * The porches' mullions are plain. The south walls are blank.
 * LEFT OUT: the name in letters (not a famous sign), palms and hedges, street
 * lamps, lightning rods, the panel joints, small stubs of canopy by the porches.
 *
 * Photo (evidence):
 *  c1 "Wilmington Convention Center.jpg", Indy beetle, CC0, 23 July 2026:
 *     the Nutt Street front from the south-east
 *     https://commons.wikimedia.org/wiki/File:Wilmington_Convention_Center.jpg
 * Aerial: NC Orthoimagery Program, NC Center for Geographic Information and
 *  Analysis / NC 911 Board (state orthophoto): the plan, white roofs, porches
 *     https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * Night: windows glow; the walls are unlit (no night photo found).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, rect, prism, lathe } from './sea-tacoma-union-station'
import { box, grow, slabRing, quadO } from './nash-tennessee-state-capitol'
import { writeLod, slab, edgeFace } from './ilm-federal-courthouse'
import { block, along } from './ilm-skyline-center'
import { Pen, strokes } from './lettering'

const OX = 11.3, OY = 12, LIFT = -2.2
const G = 2.2, FLOOR = 3.3, RAMP = 2.85 // the lowest ground, the terrace, the ramp's foot
const X0 = -57.6, X1 = 80.2, Y0 = -18.2, Y1 = 40.7 // the brick ring's outer walls

function build(D: boolean) {
  const brick = new Part(), white = new Part(), stone = new Part(), win = new Part(), roof = new Part(), blue = new Part()

  // ---------------------------------------------------------------- the brick ring
  const ring: XY[] = [[X0, Y0], [-23.6, Y0], [-23.6, -9.6], [-14.8, -9.6], [-14.8, -12.4], [74.2, -12.4], [74.2, -9.4], [75.2, -9.4], [75.2, -4], [X1, -4], [X1, Y1], [X0, Y1]]
  prism(brick, null, ring, G, 10.73)
  block(white, roof, grow(ring, 0.08), 10.73, 10.55, 11.02, 0.8)
  const east = edgeFace([X1, -4], [X1, Y1]), north = edgeFace([X1, Y1], [X0, Y1]), west = edgeFace([X0, Y1], [X0, Y0]), ret = edgeFace([75.2, -4], [X1, -4])
  for (const [f, L] of [[east, Y1 + 4], [north, X1 - X0], [west, Y1 - Y0], [ret, X1 - 75.2]] as [Face, number][]) {
    slab(stone, f, 0, L, G, 3.88, 0, 0.07)
    slab(stone, f, 0, L, 6.95, 7.16, 0, 0.05)
    slab(stone, f, 0, L, 8.58, 8.79, 0, 0.05)
  }

  // ---------------------------------------------------------------- the white tier and the curved hall
  block(white, roof, rect(-44.2, -4.2, -13, 33.8), 10.5, 11.8, 13, 0.6)
  block(white, roof, rect(63, -4.2, 75.3, 35.1), 10.5, 11.85, 13, 0.6)
  box(white, 74.7, -9.4, 75.32, -4, G, 13) // the panelled wall beside the loading court (c1)
  const top: XY[] = [[34.8, 15.85], [33, 16.0], [30, 16.17], [25.5, 16.3], [21, 16.28], [15, 16.03], [9, 15.5], [3, 14.7], [-1, 13.95], [-4.2, 13.4]]
  along(white, roof, [[-4.2, 10.5], [34.8, 10.5], ...top], -13.6, 63.7, top.slice(1).map((_, i) => i + 2))
  // plant on the low roof behind the hall
  box(roof, 17.2, -10.4, 29.6, -6.3, 10.5, 15.1)
  if (D) for (const [x0, y0, x1, y1, z] of [[-10.8, -11, -9.2, -4.6, 12.9], [-4.8, -11, -3.2, -4.6, 12.9], [1.2, -9.8, 2.8, -4.6, 12.7], [40.2, -7, 42.2, -4.6, 12.3], [49.2, -9, 51.2, -4.6, 13.2], [59.2, -7.6, 62.8, -4.6, 12.7]]) box(roof, x0, y0, x1, y1, 10.5, z)

  // ---------------------------------------------------------------- the glazed bays under their canopies (c1)
  /** s0..s1 along the face is the canopy; the glass stands in from each end. `doors` are [centre, width, leaves]. */
  const bay = (f: Face, s0: number, s1: number, doors: [number, number, number][] = []) => {
    const g0 = s0 + 0.15, g1 = s1 - 0.6, d = 0.8, zb = 3.42, zt = 7.95
    slab(win, f, g0, g1, zb, zt, 0, d)
    slab(stone, f, g0 - 0.05, g1 + 0.05, G, zb, 0, d + 0.06)
    for (const s of [g0 + 0.17, g1 - 0.17]) slab(white, f, s - 0.19, s + 0.19, zb, zt, 0.45, d + 0.08)
    // the canopy: a deep white fascia with a lip round its roof
    slab(white, f, s0, s1, 7.9, 8.82, 0, 1.3)
    slab(white, f, s0, s1, 8.82, 9.3, 1.0, 1.3)
    for (const [a, b] of [[s0, s0 + 0.3], [s1 - 0.3, s1]]) slab(white, f, a, b, 8.82, 9.3, 0, 1.0)
    if (D) {
      slab(white, f, s0 - 0.06, s1 + 0.06, 9.08, 9.34, 1.0, 1.37)
      slab(roof, f, s0 + 0.02, s1 - 0.02, 8.66, 8.7, 1.25, 1.31) // the shadow line under the lip
    }
    const L = g1 - g0 - 0.7, n = Math.max(1, Math.round(L / (D ? 1.52 : 4.6))), w = D ? 0.06 : 0.11
    for (let i = 1; i < n; i++) {
      const s = g0 + 0.35 + (i * L) / n
      if (D && doors.some(([c, dw]) => Math.abs(s - c) < dw / 2 + 2 * w)) slab(white, f, s - w, s + w, 6.47, zt, d, d + 0.07) // mullions stop over a door
      else slab(white, f, s - w, s + w, zb, zt, d, d + 0.07)
    }
    if (D) for (const z of [6.97, 7.35]) slab(white, f, g0 + 0.35, g1 - 0.35, z - 0.05, z + 0.05, d, d + 0.06)
    else slab(white, f, g0 + 0.35, g1 - 0.35, 7.02, 7.3, d, d + 0.06)
    if (D) slab(white, f, g0 + 0.35, g1 - 0.35, zb, zb + 0.12, d, d + 0.06)
    if (D) for (const [c, dw, leaves] of doors) doorway(f, c, dw, leaves)
  }
  /** White-framed glass doors. */
  const doorway = (f: Face, s: number, w: number, leaves: number) => {
    const d = 0.8, z1 = 5.86
    slab(white, f, s - w / 2, s + w / 2, 6.37, 6.47, d, d + 0.08)
    slab(white, f, s - w / 2, s + w / 2, z1 - 0.06, z1 + 0.12, d, d + 0.1)
    slab(white, f, s - w / 2, s + w / 2, zDoor, zDoor + 0.25, d, d + 0.1)
    for (let i = 0; i <= leaves; i++) { const c = s - w / 2 + (i * w) / leaves; slab(white, f, c - 0.1, c + 0.1, zDoor, z1, d, d + 0.1) }
  }
  const zDoor = 3.42
  /** A mast standing just off the wall, with its outrigger and wall brackets. */
  const mast = (f: Face, s: number, z1 = 13.3, d = 0.4) => {
    const x = f.o[0] + f.n[0] * d - f.n[1] * s, y = f.o[1] + f.n[1] * d + f.n[0] * s
    lathe(white, x, y, [[D ? 0.15 : 0.24, G], [D ? 0.15 : 0.24, z1]], D ? 10 : 6)
    const cap = Array.from({ length: D ? 10 : 6 }, (_, i): V3 => { const a = (i * 2 * Math.PI) / (D ? 10 : 6), r = D ? 0.15 : 0.24; return [x + r * Math.cos(a), y + r * Math.sin(a), z1] })
    white.cap(cap, true)
    if (D && z1 < 14) {
      slab(white, f, s - 0.05, s + 0.05, 10.76, 10.86, d, d + 1.5)
      for (const z of [5.41, 6.19, 7.07]) slab(white, f, s - 1.75, s, z - 0.15, z + 0.15, 0, 0.42)
    }
  }
  const E = (y: number) => y + 4, N = (x: number) => X1 - x, W = (y: number) => Y1 - y
  bay(east, E(2.9), E(9.2), [[E(3.85), 0.95, 1]])
  bay(east, E(11.9), E(27.6), [[E(19.4), 1.85, 2]])
  bay(east, E(29.7), E(39.9), [[E(34.8), 5.6, 6]])
  mast(east, E(10.6)); mast(east, E(28.7))
  for (const [a, b] of [[44.6, 60.5], [35.8, 42.4], [17.7, 33.5], [8.2, 15.2], [-10.6, 5.6], [-56.4, -45.3]]) bay(north, N(b), N(a))
  for (const x of [78, 61.7, 43.4, 34.6, 16.2, 7, -12, -44.2]) mast(north, N(x))
  for (const [a, b] of [[29, 39.2], [20.2, 28.2], [-2.2, 19.2], [-17.7, -7.8]]) bay(west, W(b), W(a))

  // ---------------------------------------------------------------- the glazed porches on the river side
  /** Panels run west to east, each front swinging back to the south; `z` is its top. */
  const porch = (x0: number, x1: number, panels: { a: XY; b: XY; z: number }[]) => {
    const front: XY[] = []
    for (const p of [...panels].reverse()) front.push(p.b, p.a)
    const r: XY[] = [[x0, 37.7], [x1, 37.7], ...front]
    prism(stone, null, r, G, FLOOR + 0.1)
    prism(win, null, r, FLOOR + 0.1, 11.4)
    block(white, roof, grow2(r), 11.4, 12, 12.5, 0.4)
    box(white, x0 - 0.08, 37.6, x1 + 0.08, Y1 + 0.1, 10.5, 11.45) // wall, not glass, where it rises from the brick ring's roof
    for (const { a, b, z } of panels) {
      const f = edgeFace(b, a), L = Math.hypot(a[0] - b[0], a[1] - b[1]) // seen from the river, s runs east to west
      if (z > 12.8) slab(white, f, 0, L, 11.4, z, -0.4, 0.1)
      const n = D ? Math.round(L / 1.6) : 3, w = D ? 0.07 : 0.12
      for (let i = 0; i <= n; i++) { const s = Math.min(L - w, Math.max(w, (i * L) / n)); slab(white, f, s - w, s + w, FLOOR + 0.1, 11.4, 0, 0.1) }
      for (const zz of D ? [5.95, 8.6] : [7.3]) slab(white, f, 0, L, zz - w, zz + w, 0, 0.09)
    }
    for (const f of [edgeFace([x0, front[front.length - 1][1]], [x0, Y1]), edgeFace([x1, Y1], [x1, front[0][1]])]) for (const zz of D ? [5.95, 8.6] : [7.3]) {
      const L = f.n[0] < 0 ? front[front.length - 1][1] - Y1 : front[0][1] - Y1
      slab(white, f, 0, L, zz - 0.1, zz + 0.1, 0, 0.08)
    }
  }
  porch(-41.4, -14.7, [{ a: [-41.4, 45.2], b: [-33.6, 43.9], z: 14.1 }, { a: [-33.6, 45.1], b: [-25, 43.8], z: 13.35 }, { a: [-25, 45], b: [-14.7, 43.9], z: 12.6 }])
  porch(64.7, 74.5, [{ a: [64.7, 44.5], b: [74.5, 43.3], z: 12.6 }])
  // their taller masts
  for (const [x, y, z] of [[-41.95, 44.8, 19.3], [-33.4, 45.25, 18.6], [-24.8, 45.15, 17], [64.2, 44.2, 17.7]]) mast(north, N(x), z, y - Y1)

  // ---------------------------------------------------------------- the raised terrace round the north-east corner, its ramp and rails
  slabRing(stone, [[79, 2.5], [82.3, 2.5], [82.3, 33], [83.4, 33], [83.4, 42.6], [64, 42.6], [64, 43.3], [-14.5, 43.3], [-14.5, 40], [79, 40]], G, FLOOR)
  const [rx0, rx1, ry0, ry1] = [82.3, 84, 23, 33]
  quadO(stone, [rx0, ry0, RAMP], [rx1, ry0, RAMP], [rx1, ry1, FLOOR], [rx0, ry1, FLOOR], [0, 0, 1])
  quadO(stone, [rx1, ry0, G], [rx1, ry1, G], [rx1, ry1, FLOOR], [rx1, ry0, RAMP], [1, 0, 0])
  quadO(stone, [rx0, ry0, G], [rx1, ry0, G], [rx1, ry0, RAMP], [rx0, ry0, RAMP], [0, -1, 0])
  quadO(stone, [rx0, ry1, G], [rx1, ry1, G], [rx1, ry1, FLOOR], [rx0, ry1, FLOOR], [0, 1, 0])
  if (D) {
    const rail = (a: XY, b: XY, za = FLOOR, zb = FLOOR) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.6)), t = 0.05
      const at = (k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, za + (zb - za) * k]
      for (let i = 0; i <= n; i++) { const [x, y, z] = at(i / n); box(white, x - t, y - t, x + t, y + t, z - 0.1, z + 0.95) }
      for (const h of [0.5, 0.95]) {
        const A = at(0), B = at(1), nx = -(b[1] - a[1]) / L * t, ny = (b[0] - a[0]) / L * t
        const c = (P: V3, s: number, dz: number): V3 => [P[0] + nx * s, P[1] + ny * s, P[2] + h + dz]
        quadO(white, c(A, 1, t), c(B, 1, t), c(B, -1, t), c(A, -1, t), [0, 0, 1])
        quadO(white, c(A, 1, -t), c(B, 1, -t), c(B, -1, -t), c(A, -1, -t), [0, 0, -1])
        quadO(white, c(A, 1, -t), c(B, 1, -t), c(B, 1, t), c(A, 1, t), [nx, ny, 0])
        quadO(white, c(A, -1, -t), c(B, -1, -t), c(B, -1, t), c(A, -1, t), [-nx, -ny, 0])
      }
    }
    rail([82.2, 2.6], [82.2, 32.9]); rail([82.2, 2.6], [80.4, 2.6])
    rail([83.9, ry0], [83.9, ry1], RAMP, FLOOR); rail([83.3, 33.1], [83.3, 40.5])
    rail([-14.2, 43.2], [63.9, 43.2])
  }

  // ---------------------------------------------------------------- the logo: four blue waves on the brick (c1)
  for (const [u0, u1, z] of [[-1.25, 1, 8.42], [-2.1, 0.3, 8.1], [-1.45, 0.85, 7.72], [-1.8, 0.6, 7.36]]) {
    const pen = new Pen()
    pen.moveTo([u0, z + 0.12]).quadTo([(u0 + u1) / 2, z - 0.16], [u1, z + 0.04], D ? 8 : 4)
    strokes(blue, pen.paths, { width: D ? 0.23 : 0.25, depth: 0.14, place: (u, v, w) => [X1 + 0.02 + w, u, v] })
  }

  const parts = [brick, white, stone, win, roof, blue]
  for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= OX; p.pos[i + 1] = Math.max(0, p.pos[i + 1] + LIFT); p.pos[i + 2] += OY }
  return writeLod('ilm-convention-center', 'Wilmington Convention Center', [
    { part: brick, material: finish('convention-brick', 0xa9675a) },
    { part: white, material: finish('convention-white', 0xeeefec) },
    { part: stone, material: finish('convention-stone', 0xd9cfba) },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('convention-roof', 0xe3e5e3) },
    { part: blue, material: finish('convention-blue', 0x4f86bd) },
  ], { bearing: 354.5, height: 17.1, replaces: ['way/683439741'] }, D)
}
/** The porch's roof edge stands 0.1 m out from its glass, except at the back. */
function grow2(r: XY[]): XY[] {
  return r.map(([x, y]): XY => [x, y > 40 ? y + 0.1 : y])
}
if (import.meta.main) { await build(false); await build(true) }
