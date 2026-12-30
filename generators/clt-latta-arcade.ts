/**
 * Latta Arcade and Brevard Court (320 S Tryon St, 1914-15; William H.
 * Peeps for Edward Dilworth Latta's Charlotte Consolidated Construction
 * Company), Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/clt-latta-arcade.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor (the
 * centroid of the OSM outline way/1047699822) on the lowest ground. Placed at
 * bearing 47.93, square to Uptown's grid: +x faces South Tryon Street, -x
 * runs back to Brevard Court.
 *
 * Identity:
 *  - the cream two-storey front on Tryon under a band of grey-green tile
 *    roof, its dentilled cornice, the central entrance recessed 0.7 m
 *    between two stone pilasters, with a semicircular fanlit arch (its
 *    soffit drawn back to the recessed wall) and keystone over the "LATTA
 *    ARCADE" band, shopfronts either side (Dmadeo's exterior photo);
 *  - the long skylit arcade behind it, a glass gable over the middle
 *    (interior photo; lidar's ridge);
 *  - the low shops of Brevard Court at the back.
 *
 * Evidence:
 *  - OSM: way/1047699822 (Latta Arcade, 2 levels), way/1047699832 and
 *    way/1047699833 (Brevard Court shops, 2 levels). National Register
 *    1975; built 1914 (Wikipedia "Latta Arcade"; the sidewalk plaque says
 *    opened 1915).
 *  - Lidar: USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17), 1 m grid,
 *    read in this frame. Street 5.0 m above the box's lowest return;
 *    heights from it. Front block 12.5 m (x 16-27); arcade ranges 9.3 m;
 *    the skylight's ridge 11.2 m over |y| ≤ 3; Brevard Court shops 7.5 m;
 *    the passage at |y| < 3 west of the arcade is open ground.
 *  - Photos (Wikimedia Commons): "Latta Arcade Exterior, Charlotte,
 *    NC.JPG" (Dmadeo, CC BY-SA 3.0,
 *    https://commons.wikimedia.org/wiki/File:Latta_Arcade_Exterior,_Charlotte,_NC.JPG);
 *    "Latta Arcade Charlotte.jpg" (EricCable, CC BY-SA 3.0, the entrance
 *    and pilasters, https://commons.wikimedia.org/wiki/File:Latta_Arcade_Charlotte.jpg);
 *    "Latta Arcade, interior, Charlotte, NC.JPG" (Dmadeo, CC BY-SA 3.0,
 *    the skylight and the Brevard Court end,
 *    https://commons.wikimedia.org/wiki/File:Latta_Arcade,_interior,_Charlotte,_NC.JPG).
 *    No commercial imagery or 3D tiles; no look-only sources.
 *
 * Next door: 300 South Tryon (clt-300-south-tryon) stands north-east of
 * the arcade. The two OSM outlines do not overlap (a 1-2 m gap); each model
 * stays inside its own outline and lists only its own ways.
 *
 * Reworked December 2026 for its sign, an exception to STYLE.md's "only famous
 * signs" at the user's request: LATTA ARCADE in thin Roman capitals, tan on a
 * dark blue-grey granite band over the door, 5.7 x 0.56 m, letters 0.36 m high
 * and 3.75 m long, each traced from Dmadeo's square-on photo (the A's from
 * EricCable's, which has no lamp post in front). In the detail model only: they
 * are too small to read from afar. No photo shows the band lit. "320 South
 * Tryon" and the shops' signs are left out. The photos are from 2012 and 2013;
 * accounts of the block from 2026 describe new tenants and no change to the
 * building.
 *
 * The front was redrawn with it, measured on the same photo at 79 px/m (from
 * the cornice at 10.2 m): the pilasters 5.1 m high, not 6.3; the band at
 * 5.2-5.8 m, not 5.8-6.7; the arch springing at 6.5 m, not 7.1, with a 1.75 m
 * glass and a 2.5 m moulding; a square cross-barred window either side of it;
 * stone piers between shopfronts under tan panels; a marble base; the dentils.
 *
 * Estimated: the bays past the photo's edges and behind its trees (|y| over
 * 10 m) and the tall upper windows there, repeated from the ones that show;
 * the entrance's depth (0.7 m).
 *
 * Doubts: Brevard Court and the arcade's back are seen only from inside; drawn
 * plain, cream, with shopfronts. The side walls are party walls and get no
 * windows. The tile band rises to the lidar's 12.5 m.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { shape, type Face } from './venue-kit'
import type { Pt } from './lettering'
import { cap, panel, rect, walls, type XY } from './chi-aon-center'

const BEARING = 47.93
const ANCHOR: [number, number] = [35.2254639, -80.8462695]

/** The band's Roman capitals as flat outlines, in cap heights from the letter's left edge. */
const T1 = 0.12, T0 = 0.05 // thick and thin strokes
const slab = (u0: number, u1: number, v: number): Pt[] => [[u0, v], [u1, v], [u1, v + T0], [u0, v + T0]]
const stem = (u: number, w = T1): Pt[] => [[u, 0], [u + w, 0], [u + w, 1], [u, 1]]
/** A bowl from angle a to b (degrees), thickest at its side: strips between an outer and an inner ellipse. */
const bowl = (cu: number, cv: number, ru: number, rv: number, a: number, b: number, n: number): Pt[][] => {
  const at = (t: number, k: 0 | 1): Pt => [cu + (ru - k * T1) * Math.cos(t), cv + (rv - k * T0) * Math.sin(t)]
  return Array.from({ length: n }, (_, i) => {
    const [t, w] = [a + (b - a) * i / n, a + (b - a) * (i + 1) / n].map(d => d * Math.PI / 180)
    return [at(t, 0), at(w, 0), at(w, 1), at(t, 1)]
  })
}
const LETTERS: Record<string, Pt[][]> = {
  L: [stem(0.1), slab(0, 0.32, 0.95), [[0, 0], [0.56, 0], [0.62, 0.24], [0.58, 0.24], [0.5, T0], [0, T0]]],
  A: [[[0.4, 1], [0.5, 1], [0.86, T0], [0.72, T0], [0.4, 0.88]], [[0.4, 1], [0.44, 0.9], [0.13, T0], [0.07, T0]], [[0.22, 0.32], [0.62, 0.32], [0.6, 0.37], [0.24, 0.37]], slab(0, 0.24, 0), slab(0.64, 0.94, 0)],
  T: [stem(0.37), slab(0.25, 0.61, 0), [[0, 0.78], [0.04, 0.78], [0.08, 0.95], [0.78, 0.95], [0.82, 0.78], [0.86, 0.78], [0.84, 1], [0.02, 1]]],
  R: [stem(0.1), slab(0, 0.34, 0), slab(0, 0.3, 0.95), slab(0.22, 0.32, 0.47), ...bowl(0.3, 0.735, 0.31, 0.265, -90, 90, 5), [[0.34, 0.49], [0.47, 0.49], [0.86, T0], [0.93, 0], [0.76, 0]]],
  C: [...bowl(0.5, 0.5, 0.5, 0.52, 48, 312, 8), [[0.8, 0.7], [0.84, 0.7], [0.84, 0.96], [0.8, 0.9]]],
  D: [stem(0.1), slab(0, 0.42, 0), slab(0, 0.42, 0.95), ...bowl(0.4, 0.5, 0.56, 0.5, -90, 90, 7)],
  E: [stem(0.1), [[0, 0], [0.6, 0], [0.66, 0.24], [0.62, 0.24], [0.54, T0], [0, T0]], [[0, 0.95], [0.52, 0.95], [0.55, 0.78], [0.59, 0.78], [0.59, 1], [0, 1]], [[0.22, 0.49], [0.44, 0.49], [0.44, 0.4], [0.48, 0.4], [0.48, 0.64], [0.44, 0.64], [0.44, 0.54], [0.22, 0.54]]],
}
/** Each letter's left edge, read off the photo. */
const WORDS: [string, number][] = [['L', 0], ['A', 0.75], ['T', 1.62], ['T', 2.5], ['A', 3.33], ['A', 4.7], ['R', 5.83], ['C', 6.62], ['A', 7.64], ['D', 8.7], ['E', 9.8]]

function build(detail: boolean) {
const stucco = new Part(), trim = new Part(), tile = new Part(), win = new Part(), sky = new Part(), band = new Part()
const roof = band // the flat roofs are dark in the aerial, near the granite's grey

const FX0 = 16, FX1 = 26.6, FY0 = -15.1, FY1 = 15.3
const CORNICE = 10.2, FRONT_TOP = 12.5, RANGE = 9.3, DEPTH = 0.7

// --- The arcade's two-storey ranges, and the skylit spine between them.
{
  const A: XY[] = [[-27.6, -14.1], [0.9, -14.1], [0.9, -15.1], [FX0, -15.1], [FX0, 15.3], [3.0, 15.3], [3.0, 14.1], [-27.6, 14.1]]
  walls(stucco, A, 0, RANGE)
  cap(roof, A, RANGE)
  // a pale coping
  walls(trim, A, RANGE - 0.4, RANGE + 0.15)
  // spine: clerestory walls and a glass gable along the arcade
  const S: XY[] = rect(-27.6, -4, FX0, 4)
  walls(stucco, S, RANGE, 10.2)
  const r = (x: number, y: number, z: number): V3 => [x, y, z]
  const xs = -27.6, xe = FX0
  sky.quad(r(xs, -4, 10.2), r(xe, -4, 10.2), r(xe, 0, 11.4), r(xs, 0, 11.4))
  sky.quad(r(xe, 4, 10.2), r(xs, 4, 10.2), r(xs, 0, 11.4), r(xe, 0, 11.4))
  sky.tri(r(xs, 4, 10.2), r(xs, -4, 10.2), r(xs, 0, 11.4))
  // back (Brevard Court) end: the arcade's rear entrance and windows
  const back = (y0: number, y1: number, z0: number, z1: number) => panel(win, [-27.6, 14.1], [-27.6, -14.1], 14.1 - y1, 14.1 - y0, z0, z1)
  back(-2.2, 2.2, 0, 4.2)
  back(-2.2, 2.2, 5.6, 8.4)
  for (const y of [-11, -7, 7]) { back(y - 1.4, y + 1.4, 0.6, 3.8); back(y - 1.2, y + 1.2, 5.6, 8.2) }
}

// --- The Tryon front block.
{
  // The front wall, with the entrance bay recessed DEPTH behind it between
  // the pilasters (its arch is closed again at the front plane below).
  const F: XY[] = [[FX0, FY0], [FX1, FY0], [FX1, -2.1], [FX1 - DEPTH, -2.1], [FX1 - DEPTH, 2.1], [FX1, 2.1], [FX1, FY1], [FX0, FY1]]
  walls(stucco, F, 0, CORNICE)
  // cornice: a projecting pale band across the front, returning at the ends
  const C: XY[] = rect(FX0, FY0 - 0.3, FX1 + 0.45, FY1 + 0.3)
  walls(trim, C, CORNICE - 0.7, CORNICE)
  cap(trim, C, CORNICE - 0.7, false)
  cap(trim, C, CORNICE)
  // the tile band: a slope from the cornice up to the flat roof, closed at the ends
  const xi = FX1 - 2.0
  tile.quad([FX1 + 0.3, FY0 - 0.2, CORNICE], [FX1 + 0.3, FY1 + 0.2, CORNICE], [xi, FY1 + 0.2, FRONT_TOP], [xi, FY0 - 0.2, FRONT_TOP])
  tile.tri([FX1 + 0.3, FY1 + 0.2, CORNICE], [FX0, FY1 + 0.2, CORNICE], [xi, FY1 + 0.2, FRONT_TOP])
  tile.quad([FX0, FY1 + 0.2, CORNICE], [FX0, FY1 + 0.2, FRONT_TOP], [xi, FY1 + 0.2, FRONT_TOP], [xi, FY1 + 0.2, FRONT_TOP])
  stucco.quad([FX0, FY1 + 0.2, CORNICE], [FX0, FY0 - 0.2, CORNICE], [FX0, FY0 - 0.2, FRONT_TOP], [FX0, FY1 + 0.2, FRONT_TOP])
  stucco.quad([FX0, FY0 - 0.2, CORNICE], [xi, FY0 - 0.2, FRONT_TOP], [FX0, FY0 - 0.2, FRONT_TOP], [FX0, FY0 - 0.2, FRONT_TOP])
  stucco.tri([FX0, FY0 - 0.2, CORNICE], [FX1 + 0.3, FY0 - 0.2, CORNICE], [xi, FY0 - 0.2, FRONT_TOP])
  stucco.tri([FX0, FY0 - 0.2, CORNICE], [xi, FY0 - 0.2, FRONT_TOP], [FX0, FY0 - 0.2, FRONT_TOP])
  stucco.tri([FX0, FY1 + 0.2, CORNICE], [FX0, FY1 + 0.2, FRONT_TOP], [xi, FY1 + 0.2, FRONT_TOP])
  cap(roof, rect(FX0, FY0 - 0.2, xi, FY1 + 0.2), FRONT_TOP)

  // Facade on Tryon (x = FX1) in face coordinates: s along it, to the right
  // seen from the street, z up. The wall runs FY0 to FY1.
  const a: XY = [FX1, FY0], b: XY = [FX1, FY1], L = FY1 - FY0, mid = -FY0 // s of y = 0
  const P = (s: number, z: number, o: number): V3 => [FX1 + o, FY0 + s, z]
  /** A pier or band proud of the wall by d, with its sides and, over the street, its top and underside. */
  const block = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => {
    const R: XY[] = [[FX1, FY0 + s0], [FX1 + d, FY0 + s0], [FX1 + d, FY0 + s1], [FX1, FY0 + s1]]
    p.quad(P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d))
    p.quad(P(s0, z0, 0), P(s0, z0, d), P(s0, z1, d), P(s0, z1, 0))
    p.quad(P(s1, z0, d), P(s1, z0, 0), P(s1, z1, 0), P(s1, z1, d))
    cap(p, R, z1)
    if (z0 > 0.1) cap(p, R, z0, false)
  }
  // The stone string course over the shopfronts, broken by the entrance.
  for (const k of [-1, 1]) {
    const S = (u: number, v: number): [number, number] => (k < 0 ? [mid - v, mid - u] : [mid + u, mid + v])
    block(trim, ...S(2.95, L / 2), 5.1, 5.85, 0.12)
    // Shopfronts between stone piers: glass on a marble base, a tan panel over it.
    for (const [u0, u1] of [[3.05, 6.2], [7.4, 10.4], [11.5, 14.4]]) {
      const [s0, s1] = S(u0, u1)
      panel(win, a, b, s0, s1, 0.75, 3.85, 0.04)
      panel(trim, a, b, s0, s1, 0, 0.7, 0.05)
      panel(trim, a, b, s0 + 0.12, s1 - 0.12, 4.15, 4.75, 0.05)
      if (detail) {
        for (const t of [1 / 3, 2 / 3]) { const c = s0 + (s1 - s0) * t; panel(trim, a, b, c - 0.04, c + 0.04, 0.75, 3.85, 0.06) }
        panel(trim, a, b, s0, s1, 3.1, 3.2, 0.06)
        panel(band, a, b, s0, s1, 4.03, 4.87, 0.03)
      }
    }
    for (const [u0, u1] of [[6.3, 7.3], [10.5, 11.4], [14.5, 15.15]]) {
      block(trim, ...S(u0, u1), 0, 5.1, 0.15)
      if (detail) block(trim, ...S(u0 - 0.08, u1 + (u1 > 15 ? 0 : 0.08)), 0, 0.75, 0.25)
    }
    // Upper windows: the square one with crossed bars beside the arch, tall ones after it.
    const [q0, q1] = S(3.6, 5.2)
    panel(win, a, b, q0, q1, 6.5, 8.1, 0.04)
    if (detail) {
      const c = (q0 + q1) / 2, f: Face = (u, v, w) => P(u, v, w)
      shape(band, f, [[c - 0.04, 6.5], [c + 0.04, 6.5], [c + 0.04, 8.1], [c - 0.04, 8.1]], 0.06)
      shape(band, f, [[q0, 7.26], [q1, 7.26], [q1, 7.34], [q0, 7.34]], 0.06)
      for (const m of [1, -1]) shape(band, f, [[c - 0.8 * m - 0.05, 6.5], [c - 0.8 * m + 0.05, 6.5], [c + 0.8 * m + 0.05, 8.1], [c + 0.8 * m - 0.05, 8.1]], 0.06)
    }
    for (const u of [7.2, 9.7, 12.2]) {
      const [s0, s1] = S(u, u + 1.4)
      panel(win, a, b, s0, s1, 6.45, 8.6, 0.04)
      if (!detail) continue
      panel(trim, a, b, s0 - 0.15, s1 + 0.15, 8.6, 9.0, 0.08)
      panel(trim, a, b, s0 + 0.67, s1 - 0.67, 6.45, 8.6, 0.06)
    }
  }
  if (detail) for (let s = 0.35; s < L - 0.3; s += 0.72) block(trim, s, s + 0.28, 9.22, 9.5, 0.3)

  // The entrance: stone pilasters, the granite name band, a moulded shelf
  // over it, and the doors on the recessed wall.
  for (const s of [mid - 2.85, mid + 1.85]) {
    block(trim, s, s + 1, 0, 5.12, 0.45)
    if (detail) for (const [z0, z1, g] of [[0, 0.7, 0.1], [4.75, 5.12, 0.1]]) block(trim, s - g, s + 1 + g, z0, z1, 0.55)
  }
  const ar: XY = [FX1 - DEPTH, FY0], br: XY = [FX1 - DEPTH, FY1]
  panel(win, ar, br, mid - 1.8, mid + 1.8, 0, 3.5, 0.04)
  block(trim, mid - 2.95, mid + 2.95, 5.12, 5.86, 0.35)
  panel(band, a, b, mid - 2.88, mid + 2.88, 5.2, 5.78, 0.38)
  block(trim, mid - 3.0, mid + 3.0, 5.86, 6.5, 0.55)
  if (detail) for (const [ch, u] of WORDS) for (const g of LETTERS[ch]) {
    shape(trim, (x, y, w) => P(mid - 1.88 + x * 0.36, 5.31 + y * 0.36, w), g.map(([x, y]) => [x + u, y] as Pt), 0.41)
  }

  // The fanlit arch: a true semicircle over the shelf. The front plane is
  // closed round it (spandrels), its soffit runs back to the recessed wall,
  // and the fanlight's glass sits on that wall.
  const cz = 6.5, R = 1.75, ring = 0.72, N = detail ? 14 : 10, W2 = 2.1, H = CORNICE - 0.7 - cz
  const arc = (t: number, r: number, o: number) => P(mid - r * Math.cos(t), cz + r * Math.sin(t), o)
  const out: V3 = [1, 0, 0]
  const tc = Math.atan2(H, W2)
  const ts = [...Array.from({ length: N + 1 }, (_, k) => Math.PI * k / N), tc, Math.PI - tc].sort((p, q) => p - q)
  const bound = (t: number) => {
    const c = Math.cos(t), sn = Math.sin(t)
    const k = Math.min(Math.abs(c) > 1e-9 ? W2 / Math.abs(c) : Infinity, sn > 1e-9 ? H / sn : Infinity)
    return P(mid - k * c, cz + k * sn, 0)
  }
  for (let i = 0; i < ts.length - 1; i++) {
    const t0 = ts[i], t1 = ts[i + 1]
    if (t1 - t0 < 1e-6) continue
    stucco.tri(arc(t0, R, 0), bound(t0), bound(t1), undefined, undefined, undefined, [out, out, out])
    stucco.tri(arc(t0, R, 0), bound(t1), arc(t1, R, 0), undefined, undefined, undefined, [out, out, out])
    win.tri(P(mid, cz, -DEPTH + 0.04), arc(t1, R, -DEPTH + 0.04), arc(t0, R, -DEPTH + 0.04), undefined, undefined, undefined, [out, out, out])
    // soffit, facing in toward the arch's centre
    const n0: V3 = [0, Math.cos(t0), -Math.sin(t0)], n1: V3 = [0, Math.cos(t1), -Math.sin(t1)]
    stucco.tri(arc(t0, R, 0.2), arc(t1, R, 0.2), arc(t1, R, -DEPTH), undefined, undefined, undefined, [n0, n1, n1])
    stucco.tri(arc(t0, R, 0.2), arc(t1, R, -DEPTH), arc(t0, R, -DEPTH), undefined, undefined, undefined, [n0, n1, n0])
    // the moulded stone ring, two steps in the detail model
    for (const [r0, r1, o] of detail ? [[R, R + 0.4, 0.2], [R + 0.4, R + ring, 0.32]] : [[R, R + ring, 0.2]]) {
      trim.tri(arc(t0, r0, o), arc(t0, r1, o), arc(t1, r1, o), undefined, undefined, undefined, [out, out, out])
      trim.tri(arc(t0, r0, o), arc(t1, r1, o), arc(t1, r0, o), undefined, undefined, undefined, [out, out, out])
      if (r1 < R + ring) continue
      const e0: V3 = [0, -Math.cos(t0), Math.sin(t0)], e1: V3 = [0, -Math.cos(t1), Math.sin(t1)]
      trim.tri(arc(t0, r1, 0), arc(t0, r1, o), arc(t1, r1, o), undefined, undefined, undefined, [e0, e0, e1])
      trim.tri(arc(t0, r1, 0), arc(t1, r1, o), arc(t1, r1, 0), undefined, undefined, undefined, [e0, e1, e1])
      if (detail) {
        const m0: V3 = [0, Math.cos(t0), -Math.sin(t0)], m1: V3 = [0, Math.cos(t1), -Math.sin(t1)]
        trim.tri(arc(t0, r0, 0.2), arc(t1, r0, 0.2), arc(t1, r0, o), undefined, undefined, undefined, [m0, m1, m1])
        trim.tri(arc(t0, r0, 0.2), arc(t1, r0, o), arc(t0, r0, o), undefined, undefined, undefined, [m0, m1, m0])
      }
    }
  }
  if (detail) for (const u of [-0.95, 0.95]) panel(trim, ar, br, mid + u - 0.05, mid + u + 0.05, cz, cz + 1.45, 0.08)
  // the keystone, wider at its head
  shape(trim, (u, v, w) => P(mid + u, v, w), [[-0.3, 8.15], [0.3, 8.15], [0.48, 9.5], [-0.48, 9.5]], 0.45, 0)
}

// --- Brevard Court shops (OSM way/1047699832, way/1047699833).
for (const B of [
  [[-39.2, 3.0], [-27.6, 3.3], [-27.6, 14.1], [-39.4, 14.2]],
  [[-49.3, 2.8], [-39.2, 3.0], [-39.4, 14.2], [-49.6, 14.0]],
] as XY[][]) {
  walls(stucco, B, 0, 7.5)
  walls(trim, B, 7.1, 7.6)
  cap(roof, B, 7.6)
  // shopfronts on the court side (the south face) and upper windows
  const a = B[0], b = B[1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = 2
  for (let k = 0; k < n; k++) {
    panel(win, a, b, k * L / n + 0.8, (k + 1) * L / n - 0.8, 0.5, 3.6)
    panel(win, a, b, k * L / n + 1.2, (k + 1) * L / n - 1.2, 4.5, 6.6)
  }
}

return [
  { part: stucco, material: finish('latta-stucco', 0xe2ded2) },
  { part: trim, material: PALETTE.trim },
  { part: tile, material: finish('latta-tile', 0x9eab9b) },
  { part: win, material: PALETTE.window },
  { part: sky, material: PALETTE.glass },
  { part: band, material: finish('latta-slate', 0x5f6776) },
]
}

if (import.meta.main) {
  for (const [file, detail, maxTri] of [['clt-latta-arcade.glb', false, 1500], ['clt-latta-arcade.detail.glb', true, 5000]] as const) {
    const parts = build(detail), n = parts.reduce((q, { part }) => q + part.triangles, 0)
    const glb = writeGlb('Latta Arcade', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
    if (n > maxTri || glb.length > 250_000) throw new Error(`${file}: ${n} triangles, ${glb.length} bytes`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n, glb.length, parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  }
}
