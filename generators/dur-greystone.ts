/**
 * Greystone (the James E. Stagg House, now the Greystone Inn), 618 Morehead
 * Avenue, Durham, NC (Charles C. Hook of Hook and Rodgers, 1911; National
 * Register 1982): procedural, CC0-1.0, no textures.
 *   bun generators/dur-greystone.ts
 *
 * Frame: x along Morehead Avenue (east), y away from it (north), z up, metres,
 * turned 2.5 degrees; the origin is the area centroid of OSM way/297410185.
 * Heights are written above the lawn at the front steps and stored 2.7 m
 * higher: the ground falls that much to the service wing's far corner.
 *
 * Identity: yellow-green tile roofs, two steep peaks over two polygonal bays
 * with their own conical roofs and three dormers between; a deep porch on ten
 * banded limestone columns running on into a porte-cochere, a balustrade along
 * its roof; tall brick chimneys; tan brick over limestone over rough granite.
 *
 * Heights: no lidar covers Durham and none is published. The 2008 front photo's
 * camera was solved against the porch's end columns (32 m apart in the aerial)
 * and the roof peaks: porch floor 0.7, column caps 3.7, porch roof 4.65,
 * balustrade 5.35, eaves 7.6, peaks 12.2, east wing 7.2 and 10.2, chimneys 11.8
 * to 12.5, all within about 5%. The roof slopes that follow from them meet at
 * the hips and valleys the aerial shows. Estimated from the 2008 photo of the
 * back: rear wing 7.3 and 10.3, service wing 4.4 and 7.6, turret 5.9 (0.5 m).
 * Plan: the NC OneMap orthophotos (the walls stand about a metre inside OSM's
 * outline on the south and west, and the service wing runs 2 m further out).
 * Doubts: no open photo shows the east side, the service wing's south-east side
 * or the wall behind the rear wing's corner: those are plain but for the belts.
 * Left out: garden urns, downpipes, rooftop plant, fire stair, lead cames.
 *
 * Sources
 * - OSM (ODbL): way/297410185
 * - Front from Morehead Avenue, 2008 (camera fit): Ildar Sagdejev (Specious), CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2008-07-12_Greystone_Manor_from_Morehead_Ave.jpg
 * - West side from the driveway, 2008: Ildar Sagdejev (Specious), CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2008-07-12_Greystone_Manor_from_the_driveway.jpg
 * - Back and service wing from the lawn, 2008: Ildar Sagdejev (Specious), CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2008-07-12_Greystone_Manor_from_the_lawn.jpg
 * - Front, 2019 (daylight colours): Warren LeMay, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Greystone,_Durham,_NC.jpg
 * - Porte-cochere from the south-west, 2019: Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Greystone,_Morehead_Hill,_Durham,_NC_(49139783433).jpg
 * - West front, 2019: Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Greystone,_Morehead_Hill,_Durham,_NC_(49139785723).jpg
 * - National Register nomination, 1981 (architect, materials, ten columns): J. Marshall Bullock, public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH0052.pdf
 * - NC OneMap orthophotos, Orthoimagery_Latest and Orthoimagery_2016_2019: NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 */
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'
import { bars, block, box, emit, pane, poly, sheet, Sunk, undersides, Wall, type P2 } from './dur-duke-memorial-church'

const G = -2.7, LOW = G
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(G)
  const granite = part(), lime = part(), brick = part(), tile = part(), trim = part(), glass = part()
  const deck = D ? part() : trim, copper = D ? part() : tile, dark = D ? part() : granite, lamp = part(), door = D ? part() : trim

  /** A sash: cream frame, glass, a meeting rail and a transom, a stone sill. */
  const sash = (w: Wall, u: number, z0: number, z1: number, hw = 0.5, transom = true) => {
    block(trim, w, u - hw - 0.12, u + hw + 0.12, z0 - 0.02, z1 + 0.14, 0, 0.05, 0, false)
    pane(glass, w, { u, hw, z0: z0 + 0.06, zs: z1 }, 0.07)
    if (D) { bars(trim, w, { u, hw, z0: z0 + 0.06, zs: z1 }, [], transom ? [z0 + (z1 - z0) * 0.38, z1 - (z1 - z0) * 0.24] : [(z0 + z1) / 2], 0.06, 0.085); block(lime, w, u - hw - 0.18, u + hw + 0.18, z0 - 0.16, z0, 0, 0.14, 0.03) }
  }
  const low = (w: Wall, u: number, z: number) => { if (D) { block(trim, w, u - 0.48, u + 0.48, z, z + 0.5, 0.1, 0.15, 0, false); pane(glass, w, { u, hw: 0.4, z0: z + 0.06, zs: z + 0.44 }, 0.17) } }
  /** One wall of the main house: granite foot, limestone storey, belt, tan brick, sill band and frieze. */
  const face = (a: P2, b: P2, eave = 7.6, first = lime) => {
    const w = new Wall(a, b)
    sheet(first, w, 0, w.len, 0.9, 4.05); sheet(brick, w, 0, w.len, 4.05, eave - 0.6); sheet(trim, w, 0, w.len, eave - 0.6, eave - 0.1, [], 0.03)
    block(granite, w, 0, w.len, LOW, 0.95, 0, 0.1, 0.05, false); block(lime, w, 0, w.len, 4.0, 4.3, 0, 0.12, 0.06)
    if (D) block(lime, w, 0, w.len, 4.98, 5.12, 0, 0.07, 0.03)
    return w
  }
  /** An eave along a line of points: cream fascia, flat soffit, and its small brackets in the detail model. */
  const eave = (p: P2[], z: number, out = 0.75) => {
    for (let i = 0; i + 1 < p.length; i++) {
      const w = new Wall(p[i], p[i + 1])
      poly(trim, [w.at(0, z - 0.3), w.at(w.len, z - 0.3), w.at(w.len, z + 0.03, 0.04), w.at(0, z + 0.03, 0.04)], w.n)
      poly(trim, [w.at(0, z - 0.3), w.at(w.len, z - 0.3), w.at(w.len, z - 0.3, -out - 0.3), w.at(0, z - 0.3, -out - 0.3)], DOWN)
      if (D) { const n = Math.max(1, Math.round(w.len / 0.85)); for (let k = 0; k < n; k++) { const u = ((k + 0.5) * w.len) / n; block(trim, w, u - 0.09, u + 0.09, z - 0.46, z - 0.3, -out, -0.14, 0) } }
    }
  }
  const R = (pts: V3[]) => poly(tile, pts, UP)
  /** Rolled tiles along a hip or ridge, and a knob at a peak. */
  const hip = (a: V3, b: V3, r = 0.13) => {
    if (!D) return
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t: P2 = [(-(b[1] - a[1]) / d) * r, ((b[0] - a[0]) / d) * r], L = (q: V3, k: number, z: number): V3 => [q[0] + t[0] * k, q[1] + t[1] * k, q[2] + z]
    for (const s of [-1, 1]) poly(tile, [L(a, s, -0.08), L(b, s, -0.08), L(b, 0, 0.13), L(a, 0, 0.13)], [t[0] * s, t[1] * s, r])
  }
  const knob = (p: V3, h = 0.45) => { const s = D ? 0.13 : 0.18; tile.loft([[[-s, -s], [s, -s], [s, s], [-s, s]].map(([x, y]): V3 => [p[0] + x, p[1] + y, p[2] - 0.1]), [[-0.03, -0.03], [0.03, -0.03], [0.03, 0.03], [-0.03, 0.03]].map(([x, y]): V3 => [p[0] + x, p[1] + y, p[2] + h])]) }

  // ------------------------------------------------------------ main block walls
  const S = face([-12, -5.4], [4, -5.4]), s = (x: number) => x + 12
  face([-12, -1.4], [-12, -5.4])
  const step = face([-14.5, -1.4], [-12, -1.4]), W = face([-14.5, 5.4], [-14.5, -1.4]), wy = (y: number) => 5.4 - y
  const N = face([-1.5, 5.4], [-14.5, 5.4]), nx = (x: number) => -1.5 - x
  face([4, -5.4], [4, -3.2]); const E1 = face([4, -3.2], [11.2, -3.2], 7.2), ex = (x: number) => x - 4
  face([11.2, -3.2], [11.2, 3.1], 7.2); face([11.2, 3.1], [9.8, 3.1], 7.2)
  const RW = face([-1.5, 11.3], [-1.5, 5.4], 7.3), RC = face([0, 12.7], [-1.5, 11.3], 7.3), RN = face([6, 12.7], [0, 12.7], 7.3)
  face([9.8, 3.1], [9.8, 12.7], 7.3); face([9.8, 12.7], [6, 12.7], 7.3)
  for (const x of [-6.3, -4, -1.75]) sash(S, s(x), 5.0, 6.8, 0.6)
  for (const x of [5.2, 7.5, 9.9]) sash(E1, ex(x), 5.0, 6.45, 0.5)
  sash(step, 1.25, 5.0, 6.8, 0.42)
  // the porch's wall: glazed door between side lights, windows either side
  { const w = S, u = s(-2.4)
    block(trim, w, u - 1.3, u + 1.3, 0.7, 3.5, 0, 0.08, 0, false)
    pane(glass, w, { u, hw: 1.1, z0: 0.95, zs: 3.3 }, 0.1); for (const k of [-1, 1]) block(trim, w, u + k * 0.6 - 0.09, u + k * 0.6 + 0.09, 0.7, 3.4, 0.1, 0.16, 0, false); block(trim, w, u - 1.15, u + 1.15, 2.72, 2.88, 0.1, 0.16, 0)
    if (D) { for (const k of [-1, 1]) block(door, w, u + k * 0.45 - 0.06, u + k * 0.45 + 0.06, 0.7, 2.72, 0.1, 0.14, 0, false); block(door, w, u - 0.5, u + 0.5, 0.7, 1.0, 0.1, 0.14, 0, false) }
    for (const x of [5.4, 10]) sash(E1, ex(x), 1.5, 3.2, 0.55) }

  // the two polygonal bays, from the porch floor up to conical roofs
  for (const c of [-9.5, 1.6]) {
    const p: P2[] = [[c - 1.75, -5.4], [c - 0.95, -6.35], [c + 0.95, -6.35], [c + 1.75, -5.4]]
    for (let i = 0; i < 3; i++) { const w = face(p[i], p[i + 1]); sash(w, w.len / 2, 5.0, 6.8, i === 1 ? 0.55 : 0.34); if (i === 1) sash(w, w.len / 2, 1.5, 3.2, 0.55) 
      if (D && i < 2) for (let k = 0; k < 9; k++) box(brick, p[i + 1][0] - 0.07, p[i + 1][0] + 0.07, -6.43, -6.28, 5.15 + k * 0.2, 5.25 + k * 0.2, true, true) } // toothed brick corners
    const o = 0.72, q: P2[] = [[c - 2.45, -6.15], [c - 1.3, -7.1], [c + 1.3, -7.1], [c + 2.45, -6.15]], top: V3 = [c, -4.7, 10]
    eave(q, 7.6, o); poly(trim, [[c - 2.45, -6.15, 7.3], [c - 1.3, -7.1, 7.3], [c + 1.3, -7.1, 7.3], [c + 2.45, -6.15, 7.3]], DOWN)
    const e = q.map(([x, y]): V3 => [x, y, 7.6]); for (let i = 0; i < 3; i++) R([e[i], e[i + 1], top])
    R([[c - 2.45, -6.15, 7.6], top, [c - 2.45, -3.6, 10], [c - 2.45, -5, 7.6]].slice(0, 2).concat([[c, -3.6, 10]] as V3[]) as V3[]); R([[c + 2.45, -6.15, 7.6], top, [c, -3.6, 10]])
    hip(e[1], top); hip(e[2], top); knob(top, 0.35)
  }

  // ------------------------------------------------------------ main roof
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  const E = 7.6, A = 12.2, a = P(-7.3, -1.8, A), b = P(-0.3, -1.8, A), an = P(-7.3, 0.9, A), bn = P(-0.3, 0.9, A), J = P(-8.44, 2, 11.24), K = P(-11.1, 2, 11.24), F = 11.3
  const sw = P(-12.75, -6.15, E), se = P(4.75, -6.15, E), nw = P(-15.25, 6.15, E), v = P(-12.75, -2.15, E), ww = P(-15.25, -2.15, E)
  R([P(-6.4, -6.15, E), P(-6.4, -2.65, F), a, sw]); R([P(-6.4, -6.15, E), P(-1.2, -6.15, E), P(-1.2, -2.65, F), P(-6.4, -2.65, F)]); R([P(-1.2, -6.15, E), se, b, P(-1.2, -2.65, F)])
  R([P(-6.4, 6.15, E), nw, K, J, an, P(-6.4, 1.93, F)]); R([P(-1.2, 6.15, E), P(-6.4, 6.15, E), P(-6.4, 1.93, F), P(-1.2, 1.93, F)]); R([P(4.75, 6.15, E), P(-1.2, 6.15, E), P(-1.2, 1.93, F), bn])
  R([sw, a, an, J, v]); R([ww, v, J, K]); R([nw, ww, K]); R([se, P(4.75, 6.15, E), bn, b])
  poly(tile, [a, an, P(-6.4, 1.93, F), P(-6.4, -2.65, F)], [1, 0, 1]); poly(tile, [b, bn, P(-1.2, 1.93, F), P(-1.2, -2.65, F)], [-1, 0, 1])
  poly(deck, [P(-6.4, -2.65, F), P(-1.2, -2.65, F), P(-1.2, 1.93, F), P(-6.4, 1.93, F)], UP)
  for (const [p, q] of [[sw, a], [se, b], [a, an], [b, bn], [K, J], [nw, K], [ww, K]] as [V3, V3][]) hip(p, q)
  knob(a, 0.55); knob(b, 0.55); knob(K, 0.35)
  eave([[-12.75, -2.15], [-12.75, -6.15], [-11.95, -6.15]], E); eave([[-7.05, -6.15], [-0.85, -6.15]], E); eave([[4.05, -6.15], [4.75, -6.15], [4.75, -3.95]], E)
  eave([[-2.25, 6.15], [-15.25, 6.15], [-15.25, -2.15], [-12.75, -2.15]], E)
  { // the roof terrace's lookout on the north slope: a row of windows under a balustrade
    const w = new Wall([-1.4, 3.7], [-6.2, 3.7])
    sheet(trim, w, 0, 4.8, 9.5, 11.1); for (const x of [-1.4, -6.2]) { const q = x < -3 ? new Wall([x, 3.7], [x, 0.9]) : new Wall([x, 0.9], [x, 3.7]); sheet(tile, q, 0, 2.8, 9.4, 11.1) }
    for (let k = 0; k < 5; k++) pane(glass, w, { u: 0.55 + k * 0.92, hw: 0.32, z0: 10.05, zs: 10.8 }, 0.04)
    box(trim, -6.6, -1.0, 0.6, 4.1, 11.1, 11.35, false, D); poly(deck, [P(-6.6, 0.6, 11.35), P(-1, 0.6, 11.35), P(-1, 4.1, 11.35), P(-6.6, 4.1, 11.35)], UP)
    rail([[-1.2, 1.9], [-1.2, 3.9], [-6.4, 3.9], [-6.4, 1.9]], 11.35, 0.5, 2.6)
  }
  /** A balustrade: stone piers, a rail and foot, square balusters in the detail model. */
  function rail(p: P2[], z: number, h: number, bay: number, piers?: number[]) {
    const m = z > 6 ? trim : lime
    for (let i = 0; i + 1 < p.length; i++) {
      const w = new Wall(p[i], p[i + 1])
      block(m, w, 0, w.len, z + h - 0.15, z + h, -0.14, 0.14); block(m, w, 0, w.len, z, z + 0.12, -0.12, 0.12, 0, false)
      poly(m, [w.at(0, z + h - 0.15, -0.14), w.at(w.len, z + h - 0.15, -0.14), w.at(w.len, z + h, -0.14), w.at(0, z + h, -0.14)], [-w.n[0], -w.n[1], 0])
      const at = piers && i === 1 ? piers.map((x) => x - p[1][0]) : Array.from({ length: Math.max(1, Math.round(w.len / bay)) + 1 }, (_, k) => (k * w.len) / Math.max(1, Math.round(w.len / bay)))
      for (const u of at) { const q = w.at(u, 0); box(m, q[0] - 0.24, q[0] + 0.24, q[1] - 0.24, q[1] + 0.24, z, z + h + 0.06) }
      const n = D ? Math.round(w.len / 0.3) : Math.round(w.len / 0.9)
      for (let k = 0; k < n; k++) { const u = ((k + 0.5) * w.len) / n, t = D ? 0.075 : 0.13; for (const s of [-1, 1]) { poly(m, [w.at(u - t, z + 0.1, s * 0.08), w.at(u + t, z + 0.1, s * 0.08), w.at(u + t, z + h - 0.14, s * 0.08), w.at(u - t, z + h - 0.14, s * 0.08)], [w.n[0] * s, w.n[1] * s, 0]); if (D) poly(m, [w.at(u + s * t, z + 0.1, -0.08), w.at(u + s * t, z + 0.1, 0.08), w.at(u + s * t, z + h - 0.14, 0.08), w.at(u + s * t, z + h - 0.14, -0.08)], w.dir(s, 0)) } }
    }
  }

  // ------------------------------------------------------------ east, rear and service wings
  { const e = 7.2, y0 = -3.95, y1 = 3.85, h = 10.2, m = -0.05, k = P(8.05, m, h), r = P(1, m, h)
    R([P(3, y0, e), P(11.95, y0, e), k, r]); R([P(11.95, y0, e), P(11.95, y1, e), k]); R([P(11.95, y1, e), P(3, y1, e), r, k]); hip(P(11.95, y0, e), k); hip(P(11.95, y1, e), k); hip(k, P(3.6, m, h)); knob(k, 0.35)
    eave([[4.75, y0], [11.95, y0], [11.95, y1], [10.5, y1]], e) }
  { const e = 7.3, t = P(4.15, 7.2, 10.3), r = P(4.15, 0, 10.3)
    const q = [P(-2.25, 3, e), P(-2.25, 11.6, e), P(-0.4, 13.45, e), P(10.55, 13.45, e), P(10.55, 3, e)]
    R([q[0], q[1], t, r]); R([q[1], q[2], t]); R([q[2], q[3], t]); R([q[3], q[4], r, t]); hip(q[1], t); hip(q[2], t); hip(q[3], t); hip(t, r); knob(t, 0.35)
    eave([[10.55, 3.85], [10.55, 13.45], [-0.4, 13.45], [-2.25, 11.6], [-2.25, 6.15]], e) }
  const d = Math.SQRT1_2, X = (l: number, o: number): P2 => [6 + d * l - d * o, 11.5 + d * l + d * o] // along the wing, and to its north-west
  const L = 14, HS = 2.75, OS = 3.25, zs = 4.4, hs = 7.6
  { const q = (l: number, o: number, z: number): V3 => [...X(l, o), z]
    const wall = (p: P2, r: P2) => { const w = new Wall(p, r); sheet(brick, w, 0, w.len, LOW, zs - 0.4); sheet(trim, w, 0, w.len, zs - 0.4, zs - 0.1, [], 0.03); block(lime, w, 0, w.len, 0.75, 0.95, 0, 0.1, 0.04); return w }
    wall(X(0, -HS), X(L, -HS)); wall(X(L, -HS), X(L, HS)); const w = wall(X(L, HS), X(0, HS)), u = (l: number) => L - l
    const k = q(L + 0.5 - OS, 0, hs), r = q(-1, 0, hs)
    R([q(-1, -OS, zs), q(L + 0.5, -OS, zs), k, r]); R([q(L + 0.5, -OS, zs), q(L + 0.5, OS, zs), k]); R([q(L + 0.5, OS, zs), q(-1, OS, zs), r, k]); hip(q(L + 0.5, -OS, zs), k); hip(q(L + 0.5, OS, zs), k); hip(k, q(1, 0, hs))
    eave([X(2, -OS), X(L + 0.5, -OS), X(L + 0.5, OS), X(1, OS)], zs, 0.5)
    for (const l of [12.9, 11.3, 9.9, 5.2, 3.2]) { sash(w, u(l), 1.5, 3.4, l > 12 ? 0.65 : 0.42, l > 12); low(w, u(l), -0.6) }
    if (D) { block(trim, w, u(12) - 0.75, u(12) + 0.75, -2.0, -0.85, 0, 0.06, 0, false); for (const m of [-0.36, 0.36]) pane(glass, w, { u: u(12) + m, hw: 0.29, z0: -1.9, zs: -0.95 }, 0.08) }
    // the stair turret, eight-sided under its own cone
    const c = X(7.4, 2.75), oct = (rad: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => [c[0] + rad * Math.cos(((i + 0.5) * Math.PI) / 4 + Math.PI / 4), c[1] + rad * Math.sin(((i + 0.5) * Math.PI) / 4 + Math.PI / 4), z])
    brick.loft([oct(1.55, LOW), oct(1.55, 5.4)]); trim.loft([oct(1.6, 5.35), oct(1.6, 5.75)]); trim.loft([oct(1.95, 5.75), oct(1.95, 5.95)]); if (D) trim.cap(oct(1.95, 5.75), false)
    const tip: V3 = [c[0], c[1], 8]; oct(1.95, 5.95).forEach((p, i, o) => { R([p, o[(i + 1) % 8], tip]); hip(p, tip, 0.08) }); knob(tip, 0.35)
    { const o = oct(1.55, 0), f = [4, 5, 6, 7, 0, 1, 2, 3].map((i) => new Wall([o[i][0], o[i][1]], [o[(i + 1) % 8][0], o[(i + 1) % 8][1]])).filter((g) => g.n[0] * -d + g.n[1] * d > 0.5)
      f.forEach((g, i) => { if (i === 1 || f.length < 3) sash(g, g.len / 2, 3.6, 4.9, 0.3, false); else sash(g, g.len / 2, 2.0, 3.3, 0.26, false); if (D) block(lime, g, 0, g.len, 0.75, 0.95, 0, 0.1, 0.04) }) }
    // two small dormers over that side
    for (const l of [4.4, 10.7]) { const g = new Wall(X(l + 0.55, 2.5), X(l - 0.55, 2.5)); dormer(g, 5.05, 6.1, 6.7, 1.1, 0.27, 2) }
    chimney(...X(10.6, 0.5), 0.55, 0.4, 6.5, 10.1)
  }

  // ------------------------------------------------------------ dormers and chimneys
  /** A hipped dormer whose front stands on a wall of width `wide`: cream face, tiled cheeks, its roof run back into the slope. */
  function dormer(w: Wall, z0: number, z1: number, z2: number, wide: number, hw: number, back: number) {
    const c = w.len / 2, h = wide / 2, o = D ? 0.32 : 0.28
    sheet(trim, w, c - h, c + h, z0 - 0.4, z1); for (const m of [-1, 1]) poly(tile, [w.at(c + m * h, z0 - 0.4), w.at(c + m * h, z1), w.at(c + m * h, z1, -back), w.at(c + m * h, z0 - 0.4, -back)], w.dir(m, 0))
    pane(glass, w, { u: c, hw, z0: z0 + 0.15, zs: z1 - 0.12 }, 0.04)
    if (D) for (const m of [-1, 1]) block(trim, w, c + m * (h - 0.11) - 0.11, c + m * (h - 0.11) + 0.11, z0 - 0.05, z1, 0, 0.07)
    const f = (u: number, k: number, z: number) => w.at(c + u, z, k), H = h + o
    block(trim, w, c - H, c + H, z1, z1 + 0.22, -back, o, 0, D)
    const pk = f(0, o - H * 0.95, z2 + 0.1), e = z1 + 0.22
    R([f(-H, o, e), f(H, o, e), pk]); for (const m of [-1, 1]) R([f(m * H, o, e), pk, f(0, -back - 0.4, z2 + 0.1), f(m * H, -back - 0.4, e)])
    hip(f(-H, o, e), pk, 0.08); hip(f(H, o, e), pk, 0.08); knob(pk, 0.28)
  }
  for (const x of [-6.1, -4, -1.8]) dormer(new Wall([x - 0.75, -5.8], [x + 0.75, -5.8]), 7.95, 9.45, 10.55, 1.45, 0.36, 2.7)
  dormer(new Wall([6.9, -3.55], [8.4, -3.55]), 7.5, 9.05, 10, 1.45, 0.35, 2.4)
  dormer(new Wall([-14.85, 2.75], [-14.85, 1.25]), 7.95, 9.45, 10.55, 1.45, 0.36, 2.5)
  /** A tan brick stack with a corbelled neck, four corner posts and a dark cap. */
  function chimney(x: number, y: number, hx: number, hy: number, z0: number, z1: number) {
    const q = (p: Sunk, g: number, a: number, b: number, cap = true, bot = false) => box(p, x - hx - g, x + hx + g, y - hy - g, y + hy + g, a, b, cap, bot)
    q(brick, 0, z0, z1 - 1.05, false); q(lime, 0.12, z1 - 1.05, z1 - 0.85, true, D); q(brick, -0.04, z1 - 0.85, z1)
    if (D) { q(lime, 0.06, z1 - 1.55, z1 - 1.45, true, true); for (const s of [-1, 1]) for (const t of [-1, 1]) box(brick, x + s * hx - 0.12, x + s * hx + 0.12, y + t * hy - 0.12, y + t * hy + 0.12, z1 - 0.85, z1 - 0.12) }
    q(dark, 0.08, z1, z1 + 0.09, true, D)
  }
  chimney(-11.35, -3.3, 0.42, 0.55, 7.5, 11.8); chimney(-11.8, 4.75, 0.55, 0.42, 7.5, 12); chimney(10.65, 0, 0.42, 0.55, 7, 12.4); chimney(-1.35, 8.3, 0.42, 0.55, 4, 11.4)
  if (D) for (const [x, y, z] of [[-11.35, -3.3, 8.6], [-11.8, 4.75, 8.6], [10.65, 0, 8.1]]) box(copper, x - 0.62, x + 0.62, y - 0.7, y + 0.7, z - 1, z) // green copper flashing

  // ------------------------------------------------------------ west and north windows
  // the solarium: three glazed bays between banded piers, the middle one a door up its own steps
  for (let k = 0; k < 4; k++) pier(-14.55, 4.95 - k * 1.95, 0.34, 0.9)
  for (let k = 0; k < 3; k++) { const u = wy(4.95 - (k + 0.5) * 1.95), z = k === 1 ? 0.85 : 1.35
    block(trim, W, u - 0.62, u + 0.62, z, 3.55, 0, 0.06, 0, false); pane(glass, W, { u, hw: 0.52, z0: k === 1 ? 1.5 : z + 0.1, zs: 3.45 }, 0.08)
    if (D) { bars(trim, W, { u, hw: 0.52, z0: k === 1 ? 1.5 : z + 0.1, zs: 3.45 }, [-0.26, 0, 0.26], [2.85], 0.05, 0.095) } }
  { const u = wy(2.02), n = D ? 5 : 2; for (let i = 0; i < n; i++) block(granite, W, u - 0.65, u + 0.65, LOW, 0.85 - (i * 0.95) / n, 0, 0.6 + (i * 1.5) / n, 0, false)
    for (const m of [-1, 1]) block(granite, W, u + m * 0.9 - 0.25, u + m * 0.9 + 0.25, LOW, 1.15, 0, 1.75, 0, false) }
  for (const y of [3.9, 0.3]) sash(W, wy(y), 5.0, 6.8, 0.5)
  for (const x of [-13.4, -10.9]) { const u = nx(x); block(trim, N, u - 0.6, u + 0.6, 1.3, 3.55, 0, 0.06, 0, false); pane(glass, N, { u, hw: 0.5, z0: 1.4, zs: 3.45 }, 0.08); if (D) bars(trim, N, { u, hw: 0.5, z0: 1.4, zs: 3.45 }, [-0.25, 0, 0.25], [2.85], 0.05, 0.095) }
  for (const x of [-13.7, -12.95, -10.7, -9.95]) sash(N, nx(x), 5.6, 6.75, 0.24, false)
  sash(N, nx(-7.4), 4.35, 6.8, 0.4); sash(N, nx(-5), 5.0, 6.8, 0.45); sash(N, nx(-2.7), 5.0, 6.8, 0.45); sash(N, nx(-2.6), 1.5, 3.4, 0.45)
  for (const x of [-7.6, -2.6]) low(N, nx(x), 0.15)
  for (const [w, u, hw] of [[RW, 11.3 - 6.4, 0.42], [RW, 11.3 - 10.3, 0.42], [RC, 1.03, 0.5], [RN, 6 - 1.6, 0.5]] as [Wall, number, number][]) { sash(w, u, 4.95, 6.6, hw); sash(w, u, 1.5, 3.4, hw); low(w, u, 0) }

  // ------------------------------------------------------------ the porch and porte-cochere
  /** A banded limestone column with a flared cap, on a granite foot where the drive passes. */
  function pier(x: number, y: number, h: number, z0: number, foot = LOW) {
    if (foot < z0 && h > 0.35) { granite.loft([[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]): V3 => [x + a * (h + 0.2), y + b * (h + 0.2), foot]), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]): V3 => [x + a * (h + 0.05), y + b * (h + 0.05), z0])]); granite.cap([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]): V3 => [x + a * (h + 0.05), y + b * (h + 0.05), z0]), true) }
    const sq = (g: number, z: number): V3[] => [[x - h - g, y - h - g, z], [x + h + g, y - h - g, z], [x + h + g, y + h + g, z], [x - h - g, y + h + g, z]]
    if (D) { const n = 5, t = (3.4 - z0) / n; for (let k = 0; k < n; k++) { const z = z0 + k * t; lime.loft([sq(-0.03, z), sq(-0.03, z + 0.06), sq(0, z + 0.08), sq(0, z + t - 0.02), sq(-0.03, z + t)]) } } else lime.loft([sq(0, z0), sq(0, 3.4)])
    lime.loft([sq(0, 3.4), sq(0.05, 3.5), sq(0.13, 3.62), sq(0.13, 3.72)])
  }
  const Y = -9.1, cols = [-18.05, -15.1, -12.1, -8.6, -5.05, -0.56, 3.1, 6.75, 10.1, 13.4]
  for (const x of cols) pier(x, Y, 0.37, x < -15 ? 1.1 : 1.35, x < -15 ? LOW : 1.2)
  for (const x of [-18.05, -15.1]) pier(x, -5.95, 0.37, 1.1); pier(13.4, -4, 0.37, 1.35, 1.2); if (D) pier(-12.35, -5.95, 0.34, 1.35)
  // granite walls with a stone sill, the floor behind, and the front steps between stepped blocks
  for (const [p, q] of [[[-15.1, Y], [-5.05, Y]], [[-0.56, Y], [13.4, Y]], [[13.4, Y], [13.4, -3.9]], [[-15.1, -5.95], [-15.1, Y]], [[-12, -5.95], [-15.1, -5.95]]] as [P2, P2][]) {
    const w = new Wall(p, q); block(granite, w, -0.42, w.len + 0.42, LOW, 1.35, -0.3, 0.42, 0, false); block(lime, w, -0.3, w.len + 0.3, 1.33, 1.47, -0.3, 0.46)
    poly(granite, [w.at(0, 0.6, -0.3), w.at(w.len, 0.6, -0.3), w.at(w.len, 1.35, -0.3), w.at(0, 1.35, -0.3)], [-w.n[0], -w.n[1], 0])
    if (D && p[1] === Y && w.len > 3 && p[1] === q[1]) for (const x of p[0] < -10 ? [-13.6, -10.3, -6.8] : [1.3, 4.9, 8.4, 11.8]) { block(trim, w, x - p[0] - 0.5, x - p[0] + 0.5, 0.05, 0.5, 0.42, 0.45, 0, false); pane(glass, w, { u: x - p[0], hw: 0.4, z0: 0.12, zs: 0.43 }, 0.47) }
  }
  box(granite, -15.1, 13.4, Y, -5.4, LOW, 0.7); box(granite, 4, 13.4, -5.4, -3.2, LOW, 0.7)
  { const w = new Wall([-4.7, Y - 0.3], [-0.9, Y - 0.3]), n = D ? 5 : 3
    for (let i = 0; i < n; i++) block(lime, w, 0, w.len, LOW, 0.7 - (i * 0.7) / n, -0.3, 0.25 + (i * 1.55) / n, 0, false)
    for (const u of [-0.42, w.len + 0.42]) { block(granite, w, u - 0.42, u + 0.42, LOW, 0.95, -0.3, 1.0, 0, false); block(granite, w, u - 0.46, u + 0.46, LOW, 0.42, 1.0, 1.75, 0, false); block(lime, w, u - 0.46, u + 0.46, 0.93, 1.08, -0.3, 1.05); block(lime, w, u - 0.5, u + 0.5, 0.4, 0.52, 1.0, 1.8) } }
  // entablature, dentils, projecting cornice, terrace roof and balustrade
  const out: P2[] = [[-18.45, -5.55], [-18.45, Y - 0.4], [13.8, Y - 0.4], [13.8, -3.2]]
  const grow = (g: number): P2[] => [[-18.45 - g, -5.55 + g], [-18.45 - g, Y - 0.4 - g], [13.8 + g, Y - 0.4 - g], [13.8 + g, -3.2]]
  const edge = (g: number, z0: number, z1: number, p = lime) => { const q = [...grow(g)], r: P2[] = [[-12, -5.55 + g], ...q]; for (let i = 0; i + 1 < r.length; i++) { const w = new Wall(r[i], r[i + 1]); sheet(p, w, 0, w.len, z0, z1) } }
  const flat = (g: number, z: number, n: V3, p = lime) => { const q = grow(g); poly(p, [P(q[0][0], q[0][1], z), P(q[1][0], q[1][1], z), P(q[2][0], q[2][1], z), P(q[2][0], q[0][1], z)], n); poly(p, [P(3.9, q[0][1], z), P(q[2][0], q[0][1], z), P(q[2][0], -3.2, z), P(3.9, -3.2, z)], n) }
  edge(0, 3.7, 4.3); flat(0, 3.72, DOWN, D ? trim : lime); edge(0.42, 4.32, 4.6); if (D) flat(0.42, 4.32, DOWN); flat(0.42, 4.6, UP, deck)
  if (D) for (const [p, q] of [[out[0], out[1]], [out[1], out[2]], [out[2], out[3]]]) { const w = new Wall(p, q), n = Math.round(w.len / 0.5); for (let k = 0; k < n; k++) block(lime, w, ((k + 0.25) * w.len) / n, ((k + 0.75) * w.len) / n, 4.18, 4.32, 0, 0.12, 0, false) }
  rail([[-18.3, -5.7], [-18.3, Y - 0.2], [13.65, Y - 0.2], [13.65, -3.4]], 4.6, 0.72, 3, cols.map((x) => Math.max(-18.3, Math.min(13.65, x))))
  rail([[-12.1, -5.7], [-18.3, -5.7]], 4.6, 0.72, 3)
  // lanterns under the porch ceiling
  for (const [x, y] of [[-2.8, -7.2], [5, -7.2], [11.5, -7], [-16.6, -7.5]]) { const h = D ? 0.13 : 0.17; box(lamp, x - h, x + h, y - h, y + h, 2.95, 3.3, true, true); if (D) { box(dark, x - 0.02, x + 0.02, y - 0.02, y + 0.02, 3.3, 3.72, false); box(dark, x - 0.16, x + 0.16, y - 0.16, y + 0.16, 3.28, 3.36, true, true) } }
  return { granite, lime, brick, tile, trim, glass, lamp, deck, copper, dark, door }
}

if (import.meta.main) for (const D of [false, true]) {
  const q = build(D)
  emit('dur-greystone', 'Greystone', [
    { part: q.granite, material: finish('grey-granite', 0xbdb5aa) },
    { part: q.lime, material: finish('limestone', 0xddd0b8) },
    { part: q.brick, material: finish('tan-brick', 0xe3cc98) },
    { part: q.tile, material: finish('green-tile', 0xa3a378) },
    { part: q.trim, material: finish('cream-trim', 0xf3ead6) },
    { part: q.glass, material: PALETTE.window },
    { part: q.lamp, material: finish('neon-lantern', 0xf4d08a) },
    ...(D ? [
      { part: q.deck, material: finish('white-membrane', 0xe9e7e0) },
      { part: q.copper, material: finish('green-copper', 0x7fb09a) },
      { part: q.dark, material: finish('dark-metal', 0x55534f) },
      { part: q.door, material: finish('dark-door', 0x5f5349) },
    ] : []),
  ], { osm: 'way/297410185', bearing: 2.5, height: 15.5 }, D)
}
