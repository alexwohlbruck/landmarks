/**
 * Dormition Cathedral of the Kyiv Pechersk Lavra: a white two-storey church under seven gilded pear domes, its walls
 * crowned by scrolled gables with painted saints. The church of 1073-78, blown up in 1941, was rebuilt in 1998-2000 in its
 * Baroque form. Coarse and detail model from one set of measures; walls and domes use kyiv-saint-sophia-cathedral.ts.
 *
 * Frame: origin 30.5574165 E 50.4351873 N, the middle of the porch axis; bearing 343: +x is the building's east (azimuth
 * 73), +y its north. Heights in the code are over the court; LIFT is added at the end.
 *
 * LIFT 4.4: the court is level, but the map's ground (Mapterhorn) climbs from 0 m at the north-east chapel to 4 m at the
 * south-west corner. Doors sit at the high side; the granite plinth runs down to y = 0, so the north and east show it bare.
 *
 * State: the lasting one, as photographed 2012-2025. A drone strike on 15 June 2026 burnt much of the roof; walls, gables
 * and domes stand (photo of 5 July 2026, Zenwort), the tarpaulins and boards of the repair are not modelled.
 *
 * Published: seven pear domes; the rebuilding of 1998-2000 (Ukrainian Wikipedia). Outline: OpenStreetMap relation 9395269.
 * Measured: places, radii and heights of the domes from a joint camera fit of five photos (from the bell tower, a drone, the
 *   court and the left bank), good to about 0.4 m; levels, bays, windows and gables of the west front and the porch from the
 *   frontal photo, within about 0.3 m. No published height was found: the main cross stands 52.6 m over the court.
 * Estimated: the bays and gables of the long sides and the lower apse walls from oblique photos; relief depths; the roof
 *   ridges between the domes; the north-east chapel and the apses' backs.
 * Simplified: the stucco is a pattern of small gilt leaves, the paintings are a figure or two before sky and land, the
 *   rosettes are squares; the lamps by the doors, the inscriptions and the Greek key band of the apses are left out.
 * Night: a floodlight whitens the porch; the other walls catch the lamps of the court, brightest in the west (Лавра вночі 2; Велика лаврська дзвіниця DSC 0305,
 *   SergKh78, CC BY-SA 4.0), so a soft wash lies on walls and stucco. Windows and domes stay dark.
 *
 * Photos (Wikimedia Commons): 2017-05-22 Успенський собор, Київ.jpg, Maksym Kozlenko, CC BY-SA 4.0 (west front);
 * Успенський Собор Лаври.jpg, KyivMax, CC BY-SA 4.0 (2021, drone from the north-west); Dormition Cathedral 2018 G1.jpg, George
 * Chernilevsky, public domain (from the bell tower); Dormition and Refectory Churches Lavra.jpg, Daniel Kraft, CC BY-SA 3.0
 * (2019); Kiev Lavra DC&GB.JPG, Аимаина хикари, CC0 (2013, from the left bank); Pechersk 420.jpg and 441.jpg, Wadco2,
 * CC BY-SA 3.0 (2013, apses and south side); Cathedral of the Dormition (8600769843, 8601812710), Jorge Láscar, CC BY 2.0
 * (2012, east corners); Успенський собор (Київ) 18 травня 2026.jpg, Liliia2022, CC BY-SA 4.0 (porch); Київ, Успенський
 * собор 20250530 01 and 03.jpg, Качуровська, CC BY-SA 4.0 (doors); Зимний успенский собор.jpg, Худояров Сергей, CC BY-SA 4.0
 * (2016); Лавра вночі 2.jpg, HoranZ, CC BY-SA 3.0 (2013, night).
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { baroqueDome, block, box, hipRoof, lathe, on, plane as plane3, raise, save, wall, type DomeSpec, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 4.4
const WHITE = finish('plaster-white', 0xf5f2ec), ORN = finish('stucco-gilded', 0xe3c896), LEAF = finish('gold-leaf', 0xe3b04a, 0.26, 1), ROOF = finish('roof-umber', 0x5f5250, 0.75)
const GRANITE = finish('plinth-granite', 0x9b9890), GLASS = { name: 'glass', color: 0x3b444d, roughness: 0.35 } as MaterialSpec, BRICK = finish('old-brick', 0xd0a592)
const SKY = finish('icon-sky', 0x9db9c4), ROBE = finish('icon-robe', 0xa35a48), LAND = finish('icon-land', 0x8d8a5e), TILE = finish('majolica-teal', 0x568a80)

type P2 = [number, number]
const plane = (a: P2, b: P2) => plane3([...a, 0], [...b, 0])
type Layers = { part: Part; material: MaterialSpec }[]
const X0 = -22, X1 = 19.3, V = 22.6, R = 3.95, RX = -14, EAVE = 15.1

/** A plane's normal, leaning by (u, z) in the plane. */
const lean = (P: Plane, u: number, z: number): V3 => { const v: V3 = [P.n[0] + P.u[0] * u, P.n[1] + P.u[1] * u, z], l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
/** Small relief: a prism whose corners share one normal, the wall's own leaning outwards. */
const soft = (p: Part, P: Plane, q0: P2[], d: number, d0 = 0) => {
  const area = q0.reduce((t, a, i) => { const b = q0[(i + 1) % q0.length]; return t + a[0] * b[1] - b[0] * a[1] }, 0), q = area < 0 ? [...q0].reverse() : q0
  const n = q.length, dir = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
  const F = q.map(([u, z]) => on(P, u, z, d)), K = q.map(([u, z]) => on(P, u, z, d0)), N = q.map((c, i): V3 => { const e = dir(q[(i + n - 1) % n], c), g = dir(c, q[(i + 1) % n]); return lean(P, (e[0] + g[0]) * 0.3, (e[1] + g[1]) * 0.3) })
  const T = (a: V3, b: V3, c: V3, i: number, j: number, k: number) => p.tri(a, b, c, undefined, undefined, undefined, [N[i], N[j], N[k]])
  for (let i = 1; i < n - 1; i++) T(F[0], F[i], F[i + 1], 0, i, i + 1)
  q.forEach((_, i) => { const j = (i + 1) % n; T(K[i], K[j], F[j], i, j, j); T(K[i], F[j], F[i], i, j, i) })
}
const slab = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number, d0 = 0) => soft(p, P, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d, d0)
/** A little pyramid, the unit of the stucco. */
const stud = (p: Part, P: Plane, u: number, z: number, ru: number, rz: number, h: number, d = 0, t = 0) => {
  const c0 = Math.cos(t), s0 = Math.sin(t), q = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => on(P, u + a * ru * c0 - b * rz * s0, z + a * ru * s0 + b * rz * c0, d)), m = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => lean(P, a * 0.7, b * 0.7)), c = on(P, u, z, d + h)
  for (let i = 0; i < 4; i++) p.tri(q[i], q[(i + 1) % 4], c, undefined, undefined, undefined, [m[i], m[(i + 1) % 4], P.n])
}
/** An arched outline, `n` steps in its head. */
const arched = (u: number, w: number, z0: number, z1: number, n = 4): P2[] => [[u - w / 2, z0], [u + w / 2, z0], ...Array.from({ length: n + 1 }, (_, i): P2 => { const a = (i * Math.PI) / n; return [u + (w / 2) * Math.cos(a), z1 - w / 2 + (w / 2) * Math.sin(a)] })]
/** Mouldings along a line of corners, mitred; `closed` makes it a ring (counter-clockwise, outside to the right). */
function run(p: Part, c: P2[], steps: P2[], closed = true) {
  const n = c.length, nr = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
  const m = c.map((q, i): P2 => { const e = i || closed ? nr(c[(i + n - 1) % n], q) : null, f = i < n - 1 || closed ? nr(q, c[(i + 1) % n]) : null, a = e ?? f!, b = f ?? e!, d = 1 + a[0] * b[0] + a[1] * b[1]; return [(a[0] + b[0]) / d, (a[1] + b[1]) / d] })
  const at = (i: number, [o, z]: P2): V3 => [c[i][0] + m[i][0] * o, c[i][1] + m[i][1] * o, z]
  for (let k = 0; k < steps.length - 1; k++) for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n; p.quad(at(i, steps[k]), at(j, steps[k]), at(j, steps[k + 1]), at(i, steps[k + 1])) }
}

/** Drawn height -> height over the court, read from the frontal photo; the west gables are taller still. */
const LEVELS: P2[] = [[-9, -9], [0, 0], [0.75, 0.8], [1.2, 1.5], [2.3, 2.75], [3.45, 3.95], [5.15, 6], [6, 6.95], [7.12, 7.95], [8.55, 9.4], [10.4, 11.4], [12.9, 13.65], [13.45, 14.4], [15.1, 15.7], [99, 99.6]]
const level = (z: number, x: number) => {
  if (z > 15.4 && x < -21.15) return 16 + (z - 15.4) * 1.13
  const i = LEVELS.findIndex((l) => z <= l[0]), [a, b] = [LEVELS[Math.max(0, i - 1)], LEVELS[Math.max(1, i)]]
  return a[1] + ((z - a[0]) * (b[1] - a[1])) / (b[0] - a[0])
}

export function cathedral(fine: boolean): Layers {
  const W = new Part(), O = new Part(), AU = new Part(), RF = new Part(), GR = new Part(), SK = new Part(), GL = fine ? new Part() : RF
  const BK = fine ? new Part() : O, RO = fine ? new Part() : SK, LA = fine ? new Part() : SK, TL = fine ? new Part() : W
  const parts = [...new Set([W, O, AU, RF, GR, SK, GL, BK, RO, LA, TL])]
  let robe = 0; const robes = fine ? [RO, GL, BK, RO, TL, LA] : [SK]
  const pick = (s: P2[], k: number[]) => (fine ? s : k.map((i) => s[i]))

  // ===== plan: two west blocks with a deep porch between them, chapels and three apses to the east
  const half: P2[] = [[X1, -V], [22.2, -21.1], [23.2, -18.6], [22.2, -16.2], [19.9, -14.9], [22.3, -13.1], [23.3, -10.6], [22.2, -8.2], [20.4, -6.9], [22.3, -5.4], [24.4, -3.1]]
  const east: P2[] = [...half, [25.2, 0], ...[...half].reverse().map(([x, y]): P2 => [x, -y])]
  const ring: P2[] = [[X0, -V], ...east, [X0, V], [X0, R], [RX, R], [RX, -R], [X0, -R]]
  const north: P2[] = [[X0, V], [X0, R], [RX, R]], south: P2[] = [[RX, -R], [X0, -R], [X0, -V]], top: P2[] = [...south, ...east, ...north], halves: P2[][] = [[...south, ...east.slice(0, 5)], [...east.slice(-5), ...north]] // the porch's back wall has none
  run(GR, ring, pick([[0.16, -LIFT], [0.16, 0.5], [0, 0.6]], [0, 1, 2]))
  const mid: P2[] = [[0, 6], [0.16, 6.1], [0.16, 6.55], [0.42, 7.12]]
  for (const o of halves) { run(W, o, pick(mid, [0, 3]), false); run(RF, o, pick([[0.42, 7.11], [0.46, 7.13], [0, 7.3]], [0, 2]), false) }
  run(W, top, pick([[0, 12.85], [0.16, 12.95], [0.2, 13.15], [0.2, 13.75], [0.47, 14.2], [0.85, 15]], [0, 3, 5]), false); run(RF, top, pick([[0.85, 14.98], [0.92, 15.02], [-0.35, 15.42]], [0, 2]), false)

  /** A window: opening, white surround, sill, and a hood where asked. */
  const win = (P: Plane, u: number, w: number, z0: number, z1: number, hood: '' | 'tri' | 'arc' | 'flat' = '', head: Hole['head'] = 'flat'): Hole => {
    const f = 0.34
    if (hood && fine) {
      const a = w / 2 + 0.62, z = z1 + 0.42
      slab(W, P, u - a, u + a, z, z + 0.3, 0.42)
      if (hood === 'tri') { soft(W, P, [[u - a, z + 0.3], [u + a, z + 0.3], [u, z + 1.05]], 0.385); for (const s of [-1, 1]) RF.quad(...(s < 0 ? [on(P, u - a - 0.06, z + 0.3, 0.4), on(P, u, z + 1.15, 0.4), on(P, u, z + 1.15, 0), on(P, u - a - 0.06, z + 0.3, 0)] : [on(P, u, z + 1.15, 0.4), on(P, u + a + 0.06, z + 0.3, 0.4), on(P, u + a + 0.06, z + 0.3, 0), on(P, u, z + 1.15, 0)]) as [V3, V3, V3, V3]) }
      if (hood === 'arc') { const q = Array.from({ length: 6 }, (_, i): P2 => { const t = Math.PI - (i * Math.PI) / 5; return [u + a * 0.95 * Math.cos(t), z + 0.3 + 0.85 * Math.sin(t)] }); soft(W, P, [...q], 0.385); for (let i = 0; i < 5; i++) RF.quad(on(P, q[i][0], q[i][1], 0.4), on(P, q[i + 1][0], q[i + 1][1], 0.4), on(P, q[i + 1][0], q[i + 1][1] + 0.09, 0), on(P, q[i][0], q[i][1] + 0.09, 0)) }
    }
    if (fine) slab(RF, P, u - w / 2 - f - 0.1, u + w / 2 + f + 0.1, z0 - 0.14, z0 - 0.02, 0.3)
    return { u, w, sill: z0, top: z1, head, fill: GL, depth: 0.34, frame: { w: f, out: 0.13, part: W }, bars: fine ? { v: 1, h: 2, part: RF } : undefined }
  }
  /** A pilaster over both storeys with its two capitals. */
  const pil = (P: Plane, u: number, w = 1.05, gold = false) => {
    if (!fine) { slab(W, P, u - w / 2, u + w / 2, 0.55, 12.9, 0.16); return }
    slab(W, P, u - w / 2, u + w / 2, 0.55, 6.02, 0.16); slab(W, P, u - w / 2, u + w / 2, 7.4, 12.9, 0.16)
    for (const z of [5.35, 12.05]) block(W, P, u - w / 2 - 0.1, u + w / 2 + 0.1, z, z + 0.62, 0, 0.3)
    if (gold) for (const z of [5.15, 11.85]) for (const e of [-0.3, 0, 0.3]) stud(O, P, u + e * w, z, 0.15, 0.17, 0.12, 0.16)
  }
  const tiles = (P: Plane, u0: number, u1: number, z = 13.45, d = 0.2, step = 0.82, r = 0.2) => { if (fine) { const n = Math.round((u1 - u0) / step); for (let i = 0; i < n; i++) stud(TL, P, u0 + ((u1 - u0) * (i + 0.5)) / n, z, r, r, 0.1, d) } }
  /** A framed painting: sky, land and one to three robed figures. */
  const picture = (P: Plane, q: P2[], figs: number[], d = 0, frame = 0.13) => {
    const us = q.map((a) => a[0]), zs = q.map((a) => a[1]), c = (Math.min(...us) + Math.max(...us)) / 2, z0 = Math.min(...zs), z1 = Math.max(...zs), w = Math.max(...us) - Math.min(...us), h = z1 - z0
    if (fine && frame) soft(W, P, q.map(([u, z]) => [c + (u - c) * (1 + (2 * frame) / w), (z0 + z1) / 2 + (z - (z0 + z1) / 2) * (1 + (2 * frame) / h)] as P2), d + 0.12)
    soft(SK, P, q, d + (fine ? 0.19 : 0.12)); if (!fine) return
    const flat = q.filter((a) => a[1] < z0 + 0.01).map((a) => a[0]), a = Math.min(...flat), b = Math.max(...flat)
    if (w > 0.8) slab(LA, P, a + 0.04, b - 0.04, z0 + 0.04, z0 + Math.min(0.3 * h, 1), d + 0.26, d + 0.1)
    figs.forEach((u, i) => { const f = d + 0.34 + 0.07 * (i % 2), s = Math.min(h * 0.78, 2.2), k = s * 0.17, x = c + u, y = z0 + Math.max(0.12, h * 0.07); soft(robes[robe++ % 6], P, [[x - k, y], [x + k, y], [x + k * 0.9, y + s * 0.65], [x, y + s * 0.8], [x - k * 0.9, y + s * 0.65]], f); soft(O, P, [[x, y + s * 0.79], [x + k * 0.62, y + s * 0.88], [x, y + s * 1.03], [x - k * 0.62, y + s * 0.88]], f + 0.05) })
  }
  /** Gilded garlands down both sides of a window and a swag beneath. */
  const garland = (P: Plane, u: number, a: number, z0: number, z1: number, swag: boolean) => {
    if (!fine) { for (const s of [-1, 1]) slab(O, P, u + s * a - 0.14, u + s * a + 0.14, z0, z1, 0.1); return }
    const n = Math.round((z1 - z0) / 0.42)
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) stud(O, P, u + s * (a + (i % 2 ? 0.1 : -0.08)), z0 + ((z1 - z0) * (i + 0.5)) / n, i % 3 ? 0.13 : 0.2, 0.34, 0.13, 0, (i % 2 ? -1 : 1) * s * 0.55)
    if (swag) for (let i = 0; i < 5; i++) { const t = (i - 2) / 2; stud(O, P, u + t * a * 0.8, z0 - 0.35 + 0.22 * t * t, 0.32, i === 2 ? 0.26 : 0.18, 0.13) }
  }
  /** A scroll of the gables. */
  const scroll = (P: Plane, u: number, z: number, r: number, s: number, d = 0, p = O) => {
    if (!fine) return
    const q = Array.from({ length: 14 }, (_, i): P2 => { const t = i / 13, a = Math.PI / 2 + s * t * 9.4, k = r * (1 - 0.8 * t); return [u + k * Math.cos(a), z + k * Math.sin(a)] })
    for (let i = 0; i < 13; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (-(b[1] - a[1]) / l) * 0.1, y = ((b[0] - a[0]) / l) * 0.1, m = on(P, ...a, d + 0.12), n = on(P, ...b, d + 0.12), N = [P.n, P.n, P.n] as [V3, V3, V3]
      for (const [e, f] of [[-1, 1], [1, -1]]) { const g = on(P, a[0] + e * x, a[1] + e * y, d), h = on(P, b[0] + e * x, b[1] + e * y, d); void f; p.tri(g, h, n, undefined, undefined, undefined, N); p.tri(g, n, m, undefined, undefined, undefined, N) } }
  }
  /** A gilt sunburst on a rod, facing along `P`. */
  const sun = (P: Plane, u: number, z: number, d: number, k = 1) => {
    if (!fine) return
    const c = on(P, u, z, d), f: P2 = [c[0], c[1]]; lathe(AU, f, [[0.05, z - 0.15], [0.04, z + 0.95 * k]], 3, true); lathe(AU, f, [[0.02, z + 0.15], [0.17 * k, z + 0.32], [0.02, z + 0.5]], 5, true)
    const m = z + 1.35 * k, q = Array.from({ length: 8 }, (_, i): P2 => { const a = (i * Math.PI) / 4; return [u + 0.43 * k * Math.cos(a), m + 0.43 * k * Math.sin(a)] })
    q.forEach((a, i) => { const g = ((i + 0.64) * Math.PI) / 4, b: P2 = [u + 0.43 * k * Math.cos(g), m + 0.43 * k * Math.sin(g)]; AU.tri(on(P, u, m, d + 0.002), on(P, ...a, d), on(P, ...b, d)); AU.tri(on(P, u, m, d - 0.002), on(P, ...b, d), on(P, ...a, d)) })
  }
  /** A free-standing gable: white front and back, a dark metal coping along its top. `top` runs from right to left. */
  const gable = (P: Plane, bottom: number, top: P2[], th: number, front = 0) => {
    const q: P2[] = [[top[top.length - 1][0], bottom], [top[0][0], bottom], ...top]
    const tri = ears(q); for (const [a, b, c] of tri) { W.tri(on(P, ...q[a], front), on(P, ...q[b], front), on(P, ...q[c], front)); W.tri(on(P, ...q[a], front - th), on(P, ...q[c], front - th), on(P, ...q[b], front - th)) }
    const o = 0.22
    for (let i = 1; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; if (i === q.length - 1 || i === 1) { W.quad(on(P, ...a, front - th), on(P, ...b, front - th), on(P, ...b, front), on(P, ...a, front)); continue }
      const steep = (c: P2, d: P2) => d[0] > c[0] || Math.abs(c[0] - d[0]) < 0.45 * Math.abs(c[1] - d[1]) // or undercut
      if (fine && !steep(a, b)) { // a white moulding under a thin dark edge, closed where it meets an upright side
        const ends: [P2, boolean, number][] = [[a, steep(q[i - 1], a), 1], [b, steep(b, q[(i + 2) % q.length]), -1]]
        for (const [c, open, e] of ends) if (open) { const [p0, p1, p2, p3, pf, pb] = [on(P, c[0], c[1] - 0.24, front), on(P, ...c, front + o), on(P, c[0], c[1] + 0.09, front + o), on(P, c[0], c[1] + 0.07, front), on(P, ...c, front), on(P, ...c, front - th)]; if (e > 0) { W.tri(p0, p2, p1); W.tri(p0, p3, p2); W.tri(pf, pb, p3) } else { W.tri(p0, p1, p2); W.tri(p0, p2, p3); W.tri(pf, p3, pb) } }
        const h = 0.24; W.quad(on(P, b[0], b[1] - h, front), on(P, a[0], a[1] - h, front), on(P, ...a, front + o), on(P, ...b, front + o)); RF.quad(on(P, ...b, front + o), on(P, ...a, front + o), on(P, a[0], a[1] + 0.09, front + o), on(P, b[0], b[1] + 0.09, front + o)); RF.quad(on(P, b[0], b[1] + 0.09, front + o), on(P, a[0], a[1] + 0.09, front + o), on(P, ...a, front - th), on(P, ...b, front - th)) } else RF.quad(on(P, ...b, front), on(P, ...a, front), on(P, ...a, front - th), on(P, ...b, front - th))
    }
  }
  /** Mirrors the right half of an outline (from the right foot up to the middle). */
  const both = (c: number, r: P2[]): P2[] => [...r.map(([u, z]): P2 => [c + u, z]), ...[...r].reverse().filter(([u]) => u > 0.001).map(([u, z]): P2 => [c - u, z])]
  const arc = (c: number, r: number, z: number, h: number, a0: number, a1: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [c + r * Math.cos(a), z + h * Math.sin(a)] })

  // ===== west blocks
  for (const s of [1, -1]) {
    const P = s > 0 ? plane([X0, V], [X0, R]) : plane([X0, -R], [X0, -V]), L = V - R, bay = [L / 2 - 5.85, L / 2, L / 2 + 5.85]
    const lower = bay.map((u) => win(P, u, 0.85, 3.45, 5.15)), upper = bay.map((u, i) => win(P, u, 0.88, 8.55, 10.4, i === 1 ? 'arc' : 'tri'))
    const door = (u: number): Hole => ({ u, w: 0.98, sill: 0.6, top: 2.3, head: 'flat', fill: AU, depth: 0.3, frame: { w: 0.32, out: 0.13, part: W } })
    wall(W, P, 0, L, 0, 3, [door(bay[0]), door(bay[2])], fine, 4); wall(W, P, 0, L, 3, 6.7, lower, fine, 4); wall(W, P, 0, L, 6.7, EAVE, upper, fine, 4)
    for (const u of [0.62, L / 2 - 2.93, L / 2 + 2.93, L - 0.62]) pil(P, u, u < 1 || u > L - 1 ? 1.15 : 1.05, true)
    tiles(P, 1.3, L - 1.3)
    bay.forEach((u, i) => {
      garland(P, u, 1.02, 8.3, 11.2, true); garland(P, u, 1.02, 3.1, 5.4, false)
      if (i === 1) picture(P, [[u - 0.85, 1.2], [u + 0.85, 1.2], [u + 0.85, 2.7], [u - 0.85, 2.7]], [-0.4, 0.3])
      else if (fine) { for (const e of [-1, 1]) for (let k = 0; k < 5; k++) stud(RF, P, u + e * 0.24, 0.8 + k * 0.32, 0.14, 0.13, 0.04, -0.3); slab(RF, P, u - 0.03, u + 0.03, 0.61, 2.28, -0.25, -0.3); for (const e of [-1, 1]) for (let k = 0; k < 4; k++) stud(O, P, u + e * (1.02 + (k ? 0 : 0.2)), 0.95 + k * 0.4, 0.13, 0.26, 0.12); block(GR, P, u - 1.3, u + 1.3, -LIFT, 0.22, 0.1, 1.5); block(GR, P, u - 0.95, u + 0.95, 0.22, 0.44, 0.1, 1.1) }
      if (fine) for (const e of [-0.55, 0, 0.55]) stud(O, P, u + e, e ? 5.75 : 5.85, 0.36, e ? 0.18 : 0.32, 0.18)
    })
    if (fine) for (const u of [1.62, L - 1.62]) { const c = on(P, u, 0, 0.42); lathe(RF, [c[0], c[1]], [[0.11, 0.2], [0.11, 14.9]], 5, true) }
    // the great gable
    const c = L / 2, g: P2[] = [[9.1, 15.1], [9.1, 17.1], [8.6, 17.35], [8.05, 17.1], [7.95, 16.6], [7.3, 17], [6.5, 16.95], [5.9, 17.4], [5.5, 18.58], [5.85, 18.6], [5.85, 18.92], [5.3, 19], [5.05, 19.5], [5, 20.05], [5.2, 20.07], [5.2, 20.37], [4.95, 20.4], ...arc(4.15, 0.75, 20.4, 0.6, 0, Math.PI, 4), [3.35, 20.4], [3.1, 20.37], [3.1, 20.07], [3.3, 20.05], [3.25, 19.4], [2.9, 19], [2.3, 19.1], [1.85, 19.8], [1.75, 20.96], [2.15, 20.98], [2.15, 21.3], [1.6, 21.35], ...arc(0, 1.5, 21.35, 1.35, 0.15, Math.PI / 2, 4)]
    const low: P2[] = [[9.1, 15.1], [9.1, 17.1], [8.05, 17.1], [7.3, 17], [5.9, 17.4], [5.6, 18.9], [5, 19.2], [4.95, 20.5], [4.15, 21], [3.35, 20.5], [2.9, 19], [1.85, 19.8], [1.9, 21.3], [1.1, 22.3], [0, 22.7]]
    gable(P, 15, both(c, fine ? g : low), 0.75, -0.05)
    picture(P, arched(c, 1.45, 16.6, 19.85, 5), [0], -0.05); picture(P, Array.from({ length: 8 }, (_, i): P2 => [c + 0.6 * Math.cos(i * Math.PI / 4 + 0.39), 20.95 + 0.6 * Math.sin(i * Math.PI / 4 + 0.39)]), fine ? [0] : [], -0.05)
    picture(P, [[c - 1.25, 15.25], [c + 1.25, 15.25], [c + 1.5, 16.35], [c - 1.5, 16.35]], [-0.8, 0, 0.8], -0.05)
    for (const e of [-1, 1]) {
      picture(P, [[c + e * 3.55, 15.25], [c + e * 5.65, 15.25], [c + e * 5.5, 16.1], [c + e * 4.7, 16.75], [c + e * 4.4, 17.5], [c + e * 3.55, 17.85]], [-0.4, 0.4], -0.05, 0.22); picture(P, arched(c + e * 4.15, 0.72, 19.05, 20, 4), fine ? [0] : [], -0.05, 0.1)
      if (fine) {
        for (const [z, h] of [[17.6, 0.62], [16.65, 0.68]]) picture(P, [[c + e * 1.45 - 0.36, z], [c + e * 1.45 + 0.36, z], [c + e * 1.45 + 0.36, z + h], [c + e * 1.45 - 0.36, z + h]], [0], -0.05, 0.08)
        slab(W, P, c + e * 2.78 - 0.4, c + e * 2.78 + 0.4, 16.2, 18.4, 0.12, -0.05); for (const f of [-0.22, 0, 0.22]) slab(W, P, c + e * 2.78 + f - 0.06, c + e * 2.78 + f + 0.06, 16.3, 17.9, 0.2, 0.1); slab(O, P, c + e * 2.78 - 0.34, c + e * 2.78 + 0.34, 18.05, 18.3, 0.2, 0.1); stud(O, P, c + e * 2.78, 15.7, 0.36, 0.36, 0.2, -0.05)
        scroll(P, c + e * 6.95, 16, 0.78, -e, -0.05); for (const [u, z, a, b] of [[8.55, 15.6, 0.45, 0.35], [6, 15.8, 0.22, 0.5], [5.75, 16.7, 0.24, 0.45], [5.15, 17.5, 0.24, 0.5], [4.5, 18.2, 0.5, 0.2], [2.4, 18.7, 0.36, 0.24], [1.3, 19.9, 0.25, 0.45], [1.15, 19.2, 0.22, 0.4], [1.25, 21.1, 0.22, 0.45], [0.75, 21.85, 0.35, 0.22], [3.55, 19.25, 0.2, 0.18], [4.8, 19.25, 0.2, 0.18]]) stud(O, P, c + e * u, z, a, b, 0.16, -0.05)
        picture(P, [[c + e * 8.6 - 0.3, 16.3], [c + e * 8.6 + 0.3, 16.3], [c + e * 8.6 + 0.3, 16.9], [c + e * 8.6 - 0.3, 16.9]], [0], -0.05, 0.08)
        slab(W, P, c + e * 4.1 - 1.9, c + e * 4.1 + 1.55, 18.5, 18.85, 0.3, -0.05)
      }
      sun(P, c + e * 1.7, 21.3, -0.4, 0.9); sun(P, c + e * 4.15, 21.05, -0.4, 0.95); sun(P, c + e * 8.6, 17.4, -0.4, 0.85)
    }
    sun(P, c, 22.75, -0.4, 1.15)
  }

  // ===== porch
  for (const s of [1, -1]) { // its side walls
    const P = s > 0 ? plane([X0, R], [RX, R]) : plane([RX, -R], [X0, -R]), at = (d: number) => (s > 0 ? d : 8 - d)
    wall(W, P, 0, 8, 0, 6.7, [win(P, at(4.3), 0.8, 3.3, 5.1)], fine, 4); wall(W, P, 0, 8, 6.7, EAVE, [win(P, at(4.3), 0.85, 8.5, 10.4, 'arc')], fine, 4); pil(P, at(0.62), 1.15, true); tiles(P, 0.4, 7.6)
    const g = both(4.3, [[2.9, 15.1], [2.9, 15.9], [2.2, 16.2], [1.7, 16.5], [1.7, 17.2], ...arc(0, 1.55, 17.2, 0.95, 0, Math.PI / 2, 3)]).map(([u, z]): P2 => [at(u), z]); gable(P, 15, s > 0 ? g : [...g].reverse(), 0.7, -0.05)
    picture(P, arched(at(4.3), 1.9, 15.7, 17.5, 4), [-0.4, 0.4], -0.05); if (fine) for (const e of [-1, 1]) stud(O, P, at(4.3) + e * 2.2, 15.6, 0.4, 0.4, 0.15, -0.05); sun(P, at(4.3), 18.2, -0.4, 0.8)
  }
  {
    const P = plane([RX, R], [RX, -R]), c = R
    const arch = (u: number, w: number, a: number, b: number): Hole => ({ ...win(P, u, w, a, b, '', 'round'), frame: { w: 0.2, out: 0.1, part: W } })
    wall(W, P, 0, 2 * R, 0, 6.7, [arch(c - 2.6, 0.62, 3.05, 4.7), { u: c, w: 1.3, sill: 0.6, top: 3.2, fill: AU, depth: 0.35, frame: { w: 0.3, out: 0.3, part: O } }, arch(c + 2.6, 0.62, 3.05, 4.7)], fine, 5)
    wall(W, P, 0, 2 * R, 6.7, 12.9, [c - 2.7, c, c + 2.7].map((u) => arch(u, 0.66, 8.85, 10.85)), fine, 5)
    const eave: P2[] = [[0, 17.35], [0.6, 17.75], [1.1, 17.8], [1.75, 17.45], [2.3, 17.5], [2.9, 17.95], [c, 18.1]], full: P2[] = [...eave, ...eave.slice(0, -1).reverse().map(([u, z]): P2 => [2 * R - u, z])]
    const zt = (u: number) => { for (let i = 0; i < full.length - 1; i++) if (u <= full[i + 1][0] + 1e-6) { const [a, b] = [full[i], full[i + 1]]; return a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]) } return 17.35 }
    wall(W, P, 0, 2 * R, 12.9, zt, [arch(c - 2.7, 0.55, 14.35, 15.75), { u: c, w: 2.1, sill: 14.6, top: 16.65, head: 'oval', fill: GL, depth: 0.3, frame: { w: 0.24, out: 0.14, part: W }, bars: fine ? undefined : undefined }, arch(c + 2.7, 0.55, 14.35, 15.75)], fine, 5)
    if (fine) { slab(W, P, 0, 2 * R, 13.75, 14, 0.16); slab(RF, P, c - 0.05, c + 0.05, 14.65, 16.6, -0.22, -0.3); slab(RF, P, c - 1, c + 1, 15.57, 15.67, -0.21, -0.3) }
    // its waving gilt eave
    for (let i = 0; i < full.length - 1; i++) { const [a, b] = [full[i], full[i + 1]], o = 1; AU.quad(on(P, ...a, o), on(P, ...b, o), on(P, b[0], b[1] + 0.16, o), on(P, a[0], a[1] + 0.16, o)); AU.quad(on(P, a[0], a[1] + 0.16, o), on(P, b[0], b[1] + 0.16, o), on(P, b[0], 19.2, -1.6), on(P, a[0], 19.2, -1.6)); W.quad(on(P, ...a, 0), on(P, ...b, 0), on(P, ...b, o), on(P, ...a, o)) }
    for (const [u, a, b] of [[0, -1.6, 0], [2 * R, 0, -1.6]]) { // its closed sides
      const z = (d: number) => (d < 0 ? 19.2 : 18.16), q = [on(P, u, 17.35), on(P, u, 17.35, 1), on(P, u, 17.51, 1), on(P, u, 18.16)]
      W.quad(on(P, u, 15, a), on(P, u, 15, b), on(P, u, z(b), b), on(P, u, z(a), a)); u ? W.quad(q[3], q[2], q[1], q[0]) : W.quad(q[0], q[1], q[2], q[3])
    }
    W.quad(on(P, 2 * R, 15, -1.6), on(P, 0, 15, -1.6), on(P, 0, 19.2, -1.6), on(P, 2 * R, 19.2, -1.6))
    // canopy over the portal
    const k: P2[] = [[0, 6.1], [1.4, 6.1], [1.6, 6.75], [2.2, 6.95], [2.45, 7.75], [2.9, 8.15], [c, 8.55]], kk: P2[] = [...k, ...k.slice(0, -1).reverse().map(([u, z]): P2 => [2 * R - u, z])]
    for (let i = 0; i < kk.length - 1; i++) { const [a, b] = [kk[i], kk[i + 1]], o = 1.5; AU.quad(on(P, a[0], a[1] - 0.24, o), on(P, b[0], b[1] - 0.24, o), on(P, ...b, o), on(P, ...a, o)); RF.quad(on(P, ...a, o), on(P, ...b, o), on(P, b[0], b[1] + 0.12, 0), on(P, a[0], a[1] + 0.12, 0)); W.quad(on(P, a[0], a[1] - 0.24, 0), on(P, b[0], b[1] - 0.24, 0), on(P, b[0], b[1] - 0.24, o), on(P, a[0], a[1] - 0.24, o)) }
    soft(W, P, [[c - 1.75, 4.2], [c + 1.75, 4.2], [c + 1.75, 6.3], [c + 1, 6.75], [c + 0.55, 7.6], [c - 0.55, 7.6], [c - 1, 6.75], [c - 1.75, 6.3]], 0.2)
    picture(P, [[c - 0.62, 4.65], [c + 0.62, 4.65], [c + 0.62, 6], [c - 0.62, 6]], [-0.35, 0.3], 0.2)
    if (fine) {
      for (const e of [-1, 1]) { for (const u of [1.05, 1.75]) { const q = on(P, c + e * u, 0, 0.35), f: P2 = [q[0], q[1]]; lathe(GR, f, [[0.3, -LIFT], [0.3, 0.8]], 6, true); lathe(W, f, [[0.24, 0.75], [0.17, 1], [0.17, 2.2]], 6, true); lathe(O, f, [[0.17, 2.2], [0.23, 2.4], [0.17, 2.6]], 6, true); lathe(W, f, [[0.17, 2.6], [0.17, 3.9]], 6, true); lathe(O, f, [[0.17, 3.9], [0.32, 4.25]], 6, true) } slab(W, P, c + e * 1.4 - 0.65, c + e * 1.4 + 0.65, 4.2, 4.5, 0.75); for (let j = 0; j < 4; j++) stud(O, P, c + e * 2.6 + (j % 2 ? 0.55 : -0.55), 3.1 + 0.5 * Math.floor(j / 2) * 2, 0.17, 0.4, 0.12); stud(O, P, c + e * 2.6, 5.3, 0.4, 0.3, 0.14) }
      for (const e of [-1, 1]) for (let j = 0; j < 5; j++) stud(RF, P, c + e * 0.32, 0.85 + j * 0.42, 0.18, 0.17, 0.05, -0.35); slab(RF, P, c - 0.03, c + 0.03, 0.61, 3.1, -0.3, -0.35)
      for (const [u, z] of [[-1.3, 5.2], [1.3, 5.2], [-1.3, 5.9], [1.3, 5.9], [0, 7.1], [-0.6, 6.6], [0.6, 6.6], [-0.9, 4.4], [0, 4.4], [0.9, 4.4]]) stud(O, P, c + u, z, 0.22, 0.3, 0.16, 0.2)
      block(GR, P, c - 1.4, c + 1.4, -LIFT, 0.4, 0.1, 1.3)
    }
    sun(P, c, 8.55, 1.1, 0.9); sun(P, c, 18.2, 0.6, 0.9)
  }

  // ===== long sides: plain storeys, a gable over the west half, a columned attic over the east half
  for (const s of [-1, 1]) {
    const P = s < 0 ? plane([X0, -V], [X1, -V]) : plane([X1, V], [X0, V]), L = X1 - X0, at = (x: number) => (s < 0 ? x - X0 : X1 - x)
    const xs = [-18.2, -11.8, -3.6, 1.4, 6.2, 10.6, 15.1], doors = s < 0 ? [-3.6, 15.1] : [6.8]
    const D = doors.map((x): Hole => ({ u: at(x), w: 1.25, sill: 0.6, top: 2.6, fill: x > 10 ? AU : RF, depth: 0.35, frame: { w: 0.3, out: 0.16, part: W } })).sort((a, b) => a.u - b.u)
    wall(W, P, 0, L, 0, 3, D, fine, 4)
    wall(W, P, 0, L, 3, 6.7, xs.map((x) => win(P, at(x), 0.85, 3.5, 5.2)), fine, 4); wall(W, P, 0, L, 6.7, EAVE, xs.map((x, i) => win(P, at(x), 0.88, 8.6, 10.6, i % 2 ? 'tri' : 'arc')), fine, 4)
    for (const x of [-21.35, -14.9, -8.9, -1.1, 3.9, 8.7, 13.2]) pil(P, at(x), 1.05, false)
    tiles(P, 0.8, L - 0.8, 13.45, 0.2, 1.1)
    for (const x of doors) if (fine) { slab(W, P, at(x) - 1.1, at(x) + 1.1, 2.85, 3.05, 0.4); for (const e of [-0.7, 0, 0.7]) stud(W, P, at(x) + e, 3.2 - Math.abs(e) * 0.08, 0.3, 0.17, 0.2); block(GR, P, at(x) - 1.4, at(x) + 1.4, -LIFT, 0.4, 0.1, 1.4); if (x > 10) for (const e of [-1, 1]) for (let k = 0; k < 4; k++) stud(RF, P, at(x) + e * 0.3, 0.85 + k * 0.38, 0.17, 0.15, 0.05, -0.35) }
    if (s > 0) { for (const [a, b] of [[-13, -11.6], [-10.2, -8.9], [-7.5, -6.2], [-4.8, -3.4]]) slab(BK, P, Math.min(at(a), at(b)), Math.max(at(a), at(b)), 0.6, 2.95, 0.12); slab(BK, P, at(-3.4), at(-13), 2.95, 3.3, 0.12) }
    if (fine) for (const x of [-0.9]) { const c = on(P, at(x), 0, 0.42); lathe(BK, [c[0], c[1]], [[0.11, 0.2], [0.11, 14.9]], 5, true) }
    { // west gable
      const c = at(-11), g: P2[] = [[10.4, 15.1], [10.4, 16.3], [10, 16.95], [9.2, 16.9], [8, 17.1], [7.2, 17.8], [6.9, 18.2], [6, 18.25], ...arc(4.6, 1.35, 18.3, 1.35, 0.1, Math.PI - 0.1, 4), [3, 18.35], ...arc(0, 2.6, 18.4, 2.1, 0.05, Math.PI / 2, 5)]
      const low: P2[] = [[10.4, 15.1], [10.4, 16.5], [8, 17.1], [6.9, 18.25], [5.9, 18.3], [4.6, 19.6], [3.2, 18.35], [2.6, 18.5], [1.8, 19.9], [0, 20.5]]
      gable(P, 15, both(c, fine ? g : low), 0.7, -0.05)
      picture(P, arched(c, 2.2, 15.4, 18.1, 5), [0], -0.05); picture(P, arched(c, 1.2, 18.8, 19.95, 4), fine ? [0] : [], -0.05)
      for (const e of [-1, 1]) { picture(P, arched(c + e * 4.6, 1.35, 15.4, 17.5, 4), [0], -0.05); scroll(P, c + e * 9.3, 16, 0.72, -e, -0.05, W)
        if (fine) { for (const u of [2.35, 6.55]) { slab(W, P, c + e * u - 0.45, c + e * u + 0.45, 15.2, 18.05, 0.16, -0.05); slab(W, P, c + e * u - 0.22, c + e * u + 0.22, 15.5, 17.6, 0.23, 0.1) } for (const [u, z] of [[8.1, 15.8], [7.6, 16.6], [3.4, 17.8], [5.8, 17.8], [1.6, 18.7], [3.4, 16.4], [5.75, 16.4]]) stud(W, P, c + e * u, z, 0.3, 0.42, 0.16, -0.05); picture(P, arched(c + e * 4.6, 0.7, 18.6, 19.25, 4), [], -0.05, 0.1) }
        sun(P, c + e * 4.6, 19.7, -0.4, 0.8); sun(P, c + e * 10, 17, -0.4, 0.8) }
      sun(P, c, 20.55, -0.4, 1)
    }
    { // east attic
      const c = at(9.7), g: P2[] = [[8.6, 15.1], [8.7, 15.9], [8.1, 16.5], [7.8, 17.4], [7.8, 18.2], [8.1, 18.22], [8.1, 18.52], [6.8, 18.6], [6.4, 19.2], [6.3, 19.98], [6.6, 20], [6.6, 20.3], [5, 20.35], [3.6, 20.45], [2.4, 20.9], [1.2, 21.4], [0, 21.55]], low: P2[] = [[8.6, 15.1], [8.1, 16.5], [8, 18.4], [6.6, 18.6], [6.5, 20.3], [3.6, 20.45], [0, 21.55]]
      gable(P, 15, both(c, fine ? g : low), 0.75, -0.05)
      if (fine) slab(W, P, c - 7.9, c + 7.9, 18.15, 18.5, 0.5, -0.05)
      picture(P, arched(c, 1.25, 15.6, 17.7, 4), [0], -0.05); picture(P, arched(c, 1.15, 18.8, 20.3, 4), [0], -0.05)
      for (const e of [-1, 1]) {
        const q = (r: number): P2[] => Array.from({ length: 8 }, (_, i) => [c + e * 3.35 + r * Math.cos((i * Math.PI) / 4 + 0.39), 16.75 + r * Math.sin((i * Math.PI) / 4 + 0.39)]); soft(W, P, q(1.15), 0.12, -0.05); soft(GL, P, q(0.85), 0.2, -0.05)
        picture(P, arched(c + e * 3.5, 1.1, 18.8, 19.8, 4), fine ? [0] : [], -0.05)
        if (fine) { picture(P, arched(c + e * 6.1, 0.72, 15.7, 17.6, 4), [0], -0.05, 0.1); slab(RF, P, c + e * 3.35 - 0.05, c + e * 3.35 + 0.05, 15.97, 17.53, 0.27, 0.15); slab(RF, P, c + e * 3.35 - 0.78, c + e * 3.35 + 0.78, 16.7, 16.8, 0.27, 0.15); for (const u of [1.3, 5.2, 7]) { const a = on(P, c + e * u, 0, 0.1); lathe(W, [a[0], a[1]], [[0.3, 15.25], [0.21, 15.6], [0.19, 17.4], [0.36, 17.9], [0.36, 18.2]], 7, true); slab(W, P, c + e * Math.min(u, 5.9) - 0.28, c + e * Math.min(u, 5.9) + 0.28, 18.6, 20.1, 0.14, -0.05) } scroll(P, c + e * 8.05, 15.75, 0.42, -e, -0.05, W); for (const [u, z] of [[3.35, 18], [2.1, 17.6], [4.6, 17.6], [2.1, 15.7], [4.6, 15.7], [2.4, 19.4], [4.5, 19.4]]) stud(W, P, c + e * u, z, 0.3, 0.3, 0.16, -0.05) }
        sun(P, c + e * 2.4, 20.9, -0.4, 0.8); sun(P, c + e * 6.3, 20.35, -0.4, 0.8)
      }
      sun(P, c, 21.6, -0.4, 0.9)
    }
  }

  // ===== east end: two chapels, three apses with rows of saints
  const face = (i: number) => { const a = east[i], b = east[i + 1]; return { P: plane(a, b), L: Math.hypot(b[0] - a[0], b[1] - a[1]) } }
  for (let i = 0; i < east.length - 1; i++) {
    const { P, L } = face(i), k = Math.min(i, east.length - 2 - i), c = L / 2
    if (k < 4) { // chapels
      const w = k === 1 || k === 2
      wall(W, P, 0, L, 0, 6.7, w ? [win(P, c, 0.75, 2.5, 4.9, '', 'round')] : [], fine, 4); wall(W, P, 0, L, 6.7, EAVE, w ? [win(P, c, 0.75, 8.9, 11.1, '', 'round')] : [], fine, 4)
      if (fine) { slab(W, P, 0, 0.38, 7.4, 12.9, 0.14); slab(W, P, L - 0.38, L, 7.4, 12.9, 0.14); slab(W, P, 0, 0.38, 0.6, 6, 0.14); slab(W, P, L - 0.38, L, 0.6, 6, 0.14); if (w) soft(W, P, [[c - 0.85, 11.6], [c + 0.85, 11.6], [c, 12.4]], 0.16) }
      continue
    }
    const old = i > east.length / 2 - 4, zb = old ? 5 : 0, glazed = k === 5 || k === 9
    if (old) { wall(BK, P, 0, L, 0, zb, [], fine); if (fine) soft(BK, P, arched(c, 1.05, 1.1, 2.6, 4), 0.1) } else if (fine) soft(W, P, arched(c, 1.05, 1.1, 2.6, 4), 0.1)
    wall(W, P, 0, L, zb, EAVE, fine && glazed ? [{ u: c, w: 0.85, sill: 5.1, top: 7.6, fill: GL, depth: 0.34, frame: { w: 0.22, out: 0.12, part: W }, bars: { v: 1, h: 2, part: RF } }] : [], fine, 4)
    if (!fine && glazed) soft(GL, P, arched(c, 0.85, 5.1, 7.6, 3), 0.08)
    if (!glazed) picture(P, arched(c, 0.9, 5.1, 7.6, 4), [0], 0, 0.12)
    picture(P, arched(c, 0.98, 8.4, 10.7, 4), [0], 0, 0.12); picture(P, arched(c, 0.9, 11.4, 12.5, 4), fine ? [0] : [], 0, 0.12)
    if (fine) { for (const z of [8.05, 11.1]) for (const e of [-0.32, 0, 0.32]) stud(W, P, c + e * L, z, 0.34, 0.2, 0.12); for (const z of [6.4, 9, 10, 11.9]) for (const e of [-1, 1]) stud(W, P, c + e * L * 0.35, z, 0.16, 0.45, 0.1); { const q = on(P, 0, 0, 0); lathe(old ? W : W, [q[0], q[1]], [[0.2, 5], [0.2, 12.9]], 5, true); if (old) lathe(BK, [q[0], q[1]], [[0.2, 0.55], [0.2, 5]], 5, true) } }
  }
  // a lean-to between the south and the middle apse, and the buttress at the south-east corner
  box(GR, 20, 24.75, -8.05, -5.05, -LIFT, 0.55, 'z-'); box(W, 20.1, 24.6, -7.9, -5.2, 0.55, 8.2, 'z-z+'); hipRoof(RF, [20, 24.8, -8.1, -5], 8.2, [20, 21.4, -7.6, -5.5], 9.5)
  {
    const P = plane([17, -V], [18.9, -V]), z = 13, d = 2.1
    block(GR, P, -0.12, 2.02, -LIFT, 0.55, 0, d + 0.12)
    W.quad(on(P, 0, 0.55, d), on(P, 1.9, 0.55, d), on(P, 1.9, z, 0.3), on(P, 0, z, 0.3)); RF.quad(on(P, 0, z, 0.3), on(P, 1.9, z, 0.3), on(P, 1.9, z + 0.3, 0), on(P, 0, z + 0.3, 0))
    W.quad(on(P, 1.9, 0.55, d), on(P, 1.9, 0.55, 0), on(P, 1.9, z, 0), on(P, 1.9, z, 0.3)); W.quad(on(P, 0, 0.55, 0), on(P, 0, 0.55, d), on(P, 0, z, 0.3), on(P, 0, z, 0))
    W.tri(on(P, 1.9, z, 0.3), on(P, 1.9, z, 0), on(P, 1.9, z + 0.3, 0)); W.tri(on(P, 0, z, 0), on(P, 0, z, 0.3), on(P, 0, z + 0.3, 0))
  }
  // the walls' tops under the half-domes
  for (const [a, b, c] of ears(east)) RF.tri([...east[a], 15.03], [...east[b], 15.03], [...east[c], 15.03])
  // gilt half-domes over the apses, dark hoods over the chapels
  const hood = (p: Part, a: number, b: number, ap: V3, prof: P2[]) => {
    const pts = east.slice(a, b + 1), n = pts.length, out = pts.map((q): P2 => { const x = q[0] - X1 + 1, y = q[1] - ap[1], l = Math.hypot(x, y); return [q[0] + (x / l) * 1.02, q[1] + (y / l) * 1.02] })
    for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < n - 1; i++) { const f = (q: P2, [t, z]: P2): V3 => [ap[0] + (q[0] - ap[0]) * t, ap[1] + (q[1] - ap[1]) * t, z], [A, B, C, D] = [f(out[i], prof[j]), f(out[i + 1], prof[j]), f(out[i + 1], prof[j + 1]), f(out[i], prof[j + 1])]; prof[j + 1][0] < 0.01 ? p.tri(A, B, C) : p.quad(A, B, C, D) }
    for (let j = 0; j < prof.length - 1; j++) for (const [q, w] of [[out[0], 1], [out[n - 1], -1]] as [P2, number][]) { // upright ends
      const g = ([t, z]: P2, z1 = z): V3 => [ap[0] + (q[0] - ap[0]) * t, ap[1] + (q[1] - ap[1]) * t, z1], [a0, b0, c0, d0] = [g(prof[j + 1], 15), g(prof[j], 15), g(prof[j]), g(prof[j + 1])]
      w > 0 ? p.quad(a0, b0, c0, d0) : p.quad(b0, a0, d0, c0)
    }
  }
  const m = east.length - 1
  hood(AU, 8, m - 8, [X1 - 0.4, 0, 0], pick([[1, 15.04], [1, 15.18], [0.85, 15.8], [0.68, 16.8], [0.45, 17.35], [0.18, 17.9], [0, 18.7]], [1, 3, 6]))
  for (const [a, b, s] of [[4, 8, -1], [m - 8, m - 4, 1]]) hood(AU, a, b, [X1 - 0.4, s * 10.8, 0], pick([[1, 15.04], [1, 15.18], [0.8, 15.8], [0.62, 16.4], [0.3, 16.8], [0, 17]], [1, 3, 5]))
  for (const [a, b, s] of [[0, 4, -1], [m - 4, m, 1]]) hood(RF, a, b, [17.4, s * 18.4, 0], pick([[1, 15.06], [0.93, 15.44], [0.7, 16.2], [0.3, 17.6], [0, 18]], [0, 2, 4]))
  { // the wall over them: a gable each side, a wave between
    const P = plane([X1 + 0.15, -14.9], [X1 + 0.15, 14.9]), wave: P2[] = [[6.3, 15.1], [6.3, 17.2], [5.4, 17.6], [4.2, 18.6], [2.6, 19], [1.3, 19.4], [0, 19.5]]
    gable(P, 15, both(14.9, wave), 0.6)
    if (fine) for (const e of [-1, 1]) for (const [u, z, a, b] of [[5.4, 16.5, 0.4, 0.5], [4.4, 17.5, 0.45, 0.4], [3.3, 18, 0.5, 0.35], [2, 18.5, 0.55, 0.3], [0.8, 18.9, 0.5, 0.28]]) stud(O, P, 14.9 + e * u, z, a, b, 0.18)
    for (const e of [-1, 1]) {
      const c = 14.9 + e * 10.6, g: P2[] = [[4.2, 15.1], [4.15, 15.8], [3.6, 16.6], [3.4, 17.42], [3.6, 17.44], [3.6, 17.74], [3.15, 17.8], [2.7, 18.5], [2.65, 19.7], [2.95, 19.72], [2.95, 20.02], [1.8, 20.1], [1.2, 20.7], [0, 21]], low: P2[] = [[4.2, 15.1], [3.5, 17.6], [2.75, 18.4], [2.8, 20], [1.8, 20.1], [0, 21]]
      gable(P, 15, both(c, fine ? g : low), 0.6, 0.08); picture(P, arched(c, 0.95, 17.75, 19.35, 4), [0], 0.08); picture(P, arched(c, 0.7, 19.65, 20.45, 4), fine ? [0] : [], 0.08, 0.09)
      if (fine) { slab(W, P, c - 3.4, c + 3.4, 17.3, 17.55, 0.36, 0.08); for (const f of [-1, 1]) { picture(P, arched(c + f * 2, 0.66, 17.8, 18.9, 4), [0], 0.08, 0.09); slab(O, P, c + f * 1.15 - 0.17, c + f * 1.15 + 0.17, 17.7, 19.7, 0.2, 0.08); for (const [u, z] of [[3.3, 16.1], [2.2, 16.3], [1.1, 16.6], [2, 19.35], [0.6, 17]]) stud(O, P, c + f * u, z, 0.36, 0.3, 0.16, 0.08); sun(P, c + f * 1.6, 20.35, -0.25, 0.75) } sun(P, c, 21.05, -0.25, 0.9) }
      sun(P, 14.9 + e * 3.4, 18.8, -0.35, 0.75)
    }
  }

  // the storeys above were drawn on an even scale: bring every level to its measured height
  for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) p.pos[i + 1] = level(p.pos[i + 1], p.pos[i]) // glTF order: x, up, south

  // ===== roofs: three ridges running east, dark metal
  {
    const a: P2[] = [[-V, 15.8], [-13.1, 20], [-6.5, 17.2], [0, 20.6], [6.5, 17.2], [13.1, 20], [V, 15.8]], xe = X1 - 0.1
    const strip = (p: P2, q: P2, x0: number, x1: number) => RF.quad([x1, p[0], p[1]], [x1, q[0], q[1]], [x0, q[0], q[1]], [x0, p[0], p[1]])
    for (const s of [-1, 1]) {
      const f = (i: number): P2 => [a[i][0] * -s, a[i][1]], pq = (p: P2, q: P2, x0: number) => (p[0] < q[0] ? strip(p, q, x0, xe) : strip(q, p, x0, xe))
      pq(f(0), f(1), X0 + 0.5)
      // the inner slope reaches the porch side west of the middle roof
      const e: P2 = [f(1)[0] < 0 ? -R : R, 15.8]; f(1)[0] < 0 ? strip(f(1), e, X0 + 0.5, RX) : strip(e, f(1), X0 + 0.5, RX)
      pq(f(1), f(2), RX); pq(f(2), f(3), RX)
      // ends: over the porch side and at the east
      const w = (v: P2): V3 => [RX, ...v], top: P2 = [0, 20.6]
      for (const [m, b, c] of [[RF, f(1), f(2)], [W, f(2), top]] as [Part, P2, P2][]) s < 0 ? m.tri(w(e), w(b), w(c)) : m.tri(w(e), w(c), w(b))
      const E = (i: number): V3 => [xe, f(i)[0], f(i)[1]], foot: V3 = [xe, f(3)[0], 15.6], o: V3 = [xe, f(0)[0], 15.6]
      for (const [p, q2, r] of [[o, E(0), E(1)], [o, E(1), E(2)], [o, E(2), foot], [foot, E(2), E(3)]] as V3[][]) s < 0 ? RF.tri(p, r, q2) : RF.tri(p, q2, r)
    }
  }

  // ===== seven domes
  const M = { wall: W, trim: W, roof: RF, gold: AU, window: GL, dark: GL, bar: fine ? RF : undefined }
  type D = { x: number; y: number; n: number; R: number; r: number; z0: number; eave: number; w: number; wide: number; zw: number; neck: P2; lan: [number, number, number, number]; bulb: [number, number]; ball: number; top: number; b: number; win: [number, number, number]; gold: boolean }
  const domes: D[] = [
    { x: 6, y: 0, n: 12, R: 5.75, r: 5.15, z0: 18.3, eave: 30.8, w: 5.75, wide: 5.42, zw: 34.2, neck: [1.45, 39.6], lan: [1.25, 39.9, 42.7, 1.8], bulb: [1.68, 44.7], ball: 48.6, top: 52.6, b: 0.32, win: [0.95, 20.4, 25.6], gold: false },
    { x: -9.1, y: 0, n: 8, R: 4.5, r: 4.05, z0: 18.2, eave: 26.05, w: 4.5, wide: 4.12, zw: 28.8, neck: [1.05, 33.2], lan: [0.9, 33.4, 35.15, 1.32], bulb: [1.25, 36.9], ball: 39.5, top: 42.6, b: 0.26, win: [0.95, 19.9, 23.1], gold: true },
    { x: 15.3, y: 0, n: 8, R: 3.55, r: 3.15, z0: 17.8, eave: 26, w: 3.55, wide: 3.2, zw: 28.5, neck: [0.8, 32.2], lan: [0.72, 32.4, 33.9, 1.1], bulb: [1.03, 35.3], ball: 37.7, top: 41.1, b: 0.24, win: [0.85, 20.3, 23.4], gold: true },
    ...[[-8.1, 16.8, 0], [-10.4, -16.3, 0], [15.3, 16.9, 1], [12.8, -15.7, 1]].map(([x, y, e]): D => ({ x, y, n: 8, R: 3.9, r: 3.45, z0: 15.6, eave: 23.6 + e, w: 3.9, wide: 3.2, zw: 26 + e, neck: [0.82, 29.2 + e], lan: [0.72, 29.4 + e, 30.5 + e, 1.08], bulb: [1.02, 31.6 + e], ball: 33.4 + e * 1.2, top: 36.5 + e * 1.5, b: 0.24, win: [0.9, 19.2 + e * 0.8, 21.5 + e], gold: false })),
  ]
  for (const d of domes) {
    const h = d.neck[1] - d.eave
    const spec: DomeSpec = {
      at: [d.x, d.y], sides: d.n, drum: { r: d.r, z0: d.z0, z1: d.eave, window: { w: d.win[0], sill: d.win[1], top: d.win[2], bars: [1, d.R > 4 ? 2 : 1] }, cornice: [0.32, 0.55] },
      dome: [[d.R, d.eave], [d.wide * 0.965, d.eave + (d.zw - d.eave) * 0.42], [d.wide, d.zw], [d.wide * 0.93, d.zw + h * 0.12], [d.wide * 0.66, d.zw + h * 0.27], [d.wide * 0.42, d.zw + h * 0.4], [d.neck[0] * 1.12, d.neck[1] - h * 0.1], [d.neck[0], d.lan[1]]], domeMat: 'gold',
      lantern: { r: d.lan[0], z0: d.lan[1], z1: d.lan[2], eave: d.lan[3], n: d.R > 4 ? 8 : 6 },
      cap: [[d.lan[3] * 0.72, d.lan[2] + 0.12], [d.bulb[0] * 0.86, d.lan[2] + (d.bulb[1] - d.lan[2]) * 0.4], [d.bulb[0], d.bulb[1]], [d.bulb[0] * 0.72, d.bulb[1] + (d.ball - d.bulb[1]) * 0.26], [d.bulb[0] * 0.26, d.bulb[1] + (d.ball - d.bulb[1]) * 0.5], [0.09, d.ball - 0.15]],
      cross: { ball: d.b, z: d.ball, top: d.top, yaw: Math.PI / 2 },
    }
    baroqueDome(M, spec, fine)
    if (!fine) continue
    // hood moulds over the windows, majolica under the eave, saints round the great drum
    for (let i = 0; i < d.n; i++) {
      const a = (i * 2 * Math.PI) / d.n, ap = d.r * Math.cos(Math.PI / d.n), P: Plane = { o: [d.x + ap * Math.cos(a), d.y + ap * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }, side = 2 * d.r * Math.sin(Math.PI / d.n), z = d.win[2] - d.win[0] / 2, r = side * 0.44
      const m = d.R > 4 ? 6 : 5; for (let j = 0; j < m; j++) { const [p, q] = [j, j + 1].map((e): P2 => [Math.cos((e * Math.PI) / m), Math.sin((e * Math.PI) / m)]), f = (k: number, c: P2, dd: number) => on(P, k * c[0], z + k * c[1], dd); const n = [lean(P, p[0] * 1.5, p[1] * 1.5), lean(P, q[0] * 1.5, q[1] * 1.5)], T = (m: Part, a: V3, b: V3, c: V3, x: V3, y: V3, z: V3) => m.tri(a, b, c, undefined, undefined, undefined, [x, y, z])
        T(W, f(r - 0.2, p, 0), f(r, p, 0.24), f(r, q, 0.24), P.n, n[0], n[1]); T(W, f(r - 0.2, p, 0), f(r, q, 0.24), f(r - 0.2, q, 0), P.n, n[1], P.n); T(RF, f(r, p, 0.24), f(r + 0.05, p, 0), f(r + 0.05, q, 0), n[0], n[0], n[1]); T(RF, f(r, p, 0.24), f(r + 0.05, q, 0), f(r, q, 0.24), n[0], n[1], n[1]) }
      const nt = d.n === 12 ? 3 : 4; for (let j = 0; j < nt; j++) stud(TL, P, side * ((j + 0.5) / nt - 0.5) * 0.86, d.eave - 1, side * 0.075, side * 0.075, 0.1)
      if (d.gold) for (const e of [-1, 1]) { for (let j = 0; j < 2; j++) stud(O, P, e * side * 0.31, d.win[1] + 0.5 + j * 1.05, side * 0.1, 0.5, 0.12); stud(O, P, e * side * 0.22, z + side * 0.24, side * 0.09, side * 0.09, 0.12) }
      if (d.n === 12) { for (const e of [-1, 1]) picture(P, [[e * 0.62 - 0.32, 26.75], [e * 0.62 + 0.32, 26.75], [e * 0.62 + 0.32, 28.2], [e * 0.62, 28.5], [e * 0.62 - 0.32, 28.2]], [0], -0.1, 0); slab(O, P, -side / 2 + 0.05, side / 2 - 0.05, 28.75, 29.15, 0.1) }
    }
  }

  raise(parts, LIFT)
  /** The court's lamps: strongest low down and to the west. The porch has a floodlight of its own. */
  const lamps = (p: V3, n: V3) => p[0] < -11.5 && p[0] > RX - 2 && Math.abs(p[1]) < R + 0.05 && p[2] < 19 + LIFT ? 0.95 : Math.max(0.05, (0.5 - (p[2] - LIFT) * 0.012) * (1 - 0.7 * Math.max(0, n[2])) * (n[0] > 0.5 ? 0.5 : 1))
  const list: Layers = [{ part: W, material: { ...WHITE, floodlight: lamps } }, { part: O, material: { ...ORN, floodlight: lamps } }, { part: AU, material: LEAF }, { part: RF, material: ROOF }, { part: GR, material: GRANITE }, { part: SK, material: SKY }]
  if (fine) list.push({ part: GL, material: GLASS }, { part: BK, material: BRICK }, { part: RO, material: ROBE }, { part: LA, material: LAND }, { part: TL, material: TILE })
  return list
}

/** Ear clipping of a counter-clockwise outline. */
function ears(q: P2[]): [number, number, number][] {
  const id = q.map((_, i) => i), out: [number, number, number][] = [], X = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (id.length > 3) {
    let best = -1, bs = -1
    for (let i = 0; i < id.length; i++) {
      const [a, b, c] = [id[(i + id.length - 1) % id.length], id[i], id[(i + 1) % id.length]], s = X(q[a], q[b], q[c]); if (s < 1e-9) continue
      if (id.some((k) => k !== a && k !== b && k !== c && X(q[a], q[b], q[k]) >= -1e-9 && X(q[b], q[c], q[k]) >= -1e-9 && X(q[c], q[a], q[k]) >= -1e-9)) continue
      const g = s / (Math.hypot(q[a][0] - q[c][0], q[a][1] - q[c][1]) ** 2 + 0.1); if (g > bs) { bs = g; best = i }
    }
    if (best < 0) { id.splice(1, 1); continue }
    out.push([id[(best + id.length - 1) % id.length], id[best], id[(best + 1) % id.length]]); id.splice(best, 1)
  }
  out.push([id[0], id[1], id[2]]); return out
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-lavra-dormition-cathedral', 'Dormition Cathedral', cathedral(fine), fine)
