/**
 * Marine-Ehrenmal Laboe (Laboe Naval Memorial), Gustav August Munzer, tower 1927-29, consecrated 1936.
 *
 * Frame: +y is the memorial's axis towards the sea (compass bearing 325.1), x to the right of it, z up, metres.
 * The origin lies on the axis. z = 0 is the ground at the sea front; the courtyard behind is 0.65 m higher (DGM1).
 * The model is the tower with its base, the entrance steps and the two arcades of the courtyard ring that are
 * built against its sides. The hall of honour (Ehrenhalle, way/36996361) stands 60 m away across the courtyard
 * and is a building of its own; the memorial halls lie under the courtyard. Neither is drawn.
 *
 * Published: the tower stands 68.20 m above ground that lies about 14 m above the sea (de.wikipedia, "Baubeschreibung");
 *   the same article gives "72 m" and "parapet 85 m above the sea" for the whole. The section drawing carries 68.00 as
 *   the height from the ground to the top of the granite parapet; with foundations or railings one gets the larger
 *   figures. Granite top = 68.2 m here, the railing ends at 69.4 m.
 * Measured: section drawing (Max Giese Eisenbetonbau, 1929; Commons, "copyrighted free use") at 14.19 px/m: the curve of
 *   the rear, brick top 59.7 m, window rows and spacing, shaft 8.46 m wide. LoD2 (2024): base plan, prow, wing tips, the
 *   stub walls at y = 0. DOP20 orthophoto: arcade ring (radius 46.6 m about a point 42.3 m behind the origin), its piers
 *   (shadows, about 2.35 m apart) and length. Photos: the width of the rear at each height (from A3 and "Rückseite",
 *   both cameras solved from the tips), the ledge at 6.8 m, doors, bell, benches, steps, the change of brick at 27 m.
 * Estimated: arcade 3.6 m high, pier 0.5 x 0.9 m; the batter of the wing tips; railings.
 * Inferred: floodlighting, from the floodlight masts at the foot of the tower in the Delso and Altendorf photos.
 * Left out: the joints in the rear slope, the plaque, the movable fence on the steps, lamp posts, flagpoles.
 * Doubt: OSM's outline lies 0.9 m further to the right than LoD2 and the orthophoto, which agree; those are followed.
 *
 * Photos (Wikimedia Commons):
 *   Marineehrenmal Laboe April 2015 A1, A2, A3 - Marseille77, CC BY-SA 4.0
 *   2016 marine-ehrenmal laboe rückseite - Ziko van Dijk, CC BY-SA 4.0
 *   Marineehrenmal-Laboe-2019-msu-6691 - Matthias Süßen, CC BY-SA 4.0
 *   Monumento Naval Laboe, Kiel, Alemania, 2019-09-11, DD 07 - Diego Delso, CC BY-SA 4.0
 *   Marineehrenmal Laboe (2012) - James Steakley, CC BY-SA 3.0
 *   Marine-Ehrenmal in 24235 Laboe - Dr Altendorf, CC BY-SA 4.0
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (LoD2, DGM1, DOP20).
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { cross, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

/** The rear edge of the tower, [height, y], from the section drawing. */
const REAR: [number, number][] = [
  [59.7, 6.7], [52.5, 6.65], [47.4, 6.3], [42.4, 5.75], [39, 5.2], [35.6, 4.6], [32.2, 3.85], [28.8, 2.9], [25.4, 1.85], [22.1, 0.7], [18.7, -0.7],
  [15.3, -2.5], [11.9, -4.95], [10.4, -6.2], [8.5, -8.0], [7.45, -9.4], [6.8, -10.3], [6.4, -10.9], [6.2, -11.2], [5.75, -12], [5, -13.3], [4.3, -14.6], [4.05, -15.1],
]
/** Half the rear's width at a height, from the photos of the rear. */
const WIDE: [number, number][] = [[59.7, 4.23], [44, 4.3], [35, 4.4], [27, 4.55], [18.7, 4.68], [14.3, 4.85], [12, 5.05], [10.4, 5.3], [9.4, 5.55], [8.5, 5.85], [7.45, 6.24], [6.8, 6.45]]
/** Half the base's width at a y, from LoD2. */
const PLAN: [number, number][] = [[-15.1, 9.05], [-14.6, 8.78], [-13.3, 7.85], [-12, 7.18], [-10.9, 6.72], [-10.3, 6.55], [-8.2, 6.13], [-5.5, 5.95], [18.25, 5.95]]
function at(t: [number, number][], x: number) {
  const up = t[0][0] < t[t.length - 1][0], q = up ? t : [...t].reverse()
  if (x <= q[0][0]) return q[0][1]
  for (let i = 1; i < q.length; i++) if (x <= q[i][0]) return q[i - 1][1] + ((q[i][1] - q[i - 1][1]) * (x - q[i - 1][0])) / (q[i][0] - q[i - 1][0])
  return q[q.length - 1][1]
}
const TOP = 59.7, HEAD = 68.2, LEDGE = 6.8, FLARE = 10.4, H0 = 4.23, FRONT = 16.9, BASE = 18.25, FLAT = 6.7, NECK = 2.49, DECK = 1.95, DOOR = -11.2
const rearY = (z: number) => at(REAR, z)
const rearZ = (y: number) => at(REAR.map(([z, v]) => [v, z] as [number, number]), y)

/** A smooth grid of points whose outside lies towards `out`. */
function sheet(p: Part, g: V3[][], out: V3) {
  const R = g.length, C = g[0].length
  const n = g.map((row, i) => row.map((_, j) => {
    const a = sub(g[Math.min(R - 1, i + 1)][j], g[Math.max(0, i - 1)][j]), b = sub(row[Math.min(C - 1, j + 1)], row[Math.max(0, j - 1)])
    let m = cross(a, b); const l = Math.hypot(...m) || 1
    if (m[0] * out[0] + m[1] * out[1] + m[2] * out[2] < 0) m = [-m[0], -m[1], -m[2]]
    return [m[0] / l, m[1] / l, m[2] / l] as V3
  }))
  const t = (i: number, j: number, k: number, l: number, q: number, r: number) => {
    const c = cross(sub(g[k][l], g[i][j]), sub(g[q][r], g[i][j])); if (Math.hypot(...c) < 1e-6) return
    p.tri(g[i][j], g[k][l], g[q][r], undefined, undefined, undefined, [n[i][j], n[k][l], n[q][r]])
  }
  for (let i = 0; i + 1 < R; i++) for (let j = 0; j + 1 < C; j++) { t(i, j, i, j + 1, i + 1, j + 1); t(i, j, i + 1, j + 1, i + 1, j) }
}
/** A flat polygon (convex) facing `out`. */
function face(p: Part, q: V3[], out: V3) {
  const c = cross(sub(q[1], q[0]), sub(q[2], q[0])), w = c[0] * out[0] + c[1] * out[1] + c[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < w.length; i++) p.tri(w[0], w[i], w[i + 1])
}
/** An upright box over a plan quad (counter-clockwise from above). */
function block(p: Part, q: [number, number][], z0: number, z1: number, bottom = false, top = true) {
  const r = (z: number) => q.map(([x, y]) => [x, y, z] as V3)
  p.loft([r(z0), r(z1)]); if (top) p.cap(r(z1), true); if (bottom) p.cap(r(z0), false)
}
const rect = (x0: number, x1: number, y0: number, y1: number): [number, number][] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
type Hole = { u: number; z: number; w: number; h: number }
/**
 * A flat wall with recessed openings: `to(u, z, d)` maps along the wall, up, and d metres into it.
 * `rows` are the openings, each row at one height; the wall runs from u0 to u1 (u0 < u1) and from the first to the last of `zs`.
 */
function wall(p: Part, glass: (h: Hole) => Part, u0: number, u1: number, zs: number[], rows: Hole[][], depth: number, to: (u: number, z: number, d: number) => V3) {
  const o = sub(to(0, 0, -1), to(0, 0, 0)), U = sub(to(1, 0, 0), to(0, 0, 0)), q = (a: number, b: number, c: number, d: number) => { if (b - a > 1e-6 && d - c > 1e-6) face(p, [to(a, c, 0), to(b, c, 0), to(b, d, 0), to(a, d, 0)], o) }
  const cut = [...rows].sort((a, b) => a[0].z - b[0].z)
  let z = zs[0]
  const plain = (to2: number) => { for (const s of [...zs.filter((k) => k > z + 0.05 && k < to2 - 0.05), to2]) { q(u0, u1, z, s); z = s } }
  for (const r of cut) {
    const a = r[0].z - r[0].h / 2, b = r[0].z + r[0].h / 2
    plain(a); let u = u0
    for (const h of [...r].sort((s, t) => s.u - t.u)) {
      const l = h.u - h.w / 2, m = h.u + h.w / 2
      q(u, l, a, b); u = m
      face(p, [to(l, a, 0), to(l, b, 0), to(l, b, depth), to(l, a, depth)], U)
      face(p, [to(m, a, 0), to(m, b, 0), to(m, b, depth), to(m, a, depth)], [-U[0], -U[1], -U[2]])
      face(p, [to(l, a, 0), to(m, a, 0), to(m, a, depth), to(l, a, depth)], [0, 0, 1])
      face(p, [to(l, b, 0), to(m, b, 0), to(m, b, depth), to(l, b, depth)], [0, 0, -1])
      face(glass(h), [to(l, a, depth), to(m, a, depth), to(m, b, depth), to(l, b, depth)], o)
    }
    q(u, u1, a, b); z = b
  }
  plain(zs[zs.length - 1])
}
/** A band round a plan path, `out` proud of it, with its top, bottom, face and ends. The outside is to the right of the path. */
function band(p: Part, path: [number, number][], out: number, back: number, z0: number, z1: number, closed = false) {
  const n = path.length, off = (d: number) => path.map(([x, y], i) => {
    const a = closed ? path[(i + n - 1) % n] : path[Math.max(0, i - 1)], b = closed ? path[(i + 1) % n] : path[Math.min(n - 1, i + 1)]
    const t1 = [x - a[0], y - a[1]], t2 = [b[0] - x, b[1] - y], l1 = Math.hypot(...t1), l2 = Math.hypot(...t2)
    const n1 = l1 ? [t1[1] / l1, -t1[0] / l1] : [t2[1] / l2, -t2[0] / l2], n2 = l2 ? [t2[1] / l2, -t2[0] / l2] : n1
    const k = 1 + n1[0] * n2[0] + n1[1] * n2[1]
    return [x + (d * (n1[0] + n2[0])) / k, y + (d * (n1[1] + n2[1])) / k] as [number, number]
  })
  const o = off(out), b = off(-back)
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, N: V3 = [path[j][1] - path[i][1], path[i][0] - path[j][0], 0]
    const v = (q: [number, number][], k: number, z: number): V3 => [q[k][0], q[k][1], z]
    face(p, [v(o, i, z0), v(o, j, z0), v(o, j, z1), v(o, i, z1)], N)
    face(p, [v(b, i, z0), v(b, j, z0), v(b, j, z1), v(b, i, z1)], [-N[0], -N[1], 0])
    face(p, [v(o, i, z1), v(o, j, z1), v(b, j, z1), v(b, i, z1)], [0, 0, 1])
    face(p, [v(o, i, z0), v(o, j, z0), v(b, j, z0), v(b, i, z0)], [0, 0, -1])
    if (!closed && (i === 0 || i === n - 2)) {
      const k = i === 0 ? 0 : n - 1, s = i === 0 ? -1 : 1
      if (n === 2) { for (const [e, f] of [[0, -1], [1, 1]]) face(p, [v(o, e, z0), v(o, e, z1), v(b, e, z1), v(b, e, z0)], [f * (path[1][0] - path[0][0]), f * (path[1][1] - path[0][1]), 0]); break }
      face(p, [v(o, k, z0), v(o, k, z1), v(b, k, z1), v(b, k, z0)], [s * (path[j][0] - path[i][0]), s * (path[j][1] - path[i][1]), 0])
    }
  }
}

function build(fine: boolean) {
  const brick = new Part(), slope = new Part(), granite = new Part(), glass = new Part(), metal = new Part(), roof = new Part()
  const upper = fine ? [10.4, 11.9, 13.5, 15.3, 17, 18.7, 20.4, 22.1, 25.4, 27.3, 30.5, 34, 37, 40, 44, 48, 52.5, 56, 59.4] : [10.4, 11.9, 13.5, 15.3, 17, 18.7, 20.4, 23, 25.2, 27.3, 30.5, 34, 38, 42, 48, 59.4]
  const low = fine ? [6.8, 7.2, 7.7, 8.3, 9, 9.7, 10.4] : [6.8, 7.3, 8, 9, 10.4]
  const part = fine ? [0, 0.22, 0.42, 0.6, 0.75, 0.88, 1] : [0, 0.35, 0.65, 0.85, 1]
  const curl = (z: number) => (z >= FLARE ? 0 : ((FLARE - z) / (FLARE - LEDGE)) ** 2.2)
  /** Half the width of the tower above the ledge. */
  const half = (y: number, z: number) => {
    const s = Math.min(1, Math.max(0, (FLAT - y) / Math.max(0.3, FLAT - rearY(z)))), u = H0 + (at(WIDE, z) - H0) * s * s
    return u + curl(z) * Math.max(0, at(PLAN, y) - 0.1 - u)
  }
  const front = (z: number) => FRONT + curl(z) * (BASE - 0.1 - FRONT)
  const edge = (z: number, k: number) => FLAT + (rearY(z) - FLAT) * part[k]

  // ---- the brick tower above the ledge
  const W = fine ? 0.5 : 0.56, tall = 1.85, pitch = 4.51
  const rows = Array.from({ length: 10 }, (_, i) => { const z = 52.3 - i * pitch, n = i < 8 ? 3 : i === 8 ? 4 : 5; return Array.from({ length: n }, (_, k) => ({ u: 13.4 - k * 1.6, z, w: W, h: tall })) })
  const lows = [...Array.from({ length: 8 }, (_, k) => 13.2 - k * 1.72), -2.6, -4.0, -5.4 + 0.45].map((u) => ({ u, z: 4.35, w: W, h: 1.6 }))
  for (const s of [-1, 1]) {
    // the flat part of the side, with its ten rows of slits
    wall(brick, () => glass, FLAT, FRONT, [FLARE, 22, 40, 59.4], rows, 0.16, (u, z, d) => [s * (H0 - d), u, z])
    // the part that sweeps out to the rear edge, and the flare over the ledge
    sheet(brick, upper.map((z) => part.map((_, k) => [s * half(edge(z, k), z), edge(z, k), z] as V3)), [s, 0, 0])
    sheet(brick, low.map((z) => [front(z), ...part.map((_, k) => edge(z, k))].map((y) => [s * half(y, z), y, z] as V3)), [s, 0, 0])
    // the front beside the granite prow
    face(brick, [[s * NECK, FRONT, FLARE], [s * H0, FRONT, FLARE], [s * H0, FRONT, 59.4], [s * NECK, FRONT, 59.4]], [0, 1, 0])
    sheet(brick, low.map((z) => [[s * NECK, front(z), z], [s * half(front(z), z), front(z), z]] as V3[]), [0, 1, 0])
    // the ledge
    const path: [number, number][] = [[NECK - 0.05, BASE], [5.95, BASE], [5.95, -5.5], [at(PLAN, -8.2), -8.2], [at(PLAN, -10.2), -10.2], [at(PLAN, -10.2) - 0.15, -10.21]]
    const p2 = path.map(([x, y]) => [s * x, y] as [number, number]); if (s > 0) p2.reverse()
    band(brick, p2, 0.1, 0.5, LEDGE - 0.3, LEDGE)

    // ---- the base
    wall(brick, () => glass, -5.5, BASE, [0, LEDGE - 0.2], [lows], 0.16, (u, z, d) => [s * (5.95 - d), u, z])
    face(brick, [[s * NECK, BASE, 0], [s * 5.95, BASE, 0], [s * 5.95, BASE, LEDGE - 0.2], [s * NECK, BASE, LEDGE - 0.2]], [0, 1, 0])
    // the wing that runs out to the rear: outside, end, inside and top, battered towards its tip
    const lean = (y: number) => 0.55 * Math.min(1, Math.max(0, (-10.8 - y) / 3.8)), oy = [-5.5, -8.2, -10.3, -10.9, DOOR, -12, -13.3, -14.6]
    const top = (y: number) => Math.min(LEDGE, rearZ(y))
    for (let i = 0; i + 1 < oy.length; i++) {
      const [a, b] = [oy[i], oy[i + 1]], P = (y: number, z: number): V3 => { const k = 1 - z / top(y); return [s * (at(PLAN, y) + lean(y) * k), y - lean(y) * k * 0.6, z] }
      sheet(brick, [[P(a, 0), P(b, 0)], [P(a, top(a)), P(b, top(b))]], [s, 0, 0])
    }
    const tipOut: V3 = [s * 8.78, -14.6, rearZ(-14.6)], tipIn: V3 = [s * 7.75, -15.1, rearZ(-15.1)]
    face(brick, [[s * 9.33, -14.93, 0], tipOut, tipIn, [s * 7.95, -15.7, 0]], [s * 0.45, -0.9, 0])
    face(brick, [[s * 7.95, -15.7, 0], tipIn, [s * 5.65, DOOR, rearZ(DOOR)], [s * 5.65, DOOR, 0]], [-s, 0, 0])
    const ys = [-10.3, -10.9, DOOR], tip = [DOOR, -12, -13.3, -14.6]
    const outer = (y: number) => at(PLAN, y)
    const inner = (y: number) => 5.65 + ((DOOR - y) / 3.9) * 2.1
    sheet(slope, tip.map((y) => [[s * inner(y), y, rearZ(y)], [s * outer(y), y, rearZ(y)]] as V3[]), [0, -1, 1])
    face(slope, [[s * inner(-14.6), -14.6, rearZ(-14.6)], tipOut, tipIn], [0, -1, 1])
    if (s < 0) sheet(slope, ys.map((y) => [-outer(y), -5.65, 0, 5.65, outer(y)].map((x) => [x, y, rearZ(y)] as V3)), [0, -1, 1])
  }
  // the rear: red brick above, the paler clinker below 27.3 m
  const across = fine ? [-1, -0.5, 0, 0.5, 1] : [-1, 1], back = (zs: number[]) => zs.map((z) => across.map((k) => [k * half(rearY(z), z), rearY(z), z] as V3))
  sheet(brick, back(upper.filter((z) => z >= 27.3)), [0, -1, 0.2])
  sheet(slope, back([...low.slice(0, -1), ...upper.filter((z) => z <= 27.3)]), [0, -1, 0.5])

  // ---- the lower terrace and its parapet
  const ring = (x: number, y0: number, y1: number): [number, number][] => [[-x, y0], [x, y0], [x, y1], [-x, y1]]
  const terrace: [number, number][] = [[-NECK, FRONT], [-H0, FRONT], [-H0, 6.7], [H0, 6.7], [H0, FRONT], [NECK, FRONT]]
  band(roof, terrace, 0.14, 0.46, 59.35, 59.7)
  roof.cap(ring(H0 - 0.1, 6.8, FRONT - 0.1).map(([x, y]) => [x, y, 58.9] as V3), true)
  for (const s of [-1, 1]) {
    face(brick, [[s * 3.85, 7.05, 58.9], [s * 3.85, FRONT - 0.35, 58.9], [s * 3.85, FRONT - 0.35, 59.4], [s * 3.85, 7.05, 59.4]], [-s, 0, 0])
    face(brick, [[s * NECK, FRONT - 0.38, 58.9], [s * 3.85, FRONT - 0.38, 58.9], [s * 3.85, FRONT - 0.38, 59.4], [s * NECK, FRONT - 0.38, 59.4]], [0, -1, 0])
  }
  face(brick, [[-3.85, 7.08, 58.9], [3.85, 7.08, 58.9], [3.85, 7.08, 59.4], [-3.85, 7.08, 59.4]], [0, 1, 0])

  // ---- the granite prow, from the ground to the look-out
  const plan: [number, number][] = [[-NECK, 9.9], [NECK, 9.9], [NECK, 18.8], [0, 20.85], [-NECK, 18.8]]
  for (const zs of [[0, 12, 30, 59.7, HEAD - 0.3]]) for (let i = 0; i + 1 < zs.length; i++) {
    const [a, b] = [zs[i], zs[i + 1]], free = i === 3
    for (let k = 0; k < 5; k++) {
      let [p, q] = [plan[k], plan[(k + 1) % 5]]
      if (k === 0 && !free) continue
      if (!free) { p = [p[0], Math.max(p[1], 16.7)]; q = [q[0], Math.max(q[1], 16.7)] }
      const z = free ? 58.85 : a
      face(granite, [[p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], b], [p[0], p[1], b]], [q[1] - p[1], p[0] - q[0], 0])
    }
  }
  band(roof, plan, 0.12, 0.47, HEAD - 0.32, HEAD, true)
  const inner5: [number, number][] = [[-2.1, 10.3], [2.1, 10.3], [2.1, 18.6], [0, 20.33], [-2.1, 18.6]]
  roof.cap(inner5.map(([x, y]) => [x * 1.05, y, 67.2] as V3), true)
  granite.loft([inner5.map(([x, y]) => [x, y, 67.2] as V3).reverse(), inner5.map(([x, y]) => [x, y, HEAD - 0.3] as V3).reverse()])

  // ---- the entrance side
  const doors = [-3.9, 3.9].map((u) => ({ u, z: DECK + 1.08, w: 1.0, h: 2.16 }))
  const pale = new Part()
  wall(brick, (h) => (h.u < 0 ? glass : pale), -5.7, 5.7, [0, 6.15], [doors], 0.45, (u, z, d) => [u, DOOR + d, z])
  metal.pos.push(...pale.pos); metal.nrm.push(...pale.nrm); metal.uv.push(...pale.uv)
  for (const { u } of doors) {
    // granite quoins and lintel
    for (const s of [-1, 1]) block(granite, rect(u + (s < 0 ? -0.8 : 0.43), u + (s < 0 ? -0.43 : 0.8), DOOR - 0.12, DOOR + 0.1), DECK - 0.1, DECK + 2.1, false, false)
    block(granite, rect(u - 0.8, u + 0.8, DOOR - 0.12, DOOR + 0.1), DECK + 2.09, DECK + 2.5, true)
  }
  block(metal, rect(-5.66, 5.66, DOOR - 0.22, DOOR + 0.3), 5.86, 6.21, true)
  // benches and the ship's bell between the doors
  if (fine) {
    for (const u of [-1.5, 1.5]) {
      block(granite, rect(u - 0.55, u + 0.55, DOOR - 0.5, DOOR + 0.05), DECK + 0.4, DECK + 0.52, true)
      for (const s of [-0.38, 0.38]) block(granite, rect(u + s - 0.1, u + s + 0.1, DOOR - 0.42, DOOR + 0.05), DECK - 0.05, DECK + 0.42, false, false)
    }
    const c = (r: number, z: number) => Array.from({ length: 12 }, (_, i) => [r * Math.cos((i * Math.PI) / 6), DOOR - 0.42 + r * Math.sin((i * Math.PI) / 6), z] as V3)
    slope.loft([c(0.3, 3.25), c(0.26, 3.32), c(0.19, 3.5), c(0.17, 3.72), c(0.07, 3.82)]); slope.cap(c(0.3, 3.25), false); slope.cap(c(0.07, 3.82), true)
    block(metal, rect(-0.04, 0.04, DOOR - 0.47, DOOR + 0.05), 3.8, 3.9, true)
  }
  // three curved steps up to the entrance
  const N = fine ? 14 : 8
  for (let k = 0; k < 3; k++) {
    const x = 7.9 + (2 - k) * 0.42, y0 = -15.35 - (2 - k) * 0.12, sag = 1.35 + (2 - k) * 0.22, z = DECK - (2 - k) * 0.22
    const arc = Array.from({ length: N + 1 }, (_, i) => { const t = -1 + (2 * i) / N; return [t * x, y0 - sag * (1 - t * t)] as [number, number] })
    for (let i = 0; i < N; i++) {
      const [a, b] = [arc[i], arc[i + 1]]
      face(brick, [[a[0], a[1], z - 0.25], [b[0], b[1], z - 0.25], [b[0], b[1], z], [a[0], a[1], z]].map((v, q) => (k === 0 && q < 2 ? [v[0], v[1], 0] : v)) as V3[], [(a[0] + b[0]) / 8, -1, 0])
      const i0 = (q: [number, number]): V3 => [q[0] * (k === 2 ? 0.72 : 0.9), k === 2 ? DOOR : q[1] + 0.95, z]
      face(slope, [[a[0], a[1], z], [b[0], b[1], z], i0(b), i0(a)], [0, 0, 1])
    }
    if (k < 2) for (const s of [-1, 1]) { const e = arc[s < 0 ? 0 : N]; face(brick, [[e[0], e[1], 0], [e[0], e[1], z], [e[0] * 0.9, e[1] + 0.95, z], [e[0] * 0.9, e[1] + 0.95, 0]], [s, 0.4, 0]) }
  }

  // ---- the two arcades of the courtyard ring
  const RC = -42.3, RR = 46.6, tallA = 4.05, first = 9.4 / RR, step = 2.35 / RR, count = 15
  const on = (r: number, a: number): [number, number] => [r * Math.sin(a), RC + r * Math.cos(a)]
  for (const s of [-1, 1]) {
    const m = (q: [number, number][]) => { const r = q.map(([x, y]) => [s * x, y] as [number, number]); return s < 0 ? r.reverse() : r }
    block(brick, m(rect(5.8, 9.2, -0.35, 0.67)), 0, tallA - 0.42)
    block(brick, m(rect(8.2, 9.2, 0.6, 3.2)), 0, tallA - 0.42)
    // the beam and its dark coping
    const end = first + step * count, seg = count
    const ringAt = (r: number, a0: number, a1: number, n: number) => Array.from({ length: n + 1 }, (_, i) => on(r, a0 + ((a1 - a0) * i) / n))
    const a0 = Math.asin(8.2 / RR), mid = ringAt(RR, a0, end + 0.006, seg).map(([x, y]) => [s * x, y] as [number, number])
    band(brick, mid, 0.45, 0.45, tallA - 0.5, tallA - 0.1)
    band(roof, mid, 0.52, 0.52, tallA - 0.1, tallA)
    for (const q of [rect(5.8, 9.3, -0.45, 0.77), rect(8.1, 9.3, 0.7, 3.0)]) block(roof, m(q), tallA - 0.44, tallA - 0.34, true)
    for (let i = 1; i <= count; i++) {
      const a = first + step * i, w = 0.26 / RR
      block(brick, m([on(RR - 0.42, a - w), on(RR - 0.42, a + w), on(RR + 0.42, a + w), on(RR + 0.42, a - w)]), 0, tallA - 0.48, false, false)
    }
  }

  // ---- railings, spouts and the mast
  if (fine) {
    const rail = (path: [number, number][], z: number, h: number, closed: boolean) => {
      band(metal, path, 0.035, 0.035, z + h - 0.07, z + h, closed); band(metal, path, 0.03, 0.03, z + h * 0.5 - 0.03, z + h * 0.5 + 0.03, closed)
      for (let i = 0; i < path.length - (closed ? 0 : 1); i++) {
        const a = path[i], b = path[(i + 1) % path.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.7))
        for (let k = 0; k < n + (closed || i < path.length - 2 ? 0 : 1); k++) { const x = a[0] + ((b[0] - a[0]) * k) / n, y = a[1] + ((b[1] - a[1]) * k) / n; block(metal, rect(x - 0.04, x + 0.04, y - 0.04, y + 0.04), z - 0.05, z + h - 0.05, false, false) }
      }
    }
    rail([[-NECK - 0.15, FRONT - 0.15], [-H0 + 0.1, FRONT - 0.15], [-H0 + 0.1, 6.85], [H0 - 0.1, 6.85], [H0 - 0.1, FRONT - 0.15], [NECK + 0.15, FRONT - 0.15]], TOP, 1.05, false)
    rail([[-NECK + 0.15, 10.05], [NECK - 0.15, 10.05], [NECK - 0.15, 18.7], [0, 20.6], [-NECK + 0.15, 18.7]], HEAD, 1.2, true)
    for (const s of [-1, 1]) block(roof, rect(s < 0 ? -H0 - 0.3 : H0 - 0.25, s < 0 ? -H0 + 0.25 : H0 + 0.3, 6.35, 6.9), 58.75, 59.15, true)
    // white window sills
    for (const s of [-1, 1]) for (const [q, x] of [[rows.flat(), H0], [lows, 5.95]] as [Hole[], number][]) for (const h of q)
      block(granite, rect(Math.min(s * (x + 0.07), s * (x - 0.3)), Math.max(s * (x + 0.07), s * (x - 0.3)), h.u - h.w / 2 - 0.08, h.u + h.w / 2 + 0.08), h.z - h.h / 2 - 0.02, h.z - h.h / 2 + 0.12, true)
  }

  // floodlights stand at the foot of the tower: strongest low down, fading to the top
  const lit = (p: V3, n: V3) => (n[2] > 0.93 || p[2] < 1.2 ? 0 : Math.hypot(p[0], p[1]) > 23 ? 0 : 0.75 - 0.5 * Math.min(1, p[2] / HEAD))
  const mat = (m: { name: string; color: number; roughness?: number }, light = false): MaterialSpec => ({ ...m, ...(light ? { floodlight: lit } : {}) })
  return [
    { part: brick, material: mat(finish('laboe-clinker', 0x9b6558), true) },
    { part: slope, material: mat(finish('laboe-clinker-pale', 0xb58b78), true) },
    { part: granite, material: mat(finish('laboe-granite', 0x978a7f), true) },
    { part: glass, material: mat(PALETTE.window) },
    { part: metal, material: mat(finish('laboe-steel', 0xc3c8c6, 0.6)) },
    { part: roof, material: mat(finish('laboe-coping', 0x6d6460)) },
  ]
}

if (import.meta.main) for (const fine of [false, true]) {
  const parts = build(fine), id = 'kiel-marine-ehrenmal', cap = fine ? [40000, 1.5e6] : [6500, 250000]
  const tris = parts.reduce((s, p) => s + p.part.triangles, 0), bytes = writeGlb(id, parts).length
  const add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const out = writeGlb(id, parts); writeFileSync(`models/${id}${fine ? '.detail' : ''}.glb`, out)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', out.length, 'bytes')
}
