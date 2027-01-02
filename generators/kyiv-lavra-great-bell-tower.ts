/**
 * Great Lavra Bell Tower, Kyiv: Johann Gottfried Schaedel's free-standing octagonal tower of 1731-45, 96.5 m to the tip
 * of the cross. A rusticated foot, then Doric, Ionic and Corinthian tiers under a gilded dome. Coarse and detail model
 * from one set of measures; domes, walls and mouldings use the helpers of kyiv-saint-sophia-cathedral.ts.
 *
 * Frame: origin at the centre of the OSM outline (a circle), 30.5564711 E 50.4347810 N, bearing 29: the window sides look
 * to 29, 74, 119 ... degrees, the corners lie between. In the code the sides look along k * 45 degrees from +x (z up).
 * Heights in the code are over the real pavement; LIFT is added at the end.
 *
 * LIFT 2.4: the court round the tower is level, but the map's ground (Mapterhorn) rises from 0 m in the west to 2.4 m at
 * the north-east foot. The doors sit at the high side; the granite plinth runs down to y = 0, bare for up to 2.4 m in the west.
 *
 * Published: 96.52 m with the cross, 28.8 m across the base; tier 2 has 32 Doric columns between 8 windows, tier 3 has 16
 *   Ionic columns, two between each pair of arches; years and architect (Ukrainian Wikipedia, "Велика лаврська дзвіниця").
 * Measured: all levels and radii of tiers 1 to 4 from a joint camera fit of three photos (DSC6433, "лавра (5)" and the
 *   telephoto from the Motherland), scaled to the published height; most marks fall within 0.15 m. The outline of the dome,
 *   its lantern, bulb and cross from "Небесна Дзвіниця". Column counts from photos of several sides: 32, 16, 24.
 * Estimated: wall thickness, relief depths, the bells and beams behind the arches, tier 4 beside the front that was fitted.
 * Simplified: nine courses of rustication for the real nineteen, fewer dentils and brackets, no fluting, no stairs in tier 3.
 * Night: the whole tower is floodlit and the windows of tier 2 glow (DSC 0305, "Лаврська дзвіниця 01"); the rest stays dark.
 *
 * Photos (Wikimedia Commons, CC BY-SA 4.0): Комплекс Києво-Печерської лаври DSC6433.jpg and DSC6381.jpg, Konstantin
 * Brizhnichenko (2015); Комплекс Києво-Печерська лавра (5).jpg, Серафим Громов (2020); Лавра вид с Родины Матери.jpg,
 * Худояров Сергей (2016); Небесна Дзвіниця.jpg, KyivMax (2018); Колокольня Лавры-1, -3, -5.JPG, Igor Chudo (2010);
 * Київ, Дзвіниця Успенського собору, 20250530 01-04.jpg, Качуровська (2025); Лаврська дзвінниця.jpg, Linadvirko (2023);
 * Лаврська дзвіниця фрагмент 1, 2.JPG, Alexey laa; Велика лаврська дзвіниця DSC 0305.jpg, SergKh78 (2015, night);
 * Лаврська дзвіниця 01.jpg, Kon v ant (2017, night).
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block, box, domeCross, curve, lathe, mould, on, plate, raise, save, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 2.4 // the court over y = 0, see the header
const WHITE = finish('plaster-white', 0xf3f0e9), YELLOW = finish('plaster-ochre', 0xe6b556), BLUE = finish('frieze-blue', 0x427b9b), GREEN = finish('roof-green', 0x7fae90, 0.8)
const LEAF = finish('gold-leaf', 0xe3b04a, 0.26, 1), SLATE = finish('base-slate', 0x646d76), GRANITE = finish('plinth-granite', 0x7f7e82), DARK = finish('opening-dark', 0x3b3a3c)
const RAIL = finish('rail-bronze', 0x6b5836, 0.7), SASH = finish('sash-brown', 0x8a6647)

type P2 = [number, number]
const S8 = Math.sin(Math.PI / 8), C8 = Math.cos(Math.PI / 8), Q = Math.PI / 4, H = Math.PI / 8
/** The upright plane `d` from the axis that looks to angle `a`; u = 0 in its middle. */
const face = (a: number, d: number): Plane => ({ o: [d * Math.cos(a), d * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] })
/** A plane's normal, leaning by (u, z) in the plane. */
const lean = (P: Plane, u: number, z: number): V3 => { const v: V3 = [P.n[0] + P.u[0] * u, P.n[1] + P.u[1] * u, z], l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
const spot = (a: number, d: number, u: number): P2 => { const p = on(face(a, d), u, 0); return [p[0], p[1]] }
/**
 * A tier's plan: eight fronts `d` from the axis and 2h wide, standing before eight others `e` from the axis. `turn` 0: the
 * window sides stand forward; H: the corners do. `vertex`: between the fronts the wall is a plain octagon at `e`.
 */
const plan = (d: number, h: number, e: number, turn = 0, vertex = false): P2[] => Array.from({ length: 8 }, (_, k) => {
  const a = turn + k * Q, x = vertex ? e : (e - h * S8) / C8
  return [spot(a, x, -h), spot(a, d, -h), spot(a, d, h), spot(a, x, h), ...(vertex ? [spot(a + H, e / C8, 0)] : [])]
}).flat()
const at = (r: P2[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
/** A ring's floor or ceiling, as a fan round the axis. */
const lid = (p: Part, r: P2[], z: number, up: boolean) => r.forEach((a, i) => { const b = r[(i + 1) % r.length]; up ? p.tri([0, 0, z], [...a, z], [...b, z]) : p.tri([0, 0, z], [...b, z], [...a, z]) })

export function tower(fine: boolean) {
  const W = new Part(), Y = new Part(), B = new Part(), G = new Part(), AU = new Part()
  const SL = new Part(), WI = fine ? new Part() : SL, GR = fine ? new Part() : SL, DK = fine ? new Part() : SL, FE = fine ? new Part() : SL, SB = new Part(), GL = fine ? new Part() : SL
  const eachMain = (f: (a: number, k: number) => void) => { for (let k = 0; k < 8; k++) f(k * Q, k) }
  const eachCorner = (f: (a: number, k: number) => void) => { for (let k = 0; k < 8; k++) f(k * Q + H, k) }
  /** Mouldings round a ring: all the steps close up, the first, last and widest from afar. */
  const band = (p: Part, r: P2[], s: P2[], keep?: number[]) => mould(p, r, fine ? s : keep ? keep.map((i) => s[i]) : [s[0], s[s.length - 1]])
  /** A relief block by the faces that show: front and sides, then its top or (`up` false) its underside. */
  const peg = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number, up: boolean, back = 0) => {
    block(p, P, u0, u1, z0, z1, back, d, false); const z = up ? z1 : z0, a = up ? d : back, b = up ? back : d
    p.quad(on(P, u0, z, a), on(P, u1, z, a), on(P, u1, z, b), on(P, u0, z, b))
  }
  /** Small relief (dentils, brackets, hoods): a prism whose corners share one normal, the wall's own leaning outwards. */
  const soft = (p: Part, P: Plane, q: P2[], d: number, skip = -1) => {
    const n = q.length, dir = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
    const F = q.map(([u, z]) => on(P, u, z, d)), K = q.map(([u, z]) => on(P, u, z, 0)), N = q.map((c, i): V3 => { const e = dir(q[(i + n - 1) % n], c), g = dir(c, q[(i + 1) % n]); return lean(P, (e[0] + g[0]) * 0.3, (e[1] + g[1]) * 0.3) })
    const T = (a: V3, b: V3, c: V3, i: number, j: number, k: number) => p.tri(a, b, c, undefined, undefined, undefined, [N[i], N[j], N[k]])
    for (let i = 1; i < n - 1; i++) T(F[0], F[i], F[i + 1], 0, i, i + 1)
    q.forEach((_, i) => { if (i === skip) return; const j = (i + 1) % n; T(K[i], K[j], F[j], i, j, j); T(K[i], F[j], F[i], i, j, i) })
  }
  const slab = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number) => soft(p, P, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d)
  const row = (p: Part, P: Plane, us: number[], w: number, z0: number, z1: number, d: number) => { if (fine) for (const u of us) soft(p, P, [[u - w / 2, z0], [u + w / 2, z0], [u + w / 2, z1], [u - w / 2, z1]], d) }
  const spread = (n: number, a: number, b: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.5)) / n)

  // ===== tier 1: ochre rustication on a granite plinth, a door niche and an oval window in every front
  const D1 = 13.91, H1 = 3.24, E1 = 12.62, r1 = plan(D1, H1, E1, 0, true)
  const door: Hole = { u: 0, w: 1.8, sill: 0.02, top: 4.85, depth: 1.25 }
  {
    // the plinth stops at the jambs of the niches
    const lo = -LIFT, prof: P2[] = fine ? [[0.55, lo], [0.55, 0.5], [0.14, 0.95], [0.14, 1.07], [0, 1.09]] : [[0.5, lo], [0.5, 0.6], [0, 1.09]]
    const j = 1.42
    for (let k = 0; k < 8; k++) {
      const a = k * Q, b = a + Q, row1 = (o: number): P2[] => { const v = (E1 + o) / C8; return [spot(a, D1 + o, j), spot(a, D1 + o, H1 + o), spot(a, E1 + o, H1 + o), spot(a + H, v, 0), spot(b, E1 + o, -H1 - o), spot(b, D1 + o, -H1 - o), spot(b, D1 + o, -j)] }
      for (let i = 0; i < prof.length - 1; i++) { const p = i >= prof.length - 3 && fine ? W : GR, l = row1(prof[i][0]), h = row1(prof[i + 1][0]); for (let q = 0; q < 6; q++) p.quad([...l[q], prof[i][1]], [...l[q + 1], prof[i][1]], [...h[q + 1], prof[i + 1][1]], [...h[q], prof[i + 1][1]]) }
      for (const s of [-1, 1]) { const P = face(a, D1), poly = prof.map(([o, z]) => on(P, s * j, z, o)), c = on(P, s * j, lo, 0); for (let i = 0; i < poly.length - 1; i++) s < 0 ? GR.tri(c, poly[i + 1], poly[i]) : GR.tri(c, poly[i], poly[i + 1]) }
      const P = face(a, D1); block(GR, P, -j - 0.06, j + 0.06, lo, 0, 0, prof[0][0] + 0.08)
    }
    // walls between the fronts
    eachCorner((a) => { const v = spot(a, E1 / C8, 0), l = spot(a - H, E1, H1), r = spot(a + H, E1, -H1); for (const [p, q] of [[l, v], [v, r]] as [P2, P2][]) Y.quad([...p, 0], [...q, 0], [...q, 10.35], [...p, 10.35]) })
    eachMain((a) => {
      const P = face(a, D1)
      for (const s of [-1, 1]) { const p = on(P, s * H1, 0), q = on(P, s * H1, 0, E1 - D1), t = (v: V3): V3 => [v[0], v[1], 10.35]; s > 0 ? Y.quad(p, q, t(q), t(p)) : Y.quad(q, p, t(p), t(q)) }
      if (fine) {
        wall(Y, P, -H1, H1, 0, 6.6, [{ ...door, fill: Y, frame: { w: 0.42, out: 0.16, part: W } }], true, 5)
        wall(Y, P, -H1, H1, 6.6, 10.35, [{ u: 0, w: 1.86, sill: 8.18, top: 9.6, head: 'oval', fill: GL, depth: 0.35, frame: { w: 0.4, out: 0.2, part: W } }], true, 5)
        for (const [u, z] of [[0, 9.78], [0, 7.98], [1.13, 8.89], [-1.13, 8.89]]) { const h = z === 8.89, b = h ? 0.27 : 0.16, c = h ? 0.17 : 0.27; soft(W, P, [[u - b, z - c], [u + b, z - c], [u + b, z + c], [u - b, z + c]], 0.29) }
        for (let i = 0; i < 4; i++) { const c = i * 2 * Q, q = (k: number, w: number, d: number): V3 => on(P, k * 0.93 * Math.cos(c) - w * Math.sin(c), 8.89 + k * 0.71 * Math.sin(c) + w * Math.cos(c), d); SB.quad(q(0.35, -0.04, -0.35), q(1, -0.04, -0.35), q(1, 0, -0.27), q(0.35, 0, -0.27)); SB.quad(q(0.35, 0, -0.27), q(1, 0, -0.27), q(1, 0.04, -0.35), q(0.35, 0.04, -0.35)) }
        // the niche's back: a dark door under a small arched window
        const N: Plane = { ...P, o: on(P, 0, 0, -1.25) }
        block(DK, N, -0.78, 0.78, 0.02, 1.97, 0, 0.09); soft(W, N, [[-0.46, 2.3], [0.46, 2.3], [0.46, 3.15], [0, 3.56], [-0.46, 3.15]], 0.1); soft(GL, N, [[-0.34, 2.42], [0.34, 2.42], [0.34, 3.1], [0, 3.41], [-0.34, 3.1]], 0.17)
        // surround, frieze panel and segmental hood
        for (const s of [-1, 1]) { slab(W, P, s * 1.33 - 0.17, s * 1.33 + 0.17, 0.9, 6.15, 0.11); slab(W, P, s * 1.15 - 0.3, s * 1.15 + 0.3, 3.62, 3.92, 0.24) }
        slab(W, P, -1.5, 1.5, 5.95, 6.4, 0.2); slab(W, P, -1.62, 1.62, 6.4, 6.62, 0.42); slab(W, P, -0.17, 0.17, 4.75, 5.45, 0.27)
        const arc = (r: number, d: number): P2[] => Array.from({ length: 7 }, (_, i) => { const t = -1 + i / 3; return [t * r, 6.62 + d - (d - 0.1) * t * t] }), o = arc(1.62, 1.02), n = arc(1.25, 0.7)
        soft(W, P, [[-1.62, 6.62], [1.62, 6.62], ...[...n].reverse().map(([u, z]) => [u * 1.29, z] as P2)], 0.12)
        for (let i = 0; i < 6; i++) { const [A, C, c, d] = [o[i], o[i + 1], [n[i + 1][0] * 1.24, n[i + 1][1]] as P2, [n[i][0] * 1.24, n[i][1]] as P2]; W.quad(on(P, ...d, 0.4), on(P, ...c, 0.4), on(P, ...C, 0.4), on(P, ...A, 0.4)); W.quad(on(P, ...d, 0.12), on(P, ...c, 0.12), on(P, ...c, 0.4), on(P, ...d, 0.4)); G.quad(on(P, ...A, 0.405), on(P, ...C, 0.405), on(P, C[0], C[1] + 0.07, 0), on(P, A[0], A[1] + 0.07, 0)) }
        for (const s of [-1, 1]) { const A = o[s < 0 ? 0 : 6]; slab(W, P, Math.min(A[0], A[0] - s * 0.3), Math.max(A[0], A[0] - s * 0.3), 6.62, 6.8, 0.42) }
      } else {
        wall(Y, P, -H1, H1, 0, 10.35, [{ ...door, fill: DK, w: 1.7 }], false)
        const n = 6; const ring = (u: number, z: number, a1: number, b1: number): P2[] => Array.from({ length: n }, (_, i) => [u + a1 * Math.cos((i * 2 * Math.PI) / n), z + b1 * Math.sin((i * 2 * Math.PI) / n)])
        soft(W, P, ring(0, 8.89, 1.35, 1.1), 0.12); for (let i = 1; i < 5; i++) { const q = ring(0, 8.89, 0.9, 0.7).filter((_, j) => j % 1 === 0); DK.tri(on(P, ...q[0], 0.19), on(P, ...q[i], 0.19), on(P, ...q[i + 1], 0.19)) }
        plate(W, P, [[-1.6, 6.4], [1.6, 6.4], [0.9, 7.35], [0, 7.6], [-0.9, 7.35]], 0, 0.35)
        for (const s of [-1, 1]) slab(W, P, s * 1.2 - 0.3, s * 1.2 + 0.3, 0, 6.4, 0.14)
        slab(W, P, -0.9, 0.9, 5, 6.4, 0.14)
      }
    })
    // the white joints: nine courses for the real nineteen, uprights in alternating bond
    if (fine) {
      const c = (10.35 - 1.09) / 9, w = 0.05, t = 0.07
      const ridge = (P: Plane, e: P2[]) => { const [a, b, m, n, g, h] = e.map(([u, q], i) => on(P, u, q, i === 2 || i === 3 ? t : 0)), N = [P.n, P.n, P.n] as [V3, V3, V3], T = (i: V3, j: V3, k: V3) => W.tri(i, j, k, undefined, undefined, undefined, N); T(a, b, m); T(a, m, n); T(n, m, g); T(n, g, h) }
      const line = (P: Plane, u0: number, u1: number, z: number) => { if (u1 - u0 < 0.05) return; ridge(P, [[u0, z - w], [u1, z - w], [u1, z], [u0, z], [u1, z + w], [u0, z + w]]) }
      const up = (P: Plane, u: number, z: number) => { ridge(P, [[u - w, z + c], [u - w, z], [u, z], [u, z + c], [u + w, z], [u + w, z + c]]) }
      // how far a front is taken up by the surround and the oval window at height z
      const taken = (z: number) => { const o = Math.abs(z - 8.89) < 1.12 ? 1.38 * Math.sqrt(1 - ((z - 8.89) / 1.13) ** 2) : 0; return Math.max(o, Math.abs(z - 8.89) < 0.22 ? 1.42 : 0, z < 6.35 ? 1.5 : z < 6.85 ? 1.62 : z < 7.72 ? 1.62 * Math.sqrt(Math.max(0, (7.72 - z) / 0.9)) : 0, Math.abs(z - 9.78) < 0.3 || Math.abs(z - 7.98) < 0.3 ? 0.2 : 0) }
      for (let i = 0; i < 9; i++) {
        const z = 1.09 + c * i, odd = i % 2, m = Math.max(taken(z), 0)
        eachMain((a) => {
          const P = face(a, D1)
          if (i) for (const s of [-1, 1]) if (m > 0) line(P, s < 0 ? -H1 : m, s < 0 ? -m : H1, z); else if (s > 0) line(P, -H1, H1, z)
          for (const s of [-1, 1]) for (const u of odd ? [2.4] : [1.85]) if (u > Math.max(taken(z + 0.02), taken(z + c * 0.5), taken(z + c - 0.02)) + 0.12) up(P, s * u, z)
          for (const s of [-1, 1]) { const R: Plane = s > 0 ? { o: on(P, H1, 0, 0), u: [-P.n[0], -P.n[1], 0], n: P.u } : { o: on(P, -H1, 0, E1 - D1), u: P.n, n: [-P.u[0], -P.u[1], 0] }; if (i) line(R, 0, D1 - E1, z) }
        })
        eachCorner((a) => { for (const s of [-1, 1]) { const P = face(a + s * H, E1), L = E1 * Math.tan(H), [u0, u1] = s < 0 ? [H1, L] : [-L, -H1]; if (i) line(P, u0, u1, z); up(P, s < 0 ? u0 + (odd ? 0.55 : 1.25) : u1 - (odd ? 0.55 : 1.25), z) } })
      }
    }
    // entablature: white dentils on a blue frieze, a deep cornice and a green metal roof
    lid(W, plan(D1 + 0.12, H1 + 0.12, E1 + 0.12, 0, true), 10.31, false)
    band(W, r1, [[0.12, 10.31], [0.12, 10.5], [0.3, 10.95], [0.1, 10.97]], [0, 3])
    band(B, r1, [[0.1, 10.96], [0.1, 11.6]])
    if (fine) { eachMain((a) => row(W, face(a, D1 + 0.1), spread(9, -H1, H1), 0.36, 10.95, 11.6, 0.16)); eachCorner((a) => { for (const s of [-1, 1]) { const L = E1 * Math.tan(H), us = spread(3, H1 + 0.3, L).map((u) => (s < 0 ? u : -u)); row(W, face(a + s * H, E1 + 0.1), us, 0.36, 10.95, 11.6, 0.16) } }) }
    band(W, r1, [[0.1, 11.57], [0.72, 11.86], [0.72, 12.25], [0.92, 12.6]], [0, 3])
    band(G, r1, [[0.92, 12.59], [1, 12.64], [-0.75, 13.35]], [1, 2])
    lid(G, plan(D1 - 0.75, H1 - 0.75, E1 - 0.75, 0, true), 13.35, true)
  }

  // ===== tier 2: 32 Doric columns, two before each window front and two on each corner
  const D2 = 13.1, U2 = 2.2, E2 = 12.66, V2 = 0.97, r2 = plan(12.1, 2.85, 11.65)
  {
    const wz = 25.05
    eachMain((a) => {
      const P = face(a, 12.1)
      if (fine) {
        wall(Y, P, -2.85, 2.85, 13, wz, [{ u: 0, w: 1.75, sill: 16.78, top: 20.7, head: 'low', fill: WI, depth: 0.32, frame: { w: 0.46, out: 0.16, part: W }, bars: { v: 1, h: 3, part: SB } }], true, 5)
        slab(W, P, -1.4, 1.4, 16.2, 16.78, 0.22); slab(W, P, -0.22, 0.22, 20.7, 21.3, 0.26)
        const top = (u: number) => 22.4 - 0.5 * (u / 1.45) ** 2, us = Array.from({ length: 5 }, (_, i) => -1.45 + (i * 2.9) / 4)
        plate(W, P, [...us.map((u) => [u, top(u) - 0.42] as P2), ...[...us].reverse().map((u) => [u, top(u)] as P2)], 0, 0.36); plate(W, P, [[-1.33, 21], [1.33, 21], [1.33, 21.6], ...[...us].reverse().map((u) => [u * 0.9, top(u) - 0.42] as P2), [-1.33, 21.6]], 0, 0.09)
        for (const [p, w, a, b, d] of [[W, 1, 22.68, 24.55, 0.1], [B, 1.05, 14.98, 16, 0.08], [W, 0.88, 15.14, 15.84, 0.15]] as [Part, number, number, number, number][]) soft(p, P, [[-w, a], [w, a], [w, b], [-w, b]], d)
        soft(DK, P, [[-0.55, 13.4], [0.55, 13.4], [0.55, 14.1], [-0.55, 14.1]], 0.1)
      } else { wall(Y, P, -2.85, 2.85, 13, wz, [], false); slab(W, P, -1.35, 1.35, 16.3, 22.2, 0.12); WI.quad(on(P, -0.88, 16.8, 0.19), on(P, 0.88, 16.8, 0.19), on(P, 0.88, 20.7, 0.19), on(P, -0.88, 20.7, 0.19)); slab(W, P, -1, 1, 22.7, 24.5, 0.1) }
      for (const s of [-1, 1]) { if (fine) block(W, P, s * 2.23 - 0.62, s * 2.23 + 0.62, 13.2, wz, 0, 0.16, false) }
    })
    for (let i = 0; i < 32; i++) if (i % 4 !== 1) { const p = r2[i], q = r2[(i + 1) % 32]; (i % 4 === 3 ? Y : W).quad([...p, 13], [...q, 13], [...q, wz], [...p, wz]) }
    /** One Doric column with its dark base and square plate. */
    const doric = (a: number, d: number, u: number, foot: number) => {
      const c = spot(a, d, u), P = face(a, d)
      if (fine) {
        if (Math.abs(u) > 1.5) peg(W, P, u - 1.02, u + 1.02, 13, foot, 1.02, true, -1.02); else if (u > 0) peg(W, P, -1.99, 1.99, 13, foot, 1.02, true, -1.02)
        lathe(SL, c, [[0.99, foot], [0.97, foot + 0.35], [0.7, foot + 0.72]], 8, true)
        lathe(W, c, [[0.69, foot + 0.7], [0.585, 22.7], [0.7, 22.88], [0.59, 23.1], [0.84, 23.98]], 8, true)
        const b = (h0: number, h1: number, z0: number, z1: number) => W.loft([[-h0, z0], [h1, z1]].map(([, z], i) => { const h = i ? h1 : h0; return [on(P, u - h, z, h), on(P, u - h, z, -h), on(P, u + h, z, -h), on(P, u + h, z, h)].reverse() as V3[] }))
        W.quad(on(P, u - 0.84, 23.97, -0.84), on(P, u + 0.84, 23.97, -0.84), on(P, u + 0.84, 23.97, 0.84), on(P, u - 0.84, 23.97, 0.84)); b(0.84, 0.98, 23.97, 25.02); W.quad(on(P, u - 0.98, 25.02, 0.98), on(P, u + 0.98, 25.02, 0.98), on(P, u + 0.98, 25.02, -0.98), on(P, u - 0.98, 25.02, -0.98))
      } else { lathe(W, c, [[0.7, 13.3], [0.64, 25]], 5, true) }
    }
    eachMain((a) => { for (const s of [-1, 1]) doric(a, D2, s * U2, 14) }); eachCorner((a) => { for (const s of [-1, 1]) doric(a, E2, s * V2, 14) })
    if (fine) band(W, plan(13.05, 2.85, 13.35), [[0.1, 13], [0.1, 13.55], [-0.6, 13.6]])

    const e2 = plan(D2 + 0.58, U2 + 0.58, E2 + 0.58)
    lid(W, e2, 25, false)
    band(W, e2, [[0, 25], [0, 25.88], [0.06, 25.9], [0.06, 26.02]], [0, 1]); if (fine) { mould(B, e2, [[0.06, 26.02], [0.13, 26.04], [0.13, 26.14], [0, 26.16]]); mould(W, e2, [[0, 26.16], [0, 27]]); mould(B, e2, [[0, 27], [0.09, 27.01], [0.09, 27.1], [0.05, 27.11]]) } else mould(B, e2, [[0, 25.88], [0, 27.12]])
    const L2 = e2.length && Math.hypot(e2[4][0] - e2[3][0], e2[4][1] - e2[3][1]) / 2
    if (fine) { // blue triglyphs, rosettes between them and the drops below
      const orn = (P: Plane, h: number) => {
        const k = h / 2.78, rib = (u: number, w: number, z0: number, z1: number, d: number) => { const [a, b, c, e] = [on(P, u - w, z0), on(P, u + w, z0), on(P, u + w, z1), on(P, u - w, z1)], m = on(P, u, z0, d), n = on(P, u, z1, d), lo = lean(P, 0, -0.4), hi = lean(P, 0, 0.4); for (const [t, x, y, w] of [[[a, m, n], lo, P.n, P.n], [[a, n, e], lo, P.n, hi], [[m, b, c], P.n, lo, hi], [[m, c, n], P.n, hi, P.n], [[a, b, m], lo, lo, P.n], [[e, n, c], hi, P.n, hi]] as [V3[], V3, V3, V3][]) B.tri(t[0], t[1], t[2], undefined, undefined, undefined, [x, y, w]) }
        for (const c of [-2.35, -0.82, 0.82, 2.35]) { rib(c * k, 0.3, 25.64, 25.84, 0.07); for (const u of [-0.24, 0, 0.24]) { const v = c * k + u * k; rib(v, 0.075, 26.24, 26.94, 0.08); } }
        for (const c of [-1.58, 0, 1.58]) { const n = 6, r = 0.33 * k, m = on(P, c * k, 26.6, 0.13); for (let i = 0; i < n; i++) { const p = (j: number, f: number) => on(P, c * k + r * f * Math.cos((j * Math.PI) / 3), 26.6 + 0.33 * f * Math.sin((j * Math.PI) / 3)); B.tri(p(i, 1), p(i + 1, 1), m, undefined, undefined, undefined, [P.n, P.n, P.n]) } }
      }
      eachMain((a) => orn(face(a, D2 + 0.58), 2.78)); eachCorner((a) => orn(face(a, E2 + 0.58), L2))
    }
    band(W, e2, [[0.05, 27.1], [0.22, 27.5], [0.5, 27.66], [0.5, 28.4], [0.74, 29.05]], [0, 4])
    band(G, e2, [[0.74, 29.04], [0.84, 29.09], [-0.3, 29.5]], [1, 2]); lid(G, plan(D2 + 0.28, U2 + 0.28, E2 + 0.28), 29.5, true)
  }

  /** A gallery's railing on its ring of white posts. */
  const railing = (r: P2[], z0: number, z1: number, w: number) => {
    const n = r.length
    if (!fine) { const q = r.map(([x, y]): P2 => [x * 0.97, y * 0.97]).reverse(); mould(Y, r, [[0, z0], [0, z1 - 0.3]]); mould(W, r, [[0, z1 - 0.3], [0, z1], [-0.4, z1]]); mould(Y, q, [[0, z0], [0, z1]]); return }
    r.forEach((p, i) => {
      const a = Math.atan2(p[1], p[0]), P = face(a, Math.hypot(...p)), q = r[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u: V3 = [(q[0] - p[0]) / L, (q[1] - p[1]) / L, 0], R: Plane = { o: [p[0], p[1], 0], u, n: [u[1], -u[0], 0] }
      const X = (pt: Part, u0: number, u1: number, a0: number, a1: number, d: number, ends = true) => { block(pt, R, u0, u1, a0, a1, -d, d, ends); pt.quad(on(R, u1, a0, -d), on(R, u0, a0, -d), on(R, u0, a1, -d), on(R, u1, a1, -d)) }
      block(W, P, -w / 2, w / 2, z0, z1, -0.3, 0.3); W.quad(on(P, w / 2, z0, -0.3), on(P, -w / 2, z0, -0.3), on(P, -w / 2, z1, -0.3), on(P, w / 2, z1, -0.3))
      X(W, w * 0.35, L - w * 0.35, z1 - 0.32, z1 - 0.14, 0.17)
      const m = Math.max(3, Math.round((L - w) / 0.95)), s = (L - w) / m
      for (let j = 0; j < m; j++) { const c = w / 2 + s * (j + 0.5), h0 = z0 + 0.12, h1 = z1 - 0.32, k = 0.24, mid = (h0 + h1) / 2; for (const d of [1, -1]) for (const [za, zb, ka, kb] of [[h0, mid, 0.03, k], [mid, h1, k, 0.03]]) { const v = [on(R, c - ka, za, 0.001 * d), on(R, c + ka, za, 0.001 * d), on(R, c + kb, zb, 0.001 * d), on(R, c - kb, zb, 0.001 * d)] as [V3, V3, V3, V3]; d > 0 ? FE.quad(...v) : FE.quad(v[1], v[0], v[3], v[2]) } }
    })
  }
  const posts = (d: number, u: number): P2[] => Array.from({ length: 8 }, (_, k) => [spot(k * Q, d, -u), spot(k * Q, d, u)]).flat()
  railing(posts(13.3, 2.45), 29.2, 31.1, 0.9)

  // ===== tier 3: pairs of Ionic columns on the corners, open arches with the bells
  const R3 = 10.5, V3_ = 0.88, HM = (9.9 - 9.7 * C8) / S8, r3 = plan(9.7, HM, 9.9)
  {
    const p3 = plan(11.35, 1.95, 10.35, H)
    band(Y, p3, [[0, 29.3], [0, 31.8]]); band(W, p3, [[0, 31.75], [0.42, 32.2], [0.42, 32.75], [0.55, 33.1]], [0, 3]); band(G, p3, [[0.55, 33.09], [0.62, 33.13], [-0.1, 33.32]], [1, 2])
    lid(G, plan(11.25, 1.85, 10.25, H), 33.32, true)
    const arch: Hole = { u: 0, w: 2.8, sill: 33.42, top: 41.35 }
    const top = 42.85
    eachMain((a) => {
      const P = face(a, 9.7)
      if (fine) {
        wall(Y, P, -HM, HM, 33.3, top, [{ ...arch, depth: 0.9, frame: { w: 0.72, out: 0.2, part: W } }], true, 5)
        soft(B, P, [[-0.2, 41.25], [0.2, 41.25], [0.28, 41.85], [-0.28, 41.85]], 0.42); plate(G, P, [[-0.42, 41.9], [0.42, 41.9], [0, 42.3]], 0, 0.42)
        // the thick wall's inner half, a chamber behind it
        const N: Plane = { o: on(P, 0, 0, -1.8), u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] }
        wall(W, N, -7.9 * Math.tan(H), 7.9 * Math.tan(H), 33.3, top, [{ ...arch, depth: 0.9 }], true, 5)
        // a low iron rail in the arch
        const bar = (u0: number, u1: number, z0: number, z1: number, e: number) => { block(FE, P, u0, u1, z0, z1, -0.3 - e, -0.3 + e); FE.quad(on(P, u1, z0, -0.3 - e), on(P, u0, z0, -0.3 - e), on(P, u0, z1, -0.3 - e), on(P, u1, z1, -0.3 - e)) }
        bar(-1.4, 1.4, 34.22, 34.32, 0.05); for (let i = 0; i < 3; i++) { const u = -0.7 + i * 0.7; bar(u - 0.04, u + 0.04, 33.3, 34.22, 0.03) }
      } else { wall(Y, P, -HM, HM, 33.3, top, [], false); plate(W, P, [[-1.95, 33.3], [1.95, 33.3], [1.95, 40], [1.4, 41.4], [0, 42.1], [-1.4, 41.4], [-1.95, 40]], 0, 0.14); const o: P2[] = [[-1.4, 33.4], [1.4, 33.4], [1.4, 40], [0.95, 41], [0, 41.4], [-0.95, 41], [-1.4, 40]]; for (let i = 1; i < 6; i++) DK.tri(on(P, ...o[0], 0.21), on(P, ...o[i], 0.21), on(P, ...o[i + 1], 0.21)) }
      for (const s of [-1, 1]) {
        const c = spot(a, 10, s * 1.91)
        if (fine) { lathe(SL, c, [[0.52, 33.3], [0.51, 33.65], [0.44, 33.98]], 6, true); lathe(W, c, [[0.43, 33.97], [0.37, 39.1]], 6, true); lathe(W, c, [[0.4, 39.1], [0.62, 39.6]], 6, true); block(B, face(a, 10), s * 1.91 - 0.56, s * 1.91 + 0.56, 39.55, 39.78, -0.56, 0.56); block(W, face(a, 10), s * 1.91 - 0.62, s * 1.91 + 0.62, 39.78, 40.05, -0.62, 0.62) }
      }
    })
    if (fine) { lid(W, plan(7.95, 7.95 * Math.tan(H), 8.6), 42.8, false); lid(SL, plan(7.95, 7.95 * Math.tan(H), 8.6), 33.52, true) }
    eachCorner((a, k) => {
      const p = r3[k * 4 + 3], q = r3[(k * 4 + 4) % 32]; Y.quad([...p, 33.3], [...q, 33.3], [...q, top], [...p, top])
      const P = face(a, R3)
      for (const s of [-1, 1]) {
        const u = s * V3_, c = spot(a, R3, u)
        if (!fine) { lathe(W, c, [[0.68, 33.3], [0.62, 42.75]], 5, true); continue }
        lathe(SL, c, [[0.89, 33.3], [0.87, 33.8], [0.69, 34.24]], 8, true)
        lathe(W, c, [[0.68, 34.2], [0.56, 41.35], [0.62, 41.5], [0.78, 42.31]], 10, true)
        for (const e of [-1, 1]) { // the volutes, closed behind
          const m = u + e * 0.49, q = Array.from({ length: 6 }, (_, i) => [m + 0.31 * Math.cos((i * Math.PI) / 3), 42.08 + 0.31 * Math.sin((i * Math.PI) / 3)] as P2), v = q.map((c) => on(P, ...c, 0))
          soft(W, P, q, 0.72); W.quad(v[3], v[2], v[1], v[0]); W.quad(v[5], v[4], v[3], v[0])
        }
        if (s > 0) { peg(W, P, -1.68, 1.68, 42.3, 42.72, 0.8, false, -0.8); W.quad(on(P, -1.68, 42.72, 0.8), on(P, 1.68, 42.72, 0.8), on(P, 1.68, 42.72, -0.8), on(P, -1.68, 42.72, -0.8)) }
      }
    })
    if (fine) { // the bells on their beams, round the stair's newel
      const beam = (a: number, r: number, h: number, bell: number, z: number) => { const c = spot(a, r, 0), P = face(a, r); block(DK, P, -3, 3, z, z + 0.3, -0.14, 0.14); DK.quad(on(P, 3, z, -0.14), on(P, -3, z, -0.14), on(P, -3, z + 0.3, -0.14), on(P, 3, z + 0.3, -0.14)); lathe(DK, c, [[0, z - h], [bell, z - h], [bell * 0.8, z - h * 0.72], [bell * 0.58, z - h * 0.4], [bell * 0.5, z - h * 0.18], [0, z - h * 0.02]], 8, true) }
      eachMain((a, k) => k % 2 || beam(a, 6.2, k % 4 ? 1.7 : 2.4, k % 4 ? 0.85 : 1.15, 39.4))
      lathe(W, [0, 0], [[0.75, 33.3], [0.75, 42.8]], 10, true)
      
    }

    const e3 = plan(R3 + 0.55, 1.55, 10.25, H)
    lid(W, e3, 42.75, false)
    band(W, e3, [[0, 42.75], [0, 43.3], [0.2, 43.75], [0.04, 43.85]], [0, 3]); band(fine ? W : B, e3, [[0.04, 43.85], [0.04, 44.72]])
    const L3 = Math.hypot(e3[4][0] - e3[3][0], e3[4][1] - e3[3][1]) / 2
    band(W, e3, [[0.04, 44.7], [0.36, 44.75], [0.8, 45.5], [0.8, 46.4], [1.16, 46.9]], [0, 4])
    const brk = (P: Plane, us: number[]) => { if (fine) for (const u of us) { soft(B, P, [[u - 0.11, 43.86], [u + 0.11, 43.86], [u + 0.2, 44.7], [u - 0.2, 44.7]], 0.24, 2) } }
    eachCorner((a) => { brk(face(a, R3 + 0.59), spread(3, -1.9, 1.9)); row(B, face(a, R3 + 1.35), spread(6, -2.3, 2.3), 0.35, 45.68, 46.28, 0.07) })
    eachMain((a) => { brk(face(a, 10.29), spread(4, -L3 + 0.1, L3 - 0.1)); row(B, face(a, 11.05), spread(5, -L3 + 0.55, L3 - 0.55), 0.4, 45.68, 46.28, 0.07) })
    band(G, e3, [[1.16, 46.89], [1.26, 46.94], [0.1, 47.35]], [1, 2]); lid(G, plan(R3 + 0.65, 1.65, 10.35, H), 47.35, true)
    const cor = (d: number, u: number): P2[] => Array.from({ length: 8 }, (_, k) => [spot(k * Q + H, d, -u), spot(k * Q + H, d, u)]).flat()
    railing(cor(11.35, 1.3), 47.1, 48.9, 0.72)
  }

  // ===== tier 4: three Corinthian columns on every corner, the middle one forward under a gilded eagle
  {
    const p4 = plan(9.1, 1.65, 8.15, H)
    band(Y, p4, [[0, 47.2], [0, 50.1]]); band(W, p4, [[0, 50.05], [0.42, 50.5], [0.42, 51], [0.55, 51.3]], [0, 3]); band(G, p4, [[0.55, 51.29], [0.62, 51.34], [-0.3, 51.75]], [1, 2]); lid(G, plan(8.8, 1.35, 7.85, H), 51.75, true)
    const R4 = 8.05, HW = (7.05 - 6.75 * C8) / S8, w4 = plan(6.75, HW, 7.05), hole: Hole = { u: 0, w: 2.1, sill: 52.6, top: 62.6, fill: DK, depth: 0.95 }
    eachMain((a) => {
      const P = face(a, 6.75)
      wall(W, P, -HW, HW, 51.6, 65.2, [fine ? { ...hole, frame: { w: 0.36, out: 0.18, part: W } } : { ...hole }], fine, 5)
      if (!fine) return
      const Z: Plane = { ...P, o: on(P, 0, 0, -0.95) }; block(W, Z, -1.05, 1.05, 60.5, 60.72, 0, 0.14); block(W, Z, -0.06, 0.06, 52.6, 60.5, 0, 0.1, false); for (const s of [-1, 1]) block(W, Z, s < 0 ? -1.05 : 0.06, s < 0 ? -0.06 : 1.05, 56.5, 56.62, 0, 0.1)
      const bar = (u0: number, u1: number, z0: number, z1: number, e: number) => { block(FE, P, u0, u1, z0, z1, -0.25 - e, -0.25 + e); FE.quad(on(P, u1, z0, -0.25 - e), on(P, u0, z0, -0.25 - e), on(P, u0, z1, -0.25 - e), on(P, u1, z1, -0.25 - e)) }
      bar(-1.05, 1.05, 53.65, 53.75, 0.05); bar(-0.04, 0.04, 52.6, 53.65, 0.03)
      // blue field with white foliage over the arch, a gilded keystone
      soft(B, P, [[-1.35, 63.4], [1.35, 63.4], [1.35, 64.95], [-1.35, 64.95]], 0.07)
      for (const [u, z, r] of [[-1, 64.3, 0.27], [-0.5, 64, 0.3], [0, 64.4, 0.36], [0.5, 64, 0.3], [1, 64.3, 0.27]]) { soft(W, P, Array.from({ length: 6 }, (_, i) => [u + r * Math.cos((i * Math.PI) / 3), z + r * Math.sin((i * Math.PI) / 3)] as P2), 0.2) }
      soft(AU, P, [[-0.17, 62.7], [0.17, 62.7], [0.26, 63.35], [-0.26, 63.35]], 0.36)
    })
    eachCorner((a, k) => {
      const p = w4[k * 4 + 3], q = w4[(k * 4 + 4) % 32]; W.quad([...p, 51.6], [...q, 51.6], [...q, 65.2], [...p, 65.2])
      for (const [d, u] of [[R4, 0], [R4 - 0.95, -0.98], [R4 - 0.95, 0.98]] as P2[]) {
        const c = spot(a, d, u), P = face(a, d)
        if (!fine) { lathe(SL, c, [[0.88, 51.7], [0.7, 54.4]], 5, true); lathe(W, c, [[0.66, 54.4], [0.6, 65.1]], 5, true); continue }
        peg(W, P, u - 0.92, u + 0.92, 51.5, 52.9, 0.92, true, u ? -0.6 : -0.92)
        lathe(SL, c, [[0.95, 52.9], [0.68, 54.4]], 8, true)
        lathe(W, c, [[0.675, 54.38], [0.57, 63.05], [0.73, 63.3]], 8, true)
        lathe(W, c, [[0.7, 63.22], [0.82, 63.98], [0.64, 64], [0.88, 64.85]], 7, true, a) // two rows of leaves
        peg(W, P, u - 0.8, u + 0.8, 64.8, 65.07, 0.8, false, -0.8); W.quad(on(P, u - 0.8, 65.07, 0.8), on(P, u + 0.8, 65.07, 0.8), on(P, u + 0.8, 65.07, -0.8), on(P, u - 0.8, 65.07, -0.8))
      }
      // the double-headed eagle: wings, body, two heads and a crown in low relief
      const P = face(a, R4)
      const e: P2[] = [[0.3, 63.4], [0.3, 63.75], [0.85, 63.75], [0.97, 64.75], [0.55, 64.6], [0.45, 65.05], [0, 65.4]], pe: P2[] = [...e, ...e.slice(0, -1).reverse().map(([u, z]) => [-u, z] as P2)]
      if (fine) { plate(AU, P, pe, 0.6, 0.96); const m = on(P, 0, 64.1, 1.2), q = Array.from({ length: 8 }, (_, i) => on(P, 0.3 * Math.cos(i * Q), 64.15 + 0.48 * Math.sin(i * Q), 0.96)); q.forEach((c, i) => AU.tri(c, q[(i + 1) % 8], m)) } else plate(AU, P, [[-0.3, 63.4], [0.3, 63.4], [0.95, 64.2], [0.7, 64.9], [0, 65.3], [-0.7, 64.9], [-0.95, 64.2]], 0.3, 0.95)
    })
    const e4 = plan(8.62, 0.98, 7.72, H), L4 = Math.hypot(e4[4][0] - e4[3][0], e4[4][1] - e4[3][1]) / 2
    lid(W, e4, 65.1, false)
    band(W, e4, [[0, 65.1], [0, 65.6], [0.24, 66.05], [0.04, 66.17]], [0, 3]); band(Y, e4, [[0.04, 66.15], [0.04, 67.1]])
    if (fine) { const con = (P: Plane, us: number[]) => { for (const u of us) soft(B, P, [[u - 0.11, 66.17], [u + 0.11, 66.17], [u + 0.2, 67.08], [u - 0.2, 67.08]], 0.27) }; eachMain((a) => con(face(a, 7.76), spread(4, -L4 + 0.2, L4 - 0.2))); eachCorner((a) => con(face(a, 8.66), [-0.65, 0, 0.65])) }
    band(W, e4, [[0.04, 67.08], [0.32, 67.12], [0.62, 67.85], [0.62, 68.6], [0.86, 69.5]], [0, 4])
    band(G, e4, [[0.86, 69.49], [0.93, 69.54], [-0.5, 69.95]], [1, 2]); lid(G, plan(8.12, 0.48, 7.22, H), 69.95, true)
    // attic with ochre panels, under the gilded eave
    const a4 = plan(7.95, 0.72, 7.2, H), LA = Math.hypot(a4[4][0] - a4[3][0], a4[4][1] - a4[3][1]) / 2
    band(W, a4, [[0, 69.6], [0, 71.3], [0.14, 71.4], [0.38, 72.1], [0.62, 72.95]], [0, 4])
    eachMain((a) => { const P = face(a, 7.2); for (const s of [-1, 1]) { const u0 = s > 0 ? 0.12 : -LA + 0.12, u1 = s > 0 ? LA - 0.12 : -0.12; fine ? slab(Y, P, u0, u1, 70.25, 71.05, 0.07) : s > 0 && slab(Y, P, -LA + 0.12, u1, 70.2, 71.1, 0.07) } }); if (fine) eachCorner((a) => slab(Y, face(a, 7.95), -0.42, 0.42, 70.25, 71.05, 0.07))
    band(AU, a4, [[0.6, 72.93], [0.76, 72.95], [0.78, 73.08], [-0.6, 73.3]], [0, 3]); lid(AU, plan(7.35, 0.12, 6.6, H), 73.3, true)
  }

  // ===== the dome, its closed lantern with painted saints, bulb and cross
  const prof: P2[] = [[6.8, 73.1], [6.86, 73.6], [6.84, 74.6], [6.74, 76.1], [6.42, 77.6], [5.55, 79.2], [4.12, 80.75], [2.85, 81.9], [2.05, 82.75], [1.9, 83.3]]
  lathe(AU, [0, 0], fine ? curve(prof, 2) : [prof[0], prof[2], prof[4], prof[5], prof[7], prof[9]], 8)
  lathe(AU, [0, 0], fine ? [[1.88, 83.25], [2.05, 83.3], [2.05, 83.45], [1.72, 83.6], [1.68, 85.75], [1.82, 85.9], [1.86, 86.1], [2.42, 86.4], [2.42, 86.5], [1.75, 87.1], [1.5, 87.65], [1.3, 88.25], [1.4, 88.8], [1.46, 89.4], [1.3, 90], [0.85, 90.6], [0.45, 91.1], [0.2, 91.75], [0.12, 92.3]] : [[1.88, 83.25], [1.75, 86], [2.42, 86.45], [1.35, 88], [1.46, 89.4], [0.45, 91.1], [0.12, 92.3]], 8)
  eachMain((a) => { const P = face(a, 1.68 * C8); if (fine) { plate(WI, P, [[-0.36, 83.85], [0.36, 83.85], [0.36, 85.1], [0.2, 85.42], [0, 85.5], [-0.2, 85.42], [-0.36, 85.1]].map(([u, z]) => [u, z] as P2), -0.02, 0.07, AU); plate(B, P, [[-0.17, 83.95], [0.17, 83.95], [0.2, 84.75], [0.1, 85.2], [-0.1, 85.2], [-0.2, 84.75]], 0.07, 0.14) } })
  domeCross(AU, [0, 0], 92.53, 96.5, 0.4, { yaw: Math.PI / 2, fine, span: 0.98 })

  raise([...new Set([W, Y, B, G, AU, WI, SL, GR, DK, FE, SB, GL])], LIFT)
  const wash = (k: number, z0 = -9) => (p: V3, n: V3) => (p[1] < z0 ? 0.35 * k : 1) * (n[2] < -0.5 ? k * 0.8 : k * (1 - 0.6 * Math.max(0, n[2])))
  const list: { part: Part; material: MaterialSpec }[] = [{ part: W, material: { ...WHITE, floodlight: wash(0.9) } }, { part: Y, material: { ...YELLOW, floodlight: wash(0.85) } }, { part: B, material: { ...BLUE, floodlight: wash(0.7) } }, { part: G, material: GREEN }, { part: AU, material: { ...LEAF, floodlight: wash(0.6) } }]
  list.push({ part: SL, material: SLATE })
  if (fine) list.push({ part: WI, material: { name: 'window', color: 0x64798a, roughness: 0.4 } as MaterialSpec }, { part: GR, material: GRANITE }, { part: DK, material: DARK }, { part: FE, material: RAIL }, { part: SB, material: SASH }, { part: GL, material: { ...DARK, name: 'glass', color: 0x59636b } })
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-lavra-great-bell-tower', 'Great Lavra Bell Tower', tower(fine), fine)
