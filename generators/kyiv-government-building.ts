/**
 * Government Building, Kyiv (Ivan Fomin and Pavel Abrosimov, 1936-38): the concave seat of the Cabinet of Ministers, fourteen giant
 * columns with cast-metal capitals over a dark granite base, two tall end blocks, two corner pavilions and two long wings.
 * Coarse and detail model from one set of measures.
 *
 * SOURCES. Outline: OpenStreetMap ways 963009179, 963009177, 963009178, 62805184, 62805187 and 161051076 (the hall in the court), and
 * way 161050543, the Ministry of Finance at Sadova street 4: its facade, cornice and attic run on from the left wing without a joint,
 * so both stand in one model. History and materials: https://uk.wikipedia.org/wiki/Будинок_Уряду_України
 * Photos (Wikimedia Commons). Two cameras solved together, 2-10 pixels off at 1920 px width:
 *  - "Кабінет Міністрів України 01" and "... 02", KyivMax, 2021, CC BY-SA 4.0 (from above: front left and street side; front)
 *  - "Національний Банк України", KyivMax, 2021, CC BY-SA 4.0 (upper rear, behind the bank; a looser fit, good to about 1 m)
 *  - "Pechersk 28 09 13 151", "153" and "306", Wadco2, 2013, CC BY-SA 3.0 (right corner; garden wing and base; Sadova street)
 *  - "Грушевського Михайла 12-2", Сарапулов, 2014, CC BY-SA 4.0 (end of the garden wing)
 *  - "Кабмін центр фото", Ольжич Мушинський, 2018, CC BY-SA 4.0 (columns, belts and main door)
 *
 * MEASURED in those photos, metres over the doorstep, good to about 0.3 m: ledge of the base 10.0, lower entablature 31.5-33, lower attic
 * 36.4, capitals 37.0-40.4, main cornice 46.6, attic 51.3, obelisks 60.3; window rows, columns, piers and bays of the front and the street
 * side. Published: 58 m to the roof and 67 m to the tips, counted from the lowest ground, which fits. ESTIMATED: depth of mouldings,
 * bays of the rear (stair shafts and paired windows drawn evenly), roof slopes, step of the right pavilion's side front (OSM draws a
 * canopy with it; taken from the left). NOT SEEN, kept plain: the lower floors of the rear and the courts, the hall in the
 * court (height invented), the rear end of both wings (three window axes on the right one invented).
 * LEFT OUT: the broad steps of the forecourt (the drawn ground covers them), aerial masts, air conditioners, drainpipes, lamps,
 * fences, the side door with its canopy on the garden side (it would hang over the drawn ground).
 *
 * STATE. A missile strike on 7 September 2025 burnt the roof and upper floors at the right end of the curve; repairs were reported in
 * their final stage in December 2026 (https://mind.ua/news/20313534-budivlyu-kabminu-pislya-rosijskogo-udaru-vidnovlyuyut-koshtom-govarda-baffeta-sviridenko).
 * No photo of the repaired building was found, so the model shows the lasting form as of 2021, without damage.
 *
 * GROUND. The hill falls from Sadova street (left) to the garden (right); the map's terrain (Mapterhorn) drops 15 m over the plan, more
 * than the photos show. z = 0 below is the doorstep of the forecourt; LIFT puts it 8.6 m over the lowest drawn ground, so that the doors
 * are not buried. The polished plinth runs straight down to y = 0 and stands about 4-5 m higher than in reality on the garden side.
 * No night photo was found: no window glows.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block as crisp, box, lathe, on, plane, raise, type Plane } from './kyiv-saint-sophia-cathedral'
import { band, circle, lump, offset, prism, soft, sweep, type P2 } from './kyiv-st-andrews-church'

const LIFT = 8.6 // the doorstep of the forecourt over y = 0 (see the header)

const WHITE = finish('plaster-white', 0xe9e8e4, 0.9), GREY = finish('stone-grey', 0x8f8f92, 0.9), GRANITE = finish('granite-dark', 0x4a4346, 0.85), BRONZE = finish('cast-bronze', 0x8a7557, 0.6), GLASS = finish('pane-glass', 0x59646c, 0.35), ROOF = finish('roof-zinc', 0xb9bec2, 0.6)
const OCHRE = finish('frame-ochre', 0xc79a4b, 0.7), OAK = finish('door-oak', 0xb9731f, 0.6), POLISHED = finish('granite-polished', 0x35302f, 0.35), IRON = finish('iron-dark', 0x2f3236, 0.6), BLUE = finish('flag-blue', 0x2460b4, 0.8), YELLOW = finish('flag-yellow', 0xf4cf2c, 0.8)

type M = { W: Part; G: Part; B: Part; C: Part; GL: Part; R: Part; O: Part; D: Part; P: Part; I: Part; FB: Part; FY: Part }
const parts = (fine: boolean): M => { const q = () => new Part(), W = q(), G = q(), B = q(), C = q(), GL = q(), R = q(); return fine ? { W, G, B, C, GL, R, O: q(), D: q(), P: q(), I: q(), FB: q(), FY: q() } : { W, G, B, C, GL, R, O: C, D: C, P: B, I: B, FB: new Part(), FY: new Part() } }

// ---------------------------------------------------------------------------- heights over the doorstep of the forecourt

const H = 2.55, ROWS = [13.2, 17.6, 22, 26.4, 30.8, 35.2, 39.7, 44.3].map((t) => [t - H, t] as P2) // windows over the ledge
const B1: P2 = [6.5, 8.6], B2: P2 = [2, 4.6], B3: P2 = [-2.2, 0] // windows of the granite base
const LEDGE = 10, LOWER = 31.5 // foot of the entablature of the lower wings
const STEP: P2[] = [[0, 9.2], [0.12, 9.28], [0.12, 9.5], [0.42, 9.66], [0.42, 9.9], [0.36, LEDGE], [-2.4, LEDGE]]
const ENT: P2[] = [[0, LOWER], [0.16, 31.6], [0.16, 32], [0.68, 32.55], [0.72, 32.9], [-0.25, 33.05]]
const ATTIC: P2[] = [[-0.25, 33], [-0.25, 35.75], [0.2, 36.05], [0.2, 36.4], [-0.7, 36.4], [-0.7, 35.3]]
const BELT: P2[] = [[0, 31.9], [0.16, 31.98], [0.16, 32.3], [0.45, 32.55], [0.45, 32.8], [0, 32.95]]
const UPPER: P2[] = [[0, 40.4], [0.12, 40.46], [0.12, 40.8], [0.42, 41.1], [0.42, 41.42], [0, 41.7]]
const CORNICE: P2[] = [[0, 44.85], [0.35, 45.1], [0.35, 45.5], [1.1, 46.25], [1.1, 46.55], [-0.2, 46.75]]
const TOP: P2[] = [[-0.2, 46.7], [-0.2, 50.45], [0.15, 50.7], [0.6, 50.96], [0.6, 51.3], [-0.8, 51.3], [-0.8, 50.2]]
const slim = (p: P2[]): P2[] => { const o = Math.max(...p.map((e) => e[0])), k = p.findIndex((e) => e[0] === o); return [p[0], [o, p[k][1]], ...p.slice(k + 1)] }

// ---------------------------------------------------------------------------- plan (x to the right seen from the front, y to the rear)

const CY = -53.4, D2 = Math.PI / 180, PITCH = 7.02
const polar = (r: number, a: number): P2 => [r * Math.sin(a * D2), CY + r * Math.cos(a * D2)]
const COLS = Array.from({ length: 14 }, (_, i) => (i - 6.5) * PITCH) // the fourteen columns, degrees from the axis
const R0 = 49.2, RB = 47.9, RR = 65.4
const FOLD: P2 = [40.6, -25.9], TX = 63.3, TY = -7.7
const FRONT: P2[] = COLS.map((a) => polar(R0, a))
// rear: a glazed stair on the axis, four bays, a stair, five bays on either side
const REAR: { a: number; stair: boolean }[] = []
{ let a = 46; const add = (w: number, stair: boolean) => { REAR.push({ a, stair }); a -= w }
  for (let i = 0; i < 5; i++) add(4.64, false); add(3.2, true); for (let i = 0; i < 4; i++) add(4.5, false); add(3.2, true); for (let i = 0; i < 4; i++) add(4.5, false); add(3.2, true); for (let i = 0; i < 5; i++) add(4.64, false); REAR.push({ a, stair: false }) }
const BACK = REAR.map((e) => polar(RR, e.a))
const tall = (fine: boolean): P2[] => [[-TX, FOLD[1]], [-FOLD[0], FOLD[1]], ...FRONT, FOLD, [TX, FOLD[1]], [TX, TY], ...(fine ? BACK : BACK.filter((_, i) => i % 3 === 0)), [-TX, TY]]

const PX0 = 49.65, PX1 = 70.9, PY = -35, SX = 72.2, SY0 = -26.5, SY1 = -5, IN = -31.7 // corner pavilions; IN is the wall behind the columns
const RIGHT: P2[] = [[PX0, -25.9], [PX0, PY], [PX1, PY], [PX1, SY0], [SX, SY0], [SX, SY1], [69.2, SY1], [79.86, 54.8], [63.89, 57.66], [52, -9.1]]
const LEFT: P2[] = [[-53.2, -9.1], [-53.2, 52.5], [-49.9, 52.5], [-49.9, 76.2], [-52.9, 76.2], [-52.9, 90.9], [-72, 90.9], [-72, 69.9], [-68.4, 69.9], [-68.4, SY1], [-SX, SY1], [-SX, SY0], [-PX1, SY0], [-PX1, PY], [-PX0, PY], [-PX0, -25.9]]
const HALL: P2[] = [[8.4, 17.8], [11.7, 21.2], [11.6, 40], [7.6, 44], [-9.2, 43.9], [-12.7, 40.4], [-12.7, 21.3], [-9.1, 17.7]]

// ---------------------------------------------------------------------------- tools

const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const pl = (a: P2, b: P2): Plane => plane([a[0], a[1], 0], [b[0], b[1], 0])
const pt = (P: Plane, u: number, d: number): P2 => { const v = on(P, u, 0, d); return [v[0], v[1]] }

/** Rock-faced courses on a flat panel: each course shaded as a cushion. */
function courses(p: Part, P: Plane, a: number, b: number, z0: number, z1: number, n: number) {
  for (let k = 0; k < n; k++) { const z = z0 + ((z1 - z0) * k) / n, y = z0 + ((z1 - z0) * (k + 1)) / n, N = (t: number): V3 => [P.n[0], P.n[1], t]; soft(p, [on(P, a, z), on(P, b, z), on(P, b, y), on(P, a, y)], [N(-0.8), N(-0.8), N(0.8), N(0.8)]) }
}

/** A flat lid over any simple counter-clockwise outline. */
function lid(p: Part, ring: P2[], z: number) {
  const ar = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), q = [...ring]
  while (q.length > 2) {
    let hit = -1
    for (let i = 0; i < q.length && hit < 0; i++) { const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length]; if (ar(a, b, c) > 1e-9 && !q.some((t) => t !== a && t !== b && t !== c && ar(a, b, t) > -1e-9 && ar(b, c, t) > -1e-9 && ar(c, a, t) > -1e-9)) hit = i }
    if (hit < 0) { q.splice(0, 1); continue }
    const a = q[(hit + q.length - 1) % q.length], b = q[hit], c = q[(hit + 1) % q.length]
    p.tri([...a, z] as V3, [...b, z] as V3, [...c, z] as V3); q.splice(hit, 1)
  }
}

/** Rough cushion courses over a path in plan; `round` shades a column smoothly round its axis, `ends` closes the sides of a flat panel. */
function rust(p: Part, path: P2[], z0: number, z1: number, n: number, bulge: number, fine: boolean, round?: P2, ends = false) {
  const unit = (a: P2, b: P2): P2 => { const l = dist(a, b) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }, out = offset(path, bulge, false)
  if (!fine) { const mid = ends ? path : offset(path, bulge * 0.7, false); for (let i = 0; i + 1 < path.length; i++) p.quad([...mid[i], z0] as V3, [...mid[i + 1], z0] as V3, [...mid[i + 1], z1] as V3, [...mid[i], z1] as V3); return }
  const h = (z1 - z0) / n, rad = (c: P2): P2 => { const l = dist(round!, c); return [(c[0] - round![0]) / l, (c[1] - round![1]) / l] }
  for (let k = 0; k < n; k++) {
    const a = z0 + k * h, m = a + h / 2, b = a + h
    for (let i = 0; i + 1 < path.length; i++) {
      const f = unit(path[i], path[i + 1]), n0 = round ? rad(path[i]) : f, n1 = round ? rad(path[i + 1]) : f, N = (e: P2, t: number): V3 => [e[0], e[1], t]
      const A: V3 = [...path[i], a], B: V3 = [...path[i + 1], a], C: V3 = [...out[i + 1], m], D: V3 = [...out[i], m], E: V3 = [...path[i + 1], b], F: V3 = [...path[i], b]
      soft(p, [A, B, C, D], [N(n0, -0.75), N(n1, -0.75), N(n1, 0), N(n0, 0)]); soft(p, [D, C, E, F], [N(n0, 0), N(n1, 0), N(n1, 0.75), N(n0, 0.75)])
    }
    if (ends) { const e = path.length - 1; p.tri([...path[0], a] as V3, [...out[0], m] as V3, [...path[0], b] as V3); p.tri([...path[e], a] as V3, [...path[e], b] as V3, [...out[e], m] as V3) }
  }
}

/** A rough pier on a wall: a cushioned face d in front, flat sides. */
function slab(p: Part, P: Plane, a: number, b: number, d: number, z0: number, z1: number, n: number, fine: boolean) {
  rust(p, [pt(P, a, d), pt(P, b, d)], z0, z1, n, 0.15, fine, undefined, true); const e = 0
  p.quad(on(P, a, z0), on(P, a, z0, d + e), on(P, a, z1, d + e), on(P, a, z1)); p.quad(on(P, b, z0, d + e), on(P, b, z0), on(P, b, z1), on(P, b, z1, d + e))
}

type G = { w?: number; D?: number; bars?: 0 | 1 | 2; bar?: Part; rock?: number; rim?: Part; strip?: boolean }
/** A wall with rows and axes of windows: glass at the back of a recess, ridged mullions and a transom standing on it. */
function grid(m: M, W: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, us: number[], rows: P2[], fine: boolean, o: G = {}) {
  const w = o.w ?? 2.05, D = o.D ?? 0.4, q = (p: Part, a: number, b: number, c: number, e: number, d = 0) => { if (b - a > 1e-3 && e - c > 1e-3) p.quad(on(P, a, c, d), on(P, b, c, d), on(P, b, e, d), on(P, a, e, d)) }
  const ax = [...us].sort((a, b) => a - b), rs = [...rows].sort((a, b) => a[0] - b[0])
  if (!fine) { q(W, u0, u1, z0, z1); for (const u of ax) for (const [a, b] of o.strip ? [[rs[0][0], rs[rs.length - 1][1]] as P2] : rs) q(m.GL, u - w / 2, u + w / 2, a, b, 0.08); return }
  const solid = (a: number, b: number) => { if (b - a < 1e-3) return; if (o.rock) courses(W, P, a, b, z0, z1, o.rock); else q(W, a, b, z0, z1) }
  let at = u0
  for (const u of ax) {
    const l = u - w / 2, r = u + w / 2; solid(at, l); at = r
    if (o.strip) { // all windows of an axis in one shallow recess, as thin reveals are on the plain rear
      const lo = rs[0][0], hi = rs[rs.length - 1][1]; let y = lo; q(W, l, r, z0, lo); q(W, l, r, hi, z1)
      for (const [a, b] of rs) { q(W, l, r, y, a, -D); q(m.GL, l, r, a, b, -D); y = b }
      W.quad(on(P, l, lo), on(P, r, lo), on(P, r, lo, -D), on(P, l, lo, -D)); W.quad(on(P, l, hi, -D), on(P, r, hi, -D), on(P, r, hi), on(P, l, hi)); W.quad(on(P, l, lo), on(P, l, lo, -D), on(P, l, hi, -D), on(P, l, hi)); W.quad(on(P, r, lo, -D), on(P, r, lo), on(P, r, hi), on(P, r, hi, -D)); continue
    }
    let z = z0
    for (const [a, b] of rs) {
      q(W, l, r, z, a); z = b; q(m.GL, l, r, a, b, -D)
      // the four sides of the recess share their corners, which saves a third of a window's bytes
      const e = o.rim ?? W, c: P2[] = [[l, a], [r, a], [r, b], [l, b]], sg: P2[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]], F = c.map(([x, y]) => on(P, x, y)), K = c.map(([x, y]) => on(P, x, y, -D)), N = sg.map(([x, y]): V3 => [P.u[0] * x, P.u[1] * x, y])
      for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; soft(e, [F[k], F[j], K[j], K[k]], [N[k], N[j], N[j], N[k]]) }
      if (o.bars) {
        const B = o.bar ?? m.O, f = -D + 0.13, t = 0.1, tz = a + (b - a) * 0.66
        const ridge = (p: V3[], q: V3[], r0: V3[], x: number, y: number) => { const side = (k: number): V3 => [P.u[0] * x * k + P.n[0], P.u[1] * x * k + P.n[1], y * k]; soft(B, [p[0], q[0], q[1], p[1]], [side(-1), side(0), side(0), side(-1)]); soft(B, [q[0], r0[0], r0[1], q[1]], [side(0), side(1), side(1), side(0)]) }
        for (const x of o.bars === 2 ? [-w * 0.17, w * 0.17] : [0]) { const X = u + x; ridge([on(P, X - t, a, -D), on(P, X - t, b, -D)], [on(P, X, a, f), on(P, X, b, f)], [on(P, X + t, a, -D), on(P, X + t, b, -D)], 1, 0) }
        if (!o.rock) ridge([on(P, l, tz - t, -D), on(P, r, tz - t, -D)], [on(P, l, tz, f), on(P, r, tz, f)], [on(P, l, tz + t, -D), on(P, r, tz + t, -D)], 0, 1)
      }
    }
    q(W, l, r, z, z1)
  }
  solid(at, u1)
}

/** A small block whose faces share their corners, which rounds its edges and saves bytes. */
function chip(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) {
  const c: P2[] = [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], F = c.map(([u, z]) => on(P, u, z, d1)), K = c.map(([u, z]) => on(P, u, z, d0)), n = (i: number, t: number): V3 => { const x = (i === 1 || i === 2 ? 1 : -1) * 0.6, y = (i > 1 ? 1 : -1) * 0.6; return [P.u[0] * x + P.n[0] * t, P.u[1] * x + P.n[1] * t, y] }
  soft(p, F, F.map((_, i) => n(i, 1.4))); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; soft(p, [K[i], K[j], F[j], F[i]], [n(i, 0.1), n(j, 0.1), n(j, 1.4), n(i, 1.4)]) }
}

/** A scroll seen from the front: a disc with a sunk ring and an eye. */
function scroll(p: Part, P: Plane, u: number, z: number, r: number, d0: number, d1: number, n = 8, eye = true, back = false) {
  const at = (k: number, e: number, d: number) => on(P, u + e * Math.cos((k * 2 * Math.PI) / n), z + e * Math.sin((k * 2 * Math.PI) / n), d), N = (k: number): V3 => { const a = (k * 2 * Math.PI) / n; return [P.u[0] * Math.cos(a), P.u[1] * Math.cos(a), Math.sin(a)] }
  for (let k = 0; k < n; k++) { soft(p, [at(k, r, d0), at(k + 1, r, d0), at(k + 1, r, d1), at(k, r, d1)], [N(k), N(k + 1), N(k + 1), N(k)]); p.tri(at(k, r, d1), at(k + 1, r, d1), on(P, u, z, d1 - r * 0.25)) }
  if (back) for (let k = 1; k + 1 < n; k++) p.tri(at(0, r, d0), at(k + 1, r, d0), at(k, r, d0))
  if (eye) lump(p, P, u, z, r * 0.7, r * 0.7, d1 - r * 0.2, d1 + r * 0.1, 5)
}

/** A flat pilaster with a scroll capital, both scrolls or only one (-1 left, 1 right). */
function pilaster(m: M, P: Plane, u: number, w: number, z0: number, z1: number, d: number, fine: boolean, side = 0, r = 0.34) {
  crisp(m.W, P, u - w / 2, u + w / 2, z0, z1 - (fine ? 0.3 : 0), 0, d, false)
  if (!fine) { chip(m.C, P, u - w / 2 - 0.25, u + w / 2 + 0.25, z1 - 1.1, z1, 0, d + 0.25); return }
  chip(m.C, P, u - w / 2 - 0.12, u + w / 2 + 0.12, z1 - 0.32, z1, 0, d + 0.22)
  for (const s of side ? [side] : [-1, 1]) scroll(m.C, P, u + s * (w / 2 + 0.02), z1 - 0.32 - r * 0.85, r, 0, d + 0.2, 6, false)
}

/** A stone balustrade along a line on a wall plane at depth d. */
function balusters(m: M, P: Plane, u0: number, u1: number, z: number, h: number, d: number, fine: boolean, gap = 0.92) {
  const t = 0.13
  if (!fine) { m.W.quad(on(P, u0, z, d + t), on(P, u1, z, d + t), on(P, u1, z + h, d + t), on(P, u0, z + h, d + t)); m.W.quad(on(P, u0, z + h, d + t), on(P, u1, z + h, d + t), on(P, u1, z + h, d - t), on(P, u0, z + h, d - t)); return }
  crisp(m.W, P, u0, u1, z + h - 0.18, z + h, d - t, d + t); m.W.quad(on(P, u1, z + h - 0.18, d - t), on(P, u0, z + h - 0.18, d - t), on(P, u0, z + h, d - t), on(P, u1, z + h, d - t))
  crisp(m.W, P, u0, u1, z, z + 0.14, d - t, d + t, false); m.W.quad(on(P, u0, z + 0.14, d + t), on(P, u1, z + 0.14, d + t), on(P, u1, z + 0.14, d - t), on(P, u0, z + 0.14, d - t)); m.W.quad(on(P, u1, z, d - t), on(P, u0, z, d - t), on(P, u0, z + 0.14, d - t), on(P, u1, z + 0.14, d - t))
  const n = Math.max(1, Math.round((u1 - u0) / gap)), s = 0.085
  for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / n, c: P2[] = [[u, d + s], [u - s, d - s], [u + s, d - s]], r = (y: number) => c.map(([a, b]) => on(P, a, y, b)), a = r(z + 0.14), b = r(z + h - 0.18), nn: V3[] = [[P.n[0], P.n[1], 0], [-P.u[0] - P.n[0] * 0.5, -P.u[1] - P.n[1] * 0.5, 0], [P.u[0] - P.n[0] * 0.5, P.u[1] - P.n[1] * 0.5, 0]]
    for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; soft(m.W, [a[k], a[j], b[j], b[k]], [nn[k], nn[j], nn[j], nn[k]]) } }
}

/** A white column with a bronze base and Ionic capital; P is the wall plane it stands before, d its axis. */
function ionic(m: M, P: Plane, u: number, d: number, r: number, fine: boolean) {
  const c = pt(P, u, d), n = fine ? 8 : 6
  lathe(m.W, c, fine ? [[r, LEDGE + 0.5], [r * 0.87, 30.3]] : [[r, LEDGE], [r * 0.87, 30.3]], n, true)
  const rear = (w: number, z: number) => m.C.quad(on(P, u + w, z, d - r), on(P, u - w, z, d - r), on(P, u - w, LOWER, d - r), on(P, u + w, LOWER, d - r))
  if (!fine) { chip(m.C, P, u - r - 0.25, u + r + 0.25, 30.2, LOWER, d - r, d + r); rear(r + 0.25, 30.2); return }
  lathe(m.C, c, [[r + 0.17, LEDGE], [r + 0.14, LEDGE + 0.3], [r, LEDGE + 0.5]], n, true)
  lathe(m.C, c, [[r * 0.87, 30.2], [r + 0.14, 30.7], [0.3, 30.72]], n)
  chip(m.C, P, u - r - 0.2, u + r + 0.2, 31.1, LOWER, d - r, d + r); rear(r + 0.2, 31.1)
  for (const s of [-1, 1]) scroll(m.C, P, u + s * (r + 0.02), 30.72, 0.42, d - r - 0.08, d + r + 0.08, 6, false, true)
}

/** One of the fourteen columns of the curved front: cushion courses, cast base and Corinthian capital. */
function giant(m: M, a: number, fine: boolean) {
  const r = 0.88, c = polar(R0 - 0.42, a), t = (-a - 90) * D2 // t looks to the centre of the forecourt
  const arc = (r: number, n: number, half = 1.95) => Array.from({ length: n + 1 }, (_, i) => { const b = t - half + (2 * half * i) / n; return [c[0] + r * Math.cos(b), c[1] + r * Math.sin(b)] as P2 })
  rust(m.G, arc(r, 4), LEDGE + (fine ? 0.6 : 0), 37, 15, 0.13, fine, c, !fine)
  const P: Plane = { o: [c[0], c[1], 0], u: [-Math.sin(t), Math.cos(t), 0], n: [Math.cos(t), Math.sin(t), 0] }
  if (!fine) { const f = arc(r, 4), g = arc(r + 0.35, 4); for (let i = 0; i < 4; i++) m.C.quad([...f[i], 37], [...f[i + 1], 37], [...g[i + 1], 40.4], [...g[i], 40.4]); m.C.quad([...f[4], 37], [...f[0], 37], [...g[0], 40.4], [...g[4], 40.4]); m.C.cap(g.map((q) => [...q, 40.4] as V3), true); m.G.quad([...f[4], LEDGE], [...f[0], LEDGE], [...f[0], 37], [...f[4], 37]); return }
  const ring = (rr: [number, number][], n = 5) => { const N = (i: number, s: number): V3 => { const b = t - 1.95 + (3.9 * i) / n; return [Math.cos(b), Math.sin(b), s] }; for (let k = 0; k + 1 < rr.length; k++) { const A = arc(rr[k][0], n), B = arc(rr[k + 1][0], n), s = (rr[k][0] - rr[k + 1][0]) / (rr[k + 1][1] - rr[k][1] || 1e-3); for (let i = 0; i < n; i++) soft(m.C, [[...A[i], rr[k][1]], [...A[i + 1], rr[k][1]], [...B[i + 1], rr[k + 1][1]], [...B[i], rr[k + 1][1]]], [N(i, s), N(i + 1, s), N(i + 1, s), N(i, s)]) } }
  ring([[r + 0.24, LEDGE], [r + 0.22, LEDGE + 0.3], [r, LEDGE + 0.62]])
  ring([[r - 0.1, 36.94], [r + 0.1, 36.95], [r - 0.02, 37.3], [r, 39.1], [r + 0.3, 39.98]])
  // two rows of leaves curling out, then the corner scrolls under the slab
  const leaf = (b: number, z0: number, z1: number, w: number) => { const e = t + b, C = Math.cos(e), S = Math.sin(e), q = (s: number, o: number, z: number): V3 => [c[0] + (r + o) * C - s * S, c[1] + (r + o) * S + s * C, z], n: V3 = [C, S, 0.1], up: V3 = [C, S, 1]
    soft(m.C, [q(-w, 0, z0), q(w, 0, z0), q(w * 0.9, 0.22, z1), q(-w * 0.9, 0.22, z1)], [n, n, n, n]); soft(m.C, [q(-w * 0.9, 0.22, z1), q(w * 0.9, 0.22, z1), q(0, 0.5, z1 - 0.16)], [up, up, up])
    const dn: V3 = [-C, -S, -0.6]; soft(m.C, [q(w * 0.9, 0.22, z1), q(-w * 0.9, 0.22, z1), q(0, 0.5, z1 - 0.16)], [dn, dn, dn]); soft(m.C, [q(w, 0, z0), q(-w, 0, z0), q(-w * 0.9, 0.22, z1), q(w * 0.9, 0.22, z1)], [dn, dn, dn, dn]) }
  for (const b of [-1.0, 0, 1.0]) leaf(b, 37.2, 38.25, 0.32)
  for (const b of [-0.5, 0.5]) leaf(b, 37.9, 39.2, 0.28)
  for (const s of [-1, 1]) scroll(m.C, P, s * 0.98, 39.66, 0.32, 0.2, 1.12, 6, false)
  lump(m.C, P, 0, 39.72, 0.5, 0.5, 1.0, 1.3, 5)
  chip(m.C, P, -1.26, 1.26, 39.98, 40.4, -0.4, 1.22)
  
}

/** An oak door with small panes in a stepped surround of polished granite. */
function portal(m: M, P: Plane, u: number, o: { w: number; h: number; top: number; outer: number; relief?: boolean }, fine: boolean) {
  const { w, h, top, outer } = o, g = 0.2, z0 = 0.4
  if (!fine) { crisp(m.B, P, u - outer / 2, u + outer / 2, -LIFT, top, 0, 0.5); m.D.quad(on(P, u - w / 2, 0.1, 0.58), on(P, u + w / 2, 0.1, 0.58), on(P, u + w / 2, h, 0.58), on(P, u - w / 2, h, 0.58)); return }
  const s = (a: number, b: number, c: number, d: number, e: number) => crisp(m.P, P, a, b, c, d, 0, e)
  for (const k of [-1, 1]) { const x = (a: number, b: number): [number, number] => (k < 0 ? [u - b, u - a] : [u + a, u + b]); s(...x(outer / 2 - 0.55, outer / 2), -LIFT, top, 0.75); s(...x(w / 2, outer / 2 - 0.55), -LIFT, top - 0.5, 0.5) }
  s(u - outer / 2 + 0.55, u + outer / 2 - 0.55, top - 0.5, top, 0.75); m.P.quad(on(P, u - outer / 2 + 0.55, top - 0.5, 0), on(P, u + outer / 2 - 0.55, top - 0.5, 0), on(P, u + outer / 2 - 0.55, top - 0.5, 0.75), on(P, u - outer / 2 + 0.55, top - 0.5, 0.75))
  const lintel = o.relief ? h + 1.75 : h
  s(u - w / 2, u + w / 2, lintel, top - 0.5, 0.45); s(u - w / 2, u + w / 2, -LIFT, z0, 0.5)
  m.GL.quad(on(P, u - w / 2, z0, g), on(P, u + w / 2, z0, g), on(P, u + w / 2, h, g), on(P, u - w / 2, h, g))
  const v = [-1, -0.5, 0, 0.5, 1].map((k) => u + (k * w) / 2), t = 0.13
  for (const x of v) chip(m.D, P, Math.max(u - w / 2, x - t), Math.min(u + w / 2, x + t), z0, h, g, g + 0.17)
  for (let k = 0; k <= 3; k++) { const z = z0 + ((h - z0) * k) / 3, a = Math.max(z0, z - 0.24), b = Math.min(h, z + 0.24); for (let i = 0; i < 4; i++) chip(m.D, P, v[i] + t, v[i + 1] - t, a, b, g, g + 0.14) }
  if (o.relief) { crisp(m.G, P, u - w / 2, u + w / 2, h, lintel, 0, 0.3); const z = (h + lintel) / 2; band(m.C, P, circle(u, z, 0.5, 14), circle(u, z, 0.64, 14), 0.3, 0.42); for (const [x, a, b] of [[-0.24, -0.2, 0.28], [0, -0.38, 0.36], [0.24, -0.2, 0.28]]) crisp(m.C, P, u + x - 0.05, u + x + 0.05, z + a, z + b, 0.3, 0.4); crisp(m.C, P, u - 0.24, u + 0.24, z - 0.22, z - 0.13, 0.3, 0.39); for (const k of [-1, 1]) lump(m.G, P, u + k * 0.88, z, 0.4, 1.0, 0.3, 0.42, 6) }
}

/** Runs a builder in right-hand coordinates and adds it mirrored to the left side. */
function mirrored(m: M, fine: boolean, f: (m: M, s: number) => void) {
  f(m, 1)
  const t = parts(fine); f(t, -1)
  const done = new Set<Part>()
  for (const k of Object.keys(m) as (keyof M)[]) { const a = t[k], b = m[k]; if (done.has(a)) continue; done.add(a)
    for (let i = 0; i < a.pos.length; i += 9) for (const j of [0, 2, 1]) { b.pos.push(-a.pos[i + j * 3], a.pos[i + j * 3 + 1], a.pos[i + j * 3 + 2]); b.nrm.push(-a.nrm[i + j * 3], a.nrm[i + j * 3 + 1], a.nrm[i + j * 3 + 2]); b.uv.push(0, 0) } }
}

// ---------------------------------------------------------------------------- the building

const FIVE = ROWS.slice(0, 5)
const at = (p: P2[], fine: boolean) => (fine ? p : p === TOP || p === ATTIC ? [p[0], p[1], ...p.slice(3)] : p === STEP ? [[0, 9.2], [0.42, 9.6], [0.36, LEDGE], p[6]] as P2[] : slim(p))

/** The granite base of a stretch of wall: rock-faced courses between the windows over a polished plinth, or `rough` down to the ground. */
function base(m: M, P: Plane, L: number, us: number[], rows: P2[], plinth: number, fine: boolean, bars: 0 | 1 | 2 = 1, rough = false) {
  if (!fine) { grid(m, m.B, P, 0, L, -LIFT, 9.2, us, rows, false); return }
  grid(m, m.B, P, 0, L, plinth, 9.2, us, rows, fine, { rock: Math.round((9.2 - plinth) / 1.35), bars, D: 0.45, rim: m.B })
  if (rough) { m.B.quad(on(P, 0, -LIFT), on(P, L, -LIFT), on(P, L, plinth), on(P, 0, plinth)); return }
  crisp(m.P, P, 0, L, -LIFT, plinth, 0, 0.12, false); m.P.quad(on(P, 0, plinth, 0.12), on(P, L, plinth, 0.12), on(P, L, plinth, 0), on(P, 0, plinth, 0))
}

/** The open side front: two rough piers, two columns between them, three window axes behind, balconies at the top. */
function portico(m: M, P: Plane, L: number, fine: boolean) {
  const w = 3.1, d = 1.5, bay = (L - 2 * w) / 3, us = [0, 1, 2].map((i) => w + bay * (i + 0.5)), Q: Plane = { ...P, o: [...pt(P, 0, -d), 0] as V3 }
  grid(m, m.W, Q, w, L - w, LEDGE, LOWER, us, FIVE, fine, { bars: 1 })
  const pier = (q: P2[]) => rust(m.G, q, LEDGE, LOWER, 14, 0.16, fine, undefined, true), side = (u: number, back: boolean) => { const e = [on(P, u, LEDGE, back ? 0 : -d), on(P, u, LEDGE, back ? -d : 0), on(P, u, LOWER, back ? -d : 0), on(P, u, LOWER, back ? 0 : -d)]; m.G.quad(e[0], e[1], e[2], e[3]) }
  pier([pt(P, 0, -2.6), pt(P, 0, 0), pt(P, w, 0)]); side(w, true); pier([pt(P, L - w, 0), pt(P, L, 0), pt(P, L, -3)]); side(L - w, false)
  m.W.quad(on(P, w, LOWER, -d), on(P, L - w, LOWER, -d), on(P, L - w, LOWER, 0), on(P, w, LOWER, 0))
  m.B.quad(on(P, w, LEDGE, 0), on(P, L - w, LEDGE, 0), on(P, L - w, LEDGE, -d), on(P, w, LEDGE, -d))
  for (const i of [1, 2]) ionic(m, P, w + bay * i, -0.85, 0.82, fine)
  for (let i = 0; i < 3; i++) { const a = w + bay * i + (i ? 0.8 : 0), b = w + bay * (i + 1) - (i < 2 ? 0.8 : 0); box3(m.W, P, i ? a : a - 0.1, i < 2 ? b : b + 0.1, 27.6, 27.95, -d, -0.35); balusters(m, P, a, b, 27.95, 1.1, -0.5, fine) }
}
/** A slab on a wall with its underside. */
function box3(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) { crisp(p, P, u0, u1, z0, z1, d0, d1); p.quad(on(P, u0, z0, d0), on(P, u1, z0, d0), on(P, u1, z0, d1), on(P, u0, z0, d1)) }

/** A wing's street side: pilasters with scroll capitals between the window axes. */
function street(m: M, a: P2, b: P2, us: number[], fine: boolean) {
  const P = pl(a, b), L = dist(a, b)
  grid(m, m.W, P, 0, L, LEDGE, LOWER, us, FIVE, fine, { bars: 1, w: 1.95 })
  for (let i = 0; i + 1 < us.length; i++) pilaster(m, P, (us[i] + us[i + 1]) / 2, 1.45, LEDGE, LOWER, 0.34, fine)
  return P
}

const even = (L: number, n: number, e = 2.2) => Array.from({ length: n }, (_, i) => e + ((L - 2 * e) * i) / Math.max(1, n - 1))

export function building(fine: boolean): { part: Part; material: MaterialSpec }[] {
  const m = parts(fine), { W, G, B } = m, TALL = tall(fine), rear = TALL.slice(TALL.length - 1 - (fine ? BACK.length : 8), -1)

  // ---- the curved front
  for (let i = 0; i < 13; i++) {
    const a = FRONT[i], b = FRONT[i + 1], P = pl(a, b), L = dist(a, b), c = L / 2
    grid(m, W, P, 0, L, LEDGE, CORNICE[0][1], [c], ROWS, fine, { bars: 2 })
    if (fine) for (const s of [-1, 1]) pilaster(m, P, c + s * 1.72, 0.62, LEDGE, 31.9, 0.22, fine, -s, 0.36)
    balusters(m, P, 1.05, L - 1.05, LEDGE, 0.95, 0.95, fine)
    const A = polar(RB, COLS[i]), E = polar(RB, COLS[i + 1]), Q = pl(A, E), l = dist(A, E)
    if (i === 6) { base(m, Q, l, [], [], 0.7, fine); portal(m, Q, l / 2, { w: 2.4, h: 4.5, top: 9.2, outer: 5, relief: true }, fine) }
    else base(m, Q, l, [l / 2], [B1, B2], 0.7, fine)
  }
  for (const a of COLS) giant(m, a, fine)
  // belts: the upper one steps out round every capital, and so do the piers of the top storey
  const jut = (a: number, w: number, d: number): P2[] => { const P: Plane = { o: [...polar(R0, a), 0] as V3, u: [Math.cos(a * D2), -Math.sin(a * D2), 0], n: [-Math.sin(a * D2), -Math.cos(a * D2), 0] }; return [pt(P, -w, 0), pt(P, -w, d), pt(P, w, d), pt(P, w, 0)] }
  sweep(W, [[2.25 - TX, TY], [-TX, TY], [-TX, FOLD[1]], [-FOLD[0], FOLD[1]], ...(fine ? COLS.flatMap((a) => jut(a, 1.2, 1.5)) : COLS.map((a) => polar(R0 - 1, a))), FOLD, [TX, FOLD[1]], [TX, TY], [TX - 2.25, TY]], at(UPPER, fine))
  if (fine) for (const a of COLS) { const j = jut(a, 1.2, 1.5); W.quad([...j[0], 41.7], [...j[1], 41.7], [...j[2], 41.7], [...j[3], 41.7]) }
  if (!fine) { // the plain belt runs in front of the columns: closed above and below up to the wall
    const p: [P2, P2][] = [[[-FOLD[0], FOLD[1] + 0.05], [-FOLD[0], FOLD[1]]], ...COLS.map((a): [P2, P2] => [polar(R0 + 0.05, a), polar(R0 - 1, a)]), [[FOLD[0], FOLD[1] + 0.05], FOLD]]
    for (let i = 0; i + 1 < p.length; i++) { const [a, b] = p[i], [d, c] = p[i + 1]; W.quad([...a, 41.7], [...b, 41.7], [...c, 41.7], [...d, 41.7]); W.quad([...d, 40.4], [...c, 40.4], [...b, 40.4], [...a, 40.4]) }
  }
  for (const a of COLS) sweep(W, jut(a, 0.95, 0.95), fine ? [[0, 41.6], [0, 43.95], [0.3, 44.9]] : [[0, 41.6], [0, 44.9]])
  for (const a of COLS) { const j = fine ? jut(a, 1.25, 1.25) : jut(a, 0.95, 0.95); W.quad([...j[0], 44.9], [...j[1], 44.9], [...j[2], 44.9], [...j[3], 44.9]) }
  sweep(W, [[-PX0, FOLD[1]], [-FOLD[0], FOLD[1]], ...FRONT, FOLD, [PX0, FOLD[1]]], at(BELT, fine))
  sweep(W, TALL, at(CORNICE, fine), true); sweep(W, TALL, at(TOP, fine), true)
  lid(m.R, offset(TALL, -0.8, true), 50.2)

  // ---- both ends of the curve, the tall end blocks and the corner pavilions
  mirrored(m, fine, (m, s) => {
    const { W, G, B } = m, E = FRONT[13], P = pl(E, FOLD), L = dist(E, FOLD), S = pl(FOLD, [TX, FOLD[1]])
    grid(m, W, P, 0, L, LEDGE, CORNICE[0][1], [3.3], ROWS, fine, { bars: 2 })
    grid(m, W, S, 0, PX0 - FOLD[0], LEDGE, CORNICE[0][1], [5.15], ROWS, fine, { bars: 2 })
    grid(m, W, S, PX0 - FOLD[0], TX - FOLD[0], 33, CORNICE[0][1], [10.95], ROWS.slice(6), fine, { bars: 2 })
    // the folded corner pilaster in two steps, with three scrolls
    const wrap = (k: number): P2[] => [pt(P, 5.1 + k, 0), FOLD, pt(S, 3.4 - k, 0)]
    for (const [k, d] of [[0, 0.28], [0.45, 0.55]]) { const w = wrap(k), o = offset(w, d, false); for (let i = 0; i < 2; i++) W.quad([...o[i], LEDGE], [...o[i + 1], LEDGE], [...o[i + 1], 31.5], [...o[i], 31.5]); W.quad([...w[0], LEDGE], [...o[0], LEDGE], [...o[0], 31.5], [...w[0], 31.5]); W.quad([...o[2], LEDGE], [...w[2], LEDGE], [...w[2], 31.5], [...o[2], 31.5]) }
    sweep(m.C, wrap(0.2), [[0, 31.3], [0.72, 31.4], [0.82, 31.9], [0, 31.95]])
    if (fine) { scroll(m.C, P, 5.48, 30.95, 0.5, 0, 0.85, 9); scroll(m.C, P, L - 0.25, 30.95, 0.5, 0, 0.9, 9); scroll(m.C, S, 0.25, 30.95, 0.5, 0, 0.9, 9); scroll(m.C, S, 2.95, 30.95, 0.5, 0, 0.85, 9) }
    // base under them, with the side door
    const bo = offset([E, FOLD, [PX0, FOLD[1]]], 0.5, false), a0 = polar(RB, COLS[13]), Q = pl(bo[0], bo[1]), lq = dist(bo[0], bo[1]), T = pl(bo[1], bo[2])
    base(m, Q, lq, [], [], 0.7, fine); portal(m, Q, 3.3, { w: 2.1, h: 4.3, top: 6.1, outer: 3.9 }, fine)
    if (fine) { const X: Plane = { ...Q }; box3(B, X, 2.2, 4.4, 6.25, 6.45, 0, 0.2); m.GL.quad(on(X, 2.45, 6.7, 0.16), on(X, 4.15, 6.7, 0.16), on(X, 4.15, 8.5, 0.16), on(X, 2.45, 8.5, 0.16)); band(m.B, X, [[2.45, 6.7], [4.15, 6.7], [4.15, 8.5], [2.45, 8.5]], [[2.2, 6.45], [4.4, 6.45], [4.4, 8.75], [2.2, 8.75]], 0, 0.3); crisp(m.O, X, 3.22, 3.38, 6.7, 8.5, 0.16, 0.25, false) }
    base(m, T, PX0 - bo[1][0], [45.75 - bo[1][0]], [B1, B2], 0.7, fine)
    B.quad([...a0, -LIFT], [...bo[0], -LIFT], [...bo[0], 9.2], [...a0, 9.2]); B.quad([...bo[0], -LIFT], [...a0, -LIFT], [...a0, 9.2], [...bo[0], 9.2])
    // tall end block: side with three axes, rough corners on the two top storeys
    const O = pl([TX, FOLD[1]], [TX, TY]), lo = TY - FOLD[1]
    grid(m, W, O, 0, lo, 33, CORNICE[0][1], [5.1, 9.1, 13.1], ROWS.slice(5), fine, { bars: 2 })
    for (const [z0, z1, n] of [[33.2, 40.35, 6], [41.45, 44.85, 3]]) { rust(G, [[60.1, FOLD[1]], [60.1, FOLD[1] - 0.15], [TX + 0.15, FOLD[1] - 0.15], [TX + 0.15, FOLD[1] + 2.9], [TX, FOLD[1] + 2.9]], z0, z1, n, 0.15, fine); rust(G, [[TX, TY - 2.9], [TX + 0.15, TY - 2.9], [TX + 0.15, TY + 0.15], [TX - 2.2, TY + 0.15], [TX - 2.2, TY]], z0, z1, n, 0.15, fine) }
    // rear of the end block with a glazed stair against the curve
    const K = pl([TX, TY], BACK[0]), lk = dist([TX, TY], BACK[0]); grid(m, W, K, 0, lk - 6.2, 33, CORNICE[0][1], [4.3, 7.7], ROWS.slice(5), fine, { w: 1.5 })
    grid(m, W, K, lk - 6.2, lk, -LIFT, CORNICE[0][1], [lk - 2.4], stairs, fine, { w: 3, D: 0.3, bars: fine ? 1 : 0, bar: m.I })
    // low roof box and the obelisk on the attic
    box(m.R, 52, 61, -22, -12, 50.2, 51.25, 'z-')
    const ob = (h: number, z: number): V3[] => { const c = Math.SQRT1_2 * h * 2; return [0, 1, 2, 3].map((k) => { const e = (45 + k * 90) * D2 * -1, x = 36.2, y = -17.15; return [x + c * Math.cos(e), y + c * Math.sin(e), z] as V3 }).reverse() }
    const col: [number, number][] = fine ? [[1.3, 50.2], [1.3, 52.4], [1.02, 52.5], [1.02, 54.3], [1.12, 54.4], [1.12, 54.6], [0.82, 54.7], [0.5, 59.5], [0, 60.3]] : [[1.3, 50.2], [1.2, 52.4], [0.95, 54.7], [0.5, 59.5], [0, 60.3]]
    W.loft(col.map(([h, z]) => ob(Math.max(h, 0.01), z)))

    // corner pavilion: six columns before a wall with rough piers
    const F = pl([PX0, PY], [PX1, PY]), lf = PX1 - PX0, I = pl([PX0, IN], [PX1, IN]), third = s > 0 ? [B1, B2, B3] : [B1, B2], pt0 = s > 0 ? -2.7 : 0.7, ax = [6.05, 11, 15.95]
    grid(m, W, I, 0, lf, LEDGE, LOWER, ax, FIVE, fine, { bars: 1, w: 1.9 })
    for (const u of [3.55, 8.52, 13.48, 18.45]) slab(G, I, u - 1.15, u + 1.15, 0.45, LEDGE, LOWER, 15, fine)
    const cx = [1.05, 2.65, 8.3, 13.3, 18.6, 20.2]
    for (const u of cx) ionic(m, F, u, -0.98, 0.88, fine)
    const gaps: P2[] = [[3.5, 7.45], [9.15, 12.45], [14.15, 17.75]]
    for (const [a, b] of gaps) { balusters(m, F, a, b, LEDGE, 1.1, -0.75, fine); box3(W, F, a - 0.1, b + 0.1, 27.6, 27.95, IN - PY < 0 ? 0 : -(IN - PY), -0.5); balusters(m, F, a, b, 27.95, 1.1, -0.75, fine) }
    W.quad(on(F, 0, LOWER, PY - IN), on(F, lf, LOWER, PY - IN), on(F, lf, LOWER, 0), on(F, 0, LOWER, 0))
    B.quad(on(F, 0, LEDGE, 0), on(F, lf, LEDGE, 0), on(F, lf, LEDGE, PY - IN), on(F, 0, LEDGE, PY - IN))
    const corner = (q: P2[]) => rust(G, offset(q, 0.16, false), LEDGE, LOWER + 0.25, 15, 0.15, fine, undefined, true)
    for (const [p0, p1] of [[[PX0, FOLD[1]], [PX0, IN]], [[PX1, IN], [PX1, SY0]]] as [P2, P2][]) { // flanks: pier, one window axis
      const J = pl(p0, p1), l = dist(p0, p1), inner = p0[0] === PX0, u = inner ? 2.45 : 3.35
      grid(m, W, J, 0, l, LEDGE, LOWER, [inner ? 2.45 : l - 1.55], FIVE, fine, { bars: 1, w: 1.5 })
      if (inner) { corner([[PX0, IN + 2.3], [PX0, IN], [PX0 + 1.2, IN]]); slab(G, J, 0, 1.3, 0.14, LEDGE, LOWER, 15, fine) }
      else corner([[PX1 - 1.2, IN], [PX1, IN], [PX1, IN + 2.3]])
      const o = inner ? l + 0.15 : -2.2, e = inner ? l + 2.2 : -0.15; for (const z of [LEDGE, 27.95]) balusters(m, J, o, e, z, 1.1, -0.2, fine); void u
    }
    portico(m, pl([SX, SY0], [SX, SY1]), SY1 - SY0, fine)
    { const e: P2 = [s > 0 ? 69 : 68.2, SY1], Z = pl([SX, SY1], e), l = dist([SX, SY1], e); if (l > 3.01) W.quad(on(Z, 3, LEDGE), on(Z, l, LEDGE), on(Z, l, LOWER), on(Z, 3, LOWER)); base(m, Z, l, [], [], pt0, fine, 1, s < 0) }
    for (const [a, b, us] of [[[PX0, FOLD[1]], [PX0, PY], [2.45]], [[PX0, PY], [PX1, PY], ax], [[PX1, PY], [PX1, SY0], [5]], [[PX1, SY0], [SX, SY0], []], [[SX, SY0], [SX, SY1], [4.6, 10.75, 16.9]]] as [P2, P2, number[]][]) base(m, pl(a, b), dist(a, b), us, s < 0 && a[0] === SX ? [B1] : third, pt0, fine, 1, s < 0)
  })

  // ---- the rear of the curve
  if (!fine) for (let i = 0; i < 7; i++) { const P = pl(rear[i], rear[i + 1]), L = dist(rear[i], rear[i + 1]); grid(m, W, P, 0, L, -LIFT, CORNICE[0][1], [L / 6, L / 2, (L * 5) / 6], ROWS, false, { w: 2.6, strip: true }) }
  else for (let i = 0; i + 1 < REAR.length; i++) {
    const P = pl(BACK[i], BACK[i + 1]), L = dist(BACK[i], BACK[i + 1]), c = L / 2
    if (REAR[i].stair) grid(m, W, P, 0, L, -LIFT, CORNICE[0][1], [c], stairs, fine, { w: 2.9, D: 0.3, bars: fine ? 1 : 0, bar: m.I })
    else grid(m, W, P, 0, L, -LIFT, CORNICE[0][1], fine ? [c - 1.05, c + 1.05] : [c], ROWS, fine, { w: fine ? 1.45 : 3.2, D: 0.22, strip: true })
    for (const u of [0, L]) if (i || u) crisp(W, P, u ? L - 0.62 : 0, u ? L : 0.62, -LIFT, CORNICE[0][1], 0, 0.32)
  }
  for (const z of [32.3, 41]) sweep(W, [[TX, TY], ...rear, [-TX, TY]], [[0.3, z], [0.5, z + 0.2], [0.3, z + 0.5]])

  // ---- the right wing along the garden
  {
    const [, , , , , a0, a, b, c, d] = RIGHT, L = dist(a, b), us = Array.from({ length: 12 }, (_, i) => 2.6 + i * 4.42), P = street(m, a, b, us, fine); void a0
    base(m, P, L, us, [B1, B2, B3], -2.7, fine, 1)
    const E = pl(b, c), le = dist(b, c); grid(m, W, E, 0, le, LEDGE, LOWER, even(le, 3, 4), FIVE, fine, { w: 1.9 }); rust(G, offset([pt(P, L - 3.2, 0), b, pt(E, 2.6, 0)], 0.3, false), LEDGE, LOWER + 0.4, 15, 0.16, fine, undefined, true); for (const q of [pl(pt(P, L - 3.2, 0), pt(P, L - 3.2, 0.3)), pl(pt(E, 2.6, 0.3), pt(E, 2.6, 0))]) G.quad(on(q, 0, LEDGE), on(q, 0.3, LEDGE), on(q, 0.3, LOWER), on(q, 0, LOWER)); base(m, E, le, even(le, 3, 4), [B1, B2], -2.7, fine, 0)
    const I = pl(c, d), li = dist(c, d); grid(m, W, I, 0, li, -LIFT, LOWER, even(li, 11), FIVE, fine, { w: 1.9, D: 0.22, strip: true })
  }
  // ---- the left wing along Sadova street, running on into the Finance Ministry's corner pavilion
  {
    // the street door with its iron canopy; the pavement is already up at z 3.5 here
    const DOOR = 10, entrance = (P: Plane, u: number) => {
      crisp(m.D, P, u - 0.95, u + 0.95, 4.15, 6.8, 0, 0.12); if (fine) for (const k of [-1, 1]) { crisp(m.P, P, u + k * 1.15 - 0.2, u + k * 1.15 + 0.2, 3, 7.2, 0, 0.3); chip(m.D, P, u + k * 0.47 - 0.3, u + k * 0.47 + 0.3, 4.4, 6.5, 0.12, 0.2) }
      box3(m.I, P, u - 4.3, u + 4.3, 7.7, 8.1, 0, 3.4); for (const k of [-3.9, 3.9]) { crisp(m.I, P, u + k - 0.1, u + k + 0.1, -LIFT, 7.7, 2.9, 3.1, false); m.I.quad(on(P, u + k + 0.1, -LIFT, 2.9), on(P, u + k - 0.1, -LIFT, 2.9), on(P, u + k - 0.1, 7.7, 2.9), on(P, u + k + 0.1, 7.7, 2.9)) }
    }
    const a = LEFT[8], b = LEFT[9], L = dist(a, b), us = Array.from({ length: 15 }, (_, i) => L + SY1 - (1.9 + i * 4.47)).reverse(), P = street(m, a, b, us, fine); base(m, P, L, us.filter((_, i) => i !== DOOR), [B1], 1.6, fine, 1, true); entrance(P, us[DOOR])
    const c = LEFT[6], d = LEFT[7], Q = pl(c, d), l = dist(c, d); portico(m, Q, l, fine); base(m, Q, l, [4.6, 10.5, 16.4], [[7, 8.6]], 1.6, fine, 1, true)
    const F = pl(LEFT[7], LEFT[8]), lf = dist(LEFT[7], LEFT[8]); grid(m, W, F, 3, lf, LEDGE, LOWER, [], [], fine); base(m, F, lf, [], [], 1.6, fine, 1, true)
    const back = pl(LEFT[5], LEFT[6]), lb = dist(LEFT[5], LEFT[6]); grid(m, W, back, 0, lb - 2.6, LEDGE, LOWER, [], [], fine); base(m, back, lb, [], [], 1.6, fine, 1, true)
    for (const [i, n] of [[0, 10], [1, 0], [2, 0], [3, 0], [4, 0]]) { const u = pl(LEFT[i], LEFT[i + 1]), lu = dist(LEFT[i], LEFT[i + 1]); grid(m, W, u, 0, lu, -LIFT, LOWER, n ? even(lu, n) : [], FIVE, fine, { w: 1.9, D: 0.22, strip: true }) }
  }
  for (const [i, path] of [RIGHT, LEFT].entries()) {
    sweep(W, path, at(ENT, fine)); sweep(W, path, at(ATTIC, fine)); lid(m.R, offset(path, -0.7, false), 35.3); void i
  }
  // ledge of the base round the whole front, the granite deck behind it
  const dk = (p: P2[]) => sweep(B, p, at(STEP, fine).slice(0, -1)), foot: P2[] = [[-PX0, FOLD[1] - 0.5], [-FOLD[0] - 0.24, FOLD[1] - 0.5]]
  const bl = offset([FRONT[13], FOLD, [PX0, FOLD[1]]], 0.5, false), mir = (q: P2[]) => q.map(([x, y]) => [-x, y] as P2).reverse(), fr = [...mir(bl), ...COLS.map((a) => polar(RB, a)), ...bl]; void foot
  dk(fr); { const inn: P2[] = [[-PX0, FOLD[1]], [-FOLD[0], FOLD[1]], FRONT[0], ...FRONT, FRONT[13], FOLD, [PX0, FOLD[1]]]; for (let i = 0; i + 1 < fr.length; i++) { const a = offset(fr, 0.36, false); B.quad([...a[i], LEDGE], [...a[i + 1], LEDGE], [...inn[i + 1], LEDGE], [...inn[i], LEDGE]) } }
  dk(RIGHT.slice(0, 9)); dk(LEFT.slice(5))
  for (const p of [RIGHT.slice(0, 9), LEFT.slice(5)]) { const a = offset(p, 0.36, false); for (let i = 0; i + 1 < p.length; i++) B.quad([...a[i], LEDGE], [...a[i + 1], LEDGE], [...p[i + 1], LEDGE], [...p[i], LEDGE]) }

  // ---- roofs, hall, canopies, flag
  const hip = (q: P2[], z0: number, h: number, e: number) => { const o = q.map((c) => [...c, z0] as V3), r0: V3 = [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2, z0 + h], r1: V3 = [(q[2][0] + q[3][0]) / 2, (q[2][1] + q[3][1]) / 2, z0 + h], k = e / Math.hypot(r1[0] - r0[0], r1[1] - r0[1]), A = r0.map((v, i) => v + (r1[i] - v) * k) as V3, C = r1.map((v, i) => v + (r0[i] - v) * k) as V3; m.R.tri(o[0], o[1], A); m.R.quad(o[1], o[2], C, A); m.R.tri(o[2], o[3], C); m.R.quad(o[3], o[0], A, C) }
  hip([[53.9, -2], [68.9, -2], [78.6, 53.9], [64.4, 56.5]], 35.3, 2.6, 6); hip([[-67.5, -2], [-54, -2], [-54, 69], [-67.5, 69]], 35.3, 2.6, 6)
  box(W, -66, -54.5, 70, 84, 35.3, 40, 'z-'); hip([[-66.3, 69.7], [-54.2, 69.7], [-54.2, 84.3], [-66.3, 84.3]], 40, 1.3, 5); m.R.quad([-66.3, 84.3, 40], [-54.2, 84.3, 40], [-54.2, 69.7, 40], [-66.3, 69.7, 40])
  box(W, 66.5, 73, 30, 41, 35.3, 38.9, 'z-'); box(m.R, 66.2, 73.3, 29.7, 41.3, 38.9, 39.1)
  prism(W, [...HALL].reverse().reverse(), -LIFT, 7.4, false); { const c: V3 = [-0.5, 31, 9], r = offset(HALL, 0.35, true).map((q) => [...q, 7.4] as V3); r.forEach((a, i) => m.R.tri(a, r[(i + 1) % r.length], c)); m.R.cap(r, false) }
  box(W, -9.2, 7.6, 10.8, 18.4, -LIFT, 6.2, 'z-'); void G
  lathe(W, [0, -3], [[0.16, 50.2], [0.08, 61]], fine ? 6 : 4, true)
  if (fine) for (const [p, z] of [[m.FY, 58.1], [m.FB, 59.4]] as [Part, number][]) { const q = [0.05, 1.3, 2.6, 3.9].map((x, i) => [x, -3 + [0, 0.25, -0.15, 0.2][i]] as P2); for (let i = 0; i < 3; i++) { const a = q[i], b = q[i + 1], c: P2 = [a[0], a[1] + 0.06], d: P2 = [b[0], b[1] + 0.06], e = z + 1.3; p.quad([...a, z], [...b, z], [...b, e], [...a, e]); p.quad([...d, z], [...c, z], [...c, e], [...d, e]); p.quad([...a, e], [...b, e], [...d, e], [...c, e]); p.quad([...c, z], [...d, z], [...b, z], [...a, z]); if (i === 2) p.quad([...b, z], [...d, z], [...d, e], [...b, e]) } }

  raise([...new Set(Object.values(m))], LIFT)
  const mats: Record<keyof M, MaterialSpec> = { W: WHITE, G: GREY, B: GRANITE, C: BRONZE, GL: GLASS, R: ROOF, O: OCHRE, D: OAK, P: POLISHED, I: IRON, FB: BLUE, FY: YELLOW }, seen = new Set<Part>()
  return (Object.keys(mats) as (keyof M)[]).filter((k) => !seen.has(m[k]) && seen.add(m[k])).map((k) => ({ part: m[k], material: mats[k] }))
}
const stairs: P2[] = Array.from({ length: 9 }, (_, i) => [5.4 + i * 4.4, 8.8 + i * 4.4] as P2)

if (import.meta.main) for (const fine of [false, true]) { // a tighter fit than the shared writer's: this front is long
  const used = building(fine).filter((p) => p.part.triangles), tris = () => used.reduce((t, p) => t + p.part.triangles, 0), id = 'kyiv-government-building'
  const n = closeUp(used, roomFor(tris(), fine ? 39600 : 6500, writeGlb(id, used).length, fine ? 1.572e6 : 255800)), glb = writeGlb('Government Building, Kyiv', used)
  writeFileSync(join(import.meta.dir, `../models/${id}${fine ? '.detail' : ''}.glb`), glb)
  console.log(`${id} ${fine ? 'detail' : 'low'}: ${tris()} triangles (${n} closing), ${(glb.length / 1024).toFixed(0)} KB, ${used.length} materials`)
}
