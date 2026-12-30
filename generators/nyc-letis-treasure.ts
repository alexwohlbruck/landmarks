/**
 * Leti's Treasure, Luna Park, Coney Island, New York: procedural, CC0-1.0.
 * bun generators/nyc-letis-treasure.ts   (DUMP=<file> writes the boats' path)
 * Writes models/nyc-letis-treasure.glb and models/nyc-letis-treasure.detail.glb.
 *
 * Zamperla log flume, opened in 2022 or 2023 (sources differ), built together with the coaster Tony's Express,
 * which has its own model. In ride order: station, the meander north of it,
 * under the high curve, the first lift (south, under hoops of bulbs), the first
 * drop with a step in it, the south-west splash pool and loop, under the
 * coaster's station, the second lift (north), the high curve at 12.2 m, through
 * the white tower, the big drop, the long splash pool, the south-east loop.
 *
 * Frame: the written model is x east, y north, z up, metres, bearing 0, origin
 * at the anchor (40.573345 N, 73.9825189 W). All numbers below are in the frame
 * of nyc-tonys-express.ts, whose measurements this ride shares: SHIFT moves
 * them. z = 0 is the park's level; the model stands LOW higher.
 *
 * Measured. Plan: New York State ITS orthoimagery of 2024 and 2022 (public),
 * taking off each year's lean as fitted for Tony's Express. Heights: rays
 * through the cameras fitted there (photos marked *) against that plan. First
 * drop: three photos agree within 0.5 m on a crest of 7.5 m. High curve: its
 * handrail at 14 m puts the trough at the published 40 ft, 12.2 m. The tower is
 * the coaster's tower again, 2.8 m lower. Gate: fitted to photo 033 within 3
 * pixels of 1920, its scale from the towers' spacing in the aerial.
 *
 * Against the old model: it ran the ride backwards, with one lift where the big
 * drop is and no first drop, splash pools, hoops or tower; the posts stood in
 * the coaster's track; the gate's sign was blank. The south hall's roof is 0.6 m
 * higher (as high as the coaster's track over it allows; the photos make it up
 * to 0.9 m more), the station's 1.9 m lower.
 *
 * Moved to keep clear of the finished coaster, whose own feet are partly
 * estimated: the trough passes up to 0.9 m beside the aerial's line at four of
 * them (north turn, foot of the first drop, end of the long pool, station
 * entry) and weaves by as much under the coaster's station, where no aerial
 * sees it.
 * The bottom of the south-west loop stands 0.4 m higher than it should: the
 * map's ground carries the boardwalk's height into it and would cover the water.
 * Estimated: all the flume's supports (the photos show navy columns and arms,
 * not where each one stands), the big drop's profile between crest and pool, the
 * station's roof height, the depth of the sheds and the open deck.
 *
 * Signs: "LETI'S TREASURE & TONY'S EXPRESS" is lettered after photo 033 in its
 * own curled letters, which goes beyond STYLE.md "Famous signs" at the user's
 * wish. The small red words in the three crescents can't be read for certain in
 * any photo and are a red band.
 * Night: bulbs on the hoops, the gate and the drops; the three wheels; the sign.
 * Water carries no light. Nothing here is bare metal or glazing.
 *
 * Photos, all evidence (Wikimedia Commons, Kidfly182, CC BY 4.0, unless named)
 * - "Coney Island Brooklyn July 2024 031", "032", "033", "035" *, "041"
 * - "Coney Island Brooklyn March 2025 016" *
 * - "Coney Island Brooklyn June 2025 024", "025", "July 2025 017", "018", "023"
 * - "Luna Park" (flickr 53159273620, 2023) *, Roller Coaster Philosophy, CC BY 2.0
 * Published: Wikipedia, "Luna Park (Coney Island, 2010)" (40 ft); Coasterpedia,
 * "Leti's Treasure" (Zamperla, 39 ft, 1,131 ft or 345 m; drawn 370 m). Plan checked
 * against OpenStreetMap (ODbL), way/1483353309 to way/1483353311.
 *
 * The close-up model moves (STYLE.md, "Animation"): three boats go round, a third
 * of the loop apart, empty: afloat in the troughs, up both lifts, down both drops
 * at the speed their height gives, and over the pools on the rails. The pace on
 * the water and the lifts is an estimate. Frame 0 has one of them in the station.
 * The boat is from "Coney Island Brooklyn July 2025 018": brown planks, a square
 * stern and a pennant; its open form is after the maker's boats in
 * "PirateFalls.JPG" (Commons), its length and three benches (six riders are
 * published) estimated. Its yellow rim is drawn pale: the model already has its
 * twelve colours, and its gold is that of the bulbs, which glows at night.
 *
 * Left out: fences, lamp posts, pumps and the queue rails.
 */
import { train, type CarParts, type Place } from './coaster-train'
import { add, catwalk, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { hang, off, raise, save, sections, type Hang } from './nyc-soarin-eagle'
import { Pen, strokes } from './lettering'
import { Part, cross, sub, type GlbOptions, type Quat, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** From the frame of nyc-tonys-express.ts to this model's anchor. */
const SHIFT: P2 = [-1.996, 3.01]
/** The park over the lowest map ground under the ride, so that both rides stand on one level (tools/terrain.ts check). */
const LOW = 1.42

// ------------------------------------------------------------------ path ----
/** The trough's floor in ride order: x, y and height over the park. */
const G = 0.15
const KEYS: V3[] = [
  // Station and meander.
  [10.3, -22, G], [9.6, -18, G], [8.6, -12, G], [7.5, -6, G], [6.3, -0.5, G], [5.6, 3.5, G], [5.7, 6.5, G], [6.6, 9.6, G], [8.1, 12.1, G], [8.9, 14.9, G], [8.9, 17.6, G], [8, 20, G],
  [6.8, 22.2, G], [6.5, 24.6, G], [6.75, 27, G], [6.8, 29.5, G], [6.6, 32, G], [5.3, 34.4, G], [3.4, 35.5, G], [1.3, 35.75, G], [-0.7, 35.68, G], [-2.5, 35.55, G], [-4.3, 35.1, G], [-6, 33.7, G], [-7.2, 31.8, G], [-7.7, 29.6, G],
  // First lift and drop.
  [-8.05, 27, 0.4], [-8.7, 23, 1.75], [-9.4, 19, 3.1], [-10.1, 15, 4.45], [-10.75, 11, 5.8], [-11.35, 7.6, 6.95], [-11.7, 5.6, 7.42], [-12.1, 3.4, 7.42], [-12.45, 1.5, 6.95], [-12.7, -0.1, 6.2], [-13, -2, 5.35],
  [-13.25, -4, 4.72], [-13.5, -6, 4.08], [-13.75, -8, 3], [-13.9, -10, 1.75], [-13.97, -12, 0.75], [-13.95, -14, 0.24], [-14.7, -17, 0.12], [-15.85, -20, 0.12], [-16.6, -23, 0.12], [-17.35, -27, 0.12], [-18.05, -31, 0.12], [-18.75, -34.4, 0.14],
  // South-west loop and under the coaster's station.
  [-19.2, -37.5, G], [-18.85, -40.2, 0.28], [-17.2, -42.8, 0.45], [-14.4, -44.4, 0.54], [-11, -44.8, 0.57], [-7.8, -43.7, 0.55], [-5.3, -41.5, 0.42], [-4.05, -38.9, 0.24], [-4.08, -36, G], [-5.7, -33.1, G], [-7.6, -30.7, G], [-9.05, -28.9, G],
  [-9.4, -27, G], [-8.85, -25.3, G], [-7.95, -23.8, G], [-7.7, -22.3, G], [-8.05, -20.5, G], [-8.33, -18.7, G], [-8.25, -17.1, G], [-7.5, -15.2, G], [-6.65, -13.3, G], [-6.45, -11, G], [-6.45, -8, G], [-6.2, -5, G], [-5.85, -2, 0.3],
  // Second lift and the high curve.
  [-5.15, 2, 1.7], [-4.4, 6, 3.4], [-3.65, 10, 5.1], [-2.9, 14, 6.8], [-2.15, 18, 8.5], [-1.4, 22, 10.2], [-0.7, 25.4, 11.6], [-0.1, 28.2, 12.2], [0.7, 31, 12.2], [1.6, 34, 12.2], [3, 36.4, 12.2], [5.2, 38, 12.2], [8, 38.6, 12.2],
  [10.8, 37.9, 12.2], [13, 36.2, 12.2], [14.6, 34, 12.18], [15.5, 31.4, 12.12], [16, 29, 12.02],
  // The big drop, the long pool and the south-east loop.
  [16.25, 27, 11.8], [16.5, 25, 11.25], [16.8, 23, 10.25], [17.05, 21, 8.85], [17.35, 19, 7.25], [17.6, 17, 5.6], [17.9, 15, 4], [18.15, 13, 2.6], [18.4, 11, 1.5], [18.65, 9, 0.72], [18.95, 7, 0.3], [19.2, 5, 0.14], [19.9, 0, 0.12],
  [20.6, -5, 0.12], [21.2, -10, 0.12], [21.75, -15, 0.12], [22.2, -20, 0.12], [22.6, -24.5, 0.12], [23.1, -27.8, G], [23.75, -31, G], [24, -34, G], [23.4, -37, G], [21.9, -39.5, G], [19.7, -40.8, 0.2], [16.8, -40.9, 0.25], [13.9, -40, 0.2], [11.8, -38, G],
  [10.75, -35, G], [10.7, -31.4, G], [11.2, -28.2, G], [11, -25.2, G],
]

interface Parts { cyan: Part; water: Part; falls: Part; blue: Part; roof: Part; shed: Part; white: Part; maroon: Part; gold: Part; red: Part; letters: Part; footing: Part }
const rod = (p: Part, a: V3, b: V3, r: number, n: number, cap: boolean | 'both' = false) => tube(p, [a, b], [r, r], n, cap)
const at3 = (q: P2, z: number): V3 => [q[0], q[1], z]
const mix = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
/** The frame of the path nearest a plan point, among those at about height z if given. */
const near = (F: Hang[], x: number, y: number, z = G) => F.reduce((m, f, i) => { const d = (g: Hang) => Math.hypot(g.p[0] - x, g.p[1] - y, (g.p[2] - z) * 0.3); return d(f) < d(F[m]) ? i : m }, 0)
/** A small bulb: a three-sided bead standing out along `out`. */
function bulb(p: Part, c: V3, out: V3, r: number) {
  const o = unit(out), a = unit(Math.abs(o[2]) < 0.9 ? cross(o, [0, 0, 1]) : cross(o, [1, 0, 0])), b = cross(o, a), tip = add(c, mul(o, r * 1.3))
  const v = [0, 1, 2].map((k) => add(c, add(mul(a, r * Math.cos((k * 2 * Math.PI) / 3)), mul(b, r * Math.sin((k * 2 * Math.PI) / 3)))))
  for (let k = 0; k < 3; k++) poly(p, [v[k], v[(k + 1) % 3], tip], add(sub(mul(add(v[k], v[(k + 1) % 3]), 0.5), c), mul(o, r * 0.6)))
}
/** A strip bent into an arch from a to b, `rise` high, `w` wide and `d` deep. */
function arch(p: Part, a: V3, b: V3, rise: number, w: number, n: number, d = w) {
  const side = unit(cross(sub(b, a), [0, 0, 1])), at = (k: number): V3 => { const t = Math.PI * (1 - k / n); return add(mul(add(a, b), 0.5), add(mul(sub(b, a), Math.cos(t) / 2), [0, 0, rise * Math.sin(t)])) }
  const S = Array.from({ length: n + 1 }, (_, k) => { const c = at(k), t = unit(sub(at(Math.min(n, k + 1)), at(Math.max(0, k - 1)))), u = cross(side, t); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(c, add(mul(side, (i * d) / 2), mul(u, (j * w) / 2)))) })
  const m = S.map((s) => mul(add(add(s[0], s[1]), add(s[2], s[3])), 0.25))
  for (let k = 0; k < n; k++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(p, [S[k][i], S[k][j], S[k + 1][j], S[k + 1][i]], sub(mul(add(S[k][i], S[k][j]), 0.5), m[k])) }
}

// --------------------------------------------------------------- troughs ----
/** Where each kind of channel begins: a plan point on the path, its height and the kind that starts there. */
type Kind = 'grade' | 'lift' | 'high' | 'drop' | 'pool'
const RUNS: [number, number, number, Kind][] = [
  [-8, 27.4, G, 'lift'], [-11.9, 4.5, 7.4, 'drop'], [-14.6, -15.8, G, 'pool'], [-18.9, -35.4, G, 'grade'], [-5.75, -1.4, 0.5, 'lift'], [0.1, 28.8, 12.2, 'high'], [16.05, 28.6, 12, 'drop'], [19.2, 5, G, 'pool'], [23, -27.3, G, 'grade'],
]
const HALF = 0.95, RIM = 0.65, SKIN = 0.14
function troughs(P: Parts, F: Hang[], fine: boolean) {
  const start = RUNS.map(([x, y, z, k]) => ({ i: near(F, x, y, z), k })), n = F.length
  start.forEach(({ i: i0, k }, r) => {
    const i1 = start[(r + 1) % start.length].i, L: Hang[] = []
    for (let i = i0; ; i = (i + 1) % n) { L.push(F[i]); if (i === i1) break }
    // Cross-sections where the path has turned, sooner in the detail model.
    const deg = fine ? (k === 'drop' ? 4 : 7) : 16, far = fine ? (k === 'drop' ? 2 : 5) : 12, K = [L[0]]
    for (const f of L) { const a = K[K.length - 1]; if (Math.hypot(...sub(f.p, a.p)) > far || dot(a.t, f.t) < Math.cos((deg * Math.PI) / 180)) K.push(f) }
    if (K[K.length - 1] !== L[L.length - 1]) K.push(L[L.length - 1])
    const flat = k === 'grade', body = flat ? P.cyan : P.blue, h = k === 'drop' ? 1 : HALF, rim = flat ? RIM : 0.6, low = -0.35
    if (k === 'pool') { runout(P, K, L, fine); return }
    for (let j = 0; j + 1 < K.length; j++) {
      const a = K[j], b = K[j + 1]
      for (const s of [1, -1]) {
        const q = (f: Hang, l: number, u: number) => off(f, s * l, u), foot = (f: Hang): V3 => { const c = q(f, h, low); return flat ? [c[0], c[1], 0] : c }
        poly(body, [foot(a), foot(b), q(b, h, rim), q(a, h, rim)], mul(a.left, s))
        poly(P.blue, [q(a, h, rim), q(b, h, rim), q(b, h - SKIN, rim), q(a, h - SKIN, rim)], a.up)
        poly(body, [q(a, h - SKIN, rim), q(b, h - SKIN, rim), q(b, h - SKIN, 0), q(a, h - SKIN, 0)], mul(a.left, -s))
      }
      const u = flat || k === 'high' ? 0.25 : 0, w = h - SKIN, floor = flat || k === 'high' ? (fine ? P.water : P.cyan) : k === 'drop' ? (fine ? P.falls : P.cyan) : P.blue
      poly(floor, [off(a, w, u), off(b, w, u), off(b, -w, u), off(a, -w, u)], a.up)
      if (!flat) poly(body, [off(a, h, low), off(b, h, low), off(b, -h, low), off(a, -h, low)], mul(a.up, -1))
    }
    // Closed ends where a raised channel leaves the ground.
    if (!flat) for (const [f, s] of [[K[0], -1], [K[K.length - 1], 1]] as [Hang, number][]) poly(body, [off(f, h, low), off(f, -h, low), off(f, -h, 0), off(f, h, 0)], mul(f.t, s))
    // The water stands higher than the next channel's floor: a riser at each end.
    if (flat || k === 'high') for (const [f, e] of [[K[0], -1], [K[K.length - 1], 1]] as [Hang, number][]) poly(body, [off(f, h - SKIN, 0.25), off(f, SKIN - h, 0.25), off(f, SKIN - h, -0.12), off(f, h - SKIN, -0.12)], mul(f.t, e))
    if (k === 'drop') {
      // Bulbs along both rims, and the rungs the boats ride over.
      const step = fine ? 3 : 8
      for (let j = 2; j < L.length - 2; j += step) for (const s of [1, -1]) bulb(P.gold, off(L[j], s * (h - SKIN / 2), rim), L[j].up, fine ? 0.11 : 0.2)
      if (fine) for (let j = 1; j < L.length - 1; j += 2) slab(P.blue, off(L[j], 0, 0.05), mul(L[j].left, h - SKIN), mul(L[j].t, 0.06), mul(L[j].up, 0.04), 'aAd')
    }
    if (k === 'lift' && fine) for (let j = 1; j < L.length - 1; j += 2) slab(P.blue, off(L[j], 0, 0.04), mul(L[j].left, 0.35), mul(L[j].t, 0.05), mul(L[j].up, 0.04), 'd')
  })
}
/** In the pools the boats run out on two round rails with cross ties, over the water. */
function runout(P: Parts, K: Hang[], L: Hang[], fine: boolean) {
  const S = fine ? 6 : 4, r = fine ? 0.13 : 0.2
  for (const s of [1, -1]) tube(P.blue, K.map((f) => off(f, s * 0.8, 0.38)), K.map(() => r), S, 'both')
  for (let j = 2; j < L.length - 1; j += fine ? 3 : 8) slab(P.blue, off(L[j], 0, 0.36), mul(L[j].left, 0.75), mul(L[j].t, fine ? 0.1 : 0.2), mul(L[j].up, 0.05), 'aAd')
}
/** The splash pools: outer walls, the channel walls inside them, and the water. */
const POOLS: { ring: P2[]; inner: P2[][] }[] = [
  { ring: [[-15.7, -15], [-18.3, -16], [-20.2, -18], [-21.2, -21], [-21.2, -31], [-20.25, -35.6], [-17.75, -36.3], [-16, -33.4], [-14.6, -30.5], [-13.1, -26.5], [-13.3, -15.6]], inner: [[[-17.5, -17.5], [-19.6, -30], [-19.9, -34.5]], [[-14.3, -21], [-15.6, -27.5], [-17, -33.2]]] },
  { ring: [[16.7, 8], [21.1, 8], [22.4, 4], [25.5, -1], [27.3, -12], [28.1, -20], [28.1, -26], [25.6, -27.2], [24.1, -28.1], [22.1, -28.1], [20.6, -26.4], [16.9, -26.2], [16, -19.5], [15.7, -14], [14.4, -3]], inner: [[[17.2, 6], [20.5, -26]], [[21.6, 6], [25.6, -26.8]]] },
]
const TOP = 0.75, LEVEL = 0.36
function pools(P: Parts, fine: boolean) {
  const wall = (a: P2, b: P2, skin: Part, w: number) => {
    const d = unit([b[0] - a[0], b[1] - a[1], 0]), n: V3 = [d[1], -d[0], 0], L = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 + w / 2, c = mix(a, b, 0.5), e = mul(d, L), f = mul(n, w / 2)
    const q = (i: number, j: number, z: number): V3 => add([c[0], c[1], z], add(mul(e, i), mul(f, j)))
    poly(skin, [q(-1, 1, 0), q(1, 1, 0), q(1, 1, TOP), q(-1, 1, TOP)], n); poly(P.cyan, [q(-1, -1, 0), q(1, -1, 0), q(1, -1, TOP), q(-1, -1, TOP)], mul(n, -1))
    poly(P.blue, [q(-1, -1, TOP), q(1, -1, TOP), q(1, 1, TOP), q(-1, 1, TOP)], [0, 0, 1])
    for (const i of [-1, 1]) poly(skin, [q(i, -1, 0), q(i, 1, 0), q(i, 1, TOP), q(i, -1, TOP)], mul(d, i))
  }
  for (const { ring, inner } of POOLS) {
    const area = ring.reduce((s, q, i) => s + q[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * q[1], 0), R = area < 0 ? [...ring].reverse() : ring
    // Water: a fan about the middle, which every corner of these pools can see.
    const m = mul(R.reduce((s, q): V3 => [s[0] + q[0], s[1] + q[1], 0], [0, 0, 0] as V3), 1 / R.length)
    R.forEach((a, i) => { const b = R[(i + 1) % R.length]; poly(fine ? P.water : P.cyan, [[m[0], m[1], LEVEL], at3(a, LEVEL), at3(b, LEVEL)], [0, 0, 1]); if (!gap(a, b)) wall(a, b, P.cyan, 0.26) })
    for (const l of inner) for (let i = 0; i + 1 < l.length; i++) wall(l[i], l[i + 1], P.cyan, 0.22)
  }
}
/** The sides of a pool where a trough or a drop comes through. */
const gap = (a: P2, b: P2) => [[-14.5, -15.3], [-19, -35.95], [18.9, 8], [23.1, -28.1]].some(([x, y]) => { const c = mix(a, b, 0.5), k = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2; return Math.hypot(c[0] - x, c[1] - y) < Math.min(1.2, k) })

// ----------------------------------------------- supports, walkways, hoops ----
/** Pairs of posts straight under the raised channels: a plan point on the path and the height there. */
const BENTS: V3[] = [
  [-8.8, 22.5, 1.9], [-9.5, 18.2, 3.4], [-10.3, 14, 4.8], [-11, 9.6, 6.3], [-11.6, 6, 7.3], [-12.3, 2.2, 7.2], [-12.9, -1.5, 5.5], [-13.45, -5.6, 4.2],
  [-4.6, 5, 3], [-3.75, 9.5, 4.9], [-2.95, 13.8, 6.7],
  [15.2, 32.6, 12.1], [16.05, 28.3, 11.95], [16.75, 23.4, 10.4], [17.3, 19.3, 7.5], [17.8, 15.6, 4.5], [18.3, 11.8, 1.9],
]
/** Single columns with an arm, where the coaster runs under the channel: foot, then the point on the path. */
const ARMS: [P2, V3][] = [
  [[-3.1, 18.6], [-2.05, 18.6, 8.8]], [[0.75, 25.2], [-0.75, 25.2, 11.5]], [[0.2, 33.8], [1.55, 33.8, 12.2]], [[4, 40.6], [5.2, 38, 12.2]], [[8.7, 41], [8, 38.6, 12.2]], [[13.1, 38.8], [11.9, 37.2, 12.2]], [[15.5, 36.2], [13.9, 35.1, 12.2]],
]
function supports(P: Parts, F: Hang[], fine: boolean) {
  const n = fine ? 6 : 3, foot = (q: P2, r: number) => { if (fine) slab(P.footing, [q[0], q[1], 0.25], [r * 1.9, 0, 0], [0, r * 1.9, 0], [0, 0, 0.25], 'd') }
  for (const [x, y, z] of BENTS) {
    const f = F[near(F, x, y, z)], l = unit([f.left[0], f.left[1], 0]), r = fine ? 0.16 : 0.24, top = f.p[2] - 0.35 - 0.12
    const A = [1, -1].map((s): V3 => add([f.p[0], f.p[1], top], mul(l, s * 0.75)))
    for (const a of A) { rod(P.blue, [a[0], a[1], 0], add(a, [0, 0, 0.1]), r, n); foot([a[0], a[1]], r) }
    if (!fine) continue
    // The head beam, and a brace between tall posts.
    rod(P.blue, add(A[0], mul(l, 0.3)), add(A[1], mul(l, -1.4)), 0.13, 4, 'both')
    for (let h = top - 0.5; h > 3; h -= 3.6) { const k = Math.max(0.6, h - 2.6); rod(P.blue, [A[0][0], A[0][1], h], [A[1][0], A[1][1], k], 0.07, 4); rod(P.blue, [A[0][0], A[0][1], k], [A[1][0], A[1][1], k], 0.07, 4) }
  }
  for (const [q, [x, y, z]] of ARMS) {
    const f = F[near(F, x, y, z)], top = f.p[2] - 0.62, r = fine ? 0.24 : 0.28, m: V3 = [f.p[0], f.p[1], top], a: V3 = [q[0], q[1], top], d = unit(sub(m, a))
    rod(P.blue, [q[0], q[1], 0], add(a, [0, 0, 0.2]), r, fine ? 7 : 4, true); foot(q, r)
    rod(P.blue, a, add(m, mul(d, 0.7)), 0.2, fine ? 5 : 4, true)
    if (fine) rod(P.blue, add(a, [0, 0, -1.5]), add(m, mul(d, -0.1)), 0.1, 4)
  }
}
/** The stairs beside both lifts, on along the inside of the high curve, and the hoops of bulbs over them. */
function hoops(P: Parts, F: Hang[], fine: boolean) {
  const A = [near(F, -8.5, 24.5, 1.3), near(F, -11.9, 4.4, 7.4)], B = [near(F, -5.3, 1, 1.3), near(F, 14.2, 34.6, 12.2)]
  for (const [i0, i1] of [A, B]) catwalk(P.blue, F.slice(i0, i1 + 1), { off: HALF + 0.05, w: 0.95, dz: 0.4, sides: [-1], rail: fine ? P.blue : undefined })
  // The outer handrail of the high curve.
  if (fine) { const K = F.slice(near(F, 0, 28, 12.2), near(F, 14.6, 34, 12.2) + 1).filter((_, i) => i % 4 === 0); for (let i = 0; i + 1 < K.length; i++) { for (const u of [1.15, 1.7]) rod(P.blue, off(K[i], 1.05, u), off(K[i + 1], 1.05, u), 0.05, 3); rod(P.blue, off(K[i], 0.9, 0.5), off(K[i], 1.05, 1.7), 0.05, 3) } }
  const one = (i: number, l: number, r: number) => {
    const f = F[i], h = unit([f.left[0], f.left[1], 0]), z = f.p[2] + 0.4, w = 0.1, a = add([f.p[0], f.p[1], z], mul(h, l)), b = add([f.p[0], f.p[1], z], mul(h, -r))
    if (!fine) { tube(P.gold, [a, add(a, [0, 0, 1.5]), ...[0.25, 0.5, 0.75].map((k) => add(add(mul(add(a, b), 0.5), mul(sub(b, a), -Math.cos(Math.PI * k) / 2)), [0, 0, 1.5 + 0.95 * Math.sin(Math.PI * k)])), add(b, [0, 0, 1.5]), b], Array(7).fill(0.11), 3); return }
    for (const q of [a, b]) slab(P.gold, add(q, [0, 0, 0.75]), [w / 2, 0, 0], [0, w / 2, 0], [0, 0, 0.75], 'dD')
    arch(P.gold, add(a, [0, 0, 1.5]), add(b, [0, 0, 1.5]), 0.95, w, 8)
    for (const k of [0.2, 0.35, 0.5, 0.65, 0.8]) { const t = Math.PI * k; bulb(P.gold, add(add(mul(add(a, b), 0.5), mul(sub(b, a), -Math.cos(t) / 2)), [0, 0, 1.45 + 0.95 * Math.sin(t)]), [0, 0, -1], 0.08) }
  }
  // Every 2.8 m in the aerial; every other one in the low model.
  const every = fine ? 2.8 : 5.6
  for (const [i0, i1, l, r] of [[A[0] + 3, A[1] + 1, 1.1, 2.05], [B[0] + 5, B[1] + 2, 1.2, 2.05]]) { let s = F[i0].s; for (let i = i0; i <= i1; i++) if (F[i].s >= s - 1e-6) { one(i, l, r); s += every } }
}

// ---------------------------------------------------------------- tower ----
/** The white tower the boats leave through: the top of the coaster's tower, 2.8 m lower, on a blue platform. */
const TOWER: P2 = [15.7, 31.2], SIDE = 2.1, TURN = 0.1
const corner = (k: number, h: number): P2 => { const [i, j] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k % 4], c = Math.cos(TURN) * h, s = Math.sin(TURN) * h; return [TOWER[0] + i * c - j * s, TOWER[1] + i * s + j * c] }
function tower(P: Parts, fine: boolean) {
  const at = (k: number, z: number, h = SIDE): V3 => [...corner(k, h), z], w = fine ? 0.13 : 0.18, U: V3 = [Math.cos(TURN) * w, Math.sin(TURN) * w, 0], V: V3 = [-U[1], U[0], 0]
  for (let k = 0; k < 4; k++) {
    slab(P.white, at(k, 13.45), U, V, [0, 0, 2.1], 'd')
    // The platform's edge beams, under the channel.
    rod(P.blue, at(k, 11.3), at(k + 1, 11.3), fine ? 0.14 : 0.2, 4)
    arch(P.white, at(k, 14.8), at(k + 1, 14.8), 1.1, fine ? 0.22 : 0.3, fine ? 8 : 5)
    if (!fine) continue
    const a = at(k, 15.15), b = at(k + 1, 15.15), e = (t: number, r: number): V3 => add(mul(add(a, b), 0.5), add(mul(sub(b, a), Math.cos(t) / 2), [0, 0, r * Math.sin(t)]))
    arch(P.gold, a, b, 1.35, 0.09, 6, 0.12)
    for (const t of [0.7, 1.15, 1.57, 1.99, 2.44]) rod(P.gold, add(e(t, 1.1), [0, 0, -0.3]), e(t, 1.35), 0.05, 3)
  }
  for (const k of [0, 1]) rod(P.blue, mul(add(at(k, 11.3), at(k + 1, 11.3)), 0.5), mul(add(at(k + 2, 11.3), at(k + 3, 11.3)), 0.5), fine ? 0.14 : 0.2, 4)
  spire(P, (k, z, h) => [...corner(k, h), z], 1.15, 1.2, 1.55, 15.4, 16.3, 17, 20.4, TOWER, fine)
}
/** A teal pyramid over a flared maroon cornice, on four short posts when `z0` is below the cornice. */
function spire(P: Parts, at: (k: number, z: number, h: number) => V3, neck: number, h0: number, h1: number, z0: number, z1: number, z2: number, tip: number, c: P2, fine: boolean) {
  for (let k = 0; k < 4; k++) {
    const a = at(k, 0, 1), b = at(k + 1, 0, 1), out = (z: number): V3 => [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], z]
    if (z0 < z1) rod(P.white, at(k, z0, neck), at(k, z1 + 0.1, neck), 0.09, 4)
    poly(P.maroon, [at(k, z1, h0), at(k + 1, z1, h0), at(k + 1, z2, h1 - 0.05), at(k, z2, h1 - 0.05)], out(-1))
    poly(P.roof, [at(k, z2, h1), at(k + 1, z2, h1), [...c, tip]], out(1))
    if (fine) rod(P.gold, at(k, z2, h1), [...c, tip], 0.05, 3)
  }
  poly(P.maroon, [0, 1, 2, 3].map((k) => at(k, z1, h0)), [0, 0, -1]); poly(P.maroon, [0, 1, 2, 3].map((k) => at(k, z2 - 0.01, h1)), [0, 0, -1])
}

// ------------------------------------------------- station, hall, deck, sheds ----
/** A gabled roof over a plan ring (north-west, north-east, south-east, south-west), on posts with arches between them. */
function hall(P: Parts, c: [P2, P2, P2, P2], eave: number, ridge: number, bays: number, fine: boolean, block: P2[]) {
  const [nw, ne, se, sw] = c, N = mix(nw, ne, 0.5), S = mix(sw, se, 0.5), T = 0.16
  for (const [a, b, w] of [[nw, sw, -1], [ne, se, 1]] as [P2, P2, number][]) {
    const r = [at3(a, eave), at3(b, eave), at3(S, ridge), at3(N, ridge)], d = r.map((q) => add(q, [0, 0, -T]))
    poly(P.roof, r, [w, 0, 3]); poly(P.maroon, d, [-w, 0, -3]); poly(P.roof, [r[0], r[1], d[1], d[0]], [w, 0, 0]); poly(P.roof, [r[0], r[3], d[3], d[0]], [0, 1, 0]); poly(P.roof, [r[1], r[2], d[2], d[1]], [0, -1, 0])
    const a1 = mix(mix(a, N, 0.1), mix(b, S, 0.1), 0.02), b1 = mix(mix(a, N, 0.1), mix(b, S, 0.1), 0.98), R = fine ? 0.13 : 0.2, h = eave + 0.02
    const posts = Array.from({ length: bays + 1 }, (_, k) => mix(a1, b1, k / bays)).filter((q) => block.every((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) > 1.25))
    for (const q of posts) slab(P.maroon, at3(q, h / 2), [R, 0, 0], [0, R, 0], [0, 0, h / 2], 'dD')
    slab(P.maroon, at3(mix(a1, b1, 0.5), eave - 0.28), mul(sub(at3(b1, 0), at3(a1, 0)), 0.5), [0.09, 0, 0], [0, 0, 0.16], 'aA')
    if (fine) for (let k = 0; k + 1 < posts.length; k++) if (Math.hypot(posts[k + 1][0] - posts[k][0], posts[k + 1][1] - posts[k][1]) < 7) arch(P.gold, at3(posts[k], eave - 1.6), at3(posts[k + 1], eave - 1.6), 1.1, 0.11, 6)
  }
  // Open trusses in the gables.
  for (const [a, b, m] of [[nw, ne, N], [sw, se, S]] as [P2, P2, P2][]) {
    const p = mix(a, m, 0.1), q = mix(b, m, 0.1), r = fine ? 0.09 : 0.16
    rod(P.maroon, at3(p, eave - 0.2), at3(q, eave - 0.2), r, 4)
    if (fine) for (const k of [0.25, 0.5, 0.75]) { const x = mix(p, q, k); rod(P.maroon, at3(x, eave - 0.2), at3(x, eave + (ridge - eave) * (1 - Math.abs(2 * k - 1)) - 0.2), 0.06, 4); if (k !== 0.5) rod(P.maroon, at3(x, eave - 0.2), at3(m, ridge - 0.25), 0.06, 4) }
  }
}
const STATION: [P2, P2, P2, P2] = [[1.25, 0.2], [8.85, 1.3], [12.4, -24.2], [6.6, -25.3]]
const HALL: [P2, P2, P2, P2] = [[-4.3, -13.8], [3.5, -12.8], [8, -43.3], [-0.7, -44.4]]
/** The upper deck north and west of the coaster's station. */
const DECK: P2[][] = [[[-4.6, -4.8], [0.4, -4.2], [0.8, -7.4], [-4.3, -7.9]], [[-12.3, -6.3], [-11.3, -6.3], [-11.3, -10.4], [-9.5, -22], [-10.7, -22], [-12.2, -12]]]
const DECK_POSTS: P2[] = [[-4.3, -5.1], [0.1, -4.6], [0.5, -7.1], [-4, -7.6], [-12.1, -6.6], [-12, -12], [-11.4, -17], [-10.6, -21.6]]
/** The two blue sheds beside the big drop: plan corners, eaves and ridge, gables north and south. */
const SHEDS: { c: [P2, P2, P2, P2]; eave: number; ridge: number }[] = [
  { c: [[18.9, 25.9], [22.9, 26.2], [23.4, 17.8], [19.9, 17.5]], eave: 4.1, ridge: 5.1 }, { c: [[15.5, 43], [20.2, 43.6], [22.6, 26.2], [18.3, 25.9]], eave: 6.6, ridge: 8 },
]
function buildings(P: Parts, fine: boolean) {
  hall(P, STATION, 3.6, 5.1, fine ? 6 : 4, fine, [[9.1, -25.4]]); hall(P, HALL, 5.75, 7.2, fine ? 6 : 4, fine, [])
  for (const ring of DECK) {
    const z = 3.6
    walls(P.maroon, ring, z - 0.3, z)
    // Both plans are cut into convex pieces from their first corner.
    const pieces = ring.length === 4 ? [ring] : [[ring[0], ring[1], ring[2], ring[5]], [ring[5], ring[2], ring[3], ring[4]]]
    for (const q of pieces) { poly(P.maroon, q.map((x) => at3(x, z)), [0, 0, 1]); poly(P.maroon, q.map((x) => at3(x, z - 0.3)), [0, 0, -1]) }
    if (fine) ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1.6 || (ring.length === 6 && (i === 1 || i === 2)) || (ring.length === 4 && i > 1)) return; const m = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); for (const h of [0.55, 1.1]) rod(P.maroon, at3(a, z + h), at3(b, z + h), 0.05, 3); for (let k = 0; k <= m; k++) rod(P.maroon, at3(mix(a, b, k / m), z), at3(mix(a, b, k / m), z + 1.1), 0.05, 3) })
  }
  for (const q of DECK_POSTS) slab(P.maroon, at3(q, 1.65), [fine ? 0.12 : 0.18, 0, 0], [0, fine ? 0.12 : 0.18, 0], [0, 0, 1.65], 'dD')
  for (const { c: [nw, ne, se, sw], eave, ridge } of SHEDS) {
    const N = mix(nw, ne, 0.5), S = mix(sw, se, 0.5)
    poly(P.shed, [at3(nw, 0), at3(sw, 0), at3(sw, eave), at3(nw, eave)], [-1, 0, 0]); poly(P.shed, [at3(ne, 0), at3(se, 0), at3(se, eave), at3(ne, eave)], [1, 0, 0])
    poly(P.shed, [at3(nw, 0), at3(ne, 0), at3(ne, eave), at3(N, ridge), at3(nw, eave)], [0, 1, 0]); poly(P.shed, [at3(sw, 0), at3(se, 0), at3(se, eave), at3(S, ridge), at3(sw, eave)], [0, -1, 0])
    const y = (q: P2, d: number): P2 => [q[0], q[1] + d]
    for (const [a, b, w] of [[nw, sw, -1], [ne, se, 1]] as [P2, P2, number][]) { const r = [at3([a[0] + w * 0.2, a[1] + 0.2], eave), at3([b[0] + w * 0.2, b[1] - 0.2], eave), at3(y(S, -0.2), ridge + 0.1), at3(y(N, 0.2), ridge + 0.1)]; poly(P.roof, r, [w, 0, 3]); poly(P.roof, r.map((q) => add(q, [0, 0, -0.1])), [-w, 0, -3]) }
  }
}

// ----------------------------------------------------------------- gate ----
/** The boardwalk gate: its middle, its line, and the boardwalk's level over the park. */
const GATE: P2 = [3.98, -45.23], LINE = 0.12, WALK = 1.6
/** Gate frame: `a` along it to the reader's right, `z` up, `o` out toward the boardwalk. */
const gate = (a: number, z: number, o: number): V3 => [GATE[0] + a * Math.cos(LINE) + o * Math.sin(LINE), GATE[1] + a * Math.sin(LINE) - o * Math.cos(LINE), z]
const OUT: V3 = [Math.sin(LINE), -Math.cos(LINE), 0]
/** A flat ring or disc on a face of the gate, from angle t0 to t1. */
function ring(p: Part, at: (x: number, z: number) => V3, out: V3, r0: number, r1: number, n: number, t0 = 0, t1 = 2 * Math.PI) {
  const q = (r: number, k: number) => { const t = t0 + ((t1 - t0) * k) / n; return at(r * Math.cos(t), r * Math.sin(t)) }
  for (let k = 0; k < n; k++) poly(p, r0 > 0 ? [q(r0, k), q(r0, k + 1), q(r1, k + 1), q(r1, k)] : [at(0, 0), q(r1, k), q(r1, k + 1)], out)
}
function entrance(P: Parts, fine: boolean) {
  const A: V3 = [Math.cos(LINE), Math.sin(LINE), 0], box = (p: Part, a: number, o: number, z0: number, z1: number, ha: number, ho: number, skip = '') => slab(p, gate(a, (z0 + z1) / 2, o), mul(A, ha), mul(OUT, ho), [0, 0, (z1 - z0) / 2], skip)
  for (const s of [-1, 1]) {
    const c = s * 4.1
    box(P.white, c, 0, 0, 4.62, 0.72, 0.72, 'dD'); box(P.gold, c, 0, 4.62, 5, 0.8, 0.8); box(P.white, c, 0, 5, 7.55, 0.66, 0.66, 'dD'); box(P.maroon, c, 0, 7.55, 7.75, 0.665, 0.665, 'dD'); box(P.gold, c, 0, 7.75, 7.98, 0.77, 0.77)
    const at = (k: number, z: number, h: number): V3 => { const [i, j] = [[-1, 1], [1, 1], [1, -1], [-1, -1]][k % 4]; return gate(c + i * h, z, j * h) }, mid = gate(c, 0, 0)
    spire(P, at, 0, 0.7, 0.87, 9, 7.98, 8.3, 10.15, [mid[0], mid[1]], fine)
    tube(P.gold, [gate(c, 10, 0), gate(c, 10.45, 0)], [0.14, 0.05], fine ? 6 : 4, true)
    if (s < 0) { rod(P.gold, gate(c, 10.4, 0), gate(c, 11.35, 0), fine ? 0.04 : 0.07, 3); poly(P.gold, [gate(c, 11.3, 0), gate(c - 1, 11.2, 0), gate(c, 10.85, 0)], OUT, true) }
    // The south, east and west faces: a clock-like roundel, and an arch on each stage.
    const faces: [(x: number, z: number, o: number) => V3, V3][] = [[(x, z, o) => gate(c + x, z, o), OUT], [(x, z, o) => gate(c + o, z, -x), A], [(x, z, o) => gate(c - o, z, x), mul(A, -1)]]
    for (const [f, out] of faces) {
      const m = fine ? 12 : 6, on = (z0: number, o: number) => (x: number, z: number) => f(x, z0 + z, o)
      ring(P.maroon, on(6.95, 0.69), out, fine ? 0.2 : 0, 0.42, m); if (fine) { ring(P.white, on(6.95, 0.69), out, 0, 0.2, m); ring(P.gold, on(6.95, 0.7), out, 0.38, 0.46, m); ring(P.gold, on(6.95, 0.7), out, 0.18, 0.23, m) }
      ring(P.maroon, on(5, 0.69), out, 0.42, 0.56, fine ? 8 : 5, 0, Math.PI); ring(P.maroon, on(3.95, 0.75), out, 0.46, 0.62, fine ? 8 : 5, 0, Math.PI)
      if (!fine) continue
      ring(P.maroon, on(3.95, 0.75), out, 0.2, 0.34, 6, 0, Math.PI)
      for (const x of [-0.6, 0.6]) { slab(P.gold, f(x, 6.3, 0.67), mul(cross([0, 0, 1], out), 0.07), mul(out, 0.03), [0, 0, 1.3], 'bd'); for (let z = 5.3; z < 7.6; z += 0.45) bulb(P.gold, f(x, z, 0.7), out, 0.06) }
      for (let k = 0; k < 6; k++) { bulb(P.gold, f(-0.65 + k * 0.26, 4.81, 0.8), out, 0.06); bulb(P.gold, f(-0.65 + k * 0.26, 7.86, 0.77), out, 0.05) }
      for (let k = 0; k < 12; k++) bulb(P.gold, f(0.42 * Math.cos(k * 0.5236), 6.95 + 0.42 * Math.sin(k * 0.5236), 0.7), out, 0.05)
    }
  }
  // The beam with the sign's gold band, and two navy columns.
  box(P.maroon, 0, 0.3, 4.92, 5.45, 3.42, 0.14); box(P.gold, 0, 0.32, 4.6, 4.92, 3.42, 0.16, 'D'); box(P.maroon, 0, 0.25, 4.42, 4.6, 3.42, 0.25)
  for (const a of [-1.1, 1.1]) { rod(P.blue, gate(a, 0, 0.2), gate(a, 4.2, 0.2), fine ? 0.13 : 0.18, fine ? 8 : 4); tube(P.blue, [gate(a, 4.05, 0.2), gate(a, 4.42, 0.2)], [0.13, 0.25], fine ? 8 : 4) }
  // The arch of rings between the towers.
  const Y = 0.32, arc = (top: number, sag: number) => { const R = (3.45 ** 2 + sag ** 2) / (2 * sag); return (a: number) => top - R + Math.sqrt(R * R - a * a) }, hi = arc(8.4, 1.4), lo = arc(7.4, 1.1), n = fine ? 16 : 8
  for (const g of [hi, lo]) for (let k = 0; k < n; k++) { const a = -3.45 + (6.9 * k) / n, b = -3.45 + (6.9 * (k + 1)) / n; rod(P.gold, gate(a, g(a), Y), gate(b, g(b), Y), fine ? 0.06 : 0.11, fine ? 4 : 3); if (fine) for (const t of [0.25, 0.75]) bulb(P.gold, gate(a + (b - a) * t, g(a + (b - a) * t), Y + 0.05), OUT, 0.055) }
  const count = fine ? 9 : 5
  for (let k = 0; k < count; k++) { const a = (6.9 * (k + 0.5)) / count - 3.45, r = Math.min((hi(a) - lo(a)) / 2 - 0.02, fine ? 0.38 : 0.6), at = (o: number) => (x: number, z: number) => gate(a + x, (hi(a) + lo(a)) / 2 + z, o); ring(P.gold, at(Y + 0.03), OUT, r - (fine ? 0.08 : 0.13), r, fine ? 12 : 8); if (fine) ring(P.gold, at(Y + 0.02), mul(OUT, -1), r - 0.08, r, 12) }
  // Three red wheels of bulbs with blue hubs, each in its gold crescent.
  for (const [a, z, turn] of [[-1.95, 5.95, 0.15], [0.25, 6.7, 3.7], [2.22, 5.98, 3.3]]) {
    const O = 0.62, spokes = fine ? 12 : 8, at = (o: number) => (x: number, v: number) => gate(a + x, z + v, o)
    for (let k = 0; k < spokes; k++) {
      const t = ((k + 0.5) / spokes) * 2 * Math.PI, d = (r: number, w: number, o: number) => at(o)(r * Math.cos(t) - w * Math.sin(t), r * Math.sin(t) + w * Math.cos(t)), w1 = fine ? 0.11 : 0.19, q = [d(0.2, -0.05, O), d(0.8, -w1, O), d(0.8, w1, O), d(0.2, 0.05, O)], b = [d(0.2, -0.05, O - 0.12), d(0.8, -w1, O - 0.12), d(0.8, w1, O - 0.12), d(0.2, 0.05, O - 0.12)]
      poly(P.red, q, OUT); poly(P.red, b, mul(OUT, -1))
      if (fine) { const c = mul(add(q[0], q[2]), 0.5); for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) poly(P.red, [q[i], q[j], b[j], b[i]], sub(mul(add(q[i], q[j]), 0.5), c)); for (const r of [0.4, 0.55, 0.7]) bulb(P.letters, d(r, 0, O), OUT, 0.045) }
    }
    ring(P.blue, at(O + 0.04), OUT, 0, 0.23, fine ? 12 : 6)
    const m = fine ? 18 : 9, U = 0.2, crescent = (k: number, o: number, side: number) => { const t = turn - 2.1 + (4.2 * k) / m, r0 = 0.88, u = Math.cos(t - turn), w = Math.max(0.03, U * (0.5 + 0.9 * u)); return at(o)((r0 + side * w) * Math.cos(t), (r0 + side * w) * Math.sin(t)) }
    for (let k = 0; k < m; k++) {
      const f = [crescent(k, O - 0.05, 0), crescent(k + 1, O - 0.05, 0), crescent(k + 1, O - 0.05, 1), crescent(k, O - 0.05, 1)], b = [crescent(k, O - 0.15, 0), crescent(k + 1, O - 0.15, 0), crescent(k + 1, O - 0.15, 1), crescent(k, O - 0.15, 1)]
      poly(P.gold, f, OUT); poly(P.gold, b, mul(OUT, -1)); poly(P.gold, [f[2], f[3], b[3], b[2]], sub(f[2], gate(a, z, O - 0.05)))
      if (fine && Math.abs(k - m / 2 + 0.5) < 3) { const g = f.map((x, i) => add(mul(add(x, mul(sub(f[(i + 2) % 4], x), 0.12)), 1), mul(OUT, 0.02))); poly(P.red, g, OUT) }
      if (fine) bulb(P.gold, f[2], OUT, 0.045)
    }
  }
  sign(P, fine)
}

// ----------------------------------------------------------------- sign ----
/** The sign's letters as strokes, one unit high and wide, after photo 033: curled ends, small feet. */
function glyph(c: string, n: number): Pen {
  const p = new Pen(), foot = (x: number, w = 0.2) => p.moveTo([x - w, 0.07]).lineTo([x + w, 0.07]), cap = (x: number, w = 0.2) => p.moveTo([x - w, 0.94]).lineTo([x + w, 0.94])
  switch (c) {
    case 'L': cap(0.25); p.moveTo([0.25, 0.94]).lineTo([0.25, 0.07]); return p.moveTo([0.05, 0.07]).lineTo([0.75, 0.07]).lineTo([0.92, 0.32])
    case 'E': p.moveTo([0.9, 0.68]).cubicTo([0.9, 1], [0.45, 1.02], [0.08, 0.88], n); p.moveTo([0.25, 0.92]).lineTo([0.25, 0.07]); p.moveTo([0.25, 0.5]).lineTo([0.6, 0.5]); return p.moveTo([0.06, 0.07]).lineTo([0.78, 0.07]).lineTo([0.94, 0.33])
    case 'T': p.moveTo([0.03, 0.7]).cubicTo([0.1, 1.08], [0.6, 0.72], [0.98, 0.97], n); p.moveTo([0.5, 0.88]).lineTo([0.5, 0.07]); return foot(0.5)
    case 'I': cap(0.5, 0.4); p.moveTo([0.5, 0.94]).lineTo([0.5, 0.07]); return foot(0.5, 0.4)
    case "'": return p.moveTo([0.35, 1.02]).lineTo([0.65, 0.94]).lineTo([0.4, 0.72])
    case 'S': return p.moveTo([0.92, 0.94]).lineTo([0.8, 0.76]).cubicTo([0.6, 1.05], [0.12, 1.02], [0.16, 0.72], n).cubicTo([0.2, 0.46], [0.9, 0.58], [0.88, 0.28], n).cubicTo([0.86, -0.02], [0.12, -0.04], [0.1, 0.24], n).cubicTo([0.1, 0.42], [0.42, 0.42], [0.42, 0.25], Math.ceil(n / 2))
    case 'R': p.moveTo([0.04, 0.9]).cubicTo([0.5, 1.02], [0.9, 1], [0.86, 0.72], n).quadTo([0.82, 0.5], [0.45, 0.5], Math.ceil(n / 2)); p.moveTo([0.27, 0.92]).lineTo([0.27, 0.07]); foot(0.27); return p.moveTo([0.5, 0.5]).lineTo([0.75, 0.1]).lineTo([1, 0.07])
    case 'P': p.moveTo([0.04, 0.9]).cubicTo([0.5, 1.02], [0.96, 1], [0.9, 0.68], n).cubicTo([0.86, 0.42], [0.5, 0.4], [0.48, 0.58], Math.ceil(n / 2)); p.moveTo([0.27, 0.92]).lineTo([0.27, 0.07]); return foot(0.27)
    case 'A': cap(0.62, 0.16); p.moveTo([0.68, 0.94]).lineTo([0.8, 0.07]); foot(0.8); p.moveTo([0.66, 0.9]).cubicTo([0.55, 0.3], [0.4, 0.02], [0.08, 0.14], n); return p.moveTo([0.2, 0.42]).lineTo([0.74, 0.42])
    case 'U': cap(0.2, 0.18); cap(0.82, 0.18); return p.moveTo([0.2, 0.94]).lineTo([0.2, 0.34]).cubicTo([0.2, 0], [0.82, 0], [0.82, 0.34], n).lineTo([0.82, 0.94])
    case 'O': return p.circle([0.5, 0.5], 0.4, 0.45, n * 3)
    case 'N': p.moveTo([0.1, 0.94]).lineTo([0.32, 0.94]).lineTo([0.9, 0.07]); p.moveTo([0.32, 0.94]).lineTo([0.32, 0.3]).quadTo([0.28, 0.04], [0.04, 0.14], Math.ceil(n / 2)); p.moveTo([0.88, 0.07]).lineTo([0.88, 0.94]); return cap(0.86, 0.17)
    case 'Y': p.moveTo([0.04, 0.94]).lineTo([0.24, 0.92]).lineTo([0.5, 0.46]).lineTo([0.5, 0.07]); foot(0.5); return p.moveTo([0.5, 0.46]).cubicTo([0.6, 0.9], [0.85, 1.08], [0.95, 0.76], n)
    case 'X': cap(0.22, 0.17); cap(0.85, 0.14); p.moveTo([0.24, 0.94]).lineTo([0.84, 0.07]); foot(0.84, 0.16); return p.moveTo([0.84, 0.94]).lineTo([0.42, 0.24]).quadTo([0.3, 0.02], [0.06, 0.18], Math.ceil(n / 2))
    default: // The ampersand, taller than the letters.
      p.moveTo([0.58, 0.78]).cubicTo([0.62, 0.62], [0.98, 0.7], [0.88, 0.96], n).cubicTo([0.72, 1.32], [0.18, 1.2], [0.24, 0.84], n).quadTo([0.3, 0.62], [0.6, 0.6], Math.ceil(n / 2)).cubicTo([-0.08, 0.6], [-0.1, -0.16], [0.42, -0.14], n).cubicTo([0.86, -0.14], [0.86, 0.2], [0.76, 0.44], n)
      return p.moveTo([0.62, 0.46]).lineTo([1, 0.42])
  }
}
/** Each letter with its left and right edge in photo 033, in pixels. */
const LETTERS: [string, number, number][] = [
  ['L', 241, 271], ['E', 274, 307], ['T', 311, 341], ['I', 342, 356], ["'", 360, 372], ['S', 366, 400], ['T', 414, 450], ['R', 452, 489], ['E', 491, 528], ['A', 528, 570], ['S', 572, 609], ['U', 612, 649], ['R', 652, 692], ['E', 699, 739], ['&', 746, 806],
  ['T', 810, 849], ['O', 850, 891], ['N', 889, 936], ['Y', 940, 981], ["'", 980, 993], ['S', 990, 1027], ['E', 1051, 1096], ['X', 1099, 1149], ['P', 1151, 1195], ['R', 1199, 1247], ['E', 1251, 1298], ['S', 1301, 1341], ['S', 1346, 1389],
]
/** Pixels along the sign to metres along the gate: a parabola through the sign's ends and middle, which is the photo's perspective to a centimetre. */
const along = (x: number) => { const [a, b, c] = [241, 700, 1389], [p, q, r] = [-3.02, -0.2, 3.2]; return (p * (x - b) * (x - c)) / ((a - b) * (a - c)) + (q * (x - a) * (x - c)) / ((b - a) * (b - c)) + (r * (x - a) * (x - b)) / ((c - a) * (c - b)) }
function sign(P: Parts, fine: boolean) {
  const H = 0.27, face = 0.49
  for (const [c, x0, x1] of LETTERS) {
    const a = along(x0), w = along(x1) - a, pen = glyph(c, fine ? 6 : 2), paths = pen.paths.map((l) => l.map(([u, v]): P2 => [u * w, v * H])), place = (o: number) => (u: number, v: number, d: number) => gate(a + u, 4.63 + v, o + d)
    // Navy tin letters with a pale face of bulbs; the low model keeps only the navy.
    strokes(P.blue, paths, { width: fine ? 0.085 : 0.075, depth: fine ? 0.07 : 0.03, place: place(face), flat: !fine })
    if (fine) strokes(P.letters, paths, { width: 0.05, depth: 0.02, place: place(face + 0.07), flat: true })
  }
}

// --------------------------------------------------------------- output ----
const AQUA = finish('letis-cyan', 0x35a6c3), NAVY = finish('letis-blue', 0x265a8c), SHED = finish('letis-shed-blue', 0x3d68b0)
const COLOURS = {
  cyan: AQUA, water: finish('letis-water', 0x2f8f95, 0.4), falls: finish('letis-falls', 0x9dc3dc, 0.6), blue: NAVY, roof: finish('letis-teal-roof', 0x63b9ac), shed: SHED, white: PALETTE.trim,
  maroon: finish('letis-maroon', 0x7d4247), gold: finish('neon-letis-bulbs', 0xd8b25c), red: finish('neon-letis-wheels', 0xd8473a), letters: finish('neon-letis-letters', 0xc6ccd0), footing: finish('concrete', 0xc9c5bb),
}
// ---------------------------------------------------------------- boats ----
/** One boat, 3 m long. x forward, y left, z up from the bottom of the hull. */
function boat(): CarParts {
  const wood = new Part(), rim = new Part(), navy = new Part()
  // Stations from the stern: x, half width at the top and at the bottom, height of the rim.
  const S = [[-1.5, 0.52, 0.46, 0.86], [-1.05, 0.55, 0.48, 0.66], [0.35, 0.55, 0.48, 0.6], [1, 0.42, 0.34, 0.68], [1.5, 0.16, 0.1, 0.92]], T = 0.07, FLOOR = 0.2
  for (const s of [1, -1]) for (let i = 0; i + 1 < S.length; i++) {
    const [a, b] = [S[i], S[i + 1]], q = (k: number[], w: number, z: number): V3 => [k[0], s * w, z], n: V3 = [a[1] - b[1], s, -0.1]
    poly(wood, [q(a, a[2], 0), q(b, b[2], 0), q(b, b[1], b[3]), q(a, a[1], a[3])], n)
    poly(wood, [q(a, a[1] - T, a[3]), q(b, b[1] - T, b[3]), q(b, b[1] - T, FLOOR), q(a, a[1] - T, FLOOR)], mul(n, -1))
    // The rim stands a little proud of the planks.
    const r = (k: number[], w: number, z: number) => q(k, k[1] + w, k[3] + z)
    poly(rim, [r(a, 0.03, 0.05), r(b, 0.03, 0.05), r(b, -T, 0.05), r(a, -T, 0.05)], [0, 0, 1]); poly(rim, [r(a, 0.03, 0.05), r(b, 0.03, 0.05), r(b, 0.03, -0.06), r(a, 0.03, -0.06)], n)
  }
  for (let i = 0; i + 1 < S.length; i++) { const [a, b] = [S[i], S[i + 1]]; poly(wood, [[a[0], a[2], 0], [a[0], -a[2], 0], [b[0], -b[2], 0], [b[0], b[2], 0]], [0, 0, -1]); poly(wood, [[a[0], a[1], FLOOR], [a[0], -a[1], FLOOR], [b[0], -b[1], FLOOR], [b[0], b[1], FLOOR]], [0, 0, 1]) }
  // The square stern with its two dark posts, the stem, and the pennant at the bow.
  slab(wood, [-1.5, 0, 0.45], [0.04, 0, 0], [0, 0.5, 0], [0, 0, 0.45]); slab(rim, [-1.5, 0, 0.9], [0.07, 0, 0], [0, 0.55, 0], [0, 0, 0.05])
  for (const y of [-0.2, 0.2]) slab(navy, [-1.56, y, 0.42], [0.03, 0, 0], [0, 0.05, 0], [0, 0, 0.42], 'A')
  slab(wood, [1.5, 0, 0.5], [0.06, 0, 0], [0, 0.15, 0], [0, 0, 0.5])
  tube(navy, [[1.42, 0, 0.6], [1.42, 0, 1.55]], [0.025, 0.025], 3); poly(rim, [[1.42, 0, 1.54], [1.42, 0, 1.24], [1.08, 0, 1.36]], [0, 1, 0], true)
  for (const x of [-0.95, -0.2, 0.5]) { slab(navy, [x, 0, 0.36], [0.17, 0, 0], [0, 0.45, 0], [0, 0, 0.05], 'bB'); slab(navy, [x - 0.2, 0, 0.58], [0.04, 0, 0], [0, 0.45, 0], [-0.04, 0, 0.2], 'dbB') }
  return [{ part: wood, material: COLOURS.maroon }, { part: rim, material: COLOURS.white }, { part: navy, material: COLOURS.blue }]
}
/** `count` boats on one boat's clip, evenly spread over the loop. The blends stay the same: every boat keeps its own keys and only gains places on the lines between them. */
function fleet(run: GlbOptions & { report: string }, count: number): GlbOptions & { report: string } {
  const { times, channels, name } = run.animation!, L = times[times.length - 1], P = channels[0].values as V3[], Q = channels[1].values as Quat[]
  const at = (t: number): [V3, Quat] => {
    t = ((t % L) + L) % L
    const i = Math.max(0, times.findIndex((x) => x > t) - 1), k = (t - times[i]) / (times[i + 1] - times[i]), q = Q[i].map((v, j) => v * (1 - k) + Q[i + 1][j] * k), l = Math.hypot(...q)
    return [add(mul(P[i], 1 - k), mul(P[i + 1], k)), q.map((v) => v / l) as Quat]
  }
  const all = Array.from({ length: count }, (_, c) => times.map((t) => (((t - (c * L) / count) % L) + L) % L)).flat().sort((a, b) => a - b), keys = [0]
  for (const t of all) if (t - keys[keys.length - 1] > 0.01 && t < L - 0.01) keys.push(t)
  keys.push(L)
  const boats = Array.from({ length: count }, (_, c) => { const v = keys.map((t) => at(t + (c * L) / count)); for (let i = 1; i < v.length; i++) if (v[i][1].reduce((s, x, j) => s + x * v[i - 1][1][j], 0) < 0) v[i][1] = v[i][1].map((x) => -x) as Quat; return v })
  return {
    nodes: boats.map((v, c) => ({ name: `boat ${c + 1}`, parts: run.nodes![0].parts, translation: v[0][0], rotation: v[0][1] })),
    animation: { name, times: keys, channels: boats.flatMap((v, c) => [{ node: c, path: 'translation' as const, values: v.map((q) => q[0]) }, { node: c, path: 'rotation' as const, values: v.map((q) => q[1]) }]) },
    report: `${run.report}; ${count} boats on ${keys.length} keyframes`,
  }
}
/** The boats' way: the hull just in the water of the troughs, and over the ties between the rails in the pools. */
function afloat(F: Hang[]): Place[] {
  const pools = [[-14.6, -15.8, -18.9, -35.4], [19.2, 5, 23, -27.3]].map(([a, b, c, d]) => [F[near(F, a, b)].s, F[near(F, c, d)].s])
  const up = (s: number) => Math.max(...pools.map(([a, b]) => Math.max(0, Math.min(1, (s - a + 2) / 3, (b + 2 - s) / 3))))
  return F.map((f) => ({ p: add(off(f, 0, 0.12 + 0.32 * up(f.s)), [...SHIFT, 0]), t: f.t, up: f.up, s: f.s }))
}
/** The boats' pace: slow on the water, up both lifts, and gravity on both drops. */
function boats(F: Hang[]) {
  const s = (x: number, y: number, z = G) => F[near(F, x, y, z)].s, WATER = 1.8, CHAIN = 1.5
  const splash = s(-13.95, -14), second = s(-6.2, -5), top = s(0.1, 28.8, 12.2), drop = s(16, 28.8, 12), pool = s(19.2, 5)
  const ride = { start: 10, lift: s(-8, 27.4), crest: s(-11.95, 4.2, 7.4), brake: pool + 22, creep: WATER, chain: CHAIN, losses: [0.05, 0.02] as [number, number], dwell: 10,
    drives: [{ from: splash, to: splash + 16, speed: WATER }, { from: splash + 16, to: second, speed: WATER }, { from: second, to: second + 2, speed: CHAIN }, { from: second + 2, to: top, speed: CHAIN }, { from: top, to: drop, speed: WATER }, { from: pool, to: pool + 22, speed: WATER }] }
  return fleet(train(afloat(F), [boat()], ride, { pitch: 3, base: 2, off: 0.04, twist: 1.5, raise: LOW, name: 'boat' }), 3)
}
async function build(file: string, fine: boolean, tris: number, bytes: number, F: Hang[]) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  // The low model has room for six colours: its sheds and its maroon take the flume's navy, as the coaster's low model does with its teal.
  if (!fine) P.shed = P.maroon = P.blue
  troughs(P, F, fine); pools(P, fine); supports(P, F, fine); hoops(P, F, fine); tower(P, fine); buildings(P, fine); entrance(P, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).filter((k) => P[k].triangles && (fine || (k !== 'shed' && k !== 'maroon'))).map((k) => ({ part: P[k], material: COLOURS[k] }))
  for (const { part: { pos } } of parts) for (let i = 0; i < pos.length; i += 3) { pos[i] += SHIFT[0]; pos[i + 2] -= SHIFT[1] }
  raise(parts.map((q) => q.part), LOW)
  await save("Leti's Treasure", file, parts, tris, bytes, { height: 20.4 + LOW, trackLength: Math.round(F.length * F[1].s) }, fine ? boats(F) : undefined)
}
if (import.meta.main) {
  const F = hang(KEYS, { slow: [[-1, 1e9]], ease: 0, most: 0, lost: 0 })
  if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F))
  const T = F.length * F[1].s, steep = F.reduce((m, f) => Math.max(m, (Math.asin(-f.t[2]) * 180) / Math.PI), 0), bend = F.reduce((m, f, i) => { const g = F[(i + 1) % F.length], b = (Math.acos(Math.min(1, dot(f.t, g.t))) * 180) / Math.PI / F[1].s; return b > m[0] ? [b, i] : m }, [0, 0])
  console.log(`trough ${T.toFixed(0)} m, top ${Math.max(...F.map((f) => f.p[2])).toFixed(1)} m, lowest ${Math.min(...F.map((f) => f.p[2])).toFixed(2)}, steepest ${steep.toFixed(0)} deg, tightest bend ${bend[0].toFixed(0)} deg/m at ${F[bend[1]].p.map((v) => v.toFixed(1))}; ${sections(F, 10, 6).length} sections`)
  await build('nyc-letis-treasure.glb', false, 5000, 250_000, F)
  await build('nyc-letis-treasure.detail.glb', true, 40_000, 1_500_000, F)
}
