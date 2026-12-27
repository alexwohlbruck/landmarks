/**
 * Fernsehturm Dresden (Wachwitz), 1964-69, by Kurt Nowotny, Hermann Rühle and Johannes Braune: tower and transmitter hall. Low and detail GLB.
 *   bun generators/dresden-fernsehturm.ts
 *
 * Frame: x east, y north, z up, metres; bearing 0 (the hall stands square to true north within half a degree). Anchor on the tower's
 * axis, 13.8388286, 51.0400451. y = 0 is 230.3 m a.s.l., the lowest ground at the building (west side of the hall, DGM1); the tower
 * itself stands at 230.9, and `A` below adds that 0.6 m, so all tower heights read as heights over its own foot.
 *
 * SOURCES
 * - OSM: way/219650177 (terrace roof between tower and hall, building=yes, layer -1), way/23200110 (transmitter hall) and the tower's
 *   parts way/197647434, 219291288-90, 219291292, 409133150-161, 163, 167. Plans from them, and the radii 9.4 / 18.6 / 16.6 m across.
 *   OSM gives the hall 7 m and stacks the bands of the mast by rule; both were replaced by the measurements below.
 * - GeoSN DOM1, DGM1, LoD2, DOP20 (https://www.geodaten.sachsen.de/, DL-DE-BY-2.0): deck 148.0, cap 153.6, top gallery about 126,
 *   terrace roof 4.1, hall 9.7 over the tower's foot; ground.
 * - Photos, Wikimedia Commons (File:...): 'Fernsehturm Dresden 2015-07-03 01.JPG' to '04.JPG' (Stefan Kühn, CC0), telephotos from far
 *   away, so nearly true elevations: the whole profile, scaled by deck, cap and tip; 'Dresden Fernsehturm Gesamtansicht.jpg' and
 *   'Dresden Fernsehturm Detailansicht.jpg' (Stefan Kühn, CC BY-SA 3.0): shaft; '2005041502 Dresdner Fernsehturm Kuppel Rollei-dk4010 nah
 *   2005.jpg' (VSchagow, CC BY-SA 4.0): underside, dishes; 'Luftbild 094 Fernsehturm.jpg' (DynaMoToR, CC BY-SA 3.0): hall and terrace;
 *   'Dresden-Fernsehturm im März 2018-021.jpg', '-022', '-023', '-025', '-026' (Bybbisch94, Christian Gebhardt, CC BY-SA 4.0): foot, canopy,
 *   hall; '20251106.Night in Dresden.-012.jpg' (Bybbisch94, CC BY-SA 4.0): night.
 *
 * MEASURED: height 252 m (published), plans, roof and deck heights. SCALED FROM PHOTOS: profile, galleries, window rows, bands of the
 * mast. ESTIMATED: which way the port holes, doors and dishes face, hall windows on the north, the wall under the terrace roof and
 * the east wing's face, hall's east side. LEFT OUT: cooling units, containers and huts beside the hall (movable), a low
 * structure at the hall's east wall seen only in DOM1, fences, graffiti, whip aerials.
 * NIGHT: the 2025 photo shows a dark tower with six rings of red aviation lights at about 44, 92, 129, 170, 207 and 225 m: `neon-*`.
 * No window is lit and no floodlight is on, so the glass is `glass-*`. The red floodlight of a 2020 photo was an event.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { face, type Face, makeKit, poly, rect, rectShape, writeModel, type XY } from './dresden-semperoper'

const FOOT = 0.6
/** Shaft and goblet: [radius, height over the tower's foot]. */
const BODY: XY[] = [[4.72, -0.6], [4.62, 6], [4.32, 28], [4.02, 58], [3.76, 88], [3.76, 92.2], [4.32, 96.9], [5.02, 103.3], [5.67, 108.5], [6.3, 113.3], [6.78, 117], [7.28, 121], [7.68, 124.9], [8.15, 129.2]]
/** Sections of the mast: bottom, top, radius, red?. */
const MAST: Array<[number, number, number, boolean]> = [[169.8, 173.9, 1.7, true], [173.9, 180, 1.66, false], [180, 186.2, 1.62, true], [186.2, 192.3, 1.6, false], [192.3, 198.5, 1.58, true], [198.5, 204.7, 1.52, false], [204.7, 207.4, 1.45, true], [207.4, 209.6, 1.05, true], [209.6, 216.9, 1.03, false], [216.9, 223.6, 1.02, true], [223.6, 226.2, 1.0, false], [226.2, 229.2, 1.15, false], [229.2, 231.7, 0.85, false], [231.7, 238.3, 0.8, true], [238.3, 245.1, 0.8, false], [245.1, 251.3, 0.8, true]]

export function build(hi: boolean) {
  const K = makeKit(hi)
  const con = new Part(), white = new Part(), red = new Part(), glass = new Part(), amber = new Part(), lights = new Part()
  const N = hi ? 32 : 16, M = hi ? 16 : 8, A = (h: number) => h + FOOT
  const lift = (p: XY[]): XY[] => p.map(([r, h]: XY): XY => [r, A(h)])
  const turn = (part: Part, prof: XY[], n = N, o: { top?: boolean; bottom?: boolean } = {}) => K.lathe(part, 0, 0, lift(prof), n, { top: false, ...o })
  const R = (h: number) => { for (let i = 1; i < BODY.length; i++) if (h <= BODY[i][1]) { const [r0, h0] = BODY[i - 1], [r1, h1] = BODY[i]; return r0 + ((r1 - r0) * (h - h0)) / (h1 - h0) } return BODY[BODY.length - 1][0] }
  /** A point on the facet at angle `a` of an N-sided ring: s along it, height, d proud of the wall of radius r. */
  const on = (a: number, s: number, h: number, r: number, d: number, n = N): V3 => { const q = r * Math.cos(Math.PI / n) + d; return [q * Math.cos(a) - s * Math.sin(a), q * Math.sin(a) + s * Math.cos(a), A(h)] }
  const out = (a: number): V3 => [Math.cos(a), Math.sin(a), 0]
  /** A pane on the body, with a pale frame round it (High). */
  function pane(part: Part, frame: Part | null, a: number, h: number, w: number, t: number, rad = R) {
    const q = (e: number, d: number) => [on(a, -w / 2 - e, h - t / 2 - e, rad(h - t / 2 - e), d), on(a, w / 2 + e, h - t / 2 - e, rad(h - t / 2 - e), d), on(a, w / 2 + e, h + t / 2 + e, rad(h + t / 2 + e), d), on(a, -w / 2 - e, h + t / 2 + e, rad(h + t / 2 + e), d)]
    poly(part, q(0, 0.07), out(a))
    if (!hi || !frame) return
    const i0 = q(0, 0.14), o0 = q(0.13, 0.14), w0 = q(0.13, 0), i1 = q(0, 0.05)
    for (let k = 0; k < 4; k++) {
      const m = (k + 1) % 4, nn: V3 = k === 0 ? [0, 0, -1] : k === 2 ? [0, 0, 1] : k === 1 ? [-Math.sin(a), Math.cos(a), 0] : [Math.sin(a), -Math.cos(a), 0]
      poly(frame, [i0[k], o0[k], o0[m], i0[m]], out(a)); poly(frame, [w0[k], w0[m], o0[m], o0[k]], nn); poly(frame, [i1[k], i1[m], i0[m], i0[k]], [-nn[0], -nn[1], -nn[2]])
    }
  }
  const spin = (n: number, f: (a: number, i: number) => void, a0 = 0) => { for (let i = 0; i < n; i++) f(a0 + (2 * Math.PI * i) / n, i) }
  /** A railing on a ring: rails and posts. */
  function railing(part: Part, r: number, h: number, t: number, posts: number, n = N) {
    const e = hi ? 0.05 : 0.07, ringRail = (z: number) => turn(part, hi ? [[r - e, z - e], [r + e, z - e], [r + e, z + e], [r - e, z + e], [r - e, z - e]] : [[r - e, z - e], [r + e, z], [r - e, z + e], [r - e, z - e]], n)
    ringRail(h + t); if (hi) ringRail(h + t * 0.5)
    spin(posts, (a: number) => { const p: V3 = [r * Math.cos(a) * 0.995, r * Math.sin(a) * 0.995, A(h - 0.05)]; K.limb(part, p, [p[0], p[1], A(h + t)], e, e, 3) }, Math.PI / posts)
  }

  // ===== shaft and goblet =====
  turn(con, BODY)
  turn(con, [[8.15, 129.2], [7.8, 129.2], [7.8, 129.0], [5.4, 129.0]])
  // window rows: sixteen a floor; doors onto the three galleries
  for (const [h, w, t] of [[127, 1.0, 1.4], [123, 1.0, 1.4], [119, 0.95, 1.4], [115.2, 0.95, 1.4], [111.2, 0.9, 1.4], [107.3, 0.85, 1.35], [103.3, 0.8, 1.3]])
    spin(16, (a: number, i: number) => {
      const door = (h === 127 && i % 5 === 1) || (h === 119 && i % 5 === 3)
      if (door) pane(white, white, a, h - 0.75, 1.15, 2.7); else pane(glass, white, a, h, w, t)
    })
  const port = (a: number, h: number) => {
    const f = (a * N) / (2 * Math.PI), onEdge = Math.abs(f - Math.round(f)) > 0.25 ? R(h) * (1 - Math.cos(Math.PI / N)) : 0 // clear of the shaft's edge where a port falls on one
    const n = hi ? 10 : 6, P = (q: number, k: number, d: number) => { const z = h + q * Math.sin((2 * Math.PI * k) / n); return on(a, q * Math.cos((2 * Math.PI * k) / n), z, R(z), d) }
    poly(glass, Array.from({ length: n }, (_: unknown, k: number) => P(hi ? 0.26 : 0.34, k, 0.07 + onEdge)), out(a))
    if (hi) for (let k = 0; k < n; k++) { poly(white, [P(0.26, k, 0.12), P(0.4, k, 0.12), P(0.4, k + 1, 0.12), P(0.26, k + 1, 0.12)], out(a)); const m = ((k + 0.5) * 2 * Math.PI) / n; poly(white, [P(0.4, k, 0), P(0.4, k + 1, 0), P(0.4, k + 1, 0.12), P(0.4, k, 0.12)], [-Math.sin(a) * Math.cos(m), Math.cos(a) * Math.cos(m), Math.sin(m)]) }
  }
  spin(8, (a: number) => port(a, 99.8)); spin(8, (a: number) => port(a, 96.9))
  for (const [c, h0] of [[-4, 6.3], [1.333, 10.3], [6.667, 6.3]] as XY[]) for (let h = h0; h < 86; h += 8.1) port((Math.round(c * 2) / 2) * (Math.PI / 8), h)
  // pale steel rings under the galleries and at the neck of the goblet
  const hoop = (r: number, h: number, e: number) => turn(white, [[r - e, h - e], [r + e, h - e], [r + e, h + e], [r - e, h + e], [r - e, h - e]])
  hoop(6.95, 113.2, hi ? 0.1 : 0.16); hoop(4.35, 92.3, hi ? 0.1 : 0.14)
  if (hi) {
    spin(16, (a: number) => { const p = (r: number, h: number): V3 => [r * Math.cos(a), r * Math.sin(a), A(h)]; K.limb(white, p(6.2, 113.25), p(6.95, 113.25), 0.07, 0.07, 4); K.limb(white, p(3.7, 92.25), p(4.4, 92.25), 0.08, 0.08, 4); K.limb(white, p(4.35, 92.3), p(3.74, 90.7), 0.07, 0.07, 4) }, Math.PI / 16)
    for (const h of [20, 40, 60, 80]) turn(con, [[R(h) - 0.02, h - 0.12], [R(h) + 0.07, h - 0.05], [R(h) + 0.07, h + 0.05], [R(h) - 0.02, h + 0.12]])
  }
  // three ring galleries: concrete soffit and slab, red lower edge and railing
  for (const [r, h] of [[9.35, 124.7], [8.9, 121], [8.45, 117]]) {
    turn(con, [[R(h - 1) - 0.05, h - 1.0], [r - 0.35, h - 0.32]])
    turn(red, [[r - 0.35, h - 0.32], [r, h - 0.3], [r, h - 0.17]]) // the slab's face is pale, only its lower edge is red
    turn(con, hi ? [[r, h - 0.17], [r - 0.02, h + 0.12], [r - 0.12, h + 0.12]] : [[r, h - 0.17], [r - 0.12, h + 0.12]])
    turn(con, [[r - 0.12, h + 0.12], [R(h) - 0.1, h + 0.12]])
    railing(red, r - 0.1, h + 0.12, 1.15, hi ? 32 : 8)
  }
  railing(red, 8.0, 129.2, 1.1, hi ? 32 : 8)
  if (hi) spin(16, (a: number, i: number) => { if (i % 4 === 1) for (const h of [118.5, 125.9]) { const p = on(a + 0.19, 0, h, R(h), 0.16); K.lump(white, p[0], p[1], p[2], 0.22, 0.22, 0.55, a, 6, 4) } })

  // ===== the technical floors =====
  const r1 = 5.62
  turn(con, [[r1, 129.0], [r1, 130.5], [r1 - 0.14, 130.5]])
  for (const [a, b, c] of [[130.5, 131.95, 133.75], [133.75, 135.2, 137.1], [137.1, 138.55, 139.75], [139.75, 141.15, 141.2]]) { turn(glass, [[r1 - 0.12, a], [r1 - 0.12, b]]); turn(con, [[r1 - 0.12, b], [r1 + 0.06, b], [r1 + 0.06, c], [r1 - 0.12, c]]) }
  if (hi) {
    spin(32, (a: number, i: number) => { for (const [h0, h1] of [[130.5, 131.95], [133.75, 135.2], [137.1, 138.55], [139.75, 141.15]]) { const c = Math.cos(a), s = Math.sin(a), q = r1 * 0.995 - 0.1, F = face([q * c + 0.09 * s, q * s - 0.09 * c], [q * c - 0.09 * s, q * s + 0.09 * c]); K.fbox(white, F, i % 4 ? 0.03 : -0.02, i % 4 ? 0.15 : 0.2, A(h0), A(h1), -0.1, 0.12, 'ktb') } }, Math.PI / 32)
    for (const [h0, h1] of [[131.88, 131.98], [133.7, 133.8], [135.13, 135.23], [137.05, 137.15], [138.48, 138.58]]) turn(white, [[r1 - 0.05, h0], [r1 + 0.13, h0], [r1 + 0.13, h1], [r1 - 0.05, h1]])
  }
  // steel frame outside them, with the dishes
  spin(hi ? 16 : 8, (a: number) => { const c = Math.cos(a) * 6.1, s = Math.sin(a) * 6.1; K.limb(glass, [c, s, A(129)], [c, s, A(141.2)], hi ? 0.1 : 0.14, hi ? 0.1 : 0.14, hi ? 4 : 3) }, Math.PI / 16)
  for (const h of hi ? [132.6, 136, 139.3] : [136]) turn(glass, [[6.02, h - 0.07], [6.16, h - 0.07], [6.16, h + 0.07], [6.02, h + 0.07], [6.02, h - 0.07]])
  const dish = (deg: number, h: number, r: number, from: number) => {
    const a = (deg * Math.PI) / 180, n = hi ? 14 : 6, X: V3 = out(a), at = (q: number, k: number, d: number): V3 => { const t = (2 * Math.PI * k) / n; return [X[0] * (from + d) - Math.sin(a) * q * Math.cos(t), X[1] * (from + d) + Math.cos(a) * q * Math.cos(t), A(h) + q * Math.sin(t)] }
    for (let k = 0; k < n; k++) {
      const m = ((k + 0.5) * 2 * Math.PI) / n, e: V3 = [-Math.sin(a) * Math.cos(m), Math.cos(a) * Math.cos(m), Math.sin(m)]
      poly(white, [at(r, k, 0.55), at(r, k + 1, 0.55), at(0, 0, 0.72)], X); poly(white, [at(r, k, 0.55), at(r, k + 1, 0.55), at(r, k + 1, 0.3), at(r, k, 0.3)], e); poly(white, [at(r, k, 0.3), at(r, k + 1, 0.3), at(0.2, 0, -0.1)], [e[0] - X[0], e[1] - X[1], e[2] - X[2]])
    }
    K.limb(glass, at(0, 0, 0.1), at(0, 0, -(from - 5.6)), 0.14, 0.14, 4)
  }
  for (const [d, h, r, f] of [[205, 133.6, 1.25, 6.5], [212, 137.6, 1.3, 6.4], [318, 133.2, 1.45, 6.6], [140, 132.4, 1.1, 6.6], [70, 133.4, 1.2, 6.5], [20, 136.6, 0.9, 6.4]].slice(0, hi ? 6 : 4)) dish(d, h, r, f)

  // ===== the former cafe: two floors of amber glass, deck above =====
  turn(con, [[r1 - 0.12, 141.15], [7.55, 141.1]])
  turn(con, [[7.55, 141.1], [8.05, 141.75]])
  turn(white, [[8.05, 141.75], [8.12, 142.9], [8.02, 142.95]])
  turn(amber, [[8.02, 142.95], [7.98, 144.75]])
  turn(white, [[7.98, 144.75], [8.08, 144.78], [8.05, 145.4], [7.94, 145.43]])
  turn(amber, [[7.94, 145.43], [7.88, 147.35]])
  turn(white, [[7.88, 147.35], [8.0, 147.4], [7.98, 148.05], [7.5, 148.08]])
  turn(con, [[7.5, 148.08], [3.6, 148.04]])
  // glazed windbreak on the deck edge: pale posts and rail over a parapet
  turn(white, [[7.45, 148.0], [7.45, 148.55], [7.35, 148.55], [7.35, 148.0]])
  railing(white, 7.4, 148.5, 0.85, hi ? 32 : 8)
  if (hi) spin(32, (a: number) => { for (const [h0, h1, r] of [[142.9, 144.8, 8.0], [145.4, 147.4, 7.92]] as Array<[number, number, number]>) { const c = Math.cos(a), s = Math.sin(a), F = face([r * c + 0.07 * s, r * s - 0.07 * c], [r * c - 0.07 * s, r * s + 0.07 * c]); K.fbox(white, F, 0, 0.14, h0 + FOOT, h1 + FOOT, -0.15, 0.1, 'ktb') } }, Math.PI / 32)
  // upper deck house
  const r2 = 3.78
  turn(con, [[r2, 148.0], [r2, 148.3], [r2 - 0.1, 148.3]], M * 2)
  turn(glass, [[r2 - 0.08, 148.3], [r2 - 0.08, 150.2]], M * 2); turn(white, [[r2 - 0.08, 150.2], [r2 + 0.04, 150.2], [r2 + 0.04, 151.35], [r2 - 0.08, 151.35]], M * 2)
  turn(glass, [[r2 - 0.08, 151.35], [r2 - 0.08, 153.2]], M * 2); turn(white, [[r2 - 0.08, 153.2], [r2 + 0.14, 153.22], [r2 + 0.14, 153.55], [r2 - 0.1, 153.62]], M * 2); turn(con, [[r2 - 0.1, 153.62], [2.0, 153.75]], M * 2)
  if (hi) spin(16, (a: number) => { for (const [h0, h1] of [[148.3, 150.2], [151.35, 153.2]]) { const c = Math.cos(a), s = Math.sin(a), r = r2 - 0.08, F = face([r * c + 0.07 * s, r * s - 0.07 * c], [r * c - 0.07 * s, r * s + 0.07 * c]); K.fbox(white, F, 0, 0.14, h0 + FOOT, h1 + FOOT, -0.15, 0.1, 'ktb') } }, Math.PI / 32 + Math.PI / 32)

  // ===== concrete stub and steel mast =====
  turn(con, [[2.1, 153.6], [2.1, 167.8]], M)
  turn(red, [[2.1, 159.0], [2.36, 159.02], [2.36, 159.26], [2.1, 159.28]], M)
  if (hi) turn(con, [[2.1, 154.5], [2.25, 154.52], [2.25, 154.7], [2.1, 154.72]], M)
  turn(red, [[2.05, 167.7], [2.35, 167.75], [2.35, 168.1], [1.72, 168.12], [1.72, 169.4], [2.42, 169.5], [2.42, 169.75], [1.6, 169.8]], M)
  railing(red, 2.38, 169.75, 1.15, hi ? 12 : 5, M)
  let below = 0
  for (const [h0, h1, r, isRed] of MAST) {
    if (below > r + 0.01) turn(isRed ? red : white, [[below, h0], [r, h0 + 0.02]], M)
    if (below && below < r - 0.01) turn(isRed ? red : white, [[below, h0], [r, h0 + 0.02]], M)
    turn(isRed ? red : white, [[r, h0], [r, h1]], M); below = r
    if (hi) turn(isRed ? red : white, [[r, h1 - 0.16], [r + 0.09, h1 - 0.14], [r + 0.09, h1 - 0.03], [r, h1 - 0.01]], M)
  }
  // platforms at 207 and 225 m, crown at the tip
  turn(red, [[1.4, 207.0], [2.25, 207.15], [2.25, 207.4], [1.0, 207.42]], M); railing(red, 2.2, 207.4, 1.1, hi ? 12 : 5, M)
  turn(white, [[0.98, 224.4], [1.95, 224.55], [1.95, 224.8], [0.98, 224.82]], M); railing(white, 1.9, 224.8, 1.1, hi ? 12 : 5, M)
  turn(red, [[0.8, 251.3], [1.3, 251.7], [1.3, 251.85], [0, 251.95]], M)
  railing(red, 1.28, 251.85, 0.12 + (hi ? 0 : 0.02), hi ? 8 : 4, M)
  // antenna arrays: rods on arms round the mast
  const array = (h0: number, h1: number, r: number, n: number, arms: number, core: number) => spin(n, (a: number) => {
    const c = Math.cos(a), s = Math.sin(a), e = hi ? 0.06 : 0.09
    K.limb(glass, [r * c, r * s, A(h0)], [r * c, r * s, A(h1)], e, e, 3)
    for (let k = 0; k <= arms; k++) { const z = A(h0 + ((h1 - h0) * k) / arms); K.limb(glass, [core * c, core * s, z], [(r + (hi ? 0.35 : 0)) * c, (r + (hi ? 0.35 : 0)) * s, z], 0.05, 0.05, 3) }
  }, Math.PI / 8)
  array(182, 193, 2.3, hi ? 8 : 4, hi ? 11 : 2, 1.5); array(174, 198.3, 1.95, hi ? 8 : 4, hi ? 8 : 1, 1.5); array(209.8, 223.4, 1.3, hi ? 4 : 2, hi ? 8 : 1, 0.95)
  if (hi) {
    // climbing ladder up the south side
    for (const [h0, h1, r] of [[170, 207, 1.72], [208, 224, 1.1]]) { for (const g of [-0.2, 0.2]) K.limb(white, [g, -r - 0.18, A(h0)], [g, -r - 0.18, A(h1)], 0.045, 0.045, 3); for (let h = h0 + 0.4; h < h1; h += 0.8) K.limb(white, [-0.2, -r - 0.18, A(h)], [0.2, -r - 0.18, A(h)], 0.035, 0.035, 3) }
  }

  // ===== red aviation lights =====
  for (const [r, h, n] of [[R(44) + 0.2, 44, 6], [4.42, 92.6, 6], [8.1, 130.5, 8], [2.5, 171.1, 4], [2.32, 208.7, 4], [2.0, 226.1, 4]]) spin(n, (a: number) => {
    const c = Math.cos(a) * r, s = Math.sin(a) * r; K.lathe(lights, c, s, [[0.18, A(h - 0.32)], [0.3, A(h + 0.05)], [0, A(h + 0.4)]], hi ? 6 : 3, { bottom: hi })
    if (h === 44) K.limb(con, [c * 0.94, s * 0.94, A(h - 0.25)], [c * 1.01, s * 1.01, A(h - 0.22)], 0.07, 0.07, 4)
  }, Math.PI / n)

  // ===== foot of the tower: cable ladder on the north-west, duct on the north =====
  {
    const lad = (deg: number, h0: number, h1: number, w: number, part: Part, d: number) => {
      const a = (deg * Math.PI) / 180, step = hi ? 4 : 32
      for (let h = h0; h < h1 - 0.1; h += step) { const u = Math.min(h1, h + step), P = (s: number, z: number, e: number) => on(a, s, z, R(z), e, 64), q = [P(-w / 2, h, d), P(w / 2, h, d), P(w / 2, u, d), P(-w / 2, u, d)], b = [P(-w / 2, h, -0.1), P(w / 2, h, -0.1), P(w / 2, u, -0.1), P(-w / 2, u, -0.1)]
        poly(part, q, out(a)); for (const [i, j, g] of [[0, 3, -1], [1, 2, 1]]) poly(part, [b[i], q[i], q[j], b[j]], [-Math.sin(a) * g, Math.cos(a) * g, 0]); if (u >= h1 - 0.01) poly(part, [b[2], b[3], q[3], q[2]], [0, 0, 1]) }
    }
    lad(146, -0.5, 32, 0.55, glass, 0.3)
    lad(79, 4, 11.5, 1.1, white, 0.55)
  }

  // ===== terrace roof between tower and hall =====
  const T = A(4.15), hx0 = -0.8, hx1 = 27.8, hy0 = 18.4, hy1 = 46.8
  {
    // roof outline, counter-clockwise, tucked into the tower at its south-west corner
    const roof: XY[] = [[1.0, 2.2], [1.4, -4.55], [4.4, -11.85], [10.6, -9.15], [9.0, -5.55], [26.2, 1.45], [29.0, -12.95], [36.8, -10.95], [30.4, hy0 + 0.05], [1.0, hy0 + 0.05]]
    K.prism(con, roof, T - 0.5, T, { bottom: true })
    // metal edge along the free sides; red railing along the west side
    for (const l of [[[1.4, -4.55], [4.4, -11.85], [10.6, -9.15], [9.0, -5.55], [26.2, 1.45]], [[29.0, -12.95], [36.8, -10.95], [30.4, hy0]]] as XY[][]) K.run(white, l, [[0, T - 0.2], [0.09, T - 0.2], [0.09, T + 0.14], [-0.12, T + 0.14], [-0.12, T]], { ends: true })
    const W = face([1.0, hy0], [1.0, 4.2])
    if (hi) {
      K.fbox(red, W, 0, W.L, T + 0.95, T + 1.08, -0.22, -0.1); K.fbox(red, W, 0, W.L, T + 0.05, T + 0.13, -0.21, -0.11)
      for (let s = 0.1; s < W.L; s += 0.24) K.fbox(red, W, s - 0.035, s + 0.035, T + 0.1, T + 0.96, -0.19, -0.13, 'tb')
    } else K.fbox(red, W, 0, W.L, T - 0.02, T + 1.05, -0.22, -0.1, 'b')
    // recessed walls under it; the east wing stands on brick
    const wall = (l: XY[]) => { for (let i = 0; i < l.length - 1; i++) { const F = face(l[i], l[i + 1]); K.fpoly(con, F, rectShape(F.L / 2, F.L, 0, T - 0.45)) } }
    wall([[2.6, hy0], [2.6, 2.6]]); wall([[3.2, -1.6], [8.9, 0.4], [25.6, 4.9]])
    { const F = face([8.9, 0.4], [25.6, 4.9]); for (const s of hi ? [2, 6.2, 11.4] : [6.2]) K.fbox(white, F, s, s + 1, A(0), A(2.1), 0, 0.1, 'k') }
    { const F = face([2.6, hy0], [2.6, 2.6]); K.fbox(white, F, 10.2, 12.1, A(0), A(2.6), 0, 0.1, 'k'); if (hi) K.fbox(glass, F, 11.12, 11.18, A(0.5), A(2.55), 0.1, 0.16, 'k') }
    K.prism(con, [[25.6, 4.9], [28.9, -12.7], [36.6, -10.8], [30.2, hy0], [25.6, hy0]], 0, T - 0.45, { top: null })
    K.lathe(con, 8.9, -8.9, [[0.27, 0], [0.27, T - 0.4]], hi ? 12 : 6, { top: false })
    // air plant on the canopy and its duct down the tower
    K.box(white, 3.4, 5.6, -8.6, -6.6, T - 0.05, T + 2.1, 'b'); K.box(white, 2.3, 3.45, -8.0, -7.1, T + 0.2, T + 1.2, '')
    if (hi) { const F = face([3.4, -8.6], [5.6, -8.6]); for (let i = 0; i < 8; i++) K.fbox(glass, F, 0.2, 0.85, T + 0.35 + i * 0.2, T + 0.43 + i * 0.2, 0, 0.07, 'k'); K.fbox(glass, F, 1.05, 1.1, T + 0.2, T + 1.95, 0, 0.07, 'k') }
    K.box(white, 1.55, 2.5, -6.9, -5.9, 0, T + 1.3, 'b')
  }

  // ===== transmitter hall =====
  {
    const top = A(9.7), sill = A(0.35), we = face([hx0, hy1], [hx0, hy0]), n = face([hx1, hy1], [hx0, hy1]), so = face([hx0, hy0], [hx1, hy0]), e = face([hx1, hy0], [hx1, hy1])
    // north wall with its strip windows and gate; plain south and east walls
    const strips = [rectShape(7.5, 7.2, A(6.2), A(7.5)), rectShape(7.5, 7.2, A(2.3), A(3.6))]
    K.wall(white, n, [[0, 0], [n.L, 0], [n.L, top], [0, top]], strips.map((shape: XY[]) => ({ shape, depth: 0.25, back: glass })))
    for (const [h0, h1] of [[6.2, 7.5], [2.3, 3.6]]) for (let k = 0; k <= (hi ? 6 : 0); k++) if (hi) K.fbox(white, n, 3.9 + k * 1.2 - 0.05, 3.9 + k * 1.2 + 0.05, A(h0), A(h1), -0.25, 0.04, 'ktb')
    K.fbox(con, n, 13, 16, 0, A(3.2), 0, 0.1, 'kb'); if (hi) for (let k = 1; k < 5; k++) K.fbox(white, n, 13.1, 15.9, A(k * 0.62), A(k * 0.62) + 0.05, 0.1, 0.16, 'k')
    K.fpoly(white, so, rectShape(so.L / 2, so.L, 0, top)); K.fpoly(white, e, rectShape(e.L / 2, e.L, 0, top))
    // west front: a dark wall behind deep white fins between plinth, fascia and end piers
    const D = 1.0
    K.fpoly(white, we, rectShape(we.L / 2, we.L, 0, sill)); K.fpoly(white, we, rectShape(we.L / 2, we.L, top - 0.85, top))
    K.fpoly(con, we, rectShape(we.L / 2, we.L, sill, top - 0.85), -D)
    for (const [h0, h1] of [[1.0, 2.6], [4.2, 8.2]]) K.fpoly(glass, we, rectShape(we.L / 2, we.L - 1.6, A(h0), A(h1)), -D + 0.08)
    poly(con, [we.P(0, sill, 0), we.P(we.L, sill, 0), we.P(we.L, sill, -D), we.P(0, sill, -D)], [0, 0, 1]); poly(white, [we.P(0, top - 0.85, 0), we.P(we.L, top - 0.85, 0), we.P(we.L, top - 0.85, -D), we.P(0, top - 0.85, -D)], [0, 0, -1])
    const fins = hi ? 22 : 11
    for (let k = 0; k <= fins; k++) { const s = k === 0 ? 0.2 : k === fins ? we.L - 0.2 : (we.L * k) / fins, h = k % fins ? 0.13 : 0.2; K.fbox(white, we, s - h, s + h, sill, top - 0.85, -D, k % fins ? -0.02 : 0, 'ktb') }
    // flat roof behind a low rim
    K.run(white, rect(hx0, hx1, hy0, hy1), [[0, top - 0.3], [0.12, top - 0.25], [0.12, top + 0.05], [-0.3, top + 0.05], [-0.3, top - 0.45]], { closed: true })
    K.cap(con, rect(hx0 + 0.2, hx1 - 0.2, hy0 + 0.2, hy1 - 0.2), top - 0.4)
    const z = top - 0.4
    for (const [x, y] of [[4.4, 41], [11.2, 42.2], [11.2, 34.8], [7.2, 32.4]].slice(0, hi ? 4 : 2)) { K.box(con, x - 0.55, x + 0.55, y - 0.55, y + 0.55, z, z + 0.7, 'b'); if (hi) K.box(white, x - 0.7, x + 0.7, y - 0.7, y + 0.7, z + 0.7, z + 0.85, '') }
    // pipe racks along the south edge, roof railing, ladder, dish
    for (const y of hi ? [19.6, 20.9, 22.2, 23.5, 24.8, 26.1] : [20, 23, 26]) { K.box(white, 1.2, 26.4, y - (hi ? 0.14 : 0.3), y + (hi ? 0.14 : 0.3), z + 0.35, z + 0.6, ''); for (let x = 2; x < 26.5; x += hi ? 6 : 23.6) K.box(glass, x - 0.07, x + 0.07, y - 0.07, y + 0.07, z, z + 0.36, 'tb') }
    if (hi) {
      const F = face([hx0, hy0 + 0.15], [hx1, hy0 + 0.15])
      for (const h of [0.55, 1.1]) K.fbox(glass, F, 0, F.L, top + h - 0.03, top + h + 0.03, -0.03, 0.03)
      for (let s = 0.05; s <= F.L; s += 2.2) K.fbox(glass, F, s - 0.03, s + 0.03, top, top + 1.1, -0.03, 0.03, 'b')
      for (const g of [-0.22, 0.22]) K.fbox(glass, so, 4.2 + g - 0.03, 4.2 + g + 0.03, T + 0.2, top + 1.0, 0.12, 0.18)
      for (let h = T + 0.5; h < top; h += 0.45) K.fbox(glass, so, 3.98, 4.42, h - 0.025, h + 0.025, 0.12, 0.17)
    }
  }
  return [
    { part: con, material: finish('concrete', 0xd0c9b5) }, { part: white, material: finish('white-steel', 0xe6e5df, 0.7) }, { part: red, material: finish('signal-red', 0xbd5446, 0.7) },
    { part: glass, material: finish('glass-dark', 0x55646c, 0.4) }, { part: amber, material: finish('glass-amber', 0x98694a, 0.35) }, { part: lights, material: finish('neon-aviation-red', 0xd8452f) },
  ]
}
if (import.meta.main) {
  const dir = new URL('../models/', import.meta.url).pathname, id = 'dresden-fernsehturm'
  writeModel(`${dir}${id}.glb`, id, build(false)); writeModel(`${dir}${id}.detail.glb`, `${id}-detail`, build(true))
}
