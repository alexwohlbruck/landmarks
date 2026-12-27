/**
 * James Walker Nursing School Quarters, 1020 Rankin Street, Wilmington, North
 * Carolina, now the James A. Walker Apartments: procedural, CC0-1.0. Low and
 * detail GLBs. bun generators/ilm-james-walker-nursing-quarters.ts
 *
 * Identity: OSM way/1412571303 (unnamed, mapped 2025). The National Register
 * nomination (NH1181, 1988-89) puts it at the south-west corner of Rankin and
 * North 11th Streets, and its boundary survey draws this long block; p1 to p3
 * carry the address and the name board "James A. Walker Apartments". In use:
 * City of Wilmington papers of 2026 cover sprinklers and a renovation of its
 * flats for older residents, so windows and paint may change after 2026.
 * Nurses' home of the James Walker Memorial Hospital, 1921, the last of its
 * buildings; fourth storey 1945; lift tower at the rear 1968. All of it joins
 * above ground and is modelled.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 4.5: the front
 * faces -x, west; Rankin Street is to +y. Origin: the OSM outline's centroid.
 * The lidar lies 0.8 m west of the outline and 1.4 m further south, and shows
 * the lift tower and the south stair block the outline leaves out: followed.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurFlo_NOAA_14_2020, public domain), above the
 * lowest ground along the east side, 1.9: roof 16.0, parapet 16.6, plaques
 * 17.2, lift tower 16.7, stair block 15.4, all plan edges. The ground is 1.4
 * higher along the front, whose basement sinks into it.
 * PHOTO-SCALED (p2, camera solved on the lidar, good to about 0.2 m): every
 * window, pilaster, band, door and plaque of the front; p1 the north end.
 * ESTIMATED: how far steps and ramp stand out (1988 survey: 4.6 m for the
 * steps), the ramp's two flights from the rails p2 shows, basement windows
 * (p3 shows two, the shrubs hide the rest, so only those by the steps).
 * NO OPEN PHOTO: the east (rear) side, lift tower, and the south end, left
 * plain. The front of the stair block is blank brick in p2.
 *
 * Photos (evidence, Wikimedia Commons), 20 September 2009, all Sanfranman59, CC BY-SA 3.0:
 *  p1 https://commons.wikimedia.org/wiki/File:James_Walker_Nursing_School_Quarters_(Wilmington,_NC).JPG (north-west)
 *  p2 https://commons.wikimedia.org/wiki/File:James_Walker_Nursing_School_Quarters_(Wilmington,_NC)_2.JPG (west)
 *  p3 https://commons.wikimedia.org/wiki/File:James_Walker_Nursing_School_Quarters_(Wilmington,_NC)_3.JPG (north entrance)
 * Aerial: USGS NAIP (public domain): white roof.
 * Look-only: the nomination's photograph from the south-west, 1988,
 * https://files.nc.gov/ncdcr/nr/NH1181.pdf.
 * Left out: lettering, lattice diamonds, aerials, shrubs. The brown and red
 * brick is one colour, pulled light. Night: windows and doors lit; no
 * floodlight evidence.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, rect, prism, capRing, archShape, archBand, extrudeShape, flatShape, arc } from './sea-tacoma-union-station'
import { box, panel, slabRing, grow } from './nash-tennessee-state-capitol'
import { beam } from './ral-holy-name-of-jesus-cathedral'
import { writeLod, slab, parapet } from './ilm-federal-courthouse'

const XW = -6.6, XE = 4.9, S = -26.9, J = 22.5, N = 26.35, XN = 4.4 // J: where the solarium starts
const BASE = 2.8, CORN = 15.5, ROOF = 16.0, PAR = 16.6
const ROWS: [number, number][] = [[3.55, 5.65], [7.0, 8.9], [10.1, 12.05], [13.3, 15.25]]
const ENTRY = [5.3, -13.95]
const SINGLES = [20.65, 17.87, 15.09, 12.3, 9.5, 0.95, -1.87, -4.65, -7.43, -10.22, -17.68, -20.28, -22.88, -25.5]

async function build(D: boolean) {
  const brick = new Part(), trim = new Part(), roof = new Part(), win = new Part(), pale = new Part(), door = new Part()

  // -------------------------------------------------- masses
  const M = rect(XW, S, XE, J), SOL = rect(XW, J, XN, N)
  prism(brick, null, M, 0, CORN)
  prism(brick, null, SOL, 0, BASE)
  prism(pale, null, SOL, BASE, 12.75)
  prism(brick, null, SOL, 12.75, CORN)
  slabRing(brick, grow(M, 0.08), BASE - 0.12, BASE)
  // moulded metal cornice, round the solarium too; parapet on the main block only
  for (const r of [M, SOL]) {
    slabRing(trim, grow(r, 0.2), CORN, 15.75)
    slabRing(trim, grow(r, 0.5), 15.75, 16.02)
  }
  prism(trim, null, M, ROOF, PAR)
  parapet(trim, M, ROOF, PAR, 0.35)
  capRing(roof, grow(M, -0.3), ROOF + 0.03)
  capRing(roof, grow(SOL, 0.1), ROOF + 0.04)
  // south stair block and the 1968 lift tower
  const flat = (x0: number, y0: number, x1: number, y1: number, z: number) => {
    box(brick, x0, y0, x1, y1, 0, z - 0.12, null)
    box(trim, x0 - 0.06, y0 - 0.06, x1 + 0.06, y1 + 0.06, z - 0.12, z, roof)
  }
  flat(-2.0, -30.4, 5.8, S + 0.1, 15.4)
  flat(XE - 0.1, 0.8, 7.0, 4.7, 16.7)

  // -------------------------------------------------- the front (faces west, s = -y)
  const F: Face = { o: [XW, 0, 0], n: [-1, 0] }
  /** One or more sash lights in a white frame. */
  const sash = (f: Face, s: number, w: number, z0: number, z1: number, lights = 1, m = 0.16) => {
    slab(trim, f, s - w / 2, s + w / 2, z0, z1, 0, 0.06)
    const a = 0.09, l = (w - 2 * a - m * (lights - 1)) / lights
    for (let i = 0; i < lights; i++) {
      const c = s - w / 2 + a + l / 2 + i * (l + m), zm = (z0 + z1) / 2
      if (!D) { panel(win, f, c, l, z0 + a, z1 - a, 0.09); continue }
      panel(win, f, c, l, z0 + a, zm - 0.035, 0.09)
      panel(win, f, c, l, zm + 0.035, z1 - a, 0.09)
    }
    if (D) slab(trim, f, s - w / 2 - 0.06, s + w / 2 + 0.06, z0 - 0.1, z0, 0, 0.12) // sill
  }
  for (const [z0, z1] of ROWS) for (const y of SINGLES) sash(F, -y, 1.2, z0, z1)
  // soldier-course bands above and below the upper windows
  if (D) for (const z of [9.0, 9.85, 12.15, 13.0]) for (const [a, b] of z < 10 ? [[-J, -ENTRY[0] - 3.2], [-ENTRY[0] + 3.2, -ENTRY[1] - 3.2], [-ENTRY[1] + 3.2, -S]] : [[-J, -S]]) slab(brick, F, a, b, z, z + 0.22, 0, 0.05)

  for (const y of ENTRY) {
    const s = -y
    for (const i of [1, 2, 3]) sash(F, s, 2.75, ROWS[i][0], ROWS[i][1], 2, 0.34)
    // four flat pilasters with white capitals, on stone blocks
    const O = y > 0 ? 2.9 : 2.64, H = O + 0.3 // the south entrance is a little narrower
    for (const o of [-O, -1.72, 1.72, O]) {
      slab(brick, F, s + o - 0.27, s + o + 0.27, 2.6, 8.6, 0, 0.16)
      slab(pale, F, s + o - 0.36, s + o + 0.36, 2.25, 2.68, 0, 0.32)
      if (D) {
        extrudeShape(trim, F, [[s + o - 0.25, 8.58], [s + o + 0.25, 8.58], [s + o + 0.32, 9.02], [s + o - 0.32, 9.02]], 0, 0.24)
        slab(trim, F, s + o - 0.35, s + o + 0.35, 9.02, 9.16, 0, 0.32)
      } else slab(trim, F, s + o - 0.32, s + o + 0.32, 8.58, 9.16, 0, 0.26)
    }
    // the frieze left from the lost porticos, carrying the name board on the north one
    slab(trim, F, s - H, s + H, 9.15, 9.95, 0, 0.3)
    slab(trim, F, s - H - 0.15, s + H + 0.15, 9.95, 10.08, 0, 0.48)
    if (y > 0) slab(trim, F, s - 1.65, s + 1.65, 9.13, 9.95, 0, 0.4)
    // doorway: double doors, leaded sidelights, a fan in a round brick arch
    const Z0 = 2.95, SP = 5.75, R = 0.86
    slab(door, F, s - 1.36, s + 1.36, Z0, 5.45, 0, 0.1)
    slab(trim, F, s - 1.42, s + 1.42, 5.45, SP, 0, 0.18)
    extrudeShape(door, F, archShape(s, 2 * R, SP - 0.02, SP, D ? 14 : 8), 0, 0.08)
    if (D) {
      extrudeShape(brick, F, archBand(s, SP, R, R + 0.26, SP, 14), 0, 0.07)
      for (let i = 1; i < 6; i++) { const a = (i * Math.PI) / 6, c = Math.cos(a), q = Math.sin(a), r0 = 0.22, r1 = R - 0.05, t = 0.02; flatShape(trim, F, [[s + c * r0 + q * t, SP + q * r0 - c * t], [s + c * r1 + q * t, SP + q * r1 - c * t], [s + c * r1 - q * t, SP + q * r1 + c * t], [s + c * r0 - q * t, SP + q * r0 + c * t]], 0.1) }
      flatShape(trim, F, arc(s, SP, 0.22, 0, 180, 8), 0.1)
      slab(trim, F, s - 0.02, s + 0.02, Z0, 5.3, 0.1, 0.13)
      for (const g of [-1, 1]) slab(trim, F, s + g * 0.86 - 0.06, s + g * 0.86 + 0.06, Z0, 5.45, 0.1, 0.16)
    }
    for (const g of [-1, 1]) {
      panel(win, F, s + g * 1.12, 0.26, 3.5, 5.3, 0.13)
      panel(win, F, s + g * 0.42, 0.34, 3.85, 4.95, 0.13)
      sash(F, s + g * 2.25, 0.46, ROWS[0][0], ROWS[0][1])
      if (D) sash(F, s + g * 4.2, 1.2, 1.5, 2.3) // basement
    }
    // parapet plaque between scrolled brackets
    slab(trim, F, s - 1.95, s + 1.95, ROOF, 17.1, -0.36, 0.06)
    slab(trim, F, s - 2.05, s + 2.05, 17.1, 17.25, -0.42, 0.14)
    for (const g of [-1, 1]) extrudeShape(trim, F, [[s + g * 1.95, PAR - 0.05], [s + g * 1.95, 16.98], [s + g * 2.25, 16.95], [s + g * 2.7, 16.74], [s + g * 3.05, PAR - 0.05]], -0.3, 0.02)
    // steps up to a landing, between brick cheeks with pale copings
    const n = D ? 9 : 4, LX = XW - 1.4, L = 2.95, G = 1.2, W = 1.45
    box(pale, LX, y - W, XW + 0.1, y + W, 0, L)
    for (let i = 0; i < n; i++) box(pale, LX - (2.9 * (n - i)) / (n + 1), y - W, LX + 0.02, y + W, 0, G + ((L - G) * (i + 0.6)) / n)
    for (const g of [-1, 1]) {
      const ramp = y < 0 && g < 0 // the ramp comes in level over this cheek
      const a = y + g * W, b = y + g * (W + 0.6), y0 = Math.min(a, b), y1 = Math.max(a, b)
      for (const [x0, x1, z] of [[LX - 0.7, XW, ramp ? L - 0.16 : 2.6], [LX - 2.5, LX - 0.7, 1.95]]) {
        box(brick, x0, y0, x1, y1, 0, z, null)
        box(pale, x0 - 0.05, y0 - 0.05, x1 + 0.05, y1 + 0.05, z, z + 0.16)
      }
      if (D) { if (!ramp) beam(trim, [XW - 0.1, y + g * W, L + 0.95], [LX, y + g * W, L + 0.95], 0.03, -0.03, 0.03); beam(trim, [LX, y + g * W, L + 0.95], [LX - 2.6, y + g * W, G + 1.0], 0.03, -0.03, 0.03); for (const [x, z] of [[LX, L], [LX - 2.6, G]]) box(trim, x - 0.03, y + g * W - 0.03, x + 0.03, y + g * W + 0.03, z - 0.1, z + 1.0) }
    }
  }
  // ramp to the south door: out along the lawn, back along the wall
  {
    const y0 = ENTRY[1] - 2.0, y1 = S + 0.6, xa = XW - 1.5, xb = XW - 3.0, lo = 1.45, mid = 2.25, hi = 2.95
    const flight = (x0: number, x1: number, za: number, zb: number) => {
      const r: XY[] = [[-y0, 0], [-(y1 + 1.4), 0], [-(y1 + 1.4), zb], [-y0, za]]
      extrudeShape(pale, { o: [x1, 0, 0], n: [-1, 0] }, r, 0, x1 - x0)
      flatShape(pale, { o: [x1, 0, 0], n: [1, 0] }, r.map(([s, z]): XY => [-s, z]), 0)
    }
    flight(xa, XW - 0.15, hi, mid)
    flight(xb, xa - 0.05, lo, mid)
    box(pale, xb, y1, XW - 0.15, y1 + 1.4, 0, mid)
    if (D) for (const [x, za, zb] of [[xa, hi, mid], [xb + 0.05, lo, mid]]) {
      for (const h of [0.5, 0.95]) beam(trim, [x, y0, za + h], [x, y1 + 1.4, zb + h], 0.03, -0.03, 0.03)
      for (let i = 0; i <= 5; i++) { const t = i / 5, z = za + (zb - za) * t, y = y0 + (y1 + 1.4 - y0) * t; box(trim, x - 0.03, y - 0.03, x + 0.03, y + 0.03, z - 0.05, z + 0.95) }
    }
  }

  // -------------------------------------------------- solarium: three glazed storeys under a brick one
  const E: Face = { o: [XN, N, 0], n: [0, 1] } // s runs west from the north-east corner
  const W3: [number, number][] = [[3.6, 5.4], [6.85, 8.5], [10.05, 11.7]]
  const bay = (f: Face, s: number, w: number, single: boolean) => W3.forEach(([z0, z1], i) => {
    if (single && i) {
      slab(brick, f, s - w / 2, s + w / 2, z0 - 0.1, z1 + 0.15, 0, 0.03)
      sash(f, s, 1.05, z0, z1 + 0.1)
    } else sash(f, s, w, z0, z1, 3)
    if (D) slab(trim, f, s - w / 2 + 0.08, s + w / 2 - 0.08, z0 - 0.75, z0 - 0.25, 0, 0.03) // cream spandrel
  })
  bay(F, -24.42, 2.95, false)
  sash(F, -24.42, 1.2, ROWS[3][0], ROWS[3][1])
  for (const s of [2.0, 5.5, 9.0]) { bay(E, s, 2.95, s === 5.5); sash(E, s, 1.05, ROWS[3][0], ROWS[3][1]) }
  for (const s of [0.24, 10.76]) slab(pale, E, s - 0.24, s + 0.24, 12.75, 15.45, 0, 0.1)
  if (D) for (const s of [0.24, 3.75, 7.25, 10.76]) slab(pale, E, s - 0.2, s + 0.2, BASE, 12.75, 0, 0.08)
  for (const y of [N - 0.24, J + 0.24]) slab(pale, F, -y - 0.24, -y + 0.24, 12.75, 15.45, 0, 0.1)

  await writeLod('ilm-james-walker-nursing-quarters', 'James Walker Nursing School Quarters', [
    { part: brick, material: finish('walker-brick', 0xa67669) },
    { part: trim, material: finish('walker-white', 0xf1eee6) },
    { part: roof, material: finish('walker-roof', 0xdcdedd) },
    { part: win, material: PALETTE.window },
    { part: pale, material: finish('walker-render', 0xc9d2d0) },
    { part: door, material: { ...PALETTE.entrance, color: 0xf8efd9 } },
  ], { bearing: 4.5, height: 17.25, replaces: ['way/1412571303'] }, D)
}

if (import.meta.main) { await build(false); await build(true) }
