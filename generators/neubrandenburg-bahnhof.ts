/**
 * Bahnhof Neubrandenburg, the station building, Neubrandenburg, Germany: a
 * plastered two-storey block with a steep dark tiled roof and a hipped cross
 * wing at its east end, behind a skirt of flat-roofed single-storey blocks
 * with brick-red pilasters, cornices and window surrounds.
 *
 *   bun generators/neubrandenburg-bahnhof.ts
 *
 * Frame: x along the front to the east-south-east, y away from the station
 * square toward the tracks, z up, metres; bearing 10.95; anchor 53.561524,
 * 13.261543, the centroid of OSM way 28925249.
 * Heights below are metres above 18.00 m a.s.l. (DOM1 height - 18.00) and are
 * lifted by OFF = 0.5 when written: z = 0 is the lowest map terrain under the
 * outline, at the platform side. The square in front lies at 0.2 + OFF.
 *
 * One building: OSM way 28925249, and way 155067855 (building=roof), which is
 * the glazed canopy bolted to the wall over the main doors. The two island
 * platform roofs (438283611, 438283612) stand free and are not here. Nor is
 * the metal roof over the house platform, about 1 m off the north wall: it is on
 * the orthophoto but not in OSM, and no photo shows whether it touches.
 *
 * Sources
 * - OpenStreetMap (ODbL): outline, position, bearing.
 * - (c) GeoBasis-DE/M-V, DOM1/DGM1 1 m surface and ground model and 20 cm
 *   orthophoto DOP (geodaten-mv.de WCS/WMS): every roof shape, ridge height,
 *   hip and valley, the dormers on the track side.
 * - Wikimedia Commons, all evidence:
 *   "NB-Hauptbahnhof 2024-03-02.jpg", Botaurus-stellaris, CC BY-SA 3.0
 *     (today's state; main source for the front, its colours and the signs)
 *   "Bahnhof Neubrandenburg station building 2013.jpg", Torsten Maue,
 *     CC BY-SA 2.0 (both low wings)
 *   "BfNeubrandenburgUeberblick.jpg", Global Fish, CC BY-SA 3.0, 2013 (west end)
 *   "NB-Hauptbahnhof-01-06-2008-87a.jpg", Botaurus stellaris, public domain
 *     (east end: the shallow bay, the small windows over the low roofs)
 *
 * Changed since 2013: brown-grey tiles replaced by black ones, plaster above
 * the string course now cream, and the middle of the track side, flat-topped
 * in 2013, has a hipped roof level with the main one (DOM1 and DOP).
 *
 * Measured: plan of the roofs (DOP), ridges (DOM1); the front's openings,
 * eaves, cornices and signs, by solving the cameras of the 2024 and 2013
 * photos against the plan (the two agree within about 0.2 m).
 * The OSM outline is drawn 1.7 m too wide at the west side of the entrance
 * block and 1.2 m too deep at the west wing's front; the DOP was followed.
 * The low walls on the track side stand 0.8 m inside the outline, just behind
 * the two projections, so their eaves end against them (simplified).
 * Estimated: colours, depth of reveals and mouldings, roof thickness, the
 * west end's door and windows (oblique view), the wall window in the gap
 * beside the hairdresser's.
 * Weak: the windows in the upper east wall (2008, a few pixels wide: that
 * there are some is visible, their number and place are guessed).
 * Not shown by any photo, so left plain: the whole track side below the
 * eaves, the east wing's east wall. Left out: tenants' signs apart from DB's
 * own, railings and ramps, downpipes, flagpoles, lightning rods.
 */
import { writeFileSync } from 'node:fs'
import { closeBacks } from './close-backs'
import { Pen, strokes } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const OFF = 0.5
type P2 = [number, number]
/** A wall plane: u along it (left to right from outside), z up, w outward. */
type Wall = (u: number, z: number, w: number) => V3
/** Opening: centre u, width, sill, crown, arch rise; surround width in red. */
type Open = { c: number; w: number; s: number; t: number; r?: number; red?: number; kind?: 'window' | 'door' | 'glass' | 'pair'; sill?: boolean }

function build(detail: boolean) {
  const cream = new Part(), greige = new Part(), red = new Part(), tile = new Part(), flat = new Part(), win = new Part()
  const BASE = -OFF

  // ------------------------------------------------------------- helpers
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false, top = true) => {
    const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    p.loft([r(z0), r(z1)])
    if (top) p.cap(r(z1), true)
    if (bottom) p.cap(r(z0), false)
  }
  /** A raised strip on a wall: front and four sides. */
  const bar = (p: Part, f: Wall, u0: number, u1: number, z0: number, z1: number, w1: number, w0 = 0) => {
    p.quad(f(u0, z0, w1), f(u1, z0, w1), f(u1, z1, w1), f(u0, z1, w1))
    p.quad(f(u0, z0, w0), f(u1, z0, w0), f(u1, z0, w1), f(u0, z0, w1))
    p.quad(f(u0, z1, w1), f(u1, z1, w1), f(u1, z1, w0), f(u0, z1, w0))
    p.quad(f(u0, z0, w0), f(u0, z0, w1), f(u0, z1, w1), f(u0, z1, w0))
    p.quad(f(u1, z0, w1), f(u1, z0, w0), f(u1, z1, w0), f(u1, z1, w1))
  }
  /** A flat polygon turned to face up. */
  const up = (p: Part, ...q: V3[]) => {
    let a = 0
    for (let i = 0; i < q.length; i++) { const s = q[i], t = q[(i + 1) % q.length]; a += s[0] * t[1] - t[0] * s[1] }
    p.cap(a > 0 ? q : [...q].reverse(), true)
  }
  /** Wall from p to q (outside on the right hand), in its own coordinates. */
  const along = (p: P2, q: P2): Wall => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / l, dy = (q[1] - p[1]) / l
    return (u, z, w) => [p[0] + dx * u + dy * w, p[1] + dy * u - dx * w, z]
  }
  const S = (y: number): Wall => (u, z, w) => [u, y - w, z]

  /** Head of an opening, left to right: points on a segmental arch (or flat). */
  const head = (o: Open, grow = 0): P2[] => {
    const h = o.w / 2 + grow, r = o.r ?? 0, t = o.t + grow
    if (!r) return [[o.c - h, t], [o.c + h, t]]
    const R = (h * h + r * r) / (2 * r), a = Math.asin(h / R), n = detail ? 6 : 2
    return Array.from({ length: n + 1 }, (_, i) => {
      const k = -a + 2 * a * i / n
      return [o.c + R * Math.sin(k), t - R + R * Math.cos(k)] as P2
    })
  }

  /** One storey of wall between u0 and u1 with real openings cut in it. */
  const wall = (p: Part, f: Wall, u0: number, u1: number, z0: number, z1: number, opens: Open[] = []) => {
    const q = (a: number, b: number, c: number, d: number) => { if (b - a > 1e-4 && d - c > 1e-4) p.quad(f(a, c, 0), f(b, c, 0), f(b, d, 0), f(a, d, 0)) }
    let u = u0
    for (const o of [...opens].sort((a, b) => a.c - b.c)) {
      const a = o.c - o.w / 2, b = o.c + o.w / 2, H = head(o)
      q(u, a, z0, z1)
      q(a, b, z0, o.s)
      for (let i = 0; i < H.length - 1; i++) p.quad(f(H[i][0], H[i][1], 0), f(H[i + 1][0], H[i + 1][1], 0), f(H[i + 1][0], z1, 0), f(H[i][0], z1, 0))
      opening(p, f, o, H)
      u = b
    }
    q(u, u1, z0, z1)
  }
  const opening = (p: Part, f: Wall, o: Open, H: P2[]) => {
    const D = 0.2, W = o.red ? 0.07 : 0, R: P2[] = [[o.c - o.w / 2, o.s], ...H, [o.c + o.w / 2, o.s]]
    // reveal: jambs, head and sill, in the surround's colour
    const rv = o.red ? red : p
    for (let i = 0; i < R.length; i++) {
      const a = R[i], b = R[(i + 1) % R.length]
      rv.quad(f(a[0], a[1], -D), f(b[0], b[1], -D), f(b[0], b[1], W), f(a[0], a[1], W))
    }
    const leaf = o.kind === 'door' ? tile : win
    for (let i = 1; i < R.length - 1; i++) leaf.tri(f(R[0][0], R[0][1], -D), f(R[i + 1][0], R[i + 1][1], -D), f(R[i][0], R[i][1], -D))
    if (o.red) {
      const g = o.red, O = head({ ...o }, g)
      const outer: P2[] = [[o.c - o.w / 2 - g, o.s], ...O, [o.c + o.w / 2 + g, o.s]]
      for (let i = 0; i < R.length - 1; i++) {
        const a = outer[i], b = outer[i + 1], c = R[i + 1], d = R[i]
        red.quad(f(a[0], a[1], W), f(d[0], d[1], W), f(c[0], c[1], W), f(b[0], b[1], W))
        red.quad(f(a[0], a[1], 0), f(a[0], a[1], W), f(b[0], b[1], W), f(b[0], b[1], 0))
      }
      if (o.sill !== false) bar(red, f, o.c - o.w / 2 - g - 0.05, o.c + o.w / 2 + g + 0.05, o.s - 0.14, o.s, 0.15)
      else for (const s of [-1, 1]) { // feet of the jambs
        const a = o.c + s * o.w / 2, b = a + s * g, l = Math.min(a, b), r = Math.max(a, b)
        red.quad(f(l, o.s, 0), f(r, o.s, 0), f(r, o.s, W), f(l, o.s, W))
      }
    } else if (detail && o.kind !== 'pair') bar(p, f, o.c - o.w / 2 - 0.08, o.c + o.w / 2 + 0.08, o.s - 0.12, o.s, 0.1)
    if (!detail) return
    // white frame: mullion and transoms, standing off the glass
    const a = o.c - o.w / 2, b = o.c + o.w / 2, w0 = -D, w1 = -D + 0.08
    const top = o.t - (o.r ?? 0), tr = o.s + (o.t - o.s) * (o.kind === 'pair' ? 0.5 : 0.66)
    if (o.kind === 'door') { // two leaves of dark wood under a fanlight
      win.quad(f(a + 0.09, tr + 0.1, w1), f(b - 0.09, tr + 0.1, w1), f(b - 0.09, top, w1), f(a + 0.09, top, w1))
      win.quad(f(a + 0.09, top, w0), f(a + 0.09, top, w1), f(a + 0.09, tr + 0.1, w1), f(a + 0.09, tr + 0.1, w0))
      win.quad(f(b - 0.09, tr + 0.1, w0), f(b - 0.09, tr + 0.1, w1), f(b - 0.09, top, w1), f(b - 0.09, top, w0))
      win.quad(f(a + 0.09, top, w1), f(b - 0.09, top, w1), f(b - 0.09, top, w0), f(a + 0.09, top, w0))
      for (const s of [-1, 1]) bar(win, f, o.c + s * o.w / 4 - o.w * 0.15, o.c + s * o.w / 4 + o.w * 0.15, o.s + 1.0, tr - 0.2, w1, w0)
      return
    }
    bar(cream, f, o.c - 0.05, o.c + 0.05, o.s, o.t - 0.02, w1, w0)
    if (o.kind === 'pair') return
    for (const s of [0, 1]) { // each side of the mullion, so no two bars share a plane
      const l = s ? o.c + 0.05 : a, r = s ? b : o.c - 0.05
      bar(cream, f, l, r, tr - 0.06, tr + 0.06, w1, w0)
      if (o.t - o.s > 1.9) bar(cream, f, l, r, o.s + (tr - o.s) / 2 - 0.03, o.s + (tr - o.s) / 2 + 0.03, w1, w0)
    }
    bar(cream, f, a, a + 0.07, o.s, top, w1, w0)
    bar(cream, f, b - 0.07, b, o.s, top, w1, w0)
  }

  /** Sweep a profile of [outward, z] along a path of right angles, mitred. */
  const run = (p: Part, path: P2[], prof: P2[], closed = false) => {
    const n = path.length, d = (i: number): P2 => {
      const a = path[i], b = path[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    }
    const at = (i: number, o: number): P2 => {
      const a = closed || i > 0 ? d((i + n - 1) % n) : d(0), b = closed || i < n - 1 ? d(i) : d(n - 2)
      const same = Math.abs(a[0] * b[0] + a[1] * b[1] - 1) < 1e-6
      return same ? [path[i][0] + a[0] * o, path[i][1] + a[1] * o] : [path[i][0] + (a[0] + b[0]) * o, path[i][1] + (a[1] + b[1]) * o]
    }
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n
      for (let k = 0; k < prof.length - 1; k++) {
        const [o0, z0] = prof[k], [o1, z1] = prof[k + 1]
        const a = at(i, o0), b = at(j, o0), c = at(j, o1), e = at(i, o1)
        p.quad([a[0], a[1], z0], [b[0], b[1], z0], [c[0], c[1], z1], [e[0], e[1], z1])
      }
    }
  }
  /** Walls along a path; openings are given per side in world x or y. */
  const walls = (p: Part, path: P2[], z0: number, z1: number, opens: Record<number, Open[]> = {}, closed = false) => {
    const n = path.length
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = path[i], b = path[(i + 1) % n], ax = Math.abs(b[0] - a[0]) > 1e-6 ? 0 : 1
      wall(p, along(a, b), 0, Math.hypot(b[0] - a[0], b[1] - a[1]), z0, z1, (opens[i] ?? []).map((o) => ({ ...o, c: Math.abs(o.c - a[ax]) })))
    }
  }

  // --------------------------------------------- upper building and its roof
  const EV = 10.25, OV = 0.45 // eaves, overhang
  const U: P2[] = [
    [-18.3, -3.05], [8.65, -3.05], [8.65, -8.6], [18.5, -8.6], [18.5, -1.45], [18.9, -1.45], [18.9, 4.55], [18.5, 4.55],
    [18.5, 12.1], [8.65, 12.1], [8.65, 10.25], [0.75, 10.25], [0.75, 12.0], [-10.55, 12.0], [-10.55, 10.25], [-18.3, 10.25],
    [-18.3, 6.6], [-22.3, 6.6], [-22.3, 0.6], [-18.3, 0.6],
  ]
  const uw = (c: number, w = 1.06): Open => ({ c, w, s: 6.45, t: 8.76, r: 0.13 })
  walls(cream, U, 6.3, 9.7, {
    0: [-16.27, -12.46, -8.67, -4.93, -1.2, 2.54, 6.29].map((c) => uw(c)),
    1: [-4.6, -6.75].map((c) => uw(c, 0.95)),
    2: [10.4, 13.45, 16.5].map((c) => uw(c)),
    3: [uw(-5.2)], 5: [uw(0.1), uw(3)],
    17: [{ c: 4.4, w: 0.45, s: 7.45, t: 7.95 }],
    18: [{ c: -20.4, w: 0.95, s: 6.75, t: 8.4, r: 0.12 }],
    19: [uw(-0.55, 0.8), uw(-1.95, 0.8)],
  }, true)
  // under the string course: hidden behind the low roofs for most of its length
  const pair = (c: number, w: number): Open => ({ c, w, s: 5.2, t: 5.72, kind: 'pair' })
  walls(cream, U, 4.3, 6.3, { 2: [pair(13.1, 0.55), pair(13.95, 0.55), pair(16.55, 0.42), pair(17.15, 0.42)] }, true)
  walls(cream, [[18.5, 10], [18.5, 12.1], [8.65, 12.1], [8.65, 10.2]], BASE, 4.3)
  walls(cream, [[0.75, 10.2], [0.75, 12.0], [-10.55, 12.0], [-10.55, 10.2]], BASE, 4.3)
  run(cream, U, detail ? [[0, 6.16], [0.1, 6.2], [0.14, 6.34], [0, 6.46]] : [[0, 6.18], [0.12, 6.2], [0, 6.44]], true)
  run(cream, U, detail
    ? [[0, 9.6], [0.08, 9.6], [0.08, 9.8], [0.15, 9.86], [0.15, 9.94], [0.3, 10.02], [0.33, 10.13]]
    : [[0, 9.6], [0.1, 9.62], [0.1, 9.86], [0.33, 10.13]], true)
  run(tile, U, [[0.32, 10.13], [OV, 10.13], [OV, EV]], true)

  const e = (x: number, y: number): V3 => [x, y, EV]
  const RZ = 16.1, WZ = 16.4, ry = 3.6
  const west: V3 = [-12.35, ry, RZ], join: V3 = [13.3, ry, RZ], cross: V3 = [-4.9, ry, RZ], crossN: V3 = [-4.9, 7.6, RZ]
  const wS: V3 = [13.6, -4.1, WZ], wN: V3 = [13.6, 7.9, WZ]
  const tz = EV + (RZ - EV) * 3.45 / 7.1, tw = -18.75 + 6.4 * (tz - EV) / (RZ - EV)
  const tE: V3 = [tw, ry, tz], tW: V3 = [-19.6, ry, tz], apex: V3 = [15.5, 1.55, EV + (WZ - EV) * 3.45 / 5.35]
  up(tile, e(-18.75, -3.5), e(8.2, -3.5), join, west) // main, front
  up(tile, e(-18.75, 0.15), e(-18.75, -3.5), west, tE) // main, west hip either side of the stair tower
  up(tile, e(-18.75, 10.7), e(-18.75, 7.05), tE, west)
  up(tile, e(-11, 10.7), e(-18.75, 10.7), west, cross) // main, track side
  up(tile, e(8.2, 10.7), e(1.2, 10.7), cross, join)
  up(tile, e(-11, 12.45), e(-11, 10.7), cross, crossN) // middle projection
  up(tile, e(1.2, 10.7), e(1.2, 12.45), crossN, cross)
  up(tile, e(1.2, 12.45), e(-11, 12.45), crossN)
  up(tile, e(-22.75, 0.15), e(-18.75, 0.15), tE, tW) // stair tower
  up(tile, e(-18.75, 7.05), e(-22.75, 7.05), tW, tE)
  up(tile, e(-22.75, 7.05), e(-22.75, 0.15), tW)
  up(tile, e(8.2, -9.05), e(18.95, -9.05), wS) // cross wing
  up(tile, e(18.95, 12.55), e(8.2, 12.55), wN)
  up(tile, e(8.2, -3.5), e(8.2, -9.05), wS, join)
  up(tile, join, wS, wN)
  up(tile, e(8.2, 12.55), e(8.2, 10.7), join, wN)
  up(tile, e(18.95, -9.05), e(18.95, -1.9), apex, wS)
  up(tile, wS, apex, wN)
  up(tile, e(18.95, 5), e(18.95, 12.55), wN, apex)
  up(tile, e(19.35, -1.9), e(19.35, 5), apex) // shallow bay
  up(tile, e(18.95, -1.9), e(19.35, -1.9), apex)
  up(tile, e(19.35, 5), e(18.95, 5), apex)
  if (detail) { // ridge and hip tiles
    const ridge = (a: V3, b: V3) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * 0.17, ny = (b[0] - a[0]) / l * 0.17
      const s = (p: V3, k: number, z: number): V3 => [p[0] + nx * k, p[1] + ny * k, p[2] + z]
      tile.quad(s(a, -1, -0.25), s(b, -1, -0.25), s(b, 0, 0.12), s(a, 0, 0.12))
      tile.quad(s(b, 1, -0.25), s(a, 1, -0.25), s(a, 0, 0.12), s(b, 0, 0.12))
      for (const [p, q] of [[a, 1], [b, -1]] as [V3, number][]) { const t = [s(p, q, -0.25), s(p, -q, -0.25), s(p, 0, 0.12)]; tile.tri(t[0], t[1], t[2]) }
    }
    for (const [a, b] of [[west, join], [e(-18.75, -3.5), west], [e(-18.75, 10.7), west], [cross, crossN], [e(-11, 12.45), crossN], [e(1.2, 12.45), crossN],
      [tW, tE], [e(-22.75, 0.15), tW], [e(-22.75, 7.05), tW], [wS, wN], [e(8.2, -9.05), wS], [e(18.95, -9.05), wS], [e(8.2, 12.55), wN], [e(18.95, 12.55), wN]] as [V3, V3][]) ridge(a, b)
  }

  /** Gabled dormer: f has w = 0 at the eave line and -w up the roof. */
  const dormer = (f: Wall, c: number, d0: number, k: number) => {
    const z0 = EV + k * d0, zs = z0 + 1.12, zt = zs + 0.5, h = 0.72, H = 0.96, t = 0.1
    const g: Wall = (u, z, w) => f(c + u, z, w - d0)
    const back = (z: number) => -(z - EV) / k + d0 // w at which height z meets the roof
    wall(cream, g, -h, h, z0 - 0.1, zs, [{ c: 0, w: 0.92, s: z0 + 0.16, t: z0 + 0.98, kind: 'pair' }])
    cream.tri(g(-h, zs, 0), g(h, zs, 0), g(0, zt - t, 0))
    for (const s of [-1, 1]) {
      const a = g(s * h, z0 - 0.1, 0), b = g(s * h, zs, 0), q = g(s * h, zs, back(zs) - 0.1)
      if (s > 0) cream.tri(a, q, b); else cream.tri(a, b, q)
      // roof slab with a white verge
      const E0 = zs - 0.14, w = 0.24, bE = back(E0) - 0.1, bT = back(zt) - 0.1
      const o = g(s * H, E0, w), r = g(0, zt, w), oB = g(s * H, E0, bE), rB = g(0, zt, bT)
      const o2 = g(s * H, E0 - t, w), r2 = g(0, zt - t, w), o2B = g(s * H, E0 - t, back(E0 - t) - 0.1), r2B = g(0, zt - t, bT)
      const Q = (p: Part, a: V3, b: V3, c: V3, d: V3) => (s > 0 ? p.quad(a, b, c, d) : p.quad(d, c, b, a))
      Q(tile, r, o, oB, rB)
      Q(cream, r2B, o2B, o2, r2)
      Q(cream, r2, o2, o, r)
      Q(cream, o, o2, o2B, oB)
    }
  }
  const kM = (RZ - EV) / 7.1
  for (const x of [-12.22, -8.4, -4.55, -0.7, 3.07, 6.9]) dormer(S(-3.5), x, 0.5, kM)
  for (const x of [12.07, 15.3]) dormer(S(-9.05), x, 0.3, (WZ - EV) / 4.95)
  const Nf = (y: number): Wall => (u, z, w) => [-u, y + w, z], Ef = (x: number): Wall => (u, z, w) => [x + w, u, z]
  for (const x of [-7.7, -4.9, -2.1]) dormer(Nf(12.45), -x, 0.3, (RZ - EV) / 4.85)
  for (const x of [12, 15.1]) dormer(Nf(12.55), -x, 0.3, (WZ - EV) / 4.65)
  for (const x of [2.3, 6.9]) dormer(Nf(10.7), -x, 0.5, kM)
  for (const y of [-3.6, 6.4]) dormer(Ef(18.95), y, 0.3, (WZ - EV) / 5.35)
  dormer(Ef(19.35), 1.55, 0.35, (apex[2] - EV) / 3.85)
  // flat-topped box dormer behind the south-west hip, and the two chimneys
  box(cream, -18.3, -16.4, -0.95, 0.45, 10.4, 11.95)
  box(tile, -18.5, -16.3, -1.1, 0.6, 11.9, 12.08, true)
  box(red, -14.2, -13.55, 0, 0.7, 12.4, 14.8)
  box(red, 12.85, 13.45, 1.4, 2, 15, 16.95)
  if (detail) {
    box(red, -14.27, -13.48, -0.07, 0.77, 14.6, 14.9, true)
    box(red, 12.78, 13.52, 1.33, 2.07, 16.72, 17.05, true)
  }

  // --------------------------------------------------------- low buildings
  const lowOV = 0.35
  /** Red cornice and the edge of the flat roof, for eaves at z. */
  const cornice = (path: P2[], z: number, h: number) => {
    run(red, path, detail
      ? [[0, z - h], [0.07, z - h], [0.07, z - h * 0.55], [0.12, z - h * 0.5], [0.12, z - 0.24], [0.24, z - 0.12]]
      : [[0, z - h], [0.09, z - h], [0.09, z - 0.28], [0.24, z - 0.12]])
    run(flat, path, [[0.23, z - 0.12], [lowOV, z - 0.12], [lowOV, z]])
  }
  const gw = (c: number, w: number, s: number, t: number, o: Partial<Open> = {}): Open => ({ c, w, s, t, r: 0.13, red: 0.19, ...o })
  const FL = 0.3, DS = 0.15 // floor behind the main doors; sill of the side doors
  // west wing with its tail: a hipped roof round the stair tower
  const Wp: P2[] = [[-10.5, 11.6], [-28.8, 11.6], [-28.8, 7], [-31.7, 7], [-31.7, -0.33], [-28.8, -0.33], [-28.8, -5], [-18.3, -5]]
  walls(greige, Wp, BASE, 4.6, {
    3: [gw(4.65, 1.1, DS, 3.35, { kind: 'door', sill: false }), { c: 3.2, w: 0.85, s: 1.9, t: 3.2 }],
    6: [gw(-26.93, 1.1, DS, 3.4, { sill: false }), gw(-23.65, 1.1, 1.0, 3.4), gw(-21.5, 1.2, DS, 3.4, { kind: 'door', sill: false }), gw(-20.05, 1.2, DS, 3.4, { kind: 'door', sill: false })],
  })
  cornice(Wp, 4.7, 0.62)
  {
    const l = (x: number, y: number): V3 => [x, y, 4.7], a: V3 = [-23.5, -0.6, 5.3], b: V3 = [-23.5, 6.5, 5.3], s = 0.6 / 5.65
    const tl: V3 = [-29.1, 3.335, 4.7 + 0.6 * 2.35 / 5.65], v: V3 = [-29.15 + 2.35, 3.335, 4.7 + s * 2.35]
    up(flat, l(-29.15, -5.35), l(-17.85, -5.35), a)
    up(flat, l(-17.85, -5.35), l(-17.85, 11.95), b, a)
    up(flat, l(-17.85, 11.95), l(-29.15, 11.95), b)
    up(flat, l(-29.15, 11.95), l(-29.15, 7.35), v, b)
    up(flat, v, a, b)
    up(flat, l(-29.15, -0.68), l(-29.15, -5.35), a, v)
    up(flat, l(-32.05, -0.68), l(-29.15, -0.68), v, tl)
    up(flat, l(-29.15, 7.35), l(-32.05, 7.35), tl, v)
    up(flat, l(-32.05, 7.35), l(-32.05, -0.68), tl)
    // lean-to between the tower and the middle projection
    up(flat, l(-18.6, 11.95), l(-10.5, 11.95), [-10.5, 10.2, 5], [-18.6, 10.2, 5])
    flat.tri([-18.6, 11.95, 4.7], [-18.6, 10.2, 4.6], [-18.6, 10.2, 5])
    flat.tri([-18.6, 11.95, 4.7], [-18.6, 11.95, 4.6], [-18.6, 10.2, 4.6])
  }
  // low infill between the middle projection and the cross wing
  walls(greige, [[8.7, 11.6], [0.7, 11.6]], BASE, 4.6)
  cornice([[8.7, 11.6], [0.7, 11.6]], 4.7, 0.62)
  up(flat, [8.7, 11.95, 4.7], [0.7, 11.95, 4.7], [0.7, 10.2, 5], [8.7, 10.2, 5])
  // shop, west of the entrance
  const Sp: P2[] = [[-17.6, -2.9], [-18.3, -2.9], [-18.3, -8.95], [0.2, -8.95]]
  walls(greige, Sp, BASE, 5.1, {
    2: [...[-16.49, -14.3, -12.08].map((c) => gw(c, 1.38, 0.95, 3.68, { red: 0.2 })), { c: -8.56, w: 1.3, s: DS, t: 3.72, r: 0.13 }],
  })
  cornice(Sp, 5.2, 0.55)
  up(flat, [-18.65, -9.3, 5.2], [0.2, -9.3, 5.2], [0.2, -3, 5.85], [-12.4, -3, 5.85])
  up(flat, [-18.65, -2.55, 5.2], [-18.65, -9.3, 5.2], [-12.4, -3, 5.85], [-12.4, -2.55, 5.85])
  // block between shop and entrance, and its twin on the other side
  const Kp: P2[] = [[-6.45, -8.7], [-6.45, -15.1], [0.2, -15.1]]
  walls(greige, Kp, BASE, 4.7, { 1: [-4.63, -2.71, -0.8].map((c) => gw(c, 1.05, 1.4, 3.35)) })
  cornice(Kp, 4.8, 0.55)
  const k = 0.05
  up(flat, [-6.8, -15.45, 4.8], [0.2, -15.45, 4.8], [0.2, -8.9, 4.8 + k * 6.55], [-0.25, -8.9, 4.8 + k * 6.55])
  up(flat, [-6.8, -8.9, 4.8], [-6.8, -15.45, 4.8], [-0.25, -8.9, 4.8 + k * 6.55])
  const Fp: P2[] = [[9, -15.1], [15.9, -15.1], [15.9, -8.5]]
  walls(greige, Fp, BASE, 4.7, { 0: [10.13, 12.07, 14.07].map((c) => gw(c, 1.05, 1.4, 3.4)) })
  cornice(Fp, 4.8, 0.55)
  up(flat, [9, -15.45, 4.8], [16.25, -15.45, 4.8], [9.4, -8.6, 4.8 + k * 6.85], [9, -8.6, 4.8 + k * 6.85])
  up(flat, [16.25, -15.45, 4.8], [16.25, -8.6, 4.8], [9.4, -8.6, 4.8 + k * 6.85])
  // the cross wing's own ground floor shows in the gap beside it
  walls(greige, [[15.6, -8.6], [18.5, -8.6]], BASE, 4.3, { 0: [gw(17.15, 0.9, 1.4, 3.4)] })
  bar(red, S(-8.6), 15.8, 18.5, 4.25, 4.8, 0.12)
  // east wing
  const Ep: P2[] = [[18.5, -8.5], [18.5, -8.95], [28.05, -8.95], [28.05, 11.6], [18.4, 11.6]]
  walls(greige, Ep, BASE, 4.65, {
    1: [gw(19.4, 1.1, DS, 3.35, { kind: 'door', sill: false }), gw(21.85, 0.74, 1.45, 2.95, { r: 0.1 }), gw(25.3, 1.12, 1.4, 3.4)],
  })
  cornice(Ep, 4.75, 0.6)
  up(flat, [18.15, -9.3, 4.75], [28.4, -9.3, 4.75], [18.5, -3.3, 5.5], [18.15, -3.3, 5.5])
  up(flat, [28.4, -9.3, 4.75], [28.4, 11.95, 4.75], [18.5, 6.2, 5.5], [18.5, -3.3, 5.5])
  up(flat, [28.4, 11.95, 4.75], [18.4, 11.95, 4.75], [18.4, 6.2, 5.5], [18.5, 6.2, 5.5])
  // pilasters, as shafts wrapped round their corners
  const q = 0.1
  const shaft = (x0: number, x1: number, y0: number, y1: number, z: number) => box(red, x0, x1, y0, y1, BASE, z, false, false)
  shaft(-31.7 - q, -31.25, -0.33 - q, 0.12, 4.2); shaft(-31.7 - q, -31.25, 6.55, 7 + q, 4.2)
  shaft(-28.8 - q, -28.3, -5 - q, -4.5, 4.2); shaft(-28.8 - q, -28.3, 11.1, 11.6 + q, 4.2)
  shaft(-18.3 - q, -17.8, -8.95 - q, -8.4, 4.75); shaft(-10.95, -10.35, -8.95 - q, -8.5, 4.75)
  shaft(-6.45 - q, -5.85, -15.1 - q, -14.5, 4.35); shaft(15.3, 15.9 + q, -15.1 - q, -14.5, 4.35)
  shaft(18.5 - q, 18.8, -8.95 - q, -8.5, 4.25)
  shaft(27.5, 28.05 + q, -8.95 - q, -8.4, 4.25); shaft(27.5, 28.05 + q, 11.1, 11.6 + q, 4.25)

  // -------------------------------------------------------- entrance block
  const PX0 = 0.1, PX1 = 9.1, PY = -18.66, C = 4.6, F = S(PY)
  const Pp: P2[] = [[PX0, -2.9], [PX0, PY], [PX1, PY], [PX1, -8.5]]
  walls(greige, [Pp[0], Pp[1]], BASE, 6.1)
  walls(greige, [Pp[2], Pp[3]], BASE, 6.1)
  // front, with one wide opening for the pair of doors
  const D0 = 2.42, D1 = 6.78, DT = 2.82
  for (const [a, b, z0, z1] of [[PX0, D0, BASE, 6.1], [D1, PX1, BASE, 6.1], [D0, D1, DT, 6.1], [D0, D1, BASE, FL]]) greige.quad(F(a, z0, 0), F(b, z0, 0), F(b, z1, 0), F(a, z1, 0))
  const deep = 0.35
  win.quad(F(D0, FL, -deep), F(D1, FL, -deep), F(D1, DT, -deep), F(D0, DT, -deep))
  red.quad(F(D0, FL, 0), F(D0, FL, -deep), F(D0, DT, -deep), F(D0, DT, 0))
  red.quad(F(D1, FL, -deep), F(D1, FL, 0), F(D1, DT, 0), F(D1, DT, -deep))
  red.quad(F(D0, DT, -deep), F(D1, DT, -deep), F(D1, DT, 0), F(D0, DT, 0))
  red.quad(F(D0, FL, 0), F(D1, FL, 0), F(D1, FL, -deep), F(D0, FL, -deep))
  bar(red, F, D0 - 0.17, D0, FL, DT, 0.08); bar(red, F, D1, D1 + 0.17, FL, DT, 0.08)
  bar(red, F, D0 - 0.17, D1 + 0.17, DT, DT + 0.17, 0.08)
  bar(red, F, C - 0.16, C + 0.16, FL, DT, 0.02, -deep)
  if (detail) for (const s of [0, 1]) { // sliding doors: frames and a transom line
    const a = s ? C + 0.16 : D0, b = s ? D1 : C - 0.16, w = -deep + 0.08
    for (let i = 0; i <= 3; i++) { const u = a + (b - a) * i / 3; bar(cream, F, Math.max(a, u - 0.035), Math.min(b, u + 0.035), FL, DT, w, -deep) }
  }
  // brick steps
  box(red, 1.9, 7.3, PY - 0.9, PY + 0.1, BASE, 0.31)
  if (detail) box(red, 1.6, 7.6, PY - 1.25, PY + 0.1, BASE, 0.15)
  cornice(Pp, 6.2, 0.62)
  shaft(PX0 - q, PX0 + 0.45, PY - q, PY + 0.45, 5.7); shaft(PX1 - 0.45, PX1 + q, PY - q, PY + 0.45, 5.7)
  for (const s of [-1, 1]) bar(red, F, C + s * 2.59 - 0.2, C + s * 2.59 + 0.2, BASE, 5.7, q)
  bar(cream, F, 2.31, 6.89, 5.12, 5.56, 0.05); bar(cream, F, 0.56, 1.7, 5.12, 5.56, 0.05); bar(cream, F, 7.5, 8.64, 5.12, 5.56, 0.05)
  {
    const l = (x: number, y: number): V3 => [x, y, 6.2], h: V3 = [C, -14.2, 6.42], g: V3 = [C, -2.9, 6.42]
    up(flat, l(-0.25, -19.01), l(9.45, -19.01), h)
    up(flat, l(-0.25, -2.9), l(-0.25, -19.01), h, g)
    up(flat, l(9.45, -19.01), l(9.45, -2.9), g, h)
  }
  // glazed canopy on brackets: a hipped sheet, thicker than life
  {
    const y0 = -22, y1 = PY, z0 = 4.18, z1 = 5.06, t = 0.09, d = 0.06
    const A: V3 = [0.2, y0, z0], B: V3 = [8.95, y0, z0], Cc: V3 = [7.25, y1 + d, z1], D: V3 = [1.85, y1 + d, z1], L: V3 = [0.2, y1 + d, z0], R: V3 = [8.95, y1 + d, z0]
    const lo = (v: V3): V3 => [v[0], v[1], v[2] - t]
    for (const f of [[A, B, Cc, D], [L, A, D], [B, R, Cc]]) {
      flat.cap(f, true); flat.cap(f.map(lo), false)
    }
    for (const [a, b] of [[L, A], [A, B], [B, R]]) flat.quad(lo(a), lo(b), b, a)
    // brackets
    for (const x of detail ? [0.36, 2.0, 7.2, 8.84] : [0.36, 8.84]) {
      const w = 0.05, zf = z0 - t + 0.02, a: P2 = [y1 + 0.05, 3.15], b: P2 = [y0 + 0.5, zf + (detail ? 0 : 0)]
      const s = (x: number): V3[] => [[x, a[0], a[1]], [x, b[0], b[1] - 0.1], [x, b[0], b[1]], [x, a[0], a[1] + 0.14]]
      const l = s(x - w), r = s(x + w)
      tile.quad(l[0], l[1], l[2], l[3]); tile.quad(r[3], r[2], r[1], r[0])
      tile.quad(r[0], r[1], l[1], l[0]); tile.quad(r[2], r[3], l[3], l[2]); tile.quad(r[1], r[2], l[2], l[1])
    }
    if (detail) { // glazing bars
      const n = 12
      for (let i = 0; i <= n; i++) {
        const x = 0.2 + 8.75 * i / n, xt = Math.min(7.25, Math.max(1.85, x))
        const f = x < 1.85 ? (x - 0.2) / 1.65 : x > 7.25 ? (8.95 - x) / 1.7 : 1
        const top: V3 = [xt === x ? x : x, y0 + (y1 + d - y0) * f, z0 + (z1 - z0) * f]
        if (f < 0.15) continue
        const w = 0.035, h = 0.07, e2 = (p: V3, s: number, z: number): V3 => [p[0] + s * w, p[1], p[2] + z], b: V3 = [x, y0 + 0.06, z0 + 0.015]
        cream.quad(e2(b, -1, h), e2(b, 1, h), e2(top, 1, h), e2(top, -1, h))
        cream.quad(e2(b, 1, 0), e2(top, 1, 0), e2(top, 1, h), e2(b, 1, h))
        cream.quad(e2(top, -1, 0), e2(b, -1, 0), e2(b, -1, h), e2(top, -1, h))
        cream.quad(e2(b, -1, 0), e2(b, 1, 0), e2(b, 1, h), e2(b, -1, h))
      }
    }
  }
  // DB sign and station clock under the canopy
  bar(cream, F, C - 0.48, C + 0.48, 3.94, 4.62, 0.12)
  bar(red, F, C - 0.42, C + 0.42, 4, 4.56, 0.19, 0.12)
  if (detail) {
    const p = new Pen()
    p.moveTo([-0.29, 0.13]).lineTo([-0.29, 0.43]).lineTo([-0.2, 0.43]).quadTo([-0.06, 0.43], [-0.06, 0.28], 4).quadTo([-0.06, 0.13], [-0.2, 0.13], 4).lineTo([-0.29, 0.13])
    p.moveTo([0.07, 0.13]).lineTo([0.07, 0.43]).lineTo([0.18, 0.43]).quadTo([0.27, 0.43], [0.27, 0.36], 3).quadTo([0.27, 0.29], [0.18, 0.29], 3).lineTo([0.07, 0.29])
    p.moveTo([0.18, 0.29]).quadTo([0.3, 0.28], [0.3, 0.21], 3).quadTo([0.3, 0.13], [0.18, 0.13], 3).lineTo([0.07, 0.13])
    strokes(cream, p.paths, { width: 0.065, depth: 0.07, place: (u, v, w) => F(C + u, 4 + v, 0.19 + w) })
  }
  const disc = (p: Part, r: number, w0: number, w1: number, n: number) => {
    const at = (i: number, w: number) => F(C + r * Math.cos(2 * Math.PI * i / n), 3.5 + r * Math.sin(2 * Math.PI * i / n), w)
    for (let i = 0; i < n; i++) {
      p.tri(F(C, 3.5, w1), at(i, w1), at(i + 1, w1))
      p.quad(at(i, w0), at(i + 1, w0), at(i + 1, w1), at(i, w1))
    }
  }
  disc(tile, 0.36, 0, 0.12, detail ? 20 : 10)
  disc(cream, 0.31, 0.12, 0.18, detail ? 20 : 10)
  if (detail) {
    const hand = (a: number, l: number, w: number) => {
      const s = Math.sin(a), c = Math.cos(a), g: Wall = (u, z, o) => F(C + u * c + z * s, 3.5 - u * s + z * c, o)
      bar(tile, g, -w, w, -0.05, l, 0.24, 0.18)
    }
    hand(0.35, 0.16, 0.022); hand(5.2, 0.25, 0.016)
    // the ServiceStore sign band, the white box over the shop door, gooseneck lamps
    const G = S(-8.95), t = 'ServiceStore'
    bar(red, G, -17.35, -11.42, 4.07, 4.5, 0.12)
    const pen = new Pen(), X = 0.13, H = 0.21
    const glyph: Record<string, (u: number) => void> = {
      S: (u) => pen.moveTo([u + X, H * 0.88]).lineTo([u + X * 0.5, H]).lineTo([u, H * 0.76]).lineTo([u + X, H * 0.28]).lineTo([u + X * 0.5, 0]).lineTo([u, H * 0.12]),
      e: (u) => pen.moveTo([u, 0.075]).lineTo([u + 0.1, 0.075]).lineTo([u + 0.09, 0.13]).lineTo([u + 0.05, 0.15]).lineTo([u, 0.11]).lineTo([u, 0.04]).lineTo([u + 0.05, 0]).lineTo([u + 0.1, 0.02]),
      r: (u) => pen.moveTo([u, 0]).lineTo([u, 0.12]).lineTo([u + 0.06, 0.15]),
      v: (u) => pen.moveTo([u, 0.15]).lineTo([u + 0.05, 0]).lineTo([u + 0.1, 0.15]),
      i: (u) => pen.moveTo([u, 0]).lineTo([u, 0.15]),
      c: (u) => pen.moveTo([u + 0.09, 0.14]).lineTo([u + 0.04, 0.15]).lineTo([u, 0.1]).lineTo([u, 0.05]).lineTo([u + 0.04, 0]).lineTo([u + 0.09, 0.01]),
      t: (u) => pen.moveTo([u, 0.2]).lineTo([u, 0]).lineTo([u + 0.05, 0]).moveTo([u - 0.04, 0.14]).lineTo([u + 0.06, 0.14]),
      o: (u) => pen.circle([u + 0.05, 0.075], 0.05, 0.072, 8),
    }
    const adv: Record<string, number> = { S: 0.18, r: 0.1, i: 0.05, t: 0.09 }
    let u = -13.45
    for (const ch of t) { glyph[ch](u); u += adv[ch] ?? 0.145 }
    strokes(cream, pen.paths, { width: 0.03, depth: 0.06, place: (a, v, w) => G(-11.6 + (a - u) * 1.4, 4.14 + v * 1.4, 0.12 + w) })
    for (const [x, y, z] of [[-18.05, -8.95, 3.9], [-10.65, -8.95, 3.9], [-6.15, -15.1, 3.85], [15.6, -15.1, 3.85], [-28.55, -5, 3.6]]) {
      const L = S(y - q)
      bar(tile, L, x - 0.035, x + 0.035, z, z + 0.07, 0.5)
      const n = 8, ring = (r: number, h: number): V3[] => Array.from({ length: n }, (_, i) => [x + r * Math.cos(2 * Math.PI * i / n), y - q - 0.45 + r * Math.sin(2 * Math.PI * i / n), h])
      tile.loft([ring(0.24, z - 0.42), ring(0.1, z - 0.15), ring(0.05, z + 0.03)])
      tile.cap(ring(0.24, z - 0.42), false)
    }
  }

  const layers = [
    { part: cream, material: finish('station-cream', 0xeee5d5) },
    { part: greige, material: finish('station-plaster', 0xcbc3b5) },
    { part: red, material: finish('station-red', 0xc4705c) },
    { part: tile, material: finish('roof-tile-black', 0x4f535b) },
    { part: flat, material: finish('roof-felt', 0x8b9195) },
    { part: win, material: PALETTE.window },
  ]
  if (detail && !process.env.FAST) closeBacks(layers, 1500)
  // lift everything so that the lowest ground is z = 0
  for (const { part } of layers) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += OFF
  return writeGlb('Bahnhof Neubrandenburg', layers)
}

if (import.meta.main) for (const detail of [false, true]) {
  const glb = build(detail)
  const file = new URL(`../models/neubrandenburg-bahnhof${detail ? '.detail' : ''}.glb`, import.meta.url)
  writeFileSync(file, glb)
  console.log(file.pathname, `${(glb.length / 1024).toFixed(0)} KB`)
}
