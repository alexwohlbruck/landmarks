/**
 * Palau March, Palma (Mallorca): the town house of the banker Joan March beside the Almudaina, now the museum of
 * the Fundacio Bartolome March. A stone base with an arched café at the corner of Costa de la Seu and Carrer del
 * Conquistador carries a sculpture court; arcades and a round pavilion stand round the court under stone balustrades,
 * a low entrance wing closes it to Costa de la Seu, and the house itself rises on its east side in orange render with
 * white frames, a three-arched loggia and deep dark eaves.
 *
 * Frame: anchor 2.64742, 39.56866, bearing 338. -y is Costa de la Seu and the Almudaina, +y Carrer del Conquistador,
 * -x the corner with the café, +x the parliament (a separate building, way 134795788, not modelled).
 *
 * SOURCES
 * - Plan: OpenStreetMap relation 10348053 (outer way 750534620, court way 750534616), ODbL. The low corner in front
 *   of the arcades follows the museum outline (way 73039791) and the cadastre's building parts.
 * - Floors per part: Spanish cadastre, INSPIRE building parts. Roof edges and street levels: SITIBSA topographic map
 *   1:5000, CC BY 4.0. Roof shapes and light wells: PNOA aerial, CC BY 4.0 scne.es.
 * - Photos (Wikimedia Commons): Enric, 023, 025, 026, 027, 030, 035, 037 and 360 of his Palau March series, CC BY-SA 4.0;
 *   Martin Furtschegger, court front, CC BY 3.0; Zairon, Haus an der Kathedrale 1 and 2, CC0; Rene Boulay, Costa Seu,
 *   CC BY-SA 3.0; Z thomas, Palau Marche 2019-10-29 no. 4, 7, 8, 11 and 2019-10-30, CC BY-SA 4.0; Theklan, Can March,
 *   CC BY-SA 4.0.
 *
 * NUMBERS
 * - Measured: plan, light wells, eave lines (aerial), main roof 41.2 m and streets 6.7-11.6 and 17.6-20 m above sea level.
 * - North arcade: seven bays of 3.39 m from x = -9.6 to 14.2, from the camera of photo 023 solved on its six visible capitals
 *   (house fronts hide the eastern end).
 * - Read off photos with the plan as scale: court 19.4, balustrades 25.7, eaves 34.9 and 38.9, window rows, arch widths.
 * - Estimated: roof slopes, everything on the inner light wells, the garden front's three eastern bays (trees hide them),
 *   windows of the tall stone block on Carrer del Conquistador (one oblique photo).
 *
 * Left out: banners, painted ornament other than the garlands, all but two of the sculptures and the steel crescents,
 * palms, umbrellas, stone joints. No imagery other than the listed sources was used.
 */
import earcut from 'earcut'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { MARES, MARES_WARM, ROBE, arch, bar, block, course, face, figure, flat, gon, opening, pane, rect, write, type Face, type UZ } from './mallorca-llotja'

type P2 = [number, number]
const BASE = 7 // metres above sea level that y = 0 stands for: the corner of Carrer del Conquistador and Costa de la Seu
const COURT = 19.4 // the sculpture court, the arcades and the walk round them
const ROOF = 25.7 // flat roofs of arcades and entrance wing, behind balustrades

function build(detail: boolean) {
  const stone = new Part(), warm = new Part(), render = new Part(), tile = new Part(), glass = new Part(), wood = new Part()
  
  const V = (q: P2, z: number): V3 => [q[0], q[1], z]
  const len = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  const mix = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  /** A wall's frame over the line a to b, with the outside on its right; u runs from a. */
  const on = (a: P2, b: P2): Face => { const l = len(a, b); return face([(b[1] - a[1]) / l, -(b[0] - a[0]) / l], 0, a[0], a[1]) }
  const wall = (p: Part, a: P2, b: P2, z0: number, za: number, zb = za) => p.quad(V(a, z0), V(b, z0), V(b, zb), V(a, za))
  const walls = (p: Part, line: P2[], z0: number, z1: number) => { for (let i = 0; i + 1 < line.length; i++) wall(p, line[i], line[i + 1], z0, z1) }
  /** A flat or sloping floor over any plan. */
  const floor = (p: Part, ring: P2[], z: number | ((x: number, y: number) => number), up = true) => {
    const t = earcut(ring.flat()), at = (i: number): V3 => V(ring[i], typeof z === 'number' ? z : z(...ring[i]))
    for (let i = 0; i < t.length; i += 3) {
      const [a, b, c] = [ring[t[i]], ring[t[i + 1]], ring[t[i + 2]]], ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0
      if (ccw === up) p.tri(at(t[i]), at(t[i + 1]), at(t[i + 2])); else p.tri(at(t[i]), at(t[i + 2]), at(t[i + 1]))
    }
  }
  /** A convex ring moved inward by d. */
  const inset = (r: P2[], d: number): P2[] => r.map((q, i) => {
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length]
    const l0 = len(a, q), l1 = len(q, b), n0: P2 = [-(q[1] - a[1]) / l0, (q[0] - a[0]) / l0], n1: P2 = [-(b[1] - q[1]) / l1, (b[0] - q[0]) / l1]
    const k = d / (1 + n0[0] * n1[0] + n0[1] * n1[1])
    return [q[0] + (n0[0] + n1[0]) * k, q[1] + (n0[1] + n1[1]) * k]
  })
  /** Tiled roof faces (counter-clockwise from above) as one closed slab, dark wood below. */
  const T = 0.28
  const roof = (raw: V3[][], under = wood) => {
    const up = (f: V3[]) => f.reduce((s, a, i) => { const b = f[(i + 1) % f.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0, faces = raw.map((f) => (up(f) ? f : [...f].reverse())) // always facing up
    const key = (v: V3) => v.map((x) => Math.round(x * 50)).join(), edges = new Map<string, [V3, V3]>(), low = (v: V3): V3 => [v[0], v[1], v[2] - T]
    for (const f of faces) {
      const t = earcut(f.flatMap((v) => [v[0], v[1]]))
      for (let i = 0; i < t.length; i += 3) {
        const [a, b, c] = up([f[t[i]], f[t[i + 1]], f[t[i + 2]]]) ? [f[t[i]], f[t[i + 1]], f[t[i + 2]]] : [f[t[i]], f[t[i + 2]], f[t[i + 1]]]
        tile.tri(a, b, c); under.tri(low(a), low(c), low(b))
      }
      f.forEach((a, i) => { const b = f[(i + 1) % f.length], r = key(b) + '|' + key(a); if (edges.has(r)) edges.delete(r); else edges.set(key(a) + '|' + key(b), [a, b]) })
    }
    for (const [a, b] of edges.values()) tile.quad(low(a), low(b), b, a)
  }
  /** Barrel tiles along an eave from a to b (outside on the right): small round ends. */
  const tiles = (a: V3, b: V3, slope = 0.38, pitch = 0.66) => {
    if (!detail) return
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / pitch), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: P2 = [u[1], -u[0]]
    for (let i = 0; i < n; i++) {
      const c = ((i + 0.5) * L) / n, r = 0.17, P = (s: number, h: number, d: number): V3 => [a[0] + u[0] * (c + s) + o[0] * d, a[1] + u[1] * (c + s) + o[1] * d, a[2] + ((b[2] - a[2]) * c) / L + h - 0.03 - Math.min(0, d) * slope]
      const f = [P(-r, 0, 0.08), P(r, 0, 0.08), P(0, 0.14, 0.08)], g = [P(-r, 0, -0.6), P(r, 0, -0.6), P(0, 0, -0.6)]
      flat(tile, f)
      for (let k = 0; k < 3; k++) tile.quad(f[(k + 1) % 3], f[k], g[k], g[(k + 1) % 3])
    }
  }
  /** A wall section cut by one opening, seen from the front (or, with flip, from behind). */
  const cut = (p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, o: UZ[], d: number, flip = false) => {
    const q = (a: UZ, b: UZ, c: UZ, e: UZ) => { const f = (x: UZ) => F(x[0], x[1], d); if (flip) p.quad(f(b), f(a), f(e), f(c)); else p.quad(f(a), f(b), f(c), f(e)) }
    const l = o[0], r = o[o.length - 1]
    if (l[0] > u0 + 1e-6) q([u0, z0], [l[0], z0], [l[0], z1], [u0, z1])
    if (u1 > r[0] + 1e-6) q([r[0], z0], [u1, z0], [u1, z1], [r[0], z1])
    if (l[1] > z0 + 1e-6) q([l[0], z0], [r[0], z0], [r[0], l[1]], [l[0], l[1]])
    for (let i = 1; i + 2 < o.length; i++) q(o[i], o[i + 1], [o[i + 1][0], z1], [o[i][0], z1])
  }
  /** The same, from its own corner order, for the back of a wall. */
  const back = (p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, o: UZ[], d: number) => {
    const G: Face = (u, z, e) => F(-u, z, 2 * d - e) // the wall seen from the other side
    cut(p, G, -u1, -u0, z0, z1, o.map(([u, z]) => [-u, z] as UZ).reverse(), d)
  }
  const sides = (p: Part, F: Face, o: UZ[], a: number, b: number, sill: boolean) => {
    for (let i = 0; i < (sill ? o.length : o.length - 1); i++) { const q = o[i], r = o[(i + 1) % o.length]; p.quad(F(q[0], q[1], a), F(q[0], q[1], b), F(r[0], r[1], b), F(r[0], r[1], a)) }
  }
  /** A bar of square section along a path in the air. */
  const rod = (p: Part, path: V3[], w: number) => {
    for (let i = 0; i + 1 < path.length; i++) {
      const a = path[i], b = path[i + 1], d = a.map((v, k) => b[k] - v), L = Math.hypot(...d), t = d.map((v) => v / L), h = Math.hypot(t[0], t[1])
      const x = h > 0.01 ? [-t[1] / h, t[0] / h, 0] : [1, 0, 0], y = [t[1] * x[2] - t[2] * x[1], t[2] * x[0] - t[0] * x[2], t[0] * x[1] - t[1] * x[0]]
      const q = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([m, n]) => c.map((v, k) => v + (m * x[k] + n * y[k]) * w * 0.5) as V3)
      p.loft([q(a), q(b)]); p.cap(q(a), false); p.cap(q(b), true)
    }
  }
  /** A slim column with base and capital. */
  const column = (q: P2, r: number, z0: number, z1: number, z2: number) => {
    const n = detail ? 6 : 4, k = (s: number, z: number) => gon(q[0], q[1], s, z, n)
    if (detail) { stone.loft([k(r * 1.55, z0), k(r, z0 + 0.34), k(r, z1), k(r * 1.7, z2)]); stone.cap(k(r * 1.7, z2), true) }
    else stone.loft([k(r * 1.15, z0), k(r * 1.3, z2)])
  }

  /** A stone balustrade along a to b (outside on the right): plinth, rail and balusters between piers. */
  const balustrade = (a: P2, b: P2, z: number, o: { d?: number; h?: number } = {}) => {
    const F = on(a, b), L = len(a, b), h = o.h ?? 1.05, d1 = o.d ?? 0, d0 = d1 - 0.32
    if (!detail) { block(stone, F, 0, L, z, z + h, d0, d1, 'u'); return }
    block(stone, F, 0, L, z, z + 0.2, d0, d1, 'u'); block(stone, F, 0, L, z + h - 0.18, z + h, d0 - 0.04, d1 + 0.04, '')
    const m = Math.max(1, Math.round(L / 3.4))
    for (let i = 0; i <= m; i++) { const u = Math.min(L - 0.2, Math.max(0.2, (L * i) / m)); block(stone, F, u - 0.2, u + 0.2, z + 0.2, z + h - 0.18, d0 + 0.03, d1 - 0.03, 'tu') }
    for (let i = 0; i < m; i++) {
      const u0 = (L * i) / m + 0.25, u1 = (L * (i + 1)) / m - 0.25, n = Math.round((u1 - u0) / 0.42)
      for (let k = 0; k < n; k++) { const c = F(u0 + ((k + 0.5) * (u1 - u0)) / n, 0, (d0 + d1) / 2), r = (s: number, t: number) => gon(c[0], c[1], s, z + 0.2 + (h - 0.38) * t, 4); stone.loft([r(0.055, 0), r(0.095, 0.35), r(0.05, 1)]) }
    }
  }
  /** An iron railing along a path on the ground plan. */
  const railing = (line: P2[], z: number, h = 1.0, step = 0.45) => {
    const at = (q: P2, dz: number): V3 => V(q, z + dz)
    rod(wood, line.map((q) => at(q, h)), detail ? 0.08 : 0.16); if (!detail) return
    rod(wood, line.map((q) => at(q, 0.14)), 0.05)
    for (let i = 0; i + 1 < line.length; i++) { const n = Math.round(len(line[i], line[i + 1]) / step); for (let k = 0; k <= n; k++) { const q = mix(line[i], line[i + 1], k / n), w = k % 6 ? 0.03 : 0.055
      wood.loft([gon(q[0], q[1], w / 2, z, 3), gon(q[0], q[1], w / 2, z + h, 3)]) } }
  }
  /** A small balcony: a stone slab and an iron rail. */
  const balcony = (F: Face, u: number, w: number, z: number, out = 0.7) => {
    block(stone, F, u - w / 2, u + w / 2, z - 0.2, z, 0, out)
    const c = ([[u - w / 2 + 0.06, 0], [u - w / 2 + 0.06, out - 0.07], [u + w / 2 - 0.06, out - 0.07], [u + w / 2 - 0.06, 0]] as UZ[]).map(([a, d]) => { const p = F(a, 0, d); return [p[0], p[1]] as P2 })
    railing(c, z, 0.95, 0.28)
  }
  /** A tall window in a stone surround, with dark shutters, a cornice on top and glass or leaves. */
  const tall = (F: Face, u: number, w: number, z0: number, z1: number, o: { shut?: boolean; hood?: boolean } = {}) => {
    const box: UZ[] = [[u - w / 2, z0], [u + w / 2, z0], [u + w / 2, z1], [u - w / 2, z1]]
    rect(o.shut ? wood : glass, F, u - w / 2, u + w / 2, z0, z1, 0.08)
    if (!detail) { if (o.hood) bar(stone, F, box, 0.3, 0, 0.17, true); return }
    bar(stone, F, box, 0.24, 0, 0.17, true)
    bar(wood, F, [[u, z0 + 0.02], [u, z1 - 0.12]], 0.07, 0.08, 0.13)
    if (o.hood) { block(stone, F, u - w / 2 - 0.32, u + w / 2 + 0.32, z1 + 0.35, z1 + 0.55, 0, 0.36); block(stone, F, u - w / 2 - 0.12, u + w / 2 + 0.12, z1 + 0.12, z1 + 0.35, 0, 0.14, 'bu'); block(stone, F, u - 0.32, u + 0.32, z1 + 0.55, z1 + 0.95, 0, 0.14) }
  }

  // ======================================================================
  // 1. The base on the two streets: rusticated walls, arches at the corner, a deep cavetto cornice, the walk with its railing

  const A0: P2 = [-6.4, -10.5], A1: P2 = [-25.1, 15.1], A2: P2 = [-22.3, 20.4], A3: P2 = [17.6, 19.8]
  const SWF = on(A1, A0), SWL = len(A1, A0), PF = on(A2, A1), PL = len(A2, A1), NF = on(A3, A2), NL = len(A3, A2)
  const FOOT = 8.1, SPR = 11.3, TOP = 17.1 // plinth, springing of the arches, foot of the cornice
  const front = (F: Face, L: number, p0: number, p1: number, arches: [number, number, number, number][]) => { // [u0, u1, half width, foot of the arch: the street climbs along both fronts]
    let u = 0
    rect(stone, F, 0, L, 0, FOOT, 0); if (detail) block(warm, F, p0, p1, 0, FOOT - 0.02, 0, 0.12, 'bu')
    for (const [a, b, hw, ft] of arches) {
      if (a > u) rect(stone, F, u, a, FOOT, 13.9, 0)
      const o = opening((a + b) / 2, hw, ft, SPR, hw, detail ? 6 : 3); cut(stone, F, a, b, FOOT, 13.9, o, 0); sides(stone, F, o, 0, -0.55, true); sides(wood, F, o, -0.55, -1.6, true); u = b
      rect(wood, F, a - 0.05, b + 0.05, FOOT - 0.05, 13.9, -1.6) // the cafe's dark glass front, behind the arches
      if (detail) { bar(stone, F, o.slice(1, -1), 0.4, 0, 0.09); for (const s of [-1, 1]) { const c = F((a + b) / 2 + s * (hw - 0.24), 0, -0.24); column([c[0], c[1]], 0.18, ft, SPR - 0.45, SPR) } block(stone, F, (a + b) / 2 - 0.22, (a + b) / 2 + 0.22, SPR + hw - 0.02, SPR + hw + 0.75, 0, 0.2) }
    }
    if (u < L) rect(stone, F, u, L, FOOT, 13.9, 0)
    rect(stone, F, 0, L, 13.9, TOP, 0)
  }
  front(PF, PL, 0, PL, [[0.6, PL - 0.6, 2.05, 8.4]]); front(SWF, SWL, 0, 2.4, [[0.7, 4.3, 1.62, 9.3], [4.3, 7.9, 1.62, 9.3]]); front(NF, NL, NL - 13, NL, [[NL - 14.3, NL - 9.7, 2.05, 8.7], [NL - 9.7, NL - 5.1, 2.05, 8.7], [NL - 5.1, NL - 0.5, 2.05, 8.4]])
  // mezzanine windows, the barred windows of the street floor
  for (const u of [2.5, 6.1, 9.7]) tall(SWF, u, 1.15, 14.7, 16.3, { shut: true })
  for (let i = 0; i < 9; i++) tall(NF, NL - 2.3 - i * 3.6, 1.15, 14.7, 16.3, { shut: true })
  for (let i = 0; i < 3; i++) { const c = NL - 18 - i * 5.6; tall(NF, c, 1.9, 9.6, 12.7, { shut: true }); if (detail) for (let k = 0; k < 6; k++) bar(wood, NF, [[c - 0.75 + k * 0.3, 9.65], [c - 0.75 + k * 0.3, 12.65]], 0.05, 0.18, 0.23) }
  { // the arms of the March family, simplified to a crowned shield between two bearers
    const u = PL / 2, z = 15.1, o: UZ[] = [[u, z - 1.1], [u + 0.75, z - 0.45], [u + 0.8, z + 0.6], [u, z + 0.95], [u - 0.8, z + 0.6], [u - 0.75, z - 0.45]]
    flat(warm, o.map(([a, b]) => PF(a, b, 0.3))); o.forEach((p, i) => { const q = o[(i + 1) % 6]; warm.quad(PF(p[0], p[1], 0), PF(q[0], q[1], 0), PF(q[0], q[1], 0.3), PF(p[0], p[1], 0.3)) })
    if (detail) {
      bar(warm, PF, o.map(([a, b]) => [u + (a - u) * 0.8, z + (b - z) * 0.8] as UZ), 0.16, 0.3, 0.42, true)
      for (const [w, h0, h1] of [[0.45, 0.95, 1.15], [0.6, 1.15, 1.3], [0.35, 1.3, 1.55]]) block(warm, PF, u - w, u + w, z + h0, z + h1, 0, 0.36)
      const n: P2 = [(A1[1] - A2[1]) / PL, -(A1[0] - A2[0]) / PL]; for (const s of [-1, 1]) { block(warm, PF, u + s * 1.2 - 0.3, u + s * 1.2 + 0.3, z - 0.95, z - 0.75, 0, 0.45); figure(warm, PF(u + s * 1.2, z - 0.75, 0.22), n, 1.5, 6, ROBE) }
      bar(stone, PF, arch(u, 1.9, TOP - 0.35, 0.85, 5), 0.3, 0, 0.3)
    }
  }
  // the cornice sweeps out 1.1 m to the walk; mitred at the corners
  const E0: P2 = [-7.4, -11.1], E1: P2 = [-26.35, 15.0], E2: P2 = [-22.95, 21.5], E3: P2 = [17.6, 20.9]
  const prof: UZ[] = detail ? [[0, TOP], [0.12, TOP + 0.7], [0.4, TOP + 1.3], [0.82, TOP + 1.72], [1, TOP + 1.8], [1, COURT]] : [[0, TOP], [0.3, TOP + 1.2], [1, TOP + 1.8], [1, COURT]]
  const W = [A3, A2, A1, A0], X = [E3, E2, E1, E0]
  for (let i = 0; i < 3; i++) for (let k = 0; k + 1 < prof.length; k++) { const p = (j: number, m: number) => V(mix(W[j], X[j], prof[m][0]), prof[m][1]); stone.quad(p(i, k), p(i + 1, k), p(i + 1, k + 1), p(i, k + 1)) }
  const end: UZ[] = [...prof, [0, COURT]]; flat(stone, end.map(([d, z]) => V(mix(A3, E3, d), z)).reverse()); flat(stone, end.map(([d, z]) => V(mix(A0, E0, d), z)))
  if (detail) for (const [F, L, n] of [[SWF, SWL, 9], [NF, NL, 12]] as [Face, number, number][]) for (let i = 0; i < n; i++) { const u = ((i + 0.5) * L) / n; course(stone, F, u - 0.55, u + 0.55, [[0, TOP - 0.25], [0.14, TOP - 0.1], [0.16, TOP + 0.1], [0.32, TOP + 0.75], [0.62, TOP + 1.3], [0.8, TOP + 1.66]], true) } // wide consoles
  const inX = (q: P2, c: P2): P2 => mix(q, c, 0.12 / len(q, c)), mid: P2 = [-10, 10]
  railing([E3, E2, E1, E0].map((q) => inX(q, mid)), COURT)
  floor(stone, [E0, A0, [-5.1, -5.7], [14.5, -5.7], [14.5, 16], [16.9, 16], [16.9, 19.8], [17.6, 19.8], E3, E2, E1], COURT) // paving of court, arcades and walk

  // ======================================================================
  // 2. The arcades round the court, with a round pavilion in the corner

  const Z1 = COURT + 0.05, SP = COURT + 3.5, CEIL = COURT + 5.35
  const run = (a: P2, b: P2, n: number, out: Part, o: { hw?: number; cols?: boolean; u0?: number; u1?: number } = {}) => { // outside on the right
    const F = on(a, b), L = len(a, b), u0 = o.u0 ?? 0, u1 = o.u1 ?? L, w = (u1 - u0) / n, hw = Math.min(o.hw ?? 1.4, w / 2 - 0.22), t = 0.42
    for (const [a, b, e] of [[0, u0, u0], [u1, L, u1]]) if (b > a) { // solid piers at the ends
      rect(out, F, a, b, COURT, ROOF, 0); stone.quad(F(b, COURT, -t), F(a, COURT, -t), F(a, CEIL, -t), F(b, CEIL, -t))
      const c = [F(e, COURT, -t), F(e, COURT, 0), F(e, CEIL, 0), F(e, CEIL, -t)] as [V3, V3, V3, V3]; if (e === b) stone.quad(c[1], c[0], c[3], c[2]); else stone.quad(...c)
    }
    for (let i = 0; i < n; i++) {
      const c = u0 + (i + 0.5) * w, f = opening(c, hw, SP, SP, hw, detail ? 6 : 3), q = f
      cut(out, F, u0 + i * w, u0 + (i + 1) * w, SP, ROOF, q, 0); back(render, F, u0 + i * w, u0 + (i + 1) * w, SP, CEIL, q, -t); sides(stone, F, q.slice(1, -1), 0, -t, false)
      for (const [x, y] of [[u0 + i * w, c - hw], [c + hw, u0 + (i + 1) * w]]) stone.quad(F(x, SP, -t), F(y, SP, -t), F(y, SP, 0), F(x, SP, 0))
      if (detail) bar(stone, F, opening(c, hw + 0.17, SP, SP, hw + 0.17, 6).slice(1, -1), 0.34, 0, 0.09)
    }
    for (let i = 0; i <= n; i++) { const u = i === 0 ? u0 + 0.2 : i === n ? u1 - 0.2 : u0 + i * w, c = F(u, 0, -t / 2); column([c[0], c[1]], 0.18, Z1, SP - 0.42, SP) }
    for (const x of [0, L]) { const q = [F(x, SP, 0), F(x, SP, -t), F(x, CEIL, -t), F(x, CEIL, 0)] as [V3, V3, V3, V3]; stone.quad(...q); stone.quad(q[1], q[0], q[3], q[2]) }
    balustrade(a, b, ROOF)
    if (detail) course(stone, F, 0, L, [[0, ROOF - 0.35], [0.12, ROOF - 0.2], [0.12, ROOF], [0, ROOF + 0.02]])
  }
  // plan: outer line of the arcades, from the street side of the main house round to the entrance wing
  const n0: P2 = [14.4, 19.2], n1: P2 = [-10.4, 19.6], c0: P2 = [-10.6, 16.7], c1: P2 = [-14.2, 15], c2: P2 = [-16, 11.6], c3: P2 = [-15.3, 8.3], s0: P2 = [-7.5, -3.1]
  const m0: P2 = [14.4, 16.2], m1: P2 = [-6.4, 16.1], k1: P2 = [-6.9, 12.9], k2: P2 = [-8.8, 8.7], k3: P2 = [-12.2, 5], t0: P2 = [-5.1, -5.7]
  run(n0, n1, 7, stone, { hw: 1.5, u0: 0.24, u1: 23.97 }); run(n1, c0, 1, stone, { hw: 1 }) // seven bays of 3.39 m, solved from photo 023
  run(c0, c1, 1, stone, { hw: 1.4 }); run(c1, c2, 1, stone, { hw: 1.4 }); run(c2, c3, 1, stone, { hw: 1.35 })
  run(c3, s0, 4, stone, { hw: 1.35 })
  run(m1, m0, 6, render, { hw: 1.45 }); run(k1, m1, 1, render, { hw: 1.35 }); run(k2, k1, 1, render, { hw: 1.45 }); run(k3, k2, 1, render, { hw: 1.45 }); run(t0, k3, 4, render, { hw: 1.35 })
  wall(stone, m0, n0, COURT, ROOF); wall(render, n0, m0, COURT, CEIL)
  const ring: P2[] = [n0, n1, c0, c1, c2, c3, s0, t0, k3, k2, k1, m1, m0]
  floor(stone, ring, ROOF); floor(render, ring, CEIL, false)

  // ======================================================================
  // 3. The entrance wing to Costa de la Seu, one storey under a balustrade

  const w0: P2 = [-6.4, -10.5], w1: P2 = [18.9, -10.9], S = on(w0, w1), SL = len(w0, w1), DOOR = 18.9, DEEP = -4.3 // the arches stand open, as deep as the wing (the court wall is 5.2 m behind them)
  const bays: [number, number, number, number][] = [[1.1, 2.9, 0.62, 0], [3.4, 7.6, 1.95, 1], [8.1, 9.9, 0.62, 0]]
  rect(stone, S, 0, SL, 0, DOOR, 0)
  let u = 0
  for (const [a, b, hw, kind] of bays) {
    if (a > u) rect(stone, S, u, a, DOOR, ROOF, 0)
    const c = (a + b) / 2
    if (kind) {
      const o = opening(c, hw, DOOR, DOOR + 2.75, hw, detail ? 8 : 3); cut(stone, S, a, b, DOOR, ROOF, o, 0); sides(stone, S, o, 0, -0.6, true); sides(wood, S, o, -0.6, DEEP, true); rect(wood, S, a + 0.1, b - 0.1, DOOR - 0.1, ROOF - 0.1, DEEP)
      if (detail) { bar(stone, S, o, 0.24, 0, 0.1); bar(stone, S, [[c - 0.95, DOOR], [c - 0.95, DOOR + 2.9], [c + 0.95, DOOR + 2.9], [c + 0.95, DOOR]], 0.24, DEEP, DEEP + 0.18); block(stone, S, c - 0.25, c + 0.25, DOOR + 4.75, DOOR + 5.7, 0, 0.18) }
    } else {
      rect(stone, S, a, b, DOOR, ROOF, 0); tall(S, c, 1.24, DOOR + 0.15, DOOR + 3.1, { shut: true })
      const r = Array.from({ length: detail ? 12 : 6 }, (_, i) => { const t = (i * 2 * Math.PI) / (detail ? 12 : 6); return [c + 0.45 * Math.cos(t), DOOR + 4.3 + 0.45 * Math.sin(t)] as UZ })
      flat(wood, r.map(([x, z]) => S(x, z, 0.08))); if (detail) bar(stone, S, r, 0.14, 0, 0.16, true)
    }
    u = b
  }
  rect(stone, S, u, 11, DOOR, ROOF, 0)
  const wing = (F: Face, a: number, n: number, w: number) => { // open arches onto the forecourt, a vaulted walk behind
    for (let i = 0; i < n; i++) { const x = a + i * w, c = x + w / 2, o = opening(c, 1.35, DOOR, DOOR + 3.2, 1.35, detail ? 6 : 3)
      cut(stone, F, x, x + w, DOOR, ROOF, o, 0); sides(stone, F, o, 0, -0.6, true); sides(wood, F, o, -0.6, DEEP, true); rect(wood, F, x + 0.1, x + w - 0.1, DOOR - 0.1, DOOR + 4.8, DEEP)
      if (detail) { bar(stone, F, o, 0.26, 0, 0.09); block(stone, F, c - 0.2, c + 0.2, DOOR + 4.5, DOOR + 5.5, 0, 0.2); block(stone, F, x - 0.18, x + 0.18, DOOR + 3, DOOR + 3.24, 0, 0.16) } }
  }
  wing(S, 11, 4, (SL - 11) / 4)
  walls(stone, [s0, A0], COURT, ROOF); wall(render, t0, s0, COURT, CEIL); floor(stone, [w0, w1, [18.9, -5.7], t0, s0], ROOF)
  balustrade(w0, w1, ROOF); balustrade(s0, w0, ROOF); balustrade([13.9, -5.7], t0, ROOF)
  if (detail) { course(stone, S, 0, SL, [[0, ROOF - 0.35], [0.14, ROOF - 0.2], [0.14, ROOF], [0, ROOF + 0.02]]); for (const x of [0.02, 10.2]) for (let i = 0; i < 9; i++) block(stone, S, x, x + (i % 2 ? 0.5 : 0.8), DOOR + 0.1 + i * 0.72, DOOR + 0.72 + i * 0.72, 0, 0.09) }
  const CS = on([14.2, -5.7], t0); rect(render, CS, 0, 19.3, COURT, ROOF, 0)
  // the baroque gate from the court
  if (detail) { block(stone, CS, 11.1, 11.75, COURT, COURT + 3.6, 0, 0.3); block(stone, CS, 14.65, 15.3, COURT, COURT + 3.6, 0, 0.3); block(stone, CS, 10.9, 15.5, COURT + 3.6, COURT + 4.15, 0, 0.42); block(stone, CS, 12.6, 13.8, COURT + 4.15, COURT + 5.5, 0, 0.3) }
  rect(wood, CS, 11.75, 14.65, COURT, COURT + 3.6, 0.08); for (const x of [4.5, 8.4]) tall(CS, x, 0.8, COURT + 1.6, COURT + 2.9)
  if (detail) for (let i = 0; i < 5; i++) { // the steel crescents on the roof
    const x = -1.6 + i * 0.75, t = -0.55 + i * 0.32, p = Array.from({ length: 7 }, (_, k) => { const s = k / 6; return [x + (3.6 * s * Math.sin(t) + 0.9 * Math.sin(Math.PI * s)), -8.4 + 0.3 * i, ROOF + 3.9 * s * Math.cos(t * 0.8)] as V3 }); rod(wood, p, 0.07)
  }

  // ======================================================================
  // 4. The house: three storeys over the court, rendered in orange with painted garlands, under deep wooden eaves

  const EV = 34.9, EW = EV + 0.38, T1 = 26, T3 = 33 // eaves, sills of the main floor, string under the top floor
  const X0 = 14.1, wS: P2 = [X0, -6.2], wN: P2 = [X0, 16.3], WF = on(wN, wS), WL = 22.5 // west front to the court; u runs from the north
  const C = 11, PORCH: UZ[] = [[C - 4.9, COURT + 0.45], ...Array.from({ length: detail ? 13 : 7 }, (_, i) => { const t = Math.PI * (1 - i / (detail ? 12 : 6)); return [C + 4.9 * Math.cos(t), COURT + 2.9 + 1.95 * Math.sin(t)] as UZ }), [C + 4.9, COURT + 0.45]]
  if (!detail) rect(render, WF, 0, WL, COURT, EW, 0)
  else {
    rect(render, WF, 0, C - 5, COURT, EW, 0); rect(render, WF, C + 5, WL, COURT, EW, 0); rect(render, WF, C - 5, C + 5, T1 + 5.8, EW, 0)
    cut(render, WF, C - 5, C + 5, COURT, T1 - 0.2, PORCH, 0); sides(stone, WF, PORCH, 0, -1.7, true); rect(render, WF, C - 5, C + 5, COURT + 0.4, T1 - 0.9, -1.7)
    rect(render, WF, C - 5, C + 5, T1 - 0.2, T1 + 0.1, 0)
    ;[[-5, -1.6, -3.2], [-1.6, 1.6, 0], [1.6, 5, 3.2]].forEach(([a, b, x]) => { const o = opening(C + x, 1.38, T1 + 0.1, COURT + 10.3, 1.38, 7); cut(render, WF, C + a, C + b, T1 + 0.1, T1 + 5.8, o, 0); sides(render, WF, o, 0, -1.5, true); rect(render, WF, C + a - 0.05, C + b + 0.05, T1, T1 + 5.4, -1.5) })
  }
  const string = (F: Face, a: number, b: number, z: number, h = 0.28, d = 0.14) => course(stone, F, a, b, [[0, z], [d, z + 0.08], [d, z + h], [0, z + h + 0.08]], true)
  for (const [z, h] of [[T1 - 0.35, 0.3], [T3 - 0.3, 0.3]]) string(WF, 0, WL, z, h)
  { const c = C, f = PORCH, D = detail ? -1.7 : 0, G = detail ? -1.5 : 0 // depth of porch and loggia
    // the wide porch: a set-back pane with its own frame, steps before it
    bar(stone, WF, f, 0.6, 0, 0.26); if (!detail) pane(stone, WF, f, 0.08)
    pane(glass, WF, opening(c, 1.7, COURT + 0.45, COURT + 2.9, 0.6, detail ? 6 : 3), detail ? D + 0.08 : 0.15); if (detail) { bar(stone, WF, opening(c, 1.75, COURT + 0.45, COURT + 2.9, 0.65, 6), 0.36, D, D + 0.2); for (const s of [-1, 1]) { rect(glass, WF, c + s * 3.4 - 0.4, c + s * 3.4 + 0.4, COURT + 1.3, COURT + 2.7, D + 0.08); bar(stone, WF, [[c + s * 3.4 - 0.4, COURT + 1.3], [c + s * 3.4 + 0.4, COURT + 1.3], [c + s * 3.4 + 0.4, COURT + 2.7], [c + s * 3.4 - 0.4, COURT + 2.7]], 0.16, D, D + 0.16, true) } }
    block(stone, WF, c - 5.6, c + 5.6, COURT, COURT + 0.45, 0, 0.9, 'bu'); if (detail) block(stone, WF, c - 6, c + 6, COURT, COURT + 0.22, 0, 1.4, 'bu')
    // the loggia of three arches on columns
    for (const x of [-3.2, 0, 3.2]) { const a = opening(c + x, 1.38, T1 + 0.1, COURT + 10.3, 1.38, detail ? 7 : 3); if (!detail) pane(wood, WF, a, 0.08)
      bar(stone, WF, a, 0.4, 0, 0.3); rect(glass, WF, c + x - 0.85, c + x + 0.85, T1 + 0.15, COURT + 9.3, G + (detail ? 0.08 : 0.17)); if (detail) { bar(wood, WF, [[c + x - 0.85, T1 + 0.15], [c + x - 0.85, COURT + 9.3], [c + x + 0.85, COURT + 9.3], [c + x + 0.85, T1 + 0.15]], 0.12, G, G + 0.16); balcony(WF, c + x, 2.7, T1 + 0.1, 0.55) } }
    if (detail) for (const x of [-4.65, -1.6, 1.6, 4.65]) { const q = WF(c + x, 0, 0.3); column([q[0], q[1]], 0.16, T1 + 0.1, COURT + 9.9, COURT + 10.35) }
    for (const s of [-1, 1]) { tall(WF, c + s * 8.4, 1.6, T1 + 0.1, T1 + 3.4, { hood: true, shut: s > 0 }); if (detail) balcony(WF, c + s * 8.4, 2.3, T1 + 0.1); tall(WF, c + s * 8.6, 1.8, COURT + 0.9, COURT + 4.1, { shut: true }); tall(WF, c + s * 8.1, 1.4, T3 + 0.2, EV - 0.45, { shut: true }) }
    for (let i = 0; i < 7; i++) tall(WF, c - 4.35 + i * 1.45, 1.05, T3 + 0.2, EV - 0.45, { shut: true })
  }
  /** A garland: a slack chain of short stone bars under the top string. */
  const garland = (F: Face, a: number, b: number) => { if (!detail) return; const n = Math.round((b - a) / 1.9); for (let i = 0; i < n; i++) { const w = (b - a) / n, x = a + i * w; bar(stone, F, [0, 1, 2, 3, 4].map((k) => [x + (w * k) / 4, T3 - 0.72 - 0.5 * Math.sin((Math.PI * k) / 4)] as UZ), 0.16, 0, 0.08) } }
  garland(WF, 0.6, WL - 0.6)
  // south fronts: the recessed bay over the entrance wing, and the five bays to the garden
  const RF = on(wS, [18.9, -6.3]), GF = on([18.9, -10.9], [41.3, -11]), GW = on([18.9, -6.3], [18.9, -10.9]), GL = 22.4
  rect(render, RF, 0, 4.8, ROOF, EW, 0); rect(render, GW, 0, 4.6, ROOF, EW, 0); rect(render, GF, 0, GL, ROOF, EW, 0); rect(stone, GF, 0, GL, 0, DOOR, 0)
  { const w = GL / 5; for (let i = 0; i < 5; i++) { const x = i * w, c = x + w / 2, o = opening(c, 1.3, DOOR, DOOR + 3, 1.3, detail ? 6 : 3)
      cut(stone, GF, x, x + w, DOOR, ROOF, o, 0); sides(stone, GF, o, 0, -0.6, true); sides(wood, GF, o, -0.6, DEEP, true); rect(wood, GF, x + 0.1, x + w - 0.1, DOOR - 0.1, DOOR + 4.6, DEEP); if (detail) bar(stone, GF, o, 0.26, 0, 0.09)
      tall(GF, c, 1.5, T1 + 0.1, T1 + 3.2, { hood: true, shut: i % 2 === 0 }); if (detail) balcony(GF, c, 2.3, T1 + 0.1)
      const r = Array.from({ length: detail ? 10 : 6 }, (_, k) => { const t = (k * 2 * Math.PI) / (detail ? 10 : 6); return [c + 0.45 * Math.cos(t), T1 + 5 + 0.55 * Math.sin(t)] as UZ }); flat(glass, r.map(([a, z]) => GF(a, z, 0.08))); if (detail) bar(stone, GF, r, 0.22, 0, 0.18, true)
      tall(GF, c, 1.45, T3 + 0.2, EV - 0.45, { shut: i % 2 === 1 }) } }
  tall(RF, 2.4, 1.5, T1 + 0.1, T1 + 3, { hood: true, shut: true }); for (const x of [1.4, 3.5]) tall(RF, x, 1.35, T3 + 0.2, EV - 0.45, { shut: true })
  tall(GW, 2.4, 1.2, T1 + 0.1, T1 + 3, { hood: true, shut: true }); tall(GW, 2.4, 1.2, T3 + 0.2, EV - 0.45, { shut: true })
  for (const [F, L] of [[RF, 4.8], [GW, 4.6], [GF, GL]] as [Face, number][]) { string(F, 0, L, T1 - 0.35, 0.3); string(F, 0, L, T3 - 0.3, 0.3); garland(F, 0.6, L - 0.6); course(stone, F, 0, L, [[0, EV - 0.3], [0.12, EV - 0.22], [0.12, EV - 0.02], [0, EV]]) }
  course(stone, WF, 0, WL, [[0, EV - 0.3], [0.12, EV - 0.22], [0.12, EV - 0.02], [0, EV]])
  // white stone at every corner
  for (const [F, a] of [[WF, 0], [WF, WL - 0.7], [RF, 0], [RF, 4.1], [GW, 3.9], [GF, 0], [GF, GL - 0.7]] as [Face, number][]) block(stone, F, a, a + 0.7, ROOF, EW, 0, 0.09, 'btu')
  for (const a of [0, WL - 0.7]) block(stone, WF, a, a + 0.7, COURT, ROOF, 0, 0.09, 'btu')
  wall(stone, [41.3, -11], [41.45, -6.4], 0, EV + 0.4, EV + 1.9); wall(stone, [41.45, -6.4], [41.6, -1.6], 0, 34)

  // north side on Carrer del Conquistador: the low stair bay beside the arcade, the house set back over it, the tall block
  const LOWB = 29.2, HI = 38.9
  walls(stone, [[27.4, 19.7], [16.8, 19.8], [16.8, 16.3]], 0, LOWB); floor(stone, [[16.8, 16.2], [27.5, 16.2], [27.5, 19.7], [16.8, 19.8]], LOWB); wall(stone, A3, [16.8, 19.8], 0, COURT)
  const NB = on([27.4, 19.72], [16.8, 19.8]); for (let i = 0; i < 3; i++) { tall(NB, 2.6 + i * 2.6, 1.25, 25.4, 28, { shut: true }); tall(NB, 2.6 + i * 2.6, 1.15, 20.4, 22.4, { shut: true }); tall(NB, 2.6 + i * 2.6, 1.15, 15, 17, { shut: true }) }
  const HN = on([27.5, 16.3], wN), HNL = 13.4; rect(stone, HN, 0, 10.7, LOWB - 0.1, EW, 0); rect(render, HN, 10.7, HNL, ROOF, EW, 0); rect(stone, HN, 10.7, HNL, COURT, ROOF, 0); string(HN, 0, HNL, T3 - 0.3, 0.3)
  for (let i = 0; i < 4; i++) tall(HN, 2 + i * 3.1, 1.2, T3 + 0.2, EV - 0.45, { shut: i % 2 === 0 }); for (const x of [2, 5.1, 8.2]) tall(HN, x, 1.2, 30, 31.8, { shut: true })
  const b0: P2 = [41.7, 20.2], b1: P2 = [27.4, 20.3], b2: P2 = [27.5, 10.5], BF = on(b0, b1), BW = on(b1, b2)
  wall(stone, [41.6, -1.6], [41.7, 10.1], 0, 34); wall(stone, [41.7, 10.1], b0, 0, HI); walls(stone, [b0, b1, b2], 0, HI + 0.35); wall(stone, b2, [41.7, 10.1], 27, HI)
  for (let i = 0; i < 5; i++) {
    const c = 1.7 + i * 2.72
    for (const [z, h, w, s] of [[12.6, 2.2, 1.2, 1], [17.2, 2.6, 1.3, 1], [22.4, 2, 1.1, 0], [26.4, 2, 1.1, 1], [30.2, 1.8, 1, 0]]) tall(BF, c, w, z, z + h, { shut: s === (i % 2), hood: z === 17.2 })
    if (i % 2 === 0) tall(BF, c, 1, 33.4, 34.8, { shut: true })
  }
  for (let i = 0; i < 8; i++) tall(BF, 1.5 + i * 1.62, 1.05, 36.6, 38.2, { shut: i % 3 === 1 })
  for (const x of [2.2, 5.2]) { tall(BW, x, 1, 36.6, 38.2, { shut: true }); tall(BW, x, 1, 31, 32.6, { shut: true }) }
  string(BF, 0, 14.3, 36, 0.25); string(BW, 0, 9.8, 36, 0.25); string(BF, 0, 14.3, 21.2, 0.3)
  if (detail) block(stone, BF, 4, 10.3, 16.9, 17.15, 0, 0.8); railing([[31.5, 20.98], [37.6, 20.95]], 17.15, 0.95, 0.5)

  // ---- roofs: deep eaves on brackets
  const ov = 1.75, K = 0.33
  { // west range and garden range share an L of tiles round a flat terrace
    const z = EV - 0.05, h = 8.4, a: V3 = [X0 - ov, 16.3 + ov, z], b: V3 = [X0 - ov, -6.2 - ov, z], c: V3 = [18.9 - ov, -6.2 - ov, z], d: V3 = [18.9 - ov, -10.9 - ov, z], e: V3 = [41.6, -11 - ov, z], f: V3 = [41.6, -6.4, z + (4.6 + ov) * K], g: V3 = [22.2, -6.4, z + (4.6 + ov) * K]
    const s = z + (22.2 - X0 + ov) * K, i: V3 = [22.2, 16.3 + ov - 9.85, s], n: V3 = [27.6, 16.3 + ov - 9.85, s], m: V3 = [27.6, 16.3 + ov, z], q: V3 = [22.2, -1.8, s]
    void h; roof([[a, b, [c[0], c[1] + 0, z], [22.2, -3.0, z + (22.2 - X0 + ov) * K], i], [d, e, f, g], [c, d, g, [22.2, -3.0, s]], [a, i, n, m]]); void q
    const top = z + (4.6 + ov) * K
    wall(render, [22.08, -3.0], [22.08, 8.32], 33, s - 0.12); // seen from the terrace behind
    wall(render, [22.08, 8.32], [27.6, 8.32], 33, s - 0.12)
    wall(render, [41.3, -6.52], [22.08, -6.52], 31, top - 0.12); wall(render, [22.08, -6.52], [22.08, -3], 33, top - 0.12, s - 0.12)
    floor(stone, [[22, -6.6], [41.3, -6.6], [41.4, -1.6], [28, -1.6], [28, 10.6], [22, 10.6]], 33.2)
    if (detail) { for (let k = 0; k <= 16; k++) block(wood, WF, (WL * k) / 16 - 0.1, (WL * k) / 16 + 0.1, EV - 0.5, EV - 0.36, 0, ov - 0.3, 'b'); for (let k = 0; k <= 16; k++) block(wood, GF, (GL * k) / 16 - 0.1, (GL * k) / 16 + 0.1, EV - 0.5, EV - 0.36, 0, ov - 0.3, 'b') }
    tiles(a, b, K, 0.8); tiles(d, e, K, 0.8)
    const ch: P2[] = [[19.6, -5], [20.9, -5], [20.9, -3.6], [19.6, -3.6]]; walls(stone, [...ch, ch[0]], 35.5, 38.6); floor(stone, ch, 38.6); if (detail) { const o = inset(ch, -0.12); stone.loft([o.map((v) => V(v, 38.1)), o.map((v) => V(v, 38.35))]); floor(stone, o, 38.35); floor(stone, o, 38.1, false) }
  }
  { const z = HI - 0.05, a: V3 = [27.4 - ov, 20.3 + ov, z], b: V3 = [27.4 - ov, 10.3 - 0.5, z], c: V3 = [41.84, 10 - 0.5, z], d: V3 = [41.84, 20.2 + ov, z], r = z + 6.1 * K, p: V3 = [32.2, 15.9, r], q: V3 = [41.84, 15.9, r]
    roof([[a, b, p], [b, c, q, p], [d, a, p, q]]); tiles(d, a, K, 0.8); flat(stone, [[41.7, 15.9, r - 0.12], [41.7, 10.1, HI + 0.05], [41.7, 10.1, HI - 0.1], [41.7, 20.2, HI - 0.1], [41.7, 20.2, HI + 0.38]])
    if (detail) for (let k = 0; k <= 9; k++) block(wood, BF, (14.3 * k) / 9 - 0.1, (14.3 * k) / 9 + 0.1, HI - 0.5, HI - 0.36, 0, ov - 0.3, 'b') }
  // stair and lift house between the ranges, and the light well beside it
  { const c: P2[] = [[27.9, 1.6], [36.1, 1.5], [36.1, 10.4], [27.9, 10.5]]; walls(stone, [...c, c[0]], 27, 39.6); floor(stone, c, 39.6); 
    floor(stone, [[36, 1.4], [41.5, 1.4], [41.5, 10.2], [36, 10.2]], 27); floor(stone, [[27.8, -1.7], [41.4, -1.7], [41.4, 1.7], [27.8, 1.7]], 33.2); wall(stone, [41.6, 1.6], [36, 1.6], 27, 33.2); wall(stone, [41.4, 10.1], [41.3, -1.6], 27, 34); floor(stone, [[41.3, -1.6], [41.6, -1.6], [41.7, 10.1], [41.4, 10.1]], 34); wall(stone, [41.25, -1.6], [41.2, -6.4], 33.2, 34); floor(stone, [[41.2, -6.4], [41.45, -6.4], [41.6, -1.6], [41.25, -1.6]], 34) }

  // ---- two of the sculptures in the court, as plain masses
  if (detail) {
    const b = (q: P2, w: number, h: number) => { const r: P2[] = [[q[0] - w, q[1] - w], [q[0] + w, q[1] - w], [q[0] + w, q[1] + w], [q[0] - w, q[1] + w]]; walls(stone, [...r, r[0]], COURT, COURT + h); floor(stone, r, COURT + h) }
    b([11.2, 12.6], 0.55, 0.45); render.loft([0.42, 0.34, 0.46, 0.3, 0.4, 0.22].map((r, i) => gon(11.2 + [0, 0.05, 0.12, 0, -0.08, -0.05][i], 12.6, r, COURT + 0.45 + i * 0.5, 7))); render.cap(gon(11.15, 12.6, 0.22, COURT + 2.95, 7), true)
    b([11, -2.6], 0.7, 0.4); const F = face([-1, 0.25].map((v) => v / Math.hypot(1, 0.25)) as P2, 0, 11, -2.6), o = Array.from({ length: 10 }, (_, i) => { const t = (i * Math.PI) / 5; return [0.62 * Math.cos(t), COURT + 1.38 + 0.62 * Math.sin(t)] as UZ })
    bar(stone, F, o, 0.62, -0.2, 0.2, true); bar(stone, (x, z, d) => F(-x, z, -d), o, 0.62, 0.19, 0.2, true)
  }

  for (const p of [stone, warm, render, tile, glass, wood]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] - BASE)
  return { stone, warm, render, tile, glass, wood }
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-palau-march', `mallorca-palau-march${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: MARES }, { part: p.warm, material: MARES_WARM }, { part: p.render, material: finish('orange-render', 0xe4a878) },
      { part: p.tile, material: finish('tile', 0xc0a288) }, { part: p.glass, material: PALETTE.window },
      { part: p.wood, material: finish('dark-wood', 0x7a5a48) },
    ], detail ? 38500 : 7950, detail ? 1497000 : 248000, close)
  }
}
