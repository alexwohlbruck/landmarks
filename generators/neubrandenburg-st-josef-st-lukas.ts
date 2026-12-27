/**
 * St. Josef - St. Lukas, the Catholic parish church of Neubrandenburg, Germany
 * (Heidmuehlenstrasse 15): two saddle-shaped concrete shells, the larger over
 * the nave with its peak above the altar in the south, the lower over the
 * parish rooms in the north, on yellow clinker walls that stand like saw teeth
 * with tall ribbon windows between them.
 *
 *   bun generators/neubrandenburg-st-josef-st-lukas.ts
 *
 * Frame: x east, y north along the building's axis, z up, metres; bearing 0.6;
 * anchor 53.554276, 13.275375, the middle of the axis. z = 0 is the lowest map
 * terrain under the outline (east side); the yard at the door lies near 0.25.
 *
 * One building: OSM way 95781020. The bell tower (way 466740565) stands free
 * 8 m to the north-west and is a model of its own,
 * neubrandenburg-st-josef-st-lukas-glockenturm.ts, which imports the brick and
 * the helpers from here. Ways 304009736, 304009737 (sheds) and 864407347 (a
 * house to the north) stand 9 m and more away and are not part of it.
 *
 * Sources
 * - OpenStreetMap (ODbL): outline, position.
 * - (c) GeoBasis-DE/M-V, DOM1 1 m surface model, DGM bare earth and 20 cm
 *   orthophoto DOP (geodaten-mv.de WCS/WMS).
 * - Wikimedia Commons:
 *   "NB-Kath.-Kirche- St.-Josef - St.-Lukas-04-09-2009-034.jpg" and "-039.jpg",
 *     Botaurus, public domain, 2009 (west front, from the north-west and the
 *     south-west)
 *   "Kath-NB.jpg", Tnemtsoni, CC BY-SA 3.0, 2018 (from the Konzertkirche tower)
 *   "Bundesarchiv Bild 183-W1030-0322, Neubrandenburg, Katholische
 *     Pfarrgemeinde, Weihgottesdienst.jpg", Bundesarchiv, CC BY-SA 3.0 de, 1980
 *     (inside, toward the altar: ribbon windows on both sides, the window band
 *     under the roof's edge, the scattered glass blocks of the altar wall)
 * - de.wikipedia.org/wiki/St._Josef_-_St._Lukas: hyperbolic paraboloid shells
 *   by Ulrich Muether, design Dietrich Otto and Erhard Russow, 1977-1980, nave
 *   12 m high, roof renewed in 2021.
 *
 * Measured: plan of both roofs (DOP); the shells, as surfaces fitted to DOM1
 * (they agree within 5 cm rms); the west front's edges, piers, windows, beam
 * and doors, by solving the cameras of both 2009 photos against the roofs
 * (within about 0.2 m).
 * Estimated: colours (roof after the 2021 renewal, from the DOP), depth of
 * frames, the canopy's height (photos and DOM1), the roof's underside.
 * Inferred: the ribbon windows of the east side and of the two slanting walls
 * beside the altar, from the 1980 interior; their number on the slanting walls
 * (four) and the direction of the teeth there are read from that one picture.
 * Not shown by any photo, so plain: the north and east walls of the parish
 * rooms and the first bay of the nave's east wall. The low pale strips and the
 * walled pit along the east side on the DOP (outside stairs?) are left out.
 */
import { writeFileSync } from 'node:fs'
import { closeBacks } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

export type P2 = [number, number]
export type Layers = { part: Part; material: MaterialSpec }[]
type Top = number | ((x: number, y: number) => number)

/** Shared with the bell tower. */
export const YELLOW_BRICK = finish('yellow-brick', 0xd9ab70)
export const CONCRETE = finish('concrete', 0xd6d1c3)
export const FRAME = finish('frame-brown', 0x5c4a45)
export const FLASHING = finish('copper-flashing', 0x66756f)

const area = (p: P2[]) => p.reduce((a, s, i) => { const t = p[(i + 1) % p.length]; return a + s[0] * t[1] - t[0] * s[1] }, 0)
/** Triangles of a simple polygon, counter-clockwise. */
function ears(p: P2[]): [P2, P2, P2][] {
  const q = [...p], out: [P2, P2, P2][] = []
  const x = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (q.length > 3) {
    const i = q.findIndex((b, k) => {
      const a = q[(k + q.length - 1) % q.length], c = q[(k + 1) % q.length]
      return x(a, b, c) > 1e-9 && !q.some((o) => o !== a && o !== b && o !== c && x(a, b, o) >= 0 && x(b, c, o) >= 0 && x(c, a, o) >= 0)
    })
    if (i < 0) { q.splice(q.findIndex((b, k) => Math.abs(x(q[(k + q.length - 1) % q.length], b, q[(k + 1) % q.length])) < 1e-6), 1); continue }
    out.push([q[(i + q.length - 1) % q.length], q[i], q[(i + 1) % q.length]]); q.splice(i, 1)
  }
  out.push([q[0], q[1], q[2]])
  return out
}
/** An upright prism over a plan polygon; the top may slope. */
export function prism(part: Part, plan: P2[], z0: Top, z1: Top, { top = true, bottom = false } = {}) {
  const p = area(plan) > 0 ? plan : [...plan].reverse()
  const h = (t: Top, q: P2) => (typeof t === 'number' ? t : t(q[0], q[1]))
  const lo = (q: P2): V3 => [q[0], q[1], h(z0, q)], hi = (q: P2): V3 => [q[0], q[1], h(z1, q)]
  p.forEach((a, i) => { const b = p[(i + 1) % p.length]; part.quad(lo(a), lo(b), hi(b), hi(a)) })
  if (top || bottom) for (const [a, b, c] of ears(p)) {
    if (top) part.tri(hi(a), hi(b), hi(c))
    if (bottom) part.tri(lo(a), lo(c), lo(b))
  }
}
/** Append a copy of a part, mirrored in x = 0. */
function mirrored(to: Part, from: Part) {
  for (let i = 0; i < from.pos.length; i += 9) for (const k of [0, 6, 3]) {
    to.pos.push(-from.pos[i + k], from.pos[i + k + 1], from.pos[i + k + 2])
    to.nrm.push(-from.nrm[i + k], from.nrm[i + k + 1], from.nrm[i + k + 2])
    to.uv.push(0, 0)
  }
}
/** Plan coordinates along an edge p to q: s from p, `off` inward (left of the way). */
const edge = (p: P2, q: P2) => {
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d: P2 = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]
  return { l, at: (s: number, off: number): P2 => [p[0] + d[0] * s - d[1] * off, p[1] + d[1] * s + d[0] * off] }
}
type Edge = ReturnType<typeof edge>
/** A bar on a wall: between s0 and s1, off0 (outer) and off1 (inner). */
const bar = (p: Part, e: Edge, s0: number, s1: number, o0: number, o1: number, z0: Top, z1: Top) =>
  prism(p, [e.at(s0, o0), e.at(s1, o0), e.at(s1, o1), e.at(s0, o1)], z0, z1, { bottom: true })

// ------------------------------------------------------------------ shells
const poly = (k: number[]) => (x: number, y: number) =>
  k[0] + k[1] * y + k[2] * y * y + k[3] * y ** 3 + k[4] * x * x + k[5] * x * x * y + k[6] * x * x * y * y + k[7] * x ** 4
const between = (rows: P2[], y: number) => { // [y, half width], y falling
  const i = Math.max(1, rows.findIndex((r) => r[0] <= y)), a = rows[i - 1], b = rows[i]
  return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (a[0] - y) / (a[0] - b[0])))
}
/** A shell: its half widths, and its height with the edges eased down to what the photos show. */
const shell = (rows: P2[], k: number[], ease: (y: number) => number) => {
  const f = poly(k), z = (x: number, y: number) => {
    const t = Math.abs(x) / Math.max(0.5, between(rows, y)), b = Math.max(0, Math.min(1, (t - 0.55) / 0.45))
    return f(x, y) - ease(y) * b * b
  }
  return { rows, z }
}
type Shell = ReturnType<typeof shell>
const NAVE = shell([[7.6, 8.16], [-13.75, 11.5], [-20.55, 6.75], [-22.06, 0]],
  [9.9295, 0.065507, -0.00063945, -0.00041176, -0.0080063, 0.002393, 1.1435e-5, -2.3232e-5],
  (y) => (y < -13.75 ? 0.05 * Math.max(0, 1 + (y + 13.75) / 6.8) : 0.05 + 0.38 * Math.sin((Math.PI * (7.6 - y)) / 21.35)))
const ROOMS = shell([[22.06, 0], [21.2, 8.25], [16.6, 11.75], [4.8, 8.7]],
  [9.1089, -0.048032, -0.0036393, 0.00042022, 0.024217, -0.0042835, 6.9699e-5, 5.8164e-5],
  (y) => 0.46 * Math.min(1, Math.max(0, (22 - y) / 5)))
const THICK = 0.62

function roof(sh: Shell, detail: boolean, skin: Part, flash: Part, fascia: Part) {
  const step = detail ? 1.3 : 2.4, n = detail ? 16 : 10, ys: number[] = []
  sh.rows.slice(1).forEach(([y1], i) => {
    const y0 = sh.rows[i][0], m = Math.max(1, Math.round((y0 - y1) / step))
    for (let k = 0; k < m; k++) ys.push(y0 + ((y1 - y0) * k) / m)
  })
  ys.push(sh.rows[sh.rows.length - 1][0])
  const pt = (y: number, j: number, d: number): V3 => { const w = between(sh.rows, y), x = w * (-1 + (2 * j) / n); return [x, y, sh.z(x, y) - d] }
  const nrm = ([x, y]: V3): V3 => {
    const e = 0.05, a = (sh.z(x + e, y) - sh.z(x - e, y)) / (2 * e), b = (sh.z(x, y + e) - sh.z(x, y - e)) / (2 * e), l = Math.hypot(a, b, 1)
    return [-a / l, -b / l, 1 / l]
  }
  const face = (p: Part, up: boolean, d: number) => {
    const t = (a: V3, b: V3, c: V3) => {
      if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < 1e-7) return
      const m = [a, b, c].map(nrm).map((v): V3 => (up ? v : [-v[0], -v[1], -v[2]]))
      p.tri(a, b, c, undefined, undefined, undefined, m)
    }
    for (let i = 0; i < ys.length - 1; i++) for (let j = 0; j < n; j++) {
      const a = pt(ys[i], j, d), b = pt(ys[i + 1], j, d), c = pt(ys[i + 1], j + 1, d), e = pt(ys[i], j + 1, d)
      if (j < n / 2) { t(a, b, c); t(a, c, e) } else { t(a, b, e); t(b, c, e) }
    }
  }
  face(skin, true, 0)
  face(fascia, false, THICK)
  // the edge all round: copper upstand, concrete fascia under it
  const rim: V3[] = [], last = ys.length - 1
  ys.forEach((y) => rim.push(pt(y, 0, 0)))
  if (between(sh.rows, ys[last]) > 0) for (let j = 1; j < n; j++) rim.push(pt(ys[last], j, 0))
  for (let i = last; i >= 0; i--) if (between(sh.rows, ys[i]) > 0) rim.push(pt(ys[i], n, 0))
  if (between(sh.rows, ys[0]) > 0) for (let j = n - 1; j > 0; j--) rim.push(pt(ys[0], j, 0))
  const N = rim.length, dir = (i: number): P2 => { const a = rim[(i + N) % N], b = rim[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const out = (i: number, o: number): P2 => {
    const a = dir(i - 1), b = dir(i), k = 1 + a[0] * b[0] + a[1] * b[1]
    return [rim[i % N][0] + ((a[0] + b[0]) * o) / k, rim[i % N][1] + ((a[1] + b[1]) * o) / k]
  }
  const prof = (i: number): V3[] => {
    const e = rim[i % N][2], I = out(i % N, -0.24), O = out(i % N, 0.07), R = out(i % N, 0), zi = sh.z(I[0], I[1])
    const t = Math.max(e + 0.15, zi + 0.07)
    return [[I[0], I[1], zi - 0.1], [I[0], I[1], t], [O[0], O[1], e + 0.15], [O[0], O[1], e - 0.17], [R[0], R[1], e - 0.17], [R[0], R[1], e - THICK]]
  }
  for (let i = 0; i < N; i++) {
    const a = prof(i), b = prof(i + 1)
    for (let k = 0; k < 5; k++) (k < 4 ? flash : fascia).quad(a[k + 1], b[k + 1], b[k], a[k])
  }
}

// ------------------------------------------------------------------- walls
/** Clerestory foot on the nave: a set distance under the nearest roof edge. */
const RIM: P2[] = [[-8.16, 7.6], [-11.5, -13.75], [-6.75, -20.55], [0, -22.06]]
const sill = (x: number, y: number) => {
  let best = Infinity, z = 0
  for (let i = 0; i < 3; i++) {
    const [p, q] = [RIM[i], RIM[i + 1]], d: P2 = [q[0] - p[0], q[1] - p[1]]
    const t = Math.min(1, Math.max(0, ((x - p[0]) * d[0] + (y - p[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)))
    const c: P2 = [p[0] + d[0] * t, p[1] + d[1] * t], r = Math.hypot(x - c[0], y - c[1])
    if (r < best) { best = r; z = NAVE.z(c[0], c[1]) - 1.2 }
  }
  return z
}
const inNave = (x: number, y: number) => NAVE.z(x, y) - 0.3
const inRooms = (x: number, y: number) => ROOMS.z(x, y) - 0.3

export function build(detail: boolean): Layers {
  const brick = new Part(), conc = new Part(), skin = new Part(), flash = new Part(), glass = new Part(), dark = new Part()
  roof(NAVE, detail, skin, flash, conc)
  roof(ROOMS, detail, skin, flash, conc)

  const W = edge(RIM[0], RIM[1]), D = edge(RIM[1], RIM[2]), A = edge(RIM[2], RIM[3])
  const OUT = 0.4, IN = 1.1, PANE = 1.2, BACK = 1.32, FLOOR = 1.05
  /** Where the lines `off` inside two edges meet. */
  const meet = (e: Edge, f: Edge, off: number): P2 => {
    const a = e.at(0, off), b = e.at(1, off), c = f.at(0, off), d = f.at(1, off)
    const u: P2 = [b[0] - a[0], b[1] - a[1]], v: P2 = [d[0] - c[0], d[1] - c[1]]
    const t = ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0])
    return [a[0] + u[0] * t, a[1] + u[1] * t]
  }
  const pane = (p: Part, a: P2, b: P2, z0: Top, z1: Top, n = 1) => {
    const h = (t: Top, q: P2) => (typeof t === 'number' ? t : t(q[0], q[1]))
    for (let i = 0; i < n; i++) {
      const c: P2 = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n], d: P2 = [a[0] + ((b[0] - a[0]) * (i + 1)) / n, a[1] + ((b[1] - a[1]) * (i + 1)) / n]
      p.quad([...c, h(z0, c)], [...d, h(z0, d)], [...d, h(z1, d)], [...c, h(z1, c)])
    }
  }

  /** One long side of the nave with half the altar wall, drawn as the west one. */
  const side = (west: boolean) => {
    const b = new Part(), c = new Part(), g = new Part(), k = new Part()
    /** Teeth on an edge: a brick pier from each corner back to the ribbon window before the next. */
    const teeth = (e: Edge, corners: number[], lead: number, share: number, doorAt = -1) => {
      for (let i = 0; i < corners.length - 1; i++) {
        const s = corners[i], t = corners[i + 1], r = i === 0 && lead ? lead : s + (t - s) * share
        prism(b, [e.at(s, OUT), e.at(r, IN), e.at(r, BACK), e.at(s, BACK)], 0, sill(...e.at(s, OUT))) // level tops
        if (detail) bar(k, e, (s + r) / 2 - 0.05, (s + r) / 2 + 0.05, PANE - 0.08, PANE + 0.1, sill(...e.at(s, OUT)) - 0.05, inNave)
        const door = i === doorAt, z0 = door ? FLOOR : 1.27
        bar(b, e, r, t, IN - 0.08, BACK, 0, z0 - 0.12)
        bar(c, e, r, t, IN - 0.14, BACK, z0 - 0.12, z0)
        pane(g, e.at(r, PANE), e.at(t, PANE), z0, (x, y) => sill(x, y) - 0.3) // runs up behind the band
        const [mx, my] = e.at((r + t) / 2, 0), top = sill(mx, my)
        if (door) {
          bar(k, e, r, t, PANE - 0.1, BACK, 3.1, 3.3)
          for (const [u, v] of [[r, r + 0.13], [t - 0.13, t]]) bar(k, e, u, v, PANE - 0.1, BACK, z0, 3.1)
          if (detail) bar(k, e, r + 0.13, t - 0.13, PANE - 0.1, BACK, z0, z0 + 0.3)
          for (let n = 0; n < 4; n++) bar(c, e, r - 0.05, t + 0.05, 0.55 - 0.32 * n, IN, 0, FLOOR - 0.16 * n - 0.02)
        } else for (let z = 2.52; z < top - 0.35; z += 1.25) bar(c, e, r - 0.07, t + 0.07, PANE - 0.12, BACK, z - 0.06, z + 0.06)
        if (detail && !door) for (const [u, v] of [[r, r + 0.07], [t - 0.07, t]]) bar(k, e, u, v, PANE - 0.04, BACK, 1.27, (x, y) => sill(x, y) - 0.02)
      }
    }
    teeth(W, [6.7, 8.74, 11.17, 13.6, 16.03, 18.5], 7.87, 0.59, west ? 4 : -1)
    teeth(D, [1.35, 3.05, 4.75, 6.45, 8.0], 0, 0.58)
    // plain wall round the low corner, chamfered
    prism(b, [W.at(18.5, OUT), W.at(20.5, OUT), D.at(1.0, OUT), D.at(1.35, OUT), D.at(1.35, BACK), meet(W, D, BACK), W.at(18.5, BACK)], 0, sill)
    // altar wall
    const K = meet(D, A, OUT), Ki = meet(D, A, BACK), y0 = (x: number, p: P2, o: number) => { const q = A.at(6.9, o); return p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0]) }
    prism(b, [D.at(8.0, OUT), K, [-3.4, y0(-3.4, K, OUT)], [0, y0(0, K, OUT)], [0, y0(0, Ki, BACK)], [-3.4, y0(-3.4, Ki, BACK)], Ki, D.at(8.0, BACK)], 0, sill)
    // window band under the roof's edge
    const band = (p: P2, q: P2, n: number, posts = false) => {
      pane(g, p, q, (x, y) => sill(x, y) - 1.1, inNave, detail ? n * 2 : n)
      if (!detail || !posts) return
      const e = edge(p, q), m = Math.round(e.l / 1.15)
      for (let i = 1; i < m; i++) bar(k, e, (e.l * i) / m - 0.05, (e.l * i) / m + 0.05, -0.08, 0.1, (x, y) => sill(x, y) - 0.05, inNave)
    }
    const M = meet(W, D, PANE), L = meet(D, A, PANE)
    band(W.at(6.7, PANE), M, 7); band(M, L, 4); band(L, [0, y0(0, L, PANE)], 3, true)
    // first pier, full height, and the wall north of it
    if (west) prism(b, [W.at(6.24, OUT), W.at(6.7, OUT), W.at(6.7, 2.3), W.at(6.24, 2.3)], 0, inNave)
    else prism(b, [W.at(1.75, OUT), W.at(4.2, OUT), W.at(6.7, OUT), W.at(6.7, BACK), W.at(4.2, BACK), W.at(1.75, BACK)], 0, inNave)
    return [b, c, g, k]
  }
  const all = [brick, conc, glass, dark]
  side(true).forEach((p, i) => { all[i].pos.push(...p.pos); all[i].nrm.push(...p.nrm); all[i].uv.push(...p.uv) })
  side(false).forEach((p, i) => mirrored(all[i], p))

  // scattered glass blocks of the altar wall: [px, py] on the 1980 picture, 34 px to the metre
  const big: P2[] = [[363, 50], [484, 51], [405, 88], [321, 101], [483, 84], [446, 118], [346, 150], [423, 157], [290, 168], [402, 183], [321, 202], [340, 215], [447, 230]]
  const small: P2[] = [[442, 28], [366, 21], [454, 57], [433, 69], [402, 64], [340, 69], [320, 73], [287, 66], [289, 111], [260, 125], [245, 103], [339, 122], [368, 128], [318, 167], [281, 144], [255, 155], [265, 181], [291, 193], [339, 180], [363, 230], [341, 238], [365, 253], [365, 270], [403, 268], [413, 245], [427, 244], [424, 208], [426, 181], [443, 170], [400, 145], [425, 130], [407, 122], [515, 95], [505, 122], [479, 128], [451, 148], [476, 156], [297, 133], [394, 207]]
  const block = ([px, py]: P2, h: number) => {
    const x = (388 - px) / 34, z = 1.1 + (350 - py) / 34, e = x < 0 ? A : edge([0, -22.06], [6.75, -20.55]), s = x < 0 ? (x + 6.75) / 6.75 * A.l : x / 6.75 * A.l
    const s1 = x < 0 ? Math.min(s, A.l - h - 0.05) : Math.max(s, h + 0.05)
    bar(glass, e, s1 - h, s1 + h, OUT - 0.07, OUT + 0.02, z - h, z + h)
  }
  big.forEach((p) => block(p, 0.27))
  if (detail) small.forEach((p) => block(p, 0.17))

  // -------------------------------------------------- entrance in the west
  const front = (s0: number, s1: number, z0: Top, z1: Top, p: Part, o = 2.0) => bar(p, W, s0, s1, o, 2.2, z0, z1)
  pane(glass, W.at(1.72, 2.1), W.at(6.24, 2.1), FLOOR, inNave, 3)
  front(1.72, 6.24, 3.42, 4.75, conc, 1.9) // behind the canopy
  front(1.72, 6.24, 6.42, 6.86, conc, 1.85)
  front(1.72, 6.24, 7.8, 7.92, dark)
  for (const s of [2.95, 3.85, 4.75, 5.5]) front(s - 0.06, s + 0.06, 6.86, s < 5.5 || detail ? 7.8 : 7.8, dark), front(s - 0.06, s + 0.06, 7.92, inNave, dark)
  for (const s of detail ? [3.15, 4.05, 4.95] : [3.6, 4.95]) front(s - 0.06, s + 0.06, 4.75, 6.42, dark)
  for (const s of [2.42, 3.25, 4.12, 4.95, 6.08]) front(s - 0.1, s + 0.1, FLOOR, 3.42, dark) // door leaves
  for (const [a, d] of [[2.52, 3.15], [3.35, 4.02], [4.22, 4.85], [5.05, 5.98]]) {
    front(a, d, FLOOR, FLOOR + 0.25, dark)
    if (detail) front(a, d, 2.95, 3.07, dark)
  }
  // glazed gable between the two shells
  const gl = W.at(1.72, 2.1), gr = W.at(1.75, OUT), gx0 = gl[0], gx1 = -gr[0], gy = gl[1]
  pane(glass, [gx1, gy], [gx0, gy], 7.2, inNave, detail ? 14 : 8)
  for (let i = 0, n = detail ? 12 : 6; i <= n; i++) { // mullions
    const x = gx0 + 0.06 + ((gx1 - gx0 - 0.12) * i) / n
    prism(dark, [[x - 0.06, gy - 0.05], [x + 0.06, gy - 0.05], [x + 0.06, gy + 0.09], [x - 0.06, gy + 0.09]], 7.2, inNave)
  }
  // canopy: a white trough whose sides lean out toward the bottom
  {
    const lo: P2[] = [[-10.83, 6.53], [-11.72, 3.24], [-11.12, 0.51], [-9.6, 0.3], [-8.4, 0.5], [-8.4, 1.45], [-6.85, 1.5], [-6.85, 5.3], [-8.6, 5.75], [-8.9, 6.53]]
    const hi: P2[] = [[-10.7, 6.4], [-11.42, 3.22], [-10.86, 0.8], [-9.5, 0.6], ...lo.slice(4)]
    const z0 = 3.5, z1 = 4.55
    lo.forEach((_, i) => { const j = (i + 1) % lo.length; skin.quad([...lo[i], z0], [...lo[j], z0], [...hi[j], z1], [...hi[i], z1]) })
    for (const [a, d, e] of ears(lo)) skin.tri([...a, z0], [...e, z0], [...d, z0])
    for (const [a, d, e] of ears(hi)) skin.tri([...a, z1], [...d, z1], [...e, z1])
    if (detail) for (const [x, y] of [[-10.3, 5.2], [-10.7, 3.4], [-10.2, 1.7], [-8.9, 3.4]]) prism(skin, [[x - 0.17, y - 0.17], [x + 0.17, y - 0.17], [x + 0.17, y + 0.17], [x - 0.17, y + 0.17]], z0 - 0.12, z0 + 0.02, { bottom: true })
  }
  // steps on three sides of the landing
  for (let n = 0; n < 5; n++) {
    const o = 0.34 * n
    prism(conc, [W.at(1.3 - o, -0.7 - o), W.at(6.1 + o, -0.7 - o), W.at(6.1 + o, 2.2), W.at(1.3 - o, 2.2)], 0, FLOOR - 0.16 * n)
  }
  // ----------------------------------------------- parish rooms in the north
  const RW = edge([-11.75, 16.6], [-8.7, 4.8]), NW = edge([-8.25, 21.2], [-11.75, 16.6]), NN = edge([0, 22.06], [-8.25, 21.2]), o = 0.35
  const end = RW.l - 0.88, S0 = 1.45
  type Hole = { a: number; b: number; z0: number; z1: number; n: number; vent?: boolean }
  const holes: Hole[] = [
    { a: RW.l - 5.15, b: RW.l - 3.3, z0: 4.62, z1: 6.05, n: 2 }, { a: RW.l - 5.05, b: RW.l - 3.27, z0: 1.9, z1: 3.27, n: 2 },
    { a: RW.l - 9.45, b: RW.l - 6.4, z0: 1.9, z1: 3.27, n: 3 },
    ...(detail ? [{ a: RW.l - 5.1, b: RW.l - 4.0, z0: 0.42, z1: 0.66, n: 1, vent: true }, { a: RW.l - 9.1, b: RW.l - 8.0, z0: 0.42, z1: 0.66, n: 1, vent: true }] : []),
  ]
  const s0 = RW.l - 9.75, s1 = RW.l - 2.0 // window band under the eaves
  const foot = (s: number) => { const [x, y] = RW.at(s, 0); return ROOMS.z(x, y) - 1.1 }
  const Q = (s: number, z: number, d: number): V3 => [...RW.at(s, o + d), z]
  const cuts = [...new Set([S0, end, s0, s1, 4.2, 9.6, ...holes.flatMap((h) => [h.a, h.b])])].sort((a, d) => a - d)
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = cuts[i], d = cuts[i + 1], m = (a + d) / 2, inBand = m > s0 && m < s1
    const T = (s: number) => { const [x, y] = RW.at(s, o); return inBand ? foot(s) : inRooms(x, y) }
    let z = 0
    for (const h of holes.filter((h) => h.a < m && h.b > m).sort((p, q) => p.z0 - q.z0)) { brick.quad(Q(a, z, 0), Q(d, z, 0), Q(d, h.z0, 0), Q(a, h.z0, 0)); z = h.z1 }
    brick.quad(Q(a, z, 0), Q(d, z, 0), Q(d, T(d), 0), Q(a, T(a), 0))
    if (inBand) { // sill and glass of the band
      const g = 0.18, U = (s: number) => { const [x, y] = RW.at(s, o + g); return inRooms(x, y) }
      conc.quad(Q(a, foot(a), 0), Q(d, foot(d), 0), Q(d, foot(d), g), Q(a, foot(a), g))
      glass.quad(Q(a, foot(a), g), Q(d, foot(d), g), Q(d, U(d), g), Q(a, U(a), g))
    }
  }
  for (const s of [s0, s1]) { // ends of the band
    const g = 0.18, t = [Q(s, foot(s), 0), Q(s, foot(s), g), Q(s, foot(s) + 1, g), Q(s, foot(s) + 1, 0)]
    if (s === s0) brick.quad(t[0], t[1], t[2], t[3]); else brick.quad(t[1], t[0], t[3], t[2])
  }
  for (let i = 1; i < 5; i++) { // brown posts dividing the band in five
    const s = s0 + ((s1 - s0) * i) / 5
    prism(dark, [RW.at(s - 0.11, o + 0.06), RW.at(s + 0.11, o + 0.06), RW.at(s + 0.11, o + 0.2), RW.at(s - 0.11, o + 0.2)], foot(s), (x, y) => inRooms(x, y))
  }
  for (const h of holes) {
    const g = 0.16, c = [Q(h.a, h.z0, 0), Q(h.b, h.z0, 0), Q(h.b, h.z1, 0), Q(h.a, h.z1, 0)], e = [Q(h.a, h.z0, g), Q(h.b, h.z0, g), Q(h.b, h.z1, g), Q(h.a, h.z1, g)]
    for (let i = h.vent ? 0 : 1; i < 4; i++) { const j = (i + 1) % 4; brick.quad(c[i], c[j], e[j], e[i]) }
    ;(h.vent ? dark : glass).quad(e[0], e[1], e[2], e[3])
    if (h.vent) continue
    bar(conc, RW, h.a - 0.05, h.b + 0.05, o - 0.1, o + g + 0.02, h.z0 - 0.1, h.z0)
    const w = detail ? 0.09 : 0.12, put = (a: number, d: number, z0: number, z1: number) => bar(dark, RW, a, d, o + 0.06, o + g + 0.02, z0, z1)
    put(h.a, h.a + w, h.z0, h.z1); put(h.b - w, h.b, h.z0, h.z1)
    for (let i = 1; i < h.n; i++) { const s = h.a + ((h.b - h.a) * i) / h.n; put(s - w * 0.7, s + w * 0.7, h.z0, h.z1) }
    for (let i = 0; i < h.n; i++) { // rails between the posts, so no two bars share a plane
      const l = (h.b - h.a) / h.n, a = h.a + l * i + (i ? w * 0.7 : w), d = h.a + l * (i + 1) - (i < h.n - 1 ? w * 0.7 : w)
      if (detail) put(a, d, h.z0, h.z0 + w)
      put(a, d, h.z1 - w, h.z1)
    }
  }
  if (detail) { // handrails on the walls either side of the steps
    const P = edge(W.at(6.7, 0.4), W.at(7.87, 1.1))
    const rail = (e: Edge, a: number, d: number, za: number, zd: number) => {
      const z = (x: number, y: number) => { const p = e.at(a, 0); return za + ((zd - za) * Math.hypot(x - p[0], y - p[1])) / (d - a) }
      bar(dark, e, a, d, -0.12, -0.07, z, (x, y) => z(x, y) + 0.06)
      for (const s of [a + 0.1, d - 0.15]) bar(dark, e, s, s + 0.05, -0.08, 0.05, (x, y) => z(x, y) + 0.01, (x, y) => z(x, y) + 0.05)
    }
    rail(P, 0.02, 1.2, 2.1, 1.45)
    rail(edge(RW.at(RW.l - 3.1, o), RW.at(RW.l - 1, o)), 0.2, 1.8, 1.35, 2.1)
  }
  // the other walls, plain; low corners chamfered
  const flip = (p: P2): P2 => [-p[0], p[1]], c1 = RW.at(S0, o), c2 = NW.at(NW.l - 1.2, o), c3 = meet(NN, NW, o), c4: P2 = [0, NN.at(0, o)[1]]
  const eastEnd = RW.at(RW.l - 0.2, o), inner = W.at(2.3, 2.3)
  const run = (pts: P2[], n: number) => { for (let i = 0; i < pts.length - 1; i++) pane(brick, pts[i], pts[i + 1], 0, inRooms, n) }
  run([flip(W.at(2.6, 0.9)), flip(eastEnd)], 1)
  run([flip(eastEnd), flip(c1)], 4)
  run([flip(c1), flip(c2), flip(c3)], 2)
  run([flip(c3), c4, c3], 3)
  run([c3, c2, c1], 2)
  run([RW.at(end, o), inner], 1) // north side of the porch

  const layers: Layers = [
    { part: brick, material: YELLOW_BRICK },
    { part: conc, material: CONCRETE },
    { part: skin, material: finish('shell-roof', 0xdadddd) },
    { part: flash, material: FLASHING },
    { part: glass, material: { ...PALETTE.window, color: 0x566774 } },
    { part: dark, material: FRAME },
  ]
  return layers
}

/** Write the low and the detail GLB of a build. */
export function save(id: string, name: string, make: (detail: boolean) => Layers) {
  for (const detail of [false, true]) {
    const layers = make(detail)
    if (detail && !process.env.FAST) closeBacks(layers, 1500)
    const glb = writeGlb(name, layers), file = new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url)
    writeFileSync(file, glb)
    console.log(file.pathname, layers.reduce((n, l) => n + l.part.triangles, 0), 'triangles', `${(glb.length / 1024).toFixed(0)} KB`)
  }
}

if (import.meta.main) save('neubrandenburg-st-josef-st-lukas', 'St. Josef - St. Lukas, Neubrandenburg', build)
