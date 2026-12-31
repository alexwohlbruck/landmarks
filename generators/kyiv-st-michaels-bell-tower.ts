/**
 * Bell tower and gate of St Michael's Golden-Domed Monastery, Kyiv: three blue and white tiers under a gilded dome,
 * blown up in the 1930s and rebuilt in 1997-98. Coarse and detail model from one set of measures; the dome and wall
 * helpers come from kyiv-saint-sophia-cathedral.ts.
 *
 * Frame: origin at the centroid of the OSM outline, 30.5218555 E 50.4556245 N. The gate runs from the square (compass
 * 222) to the monastery court (compass 42), so bearing is 42.3 and in the code +y looks into the court, -y to the square,
 * +x to the south-east. Heights in the code are over the gate's floor; LIFT is added at the end.
 *
 * LIFT 2: the ground the map draws under the model (Mapterhorn, tools/terrain.ts check) falls from 1.5 to 2.2 m over y = 0
 * on the court side to -0.1 to 0.4 m on the square; photos show both level with the gate. The floor stands at the court's
 * ground, so the gate is open there, and 1.6 to 2.1 m of plain granite foot show under it towards the square.
 *
 * Plan: OSM way/514344711 and its parts (ODbL), measured to the decimetre: base 18.2 by 11.8 m with a 12.8 m deep middle,
 * second tier 11.2 m, third 9.5 m square, dome 9.3 m across. OSM's heights (49 m) were not used.
 * Published: 48.28 m to the tip of the cross (https://en.wikipedia.org/wiki/St._Michael%27s_Golden-Domed_Monastery).
 * Measured from photos: cameras fitted to three of them (3 px left over at 1500 px), once free (46.4 to 46.8 m high) and
 * once held at the published height with a better fit; the heights here are from the second: main eave 10.6, second
 * 22.8, third 29.1, ball 45.3 m. The dome, lantern and bulbs were set after the drone view, which looks at them level;
 * its camera is the one fitted to the cathedral. A man in the gate comes out about 1.7 m tall.
 * Estimated: reliefs and reveals (0.05 to 0.75 m), the short sides of the base (seen only at a slant: plain wall between
 * piers). Simplified: painted icons and saints to coloured figures, stucco to rosettes. Invented: one bell in each
 * opening (the real ones hang in rows behind), the time on the clocks, the grey of the passage (it is painted with saints).
 * Left out: notice boards, flag, plaque, floodlights on the ledges, tile pattern of the dome. The monastery's painted
 * walls and the houses on both sides stand on their own and are not part of the model.
 *
 * Night: walls and gold are floodlit, windows dark (night photo of the square), so the panes are named glass.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - Bell Tower of St. Michael's Golden-Domed Monastery, Kiev (43398514031).jpg, Andrew Milligan sumo, CC BY 2.0 (2018, square)
 *  - Дзвіниця Михайлівського Золотоверхого монастиря.jpg and ...монастиря1.jpg, Мандрівниця, CC BY-SA 4.0 (2024, court)
 *  - Дзвіниця Михайлівського монастиря, Київ.jpg, Alina Vozna, CC BY-SA 4.0 (2016, court)
 *  - Михайлівський Золотоверхий монастир з висоти.jpg, Ryzhkov Oleksandr, CC BY-SA 4.0 (2022, from the air)
 *  - Брама дзвіниці 01.jpg, Мандрівниця, CC BY-SA 4.0 (2024, inside the gate)
 *  - Михайлівський Золотоверхий монастир в ночі.jpg, Сергієнко Олексій, CC BY-SA 4.0 (night)
 * Architect of the rebuilding: https://uk.wikipedia.org/wiki/Лосицький_Юрій_Георгійович
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { block, box, curve, domeCross, lathe, mould, on, plane, plate, raise, save, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 2 // the gate's floor over y = 0, for the slope in the map's ground (see the header)
const WALL = finish('plaster-blue', 0x90c0ea), TRIM = finish('plaster-trim', 0xfbf8f2), ROOF = finish('roof-green', 0x5f9a78, 0.6)
const GOLD = finish('gold-leaf', 0xe3b04a, 0.26, 1), GRANITE = finish('granite-grey', 0x9a9797), IRON = finish('iron-dark', 0x34302f)
const RED = finish('ornament-red', 0xb4553f), GREEN = finish('ornament-green', 0x4b8f7a), ICON = finish('icon-ochre', 0xe0bd74), PAINT = finish('icon-pale', 0xcfc6b4), BAR = finish('sash-brown', 0x6e332c)

type P2 = [number, number]
const rad = (d: number) => (d * Math.PI) / 180
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function ears(poly: P2[]): [P2, P2, P2][] {
  const ar = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), out: [P2, P2, P2][] = []
  let q = [...poly]
  while (q.length > 3) {
    let k = q.findIndex((b, i) => { const a = q[(i + q.length - 1) % q.length], c = q[(i + 1) % q.length]; return ar(a, b, c) > 1e-9 && !q.some((t) => t !== a && t !== b && t !== c && ar(a, b, t) > -1e-9 && ar(b, c, t) > -1e-9 && ar(c, a, t) > -1e-9) })
    if (k < 0) k = 0
    out.push([q[(k + q.length - 1) % q.length], q[k], q[(k + 1) % q.length]]); q = q.filter((_, i) => i !== k)
  }
  return [...out, q as [P2, P2, P2]]
}
/** The four quarters of a plan from the corners of its first one (from the +x side round to the +y side). */
const quarters = (q: P2[]): P2[] => { const m = [...q].reverse(); return [...q, ...m.map(([x, y]) => [-x, y] as P2), ...q.map(([x, y]) => [-x, -y] as P2), ...m.map(([x, y]) => [x, -y] as P2)] }

export function tower(fine: boolean) {
  const W = new Part(), T = new Part(), R = new Part(), AU = new Part(), GL = new Part(), G = new Part()
  const FE = fine ? new Part() : GL, OR = new Part(), OG = new Part(), IC = fine ? new Part() : AU, PA = fine ? new Part() : T, SB = fine ? new Part() : GL
  const shift = (P: Plane, u: number, d = 0): Plane => ({ ...P, o: on(P, u, 0, d) })
  /** The face of a tier or of the base that looks to -y, +x, +y or -x (k = 0 to 3), u measured from its middle. */
  const side = (k: number, d: number): Plane => { const a = rad(90 * k - 90), n: V3 = [Math.round(Math.cos(a)), Math.round(Math.sin(a)), 0]; return { o: [n[0] * d, n[1] * d, 0], u: [-n[1], n[0], 0], n } }
  const lid = (p: Part, ring: P2[], z: number) => { for (const t of ears(ring)) p.tri(...(t.map(([x, y]) => [x, y, z]) as [V3, V3, V3])) }
  const strip = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number) => (fine ? block(p, P, u0, u1, z0, z1, 0, d) : p.quad(on(P, u0, z0, 0.07), on(P, u1, z0, 0.07), on(P, u1, z1, 0.07), on(P, u0, z1, 0.07)))
  const star = (p: Part, P: Plane, u: number, z: number, r: number, k: number, d: number, inner = 0.87, sq = 1, turn = Math.PI / 2) => {
    const c = on(P, u, z, d), q = range(k * 2).map((i) => { const a = turn + (i * Math.PI) / k, s = i % 2 ? r * inner : r; return { v: on(P, u + s * Math.cos(a), z + s * sq * Math.sin(a), 0.005), m: [P.n[0] * 0.7 + P.u[0] * 0.7 * Math.cos(a), P.n[1] * 0.7 + P.u[1] * 0.7 * Math.cos(a), 0.7 * Math.sin(a)] as V3 } })
    q.forEach((a, i) => { const b = q[(i + 1) % q.length]; p.tri(c, a.v, b.v, undefined, undefined, undefined, [P.n, a.m, b.m]) })
  }
  const arch = (u: number, w: number, z0: number, z1: number, n = fine ? 8 : 3): P2[] => [[u - w / 2, z0], [u + w / 2, z0], ...range(n + 1).map((i) => { const a = (i * Math.PI) / n; return [u + (w / 2) * Math.cos(a), z1 - w / 2 + (w / 2) * Math.sin(a)] as P2 })]
  const fill = (p: Part, P: Plane, poly: P2[], d: number) => { for (const t of ears(poly)) p.tri(...(t.map(([u, z]) => on(P, u, z, d)) as [V3, V3, V3])) }

  // ---- the ground tier. Outline with its piers, first quarter
  const X = 9, Y = 5.75, CX = 5.75, CY = 6.25
  const full: P2[] = [[X, 4.8], [X + 0.12, 4.8], [X + 0.12, Y + 0.12], [8.05, Y + 0.12], [8.05, Y], [CX + 0.12, Y], [CX + 0.12, CY + 0.17], [4.72, CY + 0.17], [4.72, CY], [3.5, CY], [3.5, CY + 0.1]]
  const plain: P2[] = [[X, Y], [CX, Y], [CX, CY]], plan = quarters(fine ? full : plain), ring = (o: number, z: number, pl = plan): V3[] => {
    const n = pl.length; return pl.map((c, i) => { const a = pl[(i + n - 1) % n], b = pl[(i + 1) % n], e = (s: P2, t: P2) => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]); return [(t[1] - s[1]) / l, -(t[0] - s[0]) / l] }, m = e(a, c), k = e(c, b), d = 1 + m[0] * k[0] + m[1] * k[1]; return [c[0] + ((m[0] + k[0]) * o) / d, c[1] + ((m[1] + k[1]) * o) / d, z] })
  }
  const GW = 1.25, GT = 3.4 // the gate: half its width, its crown
  { // granite foot, cut by the passage
    const pl = ring(0.07, 0).map((v) => [v[0], v[1]] as P2), n = pl.length
    for (let i = 0; i < n; i++) {
      const a = pl[i], b = pl[(i + 1) % n], q = (x0: P2, x1: P2, z1: number) => { G.quad([...x0, -LIFT], [...x1, -LIFT], [...x1, z1], [...x0, z1]) }
      if (Math.abs(a[1] - b[1]) < 1e-6 && a[0] * b[0] < 0) { const s = Math.sign(b[0] - a[0]), l: P2 = [-GW * s, a[1]], r: P2 = [GW * s, a[1]]; q(a, l, 0.44); q(l, r, 0); q(r, b, 0.44); if (fine) for (const [x, e] of [[-GW, 1], [GW, -1]] as const) { const y0 = a[1], y1 = Math.sign(y0) * CY, h: V3[] = [[x, y0, 0], [x, y1, 0], [x, y1, 0.44], [x, y0, 0.44]]; e * y0 < 0 ? G.quad(h[0], h[1], h[2], h[3]) : G.quad(h[1], h[0], h[3], h[2]) } }
      else q(a, b, 0.44)
      const c = plan[i], d = plan[(i + 1) % n]; if (!(Math.abs(a[1] - b[1]) < 1e-6 && a[0] * b[0] < 0)) G.quad([...a, 0.44], [...b, 0.44], [...d, 0.44], [...c, 0.44])
      else for (const [u, v, w, x] of [[a, [-GW * Math.sign(b[0] - a[0]), a[1]], [-GW * Math.sign(b[0] - a[0]), c[1]], c], [[GW * Math.sign(b[0] - a[0]), a[1]], b, d, [GW * Math.sign(b[0] - a[0]), d[1]]]] as P2[][]) G.quad([...u, 0.44], [...v, 0.44], [...w, 0.44], [...x, 0.44])
    }
    // the passage's floor, walls and vault right through
    G.quad([-GW, -CY - 0.17, 0], [GW, -CY - 0.17, 0], [GW, CY + 0.17, 0], [-GW, CY + 0.17, 0])
    const sec = arch(0, GW * 2, 0, GT), y0 = CY + (fine ? 0.1 : 0)
    if (fine) for (let i = 1; i < sec.length; i++) { const a = sec[i], b = sec[(i + 1) % sec.length]; G.quad([a[0], y0, a[1]], [a[0], -y0, a[1]], [b[0], -y0, b[1]], [b[0], y0, b[1]]) }
  }
  const window2 = (u: number, z0: number, z1: number): Hole => ({ u, w: 0.85, sill: z0, top: z1, head: 'low', fill: GL, depth: 0.25, frame: fine ? { w: 0.12, out: 0.07, part: SB } : undefined, bars: fine ? { v: 1, h: 2, part: SB } : undefined })
  for (const k of [0, 2]) {
    const P = side(k, CY), Q = side(k, Y), F = shift(P, 0, fine ? 0.1 : 0), H = 9.7
    // blue walls beside the gate's front, wings behind; two small windows on the left wing towards the square
    for (const s of [-1, 1]) {
      const a = s < 0 ? -CX : 3.5, b = s < 0 ? -3.5 : CX; wall(W, P, a, b, 0.44, H, [], fine)
      const c = s < 0 ? -X : CX, d = s < 0 ? -CX : X, h = k === 0 && s < 0
      if (h && fine) { wall(W, Q, c, d, 0.44, 3.6, [window2(-7.35, 1.45, 2.8)], fine); wall(W, Q, c, d, 3.6, H, [window2(-7.35, 4.35, 5.65)], fine) }
      else { wall(W, Q, c, d, 0.44, H, [], fine); if (h) for (const [z0, z1] of [[1.45, 2.8], [4.35, 5.65]]) GL.quad(on(Q, -7.75, z0, 0.07), on(Q, -6.95, z0, 0.07), on(Q, -6.95, z1, 0.07), on(Q, -7.75, z1, 0.07)) }
      const e = side(s < 0 ? (k + 3) % 4 : (k + 1) % 4, CX); const u = (y: number) => (on(e, 1, 0)[1] - on(e, 0, 0)[1]) * y, y0 = u(P.n[1] * Y), y1 = u(P.n[1] * CY); wall(W, e, Math.min(y0, y1), Math.max(y0, y1), 0.44, H, [], fine)
    }
    // the white front with its gate
    wall(T, F, -3.5, 3.5, 0.44, H, fine ? [{ u: 0, w: 2 * GW, sill: 0.44, top: GT, depth: 0 }] : [], fine, 8)
    if (fine) {
      for (const s of [-1, 1]) { const q = [on(F, 3.5 * s, 0.44, -0.1), on(F, 3.5 * s, 0.44), on(F, 3.5 * s, H), on(F, 3.5 * s, H, -0.1)]; s < 0 ? T.quad(q[0], q[1], q[2], q[3]) : T.quad(q[1], q[0], q[3], q[2]) }
      // square surround of the gate, its arched moulding and lintel
      plate(T, F, [[-2.02, 0.02], [-1.72, 0.02], [-1.72, 3.98], [1.72, 3.98], [1.72, 0.02], [2.02, 0.02], [2.02, 4.28], [-2.02, 4.28]], 0, 0.13)
      block(T, F, -2.12, 2.12, 4.2, 4.34, 0, 0.24)
      const o = arch(0, 2 * GW + 0.44, 0.44, GT + 0.22), i0 = arch(0, 2 * GW, 0.44, GT); plate(T, F, [...o.slice(1), o[0], i0[0], ...[...i0.slice(1)].reverse()], 0, 0.12)
      // stone courses drawn in the plaster, and the fan of voussoirs over the gate
      const stone = (q: P2[]) => { const c = q.reduce((s, v) => [s[0] + v[0] / q.length, s[1] + v[1] / q.length] as P2, [0, 0] as P2), g = 0.05, v = q.map(([a, b]) => [a - Math.sign(a - c[0]) * g, b - Math.sign(b - c[1]) * g] as P2); plate(T, F, v, 0, 0.1) }
      const ends = [2.05, 1.55, 1.02, 0.5], foot = [1.95, 1.36, 0.88, 0.32]
      for (let r = 0; r < 13; r++) {
        const h = 3.96 / 8, z0 = r < 8 ? 0.44 + r * h : 4.4 + (r - 8) * 0.5, z1 = r < 8 ? z0 + h : z0 + 0.5, e = r < 8 ? 2.12 : r < 12 ? ends[r - 8] : 0
        for (const s of [-1, 1]) { const cut = [3.48]; for (let u = 3.48 - (r % 2 ? 1.05 : 0.65); u > e + 0.3; u -= 0.95) cut.push(u); cut.push(e); for (let j = 0; j + 1 < cut.length; j++) stone([[s * cut[j], z0], [s * cut[j + 1], z0], [s * cut[j + 1], z1], [s * cut[j], z1]]) }
      }
      stone([[-foot[3], 4.4], [foot[3], 4.4], [ends[3], 6.4], [-ends[3], 6.4]])
      for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const zt = 4.9 + j * 0.5, m = foot[j + 1] + ((ends[j + 1] - foot[j + 1]) * (zt - 4.4)) / (zt + 0.5 - 4.4); stone([[s * foot[j], 4.4], [s * foot[j + 1], 4.4], [s * m, zt], [s * ends[j], zt]]) }
      block(T, F, -3.55, 3.55, 7.32, 7.5, 0, 0.1); block(T, F, -3.65, 3.65, 7.5, 7.68, 0, 0.22); block(T, F, -3.72, 3.72, 7.68, 7.78, 0, 0.32)
    } else { T.quad(on(F, -3.72, 7.4, 0.1), on(F, 3.72, 7.4, 0.1), on(F, 3.72, 7.78, 0.3), on(F, -3.72, 7.78, 0.3)); T.quad(on(F, -3.72, 7.78, 0.3), on(F, 3.72, 7.78, 0.3), on(F, 3.72, 7.78, 0), on(F, -3.72, 7.78, 0)); fill(GL, F, arch(0, 2 * GW, 0, GT), 0.07) }
    // three icons under round hoods
    for (const [u, w, z1] of [[-2.15, 0.82, 9.25], [0, 1.08, 9.52], [2.15, 0.82, 9.25]]) {
      if (!fine) { AU.quad(on(F, u - w / 2, 7.92, 0.07), on(F, u + w / 2, 7.92, 0.07), on(F, u + w / 2, Math.min(z1, 9.45), 0.07), on(F, u - w / 2, Math.min(z1, 9.45), 0.07)); continue }
      const o = arch(u, w + 0.4, 7.9, z1 + 0.2), i = arch(u, w, 7.9, z1); plate(T, F, [...o.slice(1), o[0], i[0], ...i.slice(1).reverse()], 0, 0.2)
      fill(IC, F, i, 0.07); const h = z1 - 7.9, robe = (p: Part, c: number, f: number, zt: number, d = 0.14) => { plate(p, F, [[c - f, 7.94], [c + f, 7.94], [c + f * 0.85, 7.9 + h * zt * 0.8], [c + f * 0.35, 7.9 + h * zt], [c - f * 0.35, 7.9 + h * zt], [c - f * 0.85, 7.9 + h * zt * 0.8]], 0.07, d); star(AU, shift(F, 0, 0.07), c, 7.9 + h * (zt + 0.08), f * 0.6, 5, 0.06) }
      if (w > 1) { robe(OG, -0.3, 0.17, 0.5); robe(OR, 0.3, 0.17, 0.5); robe(OR, 0, 0.2, 0.72, 0.21) } else robe(u < 0 ? OR : OG, u, 0.2, 0.7)
    }
    if (fine) for (const u of [-3.2, -2.78, -1.45, -1.02, 1.02, 1.45, 2.78, 3.2]) star(Math.abs(u) > 2.9 || Math.abs(u) === 1.45 ? OR : OG, shift(F, 0, 0.04), u, 9.82, 0.11, 6, 0.1)
  }
  for (const k of [1, 3]) wall(W, side(k, X), -Y, Y, 0.44, 9.7, [], fine)
  // piers: pedestal with a green ledge, base, shaft with a band half-way
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const [x0, x1, y0, y1] of [[4.72, CX + 0.12, Y - 0.1, CY + 0.17], [8.05, X + 0.12, 4.8, Y + 0.12]]) {
    const q = (e: number): [number, number, number, number] => { const a = x0 > 8 ? x0 - e : x0 - e, xs = [sx * a, sx * (x1 + e)].sort((m, n) => m - n), ys = [sy * (x0 > 8 ? y0 - e : y0), sy * (y1 + e)].sort((m, n) => m - n); return [xs[0], xs[1], ys[0], ys[1]] }
    const r = (e: number): P2[] => { const [a, b, c, d] = q(e); return [[a, c], [b, c], [b, d], [a, d]] }
    if (!fine) { box(T, ...q(0), 0.44, 9.7, 'z-z+'); box(T, ...q(0.12), 0.44, 2.1); continue }
    box(T, ...q(0), 2, 9.7, 'z-z+'); mould(T, r(0), [[0, 0.44], [0.12, 0.44], [0.12, 1.8], [0.2, 1.86], [0.2, 1.98]]); mould(R, r(0), [[0.2, 1.98], [0.24, 1.98], [0.24, 2.04], [0, 2.14]])
    mould(T, r(0), [[0.14, 2.1], [0.16, 2.3], [0.08, 2.36], [0.1, 2.5], [0, 2.6]]); mould(T, r(0), [[0, 5.42], [0.05, 5.46], [0.05, 5.6], [0.12, 5.72], [0.16, 5.86]]); mould(R, r(0), [[0.16, 5.86], [0.16, 5.9], [0, 5.98]])
  }
  // frieze with coloured rosettes, cornice, green roof
  if (fine) { mould(T, plan, [[0, 9.55], [0.04, 9.6], [0.04, 10.02], [0.12, 10.06], [0.14, 10.2], [0.34, 10.3], [0.36, 10.42], [0.52, 10.52], [0.55, 10.61]]); mould(R, plan, [[0.55, 10.61], [0.55, 10.69]]) } else { T.loft([ring(0.07, 9.5), ring(0.07, 10.05), ring(0.55, 10.69)]) }
  if (fine) for (const k of [0, 2]) { const P = side(k, CY + 0.04); for (const s of [-1, 1]) { [3.75, 4.12, 4.48].forEach((u, i) => star(i % 2 ? OG : OR, P, s * u, 9.82, 0.11, 6, 0.1)); [5.02, 5.55].forEach((u, i) => star(i % 2 ? OG : OR, shift(P, 0, 0.17), s * u, 9.82, 0.11, 6, 0.1)); const Q = side(k, Y + 0.04); range(5).forEach((i) => star(i % 2 ? OR : OG, Q, s * (6.15 + i * 0.41), 9.82, 0.11, 6, 0.1)); [8.32, 8.85].forEach((u) => star(OR, shift(Q, 0, 0.12), s * u, 9.82, 0.11, 6, 0.1)) }
    const S = side(k + 1, X + 0.04); range(21).forEach((i) => star(i % 2 ? OR : OG, S, -4.4 + i * 0.44, 9.82, 0.11, 6, 0.1)); for (const s of [-1, 1]) [5.05, 5.6].forEach((u) => star(OR, shift(S, 0, 0.12), s * u, 9.82, 0.11, 6, 0.1)) }
  lid(R, ring(0.55, 10.69).map((v) => [v[0], v[1]] as P2), 10.69)
  const B2 = 5.5
  for (const s of [-1, 1]) { const f = (v: V3): V3 => [v[0] * s, v[1] * s, v[2]], z = 10.69, ex = X + 0.5, ey = Y + 0.5, cy = CY + 0.5, cx = CX + 0.5
    R.quad(f([-cx, -cy, z]), f([cx, -cy, z]), f([B2, -B2, 11.3]), f([-B2, -B2, 11.3])); R.tri(f([cx, -cy, z]), f([cx, -5, z]), f([B2, -B2, 11.3])); R.tri(f([-cx, -5, z]), f([-cx, -cy, z]), f([-B2, -B2, 11.3]))
    R.quad(f([ex, -ey, z]), f([ex, ey, z]), f([B2, 4.4, 12]), f([B2, -4.4, 12])); R.tri(f([B2, -ey, z]), f([ex, -ey, z]), f([B2, -4.4, 12])); R.tri(f([ex, ey, z]), f([B2, ey, z]), f([B2, 4.4, 12]))
    if (fine) { // standing seams
      const seam = (a: V3, b: V3, w: V3) => { const m = (v: V3, e: number, h: number): V3 => f([v[0] + w[0] * e, v[1] + w[1] * e, v[2] + h]); R.quad(m(a, -0.03, 0), m(a, 0, 0.07), m(b, 0, 0.07), m(b, -0.03, 0)); R.quad(m(a, 0, 0.07), m(a, 0.03, 0), m(b, 0.03, 0), m(b, 0, 0.07)) }
      for (let i = -9; i <= 9; i++) seam([i * 0.6, -cy, z], [i * 0.6, -B2, 11.3], [1, 0, 0]); for (let i = -7; i <= 7; i++) seam([ex, i * 0.62, z], [B2, i * 0.62, 12], [0, 1, 0])
    }
  }

  // ---- the two upper tiers, alike on all four sides
  const B3 = 4.65
  const tier = (h: number, z0: number, zf: number, z1: number, out: number, mid: P2, cor: number, strings: [number, number][], top: Part, foot: number) => {
    const q: P2[] = [[h, mid[0]], [h + 0.1, mid[0]], [h + 0.1, mid[1]], [h, mid[1]], [h, cor], [h + 0.12, cor], [h + 0.12, h + 0.12]], half = [...q, ...q.slice(0, -1).reverse().map(([x, y]) => [y, x] as P2)]
    const pl = fine ? quarters(half) : ([[-h, -h], [h, -h], [h, h], [-h, h]] as P2[])
    for (let k = 0; k < 4; k++) { const P = side(k, h); for (const s of [-1, 1]) for (const [a, b, d] of [[mid[0], mid[1], 0.1], [cor, h + (fine ? 0.12 : 0.07), 0.12]]) { const u0 = s < 0 ? -b : a, u1 = s < 0 ? -a : b; strip(T, P, u0, u1, z0, zf, d) } }
    if (fine) for (const [z, gap] of strings) for (let k = 0; k < 4; k++) { // string courses go round the pilasters and stop at the bell opening
      const P = side(k, h), run = (a: number, b: number, d: number) => { block(T, P, a, b, z - 0.16, z - 0.06, 0, d + 0.06); block(T, P, a, b, z - 0.06, z, 0, d + 0.13) }
      for (const s of [-1, 1]) for (const [a, b, d] of [[gap, mid[0], 0], [mid[0] - 0.04, mid[1] + 0.04, 0.1], [mid[1], cor, 0], [cor - 0.04, h + 0.12 + (k % 2 ? 0.06 : 0.13), 0.12]]) if (b > a) run(s < 0 ? -b : a, s < 0 ? -a : b, d)
    }
    const H = z1 - zf
    T.loft(fine ? [ring(0, zf, pl), ring(0.04, zf + 0.04, pl), ring(0.04, zf + H * 0.38, pl), ring(0.12, zf + H * 0.42, pl), ring(0.14, zf + H * 0.55, pl), ring(out * 0.6, zf + H * 0.66, pl), ring(out * 0.64, zf + H * 0.8, pl), ring(out * 0.95, zf + H * 0.9, pl), ring(out, z1 - 0.07, pl)] : [ring(0.07, zf, pl), ring(0.07, zf + H * 0.42, pl), ring(out, z1, pl)])
    if (fine) top.loft([ring(out, z1 - 0.07, pl), ring(out, z1, pl)]); lid(top, ring(out, z1, pl).map((v) => [v[0], v[1]] as P2), z1)
    if (foot) { const e = h + out - 0.03, m = B3 - 0.05; for (let k = 0; k < 4; k++) { const a = side(k, e), b = side(k, m); R.quad(on(a, -e, z1), on(a, e, z1), on(b, m, foot), on(b, -m, foot))
      if (fine) for (let i = -9; i <= 9; i++) { const u = i * 0.6, v = u * (m / e), g = (x: number, d: number, c: number) => on(d ? b : a, x + c, d ? foot : z1, 0), up = (p: V3): V3 => [p[0], p[1], p[2] + 0.06]; R.quad(g(u, 0, -0.03), up(g(u, 0, 0)), up(g(v, 1, 0)), g(v, 1, -0.03)); R.quad(up(g(u, 0, 0)), g(u, 0, 0.03), g(v, 1, 0.03), up(g(v, 1, 0))) } } }
    if (fine) for (let k = 0; k < 4; k++) { const P = side(k, h + 0.04), z = zf + H * 0.22, n = Math.round((h * 2 - 0.5) / 0.47); for (let i = 0; i <= n; i++) { const u = -h + 0.25 + (i * (h * 2 - 0.5)) / n, a = Math.abs(u); if (Math.min(...[mid[0], mid[1], cor].map((e) => Math.abs(a - e))) < 0.1) continue; star(i % 2 ? OR : OG, shift(P, 0, a > cor ? 0.12 : a > mid[0] && a < mid[1] ? 0.1 : 0), u, z, 0.095, 6, 0.09) } }
  }
  const pane = (P: Plane, u: number, w: number, z0: number, z1: number, d: number, p = GL) => p.quad(on(P, u - w / 2, z0, d), on(P, u + w / 2, z0, d), on(P, u + w / 2, z1, d), on(P, u - w / 2, z1, d))
  tier(B2, 10.8, 21.4, 22.83, 0.47, [1.57, 2.44], 4.43, [[13.68, 0], [15.14, 1.05], [17.88, 1.6]], R, 23.5)
  for (let k = 0; k < 4; k++) {
    const P = side(k, B2), sw = [-1, 1].map((s) => ({ u: s * 3.44, w: 0.62, sill: 18.36, top: 19.66, head: 'flat', fill: GL, depth: 0.22, frame: { w: 0.17, out: 0.09, part: T }, bars: { v: 1, h: 3, part: T } }) as Hole)
    if (!fine) {
      wall(W, P, -B2, B2, 10.8, 21.6, [], false); fill(GL, P, arch(0, 1.83, 14.4, 19.2), 0.07)
      for (const z of [13.6, 15.06, 17.8]) for (const [a, b] of z === 13.6 ? [[-5.6, 5.6]] : [[-5.6, -1], [1, 5.6]]) T.quad(on(P, a, z - 0.08, 0.14), on(P, b, z - 0.08, 0.14), on(P, b, z + 0.08, 0.14), on(P, a, z + 0.08, 0.14))
      pane(P, 0, 1.15, 11.35, 12.55, 0.07, T); pane(P, 0, 0.55, 11.4, 12.2, 0.14)
      plate(T, P, [[-1.5, 19.9], [1.5, 19.9], [0, 21.2]], 0, 0.15)
      for (const s of [-1, 1]) { const u = s * 3.44; pane(P, u, 0.98, 18.16, 19.9, 0.07, T); T.tri(on(P, u - 0.49, 19.9, 0.07), on(P, u + 0.49, 19.9, 0.07), on(P, u, 20.45, 0.07)); pane(P, u, 0.6, 18.36, 19.66, 0.14); pane(P, u, 0.76, 15.42, 17.6, 0.07, T); pane(P, u - 0.54, 0.32, 16.2, 17.0, 0.07, T); pane(P, u + 0.54, 0.32, 16.2, 17.0, 0.07, T) }
      continue
    }
    wall(W, P, -B2, B2, 10.8, 13.7, [{ u: 0, w: 0.6, sill: 11.45, top: 12.25, head: 'low', fill: GL, depth: 0.3, frame: { w: 0.1, out: 0.05, part: SB }, bars: { v: 1, h: 2, part: SB } }], true)
    plate(T, P, [[-0.6, 11.35], [-0.42, 11.35], [-0.42, 12.38], [0.42, 12.38], [0.42, 11.35], [0.6, 11.35], [0.6, 12.56], [-0.6, 12.56]], 0, 0.1)
    wall(W, P, -B2, B2, 13.7, 21.6, [...sw, { u: 0, w: 1.83, sill: 14.4, top: 19.2, depth: 0.75, fill: FE }], true, 8)
    // the bell opening: a bell in the dark, an iron railing, colonnettes, a broken gable and a shell
    const c = on(P, 0, 0, -0.5).slice(0, 2) as P2; lathe(G, c, [[0.02, 15.7], [0.62, 15.6], [0.5, 15.95], [0.36, 16.5], [0.28, 16.8], [0, 16.95]], 10, true)
    for (let i = 0; i < 8; i++) block(FE, P, -0.86 + i * 0.235, -0.79 + i * 0.235, 14.42, 15.4, -0.14, -0.06); for (const z of [14.5, 14.8, 15.1, 15.4]) block(FE, P, -0.915, 0.915, z - 0.04, z + 0.04, -0.12, -0.03, false)
    for (const s of [-1, 1]) {
      lathe(T, on(P, s * 1.3, 0, 0.12).slice(0, 2) as P2, [[0.02, 15.72], [0.12, 15.95], [0.18, 16.15], [0.18, 16.25], [0.09, 16.35], [0.09, 18.8], [0.18, 18.92], [0.18, 19.02], [0.1, 19.1], [0.1, 19.75], [0.17, 19.86]], 8, true)
      plate(T, P, [[s * 1.42, 20.1], [s * 0.2, 21.02], [s * 0.2, 20.82], [s * 1.02, 20.1]], 0, 0.16); block(T, P, s * 0.14 - 0.06, s * 0.14 + 0.06, 20.1, 21.2, 0, 0.14)
      const u = s * 3.44 // small window under a gable, a stucco cross under it
      plate(T, P, [[u - 0.52, 19.83], [u + 0.52, 19.83], [u + 0.52, 19.95], [u, 20.48], [u - 0.52, 19.95]], 0, 0.13); block(T, P, u - 0.5, u + 0.5, 18.08, 18.19, 0, 0.13)
      const x: P2[] = [[-0.42, 15.42], [0.42, 15.42], [0.42, 16.22], [0.72, 16.22], [0.72, 17.03], [0.42, 17.03], [0.42, 17.66], [-0.42, 17.66], [-0.42, 17.03], [-0.72, 17.03], [-0.72, 16.22], [-0.42, 16.22]].map(([a, z]) => [u + a, z] as P2), ins = x.map(([a, z]) => [a - Math.sign(a - u) * 0.12, z + (z < 16 || (z < 16.5 && Math.abs(a - u) > 0.6) ? 0.12 : z > 17.5 || (z > 16.9 && Math.abs(a - u) > 0.6) ? -0.12 : z < 16.5 ? 0.12 : -0.12)] as P2)
      for (let i = 0; i < 12; i++) { const j = (i + 1) % 12, f = (v: P2, d: number) => on(P, v[0], v[1], d); T.quad(f(x[i], 0.1), f(x[j], 0.1), f(ins[j], 0.1), f(ins[i], 0.1)); T.quad(f(x[i], 0), f(x[j], 0), f(x[j], 0.1), f(x[i], 0.1)); T.quad(f(ins[j], 0), f(ins[i], 0), f(ins[i], 0.1), f(ins[j], 0.1)) }
      star(T, P, u, 16.62, 0.27, 8, 0.12, 0.7); for (const [a, z] of [[0, 17.22], [0, 16.05], [0, 15.72], [-0.42, 16.62], [0.42, 16.62]]) star(T, P, u + a, z, 0.15, 4, 0.09, 0.55)
    }
    block(T, P, -1.5, 1.5, 19.88, 20.1, 0, 0.2); block(T, P, -0.27, 0.27, 21.18, 21.34, 0, 0.2); star(T, P, 0, 19.52, 0.2, 8, 0.14, 0.85)
    for (const s of [-1, 1]) for (const [a, b] of [[1.57, 2.44], [4.43, B2 + 0.12]]) { const u0 = s < 0 ? -b : a, u1 = s < 0 ? -a : b, Q = shift(P, 0, b < 3 ? 0.1 : 0.12); block(T, Q, u0 - 0.03, u1 + (b < 3 || s < 0 ? 0.03 : 0.05), 20.66, 20.76, 0, 0.05); block(T, Q, u0 - 0.03, u1 + (b < 3 || s < 0 ? 0.03 : 0.05), 21.1, 21.25, 0, 0.07) } // capitals
  }

  tier(B3, 22.7, 27.82, 29.07, 0.42, [1.6, 2.34], 3.47, [], AU, 0)
  const NUM: Record<string, P2[][]> = { I: [[[0, 0], [0, 1]]], V: [[[-0.3, 1], [0, 0]], [[0.3, 1], [0, 0]]], X: [[[-0.3, 1], [0.3, 0]], [[0.3, 1], [-0.3, 0]]] }, ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  for (let k = 0; k < 4; k++) {
    const P = side(k, B3), zc = 26.5
    wall(W, P, -B3, B3, 22.7, 28, [], fine)
    if (!fine) {
      const s8 = range(8).map((i) => { const a = rad(45 * i), r = i % 2 ? 1.2 : 1.45; return [r * Math.cos(a), zc + r * Math.sin(a)] as P2 }); fill(T, P, s8, 0.07); GL.quad(on(P, -0.4, zc, 0.14), on(P, 0, zc - 0.4, 0.14), on(P, 0.4, zc, 0.14), on(P, 0, zc + 0.4, 0.14))
      for (const s of [-1, 1]) pane(P, s * 2.9, 0.76, 24.6, 26.6, 0.07, T); pane(P, 0, 1.75, 23.95, 24.55, 0.07, T); continue
    }
    plate(T, P, range(16).map((i) => { const a = rad(22.5 * i), r = i % 2 ? 1.12 : i % 4 ? 1.62 : 1.48; return [r * Math.cos(a), zc + r * Math.sin(a)] as P2 }), 0, 0.08)
    plate(FE, P, range(16).map((i) => { const a = rad(22.5 * i), r = [0.42, 0.4, 0.3, 0.4][i % 4]; return [r * Math.cos(a), zc + r * Math.sin(a)] as P2 }), 0.08, 0.13)
    ROMAN.forEach((t, i) => { // numerals stand upright round the dial
      const a = rad(90 - 30 * i), wd = [...t].map((c) => (c === 'I' ? 0.1 : 0.2)), tot = wd.reduce((x, y) => x + y, 0); let u = 1.12 * Math.cos(a) - tot / 2; const z = zc + 1.12 * Math.sin(a) - 0.16
      ;[...t].forEach((c, j) => { const m = u + wd[j] / 2; u += wd[j]; NUM[c].forEach(([p, q], g) => { const e = 0.024, x0 = m + p[0] * 0.24, x1 = m + q[0] * 0.24, y0 = z + p[1] * 0.32, y1 = z + q[1] * 0.32, dn = y1 < y0; plate(FE, P, dn ? [[x1 - e, y1], [x1 + e, y1], [x0 + e, y0], [x0 - e, y0]] : [[x0 - e, y0], [x0 + e, y0], [x1 + e, y1], [x1 - e, y1]], 0, 0.125 + g * 0.012) }) })
    })
    for (const [a, l] of [[rad(40), 0.55], [rad(5), 0.75]]) { const d: P2 = [Math.cos(a), Math.sin(a)], w = 0.045; plate(AU, P, [[-d[1] * -w - d[0] * 0.15, zc - d[0] * w - d[1] * 0.15], [d[0] * l, zc + d[1] * l], [-d[1] * w - d[0] * 0.15, zc + d[0] * w - d[1] * 0.15]], 0.13, a > 0.3 ? 0.2 : 0.17) }
    const panel = (u: number, w: number, z0: number, z1: number, orn: [number, number, number, number][]) => { const o = w / 2, e = 0.09; block(T, P, u - o, u + o, z0, z0 + e, 0, 0.09); block(T, P, u - o, u + o, z1 - e, z1, 0, 0.09); block(T, P, u - o, u - o + e, z0 + e, z1 - e, 0, 0.09); block(T, P, u + o - e, u + o, z0 + e, z1 - e, 0, 0.09); for (const [a, z, r, n] of orn) star(T, P, u + a, z, r, n, 0.09, 0.6) }
    for (const s of [-1, 1]) { const u = s * 2.9; panel(u, 0.8, 27.0, 27.4, [[0, 27.2, 0.12, 6], [-0.17, 27.2, 0.1, 3], [0.17, 27.2, 0.1, 3]]); panel(u, 0.8, 24.55, 26.62, [[0, 25.6, 0.24, 8], [0, 26.1, 0.2, 5], [0, 25.1, 0.2, 5], [0, 26.42, 0.12, 4], [0, 24.78, 0.12, 4], [0.2, 25.35, 0.1, 4], [-0.2, 25.35, 0.1, 4], [0.2, 25.85, 0.1, 4], [-0.2, 25.85, 0.1, 4]]); panel(u, 0.8, 23.85, 24.25, [[0, 24.05, 0.12, 6], [-0.17, 24.05, 0.1, 3], [0.17, 24.05, 0.1, 3]]) }
    panel(0, 1.78, 23.88, 24.6, [[0, 24.24, 0.25, 8], [-0.38, 24.24, 0.2, 5], [0.38, 24.24, 0.2, 5], [-0.66, 24.24, 0.12, 4], [0.66, 24.24, 0.12, 4]])
  }

  // ---- the gilded dome in sixteen gores, the lantern of painted saints, two bulbs and the cross
  const at: P2 = [0, 0], n = fine ? 16 : 10
  const dome: P2[] = [[3.95, 29.6], [4.4, 30.3], [4.65, 31.5], [4.58, 32.5], [4.15, 33.5], [3.35, 34.35], [2.5, 34.9], [1.95, 35.12]]
  lathe(AU, at, fine ? [[4.95, 29.07], [4.4, 29.28], [4.08, 29.45], [3.95, 29.62]] : [[4.95, 29.07], [3.95, 29.62]], n)
  lathe(AU, at, fine ? curve(dome, 2) : [dome[0], dome[2], dome[4], dome[7]], n)
  lathe(PA, at, [[1.78, 35.05], [1.78, 36.8]], n)
  if (fine) {
    lathe(AU, at, [[2.02, 35.08], [2.04, 35.3], [1.78, 35.38]], n)
    const c = range(16).map((i) => { const a = rad(22.5 * (i - 0.5)); return [1.8 * Math.cos(a), 1.8 * Math.sin(a), 0] as V3 }), w = 2 * 1.8 * Math.sin(rad(11.25)), Z = 36.75
    for (let i = 0; i < 16; i++) { // a colonnette on every corner, a scalloped arch over every saint
      const P = plane(c[i], c[(i + 1) % 16]); block(AU, P, -0.06, 0.06, 35.34, Z - 0.05, -0.02, 0.07)
      for (const s of [0, 1]) { const f = (u: number) => (s ? w - u : u), q = [on(P, f(0.05), Z, 0.03), on(P, f(0.05), Z - 0.45, 0.03), on(P, f(w * 0.24), Z - 0.28, 0.03), on(P, w / 2, Z - 0.1, 0.03), on(P, w / 2, Z, 0.03)]; for (const [a, b, d] of [[0, 1, 2], [0, 2, 3], [0, 3, 4]]) s ? AU.tri(q[a], q[d], q[b]) : AU.tri(q[a], q[b], q[d]) }
      star(i % 2 ? OR : OG, P, w / 2, 35.86, 0.12, 4, 0.05, 0.6, 2.6)
    }
  } else for (let i = 0; i < 5; i++) { const a = rad(72 * i), t = 0.18, q = (e: number, z: number): V3 => [1.86 * Math.cos(a + e), 1.86 * Math.sin(a + e), z]; AU.quad(q(-t, 35.1), q(t, 35.1), q(t, 36.8), q(-t, 36.8)) }
  lathe(AU, at, fine ? [[1.78, 36.68], [1.95, 36.74], [1.98, 36.95], [2.2, 37.1], [2.24, 37.28], [1.62, 37.75]] : [[1.78, 36.7], [2.24, 37.2], [1.62, 37.75]], n)
  lathe(AU, at, fine ? curve([[1.6, 37.7], [1.84, 38.2], [1.88, 38.75], [1.68, 39.5], [1.25, 40.2]], 2) : [[1.6, 37.7], [1.88, 38.7], [1.25, 40.2]], n)
  lathe(AU, at, fine ? [[1.22, 40.12], [1.32, 40.22], [1.3, 40.38], [0.86, 40.55], [0.78, 41.1]] : [[1.25, 40.2], [0.8, 41.1]], n)
  lathe(AU, at, fine ? [[0.78, 41.02], [0.95, 41.14], [0.97, 41.3], [0.86, 41.38]] : [[0.8, 41.1], [0.9, 41.4]], n)
  lathe(AU, at, fine ? [...curve([[0.86, 41.36], [1.06, 41.85], [1.08, 42.35], [0.88, 43], [0.45, 43.6]], 2), [0.22, 44], [0.13, 44.6], [0.08, 45.2]] : [[0.9, 41.4], [1.08, 42.3], [0.36, 43.7], [0.08, 45.2]], n)
  domeCross(AU, at, 45.32, 48.28, 0.24, { fine, span: 0.8, yaw: 0 })

  raise([...new Set([W, T, R, AU, GL, G, FE, OR, OG, IC, PA, SB])], LIFT)
  const wash = (k: number) => (_p: V3, m: V3) => (m[2] < -0.5 ? k * 0.5 : k * (1 - 0.45 * Math.max(0, m[2])))
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: W, material: { ...WALL, floodlight: wash(0.75) } }, { part: T, material: { ...TRIM, floodlight: wash(0.75) } }, { part: R, material: ROOF }, { part: AU, material: { ...GOLD, floodlight: wash(0.8) } },
    { part: GL, material: { ...PALETTE.window, name: 'glass' } }, { part: G, material: GRANITE },
  ]
  if (fine) list.push({ part: FE, material: IRON }, { part: OR, material: { ...RED, floodlight: wash(0.6) } }, { part: OG, material: { ...GREEN, floodlight: wash(0.6) } }, { part: IC, material: { ...ICON, floodlight: wash(0.6) } }, { part: PA, material: { ...PAINT, floodlight: wash(0.7) } }, { part: SB, material: BAR })
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-st-michaels-bell-tower', "Bell Tower of St Michael's Golden-Domed Monastery", tower(fine), fine)
