/**
 * Hover & Dodge, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-hover-and-dodge.ts
 * writes models/carowinds-hover-and-dodge.glb and models/carowinds-hover-and-dodge.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the middle of
 * the roof. Dodgems by Preston & Barbieri (2023) in the park's old twelve-sided
 * dodgem hall, behind a make-believe control tower that carries the name sign.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain; ground here
 *   196.37 m NAVD88): the roof's axis, its slope, its twelve hips (22.5 degrees and
 *   every 30 on), apex 7.65 m, flat edge 3.72 to 3.78 m, 17.68 m out to a corner;
 *   the tower's hexagonal roof (9.86 m) and deck (7.35 m), their place and size.
 * - The camera of photo 53006844409, fitted to those (3 px of 1024): fascia from 2.93
 *   to 3.78 m, rail to 4.86 m, the tower's legs and steps, and the sign: 1.75 m
 *   wide, 2.8 to 4.95 m up, on the face that looks east.
 * - Photo 53007059680, by angles against the hall's corners: the wall starts at 232
 *   degrees and runs clockwise; centre column 0.3 m, blue ring 4.5 m across.
 * - Lidar USGS_LPC_NC_Phase4_Mecklenburg_2016: wall returns from 120 to 210 degrees.
 *
 * Photos (evidence): Jeremy Thompson, 14 June 2023, CC BY 2.0
 * - Flickr 53006844409 (tower and sign, from the east; the letters are drawn over
 *   it, straightened), 53007059680 (through the hall from the entrance),
 *   53006677236 and 53006675851 (inside: the wall, the cars, their lights).
 * - NC OneMap orthophoto and NAIP of April and June 2025: roof and its colours.
 *
 * Estimated: the wall's far end (112 degrees), its plain outside, the rail's
 * posts, the number and places of the cars, the tower's far side. The hall's
 * floor is 0.5 m too high, as the map's coarse terrain would otherwise cover
 * it. Left out: gates, mesh fences, planters, the wall's painted dials and its
 * HOVER CRAFT TESTING letters, the wires of the rails.
 *
 * Night: no open night photo. The blue lamp bars under the roof's edge, the
 * wall's blue outline, the tower's two spotlights and the eaves' downlights are
 * lit even in the day photos, so they glow; pale paint has a low wash. The
 * cabin is dark behind its glass.
 * No bare metal: tower, fascia and sign are painted; the cars' silver is paint.
 *
 * It moves, close up only (see "Animation" in STYLE.md): every car is a node on the
 * floor at its own middle. A 90 s loop: the cars stand, set off one after another,
 * drive round the column counter-clockwise, the way they are parked, and come back
 * each to its own place. Fourteen weave round the outside twice; six go round
 * inside them four times. No speed or ride time is published for them; estimated
 * here at about 8 km/h outside and 9.5 inside, 13 at most. Invented: every path.
 * The cars dodge and never touch; real ones bump, and drive less neatly.
 */
import { Part, axisAngle, writeGlb, type ChannelSpec, type MaterialSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { FLOODLIGHT, finish } from './palette'
import { TAU, P, bar, box, deg, lathe, poly, prism, setRotations } from './carowinds-windseeker'
import { cutout } from './carowinds-fury-325'
import { disc, type Pt } from './carowinds-air-racers'
import { about, keyTimes, turned, type Run } from './ride-motion'

/** Height (NAVD88) of y = 0, the lowest map terrain under the model; G lifts heights measured above 196.37 m. */
const DATUM = 196.3, G = 196.37 - DATUM, FLOOR = 0.5
const B = [73.269, -226.081]                    // the roof's axis in the lidar's frame; OSM is 0.55 m north of it
const N = 12, A0 = deg(22.5), RIM = 17.68
const corner = (i: number, r: number, z: number) => P(r, A0 + (i / N) * TAU, z)

const M = {
  grey: finish('tower-grey', 0xbcc2c5),          // fascia, tower, sign frame and letters
  white: finish('soffit-white', 0xe6e7e4),
  roof: finish('roof-taupe', 0xa8a493),
  dark: finish('hall-dark', 0x4a4b52),           // ceiling, floor, wall panels, bumpers
  purple: finish('sign-purple', 0x6f4fa0),
  red: finish('chevron-red', 0xe2574d),
  green: finish('car-green', 0x3f9d4c),
  blue: finish('car-blue', 0x3673b8),
  violet: finish('car-violet', 0xa94a9c),
  glass: finish('glass-cabin', 0x5f7684),
  neon: finish('neon-hover-blue', 0x4d62ff),
  lamp: FLOODLIGHT,
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
const LOW: Partial<Record<K, K>> = { white: 'grey', glass: 'dark', green: 'blue', violet: 'purple' }

// ----------------------------------------------------------------- hall ----
/** The facets whose lower edge carries the wall: 112.5 to 232.5 degrees. */
const WALLED = [3, 4, 5, 6]
function hall(S: Set, detail: boolean) {
  const ring = (prof: Pt[], pick: (b: number) => K) => lathe(prof, (b) => S[pick(b)], N, true, A0)
  // floor slab, fascia and roof from outside in, soffit and ceiling
  ring([[17.3, 0], [17.3, FLOOR], [0, FLOOR]], (b) => (b ? 'dark' : 'grey'))
  ring([[RIM, 2.93 + G], [RIM, 3.78 + G], [RIM - 0.35, 3.78 + G], [RIM - 0.35, 3.72 + G], [16, 3.75 + G]], (b) => (b ? 'white' : 'grey'))
  ring([[16, 3.75 + G], [0, 7.66 + G]], () => 'roof')
  ring([[0, 2.93 + G], [16.2, 2.93 + G], [RIM, 2.93 + G]], (b) => (b ? 'white' : 'dark'))
  // the hips' pale battens and the cap where they meet
  for (let i = 0; i < N; i++) {
    const a = A0 + (i / N) * TAU, w = detail ? 0.1 : 0.16, s: V3 = [-Math.sin(a) * w, Math.cos(a) * w, 0], lift = detail ? 0.07 : 0.05
    const lo = P(15.95, a, 3.77 + G), hi = P(0.6, a, 7.52 + G), up = (p: V3, k: number, z: number): V3 => [p[0] + s[0] * k, p[1] + s[1] * k, p[2] + z]
    if (detail) prism(S.white, [up(lo, -1, -0.05), up(lo, 1, -0.05), up(lo, 0.7, lift), up(lo, -0.7, lift)], [up(hi, -1, -0.05), up(hi, 1, -0.05), up(hi, 0.7, lift), up(hi, -0.7, lift)], 'b')
    else poly(S.white, [up(lo, -1, lift), up(lo, 1, lift), up(hi, 1, lift), up(hi, -1, lift)], [0, 0, 1])
  }
  lathe([[0.75, 7.44 + G], [0.75, 7.6 + G], [0, 7.8 + G]], () => S.white, detail ? 12 : 6, true)
  // the rail round the roof's edge
  for (let i = 0; i < N; i++) {
    const a = corner(i, RIM - 0.1, 4.83 + G), b = corner(i + 1, RIM - 0.1, 4.83 + G), n = detail ? 4 : 1
    bar(S.grey, a, b, detail ? 0.035 : 0.06, 3)
    for (let j = 0; j < n; j++) { const t = j / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; bar(S.grey, [x, y, 3.76 + G], [x, y, 4.83 + G], detail ? 0.03 : 0.05, 3) }
  }
  // the posts at the corners, with their three red rings, and the wall
  for (let i = 0; i < N; i++) {
    const a = A0 + (i / N) * TAU, c = corner(i, 16.75, 0), r = 0.27
    const post = (p: Part, z0: number, z1: number, k: number, skip: string) => { const q = (z: number) => [45, 135, 225, 315].map((d): V3 => { const t = a + deg(d); return [c[0] + r * k * Math.SQRT2 * Math.cos(t), c[1] + r * k * Math.SQRT2 * Math.sin(t), z] }); prism(p, q(z0), q(z1), skip) }
    if (!WALLED.includes(i) || !WALLED.includes((i + N - 1) % N)) post(S.grey, FLOOR, 2.93 + G, 1, 'ab')
    if (detail && !WALLED.includes(i) && !WALLED.includes((i + N - 1) % N)) for (const z of [2.35, 2.48, 2.61]) post(S.red, z + G, z + 0.07 + G, 1.06, '')
    if (!WALLED.includes(i)) continue
    const at = (t: number, rr: number, z: number): V3 => { const p = corner(i, rr, z), q = corner(i + 1, rr, z); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z] }
    const face = (p: Part, rr: number, sh: Pt[], out: number) => poly(p, sh.map(([t, z]) => at(t, rr, z)), P(out, a + TAU / N / 2, 0)), top = 2.93 + G
    face(S.grey, 17.34, [[0, 0], [1, 0], [1, top], [0, top]], 1)
    // inside: dark panels under a purple band whose stepped edge is lit blue
    face(S.dark, 17, [[0, FLOOR], [1, FLOOR], [1, top], [0, top]], -1)
    const z = (v: number) => FLOOR + v, sign = i === 6
    const edge: Pt[] = sign ? [[1, 0.95], [0.5, 0.95], [0.42, 1.35], [0.34, 1.98], [0, 2.1]] : [[1, 2.1], [0.72, 1.98], [0.62, 1.5], [0.36, 1.5], [0.26, 1.98], [0, 2.1]]
    for (let j = 1; j < edge.length; j++) { const [p, q] = [edge[j - 1], edge[j]]; face(S.purple, 16.97, [[p[0], z(p[1])], [q[0], z(q[1])], [q[0], top], [p[0], top]], -1); if (detail) face(S.neon, 16.94, [[p[0], z(p[1])], [q[0], z(q[1])], [q[0], z(q[1]) + 0.08], [p[0], z(p[1]) + 0.08]], -1) }
    if (detail) for (const [t0, t1, v0, v1, k] of [[0.08, 0.2, 1.45, 1.72, 'red'], [0.23, 0.28, 1.15, 1.5, 'green'], [0.8, 0.9, 1.1, 1.4, 'red']] as [number, number, number, number, K][]) if (!sign || t1 < 0.4) face(S[k], 16.93, [[t0, z(v0)], [t1, z(v0)], [t1, z(v1)], [t0, z(v1)]], -1)
  }
  // the centre column, its blue ring, and the blue lamp bars at the ceiling's edge
  lathe([[0.15, FLOOR], [0.15, 2.93 + G]], () => S.grey, detail ? 8 : 4, true)
  if (detail) lathe([[1.9, 2.72 + G], [2.25, 2.72 + G], [2.25, 2.93 + G]], () => S.blue, 8, true, TAU / 16)
  if (detail) lathe([[1.9, 2.93 + G], [1.9, 2.72 + G]], () => S.blue, 8, true, TAU / 16)
  if (detail) for (let i = 0; i < N; i++) for (const s of [-0.75, 0.75]) {
    const a = A0 + ((i + 0.5) / N) * TAU, c = P(16, a, 2.82 + G), t: V3 = [-Math.sin(a), Math.cos(a), 0], e = (k: number): V3 => [c[0] + t[0] * (s + k), c[1] + t[1] * (s + k), c[2]]
    bar(S.neon, e(-0.55), e(0.55), 0.045, 4, true)
  }
  // downlights in the eaves, by the entrance and round the open side
  for (let i = 0; i < N; i++) if (!WALLED.includes(i)) for (const s of detail ? [-2.2, 2.2] : [0]) {
    const a = A0 + ((i + 0.5) / N) * TAU, c = P(16.65, a, 2.915 + G), r = detail ? 0.1 : 0.18
    poly(S.lamp, disc(c[0] - Math.sin(a) * s, c[1] + Math.cos(a) * s, r, detail ? 8 : 4).map(([x, y]): V3 => [x, y, c[2]]), [0, 0, -1])
  }
}

// ---------------------------------------------------------------- tower ----
const T: Pt = [83.354 - B[0], -209.096 - B[1]]
const hex = (k: number, r: number, z: number): V3 => { const p = P(r, A0 + (k / 6) * TAU, z + G); return [p[0] + T[0], p[1] + T[1], p[2]] }
const leg = (k: number, z: number) => hex(k, 1.97 - (z / 6.67) * 0.25, z)
function tower(S: Set, detail: boolean) {
  const band = (prof: Pt[], k: K) => { for (let b = 1; b < prof.length; b++) for (let i = 0; i < 6; i++) { const [p, q] = [prof[b - 1], prof[b]], m = P(1, A0 + ((i + 0.5) / 6) * TAU, 0), dr = q[0] - p[0], dz = q[1] - p[1]; const pts = [hex(i, p[0], p[1]), hex(i + 1, p[0], p[1]), hex(i + 1, q[0], q[1]), hex(i, q[0], q[1])]; poly(S[k], !p[0] ? pts.slice(1) : q[0] ? pts : pts.slice(0, 3), [m[0] * dz, m[1] * dz, -dr]) } }
  for (let k = 0; k < 6; k++) {
    const w = 0.13, a = A0 + (k / 6) * TAU, sq = (z: number) => { const c = leg(k, z); return [45, 135, 225, 315].map((d): V3 => [c[0] + w * Math.SQRT2 * Math.cos(a + deg(d)), c[1] + w * Math.SQRT2 * Math.sin(a + deg(d)), c[2]]) }
    prism(S.grey, sq(-G), sq(6.7), 'ab')
    // girts at two heights and a cross between and above them
    const h = [2.4, 4.5, 6.6], n = detail ? 4 : 3
    for (const z of h.slice(0, 2)) bar(S.grey, leg(k, z), leg(k + 1, z), detail ? 0.085 : 0.1, 4)
    for (const [z0, z1] of [[0.25, 2.4], [2.4, 4.5], [4.5, 6.6]]) if (detail || z0 > 4) { bar(S.grey, leg(k, z0), leg(k + 1, z1), 0.045, n); bar(S.grey, leg(k + 1, z0), leg(k, z1), 0.045, n) }
  }
  // the stepped deck, the cabin with its outward-leaning windows, and its roof
  band(detail ? [[0, 6.67], [2, 6.67], [2.02, 6.9], [2.2, 6.92], [2.2, 7.08], [2.32, 7.1], [2.32, 7.35], [1.5, 7.35]] : [[0, 6.67], [2, 6.67], [2.32, 6.95], [2.32, 7.35], [1.5, 7.35]], 'grey')
  band([[1.5, 7.35], [1.52, 7.75]], 'grey')
  band([[1.48, 7.75], [1.72, 9.4]], 'glass')
  band(detail ? [[1.6, 9.4], [1.95, 9.4], [1.95, 9.6], [2.06, 9.62], [2.06, 9.86], [0, 9.86]] : [[1.6, 9.4], [2.06, 9.5], [2.06, 9.86], [0, 9.86]], 'grey')
  for (let k = 0; k < 6; k++) {
    bar(S.white, hex(k, 1.52, 7.4), hex(k, 1.76, 9.42), detail ? 0.09 : 0.11, 4)
    if (!detail) continue
    bar(S.grey, hex(k, 2.2, 7.35), hex(k, 2.2, 8.3), 0.07, 4, true)
    for (const z of [7.8, 8.25]) bar(S.grey, hex(k, 2.2, z), hex(k + 1, 2.2, z), 0.018, 3)
  }
  // two spotlights on the deck's north-east edge
  const a = A0 + TAU / 12, o = P(1, a, 0), t: V3 = [-o[1], o[0], 0]
  for (const s of [-0.1, 0.35]) {
    const at = (u: number, v: number, w: number): V3 => [T[0] + o[0] * (2.05 + w) + t[0] * (s + u), T[1] + o[1] * (2.05 + w) + t[1] * (s + u), 7.5 + G + v - w * 0.35]
    const r = detail ? 0.13 : 0.16, k = detail ? 8 : 4, d = disc(0, 0, r, k, Math.PI / k)
    prism(S.dark, disc(0, 0, r * 0.5, k, Math.PI / k).map(([u, v]) => at(u, v, 0)), d.map(([u, v]) => at(u, v, 0.28)))
    poly(S.lamp, disc(0, 0, r * 0.88, k, Math.PI / k).map(([u, v]) => at(u, v, 0.3)), sub3(at(0, 0, 1), at(0, 0, 0)))
  }
}
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

// ----------------------------------------------------------------- sign ----
/** Pixels of the straightened photo, 370.4 to a metre, to metres right of the face's middle and up. */
const px = ([x, y]: Pt): Pt => [x / 370.4 - 1.3, 5.2 - y / 370.4]
const SIGN = A0 - TAU / 12                        // the way the sign looks: 7.5 degrees south of east
function onSign(u: number, v: number, w: number): V3 {
  const o = P(1, SIGN, 0), r = 1.79 - (v - 3) * 0.045 + w
  return [T[0] + o[0] * r - o[1] * u, T[1] + o[1] * r + o[0] * u, v + G]
}
/** A rounded box from (x0, y0) to (x1, y1) in pixels, with `n` steps to a corner; radii for its left and right sides. */
function pill(x0: number, y0: number, x1: number, y1: number, rl: number, rr: number, n: number): Pt[] {
  const c: [number, number, number, number][] = [[x0 + rl, y0 + rl, rl, 180], [x1 - rr, y0 + rr, rr, 270], [x1 - rr, y1 - rr, rr, 0], [x0 + rl, y1 - rl, rl, 90]]
  return c.flatMap(([x, y, r, a]) => Array.from({ length: n + 1 }, (_, i): Pt => { const t = deg(a + (90 * i) / n); return [x + r * Math.cos(t), y + r * Math.sin(t)] }))
}
/** A letter with a counter: a strip between two outlines of equal length. */
function loop(p: Part, outer: Pt[], inner: Pt[], w0: number, w1: number, sides: boolean) {
  const o = outer.map(px), q = inner.map(px), f = sub3(onSign(0, 3, 1), onSign(0, 3, 0)), c = q.reduce((s, v): Pt => [s[0] + v[0] / q.length, s[1] + v[1] / q.length], [0, 0] as Pt)
  o.forEach((a, i) => {
    const j = (i + 1) % o.length, b = o[j], d = q[i], e = q[j], same = (s: Pt, t: Pt) => Math.hypot(s[0] - t[0], s[1] - t[1]) < 1e-6
    const pts = same(d, e) ? [a, b, d] : same(a, b) ? [a, e, d] : [a, b, e, d]
    if (new globalThis.Set(pts.map(String)).size > 2) poly(p, pts.map(([u, v]) => onSign(u, v, w1)), f)
    if (!sides) return
    const wall = (s: Pt, t: Pt, k: number) => { if (same(s, t)) return; const m: Pt = [(s[0] + t[0]) / 2 - c[0], (s[1] + t[1]) / 2 - c[1]]; let n: Pt = [t[1] - s[1], s[0] - t[0]]; if (n[0] * m[0] + n[1] * m[1] < 0) n = [-n[0], -n[1]]; poly(p, [onSign(...s, w0), onSign(...t, w0), onSign(...t, w1), onSign(...s, w1)], sub3(onSign(n[0] * k, 3 + n[1] * k, 0), onSign(0, 3, 0))) }
    wall(a, b, 1); wall(d, e, -1)
  })
}
function sign(S: Set, detail: boolean) {
  const w = 0.12, n = detail ? 4 : 1, cut = (k: K, pts: Pt[], w1: number, w0?: number) => cutout(S[k], pts.map(px), onSign, w1, w0)
  cut('grey', pill(145, 18, 815, 925, 50, 50, detail ? 4 : 2), w, -0.02)
  cut('purple', [[240, 50], [715, 50], [790, 125], [790, 805], [705, 880], [265, 880], [165, 795], [165, 135]], w + 0.012)
  cut('grey', [[62, 450], [120, 352], [828, 352], [888, 445], [828, 554], [122, 554]], w + 0.08, w)
  cut('dark', [[252, 450], [302, 368], [655, 368], [700, 445], [648, 530], [298, 530]], w + 0.092)
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {                        // three chevrons either side
    const f = (x: number) => (s < 0 ? x : 950 - x), d = i * 57, c: Pt[] = [[118, 368], [155, 368], [112, 450], [158, 536], [122, 536], [74, 450]]
    cut('red', c.map(([x, y]): Pt => [f(x + d), y]), w + 0.1, detail ? w + 0.08 : undefined)
  }
  // HOVER and DODGE: a heavy condensed gothic, one stroke weight
  const w1 = w + (detail ? 0.07 : 0.03), w0 = detail ? w + 0.012 : undefined, letter = (pts: Pt[]) => cut('grey', pts, w1, w0)
  const O = (x: number, y: number, rl = 46) => loop(S.grey, pill(x, y, x + 97, y + 218, rl, 46, n), pill(x + 37, y + 36, x + 60, y + 182, Math.min(rl * 0.25, 11), 11, n), w + 0.012, w1, detail)
  const E = (x: number, y: number) => letter([[x, y], [x + 71, y], [x + 71, y + 34], [x + 37, y + 34], [x + 37, y + 90], [x + 66, y + 90], [x + 66, y + 124], [x + 37, y + 124], [x + 37, y + 184], [x + 71, y + 184], [x + 71, y + 218], [x, y + 218]])
  const a = 102, b = 598
  letter([[217, a], [253, a], [253, a + 90], [277, a + 90], [277, a], [313, a], [313, a + 218], [277, a + 218], [277, a + 124], [253, a + 124], [253, a + 218], [217, a + 218]])
  O(333, a)
  letter([[440, a], [477, a], [490, a + 150], [503, a], [539, a], [513, a + 218], [467, a + 218]])
  E(555, a)
  loop(S.grey, pill(643, a, 736, a + 128, 1, 40, n), pill(680, a + 34, 699, a + 94, 1, 10, n), w + 0.012, w1, detail)
  letter([[643, a + 128], [680, a + 128], [680, a + 218], [643, a + 218]])
  letter([[690, a + 124], [724, a + 112], [735, a + 145], [735, a + 218], [698, a + 218], [698, a + 145]])
  O(228, b, 2); O(340, b); O(452, b, 2); E(677, b)
  const g = (r: Pt[]) => r, G0 = pill(563, b, 660, b + 218, 46, 46, n), GI = pill(600, b + 36, 623, b + 182, 11, 11, n), m = n + 1
  // the G runs from its right-hand end over the top, down, and up to the spur
  letter(g([[660, b + 74], ...G0.slice(m, 2 * m).reverse(), ...G0.slice(0, m).reverse(), ...G0.slice(3 * m).reverse(), ...G0.slice(2 * m, 3 * m).reverse(), [660, b + 100], [612, b + 100], [612, b + 130], [623, b + 130], ...GI.slice(2 * m, 3 * m), ...GI.slice(3 * m), ...GI.slice(0, m), ...GI.slice(m, 2 * m), [623, b + 74]]))
  if (!detail) return
  // AND: wide and light
  const v1 = w + 0.115, v0 = w + 0.092, and = (pts: Pt[]) => cut('grey', pts, v1, v0), t = 410, z = 494
  and([[323, z], [366, t], [381, t], [416, z], [396, z], [373, 432], [343, z]]); and([[352, 470], [394, 470], [398, 482], [347, 482]])
  and([[427, z], [427, t], [447, t], [497, 468], [497, t], [515, t], [515, z], [496, z], [445, 436], [445, z]])
  loop(S.grey, pill(533, t, 628, z, 1, 20, 3), pill(551, t + 17, 609, z - 17, 1, 8, 3), v0, v1, true)
  for (const [x, y] of [[180, 65], [766, 53], [196, 858], [774, 844]] as Pt[]) { const d = disc(x, y, 14, 6), c = px([x, y]); d.forEach((p, i) => { const q = d[(i + 1) % 6]; poly(S.white, [onSign(...px(p), w), onSign(...px(q), w), onSign(...c, w + 0.03)], sub3(onSign(0, 3, 1), onSign(0, 3, 0))) }) }
}

// ----------------------------------------------------------------- cars ----
/** About the floor at its middle, nose to +x: bumper, shell, engine pods, headrest and the pole to the ceiling's mesh. */
function car(S: Set, colour: K, detail: boolean) {
  const top = 2.93 + G - FLOOR
  const plan = (k: number, z: number): V3[] => (detail ? [[0.98, 0.25], [0.8, 0.5], [-0.75, 0.56], [-0.95, 0.35]] : [[0.95, 0.4], [-0.92, 0.5]] as Pt[]).flatMap(([x, y]): V3[] => [[x * k, y * k, z]]).concat((detail ? [[-0.95, -0.35], [-0.75, -0.56], [0.8, -0.5], [0.98, -0.25]] : [[-0.92, -0.5], [0.95, -0.4]] as Pt[]).map(([x, y]): V3 => [x * k, y * k, z]))
  prism(S.dark, plan(1, 0.05), plan(1, 0.27), 'a')
  if (!detail) { prism(S[colour], plan(0.88, 0.27), plan(0.7, 0.62), 'a'); bar(S.dark, [-0.72, 0, 0.6], [-0.72, 0, top], 0.03, 3); return }
  const wedge = (y0: number, y1: number, r: Pt[], p: Part) => cutout(p, r, (u, v, w) => [u, w, v], y1, y0)
  for (const s of [-1, 1]) {
    const y = [s * 0.3, s * 0.48].sort((a, b) => a - b); wedge(y[0], y[1], [[0.86, 0.27], [0.8, 0.42], [0.2, 0.55], [-0.35, 0.52], [-0.8, 0.68], [-0.85, 0.27]], S[colour])
    prism(S.grey, disc(0, 0, 0.12, 6).map(([u, v]): V3 => [-0.85, s * 0.5 + u, 0.46 + v]), disc(0, 0, 0.14, 6).map(([u, v]): V3 => [-0.3, s * 0.5 + u, 0.46 + v]))
  }
  wedge(-0.3, 0.3, [[0.86, 0.27], [0.8, 0.42], [0.35, 0.58], [0.3, 0.27]], S[colour])
  wedge(-0.28, 0.28, [[0.3, 0.27], [0.3, 0.32], [-0.35, 0.36], [-0.52, 0.85], [-0.66, 0.85], [-0.6, 0.27]], S.dark)   // the bench
  box(S[colour], -0.88, -0.6, -0.36, 0.36, 0.86, 0.93)                                                            // the spoiler
  bar(S.grey, [-0.75, 0, 0.3], [-0.75, 0, 0.95], 0.06, 4); bar(S.dark, [-0.75, 0, 0.95], [-0.75, 0, top], 0.022, 3)
  bar(S.dark, [0.32, -0.28, 0.5], [0.12, -0.28, 0.85], 0.03, 3); bar(S.dark, [0.32, 0.28, 0.5], [0.12, 0.28, 0.85], 0.03, 3); bar(S.dark, [0.12, -0.3, 0.85], [0.12, 0.3, 0.85], 0.04, 3, true)
}
/** Where the cars stand, x, y and heading in degrees: loosely round the column, as in the photos. */
const CARS: [number, number, number][] = [
  [12.6, 3.2, 95], [13.2, -1.4, 80], [12.1, -5.8, 70], [9.4, -9.6, 40], [5.2, -12.2, 20], [0.4, -13.3, 5], [-4.6, -12.4, -20], [-8.8, -9.4, -45],
  [9.2, 6.4, 130], [8.8, 0.6, 88], [7.9, -4.2, 60], [3.6, -7.8, 15], [-1.5, -8.6, -8], [5.6, 11, 150], [1, 12.8, 178], [-4.4, 11.9, 200],
  [2.4, 7.4, 170], [-6.8, -3.6, -75], [-12.2, -4, -80], [-11.8, 4.6, -110],
]

// ---------------------------------------------------------------- motion ----
const LOOP = 90
/**
 * Car i's path round the hall, as the share u of it driven: whole rounds at the
 * distance from the column where the car is parked, weaving in and out and
 * falling back and catching up in between. It leaves and comes home along the
 * way the car is parked, so it never slides sideways.
 */
function path(i: number) {
  const [x, y, h] = CARS[i], r0 = Math.hypot(x, y), a0 = Math.atan2(y, x), inner = r0 < 10, rounds = inner ? 4 : 2, long = rounds * TAU * r0
  const off = Math.tan(deg(h) - a0 - Math.PI / 2 - Math.round((deg(h) - a0 - Math.PI / 2) / TAU) * TAU), k = i * 2.4
  const calm = (u: number) => Math.sin(Math.PI * u) ** 2
  const lane = inner ? 7.6 : 13.1, sway = inner ? 1.3 : 1.05
  return (u: number): Pt => {
    const s = u * long, e = (1 - u) * long, w = Math.min(1, calm(u) * 6), c = w * w * (3 - 2 * w)
    const r = r0 + (lane - r0) * c + c * sway * Math.sin(u * TAU * rounds * 2.5 + k) - off * (s * Math.exp(-s / 1.5) - e * Math.exp(-e / 1.5))
    const a = a0 + rounds * TAU * u + c * (inner ? 0.07 : 0.075) * Math.sin(u * TAU * rounds * 1.5 + k * 1.7)
    return [r * Math.cos(a), r * Math.sin(a)]
  }
}
function motion() {
  const cars = CARS.map(([x, y, h], i) => {
    // neighbours start and stop at nearly the same time, so that nobody drives into a car still standing
    const wave = Math.sin(Math.atan2(y, x)), on = path(i), run: Run = { start: 4.7 + 0.7 * wave, up: 5, down: 6, end: 86.3 + 0.7 * wave }, u = (t: number) => turned(run, 1, t) / TAU
    // the way it faces is the way it goes, without a jump past half a turn
    const n = 4000, face = [deg(h)]
    for (let j = 1; j <= n; j++) { const p = on(Math.max(0, (j - 0.5) / n)), q = on(Math.min(1, (j + 0.5) / n)), d = Math.atan2(q[1] - p[1], q[0] - p[0]); face.push(d + Math.round((face[j - 1] - d) / TAU) * TAU) }
    face[n] = deg(h) + Math.round((face[n] - deg(h)) / TAU) * TAU
    const heading = (t: number) => { const f = u(t) * n, j = Math.min(n - 1, Math.floor(f)); return face[j] + (face[j + 1] - face[j]) * (f - j) }
    return { at: (t: number) => on(u(t)), heading }
  })
  const times = keyTimes(LOOP, 0.05, 0.06, cars.map((c) => c.heading), cars.flatMap((c) => [(t: number) => c.at(t)[0], (t: number) => c.at(t)[1]]))
  const channels: ChannelSpec[] = cars.flatMap((c, node): ChannelSpec[] => [
    { node, path: 'translation', values: times.map((t): V3 => [...c.at(t), FLOOR]) },
    { node, path: 'rotation', values: times.map((t) => about([0, 0, 1], c.heading(t))) },
  ])
  return { name: 'ride', times, channels }
}

async function write(detail: boolean) {
  const S = newSet()
  hall(S, detail); tower(S, detail); sign(S, detail)
  const own = (k: K) => k === 'neon' || k === 'lamp' || k === 'glass'
  const lit = (k: K): MaterialSpec => (own(k) ? M[k] : { ...M[k], floodlight: (_, n) => 0.32 - 0.12 * n[2] })
  const list = (s: Set) => {
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = detail ? k : LOW[k] ?? k, p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: lit(k) }))
  }
  const kinds = (['green', 'blue', 'violet'] as K[]).map((c) => { const s = newSet(); car(s, c, detail); return list(s) })
  const nodes: NodeSpec[] = [], turns = new Map<string, Quat>()
  CARS.forEach(([x, y, h], i) => { nodes.push({ name: `car-${i + 1}`, translation: [x, y, FLOOR], parts: kinds[i % 3] }); turns.set(`car-${i + 1}`, axisAngle([0, 0, 1], deg(h))) })
  const root = list(S)
  const glb = setRotations(writeGlb('Hover & Dodge', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 9.86 + G,
  }, detail ? { nodes, animation: motion() } : { nodes }), turns)
  const all = [...root, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 12_000 : 2600)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-hover-and-dodge${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
