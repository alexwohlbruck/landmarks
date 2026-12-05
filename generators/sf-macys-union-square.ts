/**
 * Macy's Union Square, San Francisco: procedural, CC0-1.0.
 *   bun generators/sf-macys-union-square.ts   (writes the low and the detail model)
 *
 * The whole Macy's store block south of Union Square, as OSM maps it: one
 * outline, way/32863633 ("Macy's", alt_name "Macy's West", 251-281 Geary,
 * building=retail, height=45, 8 levels, start_date=1910), which covers the
 * east four-fifths of the block between Geary (north), Stockton (east) and
 * O'Farrell (south); hotels on Powell fill the rest. OSM has no parts in it.
 * Inside it stand four buildings that read as one store:
 * - the former I. Magnin store (Timothy Pflueger, 1948) on the Geary &
 *   Stockton corner: a white marble box with square punched windows, a
 *   pierced parapet and "macy's" near the top, taller than the rest;
 * - the Geary building facing the square: a glass curtain wall in a grid
 *   of light frames (3 bays, a concave curved bay over the entrance, 5 bays)
 *   between two granite end pavilions, "macy's" in lit letters over the
 *   curve, a roof terrace and a top floor set back behind it. The holiday
 *   wreaths hang in its windows each winter (one per bay and floor: 3 x 5 to
 *   the east of the curve, 5 x 5 to the west);
 * - the former O'Connor, Moffatt & Co. store (1928) along the whole O'Farrell
 *   front and the south half of Stockton: ten storeys of pale terracotta,
 *   bays of three windows between piers, a top floor of round-arched windows,
 *   a dark green marble base with shop windows, the corner clock and a dark
 *   vertical blade sign on the Stockton & O'Farrell corner;
 * - a plain middle block between them, seen only from the west over the
 *   Powell Street hotels.
 * The 1974 Liberty House store across Stockton (later Macy's men's store,
 * way/32863657) stands apart and is not part of this model.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 350.7 (the
 * Geary and O'Farrell fronts run at 80.7 deg), so +y faces Geary and the
 * square. Origin: the centroid of way/32863633. z = 0 is the lowest ground
 * under the footprint, the Stockton & O'Farrell corner; the ground rises
 * 1.1 m to the south-west corner, 3.1 m to the Geary & Stockton corner and
 * 5.0 m to the north-west corner (lidar ground returns), so the facade
 * detail starts at each wall's own ground.
 *
 * Measured, USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight), model z:
 * - plan: OSM's outline is a 101.9 x 83.0 m rectangle in this frame (x
 *   -51.4..50.5, y -41.7..41.3, the south-west corner stepped in to x -49.5);
 *   the lidar roof edges agree with it to a metre;
 * - I. Magnin: x 9..50.5, y -0.5..41.3, parapet 51.6, roof inside 46.4, a
 *   penthouse along its south side to 58.5 and two smaller ones to 51.0 and
 *   54.0 (a mast to 78.5 is left out);
 * - Geary building: roof 39.4 over y 23.5..37.2, roof terrace and curtain
 *   wall top 35.6, the concave bay recessed (the entrance canopy at 10.4
 *   shows through at y 39-41 over x -21..-12);
 * - middle block 42.4; O'Connor Moffatt roof 43.0 (west of x -12) and 43.9
 *   (east), penthouses 48.4-53.7.
 * Estimated from the photos (scaled on the lidar heights and OSM widths):
 * - Geary front: pavilions 5.5 m (west) and 6.2 m (east), glass 5 x 4.16 m
 *   west of the curve, the curve 13.3 m with a 2.5 m recess, 3 x 4.87 m
 *   east; ground floor 7.0 m, five floors of 4.1 m, a 3.6 m top row
 *   (BrokenSphere's and Stilfehler's head-on views);
 * - I. Magnin: 8 x 8 windows (2.4 m, pitch 4.15 m), two lower rows taller,
 *   "macy's" 2.0 m x-height over the top row (Binksternet's view);
 * - O'Connor Moffatt: 12 bays on O'Farrell and 5 on Stockton, base 7.6 m,
 *   nine floors of 3.85 m, arched top floor (Stilfehler's corner view);
 * - signs: Geary "macy's" 1.8 m x-height, 9.1 m long.
 * Published: Macy's took over O'Connor, Moffatt & Co. (1928 building) in
 *   1945 and the I. Magnin store (Pflueger, 1948 facade) in 1995
 *   (Wikipedia, "Macy's Union Square"; "I. Magnin").
 * Colours from the daylight photos, pulled to the palette's lightness: the
 *   white Vermont marble and pale terracotta #ece8e1; the granite pavilions
 *   and the curtain wall's frames #d3ccc1; windows the palette's slate;
 *   grey roofs as in NAIP (one O'Farrell roof is red-brown in NAIP and is
 *   drawn grey too).
 * Signs: the "macy's" letters are traced from Stilfehler's and BrokenSphere's
 *   views of the Geary sign and Binksternet's view of the I. Magnin sign:
 *   lowercase geometric sans, a single-storey round "a", straight-armed "y",
 *   and the Macy's star for the apostrophe; built with lettering.ts. They
 *   are lit white at night (Stevensaylor's night view), so `neon-macys`.
 *   The signs on the I. Magnin's and O'Connor Moffatt's west faces are from
 *   Stilfehler's view from the Westin, and are drawn in the detail model only
 *   (the low model keeps the Geary and I. Magnin north signs, under budget).
 *   The I. Magnin and O'Connor Moffatt letters are dark bronze by day, so
 *   they are `window`; only the Geary sign is `neon-macys`.
 * Wreaths: the 40 lit wreaths of Stevensaylor's December 2024 night view, as
 *   evergreen rings in the window bays, `neon-wreath` so they glow at night;
 *   their red bows are left out (no material left). They hang only from
 *   November to January.
 * Night: the curtain wall and the windows are `window`; the signs and
 *   wreaths `neon-*`.
 * Left out: the flagpoles over the curve, the Cheesecake Factory signs on
 *   the pavilions, the mast on the I. Magnin roof, rooftop machinery.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 * - "Macy's Union Square San Francisco.jpg" and "Macy's Stockton Street San
 *   Francisco.jpg", "View on Macy's from Westin St Francis.jpg", Stilfehler,
 *   CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Macy%27s_Union_Square_San_Francisco.jpg
 *   https://commons.wikimedia.org/wiki/File:Macy%27s_Stockton_Street_San_Francisco.jpg
 *   https://commons.wikimedia.org/wiki/File:View_on_Macy%27s_from_Westin_St_Francis.jpg
 * - "Macy's Union Square, SF front 2.JPG", BrokenSphere, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Macy%27s_Union_Square,_SF_front_2.JPG
 * - "2017 Macy's on Union Square San Francisco.jpg", Beyond My Ken, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2017_Macy%27s_on_Union_Square_San_Francisco.jpg
 * - "Macys Union Square in San Francisco December 2024.jpg", Stevensaylor,
 *   CC BY-SA 4.0 (night, wreaths)
 *   https://commons.wikimedia.org/wiki/File:Macys_Union_Square_in_San_Francisco_December_2024.jpg
 * - "Macy's Union Square, facade, San Francisco (August 2014)", Luca
 *   Nebuloni, CC BY 2.0
 *   https://commons.wikimedia.org/wiki/File:Macy%27s_Union_Square,_facade,_San_Francisco_(August_2014)_(14801790568).jpg
 * - "IMagnin-Macy's.jpg", Binksternet, public domain
 *   https://commons.wikimedia.org/wiki/File:IMagnin-Macy%27s.jpg
 * - "Macy's(o'farrell st.) - panoramio.jpg", Javier Branas, CC BY 3.0
 *   https://commons.wikimedia.org/wiki/File:Macy%C2%B4s(o%C2%B4farrell_st.)_-_panoramio.jpg
 * Also USGS NAIP (public domain) for the plan and roofs. No look-only
 * sources. No commercial imagery.
 *
 * Doubts: no photo shows the O'Farrell front square on (its bay count is
 * read from Stilfehler's raking view); the I. Magnin's Stockton face is
 * drawn like its Geary face (both 41 m; Binksternet shows it only raking);
 * the middle block and the west faces are seen only from the Westin; the
 * curve's recess is estimated; OSM's height=45 is one number for four
 * buildings and is not used.
 */
import { Part, type V3, writeGlb } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { Pen, strokes } from './lettering'
import { rect, walls, cap, inset, onWall, panel, archPanel, type XY } from './chi-merchandise-mart'

const ANCHOR: [number, number] = [-122.4071857, 37.7870244] // lng, lat
const BEARING = 350.7

// Footprint (model frame).
const XW = -51.4, XW2 = -49.5, XE = 50.5, YS = -41.7, YN = 41.3, YSTEP = -0.4
// Ground at the four corners (lidar), bilinear between.
const ground = (x: number, y: number) => {
  const u = (x - XW) / (XE - XW), v = (y - YS) / (YN - YS)
  return (1 - u) * (1 - v) * 1.1 + u * (1 - v) * 0 + u * v * 3.1 + (1 - u) * v * 5.0
}

// Heights.
const IM_X0 = 9, IM_TOP = 51.6, IM_ROOF = 46.4
const GB_Y0 = 23.5, GB_TOP = 39.4, GB_FRONT = 37.2, CW_TOP = 35.6, PAV_TOP = 36.4
const MID_TOP = 42.4
const OM_Y1 = -0.5, OM_SPLIT = -12, OM_TOP_W = 43.0, OM_TOP_E = 43.9
const OM_BASE = 7.6, OM_FLOOR = 3.85

// Geary front, x positions.
const PAV_W: [number, number] = [XW, -45.9], PAV_E: [number, number] = [2.8, IM_X0]
const GLASS_W: [number, number] = [-45.9, -25.1], GLASS_E: [number, number] = [-11.8, 2.8]
const CURVE: [number, number] = [-25.1, -11.8], SAG = 2.5
const G = 4.5 // Geary sidewalk under the Geary building (4.2-5.4 m)
const CW0 = G + 7.0, CW_PITCH = 4.1 // curtain wall: first floor line, floor pitch
const CW_FLOORS = [0, 1, 2, 3, 4, 5].map((k) => CW0 + k * CW_PITCH)

// The concave bay: an arc whose centre stands in front of the facade.
const HALF = (CURVE[1] - CURVE[0]) / 2, CX = (CURVE[0] + CURVE[1]) / 2
const R = (HALF * HALF + SAG * SAG) / (2 * SAG), CY = YN - SAG + R, TH0 = Math.asin(HALF / R)
const arcPt = (t: number): XY => [CX + R * Math.sin(t), CY - R * Math.cos(t)]

// I. Magnin window grid (both street faces): 8 columns, rows by centre z.
const IM_COLS = Array.from({ length: 8 }, (_, k) => 5.0 + 1.2 + k * 4.15) // centre, along the face
const IM_ROWS: [number, number][] = [46.25, 42.1, 37.95, 33.8, 29.65, 25.5].map((c) => [c - 1.15, c + 1.15] as [number, number])
const IM_TALL: [number, number][] = [[18.15, 22.35], [11.75, 16.25]]

// O'Connor Moffatt.
const OM_TOP = (x: number) => (x < OM_SPLIT ? OM_TOP_W : OM_TOP_E)
const omFloor = (k: number): [number, number] => [OM_BASE + k * OM_FLOOR, OM_BASE + (k + 1) * OM_FLOOR]

type Parts = { marble: Part; granite: Part; win: Part; roof: Part; sign: Part; wreath: Part }

/** A box with a bevelled top edge; walls in `w`, top in `t`. */
function box(w: Part, t: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, b = 0.35) {
  const r = rect(x0, y0, x1, y1)
  if (b <= 0) { walls(w, r, z0, z1); cap(t, r, z1); return }
  const ins = inset(r, b)
  walls(w, r, z0, z1 - b)
  walls(w, r, z1 - b, z1, ins)
  cap(t, ins, z1)
}

/** A ring cap between two rings of the same length, facing up. */
function ringCap(p: Part, outer: XY[], inner: XY[], z: number) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    p.quad([outer[i][0], outer[i][1], z], [outer[j][0], outer[j][1], z], [inner[j][0], inner[j][1], z], [inner[i][0], inner[i][1], z])
  }
}

/** A block with a parapet: outer walls to z1 (bevelled), a coping, inner walls down to the roof at zr. */
function parapetBlock(w: Part, cope: Part, roof: Part, r: XY[], z0: number, z1: number, zr: number, t = 0.6, b = 0.3) {
  const r1 = inset(r, b), r2 = inset(r, t)
  walls(w, r, z0, z1 - b)
  walls(w, r, z1 - b, z1, r1)
  ringCap(cope, r1, r2, z1)
  walls(w, [...r2].reverse(), zr, z1)
  cap(roof, r2, zr)
}

/** A flat panel on wall a->b standing `d` proud, with its sides (a pier, a band). */
function proud(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d: number, top = true) {
  const { P } = onWall(a, b)
  p.quad(P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d))
  p.quad(P(s0, z0, 0), P(s0, z0, d), P(s0, z1, d), P(s0, z1, 0))
  p.quad(P(s1, z0, d), P(s1, z0, 0), P(s1, z1, 0), P(s1, z1, d))
  if (top) p.quad(P(s0, z1, d), P(s1, z1, d), P(s1, z1, 0), P(s0, z1, 0))
  p.quad(P(s0, z0, 0), P(s1, z0, 0), P(s1, z0, d), P(s0, z0, d))
}

/**
 * A window that reads as set into wall a->b: the glass on the wall and four
 * reveals standing `d` out round it, facing into the opening (the wall is
 * solid, so the reveal is built outwards rather than cut in).
 */
function recessed(win: Part, wall: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d: number) {
  const { P } = onWall(a, b)
  win.quad(P(s0, z0, 0.03), P(s1, z0, 0.03), P(s1, z1, 0.03), P(s0, z1, 0.03))
  wall.quad(P(s0, z0, 0), P(s0, z1, 0), P(s0, z1, d), P(s0, z0, d)) // left jamb, faces +s
  wall.quad(P(s1, z1, 0), P(s1, z0, 0), P(s1, z0, d), P(s1, z1, d)) // right jamb, faces -s
  wall.quad(P(s0, z1, 0), P(s1, z1, 0), P(s1, z1, d), P(s0, z1, d)) // head, faces down
  wall.quad(P(s1, z0, 0), P(s0, z0, 0), P(s0, z0, d), P(s1, z0, d)) // sill, faces up
}

// ---------------------------------------------------------------------------
// "macy's", traced: x-height 1, baseline 0, u to the right.

function macysPen(n = 5): { pen: Pen; star: [number, number]; width: number } {
  const pen = new Pen(), m = Math.max(2, n - 1)
  // m: stem and two round shoulders
  pen.moveTo([0, 0]).lineTo([0, 1])
  pen.moveTo([0, 0.6]).cubicTo([0.02, 0.9], [0.14, 1.0], [0.3, 1.0], n).cubicTo([0.47, 1.0], [0.56, 0.9], [0.56, 0.62], n).lineTo([0.56, 0])
  pen.moveTo([0.56, 0.6]).cubicTo([0.58, 0.9], [0.7, 1.0], [0.86, 1.0], n).cubicTo([1.03, 1.0], [1.12, 0.9], [1.12, 0.62], n).lineTo([1.12, 0])
  // a: single-storey round bowl and its stem
  const a0 = 1.3
  pen.circle([a0 + 0.43, 0.5], 0.43, 0.5, 2 * n + 4)
  pen.moveTo([a0 + 0.86, 1.0]).lineTo([a0 + 0.86, 0])
  // c: open to the right
  const c0 = 2.34
  pen.moveTo([c0 + 0.43 + 0.43 * Math.cos(0.75), 0.5 + 0.5 * Math.sin(0.75)])
  for (let i = 1; i <= 2 * n + 2; i++) {
    const t = 0.75 + (i / (2 * n + 2)) * (2 * Math.PI - 1.5)
    pen.lineTo([c0 + 0.43 + 0.43 * Math.cos(t), 0.5 + 0.5 * Math.sin(t)])
  }
  // y: two straight arms, the right one running on into the descender
  const y0 = 3.32
  pen.moveTo([y0, 1]).lineTo([y0 + 0.4, 0.02])
  pen.moveTo([y0 + 0.82, 1]).lineTo([y0 + 0.24, -0.4])
  // s
  const s0 = 4.42
  pen.moveTo([s0 + 0.64, 0.86]).cubicTo([s0 + 0.56, 0.97], [s0 + 0.44, 1.0], [s0 + 0.33, 1.0], m)
    .cubicTo([s0 + 0.15, 1.0], [s0 + 0.04, 0.9], [s0 + 0.04, 0.76], m)
    .cubicTo([s0 + 0.04, 0.56], [s0 + 0.24, 0.53], [s0 + 0.36, 0.5], m)
    .cubicTo([s0 + 0.54, 0.46], [s0 + 0.68, 0.4], [s0 + 0.68, 0.24], m)
    .cubicTo([s0 + 0.68, 0.08], [s0 + 0.54, 0.0], [s0 + 0.35, 0.0], m)
    .cubicTo([s0 + 0.2, 0.0], [s0 + 0.07, 0.06], [s0 + 0.0, 0.17], m)
  return { pen, star: [4.3, 1.12], width: 5.1 }
}

/** A five-pointed star prism (the Macy's star) at (cu, cv) of radius r, in letter units. */
function star(p: Part, place: (u: number, v: number, w: number) => V3, cu: number, cv: number, r: number, depth: number) {
  const pts: [number, number][] = []
  for (let k = 0; k < 10; k++) {
    const t = Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? r * 0.42 : r
    pts.push([cu + rr * Math.cos(t), cv + rr * Math.sin(t)])
  }
  const c = place(cu, cv, depth)
  for (let k = 0; k < 10; k++) {
    const a = pts[k], b = pts[(k + 1) % 10]
    p.tri(c, place(a[0], a[1], depth), place(b[0], b[1], depth))
    const A0 = place(a[0], a[1], 0), B0 = place(b[0], b[1], 0), A1 = place(a[0], a[1], depth), B1 = place(b[0], b[1], depth)
    p.quad(A0, B0, B1, A1)
  }
}

/** "macy's" on wall a->b, centred at s, baseline at z, x-height h. */
function macysOn(p: Part, a: XY, b: XY, s: number, z: number, h: number, out = 0.05, depth = 0.3, weight = 0.17, n = 5) {
  const { pen, star: st, width } = macysPen(n)
  const { P } = onWall(a, b)
  const s0 = s - (width * h) / 2
  const place = (u: number, v: number, w: number): V3 => P(s0 + u * h, z + v * h, out + w * h)
  strokes(p, pen.paths, { width: weight, depth: depth / h, place })
  star(p, place, st[0], st[1], 0.2, depth / h)
}

// ---------------------------------------------------------------------------

function build(detail: boolean): Parts {
  const P: Parts = { marble: new Part(), granite: new Part(), win: new Part(), roof: new Part(), sign: new Part(), wreath: new Part() }
  const { marble, granite, win, roof, sign, wreath } = P

  // Faces, a -> b to the viewer's right (outward is to the right of a -> b).
  const S: [XY, XY] = [[XW2, YS], [XE, YS]] // O'Farrell
  const E_OM: [XY, XY] = [[XE, YS], [XE, OM_Y1]] // Stockton, O'Connor Moffatt
  const E_IM: [XY, XY] = [[XE, OM_Y1], [XE, YN]] // Stockton, I. Magnin
  const N_IM: [XY, XY] = [[XE, YN], [IM_X0, YN]] // Geary, I. Magnin
  const W_IM: [XY, XY] = [[IM_X0, YN], [IM_X0, OM_Y1]] // I. Magnin over the Geary building
  const W_OM: [XY, XY] = [[XW2, OM_Y1], [XW2, YS]] // O'Connor Moffatt over the Powell hotels
  const W_N: [XY, XY] = [[XW, YN], [XW, YSTEP]] // Geary and middle blocks over the hotels

  // ===== I. Magnin =========================================================
  parapetBlock(marble, marble, roof, rect(IM_X0, OM_Y1, XE, YN), 0, IM_TOP, IM_ROOF, 0.6, 0.3)
  box(marble, roof, 14, 0.4, 46, 8, IM_ROOF, 58.5, 0.4) // south penthouse
  box(marble, roof, 24, 10, 48, 22, IM_ROOF, 51.0, 0.3)
  box(marble, roof, 29, 9, 37, 20, IM_ROOF, 54.0, 0.3)
  for (const [a, b] of [N_IM, E_IM]) {
    const g = Math.min(ground(a[0], a[1]), ground(b[0], b[1]))
    for (const c of IM_COLS) {
      if (detail) {
        for (const [z0, z1] of [...IM_ROWS, ...IM_TALL]) recessed(win, marble, a, b, c - 1.2, c + 1.2, z0, z1, 0.3)
      } else {
        // the punched grid, one flat panel per window
        for (const [z0, z1] of [...IM_ROWS, ...IM_TALL]) panel(win, a, b, c - 1.15, c + 1.15, z0, z1)
      }
    }
    // shop windows on the ground floor, between marble piers
    for (let k = 0; k < 5; k++) {
      const s0 = 2.0 + k * 7.6
      panel(win, a, b, s0, s0 + 5.8, g + 0.4, g + 5.6)
    }
    if (detail) {
      // the pierced parapet: a row of small openings under the coping
      const { L } = onWall(a, b)
      for (let s = 1.4; s < L - 1.2; s += 1.9) recessed(win, marble, a, b, s, s + 0.9, IM_TOP - 1.1, IM_TOP - 0.55, 0.25)
    }
  }
  // "macy's" over the top row of windows on Geary, and on the west face
  // (dark bronze letters by day, so in the window material, which also lights them at night)
  macysOn(win, N_IM[0], N_IM[1], (XE - IM_X0) / 2, 47.55, 1.95, 0.05, 0.3, 0.18, detail ? 5 : 3)
  if (detail) macysOn(win, W_IM[0], W_IM[1], 11.5, 47.55, 1.95)
  // west face over the Geary building and middle block: the top rows
  for (let s = 4; s < 40; s += 4.15) {
    if (detail) for (const [z0, z1] of IM_ROWS.slice(0, 1)) recessed(win, marble, W_IM[0], W_IM[1], s + 0.85, s + 3.25, z0, z1, 0.3)
    else panel(win, W_IM[0], W_IM[1], s + 0.95, s + 3.15, IM_ROWS[0][0], IM_ROWS[0][1])
  }

  // ===== Middle block ======================================================
  box(marble, roof, XW, YSTEP, IM_X0, GB_Y0, 0, MID_TOP, 0.35)
  {
    // its west face over the Powell hotels (31.6 m): two rows of windows
    const [a, b] = W_N
    for (let s = 20; s < 40; s += 4.2) {
      if (detail) { for (const z0 of [34.2, 38.0]) recessed(win, marble, a, b, s, s + 2.2, z0, z0 + 2.4, 0.25) }
      else panel(win, a, b, s, s + 2.2, 34.2, 40.4)
    }
  }

  // ===== Geary building ====================================================
  // Main block behind the terrace: the top floor and roof.
  box(granite, roof, XW, GB_Y0, IM_X0, GB_FRONT, 0, GB_TOP, 0.35)
  // The front strip, with the concave bay, up to the terrace.
  const front: XY[] = [[XW, GB_FRONT], [IM_X0, GB_FRONT], [IM_X0, YN], [CURVE[1], YN]]
  const NA = 6
  for (let i = 1; i < NA; i++) front.push(arcPt(TH0 - (2 * TH0 * i) / NA))
  front.push([CURVE[0], YN], [XW, YN])
  walls(granite, front, 0, CW_TOP)
  cap(roof, front, CW_TOP)
  // End pavilions, a little higher than the glass.
  for (const [x0, x1] of [PAV_W, PAV_E]) {
    box(granite, granite, x0, GB_FRONT + 0.2, x1, YN, CW_TOP - 0.5, PAV_TOP, 0.3)
    // their shop windows on the ground floor
    const a: XY = [x1, YN], b: XY = [x0, YN]
    panel(win, a, b, 0.9, x1 - x0 - 0.9, ground(x0, YN) + 0.4, G + 5.2)
  }
  // The top floor's glazing behind the terrace, and a rail on the terrace edge.
  {
    const a: XY = [IM_X0, GB_FRONT], b: XY = [XW, GB_FRONT]
    const L = IM_X0 - XW
    // one clean band of glass (the pergola over the terrace is left out: it read as noise)
    panel(win, a, b, 0.6, L - 0.6, CW_TOP + 0.7, GB_TOP - 1.0)
  }
  // Ground floor: shop windows between granite piers, the entrance under the curve.
  {
    const a: XY = [IM_X0, YN], b: XY = [XW, YN]
    const sOf = (x: number) => IM_X0 - x
    for (const [x0, x1] of [GLASS_W, GLASS_E]) {
      const n = Math.round((x1 - x0) / 4.4)
      for (let k = 0; k < n; k++) {
        const u0 = x0 + ((x1 - x0) * k) / n, u1 = x0 + ((x1 - x0) * (k + 1)) / n
        panel(win, a, b, sOf(u1) + 0.5, sOf(u0) - 0.5, ground(u0, YN) + 0.3, G + 5.4)
      }
    }
  }
  // Curtain wall, flat sections: glass, bay fins and floor bands.
  const fin = detail ? 0.3 : 0.45, band = detail ? 0.5 : 0.7
  for (const [x0, x1, n] of [[...GLASS_W, 5], [...GLASS_E, 3]] as [number, number, number][]) {
    const a: XY = [x1, YN], b: XY = [x0, YN], L = x1 - x0
    panel(win, a, b, 0, L, CW0, CW_TOP - 0.4, 0.02)
    for (let k = 0; k <= n; k++) {
      const s = (L * k) / n
      proud(granite, a, b, Math.max(0, s - fin / 2), Math.min(L, s + fin / 2), CW0 - 0.6, CW_TOP, 0.35)
      if (detail && k < n) {
        // a mid mullion in each bay
        const m = s + L / n / 2
        proud(granite, a, b, m - 0.09, m + 0.09, CW0, CW_TOP - 0.4, 0.2)
      }
    }
    for (const z of [...CW_FLOORS, CW_TOP - 0.4]) proud(granite, a, b, 0, L, z - band / 2, z + band / 2, 0.3)
  }
  // The concave bay: six glass facets, floor bands following the arc.
  for (let i = 0; i < NA; i++) {
    const t0 = TH0 - (2 * TH0 * i) / NA, t1 = TH0 - (2 * TH0 * (i + 1)) / NA
    const a = arcPt(t0), b = arcPt(t1) // x decreasing: a -> b to the viewer's right
    const { L } = onWall(a, b)
    panel(win, a, b, 0, L, CW0, CW_TOP - 0.4, 0.02)
    proud(granite, a, b, 0, detail ? 0.16 : 0.22, CW0, CW_TOP, 0.25)
    for (const z of [...CW_FLOORS, CW_TOP - 0.4]) proud(granite, a, b, 0, L, z - band / 2, z + band / 2, 0.25, true)
    // entrance doors under the curve
    panel(win, a, b, 0.2, L - 0.2, ground(a[0], YN) + 0.2, G + 5.6)
  }
  // Entrance canopy across the curve.
  box(granite, granite, CURVE[0] - 0.6, YN - 0.2, CURVE[1] + 0.6, YN + 2.4, 9.9, 10.4, 0.15)
  for (const [x0, x1] of [[CURVE[0] - 0.6, CURVE[0]], [CURVE[1], CURVE[1] + 0.6]]) box(granite, granite, x0, YN - 0.2, x1, YN, 0, 9.9, 0)
  // "macy's" over the curve, following it.
  {
    const { pen, star: st, width } = macysPen(detail ? 5 : 4)
    const h = 1.8, z0 = CW_TOP + 0.15, w0 = -(width * h) / 2
    // The reader faces south, so the word runs east to west (x decreasing):
    // s is arc length from the curve's middle, to the reader's right.
    const place = (u: number, v: number, w: number): V3 => {
      const s = w0 + u * h
      const [x, y] = arcPt(-s / R)
      const nx = CX - x, ny = CY - y, nl = Math.hypot(nx, ny)
      const out = 0.3 + w * h
      return [x + (nx / nl) * out, y + (ny / nl) * out, z0 + v * h]
    }
    strokes(sign, pen.paths, { width: 0.19, depth: 0.4 / h, place })
    star(sign, place, st[0], st[1], 0.22, 0.4 / h)
    // the band the letters stand on
    for (let i = 0; i < NA; i++) {
      const a = arcPt(TH0 - (2 * TH0 * i) / NA), b = arcPt(TH0 - (2 * TH0 * (i + 1)) / NA)
      proud(granite, a, b, 0, onWall(a, b).L, CW_TOP - 0.4, CW_TOP + 0.15, 0.55)
    }
    if (detail) macysOn(sign, [CURVE[1] + 0.6, YN + 2.4], [CURVE[0] - 0.6, YN + 2.4], (CURVE[1] - CURVE[0]) / 2 + 0.6, 9.95, 0.42, 0.02, 0.1)
  }
  // The holiday wreaths: one per bay and floor, five floors.
  {
    const seg = detail ? 12 : 8, ro = 1.5, ri = 0.92, d = detail ? 0.25 : 0.14
    const ring = (cx: number, cz: number, y: number) => {
      for (let k = 0; k < seg; k++) {
        const t0 = (k / seg) * 2 * Math.PI, t1 = ((k + 1) / seg) * 2 * Math.PI
        const O = (t: number, r: number, yy: number): V3 => [cx - r * Math.cos(t), yy, cz + r * Math.sin(t)]
        wreath.quad(O(t0, ri, y + d), O(t0, ro, y + d), O(t1, ro, y + d), O(t1, ri, y + d))
        if (detail) {
          wreath.quad(O(t0, ro, y + d), O(t0, ro, y), O(t1, ro, y), O(t1, ro, y + d))
          wreath.quad(O(t1, ri, y + d), O(t1, ri, y), O(t0, ri, y), O(t0, ri, y + d))
        }
      }
    }
    for (const [x0, x1, n] of [[...GLASS_W, 5], [...GLASS_E, 3]] as [number, number, number][]) {
      for (let k = 0; k < n; k++) {
        const cx = x0 + ((x1 - x0) * (k + 0.5)) / n
        for (let f = 0; f < 5; f++) ring(cx, CW_FLOORS[f] + CW_PITCH / 2, YN + 0.36)
      }
    }
  }
  // West faces of the Geary block over the hotels: plain, a band of windows.
  {
    const [a, b] = W_N
    for (let s = 4.8; s < 17; s += 4.2) {
      if (detail) recessed(win, granite, a, b, s, s + 2.4, CW_TOP + 0.4, GB_TOP - 1.2, 0.2)
      else panel(win, a, b, s, s + 2.4, CW_TOP + 0.4, GB_TOP - 1.2)
    }
  }

  // ===== O'Connor Moffatt ==================================================
  box(marble, roof, XW2, YS, OM_SPLIT, OM_Y1, 0, OM_TOP_W, 0.4)
  box(marble, roof, OM_SPLIT, YS, XE, OM_Y1, 0, OM_TOP_E, 0.4)
  for (const [x0, x1, y0, y1, z] of [
    [-6, 4, -38, -21, 48.4], [-15, -6, -24, -11, 53.7], [-27, -15, -8, -1, 50.4], [12, 24, -23, -14, 51.0], [-6, 3, -8, -1, 51.4],
  ]) box(marble, roof, x0, y0, x1, y1, 43.0, z, 0.3)
  // Street faces: dark base, piers, bays of three windows, an arched top floor.
  for (const [[a, b], nb] of [[S, 12], [E_OM, 5]] as [[XY, XY], number][]) {
    const { L, u } = onWall(a, b)
    const at = (s: number): XY => [a[0] + u[0] * s, a[1] + u[1] * s]
    const top = (s: number) => OM_TOP(at(s)[0])
    const bay = L / nb
    // the green marble base with its shop windows
    proud(win, a, b, 0, L, 0, OM_BASE - 0.4, 0.25)
    proud(marble, a, b, 0, L, OM_BASE - 0.4, OM_BASE + 0.1, 0.45) // the string course over it
    for (let k = 0; k <= nb; k++) {
      const s = k * bay, w = k === 0 || k === nb ? 1.4 : 1.1
      const s0 = Math.max(0, s - w / 2), s1 = Math.min(L, s + w / 2)
      proud(marble, a, b, s0, s1, OM_BASE + 0.1, top(s) - 1.2, 0.35) // piers
      if (detail && k > 0 && k < nb) box(marble, marble, ...pinnacle(at(s), u, top(s)), 0.05)
    }
    // cornice
    proud(marble, a, b, 0, L, top(L / 2) - 1.2, top(L / 2) - 0.4, 0.55)
    for (let k = 0; k < nb; k++) {
      const c = (k + 0.5) * bay
      // three lights: narrow, wide, narrow
      const lights: [number, number][] = [[c - 2.45, c - 1.35], [c - 0.95, c + 0.95], [c + 1.35, c + 2.45]]
      if (detail) {
        for (let f = 0; f < 8; f++) {
          const [z0, z1] = omFloor(f)
          for (const [s0, s1] of lights) recessed(win, marble, a, b, s0, s1, z0 + 0.7, z1 - 0.25, 0.22)
          // spandrel ornament between the floors
          if (f > 0) proud(marble, a, b, c - 0.6, c + 0.6, z0 + 0.05, z0 + 0.6, 0.1)
        }
      } else {
        // grouped: floors 1-3, 4-6, 7-8
        for (const [f0, f1] of [[0, 2], [3, 5], [6, 7]]) panel(win, a, b, c - 2.45, c + 2.45, omFloor(f0)[0] + 0.7, omFloor(f1)[1] - 0.25)
      }
      // the arched top floor
      const [z0, z1] = omFloor(8)
      for (const [s0, s1] of lights) {
        const r = (s1 - s0) / 2
        archPanel(win, a, b, s0, s1, z0 + 0.5, Math.min(z1 - 0.2, top(c) - 1.35) - r, 0.05, detail ? 8 : 6)
      }
    }
  }
  // The corner clock and the dark blade sign over it (Stockton & O'Farrell).
  {
    const cx = XE + 0.7, cy = YS - 0.7
    box(win, win, cx - 0.35, cy - 0.35, cx + 0.35, cy + 0.35, 10.5, 33.0, 0.1)
    box(marble, marble, XE - 0.1, YS - 0.15, XE + 0.45, YS + 0.1, 9.5, 10.5, 0) // bracket
    box(marble, marble, cx - 0.75, cy - 0.75, cx + 0.75, cy + 0.75, 8.2, 9.8, 0.15) // clock case
    if (detail) {
      for (const [nx, ny] of [[1, 0], [0, -1]] as [number, number][]) {
        const dir: XY = [-ny, nx]
        const c: V3 = [cx + nx * 0.77, cy + ny * 0.77, 9.0]
        for (let k = 0; k < 10; k++) {
          const t0 = (k / 10) * 2 * Math.PI, t1 = ((k + 1) / 10) * 2 * Math.PI
          const Q = (t: number): V3 => [c[0] + dir[0] * 0.6 * Math.cos(t), c[1] + dir[1] * 0.6 * Math.cos(t), c[2] + 0.6 * Math.sin(t)]
          sign.tri(c, Q(t0), Q(t1))
        }
      }
    }
  }
  // O'Connor Moffatt's west face over the Powell shops (24.6 m): windows and a sign.
  {
    const [a, b] = W_OM
    const L = OM_Y1 - YS
    for (let s = 2.5; s < L - 2; s += 4.1) {
      if (detail) {
        for (let f = 5; f < 8; f++) { const [z0, z1] = omFloor(f); recessed(win, marble, a, b, s, s + 2.0, z0 + 0.7, z1 - 0.3, 0.2) }
      } else panel(win, a, b, s, s + 2.0, omFloor(5)[0] + 0.7, omFloor(7)[1] - 0.3)
    }
    if (detail) macysOn(win, a, b, L / 2, 39.0, 1.6)
  }

  return P
}

/** A pier-top pinnacle on the cornice, as box bounds for `box`. */
function pinnacle(p: XY, u: XY, z: number): [number, number, number, number, number, number] {
  const n: XY = [u[1], -u[0]]
  const c: XY = [p[0] + n[0] * 0.2, p[1] + n[1] * 0.2]
  return [c[0] - 0.35, c[1] - 0.35, c[0] + 0.35, c[1] + 0.35, z - 0.4, z + 1.3]
}

const MATERIALS = (p: Parts): { part: Part; material: Swatch }[] => [
  { part: p.marble, material: finish('macys-marble', 0xece8e1) },
  { part: p.granite, material: finish('macys-granite', 0xd3ccc1) },
  { part: p.win, material: PALETTE.window },
  { part: p.roof, material: PALETTE.roof },
  { part: p.sign, material: finish('neon-macys', 0xf7f5f0, 0.5) },
  { part: p.wreath, material: finish('neon-wreath', 0x557f58) },
]

if (import.meta.main) {
  const extras = { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING }
  for (const [file, detail, maxTris, maxBytes] of [
    ['sf-macys-union-square.glb', false, 6500, 250 * 1024],
    ['sf-macys-union-square.detail.glb', true, 40000, 1536 * 1024],
  ] as const) {
    const list = MATERIALS(build(detail)).filter((x) => x.part.triangles > 0)
    const tris = list.reduce((n, { part }) => n + part.triangles, 0)
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    const glb = writeGlb("Macy's Union Square", list, extras)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`)
  }
}
