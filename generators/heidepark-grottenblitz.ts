/**
 * Grottenblitz, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-grottenblitz.ts
 * Writes models/heidepark-grottenblitz.glb and its .detail.glb.
 *
 * Mack powered coaster of 1985 (first "Mountain-Train", then
 * "Mountain-Blitz"): an alpine station, two low loops outside, and a lap
 * through the grotto, a round hall behind artificial cliffs with two rock
 * peaks on its roof. The hall has a chalet, a timber entrance house and two
 * more roofs built against it, and a stone viaduct brings the track out to
 * the station: one connected structure, so one model. The dragon boat ride
 * "Drachengrotte" (2016, the former canal ride) shares the hall.
 *
 * Track helpers come from ./heidepark-indy-blitz.ts and ./heidepark-krake.ts.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR; height 0 is 70.0 m NHN, just under
 * the lowest ground in the eastern loop. Points are in park x, y and m NHN.
 *
 * Sources
 * - OpenStreetMap (ODbL): track way/283786859, way/1005911467 (in the hall),
 *   way/1005911468, way/279432561; station way/129229968; hall and the
 *   houses against it way/129229950. OSM's layer tags have the crossing beside
 *   the station the wrong way up: the height model shows the track from the
 *   east loop on top (76 m) and the one into the hall below (72.4 m).
 * - LGLN (2017), DOM1 and DGM1, 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : all roofs, rim, peaks, rails.
 * - LGLN (2026 and 2024), DOP20 aerials, CC BY 4.0: the plan today, and the
 *   red-brown roofs that have replaced the grey shingles of 2011.
 * - Published (de.wikipedia.org, "Heide Park Resort", ride table): 6 m high,
 *   370 m long.
 *
 * Length: the model's track is 301 m. OSM's four ways add up to 300 m (194 m,
 * 19 m and 10 m outside, 77 m in the hall), so all the mapped track is here,
 * and the part outside follows the height model. The other 70 m of the
 * published 370 m is unexplained. If it exists it must be under the hall's
 * roof, where OSM draws one plain lap that no aerial or photo can check.
 *
 * Photos (Wikimedia Commons)
 * - "Heide Park Resort , Soltau. - panoramio (42).jpg", "(43)", "(57)",
 *   "(58)", "(65)", Sami The Jaguar, CC BY 3.0, 2011, from the tower to the
 *   west: cliffs, peaks, cap, chalet, entrance house, viaduct.
 * - "Grottenblitz.JPG", Christophe95, CC BY-SA 3.0, 2013: inside the station,
 *   its clerestory, arched trusses, half-timbering, track.
 *
 * Estimated: the lap inside the hall (OSM, not drawn), trestle places, the
 * station's outside walls, the fronts of the two eastern roofs, which no
 * photo shows. Any dragon theming added outside since 2016 is not
 * photographed under an open licence and is not modelled.
 * Left out: ivy, trees, paths, the footbridge and terraces west of
 * the hall, the monorail that passes over.
 *
 * Clearance (estimated): The opening in the cliff where the track leaves the hall.
 *
 * The close-up model moves (STYLE.md, "Animation"): the train, a little steam engine with a
 * row under its cab roof and nine open cars of two rows of two (38 seats, as published), makes
 * the ride's two laps in a loop of about 95 s, empty. Motors drive it all the way, so its pace
 * is set, not reckoned: 21 to 34 km/h (45 km/h published, which the bends drawn here would not
 * bear). In the hall it is out of sight, in a dark passage from the open arch
 * of the tunnel house to the way out through the cliff; low, the arch is a dark panel. Frame 0 has it standing in the station. The engine's
 * front, its colours and the cars' battened sides are from "Grottenblitz.JPG", 2013; its
 * length, wheels and boiler behind the front and the cars' seats are estimated.
 */
import { add, bore, clearOf, dot, mul, poly, slab, terrain, toLonLat, tube, unit, walls, type P2 } from './heidepark-krake'
import { lowTrack, pipeTrack, spline, trackLength } from './heidepark-indy-blitz'
import { Part, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { train, type CarParts, type Place } from './coaster-train'

const D = 70.0, ANCHOR: P2 = [172, -182]
/** DGM1, m NHN, rows south to north. */
const gnd = terrain({ x0: 125, y0: -215, step: 10, base: 0, rows: [
  [71.6, 71.6, 71.7, 72.3, 74.1, 72.5, 70.9, 70.8, 70.6, 70.4, 70.3],
  [72.6, 73.8, 72.7, 73.8, 74.0, 74.8, 71.4, 71.0, 70.8, 70.6, 70.4],
  [73.4, 72.6, 72.3, 72.6, 72.4, 72.2, 71.0, 71.3, 71.1, 71.0, 70.6],
  [72.9, 71.4, 71.4, 71.1, 70.9, 70.8, 70.5, 72.9, 71.4, 71.4, 71.0],
  [71.5, 70.5, 71.9, 72.1, 71.8, 70.4, 70.0, 72.3, 71.7, 71.6, 71.5],
  [70.5, 72.7, 72.0, 72.5, 72.6, 70.7, 70.7, 72.8, 71.5, 70.9, 71.7],
  [70.5, 72.3, 71.8, 71.3, 71.0, 71.1, 71.1, 72.2, 71.0, 71.2, 71.3],
  [70.7, 72.3, 71.8, 73.3, 71.1, 71.4, 71.4, 71.3, 71.3, 71.8, 71.7],
] })
/** Rail heights, in the direction of travel. The first eight points are the hidden lap in the hall. */
const RIDE: V3[] = [
  [165, -176, 72.2], [163, -183, 72.2], [164.6, -192, 72.3], [160, -202, 72.6], [149, -206.4, 73.2], [138.5, -201.5, 73.9], [134.8, -191.5, 74.4], [135.2, -182, 74.8],
  // stone viaduct to the station
  [136.6, -175.5, 75.0], [139.8, -170, 75.0], [144.4, -165.2, 75.0], [149.5, -161.2, 74.7], [155.5, -158.7, 74.2], [163, -157.8, 73.8], [172, -157.6, 73.6], [182, -157.5, 73.6], [193, -157.3, 73.6], [203.5, -157.2, 73.6],
  // east loop, then over the lower track and down round the south loop
  [209.4, -158, 73.7], [213.8, -160.8, 73.8], [215.8, -165.4, 74.0], [214.8, -170.2, 74.1], [211.3, -173.6, 74.3], [206, -174.8, 74.8], [200, -172.5, 75.3], [193, -168.7, 75.7], [186.5, -165.9, 75.9], [180.4, -165.4, 75.7], [175.6, -167.8, 75.3], [173.2, -172.4, 74.9], [172.8, -178, 74.6], [175, -183.2, 74.2], [180.4, -186.4, 73.9], [186.8, -185.4, 73.5], [191.6, -181, 73.0], [193.2, -175, 72.6], [191.4, -169.4, 72.3], [187.6, -165.5, 72.2], [182.6, -163.6, 72.2], [177, -163.6, 72.2], [172.4, -165.6, 72.2], [168.2, -169.6, 72.2],
]
const ROOF = finish('shingle-brown', 0x95837b), GREY = finish('hall-grey', 0x868d8c), ROCK = finish('grotto-rock', 0xb9b6ad), TIMBER = finish('timber-brown', 0x65503f), WHITE = finish('chalet-white', 0xe9e5da), WINDOW = finish('window-dark', 0x59626a)

/** Hall: centre, and by bearing (degrees from east) the roof's edge, the cliff's crest and its foot's reach. */
const H: P2 = [150, -189]
const RIM: [number, number, number][] = [
  [0, 21.3, 82.9], [15, 21.6, 82.6], [30, 20.2, 82.2], [45, 18, 82.4], [58, 15.5, 85.0], [68, 15.2, 85.8], [78, 17, 84.4], [90, 16.8, 82], [105, 16.5, 82], [120, 16.8, 82], [130, 18.6, 83.4], [140, 18.6, 83.7], [150, 17.4, 83.0], [165, 17.6, 83.4], [180, 20.3, 82.6], [195, 20.3, 82.6], [210, 20.3, 83.1], [225, 21, 84.6], [240, 20.8, 82.8], [255, 21.2, 83], [270, 21.2, 83.2], [285, 21.3, 83.6], [300, 21.6, 82.9], [315, 21.3, 82.1], [330, 21, 82.1], [345, 21.2, 82.4],
]
const rnd = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) }

function build(fine: boolean) {
  const P = { roof: new Part(), grey: new Part(), rock: new Part(), timber: new Part(), white: new Part(), window: new Part() }
  const M = (x: number, y: number, z: number): V3 => [x - ANCHOR[0], y - ANCHOR[1], z - D]
  const g = (x: number, y: number) => gnd(x, y) - D
  const tri = (p: Part, a: V3, b: V3, c: V3, o: V3) => poly(p, [a, b, c], o)

  // ---- track, but for the lap inside the hall
  const F = spline(RIDE.map((q) => M(...q)), 0.5, 14, 1.4)
  const near = (q: V3) => F.reduce((m, f, i) => (Math.hypot(...sub(f.p, q)) < Math.hypot(...sub(F[m].p, q)) ? i : m), 0)
  const out0 = near(M(135.4, -181, 74.8)), end = near(M(166.4, -172.4, 72.2)), seen = F.slice(out0, end < out0 ? F.length : end)
  if (fine) {
    console.log(`Grottenblitz: track ${trackLength(F).toFixed(0)} m with the lap in the hall, ${(seen.length * 0.5).toFixed(0)} m outside`)
    pipeTrack(P.grey, seen, { gauge: 1.0, r: 0.1, tie: 999, dip: 0, open: true })
    let d = 0
    for (let i = 1; i < seen.length; i++) { d += Math.hypot(...sub(seen[i].p, seen[i - 1].p)); if (d < 1.1) continue; d = 0; const f = seen[i]; slab(P.timber, add(f.p, mul(f.up, -0.3)), mul(f.left, 0.85), mul(f.t, 0.13), mul(f.up, 0.1)) }
  } else lowTrack(P.grey, seen, 0.75, 0.35, 11, true)
  // Timber trestles, where the track is not on the viaduct or in the station.
  const free = clearOf(seen, { hw: 0.6, hi: 1.6, w: 1.5, depth: 0.45 })
  let d = 0
  for (let i = 1; i < seen.length; i++) {
    d += Math.hypot(...sub(seen[i].p, seen[i - 1].p)); if (d < 4) continue; d = 0
    const f = seen[i], x = f.p[0] + ANCHOR[0], y = f.p[1] + ANCHOR[1]; if (x < 156 && y > -181) continue
    const h = unit([f.left[0], f.left[1], 0]), z = f.p[2] - 0.45, gr = Math.min(g(x, y), z - 0.4)
    // The upper track's posts straddle the lower one, under a wider head.
    const post = (s: number): V3[] => [[f.p[0] + h[0] * s * 1.2, f.p[1] + h[1] * s * 1.2, Math.max(0, gr - 0.5)], [f.p[0] + h[0] * s, f.p[1] + h[1] * s, z]]
    const [l, r] = [1, -1].map((s) => [0.95, 1.3, 1.7, 2.1, 2.5, 3].map((w) => s * w).find((w) => free(post(w), 0.16, i, 4)))
    if (l === undefined || r === undefined) { if (fine) console.log('no clear footing at', x.toFixed(1), y.toFixed(1)); d = 3.5; continue }
    slab(P.timber, add([f.p[0], f.p[1], z], mul(h, (l + r) / 2)), mul(h, (l - r) / 2 + 0.2), mul(unit([f.t[0], f.t[1], 0]), 0.14), [0, 0, 0.14])
    for (const s of [l, r]) tube(P.timber, post(s), [0.16, 0.16], fine ? 6 : 4)
    if (fine && z - gr > 1.6 && l - r < 2) slab(P.timber, [f.p[0], f.p[1], (z + gr) / 2], mul(h, 1.05), mul(unit([f.t[0], f.t[1], 0]), 0.06), [0, 0, 0.1])
  }

  // ---- stone viaduct from the hall to the trees before the station
  {
    const K = seen.filter((f) => { const x = f.p[0] + ANCHOR[0], y = f.p[1] + ANCHOR[1]; return x < 156 && y > -176.5 }).filter((_, i, a) => i % 6 === 0 || i === a.length - 1)
    const e = (f: (typeof K)[0], s: number, z: number): V3 => { const h = unit([f.left[0], f.left[1], 0]); return [f.p[0] + h[0] * s, f.p[1] + h[1] * s, z] }
    for (const [f, h, s] of [[K[0], K[1], 1], [K[K.length - 1], K[K.length - 2], 1]] as const) { const z = Math.max(0, g(f.p[0] + ANCHOR[0], f.p[1] + ANCHOR[1]) - 0.8), t = f.p[2] - 0.45; poly(P.rock, [e(f, 1.7, z), e(f, -1.7, z), e(f, -1.7, t), e(f, 1.7, t)], mul(sub(f.p, h.p), s)) } // its two ends
    K.slice(1).forEach((b, i) => {
      const a = K[i], ga = Math.max(0, g(a.p[0] + ANCHOR[0], a.p[1] + ANCHOR[1]) - 0.8), gb = Math.max(0, g(b.p[0] + ANCHOR[0], b.p[1] + ANCHOR[1]) - 0.8), za = a.p[2] - 0.45, zb = b.p[2] - 0.45, o = unit([a.left[0], a.left[1], 0])
      poly(P.rock, [e(a, 1.7, za), e(a, -1.7, za), e(b, -1.7, zb), e(b, 1.7, zb)], [0, 0, 1])
      for (const s of [1, -1]) {
        poly(P.rock, [e(a, s * 1.7, ga), e(b, s * 1.7, gb), e(b, s * 1.7, zb), e(a, s * 1.7, za)], mul(o, s))
        // Balustrade: posts and a rail.
        const m = mul(add(e(a, s * 1.6, za + 0.95), e(b, s * 1.6, zb + 0.95)), 0.5), t = mul(sub(e(b, s * 1.6, zb), e(a, s * 1.6, za)), 0.5)
        slab(P.rock, m, t, mul(o, 0.13), [0, 0, 0.12]); slab(P.rock, e(a, s * 1.6, za + 0.6), mul(unit(t), 0.22), mul(o, 0.2), [0, 0, 0.6], 'd')
        if (fine) slab(P.rock, add(m, [0, 0, -0.5]), t, mul(o, 0.08), [0, 0, 0.09])
        // Every other bay is an arch, dark in the shade.
        if (i % 2 === 0) { const c = mul(add(e(a, s * 1.74, 0), e(b, s * 1.74, 0)), 0.5), top = Math.min(za, zb) - 0.6, w = 0.95, q: V3[] = []; const lo = (ga + gb) / 2 + 0.5; if (top - lo > 1) { q.push(add(c, add(mul(unit(t), -w), [0, 0, lo])), add(c, add(mul(unit(t), w), [0, 0, lo]))); const n = fine ? 8 : 4; for (let k = 0; k <= n; k++) q.push(add(c, add(mul(unit(t), w * Math.cos((k / n) * Math.PI)), [0, 0, top - w + w * Math.sin((k / n) * Math.PI)]))); poly(P.timber, q, mul(o, s)) } }
      }
    })
  }

  // ---- the hall: a shallow round roof inside a ring of cliffs
  {
    const N = fine ? 72 : 28, at = (deg: number, k: 1 | 2) => { const a = ((deg % 360) + 360) % 360; let i = RIM.length - 1; while (i > 0 && RIM[i][0] > a) i--; const p = RIM[i], q = RIM[(i + 1) % RIM.length], w = ((q[0] || 360) - p[0]), u = (a - p[0]) / w; return p[k] + (q[k] - p[k]) * u }
    const ring = (i: number) => { const j = i % N, deg = (j / N) * 360, a = (deg * Math.PI) / 180, r = at(deg, 1), c = [Math.cos(a), Math.sin(a)]
      const pt = (R: number, z: number): V3 => M(H[0] + c[0] * R, H[1] + c[1] * R, z), zc = at(deg, 2) + (rnd(j) - 0.5) * 1.1, out = r + 1.9 + rnd(j + 50) * 1.1, G = g(H[0] + c[0] * out, H[1] + c[1] * out) + D
      return { deg, in: pt(r, 81.75), lip: pt(r + 0.2 + rnd(j + 9) * 0.5, zc - 0.5), top: pt(r + 0.9 + rnd(j + 20) * 0.7, zc), sh: pt(r + 1.5 + rnd(j + 30) * 0.8, zc - 2.2 - rnd(j + 40) * 1.8), mid: pt(out - rnd(j + 60) * 0.9, G + 2.5 + rnd(j + 70) * 2.5), foot: pt(out + 0.3, Math.max(D, G - 0.8)), c: [c[0], c[1], 0] as V3 } }
    for (let i = 0; i < N; i++) {
      const a = ring(i), b = ring(i + 1), o = add(a.c, [0, 0, 0.5])
      tri(P.grey, M(H[0], H[1], 83.35), a.in, b.in, [0, 0, 1])
      const inn: V3 = [0, 0, 1]
      tri(P.rock, a.in, b.in, b.lip, inn); tri(P.rock, a.in, b.lip, a.lip, inn); tri(P.rock, a.lip, b.lip, b.top, [0, 0, 1]); tri(P.rock, a.lip, b.top, a.top, [0, 0, 1])
      for (const [p, q] of [['top', 'sh'], ['sh', 'mid'], ['mid', 'foot']] as const) { if (i % 2) { tri(P.rock, a[p], b[p], b[q], o); tri(P.rock, a[p], b[q], a[q], o) } else { tri(P.rock, a[p], b[p], a[q], o); tri(P.rock, b[p], b[q], a[q], o) } }
      if (fine && i % 2 === 0) { const s = M(H[0] + (a.in[0] + ANCHOR[0] - H[0]) * 0.2, H[1] + (a.in[1] + ANCHOR[1] - H[1]) * 0.2, 83.1); slab(P.grey, mul(add(s, a.in), 0.5), mul(sub(a.in, s), 0.5), mul([-a.c[1], a.c[0], 0], 0.07), [0, 0, 0.07], 'aAd') }
    }
    // The way out through the cliff, on to the viaduct.
    const way = seen.filter((_, i) => i <= 22 && i % 5 === 1)
    bore([P.rock], P.rock, P.timber, way, [[-1.75, -0.5], [1.75, -0.5], [1.75, 1.5], [0.9, 2.3], [-0.9, 2.3], [-1.75, 1.5]], 0.45)
    // The shingled cap at the middle.
    const n = fine ? 20 : 10
    for (let i = 0; i < n; i++) { const p = (r: number, k: number, z: number) => M(H[0] + Math.cos((k / n) * 2 * Math.PI) * r, H[1] + Math.sin((k / n) * 2 * Math.PI) * r, z), o: V3 = [Math.cos(((i + 0.5) / n) * 2 * Math.PI), Math.sin(((i + 0.5) / n) * 2 * Math.PI), 0]
      tri(P.roof, p(3.4, i, 84.3), p(3.4, i + 1, 84.3), M(H[0], H[1], 85.6), [0, 0, 1]); poly(P.timber, [p(2.8, i, 82.9), p(2.8, i + 1, 82.9), p(2.8, i + 1, 84.3), p(2.8, i, 84.3)], o); poly(P.timber, [p(3.4, i, 84.3), p(3.4, i + 1, 84.3), p(2.8, i + 1, 84.3), p(2.8, i, 84.3)], [0, 0, -1]) }
    // Two rock peaks.
    for (const [x, y, r, z, seed] of [[142.8, -192.6, 3.1, 87.6, 3], [155.6, -198, 4.0, 89.3, 8]]) {
      const n = fine ? 14 : 8, L = fine ? 5 : 4, p = (l: number, k: number): V3 => { const u = l / L, j = k % n, a = ((j + 0.35 * rnd(seed + l)) / n) * 2 * Math.PI, R = r * (1 - u * 0.86) * (0.8 + 0.4 * rnd(seed * 31 + l * 17 + j)); return M(x + Math.cos(a) * R + u * 0.4, y + Math.sin(a) * R, 82.3 + (z - 82.3) * (l === 0 ? 0 : u + (rnd(seed * 7 + l * 13 + j) - 0.6) * 0.16)) }
      for (let l = 0; l < L; l++) for (let k = 0; k < n; k++) { const m = ((k + 0.5) / n) * 2 * Math.PI, o: V3 = [Math.cos(m), Math.sin(m), 0.4]; tri(P.rock, p(l, k), p(l, k + 1), p(l + 1, k + 1), o); tri(P.rock, p(l, k), p(l + 1, k + 1), p(l + 1, k), o) }
      for (let k = 0; k < n; k++) tri(P.rock, p(L, k), p(L, k + 1), M(x + 0.4, y, z + 0.25), [0, 0, 1])
    }
  }

  /** A roof plane with a dark edge; `up` faces only. */
  const plane = (q: V3[]) => { const T: V3 = [0, 0, 0.28], c = mul(q.reduce(add), 1 / q.length); poly(P.roof, q.map((x) => add(x, T)), [0, 0, 1]); poly(P.timber, q, [0, 0, -1]); q.forEach((a, i) => { const b = q[(i + 1) % q.length], m = sub(mul(add(a, b), 0.5), c), t = sub(b, a), o: V3 = [t[1], -t[0], 0]; poly(P.timber, [a, b, add(b, T), add(a, T)], o[0] * m[0] + o[1] * m[1] > 0 ? o : mul(o, -1)) }) }
  /** A gabled house: corner, axis along the ridge, length, width, eaves and ridge; walls down into the ground. */
  const house = (c: P2, dir: P2, L: number, B: number, z: { eave: number; ridge: number; base: number }, o: { over: number; wall: Part; gable: Part }) => {
    const a = unit([dir[0], dir[1], 0]), b: V3 = [-a[1], a[0], 0], Q = (u: number, v: number, h: number): V3 => add(M(c[0], c[1], h), add(mul(a, u), mul(b, v)))
    const k = (z.ridge - z.eave) / (B / 2), e = z.eave - k * o.over
    plane([Q(-o.over, -o.over, e), Q(L + o.over, -o.over, e), Q(L + o.over, B / 2, z.ridge), Q(-o.over, B / 2, z.ridge)]); plane([Q(-o.over, B + o.over, e), Q(L + o.over, B + o.over, e), Q(L + o.over, B / 2, z.ridge), Q(-o.over, B / 2, z.ridge)])
    walls(o.wall, [Q(0, 0, 0), Q(L, 0, 0), Q(L, B, 0), Q(0, B, 0)].map((q) => [q[0], q[1]] as P2), Math.max(0, z.base - D), z.eave - D)
    for (const [u, s] of [[0, -1], [L, 1]]) tri(o.gable, Q(u, 0, z.eave), Q(u, B, z.eave), Q(u, B / 2, z.ridge), mul(a, s))
    return { Q, a, b }
  }
  const pane = (p: Part, c: V3, t: V3, o: V3, w: number, h: number, d = 0.06) => slab(p, add(c, mul(o, d / 2)), mul(t, w / 2), mul(o, d), [0, 0, h / 2])

  // ---- chalet on the north-west: white storeys, brown balconies, boarded gable
  {
    const L = 11.6, B = 11, z = { eave: 82.2, ridge: 85.2, base: 71 }
    // `house` counts its width to the left of the ridge's direction, so it is laid out from the south end.
    house([155.21, -176.96], [-0.415, 0.91], L, B, z, { over: 0.8, wall: P.white, gable: P.timber })
  }
  return { P, M, house, pane, plane, g, tri, F, seen }
}

/** The houses, kept apart from the hall so each can be read on its own. */
function houses(k: ReturnType<typeof build>, fine: boolean) {
  const { P, M, house, pane, plane, g, tri, F, seen } = k
  // Chalet front (north-north-west gable): bands of balcony and shuttered windows.
  {
    const a = unit([0.415, -0.91, 0]), b: V3 = [-a[1], a[0], 0], c = M(140.39, -170.97, 0), F = (v: number, z: number, d = 0): V3 => add([c[0], c[1], z - D], add(mul(b, v), mul(a, -d))), o = mul(a, -1)
    for (const z of [75.6, 78.8]) { const v0 = z < 76 ? 2.4 : 0.2, vm = (v0 + 10.8) / 2, vh = (10.8 - v0) / 2; slab(P.timber, F(vm, z, 0.45), mul(b, vh), mul(a, 0.45), [0, 0, 0.12]); slab(P.timber, F(vm, z + 0.75, 0.85), mul(b, vh), mul(a, 0.06), [0, 0, fine ? 0.1 : 0.45]); if (fine) for (let v = v0 + 0.2; v < 10.8; v += 0.45) slab(P.timber, F(v, z + 0.4, 0.85), mul(b, 0.13), mul(a, 0.03), [0, 0, 0.36]) }
    for (const z of [73.6, 77.3, 80.5]) for (const v of [1.7, 4.2, 6.8, 9.3]) { pane(P.window, F(v, z), b, o, 1.1, 1.4); if (fine) for (const s of [-0.85, 0.85]) pane(P.timber, F(v + s, z), b, o, 0.5, 1.5, 0.1) }
    slab(P.timber, F(5.5, 82.1, 0.05), mul(b, 5.55), mul(a, 0.1), [0, 0, 0.2])
    for (const v of [4.4, 5.5, 6.6]) pane(P.white, F(v, 83.1), b, o, 0.55, 0.9)
    // The flank towards the path, and the chimney with its little red-brown roof.
    const w0 = F(0, 0), west = mul(b, -1), q = (u: number, z: number, d = 0): V3 => add([w0[0], w0[1], z - D], add(mul(a, u), mul(west, d)))
    for (const z of [77.3, 80.5]) for (const u of [1.8, 4.4]) { pane(P.window, q(u, z), a, west, 1.1, 1.4); if (fine) for (const s of [-0.85, 0.85]) pane(P.timber, q(u + s, z), a, west, 0.5, 1.5, 0.1) }
    slab(P.timber, q(4, 79, 0.05), mul(a, 4), mul(b, 0.1), [0, 0, 0.35])
    const ch = add(F(3.4, 84.6), mul(a, 3)); slab(P.white, ch, mul(a, 0.45), mul(b, 0.45), [0, 0, 0.9]); slab(P.roof, add(ch, [0, 0, 1.05]), mul(a, 0.75), mul(b, 0.75), [0, 0, 0.12])
  }
  // Entrance house on the west: a big hipped roof with a prow over the arched door.
  {
    const R1 = M(126.4, -188.2, 84.7), R2 = M(131.6, -187.6, 84.3), P1 = M(122.4, -181, 80), P2_ = M(132.2, -180.4, 77.4), P3 = M(119.9, -188.8, 80.3), P4 = M(122.9, -196.5, 76.9), P5 = M(131.5, -199.6, 77.6)
    plane([P1, P3, R1]); plane([P3, P4, R1]); plane([P2_, P1, R1, R2]); plane([P4, P5, R2, R1])
    poly(P.timber, [P2_, P5, add(R2, [0, 0, 0.1])], [1, 0, 0]) // closed against the hall
    const W: P2[] = [[123.6, -182.4], [121.4, -188.7], [124.2, -195.4], [132, -198], [134, -183]], m = W.map(([x, y]) => { const q = M(x, y, 0); return [q[0], q[1]] as P2 }), base = g(122, -190)
    walls(P.timber, m, Math.max(0, base - 1.2), [79.7, 80.6, 77.4, 77.6, 78.6].map((z) => z - D))
    // Stone foot, gallery, arched gate and side door on the front (west-south-west) wall.
    walls(P.rock, [[123.5, -182.3], [121.2, -188.7], [124.1, -195.6], [132.15, -198.25], [134.15, -182.85]].map(([x, y]) => { const q = M(x, y, 0); return [q[0], q[1]] as P2 }), Math.max(0, base - 1.2), base + 0.9)
    const a = M(121.4, -188.7, 0), b = M(124.2, -195.4, 0), t = unit([b[0] - a[0], b[1] - a[1], 0]), o: V3 = [t[1], -t[0], 0].map((v) => v * (t[1] * -1 > 0 ? -1 : 1)) as V3, out: V3 = o[0] > 0 ? mul(o, -1) : o
    const Q = (u: number, z: number, d = 0): V3 => [a[0] + t[0] * u + out[0] * d, a[1] + t[1] * u + out[1] * d, z]
    const n = fine ? 10 : 5, q: V3[] = [Q(2.4, base, 0.2), Q(5.4, base, 0.2)]
    for (let i = 0; i <= n; i++) q.push(Q(3.9 + 1.5 * Math.cos((i / n) * Math.PI), base + 1.7 + 1.5 * Math.sin((i / n) * Math.PI), 0.2))
    poly(P.window, q, out)
    slab(P.timber, Q(3.6, base + 3.7, 0.6), mul(t, 3.4), mul(out, 0.6), [0, 0, 0.12]); slab(P.roof, Q(3.6, base + 4.6, 1.15), mul(t, 3.4), mul(out, 0.06), [0, 0, 0.09])
    const a2 = M(123.6, -182.4, 0), t2 = unit(sub([a[0], a[1], 0], [a2[0], a2[1], 0])), o2: V3 = [t2[1], -t2[0], 0], out2 = o2[0] > 0 ? mul(o2, -1) : o2, Q2 = (u: number, z: number, d = 0): V3 => [a2[0] + t2[0] * u + out2[0] * d, a2[1] + t2[1] * u + out2[1] * d, z]
    for (const u of [1.8, 4.6]) pane(P.window, Q2(u, base + 1.6, 0.05), t2, out2, 1.2, 1.6, 0.1)
    slab(P.timber, Q2(3.3, base + 3.7, 0.6), mul(t2, 3.2), mul(out2, 0.6), [0, 0, 0.12]); slab(P.roof, Q2(3.3, base + 4.6, 1.15), mul(t2, 3.2), mul(out2, 0.06), [0, 0, 0.09])
    if (fine) { for (let u = 0.3; u < 7; u += 0.5) slab(P.roof, Q(u, base + 4.15, 1.15), mul(t, 0.05), mul(out, 0.04), [0, 0, 0.4]); for (let u = 0.2; u < 6.5; u += 0.5) slab(P.roof, Q2(u, base + 4.15, 1.15), mul(t2, 0.05), mul(out2, 0.04), [0, 0, 0.4]); for (const u of [0.2, 2.2, 5.6, 7]) slab(P.roof, Q(u, base + 1.9, 0.12), mul(t, 0.14), mul(out, 0.1), [0, 0, 1.8]) }
    slab(P.rock, add(R1, [0.2, 0, 0.45]), [0.3, 0, 0], [0, 0.3, 0], [0, 0, 0.5])
  }
  // House over the tunnel mouth, north-east: ridge across, the track goes in under its north side.
  {
    const boards = fine ? new Part() : P.timber, stone = fine ? new Part() : P.rock
    house([160.1, -168.3], [-0.33, -0.944], 6.4, 13, { eave: 78, ridge: 80.4, base: 70.2 }, { over: 0.6, wall: boards, gable: P.timber })
    const c = M(168, -170.9, 0), t = unit([0.944, -0.33, 0]), o: V3 = [0.33, 0.944, 0], n = fine ? 10 : 5, q: V3[] = [], z0 = g(168, -169)
    q.push(add([c[0], c[1], z0], mul(t, -1.6)), add([c[0], c[1], z0], mul(t, 1.6)))
    for (let i = 0; i <= n; i++) q.push(add([c[0], c[1], 74.0 - D + 1.6 * Math.sin((i / n) * Math.PI)], mul(t, 1.6 * Math.cos((i / n) * Math.PI))))
    // Dark timber in a stone surround: not `window-dark`, which would light the tunnel at night.
    poly(stone, [[-2.5, z0], [2.5, z0], [2.5, 76.2 - D], [-2.5, 76.2 - D]].map(([u, z]) => add([c[0], c[1], z], add(mul(t, u), mul(o, 0.08)))), o)
    if (!fine) poly(P.timber, q.map((x) => add(x, mul(o, 0.14))), o)
    else {
      // The train runs in through an open arch; a dark passage takes it round the hidden lap to the way out on to the viaduct.
      // Seen by the train, the arch's `t` is on its left or its right.
      const LEFT = dot(F[F.length - 1].left, t) > 0 ? 1 : -1, none = new Part(), rail = 72.2 - D, arch = q.map((x): P2 => [dot(sub(x, c), t), x[2] - rail])
      bore([boards, stone], none, none, [0.4, -0.6].map((d) => ({ p: add([c[0], c[1], rail], mul(o, d)), left: t })), arch, 0)
      // The lap from where it is well behind the wall, in thin slices round the bends.
      const lap = [...F.slice(F.length - 40).filter((f) => dot(sub(f.p, c), o) < -2.2), ...F.slice(0, F.indexOf(seen[1]) + 2)].filter((_, i, a) => i % 6 === 0 || i === a.length - 1)
      bore([P.rock, boards], none, none, lap, [[-1.9, -0.55], [1.9, -0.55], [1.9, 0.9], [1.3, 2.1], [0, 2.5], [-1.3, 2.1], [-1.9, 0.9]], 0)
      const rings = [q.map((x) => add(x, mul(o, 0.08))), ...lap.map((f) => { const l = unit([f.left[0], f.left[1], 0]); return arch.map(([u], i) => { const a = i < 2 ? 0 : ((i - 2) / n) * Math.PI; return add(f.p, add(mul(l, LEFT * (u / 1.6) * 1.9), [0, 0, i < 2 ? -0.55 : 0.9 + 1.6 * Math.sin(a)])) }) })]
      for (let i = 0; i + 1 < rings.length; i++) { const A = rings[i], B = rings[i + 1], m = mul([...A, ...B].reduce(add), 0.5 / A.length); A.forEach((a, k) => { const e = (k + 1) % A.length, inn = sub(m, mul(add(add(a, A[e]), add(B[k], B[e])), 0.25)); poly(P.timber, [a, A[e], B[e]], inn); poly(P.timber, [a, B[e], B[k]], inn) }) }
      for (const [to, from] of [[P.timber, boards], [P.rock, stone]]) { to.pos.push(...from.pos); to.nrm.push(...from.nrm); to.uv.push(...from.uv) }
    }
    for (const u of [-9, -5.6]) pane(P.white, add([c[0], c[1], 75.6 - D], add(mul(t, u + 1), mul(o, 0.08))), t, o, 2.2, 2.4)
  }
  // Long roof on the south-east.
  {
    const S = [M(163, -212.6, 77.7), M(182.2, -204, 78), M(179.8, -194.6, 84.2), M(164.5, -201.5, 84.4)], N = [M(179.8, -194.6, 84.2), M(176.3, -186.6, 78.7), M(170, -189.6, 79.6), M(164.5, -201.5, 84.4)]
    plane(S); plane(N)
    const W = [M(164, -211.2, 0), M(180.9, -203.5, 0), M(178.9, -194.9, 0), M(175.6, -187.8, 0), M(170, -191.2, 0), M(165.2, -201.7, 0)].map((q) => [q[0], q[1]] as P2)
    walls(P.timber, W, 0, [78.8, 78.8, 84.25, 79.55, 80.3, 84.35].map((z) => z - D))
    const a = M(164, -211.2, 0), t = unit(sub(M(180.9, -203.5, 0), a)), o: V3 = [t[1], -t[0], 0], b = M(180.9, -203.5, 0), t2 = unit(sub(M(178.9, -194.9, 0), b)), o2: V3 = [t2[1], -t2[0], 0]
    for (let u = 2; u < 18; u += 3.4) pane(P.white, add([a[0], a[1], 76.4 - D], mul(t, u)), t, o, 2.4, 2.2)
    for (const u of [2.2, 5.6]) pane(P.white, add([b[0], b[1], 76.6 - D], mul(t2, u)), t2, o2, 2.4, 2.4)
  }
  // Station: a long hall with clerestory and lean-to, and a taller cross wing with a porch.
  {
    const zb = 70.4
    for (const [x0, x1, y1] of [[173, 186, -163.6], [193, 205, -161.8]]) {
      const yp = y1 < -163 ? -162.1 : y1 + 0.5 // the last run home passes under the lean-to's edge
      plane([M(x0 - 0.5, -150.9, 78.5), M(x1, -150.9, 78.5), M(x1, -155.2, 80), M(x0 - 0.5, -155.2, 80)]); plane([M(x0 - 0.5, -159.3, 78.5), M(x1, -159.3, 78.5), M(x1, -155.2, 80), M(x0 - 0.5, -155.2, 80)])
      plane([M(x0 - 0.5, y1, 75.4), M(x1, y1, 75.4), M(x1, -159, 76.6), M(x0 - 0.5, -159, 76.6)])
      const c = (x0 + x1) / 2, w = (x1 - x0) / 2
      // North wall: half-timbered plaster; south clerestory: arched lights.
      slab(P.white, M(c, -151.8, (zb + 78.7) / 2), [w - 0.2, 0, 0], [0, 0.12, 0], [0, 0, (78.7 - zb) / 2]); slab(P.timber, M(c, -159, 77.5), [w, 0, 0], [0, 0.1, 0], [0, 0, 0.95])
      const n = Math.round((x1 - x0) / 2.6)
      for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) * (x1 - x0)) / n; pane(P.window, M(x, -159.1, 77.6), [1, 0, 0], [0, -1, 0], 1.7, 1.1); pane(P.window, M(x, -151.68, 76.2), [1, 0, 0], [0, 1, 0], 1, 1.5) }
      for (let i = 0; i <= n; i++) { const x = x0 + 0.2 + (i * (x1 - x0 - 0.4)) / n; slab(P.timber, M(x, -151.8, (zb + 78.66) / 2), [0.13, 0, 0], [0, 0.2, 0], [0, 0, (78.66 - zb) / 2]); if (fine || i % 2 === 0) slab(P.timber, M(x, yp, (zb + 75.5) / 2), [0.14, 0, 0], [0, 0.14, 0], [0, 0, (75.5 - zb) / 2]) }
      for (const z of [73.8, 78.4]) slab(P.timber, M(c, -151.7, z), [w, 0, 0], [0, 0.16, 0], [0, 0, 0.13])
      // Platforms either side of the track, and the end walls over the track.
      for (const [ya, yb] of [[-156.4, -152], [yp - 0.2, -158.7]]) slab(P.timber, M(c, (ya + yb) / 2, (zb + 73.9) / 2), [w - 0.2, 0, 0], [0, Math.abs(yb - ya) / 2, 0], [0, 0, (73.9 - zb) / 2], 'd')
      for (const [x, s] of [[x0, -1], [x1, 1]]) { if (x > 185 && x < 194) continue
        tri(P.white, M(x, -151.7, 78.6), M(x, -159, 78.6), M(x, -155.2, 79.95), [s, 0, 0]); tri(P.white, M(x, -151.7, 78.6), M(x, -159, 78.6), M(x, -155.2, 79.95), [-s, 0, 0]); slab(P.timber, M(x, -155.3, 78.5), [0.12, 0, 0], [0, 3.8, 0], [0, 0, 0.14])
        if (fine) for (const [y0, y] of [[-151.8, -153.6], [-158.9, -157.1]]) tube(P.timber, [M(x, y0, 76.6), M(x, (y0 + y) / 2 + (y0 > y ? 0.4 : -0.4), 77.8), M(x, y, 78.4)], [0.1, 0.1, 0.1], 5) }
      if (fine) for (const y of [-156.5, -158.5]) for (let x = x0 + 0.5; x < x1; x += 0.6) slab(P.timber, M(x, y === -156.5 ? -152.2 : yp, 74.4), [0.04, 0, 0], [0, 0.04, 0], [0, 0, 0.5])
    }
    // Cross wing: ridge north to south, on posts where the track passes.
    plane([M(185, -149.6, 80.6), M(185, -162.4, 80.6), M(189.2, -162.4, 83.1), M(189.2, -149.6, 83.1)]); plane([M(193.6, -149.6, 80.6), M(193.6, -162.4, 80.6), M(189.2, -162.4, 83.1), M(189.2, -149.6, 83.1)])
    for (const y of [-150.4, -161.6]) { const s = y > -155 ? 1 : -1; tri(P.white, M(185.9, y, 80.9), M(192.7, y, 80.9), M(189.2, y, 83), [0, s, 0]); slab(P.white, M(189.3, y, (74 + 80.9) / 2), [3.4, 0, 0], [0, 0.12, 0], [0, 0, 3.45]); for (const x of [186, 189.3, 192.6]) slab(P.timber, M(x, y + s * 0.03, (zb + 80.9) / 2), [0.2, 0, 0], [0, 0.19, 0], [0, 0, (80.9 - zb) / 2]); for (const z of [77.2, 80.8]) slab(P.timber, M(189.3, y + s * 0.03, z), [3.5, 0, 0], [0, 0.19, 0], [0, 0, 0.14]); for (const x of [187.6, 191]) { pane(P.window, M(x, y + s * 0.12, 79), [1, 0, 0], [0, s, 0], 1.3, 1.6); if (y > -155) pane(P.window, M(x, y + s * 0.12, 75.3), [1, 0, 0], [0, s, 0], 1.3, 2) } }
    for (const x of [185.95, 192.65]) slab(P.white, M(x, -156, 79.9), [0.1, 0, 0], [0, 5.6, 0], [0, 0, 1])
    plane([M(186, -143.6, 76.6), M(186, -150.4, 76.6), M(189.2, -150.4, 78.4), M(189.2, -143.6, 78.4)]); plane([M(192.4, -143.6, 76.6), M(192.4, -150.4, 76.6), M(189.2, -150.4, 78.4), M(189.2, -143.6, 78.4)])
    for (const x of [186.7, 191.7]) for (const y of [-144.4, -147.4]) slab(P.timber, M(x, y, (70.6 + 76.9) / 2), [0.16, 0, 0], [0, 0.16, 0], [0, 0, 3.15])
    tri(P.timber, M(186.4, -144.3, 76.8), M(192, -144.3, 76.8), M(189.2, -144.3, 78.3), [0, 1, 0])
  }
}

const GREEN = finish('loco-green', 0x2f7d6a, 0.6), BLACK = finish('loco-black', 0x303136)
/** Metres from one car to the next. */
const PITCH = 2
/**
 * The train: a little steam engine with one row under its cab roof, then nine open cars
 * of two rows of two, boarded in brown with pale battens. x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const wheels = (p: Part, X: number[]) => { for (const x of X) for (const s of [1, -1]) tube(p, [[x, s * 0.45, 0.14], [x, s * 0.55, 0.14]], [0.14, 0.14], 7, true) }
  const seat = (brown: Part, black: Part, x: number) => { slab(black, [x + 0.24, 0, 0.62], [0.24, 0, 0], [0, 0.5, 0], [0, 0, 0.08], 'd'); slab(brown, [x - 0.03, 0, 0.88], [0.05, 0, 0], [0, 0.5, 0], [-0.07, 0, 0.36], 'd') }
  const engine = (): CarParts => {
    const brown = new Part(), black = new Part(), green = new Part(), white = new Part()
    slab(black, [0.08, 0, 0.36], [1.06, 0, 0], [0, 0.56, 0], [0, 0, 0.09])
    wheels(black, [0.75, 0.3, -0.6])
    // Boiler, smokebox door, chimney with the lamp before it, dome.
    tube(black, [[0, 0, 0.76], [1.08, 0, 0.76]], [0.32, 0.32], 12); tube(green, [[1.05, 0, 0.76], [1.11, 0, 0.76]], [0.3, 0.27], 12, true)
    for (const z of [0.86, 0.67]) poly(white, [[1.118, 0.14, z - 0.03], [1.118, -0.14, z - 0.03], [1.118, -0.14, z + 0.03], [1.118, 0.14, z + 0.03]], [1, 0, 0])
    tube(black, [[0.8, 0, 1.04], [0.8, 0, 1.3], [0.8, 0, 1.42]], [0.09, 0.09, 0.15], 8, true); tube(green, [[0.35, 0, 1.04], [0.35, 0, 1.2]], [0.13, 0.08], 8, true)
    tube(black, [[0.86, 0, 1.18], [1.02, 0, 1.18]], [0.11, 0.11], 8, 'both'); tube(white, [[1.0, 0, 1.18], [1.03, 0, 1.18]], [0.085, 0.085], 8, true)
    // Buffer beam: two lamps over two white buffers.
    slab(brown, [1.12, 0, 0.36], [0.05, 0, 0], [0, 0.58, 0], [0, 0, 0.1])
    for (const s of [1, -1]) { tube(black, [[0.98, s * 0.46, 0.6], [1.14, s * 0.46, 0.6]], [0.1, 0.1], 7, 'both'); tube(white, [[1.16, s * 0.36, 0.34], [1.27, s * 0.36, 0.34]], [0.1, 0.1], 8, true) }
    // Cab: boarded to the waist, posts, a bowed roof edged in green.
    for (const s of [1, -1]) {
      slab(brown, [-0.48, s * 0.55, 0.72], [0.48, 0, 0], [0, 0.03, 0], [0, 0, 0.28])
      slab(brown, [0.02, s * 0.44, 0.78], [0.03, 0, 0], [0, 0.14, 0], [0, 0, 0.32])
      for (const x of [0.01, -0.94]) slab(brown, [x, s * 0.55, 1.28], [0.035, 0, 0], [0, 0.035, 0], [0, 0, 0.3], 'dD')
      const e: V3[] = [[0.14, s * 0.66, 1.56], [-1.02, s * 0.66, 1.56], [-1.02, 0, 1.7], [0.14, 0, 1.7]]
      poly(black, e, [0, s * 0.2, 1]); poly(brown, e.map((q) => sub(q, [0, 0, 0.05])), [0, 0, -1])
      for (const [x, k] of [[0.14, 1], [-1.02, -1]]) poly(green, [[x, s * 0.66, 1.49], [x, s * 0.66, 1.56], [x, 0, 1.7], [x, 0, 1.63]], [k, 0, 0])
      poly(green, [e[0], e[1], sub(e[1], [0, 0, 0.07]), sub(e[0], [0, 0, 0.07])], [0, s, 0])
    }
    seat(brown, black, -0.8)
    return [{ part: brown, material: TIMBER }, { part: black, material: BLACK }, { part: green, material: GREEN }, { part: white, material: WHITE }]
  }
  const coach = (): CarParts => {
    const brown = new Part(), black = new Part(), white = new Part()
    slab(black, [0, 0, 0.34], [0.9, 0, 0], [0, 0.5, 0], [0, 0, 0.08]); wheels(black, [0.55, -0.55])
    for (const s of [1, -1]) {
      slab(brown, [0, s * 0.55, 0.64], [0.9, 0, 0], [0, 0.03, 0], [0, 0, 0.24])
      slab(white, [0, s * 0.56, 0.91], [0.92, 0, 0], [0, 0.045, 0], [0, 0, 0.035], 'D')
      for (const x of [-0.86, -0.43, 0, 0.43, 0.86]) poly(white, [[x - 0.035, s * 0.585, 0.42], [x + 0.035, s * 0.585, 0.42], [x + 0.035, s * 0.585, 0.88], [x - 0.035, s * 0.585, 0.88]], [0, s, 0])
    }
    slab(brown, [0.88, 0, 0.64], [0.03, 0, 0], [0, 0.53, 0], [0, 0, 0.24], 'bB')
    seat(brown, black, 0.12); seat(brown, black, -0.78)
    return [{ part: brown, material: TIMBER }, { part: black, material: BLACK }, { part: white, material: WHITE }]
  }
  const first = engine(), rest = coach()
  return Array.from({ length: 10 }, (_, i) => (i ? rest : first))
}
/** The train on its way: motors drive it, so its speed is set stretch by stretch, and it makes two laps, laid end to end here. */
function run(F: ReturnType<typeof build>['F']) {
  const lap = trackLength(F), two: Place[] = [0, 1].flatMap((n) => F.map((f) => ({ p: f.p, t: f.t, up: f.up, s: f.s + n * lap })))
  const [x, y] = [189 - ANCHOR[0], -157.4 - ANCHOR[1]], start = F.reduce((a, b) => (Math.hypot(b.p[0] - x, b.p[1] - y) < Math.hypot(a.p[0] - x, a.p[1] - y) ? b : a)).s
  // Metres along the lap where the motors reach each speed, m/s: slower up to the crossing, fast through the hall.
  const paces: [number, number][] = [[165, 6], [205, 6], [232, 7.5], [275, 8], [lap, 9.5], [lap + 80, 9], [lap + 112, 8]]
  const drives = [0, 1].flatMap((n) => [...(n ? [[start, 8] as [number, number]] : []), ...paces].map(([s, speed]) => ({ s: s + n * lap, speed }))).map((q, i, a) => ({ from: i ? a[i - 1].s : start + 0.5, to: q.s, speed: q.speed }))
  return train(two, trainCars(), { start, lift: start + 0.5, crest: start + 0.5, brake: start - 15, creep: 1.5, chain: 0.5, losses: [0, 0], dwell: 10, drives }, { pitch: PITCH, base: 1.2, off: 0.06, twist: 1.5 })
}

for (const fine of [false, true]) {
  const k = build(fine), ride = fine ? run(k.F) : undefined; houses(k, fine)
  const P = k.P, parts: [Part, Swatch][] = [[P.roof, ROOF], [P.grey, GREY], [P.rock, ROCK], [P.timber, TIMBER], [P.white, WHITE], [P.window, WINDOW]]
  const out = new URL(`../models/heidepark-grottenblitz${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
  // The deepest walls stop on the datum.
  for (const [p] of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i])
  await Bun.write(out, writeGlb('Grottenblitz', parts.map(([part, material]) => ({ part, material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 19.5, trackLength: 370 }, ride))
  if (ride) console.log(ride.report)
}
console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '))
