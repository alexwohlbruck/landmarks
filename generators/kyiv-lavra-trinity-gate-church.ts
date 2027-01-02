/**
 * Gate Church of the Trinity over the Holy Gates, Kyiv Pechersk Lavra, 1106-1108, its baroque outside 1720s-1730s.
 *
 * Origin: the axis of the dome, on the ground. +x runs to the court (azimuth 65), +y to the stair hall (azimuth 335,
 * the placement's bearing). z = 0 is the paving of the court; the street in front of the gates is about 0.2 m lower.
 *
 * Sources
 * - Plan: OpenStreetMap way/81247718 (outline), ODbL. The model is 17.3 m long like the outline, which confirms the scale.
 * - Wikimedia Commons photos. Nine cameras fitted together gave every main height and offset: "Троїцька Надбрамна
 *   церква, вид з дзвінниці" (Бабенко Наталія, CC BY-SA 4.0); "Trinity Gate Church in Kyiv" (Vi Ko, 2025, CC BY-SA 4.0);
 *   "Троїцька надбрамна церква 18.05.2026" (Liliia2022, CC BY-SA 4.0); "Київ, Троїцька надбрамна церква, 20260529 05"
 *   (Качуровська, CC BY-SA 4.0); "Троїцька Надбрамна церква P1100437" (Posterrr, CC BY-SA 4.0); "Келії (корпус № 3) та
 *   Троїцька Надбрамна церква. - Київ Лаврська, 9" (Nick Grapsy, CC BY-SA 4.0); "Троїцька Надбрамна церква3" and "6"
 *   (Wildcatjane, CC BY-SA 4.0); "Nadbramna Tserkva from courtyard 2" (Hwyrd, CC BY-SA 4.0).
 *   For details: "Gate Church dome Kiev 2018 G1" (George Chernilevsky, public domain); "Київ, Церква Троїцька надбрамна
 *   (прохід)" (Prymasal, CC BY-SA 4.0); "Троїцька надбрамна церква, Київ 10" (Мандрівниця, CC BY-SA 4.0); "Троїцька
 *   Надбрамна церква, лавра" (Бабенко Наталія, CC BY-SA 4.0). Night: "Троїцька Надбрамна церква 11 15 2015"
 *   (SergKh78, CC BY-SA 4.0).
 *
 * Published: about 11.5 x 11 m without the stair hall (Ukrainian Wikipedia).
 * Measured from the photos, within about 0.2 m: both fronts, their openings, pilasters, painted fields, cornices and
 *   gables, drum, dome, lantern and cross, the stair hall's front and roof.
 * Estimated: the south wall's blind arches (seen only aslant from the bell tower), the foot of that wall behind the
 *   cells, the passage's depth and ribs, the hall's west wall, the size of the outside stair, all relief depths.
 * Simplified: the murals are plain fields with one figure each; the stucco is made of plain leaves that follow the
 *   real outlines, not the real pattern; the gilt lace is a row of points; no ornament inside window reveals.
 * State: spring 2026: new dark copper roofs, light blue walls, the street front restored. The court front stood in
 *   scaffolding in 2025; it is shown without, with its ochre paintings. The hall's walls were yellow until 2025.
 * In doubt: the place. The cameras put the dome's axis 1.4 m further north than the OSM outline allows; the placement follows OSM.
 * Left out: the walls with murals that flank the street front, the white two-storey block by the stair
 *   (way/191174327) and the cells on both sides (way/81247839, way/80347743): buildings of their own.
 *
 * Night: photos show both windows and walls dark but for street lamps, so nothing glows.
 *
 * LIFT: the map's terrain stands about 1.1 m higher at the street than in the court, while the real passage is almost
 * level. The model's paving stands LIFT above y = 0 so that the street gate is not buried; every wall runs down to y = 0.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block, box, curve, domeCross, lathe, ngon, on, plane as plane3, plate, raise, save, thin, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 1.3
const WHITE = finish('plaster-white', 0xf4f1eb), SKY = finish('plaster-sky', 0xa6c8df), ROOF = finish('roof-umber', 0x5c5250, 0.75), LEAF = finish('gold-leaf', 0xe3b04a, 0.26, 1)
const GRANITE = finish('plinth-granite', 0x77706a), IRON = finish('iron-dark', 0x3d434e, 0.6), SASH = finish('sash-brown', 0x8a5f3c)
const LAND = finish('icon-land', 0x9b7050), CLOUD = finish('icon-cloud', 0x8d9298), ROBE = finish('icon-robe', 0x6f4038)
const GLASS = { name: 'glass', color: 0x3f474f, roughness: 0.35 } as MaterialSpec

type P2 = [number, number]
const plane = (a: P2, b: P2) => plane3([...a, 0], [...b, 0])
const TAU = Math.PI * 2, Z9 = 9.5
/** Height on a polyline of [position, height]. */
const along = (q: P2[], x: number) => { for (let i = 0; i < q.length - 1; i++) { const [a, b] = [q[i], q[i + 1]]; if (x >= Math.min(a[0], b[0]) - 1e-9 && x <= Math.max(a[0], b[0]) + 1e-9) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1) } return x < Math.min(q[0][0], q[q.length - 1][0]) === q[0][0] < q[q.length - 1][0] ? q[0][1] : q[q.length - 1][1] }
const mirror = (half: P2[], c: number): P2[] => [...half.map(([u, z]) => [c - u, z] as P2), ...half.slice().reverse().filter(([u]) => u > 0).map(([u, z]) => [c + u, z] as P2)]

// ---- plan, metres from the dome's axis: x to the court, y to the north
const E = 5.6, W0 = -5.2, S = -5.5, N = 6, NA = 11.3, AE = 5.7, AW = -5.5

export function church(fine: boolean) {
  const W = new Part(), B = new Part(), R = new Part(), AU = new Part(), PA = new Part(), DK = new Part()
  const GR = fine ? new Part() : R, GL = fine ? new Part() : DK, IR = fine ? new Part() : DK, SB = new Part(), CL = fine ? new Part() : PA, RO = new Part()

  // ---- small forms on a wall
  const dir = (P: Plane, u: number, z: number, d: number): V3 => { const v: V3 = [P.u[0] * u + P.n[0] * d, P.u[1] * u + P.n[1] * d, z], l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
  const soft = (p: Part, q: [V3, V3, V3, V3], n: [V3, V3, V3, V3]) => { p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]]) }
  /** A raised ridge moulding along a path, w wide and d high; its ends lie on the wall. */
  const rim = (P: Plane, path: P2[], w: number, d: number, closed = false, p = W, d0 = 0) => {
    if (!fine) return
    const n = path.length, nr = path.map((q, i) => { // mitred left-hand normal
      const a = path[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = path[closed ? (i + 1) % n : Math.min(n - 1, i + 1)], e = (s: P2, t: P2): P2 | null => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]); return l < 1e-6 ? null : [-(t[1] - s[1]) / l, (t[0] - s[0]) / l] }
      const e0 = e(a, q) ?? e(q, b)!, e1 = e(q, b) ?? e0, x = e0[0] + e1[0], y = e0[1] + e1[1], l = Math.hypot(x, y) || 1, c = Math.max(0.5, l / 2)
      return { m: [x / l / c, y / l / c] as P2, d: [x / l, y / l] as P2 }
    })
    const at = (i: number, k: number, h: number) => on(P, path[i][0] + nr[i].m[0] * k * w / 2, path[i][1] + nr[i].m[1] * k * w / 2, d0 + h), nn = (i: number, k: number) => dir(P, nr[i].d[0] * k, nr[i].d[1] * k, 1)
    for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n
      soft(p, [at(i, -1, 0), at(j, -1, 0), at(j, 0, d), at(i, 0, d)], [nn(i, -1), nn(j, -1), nn(j, 0), nn(i, 0)]); soft(p, [at(i, 0, d), at(j, 0, d), at(j, 1, 0), at(i, 1, 0)], [nn(i, 0), nn(j, 0), nn(j, 1), nn(i, 1)]) }
  }
  const rect = (u0: number, u1: number, z0: number, z1: number): P2[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
  /** The outline of an arched opening from its left foot over the head to its right foot. */
  const arched = (u: number, w: number, z0: number, z1: number, n = 6): P2[] => [[u - w / 2, z0], ...Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [u + (w / 2) * Math.cos(a), z1 - w / 2 + (w / 2) * Math.sin(a)] as P2 }), [u + w / 2, z0]]
  /** One modelled leaf, from its foot, `a` its direction in degrees from upright, clockwise. */
  const leaf = (P: Plane, u: number, z: number, l: number, w: number, a: number, d = 0.11, p = W, d0 = 0) => {
    if (!fine) return
    const r = (a * Math.PI) / 180, s = Math.sin(r), c = Math.cos(r), q = (x: number, y: number, h: number) => on(P, u + x * c + y * s, z - x * s + y * c, d0 + h), n = (x: number, y: number) => dir(P, x * c + y * s, -x * s + y * c, 0.8)
    const m = q(0, l * 0.4, d), nm = P.n as V3, k: [V3, V3][] = [[q(0, 0, 0), n(0, -1)], [q(w / 2, l * 0.45, 0), n(1, 0)], [q(0, l, 0), n(0, 1)], [q(-w / 2, l * 0.45, 0), n(-1, 0)]]
    for (let i = 0; i < 4; i++) { const [A, B_] = [k[i], k[(i + 1) % 4]]; p.tri(A[0], B_[0], m, undefined, undefined, undefined, [A[1], B_[1], nm]) }
  }
  const pair = (P: Plane, u: number, z: number, x: number, l: number, w: number, a: number, d?: number, p?: Part, d0?: number) => { leaf(P, u + x, z, l, w, a, d, p, d0); leaf(P, u - x, z, l, w, -a, d, p, d0) }
  const boss = (P: Plane, u: number, z: number, r: number, d = 0.13, p = W, d0 = 0) => { if (!fine) return; const n = 6, c = on(P, u, z, d0 + d); for (let i = 0; i < n; i++) { const a = (i * TAU) / n, b = ((i + 1) * TAU) / n; p.tri(on(P, u + r * Math.cos(a), z + r * Math.sin(a), d0), on(P, u + r * Math.cos(b), z + r * Math.sin(b), d0), c, undefined, undefined, undefined, [dir(P, Math.cos(a), Math.sin(a), 0.7), dir(P, Math.cos(b), Math.sin(b), 0.7), P.n as V3]) } }
  /** A shell of five leaves. */
  const shell = (P: Plane, u: number, z: number, s: number) => { leaf(P, u, z, s, s * 0.34, 0); pair(P, u, z, 0.02, s * 0.92, s * 0.34, 38); pair(P, u, z, 0.04, s * 0.8, s * 0.34, 78); boss(P, u, z, s * 0.2) }
  /** A hanging garland of leaf pairs. */
  const garland = (P: Plane, u: number, z0: number, z1: number, w = 0.24) => { const n = Math.max(2, Math.round((z1 - z0) / 0.34)); for (let i = 0; i < n; i++) { const z = z1 - ((z1 - z0) * i) / n; pair(P, u, z, 0.01, 0.34, w * 0.62, 152, 0.09) } }
  /** A scrolled field, mirrored: shell above, curling leaves, a fruit-like heap below. */
  const cartouche = (P: Plane, u: number, z: number, w: number, h: number) => {
    const x = w / 2, y = h / 2
    pair(P, u, z + y * 0.45, x * 0.12, x * 0.8, h * 0.2, 80); pair(P, u, z + y * 0.6, x * 0.75, h * 0.34, h * 0.15, 160); pair(P, u, z + y * 0.1, x * 0.2, h * 0.36, h * 0.17, 128); pair(P, u, z - y * 0.1, x * 0.15, h * 0.34, h * 0.17, 165)
    boss(P, u, z + y * 0.12, h * 0.13); boss(P, u, z - y * 0.45, h * 0.12); leaf(P, u, z - y * 0.45, h * 0.27, h * 0.16, 180); leaf(P, u, z + y * 0.35, h * 0.3, h * 0.2, 0)
  }
  const capital = (P: Plane, u: number, z0: number, z1: number, w: number, d: number) => {
    const h = z1 - z0
    if (!fine) { block(W, P, u - w / 2, u + w / 2, z0, z1, 0, d); return }
    block(W, P, u - w * 0.5, u + w * 0.5, z0, z0 + h * 0.1, 0, d * 0.8); block(W, P, u - w * 0.42, u + w * 0.42, z0 + h * 0.1, z1 - h * 0.14, 0, d * 0.55, false); block(W, P, u - w * 0.58, u + w * 0.58, z1 - h * 0.14, z1, 0, d * 1.2)
    const e = d * 0.55; leaf(P, u, z0 + h * 0.1, h * 0.5, w * 0.3, 0, 0.12, W, e); pair(P, u, z0 + h * 0.1, w * 0.22, h * 0.42, w * 0.24, 14, 0.11, W, e); for (const s of [-1, 1]) boss(P, u + s * w * 0.32, z0 + h * 0.66, w * 0.17, 0.17, W, e); boss(P, u, z0 + h * 0.7, w * 0.12, 0.12, W, e)
  }
  /** A straight or bent moulding: a profile [out, dz] carried along a path on the wall. */
  const run = (p: Part, P: Plane, path: P2[], prof: P2[], ends = true) => {
    for (let i = 0; i < path.length - 1; i++) for (let k = 0; k < prof.length - 1; k++) { const [a, b, s, t] = [path[i], path[i + 1], prof[k], prof[k + 1]]; p.quad(on(P, a[0], a[1] + s[1], s[0]), on(P, b[0], b[1] + s[1], s[0]), on(P, b[0], b[1] + t[1], t[0]), on(P, a[0], a[1] + t[1], t[0])) }
    if (ends) for (const [q, s] of [[path[0], 0], [path[path.length - 1], 1]] as const) { const o = on(P, q[0], q[1] + prof[prof.length - 1][1], -0.01); for (let k = 0; k < prof.length - 1; k++) { const a = on(P, q[0], q[1] + prof[k][1], prof[k][0]), b = on(P, q[0], q[1] + prof[k + 1][1], prof[k + 1][0]); s ? p.tri(o, b, a) : p.tri(o, a, b) } }
  }
  /** A painted field with a saint: robe, face and gilt halo, each a layer of its own. */
  const saint = (P: Plane, u: number, z0: number, z1: number, w: number, o: { bg?: Part; n?: number; d?: number; arch?: boolean } = {}) => {
    const bg = o.bg ?? PA, d = o.d ?? 0, poly = o.arch ? arched(u, w, z0, z1, fine ? 6 : 4) : rect(u - w / 2, u + w / 2, z0, z1)
    if (!fine) { bg.quad(on(P, u - w / 2, z0, d + 0.07), on(P, u + w / 2, z0, d + 0.07), on(P, u + w / 2, z1, d + 0.07), on(P, u - w / 2, z1, d + 0.07)); return }
    const zl = z0 + (z1 - z0) * 0.14; if (bg === CL) { plate(CL, P, o.arch ? arched(u, w, zl, z1, 6) : rect(u - w / 2, u + w / 2, zl, z1), d, d + 0.065); plate(PA, P, rect(u - w / 2, u + w / 2, z0, zl), d, d + 0.065) } else plate(bg, P, poly, d, d + 0.065)
    const n = o.n ?? 1, h = (z1 - z0) * (o.arch ? 0.84 : 0.9), b = z0 + 0.05
    for (let i = 0; i < n; i++) { const y = n > 1 && i !== (n - 1) / 2 ? 0.84 : 1, a = Math.min((w / n) * 0.36, h * 0.17), t = Math.min(h * y, a * 7.2); figure(P, u + (i - (n - 1) / 2) * (w / n) * 0.86, b + (h * y - t) * 0.5, t, a, d, bg === CL) }
  }
  /** One painted saint: cloak, tunic, scroll, halo, face and beard, in thin steps. */
  let turnOf = 0
  function figure(P: Plane, c: number, b: number, h: number, a: number, d: number, cool = false) {
    const k = turnOf++, robe = (cool ? [RO, SB, RO, PA] : [RO, CL, SB, RO])[k % 4], tunic = robe === CL ? RO : robe === PA ? RO : cool ? PA : k % 4 ? PA : CL, at = (q: P2[]): P2[] => q.map(([x, z]) => [c + x * a, b + z * h]), r = Math.min(a * 0.62, 0.2), hz = b + h * 0.89, disc = (R: number, m: number, dz = 0) => ngon([c, hz + dz], R, m, 0).map((q) => [q[0], q[1]] as P2), flip = k % 2 ? 1 : -1
    plate(robe, P, at([[-0.8, 0], [0.8, 0], [0.86, 0.25], [1, 0.45], [0.95, 0.64], [0.7, 0.76], [0.3, 0.82], [-0.3, 0.82], [-0.7, 0.76], [-0.95, 0.64], [-1, 0.45], [-0.86, 0.25]]), d + 0.065, d + 0.13)
    plate(tunic, P, at([[-0.34, 0.03], [0.34, 0.03], [0.3, 0.45], [0.14, 0.72], [-0.14, 0.72], [-0.3, 0.45]]), d + 0.13, d + 0.195)
    plate(W, P, at([[flip * 0.42, 0.42], [flip * 0.78, 0.44], [flip * 0.74, 0.58], [flip * 0.38, 0.56]]), d + 0.13, d + 0.195)
    plate(AU, P, disc(r, 9), d + 0.065, d + 0.195); plate(PA, P, disc(r * 0.52, 6), d + 0.195, d + 0.26); if (k % 3) plate(W, P, [[c - r * 0.34, hz - r * 0.2], [c, hz - r * 0.95], [c + r * 0.34, hz - r * 0.2]], d + 0.26, d + 0.32)
  }
  /** A field crowded with curling leaves, mirrored, inside an ellipse; `hole` keeps its middle free. */
  const swarm = (P: Plane, u: number, z: number, w: number, h: number, s: number, hole = 0, d = 0.1) => {
    if (!fine) return
    const nr = Math.max(1, Math.round(h / (s * 0.66)))
    for (let j = 0; j < nr; j++) for (let i = 0; i < 12; i++) {
      const x = (i + (j % 2 ? 0.75 : 0.3)) * s * 0.78, y = -h / 2 + (h * (j + 0.5)) / nr, e = (2 * x / w) ** 2 + (2 * y / h) ** 2
      if (e > 1 || e < hole * hole) continue
      const out = (Math.atan2(x, y) * 180) / Math.PI, a = out + ((i + j) % 2 ? 42 : -38), l = s * (0.95 + 0.2 * ((i * 3 + j) % 3)), t = (a * Math.PI) / 180
      pair(P, u, z + y - (Math.cos(t) * l) / 2, x - (Math.sin(t) * l) / 2, l, s * 0.5, a, d)
      if ((i + 2 * j) % 5 === 0) for (const m of [-1, 1]) boss(P, u + m * (x + s * 0.3), z + y, s * 0.26, d * 1.3)
    }
  }
  /** A gilt sun on a rod. */
  const sun = (at: P2, z: number, top: number, yaw = Math.PI / 2) => { domeCross(AU, at, z, top, 0.09, { fine, star: true, yaw }); if (!fine) lathe(AU, at, [[0.14, top - 0.42], [0, top - 0.3]], 4) }
  /** A small square pinnacle with a sheet-metal cap, its rod and sun. */
  const pinnacle = (x: number, y: number, w: number, z0: number, z1: number, top: number) => {
    const h = w / 2; box(W, x - h, x + h, y - h, y + h, z0, z1, 'z-')
    if (fine) lathe(W, [x, y], [[h * 1.42, z1 - 0.16], [h * 1.75, z1]], 4, false)
    lathe(R, [x, y], [[h * 1.42, z1 - 0.005], [h * 1.9, z1], [h * 1.9, z1 + 0.07], [0, z1 + 0.42]], 4, false); sun([x, y], z1 + 0.42, top)
  }
  const win = (u: number, w: number, sill: number, top: number, o: Partial<Hole> = {}): Hole => ({ u, w, sill, top, fill: GL, depth: 0.4, bars: fine ? { v: 1, h: 3, part: SB } : undefined, ...o })
  /** Side wall and roof line that follow `edge` [u, z]. */
  const cap = (P: Plane, edge: P2[], t: number, p = R) => { // a sheet-metal cover lying on an edge, 8 cm thick all along
    const n = edge.length, up = edge.map((q, i): P2 => { const a = edge[Math.max(0, i - 1)], b = edge[Math.min(n - 1, i + 1)], e = (s: P2, t: P2): P2 => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1; return [-(t[1] - s[1]) / l, (t[0] - s[0]) / l] }, u = i ? e(a, q) : e(q, b), v = i < n - 1 ? e(q, b) : e(a, q), x = u[0] + v[0], y = u[1] + v[1], l = Math.hypot(x, y) || 1, k = 0.08 / Math.max(0.5, l / 2); return [q[0] + (x / l) * k, q[1] + (y / l) * k] })
    for (let i = 0; i < n - 1; i++) { const [a, b, c, d] = [edge[i], edge[i + 1], up[i + 1], up[i]]; p.quad(on(P, ...a, 0), on(P, ...b, 0), on(P, ...b, 0.14), on(P, ...a, 0.14)); p.quad(on(P, ...a, 0.14), on(P, ...b, 0.14), on(P, ...c, 0.14), on(P, ...d, 0.14)); p.quad(on(P, ...d, 0.14), on(P, ...c, 0.14), on(P, ...c, -t), on(P, ...d, -t)); if (t < 0.9) p.quad(on(P, ...d, -t), on(P, ...c, -t), on(P, ...b, -t), on(P, ...a, -t)) }
    for (const [i, k] of [[0, 0], [n - 1, 1]]) { const [a, d] = [edge[i], up[i]], q = [on(P, ...a, -t), on(P, ...a, 0.14), on(P, ...d, 0.14), on(P, ...d, -t)] as [V3, V3, V3, V3]; k ? p.quad(q[1], q[0], q[3], q[2]) : p.quad(...q) }
  }

  // ---- the front to the court
  { const P = plane([E, S], [E, N]), L = N - S, c = L / 2, A = 1.36
    const top = mirror([[c, 12.2], [4.25, 12.2], [3.85, 12.5], [3.35, 12.82], [2.8, 12.72], [2.55, 12.6], [1.6, 12.6], [0, 12.6]], c).filter((q, i, a) => !i || q[0] > a[i - 1][0] + 1e-6)
    // the gate's bay, its reveal running deep into the passage
    wall(B, P, 0, c - 1.9, 0, 2.5, fine ? [win(1.95, 0.56, 2.15, 3.3, { depth: 0.01, fill: undefined })].slice(1) : [], fine)
    const S2 = [-1, 1] as const, zA = 4.15
    wall(B, P, c - 1.9, c + 1.9, 0, zA, [{ u: c, w: 2 * A, sill: 0, top: 3.6, fill: DK, depth: 8.9 }], fine, 8)
    const FL = fine ? GR : DK // the passage floor
    for (const [a, b, y, w] of [[W0 - 0.07, W0 + 1.48, -0.2, 1.7], [E - 8.88, E + 0.08, 0.25, 1.34]]) { FL.quad([a, y - w, 0.07], [b, y - w, 0.07], [b, y + w, 0.07], [a, y + w, 0.07]); if (a < W0) FL.quad([a, y + w, 0], [a, y - w, 0], [a, y - w, 0.07], [a, y + w, 0.07]); else FL.quad([b, y - w, 0], [b, y + w, 0], [b, y + w, 0.07], [b, y - w, 0.07]) }
    wall(B, P, c + 1.9, L, 0, 2.5, [], fine)
    for (const s of S2) { const a = s < 0 ? 0 : c + 1.9, b = s < 0 ? c - 1.9 : L; wall(B, P, a, b, 2.1, zA, [win(c + s * 3.8, 0.58, 2.2, 3.4, { depth: 0.3 })], fine) }
    wall(B, P, 0, L, zA, 6.35, [], fine)
    wall(B, P, 0, L, 6.35, (u) => along(top, u) + 0.05, [-3.8, 0, 3.8].map((k) => win(c + k, k ? 0.9 : 0.98, 6.5, 8.78)), fine)
    GR.quad(on(P, 0, -LIFT), on(P, L, -LIFT), on(P, L, 0), on(P, 0, 0)); W.quad([AW, N, -LIFT], [W0, N, -LIFT], [W0, N, Z9], [AW, N, Z9]); W.quad([E, N, -LIFT], [AE, N, -LIFT], [AE, N, Z9], [E, N, Z9])
    if (fine) { // the passage: white ribs and imposts under a blue vault, a hanging lantern, the inner side of the gate
      const y0 = 0.25, sp = 2.24, q = (r: number, a: number, x: number): V3 => [x, y0 + r * Math.cos(a), sp + r * Math.sin(a)]
      for (const x of [4.3, 1.2, -1.9]) { for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 8, b = ((i + 1) * Math.PI) / 8, m = (t: number): V3 => [0, -Math.cos(t), -Math.sin(t)]
          soft(W, [q(1.24, a, x + 0.2), q(1.24, b, x + 0.2), q(1.24, b, x - 0.2), q(1.24, a, x - 0.2)], [m(a), m(b), m(b), m(a)]); W.quad(q(1.24, a, x + 0.2), q(1.37, a, x + 0.2), q(1.37, b, x + 0.2), q(1.24, b, x + 0.2)); W.quad(q(1.37, a, x - 0.2), q(1.24, a, x - 0.2), q(1.24, b, x - 0.2), q(1.37, b, x - 0.2)) }
        for (const s of S2) box(W, x - 0.24, x + 0.24, y0 + s * 1.3 - 0.1, y0 + s * 1.3 + 0.1, 0.07, 2.28, 'z-') }
      for (const s of S2) box(W, -3.2, 5.4, y0 + s * 1.33 - 0.06, y0 + s * 1.33 + 0.06, 2.12, 2.3, 'x-x+')
      lathe(IR, [2.7, y0], [[0.02, 3.55], [0.02, 3.0]], 4); lathe(IR, [2.7, y0], [[0.02, 2.4], [0.13, 2.5], [0.17, 2.85], [0.03, 3.02]], 6)
      const D: Plane = { ...P, o: on(P, 0, 0, -8.9) }; for (const s of S2) for (const [z0, z1] of [[0.35, 1.45], [1.65, 2.6]]) rim(D, rect(c + s * 0.62 - 0.45, c + s * 0.62 + 0.45, z0, z1), 0.09, 0.07, true, IR); block(IR, D, c - 0.05, c + 0.05, 0.1, 3.4, 0, 0.09, false) }
    // pedestals and painted strips over them
    for (const s of S2) for (const [k, w, lo] of [[2.3, 1.82, 0], [5.0, 1.75, 1]] as const) {
      const u = c + s * k, x0 = u - w / 2, x1 = u + w / 2
      block(DK === GR ? GR : GR, P, x0 - 0.06, x1 + 0.06, -LIFT, 0.02, 0, 0.56); if (fine) block(W, P, x0 - 0.05, x1 + 0.05, 0.02, 0.24, 0, 0.55)
      block(B, P, x0, x1, fine ? 0.24 : 0.02, 2.25, 0, 0.45, false)
      if (fine) { block(W, P, x0 - 0.05, x1 + 0.05, 2.2, 2.42, 0, 0.52); const Q: Plane = { ...P, o: on(P, 0, 0, 0.45) }, q = 0.16; rim(Q, [[x0 + 0.2 + q, 0.45], [x1 - 0.2 - q, 0.45], [x1 - 0.2, 0.45 + q], [x1 - 0.2, 1.98 - q], [x1 - 0.2 - q, 1.98], [x0 + 0.2 + q, 1.98], [x0 + 0.2, 1.98 - q], [x0 + 0.2, 0.45 + q]], 0.09, 0.05, true) }
      R.quad(on(P, x0 - 0.1, 2.42, 0.58), on(P, x1 + 0.1, 2.42, 0.58), on(P, x1 + 0.1, 2.56, 0.1), on(P, x0 - 0.1, 2.56, 0.1)); R.quad(on(P, x0 - 0.1, 2.36, 0.58), on(P, x1 + 0.1, 2.36, 0.58), on(P, x1 + 0.1, 2.42, 0.58), on(P, x0 - 0.1, 2.42, 0.58)); if (fine) R.quad(on(P, x0 - 0.1, 2.36, 0), on(P, x1 + 0.1, 2.36, 0), on(P, x1 + 0.1, 2.36, 0.58), on(P, x0 - 0.1, 2.36, 0.58))
      for (const e of [-1, 1]) { const x = e < 0 ? x0 - 0.1 : x1 + 0.1, t: V3[] = [on(P, x, 2.36, 0), on(P, x, 2.36, 0.58), on(P, x, 2.42, 0.58), on(P, x, 2.56, 0.1), on(P, x, 2.56, 0)]; for (let i = 1; i < 4; i++) e < 0 ? R.tri(t[0], t[i], t[i + 1]) : R.tri(t[0], t[i + 1], t[i]) }
      const v = c + s * (lo ? 5.14 : 2.38), pw = lo ? 0.92 : 0.94
      const T: Plane = { ...P, o: on(P, 0, 0, 0.14) }; block(W, P, v - pw / 2 - 0.12, v + pw / 2 + 0.12, 2.5, 11.35, 0, 0.14, false)
      saint(T, v, 2.75, 4.2, pw - 0.12); block(W, P, v - pw / 2 - 0.2, v + pw / 2 + 0.2, 4.36, 4.56, 0, 0.3)
      saint(T, v, 4.68, lo ? 9.0 : 6.7, pw - 0.12); if (!lo) saint(T, v, 6.85, 9.0, pw - 0.12)
      for (const e of [-1, 1]) rim(T, arched(v + e * pw / 4, pw / 2 - 0.02, 9.0, 9.32, 4).slice(1, -1), 0.13, 0.1)
      saint(T, v, 9.42, 11.2, pw - 0.12)
      capital(T, v, 11.3, 12.55, lo ? 1.08 : 1.3, lo ? 0.2 : 0.32); swarm({ ...T, o: on(T, 0, 0, lo ? 0.11 : 0.18) }, v, 11.95, lo ? 0.95 : 1.15, 1.05, 0.3)
      if (!lo) for (const e of [-1, 1]) garland(P, v + e * 0.7, 8.9, 11, 0.18)
    }
    for (const s of S2) { // the side bays
      const u = c + s * 3.8
      if (fine) { // painted arch over the window, its lower edge cut by the window's hood
        const a = arched(u, 1.62, 8.75, 11.6, 8), h = arched(u, 1.3, 8.75, 9.2, 6).slice(1, -1); plate(PA, P, [...a, ...h.reverse().map(([x, z]) => [x, z] as P2)], 0, 0.065); rim(P, a.slice(1, -1), 0.24, 0.13); rim(P, a.slice(1, -1).map(([x, z]) => [u + (x - u) * 1.24, z + (z - 10.79) * 0.24] as P2), 0.12, 0.09)
        figure(P, u, 9.42, 1.8, 0.36, 0)
      } else saint(P, u, 9.1, 11.4, 1.5)
      rim(P, arched(u, 1.16, 7.7, 8.96, 7), 0.22, 0.14); for (const e of [-1, 1]) garland(P, u + e * 0.66, 6.6, 8.5, 0.22)
      saint(P, u, 4.45, 5.58, 0.62, { arch: true }); rim(P, arched(u, 0.86, 4.4, 5.74), 0.14, 0.09)
      rim(P, arched(u, 0.8, 2.15, 3.52), 0.13, 0.09); rim(P, arched(u, 0.9, 0.4, 1.95), 0.12, 0.08); swarm(P, u, 3.88, 1.5, 0.66, 0.3); swarm(P, u, 6.05, 1.5, 0.5, 0.28)
      if (fine) { block(R, P, u - 0.6, u + 0.6, 6.36, 6.46, 0, 0.22); block(R, P, u - 0.42, u + 0.42, 4.28, 4.38, 0, 0.16); block(R, P, u - 0.4, u + 0.4, 2.05, 2.14, 0, 0.14) }
    }
    // the middle: gate arch, medallion in a wreath, window, the great icon and the gilt hood over it
    rim(P, [[c - A - 0.2, 0.2], ...arched(c, 2 * A + 0.36, 0.2, 3.78, 10).slice(1, -1), [c + A + 0.2, 0.2]], 0.4, 0.2); if (fine) for (const s of S2) block(W, P, c + s * (A + 0.2) - 0.28, c + s * (A + 0.2) + 0.28, 2.1, 2.32, 0, 0.3)
    const ov = (r: number, h: number, n = 14): P2[] => Array.from({ length: n }, (_, i) => [c + r * Math.cos((i * TAU) / n), 5.3 + h * Math.sin((i * TAU) / n)] as P2)
    plate(PA, P, ov(0.6, 0.8, fine ? 14 : 8), 0, fine ? 0.05 : 0.07); rim(P, ov(0.72, 0.92), 0.26, 0.15, true)
    if (fine) { figure(P, c, 4.68, 1.24, 0.36, 0)
      for (let i = 0; i < 9; i++) { const a = -70 + i * 18, r = (a * Math.PI) / 180; pair(P, c, 5.3 + 0.98 * Math.sin(r), 0.8 * Math.cos(r), 0.52, 0.25, 90 - a - 34); pair(P, c, 5.3 + 1.18 * Math.sin(r), 1.1 * Math.cos(r), 0.44, 0.2, 90 - a + 42) } shell(P, c, 6.28, 0.42) }
    swarm(P, c, 5.2, 3.1, 2.7, 0.36, 0.74); for (const e of [-1, 1]) swarm(P, c + e * 1.05, 7.3, 0.62, 2, 0.28)
    rim(P, arched(c, 1.24, 6.45, 8.95, 7), 0.26, 0.15); for (const e of [-1, 1]) { garland(P, c + e * 0.92, 6.7, 8.2, 0.34); boss(P, c + e * 0.98, 8.2, 0.15) } shell(P, c, 8.9, 0.36); if (fine) block(R, P, c - 0.65, c + 0.65, 6.36, 6.46, 0, 0.24)
    { const g: P2[] = [[c - 1.02, 8.5], [c - 0.8, 8.5], ...arched(c, 1.5, 8.5, 9.1, 6).slice(1, -1), [c + 0.8, 8.5], [c + 1.02, 8.5], [c + 1.02, 10.7], [c + 0.72, 10.7], ...arched(c, 1.3, 10.7, 11.65, 6).slice(1, -1).reverse(), [c - 0.72, 10.7], [c - 1.02, 10.7]]
      if (fine) { plate(PA, P, g, 0, 0.065); rim(P, g, 0.16, 0.12, true); for (const [k, y] of [[-0.62, 0.86], [0, 1], [0.62, 0.86]] as const) { figure(P, c + k, 9.22, 1.95 * y, 0.25, 0) } cartouche(P, c - 1.15, 9.7, 0.5, 0.6); cartouche(P, c + 1.15, 9.7, 0.5, 0.6); shell(P, c, 11.68, 0.38)
        plate(PA, P, [[c - 1.5, 10.9], [c - 1.2, 10.9], [c - 1.2, 11.1], [c - 0.9, 11.2], [c - 0.75, 11.6], [c - 0.4, 12.1], [c + 0.4, 12.1], [c + 0.75, 11.6], [c + 0.9, 11.2], [c + 1.2, 11.1], [c + 1.2, 10.9], [c + 1.5, 10.9], [c + 1.5, 12.6], [c - 1.5, 12.6]], 0, 0.065) }
      else { saint(P, c, 9.0, 11.6, 2); } }
    { const z = 12.45, q = (u: number, h: number, d: number) => on(P, c + u, h, d) // the hood: a small bell of gilt sheet on the wall
      const ring = (w: number, h: number, d: number): V3[] => [q(-w, h, 0), q(-w * 0.94, h + 0.04, d * 0.62), q(-w * 0.6, h + 0.1, d), q(0, h + 0.16, d * 1.08), q(w * 0.6, h + 0.1, d), q(w * 0.94, h + 0.04, d * 0.62), q(w, h, 0)]
      const r = [ring(1.68, z, 1.15), ring(1.5, z + 0.32, 0.95), ring(0.85, z + 0.72, 0.6), ring(0.3, z + 1.15, 0.28), ring(0.12, z + 1.6, 0.14)]
      for (let k = 0; k < (fine ? 4 : 1); k++) for (let i = 0; i < 6; i++) { const t = fine ? r[k + 1] : r[4]; AU.quad(r[k][i], r[k][i + 1], t[i + 1], t[i]) }
      AU.cap(r[0], false)
      if (fine) for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) { const l = (t: number, d: number): V3 => { const a = r[0][i], b = r[0][i + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - d] }, a = l(k / 2, -0.02), b = l((k + 1) / 2, -0.02), m = l((k + 0.5) / 2, 0.2); AU.tri(m, b, a); AU.tri(m, a, b) } }
    for (let i = 0; i < top.length - 1; i++) { const [a, b] = [top[i], top[i + 1]]; W.quad(on(P, b[0], 11.4, -0.5), on(P, a[0], 11.4, -0.5), on(P, a[0], a[1] + 0.13, -0.5), on(P, b[0], b[1] + 0.13, -0.5)) } // its back over the roof
    // the main cornice, following the curves, and what stands on it
    const seg = [top.filter(([u]) => u <= c - 1.5), top.filter(([u]) => u >= c + 1.5)]
    seg[0][0] = [-0.04, seg[0][0][1]]; seg[1][seg[1].length - 1] = [L + 0.04, seg[1][seg[1].length - 1][1]]
    for (const q of seg) { run(W, P, q, fine ? [[0, -0.42], [0.12, -0.4], [0.16, -0.24], [0.3, -0.18], [0.42, 0]] : [[0, -0.35], [0.42, 0]]); run(R, P, q, [[0.42, 0], [0.48, 0], [0.48, 0.08], [-0.55, 0.14], [-0.55, 0]]) }
    const Q: Plane = { ...P, o: on(P, 0, 0, 0.12) }, Z = 0.55
    const solid = (poly: P2[], p = W, face = p) => { plate(face, Q, poly, -Z, 0, p); const back: Plane = { o: on(Q, 0, 0, -Z), u: [-Q.u[0], -Q.u[1], 0], n: [-Q.n[0], -Q.n[1], 0] }; plate(p, back, poly.map(([u, z]) => [-u, z] as P2), -0.02, 0) }
    { const h = mirror([[2.75, 12.6], [2.8, 13.05], [2.5, 13.35], [2.0, 13.42], [1.55, 13.62], [1.1, 14.0], [0.7, 14.3], [0.45, 14.6]], c); solid(h); rim(Q, h.slice(1, -1), 0.2, 0.12); for (const s of S2) boss(Q, c + s * 2.42, 12.98, 0.3, 0.14); swarm(Q, c, 12.95, 4.5, 1.1, 0.34); swarm(Q, c, 13.75, 1.6, 0.9, 0.3); cap(Q, h.slice(1, -1), Z + 0.06) }
    { const x = E - 0.16, y = c + S; box(W, x - 0.4, x + 0.34, y - 0.42, y + 0.42, 14.5, 15.2, 'z-z+'); if (fine) block(W, { ...P, o: on(P, 0, 0, 0.18) }, c - 0.5, c + 0.5, 15.02, 15.2, 0, 0.1); lathe(R, [x, y], [[0.45, 15.19], [0.78, 15.2], [0.78, 15.28], [0, 15.68]], 4, false); domeCross(AU, [x, y], 16.2, 18.35, 0.12, { fine, span: 0.8 }); lathe(AU, [x, y], [[0.05, 15.5], [0.04, 16.2]], 4) }
    for (const s of S2) { const u = c + s * 4.85, g: P2[] = [[u - 0.82, 12.2], [u + 0.82, 12.2], [u + 0.82, 12.95], [u + 0.7, 13.3], [u + 0.42, 13.62], [u, 13.78], [u - 0.42, 13.62], [u - 0.7, 13.3], [u - 0.82, 12.95]]
      solid(g); const o = Array.from({ length: 10 }, (_, i) => [u + 0.42 * Math.cos((i * TAU) / 10), 12.92 + 0.36 * Math.sin((i * TAU) / 10)] as P2); plate(PA, Q, o, 0, 0.07); rim(Q, o.map(([a, b]) => [u + (a - u) * 1.2, 12.92 + (b - 12.92) * 1.2] as P2), 0.16, 0.12, true); cap(Q, g.slice(2).reverse(), Z + 0.06); swarm(Q, u, 12.92, 1.62, 1.5, 0.3, 0.72); sun([E - 0.16, u + S], 13.85, 15.3) }
  }

  // ---- the front to the street
  { const P = plane([W0, N], [W0, -N]), L = 2 * N, g = 6.2, c = 5.95, A = 1.72, S2 = [-1, 1] as const, P1: Plane = { ...P, o: on(P, 0, 0, 0.12) }
    const eave: P2[] = [[-1.35, 14.3], [0.6, 14.3], [1.65, 14.2], [2.8, 14.5], [3.6, 14.95], [3.95, 15.55], [4.95, 16.15], [c, 16.45], [6.95, 16.15], [7.95, 15.55], [8.3, 14.95], [9.1, 14.5], [10.25, 14.2], [11.3, 14.3], [13.25, 14.3]]
    const gold: P2[] = [[0.5, 15.55], [1.0, 15.65], [1.5, 16.05], [2.45, 16.4], [3.2, 16.3], [3.75, 16.5], [4.3, 17.15], [5.3, 17.3], [6.6, 17.3], [7.6, 17.15], [8.15, 16.5], [8.7, 16.3], [9.45, 16.4], [10.4, 16.05], [10.9, 15.65], [11.4, 15.55]]
    // walls by storeys
    block(GR, P, -0.02, L + 0.02, -LIFT, 0.02, 0, 0.3)
    for (const s of S2) { const a = s < 0 ? 0 : g + 2.05, b = s < 0 ? g - 2.05 : L; block(GR, P, a, b, 0.02, 1.32, 0, 0.18); wall(B, P, a, b, 1.3, 5.15, [], fine); rim({ ...P, o: on(P, 0, 0, 0.18) }, rect(s < 0 ? a + 1.3 : a + 1, s < 0 ? b - 1 : b - 1.3, 0.3, 1.05), 0.1, 0.05, true, GR); if (fine) { const q = c + s * 4.05; block(CL, P, q - 0.32, q + 0.32, 1.75, 2.65, 0, 0.07) } }
    wall(B, P, g - 2.05, g + 2.05, 0, 5.15, [{ u: g, w: 2 * A, sill: 0, top: 4.16, fill: IR, depth: 1.5 }], fine, 8)
    wall(B, P, 0, L, 5.15, 7.55, [], fine)
    wall(B, P, 0, L, 7.55, 10.3, [-3.95, 0, 3.95].map((k) => win(c + k, 1.02, 7.7, 9.74, { depth: 0.5 })), fine)
    wall(B, P, 0, L, 10.3, 13.4, S2.map((s) => win(c + s * 3.9, 0.92, 10.45, 12.1, { depth: 0.5, bars: fine ? { v: 1, h: 2, part: SB } : undefined })), fine)
    for (const e of [0, L]) { const q = [on(P, e, -LIFT, -0.7), on(P, e, -LIFT, 0), on(P, e, 14.64, 0), on(P, e, 14.64, -0.7)] as [V3, V3, V3, V3]; e ? W.quad(q[1], q[0], q[3], q[2]) : W.quad(...q) }
    W.quad(on(P, L, -LIFT, -0.7), on(P, L - 0.6, -LIFT, -0.7), on(P, L - 0.6, 15, -0.7), on(P, L, 15, -0.7))
    block(GR, plane([W0, -N], [W0 + 0.7, -N]), -0.18, 0.7, -LIFT, 1.32, 0, 0.18); block(GR, plane([W0 + 0.7, N], [W0, N]), 0, 0.88, -LIFT, 1.32, 0, 0.18)
    // gate: leaves with panels, piers on granite, volute capitals and the arched cornice
    if (fine) { const D: Plane = { ...P, o: on(P, 0, 0, -1.5) }; block(IR, D, g - 0.05, g + 0.05, 0.05, 3.9, 0, 0.1); for (const s of S2) for (const [z0, z1] of [[0.3, 1.5], [1.75, 3.0]]) rim(D, rect(g + s * 0.82 - 0.55, g + s * 0.82 + 0.55, z0, z1), 0.1, 0.07, true, IR) }
    for (const s of S2) { const u = g + s * 2.32, w = 0.78
      block(GR, P, u - 0.48, u + 0.48, -LIFT, 1.34, 0, 0.62); block(B, P, u - w / 2, u + w / 2, 1.34, 2.4, 0, 0.42, false)
      if (fine) { block(W, P, u - 0.5, u + 0.5, 3.15, 3.32, 0, 0.62); block(W, P, u - 0.36, u + 0.36, 2.4, 3.15, 0, 0.46, false); block(GR, P, g + s * 1.72 - 0.08, g + s * 1.72 + 0.08, 0.02, 1.34, -1.45, 0.3); const V: Plane = { ...P, o: on(P, 0, 0, 0.46) }; for (const e of [-1, 1]) { boss(V, u + e * 0.36, 2.95, 0.22, 0.22); garland(V, u + e * 0.3, 1.95, 2.8, 0.26) } leaf(V, u, 2.95, 0.5, 0.4, 180, 0.16); pair(V, u, 2.9, 0.1, 0.45, 0.24, 160, 0.13); shell(V, u, 2.75, 0.3)
        block(B, P, u - w / 2, u + w / 2, 3.32, 4.5, 0, 0.42, false); leaf(V, u, 3.45, 0.75, 0.4, 0, 0.14, W, -0.04); pair(V, u, 3.45, 0.1, 0.55, 0.3, 24, 0.12, W, -0.04); for (const e of [-1, 1]) boss(V, u + e * 0.2, 4.18, 0.15, 0.13, W, -0.04)
        for (const [z0, z1, d, o] of [[4.5, 4.66, 0.5, 0.05], [4.66, 4.92, 0.44, 0], [4.92, 5.06, 0.58, 0.1]]) block(W, P, u - w / 2 - o, u + w / 2 + o, z0, z1, 0, d) } else block(W, P, u - w / 2, u + w / 2, 2.4, 5.05, 0, 0.46)
      // small arched icons beside them
      const v = c + s * 4.25; saint(P, v, 3.52, 4.78, 0.84, { arch: true, bg: CL }); rim(P, arched(v, 1.08, 3.45, 4.95), 0.16, 0.1); if (fine) { for (const e of [-1, 1]) block(W, P, v + e * 0.88 - 0.17, v + e * 0.88 + 0.17, 3.38, 4.85, 0, 0.14); cartouche(P, v, 5.0, 1.0, 0.36) }
      { const a = s < 0 ? 0 : g + 2.75, b = s < 0 ? g - 2.75 : L; run(W, P, [[a, 3.35], [b, 3.35]], fine ? [[0, -0.28], [0.12, -0.24], [0.14, -0.1], [0.22, 0], [0, 0.02]] : [[0, -0.28], [0.2, 0], [0, 0.02]]); if (fine) run(W, P, [[a, 5.1], [b, 5.1]], [[0, -0.28], [0.14, -0.24], [0.18, -0.1], [0.3, 0], [0, 0.02]]) }
    }
    { const arcq = (r: number, z: number, h: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n; return [g + r * t, z + h * (1 - t * t)] as P2 })
      rim(P, [[g - A - 0.1, 2.4], ...arched(g, 2 * A + 0.2, 2.4, 4.26, 10).slice(1, -1), [g + A + 0.1, 2.4]], 0.24, 0.16)
      const n = fine ? 12 : 6, a = arcq(1.95, 4.4, 0.78, n), b = arcq(2.1, 5.0, 1.05, n); for (const [i, o, d] of (fine ? [[0, 0.45, 0.2], [0.45, 0.72, 0.4], [0.72, 1, 0.52]] : [[0, 1, 0.45]]) as [number, number, number][]) { const m = (t: number) => a.map((q, k) => [q[0] + (b[k][0] - q[0]) * t, q[1] + (b[k][1] - q[1]) * t] as P2), I = m(i), O = m(o); for (let k = 0; k < n; k++) { W.quad(on(P, ...I[k], d), on(P, ...I[k + 1], d), on(P, ...O[k + 1], d), on(P, ...O[k], d)); W.quad(on(P, ...I[k], 0), on(P, ...I[k + 1], 0), on(P, ...I[k + 1], d), on(P, ...I[k], d)); if (o === 1) W.quad(on(P, ...O[k], d), on(P, ...O[k + 1], d), on(P, ...O[k + 1], 0), on(P, ...O[k], 0)) } }
      if (fine) { for (let k = 0; k < 15; k++) { const t = -0.93 + (1.86 * k) / 14, z = 4.4 + 0.78 * (1 - t * t) + 0.26; block(W, P, g + 1.98 * t - 0.055, g + 1.98 * t + 0.055, z - 0.1, z + 0.12, 0.2, 0.34) } swarm(P, g, 6.62, 2.7, 0.8, 0.3); rim(P, [[g - 1.7, 6.12], [g - 1.45, 6.6], [g - 0.9, 7.0], [g, 7.4], [g + 0.9, 7.0], [g + 1.45, 6.6], [g + 1.7, 6.12]], 0.14, 0.1) }
      // the canopy: level wings and an ogee, a gilt lace edge, iron stays, a sun on the tip
      const K: P2[] = mirror([[5.75, 5.35], [2.95, 5.35], [2.45, 5.58], [2.05, 5.95], [1.88, 6.35], [1.45, 6.95], [0.7, 7.4], [0.25, 7.75], [0, 8.02]], g).filter(([u]) => u > -0.4 && u < L + 0.3), d = 1.05
      for (let i = 0; i < K.length - 1; i++) { const [p, q] = [K[i], K[i + 1]], t = 0.09, wing = Math.abs(p[1] - q[1]) < 0.01, up = wing ? 0.16 : 0
        R.quad(on(P, p[0], p[1] + t, d), on(P, q[0], q[1] + t, d), on(P, q[0], q[1] + t + up, 0), on(P, p[0], p[1] + t + up, 0)); AU.quad(on(P, p[0], p[1], 0), on(P, q[0], q[1], 0), on(P, q[0], q[1], d), on(P, p[0], p[1], d)); AU.quad(on(P, p[0], p[1], d), on(P, q[0], q[1], d), on(P, q[0], q[1] + t, d), on(P, p[0], p[1] + t, d)) }
      for (const e of [0, K.length - 1]) { const [u, z] = K[e], q = [on(P, u, z, 0), on(P, u, z, d), on(P, u, z + 0.09, d), on(P, u, z + 0.25, 0)] as [V3, V3, V3, V3]; e ? R.quad(q[1], q[0], q[3], q[2]) : R.quad(...q) }
      lace(P, K, d + 0.04, 0.06, 0.26); const f = on(P, g, 0, d); sun([f[0], f[1]], 8.2, 9.1); lathe(AU, [f[0], f[1]], [[0.07, 8.0], [0.04, 8.2]], 4)
      if (fine) for (const s of S2) for (const k of [1.95, 2.72]) bar(on(P, g + s * k, 3.7, k < 2 ? 0.45 : 0.1), on(P, g + s * k, 5.4, 0.98), 0.03) }
    // the storey of tall saints
    for (const s of S2) { const u = c + s * 2.33
      block(W, P, u - 0.75, u + 0.75, 5.55, 10.42, 0, 0.12, false); saint(P1, u, 5.75, 10.3, 1.16, { bg: CL }); run(W, P, [[u - 0.86, 10.6], [u + 0.86, 10.6]], [[0, -0.2], [0.2, -0.16], [0.3, 0]]); block(R, P, u - 0.9, u + 0.9, 10.6, 10.67, 0, 0.34)
      const o = c + s * 5.42; block(W, P, o - 0.56, o + 0.56, 7.4, 10.42, 0, 0.12, false); saint(P1, o, 7.6, 10.3, 0.9, { bg: CL }); run(W, P, [[o - 0.62, 10.6], [o + 0.62, 10.6]], [[0, -0.2], [0.2, -0.16], [0.3, 0]]); block(R, P, o - 0.62, o + 0.62, 10.6, 10.67, 0, 0.34)
      saint(P, o, 10.85, 13.25, 0.95, { bg: CL }); saint(P, u, 10.85, 13.25, 0.98, { bg: CL })
      const w = c + s * 3.92; swarm(P, w, 6.52, 1.75, 2.0, 0.36, 0, 0.13); boss(P, w, 5.85, 0.3, 0.2); boss(P, w - 0.3, 6.15, 0.2, 0.17); boss(P, w + 0.3, 6.15, 0.2, 0.17)
      rim(P, arched(w, 1.22, 7.6, 9.86, 7), 0.18, 0.13); rim(P, arched(w, 1.6, 8.9, 10.16, 7).slice(1, -1), 0.14, 0.1); shell(P, w, 9.9, 0.36); for (const e of [-1, 1]) leaf(P, w + e * 0.5, 9.95, 0.42, 0.22, e * 120)
      rim(P, [[w - 0.92, 10.7], [w - 0.92, 12.55], [w - 0.7, 12.75], [w - 0.5, 13.15], [w, 13.42], [w + 0.5, 13.15], [w + 0.7, 12.75], [w + 0.92, 12.55], [w + 0.92, 10.7]], 0.17, 0.12); rim(P, arched(w, 1.1, 10.4, 12.2, 7), 0.14, 0.1); swarm(P, w, 12.72, 1.15, 0.85, 0.27); shell(P, w, 13.15, 0.36); for (const e of [-1, 1]) garland(P, w + e * 0.72, 10.75, 12.3, 0.24)
      if (fine) { block(R, P, w - 0.62, w + 0.62, 7.56, 7.66, 0, 0.2); block(R, P, w - 0.6, w + 0.6, 10.32, 10.4, 0, 0.22) }
    }
    rim(P, arched(c, 1.24, 7.6, 9.88, 7), 0.2, 0.14); rim(P, [[c - 0.92, 9.3], [c - 0.92, 7.5], [c + 0.92, 7.5], [c + 0.92, 9.3]], 0.1, 0.07); for (const e of [-1, 1]) { garland(P, c + e * 1.2, 7.5, 9.7, 0.26); leaf(P, c + e * 0.35, 9.95, 0.75, 0.32, e * 82); leaf(P, c + e * 0.95, 9.95, 0.6, 0.3, e * 110); leaf(P, c + e * 0.6, 10.1, 0.5, 0.24, e * 45) } shell(P, c, 10.0, 0.42)
    run(W, P, [[c - 1.3, 10.6], [c + 1.3, 10.6]], [[0, -0.16], [0.14, -0.14], [0.22, 0]]); block(R, P, c - 1.34, c + 1.34, 10.6, 10.66, 0, 0.26)
    // the great arch with the enthroned Mother of God
    saint(P, c, 10.78, 12.75, 1.36, { bg: CL, arch: true, n: 3 }); rim(P, arched(c, 1.62, 10.75, 12.9, 8), 0.2, 0.14); rim(P, arched(c, 3.3, 10.72, 14.0, 12), 0.18, 0.16); rim(P, arched(c, 2.96, 10.72, 13.84, 12), 0.1, 0.09)
    for (const e of [-1, 1]) { swarm(P, c + e * 1.17, 11.5, 0.6, 1.9, 0.27); for (let i = 0; i < 4; i++) { const a = 20 + i * 20, r = (a * Math.PI) / 180; leaf(P, c + e * 1.16 * Math.cos(r), 12.35 + 1.16 * Math.sin(r), 0.5, 0.28, e * -(a - 30)) } } shell(P, c, 13.3, 0.5); pair(P, c, 13.75, 0.15, 0.7, 0.3, 40); pair(P, c, 13.55, 0.3, 0.6, 0.28, 75); leaf(P, c, 13.9, 0.5, 0.34, 0)
    // painted cove under the eave, the gilt eave with its lace, the attic behind it with a gilt wave of cornice
    const us = [...new Set([...eave.map((q) => q[0]), ...(fine ? [2.2, 5.4, 6.5, 9.7] : [])])].sort((a, b) => a - b), ez = (u: number) => along(eave, u), foot = (u: number) => Math.min(ez(u) - 0.95, 13.4 + Math.max(0, 1 - ((u - c) / 2.6) ** 2) * 1.1), ed = 0.95
    const ins = (u: number) => Math.max(0, Math.min(L, u))
    for (let i = 0; i < us.length - 1; i++) { const [a, b] = [us[i], us[i + 1]], [x, y] = [ins(a), ins(b)]
      if (y > x) B.quad(on(P, x, 13.38), on(P, y, 13.38), on(P, y, foot(y)), on(P, x, foot(x)))
      const mid = (u: number, w: number) => on(P, w + (u - w) * 0.35, foot(w) + (ez(u) - foot(w)) * 0.55, 0.3)
      if (y > x) CL.quad(on(P, x, foot(x)), on(P, y, foot(y)), mid(b, y), mid(a, x)); else CL.tri(on(P, x, foot(x)), mid(b, y), mid(a, x))
      CL.quad(mid(a, x), mid(b, y), on(P, b, ez(b), ed), on(P, a, ez(a), ed))
      AU.quad(on(P, a, ez(a), ed), on(P, b, ez(b), ed), on(P, b, ez(b) + 0.1, ed), on(P, a, ez(a) + 0.1, ed)); AU.quad(on(P, a, ez(a) + 0.1, ed), on(P, b, ez(b) + 0.1, ed), on(P, y, ez(b) + 0.34, 0), on(P, x, ez(a) + 0.34, 0)) }
    for (const e of [0, 1]) { const u = e ? us[us.length - 1] : us[0], w = ins(u), t = [on(P, w, 13.4), on(P, w + (u - w) * 0.35, 13.4 + (ez(u) - 13.4) * 0.55, 0.3), on(P, u, ez(u), ed), on(P, u, ez(u) + 0.1, ed), on(P, w, ez(u) + 0.34, 0)]; for (let i = 1; i < 4; i++) e ? R.tri(t[0], t[i + 1], t[i]) : R.tri(t[0], t[i], t[i + 1]) }
    lace(P, eave, ed + 0.04, 0.02, 0.27)
    if (fine) { // Christ in the clouds and the heads of angels on the cove
      const k = (u: number, z: number, d: number, r: number, p: Part, n = 7) => plate(p, { ...P, o: on(P, 0, 0, d) }, ngon([u, z], r, n, 0).map((q) => [q[0], q[1]] as P2), -0.05, 0.04)
      k(c, 15.55, 0.42, 0.34, RO); k(c, 15.98, 0.62, 0.22, AU); k(c, 15.98, 0.7, 0.12, PA, 5); for (const s of S2) for (const [x, z, d] of [[1.5, 14.98, 0.36], [2.5, 14.12, 0.38], [4.4, 13.9, 0.38]]) { k(c + s * x, z, d, 0.13, AU); k(c + s * x, z, d + 0.07, 0.08, PA, 5); pair(P, c + s * x, z - 0.12, 0.05, 0.5, 0.24, 110, 0.1, RO, d - 0.02) } }
    { const D = 0.6, G: Plane = { ...P, o: on(P, 0, 0, 0.02) }, gu = [...new Set([...gold.map((q) => q[0]), ...us.filter((u) => u > 0.5 && u < 11.4)])].sort((a, b) => a - b), gz = (u: number) => along(gold, u)
      for (let i = 0; i < gu.length - 1; i++) { const [a, b] = [gu[i], gu[i + 1]]; B.quad(on(G, a, ez(a)), on(G, b, ez(b)), on(G, b, gz(b)), on(G, a, gz(a))); W.quad(on(G, b, 13.6, -D), on(G, a, 13.6, -D), on(G, a, gz(a) + 0.13, -D), on(G, b, gz(b) + 0.13, -D)) }
      run(AU, G, gold, fine ? [[0, -0.44], [0.1, -0.42], [0.12, -0.28], [0.24, -0.22], [0.26, -0.1], [0.36, 0]] : [[0, -0.42], [0.34, 0]]); run(R, G, gold, [[0.36, 0], [0.42, 0], [0.42, 0.07], [-D - 0.05, 0.14], [-D - 0.05, 0]])
      for (const e of [0.5, 11.4]) { const q = [on(G, e, 13.6, -D), on(G, e, 13.6, 0), on(G, e, 15.55, 0), on(G, e, 15.55, -D)] as [V3, V3, V3, V3]; e > 1 ? W.quad(q[1], q[0], q[3], q[2]) : W.quad(...q) }
      const x = W0 + 0.3; for (const s of S2) { box(W, x - 0.4, x + 0.36, s * 5.72 - 0.42, s * 5.72 + 0.28 + (s < 0 ? 0.1 : 0), 14.4, 15.45, 'z-'); pinnacle(x, s * 5.72, 0.55, 15.4, 16.3, 18.1) }
      box(W, x - 0.4, x + 0.3, N - c - 0.62, N - c + 0.62, 17.2, 17.62, 'z-'); if (fine) { const V: Plane = { ...P, o: on(P, 0, 0, 0) }; run(AU, V, [[c - 0.68, 17.66], [c + 0.68, 17.66]], [[0, -0.2], [0.1, -0.16], [0.2, 0]]) } lathe(R, [x, N - c], [[0.8, 17.6], [1.05, 17.62], [1.05, 17.72], [0, 18.15]], 4, false); lathe(AU, [x, N - c], [[0.07, 18.05], [0.05, 18.95]], 4); domeCross(AU, [x, N - c], 18.95, 20.75, 0.14, { fine, span: 0.95 }) }
  }
  /** A pierced gilt edge: a strip with a row of small drops, seen from both sides. */
  function lace(P: Plane, path: P2[], d: number, up: number, h: number) {
    for (const e of [0, 1]) { const [u, z] = path[e ? path.length - 1 : 0], m = fine ? 0.1 : h * 0.6, q = [on(P, u, z - m, d - 0.03), on(P, u, z - m, d + 0.04), on(P, u, z + up, d + 0.04), on(P, u, z + up, d - 0.03)] as [V3, V3, V3, V3]; e ? AU.quad(q[1], q[0], q[3], q[2]) : AU.quad(...q) }
    for (let i = 0; i < path.length - 1; i++) { const [a, b] = [path[i], path[i + 1]], q = (t: number, dz: number, e = d) => on(P, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + dz, e), k = fine ? Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.21)) : 1, m = fine ? 0.1 : h * 0.6
      AU.quad(q(0, -m, d + 0.04), q(1, -m, d + 0.04), q(1, up, d + 0.04), q(0, up, d + 0.04)); AU.quad(q(1, -m, d - 0.03), q(0, -m, d - 0.03), q(0, up, d - 0.03), q(1, up, d - 0.03)); AU.quad(q(0, -m, d - 0.03), q(1, -m, d - 0.03), q(1, -m, d + 0.04), q(0, -m, d + 0.04)); AU.quad(q(0, up, d + 0.04), q(1, up, d + 0.04), q(1, up, d - 0.03), q(0, up, d - 0.03))
      if (fine) for (let j = 0; j < k; j++) { const s = [(j + 0.08) / k, (j + 0.5) / k, (j + 0.92) / k], A = q(s[0], -m, d), B_ = q(s[1], -h, d), C = q(s[2], -m, d); AU.tri(A, B_, C); AU.tri(C, B_, A) } }
  }
  function bar(a: V3, b: V3, r: number) { const v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], s: V3[] = [[0, r, 0], [r, 0, -r * 0.4], [0, -r, 0], [-r, 0, r * 0.4]]; void v; for (let i = 0; i < 4; i++) { const p = s[i], q = s[(i + 1) % 4], f = (o: V3, e: V3): V3 => [o[0] + e[0], o[1] + e[1], o[2] + e[2]], m: V3 = [p[0] + q[0], p[1] + q[1], p[2] + q[2]], l = Math.hypot(...m), n: V3 = [m[0] / l, m[1] / l, m[2] / l]; soft(IR, [f(a, p), f(a, q), f(b, q), f(b, p)], [n, n, n, n]) } }

  // ---- the plain south wall with its tall blind arches, and the wave of gable over it
  const wave: P2[] = [[W0 + 0.6, 14.35], [-4.0, 14.55], [-3.3, 14.35], [-2.6, 14.4], [-1.7, 14.75], [-0.9, 14.75], [-0.2, 14.3], [0.6, 13.75], [1.5, 13.1], [2.6, 12.75], [3.7, 12.6], [E - 0.45, 12.35], [E, 12.3]]
  const north = (x: number) => Math.min(along(wave, x), along([[-5.3, 14.35], [-4.7, 14.35], [-3.4, 12.5], [6, 12.5]], x))
  { const P = plane([W0, S], [E, S]), L = E - W0, up = (u: number) => along(wave, u + W0), arcs: [number, number, number, number][] = [[1.75, 1.75, 3.6, 11.2], [4.75, 2.15, 3.6, 11.95], [8.35, 1.75, 3.6, 10.9]]
    block(GR, P, 0, L, -LIFT, 0.2, 0, 0.1); wall(W, P, 0, L, 0.2, 3.62, [], fine)
    wall(W, P, 0, L, 3.6, up, arcs.map(([u, w, z0, z1]) => ({ u, w, sill: z0, top: z1, fill: fine ? W : undefined, depth: 0.32 })), true, fine ? 6 : 3)
    if (!fine) for (const [u, w, z0, z1] of arcs) W.quad(on(P, u - w / 2, z0, -0.32), on(P, u + w / 2, z0, -0.32), on(P, u + w / 2, z1, -0.32), on(P, u - w / 2, z1, -0.32))
    const D: Plane = { ...P, o: on(P, 0, 0, -0.32) }
    for (const [i, [u]] of arcs.entries()) { // narrow windows and blind slits inside them
      const v = i === 1 ? 10.9 : 10.1; for (const [z0, z1, w, g] of [[v - 1.6, v, 0.66, 1], [v - 3.7, v - 2.1, 0.62, 0], [v - 5.6, v - 4.2, 0.55, 0]] as const) { if (!fine) { if (g) DK.quad(on(D, u - w / 2, z0, 0.07), on(D, u + w / 2, z0, 0.07), on(D, u + w / 2, z1, 0.07), on(D, u - w / 2, z1, 0.07)); continue }
        rim(D, arched(u, w + 0.14, z0, z1 + 0.07, 6), 0.14, 0.09); if (g) { plate(GL, D, arched(u, w, z0, z1, 6), 0, 0.065); block(SB, D, u - 0.03, u + 0.03, z0, z1 - 0.02, 0.065, 0.13, false); for (const t of [0.33, 0.66]) block(SB, D, u - w / 2, u + w / 2, z0 + (z1 - z0) * t - 0.03, z0 + (z1 - z0) * t + 0.03, 0.065, 0.13) } else block(R, D, u - 0.42, u + 0.42, z0 - 0.09, z0, 0, 0.16) } }
    cap(P, wave.map(([x, z]) => [x - W0, z] as P2), 0.5)
    pinnacle(-1.3, S + 0.3, 0.6, 14.4, 15.45, 16.7)
    { const Q = plane([E, N], [W0, N]); plate(W, Q, [[0, 9], [L, 9], ...[W0, -4.7, -3.4, 4, 5.05, E].map((x): P2 => [E - x, north(x)])], 0, 0); wall(W, Q, 0, L, 0, 9, [], false) }
    // roof from the parapets up to the drum
    const m0 = fine ? 32 : 16, X0 = W0 + 0.5, X1 = E - 0.35, an = [...Array.from({ length: m0 }, (_, i) => ((i + 0.5) * TAU) / m0), ...[[X1, N - 0.02], [X0, N - 0.02], [-3.4, N - 0.02], [-4.7, N - 0.02], [X0, S + 0.02], [X1, S + 0.02]].map(([x, y]) => (Math.atan2(y, x) + TAU) % TAU)].sort((a, b) => a - b), n = an.length, ang = (i: number) => an[i % n], o = (i: number): V3 => { const a = ang(i), c = Math.cos(a), s = Math.sin(a), t = Math.min(c > 0 ? X1 / c : X0 / c, s > 0 ? (N - 0.02) / s : (S + 0.02) / s), x = c * t; return [x, s * t, (s * t > N - 0.1 ? north(x) : along(wave, x)) - (x > 4.6 ? 0.1 : 0)] }, r = (i: number): V3 => { const a = ang(i); return [2.6 * Math.cos(a), 2.6 * Math.sin(a), 14.75] }, m = (i: number): V3 => { const a = o(i), b = r(i); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2] * 0.38 + b[2] * 0.62] }
    for (let i = 0; i < n; i++) if (fine) { R.quad(o(i), o(i + 1), m(i + 1), m(i)); R.quad(m(i), m(i + 1), r(i + 1), r(i)) } else R.quad(o(i), o(i + 1), r(i + 1), r(i))
  }

  // ---- drum, gilt pear dome, lantern and bulb, all with eight sides
  { const n = 8, r = 2.82, c = ngon([0, 0], r, n, 0), sd = 2 * r * Math.sin(Math.PI / n), at: P2 = [0, 0]
    for (let i = 0; i < n; i++) { const P = plane3(c[i], c[(i + 1) % n]), u = sd / 2; wall(B, P, 0, sd, 13.2, 18.0, [win(u, 0.84, 15.0, 17.3, { depth: 0.3 })], fine)
      rim(P, arched(u, 1.06, 14.95, 17.42, 7), 0.2, 0.12); if (fine) block(R, P, u - 0.6, u + 0.6, 14.85, 14.95, 0, 0.2)
      if (fine) for (const k of [-0.5, 0, 0.5]) { plate(DK, P, ngon([u + k, 17.86], 0.13, 6, 0).map((q) => [q[0], q[1]] as P2), 0, 0.065); }
      for (const e of [-1, 1]) { leaf(P, u + e * 0.98, 17.35, 0.36, 0.22, e * -100); leaf(P, u + e * 0.95, 17.5, 0.62, 0.24, 180); leaf(P, u + e * 0.66, 17.5, 0.34, 0.2, e * 75); leaf(P, u + e * 0.74, 17.36, 0.4, 0.2, e * -165); boss(P, u + e * 0.92, 17.42, 0.14) }
      swarm(P, u, 17.58, 1.1, 0.34, 0.24)
      if (fine) { block(W, P, 0, 0.2, 13.9, 17.3, 0, 0.07, false); block(W, P, sd - 0.2, sd, 13.9, 17.3, 0, 0.07, false) } }
    lathe(W, at, fine ? [[r, 17.98], [2.95, 18.08], [2.96, 18.2], [3.12, 18.3], [3.3, 18.55]] : [[r, 17.98], [3.3, 18.55]], n)
    lathe(R, at, [[3.3, 18.54], [3.42, 18.56], [3.4, 18.62]], n)
    const D: P2[] = [[3.4, 18.6], [2.95, 18.86], [2.6, 19.2], [2.58, 19.6], [2.76, 20.15], [2.84, 20.6], [2.72, 21.1], [2.3, 21.6], [1.68, 22.1], [1.22, 22.6], [1.03, 23.05]]
    lathe(AU, at, thin(curve(D, 2), fine ? 14 : 7), n); lathe(AU, at, fine ? [[1.03, 23.0], [1.2, 23.1], [1.2, 23.25], [0.95, 23.32]] : [[1.03, 23.0], [0.95, 23.3]], n)
    const l = ngon(at, 0.92, n, 0), s8 = 2 * 0.92 * Math.sin(Math.PI / n)
    for (let i = 0; i < n; i++) { const P = plane3(l[i], l[(i + 1) % n]); if (!fine) { wall(AU, P, 0, s8, 23.3, 24.8, i % 2 ? [] : [], false); saint(P, s8 / 2, 23.45, 24.55, 0.44); continue } wall(AU, P, 0, s8, 23.3, 24.8, [{ u: s8 / 2, w: 0.5, sill: 23.42, top: 24.6, fill: PA, depth: 0.1 }], true, 4); const Q: Plane = { ...P, o: on(P, 0, 0, -0.1) }, u = s8 / 2; figure(Q, u, 23.42, 0.92, 0.17, -0.05); lathe(AU, [l[i][0], l[i][1]], [[0.1, 23.3], [0.07, 23.5], [0.07, 24.4], [0.12, 24.6], [0, 24.7]], 5, true) }
    lathe(AU, at, fine ? [[0.92, 24.7], [1.08, 24.78], [1.1, 24.92], [1.28, 24.98], [1.55, 25.14], [1.5, 25.2], [1.05, 25.42], [0.92, 25.7]] : [[0.92, 24.75], [1.55, 25.14], [0.95, 25.5]], n)
    lathe(AU, at, thin(curve([[0.92, 25.68], [1.02, 25.9], [1.17, 26.2], [1.12, 26.5], [0.86, 26.8], [0.5, 27.05], [0.24, 27.35], [0.12, 27.9], [0.07, 28.9]], 2), fine ? 10 : 5), n)
    domeCross(AU, at, 29.02, 31.6, 0.2, { fine, span: 0.75 })
  }

  // ---- the stair hall on the north: big pilasters, a heavy cornice, a scrolled gable, a flared roof
  { const c = 5.9, L = AE - AW, P = plane([AE, NA], [AW, NA]), Z = 9.5, S2 = [-1, 1] as const, EA = plane([AE, N], [AE, NA]), WA = plane([AW, NA], [AW, N]), LS = NA - N
    // walls: a white base storey and a blue one with white orders
    const doorIn: Hole = { u: 1.75, w: 1.0, sill: 2.3, top: 4.4, head: 'flat', fill: IR, depth: 0.7 }
    block(GR, P, -0.1, L + 0.1, -LIFT, 0.12, 0, 0.16); block(GR, EA, 0, LS + 0.1, -LIFT, 0.12, 0, 0.16); block(GR, WA, -0.1, LS, -LIFT, 0.12, 0, 0.16)
    wall(W, P, 0, 3.4, 0, 3.3, [], fine); wall(W, P, 3.4, L, 0, 3.3, [{ u: c, w: 1.0, sill: 0.1, top: 2.15, fill: IR, depth: 0.45 }, { u: L - 0.95, w: 0.8, sill: 0.1, top: 2.2, head: 'flat', fill: IR, depth: 0.3 }], fine)
    wall(W, P, 0, 3.4, 3.3, 4.6, [], fine); wall(B, P, 3.4, L, 3.3, 4.6, [], fine); wall(B, P, 0, L, 4.6, 8.4, [win(1.5, 0.82, 4.9, 6.85), win(c, 0.74, 4.9, 6.85), win(L - 1.0, 0.7, 4.9, 6.85)], fine)
    wall(W, EA, 0, LS, 0, 3.3, [], fine); wall(B, EA, 0, LS, 3.3, 8.4, [], fine); wall(W, WA, 0, LS, 0, 3.3, [], fine); wall(B, WA, 0, LS, 3.3, 8.4, [], fine)
    rim(P, arched(c, 1.3, 0.1, 2.32, 7), 0.24, 0.14)
    const orders: [Plane, number, number][] = [[P, 0.38, 0.76], [P, 3.6, 1.25], [P, 8.2, 1.25], [P, L - 0.3, 0.6], [EA, 0.6, 0.5], [EA, LS - 0.38, 0.76], [WA, 0.38, 0.76]]
    for (const [Q, u, w] of orders) { const d = Q === P && w > 1 ? 0.42 : 0.2; block(W, Q, u - w / 2 - 0.1, u + w / 2 + 0.1, 3.36, 3.75, 0, d + 0.17); block(W, Q, u - w / 2, u + w / 2, 3.75, 7.7, 0, d, false); if (fine) { block(W, Q, u - w / 2 - 0.05, u + w / 2 + 0.05, 7.35, 7.45, 0, d + 0.06); block(W, Q, u - w / 2 - 0.08, u + w / 2 + 0.08, 7.7, 7.92, 0, d + 0.1); block(W, Q, u - w / 2 - 0.16, u + w / 2 + 0.16, 7.92, 8.06, 0, d + 0.2); if (w > 1) rim({ ...Q, o: on(Q, 0, 0, d) }, rect(u - w / 2 + 0.24, u + w / 2 - 0.24, 4.1, 7.1), 0.08, 0.05, true); block(R, Q, u - w / 2 - 0.2, u + w / 2 + 0.2, 8.06, 8.14, 0, d + 0.24) } else block(W, Q, u - w / 2 - 0.12, u + w / 2 + 0.12, 7.7, 8.06, 0, d + 0.15) }
    for (const [Q, u, g] of [[P, 1.5, 1], [P, c, 1], [P, L - 1.0, 1], [EA, 2.75, 0]] as const) { // arched hoods over the windows, scrolled aprons below
      if (!fine) continue
      const w = g ? 1.0 : 1.2; if (!g) saint(Q, u, 4.95, 6.9, 0.8, { bg: PA, arch: true }); rim(Q, arched(u, w + 0.14, 4.85, 7.02, 7), 0.22, 0.14); const h = Array.from({ length: 7 }, (_, i) => { const t = -1 + i / 3; return [u + t * (w / 2 + 0.28), 7.42 + 0.34 * (1 - t * t)] as P2 }); run(W, Q, h, [[0, -0.36], [0.14, -0.34], [0.2, -0.18], [0.34, 0]]); run(R, Q, h, [[0.34, 0], [0.4, 0], [0.4, 0.06], [0, 0.12]])
      block(W, Q, u - w / 2 - 0.22, u + w / 2 + 0.22, 4.66, 4.84, 0, 0.24); for (const e of S2) boss(Q, u + e * (w / 2 + 0.2), 6.1, 0.14, 0.12); swarm(Q, u, 4.2, 1.1, 0.72, 0.27, 0, 0.12)
    }
    for (const Q of [P, EA, WA]) { const l = Q === P ? L : LS; run(W, Q, [[0, 3.3], [l, 3.3]], fine ? [[0, -0.32], [0.12, -0.28], [0.14, -0.12], [0.26, 0]] : [[0, -0.28], [0.24, 0]]); run(R, Q, [[0, 3.3], [l, 3.3]], [[0.26, 0], [0.3, 0], [0.3, 0.05], [0, 0.12]]) }
    const pr: P2[] = fine ? [[0, 8.3], [0.12, 8.34], [0.14, 8.52], [0.26, 8.62], [0.28, 8.82], [0.46, 8.95], [0.48, 9.1], [0.66, Z]] : [[0, 8.3], [0.16, 8.55], [0.66, Z]], ring = (o: number): P2[] => [[AE + o, N], [AE + o, NA + o], [AW - o, NA + o], [AW - o, N]]
    for (let k = 0; k < pr.length - 1; k++) { const a = ring(pr[k][0]), b = ring(pr[k + 1][0]); for (let i = 0; i < 3; i++) W.quad([...a[i], pr[k][1]], [...a[i + 1], pr[k][1]], [...b[i + 1], pr[k + 1][1]], [...b[i], pr[k + 1][1]]) }
    if (fine) for (const [u, w] of [[0.55, 1.5], [3.6, 1.7], [8.2, 1.7], [L - 0.3, 1.0]]) { const Q: Plane = { ...P, o: on(P, 0, 0, 0.3) }; run(W, Q, [[u - w / 2, 0], [u + w / 2, 0]], pr); block(W, P, u - w / 2, u + w / 2, 8.14, Z, 0, 0.3); block(R, P, u - w / 2 - 0.06, u + w / 2 + 0.06, Z, Z + 0.08, 0.5, 1.04) }
    for (const [x, k] of [[AE, 1], [AW, -1]]) for (let i = 0; i < pr.length - 1; i++) { const t: V3[] = [[x, N, Z], [x + k * pr[i][0], N, pr[i][1]], [x + k * pr[i + 1][0], N, pr[i + 1][1]]]; k > 0 ? W.tri(t[0], t[1], t[2]) : W.tri(t[0], t[2], t[1]) }
    // roof: upper slopes with a step, then a flare out to the eave; the same section closes it behind the gable
    const xc = 0.1, half: P2[] = [[6.45 - xc, Z], [6.45 - xc, Z + 0.07], [5.95, 9.86], [5.5, 10.42], [5.15, 11.2], [4.65, 11.9], [4.05, 12.4], [3.5, 12.66], [3.5, 12.78], [2.0, 13.62], [0, 14.82]], y1 = NA + 0.72, yb = NA - 0.25
    for (const s of S2) for (let i = 0; i < half.length - 1; i++) { const [a, b] = [half[i], half[i + 1]], N0 = i >= 8 ? 2.2 : N, q: [V3, V3, V3, V3] = [[xc + s * a[0], N0, a[1]], [xc + s * a[0], i < 1 ? y1 : yb, a[1]], [xc + s * b[0], i < 1 ? y1 : yb, b[1]], [xc + s * b[0], N0, b[1]]]; s > 0 ? R.quad(...q) : R.quad(q[1], q[0], q[3], q[2])
      if (fine && i > 0) for (let y = N + 0.8 - (i >= 8 ? 2.85 : 0); y < yb; y += 0.95) { const w = 0.05, h = 0.07, f = (p: P2, e: number, u: number): V3 => [xc + s * p[0], y + e, p[1] + u]; for (const e of [-1, 1]) { const v = [f(a, e * w, 0), f(a, 0, h), f(b, 0, h), f(b, e * w, 0)] as [V3, V3, V3, V3], up: V3 = [s * 0.4, e * 0.6, 0.7]; soft(R, v, [up, up, up, up]) } } }
    for (const s of S2) { const x = xc + s * 3.5, q: [V3, V3, V3, V3] = [[x, 2.2, 12], [x, N, 12], [x, N, 12.78], [x, 2.2, 12.78]]; s > 0 ? R.quad(...q) : R.quad(q[1], q[0], q[3], q[2]) }
    R.quad([xc + 6.45, y1, Z + 0.07], [xc - 6.45, y1, Z + 0.07], [xc - 6.45, NA - 0.3, Z + 0.32], [xc + 6.45, NA - 0.3, Z + 0.32]); R.quad([xc + 6.45, y1, Z], [xc - 6.45, y1, Z], [xc - 6.45, y1, Z + 0.07], [xc + 6.45, y1, Z + 0.07])
    for (const s of S2) { const t = half.slice(1, 6).map(([a, z]): V3 => [xc + s * a, N + 0.06, z]), o: V3 = [xc + s * 5.1, N + 0.06, Z]; const l: V3[] = [[xc + s * half[0][0], N + 0.06, Z], ...t]; for (let i = 0; i < l.length - 1; i++) s > 0 ? R.tri(o, l[i], l[i + 1]) : R.tri(o, l[i + 1], l[i]); const [x0, x1] = s > 0 ? [E - 0.1, xc + 6.45] : [xc - 6.45, W0 + 0.1]; R.quad([x0, N, Z + 0.005], [x1, N, Z + 0.005], [x1, N + 0.08, Z + 0.005], [x0, N + 0.08, Z + 0.005]) } // and its ends beside the church
    { const e = half.slice(1), Q = plane([xc + 6.45, yb], [xc - 6.45, yb]); plate(R, Q, [...e.map(([a, z]): P2 => [6.45 + a, z]), ...e.slice(0, -1).reverse().map(([a, z]): P2 => [6.45 - a, z])], 0, 0) } // the roof's end behind the gable
    { const w = xc - 6.45, e = xc + 6.45; // the eave's underside, and the ends of the ledge at the gable's foot
      R.quad([AE + 0.6, N, Z], [AE + 0.6, y1, Z], [e, y1, Z], [e, N, Z]); R.quad([w, N, Z], [w, y1, Z], [AW - 0.6, y1, Z], [AW - 0.6, N, Z]); for (const [a, b] of fine ? [[AE - e, -0.2], [1.3, 2.75], [4.45, 7.35], [9.05, L - 0.8], [L + 0.2, AE - w]] : [[AE - e, AE - w]]) R.quad([AE - b, NA + 0.6, Z], [AE - b, y1, Z], [AE - a, y1, Z], [AE - a, NA + 0.6, Z])
      R.tri([e, NA - 0.3, Z], [e, y1, Z + 0.07], [e, NA - 0.3, Z + 0.32]); R.tri([w, NA - 0.3, Z], [w, NA - 0.3, Z + 0.32], [w, y1, Z + 0.07]) }
    // the gable: a storey with an oval light between quarter volutes, scrolls and a small crown above
    const X = (x: number) => AE - x, F: Plane = { ...P, o: on(P, 0, 0, -0.1) }, back = (poly: P2[], d: number) => plate(W, { o: on(F, 0, 0, -d), u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] }, poly.map(([u, z]) => [-u, z] as P2), -0.02, 0)
    const G0: P2[] = [[X(3.55), Z], [X(-4.05), Z], [X(-4.05), 13.0], [X(3.55), 13.0]], m = (X(3.55) + X(-4.05)) / 2
    wall(B, F, X(3.55), X(-4.05), Z, 13, [{ u: m, w: 2.1, sill: 10.3, top: 11.85, head: 'oval', fill: GL, depth: 0.45, frame: fine ? { w: 0.22, out: 0.14, part: W } : undefined, bars: undefined }], fine, 10)
    if (fine) { const V: Plane = { ...F, o: on(F, 0, 0, -0.45) }; for (const k of [-0.5, 0, 0.5]) block(SB, V, m + k - 0.03, m + k + 0.03, 10.4, 11.75, 0, 0.07, false); for (const z of [10.82, 11.32]) block(SB, V, m - 0.95, m + 0.95, z - 0.03, z + 0.03, 0, 0.07) }
    back(G0, 0.5); for (const e of [0, 1]) { const u = e ? X(-4.05) : X(3.55), q = [on(F, u, Z, -0.5), on(F, u, Z, 0), on(F, u, 13, 0), on(F, u, 13, -0.5)] as [V3, V3, V3, V3]; e ? W.quad(q[1], q[0], q[3], q[2]) : W.quad(...q) }
    for (const s of S2) { const u = m + s * 3.0; block(W, F, u - 0.72, u + 0.72, Z + 0.1, 12.1, 0, 0.24, false); block(W, F, u - 0.78, u + 0.78, Z, Z + 0.35, 0, 0.32); rim({ ...F, o: on(F, 0, 0, 0.24) }, rect(u - 0.45, u + 0.45, 10.1, 11.9), 0.08, 0.05, true)
      const h: P2[] = [[0, Z + 0.09], [2.35, Z + 0.09], [2.2, 9.95], [1.8, 10.5], [1.45, 11.3], [0.95, 12.0], [0.45, 12.45], [0, 12.6]], q = h.map(([a, z]) => [m + s * (3.8 + a), z] as P2); plate(B, F, q, -0.45, -0.05, W); back(q, 0.45); rim({ ...F, o: on(F, 0, 0, -0.05) }, q.slice(1), 0.22, 0.13); boss(F, m + s * 4.2, 11.95, 0.32, 0.14, W, -0.05); boss(F, m + s * 5.65, 9.85, 0.24, 0.14, W, -0.05); const e = q.slice(2); cap(F, s > 0 ? [...e].reverse() : e, 0.5) }
    { const l0 = X(3.75), l1 = X(-4.25), C: P2[] = [[l0, 13], [l1, 13]]; run(W, F, C, fine ? [[0, -0.85], [0.26, -0.8], [0.3, -0.55], [0.36, -0.5], [0.38, -0.25], [0.55, 0]] : [[0, -0.7], [0.5, 0]]); run(R, F, C, [[0.55, 0], [0.62, 0], [0.62, 0.07], [-0.55, 0.14], [-0.55, 0]]) }
    { const h = mirror([[2.2, 13.05], [2.15, 13.4], [1.75, 13.55], [1.45, 13.95], [1.35, 14.5], [1.1, 14.85]], m); plate(B, F, h, -0.45, 0, W); back(h, 0.45); rim(F, h, 0.2, 0.13); const o = Array.from({ length: 12 }, (_, i) => [m + 0.5 * Math.cos((i * TAU) / 12), 13.95 + 0.62 * Math.sin((i * TAU) / 12)] as P2); rim(F, o, 0.16, 0.12, true); for (const s of S2) { boss(F, m + s * 1.85, 13.3, 0.24); boss(F, m + s * 1.0, 14.5, 0.24) }
      cap(F, h, 0.5); run(W, F, [[m - 1.4, 15.0], [m + 1.4, 15.0]], [[0, -0.2], [0.14, -0.16], [0.24, 0], [-0.45, 0.04]])
      const t = mirror([[0.95, 14.95], [0.95, 15.3], [0.7, 15.5], [0.45, 15.85]], m); plate(W, F, t, -0.45, 0); back(t, 0.45); cartouche(F, m, 15.35, 1.2, 0.5); cap(F, t.slice(1, -1), 0.5); const p = on(F, m, 0, -0.22); lathe(R, [p[0], p[1]], [[0.6, 15.84], [0.85, 15.86], [0.85, 15.94], [0, 16.35]], 4, false); sun([p[0], p[1]], 16.4, 17.7, 0) }
    for (const s of S2) { const p = on(F, m + s * 3.0, 0, -0.2); pinnacle(p[0], p[1], 0.85, 13, 14.05, 15.9) }
    // chimney
    box(W, 4.55, 5.0, 6.7, 7.15, 10.2, 11.35, 'z-z+'); lathe(R, [4.775, 6.925], [[0.31, 11.34], [0.44, 11.35], [0.44, 11.42], [0, 11.55]], 4, false)
    // the outside stair: landing under a small roof on posts, a straight flight to the yard
    { const u0 = 1.0, u1 = 2.5, d0 = 1.1, k = fine ? 13 : 4, rise = 2.3 / k, run_ = 3.9 / k
      for (let i = 0; i <= k; i++) { const z = 2.3 - i * rise, a = i ? d0 + (i - 1) * run_ : 0, b = d0 + i * run_; if (z < 0.01) break; GR.quad(on(P, u0, z, b), on(P, u1, z, b), on(P, u1, z, a), on(P, u0, z, a)); GR.quad(on(P, u0, z - rise < 0.01 ? -LIFT : z - rise, b), on(P, u1, z - rise < 0.01 ? -LIFT : z - rise, b), on(P, u1, z, b), on(P, u0, z, b)) }
      const e = d0 + 3.9, zs = (d: number) => 2.55 - Math.max(0, d - d0) * (2.3 / 3.9)
      for (const x of [u0 - 0.3, u1]) { const y = x + 0.3; for (const [a, b] of [[0, d0], [d0, e]]) { GR.quad(on(P, x, -LIFT, a), on(P, x, -LIFT, b), on(P, x, zs(b), b), on(P, x, zs(a), a)); GR.quad(on(P, y, -LIFT, b), on(P, y, -LIFT, a), on(P, y, zs(a), a), on(P, y, zs(b), b)); GR.quad(on(P, x, zs(b), b), on(P, y, zs(b), b), on(P, y, zs(a), a), on(P, x, zs(a), a)) } GR.quad(on(P, x, -LIFT, e), on(P, y, -LIFT, e), on(P, y, zs(e), e), on(P, x, zs(e), e))
        if (fine) { const h = x + 0.15, r = (d: number, t = 0.85): V3 => on(P, h, zs(d) + t, d); bar(r(d0), r(e - 0.05), 0.035); bar(r(0.1), r(d0), 0.035); for (let i = 0; i <= 7; i++) { const d = d0 + ((e - d0 - 0.1) * i) / 7; block(IR, P, h - 0.025, h + 0.025, zs(d) - 0.05, zs(d) + 0.85, d - 0.025, d + 0.025, false) } } }
      const z = 4.6; R.quad(on(P, u0 - 0.55, z, 1.55), on(P, u1 + 0.55, z, 1.55), on(P, u1 + 0.55, z + 0.35, 0), on(P, u0 - 0.55, z + 0.35, 0)); R.quad(on(P, u0 - 0.55, z - 0.1, 0), on(P, u1 + 0.55, z - 0.1, 0), on(P, u1 + 0.55, z - 0.1, 1.55), on(P, u0 - 0.55, z - 0.1, 1.55)); R.quad(on(P, u0 - 0.55, z - 0.1, 1.55), on(P, u1 + 0.55, z - 0.1, 1.55), on(P, u1 + 0.55, z, 1.55), on(P, u0 - 0.55, z, 1.55)); for (const x of [u0 - 0.55, u1 + 0.55]) { const q = [on(P, x, z - 0.1, 0), on(P, x, z - 0.1, 1.55), on(P, x, z, 1.55), on(P, x, z + 0.35, 0)] as [V3, V3, V3, V3]; x < u0 ? R.quad(...q) : R.quad(q[1], q[0], q[3], q[2]) }
      for (const x of [u0 - 0.15, u1 + 0.15]) { block(W, P, x - 0.09, x + 0.09, 2.3, z - 0.1, d0 - 0.3, d0 - 0.1, false); W.quad(on(P, x + 0.09, 2.3, d0 - 0.3), on(P, x - 0.09, 2.3, d0 - 0.3), on(P, x - 0.09, z - 0.1, d0 - 0.3), on(P, x + 0.09, z - 0.1, d0 - 0.3)) }
      if (fine) { block(W, P, doorIn.u - 0.62, doorIn.u + 0.62, 2.3, 4.47, 0, 0.1); block(IR, P, doorIn.u - 0.5, doorIn.u + 0.5, 2.36, 4.42, 0.1, 0.16) } else DK.quad(on(P, doorIn.u - 0.5, 2.36, 0.08), on(P, doorIn.u + 0.5, 2.36, 0.08), on(P, doorIn.u + 0.5, 4.4, 0.08), on(P, doorIn.u - 0.5, 4.4, 0.08)) }
  }
  if (fine) for (const [x, y, z0, z1] of [[E + 0.12, S - 0.12, 0.05, 11.9], [E + 0.12, N + 0.12, 3.2, 11.9], [W0 - 0.12, -N - 0.12, 0.05, 13.2], [W0 - 0.12, N + 0.1, 9.6, 13.2]]) lathe(R, [x, y], [[0.08, z0], [0.08, z1 - 0.5], [0.18, z1 - 0.2], [0.18, z1]], 5, true)

  raise([...new Set([W, B, R, AU, PA, DK, GR, GL, IR, SB, CL, RO])], LIFT)
  const list: { part: Part; material: MaterialSpec }[] = [{ part: W, material: WHITE }, { part: B, material: SKY }, { part: R, material: ROOF }, { part: AU, material: LEAF }, { part: PA, material: LAND }, { part: DK, material: IRON }]
  if (fine) list.push({ part: GR, material: GRANITE }, { part: GL, material: GLASS }, { part: IR, material: { ...IRON, name: 'gate-dark', color: 0x2b303c } }, { part: SB, material: SASH }, { part: CL, material: CLOUD }, { part: RO, material: ROBE })
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-lavra-trinity-gate-church', 'Trinity Gate Church', church(fine), fine)
