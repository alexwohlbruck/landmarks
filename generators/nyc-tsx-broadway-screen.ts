/**
 * The signs of The Square (called TSX Broadway until about 2026), 1568
 * Broadway, Times Square: the LED wall round the corner of Seventh Avenue and
 * 47th Street with its stage, and on 47th Street the Palace Theatre's blade
 * and marquee and the Tempo hotel's name. Procedural, CC0-1.0.
 *   bun generators/nyc-tsx-broadway-screen.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. The host stays the map's OSM extrusion,
 * way/266170615, with the podium way/289975871 (20 m, round corner),
 * way/289975867 (20-35 m, square corner) and tower parts of 136-146 m.
 *
 * Lettering: the exception the user asked for in the sign sweep of December
 * 2026. PALACE (blade and marquee) and TEMPO are the building's standing
 * names. The LED wall, stage edge and marquee show passing pictures and stay
 * plain colour blocks. The "TSX" and "The Palace Theater" posters of October
 * 2024 are printed boards from before the change of name, so the boards are
 * drawn blank.
 *
 * Map frame: x east, y north, z up, metres, turned by the bearing, 29.0: +y
 * runs up Seventh Avenue, +x along 47th Street. The origin is the anchor
 * (-73.984604, 40.758994) on the ground; the avenue wall is x = 1.3 and the
 * 47th Street wall y = 11.33, to x = 63.95. y = 0 of the GLB is 4.5 m up, the
 * underside of the hotel's canopy, and `elevation` is 4.5.
 *
 * Published: the screen is 27.8 m high (SNA Displays: 91'4" x 195'3", 3,480 x
 * 7,440 px at 8 mm), the stage screen 1.45 m high and 12.8 m round, the
 * Palace marquee's 2.64 m high and 27.2 m round, the stage 30 ft up.
 *   https://snadisplays.com/projects/the-square/
 * Measured in 2026 by camera fits tied to OSM and those sizes (old values in
 * brackets):
 * - m1 (6 px rms): the screen 8.1-35.9 m (9.1-36.9), square top corners
 *   (rounded by 4 m), its south end turned back 1.5 m; the stage 10 m
 *   long and 1.4 m deep (24 by 3.5); the doors 10.6 by 7.6 m;
 * - p1 (about 20 px): the 47th Street wing ends 15 m from the avenue wall
 *   (28), the boards at 15.5-24.2 and 24.7-62.6 m, 6.9 m to 26-28 m; the
 *   blade 25.3 m high; the marquee 4.95-7.6 m from x = 31.3 to 52.5.
 * Estimated: the corner's 6.5 m radius (the podium's own is about 10 m; it is
 * drawn tighter to clear OSM's square corner), the depths of boards and
 * canopy, the canopy's west end. The blade's east side is not in any photo
 * and is left blank.
 *
 * Photos (EVIDENCE):
 * - p1 "Palace Theatre (New York City) (54076031977).jpg", ajay_suresh, CC BY
 *   2.0, 17 October 2024: all of 47th Street, every letter here.
 *   https://commons.wikimedia.org/wiki/File:Palace_Theatre_(New_York_City)_(54076031977).jpg
 * - m1 "At New York City 2025 039.jpg", Mike Peel, CC BY-SA 4.0, March 2025:
 *   the avenue front, the stage and the doors.
 *   https://commons.wikimedia.org/wiki/File:At_New_York_City_2025_039.jpg
 * - e1 "20 Times Square - The Times Square EDITION (55283756778).jpg", Flickr
 *   83136374@N05, CC BY 4.0, May 2026: the wall's corner from below.
 *   https://commons.wikimedia.org/wiki/File:20_Times_Square_-_The_Times_Square_EDITION_(55283756778).jpg
 * - b1 "1540 Broadway (55284019625).jpg", Ajay Suresh, CC BY 4.0, May 2026:
 *   THE SQUARE on the tower's crown and on its south screen.
 *   https://commons.wikimedia.org/wiki/File:1540_Broadway_(55284019625).jpg
 * - v1 "View of Times Square (May 2023).JPG", Benoît Prieur, CC0: the corner.
 *   https://commons.wikimedia.org/wiki/File:View_of_Times_Square_(May_2023).JPG
 *
 * Night: screens, letters, light bars and canopy lights glow; the bars wash
 * the boards (p1, at dusk). The violet is the wall's in m1.
 *
 * Left out: the LED crown (about 158-162 m up; the map's tower stops at 146)
 * and the south screen (measured in b1 at 87-107 m on the tower's south side),
 * both far above everything drawn here.
 * Doubts: SNA gives the screen 59.5 m round, but p1 and m1 leave room for
 * about 47; the photos are followed. No open photo shows 47th Street since
 * October 2024, so the boards may have changed.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT, PALETTE } from './palette'
import { Pen, strokes } from './lettering'
import { box, face, on, wall, type Wall } from './nyc-two-times-square-signs'

export type XY = [number, number]

const norm = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** A polyline with interior corner `i` rounded to radius r (k segments). */
export function rounded(pts: XY[], i: number, r: number, k = 8): XY[] {
  const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]]
  const u = norm([a[0] - b[0], a[1] - b[1]]), v = norm([c[0] - b[0], c[1] - b[1]])
  const half = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) / 2, t = r / Math.tan(half)
  const bis = norm([u[0] + v[0], u[1] + v[1]]), m: XY = [b[0] + bis[0] * r / Math.sin(half), b[1] + bis[1] * r / Math.sin(half)]
  const a0 = Math.atan2(b[1] + u[1] * t - m[1], b[0] + u[0] * t - m[0])
  let da = Math.atan2(b[1] + v[1] * t - m[1], b[0] + v[0] * t - m[0]) - a0
  da -= 2 * Math.PI * Math.round(da / (2 * Math.PI))
  const arc = Array.from({ length: k + 1 }, (_, j): XY => [m[0] + r * Math.cos(a0 + da * j / k), m[1] + r * Math.sin(a0 + da * j / k)])
  return [...pts.slice(0, i), ...arc, ...pts.slice(i + 1)]
}

/** Distance from p to a closed ring, negative inside it. */
export function signedDist(p: XY, ring: XY[]): number {
  let best = Infinity, inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[j], [bx, by] = ring[i], dx = bx - ax, dy = by - ay
    const t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / (dx * dx + dy * dy || 1)))
    best = Math.min(best, Math.hypot(p[0] - ax - dx * t, p[1] - ay - dy * t))
    if ((ay > p[1]) !== (by > p[1]) && p[0] < (dx * (p[1] - ay)) / dy + ax) inside = !inside
  }
  return inside ? -best : best
}

/**
 * An LED wall that turns corners: its front line `out`, read from left to
 * right, a cabinet behind it down to `gap` off the host (at most `deep`),
 * and lit blocks along its length, each [part, from, to] in metres.
 */
export function wrap(cabinet: Part, out: XY[], host: XY[], z0: number, z1: number, lit: [Part, number, number][], { b = 0.4, gap = 0.3, deep = 3 } = {}) {
  const S = [0]
  for (let i = 1; i < out.length; i++) S.push(S[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]))
  const L = S[S.length - 1]
  const at = (s: number): XY => {
    let i = 0
    while (i < S.length - 2 && S[i + 1] < s) i++
    const f = (s - S[i]) / (S[i + 1] - S[i])
    return [out[i][0] + (out[i + 1][0] - out[i][0]) * f, out[i][1] + (out[i + 1][1] - out[i][1]) * f]
  }
  const lights = lit.map(([p, f, t]) => [p, Math.max(b, f), Math.min(L - b, t)] as const)
  const cuts = [...S, ...lights.flatMap(([, f, t]) => [f, t])].sort((x, y) => x - y).filter((s, i, a) => !i || s - a[i - 1] > 1e-4)
  const pts = cuts.map((s) => {
    const p = at(s), q0 = at(Math.max(0, s - 0.05)), q1 = at(Math.min(L, s + 0.05)), t = norm([q1[0] - q0[0], q1[1] - q0[1]])
    const into: XY = [-t[1], t[0]] // the outside is on the right of the path
    let d = 0.2
    while (d < deep && signedDist([p[0] + into[0] * (d + 0.05), p[1] + into[1] * (d + 0.05)], host) > gap) d += 0.05
    return { p, q: [p[0] + into[0] * d, p[1] + into[1] * d] as XY }
  })
  const P = (q: XY, z: number): V3 => [q[0], q[1], z]
  for (let i = 0; i < pts.length - 1; i++) {
    const { p: a, q: e } = pts[i], { p: c, q: f } = pts[i + 1], w: V3 = [c[1] - a[1], a[0] - c[0], 0], s = (cuts[i] + cuts[i + 1]) / 2
    const l = lights.find(([, x, y]) => s > x && s < y)
    if (l) {
      face(l[0], [P(a, z0 + b), P(c, z0 + b), P(c, z1 - b), P(a, z1 - b)], w)
      face(cabinet, [P(a, z0), P(c, z0), P(c, z0 + b), P(a, z0 + b)], w)
      face(cabinet, [P(a, z1 - b), P(c, z1 - b), P(c, z1), P(a, z1)], w)
    } else face(cabinet, [P(a, z0), P(c, z0), P(c, z1), P(a, z1)], w)
    face(cabinet, [P(e, z0), P(f, z0), P(f, z1), P(e, z1)], [-w[0], -w[1], 0])
    face(cabinet, [P(a, z1), P(c, z1), P(f, z1), P(e, z1)], [0, 0, 1])
    face(cabinet, [P(a, z0), P(c, z0), P(f, z0), P(e, z0)], [0, 0, -1])
  }
  for (const [x, y] of [[0, 1], [pts.length - 1, pts.length - 2]]) {
    const { p, q } = pts[x], r = pts[y].p
    face(cabinet, [P(p, z0), P(q, z0), P(q, z1), P(p, z1)], [p[0] - r[0], p[1] - r[1], 0])
  }
  const clear = Math.min(...pts.map(({ q }) => signedDist(q, host)))
  if (clear < 0.1) throw new Error(`the cabinet comes ${clear.toFixed(2)} m from the host`)
  return L
}

/** Write a sign that hangs on its building: y = 0 is its lowest point, `elevation` above the street. */
export async function hang(id: string, title: string, det: boolean, parts: { part: Part; material: MaterialSpec }[], bearing: number, elevation: number) {
  const used = parts.filter((p) => p.part.triangles), triangles = used.reduce((n, p) => n + p.part.triangles, 0)
  let low = Infinity, top = 0
  for (const { part } of used) for (let i = 1; i < part.pos.length; i += 3) { part.pos[i] -= elevation; low = Math.min(low, part.pos[i]); top = Math.max(top, part.pos[i]) }
  if (Math.abs(low) > 0.025) throw new Error(`the lowest point is ${low.toFixed(2)} m from y = 0`)
  const glb = writeGlb(title, used, { license: 'CC0-1.0', bearing, elevation, height: top, frame: 'Y up, -Z north, +X east, metres; origin at the anchor, y = 0 at the sign\'s lowest point', replaces: [] })
  console.log(`${id}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes; ${used.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}

// ------------------------------------------------------------ the host
/** OSM way/266170615 in this frame, less the tower. */
const HOST: XY[] = [[14.31, 11.33], [63.95, 11.25], [63.99, -15.9], [38.95, -15.86], [38.96, -19.29], [1.3, -19.22], [1.27, 0.46], [-0.14, 10.71], [13.65, 12.77]]
/** 47th Street, read from the east; the wall is y = 11.33. s = 64 - x. */
const N47 = wall([64, 11.33], [0, 11.33])
const sx = (x: number) => 64 - x

// ------------------------------------------------------------ the letters
/** The Palace Theatre's rounded capitals, centre-lines one high (pal24). */
const PALACE: Record<string, (p: Pen, n: number) => unknown> = {
  P: (p, n) => p.moveTo([0.12, 0.1]).lineTo([0.12, 0.6]).quadTo([0.12, 0.9], [0.4, 0.9], n).quadTo([0.68, 0.9], [0.68, 0.64], n).quadTo([0.68, 0.38], [0.4, 0.38], n).lineTo([0.12, 0.38]),
  A: (p, n) => { p.moveTo([0.12, 0.1]).lineTo([0.12, 0.58]).quadTo([0.12, 0.9], [0.4, 0.9], n).quadTo([0.68, 0.9], [0.68, 0.58], n).lineTo([0.68, 0.1]); p.moveTo([0.12, 0.4]).lineTo([0.68, 0.4]) },
  L: (p, n) => p.moveTo([0.14, 0.9]).lineTo([0.14, 0.32]).quadTo([0.14, 0.1], [0.36, 0.1], n).lineTo([0.72, 0.1]),
  C: (p, n) => p.moveTo([0.72, 0.9]).lineTo([0.46, 0.9]).quadTo([0.12, 0.9], [0.12, 0.5], n).quadTo([0.12, 0.1], [0.46, 0.1], n).lineTo([0.72, 0.1]),
  E: (p, n) => { p.moveTo([0.72, 0.9]).lineTo([0.46, 0.9]).quadTo([0.12, 0.9], [0.12, 0.5], n).quadTo([0.12, 0.1], [0.46, 0.1], n).lineTo([0.72, 0.1]); p.moveTo([0.12, 0.5]).lineTo([0.62, 0.5]) },
}
/** TEMPO by Hilton: wide capitals, the M cut by a long slash (pal24). */
const TEMPO: [number, (p: Pen) => unknown][] = [
  [0, (p) => { p.moveTo([0, 0.92]).lineTo([0.72, 0.92]); p.moveTo([0.36, 0.92]).lineTo([0.36, 0]) }],
  [0.98, (p) => { p.moveTo([0.6, 0.08]).lineTo([0, 0.08]).lineTo([0, 0.92]).lineTo([0.6, 0.92]); p.moveTo([0, 0.5]).lineTo([0.5, 0.5]) }],
  [1.95, (p) => { p.moveTo([0, 0]).lineTo([0.08, 0.95]).lineTo([0.5, 0.3]); p.moveTo([0.92, 0.95]).lineTo([1, 0]); p.moveTo([0.02, -0.62]).lineTo([1.28, 1.75]) }],
  [3.4, (p) => p.moveTo([0, 0]).lineTo([0, 0.92]).lineTo([0.38, 0.92]).quadTo([0.68, 0.92], [0.68, 0.67], 4).quadTo([0.68, 0.42], [0.38, 0.42], 4).lineTo([0, 0.42])],
  [4.35, (p) => p.circle([0.55, 0.5], 0.5, 0.46, 16)],
]

function build(det: boolean) {
  const cabinet = new Part(), led = new Part(), marquee = new Part(), board = new Part(), white = new Part(), light = new Part()
  const glass = new Part(), gold = new Part(), warm = new Part()

  // ---- the great screen: from 47th Street round the corner, down the avenue, its south end turned back 1.5 m
  const XF = -1.6, YF = 14.0, R = 6.5, Z0 = 8.1, Z1 = 35.9
  const line = rounded([[15, YF], [XF, YF], [XF, -18.6], [-0.1, -18.8]], 1, R, det ? 14 : 8)
  const long = wrap(cabinet, line, HOST, Z0, Z1, [[led, 0, 99]], { b: 0.3 })
  if (det) {
    // the stage doors, shut: hairlines in the screen over the stage
    const av = wall([XF, 0], [XF, -10]), l = (s0: number, s1: number, z0: number, z1: number) => box(cabinet, av, s0, s1, z0, z1, 0, 0.05, 'b')
    l(0.5, 11.1, 16.95, 17.05); l(0.5, 0.6, 9.35, 16.95); l(11, 11.1, 9.35, 16.95); l(5.5, 5.6, 9.35, 16.95)
  }
  // ---- the stage: a narrow shelf over the avenue with a screen round its edge
  {
    const w = wall([XF, -1.55], [XF, -11.5]), s = 9.95, d = 1.4, z0 = 7.9, z1 = 9.35
    box(led, w, 0, s, z0 + 0.1, z1 - 0.1, 0, d, 'btu')
    box(cabinet, w, 0, s, z1 - 0.1, z1, 0, d + 0.03, 'b')
    box(cabinet, w, 0, s, z0, z0 + 0.1, 0, d + 0.03, 'b')
    if (det) { box(glass, w, 0.1, s - 0.1, z1, z1 + 0.7, d - 0.1, d - 0.04); box(glass, w, 0.1, 0.16, z1, z1 + 0.7, 0.05, d - 0.1); box(glass, w, s - 0.16, s - 0.1, z1, z1 + 0.7, 0.05, d - 0.1) }
  }

  // ---- 47th Street: the two printed boards under their light bars
  const D = 2.0
  box(board, N47, sx(24.2), sx(15.5), 6.9, 27.7, 0.25, D)
  box(board, N47, sx(62.6), sx(24.7), 6.9, 26.2, 0.25, D)
  box(cabinet, N47, sx(24.7), sx(24.2), 7.4, 26.0, 0.25, D - 0.5, 'lr')
  for (const [a, b, z] of [[15.9, 24, 28.1], [25, 37, 26.6], [37.5, 49.5, 26.6], [50, 62.3, 26.6]]) {
    box(light, N47, sx(b), sx(a), z, z + 0.22, D + 0.75, D + 0.97)
    if (det) for (let i = 0; i < 4; i++) box(cabinet, N47, sx(b) + 0.5 + i * (b - a - 1) / 3 - 0.06, sx(b) + 0.5 + i * (b - a - 1) / 3 + 0.06, z - 0.02, z + 0.1, D - 0.4, D + 0.85)
  }

  // ---- the Palace Theatre: its blade, and its marquee with the name standing on it
  {
    const x0 = 62.7, x1 = 63.3, y0 = 11.6, y1 = 14.9, NAME = 'PALACE'
    box(cabinet, N47, sx(x1), sx(x0), 7.6, 25.3, y0 - 11.33, y1 - 11.33)
    const west: Wall = wall([x0, y1], [x0, y0]), n = det ? 5 : 3
    ;[...NAME].forEach((ch, i) => {
      const pen = new Pen(), h = det ? 1.15 : 1.35, zc = 23.6 - i * 2.95
      PALACE[ch](pen, n)
      strokes(white, pen.paths, { width: 0.2, depth: det ? 0.12 : 0.05, flat: !det, place: (u, v, w) => on(west, 0.78 + (u - 0.4) * h, zc + (v - 0.5) * h, 0.02 + w) })
    })
    const a = 31.3, b = 52.5, z0 = 4.95, z1 = 7.6, d = 3.27
    box(cabinet, N47, sx(b), sx(a), z1 - 0.12, z1, 0.05, d, 'b')
    box(marquee, N47, sx(b), sx(a), z0 + 0.15, z1 - 0.12, 0.05, d, 'btu')
    box(cabinet, N47, sx(b), sx(a), z0, z0 + 0.15, 0.05, d, det ? 'bu' : 'b')
    if (det) {
      face(cabinet, [on(N47, sx(b), z0 + 0.06, 0.05), on(N47, sx(a), z0 + 0.06, 0.05), on(N47, sx(a), z0 + 0.06, d), on(N47, sx(b), z0 + 0.06, d)], [0, 0, -1])
      for (let i = 0; i < 30; i++) { const s = sx(b) + 0.35 + i * 0.7; face(gold, [on(N47, s, z0, 0.1), on(N47, s + 0.42, z0, 0.1), on(N47, s + 0.42, z0, d - 0.1), on(N47, s, z0, d - 0.1)], [0, 0, -1]) }
    }
    ;[...NAME].forEach((ch, i) => {
      const pen = new Pen(), h = 1.4, x = 51.2 - i * 3.15
      PALACE[ch](pen, n)
      const place = (u: number, v: number, w: number) => on(N47, sx(x) + (u - 0.4) * h, z1 - 0.06 + v * h, d - 0.75 + w)
      if (det) strokes(cabinet, pen.paths, { width: 0.2, depth: 0.6, back: true, place })
      strokes(white, pen.paths, { width: 0.2, depth: 0.62, flat: true, place })
    })
  }

  // ---- the hotel's entrance canopy and name
  {
    const x0 = 7, x1 = 30, z0 = 4.52, z1 = 6.5, d = 1.6
    box(cabinet, N47, sx(x1), sx(x0), z0, z1, 0.05, d, 'b')
    if (det) {
      const h = 0.62
      for (const [u0, draw] of TEMPO) {
        const pen = new Pen(); draw(pen)
        strokes(white, pen.paths, { width: 0.15, depth: 0.1, place: (u, v, w) => on(N47, sx(11.7) + (u0 + u) * h * 1.12, 5.15 + v * h, d + 0.02 + w) })
      }
      const bar = (a: number, b: number, c: number, e: number) => face(warm, [on(N47, sx(b), z0 - 0.02, c), on(N47, sx(a), z0 - 0.02, c), on(N47, sx(a), z0 - 0.02, e), on(N47, sx(b), z0 - 0.02, e)], [0, 0, -1])
      for (const c of [0.2, 0.52, 0.84, 1.16, 1.44]) bar(7.3, 13, c, c + 0.07)
      for (const a of [7.3, 9.1, 11, 12.93]) bar(a, a + 0.07, 0.27, 1.44)
    }
  }
  return { cabinet, led, marquee, board, white, light, glass, gold, warm, long }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  if (!det) console.log(`the screen is ${m.long.toFixed(1)} m round`)
  await hang('nyc-tsx-broadway-screen', 'The Square Screen', det, [
    { part: m.cabinet, material: finish('tsx-cabinet', 0x4a4f57) },
    { part: m.led, material: finish('neon-tsx-violet', 0x5a4ee6) },
    { part: m.marquee, material: finish('neon-marquee-teal', 0x3fb9bf) },
    // the light bars wash the tops of the boards (heights here are from y = 0, 4.5 m up)
    { part: m.board, material: { ...finish('board-slate', 0x565f78), floodlight: (p: V3, n: V3) => (n[1] > 0.5 ? Math.max(0, 0.75 - 0.05 * (21.5 - p[2])) : 0) } },
    { part: m.white, material: finish('neon-palace-white', 0xf1efe2) },
    { part: m.light, material: FLOODLIGHT },
    { part: m.glass, material: { ...PALETTE.glass, opacity: 0.35, doubleSided: true } },
    { part: m.gold, material: finish('marquee-gold', 0xc79a52) },
    { part: m.warm, material: finish('neon-lantern', 0xf3dca6) },
  ], 29, 4.5)
}
