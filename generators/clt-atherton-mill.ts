/**
 * Atherton Mill (the former Parks-Cramer Company Complex), 2000 South
 * Boulevard, South End, Charlotte — procedural, CC0-1.0.
 * bun generators/clt-atherton-mill.ts
 *
 * The 1919 factory of the Parks-Cramer Company, makers of humidifiers and
 * air conditioning for the textile mills (Stuart W. Cramer coined the term),
 * extended to the 1950s and reopened in the mid-1990s as the Atherton Mill &
 * Market shops. A designated Charlotte-Mecklenburg landmark (2000, 2006 &
 * 2010 South Blvd) and on the National Register (1994, ref. 94000146;
 * Wikidata Q19461795). Not to be confused with the 1893 Atherton Cotton Mill
 * 230 m south-west (clt-atherton-cotton-mill), whose name the shops took.
 *
 * The National Register nomination (NC SHPO MK1766) describes it: "a large
 * facility with an asymmetrical plan ... primarily one story in height
 * although portions on the north side have two and three stories ... brick
 * exterior walls ... The roofs are flat, and except along the west elevation,
 * the roof line is defined by stepped parapets ... Along the west elevation
 * ... overhanging wooden eaves and exposed rafters ... Each of the four
 * production areas has a flat-roofed monitor with operable steel-sash windows
 * ... banks of large, steel-sash factory windows ... concrete lintels and
 * sills ... A brick smokestack rises from the junction of the southern and
 * mid-sections" of the shipping building on the west side, and "a new brick
 * veneer was also added to the tall mid-section on the north, east, and south
 * elevations, covering existing window openings."
 *
 * What makes it read: the long, low red-brick front on South Boulevard with
 * its bands of factory windows and the pale ATHERTON MILL letters standing on
 * the entrance canopy; four long white monitors on the flat white roof; the blank,
 * three-storey brick mid-section rising behind; the two-storey brick block
 * at the Tremont corner with its glass rooftop box; the square brick stack on
 * the railway side; and the white-painted "Mill Shops" wing at the north-west
 * corner, wrapped in a brown shed-roof awning.
 *
 * Lettering: STYLE.md letters famous signs only; the owner asked for the
 * building's own signs here, so ATHERTON MILL, MILL SHOPS (on the tall
 * mid-section and over the shops' arch) and the two long SOLA SALONS boxes at
 * the top of the Tremont block are drawn. The smaller shop signs are left out,
 * and so is the ATHERTON ground sign 36 m away on South Boulevard. The stack
 * carries no letters. The blue panel behind ATHERTON MILL (2014 photo) was gone
 * by 2024.
 *
 * Evidence:
 *  - Signs and front, 2026: cameras fitted to "2000 South Blvd", "Atherton
 *    Mill on South Blvd", "... corner of South Blvd and Tremont" and "Atherton
 *    Mill sign" (1-5 px on most points), checked on the NC OneMap orthophoto,
 *    latest (NC OneMap terms: free and unrestricted use). The entrance is
 *    centred at y = -13.8 (was -6.9), its canopy at 3.9-4.2 m, the letters
 *    4.43-4.98 m and 4.25 m long; window bands from y = -40.45 to -17.6 and
 *    from -10.15; SOLA SALONS boxes 9.6 and 10.4 m long at 9.86-10.62 m; the
 *    Tremont block's parapet steps up 0.2 and 0.45 m in the middle.
 *  - Identity: Mecklenburg County LocalHistoricProperty layer, "Parks-Cramer
 *    Company Complex", 1919, 2000 South Bv, PID 12103169 (the parcel under
 *    the whole outline);
 *    https://hl.mecknc.gov/Properties/Designated-Historic-Landmarks/charlotte/south-inner/parks-cramer-company-complex
 *  - OSM way/432937693 (outline, name=Atherton Mill) and its building:parts
 *    way/1205364106–1205364118: the hall (106), the four monitors (107–110),
 *    the Mill Shops wing (111) and its awning (112), a canopy west of it
 *    (113), the tall mid-section (114), the two-storey block (115) and its
 *    raised roof (116), the stack (117), and a canopy (118).
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016, 0.5 m, sampled in this
 *    frame. Base (y = 0) is the lowest ground under the outline, 227.72 m
 *    NAVD88, on the railway (west) side; the ground rises about 1 m to South
 *    Boulevard. Heights above base: hall parapet 5.4 m; shipping wing on the
 *    west 5.7 m; monitors 7.1 m; tall mid-section 14.1 m on the deck,
 *    15.4 m on the parapet; two-storey block 10.7–10.9 m; Mills Shops wing
 *    6.8 m; the stack 16.7 m. Canopy 113 is missing in 2016 (newer).
 *  - NRHP nomination MK1766: plan sections (110 × 77, 92 × 77, 202 × 77 ft
 *    production areas; 76 × 78 ft northern section), the forms quoted above.
 *  - Photos (Wikimedia Commons): Bagatar, "2000 South Blvd.jpg", CC BY-SA 3.0
 *    (2014: the South Blvd front, monitors, stack, mid-section); City
 *    Dweller 2, CC BY-SA 4.0, April 2024: "Atherton Mill on South Blvd",
 *    "… at the corner of South Blvd and Tremont" (the two-storey block, its
 *    lintels and the glass rooftop box), "Atherton Mill sign" (the Mill Shops
 *    wing and its awning from Tremont), "… along the alley" and "… along the
 *    Light Rail" (the railway side: dark eaves, tall sash windows, concrete base).
 *    USGS NAIP (plan; white membrane roofs).
 *
 * Estimated: window sizes, pitch and the bands' extents on South Blvd (from
 * the photos); the glass rooftop box's height (3 m over the parapet, from the
 * corner photo; it postdates the lidar); the awning depth and slope; the
 * south front (no photo: loading doors and sash windows per the NRHP, with a
 * stepped parapet whose step heights are guessed); the stack's cap. The
 * second band's north end, and how the signs are lit (no night photo: unlit).
 *
 * Model frame: bearing 34 (model +y runs north-north-east, along South
 * Boulevard towards Tremont; +x is east-south-east, the South Blvd side;
 * −x is the railway side). Origin: the outline's centroid.
 */
import { Part, type V3 } from './mesh'
import { Pen } from './lettering'
import { CONDENSED, glaze, letter, ship, word, type Glyph } from './mill-signs'
import { PALETTE, finish } from './palette'
import {
  BRICK, MILL_ROOF, build, clean, cap, inset, prism, quad, rect, tri, window,
  type Block, type Kit, type Row, type XY,
} from './clt-highland-park-mill-3'

/** The discs on the Sola Salons signs. */
const BLUE = finish('sola-blue', 0x2f9fe0)
/** Dark brown-grey metal and shingle: canopies, awnings, sign boxes, the railway side's eaves. */
const AWNING = finish('atherton-awning', 0x6a605b)

let brick = new Part(), win = new Part(), trim = new Part(), roof = new Part(), blue = new Part(), awning = new Part()

/** Ground above base: low on the railway side, about 1.2 m up at South Blvd. */
const ground = (p: XY) => Math.max(0, Math.min(1.2, 0.25 + (p[0] + 30) * 0.016))
const BURY = 0.6
let kit: Kit = { win, trim, roof, ground }

/** Factory windows along a wall from A to B (outward normal to the right of A→B), with pale lintels and sills. */
function bays(A: XY, B: XY, rows: Row[], pitch: number, from = 0, to = Infinity, lintel = true) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], o: XY = [u[1], -u[0]]
  const s0 = Math.max(0, from), s1 = Math.min(L, to), count = Math.floor((s1 - s0 - 0.6) / pitch)
  const start = s0 + (s1 - s0 - count * pitch) / 2, N: V3 = [o[0], o[1], 0]
  for (let i = 0; i < count; i++) {
    const s = start + pitch * (i + 0.5), c: XY = [A[0] + u[0] * s, A[1] + u[1] * s]
    for (const r of rows) {
      if (ground(c) > r.z0 - 0.3) continue
      window(win, c, u, o, r)
      if (!lintel) continue
      const P = (w: number, z: number): V3 => [c[0] + u[0] * w + o[0] * 0.07, c[1] + u[1] * w + o[1] * 0.07, z]
      const hw = r.w / 2 + 0.22
      quad(trim, P(-hw, r.z1 + 0.04), P(hw, r.z1 + 0.04), P(hw, r.z1 + 0.55), P(-hw, r.z1 + 0.55), N)
      quad(trim, P(-hw + 0.1, r.z0 - 0.25), P(hw - 0.1, r.z0 - 0.25), P(hw - 0.1, r.z0), P(-hw + 0.1, r.z0), N)
    }
  }
}

/**
 * A band of steel-sash factory windows on a wall, `n` units of width `w`
 * at `pitch`, centred at distance `s` from A, set in one pale concrete
 * surround (as on South Blvd).
 */
function band(A: XY, B: XY, s: number, n: number, z0: number, z1: number, pitch = 2.3, w = 2.05) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], o: XY = [u[1], -u[0]]
  const c: XY = [A[0] + u[0] * s, A[1] + u[1] * s], half = (n * pitch) / 2 + 0.2
  window(trim, c, u, o, { z0: z0 - 0.22, z1: z1 + 0.22, w: 2 * half }, undefined, 0.04)
  for (let i = 0; i < n; i++) {
    const k = -n * pitch / 2 + pitch * (i + 0.5)
    window(win, [c[0] + u[0] * k, c[1] + u[1] * k], u, o, { z0, z1, w })
  }
}

/** A flat-roofed monitor: pale sides with a band of sash windows, a thin roof with shallow eaves. */
function monitor(x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  prism(trim, rect(x0, y0, x1, y1), z0, z1 - 0.25, null)
  const R = rect(x0 - 0.45, y0 - 0.45, x1 + 0.45, y1 + 0.45)
  // Pale lids: in the photos the monitors read as white strips over the deck.
  prism(trim, R, z1 - 0.25, z1, trim)
  cap(trim, R, z1 - 0.25, false)
  const row: Row = { z0: z0 + 0.45, z1: z1 - 0.55, w: 1.55 }
  // Long sides (facing ±x) and ends (±y).
  const sides: [XY, XY][] = [[[x1, y0], [x1, y1]], [[x0, y1], [x0, y0]], [[x1, y1], [x0, y1]], [[x0, y0], [x1, y0]]]
  for (const [A, B] of sides) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], o: XY = [u[1], -u[0]]
    const n = Math.floor((L - 0.6) / 1.9), start = (L - n * 1.9) / 2
    for (let i = 0; i < n; i++) { const s = start + 1.9 * (i + 0.5); window(win, [A[0] + u[0] * s, A[1] + u[1] * s], u, o, row) }
  }
}

/** A sloped awning strip along a wall: from `zIn` at the wall to `zOut` at `depth` outward, `t` thick. */
function awn(A: XY, B: XY, depth: number, zIn: number, zOut: number, t = 0.18) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), o: XY = [(B[1] - A[1]) / L, (A[0] - B[0]) / L]
  const a: V3 = [A[0], A[1], zIn], b: V3 = [B[0], B[1], zIn]
  const c: V3 = [B[0] + o[0] * depth, B[1] + o[1] * depth, zOut], d: V3 = [A[0] + o[0] * depth, A[1] + o[1] * depth, zOut]
  const k = (zIn - zOut) / depth, n: V3 = [o[0] * k, o[1] * k, 1]
  quad(awning, a, b, c, d, n)
  const lo = (v: V3): V3 => [v[0], v[1], v[2] - t]
  quad(awning, lo(a), lo(d), lo(c), lo(b), [0, 0, -1])
  quad(trim, lo(d), lo(c), c, d, [o[0], o[1], 0])
}

/** A square brick stack with a corbelled cap and dark mouth. */
function squareStack(c: XY, w: number, z1: number) {
  const ring = (h: number): XY[] => rect(c[0] - h, c[1] - h, c[0] + h, c[1] + h)
  prism(brick, ring(w / 2), -BURY, z1 - 0.9, null)
  prism(brick, ring(w / 2 + 0.15), z1 - 0.9, z1, null)
  cap(brick, ring(w / 2 + 0.15), z1 - 0.9, false)
  const O = ring(w / 2 + 0.15), I = ring(w / 2 - 0.3)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(trim, [O[i][0], O[i][1], z1], [O[j][0], O[j][1], z1], [I[j][0], I[j][1], z1], [I[i][0], I[i][1], z1], [0, 0, 1]) }
  cap(roof, I, z1 - 0.02)
}

/** ATHERTON MILL's flared sans, cap height 1, for a stroke of 0.19. */
const FLARED: Record<string, Glyph> = {
  A: [0.67, (p) => { p.moveTo([0.09, 0]).lineTo([0.31, 0.98]); p.moveTo([0.57, 0]).lineTo([0.36, 0.98]); p.moveTo([0.16, 0.26]).lineTo([0.5, 0.26]) }],
  T: [0.57, (p) => { p.moveTo([0, 0.92]).lineTo([0.57, 0.92]); p.moveTo([0.285, 0.92]).lineTo([0.285, 0]) }],
  H: [0.68, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([0.58, 0]).lineTo([0.58, 1]); p.moveTo([0.1, 0.52]).lineTo([0.58, 0.52]) }],
  E: [0.42, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); for (const y of [0.92, 0.52, 0.08]) p.moveTo([0.1, y]).lineTo([0.42, y]) }],
  R: [0.56, (p, n) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([0.1, 0.92]).lineTo([0.22, 0.92]).arc([0.22, 0.71], -Math.PI, 2 * n).lineTo([0.1, 0.5]); p.moveTo([0.22, 0.5]).lineTo([0.48, 0]) }],
  O: [0.78, (p, n) => p.circle([0.39, 0.5], 0.3, 0.42, 4 * n + 4)],
  N: [0.62, (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 1]); p.moveTo([0.54, 0]).lineTo([0.54, 1]); p.moveTo([0.1, 0.95]).lineTo([0.52, 0.05]) }],
  M: [0.81, (p) => { p.moveTo([0.09, 0]).lineTo([0.16, 1]); p.moveTo([0.72, 0]).lineTo([0.65, 1]); p.moveTo([0.17, 0.95]).lineTo([0.405, 0.12]).lineTo([0.64, 0.95]) }],
  I: [0.2, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1])],
  L: [0.4, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([0.1, 0.08]).lineTo([0.4, 0.08]) }],
}
/** Where each letter of ATHERTON MILL starts, in cap heights (2014 photo, checked on the 2024 one). */
const SPACED = [0, 0.63, 1.3, 2.12, 2.68, 3.24, 3.81, 4.64, 5.68, 6.59, 6.9, 7.36]

/** Roman capitals of SOLA SALONS, cap height 1, for a stroke of 0.17. */
const ROMAN: Record<string, Glyph> = {
  S: [0.62, (p, n) => p.moveTo([0.53, 0.72]).quadTo([0.5, 0.92], [0.31, 0.92], n + 1).quadTo([0.09, 0.92], [0.09, 0.73], n + 1).cubicTo([0.09, 0.5], [0.54, 0.55], [0.54, 0.27], 2 * n + 1).quadTo([0.54, 0.08], [0.31, 0.08], n + 1).quadTo([0.1, 0.08], [0.08, 0.3], n + 1)],
  O: [0.88, (p, n) => p.circle([0.44, 0.5], 0.35, 0.42, 4 * n + 4)],
  L: [0.7, (p) => { p.moveTo([0.2, 0]).lineTo([0.2, 1]); p.moveTo([0.02, 0.935]).lineTo([0.4, 0.935]); p.moveTo([0.02, 0.065]).lineTo([0.66, 0.065]).lineTo([0.66, 0.3]) }],
  A: [0.92, (p) => { p.moveTo([0.16, 0.05]).lineTo([0.44, 0.98]).lineTo([0.74, 0.05]); p.moveTo([0.25, 0.34]).lineTo([0.62, 0.34]); for (const x of [0.15, 0.74]) p.moveTo([x - 0.15, 0.06]).lineTo([x + 0.16, 0.06]) }],
  N: [0.92, (p) => { p.moveTo([0.17, 0]).lineTo([0.17, 1]); p.moveTo([0.74, 0]).lineTo([0.74, 1]); p.moveTo([0.17, 0.95]).lineTo([0.74, 0.05]); p.moveTo([0.02, 0.065]).lineTo([0.33, 0.065]); p.moveTo([0.58, 0.935]).lineTo([0.9, 0.935]) }],
}

/** A sign box on a wall: `a` its left end as read, `u` along it, `o` out. */
function solaSign(a: XY, u: XY, o: XY, len: number, detail: boolean) {
  const z0 = 9.86, z1 = 10.62, d = 0.3
  const at = (s: number, w: number): XY => [a[0] + u[0] * s + o[0] * w, a[1] + u[1] * s + o[1] * w]
  prism(awning, [at(0, 0), at(len, 0), at(len, d), at(0, d)], z0, z1)
  cap(awning, [at(0, 0), at(len, 0), at(len, d), at(0, d)], z0, false)
  const P = (w0: number) => (s: number, z: number, w: number): V3 => [...at(s, d + w0 + w), z] as V3
  // The words fill the box between the discs.
  const H = 0.52, zb = z0 + 0.12, set = { width: detail ? 0.17 : 0.2, depth: detail ? 0.06 : 0.03, detail, lines: [0.065, 0.935] }, wide = word(new Part(), ROMAN, 'SOLA SALONS', () => [0, 0, 0], set, 0.16, 0.75)
  const s0 = 1.05, k = (len - 2 * s0) / wide
  word(trim, ROMAN, 'SOLA SALONS', (x, v, w) => P(0)(s0 + x * k, zb + v * H, w), set, 0.16, 0.75)
  const n = detail ? 16 : 10
  for (const s of [0.5, len - 0.5]) {
    const R = (r: number, i: number, w: number) => P(w)(s + r * Math.cos(2 * Math.PI * i / n), (z0 + z1) / 2 + r * Math.sin(2 * Math.PI * i / n), 0)
    for (let i = 1; i < n - 1; i++) tri(blue, R(0.33, 0, 0.05), R(0.33, i, 0.05), R(0.33, i + 1, 0.05), [o[0], o[1], 0])
    if (detail) letter(trim, [0, (p) => p.moveTo([0.06, 0.2]).quadTo([-0.06, 0.1], [0, 0], 3).quadTo([0.06, -0.1], [-0.06, -0.2], 3)], (x, v, w) => P(0.05)(s + x, (z0 + z1) / 2 + v, w), { width: 0.04, depth: 0.02, detail: false })
  }
}

export function buildAthertonMill(detail = false) {
  brick = new Part(); win = new Part(); trim = new Part(); roof = new Part(); blue = new Part(); awning = new Part()
  kit = { win, trim, roof, ground }
  // --- Plan (OSM building:parts in this frame) ---------------------------
  // The production hall: four bays under one flat roof, South Blvd front at x = 31.5.
  const HALL: XY[] = [[-15.6, -43.0], [31.6, -43.4], [31.5, 18.3], [-15.6, 17.8]]
  // The shipping and receiving wing along the railway, with the infill (eaves on the west).
  const SHIP: XY[] = [[-26.6, -19.5], [-15.6, -19.7], [-15.6, 17.8], [-15.7, 22.2], [-19.9, 22.3], [-19.9, 23.2], [-29.2, 22.9], [-29.2, 3.4], [-27.7, 1.3]]
  // The tall mid-section, the two-storey block at Tremont, the Mill Shops wing.
  const MID = rect(-15.7, 17.8, 8.6, 22.3)
  const NORTH = rect(-15.8, 22.3, 8.6, 46.2)
  const SHOPS = rect(-30.1, 22.9, -19.9, 46.2)

  const blocks: Block[] = [
    { poly: HALL, top: 5.4, wall: brick },
    { poly: MID, top: 15.4, wall: brick },
    { poly: NORTH, top: 10.9, wall: brick },
    { poly: SHOPS, top: 6.8, wall: trim, base: { part: brick, z: 4.0 } },
  ]
  build(blocks, kit)

  // Shipping wing: brick on a pale concrete base, a flat roof on overhanging eaves.
  build([{ poly: SHIP, top: 5.5, wall: brick, base: { part: trim, z: 0.9 }, bare: true }], kit)
  const eave = clean(inset(clean(SHIP), -0.8))
  prism(awning, eave, 5.45, 5.75, roof)
  cap(awning, eave, 5.45, false)

  // --- Roof: four monitors on the hall (OSM 107–110, lidar 7.1 m) ----------
  const deck = 5.4 - 0.55
  monitor(-8.2, -37.9, 0.7, -24.8, deck, 7.1)
  monitor(-8.1, -20.0, 0.8, 12.2, deck, 7.1)
  monitor(15.6, -37.5, 24.5, -21.1, deck, 7.1)
  monitor(15.2, -7.2, 24.2, 12.4, deck, 7.1)

  // The south front's stepped parapet (NRHP; step heights estimated).
  prism(brick, [[-2, -43.0], [18, -43.2], [18, -42.6], [-2, -42.4]], 5.3, 6.1, null)
  prism(trim, [[-2.1, -43.08], [18.1, -43.28], [18.1, -42.52], [-2.1, -42.32]], 6.1, 6.3)
  prism(brick, [[3.5, -43.05], [12.5, -43.15], [12.5, -42.55], [3.5, -42.45]], 6.1, 6.7, null)
  prism(trim, [[3.4, -43.13], [12.6, -43.23], [12.6, -42.47], [3.4, -42.37]], 6.7, 6.9)

  // Glass rooftop offices on the two-storey block: a taller box and a lower one
  // to its west, inside OSM 116's raised roof (sizes from the 2024 corner photo).
  prism(win, rect(-8.5, 30.0, 3.0, 39.0), 10.2, 13.9, null)
  prism(trim, rect(-8.7, 29.8, 3.2, 39.2), 13.9, 14.15, roof)
  prism(win, rect(-12.6, 31.0, -8.5, 38.0), 10.2, 12.6, null)
  prism(trim, rect(-12.8, 30.8, -8.5, 38.2), 12.6, 12.85, roof)

  // --- South Blvd front (x = 31.5, A = south end) --------------------------
  const SE: XY = [31.6, -43.4], NE: XY = [31.5, 18.3]
  const zs = 1.15 // sidewalk above base
  // The pale concrete coping's face.
  window(trim, [31.55, -12.55], [0, 1], [1, 0], { z0: 5.2, z1: 5.4, w: 61.6 }, undefined, 0.08)
  // Bands of sash windows either side of the entrance, in pale surrounds.
  band(SE, NE, -29.03 + 43.4, 10, 2.06, 4.03, 2.24, 2.02)
  band(SE, NE, 2.65 + 43.4, 11, 2.06, 4.03, 2.29, 2.05)
  // The Atherton Mill entrance: dark doors, a black canopy on raking struts,
  // and the letters standing on its front edge.
  const xf = 31.55
  window(awning, [xf, -13.8], [0, 1], [1, 0], { z0: zs, z1: 3.73, w: 1.75 })
  window(win, [xf, -13.8], [0, 1], [1, 0], { z0: zs + 0.25, z1: 3.6, w: 1.45 }, undefined, 0.08)
  const canopy = (y0: number, y1: number, d: number, z0: number, z1: number) => { prism(awning, rect(xf, y0, xf + d, y1), z0, z1); cap(awning, rect(xf, y0, xf + d, y1), z0, false) }
  canopy(-16.2, -11.2, 1.05, 3.88, 4.2)
  if (detail) for (const y of [-15.5, -11.9]) {
    // A raking strut: its two sides and its outer face.
    const F = (s: number): V3[] => [[xf, y + s, 2.5], [xf + 0.9, y + s, 3.88], [xf + 0.7, y + s, 3.88], [xf, y + s, 2.75]]
    const a = F(-0.08), b = F(0.08)
    quad(awning, a[0], a[1], a[2], a[3], [0, -1, 0]); quad(awning, b[0], b[1], b[2], b[3], [0, 1, 0])
    quad(awning, a[0], b[0], b[1], a[1], [1, 0, -1])
  }
  prism(awning, rect(xf + 0.7, -15.95, xf + 0.82, -11.45), 4.2, 4.4)
  ;[...'ATHERTONMILL'].forEach((ch, i) => letter(trim, FLARED[ch], (u, v, w) => [xf + 0.72 + w, -15.9 + (SPACED[i] + u) * 0.548, 4.42 + v * 0.548], { width: detail ? 0.18 : 0.2, depth: detail ? 0.08 : 0.04, detail, lines: [0.08, 0.92] }))
  // The shop door in the second band and its canopy (aerial: y -9.8 to -5.6).
  window(awning, [xf, -7.9], [0, 1], [1, 0], { z0: zs, z1: 4.03, w: 2.3 }, undefined, 0.07)
  window(win, [xf, -7.9], [0, 1], [1, 0], { z0: zs + 0.25, z1: 3.9, w: 2.0 }, undefined, 0.1)
  canopy(-9.8, -5.6, 1.0, 4.27, 4.5)

  // --- Other faces of the hall --------------------------------------------
  // South front: loading doors and sash windows (no photo; per the NRHP).
  const SW: XY = [-15.6, -43.0]
  bays(SW, SE, [{ z0: 1.6, z1: 3.9, w: 2.4 }], 4.6, 2, 45)
  // The hall's west face south of the shipping wing (rail loading bays).
  bays([-15.6, -19.7], SW, [{ z0: 1.2, z1: 3.9, w: 2.0 }], 3.6)

  // --- Shipping wing, railway side: tall sash windows with concrete lintels -
  const tall: Row = { z0: 1.2, z1: 4.3, w: 1.6 }
  bays([-27.7, 1.3], [-26.6, -19.5], [tall], 3.2)
  bays([-29.2, 22.9], [-29.2, 3.4], [tall], 3.2, 0, 15.5)
  bays([-26.6, -19.5], [-15.6, -19.7], [tall], 3.4)

  // --- Two-storey block: two rows of tall sash windows, concrete lintels ---
  const lower: Row = { z0: 1.7, z1: 4.6, w: 1.55 }, upper: Row = { z0: 5.9, z1: 8.7, w: 1.55 }
  bays([8.6, 22.3], [8.6, 46.2], [lower, upper], 2.3)
  bays([8.6, 46.2], [-15.8, 46.2], [lower, upper], 2.9)
  bays([-15.8, 46.2], [-15.8, 22.3], [upper], 3.0)

  // --- Mill Shops wing: shop windows under a brown shed-roof awning --------
  bays([-19.9, 46.2], [-30.1, 46.2], [{ z0: 0.6, z1: 3.3, w: 2.2 }], 3.3, 0, Infinity, false)
  bays([-30.1, 46.2], [-30.1, 22.9], [{ z0: 0.6, z1: 3.3, w: 2.2 }], 3.4, 0, Infinity, false)
  awn([-19.9, 46.2], [-30.1, 46.2], 1.4, 4.3, 3.6)
  awn([-30.1, 46.2], [-30.1, 22.9], 1.4, 4.3, 3.6)
  awn([-19.9, 22.9], [-19.9, 46.2], 1.4, 4.3, 3.6)
  // The round-headed gable over the shop entrance, a timber fan in its arch,
  // with MILL SHOPS curving over it on the white wall.
  {
    const xc = -22.0, y = 47.62, z = 3.6, a = 2.1, h = 1.5, n = detail ? 14 : 8
    const E = (k: number, i: number, yy: number): V3 => { const t = Math.PI * i / n; return [xc + a * k * Math.cos(t), yy, z + h * k * Math.sin(t)] }
    for (let i = 0; i < n; i++) {
      const t = Math.PI * (i + 0.5) / n
      quad(awning, E(1, i, y), E(1, i + 1, y), E(0.72, i + 1, y), E(0.72, i, y), [0, 1, 0])
      quad(awning, E(1, i, y), E(1, i + 1, y), E(1, i + 1, 46.2), E(1, i, 46.2), [Math.cos(t) / a, 0, Math.sin(t) / h])
      tri(trim, [xc, y - 0.05, z], E(0.72, i, y - 0.05), E(0.72, i + 1, y - 0.05), [0, 1, 0])
    }
    quad(awning, [xc - a, y, z - 0.3], [xc + a, y, z - 0.3], [xc + a, y, z + 0.05], [xc - a, y, z + 0.05], [0, 1, 0])
    if (detail) {
      const fan = new Pen()
      for (const t of [40, 90, 140]) fan.moveTo([0, 0]).lineTo([a * 0.75 * Math.cos(t * Math.PI / 180), h * 0.75 * Math.sin(t * Math.PI / 180)])
      letter(awning, [0, (p) => p.add(fan)], (u, v, w) => [xc - u, y - 0.04 + w, z + v], { width: 0.16, depth: 0.04, detail: false })
      for (const x of [xc - 1.7, xc + 1.7]) prism(awning, rect(x - 0.13, 47.3, x + 0.13, 47.56), 0, z - 0.3, null)
      // Read from Tremont: the first letter is on the east, the arc's radius 2.9 m.
      const R = 2.9, H = 0.5, wide = word(new Part(), CONDENSED, 'MILL SHOPS', () => [0, 0, 0], { width: 0.145, depth: 0, detail: false }, 0.2, 0.45)
      word(awning, CONDENSED, 'MILL SHOPS', (u, v, w) => {
        const t = (u - wide / 2) * H * 0.84 / R, r = R + v * H
        return [xc - r * Math.sin(t), 46.25 + w, 5.35 - R + r * Math.cos(t)]
      }, { width: 0.145, depth: 0.05, detail }, 0.2, 0.45)
    }
  }
  // Canopy west of the wing (OSM 113) and the canopy east of the mid-section (118).
  prism(awning, [[-31.6, 31.4], [-33.2, 31.3], [-35.1, 46.2], [-31.6, 46.2]], 3.85, 4.1)
  prism(trim, rect(8.6, 18.2, 15.7, 22.4), 3.9, 4.15)

  // --- The Tremont block's stepped parapet and signs (2024 photos) ----------
  for (const [R, z] of [[rect(-9.5, 45.75, 2.6, 46.2), 11.1], [rect(-6.5, 45.75, -0.4, 46.2), 11.35], [rect(8.15, 28.3, 8.6, 40.1), 11.1], [rect(8.15, 31.0, 8.6, 37.4), 11.35]] as [XY[], number][])
    prism(brick, R, 10.8, z)
  solaSign([1.3, 46.2], [-1, 0], [0, 1], 9.6, detail)
  solaSign([8.6, 28.8], [0, 1], [1, 0], 10.4, detail)
  // MILL SHOPS in white on the tall mid-section's South Boulevard face.
  {
    const set = { width: detail ? 0.15 : 0.18, depth: 0.03, detail }, wide = word(new Part(), CONDENSED, 'MILL SHOPS', () => [0, 0, 0], set, 0.13, 0.35)
    word(trim, CONDENSED, 'MILL SHOPS', (u, v, w) => [8.63 + w, 18.3 + u * 3.7 / wide, 5.75 + v * 1.0], set, 0.13, 0.35)
  }
  if (detail) glaze(win, awning, 1.1, 1.0, 0.08, 10)

  // --- The stack (OSM 117; lidar 16.7 m) -----------------------------------
  squareStack([-26.6, 2.45], 2.3, 16.7)

  return {
    id: 'clt-atherton-mill', name: 'Atherton Mill', anchor: [0, 0] as XY, height: 16.7,
    parts: [
      { part: brick, material: BRICK },
      { part: roof, material: MILL_ROOF },
      { part: win, material: PALETTE.window },
      { part: trim, material: PALETTE.trim },
      { part: blue, material: BLUE },
      { part: awning, material: AWNING },
    ],
  }
}

if (import.meta.main) {
  await ship(buildAthertonMill(), false, 5000)
  await ship(buildAthertonMill(true), true, 9000)
}
