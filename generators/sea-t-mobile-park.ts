/**
 * T-Mobile Park (1999, NBBJ), Seattle: procedural, CC0-1.0.
 * bun generators/sea-t-mobile-park.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; bearing 0, built straight in
 * the lidar's frame. The origin is the point given for the stadium in the
 * batch plan (-122.33251, 47.59140), near the middle of the field; y = 0
 * is the street level around the ballpark (5.0 m NAVD88). The field sits
 * 1.4 m below it and the field walls go down to it, so the lowest point is
 * -1.4 m on purpose.
 *
 * A stadium is its stands, roofs and towers, so the field is left to the
 * map. Form: a three-deck grandstand from the left-field corner round home
 * plate (south-west) to right field, under a thin canopy on dark green
 * steel; a brick front along the west street with a round glazed corner
 * behind home plate; low stands, a frame of lights and the big board in the
 * outfield. The retractable roof is shown open, as it usually is: its three
 * panels parked over the railway in the east, a shallow barrel crossed by
 * four arched trusses that run north-south and stand on legs at each end,
 * rolling on runways 18 m up along the north and 32 m up along the south.
 *
 * Both models share this file's stations and heights. build(false) is the
 * low model, build(true) the detail model.
 *
 * Measured (USGS 3DEP WA_KingCo_1_2021, 1 m surface model, heights above
 * y = 0; the 2021 flight caught the roof open):
 * - the stand's edges, traced every 12 m: the canopy 14 m deep, 37 m high
 *   at the back and 39 m at its rim, its lights to 41.4 m; the upper deck
 *   from 25 m under the rim down to 20 m; the club deck's front at 9.6 m;
 *   the lower deck from 3.4 m, 22 m back, down to its first row at -1 m;
 * - the terrace round the outside at 22.2 m, the west front at 23.4 m, the
 *   round corner's eave at 23.7 m;
 * - the runways: 18.1 m (north, y 91-97) and 32 m (south, y -99 to -107);
 * - the outfield wall's line and top (1.1 m), the left-field stand (9.8 to 13.9 m), the
 *   frame of lights (x 8-45, 41 m at the front, 37 m at the back), the
 *   board's visor (41.7 m, sloping back to 38.4 m, 14 m deep) and its line,
 *   which is still the one on the photo of 2007;
 * - the parked roof: from y -107 to 97, skewed 7.6 degrees east of north;
 *   66 m at the crown, 48-49 m at the ends; the skirts, 13 m wide on the
 *   east, down to 44 m; the trusses' lines, 81 m at the crown.
 * Published: roof 9 acres, 22 million lb, three panels (Wikipedia,
 * "T-Mobile Park").
 * From photos: the steel, its colour and bracing; the raked concrete under
 * the upper deck; the grey cladding; the stone arcade; the round corner's
 * bays and eave; the legs, narrow at the wheels and wide under the truss,
 * with a big inverted V between them; the triangular trusses; the board
 * under its visor, 62 m long to its back wall seen from the east (2009,
 * 2019); the end of the first-base stand; the name on the frame of lights
 * (20 May 2026), on the roof's east side (2 August 2019) and over the
 * centre-field gate with its diamond (5 February 2025).
 * Estimated: the stand under the parked roof (OSM way/1451834523, photos);
 * the west front's bays, drawn like the round corner's; the rows' height at
 * the back of the club and lower decks; the steps behind the board; the
 * landings at the left-field end; the legs' and runways' sections.
 * The map's ground lies at about +1.1 m over the field, 2.5 m above the real
 * one, so it covers the lowest rows and the outfield wall.
 * Simplified: three or four real rows per step; the trusses' web has one
 * diagonal pair a bay.
 * Left out: the field (the map's); "Seattle Mariners" and the compass over
 * the name on the light frame; the name on the round corner and at the
 * left-field gate (only photos from before 2019 show them) and on the
 * roof's top (hidden by the trusses on the only recent photo); adverts and
 * banners; flags, foul poles; the garage south of the ballpark (another
 * building). No lettering in the seats was seen.
 *
 * Photos (Wikimedia Commons):
 * - "T-Mobile Park 2026", Seth Tisue, CC BY-SA 4.0
 * - "T-Mobile Park northeast side from Lumen Field garage", 2025,
 *   SounderBruce, CC BY-SA 4.0
 * - "T-Mobile Park 0016", "T-Mobile Park 0018", 2019, SecretName101,
 *   CC BY-SA 4.0
 * - "T-Mobile Park in Seattle (34517979145)", Daniel from Glasgow,
 *   CC BY 2.0
 * - "Safeco Field 2 (Seattle, Washington)", 2011, Visitor7, CC BY-SA 3.0
 * - "Safeco-entrance-2006-07-27", Paul R. Kucher IV, CC BY 2.5
 * - "Outside Safeco Field, Seattle, WA, 6 May, 2009", TheConduqtor,
 *   CC BY-SA 3.0
 * - "Safeco Field (4527317141)", 2010, Atomic Taco, CC BY-SA 2.0
 * - "Seattle SafecoField 2005", Iamthestig, CC BY-SA 3.0
 * - "Safeco Field - Flickr - brewbooks", 2010, brewbooks, CC BY-SA 2.0
 * - "SafecoFieldTop", 2007, Cacophony, CC BY-SA 3.0
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { Pen, strokes } from './lettering'
import { PALETTE, finish, FLOODLIGHT } from './palette'

type XY = [number, number]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mix2 = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** A convex polygon, wound to face `n`. */
function poly(p: Part, P: V3[], n: V3) {
  let f: V3 = [0, 0, 0]
  for (let i = 1; i < P.length - 1; i++) { const c = cross(sub(P[i], P[0]), sub(P[i + 1], P[0])); f = [f[0] + c[0], f[1] + c[1], f[2] + c[2]] }
  const Q = dot(f, n) >= 0 ? P : [...P].reverse()
  for (let i = 1; i < Q.length - 1; i++) if (Math.hypot(...cross(sub(Q[i], Q[0]), sub(Q[i + 1], Q[0]))) > 1e-4) p.tri(Q[0], Q[i], Q[i + 1])
}
/** An upright prism over a convex outline. */
/** `front` takes the first side, r[0] to r[1]. */
function prism(p: Part, r: XY[], z0: number, z1: number, bottom = false, front = p) {
  const m: XY = [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length]
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    let n: V3 = [b[1] - a[1], a[0] - b[0], 0]
    if (n[0] * (a[0] - m[0]) + n[1] * (a[1] - m[1]) < 0) n = neg(n)
    poly(i ? p : front, [at(a, z0), at(b, z0), at(b, z1), at(a, z1)], n)
  }
  poly(p, r.map((q) => at(q, z1)), UP)
  if (bottom) poly(p, r.map((q) => at(q, z0)), DOWN)
}
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false, front = p) =>
  prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, bottom, front)
/** A square bar from A to B, half width h, both ends capped if asked, or only B's. */
function bar(p: Part, A: V3, B: V3, h: number, caps: boolean | 'top' = false) {
  const ax = unit(sub(B, A)), up: V3 = Math.abs(ax[2]) > 0.95 ? [1, 0, 0] : UP
  const u = unit(cross(ax, up)), v = cross(u, ax)
  const c = (P: V3, a: number, b: number): V3 => [P[0] + u[0] * a + v[0] * b, P[1] + u[1] * a + v[1] * b, P[2] + u[2] * a + v[2] * b]
  const sq: XY[] = [[-h, -h], [h, -h], [h, h], [-h, h]]
  for (let i = 0; i < 4; i++) {
    const [a0, b0] = sq[i], [a1, b1] = sq[(i + 1) % 4]
    poly(p, [c(A, a0, b0), c(A, a1, b1), c(B, a1, b1), c(B, a0, b0)], c([0, 0, 0], a0 + a1, b0 + b1))
  }
  if (caps) poly(p, sq.map(([a, b]) => c(B, a, b)), ax)
  if (caps === true) poly(p, sq.map(([a, b]) => c(A, a, b)), neg(ax))
}
/** Stitch two lines of points that run the same way into one flat floor. */
function zip(p: Part, A: V3[], C: V3[]) {
  let i = 0, j = 0
  const d = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1])
  while (i + 1 < A.length || j + 1 < C.length) {
    if (j + 1 >= C.length || (i + 1 < A.length && d(A[i + 1], C[j]) <= d(A[i], C[j + 1]))) { poly(p, [A[i], A[i + 1], C[j]], UP); i++ }
    else { poly(p, [A[i], C[j + 1], C[j]], UP); j++ }
  }
}

// -------------------------------------------------- the stand's sections ---
// Traced from the lidar every 12 m round the bowl, from the left-field end
// round home plate to right field: the canopy's outer edge, its inner rim,
// the upper deck's front edge, the field wall. From the ninth-last on the
// parked roof hides them: OSM's outline of the band, and photos.
const STATIONS: [XY, XY, XY, XY][] = [
  [[-60.5, 82], [-49, 74.5], [-36, 74], [-21, 71]], [[-63, 79], [-51.5, 70.5], [-42, 67], [-24.5, 57.5]], [[-65.9, 75.5], [-54.2, 66.1], [-47.3, 60.7], [-27.4, 44.7]],
  [[-73, 61.4], [-59.9, 55.2], [-51.5, 51.3], [-29.8, 40.8]], [[-77.9, 49.4], [-65, 44.3], [-56.6, 40.9], [-33.5, 31.5]], [[-82.9, 37.8], [-69.6, 33.1], [-61.1, 30.1], [-37.6, 21.6]],
  [[-87, 25.5], [-73.8, 21.9], [-65.2, 19.7], [-40.7, 12.9]], [[-89.9, 12.7], [-76.3, 10], [-67.3, 8.2], [-42.8, 3.3]], [[-92, 0.4], [-78, -1.9], [-69.1, -3.4], [-44.4, -7.7]],
  [[-93.9, -11.8], [-79.6, -13.9], [-71, -15.1], [-45.8, -18.7]], [[-95.4, -24.6], [-81, -25.7], [-72.5, -26.7], [-46.8, -29]], [[-95, -39.3], [-80.8, -37.9], [-72.6, -37.6], [-47.3, -35.6]],
  [[-91.4, -54.6], [-78, -49.6], [-70.6, -46.7], [-46.3, -38.4]], [[-85.1, -68.6], [-73, -60.3], [-65.8, -55.4], [-44.4, -41]], [[-75.4, -80.6], [-66, -70.2], [-59.8, -63.4], [-42.5, -44.2]],
  [[-63.3, -90], [-56.8, -77.6], [-52.4, -69.5], [-39.4, -46.4]], [[-49.7, -95.9], [-45.5, -82.2], [-42.9, -74], [-34.6, -48.2]], [[-35.8, -98.7], [-33.6, -85], [-32.3, -76.2], [-28, -49.9]],
  [[-22.2, -99.7], [-21.5, -85.5], [-21, -76.6], [-19.4, -50.2]], [[-9.3, -99.8], [-9.4, -85.3], [-9.5, -76.6], [-9.7, -49]], [[3.2, -99.7], [2.6, -85.3], [2.2, -76.7], [1, -49]],
  [[15.9, -99.2], [14.7, -85.1], [13.9, -76.4], [11.4, -49.4]], [[29.2, -97.2], [26.7, -83.2], [25.1, -74.5], [20.6, -49.2]], [[41.8, -94.1], [38.4, -80.3], [36.3, -71.9], [30.4, -47.4]],
  [[54.4, -90.7], [50.2, -77.2], [47.5, -68.9], [40.5, -45]], [[67.6, -87], [62, -74.1], [57.8, -65.4], [48, -42.4]], [[80, -80.6], [71.6, -65.8], [65.2, -58], [54.5, -39]],
  [[90.5, -70], [78, -57.2], [69.6, -51.6], [60.5, -35]], [[96, -51], [81.6, -46.6], [72.6, -44.2], [66.5, -29.5]], [[99.8, -31], [85.3, -27.5], [76.2, -25.4], [71.4, -21]],
  [[103, -14], [88.5, -11], [79.4, -9.2], [74.4, -10]], [[105.6, -1], [91, 1.6], [82, 3.2], [75.5, 2.5]]]
type Sec = { out: XY; rim: XY; front: XY; field: XY; n: XY; lit: boolean }
const sections = (n: number): Sec[] => Array.from({ length: n + 1 }, (_, i) => {
  const s = (i / n) * (STATIONS.length - 1), k = Math.min(STATIONS.length - 2, Math.floor(s)), t = s - k
  const [out, rim, front, field] = [0, 1, 2, 3].map((c) => mix2(STATIONS[k][c], STATIONS[k + 1][c], t))
  const l = Math.hypot(rim[0] - out[0], rim[1] - out[1])
  return { out, rim, front, field, n: [(rim[0] - out[0]) / l, (rim[1] - out[1]) / l] as XY, lit: s < 9 || s > 17 }
})
const step = (p: XY, q: XY, d: number): XY => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + ((q[0] - p[0]) * d) / l, p[1] + ((q[1] - p[1]) * d) / l] }

// ---------------------------------------------------------- the big roof ---
const YN = 97, YS = -107, YC = (YN + YS) / 2, HALF = (YN - YS) / 2
const arc = (crown: number, end: number) => { const r = (HALF * HALF + (crown - end) ** 2) / (2 * (crown - end)); return (y: number) => crown - r + Math.sqrt(Math.max(0, r * r - (y - YC) ** 2)) }
const zSkin = arc(66, 48.5), zTop = arc(81, 54)
const SK = 0.133
const xWest = (y: number) => 81.4 + SK * y
const xEast = (y: number) => 166.7 + SK * y + 3.5 * Math.max(0, 1 - ((y - YC) / HALF) ** 2)
const TRUSS = [86.5, 112, 138.5, 164]

// The big board: its visor's front edge, from the lidar, and its depth.
const BD0: XY = [75.4, 76], BDU: XY = [0.332, -0.943], BDN: XY = [0.943, 0.332], BDL = 62
const bd = (u: number, d: number): XY => [BD0[0] + BDU[0] * u + BDN[0] * d, BD0[1] + BDU[1] * u + BDN[1] * d]
// The outfield wall, from the lidar.
const WALL: XY[] = [[-21, 71], [2, 71.2], [24, 71], [40, 65], [48, 60], [57, 55], [64, 50], [67.5, 39], [72, 31], [75.3, 20], [75.5, 2.5]]

// ------------------------------------------------------------ lettering ---
// "T-MOBILE PARK" as on the light frame (2026) and the roof's east side
// (2019): bold even capitals. Cap height 1.
const GLYPH: Record<string, [number, (p: Pen) => void]> = {
  T: [0.74, (p) => p.moveTo([0, 1]).lineTo([0.74, 1]).moveTo([0.37, 1]).lineTo([0.37, 0])],
  '-': [0.3, (p) => p.moveTo([0, 0.45]).lineTo([0.3, 0.45])],
  M: [0.92, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.46, 0.25]).lineTo([0.92, 1]).lineTo([0.92, 0])],
  O: [0.8, (p) => p.moveTo([0.4, 1]).quadTo([0.8, 1], [0.8, 0.5], 3).quadTo([0.8, 0], [0.4, 0], 3).quadTo([0, 0], [0, 0.5], 3).quadTo([0, 1], [0.4, 1], 3)],
  B: [0.66, (p) => p.moveTo([0, 0.52]).lineTo([0.34, 0.52]).quadTo([0.62, 0.55], [0.6, 0.77], 2).quadTo([0.6, 1], [0.34, 1], 2).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.36, 0]).quadTo([0.68, 0], [0.66, 0.27], 2).quadTo([0.66, 0.5], [0.34, 0.52], 2)],
  I: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
  L: [0.56, (p) => p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.56, 0])],
  E: [0.58, (p) => p.moveTo([0.58, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.58, 0]).moveTo([0, 0.52]).lineTo([0.5, 0.52])],
  P: [0.64, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.34, 1]).quadTo([0.64, 1], [0.64, 0.72], 3).quadTo([0.64, 0.44], [0.34, 0.44], 3).lineTo([0, 0.44])],
  A: [0.84, (p) => p.moveTo([0, 0]).lineTo([0.42, 1]).lineTo([0.84, 0]).moveTo([0.15, 0.32]).lineTo([0.69, 0.32])],
  R: [0.68, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.34, 1]).quadTo([0.64, 1], [0.64, 0.73], 3).quadTo([0.64, 0.46], [0.34, 0.46], 3).lineTo([0, 0.46]).moveTo([0.34, 0.46]).lineTo([0.68, 0])],
  K: [0.7, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.66, 1]).lineTo([0, 0.42]).moveTo([0.22, 0.62]).lineTo([0.7, 0])],
}
const NAME = (() => {
  const pen = new Pen()
  let u = 0
  for (const ch of 'T-MOBILE PARK') { if (ch === ' ') { u += 0.3; continue } const g = new Pen(); GLYPH[ch][1](g); pen.add(g, u); u += GLYPH[ch][0] + 0.3 }
  return { pen, width: u - 0.3 }
})()

type Parts = { brick: Part; steel: Part; roof: Part; seats: Part; win: Part; pink: Part; lamp: Part }

export function build(detail: boolean): Parts {
  const g: Parts = { brick: new Part(), steel: new Part(), roof: new Part(), seats: new Part(), win: new Part(), pink: new Part(), lamp: new Part() }
  const { brick, steel, roof, seats, win, pink } = g

  /** A raked tier between two edges: steps with aisles in the detail, one slope in the low. */
  const tier = (I: V3[], O: V3[], K: number, ends = true) => {
    for (let j = 0; j + 1 < I.length; j++) {
      if (!detail) { poly(seats, [I[j], I[j + 1], O[j + 1], O[j]], UP); continue }
      for (const [p, u0, u1] of [[roof, 0, 0.09], [seats, 0.09, 1]] as [Part, number, number][]) {
        const a0 = mix3(I[j], I[j + 1], u0), a1 = mix3(I[j], I[j + 1], u1), b0 = mix3(O[j], O[j + 1], u0), b1 = mix3(O[j], O[j + 1], u1)
        const face: V3 = [a0[0] + a1[0] - b0[0] - b1[0], a0[1] + a1[1] - b0[1] - b1[1], 0]
        for (let k = 0; k < K; k++) {
          const p0 = mix3(a0, b0, k / K), p1 = mix3(a1, b1, k / K), q0 = mix3(a0, b0, (k + 1) / K), q1 = mix3(a1, b1, (k + 1) / K)
          poly(p, [p0, p1, [p1[0], p1[1], q1[2]], [p0[0], p0[1], q0[2]]], face)
          poly(p, [[p0[0], p0[1], q0[2]], [p1[0], p1[1], q1[2]], q1, q0], UP)
        }
      }
    }
    // The steps' side, a tooth over the slope each, where a tier stops.
    if (detail && ends) for (const [j, e] of [[0, 1], [I.length - 1, I.length - 2]]) {
      const n: V3 = [I[j][0] - I[e][0] + O[j][0] - O[e][0], I[j][1] - I[e][1] + O[j][1] - O[e][1], 0]
      for (let k = 0; k < K; k++) { const a = mix3(I[j], O[j], k / K), b = mix3(I[j], O[j], (k + 1) / K); poly(roof, [a, b, [a[0], a[1], b[2]]], n) }
    }
  }

  // ------------------------------------------------------ the grandstand ---
  const S = sections(detail ? 28 : 16), NS = S.length
  const line = (f: (s: Sec) => XY, z: number | ((s: Sec) => number)): V3[] => S.map((s) => at(f(s), typeof z === 'number' ? z : z(s)))
  const strip = (p: Part, A: V3[], C: V3[], n: 'in' | 'out' | V3, only?: (j: number) => boolean) => {
    for (let j = 0; j + 1 < A.length; j++) {
      if (only && !only(j)) continue
      const m = S[j].n, k = S[j + 1].n, d: V3 = [m[0] + k[0], m[1] + k[1], 0]
      poly(p, [A[j], A[j + 1], C[j + 1], C[j]], n === 'in' ? d : n === 'out' ? neg(d) : n)
    }
  }
  const O = (d: number) => (s: Sec) => step(s.out, s.rim, d)      // from the canopy's outer edge, inwards
  const Rm = (d: number) => (s: Sec) => step(s.rim, s.front, d)
  const Fr = (d: number) => (s: Sec): XY => step(s.front, d < 0 ? s.rim : s.field, Math.abs(d))
  const field = (s: Sec) => s.field
  const ZW = 22.2                                               // the terrace round the outside
  // Lower deck, club deck, upper deck.
  strip(steel, line(field, -1.4), line(field, -1), 'in')
  tier(line(field, -1), line(Fr(-6), 4.8), 8)
  strip(steel, line(Fr(-6), 4.8), line(Fr(-6), 8.3), 'in')
  strip(steel, line(Fr(-6), 8.3), line(Fr(1.2), 8.3), DOWN)
  strip(roof, line(Fr(1.2), 8.3), line(Fr(1.2), 10), 'in')
  strip(roof, line(Fr(1.2), 10), line(Fr(0.9), 10), UP); strip(roof, line(Fr(0.9), 9.6), line(Fr(0.9), 10), 'out')
  tier(line(Fr(0.9), 9.6), line(Fr(-6.3), 13.3), 3)
  strip(steel, line(Fr(-6.3), 13.3), line(Fr(-6.3), 17.8), 'in')
  strip(steel, line(Fr(-6.3), 17.8), line(Fr(-0.4), 18.4), DOWN)
  strip(roof, line(Fr(-0.4), 18.4), line(Fr(-0.4), 20.6), 'in')
  strip(roof, line(Fr(-0.4), 20.6), line(Fr(-0.7), 20.6), UP); strip(roof, line(Fr(-0.7), 20.2), line(Fr(-0.7), 20.6), 'out')
  tier(line(Fr(-0.7), 20.2), line(Rm(2.6), 23), 3)
  strip(roof, line(Rm(2.6), 23), line(Rm(0.8), 23), UP)
  strip(roof, line(Rm(0.8), 23), line(Rm(0.8), 24.9), 'in')
  tier(line(Rm(0.8), 24.9), line(O(1), 32.4), 8)
  strip(roof, line(O(1), 32.4), line(O(1), 33.4), 'in'); strip(roof, line(O(1), 33.4), line(O(0.6), 33.4), UP)
  strip(roof, line(O(0.6), 31), line(O(0.6), 33.4), 'out')
  // Outside: the deck's raked underside, the concourse wall, the ledge, the
  // grey cladding below it.
  for (let j = 0; j + 1 < NS; j++) {
    const K = detail ? 4 : 1
    for (let k = 0; k < K; k++) {
      const P = (s: Sec, t: number): V3 => at(O(mix(0.6, 9, t))(s), mix(31, 25.6, t))
      const a = P(S[j], k / K), b = P(S[j + 1], k / K), c = P(S[j + 1], (k + 1) / K), d = P(S[j], (k + 1) / K), n: V3 = [-S[j].n[0], -S[j].n[1], 0]
      if (!detail) { poly(roof, [a, b, c, d], [n[0], n[1], -2]); continue }
      poly(roof, [[a[0], a[1], d[2]], [b[0], b[1], d[2]], c, d], DOWN)
      poly(roof, [a, b, [b[0], b[1], d[2]], [a[0], a[1], d[2]]], n)
    }
  }
  strip(roof, line(O(9), ZW), line(O(9), 25.6), 'out')
  strip(roof, line(O(3), ZW), line(O(9), ZW), UP)
  const clad = line(O(3), ZW)
  strip(roof, line(O(3), 6.5), clad, 'out'); strip(steel, line(O(3), 0), line(O(3), 6.5), 'out')

  // The canopy: a thin sloping roof on a braced clerestory and raking struts.
  const zc = (d: number) => 36.9 + (2.4 * d) / 14
  const cIn = (s: Sec) => s.rim, cOut = (s: Sec) => s.out
  strip(roof, line(cOut, zc(0)), line(cIn, zc(14)), UP)
  strip(steel, line(cOut, zc(0) - 0.9), line(cIn, zc(14) - 0.9), DOWN)
  strip(steel, line(cOut, zc(0) - 0.9), line(cOut, zc(0)), 'out'); strip(steel, line(cIn, zc(14) - 0.9), line(cIn, zc(14)), 'in')
  for (const [i, k] of [[0, 1], [NS - 1, NS - 2]]) poly(steel, [at(S[i].out, zc(0) - 0.9), at(S[i].rim, zc(14) - 0.9), at(S[i].rim, zc(14)), at(S[i].out, zc(0))], [S[i].out[0] - S[k].out[0], S[i].out[1] - S[k].out[1], 0])
  for (let j = 0; j < NS; j++) {
    const s = S[j], top = at(O(0.7)(s), zc(0) - 0.8), wide = detail ? 0.3 : 0.55
    if (detail || j % 2 === 0) {
      bar(steel, at(O(0.4)(s), 30.8), top, wide, j === 0 || j === NS - 1)
      bar(steel, at(O(3.4)(s), ZW - 0.1), at(O(0.5)(s), 31.2), wide, 'top')
      if (detail) { bar(steel, at(O(1)(s), 33), at(O(8.5)(s), zc(8.5) - 0.8), 0.25, j === 0 || j === NS - 1); bar(steel, at(O(3.4)(s), ZW - 0.1), at(O(6.3)(s), 27.6), 0.22, j === 0 || j === NS - 1) }
    }
    if (detail && j + 1 < NS) {
      const q = S[j + 1], a = O(0.4)(s), b = O(0.4)(q), m = mix2(a, b, 0.5)
      bar(steel, at(a, 33.3), at(m, 36.3), 0.15); bar(steel, at(m, 36.3), at(b, 33.3), 0.15)
      bar(steel, at(O(3.4)(s), ZW), at(mix2(O(0.5)(s), O(0.5)(q), 0.5), 31), 0.16, 'top'); bar(steel, at(O(3.4)(q), ZW), at(mix2(O(0.5)(s), O(0.5)(q), 0.5), 31), 0.16, 'top')
    }
    // The rows of lights along the rim.
    if (j + 1 < NS && s.lit) {
      const q = S[j + 1], c = (e: Sec, d: number): XY => step(e.rim, e.out, d)
      prism(detail ? roof : steel, [c(s, 0.2), c(q, 0.2), c(q, 0.9), c(s, 0.9)], detail ? 40 : 39.2, 41.4, detail, detail ? roof : g.lamp) // the plain model's field side is one lens, its foot sunk in the roof
      const a = c(s, 0.2), b = c(q, 0.2), o = c(s, 0.9)
      if (detail) g.lamp.lens(at(a, 40.7), at(b, 40.7), 1, [a[0] - o[0], a[1] - o[1], 0])
      if (detail) for (const t of [0.1, 0.6]) bar(steel, at(mix2(c(s, 0.5), c(q, 0.5), t), 39.1), at(mix2(c(s, 0.5), c(q, 0.5), t), 40.2), 0.18)
    }
  }
  // Both ends, closed on the section.
  for (const [i, k] of [[0, 1], [NS - 1, NS - 2]]) {
    const s = S[i], n: V3 = [s.rim[0] - S[k].rim[0], s.rim[1] - S[k].rim[1], 0]
    const cap = (P: [XY, number][]) => poly(roof, P.map(([p, z]) => at(p, z)), n)
    // The plain model cuts these from the notch behind the parapet, so that no triangle folds over the seats.
    const notch = (P: [XY, number][], i: number) => cap(detail ? P : [...P.slice(i), ...P.slice(0, i)])
    const zu = (d: number) => mix(32.4, 24.9, (d - 1) / (Math.hypot(s.rim[0] - s.out[0], s.rim[1] - s.out[1]) - 0.2))
    cap([[O(3)(s), 0], [O(9)(s), 0], [O(9)(s), ZW], [O(3)(s), ZW]])
    cap([[O(0.6)(s), 31], [O(9)(s), 25.6], [O(9)(s), zu(9)], [O(1)(s), 32.4], [O(1)(s), 33.4], [O(0.6)(s), 33.4]])
    if (detail) for (let q = 0; q < 4; q++) { const a = O(mix(0.6, 9, q / 4))(s), b = O(mix(0.6, 9, (q + 1) / 4))(s); poly(roof, [at(a, mix(31, 25.6, q / 4)), at(a, mix(31, 25.6, (q + 1) / 4)), at(b, mix(31, 25.6, (q + 1) / 4))], n) }
    // The rows run straight past the kink at the rim: close the sliver.
    for (const d of [UP, DOWN]) poly(roof, [at(O(1)(s), 32.4), at(O(9)(s), zu(9)), at(Rm(0.8)(s), 24.9)], d)
    cap([[O(9)(s), 0], [s.rim, 0], [s.rim, 24.9], [Rm(0.8)(s), 24.9], [O(9)(s), zu(9)]])
    cap([[s.rim, 0], [Rm(0.8)(s), 0], [Rm(0.8)(s), 24.9], [s.rim, 24.9]])
    cap([[Rm(0.8)(s), 0], [Rm(2.6)(s), 0], [Rm(2.6)(s), 23], [Rm(0.8)(s), 23]])
    cap([[Rm(2.6)(s), 0], [Fr(-6.3)(s), 0], [Fr(-6.3)(s), 17.8], [Rm(2.6)(s), 17.8]])
    notch([[Rm(2.6)(s), 17.8], [Fr(-6.3)(s), 17.8], [Fr(-0.4)(s), 18.4], [Fr(-0.4)(s), 20.6], [Fr(-0.7)(s), 20.6], [Fr(-0.7)(s), 20.2], [Rm(2.6)(s), 23]], 5)
    notch([[Fr(-6.3)(s), 8.3], [Fr(1.2)(s), 8.3], [Fr(1.2)(s), 10], [Fr(0.9)(s), 10], [Fr(0.9)(s), 9.6], [Fr(-6.3)(s), 13.3]], 4)
    cap([[Fr(-6.3)(s), 0], [Fr(-6)(s), 0], [Fr(-6)(s), 8.3], [Fr(-6.3)(s), 8.3]])
    cap([[Fr(-6)(s), -1.4], [field(s), -1.4], [field(s), -1], [Fr(-6)(s), 4.8]])
  }
  if (detail) {
    // Mouths in the wall behind the walkway, dark in a pale surround.
    for (let j = 1; j + 1 < NS; j += 2) {
      const c = mix2(Rm(0.8)(S[j]), Rm(0.8)(S[j + 1]), 0.54), d = unit(sub(at(Rm(0.8)(S[j + 1]), 0), at(Rm(0.8)(S[j]), 0))), n: V3 = [S[j].n[0], S[j].n[1], 0]
      const q = (u: number, o: number, z: number): V3 => [c[0] + d[0] * u + n[0] * o, c[1] + d[1] * u + n[1] * o, z]
      const slab = (p: Part, u0: number, u1: number, o0: number, o1: number, z0: number, z1: number) => {
        poly(p, [q(u0, o1, z0), q(u1, o1, z0), q(u1, o1, z1), q(u0, o1, z1)], n)
        for (const [u, k] of [[u0, -1], [u1, 1]]) poly(p, [q(u, o0, z0), q(u, o1, z0), q(u, o1, z1), q(u, o0, z1)], [d[0] * k, d[1] * k, 0])
        poly(p, [q(u0, o0, z1), q(u1, o0, z1), q(u1, o1, z1), q(u0, o1, z1)], UP)
      }
      slab(roof, -1.7, -1.1, -3.6, 0.35, 23, 26.4); slab(roof, 1.1, 1.7, -3.6, 0.35, 23, 26.4)
      slab(roof, -1.1, 1.1, -3.6, 0.35, 25.7, 26.4); slab(steel, -1.1, 1.1, 0, 0.1, 23.05, 25.7)
    }
  }

  // ------------------------------------------- the brick fronts, the corner ---
  /** A stretch of brick front on a stone base: a gate below, three rows of glazing. */
  const front = (a: XY, b: XY, hint: V3, top: number) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    let n: V3 = [d[1], -d[0], 0]
    if (dot(n, hint) < 0) n = neg(n)
    const q = (u: number, o: number, z: number): V3 => [a[0] + d[0] * u + n[0] * o, a[1] + d[1] * u + n[1] * o, z]
    const rect = (p: Part, u0: number, u1: number, z0: number, z1: number, o = 0) => poly(p, [q(u0, o, z0), q(u1, o, z0), q(u1, o, z1), q(u0, o, z1)], n)
    const m = Math.min(1, L * 0.17), rows: [number, number, Part][] = [[0, 4.8, steel], [6.9, 12.9, win], [14, 16.9, win], [17.9, 20.2, win]]
    if (!detail) {
      rect(roof, 0, L, 0, 6.2); rect(brick, 0, L, 6.2, top)
      rect(steel, m, L - m, 0, 4.8, 0.06); rect(win, m, L - m, 6.9, 20.2, 0.06)
      return
    }
    const D = 0.7
    for (const [u0, u1] of [[0, m], [L - m, L]]) { rect(roof, u0, u1, 0, 6.2); rect(brick, u0, u1, 6.2, top) }
    let z = 0
    for (const [z0, z1, fill] of [...rows, [top, top, brick] as [number, number, Part]]) {
      if (z0 < 7) { if (z < 6.2) { rect(roof, m, L - m, z, Math.min(z0, 6.2)); if (z0 > 6.2) rect(brick, m, L - m, 6.2, z0) } } else rect(z0 === top ? brick : steel, m, L - m, z, z0)
      z = z1
      if (z0 === top) break
      const w = z0 < 6 ? roof : brick
      rect(fill, m, L - m, z0, z1, -D)
      poly(w, [q(m, 0, z0), q(m, -D, z0), q(m, -D, z1), q(m, 0, z1)], [d[0], d[1], 0])
      poly(w, [q(L - m, 0, z0), q(L - m, -D, z0), q(L - m, -D, z1), q(L - m, 0, z1)], [-d[0], -d[1], 0])
      if (z0) poly(w, [q(m, 0, z0), q(L - m, 0, z0), q(L - m, -D, z0), q(m, -D, z0)], UP)
      poly(z0 < 6 ? roof : steel, [q(m, 0, z1), q(L - m, 0, z1), q(L - m, -D, z1), q(m, -D, z1)], DOWN)
      // The frames: one post, a rail or two.
      const post = (u: number, v0: number, v1: number) => { rect(steel, u - 0.12, u + 0.12, v0, v1, -0.35); for (const k of [-1, 1]) poly(steel, [q(u + k * 0.12, -0.35, v0), q(u + k * 0.12, -D, v0), q(u + k * 0.12, -D, v1), q(u + k * 0.12, -0.35, v1)], [d[0] * k, d[1] * k, 0]) }
      if (fill === win) {
        post(L / 2, z0, z1)
        for (let k = 1; k < (z1 - z0 > 5 ? 3 : 1); k++) {
          const zz = mix(z0, z1, k / (z1 - z0 > 5 ? 3 : 2))
          rect(steel, m, L - m, zz - 0.1, zz + 0.1, -0.42)
          poly(steel, [q(m, -0.42, zz + 0.1), q(L - m, -0.42, zz + 0.1), q(L - m, -D, zz + 0.1), q(m, -D, zz + 0.1)], UP)
          poly(steel, [q(m, -0.42, zz - 0.1), q(L - m, -0.42, zz - 0.1), q(L - m, -D, zz - 0.1), q(m, -D, zz - 0.1)], DOWN)
        }
      }
    }
  }
  const X0 = -107.5, X1 = -94.6, YW0 = -88, YW1 = 85, RC: XY = [-99.5, -91]
  {
    // The west wing: a straight brick front, 170 m long, its roof a terrace.
    const n = detail ? 16 : 10
    for (let i = 0; i < n; i++) front([X0, mix(YW0, YW1, i / n)], [X0, mix(YW0, YW1, (i + 1) / n)], [-1, 0, 0], 22.6)
    front([X0, YW1], [mix(X0, X1, 0.5), YW1], [0, 1, 0], 22.6); front([mix(X0, X1, 0.5), YW1], [X1, YW1], [0, 1, 0], 22.6)
    poly(brick, [[X1, 40, 0], [X1, YW1, 0], [X1, YW1, 22.6], [X1, 40, 22.6]], [1, 0, 0])
    poly(roof, [[X0, YW0, 22.6], [X1, YW0, 22.6], [X1, YW1, 22.6], [X0, YW1, 22.6]], UP)
    poly(brick, [[X1, YW0, 22.2], [X1, 40, 22.2], [X1, 40, 22.6], [X1, YW0, 22.6]], [1, 0, 0])
    // Its coping, a pale slab standing out from the brick.
    box(roof, X0 - 0.8, X0 + 0.4, YW0 + 6, YW1 + 0.6, 22.5, 23.5, true)
    box(roof, X0 + 0.4, X1 + 0.4, YW1 - 0.6, YW1 + 0.6, 22.5, 23.5, true)
    if (detail) box(roof, X1 - 0.6, X1 + 0.4, 40, YW1 - 0.6, 22.3, 23.5, true)
    // The round corner behind home plate.
    const nr = detail ? 14 : 10, ring = (r: number, k: number, m: number): XY => { const t = (k / m) * 2 * Math.PI; return [RC[0] + r * Math.cos(t), RC[1] + r * Math.sin(t)] }
    for (let k = 0; k < nr; k++) {
      const a = ring(8.9, k, nr), b = ring(8.9, k + 1, nr), m: V3 = [(a[0] + b[0]) / 2 - RC[0], (a[1] + b[1]) / 2 - RC[1], 0]
      if (unit(m)[1] > 0.78 || (m[0] > 2 && m[1] > 0)) poly(brick, [at(a, 0), at(b, 0), at(b, 22), at(a, 22)], m)
      else front(a, b, m, 22)
    }
    const nc = nr * 2, eave = Array.from({ length: nc }, (_, k) => ring(10.4, k, nc)), under = Array.from({ length: nc }, (_, k) => k % 2 ? mix2(ring(8.9, (k - 1) / 2, nr), ring(8.9, (k + 1) / 2, nr), 0.5) : ring(8.9, k / 2, nr))
    prism(roof, eave, 22.9, 23.7)
    for (let k = 0; k < nc; k++) { const a = eave[k], b = eave[(k + 1) % nc], c = under[(k + 1) % nc], d = under[k]; poly(roof, [at(a, 22.9), at(b, 22.9), at(c, 21.6), at(d, 21.6)], [a[0] - RC[0], a[1] - RC[1], -12]) }
    if (detail) {
      // The glass and steel awning over the gates.
      for (let k = 7; k < 13; k++) { const a = ring(8.8, k, 14), b = ring(8.8, k + 1, 14), c = ring(11.2, k + 1, 14), d = ring(11.2, k, 14); prism(steel, [a, b, c, d], 5.5, 5.9, true); bar(steel, at(ring(11, k + 0.5, 14), 5.8), at(ring(8.8, k + 0.5, 14), 10.5), 0.08) }
    }
    // The terrace over the main concourse, and the front below it.
    const i0 = S.findIndex((s) => O(3)(s)[1] < 40), i1 = S.findIndex((s) => O(3)(s)[0] > -36)
    const inner = S.slice(i0, i1 + 1).map((s) => at(O(3)(s), ZW))
    const e = inner[inner.length - 1], w0 = inner[0], Y2 = -97.6
    zip(roof, [[X1, 40, ZW], [X1, 0, ZW], [X1, -45, ZW], [X1, -86, ZW], [-93.8, Y2, ZW], [-75, Y2, ZW], [-55, Y2, ZW], [e[0], Y2, ZW]], inner)
    poly(roof, [[X1, 40, 0], [w0[0], w0[1], 0], [w0[0], w0[1], ZW], [X1, 40, ZW]], [0, 1, 0])
    const nf = detail ? 7 : 5
    for (let k = 0; k < nf; k++) front([mix(-93.8, e[0], k / nf), Y2], [mix(-93.8, e[0], (k + 1) / nf), Y2], [0, -1, 0], ZW)
    // The same terrace on along the first-base side, behind the runway.
    const far = S.slice(i1, S.findIndex((s) => O(3)(s)[0] > 78) + 1).map((s) => at(O(3)(s), ZW)), z9 = far[far.length - 1]
    zip(roof, [[e[0], Y2, ZW], [0, Y2, ZW], [40, Y2, ZW], [z9[0], Y2, ZW]], far)
    poly(roof, [[e[0], Y2, 0], [z9[0], Y2, 0], [z9[0], Y2, ZW], [e[0], Y2, ZW]], [0, -1, 0]); poly(roof, [[z9[0], Y2, 0], [z9[0], z9[1], 0], [z9[0], z9[1], ZW], [z9[0], Y2, ZW]], [1, 0, 0])
    // The left-field gate between the wing and the stand.
    if (detail) {
      box(steel, X1, -64, 83.6, 84.6, 5.6, 6.4, true)
      for (let k = 0; k <= 7; k++) bar(steel, [mix(X1 + 0.6, -64.4, k / 7), 84.1, 0], [mix(X1 + 0.6, -64.4, k / 7), 84.1, 5.7], 0.22)
      for (let k = 0; k < 10; k++) { const z = (t: number) => 6.4 + 5 * (1 - (2 * t - 1) ** 2), x = (t: number) => mix(X1 + 1, -65, t); bar(roof, [x(k / 10), 84.1, z(k / 10)], [x((k + 1) / 10), 84.1, z((k + 1) / 10)], 0.14, true) }
    }
  }
  {
    // The left-field end: open stair landings round a grey lift shaft.
    const q = (u: number, v: number): XY => [-62.5 + 0.83 * u - 0.55 * v, 83.4 - 0.55 * u - 0.83 * v]
    const quad = (u0: number, u1: number, v0: number, v1: number) => [q(u0, v0), q(u1, v0), q(u1, v1), q(u0, v1)]
    prism(roof, quad(-1.5, 2.6, -4.6, -0.2), 0, 33)
    if (!detail) prism(steel, quad(2.8, 26, -12, -0.2), 0, ZW, true)
    else {
      prism(steel, quad(2.8, 17.6, -1.4, 0.4), 0, ZW - 0.3)
      for (const z of [6.4, 10.4, 14.4, 18.2]) { prism(roof, quad(2.8, 26, -12, -1.4), z - 0.45, z, true); for (const o of [0.6, 1.1]) bar(steel, at(q(2.8, -11.9), z + o), at(q(26, -11.9), z + o), 0.06, true) }
      prism(roof, quad(2.4, 26.4, -12.6, -0.2), ZW - 0.6, ZW, true)
      for (const u of [3.2, 10.8, 18.2, 25.7]) bar(steel, at(q(u, -11.6), 0), at(q(u, -11.6), ZW - 0.5), 0.28)
    }
  }

  // ------------------------------------------------------- the outfield ---
  {
    const wallUp = (P: XY[], z0: number, z1: number) => {
      const nn = P.slice(1).map((b, i): XY => { const a = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
      const back = P.map((p, i): XY => { const a = nn[Math.max(0, i - 1)], b = nn[Math.min(nn.length - 1, i)], k = 0.35 / (1 + a[0] * b[0] + a[1] * b[1]); return [p[0] - (a[0] + b[0]) * k, p[1] - (a[1] + b[1]) * k] })
      for (let i = 0; i + 1 < P.length; i++) {
        const a = P[i], b = P[i + 1], A = back[i], B = back[i + 1], n: V3 = [nn[i][0], nn[i][1], 0]
        poly(steel, [at(a, z0), at(b, z0), at(b, z1), at(a, z1)], n); poly(steel, [at(A, z0), at(B, z0), at(B, z1), at(A, z1)], neg(n)); poly(steel, [at(a, z1), at(b, z1), at(B, z1), at(A, z1)], UP)
      }
      for (const [i, k] of [[0, 1], [P.length - 1, P.length - 2]]) poly(steel, [at(P[i], z0), at(back[i], z0), at(back[i], z1), at(P[i], z1)], [P[i][0] - P[k][0], P[i][1] - P[k][1], 0])
    }
    wallUp(WALL, -1.4, 1.1)
    // Left field: an upper stand over an open concourse.
    const xL = -33, xR = 57.5, nx = detail ? 9 : 1, xs = Array.from({ length: nx + 1 }, (_, i) => mix(xL, xR, i / nx))
    poly(steel, [[xL, 84, 0], [xR, 84, 0], [xR, 84, 8], [xL, 84, 8]], [0, -1, 0])
    poly(steel, [[xL, 79, 8], [xR, 79, 8], [xR, 84, 8], [xL, 84, 8]], DOWN)
    poly(roof, [[xL, 79, 8], [xR, 79, 8], [xR, 79, 9.8], [xL, 79, 9.8]], [0, -1, 0])
    tier(xs.map((x) => [x, 79, 9.8]), xs.map((x) => [x, 87.2, 13.9]), 6)
    box(roof, xL, xR, 87.2, 88, 0, 14.9)
    for (const [x, k] of [[xL, -1], [xR, 1]]) poly(roof, [[x, 79, 8], [x, 88, 8], [x, 88, 13.9], [x, 87.2, 13.9], [x, 79, 9.8]], [k, 0, 0])
    for (const [x, k] of [[xL, -1], [xR, 1]]) poly(roof, [[x, 84, 0], [x, 88, 0], [x, 88, 8], [x, 84, 8]], [k, 0, 0])
    if (detail) for (const x of xs.slice(1, -1)) box(steel, x - 0.3, x + 0.3, 79.4, 80, 0.1, 8)
    // Centre field: the terrace and the dark wall behind the batter's view.
    const cf: XY[] = [[xR, 77.5], [66, 72.7], [bd(0, 11.4)[0], bd(0, 11.4)[1]], [93, 88], [xR, 88]]
    prism(steel, cf, -0.5, 5.4); prism(roof, cf, 5.4, 6.3, true)
    // Right field: a stand rising under the board, low seats before it.
    const nu = detail ? 6 : 2, us = Array.from({ length: nu + 1 }, (_, i) => (BDL * i) / nu)
    const edge = (d: number, z: number) => us.map((u) => at(bd(u, d), z))
    tier(edge(-9.6, 7.2), edge(0, 10.6), 5); tier(edge(0, 10.6), edge(10.6, 18.4), 7)
    for (const [i, k] of [[0, -1], [nu, 1]]) {
      const u = us[i], n: V3 = [BDU[0] * k, BDU[1] * k, 0]
      poly(roof, [at(bd(u, -9.6), -0.5), at(bd(u, 0), -0.5), at(bd(u, 0), 10.6), at(bd(u, -9.6), 7.2)], n)
      poly(roof, [at(bd(u, 0), -0.5), at(bd(u, 10.6), -0.5), at(bd(u, 10.6), 18.4), at(bd(u, 0), 10.6)], n)
    }
    poly(steel, [at(bd(0, -9.6), -1.4), at(bd(BDL, -9.6), -1.4), at(bd(BDL, -9.6), 7.2), at(bd(0, -9.6), 7.2)], neg([BDN[0], BDN[1], 0]))
    const lo = [[67.9, 38.6], [72.3, 31], [75.7, 20], [75.9, 3]] as XY[], hi = [bd(41, -9.6), bd(49, -9.6), bd(58, -9.6), [84.4, 3.4] as XY]
    tier(lo.map((p) => at(p, 0.2)), hi.map((p) => at(p, 3.2)), 4)
    poly(roof, [at(lo[0], -1.4), at(hi[0], -1.4), at(hi[0], 3.2), at(lo[0], 0.2)], [-0.3, 1, 0]); poly(roof, [at(lo[3], -1.4), at(hi[3], -1.4), at(hi[3], 3.2), at(lo[3], 0.2)], [0, -1, 0])
    poly(roof, [at(hi[2], -1.4), at(hi[3], -1.4), at(hi[3], 3.2), at(hi[2], 3.2)], [1, 0.2, 0])

    // The board in its frame: screen, sloping visor, the panelled back.
    const slab = (p: Part, u0: number, u1: number, d0: number, d1: number, z0: number, z1: number, bottom = true) => prism(p, [bd(u0, d0), bd(u1, d0), bd(u1, d1), bd(u0, d1)], z0, z1, bottom)
    slab(steel, 0.6, BDL - 0.6, 3, 4.6, 20, 39.4)
    slab(steel, 0, BDL, 10.6, 11.4, 0, 38)
    const vis = (u: number, d: number, dz = 0) => at(bd(u, d), 41.7 - (3.3 * d) / 14 + dz)
    poly(roof, [vis(-1, 0), vis(BDL + 1, 0), vis(BDL + 1, 14), vis(-1, 14)], UP); poly(steel, [vis(-1, 0, -0.7), vis(BDL + 1, 0, -0.7), vis(BDL + 1, 14, -0.7), vis(-1, 14, -0.7)], DOWN)
    for (const [a, b, n] of [[[-1, 0], [BDL + 1, 0], [-BDN[0], -BDN[1], 0]], [[-1, 14], [BDL + 1, 14], [BDN[0], BDN[1], 0]], [[-1, 0], [-1, 14], [-BDU[0], -BDU[1], 0]], [[BDL + 1, 0], [BDL + 1, 14], [BDU[0], BDU[1], 0]]] as [XY, XY, V3][])
      poly(steel, [vis(a[0], a[1], -0.7), vis(b[0], b[1], -0.7), vis(b[0], b[1]), vis(a[0], a[1])], n)
    for (const u of detail ? [0, 10.3, 20.7, 31, 41.3, 51.7, 62] : [0, 31, 62]) {
      bar(steel, at(bd(u, 12), 0), vis(u, 12, -0.6), detail ? 0.4 : 0.7)
      if (!detail) continue
      bar(steel, at(bd(u, 1.6), 38), vis(u, 11, -0.9), 0.2, true); bar(steel, at(bd(u, 10.6), 33), vis(u, 1, -0.8), 0.22, true)
    }
    if (detail) {
      for (const [z0, z1] of [[19.6, 20.4], [24.8, 25.3], [39, 39.7]]) slab(roof, 0.3, BDL - 0.3, 2.75, 3.2, z0, z1)
      for (const u of [0.3, BDL - 0.8]) slab(roof, u, u + 0.5, 2.75, 3.2, 20.4, 39)
      for (const z of [8, 15.5, 23, 30.5]) bar(roof, at(bd(-0.1, 11.5), z), at(bd(BDL + 0.1, 11.5), z), 0.16, true)
      for (let k = 0; k < 6; k++) { const u = k * 10.33; bar(steel, at(bd(u, 12), 23), at(bd(u + 10.33, 12), 30.5), 0.16); bar(steel, at(bd(u + 10.33, 12), 23), at(bd(u, 12), 30.5), 0.16) }
      for (const z of [23, 30.5]) { bar(steel, at(bd(0.1, 3.8), z), at(bd(0.1, 11), z), 0.2, true) }
      bar(steel, at(bd(0.1, 3.8), 23), at(bd(0.1, 11), 30.5), 0.18, true)
    }
  }
  // ------------------------------------------- the light frame, the name ---
  {
    const xs = [8.6, 20.6, 32.6, 44.6]
    const P = (x: number, i: number): V3 => ([[x, 86.6, 13.5], [x, 86.2, 36.8], [x, 77.6, 41], [x, 82.6, 10.5], [x, 83, 33.6], [x, 76.6, 38.8]] as V3[])[i]
    for (const x of xs) {
      const h = detail ? 0.24 : 0.5
      for (const [a, b] of [[0, 1], [1, 2], [3, 4], [4, 5]]) for (const o of detail ? [-0.9, 0.9] : [0]) { const e = P(x + o, b); if (!detail && a % 3 === 0) e[2] += 0.5; bar(steel, P(x + o, a), e, h, detail || (a !== 1 && 'top')) }
      for (const o of detail ? [-0.9, 0.9] : [0]) bar(steel, P(x + o, 2), P(x + o, 5), h, true)
      if (!detail) continue
      for (let k = 0; k < 7; k++) {
        const a = mix3(P(x, 0), P(x, 1), k / 7), b = mix3(P(x, 0), P(x, 1), (k + 1) / 7), c = mix3(P(x, 3), P(x, 4), k / 7), d = mix3(P(x, 3), P(x, 4), (k + 1) / 7)
        const l = (p: V3, o: number): V3 => [p[0] + o, p[1], p[2]]
        for (const o of [-0.9, 0.9]) bar(steel, l(k % 2 ? a : c, o), l(k % 2 ? d : b, o), 0.12)
        bar(steel, l(c, k % 2 ? -0.9 : 0.9), l(d, k % 2 ? 0.9 : -0.9), 0.12)
      }
      for (const [t0, t1] of [[0, 0.6]]) for (const o of [-0.9, 0.9]) { const u = mix3(P(x + o, 1), P(x + o, 2), t1), v = mix3(P(x + o, 4), P(x + o, 5), t0); bar(steel, v, u, 0.12) }
    }
    // The two beams of lights.
    for (const [y, z] of [[77, 39.9], [84.6, 36.4]] as XY[]) {
      if (!detail) { box(steel, 7.4, 45.8, y - 0.8, y + 0.8, z - 1, z + 1.4, true, g.lamp); continue }
      for (const dy of [-0.7, 0.7]) for (const dz of [-0.9, 0.6]) bar(steel, [7.4, y + dy, z + dz], [45.8, y + dy, z + dz], 0.14, true)
      for (let k = 0; k < 8; k++) { const a = 7.6 + k * 4.77; bar(steel, [a, y - 0.7, z + (k % 2 ? 0.6 : -0.9)], [a + 4.77, y - 0.7, z + (k % 2 ? -0.9 : 0.6)], 0.1) }
      for (let k = 0; k < 7; k++) box(roof, 8.1 + k * 5.4, 12.3 + k * 5.4, y - 0.9, y - 0.2, z + 0.7, z + 1.5, true), g.lamp.lens([8.3 + k * 5.4, y - 0.9, z + 1.1], [12.1 + k * 5.4, y - 0.9, z + 1.1], 0.6, [0, -1, 0])
    }
    if (detail) {
      for (const z of [16.4, 22.4]) bar(steel, [7.7, 82.8, z], [45.5, 82.8, z], 0.2, true)
      const cap = 2.1, wide = 16.4, su = wide / NAME.width, x0 = 26.6 - wide / 2
      // Two rails and posts carry the letters.
      for (const z of [18, 19.6]) bar(steel, [x0 - 1, 82.3, z], [x0 + wide + 1, 82.3, z], 0.16, true)
      for (const t of [0, 0.25, 0.5, 0.75, 1]) bar(steel, [mix(x0 - 0.8, x0 + wide + 0.8, t), 82.5, 16.4], [mix(x0 - 0.8, x0 + wide + 0.8, t), 82.5, 22.4], 0.14, 'top')
      strokes(pink, NAME.pen.paths, { width: 0.2, depth: 0.5, back: true, place: (u, v, o) => [x0 + u * su, 82.2 - o, 17.7 + v * cap] })
    }
  }

  // ------------------------------------------------- the elevated runways ---
  const runway = (x0: number, x1: number, y0: number, y1: number, top: number, deep: number, bay: number, towers: boolean) => {
    box(roof, x0, x1, y0, y1, top - 1.1, top, true)
    const n = Math.round((x1 - x0) / bay / (detail ? 1 : 1.7)), zb = top - 1.1 - deep
    for (const y of [y0 + 0.9, y1 - 0.9]) {
      bar(steel, [x0, y, zb + 0.4], [x1, y, zb + 0.4], detail ? 0.4 : 0.7, true)
      for (let i = 0; i <= n; i++) {
        const x = mix(x0 + 0.8, x1 - 0.8, i / n)
        bar(steel, [x, y, 0], [x, y, top - 1], detail ? 0.45 : 0.75)
        if (i === n || (!detail && y === (towers ? y1 - 0.9 : y0 + 0.9))) continue
        const w = (x1 - x0 - 1.6) / n, k = 2
        for (let j = 0; j < k; j++) bar(steel, [x + (w * j) / k, y, j % 2 ? top - 1.1 : zb + 0.4], [x + (w * (j + 1)) / k, y, j % 2 ? zb + 0.4 : top - 1.1], detail ? 0.2 : 0.4)
      }
    }
    if (detail) for (let i = 0; i <= n; i++) {
      const x = mix(x0 + 0.8, x1 - 0.8, i / n), a = y0 + 0.9, b = y1 - 0.9
      bar(steel, [x, a, zb], [x, b, zb], 0.3)
      if (towers) for (let k = 0; k < 3; k++) { const z = (t: number) => mix(1, zb, t / 3); bar(steel, [x, k % 2 ? a : b, z(k)], [x, k % 2 ? b : a, z(k + 1)], 0.2) }
      else { bar(steel, [x, a, zb * 0.55], [x, a, zb], 0.3) }
    }
    if (detail) for (const y of [y0 + 0.15, y1 - 0.15]) { bar(steel, [x0, y, top + 1], [x1, y, top + 1], 0.07); for (let i = 0; i <= n; i++) { const x = mix(x0 + 0.25, x1 - 0.25, i / n); bar(steel, [x, y, top - 0.1], [x, y, top + 1], 0.07) } }
  }
  runway(-58, 185, 91.4, 97.2, 18.1, 4.6, 17.3, false)
  runway(-85, 158, -106.6, -99.6, 32, 4.8, 20.2, true)
  {
    // The stone arcade along the north street, below the runway.
    const n = detail ? 17 : 9, xa = -56, xb = 97, y = 96
    poly(roof, [[xa, 88, 6.6], [xb, 88, 6.6], [xb, y, 6.6], [xa, y, 6.6]], UP)
    for (const [u, v] of [[xa, -32.8], [57.3, xb]]) poly(roof, [[u, 88, 0], [v, 88, 0], [v, 88, 6.6], [u, 88, 6.6]], [0, -1, 0])
    for (const [x, k] of [[xa, -1], [xb, 1]]) poly(roof, [[x, 88, 0], [x, y, 0], [x, y, 6.6], [x, 88, 6.6]], [k, 0, 0])
    for (let i = 0; i < n; i++) {
      const a = mix(xa, xb, i / n), b = mix(xa, xb, (i + 1) / n), m = 1.5, z1 = 4.8
      if (!detail) { poly(roof, [[a, y, 0], [b, y, 0], [b, y, 6.6], [a, y, 6.6]], [0, 1, 0]); poly(steel, [[a + m, y + 0.06, 0.1], [b - m, y + 0.06, 0.1], [b - m, y + 0.06, z1], [a + m, y + 0.06, z1]], [0, 1, 0]); continue }
      for (const [u, v] of [[a, a + m], [b - m, b]]) poly(roof, [[u, y, 0], [v, y, 0], [v, y, 6.6], [u, y, 6.6]], [0, 1, 0])
      poly(roof, [[a + m, y, z1], [b - m, y, z1], [b - m, y, 6.6], [a + m, y, 6.6]], [0, 1, 0])
      poly(steel, [[a + m, y - 1, 0], [b - m, y - 1, 0], [b - m, y - 1, z1], [a + m, y - 1, z1]], [0, 1, 0])
      for (const [u, k] of [[a + m, 1], [b - m, -1]]) poly(roof, [[u, y - 1, 0], [u, y, 0], [u, y, z1], [u, y - 1, z1]], [k, 0, 0])
      poly(roof, [[a + m, y - 1, z1], [b - m, y - 1, z1], [b - m, y, z1], [a + m, y, z1]], DOWN)
    }
    if (detail) {
      box(roof, xa - 0.2, xb + 0.2, y - 0.4, y + 0.25, 6.5, 6.9, true)
      // The centre-field gate with its name and diamond.
      box(steel, 99, 117, 95.2, 96, 5.8, 7, true)
      for (const x of [99.6, 105.2, 110.8, 116.4]) box(steel, x - 0.4, x + 0.4, 95.2, 96, 0, 5.8)
      const w = 13.4, su = w / NAME.width
      strokes(pink, NAME.pen.paths, { width: 0.19, depth: 0.35, back: true, place: (u, v, o) => [108 + w / 2 - u * su, 95.6 + o, 6.9 + v * 1.6] })
      const D: XY[] = [[108, 8.9], [110, 10.9], [108, 12.9], [106, 10.9]]
      for (const [yy, k] of [[95.85, 1], [95.35, -1]]) poly(pink, D.map(([x, z]) => [x, yy, z] as V3), [0, k, 0])
      for (let i = 0; i < 4; i++) { const a = D[i], b = D[(i + 1) % 4]; poly(pink, [[a[0], 95.35, a[1]], [b[0], 95.35, b[1]], [b[0], 95.85, b[1]], [a[0], 95.85, a[1]]], [(a[0] + b[0]) / 2 - 108, 0, (a[1] + b[1]) / 2 - 10.9]) }
      const T = new Pen(); GLYPH.T[1](T)
      strokes(roof, T.paths, { width: 0.24, depth: 0.2, place: (u, v, o) => [108 + (0.37 - u) * 1.7, 95.8 + o, 10.15 + v * 1.5] })
      bar(steel, [108, 95.6, 6.9], [108, 95.6, 9.1], 0.15)
    }
  }

  // ---------------------------------------------------- the parked roof ---
  {
    const NY = detail ? 26 : 16, NX = 4, ys = Array.from({ length: NY + 1 }, (_, j) => mix(YS, YN, j / NY))
    const nrm = (y: number): V3 => unit([0, -(zSkin(y + 0.5) - zSkin(y - 0.5)), 1])
    const x = (k: number, y: number) => mix(xWest(y), xEast(y), k / NX)
    for (let j = 0; j < NY; j++) {
      const a = ys[j], b = ys[j + 1], Na = nrm(a), Nb = nrm(b)
      for (let k = 0; k < NX; k++) {
        const P: V3[] = [[x(k, a), a, zSkin(a)], [x(k + 1, a), a, zSkin(a)], [x(k + 1, b), b, zSkin(b)], [x(k, b), b, zSkin(b)]]
        roof.tri(P[0], P[1], P[2], undefined, undefined, undefined, [Na, Na, Nb]); roof.tri(P[0], P[2], P[3], undefined, undefined, undefined, [Na, Nb, Nb])
      }
      poly(steel, [[x(0, a), a, zSkin(a) - 2.4], [x(NX, a), a, zSkin(a) - 2.4], [x(NX, b), b, zSkin(b) - 2.4], [x(0, b), b, zSkin(b) - 2.4]], DOWN)
    }
    for (const [y, k] of [[YN, 1], [YS, -1]]) poly(steel, [[x(0, y), y, zSkin(y) - 2.4], [x(NX, y), y, zSkin(y) - 2.4], [x(NX, y), y, zSkin(y)], [x(0, y), y, zSkin(y)]], [0, k, 0])
    // Both long sides: a dark truss band, and the pale skirt that swells out
    // of its middle down to 44 m.
    // The skin as drawn, straight between its lines, so that the band meets it.
    const zL = (y: number) => { const k = Math.min(NY - 1, Math.max(0, Math.floor(((y - YS) / (YN - YS)) * NY))), u = (y - ys[k]) / (ys[k + 1] - ys[k]); return mix(zSkin(ys[k]), zSkin(ys[k + 1]), u) }
    for (const [ex, sgn, wide, y0, y1, zMax] of [[xEast, 1, 13, -59, 61, 54.6], [xWest, -1, 3.4, -57, 55, 52]] as [(y: number) => number, number, number, number, number, number][]) {
      const w = (y: number) => wide * Math.sqrt(Math.max(0, 1 - ((y - (y0 + y1) / 2) / ((y1 - y0) / 2)) ** 2))
      const zs = (y: number) => y <= y0 || y >= y1 ? zL(y) - 6 : Math.min(zL(y) - 5, 44 + ((zMax - 44) * w(y)) / wide)
      const yy = [...ys.filter((y) => Math.abs(y - y0) > 0.3 && Math.abs(y - y1) > 0.3), y0, y1].sort((a, b) => a - b)
      for (let j = 0; j + 1 < yy.length; j++) {
        const a = yy[j], b = yy[j + 1], skirt = a >= y0 && b <= y1
        const za = skirt && a === y0 ? 44 : zs(a), zb = skirt && b === y1 ? 44 : zs(b), t = 0.7
        const E = (y: number, z: number, o = 0): V3 => [ex(y) + sgn * o, y, z]
        poly(steel, [E(a, za), E(b, zb), E(b, zL(b)), E(a, zL(a))], [sgn, 0, 0])
        poly(steel, [E(a, za, -t), E(b, zb, -t), E(b, zL(b) - 2.4, -t), E(a, zL(a) - 2.4, -t)], [-sgn, 0, 0])
        if (!skirt) { poly(steel, [E(a, za), E(b, zb), E(b, zb, -t), E(a, za, -t)], DOWN); continue }
        poly(roof, [E(a, za), E(b, zb), E(b, 44, w(b)), E(a, 44, w(a))], [sgn, 0, 1])
        poly(steel, [E(a, 44, w(a)), E(b, 44, w(b)), E(b, 43.2, w(b)), E(a, 43.2, w(a))], [sgn, 0, 0])
        poly(steel, [E(a, 43.2, -t), E(b, 43.2, -t), E(b, 43.2, w(b)), E(a, 43.2, w(a))], DOWN)
        poly(steel, [E(a, 43.2, -t), E(b, 43.2, -t), E(b, zb, -t), E(a, za, -t)], [-sgn, 0, 0])
      }
      // Where the skirt starts, the band steps.
      for (const [y, k] of [[y0, -1], [y1, 1]]) {
        const lo = Math.min(43.2, zL(y) - 6), hi = Math.max(43.2, zL(y) - 6)
        for (const q of [k, -k]) poly(steel, [[ex(y), y, lo], [ex(y) - sgn * 0.7, y, lo], [ex(y) - sgn * 0.7, y, hi], [ex(y), y, hi]], [0, q, 0])
      }
      for (const [y, k] of [[YS, -1], [YN, 1]]) poly(steel, [[ex(y), y, zL(y) - 6], [ex(y) - sgn * 0.7, y, zL(y) - 6], [ex(y) - sgn * 0.7, y, zL(y)], [ex(y), y, zL(y)]], [0, k, 0])
      if (detail) {
        // The truss lines on the band.
        for (let j = 0; j < 16; j++) {
          const a = mix(YS + 1, YN - 1, j / 16), b = mix(YS + 1, YN - 1, (j + 1) / 16), m = (a + b) / 2, o = 0.14
          const lo = (y: number) => Math.max(zs(y), y > y0 && y < y1 ? 44 : 0) + 0.4
          if (sgn > 0 && b > -16 && a < 17) continue
          bar(roof, [ex(a) + sgn * o, a, lo(a)], [ex(m) + sgn * o, m, zSkin(m) - 0.6], 0.13, j === 0 || j === 15 || (sgn > 0 && Math.abs(m) < 30) || 'top'); bar(roof, [ex(b) + sgn * o, b, lo(b)], [ex(m) + sgn * o, m, zSkin(m) - 0.6], 0.13, j === 0 || j === 15 || (sgn > 0 && Math.abs(m) < 30) || 'top')
        }
      }
    }
    if (detail) {
      // The name on the east side, over the skirt.
      const w = 31, su = w / NAME.width, y0 = -14.8
      const path = NAME.pen.paths.map((P) => { const out: XY[] = [P[0]]; for (let i = 1; i < P.length; i++) { const n = Math.max(1, Math.ceil(Math.abs(P[i][0] - P[i - 1][0]) / 0.8)); for (let k = 1; k <= n; k++) out.push(mix2(P[i - 1], P[i], k / n)) } return out })
      strokes(pink, path, { width: 0.2, depth: 0.55, place: (u, v, o) => { const y = y0 + u * su; return [xEast(y) - 0.06 + o, y, zSkin(y) - 9 + v * 3.7] } })
    }

    // The four trusses: one chord above, two on the roof, a web between.
    const N = detail ? 17 : 12
    for (const s of TRUSS) {
      const T = (i: number): V3 => { const y = YC - 106.5 + (213 * i) / N; return [s + SK * y, y, zTop(y)] }
      const low = (i: number, k: number): V3 => { const y = YC - 106.5 + (213 * (i - 0.5)) / N; return [s + SK * y + k * 4.2, y, zSkin(y) + (detail ? 0.45 : -0.5)] }
      // In the plain model the bars' ends are open: they stop inside the chord
      // and inside the roof.
      const J = (i: number): V3 => detail || (i > 0 && i < N) ? T(i) : mix3(T(i), T(i ? N - 1 : 1), 0.055)
      const foot = (i: number, k: number): V3 => { const q = low(i, k); return detail ? q : [Math.min(q[0], xEast(q[1]) - 1), q[1], q[2]] }
      for (let i = 0; i < N; i++) { const a = T(i), b = T(i + 1), e = 0.006; const end = detail ? e : 0.0175; bar(steel, mix3(a, b, i ? -e : -end), mix3(a, b, 1 + (i === N - 1 ? end : e)), detail ? 0.5 : 0.95, i === 0 || i === N - 1) }
      for (const k of [-1, 1]) {
        for (let i = 1; i < N; i++) if (detail) bar(steel, mix3(low(i, k), low(i + 1, k), i === 1 ? -0.05 : -0.006), mix3(low(i, k), low(i + 1, k), i === N - 1 ? 1.05 : 1.006), 0.36, i === 1 || i === N - 1)
        for (let i = 0; i <= N; i++) {
          if (i > 0 && (detail || i % 2 === (k > 0 ? 0 : 1))) bar(steel, J(i), foot(i, k), detail ? 0.25 : 0.55)
          if (i < N && (detail || i % 2 === (k > 0 ? 0 : 1))) bar(steel, J(i), foot(i + 1, k), detail ? 0.25 : 0.55)
        }
      }
      // Legs, narrow at the wheels, wide under the truss.
      for (const e of [0, N]) {
        const north = e === N, yf = north ? 94.3 : -103.1, zf = north ? 20.4 : 34.2, xf = s + SK * yf, t = T(e), kk = [-1, 1]
        const y1 = north ? YN - 1 : YS + 1
        const B = kk.map((k): V3 => [s + SK * y1 + k * 4, y1, zSkin(y1) - 0.5]), F = kk.map((k): V3 => [xf + k * 1.1, yf - (north ? 1 : -1) * 0.8, zf]), Q: V3 = [xf, yf + (north ? 1.2 : -1.2), zf]
        if (!detail) { bar(steel, Q, J(e), 0.8); bar(steel, F[0], B[0], 0.7); bar(steel, F[1], B[1], 0.7, s === 164 && 'top'); box(steel, xf - 3, xf + 3, yf - 1.6, yf + 1.6, zf - 2.5, zf + 0.4); continue }
        bar(steel, Q, t, 0.42, true); bar(steel, F[0], B[0], 0.42, true); bar(steel, F[1], B[1], 0.42, true)
        const nk = north ? 3 : 2
        for (let i = 1; i <= nk; i++) {
          const r0 = [mix3(F[0], B[0], (i - 1) / nk), mix3(F[1], B[1], (i - 1) / nk), mix3(Q, t, (i - 1) / nk)], e = i === nk ? 0.97 : i / nk, r1 = [mix3(F[0], B[0], e), mix3(F[1], B[1], e), mix3(Q, t, e)]
          for (let q = 0; q < 3; q++) { bar(steel, r1[q], r1[(q + 1) % 3], 0.16); bar(steel, (i + q) % 2 ? r0[q] : r1[q], (i + q) % 2 ? r1[(q + 1) % 3] : r0[(q + 1) % 3], 0.16) }
        }
        box(steel, xf - 1.6, xf + 1.6, yf - 1.6, yf + 1.6, zf - 1.2, zf + 0.6, true)
        box(steel, xf - 4.6, xf + 4.6, yf - 1.3, yf + 1.3, zf - 2.1, zf - 1.1, true)
      }
    }
    // Between the legs: a sill along the runway and a big inverted V.
    for (const north of [true, false]) for (let i = 0; i < 3; i++) {
      const yf = north ? 94.3 : -103.1, zf = north ? 20.4 : 34.2, y1 = north ? YN - 1 : YS + 1, a = TRUSS[i] + SK * yf, b = TRUSS[i + 1] + SK * yf, m = (a + b) / 2, h = detail ? 0.36 : 0.7
      const M: V3 = [m, y1, north ? 41 : 47]
      bar(steel, [a + 1, yf, zf], M, h, detail || 'top'); bar(steel, [b - 1, yf, zf], M, h, detail || 'top')
      if (!detail) continue
      bar(steel, [a, yf, zf], [b, yf, zf], 0.3)
      if (north) { bar(steel, [a + 3, y1, 41], [b - 3, y1, 41], 0.28, true); bar(steel, M, [m, y1, 47.5], 0.24, true); bar(steel, [a + 3, y1, 47], M, 0.24, true); bar(steel, [b - 3, y1, 47], M, 0.24, true) }
    }
  }
  return g
}

// ---------------------------------------------------------------- output ---
if (import.meta.main) {
  for (const detail of [false, true]) {
    const g = build(detail)
    const parts = [
      { part: g.brick, material: finish('tmp-brick', 0xb67a66) },
      { part: g.steel, material: finish('tmp-steel', 0x55625f) },
      { part: g.roof, material: finish('tmp-roof', 0xb3b2aa) },
      { part: g.seats, material: finish('tmp-seats', 0x4d6a5e) },
      { part: g.win, material: PALETTE.window },
      // The name is lit after dark.
      { part: g.pink, material: { ...finish('tmp-pink', 0xd4568c), floodlight: () => 0.8 } },
      { part: g.lamp, material: FLOODLIGHT },
    ].filter(({ part }) => part.triangles)
    const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    if (triangles > (detail ? 40000 : 6500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
    const file = `sea-t-mobile-park${detail ? '.detail' : ''}.glb`
    const glb = writeGlb('T-Mobile Park', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
      bearing: 0, elevation: 0, height: 81,
    })
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  }
}
