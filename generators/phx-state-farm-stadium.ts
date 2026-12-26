/**
 * State Farm Stadium, Glendale, Arizona (2006, Eisenman Architects with HOK
 * Sport; roof engineering Walter P Moore) — original procedural geometry,
 * CC0-1.0. Writes the low model and the detail model.
 * bun generators/phx-state-farm-stadium.ts
 *
 * Map frame: x east, y north, z up, metres, turned to the placement's
 * bearing 328.5: the model's +y runs along the stadium's long axis towards
 * the north-north-west, so the field tray's end is the model's south (-y).
 * Origin -112.2625200, 33.5276732. OSM's outline (relation/7370103, outer
 * way/24635893) has the same size and shape but sits about 8 m west and 12 m
 * north of the lidar footprint, so the model follows the lidar.
 *
 * Identity: a drum of ribbed silver staves that curl in at the top, parted
 * by 21 tall slots; round the north and east a lower tier that swells out of
 * them; the low fabric roof with a white stripe running in from each slot;
 * the two retractable panels, a clear step above it, on their rails.
 *
 * MEASURED from USGS 3DEP lidar AZ_MaricopaPinal_1_2020 (flown 2020, 0.5 m
 * grid, tools/lidar.py). The first low model had guessed most of this and
 * was rebuilt on it:
 *  - the outline by angle (R45), each slot's place, direction and width
 *    (SLOTS), and the ledge inside the slots at 32.2 m;
 *  - the staves' section: rim 49.9, lip 50.35, 45.4 at the widest line;
 *  - the swell (SWELL): one continuous lower tier from x -36 at the north
 *    end, where it stands 24 m out with its shoulder at 32.5 m, round the
 *    north-east (8 m) and down the east side (6 m, its shoulder rising to
 *    43 m), dying out in the south-east. The west and south staves are single;
 *  - the fixed roof's surface (fitted, rms 0.1-0.2 m), 67 m at the panels,
 *    and the panels: x -48..40, y -58..56, crown 72.2, the cap 0.7 m higher.
 * Heights are metres above y = 0 = 316.87 m, the floor of the field tray's
 * outdoor pit at the south end, the lowest ground under the footprint. The
 * plaza is 11.8 (lidar 328.3-328.7 m). The map's terrain shows both the pit
 * (317.0 m) and the plaza (328.3-329.0 m), so `elevation` stays 0 and the
 * concourse stands on the drawn plaza.
 *
 * From photos: the staves' foot at 16.3 (4.5 m over the plaza; cbp, tf, kl),
 * the dark concourse with pale columns under it, the glazing bars in the
 * slots, the joint round the drum at 43 m, the tall openings in the two
 * north-east staves (tf, cbp), the portal (bg1): a flush pale metal wall
 * under the south stave with the glazed slots coming down beside it and a
 * deck on columns either side. The roof's stripes and the brighter fabric
 * round the opening (LENS) from the aerial.
 *
 * The name: "State Farm STADIUM" with the three-oval mark, red over white,
 * on the east bay (tf 2022, cbp 2023; size and place measured on tf: 21.9 m
 * over all, capitals 3.15 and 2.35 m), the west bay (skid1 2023, jl 2025) and
 * the south bay (fb, 31 Dec 2024, seen at a slant: size taken from the east
 * one), and on the roof, reading in from the rim, on the east (cbp) and the
 * west (skid1).
 *
 * The detail model adds: the staves' courses as laps with a shadow joint (one
 * course per two real panels; the upright joints are left out), the glazing
 * bars, the concourse's columns and glazing, the north-east openings, the
 * panels' ribbed pillows with scalloped eaves, paired rails, four lightning
 * masts, the gear at the slots' heads, the portal's sill, leaves and decks,
 * and the names.
 *
 * Estimated: the concourse's glazing between the columns, the depth of the
 * slots' lower glass, the portal's leaves and decks (one photo), the masts'
 * height, the pillows' sag, the roof names' size (scaled along the stripes
 * in cbp). Left out: the field tray and its pit, the gate canopies, plaza
 * lamps and the free-standing "W", "E", "2" and "3" (separate from the
 * building); the bowl (hidden under a closed roof); Super Bowl wraps and
 * sponsors' boards; the Cardinals' head on the lower tier's north-west end
 * wall, which only photos of 2009 and 2012 show; the old "University of
 * Phoenix" signs.
 *
 * Photos (evidence, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  aerial "UniversityofPhoenixStadiumnasa.png", public domain — the plan
 *  cbp    "CBP provides security for Super Bowl LVII (7624269).jpg", Glenn
 *         Fawcett, CBP, public domain
 *  tf     "State Farm Stadium 2022.jpg", Troutfarm27, CC BY-SA 4.0
 *  skid1  "State Farm Stadium Super Bowl LVII by Gage Skidmore.jpg", CC BY-SA 3.0
 *  jl     "State Farm Stadium in Glendale Arizona on January 13, 2025
 *         (54265410742).jpg", James Larrison, CC BY 2.0
 *  fb     "2024 Fiesta Bowl –1230.jpg", "–1272.jpg", SecretName101, CC BY 4.0
 *  bg1    "University of Phoenix Stadium field 01.jpg", Bernard Gagnon,
 *         CC BY-SA 3.0
 *  kl     "University of Phoenix Stadium.jpg", Ken Lund, CC BY-SA 2.0
 *  gn     "University of Phoenix Stadium aerial.jpg", Gerald Nino, CBP, public domain
 * No look-only sources. No commercial imagery. NAIP was not reachable.
 *
 * Night: the slots and the concourse glazing are `window` and glow; the
 * fabric, the staves and the signs stay unlit (no night photo of them seen).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { Pen, strokes, type Pt } from './lettering'

const ID = 'phx-state-farm-stadium'
const rad = (d: number) => (d * Math.PI) / 180
const mix = (a: number, b: number, t: number) => a + (b - a) * t
type P2 = [number, number]

// ── The measured plan ───────────────────────────────────────────────────
/** The plan's centre; every table below is by polar angle about it. */
const C: P2 = [-4, -1]
/** Radius of the upper staves' face at 45.5 m, every 6 degrees from +x, counter-clockwise (lidar). */
const R45 = [114, 114.2, 115.7, 118, 122, 126, 129.8, 132.9, 135.4, 137.2, 137.9, 138.1, 137.5, 136.8, 135.9, 135.2, 134.7, 135.1, 136.2, 136.5, 136.8, 136.5, 135.3, 133.4, 130.9, 127.8, 123.3, 118.2, 114.9, 113, 112.2, 112.8, 114.4, 117.6, 122.1, 126.8, 130.6, 133.7, 136.4, 138.2, 138.9, 138, 136.7, 135.6, 134.8, 134.5, 134.8, 135.6, 137, 138.1, 138.7, 138.1, 136.4, 134.1, 131, 127.8, 123.6, 119.8, 116.6, 115]
const outline = (deg: number) => {
  const n = R45.length, f = (((deg % 360) + 360) % 360) / 6, i = Math.floor(f), t = f - i
  const p = (k: number) => R45[(i + k + n) % n]
  return 0.5 * (2 * p(0) + (p(1) - p(-1)) * t + (2 * p(-1) - 5 * p(0) + 4 * p(1) - p(2)) * t * t + (3 * p(0) - p(-1) - 3 * p(1) + p(2)) * t ** 3)
}
/** Piecewise linear table over the angle. */
const table = (rows: number[][], k: number) => (deg: number) => {
  const d = ((deg + 60) % 360 + 360) % 360 - 60
  if (d <= rows[0][0]) return rows[0][k]
  for (let i = 1; i < rows.length; i++) if (d <= rows[i][0]) return mix(rows[i - 1][k], rows[i][k], (d - rows[i - 1][0]) / (rows[i][0] - rows[i - 1][0]))
  return rows[rows.length - 1][k]
}
/** The swell: angle, how far the lower tier stands out of the upper one, its shoulder's height, and how square its shoulder is. */
const SWELL = [
  [-46, 1.2, 44.8, 1], [-36, 2, 44.8, 1], [-30, 3, 44.6, 1.1], [-18, 5.3, 44.4, 1.2], [-6, 6, 43.2, 1.3], [6, 6.4, 41.4, 1.4], [14, 6.4, 40, 1.5],
  [28, 6.6, 37.2, 1.9], [38, 7, 36.2, 2.1], [48, 8, 35.2, 2.3], [54, 8.8, 34.6, 2.4], [60, 10.1, 34.3, 2.6], [70, 13.6, 34.1, 3], [78, 17.8, 33.8, 4],
  [84, 20.2, 33.5, 5], [90, 22, 33, 5], [96, 23.7, 32.7, 5], [104.4, 24, 32.5, 5], [104.5, 1.1, 44.8, 1], [299, 1.2, 44.8, 1],
]
const swellE = table(SWELL, 1), swellZ = table(SWELL, 2), swellP = table(SWELL, 3)
/** Slots, counter-clockwise from the east-south-east: a point near the rim, the direction out, the width. */
type Slot = { x: number; y: number; dir: number; w: number; ledge: boolean; inner: P2; iw: number }
const S = (x: number, y: number, dir: number, w: number, ledge: boolean, ix: number, iy: number, iw: number): Slot => ({ x, y, dir, w, ledge, inner: [ix, iy], iw })
const SLOTS: Slot[] = [
  S(102.6, -18.1, 0, 4.4, true, 40, -18.1, 4), S(102.6, 11.8, 0, 4.7, true, 40, 11.8, 4), S(102.3, 49.7, 0, 6.2, true, 40, 47.5, 3),
  S(91, 88.5, 31, 4.8, true, 40, 54.6, 1), S(59.2, 116.5, 67, 3, false, 37.5, 56, 1), S(28.8, 125.5, 90, 3.7, false, 28.8, 56, 3.7),
  S(-2.4, 125.5, 90, 2.3, false, -2.4, 56, 2.3), S(-37.5, 125, 90, 3, false, -37.5, 56, 3), S(-77, 109.5, 123, 4.5, false, -47.2, 56, 1),
  S(-98.7, 85.5, 150, 5, true, -48, 54, 1), S(-109, 46, 180, 3.6, true, -48, 46, 3), S(-109, 10.5, 180, 2.3, true, -48, 10.5, 2.3),
  S(-109, -19.5, 180, 2, true, -48, -19.5, 2), S(-109, -44.7, 180, 3, true, -48, -44.7, 2.5), S(-98, -90.5, 210, 4, true, -48, -56, 1),
  S(-66.8, -118.5, 240, 4.7, true, -46.5, -58, 1), S(-34.7, -127.3, 270, 7.6, true, -34.7, -58, 7.6), S(29.8, -126.5, 270, 7.7, true, 29.8, -58, 7.7),
  S(73, -109, 300, 5, true, 39, -58, 0.8), S(93.3, -84, 329, 4.4, true, 40, -55.5, 0.8), S(102.8, -48.6, 0, 5, true, 40, -48, 3),
]
const NS = SLOTS.length

// ── Heights ─────────────────────────────────────────────────────────────
const PLAZA = 11.8, FOOT = 16.3, RIM = 49.9, LEDGE = 32.2
/** The fixed roof: a barrel over the middle band, falling to the rim at the sides (fitted to the lidar, rms 0.1 and 0.2 m). */
function roofZ(x: number, y: number) {
  const u = Math.abs(x + 4) / 100, v = Math.abs(y + 1) / 100, a = u * u, b = v * v
  const side = 71.001 - 23.264 * a - 14.92 * b + 4.374 * a * a + 21.581 * a * b + 1.912 * b * b - 0.85 * a ** 3 - 6.971 * a * a * b - 7.417 * a * b * b - 0.567 * b ** 3
  return Math.min(side, 67.131 - 11.29 * b)
}
/** The retractable panels' vault: 72.2 at the crown (lidar). */
const PX0 = -48, PX1 = 40, PY0 = -58, PY1 = 56
const panelZ = (x: number, y: number) => 72.2 - 0.00108 * (y + 1) ** 2 - 0.0016 * (x + 4) ** 2

// ── A stave's section ───────────────────────────────────────────────────
type OZ = [number, number]
/** The section at a polar angle: [out from the 45.5 m line, height] from the rim lip down to the foot. */
function section(deg: number, swell: boolean): OZ[] {
  const E = swellE(deg), Z = swellZ(deg), p = swellP(deg)
  const top: OZ[] = [[-8, RIM], [-6.3, 50.35], [-4, 50.1], [-2.1, 49.1], [-0.9, 47.7], [0, 45.4]]
  const low: OZ[] = []
  const wo = Math.min(0.75, E * 0.12)
  const f = swell ? [0, 0.3, 0.55, 0.75, 0.9, 1] : [0, 1]
  for (const t of f) low.push([mix(wo, E, t), Z - 9 * t ** p])
  low.push([E - 0.35, 22], [E - 1.7, FOOT])
  return [...top, ...low]
}

/** A ray across the shell: where it crosses the 45.5 m line, its direction, and the widening for a slanted crossing. */
type Ray = { p: P2; d: P2; deg: number; f: number }
function rayAt(deg: number, dir: number): Ray {
  const r = outline(deg), a = rad(deg), p: P2 = [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)]
  const q = (t: number): P2 => { const s = outline(t); return [s * Math.cos(rad(t)), s * Math.sin(rad(t))] }
  const A = q(deg - 1), B = q(deg + 1), L = Math.hypot(B[0] - A[0], B[1] - A[1]), n: P2 = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L]
  const d: P2 = [Math.cos(rad(dir)), Math.sin(rad(dir))]
  return { p, d, deg, f: 1 / Math.max(0.8, d[0] * n[0] + d[1] * n[1]) }
}
const on = (r: Ray, o: number, z: number): V3 => [r.p[0] + r.d[0] * o * r.f, r.p[1] + r.d[1] * o * r.f, z]
/** The ray along one side of a slot (side +1 is counter-clockwise). */
function edgeRay(s: Slot, side: number): Ray {
  const d: P2 = [Math.cos(rad(s.dir)), Math.sin(rad(s.dir))], q: P2 = [s.x - d[1] * side * s.w / 2, s.y + d[0] * side * s.w / 2]
  let lo = -20, hi = 40
  for (let i = 0; i < 50; i++) {
    const m = (lo + hi) / 2, x = q[0] + d[0] * m - C[0], y = q[1] + d[1] * m - C[1]
    if (Math.hypot(x, y) < outline((Math.atan2(y, x) * 180) / Math.PI)) lo = m; else hi = m
  }
  return rayAt((Math.atan2(q[1] + d[1] * lo - C[1], q[0] + d[0] * lo - C[0]) * 180) / Math.PI, s.dir)
}

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** A triangle turned to face `want`; nothing when it has no area. */
function tri(part: Part, a: V3, b: V3, c: V3, want: V3) {
  const n = cross(sub(b, a), sub(c, a))
  if (Math.hypot(...n) < 1e-4) return
  if (dot(n, want) >= 0) part.tri(a, b, c); else part.tri(a, c, b)
}
function face(part: Part, a: V3, b: V3, c: V3, d: V3, want: V3) { tri(part, a, b, c, want); tri(part, a, c, d, want) }
/** A smooth-shaded grid, G[i][j]; normals averaged over the neighbours and turned to `out`. */
function smoothGrid(part: Part, G: V3[][], out: (i: number, j: number) => V3) {
  const N = G.map((row, i) => row.map((p, j) => {
    const a = G[Math.max(0, i - 1)][j], b = G[Math.min(G.length - 1, i + 1)][j], c = row[Math.max(0, j - 1)], d = row[Math.min(row.length - 1, j + 1)]
    const n = unit(cross(sub(b, a), sub(d, c)))
    return dot(n, out(i, j)) < 0 ? ([-n[0], -n[1], -n[2]] as V3) : n
  }))
  for (let i = 0; i + 1 < G.length; i++) for (let j = 0; j + 1 < G[0].length; j++) {
    const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]] as P2[]
    for (const t of [[0, 1, 2], [0, 2, 3]]) {
      const v = t.map((k) => G[q[k][0]][q[k][1]]), n = t.map((k) => N[q[k][0]][q[k][1]])
      if (Math.hypot(...cross(sub(v[1], v[0]), sub(v[2], v[0]))) < 1e-4) continue
      part.tri(v[0], v[1], v[2], undefined, undefined, undefined, n)
    }
  }
}
/** A quad with a normal at each corner, so neighbours share corners. */
function shaded(part: Part, p: V3[], n: V3[]) {
  for (const t of [[0, 1, 2], [0, 2, 3]]) {
    const v = t.map((k) => p[k]), m = t.map((k) => n[k])
    if (Math.hypot(...cross(sub(v[1], v[0]), sub(v[2], v[0]))) > 1e-4) part.tri(v[0], v[1], v[2], undefined, undefined, undefined, m)
  }
}
/** A solid bar with a w × h section between two points; `up` is the direction of h. */
function bar(part: Part, a: V3, b: V3, w: number, h: number, up: V3 = [0, 0, 1], ends = true, back = true) {
  const d = unit(sub(b, a)), s = unit(cross(d, up)), u = cross(s, d)
  const at = (p: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => p[k] + s[k] * i * w / 2 + u[k] * j * h / 2) as V3
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (let k = back ? 0 : 1; k < 4; k++) {
    const m = c[k], n = c[(k + 1) % 4], out = [0, 1, 2].map((q) => s[q] * (m[0] + n[0]) + u[q] * (m[1] + n[1])) as V3
    face(part, at(a, m[0], m[1]), at(b, m[0], m[1]), at(b, n[0], n[1]), at(a, n[0], n[1]), out)
  }
  if (!ends) return
  for (const [p, sg] of [[a, -1], [b, 1]] as [V3, number][]) face(part, at(p, -1, -1), at(p, 1, -1), at(p, 1, 1), at(p, -1, 1), [d[0] * sg, d[1] * sg, d[2] * sg])
}

// ── Lettering ───────────────────────────────────────────────────────────
/**
 * "State Farm" and "STADIUM" from the sign on the east bay (tf, cbp): a heavy
 * slanted sans with a cap height of 1, and an upright one. Returns the
 * strokes and the width of the line.
 */
function glyphs(text: string, slant: number): { paths: Pt[][]; width: number } {
  const G: Record<string, [number, (p: Pen) => void]> = {
    S: [0.72, (p) => { p.moveTo([0.6, 0.76]).cubicTo([0.52, 0.93], [0.1, 0.96], [0.1, 0.7], 6).cubicTo([0.1, 0.48], [0.62, 0.54], [0.62, 0.3], 6).cubicTo([0.62, 0.02], [0.14, 0.06], [0.07, 0.25], 6) }],
    t: [0.5, (p) => { p.moveTo([0.2, 0.93]).lineTo([0.2, 0.26]).quadTo([0.2, 0.1], [0.44, 0.12], 4); p.moveTo([0.04, 0.63]).lineTo([0.43, 0.63]) }],
    a: [0.66, (p) => { p.moveTo([0.1, 0.58]).quadTo([0.5, 0.74], [0.51, 0.45], 5).lineTo([0.51, 0.1]); p.moveTo([0.51, 0.4]).cubicTo([0.02, 0.44], [0.02, 0.08], [0.24, 0.11], 5).quadTo([0.42, 0.13], [0.51, 0.26], 3) }],
    e: [0.66, (p) => { p.moveTo([0.1, 0.38]).lineTo([0.55, 0.38]).cubicTo([0.55, 0.7], [0.1, 0.7], [0.1, 0.38], 6).cubicTo([0.1, 0.04], [0.42, 0.06], [0.54, 0.17], 5) }],
    F: [0.66, (p) => { p.moveTo([0.14, 0]).lineTo([0.14, 0.89]).lineTo([0.62, 0.89]); p.moveTo([0.14, 0.5]).lineTo([0.52, 0.5]) }],
    r: [0.46, (p) => { p.moveTo([0.13, 0]).lineTo([0.13, 0.72]); p.moveTo([0.13, 0.44]).quadTo([0.2, 0.64], [0.42, 0.61], 4) }],
    m: [0.98, (p) => { p.moveTo([0.13, 0]).lineTo([0.13, 0.72]); p.moveTo([0.13, 0.46]).quadTo([0.24, 0.64], [0.44, 0.6], 3); p.moveTo([0.49, 0]).lineTo([0.49, 0.62]); p.moveTo([0.49, 0.46]).quadTo([0.6, 0.64], [0.8, 0.6], 3); p.moveTo([0.85, 0]).lineTo([0.85, 0.62]) }],
    T: [0.7, (p) => { p.moveTo([0.03, 0.9]).lineTo([0.67, 0.9]); p.moveTo([0.35, 0.9]).lineTo([0.35, 0]) }],
    A: [0.84, (p) => { p.moveTo([0.08, 0]).lineTo([0.38, 0.97]); p.moveTo([0.76, 0]).lineTo([0.46, 0.97]); p.moveTo([0.2, 0.3]).lineTo([0.64, 0.3]) }],
    D: [0.82, (p) => { p.moveTo([0.14, 0.1]).lineTo([0.14, 0.9]).lineTo([0.34, 0.9]).cubicTo([0.78, 0.9], [0.78, 0.1], [0.34, 0.1], 8).lineTo([0.14, 0.1]) }],
    I: [0.34, (p) => { p.moveTo([0.17, 0]).lineTo([0.17, 1]) }],
    U: [0.84, (p) => { p.moveTo([0.13, 1]).lineTo([0.13, 0.36]).cubicTo([0.13, 0], [0.67, 0], [0.67, 0.36], 7).lineTo([0.67, 1]) }],
    M: [1.04, (p) => { p.moveTo([0.15, 0]).lineTo([0.15, 0.96]); p.moveTo([0.19, 0.92]).lineTo([0.49, 0.16]); p.moveTo([0.83, 0.92]).lineTo([0.53, 0.16]); p.moveTo([0.87, 0]).lineTo([0.87, 0.96]) }],
    ' ': [0.12, () => {}],
  }
  const pen = new Pen(); let x = 0
  for (const ch of text) { const g = new Pen(); G[ch][1](g); pen.add(g, x); x += G[ch][0] }
  return { paths: pen.paths.map((q) => q.map(([u, v]) => [u + slant * v, v] as Pt)), width: x }
}
/** The three ovals of the 2011 mark: a filled ellipse as a solid button. */
function button(part: Part, c: P2, rx: number, ry: number, w0: number, w1: number, place: (u: number, v: number, w: number) => V3, n = 20) {
  const q = Array.from({ length: n }, (_, i): P2 => [c[0] + rx * Math.cos((2 * Math.PI * i) / n), c[1] + ry * Math.sin((2 * Math.PI * i) / n)])
  const out = sub(place(c[0], c[1], 1), place(c[0], c[1], 0)), m = place(c[0], c[1], w1)
  for (let i = 0; i < n; i++) {
    const a = q[i], b = q[(i + 1) % n]
    tri(part, m, place(a[0], a[1], w1), place(b[0], b[1], w1), out)
    face(part, place(a[0], a[1], w0), place(b[0], b[1], w0), place(b[0], b[1], w1), place(a[0], a[1], w1), sub(place(a[0] + b[0] - c[0], a[1] + b[1] - c[1], 0), place(c[0], c[1], 0)))
  }
}

export function build(detail: boolean) {
  const silver = new Part(), fabric = new Part(), white = new Part(), glass = new Part(), base = new Part(), red = new Part()
  const outward = (r: Ray): V3 => [r.d[0], r.d[1], 0]
  const edges = SLOTS.map((s) => [edgeRay(s, -1), edgeRay(s, 1)])

  // One column list round the whole ring, for the roof and the floor: every
  // ray that carries skin, plus where it lands on the panels' rectangle.
  const cols: { ray: Ray; inner: P2; stripe: boolean }[] = []
  /** Distance round the panels' rectangle, counter-clockwise from its south-east corner. */
  const W = PX1 - PX0, H = PY1 - PY0, LOOP = 2 * (W + H)
  const along = ([x, y]: P2) => (Math.abs(x - PX1) < 0.01 ? y - PY0 : Math.abs(y - PY1) < 0.01 ? H + PX1 - x : Math.abs(x - PX0) < 0.01 ? H + W + PY1 - y : 2 * H + W + x - PX0)
  const corner = (q: number): P2 => {
    const s = ((q % LOOP) + LOOP) % LOOP
    return s < H ? [PX1, PY0 + s] : s < H + W ? [PX1 - (s - H), PY1] : s < 2 * H + W ? [PX0, PY1 - (s - H - W)] : [PX0 + s - 2 * H - W, PY0]
  }

  // ── The staves ────────────────────────────────────────────────────────
  for (let k = 0; k < NS; k++) {
    const s0 = SLOTS[k], s1 = SLOTS[(k + 1) % NS], A = edges[k][1], B = edges[(k + 1) % NS][0]
    let d0 = A.deg, d1 = B.deg; while (d1 < d0) d1 += 360
    let e0 = s0.dir, e1 = s1.dir; while (e1 < e0) e1 += 360
    const swell = swellE(d0) > 2 || swellE(d1) > 2, size = Math.hypot(A.p[0] - B.p[0], A.p[1] - B.p[1])
    const south = k === 16, windows = detail && (k === 2 || k === 3)
    const n = detail ? Math.max(4, Math.round(size / 4.6)) : Math.max(3, Math.round((size / 9) * (e1 - e0 > 5 ? 1.35 : 1)))
    const rays = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? A : i === n ? B : rayAt(mix(d0, d1, i / n), mix(e0, e1, i / n))))
    const secs = rays.map((r) => section(r.deg, detail || swell))
    const cut = windows ? 20.6 : FOOT
    if (windows) for (const s of secs) { const [o1, z1] = s[s.length - 2], [o0, z0] = s[s.length - 1]; s[s.length - 1] = [mix(o0, o1, (cut - z0) / (z1 - z0)), cut] }
    const outAt = (i: number, j: number): V3 => { const s = secs[i], a = s[Math.max(0, j - 1)], b = s[Math.min(s.length - 1, j + 1)], q = outward(rays[i]); return [q[0] * (a[1] - b[1]), q[1] * (a[1] - b[1]), b[0] - a[0]] }
    /** The cheek's outer edge on each side, from the rim down. */
    let edgeA: OZ[] = secs[0], edgeB: OZ[] = secs[n]
    if (!detail) smoothGrid(silver, rays.map((r, i) => secs[i].map(([o, z]) => on(r, o, z))), outAt)
    else {
      // Courses of panels, each about two real panels high and lapping 12 cm over the one below, every panel flat.
      const LAP = 0.12
      const arc = (s: OZ[]) => { const l = [0]; for (let i = 1; i < s.length; i++) l.push(l[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1])); return l }
      const nc = Math.round(Math.max(...secs.map((s) => arc(s).at(-1)!)) / 2.4)
      const pts = secs.map((s) => {
        const l = arc(s), L = l.at(-1)!, P: OZ[] = []
        for (let j = 0; j <= nc; j++) { const q = (L * j) / nc; let i = 1; while (i < l.length - 1 && l[i] < q) i++; const t = (q - l[i - 1]) / (l[i] - l[i - 1]); P.push([mix(s[i - 1][0], s[i][0], t), mix(s[i - 1][1], s[i][1], t)]) }
        const lap = P.map((p, j): OZ => { const a = P[Math.max(0, j - 1)], b = P[Math.min(nc, j + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] + ((a[1] - b[1]) / h) * LAP, p[1] + ((b[0] - a[0]) / h) * LAP] })
        return { P, lap }
      })
      // the wider open joint that runs round the whole drum at about 43 m (tf, cbp)
      const seam = pts[Math.floor(n / 2)].P.reduce((b, p, j, a) => (Math.abs(p[1] - 43.4) < Math.abs(a[b][1] - 43.4) ? j : b), 0)
      for (const s of pts) { const p = s.P[seam], q = s.lap[seam]; s.lap[seam] = [p[0] + (q[0] - p[0]) * 2.4, p[1] + (q[1] - p[1]) * 2.4] }
      for (let i = 0; i < n; i++) for (let j = 0; j < nc; j++) {
        const g = (q: number, p: OZ) => on(rays[q], p[0], p[1])
        const nrm = (q: number, a: OZ, b: OZ): V3 => { const h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = rays[q].d; return [(d[0] * (a[1] - b[1])) / h, (d[1] * (a[1] - b[1])) / h, (b[0] - a[0]) / h] }
        const a = pts[i], b = pts[i + 1], na = nrm(i, a.P[j], a.lap[j + 1]), nb = nrm(i + 1, b.P[j], b.lap[j + 1])
        shaded(silver, [g(i, a.P[j]), g(i, a.lap[j + 1]), g(i + 1, b.lap[j + 1]), g(i + 1, b.P[j])], [na, na, nb, nb])
        // the shadow joint under each course
        const la = nrm(i, a.lap[j + 1], a.P[j + 1]), lb = nrm(i + 1, b.lap[j + 1], b.P[j + 1])
        shaded(base, [g(i, a.lap[j + 1]), g(i, a.P[j + 1]), g(i + 1, b.P[j + 1]), g(i + 1, b.lap[j + 1])], [la, la, lb, lb])
      }
      // the ends: the smooth profile, and each course's lap as a wedge on it
      edgeA = pts[0].P; edgeB = pts[n].P
      for (const [r, p, sd] of [[A, pts[0], -1], [B, pts[n], 1]] as [Ray, (typeof pts)[0], number][]) for (let j = 0; j < nc; j++) {
        const [a, b, c] = [p.P[j], p.lap[j + 1], p.P[j + 1]]
        tri(base, on(r, a[0], a[1]), on(r, b[0], b[1]), on(r, c[0], c[1]), [-r.d[1] * sd, r.d[0] * sd, 0])
      }
    }
    for (let i = 0; i < n; i++) cols.push({ ray: rays[i], inner: [0, 0], stripe: false })
    cols.push({ ray: B, inner: [0, 0], stripe: true })

    // the concourse behind the staves' feet: soffit and wall down to the pit's floor
    const foot = secs.map((s) => s.at(-1)![0]), back = foot.map((o) => o - (south ? 0.9 : 2.8))
    for (let i = 0; i < n; i++) {
      const r = rays[i], q = rays[i + 1], w = outward(r)
      face(silver, on(r, foot[i], cut), on(q, foot[i + 1], cut), on(q, back[i + 1], cut), on(r, back[i], cut), [0, 0, -1])
      face(south ? silver : base, on(r, back[i], 0), on(q, back[i + 1], 0), on(q, back[i + 1], cut), on(r, back[i], cut), w)
    }

    // the cheeks: the staves' ends, down the slot's sides
    for (const [r, edge, side, slot] of [[A, edgeA, -1, k], [B, edgeB, 1, (k + 1) % NS]] as [Ray, OZ[], number, number][]) {
      const want: V3 = [-r.d[1] * side, r.d[0] * side, 0], In = -8
      for (let j = 0; j + 1 < edge.length; j++) {
        const [o0, z0] = edge[j], [o1, z1] = edge[j + 1]
        if (z0 >= RIM && z1 >= RIM) tri(base, on(r, In, RIM), on(r, o0, z0), on(r, o1, z1), want)
        else face(base, on(r, In, Math.min(z0, RIM)), on(r, o0, z0), on(r, o1, z1), on(r, In, z1), want)
      }
      const f = edge.at(-1)![0], c = f - (south ? 0.9 : 2.8), g = slotFront(slot)
      face(base, on(r, Math.min(c, In), 0), on(r, c, 0), on(r, c, cut), on(r, Math.min(c, In), cut), want)
      // where the slot's glass stands in front of the concourse wall, its own side
      if (g > c) face(base, on(r, c, 0), on(r, g, 0), on(r, g, cut), on(r, c, cut), [-want[0], -want[1], 0])
    }

    if (detail) concourse(k, rays, foot, back, cut, windows, south)
  }

  /** How far out the slot's lower glazing stands: 1.7 m behind the nearer stave's edge. */
  function slotFront(k: number) {
    if (!SLOTS[k].ledge) return -7.4
    const w = (r: Ray) => swellE(r.deg) - 1.7 // both sides' foot line
    return Math.min(w(edges[k][0]), w(edges[k][1])) - 0.2
  }

  // ── The slots ─────────────────────────────────────────────────────────
  for (let k = 0; k < NS; k++) {
    const s = SLOTS[k], [L, R] = edges[k], w = outward(L), g = slotFront(k), pit = k === 16 || k === 17
    const pane = (part: Part, o: number, z0: number, z1: number) => face(part, on(L, o, z0), on(R, o, z0), on(R, o, z1), on(L, o, z1), w)
    const top = 49.75
    face(white, on(L, -8, RIM), on(R, -8, RIM), on(R, -7.4, top), on(L, -7.4, top), [w[0] * 0.2, w[1] * 0.2, 1])
    if (!s.ledge) pane(glass, -7.4, 0, top)
    else {
      pane(glass, -7.4, LEDGE, top)
      face(base, on(L, -7.4, LEDGE), on(R, -7.4, LEDGE), on(R, g, LEDGE), on(L, g, LEDGE), [0, 0, 1])
      pane(glass, g, pit ? PLAZA : 0, LEDGE)
      if (pit) pane(silver, g, 0, PLAZA)
    }
    if (!detail) continue
    // glazing bars: solid, standing 14 cm out of the glass (tf: four panes across, a transom about every 2.4 m)
    const bars = (o: number, z0: number, z1: number) => {
      const m = Math.max(1, Math.round(s.w / 1.5)), rows = Math.max(2, Math.round((z1 - z0) / 2.6))
      const at = (u: number, z: number): V3 => { const a = on(L, o + 0.05, z), b = on(R, o + 0.05, z); return [mix(a[0], b[0], u), mix(a[1], b[1], u), z] }
      for (let i = 1; i < m; i++) bar(white, at(i / m, z0), at(i / m, z1), 0.16, 0.2, w, false, false)
      for (let j = 0; j <= rows; j++) { const z = mix(z0 + 0.1, z1 - 0.1, j / rows); bar(white, at(-0.02, z), at(1.02, z), 0.16, 0.24, w, z < 17, false) }
    }
    if (s.ledge) {
      bars(-7.4, LEDGE + 0.05, top - 0.1); bars(g, PLAZA + 0.4, LEDGE - 0.25)
      const e = (u: number): V3 => { const p = on(L, g, LEDGE), q = on(R, g, LEDGE); return [mix(p[0], q[0], u), mix(p[1], q[1], u), LEDGE] }
      const a = e(-0.02), b = e(1.02)
      bar(white, a, b, 0.5, 0.5)
      if (!pit) {
        // the doors at the slot's foot
        const at = (u: number, z: number): V3 => { const p = on(L, g + 0.12, z), q = on(R, g + 0.12, z); return [mix(p[0], q[0], u), mix(p[1], q[1], u), z] }
        bar(white, at(-0.02, 14.9), at(1.02, 14.9), 0.5, 0.35, w)
      }
    } else {
      bars(-7.4, PLAZA + 0.4, top - 0.1)
    }
    // the gear on the roof at the slot's head (cbp)
    const p = on(R, -10.2, 0), q = on(L, -10.2, 0), t = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(t[0], t[1]) || 1, zz = roofZ(p[0], p[1])
    if (s.w > 2.5) bar(base, [p[0] + (t[0] / l) * 0.3, p[1] + (t[1] / l) * 0.3, zz + 0.45], [q[0] - (t[0] / l) * 0.3, q[1] - (t[1] / l) * 0.3, zz + 0.45], 1.1, 1.3)
  }

  // ── The fixed roof ────────────────────────────────────────────────────
  // Columns run in from the rim to the panels' rectangle; between a slot's
  // two sides they are the white stripe that lands on that slot.
  {
    const M = cols.length
    const target: number[] = new Array(M).fill(NaN), known: number[] = []
    let c = 0
    for (let k = 0; k < NS; k++) {
      // bay k starts on slot k's counter-clockwise side and ends on slot k+1's clockwise side
      const a = SLOTS[k], b = SLOTS[(k + 1) % NS]
      let e = c; while (!cols[e].stripe) e++
      target[c] = along(a.inner) + a.iw / 2; target[e] = along(b.inner) - b.iw / 2
      known.push(c, e); c = e + 1
    }
    for (let i = 0; i < known.length; i += 2) {
      const a = known[i], b = known[i + 1]; let t0 = target[a], t1 = target[b]; while (t1 < t0) t1 += LOOP
      for (let j = a; j <= b; j++) target[j] = mix(t0, t1, (j - a) / Math.max(1, b - a))
      // land one column exactly on any corner this bay passes
      for (const q of [H, H + W, 2 * H + W, LOOP, LOOP + H]) if (q > t0 && q < t1) {
        let best = a; for (let j = a; j <= b; j++) if (Math.abs(target[j] - q) < Math.abs(target[best] - q)) best = j
        if (best === a) best = a + 1; if (best === b) best = b - 1
        target[best] = q
      }
    }
    cols.forEach((q, i) => (q.inner = corner(target[i])))
    /** The edge of the brighter fabric round the opening (aerial): a rounded lens. */
    const LENS: P2[] = [[40.6, -52], [45, -25], [46, 0], [45, 25], [40.8, 50], [33, 58.5], [20, 64], [0, 70], [-25, 74], [-44, 76], [-52, 90], [-62, 83], [-68, 71], [-71, 50], [-70, 10], [-68, -15], [-64, -40], [-58, -58], [-52, -67], [-44, -70], [-28, -75], [0, -76], [20, -73], [33, -66], [39.5, -60.5]]
    const lens = (o: P2, i: P2) => {
      let best = 0.94
      for (let j = 0; j < LENS.length; j++) {
        const p = LENS[j], q = LENS[(j + 1) % LENS.length], d = [i[0] - o[0], i[1] - o[1]], e = [q[0] - p[0], q[1] - p[1]]
        const x = d[0] * e[1] - d[1] * e[0]; if (Math.abs(x) < 1e-9) continue
        const t = ((p[0] - o[0]) * e[1] - (p[1] - o[1]) * e[0]) / x, s = ((p[0] - o[0]) * d[1] - (p[1] - o[1]) * d[0]) / x
        if (s >= 0 && s <= 1 && t > 0.2 && t < best) best = t
      }
      return best
    }
    const rows = detail ? 5 : 3
    const G = cols.map(({ ray, inner }) => {
      const o = on(ray, -8, RIM), v = lens([o[0], o[1]], inner), P: V3[] = [o]
      for (let j = 1; j <= rows + 1; j++) { const t = j <= rows ? (v * j) / rows : 1, x = mix(o[0], inner[0], t), y = mix(o[1], inner[1], t); P.push([x, y, Math.max(RIM, roofZ(x, y))]) }
      return P
    })
    const roofN = (p: V3): V3 => { const e = 0.5; return unit([roofZ(p[0] - e, p[1]) - roofZ(p[0] + e, p[1]), roofZ(p[0], p[1] - e) - roofZ(p[0], p[1] + e), 2 * e]) }
    const GN = G.map((q) => q.map(roofN))
    for (let i = 0; i < M; i++) {
      const j = (i + 1) % M, stripe = cols[i].stripe
      for (let r = 0; r <= rows; r++) shaded(r === rows || stripe ? white : fabric, [G[i][r], G[j][r], G[j][r + 1], G[i][r + 1]], [GN[i][r], GN[j][r], GN[j][r + 1], GN[i][r + 1]])
    }
    // the step up to the retractable panels, on the same points
    const top = (p: P2): V3 => [p[0], p[1], panelZ(p[0], p[1]) - (detail ? 1.4 : 0.6)]
    for (let i = 0; i < M; i++) {
      const j = (i + 1) % M, a = G[i].at(-1)!, b = G[j].at(-1)!
      const m: V3 = [(a[0] + b[0]) / 2 + 4, (a[1] + b[1]) / 2 + 1, 0], want: V3 = Math.abs(a[0] - b[0]) < 0.01 ? [m[0], 0, 0] : [0, m[1], 0]
      face(white, a, b, top([b[0], b[1]]), top([a[0], a[1]]), want)
    }
    // a floor, so the drum is closed below
    const ring = cols.map((q, i) => q)
    const flo = (r: Ray): V3 => on(r, -8, 0)
    for (let i = 0; i < M; i++) tri(base, [C[0], C[1], 0], flo(ring[i].ray), flo(ring[(i + 1) % M].ray), [0, 0, -1])
  }

  // ── The retractable panels ────────────────────────────────────────────
  // Two lids that meet at y -0.2 under a raised cap, each of ribbed bays of
  // fabric that sag between the ribs and scallop at the eaves (cbp, tf, skid1).
  {
    const X0 = PX0 - 0.6, X1 = PX1 + 0.6, gap = -0.2
    const nx = detail ? 12 : 6
    for (const [y0, y1] of [[gap + 0.9, PY1 + 0.6], [PY0 - 0.6, gap - 0.9]] as P2[]) {
      const ny = detail ? 16 : 4
      const Z = (x: number, y: number, j: number) => {
        const e = ((x + 4) / 44.6) ** 4
        return panelZ(x, y) - (detail && j % 2 ? 0.3 + 0.45 * e : 0)
      }
      const at = (i: number, j: number): V3 => { const x = mix(X0, X1, i / nx), y = mix(y0, y1, j / ny); return [x, y, Z(x, y, j)] }
      const low = (p: V3): V3 => [p[0], p[1], detail ? Math.min(panelZ(p[0], p[1]) - 1.5, roofZ(p[0], p[1]) - 0.25) : panelZ(p[0], p[1]) - 1.5]
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) face(white, at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), [0, 0, 1])
      for (let j = 0; j < ny; j++) for (const i of [0, nx]) {
        const a = at(i, j), b = at(i, j + 1), sg = i ? 1 : -1, inn = (p: V3): V3 => [p[0] - sg * 0.6, p[1], low(p)[2]]
        face(white, a, b, low(b), low(a), [sg, 0, 0]); face(white, low(a), low(b), inn(b), inn(a), [0, 0, -1])
      }
      for (let i = 0; i < nx; i++) for (const j of [0, ny]) {
        const a = at(i, j), b = at(i + 1, j), sg = j ? 1 : -1, inn = (p: V3): V3 => [p[0], p[1] - sg * 0.6, low(p)[2]]
        face(white, a, b, low(b), low(a), [0, sg, 0]); face(white, low(a), low(b), inn(b), inn(a), [0, 0, -1])
      }
    }
    // the cap over the joint, 0.7 m proud
    const c = 8
    for (let i = 0; i < c; i++) {
      const x0 = mix(X0 - 0.3, X1 + 0.3, i / c), x1 = mix(X0 - 0.3, X1 + 0.3, (i + 1) / c), z = (x: number) => panelZ(x, gap)
      const q = (x: number, y: number, h: number): V3 => [x, y, z(x) + h]
      face(white, q(x0, gap - 1.3, 0.65), q(x1, gap - 1.3, 0.65), q(x1, gap + 1.3, 0.65), q(x0, gap + 1.3, 0.65), [0, 0, 1])
      for (const s of [-1, 1]) face(white, q(x0, gap + 1.3 * s, -1.5), q(x1, gap + 1.3 * s, -1.5), q(x1, gap + 1.3 * s, 0.65), q(x0, gap + 1.3 * s, 0.65), [0, s, 0])
      face(white, q(x0, gap - 1.3, -1.5), q(x1, gap - 1.3, -1.5), q(x1, gap + 1.3, -1.5), q(x0, gap + 1.3, -1.5), [0, 0, -1])
      for (const [x, s] of [[x0, -1], [x1, 1]] as P2[]) if ((s < 0 && i === 0) || (s > 0 && i === c - 1)) face(white, q(x, gap - 1.3, -1.5), q(x, gap + 1.3, -1.5), q(x, gap + 1.3, 0.65), q(x, gap - 1.3, 0.65), [s, 0, 0])
    }
    // the rails the lids run on, from the opening to the rim (aerial: at x -43.5 and 35.5, a pair each)
    for (const xs of detail ? [[-44.8, -42.4], [34.4, 36.8]] : [[-43.6], [35.6]]) for (const x of xs) for (const s of [-1, 1]) {
      const y0 = s > 0 ? PY1 - 1 : PY0 + 1, y1 = s > 0 ? 119 : -121, n = detail ? 9 : 4
      const b = (i: number, h: number, o: number): V3 => { const y = mix(y0, y1, i / n); return [x + o, y, roofZ(x, y) + h] }
      const w = detail ? 0.35 : 0.9, h = detail ? 0.6 : 0.5
      for (let i = 0; i < n; i++) {
        face(white, b(i, h, -w), b(i, h, w), b(i + 1, h, w), b(i + 1, h, -w), [0, 0, 1])
        for (const e of [-w, w]) face(white, b(i, -0.8, e), b(i + 1, -0.8, e), b(i + 1, h, e), b(i, h, e), [e, 0, 0])
      }
      face(white, b(n, -0.8, -w), b(n, -0.8, w), b(n, h, w), b(n, h, -w), [0, s, 0])
    }
    // lightning masts at the four corners of the opening (tf, skid1: about 10 m)
    if (detail) for (const x of [PX0 - 1.6, PX1 + 1.6]) for (const y of [PY0 + 1, PY1 - 1]) {
      const z = roofZ(x, y)
      bar(base, [x, y, z - 0.6], [x, y, z + 14], 0.32, 0.32, [0, 1, 0]); bar(white, [x, y, z - 0.8], [x, y, z + 1.6], 0.9, 0.9, [0, 1, 0])
    }
  }

  // ── The concourse, close up ───────────────────────────────────────────
  function concourse(k: number, rays: Ray[], foot: number[], back: number[], cut: number, windows: boolean, south: boolean) {
    const n = rays.length - 1
    const block = (part: Part, r: Ray, half: number, o0: number, o1: number, z0: number, z1: number) => {
      const t: V3 = [-r.d[1], r.d[0], 0], p = (o: number, s: number, z: number): V3 => { const q = on(r, o, z); return [q[0] + t[0] * s, q[1] + t[1] * s, z] }
      face(part, p(o1, -half, z0), p(o1, half, z0), p(o1, half, z1), p(o1, -half, z1), outward(r))
      for (const s of [-half, half]) face(part, p(o0, s, z0), p(o1, s, z0), p(o1, s, z1), p(o0, s, z1), [t[0] * s, t[1] * s, 0])
      face(part, p(o0, -half, z0), p(o0, half, z0), p(o1, half, z0), p(o1, -half, z0), [0, 0, -1])
      face(part, p(o0, -half, z1), p(o0, half, z1), p(o1, half, z1), p(o1, -half, z1), [0, 0, 1])
    }
    const midRay = (i: number) => { const a = rays[i], b = rays[i + 1]; let da = Math.atan2(a.d[1], a.d[0]), db = Math.atan2(b.d[1], b.d[0]); if (db - da > 3) db -= 2 * Math.PI; if (da - db > 3) db += 2 * Math.PI; let g0 = a.deg, g1 = b.deg; if (g1 < g0 - 180) g1 += 360; return rayAt((g0 + g1) / 2, (((da + db) / 2) * 180) / Math.PI) }
    if (south) {
      // the field tray's portal: a flush pale wall, with a sill at the plaza's
      // height and a door leaf at either end (bg1)
      for (let i = 0; i < n; i++) { const a = on(rays[i], back[i] + 0.1, PLAZA), b = on(rays[i + 1], back[i + 1] + 0.1, PLAZA); bar(white, a, b, 0.5, 0.4, [0, 0, 1], false) }
      for (let i = 0; i <= n; i++) block(base, rays[i], 0.12, back[i] - 0.1, back[i] + 0.14, 0, 4.4)
      for (let i = 0; i < n; i++) { const a = on(rays[i], back[i] + 0.02, 4.4), b = on(rays[i + 1], back[i + 1] + 0.02, 4.4); bar(base, a, b, 0.24, 0.24, [0, 0, 1], false) }
      return
    }
    for (let i = 0; i < n; i++) {
      const m = midRay(i), o = (foot[i] + foot[i + 1]) / 2, b = (back[i] + back[i + 1]) / 2, wide = Math.hypot(rays[i].p[0] - rays[i + 1].p[0], rays[i].p[1] - rays[i + 1].p[1])
      if (windows) {
        // the tall openings in the north-east staves: silver piers between them (tf, cbp)
        const E = swellE(m.deg)
        const t: V3 = [-m.d[1], m.d[0], 0]
        for (const s of [-1, 1]) {
          const h = wide / 4 - 0.55, c = s * (wide / 2 - h)
          const p = (oo: number, q: number, z: number): V3 => { const v = on(m, oo, z); return [v[0] + t[0] * q, v[1] + t[1] * q, z] }
          const top = o - 0.06, bot = E - 1.7, up = cut + 0.3 // its head runs up into the stave
          face(silver, p(top, c - h, up), p(top, c + h, up), p(bot, c + h, FOOT), p(bot, c - h, FOOT), outward(m))
          for (const q of [c - h, c + h]) face(silver, p(top, q, up), p(bot, q, FOOT), p(b - 0.3, q, FOOT), p(b - 0.3, q, up), [t[0] * (q - c), t[1] * (q - c), 0])
          face(silver, p(top, c - h, up), p(top, c + h, up), p(b - 0.3, c + h, up), p(b - 0.3, c - h, up), [0, 0, 1])
          face(silver, p(bot, c - h, FOOT), p(bot, c + h, FOOT), p(b - 0.3, c + h, FOOT), p(b - 0.3, c - h, FOOT), [0, 0, -1])
        }
        block(glass, m, wide / 4 - 0.2, b - 0.2, b + 0.12, PLAZA + 0.6, 19.6)
        continue
      }
      // pale columns under the staves, and a glazed bay or gates between them
      if (i % 2 === 1) block(white, rays[i], 0.55, back[i] - 0.3, foot[i] - 0.5, 0, FOOT - 0.02)
      block(glass, m, wide / 2 - 0.9, b - 0.2, b + 0.12, PLAZA + 0.6, 15.3)
      block(base, m, 0.12, b - 0.1, b + 0.24, PLAZA + 0.3, 15.45)
    }
  }

  if (detail) {
    // ── The deck on columns either side of the portal (bg1) ─────────────
    for (const [x0, x1] of [[-54, -38.9], [34, 49]] as P2[]) {
      const y0 = -126, y1 = -138.2
      const box = (part: Part, a: V3, b: V3) => {
        const v = (i: number, j: number, l: number): V3 => [i ? b[0] : a[0], j ? b[1] : a[1], l ? b[2] : a[2]]
        face(part, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]); face(part, v(0, 0, 0), v(1, 0, 0), v(1, 1, 0), v(0, 1, 0), [0, 0, -1])
        face(part, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, a[1] - b[1], 0]); face(part, v(0, 1, 0), v(1, 1, 0), v(1, 1, 1), v(0, 1, 1), [0, b[1] - a[1], 0])
        face(part, v(0, 0, 0), v(0, 1, 0), v(0, 1, 1), v(0, 0, 1), [-1, 0, 0]); face(part, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0])
      }
      box(white, [x0, y1, PLAZA - 1], [x1, y0, PLAZA + 0.25])
      for (let i = 0; i < 3; i++) { const x = mix(x0 + 1.5, x1 - 1.5, i / 2); box(white, [x - 0.5, y1 + 0.6, 0], [x + 0.5, y1 + 1.6, PLAZA - 0.9]) }
      for (let i = 0; i <= 6; i++) { const x = mix(x0 + 0.2, x1 - 0.2, i / 6); bar(base, [x, y1 + 0.25, PLAZA], [x, y1 + 0.25, PLAZA + 1.35], 0.12, 0.12, [0, 1, 0]) }
      for (const h of [0.8, 1.35]) bar(base, [x0 + 0.1, y1 + 0.25, PLAZA + h], [x1 - 0.1, y1 + 0.25, PLAZA + h], 0.12, 0.12)
    }
    // ── The name ────────────────────────────────────────────────────────
    const sf = glyphs('State Farm', 0.2), st = glyphs('STADIUM', 0)
    /** Logo, name and STADIUM in metres: u 0–21.9 to the right, v 0 the red line's baseline (measured on tf). */
    const sign = (place: (u: number, v: number, w: number) => V3, depth: number, second: Part) => {
      const K = 16.8 / (sf.width + 0.1), cap = 3.15
      strokes(red, sf.paths.map((p) => p.map(([u, v]) => [u * K, v * cap] as Pt)), { width: 0.6, depth, place: (u, v, w) => place(5.1 + u, v, w) })
      const q = 12.2 / st.width
      strokes(second, st.paths.map((p) => p.map(([u, v]) => [u * q, v * 2.35] as Pt)), { width: 0.46, depth, place: (u, v, w) => place(4.7 + u, v - 3.85, w) })
      // the mark: one oval over two, separate buttons with a gap
      for (const [u, v] of [[2.4, 2.45], [1.15, 0.85], [3.65, 0.85]] as P2[]) button(red, [u, v], 1.22, 0.86, 0, depth, place)
    }
    /** Letters on a stave: upright, following the skin in plan and section, standing 0.75 m out of it with their sides reaching in. */
    const skin = (deg: number, z: number) => {
      const q = section(deg, true)
      for (let i = 6; i + 1 < q.length; i++) if (z <= q[i][1] && z >= q[i + 1][1]) return mix(q[i + 1][0], q[i][0], (z - q[i + 1][1]) / (q[i][1] - q[i + 1][1]))
      return q[q.length - 2][0]
    }
    const wall = (x: number, y: number, d: P2) => (u: number, v: number, w: number): V3 => {
      const s = u - 10.95, qx = x - d[1] * s, qy = y + d[0] * s, z = 28.7 + v
      const deg = (Math.atan2(qy - C[1], qx - C[0]) * 180) / Math.PI, r = rayAt(deg, (Math.atan2(d[1], d[0]) * 180) / Math.PI), p = on(r, skin(deg, z), z)
      return [p[0] + d[0] * (w - 0.45), p[1] + d[1] * (w - 0.45), z]
    }
    // east bay between the slots at y -18.1 and 11.8 (2022, 2023); west bay between 10.5 and -19.5 (2023, 2025); south bay (Dec 2024)
    sign(wall(114, -3.3, [1, 0]), 1.2, white)
    sign(wall(-116, -4.5, [-1, 0]), 1.2, white)
    sign(wall(-2.4, -135, [0, -1]), 1.2, white)
    // on the roof, reading in from the rim (tf, cbp for the east side; skid1 for the west)
    const onRoof = (x0: number, y0: number, s: number) => (u: number, v: number, w: number): V3 => {
      const k = 1.65, x = x0 - s * u * k, y = y0 - s * v * k
      return [x, y, roofZ(x, y) - 0.5 + w]
    }
    sign(onRoof(89, -1.6, 1), 0.85, base)
    sign(onRoof(-96, -6.4, -1), 0.85, base)
  }

  return [
    { part: silver, material: finish('sfs-silver', 0xb4bac1, 0.45) },
    { part: fabric, material: finish('sfs-fabric', 0xdedcd4, 0.8) },
    { part: white, material: finish('sfs-white', 0xf7f7f4, 0.8) },
    { part: glass, material: PALETTE.window },
    { part: base, material: finish('sfs-dark', 0x5c6168, 0.6) },
    { part: red, material: finish('sfs-red', 0xc8323a, 0.6) },
  ].filter((p) => p.part.triangles > 0) as { part: Part; material: Swatch }[]
}

// ── Write ───────────────────────────────────────────────────────────────
if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, p) => s + p.part.triangles, 0)
    const glb = writeGlb('State Farm Stadium', parts, {
      license: 'CC0-1.0',
      frame: 'Y up, -Z north, +X east, metres; origin on the ground at the roof centre (-112.2625200, 33.5276732); bearing 328.5',
    })
    const out = new URL(`../models/${ID}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(parts.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (parts.length > 6 || triangles > (detail ? 40_000 : 6500) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`${ID}: over budget`)
  }
}
