/**
 * NSC Olimpiyskiy, Kyiv, as rebuilt 2008-11 (gmp with the bureau of Y. Serjogin; roof and facade sbp): a two-tier bowl with a running
 * track inside 80 leaning steel columns, which carry a ring-cable roof of white membrane with 640 domes. Coarse and detail model from
 * one set of measures.
 *
 * FRAME. Origin: centroid of OSM relation 1641145, 30.521859 E 50.433371 N; +x east, +y north, bearing 0. Heights in the code are over the
 * pitch; LIFT is added at the end. Columns are counted from the east, counter-clockwise, 11.0 m apart.
 *
 * LIFT 21: the stadium sits in a hillside, its pitch well above the lowest ground the map draws under it (Mapterhorn, coarse here);
 * on the other sides the ground stands that much higher than the lowest point. Less would bury the front rows of the south stand. Below the
 * podium a bare light base shows on the low sides. Both models keep the same corner points at y = 0 so that the map sets them alike.
 *
 * SOURCES. Plan: OpenStreetMap relation 1641145, pitch way 119390033 (ODbL). Figures: sbp.de (306 x 236 m, roof 65 m deep),
 * worldconstructionnetwork.com (80 panels, 640 domes, two outer pressure rings, one inner tension ring), Wikipedia (height 49.5 m).
 * Photos, Wikimedia Commons unless noted; newest from outside 2020:
 *  - "Aerial view of NSC Olimpiyskiy (1)", "(2)", "(3)", Vasyatka1, 2016, CC BY-SA 4.0 (from the south-south-east)
 *  - "НСК Олімпійський", Ягайло Хмельницький, 2020, CC BY-SA 4.0 (west); "P80720-123549 (43532345721)", Sasha India, 2018, CC BY 2.0
 *  - "2018 05 26 Olympiastadion Kiew TVN Mobile Production" (CC BY 4.0) and "... Luftperspektive ..." (CC BY-SA 4.0), TVN Group
 *  - "Kyiv NSC Olimpiyskyi 1", "2", "5", "9", "2012 Olimpiysky - panoramio", "Panorama 2012-05-05 stadium - panoramio", Валерий Дед, CC BY 3.0
 *  - "НСК Olimpijski", Анатолій Гончаров, 2011, CC BY-SA 3.0 (inside, night); "Olimpiyskiy National Sports Complex", CivArmy, 2017,
 *    CC BY-SA 4.0; "Okean Elzy at NSC Olimpiyskiy. Panorama 2", Aleksandr Andreiko, 2014, CC BY-SA 3.0 (night)
 *  - Flickr 22165376239, Aleksandr Osipov, 2015, CC BY-SA 2.0 (inside, night)
 *
 * MEASURED: plan of the columns and rings from a camera fitted to "Aerial view (2)", checked against the west and north-west photos; heights
 * from "НСК Olimpijski" with the goals as scale: top ring 47.5, tips 49.5, bend of the columns 31.5, roof edge 36, upper tier 25.5, screens
 * 24-31. ESTIMATED: sag of the cables, bulge of the domes, number of seat rows, the tunnel, the glazing of the podium; the seats' gold and
 * blue patches follow the photos in share, not place by place. The east side is known only from the air and from inside: there the glass
 * front and podium repeat the other sides.
 * LEFT OUT: footbridges, stairs and terraces outside the bowl, turnstiles, banners and the sponsor boards, which the map or nobody draws;
 * separate buildings: Troitska Square, the hotel at the west, the office building at the south-west.
 *
 * NIGHT: no open photo shows the outside at night. Two night photos from inside show the stands and the roof's underside brightly lit, so
 * these glow here, and the membrane a little from above, as light passes it. West boxes lit as in the 2014 photo.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeUp, roomFor } from './close-backs'
import { Part, lerp, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { FLOODLIGHT, PALETTE, finish } from './palette'

const ID = 'kyiv-olimpiyskiy-stadium'
/** The bowl stands this much above y = 0: see "Ground" in the header. */
const LIFT = 21

// ---- plan: superellipses |x/a|^n + |y/b|^n = 1 -------------------------------
type XY = [number, number]
type Oval = [a: number, b: number, n: number]
const KINK: Oval = [118, 153, 2.34] // the lower compression ring, where the columns bend
const TOP: Oval = [112.3, 140.6, 2.12] // the upper compression ring
const OPEN: Oval = [52, 86.5, 2.22] // the edge of the roof's opening
const WALK: Oval = [64.5, 99, 2.24] // the lighting catwalk under the roof
const FOOT: Oval = [107.7, 141.2, 2.34]
const DECK: Oval = [109.2, 142.6, 2.36]
const BACK: Oval = [104.5, 138, 2.34] // the wall behind the columns' feet
const FRONT: Oval = [56.6, 97, 2.7] // the first row: OSM's inner ring
const FASCIA: Oval = [86, 121, 2.5] // front edge of the upper tier
const REAR: Oval = [111, 146, 2.36] // the last row

// ---- heights over the pitch --------------------------------------------------
const H_DECK = 10.5, H_BEAM = 12.9, H_KINK = 31.5, H_TOP = 47.5, H_TIP = 49.5, H_OPEN = 36
const H_GLASS = 26.2

const N = 80
const inside = (p: XY, [a, b, n]: Oval) => Math.abs(p[0] / a) ** n + Math.abs(p[1] / b) ** n - 1
/** The kink ring walked at even steps: the 80 columns stand at whole numbers of t, 0 in the east, counter-clockwise. */
const walk = (() => {
  const [a, b, n] = KINK, m = 40000, pts: XY[] = [], len: number[] = [0]
  for (let i = 0; i <= m; i++) {
    const f = (i / m) * 2 * Math.PI, c = Math.cos(f), s = Math.sin(f)
    pts.push([a * Math.sign(c) * Math.abs(c) ** (2 / n), b * Math.sign(s) * Math.abs(s) ** (2 / n)])
    if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  }
  return { pts, len }
})()
const cache = new Map<string, XY>()
const stations = new Map<number, { p: XY; n: XY }>()
function station(t: number): { p: XY; n: XY } {
  const k = Math.round((((t % N) + N) % N) * 1e6) / 1e6, hit = stations.get(k)
  if (hit) return hit
  const s = findStation(k); stations.set(k, s); return s
}
function findStation(t: number): { p: XY; n: XY } {
  const { pts, len } = walk, goal = ((((t % N) + N) % N) / N) * len[len.length - 1]
  let lo = 0, hi = len.length - 1
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (len[m] <= goal) lo = m; else hi = m }
  const k = (goal - len[lo]) / (len[hi] - len[lo] || 1), p: XY = [lerp(pts[lo][0], pts[hi][0], k), lerp(pts[lo][1], pts[hi][1], k)]
  const [a, b, n] = KINK, g: XY = [Math.sign(p[0]) * Math.abs(p[0] / a) ** (n - 1) / a, Math.sign(p[1]) * Math.abs(p[1] / b) ** (n - 1) / b], l = Math.hypot(...g)
  return { p, n: [g[0] / l, g[1] / l] }
}
/** Where the line square to the kink ring at t meets another oval. */
function at(t: number, o: Oval): XY {
  const key = `${Math.round((((t % N) + N) % N) * 1e6)}|${o}`, hit = cache.get(key)
  if (hit) return hit
  const { p, n } = station(t)
  let lo = -5, hi = 75 // metres inwards
  const q = (d: number): XY => [p[0] - n[0] * d, p[1] - n[1] * d]
  while (hi - lo > 1e-5) { const m = (lo + hi) / 2; if (inside(q(m), o) > 0) lo = m; else hi = m }
  const r = q(lo); cache.set(key, r); return r
}
const V = (p: XY, h: number): V3 => [p[0], p[1], h + LIFT]
const mix = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const sub = (a: V3, b: V3): V3 => add(a, b, -1)
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** A triangle or quad turned to face `to`. */
function tri(p: Part, a: V3, b: V3, c: V3, to: V3) { if (dot(cross(sub(b, a), sub(c, a)), to) >= 0) p.tri(a, b, c); else p.tri(a, c, b) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, to: V3) { tri(p, a, b, c, to); tri(p, a, c, d, to) }

/** The same with a normal at every corner, so that neighbours share their corners. */
function soft(p: Part, a: V3, b: V3, c: V3, d: V3, n: [V3, V3, V3, V3]) {
  p.tri(a, b, c, undefined, undefined, undefined, [n[0], n[1], n[2]])
  p.tri(a, c, d, undefined, undefined, undefined, [n[0], n[2], n[3]])
}
/** A band round the ring between two ovals at two heights, facing `to` (out, in, up, down). */
function band(p: Part, o0: Oval, h0: number, o1: Oval, h1: number, to: 'out' | 'in' | 'up' | 'down', step: number, from = 0, until = N) {
  for (let t = from; t < until - 1e-9; t += step) {
    const u = t + step, d = (x: number): V3 => { const { n } = station(x); return to === 'up' ? [0, 0, 1] : to === 'down' ? [0, 0, -1] : to === 'out' ? [n[0], n[1], 0] : [-n[0], -n[1], 0] }
    soft(p, V(at(t, o0), h0), V(at(u, o0), h0), V(at(u, o1), h1), V(at(t, o1), h1), [d(t), d(u), d(u), d(t)])
  }
}
const grow = ([a, b, n]: Oval, d: number): Oval => [a + d, b + d, n]
/** A closed ring of box section centred on an oval. */
function hoop(p: Part, o: Oval, h0: number, h1: number, wide: number, step: number) {
  const x = grow(o, wide / 2), i = grow(o, -wide / 2)
  band(p, x, h0, x, h1, 'out', step); band(p, i, h0, i, h1, 'in', step); band(p, x, h1, i, h1, 'up', step); band(p, x, h0, i, h0, 'down', step)
}
/** A tapered four-sided member; `side` is the direction of its width, w across and d deep at each end. */
function beam(p: Part, a: V3, b: V3, side: V3, wa: number, da: number, wb: number, db: number, caps = '', crisp = false, mitre: [V3?, V3?] = []) {
  const ax = unit(sub(b, a)), f = unit(cross(ax, side))
  const sec = (c: V3, w: number, d: number, g = f) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(add(c, side, (x * w) / 2), g, (y * d) / 2))
  const A = sec(a, wa, da, mitre[0]), B = sec(b, wb, db, mitre[1])
  const r = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => unit(add(add([0, 0, 0], side, x), f, y)))
  const e = caps.includes('s') ? r.map((q) => unit(add(q, ax, 0.3))) : r // tilted over the edge, so that the cap faces the right way
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (crisp) quad(p, A[i], A[j], B[j], B[i], sub(mix(A[i], A[j], 0.5), a)); else soft(p, A[i], A[j], B[j], B[i], [r[i], r[j], e[j], e[i]]) }
  if (caps.includes('s')) soft(p, B[0], B[1], B[2], B[3], [e[0], e[1], e[2], e[3]]) // a cap that shares the sides' corners
  if (caps.includes('b')) quad(p, B[0], B[1], B[2], B[3], ax)
  if (caps.includes('a')) quad(p, A[0], A[1], A[2], A[3], [-ax[0], -ax[1], -ax[2]])
}
/** A thin three-sided rod. */
function rod(p: Part, a: V3, b: V3, r: number) {
  const ax = unit(sub(b, a)), s = unit(cross(ax, Math.abs(ax[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), f = cross(ax, s)
  const o = [90, 210, 330].map((d) => { const c = Math.cos((d * Math.PI) / 180) * r, q = Math.sin((d * Math.PI) / 180) * r; return [s[0] * c + f[0] * q, s[1] * c + f[1] * q, s[2] * c + f[2] * q] as V3 })
  for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; soft(p, add(a, o[i]), add(a, o[j]), add(b, o[j]), add(b, o[i]), [unit(o[i]), unit(o[j]), unit(o[j]), unit(o[i])]) }
}

/** The radial lower cable, the valley of the membrane, from the kink ring (s = 0) to the opening (s = 1). */
const valley = (s: number) => lerp(H_KINK, H_OPEN, s) + 5 * s * (1 - s)
const roofAt = (bay: number, u: number, s: number, up = 0): V3 => {
  const P = (t: number): V3 => { const a = at(t, KINK), b = at(t, OPEN); return V([lerp(a[0], b[0], s), lerp(a[1], b[1], s)], valley(s)) }
  const q = mix(P(bay), P(bay + 1), u); return [q[0], q[1], q[2] + up]
}

let seed = 11
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

function build(fine: boolean) {
  seed = 11
  const white = new Part(), sky = new Part(), glass = new Part(), gold = new Part(), blue = new Part(), stone = new Part(), pitch = new Part(), lamp = new Part()
  const under = fine ? new Part() : white, concrete = fine ? new Part() : stone, track = fine ? new Part() : blue, box = fine ? new Part() : glass
  const light = fine ? sky : stone // the domes' tops in the low model
  const step = fine ? 1 : 2

  // ---- columns, compression rings, cables ----
  for (let i = 0; i < N; i++) {
    const { n } = station(i), side: V3 = [-n[1], n[0], 0]
    const foot = V(at(i, FOOT), H_DECK - (fine ? 0 : 0.2)), kink = V(at(i, KINK), H_KINK), ring = V(at(i, TOP), H_TOP), tip = add(ring, unit(sub(ring, kink)), 1.9)
    const f0 = unit(cross(unit(sub(kink, foot)), side)), f1 = unit(cross(unit(sub(tip, kink)), side)), h = unit(add(f0, f1)), joint = add([0, 0, 0], h, 1 / dot(h, f0)) // both halves share the section at the bend
    beam(white, foot, kink, side, 0.85, 0.95, 1.15, 1.7, '', fine, [undefined, joint])
    beam(white, kink, tip, side, 1.15, 1.7, 0.75, 0.8, fine ? 'b' : 's', fine, [joint])
  }
  hoop(white, TOP, H_TOP - 0.65, H_TOP + 0.5, 1.1, step)
  const eave = grow(KINK, 0.35), lip = grow(KINK, -0.5)
  band(white, eave, H_KINK - 0.55, eave, H_KINK + 0.5, 'out', 1)
  if (fine) band(white, eave, H_KINK + 0.5, lip, H_KINK + 0.5, 'up', 1); else band(white, eave, H_KINK + 0.5, grow(KINK, -1.2), H_KINK, 'up', 1) // in the low model its top runs down under the membrane
  if (fine) { band(white, eave, H_KINK - 0.55, lip, H_KINK - 0.55, 'down', 1); band(white, lip, H_KINK - 0.55, lip, H_KINK + 0.5, 'in', 1) }
  if (fine) for (let i = 0; i < N; i++) {
    const a = at(i, TOP), b = at(i, OPEN), c = (s: number): V3 => V([lerp(a[0], b[0], s), lerp(a[1], b[1], s)], lerp(H_TOP - 0.4, H_OPEN + 0.4, s) - 9 * s * (1 - s))
    const S = [0, 0.25, 0.55, 1]
    for (let k = 0; k < 3; k++) rod(white, c(S[k]), c(S[k + 1]), 0.12)
    for (const s of [0.25]) { const q = c(s), k = at(i, KINK), d = Math.hypot(q[0] - k[0], q[1] - k[1]) / Math.hypot(b[0] - k[0], b[1] - k[1]); rod(white, q, [q[0], q[1], valley(d) + LIFT - 0.05], 0.08) }
  }

  // ---- the membrane: 80 bays of 8 air-supported domes, each with a clear top ----
  if (fine) {
    for (let i = 0; i < N; i++) for (let j = 0; j < 8; j++) {
      const s0 = j / 8, s1 = (j + 1) / 8, sm = (s0 + s1) / 2, edge = (s: number) => (s < 0.01 || s > 0.99 ? 0.3 : 0.75)
      const rim = [roofAt(i, 0, s0), roofAt(i, 0.5, s0, edge(s0)), roofAt(i, 1, s0), roofAt(i, 1, sm), roofAt(i, 1, s1), roofAt(i, 0.5, s1, edge(s1)), roofAt(i, 0, s1), roofAt(i, 0, sm)]
      const c = roofAt(i, 0.5, sm, 2.5), w = Math.hypot(rim[3][0] - rim[7][0], rim[3][1] - rim[7][1]), r = Math.min(1.5, w * 0.23)
      const dir = rim.map((q) => unit([q[0] - c[0], q[1] - c[1], 0])), top = dir.map((d) => add(c, d, r))
      const sd = unit([rim[3][0] - rim[7][0], rim[3][1] - rim[7][1], 0]), nr = rim.map((_, k): V3 => (k === 1 || k === 5 ? [0, 0, 1] : unit(add([0, 0, 1], sd, k > 1 && k < 5 ? 0.3 : -0.3)))), nt = dir.map((d) => unit([d[0] * 0.8, d[1] * 0.8, 1]))
      for (let k = 0; k < 8; k++) {
        const l = (k + 1) % 8
        white.tri(rim[k], rim[l], top[l], undefined, undefined, undefined, [nr[k], nr[l], nt[l]])
        white.tri(rim[k], top[l], top[k], undefined, undefined, undefined, [nr[k], nt[l], nt[k]])
        const lean = (d: V3) => unit([d[0] * 0.3, d[1] * 0.3, 1]) // the clear cap, shaded as if it bulged
        if (k > 0 && k < 7) sky.tri(top[0], top[k], top[l], undefined, undefined, undefined, [lean(dir[0]), lean(dir[k]), lean(dir[l])])
      }
    }
    // its underside with the domes' clear tops in it
    for (let i = 0; i < N; i++) for (let j = 0; j < 3; j++) for (const u of [0, 0.5]) {
      const h = (x: number, e = 0) => (x === 0.5 ? (e ? 0.1 : 0.55) : -0.15) // lower at both ends, under the domes' flat edges
      const e0 = +(j === 0), e1 = +(j === 2), a = roofAt(i, u, j / 3, h(u, e0)), dn: V3 = [0, 0, -1]
      soft(under, a, roofAt(i, u + 0.5, j / 3, h(u + 0.5, e0)), roofAt(i, u + 0.5, (j + 1) / 3, h(u + 0.5, e1)), roofAt(i, u, (j + 1) / 3, h(u, e1)), [dn, dn, dn, dn])
    }
  } else {
    for (let i = 0; i < N; i++) {
      const S = [0, 0.45, 1], up = [0.5, 1.7, 0.3], sd = sub(roofAt(i, 1, 0.3), roofAt(i, 0, 0.3)), side = unit([sd[0], sd[1], 0])
      const lean = (k: number): V3 => unit([side[0] * k, side[1] * k, 1]), L = lean(-0.45), C = lean(0), R = lean(0.45)
      for (const k of [0, 1]) {
        const P = (u: number, e: number) => roofAt(i, u, S[e], u === 0.5 ? up[e] : 0)
        soft(white, P(0, k), P(0.5, k), P(0.5, k + 1), P(0, k + 1), [L, C, C, L]); soft(white, P(0.5, k), P(1, k), P(1, k + 1), P(0.5, k + 1), [C, R, R, C])
      }
      for (let j = 0; j < 3; j++) { // the clear tops, three for the real eight
        const c = (j + 0.5) / 3, top = (x: number) => (x < 0.45 ? lerp(up[0], up[1], x / 0.45) : lerp(up[1], up[2], (x - 0.45) / 0.55))
const u: V3 = [0, 0, 1], peak = roofAt(i, 0.5, c, top(c) + 0.25), foot = [[0.5, -0.062], [0.84, 0], [0.5, 0.062], [0.16, 0]].map(([x, e]) => roofAt(i, x, c + e, top(c + e) * (1 - Math.abs(2 * x - 1)) - 0.1))
        for (let k = 0; k < 4; k++) { const q = foot[k], r = foot[(k + 1) % 4]; light.tri(peak, q, r, undefined, undefined, undefined, [u, u, u]) } // its corners dip into the dome
      }
    }
    for (let i = 0; i < N; i += 2) { // its flat underside, closed down to the eave
      const d: V3 = [0, 0, -1], e = (t: number) => V(at(t, eave), H_KINK - 0.55), q = (t: number) => roofAt(t, 0, 1, -0.2)
      soft(white, e(i), e(i + 1), q(i + 2), q(i), [d, d, d, d]); white.tri(e(i + 1), e(i + 2), q(i + 2), undefined, undefined, undefined, [d, d, d])
    }
  }

  // ---- the opening's edge and the catwalk, with their floodlights ----
  if (fine) hoop(concrete, OPEN, H_OPEN - 0.9, H_OPEN + 0.45, 0.8, 1)
  else { const x = grow(OPEN, 1.6), i = grow(OPEN, -0.4); band(white, i, H_OPEN - 0.9, i, H_OPEN + 0.45, 'in', 2); band(white, x, H_OPEN - 0.25, i, H_OPEN + 0.45, 'up', 2); band(white, x, H_OPEN - 0.1, i, H_OPEN - 0.9, 'down', 2) } // both run back into the roof
  const rig = (o: Oval, h: number, k: number) => {
    for (let i = 0; i < N; i++) {
      if (fine ? false : i % 2) continue
      const wide = fine ? 0.62 : 0.5, a = at(i + 0.5 - wide / 2, o), b = at(i + 0.5 + wide / 2, o), { n } = station(i + 0.5), d: V3 = [-n[0], -n[1], 0]
      // lenses set straight on the ring's inner face
      const chord = (u: number): V3 => mix(V(at(i, grow(OPEN, -0.4)), h), V(at(i + 2, grow(OPEN, -0.4)), h), u) // the low model's ring runs straight over two bays
      const A = fine ? add(V(a, h), d, k - 0.2) : add(chord(0.5 - wide / 4), d, -0.05), B = fine ? add(V(b, h), d, k - 0.2) : add(chord(0.5 + wide / 4), d, -0.05), low = (q: V3): V3 => { const r = add(q, d, 0.2); return [r[0], r[1], r[2] - 0.62] }
      quad(lamp, A, B, low(B), low(A), d)
    }
  }
  rig(OPEN, H_OPEN + 0.1, 0.56)
  if (fine) {
    hoop(concrete, WALK, 31.4, 32.5, 1.3, 1)
    rig(WALK, 32.25, 0.8)
    for (let i = 0; i < N; i += 2) { const q = at(i, WALK), k = at(i, KINK), o = at(i, OPEN); rod(concrete, V(q, 32.4), V(q, valley(Math.hypot(q[0] - k[0], q[1] - k[1]) / Math.hypot(o[0] - k[0], o[1] - k[1])) - 0.1), 0.1) }
  }
  // the two video screens under the roof, over the middle of the curves
  for (const s of [1, -1]) {
    const y = s * 124, X = 6.6, z0 = 24.2, z1 = 30.8, c = (x: number, yy: number, z: number) => V([x, yy], z), b = y + s * 1.2
    quad(glass, c(-X, y, z0), c(X, y, z0), c(X, y, z1), c(-X, y, z1), [0, -s, 0])
    {
      quad(concrete, c(-X, b, z0), c(X, b, z0), c(X, b, z1), c(-X, b, z1), [0, s, 0])
      for (const x of [-X, X]) { quad(concrete, c(x, y, z0), c(x, b, z0), c(x, b, z1), c(x, y, z1), [x, 0, 0]); if (fine) rod(concrete, c(x * 0.8, b - s * 0.6, z1), c(x * 0.8, b - s * 0.6, valley(0.45)), 0.14) }
      for (const [z, d] of [[z0, -1], [z1, 1]]) quad(concrete, c(-X, y, z), c(X, y, z), c(X, b, z), c(-X, b, z), [0, 0, d])
    }
  }

  // ---- the leaning glass front with its horizontal louvres ----
  const leanAt = (t: number, h: number, out: number): V3 => {
    const i = Math.floor(t + 1e-9), k = (h - H_DECK) / (H_KINK - H_DECK)
    const on = (j: number): V3 => { const { n } = station(j); return add(V([lerp(at(j, FOOT)[0], at(j, KINK)[0], k), lerp(at(j, FOOT)[1], at(j, KINK)[1], k)], h), [n[0], n[1], 0], out) }
    return t - i < 1e-6 ? on(i) : mix(on(i), on(i + 1), t - i)
  }
  for (let i = 0; i < N; i++) {
    const n = station(i + 0.5).n, out: V3 = [n[0], n[1], -0.3], h1 = fine ? H_GLASS : H_KINK - 0.4
    quad(glass, leanAt(i, H_BEAM, -0.25), leanAt(i + 1, H_BEAM, -0.25), leanAt(i + 1, h1, -0.25), leanAt(i, h1, -0.25), out)
    // the white beam along the foot of the glass
    const b = (t: number, h: number, o: number) => leanAt(t, h, o)
    const bt = fine ? 0.35 : -0.32 // in the low model it leans back to the glass
    quad(white, b(i, H_BEAM - 0.3, 0.35), b(i + 1, H_BEAM - 0.3, 0.35), b(i + 1, H_BEAM + 0.25, bt), b(i, H_BEAM + 0.25, bt), out)
    if (!fine) continue
    quad(white, b(i, H_BEAM + 0.25, 0.35), b(i + 1, H_BEAM + 0.25, 0.35), b(i + 1, H_BEAM + 0.25, -0.3), b(i, H_BEAM + 0.25, -0.3), [0, 0, 1])
    quad(white, b(i, H_BEAM - 0.3, 0.35), b(i + 1, H_BEAM - 0.3, 0.35), b(i + 1, H_BEAM - 0.3, -0.6), b(i, H_BEAM - 0.3, -0.6), [0, 0, -1])
    for (let k = 1; k <= 12; k++) {
      const h = lerp(H_BEAM, H_KINK - 0.3, k / 13), x = b(i, h, 0.3), y = b(i + 1, h, 0.3), xi = b(i, h + 0.22, -0.2), yi = b(i + 1, h + 0.22, -0.2), xl = b(i, h - 0.12, -0.2), yl = b(i + 1, h - 0.12, -0.2)
      const m = (j: number, z: number): V3 => { const q = station(j).n; return unit([q[0], q[1], z]) }
      soft(concrete, x, y, yi, xi, [m(i, 2), m(i + 1, 2), m(i + 1, 2), m(i, 2)]); soft(concrete, x, y, yl, xl, [m(i, -2), m(i + 1, -2), m(i + 1, -2), m(i, -2)])
      if (h > H_GLASS) { const e = (j: number): V3 => { const q = station(j).n; return [-q[0], -q[1], 0] }; soft(concrete, xi, yi, yl, xl, [e(i), e(i + 1), e(i + 1), e(i)]) }
    }
    for (const u of [1 / 3, 2 / 3]) { // glazing posts
      const a = b(i + u, H_BEAM, -0.25), c = b(i + u, H_KINK - 0.5, -0.25), sd: V3 = [-n[1] * 0.09, n[0] * 0.09, 0], f: V3 = [n[0] * 0.16, n[1] * 0.16, 0]
      const e = (s: number): V3 => unit([n[0] - n[1] * s, n[1] + n[0] * s, 0]), m: V3 = [n[0], n[1], 0]
      for (const s of [1, -1]) soft(concrete, add(a, sd, s), add(a, f), add(c, f), add(c, sd, s), [e(s), m, m, e(s)])
      const g = b(i + u, H_GLASS - 0.3, -0.25), r: V3 = [-n[0], -n[1], 0]; soft(concrete, add(g, sd, 1), add(g, sd, -1), add(c, sd, -1), add(c, sd, 1), [r, r, r, r])
    }
  }
  if (fine) band(glass, grow(REAR, -0.1), H_GLASS - 1, grow(REAR, -0.1), H_GLASS + 1.2, 'in', 1) // the wind screen behind the last row

  if (fine) for (let i = 0; i < N; i++) { const u: V3 = [0, 0, 1], a = V(at(i, REAR), 25.6), b = V(at(i + 1, REAR), 25.6); soft(concrete, a, b, leanAt(i + 1, H_GLASS, -0.25), leanAt(i, H_GLASS, -0.25), [u, u, u, u]) } // the walk behind the last row

  for (let i = 0; i < N; i += step) { // soffit between the foot of the glass and the wall set back under it
    const d: V3 = [0, 0, -1], w = (t: number) => V(at(t, BACK), H_BEAM + 0.1), f = (t: number) => (fine ? leanAt(t, H_BEAM - 0.05, -0.2) : leanAt(t, H_BEAM - 0.29, 0.34))
    soft(stone, f(i), f(i + 1), w(i + step), w(i), [d, d, d, d]); if (!fine) stone.tri(f(i + 1), f(i + 2), w(i + 2), undefined, undefined, undefined, [d, d, d])
  }

  // ---- podium: dark stone, glazed on the city side; plain foundation below the street ----
  const dark = stone
  band(dark, DECK, 0, DECK, H_DECK, 'out', step)
  band(dark, DECK, -LIFT, DECK, 0, 'out', step)
  band(concrete, DECK, H_DECK, BACK, H_DECK, 'up', step)
  band(dark, BACK, H_DECK, BACK, H_BEAM + 0.2, 'out', step)
  if (fine) {
    band(dark, DECK, H_DECK, grow(DECK, -0.35), H_DECK + 0.001, 'up', 1)
    band(dark, grow(DECK, 0.3), H_DECK - 0.9, grow(DECK, 0.3), H_DECK + 0.15, 'out', 1); band(dark, grow(DECK, 0.3), H_DECK + 0.15, grow(DECK, -0.4), H_DECK + 0.15, 'up', 1)
    band(dark, grow(DECK, 0.3), H_DECK - 0.9, DECK, H_DECK - 0.9, 'down', 1); band(dark, grow(DECK, -0.4), H_DECK, grow(DECK, -0.4), H_DECK + 0.15, 'in', 1)
  }
  for (let i = 20; i < 50; i += fine ? 1 : 2) {
    const w = fine ? 1 : 2
    for (const [h0, h1] of [[0.6, 4.3], [6, 9.1]]) {
      if (h0 < 1 && (i < 30 || i >= 46)) continue // the ground is higher there
      const { n } = station(i + w / 2), d: V3 = [n[0], n[1], 0], e = 0.08 * (fine ? 1 : 0.8)
      const q = (t: number, h: number): V3 => { const a = V(at(i, DECK), h), b = V(at(i + w, DECK), h); return add(mix(a, b, t), d, 0.05) }
      quad(box, q(e, h0), q(1 - e, h0), q(1 - e, h1), q(e, h1), d)
      if (fine) { // the raised stone frame: front, outer edge and reveal
        const r = (g: number, v: number, o: number) => [[g, h0 - v], [1 - g, h0 - v], [1 - g, h1 + v], [g, h1 + v]].map(([t, h]) => add(q(t, h), d, o))
        const a = r(e - 0.03, 0.3, 0.3), b = r(e, 0, 0.3), ab = r(e - 0.03, 0.3, -0.1), bb = r(e, 0, -0.04), c = mix(b[0], b[2], 0.5)
        for (let k = 0; k < 4; k++) { const l = (k + 1) % 4, m = sub(mix(a[k], a[l], 0.5), c); quad(dark, a[k], a[l], b[l], b[k], d); quad(dark, a[k], a[l], ab[l], ab[k], m); quad(dark, b[k], b[l], bb[l], bb[k], [-m[0], -m[1], -m[2]]) }
      }
    }
  }

  // ---- stands ----
  const between = (t: number, a: Oval, b: Oval, k: number): XY => { const p = at(t, a), q = at(t, b); return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)] }
  const LOW0 = 1.3, LOW1 = 8.2, UP0 = 12.1, UP1 = 25.6
  const west = (t: number) => t >= 34 && t < 46 // the boxes and the business seats
  const gate = (t: number) => t >= 18 && t < 20 // the tunnel in the north curve
  const tier = (o0: Oval, h0: number, o1: Oval, h1: number, rows: number, share: number, upper: boolean) => {
    for (let i = 0; i < N; i += step) {
      if (!upper && gate(i)) continue
      const end = !upper && west(i) ? 0.62 : 1, rr = Math.round(rows * end)
      if (!fine) {
        const a = upper ? blue : west(i) ? stone : gold
        quad(a, V(at(i, o0), h0), V(at(i + step, o0), h0), V(between(i + step, o0, o1, end), lerp(h0, h1, end)), V(between(i, o0, o1, end), lerp(h0, h1, end)), [0, 0, 1])
        continue
      }
      const gap = 0.06 // half an aisle, as a share of the block
      const P = (u: number, k: number, h: number): V3 => { const a = between(i, o0, o1, k), b = between(i + 1, o0, o1, k); return V([lerp(a[0], b[0], u), lerp(a[1], b[1], u)], h) }
      for (let r = 0; r < rr; r++) {
        const k0 = r / rows, k1 = (r + 1) / rows, z0 = lerp(h0, h1, k0), z1 = lerp(h0, h1, k1)
        const left = rnd() < 0.5, cut = left ? 0.16 + 0.16 * rnd() : 0.84 - 0.16 * rnd(), odd = rnd() < share
        for (const [u0, u1] of [[gap, cut], [cut, 1 - gap]]) { // one colour a block, with a stray patch of the other
          const small = (u0 === gap) === left, c = !upper && west(i) ? blue : (small && odd) === upper ? gold : blue
          const q = station(i + 0.5).n, m = unit([-q[0] * 0.45, -q[1] * 0.45, 1])
          soft(c, P(u0, k0, z0), P(u1, k0, z0), P(u1, k1, z1), P(u0, k1, z1), [m, m, m, m])
        }
      }
      const z1 = lerp(h0, h1, rr / rows)
      for (const [u0, u1] of [[0, gap], [1 - gap, 1]]) quad(concrete, P(u0, 0, h0), P(u1, 0, h0), P(u1, rr / rows, z1), P(u0, rr / rows, z1), [0, 0, 1])
    }
  }
  const DEEP = grow(FASCIA, 4)
  // the upper tier's concrete underside and the outside of its back wall, seen through the open band under the roof
  band(concrete, grow(FASCIA, 0.5), UP0 - 0.35, REAR, UP1 - 0.35, 'down', step); band(concrete, REAR, UP1 - 0.35, REAR, fine ? UP1 : H_KINK + 0.9, 'out', step)
  if (fine) { band(glass, REAR, UP1, REAR, H_GLASS + 1.2, 'out', 1); band(glass, grow(REAR, -0.1), H_GLASS + 1.2, REAR, H_GLASS + 1.2, 'up', 1) }
  tier(FRONT, LOW0, DEEP, LOW1 + 1.1, 8, 0.5, false)
  tier(grow(FASCIA, 0.5), UP0, REAR, UP1, 8, 0.6, true)
  for (let i = 0; i < N; i += step) {
    const j = i + step, o5 = grow(FASCIA, 0.5), back = UP0 + (fine ? 0.5 : 0), inn = (t: number, k = -1): V3 => { const { n } = station(t); return [n[0] * k, n[1] * k, 0] }, [u, d]: V3[] = [[0, 0, 1], [0, 0, -1]]
    const Q = (p: Part, a: Oval, ha: number, b: Oval, hb: number, n0: V3, n1: V3) => soft(p, V(at(i, a), ha), V(at(j, a), ha), V(at(j, b), hb), V(at(i, b), hb), [n0, n1, n1, n0]), F = (o: Oval, h0: number, h1: number, p: Part) => Q(p, o, h0, o, h1, inn(i), inn(j))
    if (!gate(i)) F(FRONT, 0, LOW0 + 0.02, concrete)
    F(FASCIA, fine || west(i) ? 10 : 8, UP0 + 0.5, concrete)
    Q(concrete, FASCIA, UP0 + 0.5, o5, back, u, u)
    if (fine) { Q(concrete, o5, UP0, o5, back, inn(i, 1), inn(j, 1)); Q(concrete, FASCIA, 10, DEEP, 10, d, d) } // the parapet's back, the soffit
    if (west(i)) { // glazed boxes over the business seats
      const g = (t: number) => between(t, FRONT, DEEP, 0.62), z = lerp(LOW0, LOW1 + 1.1, 0.62)
      quad(box, V(g(i), z), V(g(j), z), V(at(j, grow(FASCIA, 0.1)), 10), V(at(i, grow(FASCIA, 0.1)), 10), inn(i + step / 2))
      if (!fine) quad(stone, V(g(i), z - 0.3), V(g(j), z - 0.3), V(at(j, grow(FASCIA, 0.6)), 10.1), V(at(i, grow(FASCIA, 0.6)), 10.1), inn(i + step / 2)) // the wall behind them
    } else if (fine) F(DEEP, LOW1 + 1, 10, dark)
  }
  for (const t of [34, 46]) { // the cheeks where the lower tier stops short of the boxes
    const g = (k: number, h: number) => V(between(t, FRONT, DEEP, k), h), z = lerp(LOW0, LOW1 + 1.1, 0.62), d = sub(g(0.62, 0), V(between(t + (t === 34 ? 1 : -1), FRONT, DEEP, 0.62), 0))
    for (const to of [d, sub([0, 0, 0], d)]) quad(concrete, g(0.62, z), g(1, LOW1 + 1.1), g(1, 10), V(at(t, grow(FASCIA, 0.1)), 10), to)
  }
  { // the tunnel: two cheeks, a floor ramp and a dark mouth under the upper tier
    const a = (t: number, k: number, h: number) => V(between(t, FRONT, DEEP, k), h), top = (k: number) => lerp(LOW0, LOW1 + 1.1, k)
    for (const t of [18, 20]) {
      const d = sub(a(19, 0, 0), a(t, 0, 0))
      quad(concrete, a(t, 0, 0), a(t, 1, 0), a(t, 1, top(1)), a(t, 0, top(0)), d)
    }
    const K = 0.58, lid = top(K) + 0.9 // the mouth: a dark wall under a concrete lintel
    for (const t of [18, 20]) tri(concrete, a(t, K, top(K)), a(t, K, lid), a(t, 1, top(1)), sub(a(t, 0, 0), a(19, 0, 0))) // the roof's sides over the rows
    for (const t of [18, 19]) { quad(dark, a(t, K, 0), a(t + 1, K, 0), a(t + 1, K, 4.6), a(t, K, 4.6), [0, -1, 0]); quad(concrete, a(t, K, 4.6), a(t + 1, K, 4.6), a(t + 1, K, lid), a(t, K, lid), [0, -1, 0]) }
    for (const t of [18, 19]) {
      quad(concrete, a(t, 0, 0.02), a(t + 1, 0, 0.02), a(t + 1, K, 0.02), a(t, K, 0.02), [0, 0, 1])
      quad(concrete, a(t, K, lid), a(t + 1, K, lid), a(t + 1, 1, top(1)), a(t, 1, top(1)), [0, 0, 1])
    }
  }
  if (!fine) for (let i = 0; i < N; i += 2) { const q = (t: number, o: Oval, h: number) => V(at(t, o), h), n = station(i + 1).n; quad(stone, q(i, REAR, UP1), q(i + 2, REAR, UP1), q(i + 2, REAR, H_KINK + 0.9), q(i, REAR, H_KINK + 0.9), [-n[0], -n[1], 0]) }

  // ---- pitch and running track ----
  const X = 36, Y = 54
  const rim: V3[] = []
  for (let t = 0; t < N; t++) rim.push(V(at(t, FRONT), 0))
  const inner = (q: V3): V3 => { const k = Math.max(Math.abs(q[0]) / X, Math.abs(q[1]) / Y); return [(q[0] / k) * 0.995, (q[1] / k) * 0.995, LIFT - 0.1] } // the track's edge lies under the pitch's
  const corner = (a: V3, b: V3): V3 | null => { const ea = Math.abs(a[0]) / X >= Math.abs(a[1]) / Y, eb = Math.abs(b[0]) / X >= Math.abs(b[1]) / Y; return ea === eb ? null : [Math.sign(a[0] + b[0]) * X * 0.995, Math.sign(a[1] + b[1]) * Y * 0.995, LIFT - 0.1] }
  rim.forEach((a, i) => {
    const b = rim[(i + 1) % rim.length], ia = inner(a), ib = inner(b), c = corner(ia, ib), up: V3 = [0, 0, 1]
    const m = (q: V3, p: V3) => (fine ? mix(q, p, 0.16) : q), ma = m(a, ia), mb = m(b, ib)
    if (fine) quad(concrete, a, b, mb, ma, up) // the grey margin outside the lanes
    const ta = fine ? add(mix(a, ia, 0.145), [0, 0, -0.1]) : ma, tb = fine ? add(mix(b, ib, 0.145), [0, 0, -0.1]) : mb // the track's outer edge lies under the margin
    if (c) { tri(track, ta, tb, c, up); tri(track, ta, c, ia, up); tri(track, tb, ib, c, up) } else quad(track, ta, tb, ib, ia, up)
  })
  // cross bands of mown grass; the corners at x = 0 and +-18 let both models find the same lowest ground
  const bands = fine ? 12 : 6, xs = fine ? [-X, -18, 0, 18, X] : [-X, 0, X], flat: V3 = [0, 0, 1]
  for (let k = 0; k < bands; k++) for (let m = 1; m < xs.length; m++) {
    const y0 = lerp(-Y, Y, k / bands), y1 = lerp(-Y, Y, (k + 1) / bands)
    soft(pitch, V([xs[m - 1], y0], 0), V([xs[m], y0], 0), V([xs[m], y1], 0), V([xs[m - 1], y1], 0), [flat, flat, flat, flat])
  }
  if (fine) { // lines and goals: 105 x 68 m
    const line = (x0: number, y0: number, x1: number, y1: number) => quad(white, V([x0, y0], 0.1), V([x1, y0], 0.1), V([x1, y1], 0.1), V([x0, y1], 0.1), [0, 0, 1]), w = 0.14
    for (const s of [1, -1]) {
      line(s * 34 - w, -52.5, s * 34 + w, 52.5); line(-34, s * 52.5 - w, 34, s * 52.5 + w)
      for (const [hx, d] of [[20.16, 16.5], [9.16, 5.5]]) { line(-hx, s * (52.5 - d) - w, hx, s * (52.5 - d) + w); for (const e of [1, -1]) line(e * hx - w, Math.min(s * (52.5 - d), s * 52.5), e * hx + w, Math.max(s * (52.5 - d), s * 52.5)) }
      for (const e of [1, -1]) beam(white, V([e * 3.72, s * 52.5], 0), V([e * 3.72, s * 52.5], 2.5), [1, 0, 0], 0.14, 0.14, 0.14, 0.14, 'b')
      beam(white, V([-3.72, s * 52.5], 2.44), V([3.72, s * 52.5], 2.44), [0, 1, 0], 0.14, 0.14, 0.14, 0.14)
    }
    line(-34, -w, 34, w)
    for (let k = 0; k < 24; k++) { const c = (m: number, r: number) => V([Math.cos((m / 24) * 2 * Math.PI) * r, Math.sin((m / 24) * 2 * Math.PI) * r], 0.1); quad(white, c(k, 9.01), c(k + 1, 9.01), c(k + 1, 9.29), c(k, 9.29), [0, 0, 1]) }
  }

  // ---- night: the bowl under its floodlights; the membrane glows through, masts, rings and the outside stay dark ----
  const bowl = (p: V3, n: V3) => (inside([p[0], p[1]], REAR) < 0 && p[2] > LIFT - 1 && n[2] > -0.2 && !(Math.abs(n[2]) < 0.05 && n[0] * p[0] + n[1] * p[1] > 0) ? 0.55 : 0)
  const shell = (p: V3, n: V3) => (p[2] < LIFT + H_BEAM + 1 ? (inside([p[0], p[1]], FASCIA) < 0 ? 0.6 : 0) : p[2] < LIFT + H_KINK - 0.6 || p[2] > LIFT + H_TOP - 2 || inside([p[0], p[1]], KINK) > -0.04 ? 0 : n[2] < -0.5 ? 0.55 : 0.35)
  const M = (p: Part, s: MaterialSpec, f?: MaterialSpec['floodlight']) => ({ part: p, material: f ? { ...s, floodlight: f } : s })
  return [
    M(white, finish('olimpiyskiy-membrane', 0xf0f1ee, 0.7), shell),
    M(glass, { ...PALETTE.glass, color: 0x64767b }),
    M(gold, finish('olimpiyskiy-seats-gold', 0xd9b262), bowl),
    M(blue, finish('olimpiyskiy-seats-blue', 0x5b7ca6), bowl),
    M(stone, finish('olimpiyskiy-stone', 0xa6aaab), fine ? undefined : bowl),
    M(pitch, finish('olimpiyskiy-pitch', 0x76a056), () => 0.6),
    M(lamp, FLOODLIGHT),
    ...(fine ? [
      M(sky, { name: 'glass-2', color: 0x9fb0bb, roughness: 0.3 }),
      M(under, finish('olimpiyskiy-membrane-under', 0xd8d0c2), () => 0.5),
      M(concrete, finish('olimpiyskiy-concrete', 0xb9bcbb), bowl),
      M(track, finish('olimpiyskiy-track', 0x3f66b4), () => 0.55),
      M(box, { ...PALETTE.window, name: 'window' }),
    ] : []),
  ]
}

function save(fine: boolean) {
  const used = build(fine).filter((p) => p.part.triangles), tris = () => used.reduce((s, p) => s + p.part.triangles, 0), before = tris()
  const n = closeUp(used, roomFor(before, fine ? 38400 : 6200, writeGlb('size', used).length, fine ? 1.5e6 : 245000))
  const glb = writeGlb('NSC Olimpiyskiy', used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; ground anchor' })
  writeFileSync(join(import.meta.dir, `../models/${ID}${fine ? '.detail' : ''}.glb`), glb)
  console.log(`${ID} ${fine ? 'detail' : 'low'}: ${tris()} triangles (${n} closing), ${(glb.length / 1000).toFixed(0)} KB, ${used.length} materials`, used.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
}
if (import.meta.main) for (const fine of [false, true]) save(fine)
