/**
 * The stations, entrances and name signs of the Walibi Holland coasters.
 * Park frame of walibi-kit.ts: metres east, north, up.
 *
 * Measured
 * - Plans: the OSM outlines of the stations named in each function.
 * - Roofs: AHN 0.5 m surface model (Actueel Hoogtebestand Nederland), read over
 *   each outline: Goliath flat, 5.9 m over the ground; Lost Gravity flat, 6.2;
 *   Speed of Sound flat, 4.8; Condor a low gable, 4.5 to 4.9; Drako a gable,
 *   3.2 to 4.3; UNTAMED a gable, 7.6 to 9.6; Drako's entrance barn, ridge 5.5
 *   and tower 6.7. Roof colours and the places of the GOLIATH and YOY signs,
 *   Condor's statue, Lost Gravity's mast and Drako's barn: PDOK 2026 orthophoto.
 * From photos (Wikimedia Commons, credited in each ride's generator): walls,
 * colours, openings, signs.
 * Estimated
 * - YOY and Eat My Dust are newer than the surface model: their heights are
 *   scaled from a photo (YOY) or the train's clearance (Eat My Dust).
 * - Where the Condor arch and the Speed of Sound sign stand, to some metres.
 * - Walls no photo shows are plain: Speed of Sound, Eat My Dust, the back of
 *   Goliath's and Lost Gravity's stations.
 */
import type { MaterialSpec, Part, V3 } from './mesh'
import type { TrackFrame as Frame } from './coaster-kit'
import { PALETTE as pal, finish } from './palette'
import { type Parts, type Site, X, Z, add, box, cross3 as cross, face, mul, pi, plate, rod, site, unit } from './walibi-shapes'
import { goliath as goliathLetters, shape, word, yoy } from './walibi-signs'

export type Scene = { P: Parts; fine: boolean; steel: Part; rail: Part; F: Frame[]; G?: Frame[]; floor: number; ground: (p: V3) => number }
const charcoal = finish('charcoal', 0x4a4f57)
type Gap = [number, number]

/** Where tracks run through a site between a0 and a1: clear lanes across it. */
function lanes(S: Site, tracks: Frame[][], a0: number, a1: number, half: number, below = 9): Gap[] {
  const out: Gap[] = []
  for (const F of tracks) {
    let lo = 99,
      hi = -99
    for (const f of F) {
      const [a, n] = S.of(f.p)
      if (a < a0 - 0.4 || a > a1 + 0.4 || Math.abs(n) > 11 || f.p[2] > below) continue
      lo = Math.min(lo, n)
      hi = Math.max(hi, n)
    }
    if (hi > -99) out.push([lo - half, hi + half])
  }
  return out.sort((a, b) => a[0] - b[0])
}
const without = (b0: number, b1: number, gaps: Gap[]) => {
  const out: Gap[] = []
  let at = b0
  for (const [lo, hi] of gaps) {
    if (lo > at) out.push([at, Math.min(lo, b1)])
    at = Math.max(at, hi)
  }
  if (at < b1) out.push([at, b1])
  return out.filter(([a, b]) => b - a > 0.3)
}
/** Platforms either side of the track, cut in lengths so they follow a bend. */
function platform(c: Scene, q: Part, S: Site, a0: number, a1: number, b0: number, b1: number, top: number, half: number, step = c.fine ? 3 : 20) {
  const n = Math.max(1, Math.round((a1 - a0) / step))
  for (let i = 0; i < n; i++) {
    const x = a0 + ((a1 - a0) * i) / n,
      y = a0 + ((a1 - a0) * (i + 1)) / n
    for (const [lo, hi] of without(b0, b1, lanes(S, c.G ? [c.F, c.G] : [c.F], x, y, half))) S.box(q, x, y, lo, hi, 0, top)
  }
}
/** A wall across the site at `a`, open where the track passes. */
function end(c: Scene, q: Part, S: Site, a: number, b0: number, b1: number, top: number | ((b: number) => number), half: number, door: number, thick = 0.24) {
  const gaps = lanes(S, c.G ? [c.F, c.G] : [c.F], a - 1.2, a + 1.2, half)
  const h = typeof top === 'number' ? () => top : top
  const wall = (lo: number, hi: number, z: number) => {
    const s = a > 0 ? 1 : -1
    const pts = [S.at(a, lo, z), S.at(a, hi, z), S.at(a, hi, h(hi)), ...(typeof top === 'function' && lo < 0 && hi > 0 ? [S.at(a, 0, h(0))] : []), S.at(a, lo, h(lo))]
    plate(q, pts, mul(S.t, s), thick, true)
  }
  for (const [lo, hi] of without(b0, b1, gaps)) wall(lo, hi, 0)
  for (const [lo, hi] of gaps) if (Math.max(lo, b0) < Math.min(hi, b1)) wall(Math.max(lo, b0), Math.min(hi, b1), door)
}
/** A pitched roof along the site, with thickness; `ends` fills the gables. */
function gable(q: Part, S: Site, a0: number, a1: number, b0: number, b1: number, eave: number, ridge: number, t = 0.24, under = q) {
  const m = (b0 + b1) / 2
  for (const [p, r] of [[b0, m], [m, b1]] as Gap[]) {
    const z0 = p === m ? ridge : eave,
      z1 = p === m ? eave : ridge
    q.quad(S.at(a0, p, z0 + t), S.at(a1, p, z0 + t), S.at(a1, r, z1 + t), S.at(a0, r, z1 + t))
    under.quad(S.at(a0, r, z1), S.at(a1, r, z1), S.at(a1, p, z0), S.at(a0, p, z0))
  }
  q.quad(S.at(a0, b0, eave), S.at(a1, b0, eave), S.at(a1, b0, eave + t), S.at(a0, b0, eave + t))
  q.quad(S.at(a1, b1, eave), S.at(a0, b1, eave), S.at(a0, b1, eave + t), S.at(a1, b1, eave + t))
  for (const s of [-1, 1]) {
    const a = s < 0 ? a0 : a1
    const ring = [S.at(a, b0, eave), S.at(a, m, ridge), S.at(a, b1, eave), S.at(a, b1, eave + t), S.at(a, m, ridge + t), S.at(a, b0, eave + t)]
    face(q, ring, mul(S.t, s))
  }
}
/** Slanted bands over a rectangle u 0..w, v 0..h of a wall or roof. */
function bands(w: number, h: number, pitch: number, width: number, lean: number, from = 0) {
  const clip = (P: [number, number][], keep: (p: [number, number]) => number) => {
    const out: [number, number][] = []
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length],
        a = keep(p),
        b = keep(q)
      if (a >= 0) out.push(p)
      if (a * b < 0) out.push([p[0] + ((q[0] - p[0]) * a) / (a - b), p[1] + ((q[1] - p[1]) * a) / (a - b)])
    })
    return out
  }
  const R: [number, number][][] = []
  for (let u = from - Math.abs(lean) * h; u < w + Math.abs(lean) * h; u += pitch) {
    let P: [number, number][] = [[u, 0], [u + width, 0], [u + width + lean * h, h], [u + lean * h, h]]
    P = clip(P, (p) => p[0])
    P = clip(P, (p) => w - p[0])
    if (P.length > 2) R.push(P)
  }
  return R
}
function fence(q: Part, pts: V3[], h = 1.05) {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1],
      b = pts[i],
      n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.4))
    for (const z of [0.55, h]) rod(q, add(a, [0, 0, z]), add(b, [0, 0, z]), 0.055, 4)
    for (let j = 0; j <= n; j++) {
      const p = add(mul(a, 1 - j / n), mul(b, j / n))
      rod(q, p, add(p, [0, 0, h]), 0.06, 4)
    }
  }
}
/** A flight from a deck's edge down to the map's ground, its foot run in 0.3 m. */
function stairs(c: Scene, q: Part, rail: Part, top: V3, down: V3, w: number) {
  const side = cross(Z, down),
    g = Math.max(0, c.ground(top) - 0.3),
    n = Math.max(2, Math.ceil((top[2] - g) / 0.24)),
    run = 0.34
  for (let i = 0; i < n; i++) {
    const z = top[2] - ((i + 1) * (top[2] - g)) / (n + 1)
    box(q, add([top[0], top[1], z / 2], mul(down, (i + 0.5) * run)), run + 0.01, w, z, down, side)
  }
  const foot = add([top[0], top[1], g + 0.3], mul(down, n * run))
  for (const s of [-1, 1]) {
    const a = add(add(top, mul(side, (s * w) / 2)), [0, 0, 1]),
      b = add(add(foot, mul(side, (s * w) / 2)), [0, 0, 1])
    rod(rail, a, b, 0.06, 4)
    for (const k of [0, 0.5, 1]) {
      const p = add(mul(a, 1 - k), mul(b, k))
      rod(rail, add(p, [0, 0, -1]), p, 0.06, 4)
    }
  }
}
const lampRow = (c: Scene, pts: V3[], m: MaterialSpec = finish('lamp-bulb', 0xe9dfc6), r = 0.17) => {
  for (const p of pts) rod(c.P.get(m), add(p, [0, 0, -r]), add(p, [0, 0, r]), r, 6, true)
}

/** OSM way 724801906. Photos: Goliath station.JPG, Goliath logo 2026.jpg, Goliath at night.JPG. */
function goliath(c: Scene) {
  const { P, fine } = c,
    S = site([45.7, -9.7], [-0.392, 0.92])
  const wall = P.get(pal.trim),
    roof = P.get(charcoal),
    plinth = c.rail
  const top = 6.85
  platform(c, wall, S, -11, 11, -3.3, 3.3, c.floor, 1.05)
  S.box(roof, -7.8, 11.4, -3.7, 3.7, top - 0.36, top)
  const maroon = fine ? P.get(finish('maroon', 0x8b5159)) : roof
  // The face to the square: a deep band on flared posts, a white wave over it.
  S.box(maroon, -7.8, 11.4, -4, -3.7, top - 1.5, top)
  const wave: V3[] = []
  for (let i = 0; i <= (fine ? 16 : 8); i++) {
    const u = i / (fine ? 16 : 8)
    wave.push(S.at(-3.2 + 10 * u, -4.02, top + 0.05 + 1.05 * Math.sin(pi * u) ** 0.7))
  }
  plate(wall, [S.at(-3.2, -4.02, top - 0.25), ...wave, S.at(6.8, -4.02, top - 0.25)], mul(S.n, -1), 0.2, true)
  for (let i = 0; i < (fine ? 6 : 4); i++) {
    const a = -7.2 + (18 * i) / (fine ? 5 : 3)
    for (const s of [-1, 1]) {
      rod(c.steel, S.at(a, s * 3.45, 0), S.at(a, s * 3.45, top - 0.3), 0.2, fine ? 6 : 4)
      if (fine) for (const d of [-1, 1]) rod(wall, S.at(a, s * 3.5, top - 2.9), S.at(a + d * 1.5, s * 3.5, top - 1.45), 0.1, 4)
    }
  }
  S.box(wall, -7.8, 11.4, 3.45, 3.7, 0, top - 0.3)
  // The name, on its rounded plinth out on the square, looking up the path.
  const right = unit([-0.935, -0.355, 0]),
    out: V3 = unit([-0.355, 0.935, 0]),
    at = (u: number, v: number, w: number): V3 => add(add([60.8, -5.4, v], mul(right, u)), mul(out, w))
  const back: V3[] = [at(-2.9, 0, -0.6)]
  for (let i = 0; i <= 10; i++) back.push(at(-2.9 * Math.cos((pi * i) / 10), 2 + 0.95 * Math.sin((pi * i) / 10), -0.6))
  back.push(at(2.9, 0, -0.6))
  plate(plinth, back, out, 0.5, true)
  box(plinth, at(0, 0.6, 0.15), 6.2, 1.9, 1.2, right, cross(Z, right))
  const silver = fine ? P.get({ ...finish('silver', 0xc9ced3), floodlight: () => 0.9 }) : wall
  goliathLetters(silver, at(0, 1.2, 0.1), right, out, 2.7, 0.5, !fine)
  if (fine) {
    lampRow(c, [-2, 0, 2].map((u) => at(u, 1.34, 1.5)), undefined, 0.12)
    lampRow(c, [-6, -2.4, 1.2, 4.8, 8.4].map((a) => S.at(a, -4.24, top - 0.75)), finish('lamp-globe', 0xe9dfc6), 0.3)
    fence(c.steel, [S.at(-11, -3.2, c.floor), S.at(-7.6, -3.2, c.floor)])
    fence(c.steel, [S.at(-6, -3.2, c.floor), S.at(10.9, -3.2, c.floor)])
    stairs(c, wall, c.steel, S.at(-6.8, -3.3, c.floor), mul(S.n, -1), 1.5)
  }
}

/** OSM way 1094632939 and the brake shed, way 1103397059. Photos: Untamed (A010), (A048), (A052), first drop, 2. */
function untamed(c: Scene) {
  const { P, fine } = c,
    S = site([93, 297.4], [-0.572, 0.82])
  const roof = P.get(finish('roof-brown', 0x94756b)),
    boards = P.get(finish('boards', 0x9a8465)),
    glass = P.get(pal.window)
  const eave = 7.95,
    ridge = 9.85,
    up = (b: number) => ridge - (ridge - eave) * Math.min(1, Math.abs(b) / 4.35)
  gable(roof, S, -9.2, 9.4, -4.75, 4.75, eave - 0.1, ridge)
  for (const a of [-8.6, 8.8]) end(c, boards, S, a, -4.3, 4.3, up, 1.15, c.floor + 2.9)
  platform(c, boards, S, -8.6, 8.8, -4.2, 4.2, c.floor, 1.02)
  const teal = fine ? P.get(finish('teal-beams', 0x4f9484)) : boards
  for (const s of [-1, 1]) {
    S.box(boards, -8.6, 8.8, s * 4.2 - 0.1, s * 4.2 + 0.1, 0, c.floor + 1.15)
    S.box(boards, -8.6, 8.8, s * 4.2 - 0.1, s * 4.2 + 0.1, eave - 0.9, eave + 0.05)
    const n = fine ? 6 : 3
    for (let i = 0; i < n; i++) {
      const a0 = -8.6 + (17.4 * i) / n,
        a1 = a0 + 17.4 / n
      const z0 = c.floor + 1.15,
        z1 = eave - 0.9,
        b = s * 4.24
      const q = [S.at(a0 + 0.2, b, z0), S.at(a1 - 0.2, b, z0), S.at(a1 - 0.2, b, z1), S.at(a0 + 0.2, b, z1)]
      face(glass, q, mul(S.n, s))
      face(glass, q.map((p) => add(p, mul(S.n, -s * 0.06))), mul(S.n, -s))
      S.box(teal, a0 - 0.14, a0 + 0.14, b - 0.14, b + 0.14, fine ? 0 : z0, eave)
    }
    S.box(teal, 8.66, 8.94, s * 4.24 - 0.14, s * 4.24 + 0.14, 0, eave)
  }
  // The roof over the brakes, open on posts.
  const B = site([70.5, 336.75], [-0.586, 0.81])
  gable(roof, B, -10, 10, -3.25, 3.25, 9.5, 10.6)
  for (let i = 0; i < (fine ? 7 : 4); i++) {
    const a = -9.6 + (19.2 * i) / (fine ? 6 : 3)
    for (const s of [-1, 1]) {
      rod(boards, B.at(a, s * 3, 0), B.at(a, s * 3, 9.5), 0.17, 4)
      if (fine && i) rod(boards, B.at(a - 3.2, s * 3, 6.5), B.at(a, s * 3, 9.4), 0.11, 4)
    }
  }
  if (!fine) return
  // The bell in its timber gallows over the exit bridge.
  const b0 = S.at(-4, -8.6, 0)
  const u = S.n,
    g = (x: number, z: number, d = 0): V3 => add(add([b0[0], b0[1], z], mul(u, x)), mul(S.t, d))
  for (const d of [-0.8, 0.8]) {
    for (const s of [-1, 1]) {
      rod(boards, g(s * 1.7, 0, d), g(s * 1.7, 6.6, d), 0.16, 4)
      rod(boards, g(s * 1.5, 5, d), g(0, 8.3, d), 0.13, 4)
    }
    rod(boards, g(-1.9, 5, d), g(1.9, 5, d), 0.15, 4)
    rod(boards, g(-0.8, 6.8, d), g(0.8, 6.8, d), 0.12, 4)
  }
  const bell = P.get(finish('bell', 0xc99a4b))
  bell.loft([0.42, 0.34, 0.2].map((r, k) => Array.from({ length: 8 }, (_, i) => g(r * Math.cos((i * pi) / 4), [5.7, 6.1, 6.75][k], r * Math.sin((i * pi) / 4)))))
  rod(boards, g(0, 6.75, -0.8), g(0, 6.75, 0.8), 0.1, 4)
  S.box(boards, -5, -3, -9.6, -4.2, c.floor - 0.25, c.floor)
  for (const a of [-5, -3]) fence(teal, [S.at(a, -4.3, c.floor), S.at(a, -9.5, c.floor)])
  for (const a of [-4.9, -3.1]) rod(boards, S.at(a, -9.4, 0), S.at(a, -9.4, c.floor - 0.2), 0.15, 4)
  lampRow(c, [-8.95, 9.15].flatMap((a) => [-3.4, -1.9, 1.9, 3.4].map((b) => S.at(a, b, c.floor + 2.75))))
  stairs(c, boards, teal, S.at(-4, -9.6, c.floor), mul(S.n, -1), 1.8)
}

/** OSM way 712500060. Photos: Lost Gravity (28391725921), (28177924400), Panoramaansicht. */
function lost(c: Scene) {
  const { P, fine } = c,
    S = site([446.4, 270.9], [0.923, 0.384]),
    top = 6.75
  const pale = P.get(finish('station-pale', 0xc8cbcc)),
    dark = c.steel,
    yellow = c.rail
  const a0 = -6.5,
    a1 = 6.5,
    b0 = -5.1,
    b1 = 6.3
  platform(c, pale, S, a0 + 0.3, a1 - 0.3, b0 + 0.2, b1 - 0.2, c.floor, 1.75)
  for (const a of [a0, a1]) end(c, dark, S, a, b0, b1, top, 1.85, c.floor + 2.6, 0.2)
  for (const s of [b0, b1]) S.box(dark, a0, a1, s - 0.1, s + 0.1, 0, top)
  S.box(pale, a0 - 0.2, a1 + 0.2, b0 - 0.2, b1 + 0.2, top, top + 0.3)
  // Broad slanting stripes over the roof and the walls.
  const onRoof = (p: [number, number]): V3 => S.at(a0 - 0.2 + p[0], b0 - 0.2 + p[1], top + 0.33)
  for (const B of bands(a1 - a0 + 0.4, b1 - b0 + 0.4, 4.7, 2.1, 0.85, 1)) face(dark, B.map(onRoof), Z)
  for (const [b, s] of [[b0 - 0.13, -1], [b1 + 0.13, 1]]) {
    const on = (p: [number, number]): V3 => S.at(a0 + p[0], b, p[1])
    bands(a1 - a0, top, 5.2, 1.5, 0.75, 0.4).forEach((B) => face(yellow, B.map(on), mul(S.n, s)))
    bands(a1 - a0, top, 5.2, 1.3, 0.75, 2.6).forEach((B) => face(pale, B.map(on), mul(S.n, s)))
  }
  // The wreckage yard's landmark: a container on a plinth, a dish mast on top.
  const M = site([400.6, 228], [0.72, 0.69]),
    blue = P.get(finish('container', 0x3c5f9e))
  M.box(pale, -3, 3, -2.3, 2.3, 0, 6.6)
  M.box(blue, -3.1, 3.1, -2.5, 2.5, 6.6, 9.4)
  const foot = (z: number, i: number): V3 => M.at([-1, 1, 1, -1][i] * (1.5 - (1.15 * (z - 9.4)) / 15), [-1, -1, 1, 1][i] * (1.5 - (1.15 * (z - 9.4)) / 15), z)
  const levels = fine ? [9.4, 12.4, 15.4, 18.4, 21.4, 24.4] : [9.4, 24.4]
  for (let j = 1; j < levels.length; j++)
    for (let i = 0; i < 4; i++) {
      rod(pale, foot(levels[j - 1], i), foot(levels[j], i), fine ? 0.12 : 0.2, 4)
      if (fine) {
        rod(pale, foot(levels[j], i), foot(levels[j], (i + 1) % 4), 0.08, 3)
        rod(pale, foot(levels[j - 1], i), foot(levels[j], (i + 1) % 4), 0.08, 3)
      }
    }
  for (const [z, turn, r] of [[13.5, 0.3, 0.95], [16.5, 2.2, 0.8], [19, 4, 0.95], [21, 5.3, 0.7], [23.4, 1.2, 0.9]].slice(0, fine ? 5 : 3)) {
    const d: V3 = [Math.cos(turn), Math.sin(turn), 0],
      o = add(M.at(0, 0, z), mul(d, 1.2))
    rod(fine && r < 0.9 ? blue : dark, o, add(o, mul(d, 0.3)), r, fine ? 10 : 6, true)
  }
  if (!fine) return
  const red = P.get(finish('container-red', 0xb5533f))
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) M.box(pale, -2.9 + i * 0.7, -2.8 + i * 0.7, s * 2.5 - 0.05, s * 2.5 + 0.05, 6.7, 9.3)
  for (const s of [-1, 1]) {
    M.box(red, -3.2, 3.2, s * 2.5 - 0.1, s * 2.5 + 0.1, 9.4, 9.62)
    M.box(red, s * 3.1 - 0.1, s * 3.1 + 0.1, -2.5, 2.5, 9.4, 9.62)
  }
  const C = site([447.7, 302.5], [0.99, -0.1])
  C.box(red, -3, 3, -1.25, 1.2, 0, 2.6)
  C.box(red, -3, 3, 1.25, 3.7, 0, 2.6)
  C.box(pale, -2.8, 3.2, -0.3, 2.2, 2.6, 5.2)
  lampRow(c, [a0 - 0.45, a1 + 0.45].flatMap((a) => [-3.4, 1.9].map((b) => S.at(a, b, c.floor + 2.9))))
}

/** OSM way 279641602. Photos: Condor (A10), (A15), (A28), (A33). */
function condor(c: Scene) {
  const { P, fine } = c,
    S = site([104.8, 7.5], [0.584, -0.812])
  const render = P.get(pal.trim),
    salmon = P.get(finish('roof-salmon', 0xd18d7c)),
    old = P.get(pal.roof)
  const eave = 5.5,
    ridge = 6.0,
    t = 0.22
  const slope = (q: Part, p: number, r: number, zp: number, zr: number) => {
    const a0 = -10.5,
      a1 = 10.5
    q.quad(S.at(a0, p, zp + t), S.at(a1, p, zp + t), S.at(a1, r, zr + t), S.at(a0, r, zr + t))
    q.quad(S.at(a0, r, zr), S.at(a1, r, zr), S.at(a1, p, zp), S.at(a0, p, zp))
    for (const s of [-1, 1]) {
      const a = s * 10.5
      face(q, [S.at(a, p, zp), S.at(a, r, zr), S.at(a, r, zr + t), S.at(a, p, zp + t)], mul(S.t, s))
    }
    const b = p < 0 ? p : r,
      z = p < 0 ? zp : zr
    face(q, [S.at(a0, b, z), S.at(a1, b, z), S.at(a1, b, z + t), S.at(a0, b, z + t)], mul(S.n, p < 0 ? -1 : 1))
  }
  // Only the half over the track is new: salmon, the other weathered grey.
  slope(old, -6, 0, eave, ridge)
  slope(salmon, 0, 6, ridge, eave)
  const up = (b: number) => ridge - ((ridge - eave) * Math.abs(b)) / 6
  const deck = c.floor
  platform(c, render, S, -9.6, 9.6, -5.5, 5.5, deck, 1.35)
  for (const a of [-9.8, 9.8]) end(c, render, S, a, -5.6, 5.6, up, 1.55, 5.15, 0.3)
  S.box(render, -9.8, 9.8, -5.75, -5.45, 0, eave)
  // Square piers under a tiled green string course on the open side.
  for (let i = 0; i < 5; i++) {
    const a = -9.5 + i * 4.75
    S.box(render, a - 0.35, a + 0.35, 5.4, 5.9, 0, eave)
  }
  S.box(render, -9.8, 9.8, 5.45, 5.75, eave - 0.9, eave)
  if (!fine) {
    statue(c)
    return
  }
  for (const s of [-1, 1]) {
    S.box(c.steel, -9.95, 9.95, s * 5.82 - 0.05, s * 5.82 + 0.05, 2.35, 2.6)
    for (const [lo, hi] of without(-5.6, 5.6, lanes(S, [c.F], s * 9.8 - 1, s * 9.8 + 1, 1.6))) S.box(c.steel, s * 10.12 - 0.05, s * 10.12 + 0.05, lo, hi, 2.35, 2.6)
  }
  fence(c.steel, [S.at(-9.4, 5.5, deck), S.at(6.5, 5.5, deck)])
  stairs(c, render, c.steel, S.at(8.2, 5.7, deck), S.n, 1.9)
  statue(c)
  // The entrance: a green ribbon with the name between two dripping posts, a
  // white bird perched on it and an orange scroll at either end.
  const out: V3 = unit([0.9, 0.44, 0]),
    right = cross(Z, out),
    at = (u: number, z: number, w = 0): V3 => add(add([132.5, 58.5, z], mul(right, u)), mul(out, w))
  for (const s of [-1, 1]) {
    render.loft([[0.48, 0], [0.38, 1.5], [0.4, 3.15]].map(([r, z]) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => at(s * 1.35 + r * x, z, r * -y)).reverse()))
    render.cap([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => at(s * 1.35 + 0.4 * x, 3.15, -0.4 * y)).reverse(), true)
    for (const [x, d] of [[-0.2, 0.9], [0.05, 1.5], [0.25, 0.7]]) box(c.rail, at(s * 1.35 + x, 3.15 - d / 2, 0.42), 0.17, 0.08, d, right, cross(Z, right))
    for (let j = 0; j < 6; j++) {
      const p = (k: number) => at(s * (2.25 + 0.5 * Math.cos(k * 0.85 - 1.4)), 4.5 + 0.55 * Math.sin(k * 0.85 - 1.4))
      rod(c.rail, p(j), p(j + 1), 0.15, 5, true)
    }
  }
  const arc = (r: number, k: number): V3 => at(r * Math.sin(k), 5.9 - r * Math.cos(k))
  const ribbon = (r0: number, r1: number) => [...Array.from({ length: 9 }, (_, i) => arc(r1, -0.95 + (1.9 * i) / 8)), ...Array.from({ length: 9 }, (_, i) => arc(r0, 0.95 - (1.9 * i) / 8))]
  plate(render, ribbon(1.72, 2.84), out, 0.14, true)
  plate(c.steel, ribbon(1.85, 2.7).map((p) => add(p, mul(out, 0.14))), out, 0.06)
  word(c.rail, 'CONDOR', at(0, 0, 0.2), right, out, { h: 0.5, weight: 0.12, depth: 0.1, gap: 0.34, bend: (u, v) => [(2.5 - v) * Math.sin(u / 2.25), 5.9 - (2.5 - v) * Math.cos(u / 2.25)] })
  shape(render, [[-0.9, -0.2], [-1.05, 0.5], [-0.6, 1.1], [-0.3, 1.3], [0.5, 1.35], [0.62, 1.1], [0.95, 0.95], [0.6, 0.85], [0.7, 0.3], [0.85, -0.25], [0, -0.55]], at(0, 4.75, -0.1), right, out, 1, 0.4, true)
}
/** The painted stone condor on its plinth, in the middle of the ride. */
function statue(c: Scene) {
  const S = site([121.8, 44.4], [0.9, 0.44]),
    stone = c.P.get(pal.trim)
  const tier = (q: Part, R: [number, number, number][]) => {
    const rings = R.map(([a, b, z]) => [S.at(-a, -b, z), S.at(a, -b, z), S.at(a, b, z), S.at(-a, b, z)])
    q.loft(rings)
    q.cap(rings[rings.length - 1], true)
  }
  tier(stone, [[0.95, 1.15, 0], [0.7, 0.8, 2.3]])
  tier(c.rail, [[0.45, 0.55, 2.3], [0.55, 0.62, 3.3], [0.4, 0.42, 4.1]])
  tier(c.rail, [[0.42, 0.36, 4.1], [0.5, 0.38, 4.6], [0.3, 0.26, 4.95]])
  rod(c.rail, S.at(0.4, 0, 4.5), S.at(0.95, 0, 4.35), 0.17, 5, true)
  for (const s of [-1, 1]) plate(s < 0 ? c.rail : c.steel, [S.at(0, s * 0.4, 2.9), S.at(0, s * 0.4, 3.9), S.at(0, s * 1.9, 4.1), S.at(0, s * 1.5, 3.4)], S.t, 0.2, true)
}

/** OSM way 724801749, and the entrance barn from the orthophoto. Photos: Drako (A01) to (A09). */
function drako(c: Scene) {
  const { P, fine } = c,
    S = site([511.1, 323.6], [-1, 0.009])
  const tin = P.get(finish('roof-tin', 0xb3a595)),
    boards = P.get(finish('boards', 0xb4c1bb)),
    teal = P.get(finish('teal-beams', 0x3f8577)),
    red = P.get(finish('trim-red', 0xbb5040))
  const eave = 3.75,
    ridge = 4.75
  gable(tin, S, -11, 11, -3.5, 3.5, eave, ridge, 0.16)
  platform(c, boards, S, -10.6, 10.6, -3.2, 3.1, c.floor, 0.78, fine ? 5 : 30)
  for (const s of [-1, 1]) {
    // Boarded gables stand clear over the train, on posts.
    face(teal, [S.at(s * 10.7, -3.4, eave), S.at(s * 10.7, 3.4, eave), S.at(s * 10.7, 0, ridge)], mul(S.t, s))
    face(teal, [S.at(s * 10.64, -3.4, eave), S.at(s * 10.64, 3.4, eave), S.at(s * 10.64, 0, ridge)], mul(S.t, -s))
    for (let i = 0; i < (fine ? 6 : 4); i++) {
      const a = -10.5 + (21 * i) / (fine ? 5 : 3)
      rod(c.steel, S.at(a, s * 3.3, 0), S.at(a, s * 3.3, eave + 0.05), 0.13, 4)
    }
  }
  if (fine) fence(boards, [S.at(-10.4, 3, c.floor), S.at(10.4, 3, c.floor)])
  // The barn: front to the path, a cuckoo tower over the door, a hut at its end.
  const B = site([495.9, 319.7], [0.66, -0.753])
  const f = -3.45,
    e = 3.6,
    r = 5.7
  B.box(boards, -7.4, 7.4, f, 3.45, 0, e)
  for (const s of [-1, 1]) face(teal, [B.at(s * 7.41, f, e), B.at(s * 7.41, 3.45, e), B.at(s * 7.41, 0, r)], mul(B.t, s))
  gable(tin, B, -7.7, 7.7, f - 0.3, 3.75, e, r, 0.16)
  const front = mul(B.n, -1),
    right = B.t
  // The tower's gable end stands a little proud, edged in red.
  const tw = 1.9,
    ta = -1.9
  const T = (u: number, z: number, d = 0): V3 => B.at(ta + u, f - 0.7 - d, z)
  const gableEnd = (k = 0) => [T(-tw + k, 0), T(tw - k, 0), T(tw - k, 6 - k), T(0, 7.3 - k * 1.4), T(-tw + k, 6 - k)]
  plate(red, gableEnd().map((p) => add(p, mul(B.n, 0.1))), front, 0.1)
  plate(boards, gableEnd(0.16), front, 0.08)
  B.box(boards, ta - tw, ta + tw, f - 0.6, 1.4, 0, 6)
  for (const s of [-1, 1]) {
    tin.quad(...((q) => (s > 0 ? q : q.reverse()) as [V3, V3, V3, V3])([B.at(ta + s * (tw + 0.25), f - 1, 5.95), B.at(ta + s * (tw + 0.25), 1.6, 5.95), B.at(ta, 1.6, 7.45), B.at(ta, f - 1, 7.45)]))
  }
  face(teal, [B.at(ta - tw, 1.4, 6), B.at(ta + tw, 1.4, 6), B.at(ta, 1.4, 7.3)], B.n)
  face(teal, [T(-0.55, 0, 0.1), T(0.55, 0, 0.1), T(0.55, 2.3, 0.1), T(-0.55, 2.3, 0.1)], front)
  face(teal, [T(-0.42, 4.9, 0.1), T(0.42, 4.9, 0.1), T(0.42, 6, 0.1), T(-0.42, 6, 0.1)], front)
  // Porch roofs either side on braced teal posts.
  for (const [u0, u1] of [[-7.4, ta - tw], [ta + tw, 5.4]]) {
    tin.quad(B.at(u0, f - 1.7, 2.65), B.at(u1, f - 1.7, 2.65), B.at(u1, f, 3.15), B.at(u0, f, 3.15))
    tin.quad(B.at(u0, f, 3.05), B.at(u1, f, 3.05), B.at(u1, f - 1.7, 2.55), B.at(u0, f - 1.7, 2.55))
    const n = Math.round((u1 - u0) / 2.4)
    for (let i = 0; i <= n; i++) {
      const a = Math.min(Math.max(u0 + ((u1 - u0) * i) / n, u0 + 0.15), u1 - 0.15)
      rod(teal, B.at(a, f - 1.5, 0), B.at(a, f - 1.5, 2.62), 0.12, 4)
      if (fine) for (const d of [-1, 1]) if (a + d * 0.6 > u0 && a + d * 0.6 < u1) rod(teal, B.at(a, f - 1.5, 1.9), B.at(a + d * 0.6, f - 1.5, 2.6), 0.08, 4)
    }
  }
  // The hut at the east end, with its round hatch.
  const hut = (u: number, z: number): V3 => B.at(6.5 + u, f - 1.4, z)
  B.box(boards, 5.4, 7.6, f - 1.4, f, 0, 3.6)
  plate(boards, [hut(-1.1, 3.55), hut(1.1, 3.55), hut(0, 4.7)], front, 0.05)
  for (const s of [-1, 1])
    tin.quad(...((q) => (s > 0 ? q : q.reverse()) as [V3, V3, V3, V3])([B.at(6.5 + s * 1.35, f - 1.65, 3.45), B.at(6.5 + s * 1.35, f + 0.6, 3.45), B.at(6.5, f + 0.6, 4.85), B.at(6.5, f - 1.65, 4.85)]))
  face(teal, [hut(-0.6, 0), hut(0.6, 0), hut(0.6, 2), hut(-0.6, 2)].map((p) => add(p, mul(front, 0.04))), front)
  if (!fine) return
  face(teal, Array.from({ length: 10 }, (_, i) => add(hut(0.34 * Math.cos((i * pi) / 5), 3 + 0.42 * Math.sin((i * pi) / 5)), mul(front, 0.04))), front)
  const yellow = P.get(finish('stripe', 0xe0b83d)),
    glass = P.get(pal.window)
  for (const [u0, u1] of [[-7.4, ta - tw], [ta + tw, 5.4]]) {
    for (const q of bands(u1 - u0, 2.6, 1.9, 0.75, 0.8)) face(yellow, q.map((p) => B.at(u0 + p[0], f - 0.03, p[1])), front)
    const n = u1 - u0 > 4 ? 3 : 2
    for (let i = 0; i < n; i++) {
      const a = u0 + ((i + 0.5) * (u1 - u0)) / n
      B.box(teal, a - 0.5, a + 0.5, f - 0.08, f, 1.25, 2.3)
      face(glass, [B.at(a - 0.4, f - 0.12, 1.35), B.at(a + 0.4, f - 0.12, 1.35), B.at(a + 0.4, f - 0.12, 2.2), B.at(a - 0.4, f - 0.12, 2.2)], front)
    }
  }
  // Junk letters on a strip of blue tin: a cog, a pipe, planks and a clock.
  const gear = P.get(charcoal)
  plate(teal, [T(-1.55, 2.75, 0.1), T(1.55, 2.95, 0.1), T(1.5, 4.05, 0.1), T(-1.5, 3.85, 0.1)], front, 0.05)
  const ink = [gear, c.rail, red, boards, gear]
  word((i) => ink[i], 'DRAKO', T(0, 2.95, 0.15), right, front, { h: 0.95, weight: 0.2, depth: 0.16, gap: 0.12, squeeze: 0.74, bend: (u, v) => [u, v + 0.07 * Math.sin(u * 5)] })
  const o = add(T(1.24, 3.43, 0.16), mul(front, 0.02))
  face(boards, Array.from({ length: 10 }, (_, i) => add(add(o, mul(right, 0.2 * Math.cos((i * pi) / 5))), [0, 0, 0.36 * Math.sin((i * pi) / 5)])), front)
  // The cuckoo leaning out of its hatch.
  rod(gear, T(0, 5.2, 0), T(0, 5.1, 0.55), 0.2, 6, true)
  rod(c.rail, T(0, 5.1, 0.55), T(0, 5.0, 0.95), 0.1, 5, true)
}

/** From the orthophoto; OSM way 1308007027 is its middle. Photo: Eat My Dust.jpg (track and train only). */
function dust(c: Scene) {
  const { P, fine } = c,
    S = site([32.3, 93.1], [0.951, 0.31]),
    top = 4.9
  const patch = [finish('patch-pink', 0xe0a3a4), finish('patch-yellow', 0xe8cf7d), pal.trim]
  const white = P.get(pal.trim)
  platform(c, white, S, -6.7, 6.7, -3, 3, c.floor, 1.05)
  S.box(white, -7, 7, -3.7, 3.7, top - 0.3, top)
  // A patchwork of pastel sheets, seen from above.
  const cols = [1.9, 2.6, 1.6, 2.4, 2, 1.7, 1.8],
    k = [0, 1, 2, 0, 2, 1, 0, 1, 0, 1, 2, 0, 2, 1]
  let u = -7
  cols.forEach((w, i) => {
    for (const s of [0, 1]) {
      const m = patch[k[i + s * 7]]
      if (m === pal.trim) continue
      face(P.get(m), [S.at(u, -3.7 + s * 3.7, top + 0.04), S.at(u + w, -3.7 + s * 3.7, top + 0.04), S.at(u + w, s * 3.7, top + 0.04), S.at(u, s * 3.7, top + 0.04)], Z)
    }
    u += w
  })
  for (const s of [-1, 1]) {
    S.box(P.get(patch[s < 0 ? 0 : 1]), -7.02, 7.02, s * 3.72 - 0.06, s * 3.72 + 0.06, top - 0.75, top)
    for (let i = 0; i < (fine ? 5 : 3); i++) rod(c.steel, S.at(-6.6 + (13.2 * i) / (fine ? 4 : 2), s * 3.3, 0), S.at(-6.6 + (13.2 * i) / (fine ? 4 : 2), s * 3.3, top - 0.25), 0.15, fine ? 6 : 4)
  }
  if (!fine) return
  fence(c.steel, [S.at(-6.5, -2.9, c.floor), S.at(3.9, -2.9, c.floor)])
  fence(c.steel, [S.at(-6.5, 2.9, c.floor), S.at(6.5, 2.9, c.floor)])
  stairs(c, white, c.steel, S.at(5.2, -3, c.floor), mul(S.n, -1), 1.6)
}

/** OSM way 1427932069. Photos: YOY Station.jpg, YOY logo.jpg, YOY Overview.jpg. */
function yoyStation(c: Scene) {
  const { P, fine } = c,
    S = site([118.1, -106.9], [0.974, 0.227])
  const roof = P.get(finish('roof-brown', 0x96756a)),
    maroon = P.get(finish('hide-maroon', 0x8d4f49)),
    tan = P.get(finish('hide-tan', 0xc4a873))
  // One long wedge: high over the exit in the south, falling to the north.
  const b0 = -10.4,
    b1 = 9.6,
    a0 = -6.2,
    a1 = 8.9,
    up = (b: number) => 8.5 - (2.5 * (b - b0)) / (b1 - b0)
  const lid = (z: number) => [S.at(a0 - 0.4, b0 - 0.5, up(b0 - 0.5) + z), S.at(a1 + 0.4, b0 - 0.5, up(b0 - 0.5) + z), S.at(a1 + 0.4, b1 + 0.6, up(b1 + 0.6) + z), S.at(a0 - 0.4, b1 + 0.6, up(b1 + 0.6) + z)]
  const L = lid(0),
    H = lid(0.3)
  roof.loft([L, H])
  roof.cap(H, true)
  roof.cap(L, false)
  for (const [a, s] of [[a0, -1], [a1, 1]]) {
    plate(maroon, [S.at(a, b0, 0), S.at(a, b1, 0), S.at(a, b1, up(b1)), S.at(a, b0, up(b0))], mul(S.t, s), 0.2, true)
    // The giraffe hide: big irregular patches with the ground showing between.
    const spots: [number, number][][] = [
      [[0, 0.3], [0.13, 0.2], [0.19, 0.5], [0.12, 0.72], [0, 0.78]], [[0.02, 0.84], [0.14, 0.78], [0.22, 0.97], [0.02, 0.97]],
      [[0.17, 0], [0.34, 0], [0.32, 0.3], [0.22, 0.36], [0.15, 0.14]], [[0.23, 0.44], [0.35, 0.38], [0.44, 0.58], [0.38, 0.86], [0.24, 0.9], [0.18, 0.72]],
      [[0.38, 0.06], [0.52, 0.02], [0.56, 0.3], [0.47, 0.5], [0.37, 0.32]], [[0.43, 0.94], [0.48, 0.64], [0.6, 0.6], [0.64, 0.94]],
      [[0.57, 0], [0.74, 0], [0.73, 0.34], [0.64, 0.48], [0.59, 0.34]], [[0.66, 0.6], [0.76, 0.42], [0.87, 0.56], [0.84, 0.92], [0.68, 0.94]],
      [[0.78, 0.04], [0.97, 0], [0.99, 0.4], [0.88, 0.48], [0.78, 0.34]], [[0.9, 0.58], [1, 0.5], [1, 0.95], [0.88, 0.95]],
    ]
    for (const p of spots) face(tan, p.map(([x, y]) => S.at(a + s * 0.24, b0 + 0.15 + x * (b1 - b0 - 0.3), 0.15 + y * (up(b0 + x * (b1 - b0)) - 0.35))), mul(S.t, s))
  }
  const W = site([118.1, -106.9], [-0.227, 0.974])
  // On W, `a` runs north with the trains and `b` runs west.
  const tracks: Scene = c
  platform(tracks, tan, W, b0 + 3.8, b1 - 0.2, -a1 + 0.2, -a0 - 0.2, c.floor, 0.62)
  const blue = c.rail
  for (const b of [b0, b1]) end(tracks, b === b0 && fine ? blue : maroon, W, b, -a1, -a0, up(b), 0.85, c.floor + 2.5, 0.2)
  const sign = P.get(finish('track-green', 0x50ba52))
  const out: V3 = unit([-0.72, 0.69, 0])
  const right = cross(Z, out),
    foot: V3 = [117.8, -24.1, 0.75]
  yoy(blue, sign, foot, right, out, 2.7, 0.35)
  for (const u of [-1.75, -0.25, 0.3, 1.5]) rod(c.steel, add(add(foot, mul(right, u)), [0, 0, -0.75]), add(add(foot, mul(right, u)), [0, 0, u > 1 ? 0.1 : 0.35]), 0.1, 5)
  if (!fine) return
  // The queue's straw-roofed deck along the east wall.
  const deck = c.floor - 0.1
  S.box(tan, a1 + 0.2, a1 + 4.2, -5, 6, deck - 0.3, deck)
  for (const b of [-4.8, -1.2, 2.3, 5.8]) {
    rod(maroon, S.at(a1 + 4, b, 0), S.at(a1 + 4, b, deck + 2.5), 0.13, 5)
    rod(maroon, S.at(a1 + 0.6, b, 0), S.at(a1 + 0.6, b, deck), 0.13, 5)
  }
  const thatch = (z: number) => [S.at(a1 + 0.2, -5.3, deck + 2.9 + z), S.at(a1 + 4.5, -5.3, deck + 2.4 + z), S.at(a1 + 4.5, 6.3, deck + 2.4 + z), S.at(a1 + 0.2, 6.3, deck + 2.9 + z)]
  roof.loft([thatch(0), thatch(0.18)])
  roof.cap(thatch(0.18), true)
  roof.cap(thatch(0), false)
  fence(maroon, [S.at(a1 + 4.1, -3.2, deck), S.at(a1 + 4.1, 5.9, deck), S.at(a1 + 0.3, 5.9, deck)])
  stairs(c, tan, maroon, S.at(a1 + 4.2, -4.1, deck), S.t, 1.6)
}

/** OSM way 279641737. Photos: Speed of Sound sign.JPG, Speed of Sound 4.jpeg. */
function speed(c: Scene) {
  const { P, fine } = c,
    S = site([555.4, 75], [-0.411, 0.912]),
    top = 5.4
  const grey = P.get(pal.roof),
    dark = fine ? P.get(charcoal) : grey
  platform(c, grey, S, -9.5, 9.5, -3.8, 3.8, c.floor, 1.08)
  S.box(grey, -9.9, 9.9, -4.2, 4.2, top - 0.32, top)
  // Closed to the wood in the east, open to the ride.
  S.box(grey, -9.7, 9.7, -4.1, -3.9, 0, top - 0.3)
  for (let i = 0; i < (fine ? 6 : 4); i++) {
    const a = -9.5 + (19 * i) / (fine ? 5 : 3)
    rod(c.steel, S.at(a, 3.85, 0), S.at(a, 3.85, top - 0.3), 0.2, fine ? 6 : 4)
  }
  S.box(c.steel, -9.9, 9.9, 4.2, 4.3, top - 0.85, top)
  if (!fine) return
  fence(c.steel, [S.at(-9.4, 3.7, c.floor), S.at(5.4, 3.7, c.floor)])
  stairs(c, grey, c.steel, S.at(6.8, 3.8, c.floor), S.n, 1.9)
  // The gate on the square: a loudspeaker stack, an electric guitar, and the
  // name over a golden pipe with four drums.
  const out: V3 = [-1, 0, 0],
    right: V3 = [0, -1, 0],
    at = (u: number, z: number, w = 0): V3 => add([511, 58, z], add(mul(right, u), mul(out, w)))
  const orange = c.rail,
    blue = P.get(finish('sign-blue', 0x4a78c9)),
    gold = P.get(finish('track-yellow', 0xf6c943)),
    pink = P.get(finish('track-pink', 0xe94293))
  const cone = (u: number, z: number, r: number, q: Part) => {
    rod(grey, at(u, z, 0.72), at(u, z, 0.8), r, 12, true)
    rod(q, at(u, z, 0.78), at(u, z, 0.84), r * 0.78, 12, true)
    rod(dark, at(u, z, 0.82), at(u, z, 0.88), r * 0.3, 8, true)
  }
  box(dark, at(-3, 1.45), 1.9, 1.45, 2.9, right, X)
  box(dark, at(-3, 4, 0.05), 1.7, 1.3, 2.1, right, X)
  cone(-3, 1.05, 0.78, c.steel)
  for (const s of [-1, 1]) cone(-3 + s * 0.48, 2.35, 0.34, c.steel)
  cone(-3, 3.65, 0.6, orange)
  cone(-3, 4.6, 0.28, orange)
  const red = pink,
    G = (x: number, y: number): [number, number] => [x, y]
  shape(red, [G(-0.95, 0), G(-0.25, 0.3), G(0.25, 0.3), G(0.95, 0), G(0.55, 1.2), G(0.95, 2.5), G(0.3, 1.95), G(-0.3, 1.95), G(-0.95, 2.5), G(-0.55, 1.2)], at(2.7, 0, -0.2), right, out, 1.05, 0.4, true)
  shape(grey, [G(-0.5, 0.4), G(0.5, 0.4), G(0.34, 1.2), G(0.5, 1.9), G(-0.5, 1.9), G(-0.34, 1.2)], at(2.7, 0, 0.2), right, out, 1.05, 0.05)
  box(dark, at(2.7, 3.55, 0.02), 0.26, 0.2, 3.3, right, X)
  shape(red, [G(-0.15, 0), G(0.15, 0), G(0.32, 0.85), G(0.1, 0.65), G(0, 0.95), G(-0.1, 0.65), G(-0.32, 0.85)], at(2.7, 5.1, -0.1), right, out, 1, 0.25, true)
  rod(gold, at(-2.2, 3), at(3.4, 3), 0.13, 6, true)
  for (let j = 0; j < 6; j++) rod(gold, at(3.4 + 0.75 * Math.sin((j * pi) / 6), 3.75 - 0.75 * Math.cos((j * pi) / 6)), at(3.4 + 0.75 * Math.sin(((j + 1) * pi) / 6), 3.75 - 0.75 * Math.cos(((j + 1) * pi) / 6)), 0.13, 6)
  for (const u of [-1.5, -0.4, 0.7, 1.7]) {
    rod(gold, at(u, 3, -0.3), at(u, 4.5, -0.3), 0.08, 4)
    rod(gold, at(u, 4.5, -0.3), at(u, 4.95, -0.3), 0.36, 10, true)
  }
  const swell = (u: number, v: number): [number, number] => [u, v * (1 + 0.1 * Math.abs(u)) + 0.12 * Math.sin(u * 1.3)]
  const line = (q: Part, t: string, u: number, h: number, w: number) => word(q, t, at(u, 3.45, 0.18), right, out, { h, weight: w, depth: 0.2, squeeze: 0.84, slant: 0.14, gap: 0.2, bend: swell, back: true })
  line(blue, 'Speed', -0.95, 0.82, 0.17)
  line(orange, 'of', 0.68, 0.6, 0.13)
  line(blue, 'Sound', 2.25, 0.82, 0.17)
}

/** OSM relation 14699192: the white station between the tunnels and the grey switch shed. No open photo shows its walls. */
function xpress(c: Scene) {
  const { P, fine } = c
  const pale = P.get(pal.trim),
    roof = P.get(pal.roof)
  const S = site([352, -20], [0.837, -0.547]),
    top = 6.3
  // White membrane roofs in two steps against the Hall of Fame.
  platform(c, pale, S, -7, 6.6, -5.2, 5.4, c.floor, 1.12)
  const half = 1.35
  for (const a of [-7.2, 6.8]) end(c, roof, S, a, -5.4, 5.6, top - 0.2, half, c.floor + 2.5, 0.2)
  for (const s of [-5.4, 5.6]) S.box(roof, -7.2, 6.8, s - 0.1, s + 0.1, 0, top - 0.2)
  S.box(pale, -7.5, 7.1, -5.7, 1.2, top - 0.2, top + 0.15)
  S.box(pale, -7.5, 7.1, 1.2, 5.9, top - 0.2, top + 0.75)
  if (fine) for (const [a, b] of [[-4, -3], [1, -1.4], [4, 3]]) S.box(roof, a - 0.5, a + 0.5, b - 0.4, b + 0.4, top, top + (b > 1 ? 1.15 : 0.6))
}

const all = { goliath, untamed, lost, condor, drako, dust, chill: yoyStation, speed, xpress }
export function scenery(k: string, c: Scene) {
  all[k as keyof typeof all]?.(c)
}

/**
 * Crazy River's station, OSM way 279641852: two gables side by side, ridges
 * 5.6 m and valley 3.5 m over the ground (AHN). Photos: Crazy River 2026.jpg
 * (grey boards, black and yellow verges, gauges), Walibi World - Crazy River 1.
 */
export function riverStation(P: Parts, fine: boolean, water: V3[], boards: Part, roof: Part, dark: Part) {
  const S = site([323, 230.1], [0.617, -0.787]),
    g = 0.56
  const F = water.map((p) => ({ p })) as Frame[]
  const c = { P, fine, F, G: undefined, floor: 1.35 } as unknown as Scene
  platform(c, boards, S, -9.8, 9.8, -7.6, 5, 1.3, 1.34)
  for (const [b0, b1, e0] of [[-8, -2.5, 3.5], [-2.5, 5.6, 3.3]]) gable(roof, S, -10.4, 10.4, b0, b1, e0 + g, 5.55 + g, 0.2)
  for (const s of [-1, 1]) {
    const a = s * 9.9
    for (const [b0, b1] of [[-7.7, -2.5], [-2.5, 5.2]]) {
      const m = (b0 + b1) / 2,
        up = (b: number) => 5.5 + g - (2.05 * Math.abs(b - m)) / ((b1 - b0) / 2)
      const gaps = lanes(S, [F], a - 1.5, a + 1.5, 1.5)
      const pane = (lo: number, hi: number, z: number) => plate(boards, [S.at(a, lo, z), S.at(a, hi, z), S.at(a, hi, up(hi)), ...(lo < m && hi > m ? [S.at(a, m, up(m))] : []), S.at(a, lo, up(lo))], mul(S.t, s), 0.16, true)
      for (const [lo, hi] of without(b0, b1, gaps)) pane(lo, hi, 0)
      for (const [lo, hi] of gaps) if (Math.max(lo, b0) < Math.min(hi, b1) - 0.05) pane(Math.max(lo, b0), Math.min(hi, b1), 3)
      if (fine) {
        // Hazard tape along the verges, and a fan and gauges in the gable.
        const tape = P.get(finish('hazard', 0xe0b83d))
        for (const d of [-1, 1]) {
          const w = (b1 - b0) / 2 + 0.25,
            e = (k: number, z: number): V3 => S.at(s * 10.45, m + d * w * k, 5.62 + g - 2.15 * k + z)
          const q = [e(0, -0.22), e(1, -0.22), e(1, 0.14), e(0, 0.14)]
          face(tape, q, mul(S.t, s))
          for (let i = 0; i < 6; i++) face(dark, [e(i / 6, -0.22), e((i + 0.5) / 6, -0.22), e((i + 0.8) / 6, 0.14), e((i + 0.3) / 6, 0.14)].map((p) => add(p, mul(S.t, s * 0.02))), mul(S.t, s))
        }
        const dial = (b: number, z: number, r: number, q: Part) => rod(q, S.at(a + s * 0.16, b, z), S.at(a + s * 0.3, b, z), r, 10, true)
        dial(m, 4.55 + g, 0.5, dark)
        dial(m, 4.55 + g, 0.2, boards)
        if (b1 > 0) for (const k of [-1.35, -0.45, 0.45, 1.35]) dial(m + k, 3.35 + g, 0.27, P.get(pal.trim))
      }
    }
  }
  for (const b of [-7.7, 5.2]) S.box(boards, -9.9, 9.9, b - 0.1, b + 0.1, 0, 3.3 + g)
  if (fine)
    for (const b of [-7.82, 5.32])
      for (let i = 0; i < 9; i++) S.box(dark, -9 + i * 2.25 - 0.06, -9 + i * 2.25 + 0.06, b - 0.05, b + 0.05, 0, 3.2 + g)
}

/**
 * The Hall of Fame's front to the plaza: a gabled middle with a wide arch, an
 * arch either side, red boards in all three, and corner towers. From Walibi
 * Holland view 2015.JPG and Hall of Fame Walibi Holland at night.jpg.
 */
export function hallFront(P: Parts, fine: boolean, at: (x: number, z: number, d: number) => V3, right: V3, out: V3, wall: Part, red: Part, trim: Part, dark: Part, shop: (x: number, w: number) => void) {
  const H = 8.9
  plate(wall, [at(-15.4, 0, 0), at(15.4, 0, 0), at(15.4, H, 0), at(6, H, 0), at(0, H + 2.5, 0), at(-6, H, 0), at(-15.4, H, 0)], out, 0.45, true)
  for (const [x, r] of [[-10.1, 3.1], [0, 4.7], [10.1, 3.1]]) {
    const n = fine ? 12 : 8,
      z = r > 4 ? 3.9 : 3.95
    const arc = (k: number, d: number, e = 0) => Array.from({ length: n + 1 }, (_, i) => at(x + k * Math.cos((i * pi) / n), z + k * Math.sin((i * pi) / n), d + e))
    face(red, arc(r, 0.5), out)
    const A = arc(r + 0.32, 0.56),
      B = arc(r, 0.56)
    for (let i = 0; i < n; i++) trim.quad(B[i], A[i], A[i + 1], B[i + 1])
    shop(x - r * 0.5, r - 0.35)
    shop(x + r * 0.5, r - 0.35)
  }
  for (const s of [-1, 1]) {
    const t = (d0: number, d1: number, z0: number, z1: number, w: number, q: Part) => box(q, add(at(s * 15.3, (z0 + z1) / 2, 0), mul(out, (d0 + d1) / 2)), w, d1 - d0, z1 - z0, right, cross(Z, right))
    t(-1, 1, 0, 10.4, 2, wall)
    t(-1.15, 1.15, 10.4, 10.8, 2.3, dark)
    t(-1.06, 1.06, 8.2, 8.5, 2.12, trim)
  }
  const band = (x: number, w: number, z: number, h: number, d: number, q: Part) => box(q, at(x, z, 0.45 + d / 2), w, d, h, right, cross(Z, right))
  band(0, 28.4, 3.4, 0.5, 1.2, dark)
  const coping = (x0: number, z0: number, x1: number, z1: number) => {
    const u = unit([...mul(right, x1 - x0).slice(0, 2), z1 - z0] as V3)
    box(trim, mul(add(at(x0, z0, 0.3), at(x1, z1, 0.3)), 0.5), Math.hypot(x1 - x0, z1 - z0), 0.7, 0.3, u, cross(Z, right), cross(u, cross(Z, right)))
  }
  for (const s of [-1, 1]) {
    coping(s * 6, H, 0, H + 2.5)
    coping(s * 6, H, s * 14.3, H)
  }
  if (fine) word(P.get(finish('neon-hall', 0xe3e36a)), 'HALL OF FAME', at(0, 4.35, 0.52), right, out, { h: 0.86, weight: 0.25, depth: 0.16, gap: 0.28 })
}
