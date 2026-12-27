/**
 * Stave church of the Norway pavilion, EPCOT, Florida: procedural, CC0-1.0.
 * bun generators/wdw-epcot-norway.ts [low|detail]
 * Writes models/wdw-epcot-norway.glb and .detail.glb.
 *
 * A reduced replica (1988) of Gol Stave Church, now in the Norsk Folkemuseum in Oslo (Wikipedia, yesterland.com). Three shingled
 * roofs one over the other, a belfry astride the ridge with a two-tiered lantern, four dragons, an open arcade, gabled porches.
 * It holds the Stave Church Gallery. The rest of the pavilion is not in this model.
 *
 * Frame: x right, y out of the front, z up, metres; the catalog turns the front to 315 degrees, to the promenade.
 * MEASURED
 * - USGS 3DEP lidar (public domain), FL_Peninsular_FDEM_Orange_2018, turned into this frame: eaves at about 2.6, 5.3 and 7.7 m, the main ridge
 *   11.5 m, the belfry's 14.2 m, the lantern's small roof 16.2 m, all to about 0.2 m; half widths 4.2, 3.1 and 2.2 m; the porches' and dormers' ridges 4.5 and 7.0 m.
 * - OpenStreetMap (ODbL), way/199705813: its square stands 0.5 m to the south-east of the roofs in the lidar; the anchor follows the lidar.
 * ESTIMATED
 * - The rod, from a photograph and the measured roofs: its tip at 17.6 m, give or take 0.3 m. The dragons, about 2 m and 1.8 m tall.
 * - The number of courses (fewer than the real ones) and the carving, drawn as plain waves.
 * - The north-east side stands against a planted bank. No photo shows it; the lidar shows neither porch nor dormer there, so it is plain.
 * - Colours from the photo of November 2024; older ones show redder boards and browner shingles.
 * LEFT OUT: the exhibition's banner over the door, which changes ("Vikings", "Norsk Kultur", "Gods of the Vikings"); the street lamps, statue and steps.
 * NIGHT: lamps under every eave light the board walls and gables, and others the arcade from the ground; the roofs stay dark.
 *
 * Photographs:
 * - Epcot, Jeremy Thompson, 2024-11-18, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/54164350110/ (the newest, November 2024: grey-brown boards, pale new shingles, gilded carving)
 * - Stave Church, Daryl Mitchell, 2009-01-04, CC BY-SA 2.0: https://www.flickr.com/photos/daryl_mitchell/3299666660/
 * - Stave Church at Night, Steven Miller, 2015-11-25, CC BY 2.0: https://www.flickr.com/photos/aloha75/26924593145/ (night)
 * - Norse Temple, Eden, Janine and Jim, 2020-02-18, CC BY 2.0: https://www.flickr.com/photos/edenpictures/49576261391/ (night)
 * - Norway Pavilion, HarshLight, 2014-05-04, CC BY 2.0: https://www.flickr.com/photos/harshlight/14062295647/
 * - EPCOT, Dave & Margie Hill / Kleerup, 2010-06-21, CC BY-SA 2.0: https://www.flickr.com/photos/the-consortium/5317151725/
 * - Untitled (Norway pavilion), Theme Park Tourist, 2015-10-17, CC BY 2.0: https://www.flickr.com/photos/themeparktourist/22348482662/
 * - Untitled (Norway pavilion), Theme Park Tourist, 2015-10-17, CC BY 2.0: https://www.flickr.com/photos/themeparktourist/22372236461/
 * - Stave Church Norway Pavilion Epcot Center, Michael Gray, 2008-05-20, CC BY-SA 2.0: https://www.flickr.com/photos/kathika/2541200593/
 * - Stave Church Norway Pavilion Epcot Center, Michael Gray, 2008-05-20, CC BY-SA 2.0: https://www.flickr.com/photos/kathika/2541200365/
 * - Stave Church, Steven Miller, 2013-12-21, CC BY 2.0: https://www.flickr.com/photos/aloha75/11895019726/
 * - Norway Pavilion, anthony_goto, 2009-01-25, CC BY-SA 2.0: https://www.flickr.com/photos/anthony_goto/3232462887/ (night)
 */
import { finish } from './palette'
import { Part, cross, len, sub, writeGlb, type V3 } from './mesh'

const fine = (process.argv[2] ?? 'low') === 'detail'
const timber = new Part(), beam = new Part(), shingle = new Part(), carved = new Part(), dark = new Part()

/** A flat convex face turned to look away from `from`. */
function face(p: Part, q: V3[], from: V3) {
  const n = cross(sub(q[1], q[0]), sub(q[2], q[0])), c = [0, 1, 2].map((k) => q.reduce((s, v) => s + v[k] / q.length, 0)), r = n.reduce((s, v, k) => s + v * (c[k] - from[k]), 0) < 0 ? [...q].reverse() : q
  for (let i = 1; i < r.length - 1; i++) if (len(cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))) > 1e-7) p.tri(r[0], r[i], r[i + 1])
}
/** Rings of the same corners joined up. */
function stack(p: Part, rings: V3[][], top = true, bottom = false) {
  const all = rings.flat(), c = [0, 1].map((k) => all.reduce((s, v) => s + v[k] / all.length, 0)), n = rings[0].length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; face(p, [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]], [c[0], c[1], (rings[k][i][2] + rings[k + 1][i][2]) / 2]) }
  if (top) face(p, rings[rings.length - 1], [c[0], c[1], -1e3])
  if (bottom) face(p, rings[0], [c[0], c[1], 1e3])
}
const rect = (x: number, y: number, a: number, b: number, z: number): V3[] => [[x - a, y - b, z], [x + a, y - b, z], [x + a, y + b, z], [x - a, y + b, z]]
const box = (p: Part, x: number, y: number, a: number, b: number, z0: number, z1: number, top = true, bottom = false) => stack(p, [rect(x, y, a, b, z0), rect(x, y, a, b, z1)], top, bottom)
/** A bar between two points, square in section. */
function bar(p: Part, a: V3, b: V3, w: number, deep = w, ends = true) {
  const d = sub(b, a), l = len(d), t = d.map((v) => v / l) as V3, s0 = Math.abs(t[2]) > 0.95 ? ([1, 0, 0] as V3) : cross(t, [0, 0, 1]), sl = len(s0), s = s0.map((v) => (v / sl) * w) as V3, u0 = cross(s, t), ul = len(u0), u = u0.map((v) => (v / ul) * deep) as V3
  const ring = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [0, 1, 2].map((k) => c[k] + s[k] * i + u[k] * j) as V3), A = ring(a), B = ring(b), m = [0, 1, 2].map((k) => (a[k] + b[k]) / 2) as V3
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(p, [A[i], A[j], B[j], B[i]], m) }
  if (ends) { face(p, A, b); face(p, B, a) }
}
/** A round post, smooth around. */
function post(x: number, y: number, r: number, z0: number, z1: number) {
  const n = fine ? 10 : 6
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, N = (t: number): V3 => [Math.cos(t), Math.sin(t), 0], P = (t: number, z: number): V3 => [x + r * Math.cos(t), y + r * Math.sin(t), z]
    beam.tri(P(a, z0), P(b, z0), P(b, z1), undefined, undefined, undefined, [N(a), N(b), N(b)]); beam.tri(P(a, z0), P(b, z1), P(a, z1), undefined, undefined, undefined, [N(a), N(b), N(a)])
  }
}
/** A shingled slope from its eave line up to its top line; close up in lapped courses, each lifted over the one below. */
function slope(e0: V3, e1: V3, t0: V3, t1: V3, courses: number) {
  const n = fine ? courses : 1, up: V3 = [0, 0, fine ? 0.05 : 0], from: V3 = [(e0[0] + e1[0] + t0[0] + t1[0]) / 4, (e0[1] + e1[1] + t0[1] + t1[1]) / 4, -50]
  const at = (a: V3, b: V3, k: number, lift: number): V3 => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k + up[i] * lift) as V3
  for (let i = 0; i < n; i++) {
    const a = at(e0, t0, i / n, 1), b = at(e1, t1, i / n, 1), c = at(e1, t1, (i + 1) / n, 0), d = at(e0, t0, (i + 1) / n, 0)
    face(shingle, [a, b, c, d], from)
    if (fine) { const q = at(e0, t0, i / n, 0), r = at(e1, t1, i / n, 0); face(shingle, [q, r, b, a], [(t0[0] + t1[0]) / 2, (t0[1] + t1[1]) / 2, (q[2] + a[2]) / 2]) }
  }
}
/** A skirt roof round a taller core: four slopes, hip boards on the corners and a soffit. */
function skirt(X: number, Y: number, z0: number, x: number, y: number, z1: number, courses: number) {
  const E = rect(0, 0, X, Y, z0), T = rect(0, 0, x, y, z1)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; slope(E[i], E[j], T[i], T[j], courses); if (fine) bar(beam, [E[i][0], E[i][1], E[i][2] + 0.06], [T[i][0], T[i][1], T[i][2] + 0.06], 0.1, 0.06) }
  face(beam, E, [0, 0, 1e3])
}
/** A dragon's neck and head on a ridge's end, leaning out along (dx, dy). */
function dragon(p: V3, dx: number, dy: number, size: number) {
  const at = (o: number, h: number): V3 => [p[0] + dx * o * size, p[1] + dy * o * size, p[2] + h * size]
  const spine: [number, number, number][] = fine ? [[-0.05, -0.3, 0.13], [0.1, 0.3, 0.12], [0.12, 0.72, 0.11], [0.28, 1.12, 0.1], [0.42, 1.38, 0.09]] : [[-0.05, -0.2, 0.13], [0.12, 0.7, 0.12], [0.42, 1.4, 0.09]]
  for (let i = 0; i + 1 < spine.length; i++) bar(beam, at(spine[i][0], spine[i][1]), at(spine[i + 1][0], spine[i + 1][1]), 0.055 * size, spine[i][2] * size, i + 2 === spine.length || !i)
  // The open jaws, the upper one curling up, and the tongue's horn.
  bar(beam, at(0.36, 1.36), at(0.72, 1.56), 0.05 * size, 0.06 * size); if (!fine) return
  bar(beam, at(0.38, 1.3), at(0.68, 1.32), 0.04 * size, 0.04 * size); bar(beam, at(0.7, 1.54), at(0.74, 1.72), 0.035 * size, 0.035 * size); bar(beam, at(0.36, 1.38), at(0.22, 1.6), 0.03 * size, 0.04 * size)
  for (let i = 0; i < 5; i++) bar(beam, at(0.0 + i * 0.025, 0.2 + i * 0.2), at(-0.12 + i * 0.03, 0.27 + i * 0.2), 0.03 * size, 0.04 * size)
}
type Axis = [number, number]
/**
 * A gabled roof along an axis from `near` to `far` out: slopes, the gable's front, its carved bargeboards.
 * `fill` is what fills the gable: shingles, dark boards behind a lattice, or nothing (a porch's arch).
 */
function gable(ax: Axis, near: number, far: number, half: number, z0: number, z1: number, fill: 'shingle' | 'lattice' | 'open', set: number, courses: number) {
  const side: Axis = [-ax[1], ax[0]], P = (o: number, s: number, z: number): V3 => [ax[0] * o + side[0] * s, ax[1] * o + side[1] * s, z]
  for (const s of [1, -1]) {
    slope(P(near, s * half, z0), P(far, s * half, z0), P(near, 0, z1), P(far, 0, z1), courses)
    // Under the slope, and the bargeboard on its edge with the carved wave below.
    face(beam, [P(near, s * half, z0 - 0.02), P(far, s * half, z0 - 0.02), P(far, 0, z1 - 0.02), P(near, 0, z1 - 0.02)], P(near, 0, 99))
    const drop = fine ? 0.13 : 0.2
    bar(beam, P(far, s * (half + 0.04), z0 - 0.02), P(far, 0, z1 + 0.02), 0.05, drop, fine)
    if (fine) { const n = Math.max(4, Math.round(Math.hypot(half, z1 - z0) / 0.32)), q = (k: number, d: number) => P(far + 0.06, s * (half + 0.04) * (1 - k), z0 + (z1 - z0) * k - d); for (let i = 0; i < n; i++) { const a = i / n, m = (i + 0.5) / n, b = (i + 1) / n, back = P(near - 9, 0, z0); face(carved, [q(a, 0.17), q(m, 0.13), q(m, 0.25), q(a, 0.3)], back); face(carved, [q(m, 0.13), q(b, 0.17), q(b, 0.3), q(m, 0.25)], back) } }
    // The little beast's head at the foot of each board.
    if (fine) bar(carved, P(far + 0.02, s * (half - 0.1), z0 - 0.02), P(far + 0.02, s * (half + 0.3), z0 + 0.06), 0.06, 0.07)
  }
  const d = far - set, k = 1 - 0.12
  if (fill !== 'open') {
    face(fill === 'shingle' ? shingle : dark, [P(d, -half * k, z0 + 0.02), P(d, half * k, z0 + 0.02), P(d, 0, z1 - 0.12)], P(near - 9, 0, z0))
    if (fine && fill === 'shingle') for (let i = 1; i < 9; i++) { const t = i / 9, w = half * k * (1 - t); face(beam, [P(d + 0.02, -w, z0 + (z1 - z0) * t - 0.03), P(d + 0.02, w, z0 + (z1 - z0) * t - 0.03), P(d + 0.02, w, z0 + (z1 - z0) * t), P(d + 0.02, -w, z0 + (z1 - z0) * t)], P(near - 9, 0, z0)) }
    if (fine && fill === 'lattice') for (let i = -2; i <= 2; i++) for (const s of [1, -1]) {
      // Laths parallel to one edge, stopped by the other.
      const h = z1 - z0 - 0.3, w = half * k * 0.9, b = (i / 3) * w, t = Math.min(1, (w - s * b) / (2 * w))
      if (t > 0.1) bar(beam, P(d + 0.04, b, z0 + 0.06), P(d + 0.04, b + s * w * t, z0 + 0.06 + h * t), 0.02, 0.035, false)
    }
  }
}
/** An arch-headed panel on a wall: `n` the way it looks. */
function arch(p: Part, c: Axis, n: Axis, hw: number, z0: number, z1: number, out: number, k = 6) {
  const s: Axis = [-n[1], n[0]], P = (a: number, z: number): V3 => [c[0] + n[0] * out + s[0] * a, c[1] + n[1] * out + s[1] * a, z], q = [P(-hw, z0), P(hw, z0)]
  for (let i = 0; i <= k; i++) { const t = (i / k) * Math.PI; q.push(P(hw * Math.cos(t), z1 - hw + hw * Math.sin(t))) }
  face(p, q, [c[0] - n[0], c[1] - n[1], (z0 + z1) / 2])
}

// ------------------------------------------------------------------ the arcade storey, and the three skirts
const G = 0.62
box(timber, 0, 0, 3.75, 4.4, 0, 2.75, false)
box(beam, 0, 0, 3.8, 4.45, 0, 0.62)
for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) post(x * 3.75, y * 4.4, 0.22, 0, 2.7)
if (fine) {
  // The open gallery: round-headed arches on turned posts, six a bay on the ends and seven on the long side.
  const bay = (c: Axis, n: Axis, from: number, to: number, k: number) => {
    const s: Axis = [-n[1], n[0]], w = (to - from) / k
    for (let i = 0; i < k; i++) { const a = from + w * (i + 0.5); arch(dark, [c[0] + s[0] * a, c[1] + s[1] * a], n, w * 0.39, 1.72, 2.52, 0.02, 4) }
    const r = (a: number, b: number, z0: number, z1: number, o: number) => { const q = (z: number, d: number): V3[] => [[c[0] + s[0] * a, c[1] + s[1] * a], [c[0] + s[0] * b, c[1] + s[1] * b]].map(([x, y]) => [x + n[0] * d, y + n[1] * d, z] as V3); const [a0, b0] = q(z0, o), [a1, b1] = q(z1, o); face(beam, [a0, b0, b1, a1], [0, 0, z0]); const [e, f] = q(z1, 0); face(beam, [a1, b1, f, e], [0, 0, -99]) }
    r(from, to, 1.58, 1.68, 0.07); r(from, to, G, G + 0.12, 0.06)
    for (let i = 1; i < k; i += 1) r(from + w * i - 0.02, from + w * i + 0.02, G + 0.12, 1.58, 0.02)
  }
  for (const y of [1, -1]) { bay([0, y * 4.4], [0, y], 1.05, 3.5, 6); bay([0, y * 4.4], [0, y], -3.5, -1.05, 6) }
  bay([-3.75, 0], [-1, 0], 1.0, 4.15, 7); bay([-3.75, 0], [-1, 0], -4.15, -1.0, 7)
}
skirt(4.25, 4.95, 2.6, 2.62, 3.32, 4.7, 8)
box(timber, 0, 0, 2.6, 3.3, 4.3, 5.5, false)
for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) post(x * 2.6, y * 3.3, 0.17, 4.2, 5.35)
skirt(3.12, 3.9, 5.32, 1.92, 2.92, 6.95, 7)
box(timber, 0, 0, 1.9, 2.9, 6.5, 7.75, false)
for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) post(x * 1.9, y * 2.9, 0.14, 6.4, 7.75)
if (fine) {
  // Sill and head beams, and the boards' joints as battens.
  const belt = (x: number, y: number, z: number, h: number) => { for (const s of [1, -1]) { box(beam, 0, s * y, x, 0.05, z, z + h, true, true); box(beam, s * x, 0, 0.05, y, z, z + h, true, true) } }
  belt(1.92, 2.92, 6.93, 0.1); belt(1.92, 2.92, 7.42, 0.1); belt(2.62, 3.32, 4.68, 0.08)
  for (const s of [1, -1]) { for (let i = -3; i <= 3; i++) if (i) { box(beam, i * 0.6, s * 3.31, 0.03, 0.02, 4.5, 5.3, false); if (Math.abs(i) < 3) box(beam, i * 0.55, s * 2.91, 0.03, 0.02, 6.7, 7.5, false) } for (let i = -4; i <= 4; i++) { box(beam, s * 2.61, i * 0.68, 0.02, 0.03, 4.5, 5.3, false); box(beam, s * 1.91, i * 0.6, 0.02, 0.03, 6.7, 7.5, false) } }
}
// The main roof with its shingled gables, and the dragons on its ends.
for (const y of [1, -1] as const) { gable([0, y], 0, 3.3, 2.2, 7.65, 11.5, 'shingle', 0.38, 13); dragon([0, y * 3.3, 11.45], 0, y, 1.25) }
// The gabled dormers over the middle roof and the porches under them: on both ends and on the side to the promenade.
for (const [ax, m, o] of [[[0, 1], 4.6, 6.15], [[0, -1], 4.6, 6.15], [[-1, 0], 3.85, 4.95]] as [Axis, number, number][]) {
  const side: Axis = [-ax[1], ax[0]], wall = ax[0] ? 1.9 : 2.9, at = (d: number, s: number): Axis => [ax[0] * d + side[0] * s, ax[1] * d + side[1] * s]
  gable(ax, wall, m, 0.98, 5.35, 7.05, 'lattice', 0.3, 6)
  { const c = at((m - 0.35 + wall) / 2, 0), l = (m - 0.35 - wall) / 2; box(timber, c[0], c[1], ax[0] ? l : 0.8, ax[0] ? 0.8 : l, 3.6, 5.36, false) }
  for (const s of [1, -1]) { const c = at(m - 0.35, s * 0.8); post(c[0], c[1], 0.13, 3.4, 5.4) }
  gable(ax, m - 1.2, o, 1.0, 2.45, 4.55, 'open', 0, 7)
  for (const s of [1, -1]) { const c = at(o - 0.35, s * 0.8); post(c[0], c[1], 0.14, 0, 2.75); if (fine) box(beam, c[0], c[1], 0.19, 0.19, 0, G + 0.2) }
  // The porch's front between the posts, and the round-arched way in, dark.
  const f = at(o - 0.45, 0), P = (s: number, z: number, d = o - 0.45): V3 => { const c = at(d, s); return [c[0], c[1], z] }, back = P(0, 2, 0)
  face(timber, [P(-0.9, 2.35), P(0.9, 2.35), P(0, 4.3)], back)
  arch(dark, f, ax, 0.62, 0, 2.95, 0.03, fine ? 10 : 6)
  for (const s of [1, -1]) face(timber, [P(s * 0.62, 0), P(s * 0.86, 0), P(s * 0.86, 2.5), P(s * 0.62, 2.5)], back)
  if (fine) {
    for (const s of [1, -1]) { const c = at((o - 0.45 + (ax[0] ? 3.75 : 4.4)) / 2, s * 0.86), l = (o - 0.45 - (ax[0] ? 3.75 : 4.4)) / 2; box(timber, c[0], c[1], ax[0] ? l : 0.02, ax[0] ? 0.02 : l, 0, 2.6, false) }
    // The portal's carved jambs and arch band.
    const R = (t: number, r: number) => P(r * Math.cos(t), 2.33 + r * Math.sin(t), o - 0.4)
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI, b = ((i + 1) / 10) * Math.PI; face(carved, [R(a, 0.6), R(b, 0.6), R(b, 0.7), R(a, 0.7)], back) }
  }
  // Ridge crests with their knobbed end posts.
  for (const [d, z] of [[m, 7.05], [o, 4.55]]) { const c = at(d - 0.03, 0); box(beam, c[0], c[1], 0.07, 0.07, z - 0.35, z + 0.4); if (fine) { box(beam, c[0], c[1], 0.1, 0.1, z + 0.4, z + 0.47, true, true); box(beam, c[0], c[1], 0.075, 0.075, z + 0.47, z + 0.6); const e = at(d - 0.75, 0); box(beam, e[0], e[1], ax[0] ? 0.7 : 0.04, ax[0] ? 0.04 : 0.7, z - 0.02, z + 0.13) } }
}
if (fine) box(beam, 0, 0, 0.04, 3.2, 11.45, 11.62)
// The belfry astride the ridge: a carved panel on each side, a gabled roof with its own dragons, and the two-tiered lantern.
box(timber, 0, 0, 0.86, 1.2, 9.4, 12.45, false)
for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) post(x * 0.9, y * 1.22, 0.09, 9.2, 12.4)
for (const y of [1, -1] as const) { gable([0, y], 0, 1.6, 1.18, 12.25, 14.2, 'open', 0, 6); face(timber, [[-0.98, y * 1.25, 12.35], [0.98, y * 1.25, 12.35], [0, y * 1.25, 14.05]], [0, 0, 13]); dragon([0, y * 1.6, 14.15], 0, y, 1.05) }
if (fine) {
  for (const s of [1, -1]) {
    face(timber, [[s * 0.875, -0.85, 10.35], [s * 0.875, 0.85, 10.35], [s * 0.875, 0.85, 12.1], [s * 0.875, -0.85, 12.1]], [0, 0, 11])
    // Twining stems cut through the panel, as dark bars.
    for (const y of [-0.55, -0.18, 0.18, 0.55]) for (let i = 0; i < 5; i++) bar(dark, [s * 0.885, y + (i % 2 ? 0.1 : -0.1), 10.45 + i * 0.32], [s * 0.885, y + (i % 2 ? -0.1 : 0.1), 10.77 + i * 0.32], 0.02, 0.035, false)
  }
  for (const y of [1, -1]) for (const [x, z] of [[-0.3, 12.8], [0.3, 12.8], [0, 13.3]]) arch(dark, [x, y * 1.25], [0, y], 0.07, z, z + 0.14, 0.02, 6)
}
box(timber, 0, 0, 0.45, 0.45, 13.4, 14.95, false)
{
  const cap = (e: number, z0: number, t: number, z1: number, n: number) => { const E = rect(0, 0, e, e, z0), T = rect(0, 0, t, t, z1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; slope(E[i], E[j], T[i], T[j], n); if (fine) bar(beam, [E[i][0], E[i][1], E[i][2] + 0.04], [T[i][0], T[i][1], T[i][2] + 0.04], 0.05, 0.035) } face(beam, E, [0, 0, 1e3]) }
  cap(0.82, 14.85, 0.28, 15.65, 5); box(timber, 0, 0, 0.28, 0.28, 15.6, 15.95, false); cap(0.46, 15.88, 0.15, 16.22, 3); box(beam, 0, 0, 0.15, 0.15, 16.2, 16.28)
}
if (fine) { box(beam, 0, 0, 0.07, 0.07, 16.28, 16.75); box(beam, 0, 0, 0.04, 0.04, 16.75, 17.42); stack(carved, [rect(0, 0, 0.04, 0.04, 17.38), rect(0, 0, 0.09, 0.09, 17.47), rect(0, 0, 0.09, 0.09, 17.54), rect(0, 0, 0.03, 0.03, 17.6)]) } else box(beam, 0, 0, 0.06, 0.06, 16.28, 17.6)

// ------------------------------------------------------------------------------------------------- output
/** At night warm lights under every eave wash the board walls and the gables, and lamps on the ground the arcade's boards; the roofs stay dark. */
const warm = (p: V3, n: V3) => (Math.abs(n[2]) > 0.5 ? 0 : p[2] < 2.8 ? 0.55 : 1)
const all = [
  { part: timber, material: { ...finish('stave-timber', 0x6c4d40), floodlight: warm } },
  { part: beam, material: { ...finish('stave-beam', 0x50423b), floodlight: (p: V3, n: V3) => 0.35 * warm(p, n) } },
  { part: shingle, material: { ...finish('stave-shingle', 0x82756a), floodlight: (p: V3, n: V3) => (Math.abs(n[1]) > 0.98 && p[2] > 7.6 && p[2] < 11.45 ? 0.85 : 0) } },
  { part: carved, material: { ...finish('stave-carving', 0x9c7850), floodlight: (p: V3, n: V3) => 0.5 * warm(p, n) } },
  { part: dark, material: finish('stave-shadow', 0x4a4340) },
].filter((m) => m.part.triangles)
const triangles = all.reduce((s, m) => s + m.part.triangles, 0)
const glb = writeGlb('Norway stave church, EPCOT', all, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 315, osm: 'way/199705813', height: 17.6 })
const out = new URL(`../models/wdw-epcot-norway${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
if (triangles > (fine ? 40000 : 5000) || glb.length > (fine ? 1.5e6 : 250e3)) throw new Error(`Over budget: ${triangles} triangles, ${glb.length} bytes`)
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes;`, all.map((m) => `${m.material.name} ${m.part.triangles}`).join(', '))
if (!process.argv[2]) await Bun.$`bun ${import.meta.path} detail`
