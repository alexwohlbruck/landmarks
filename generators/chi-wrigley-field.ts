/**
 * Wrigley Field, Chicago — procedural, CC0-1.0, no textures.
 * bun generators/chi-wrigley-field.ts
 *
 * Map frame: x east, y north, z up, metres, bearing 0. The ballpark sits on
 * the street grid, so the model is built in true north rather than along the
 * diamond. The anchor (-87.655543, 41.948193) is the area centroid of the
 * outer ring of the building multipolygon relation/17238872.
 *
 * Two models are written: the low one (models/chi-wrigley-field.glb) and the
 * detailed one (.detail.glb), both from build(detail) on the same sections.
 * The low was rebuilt in 2026 with it: before, its lower stand stood 4 m too
 * high under the roof's edge, the roof was flat at 26.4 m, all six light rigs
 * stood 10 to 20 m from their places and the right-field board was 2.5 m too tall.
 *
 * Measured
 * - OSM (plan): relation/17238872 (outer ring = outline, inner ring = field
 *   wall); way/1265638385 (back wall of the upper deck); way/1265638386 (roof);
 *   way/1265761900 and 1265761901 (centre-field block, scoreboard's D plan);
 *   way/1265781812 and 1265761902 (video boards); node/6421453599 (marquee).
 * - USGS 3DEP lidar IL_4County_Cook_2017, 1 m grid (heights; field = 0.6 m
 *   here): seat floors at the front row, 10 m before and under the roof's edge
 *   (table SEATS), both field corners, roof 27.6 / 29.5 / 28.0 m, outer
 *   terraces 16.9 to 18.5, ramp heads about 20.8, six rigs (ends in RIGS, top
 *   40.5 to 40.9), bleachers and decks, scoreboard top 27.2, mast 40.4, boards.
 *   It is older than the last phases of the 1060 Project (to 2019) and than
 *   the sportsbook building at Addison and Sheffield (frame seen June 2022),
 *   which stands outside the outline and is not drawn.
 * - USGS NAIP orthophoto (public domain, undated by the service): plan of the
 *   roof, the rigs, the bleachers and the batter's eye checked against it.
 * - Published: City of Chicago Landmark Designation Report (2004): scoreboard
 *   27 x 75 ft, outfield wall 11.5 ft (3.5 m). Wikipedia: left-field board
 *   3,990 sq ft, right-field 2,400 sq ft; marquee of 1934, red since 1960.
 *
 * Photos (Wikimedia Commons) and what they give
 * - June 2022, drone, Sea Cow (CC BY-SA 4.0) "Wrigley Field NE", "Wrigley
 *   Field S", "Wrigley Field in line with home plate", "Wrigley Field in line
 *   with sign": roofs, terraces with canopies, curved ramp heads, club blocks,
 *   rigs, back of the boards, corner deck with BLEACHERS gate, colours.
 * - Sept 2025, Keiteay (CC BY 4.0) "Wrigley Field after a game", "Wrigley Field
 *   scoreboard flags": both decks, columns, suites, 4- and 6-post rigs, clock,
 *   mast, NATIONAL / UMPIRES / AMERICAN.
 * - Nov 2025, "Wrigley Field grandstand exterior, November 2025": marquee, gates, tile
 *   roof, windows, brick course, open level, GATE 3, GATES 1&2, GATES 4&5.
 * - July 2024, SecretName101 (CC BY 4.0) "Philadelphia Phillies at Chicago Cubs
 *   (July 4, 2024) IMG 8694" and "8717": face of the scoreboard with its rules
 *   and fixed words, batter's eye, ivy, 400 and 368.
 * - Sept 2024, Nairn McWilliams (CC BY-SA 2.0) "Backside of Wrigley Field
 *   centerfield scoreboard": the CHICAGO CUBS pennant; still there in Jan 2025
 *   ("Frozen Confines IMG 4908", which also shows BLEACHERS over the corner
 *   gate). Its letters are lit red at night (Nov 2024, rabesphoto, CC BY 2.0,
 *   "Wrigley Field football 2a"); here they stay pale.
 * - June 2021, Joe Passe (CC BY-SA 2.0) "Wrigley Field - Addison and Sheffield":
 *   the Addison side and the back of the rigs.
 *
 * Estimated: the lower stand behind the roof's edge, the suite level and the
 * rake of the upper deck (hidden from the lidar), facade levels (scaled from the
 * Nov 2025 photo to the lidar's cornice), marquee 12.2 x 8.1 m, the under
 * side of the scoreboard at 18.9 m, exact places of the canopies, doors, flags,
 * aisles, dugout roofs and the numbers on the ivy. The street side facing
 * Gallagher Way and Sheffield Avenue is simplified; its ground floor is drawn after the
 * nearest visible bays. The steps are about twice the depth of the real rows.
 *
 * Left out: all sponsors' signs (the strip under the marquee's panel and the
 * boards' crests stay plain), messages and scores, the club names on the
 * scoreboard (they change; the slots are empty), names on flags, the small line
 * under GATES 1&2 and 4&5, statues, and people. The dugout roofs carry letters in a
 * 2025 photo that cannot be read, so they are plain. No lettering was seen in the seats.
 * The foul poles are yellow; six materials leave them pale. The clock's hands
 * show ten past ten, not a time seen. The field and the track are the map's.
 *
 * At night the marquee glows red, its letters and the lamp banks are lit, the
 * scoreboard faintly.
 */
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { capPoly, ccw } from './atl-tech-tower'
import { GLYPH, PANES, bar, block, face, obox, plate, rect, shift, wallFrame, wordWidth, type Frame } from './bos-fenway-park'

export type XY = [number, number]

// ---------------------------------------------------------------------------
// Small geometry kit, shared with chi-rate-field and chi-united-center.

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

/** A quad wound to face `hint`, flat-shaded unless normals are given. */
export function quad(p: Part, P: V3[], hint: V3, ns?: V3[]) {
  const face = cross(sub(P[1], P[0]), sub(P[2], P[0]))
  const f2 = cross(sub(P[2], P[0]), sub(P[3], P[0]))
  const f = Math.hypot(...face) > 1e-9 ? face : f2
  const ord = dot(f, hint) >= 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]
  const n = ns?.map(unit)
  const t = (a: number, b: number, c: number) => {
    const A = P[ord[a]], B = P[ord[b]], C = P[ord[c]]
    if (Math.hypot(...cross(sub(B, A), sub(C, A))) < 1e-9) return
    p.tri(A, B, C, undefined, undefined, undefined, n && [n[ord[a]], n[ord[b]], n[ord[c]]])
  }
  t(0, 1, 2)
  t(0, 2, 3)
}

/** A triangle wound to face `hint`. */
export function tri(p: Part, a: V3, b: V3, c: V3, hint: V3) {
  const f = cross(sub(b, a), sub(c, a))
  if (Math.hypot(...f) < 1e-9) return
  if (dot(f, hint) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}

/** Ear-clipping triangulation of a simple 2D polygon; returns index triples. */
export function earcut(poly: XY[]): [number, number, number][] {
  const n = poly.length
  let area = 0
  for (let i = 0; i < n; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n]
    area += x0 * y1 - x1 * y0
  }
  const idx = Array.from({ length: n }, (_, i) => i)
  if (area < 0) idx.reverse()
  const out: [number, number, number][] = []
  const crossZ = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inTri = (p: XY, a: XY, b: XY, c: XY) =>
    crossZ(a, b, p) >= -1e-9 && crossZ(b, c, p) >= -1e-9 && crossZ(c, a, p) >= -1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let clipped = false
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
      const a = poly[ia], b = poly[ib], c = poly[ic]
      if (crossZ(a, b, c) <= 1e-9) continue
      let ok = true
      for (const j of idx) {
        if (j === ia || j === ib || j === ic) continue
        if (inTri(poly[j], a, b, c)) { ok = false; break }
      }
      if (!ok) continue
      out.push([ia, ib, ic])
      idx.splice(i, 1)
      clipped = true
      break
    }
    if (!clipped) { // degenerate: drop a vertex
      idx.splice(0, 1)
    }
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

/** Fill a planar polygon given in 3D, triangulated in its own (u, v) plane. */
export function fill(p: Part, pts: V3[], uv: XY[], hint: V3) {
  for (const [a, b, c] of earcut(uv)) tri(p, pts[a], pts[b], pts[c], hint)
}

/** A vertical prism over a 2D ring: walls, and a top cap. */
export function prism(p: Part, ring: XY[], z0: number, z1: number, top: Part | null = p, bottom = false) {
  const n = ring.length
  let cx = 0, cy = 0
  ring.forEach(([x, y]) => { cx += x / n; cy += y / n })
  let area = 0
  for (let i = 0; i < n; i++) area += ring[i][0] * ring[(i + 1) % n][1] - ring[(i + 1) % n][0] * ring[i][1]
  const s = area >= 0 ? 1 : -1
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n]
    const out: V3 = [s * (b[1] - a[1]), -s * (b[0] - a[0]), 0]
    quad(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], out)
  }
  if (top) fill(top, ring.map(([x, y]) => [x, y, z1] as V3), ring, [0, 0, 1])
  if (bottom) fill(p, ring.map(([x, y]) => [x, y, z0] as V3), ring, [0, 0, -1])
}

/** An oriented box: centre, three unit axes, half extents. All six faces. */
export function box(p: Part, c: V3, ax: [V3, V3, V3], h: [number, number, number], skipBottom = false) {
  const P = (a: number, b: number, d: number) =>
    add(add(add(c, mul(ax[0], a * h[0])), mul(ax[1], b * h[1])), mul(ax[2], d * h[2]))
  for (const [i, sgn] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]] as [number, number][]) {
    if (skipBottom && i === 2 && sgn === -1) continue
    const o = [0, 1, 2].filter(x => x !== i)
    const corner = (a: number, b: number) => {
      const v = [0, 0, 0]
      v[i] = sgn; v[o[0]] = a; v[o[1]] = b
      return P(v[0], v[1], v[2])
    }
    quad(p, [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)], mul(ax[i], sgn))
  }
}

/** An upright box from two plan points (a wall or beam), between z0 and z1. */
export function wallBox(p: Part, a: XY, b: XY, thick: number, z0: number, z1: number, skipBottom = true) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0]
  const v: V3 = [-u[1], u[0], 0]
  box(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (z0 + z1) / 2], [u, v, [0, 0, 1]], [L / 2, thick / 2, (z1 - z0) / 2], skipBottom)
}

/** Distance along a ray to a polyline: the nearest hit past the origin, or the farthest. */
export function rayHit(o: XY, d: XY, poly: XY[], farthest = false): number | null {
  let best: number | null = null
  for (let i = 0; i < poly.length - 1; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[i + 1]
    const ex = x2 - x1, ey = y2 - y1, den = d[0] * ey - d[1] * ex
    if (Math.abs(den) < 1e-12) continue
    const t = ((x1 - o[0]) * ey - (y1 - o[1]) * ex) / den
    const s = ((x1 - o[0]) * d[1] - (y1 - o[1]) * d[0]) / den
    if (t > 1e-6 && s >= -1e-9 && s <= 1 + 1e-9) {
      if (best === null || (farthest ? t > best : t < best)) best = t
    }
  }
  return best
}

/**
 * A swept cross-section: `samples` are rays (origin, direction) across a
 * stand, `outline(k)` the closed cross-section at sample k as (t, z) points
 * counter-clockwise (t outward along the ray). Each outline edge becomes a
 * strip of quads to the next sample in the material `mat(k, edge)` (null
 * skips it), and both ends are capped.
 */
export type Ray = { o: XY; d: XY }
export function sweepSection(
  samples: Ray[],
  outline: (k: number) => XY[],
  mat: (k: number, e: number) => Part | null,
  cap: Part | null,
) {
  const P = (k: number, [t, z]: XY): V3 => [samples[k].o[0] + samples[k].d[0] * t, samples[k].o[1] + samples[k].d[1] * t, z]
  const outs = samples.map((_, k) => outline(k))
  for (let k = 0; k < samples.length - 1; k++) {
    const A = outs[k], B = outs[k + 1], n = A.length
    for (let e = 0; e < n; e++) {
      const m = mat(k, e)
      if (!m) continue
      const f = (e + 1) % n
      const dt = A[f][0] - A[e][0], dz = A[f][1] - A[e][1]
      // CCW in (t, z): outward normal is (dz, -dt).
      const dd: XY = [(samples[k].d[0] + samples[k + 1].d[0]) / 2, (samples[k].d[1] + samples[k + 1].d[1]) / 2]
      const hint: V3 = [dd[0] * dz, dd[1] * dz, -dt]
      quad(m, [P(k, A[e]), P(k, A[f]), P(k + 1, B[f]), P(k + 1, B[e])], hint)
    }
  }
  if (!cap) return
  for (const [k, sgn] of [[0, -1], [samples.length - 1, 1]] as [number, number][]) {
    const j = k === 0 ? 1 : k - 1
    const along: V3 = mul(unit([samples[k].o[0] - samples[j].o[0], samples[k].o[1] - samples[j].o[1], 0]), 1)
    // Tangent of the sweep at the end: away from the neighbouring sample.
    const mid0 = P(k, outs[k][0]), mid1 = P(j, outs[j][0])
    const away = unit(sub(mid0, mid1))
    fill(cap, outs[k].map(q => P(k, q)), outs[k], dot(away, along) !== 0 ? away : mul(along, sgn))
  }
}

/** Block letters, 5 x 7 cells, for the signs. */
const FONT: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10011', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
}

/**
 * Lettering laid flat on a sign face: `at(u, v)` maps face coordinates
 * (metres, u right, v up) to 3D, already offset off the face. Each letter's
 * cells merge into runs, so a letter costs a few quads.
 */
export function letters(p: Part, text: string, at: (u: number, v: number) => V3, normal: V3, u0: number, v0: number, h: number) {
  const c = h / 7
  let u = u0
  for (const ch of text) {
    const g = FONT[ch]
    if (!g) throw new Error(`no glyph ${ch}`)
    // Merge each row's runs, then stack identical runs on consecutive rows.
    const runs: { a: number; b: number; r0: number; r1: number }[] = []
    for (let r = 0; r < 7; r++) {
      const row = g[r]
      let i = 0
      while (i < 5) {
        if (row[i] !== '1') { i++; continue }
        let j = i
        while (j < 5 && row[j] === '1') j++
        const prev = runs.find(q => q.a === i && q.b === j && q.r1 === r)
        if (prev) prev.r1 = r + 1
        else runs.push({ a: i, b: j, r0: r, r1: r + 1 })
        i = j
      }
    }
    for (const q of runs) {
      const x0 = u + q.a * c, x1 = u + q.b * c
      const y1 = v0 + h - q.r0 * c, y0 = v0 + h - q.r1 * c
      quad(p, [at(x0, y0), at(x1, y0), at(x1, y1), at(x0, y1)], normal)
    }
    u += 6 * c
  }
}
export const textWidth = (text: string, h: number) => (text.length * 6 - 1) * (h / 7)

// ---------------------------------------------------------------------------
// The stand is drawn on rays from the field outwards, one number s along it in
// metres: 0 at the left-field end of the roof, 111 to 171 round home plate,
// S1 at the right-field end of the roof.

const O: XY[] = [[-84.4, 77], [-84.5, 76], [-87.1, 55.2], [-88.5, 32.8], [-89.4, 19.7], [-90.3, -15.2], [-89.2, -37.1], [-88.6, -46.7], [-88, -50.5], [-87.1, -54.2], [-86, -57.9], [-84.6, -61.5], [-83.1, -65.3], [-81.2, -69], [-79.5, -72], [-77.1, -75.1], [-73, -79.5], [-68.2, -84], [-65.4, -86], [-62.2, -88.2], [-57.9, -90.7], [-52.7, -93.2], [-49.1, -94.6], [-45.4, -95.7], [-41.6, -96.5], [-37.8, -97.2], [-34, -97.5], [-31, -97.5], [-26.5, -97.4], [4.1, -96], [10.8, -94.7], [21.9, -90.6], [80.9, -68.4], [86.1, -66.3], [95, -63]]
const L1: XY[] = [[-73.9, 78], [-74, 75.5], [-78.6, 6.4], [-77.5, -39.7], [-76.7, -48.5], [-74.4, -56.6], [-69.9, -64.6], [-63.9, -71.9], [-55, -78.3], [-45.8, -83.5], [-37.3, -85], [-11, -84.8], [2.6, -84], [9.7, -82.7], [23.6, -77.3], [81.5, -55.2], [86, -53.5]]
const R1: XY[] = [[-55, 78], [-55.2, 73.9], [-60.4, 10.1], [-60.6, -11.9], [-59.8, -41.5], [-57.5, -48.8], [-54.4, -55.3], [-51.7, -59.2], [-47.5, -62.3], [-41.3, -66.1], [-36.1, -67.6], [-9.2, -67.4], [0.9, -66.3], [9, -64.2], [75.5, -38.4], [86, -34.3]]
const F1: XY[] = [[-36.7, 78], [-36.6, 76.3], [-33.5, 38.4], [-36, -13.6], [-35.2, -40.1], [-32.5, -43.2], [-6.8, -42.7], [16.4, -36.2], [52.2, -21.2], [81.8, -17.9], [86, -17.5]]
const S1 = 277, WT: XY = [0.934, 0.358]
const ray = (s: number): Ray => {
  if (s <= 111) return { o: [-27, 75 - s], d: [-1, 0] }
  if (s <= 171) { const a = Math.PI + ((s - 111) / 60) * (Math.PI / 2); return { o: [-27, -36], d: [Math.cos(a), Math.sin(a)] } }
  if (s <= 196) return { o: [-27 + s - 171, -30], d: [0, -1] }
  if (s <= 208) { const a = -Math.PI / 2 + ((s - 196) / 12) * Math.atan2(0.358, 0.934); return { o: [-2, -30], d: [Math.cos(a), Math.sin(a)] } }
  return { o: [-2 + WT[0] * (s - 208), -30 + WT[1] * (s - 208)], d: [0.358, -0.934] }
}
type Cut = { s: number; r: Ray; tF: number; tR: number; tL: number; tO: number }
const cut = (s: number): Cut => {
  const r = ray(s), back: XY = [-r.d[0], -r.d[1]]
  return { s, r, tF: rayHit(r.o, r.d, F1) ?? -rayHit(r.o, back, F1)!, tR: rayHit(r.o, r.d, R1)!, tL: rayHit(r.o, r.d, L1)!, tO: rayHit(r.o, r.d, O, true)! }
}
const pt = (c: Cut, t: number): XY => [c.r.o[0] + c.r.d[0] * t, c.r.o[1] + c.r.d[1] * t]
// Seat floors from the lidar: at the front row, 10 m before the roof's edge, under the roof's edge.
const SEATS: [number, number, number, number][] = [[0, 4.8, 6.6, 8.8], [8, 4.0, 5.4, 7.5], [16, 3.1, 4.8, 6.4], [24, 2.5, 3.9, 5.4], [32, 1.8, 3.2, 4.7], [40, 1.4, 3.0, 4.7], [84, 1.7, 3.0, 4.7], [104, 1.35, 2.95, 4.7], [204, 1.35, 2.75, 4.5], [244, 1.45, 2.75, 4.5], [252, 1.75, 3.0, 4.7], [260, 2.25, 3.6, 5.3], [268, 3.0, 4.5, 6.4], [277, 4.1, 5.5, 7.7]]
const seatZ = (s: number): number[] => {
  let i = 0; while (i < SEATS.length - 2 && SEATS[i + 1][0] < s) i++
  const a = SEATS[i], b = SEATS[i + 1], f = Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0])))
  return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * f)
}
const RT = 11, TER = 18.5, ROOF = [27.6, 29.5, 28.0] // roof: front, crest (RT behind the front), back; terrace deck
const roofU = (c: Cut, t: number) => t < c.tR + RT ? 27.05 + (1.6 * (t - c.tR)) / RT : 28.65 - (1.1 * (t - c.tR - RT)) / (c.tL + 0.7 - c.tR - RT)
const HEADS = [14, 48, 99, 125, 155.6, 184, 223, 263]
const RIGS: [number, number, number][] = [[0.6, 31.5, 6], [40, 69.5, 6], [84, 103, 4], [186, 203, 4], [207, 234.5, 6], [246, 276.6, 6]]
const HOME: XY = [-24, -31]
const FB: XY[] = [[-86, 76.4], [-36.6, 76.3], [-8.4, 76.6], [-4.4, 74], [42.7, 68.2], [47.1, 67.1], [53.3, 64.2], [59.1, 60.6], [64.1, 56], [68.1, 50.5], [70.9, 44.3], [72.4, 37.7], [76.3, 8.8], [81.8, 2.6], [81.8, -62]]
const OB: XY[] = [[-86, 85.5], [-79.4, 85.5], [-40.6, 86.5], [5.4, 87.6], [45.8, 88.5], [74.4, 89.2], [79.9, 86.2], [83.8, 82.7], [87.3, 78.9], [89.5, 75.5], [91.1, 72.8], [91.6, 46.8], [92.2, 5.1], [92.6, -17.4], [93.3, -44.2]]

/** Steps down a rake from the back to the front. `nodes` run from front to back. */
const rake = (nodes: XY[], n: number[] | null): XY[] => {
  const q: XY[] = [nodes[0]]
  for (let i = 0; i < nodes.length - 1; i++) {
    const [a, b] = [nodes[i], nodes[i + 1]], m = n ? n[i] : 0
    if (!m) { q.push(b); continue }
    for (let j = 0; j < m; j++) { const z = a[1] + ((b[1] - a[1]) * (j + 1)) / m; q.push([a[0] + ((b[0] - a[0]) * j) / m, z], [a[0] + ((b[0] - a[0]) * (j + 1)) / m, z]) }
  }
  return q.reverse()
}
/** Seat blocks about `w` wide with aisles between s0 and s1: the cuts, and which bay is an aisle. */
const blocks = (s0: number, s1: number, w: number, aisle: number) => {
  const n = Math.max(1, Math.round((s1 - s0) / w)), at = [s0], isle: boolean[] = []
  for (let i = 1; i < n; i++) { const m = s0 + ((s1 - s0) * i) / n; at.push(m - aisle / 2, m + aisle / 2); isle.push(false, true) }
  at.push(s1); isle.push(false)
  return { at, isle }
}
const even = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

type Lettering = { h: number; sw: number; gap?: number; sx?: number; depth?: number }
/** Flat letters centred on (u, v); upright stems run on to the height of the round letters. */
function text(p: Part, f: Frame, s: string, u: number, v: number, o: Lettering) {
  const gap = o.gap ?? 0.28, sx = o.sx ?? 1, d = o.depth ?? 0.08, pen = new Pen(), q = new Part(), n = sub(f(u, v, 1), f(u, v, 0))
  let x = u - wordWidth(s, o.h, gap, sx) / 2
  for (const c of s) {
    if (c === ' ') { x += (0.42 * sx + gap) * o.h; continue }
    const [w, lines] = GLYPH[c]
    for (const l of lines) {
      const path: Pt[] = []
      for (let i = 0; i < l.length; i += 2) path.push([x + l[i] * o.h * sx, v + l[i + 1] * o.h])
      for (const [e, g] of [[0, 1], [path.length - 1, path.length - 2]]) { const y = (path[e][1] - v) / o.h; if (Math.abs(path[e][0] - path[g][0]) < 1e-6 && (y < 0.01 || y > 0.99)) path[e] = [path[e][0], path[e][1] + (y > 0.5 ? 1 : -1) * o.sw / 2] }
      pen.paths.push(path)
    }
    x += (w * sx + gap) * o.h
  }
  strokes(q, pen.paths, { width: o.sw, depth: d, place: f })
  for (let i = 0; i < q.pos.length; i += 9) if (q.nrm[i] * n[0] - q.nrm[i + 2] * n[1] + q.nrm[i + 1] * n[2] > 0.6) { p.pos.push(...q.pos.slice(i, i + 9)); p.nrm.push(...q.nrm.slice(i, i + 9)); p.uv.push(0, 0, 0, 0, 0, 0) }
}
/** sweepSection with its two end walls drawn over any stepped outline. */
function sweep(rays: Ray[], sec: (k: number) => XY[], mat: (k: number, e: number) => Part | null, cap: Part | null, ends = [true, true]) {
  sweepSection(rays, sec, mat, null)
  if (cap) for (const k of [0, rays.length - 1]) {
    if (!ends[k ? 1 : 0]) continue
    const o = sec(k).filter((p, i, a) => { const q = a[(i + 1) % a.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 }), j = k ? k - 1 : 1
    const P = (i: number, [t, z]: XY): V3 => [rays[i].o[0] + rays[i].d[0] * t, rays[i].o[1] + rays[i].d[1] * t, z]
    const flat = new Part(), away = sub(P(k, o[0]), P(j, sec(j)[0])); capPoly(flat, ccw(o), 0, true)
    for (let i = 0; i < flat.pos.length; i += 9) face(cap, [0, 3, 6].map((q) => P(k, [flat.pos[i + q], -flat.pos[i + q + 2]])), away)
  }
}

function build(detail: boolean) {
  const green = new Part(), dark = new Part(), pale = new Part(), brick = new Part(), red = new Part(), win = new Part(), lamp = new Part()
  PANES.add(win)
  const tally: Record<string, number> = {}; let last = 0
  const mark = (n: string) => { const t = [green, dark, pale, brick, red, win, lamp].reduce((a, p) => a + p.triangles, 0); tally[n] = t - last; last = t }
  const up = (p: XY, z: number): V3 => [p[0], p[1], z]
  const S = (s: number, t: (c: Cut) => number, z: number): V3 => { const c = cut(s); return up(pt(c, t(c)), z) }

  // ---- The two seating tiers, one closed section swept along s ----------------
  const LOWS = [0, 24, 40, 75, 111, 126, 141, 156, 171, 196, 208, 244, 260, S1]
  const seats = detail ? blocks(0, S1, 9, 1.15) : { at: LOWS, isle: LOWS.map(() => false) }
  const cuts = seats.at.map(cut)
  const nLow = [3, 5, 6], nUp = [4, 0, 6]
  const lowerNodes = (c: Cut): XY[] => {
    const [a, m, r] = seatZ(c.s), tB = c.tL - 4.5
    return [[c.tF + 0.35, a], [c.tR - 10, m], [c.tR, r], [tB, Math.min(10.4, r + 0.36 * (tB - c.tR))]]
  }
  const upperNodes = (c: Cut): XY[] => [[c.tR - 0.55, 14.9], [c.tR + 6, 17.6], [c.tR + 6.02, 18.3], [c.tL - 0.35, 25]]
  const nU = rake(upperNodes(cuts[0]), detail ? nUp : null).length, nL = rake(lowerNodes(cuts[0]), detail ? nLow : null).length
  const stand = (k: number): XY[] => {
    const c = cuts[k], { tF, tR, tL } = c, a = seatZ(c.s)[0]
    return [
      [tF, 0], [tL, 0], [tL, 16], [tL, 21.4], [tL, 22.1], [tL, 25.1], [tL, 25.8], [tL - 0.35, 25.8],
      ...rake(upperNodes(c), detail ? nUp : null),
      [tR - 0.55, 15.7], [tR - 0.95, 15.7], [tR - 0.95, 13.9], [tR + 0.6, 13.9], [tR + 0.6, 11.1], [tL - 4.5, 11.1],
      ...rake(lowerNodes(c), detail ? nLow : null),
      [tF + 0.35, a + 0.7], [tF, a + 0.7],
    ]
  }
  const E1 = 8 + nU, E2 = E1 + 6
  const standMat = (k: number, e: number): Part | null => {
    const seat = seats.isle[k] ? pale : green
    if (e < 8) return [null, null, pale, green, dark, green, green, green][e]
    if (e < E1 - 1) return seat
    if (e < E2 - 1) return [green, green, dark, dark, seats.isle[k] ? green : win, dark, dark][e - E1 + 1]
    if (e === E2 - 1) return dark
    if (e < E2 + nL - 1) return seat
    return [green, green, brick][e - E2 - nL + 1] ?? brick
  }
  sweep(cuts.map((c) => c.r), stand, standMat, green)
  mark('tiers')

  // Lower stands past the ends of the roof, in both corners of the field.
  const corner = (rows: [XY, XY, number, number, number][], n: number[], walls: Part) => {
    const rs: Ray[] = rows.map(([a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return { o: a, d: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] } })
    const len = rows.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]))
    const isle = rows.map((_, i) => detail && i % 2 === 1)
    const prof = (k: number): XY[] => { const L = len[k], [, , a, m, b] = rows[k]; return [[0, 0], [L, 0], [L, b + 0.9], [L - 0.35, b + 0.9], ...rake([[0.35, a], [L / 2, m], [L - 0.35, b]], detail ? n : null), [0.35, a + 0.7], [0, a + 0.7]] }
    const N = prof(0).length
    sweep(rs, prof, (k, e) => (e === 0 ? null : e === 1 ? walls : e < 4 ? green : e < N - 3 ? (isle[k] ? pale : green) : e === N - 1 ? brick : green), walls)
  }
  const mixP = (a: XY, b: XY, f: number): XY => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
  const spread = (st: [XY, XY, number, number, number][], fs: number[]) => fs.map((f) => {
    const i = Math.min(st.length - 2, Math.floor(f)), g = f - i, a = st[i], b = st[i + 1]
    return [mixP(a[0], b[0], g), mixP(a[1], b[1], g), ...[2, 3, 4].map((k) => (a[k] as number) + ((b[k] as number) - (a[k] as number)) * g)] as [XY, XY, number, number, number]
  })
  const cE = cut(S1), cW = cut(0), cE1 = cut(S1 - 0.5), cW1 = cut(0.5)
  corner(spread([[pt(cE1, cE1.tF + 0.02), pt(cE1, cE1.tL + 2), 4.1, 7.7, 12.6], [[77.5, -18.5], [85, -59], 5.0, 9.0, 13.1], [[86.6, -19.3], [87.4, -61.5], 6.4, 10.3, 13.4]], detail ? [0, 0.42, 0.5, 0.96, 1.04, 1.5, 1.58, 2] : [0, 1, 2]), [9, 10], green)
  corner([[[-37, 79.2], [-73.9, 79.2], 5.0, 9.0, 12.4], [pt(cW1, cW1.tF + 0.02), pt(cW1, cW1.tL - 0.02), 4.8, 8.8, 12.4]], [8, 9], green)
  block(pale, [[-80, 76.4], [-73.7, 76.4], [-73.7, 79.1], [-80, 79.1]], 11.9, 12.34, pale, true)
  block(dark, [[-79.8, 76.4], [-73.7, 76.4], [-73.7, 79], [-79.8, 79]], 0, 11.9, null)
  if (detail) { // the open steelwork on Sheffield Avenue
    const a: XY = [87.4, -61.5], b: XY = [86.6, -19.3], f = wallFrame(a, 0, [b[0] - a[0], b[1] - a[1]])
    for (let i = 0; i < 6; i++) { const u = 0.8 + i * 5.6; plate(dark, f, rect(u, u + 4.8, 1.6, 5.4), 0, 0.09, true); if (i < 5) plate(dark, f, rect(u, u + 4.8, 6.3, i < 3 ? 9.6 : 8.1), 0, 0.09, true) }
  }
  mark('corners')

  // ---- The roof: rising from the field edge to a crest, falling to the back ----
  const rs = detail ? blocks(0, S1, 9, 1.15).at.filter((_, i, a) => i === 0 || i === a.length - 1 || i % 2 === 1).map(cut) : cuts
  sweep(rs.map((c) => c.r), (k) => { const c = rs[k]; return [[c.tR, 27.05], [c.tR + RT, 28.65], [c.tL + 0.7, 27.55], [c.tL + 0.7, ROOF[2]], [c.tR + RT, ROOF[1]], [c.tR, ROOF[0]]] }, (_, e) => [dark, dark, green, dark, dark, green][e], dark)
  // Its columns, and those under the upper deck.
  const cols = detail ? seats.at.filter((_, i) => i % 2 === 1).map((s) => s - 0.2) : even(12, S1 - 12, 7)
  for (const s of cols) {
    const c = cut(s), nodes = lowerNodes(c), t1 = c.tR + 2.2, z1 = nodes[2][1] + ((nodes[3][1] - nodes[2][1]) * 2.2) / (nodes[3][0] - nodes[2][0])
    const w = detail ? 0.42 : 0.7
    bar(pale, up(pt(c, t1), z1 - 0.3), up(pt(c, t1), 11.2), w)
    bar(pale, up(pt(c, c.tR + 4.6), 16.6), up(pt(c, c.tR + 4.6), roofU(c, c.tR + 4.6) + 0.1), w * 0.8)
    if (detail || s < 117 || s > 179) bar(green, up(pt(c, c.tL - 0.26), 24.8), up(pt(c, c.tL - 0.26), roofU(c, c.tL) + 0.15), w * 0.7)
  }
  mark('roof')

  // ---- The outer ring: Clark Street, the corner, Addison Street ----------------
  // Bays of about 6 m cut evenly along the outer wall.
  const fine = even(-1.6, S1 + 1.4, 1120).map(cut), run = [0]
  for (let i = 1; i < fine.length; i++) { const a = pt(fine[i - 1], fine[i - 1].tO), b = pt(fine[i], fine[i].tO); run.push(run[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const NB = detail ? 56 : 18
  const ring = even(0, run[run.length - 1], NB).map((l) => { let i = 1; while (i < run.length - 1 && run[i] < l) i++; return cut(fine[i - 1].s + ((fine[i].s - fine[i - 1].s) * (l - run[i - 1])) / (run[i] - run[i - 1])) })
  const Z = { gate: 5.9, awn: 6.9, wall: 10.1, brick: 10.9, beam: 11.6, open: 15.1, frieze: 16.0, top: 16.9 }
  const club = (s: number) => s > 128 && s < 153
  const inr = detail ? 1.2 : 2.6 // how far the ring runs into the stand, so that their chords never part
  const ringSec = (k: number): XY[] => {
    const { tL, tO } = ring[k], dk = Math.min(5.8, (tO - tL) * 0.52)
    return [[tL - inr, 0], [tO, 0], [tO, Z.wall], [tO, Z.brick], [tO, Z.beam], [tO - 1.3, Z.beam], [tO - 1.3, Z.open], [tO, Z.open], [tO, Z.frieze], [tO, Z.top],
      [tL + dk, 17.9], [tL + dk, TER + 1], [tL + dk - 0.2, TER + 1], [tL + dk - 0.2, TER], [tL - inr, TER]]
  }
  sweep(ring.map((c) => c.r), ringSec, (k, e) => [null, pale, brick, green, green, dark, green, pale, green, dark, green, green, green, pale, dark][e], dark)
  mark('ring')
  for (let k = 0; k < NB; k++) {
    const A = ring[k], B = ring[k + 1], a = pt(A, A.tO), b = pt(B, B.tO), L = Math.hypot(b[0] - a[0], b[1] - a[1]), s = (A.s + B.s) / 2
    // seen from the street the reader's right is towards smaller y and larger x: a to b
    const f = wallFrame(a, 0, [b[0] - a[0], b[1] - a[1]])
    const cornerFront = s > 112 && s < 203
    const pane = (u0: number, u1: number, z0: number, z1: number, p = win) => plate(p, f, rect(u0, u1, z0, z1), 0, 0.07, true)
    if (!detail) {
      pane(L * 0.1, L * 0.9, 3.1, Z.gate - 0.3, cornerFront ? green : win)
      pane(L * 0.14, L * 0.4, 7.4, 9.4); pane(L * 0.6, L * 0.86, 7.4, 9.4)
      bar(green, f(0, Z.gate, 0.05), f(0, Z.top - 0.05, 0.05), 0.7, 0.7, true)
    } else {
      // steel column, the two windows, the rail and the braces of the open level
      block(green, [f(-0.24, 0, -0.1), f(0.24, 0, -0.1), f(0.24, 0, 0.24), f(-0.24, 0, 0.24)].map((q) => [q[0], q[1]] as XY), Z.awn - 0.6, Z.top - 0.05, green, true)
      for (const m of [0.3, 0.7]) pane(L * m - 0.45, L * m + 0.45, 7.55, 9.25)
      const rail = (z: number) => bar(green, f(0.2, z, -0.15), f(L - 0.2, z, -0.15), 0.09)
      rail(Z.beam + 0.55); rail(Z.beam + 1.1); bar(green, f(0.2, Z.open - 0.9, -0.3), f(L - 0.2, Z.open - 0.9, -0.3), 0.2)
      bar(green, f(L / 2, Z.beam, -0.3), f(L / 2, Z.open - 0.9, -0.3), 0.14)
      // ground floor: gates and dark doors round the corner, blank panels along Addison
      if (cornerFront) {
        const g = 2.75
        pane(0.95, L - 0.95, g, Z.gate - 0.35, dark)
        for (const m of [0.25, 0.5, 0.75]) bar(green, f(L * m, g, 0.1), f(L * m, Z.gate - 0.35, 0.1), 0.12)
        for (const z of [3.5, 5.0, 5.5]) bar(green, f(0.95, z, 0.1), f(L - 0.95, z, 0.1), 0.1)
      } else if (s <= 112) pane(0.8, L - 0.8, 2.9, Z.gate - 0.3)
      else for (const m of [0.28, 0.72]) pane(L * m - 0.9, L * m + 0.9, 3.1, Z.gate - 1, dark)
    }
    // red tile roof over the gates; further east only a brick course
    if (s > 104 && s < 214) {
      const oa = pt(A, A.tO + 1.5), ob = pt(B, B.tO + 1.5), w = [f(0, Z.awn, 0.02), f(L, Z.awn, 0.02), up(ob, Z.gate), up(oa, Z.gate)], h: V3 = [f(0, 0, 1)[0] - f(0, 0, 0)[0], f(0, 0, 1)[1] - f(0, 0, 0)[1], 0]
      face(brick, w, add(h, [0, 0, 1])); face(brick, [w[3], w[2], up(ob, Z.gate - 0.3), up(oa, Z.gate - 0.3)], h)
      face(pale, [up(oa, Z.gate - 0.3), up(ob, Z.gate - 0.3), f(L, Z.gate - 0.3, 0), f(0, Z.gate - 0.3, 0)], [0, 0, -1])
    } else plate(brick, f, rect(0, L, Z.gate - 0.05, Z.gate + 0.45), 0, 0.12)
  }
  // the two ends of the tile roof
  for (const e of [0, 1]) {
    const ks = ring.map((_, k) => k).slice(0, NB).filter((k) => { const m = (ring[k].s + ring[k + 1].s) / 2; return m > 104 && m < 214 }), k = e ? ks[ks.length - 1] : ks[0]
    const A = ring[k], B = ring[k + 1], a = pt(A, A.tO), b = pt(B, B.tO), f = wallFrame(a, 0, [b[0] - a[0], b[1] - a[1]]), u = e ? Math.hypot(b[0] - a[0], b[1] - a[1]) : 0, C = e ? B : A, o = pt(C, C.tO + 1.5)
    const d = sub(f(e ? 1 : -1, 0, 0), f(0, 0, 0))
    face(brick, [f(u, Z.awn, 0.02), up(o, Z.gate), up(o, Z.gate - 0.3), f(u, Z.gate - 0.3, 0.02)], d)
  }
  mark('facade')

  // Curved roofs over the heads of the ramps, with an arched opening to the street.
  for (const s of HEADS) {
    const c = cut(s), o = pt(c, c.tL - 0.2), len = c.tO - c.tL - 0.6, seg = detail ? 10 : 6, h = 3.6
    const f = (u: number, v: number, w: number): V3 => [o[0] + c.r.d[0] * w - c.r.d[1] * u, o[1] + c.r.d[1] * w + c.r.d[0] * u, v]
    const arch = (r: number, z0: number, zs: number, rise: number): XY[] => [[-r, z0], [r, z0], ...Array.from({ length: seg + 1 }, (_, i) => { const a = (Math.PI * i) / seg; return [r * Math.cos(a), zs + rise * Math.sin(a)] as XY })]
    const out = arch(h, 16.6, 19.2, 1.6), n = out.length, ax: V3 = [c.r.d[0], c.r.d[1], 0]
    for (let i = 1; i < n; i++) { const a = out[i], b = out[(i + 1) % n]; const m = sub(f(b[1] - a[1], a[0] - b[0], 0), f(0, 0, 0)); face(i === 1 || i === n - 1 ? pale : dark, [f(a[0], a[1], 0), f(b[0], b[1], 0), f(b[0], b[1], len), f(a[0], a[1], len)], m) }
    fill(pale, out.map(([u, v]) => f(u, v, len)), out, ax)
    const inn = arch(h - 0.9, 17.3, 18.6, 1.4)
    fill(dark, inn.map(([u, v]) => f(u, v, len + 0.07)), inn, ax)
    if (detail) { bar(green, f(-h + 0.9, 18.2, len + 0.12), f(h - 0.9, 18.2, len + 0.12), 0.12); bar(green, f(0, 17.2, len + 0.12), f(0, 20, len + 0.12), 0.1) }
  }
  // Behind home plate: the club's two blocks and the lower wing between them.
  const wedge = (s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, wall: Part, top: Part) => {
    const q = even(s0, s1, Math.max(1, Math.round((s1 - s0) / 5))).map(cut)
    block(wall, [...q.map((c) => pt(c, c.tL + d0)), ...q.reverse().map((c) => pt(c, c.tL + d1))], z0, z1, null); const r = q.map((c) => pt(c, c.tL + d1)), r2 = q.map((c) => pt(c, c.tL + d0))
    for (let i = 0; i < q.length - 1; i++) face(top, [up(r[i], z1), up(r[i + 1], z1), up(r2[i + 1], z1), up(r2[i], z1)], [0, 0, 1])
  }
  wedge(130, 137.5, -0.2, 8, TER - 1, 21.9, pale, dark); wedge(145, 150.5, -0.2, 8, TER - 1, 21.4, pale, dark); wedge(137.2, 145.3, -0.2, 3.6, TER - 1, 21, win, dark)
  // Its glass band under the roof, and the press box hung over the upper deck.
  for (const [s0, s1] of [[118, 178]]) {
    const q = even(s0, s1, detail ? 14 : 7)
    for (let i = 0; i < q.length - 1; i++) {
      const a = cut(q[i]), b = cut(q[i + 1]), w: V3 = [a.r.d[0], a.r.d[1], 0]
      block(green, [pt(a, a.tL - (detail ? 0.5 : 1.6)), pt(a, a.tL + 0.05), pt(b, b.tL + 0.05), pt(b, b.tL - (detail ? 0.5 : 1.6))], 21.95, 27.8, green, true)
      const e = (c: Cut, z: number) => up(pt(c, c.tL + 0.14), z), m = (c1: V3, c2: V3, g: number): V3 => add(c1, mul(sub(c2, c1), g))
      face(win, [m(e(a, 24.9), e(b, 24.9), 0.05), m(e(a, 24.9), e(b, 24.9), 0.95), m(e(a, 27.2), e(b, 27.2), 0.95), m(e(a, 27.2), e(b, 27.2), 0.05)], w)
    }
  }
  {
    const q = even(128, 160, detail ? 8 : 4)
    for (let i = 0; i < q.length - 1; i++) {
      const a = cut(q[i]), b = cut(q[i + 1]), P0 = (c: Cut, d: number) => pt(c, c.tR + d)
      block(green, [P0(a, 1.6), P0(b, 1.6), P0(b, 6.5), P0(a, 6.5)], 23.2, 27.6, green, true)
      const e = (c: Cut, z: number) => up(P0(c, 1.5), z), m = (c1: V3, c2: V3, g: number): V3 => add(c1, mul(sub(c2, c1), g))
      face(win, [m(e(a, 24.3), e(b, 24.3), 0.04), m(e(a, 24.3), e(b, 24.3), 0.96), m(e(a, 26.6), e(b, 26.6), 0.96), m(e(a, 26.6), e(b, 26.6), 0.04)], [-a.r.d[0], -a.r.d[1], 0])
    }
  }
  if (detail) {
    // canopies on the terrace decks, the flagpoles along the edge, windows of the club
    for (const s of [56, 63, 70, 78, 86, 107, 114, 162, 168, 175, 192, 200, 208, 232, 240]) {
      const c = cut(s), dir: XY = [-c.r.d[1], c.r.d[0]], m = pt(c, c.tL + 3.4)
      obox(green, m, dir, 1.7, 1, TER - 0.05, TER + 1.1, green, false)
      for (const e of [-1, 1]) for (const g of [-1, 1]) { const q: XY = [m[0] + dir[0] * 2 * e + c.r.d[0] * 1.3 * g, m[1] + dir[1] * 2 * e + c.r.d[1] * 1.3 * g]; bar(green, up(q, TER - 0.05), up(q, TER + 2.7), 0.12) }
      obox(dark, m, dir, 2.4, 1.6, TER + 2.65, TER + 2.85)
    }
    for (let k = 8; k < NB - 3; k += 1) {
      const c = ring[k]; if (HEADS.some((h) => Math.abs(h - c.s) < 5)) continue
      const p = pt(c, c.tO - 0.7), q = up(p, 0); bar(pale, up(p, 16.8), up(p, 21.6), 0.12)
      const dir: XY = [-c.r.d[1], c.r.d[0]], a: V3 = [q[0] + dir[0] * 0.05, q[1] + dir[1] * 0.05, 21.5], b: V3 = [q[0] + dir[0] * 1.7, q[1] + dir[1] * 1.7, 21.1]
      const tone = c.s > 128 && c.s < 153 ? (k % 2 ? brick : pale) : dark
      for (const n of [1, -1]) face(tone, [a, b, [b[0], b[1], 20.3], [a[0], a[1], 20.5]], [c.r.d[0] * n, c.r.d[1] * n, 0])
    }
    for (const [s0, s1] of [[130.6, 137], [145.6, 150]]) for (const g of [0.25, 0.7]) { const c = cut(s0 + (s1 - s0) * g), dir: XY = [-c.r.d[1], c.r.d[0]], p = pt(c, c.tL + 8.02); plate(win, wallFrame(p, 0, dir), rect(-0.7, 0.7, TER + 0.2, TER + 2.1), -0.2, 0.09, false) }
    // the doors in the stucco wall behind the decks
    for (const s of [58, 74, 90, 108, 165, 178, 196, 214, 236, 250]) { const c = cut(s), dir: XY = [-c.r.d[1], c.r.d[0]]; plate(dark, wallFrame(pt(c, c.tL), 0, dir), rect(-0.7, 0.7, TER + 0.05, TER + 2.2), 0, 0.09, true) }
    // the posts of the open level behind the upper deck
    for (let i = 0; i < seats.at.length - 1; i += 1) { const c = cut((seats.at[i] + seats.at[i + 1]) / 2); if (seats.isle[i] || (c.s > 117 && c.s < 179)) continue; const p = pt(c, c.tL + 0.12); bar(green, up(p, 21.9), up(p, 25.3), 0.3, 0.3, true) }
  }
  // Stair tower on the terrace near the left-field end (lidar 24.8 m).
  block(pale, [[-80.6, 52.4], [-75.4, 52.4], [-75.4, 57], [-80.6, 57]], 17, 24.8, dark)
  mark('terrace')

  // Truss under the open ends of the terrace and the upper deck.
  if (detail) for (const [c, sgn] of [[cW, 1], [cE, -1]] as [Cut, number][]) {
    const q = c.r.d, off: XY = [q[1] * 0.14 * sgn, -q[0] * 0.14 * sgn]
    const g = (t: number, z: number): V3 => { const p = pt(c, t); return [p[0] + off[0] * 1.2, p[1] + off[1] * 1.2, z] }
    bar(pale, g(c.tR + 9.5, 12.5), g(c.tR + 9.5, 27.9), 0.4, 0.4, true); bar(pale, g(c.tR + 1, 14), g(c.tL - 0.5, 14), 0.25, 0.25, true); bar(pale, g(c.tR + 1, 14), g(c.tL - 0.3, 25.2), 0.22, 0.22, true)
    const n = 4; for (let i = 0; i < n; i++) { const t0 = c.tR + 3 + ((c.tL - c.tR - 4) * i) / n, t1 = c.tR + 3 + ((c.tL - c.tR - 4) * (i + 1)) / n; bar(pale, g(t0, 14), g(t1, 14.4 + 0.58 * (t1 - c.tR - 1)), 0.16, 0.16, true) }
    bar(pale, g(c.tL, 16.9), g(c.tO - 0.6, 16.4), 0.22, 0.22, true); bar(pale, g(c.tL, 13.6), g(c.tO - 0.6, 14.9), 0.2, 0.2, true)
    for (let i = 0; i < 3; i++) { const w = (c.tO - 0.6 - c.tL) / 3; bar(pale, g(c.tL + w * i, 13.7 + 0.4 * i), g(c.tL + w * (i + 1), 16.7 - 0.15 * i), 0.15, 0.15, true) }
  }
  // The deck on the plaza side, a storey lower (lidar 10.7 m), with stairs and canopies.
  block(green, [[-97.3, 9.8], [-97.6, 2.7], [-97.5, -4.6], [-96.8, -15.3], [-89.6, -15.3], [-89, 19.7], [-96.9, 19.7]], 0, 10.6, null)
  capPoly(pale, ccw([[-97.3, 9.8], [-97.6, 2.7], [-97.5, -4.6], [-96.8, -15.3], [-89.6, -15.3], [-89, 19.7], [-96.9, 19.7]]), 10.6, true)
  if (detail) {
    const edge: XY[] = [[-89.9, -15.1], [-96.65, -15.1], [-97.35, -4.6], [-97.45, 2.7], [-97.15, 9.8], [-96.75, 19.5], [-89.4, 19.5]]
    for (let i = 0; i < edge.length - 1; i++) { for (const z of [11.2, 11.7]) bar(green, up(edge[i], z), up(edge[i + 1], z), 0.1, 0.1, true); bar(green, up(edge[i], 10.5), up(edge[i], 11.7), 0.12, 0.12, true) }
    for (const y of [-10, 14]) { obox(green, [-93.4, y], [0, 1], 1.8, 1.3, 10.5, 11.9, green, false); for (const a of [-2.3, 2.3]) for (const b of [-1.7, 1.7]) bar(green, [-93.4 + b, y + a, 10.5], [-93.4 + b, y + a, 13.6], 0.13); obox(dark, [-93.4, y], [0, 1], 2.7, 2, 13.5, 13.75) }
    const wd: XY[] = [[-97.3, 9.8], [-97.6, 2.7], [-97.5, -4.6], [-96.8, -15.3]]
    for (let i = 0; i < 3; i++) for (const m of [0.27, 0.73]) { const L = Math.hypot(wd[i + 1][0] - wd[i][0], wd[i + 1][1] - wd[i][1]); plate(win, wallFrame(wd[i], 0, [wd[i + 1][0] - wd[i][0], wd[i + 1][1] - wd[i][1]]), rect(L * m - 1.3, L * m + 1.3, 3.3, 5.6), 0, 0.09, true) }
  }
  // Brick blocks under the left-field corner (lidar 5.9 and 5.6 m).
  block(brick, [[-64.4, 79.3], [-54, 79.3], [-54, 86], [-64.4, 85.8]], 0, 6.2, dark); block(brick, [[-43, 79.3], [-36.4, 79.3], [-36.4, 86.4], [-43, 86.3]], 0, 5.7, pale)
  if (detail) { for (const x of [-77, -71.5, -66.8, -51, -46.5]) plate(win, wallFrame([x, 79.2], 0, [-1, 0]), rect(-1.7, 1.7, 3, 6.6), 0, 0.09, true) }
  mark('west')

  // ---- Light rigs (1988): posts, round arches, lamp banks, long braces ---------
  const bt = (c: Cut) => c.tR + 10
  for (const [s0, s1, n] of RIGS) {
    const post = even(s0, s1, detail ? n - 1 : n - 2), w = detail ? 0.3 : 0.5
    const W3 = (s: number, z: number, d = 0): V3 => { const c = cut(s); return up(pt(c, bt(c) + d), z) }
    for (const s of post) {
      const c = cut(s)
      bar(pale, W3(s, 29.2), W3(s, 40.5), w, w, detail)
      if (!detail) { bar(pale, W3(s, 37), up(pt(c, c.tL - 0.7), 27.95), 0.45); continue }
      bar(pale, W3(s, 38, 0.1), W3(s, 32.4, 3.6), w * 0.75); bar(pale, W3(s, 32.4, 3.6), up(pt(c, c.tL + 0.3), 27.95), w * 0.75, w * 0.75, true)
      if (detail) { bar(pale, W3(s, 31.4), W3(s, 32.4, 3.6), 0.16); bar(pale, W3(s, 35.4), W3(s, 34.6, 2.1), 0.14); bar(pale, W3(s, 29.4, 0), W3(s, 32.4, 3.6), 0.14) }
    }
    for (let i = 0; i < post.length - 1; i++) {
      const a = W3(post[i], 0), b = W3(post[i + 1], 0), seg = detail ? 8 : 3
      const q = (g: number, z: number): V3 => [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g, z]
      const arc = even(0, Math.PI, seg).map((t) => q(0.5 - 0.5 * Math.cos(t), 34.4 + 3.1 * Math.sin(t)))
      for (let j = 0; j < seg; j++) bar(pale, arc[j], arc[j + 1], detail ? 0.19 : 0.4)
      bar(pale, q(0, 37.8), q(1, 37.8), detail ? 0.2 : 0.4, detail ? 0.35 : 0.5)
    }
    // the lamp bank, tipped to the field
    const A = W3(s0, 0), B = W3(s1, 0), L = Math.hypot(B[0] - A[0], B[1] - A[1]), f0 = wallFrame([B[0], B[1]], 38.1, [A[0] - B[0], A[1] - B[1]])
    const toF = sub(f0(0, 0, 1), f0(0, 0, 0)), mid = cut((s0 + s1) / 2), sg = toF[0] * mid.r.d[0] + toF[1] * mid.r.d[1] < 0 ? 1 : -1
    const f: Frame = (u, v, wd) => f0(u, v, wd * sg)
    if (!detail) { block(pale, [f(-0.5, 0, -1), f(L + 0.5, 0, -1), f(L + 0.5, 0, 0.9), f(-0.5, 0, 0.9)].map((q) => [q[0], q[1]] as XY), 38.1, 40.9, pale, true); face(lamp, [f(0, 0.3, 0.98), f(L, 0.3, 0.98), f(L, 2.5, 0.98), f(0, 2.5, 0.98)], mul(toF, sg)); continue }
    for (const v of [0, 1.35, 2.7]) bar(pale, f(-0.5, v, 0.5), f(L + 0.5, v, 0.5), 0.17, 0.17, true)
    for (const s of post) for (const v of [0.2, 2.4]) bar(pale, W3(s, 38.1 + v), W3(s, 38.1 + v, -0.5), 0.16)
    const nl = Math.round(L / 1.35)
    for (let i = 0; i < nl; i++) for (const v of [0.72, 2.05]) {
      const u = 0.3 + ((L - 0.6) * i) / (nl - 1), hx = (g: number, r: number, d: number): V3 => f(u + r * Math.cos(g), v + r * Math.sin(g) - d * 0.2, 0.62 + d)
      const q = even(0, 2 * Math.PI, 5).slice(0, 5), e0 = f(u, v + 0.1, 0.5), z = [0, 0]
      face(lamp, q.map((g) => hx(g, 0.42, 0.55)), add(mul(toF, sg), [0, 0, -0.2]))
      const N = q.map((g) => unit(sub(hx(g, 1, 0), hx(g, 0, 0.3))))
      for (let j = 0; j < 5; j++) { const m = (j + 1) % 5; pale.tri(hx(q[j], 0.42, 0.55), hx(q[m], 0.42, 0.55), e0, z, z, z, [N[j], N[m], N[j]]) }
    }
  }
  // the service walkway that ties the rigs of a wing together
  for (const [s0, s1] of [[0.6, 103], [186, 276.6]]) {
    const q = even(s0, s1, detail ? 14 : 5).map((s) => { const c = cut(s); return pt(c, bt(c) + 0.35) })
    for (let i = 0; i < q.length - 1; i++) { bar(pale, up(q[i], 31.2), up(q[i + 1], 31.2), 0.7, 0.35, true); if (detail) { bar(pale, up(q[i], 32.3), up(q[i + 1], 32.3), 0.1); bar(pale, up(q[i], 29.2), up(q[i], 32.3), 0.18, 0.18, true) } }
  }
  mark('rigs')

  // ---- The bleachers -----------------------------------------------------------
  const rad = Math.PI / 180
  const B = (deg: number): { r: Ray; t1: number; t2: number } => { const r: Ray = { o: HOME, d: [Math.cos(deg * rad), Math.sin(deg * rad)] }; return { r, t1: rayHit(r.o, r.d, FB)!, t2: rayHit(r.o, r.d, OB)! } }
  type BC = ReturnType<typeof B>
  // bearings of the outline's bends round the corner of Waveland and Sheffield
  const OBA = OB.slice(5, 11).map((p) => Math.atan2(p[1] - HOME[1], p[0] - HOME[0]) / rad)
  /** One zone: `top` lists the section from the street side to the field wall, `mats` its materials. */
  const zone = (c: BC[], isle: boolean[], top: (c: BC) => XY[], mats: (Part | 'seat')[], cap: Part, deckRim = 1.1) => {
    const deck = (b: BC) => top(b)[0][1]
    const sec = (k: number): XY[] => { const b = c[k], { t1, t2 } = b, d = deck(b); return [[t1, 0], [t2, 0], [t2, 6.3], [t2, d + deckRim], [t2 - 0.2, d + deckRim], [t2 - 0.2, d], ...top(b).slice(1), [t1 + 0.5, 4.2], [t1, 4.2], [t1, 3.6]] }
    const n = sec(0).length, m = mats.length
    sweep(c.map((x) => x.r), sec, (k, e) => (e === 0 ? null : e === 1 ? brick : e < 5 ? green : e < 5 + m ? (mats[e - 5] === 'seat' ? (isle[k] ? pale : green) : (mats[e - 5] as Part)) : e === n - 1 ? green : e === n - 2 ? brick : green), cap)
  }
  const zc = (a: number, b: number, w: number) => { const q = detail ? blocks(a, b, w, 0.55) : { at: even(a, b, Math.max(2, Math.round((a - b) / 6))), isle: [] as boolean[] }; return { c: q.at.map((x) => x), isle: q.isle } }
  // `blocks` counts upwards, so the bearings are given as 180 minus the angle
  const zoneCuts = (a: number, b: number) => { const q = zc(180 - a, 180 - b, 3.6), at = detail ? q.c : even(180 - a, 180 - b, Math.max(2, Math.round((a - b) / 6))); return { c: at.map((x) => B(180 - x)), isle: detail ? q.isle : at.map(() => false) } }
  const bend = (z: { c: BC[]; isle: boolean[] }, a: number, b: number) => { for (const g of OBA) if (g < a && g > b) { const x = B(g), i = z.c.findIndex((c) => Math.atan2(c.r.d[1], c.r.d[0]) / rad < g); z.c.splice(i, 0, x); z.isle.splice(i, 0, z.isle[i - 1]) } return z }
  const steps = (t0: number, z0: number, t1: number, z1: number, n: number): XY[] => rake([[t0, z0], [t1, z1]], detail ? [n] : null)
  const seatMats = (n: number): 'seat'[] => Array(detail ? 2 * n : 1).fill('seat')
  { // left-field corner: walkways, no benches
    const c = even(97.2, 83, detail ? 5 : 3).map(B)
    zone(c, [], (b) => [[0, 7.7], [b.t1 + 7.5, 7.7], [b.t1 + 2.6, 6.1], [b.t1 + 0.5, 6.1]], [pale, pale, pale, green], brick)
  }
  { const z = zoneCuts(83, 57); zone(z.c, z.isle, (b) => { const D = Math.min(12.4, b.t2 - b.t1 - 2.6); return [[0, 7.7], [b.t1 + D + 0.3, 7.7], [b.t1 + D + 0.3, 10.7], [b.t1 + D, 10.7], ...steps(b.t1 + 0.5, 4.5, b.t1 + D, 9.8, 9)] }, [pale, green, green, green, ...seatMats(9), green], green) }
  { // batter's eye: juniper ledge, dark panels, a shelf, the windows of the lounge
    const c = [57, 54, ...OBA.filter((g) => g > 45.1), 45].map(B)
    zone(c, [], (b) => [[0, 7.7], [b.t1 + 14, 7.7], [b.t1 + 14, 9.9], [b.t1 + 7.4, 9.9], [b.t1 + 7.4, 9.0], [b.t1 + 7.4, 7.9], [b.t1 + 7.4, 7.7], [b.t1 + 4.8, 7.3], [b.t1 + 4.8, 4.6], [b.t1 + 0.5, 4.6]], [pale, green, dark, green, win, green, green, dark, green, green], green)
  }
  { const z = bend(zoneCuts(45, 36.5), 45, 36.5); zone(z.c, z.isle, (b) => [[0, 7.7], [b.t1 + 14, 7.7], [b.t1 + 14, 10.7], [b.t1 + 9.2, 10.7], ...steps(b.t1 + 0.5, 4.5, b.t1 + 9.2, 8.6, 7)], [pale, green, dark, green, ...seatMats(7), green], green) }
  { const z = zoneCuts(36.5, 17.8); zone(z.c, z.isle, (b) => { const D = Math.min(13.6, b.t2 - b.t1 - 2.4); return [[0, 11.1], [b.t1 + D, 11.1], ...steps(b.t1 + 0.5, 4.5, b.t1 + D, 10.6, 10)] }, [pale, green, ...seatMats(10), green], green, 1.2) }
  { // right-field corner: the terraces under the video board
    const c: BC[] = [B(17.8), { r: { o: [0, -18.3], d: [1, 0] }, t1: 81.8, t2: 92.5 }]
    zone(c, [], (b) => [[0, 8.6], [b.t1 + 4, 8.6], [b.t1 + 4, 7.6], [b.t1 + 0.5, 7.6]], [pale, green, green, green], green, 1.2)
  }
  { // upper centre-field block below the scoreboard
    const z = zoneCuts(52.5, 38.5), N = 9, c = z.c
    const sec = (k: number): XY[] => { const t = c[k].t1; return [[t + 8.9, 6.5], [t + 24.6, 6.5], [t + 24.6, 15.9], [t + 24.3, 15.9], ...rake([[t + 9.2, 10.7], [t + 24.3, 15]], detail ? [N] : null), [t + 9.2, 11.2], [t + 8.9, 11.2]] }
    if (detail) for (let i = 0; i < c.length - 1; i++) for (const z of [11.9, 13.9]) { const q = (x: BC) => up([x.r.o[0] + x.r.d[0] * (x.t1 + 24.66), x.r.o[1] + x.r.d[1] * (x.t1 + 24.66)], z); bar(green, q(c[i]), q(c[i + 1]), 0.3, 0.3, i === 0 || i === c.length - 2) }
    const n = sec(0).length
    sweep(c.map((x) => x.r), sec, (k, e) => (e === 0 ? null : e === 1 ? dark : e < 4 || e > n - 4 ? green : z.isle[k] ? pale : green), green)
  }
  mark('bleachers')
  // The walkway stands of the corner deck: two curved roofs over glazed counters.
  for (const [a0, a1] of [[56, 48.8], [47.2, 42]]) {
    const q = even(a0, a1, detail ? 4 : 2).map(B), d0 = (b: BC) => b.t2 - 9.5, d1 = (b: BC) => b.t2 - 4.6
    const P = (b: BC, t: number): XY => [b.r.o[0] + b.r.d[0] * t, b.r.o[1] + b.r.d[1] * t]
    for (let i = 0; i < q.length - 1; i++) {
      const u = q[i], v = q[i + 1]
      block(win, [P(u, d0(u) + 0.6), P(u, d1(u) - 0.7), P(v, d1(v) - 0.7), P(v, d0(v) + 0.6)], 7.6, 11, null)
      block(pale, [P(u, d0(u)), P(u, d1(u)), P(v, d1(v)), P(v, d0(v))], 11, 11.35, pale, true)
    }
  }
  if (detail) {
    // rail posts on the deck's edge, the elevator box and stair boxes, foul poles
    const e = even(97, 18, 52).map(B); for (let i = 0; i < e.length; i++) { const b = e[i], z = 97 - (79 * i) / 52 < 36.5 ? 12.3 : 8.8; const p = (t: number): XY => [b.r.o[0] + b.r.d[0] * t, b.r.o[1] + b.r.d[1] * t]; bar(green, up(p(b.t2 - 0.1), z - 0.1), up(p(b.t2 - 0.1), z + 0.5), 0.1); if (i) { const g = e[i - 1]; bar(green, up([g.r.o[0] + g.r.d[0] * (g.t2 - 0.1), g.r.o[1] + g.r.d[1] * (g.t2 - 0.1)], z + 0.5), up(p(b.t2 - 0.1), z + 0.5), 0.1) } }
  }
  block(green, [[85, 38.2], [89.6, 38.2], [89.6, 42.6], [85, 42.6]], 10.9, 15.1, dark)
  for (const p of [[-36.9, 77.2], [82.4, -18.6]] as XY[]) bar(pale, up(p, 3), up(p, 27.4), detail ? 0.3 : 0.5, detail ? 0.3 : 0.5, true)
  // The gate at Waveland and Sheffield: dark glazing under a band with its name.
  {
    const q = [52, ...OBA, 41].map(B)
    for (let i = 0; i < q.length - 1; i++) {
      const u = q[i], v = q[i + 1], P = (b: BC, d: number): XY => [b.r.o[0] + b.r.d[0] * (b.t2 + d), b.r.o[1] + b.r.d[1] * (b.t2 + d)]
      face(win, [up(P(u, 0.09), 0.9), up(P(v, 0.09), 0.9), up(P(v, 0.09), 4.7), up(P(u, 0.09), 4.7)], [u.r.d[0], u.r.d[1], 0])
      face(dark, [up(P(u, 0.09), 4.8), up(P(v, 0.09), 4.8), up(P(v, 0.09), 6.2), up(P(u, 0.09), 6.2)], [u.r.d[0], u.r.d[1], 0])
      if (detail) { bar(green, up(P(u, 0.12), 0), up(P(u, 0.12), 4.8), 0.16); bar(green, up(P(u, 0.12), 2.9), up(P(v, 0.12), 2.9), 0.1) }
    }
  }
  mark('deck')

  // ---- The scoreboard (1937) ---------------------------------------------------
  {
    const fa: XY = [67, 80.3], fb: XY = [82.9, 65.4], m = mixP(fa, fb, 0.5), Lf = Math.hypot(fb[0] - fa[0], fb[1] - fa[1])
    const u: XY = [(fb[0] - fa[0]) / Lf, (fb[1] - fa[1]) / Lf], bk: XY = [-u[1], u[0]], hw = 11.45, z0 = 18.9, z1 = 27.2, dp = 4.6
    const G = (s: number, d: number): XY => [m[0] + u[0] * s + bk[0] * d, m[1] + u[1] * s + bk[1] * d]
    // plan: flat face, short square cheeks, a shallow curve behind
    const seg = detail ? 14 : 8, arc = even(-1, 1, seg).map((a) => G(a * hw, 1.7 + (dp - 1.7) * (1 - a * a)))
    const plan: XY[] = [G(-hw, 0), G(hw, 0), ...[...arc].reverse()]
    face(green, [up(G(-hw, 0), z0), up(G(hw, 0), z0), up(G(hw, 0), z1), up(G(-hw, 0), z1)], [-bk[0], -bk[1], 0])
    for (const [p, q, mt] of [[G(-hw, 0), arc[0], green], [G(hw, 0), arc[seg], green], ...arc.slice(1).map((q, i) => [arc[i], q, pale])] as [XY, XY, Part][]) { const c = mixP(p, q, 0.5); face(mt, [up(p, z0), up(q, z0), up(q, z1), up(p, z1)], [c[0] - G(0, 1)[0], c[1] - G(0, 1)[1], 0]) }
    capPoly(brick, ccw(plan), z1, true); capPoly(dark, ccw(plan), z0, false)
    for (const s of detail ? [-10, -5, 0, 5, 10] : [-9, 9]) for (const d of [0.7, 2]) bar(green, up(G(s, d), 14), up(G(s, d), z0 + 0.05), detail ? 0.45 : 0.7)
    if (detail) for (let i = 0; i < 4; i++) { const s = -10 + i * 5; bar(green, up(G(s, 0.7), z0 - 0.3), up(G(s + 5, 0.7), z0 - 1.9 + (i % 2)), 0.16) }
    {
      // the club's pennant on the curved back
      const curve = (s: number): { p: XY; n: XY } => { const a = Math.max(-1, Math.min(1, s / hw)), p = G(-s, 1.7 + (dp - 1.7) * (1 - a * a)), sl = (2 * (dp - 1.7) * a) / hw, l = Math.hypot(1, sl); return { p, n: [(bk[0] - u[0] * sl) / l, (bk[1] - u[1] * sl) / l] } }
      const bf: Frame = (x, v, w) => { const c = curve(x); return [c.p[0] + c.n[0] * (w + 0.05), c.p[1] + c.n[1] * (w + 0.05), z0 + v] }
      const cell = (p: Part, pts: Pt[], w: number) => { const q = [...pts]; const c = curve(q.reduce((a, b) => a + b[0], 0) / q.length); face(p, q.map(([x, v]) => bf(x, v, w)), [c.n[0], c.n[1], 0]) }
      // edges of the flag at x, from its staff at the left to the two tails
      const topE = (x: number) => 7.35 - 0.05 * (x + 6.6), botE = (x: number) => 1.0 + 0.1 * (x + 6)
      const xs = even(-5.9, 3.1, detail ? 9 : 4)
      const draw = (p: Part, g: number, w: number) => {
        for (let i = 0; i < xs.length - 1; i++) cell(p, [[xs[i], botE(xs[i]) - g], [xs[i + 1], botE(xs[i + 1]) - g], [xs[i + 1], topE(xs[i + 1]) + g], [xs[i], topE(xs[i]) + g]], w)
        const x = 3.1, my = 4.35
        cell(p, [[x, my - g * 0.5], [4.4 + g, my - 0.001], [4.4 + g, topE(4.4) + g], [x, topE(x) + g]].map((q) => q as Pt), w); cell(p, [[4.4 + g, my + 0.1], [7.2 + g * 2, 6.55 + g], [4.4 + g, topE(4.4) + g]], w)
        cell(p, [[x, botE(x) - g], [4.4 + g, botE(4.4) - g], [4.4 + g, my], [x, my + g * 0.5]], w); cell(p, [[4.4 + g, botE(4.4) - g], [7.2 + g * 2, 2.5 - g], [4.4 + g, my - 0.1]], w)
      }
      if (detail) draw(brick, 0.14, 0.04)
      draw(dark, 0, 0.12)
      const edge = [bf(-5.9, 0.85, -0.05), bf(-5.9, 0.85, 0.12), bf(-5.9, 7.5, 0.12), bf(-5.9, 7.5, -0.05)]
      for (const g of [1, -1]) face(brick, edge, [u[0] * g, u[1] * g, 0])
      if (detail) for (let i = 0; i < xs.length - 1; i++) face(dark, [bf(xs[i], topE(xs[i]), -0.05), bf(xs[i + 1], topE(xs[i + 1]), -0.05), bf(xs[i + 1], topE(xs[i + 1]), 0.12), bf(xs[i], topE(xs[i]), 0.12)], [0, 0, 1])
      bar(pale, bf(-5.93, 0.7, 0.08), bf(-6.3, 7.8, 0.08), 0.26, 0.26, true)
      if (!detail) for (const [x0, x1, y0, y1] of [[-4.6, 1.8, 2.4, 4.6], [-4, 1.2, 5.3, 6.3]]) for (const g of [0, 0.5]) { const a = x0 + (x1 - x0) * g, e = a + (x1 - x0) / 2; cell(pale, [[a, y0], [e, y0], [e, y1], [a, y1]], 0.22) }
      if (detail) { text(pale, shift(bf, 0.2), 'CHICAGO', -1.3, 5.35, { h: 0.95, sw: 0.24, gap: 0.42, sx: 0.98, depth: 0.09 }); text(pale, shift(bf, 0.2), 'CUBS', -1.3, 2.35, { h: 2.1, sw: 0.6, gap: 0.4, sx: 1.02, depth: 0.09 }) }
    }
    // the clock on its rounded base, the mast with the yard
    const f = wallFrame(G(0, 0), 0, u), circ = (x: number, y: number, r: number, n: number): Pt[] => even(0, 2 * Math.PI, n).slice(0, n).map((a) => [x + r * Math.cos(a), y + r * Math.sin(a)] as Pt)
    const cz = z1 + 1.55
    plate(green, f, [[-2.3, z1 - 0.05], [2.3, z1 - 0.05], [2.1, z1 + 0.6], [1.2, z1 + 0.95], [-1.2, z1 + 0.95], [-2.1, z1 + 0.6]], -0.5, -0.03, false)
    plate(green, f, circ(0, cz, 1.55, detail ? 20 : 10), -0.6, 0.05, false)
    const rear = (p: Part, o: Pt[], w: number) => { const n = sub(f(0, 0, 0), f(0, 0, 1)); for (let i = 1; i < o.length - 1; i++) face(p, [f(o[0][0], o[0][1], w), f(o[i][0], o[i][1], w), f(o[i + 1][0], o[i + 1][1], w)], n) }
    rear(brick, circ(0, cz, 1.55, detail ? 20 : 10), -0.6); rear(brick, [[-2.3, z1 - 0.05], [2.3, z1 - 0.05], [2.1, z1 + 0.6], [1.2, z1 + 0.95], [-1.2, z1 + 0.95], [-2.1, z1 + 0.6]], -0.5)
    if (detail) {
      strokes(pale, [[...circ(0, cz, 1.47, 20), [1.47, cz]]], { width: 0.12, depth: 0.08, place: shift(f, 0.05) })
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; plate(pale, shift(f, 0.05), circ(1.2 * Math.cos(a), cz + 1.2 * Math.sin(a), 0.09, 6), 0, 0.07, true) }
    } else plate(pale, shift(f, 0.05), circ(0, cz, 1.1, 8), 0, 0.07, true)
    // hands at ten past ten, the way clocks are shown; no time was meant
    for (const [a, l] of [[150, 0.8], [30, 1.1]]) { const q = (r: number, w: number): Pt => [r * Math.cos(a * rad) - w * Math.sin(a * rad), cz + r * Math.sin(a * rad) + w * Math.cos(a * rad)]; plate(detail ? pale : green, shift(f, 0.12), [q(-0.2, -0.07), q(l, -0.05), q(l, 0.05), q(-0.2, 0.07)], 0, 0.07, true) }
    const pole = G(0.4, 2.2)
    bar(pale, up(pole, z1 - 0.05), up(pole, 40.4), detail ? 0.22 : 0.4, detail ? 0.22 : 0.4, true)
    const y0 = 34.6, ya: V3 = [pole[0] - u[0] * 3.8, pole[1] - u[1] * 3.8, y0], yb: V3 = [pole[0] + u[0] * 3.8, pole[1] + u[1] * 3.8, y0]
    bar(pale, ya, yb, detail ? 0.18 : 0.35, detail ? 0.18 : 0.35, true)
    if (detail) {
      for (const e of [ya, yb]) { bar(pale, [(pole[0] * 0.35 + e[0] * 0.65), (pole[1] * 0.35 + e[1] * 0.65), y0], up(pole, 36.4), 0.05); bar(pale, e, [e[0], e[1], z1], 0.04) }
      // three strings of club flags in standings order; the order changes daily, so they stay plain
      const n3: V3 = [-bk[0], -bk[1], 0]
      const flag = (o: V3, w: number, h: number, p: Part) => { for (const g of [1, -1]) face(p, [o, [o[0] + u[0] * w, o[1] + u[1] * w, o[2] - h * 0.3], [o[0] + u[0] * w * 0.95, o[1] + u[1] * w * 0.95, o[2] - h * 0.65], [o[0], o[1], o[2] - h]], mul(n3, g)) }
      ;[ya, up(pole, y0), yb].forEach((o, i) => { for (let j = 0; j < 5; j++) flag([o[0] + u[0] * 0.14, o[1] + u[1] * 0.14, y0 - 0.4 - j * 0.98], 1.1, 0.7, [dark, brick, pale][(i + j) % 3]) })
      flag([pole[0] + u[0] * 0.14, pole[1] + u[1] * 0.14, 40.1], 1.7, 1.2, brick)
      // lamps on the top edge
      for (const s of [-10.6, -7.6, -4.4, 4.4, 7.6, 10.6]) { bar(pale, up(G(s, 0.4), z1 - 0.05), up(G(s, -0.5), z1 + 0.55), 0.1); obox(pale, G(s, -0.6), u, 0.42, 0.24, z1 + 0.45, z1 + 0.72) }
      // the face: fixed lettering and rules only; club names and numbers are hung by hand, so left empty
      const t0 = shift(f, 0.03)
      text(pale, t0, 'NATIONAL', -5.1, z1 - 1.12, { h: 0.78, sw: 0.17, gap: 0.2, sx: 0.9, depth: 0.07 }); text(pale, t0, 'AMERICAN', 5.0, z1 - 1.12, { h: 0.78, sw: 0.17, gap: 0.2, sx: 0.9, depth: 0.07 })
      const small = (s: string, x: number, y: number, h = 0.36) => text(pale, t0, s, x, y, { h, sw: h * 0.2, gap: 0.2, sx: 0.9, depth: 0.07 })
      small('UMPIRES', 0, z1 - 1.5, 0.42); small('BATTER', 0, z1 - 3.05, 0.46); small('BALL', -1.25, z1 - 5.0, 0.28); small('STRIKE', 1.25, z1 - 5.0, 0.28); small('OUT', 0, z1 - 6.5, 0.28)
      for (const [x, y] of [[-0.3, 3.9], [0.3, 3.9], [-1.25, 5.8], [1.25, 5.8], [0, 7.3]]) plate(dark, t0, rect(x - 0.24, x + 0.24, z1 - y - 0.36, z1 - y + 0.36), 0, 0.07, true)
      for (const e of [-1, 1]) {
        const x0 = e < 0 ? -10.9 : 2.3, x1 = x0 + 8.6, top = z1 - 1.4, h = 0.505, col = x0 + 4.55, cw = 0.4
        for (let r = 0; r <= 6; r++) plate(r === 6 ? brick : pale, shift(t0, 0.07), rect(x0, x1, top - r * 2 * h - 0.035, top - r * 2 * h + 0.035), 0, 0.07, true)
        for (const c of [0, 3, 6, 9, 10]) plate(pale, shift(t0, 0.07), rect(col + c * cw - 0.03, col + c * cw + 0.03, top - 12 * h, top), 0, 0.08, true)
        for (let r = 0; r < 12; r++) plate(dark, t0, rect(col + 0.06, x1 - 0.1, top - (r + 1) * h + 0.07, top - r * h - 0.07), 0, 0.065, true)
        small('SP', x0 + 0.3, z1 - 7.95, 0.27); small('RP', x0 + 1.15, z1 - 7.95, 0.27); small('INNING', x0 + 2.9, z1 - 7.95, 0.27)
        for (let c = 0; c < 10; c++) small(String(c + 1), col + (c + 0.5) * cw, z1 - 7.95, 0.27)
      }
    } else {
      for (const [s0, s1] of [[-10.6, -2.2], [2.2, 10.6]]) for (const [a, b] of [[19.6, 22.4], [22.8, 25.6]]) plate(dark, f, rect(s0, s1, a, b), 0, 0.08, true)
    }
  }
  mark('scoreboard')

  // ---- The video boards (2015) ---------------------------------------------------
  const board = (a: XY, b: XY, depth: number, z0: number, z1: number, legs: number) => {
    // a to b runs left to right as seen from the field
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = wallFrame(a, 0, [b[0] - a[0], b[1] - a[1]]), g = (u: number, w: number): XY => { const p = f(u, 0, w); return [p[0], p[1]] }
    const bev = depth * 0.35
    block(pale, [g(0, 0), g(L, 0), g(L, -depth + bev), g(L - bev, -depth), g(bev, -depth), g(0, -depth + bev)], z0, z1, dark, true)
    plate(dark, f, rect(0.35, L - 0.35, z0 + 0.4, z1 - 0.4), 0, 0.09, true)
    for (let i = 0; i < legs; i++) for (const w of [-0.8, -depth + 0.8]) bar(green, up(g(1.5 + ((L - 3) * i) / (legs - 1), w), 7), up(g(1.5 + ((L - 3) * i) / (legs - 1), w), z0 + 0.05), detail ? 0.55 : 0.8)
    if (!detail) return
    const back = wallFrame(g(L - bev, -depth), 0, [a[0] - b[0], a[1] - b[1]]), LB = L - 2 * bev, rows = 5
    for (let i = 0; i <= rows; i++) { const z = z0 + 0.22 + ((z1 - z0 - 0.44) * i) / rows; bar(green, back(0, z, 0.05), back(LB, z, 0.05), 0.24, 0.24, true); for (const [p, q] of [[g(0, -depth + bev), g(bev, -depth)], [g(L, -depth + bev), g(L - bev, -depth)], [g(0, -0.08), g(0, -depth + bev)], [g(L, -0.08), g(L, -depth + bev)]]) bar(green, up(p, z), up(q, z), 0.2, 0.2, true) }
    for (let i = 0; i <= 4; i++) bar(green, back((LB * i) / 4, z0 - 0.06, 0.08), back((LB * i) / 4, z1 + 0.06, 0.08), 0.24, 0.24, true)
  }
  board([5.4, 84.6], [34.6, 84.6], 3.6, 13, 27.2, 5)
  board([88.3, 4.6], [88.3, -17.6], 3.9, 10.9, 21.7, 4)
  mark('boards')

  // ---- The marquee (1934) at Clark and Addison ------------------------------------
  {
    const c = cut(140), n: XY = c.r.d, right: XY = [-n[1], n[0]], W = 12.2, zb = 8.05, H = 8.1, p0 = pt(c, c.tO + 1.35)
    const f0 = wallFrame(p0, zb, right), hw = W / 2, top = (u: number) => 6.95 + 1.15 * Math.cos((u / 4.75) * (Math.PI / 2))
    const ar = even(4.75, -4.75, detail ? 14 : 6).map((u) => [u, top(u)] as Pt)
    const out: Pt[] = [[-hw, 0], [hw, 0], [hw, 4.75], [5.45, 4.95], [5.45, 5.7], [4.95, 6.2], ...ar, [-4.95, 6.2], [-5.45, 5.7], [-5.45, 4.95], [-hw, 4.75]]
    void H
    plate(red, f0, out, -0.75, 0, false)
    const o2 = ccw(out as XY[]), nb: V3 = [-n[0], -n[1], 0]; fill(red, o2.map(([u, v]) => f0(u, v, -0.75)), o2, nb)
    plate(dark, f0, rect(-5.35, 5.35, 1.95, 4.1), 0, 0.09, true)
    for (const u of detail ? [-5, -1.7, 1.7, 5] : [-4.5, 4.5]) for (const v of detail ? [1.2, 4.4] : [3]) bar(green, f0(u, v, -0.7), f0(u, v, -1.5), detail ? 0.25 : 0.5)
    const o = (h: number, sw: number) => ({ h, sw, gap: 0.26, sx: 0.95, depth: 0.09 })
    if (detail) {
      text(pale, f0, 'CHICAGO CUBS', 0, 4.42, o(0.95, 0.2)); text(pale, f0, 'HOME OF', 0, 5.72, { ...o(0.5, 0.11), gap: 0.4 })
      const arcF: Frame = (u, v, w) => f0(u, v + 1.0 * Math.cos((u / 4.75) * (Math.PI / 2)), w)
      text(pale, arcF, 'WRIGLEY FIELD', 0, 5.72, o(0.92, 0.18))
      // neon lines: the crest, the scrolls at its shoulders, the rules over and under the panel
      const crest = ar.map(([u, v]) => [u * 0.985, v - 0.13] as Pt)
      const scroll = (e: number): Pt[] => [[e * 5.95, 4.6], [e * 5.3, 4.78], [e * 5.3, 5.6], [e * 5.12, 5.85], [e * 4.92, 5.78], [e * 4.95, 5.6], [e * 5.08, 5.62]]
      strokes(pale, [crest, scroll(1), scroll(-1), [[-5.95, 1.72], [5.95, 1.72]], [[-5.95, 1.55], [5.95, 1.55]]], { width: 0.08, depth: 0.075, place: f0 })
    } else {
      const lt = (s: string, v: number, h: number) => letters(pale, s, (u, w) => f0(u, w, 0.08), [n[0], n[1], 0], -textWidth(s, h) / 2, v, h)
      lt('CHICAGO CUBS', 4.42, 0.95); lt('HOME OF', 5.75, 0.45); lt('WRIGLEY FIELD', 6.4, 0.75)
    }
  }
  if (detail) {
    // the fixed signs on the steelwork: gate numbers and the two banners with arrows (photos of Nov 2025)
    const onRing = (s: number): Frame => { let k = 0; while (k < NB - 1 && ring[k + 1].s < s) k++; const A = ring[k], B1 = ring[k + 1], a = pt(A, A.tO), b = pt(B1, B1.tO), L = Math.hypot(b[0] - a[0], b[1] - a[1]); const f = wallFrame(a, 0, [b[0] - a[0], b[1] - a[1]]); return (u, v, w) => f(L / 2 + u, v, w) }
    for (const [s, dz] of [[136.4, 0.25], [144.6, 0]]) { const f0 = onRing(s), f: Frame = (u, v, w) => f0(u, v - dz, w); plate(green, f, rect(-0.5, 0.5, 7.3, 8.85), 0, 0.09); text(pale, shift(f, 0.09), 'GATE', 0, 8.45, { h: 0.26, sw: 0.06, gap: 0.2, sx: 0.9, depth: 0.07 }); text(pale, shift(f, 0.09), '3', 0, 7.6, { h: 0.68, sw: 0.15, depth: 0.07 }) }
    for (const [s, l1, e] of [[129.5, 'GATES 4&5', -1], [150.5, 'GATES 1&2', 1]] as [number, string, number][]) {
      const f = onRing(s); plate(green, f, rect(-2.5, 2.5, Z.beam + 0.02, Z.beam + 1.35), -0.1, 0.09, false); text(pale, shift(f, 0.09), l1, 0, Z.beam + 0.62, { h: 0.55, sw: 0.12, gap: 0.24, sx: 1, depth: 0.07 })
      const y = Z.beam + 0.33; plate(pale, shift(f, 0.09), [[-2 * e, y - 0.14], [1.8 * e, y - 0.14], [1.8 * e, y - 0.24], [2.2 * e, y], [1.8 * e, y + 0.24], [1.8 * e, y + 0.14], [-2 * e, y + 0.14]], 0, 0.07, true)
    }
    // BLEACHERS over the corner gate
    const b0 = B(46.5), gf = (u: number, v: number, w: number): V3 => { const b = B(46.5 + (u / b0.t2) / rad), t = b.t2 + 0.09 + w; return [b.r.o[0] + b.r.d[0] * t, b.r.o[1] + b.r.d[1] * t, v] }
    text(pale, gf, 'BLEACHERS', 0, 5.15, { h: 0.7, sw: 0.13, gap: 0.62, sx: 0.95, depth: 0.08 })
    // distance marks on the ivy
    for (const [d, s] of [[42.5, '400'], [26.5, '368']] as [number, string][]) { const b = B(d), a = B(d + 0.3), e = B(d - 0.3), q = (x: BC): XY => [x.r.o[0] + x.r.d[0] * x.t1, x.r.o[1] + x.r.d[1] * x.t1], r: XY = [q(e)[0] - q(a)[0], q(e)[1] - q(a)[1]]; text(pale, shift(wallFrame(mixP(q(a), q(e), 0.5), 0, r), 0.06), s, 0, 1.9, { h: 0.6, sw: 0.13, gap: 0.2, depth: 0.12 }) }
  }
  // Dugout roofs on the first rows of both sides.
  for (const [s0, s1] of [[63, 86], [184, 206]]) { const q = even(s0, s1, detail ? 4 : 2).map(cut); for (let i = 0; i < q.length - 1; i++) { const a = q[i], b = q[i + 1], z = 2.45; block(green, [pt(a, a.tF - 0.3), pt(b, b.tF - 0.3), pt(b, b.tF + 2.6), pt(a, a.tF + 2.6)], 0.4, z, green) } }
  mark('signs')

  for (const p of [green, dark, pale, brick, red, win, lamp]) { p.pos = p.pos.map((v) => Math.round(v * 1e5) / 1e5 + 0); p.nrm = p.nrm.map((v) => Math.round(v * 2000) / 2000 + 0) }
  if (process.env.DRAFT) console.log(tally)
  // lit at night: the lamp banks, the marquee's letters, a little on the scoreboard
  const mq = pt(cut(140), cut(140).tO + 1.4)
  const lit = (p: V3) => (Math.hypot(p[0] - mq[0], p[1] - mq[1]) < 6.6 && p[2] > 7.6 && p[2] < 16 ? 1 : p[2] > 38 && p[0] < 82 && p[1] < 78 && !(p[0] > 60 && p[1] > 60) ? 0.8 : Math.hypot(p[0] - 75, p[1] - 73) < 14 && p[2] > 18.5 && p[2] < 31 ? 0.45 : 0)
  if (!detail) green.take(dark) // the low model's six materials: the two dark tones share one
  return [
    { part: green, material: finish('wrigley-green', 0x47695a) },
    { part: dark, material: finish('wrigley-roof', 0x5b5f64) },
    { part: pale, material: { ...finish('wrigley-pale', 0xd9d5c8), floodlight: lit } },
    { part: brick, material: PALETTE.terracotta },
    { part: red, material: finish('neon-marquee-red', 0xc8453c) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: FLOODLIGHT },
  ] as { part: Part; material: MaterialSpec }[]
}

if (import.meta.main) {
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 0, osm: 'relation/17238872' }
  for (const [detail, maxTri, maxBytes, file] of [[false, 6500, 250000, 'chi-wrigley-field.glb'], [true, 40000, 1460000, 'chi-wrigley-field.detail.glb']] as const) {
    const parts = build(detail), n = parts.reduce((s, { part }) => s + part.triangles, 0), glb = writeGlb('Wrigley Field', parts, extras)
    console.log(parts.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
    if ((n > maxTri || glb.length > maxBytes) && !process.env.DRAFT) throw new Error(`Budget exceeded: ${file} ${n} triangles, ${glb.length} bytes`)
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
  }
}
