/**
 * Electro-Spin, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-electro-spin.ts
 * writes models/carowinds-electro-spin.glb and models/carowinds-electro-spin.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. A Mondial Top Scan
 * (County Fair, 2017, bought second-hand): a leaning arm on a leaning
 * support, and at its foot a star of six floorless gondolas of five seats.
 * Drawn as it stands for loading, which is how the lidar caught it.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain): the
 *   arm's front face, tilt (32 degrees), widths and top (13.0 m over the pad
 *   at the hub); the support's back edge and posts; the star's centre, its
 *   phase (23 degrees), reach (5.35 m) and seat tops (1.45 m); the concrete
 *   pad, a true plane falling 7 degrees to the north-east, which the star lies
 *   parallel to; the booth, shed and queue roofs; the blue wall (top 3 m) and
 *   the tops of the banner posts and flags.
 * - OSM (ODbL): the shed (way/890899143). Its queue roof (way/893539968) was
 *   moved to the lidar's.
 *   NC OneMap orthoimagery: the booth's roof, colours of roofs and pad.
 * - Counts from photos: 6 gondolas, 5 seats each, 6 banners. Coasterpedia
 *   gives 36 riders; the seats numbered 1 to 5 in the photo make 30.
 *
 * Photos (evidence): Jeremy Thompson, Carowinds, 14 June 2023, CC BY 2.0:
 *   Flickr 53007176158 (also Commons "Electro Spin (Carowinds) 1.jpg"),
 *   53006853124 and 53007068675. Night look: Martin Lewison, "Speed Wave (Top
 *   Scan, Mondial)", 2016, CC BY-SA 2.0, the same model of ride in Dubai.
 *
 * Estimated from photos: the arm's depth, the lightning bolts (the lower one
 * traced, the upper one half hidden), hub machinery, seat shapes, banner
 * bottoms, fascia, booth walls, and the sign's place (from the angles in photo
 * 53007176158, about 1 m). The colour of gondola 3's shells is on no photo:
 * the aerial has an orange tint there, so it is orange.
 *
 * Night: the arm's bolts, the seat shells' bulbs and the sign's letters glow,
 * as on the ride in Dubai; no open night photo of this one was found.
 *
 * It moves (see "Animation" in STYLE.md), in the close-up model only: a 72 s
 * loop from the loading pose and back. Two rams first tip the whole support
 * back about its foot, which lifts the star clear of the pad; then the star
 * turns under the arm, the arm turns the star right over the top, and the six
 * gondolas flip as they like. Known: the support's rise before anything turns,
 * the backward running and the free gondolas (Wikipedia, "Top Scan"), 20 m of
 * height and that both drives run either way (Mondial). The rams are the white
 * posts with bright rods in photo 53006853124. No turning speed is published:
 * 6.5 turns a minute for the arm and 12 for the star are estimates, and so is
 * the support's tip of 11 degrees, which is what clears the pad: without it
 * the star would dip 1.2 m into it. The gondolas are worked out as free
 * pendulums (the arm's lower back corner, whose depth is an estimate, is cut
 * back here to let them pass), a little heavier below their axle than above it, thrown about by
 * the ride's own motion; the brake that settles them at the end is a guess.
 *
 * In the low model the arm and the star are nodes too, but still. No bare
 * metal: everything is painted.
 * Left out: fences, gates, queue rails, the floodlight mast (its place is not
 * known), the banners' small print, the "It's a blast" photo board.
 *
 * The pad stands up to 2 m over the map's terrain, which is older than the
 * ride, so it is drawn, with its sides down to the ground.
 */
import { Part, axisAngle, cross, writeGlb, type ChannelSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { triangulate } from './bremen-baumwollboerse'
import { Pen, strokes, type Pt } from './lettering'
import { P, TAU, add, bar, box, deg, lathe, mul, poly, prism, unit } from './carowinds-windseeker'
import { both, keyTimes, smooth, turned, type Run } from './ride-motion'

/** Height (NAVD88) of y = 0: 0.35 m under the lowest map terrain below the model, 5 cm more than the map sinks it, which keeps the pad's low edge out of the older terrain. */
const DATUM = 193.42
/** The origin in the lidar's park frame; OSM is 0.55 m north of the lidar. */
const O = [-45.5, -80.75]
const W = (x: number, y: number, z: number): V3 => [x - O[0], y - O[1], z - DATUM]
const osm = ([x, y]: Pt, z: number) => W(x, y - 0.55, z)

export const M = {
  white: finish('ride-white', 0xeceae4),
  cream: finish('concrete-cream', 0xd8d3c4),
  sky: finish('ride-sky', 0x62b4dc),
  blue: finish('ride-blue', 0x2566a8),
  navy: finish('banner-navy', 0x3a4a86),
  yellow: finish('seat-yellow', 0xefc52f),
  green: finish('harness-green', 0x2f8a52),
  red: finish('ride-red', 0xd2505a),
  purple: finish('shell-purple', 0x8f7cc4),
  orange: finish('timber-orange', 0xc98f55),
  window: PALETTE.window,
  neon: finish('neon-bulbs', 0xdfe3c6),
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
/** What the finer materials become in the low model's six. */
const LOW: Partial<Record<K, K>> = { cream: 'white', sky: 'blue', navy: 'blue', purple: 'blue', orange: 'white', window: 'blue' }

/** Flat outline through `at`, triangulated, facing `out`. */
const flat = (p: Part, ring: Pt[], at: (u: number, v: number) => V3, out: V3) => {
  for (const t of triangulate(ring, [])) poly(p, t.map(([u, v]) => at(u, v)), out)
}
const inside = (r: Pt[], x: number, y: number) => {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > y !== r[j][1] > y && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c
  return c
}
/** The outline's rim as a band standing `h` out from the face. */
function rim(p: Part, ring: Pt[], at: (u: number, v: number) => V3, out: V3, h: number) {
  const area = ring.reduce((s, a, i) => { const b = ring[(i + 1) % ring.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], k = Math.sign(area), p0 = at(a[0], a[1]), p1 = at(b[0], b[1])
    const n = [k * (b[1] - a[1]), -k * (b[0] - a[0])], o = at(0, 0), q = at(n[0], n[1])
    poly(p, [p0, p1, add(p1, mul(out, h)), add(p0, mul(out, h))], [q[0] - o[0], q[1] - o[1], q[2] - o[2]])
  })
}

// ---------------------------------------------------------------- frames ----
const AZ = deg(40.9), U: V3 = [Math.cos(AZ), Math.sin(AZ), 0], V: V3 = [-U[1], U[0], 0]
/** s along the arm's plane toward the hub, t across it (north-west), height NAVD88. */
const st = (s: number, t: number, z: number): V3 => add(W(-46.65, -82.71, z), add(mul(U, s), mul(V, t)))
const TILT = deg(32), JOINT = [1.35, 203.05]
/** On the arm: l up along it from the joint, f out of its front face, t across. */
const arm = (l: number, f: number, t: number) => st(JOINT[0] - l * Math.sin(TILT) + f * Math.cos(TILT), t, JOINT[1] + l * Math.cos(TILT) + f * Math.sin(TILT))
const FRONT: V3 = [U[0] * Math.cos(TILT), U[1] * Math.cos(TILT), Math.sin(TILT)]
/** The pad's plane, and the star standing on it. */
const pad = (x: number, y: number) => 196.143 - 0.0964 * (x + 42.7) - 0.0756 * (y + 79.45)
const HUB = [-42.7, -79.35], N = unit([0.0964, 0.0756, 1]), HU = unit(cross([0, 1, 0], N)), HV = cross(N, HU)
const HUB0 = W(HUB[0], HUB[1], pad(HUB[0], HUB[1]))
const star = (x: number, y: number, h: number): V3 => add(HUB0, add(mul(HU, x), add(mul(HV, y), mul(N, h))))

/** Move a part's vertices, so a node's geometry sits about its own pivot. */
function about(s: Set, c: V3) {
  for (const p of Object.values(s)) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= c[0]; p.pos[i + 1] -= c[2]; p.pos[i + 2] += c[1] }
}

// ------------------------------------------------------------------ arm ----
/** The lower bolt, traced from photo 53007068675; pixels of the arm's face to (t, l). */
const face = ([x, y]: Pt): Pt => {
  const k = (y - 490) / 740, l = 165 + 140 * k, r = 475 + 85 * k, w = 0.8 + 0.15 * k
  return [-w + (2 * w * (x - l)) / (r - l), -0.95 - 4.65 * k]
}
const BOLTS: Pt[][] = [
  ([[243, 520], [390, 580], [418, 648], [290, 606]] as Pt[]).map(face),
  ([[292, 618], [418, 658], [497, 838], [405, 793], [524, 1005], [437, 965], [445, 1055], [400, 1066], [262, 850], [342, 882], [220, 650], [327, 688]] as Pt[]).map(face),
  ([[305, 1048], [410, 1084], [518, 1048], [437, 1210]] as Pt[]).map(face),
  [[-0.08, 5.95], [0.52, 5.5], [0.14, 4.5], [0.5, 4.3], [0, 3.15], [0.32, 2.95], [-0.4, 1.5], [-0.2, 2.65], [-0.52, 2.85], [-0.2, 3.9], [-0.54, 4.1]],
]
/** The side bands of lights, as [f, l] parallelograms. */
const SIDE: Pt[][] = [
  [[-0.08, -1.2], [-0.08, -4.6], [-0.45, -5.2], [-0.45, -1.8]], [[-0.55, -1.5], [-0.55, -4.9], [-0.92, -5.4], [-0.92, -2.1]],
  [[-0.08, 5.9], [-0.08, 2.0], [-0.4, 1.4], [-0.4, 5.3]], [[-0.48, 5.5], [-0.48, 1.7], [-0.78, 1.2], [-0.78, 4.9]],
]
/** A light panel: a dark rim, a sky-blue field and a grid of bulbs (fewer and bigger in the low model). */
function lights(S: Set, ring: Pt[], at: (u: number, v: number) => V3, out: V3, detail: boolean) {
  const up = (h: number) => (u: number, v: number) => add(at(u, v), mul(out, h))
  flat(S.sky, ring, up(0.05), out)
  if (detail) rim(S.blue, ring, at, out, 0.13)
  const xs = ring.map((q) => q[0]), ys = ring.map((q) => q[1]), g = detail ? 0.15 : 0.3, r = detail ? 0.056 : 0.115
  for (let y = Math.min(...ys) + g / 2; y < Math.max(...ys); y += g) for (let x = Math.min(...xs) + g / 2; x < Math.max(...xs); x += g) {
    if ([[r, 0], [-r, 0], [0, r], [0, -r]].every(([a, b]) => inside(ring, x + a * (detail ? 1.2 : 0.8), y + b * (detail ? 1.2 : 0.8)))) poly(S.neon, ([[x - r, y], [x, y - r], [x + r, y], [x, y + r]] as Pt[]).map(([a, b]) => up(0.08)(a, b)), out)
  }
}
function buildArm(S: Set, detail: boolean) {
  const sec = (l: number, w: number, d: number, f = 0): V3[] => [arm(l, f, -w), arm(l, f, w), arm(l, -d, w), arm(l, -d, -w)]
  if (detail) {   // its lower back corner is cut away, or the gondolas would strike it as they flip past
    prism(S.white, sec(-5.6, 0.95, 0.55), sec(-4.8, 0.92, 1.13), 'b')
    prism(S.white, sec(-4.8, 0.92, 1.13), sec(-0.95, 0.8, 1.05), 'ab')
    // and its foot sits on the drum the star hangs from, as in photo 53007068675
    const f = unit(sub1(U, mul(N, dot3(U, N)))), on = (u: number, t: number): V3 => add(HUB0, add(mul(N, 1.93), add(mul(f, u), mul(V, t))))
    const a = sec(-5.55, 0.94, 0.58), b = [on(0.72, -0.72), on(0.72, 0.72), on(-0.72, 0.72), on(-0.72, -0.72)], m = mul([...a, ...b].reduce(add, [0, 0, 0] as V3), 1 / 8)
    a.forEach((_, i) => { const j = (i + 1) % 4; for (const t of [[a[i], a[j], b[j]], [a[i], b[j], b[i]]]) poly(S.white, t, sub1(mul(t.reduce(add, [0, 0, 0] as V3), 1 / 3), m)) })
  } else prism(S.white, sec(-5.6, 0.95, 1.15), sec(-0.95, 0.8, 1.05), 'b')
  prism(S.blue, sec(-0.95, 0.86, 1.1, 0.04), sec(0.95, 0.8, 1.05, 0.04))
  prism(S.white, sec(0.95, 0.74, 1), sec(6.2, 0.63, 0.85), 'ab')
  prism(S.sky, sec(6.2, 0.67, 0.9, 0.05), sec(7, 0.66, 0.9, 0.05))
  for (const b of BOLTS) lights(S, b, (u, v) => arm(v, 0, u), FRONT, detail)
  for (const s of [-1, 1]) for (const [n, whole] of SIDE.entries()) {
    const b = detail && n === 1 ? whole.map(([f, l]): Pt => [f, l < -4 ? l + 0.35 : l]) : whole      // the rear band ends above that cut
    const w = (l: number) => (l < 0 ? 0.8 + (0.15 * (-l - 0.95)) / 4.65 : 0.74 - (0.11 * (l - 0.95)) / 5.25) + 0.01
    lights(S, b, (u, v) => arm(v, u, s * w(v)), mul(V, s), detail)
  }
  // the joint: its bolted ring, the motor on it, the white box and red drum at its sides
  const disc = (f: number, r: number, k: number) => Array.from({ length: k }, (_, i) => arm(r * Math.sin((i / k) * TAU), f, r * Math.cos((i / k) * TAU)))
  prism(S.white, disc(0.04, 0.72, detail ? 16 : 8), disc(0.16, 0.72, detail ? 16 : 8), 'a')
  const mot = (f: number, w: number): V3[] => [arm(-0.35, f, -w), arm(-0.35, f, w), arm(0.6, f, w), arm(0.6, f, -w)]
  prism(S.white, mot(0.16, 0.36), mot(0.75, 0.32), 'a')
  if (detail) {
    prism(S.navy, mot(0.3, 0.38).map((p, i) => add(p, mul(sub1(arm(1, 0, 0), arm(0, 0, 0)), i < 2 ? -0.12 : -0.8))), mot(0.52, 0.38).map((p, i) => add(p, mul(sub1(arm(1, 0, 0), arm(0, 0, 0)), i < 2 ? -0.12 : -0.8))))
    const sd = (t: number): V3[] => [arm(-0.9, -0.15, t), arm(0.45, -0.15, t), arm(0.45, -0.85, t), arm(-0.9, -0.85, t)]
    prism(S.white, sd(-0.84), sd(-1.12))
    const rd = (t: number) => Array.from({ length: 10 }, (_, i) => arm(-0.35 + 0.42 * Math.sin((i / 10) * TAU), -0.7 + 0.42 * Math.cos((i / 10) * TAU), t))
    prism(S.red, rd(0.84), rd(1.06))
    for (const l of [-0.95, 0.95]) prism(S.white, sec(l - 0.05, 0.9, 1.13, 0.08), sec(l + 0.05, 0.9, 1.13, 0.08))   // flanges
  }
}
const sub1 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

// ----------------------------------------------------------------- star ----
/** Shell colours by gondola, counter-clockwise from the one at 23 degrees (numbers 4, 5, 6, 1, 2, 3 on their beams). */
const SHELL: K[] = ['red', 'purple', 'blue', 'yellow', 'green', 'orange']
function buildStar(S0: Set, detail: boolean, gondolas?: Set[]) {
  let S = S0
  const ring = (r: number, h: number, k: number, a0 = 0) => Array.from({ length: k }, (_, i) => star(r * Math.cos(a0 + (i / k) * TAU), r * Math.sin(a0 + (i / k) * TAU), h))
  const k = detail ? 16 : 8
  prism(S.white, ring(0.8, 1.2, k), ring(0.8, 1.95, k), 'a')
  if (detail) prism(S.white, ring(0.9, 1.5, k), ring(0.9, 1.6, k))
  prism(S.blue, ring(0.95, 0.62, 6, deg(-7)), ring(0.95, 1.22, 6, deg(-7)))
  prism(S.navy, ring(0.7, 0.2, detail ? 10 : 6), ring(0.7, 0.62, detail ? 10 : 6), 'b')
  for (let g = 0; g < 6; g++) {
    S = S0
    const a = deg(23 + 60 * g), c = Math.cos(a), s = Math.sin(a)
    const at = (x: number, y: number, h: number) => star(x * c - y * s, x * s + y * c, h)
    const sec = (x: number, w: number, h0: number, h1: number): V3[] => [at(x, -w, h0), at(x, w, h0), at(x, w, h1), at(x, -w, h1)]
    prism(S.blue, sec(0.8, 0.3, 0.68, 1.16), sec(1.72, 0.19, 0.74, 1.1), 'ab')                       // stub arm
    const fl = (x: number) => Array.from({ length: detail ? 12 : 6 }, (_, i) => at(x, 0.32 * Math.cos((i / (detail ? 12 : 6)) * TAU), 0.92 + 0.32 * Math.sin((i / (detail ? 12 : 6)) * TAU)))
    prism(S.blue, fl(1.72), fl(1.84))
    // gooseneck down to the beam the seats stand on; close up it and all it carries flips about the flange
    if (gondolas) S = gondolas[g]
    prism(S.sky, sec(1.84, 0.26, 0.56, 1.2), sec(2.1, 0.24, 0.16, 0.95), gondolas ? '' : 'a')
    prism(S.sky, sec(2.1, 0.24, 0.16, 0.44), sec(5.35, 0.22, 0.2, 0.42), 'a')
    if (detail) prism(S.white, sec(2.12, 0.42, 0.45, 1.08), sec(2.26, 0.42, 0.45, 1.16))             // end box
    const shell = S[!detail && g === 5 ? 'red' : SHELL[g]], solid = (p: Part, pts: Pt[], x0: number, x1: number, skip = '') => prism(p, pts.map(([y, h]) => at(x0, y, h)), pts.map(([y, h]) => at(x1, y, h)), skip)
    if (!detail) {   // the five seats as one bench, with a comb of shells
      solid(S.yellow, [[-0.2, 0.42], [0.5, 0.42], [0.46, 0.66], [-0.2, 0.62]], 2.3, 5.3)
      for (let i = 0; i < 5; i++) {
        const x = 2.62 + i * 0.6
        solid(shell, [[-0.5, 0.5], [-0.22, 0.45], [-0.2, 1.38], [-0.4, 1.46]], x - 0.2, x + 0.2)
        solid(S.green, [[-0.2, 0.7], [0.2, 0.68], [0.05, 1.22], [-0.2, 1.36]], x - 0.17, x + 0.17)
      }
      continue
    }
    for (let i = 0; i < 5; i++) {
      const x = 2.62 + i * 0.6
      solid(S.yellow, [[-0.25, 0.42], [0.42, 0.42], [0.52, 0.52], [0.44, 0.66], [-0.2, 0.6]], x - 0.25, x + 0.25)
      solid(S.yellow, [[-0.24, 0.6], [-0.1, 0.6], [-0.14, 1.42], [-0.26, 1.54]], x - 0.11, x + 0.11)
      solid(shell, [[-0.26, 0.4], [-0.24, 1.38], [-0.34, 1.48], [-0.48, 1.34], [-0.54, 0.85], [-0.44, 0.45]], x - 0.21, x + 0.21)
      for (const s of [-1, 1]) {                                                                     // the harness over both shoulders
        const y = x + s * 0.17
        const h = [[-0.2, 1.3], [-0.05, 1.4], [0.12, 1.2], [0.2, 0.72]].map(([a, b]) => at(y, a, b))
        for (let q = 0; q < 3; q++) bar(S.green, h[q], h[q + 1], 0.06, 4, true)
      }
      solid(S.green, [[0.08, 0.7], [0.26, 0.7], [0.22, 0.86], [0.08, 0.86]], x - 0.2, x + 0.2)
      for (let j = 0; j < 6; j++) {                                                                  // bulbs down the shell's back
        const h = 0.52 + j * 0.14, y = -0.455 - 0.1 * Math.sin(((h - 0.45) / 0.95) * Math.PI) - 0.012, r = 0.032
        for (const s of [-0.14, 0.14]) poly(S.neon, [at(x + s - r, y, h), at(x + s, y, h - r), at(x + s + r, y, h), at(x + s, y, h + r)], sub1(at(0, -1, 0), at(0, 0, 0)))
      }
    }
  }
}

// ------------------------------------------------------- what stands still ----
const PAD: Pt[] = [[-52.4, -77], [-49, -73.7], [-44.2, -70.1], [-41, -70.4], [-38.9, -71.6], [-36, -75.1], [-35.6, -77.2], [-36.4, -83.5], [-43.2, -88.6], [-48, -84.3], [-51.2, -81.2]]
function site(S0: Set, detail: boolean, lift?: { support: Set; body: Set[]; rod: Set[] }) {
  let S = S0
  const drop = (q: V3[]): V3[] => q.map(([x, y]) => [x, y, 0])
  const top = PAD.map(([x, y]) => W(x, y, pad(x, y)))
  prism(S.cream, drop(top), top, 'a')

  // The support: a tapered leaning box, two posts with their journals, and the arm's bearing.
  const foot = 196.6
  if (lift) S = lift.support
  prism(S.white, [st(-5, -1.1, foot - 3), st(-5, 1.1, foot - 3), st(-1.7, 0.95, foot - 0.2), st(-1.7, -0.95, foot - 0.2)], [st(-0.75, -0.62, 202.3), st(-0.75, 0.62, 202.3), st(0.35, 0.62, 202.1), st(0.35, -0.62, 202.1)], 'a')
  prism(S.white, [st(-0.75, -0.62, 202.3), st(-0.75, 0.62, 202.3), st(0.35, 0.62, 202.1), st(0.35, -0.62, 202.1)], [arm(0.5, -1.05, -0.55), arm(0.5, -1.05, 0.55), arm(-0.55, -1.05, 0.55), arm(-0.55, -1.05, -0.55)], 'ab')
  for (const s of [-1, 1]) {
    const sq = (z: number, h: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => st(-0.95 + a, s * 1.22 + b, z)), k = s < 0 ? 0 : 1
    const B = lift?.body[k] ?? S
    prism(B.white, sq(foot - 0.6, 0.25), sq(200.6, 0.25), 'a')
    if (detail) prism(B.white, sq(198.1, 0.3), sq(198.25, 0.3))
    prism((lift?.rod[k] ?? S).white, sq(lift ? 199.6 : 200.6, 0.1), sq(201.1, 0.1), 'ab')          // the rod, close up with a metre of it inside the ram
    const j = (t: number) => Array.from({ length: detail ? 12 : 6 }, (_, i) => st(-0.95 + 0.42 * Math.cos((i / (detail ? 12 : 6)) * TAU), t, 201.45 + 0.42 * Math.sin((i / (detail ? 12 : 6)) * TAU)))
    prism(S.white, j(s * 0.45), j(s * 1.45), 'a')
  }
  S = S0

  // The banner wall behind it: six banners on seven red posts, over a blue wall.
  const a = [-56.07, -82.32], b = [-43.57, -98.22], L = Math.hypot(b[0] - a[0], b[1] - a[1]), e: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n: V3 = [-e[1], e[0], 0]
  const wall = (s: number, d: number, z: number) => add(W(a[0], a[1], z), add(mul(e, s), mul(n, d)))
  const slab = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number, skip = '') => prism(p, [wall(s0, -d, z0), wall(s1, -d, z0), wall(s1, d, z0), wall(s0, d, z0)], [wall(s0, -d, z1), wall(s1, -d, z1), wall(s1, d, z1), wall(s0, d, z1)], skip)
  slab(S.blue, 0.6, 21, DATUM, 198.35, 0.06, 'a')
  for (let i = 0; i <= 6; i++) {
    const s = 0.7 + i * 3.4
    slab(S.red, s - 0.1, s + 0.1, DATUM, 200.75, 0.1, 'a')
    if (detail) bar(S.blue, wall(s, 0, 200.75), wall(s, 0, 201.35), 0.025, 3)
    for (const o of [1, -1]) poly(S.red, [wall(s, 0, 201.35), wall(s, 0, 200.9), wall(s - 0.65, 0, 201.1)], mul(n, o))
    if (i === 6) continue
    slab(S.navy, s + 0.2, s + 3.2, 198.62, 200.6, 0.03)
    if (!detail) continue
    const pic = (p: Part, ring: Pt[]) => flat(p, ring, (u, v) => wall(s + 3.2 - u, 0.045, 198.62 + v), n)     // u to the reader's right
    pic(S.yellow, [[0.15, 1.5], [1.25, 1.55], [1.25, 1.85], [0.15, 1.8]])
    const c: Pt = i === 0 ? [2.45, 1.05] : [i % 2 ? 0.95 : 0.8, 0.8], r = i === 0 ? 0.42 : 0.36
    pic(i === 1 ? S.orange : S.cream, Array.from({ length: 10 }, (_, k): Pt => [c[0] + r * 1.5 * Math.cos((k / 10) * TAU), c[1] + r * 0.8 * Math.sin((k / 10) * TAU)]))
    for (let k = 0; k < 4; k++) pic(S.cream, [[1.75, 1.72 - k * 0.2], [2.75 - (k % 2) * 0.2, 1.72 - k * 0.2], [2.75 - (k % 2) * 0.2, 1.79 - k * 0.2], [1.75, 1.79 - k * 0.2]].map(([u, v]): Pt => (i === 0 ? [u - 1.55, v - 0.45] : [u, v])))
  }

  // The machinery shed behind the wall, and the queue's roof along the south-east.
  const shed: Pt[] = [[-55.08, -88.74], [-51.86, -92.27], [-49.81, -91.09], [-52.69, -86.63]]
  const sz = (x: number, y: number) => 197.95 + 0.063 * (x + 52.4) + 0.05 * (y + 89.7)
  const st0 = shed.map((q) => osm(q, sz(q[0], q[1])))
  prism(S.navy, drop(st0), st0.map((q) => add(q, [0, 0, -0.1])), 'ab')
  prism(S.sky, st0.map((q) => add(q, [0, 0, -0.1])), st0)
  const q0: Pt[] = [[-45.33, -95.16], [-34.03, -86.8], [-31.74, -89.9], [-43.04, -98.25]]      // the ride's side first; the lidar's rectangle, which ends at the wall, 1.1 m north-east of OSM's
  const rz = (f: number) => 198.5 - 0.4 * f
  const roof = (u: number, v: number, dz = 0): V3 => { const l = (i: number) => q0[0][i] + (q0[1][i] - q0[0][i]) * u, r = (i: number) => q0[3][i] + (q0[2][i] - q0[3][i]) * u; return osm([l(0) + (r(0) - l(0)) * v, l(1) + (r(1) - l(1)) * v], rz(v) + dz) }
  prism(S.white, [roof(0, 0, -0.14), roof(1, 0, -0.14), roof(1, 1, -0.14), roof(0, 1, -0.14)], [roof(0, 0), roof(1, 0), roof(1, 1), roof(0, 1)])
  const nst = detail ? 18 : 6
  for (let i = 0; i < nst; i++) poly(S.navy, [roof((i + 0.3) / nst, 0.02, 0.02), roof((i + 0.7) / nst, 0.02, 0.02), roof((i + 0.7) / nst, 0.98, 0.02), roof((i + 0.3) / nst, 0.98, 0.02)], [0, 0, 1])
  for (const u of detail ? [0.02, 0.25, 0.5, 0.75, 0.98] : [0.02, 0.5, 0.98]) for (const v of [0.07, 0.93]) { const t = roof(u, v, -0.14); bar(S.white, [t[0], t[1], 0], t, 0.07, detail ? 4 : 3) }
  fascia(S, roof(1, 0), roof(0, 0), 8, 197.95 - DATUM, 198.65 - DATUM, 0.32, detail)
  fascia(S, roof(1, 1), roof(1, 0), 2, 197.95 - DATUM, 198.65 - DATUM, 0.32, detail)

  // The operator's booth: timber and grey panels, a shed roof, the same fascia.
  const bt: Pt[] = [[-48.2, -70.15], [-46.5, -68.55], [-45, -70.45], [-46.4, -71.85]], bz = (x: number, y: number) => Math.max(198.65, Math.min(199.25, 198.95 + 0.135 * (x + 46.5) - 0.165 * (y + 70.2)))
  const rf = bt.map(([x, y]) => W(x, y, bz(x, y))), m = mul(rf.reduce(add, [0, 0, 0] as V3), 0.25), inn = rf.map((q): V3 => [m[0] + (q[0] - m[0]) * 0.88, m[1] + (q[1] - m[1]) * 0.88, q[2] - 0.12])
  prism(S.orange, drop(inn), inn, 'ab')
  prism(S.blue, rf.map((q) => add(q, [0, 0, -0.12])), rf)
  const lo = 197.85 - DATUM, hi = 198.5 - DATUM
  fascia(S, rf[2], rf[1], 1, lo, hi, 0.45, detail, (f) => f * f)
  fascia(S, rf[1], rf[0], 1, lo, hi, 0.45, detail, (f) => (f < 0.6 ? (1 - f / 0.6) ** 2 : 0.55 * ((f - 0.6) / 0.4) ** 2))
  if (detail) {
    const out = unit([rf[1][1] - rf[2][1], rf[2][0] - rf[1][0], 0]), fr = (u: number, z: number): V3 => add([inn[2][0] + (inn[1][0] - inn[2][0]) * u, inn[2][1] + (inn[1][1] - inn[2][1]) * u, z + 195.65 - DATUM], mul(out, 0.02))
    const pane = (p: Part, u0: number, u1: number, z0: number, z1: number, d = 0) => poly(p, [fr(u0, z0), fr(u1, z0), fr(u1, z1), fr(u0, z1)].map((q) => add(q, mul(out, d))), out)
    pane(S.white, 0.06, 0.3, 0.75, 2.0); pane(S.window, 0.085, 0.275, 0.82, 1.93, 0.01)
    pane(S.cream, 0.36, 0.68, 0.1, 2.05); pane(S.window, 0.43, 0.61, 1.05, 1.85, 0.01)
    pane(S.navy, 0.74, 0.86, 0.1, 2.1)
  }
  sign(S, detail)
}

/** A cream fascia with a red edge, its top hung in `n` curves between points. */
function fascia(S: Set, a: V3, b: V3, n: number, lo: number, hi: number, peak: number, detail: boolean, curve = (f: number) => (2 * f - 1) ** 2) {
  const d = unit([b[0] - a[0], b[1] - a[1], 0]), out: V3 = [-d[1], d[0], 0], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = detail ? 4 : 2
  // the side the fascia faces is the left of a -> b seen from above, turned out
  const o = mul(out, -1), at = (s: number, z: number, e = 0): V3 => [a[0] + d[0] * s + o[0] * (0.04 + e), a[1] + d[1] * s + o[1] * (0.04 + e), z]
  for (let i = 0; i < n * k; i++) {
    const h = (j: number) => { const f = n === 1 ? j / k : (j % k) / k; return hi + peak * curve(f) }, s0 = (i / (n * k)) * L, s1 = ((i + 1) / (n * k)) * L, h0 = h(i), h1 = h(i + 1)
    for (const w of [1, -1]) {
      poly(S.cream, [at(s0, lo), at(s1, lo), at(s1, h1), at(s0, h0)], mul(o, w))
      if (detail || w > 0) poly(S.red, [at(s0, h0 - 0.02, w * 0.02), at(s1, h1 - 0.02, w * 0.02), at(s1, h1 + 0.09, w * 0.02), at(s0, h0 + 0.09, w * 0.02)], mul(o, w))
    }
    if (detail && i % 2 === 0) { const s = (s0 + s1) / 2, z = lo + 0.36, r = 0.09; poly(S.blue, Array.from({ length: 6 }, (_, q) => at(s + r * Math.cos((q / 6) * TAU), z + r * 1.3 * Math.sin((q / 6) * TAU), 0.02)), o) }
  }
}

/** The entrance sign: a scalloped blue wheel with the ride's name, over a pale ribbon with the rules. */
function sign(S: Set, detail: boolean) {
  const c = W(-40.5, -70, 195.35), out = unit([-0.18, 1, 0]), r: V3 = [-out[1], out[0], 0]                    // r: the reader's right
  const at = (u: number, v: number, w = 0): V3 => add(add(c, mul(r, u)), add(mul(out, w), [0, 0, v]))
  const plate = (p: Part, ring: Pt[], w: number, back: number) => { flat(p, ring, (u, v) => at(u, v, w), out); flat(p, ring, (u, v) => at(u, v, back), mul(out, -1)); rim(p, ring, (u, v) => at(u, v, back), out, w - back) }
  const k = detail ? 24 : 10, wheel = (q: number, amp = 0): Pt[] => Array.from({ length: k }, (_, i): Pt => [(q + (i % 2 ? amp : 0)) * Math.cos((i / k) * TAU), 2.62 + (q + (i % 2 ? amp : 0)) * Math.sin((i / k) * TAU)])
  prism(S.blue, [at(-0.12, 0, -0.1), at(0.12, 0, -0.1), at(0.12, 0, -0.28), at(-0.12, 0, -0.28)].map((q): V3 => [q[0], q[1], 0]), [at(-0.12, 2.2, -0.1), at(0.12, 2.2, -0.1), at(0.12, 2.2, -0.28), at(-0.12, 2.2, -0.28)], 'a')
  plate(S.white, [[-0.36, 0.55], [0, 0.8], [0.36, 0.55], [0.36, 2.4], [-0.36, 2.4]], 0, -0.08)
  plate(S.blue, wheel(0.5, detail ? 0.03 : 0), 0.06, -0.1)
  flat(S.neon, wheel(0.37), (u, v) => at(u, v, 0.08), out)
  if (!detail) return
  flat(S.red, [[-0.3, 1.2], [0.3, 1.2], [0.3, 1.28], [-0.3, 1.28]], (u, v) => at(u, v, 0.02), out)
  for (let i = 0; i < 5; i++) flat(S.navy, [[-0.28, 1.5 + i * 0.09], [0.24 - (i % 2) * 0.12, 1.5 + i * 0.09], [0.24 - (i % 2) * 0.12, 1.53 + i * 0.09], [-0.28, 1.53 + i * 0.09]], (u, v) => at(u, v, 0.02), out)
  // SPIN in heavy condensed capitals, its I a lightning bolt; "Electro" in script above
  const pen = new Pen()
  pen.moveTo([0.42, 0.86]).quadTo([0.3, 1], [0.16, 0.92], 3).quadTo([-0.02, 0.74], [0.2, 0.54], 3).quadTo([0.46, 0.36], [0.3, 0.1], 3).quadTo([0.12, -0.04], [0, 0.14], 3)
  pen.moveTo([0.66, 0]).lineTo([0.66, 0.94]).lineTo([0.86, 0.94]).quadTo([1.12, 0.9], [1.08, 0.66], 3).quadTo([1.04, 0.44], [0.68, 0.46], 3)
  pen.moveTo([2.0, 0]).lineTo([2.0, 0.96]).lineTo([2.42, 0.04]).lineTo([2.42, 1])
  strokes(S.blue, pen.paths, { width: 0.2, depth: 0.03, place: (u, v, w) => at((u - 1.22) * 0.235, 2.44 + (v + (u - 1.2) * 0.05) * 0.24, 0.08 + w) })
  flat(S.blue, [[1.62, 1.1], [1.36, 0.42], [1.52, 0.46], [1.4, -0.16], [1.78, 0.62], [1.6, 0.58], [1.8, 1.14]], (u, v) => at((u - 1.22) * 0.235, 2.44 + v * 0.24, 0.1), out)
  const e = new Pen()
  e.moveTo([0.42, 0.85]).quadTo([0.1, 1.1], [0.1, 0.72], 3).quadTo([0.3, 0.5], [0.06, 0.4], 2).quadTo([-0.06, 0], [0.4, 0.14], 3)              // E
  e.moveTo([0.45, 0.2]).quadTo([0.85, 0.9], [0.7, 1], 3).quadTo([0.5, 0.6], [0.72, 0.06], 3)                                                   // l
  e.lineTo([1.02, 0.4]).quadTo([0.9, 0.6], [0.86, 0.3], 2).quadTo([0.95, 0], [1.14, 0.14], 2)                                                  // e
  e.moveTo([1.5, 0.45]).quadTo([1.22, 0.6], [1.22, 0.25], 2).quadTo([1.3, 0], [1.54, 0.16], 2)                                                 // c
  e.moveTo([1.76, 0.95]).lineTo([1.66, 0.2]).quadTo([1.72, 0], [1.9, 0.15], 2)
  e.moveTo([1.56, 0.62]).lineTo([1.96, 0.66])                                                                                                  // t
  e.moveTo([2.04, 0.05]).lineTo([2.1, 0.5]).quadTo([2.2, 0.62], [2.36, 0.5], 2)                                                                // r
  e.moveTo([2.62, 0.28]).circle([2.62, 0.28], 0.17, 0.24, 6)                                                                                   // o
  strokes(S.red, e.paths, { width: 0.12, depth: 0.02, flat: true, place: (u, v, w) => at((u - 1.4) * 0.19, 2.72 + v * 0.15, 0.08 + w) })
}

// --------------------------------------------------------------- motion ----
const LOOP = 72, TIP = deg(11)
const STAR_RUN: Run = { start: 8, up: 8, down: 8, end: 62 }, STAR_TURNS = -9    // backwards, for riders who face counter-clockwise
const ARM_RUN: Run = { start: 11, up: 10, down: 10, end: 58 }, ARM_TURNS = -4
const tipped = (t: number) => TIP * Math.min(smooth((t - 4) / 7), smooth((69 - t) / 8))
const armed = (t: number) => turned(ARM_RUN, ARM_TURNS, t), starred = (t: number) => turned(STAR_RUN, STAR_TURNS, t)
/** The support's foot, about which it tips back; and each ram's pin, at the pad's surface. */
const FOOT = st(-3.8, 0, 196.6), PIN = [-1, 1].map((s) => st(-0.95, s * 1.22, 196.9)), JOURNAL = st(-0.95, 0, 201.45)
/** The ram at a tip of `a`: its own lean, and how far its rod is out. */
function ram(a: number) {
  const at = (q: V3): Pt => { const d = sub1(q, FOOT); return [d[0] * U[0] + d[1] * U[1], d[2]] }, [x, z] = at(JOURNAL), [px, pz] = at(PIN[0])
  const x1 = x * Math.cos(a) - z * Math.sin(a) - px, z1 = x * Math.sin(a) + z * Math.cos(a) - pz
  return { lean: Math.atan2(z1, x1) - Math.atan2(z - pz, x - px), out: Math.hypot(x1, z1) - Math.hypot(x - px, z - pz) }
}
const BACK: V3 = [U[1], -U[0], 0]                                        // turning about it tips forward things up and back
const spinQ = (q: Quat, v: V3): V3 => {
  const [x, y, z, w] = q, u = cross([x, y, z], v), k = cross([x, y, z], u)
  return [v[0] + 2 * (w * u[0] + k[0]), v[1] + 2 * (w * u[1] + k[1]), v[2] + 2 * (w * u[2] + k[2])]
}
/** Each gondola's flips, one angle every DT, as a free pendulum about its beam: out of true by the ride's motion, slowed by its bearing. */
const DT = 0.01, AXLE = 0.92, BEAM = 3.8
function flips(): number[][] {
  const pivot = arm(0, -1.05, 0), hub = star(0, 0, AXLE), axes = Array.from({ length: 6 }, (_, g) => { const a = deg(23 + 60 * g); return add(mul(HU, Math.cos(a)), mul(HV, Math.sin(a))) })
  const frame = (t: number) => { const s = axisAngle(BACK, tipped(t)), a = both(s, axisAngle(FRONT, armed(t))); return { s, a, q: both(a, axisAngle(N, starred(t))) } }
  const n = Math.round(LOOP / DT), h = 0.02
  const at = (t: number, g: number) => { const f = frame(t); return add(FOOT, add(spinQ(f.s, sub1(pivot, FOOT)), add(spinQ(f.a, sub1(hub, pivot)), spinQ(f.q, mul(axes[g], BEAM))))) }
  const LOW = 0.12, GYR2 = 0.3                                          // the middle of mass below the axle, and the square of the radius of gyration
  return axes.map((axis, g) => {
    const out = [0], side = cross(axis, N)
    let phi = 0, v = 0, before = 0
    for (let i = 0; i < n; i++) {
      const t = i * DT, p0 = at(t - h, g), p1 = at(t, g), p2 = at(t + h, g), q = frame(t).q, r = frame(t + DT).q
      const acc = mul(add(add(p0, p2), mul(p1, -2)), 1 / h ** 2), felt: V3 = [-acc[0], -acc[1], -acc[2] - 9.81]
      // the frame's own turning about the beam, which a free gondola does not follow
      const d = both([-q[0], -q[1], -q[2], q[3]], r), about = (2 * (d[0] * axis[0] + d[1] * axis[1] + d[2] * axis[2]) * Math.sign(d[3] || 1)) / DT
      const nq = spinQ(q, N), sq = spinQ(q, side), fn = dot3(felt, nq), fs = dot3(felt, sq)
      // the low side points along -N turned by phi about the axis
      const torque = (LOW * (Math.cos(phi) * fs * -1 + Math.sin(phi) * fn)) / GYR2, brake = smooth((t - 50) / 8)
      v += (torque - 0.35 * v - brake * (2.6 * v + 5 * Math.sin(phi)) - (about - before) / DT) * DT
      before = about; phi += v * DT
      out.push(phi)
    }
    // the last hundredth of a turn is settled as the gondolas are latched for loading
    const rest = Math.round(phi / TAU) * TAU, off = phi - rest
    if (Math.abs(off) > 0.1) throw new Error(`gondola ${g} ends ${off.toFixed(2)} rad out of true`)
    return out.map((x, i) => x - off * smooth((i * DT - LOOP + 8) / 8))
  })
}
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const root = newSet(), A = newSet(), R = newSet()
  const lift = detail ? { support: newSet(), body: [newSet(), newSet()], rod: [newSet(), newSet()] } : undefined, gondolas = detail ? Array.from({ length: 6 }, newSet) : undefined
  site(root, detail, lift)
  buildArm(A, detail)
  buildStar(R, detail, gondolas)
  const pivot = arm(0, -1.05, 0), hub = star(0, 0, 0.92)
  about(A, pivot)
  about(R, hub)
  const list = (s: Set) => {
    if (detail) return (Object.keys(M) as K[]).filter((k) => s[k].triangles).map((k) => ({ part: s[k], material: M[k] }))
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = LOW[k] ?? k, p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: M[k] }))
  }
  // The arm, about its bearing; the star hangs under it, about the hub.
  const nodes: NodeSpec[] = [
    { name: 'arm', translation: pivot, parts: list(A) },
    { name: 'star', parent: 0, translation: sub1(hub, pivot), parts: list(R) },
  ]
  const channels: ChannelSpec[] = []
  let times = [0]
  if (lift && gondolas) {   // close up: the support and its rams carry the arm, and the star its six gondolas
    const flip = flips(), at = (g: number) => (t: number) => { const i = Math.min(flip[g].length - 1, t / DT), k = Math.floor(i); return flip[g][k] + ((flip[g][k + 1] ?? flip[g][k]) - flip[g][k]) * (i - k) }
    times = keyTimes(LOOP, 0.1, 0.03, [armed, starred, ...gondolas.map((_, g) => at(g))], [(t) => tipped(t) * 5])
    const turn = (node: number, axis: V3, f: (t: number) => number) => channels.push({ node, path: 'rotation', values: times.map((t) => axisAngle(axis, f(t))) })
    about(lift.support, FOOT)
    nodes.unshift({ name: 'support', translation: FOOT, parts: list(lift.support) })
    nodes[1].parent = 0; nodes[1].translation = sub1(pivot, FOOT); nodes[2].parent = 1
    turn(0, BACK, tipped); turn(1, FRONT, armed); turn(2, N, starred)
    PIN.forEach((p, i) => {
      about(lift.body[i], p); about(lift.rod[i], p)
      nodes.push({ name: `ram-${i}`, translation: p, parts: list(lift.body[i]) }, { name: `rod-${i}`, parent: nodes.length, translation: [0, 0, 0], parts: list(lift.rod[i]) })
      turn(nodes.length - 2, BACK, (t) => ram(tipped(t)).lean)
      channels.push({ node: nodes.length - 1, path: 'translation', values: times.map((t): V3 => [0, 0, ram(tipped(t)).out]) })
    })
    gondolas.forEach((s, g) => {
      const a = deg(23 + 60 * g), axis = add(mul(HU, Math.cos(a)), mul(HV, Math.sin(a)))
      about(s, hub)
      nodes.push({ name: `gondola-${g}`, parent: 2, translation: [0, 0, 0], parts: list(s) })
      turn(nodes.length - 1, axis, at(g))
    })
  }
  const still = list(root)
  const glb = writeGlb('Electro-Spin', still, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 209.2 - DATUM,
  }, { nodes, ...(detail ? { animation: { name: 'ride', times, channels } } : {}) })
  const all = [...still, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0)
  const by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 14_000 : 2500)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-electro-spin${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes, ${detail ? times.length : 0} keys`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
