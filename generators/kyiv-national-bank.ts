/**
 * National Bank of Ukraine, Kyiv: the former Kyiv office of the State Bank on Instytutska street 9, 1902-05 by Oleksandr Kobeliev, with
 * the street front by Oleksandr Verbytskyi and sculpture by Elio Salya, raised by two storeys under Kobeliev in 1934. Grey rough stone,
 * purple-red walls, light cement ornament, dark polished columns. Coarse and detail model from one set of measures.
 *
 * SOURCES. Outline: OpenStreetMap way 62805198. History: https://en.wikipedia.org/wiki/National_Bank_of_Ukraine_Building
 * Photos (Wikimedia Commons):
 *  - "Національний Банк України", KyivMax, 2021, CC BY-SA 4.0 (the front, square on from a drone; the source of the heights)
 *  - "Київ Інститутська вул. 9-а", Сарапулов, 2016, CC BY-SA 4.0 (front and left side from the street)
 *  - "National Bank of Ukraine new", Julia Berezovska, 2016, CC BY-SA 4.0 (front from the right)
 *  - "National Bank of Ukraine Building. East. - Instytutska Street, Pechersk Raion, Kiev", Wadco2, CC BY-SA 3.0 (front from the right)
 *  - "Нац банк грифон (2020-09-02)", Rasal Hague, 2020, CC BY-SA 4.0 (griffin under a corner turret)
 *  - "Pechersk 28 09 13 152", "153" and "172", Wadco2, 2013, CC BY-SA 3.0 (rear; right side above the gate)
 *  - "WLM - 2020 - Національний банк України увечері", Moahim, 2020, CC BY-SA 4.0 (at night)
 *
 * MEASURED in the front photo with the 66.8 m width of the outline as the scale, good to about 0.3 m, metres over the floor of the portico:
 * ledge of the plinth 1.5, belt 7.0, foot of the arcade 15.2, main cornice 26.3, turrets 31.1, window axes, risalits, portico.
 * Checked against the street photo. ESTIMATED: depth of mouldings, roof slopes, plan of the portico. No height is published.
 * REAR: bays and storeys of the north side from two photos half hidden by trees; they are spread evenly here. NOT SEEN, kept plain: the
 * courts between the front and rear blocks and the lower floors there; four bays on each side of the front block are taken from a
 * steep view. INVENTED: the places of the chimneys.
 * LEFT OUT: the two gate walls beside the building and the street balustrade (separate structures), flags, fir trees, lamps, aerials,
 * the relief of the ornament bands beyond brackets, lions' heads and shields.
 *
 * GROUND. The street climbs to the right and the hill falls to the rear; the map's terrain (Mapterhorn) drops about 14 m over the plan.
 * z = 0 below is the floor of the portico, LIFT metres over the lowest drawn ground, which lies at the rear left corner. Under the
 * street front the foot stays bare up to 3 m at the left end, where a light well lies in reality; the rear shows its basement windows.
 * NIGHT. In the night photo the windows are dark and the front is floodlit; here light falls on the street front too,
 * strongest on the light ornament, weakest on the red walls; its blue-green tint is left out. The three portico lamps glow.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { block as crisp, box, lathe, on, plane, raise, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'
import { circle, flow, lump, soft, sweep, type P2 } from './kyiv-st-andrews-church'

const LIFT = 11.9 // the pavement before the portico over y = 0 (see the header)

const RED = finish('stone-purple-red', 0x86494f, 0.9), BRICK = finish('brick-red', 0xb25d55, 0.9), GREY = finish('stone-grey', 0x85827e, 0.9), LIGHT = finish('cement-light', 0xd5cfc3, 0.85), BEIGE = finish('stone-beige', 0xb5a78b, 0.9)
const DARK = finish('labradorite-dark', 0x2c2a2d, 0.35), GLASS = finish('pane-glass', 0x55636d, 0.35), ROOF = finish('roof-red', 0xc26a4e, 0.7), IRON = finish('iron-dark', 0x35373a, 0.6)

type M = { R: Part; BR: Part; G: Part; L: Part; BG: Part; D: Part; GL: Part; RF: Part; I: Part; FL: Part }
const parts = (fine: boolean): M => { const q = () => new Part(), R = q(), G = q(), L = q(), D = q(), GL = q(), RF = q(), FL = q(); return fine ? { R, BR: q(), G, L, BG: q(), D, GL, RF, I: q(), FL } : { R, BR: R, G, L, BG: G, D, GL, RF, I: D, FL } }

// ---------------------------------------------------------------------------- plan (x to the right seen from the street, y to the rear)

const X = 33.4, Y0 = -30, Y1 = -9.5, RX0 = 6.1, RX1 = 12.2, RY = -31.1, CYF = -30.2 // front block, the two projections (risalits), the middle bays
const MID: [number, number, number, number] = [-23.5, 12.5, -9.5, 22.3]
const REAR: P2[] = [[21.8, 22.3], [21.8, 38], [12.7, 38], [12.7, 41.8], [6.6, 41.8], [6.6, 42.5], [-6.6, 42.5], [-6.6, 41.8], [-12.6, 41.8], [-12.6, 38], [-30.4, 38], [-30.4, 22.3]]
const PITCH = 3.95, WING = [14.5, 18.45, 22.4, 26.35, 30.3] // window axes of the front wings
const pl = (a: P2, b: P2): Plane => plane([a[0], a[1], 0], [b[0], b[1], 0]), dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** A path with both ends drawn in by e, so that the ends of bands laid over each other never share a plane. */
const trim = (q: P2[], e: number): P2[] => { const c = (a: P2, b: P2): P2 => { const l = dist(a, b); return [a[0] + ((b[0] - a[0]) * e) / l, a[1] + ((b[1] - a[1]) * e) / l] }, n = q.length; return [c(q[0], q[1]), ...q.slice(1, -1), c(q[n - 1], q[n - 2])] }
const pt = (P: Plane, u: number, d: number): P2 => { const v = on(P, u, 0, d); return [v[0], v[1]] }
const back = (P: Plane, d: number): Plane => ({ ...P, o: on(P, 0, 0, d) })

// ---------------------------------------------------------------------------- pieces

/** A small block whose faces share their corners, which rounds its edges and saves bytes. */
function chip(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) {
  const c: P2[] = [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], F = c.map(([u, z]) => on(P, u, z, d1)), K = c.map(([u, z]) => on(P, u, z, d0)), n = (i: number, t: number): V3 => { const x = (i === 1 || i === 2 ? 1 : -1) * 0.6, y = (i > 1 ? 1 : -1) * 0.6; return [P.u[0] * x + P.n[0] * t, P.u[1] * x + P.n[1] * t, y] }
  soft(p, F, F.map((_, i) => n(i, 1.4))); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; soft(p, [K[i], K[j], F[j], F[i]], [n(i, 0.1), n(j, 0.1), n(j, 1.4), n(i, 1.4)]) }
}
/** A slim bar: front and two long sides, edges shaded round so that they share corners. */
function bar(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) {
  const up = z1 - z0 > u1 - u0, g = (u: number, z: number, d: number) => on(P, u, z, d), N = (s: number, t: number): V3 => (up ? [P.u[0] * s + P.n[0] * t, P.u[1] * s + P.n[1] * t, 0] : [P.n[0] * t, P.n[1] * t, s])
  const a = up ? [g(u0, z0, d0), g(u0, z0, d1), g(u1, z0, d1), g(u1, z0, d0)] : [g(u1, z0, d0), g(u1, z0, d1), g(u1, z1, d1), g(u1, z1, d0)], b = up ? [g(u0, z1, d0), g(u0, z1, d1), g(u1, z1, d1), g(u1, z1, d0)] : [g(u0, z0, d0), g(u0, z0, d1), g(u0, z1, d1), g(u0, z1, d0)], n = [N(-1, 0.2), N(-0.5, 1), N(0.5, 1), N(1, 0.2)]
  for (let i = 0; i < 3; i++) { const q = [a[i], a[i + 1], b[i + 1], b[i]], e = [n[i], n[i + 1], n[i + 1], n[i]]; soft(p, up ? q : [q[0], q[3], q[2], q[1]].reverse(), up ? e : [e[0], e[3], e[2], e[1]].reverse()) }
}
/** The unit normal at angle a of an arch on a plane, outward (s 1) or inward (s -1). */
const ray = (P: Plane, a: number, s: number): V3 => [P.u[0] * Math.cos(a) * s, P.u[1] * Math.cos(a) * s, Math.sin(a) * s]
/** A straight stroke on a wall, for letters, tracery and railings. */
function stroke(p: Part, P: Plane, a: P2, b: P2, w: number, d0: number, d1: number, ends = true) {
  const l = dist(a, b) || 1, x = ((b[1] - a[1]) / l) * (w / 2), y = (-(b[0] - a[0]) / l) * (w / 2), c: P2[] = [[a[0] + x, a[1] + y], [b[0] + x, b[1] + y], [b[0] - x, b[1] - y], [a[0] - x, a[1] - y]], F = c.map((q) => on(P, ...q, d1)), K = c.map((q) => on(P, ...q, d0))
  const N = (i: number): V3 => { const k = i < 2 ? 1.4 / w : -1.4 / w; return [P.n[0] + P.u[0] * x * k, P.n[1] + P.u[1] * x * k, y * k] }, n = [0, 1, 2, 3].map(N)
  soft(p, [F[0], F[1], F[2], F[3]], n); for (const i of [0, 2]) soft(p, [K[i], K[i + 1], F[i + 1], F[i]], [n[i], n[i + 1], n[i + 1], n[i]]); if (ends) for (const i of [1, 3]) { const j = (i + 1) % 4; p.quad(K[i], K[j], F[j], F[i]) }
}
/** A ring between two radii, its front face d out, with both rims. */
function ring(p: Part, P: Plane, u: number, z: number, r0: number, r1: number, d0: number, d1: number, n: number, inner = true) {
  const a = circle(u, z, r0, n), b = circle(u, z, r1, n)
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quad(on(P, ...a[i], d1), on(P, ...b[i], d1), on(P, ...b[j], d1), on(P, ...a[j], d1)); const N = (q: P2, s: number): V3 => [(P.u[0] * (q[0] - u) * s) / r1, (P.u[1] * (q[0] - u) * s) / r1, ((q[1] - z) * s) / r1], A = N(b[i], 1), C = N(b[j], 1), E = N(b[i], -1), G = N(b[j], -1); soft(p, [on(P, ...b[i], d0), on(P, ...b[j], d0), on(P, ...b[j], d1), on(P, ...b[i], d1)], [A, C, C, A]); if (inner) soft(p, [on(P, ...a[j], d0), on(P, ...a[i], d0), on(P, ...a[i], d1), on(P, ...a[j], d1)], [G, E, E, G]) }
}

/** A wall standing on arches: piers, spandrels, jambs and vaults of openings that reach down to its lower edge. */
function arcade(p: Part, P: Plane, L: number, arches: { u: number; r: number }[], z0: number, zs: number, zt: number, D: number, n: number) {
  const pier = (a: number, b: number) => { if (b - a < 1e-3) return; p.quad(on(P, a, z0), on(P, b, z0), on(P, b, zt), on(P, a, zt)); if (D) p.quad(on(P, a, z0, -D), on(P, b, z0, -D), on(P, b, z0), on(P, a, z0)) }
  let at = 0
  for (const { u, r } of arches) {
    pier(at, u - r); at = u + r; const q = (i: number): P2 => [u - r * Math.cos((i * Math.PI) / n), zs + r * Math.sin((i * Math.PI) / n)]
    for (let i = 0; i < n; i++) { const a = q(i), b = q(i + 1); p.quad(on(P, ...a), on(P, ...b), on(P, b[0], zt), on(P, a[0], zt)); if (D) { const A = ray(P, Math.PI - (i * Math.PI) / n, -1), C = ray(P, Math.PI - ((i + 1) * Math.PI) / n, -1); soft(p, [on(P, ...a, -D), on(P, ...b, -D), on(P, ...b), on(P, ...a)], [A, C, C, A]) } }
    if (zs > z0 + 1e-3) { p.quad(on(P, u - r, z0), on(P, u - r, z0, -D), on(P, u - r, zs, -D), on(P, u - r, zs)); p.quad(on(P, u + r, z0, -D), on(P, u + r, z0), on(P, u + r, zs), on(P, u + r, zs, -D)) }
  }
  pier(at, L)
}
/** Rough courses on a flat panel, each shaded as a cushion. */
function courses(p: Part, P: Plane, a: number, b: number, z0: number, z1: number, n: number, d: number) {
  const N = (t: number): V3 => [P.n[0], P.n[1], t]
  for (let k = 0; k < n; k++) { const z = z0 + ((z1 - z0) * k) / n, y = z + (z1 - z0) / n; soft(p, [on(P, a, z, d), on(P, b, z, d), on(P, b, y, d), on(P, a, y, d)], [N(-0.9), N(-0.9), N(0.9), N(0.9)]) }
}
/** A flat raised band over an arch. */
function arch(p: Part, P: Plane, u: number, z: number, r0: number, r1: number, d: number, n = 5, outer = true) {
  const q = (i: number, r: number, e: number) => { const a = (i * Math.PI) / n; return on(P, u + r * Math.cos(a), z + r * Math.sin(a), e) }
  for (let i = 0; i < n; i++) { p.quad(q(i, r0, d), q(i, r1, d), q(i + 1, r1, d), q(i + 1, r0, d)); { const A = ray(P, (i * Math.PI) / n, 1), C = ray(P, ((i + 1) * Math.PI) / n, 1); if (outer) soft(p, [q(i, r1, 0), q(i + 1, r1, 0), q(i + 1, r1, d), q(i, r1, d)], [A, C, C, A]); const E = ray(P, (i * Math.PI) / n, -1), G = ray(P, ((i + 1) * Math.PI) / n, -1); soft(p, [q(i + 1, r0, 0), q(i, r0, 0), q(i, r0, d), q(i + 1, r0, d)], [G, E, E, G]) } }
}

/** The hood over an arch: grey voussoirs with light joints inside a light, slightly pointed rim on two feet. */
function hood(m: M, P: Plane, u: number, z: number, r0: number, r1: number, foot: number, fine: boolean, stone = m.G, rim = m.L, d = 0.14) {
  const tip = (a: number, r: number) => r * (1 + 0.05 * Math.max(0, 1 - Math.abs(a - Math.PI / 2) / 0.6)), q = (a: number, r: number): P2 => [u + tip(a, r) * Math.cos(a), z + tip(a, r) * Math.sin(a)], F = (a: number, r: number, e: number) => on(P, ...q(a, r), e)
  const arc = (p: Part, a0: number, a1: number, ra: number, rb: number, e: number) => p.quad(F(a0, ra, e), F(a0, rb, e), F(a1, rb, e), F(a1, ra, e))
  const t = 0.13
  if (!fine) { for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4, b = ((i + 1) * Math.PI) / 4; arc(rim, a, b, r0, r1, 0.14) } return }
  const N = 6, g = 0.07
  for (let i = 0; i < N; i++) { const a = (i * Math.PI) / N, b = ((i + 1) * Math.PI) / N; const e = (g / 2) / (b - a), on0 = (k: number, f: number, rr: number) => { const p = F((k * Math.PI) / N, rr, d), q = F(((k + 1) * Math.PI) / N, rr, d); return p.map((v, j) => v + (q[j] - v) * f) as V3 }, ri = r1 - t, f0 = i ? e : 0, f1 = i < N - 1 ? 1 - e : 1; stone.quad(on0(i, f0, r0), on0(i, f0, ri), on0(i, f1, ri), on0(i, f1, r0)); if (i) rim.quad(on0(i - 1, 1 - e, r0), on0(i - 1, 1 - e, ri), on0(i, e, ri), on0(i, e, r0))
    arc(rim, a, b, r1 - t, r1, d); { const A = ray(P, a, 1), C = ray(P, b, 1); soft(rim, [F(a, r1, 0), F(b, r1, 0), F(b, r1, d), F(a, r1, d)], [A, C, C, A]) } { const A = ray(P, a, -1), C = ray(P, b, -1); soft(rim, [F(b, r0, 0), F(a, r0, 0), F(a, r0, d), F(b, r0, d)], [C, A, A, C]) } }
  if (foot <= z && foot >= z - 0.5 && r1 <= 1.95) for (const s of [-1, 1]) { const e = [u + s * r0, u + s * r1].sort((p, q) => p - q); stone.quad(on(P, e[0], z, 0), on(P, e[1], z, 0), on(P, e[1], z, d), on(P, e[0], z, d)) }
  if (foot < z - 0.5 || r1 > 1.95) for (const s of [-1, 1]) { const a = Math.min(u + s * r0, u + s * r1), b = Math.max(u + s * r0, u + s * r1); if (foot < z - 0.15) crisp(stone, P, a, b, foot, z, 0, d, false); chip(rim, P, a - 0.05, b + 0.05, foot - 0.18, foot, 0, d + 0.12) }
}

/** A dark polished column with a light capital and base on a wall. */
function column(m: M, P: Plane, u: number, d: number, r: number, z0: number, z1: number, cap: number, fine: boolean, n = 5) {
  const c = pt(P, u, d)
  if (!fine) { bar(m.D, P, u - r, u + r, z0, z1 - cap, d - r, d + r); bar(m.L, P, u - r * 1.35, u + r * 1.35, z1 - cap, z1, d - r * 1.35, d + r * 1.35); return }
  lathe(m.L, c, [[r * 1.45, z0], [r, z0 + r]], n, true); lathe(m.D, c, [[r, z0 + r], [r * 0.94, z1 - cap]], n, true)
  lathe(m.L, c, n > 5 ? [[r * 1.1, z1 - cap], [r * 1.2, z1 - cap * 0.45], [r * 1.75, z1 - cap * 0.15]] : [[r, z1 - cap], [r * 1.75, z1 - cap * 0.15]], n, true); chip(m.L, P, u - r * 1.8, u + r * 1.8, z1 - cap * 0.17, z1, d - r * 1.8, d + r * 1.8)
}

/** A grey panel with a lion's head. */
function lion(m: M, P: Plane, u: number, z0: number, z1: number, w: number, d: number, fine: boolean) {
  if (!fine) { m.L.quad(on(P, u - w / 2, z0, d + 0.08), on(P, u + w / 2, z0, d + 0.08), on(P, u + w / 2, z1, d + 0.08), on(P, u - w / 2, z1, d + 0.08)); return }
  chip(m.L, P, u - w / 2, u + w / 2, z0, z1, d, d + 0.1)
  const z = (z0 + z1) / 2, h = z1 - z0; for (const s of [-1, 1]) bar(m.G, P, u + s * w * 0.28 - w * 0.13, u + s * w * 0.28 + w * 0.13, z - h * 0.26, z + h * 0.26, d + 0.1, d + 0.17); lump(m.L, P, u, z, h * 0.72, h * 0.72, d + 0.1, d + 0.34, 5)
}

/** The bracket frieze under the arcade floor. */
function frieze(m: M, P: Plane, u0: number, u1: number, fine: boolean, stone = m.G, rim = m.L) {
  const L = u1 - u0, top: P2[] = [[0.5, 14.5], [0.72, 14.62], [0.72, 14.86], [0.95, 15], [0.95, 15.15], [-0.75, 15.5]], path = [pt(P, u0, 0), pt(P, u1, 0)]
  sweep(rim, path, fine ? top : [[0, 14.32], [0.95, 14.9], [0.95, 15.15], [-0.75, 15.5]])
  if (!fine) { crisp(stone, P, u0, u1, 13.35, 14.4, 0, 0.1, false); return }
  stone.quad(on(P, u0, 13.4), on(P, u1, 13.4), on(P, u1, 14.55), on(P, u0, 14.55))
  rim.quad(on(P, u0, 14.5, 0), on(P, u1, 14.5, 0), on(P, u1, 14.5, 0.5), on(P, u0, 14.5, 0.5)); crisp(rim, P, u0, u1, 13.35, 13.5, 0, 0.14)
  const n = Math.round(L / 0.92)
  for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * L) / n, a = u - 0.17, b = u + 0.17, q = (x: number, z: number, d: number) => on(P, x, z, d)
    const v = [q(a, 13.62, 0), q(b, 13.62, 0), q(b, 14.05, 0.46), q(a, 14.05, 0.46), q(a, 14.5, 0.46), q(b, 14.5, 0.46), q(a, 14.5, 0), q(b, 14.5, 0)], N = (x: number, y: number): V3 => [P.u[0] * x + P.n[0], P.u[1] * x + P.n[1], y], nn = [N(-0.9, -0.6), N(0.9, -0.6), N(0.9, -0.2), N(-0.9, -0.2), N(-0.9, 0.3), N(0.9, 0.3), N(-2, 0), N(2, 0)], f = (...k: number[]) => soft(rim, k.map((t) => v[t]), k.map((t) => nn[t]))
    f(3, 2, 5, 4); f(0, 1, 2, 3); f(0, 3, 6); f(3, 4, 6); f(2, 1, 7); f(5, 2, 7) }
}

/** The pointed tracery of a second-floor window: a slim twisted column, two pointed lights and a quatrefoil. */
function tracery(m: M, P: Plane, u: number, sill: number, spring: number, r: number, d: number) {
  lathe(m.L, pt(P, u, d), [[0.17, sill], [0.1, sill + 0.25], [0.1, spring - 0.3], [0.19, spring], [0, spring + 0.02]], 6, true)
  for (const s of [-1, 1]) { const c: P2[] = [[u + s * r, spring], [u + s * r * 0.8, spring + r * 0.5], [u + s * r * 0.5, spring + r * 0.72], [u, spring]]; for (let i = 0; i < 3; i++) stroke(m.L, P, c[i], c[i + 1], 0.1, d - 0.08, d + 0.06, false) }
  ring(m.L, P, u, spring + r * 0.68, r * 0.24, r * 0.36, d - 0.08, d + 0.08, 6)
}

type B = { u: number; w?: number }
/** One storey-high stack of the street fronts: paired arches, traceried windows, bracket frieze and the two-storey arcade. */
function front(m: M, P: Plane, L: number, axes: number[], pitch: number, fine: boolean, o: { ground?: boolean; tracery?: boolean; side?: boolean; sill?: number; ends?: [number, number] } = {}) {
  const plain = !!o.side, ground = o.ground !== false, trac = o.tracery !== false, [e0, e1] = o.ends ?? [0, L], R = Math.min(1.86, pitch / 2 - 0.02), ri = R - 0.5
  // ground floor in rough grey stone
  if (ground) {
    wall(m.G, P, 0, L, 1.6, 6.25, fine ? axes.flatMap((u) => [-0.74, 0.74].map((s): Hole => ({ u: u + s, w: 1.02, sill: o.sill ?? 2.3, top: 5.5, head: 'round', fill: m.GL, depth: 0.45 }))) : axes.map((u): Hole => ({ u, w: 2.4, sill: o.sill ?? 2.3, top: 5.5, head: 'flat', fill: m.GL })), fine)
    if (fine && plain) for (const u of axes) { crisp(m.L, P, u - 0.17, u + 0.17, 4.7, 4.95, 0, 0.16); crisp(m.D, P, u - 0.13, u + 0.13, 2.3, 4.7, 0, 0.1, false); for (const s of [-0.74, 0.74]) hoodlet(m, P, u + s, 4.99, 0.52, 0.9, s < 0) }
    else if (fine) for (const u of axes) {
      column(m, P, u, 0.02, 0.17, 2.3, 4.95, 0.5, true, 5)
      for (const s of [-0.74, 0.74]) { hoodlet(m, P, u + s, 4.99, 0.52, 0.9, s < 0); bar(m.I, P, u + s - 0.03, u + s + 0.03, 2.3, 5.3, -0.45, -0.36) }
      for (const s of [-1, 1]) { const a = Math.max(0, Math.min(L, u + s * 1.28)), b = Math.max(0, Math.min(L, u + s * (pitch / 2))); if (Math.abs(b - a) > 0.05) courses(m.G, P, Math.min(a, b), Math.max(a, b), 1.75, 4.3, 4, 0.07) }
    }
    if (fine) { let at = 0; for (const u of [...axes, L + 9]) { const b = Math.min(L, u - 1.28); if (b > at + 0.05) crisp(m.L, P, at, b, 4.3, 4.72, 0, 0.13); at = u + 1.28 } }
  }
  // zigzag belt and the grey band with lion panels
  sweep(m.L, [pt(P, 0, 0), pt(P, L, 0)], fine ? [[0, 6.2], [0.12, 6.26], [0.12, 6.72], [0.34, 6.86], [0.34, 7.02], [0, 7.14]] : [[0, 6.2], [0.34, 6.8], [0.34, 7.02], [0, 7.14]])
  if (fine) { const n = Math.round(L / 0.55); for (let i = 0; i < n; i++) { const a = (i * L) / n, b = ((i + 1) * L) / n; m.G.tri(on(P, a + 0.07, 6.33, 0.18), on(P, b - 0.07, 6.33, 0.18), on(P, (a + b) / 2, 6.68, 0.18)) } }
  m.G.quad(on(P, 0, 7.1), on(P, L, 7.1), on(P, L, 8.05), on(P, 0, 8.05)); crisp(m.L, P, 0, L, 7.98, 8.14, 0, 0.14)
  for (const u of axes) lion(m, P, u, 7.25, 7.92, 2.1, 0, fine)
  // second floor
  wall(m.R, P, 0, L, 8.1, 13.4, axes.map((u): Hole => ({ u, w: 1.9, sill: 8.14, top: 11.9, head: 'round', fill: m.GL, depth: 0.42, frame: { w: 0.2, out: 0.08, part: m.L } })), fine)
  for (const u of axes) { if (plain && fine) { arch(m.L, P, u, 10.95, R - 0.14, R, 0.16); arch(m.G, P, u, 10.95, 1.2, R - 0.14, 0.1, 5, false) } else hood(m, P, u, 10.95, 1.2, R, 10.55, fine); if (fine && trac && !plain) tracery(m, P, u, 8.14, 10.4, 0.95, -0.22); else if (fine) for (const s of [-0.35, 0.35]) bar(m.L, P, u + s - 0.04, u + s + 0.04, 8.14, 11.75, -0.42, -0.34) }
  frieze(m, P, e0, e1, fine)
  // arcade: the red wall lies back behind polished columns
  const Q = back(P, -0.75)
  if (!fine) wall(m.R, Q, 0, L, 15.4, 24.6, [], false)
  else { let at = 0; for (const u of [...axes, L + 1.1]) { const b = Math.min(L, u - 1.1); if (b > at) m.R.quad(on(Q, at, 15.4), on(Q, b, 15.4), on(Q, b, 24.6), on(Q, at, 24.6)); at = u + 1.1; if (u > L) break; for (let i = 0; i < 4; i++) { const q = (k: number): P2 => [u - 1.1 * Math.cos((k * Math.PI) / 4), 22.35 + 1.1 * Math.sin((k * Math.PI) / 4)], a = q(i), c = q(i + 1); m.R.quad(on(Q, ...a), on(Q, ...c), on(Q, c[0], 24.6), on(Q, a[0], 24.6)) } } }
  for (const u of axes) {
    if (fine) {
      strip(m, P, u)
    } else { m.L.quad(on(Q, u - 1.2, 15.5, 0.07), on(Q, u + 1.2, 15.5, 0.07), on(Q, u + 1.2, 22.6, 0.07), on(Q, u - 1.2, 22.6, 0.07)); for (const [a, b] of [[15.9, 19], [21, 23.3]]) m.GL.quad(on(Q, u - 0.92, a, 0.15), on(Q, u + 0.92, a, 0.15), on(Q, u + 0.92, b, 0.15), on(Q, u - 0.92, b, 0.15)) }
  }
  if (fine) arcade(m.G, P, L, axes.map((u) => ({ u, r: ri })), 22, 22.4, 25.5, 0.75, 7)
  else { wall(m.G, P, 0, L, 22, 25.5, axes.map((u): Hole => ({ u, w: ri * 2, sill: 22, top: 22.4 + ri, head: 'round', fill: m.GL })), false); m.G.quad(on(P, 0, 22, -0.75), on(P, L, 22, -0.75), on(P, L, 22), on(P, 0, 22)) }
  const seam = [...new Set(axes.flatMap((u) => [u - pitch / 2, u + pitch / 2].map((e) => Math.round(e * 100) / 100)))].filter((u) => u > 0.3 && u < L - 0.3)
  for (const u of axes) hood(m, P, u, 22.4, ri, R + 0.02, 22, fine)
  for (const u of seam) {
    const lo = Math.max(0.2, u - 0.42), hi = Math.min(L - 0.2, u + 0.42)
    column(m, P, u, -0.3, 0.23, 16.75, fine ? 21.5 : 22, 0.85, fine); if (fine) chip(m.G, P, lo - 0.07, hi + 0.07, 21.5, 22, -0.75, 0.16)
    if (fine) chip(m.G, P, lo, hi, 15.2, 16.75, -0.75, 0.1); else { bar(m.G, P, lo, hi, 15.2, 16.75, -0.75, 0.1); m.G.quad(on(P, lo, 16.75, 0.1), on(P, hi, 16.75, 0.1), on(P, hi, 16.75, -0.75), on(P, lo, 16.75, -0.75)) }
  }
}
/** The light strip of an arcade bay: a tall window below, an arched one above, a lion panel between. */
function strip(m: M, P: Plane, u: number) {
  const S = back(P, -0.6), h = (sill: number, top: number, head: 'flat' | 'round', w = 1.84): Hole => ({ u, w, sill, top, head, fill: m.GL, depth: 0.3 })
  wall(m.L, S, u - 1.18, u + 1.18, 15.35, 19.3, [h(15.9, 19, 'flat')], true)
  const rect = (p: Part, a: number, b: number, z0: number, z1: number, d = 0) => p.quad(on(S, a, z0, d), on(S, b, z0, d), on(S, b, z1, d), on(S, a, z1, d))
  rect(m.L, u - 1.18, u + 1.18, 19.3, 21); rect(m.L, u - 1.18, u - 0.92, 21, 22.35); rect(m.L, u + 0.92, u + 1.18, 21, 22.35); rect(m.GL, u - 0.92, u + 0.92, 21, 22.35, -0.3)
  m.L.quad(on(S, u - 0.92, 21, 0), on(S, u + 0.92, 21, 0), on(S, u + 0.92, 21, -0.3), on(S, u - 0.92, 21, -0.3)); m.L.quad(on(S, u - 0.92, 21, 0), on(S, u - 0.92, 21, -0.3), on(S, u - 0.92, 22.35, -0.3), on(S, u - 0.92, 22.35, 0)); m.L.quad(on(S, u + 0.92, 21, -0.3), on(S, u + 0.92, 21, 0), on(S, u + 0.92, 22.35, 0), on(S, u + 0.92, 22.35, -0.3))
  for (const s of [-1, 1]) m.L.quad(on(S, u + s * 1.18, 15.35, s < 0 ? -0.15 : 0), on(S, u + s * 1.18, 15.35, s < 0 ? 0 : -0.15), on(S, u + s * 1.18, 22.35, s < 0 ? 0 : -0.15), on(S, u + s * 1.18, 22.35, s < 0 ? -0.15 : 0))
  // arched head of the upper window
  const n = 5, q = (i: number, r: number, d: number) => { const a = (i * Math.PI) / n; return on(S, u + r * Math.cos(a), 22.35 + r * Math.sin(a), d) }
  for (let i = 0; i < n; i++) { m.L.quad(q(i, 0.92, 0), q(i, 1.18, 0), q(i + 1, 1.18, 0), q(i + 1, 0.92, 0)); m.L.quad(q(i, 1.18, -0.15), q(i + 1, 1.18, -0.15), q(i + 1, 1.18, 0), q(i, 1.18, 0)); m.L.quad(q(i + 1, 0.92, -0.3), q(i, 0.92, -0.3), q(i, 0.92, 0), q(i + 1, 0.92, 0)); m.GL.tri(q(i, 0.92, -0.3), q(i + 1, 0.92, -0.3), on(S, u, 22.35, -0.3)) }
  lion(m, S, u, 19.55, 20.6, 2.0, 0, true)
  for (const s of [-0.32, 0.32]) { bar(m.I, S, u + s - 0.035, u + s + 0.035, 15.9, 19, -0.3, -0.2); if (s > 0) bar(m.I, S, u - 0.04, u + 0.04, 21, 23.2, -0.3, -0.2) }
  for (const z of [18.2, 22.3]) bar(m.I, S, u - 0.92, u + 0.92, z, z + 0.09, -0.3, -0.19)
}
/** One half of a double hood over the paired ground-floor arches. */
function hoodlet(m: M, P: Plane, u: number, z: number, r0: number, r1: number, left: boolean) {
  const n = 4, q = (i: number, r: number, d: number) => { const a = (i * Math.PI) / n, k = 1 + 0.06 * Math.max(0, 1 - Math.abs(a - Math.PI / 2) / 0.7), x = u + r * k * Math.cos(a), lim = u + (left ? 0.74 : -0.74); return on(P, left ? Math.min(x, lim) : Math.max(x, lim), z + r * k * Math.sin(a), d) }
  for (let i = 0; i < n; i++) { m.L.quad(q(i, r1 - 0.12, 0.16), q(i, r1, 0.16), q(i + 1, r1, 0.16), q(i + 1, r1 - 0.12, 0.16)); const A = ray(P, (i * Math.PI) / n, 1), C = ray(P, ((i + 1) * Math.PI) / n, 1), E = ray(P, (i * Math.PI) / n, -1), G = ray(P, ((i + 1) * Math.PI) / n, -1); soft(m.L, [q(i, r1, 0), q(i + 1, r1, 0), q(i + 1, r1, 0.16), q(i, r1, 0.16)], [A, C, C, A]); soft(m.L, [q(i + 1, r1 - 0.12, 0), q(i, r1 - 0.12, 0), q(i, r1 - 0.12, 0.16), q(i + 1, r1 - 0.12, 0.16)], [G, E, E, G]) }
  void r0
}

/** The plainer brick fronts behind: paired arches below, paired lights in blind arches, tall strips above. */
function rear(m: M, P: Plane, L: number, n: number, fine: boolean, basement = false, us?: number[], plain = false, low = 2.3) {
  const axes = us ?? Array.from({ length: n }, (_, i) => ((i + 0.5) * L) / n), pair = (w: number, sill: number, top: number, s: number, head: 'round' | 'flat' = 'round') => axes.flatMap((u) => [-s, s].map((k): Hole => ({ u: u + k, w, sill, top, head, fill: m.GL, depth: 0.3 }))), seg = plain ? 2 : 3
  wall(m.BG, P, 0, L, 1.6, 6.9, fine && !plain ? pair(1, low, 5.4, 0.72) : axes.map((u): Hole => ({ u, w: 2.3, sill: low, top: 5.4, head: 'flat', fill: m.GL })), fine, seg)
  m.BG.quad(on(P, 0, 6.9), on(P, L, 6.9), on(P, L, 8.2), on(P, 0, 8.2))
  wall(m.BR, P, 0, L, 8.2, 13.7, fine && !plain ? pair(0.86, 8.5, 11.3, 0.58) : plain && fine ? axes.map((u): Hole => ({ u, w: 1.48, sill: 8.5, top: 11.3, head: 'round', fill: m.GL, depth: 0.3 })) : axes.map((u): Hole => ({ u, w: 2, sill: 8.5, top: 11.2, head: 'flat', fill: m.GL })), fine, seg)
  wall(m.BR, P, 0, L, 14.8, 21.4, axes.map((u): Hole => ({ u, w: 1.9, sill: 15.9, top: 19, head: 'flat', fill: m.GL, depth: 0.3 })), fine)
  wall(m.BG, P, 0, L, 21.4, 26.3, axes.map((u): Hole => ({ u, w: plain ? 1.48 : 1.9, sill: 21.45, top: 23.4, head: fine || !plain ? 'round' : 'flat', fill: m.GL, depth: 0.3 })), fine, seg)
  if (fine && plain) { /* the courts were not seen: openings only */ }
  else if (fine) for (const u of axes) {
    arch(m.BG, P, u, 11, 1.25, 1.65, 0.1); for (const [a, b] of [[u - 1.65, u - 1.25], [u + 1.25, u + 1.65]]) m.BG.quad(on(P, a, 11, 0), on(P, b, 11, 0), on(P, b, 11, 0.1), on(P, a, 11, 0.1))
    for (const k of [-1, 1]) chip(m.BG, P, u + k * 1.1 - 0.14, u + k * 1.1 + 0.14, 15.3, 21.4, 0, 0.1); m.BG.quad(on(P, u - 0.95, 19, 0.06), on(P, u + 0.95, 19, 0.06), on(P, u + 0.95, 21.4, 0.06), on(P, u - 0.95, 21.4, 0.06)); chip(m.G, P, u - 0.75, u + 0.75, 19.7, 20.7, 0.06, 0.13); chip(m.BG, P, u - 1.24, u + 1.24, 15.3, 15.88, 0, 0.14)
    for (const s of [-0.33, 0.33]) bar(m.L, P, u + s - 0.05, u + s + 0.05, 15.9, 19, -0.3, -0.2); m.L.quad(on(P, u - 0.95, 18.1, -0.19), on(P, u + 0.95, 18.1, -0.19), on(P, u + 0.95, 18.22, -0.19), on(P, u - 0.95, 18.22, -0.19)); bar(m.L, P, u - 0.05, u + 0.05, 21.45, 23.3, -0.3, -0.2)
  }
  if (basement) wall(m.BG, P, 0, L, -LIFT, 0.2, axes.flatMap((u) => (fine ? [-0.72, 0.72] : [0]).map((k): Hole => ({ u: u + k, w: fine ? 0.8 : 2.1, sill: -3, top: -1.2, head: 'flat', fill: m.GL, depth: 0.3 }))), fine)
  else m.BG.quad(on(P, 0, -LIFT), on(P, L, -LIFT), on(P, L, 0.2), on(P, 0, 0.2))
  m.BG.quad(on(P, 0, 0.15), on(P, L, 0.15), on(P, L, 1.62), on(P, 0, 1.62))
}

/** Solid smooth blob with three radii along x, y, z after turning by `a` about the upright axis and tilting by `t`. */
function blob(p: Part, c: V3, r: V3, a: number, t: number, n0 = 7, k = 4) {
  const n = n0 - 1
  const T = (v: V3): V3 => { const x = v[0] * Math.cos(t) - v[2] * Math.sin(t), z = v[0] * Math.sin(t) + v[2] * Math.cos(t); return [x * Math.cos(a) - v[1] * Math.sin(a), x * Math.sin(a) + v[1] * Math.cos(a), z] }
  const q = (i: number, j: number): V3 => { const e = (i * 2 * Math.PI) / n, f = -Math.PI / 2 + (j * Math.PI) / k; return [Math.cos(f) * Math.cos(e), Math.cos(f) * Math.sin(e), Math.sin(f)] }, V = (v: V3): V3 => { const w = T([v[0] * r[0], v[1] * r[1], v[2] * r[2]]); return [c[0] + w[0], c[1] + w[1], c[2] + w[2]] }, N = (v: V3) => T([v[0] / r[0], v[1] / r[1], v[2] / r[2]])
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const s = [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)], use = j === 0 ? [s[0], s[2], s[3]] : j === k - 1 ? [s[0], s[1], s[2]] : s; soft(p, use.map(V), use.map(N)) }
}

/** A corner turret: round drum, twisted shaft, upper drum with a crown of merlons and a spire. */
function turret(m: M, c: P2, dz: number, foot: 'cone' | 'column', tip: 'ball' | 'cross', fine: boolean, f = 1) {
  const z = (v: number) => v + dz, n = fine ? 7 : 5, L = m.L, k = (p: P2[]): P2[] => p.map(([r, h]) => [r * f, z(h)])
  if (!fine) { lathe(L, c, k([[0.15, foot === 'cone' ? 12.4 : 11], [0.97, 14], [0.95, 17], [0.53, 17.8], [0.55, 24.8], [0.8, 25.3], [0.95, 29.3], [0, 31]]), n, true); return }
  lathe(L, c, k([...(foot === 'cone' ? [[0, 12.6], [0.6, 13.25]] : [[0.68, 12.93]]) as P2[], [1.06, 13.75], [0.94, 14.05], [0.9, 16.25], [1.05, 16.4], [0.88, 16.75], [0.84, 17.35], [0.6, 17.75], [0.42, 17.9]]), n, true)
  const K = c[1] < -15 ? 10 : 6, tw: V3[][] = Array.from({ length: K + 1 }, (_, j) => Array.from({ length: 6 }, (_, i) => { const a = (i * 2 * Math.PI) / 6 - (j * 6) / K, r = f * (0.52 + (i % 2 === 0 ? 0.1 : -0.05)); return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z(17.7 + (j * 6.7) / K)] as V3 }))
  flow(L, tw)
  lathe(L, c, k([[0.4, 24.1], [0.64, 24.4], [0.8, 25.2], [0.72, 25.35], [0.72, 27.9], [0.95, 28.35], [0.95, 28.75], [0.5, 28.76]]), n, true)
  if (c[1] < -15) for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5 - Math.PI / 2, P: Plane = { o: [c[0], c[1], 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }; chip(L, P, -0.28 * f, 0.28 * f, z(28.7), z(29.2), 0.6 * f, 0.97 * f); L.quad(on(P, 0.28 * f, z(28.7), 0.6 * f), on(P, -0.28 * f, z(28.7), 0.6 * f), on(P, -0.28 * f, z(29.2), 0.6 * f), on(P, 0.28 * f, z(29.2), 0.6 * f)) }
  if (c[1] < -15) for (const i of c[0] < -20 ? [2, 3] : c[0] > 20 ? [0, 3] : [3]) { const a = (i * Math.PI) / 2, P: Plane = { o: [c[0], c[1], 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }; chip(m.I, P, -0.09, 0.09, z(26.2), z(27.5), 0.6 * f, 0.72 * f + 0.07); chip(m.I, P, -0.1, 0.1, z(14.6), z(15.8), 0.7 * f, 0.92 * f + 0.1) }
  lathe(L, c, k([[0.5, 28.7], [0.5, 29.3], [0.66, 29.35], [0.08, 30.45]]), 6)
  if (tip === 'ball') lathe(L, c, k([[0.08, 30.4], [0.27, 30.6], [0.27, 30.85], [0, 31.1]]), 7, true)
  else { box(L, c[0] - 0.09, c[0] + 0.09, c[1] - 0.09, c[1] + 0.09, z(30.3), z(31.35)); box(L, c[0] - 0.33, c[0] + 0.33, c[1] - 0.08, c[1] + 0.08, z(30.75), z(30.98)) }
  if (foot === 'column') { lathe(m.L, c, [[0.28, z(12.2)], [0.34, z(12.5)], [0.52, z(12.95)]], 8, true); lathe(m.D, c, [[0.24, z(10.9)], [0.24, z(12.25)]], 8, true); lathe(m.L, c, [[0, z(10)], [0.2, z(10.25)], [0.16, z(10.45)], [0.36, z(10.7)], [0.36, z(10.9)], [0.24, z(10.95)]], 8, true) }
}

/** The winged griffin that carries a corner turret: s = -1 left, 1 right. */
function griffin(m: M, s: number, fine: boolean) {
  const c: P2[] = [[s * (X + 0.12), Y0 - 0.12]], a = s > 0 ? -Math.PI / 4 : (-3 * Math.PI) / 4, D: P2 = [Math.cos(a), Math.sin(a)], at = (r: number, z: number): V3 => [c[0][0] + r * D[0], c[0][1] + r * D[1], z], L = m.L
  if (!fine) { lathe(L, c[0], [[0, 10], [0.5, 10.8], [0.7, 12], [0.4, 13]], 5, true); return }
  lathe(L, c[0], [[0, 9.9], [0.2, 10.1], [0.26, 10.5], [0.34, 10.55], [0.34, 10.7], [0.3, 10.75], [0.52, 11.15], [0.52, 11.25], [0, 11.27]], 8, true)
  blob(L, at(0.25, 11.75), [0.42, 0.42, 0.72], a, 0.35, 8, 4) // body
  blob(L, at(0.62, 12.35), [0.28, 0.26, 0.52], a, -0.35, 7, 4) // neck
  blob(L, at(1.0, 12.72), [0.36, 0.2, 0.2], a, -0.12, 7, 4) // head
  blob(L, at(1.28, 12.6), [0.2, 0.11, 0.1], a, -0.35, 6, 3) // beak
  for (const k of [-1, 1]) { const b = a + k * 0.5; blob(L, [c[0][0] + 0.55 * Math.cos(b), c[0][1] + 0.55 * Math.sin(b), 11.5], [0.16, 0.15, 0.42], b, 0.4, 6, 3); blob(L, [c[0][0] + 0.5 * Math.cos(a + k * 1.1), c[0][1] + 0.5 * Math.sin(a + k * 1.1), 11.45], [0.26, 0.24, 0.3], a, 0, 6, 3) }
  // wings along both walls, in three steps of feathers
  const F = pl([-X, Y0], [X, Y0]), G = s > 0 ? pl([X, Y0], [X, Y1]) : pl([-X, Y1], [-X, Y0])
  for (const [P, u0, dir] of [[F, s > 0 ? 2 * X : 0, -s], [G, s > 0 ? 0 : Y1 - Y0, s]] as [Plane, number, number][]) for (const [i, w] of ([[[0, 12.2], [0.5, 12.9], [1.35, 13.5], [1.75, 13.55], [1.15, 12.6], [0.75, 11.7], [0.15, 11.4]], [[0, 12.2], [0.45, 12.75], [1.1, 13.2], [0.85, 12.5], [0.15, 11.9]]] as P2[][]).entries()) {
    const q = w.map(([x, z]) => [u0 + dir * x, z] as P2), o = dir > 0 ? q.reverse() : q, d = 0.2 + i * 0.13, mid: P2 = [o.reduce((t, e) => t + e[0], 0) / o.length, o.reduce((t, e) => t + e[1], 0) / o.length]
    o.forEach((e, j) => { const f = o[(j + 1) % o.length]; L.tri(on(P, ...mid, d + 0.1), on(P, ...e, d), on(P, ...f, d)); L.quad(on(P, ...e, 0), on(P, ...f, 0), on(P, ...f, d), on(P, ...e, d)) })
  }
}

// strokes of the letters in a 1 x 1.4 cell
const GLYPH: Record<string, [number, number, number, number][]> = {
  Н: [[0, 0, 0, 1.4], [0.75, 0, 0.75, 1.4], [0, 0.7, 0.75, 0.7]], А: [[0, 0, 0, 1.4], [0.75, 0, 0.75, 1.4], [0, 1.35, 0.75, 1.35], [0, 0.6, 0.75, 0.6]], Ц: [[0, 0, 0, 1.4], [0.7, 0, 0.7, 1.4], [0, 0.05, 0.9, 0.05], [0.9, -0.25, 0.9, 0.1]], І: [[0.37, 0, 0.37, 1.4]], О: [[0, 0, 0, 1.4], [0.75, 0, 0.75, 1.4], [0, 0.05, 0.75, 0.05], [0, 1.35, 0.75, 1.35]],
  Л: [[0.05, 0, 0.05, 1.4], [0.75, 0, 0.75, 1.4], [0, 1.35, 0.75, 1.35]], Ь: [[0, 0, 0, 1.4], [0, 0.05, 0.7, 0.05], [0.7, 0, 0.7, 0.7], [0, 0.7, 0.7, 0.7]], И: [[0, 0, 0, 1.4], [0.75, 0, 0.75, 1.4], [0, 0.1, 0.75, 1.3]], Й: [[0, 0, 0, 1.4], [0.75, 0, 0.75, 1.4], [0, 0.1, 0.75, 1.3], [0.2, 1.65, 0.55, 1.65]], Б: [[0, 0, 0, 1.4], [0, 1.35, 0.7, 1.35], [0, 0.75, 0.7, 0.75], [0, 0.05, 0.7, 0.05], [0.7, 0, 0.7, 0.8]], К: [[0, 0, 0, 1.4], [0, 0.65, 0.7, 1.4], [0.15, 0.75, 0.75, 0]],
  '1': [[0.4, 0, 0.4, 1.4], [0.1, 1.05, 0.4, 1.35]], '9': [[0, 0.7, 0, 1.4], [0.7, 0, 0.7, 1.4], [0, 1.35, 0.7, 1.35], [0, 0.7, 0.7, 0.7], [0, 0.05, 0.7, 0.05]], '0': [[0, 0, 0, 1.4], [0.7, 0, 0.7, 1.4], [0, 0.05, 0.7, 0.05], [0, 1.35, 0.7, 1.35]], '2': [[0, 0.05, 0.7, 0.05], [0, 0, 0, 0.7], [0, 0.7, 0.7, 0.7], [0.7, 0.7, 0.7, 1.4], [0, 1.35, 0.7, 1.35]], '-': [[0.1, 0.7, 0.6, 0.7]], '5': [[0, 1.35, 0.7, 1.35], [0, 0.7, 0, 1.4], [0, 0.7, 0.7, 0.7], [0.7, 0, 0.7, 0.7], [0, 0.05, 0.7, 0.05]], '3': [[0, 1.35, 0.7, 1.35], [0.7, 0, 0.7, 1.4], [0.15, 0.7, 0.7, 0.7], [0, 0.05, 0.7, 0.05]], '4': [[0, 0.6, 0, 1.4], [0, 0.6, 0.7, 0.6], [0.7, 0, 0.7, 1.4]], ' ': [],
}
function text(p: Part, P: Plane, t: string, u: number, z: number, h: number, d: number) {
  const k = h / 1.4, step = 1.12 * k; let x = u - ([...t].length * step) / 2 + 0.17 * k
  for (const c of t) { for (const [a, b, e, f] of GLYPH[c]) stroke(p, P, [x + a * k, z + b * k], [x + e * k, z + f * k], 0.17 * k, d, d + 0.09, false); x += step }
}

/** The balustrade on the cornice: a rail on slim posts. */
function rail(m: M, a: P2, b: P2, z: number, h: number, gap: number, fine: boolean) {
  const P = pl(a, b), L = dist(a, b), t = 0.17
  for (const [z0, z1] of fine ? [[z, z + 0.25], [z + h - 0.3, z + h]] : [[z + h * 0.55, z + h]]) { crisp(m.L, P, 0, L, z0, z1, -t, t); m.L.quad(on(P, L, z0, -t), on(P, 0, z0, -t), on(P, 0, z1, -t), on(P, L, z1, -t)) }
  if (!fine) return
  const n = Math.round(L / gap), s = 0.12
  for (let i = 0; i < n; i++) { const u = ((i + 0.5) * L) / n, c: P2[] = [[u, s], [u - s, -s], [u + s, -s]], A = c.map(([x, y]) => on(P, x, z + 0.25, y)), B = c.map(([x, y]) => on(P, x, z + h - 0.3, y)), N: V3[] = [[P.n[0], P.n[1], 0], [-P.u[0] - P.n[0] * 0.5, -P.u[1] - P.n[1] * 0.5, 0], [P.u[0] - P.n[0] * 0.5, P.u[1] - P.n[1] * 0.5, 0]]; for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; soft(m.L, [A[k], A[j], B[j], B[k]], [N[k], N[j], N[j], N[k]]) } }
}

const CORN: P2[] = [[0, 25.35], [0.16, 25.42], [0.16, 25.7], [0.55, 26], [0.55, 26.25], [-0.6, 26.4]]
const FOOT: P2[] = [[0.45, -LIFT], [0.45, -0.35], [0.45, 0.08], [0.2, 0.1], [0.2, 1.2]]

/** One projection of the street front (s = -1 left with 1902-5, 1 right with 1934). */
function risalit(m: M, s: number, fine: boolean) {
  const x0 = s > 0 ? RX0 : -RX1, P = pl([x0, RY], [x0 + RX1 - RX0, RY]), L = RX1 - RX0, c = L / 2, { R, G, L: W } = m
  // battered stone foot, balcony on brackets, the tall twin window under a rose
  const round: P2[] = [[x0, Y0 + 0.5], [x0, RY], [x0 + L, RY], [x0 + L, Y0 + 0.5]]
  sweep(G, round, [[0.95, -LIFT], [0.7, 0], [0.5, 1.45], [0.14, 4.2]]); sweep(W, trim(round, 0.08), [[0.5, 1.4], [0.66, 1.5], [0.66, 1.7], [0.4, 1.85]]); sweep(W, trim(round, 0.16), [[0.1, 4.2], [0.26, 4.3], [0.26, 4.72], [0, 4.85]])
  for (const [a, b] of [[[x0, Y0 + 0.9], [x0, RY]], [[x0 + L, RY], [x0 + L, Y0 + 0.9]]] as [P2, P2][]) { const Q = pl(a, b), l = dist(a, b); R.quad(on(Q, 0, 4.2), on(Q, l, 4.2), on(Q, l, 26), on(Q, 0, 26)) }
  wall(R, P, 0, L, 4.2, 9.5, fine ? [-0.52, 0.52].map((k): Hole => ({ u: c + k, w: 0.8, sill: 4.7, top: 9.2, head: 'round', fill: m.GL, depth: 0.45, frame: { w: 0.11, out: 0.1, part: W } })) : [{ u: c, w: 1.9, sill: 4.7, top: 9.3, head: 'flat', fill: m.GL }], fine)
  wall(R, P, 0, L, 9.5, 13.4, [{ u: c, w: 1.9, sill: 9.55, top: 11.45, head: 'oval', fill: m.GL, depth: 0.35, frame: { w: 0.18, out: 0.12, part: W } }], fine, 8)
  hood(m, P, c, 10.5, 1.35, 2.05, 9.35, fine)
  if (fine) {
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 + 0.5; ring(W, P, c + 0.52 * Math.cos(a), 10.5 + 0.52 * Math.sin(a), 0.18, 0.28, -0.34, -0.22, 5) }
    for (const k of [-1.12, 0, 1.12]) lathe(W, pt(P, c + k, 0.2), [[0.17, 4.7], [0.11, 4.95], [0.11, 8.5], [0.2, 8.85], [0, 8.87]], 6, true)
    for (const k of [-1, 1]) { lump(W, P, c + k * 1.15, 4.95, 0.5, 0.9, 0.95, 1.5, 7); const q = (u: number, z: number, d: number) => on(P, c + k * 1.1 + u, z, d); for (const e of [-1, 1]) { const t: [V3, V3, V3] = [q(e * 0.2, 1.9, 0.35), q(e * 0.2, 3.3, 1.25), q(e * 0.2, 3.3, 0.2)]; e > 0 ? W.tri(t[1], t[2], t[0]) : W.tri(t[0], t[2], t[1]) } W.quad(q(-0.2, 1.9, 0.35), q(0.2, 1.9, 0.35), q(0.2, 3.3, 1.25), q(-0.2, 3.3, 1.25)) }
  }
  crisp(W, P, c - 1.65, c + 1.65, 3.3, 3.55, 0, 1.4); crisp(W, P, c - 1.5, c + 1.5, 3.55, 4.5, 0, 1.25); if (fine) { crisp(W, P, c - 1.62, c + 1.62, 4.42, 4.6, 0, 1.38); for (const k of [-0.6, 0.6]) ring(m.G, P, c + k, 4.02, 0.12, 0.3, 1.25, 1.33, 8) }
  // shields
  crisp(G, P, 0, L, 13.3, 13.55, 0, 0.14); wall(G, P, 0, L, 13.5, 15.1, [], fine); crisp(W, P, 0, L, 14.95, 15.2, 0, 0.25)
  if (fine) for (let i = 0; i < 5; i++) { const u = 1.15 + (i * (L - 2.3)) / 4; lump(W, P, u, 14.25, 0.66, 1.15, 0, 0.3, 6) }
  // upper window, iron balcony, arched window
  wall(R, P, 0, L, 15.1, 19.2, [{ u: c, w: 2, sill: 15.7, top: 18.7, head: 'flat', fill: m.GL, depth: 0.45, frame: { w: 0.3, out: 0.12, part: W } }], fine)
  wall(R, P, 0, L, 19.2, 25, [{ u: c, w: 2, sill: 19.6, top: 23, head: 'round', fill: m.GL, depth: 0.45, frame: { w: 0.22, out: 0.14, part: W } }], fine)
  hood(m, P, c, 22, 1.35, 2.1, 21.7, fine); crisp(W, P, c - 1.18, c + 1.18, 19.2, 19.42, 0, 1.05)
  if (fine) {
    for (const s of [-0.33, 0.33]) { bar(m.I, P, c + s - 0.035, c + s + 0.035, 15.7, 18.7, -0.45, -0.35); stroke(W, P, [c + s * 0.9, 19.6], [c + s * 0.9, 21.6], 0.09, -0.45, -0.3) } bar(m.I, P, c - 1, c + 1, 17.8, 17.9, -0.45, -0.34)
    for (const k of [-0.48, 0.48]) ring(W, P, c + k, 21.8, 0.26, 0.38, -0.44, -0.3, 6); ring(W, P, c, 22.45, 0.22, 0.34, -0.44, -0.3, 6); lump(W, P, c, 19.05, 0.5, 0.6, 0, 0.6, 6)
    const e: [P2, P2][] = [[pt(P, c - 1.07, 0.1), pt(P, c - 1.07, 0.98)], [pt(P, c - 1.07, 0.98), pt(P, c + 1.07, 0.98)], [pt(P, c + 1.07, 0.98), pt(P, c + 1.07, 0.1)]]
    for (const [a, b] of e) { const Q = pl(a, b), l = dist(a, b); for (const z of [19.5, 20.4]) { crisp(m.I, Q, 0, l, z, z + 0.07, -0.035, 0.035); m.I.quad(on(Q, l, z, -0.035), on(Q, 0, z, -0.035), on(Q, 0, z + 0.07, -0.035), on(Q, l, z + 0.07, -0.035)) } const n = Math.round(l / 0.25); for (let i = 0; i <= n; i++) lathe(m.I, pt(Q, (i * l) / n, 0), [[0.025, 19.5], [0.025, 20.45]], 3, true) }
  }
  // date, and the crown tower with its rose
  wall(G, P, 0, L, 25, 27.7, [], fine); crisp(W, P, 0, L, 25, 25.2, 0, 0.16); crisp(W, P, 0, L, 27.5, 27.7, 0, 0.2); if (fine) text(W, P, s < 0 ? '1902-5' : '1934', c, 26.3, 0.62, 0)
  const bx = x0 + c, w = 1.6, y0 = RY - 0.35, y1 = RY + 2.4, T = pl([bx - w, y0], [bx + w, y0])
  box(G, x0, x0 + L, RY + 0.02, y1, 26, 27.7, 'z-y-'); box(G, bx - w, bx + w, y0, y1, 27.72, 31, fine ? 'z-z+y-' : 'z-z+')
  if (fine) {
    wall(G, T, 0, 2 * w, 27.72, 31, [{ u: w, w: 1.7, sill: 28.45, top: 30.15, head: 'oval', fill: m.D, depth: 0.25, frame: { w: 0.24, out: 0.14, part: W } }], true, 8)
    G.quad(on(T, 0, 27.72, -0.35), on(T, 2 * w, 27.72, -0.35), on(T, 2 * w, 27.72, 0), on(T, 0, 27.72, 0))
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 + 0.5; ring(W, T, w + 0.47 * Math.cos(a), 29.3 + 0.47 * Math.sin(a), 0.15, 0.25, -0.24, -0.06, 5) }
    for (const k of [-1, 1]) { column(m, T, w + k * 1.3, 0.12, 0.16, 28.1, 30.9, 0.4, true, 6); chip(W, T, w + k * 1.3 - 0.23, w + k * 1.3 + 0.23, 27.95, 28.12, -0.1, 0.39); lump(W, T, w + k * 1.22, 27.5, 0.56, 1.3, 0.05, 0.5, 6) }
  } else ring(W, T, w, 29.3, 0.35, 1.05, 0, 0.1, 6)
  box(W, bx - w - 0.15, bx + w + 0.15, y0 - 0.2, y1 + 0.15, 30.9, 31.15)
  const step = (a: P2, b: P2) => { const Q = pl(a, b), l = dist(a, b); crisp(W, Q, 0, l, 31.15, 31.5, -0.3, 0); W.quad(on(Q, l, 31.15, -0.3), on(Q, 0, 31.15, -0.3), on(Q, 0, 31.5, -0.3), on(Q, l, 31.5, -0.3)); if (fine && a[1] <= b[1] + 0.1 && !(a[1] > RY + 1 && b[1] > RY + 1)) for (let i = 0; i < 4; i++) { const u = 0.55 + (i * (l - 1.1)) / 3; crisp(W, Q, u - 0.2, u + 0.2, 31.5, 31.95, -0.3, 0); W.quad(on(Q, u + 0.2, 31.5, -0.3), on(Q, u - 0.2, 31.5, -0.3), on(Q, u - 0.2, 31.95, -0.3), on(Q, u + 0.2, 31.95, -0.3)) } }
  const k: P2[] = [[bx - w, y0], [bx + w, y0], [bx + w, y1], [bx - w, y1]]; if (!fine) box(W, bx - w, bx + w, y0, y1, 31.15, 31.8, 'z-'); for (let i = 0; i < 4; i++) { if (fine) step(k[i], k[(i + 1) % 4]); lathe(W, k[i], fine ? [[0.26, 31.1], [0.26, 31.9], [0.38, 32.05], [0.14, 32.55], [0, 33.1]] : [[0.34, 31.1], [0.34, 32], [0, 33.1]], fine ? 5 : 4) }
  for (const u of [0.15, L - 0.15]) turret(m, pt(P, u, 0.15), -0.45, 'column', 'cross', fine, 0.8)
}

/** Shades facets that meet at less than 37 degrees as one surface: round arches and drums look rounder and their corners are stored once. */
function ease(parts: Set<Part>) {
  const C = Math.cos((37 * Math.PI) / 180)
  for (const p of parts) {
    const at = new Map<string, number[]>()
    for (let i = 0; i < p.pos.length; i += 3) { const k = [0, 1, 2].map((j) => Math.round(p.pos[i + j] * 1e3)).join(); (at.get(k) ?? at.set(k, []).get(k)!).push(i) }
    for (const list of at.values()) {
      const groups: { n: number[]; sum: number[]; at: number[] }[] = []
      for (const i of list) {
        const l = Math.hypot(p.nrm[i], p.nrm[i + 1], p.nrm[i + 2]) || 1, n = [0, 1, 2].map((j) => p.nrm[i + j] / l), g = groups.find((g) => g.n[0] * n[0] + g.n[1] * n[1] + g.n[2] * n[2] > C)
        if (g) { g.at.push(i); n.forEach((x, j) => (g.sum[j] += x)) } else groups.push({ n, sum: [...n], at: [i] })
      }
      for (const g of groups) { const l = Math.hypot(...g.sum); for (const i of g.at) g.sum.forEach((x, j) => (p.nrm[i + j] = x / l)) }
    }
  }
}

export function bank(fine: boolean): { part: Part; material: MaterialSpec }[] {
  const m = parts(fine), { R, G, L: W } = m

  // ---- street front: two wings of five bays, the projections, three bays over the portico
  for (const s of [-1, 1]) {
    const a: P2 = s < 0 ? [-X, Y0] : [RX1 - 0.1, Y0], b: P2 = s < 0 ? [-RX1 + 0.1, Y0] : [X, Y0], P = pl(a, b), L = dist(a, b), us = WING.map((x) => s * x - a[0]).sort((p, q) => p - q)
    front(m, P, L, us, PITCH, fine, { ends: s < 0 ? [0, L - 0.06] : [0.06, L] }); risalit(m, s, fine)
    const A: P2 = s < 0 ? [-X, Y1] : [X, Y0], E: P2 = s < 0 ? [-X, Y0] : [X, Y1], Q = pl(A, E), l = dist(A, E); front(m, Q, l, [0, 1, 2, 3].map((i) => 3.45 + (i * (l - 6.9)) / 3), 4.3, fine, { side: true, sill: s < 0 ? 2.3 : 2.6, ends: s < 0 ? [0.08, l] : [0, l - 0.08] })
    if (s < 0) G.quad(on(Q, 0, -1, -0.1), on(Q, 0.5, -1, -0.1), on(Q, 0.5, 2.6, -0.1), on(Q, 0, 2.6, -0.1)) // behind the drawn-in start of the bands
    // foot of the walls with two light ledges
    const foot: P2[] = s < 0 ? [[-X, Y1], [-X, Y0], [-RX1, Y0]] : [[RX1, Y0], [X, Y0], [X, Y1]]
    if (s < 0) { sweep(G, foot, FOOT); sweep(W, trim(foot, 0.08), [[0.45, -0.4], [0.62, -0.3], [0.62, -0.05], [0.2, 0.12]]); sweep(W, trim(foot, 0.16), [[0.2, 1.15], [0.48, 1.28], [0.48, 1.52], [0, 1.75]]) }
    else { // the drawn ground stands higher here: no lower ledge on the front, a plain foot along the side
      const f: P2[] = [foot[0], foot[1], [X, Y0 + 1.4]]; sweep(G, f, [[0.2, -LIFT], [0.2, 1.2], [0, 1.25]]); sweep(W, trim(f, 0.08), [[0.2, 1.15], [0.48, 1.28], [0.48, 1.52], [0, 1.75]]); G.quad([X, Y0, -LIFT], [X, Y1, -LIFT], [X, Y1, 1.7], [X, Y0, 1.7])
    }
    if (fine && s < 0) { const F = pl(...(s < 0 ? [[-X, Y0], [-RX1 - 0.7, Y0]] : [[RX1 + 0.7, Y0], [X, Y0]]) as [P2, P2]), lf = X - RX1 - 0.7; for (let i = 0; i < 14; i++) bar(W, F, ((i + 0.5) * lf) / 14 - 0.06, ((i + 0.5) * lf) / 14 + 0.06, 0.1, 1.2, 0.2, 0.27) }
    sweep(W, s < 0 ? [[-X, Y1 - 0.08], [-X, Y0], [-RX1 + 0.1, Y0]] : [[RX1 - 0.1, Y0], [X, Y0], [X, Y1 - 0.08]], fine ? CORN : [CORN[0], CORN[3], CORN[4], CORN[5]])
    for (const c of [[s * (X + 0.05), Y0 - 0.05], [s * (X + 0.05), Y1 + 0.05]] as P2[]) { turret(m, c, 0, 'cone', 'ball', fine, 0.9); if (fine || c[1] < -20) { if (c[1] < -20) griffin(m, s, fine); else if (!fine) lathe(W, c, [[0, 12.1], [0.3, 12.5], [0.5, 13]], 8, true) } }
    const i = 0.15; rail(m, s < 0 ? [-X + 1, Y0 + i] : [RX1 + 0.6, Y0 + i], s < 0 ? [-RX1 - 0.6, Y0 + i] : [X - 1, Y0 + i], 26.35, 1.85, 0.85, fine)
    rail(m, s < 0 ? [-X + i, Y1 - 1] : [X - i, Y0 + 1], s < 0 ? [-X + i, Y0 + 1] : [X - i, Y1 - 1], 26.35, 1.85, 1, fine)
    for (const [x, y] of [[X - 0.9, Y0 + 0.2], [X - 0.2, Y0 + 0.9], [X - 0.2, Y1 - 0.9]]) box(m.G, s * x - 0.35, s * x + 0.35, y - 0.35, y + 0.35, 26.3, 28.3, 'z-')
  }
  {
    const P = pl([-RX0 - 0.1, CYF], [RX0 + 0.1, CYF]), L = 2 * RX0 + 0.2, c = L / 2
    front(m, P, L, [c - 3.25, c, c + 3.25], 3.25, fine, { ground: false, tracery: false, ends: [0.6, L - 0.6] }); for (const u of [0, L - 0.6]) { G.quad(on(P, u, 13.4), on(P, u + 0.6, 13.4), on(P, u + 0.6, 15.3), on(P, u, 15.3)); G.quad(on(P, u, 15.3), on(P, u + 0.6, 15.3), on(P, u + 0.6, 15.3, -0.75), on(P, u, 15.3, -0.75)) }
    sweep(W, [pt(P, 0, 0), pt(P, L, 0)], CORN); box(G, -RX0 - 0.03, RX0 + 0.03, CYF + 0.1, CYF + 0.5, 26.3, 28, 'z-z+'); crisp(W, P, 0, L, 27.95, 28.2, -0.6, 0.12)
    if (fine) { text(W, P, 'НАЦІОНАЛЬНИЙ БАНК', c, 26.8, 0.62, -0.1); const n = 17; for (let i = 0; i < n; i++) { const u = 0.9 + (i * (L - 1.8)) / (n - 1); chip(W, P, u - 0.2, u + 0.2, 28.18, 28.6, -0.45, 0); W.quad(on(P, u + 0.2, 28.18, -0.45), on(P, u - 0.2, 28.18, -0.45), on(P, u - 0.2, 28.6, -0.45), on(P, u + 0.2, 28.6, -0.45)) } W.quad(on(P, L, 27.95, -0.6), on(P, 0, 27.95, -0.6), on(P, 0, 28.2, -0.6), on(P, L, 28.2, -0.6)) }
    // ---- the portico: three arches to the street, one to each side, a terrace on top
    const px = 5.35, py = -35.6, yb = CYF, zs = 3.7, zt = 6.1, F = pl([-px, py], [px, py]), S1 = pl([-px, yb], [-px, py]), S2 = pl([px, py], [px, yb]), ls = yb - py
    for (const [Q, l, hs] of [[F, 2 * px, [px - 3.25, px, px + 3.25].map((u) => ({ u, r: 1.24 }))], [S1, ls, [{ u: ls / 2, r: 1.7 }]], [S2, ls, [{ u: ls / 2, r: 1.7 }]]] as [Plane, number, { u: number; r: number }[]][]) {
      const spandrel = fine ? R : G
      if (fine) arcade(spandrel, Q, l, hs, zs, zs, zt, 0.7, 7); if (fine) arcade(spandrel, { o: on(Q, l, 0, -0.7), u: [-Q.u[0], -Q.u[1], 0], n: [-Q.n[0], -Q.n[1], 0] }, l, hs.map((h) => ({ u: l - h.u, r: h.r })).reverse(), zs, zs, zt, 0, 7); else wall(spandrel, Q, 0, l, zs, zt, hs.map((h): Hole => ({ u: h.u, w: h.r * 2, sill: zs, top: zs + h.r, head: 'round', fill: m.D })), false)
      for (const h of hs) { hood(m, Q, h.u, zs, h.r, h.r + (h.r > 1.5 ? 0.55 : 0.4), zs, fine, m.G); }
      if (fine) for (const u of hs.length > 1 ? [px - 1.625, px + 1.625] : []) lump(W, Q, u, 5.45, 0.75, 0.95, 0, 0.3, 7)
    }
    for (const [x, y] of [-4.9, -1.625, 1.625, 4.9].map((x) => [x, py + 0.45]).concat([[-4.9, yb - 0.55], [4.9, yb - 0.55]])) {
      const c: P2 = [x, y], sq = (h: number, z: number): V3[] => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]]
      W.loft([sq(0.62, -LIFT), sq(0.62, 0.5), sq(0.5, 0.95), sq(0.5, 1.3)]); W.cap(sq(0.5, 1.3), true)
      if (fine) { for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) lathe(m.D, [x + i * 0.2, y + j * 0.2], [[0.22, 1.3], [0.22, 2.9]], 6, true); lathe(W, c, [[0.5, 1.3], [0.48, 1.5], [0.4, 1.55]], 8, true); lathe(W, c, [[0.42, 2.8], [0.5, 2.9], [0.46, 3.05], [0.66, 3.43]], 8, true) } else lathe(m.D, c, [[0.42, 1.3], [0.42, 2.9]], 5, true)
      box(W, x - 0.6, x + 0.6, y - 0.6, y + 0.6, fine ? 3.42 : 2.9, zs)
    }
    const ring3: P2[] = [[-px, yb], [-px, py], [px, py], [px, yb]]; sweep(W, ring3, fine ? [[0, 5.95], [0.14, 6], [0.14, 6.2], [0.5, 6.4], [0.5, 6.6], [-0.5, 6.66]] : [[0, 5.95], [0.5, 6.4], [0.5, 6.6], [-0.5, 6.66]])
    G.quad([-px, py, 6.6], [px, py, 6.6], [px, yb, 6.6], [-px, yb, 6.6]); W.quad([-px, yb, 5.98], [px, yb, 5.98], [px, py, 5.98], [-px, py, 5.98])
    for (const [a, b] of [[[-px, yb - 0.1], [-px, py]], [[-px, py], [px, py]], [[px, py], [px, yb - 0.1]]] as [P2, P2][]) rail(m, a, b, 6.62, 1.15, 0.55, fine)
    for (const [x, y] of [[-px, py], [-1.75, py], [1.75, py], [px, py], [-px, yb - 1.1], [px, yb - 1.1]]) { box(W, x - 0.38, x + 0.38, y - 0.38, y + 0.38, 6.6, 7.85, 'z-z+'); box(W, x - 0.46, x + 0.46, y - 0.46, y + 0.46, 7.85, 8.02) }
    // doors at the back of the porch, its floor and lamps
    box(G, -px + 0.4, px - 0.4, py + 0.4, yb, -LIFT, 0.16, 'z-y+')
    wall(G, P, 0, L, 0.1, 6.2, [-3.25, 0, 3.25].map((u): Hole => ({ u: c + u, w: 2, sill: 0.16, top: 4.5, head: 'round', fill: fine ? m.I : m.D, depth: 0.35, frame: { w: 0.3, out: 0.12, part: W } })), fine); G.quad(on(P, 0, -LIFT), on(P, L, -LIFT), on(P, L, 0.1), on(P, 0, 0.1))
    if (fine) for (const u of [-3.25, 0, 3.25]) { for (const k of [-0.5, 0.5]) for (const [a, b] of [[0.5, 1.5], [1.8, 2.9]]) chip(m.D, P, c + u + k - 0.34, c + u + k + 0.34, a, b, -0.35, -0.27); crisp(W, P, c + u - 1, c + u + 1, 3.3, 3.48, -0.35, -0.1) ; lathe(m.FL, [u, (py + yb) / 2], [[0, 4.75], [0.2, 4.95], [0.2, 5.15], [0.06, 5.35]], 6, true); lathe(m.I, [u, (py + yb) / 2], [[0.05, 5.3], [0.05, 5.98]], 4, true) }
    // clock on its iron arm at the right corner of the porch
    const K = pl([1.9, py - 0.95], [3.1, py - 0.95]); if (fine) { lathe(m.I, [2.05, py - 0.6], [[0.05, 5.2], [0.05, 6.2]], 4, true); box(m.I, 2, 2.1, py - 1, py, 6.02, 6.14); const r = 0.5, z = 4.9, n = 14, f = circle(0.15, z, r, n), q = (i: number, d: number) => on(K, ...f[i % n], d); for (let i = 0; i < n; i++) { m.L.tri(on(K, 0.15, z, 0.1), q(i, 0.1), q(i + 1, 0.1)); m.L.tri(on(K, 0.15, z, -0.12), q(i + 1, -0.12), q(i, -0.12)); m.I.quad(q(i, -0.12), q(i + 1, -0.12), q(i + 1, 0.1), q(i, 0.1)) } stroke(m.I, K, [0.15, z], [0.15, z + 0.38], 0.05, 0.1, 0.16); stroke(m.I, K, [0.15, z], [0.38, z - 0.1], 0.06, 0.1, 0.16) }
  }

  // ---- the plainer wings behind
  const [mx0, mx1, my0, my1] = MID, faces: [P2, P2, number, boolean][] = [
    [[X, Y1], [mx1, Y1], 5, false], [[mx0, Y1], [-X, Y1], 2, false], [[mx1, my0], [mx1, my1], 7, false], [[mx0, my1], [mx0, my0], 7, false], [[mx1, my1], REAR[0], 2, false], [REAR[11], [mx0, my1], 1, false],
    [REAR[0], REAR[1], 3, false], [REAR[1], REAR[2], 2, true], [REAR[2], REAR[3], 0, false], [REAR[3], REAR[4], 1, true], [REAR[4], REAR[5], 0, false], [REAR[5], REAR[6], 3, true], [REAR[6], REAR[7], 0, false], [REAR[7], REAR[8], 1, true], [REAR[8], REAR[9], 0, false], [REAR[9], REAR[10], 4, true], [REAR[10], REAR[11], 3, false]]
  for (const [i, [a, b, n, base]] of faces.entries()) { const L = dist(a, b); rear(m, pl(a, b), L, n, fine, base, n ? undefined : [], i < 6, i ? 2.3 : 2.8) }
  const eave: P2[] = [[0, 26.1], [0.2, 26.2], [0.2, 26.45], [0.5, 26.65], [0.5, 26.85], [0, 26.9]]
  const edge = trim([[X, Y1], [mx1, Y1], [mx1, my1], ...REAR, [mx0, my1], [mx0, Y1], [-X, Y1]], 0.1)
  sweep(m.BG, edge, fine ? eave : [eave[0], eave[4], eave[5]]); sweep(m.BG, edge, fine ? [[0, 13.7], [0.25, 13.9], [0.5, 14.5], [0.5, 14.75], [0, 14.95]] : [[0, 13.7], [0.5, 14.6], [0, 14.95]]); if (fine) sweep(m.BG, edge, [[0, 6.8], [0.25, 7.05], [0, 7.2]])
  sweep(m.BG, trim([...REAR, [mx0, my1], [mx0, Y1], [-X, Y1]], 0.1), fine ? [[0, 0.1], [0.3, 0.25], [0.12, 0.55], [0.12, 1.3], [0.35, 1.45], [0, 1.7]] : [[0, 0.1], [0.35, 1.45], [0, 1.7]]) // the drawn ground stands over this foot on the right

  // ---- roofs, chimneys and the two lantern towers
  const hip = (a: P2[], z0: number, r: [V3, V3]) => { const o = a.map((c) => [...c, z0] as V3); m.RF.tri(o[3], o[0], r[0]); m.RF.quad(o[0], o[1], r[1], r[0]); m.RF.tri(o[1], o[2], r[1]); m.RF.quad(o[2], o[3], r[0], r[1]) }
  hip([[-X + 0.6, Y0 + 0.6], [X - 0.6, Y0 + 0.6], [X - 0.6, Y1 - 0.02], [-X + 0.6, Y1 - 0.02]], 26.4, [[-23.5, -19.75, 30.8], [23.5, -19.75, 30.8]])
  G.quad([-RX0 - 0.3, CYF + 0.05, 26.37], [RX0 + 0.3, CYF + 0.05, 26.37], [RX0 + 0.3, Y0 + 0.9, 26.37], [-RX0 - 0.3, Y0 + 0.9, 26.37]) // the gutter behind the lettered parapet
  const g = 0.5, mid = (mx0 + mx1) / 2, zr = 30.2, zb = 26.84
  m.RF.quad([mx1 + g, my0 - 1.15, zb], [mx1 + g, my1 + 7.9, zb], [mid, my1 + 7.9, zr], [mid, my0 - 9, zr]); m.RF.quad([mx0 - g, my1 + 7.9, zb], [mx0 - g, my0 - 1.15, zb], [mid, my0 - 9, zr], [mid, my1 + 7.9, zr])
  for (const s of [-1, 1]) { const x = s > 0 ? mx1 + g : mx0 - g, a: V3 = [x, Y1 + 0.12, 26.3], b: V3 = [x, Y1 + 0.12, zb], c: V3 = [x, my0 - 1.15, zb]; s > 0 ? m.BG.tri(a, b, c) : m.BG.tri(a, c, b) } // under the eave where the middle wing's roof runs into the front one
  for (const [a, b] of [[-X + 0.1, mx0 - 0.3], [mx1 + 0.3, X - 0.1]]) m.BG.quad([a, Y1, 26.3], [b, Y1, 26.3], [b, Y1, 26.9], [a, Y1, 26.9]) // back of the eave over the front roof
  hip([[-30.9, 21.8], [22.3, 21.8], [22.3, 38.5], [-30.9, 38.5]], zb, [[-22.5, 30.15, 30.3], [14, 30.15, 30.3]])
  m.RF.quad([13.2, 38.4, zb], [13.2, 42.3, zb], [-13.1, 42.3, zb], [-13.1, 38.4, zb]); m.RF.quad([-13.1, 42.3, zb], [-8, 34, 28.5], [8, 34, 28.5], [13.2, 42.3, zb]); m.RF.tri([8, 34, 28.5], [13.2, 36, zb], [13.2, 42.3, zb]); m.RF.tri([-8, 34, 28.5], [-13.1, 42.3, zb], [-13.1, 36, zb]); m.RF.quad([6.9, 42, zb], [6.9, 43, zb], [-6.9, 43, zb], [-6.9, 42, zb])
  for (const [x, y] of [[-21.3, -3.5], [-21.3, 27]]) {
    const c: P2 = [x, y], n = fine ? 8 : 6; lathe(m.BG, c, [[1.95, 26], [1.95, 29.2], [2.1, 29.3], [2.1, 29.5], [1.5, 29.52]], n); lathe(m.BR, c, [[1.5, 29.5], [1.5, 32]], n)
    if (fine) for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, e = a + Math.PI / 8, P: Plane = { o: [x, y, 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }; lathe(W, [x + 1.82 * Math.cos(e), y + 1.82 * Math.sin(e)], [[0.2, 29.5], [0.17, 31.7], [0.19, 32]], 6, true); m.GL.quad(on(P, -0.34, 29.9, 1.46), on(P, 0.34, 29.9, 1.46), on(P, 0.34, 31.6, 1.46), on(P, -0.34, 31.6, 1.46)) } else lathe(W, c, [[1.9, 29.5], [1.9, 32]], 6)
    lathe(W, c, [[1.35, 32], [2.02, 32], [2.02, 32.5], [2.35, 32.75], [2.35, 32.95], [2.3, 32.96]], n); lathe(m.RF, c, [[2.31, 32.94], [0, 34.7]], n)
  }
  if (fine) for (const [x, y] of [[-14, 30], [2, 30.5], [9, 8], [-12, 12], [-3, -12]]) { box(m.BR, x - 0.45, x + 0.45, y - 0.7, y + 0.7, 27, 31.6, 'z-z+'); box(m.BR, x - 0.55, x + 0.55, y - 0.8, y + 0.8, 31.6, 31.9) }

  raise([...new Set(Object.values(m))], LIFT)
  ease(new Set(Object.values(m)))
  const wash = (k: number) => (p: V3, n: V3) => (p[1] < -27 && p[2] > LIFT - 0.5 && n[1] < 0.5 ? k * (n[1] < -0.3 ? 1 : 0.55) : 0)
  const mats: Record<keyof M, MaterialSpec> = { R: { ...RED, floodlight: wash(0.5) }, BR: BRICK, G: { ...GREY, floodlight: wash(0.85) }, L: { ...LIGHT, floodlight: wash(1) }, BG: BEIGE, D: DARK, GL: GLASS, RF: ROOF, I: IRON, FL: finish(FLOODLIGHT.name, FLOODLIGHT.color, FLOODLIGHT.roughness) }, seen = new Set<Part>()
  return (Object.keys(mats) as (keyof M)[]).filter((k) => !seen.has(m[k]) && seen.add(m[k])).map((k) => ({ part: m[k], material: mats[k] }))
}

if (import.meta.main) for (const fine of [false, true]) {
  const used = bank(fine).filter((p) => p.part.triangles), tris = () => used.reduce((t, p) => t + p.part.triangles, 0), id = 'kyiv-national-bank'
  const n = closeUp(used, roomFor(tris(), fine ? 39950 : 6400, writeGlb(id, used).length, fine ? 1.56e6 : 255800)), glb = writeGlb('National Bank of Ukraine, Kyiv', used)
  writeFileSync(join(import.meta.dir, `../models/${id}${fine ? '.detail' : ''}.glb`), glb)
  console.log(`${id} ${fine ? 'detail' : 'low'}: ${tris()} triangles (${n} closing), ${(glb.length / 1024).toFixed(0)} KB, ${used.length} materials`)
}
