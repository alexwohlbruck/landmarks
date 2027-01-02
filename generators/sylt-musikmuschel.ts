/**
 * Musikmuschel, Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-musikmuschel.ts
 *
 * The band shell on the beach promenade: an arched shell under dark metal with
 * standing seams, a broad white front arch with a blue edge line, a white
 * inside with blue ribs that fan out from one point of its crown, a wooden
 * stage behind a low brick wall with a white flower trough, turned from the
 * sea to the seats.
 *
 * Map frame: x along the front (north-north-east), y away from the seats
 * towards the sea, z up, metres. Bearing 279.2, anchor 8.298251 54.908637.
 * The front stands at y = -3 (FRONT); below, depths are counted from it.
 * Heights below are above the promenade, which is y = LIFT: the map's coarse
 * terrain falls 1.1 m from the front to the sea wall behind the shell, though
 * the real promenade is level. y = 0 is that lowest point, so the front, where
 * people sit, stands right and the brick foot looks 1 m too high at the back.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de: 0.2 m surface model of 2024 (the
 * whole outside: crown line, half widths and the arch's curve, +-0.15 m), 1 m
 * bare earth (promenade 6.4 to 6.5 m, level under the shell), LoD2 front line
 * (direction, 18.8 m long). The OSM outline lies about 1.5 m too far east.
 * From photos: brick plinth, wall, trough and stage heights, the opening,
 * the ribs, the north door, speakers, poster cases, boxes and cupboard inside
 * (proportions against the measured arch, +-0.2 m).
 * Estimated: the inside, 0.3 m within the outside; number of standing seams.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Musikmuschel_Westerland_auf_Sylt_2012_PD_1.JPG (north flank) and _2.JPG (front), Bin im Garten, CC BY-SA 3.0
 * - Polizeimusikkorps_Niedersachsen_(Muskimuschel,_Westerland).jpg, Magnus Manske, CC BY-SA 3.0: north-east, inside lit
 * - Westerland_Musikmuschel.jpg, Magnus Manske, CC BY-SA 3.0: front
 * - Westerland_Musikmuschel-2.jpg, Wilhelmy, CC BY-SA 3.0: front at dusk, inside lit
 *
 * Doubts: no photo shows the sea side or the south flank; both follow the
 * surface model and stay plain (a second door in the south flank is possible).
 * The movable stage, seats and benches in front are not part of the shell.
 * The inside is lit for concerts: _FLOODLIGHT on it, a little on the arch.
 */
import { Part, sub, cross, type V3 } from './mesh'
import { finish } from './palette'
import { box, poly, relief, rect, flat, write, type Layer, type UZ } from './sylt-st-severin'

const LIFT = 1.2, FRONT = -3, P = 2
/** Smooth curve through points (monotone cubic). */
function curve(pts: UZ[]) {
  const d = pts.slice(1).map((q, i) => (q[1] - pts[i][1]) / (q[0] - pts[i][0]))
  const m = pts.map((_, i) => (i === 0 ? d[0] : i === d.length ? d[i - 1] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])))
  return (x: number) => {
    if (x <= pts[0][0]) return pts[0][1]
    let i = 0
    while (i < d.length - 1 && x > pts[i + 1][0]) i++
    const h = pts[i + 1][0] - pts[i][0], t = Math.min(1, (x - pts[i][0]) / h)
    return pts[i][1] * (1 + 2 * t) * (1 - t) ** 2 + m[i] * h * t * (1 - t) ** 2 + pts[i + 1][1] * t * t * (3 - 2 * t) + m[i + 1] * h * t * t * (t - 1)
  }
}
/** A shell: half width at the ground and crown height by depth; every section is the front's ellipse. */
type Shell = { w: (y: number) => number; c: (y: number) => number }
const OUT: Shell = {
  w: curve([[0, 8.85], [1, 8.25], [2, 7.45], [3, 6.65], [4, 5.75], [5, 4.85], [6, 3.85], [7, 2.85], [7.6, 2.15], [8, 1.45], [8.35, 0.4]]),
  c: curve([[0, 5.65], [1.5, 5.65], [2.5, 5.48], [3.5, 5.25], [4.5, 4.95], [5.5, 4.45], [6.5, 3.75], [7.5, 2.85], [8, 2.05], [8.35, 0.75]]),
}
const IN: Shell = {
  w: curve([[0, 6.95], [1.5, 6.95], [2.2, 6.8], [3, 6.25], [4, 5.4], [5, 4.5], [6, 3.5], [7, 2.45], [7.6, 1.6], [7.95, 0.3]]),
  c: curve([[0, 5.25], [1.5, 5.25], [2.5, 5.13], [3.5, 4.92], [4.5, 4.62], [5.5, 4.12], [6.5, 3.42], [7.3, 2.5], [7.7, 1.75], [7.95, 1]]),
}
/** The point of a shell at angle a (0 right, 90 crown, 180 left) and depth y. */
const at = (s: Shell, y: number, a: number): V3 => {
  const q = (a * Math.PI) / 180, c = Math.cos(q)
  return [Math.sign(c) * s.w(y) * Math.abs(c) ** (2 / P), y, s.c(y) * Math.max(0, Math.sin(q)) ** (2 / P)]
}
const angleOfHeight = (s: Shell, y: number, h: number) => (Math.asin(Math.min(1, Math.min(1, h / s.c(y)) ** (P / 2))) * 180) / Math.PI
const angleOfWidth = (s: Shell, y: number, u: number) => { const a = (Math.acos(Math.min(1, Math.abs(u) / s.w(y)) ** (P / 2)) * 180) / Math.PI; return u < 0 ? 180 - a : a }
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
/** Outward normal. */
const normal = (s: Shell, y: number, a: number): V3 => {
  if (y >= 8.34 || (s === IN && y >= 7.94)) return unit([Math.cos((a * Math.PI) / 180) * 0.5, 1, Math.sin((a * Math.PI) / 180) * 0.5])
  const e = 0.03, y0 = Math.max(0, y - e), y1 = Math.max(y0 + e, Math.min(y + e, 8.3)), b0 = Math.max(0.5, a - 1), b1 = Math.min(179.5, a + 1)
  return unit(cross(sub(at(s, y, b1), at(s, y, b0)), sub(at(s, y0, a), at(s, y1, a))))
}
const off = (p: V3, n: V3, d: number): V3 => [p[0] + n[0] * d, p[1] + n[1] * d, p[2] + n[2] * d]
const put = (p: V3): V3 => [p[0], p[1] + FRONT, p[2] + LIFT]
const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

function build(detail: boolean): Layer[] {
  const metal = new Part(), white = new Part(), blue = new Part(), brick = new Part(), wood = new Part(), dark = new Part()
  const NA = detail ? 40 : 24, PLINTH = 0.65, STAGE = 0.88
  const front = flat(0, FRONT, 1, 0), F = (u: number, z: number, d = 0) => front(u, z + LIFT, d)

  /** A smooth skin from height z0 up. dir 1 shows its outside, -1 its inside. */
  const skin = (part: Part, s: Shell, ys: number[], z0: number, dir: number) => {
    const row = (y: number) => { const a0 = angleOfHeight(s, y, z0); return range(a0, 180 - a0, NA).map((a) => ({ p: put(at(s, y, a)), n: normal(s, y, a).map((v) => v * dir) as V3 })) }
    const r = ys.map(row)
    for (let j = 0; j < r.length - 1; j++) for (let i = 0; i < NA; i++) {
      const [a, b, c, d] = [r[j][i], r[j][i + 1], r[j + 1][i + 1], r[j + 1][i]], o: number[] = [0, 0]
      part.tri(a.p, b.p, c.p, o, o, o, [a.n, b.n, c.n]); part.tri(a.p, c.p, d.p, o, o, o, [a.n, c.n, d.n])
    }
  }
  /** A raised strip along a path on a shell. */
  const strip = (part: Part, s: Shell, path: [number, number][], w: number, high: number, dir: number, sunk = 0.04) => {
    const c = path.map(([y, a]) => ({ p: at(s, y, a), n: normal(s, y, a).map((v) => v * dir) as V3 }))
    const rows = c.map((q, i) => {
      const t = unit(sub(c[Math.min(i + 1, c.length - 1)].p, c[Math.max(i - 1, 0)].p)), k = unit(cross(q.n, t))
      const e = (side: number, h: number) => put(off(off(q.p, k, (side * w) / 2), q.n, h))
      return [e(-1, -sunk), e(-1, high), e(1, high), e(1, -sunk)]
    })
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < 3; j++) {
      const [a, b, d, e] = [rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j]], n = c[i].n, k = sub(rows[i][2], rows[i][1])
      const out = j === 1 ? n : (k.map((v) => (j === 0 ? -v : v)) as V3)
      const g = cross(sub(b, a), sub(d, a)), f = g[0] * out[0] + g[1] * out[1] + g[2] * out[2] >= 0
      if (f) part.quad(a, b, d, e); else part.quad(a, e, d, b)
    }
    for (const [r, sgn] of [[rows[0], -1], [rows[rows.length - 1], 1]] as [V3[], number][]) {
      const i = sgn < 0 ? 0 : c.length - 1, t = sub(c[Math.min(i + 1, c.length - 1)].p, c[Math.max(i - 1, 0)].p)
      poly(part, r, t.map((v) => v * sgn) as V3)
    }
  }

  // ---- outside
  const ysOut = detail ? [-0.15, 0.4, 0.9, 1.4, 1.9, 2.4, 2.9, 3.4, 3.9, 4.4, 4.9, 5.4, 5.9, 6.4, 6.9, 7.3, 7.65, 7.9, 8.1, 8.25, 8.35] : [-0.15, 1, 2, 3, 4, 5, 6, 6.8, 7.5, 7.95, 8.2, 8.35]
  skin(metal, OUT, ysOut, PLINTH, 1)
  const seams = detail ? range(0.45, 7.95, 15) : range(1, 7.4, 6)
  for (const y of seams) { const a = angleOfHeight(OUT, y, PLINTH); strip(metal, OUT, range(a, 180 - a, detail ? 26 : 16).map((q) => [y, q]), detail ? 0.08 : 0.14, detail ? 0.06 : 0.07, 1) }
  // brick plinth under it, a little within, and the shell's lower edge
  const foot = (y: number, inset: number, z: number): V3 => { const p = at(OUT, y, angleOfHeight(OUT, y, PLINTH)); return put([Math.max(0, p[0] - inset), y > 8 ? y - inset : y, z]) }
  const ysFoot = ysOut.filter((y) => y >= 0.4); ysFoot.unshift(0)
  const mirror = (p: V3): V3 => [-p[0], p[1], p[2]]
  for (let i = 0; i < ysFoot.length - 1; i++) {
    const [a, b] = [ysFoot[i], ysFoot[i + 1]], t = [foot(a, 0.1, PLINTH + 0.02), foot(b, 0.1, PLINTH + 0.02), foot(b, 0.1, -LIFT), foot(a, 0.1, -LIFT)]
    const lip = [foot(a, 0, PLINTH), foot(b, 0, PLINTH), foot(b, 0.12, PLINTH), foot(a, 0.12, PLINTH)]
    poly(brick, t, [1, 0.6, 0]); poly(brick, t.map(mirror), [-1, 0.6, 0]); poly(metal, lip, [0, 0, -1]); poly(metal, lip.map(mirror), [0, 0, -1])
  }

  { // the blunt end towards the sea
    const e = [foot(8.35, 0.1, PLINTH + 0.02), foot(8.35, 0.1, -LIFT)], a0 = angleOfHeight(OUT, 8.35, PLINTH)
    poly(brick, [e[0], mirror(e[0]), mirror(e[1]), e[1]], [0, 1, 0])
    poly(metal, range(a0, 180 - a0, 8).map((a) => put(at(OUT, 8.35, a))), [0, 1, 0]); poly(metal, [foot(8.35, 0, PLINTH), mirror(foot(8.35, 0, PLINTH)), mirror(foot(8.35, 0.12, PLINTH)), foot(8.35, 0.12, PLINTH)], [0, 0, -1])
  }

  // ---- front arch: metal edge, blue line, white band, reveal
  const arch = (s: Shell, inset: number, z0: number) => {
    const k: Shell = { w: () => s.w(0) - inset, c: () => s.c(0) - inset }, a0 = angleOfHeight(k, 0, z0)
    return range(a0, 180 - a0, NA).map((a) => { const p = at(k, 0, a); return [p[0], p[2]] as UZ })
  }
  const band = (part: Part, a: UZ[], b: UZ[], d: number, inner: number | null) => {
    for (let i = 0; i < a.length - 1; i++) {
      poly(part, [F(...a[i], -d), F(...a[i + 1], -d), F(...b[i + 1], -d), F(...b[i], -d)], [0, -1, 0])
      if (inner !== null) { const m: V3 = [-(b[i][0] + b[i + 1][0]), 0, -(b[i][1] + b[i + 1][1])]; poly(part, [F(...b[i], -d), F(...b[i + 1], -d), F(...b[i + 1], inner), F(...b[i], inner)], m) }
    }
  }
  const Z = 1.0, e0 = arch(OUT, 0, PLINTH), e1 = arch(OUT, 0.17, PLINTH), b0 = arch(OUT, 0.15, Z), b1 = arch(OUT, 0.27, Z), w0 = arch(OUT, 0.2, Z), w1 = arch(IN, 0, Z)
  band(metal, e0, e1, 0.15, 0.02); band(blue, b0, b1, 0.08, 0.02); band(white, w0, w1, 0, 0.32)
  for (const s of [0, e0.length - 1]) poly(metal, [F(...e0[s], -0.15), F(...e1[s], -0.15), F(...e1[s], 0.1), F(...e0[s], 0.1)], [0, 0, -1])

  // ---- inside
  const ysIn = detail ? [0.3, 1, 1.6, 2.2, 2.8, 3.4, 4, 4.6, 5.2, 5.8, 6.4, 6.9, 7.3, 7.6, 7.8, 7.95] : [0.3, 1.6, 2.4, 3.2, 4, 4.8, 5.6, 6.4, 7, 7.5, 7.8, 7.95]
  skin(white, IN, ysIn, STAGE - 0.05, -1)
  const NODE = 5.2, rw = detail ? 0.09 : 0.15, rh = 0.06
  const across = (y: number) => { const a = angleOfHeight(IN, y, STAGE); strip(blue, IN, range(a, 180 - a, detail ? 26 : 16).map((q) => [y, q]), rw, rh, -1) }
  for (const y of detail ? [1.05, 2.05, 3.1, 4.15] : [1.05, 2.6, 4.1]) across(y)
  const fan = (u: number, y: number) => strip(blue, IN, range(0.06, 1, detail ? 14 : 9).map((t) => { const yy = NODE + (y - NODE) * t; return [yy, angleOfWidth(IN, yy, u * t)] }), rw, rh, -1)
  for (const y of detail ? [5.2, 6.15, 7.0, 7.65] : [5.3, 7]) for (const s of [-1, 1]) { const p = at(IN, y, angleOfHeight(IN, y, STAGE)); fan(s * (p[0] - 0.02), y === NODE ? NODE + 0.001 : y) }
  fan(0.001, 7.93)
  for (const h of [2.5, 4.05]) {
    let y1 = 0.3; while (IN.c(y1 + 0.02) > h + 0.03 && y1 < 7.9) y1 += 0.02
    const n = detail ? 14 : 9, side = range(0, 1, n).map((t) => 0.32 + (y1 - 0.32) * (1 - (1 - t) ** 2)).map((y) => [y, angleOfHeight(IN, y, h)] as [number, number])
    strip(blue, IN, [...side, ...side.slice(0, -1).reverse().map(([y, a]) => [y, 180 - a] as [number, number])], rw * 0.9, rh - 0.015, -1)
  }
  // stage floor, the cupboard at the back and the two boxes beside the opening
  const rim = ysIn.map((y) => at(IN, y, angleOfHeight(IN, y, STAGE)))
  wood.cap([...rim.map((p) => put([p[0] + 0.05, p[1], STAGE])), ...rim.reverse().map((p) => put([-p[0] - 0.05, p[1], STAGE]))], true)
  wood.quad(put([-8.4, 0, STAGE]), put([8.4, 0, STAGE]), put([8.4, 0.32, STAGE]), put([-8.4, 0.32, STAGE]))
  const B = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) => box(part, x0, x1, y0 + FRONT, y1 + FRONT, z0 + LIFT, z1 + LIFT, under)
  B(white, -1.9, 1.9, 6.35, 7.1, STAGE - 0.05, 2.05)
  const back = (u: number, z: number, d = 0) => F(u, z, 6.35 + d)
  if (detail) { for (const u of range(-1.86, 1.86, 4)) relief(blue, back, rect(u - 0.03, u + 0.03, STAGE, 2), 0.06); relief(blue, back, rect(-1.9, 1.9, 1.9, 1.98), 0.075) }
  for (const s of [-1, 1]) {
    const X = (y: number, h: number) => at(IN, y, angleOfHeight(IN, y, h))[0] + 0.08, K = (u: number, y: number, h: number) => put([s * u, y, h]), z0 = STAGE - 0.05
    poly(white, [K(5.95, 0.6, z0), K(5.95, 2.35, z0), K(5.95, 2.35, 2.25), K(5.95, 0.6, 2.25)], [-s, 0, 0])
    poly(white, [K(5.95, 0.6, 2.25), K(5.95, 2.35, 2.25), K(X(2.35, 2.25), 2.35, 2.25), K(X(0.6, 2.25), 0.6, 2.25)], [0, 0, 1])
    for (const [y, d] of [[0.6, -1], [2.35, 1]]) poly(white, [K(5.95, y, z0), K(X(y, z0), y, z0), K(X(y, 1.6), y, 1.6), K(X(y, 2.25), y, 2.25), K(5.95, y, 2.25)], [0, d, 0])
    const inner = flat(s * 5.95, FRONT, 0, -s), I = (u: number, z: number, d = 0) => inner(u, z + LIFT, d), m = (y0: number, y1: number): [number, number] => (s > 0 ? [-y1, -y0] : [y0, y1])
    relief(blue, I, rect(...m(0.68, 2.27), 2.1, 2.18), 0.075)
    if (detail) for (const y of [0.95, 1.85]) relief(blue, I, rect(...m(y - 0.04, y + 0.04), STAGE, 2.12), 0.06)
  }

  // ---- brick front wall with its white trough and red flowers
  const wall: UZ[] = [[-8.69, -LIFT], [8.69, -LIFT], [8.69, 0.86], [-8.69, 0.86]]
  poly(brick, wall.map((q) => F(...q, -0.1)), [0, -1, 0])
  for (const s of [-1, 1]) poly(brick, [F(s * 8.69, -LIFT, -0.1), F(s * 8.69, -LIFT, 0.02), F(s * 8.69, 0.86, 0.02), F(s * 8.69, 0.86, -0.1)], [s, 0, 0])
  B(white, -8.6, 8.6, -0.3, 0.05, 0.8, 1.08, true)
  const flowers = detail ? 26 : 1
  for (let i = 0; i < flowers; i++) {
    const w = 10.4 / flowers, u = -5.2 + w * i, h = 1.24 + 0.05 * ((i * 7) % 3), g = detail ? 0.03 : 0
    const lo: V3[] = [[u + g, -0.24, 1.05], [u + w - g, -0.24, 1.05], [u + w - g, 0.16, 1.05], [u + g, 0.16, 1.05]], hi: V3[] = [[u + 0.1, -0.16, h], [u + w - 0.1, -0.16, h], [u + w - 0.1, 0.08, h], [u + 0.1, 0.08, h]]
    brick.loft([lo.map(put), hi.map(put)]); brick.cap(hi.map(put), true)
  }

  // ---- speakers and poster cases on the arch
  for (const s of [-1, 1]) {
    const dia = (r: number): UZ[] => { const t = -s * 0.12; return [0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 2 + t; return [s * 6.3 + r * Math.cos(a), 3.0 + r * Math.sin(a)] }) }
    relief(blue, F, dia(0.52), 0.06); relief(dark, F, dia(0.4), 0.13)
    B(white, s * 7.12 - 0.17, s * 7.12 + 0.17, -0.3, 0.05, 1.98, 2.78, true)
    relief(dark, (u, z, d = 0) => F(u, z, d - 0.3), rect(s * 7.12 - 0.12, s * 7.12 + 0.12, 2.04, 2.72), 0.06)
    relief(white, F, rect(s * 7.5 - 0.36, s * 7.5 + 0.36, 1.12, 1.92), 0.08); relief(blue, F, rect(s * 7.5 - 0.27, s * 7.5 + 0.27, 1.21, 1.83), 0.15)
  }

  // ---- the door in the north flank, down to the promenade
  const y0 = 0.95, y1 = 1.85, top = 2.1, S = (y: number, h: number, d: number): V3 => {
    if (h < 0) { const q = S(y, 0, d); return [q[0], q[1], h + LIFT] }
    const a = angleOfHeight(OUT, y, h); return put(off(at(OUT, y, Math.max(a, 0.01)), normal(OUT, y, Math.max(a, 4)), d)) }
  const hs = [-LIFT, 0, 0.5, 1, 1.5, top], face: V3 = [1, 0.7, 0.3]
  const plate = (part: Part, a: number, b: number, z: number[], d: number) => {
    for (let i = 0; i < z.length - 1; i++) {
      poly(part, [S(a, z[i], d), S(b, z[i], d), S(b, z[i + 1], d), S(a, z[i + 1], d)], face)
      poly(part, [S(a, z[i], d), S(a, z[i + 1], d), S(a, z[i + 1], -0.14), S(a, z[i], -0.14)], [0.7, -1, 0]); poly(part, [S(b, z[i], d), S(b, z[i + 1], d), S(b, z[i + 1], -0.14), S(b, z[i], -0.14)], [-0.7, 1, 0])
    }
    const e = z.length - 1
    poly(part, [S(a, z[e], d), S(b, z[e], d), S(b, z[e], -0.1), S(a, z[e], -0.1)], [0, 0, 1])
  }
  plate(dark, y0, y1, hs, 0.12)
  plate(metal, y0 - 0.12, y0, hs, 0.21); plate(metal, y1, y1 + 0.12, hs, 0.21); plate(metal, y0 - 0.12, y1 + 0.12, [top, top + 0.14], 0.21)

  /** The stage is lit from its front and crown; the arch gets a little of it. */
  const lit = (p: V3, n: V3) => (p[1] > FRONT + 0.25 && p[2] > STAGE ? (n[2] > 0.5 ? 0.45 : 0.95 - 0.05 * Math.abs(p[0])) : p[1] < FRONT + 0.1 && p[2] > 1.2 && n[1] < -0.5 ? 0.25 : 0)
  return [
    { part: metal, material: finish('shell-metal', 0x575d65) },
    { part: white, material: { ...finish('white-paint', 0xf1f0ea), floodlight: lit } },
    { part: blue, material: { ...finish('blue-rib', 0x86a3b8), floodlight: lit } },
    { part: brick, material: finish('brick', 0x9c5c4e) },
    { part: wood, material: { ...finish('stage-wood', 0xa8937c), floodlight: lit } },
    { part: dark, material: finish('dark', 0x4a4f57) },
  ]
}

if (import.meta.main) for (const detail of [false, true])
  await write('sylt-musikmuschel', 'Musikmuschel Westerland', detail, build(detail), { landmark: 'Musikmuschel, Westerland (Sylt)' })
