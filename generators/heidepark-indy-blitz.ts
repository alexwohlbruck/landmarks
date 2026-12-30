/**
 * Indy-Blitz, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-indy-blitz.ts
 * Writes models/heidepark-indy-blitz.glb and its .detail.glb.
 *
 * Zierer Force children's coaster of 2008 in Lucky Land: ochre tube track, a
 * lift straight out of a log-framed station, a downward helix, a hump back
 * and a turnaround. The ride is so small that its track is swept here from
 * measured points instead of by ./coaster-kit.ts, whose supports and samples
 * suit big coasters. `spline`, `pipeTrack` and `lowTrack` are shared with
 * heidepark-grottenblitz.ts.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR; height 0 is the level ground, 73.7 m
 * NHN. RIDE is in park x, y and m NHN, in the direction of travel.
 *
 * Sources
 * - OpenStreetMap (ODbL): track way/280441697 and way/283786904, station
 *   way/280441698, snack hut way/280441702 on the station's end wall. The
 *   trace runs up to 3 m inside the real helix, so it is redrawn.
 * - LGLN (2017), DOM1 and DGM1, 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : track plan and height, roofs.
 * - LGLN (2026 and 2024), DOP20 aerials, CC BY 4.0: ride still there in May
 *   2026, white roofs.
 * - Published (de.wikipedia.org, "Heide Park Resort", ride table): Zierer Force
 *   of 2008, 4.5 m high, 128 m long. Track drawn 133 m.
 * - "Heidepark-Indy-Blitz.JPG", Xelacoaster, CC0, 2013, Wikimedia Commons:
 *   colours, rails and ties, columns, lift stairs, log frame, hut.
 *
 * Measured: plan, rail heights, roofs. Estimated: column places (every 4 m or
 * so; the photo shows about that), station interior, the hut's far sides.
 * Left out: palisade fence, wagon, rocks.
 *
 * Clearance (estimated): Columns stand wide of the track below them.
 *
 * The close-up model moves (STYLE.md, "Animation"): the train, a flat wagon with the big
 * head of a chief in a feather bonnet and six boarded cars of two seats, runs the measured
 * track in a loop of about 50 s, empty, at the speed its height gives; station, lift and
 * brakes are paced by estimate. Frame 0 has it standing in the station. Its form and colours
 * are from "Heidepark-Indy-Blitz.JPG", the seats from RCDB 4146 (one train, six cars, one row
 * of two); the photo shows the wagon and the first two or three cars, the rest are taken to
 * be the same. Published: 23 km/h (the park) or 30 km/h (Wikipedia); it reaches 28.
 */
import { add, catwalk, clearOf, dot, mul, poly, slab, toLonLat, tube, unit, walls, type P2 } from './heidepark-krake'
import type { TrackFrame } from './coaster-kit'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { train, type CarParts } from './coaster-train'

/** A closed smooth line through `pts`, sampled every `step` m, banked by its bends: at most `bank` degrees. */
export function spline(pts: V3[], step: number, bank: number, perCurve: number): TrackFrame[] {
  const n = pts.length, raw: V3[] = []
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((k) => pts[(i + k + n) % n]), L = Math.hypot(...sub(c, b)), m = Math.max(2, Math.ceil(L / step))
    // Centripetal weights keep close points from kinking the line.
    const w = (p: V3, q: V3) => Math.sqrt(Math.hypot(...sub(q, p))) || 1e-3, t1 = w(a, b), t2 = t1 + w(b, c), t3 = t2 + w(c, d)
    const mix = (p: V3, q: V3, u: number, v: number, t: number) => add(mul(p, (v - t) / (v - u)), mul(q, (t - u) / (v - u)))
    for (let k = 0; k < m; k++) { const t = t1 + ((t2 - t1) * k) / m, A = mix(a, b, 0, t1, t), B = mix(b, c, t1, t2, t), G = mix(c, d, t2, t3, t); raw.push(mix(mix(A, B, 0, t2, t), mix(B, G, t1, t3, t), t1, t2, t)) }
  }
  const N = raw.length, at = (i: number) => raw[(i + N) % N]
  const T = raw.map((_, i) => unit(sub(at(i + 1), at(i - 1))))
  const turn = raw.map((_, i) => { const a = T[(i - 3 + N) % N], b = T[(i + 3) % N]; return Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) / Math.max(0.1, Math.hypot(...sub(at(i + 3), at(i - 3)))) })
  let s = 0
  return raw.map((p, i) => {
    let k = 0
    for (let j = -8; j <= 8; j++) k += turn[(i + j + N) % N] / 17
    const roll = (Math.max(-bank, Math.min(bank, (k * 180) / Math.PI * perCurve)) * Math.PI) / 180, t = T[i], u0 = unit(sub([0, 0, 1], mul(t, t[2]))), l0 = cross(u0, t)
    const up = unit(add(mul(u0, Math.cos(roll)), mul(l0, Math.sin(roll))))
    if (i) s += Math.hypot(...sub(p, raw[i - 1]))
    return { p, t, up, left: cross(up, t), s } as TrackFrame
  })
}
const thin = (F: TrackFrame[], far: number, deg: number, open = false) => { const c = Math.cos((deg * Math.PI) / 180), o = [F[0]]; for (const f of F) { const l = o[o.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > far || dot(f.t, l.t) < c || dot(f.up, l.up) < c) o.push(f) } o.push(open ? F[F.length - 1] : F[0]); return o }
/** Low track: a flat box as wide as the rails; a closed loop unless `open`. */
export function lowTrack(p: Part, F: TrackFrame[], w: number, h: number, deg = 13, open = false) {
  const K = thin(F, 9, deg, open), q = (f: TrackFrame) => [[w, 0], [-w, 0], [-w * 0.6, -h], [w * 0.6, -h]].map(([l, u]) => add(f.p, add(mul(f.left, l), mul(f.up, u))))
  for (let i = 0; i + 1 < K.length; i++) { const A = q(K[i]), B = q(K[i + 1]), f = K[i], N = [f.up, mul(f.left, -1), mul(f.up, -1), f.left]; for (let j = 0; j < 4; j++) poly(p, [A[j], A[(j + 1) % 4], B[(j + 1) % 4], B[j]], N[j]) }
}
/** Detail track: two tube rails with a cross tie every `tie` m, dipping `dip` m between the rails. */
export function pipeTrack(p: Part, F: TrackFrame[], o: { gauge: number; r: number; tie: number; dip: number; ties?: Part; deg?: number; open?: boolean }) {
  const K = thin(F, 7, o.deg ?? 7, o.open)
  for (const sg of [1, -1]) for (let i = 0; i + 1 < K.length; i++) {
    const R = [0, 1, 2, 3, 4], c = (f: TrackFrame) => add(f.p, add(mul(f.left, (sg * o.gauge) / 2), mul(f.up, -o.r))), n = (f: TrackFrame, k: number) => { const a = (k / 5) * 2 * Math.PI; return add(mul(f.left, Math.cos(a)), mul(f.up, Math.sin(a))) }
    const a = K[i], b = K[i + 1]
    for (const k of R) { const A = add(c(a), mul(n(a, k), o.r)), B = add(c(a), mul(n(a, k + 1), o.r)), C = add(c(b), mul(n(b, k + 1), o.r)), D = add(c(b), mul(n(b, k), o.r)); p.tri(A, B, C, undefined, undefined, undefined, [n(a, k), n(a, k + 1), n(b, k + 1)]); p.tri(A, C, D, undefined, undefined, undefined, [n(a, k), n(b, k + 1), n(b, k)]) }
  }
  let d = 0
  for (let i = 1; i < F.length; i++) {
    d += Math.hypot(...sub(F[i].p, F[i - 1].p)); if (d < o.tie) continue; d = 0
    const f = F[i], at = (l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u))), g = o.gauge / 2
    if (o.dip) tube(o.ties ?? p, [at(g, -o.r), at(g * 0.55, -o.r - o.dip), at(-g * 0.55, -o.r - o.dip), at(-g, -o.r)], [0.06, 0.06, 0.06, 0.06], 4)
    else slab(o.ties ?? p, at(0, -o.r * 2 - 0.09), mul(f.left, g + 0.3), mul(f.t, 0.13), mul(f.up, 0.09))
  }
}
export const trackLength = (F: TrackFrame[]) => F.reduce((s, f, i) => s + Math.hypot(...sub(F[(i + 1) % F.length].p, f.p)), 0)

const D = 73.7, ANCHOR: P2 = [-62, -130]
const RIDE: V3[] = [
  // station and lift
  [-69.4, -144.1, 74.8], [-66.5, -142.4, 74.8], [-62, -139.3, 74.8], [-58, -136.4, 74.9], [-56.4, -135.2, 75.3], [-54.3, -133.6, 76.5], [-52.2, -132, 77.7], [-50.8, -130.9, 78.1],
  // over the top and down the helix, anticlockwise
  [-48.6, -128.8, 78.2], [-46.8, -125.9, 78.1], [-46.5, -122.6, 77.9], [-48.2, -119.7, 77.6], [-51.5, -118.2, 77.3], [-55.2, -118.6, 76.7], [-58.2, -120.9, 75.8], [-59.7, -124.3, 75.1], [-59.2, -127.8, 74.7], [-56.8, -130.5, 74.5], [-53.4, -131, 74.5], [-50.2, -129.6, 74.7], [-48.1, -126.7, 75.0], [-47.4, -123.1, 75.4],
  // out through a wider turn, the hump, and home
  [-48.3, -119.2, 75.9], [-50.6, -116.6, 76.2], [-54, -115.6, 76.2], [-57.4, -116.8, 75.7], [-60.4, -119.5, 75.0], [-63.3, -122.1, 75.0], [-66, -124.6, 75.7], [-68.4, -126.8, 76.0], [-70.9, -129.1, 75.7], [-74, -131.9, 75.0], [-76.9, -134.8, 74.7], [-78.6, -138, 75.0], [-78.3, -141.3, 75.6], [-76.2, -144, 75.8], [-72.9, -145.1, 75.3],
]
const OCHRE = finish('indy-ochre', 0xc99a48, 0.6), ROOF = finish('sheet-white', 0xdcdedb), LOG = finish('log-brown', 0x6d4c3b), BOARD = finish('board-red', 0x93614a), DECK = finish('platform-plank', 0xa8957c)

function build(fine: boolean) {
  const P = { ochre: new Part(), roof: new Part(), log: new Part(), board: new Part(), deck: new Part() }
  const M = (x: number, y: number, z: number): V3 => [x - ANCHOR[0], y - ANCHOR[1], z - D]
  const F = spline(RIDE.map((q) => M(...q)), 0.4, 20, 1.7)
  if (fine) { console.log(`Indy-Blitz: track ${trackLength(F).toFixed(0)} m, top ${Math.max(...F.map((f) => f.p[2])).toFixed(1)} m`); pipeTrack(P.ochre, F, { gauge: 0.95, r: 0.09, tie: 0.95, dip: 0.2 }) } else lowTrack(P.ochre, F, 0.6, 0.3)
  // Columns: straight down, or as a portal wide of the track below where it is in the way.
  const near = (q: V3) => F.reduce((m, f, i) => (Math.hypot(...sub(f.p, q)) < Math.hypot(...sub(F[m].p, q)) ? i : m), 0)
  const st0 = near(M(-66.5, -142.4, 74.8)), st1 = near(M(-57.4, -136, 75))
  const free = clearOf(F, { hw: 0.55, hi: 1.35, w: 1.15, depth: 0.4 }), sides = fine ? 8 : 5, r = 0.15, U = -0.42, lost: string[] = []
  const foot = (q: V3) => { if (fine) slab(P.ochre, [q[0], q[1], 0.06], [0.32, 0, 0], [0, 0.32, 0], [0, 0, 0.06]) }
  /** The cross-head under both rails that a column carries. */
  const head = (f: TrackFrame, w: number) => slab(P.ochre, add(f.p, mul(f.up, -0.31)), mul(f.left, w), mul(f.t, 0.11), mul(f.up, 0.13))
  const stand = (i: number) => {
    for (const o of [0, 2, -2, 4, -4]) {
      const j = i + o, f = F[Math.max(0, Math.min(F.length - 1, j))], top = add(f.p, mul(f.up, U)), h = unit([f.left[0], f.left[1], 0])
      if (top[2] < 0.3) return true
      if (free([[top[0], top[1], 0.1], top], r, F.indexOf(f), 3)) { tube(P.ochre, [[top[0], top[1], 0], top], [r, r], sides, true); foot(top); head(f, 0.5); return true }
      for (const w of [1.35, 1.6, 1.9, 2.2]) {
        const legs = [1, -1].map((s): V3[] => { const q = add(top, mul(h, s * w)); return [[q[0], q[1], 0], [q[0], q[1], top[2] - 0.55], add(top, mul(h, s * 0.3))] })
        if (!legs.every((l) => free(l, r, F.indexOf(f), 3))) continue
        for (const l of legs) { tube(P.ochre, l, [r, r, r], sides, true); foot(l[0]) }
        head(f, 0.5)
        return true
      }
    }
    return false
  }
  let d = 0
  for (let i = 1; i < F.length; i++) {
    d += Math.hypot(...sub(F[i].p, F[i - 1].p)); if (d < 4.1 || (i > st0 && i < st1)) continue; d = 0
    if (!stand(i)) lost.push(F[i].p.map((v) => v.toFixed(1)).join(','))
  }
  if (lost.length) console.log('no clear way for the columns at', lost.join(' | '))
  // The stairs beside the lift.
  const l0 = near(M(-56.6, -135.4, 75.2)), l1 = near(M(-49.4, -129.6, 78.2))
  catwalk(P.ochre, F.slice(l0, l1 + 1).map((f) => { const up = unit(sub([0, 0, 1], mul(f.t, f.t[2]))); return { ...f, up, left: cross(up, f.t) } }), { off: 0.7, w: 0.8, dz: -0.1, sides: [1], rail: fine ? P.ochre : undefined })

  // Station: log posts and trusses under a white sheet gable, ridge along the track.
  const A = M(-61.9, -145.2, D), e = unit([8.7, 5.9, 0]), n: V3 = [-e[1], e[0], 0], L = 10.5, B = 7.9
  const Q = (u: number, v: number, z: number): V3 => [A[0] + e[0] * u + n[0] * v, A[1] + e[1] * u + n[1] * v, z]
  const eave = 3.75, ridge = 5.25, o = 0.7
  const roof = (q: (u: number, v: number, z: number) => V3, L: number, B: number, eave: number, ridge: number, o: number, a: V3, b: V3) => {
    for (const [v0, v1, s] of [[-o, B / 2, -1], [B + o, B / 2, 1]]) {
      const ring = [q(-o, v0, eave), q(L + o, v0, eave), q(L + o, v1, ridge), q(-o, v1, ridge)], T: V3 = [0, 0, 0.18]
      poly(P.roof, ring.map((x) => add(x, T)), [0, 0, 1]); poly(P.log, ring, [0, 0, -1]); poly(P.roof, [ring[0], ring[1], add(ring[1], T), add(ring[0], T)], mul(b, s))
      poly(P.log, [ring[0], ring[3], add(ring[3], T), add(ring[0], T)], mul(a, -1)); poly(P.log, [ring[1], ring[2], add(ring[2], T), add(ring[1], T)], a)
      if (fine) for (let u = 0.8; u < L + o; u += 1.6) slab(P.roof, mul(add(q(u, v0, eave + 0.2), q(u, v1, ridge + 0.2)), 0.5), mul(sub(q(u, v1, ridge), q(u, v0, eave)), 0.5), mul(a, 0.04), [0, 0, 0.03])
    }
  }
  roof(Q, L, B, eave, ridge, o, e, n)
  for (const u of [0.2, L / 2, L - 0.2]) {
    for (const v of [0.2, B - 0.2]) tube(P.log, [Q(u, v, 0), Q(u, v, eave + 0.1)], [0.19, 0.19], fine ? 8 : 5)
    tube(P.log, [Q(u, -0.3, eave), Q(u, B + 0.3, eave)], [0.17, 0.17], fine ? 7 : 4)
    if (fine) { tube(P.log, [Q(u, B / 2, eave), Q(u, B / 2, ridge)], [0.14, 0.14], 6); for (const s of [1, -1]) { tube(P.log, [Q(u, B / 2 + s * 0.2, eave + 0.1), Q(u, B / 2 + s * 1.9, ridge - 0.75)], [0.12, 0.12], 6); tube(P.log, [Q(u, B / 2 + s * 3.7, eave - 1), Q(u, B / 2 + s * 2.8, eave)], [0.11, 0.11], 6) } }
  }
  // Platforms on each side of the track, with rails.
  const vt = (() => { const f = F[Math.round((st0 + st1) / 2)]; return (f.p[0] - A[0]) * n[0] + (f.p[1] - A[1]) * n[1] })()
  for (const [v0, v1] of [[0.4, vt - 0.95], [vt + 0.95, B - 0.4]]) {
    slab(P.deck, Q(L / 2, (v0 + v1) / 2, 0.45), mul(e, L / 2), mul(n, (v1 - v0) / 2), [0, 0, 0.45], 'd')
    const v = v0 < vt - 1 ? v0 : v1
    slab(P.log, Q(L / 2, v, 1.85), mul(e, L / 2), mul(n, 0.05), [0, 0, 0.06]); slab(P.log, Q(L / 2, v, 1.35), mul(e, L / 2), mul(n, 0.05), [0, 0, 0.05])
    if (fine) for (let u = 0.3; u < L; u += 0.5) slab(P.log, Q(u, v, 1.38), mul(e, 0.035), mul(n, 0.035), [0, 0, 0.48])
  }
  // Snack hut on the station's east end, in red-brown boards.
  {
    const R: P2[] = [[-48, -139.4], [-47.5, -135.6], [-52.6, -134.8], [-55, -136.2], [-53.2, -139], [-52.2, -138.6]]
    const m = R.map(([x, y]) => { const q = M(x, y, 0); return [q[0], q[1]] as P2 })
    walls(P.board, m, 0, 2.75)
    poly(P.roof, [m[5], m[2], m[3], m[4]].map(([x, y]): V3 => [x, y, 2.75]), [0, 0, 1]) // the lean-to behind it
    const S = M(-48, -139.4, D), a = unit([-5, 0.8, 0]), b: V3 = [-a[1], a[0], 0].map((v) => -v) as V3
    const H = (u: number, v: number, z: number): V3 => [S[0] + a[0] * u + b[0] * v, S[1] + a[1] * u + b[1] * v, z]
    roof(H, 5.4, 3.85, 2.72, 3.3, 0.45, a, b)
    for (const u of [0, 5.1]) poly(P.board, [H(u, 0, 2.7), H(u, 3.85, 2.7), H(u, 1.92, 3.28)], mul(a, u ? 1 : -1))
    // The serving hatch, dark, with its counter.
    slab(P.log, H(2.6, 3.85, 1.75), mul(a, 1.7), mul(b, 0.05), [0, 0, 0.6]); slab(P.deck, H(2.6, 4.05, 1.1), mul(a, 1.9), mul(b, 0.25), [0, 0, 0.06])
    if (fine) for (let z = 0.4; z < 2.7; z += 0.45) { slab(P.log, H(-0.02, 1.92, z), mul(b, 1.92), mul(a, 0.03), [0, 0, 0.025]); if (z < 1 || z > 2.35) slab(P.log, H(2.5, 3.87, z), mul(a, 2.5), mul(b, 0.03), [0, 0, 0.025]) }
  }
  return { P, F }
}

const SKIN = finish('chief-red', 0xa8483c), BLUE = finish('chief-blue', 0x4a6c9c), BLACK = finish('train-black', 0x303136)
/** Metres from one car to the next. */
const PITCH = 1.35
/**
 * The train: a flat wagon that carries the big head of a chief in a feather bonnet, then
 * six cars like boarded tubs, each one row of two with tall black seat backs. x forward,
 * y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const bogie = (p: Part) => { for (const x of [0.36, -0.36]) for (const s of [1, -1]) tube(p, [[x, s * 0.42, 0.11], [x, s * 0.52, 0.11]], [0.11, 0.11], 7, true); slab(p, [0, 0, 0.17], [0.5, 0, 0], [0, 0.4, 0], [0, 0, 0.05]) }
  const chief = (): CarParts => {
    const ochre = new Part(), black = new Part(), skin = new Part(), white = new Part(), blue = new Part()
    bogie(black); slab(ochre, [0.02, 0, 0.26], [0.62, 0, 0], [0, 0.5, 0], [0, 0, 0.04])
    // The head: rings from the neck to the crown, narrow at the chin, the face standing forward.
    const N = 10, rings: [number, number, number, number][] = [[0.3, 0.02, 0.16, 0.2], [0.42, 0.1, 0.24, 0.2], [0.56, 0.1, 0.29, 0.26], [0.74, 0.06, 0.3, 0.29], [0.92, 0.03, 0.28, 0.28], [1.08, -0.02, 0.2, 0.2]]
    const at = ([z, x, a, b]: [number, number, number, number], i: number): V3 => [x + a * Math.cos((i / N) * 2 * Math.PI), b * Math.sin((i / N) * 2 * Math.PI), z]
    for (let r = 0; r + 1 < rings.length; r++) for (let i = 0; i < N; i++) { const a = ((i + 0.5) / N) * 2 * Math.PI; poly(r > 3 ? white : skin, [at(rings[r], i), at(rings[r], i + 1), at(rings[r + 1], i + 1), at(rings[r + 1], i)], [Math.cos(a), Math.sin(a), 0]) }
    // Nose, brow, eyes, mouth.
    const tip: V3 = [0.5, 0, 0.62], top: V3 = [0.35, 0, 0.86]
    for (const s of [1, -1]) {
      poly(skin, [tip, top, [0.34, s * 0.09, 0.62]], [0.5, s, 0.1]); slab(skin, [0.34, s * 0.12, 0.84], [0.035, 0, 0], [0, 0.09, 0], [0, 0, 0.018])
      poly(white, [[0.37, s * 0.07, 0.76], [0.335, s * 0.18, 0.76], [0.335, s * 0.18, 0.81], [0.37, s * 0.07, 0.81]], [1, s * 0.3, 0]); poly(black, [[0.366, s * 0.105, 0.762], [0.355, s * 0.145, 0.762], [0.355, s * 0.145, 0.808], [0.366, s * 0.105, 0.808]].map(([x, y, z]) => [x + 0.008, y, z]), [1, s * 0.3, 0])
      // A gold disc over each ear, a braid in red cloth below it.
      tube(ochre, [[0.06, s * 0.29, 0.86], [0.06, s * 0.35, 0.86]], [0.07, 0.07], 8, true)
      tube(skin, [[0.1, s * 0.3, 0.76], [0.2, s * 0.33, 0.5], [0.28, s * 0.3, 0.3]], [0.04, 0.065, 0.08], 5, true)
    }
    poly(skin, [tip, [0.34, 0.09, 0.62], [0.34, -0.09, 0.62]], [0, 0, -1]); poly(black, [[0.375, 0.09, 0.51], [0.375, -0.09, 0.51], [0.378, -0.09, 0.535], [0.378, 0.09, 0.535]], [1, 0, 0])
    // Headband: blue with a red point at the front.
    for (let i = 0; i < N; i++) { const f = (k: number, z: number): V3 => { const u = (z - 0.9) / 0.16, q = at([z, 0.03 - 0.05 * u, 0.3 - 0.07 * u, 0.3 - 0.07 * u], k); return q }, a = ((i + 0.5) / N) * 2 * Math.PI; poly(i === 0 || i === N - 1 ? skin : blue, [f(i, 0.92), f(i + 1, 0.92), f(i + 1, 1.02), f(i, 1.02)], [Math.cos(a), Math.sin(a), 0.4]) }
    // The bonnet: a fan of feathers from ear to ear, leaning back, dark at the tips.
    const F = 17
    for (let i = 0; i < F; i++) {
      const a = (-0.3 + (i / (F - 1)) * (Math.PI + 0.6)), d = (Math.PI + 0.6) / (F - 1) / 2, P = (r: number, g: number): V3 => [-0.04 - r * 0.42, r * Math.cos(g), 0.74 + r * Math.sin(g)], R = 0.54
      const v = [P(0.2, a - d), P(R * 0.86, a - d * 0.95), P(R * 0.86, a + d * 0.95), P(0.2, a + d)], t = [P(R * 0.86, a - d * 0.95), P(R, a), P(R * 0.86, a + d * 0.95)]
      poly(white, v, [1, 0, 0.4]); poly(white, v.map((q) => sub(q, [0.03, 0, 0])), [-1, 0, -0.4]); poly(i % 2 ? blue : black, t, [1, 0, 0.4]); poly(black, t.map((q) => sub(q, [0.03, 0, 0])), [-1, 0, -0.4])
    }
    return [{ part: ochre, material: OCHRE }, { part: black, material: BLACK }, { part: skin, material: SKIN }, { part: white, material: ROOF }, { part: blue, material: BLUE }]
  }
  const tub = (): CarParts => {
    const board = new Part(), black = new Part(), log = new Part()
    bogie(black)
    // Boards leaning out to the rim, with dark joints between them.
    const lo: P2[] = [[0.5, 0.36], [0.5, -0.36], [-0.5, -0.4], [-0.5, 0.4]], hi: P2[] = [[0.58, 0.44], [0.58, -0.44], [-0.56, -0.48], [-0.56, 0.48]], zl = 0.22, zh = (x: number) => (x > 0 ? 0.68 : 0.8)
    lo.forEach((a, i) => {
      const j = (i + 1) % 4, b = lo[j], A = hi[i], B = hi[j], o = unit([b[1] - a[1], a[0] - b[0], 0]), n = o[0] * (a[0] + b[0]) + o[1] * (a[1] + b[1]) > 0 ? o : mul(o, -1)
      poly(board, [[a[0], a[1], zl], [b[0], b[1], zl], [B[0], B[1], zh(B[0])], [A[0], A[1], zh(A[0])]], n); poly(log, [[a[0], a[1], 0.4], [b[0], b[1], 0.4], [B[0], B[1], zh(B[0])], [A[0], A[1], zh(A[0])]].map((q) => sub(q as V3, mul(n, 0.05))), mul(n, -1))
      tube(log, [[A[0], A[1], zh(A[0])], [B[0], B[1], zh(B[0])]], [0.03, 0.03], 4)
      for (const k of [0.25, 0.5, 0.75]) { const p = (q: P2, r: P2, z0: number, z1: number, e: number): V3 => add([q[0] + (r[0] - q[0]) * (k + e), q[1] + (r[1] - q[1]) * (k + e), z0 + (z1 - z0) * (k + e)], mul(n, 0.008)); poly(log, [p(a, b, zl, zl, -0.012), p(a, b, zl, zl, 0.012), p(A, B, zh(A[0]), zh(B[0]), 0.012), p(A, B, zh(A[0]), zh(B[0]), -0.012)], n) }
    })
    poly(log, [[0.52, 0.38, 0.4], [0.52, -0.38, 0.4], [-0.52, -0.42, 0.4], [-0.52, 0.42, 0.4]], [0, 0, 1])
    for (const y of [0.21, -0.21]) { slab(black, [-0.2, y, 0.5], [0.22, 0, 0], [0, 0.18, 0], [0, 0, 0.09], 'd'); slab(black, [-0.44, y, 0.86], [0.035, 0, 0], [0, 0.16, 0], [-0.05, 0, 0.3], 'd') }
    tube(black, [[0.12, 0.38, 0.74], [0.12, -0.38, 0.74]], [0.035, 0.035], 4)
    return [{ part: board, material: BOARD }, { part: black, material: BLACK }, { part: log, material: LOG }]
  }
  const first = chief(), rest = tub()
  return Array.from({ length: 7 }, (_, i) => (i ? rest : first))
}
/** The train on its way round: it stands in the middle of the station, and the brakes are the last few metres before it. */
const run = (F: TrackFrame[]) => train(F, trainCars(), { start: 10, lift: 13.5, crest: F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)).s, brake: 131, creep: 1.5, chain: 1.5, losses: [0.015, 0.002], dwell: 8 }, { pitch: PITCH, base: 0.8, off: 0.05, twist: 1.5 })

if (import.meta.main) {
  for (const fine of [false, true]) {
    const { P, F } = build(fine), ride = fine ? run(F) : undefined, M: [Part, Swatch][] = [[P.ochre, OCHRE], [P.roof, ROOF], [P.log, LOG], [P.board, BOARD], [P.deck, DECK]]
    const out = new URL(`../models/heidepark-indy-blitz${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, writeGlb('Indy-Blitz', M.map(([part, material]) => ({ part, material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 4.5, trackLength: 128 }, ride))
    if (ride) console.log(ride.report)
  }
  console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '))
}
