/**
 * Mountain Rafting, the Intamin river rapids of Heide Park, Soltau: the
 * station group. Procedural, CC0-1.0.
 * bun generators/heidepark-mountain-rafting.ts
 * Writes models/heidepark-mountain-rafting.glb and
 * models/heidepark-mountain-rafting.detail.glb. The ramp, outlook and weirs
 * 100 m west are heidepark-mountain-rafting-canyon, which shares this file's
 * helpers.
 *
 * The river itself lies in the ground and is the map's; this is what is
 * built over and along it: the hall with its roofed queue out over the round
 * boarding platform, the conveyor lift under a roofed gate, the raft shed
 * with its two shingled spires, the covered bridge over the lake, the railed
 * terrace on its retaining wall from the bridge to the hall's gable, and the
 * artificial rock whose crest path comes in at a door on the upper floor.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at the anchor. y = 0 is 69.5 m NHN, the lake.
 *
 * Sources
 * - OpenStreetMap (ODbL): channel way/28393493 and tunnel way/38147658, hall
 *   way/129229955, covered bridge way/1211292057 and way/1211292056.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : every roof, deck and rail
 *   height, the terrace (72.2 m at the bridge, 73 m at the hall), the ground.
 * - LGLN (2026), DOP20 aerial of 2026-05-02, and the one of 2024-09-06, CC BY
 *   4.0: outlines, the platform, and that all of it still stands.
 *
 * Photos (Wikimedia Commons), all evidence
 * - "Heide Park Resort , Soltau. - panoramio (40).jpg", "(41)", "(42)",
 *   "(57)", "(58)", "(65)", Sami The Jaguar, CC BY 3.0, 26 June 2011: the
 *   ride from the tower in the north; (65) has the terrace, its rails and
 *   ivied wall, and the door of the crest path; "(22)": lift, gate and raft
 *   shed from the covered bridge.
 * - "HePaMountRaftStat.jpg", Stefan Scheer, CC BY-SA 3.0, 2007: the platform
 *   and the queue's cabin.
 *
 * Measured: all roofs and decks in plan and height, the terrace's edges by
 * the bridge, the lift's crest under the gate and its fall to the river.
 * Estimated: the hall's walls and upper floor, and the terrace in front of
 * its gable, which trees and roofs hide; the lift's side stairs and the
 * landings they end on, which its gate hides; the number of trestles; the rock's facets.
 * Left out: the river, its kerbs at ground level, lakes, rafts, guide booms,
 * boulders, planting. A conifer hides the footbridge's last 8 m before the
 * covered bridge in the aerials; drawn straight on, as OpenStreetMap has it.
 * Stand apart: the round hall (heidepark-grottenblitz); the
 * beer garden; and the half-timbered hall north of the river.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { add, mul, unit, poly, tube, slab, walls, toLonLat, type P2 } from './heidepark-krake'
import { gable } from './heidepark-wildwasserbahn'

const DATUM = 69.5
const TIMBER = finish('timber', 0x7a4c36)
const SHINGLE = finish('shingles', 0x8b857d)
const ROCK = finish('rock', 0xa19d95)
const FALLS = finish('falls', 0xe2e9e8, 0.5)
const DECK = finish('deck', 0xb29c88)
export type Parts = Record<'timber' | 'shingle' | 'rock' | 'falls' | 'deck' | 'window', Part>

export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) }
const len = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
interface St { p: V3; t: P2; n: P2 }
/** Stations along a chain of [x, y, z], smoothed when `curve`, about `step` m apart. */
export function stations(c: V3[], step: number, curve = true): St[] {
  const out: V3[] = []
  for (let i = 0; i + 1 < c.length; i++) {
    const R = [c[Math.max(0, i - 1)], c[i], c[i + 1], c[Math.min(c.length - 1, i + 2)]], m = Math.max(1, Math.round(len([R[1][0], R[1][1]], [R[2][0], R[2][1]]) / step))
    for (let j = 0; j < m; j++) {
      const t = j / m, f = (k: number) => { const [a, b, d, e] = R.map((r) => r[k]); return curve && k < 2 ? 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t) : b + (d - b) * t }
      out.push([f(0), f(1), f(2)])
    }
  }
  out.push(c[c.length - 1])
  return out.map((p, i) => { const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { p, t, n: [-t[1], t[0]] } })
}
export const off = (s: St, o: number, z = 0): V3 => [s.p[0] + s.n[0] * o, s.p[1] + s.n[1] * o, s.p[2] + z]

/** A railing along `pts` (deck level), as a band far off and rails, posts and braces close up. */
export function rail(P: Parts, pts: V3[], fine: boolean, brace = false, h = 1.1) {
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], up = (p: V3, z: number): V3 => [p[0], p[1], p[2] + z], n: V3 = unit([-(b[1] - a[1]), b[0] - a[0], 0]), L = Math.hypot(...sub(b, a))
    if (!fine) { for (const s of [1, -1]) poly(P.timber, [up(a, 0.35), up(b, 0.35), up(b, h), up(a, h)], mul(n, s)); continue }
    const at = (f: number, z: number): V3 => up(add(a, mul(sub(b, a), f)), z), d = mul(sub(b, a), 0.5)
    slab(P.timber, at(0.5, h - 0.07), d, mul(n, 0.07), [0, 0, 0.07], 'aA')
    slab(P.timber, at(0.5, 0.25), d, mul(n, 0.05), [0, 0, 0.06], 'aA')
    const m = Math.max(1, Math.round(L / 2))
    for (let k = 0; k < m; k++) {
      slab(P.timber, at(k / m, h / 2), mul(n, 0.08), mul(unit(sub(b, a)), 0.08), [0, 0, h / 2], 'd')
      if (brace) for (const [u, v] of [[0.25, h - 0.14], [h - 0.14, 0.25]]) { const A = at(k / m, u), B = at((k + 1) / m, v); for (const s of [1, -1]) poly(P.timber, [up(A, -0.06), up(B, -0.06), up(B, 0.06), up(A, 0.06)], mul(n, s)) }
      else { const q = Math.max(2, Math.round(L / m / 0.5)); for (let j = 1; j < q; j++) { const c = at((k + j / q) / m, 0), w = mul(unit(sub(b, a)), 0.07); for (const s of [1, -1]) poly(P.timber, [sub(up(c, 0.25), w), add(up(c, 0.25), w), add(up(c, h - 0.1), w), sub(up(c, h - 0.1), w)], mul(n, s)) } }
    }
  }
  if (fine) { const e = pts[pts.length - 1]; slab(P.timber, [e[0], e[1], e[2] + h / 2], [0.09, 0, 0], [0, 0.09, 0], [0, 0, h / 2 + 0.01], 'd') }
}

/** A plank bridge: deck, side beams, railings, trestles down to `base` every `bay` m. */
export function bridge(P: Parts, st: St[], w: number, fine: boolean, o: { base: number; bay: number; brace?: boolean; lamps?: boolean; from?: number; to?: number }) {
  const h = w / 2
  for (let i = 0; i + 1 < st.length; i++) {
    const a = st[i], b = st[i + 1]
    poly(P.deck, [off(a, h), off(a, -h), off(b, -h), off(b, h)], [0, 0, 1])
    poly(P.timber, [off(a, h, -0.45), off(a, -h, -0.45), off(b, -h, -0.45), off(b, h, -0.45)], [0, 0, -1])
    for (const s of [1, -1]) poly(P.timber, [off(a, s * h), off(b, s * h), off(b, s * h, -0.45), off(a, s * h, -0.45)], [a.n[0] * s, a.n[1] * s, 0])
  }
  for (const [e, s] of [[st[0], -1], [st[st.length - 1], 1]] as const) poly(P.timber, [off(e, h), off(e, -h), off(e, -h, -0.45), off(e, h, -0.45)], [e.t[0] * s, e.t[1] * s, 0])
  for (const s of [1, -1]) rail(P, st.map((q) => off(q, s * (h - 0.08))), fine, o.brace)
  const end = st.length - 1 - (o.to ?? 0)
  let d = -(o.from ?? o.bay / 2), l = 0
  for (let i = 1; i < st.length - 1; i++) {
    const L = Math.hypot(...sub(st[i].p, st[i - 1].p)); d += L; l += L
    const s = st[i], z = (v: number) => v - s.p[2]
    if (d >= 0 && i < end) {
      d -= o.bay
      const r = fine ? 0.13 : 0.16, n = fine ? 5 : 3
      // Two struts to one footing, and a raker out on the other side.
      for (const q of [1, -1]) tube(P.timber, [off(s, 0.2 * q, z(o.base + 0.7)), off(s, q * (h - 0.15), -0.4)], [r, r], n)
      tube(P.timber, [off(s, h + 1.5, z(o.base + 0.3)), off(s, h - 0.1, -0.4)], [r, r], n)
      slab(P.rock, off(s, 0, z(o.base + 0.2)), [s.n[0] * 0.6, s.n[1] * 0.6, 0], [s.t[0] * 0.45, s.t[1] * 0.45, 0], [0, 0, 0.6], 'd')
      if (fine) slab(P.rock, off(s, h + 1.5, z(o.base + 0.1)), [s.n[0] * 0.4, s.n[1] * 0.4, 0], [s.t[0] * 0.4, s.t[1] * 0.4, 0], [0, 0, 0.4], 'd')
      if (fine) slab(P.timber, off(s, 0.35, -0.5), [s.n[0] * (h + 0.7), s.n[1] * (h + 0.7), 0], [s.t[0] * 0.12, s.t[1] * 0.12, 0], [0, 0, 0.12])
    }
    // Lantern posts, alternating sides.
    if (o.lamps && fine && l > 6.5) { l = 0; const q = i % 2 ? 1 : -1, b = off(s, q * h, 0); tube(P.timber, [b, add(b, [0, 0, 2.6])], [0.1, 0.1], 4); const e = add(b, [-s.n[0] * q * 0.7, -s.n[1] * q * 0.7, 2.45]); slab(P.timber, mul(add(add(b, [0, 0, 2.45]), e), 0.5), [s.n[0] * 0.4, s.n[1] * 0.4, 0], [s.t[0] * 0.07, s.t[1] * 0.07, 0], [0, 0, 0.07]); slab(P.window, add(e, [0, 0, -0.35]), [0.13, 0, 0], [0, 0.13, 0], [0, 0, 0.2]) }
  }
}

/** A run of artificial rock: [x, y, top], `w` half wide, `base` on each side. */
export function rock(P: Parts, chain: V3[], w: number, base: [number, number], fine: boolean, seed: number, cap = true) {
  const st = stations(chain, fine ? 1.7 : 3.4)
  const sec = st.map((s, i) => {
    const j = (k: number, a: number) => (hash(seed + i * 9.1 + k) - 0.5) * a, top = s.p[2] + j(0, Math.min(0.7, w * 0.5)), [b0, b1] = base
    const row: [number, number][] = [[-1.05, b0], [-0.95, b0 + (top - b0) * 0.45], [-0.62, top - Math.min((top - b0) * 0.18, w * 0.5)], [0, top], [0.6, top - Math.min((top - b1) * 0.2, w * 0.55)], [0.92, b1 + (top - b1) * 0.4], [1.0, b1]]
    return row.map(([o, z], k) => { const e = k === 0 || k === 6 ? 0 : 1, q = off(s, w * (o + j(k + 10, 0.35)), 0); return [q[0] + s.t[0] * j(k + 20, 0.8) * e, q[1] + s.t[1] * j(k + 20, 0.8) * e, z + e * j(k + 30, Math.min(0.7, w * 0.45))] as V3 })
  })
  for (let i = 0; i + 1 < sec.length; i++) for (let k = 0; k < 6; k++) {
    const s = st[i], o = (k - 2.5) / 2.5, n: V3 = [s.n[0] * o, s.n[1] * o, 1 - Math.abs(o) * 0.6], [A, B, C, D] = [sec[i][k], sec[i][k + 1], sec[i + 1][k + 1], sec[i + 1][k]]
    if ((i + k) % 2) { poly(P.rock, [A, B, C], n); poly(P.rock, [A, C, D], n) } else { poly(P.rock, [A, B, D], n); poly(P.rock, [B, C, D], n) }
  }
  if (cap) for (const [i, s] of [[0, -1], [sec.length - 1, 1]] as const) for (let k = 1; k < 6; k++) poly(P.rock, [sec[i][0], sec[i][k], sec[i][k + 1]], [st[i].t[0] * s, st[i].t[1] * s, 0.05])
}

/** An overflowing weir: a wall `w` wide with a rib along the top and curtains of water on `sides`. */
export function weir(P: Parts, chain: V3[], w: number, base: number, sides: number[], fine: boolean, rib: number | null, seed: number) {
  const st = stations(chain, fine ? 2 : 4), h = w / 2
  for (let i = 0; i + 1 < st.length; i++) {
    const a = st[i], b = st[i + 1], z = (s: St) => base - s.p[2]
    poly(P.rock, [off(a, h), off(a, -h), off(b, -h), off(b, h)], [0, 0, 1])
    for (const s of [1, -1]) {
      const n: V3 = [a.n[0] * s, a.n[1] * s, 0]
      poly(P.rock, [off(a, s * h), off(b, s * h), off(b, s * h, z(b)), off(a, s * h, z(a))], n)
      if (!sides.includes(s)) continue
      const m = fine ? 3 : 1, at = (f: number, o: number, u: number): V3 => { const A = off(a, s * (h + o), u), B = off(b, s * (h + o), u); return add(mul(A, 1 - f), mul(B, f)) }
      if (fine) poly(P.falls, [at(0, 0.12, -0.2), at(1, 0.12, -0.2), at(1, 0.3, z(a) + 0.1), at(0, 0.3, z(a) + 0.1)], n)
      for (let k = 0; k < m; k++) {
        const j = fine ? hash(seed + i * 5 + k) * 0.22 : 0.1, f0 = k / m, f1 = (k + 1) / m, foot = z(a) + 0.15
        poly(P.falls, [at(f0, 0.04, 0.03), at(f1, 0.04, 0.03), at(f1, 0.18 + j, -0.35), at(f0, 0.18 + j, -0.35)], [n[0], n[1], 0.6], true)
        poly(P.falls, [at(f0, 0.18 + j, -0.35), at(f1, 0.18 + j, -0.35), at(f1, 0.4 + j, foot), at(f0, 0.4 + j, foot)], n, true)
        poly(P.falls, [at(f0, 0.04, 0.03), at(f1, 0.04, 0.03), at(f1, -0.5, 0.03), at(f0, -0.5, 0.03)], [0, 0, 1])
      }
    }
    if (rib !== null) { const r = 0.16; for (const s of [1, -1]) poly(P.rock, [off(a, rib + s * r), off(b, rib + s * r), off(b, rib + s * r, 0.35), off(a, rib + s * r, 0.35)], [a.n[0] * s, a.n[1] * s, 0]); poly(P.rock, [off(a, rib + r, 0.35), off(b, rib + r, 0.35), off(b, rib - r, 0.35), off(a, rib - r, 0.35)], [0, 0, 1]) }
  }
  for (const [e, s] of [[st[0], -1], [st[st.length - 1], 1]] as const) poly(P.rock, [off(e, h), off(e, -h), off(e, -h, base - e.p[2]), off(e, h, base - e.p[2])], [e.t[0] * s, e.t[1] * s, 0])
}

/** A local frame: u along `a` (radians from east), v to its left. */
export const frame = (c: P2, a: P2) => { const L = Math.hypot(...a), d: P2 = [a[0] / L, a[1] / L]; return { q: (u: number, v: number, z: number): V3 => [c[0] + d[0] * u - d[1] * v, c[1] + d[1] * u + d[0] * v, z], u: [d[0], d[1], 0] as V3, v: [-d[1], d[0], 0] as V3 } }
type Fr = ReturnType<typeof frame>
export const post = (P: Parts, f: Fr, u: number, v: number, z0: number, z1: number, r = 0.13) => slab(P.timber, f.q(u, v, (z0 + z1) / 2), mul(f.u, r), mul(f.v, r), [0, 0, (z1 - z0) / 2], 'dD')
/** A panel on a wall: spans `w` along `d` from `o`, z0 to z1, facing `n`. */
export const panel = (p: Part, o: V3, d: V3, w: number, z0: number, z1: number, n: V3, lift = 0.03) => { const a = add(o, mul(n, lift)), b = add(a, mul(d, w)); poly(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n) }
/** An X-braced post pair. */
function xbrace(P: Parts, a: V3, b: V3, z0: number, z1: number) { const n = unit([-(b[1] - a[1]), b[0] - a[0], 0]); for (const [u, v] of [[z0, z1], [z1, z0]]) for (const s of [1, -1]) poly(P.timber, [[a[0], a[1], u - 0.09], [b[0], b[1], v - 0.09], [b[0], b[1], v + 0.09], [a[0], a[1], u + 0.09]], mul(n, s)) }

/** A shingled spire on a louvred box. */
function spire(P: Parts, f: Fr, u: number, v: number, z0: number, zb: number, top: number, box: number, r: number, fine: boolean) {
  const c = f.q(u, v, 0), sq = (h: number, z: number) => [f.q(u - h, v - h, z), f.q(u + h, v - h, z), f.q(u + h, v + h, z), f.q(u - h, v + h, z)]
  walls(P.timber, sq(box, 0).map((p) => [p[0], p[1]] as P2), z0, zb)
  // Flared: steep above, flatter at the eaves.
  const A = sq(r, zb - 0.1), B = sq(r * 0.42, zb + (top - zb) * 0.42), T: V3 = [c[0], c[1], top]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = sub(mul(add(A[i], A[j]), 0.5), [c[0], c[1], zb]), n: V3 = [m[0], m[1], r]; poly(P.shingle, [A[i], A[j], B[j], B[i]], n); poly(P.shingle, [B[i], B[j], T], [m[0], m[1], r * 0.4]) }
  poly(P.timber, A, [0, 0, -1])
  if (fine) tube(P.timber, [[T[0], T[1], top - 0.15], [T[0], T[1], top + 0.35]], [0.07, 0.03], 4)
}

function coveredBridge(P: Parts, fine: boolean) {
  // The covered bridge: braced railings, posts, a long shingled roof.
  const f = frame([98.3, -246], [0.938, 0.346]), L = 13.6, W = 1.55, z = 71.95
  bridge(P, stations([[...f.q(-L, 0, z)] as V3, [...f.q(L, 0, z)] as V3], fine ? 27.2 : 27.2, false), W * 2, fine, { base: 69.4, bay: 99, brace: true })
  gable(P.shingle, f.q(-L - 0.3, 0, 75.65), f.q(L + 0.3, 0, 75.65), [{ h: 2.15, dz: 0.8 }, { h: 2.15, dz: 0.8 }], 0.16, P.timber)
  for (let i = 0; i <= 8; i += fine ? 1 : 2) { const u = -L + 0.2 + (i / 8) * (2 * L - 0.4); for (const s of [1, -1]) { post(P, f, u, s * W, z - 0.4, 74.95); if (fine) for (const e of [1, -1]) if (Math.abs(u + e) < L) tube(P.timber, [f.q(u, s * W, 74.2), f.q(u + e * 0.8, s * W, 74.9)], [0.07, 0.07], 4) } }
  for (const u of [-6.5, 2.5, 9.5]) { slab(P.rock, f.q(u, 0, 69.7), mul(f.u, 0.6), mul(f.v, 1.3), [0, 0, 0.5], 'd'); for (const s of [1, -1]) { tube(P.timber, [f.q(u, s * 0.8, 70), f.q(u, s * 1.4, z - 0.4)], [0.17, 0.17], fine ? 6 : 4); tube(P.timber, [f.q(u, s * 0.9, 70.1), f.q(u + 1.7, s * 1.3, z - 0.4)], [0.12, 0.12], fine ? 5 : 3); tube(P.timber, [f.q(u, s * 0.9, 70.1), f.q(u - 1.7, s * 1.3, z - 0.4)], [0.12, 0.12], fine ? 5 : 3) } }
}

/** The covered bridge goes on west as an open one, round the lake's end to the bank (way/38147656, 38147657). */
function footbridge(P: Parts, fine: boolean) {
  const west: V3[] = [[85.54, -250.7, 71.95], [82.8, -251.6, 72.05], [80, -251.3, 72.1], [76.9, -250.3, 72.1], [73.4, -248.5, 72.1], [69.1, -246.5, 72.1], [64.8, -244.5, 72.1], [60.5, -242.7, 72.1], [56.2, -241.2, 72.1], [52.3, -240.4, 72.1], [48.8, -241, 72.1], [46.5, -242.5, 72.1], [44, -245, 72.1], [41.6, -247, 72.1]]
  bridge(P, stations(west, fine ? 2 : 4.5), 2.6, fine, { base: 69.4, bay: 5.5, lamps: true, from: 9 })
}

function station(P: Parts, fine: boolean) {
  const f = frame([126, -232], [0.952, 0.305]), R = 82, L = 6.7, W = 8.45, dz = 3.4, g = 69.6, u0 = -5.2, u1 = 5.6, v1 = 7.1, t = (v: number) => R - 0.22 - (Math.abs(v) * dz) / W
  gable(P.shingle, f.q(-L, 0, R), f.q(L, 0, R), [{ h: W, dz }, { h: W, dz }], 0.24, P.timber)
  for (const s of [1, -1]) for (const v of [2.1, 4.2, 6.3]) for (const [a, b] of [[-6.2, 6.2]]) { const y = R - (v * dz) / W + 0.09; slab(P.timber, f.q((a + b) / 2, s * v, y), mul(f.u, (b - a) / 2), mul(f.v, 0.11), [0, 0, 0.11], 'd') }
  slab(P.timber, f.q(-0.4, 0.6, 82.3), mul(f.u, 0.45), mul(f.v, 0.45), [0, 0, 0.75], 'd')
  const ring = [f.q(u0, -v1, 0), f.q(u1, -v1, 0), f.q(u1, v1, 0), f.q(u0, v1, 0)].map((p) => [p[0], p[1]] as P2)
  walls(P.timber, ring, g, t(v1))
  for (const [u, s] of [[u0, -1], [u1, 1]] as const) poly(P.timber, [f.q(u, -v1, t(v1)), f.q(u, v1, t(v1)), f.q(u, 0, t(0))], mul(f.u, s))
  // West gable: two carved balconies, shutters, windows.
  const W0 = (v: number, z: number) => f.q(u0, v, z), w = mul(f.u, -1)
  for (const [z, h] of [[75.6, 5.4], [78.7, 3.4]]) { slab(P.deck, f.q(u0 - 0.65, 0, z), mul(f.u, 0.65), mul(f.v, h), [0, 0, 0.12]); rail(P, [f.q(u0 - 1.2, -h, z + 0.1), f.q(u0 - 1.2, h, z + 0.1)], fine, false, 1); for (const s of [1, -1]) if (fine) tube(P.timber, [f.q(u0, s * h * 0.8, z - 0.9), f.q(u0 - 1.1, s * h * 0.8, z - 0.1)], [0.09, 0.09], 4) }
  for (const [v, z] of [[-3.6, 76.4], [-1, 76.4], [1.8, 76.4], [4.4, 76.4], [-1.5, 79.3], [0.6, 79.3]]) { panel(P.window, W0(v - 0.05, z), f.v, 0.95, z, z + 1.25, w, 0.04); if (fine) for (const s of [-0.55, 1.05]) panel(P.shingle, W0(v + s - 0.05, z), f.v, 0.42, z, z + 1.25, w, 0.06) }
  // North and south long walls: windows under the eaves, and the crest path's door.
  for (const s of [1, -1]) for (const u of s > 0 ? (fine ? [-3.9, -1.9, -0.1, 2.9, 4.5] : [-3, -1, 3.3]) : fine ? [-3.9, -1.9, 0.1, 2.1, 4] : [-3, 0.4, 3.6]) panel(P.window, f.q(u - 0.5, s * v1, 0), f.u, fine ? 1 : 1.7, 76.3, 77.6, mul(f.v, s), 0.04)
  panel(P.deck, f.q(0.7, v1, 0), f.u, 1.2, 76.3, 78.4, f.v, 0.05)
  if (fine) for (const [u, z, a, b] of [[0.7, 77.35, 0.07, 1.05], [1.9, 77.35, 0.07, 1.05], [1.3, 78.4, 0.67, 0.07], [1.3, 76.75, 0.6, 0.07], [1.3, 77.9, 0.6, 0.07]]) slab(P.timber, f.q(u, v1 + 0.05, z), mul(f.u, a), mul(f.v, 0.06), [0, 0, b])
  // The queue's gallery, out over the platform to its cabin.
  const G = 75.6, k = frame([141.2, -230], [0.955, 0.297]), a0 = -9, a1 = 9.2
  gable(P.shingle, k.q(a0 - 0.6, 0, 79.4), k.q(3.3, 0, 79.4), [{ h: 2.35, dz: 0.95 }, { h: 2.35, dz: 0.95 }], 0.18, P.timber, [true, false])
  gable(P.shingle, k.q(3.3, 0, 79.42), k.q(a1 + 0.9, 0, 79.42), [{ h: 3.55, dz: 1.35 }, { h: 3.55, dz: 1.35 }], 0.18, P.timber)
  slab(P.deck, k.q(-2.6, 0, G - 0.15), mul(k.u, 6.4), mul(k.v, 1.71), [0, 0, 0.15])
  for (const s of [1, -1]) {
    rail(P, [k.q(a0, s * 1.75, G), k.q(3.8, s * 1.75, G)], fine, true)
    for (const u of fine ? [-8.8, -5.7, -2.6, 0.5, 3.6] : [-8.8, -3, 3.6]) post(P, k, u, s * 1.75, 71, 78.45, 0.15)
    if (fine) for (const u of [-8.8, -5.7, -2.6, 0.5]) xbrace(P, k.q(u, s * 1.75, 0), k.q(u + 3.1, s * 1.75, 0), G - 1.1, G - 0.25)
    for (const u of [4.4, 8.6]) post(P, k, u, s * 2.4, 71, G, 0.15)
  }
  const cab = [k.q(3.8, -2.5, 0), k.q(a1, -2.5, 0), k.q(a1, 2.5, 0), k.q(3.8, 2.5, 0)].map((p) => [p[0], p[1]] as P2)
  walls(P.timber, cab, G - 0.3, 78.45); poly(P.timber, cab.map((p) => [p[0], p[1], G - 0.3] as V3), [0, 0, -1])
  poly(P.timber, [k.q(a1, -2.5, 78.4), k.q(a1, 2.5, 78.4), k.q(a1, 0, 79.2)], k.u)
  for (const s of [1, -1]) for (const u of [4.3, 6.8]) panel(P.window, k.q(u, s * 2.5, 0), k.u, 1.8, 76.9, 78, mul(k.v, s), 0.04)
  for (const v of [-2, 0.2]) panel(P.window, k.q(a1, v, 0), k.v, 1.8, 76.9, 78, k.u, 0.04)
  // The platform: a disc of planks on a dark skirt, with the river round it.
  const c: P2 = [147.3, -227.7], r = 9.3, Z = 72.9, n = fine ? 36 : 20, arc: P2[] = []
  for (let i = 0; i <= n; i++) { const a = (118 - (i / n) * 262) * (Math.PI / 180); arc.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]) }
  const edge: P2[] = [[136.2, -220.6], ...arc, [138.4, -233.4], [138.8, -229.4]]
  edge.forEach((p, i) => { const q = edge[(i + 1) % edge.length]; poly(P.deck, [[c[0], c[1], Z], [p[0], p[1], Z], [q[0], q[1], Z]], [0, 0, 1]) })
  walls(P.timber, edge, 70, Z)
  slab(P.deck, f.q(9.2, 1, Z - 0.2), mul(f.u, 3.8), mul(f.v, 1.9), [0, 0, 0.2])
  const zp = (p: P2): V3 => [p[0], p[1], Z]
  rail(P, [zp([138.8, -229.4]), zp([136.2, -220.6]), zp([142, -219.4])], fine, true)
  rail(P, [zp([138.4, -233.4]), zp([141.4, -234.6])], fine, true)
  // The basin's outer wall.
  weir(P, [[121.4, -214, 72.8], [131, -214.6, 73], [140, -215.2, 73], [147, -214.6, 72.8], [153.5, -216, 72.8], [158.6, -220.4, 72.8], [160.6, -226.6, 72.8], [160, -233, 72.8], [156.4, -238.4, 72.8], [151, -241, 72.8]], 0.5, 70.4, [], fine, null, 5)
}

/** The railed terrace between the covered bridge and the hall's gable, on its retaining wall. */
function terrace(P: Parts, fine: boolean) {
  // Lake edge, and opposite it the inner edge: the river side, then along the gable.
  const lake: V3[] = [[110.5, -239.85, 71.95], [113, -239, 72.3], [115, -238, 72.6], [116.4, -236.6, 72.8], [117.1, -234.8, 72.95], [117.2, -232.8, 73]]
  const inner: V3[] = [[111.6, -242.75, 71.95], [114, -242, 72.4], [117.3, -241.3, 72.7], [123.3, -240.35, 72.85], [122.05, -236.5, 72.95], [120.7, -232.2, 73]]
  const st = stations(lake, fine ? 1 : 2), N = st.map((q) => q.p), S: V3[] = [], lerp = (a: V3, b: V3, t: number) => add(mul(a, 1 - t), mul(b, t))
  for (let i = 0; i + 1 < lake.length; i++) { const m = Math.max(1, Math.round(len([lake[i][0], lake[i][1]], [lake[i + 1][0], lake[i + 1][1]]) / (fine ? 1 : 2))); for (let j = 0; j < m; j++) S.push(lerp(inner[i], inner[i + 1], j / m)) }
  S.push(inner[inner.length - 1])
  const B = 69, face = (a: V3, b: V3, n: V3) => poly(P.rock, [a, b, [b[0], b[1], B], [a[0], a[1], B]], n)
  for (let i = 0; i + 1 < N.length; i++) { poly(P.rock, [N[i], S[i], S[i + 1]], [0, 0, 1]); poly(P.rock, [N[i], S[i + 1], N[i + 1]], [0, 0, 1]) }
  // The wall, bulging with ivy close up, under a coping.
  const row = (i: number, k: number): V3 => { const z = N[i][2] - 0.25, e = i === 0 || i === N.length - 1 ? 0 : 1; return off(st[i], e * (0.05 + hash(i * 7.3 + k * 3.1) * 0.35), k === 3 ? B - N[i][2] : -0.25 - ((z - B) * k) / 3) }
  for (let i = 0; i + 1 < N.length; i++) {
    const n: V3 = [st[i].n[0], st[i].n[1], 0]
    if (!fine) { face(N[i], N[i + 1], n); continue }
    for (let k = 0; k < 3; k++) { const [A, C, D, E] = [row(i, k), row(i + 1, k), row(i + 1, k + 1), row(i, k + 1)]; poly(P.rock, [A, C, D], n); poly(P.rock, [A, D, E], n) }
    const [a, b] = [st[i], st[i + 1]]
    poly(P.rock, [off(a, 0.45), off(b, 0.45), off(b, 0.45, -0.25), off(a, 0.45, -0.25)], n)
    poly(P.rock, [off(a, 0), off(b, 0), off(b, 0.45), off(a, 0.45)], [0, 0, 1]); poly(P.rock, [off(a, 0, -0.25), off(b, 0, -0.25), off(b, 0.45, -0.25), off(a, 0.45, -0.25)], [0, 0, -1])
  }
  for (let i = 0; i < 3; i++) face(inner[i], inner[i + 1], [0.3, -1, 0])
  face(N[0], S[0], [-1, 0.4, 0]); face(N[N.length - 1], S[S.length - 1], [0, 1, 0])
  if (fine) for (const [e, s] of [[st[0], -1], [st[st.length - 1], 1]] as const) poly(P.rock, [off(e, 0), off(e, 0.45), off(e, 0.45, -0.25), off(e, 0, -0.25)], [e.t[0] * s, e.t[1] * s, 0])
  // Post and rail, two round logs high.
  for (const line of [[...st.map((q) => off(q, -0.12)), add(inner[5], [-0.1, -0.12, 0])], inner.slice(0, 4).map((p) => add(p, [0, 0.12, 0]))]) {
    if (!fine) { rail(P, line, false); continue }
    for (const h of [0.55, 1.05]) tube(P.timber, line.map((p) => add(p, [0, 0, h])), line.map(() => 0.08), 5)
    let d = 2
    line.forEach((p, i) => { if (i) d += Math.hypot(...sub(p, line[i - 1])); if (d >= 1.9 || i === line.length - 1) { d = 0; slab(P.timber, add(p, [0, 0, 0.53]), [0.09, 0, 0], [0, 0.09, 0], [0, 0, 0.55], 'dD') } })
  }
}

function lift(P: Parts, fine: boolean) {
  // The climb runs on under the gate to a crest and down to the river behind it (DOM1 along the belt).
  const f = frame([106, -250.2], [0.965, 0.262]), prof: P2[] = [[8, 69.75], [11, 69.75], [35, 73.32], [38, 73], [44, 71.6]], TOP = 29.5, HEAD = 35
  const z = (u: number) => { const i = Math.max(1, prof.findIndex((p) => p[0] >= u)), [a, b] = [prof[i - 1], prof[i]]; return a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]) }
  const cuts = (a: number, b: number) => { const c = [a, ...prof.map((p) => p[0]).filter((u) => u > a && u < b), b]; return c.slice(1).map((u, i) => [c[i], u]) }
  const strip = (p: Part, v0: number, v1: number, up: number, a: number, b: number) => { for (const [c, d] of cuts(a, b)) poly(p, [f.q(c, v0, z(c) + up), f.q(c, v1, z(c) + up), f.q(d, v1, z(d) + up), f.q(d, v0, z(d) + up)], [0, 0, 1]) }
  // Belt between two low walls, broad stairs on its right, narrow ones left.
  strip(P.timber, -1.7, 1.7, 0.1, 8, 44); strip(P.deck, -5, -2, 0.05, 10, TOP); strip(P.deck, 2, 3.1, 0.35, 12, TOP)
  poly(P.shingle, [f.q(44, -1.7, 69), f.q(44, 1.7, 69), f.q(44, 1.7, z(44) + 0.1), f.q(44, -1.7, z(44) + 0.1)], f.u)
  for (const [v, w, h, end] of [[1.85, 0.15, 0.6, 44], [-1.85, 0.15, 0.6, 44], [-5.15, 0.2, 0.7, TOP], [3.2, 0.12, 0.5, TOP]]) for (const [a, b] of cuts(8, end)) {
    const A = [f.q(a, v - w, z(a) + h), f.q(a, v + w, z(a) + h), f.q(b, v + w, z(b) + h), f.q(b, v - w, z(b) + h)]
    poly(P.shingle, A, [0, 0, 1])
    for (const s of [1, -1]) poly(P.shingle, [f.q(a, v + s * w, 69), f.q(b, v + s * w, 69), f.q(b, v + s * w, z(b) + h), f.q(a, v + s * w, z(a) + h)], mul(f.v, s))
    if (a === 8) poly(P.shingle, [f.q(a, v - w, 69), f.q(a, v + w, 69), A[1], A[0]], mul(f.u, -1)); if (b === end) poly(P.shingle, [f.q(b, v - w, 69), f.q(b, v + w, 69), A[2], A[3]], f.u)
  }
  // Both stairs end on a landing under the gate (estimated: its roof hides them).
  for (const [v0, v1, y, out, inn] of [[-5.35, -2, z(TOP) + 0.05, -5.22, -2.1], [2, 3.32, z(TOP) + 0.35, 3.2, 2.1]]) {
    const u = (TOP + HEAD) / 2, h = (HEAD - TOP) / 2, v = (v0 + v1) / 2, w = (v1 - v0) / 2
    slab(P.deck, f.q(u, v, y - 0.12), mul(f.u, h), mul(f.v, w), [0, 0, 0.12], 'd'); slab(P.shingle, f.q(u, v, (y - 0.24 + 69) / 2), mul(f.u, h - 0.06), mul(f.v, w - 0.06), [0, 0, (y - 0.24 - 69) / 2], 'dD')
    rail(P, [f.q(TOP + 0.1, out, y), f.q(HEAD - 0.1, out, y), f.q(HEAD - 0.1, inn, y)], fine, false, 1)
  }
  if (fine) {
    for (let u = 12; u < 43; u += 0.9) slab(P.deck, f.q(u, 0, z(u) + 0.14), mul(f.u, 0.09), mul(f.v, 1.68), [0, 0, 0.06], 'dbB')
    for (let u = 12; u < 29; u += 0.9) slab(P.shingle, f.q(u, -3.5, z(u) + 0.1), mul(f.u, 0.2), mul(f.v, 1.48), [0, 0, 0.08], 'dbB')
    rail(P, [f.q(11, 2.05, z(11) + 0.1), f.q(TOP - 0.1, 2.05, z(TOP - 0.1) + 0.1)], fine, false, 1)
  }
  // The gate over its head.
  const k = frame([136.8, -242.6], [0.16, -0.987]), g = 71.5
  gable(P.shingle, k.q(-5.4, 0, 78.2), k.q(5.4, 0, 78.2), [{ h: 2.6, dz: 2.1 }, { h: 2.6, dz: 2.1 }], 0.2, P.timber)
  for (const e of [-1, 1]) for (const s of [1, -1]) { for (const u of [4.8, 3.1]) post(P, k, e * u, s * 1.6, g - 1.5, 76.55, 0.17); xbrace(P, k.q(e * 3.1, s * 1.6, 0), k.q(e * 4.8, s * 1.6, 0), g + 0.4, 74.6); if (fine) tube(P.timber, [k.q(e * 3.1, s * 1.6, 74.9), k.q(e * 1.7, s * 1.6, 76.35)], [0.12, 0.12], 4) }
  for (const s of [1, -1]) slab(P.timber, k.q(0, s * 1.6, 76.45), mul(k.u, 5), mul(k.v, 0.14), [0, 0, 0.16])
  // A small gable facing the climb, and the bell turret on the ridge.
  gable(P.shingle, k.q(0, -2.75, 77.75), k.q(0, 0, 77.75), [{ h: 1.5, dz: 1.5 }, { h: 1.5, dz: 1.5 }], 0.16, P.timber, [true, false])
  poly(P.timber, [k.q(-1.2, -2.6, 76.3), k.q(1.2, -2.6, 76.3), k.q(0, -2.6, 77.55)], mul(k.v, -1))
  for (const a of [1, -1]) for (const b of [1, -1]) post(P, k, a * 0.6, b * 0.6, 77.5, 79.1, 0.1)
  const c = k.q(0, 0, 0), sq = [k.q(-1.1, -1.1, 79), k.q(1.1, -1.1, 79), k.q(1.1, 1.1, 79), k.q(-1.1, 1.1, 79)]
  for (let i = 0; i < 4; i++) poly(P.shingle, [sq[i], sq[(i + 1) % 4], [c[0], c[1], 80.6]], add(sub(mul(add(sq[i], sq[(i + 1) % 4]), 0.5), [c[0], c[1], 79]), [0, 0, 1]))
  poly(P.timber, sq, [0, 0, -1])
}

function shed(P: Parts, fine: boolean) {
  const f = frame([110.4, -259], [0.28, -0.96]), R = 75.7, W = 6.3, dz = 3.65, g = 69.2, t = (v: number, r = R, w = W, d = dz) => r - 0.2 - (Math.abs(v) * d) / w
  gable(P.shingle, f.q(-5.7, 0, R), f.q(5.8, 0, R), [{ h: W, dz }, { h: W, dz }], 0.22, P.timber)
  const u0 = -4.4, u1 = 5.2, v1 = 5.2
  // The lake side has the way in, 4.2 m wide and dark behind: a recess.
  const n = mul(f.u, -1), O = 2.1, top = 72, back = u0 + 2.4, wall = (a: V3, b: V3, z0: number, z1: number, m: V3) => poly(P.timber, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], m)
  wall(f.q(u1, -v1, 0), f.q(u1, v1, 0), g, t(v1), f.u)
  for (const s of [1, -1]) { wall(f.q(u0, s * v1, 0), f.q(u1, s * v1, 0), g, t(v1), mul(f.v, s)); wall(f.q(u0, s * O, 0), f.q(u0, s * v1, 0), g, top, n); wall(f.q(u0, s * O, 0), f.q(back, s * O, 0), g, top, mul(f.v, -s)) }
  wall(f.q(u0, -v1, 0), f.q(u0, v1, 0), top, t(v1), n); wall(f.q(back, -O, 0), f.q(back, O, 0), g, top, n)
  poly(P.timber, [f.q(u0, -O, top), f.q(u0, O, top), f.q(back, O, top), f.q(back, -O, top)], [0, 0, -1])
  for (const [u, s] of [[u0, -1], [u1, 1]] as const) poly(P.timber, [f.q(u, -v1, t(v1)), f.q(u, v1, t(v1)), f.q(u, 0, t(0))], mul(f.u, s))
  // Second wing, eastwards.
  const k = frame([115.2, -261.2], [1, 0.02]), r2 = 75.2, w2 = 4.4, d2 = 2.6
  gable(P.shingle, k.q(-4.6, 0, r2), k.q(5.2, 0, r2), [{ h: w2, dz: d2 }, { h: w2, dz: d2 }], 0.22, P.timber)
  walls(P.timber, [k.q(-2, -3.5, 0), k.q(4.2, -3.5, 0), k.q(4.2, 3.5, 0), k.q(-2, 3.5, 0)].map((p) => [p[0], p[1]] as P2), g, t(3.5, r2, w2, d2))
  poly(P.timber, [k.q(4.2, -3.5, t(3.5, r2, w2, d2)), k.q(4.2, 3.5, t(3.5, r2, w2, d2)), k.q(4.2, 0, r2 - 0.2)], k.u)
  spire(P, f, -1.2, 0, 74.6, 76.7, 78.95, 0.8, 1.5, fine)
  spire(P, k, -0.6, 0, 74.2, 76.4, 78.7, 0.8, 1.5, fine)
  // Lake gable: the dark way in under its own little roof, and a shutter.
  const o = (v: number) => f.q(u0, v, 0)
  poly(P.shingle, [f.q(u0, -2.9, 73.3), f.q(u0, 2.9, 73.3), f.q(u0 - 1.7, 2.9, 72.4), f.q(u0 - 1.7, -2.9, 72.4)], [n[0], n[1], 1.5]); poly(P.timber, [f.q(u0, -2.9, 73.12), f.q(u0, 2.9, 73.12), f.q(u0 - 1.7, 2.9, 72.22), f.q(u0 - 1.7, -2.9, 72.22)], [0, 0, -1])
  poly(P.timber, [f.q(u0 - 1.7, -2.9, 72.4), f.q(u0 - 1.7, 2.9, 72.4), f.q(u0 - 1.7, 2.9, 72.22), f.q(u0 - 1.7, -2.9, 72.22)], n); for (const s of [1, -1]) poly(P.timber, [f.q(u0, s * 2.9, 73.3), f.q(u0 - 1.7, s * 2.9, 72.4), f.q(u0 - 1.7, s * 2.9, 72.22), f.q(u0, s * 2.9, 73.12)], mul(f.v, s))
  for (const v of [-2.6, 2.6]) post(P, f, u0 - 1.4, v, g, 72.4, 0.12)
  panel(P.shingle, o(0.6), f.v, 1, 73.6, 74.7, n, 0.05)
  if (fine) for (const s of [1, -1]) { xbrace(P, f.q(u0 - 0.06, s * 2.4, 0), f.q(u0 - 0.06, s * 5, 0), g + 0.6, 71.9); tube(P.timber, [f.q(u0 - 0.1, s * 3.6, 72.2), f.q(u0 - 1, s * 3.6, 73.2)], [0.09, 0.09], 4); slab(P.timber, f.q(u0 - 0.6, s * 3.6, 73.15), mul(f.u, 0.6), mul(f.v, 0.1), [0, 0, 0.1]) }
}

function cliff(P: Parts, fine: boolean) {
  // Artificial rock along the lake, up to the terrace, over the river's tunnel.
  rock(P, [[78, -211.4, 76.6], [83, -210.4, 77.4], [88, -209.6, 77.9], [94, -208.4, 78.2], [100, -207.8, 78.2], [105, -208.2, 78.8]], 2.2, [69.2, 69.2], fine, 71)
  rock(P, [[105.8, -207.4, 76.7], [109.2, -212.2, 76.5], [112.2, -216.4, 76.4], [116.4, -219.6, 76], [120.6, -221.4, 75.4], [124.3, -223.3, 75.3]], 2.5, [69.3, 69.3], fine, 81)
  // The path along its crest to the hall's upper floor.
  bridge(P, stations([[105.6, -208, 77.3], [108.6, -212.6, 77.3], [111.6, -217, 77.2], [116.2, -220.4, 76.8], [120.6, -221.4, 76.5], [123.6, -222.7, 76.3], [125, -224.9, 76.3]], fine ? 2 : 4.5), 1.7, fine, { base: 70, bay: 99 })
}

export interface Model { id: string; name: string; anchor: P2; parts: ((P: Parts, fine: boolean) => void)[] }
/** Write a model's two GLBs, y = 0 at the lakes. */
export function save(m: Model, fine: boolean) {
  const P: Parts = { timber: new Part(), shingle: new Part(), rock: new Part(), falls: new Part(), deck: new Part(), window: new Part() }
  for (const f of m.parts) f(P, fine)
  let height = 0
  for (const p of Object.values(P)) for (let i = 0; i < p.pos.length; i += 3) {
    p.pos[i] -= m.anchor[0]; p.pos[i + 2] += m.anchor[1]
    p.pos[i + 1] = Math.max(0, p.pos[i + 1] - DATUM); height = Math.max(height, p.pos[i + 1])
  }
  const glb = writeGlb(m.name, [
    { part: P.timber, material: TIMBER }, { part: P.shingle, material: SHINGLE }, { part: P.rock, material: ROCK },
    { part: P.falls, material: FALLS }, { part: P.deck, material: DECK }, { part: P.window, material: PALETTE.window },
  ].filter((q) => q.part.triangles), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: +height.toFixed(1) })
  const file = m.id + (fine ? '.detail' : ''), ll = toLonLat(m.anchor)
  Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  console.log(`${file}: ${Object.values(P).reduce((s, p) => s + p.triangles, 0)} triangles, ${glb.length} bytes; height ${height.toFixed(2)} m; anchor ${ll[0].toFixed(7)}, ${ll[1].toFixed(7)}`)
}
if (import.meta.main) for (const fine of [false, true]) save({ id: 'heidepark-mountain-rafting', name: 'Mountain Rafting', anchor: [118, -234], parts: [station, terrace, lift, shed, coveredBridge, footbridge, cliff] }, fine)
