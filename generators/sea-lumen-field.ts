/**
 * Lumen Field (2002, Ellerbe Becket with LMN), Seattle: procedural, CC0-1.0.
 * bun generators/sea-lumen-field.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the roofs' inner
 * edges run true north-south in the lidar). The origin is the centre of the
 * bowl, which the lidar puts at the middle of the playing field; y = 0 is
 * the street and plaza level around it (5.1 m NAVD88), which is flat; the
 * field lies 0.3 m above it.
 *
 * A stadium is its stands, roofs and towers, so the field is left to the
 * map. Form: a bowl behind a wall of pink-red concrete, with an open terrace
 * on top; two blue lens-shaped roofs over the long sideline stands, each
 * hanging from a white arch that lands on a pink pylon at each end; an upper
 * deck on both sides and round the south, open in the middle of the south
 * end; and an open north end facing downtown, with a low stand, the free
 * wedge of the Hawks Nest and the slim tower with four discs.
 *
 * Both models share this file's rings and heights. build(false) is the low
 * model, build(true) the detail model.
 *
 * Measured (USGS 3DEP WA_KingCo_1_2021, 1 m surface model, heights above
 * y = 0; the low model's top surface agrees with it to about 1-2 m except
 * along edges):
 * - the outer wall's outline and its terrace at 26-27 m; the west front is
 *   straight for 123 m;
 * - the roofs: inner edge 53 m either side of the centre line, 115 m north
 *   and south; outer edge a superellipse 113.5 x 127 m (exponent 2.3),
 *   5-11 m inside the wall on the diagonals; 62 m high at the middle of the
 *   inner edge, 53 m at the outer edge, 45-48 m at the tips;
 * - the arches: 59 m either side, crown 80.3 m, landing at 44 m, 120 m
 *   north and south (a circular arc of 222 m radius), a strut every 13 m;
 * - the pylons' tops, 47-48 m; the grey box below the north ones, 35 m;
 * - the lower bowl to 12.5 m, the upper deck's front at 23.5 m, its walkway
 *   at 26 m and its rim at 43 m on the south end; the gap in the south deck,
 *   34 m wide, its block (41.5 m) and screen (49 m); the south boards (49 m);
 * - the north stand, the plaza at 7.9 m and its stair down to 1.5 m, the Hawks Nest from
 *   10 to 30.4 m, the tower's plan and its top at 65 m (its pole 76 m), the
 *   side boards' top at 39 m, the pink corner blocks at 26.6 m.
 * Published: arches span 720 ft; seating 68,740 (Wikipedia, "Lumen Field").
 * From photos: the roofs' colour (blue: the photo of 11 June 2026, the
 * newest one; navy on the aerial of the CenturyLink years, pale until 2009);
 * the name on the roofs (LUMEN from the photo of 29 May 2022, FIELD from the
 * one of June 2026, when temporary sheets hid LUMEN); the name on the north
 * walls and on both faces of the tower's head (2022, 2023); the discs and
 * their patterns (2022, 2023, 2026); the wall's bays: five open ones with
 * parking-deck like floors on each curve, nine tall glazed ones on the west,
 * a curtain wall on the east; the raking struts under the upper deck, the
 * concrete rim and the smoked wind screen; the roofs' inner truss, ribs and
 * hung floodlights; the two bands of suites; the mouths; the boards.
 * Estimated: everything the roofs hide from the lidar: the side stands'
 * rows, the split between the lower bowl and the upper deck there, the rim
 * 4.4 m under the roof and the concourse wall. They continue the
 * measured rings of the south end and match the photos from inside. Also the
 * wall's bay widths, the struts' exact feet, the letters' size on the roofs
 * (scaled from the struts beside them) and the south podium's front.
 * The arch is one white box chord, deeper at its feet, on pairs of struts
 * (one to the roof, one to its inner truss), as every photo shows; the
 * lattice look comes from the struts of both sides crossing.
 * The map's street north of the plaza lies about 0.6 m above the measured
 * one, so it covers the lowest steps of the grand stair.
 * Simplified: three or four real rows per step; FIELD on the roofs is light
 * blue in reality and white here, and the glazing is the dark seat colour,
 * because the discs' yellow and green take two of the six materials.
 * Left out: the field (the map's); adverts and banners; the covers that lay
 * on seats in 2009-2023; the name on the south walls (only photos from
 * before 2020 show those sides); the Event Center and its garage to the
 * south (separate buildings). No lettering in the seats was seen.
 *
 * Photos (Wikimedia Commons):
 * - "Lumen Field roof with FIFA World Cup modifications - Columbia Center
 *   view", 2026, "Lumen Field north side at dusk", 2022, SounderBruce,
 *   CC BY-SA 4.0
 * - "Lumen Field exterior, July 2023", "Lumen Field, Sounders vs. FC Dallas,
 *   July 15 2023", PCN02WPS, CC BY-SA 4.0
 * - "Port of Seattle 2 Stadiums", 2022, Sea Cow, CC BY-SA 4.0
 * - "Seattle Stadium FIFA World Cup 2026", PK-WIKI, CC BY 4.0
 * - "CenturyLink Field panorama from Section 324", 2015, SounderBruce,
 *   CC BY-SA 2.0
 * - "CenturyLink Field from the east - from Jose Rizal Bridge in 2014",
 *   Steve Morgan, CC BY-SA 4.0
 * - "Aerial CenturyLink Field November 2011", Jelson25, CC BY-SA 3.0
 * - "Qwest Field, Seattle, Washington, United States", 2009, Jelson25, CC0
 * - "Qwest and Safeco", 2009, Michael Myers, CC BY 2.0
 * - "Opened Upper", 2009, WinDev, public domain
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { Pen, strokes } from './lettering'
import { finish, FLOODLIGHT } from './palette'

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
/** An axis-aligned box; `bottom` only where it can be seen. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  for (let i = 0; i < 4; i++) { const a = r[i], b = r[(i + 1) % 4]; p.quad(at(a, z0), at(b, z0), at(b, z1), at(a, z1)) }
  poly(p, r.map((q) => at(q, z1)), UP)
  if (bottom) poly(p, r.map((q) => at(q, z0)), DOWN)
}
/** A square bar from A to B, half width h (and k across), ends capped if asked. */
function bar(p: Part, A: V3, B: V3, h: number, caps = false, k = h) {
  const ax = unit(sub(B, A)), up: V3 = Math.abs(ax[2]) > 0.95 ? [1, 0, 0] : UP
  const u = unit(cross(ax, up)), v = cross(u, ax)
  const c = (P: V3, a: number, b: number): V3 => [P[0] + u[0] * a + v[0] * b, P[1] + u[1] * a + v[1] * b, P[2] + u[2] * a + v[2] * b]
  const sq: XY[] = [[-h, -k], [h, -k], [h, k], [-h, k]]
  for (let i = 0; i < 4; i++) {
    const [a0, b0] = sq[i], [a1, b1] = sq[(i + 1) % 4]
    poly(p, [c(A, a0, b0), c(A, a1, b1), c(B, a1, b1), c(B, a0, b0)], sub(c([0, 0, 0], a0 + a1, b0 + b1), [0, 0, 0]))
  }
  if (caps) { poly(p, sq.map(([a, b]) => c(B, a, b)), ax); poly(p, sq.map(([a, b]) => c(A, a, b)), [-ax[0], -ax[1], -ax[2]]) }
}

// ------------------------------------------------------------- the plan ---
// The two halves mirror each other; everything is laid out for x > 0 and
// turned by `s`. Rings are superellipses fitted to the lidar.
type Ring = [number, number, number]
const F: Ring = [44, 62.5, 7]            // the field wall
const M: Ring = [77, 97.5, 2.5]          // top of the lower bowl, front of the upper deck
const W: Ring = [84, 103.5, 2.45]        // the upper deck's walkway
const B: Ring = [98.5, 112, 2.35]        // the back wall on the terrace
const R: Ring = [112, 125.5, 2.3]        // the upper deck's rim
const E: Ring = [113.5, 127, 2.3]        // the roof's outer edge
const xOn = ([a, b, n]: Ring, y: number) => a * Math.max(0, 1 - Math.abs(y / b) ** n) ** (1 / n)
const yOn = ([a, b, n]: Ring, x: number) => b * Math.max(0, 1 - Math.abs(x / a) ** n) ** (1 / n)

const RI = 53, TIP = 115, GAP = 17
const slopeAt = (y: number) => 0.152 + 0.073 * (y / 90) ** 4
/** The roof's surface: straight across, arched along. */
const zRoof = (ax: number, y: number) => 60.4 - 0.00126 * y * y - slopeAt(Math.min(Math.abs(y), 118)) * (ax - 65)
const zRim = (p: XY) => Math.abs(p[0]) >= RI ? zRoof(Math.abs(p[0]), p[1]) - 4.4 : 43.2
const zBack = (p: XY) => Math.max(29.5, zRim(p) - 12.4)

/** Points at equal steps along a ring between two anchors, x > 0. */
function along(r: Ring, a: XY, b: XY, n: number): XY[] {
  const P: XY[] = [], K = 160
  // Walk by y where the ring runs north-south and by x where it closes.
  const ang = (p: XY) => Math.atan2(p[1] / r[1], p[0] / r[0])
  const a0 = ang(a), a1 = ang(b)
  for (let i = 0; i <= K; i++) {
    const t = mix(a0, a1, i / K), c = Math.cos(t), s = Math.sin(t)
    const q = (Math.abs(c) ** r[2] + Math.abs(s) ** r[2]) ** (-1 / r[2])
    P.push([r[0] * c * q, r[1] * s * q])
  }
  return resample(P, n)
}
function resample(P: XY[], n: number): XY[] {
  const L = [0]
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
  return Array.from({ length: n + 1 }, (_, k) => {
    if (k === 0) return P[0]
    if (k === n) return P[P.length - 1]
    const s = (L[L.length - 1] * k) / n
    let i = 1
    while (L[i] < s) i++
    return mix2(P[i - 1], P[i], (s - L[i - 1]) / (L[i] - L[i - 1]))
  })
}
// Each ring in three stretches: the south curve from the gap, the long side,
// the north curve to where the upper deck ends.
const NEND: Record<string, XY> = { F: [34, yOn(F, 34)], M: [48, yOn(M, 48)], W: [50, yOn(W, 50)], B: [0, 0], R: [56.8, yOn(R, 56.8)] }
for (let t = 0; t < 1; t += 0.001) { const p = mix2(NEND.W, NEND.R, t); if (Math.abs(p[0] / B[0]) ** B[2] + Math.abs(p[1] / B[1]) ** B[2] >= 1) { NEND.B = p; break } }
const RINGS = { F, M, W, B, R }
function halfRing(k: keyof typeof RINGS, n: [number, number, number]): XY[] {
  const r = RINGS[k], yc = k === 'F' ? 36 : 40
  const s0: XY = [GAP, -yOn(r, GAP)], s1: XY = [xOn(r, yc), -yc], s2: XY = [xOn(r, yc), yc]
  return [...along(r, s0, s1, n[0]), ...along(r, s1, s2, n[1]).slice(1), ...along(r, s2, NEND[k], n[2]).slice(1)]
}

// The outer wall's outline from the lidar, tip to tip, north to south, and
// what stands between its points.
type Kind = 'bays' | 'gate' | 'brick' | 'glass' | 'plain'
const WEST: [XY, Kind, number][] = [
  [[57.5, 119.5], 'plain', 1], [[62, 118.5], 'bays', 1], [[72, 111.5], 'bays', 1], [[81, 103.5], 'bays', 1], [[89.5, 95], 'bays', 1], [[97.5, 86], 'bays', 1],
  [[104.5, 76.5], 'gate', 1], [[113.8, 62], 'brick', 9], [[113.8, -61], 'gate', 1], [[104.5, -76.5], 'bays', 1], [[97, -87], 'bays', 1],
  [[89, -96], 'bays', 1], [[80, -104.5], 'bays', 1], [[71, -111.5], 'bays', 1], [[62, -117.5], 'plain', 1], [[55, -121.5], 'plain', 1], [[47, -125], 'plain', 1]]
const EAST: [XY, Kind, number][] = [
  [[57.5, 119.5], 'plain', 1], [[62, 118.5], 'bays', 1], [[72, 111], 'bays', 1], [[81, 103], 'bays', 1], [[89.5, 94.5], 'bays', 1], [[97, 86], 'bays', 1],
  [[104, 75], 'glass', 1], [[109, 59], 'glass', 1], [[112, 42], 'glass', 1], [[113.8, 21], 'glass', 3], [[113.8, -21], 'glass', 1], [[111.8, -42], 'glass', 1],
  [[109, -58], 'glass', 1], [[104, -74], 'bays', 1], [[97, -86.5], 'bays', 1], [[89, -96], 'bays', 1], [[80, -104.5], 'bays', 1], [[71, -111], 'bays', 1],
  [[62, -117], 'plain', 1], [[55, -121.5], 'plain', 1], [[47, -125], 'plain', 1]]
const ZT = 26, ZPAR = 27.1               // the terrace and its parapet

// ------------------------------------------------------------ lettering ---
// "LUMEN FIELD" as on the north-west wall and the tower's head (2022, 2023):
// thin even strokes, wide letters, an E of three bars without its stem in
// LUMEN and a plain one in FIELD. Cap height 1.
const GLYPH: Record<string, [number, (p: Pen) => void]> = {
  L: [0.72, (p) => p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.72, 0])],
  U: [0.92, (p) => p.moveTo([0, 1]).lineTo([0, 0.28]).quadTo([0, 0], [0.28, 0], 3).lineTo([0.64, 0]).quadTo([0.92, 0], [0.92, 0.28], 3).lineTo([0.92, 1])],
  M: [1.1, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.55, 0.35]).lineTo([1.1, 1]).lineTo([1.1, 0])],
  X: [0.78, (p) => p.moveTo([0, 1]).lineTo([0.78, 1]).moveTo([0, 0.5]).lineTo([0.78, 0.5]).moveTo([0, 0]).lineTo([0.78, 0])],
  N: [0.92, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.92, 0]).lineTo([0.92, 1])],
  F: [0.68, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.68, 1]).moveTo([0, 0.5]).lineTo([0.6, 0.5])],
  I: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
  E: [0.68, (p) => p.moveTo([0.68, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.68, 0]).moveTo([0, 0.5]).lineTo([0.62, 0.5])],
  D: [0.86, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.46, 1]).quadTo([0.86, 1], [0.86, 0.5], 4).quadTo([0.86, 0], [0.46, 0], 4).lineTo([0, 0])],
}
function word(text: string, gap = 0.36): { pen: Pen; width: number } {
  const pen = new Pen()
  let u = 0
  for (const ch of text) { const g = new Pen(); GLYPH[ch][1](g); pen.add(g, u); u += GLYPH[ch][0] + gap }
  return { pen, width: u - gap }
}
const LUMEN = word('LUMXN'), FIELD = word('FIELD')

type Parts = { pink: Part; white: Part; roof: Part; seats: Part; yellow: Part; green: Part; lamp: Part }

export function build(detail: boolean): Parts {
  const g: Parts = { pink: new Part(), white: new Part(), roof: new Part(), seats: new Part(), yellow: new Part(), green: new Part(), lamp: new Part() }
  const { pink, white, roof, seats, yellow, green } = g
  const NS: [number, number, number] = detail ? [8, 7, 5] : [6, 4, 4]

  // ----------------------------------------------------------- the stands ---
  /** A raked tier between two edges: steps with aisles in the detail, one slope in the low. */
  const tier = (I: V3[], O: V3[], K: number, ends?: Part) => {
    for (let j = 0; j + 1 < I.length; j++) {
      if (!detail) { poly(seats, [I[j], I[j + 1], O[j + 1], O[j]], UP); continue }
      const cols: [Part, number, number][] = [[white, 0, 0.075], [seats, 0.075, 1]]
      for (const [p, u0, u1] of cols) {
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
      for (let k = 0; k < K; k++) { const a = mix3(I[j], O[j], k / K), b = mix3(I[j], O[j], (k + 1) / K); poly(ends, [a, b, [a[0], a[1], b[2]]], n) }
    }
  }
  /** Upright or sloping faces between two lines of points. */
  const strip = (p: Part, A: V3[], C: V3[], n: V3 | ((m: V3) => V3)) => {
    for (let j = 0; j + 1 < A.length; j++) poly(p, [A[j], A[j + 1], C[j + 1], C[j]], typeof n === 'function' ? n(mix3(A[j], A[j + 1], 0.5)) : n)
  }
  const inward = (m: V3): V3 => [-m[0], -m[1] * 0.8, 0], outward = (m: V3): V3 => [m[0], m[1] * 0.8, 0]
  const flip = (P: XY[], s: number): XY[] => P.map(([x, y]) => [s * x, y])
  const lift = (P: XY[], z: number | ((p: XY) => number)): V3[] => P.map((p) => at(p, typeof z === 'number' ? z : z(p)))
  const between = (P: XY[], Q: XY[], t: number) => P.map((p, i) => mix2(p, Q[i], t))
  // The lower bowl's back rises a little where it turns north.
  const zM = (p: XY) => 12.5 + 1.5 * Math.max(0, Math.min(1, (p[1] - 60) / 24))

  /** The club and suite front between the lower bowl and the upper deck. */
  const suites = (m: XY[], w: XY[]) => {
    const back = between(m, w, 0.55), inset = between(m, w, 0.09)
    strip(white, lift(m, zM), lift(back, zM), UP)
    strip(seats, lift(back, zM), lift(back, 17), inward)
    strip(seats, lift(m, 17), lift(back, 17), DOWN)
    if (!detail) {
      strip(white, lift(m, 17), lift(m, 18.4), inward); strip(seats, lift(m, 18.4), lift(m, 22.2), inward); strip(roof, lift(m, 22.2), lift(m, 23.5), inward)
      return
    }
    for (const [p, z0, z1] of [[white, 17, 18.2], [white, 20.5, 21.1], [roof, 22.3, 23.5]] as [Part, number, number][]) {
      strip(p, lift(m, z0), lift(m, z1), inward)
      if (z0 > 17) strip(p, lift(m, z0), lift(inset, z0), DOWN)
      if (z1 < 23) strip(p, lift(m, z1), lift(inset, z1), UP)
    }
    strip(seats, lift(inset, 18.2), lift(inset, 20.5), inward)
    strip(seats, lift(inset, 21.1), lift(inset, 22.3), inward)
    // The mullions between suites.
    for (let j = 0; j + 1 < m.length; j++) for (const t of [0.33, 0.67]) {
      const q = mix2(mix2(m[j], m[j + 1], t), mix2(inset[j], inset[j + 1], t), 0.5)
      bar(white, at(q, 18.2), at(q, 20.5), 0.14)
    }
  }

  for (const s of [1, -1]) {
    const f = flip(halfRing('F', NS), s), m = flip(halfRing('M', NS), s), w = flip(halfRing('W', NS), s)
    const b = flip(halfRing('B', NS), s), r = flip(halfRing('R', NS), s)
    strip(seats, lift(f, 0), lift(f, 1.8), inward)
    tier(lift(f, 1.8), lift(m, zM), 10)
    suites(m, w)
    // The upper deck: a few rows, the walkway, the main bank to the rim.
    const front = between(m, w, 0.7)
    tier(lift(m, 23.5), lift(front, 25.8), 3, white)
    strip(white, lift(front, 25.8), lift(w, 25.8), UP)
    strip(white, lift(w, 25.8), lift(w, 27.6), inward)
    tier(lift(w, 27.6), lift(r, zRim), 10, white)
    if (detail) {
      // Vomitories: a dark mouth in a pale surround, one in every other block.
      for (let j = 0; j + 1 < w.length; j += 2) {
        const c = mix3(at(w[j], 0), at(w[j + 1], 0), 0.54), d = unit(sub(at(w[j + 1], 0), at(w[j], 0))), n = unit(inward(c))
        const q = (u: number, o: number, z: number): V3 => [c[0] + d[0] * u + n[0] * o, c[1] + d[1] * u + n[1] * o, z]
        const slab = (p: Part, u0: number, u1: number, o0: number, o1: number, z0: number, z1: number) => {
          poly(p, [q(u0, o1, z0), q(u1, o1, z0), q(u1, o1, z1), q(u0, o1, z1)], n)
          for (const [u, k] of [[u0, -1], [u1, 1]]) poly(p, [q(u, o0, z0), q(u, o1, z0), q(u, o1, z1), q(u, o0, z1)], [d[0] * k, d[1] * k, 0])
          poly(p, [q(u0, o0, z1), q(u1, o0, z1), q(u1, o1, z1), q(u0, o1, z1)], UP)
        }
        slab(white, -1.9, -1.2, -3.4, 0.35, 25.8, 29.6); slab(white, 1.2, 1.9, -3.4, 0.35, 25.8, 29.6)
        slab(white, -1.2, 1.2, -3.4, 0.35, 28.9, 29.6)
        slab(seats, -1.2, 1.2, 0, 0.1, 25.85, 28.9)
      }
      for (let j = 1; j + 1 < f.length; j += 3) {
        // The lower bowl's mouths onto its cross aisle.
        const at0 = (u: number, v: number): V3 => mix3(mix3(at(f[j], 1.8), at(f[j + 1], 1.8), u), mix3(at(m[j], zM(m[j])), at(m[j + 1], zM(m[j + 1])), u), v)
        const v0 = 0.385, v1 = 0.64, u0 = 0.42, u1 = 0.66
        const L0 = at0(u0, v0), L1 = at0(u1, v0), H0 = at0(u0, v1), H1 = at0(u1, v1), zt = H0[2] + 1.5
        const up = (p: V3, z: number): V3 => [p[0], p[1], z], n: V3 = inward(L0)
        // A dark mouth and slot between two pale walls that rise with the rows.
        const d = unit(sub(L1, L0)), T = 0.45, step = (p: V3, k: number): V3 => [p[0] + d[0] * k, p[1] + d[1] * k, p[2]]
        const l0 = step(L0, T), l1 = step(L1, -T), h0 = step(H0, T), h1 = step(H1, -T), zf = zt - 0.5
        poly(seats, [up(l0, L0[2] - 0.2), up(l1, L1[2] - 0.2), up(l1, zf), up(l0, zf)], n)
        poly(seats, [up(l0, zf), up(l1, zf), up(h1, zf), up(h0, zf)], UP)
        poly(seats, [up(h0, H0[2] - 0.2), up(h1, H1[2] - 0.2), up(h1, zf), up(h0, zf)], neg(n))
        for (const [A, C, a, c, k] of [[L0, H0, l0, h0, -1], [L1, H1, l1, h1, 1]] as [V3, V3, V3, V3, number][]) {
          const o: V3 = [d[0] * k, d[1] * k, 0], i: V3 = [-o[0], -o[1], 0]
          poly(white, [up(A, A[2] - 0.2), up(A, zt), up(C, zt), up(C, C[2] - 0.2)], o)
          poly(white, [up(a, zf), up(a, zt), up(c, zt), up(c, zf)], i)
          poly(white, [up(A, zt), up(a, zt), up(c, zt), up(C, zt)], UP)
          poly(white, [up(A, A[2] - 0.2), up(a, A[2] - 0.2), up(a, zt), up(A, zt)], n)
          poly(white, [up(C, C[2] - 0.2), up(c, C[2] - 0.2), up(c, zt), up(C, zt)], neg(n))
        }
      }
    }

    // The rim: concrete fascia, the smoked wind screen up to the roof.
    strip(white, lift(r, (p) => zRim(p) - 2.4), lift(r, (p) => zRim(p) + 0.5), outward)
    const scr = between(r, w, 0.012)
    strip(white, lift(r, (p) => zRim(p) + 0.5), lift(scr, (p) => zRim(p) + 0.5), UP)
    strip(white, lift(scr, (p) => zRim(p) - 0.6), lift(scr, (p) => zRim(p) + 0.5), inward)
    for (let j = 0; j + 1 < scr.length; j++) {
      const P = [scr[j], scr[j + 1]]
      if (Math.min(Math.abs(P[0][0]), Math.abs(P[1][0])) < RI) continue
      const top = (p: XY) => zRoof(Math.abs(p[0]), p[1]) - 0.85
      strip(seats, lift(P, (p) => zRim(p) + 0.5), lift(P, top), outward)
      strip(seats, lift(P, (p) => zRim(p) + 0.5), lift(P, top), inward)
      if (detail) for (const t of [0, 0.33, 0.67]) {
        const q = mix2(P[0], P[1], t), o = unit(outward(at(q, 0)))
        bar(white, [q[0] + o[0] * 0.05, q[1] + o[1] * 0.05, mix(zRim(P[0]), zRim(P[1]), t) + 0.4], [q[0] + o[0] * 0.05, q[1] + o[1] * 0.05, mix(top(P[0]), top(P[1]), t)], 0.13)
      }
    }
    // The raked underside, and the concourse wall it lands on.
    strip(seats, lift(r, (p) => zRim(p) - 2.4), lift(b, zBack), (q) => { const o = outward(q); return [o[0], o[1], -60] })
    strip(seats, lift(b, ZT - 0.5), lift(b, zBack), outward)

    // The deck's two ends, closed on their section.
    for (const [i, n] of [[0, [-s, 0, 0]], [m.length - 1, [-s * 0.9, 0.3, 0]]] as [number, V3][]) {
      const k = mix2(m[i], w[i], 0.55), zk = 23.5 + (2.3 * 0.55) / 0.7, dz = (t: number) => mix(27.6, zRim(r[i]), t)
      const tb = Math.hypot(b[i][0] - w[i][0], b[i][1] - w[i][1]) / Math.hypot(r[i][0] - w[i][0], r[i][1] - w[i][1])
      poly(white, i ? [at(m[i], 17), at(m[i], 23.5), at(k, zk), at(k, 17)] : [at(m[i], 23.5), at(k, zk), at(k, 23.5)], n)
      poly(white, [at(k, 17), at(k, zk), at(front[i], 25.8), at(w[i], 25.8), at(w[i], 17)], n)
      if (i) poly(white, [at(m[i], zM(m[i])), at(k, zM(m[i])), at(k, 17), at(m[i], 17)], [-n[0], -n[1], 0])
      poly(white, [at(w[i], 17), at(w[i], 27.6), at(b[i], dz(tb)), at(b[i], 17)], n)
      poly(white, [at(b[i], zBack(b[i])), at(b[i], dz(tb)), at(scr[i], dz(0.988)), at(scr[i], zRim(r[i]) + 0.5), at(r[i], zRim(r[i]) + 0.5), at(r[i], zRim(r[i]) - 2.4)], n)
    }

    // -------------------------------------------------- the steel outside ---
    // Raking struts from the terrace out to the rim, in pairs.
    const nStrut = detail ? 26 : 13
    const rs = resample(r, nStrut), bs = resample(b, nStrut)
    for (let j = 1; j < nStrut; j++) {
      if (Math.abs(rs[j][0]) < 50) continue
      const foot = at(mix2(bs[j], rs[j], 0.3), ZT - 0.2), T = at(mix2(rs[j], bs[j], 0.03), zRim(rs[j]) - 2.6)
      bar(white, foot, T, detail ? 0.42 : 0.6, true)
      if (!detail) continue
      const mid = mix2(bs[j], rs[j], 0.45), zu = mix(zBack(bs[j]), zRim(rs[j]) - 2.4, 0.45)
      bar(white, foot, at(mid, zu + 0.1), 0.3, true)
      if (j + 1 < nStrut) bar(white, foot, at(mix2(rs[j + 1], bs[j + 1], 0.06), zRim(rs[j + 1]) - 3), 0.24, true)
    }

    // ---------------------------------------------------- the outer wall ---
    const O = s < 0 ? WEST : EAST
    const outline = O.map(([p]) => [s * p[0], p[1]] as XY)
    // The terrace between the wall and the concourse.
    const ot = resampleKeep(outline), bt = [...b].reverse()
    zip(white, ot.map((p) => at(p, ZT)), bt.map((p) => at(p, ZT)))
    for (let e = 0; e + 1 < O.length; e++) {
      const kind = O[e][1], cnt = O[e][2]
      for (let c = 0; c < cnt; c++) facade(kind, mix2(outline[e], outline[e + 1], c / cnt), mix2(outline[e], outline[e + 1], (c + 1) / cnt))
    }
    if (detail) {
      // The sign on the north wall, over its bays.
      const L = [0]
      const run = outline.slice(1, 7)
      for (let i = 1; i < run.length; i++) L.push(L[i - 1] + Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]))
      const cap = 2.6, tot = (LUMEN.width + 0.9 + FIELD.width) * cap, u0 = (L[5] - tot) / 2
      const place = (off: number) => (u: number, v: number, o: number): V3 => {
        const d = off + u * cap + u0, dist = s < 0 ? d : L[5] - d
        let i = 1
        while (i < 5 && L[i] < dist) i++
        const t = (dist - L[i - 1]) / (L[i] - L[i - 1]), p = mix2(run[i - 1], run[i], t), n = unit([-(run[i][1] - run[i - 1][1]), run[i][0] - run[i - 1][0], 0])
        const k = n[1] > 0 ? 1 : -1
        return [p[0] + n[0] * k * (o - 0.06), p[1] + n[1] * k * (o - 0.06), 22.7 + v * cap]
      }
      strokes(white, LUMEN.pen.paths, { width: 0.17, depth: 0.42, place: place(0) })
      strokes(roof, FIELD.pen.paths, { width: 0.17, depth: 0.42, place: place((LUMEN.width + 0.9) * cap) })
    }
  }

  // The south gap: the lower bowl and the club front run through it, with a
  // low terrace, the plant block and its screen tower above.
  {
    const n = detail ? 4 : 2
    const line = (r: Ring): XY[] => Array.from({ length: n + 1 }, (_, i) => { const x = mix(-GAP, GAP, i / n); return [x, -yOn(r, x)] as XY })
    const f = line(F), m = line(M), w = line(W)
    strip(seats, lift(f, 0), lift(f, 1.8), inward)
    tier(lift(f, 1.8), lift(m, 12.5), 10)
    suites(m, w)
    const far = m.map(([x]) => [x, -114] as XY)
    strip(white, lift(m, 23.5), lift(m, 24.6), inward)
    strip(white, lift(m, 24.6), lift(far, 24.6), UP)
    for (const s of [1, -1]) { const y = -yOn(M, GAP); poly(white, [[s * GAP, y, 23.5], [s * GAP, -114, 23.5], [s * GAP, -114, 24.6], [s * GAP, y, 24.6]], [s, 0, 0]) }
    box(white, -47, 47, -127, -113, 0, 30.6)
    box(white, -8.5, 8.5, -113, -105.5, 24, 41.5)
    box(seats, -6, 2.5, -105.5, -102, 24, 49)
    if (detail) {
      for (const x of [-13, 12]) box(seats, x - 2.5, x + 2.5, -111, -106, 24.4, 27)
      box(white, -6.4, 2.9, -102.1, -101.6, 33, 34, true); box(white, -6.4, 2.9, -102.1, -101.6, 48, 49.2, true)
      for (const x of [-30, -15, 0, 15, 30]) box(seats, x - 5, x + 5, -127.3, -126.5, 6, 24, true)
    }
    // The terrace's last corner, between the deck's back wall and the block.
    for (const s of [1, -1]) {
      const y0 = -yOn(B, GAP), y1 = -113.1, x1 = mix(GAP, 47, (y1 - y0) / (-125 - y0))
      poly(white, [[s * GAP, y0, ZT], [s * GAP, y1, ZT], [s * x1, y1, ZT]], UP)
      poly(white, [[s * GAP, y0, 24], [s * GAP, y1, 24], [s * GAP, y1, ZT], [s * GAP, y0, ZT]], [-s, 0, 0])
    }
    // The two boards on the south rim.
    for (const s of [1, -1]) {
      const a: V3 = [s * 35, -121.9, 0], b: V3 = [s * 51, -115.2, 0]
      slabBetween(seats, a, b, 0.7, 41, 49.2)
      if (detail) { slabBetween(white, [s * 34.6, -121.3, 0], [s * 50.6, -114.6, 0], 0.25, 48.5, 49.4); slabBetween(white, [s * 34.6, -121.3, 0], [s * 50.6, -114.6, 0], 0.25, 43.6, 44.3) }
    }
  }
  /** An upright slab between two points, half thickness h. */
  function slabBetween(p: Part, a: V3, b: V3, h: number, z0: number, z1: number) {
    const d = unit(sub(b, a)), n: V3 = [-d[1] * h, d[0] * h, 0]
    const c: XY[] = [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]]
    const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    for (let i = 0; i < 4; i++) { const u = c[i], v = c[(i + 1) % 4]; poly(p, [at(u, z0), at(v, z0), at(v, z1), at(u, z1)], [(u[0] + v[0]) / 2 - m[0], (u[1] + v[1]) / 2 - m[1], 0]) }
    poly(p, c.map((q) => at(q, z1)), UP); poly(p, c.map((q) => at(q, z0)), DOWN)
  }

  // ------------------------------------------------------ the open north ---
  {
    // The low stand: its wings climb to meet the bowl, the middle stays down.
    const FN = (x: number): XY => [x, yOn(F, x)]
    for (const s of [1, -1]) {
      const n = detail ? 2 : 1
      const f = resample([FN(34), FN(27.5)], n), k = resample([[48, yOn(M, 48)], [28, 80]], n)
      const F3 = flip(f, s).map((p) => at(p, 1.8)), K3 = flip(k, s).map((p, i) => at(p, mix(14, 8.6, i / n)))
      strip(seats, F3.map(([x, y]) => [x, y, 0]), F3, [0, -1, 0])
      tier(F3, K3, 10, white)
      strip(white, K3.map(([x, y]) => [x, y, 7]), K3, UP.map((_, i) => i === 1 ? 1 : 0) as V3)
      // The wing's inner end, over the middle stand.
      for (const k of [1, -1]) poly(white, [[s * 27.5, yOn(F, 27.5), 0], [s * 27.5, yOn(F, 27.5), 2.6], [s * 28, 80, 9.4], [s * 28, 80, 0]], [s * k, 0, 0])
      // The bowl's edge down to the plaza: the open stair tower's floors.
      const ed: XY[] = [[s * 48, yOn(M, 48)], [s * 48, 106], [s * 43, 106], [s * 43, 123.5]]
      for (let i = 0; i < 3; i++) {
        const a = ed[i], b = ed[i + 1]
        if (i !== 1) box(seats, Math.min(a[0], a[0] + s * 0.4), Math.max(a[0], a[0] + s * 0.4), a[1] - (i ? -0.05 : 0.1), b[1] - 0.05, 0, ZT - 0.4)
        if (detail && i !== 1) for (const z of [10.8, 14.6, 18.4, 22.2]) {
          const y0 = a[1] + 0.6, y1 = b[1] - 0.6
          box(white, Math.min(a[0], a[0] - s * 1.1), Math.max(a[0], a[0] - s * 1.1), y0, y1, z, z + 1.1, true)
        }
      }
      // The corner block and the landing behind it.
      box(pink, Math.min(s * 43.3, s * 57.5), Math.max(s * 43.3, s * 57.5), 106, 123.5, 0, 26.6)
      box(white, Math.min(s * 48.3, s * 57.3), Math.max(s * 48.3, s * 57.3), 84.2, 106.1, 20, 25.9)
      if (detail) {
        // The dark banner frame on its north face, and the open landings.
        const x0 = Math.min(s * 45.5, s * 52), x1 = Math.max(s * 45.5, s * 52)
        box(seats, x0, x1, 123.5, 123.8, 6, 22, true)
      }
      // The side board on its frame, turned to the field.
      const a: V3 = [s * 54, 99.6, 0], b: V3 = [s * 40, 104.8, 0]
      slabBetween(seats, a, b, 0.5, 30.2, 38.8)
      if (detail) {
        const d = unit(sub(b, a)), nn: V3 = [-d[1], d[0], 0], q = nn[1] > 0 ? 1 : -1
        const P = (t: number, o: number, z: number): V3 => [mix(a[0], b[0], t) + nn[0] * q * o, mix(a[1], b[1], t) + nn[1] * q * o, z]
        for (const z of [30.4, 38.6]) { bar(white, P(0, 2.6, z), P(1, 2.6, z), 0.18, true); for (const t of [0, 0.33, 0.66, 1]) bar(white, P(t, 0.4, z), P(t, 2.6, z), 0.16, true) }
        for (let i = 0; i < 4; i++) { bar(white, P(i / 3, 2.6, 30.4), P(i / 3, 2.6, 38.6), 0.16); if (i < 3) bar(white, P(i / 3, 2.6, 30.4), P((i + 1) / 3, 2.6, 38.6), 0.14) }
        for (const t of [0.05, 0.4]) bar(white, P(t, 1.4, 25.6), P(t, 1.4, 30.4), 0.35, true)
      } else bar(white, [s * 51.5, 102, 25.6], [s * 51.5, 102, 30.3], 0.8, true)
    }
    const XW = 27.5 + (0.5 * (74.5 - yOn(F, 27.5))) / (80 - yOn(F, 27.5))
    const nc = detail ? 6 : 2
    const f: XY[] = Array.from({ length: nc + 1 }, (_, i) => FN(mix(-27.5, 27.5, i / nc)))
    const k: XY[] = f.map(([x]) => [(x * XW) / 27.5, 74.5])
    strip(seats, lift(f, 0), lift(f, 1.8), [0, -1, 0])
    tier(lift(f, 1.8), lift(k, 5.6), 5, white)
    // The plaza behind, and the grand stair down to the north.
    const yk = yOn(M, 48)
    poly(white, [[-XW, 74.5, 7.9], [XW, 74.5, 7.9], [28, 80, 7.9], [-28, 80, 7.9]], UP)
    poly(white, [[-28, 80, 7.9], [28, 80, 7.9], [48, yk, 7.9], [48, 107, 7.9], [-48, 107, 7.9], [-48, yk, 7.9]], UP)
    for (const s of [1, -1]) poly(white, [[s * 37.5, 107, 0], [s * 43.4, 107, 0], [s * 43.4, 107, 7.9], [s * 37.5, 107, 7.9]], [0, 1, 0])
    for (const s of [1, -1]) poly(white, [[s * XW, 74.5, 5], [s * 28, 80, 5], [s * 28, 80, 7.9], [s * XW, 74.5, 7.9]], [s, 0, 0])
    poly(seats, [[-XW, 74.5, 5], [XW, 74.5, 5], [XW, 74.5, 7.9], [-XW, 74.5, 7.9]], [0, -1, 0])
    const nst = detail ? 12 : 5
    for (let i = 0; i < nst; i++) {
      const y0 = mix(107, 128.5, i / nst), y1 = mix(107, 128.5, (i + 1) / nst), z = mix(7.9, 1.5, (i + 1) / nst), zp = mix(7.9, 1.5, i / nst)
      const wx = mix(37.5, 31.5, i / nst), wy = mix(37.5, 31.5, (i + 1) / nst)
      poly(white, [[-wx, y0, z], [wx, y0, z], [wx, y0, zp], [-wx, y0, zp]], [0, 1, 0])
      poly(white, [[-wx, y0, z], [wx, y0, z], [wy, y1, z], [-wy, y1, z]], UP)
      for (const s of [1, -1]) poly(white, [[s * wx, y0, 0], [s * wy, y1, 0], [s * wy, y1, z], [s * wx, y0, z]], [s, 0.3, 0])
    }
    poly(white, [[-31.5, 128.5, 0], [31.5, 128.5, 0], [31.5, 128.5, 1.5], [-31.5, 128.5, 1.5]], [0, 1, 0])

    // The Hawks Nest: a free wedge of benches leaning on the tower.
    const HF = 76, HB = 105.6, Z0 = 10, Z1 = 30.4, hw = (t: number) => mix(26, 9.6, t)
    tier([[-26, HF, Z0], [-0.7, HF, Z0], [26, HF, Z0]], [[-9.6, HB, Z1], [-0.2, HB, Z1], [9.6, HB, Z1]], 10, seats)
    poly(seats, [[-26, HF, 7], [26, HF, 7], [26, HF, Z0], [-26, HF, Z0]], [0, -1, 0])
    for (const s of [1, -1]) {
      poly(seats, [[s * 26, HF, 7.5], [s * 9.6, HB, 7.5], [s * 9.6, HB, Z1], [s * 26, HF, Z0]], [s, 0.5, 0])
      const rail = (t: number, z: number): V3 => [s * (hw(t) + 0.25), mix(HF, HB, t), mix(Z0, Z1, t) + z]
      bar(white, rail(0, 0.9), rail(1, 0.9), detail ? 0.28 : 0.6, true)
      if (detail) {
        for (let i = 0; i <= 7; i++) { const p = rail(i / 7, 0.8); bar(white, [p[0], p[1], 7.7], p, 0.17, i === 0) }
        for (const z of [13.5, 19, 24.5]) { const t = (z - Z0) / (Z1 - Z0); bar(white, [rail(t, 0)[0], rail(t, 0)[1], z], [rail(1, 0)[0], rail(1, 0)[1], z], 0.15, true) }
      }
    }
    poly(seats, [[-9.6, HB, 7.5], [9.6, HB, 7.5], [9.6, HB, Z1], [-9.6, HB, Z1]], [0, 1, 0])

    // The tower: a flat face to the north between two angled wings.
    const ZB = 7.5, ZH = 65.2
    const plan: XY[] = [[-8.6, 106.6], [8.6, 106.6], [8.6, 108.6], [5.6, 113.4], [-5.6, 113.4], [-8.6, 108.6]]
    if (!detail) {
      for (let i = 0; i < 6; i++) { const a = plan[i], b = plan[(i + 1) % 6]; seats.quad(at(a, ZB), at(b, ZB), at(b, ZH), at(a, ZH)) }
      poly(seats, plan.map((p) => at(p, ZH)), UP); poly(seats, plan.map((p) => at(p, ZB)), DOWN)
      poly(roof, [[-7.2, 106.5, 33], [7.2, 106.5, 33], [7.2, 106.5, 64], [-7.2, 106.5, 64]], [0, -1, 0])
    } else {
      // Wings as solid mesh panels standing 1.2 m proud of the middle bay.
      for (const s of [1, -1]) {
        const q: XY[] = [[s * 8.6, 106.6], [s * 8.6, 108.8], [s * 5.9, 113.9], [s * 4.9, 113.9], [s * 4.9, 106.6]]
        const c: XY = [s * 6.7, 109.4]
        const zt = (p: XY) => p[1] > 113 ? 66.6 : p[1] > 107 ? 65.4 : 65
        for (let i = 0; i < 5; i++) { const a = q[i], b = q[(i + 1) % 5]; poly(seats, [at(a, ZB), at(b, ZB), at(b, zt(b)), at(a, zt(a))], [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0]) }
        poly(seats, q.map((p) => at(p, zt(p))), UP); poly(seats, q.map((p) => at(p, ZB)), DOWN)
        // The mesh's frame lines, on the slanted face.
        for (let z = 11; z < 65; z += 5.4) bar(white, [s * 8.68, 108.8, z], [s * 5.95, 113.95, z], 0.1)
        for (const p of [q[1], q[2]]) bar(white, at([p[0] + s * 0.05, p[1] + 0.03], ZB - 0.1), at([p[0] + s * 0.05, p[1] + 0.03], zt(p)), 0.17, true)
      }
      const y = 112.6
      box(seats, -4.9, 4.9, 106.6, y, 12, 64.8, true)
      for (const x of [-4.4, 4.4]) for (const yy of [107.4, 112.2]) box(white, x - 0.45, x + 0.45, yy - 0.45, yy + 0.45, 6, 12)
      for (const z of [20.9, 31.7, 42, 53, 60.2]) bar(white, [-4.9, y + 0.15, z], [4.9, y + 0.15, z], 0.22)
      for (const s of [1, -1]) bar(white, [s * 4.6, y + 0.15, 53], [0, y + 0.15, 60.2], 0.16)
      bar(white, [0, y + 0.15, 53], [0, y + 0.15, 61], 0.16)
      // The head: the name, north and south.
      box(roof, -4.9, 4.9, y, 113.7, 61, 65.2, true)
      const cn = 1.45, wn = LUMEN.width * cn, cf = 0.95, wf = FIELD.width * cf
      strokes(white, LUMEN.pen.paths, { width: 0.17, depth: 0.32, place: (u, v, o) => [wn / 2 - u * cn, 113.66 + o, 63.2 + v * cn] })
      strokes(white, FIELD.pen.paths, { width: 0.17, depth: 0.28, place: (u, v, o) => [wf / 2 - u * cf, 113.66 + o, 61.6 + v * cf] })
      // The south face: the screen in its frame.
      box(roof, -7, 7, 106.1, 106.7, 33, 65.6, true)
      for (const [z0, z1] of [[32.6, 33.4], [40, 40.5], [55, 55.5], [59.6, 60.1], [65.4, 66]]) box(white, -7.4, 7.4, 105.85, 106.65, z0, z1, true)
      for (const x of [-7.3, 7.3]) box(white, x - 0.25, x + 0.25, 105.85, 106.65, 33.4, 65.4, true)
      box(seats, -6.6, 6.6, 105.95, 106.2, 41, 54.5, true)
      const c2 = 2, w2 = LUMEN.width * c2, c3 = 1.3, w3 = FIELD.width * c3
      strokes(white, LUMEN.pen.paths, { width: 0.16, depth: 0.28, place: (u, v, o) => [u * c2 - w2 / 2, 106.14 - o, 62.7 + v * c2] })
      strokes(white, FIELD.pen.paths, { width: 0.16, depth: 0.28, place: (u, v, o) => [u * c3 - w3 / 2, 106.14 - o, 60.8 + v * c3] })
      bar(white, [0, 110, 64.8], [0, 110, 76], 0.16, true)
    }
    // The four discs, from the top: white, yellow with teeth, green, pale.
    const DR = 4.1, yb = detail ? 112.5 : 113.3, yf = detail ? 114.3 : 113.9
    const disc = (p: Part, z: number, teeth = 0) => {
      const n = teeth ? teeth * 2 : detail ? 28 : 14
      const rim = Array.from({ length: n }, (_, i): XY => { const t = (i / n) * 2 * Math.PI, r = teeth && i % 2 ? DR - 0.5 : DR; return [r * Math.cos(t), z + r * Math.sin(t)] })
      for (let i = 0; i < n; i++) {
        const a = rim[i], b = rim[(i + 1) % n]
        p.tri([0, yf, z], [b[0], yf, b[1]], [a[0], yf, a[1]], undefined, undefined, undefined, [[0, 1, 0], [0, 1, 0], [0, 1, 0]])
        const o: V3 = [(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2 - z]
        poly(p, [[a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], yf, b[1]], [a[0], yf, a[1]]], o)
        if (detail) p.tri([0, yb + 0.6, z], [b[0], yb + 0.6, b[1]], [a[0], yb + 0.6, a[1]], undefined, undefined, undefined, [[0, -1, 0], [0, -1, 0], [0, -1, 0]])
      }
    }
    const Z = [47.4, 37, 26.4, 15.6]
    disc(white, Z[0]); disc(yellow, Z[1], detail ? 26 : 0); disc(green, Z[2]); disc(white, Z[3])
    if (detail) {
      const chip = (p: Part, u: number, z: number, a: number, b: number) => box(p, -u - a, -u + a, yf - 0.05, yf + 0.12, z - b, z + b, true)
      // Dark flecks, the hub cross, the punched rows and the skyline.
      for (const [u, v, a, b] of [[0.2, 3, 0.25, 0.5], [-1.6, 2, 0.3, 0.6], [-2.8, 0.3, 0.35, 0.5], [-1.4, -0.4, 0.3, 0.3], [0, 0.3, 0.28, 0.7], [1.5, 1.4, 0.35, 0.3], [2.8, 0.6, 0.28, 0.6], [1.6, -0.9, 0.3, 0.5], [0.1, -2, 0.4, 0.35], [-1.9, -2, 0.3, 0.45], [2, -2.4, 0.3, 0.3], [-0.4, -3.3, 0.3, 0.3]]) chip(seats, u, Z[0] + v, a, b)
      chip(seats, 0, Z[1], 0.8, 0.22); chip(seats, 0, Z[1] + 0.51, 0.22, 0.29); chip(seats, 0, Z[1] - 0.51, 0.22, 0.29)
      for (const [v, n] of [[-2.8, 3], [-1.7, 5], [-0.6, 5]]) for (let i = 0; i < n; i++) chip(seats, (i - (n - 1) / 2) * 1.2, Z[2] + v, 0.18, 0.3)
      for (const [u, h] of [[-2.9, 1], [-2, 2.1], [-1.1, 1.4], [-0.1, 2.9], [0.9, 1.7], [1.8, 2.4], [2.7, 1.2]]) chip(seats, u, Z[3] + h / 2 - 0.6, 0.3, h / 2)
    }
  }

  // ------------------------------------------------------------ the roofs ---
  for (const s of [1, -1]) {
    const NV = detail ? 24 : 16
    const ys = Array.from({ length: NV + 1 }, (_, j) => mix(-TIP, TIP, j / NV))
    const edge = (y: number): V3 => { const x = Math.max(RI + 0.3, xOn(E, y)); return [s * x, y, zRoof(x, y)] }
    const lip = (y: number): V3 => [s * RI, y, zRoof(RI, y)]
    const nrm = (p: V3): V3 => {
      const a = Math.abs(p[0]), e = 0.5
      return unit([s * slopeAt(Math.min(118, Math.abs(p[1]))), -(zRoof(a, p[1] + e) - zRoof(a, p[1] - e)) / (2 * e), 1])
    }
    const dn = (p: V3, z: number): V3 => [p[0], p[1], p[2] - z]
    for (let j = 0; j < NV; j++) {
      const P = [lip(ys[j]), lip(ys[j + 1]), edge(ys[j + 1]), edge(ys[j])], N = P.map(nrm)
      const T = P.map((p) => [p[0], p[1], p[2]] as V3)
      roof.tri(T[0], T[1], T[2], undefined, undefined, undefined, [N[0], N[1], N[2]])
      roof.tri(T[0], T[2], T[3], undefined, undefined, undefined, [N[0], N[2], N[3]])
      poly(seats, P.map((p) => dn(p, 1)), DOWN)
      // The white lines of the edge and the lip, with a small upstand.
      for (const [a, b, o, w] of [[P[3], P[2], s, 0.7], [P[0], P[1], -s, 0.9]] as [V3, V3, number, number][]) {
        const out = (p: V3, z: number, d: number): V3 => [p[0] + o * d, p[1], p[2] + z]
        poly(white, [out(a, 0.35, 0.05), out(b, 0.35, 0.05), out(b, -1.05, 0.05), out(a, -1.05, 0.05)], [o, 0, 0])
        poly(white, [out(a, 0.35, 0.05), out(b, 0.35, 0.05), out(b, 0.35, -w), out(a, 0.35, -w)], UP)
        poly(white, [out(a, 0.35, -w), out(b, 0.35, -w), out(b, -0.45, -w), out(a, -0.45, -w)], [-o, 0, 0])
        poly(white, [out(a, -1.05, 0.05), out(b, -1.05, 0.05), out(b, -1.05, -w), out(a, -1.05, -w)], DOWN)
        poly(white, [out(a, -1.05, -w), out(b, -1.05, -w), out(b, -0.9, -w), out(a, -0.9, -w)], [-o, 0, 0])
      }
    }
    for (const y of [-TIP, TIP]) { const a = lip(y), b = edge(y); poly(white, [[a[0] - s * 0.05, y, a[2] + 0.35], [b[0] + s * 0.05, y, b[2] + 0.35], dn(b, 1.05), dn(a, 1.05)], [0, y, 0])
      const q = y * 0.997; poly(white, [[a[0] - s * 0.05, q, a[2] + 0.35], [b[0] + s * 0.05, q, b[2] + 0.35], dn([b[0], q, b[2]], 1.05), dn([a[0], q, a[2]], 1.05)], [0, -y, 0])
      poly(white, [dn(a, 1.05), dn(b, 1.05), dn([b[0], q, b[2]], 1.05), dn([a[0], q, a[2]], 1.05)], DOWN)
      poly(white, [[a[0] - s * 0.05, y, a[2] + 0.35], [b[0] + s * 0.05, y, b[2] + 0.35], [b[0] + s * 0.05, q, b[2] + 0.35], [a[0] - s * 0.05, q, a[2] + 0.35]], UP)
      // The lips are level across, the roof is not: close their profiles.
      for (const [e, o, w] of [[b, s, 0.7], [a, -s, 0.9]] as [V3, number, number][]) for (const k of [1, -1]) poly(white, ([[0.05, 0.35], [-w, 0.35], [-w, -1.05], [0.05, -1.05]] as XY[]).map(([d, z]): V3 => [e[0] + o * d, y, e[2] + z]), [0, y * k, 0]) }

    if (detail) {
      // The inner edge's truss: a lower chord behind the lip, diagonals between.
      const low = (y: number): V3 => [s * 56.2, y, zRoof(56.2, y) - 1.4 - 5.6 * (1 - (y / 108) ** 2)]
      const NT = 32, yy = (i: number) => mix(-104, 104, i / NT)
      for (let i = 0; i < NT; i += 2) bar(white, low(yy(i)), low(yy(i + 2)), 0.3, i === 0 || i === NT - 2)
      for (let i = 0; i < NT; i++) {
        const a: V3 = [s * 53.5, yy(i), zRoof(53.5, yy(i)) - 1], b: V3 = [s * 53.5, yy(i + 1), zRoof(53.5, yy(i + 1)) - 1]
        if (i % 2) bar(white, a, low(yy(i + 1)), 0.2); else bar(white, low(yy(i)), b, 0.2)
      }
      // Ribs under the roof and the floodlights hung from them.
      for (let i = 0; i < 9; i++) {
        const y = mix(-88, 88, i / 8), xo = xOn(R, y) - 1.5
        bar(white, [s * 56.2, y, low(y)[2]], [s * xo, y, zRoof(xo, y) - 1.4], 0.22)
        if (i < 8) for (const o of [5.5, 16.5]) {
          const yl = y + o, zl = zRoof(66, yl) - 6
          box(white, Math.min(s * 65.6, s * 66.6), Math.max(s * 65.6, s * 66.6), yl - 3.4, yl + 3.4, zl, zl + 1.4, true)
          g.lamp.lens([s * 65.6, yl - 3.1, zl + 0.7], [s * 65.6, yl + 3.1, zl + 0.7], 1, [-s, 0, 0])
          for (const d of [-2.6, 2.6]) bar(white, [s * 66.1, yl + d, zl + 1.3], [s * 66.1, yl + d, zRoof(66, yl + d) - 0.9], 0.12)
        }
      }
      // The name on the roof, read from outside: LUMEN over FIELD.
      const cl = 13.4, ul = 82 / LUMEN.width, cf = 7, uf = 38 / FIELD.width
      const put = (x0: number, cap: number, su: number, wid: number) => (u: number, v: number, o: number): V3 => {
        const x = x0 - v * cap, y = -s * -(u - wid / 2) * su
        return [s * x, y, zRoof(x, y) + o - 0.06]
      }
      const thick = (paths: XY[][], k: number, p: Part, pl: (u: number, v: number, o: number) => V3) => strokes(p, paths.map((q) => refine(q, 1)), { width: k, depth: 0.34, place: pl })
      thick(LUMEN.pen.paths, 0.13, white, put(95.4, cl, ul, LUMEN.width))
      thick(FIELD.pen.paths, 0.17, white, put(106.4, cf, uf, FIELD.width))
    }

    // ----------------------------------------------- the arch, the pylons ---
    const RA = 222.3, zc = 80.3 - RA, AX = 59
    const topZ = (y: number) => zc + Math.sqrt(RA * RA - y * y)
    const NA = detail ? 34 : 20
    const ya = [...Array.from({ length: NA + 1 }, (_, i) => mix(-108, 108, i / NA))]
    ya.unshift(-120.5); ya.push(120.5)
    const botZ = (y: number) => Math.abs(y) > 109 ? topZ(y) - 0.5 : topZ(y) - 2.4 - 5.4 * Math.max(0, (Math.abs(y) - 60) / 48) ** 2
    const ringAt = (y: number): V3[] => [[s * AX - 1.5, y, botZ(y)], [s * AX + 1.5, y, botZ(y)], [s * AX + 1.5, y, topZ(y)], [s * AX - 1.5, y, topZ(y)]]
    for (let i = 0; i + 1 < ya.length; i++) {
      const a = ringAt(ya[i]), b = ringAt(ya[i + 1]), dirs: V3[] = [DOWN, [1, 0, 0], UP, [-1, 0, 0]]
      for (let k = 0; k < 4; k++) poly(white, [a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]], dirs[k])
    }
    for (const y of [-120.5, 120.5]) poly(white, ringAt(y), [0, y, 0])
    // Struts in pairs from the arch: one out onto the roof, one to its lip.
    for (let i = 0; i < 16; i++) {
      const y = -97.5 + 13 * i, t: V3 = [s * AX, y, botZ(y) + 0.4]
      if (Math.abs(y) > 90 && !detail) continue
      bar(white, [s * (AX + 0.8), y, t[2]], [s * 68, y, zRoof(68, y) - 0.2], detail ? 0.42 : 0.55)
      bar(white, [s * (AX - 0.8), y, t[2]], [s * 53.7, y, zRoof(53.7, y) - 0.2], detail ? 0.36 : 0.55)
      if (detail) box(white, s * 68 - 0.8, s * 68 + 0.8, y - 0.8, y + 0.8, zRoof(68.8, y) - 0.4, zRoof(67.2, y) + 0.25)
    }
    // The pink pylons under the arch's feet, tapering as they rise.
    for (const e of [1, -1]) {
      const x0 = s * 52.6, x1 = s * 57.4, q = (y: number, z: number, x: number): V3 => [x, e * y, z]
      const zP = 47.4, yB = e > 0 ? 117.6 : 119.6, yT = e > 0 ? 113.4 : 117
      poly(pink, [q(104.8, 25.4, x0), q(yB, 25.4, x0), q(yT, zP, x0), q(108, zP, x0)], [-s, 0, 0])
      poly(pink, [q(104.8, 25.4, x1), q(yB, 25.4, x1), q(yT, zP, x1), q(108, zP, x1)], [s, 0, 0])
      poly(pink, [q(yB, 25.4, x0), q(yB, 25.4, x1), q(yT, zP, x1), q(yT, zP, x0)], [0, e, 0])
      poly(pink, [q(104.8, 25.4, x0), q(104.8, 25.4, x1), q(108, zP, x1), q(108, zP, x0)], [0, -e, 0])
      poly(pink, [q(108, zP, x0), q(108, zP, x1), q(yT, zP, x1), q(yT, zP, x0)], UP)
      if (e > 0) box(white, Math.min(s * 52, s * 58), Math.max(s * 52, s * 58), 113.6, 119.8, 25.5, 35, true)
    }
  }
  return g

  /** One stretch of the outer wall between two points. */
  function facade(kind: Kind, a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    let n: XY = [d[1], -d[0]]
    if (n[0] * (a[0] + b[0]) + n[1] * (a[1] + b[1]) * 0.8 < 0) n = [-n[0], -n[1]]
    const N3: V3 = [n[0], n[1], 0]
    const q = (u: number, o: number, z: number): V3 => [a[0] + d[0] * u + n[0] * o, a[1] + d[1] * u + n[1] * o, z]
    const rect = (p: Part, u0: number, u1: number, z0: number, z1: number, o = 0) => poly(p, [q(u0, o, z0), q(u1, o, z0), q(u1, o, z1), q(u0, o, z1)], N3)
    const wall = kind === 'plain' && Math.min(Math.abs(a[1]), 200) > 116 && a[1] < 0 ? white : pink
    const zPar = wall === white ? ZPAR - 0.06 : ZPAR
    // The parapet, seen from the terrace too.
    if (detail) {
      poly(wall, [q(0, 0, zPar), q(L, 0, zPar), q(L, -0.5, zPar), q(0, -0.5, zPar)], UP)
      poly(wall, [q(0, -0.5, ZT - 0.1), q(L, -0.5, ZT - 0.1), q(L, -0.5, zPar), q(0, -0.5, zPar)], [-n[0], -n[1], 0])
    }
    const top = detail ? zPar : ZT
    // Where pink meets the slightly lower white parapet, its end shows.
    if (detail && wall === pink) for (const [u, p, k] of [[0, a, -1], [L, b, 1]] as [number, XY, number][]) if (p[1] < -115) poly(wall, [q(u, 0, ZT - 0.1), q(u, -0.5, ZT - 0.1), q(u, -0.5, ZPAR), q(u, 0, ZPAR)], [d[0] * k, d[1] * k, 0])
    if (kind === 'plain') { rect(wall, 0, L, 0, top); return }
    // Openings: [left, right, sill, head] with what fills them.
    const m = kind === 'glass' ? 0.6 : kind === 'brick' ? 1.7 : kind === 'gate' ? 2.4 : 1.9
    const holes: [number, number, number, number, 'floors' | 'glazed' | 'dark'][] =
      kind === 'bays' ? [[m, L - m, 3.4, 21.4, 'floors']]
        : kind === 'brick' ? [[m, L - m, 1.2, 22.6, 'glazed']]
          : kind === 'gate' ? [[m, L - m, 0, 10.5, 'dark'], [m, L - m, 13, 21.6, 'glazed']]
            : [[m, L - m, 0, 9.6, 'dark'], [m, L - m, 11.2, 21.8, 'glazed']]
    if (!detail) {
      rect(wall, 0, L, 0, top)
      for (const [u0, u1, z0, z1] of holes) rect(seats, u0, u1, z0, z1, 0.06)
      return
    }
    const D = 1.3
    rect(wall, 0, m, 0, top); rect(wall, L - m, L, 0, top)
    let z = 0
    for (const [u0, u1, z0, z1, fill] of holes) {
      rect(wall, u0, u1, z, z0); z = z1
      rect(seats, u0, u1, z0, z1, -D)
      poly(wall, [q(u0, 0, z0), q(u0, -D, z0), q(u0, -D, z1), q(u0, 0, z1)], [d[0], d[1], 0])
      poly(wall, [q(u1, 0, z0), q(u1, -D, z0), q(u1, -D, z1), q(u1, 0, z1)], [-d[0], -d[1], 0])
      if (z0) poly(wall, [q(u0, 0, z0), q(u1, 0, z0), q(u1, -D, z0), q(u0, -D, z0)], UP)
      poly(wall, [q(u0, 0, z1), q(u1, 0, z1), q(u1, -D, z1), q(u0, -D, z1)], DOWN)
      const rail = (u0: number, u1: number, z0: number, z1: number, o: number) => {
        rect(white, u0, u1, z0, z1, o)
        poly(white, [q(u0, o, z1), q(u1, o, z1), q(u1, -D, z1), q(u0, -D, z1)], UP)
        poly(white, [q(u0, o, z0), q(u1, o, z0), q(u1, -D, z0), q(u0, -D, z0)], DOWN)
      }
      if (fill === 'floors') for (let i = 0; i < 5; i++) rail(u0, u1, z0 + 0.2 + i * 3.6, z0 + 1.3 + i * 3.6, -0.35)
      if (fill === 'glazed') {
        const k = kind === 'gate' ? 4 : kind === 'brick' ? 3 : 4, rows = z1 - z0 > 15 ? 3 : 1
        for (let i = 1; i <= rows; i++) { const zz = mix(z0, z1, i / (rows + 1)); rail(u0, u1, zz - 0.2, zz + 0.2, -0.8) }
        for (let i = 1; i < k; i++) {
          const u = mix(u0, u1, i / k)
          rect(white, u - 0.16, u + 0.16, z0, z1, -0.6)
          for (const o of [-1, 1]) poly(white, [q(u + o * 0.16, -0.6, z0), q(u + o * 0.16, -D, z0), q(u + o * 0.16, -D, z1), q(u + o * 0.16, -0.6, z1)], [d[0] * o, d[1] * o, 0])
        }
      }
    }
    rect(wall, m, L - m, z, top)
  }
}
/** Drop nothing, add nothing: the outline as drawn, for the terrace. */
function resampleKeep(P: XY[]) { return P }
/** Split long strokes so lettering follows a curved roof. */
function refine(P: XY[], step: number): XY[] {
  const out: XY[] = [P[0]]
  for (let i = 1; i < P.length; i++) { const n = Math.max(1, Math.ceil(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) / step)); for (let k = 1; k <= n; k++) out.push(mix2(P[i - 1], P[i], k / n)) }
  return out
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

// ---------------------------------------------------------------- output ---
if (import.meta.main) {
  for (const detail of [false, true]) {
    const g = build(detail)
    // The arches and the tower's discs are lit after dark.
    const lit = (p: V3) => p[2] > 47 && Math.abs(p[0]) > 50 ? 0.55 : p[1] > 113 && Math.abs(p[0]) < 6 && p[2] > 9 ? 0.6 : 0
    const parts = [
      { part: g.pink, material: finish('lumen-concrete', 0xc08069) },
      { part: g.white, material: { ...finish('lumen-white', 0xe9e8e2), floodlight: lit } },
      { part: g.roof, material: finish('lumen-roof', 0x5476a4) },
      { part: g.seats, material: finish('lumen-seats', 0x525d6b) },
      { part: g.yellow, material: { ...finish('lumen-yellow', 0xe6b84a), floodlight: lit } },
      { part: g.green, material: { ...finish('lumen-green', 0x7fb75a), floodlight: lit } },
      { part: g.lamp, material: FLOODLIGHT },
    ]
    const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    if (triangles > (detail ? 40000 : 6500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
    const file = `sea-lumen-field${detail ? '.detail' : ''}.glb`
    const glb = writeGlb('Lumen Field', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
      bearing: 0, elevation: 0, height: detail ? 80.3 : 80.3,
    })
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  }
}
