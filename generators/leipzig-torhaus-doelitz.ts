/**
 * Torhaus Dölitz, Leipzig: gatehouse of the former Dölitz manor, built 1670-1672 for Andreas von Winckler between late
 * Renaissance and Baroque. A white plastered range under a steep tiled roof with bat dormers, a gate passage through the
 * middle, and over the gate on the moat side an ornamental gable with columns, sea creatures and scrolls. Fought over on
 * 16 October 1813; cannonballs still sit in its east wall. Today a museum of tin figures.
 *
 * Frame: x across (the moat side is +x), y along the building, z up; origin at the middle of the OSM outline, bearing 349.1.
 * y = 0 of the GLB is the moat's bank at the foot of the east wall (112.47 m a.s.l.). LIFT: the yard and the passage lie
 * ST = 1.7 m higher, so doors and the west and north windows start there and all walls run down to 0.
 *
 * Sources
 * - Place and axis: OpenStreetMap way/108056511 (ODbL), https://www.openstreetmap.org/way/108056511
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - History: https://de.wikipedia.org/wiki/Torhaus_D%C3%B6litz (CC BY-SA 4.0). It names the patron, no architect or sculptor.
 * Photos:
 * - Leipzig Doelitz Torhaus-01.jpg, Radler59, CC BY-SA 4.0 (east front, straight on: all its measures)
 *   https://commons.wikimedia.org/wiki/File:Leipzig_Doelitz_Torhaus-01.jpg
 * - Leipzig Doelitz Torhaus-02.jpg, Radler59, CC BY-SA 4.0 (yard front and passage)
 *   https://commons.wikimedia.org/wiki/File:Leipzig_Doelitz_Torhaus-02.jpg
 * - Leipzig Doelitz Torhaus-03.jpg, Radler59, CC BY-SA 4.0 (yard front, bat dormers)
 *   https://commons.wikimedia.org/wiki/File:Leipzig_Doelitz_Torhaus-03.jpg
 * - Leipzig - Helenenstraße - 24Torhaus Dölitz 03 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (east front)
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Helenenstra%C3%9Fe_-_24Torhaus_D%C3%B6litz_03_ies.jpg
 * - Leipzig - Helenenstraße - 24Torhaus Dölitz 05 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (ornamental gable, close)
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Helenenstra%C3%9Fe_-_24Torhaus_D%C3%B6litz_05_ies.jpg
 * - Leipzig - Helenenstraße - 24Torhaus Dölitz 12 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (north gable)
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Helenenstra%C3%9Fe_-_24Torhaus_D%C3%B6litz_12_ies.jpg
 * - Leipzig - Goethe-Park + Helenenstraße - 24Torhaus Dölitz 02 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (south gable)
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Goethe-Park_%2B_Helenenstra%C3%9Fe_-_24Torhaus_D%C3%B6litz_02_ies.jpg
 * - 20240608.Torhaus Dölitz.-019.1.jpg, Bybbisch94, CC BY 4.0 (gate leaves, grilles, cannonballs)
 *   https://commons.wikimedia.org/wiki/File:20240608.Torhaus_D%C3%B6litz.-019.1.jpg
 * - Mühlpleiße Dölitzer Torhaus.jpg, Martin Geisler, CC BY-SA 3.0 (moat, side of the gable, its roof)
 *   https://commons.wikimedia.org/wiki/File:M%C3%BChlplei%C3%9Fe_D%C3%B6litzer_Torhaus.jpg
 * - Torhaus Dölitz Leipzig 05.JPG, Dr. Bernd Gross, CC BY-SA 3.0 (south gable and yard front)
 *   https://commons.wikimedia.org/wiki/File:Torhaus_D%C3%B6litz_Leipzig_05.JPG
 * - Torhaus dolitz.jpg, johannes schmidtchen, Public domain (oval windows, side of the gable)
 *   https://commons.wikimedia.org/wiki/File:Torhaus_dolitz.jpg
 *
 * Measured: width 8.7 m, eaves 7.35 m and ridge 14.5 m over the moat's bank (LoD2 119.8 and 127.0 m a.s.l., surface model 126.9),
 * the askew south gable (LoD2 and surface model; OSM draws a rectangle), the flared eaves, the depth of the gable's roof.
 * No published height was found. The survey lies up to 1.5 m west and its axis 3 degrees off the OSM outline; the model
 * follows OSM, as the paths through it do.
 * Read on photos: every window, door, arch and the whole ornamental gable (one frontal photo, scaled by the wall's length).
 * Estimated: depths of reveals and relief, the height of the room in the passage (5.75), the slit window of the south gable, the
 * two outer oval windows at the north end of the east front (partly hidden by trees), the number of bars and arch stones.
 * Simplified: the two sea creatures, shell and scrolls are bold masses. The gate leaves stand open, as on two photos.
 * Left out: the wooden moat bridge (a steel deck of its own that OSM maps as the path way/30986455), the steel stair and the shed
 * at the south gable, lamps, banner, snow guards, the lettering of the tablets.
 * No bare metal. No night photo was found: only the windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { arch, cullHidden, fill, moulding, plate, quad, quoins, rect, reveal, ribbon, tri, walls, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const H = 4.34, N = 12.6, SE = -13, SW = -11.04 // half the width, the north end, the two south corners (the south gable runs askew)
const ST = 1.7 // the yard and the passage; the east wall stands in the moat and runs down to 0
const DC = 0.8 // axis of the gate and of the gable over it
/** The roof from the eaves to the ridge: [out from the ridge, height]. */
const RF: XY[] = [[4.85, 7.25], [4, 8], [3.77, 8.345], [3.3, 9.05], [2.85, 9.793], [2.4, 10.536], [0, 14.5]]

let room = new Part() // the shell of the gate passage

export function build(hi: boolean) {
  room = new Part()
  const pl = new Part(), st = new Part(), we = new Part(), ti = new Part(), wo = new Part(), gl = new Part()
  const box = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => { plate(p, f, c, [], d1); reveal(p, f, c, d0, c, d1) }
  /** A flat ring round a hole, standing out from the wall with closed edges. */
  const frame = (p: Part, f: Facet, out: Contour, hole: Contour, d: number) => { plate(p, f, out, [hole], d); reveal(p, f, out, 0, out, d); reveal(p, f, hole, d, hole, 0) }
  const [E, NG, W, SG] = walls([[H, SE], [H, N], [-H, N], [-H, SW]], true)
  const holes = new Map<Facet, Contour[]>([[E, []], [NG, []], [W, []], [SG, []]])
  const cut = (f: Facet, c: Contour) => { holes.get(f)?.push(c); return c }
  const eS = (y: number) => y - SE, wS = (y: number) => N - y, nS = (x: number) => H - x

  /** A casement window: pale stone surround, brown cross frame, glass set back. */
  const win = (f: Facet, c: number, z0: number, z1: number, w: number, o: { sur?: number; grille?: boolean; d?: number; fancy?: boolean } = {}) => {
    const h = rect(c - w / 2, c + w / 2, z0, z1), q = o.sur ?? 0.15, D = 0.16
    cut(f, h)
    if (q) {
      frame(st, f, rect(c - w / 2 - q, c + w / 2 + q, z0 - q, z1 + q), h, 0.06)
      if (o.fancy) { box(st, f, rect(c - w / 2 - q - 0.06, c + w / 2 + q + 0.06, z0 - q - 0.04, z0 - q + 0.08), 0, 0.16); if (hi) box(st, f, rect(c - w / 2 - q - 0.05, c + w / 2 + q + 0.05, z1 + q - 0.1, z1 + q), 0.06, 0.13) }
    }
    reveal(pl, f, h, 0, h, -D); fill(gl, f, h, -D)
    const b = 0.075, d = -0.07, i = rect(c - w / 2 + b, c + w / 2 - b, z0 + b, z1 - b)
    plate(wo, f, h, [i], d); reveal(wo, f, i, d, i, -D)
    const bar = (r: Contour, k: number, e: number) => { fill(wo, f, r, e); for (const j of k ? [0, 2] : [1, 3]) { const u = r[j], v = r[(j + 1) % 4]; quad(wo, f.at(...u, -D), f.at(...v, -D), f.at(...v, e), f.at(...u, e)) } }
    const zt = mix(z0, z1, 0.52)
    bar(rect(c - 0.045, c + 0.045, z0 + b, z1 - b), 0, d + 0.012); bar(rect(c - w / 2 + b, c + w / 2 - b, zt - 0.045, zt + 0.045), 1, d + 0.006)
    if (hi) for (const z of [mix(z0 + b, zt, 0.5), mix(zt, z1 - b, 0.5)]) for (const k of [-1, 1]) { const a = c + k * 0.045, e = c + k * (w / 2 - b); bar(rect(Math.min(a, e), Math.max(a, e), z - 0.016, z + 0.016), 1, -0.1) }
    if (o.grille && hi) { // a basket of iron bars in front
      const g = 0.16, s0 = c - w / 2 - 0.2, s1 = c + w / 2 + 0.2, n = 4
      for (let j = 0; j <= n; j++) { const s = mix(s0 + 0.07, s1 - 0.07, j / n); ribbon(wo, f, [[s, z0 - 0.2], [s, z1 + 0.2]], 0.035, g, g + 0.035, true) }
      const m = 6; for (let j = 0; j <= m; j++) { const z = mix(z0 - 0.1, z1 + 0.1, j / m); ribbon(wo, f, [[s0, z], [s1, z]], 0.035, g + 0.03, g + 0.065, true) }
      for (const s of [s0 + 0.05, s1 - 0.05]) for (const z of [z0 - 0.1, z1 + 0.1]) box(wo, f, rect(s - 0.02, s + 0.02, z - 0.02, z + 0.02), 0, g + 0.04)
    }
  }
  const oval = (c: number, z: number, a: number, b: number, n: number): Contour => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) / n) * 2 * Math.PI - Math.PI / 2; return [c + a * Math.cos(t), z + b * Math.sin(t)] })
  /** An oval window in a stone ring with four keystones. */
  const eye = (f: Facet, c: number, z: number, a = 0.27, b = 0.19, stone: Part = st) => {
    const n = hi ? 14 : 8, h = oval(c, z, a, b, n), m = oval(c, z, a + 0.16, b + 0.16, n)
    cut(f, h); plate(stone, f, m, [h], 0.06); reveal(stone, f, m, 0, m, 0.06); reveal(stone, f, h, 0.06, h, -0.26); fill(gl, f, h, -0.26)
    if (hi) { for (const [x, y] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const u = c + x * (a + 0.2), v = z + y * (b + 0.2); box(stone, f, x ? rect(u - 0.14, u + 0.14, v - 0.1, v + 0.1) : rect(u - 0.12, u + 0.12, v - 0.12, v + 0.12), 0, 0.1) } ribbon(wo, f, [[c, z - b], [c, z + b]], 0.03, -0.25, -0.2); ribbon(wo, f, [[c - a, z], [c + a, z]], 0.03, -0.25, -0.2) }
  }
  /** The stones round a gate: long and short in turn, over blocks on the jambs. */
  const stones = (f: Facet, c: number, r: number, zs: number, z0: number, n: number, long: number, short: number, nj: number) => {
    const P = (q: number, t: number): XY => [c + q * Math.cos(t), zs + q * Math.sin(t)]
    for (let i = 0; i < n; i++) { const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, q = r + (i % 2 ? short : long); box(st, f, [P(r, a), P(q, a), P(q, b), P(r, b)], 0, 0.07) }
    for (let j = 0; j < nj; j++) { const a = mix(z0, zs, j / nj), b = mix(z0, zs, (j + 1) / nj), q = (nj - j) % 2 ? short : long; box(st, f, rect(c + r, c + r + q, a, b), 0, 0.07); box(st, f, rect(c - r - q, c - r, a, b), 0, 0.07) }
  }

  // ======================================================== windows and doors
  const U0 = 5.43, U1 = 6.66 // the lights of the upper floor
  for (const y of [-9.55, -6.6, -3.5, 5.55, 8.0, 10.5]) win(E, eS(y), U0, U1, 0.8)
  for (const y of [-3.6, 5.3]) win(E, eS(y), 2.35, 3.6, 0.72, { grille: true, sur: 0 })
  for (const y of [-9.75, -6.75, 8.1, 10.5]) eye(E, eS(y), 2.85)
  for (const y of [10.2, 7.6, 5.05, -4.55, -7.65]) win(W, wS(y), U0, U1, 0.8)
  for (const y of [10.2, 5.05]) win(W, wS(y), 1.95, 3.5, 0.9, { grille: true, sur: 0 })
  for (const y of [7.7, -4.6, -7.7]) { // doors in red stone frames, an oval light over each
    const c = wS(y), h = rect(c - 0.52, c + 0.52, ST, ST + 1.95), o: Contour = [[c - 0.67, ST - 0.02], [c + 0.67, ST - 0.02], [c + 0.67, ST + 2.1], [c - 0.67, ST + 2.1]]
    cut(W, h); reveal(pl, W, h, 0, h, -0.2); fill(wo, W, h, -0.2)
    for (const r of [rect(o[0][0], h[0][0], ST, ST + 2.1), rect(h[1][0], o[1][0], ST, ST + 2.1), rect(h[0][0], h[1][0], ST + 1.95, ST + 2.1)]) box(ti, W, r, 0, 0.06)
    if (hi) for (const z of [ST + 0.35, ST + 1.55]) box(wo, W, rect(c - 0.45, c + 0.3, z, z + 0.06), -0.2, -0.16)
    eye(W, c, ST + 2.42, 0.26, 0.16)
  }
  // the north gable: two barred windows, one window and a blind one, a pair in the attic and one under the ridge
  for (const x of [2.3, -2.46]) win(NG, nS(x), 2.3, 3.75, 0.8, { grille: true, sur: 0 })
  win(NG, nS(1.5), 5.5, 6.7, 0.8)
  { const c = nS(-1.44), h = rect(c - 0.4, c + 0.4, 5.5, 6.7); cut(NG, h); frame(st, NG, rect(c - 0.55, c + 0.55, 5.35, 6.85), h, 0.06); reveal(pl, NG, h, 0, h, -0.08); fill(pl, NG, h, -0.08) }
  for (const x of [0.76, -0.62]) win(NG, nS(x), 8.65, 9.8, 0.66)
  win(NG, nS(0.08), 11.8, 12.55, 0.5)
  win(SG, 2.5, 5.55, 6.55, 0.42, { sur: 0.1 })

  // ======================================================== the gate passage: a tall room between two arches
  {
    const cw = wS(0.35), rw = 2.17, zw = ST + 1.4, ce = eS(DC), re = 1.62, ze = ST + 1.84, seg = hi ? 18 : 10, T = 0.75
    const A = cut(W, arch(cw, rw * 2, ST, zw, seg)), B = cut(E, arch(ce, re * 2, ST, ze, seg))
    reveal(pl, W, A, 0, A, -T); reveal(pl, E, B, 0, B, -T)
    stones(W, cw, rw, zw, ST, 17, 0.64, 0.42, 4); stones(E, ce, re, ze, ST, 15, 0.62, 0.42, 5)
    const y0 = 0.35 - rw - 0.12, y1 = 0.35 + rw + 0.3, x0 = -H + T, x1 = H - T, zc = 5.75
    const [iw, is, ie, n2] = walls([[x0, y0], [x0, y1], [x1, y1], [x1, y0]], true) // seen from inside: clockwise outline, so its faces look in
    // the room's shell is added after the culling, which would lose thin triangles that only show from inside;
    // the wall with the yard arch is drawn in strips
    { const m = 0.35 - y0, h = (t: number): XY => [m + rw * Math.cos(t), zw + rw * Math.sin(t)]
      plate(room, iw, rect(0, m - rw, ST, zw)); plate(room, iw, rect(m + rw, iw.w, ST, zw)); plate(room, iw, rect(m + rw, iw.w, zw, zc)); plate(room, iw, rect(0, m - rw, zw, zc))
      for (let i = 0; i < seg; i++) { const p = h((Math.PI * (i + 1)) / seg), q = h((Math.PI * i) / seg); plate(room, iw, [p, q, [q[0], zc], [p[0], zc]]) } }
    plate(room, ie, rect(0, ie.w, ST, zc), [arch(y1 - DC, re * 2, ST, ze, seg)])
    holes.set(is, []); holes.set(n2, [])
    win(is, 1.55, 2.3, 3.6, 0.72, { grille: true, sur: 0.12 })
    plate(room, is, rect(0, is.w, ST, zc), holes.get(is)); plate(room, n2, rect(0, n2.w, ST, zc))
    quad(room, [x0, y0, ST], [x1, y0, ST], [x1, y1, ST], [x0, y1, ST]); quad(room, [x0, y1, zc], [x1, y1, zc], [x1, y0, zc], [x0, y0, zc])
    box(st, is, rect(3.3, 4.1, 2.75, 3.35), 0, 0.06); if (hi) box(ti, n2, rect(3.2, 4.1, 2.7, 3.4), 0, 0.06) // memorial tablets of 1813
    // the two leaves of the gate stand open inwards
    for (const k of [-1, 1]) {
      const y = DC + k * (re - 0.02), L = walls([[x1 - re + 0.02, y], [x1 - 0.02, y]])[0], q = hi ? 7 : 4
      const c: Contour = [[0, ST + 0.05], [re - 0.04, ST + 0.05], ...Array.from({ length: q + 1 }, (_, i): XY => { const t = (Math.PI / 2) * (i / q); return [(re - 0.04) * Math.cos(t), ze + (re - 0.06) * Math.sin(t)] })]
      const e0 = k > 0 ? 0 : -0.09, e1 = e0 + 0.09; plate(wo, L, c, [], e1); reveal(wo, L, c, e0, c, e1)
      const M = walls([[x1 - 0.02, y], [x1 - re + 0.02, y]])[0]; plate(wo, M, c.map(([s, z]): XY => [M.w - s, z]).reverse(), [], -e0)
    }
  }

  // ======================================================== walls
  plate(pl, E, rect(0, E.w, 0, 7.45), holes.get(E)); plate(pl, W, rect(0, W.w, 0, 7.45), holes.get(W))
  const gable = (f: Facet): Contour => { const g = ([[H, 7.62], [4, 7.93], [3.3, 8.98]] as XY[]), m = f.w / 2, k = m / H; return [[0, 0], [f.w, 0], ...g.map(([x, z]): XY => [m + x * k, z]), [m, 14.42], ...g.map(([x, z]): XY => [m - x * k, z]).reverse()] }
  plate(pl, NG, gable(NG), holes.get(NG)); plate(pl, SG, gable(SG), holes.get(SG))
  for (const [a, b] of [[E, NG], [NG, W], [W, SG], [SG, E]]) quoins(st, a, b, ST - 0.2, 6.9, hi ? 0.43 : 1.25, 0.72, 0.45, 0.06)
  const corn: XY[] = hi ? [[0, 6.88], [0.07, 6.93], [0.07, 7.03], [0.17, 7.08], [0.34, 7.24], [0.34, 7.36], [0, 7.4]] : [[0, 6.9], [0.1, 6.95], [0.34, 7.24], [0.34, 7.36], [0, 7.4]]
  moulding(st, [[H, SE], [H, N]], false, corn); moulding(st, [[-H, N], [-H, SW]], false, corn)
  if (hi) moulding(st, [[-H + 0.9, SW - 0.2], [H, SE]], false, [[0, 4.4], [0.1, 4.44], [0.1, 4.52], [0, 4.58]])
  for (const [f, s] of [[E, 0.62], [E, E.w - 0.62], [W, 0.62], [W, W.w - 0.62]] as [Facet, number][]) box(wo, f, rect(s - 0.05, s + 0.05, f === E ? 0.5 : ST, 7.05), 0, 0.12)

  // ======================================================== the roof, flared at the eaves, with bat dormers
  const OV = 0.1, yS = (x: number) => mix(SW, SE, (x + H) / (2 * H)) - OV, yN = N + OV, D0 = DC - 2.27, D1 = DC + 2.27
  const EYES: Record<number, number[]> = { 1: [-9.3, -4.3, 5.6, 9.6], [-1]: [6.95, 0, -7.2] }, R = 1.85, L0 = 0.54
  for (const k of [1, -1]) {
    const V = (j: number, y: number, up = 0): V3 => [k * RF[j][0], y, RF[j][1] + up], end = (j: number) => yS(k * RF[j][0])
    const Q = (p: Part, a: V3, b: V3, c: V3, d: V3) => (k > 0 ? quad(p, a, b, c, d) : quad(p, d, c, b, a))
    const face = (j: number, a: number | null, b: number | null) => Q(ti, V(j, a ?? end(j)), V(j, b ?? yN), V(j + 1, b ?? yN), V(j + 1, a ?? end(j + 1)))
    const runs: [number | null, number | null][] = k > 0 ? [[null, D0], [D1, null]] : [[null, null]]
    for (const [a, b] of runs) {
      for (const j of [0, 1]) face(j, a, b)
      const a0 = a ?? end(0), b0 = b ?? yN, a1 = a ?? yS(k * H), x0 = k * RF[0][0], zi = 7.3
      Q(ti, [x0, a0, 7.15], [x0, b0, 7.15], V(0, b0), V(0, a0)); Q(ti, [k * H, a1, zi], [k * H, b0, zi], [x0, b0, 7.15], [x0, a0, 7.15]) // the eaves' edge and underside
      // the eaves' box is closed at both ends, beside the gable and under the verges
      const e: V3[] = [[x0, 0, 7.15], V(0, 0), [k * H, 0, 7.69], [k * H, 0, zi]], at = (y: (x: number) => number) => e.map((v): V3 => [v[0], y(v[0]), v[2]])
      { const q = at((x) => a ?? yS(x) + 0.06); Q(ti, q[0], q[1], q[2], q[3]) } { const q = at(() => b ?? yN - 0.06); Q(ti, q[0], q[3], q[2], q[1]) }
      // the gutter lies on the roof, one course above the eaves
      const g = walls(k > 0 ? [[4.02, a ?? end(1)], [4.02, b ?? yN]] : [[-4.02, b ?? yN], [-4.02, a ?? end(1)]])[0]; box(wo, g, rect(0.02, g.w - 0.02, 7.96, 8.1), -0.12, 0.09)
    }
    const ys = [...EYES[k]].sort((p, q) => p - q), m = hi ? 12 : 6, bell = (u: number) => L0 * ((1 + Math.cos(Math.PI * u)) / 2), fade = [1, 0.66, 0.28, 0]
    for (let j = 2; j < 5; j++) { let a: number | null = null; for (const y of ys) { face(j, a, y - R); a = y + R } face(j, a, null) }
    face(5, null, null)
    for (const y of ys) {
      const P = (i: number, j: number): V3 => V(j, y - R + (2 * R * i) / m, bell((2 * i) / m - 1) * fade[j - 2])
      const nrm = (i: number, j: number): V3 => { const u = (2 * i) / m - 1, dy = ((-L0 / 2) * Math.PI * Math.sin(Math.PI * u) * fade[j - 2]) / R, a = Math.max(2, j - 1), b = Math.min(5, j + 1), dz = (P(i, b)[2] - P(i, a)[2]) / (RF[a][0] - RF[b][0]), l = Math.hypot(dz, dy, 1); return [(k * dz) / l, -dy / l, 1 / l] }
      for (let j = 2; j < 5; j++) for (let i = 0; i < m; i++) { const [a, b, c, d] = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]] as XY[], g = [a, b, c, d].map((q) => P(...q)), n = [a, b, c, d].map((q) => nrm(...q)); tri(ti, g[0], g[1], g[2], [n[0], n[1], n[2]]); tri(ti, g[0], g[2], g[3], [n[0], n[2], n[3]]) }
      for (let i = 0; i < m; i++) { // under the tiles' lip, a dark shuttered slit
        const z = RF[2][1], x = k * (RF[2][0] - 0.16), a = P(i, 2), b = P(i + 1, 2), sill = (v: V3) => Math.min(v[2], z + 0.05), lip = (v: V3, d = 0): V3 => [d ? x : v[0], v[1], Math.max(sill(v), v[2] - 0.11)], low = (v: V3, d = 0): V3 => [d ? x : v[0], v[1], sill(v)]
        Q(ti, lip(a), lip(b), b, a); Q(ti, lip(a, 1), lip(b, 1), lip(b), lip(a)); Q(wo, low(a, 1), low(b, 1), lip(b, 1), lip(a, 1))
        Q(ti, [k * RF[2][0], a[1], z], [k * RF[2][0], b[1], z], low(b), low(a)); Q(ti, low(a), low(b), low(b, 1), low(a, 1))
      }
    }
    // the verges: a closed edge over each gable
    for (let j = 0; j < 6; j++) for (const s of [0, 1]) {
      const y = (q: number, e: number) => (s ? yN - e : yS(k * RF[q][0]) + e), T = (q: number, e: number, dz: number): V3 => [k * RF[q][0], y(q, e), RF[q][1] - dz]
      const a = T(j, 0, 0.14), b = T(j + 1, 0, 0.14), c = T(j + 1, 0, 0), d = T(j, 0, 0), a2 = T(j, OV + 0.02, 0.14), b2 = T(j + 1, OV + 0.02, 0.14)
      if ((k > 0) !== (s > 0)) { quad(ti, a, d, c, b); quad(ti, a, b, b2, a2) } else { quad(ti, a, b, c, d); quad(ti, b, a, a2, b2) }
    }
  }
  { const r: V3[][] = [yS(0) - 0.02, yN + 0.02].map((y) => [[0.2, y, 14.2], [0.13, y, 14.5], [0, y, 14.6], [-0.13, y, 14.5], [-0.2, y, 14.2]]); for (let i = 0; i < 4; i++) quad(ti, r[0][i], r[1][i], r[1][i + 1], r[0][i + 1]); for (const [q, s] of [[r[1], 1], [r[0], 0]] as [V3[], number][]) for (let i = 1; i < 4; i++) s ? tri(ti, q[0], q[i + 1], q[i]) : tri(ti, q[0], q[i], q[i + 1]) }

  // ======================================================== the gable over the gate (read on the photos, metres from its axis)
  {
    const c = eS(DC), at = (s: number) => c + s, Y = (s: number) => DC + s, front: Contour[] = [], K = hi ? 10 : 5
    holes.set(E, front)
    const turned = (p: Part, s: number, d: number, prof: XY[], n = K, half = false) => { // a body turned about an upright axis: [radius, height]
      const q = (i: number, r: number, z: number): V3 => { const t = half ? -Math.PI / 2 + (i * Math.PI) / n : (i * 2 * Math.PI) / n; return [H + d + r * Math.cos(t), Y(s) + r * Math.sin(t), z] }
      for (let j = 0; j < prof.length - 1; j++) { const [r0, z0] = prof[j], [r1, z1] = prof[j + 1], l = Math.hypot(r1 - r0, z1 - z0) || 1, o = (z1 - z0) / l, v = (r0 - r1) / l; for (let i = 0; i < n; i++) { const m = (u: number): V3 => { const t = half ? -Math.PI / 2 + (u * Math.PI) / n : (u * 2 * Math.PI) / n; return [Math.cos(t) * o, Math.sin(t) * o, v] }; const a = q(i, r0, z0), b = q(i + 1, r0, z0), e = q(i + 1, r1, z1), g = q(i, r1, z1); tri(p, a, b, e, [m(i), m(i + 1), m(i + 1)]); tri(p, a, e, g, [m(i), m(i + 1), m(i)]) } }
    }
    /** A three-quarter column with base, shaft and capital. */
    const col = (s: number, z0: number, z1: number, r: number, cap: Part) => {
      turned(st, s, 0.07, [[r * 1.35, z0], [r * 1.35, z0 + 0.06], [r, z0 + 0.12], [r * 0.88, z1 - 0.24]], K)
      turned(cap, s, 0.07, [[r * 0.95, z1 - 0.25], [r * 1.05, z1 - 0.18], [r * 1.5, z1 - 0.03], [r * 1.5, z1], [0.01, z1]], hi ? 8 : 4)
    }
    // ---- lower stage
    const z0 = 7.38, z1 = 10.1, HW = 2.27
    for (const s of [-1.01, 1.01]) win(E, at(s), 8.29, 9.53, 0.94, { sur: 0.22, fancy: true })
    plate(pl, E, rect(at(-HW), at(HW), z0, 10.46), front); front.length = 0
    const body: XY[] = [[1.9, DC - HW], [H, DC - HW], [H, DC + HW], [1.9, DC + HW]], BF = walls(body)
    for (const i of [0, 2]) plate(pl, BF[i], rect(0, BF[i].w, z0 - 0.3, 10.46))
    moulding(st, body, false, [[0, 7.3], [0.16, 7.32], [0.16, 7.46], [0, 7.5]], false, (i) => i === 1)
    for (const s of [-2.05, 0, 2.05]) { col(s, 7.42, 9.85, 0.14, st); box(st, E, rect(at(s - 0.17), at(s + 0.17), 9.85, 10.14), 0, 0.24); if (hi) box(st, E, rect(at(s - 0.3), at(s + 0.3), 10.14, 10.42), 0, 0.4) }
    moulding(st, body, false, hi ? [[0, 9.84], [0.06, 9.86], [0.06, 9.96], [0, 9.98]] : [[0, 9.86], [0.07, 9.9], [0, 9.96]])
    moulding(st, body, false, [[0, 10.1], [0.1, 10.14], [0.3, 10.32], [0.3, 10.44], [0, 10.5]])
    // the two sea creatures on waves under the windows
    for (const k of [-1, 1]) {
      const o = at(k * 1.01), g = (pts: XY[], w: number, d: number) => ribbon(pl, E, pts.map(([s, z]): XY => [o + k * s, z]), w, 0, d)
      if (hi) box(st, E, rect(o - 0.8, o + 0.8, 7.5, 8.06), 0, 0.06)
      if (!hi) { g([[-0.74, 7.58], [0.74, 7.58]], 0.14, 0.12); g([[0.1, 7.66], [-0.2, 7.78], [-0.5, 7.76], [-0.62, 7.98]], 0.12, 0.12); g([[0.12, 7.66], [0.14, 8.0]], 0.2, 0.14); continue }
      for (const [z, t] of [[7.55, 0.15], [7.66, 0.11]]) g(Array.from({ length: 13 }, (_, i): XY => [-0.76 + i * 0.127, z + (i % 2 ? 0.035 : -0.02)]), 0.085, t)
      g([[0.05, 7.74], [-0.12, 7.84], [-0.3, 7.84], [-0.46, 7.76], [-0.58, 7.82], [-0.6, 7.93], [-0.7, 8.02]], 0.12, 0.13) // the tail
      g([[-0.02, 7.7], [0.04, 7.84], [0.09, 7.96]], 0.22, 0.18); g([[0.05, 7.93], [0.22, 7.82], [0.34, 7.87]], 0.08, 0.22) // body and arm
      box(pl, E, oval(o + k * 0.12, 8.05, 0.08, 0.09, 8), 0, 0.2)
      g([[0.32, 7.84], [0.38, 7.95], [0.5, 7.98], [0.6, 7.9], [0.74, 8.0]], 0.08, 0.12)
    }
    // ---- its own steep tiled roof, back to the main one
    { const ez = 10.36, e = 2.5, top = 14.1, x0 = H - 0.36, xr = (z: number) => ((14.5 - z) / 3.964) * 2.4 - 0.25
      for (const k of [-1, 1]) {
        const a: V3 = [x0, Y(k * e), ez], b: V3 = [xr(ez), Y(k * e), ez], t: V3 = [x0, Y(0), top], u: V3 = [xr(top) - 0.1, Y(0), top]
        k < 0 ? quad(ti, a, t, u, b) : quad(ti, a, b, u, t)
        const a1: V3 = [x0, Y(k * e), ez - 0.1], b1: V3 = [xr(ez), Y(k * e), ez - 0.1], a2: V3 = [x0, Y(k * (HW - 0.05)), ez - 0.1], b2: V3 = [xr(ez), Y(k * (HW - 0.05)), ez - 0.1]
        k < 0 ? (quad(ti, a1, a, b, b1), quad(ti, a2, a1, b1, b2)) : (quad(ti, a1, b1, b, a), quad(ti, a1, a2, b2, b1))
      }
    }
    // ---- upper stage: a wall 0.36 m thick, closed at the back
    const T = 0.36, slab = (p: Part, o: Contour, h: Contour[], d1 = 0, d0 = -T) => { plate(p, E, o, h, d1); reveal(p, E, o, d0, o, d1); const B = walls([[H, N], [H, SE]])[0], m = o.map(([s, z]): XY => [E.w - s, z]).reverse(); plate(p, B, m, [], -d0) }
    const UW = 1.13
    win(E, at(0), 11.03, 12.24, 0.8, { sur: 0.2, fancy: true })
    { const h = oval(at(0), 12.93, 0.21, 0.15, hi ? 14 : 8), o = oval(at(0), 12.93, 0.31, 0.25, hi ? 14 : 8); front.push(h); plate(st, E, o, [h], 0.07); reveal(st, E, o, 0, o, 0.07); reveal(st, E, h, 0.07, h, -0.2); fill(gl, E, h, -0.2)
      for (const s of [-0.42, 0.42]) box(st, E, rect(at(s - 0.12), at(s + 0.12), 12.82, 13.04), 0, 0.07); if (hi) for (const z of [12.58, 13.26]) box(st, E, rect(at(-0.11), at(0.11), z - 0.08, z + 0.08), 0, 0.07) }
    slab(pl, rect(at(-UW), at(UW), 10.8, 13.56), front)
    slab(pl, rect(at(-HW), at(HW), 10.46, 10.88), [])
    for (const k of [-1, 1]) { const a = k > 0 ? UW : -2.34, b = k > 0 ? 2.34 : -UW; box(st, E, rect(at(a), at(b), 10.84, 10.98), -T, 0.17) }
    for (const s of [-0.93, 0.93]) { col(s, 10.5, 12.98, 0.12, we); box(st, E, rect(at(s - 0.15), at(s + 0.15), 12.98, 13.4), 0, 0.22) }
    if (hi) { // shell and cloth under the window
      box(st, E, rect(at(-0.72), at(0.72), 10.53, 10.82), 0, 0.06)
      for (let i = 0; i < 7; i++) { const t = (Math.PI * (i + 0.5)) / 7; ribbon(pl, E, [[at(0), 10.6], [at(0.2 * Math.cos(t)), 10.58 + 0.2 * Math.sin(t)]], 0.07, 0, 0.13) }
      for (const k of [-1, 1]) ribbon(pl, E, [[0.22, 10.72], [0.36, 10.62], [0.5, 10.72], [0.6, 10.78], [0.66, 10.6]].map(([s, z]): XY => [at(k * s), z]), 0.08, 0, 0.12)
    }
    // entablature and segmental pediment with a shell
    const up: XY[] = [[H - T, Y(-UW)], [H, Y(-UW)], [H, Y(UW)], [H - T, Y(UW)]]
    moulding(st, up, false, [[0, 13.34], [0.1, 13.38], [0.24, 13.5], [0.24, 13.6], [0, 13.62]])
    { const n = hi ? 12 : 6, rr = (r: number, z: number, w: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * 2 - 1; return [at(-t * w), z + r * Math.sqrt(Math.max(0, 1 - t * t * 0.96))] })
      const o: Contour = [[at(-1.38), 13.56], [at(1.38), 13.56], [at(1.38), 13.7], [at(1.16), 13.78], ...rr(0.6, 13.72, 1), [at(-1.16), 13.78], [at(-1.38), 13.7]], h: Contour = [[at(-0.78), 13.68], [at(0.78), 13.68], ...rr(0.4, 13.7, 0.76)]
      slab(st, o, [h], 0.26); reveal(st, E, h, 0.26, h, 0.06); plate(st, E, h, [], 0.06)
      const q = hi ? 9 : 5; for (let i = 0; i < q; i++) { const t = (Math.PI * (i + 0.5)) / q; ribbon(pl, E, [[at(0.1 * Math.cos(t)), 13.7 + 0.03 * Math.sin(t)], [at(0.66 * Math.cos(t)), 13.72 + 0.32 * Math.sin(t)]], hi ? 0.09 : 0.14, 0.06, 0.16) } }
    // pine cone and urns
    turned(we, 0, 0.06, [[0.14, 14.24], [0.08, 14.4], [0.17, 14.47], [0.2, 14.58], [0.15, 14.72], [0.01, 14.86]], hi ? 8 : 5)
    const urn = (s: number, z: number) => turned(we, s, z > 13 ? 0.06 : -0.05, [[0.12, z], [0.06, z + 0.1], [0.15, z + 0.22], [0.13, z + 0.3], [0.2, z + 0.36], [0.17, z + 0.46], [0.01, z + 0.52]], hi ? 8 : 5)
    for (const s of [-0.97, 0.97]) urn(s, 13.86); for (const s of [-1.96, 1.96]) urn(s, 11.72)
    // the scrolls: fish below, leaves above
    for (const k of [-1, 1]) {
      const m = (c0: XY[]): Contour => { const r = c0.map(([s, z]): XY => [at(k * s), z]); return k > 0 ? r : r.reverse() }
      const P = (x: number, y: number): XY => [(552 - x) / 186, 7.35 + (1425 - y) / 186]
      const low = m([P(345, 760), P(120, 760), P(105, 690), P(118, 640), P(160, 612), P(215, 608), P(262, 572), P(272, 625), P(290, 580), P(345, 560)])
      slab(we, low, [], 0.1, -0.22)
      const high = m([P(345, 575), P(296, 560), P(262, 500), P(284, 470), P(270, 440), P(296, 390), P(298, 340), P(345, 308)])
      slab(we, high, [], 0.06, -0.2)
      const spiral = (p: Part, x: number, y: number, r: number, t: number, w: number, d0: number, d: number, e: number) => { const n = hi ? 14 : 6; ribbon(p, E, Array.from({ length: n + 1 }, (_, i) => { const a = e + (i / n) * t * 2 * Math.PI, q = r * (1 - 0.72 * (i / n)); const [s, z] = P(x + q * Math.cos(a), y - q * Math.sin(a)); return [at(k * s), z] as XY }), w, d0, d) }
      spiral(we, 195, 682, 74, 1.3, 0.16, 0.1, 0.34, -1.4); if (hi) { spiral(st, 314, 690, 34, 1.1, 0.07, 0.1, 0.22, 1.5); spiral(st, 314, 600, 28, 1, 0.07, 0.1, 0.22, 0.5); spiral(st, 308, 440, 30, 1.2, 0.07, 0.06, 0.2, 1.5); spiral(st, 318, 350, 22, 1.1, 0.06, 0.06, 0.2, 1); spiral(st, 300, 510, 30, 1, 0.07, 0.06, 0.2, 2) }
    }
    // the stone tablet over the gate and the balls of 1813 that still sit in the wall
    box(st, E, rect(at(-0.34), at(0.34), 6.0, 6.55), 0, 0.06)
    if (hi) for (const [x, y] of [[700, 828], [803, 795], [1452, 790], [1668, 752], [898, 698], [870, 700], [1632, 745], [300, 775], [330, 690], [913, 576], [980, 385], [1083, 341]]) {
      const s = (x - 172) / 62, z = y > 660 ? 1.75 + (1005 - y) / 60.5 : 7.38 + (657 - y) / 62, r = 0.1, ring = (q: number, d: number): V3[] => oval(s, z, q, q, 7).map((v) => E.at(...v, d)), A = ring(r, 0), B = ring(r * 0.75, 0.08), C = E.at(s, z, 0.11)
      for (let i = 0; i < 7; i++) { const j = (i + 1) % 7; quad(wo, A[i], A[j], B[j], B[i]); tri(wo, B[i], B[j], C) }
    }
  }

  return [
    { part: pl, material: finish('white-plaster', 0xeeebe0) },
    { part: st, material: finish('pale-sandstone', 0xdcd4bf) },
    { part: we, material: finish('weathered-stone', 0x8d8878) },
    { part: ti, material: finish('red-tile', 0xa35b48) },
    { part: wo, material: finish('brown-wood', 0x67432f) },
    { part: gl, material: { ...PALETTE.window, color: 0x56605f } },
  ]
}

if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-torhaus-doelitz.glb', 5600, 236e3], [true, 'leipzig-torhaus-doelitz.detail.glb', 20000, 900e3]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Torhaus Dölitz', parts), t = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.15 : 0.25)
    const shell = parts.find((p) => p.material.name === 'weathered-stone')!.part; shell.pos.push(...room.pos); shell.nrm.push(...room.nrm); shell.uv.push(...room.uv)
    const t0 = n(), b0 = size().length
    if (!draft) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB of', (b0 / 1000).toFixed(0), parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
