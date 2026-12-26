/**
 * New Hanover High School, 1307 Market Street, Wilmington, NC: the main
 * building, built 1920-22 to a design by William J. Wilkins. Three storeys of
 * tan brick with cream terracotta. Low and detail models, procedural, CC0-1.0.
 *   bun generators/ilm-new-hanover-high-school.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 354.4 (-5.6).
 * Origin -77.9322589, 34.2372819. The front faces south to Market Street.
 * z = 0 is 4.2 m on the lidar datum (NAVD88), the lowest ground under the
 * building, at its north-east corner; the front lawn is at 0.8 m. Every wall
 * runs down to 0. Elevation 0.
 *
 * IDENTITY. OSM way/746280298 (building=school), under the school's node
 * 6984041911. Architect and dates: Wikipedia, "New Hanover High School",
 * citing the Star-News, 21 April 2022.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid: the
 * wall lines (turned 0.9 degrees from the OSM outline, which they otherwise
 * match), roofs at 13.0 m, parapets 14.2-14.5 m, the raised middle block, the
 * two chimneys (21.6 m), the low arched roof of the north hall, the front
 * stair's landings and walls, the west link's roof (8.5 m) and width.
 * READ FROM PHOTOS: cameras were fitted to p1 (from the south-east) and p2
 * (from the south-west) on lidar corners, to within 0.2 m, and the window
 * groups, sills, heads, belt course and frieze read off on the wall planes;
 * the two agree. The front is symmetrical in them.
 * The west wing's window groups: p2, p3 and the wall's lean in the NAIP
 * orthophoto (public domain).
 * ESTIMATED: the last window group of the west wing; the whole east side, a
 * mirror of the west (lidar shows the same walls, porch and heights; no photo
 * shows it); the side stairs' last steps; the link's screens (drawn solid), floor and posts.
 * PLAIN, for want of a photo, without belt or frieze: both wings' north ends, the walls round the two
 * courts, the middle block and the north hall.
 * The link joins the building to the 1960s-looking block to the west, which is
 * a building of its own (way/979690878) and not modelled; nor is the footbridge
 * that runs on from the link over Market Street.
 * LEFT OUT: the lettering over the door, the frieze's pattern, the brick
 * frames on the blank bays, glazing bars, the flagpole, planting.
 *
 * Photos (evidence):
 *  p1 "Newhanoverhighschool2.jpg", BJ, public domain, 27 October 2009, Commons:
 *     the front from the south-east; all colours are from it
 *  p2 "New Hanover High School", Cat Tales (the 1929 yearbook), published in
 *     1929, public domain, https://archive.org/details/cattales19291929newh,
 *     image 13: the front and west side
 *  p3 "New Hanover High School, Wilmington, N. C.", Tichnor Brothers postcard,
 *     about 1930-45, Boston Public Library, "No known copyright
 *     restrictions", https://www.digitalcommonwealth.org/search/commonwealth:8c97nk15b:
 *     the same side. Its red brick is the printer's tint: p1 shows tan.
 * The side porches are drawn open, as in p2 and p3; a later glazing would not
 * show in the lidar or the orthophoto.
 * Night: windows glow, and the two globe lamps of the front stair.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, rect, extrudeShape, lathe } from './sea-tacoma-union-station'
import { box, grow, slabRing, panel, quadO } from './nash-tennessee-state-capitol'
import { writeLod, slab, parapet, edgeFace } from './ilm-federal-courthouse'
import { holedWall, type Hole } from './ilm-johnnie-mercers-pier'

const G = 0.8 // the front lawn
const ROOF = 13.0, TOP = 14.25, BELT0 = 4.2, BELT1 = 4.85, FR0 = 12.2, FR1 = 13.1
const YS = -23.4, YR = -21.6 // the pavilions' fronts, the walls between them
const XW = -36.15, XE = 36.85, C = 0.35 // the ends, the front's centre line
const YN = 39.7, PY0 = -14.6, PY1 = -6.45, POUT = 3.95 // the wings' north ends; the side porches
/** The three storeys' windows. */
const Z0: XY = [2.0, 4.0], Z1: XY = [5.75, 8.0], Z2: XY = [9.7, 12.0]

/** The wall round the front range and two wings, counter-clockwise, without the porches. */
const RING: XY[] = [
  [XW, YS], [-27.9, YS], [-27.9, YR], [-8.6, YR], [-8.6, YS], [9.3, YS], [9.3, YR], [28.6, YR], [28.6, YS], [XE, YS],
  [XE, YN], [18, YN], [18, 18], [25.5, 18], [25.5, -3.4], [-24.8, -3.4], [-24.8, 14.05], [-17.4, 14.05], [-17.4, YN], [XW, YN],
]

function build(D: boolean) {
  const brick = new Part(), cream = new Part(), roof = new Part(), win = new Part(), red = new Part(), lamp = new Part()

  // ---------------------------------------------------------------- the body
  prism(brick, null, RING, 0, TOP); capRing(brick, RING, 0, false)
  capRing(roof, grow(RING, -0.4), ROOF)
  parapet(brick, RING, ROOF, TOP, 0.4)
  /** Bands along the street walls only (the first ten edges and the west side), mitred over at the corners. */
  const band = (z0: number, z1: number, g: number) => RING.forEach((a, i) => {
    if (i > 9 && i < RING.length - 1) return
    const b = RING[(i + 1) % RING.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const out = (k: number) => { const n = RING.length, p = RING[(k + n - 1) % n], q = RING[k % n], t = RING[(k + 1) % n]; return (q[0] - p[0]) * (t[1] - q[1]) - (q[1] - p[1]) * (t[0] - q[0]) > 0 }
    slab(cream, edgeFace(a, b), out(i) ? -g : 0, out(i + 1) ? L + g : L, z0, z1, 0, g)
  })
  band(BELT0, BELT1, 0.12); band(FR0, FR1, 0.1)
  if (D) { band(FR1 - 0.02, FR1 + 0.16, 0.24); band(FR0 - 0.02, FR0 + 0.12, 0.16) }
  if (D) RING.forEach((a, i) => { // the water table, broken at the porches
    if (i > 9 && i < RING.length - 1) return
    const b = RING[(i + 1) % RING.length], f = edgeFace(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const cut = i === 9 ? [PY0 - YS, PY1 - YS] : i > 9 ? [YN - PY1, YN - PY0] : [L, L]
    slab(cream, f, 0, cut[0], 1.55, 1.75, 0, 0.07); if (cut[1] < L) slab(cream, f, cut[1], L, 1.55, 1.75, 0, 0.07)
  })
  // the white coping, on the outer edge only
  const coping = (ring: XY[], z: number) => { const o = grow(ring, 0.08); prism(cream, null, o, z, z + 0.14); parapet(cream, o, z, z + 0.14, 0.5) }
  coping(RING, TOP)
  { // the centre pavilion's parapet steps up in the middle (p1)
    const f: Face = { o: [C, YS, 0], n: [0, -1] }
    slab(brick, f, -7, 7, TOP + 0.1, TOP + 0.42, -0.4, 0); slab(cream, f, -7.05, 7.05, TOP + 0.42, TOP + 0.56, -0.45, 0.08)
    quadO(brick, [C - 7, YS + 0.4, TOP + 0.1], [C + 7, YS + 0.4, TOP + 0.1], [C + 7, YS + 0.4, TOP + 0.42], [C - 7, YS + 0.4, TOP + 0.42], [0, 1, 0])
  }

  // ---------------------------------------------------------------- the middle block, its low side strips, the north hall, chimneys
  const plain = (r: XY[], zr: number, z1: number) => { prism(brick, null, r, 0, z1); capRing(brick, r, 0, false); capRing(roof, grow(r, -0.35), zr); parapet(cream, r, zr, z1, 0.35); slabRing(cream, grow(r, 0.06), z1 - 0.12, z1 + 0.02, null) }
  plain(rect(-10.6, -10.8, 11.15, 19.2), 14.2, 14.55)
  plain(rect(-14.9, 9.7, -10.5, 19.3), 9.2, 9.7); plain(rect(11.05, 9.7, 14.8, 19.3), 9.3, 9.8)
  { // the hall: brick walls under one low arched roof
    const x0 = -13.9, x1 = 13.6, y0 = 19.1, y1 = 49.2, m = (x0 + x1) / 2, w = (x1 - x0) / 2, n = D ? 12 : 6
    const zAt = (x: number) => 8.6 + 2.0 * (1 - ((x - m) / w) ** 2)
    const pts = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n)
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[i + 1], za = zAt(a), zb = zAt(b)
      quadO(roof, [a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], [za - zb, 0, b - a])
      quadO(brick, [a, y1, 0], [b, y1, 0], [b, y1, zb], [a, y1, za], [0, 1, 0])
      quadO(brick, [a, y0, 0], [b, y0, 0], [b, y0, zb], [a, y0, za], [0, -1, 0])
    }
    for (const [x, e] of [[x0, -1], [x1, 1]]) { quadO(brick, [x, y0, 0], [x, y1, 0], [x, y1, zAt(x)], [x, y0, zAt(x)], [e, 0, 0]); box(cream, x - 0.12, y0 + 0.2, x + 0.12, y1 + 0.1, 8.35, 8.72) }
    capRing(brick, rect(x0, y0, x1, y1), 0, false)
  }
  for (const x of [-2.7, 3.55]) {
    box(brick, x - 0.95, -11.0, x + 0.95, -9.1, ROOF, 21.5, null)
    if (D) box(cream, x - 1.02, -11.07, x + 1.02, -9.03, 20.5, 20.65)
    box(roof, x - 1.0, -11.05, x + 1.0, -9.05, 21.4, 21.6)
  }
  // stair heads and plant on the roof (lidar)
  for (const [x0, y0, x1, y1] of [[-23.2, -15.1, -19.9, -10.6], [16.8, -14, 19.4, -9.8], [-29.2, 27, -25.8, 29.6], [25.6, 23.6, 28, 26.6]]) box(roof, x0, y0, x1, y1, ROOF, y0 > 0 ? 14.7 : 15.25)

  // ---------------------------------------------------------------- windows
  /** One sash window: a cream frame, two sashes. */
  const sash = (f: Face, s: number, w: number, [z0, z1]: XY, d: number, sill = true) => {
    if (sill) slab(cream, f, s - w / 2 - 0.12, s + w / 2 + 0.12, z0 - 0.2, z0, d, d + 0.14)
    if (!D) { panel(win, f, s, w, z0, z1, d + 0.05); return }
    panel(cream, f, s, w, z0, z1, d + 0.03)
    const m = z0 + (z1 - z0) * 0.5
    for (const [a, b] of [[z0 + 0.1, m - 0.05], [m + 0.05, z1 - 0.1]]) panel(win, f, s, w - 0.18, a, b, d + 0.055)
  }
  /** A classroom's front: a terracotta frame over two storeys with six sashes in three pairs on each, four windows below. */
  const group = (f: Face, s: number, ground = true) => {
    slab(cream, f, s - 3.75, s + 3.75, BELT1 - 0.05, FR0 + 0.05, 0, 0.1)
    for (const z of [Z1, Z2]) {
      if (D) slab(cream, f, s - 3.35, s + 3.35, z[0] - 0.22, z[0], 0.1, 0.26)
      for (const k of [-2.24, 0, 2.24]) {
        if (!D) { panel(win, f, s + k, 1.98, z[0], z[1], 0.15); continue }
        for (const e of [-1, 1]) sash(f, s + k + e * 0.51, 0.96, z, 0.1, false)
      }
    }
    if (D) {
      for (const k of [-3.42, -1.12, 1.12, 3.42]) slab(cream, f, s + k - 0.09, s + k + 0.09, BELT1, FR0, 0.1, 0.2) // the frame's uprights
      for (const k of [-2.24, 0, 2.24]) slab(cream, f, s + k - 0.8, s + k + 0.8, 8.4, 9.15, 0.1, 0.17) // the panels between storeys
    }
    if (ground) for (const k of [-2.85, -0.95, 0.95, 2.85]) sash(f, s + k, 1.0, Z0, 0)
  }
  /** A brick strip's narrow windows, one to a storey. */
  const slit = (f: Face, s: number, w = 0.45) => { for (const z of [Z0, Z1, Z2]) sash(f, s, w, z, 0) }

  const south = (y: number): Face => ({ o: [C, y, 0], n: [0, -1] }), F = south(YS), R = south(YR) // s runs east from the centre line
  for (const e of [-1, 1]) {
    group(R, e * 22.6); group(R, e * 14.35)
    slit(R, e * 27.3); slit(R, e * 9.75)
    for (const k of [-1.75, 0, 1.75]) sash(F, e * 32.4 + k, 1.05, Z0, 0) // the end pavilions, blank above
    if (D) for (const [a, b, z0, z1] of [[-3, 3, 5.5, 5.62], [-3, 3, 11.4, 11.52], [-3, -2.88, 5.62, 11.4], [2.88, 3, 5.62, 11.4]]) slab(brick, F, e * 32.4 + a, e * 32.4 + b, z0, z1, 0, 0.08)
  }
  // the centre pavilion's returns
  slit({ o: [-8.6, -22.5, 0], n: [-1, 0] }, 0, 0.4); slit({ o: [9.3, -22.5, 0], n: [1, 0] }, 0, 0.4)

  // ---------------------------------------------------------------- the entrance bay: terracotta over two storeys (p1)
  {
    slab(cream, F, -6.95, 6.95, BELT1 - 0.05, FR0 + 0.05, 0, 0.14)
    for (const e of [-1, 1]) for (const k of [3.4, 5.75]) {
      for (const z of [Z1, Z2]) {
        if (D) { for (const q of [-0.45, 0.45]) sash(F, e * k + q, 0.84, z, 0.14, false); slab(cream, F, e * k - 1, e * k + 1, z[0] - 0.22, z[0], 0.14, 0.32) } else panel(win, F, e * k, 1.75, z[0], z[1], 0.19)
      }
      if (D) slab(cream, F, e * k - 0.85, e * k + 0.85, 8.5, 9.1, 0.14, 0.22)
      sash(F, e * k, 1.15, Z0, 0)
    }
    if (D) for (const e of [-1, 1]) for (const k of [2.1, 4.57, 6.85]) slab(cream, F, e * k - 0.14, e * k + 0.14, BELT1, FR0, 0.14, 0.34) // engaged piers
    // the door bay projects: doors under a transom, the name panel, one window, the cartouche
    slab(cream, F, -1.75, 1.75, BELT0, FR0, 0.12, 0.4)
    slab(cream, F, -1.95, 1.95, 8.95, 9.2, 0.4, 0.72); slab(cream, F, -1.7, 1.7, 8.1, 8.95, 0.4, 0.5)
    panel(win, F, 0, 1.8, 6.6, 7.85, 0.45)
    if (D) {
      panel(roof, F, 0, 1.9, 4.25, 6.5, 0.43)
      for (const e of [-1, 1]) { panel(cream, F, e * 0.47, 0.86, 4.3, 6.45, 0.46); panel(win, F, e * 0.47, 0.42, 5.0, 6.2, 0.49) }
      for (const k of [-0.3, 0.3]) panel(cream, F, k, 0.07, 6.6, 7.85, 0.48)
      panel(cream, F, 0, 1.8, 7.18, 7.27, 0.48)
    } else panel(win, F, 0, 1.6, 4.9, 6.3, 0.45)
    sash(F, 0, 1.25, [9.6, 11.75], 0.4)
    extrudeShape(cream, F, [[-0.55, 11.95], [0.55, 11.95], [0.95, 12.45], [0.85, 13.1], [0.4, 13.45], [-0.4, 13.45], [-0.85, 13.1], [-0.95, 12.45]], 0.1, 0.62)
  }

  // ---------------------------------------------------------------- the front stair: one flight to a landing, then one to each side (lidar, p1-p3)
  {
    const xl = C - 2.05, xr = C + 2.05, PLAT = 4.2, LAND = 2.6, SIDE = 1.4, yb = -25.7, ya = -28.2, yf = -30.45, yo = -30.95
    box(red, xl - 0.4, yb, xr + 0.4, YS, 0, PLAT) // the platform at the doors
    const flight = (n: number, z0: number, z1: number, put: (t0: number, t1: number, z: number) => void) => { for (let k = 0; k < n; k++) put(k / n, (k + 1) / n, z0 + ((z1 - z0) * (k + 1)) / (n + 1)) }
    flight(D ? 9 : 4, PLAT, LAND, (a, b, z) => box(red, xl, yb + (ya - yb) * b, xr, yb + (ya - yb) * a, 0, z))
    box(red, xl - 0.4, yf, xr + 0.4, ya, 0, LAND)
    /** A wall in a plane of constant x or y, from a side outline [along, z]. */
    const wallY = (x0: number, x1: number, out: XY[]) => { extrudeShape(brick, { o: [x1, 0, 0], n: [1, 0] }, out, x0 - x1, 0); extrudeShape(brick, { o: [x0, 0, 0], n: [-1, 0] }, out.map(([y, z]) => [-y, z] as XY), 0, 0, false) }
    const wallX = (y0: number, y1: number, out: XY[]) => { extrudeShape(brick, { o: [0, y0, 0], n: [0, -1] }, out, y0 - y1, 0); extrudeShape(brick, { o: [0, y1, 0], n: [0, 1] }, out.map(([x, z]) => [-x, z] as XY), 0, 0, false) }
    /** A sloping cream coping between two points of a wall that runs along x or y. */
    const cope = (a: V3, b: V3, w: number) => {
      const alongX = Math.abs(b[0] - a[0]) > 1e-6, u: V3 = alongX ? [0, w, 0] : [w, 0, 0], h = 0.16
      const P = (p: V3, e: number, k: number): V3 => [p[0] + e * u[0], p[1] + e * u[1], p[2] + k * h]
      quadO(cream, P(a, -1, 1), P(b, -1, 1), P(b, 1, 1), P(a, 1, 1), [0, 0, 1])
      for (const e of [-1, 1]) quadO(cream, P(a, e, 0), P(b, e, 0), P(b, e, 1), P(a, e, 1), [e * u[0], e * u[1], 0])
      const d: V3 = [b[0] - a[0], b[1] - a[1], 0]
      quadO(cream, P(a, -1, 0), P(a, 1, 0), P(a, 1, 1), P(a, -1, 1), [-d[0], -d[1], 0]); quadO(cream, P(b, -1, 0), P(b, 1, 0), P(b, 1, 1), P(b, -1, 1), d)
    }
    for (const e of [-1, 1]) {
      const x = C + e * 2.25, x0 = x - 0.22, x1 = x + 0.22
      wallY(x0, x1, [[YS, 0], [YS, 4.75], [yb - 0.1, 4.75], [-27.2, 3.85], [-27.2, 0]])
      cope([x, YS, 4.75], [x, yb - 0.1, 4.75], 0.3); cope([x, yb - 0.1, 4.75], [x, -27.2, 3.85], 0.3)
      box(brick, x - 0.42, -28.1, x + 0.42, -27.2, 0, 4.0, null); box(cream, x - 0.5, -28.18, x + 0.5, -27.12, 4.0, 4.15) // the lamp piers
      lathe(roof, x, -27.65, D ? [[0.2, 4.15], [0.1, 4.45], [0.1, 5.05], [0.22, 5.25]] : [[0.13, 4.15], [0.13, 5.2]], D ? 8 : 4)
      lathe(lamp, x, -27.65, [[0, 5.2], [0.27, 5.34], [0.32, 5.55], [0.2, 5.82], [0, 5.88]], D ? 10 : 6)
      // the side flight, and the walls before and behind it
      const X = (d: number) => C + e * d
      flight(D ? 6 : 3, LAND, SIDE, (a, b, z) => box(red, Math.min(X(2.45 + 1.95 * a), X(2.45 + 1.95 * b)), yf, Math.max(X(2.45 + 1.95 * a), X(2.45 + 1.95 * b)), ya, 0, z))
      box(red, Math.min(X(4.4), X(5.9)), yf, Math.max(X(4.4), X(5.9)), ya, 0, SIDE)
      flight(D ? 3 : 2, SIDE, G, (a, b, z) => box(red, Math.min(X(5.9 + 0.9 * a), X(5.9 + 0.9 * b)), yf, Math.max(X(5.9 + 0.9 * a), X(5.9 + 0.9 * b)), ya, 0, z))
      for (const [y0, y1] of [[ya, ya + 0.45]]) {
        wallX(y0, y1, [[X(2.66), 0], [X(2.66), 2.95], [X(4.1), 2.0], [X(6.1), 2.0], [X(6.1), 0]])
        cope([X(2.66), (y0 + y1) / 2, 2.95], [X(4.1), (y0 + y1) / 2, 2.0], 0.3); cope([X(4.1), (y0 + y1) / 2, 2.0], [X(6.1), (y0 + y1) / 2, 2.0], 0.3)
      }
      cope([X(2.2), yf - 0.25, 3.5], [X(3.7), yf - 0.25, 2.0], 0.33); cope([X(3.7), yf - 0.25, 2.0], [X(6.1), yf - 0.25, 2.0], 0.33)
    }
    wallX(yo, yf, [[C - 6.1, 0], [C - 6.1, 2.0], [C - 3.7, 2.0], [C - 2.2, 3.5], [C + 2.2, 3.5], [C + 3.7, 2.0], [C + 6.1, 2.0], [C + 6.1, 0]])
    cope([C - 2.2, yf - 0.25, 3.5], [C + 2.2, yf - 0.25, 3.5], 0.33)
    // the basement doors under the platform (p1, p2)
    for (const e of [-1, 1]) panel(cream, { o: [C + e * 2.47, 0, 0], n: [e, 0] }, e * -24.7, 1.1, G, 2.95, 0.04)
  }

  // ---------------------------------------------------------------- the sides
  for (const e of [-1, 1]) {
    const xw = e < 0 ? XW : XE, side: Face = { o: [xw, 0, 0], n: [e, 0] }, at = (y: number) => e * y // s runs north on the east side, south on the west
    group(side, at(-18.45)) // the end pavilion's return
    group(side, at(-1.75)); slit(side, at(3.3)); slit(side, at(6.55)); group(side, at(12.05)); group(side, at(20.35)); slit(side, at(26)); group(side, at(33))

    // the porch: three open storeys, terracotta round each opening
    const xo = xw + e * POUT, k = 0.5, sill = e < 0 ? 1.25 : G + 0.05 // the ground is higher on the west
    const ring: XY[] = e < 0 ? [[xo, PY0], [xw, PY0], [xw, PY1], [xo, PY1]] : [[xw, PY0], [xo, PY0], [xo, PY1], [xw, PY1]]
    for (let i = 0; i < 4; i++) {
      const a = ring[i], b = ring[(i + 1) % 4]
      if (a[0] === xw && b[0] === xw) continue // against the building
      const f = edgeFace(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), wide = L > 5, w = wide ? 4.4 : 1.6
      const holes: Hole[] = [[L / 2 - w / 2, L / 2 + w / 2, sill, 3.95], [L / 2 - w / 2, L / 2 + w / 2, 5.75, 8.15], [L / 2 - w / 2, L / 2 + w / 2, 9.7, 12.05]]
      holedWall(brick, f, 0, L, 0, TOP, holes, 0, k)
      const inner: Face = { o: [f.o[0] - f.n[0] * k, f.o[1] - f.n[1] * k, 0], n: [-f.n[0], -f.n[1]] }
      holedWall(brick, inner, -L, 0, 0, TOP, holes.map(([p, q, r, s]) => [-q, -p, r, s]))
      if (D) for (const [q0, q1] of [[0, L / 2 - w / 2], [L / 2 + w / 2, L]]) slab(cream, f, q0, q1, 1.55, 1.75, 0, 0.07)
      const m = w / 2 + 0.45 // the frame: two uprights and the bands between storeys
      for (const q of [L / 2 - m, L / 2 + m - 0.45]) slab(cream, f, q, q + 0.45, BELT1, FR0, 0, 0.1)
      slab(cream, f, L / 2 - w / 2, L / 2 + w / 2, BELT1, 5.75, 0, 0.1); slab(cream, f, L / 2 - w / 2, L / 2 + w / 2, 8.15, 9.7, 0, 0.1)
      if (D) for (const z of [5.75, 9.7]) slab(cream, f, L / 2 - m, L / 2 + m, z - 0.2, z + 0.02, 0.1, 0.26)
    }
    for (const z of [sill, 4.6, 8.9]) panel(win, side, at((PY0 + PY1) / 2), 1.7, z + 0.05, z + 2.5, 0.04) // the glazed doors behind (p3)
    for (const z of [4.6, 8.9]) box(cream, Math.min(xw, xo - e * 0.3), PY0 + 0.3, Math.max(xw, xo - e * 0.3), PY1 - 0.3, z - 0.3, z)
    const pr = grow(ring, -0.4)
    capRing(roof, pr, ROOF); capRing(cream, pr, ROOF - 0.35, false); parapet(brick, ring, ROOF, TOP, 0.4)
    bandsOpen(ring); coping(ring, TOP)
  }
  /** Belt and frieze round a porch, hollow so the storeys stay open. */
  function bandsOpen(ring: XY[]) {
    for (const [z0, z1, g] of [[BELT0, BELT1, 0.12], [FR0, FR1, 0.1], ...(D ? [[FR1 - 0.02, FR1 + 0.16, 0.24]] : [])]) {
      const o = grow(ring, g); prism(cream, null, o, z0, z1); parapet(cream, o, z1 - 0.01, z1, g + 0.01)
      const i = grow(ring, 0)
      o.forEach((a, k) => { const l = (k + 1) % 4; quadO(cream, [a[0], a[1], z0], [o[l][0], o[l][1], z0], [i[l][0], i[l][1], z0], [i[k][0], i[k][1], z0], [0, 0, -1]) })
    }
  }

  // ---------------------------------------------------------------- the screened link to the block on the west (lidar, p1)
  {
    const x0 = -64.6, x1 = XW - POUT, y0 = -12.3, y1 = -8.9
    box(roof, x0, y0 - 0.15, x1, y1 + 0.15, 8.2, 8.5); box(roof, x0, y0, x1, y1, 4.15, 4.65)
    box(roof, x0, y0 + 0.02, x1, y1 - 0.02, 4.65, 8.2, null) // the screens
    const n = D ? 14 : 7
    for (const [y, e] of [[y0, -1], [y1, 1]]) {
      const f: Face = { o: [e < 0 ? x0 : x1, y, 0], n: [0, e] }, L = x1 - x0, w = L / n
      for (let i = 0; i <= n; i++) { const s = Math.min(L - 0.08, Math.max(0.08, i * w)); slab(cream, f, s - 0.08, s + 0.08, 4.65, 8.2, -0.02, 0.08) }
      if (D) slab(cream, f, 0, L, 5.65, 5.77, -0.02, 0.05)
    }
    for (const x of [-63.8, -58, -52.2, -46.4]) for (const y of [y0 + 0.25, y1 - 0.25]) box(cream, x - 0.17, y - 0.17, x + 0.17, y + 0.17, 0, 4.15, null)
  }

  return writeLod('ilm-new-hanover-high-school', 'New Hanover High School', [
    { part: brick, material: finish('hanover-brick', 0xba9a72) },
    { part: cream, material: finish('hanover-terracotta', 0xf1ead9) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('hanover-steps', 0xb5786a) },
    { part: lamp, material: finish('lamp', 0xf4efe2) },
  ], { bearing: 354.4, replaces: ['way/746280298'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
