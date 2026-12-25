/**
 * Molenturm ("Mäuseturm"), Bremen: the light on the mole at the entrance to the old
 * Überseehafen, 1906, rebuilt 1927 after a collision. Relation 3615529, Q1679282.
 * It stands free on the mole head; the mole itself is not part of the model.
 *
 *   bun generators/bremen-molenturm.ts      (kit from bremen-baumwollboerse.ts)
 *
 * Frame: bearing 0; x east, y north. The stair turret is on the south.
 *
 * Sources
 * - Plan and stages: OpenStreetMap relations 3615529 to 3615532, way 270344632 (ODbL facts only).
 * - Heights: LoD2 building model of Bremen, Landesamt GeoInformation Bremen, CC BY 4.0,
 *   https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 * - From above: DOP20 orthophoto 2023, Landesamt GeoInformation Bremen, CC BY 4.0,
 *   https://geodienste.bremen.de/wms_dop20_2023
 * - Dates, stone and the published 12 m: https://de.wikipedia.org/wiki/Molenfeuer_%C3%9Cberseehafen_S%C3%BCd
 * - Photos, https://commons.wikimedia.org/wiki/Category:Molenfeuer_%C3%9Cberseehafen_S%C3%BCd
 *   Badhan.kv, CC BY-SA 4.0:
 *     Molenfeuer Überseehafen Süd.jpg
 *     Molenfeuer Überseehafen Süd (48071).jpg
 *     Molenfeuer Überseehafen Süd (50034).jpg
 *     Molenfeuer Überseehafen Süd (56159).jpg
 *     Molenfeuer Überseehafen Süd (62831).jpg
 *     Molenfeuer Überseehafen Süd (77344).jpg
 *   Raboe001, CC BY-SA 3.0 de:
 *     Bremen 2022 - Molenfeuer Überseehafen Süd - by-RaBoe 192.jpg
 *   Ronald Spiegelberg, CC BY-SA 4.0:
 *     Bremen Molenturm Überseehafen Süd - auch "Mäuseturm".jpg
 *   Ein Dahmer, CC BY-SA 4.0:
 *     Ueberseehafen Sued 0502.jpg
 *     Ueberseehafen Sued 0503.jpg
 *   Romwriter, CC BY-SA 3.0:
 *     Molenfeuer Ueberseehafen Sued 0779.jpg
 *     Bremen Leuchtturm Einfahrt Handelshaefen.jpg
 *   Romwriter, CC BY-SA 3.0 de:
 *     Molenfeuer Überseehafen Süd 0629.jpg
 *     Molenfeuer Überseehafen Süd 0637.jpg
 *     Molenfeuer Überseehafen Süd 0640.jpg
 *   Beroesz, Public domain:
 *     SSA40204uberseestadt.JPG
 *
 * Look-only (Free Art License), not relied on: A.Savin, 2016. An early draft sampled
 * colours from it; stone and green were then set again from the photo of 21 March 2010.
 *
 * State: photos of 4 April 2026: dark green frames, no flagpole (it stood until 2010 or later).
 *
 * Material: rough blocks of brown Porta sandstone, not brick.
 * Measured: radii, turret plan and stage heights (OSM), checked on the photo of
 * 21 March 2010, taken nearly square on and scaled to the published height.
 * Published: 12 m from the mole to the finial. LoD2 has 11.2 m.
 * Estimated: bearings and sizes of the openings, gallery bays and corbels, from the photos.
 * Invented: the pattern of the blocks and which are dark; the railings' lattice is
 * simplified; the punched rim of the lantern roof is plain.
 * Left out: valve wheels, cables, the manhole lid, the electric box, and the tide clock,
 * derrick, benches and railings on the mole.
 *
 * Ground: z = 0 is the lowest map terrain. The map's mole head is uneven by up to a metre,
 * so everything but the foot is lifted by LIFT and the plinth is 0.4 m too tall.
 * Night: the photos show no floodlight; the lamp in the lantern glows green, as the light does.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, face, makeKit, poly, save } from './bremen-baumwollboerse'

const D = Math.PI / 180
const LIFT = 0.4
type Hole = { az: number; w: number; h0: number; h1: number; kind: 'win' | 'door' | 'glazed' }
/** Openings of the shaft and of the watch room, by compass bearing. */
const LOWER: Hole[] = [
  ...[51.5, 97, 326].map((az: number): Hole => ({ az, w: 0.72, h0: 1.13, h1: 2.1, kind: 'win' })),
  { az: 258, w: 0.86, h0: 0.36, h1: 2.15, kind: 'door' },
  ...[1.5, 64, 126, 222, 291].flatMap((az: number): Hole[] => [-5.2, 5.2].map((d: number): Hole => ({ az: az + d, w: 0.22, h0: 4.1, h1: 4.56, kind: 'win' }))),
]
const BAYS = [1.5, 64, 126, 222, 291]
const UPPER: Hole[] = [
  { az: 63, w: 0.66, h0: 5.74, h1: 7.54, kind: 'glazed' },
  ...[24, 7, 350, 331, 310, 293, 276, 238, 104, 121, 142].map((az: number): Hole => ({ az, w: 0.3, h0: 6.36, h1: 7.28, kind: 'win' })),
]
const R0 = 2.18, R1 = 1.845 // shaft and watch room
const Z1 = 5.42, G1 = 5.72, Z2 = 7.8, G2 = 8.33 // heads and gallery floors

function build(detail: boolean) {
  const stone = new Part(), dark = new Part(), green = new Part(), win = new Part(), glass = new Part(), light = new Part()
  const K = makeKit(detail, stone, win, dark), { lathe, box, limb, fbox } = K
  const at = (az: number, r: number, h: number): V3 => [r * Math.sin(az * D), r * Math.cos(az * D), h]
  const norm = (az: number): V3 => [Math.sin(az * D), Math.cos(az * D), 0]
  let seed = 7
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const inTurret = (a: number, m = 0) => { const q = ((a % 360) + 360) % 360; return q > 156 - m && q < 204 + m }

  // ===== round walls with openings ==============================================================
  function drum(r: number, z0: number, z1: number, holes: Hole[], n: number) {
    const half = (h: Hole) => Math.asin(h.w / 2 / r) / D
    const az = new Set<number>(), zs = new Set<number>([z0, z1])
    const edge: number[] = []
    for (const h of holes) for (const k of [-1, 1]) edge.push((((h.az + k * half(h)) % 360) + 360) % 360)
    if (detail) { for (const e of edge) az.add(e); for (const h of holes) { zs.add(h.h0); zs.add(h.h1) } }
    for (let i = 0; i < n; i++) { const a = (360 * i) / n; if (!detail || edge.every((e: number) => Math.abs(((a - e + 540) % 360) - 180) > 2.5)) az.add(a) }
    const A = [...az].sort((p: number, q: number) => p - q), Z = [...zs].sort((p: number, q: number) => p - q)
    for (let i = 0; i < A.length; i++) {
      const a = A[i], b = i + 1 < A.length ? A[i + 1] : A[0] + 360, m = (a + b) / 2
      const cut = detail ? holes.filter((h: Hole) => Math.abs(((m - h.az + 540) % 360) - 180) < half(h)) : []
      for (let k = 0; k + 1 < Z.length; k++) {
        if (cut.some((h: Hole) => Z[k] >= h.h0 - 1e-6 && Z[k + 1] <= h.h1 + 1e-6)) continue
        const u: number[] = [0, 0], q = [at(a, r, Z[k]), at(b, r, Z[k]), at(b, r, Z[k + 1]), at(a, r, Z[k + 1])]
        stone.tri(q[0], q[1], q[2], u, u, u, [norm(a), norm(b), norm(b)]); stone.tri(q[0], q[2], q[3], u, u, u, [norm(a), norm(b), norm(a)])
      }
    }
    for (const h of holes) {
      const w = half(h), a = h.az - w, b = h.az + w, dep = 0.24, inn = (z: number, k: number): V3 => { const p = at(k < 0 ? a : b, r, z), n0 = norm(h.az); return [p[0] - n0[0] * dep, p[1] - n0[1] * dep, z] }
      const N0 = norm(h.az), T0: V3 = [Math.cos(h.az * D), -Math.sin(h.az * D), 0], c = r * Math.cos(w * D)
      const P = (s: number, z: number, d: number): V3 => [N0[0] * (c + d) + T0[0] * s, N0[1] * (c + d) + T0[1] * s, z]
      const pane = (p: Part, s0: number, s1: number, h0: number, h1: number, d: number) => poly(p, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N0)
      const mat = h.kind === 'door' ? green : win, x = h.w / 2
      if (!detail) { const d = r - c + 0.07; pane(mat, -x, x, h.h0, h.h1, d); for (const k of [-1, 1]) poly(mat, [P(k * x, h.h0, 0), P(k * x, h.h0, d), P(k * x, h.h1, d), P(k * x, h.h1, 0)], [T0[0] * k, T0[1] * k, 0]); poly(mat, [P(-x, h.h1, 0), P(x, h.h1, 0), P(x, h.h1, d), P(-x, h.h1, d)], [0, 0, 1]); poly(mat, [P(-x, h.h0, 0), P(x, h.h0, 0), P(x, h.h0, d), P(-x, h.h0, d)], [0, 0, -1]); continue }
      poly(mat, [inn(h.h0, -1), inn(h.h0, 1), inn(h.h1, 1), inn(h.h1, -1)], N0)
      for (const k of [-1, 1]) poly(stone, [at(k < 0 ? a : b, r, h.h0), inn(h.h0, k), inn(h.h1, k), at(k < 0 ? a : b, r, h.h1)], [-T0[0] * k, -T0[1] * k, 0])
      poly(stone, [at(a, r, h.h1), at(b, r, h.h1), inn(h.h1, 1), inn(h.h1, -1)], [0, 0, -1]); poly(h.kind === 'win' ? dark : stone, [at(a, r, h.h0), at(b, r, h.h0), inn(h.h0, 1), inn(h.h0, -1)], [0, 0, 1])
      const f = (s0: number, s1: number, z0a: number, z1a: number, p = dark) => pane(p, s0, s1, z0a, z1a, -dep + 0.06)
      const e = h.w > 0.5 ? 0.07 : 0.035
      f(-x, -x + e, h.h0, h.h1); f(x - e, x, h.h0, h.h1); f(-x + e, x - e, h.h1 - e, h.h1); f(-x + e, x - e, h.h0, h.h0 + e)
      if (h.kind === 'win' && h.w > 0.5) { for (const s of [-0.11, 0.11]) f(s - 0.02, s + 0.02, h.h0 + e, h.h1 - e); for (const t of [1, 2, 3]) { const z = h.h0 + ((h.h1 - h.h0) * t) / 4; f(-x + e, x - e, z - 0.02, z + 0.02) } }
      if (h.kind === 'glazed') f(-x + e, x - e, h.h0 + e, h.h0 + 0.62)
      if (h.kind === 'door') { pane(dark, -x + 0.14, x - 0.14, h.h0 + 0.16, h.h1 - 0.95, -dep + 0.06); pane(dark, -x + 0.14, x - 0.14, h.h1 - 0.82, h.h1 - 0.14, -dep + 0.06) }
    }
  }
  /** A curved block standing proud of a round wall, with chamfered edges. */
  function block(p: Part, a: number, b: number, r: number, z0: number, z1: number, out: number, ch = 0.045) {
    const n = b - a > 14 ? 2 : 1, ca = (ch / r) / D, u: number[] = [0, 0]
    for (let i = 0; i < n; i++) {
      const s = a + ((b - a) * i) / n, t = a + ((b - a) * (i + 1)) / n, si = i === 0 ? s + ca : s, ti = i === n - 1 ? t - ca : t
      const q = [at(si, r + out, z0 + ch), at(ti, r + out, z0 + ch), at(ti, r + out, z1 - ch), at(si, r + out, z1 - ch)], N0 = [norm(si), norm(ti)]
      p.tri(q[0], q[1], q[2], u, u, u, [N0[0], N0[1], N0[1]]); p.tri(q[0], q[2], q[3], u, u, u, [N0[0], N0[1], N0[0]])
      const m = norm((s + t) / 2)
      poly(p, [at(s, r - 0.01, z1), at(t, r - 0.01, z1), q[2], q[3]], [m[0], m[1], 1.2]); poly(p, [at(s, r - 0.01, z0), at(t, r - 0.01, z0), q[1], q[0]], [m[0], m[1], -1.2])
    }
    const T0: V3 = [Math.cos(a * D), -Math.sin(a * D), 0]
    poly(p, [at(a, r - 0.01, z0), at(a, r - 0.01, z1), at(a + ca, r + out, z1 - ch), at(a + ca, r + out, z0 + ch)], [-T0[0], -T0[1], 0])
    const T1: V3 = [Math.cos(b * D), -Math.sin(b * D), 0]
    poly(p, [at(b, r - 0.01, z0), at(b, r - 0.01, z1), at(b - ca, r + out, z1 - ch), at(b - ca, r + out, z0 + ch)], T1)
  }
  /** Courses of rough ashlar, leaving the openings free. */
  function ashlar(r: number, zs: number[], holes: Hole[], skip: (a: number, b: number, z0: number, z1: number) => boolean) {
    for (let k = 0; k + 1 < zs.length; k++) {
      const z0 = zs[k] + 0.018, z1 = zs[k + 1] - 0.018, block0 = rnd() * 20
      const stops = holes.filter((h: Hole) => h.h0 < z1 - 0.03 && h.h1 > z0 + 0.03).map((h: Hole): [number, number] => { const w = Math.asin((h.w / 2 + 0.05) / r) / D; return [h.az - w, h.az + w] })
      let a = block0
      while (a < block0 + 359) {
        let b = Math.min(block0 + 360, a + 13 + rnd() * 15); if (block0 + 360 - b < 8) b = block0 + 360
        let parts: [number, number][] = [[a, b]]
        for (const [s, e] of stops) for (const o of [-360, 0, 360]) parts = parts.flatMap(([p, q]: [number, number]): [number, number][] => (e + o <= p || s + o >= q ? [[p, q]] : ([[p, s + o], [e + o, q]] as [number, number][]).filter(([x, y]: [number, number]) => y - x > 3.5)))
        const dk = rnd() < 0.17
        for (const [p, q] of parts) if (!skip(p, q, z0, z1)) block(dk ? dark : stone, p + 0.35, q - 0.35, r, z0, z1, 0.055 + rnd() * 0.03)
        a = b
      }
    }
  }

  const NS = detail ? 40 : 18
  // ===== shaft ====================================================================================
  lathe(stone, 0, 0, [[2.3, 0], [2.3, 0.3], [R0 - 0.02, 0.37]], NS, { top: false })
  drum(R0, 0.3, Z1 - 0.3, LOWER, detail ? 36 : 18)
  const mid = [0.37, 0.74, 1.13, 1.5, 1.78, 2.1, 2.5, 2.82, 3.24, 3.56, 3.9, 4.1, 4.56, 4.9, 5.12]
  if (detail) ashlar(R0, mid, LOWER, (a: number, b: number, _: number, z1: number) => z1 > 3.1 && (inTurret(a, 1) || inTurret(b, 1)))
  // black sills
  const sill = (h: Hole, r: number, w: number, dz: number) => { const a = Math.asin(w / 2 / r) / D; block(dark, h.az - a, h.az + a, r, h.h0 - dz, h.h0 - 0.02, 0.14, 0.02) }
  if (detail) {
    for (const h of LOWER) if (h.kind === 'win' && h.w > 0.5) sill(h, R0, 1.05, 0.2)
    for (const az of BAYS) sill({ az, w: 0, h0: 4.1, h1: 0, kind: 'win' }, R0, 0.84, 0.22)
    for (const h of UPPER) if (h.kind === 'win') sill(h, R1, 0.5, 0.22)
    block(stone, 258 - 14, 258 + 14, R0, 0, 0.34, 0.45, 0.03)
  }

  // ===== lower gallery ==============================================================================
  lathe(stone, 0, 0, detail ? [[R0, 5.1], [2.26, 5.2], [2.3, 5.36], [2.42, 5.42], [2.46, 5.6]] : [[R0, 5.1], [2.3, 5.36], [2.46, 5.6]], NS, { top: false })
  lathe(dark, 0, 0, [[2.46, 5.6], [2.49, 5.62], [2.49, 5.68], [1.7, G1]], NS, { top: false, bottom: false })
  /** A gallery bay on two corbels. */
  const RB = 2.7, BW = 0.56
  const local = (az: number) => { const n0 = norm(az), t: V3 = [Math.cos(az * D), -Math.sin(az * D), 0]; return face([n0[0] * 2.2 + t[0] * -1, n0[1] * 2.2 + t[1] * -1], [n0[0] * 2.2, n0[1] * 2.2]) }
  for (const az of BAYS) {
    // face() turns its normal to the right of travel: run it the way that points outward
    const f0 = local(az), n0 = norm(az), F = f0.N[0] * n0[0] + f0.N[1] * n0[1] > 0 ? f0 : face(f0.b, f0.a), s = F === f0 ? 1 : 0
    fbox(stone, F, s - BW - 0.06, s + BW + 0.06, 5.36, 5.6, 0, RB - 2.2 + 0.06, 'kt')
    fbox(dark, F, s - BW - 0.09, s + BW + 0.09, 5.6, 5.69, 0, RB - 2.2 + 0.09, 'k')
    if (detail) for (const k of [-1, 1]) { const c = s + k * 0.36; fbox(stone, F, c - 0.1, c + 0.1, 5.2, 5.36, -0.1, 0.42, 'kt'); fbox(stone, F, c - 0.1, c + 0.1, 5.04, 5.2, -0.1, 0.24, 'kt') }
  }
  /** Railing along a path of plan points. */
  function railing(path: XY[], z: number, h: number, step: number, post: (i: number) => boolean, w: number, lattice: (i: number) => boolean) {
    for (let i = 0; i + 1 < path.length; i++) {
      const [a, b] = [path[i], path[i + 1]], F0 = face(a, b), L = F0.L
      if (L < 0.02) continue
      fbox(green, F0, -w / 2, L + w / 2, z + h - w, z + h, -w / 2, w / 2, 'lr'); fbox(green, F0, 0, L, z + 0.1, z + 0.1 + w * 0.7, -w * 0.35, w * 0.35, 'lr')
      if (detail) {
        fbox(green, F0, 0, L, z + h - 0.2, z + h - 0.17, -0.015, 0.015, 'lr')
        const n = Math.max(1, Math.round(L / step))
        for (let k = 1; k < n; k++) { const s = (L * k) / n; fbox(green, F0, s - 0.013, s + 0.013, z + 0.14, z + h - w, -0.013, 0.013, 'tb') }
        if (lattice(i)) for (let y = 0; y < 3; y++) for (const g of [0, 1]) { const s0 = 0.12, s1 = Math.min(L - 0.12, 0.36), y0 = z + 0.18 + y * 0.17; for (const o of L > 0.8 ? [0, L - s0 - s1] : [0]) limb(green, F0.P(o + (g ? s0 : s1), y0, 0), F0.P(o + (g ? s1 : s0), y0 + 0.17, 0), 0.014, 0.014, 3) }
      }
    }
    path.forEach(([x, y]: XY, i: number) => { if (post(i)) { const v = detail ? 0.032 : 0.05; box(green, x - v, x + v, y - v, y + v, z, z + h + (detail ? 0.03 : 0), 'b'); if (detail) lathe(green, x, y, [[0.02, z + h + 0.03], [0.045, z + h + 0.08], [0.0, z + h + 0.15]], 6, { top: false }) } })
  }
  const xy = (az: number, r: number): XY => [r * Math.sin(az * D), r * Math.cos(az * D)]
  {
    const RG = 2.4, wB = Math.asin(BW / RG) / D, wO = Math.atan(BW / RB) / D, RO = Math.hypot(BW, RB), pts: XY[] = [], bay: boolean[] = [], lat: boolean[] = []
    const add = (p: XY, b: boolean, l = false) => { pts.push(p); bay.push(b); lat.push(l) }
    const S = [...BAYS].sort((p: number, q: number) => ((p + 156) % 360) - ((q + 156) % 360)), seq: number[] = []
    let a = 204 // from the turret's west side round by the north to its east side
    for (const b of S.map((v: number) => (v < 204 ? v + 360 : v))) seq.push(b)
    for (const b of [...seq, 516 + 1e6]) {
      const end = b > 1e5 ? 516 : b - wB, st = detail ? 7 : 16, n = Math.max(1, Math.round((end - a) / st))
      for (let i = 0; i <= n; i++) add(xy(a + ((end - a) * i) / n, RG), i === n && b < 1e5)
      if (b < 1e5) { add(xy(b - wO, RO), true, true); add(xy(b + wO, RO), true, false); a = b + wB; bay[bay.length - 1] = true }
    }
    railing(pts, G1 - 0.02, 0.86, 0.125, (i: number) => (detail ? bay[i] : bay[i] || i % 2 === 0), detail ? 0.05 : 0.09, (i: number) => lat[i])
  }

  // ===== watch room and upper gallery =================================================================
  drum(R1, G1 - 0.05, Z2 + 0.05, UPPER, detail ? 32 : 16)
  if (detail) ashlar(R1, [5.76, 6.04, 6.36, 6.68, 6.98, 7.28, 7.54, Z2], UPPER, (a: number, b: number) => inTurret(a, 8) || inTurret(b, 8))
  lathe(stone, 0, 0, detail ? [[R1, 7.78], [1.93, 7.84], [1.95, 7.9], [2.02, 7.94], [2.02, 8.03], [1.86, 8.08]] : [[R1, 7.78], [2.02, 7.92], [2.02, 8.06]], NS, { top: false })
  lathe(dark, 0, 0, detail ? [[1.86, 8.08], [1.8, 8.12], [1.8, 8.28], [0.9, G2]] : [[2.02, 8.06], [1.8, 8.28], [0.9, G2]], NS, { top: false })
  {
    const n = detail ? 36 : 14, pts = Array.from({ length: n + 1 }, (_: unknown, i: number) => xy(214 + (292 * i) / n, 1.71))
    railing(pts, G2 - 0.05, 0.88, 0.17, (i: number) => (detail ? i % 6 === 0 : true), detail ? 0.05 : 0.08, () => false)
  }

  // ===== lantern ======================================================================================
  const NL = detail ? 24 : 12, RL = 0.96
  lathe(green, 0, 0, detail ? [[1.0, G2 - 0.05], [1.0, 8.42], [RL, 8.45], [RL, 9.46], [1.0, 9.48], [1.0, 9.55], [0.6, 9.56]] : [[RL, G2 - 0.05], [RL, 9.54], [0.6, 9.56]], NL, { top: true })
  lathe(glass, 0, 0, [[0.92, 9.55], [0.92, 10.28]], NL, { top: false })
  lathe(light, 0, 0, [[0.16, 9.56], [0.16, 9.98], [0.22, 9.99], [0.02, 10.14]], detail ? 12 : 8, { top: false })
  if (detail) lathe(green, 0, 0, [[0.24, 9.55], [0.24, 9.62], [0.0, 9.63]], 12, { top: false })
  { // the zigzag of glazing bars
    const n = detail ? 7 : 5
    for (let i = 0; i < n; i++) { const a = (360 * i) / n, b = a + 180 / n; for (const [p, q] of [[a, b], [a + 360 / n, b]]) limb(green, at(p, 0.95, 9.55), at(q, 0.95, 10.29), detail ? 0.028 : 0.045, detail ? 0.028 : 0.045, 4) }
  }
  lathe(green, 0, 0, detail ? [[0.9, 10.26], [1.02, 10.26], [1.06, 10.36], [1.2, 10.4], [1.2, 10.45], [0.98, 10.47], [0.62, 10.8], [0.3, 11.12], [0.17, 11.26], [0.19, 11.3], [0.1, 11.34], [0.1, 11.4], [0.13, 11.42], [0.08, 11.47], [0.15, 11.56], [0.165, 11.64], [0.13, 11.73], [0.05, 11.79], [0.045, 11.86], [0.015, 11.88], [0.01, 12.0]]
    : [[0.9, 10.26], [1.2, 10.42], [0.98, 10.48], [0.17, 11.26], [0.1, 11.42], [0.18, 11.62], [0.07, 11.78], [0.02, 12.0]], NL, { top: false })
  lathe(green, 0, 0, [[0.9, 10.26], [0.02, 10.25]], NL, { top: false }) // the lantern's ceiling, seen from below
  if (detail) {
    // the hoops round the eaves on eight brackets
    const N = 32
    for (const [r, z] of [[1.2, 10.5], [1.25, 10.61], [1.3, 10.72]]) for (let i = 0; i < N; i++) limb(green, at((360 * i) / N, r, z), at((360 * (i + 1)) / N, r, z), 0.013, 0.013, 3)
    for (let i = 0; i < 8; i++) limb(green, at(i * 45 + 20, 1.12, 10.42), at(i * 45 + 20, 1.32, 10.76), 0.024, 0.024, 4)
    // door in the drum
    block(green, 62, 92, RL, 8.5, 9.36, 0.05, 0.02)
  }

  // ===== stair turret =================================================================================
  const T: XY[] = [[-0.95, -1.2], [-0.95, -1.87], [-0.67, -2.54], [0, -2.82], [0.67, -2.54], [0.95, -1.87], [0.95, -1.2]], NF = T.length - 1
  const ring = (g: number, z: number): V3[] => T.map(([x, y]: XY): V3 => [x + Math.sign(x) * g, y < -1.3 ? y - g : y, z])
  const faceOut = (i: number): V3 => { const f = face(T[i], T[i + 1]); return f.N }
  const skirt = (p: Part, lo: V3[], hi: V3[], tilt = 0) => { for (let i = 0; i < NF; i++) { const n0 = faceOut(i); poly(p, [lo[i], lo[i + 1], hi[i + 1], hi[i]], [n0[0], n0[1], tilt]) } }
  const holesT: { i: number; s: number; w: number; h0: number; h1: number }[] = [{ i: 2, s: 0.4, w: 0.2, h0: 8.42, h1: 8.75 }, { i: 3, s: 0.3, w: 0.2, h0: 8.42, h1: 8.75 }, { i: 2, s: 0.36, w: 0.27, h0: 6.3, h1: 7.25 }, { i: 1, s: 0.36, w: 0.17, h0: 8.42, h1: 8.75 }]
  // the corbel, a cut block of granite tapering to a point
  { const tip: V3 = [0, -2.12, 2.72], lo = ring(0.05, 3.42), hi = ring(0.05, 3.56); for (let i = 0; i < NF; i++) { const n0 = faceOut(i); poly(stone, [tip, lo[i], lo[i + 1]], [n0[0], n0[1], -1]) } skirt(stone, lo, hi) }
  skirt(stone, ring(0, 3.56), ring(0, 9.02))
  { const u = ring(0.05, 3.56), v = ring(0, 3.56); for (let i = 0; i < NF; i++) poly(stone, [v[i], v[i + 1], u[i + 1], u[i]], [0, 0, 1]) }
  { const a = ring(0, 7.84), b = ring(0.13, 7.92), c = ring(0.13, 8.02), d = ring(0, 8.08); skirt(stone, a, b, -1); skirt(stone, b, c); skirt(stone, c, d, 1) }
  { const a = ring(0.08, 9.0), b = ring(0.08, 9.1), nb: V3[] = [[-1.03, -1.05, 9.1], [1.03, -1.05, 9.1]]; skirt(dark, a, b); poly(dark, [...b, nb[1], nb[0]].map((p: V3): V3 => [p[0], p[1], p[2]]), [0, 0, 1]); poly(dark, [...a, [1.03, -1.05, 9.0] as V3, [-1.03, -1.05, 9.0] as V3], [0, 0, -1]); poly(dark, [[-1.03, -1.2, 9.0], [-1.03, -1.05, 9.0], [-1.03, -1.05, 9.1], [-1.03, -1.2, 9.1]], [-1, 0, 0]); poly(dark, [[1.03, -1.2, 9.0], [1.03, -1.05, 9.0], [1.03, -1.05, 9.1], [1.03, -1.2, 9.1]], [1, 0, 0]); poly(dark, [[-1.03, -1.05, 9.0], [1.03, -1.05, 9.0], [1.03, -1.05, 9.1], [-1.03, -1.05, 9.1]], [0, 1, 0]) }
  poly(stone, [[-0.95, -1.2, 8.1], [0.95, -1.2, 8.1], [0.95, -1.2, 9.02], [-0.95, -1.2, 9.02]], [0, 1, 0])
  // the hatch from the turret onto the upper gallery
  box(green, -0.36, 0.42, -1.2, -0.98, G2 - 0.1, 9.16, 's'); box(dark, -0.46, 0.52, -1.24, -0.88, 9.16, 9.24, '')
  // chimney
  box(stone, 0.4, 0.86, -2.02, -1.56, 9.05, 10.08, 'b')
  box(dark, 0.36, 0.9, -2.06, -1.52, 10.08, 10.2, ''); if (detail) box(dark, 0.46, 0.8, -1.96, -1.62, 10.2, 10.28, 'b')
  for (const h of holesT) {
    const F = face(T[h.i], T[h.i + 1]), a = h.s - h.w / 2, b = h.s + h.w / 2
    fbox(win, F, a, b, h.h0, h.h1, 0, detail ? 0.05 : 0.07, 'k')
    if (detail) fbox(dark, F, a - 0.1, b + 0.1, h.h0 - 0.14, h.h0 - 0.01, 0, 0.12, 'k')
  }
  if (detail) {
    // ashlar on the turret's flat faces
    const zt = [3.58, 3.95, 4.3, 4.58, 4.95, 5.3, 5.62, 5.98, 6.3, 6.66, 6.95, 7.25, 7.55, 7.82], zu = [8.1, 8.42, 8.75, 8.98]
    const rows = [...zt.slice(0, -1).map((z: number, k: number): XY => [z, zt[k + 1]]), ...zu.slice(0, -1).map((z: number, k: number): XY => [z, zu[k + 1]])]
    for (let i = 0; i < NF; i++) {
      const F = face(T[i], T[i + 1]), L = F.L, s0 = i === 0 ? 0.0 : 0.02, s1 = L - 0.02
      const lim = (z: number): XY => (i === 0 ? [z < 5.1 ? 0.95 : 0.5, s1] : i === NF - 1 ? [s0, L - (z < 5.1 ? 0.95 : 0.5)] : [s0, s1])
      for (const [z0, z1] of rows) {
        const [lo, hi] = lim(z0); if (hi - lo < 0.1) continue
        const n = Math.max(1, Math.round((hi - lo) / 0.4)), j = n > 1 ? (rnd() - 0.5) * 0.22 : 0
        for (let k = 0; k < n; k++) {
          let a = lo + ((hi - lo) * k) / n + (k ? j : 0) + 0.012, b = lo + ((hi - lo) * (k + 1)) / n + (k < n - 1 ? j : 0) - 0.012
          const cut = holesT.filter((h: { i: number; s: number; w: number; h0: number; h1: number }) => h.i === i && h.h0 - 0.13 < z1 - 0.03 && h.h1 > z0 + 0.03 && h.s + h.w / 2 + 0.03 > a && h.s - h.w / 2 - 0.03 < b)
          const segs: XY[] = []
          for (const h of cut.sort((p: { s: number }, q: { s: number }) => p.s - q.s)) { segs.push([a, h.s - h.w / 2 - 0.13]); a = h.s + h.w / 2 + 0.13 }
          segs.push([a, b])
          const dk = rnd() < 0.17 && !cut.length, p = dk ? dark : stone, o = 0.055 + rnd() * 0.025, c = 0.035
          for (const [u, v] of segs) {
            if (v - u < 0.09) continue
            const y0 = z0 + 0.015, y1 = z1 - 0.015, B = [F.P(u, y0, 0), F.P(v, y0, 0), F.P(v, y1, 0), F.P(u, y1, 0)], C = [F.P(u + c, y0 + c, o), F.P(v - c, y0 + c, o), F.P(v - c, y1 - c, o), F.P(u + c, y1 - c, o)]
            poly(p, C, F.N)
            const O: V3[] = [[0, 0, -1], [F.t[0], F.t[1], 0], [0, 0, 1], [-F.t[0], -F.t[1], 0]]
            for (let q = 0; q < 4; q++) poly(p, [B[q], B[(q + 1) % 4], C[(q + 1) % 4], C[q]], O[q])
          }
        }
      }
    }
    // lamp on an arm at the turret, and the green pipe on the north side
    limb(green, [0.2, -2.6, 4.75], [0.2, -3.22, 4.8], 0.025, 0.025, 5); lathe(dark, 0.2, -3.22, [[0.2, 4.58], [0.17, 4.68], [0.06, 4.74], [0.05, 4.86], [0, 4.87]], 10, { top: false, bottom: true })
    limb(green, at(17, 2.56, 3.05), at(17, 2.56, 6.75), 0.035, 0.035, 6); limb(green, at(17, 2.56, 3.05), at(17, 2.16, 3.05), 0.03, 0.03, 5)
  }

  // the map's ground humps up under the mole head: lift everything but the foot, so the plinth stays in sight
  for (const p of [stone, dark, green, win, glass, light]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT

  const M = (part: Part, material: MaterialSpec) => ({ part, material })
  return [M(stone, finish('sandstone-brown', 0x74604e)), M(dark, finish('sandstone-sooty', 0x5e5349)), M(green, finish('beacon-green', 0x408975)), M(win, PALETTE.window), M(light, finish('neon-green', 0x4fc58a)), M(glass, { ...PALETTE.glass, opacity: 0.3, doubleSided: true })]
}

if (import.meta.main) await save('bremen-molenturm', build)
