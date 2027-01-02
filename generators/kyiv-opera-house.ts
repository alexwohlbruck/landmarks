/**
 * National Opera of Ukraine, Kyiv (Viktor Schröter, 1898-1901; rebuilt 1985-87 under Borys Zhezherin): neo-Renaissance theatre
 * with a round loggia front, arched portal, corner and side pavilions, a barrel-roofed hall and a stage tower with four turrets.
 * Coarse and detail model from one set of measures.
 *
 * SOURCES. Outline: OpenStreetMap way/27830097 (ODbL; no building parts mapped). History:
 * https://en.wikipedia.org/wiki/National_Opera_of_Ukraine , https://en.wikipedia.org/wiki/Victor_Schr%C3%B6ter ,
 * https://uk.wikipedia.org/wiki/Жежерін_Борис_Петрович (rebuilding). No published overall height was found: all heights rest on photos.
 * Photos (Wikimedia Commons, all CC BY-SA 4.0). Cameras solved together, about 2-6 pixels off at 1300 px width:
 *  - "Національна Опера", KyivMax, 2021 (front); "Національна опера", Mashket, 2023 (from above, front)
 *  - "Театр імені Тараса Шевченка, Київ P1460218 вул. Володимирська, 50", Posterrr, 2017 (front left)
 *  - "Театр опери балету ім. Т. Г. Шевченка. Київ", Мандрівниця, 2019 (front right)
 *  - "Національний академічний театр опери та балету України", Olga Loboda 0806, 2019 (right side)
 *  - "Театр опери балету ім. Т. Г. Шевченка 1", Бондар Володимир, 2016 (left rear)
 * Looked at for details and light: "Національна опера 2021", Сергій Венцеславський, 2021; "Національна опера вночі, Київ",
 * Ryzhkov Sergey, 2015 (floodlight); "Київ дах опери-1", Ольжич Мушинський, 2018 (roof), all CC BY-SA 4.0.
 *
 * MEASURED in those photos, metres over the forecourt: main cornice 13.65, rear cornice 14.7, hall cornice 18.4, crown of the front arch
 * 24.7, griffins about 27, tower cornice 30.5, turret tips 37.4, plan of the tower, and the bays, belts and windows of the front and sides;
 * good to about 0.3 m, the rear to about 0.5 m. ESTIMATED: depth of mouldings and reveals, roof slopes between the parts,
 * windows of the right side where trees hide them (taken from the left). INVENTED: the room behind the loggias is a plain ochre wall
 * with windows. SIMPLIFIED: reliefs, griffins, urns and the bust are plain bosses; the letters over the portal are gold blocks.
 * LEFT OUT: posters and banners, street lamps, the Lysenko monument, wires, inner yards.
 *
 * STATE. A drone strike on 2 December 2026 broke windows and frames and scarred walls; no loss of roof or structure was reported
 * (https://en.interfax.com.ua/news/general/1246208.html). The model shows the lasting state, without damage or boarding.
 *
 * GROUND. The street climbs from the left front corner to the rear right, and the map's terrain (Mapterhorn) rises 10.6 m over the plan.
 * z = 0 below is the forecourt; LIFT puts it 3.6 m over the lowest drawn ground (left front), so that the doors on the right
 * are not buried. The granite base runs straight down to y = 0 and shows most at the left front corner, up to about 3 m more than in reality.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { block as crisp, box, lathe, on, plane, plate, raise, save, wall as openings, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'
import { arc, band as edged, circle, flow, lump, offset, prism, railing, skin, soft, sweep, turned, wreath, type P2 } from './kyiv-st-andrews-church'

const LIFT = 3.6 // the forecourt over y = 0 (see the header)

const WALL = finish('brick-cream', 0xecdebd, 0.9), TRIM = finish('stucco-white', 0xdad9d6, 0.85), GREEN = finish('roof-copper-green', 0x66756a, 0.7), BROWN = finish('roof-brown', 0x5a473f, 0.65)
const GRANITE = finish('granite-red', 0x7a5548, 0.7), IRON = finish('iron-dark', 0x33302f, 0.6), WOOD = finish('door-oak', 0xa86f30, 0.6), GOLD = finish('gold-leaf', 0xe0ab45, 0.27, 1), INNER = finish('loggia-ochre', 0x745d4b, 0.9)

type M = { W: Part; T: Part; G: Part; R: Part; B: Part; I: Part; GL: Part; D: Part; A: Part; L: Part }
type O = Omit<Hole, 'u'>

// ---------------------------------------------------------------------------- heights over the forecourt

const EAVE = 13.65, PARA = 14.65, REAR = 14.7, HALL = 18.4, TOWER = 30.5
const BASE: P2[] = [[0.14, -LIFT], [0.14, 0.62], [0, 0.78]]
const S1: P2[] = [[0, 3.5], [0.1, 3.56], [0.1, 4.0], [0.3, 4.16], [0.3, 4.32], [0, 4.6]] // the frieze over the ground floor
const S2: P2[] = [[0, 5.5], [0.14, 5.56], [0.14, 5.82], [0, 5.92]] // sills
const S3: P2[] = [[0, 8.84], [0.09, 8.9], [0.24, 9.32], [0.24, 9.46], [0, 9.52]] // springing line of the arches
const S4: P2[] = [[0, 11.68], [0.12, 11.74], [0.12, 11.94], [0, 12.0]]
const CORNICE: P2[] = [[0, 12.86], [0.16, 12.92], [0.26, 13.16], [0.7, 13.3], [0.7, 13.48], [0.86, EAVE]]
const at = (p: P2[], dz: number): P2[] => p.map(([o, z]) => [o, z + dz] as P2)
const low = (p: P2[]): P2[] => [p[0], [Math.max(...p.map((e) => e[0])), p[p.length - 2][1]], p[p.length - 1]]

// ---------------------------------------------------------------------------- plan (x to the right seen from the front, y to the rear)

const RC = 22.9, CY = -9.3
const cir = (r: number, deg: number, cy = CY): P2 => [r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)]
const ANG = [10.2, 19.3, 29.3, 39.6] // the three bays of the curve on either side of the portal
const P = (a: P2, b: P2) => plane([...a, 0] as V3, [...b, 0] as V3), len = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const PX = 21.35, TX = 30, WX = 27.1, T1: P2 = [0.3, 8.4], T2: P2 = [30.3, 38.3], AX = 27, AY = 61.6 // pavilion, transepts, wing, annex

/** A path mirrored to the left side, still with the building on its left. */
const mir = (p: P2[]): P2[] => p.map(([x, y]) => [-x, y] as P2).reverse()
const sideOf = (s: number, p: P2[]) => (s > 0 ? p : mir(p))
/** The wall from a to b on side s, u running from the left seen from outside; `u(t)` turns metres from a into it. */
function face(s: number, a: P2, b: P2) { const [c, d] = sideOf(s, [a, b]), L = len(a, b); return { P: P(c, d), L, u: (t: number) => (s > 0 ? t : L - t) } }

// ---------------------------------------------------------------------------- pieces

const vec = (Q: Plane, u: number, z: number, d: number): V3 => [Q.u[0] * u + Q.n[0] * d, Q.u[1] * u + Q.n[1] * d, z]
/** A block on a wall; small ones share their corners' normals, which rounds their edges and saves bytes. */
function block(p: Part, Q: Plane, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, ends = true) {
  if (Math.min(u1 - u0, z1 - z0) > 0.75) { crisp(p, Q, u0, u1, z0, z1, d0, d1, ends); return }
  const c = [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], F = c.map(([u, z]) => on(Q, u, z, d1)), K = c.map(([u, z]) => on(Q, u, z, d0)), k = ends ? 1 : 0, tiny = Math.max(u1 - u0, z1 - z0) < 0.9, t = tiny ? 2.6 : 0.25
  const nf = c.map((_, i) => vec(Q, i === 1 || i === 2 ? 1 : -1, k * (i > 1 ? 1 : -1), t)), nk = c.map((_, i) => vec(Q, i === 1 || i === 2 ? 1 : -1, k * (i > 1 ? 1 : -1), 0))
  if (tiny) soft(p, F, nf); else p.quad(F[0], F[1], F[2], F[3])
  for (let i = 0; i < 4; i++) { if (!ends && i % 2 === 0) continue; const j = (i + 1) % 4; soft(p, [K[i], K[j], F[j], F[i]], [nk[i], nk[j], nf[j], nf[i]]) }
}
/** A raised ring between two outlines, its edges rounded. */
function band(p: Part, Q: Plane, inn: P2[], out: P2[], d0: number, d1: number, shut = true, din = d0, inner = true) {
  if (!shut) { edged(p, Q, inn, out, d0, d1, shut, din); return }
  const n = inn.length, mu = inn.reduce((t, e) => t + e[0], 0) / n, mz = inn.reduce((t, e) => t + e[1], 0) / n, N = (e: P2, k: number, d: number) => { const l = Math.hypot(e[0] - mu, e[1] - mz) || 1; return vec(Q, ((e[0] - mu) / l) * k, ((e[1] - mz) / l) * k, d) }
  const rows = [inn.map((e) => ({ p: on(Q, ...e, din), n: N(e, -1, 0.1) })), inn.map((e) => ({ p: on(Q, ...e, d1), n: N(e, -0.35, 1) })), out.map((e) => ({ p: on(Q, ...e, d1), n: N(e, 0.35, 1) })), out.map((e) => ({ p: on(Q, ...e, d0), n: N(e, 1, 0.1) }))]
  for (let k = inner ? 0 : 1; k < 3; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, c = [rows[k][i], rows[k + 1][i], rows[k + 1][j], rows[k][j]]; soft(p, c.map((e) => e.p), c.map((e) => e.n)) }
}
/** A wall with real openings, like the shared helper, but with arches shaded as curves and glass in one sheet. */
function wall(p: Part, Q: Plane, u0: number, u1: number, z0: number, z1: number, holes: Hole[], fine: boolean, seg = 4) {
  if (!fine) { openings(p, Q, u0, u1, z0, z1, holes, false); return }
  let at = u0; const flat = (a: number, b: number, c: number, d: number) => { if (b > a + 1e-4 && d > c + 1e-4) p.quad(on(Q, a, c), on(Q, b, c), on(Q, b, d), on(Q, a, d)) }
  for (const h of [...holes].sort((a, b) => a.u - b.u)) {
    const r = h.w / 2, l = h.u - r, e = h.u + r, D = h.depth ?? 0.3, oval = h.head === 'oval', sq = h.head === 'flat', c = (h.sill + h.top) / 2
    const top: P2[] = sq ? [[l, h.top], [e, h.top]] : Array.from({ length: seg + 1 }, (_, i) => { const a = Math.PI * (1 - i / seg); return [h.u + r * Math.cos(a), oval ? c + (h.top - c) * Math.sin(a) : h.top - r + r * Math.sin(a)] as P2 }), foot = oval ? top.map(([x, z]) => [x, 2 * c - z] as P2) : [[l, h.sill], [e, h.sill]] as P2[]
    flat(at, l, z0, z1); at = e
    for (let i = 0; i + 1 < top.length; i++) p.quad(on(Q, ...top[i]), on(Q, ...top[i + 1]), on(Q, top[i + 1][0], z1), on(Q, top[i][0], z1))
    if (oval) { for (let i = 0; i + 1 < foot.length; i++) p.quad(on(Q, foot[i][0], z0), on(Q, foot[i + 1][0], z0), on(Q, ...foot[i + 1]), on(Q, ...foot[i])) } else flat(l, e, z0, h.sill)
    // the reveal: head, jambs, sill
    const fo = h.frame?.out ?? 0, row = (q: P2[], d: number) => q.map((v) => on(Q, ...v, d))
    if (sq) p.quad(on(Q, l, h.top, -D), on(Q, e, h.top, -D), on(Q, e, h.top, fo), on(Q, l, h.top, fo)); else skin(p, row(top, -D), row(top, fo))
    if (oval) skin(p, row(foot, fo), row(foot, -D))
    else { const j = top[0][1]; p.quad(on(Q, l, h.sill, fo), on(Q, l, h.sill, -D), on(Q, l, j, -D), on(Q, l, j, fo)); p.quad(on(Q, e, h.sill, -D), on(Q, e, h.sill, fo), on(Q, e, j, fo), on(Q, e, j, -D)); if (h.sill > z0 + 1e-4) p.quad(on(Q, l, h.sill, fo), on(Q, e, h.sill, fo), on(Q, e, h.sill, -D), on(Q, l, h.sill, -D)) }
    if (h.fill) h.fill.cap([...foot, ...(oval ? top.slice(1, -1) : top).slice().reverse()].map((v) => on(Q, ...v, -D)), true)
    if (h.frame) { const F = h.frame, k = (v: P2): P2 => sq ? [v[0] + (v[0] < h.u ? -F.w : F.w), v[1] + F.w] : [h.u + (v[0] - h.u) * (1 + F.w / r), oval ? c + (v[1] - c) * (1 + F.w / (h.top - c)) : h.top - r + (v[1] - h.top + r) * (1 + F.w / r)]
      const inn: P2[] = oval ? [...foot, ...top.slice(1, -1).reverse()] : [[l, h.sill], [e, h.sill], ...top.slice().reverse()], out: P2[] = oval ? inn.map(k) : [[l - F.w, h.sill - F.w * 0.6], [e + F.w, h.sill - F.w * 0.6], ...top.slice().reverse().map(k)]
      band(F.part, Q, inn, out, 0, F.out, true, 0, false) }
    if (h.bars && h.fill) { const g = h.bars.part, b = 0.05, sp = sq ? h.top : h.top - r
      const bar = (a: [number, number, number, number], b2: [number, number, number, number], x: P2) => { const M = (q: number[]) => [on(Q, q[0], q[1], -D), on(Q, q[2], q[3], -D)], [m0, m1] = [on(Q, (a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2, -D + 0.09), on(Q, (a[2] + b2[2]) / 2, (a[3] + b2[3]) / 2, -D + 0.09)], A = M(a), B = M(b2), n0 = vec(Q, -x[0], -x[1], 0.6), n1 = vec(Q, 0, 0, 1), n2 = vec(Q, x[0], x[1], 0.6); soft(g, [A[0], A[1], m1, m0], [n0, n0, n1, n1]); soft(g, [m0, m1, B[1], B[0]], [n1, n1, n2, n2]) }
      for (let i = 1; i <= h.bars.v; i++) { const u = l + (h.w * i) / (h.bars.v + 1), t = sq ? h.top : h.top - r + Math.sqrt(Math.max(0, r * r - (u - h.u) ** 2)) * 0.96; bar([u + b, h.sill, u + b, t], [u - b, h.sill, u - b, t], [-1, 0]) }
      for (let i = 1; i <= h.bars.h; i++) { const z = h.sill + ((sp - h.sill) * i) / (h.bars.h + (sq ? 1 : 0)); bar([l, z - b, e, z - b], [l, z + b, e, z + b], [0, 1]) } }
  }
  flat(at, u1, z0, z1)
}

/** A raised arch, half circle over straight feet: a moulding with a rounded face, both edges on the wall. */
function hood(p: Part, Q: Plane, u: number, half: number, z: number, w: number, out: number, n: number, foot = z) {
  const c = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [Math.cos(a), Math.sin(a)] as P2 })
  const row = (r: number, d: number): V3[] => c.map(([x, y]) => on(Q, u + r * x, z + r * y, d)), rows = n > 12 ? [row(half, 0), row(half + 0.04, out), row(half + w * 0.72, out), row(half + w, 0)] : [row(half, 0), row(half + w * 0.4, out), row(half + w, 0)]
  for (let k = 0; k < rows.length - 1; k++) skin(p, rows[k], rows[k + 1])
  if (foot < z - 0.05) for (const s of [-1, 1]) block(p, Q, u + s * (half + w / 2) - w / 2, u + s * (half + w / 2) + w / 2, foot, z, 0, out * 0.94)
}
const key = (p: Part, Q: Plane, u: number, z: number, h: number, out: number) => block(p, Q, u - 0.18, u + 0.18, z, z + h, 0, out)
/** A round relief: ring and boss. */
function medallion(p: Part, Q: Plane, u: number, z: number, r: number, out: number) {
  wreath(p, Q, u, z, r * 0.7, r, out, 6); lump(p, Q, u, z, r * 1.1, r * 1.1, 0, out * 1.4, 5)
}
/** A moulding along part of a wall. */
function strip(p: Part, Q: Plane, u0: number, u1: number, prof: P2[]) {
  const at = (u: number) => prof.map(([o, z]) => on(Q, u, z, o)), a = at(u0), b = at(u1)
  for (let k = 0; k < prof.length - 1; k++) p.quad(a[k], b[k], b[k + 1], a[k + 1])
  p.cap(a, true); p.cap(b, false)
}
const O2 = (m: M, w: number, sill: number, top: number, o: Partial<O> = {}): O => ({ w, sill, top, fill: m.GL, depth: 0.3, ...o })
/** A pair of wooden doors with glass, set back in its opening. */
function doors(m: M, Q: Plane, u: number, w: number, z: number, top: number, d: number, fine: boolean, head: 'flat' | 'round' = 'flat') {
  if (!fine) return
  const n = w > 2 ? 4 : 2, sp = head === 'round' ? top - w / 2 : top - 0.45
  for (let i = 0; i < n; i++) { const c = u - w / 2 + ((i + 0.5) * w) / n, h = w / n / 2 - 0.05; band(m.D, Q, [[c - h + 0.12, z + 0.55], [c + h - 0.12, z + 0.55], [c + h - 0.12, sp - 0.2], [c - h + 0.12, sp - 0.2]], [[c - h, z + 0.07], [c + h, z + 0.07], [c + h, sp - 0.05], [c - h, sp - 0.05]], -d, -d + 0.1) }
  block(m.D, Q, u - w / 2, u + w / 2, sp - 0.05, sp + 0.08, -d, -d + 0.13)
}
/** A lean-to canopy of sheet iron on two scrolled brackets. */
function canopy(m: M, Q: Plane, u0: number, u1: number, z: number, out: number, fine: boolean) {
  const t = 0.12, a = on(Q, u0, z, 0), b = on(Q, u1, z, 0), c = on(Q, u1, z - out * 0.3, out), d = on(Q, u0, z - out * 0.3, out), dn = (v: V3): V3 => [v[0], v[1], v[2] - t]
  m.B.quad(d, c, b, a); m.B.quad(dn(a), dn(b), dn(c), dn(d)); m.B.quad(dn(d), dn(c), c, d); m.B.quad(dn(a), dn(d), d, a); m.B.quad(dn(c), dn(b), b, c)
  if (!fine) return
  for (const u of [u0 + 0.2, u1 - 0.2]) {
    const e = on(Q, u - 0.04, 0, 0), S = plane([e[0], e[1], 0], [e[0] + Q.n[0], e[1] + Q.n[1], 0]) // a plate standing out from the wall
    const q: P2[] = [[0, z - 1.9], [0.22, z - 1.9], [0.24, z - 1.1], [out * 0.45, z - 0.55 - out * 0.1], [out * 0.92, z - out * 0.27 - 0.1], [0, z - 0.1]]
    const inn: P2[] = [[0.16, z - 1.0], [out * 0.32, z - 0.62], [out * 0.55, z - out * 0.16 - 0.22], [0.16, z - 0.22]]
    for (const k of [0, 1]) { const d0 = k ? -0.08 : 0, f = (pts: P2[]) => pts.map((v) => on(S, v[0], v[1], d0)); const o = f(q), i = f(inn); const pairs: [V3, V3, V3][] = [[o[0], o[1], i[0]], [o[1], o[2], i[0]], [o[2], o[3], i[1]], [o[2], i[1], i[0]], [o[3], o[4], i[2]], [o[3], i[2], i[1]], [o[4], o[5], i[3]], [o[4], i[3], i[2]], [o[5], o[0], i[0]], [o[5], i[0], i[3]]]; for (const [x, y, w] of pairs) k ? m.I.tri(x, w, y) : m.I.tri(x, y, w) }
    for (const [r, s] of [[q, 1], [inn, 0]] as [P2[], number][]) r.forEach((v, i) => { const w = r[(i + 1) % r.length], x: [V3, V3, V3, V3] = [on(S, ...v, -0.08), on(S, ...w, -0.08), on(S, ...w, 0), on(S, ...v, 0)]; s ? m.I.quad(...x) : m.I.quad(x[1], x[0], x[3], x[2]) })
  }
  for (let i = 1; i < Math.round((u1 - u0) / 0.6); i++) { const u = u0 + ((u1 - u0) * i) / Math.round((u1 - u0) / 0.6), q = (k: number, y: number, h: number) => on(Q, u + k, z - y * 0.3 + h, y); m.B.quad(q(-0.03, out, 0), q(0, out, 0.06), q(0, 0, 0.06), q(-0.03, 0, 0)); m.B.quad(q(0, out, 0.06), q(0.03, out, 0), q(0.03, 0, 0), q(0, 0, 0.06)) }
}
/** An urn of white stone; `h` its height. */
function urn(p: Part, c: P2, z: number, h: number, r: number, fine: boolean) {
  const q: P2[] = fine ? [[0.45, 0], [0.2, 0.18], [0.88, 0.43], [1, 0.55], [0.8, 0.68], [0.42, 0.76], [0.5, 0.84], [0, 1]] : [[0.4, 0], [0.3, 0.2], [1, 0.52], [0.4, 0.78], [0, 1]]
  lathe(p, c, q.map(([a, b]) => [a * r, z + b * h] as P2), fine ? 5 : 4, true)
}
/** A sitting winged griffin in profile, as a relief carved on both sides, looking along the plane. */
function griffin(p: Part, c: P2, a: number, z: number, h: number, fine: boolean) {
  const F = turned(c, a), body: P2[] = !fine ? [[-0.42, 0], [0.42, 0], [0.3, 0.42], [0.54, 0.7], [0.3, 0.92], [0.06, 0.66], [-0.55, 1], [-0.4, 0.4]] : [[-0.42, 0], [0.42, 0], [0.4, 0.1], [0.28, 0.14], [0.3, 0.42], [0.4, 0.5], [0.44, 0.62], [0.56, 0.7], [0.5, 0.78], [0.36, 0.92], [0.2, 0.86], [0.16, 0.7], [0.06, 0.66], [-0.1, 0.86], [-0.4, 1], [-0.62, 0.96], [-0.5, 0.78], [-0.36, 0.52], [-0.4, 0.3]]
  for (const [s, t] of [[1, 1], [-1, 1]]) {
    const o = F(0, 0), d: P2 = [Math.cos(a), Math.sin(a)], Q = s > 0 ? plane([o[0], o[1], 0], [o[0] + d[0], o[1] + d[1], 0]) : plane([o[0], o[1], 0], [o[0] - d[0], o[1] - d[1], 0])
    const pts = body.map(([x, y]) => [x * h * s, z + y * h] as P2); plate(p, Q, pts, 0, 0.16 * h * t)
    if (fine) { lump(p, Q, 0.02 * h * s, z + 0.3 * h, 0.5 * h, 0.55 * h, 0.16 * h, 0.27 * h, 6); lump(p, Q, 0.36 * h * s, z + 0.78 * h, 0.26 * h, 0.24 * h, 0.16 * h, 0.24 * h, 6); for (let i = 0; i < 3; i++) lump(p, Q, (-0.2 - 0.1 * i) * h * s, z + (0.72 + 0.08 * i) * h, 0.16 * h, 0.4 * h, 0.16 * h, 0.22 * h, 4) }
  }
}
/** The parapet of pierced rings between white posts, along a straight run. */
function parapet(m: M, a: P2, b: P2, z: number, posts: number, fine: boolean, urns = false, first = true, last = true, rings = true, h = PARA - EAVE) {
  const Q = P(a, b), L = len(a, b)
  if (!fine) { for (const [x, y] of [[a, b], [b, a]]) m.T.quad([...x, z] as V3, [...y, z] as V3, [...y, z + h * 0.9] as V3, [...x, z + h * 0.9] as V3) }
  else { block(m.T, Q, 0.3, L - 0.3, z + h * 0.72, z + h * 0.9, -0.24, 0, false); m.T.quad(on(Q, 0.3, z + h * 0.72, -0.24), on(Q, L - 0.3, z + h * 0.72, -0.24), on(Q, L - 0.3, z + h * 0.72, 0), on(Q, 0.3, z + h * 0.72, 0)); m.T.quad(on(Q, 0.3, z + h * 0.9, 0), on(Q, L - 0.3, z + h * 0.9, 0), on(Q, L - 0.3, z + h * 0.9, -0.24), on(Q, 0.3, z + h * 0.9, -0.24)); m.T.quad(on(Q, L - 0.3, z, -0.24), on(Q, 0.3, z, -0.24), on(Q, 0.3, z + h * 0.9, -0.24), on(Q, L - 0.3, z + h * 0.9, -0.24)); m.T.quad(on(Q, 0.3, z, -0.1), on(Q, L - 0.3, z, -0.1), on(Q, L - 0.3, z + h * 0.72, -0.1), on(Q, 0.3, z + h * 0.72, -0.1)) }
  for (let i = 0; i <= posts; i++) {
    const u = Math.min(L - 0.35, Math.max(0.35, (L * i) / posts)), c = on(Q, u, 0, -0.12)
    if (fine) { block(m.W, Q, u - 0.35, u + 0.35, z - 0.08, z + h, -0.36, 0.1); block(m.T, Q, u - 0.42, u + 0.42, z + h - 0.06, z + h + 0.12, -0.43, 0.17); const bk = (p: Part, w: number, d: number, z0: number, z1: number) => p.quad(on(Q, u + w, z0, d), on(Q, u - w, z0, d), on(Q, u - w, z1, d), on(Q, u + w, z1, d)); bk(m.W, 0.35, -0.36, z - 0.08, z + h); bk(m.T, 0.42, -0.43, z + h - 0.06, z + h + 0.12) } // with their backs, seen over the roofs
    if (urns && i < posts + (last ? 1 : 0) && i >= (first ? 0 : 1)) urn(m.T, [c[0], c[1]], z + h + (fine ? 0.12 : -0.1), 1.35, 0.5, fine)
  }
  if (fine && rings) for (let i = 0; i < posts; i++) { const u0 = (L * i) / posts + 0.5, w = L / posts - 1, n = Math.max(1, Math.round(w / 1.25)); for (let k = 0; k < n; k++) { const u = u0 + ((k + 0.5) * w) / n; wreath(m.T, { ...Q, o: [Q.o[0] - Q.n[0] * 0.1, Q.o[1] - Q.n[1] * 0.1, 0] }, u, z + 0.44 * h, 0.1, 0.32, 0.09, 5) } }
}
/** Small windows in the frieze under the cornice. */
const attic = (m: M, u: number, z: number, w = 0.95): Hole => ({ u, w, sill: z, top: z + 0.42, head: 'flat', fill: m.GL, depth: 0.2 })
const down = (m: M, Q: Plane, u: number, z0: number, z1: number) => block(m.B, Q, u - 0.07, u + 0.07, z0, z1, 0, 0.37, true) // a rain pipe

// ---------------------------------------------------------------------------- the front

function front(m: M, fine: boolean) {
  const { W, T } = m
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { // three bays of the curve
    const f = face(s, cir(RC, ANG[i]), cir(RC, ANG[i + 1])), { P: Q, L } = f, u = L / 2
    const door: Hole = { u, w: 1.7, sill: 0, top: 3.0, fill: fine ? m.GL : m.D, depth: 0.62 }
    wall(W, Q, 0, L, 0, 4.4, [door], fine, 8); doors(m, Q, u, 1.7, 0, 3.0, 0.62, fine, 'round')
    wall(W, Q, 0, L, 4.4, 11.9, [{ u, w: 2.0, sill: 5.5, top: 10.85, fill: fine ? undefined : m.GL, depth: 0.7 }], fine, 10)
    wall(W, Q, 0, L, 11.9, EAVE - 0.2, [{ u, w: 1.0, sill: 12.2, top: 12.68, head: 'oval', fill: m.GL, depth: 0.2, frame: { w: 0.12, out: 0.08, part: T } }], fine, 5)
    hood(T, Q, u, 0.85, 2.15, 0.42, 0.14, fine ? 10 : 4, fine ? 0.78 : 2.15); hood(T, Q, u, 1.0, 9.85, 0.5, 0.22, fine ? 12 : 5, fine ? 9.46 : 9.85)
    if (!fine) continue
    key(T, Q, u, 10.8, 0.75, 0.36)
    strip(T, Q, 0, u - 1.0, S3); strip(T, Q, u + 1.0, L, S3)
    // the loggia behind the arch: floor, ceiling, and a back wall with a glazed door
    const c = (r: number, a: number): P2 => { const q = cir(r, a); return s > 0 ? q : [-q[0], q[1]] }, b0 = c(RC - 0.6, ANG[i]), b1 = c(RC - 0.6, ANG[i + 1]), k0 = c(RC - 3, ANG[i]), k1 = c(RC - 3, ANG[i + 1]), [x0, x1, y0, y1] = s > 0 ? [b0, b1, k0, k1] : [b1, b0, k1, k0]
    { const f0 = c(RC - 3.27, ANG[s > 0 ? i : i + 1]), f1 = c(RC - 3.27, ANG[s > 0 ? i + 1 : i]); m.L.cap([x0, x1, f1, f0].map((q) => [...q, 5.0] as V3), true) }; m.L.cap([x0, x1, y1, y0].map((q) => [...q, 11.4] as V3), false)
    const K = P(y0, y1), KL = len(y0, y1); wall(m.L, K, 0, KL, 5, 11.4, [{ u: KL / 2, w: 1.5, sill: 5, top: 9.6, fill: m.GL, depth: 0.25, frame: { w: 0.22, out: 0.1, part: T }, bars: { v: 1, h: 3, part: m.D } }], true, 8)
    { const q = (a: number, z: number) => on(Q, a, z, -0.7), h = Array.from({ length: 11 }, (_, k) => { const t = (Math.PI * k) / 10; return [u - Math.cos(t), 9.85 + Math.sin(t)] as P2 }); m.L.quad(q(u - 1, 5), q(0, 5), q(0, 11.4), q(u - 1, 11.4)); m.L.quad(q(L, 5), q(u + 1, 5), q(u + 1, 11.4), q(L, 11.4)); m.L.quad(q(u + 1, 5), q(u - 1, 5), q(u - 1, 5.5), q(u + 1, 5.5)); for (let k = 0; k < 10; k++) m.L.quad(q(...h[k + 1]), q(...h[k]), q(h[k][0], 11.4), q(h[k + 1][0], 11.4)) } // the front wall's inner face
    for (const e of i === 0 ? [0] : i === 2 ? [1] : []) { const [p, q] = (e ? 1 : 0) === (s > 0 ? 1 : 0) ? [y1, x1] : [x0, y0]; m.L.quad([...p, 5] as V3, [...q, 5] as V3, [...q, 11.4] as V3, [...p, 11.4] as V3) } // its ends
    // balustrade in the arch, a mask between the arches, playbill cases
    block(T, Q, u - 1.0, u + 1.0, 5.5, 6.25, -0.32, -0.08); for (const d of [-0.5, 0, 0.5]) plate(T, Q, [[u + d - 0.17, 5.62], [u + d + 0.17, 5.62], [u + d + 0.17, 6.05], [u + d - 0.17, 6.05]], -0.08, 0)
    if (i < 2) { const v = f.u(L); for (const [w, h, d0, d1] of [[0.95, 1.05, 0, 0.18], [0.5, 0.6, 0.12, 0.34]]) lump(T, Q, v + (s > 0 ? -0.05 : 0.05), 10.95, w, h, d0, d1, 7); const v2 = f.u(L - 0.62); band(m.I, Q, [[v2 - 0.3, 1.15], [v2 + 0.3, 1.15], [v2 + 0.3, 2.35], [v2 - 0.3, 2.35]], [[v2 - 0.4, 1.05], [v2 + 0.4, 1.05], [v2 + 0.4, 2.45], [v2 - 0.4, 2.45]], 0, 0.2); T.quad(on(Q, v2 - 0.3, 1.15, 0.07), on(Q, v2 + 0.3, 1.15, 0.07), on(Q, v2 + 0.3, 2.35, 0.07), on(Q, v2 - 0.3, 2.35, 0.07)) }
    for (const d of [-1.35, 1.35]) lump(T, Q, u + d, 12.44, 0.95, 0.42, 0, 0.12, 6)
  }
  portal(m, fine)
  for (const s of [-1, 1]) pavilion(m, s, fine)
}

/** The gabled portal with its tall niche. */
function portal(m: M, fine: boolean) {
  const { W, T } = m, X = 4.05, Y = -33.35, BK = -31.2, Q = P([-X, Y], [X, Y]), u = X, path: P2[] = [[-X, BK], [-X, Y], [X, Y], [X, BK]]
  const top = 13.3
  wall(W, Q, 0, 2 * X, 0, 4.4, [{ u, w: 2.9, sill: 0, top: 2.75, head: 'flat', fill: fine ? m.GL : m.D, depth: 0.5 }], fine)
  doors(m, Q, u, 2.9, 0, 2.75, 0.5, fine)
  wall(W, Q, 0, 2 * X, 4.4, top, [{ u, w: 3.6, sill: 5.6, top: 11.95, fill: fine ? undefined : m.GL, depth: 0.7 }], fine, 7)
  for (const [i, j] of [[0, 1], [2, 3]]) { const S = P(path[i], path[j]); W.quad(on(S, 0, 0), on(S, 2.15, 0), on(S, 2.15, top), on(S, 0, top)) }
  if (!fine) sweep(m.G, path, low(BASE)); else { sweep(m.G, [path[0], path[1], [-1.45, Y]], BASE); sweep(m.G, [[1.45, Y], path[2], path[3]], BASE); strip(m.G, Q, u - 1.45, u + 1.45, [[0.14, -LIFT], [0.14, -0.02], [-0.55, 0]]) }
  sweep(T, path, fine ? S1 : low(S1)); if (fine) sweep(T, path, S2)
  hood(T, Q, u, 1.8, 10.15, 0.62, 0.3, fine ? 16 : 6, 5.6)
  // the entablature breaks forward over two broad piers; the round gable stands on them
  for (const k of [-1, 1]) { const c = u + k * 3.3; const pr: P2[] = [on(Q, c - 0.95, 0, -0.4), on(Q, c - 0.95, 0, 0.12), on(Q, c + 0.95, 0, 0.12), on(Q, c + 0.95, 0, -0.4)].map((v) => [v[0], v[1]] as P2)
    block(W, Q, c - 0.75, c + 0.75, 5.92, 11.7, 0, 0.12, true)
    if (fine) { sweep(T, pr, S3); for (const up of [true, false]) T.cap(pr.map((v) => [...v, up ? 9.52 : 8.84] as V3), up); block(T, Q, c - 0.62, c + 0.62, 9.6, 11.6, 0.12, 0.2); plate(T, Q, [[c, 10.0], [c + 0.45, 10.6], [c, 11.2], [c - 0.45, 10.6]], 0.2, 0.32); plate(T, Q, [[c - 0.55, 12.1], [c + 0.55, 12.1], [c + 0.55, 12.7], [c - 0.55, 12.7]], 0.12, 0.2) }
    block(T, Q, c - 0.95, c + 0.95, 11.7, 12.9, 0, 0.12, true)
    sweep(T, pr, fine ? CORNICE : low(CORNICE)); const e = offset(pr, 0.86, false); m.B.cap(e.map((v) => [...v, EAVE] as V3), true)
  }
  for (const k of [0, 2]) { const q = path.slice(k, k + 2); sweep(T, q, fine ? CORNICE : low(CORNICE)); const e = offset(q, 0.86, false); m.B.quad([...e[0], EAVE] as V3, [...e[1], EAVE] as V3, [...q[1], EAVE] as V3, [...q[0], EAVE] as V3) }
  const half = 4.75, n = fine ? 18 : 8, a = arc(u, half, 13.45, 2.45, n), ai = arc(u, half - 0.95, 13.45, 1.68, n), back = 5.2
  // field, lettered band, projecting rim, roof
  for (let i = 0; i < n; i++) T.quad(on(Q, ai[i][0], 13.1, 0.08), on(Q, ai[i + 1][0], 13.1, 0.08), on(Q, ...ai[i + 1], 0.08), on(Q, ...ai[i], 0.08))
  T.quad(on(Q, u - 2.35, 11.9, 0.08), on(Q, u + 2.35, 11.9, 0.08), on(Q, u + 2.35, 13.1, 0.08), on(Q, u - 2.35, 13.1, 0.08))
  const row = (r: P2[], d: number) => r.map((v) => on(Q, ...v, d)), mid = a.map((v, i) => [(v[0] * 0.72 + ai[i][0] * 0.28), v[1] * 0.72 + ai[i][1] * 0.28] as P2)
  skin(T, row(ai, 0.08), row(ai, 0.4)); skin(T, row(ai, 0.4), row(mid, 0.44)); skin(T, row(mid, 0.44), row(a, 0.86))
  const a2 = a.map((v) => [u + (v[0] - u) * 1.02, v[1] + 0.12] as P2); skin(m.B, row(a, 0.86), row(a2, 0.92)); skin(m.B, row(a2, 0.92), row(a2, -back + 0.9))
  for (const [i, k] of [[0, 1], [n, 0]]) { const q: V3[] = [on(Q, ...ai[i], 0.4), on(Q, ...a[i], 0.86), on(Q, ...a[i], -back + 0.9), on(Q, ...ai[i], -back + 0.9)]; T.cap(k ? q : q.slice().reverse(), true) }
  // the wall behind the gable, up to the parapet of the hall front, with the two great urns on tall pedestals
  for (const k of [-1, 1]) {
    const c: P2 = [k * 3.25, -32.1], r = (h: number, z: number): V3[] => [[c[0] - h, c[1] - h, z], [c[0] + h, c[1] - h, z], [c[0] + h, c[1] + h, z], [c[0] - h, c[1] + h, z]]
    W.loft([r(0.95, 13.6), r(0.95, 15.5), r(0.8, 15.7)]); m.B.loft([r(0.8, 15.7), r(0.86, 15.8), r(0.55, 16.7)]); m.B.cap(r(0.55, 16.7), true); urn(T, c, 16.7, 1.75, 0.82, fine)
  }
  W.quad([-4.05, -31.6, EAVE], [4.05, -31.6, EAVE], [4.05, -31.6, 16.4], [-4.05, -31.6, 16.4]); m.B.quad([-4.05, -31.6, 16.4], [4.05, -31.6, 16.4], [4.05, -26.6, 16.5], [-4.05, -26.6, 16.5]); for (const k of [-1, 1]) { const q: V3[] = [[k * 4.05, -31.6, EAVE], [k * 4.05, -26.6, EAVE], [k * 4.05, -26.6, 16.5], [k * 4.05, -31.6, 16.4]]; k > 0 ? W.quad(q[0], q[1], q[2], q[3]) : W.quad(q[1], q[0], q[3], q[2]) }
  canopy(m, Q, u - 2.8, u + 2.8, 4.02, 3.0, fine)
  if (!fine) return
  key(T, Q, u, 11.8, 0.6, 0.55)
  // arms with two genii, and the gold letters as a row of small raised blocks
  lump(T, Q, u, 14.0, 1.25, 1.9, 0.02, 0.4, 8); lump(T, Q, u, 14.95, 1.1, 0.5, 0.02, 0.36, 6)
  for (const k of [-1, 1]) { lump(T, Q, u + k * 1.35, 13.75, 0.95, 1.5, 0.02, 0.42, 7); lump(T, Q, u + k * 1.2, 14.55, 0.42, 0.45, 0.02, 0.42, 6); lump(T, Q, u + k * 2.05, 14.0, 0.9, 0.8, 0.02, 0.24, 5); lump(T, Q, u + k * 2.1, 13.1, 1.3, 0.7, 0.02, 0.26, 6) }
  const R = (half * half + 2.45 ** 2) / 4.9; for (let i = 0; i < 22; i++) { if (i === 12 || i === 18) continue; const t = -0.42 + (0.84 * (i + 0.5)) / 22, z0 = 13.45 + 2.45 - R, r = R - 0.62, c: P2 = [u + r * Math.sin(t), z0 + r * Math.cos(t)], e: P2 = [Math.cos(t) * 0.085, -Math.sin(t) * 0.085], h: P2 = [Math.sin(t) * 0.17, Math.cos(t) * 0.17]
    plate(m.A, Q, [[c[0] - e[0] - h[0], c[1] - e[1] - h[1]], [c[0] + e[0] - h[0], c[1] + e[1] - h[1]], [c[0] + e[0] + h[0], c[1] + e[1] + h[1]], [c[0] - e[0] + h[0], c[1] - e[1] + h[1]]], 0.4, 0.55) }
  // the niche: floor, sides, back wall with a door, half dome with ribs; Shevchenko's bust
  const w = 1.8, y0 = Y + 0.7, y1 = Y + 3.1, N = P([-w, y1], [w, y1]), sp = 10.15
  m.L.quad([-w, y0, 5.6], [w, y0, 5.6], [w, y1 + 0.22, 5.6], [-w, y1 + 0.22, 5.6]); wall(m.L, N, 0, 2 * w, 5.6, sp, [{ u: w, w: 1.7, sill: 5.6, top: 9.3, fill: m.GL, depth: 0.2, frame: { w: 0.25, out: 0.12, part: T }, bars: { v: 1, h: 3, part: m.D } }], true, 8)
  m.L.quad([-w, y0, 5.6], [-w, y1, 5.6], [-w, y1, sp], [-w, y0, sp]); m.L.quad([w, y1, 5.6], [w, y0, 5.6], [w, y0, sp], [w, y1, sp])
  const nk = 14, hr = Array.from({ length: nk + 1 }, (_, i) => { const t = (Math.PI * i) / nk; return [-w * Math.cos(t), sp + w * Math.sin(t)] as P2 })
  for (let i = 0; i < nk; i++) { const [p, q] = [hr[i], hr[i + 1]]; m.L.quad([p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y0, q[1]]); m.L.tri([p[0], y1, p[1]], [0, y1, sp], [q[0], y1, q[1]]) }
  for (let i = 1; i < 8; i++) { const t = (Math.PI * i) / 8, c = Math.cos(t), s = Math.sin(t); plate(m.D, N, [[w + 0.5 * c - 0.05 * s, sp + 0.5 * s + 0.05 * c], [w + 0.5 * c + 0.05 * s, sp + 0.5 * s - 0.05 * c], [w + 1.7 * c + 0.05 * s, sp + 1.7 * s - 0.05 * c], [w + 1.7 * c - 0.05 * s, sp + 1.7 * s + 0.05 * c]], 0, 0.1) }
  block(T, Q, u - w, u + w, 5.6, 6.15, -0.35, -0.1); const b: P2 = [0, Y + 1.05]
  lathe(m.I, b, [[0.5, 5.6], [0.5, 5.85], [0.3, 6.0], [0.3, 6.5], [0.45, 6.6]], 10, true); m.I.cap(Array.from({ length: 10 }, (_, i) => { const t = (i * Math.PI) / 5; return [b[0] + 0.45 * Math.cos(t), b[1] + 0.45 * Math.sin(t), 6.6] as V3 }), true); flow(m.I, [[0.35, 0.3, 6.6], [0.85, 0.42, 6.95], [0.8, 0.42, 7.3], [0.3, 0.3, 7.6], [0.24, 0.26, 7.75]].map(([x, y, z]) => Array.from({ length: 8 }, (_, i) => { const t = (i * Math.PI) / 4; return [b[0] + x * Math.cos(t), b[1] + y * Math.sin(t), z] as V3 })))
  lathe(m.I, b, [[0.2, 7.65], [0.34, 7.85], [0.38, 8.1], [0.33, 8.35], [0.16, 8.5], [0, 8.54]], 10, true); lump(m.I, P([-1, b[1] - 0.24], [1, b[1] - 0.24]), 1, 7.85, 0.4, 0.4, 0, 0.18, 6)
}

/** A corner pavilion: twin window under a relief arch, door under a small canopy; its side wall and the low stair bay. */
function pavilion(m: M, s: number, fine: boolean) {
  const { W, T } = m, f = face(s, cir(RC, ANG[3]), [PX, -27]), { P: Q, L } = f, u = L / 2 + (s > 0 ? 0.05 : -0.05)
  wall(W, Q, 0, L, 0, 4.4, [{ u, w: 1.6, sill: 0, top: 2.45, head: 'flat', fill: fine ? m.GL : m.D, depth: 0.35 }], fine); doors(m, Q, u, 1.6, 0, 2.45, 0.35, fine)
  wall(W, Q, 0, L, 4.4, 9.4, [-0.62, 0.62].map((d) => ({ u: u + d, w: 0.85, sill: 7.0, top: 9.05, head: 'flat' as const, fill: m.GL, depth: 0.28, bars: { v: 0, h: 2, part: m.D } })), fine)
  wall(W, Q, 0, L, 9.4, EAVE - 0.2, [], fine); if (fine) block(m.GL, Q, u - 0.5, u + 0.5, 12.25, 12.6, 0, 0.07)
  hood(T, Q, u, 1.2, 9.75, 0.55, 0.24, fine ? 12 : 5, 9.46)
  canopy(m, Q, u - 1.25, u + 1.25, 3.45, 1.7, fine)
  // the round window over the door breaks the frieze
  if (fine) {
    plate(T, Q, [[u - 1.2, 9.2], [u + 1.2, 9.2], ...Array.from({ length: 9 }, (_, i) => { const t = (Math.PI * i) / 8; return [u + 1.2 * Math.cos(t), 9.75 + 1.2 * Math.sin(t)] as P2 })], 0, 0.08); medallion(T, m.T === T ? { ...Q, o: [Q.o[0] + Q.n[0] * 0.08, Q.o[1] + Q.n[1] * 0.08, 0] } : Q, u, 10.15, 0.68, 0.14); key(T, Q, u, 10.9, 0.7, 0.4)
    for (const [a, b] of [[0, u - 1.2], [u + 1.2, L]]) strip(T, Q, a, b, S3); strip(T, Q, u - 1.2, u + 1.2, at(low(S3), -0.05))
    block(T, Q, u - 0.13, u + 0.13, 7.0, 9.1, 0, 0.16); block(T, Q, u - 1.2, u + 1.2, 5.92, 6.9, 0, 0.1); for (const d of [-0.55, 0.55]) medallion(T, { ...Q, o: [Q.o[0] + Q.n[0] * 0.1, Q.o[1] + Q.n[1] * 0.1, 0] }, u + d, 6.4, 0.32, 0.07); block(T, Q, u - 1.25, u + 1.25, 6.86, 7.0, 0, 0.22)
    const c = 4.55; plate(T, Q, [[u - 0.95, 4.2], [u + 0.95, 4.2], ...Array.from({ length: 9 }, (_, i) => { const t = (Math.PI * i) / 8; return [u + 0.8 * Math.cos(t), c + 0.8 * Math.sin(t)] as P2 })], 0, 0.36); m.GL.cap(circle(u, c, 0.4, 14).map((q) => on(Q, ...q, 0.4)), true); band(T, Q, circle(u, c, 0.38, 14), circle(u, c, 0.58, 14), 0.36, 0.48); for (const [a, b] of [[0.4, 0.03], [0.03, 0.4]]) block(T, Q, u - a, u + a, c - b, c + b, 0.4, 0.45)
    for (const d of [-1.6, 1.6]) lump(T, Q, u + d, 12.42, 1.3, 0.42, 0, 0.12, 6)
  }
  // ---- side wall, blind arch, the bay with a round gable
  const S = face(s, [PX, -27], [PX, T1[0]]), g = S.u(27 - 15.6), b = S.u(3.55)
  wall(W, S.P, 0, S.L, 0, EAVE - 0.2, [], fine)
  hood(T, S.P, b, 1.1, 10.0, 0.45, 0.2, fine ? 10 : 4, 9.46)
  if (fine) { key(T, S.P, b, 11.0, 0.6, 0.3); block(W, S.P, b - 0.75, b + 0.75, 7.6, 10, 0, 0.0601, true); medallion(T, S.P, b, 12.4, 0.26, 0.1) }
  gable(m, S.P, g, 3.4, fine, 0.35)
  for (const t of [17.6, 20.6, 23.8]) { // paired round-headed windows beyond the stair bay
    const v = S.u(t), z = 5.95
    if (fine) { hood(T, S.P, v, 1.05, 9.85, 0.32, 0.16, 8, 9.46); for (const d of [-0.42, 0.42]) nich(m, S.P, v + d, 0.58, z + 0.6, 9.3, fine) } else nich(m, S.P, v, 1.3, 6.5, 9.3, fine)
    if (fine) lump(T, S.P, v, 12.42, 0.5, 0.5, 0, 0.1, 6)
  }
  const ring = sideOf(s, [[PX, -19.2], [24.85, -19.1], [26.5, -17.5], [26.5, -13.7], [24.75, -12], [PX, -12]])
  for (let i = 0; i < 5; i++) { const q = P(ring[i], ring[i + 1]), l = len(ring[i], ring[i + 1]), dr = (s < 0 ? 4 - i : i) === 2; wall(W, q, 0, l, 0, 8.6, dr ? [{ u: l / 2, w: 1.3, sill: 5.0, top: 7.6, fill: m.GL, depth: 0.25, frame: { w: 0.2, out: 0.1, part: T }, bars: fine ? { v: 1, h: 2, part: m.D } : undefined }] : [], fine) }
  if (fine) { sweep(m.G, ring, BASE); sweep(T, ring, S1); sweep(T, ring, [[0, 7.95], [0.1, 8.0], [0.1, 8.3], [0.45, 8.5], [0.45, 8.68]]) } else { sweep(m.G, ring, low(BASE)); sweep(T, ring, [[0, 8], [0.45, 8.68]]) }
  const c: P2 = [s * 22.4, -15.6], sc = (k: number, z: number): V3[] => offset(ring, 0.45, false).map((q) => [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k, z] as V3)
  { const rows = fine ? [sc(1, 8.68), sc(0.9, 9.35), sc(0.7, 10.15), sc(0.45, 10.8), sc(0.2, 11.2), sc(0.06, 11.4)] : [sc(1, 8.68), sc(0.65, 10.3), sc(0.08, 11.4)]; for (let k = 0; k < rows.length - 1; k++) { for (let i = 0; i < 5; i++) m.B.quad(rows[k][i], rows[k][i + 1], rows[k + 1][i + 1], rows[k + 1][i]); const w = (j: number, i: number): V3 => [s * PX, rows[j][i][1], rows[j][i][2]]; m.B.quad(w(k, 0), rows[k][0], rows[k + 1][0], w(k + 1, 0)); m.B.quad(rows[k][5], w(k, 5), w(k + 1, 5), rows[k + 1][5]) }
    const e = rows[rows.length - 1]; m.B.cap([[s * PX, e[0][1], e[0][2]], ...e, [s * PX, e[5][1], e[5][2]]], true) } // it runs on to the wall
  if (fine) for (const t of [0.35, 7.3, 15.3, 26.6]) down(m, S.P, S.u(t), 0.8, 13.2)
}
/** A narrow round-headed window with a frame. */
function nich(m: M, Q: Plane, u: number, w: number, sill: number, top: number, fine: boolean) {
  const r = w / 2, n = 3, h = Array.from({ length: n + 1 }, (_, i) => { const t = (Math.PI * i) / n; return [u + r * Math.cos(t), top - r + r * Math.sin(t)] as P2 }), q: P2[] = [[u - r, sill], [u + r, sill], ...h]
  const pts = q.filter((e, i) => i === 0 || Math.hypot(e[0] - q[i - 1][0], e[1] - q[i - 1][1]) > 1e-3)
  if (!fine) { plate(m.GL, Q, pts, 0, 0.07); return }
  const k = 0.13, out = pts.map(([a, z]) => [u + (a - u) * (1 + k / r), z < sill + 0.01 ? sill - k : z > top - r ? top - r + (z - top + r) * (1 + k / r) : z] as P2)
  m.GL.cap(pts.map((e) => on(Q, ...e, 0.07)), true); band(m.T, Q, pts, out, 0, 0.2, true, 0.07)
}
/** A segmental gable over the cornice, `half` wide each side, with three slit windows; it stands `out` in front of the wall. */
function gable(m: M, Q: Plane, u: number, half: number, fine: boolean, out: number, z = EAVE) {
  const n = fine ? 8 : 4, a = arc(u, half, z - 0.1, 1.75, n), ai = arc(u, half - 0.55, z - 0.1, 1.3, n), row = (r: P2[], d: number) => r.map((v) => on(Q, ...v, d)), o = out + 0.75, T = m.T
  block(T, Q, u - half + 0.3, u + half - 0.3, z - 0.95, z - 0.1, 0, out, true); T.quad(on(Q, u - half + 0.3, z - 0.95, 0), on(Q, u + half - 0.3, z - 0.95, 0), on(Q, u + half - 0.3, z - 0.95, out), on(Q, u - half + 0.3, z - 0.95, out))
  for (let i = 0; i < n; i++) T.quad(on(Q, ai[i][0], z - 0.12, out), on(Q, ai[i + 1][0], z - 0.12, out), on(Q, ...ai[i + 1], out), on(Q, ...ai[i], out))
  skin(T, row(ai, out), row(ai, out + 0.2)); skin(T, row(ai, out + 0.2), row(a, o)); const b = a.map((v) => [u + (v[0] - u) * 1.02, v[1] + 0.12] as P2)
  skin(m.B, row(a, o), row(b, o + 0.04)); skin(m.B, row(b, o + 0.04), row(b, -2.6)); for (let i = 0; i < n; i++) m.W.quad(on(Q, b[i + 1][0], z - 0.1, -2.6), on(Q, b[i][0], z - 0.1, -2.6), on(Q, ...b[i], -2.6), on(Q, ...b[i + 1], -2.6))
  for (const [i, k] of [[0, 1], [n, 0]]) { const q: V3[] = [on(Q, ...ai[i], out), on(Q, ...ai[i], out + 0.2), on(Q, ...a[i], o), on(Q, ...b[i], o + 0.04), on(Q, ...b[i], -2.6), on(Q, ...ai[i], -2.6)]; T.cap(k ? q : q.reverse(), true) }
  for (const d of [-0.78, 0, 0.78]) { const e = { ...Q, o: [Q.o[0] + Q.n[0] * out, Q.o[1] + Q.n[1] * out, 0] as V3 }, h = d ? 0.95 : 1.05; if (fine) { m.GL.quad(on(e, u + d - 0.2, z - 0.55, 0.07), on(e, u + d + 0.2, z - 0.55, 0.07), on(e, u + d + 0.2, z - 0.55 + h, 0.07), on(e, u + d - 0.2, z - 0.55 + h, 0.07)); band(T, e, [[u + d - 0.2, z - 0.55], [u + d + 0.2, z - 0.55], [u + d + 0.2, z - 0.55 + h], [u + d - 0.2, z - 0.55 + h]], [[u + d - 0.31, z - 0.66], [u + d + 0.31, z - 0.66], [u + d + 0.31, z - 0.44 + h], [u + d - 0.31, z - 0.44 + h]], 0, 0.19, true, 0.07) } }
}

// ---------------------------------------------------------------------------- wings, transepts, rear annex

function transept(m: M, s: number, y0: number, y1: number, inner0: number, inner1: number, first: boolean, fine: boolean) {
  const { W, T } = m, F = face(s, [TX, y0], [TX, y1]), u = F.L / 2, c = { ...F.P, o: [F.P.o[0] + F.P.n[0] * 0.22, F.P.o[1] + F.P.n[1] * 0.22, 0] as V3 }, floor = s > 0 ? (first ? 1.5 : 3.4) : first ? 0.85 : 1.4
  wall(W, F.P, 0, F.L, 0, EAVE - 0.2, [], fine)
  block(W, F.P, u - 2.45, u + 2.45, 0, 12.9, 0, 0.22, true) // the middle stands forward
  gable(m, F.P, u, 3.2, fine, 0.4)
  const door = s < 0 || first
  if (door) { if (fine) { band(T, c, [[u - 0.7, floor], [u + 0.7, floor], [u + 0.7, 3.25], [u - 0.7, 3.25]], [[u - 0.92, floor - 0.01], [u + 0.92, floor - 0.01], [u + 0.92, 3.45], [u - 0.92, 3.45]], 0, 0.26, true, 0.07); m.GL.quad(on(c, u - 0.7, floor, 0.07), on(c, u + 0.7, floor, 0.07), on(c, u + 0.7, 3.25, 0.07), on(c, u - 0.7, 3.25, 0.07)); doors(m, c, u, 1.4, floor, 3.25, -0.07, fine) } else block(m.D, c, u - 0.7, u + 0.7, floor, 3.2, 0, 0.07); if (first) canopy(m, c, u - 1.7, u + 1.7, 3.95, 1.8, fine) }
  hood(T, c, u, 1.35, 10.0, 0.5, 0.22, fine ? 12 : 5, fine ? 5.92 : 10)
  if (!fine) nich(m, c, u, 1.7, 6.3, 9.2, false)
  else { plate(T, c, [[u - 1.35, 5.95], [u + 1.35, 5.95], [u + 1.35, 10], ...Array.from({ length: 7 }, (_, i) => { const t = (Math.PI * (i + 1)) / 8; return [u + 1.35 * Math.cos(t), 10 + 1.35 * Math.sin(t)] as P2 }), [u - 1.35, 10]], 0, 0.08); const e = { ...c, o: [c.o[0] + c.n[0] * 0.08, c.o[1] + c.n[1] * 0.08, 0] as V3 }
    for (const d of [-0.78, 0, 0.78]) nich(m, e, u + d, 0.48, 6.35, d ? 8.8 : 9.1, true); medallion(T, e, u, 10.2, 0.62, 0.14); key(T, c, u, 11.3, 0.55, 0.36)
    for (const [a, b] of [[u - 2.45, u - 1.85], [u + 1.85, u + 2.45]]) { strip(T, c, a, b, S3); } strip(T, c, u - 2.45, u + 2.45, S1)
    if (first) for (const k of [-1, 1]) lampArm(m, c, u + k * 2.1, 10.9) }
  // its two flanks
  for (const [a, b, wide] of [[[inner0, y0], [TX, y0], TX - inner0], [[TX, y1], [inner1, y1], TX - inner1]] as [P2, P2, number][]) {
    const S = face(s, a, b), v = S.L / 2; wall(W, S.P, 0, S.L, 0, EAVE - 0.2, wide > 6 ? [-0.9, 0, 0.9].map((d) => attic(m, v + d, 12.25, 0.55)) : [], fine)
    if (wide < 6) continue
    hood(T, S.P, v, 1.25, 9.7, 0.45, 0.2, fine ? 10 : 4, 9.46); if (fine) { medallion(T, S.P, v, 10.1, 0.62, 0.12); key(T, S.P, v, 10.85, 0.6, 0.32); for (const d of [-0.72, 0, 0.72]) nich(m, S.P, v + d, 0.46, 6.3, 8.6, true) } else nich(m, S.P, v, 1.8, 6.3, 8.6, false)
  }
}
/** A wall lamp on a scrolled iron arm. */
function lampArm(m: M, Q: Plane, u: number, z: number) {
  const e = on(Q, u - 0.04, 0, 0), S = plane([e[0], e[1], 0], [e[0] + Q.n[0], e[1] + Q.n[1], 0]), h: P2[] = Array.from({ length: 6 }, (_, i) => { const t = Math.PI * (1.0 - i / 5); return [0.62 + 0.62 * Math.cos(t), z + 0.72 * Math.sin(t)] as P2 }), q: P2[] = [[0, z - 1.2], ...h]
  for (let i = 0; i < q.length - 1; i++) { const [a, b] = [q[i], q[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [(-(b[1] - a[1]) / l) * 0.05, ((b[0] - a[0]) / l) * 0.05], r = (p: P2, k: number, d: number) => on(S, p[0] + n[0] * k, p[1] + n[1] * k, d)
    m.I.quad(r(a, -1, 0), r(b, -1, 0), r(b, 1, 0), r(a, 1, 0)); m.I.quad(r(b, -1, -0.08), r(a, -1, -0.08), r(a, 1, -0.08), r(b, 1, -0.08)); m.I.quad(r(a, 1, 0), r(b, 1, 0), r(b, 1, -0.08), r(a, 1, -0.08)); m.I.quad(r(b, -1, 0), r(a, -1, 0), r(a, -1, -0.08), r(b, -1, -0.08)) }
  const c = on(S, 1.24, 0, -0.04); lathe(m.I, [c[0], c[1]], [[0.05, z + 0.05], [0.16, z - 0.12]].reverse() as P2[], 6, true); lathe(m.GL, [c[0], c[1]], [[0, z - 0.56], [0.15, z - 0.48], [0.2, z - 0.32], [0.16, z - 0.12], [0, z - 0.1]], 6, true)
}

function sides(m: M, s: number, fine: boolean) {
  const { W, T } = m
  transept(m, s, T1[0], T1[1], PX, WX, true, fine); transept(m, s, T2[0], T2[1], WX, AX, false, fine)
  // ---- the wing between the transepts: six bays
  const S = face(s, [WX, T1[1]], [WX, T2[0]]), n = 6, w = S.L / n, up: Hole[] = [], mid: Hole[] = [], lo: Hole[] = [], fr: Hole[] = []
  for (let i = 0; i < n; i++) { const u = S.u((i + 0.5) * w); up.push({ u, w: 1.05, sill: 8.0, top: 10.45, fill: m.GL, depth: 0.28, bars: fine ? { v: 1, h: 2, part: m.D } : undefined }); if (i !== 2 || !fine) mid.push({ u, w: 1.0, sill: 5.95, top: 7.05, head: 'flat', fill: m.GL, depth: 0.25 }); if (s < 0) lo.push({ u, w: 0.8, sill: 1.6, top: 3.1, head: 'flat', fill: m.GL, depth: 0.25 }); fr.push(attic(m, u, 12.25)) }
  wall(W, S.P, 0, S.L, 0, 4.4, lo, fine); wall(W, S.P, 0, S.L, 4.4, 7.4, mid, fine); wall(W, S.P, 0, S.L, 7.4, 11.9, up, fine, 6); wall(W, S.P, 0, S.L, 11.9, EAVE - 0.2, fr, fine)
  for (let i = 0; i < n; i++) if (fine) { const u = S.u((i + 0.5) * w); hood(T, S.P, u, 1.15, 9.95, 0.42, 0.18, 6); key(T, S.P, u, 11.05, 0.55, 0.3) }
  for (let i = 0; i <= n; i++) if (fine) { const u = Math.max(0.35, Math.min(S.L - 0.35, S.u(i * w))); block(W, S.P, u - 0.33, u + 0.33, 4.6, 9.0, 0, 0.14, false); block(T, S.P, u - 0.42, u + 0.42, 9.0, 9.5, 0, 0.26); block(T, S.P, u - 0.4, u + 0.4, 4.6, 5.3, 0, 0.22) }
  if (fine) { for (const t of [0.35, S.L - 0.35]) down(m, S.P, S.u(t), 0.8, 13.2); strip(T, S.P, -0.15, S.L + 0.15, at(low(S2), 1.75)) }
  // ---- the rear annex: arched windows over blank panels over tall windows
  const A = face(s, [AX, T2[1]], [AX, AY]), k = 7, v = A.L / k
  annexWall(m, A.P, A.L, k, v, s < 0 ? 2.9 : 9, fine)
}
function annexWall(m: M, Q: Plane, L: number, k: number, v: number, foot: number, fine: boolean, z = REAR) {
  const { W, T } = m, us = Array.from({ length: k }, (_, i) => (i + 0.5) * v), d = z - REAR
  const wood = { v: 1, h: 0, part: m.D }
  wall(W, Q, 0, L, 0, 4.7, foot < 4 && fine ? us.map((u) => ({ u, w: 1.4, sill: foot, top: foot + 0.7, head: 'flat' as const, fill: m.GL, depth: 0.25 })) : [], fine)
  wall(W, Q, 0, L, 4.7, 8.45, us.map((u) => ({ u, w: 1.35, sill: 4.95, top: 6.75, head: 'flat' as const, fill: m.GL, depth: 0.25, bars: fine ? wood : undefined })), fine)
  wall(W, Q, 0, L, 8.45, 12.4, us.map((u) => ({ u, w: 1.35, sill: 8.6, top: 11.15, fill: m.GL, depth: 0.28, bars: fine ? wood : undefined })), fine, 4)
  wall(W, Q, 0, L, 12.4, z - 0.2 + d, us.map((u) => attic(m, u, 13.0, 1.1)), fine)
  if (!fine) return
  for (const u of us) { hood(T, Q, u, 1.28, 10.35, 0.38, 0.2, 5); for (const [a, b, e] of [[-1.66, -1.28, -1.432], [1.28, 1.66, 1.432]]) T.tri(on(Q, u + a, 10.35, 0), on(Q, u + b, 10.35, 0), on(Q, u + e, 10.35, 0.2)); key(T, Q, u, 11.6, 0.55, 0.32); T.quad(on(Q, u - 0.62, 7.0, 0.07), on(Q, u + 0.62, 7.0, 0.07), on(Q, u + 0.62, 8.0, 0.07), on(Q, u - 0.62, 8.0, 0.07)); band(T, Q, [[u - 0.62, 7.0], [u + 0.62, 7.0], [u + 0.62, 8.0], [u - 0.62, 8.0]], [[u - 0.74, 6.88], [u + 0.74, 6.88], [u + 0.74, 8.12], [u - 0.74, 8.12]], 0, 0.12, true, 0.07); block(T, Q, u - 0.95, u + 0.95, 8.4, 8.55, 0, 0.18) }
  for (let i = 0; i <= k; i++) { const u = Math.max(0.36, Math.min(L - 0.36, i * v)); block(W, Q, u - 0.34, u + 0.34, 5.04, 9.35, 0, 0.14, false); block(T, Q, u - 0.44, u + 0.44, 9.35, 9.92, 0, 0.28); block(T, Q, u - 0.4, u + 0.4, 4.94, 5.6, 0, 0.27); if (i && i < k) lump(T, Q, u, 13.2, 0.5, 0.5, 0, 0.12, 5) }
}

function rear(m: M, fine: boolean) {
  const { W, T } = m, X0 = -9, X1 = 9, YB = AY + 0.7, top = 18.3
  for (const [a, b] of [[AX, X1], [X0, -AX]]) { const Q = P([a, AY], [b, AY]), L = a - b; annexWall(m, Q, L, 5, L / 5, 9, fine) }
  for (const [a, b] of [[AX, X1 - 0.3], [X0 + 0.3, -AX]]) strip(m.G, P([a, AY], [b, AY]), 0, a - b, [[0.2, -LIFT], [0.2, 4.92], [0, 5.02]]) // dark polished stone along the street behind
  sweep(m.G, [[X1, AY - 0.1], [X1, YB], [X0, YB], [X0, AY - 0.1]], [[0.3, -LIFT], [0.3, 4.92], [0, 5.05]])
  // the taller block in the middle
  const Q = P([X1, YB], [X0, YB]), L = X1 - X0, us = [-5.6, 0, 5.6].map((d) => L / 2 + d), wood = { v: 2, h: 3, part: m.D }
  wall(W, Q, 0, L, 0, 4.7, [], fine); wall(W, Q, 0, L, 4.7, 9, us.map((u) => ({ u, w: 2.4, sill: 5.15, top: 8.0, head: 'flat' as const, fill: m.GL, depth: 0.3, bars: fine ? wood : undefined })), fine)
  wall(W, Q, 0, L, 9, top - 0.3, us.map((u) => ({ u, w: 2.6, sill: 10.6, top: 16.4, fill: m.GL, depth: 0.35, frame: { w: 0.4, out: 0.16, part: T }, bars: fine ? wood : undefined })), fine, 5)
  if (fine) for (const u of us) { hood(T, Q, u, 1.95, 15.1, 0.42, 0.26, 12, 14.6); key(T, Q, u, 16.75, 0.6, 0.42) }
  for (const u of [1.0, L / 2 - 2.8, L / 2 + 2.8, L - 1.0]) { block(W, Q, u - 0.45, u + 0.45, 4.7, 14.1, 0, 0.25, false); block(T, Q, u - 0.6, u + 0.6, 14.1, 14.65, 0, 0.4) }
  for (const [x, k] of [[X1, 1], [X0, 0]]) { const e: P2[] = k ? [[x, 46], [x, YB]] : [[x, YB], [x, 46]], S = P(e[0], e[1]); W.quad(on(S, 0, k ? 14 : -LIFT), on(S, YB - 46, k ? 14 : -LIFT), on(S, YB - 46, top), on(S, 0, top)); if (k) W.quad(on(S, 15, -LIFT), on(S, YB - 46, -LIFT), on(S, YB - 46, 14), on(S, 15, 14)) }
  const ring: P2[] = [[X1, 46], [X1, YB], [X0, YB], [X0, 46]]
  sweep(T, ring, at(fine ? CORNICE : low(CORNICE), top - EAVE), true); m.B.cap(offset(ring, 0.86, true).map((c) => [...c, top + 0.02] as V3), true); W.quad([X0, 46, 14], [X1, 46, 14], [X1, 46, top], [X0, 46, top])
  if (fine) { const r = offset(ring, -0.3, true); for (let i = 0; i < 4; i++) railing(m.I, [...r[i], top] as V3, [...r[(i + 1) % 4], top] as V3, 1.0, 1.8); for (const [x, y] of r) prism(m.I, [[x - 0.07, y - 0.07], [x + 0.07, y - 0.07], [x + 0.07, y + 0.07], [x - 0.07, y + 0.07]], top, top + 1.06, true) }
}

/** String courses, cornices, parapets and the low roofs behind them. */
function belts(m: M, fine: boolean) {
  const { T, B, W } = m, H = (p: P2[]) => (fine ? p : low(p)), arcs = [...ANG].map((a) => cir(RC, a)), right: P2[] = [...arcs.slice(0, 3), arcs[3], [PX, -27], [PX, T1[0]], [TX, T1[0]], [TX, T1[1]], [WX, T1[1]], [WX, T2[0]], [TX, T2[0]], [TX, T2[1]], [AX, T2[1]]], left = mir(right)
  const full = [...left, ...right], half: P2[] = [[AX, T2[1]], [AX, AY], [8.95, AY]], annex = [half, mir(half)] // the taller middle block interrupts it
  // the base is left open at the doors of the front
  const gaps = (a: P2, b: P2, half: number) => { if (!fine) { strip(m.G, P(a, b), 0, len(a, b), low(BASE)); return } const Q = P(a, b), L = len(a, b); strip(m.G, Q, -0.04, L / 2 - half, H(BASE)); strip(m.G, Q, L / 2 + half, L + 0.04, H(BASE)); strip(m.G, Q, L / 2 - half, L / 2 + half, [[0.14, -LIFT], [0.14, -0.02], [-0.65, 0]]) }
  for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) { const [a, b] = sideOf(s, [arcs[i], arcs[i + 1]]); gaps(a, b, 0.86) } const [a, b] = sideOf(s, [arcs[3], [PX, -27]]); gaps(a, b, 0.82) }
  { const [p, q] = [arcs[3], right[4]], l = len(p, q), turn: P2[] = [[q[0] - ((q[0] - p[0]) * 0.4) / l, q[1] - ((q[1] - p[1]) * 0.4) / l], ...right.slice(4)]; sweep(m.G, turn, H(BASE)); sweep(m.G, mir(turn), H(BASE)) } for (const q of annex) sweep(m.G, q, H(BASE))
  sweep(T, full, H(S1)); if (fine) { sweep(T, full.slice(5, -5), S2); sweep(T, full.slice(8, -8), S4); sweep(T, right.slice(4, 7), S3); sweep(T, left.slice(-7, -4), S3) }
  // the cornice stops at the gables, which carry their own
  const cut: P2[][] = [[]]; for (const [i, c] of right.entries()) { cut[cut.length - 1].push(c); const g = i === 4 ? [-15.6, 3.06] : i === 6 ? [(T1[0] + T1[1]) / 2, 2.86] : i === 10 ? [(T2[0] + T2[1]) / 2, 2.86] : null; if (g) { cut[cut.length - 1].push([c[0], g[0] - g[1]]); cut.push([[c[0], g[0] + g[1]]]) } }
  const runs = [[...mir(cut[0]), ...cut[0]], ...cut.slice(1), ...cut.slice(1).map(mir)]
  for (const q of runs) sweep(T, q, H(CORNICE)); for (const q of annex) sweep(T, q.map((c) => [Math.abs(c[0]) < 9 ? Math.sign(c[0]) * 9 : c[0], c[1]] as P2), at(H(CORNICE), REAR - EAVE)); if (fine) for (const q of [annex[0].slice(0, 2), annex[1].slice(-2)]) sweep(T, q, [[0, 4.6], [0.16, 4.66], [0.16, 4.8], [0, 4.86]]) // behind, the stone reaches higher
  // the cornice's sheet-iron top, then the parapet a step behind the wall
  for (const q of runs) sweep(B, q, [[0.86, EAVE], [0.86, EAVE + 0.06], [-0.6, EAVE + 0.3]]); for (const q of annex) sweep(B, q, [[0.86, REAR], [0.86, REAR + 0.06], [-0.6, REAR + 0.4]])
  for (const s of [-1, 1]) { const t: V3[] = [[s * AX, T2[1] - 0.01, REAR + 0.06], [s * (AX - 0.6), T2[1] - 0.01, REAR + 0.4], [s * AX, T2[1] - 0.01, REAR + 0.4]]; s > 0 ? B.tri(t[0], t[2], t[1]) : B.tri(t[0], t[1], t[2]) }
  const zp = EAVE + 0.14, inn = offset(right, -0.25, false)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) { const [a, b] = sideOf(s, [inn[i], inn[i + 1]]); parapet(m, a, b, zp, 1, fine, i > 0, s > 0 ? i === 3 : true, s > 0 ? true : i === 3) }
    for (const [i, a0, b0, n] of [[4, 0, 6.6, 2], [4, 15.6, 26.4, 4], [8, 0.4, 21.4, 7]]) { const A = inn[i], C = inn[i + 1], l = len(A, C), q = (t: number): P2 => [A[0] + ((C[0] - A[0]) * t) / l, A[1] + ((C[1] - A[1]) * t) / l], [a, b] = sideOf(s, [q(a0), q(b0)]); parapet(m, a, b, zp, n, fine, false, true, true, i === 4) }
    // lean-to roofs from the parapets up to the hall and the tower
    const X = (x: number) => s * x, Z = 16.6, q = (a: V3, b: V3, c: V3, d: V3) => (s > 0 ? B.quad(a, b, c, d) : B.quad(b, a, d, c)), z0 = EAVE + 0.2
    q([X(PX), -27, z0], [X(PX), T1[0], z0], [X(16.2), T1[0], Z], [X(16), -23, Z - 0.4]); { const e: V3[] = [[X(14.5), -26.9, z0 - 0.05], [X(16), -23, z0 - 0.05], [X(16), -23, Z - 0.4]]; B.tri(e[0], e[1], e[2]); B.tri(e[1], e[0], e[2]); const c: V3[] = [[X(PX), -27, z0], [X(16), -23, Z - 0.4], [X(14.5), -26.9, z0]]; B.tri(...((s > 0 ? c : [c[0], c[2], c[1]]) as [V3, V3, V3])) }
    q([X(TX - 0.3), T1[0] + 0.2, z0 + 0.07], [X(TX - 0.3), T1[1] - 0.2, z0 + 0.07], [X(18), T1[1], Z], [X(18), T1[0], Z])
    q([X(16.2), T1[0], Z], [X(18), T1[0], Z], [X(18), 10.4, Z], [X(16.2), 10.4, Z])
    q([X(WX - 0.2), T1[1], z0 + 0.05], [X(WX - 0.2), T2[0], z0 + 0.05], [X(18), T2[0], Z - 0.4], [X(18), T1[1], Z])
    { const a: V3[] = [[X(PX), T1[0], z0 - 0.1], [X(TX - 0.3), T1[0] + 0.2, z0 - 0.1], [X(TX - 0.3), T1[0] + 0.2, z0 + 0.07], [X(18), T1[0], Z], [X(16.2), T1[0], Z]]; B.cap(a, s > 0) } // these upright faces reach down through the cornice's sheet iron
    { const a: V3[] = [[X(TX - 0.3), T1[1] - 0.2, z0 - 0.1], [X(WX - 0.2), T1[1], z0 - 0.1], [X(WX - 0.2), T1[1], z0 + 0.05], [X(18), T1[1], Z], [X(TX - 0.3), T1[1] - 0.2, z0 + 0.07]]; B.cap(a, s > 0) }
    q([X(TX - 0.3), T2[0] + 0.2, z0 + 0.07], [X(TX - 0.3), T2[1] - 0.1, z0 + 0.07], [X(18), T2[1] + 0.1, Z - 0.4], [X(18), T2[0], Z - 0.4]); { const a: V3[] = [[X(WX - 0.2), T2[0], z0 - 0.1], [X(TX - 0.3), T2[0] + 0.2, z0 - 0.1], [X(TX - 0.3), T2[0] + 0.2, z0 + 0.07], [X(18), T2[0], Z - 0.4], [X(WX - 0.2), T2[0], z0 + 0.05]]; B.cap(a, s > 0) }
    if (fine) { const e = [X(26.2), 9.5, 14.4] as V3, f = [X(26.2), 29.5, 14.4] as V3; for (let i = 0; i < 4; i++) { const y = 12 + i * 5, c: P2 = [X(23.6), y]; box(B, c[0] - 0.7, c[0] + 0.7, y - 0.6, y + 0.6, 14.6, 16.3, 'z-') } void e; void f }
  }
  // the terrace roof between the front's parapet and the set-back storey
  { const an = [8, 14, 20, 26, 32, 39.6], o: P2[] = [...an.map((a) => cir(RC - 0.2, a)), [PX - 0.1, -26.9]], i: P2[] = [...an.map((a) => cir(RR - 0.3, a * 1.2)), [HX - 0.3, -20.5]], z = EAVE + 0.2
    for (let k = 0; k < o.length - 1; k++) for (const s of [-1, 1]) { const q = [o[k], o[k + 1], i[k + 1], i[k]].map(([x, y]) => [s * x, y, z] as V3); B.cap(q, s > 0) } }
  // the annex roof: a low hip with an iron railing at its edge
  const e: P2[] = [[AX, T2[1] - 0.7], [AX, AY], [-AX, AY], [-AX, T2[1] - 0.7]], r1 = offset(e, -0.6, true)
  B.loft([r1.map((c) => [...c, REAR + 0.4] as V3), ([[14, 41], [14, 56], [-14, 56], [-14, 41]] as P2[]).map((c) => [...c, REAR + 1.5] as V3)]); B.cap(([[14, 41], [14, 56], [-14, 56], [-14, 41]] as P2[]).map((c) => [...c, REAR + 1.5] as V3), true)
  B.cap([[-18.1, 28, 16.26], [18.1, 28, 16.26], [18.1, 38.4, 16.24], [14, 41.05, 16.24], [-14, 41.05, 16.24], [-18.1, 38.4, 16.24]], true); B.quad([18.1, 38.4, 14.8], [14, 41.05, 14.8], [14, 41.05, 16.24], [18.1, 38.4, 16.24]); B.quad([-14, 41.05, 14.8], [-18.1, 38.4, 14.8], [-18.1, 38.4, 16.24], [-14, 41.05, 16.24]); for (const s of [-1, 1]) { const Q = P(s > 0 ? [AX, T2[1]] : [-18, T2[1]], s > 0 ? [18, T2[1]] : [-AX, T2[1]]); void Q; const q: V3[] = [[s * AX, T2[1] + 0.05, EAVE], [s * 18, T2[1] + 0.05, EAVE], [s * 17.6, T2[1] + 0.05, 16.28], [s * AX, T2[1] + 0.05, REAR + 0.3]]; B.quad(q[0], q[1], q[2], q[3]); B.quad(q[1], q[0], q[3], q[2]); const t: V3[] = [[s * (TX - 0.25), T2[1] - 0.05, EAVE], [s * AX, T2[1] + 0.05, EAVE - 0.1], [s * AX, T2[1] + 0.05, 14.6], [s * (TX - 0.25), T2[1] - 0.05, EAVE + 0.29]]; B.cap(t, true); B.cap(t, false) }
  if (fine) { const r = offset(e, -0.6, true); for (const [a, b] of [[r[0], r[1]], [r[1], [9.9, r[1][1]]], [[-9.9, r[2][1]], r[2]], [r[2], r[3]]] as [P2, P2][]) railing(m.I, [...a, REAR + 0.4] as V3, [...b, REAR + 0.4] as V3, 1.05, 1.8); for (const [x, y] of r) prism(m.I, [[x - 0.07, y - 0.07], [x + 0.07, y - 0.07], [x + 0.07, y + 0.07], [x - 0.07, y + 0.07]], REAR + 0.3, REAR + 1.51, true) }
}

// ---------------------------------------------------------------------------- the hall: set-back storey, corner blocks, barrel roof

const HX = 16.2, RR = 18.1, AF = -21.6 // half width, radius of its front, plane of the roof's front arch
function hall(m: M, fine: boolean) {
  const { W, T, R, B } = m, a0 = 49, K = fine ? 14 : 8, pts = Array.from({ length: K + 1 }, (_, i) => cir(RR, -a0 + (2 * a0 * i) / K))
  // front wall with windows in pairs
  for (let i = 0; i < K; i++) { const Q = P(pts[i], pts[i + 1]), L = len(pts[i], pts[i + 1]); wall(W, Q, 0, L, EAVE, HALL - 0.6, fine && i !== 6 && i !== 7 ? [-0.46, 0.46].map((d) => ({ u: L / 2 + d, w: 0.6, sill: 15.75, top: 17.25, head: 'flat' as const, fill: m.GL, depth: 0.22 })) : fine ? [] : [{ u: L / 2, w: 1.5, sill: 15.75, top: 17.25, head: 'flat', fill: m.GL }], fine); if (fine) { block(W, Q, L - 0.2, L, 15.4, 17.5, 0, 0.1); block(W, Q, 0, 0.2, 15.4, 17.5, 0, 0.1) } }
  const up: P2[] = [[0, 17.45], [0.1, 17.5], [0.1, 17.7], [0.3, 17.85], [0.55, 18.1], [0.55, 18.3], [0.62, HALL]]
  sweep(T, pts, fine ? up : low(up)); sweep(B, pts, [[0.62, HALL], [-0.15, HALL + 0.1]])
  const pp = offset(pts, -0.05, false); sweep(T, pp, [[0, HALL + 0.05], [0, 19.25], [-0.3, 19.25], [-0.3, 19.0]])
  if (fine) pts.forEach((c, i) => { if (i % 2 || i === 0 || i === K) return; const t = -a0 + (2 * a0 * i) / K, q = cir(RR + 0.12, t - 1.8), w = cir(RR + 0.12, t + 1.8), Q = P(q, w), L = len(q, w); plate(T, Q, [[0, HALL + 0.08], [L, HALL + 0.08], [L, 19.3], ...Array.from({ length: 7 }, (_, k) => { const e = (Math.PI * k) / 6; return [L / 2 + 0.46 * Math.cos(e), 19.3 + 0.46 * Math.sin(e)] as P2 }), [0, 19.3]], -0.3, 0.02); T.cap(Array.from({ length: 7 }, (_, k) => { const e = (Math.PI * k) / 6; return on(Q, L / 2 + 0.46 * Math.cos(e), 19.24 + 0.52 * Math.sin(e), -0.3) }), false); lump(T, Q, L / 2, 19.3, 0.6, 0.6, 0.02, 0.14, 8) })
  for (const s of [-1, 1]) { const c = s < 0 ? pts[0] : pts[K], q = [[c[0], c[1]], [s * 13.85, c[1]]] as P2[], J = s > 0 ? P(q[0], q[1]) : P(q[1], q[0]), l = len(q[0], q[1]); T.quad(on(J, 0, HALL - 0.1), on(J, l, HALL - 0.1), on(J, l, 19.25), on(J, 0, 19.25)); W.quad(on(J, 0, EAVE), on(J, l, EAVE), on(J, l, HALL - 0.1), on(J, 0, HALL - 0.1)); const e = P([s < 0 ? -13.85 : 12.3, -21.04], [s < 0 ? -12.3 : 13.85, -21.04]); const w = [on(e, 0, 18.5), on(e, 1.55, 18.5), on(e, 1.55, 20), on(e, 0, 20)]; B.cap(w, true); B.cap(w, false) } // from the round wall to the corner blocks, and the foot of the roof's front behind
  // side walls
  for (const s of [-1, 1]) {
    const S = face(s, [HX, -21], [HX, 10.4]); wall(W, S.P, 0, S.L, 13.8, HALL - 0.6, fine ? [5, 9, 13, 17].map((t) => attic(m, S.u(t), 17.0, 1.1)) : [], fine)
    const e = sideOf(s, [[HX, -21], [HX, 10.4]]); sweep(T, e, fine ? at(up, 0) : low(up)); sweep(B, e, [[0.62, HALL], [-0.2, HALL + 0.1]]); sweep(W, offset(e, -0.2, false), [[0, HALL + 0.05], [0, 19.2], [-0.35, 19.2], [-0.35, 18.9]])
    if (fine) for (const t of [6, 14, 22]) down(m, S.P, S.u(t), 15.6, 17.9)
    { const [a, b] = sideOf(s, [[HX - 0.4, -21], [HX, -21]]), J = P(a, b); W.quad(on(J, 0, 13.8), on(J, 0.4, 13.8), on(J, 0.4, HALL), on(J, 0, HALL)) }
    // the corner block with its round pediment, relief and group of griffins round a vase
    const c: P2 = [s * 14.9, -22.95], h = 1.15, b: P2[] = [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + 2.4], [c[0] - h, c[1] + 2.4]]
    prism(W, b, EAVE, HALL - 0.4, false); sweep(T, b, at(fine ? up : low(up), -0.35), true); B.cap(offset(b, 0.62, true).map((q) => [...q, HALL - 0.35] as V3), true); const b2 = offset(b, 0.05, true); prism(W, b2, HALL - 0.35, 18.95, true)
    for (const [i, j] of [[0, 1], [s > 0 ? 1 : 3, s > 0 ? 2 : 0]]) { const Q = P(b2[i], b2[j]), L = len(b2[i], b2[j]), a = arc(L / 2, L / 2, 18.9, 0.5, fine ? 8 : 3); plate(T, Q, [[0.04, 18.3], [L - 0.04, 18.3], ...[...a].reverse().map(([x, z]) => [Math.max(0.04, Math.min(L - 0.04, x)), z] as P2)], -0.4, 0.12); T.cap([...a].reverse().map(([x, z]) => on(Q, Math.max(0.04, Math.min(L - 0.04, x)), z, -0.4)), false); if (fine) { lump(T, Q, L / 2, 18.65, 0.9, 0.7, 0.12, 0.26, 8) } }
    if (fine) { const Q = P(b[0], b[1]); for (let i = 0; i < 4; i++) { const t = (i * Math.PI) / 2; medallion(T, Q, 1.15 + 0.42 * Math.cos(t), 16.05 + 0.42 * Math.sin(t), 0.42, 0.12 + i * 0.001) } lump(T, Q, 1.15, 16.05, 0.8, 0.8, 0.1, 0.32, 10) }
    const g: P2 = [c[0], c[1] - 0.1]; urn(T, g, 19.0, 2.85, 0.62, fine); for (const k of [-1, 1]) griffin(T, [g[0] + k * 0.75, g[1]], k > 0 ? 0 : Math.PI, 19.2, 1.7, fine)
  }
  // ---- barrel roof: section from side to side, front arch with its iron rib, and the fish-scale hip in front
  const n = fine ? 16 : 8, A = arc(0, 14.3, 19.05, 5.55, n), row = (y: number, k = 0): V3[] => A.map(([x, z]) => [x * (1 + k * 0.01), y, z + k * 0.1 * 1] as V3), ribs = fine ? 4 : 0
  skin(R, row(AF + 0.5), row(10.4)); for (let i = 1; i <= ribs; i++) { const y = AF + 0.5 + (i * (31.5)) / (ribs + 1); skin(R, row(y - 0.07), A.map(([x, z]) => [x, y, z + 0.07] as V3)); skin(R, A.map(([x, z]) => [x, y, z + 0.07] as V3), row(y + 0.07)) }
  for (const s of [-1, 1]) { const q: V3[] = [[s * 14.3, AF, 19.05], [s * 14.3, 10.4, 19.05], [s * (HX - 0.2), 10.4, 18.6], [s * (HX - 0.2), AF, 18.6]]; s > 0 ? R.quad(q[3], q[2], q[1], q[0]) : R.quad(q[0], q[1], q[2], q[3]) }
  { const o = arc(0, 14.75, 19.0, 6.0, n), i0 = arc(0, 13.75, 19.0, 5.05, n), y0 = AF - 0.75, y1 = AF + 0.6, r = (a: P2[], y: number) => a.map((q) => [q[0], y, q[1]] as V3); skin(B, r(i0, y0 + 0.25), r(o, y0)); skin(B, r(o, y0), r(o, y1)); skin(B, r(o, y1), r(i0, y1)); skin(B, r(i0, AF), r(i0, y0 + 0.25))
    if (fine) for (let i = 0; i < 32; i++) { const t = (i + 0.5) / 32, k = t * n, j = Math.floor(k), f = k - j, z = (a: P2[]) => a[j][1] + (a[j + 1][1] - a[j][1]) * f, x = (a: P2[]) => a[j][0] + (a[j + 1][0] - a[j][0]) * f, Q = P([-20, y0 + 0.1], [20, y0 + 0.1]); lump(B, Q, 20 + (x(o) + x(i0)) / 2, (z(o) + z(i0)) / 2, 0.5, 0.6, 0, 0.16, 5) }
    for (const s of [-1, 1]) { const f = (a: P2[], y: number): V3 => { const q = a[s > 0 ? n : 0]; return [q[0], y, q[1]] }, q: V3[] = [f(i0, y0 + 0.25), f(o, y0), f(o, y1), f(i0, y1)]; B.cap(q, false) } }
  { const J = fine ? 6 : 3, S = arc(0, 13.8, 19.05, 5.2, n), rows = Array.from({ length: J + 1 }, (_, j) => S.map(([x, z]) => { const t = j / J, r = RR - 0.35, yf = CY - Math.sqrt(r * r - Math.min(x * x, 185)), f = 1 - Math.pow(t, 1.7); return [x, AF - 0.3 + (Math.min(yf, AF - 0.35) - AF + 0.3) * t, 19.05 + (z - 19.05) * f] as V3 })); for (let j = 0; j < J; j++) skin(R, rows[j + 1], rows[j]) }
  // medallion on the hip
  { const Q = P([-2, -25.6], [2, -25.6]), z = 21.7; if (fine) { lathe(B, [0, 0], [], 3); plate(B, Q, [[0.9, 20.55], [3.1, 20.55], [3.3, 21.2], ...circle(2, z, 1.25, 16).filter((_, i) => i < 9).map((q) => q), [0.7, 21.2]], -2.2, 0); band(B, Q, circle(2, z, 0.62, 16), circle(2, z, 0.95, 16), 0, 0.18); lump(m.A, Q, 2, z, 1.1, 1.1, 0, 0.1, 10) } else plate(B, Q, [[1, 20.55], [3, 20.55], [3.2, 21.7], [2.6, 22.9], [1.4, 22.9], [0.8, 21.7]], -2.2, 0) }
  // round vents along both slopes, and the griffins with the golden lyre
  if (fine) for (const s of [-1, 1]) for (const y of [-14, -8, -2, 4]) { const Q = s > 0 ? P([13.0, y - 1], [13.0, y + 1]) : P([-13.0, y + 1], [-13.0, y - 1]); const c = circle(1, 20.9, 0.42, 10), k = 10; for (let i = 0; i < k; i++) { const [p, q] = [c[i], c[(i + 1) % k]]; B.quad(on(Q, ...p, -2.2), on(Q, ...q, -2.2), on(Q, ...q, 0), on(Q, ...p, 0)) } B.cap(c.map((q) => on(Q, ...q, 0)), true) }
  const y = AF - 0.05; box(B, -2.15, 2.15, y - 0.6, y + 0.6, 24.3, 25.05, 'z-'); for (const s of [-1, 1]) griffin(T, [s * 1.35, y], s > 0 ? Math.PI : 0, 25.05, 1.75, fine)
  { const Q = P([-1, y - 0.12], [1, y - 0.12]), l: P2[] = [[-0.25, 25.05], [0.25, 25.05], [0.42, 25.5], [0.5, 26.1], [0.42, 26.6], [0.62, 27.05], [0.35, 27.0], [0.25, 26.5], [-0.25, 26.5], [-0.35, 27.0], [-0.62, 27.05], [-0.42, 26.6], [-0.5, 26.1], [-0.42, 25.5]]; plate(m.A, Q, l.map(([a, z]) => [a + 1, z] as P2), -0.24, 0); m.A.cap(l.map(([a, z]) => on(Q, a + 1, z, -0.24)).reverse(), true); if (fine) { lump(m.A, Q, 1, 25.85, 0.7, 0.9, 0, 0.16, 8) } }
  // flagpole
  if (fine) { lathe(m.I, [0.75, -28.3], [[0.06, 16.4], [0.04, 22.2], [0, 22.3]], 5, true) }
}

// ---------------------------------------------------------------------------- the stage tower

const SX = 18.1, SY0 = 10.3, SY1 = 28.6
function tower(m: M, fine: boolean) {
  const { W, T, R, B } = m, c: P2[] = [[-SX, SY0], [SX, SY0], [SX, SY1], [-SX, SY1]]
  for (let i = 0; i < 4; i++) {
    const a = c[i], b = c[(i + 1) % 4], Q = P(a, b), L = len(a, b), long = i % 2 === 0, n = long ? 10 : 5, pitch = long ? 3.21 : 2.87, us = Array.from({ length: n }, (_, k) => L / 2 + (k - (n - 1) / 2) * pitch)
    const real = (k: number) => !long || k === 0 || k === n - 1
    wall(W, Q, 0, L, 14, 23.6, us.filter((_, k) => real(k)).map((u) => ({ u, w: 0.95, sill: 19.8, top: 22.3, fill: m.GL, depth: 0.3, frame: fine ? { w: 0.22, out: 0.1, part: T } : undefined, bars: fine ? { v: 1, h: 2, part: m.D } : undefined })), fine, 4)
    if (fine) wall(W, Q, 0, L, 23.6, 28.9, us.map((u) => ({ u, w: 1.36, sill: 24.85, top: 27.7, fill: m.GL, depth: 0.28 })), true, 4); else { wall(W, Q, 0, L, 23.6, 28.9, us.map((u) => ({ u, w: 1.25, sill: 24.85, top: 27.2, head: 'flat' as const, fill: m.GL })), false) }
    wall(W, Q, 0, L, 28.9, TOWER - 0.2, i === 2 && fine ? [] : us.map((u) => attic(m, u, 29.15, 1.05)), fine)
    if (!fine) continue
    for (const u of us) {
      hood(T, Q, u, 1.05, 27.05, pitch / 2 - 1.05 - 0.02, 0.2, 5); key(T, Q, u, 28.0, 0.5, 0.3); T.cap([[u - 0.67, 27.0], [u + 0.67, 27.0], ...Array.from({ length: 4 }, (_, k) => { const t = (Math.PI * (k + 0.5)) / 4; return [u + 0.66 * Math.cos(t), 27.02 + 0.66 * Math.sin(t)] as P2 })].map(([a, z]) => on(Q, a, z, -0.12)), true); T.quad(on(Q, u - 0.68, 27, -0.28), on(Q, u + 0.68, 27, -0.28), on(Q, u + 0.68, 27, -0.12), on(Q, u - 0.68, 27, -0.12)); block(T, Q, u - 0.12, u + 0.12, 24.85, 27.0, -0.27, -0.06, false)
      block(T, Q, u - 0.95, u + 0.95, 24.55, 24.7, 0, 0.2)
      const hid = i === 0 && Math.abs(u - L / 2) < 10; if (!real(us.indexOf(u)) && !hid) hood(W, Q, u, 1.02, 22.3, 0.14, 0.12, 4)
    }
    for (let k = 0; k <= n; k++) { const u = L / 2 + (k - n / 2) * pitch; block(T, Q, u - 0.33, u + 0.33, 26.35, 26.75, 0, 0.24); if (k && k < n && !(i === 0 && Math.abs(u - L / 2) < 10)) { block(W, Q, u - 0.36, u + 0.36, 16.5, 22.6, 0, 0.12, false); W.quad(on(Q, u - 0.36, 22.6, 0.12), on(Q, u + 0.36, 22.6, 0.12), on(Q, u + 0.36, 22.6, 0), on(Q, u - 0.36, 22.6, 0)) }; if (i !== 2) lump(T, Q, u, 29.35, 1.3, 0.4, 0, 0.1, 4) }
    for (const u of long ? [1.95, L / 2 - 1.6, L / 2 + 1.6, L - 1.95] : [1.95, L - 1.95]) down(m, Q, u, on(Q, u, 0)[1] < 11 ? 17.95 : 15.5, 30.2)
  }
  const cor: P2[] = [[0, 29.68], [0.15, 29.75], [0.25, 29.95], [0.65, 30.12], [0.65, 30.32], [0.75, TOWER]]
  if (fine) sweep(T, c, [[0, 23.62], [0.14, 23.7], [0.26, 23.9], [0.26, 24.05], [0, 24.2]], true); else sweep(T, c, [[0, 23.6], [0.26, 23.98], [0, 24.2]], true)
  if (fine) sweep(T, c, [[0, 28.72], [0.1, 28.78], [0.1, 28.92], [0, 28.98]], true); sweep(T, c, fine ? cor : low(cor), true); sweep(B, c, [[0.75, TOWER], [0.8, TOWER + 0.1], [-0.6, TOWER + 0.3]], true)
  // the hipped roof, bulging to a flat ridge
  const my = (SY0 + SY1) / 2, rc = (x: number, y: number, z: number): V3[] => [[-x, my - y, z], [x, my - y, z], [x, my + y, z], [-x, my + y, z]]
  const rows = [rc(17.6, 8.65, TOWER + 0.2), rc(16.6, 7.6, 31.7), rc(14.9, 5.9, 32.9), rc(12.2, 3.6, 33.8), rc(9.6, 1.5, 34.3)]; flow(R, fine ? rows : [rows[0], rows[2], rows[4]]); R.cap(rows[4], true)
  if (fine) { // cresting, round red vents
    for (const k of [-1, 1]) for (let i = 0; i < 6; i++) { const x = -11.2 + i * 4.48, Q = k < 0 ? P([x - 1, my - 7.35], [x + 1, my - 7.35]) : P([x + 1, my + 7.35], [x - 1, my + 7.35]), q = circle(1, 32.0, 0.42, 10); for (let e = 0; e < 10; e++) { const [a, b] = [q[e], q[(e + 1) % 10]]; B.quad(on(Q, ...a, -1.6), on(Q, ...b, -1.6), on(Q, ...b, 0.1), on(Q, ...a, 0.1)) } B.cap(q.map((v) => on(Q, ...v, 0.1)), true) }
    cresting(m.I, [[-9.4, my - 1.4], [9.4, my - 1.4], [9.4, my + 1.4], [-9.4, my + 1.4]], 34.3, 0.6, 1.6); const e = offset(c, 0.35, true); cresting(m.I, e, TOWER + 0.14, 0.7, 1.8)
  }
  for (const s of [-1, 1]) { const v: P2 = [s * 9.4, my]; lathe(m.B, v, [[0.18, 34.2], [0.1, 34.6], [0.2, 34.8], [0.05, 35.0], [0.05, 36.2]], fine ? 6 : 3, true); if (fine) { const Q = P([v[0] - 1, v[1]], [v[0] + 1, v[1]]), g: P2[] = [[0.45, 36.1], [0.9, 36.0], [1.3, 36.1], [1.65, 36.5], [1.35, 36.55], [1.2, 36.95], [0.85, 36.5], [0.5, 36.55], [0.3, 36.3]]; plate(m.A, Q, g, -0.05, 0.05); m.A.cap(g.map((q) => on(Q, ...q, -0.05)).reverse(), true) } }
  for (const x of [-1, 1]) for (const y of [-1, 1]) turret(m, [x * (SX - 1.35), my + y * ((SY1 - SY0) / 2 - 1.35)], fine)
}
/** Iron cresting: a rail and spear points. */
function cresting(p: Part, ring: P2[], z: number, h: number, gap: number) {
  ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], L = len(a, b), Q = P(a, b), n = Math.round(L / gap); block(p, Q, 0, L, z + 0.18, z + 0.24, -0.03, 0.03); p.quad(on(Q, L, z + 0.18, -0.03), on(Q, 0, z + 0.18, -0.03), on(Q, 0, z + 0.24, -0.03), on(Q, L, z + 0.24, -0.03))
    for (let k = 0; k < n; k++) { const u = ((k + 0.5) * L) / n, t = (w: number, y: number, d: number) => on(Q, u + w, y, d); for (const f of [1, -1]) { p.tri(t(-0.11 * f, z, 0), t(0.11 * f, z, 0), t(0, z + h, 0)) } } })
}
function turret(m: M, c: P2, fine: boolean) {
  const { W, T, B } = m, r = (h: number, z: number): V3[] => [[c[0] - h, c[1] - h, z], [c[0] + h, c[1] - h, z], [c[0] + h, c[1] + h, z], [c[0] - h, c[1] + h, z]]
  if (!fine) { W.loft([r(1.25, 30.6), r(1.08, 35.1)]); B.cap(r(1.45, 35.1), false); B.loft([r(1.45, 35.1), r(1.1, 35.8), r(0.15, 36.6)]); lathe(B, c, [[0.15, 36.5], [0, 37.6]], 3, true) } else {
  W.loft([r(1.28, 30.6), r(1.28, 30.95), r(1.1, 31.15), r(1.05, 34.1), r(1.12, 34.9)])
  T.loft([r(1.12, 34.9), r(1.45, 35.15), r(1.45, 35.27)]); B.loft([r(1.45, 35.27), r(0.8, 35.45), r(0.8, 35.65)]); B.cap(r(1.2, 35.65), false); B.loft([r(1.2, 35.65), r(1.2, 35.72), r(0.75, 36.05), r(0.42, 36.4), r(0.12, 36.5)]); B.cap(r(0.12, 36.5), true); lathe(B, c, [[0.12, 36.45], [0.2, 36.7], [0.05, 36.9], [0.03, fine ? 38.6 : 37.4], [0, fine ? 38.7 : 37.45]], fine ? 6 : 3, true) }
  for (let i = 0; i < 4; i++) { const F = turned(c, (i * Math.PI) / 2), q = P(F(-1.28, 1.07), F(1.28, 1.07)), u = 1.28
    if (!fine) { T.quad(on(q, u - 0.5, 31.3, 0.07), on(q, u + 0.5, 31.3, 0.07), on(q, u + 0.5, 32.9, 0.07), on(q, u - 0.5, 32.9, 0.07)); continue }
    plate(T, q, [[u - 0.42, 31.3], [u + 0.42, 31.3], [u + 0.42, 32.6], [u + 0.3, 32.92], [u, 33.05], [u - 0.3, 32.92], [u - 0.42, 32.6]], -0.05, 0.12)
    hood(W, q, u, 0.62, 32.6, 0.3, 0.24, 5); for (const [a, b, e] of [[-0.92, -0.62, -0.74], [0.62, 0.92, 0.74]]) W.tri(on(q, u + a, 32.6, 0), on(q, u + b, 32.6, 0), on(q, u + e, 32.6, 0.24)); for (const k of [-1, 1]) block(T, q, u + k * 1.1 - 0.18, u + k * 1.1 + 0.18, 31.95, 32.25, 0, 0.34)
    for (const d of [-0.55, 0, 0.55]) block(B, q, u + d - 0.14, u + d + 0.14, 34.12, 34.62, -0.03, 0.09) }
}
// ---------------------------------------------------------------------------- the forecourt's edge

function terrace(m: M, fine: boolean) {
  const G = m.G, half: P2[] = [[4.05, -33.35], ...ANG.map((a) => cir(RC, a)), [PX, -27]], line: P2[] = [[-PX, -28.7], [-15.4, -28.7], ...[29, 19].map((a) => { const c = cir(RC + 1.7, a); return [-c[0], c[1]] as P2 }), [-6.2, -33.4], [-5.7, -35.1], [5.7, -35.1], [6.2, -33.4], ...[19, 29].map((a) => cir(RC + 1.7, a)), [15.4, -28.7], [PX, -28.7]]
  const back = [...mir(half), ...half], n = fine ? 3 : 1
  const lvl = (k: number) => offset(line, k * 0.36, false)
  const cap = (a: P2[], b: P2[], z: number) => { const poly = [...a, ...[...b].reverse()]; G.cap(poly.map((c) => [...c, z] as V3), true) }
  cap(line, offset(back, 0.02, false), 0)
  for (let k = 0; k < n; k++) { const a = lvl(k), z = -0.16 * k; const zb = k === n - 1 ? -LIFT : z - 0.16; for (let i = 0; i < a.length - 1; i++) { G.quad([...a[i], zb] as V3, [...a[i + 1], zb] as V3, [...a[i + 1], z] as V3, [...a[i], z] as V3); if (k < n - 1) { const b = lvl(k + 1); G.quad([...b[i], z - 0.16] as V3, [...b[i + 1], z - 0.16] as V3, [...a[i + 1], z - 0.16] as V3, [...a[i], z - 0.16] as V3) } }
    for (const [i, y] of [[0, 1], [a.length - 1, 0]]) { const p: P2 = a[i], q: P2 = [p[0], -27]; y ? G.quad([...q, -LIFT] as V3, [...p, -LIFT] as V3, [...p, z] as V3, [...q, z] as V3) : G.quad([...p, -LIFT] as V3, [...q, -LIFT] as V3, [...q, z] as V3, [...p, z] as V3) } }
}

// ----------------------------------------------------------------------------

export function model(fine: boolean) {
  const n = () => new Part(), W = n(), T = n(), B = n(), GL = n(), one = (p: Part) => (fine ? n() : p)
  const m: M = { W, T, R: n(), B, GL, A: one(T), G: n(), I: one(B), D: one(B), L: one(W) }
  front(m, fine); for (const s of [-1, 1]) sides(m, s, fine); rear(m, fine); belts(m, fine); hall(m, fine); tower(m, fine); terrace(m, fine)
  raise([...new Set(Object.values(m))], LIFT)
  const wash = (k: number) => (p: V3, q: V3) => (p[2] < LIFT + 0.8 ? 0.1 : (p[1] > 9 || p[2] > LIFT + 19.5 ? 0.3 : 1) * (q[2] < -0.5 ? k : k * (1 - 0.6 * Math.max(0, q[2])))) // front and sides are lit, the tower and the rear barely
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: W, material: { ...WALL, floodlight: wash(0.85) } }, { part: T, material: { ...TRIM, floodlight: wash(0.85) } }, { part: m.R, material: GREEN }, { part: B, material: BROWN }, { part: GL, material: { ...PALETTE.window, name: 'glass' } }, { part: m.G, material: GRANITE },
  ]
  if (fine) list.push({ part: m.A, material: GOLD }, { part: m.I, material: IRON }, { part: m.D, material: WOOD }, { part: m.L, material: { ...INNER, floodlight: () => 1 } })
  return list
}

if (import.meta.main) for (const fine of process.argv[2] ? [process.argv[2] === 'detail'] : [false, true]) save('kyiv-opera-house', 'National Opera of Ukraine', model(fine), fine)
