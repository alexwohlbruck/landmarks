/**
 * St. Cyril's Church, Kyiv: a three-apsed church of the 12th century in the Ukrainian Baroque dress Ivan Hryhorovych-Barskyi gave it
 * in 1748-1760: white walls, a waving west gable, five green pear domes with open-work lanterns. Coarse and detail model from
 * one set of measures; domes, lathes, planes and the writer come from the other Kyiv cathedral generators.
 *
 * Frame: in the code +x runs to the apses (compass 46, bearing -44), +y to the north-west side, z = 0 is the paved yard, origin
 * in the middle of the nave's walls, 30.4720004 E 50.4834928 N, so that the whole plan is centred on the OSM outline.
 *
 * LIFT 2.3: the yard is level in the photos, but the map's ground (Mapterhorn) falls about 2 m from the west front to the
 * apses. The ground meets the doors on the west; towards the apses up to 2.2 m of plain white wall shows below the yard's level.
 *
 * Measured: cameras fitted to seven photos (most marks within 5 px at 1000-1400 px), scaled so that the plan is 31 m long as
 * published (Ukrainian Wikipedia); the nave then comes out 21 m wide, against 18.4 published and 23.8 x 27.4 m in the OSM outline
 * (ODbL), which is a rough rectangle. Heights to about 0.3 m.
 * Estimated: the slope of the main roof, hidden behind the eaves, and the south dormer (only one is clear in the photos).
 * Simplified: stucco leaves and capitals are coarse, no diamond seams on the domes, crosses are solid instead of open-work.
 * Left out: weather stains, small patches of bare brick, plaques, the stone wall round the yard.
 * State: 17 November 2025, whole, without scaffolding. No night photo was found, so nothing is floodlit and the panes are dark.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...), all CC BY-SA 4.0 unless noted:
 *  - Кирилівська церква, Київ 17.11.25.jpg, Liliia2022 (2025: newest state, north-west)
 *  - Кирилівська церква Київ.jpg, 1, 2, 22, 33, Oleksandr Malyon (2024, north-west, west front, south portal)
 *  - Кирилівська церква Київ 80-385-0351 02.jpg, 04 to 07, Klymenko Tatyana (2016, north portal, west gable, apses)
 *  - 05, 10, 12, 13, 15, 16, 19 and 1, 2, 7, 8 Кирилівська церква (Церква святих Кирила та Афанасія Александрійських).jpg, Волтарс (2016, all sides)
 *  - Кирилівська церква-1.JPG, -2.JPG, Nick Grapsy (2012, south-west and south side)
 *  - Кирилівська церква.jpg, AlexanderVovck (2018, north-east); Кирилівська церква (Київ).jpg, Елвіс, CC BY-SA 3.0 (2010, east)
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { baroqueDome, block, domeCross, lathe, ngon, on, plane, plate, raise, save, type Plane } from './kyiv-saint-sophia-cathedral'
import { arc, archRing, band, dir, girdle, head, sheet, shift, soft, stud, type Light, type P2 } from './kyiv-st-volodymyrs-cathedral'
import { closeSeen, cull } from './kyiv-pokrovsky-st-nicholas-cathedral'

const LIFT = 2.3
const WHITE = finish('plaster-white', 0xf1f0ea), GREEN = finish('roof-green', 0x3f7f4f, 0.6), GOLD = finish('gold-leaf', 0xe0ac3c, 0.26, 1), TERRA = finish('panel-terracotta', 0x94503e)
const GLASS = { name: 'glass', color: 0x46525a, roughness: 0.3 }
const WOOD = finish('door-wood', 0x7c3f26, 0.7), IRON = finish('iron-dark', 0x35373a, 0.6), BRICK = finish('brick-tan', 0xb98c6e), OCHRE = finish('plaster-ochre', 0xd0b064)

const X = 12.75, Y = 10.5, CX = 11.21, RC = 5.54, RS = 2.9, SY = 7.6, XD = 2.65
const PY = (s: number, y: number): Plane => ({ o: [0, s * y, 0], u: [-s, 0, 0], n: [0, s, 0] })
const PX = (s: number, x: number): Plane => ({ o: [s * x, 0, 0], u: [0, s, 0], n: [s, 0, 0] })
const sides = [1, -1], rad = Math.PI / 180

export function church(fine: boolean) {
  const W = new Part(), G = new Part(), AU = new Part(), BR = new Part()
  const GL = new Part(), WD = fine ? new Part() : BR, IR = fine ? new Part() : BR, BK = new Part(), OC = fine ? new Part() : W
  const seg = fine ? 5 : 2

  // ===== ornament =====
  /** A plume of stucco over a window: a boss with leaves to both sides. */
  const plume = (P: Plane, u: number, z: number, r: number) => { if (!fine) return; stud(W, P, u, z + 0.16, 0.2, 0.26, 0, 0.16); for (const m of sides) for (const [a, k] of [[0.42, 0.32], [0.78, 0.3], [1.15, 0.26], [1.5, 0.2]]) stud(W, P, u + m * (r + 0.12) * Math.sin(a), z - r + (r + 0.14) * Math.cos(a), 0.12, k, 0, 0.1, -m * a) }
  /** A branch of stucco leaves growing from (u, z) along angle `a` (0 is up), `k` long. */
  const spray = (P: Plane, u: number, z: number, k: number, a = 0, n = 3) => { const S = Math.sin(a), C = Math.cos(a); for (let i = 0; i < n; i++) { const t = k * (0.18 + (0.55 * i) / n); for (const m of sides) { const b = a + m * (0.75 - i * 0.1), q = k * (0.25 - i * 0.03); stud(W, P, u + S * t + Math.sin(b) * q, z + C * t + Math.cos(b) * q, 0.095, q * 1.05, 0, 0.1, -b) } } stud(W, P, u + S * k * 0.82, z + C * k * 0.82, 0.1, k * 0.2, 0, 0.11, -a) }
  const sill = (P: Plane, l: Light) => { if (fine) block(G, P, l.u - l.w / 2 - 0.22, l.u + l.w / 2 + 0.22, l.sill - 0.07, l.sill + 0.08, 0, 0.17) }
  /** A wall with its windows; low: dark panes on a plain wall. */
  const face = (P: Plane, a: number, b: number, z0: number, z1: number, L: Light[], top?: P2[]) => {
    if (fine) { sheet(W, P, top ?? [[a, z1], [b, z1]], z0, L.map((l) => ({ depth: 0.6, fill: GL, rev: W, bars: l.fill ? undefined : WD, fr: [0.2, 0.09] as [number, number], ...l })), { seg }); for (const l of L) { if (!l.flat && !l.fill) sill(P, l); if (l.w > 0.8) { const n = Math.round((l.top - l.sill) / 0.55); for (let i = 1; i < n; i++) { const z = l.sill + ((l.top - l.sill) * i) / n, e = z > l.top - l.w / 2 ? l.w * 0.3 : l.w / 2; block(WD, P, l.u - e, l.u + e, z - 0.025, z + 0.025, -(l.depth ?? 0.6), -(l.depth ?? 0.6) + 0.05, false) } } } return }
    if (top) sheet(W, P, top, z0, []); else W.quad(on(P, a, z0), on(P, b, z0), on(P, b, z1), on(P, a, z1))
    for (const l of L) sheet(l.fill ?? GL, shift(P, 0, 0.08), head(l, 2), l.sill, [])
  }
  /** A flat moulded frame along an outline. */
  const frame = (P: Plane, l: P2[], w: number, d = 0.1) => { // closed outline, clockwise seen from outside
    if (!fine) return
    const n = l.length, inn = l.map((p, i) => { const a = l[(i + n - 1) % n], b = l[(i + 1) % n], e = (s: P2, t: P2) => { const k = Math.hypot(t[0] - s[0], t[1] - s[1]); return [(t[1] - s[1]) / k, -(t[0] - s[0]) / k] }, q = e(a, p), r = e(p, b), m = 1 + q[0] * r[0] + q[1] * r[1]; return [p[0] + ((q[0] + r[0]) * w) / m, p[1] + ((q[1] + r[1]) * w) / m] as P2 })
    band(W, P, [...l, l[0]], [...inn, inn[0]], 0, d, false)
  }

  // ===== walls =====
  const w = (u: number, sill: number, top: number, ww = 0.95, o: Partial<Light> = {}): Light => ({ u, w: ww, sill, top, ...o })
  for (const s of sides) {
    const P = PY(s, Y), x = (v: number) => -s * v
    const L: Light[] = [w(x(-8.85), 3.55, 5.45, 1.1), w(x(-8.85), 7.2, 10.75, 1.15), w(x(-3.65), 2.45, 4.75, 1.15), w(x(8.75), 4.65, 6.95, 1), w(x(8.75), 7.75, 10.8, 1), ...[0.75, 2.6, 4.45].map((v) => w(x(v), 7.75, 11, 1))]
    L.push(s > 0 ? w(x(-3.65), 8.9, 10.75, 1.1) : w(x(-3.65), 7.6, 10.6, 1.1))
    if (fine) { L.push(w(x(-7.4), 3.2, 4.2, 0.5, { fr: [0.08, 0.05], depth: 0.35 })); if (s > 0) L.push(w(x(0), 3.1, 4.6, 0.4, { flat: true, fr: [0.08, 0.05], depth: 0.3 }), w(x(-4.4), 8.25, 8.7, 0.18, { flat: true, depth: 0.25, bars: undefined, fr: undefined }), w(x(-5.15), 5.5, 6.3, 0.18, { flat: true, depth: 0.25, bars: undefined, fr: undefined })) }
    face(P, -X, X, 0, 12.2, L); for (const l of L) if (l.top > 10) plume(P, l.u, l.top + 0.25, l.w / 2 + 0.25)
    for (const [a, b] of [[-X, -11.3], [-6.8, -5.35], [-2.1, -0.95], [5.75, 6.8], [11.5, X]]) { const [p, q] = [Math.min(x(a), x(b)), Math.max(x(a), x(b))]; block(W, P, p, q, -LIFT, 11.3, 0, fine ? 0.12 : 0.15, false); cap(P, p, q, 0.12) }
    if (fine) { // the downpipes
      for (const v of [-0.65, 7.25]) pipe(...xy(on(P, x(v), 0, 0.2)))
    }
  }
  function xy(p: V3): P2 { return [p[0], p[1]] }
  function pipe(a: number, b: number, top = 12.5) { lathe(G, [a, b], [[0.09, -LIFT], [0.09, top]], 5, true) }
  /** The capital of a pilaster strip, up to the eave. */
  function cap(P: Plane, a: number, b: number, d: number) {
    const st: P2[] = fine ? [[0, 11.25], [0.1, 11.3], [0.06, 11.4], [0.12, 12.0], [0.2, 12.1], [0.2, 12.3], [0.45, 12.9], [0.45, 13.06]] : [[0, 11.25], [0.12, 11.4], [0.45, 13.06]]
    const l = [on(P, a, 0, 0), on(P, a, 0, d), on(P, b, 0, d), on(P, b, 0, 0)].map(xy); girdle(W, l, st)
    if (fine) for (const u of [a + 0.3, (a + b) / 2, b - 0.3]) stud(W, P, u, 11.72, 0.2, 0.26, d + 0.08, 0.12)
  }
  if (fine) for (const s of sides) for (const m of sides) pipe(m * (X + 0.14), s * (Y + 0.14), 12.1)

  // apses: flat faces that hold the windows, narrower ones between
  const ring = (c: P2, r: number, a: number[]): P2[] => a.map((d) => [c[0] + r * Math.cos(d * rad), c[1] + r * Math.sin(d * rad)])
  const A0 = [-62.1, -50, -37.5, -17, -11, 11, 17, 37.5, 50, 62.1], AN = [-68.6, -44, -17, 17, 42, 66, 90], A1 = (s: number) => (s > 0 ? AN : AN.map((a) => -a).reverse())
  const mid = ring([CX, 0], RC, A0), sid = sides.map((s) => ring([X, s * SY], RS, A1(s))); sid[0][0] = mid[mid.length - 1]; sid[1][sid[1].length - 1] = mid[0] // no gap where they meet
  const F = (l: P2[], i: number) => plane([...l[i], 0] as V3, [...l[i + 1], 0] as V3), len = (l: P2[], i: number) => Math.hypot(l[i + 1][0] - l[i][0], l[i + 1][1] - l[i][1])
  for (let i = 0; i < mid.length - 1; i++) {
    const P = F(mid, i), b = len(mid, i), on3 = i === 2 || i === 4 || i === 6, L = on3 ? [w(b / 2, 4.5, 7.1, 1.0)] : []
    face(P, 0, b, 0, 12.2, L)
    if (on3) { const c = b / 2, h = i === 4 ? 0.82 : 0.72; frame(P, [[c - h, 8.3], [c - h, 11.1 - h], ...arc(c, 11.1 - h, h, 6).slice(1, -1), [c + h, 11.1 - h], [c + h, 8.3]], 0.16, 0.12); if (fine) { block(W, P, c - h - 0.1, c + h + 0.1, 8.12, 8.3, 0, 0.2); stud(W, P, c, 7.55, 0.26, 0.2, 0, 0.14) } plume(P, c, 11.1, h) }
  }
  for (const [j, l] of sid.entries()) for (let i = 0; i < l.length - 1; i++) { const P = F(l, i), b = len(l, i), on = i === (j ? 3 : 2); face(P, 0, b, 0, 12.2, on ? [w(b / 2, 4.5, 7.1, 1.0)] : []); if (fine && on) stud(W, P, b / 2, 7.55, 0.26, 0.2, 0, 0.14) }

  // ===== west front =====
  const P = PX(-1, X)
  {
    const L: Light[] = [-2.45, 0, 2.45].map((u) => w(u, 7.6, 10.3, 0.85)); for (const m of sides) L.push(w(m * 7.15, 7.6, 10.2, 0.9), w(m * 7.0, 1.15, 2.4, 0.95, { fr: [0.1, 0.05], flat: true, depth: 0.25 }))
    face(P, -Y, Y, 0, 12.2, L); for (const l of L) if (l.top > 10) plume(P, l.u, l.top + 0.25, l.w / 2 + 0.25)
    for (const m of sides) {
      const [a, b] = m > 0 ? [8.75, Y] : [-Y, -8.75]; block(W, P, a, b, -LIFT, 11.3, 0, fine ? 0.12 : 0.15, false); cap(P, a, b, 0.12)
      // the two buttresses, thicker below a green ledge
      const c = m * 4.72, line = (h: number, d: number) => [on(P, c - h, 0, 0), on(P, c - h, 0, d), on(P, c + h, 0, d), on(P, c + h, 0, 0)].map(xy)
      girdle(W, line(0.88, 1), fine ? [[0, 0], [0, 4.1], [0.06, 4.14], [0.06, 4.32], [0.12, 4.36], [0.12, 4.56], [0.2, 4.6], [0.2, 4.8]] : [[0, 0], [0, 4.2], [0.2, 4.8]]); girdle(G, line(0.88, 1), [[0.2, 4.8], [0.24, 4.82], [0.24, 4.88], [-0.3, 5.12]])
      girdle(W, line(0.73, 0.7), fine ? [[0, 5], [0, 11.25], [0.1, 11.3], [0.06, 11.4], [0.12, 12.0], [0.2, 12.1], [0.2, 12.3], [0.5, 12.9], [0.5, 13.06]] : [[0, 5], [0, 11.25], [0.12, 11.4], [0.5, 13.06]])
      if (fine) for (const u of [-0.45, 0, 0.45]) stud(W, P, c + u, 11.72, 0.2, 0.26, 0.78, 0.12)
      // blind panels, two tiers
      for (const [z0, z1, h, k] of [[4.4, 6.5, 0.85, 0.5], [0.85, 3.05, 0.8, 0.45]]) { const q = m * 2.72; frame(P, [[q - h, z0], [q - h, z1], [q - k, z1], ...arc(q, z1, k, 6).slice(1, -1), [q + k, z1], [q + h, z1], [q + h, z0]], 0.13, 0.13) }
    }
    if (fine) { const o = arc(0, 5.4, 1.02, 18, Math.PI, -Math.PI), q = arc(0, 5.4, 0.86, 18, Math.PI, -Math.PI); band(W, P, o, q, 0, 0.16, false); frame(P, [[-1.15, 6.9], [-1.15, 9.95], [-0.84, 9.95], ...arc(0, 9.95, 0.84, 8).slice(1, -1), [0.84, 9.95], [1.15, 9.95], [1.15, 6.9]], 0.12, 0.11) }
  }
  /** A portal: two supports with capitals, an arched hood with a shell of leaves, an iron-bound door. */
  const portal = (P: Plane, c: number, top: number) => {
    const r = 1.42, z = 3.05
    plate(WD, P, [[c - 0.78, 0.06], [c + 0.78, 0.06], ...arc(c, top - 0.3, 0.78, fine ? 6 : 2, 0, Math.PI).map(([u, v]) => [u, top - 0.3 + (v - top + 0.3) * 0.38] as P2)], 0, 0.1)
    if (fine) { for (const u of [-0.74, -0.37, 0, 0.37, 0.74]) block(IR, P, c + u - 0.025, c + u + 0.025, 0.06, top - 0.16, 0.1, 0.16); for (let k = 0; k < 7; k++) block(IR, P, c - 0.76, c + 0.76, 0.1 + k * 0.38, 0.15 + k * 0.38, 0.1, 0.165) }
    for (const m of sides) {
      const u = c + m * 1.18
      block(W, P, u - 0.33, u + 0.33, -LIFT, 0.75, 0, 0.5)
      if (fine) { block(W, P, u - 0.28, u + 0.28, 0.75, 0.95, 0, 0.42); block(W, P, u - 0.2, u + 0.2, 0.95, 2.45, 0, 0.3, false); block(W, P, u - 0.27, u + 0.27, 2.45, 2.92, 0, 0.36); stud(W, P, u, 2.68, 0.22, 0.2, 0.36, 0.1); block(G, P, u - 0.38, u + 0.38, 2.92, 3.0, 0, 0.48) } else block(W, P, u - 0.2, u + 0.2, 0.75, 3, 0, 0.3)
    }
    const n = fine ? 8 : 4, o = arc(c, z - 0.05, r, n), q = arc(c, z - 0.05, r - 0.24, n); band(W, P, o, q, 0, 0.34, false)
    for (let i = 0; i < n; i++) { const g = arc(c, z - 0.05, r + 0.07, n); G.quad(on(P, ...o[i], 0.34), on(P, ...o[i + 1], 0.34), on(P, ...g[i + 1], 0.34), on(P, ...g[i], 0.34)); soft(G, [on(P, ...g[i], 0.34), on(P, ...g[i + 1], 0.34), on(P, ...g[i + 1], 0), on(P, ...g[i], 0)], [g[i], g[i + 1], g[i + 1], g[i]].map(([a, b]) => dir(P, a - c, b - z, 0))) }
    if (fine) { stud(W, P, c, 3.6, 0.28, 0.34, 0, 0.18); for (const m of sides) for (const [a, k, l] of [[0.5, 0.45, 0.5], [0.95, 0.6, 0.55], [1.5, 0.72, 0.42]]) stud(W, P, c + m * k * Math.sin(a), 3.35 + 0.5 * Math.cos(a) * k, 0.13, l * 0.75, 0, 0.12, -m * a) }
  }
  portal(P, 0, 2.95); portal(PY(1, Y), -2.85, 2.7)
  { // the south portal laid bare in the 12th-century brick: a stepped arch in a rectangle of brickwork
    const Q = PY(-1, Y), c = 2.85, n = fine ? 8 : 4
    plate(BK, Q, [[c - 1.95, 1.3], [c - 1.05, 1.3], [c - 1.05, 2.8], ...arc(c, 2.8, 1.05, n).slice(1, -1), [c + 1.05, 2.8], [c + 1.05, 1.3], [c + 1.95, 1.3], [c + 1.95, 4.75], [c - 1.95, 4.75]], 0, 0.08)
    if (fine) { const a = (r: number): P2[] => [[c - r, 0.05], ...arc(c, 2.8, r, n), [c + r, 0.05]]; band(OC, Q, a(1.45), a(1.18), 0, 0.17, false); band(W, Q, a(1.18), a(0.98), 0, 0.12, false); plate(OC, Q, [[c - 0.98, 2.75], [c + 0.98, 2.75], ...arc(c, 2.8, 0.98, n).reverse().slice(1, -1)], 0, 0.06); for (const k of [0.15]) archRing(BK, Q, c, 2.8, 1.45, 1.72, 2.8, 0.08, 0.08 + k, n) }
    plate(WD, Q, [[c - 0.8, 0.06], [c + 0.8, 0.06], [c + 0.8, 2.5], [c - 0.8, 2.5]], 0, 0.1); if (fine) { block(IR, Q, c - 0.02, c + 0.02, 0.06, 2.4, 0.1, 0.165); for (const z of [0.4, 1.8]) for (const m of sides) block(IR, Q, c + m * 0.42 - 0.3, c + m * 0.42 + 0.3, z, z + 0.08, 0.1, 0.165); block(WD, Q, c - 1.0, c + 1.0, 2.5, 2.74, 0, 0.2) }
  }

  // ===== cornice and eaves =====
  const CORN: P2[] = fine ? [[0, 11.45], [0.1, 11.5], [0.1, 11.62], [0.03, 11.66], [0.05, 12.05], [0.16, 12.1], [0.16, 12.3], [0.3, 12.5], [0.3, 12.65], [0.55, 12.95], [0.55, 13.06]] : [[0, 11.45], [0.1, 12.1], [0.55, 13.06]]
  const EAVE: P2[] = [[0, 13.06], [0.68, 13.06], [0.68, 13.18]], inner = (l: P2[]) => { girdle(W, l, CORN); girdle(G, l, EAVE) }
  const stars = (P: Plane, a: number, b: number) => { if (!fine) return; const n = Math.max(1, Math.round((b - a) / 0.85)), s = (b - a) / n; for (let i = 0; i < n; i++) stud(W, P, a + s * (i + 0.5), 11.86, 0.12, 0.12, 0.04, 0.08) }
  girdle(W, [[-X, -Y], [X, -Y]], CORN); girdle(W, [[X, Y], [-X, Y]], CORN); girdle(W, [[-X, Y], [-X, -Y]], CORN)
  girdle(G, [[-X, -5.45], [-X, -Y], [X, -Y], [X, -Y + 0.6]], EAVE); girdle(G, [[X, Y - 0.6], [X, Y], [-X, Y], [-X, 5.45]], EAVE)
  girdle(G, [[-X, 5.45], [-X - 0.7, 5.45], [-X - 0.7, -5.45], [-X, -5.45]], EAVE); W.quad([-X - 0.7, -5.45, 13.06], [-X - 0.7, 5.45, 13.06], [-X, 5.45, 13.06], [-X, -5.45, 13.06])
  const flat = (x0: number, x1: number, y: number) => G.quad([x0, -y, 13.18], [x1, -y, 13.18], [x1, y, 13.32], [x0, y, 13.32])
  G.quad([-X - 1.38, -6.13, 13.18], [-X + 0.3, -6.13, 13.3], [-X + 0.3, 6.13, 13.3], [-X - 1.38, 6.13, 13.18]); for (const s of sides) { const q: V3[] = [[-X - 0.68, s * 6.13, 13.18], [-X + 0.3, s * 6.13, 13.3], [-X + 0.3, s * (Y + 0.68), 13.3], [-X - 0.68, s * (Y + 0.68), 13.18]]; s > 0 ? G.quad(q[0], q[1], q[2], q[3]) : G.quad(q[3], q[2], q[1], q[0]) } void flat
  inner(mid); for (const l of sid) inner(l)
  for (const s of sides) stars(PY(s, Y), -X + 1.3, X - 1.3)
  for (const [a, b] of [[-8.7, -5.5], [-3.9, 3.9], [5.5, 8.7]]) stars(P, a, b)
  for (const l of [mid, ...sid]) for (let i = 1; i < l.length - 2; i++) stars(F(l, i), 0, len(l, i))

  // ===== roofs =====
  { const o: V3[] = [[-X + 0.3, -Y - 0.68, 13.18], [X + 0.68, -Y - 0.68, 13.18], [X + 0.68, Y + 0.68, 13.18], [-X + 0.3, Y + 0.68, 13.18]], i: V3[] = [[XD - 3.6, -3.6, 17.5], [XD + 3.6, -3.6, 17.5], [XD + 3.6, 3.6, 17.5], [XD - 3.6, 3.6, 17.5]]; for (let k = 0; k < 4; k++) G.quad(o[k], o[(k + 1) % 4], i[(k + 1) % 4], i[k]) }
  sid.forEach((_, j) => { const s = sides[j], a1 = A1(s), e = ring([X, s * SY], RS + 0.68, a1), t: V3 = [10.4, s * SY, 15]; for (let k = 0; k < e.length - 1; k++) soft(G, [[...e[k], 13.18], [...e[k + 1], 13.18], t] as V3[], [a1[k], a1[k + 1], (a1[k] + a1[k + 1]) / 2].map((a) => [Math.cos(a * rad), Math.sin(a * rad), 1.9] as V3)) })
  { // the shell over the middle apse, running back to the drum
    const pr: P2[] = fine ? [[RC + 0.68, 13.18], [5.7, 14.05], [4.8, 15.0], [3.5, 16.05], [1.9, 16.85], [0, 17.15]] : [[RC + 0.68, 13.18], [5.0, 14.9], [3.0, 16.35], [0, 17.15]], ks = fine ? A0 : A0.filter((_, i) => i % 2 === 0 || i === 9 || i === 5)
    const nr = pr.map((_, k) => { const a = pr[Math.max(0, k - 1)], b = pr[Math.min(pr.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
    const ang = ks.map((a) => a * rad), V = (j: number, a: number): V3 => [CX + pr[j][0] * Math.cos(a), pr[j][0] * Math.sin(a), pr[j][1]], N = (j: number, a: number): V3 => [nr[j][0] * Math.cos(a), nr[j][0] * Math.sin(a), nr[j][1]]
    for (let k = 0; k < pr.length - 1; k++) {
      for (let i = 0; i < ang.length - 1; i++) { const a = ang[i], b = ang[i + 1]; k < pr.length - 2 ? soft(G, [V(k, a), V(k, b), V(k + 1, b), V(k + 1, a)], [N(k, a), N(k, b), N(k + 1, b), N(k + 1, a)]) : soft(G, [V(k, a), V(k, b), V(k + 1, b)], [N(k, a), N(k, b), [0, 0, 1]]) }
      for (const s of sides) { const A = V(k, s * ang[ang.length - 1]), B = V(k + 1, s * ang[ang.length - 1]), q: V3[] = [A, [6, A[1], A[2]], [6, B[1], B[2]], B], m: V3[] = [k, k, k + 1, k + 1].map((j) => [0, s * nr[j][0], nr[j][1]]); s > 0 ? soft(G, q, m) : soft(G, [q[3], q[2], q[1], q[0]], [m[3], m[2], m[1], m[0]]) }
    }
  }
  for (const s of sides) { // the small dormers of the loft
    const x = -3.3, o = 9.9, z = 13.25, w = 0.75, q = (u: number, y: number, h: number): V3 => [x + u * -s, s * y, h], P = PY(s, o)
    G.quad(on(P, -x * s - w, z), on(P, -x * s + w, z), on(P, -x * s + w, 14.75), on(P, -x * s - w, 14.75)); G.tri(on(P, -x * s - w, 14.75), on(P, -x * s + w, 14.75), on(P, -x * s, 15.35))
    G.quad(q(w, o, z), q(w, 5.5, z), q(w, 5.5, 14.75), q(w, o, 14.75)); G.quad(q(-w, 5.5, z), q(-w, o, z), q(-w, o, 14.75), q(-w, 5.5, 14.75))
    G.quad(q(w + 0.15, o + 0.2, 14.7), q(w + 0.15, 5.5, 14.7), q(0, 5.5, 15.42), q(0, o + 0.2, 15.42)); G.quad(q(-w - 0.15, 5.5, 14.7), q(-w - 0.15, o + 0.2, 14.7), q(0, o + 0.2, 15.42), q(0, 5.5, 15.42))
    if (fine) { block(WD, P, -x * s - 0.45, -x * s + 0.45, 14.05, 14.62, 0, 0.08) }
  }

  // ===== the west gable =====
  const half: P2[] = [[10.45, 13.25], [10.35, 14.0], [9.7, 14.6], [9.0, 14.9], [8.2, 14.95], [7.8, 15.15], [7.2, 15.8], [6.3, 16.4], [5.4, 16.8], [4.7, 16.85], [4.25, 17.25], [3.65, 18.0], [2.98, 18.3], [2.2, 18.3], [2.05, 18.45], [1.6, 19.05], [0.9, 19.55], [0, 19.72]]
  const pick = fine ? half : half.filter((_, i) => [0, 1, 3, 4, 6, 9, 11, 12, 13, 16, 17].includes(i)), line = [...pick.map(([u, z]) => [-u, z] as P2), ...[...pick].reverse().slice(1)], T = 0.6
  {
    const inn = (k: number) => line.map(([u, z], i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [Math.abs(u) < 0.01 ? 0 : u + ((b[1] - a[1]) / l) * k, i === 0 || i === line.length - 1 ? z : z - ((b[0] - a[0]) / l) * k] as P2 })
    const Q = shift(P, 0, 0.02), R: Plane = PX(1, -(X - T))
    sheet(W, Q, line, 13.2, fine ? [{ u: 0, w: 1.05, sill: 14.6, top: 16.3, depth: 0.3, fill: W, rev: W, fr: [0.16, 0.1] }] : []); sheet(W, R, line, 13.2, [])
    if (!fine) sheet(W, shift(Q, 0, 0), line, 13.2, [])
    for (let i = 0; i < line.length - 1; i++) { // the green sheet over the edge, and the mouldings under it
      const [a, b] = [line[i], line[i + 1]], o = fine ? inn(-0.1) : inn(-0.1), A = o[i], B = o[i + 1], f = 0.34
      G.quad(on(P, ...A, f), on(P, ...B, f), on(P, ...B, -T - 0.12), on(P, ...A, -T - 0.12)); G.quad(on(P, ...a, f), on(P, ...b, f), on(P, ...B, f), on(P, ...A, f)); G.quad(on(P, ...B, -T - 0.12), on(P, ...b, -T - 0.12), on(P, ...a, -T - 0.12), on(P, ...A, -T - 0.12)) // over the edge, front, back
      G.quad(on(P, ...a, -T - 0.12), on(P, ...b, -T - 0.12), on(P, ...b, -T), on(P, ...a, -T))
      const c = inn(0.3), d = inn(0.62); if (fine) { W.quad(on(P, ...c[i], 0.2), on(P, ...c[i + 1], 0.2), on(P, ...b, 0.34), on(P, ...a, 0.34)); W.quad(on(P, ...c[i], 0.02), on(P, ...c[i + 1], 0.02), on(P, ...c[i + 1], 0.2), on(P, ...c[i], 0.2)) } else W.quad(on(P, ...c[i], 0.02), on(P, ...c[i + 1], 0.02), on(P, ...b, 0.34), on(P, ...a, 0.34))
      if (fine && i > 0 && i < line.length - 2) { W.quad(on(P, ...d[i], 0.02), on(P, ...d[i + 1], 0.02), on(P, ...inn(0.5)[i + 1], 0.12), on(P, ...inn(0.5)[i], 0.12)); W.quad(on(P, ...inn(0.5)[i], 0.12), on(P, ...inn(0.5)[i + 1], 0.12), on(P, ...inn(0.46)[i + 1], 0.02), on(P, ...inn(0.46)[i], 0.02)) }
    }
    for (const m of sides) {
      block(W, Q, m * 2.6 - 0.34, m * 2.6 + 0.34, 13.3, fine ? 17.3 : 18.2, 0, 0.16, false); if (fine) { block(W, Q, m * 2.6 - 0.42, m * 2.6 + 0.42, 17.3, 18.25, 0, 0.3); stud(W, Q, m * 2.6, 17.75, 0.25, 0.3, 0.3, 0.12); frame(Q, [[m * 5.35 - 0.55, 14.0], [m * 5.35 - 0.55, 15.5], [m * 5.35, 15.85], [m * 5.35 + 0.55, 15.5], [m * 5.35 + 0.55, 14.0]], 0.12, 0.1) }
      if (fine) {
        for (const [u, z, k, a] of [[3.75, 13.85, 1.7, 0], [3.45, 13.85, 1.0, -0.5], [4.1, 13.85, 1.0, 0.5], [3.6, 16.0, 1.5, 0.35], [6.3, 13.95, 1.6, 0.95], [8.0, 13.85, 1.9, 1.35], [0.95, 13.9, 1.0, 0.7], [1.0, 14.5, 1.3, 0.25], [1.15, 15.5, 1.1, 0.1], [0.8, 16.5, 0.9, 0.8], [0.75, 17.3, 0.8, 0.4], [0.5, 18.0, 0.7, 0.7]]) spray(Q, m * u, z, k, m * a)
        for (const e of [-0.17, 0, 0.17]) block(W, Q, m * 2.6 + e - 0.045, m * 2.6 + e + 0.045, 13.5, 17.2, 0.16, 0.22, false)
        const c = m * 5.35; block(W, Q, c - 0.72, c + 0.72, 13.75, 13.98, 0, 0.2); for (const e of sides) { stud(W, Q, c + e * 0.45, 15.95, 0.34, 0.14, 0.08, 0.14, -e * 0.5); stud(W, Q, c + e * 0.78, 15.65, 0.16, 0.16, 0, 0.14) } stud(W, Q, c, 16.1, 0.2, 0.22, 0.05, 0.16)
      }
    }
    if (fine) { band(W, Q, arc(0, 17.55, 0.58, 12, Math.PI, -Math.PI), arc(0, 17.55, 0.46, 12, Math.PI, -Math.PI), 0, 0.14, false); stud(W, Q, 0, 18.35, 0.3, 0.2, 0, 0.14); stud(W, Q, 0, 16.75, 0.4, 0.2, 0, 0.14) }
    // pedestals with gilded suns
    for (const [u, z, h, r] of [[0, 19.6, 1.1, 0.5], [-6.7, 16.0, 1.0, 0.5], [6.7, 16.0, 1.0, 0.5]] as number[][]) {
      const c: P2 = xy(on(P, u, 0, -T / 2)), q: P2[] = [[c[0] - r, c[1] - r], [c[0] + r, c[1] - r], [c[0] + r, c[1] + r], [c[0] - r, c[1] + r]], l = [...q, q[0]]
      box4(W, q, fine ? [[0, z], [0, z + h * 0.72], [0.1, z + h * 0.8], [0.1, z + h]] : [[0, z], [0.08, z + h]]); box4(G, q, [[0.1, z + h], [0.17, z + h + 0.01], [0.17, z + h + 0.07], [-r, z + h + 0.28]]); void l
      domeCross(AU, c, z + h + 0.25, z + h + 1.85, 0.07, { star: true, fine })
    }
    for (const u of [-10.3, -2.6, 2.6, 10.3]) { const c = xy(on(P, u, 0, -T / 2)), z = Math.abs(u) > 5 ? 14.05 : 18.35; lathe(G, c, [[0.28, z], [0, z + 0.4]], 4); domeCross(AU, c, z + 0.3, z + 1.55, 0.06, { star: true, fine }) }
  }
  function box4(p: Part, q: P2[], st: P2[]) { const c: P2 = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2], r = (q[2][0] - q[0][0]) / 2; lathe(p, c, st.map(([o, z]) => [(r + o) * Math.SQRT2, z] as P2), 4, false, 0) }
  { // the roof behind it, between the towers, back to the drum
    const pr: P2[] = [[4.5, 13.3], [4.5, 15.4], [4.0, 16.8], [3.0, 17.9], [1.7, 18.7], [0, 19.1]], x0 = -X + T - 0.1, x1 = -1.5
    for (const s of sides) for (let k = 0; k < pr.length - 1; k++) { const p = k ? G : W, q: V3[] = [[x1, s * pr[k][0], pr[k][1]], [x0, s * pr[k][0], pr[k][1]], [x0, s * pr[k + 1][0], pr[k + 1][1]], [x1, s * pr[k + 1][0], pr[k + 1][1]]]; s > 0 ? p.quad(q[0], q[1], q[2], q[3]) : p.quad(q[3], q[2], q[1], q[0]) }
  }

  // ===== domes =====
  const M = { wall: W, trim: W, roof: G, gold: W, window: GL, dark: BR, bar: fine ? WD : undefined }
  /** A lantern of flat red-brown panels between white shafts, under an onion with its spike. */
  const lantern = (at: P2, r: number, z0: number, z1: number, eave: number, n: number, bulb: P2[]) => {
    const h = z1 - z0, k = fine ? 12 : 6, ze = z1 - h * 0.28
    lathe(W, at, fine ? [[r * 0.9, z0 - 0.16], [r * 1.24, z0 - 0.12], [r * 1.24, z0 + 0.02], [r * 0.9, z0 + 0.08]] : [[r * 1.05, z0 - 0.16], [r * 1.24, z0 - 0.06], [r * 0.9, z0 + 0.08]], k, true)
    lathe(BR, at, [[r * 0.92, z0], [r * 0.92, ze + 0.05]], k, true)
    for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, c: P2 = [at[0] + r * Math.cos(a), at[1] + r * Math.sin(a)], w = r * (fine ? 0.11 : 0.17); if (fine) lathe(W, c, [[w, z0], [w, ze + 0.02]], 4, true, a); else { const P: Plane = { o: [c[0], c[1], 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }; W.quad(on(P, -w, z0, 0.05), on(P, w, z0, 0.05), on(P, w, ze, 0.05), on(P, -w, ze, 0.05)) } }
    lathe(W, at, fine ? [[r * 0.9, ze - 0.03], [r * 1.13, ze], [r * 1.13, ze + h * 0.09], [r * 1.22, ze + h * 0.12], [eave, z1 - 0.07], [eave, z1]] : [[r * 0.9, ze], [r * 1.15, ze + h * 0.05], [eave, z1]], k, true); lathe(G, at, [[eave, z1], [bulb[0][0] * 0.8, z1 + 0.14]], k, true)
    lathe(G, at, fine ? bulb : bulb.filter((_, i) => [0, 2, 4, 5, 7].includes(i)), fine ? 10 : 5, true)
  }
  /** The coarse dome: drum, panes, eave with its underside, all on the same corners so that no gap opens. */
  const coarse = (at: P2, n: number, R: number, z0: number, dome: P2[], ww: number, sill: number, top: number) => {
    const c = ngon(at, R, n, 0, 0), b = 2 * R * Math.sin(Math.PI / n), e = dome[0][1]
    lathe(W, at, [[R, z0], [R, e]], n); lathe(G, at, [[R * 0.96, e], dome[0]], n); lathe(G, at, dome, n, true)
    for (let i = 0; i < n; i++) sheet(GL, shift(plane(c[i], c[(i + 1) % n]), 0, 0.08), head({ u: b / 2, w: ww, sill, top }, 2), sill, [])
  }
  for (const x of [-8.25, 9.05]) for (const s of sides) {
    const at: P2 = [x, s * 7.15], R = 2.5, z0 = 13.6
    if (!fine) coarse(at, 8, R, z0, [[2.78, 19.15], [1.85, 19.55], [1.9, 20.4], [1.6, 21.4], [0.98, 22.2], [0.82, 23.0]], 0.7, 15.65, 17.5); else baroqueDome(M, { at, sides: 8, drum: { r: R, z0, z1: 19.1, window: { w: 0.62, sill: 15.65, top: 17.5, bars: [1, 4], frame: 0.12 }, cornice: [0.18, 0.5] }, dome: [[2.78, 19.15], [1.84, 19.55], [1.92, 20.15], [1.85, 20.8], [1.6, 21.4], [1.12, 22.0], [0.9, 22.45], [0.82, 23.0]] }, fine)
    lantern(at, 0.72, 23.1, 24.5, 1.04, fine ? 10 : 5, [[0.36, 24.52], [0.62, 24.82], [0.71, 25.25], [0.65, 25.68], [0.4, 26.05], [0.13, 26.3], [0.08, 27.0], [0.04, 28.15]])
    domeCross(AU, at, 28.25, 30.1, 0.19, { fine, span: 0.66 })
    if (fine) { const c = Array.from({ length: 8 }, (_, i) => { const a = ((i - 0.5) * Math.PI) / 4; return [at[0] + R * Math.cos(a), at[1] + R * Math.sin(a), 0] as V3 }); for (let i = 0; i < 8; i++) { const Q = plane(c[i], c[(i + 1) % 8]), b = 2 * R * Math.sin(Math.PI / 8); lathe(W, [c[i][0], c[i][1]], [[0.02, 16.9], [0.11, 17.1], [0.11, 17.6], [0.22, 17.8], [0.22, 18.0], [0.02, 18.3]], 5, true); for (const k of [0.27, 0.73]) archRing(W, Q, b * k, 18.0, 0.22, 0.38, 18.0, 0, 0.14, 4); block(G, Q, b / 2 - 0.5, b / 2 + 0.5, 15.42, 15.52, 0, 0.14) } }
  }
  { // the great drum with its twelve windows
    const at: P2 = [XD, 0], R = 5.55
    if (!fine) coarse(at, 12, R + 0.05, 15.5, [[6.1, 23.5], [4.5, 23.95], [4.65, 25.5], [3.75, 27.65], [1.9, 29.2], [1.6, 30.35]], 1.1, 18.25, 21.45); else baroqueDome(M, { at, sides: 24, round: true, turn: 0, drum: { r: R, z0: 15.5, z1: 23.4, window: { w: 0.98, sill: 18.25, top: 21.45, faces: Array.from({ length: 12 }, (_, i) => i * 2), bars: [1, 6], frame: 0.16 }, cornice: [0.32, 0.9] }, dome: [[6.02, 23.5], [4.42, 23.95], [4.62, 24.9], [4.6, 25.7], [4.3, 26.7], [3.6, 27.75], [2.5, 28.65], [1.8, 29.3], [1.62, 29.85], [1.6, 30.35]] }, fine)
    lantern(at, 1.5, 30.45, 33.25, 1.92, fine ? 14 : 7, [[0.75, 33.3], [1.12, 33.8], [1.28, 34.6], [1.17, 35.35], [0.75, 36.0], [0.28, 36.45], [0.15, 37.4], [0.08, 38.95]])
    domeCross(AU, at, 39.15, 42.5, 0.34, { fine, span: 0.55 })
    if (fine) for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, P: Plane = { o: [XD + R * 0.9914 * Math.cos(a), R * 0.9914 * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }; block(G, P, -0.66, 0.66, 18.0, 18.1, 0, 0.16); for (const u of [-0.72, 0, 0.72]) stud(W, P, u, 22.3, 0.2, 0.2, 0, 0.1) }
  }

  const parts: { part: Part; material: MaterialSpec }[] = [{ part: W, material: WHITE }, { part: G, material: GREEN }, { part: AU, material: GOLD }, { part: BR, material: TERRA }, { part: GL, material: GLASS }]
  parts.push({ part: BK, material: BRICK }); if (fine) parts.push({ part: WD, material: WOOD }, { part: IR, material: IRON }, { part: OC, material: OCHRE })
  // the walls go on down to the map's ground
  const foot = (l: P2[]) => girdle(W, l, [[0, -LIFT], [0, 0]]); foot([[-X, -Y], [X, -Y]]); foot([[X, Y], [-X, Y]]); foot([[-X, Y], [-X, -Y]]); foot(mid); sid.forEach(foot)
  for (const m of sides) foot([on(P, m * 4.72 - 0.88, 0, 0), on(P, m * 4.72 - 0.88, 0, 1), on(P, m * 4.72 + 0.88, 0, 1), on(P, m * 4.72 + 0.88, 0, 0)].map(xy))
  raise(parts.map((p) => p.part), LIFT); const gone = cull(parts); if (process.env.RAW) console.log('hidden', gone)
  if (fine) closeSeen(parts, 1.0e6)
  return parts
}

if (import.meta.main) for (const fine of process.env.ONLY ? [process.env.ONLY === 'detail'] : [false, true]) {
  const p = church(fine); if (process.env.RAW) console.log(fine, p.map((x) => `${x.material.name} ${x.part.triangles}`).join(', '), p.reduce((s, x) => s + x.part.triangles, 0))
  save('kyiv-st-cyrils-church', "St. Cyril's Church", p, fine)
}
