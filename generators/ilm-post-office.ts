/**
 * Wilmington Post Office, 152 North Front Street, Wilmington, NC (1936-37),
 * a Georgian Revival post office under a columned lantern: low and detail
 * models, procedural, CC0-1.0.
 *   bun generators/ilm-post-office.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5.4 (354.6).
 * Origin -77.94834, 34.23731, in the block's middle. The front faces west, to
 * Front Street. Heights below, and the constants, are from the Front Street
 * lawn (lidar 2.0 m over its box minimum); the ground rises 0.4 m to the back.
 * The bare-earth terrain has a hollow at basement level under the building,
 * and the map stands a model on the lowest ground under it, so y = 0 is that
 * hollow: LIFT raises everything by its depth and the base runs down to it.
 * Elevation 0.
 *
 * IDENTITY. OSM way/593927066 ("Wilmington Post Office"). National Register,
 * Wilmington Historic District, 2003 additional documentation, inventory no.
 * 1026 (https://files.nc.gov/ncdcr/nr/NH2548.pdf): "U.S. Post Office and
 * Federal Building", 152 North Front Street, 1936-1937, "monumental, 2-story,
 * hip roof, brick building has a recessed, double-height entry bay faced w/
 * stone. Colossal columns are set in antis between colossal pilasters ...
 * capped by a columned lantern". It replaced the post office of 1891, the one
 * in older pictures.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid: the
 * three hip-roofed ranges round a court roofed at 7.8 m, eaves 12.1 m and
 * ridges 14.8 m, the court's low south wall (10 m), the two flat back blocks
 * (8.1 and 5.2 m), two chimneys, the plant house on the court side of the front
 * range, and the lantern (rim 20.6 m, drum 22.5 m, vane 26.1 m), so it was
 * still standing in 2020. The lidar walls lie 0.7 m west of the OSM outline
 * and are followed.
 * SCALED from p1 and p3 against those heights: window sizes and rows, the
 * recess, columns and pilasters, stone base, entablature, stairs, the
 * lantern's stages. From p2: the north side (a door and one bay in the front
 * range, six bays, one bay).
 * ESTIMATED: the recess's depth; the south ends of the two ranges, given the
 * windows of the north ends. No photo shows the south or the east side: the
 * court's south wall, the back range and the back blocks are left plain.
 * LEFT OUT: the frieze's incised name, capital leaves, glazing bars beyond
 * the sash rails, flagpole and lawn lamps (off the building), planting. The
 * second window from the north on each floor of the front is bricked up in
 * p1 and drawn so.
 *
 * Photos (evidence):
 *  p1 "U.S. Post Office, Wilmington, NC IMG 4277.JPG", Billy Hathorn, CC BY-SA
 *     3.0, Wikimedia Commons: the west front
 *  p2 "Post office, Wilmington, N. C.", Tichnor Brothers postcard 73302, about
 *     1937-45, Boston Public Library, "no known copyright restrictions",
 *     https://www.digitalcommonwealth.org/search/commonwealth:8c97nj75k:
 *     north-west, above
 *  p3 https://www.flickr.com/photos/bz3rk/10566702345/, James Willamor,
 *     CC BY-SA 2.0: west, from across the river
 * The columns and pilasters are drawn a shade paler than the wall behind, which
 * stands in the recess's shade in p1 and p3.
 * Night: windows and the entrance glow; no night photo was found, so the
 * lantern stays unlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, rect, arc, extrudeShape, lathe, disc } from './sea-tacoma-union-station'
import { box, grow, slabRing, panel, column, quadO, triO } from './nash-tennessee-state-capitol'
import { writeLod, slab, parapet } from './ilm-federal-courthouse'

const EAVE = 12.1, RIDGE = 14.8, ENT = 10.65, BASE = 1.6, FLOOR = 1.3
/** The three ranges' walls: x0, y0, x1, y1. */
type Box = [number, number, number, number]
const FRONT: Box = [-34.4, -17.8, -25.6, 18.1], BACK: Box = [-1.0, -17.8, 7.7, 18.1], NORTH: Box = [-25.6, 7.4, -1.0, 16.6]
const C = 0.15 // the front's centre line
const HALF = 5.35, DEEP = 1.5 // the entrance recess
const LIFT = 1.95 // the lawn above the hollow under the building (tools/terrain.ts)
const LX = -29.9 // the lantern, on the front ridge

/** A hipped roof over a rectangle; its ridge runs along the longer side. */
function hip(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const w = (x1 - x0) / 2, m = (x0 + x1) / 2, a: V3 = [m, y0 + w, z1], b: V3 = [m, y1 - w, z1], h = z1 - z0
  quadO(p, [x0, y0, z0], [x0, y1, z0], b, a, [-h, 0, w]); quadO(p, [x1, y0, z0], [x1, y1, z0], b, a, [h, 0, w])
  triO(p, [x0, y0, z0], [x1, y0, z0], a, [0, -h, w]); triO(p, [x0, y1, z0], [x1, y1, z0], b, [0, h, w])
}

function build(D: boolean) {
  const brick = new Part(), stone = new Part(), white = new Part(), roof = new Part(), win = new Part(), door = new Part()

  // ---------------------------------------------------------------- walls, stone base, entablature
  const [fx0, fy0, fx1, fy1] = FRONT
  const notch: XY[] = [[fx0, fy0], [fx1, fy0], [fx1, fy1], [fx0, fy1], [fx0, C + HALF], [fx0 + DEEP, C + HALF], [fx0 + DEEP, C - HALF], [fx0, C - HALF]]
  prism(brick, null, notch, BASE, ENT)
  for (const r of [BACK, NORTH]) prism(brick, null, rect(...r), BASE, ENT)
  for (const r of [FRONT, BACK, NORTH]) {
    const ring = rect(...r)
    slabRing(stone, grow(ring, 0.1), 0, r === FRONT ? FLOOR : BASE)
    slabRing(stone, grow(ring, 0.08), ENT, 11.35, null)
    slabRing(stone, grow(ring, 0.3), 11.35, 11.7)
    slabRing(stone, grow(ring, 0.62), 11.7, EAVE, null)
    if (D) slabRing(stone, grow(ring, 0.16), ENT + 0.22, ENT + 0.3)
  }
  prism(stone, stone, grow(notch, 0.1), FLOOR, BASE)

  // ---------------------------------------------------------------- roofs: where the ranges cross, the higher slope shows
  hip(roof, fx0 - 0.62, fy0 - 0.62, fx1 + 0.62, fy1 + 0.62, EAVE, RIDGE)
  hip(roof, BACK[0] - 0.62, BACK[1] - 0.62, BACK[2] + 0.62, BACK[3] + 0.62, EAVE, RIDGE)
  {
    const y0 = NORTH[1] - 0.62, y1 = NORTH[3] + 0.62, m = (y0 + y1) / 2, a = (fx0 + fx1) / 2, b = (BACK[0] + BACK[2]) / 2, z = RIDGE - 0.08, h = z - EAVE
    quadO(roof, [a, y0, EAVE], [b, y0, EAVE], [b, m, z], [a, m, z], [0, -h, m - y0])
    quadO(roof, [a, y1, EAVE], [b, y1, EAVE], [b, m, z], [a, m, z], [0, h, m - y0])
  }
  // chimneys and the plant house (lidar; the north chimney is in p2)
  for (const [x, y, z] of [[-26.3, 10.1, 16.1], [7.3, -15.2, 16.2]]) {
    box(brick, x - 0.6, y - 1, x + 0.6, y + 1, 12, z, null)
    box(stone, x - 0.7, y - 1.1, x + 0.7, y + 1.1, z - 0.2, z + 0.05)
  }
  box(roof, -29.4, -12.1, -25.2, -7.6, 12, 14.6)

  // ---------------------------------------------------------------- the court and the two back blocks (lidar; plain)
  {
    const y0 = -16.7, court = rect(fx1 - 0.2, y0, BACK[0] + 0.2, 8)
    prism(brick, null, court, BASE, 9.75); slabRing(stone, grow(court, 0.1), 0, BASE)
    box(stone, fx1, y0 - 0.12, BACK[0], y0 + 0.45, 9.7, 10)
    slab(brick, { o: [BACK[0], y0 + 0.4, 0], n: [0, 1] }, 0, BACK[0] - fx1, 7.8, 9.7, -0.1, 0)
    capRing(roof, rect(fx1 - 0.2, y0 + 0.4, BACK[0] + 0.2, 8), 7.8)
    const b1 = rect(7.6, -14.7, 15.2, 14.8), b2 = rect(15.1, -12.8, 21.2, 13.2)
    for (const [r, z] of [[b1, 8.35], [b2, 5.4]] as [XY[], number][]) {
      prism(brick, null, r, 0, z); if (!D) capRing(brick, r, 0, false); parapet(stone, r, z - 0.25, z, 0.35); capRing(roof, grow(r, -0.35), z - 0.25)
      if (D) slabRing(stone, grow(r, 0.06), 0, 0.6)
    }
  }

  // ---------------------------------------------------------------- windows
  /** A window: white frame, glass, sash rails; `trim` adds a sill, or a sill and a head (the upper windows have none, p1). */
  const sash = (f: Face, s: number, w: number, z0: number, z1: number, d: number, trim: 'none' | 'sill' | 'both' = 'both') => {
    if (trim !== 'none') {
      if (trim === 'both') slab(stone, f, s - w / 2 - 0.22, s + w / 2 + 0.22, z1, z1 + 0.3, d, d + 0.08)
      slab(stone, f, s - w / 2 - 0.18, s + w / 2 + 0.18, z0 - 0.22, z0, d, d + 0.12)
    }
    if (!D) { panel(win, f, s, w - 0.05, z0, z1, d + 0.05); return }
    panel(white, f, s, w, z0, z1, d + 0.03)
    panel(win, f, s, w - 0.24, z0 + 0.12, z1 - 0.12, d + 0.055)
    const n = z1 - z0 > 2.5 ? 3 : 2
    for (let k = 1; k < n; k++) { const z = z0 + ((z1 - z0) * k) / n; panel(white, f, s, w - 0.24, z - 0.05, z + 0.05, d + 0.085) }
    panel(white, f, s, 0.07, z0 + 0.12, z1 - 0.12, d + 0.08)
  }
  const pair = (f: Face, s: number) => {
    slab(stone, f, s - 0.95, s + 0.95, BASE, 2.05, 0, 0.1) // the stone apron under the tall window (p1)
    sash(f, s, 1.6, 2.1, 5.85, 0); sash(f, s, 1.6, 8.4, 10.05, 0, 'sill')
  }
  const west: Face = { o: [fx0, fy1, 0], n: [-1, 0] } // s runs south from the north corner
  const m = fy1 - C
  pair(west, m - 13.8)
  for (const e of [9.4, 13.8]) pair(west, m + e)
  { // the bricked-up bay: its lower head, upper sill and apron remain
    const s = m - 9.4
    slab(stone, west, s - 0.95, s + 0.95, BASE, 2.05, 0, 0.1)
    for (const [a, b] of [[5.85, 6.15], [8.18, 8.4]]) slab(stone, west, s - 1.02, s + 1.02, a, b, 0, 0.09)
  }
  const fn: Face = { o: [fx1, fy1, 0], n: [0, 1] }, fs: Face = { o: [fx0, fy0, 0], n: [0, -1] }
  const bn: Face = { o: [BACK[2], fy1, 0], n: [0, 1] }, bs: Face = { o: [BACK[0], fy0, 0], n: [0, -1] }, nn: Face = { o: [NORTH[2], NORTH[3], 0], n: [0, 1] }
  const mid = (fx1 - fx0) / 2, bm = (BACK[2] - BACK[0]) / 2
  for (const [f, s] of [[bn, bm], [fs, mid], [bs, bm]] as [Face, number][]) pair(f, s)
  for (let k = 0; k < 6; k++) pair(nn, ((k + 0.5) * (NORTH[2] - NORTH[0])) / 6)

  // ---------------------------------------------------------------- the north door, its landing and steps (p2)
  {
    sash(fn, mid, 1.6, 8.4, 10.05, 0, 'sill')
    slab(stone, fn, mid - 1.05, mid + 1.05, FLOOR, 6.1, 0, 0.12)
    panel(door, fn, mid, 1.45, FLOOR, 3.55, 0.17)
    panel(win, fn, mid, 1.45, 3.75, 5.85, 0.17)
    slab(stone, fn, mid - 1.5, mid + 1.5, 0, FLOOR, 0, 1.6)
    const n = D ? 6 : 3
    for (let k = 1; k < n; k++) slab(stone, fn, mid - 1.5, mid + 1.5, 0, FLOOR - (FLOOR * k) / n, 1.6, 1.6 + 0.32 * (6 / n) * k)
  }

  // ---------------------------------------------------------------- the entrance: columns in antis before a stone wall (p1)
  {
    const back: Face = { o: [fx0 + DEEP, fy1, 0], n: [-1, 0] }
    panel(stone, back, m, 2 * HALF, FLOOR, ENT, 0.05)
    for (const e of [-1, 1]) { // the recess's stone returns
      const y = C + e * HALF
      quadO(stone, [fx0, y - e * 0.04, FLOOR], [fx0 + DEEP, y - e * 0.04, FLOOR], [fx0 + DEEP, y - e * 0.04, ENT], [fx0, y - e * 0.04, ENT], [0, -e, 0])
      const s = m - e * (HALF + 0.46)
      slab(white, west, s - 0.5, s + 0.5, FLOOR, ENT, 0, 0.16) // the colossal pilasters
      slab(white, west, s - 0.58, s + 0.58, ENT - 0.32, ENT, 0, 0.26)
      if (D) slab(white, west, s - 0.58, s + 0.58, FLOOR, FLOOR + 0.35, 0, 0.26)
    }
    // floor and ceiling of the recess
    quadO(stone, [fx0, C - HALF, FLOOR + 0.02], [fx0 + DEEP, C - HALF, FLOOR + 0.02], [fx0 + DEEP, C + HALF, FLOOR + 0.02], [fx0, C + HALF, FLOOR + 0.02], [0, 0, 1])
    quadO(stone, [fx0, C - HALF, ENT], [fx0 + DEEP, C - HALF, ENT], [fx0 + DEEP, C + HALF, ENT], [fx0, C + HALF, ENT], [0, 0, -1])
    for (const e of [-1, 1]) column(white, white, fx0 + 0.48, C + e * 1.9, 0.45, FLOOR, ENT, { capH: 1.15, base: 0.3, flare: true, segs: D ? 20 : 12, ax: 1.18, ay: 1.18 })
    if (D) for (const e of [-1, 1]) lathe(white, fx0 + 0.48, C + e * 1.9, [[0.4, ENT - 1.27], [0.48, ENT - 1.21], [0.4, ENT - 1.15]], 16) // necking
    for (const s of [m - 3.7, m, m + 3.7]) {
      sash(back, s, 1.55, 8.3, 9.85, 0.05, 'none')
      if (D) {
        slab(stone, back, s - 0.95, s + 0.95, 7.95, 8.12, 0.05, 0.15)
        slab(stone, back, s - 1.05, s + 1.05, 6.45, 6.62, 0.05, 0.2)
        extrudeShape(stone, back, [[s - 0.28, 6.62], [s + 0.28, 6.62], [s + 0.42, 7.55], [s - 0.42, 7.55]], 0.05, 0.24) // the eagle keystones, as shields
      }
      if (s !== m) sash(back, s, 1.75, 2.3, 6.4, 0.05, 'none')
    }
    sash(back, m, 1.75, 3.8, 6.4, 0.05, 'none')
    panel(white, back, m, 1.9, FLOOR, 3.75, 0.13)
    panel(door, back, m, 1.6, FLOOR, 3.45, 0.17)
    if (D) panel(white, back, m, 0.08, FLOOR, 3.45, 0.2)
    // eight granite steps between cheek blocks
    const n = D ? 8 : 4, run = 2.8, x0 = fx0 - 0.1
    for (let k = 1; k < n; k++) box(stone, x0 - (run * k) / n, C - 5.9, x0 - (run * (k - 1)) / n, C + 5.9, 0, FLOOR - (FLOOR * k) / n)
    for (const e of [-1, 1]) {
      const a = C + e * 5.9, b = C + e * 7.8
      box(stone, x0 - 2.1, Math.min(a, b), x0 + 0.05, Math.max(a, b), 0, FLOOR + 0.05)
      if (D) {
        const y = C + e * 1.9, P = (t: number, z: number): V3 => [x0 - 0.1 - run * t, y, FLOOR * (1 - t) + z]
        for (const q of [-1, 1]) quadO(roof, [P(0, 0.85)[0], y + q * 0.04, P(0, 0.85)[2]], [P(0.95, 0)[0], y + q * 0.04, P(0.95, 0.85)[2]], [P(0.95, 0)[0], y + q * 0.04, P(0.95, 0.94)[2]], [P(0, 0)[0], y + q * 0.04, P(0, 0.94)[2]], [0, q, 0])
        quadO(roof, [P(0, 0)[0], y - 0.04, P(0, 0.94)[2]], [P(0.95, 0)[0], y - 0.04, P(0.95, 0.94)[2]], [P(0.95, 0)[0], y + 0.04, P(0.95, 0.94)[2]], [P(0, 0)[0], y + 0.04, P(0, 0.94)[2]], [0, 0, 1])
        for (const t of [0.03, 0.5, 0.92]) { const p = P(t, 0); box(roof, p[0] - 0.04, y - 0.04, p[0] + 0.04, y + 0.04, Math.max(0, p[2] - 0.3), p[2] + 0.88) }
      }
    }
  }

  // ---------------------------------------------------------------- the lantern (lidar, p1-p3)
  {
    const seg = D ? 32 : 16
    const oct = (ap: number): XY[] => arc(LX, C, ap / Math.cos(Math.PI / 8), 22.5, 337.5, 7)
    prism(white, null, oct(1.98), 13, 15.75)
    slabRing(white, oct(2.12), 15.75, 16.0)
    if (D) { slabRing(white, oct(2.05), 14.6, 14.68); slabRing(white, oct(1.9), 16.0, 16.2) }
    const zc = D ? 16.2 : 16.0
    lathe(white, LX, C, [[1.12, zc], [1.12, 19.5]], D ? 16 : 8) // the core
    for (let k = 0; k < 8; k++) {
      const a = ((22.5 + 45 * k) * Math.PI) / 180, x = LX + 1.6 * Math.cos(a), y = C + 1.6 * Math.sin(a)
      lathe(white, x, y, [[0.27, zc], [0.235, 19.5]], D ? 12 : 6)
      if (D) lathe(white, x, y, [[0.235, 19.25], [0.32, 19.4], [0.32, 19.5]], 12)
    }
    if (D) for (let k = 0; k < 4; k++) { // the louvred openings in the core
      const a = (k * Math.PI) / 2, n: XY = [Math.cos(a), Math.sin(a)], f: Face = { o: [LX + n[0] * 1.13, C + n[1] * 1.13, 0], n }
      panel(roof, f, 0, 0.32, 16.8, 19.1, 0.02)
    }
    const ring = arc(LX, C, 1.88, 0, 360 - 360 / seg, seg - 1)
    capRing(white, ring, 19.5, false)
    lathe(white, LX, C, [[1.88, 19.5], [1.88, 20.15], [2.12, 20.3], [2.12, 20.55], [1.1, 20.9]], seg)
    lathe(white, LX, C, [[1.12, 20.85], [1.12, 21.95], [1.27, 22.1], [1.27, 22.3], [1.1, 22.35], [1.1, 22.6]], seg)
    disc(white, LX, C, 1.1, 22.6, seg)
    if (D) for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6, x = LX + 1.0 * Math.cos(a), y = C + 1.0 * Math.sin(a); lathe(white, x, y, [[0.13, 22.6], [0, 22.95]], 5) } // the cresting
    lathe(white, LX, C, [[0.75, 22.6], [0.5, 23.0], [0.2, 23.25]], D ? 16 : 8)
    lathe(roof, LX, C, [[0.2, 23.2], [0.1, 23.7], [0.22, 23.95], [0.08, 24.25], [0.06, 26.0], [0, 26.1]], D ? 10 : 5)
    const v: Face = { o: [LX, C - 0.9, 0], n: [1, 0] } // the vane: an arrow with a banner tail (p2)
    for (const f of [v, { o: [LX, C + 0.9, 0], n: [-1, 0] } as Face]) extrudeShape(roof, f, f === v ? [[0, 25.45], [0.45, 25.25], [0.45, 25.4], [1.0, 25.4], [1.0, 25.2], [1.8, 25.2], [1.6, 25.45], [1.8, 25.7], [1.0, 25.7], [1.0, 25.5], [0.45, 25.5], [0.45, 25.65]] : [[1.8, 25.45], [1.35, 25.65], [1.35, 25.5], [0.8, 25.5], [0.8, 25.7], [0, 25.7], [0.2, 25.45], [0, 25.2], [0.8, 25.2], [0.8, 25.4], [1.35, 25.4], [1.35, 25.25]], 0, 0.05)
  }

  // everything but the feet of the walls and steps
  for (const p of [brick, stone, white, roof, win, door]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT

  return writeLod('ilm-post-office', 'Wilmington Post Office', [
    { part: brick, material: finish('postoffice-brick', 0xa86a5b) },
    { part: stone, material: finish('postoffice-limestone', 0xdcd3c2) },
    { part: white, material: finish('postoffice-white', 0xf4f2ec) },
    { part: roof, material: finish('postoffice-slate', 0x8b9299) },
    { part: win, material: PALETTE.window },
    { part: door, material: finish('entrance', 0x5a5049) },
  ], { bearing: 354.6, height: 28.05, replaces: ['way/593927066'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
