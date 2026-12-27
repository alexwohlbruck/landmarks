/**
 * Krake, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-krake.ts   (REPORT=1 for the element table)
 * Writes models/heidepark-krake.glb and models/heidepark-krake.detail.glb.
 *
 * Bolliger & Mabillard dive coaster, opened 16 April 2011. Built with
 * ./coaster-kit.ts for the plan, profile, energy and the drop-to-Immelmann
 * path; the track is then swept here so that the half roll out of the
 * Immelmann can be set, and every support stands where it really does. The
 * helpers (tube, slab, walls, legs, catwalk, ribbon, fineTrack, reroll) are
 * exported and shared with heidepark-flug-der-daemonen.ts.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR. Heights here are over the lake, 71.5 m
 * NHN; the written model stands 0.8 m higher, its bases sunk under the ground;
 * the station and shop stand 6 to 8 m higher on the bank.
 *
 * Sources
 * - OpenStreetMap (ODbL): track way/365184417 and way/266286325, building
 *   way/280441701 (the shop and queue hall), way/1565554803 (the wreck). The
 *   trace runs 2 to 5 m off the real track on the lift, the top curve and the
 *   return, so the plan is redrawn over the height model; OSM gives the ride
 *   direction and outline.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : plan and height of the lift,
 *   top curve, Immelmann, camelback, brakes, wreck, station and shop.
 * - LGLN (2026), DOP20 aerial, 2026-05-02, and the 2024-09-06 one, CC BY 4.0:
 *   the wreck's plan and tentacles, roofs, support plinths, the sail.
 * - Published (de.wikipedia.org, "Krake (Heide Park Resort)"): 41 m high, 476 m
 *   long, 87 degree drop, one Immelmann, an airtime hill, a splashdown; B&M's
 *   standard narrow track (six seats a row), wreck added in winter 2011/12.
 *
 * Photos (Wikimedia Commons, category "Krake (Heide-Park)")
 * - "Heide-Park Soltau Krake.jpg", Freak-Line-Community, CC BY-SA 4.0, 2018:
 *   the wreck, mouth and tentacles as they stand today.
 * - "KRAKE gesamtansicht.JPG", "KRAKE 1.jpg", "KRAKE 2.JPG", "KRAKE
 *   Looping.JPG", "KRAKE Mauldurchfahrt.JPG", "HP KRAKE Maul.JPG", "KRAKE
 *   Weg.JPG", "Krake, Heide Park 1.jpg", "2", "4", "5", YanCoasterman,
 *   CC BY-SA 3.0, 2011-2012.
 * - "Heide Park Resort , Soltau. - panoramio (35).jpg", "(48)", "(62)",
 *   Sami The Jaguar, CC BY 3.0, 2011.
 * - "Krake Layout.svg", Fritz Spitzkohl, CC BY-SA 3.0: the element order.
 *
 * Measured: plan and rail heights wherever the height model shows the track
 * (handrails, about 1.1 m, taken off), the hull's outline and heights, roof
 * heights, most column feet. Published: height, length, drop angle.
 * Estimated: the shape of the drop's crest and pull-out (fitted to the photos
 * between the measured brake edge and splashdown), track inside the hull,
 * the feet under trees, the wreck's underside, tentacle curves.
 * Track drawn 466 m against 476 m published.
 *
 * Terrain: feet stand at DGM1's ground (`gz`), three of them run 0.3 to 0.8 m
 * further to the map's coarser ground. `tools/terrain.ts` still lists the
 * underside of the splashdown and final brake track and a tentacle tip as
 * floating: they do hang just over the water and the bank.
 *
 * Left out: the splash, the rocks, paths and planting, the queue
 * fences. In 2011 the wreck was low debris with the teeth at the water; the
 * photos before 2012 are used for the track only.
 * Doubts: the north-west side of the hull is not photographed (mirrored from
 * the south-east); shop walls are seen from the south only; the small shed by
 * the station is plain; the Halloween 2011 photo shows light chains on the
 * lift, taken as event lighting and left out.
 *
 * Clearance (estimated): Supports that met the track or a train's way are routed round it.
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's three
 * trains, three cars of one row of six, floorless, runs round the track, empty.
 * It creeps up to the drop, halts with its first row over the edge and lets go,
 * as published (about 3 s; here it slows to a stop over that time); then its
 * speed is the energy check's. The paces of the station, the chain and the
 * brakes are estimates. Frame 0 stands in the station. Form and colours are from
 * "KRAKE Ausfahrt Immelmann.JPG", "Krake, Heide Park 1.jpg", "4" and "5"
 * (YanCoasterman, 2011-2012) and "Heide-Park Soltau - panoramio.jpg" (Sami The
 * Jaguar); each row stands 0.3 m over the one before it, published. The cars'
 * spacing and the seats' width are scaled off the photos. For the train the
 * close-up model differs from the low one: supports keep 2.1 m from the middle
 * of the track, the wreck is open from its throat to a bow 0.6 m wider each way,
 * the mouth sits 0.85 m higher up the stern, the brakes' right walk stops
 * either side of the lift, and the station's soffit is 0.44 m higher, with a
 * dark passage from door to door.
 */
import { buildCoaster, type CoasterKit, type CoasterSpec, type TrackFrame } from './coaster-kit'
import { driveThrough } from './coaster-doorway'
import { train, type CarParts } from './coaster-train'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'

// ------------------------------------------------------------- helpers ----
// Shared with heidepark-flug-der-daemonen.ts.
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
export type P2 = [number, number]

/** A convex polygon, flat, facing `out`. */
export function poly(p: Part, pts: V3[], out: V3, both = false) {
  if (both) poly(p, pts, mul(out, -1))
  const n = unit(out)
  for (let i = 1; i + 1 < pts.length; i++) {
    const a = pts[0], b = pts[i], c = pts[i + 1]
    if (Math.hypot(...cross(sub(b, a), sub(c, a))) < 1e-6) continue
    // The face's own normal, on the side `out` points to.
    let f = unit(cross(sub(b, a), sub(c, a)))
    if (dot(f, n) < 0) f = mul(f, -1)
    p.tri(a, b, c, undefined, undefined, undefined, [f, f, f])
  }
}
/** A tapered round tube through points, smooth-shaded; `cap` closes its far end. */
export function tube(p: Part, pts: V3[], radii: number[], sides = 6, cap: boolean | 'both' = false) {
  const n = pts.length
  let u: V3 | undefined
  const rings = pts.map((c, i) => {
    const t = unit(sub(pts[Math.min(i + 1, n - 1)], pts[Math.max(i - 1, 0)]))
    const ref: V3 = u ?? (Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])
    u = unit(sub(ref, mul(t, dot(ref, t))))
    const v = cross(t, u)
    return Array.from({ length: sides }, (_, k) => {
      const a = (k / sides) * 2 * Math.PI, nn = add(mul(u!, Math.cos(a)), mul(v, Math.sin(a)))
      return { P: radii[i] > 0.02 ? add(c, mul(nn, radii[i])) : c, N: nn }
    })
  })
  for (let i = 0; i + 1 < n; i++) for (let k = 0; k < sides; k++) {
    const j = (k + 1) % sides, A = rings[i][k], B = rings[i][j], C = rings[i + 1][j], D = rings[i + 1][k]
    if (radii[i] > 0.02) p.tri(A.P, B.P, C.P, undefined, undefined, undefined, [A.N, B.N, C.N])
    if (radii[i + 1] > 0.02) p.tri(A.P, C.P, D.P, undefined, undefined, undefined, [A.N, C.N, D.N])
    else if (radii[i] > 0.02 && radii[i + 1] <= 0.02) continue
  }
  if (cap) poly(p, rings[n - 1].map((q) => q.P), sub(pts[n - 1], pts[n - 2]))
  if (cap === 'both') poly(p, rings[0].map((q) => q.P), sub(pts[0], pts[1]))
}
/** A closed box from its centre and three half axes. */
export function slab(p: Part, c: V3, a: V3, b: V3, d: V3, skip = '') {
  const ax: [V3, V3, V3, string][] = [[a, b, d, 'a'], [b, d, a, 'b'], [d, a, b, 'd']]
  for (const [n, u, v, name] of ax) for (const s of [1, -1]) {
    if (skip.includes(s > 0 ? name.toUpperCase() : name)) continue
    const o = add(c, mul(n, s))
    poly(p, [add(add(o, u), v), add(sub(o, u), v), sub(sub(o, u), v), sub(add(o, u), v)], mul(n, s))
  }
}
/** Vertical walls round a plan ring (either winding), facing out, tops at z1 (a number or one per corner). */
export function walls(p: Part, ring: P2[], z0: number, z1: number | number[], out = true) {
  const area = ring.reduce((s, q, i) => s + q[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * q[1], 0)
  const zt = (i: number) => (typeof z1 === 'number' ? z1 : z1[i])
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length, b = ring[j], sg = Math.sign(area) * (out ? 1 : -1)
    poly(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], zt(j)], [a[0], a[1], zt(i)]], [(b[1] - a[1]) * sg, -(b[0] - a[0]) * sg, 0])
  })
}

/** Bilinear terrain, as the kit reads `ground`. */
export function terrain(g: CoasterSpec['ground']) {
  return (x: number, y: number) => {
    const fx = Math.max(0, Math.min((x - g.x0) / g.step, g.rows[0].length - 1.001)), fy = Math.max(0, Math.min((y - g.y0) / g.step, g.rows.length - 1.001))
    const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, R = g.rows
    return (R[j][i] * (1 - u) + R[j][i + 1] * u) * (1 - v) + (R[j + 1][i] * (1 - u) + R[j + 1][i + 1] * u) * v
  }
}
/** Distance along a chain of the point on it nearest (x, y), from `after` on. */
export function along(chain: P2[]) {
  const S = [0]
  for (let i = 1; i < chain.length; i++) S.push(S[i - 1] + Math.hypot(chain[i][0] - chain[i - 1][0], chain[i][1] - chain[i - 1][1]))
  const near = (x: number, y: number, after = 0, before = Infinity) => {
    let best = 0, d0 = Infinity
    for (let i = 0; i + 1 < chain.length; i++) {
      const [ax, ay] = chain[i], [bx, by] = chain[i + 1], l2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1
      const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l2)), s = S[i] + t * Math.sqrt(l2)
      if (s < after || s > before) continue
      const d = Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y)
      if (d < d0 - 1e-6) { d0 = d; best = s }
    }
    return best
  }
  const at = (s: number): P2 => {
    let i = 0
    while (i < chain.length - 2 && S[i + 1] < s) i++
    const t = Math.min(1, (s - S[i]) / (S[i + 1] - S[i] || 1))
    return [chain[i][0] + t * (chain[i + 1][0] - chain[i][0]), chain[i][1] + t * (chain[i + 1][1] - chain[i][1])]
  }
  return { S, near, at, total: S[S.length - 1] + Math.hypot(chain[0][0] - chain[chain.length - 1][0], chain[0][1] - chain[chain.length - 1][1]) }
}

/** Every frame of the drawn track, in ride order, about every half metre. */
export function allFrames(k: CoasterKit, total: number): TrackFrame[] {
  const out: TrackFrame[] = []
  for (let s = 0; s < total; s += 0.5) {
    const f = k.at(s)
    if (!out.length || Math.hypot(...sub(f.p, out[out.length - 1].p)) > 0.2) out.push(f)
  }
  return out
}
/** Frames i0..i1 re-rolled: the riders' up carried along without twist, plus an even roll that lands on the last frame's (or on `end`); `turn` adds whole turns. */
export function reroll(F: TrackFrame[], i0: number, i1: number, turn = 0, end?: V3) {
  const ups: V3[] = [F[i0].up]
  for (let i = i0 + 1; i <= i1; i++) { const u = ups[ups.length - 1]; ups.push(unit(sub(u, mul(F[i].t, dot(u, F[i].t))))) }
  const last = ups[ups.length - 1], tl = F[i1].t, goal = unit(sub(end ?? F[i1].up, mul(tl, dot(end ?? F[i1].up, tl))))
  const ang = Math.atan2(dot(goal, cross(tl, last)), dot(goal, last)) + turn * 2 * Math.PI
  for (let i = i0; i <= i1; i++) {
    const u = (i - i0) / (i1 - i0), a = ang * u * u * (3 - 2 * u), t = F[i].t, b = ups[i - i0]
    const up = unit(add(mul(b, Math.cos(a)), mul(cross(t, b), Math.sin(a))))
    F[i] = { ...F[i], up, left: cross(up, t) }
  }
  return (ang * 180) / Math.PI
}
/** The low model's track: the kit's broad ribbon on its keel, swept along F. */
export function ribbon(p: Part, F: TrackFrame[], T: { W: number; RAIL: number; DEPTH: number; SPINE: number }, deg = 10, keel = p) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 12 || dot(f.t, l.t) < Math.cos((deg * Math.PI) / 180) || dot(f.up, l.up) < Math.cos((1.3 * deg * Math.PI) / 180)) keep.push(f) }
  keep.push(F[0])
  const at = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u)))
  const sec = (f: TrackFrame) => [at(f, T.W / 2, 0), at(f, -T.W / 2, 0), at(f, -T.W / 2 + 0.15, -T.RAIL), at(f, -T.SPINE / 2, -T.DEPTH), at(f, T.SPINE / 2, -T.DEPTH), at(f, T.W / 2 - 0.15, -T.RAIL)]
  const nor = (f: TrackFrame): V3[] => [f.up, unit(add(mul(f.left, -1), mul(f.up, -0.25))), unit(add(mul(f.left, -1), mul(f.up, -0.5))), mul(f.up, -1), unit(add(f.left, mul(f.up, -0.5))), unit(add(f.left, mul(f.up, -0.25)))]
  for (let i = 0; i + 1 < keep.length; i++) {
    const A = sec(keep[i]), B = sec(keep[i + 1]), N = nor(keep[i]), M = nor(keep[i + 1])
    for (let k = 0; k < 6; k++) {
      const j = (k + 1) % 6, q = k >= 2 && k <= 4 ? keel : p
      q.tri(A[k], A[j], B[j], undefined, undefined, undefined, [N[k], N[k], M[k]])
      q.tri(A[k], B[j], B[k], undefined, undefined, undefined, [N[k], M[k], M[k]])
    }
  }
}
/** How far the feet run on under the ground they stand on. */
export const FOOTING = 0.4
/** Raises the model by FOOTING, keeping whatever stood on the datum down at y = 0, so lake-level bases are sunk like the feet. `by` raises it further where a foot stands below the datum. */
export const cutAtDatum = (parts: Part[], by = FOOTING) => { for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = p.pos[i] < (by > 1 ? -9 : 0.02) ? 0 : Math.max(0, p.pos[i] + by) }
export const clear = (p: Part) => { p.pos.length = p.nrm.length = p.uv.length = 0 }
/** The frames with `s` measured along the rails themselves (the kit's runs along the plan), for coaster-train.ts; `rise` is how far the rails' tops stand over the frames. */
export function measured(F: TrackFrame[], rise = 0): TrackFrame[] {
  let s = 0
  const P = F.map((f) => add(f.p, mul(f.up, rise)))
  return F.map((f, i) => { if (i) s += Math.hypot(...sub(P[i], P[i - 1])); return { ...f, p: P[i], s } })
}
export const nearest = (F: TrackFrame[], q: V3) => F.reduce((a, b) => (Math.hypot(...sub(b.p, q)) < Math.hypot(...sub(a.p, q)) ? b : a))

/**
 * B&M track one step finer: two round rails, the box spine, and the cross
 * ties between them every `tie` m.
 */
export function fineTrack(rail: Part, spine: Part, F: TrackFrame[], o: { gauge: number; r: number; top: number; depth: number; width: number; tie: number; taper?: (f: TrackFrame) => number }) {
  const keep = [F[0]]
  for (const f of F) {
    const l = keep[keep.length - 1]
    if (Math.hypot(...sub(f.p, l.p)) > 6 || dot(f.t, l.t) < Math.cos(0.1) || dot(f.up, l.up) < Math.cos(0.14)) keep.push(f)
  }
  keep.push(F[0])
  const at = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u)))
  for (let i = 0; i + 1 < keep.length; i++) {
    const a = keep[i], b = keep[i + 1]
    for (const sg of [1, -1]) {
      const R = [0, 1, 2, 3, 4].map((k) => (k / 5) * 2 * Math.PI + 0.3)
      const c = (f: TrackFrame) => at(f, (sg * o.gauge) / 2, -o.r)
      R.forEach((x, k) => {
        const y = R[(k + 1) % 5], n = (f: TrackFrame, g: number) => add(mul(f.left, Math.cos(g)), mul(f.up, Math.sin(g)))
        const A = add(c(a), mul(n(a, x), o.r)), B = add(c(a), mul(n(a, y), o.r)), C = add(c(b), mul(n(b, y), o.r)), D = add(c(b), mul(n(b, x), o.r))
        rail.tri(A, B, C, undefined, undefined, undefined, [n(a, x), n(a, y), n(b, y)])
        rail.tri(A, C, D, undefined, undefined, undefined, [n(a, x), n(b, y), n(b, x)])
      })
    }
    const w = o.width / 2
    const q = (f: TrackFrame) => { const d = o.depth * (o.taper?.(f) ?? 1); return [at(f, w, -o.top), at(f, -w, -o.top), at(f, -w, -d), at(f, w, -d)] }
    const A = q(a), B = q(b), N: V3[] = [a.up, mul(a.left, -1), mul(a.up, -1), a.left], M: V3[] = [b.up, mul(b.left, -1), mul(b.up, -1), b.left]
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4
      spine.tri(A[k], A[j], B[j], undefined, undefined, undefined, [N[k], N[k], M[k]])
      spine.tri(A[k], B[j], B[k], undefined, undefined, undefined, [N[k], M[k], M[k]])
    }
  }
  let d = 0
  for (let i = 1; i < F.length; i++) {
    d += Math.hypot(...sub(F[i].p, F[i - 1].p))
    if (d < o.tie) continue
    d = 0
    const f = F[i], g = o.gauge / 2, h = 0.13
    // A plate out to each rail, deeper at the spine.
    for (const sg of [1, -1]) {
      const T = [at(f, 0, -o.top + 0.02), at(f, sg * g, -o.r), at(f, sg * g, -o.r - 0.16), at(f, sg * (o.width / 2), -o.top - 0.35)]
      const s = (v: number) => T.map((q) => add(q, mul(f.t, v)))
      poly(spine, s(h), f.t); poly(spine, s(-h), mul(f.t, -1))
      const X = s(h), Y = s(-h)
      poly(spine, [X[0], X[1], Y[1], Y[0]], f.up)
      poly(spine, [X[2], X[3], Y[3], Y[2]], mul(f.up, -1))
    }
  }
}

export interface Leg { to: V3; feet: P2[]; gz?: number[]; r: number; join?: number }
/** What a support keeps out of: the trains' way, `hw` either side and `hi` over the rails, and the track itself, `w` wide and `depth` deep. */
export interface Way { hw: number; hi: number; w: number; depth: number }
export type Clear = (pts: V3[], r: number, own: number, skip?: number) => boolean
/** Tells whether a tube through `pts` stays clear of the ride. Frame `own` is the one it carries: within `skip` m of it the tube may touch the track's underside, never the rails. */
export function clearOf(F: TrackFrame[], way: Way): Clear {
  const S = [0], C = 4, grid = new Map<string, number[]>()
  for (let i = 1; i < F.length; i++) S.push(S[i - 1] + Math.hypot(...sub(F[i].p, F[i - 1].p)))
  const total = S[S.length - 1]
  // Straights come with few frames: fill them in, so nothing slips between two.
  const D: TrackFrame[] = [], T: number[] = []
  F.forEach((f, i) => {
    D.push(f); T.push(S[i])
    const g = F[i + 1], n = g ? Math.ceil((S[i + 1] - S[i]) / 0.6) : 0
    for (let m = 1; m < n; m++) { const w = (a: V3, b: V3) => add(a, mul(sub(b, a), m / n)), t = unit(w(f.t, g.t)), up = unit(sub(w(f.up, g.up), mul(t, dot(w(f.up, g.up), t)))); D.push({ ...f, p: w(f.p, g.p), t, up, left: cross(up, t) }); T.push(S[i] + ((S[i + 1] - S[i]) * m) / n) }
  })
  D.forEach((f, i) => { const k = `${Math.floor(f.p[0] / C)},${Math.floor(f.p[1] / C)}`, g = grid.get(k); if (g) g.push(i); else grid.set(k, [i]) })
  return (pts, r, own, skip = 7) => {
    for (let n = 0; n + 1 < pts.length; n++) {
      const d = sub(pts[n + 1], pts[n]), L = Math.hypot(...d), N = Math.max(1, Math.ceil(L / 0.35))
      for (let m = 0; m <= N; m++) {
        const c = add(pts[n], mul(d, m / N)), x = Math.floor(c[0] / C), y = Math.floor(c[1] / C)
        for (let a = x - 1; a <= x + 1; a++) for (let b = y - 1; b <= y + 1; b++) for (const j of grid.get(`${a},${b}`) ?? []) {
          const f = D[j], v = sub(c, f.p)
          if (Math.abs(v[2]) > 4.5 || Math.abs(dot(v, f.t)) > 0.45) continue
          const l = Math.abs(dot(v, f.left)), u = dot(v, f.up), ds = Math.abs(T[j] - S[own]), mine = Math.min(ds, total - ds) < skip
          if (l < way.hw + r && u < way.hi + r && u > (mine ? -r * 0.7 - 0.1 : -0.3)) return false
          if (!mine && l < way.w / 2 + r + 0.1 && u <= 0 && u > -way.depth - r - 0.1) return false
        }
      }
    }
    return true
  }
}
/** Ways a leg can be moved to stay clear, the smallest change first: along the track, at the foot, or with a bent head that comes to the spine from the side. */
const MOVES = (() => {
  const out: { cost: number; along: number; foot: P2; bend?: [number, number] }[] = []
  const feet: P2[] = [[0, 0]]
  for (const d of [1, 2, 3, 4.5]) for (let k = 0; k < 8; k++) feet.push([d * Math.cos((k * Math.PI) / 4), d * Math.sin((k * Math.PI) / 4)])
  for (const along of [0, 1, -1, 2, -2, 3.5, -3.5, 5, -5]) for (const foot of feet) {
    const c = 0.5 * Math.abs(along) + 0.8 * Math.hypot(...foot)
    out.push({ cost: c, along, foot })
    for (const deg of [0, 35, -35, 65, -65, 90, -90]) for (const len of [1.7, 2.5, 3.4]) out.push({ cost: c + 1 + 0.25 * len + Math.abs(deg) / 120, along, foot, bend: [(deg * Math.PI) / 180, len] })
  }
  return out.sort((a, b) => a.cost - b.cost)
})()
const lengths = new WeakMap<TrackFrame[], number[]>()
/**
 * The points of a support from `foot` to the track's spine at frame `i`,
 * `depth` under the rails, clear of every train and every other stretch.
 * Undefined when nothing within reach is.
 */
export function reach(free: Clear, F: TrackFrame[], i: number, foot: V3, depth: number, r: number, moves = MOVES): V3[] | undefined {
  let S = lengths.get(F)
  if (!S) { S = [0]; for (let k = 1; k < F.length; k++) S.push(S[k - 1] + Math.hypot(...sub(F[k].p, F[k - 1].p))); lengths.set(F, S) }
  const step = S[S.length - 1] / (F.length - 1)
  for (const m of moves) {
    const j = Math.max(0, Math.min(F.length - 1, i + Math.round(m.along / step))), f = F[j], top = add(f.p, mul(f.up, -depth)), a: V3 = [foot[0] + m.foot[0], foot[1] + m.foot[1], foot[2]]
    let pts: V3[] = [a, top]
    if (m.bend) {
      const [g, len] = m.bend, e = add(top, mul(add(mul(f.up, -Math.cos(g)), mul(f.left, Math.sin(g))), len)), rise = e[2] - a[2]
      if (e[2] > top[2] + 0.8 || rise < 2 || Math.hypot(e[0] - a[0], e[1] - a[1]) > rise * 0.8) continue
      pts = [a, e, top]
    } else if (top[2] - a[2] < 0.6) continue
    if (free(pts, r, j)) return pts
  }
}
/** Draws what `reach` found: a straight tube, or a capped column with an arm across to the spine. */
export function support(p: Part, pts: V3[], r: number, sides: number) {
  if (pts.length < 3) { tube(p, pts, [r, r], sides, true); return }
  const [a, e, top] = pts
  tube(p, [a, add(e, mul(unit(sub(e, a)), r * 1.25))], [r, r], sides, true)
  tube(p, [e, top], [r * 0.85, r * 0.85], sides, true)
}
/**
 * A bored tunnel: everything of `cut` inside the section (offset to the left,
 * height over the rails; counter-clockwise, convex) swept along `F` is taken
 * away, lined dark, and wrapped in a `wall` thick shell of `skin`. A `blind`
 * one is closed at its far end. The section stands upright, or with `tilt`
 * square to the rails, for a track that falls.
 */
export function bore(cut: Part[], skin: Part, dark: Part, F: { p: V3; left: V3; t?: V3; up?: V3 }[], section: P2[], wall: number, blind = false, tilt = false) {
  const L = F.map((f) => (tilt ? f.left : unit([f.left[0], f.left[1], 0]))), T = L.map((l, i): V3 => (tilt ? F[i].t! : [l[1], -l[0], 0]))
  const at = (i: number, [l, u]: P2): V3 => add(F[i].p, add(mul(L[i], l), tilt ? mul(F[i].up!, u) : [0, 0, u]))
  const mid = mul(section.reduce((a, q): V3 => [a[0] + q[0], a[1] + q[1], 0], [0, 0, 0] as V3), 1 / section.length)
  const wide = section.map(([l, u]): P2 => { const d = Math.hypot(l - mid[0], u - mid[1]); return [l + ((l - mid[0]) / d) * wall, u + ((u - mid[1]) / d) * wall] })
  const n = section.length
  type C = { q: V3; n: V3 }
  for (let i = 0; i + 1 < F.length; i++) {
    const c = mul(add(at(i, [mid[0], mid[1]]), at(i + 1, [mid[0], mid[1]])), 0.5)
    // Half spaces the bored piece lies in: q inside when dot(q - o, m) < 0.
    const planes = section.map((s, k) => { const a = at(i, s), b = at(i + 1, s), d = at(i, section[(k + 1) % n]), m = unit(cross(sub(d, a), sub(b, a))); return { o: a, m: dot(sub(c, a), m) < 0 ? m : mul(m, -1) } })
    planes.push({ o: F[i].p, m: mul(T[i], dot(sub(c, F[i].p), T[i]) < 0 ? 1 : -1) }, { o: F[i + 1].p, m: mul(T[i + 1], dot(sub(c, F[i + 1].p), T[i + 1]) < 0 ? 1 : -1) })
    for (const p of cut) {
      const pos = p.pos, nrm = p.nrm, uv = p.uv
      p.pos = []; p.nrm = []; p.uv = []
      for (let t = 0; t < pos.length; t += 9) {
        let rest: C[] = [0, 3, 6].map((j) => ({ q: [pos[t + j], -pos[t + j + 2], pos[t + j + 1]], n: [nrm[t + j], -nrm[t + j + 2], nrm[t + j + 1]] }))
        const out: C[][] = []
        for (const { o, m } of planes) {
          const h = rest.map((v) => dot(sub(v.q, o), m)), a: C[] = [], b: C[] = []
          rest.forEach((v, k) => {
            const w = rest[(k + 1) % rest.length], x = h[k], y = h[(k + 1) % rest.length]
            ;(x >= 0 ? a : b).push(v)
            if (x >= 0 !== y >= 0) { const g = x / (x - y), e = { q: add(v.q, mul(sub(w.q, v.q), g)), n: unit(add(v.n, mul(sub(w.n, v.n), g))) }; a.push(e); b.push(e) }
          })
          if (a.length > 2) out.push(a)
          rest = b
          if (rest.length < 3) break
        }
        if (rest.length < 3) { p.pos.push(...pos.slice(t, t + 9)); p.nrm.push(...nrm.slice(t, t + 9)); p.uv.push(...uv.slice((t / 9) * 6, (t / 9) * 6 + 6)); continue }
        for (const g of out) for (let k = 1; k + 1 < g.length; k++) if (Math.hypot(...cross(sub(g[k].q, g[0].q), sub(g[k + 1].q, g[0].q))) > 1e-4) p.tri(g[0].q, g[k].q, g[k + 1].q, undefined, undefined, undefined, [g[0].n, g[k].n, g[k + 1].n])
      }
    }
  }
  for (let i = 0; i + 1 < F.length; i++) for (let k = 0; k < n; k++) {
    const j = (k + 1) % n, e = sub(at(i, section[j]), at(i, section[k])), o = cross(T[i], e), c = sub(at(i, section[k]), at(i, [mid[0], mid[1]])), out = dot(o, c) > 0 ? o : mul(o, -1)
    poly(dark, [at(i, section[k]), at(i, section[j]), at(i + 1, section[j]), at(i + 1, section[k])], mul(out, -1))
    poly(skin, [at(i, wide[k]), at(i, wide[j]), at(i + 1, wide[j]), at(i + 1, wide[k])], out)
  }
  if (blind) poly(dark, section.map((q) => at(F.length - 1, q)), sub(F[0].p, F[F.length - 1].p))
  for (const [i, s] of [[0, -1], [F.length - 1, 1]]) for (let k = 0; k < n; k++) { const j = (k + 1) % n; poly(skin, [at(i, section[k]), at(i, section[j]), at(i, wide[j]), at(i, wide[k])], mul(T[i], s * Math.sign(dot(T[i], sub(F[F.length - 1].p, F[0].p))))) }
}
/** Walls round a plan ring with a doorway wherever the track `F` runs through them, dark behind. */
export function openWalls(p: Part, dark: Part, ring: P2[], z0: number, z1: number, F: TrackFrame[], o = { half: 1.7, under: 1.5, over: 2.3 }) {
  const area = ring.reduce((s, q, i) => s + q[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * q[1], 0)
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n = mul([d[1], -d[0], 0], Math.sign(area))
    const W = (x: number, z: number, inn = 0): V3 => [a[0] + d[0] * x - n[0] * inn, a[1] + d[1] * x - n[1] * inn, z]
    const cuts: [number, number, number, number][] = []
    for (let j = 0; j + 1 < F.length; j++) {
      const P = F[j].p, Q = F[j + 1].p, u = dot(sub(P, W(0, 0)) as V3, n), v = dot(sub(Q, W(0, 0)) as V3, n)
      if (u * v > 0 || u === v || Math.hypot(...sub(Q, P)) > 3) continue
      const c = add(P, mul(sub(Q, P), u / (u - v))), x = dot(sub(c, W(0, 0)) as V3, d), h = o.half / Math.max(0.5, Math.abs(dot(F[j].t, n)))
      if (x < -h || x > L + h || c[2] < z0 || c[2] - o.under > z1) continue
      cuts.push([Math.max(0.05, x - h), Math.min(L - 0.05, x + h), Math.max(z0, c[2] - o.under), Math.min(z1 - 0.12, c[2] + o.over)])
    }
    cuts.sort((x, y) => x[0] - y[0])
    let x = 0
    const face = (x0: number, x1: number, y0: number, y1: number) => { if (x1 - x0 > 0.01 && y1 - y0 > 0.01) poly(p, [W(x0, y0), W(x1, y0), W(x1, y1), W(x0, y1)], n) }
    for (const [x0, x1, y0, y1] of cuts) {
      face(x, x0, z0, z1); face(x0, x1, z0, y0); face(x0, x1, y1, z1); x = x1
      const D = 1.4
      poly(dark, [W(x0, y0, D), W(x1, y0, D), W(x1, y1, D), W(x0, y1, D)], n)
      poly(p, [W(x0, y0), W(x0, y0, D), W(x0, y1, D), W(x0, y1)], d); poly(p, [W(x1, y0), W(x1, y0, D), W(x1, y1, D), W(x1, y1)], mul(d, -1))
      poly(dark, [W(x0, y1), W(x1, y1), W(x1, y1, D), W(x0, y1, D)], [0, 0, -1]); poly(p, [W(x0, y0), W(x1, y0), W(x1, y0, D), W(x0, y0, D)], [0, 0, 1])
    }
    face(x, L, z0, z1)
  })
}
/**
 * Hand-placed supports: from the track nearest `to` (park x, y and height
 * over the datum) down to each foot. Feet stop at the datum, never below.
 * `train` is how far the seats reach to either side of the track and over it,
 * where the legs must clear more than the usual way. Returns the lines drawn,
 * one for each foot in turn.
 */
export function legs(p: Part, k: CoasterKit, F: TrackFrame[], list: Leg[], depth: number, sides: number, plinth?: Part, low = 0, train = { hw: 0.85, hi: 1.9 }) {
  const free = clearOf(F, { ...train, w: k.track.W, depth: k.track.DEPTH }), lost: string[] = [], drawn: (V3[] | undefined)[] = []
  // Feet stop at grade; `cutAtDatum` then sinks every base FOOTING under it.
  for (const l of list) {
    const [x, y] = k.toModel([l.to[0], l.to[1]]), f = nearest(F, [x, y, l.to[2]]), i = F.indexOf(f)
    for (const [n, q] of l.feet.entries()) {
      const at = k.toModel(q), grade = l.gz ? l.gz[n] : k.ground(at[0], at[1]), g = Math.max(low, grade - FOOTING)
      const pts = reach(free, F, i, [at[0], at[1], g], depth - 0.25, l.r)
      drawn.push(pts)
      if (!pts) { lost.push(q.join(',')); continue }
      const [fx, fy] = pts[0], top = pts[1]
      support(p, pts, l.r, sides)
      if (plinth) {
        const s = l.r * 1.9
        walls(plinth, [[fx - s, fy - s], [fx + s, fy - s], [fx + s, fy + s], [fx - s, fy + s]], g, grade + 0.7)
        poly(plinth, [[fx - s, fy - s, grade + 0.7], [fx + s, fy - s, grade + 0.7], [fx + s, fy + s, grade + 0.7], [fx - s, fy + s, grade + 0.7]], [0, 0, 1])
        // The bolted flanges that break up the real columns.
        const L = Math.hypot(...sub(top, [fx, fy, g])), d = unit(sub(top, [fx, fy, g]))
        for (let z = 9; z < L - 4; z += 11) { const c: V3 = add([fx, fy, g], mul(d, z)); tube(p, [c, add(c, mul(d, 0.3))], [l.r * 1.28, l.r * 1.28], sides, 'both') }
      }
    }
  }
  if (lost.length) console.log('no clear way for the legs at', lost.join(' | '))
  return drawn
}

/** Walkways beside the track: a plate `w` wide outside each rail, `off` m out, and in the detail model its handrail. */
export function catwalk(p: Part, F: TrackFrame[], o: { off: number; w: number; dz: number; sides?: number[]; rail?: Part }) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > (o.rail ? 3 : 7) || dot(f.t, l.t) < Math.cos(0.16)) keep.push(f) }
  if (keep[keep.length - 1] !== F[F.length - 1]) keep.push(F[F.length - 1])
  for (const sg of o.sides ?? [1, -1]) {
    const at = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, sg * l), mul(f.up, u)))
    const sec = (f: TrackFrame) => [at(f, o.off, o.dz), at(f, o.off + o.w, o.dz), at(f, o.off + o.w, o.dz - 0.35), at(f, o.off, o.dz - 0.35)]
    for (let i = 0; i + 1 < keep.length; i++) {
      const a = keep[i], b = keep[i + 1], A = sec(a), B = sec(b), N: V3[] = [a.up, mul(a.left, sg), mul(a.up, -1), mul(a.left, -sg)]
      for (let j = 0; j < 4; j++) poly(p, [A[j], A[(j + 1) % 4], B[(j + 1) % 4], B[j]], N[j])
      if (o.rail) {
        const h = (f: TrackFrame, u: number) => at(f, o.off + o.w - 0.05, o.dz + u)
        for (const u of [0.6, 1.15]) tube(o.rail, [h(a, u), h(b, u)], [0.05, 0.05], 3)
        tube(o.rail, [h(a, 0), h(a, 1.15)], [0.05, 0.05], 3)
      }
    }
    for (const [f, s] of [[keep[0], -1], [keep[keep.length - 1], 1]] as [TrackFrame, number][]) poly(p, sec(f), mul(f.t, s))
  }
}

/** Metres per degree the map uses about the park frame's origin. */
export const ORIGIN: P2 = [9.8785, 53.0244]
export const toLonLat = ([x, y]: P2): P2 => [ORIGIN[0] + x / (111195 * Math.cos((ORIGIN[1] * Math.PI) / 180)), ORIGIN[1] + y / 111195]

// ---------------------------------------------------------------- Krake ----
const LAKE = 71.5
const CHAIN: P2[] = [
  // station, lift, the curve on top and the holding brake
  [-44.5, 72.3], [-38, 65.8], [-33, 60.6], [-29, 56.7], [-24.5, 52.6], [-20, 48.7], [-15.4, 44.9], [-9, 39.6], [-2.8, 34.6], [3.2, 29.9], [9.5, 25.0],
  [14.5, 20.9], [18.5, 17.8], [22.5, 15.8], [26.7, 15.4], [30.3, 17.0], [33.2, 20.2], [35.7, 23.6], [38.5, 27.1],
  // drop, splashdown and Immelmann (drawn from POINTS, not from here)
  [50, 40.4], [60, 52], [70, 63.6], [76, 70.5], [78.6, 74.2], [74.4, 73.4], [66.8, 70], [60.5, 65.3], [52.8, 57.6], [46, 52.0], [39.6, 47.4],
  // camelback, the turn round the island, final brakes
  [32.8, 42.8], [26, 38.6], [20.2, 34.8], [14.5, 30.9], [9, 27.2], [3.6, 23.9], [-1, 21.7], [-5, 20.6], [-9.3, 20.5], [-13.4, 21.8], [-17.0, 24.2], [-19.9, 27.2],
  [-21.7, 30.6], [-22.7, 34.4], [-23.4, 38.2], [-24.3, 42.1], [-25.4, 46], [-27.6, 53], [-31.4, 65], [-34.6, 75.5], [-37.1, 83.8],
  // turnaround back into the station
  [-38.3, 87.5], [-40.4, 91], [-43.4, 93.8], [-47.3, 95.1], [-51.2, 94.5], [-54.0, 92], [-55.3, 88.3], [-54.8, 84.4], [-52.4, 80.6], [-48.6, 76.5],
]
const GROUND = {
  x0: -70, y0: 0, step: 10, base: 0,
  rows: [
    [78.6, 78.5, 78.5, 78.2, 77.8, 77.1, 76.4, 76.1, 73.8, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3],
    [78.6, 78.6, 78.5, 78.3, 77.9, 77.2, 76.6, 76.1, 74.4, 72.4, 72.2, 72.3, 72.3, 72.3, 72.3, 72.3, 72.5, 73.0],
    [78.6, 78.6, 78.5, 78.2, 77.9, 77.6, 76.8, 76.3, 74.7, 72.7, 71.6, 71.7, 72.2, 72.3, 72.3, 72.3, 73.0, 72.9],
    [78.6, 78.5, 78.3, 78.2, 78.0, 77.7, 77.2, 76.6, 75.5, 72.8, 71.9, 71.5, 71.6, 72.3, 72.3, 72.5, 73.0, 73.0],
    [78.4, 78.3, 78.2, 78.1, 77.8, 77.6, 77.4, 76.8, 75.5, 73.5, 72.0, 71.7, 71.6, 71.7, 72.1, 72.5, 73.0, 73.0],
    [78.3, 78.5, 78.7, 79.3, 78.5, 77.7, 77.5, 77.4, 75.8, 75.1, 72.7, 72.0, 71.6, 71.5, 71.7, 72.1, 73.0, 72.9],
    [78.2, 78.3, 79.4, 79.3, 78.7, 77.8, 77.8, 77.4, 77.6, 77.3, 75.5, 72.5, 72.1, 71.6, 71.5, 72.3, 73.3, 73.1],
    [78.1, 79.4, 78.2, 78.1, 79.4, 79.0, 77.2, 75.2, 77.7, 77.4, 77.1, 76.8, 74.7, 72.0, 71.9, 73.2, 74.3, 74.1],
    [78.2, 79.2, 77.4, 78.4, 77.9, 77.3, 76.3, 77.4, 77.5, 77.6, 77.3, 76.8, 75.0, 72.9, 73.4, 75.4, 75.7, 74.3],
    [78.3, 78.2, 77.4, 77.4, 77.1, 76.8, 75.6, 77.8, 77.5, 78.4, 76.1, 76.8, 76.6, 76.4, 76.2, 76.1, 76.8, 74.8],
    [78.2, 77.4, 76.9, 76.8, 76.0, 75.9, 77.9, 77.4, 79.9, 77.6, 74.8, 74.7, 76.4, 76.5, 76.8, 77.5, 77.5, 75.5],
    [76.6, 77.4, 77.5, 77.4, 77.4, 77.4, 77.3, 77.6, 80.9, 79.0, 75.6, 73.2, 73.4, 75.0, 76.0, 77.1, 76.6, 75.0],
  ],
}
const line = along(CHAIN), gnd = terrain(GROUND)
/** Height above the local ground of a rail `h` m over the lake at chain distance s. */
const rel = (s: number, h: number) => { const [x, y] = line.at(s); return h + LAKE - gnd(x, y) }
const S = (x: number, y: number, after = 0, before = Infinity) => line.near(x, y, after, before)

// Heights over the lake, from the 2017 height model less the handrails.
const sBrake = S(38.5, 27.1, 0, 140), sValley = S(39.6, 47.4, sBrake + 80)
const EL: { name: string; s: number; h: number; r?: number; pitch?: number }[] = [
  { name: 'station', s: 0, h: 7.7 },
  { name: 'lift foot', s: S(-31, 58.6, 0, 60), h: 7.9, r: 12 },
  { name: 'lift crest', s: S(5.5, 28.1, 0, 90), h: 41.3, r: 14 },
  { name: 'curve', s: S(18.5, 17.8, 0, 110), h: 40.6 },
  { name: 'holding brake', s: sBrake - 6, h: 40.5 },
  { name: 'brake edge', s: sBrake + 1, h: 40.5 },
  { name: '(window)', s: sBrake + 6, h: 40.5 },
  { name: '(window)', s: sValley - 22, h: 2.6 },
  { name: 'valley', s: sValley + 2, h: 2.4, r: 20 },
  { name: 'camelback', s: S(16.5, 32.3, sValley), h: 17.6, r: 16 },
  { name: 'dip', s: S(-7, 20.5, sValley), h: 9.8, r: 40 },
  { name: 'brake run', s: S(-23.6, 39.2, sValley), h: 16.4, r: 40 },
  { name: 'end of brakes', s: S(-36.6, 82, sValley), h: 12.4, r: 60 },
  { name: 'turnaround', s: S(-47.3, 95.1, sValley), h: 8.6, r: 60 },
]
/** The drop, splashdown and Immelmann: park x, y and rail height over the lake. */
const U: P2 = [0.654, 0.757]
const dn = (d: number, h: number): V3 => [38.5 + U[0] * d, 27.1 + U[1] * d, h]
/** Crest arc off the brake's edge, a straight 87° fall, and the pull-out to the water, every 1.5 m. */
const DROP: V3[] = (() => {
  const out: V3[] = [], th = (87 * Math.PI) / 180, R1 = 5, R2 = 17, top = 40.5, low = 1.0
  const x1 = R1 * Math.sin(th), z1 = top - R1 * (1 - Math.cos(th)), z2 = low + R2 * (1 - Math.cos(th)), x2 = x1 + (z1 - z2) / Math.tan(th)
  for (let a = 0.25; a < 1; a += 0.25) out.push(dn(R1 * Math.sin(th * a), top - R1 * (1 - Math.cos(th * a))))
  for (let u = 0; u < 1; u += 0.125) out.push(dn(x1 + (x2 - x1) * u, z1 + (z2 - z1) * u))
  for (let a = 1; a >= 0; a -= 1 / 14) out.push(dn(x2 + R2 * (Math.sin(th) - Math.sin(th * a)), low + R2 * (1 - Math.cos(th * a))))
  return out
})()
const POINTS: V3[] = [
  ...DROP, dn(32, 0.9), dn(37, 0.9), dn(43, 1.3),
  dn(49, 2.9), dn(54.6, 6.6), [77.4, 72.0, 12], [79, 74.0, 18.2], [77.9, 74.5, 23.2], [74.6, 73.4, 26.1], [70.6, 71.8, 26.6], [66.8, 69.8, 25.4], [63.4, 67.4, 22.6],
  [60.4, 64.8, 18.6], [57.6, 62.1, 14], [54.9, 59.6, 9.8], [52.0, 57.0, 6.5], [48.8, 54.3, 4.3], [45.2, 51.6, 3.0],
]

const STEEL = finish('krake-steel', 0x504c55, 0.6)
const TIMBER = finish('wreck-timber', 0x5f544e)
const FLESH = finish('kraken-pink', 0xdda795)
const BONE = finish('kraken-bone', 0xe9dcc0)
const STONE = finish('ruin-stone', 0xa39c90)
const ROOF = finish('slate-green', 0x8a928b)

// Real columns, their feet read off the aerials' plinths and the height model.
const LEGS: Leg[] = [
  { to: [-13.8, 43.6, 21], feet: [[-11.6, 47], [-16.6, 40.6]], gz: [77.4, 77.7], r: 0.4 },
  { to: [0.2, 32.3, 40], feet: [[3.8, 38.4], [-4, 27.6]], gz: [76.3, 76.8], r: 0.5 },
  { to: [13.4, 21.8, 41], feet: [[16.6, 28], [10.6, 15]], gz: [74.0, 74.6], r: 0.55 },
  { to: [22.5, 15.8, 40], feet: [[22.5, 15.8]], gz: [72.1], r: 0.55 },
  { to: [32.4, 19.2, 40], feet: [[27.0, 24.4], [38.0, 15.6]], gz: [72.0, 71.9], r: 0.6 },
  { to: [37.6, 26, 40], feet: [[28.3, 23.2], [38.6, 17]], gz: [71.8, 71.9], r: 0.6 },
  { to: [20.5, 35.0, 17], feet: [[20.5, 35.0]], gz: [72.9], r: 0.4 },
  { to: [12.6, 29.7, 17], feet: [[14.4, 26.6], [11, 32.6]], gz: [74.6, 74.8], r: 0.4 },
  { to: [27.6, 39.6, 11], feet: [[27.6, 39.6]], gz: [72.1], r: 0.4 },
  { to: [2.6, 23.4, 12], feet: [[1.6, 25.4], [3.2, 21.4]], gz: [76.5, 76.5], r: 0.35 },
  { to: [-9.3, 20.5, 10], feet: [[-9.3, 20.5]], gz: [76.7], r: 0.35 },
  { to: [-20.4, 28, 13], feet: [[-20.4, 28], [-24, 26]], gz: [77.7, 77.9], r: 0.35 },
  { to: [-23.4, 38.2, 16], feet: [[-23.4, 38.2], [-27.2, 37.4]], gz: [77.8, 77.9], r: 0.35 },
  { to: [-26.4, 49.2, 15], feet: [[-28.6, 48.5], [-24.2, 49.9]], gz: [77.5, 77.2], r: 0.35 },
  { to: [-29.5, 59, 14], feet: [[-31.7, 58.3], [-27.3, 59.7]], gz: [78.2, 79.0], r: 0.35 },
  { to: [-32.6, 69, 13], feet: [[-34.8, 68.3], [-30.4, 69.7]], gz: [79.3, 79.5], r: 0.35 },
  { to: [-35.6, 78.7, 12], feet: [[-37.8, 78], [-33.4, 79.4]], gz: [78.7, 78.6], r: 0.35 },
  { to: [-40.4, 91, 10], feet: [[-40.4, 91]], gz: [77.6], r: 0.35 },
  // Immelmann
  { to: [66.4, 69.7, 26], feet: [[61.8, 76], [68.4, 64.8]], gz: [72.2, 71.6], r: 0.5 },
  { to: [56.8, 61.4, 12], feet: [[56.8, 61.4]], gz: [71.8], r: 0.45 },
  { to: [49.4, 54.8, 4], feet: [[49.4, 54.8]], gz: [71.8], r: 0.4 },
  { to: [78.7, 73.8, 17], feet: [[82.4, 78.0], [84.4, 74.6]], gz: [75.2, 74.9], r: 0.45 },
  { to: [74.6, 68.8, 6], feet: [[77.4, 72.1]], gz: [73.0], r: 0.4 },
]

/** The way the seats need, the bolted flanges of the columns kept clear too: six abreast, the last row the highest. */
const SEATS = { hw: 2.08, hi: 2.68 }

const STATION: P2[] = [[-55.4, 66.6], [-49.8, 71.3], [-44.4, 66.3], [-39.3, 71.2], [-35.9, 67.6], [-37.4, 63.2], [-36.4, 58.6], [-41.2, 57.4], [-46.6, 56.8]]
/** Everything but the track, the station's walls and its track and station roof. `fine` is the detail model. */
function theme(k: CoasterKit, F: TrackFrame[], fine: boolean, P: Record<'steel' | 'timber' | 'flesh' | 'bone' | 'stone' | 'roof', Part>) {
  const D = k.track.DEPTH, g = k.ground
  const M = (x: number, y: number, z: number): V3 => { const [a, b] = k.toModel([x, y]); return [a, b, z] }
  const R2 = (r: P2[]) => r.map((q) => k.toModel(q))
  legs(P.steel, k, F, LEGS.map((l) => ({ ...l, gz: l.gz!.map((z) => z - LAKE) })), D, fine ? 10 : 6, fine ? P.stone : undefined, 0, fine ? SEATS : undefined)

  // Walkways up the lift, round the top and along the holding brake; along the final brakes.
  const part = (a: number, b: number) => F.filter((f) => f.s >= a && f.s <= b)
  const sAt = (s: number) => k.at(s).s
  catwalk(P.steel, part(sAt(S(-24, 52.2, 0, 60)), sAt(sBrake)), { off: 1.25, w: 1.2, dz: -0.35, rail: fine ? P.steel : undefined })
  const b0 = sAt(S(-25.0, 45, sValley)), b1 = sAt(S(-37.4, 85, sValley))
  if (fine) {
    // The seats on the lift pass under the brakes' right side, so that walk stops either side of them.
    const gap = nearest(F.filter((f) => f.s > b0 && f.s < b1), M(-26.6, 51.2, 14.6)).s, o = { off: 1.25, w: 1.1, dz: -0.35, rail: P.steel }
    catwalk(P.steel, part(b0, b1), { ...o, sides: [1] }); for (const q of [part(b0, gap - 3.4), part(gap + 3.4, b1)]) catwalk(P.steel, q, { ...o, sides: [-1] })
  } else catwalk(P.steel, part(b0, b1), { off: 1.25, w: 1.1, dz: -0.35 })
  // The machinery platform hung under the holding brake's end, and the green boxes on the crest.
  {
    const f = k.at(sBrake - 3.2)
    slab(P.steel, add(f.p, mul(f.up, -2.1)), mul(f.t, 4.2), mul(f.left, 2.5), mul(f.up, 0.45))
    for (const sg of [1, -1]) { const q = k.at(S(6, 28, 0, 100)); slab(P.roof, add(q.p, add(mul(q.left, sg * (fine ? 2.45 : 2.2)), mul(q.up, 0.45))), mul(q.t, 1.1), mul(q.left, 0.4), mul(q.up, 0.7)) }
  }
  // The portal that carries the foot of the drop, in front of the mouth.
  {
    const f = nearest(F, M(41.9, 31, 14.6)), top = add(f.p, mul(f.up, -D)), n: V3 = [-U[1], U[0], 0]
    const A = add(top, mul(n, 1.25)), B = add(top, mul(n, -1.25)), foot = (sg: number): V3 => { const q = add(add(top, mul(n, sg * 3.4)), [-0.6, -0.7, 0]); return [q[0], q[1], 0] }
    tube(P.steel, [foot(1), A], [0.5, 0.5], fine ? 10 : 6); tube(P.steel, [foot(-1), B], [0.5, 0.5], fine ? 10 : 6)
    tube(P.steel, [add(A, mul(n, 0.35)), add(B, mul(n, -0.35))], [0.55, 0.55], fine ? 10 : 6, 'both')
  }

  // ---- the wreck, going down by the bow, and the kraken's mouth in its stern.
  // (u along the hull towards the bow, v to port, z over the lake)
  const H = (u: number, v: number, z: number) => M(43 + U[0] * u - U[1] * v, 33 + U[1] * u + U[0] * v, z)
  // The close-up model's hull is built apart, to be opened where the train runs through it.
  const main = P, hull = { steel: new Part(), timber: new Part(), flesh: new Part(), roof: new Part() }
  if (fine) P = { ...P, ...hull }
  const dirU: V3 = [U[0], U[1], 0], dirV: V3 = [-U[1], U[0], 0]
  // Sections: top (u, z, half width) and bottom.
  const SEC: [number, number, number, number, number, number][] = [
    [2, 15.4, 5.3, -5, 6.2, 4.4],
    [8.2, 12, 6.8, 2.6, 0, 4.6],
    [8.6, 7.6, 6.9, 3.2, 0, 4.8],
    [15.6, 6.3, 5.4, 11.5, 0, 3.6],
    // The bow is wide enough for the cars in the close-up model.
    fine ? [21.6, 8.4, 2.35, 18.6, 0, 2.25] : [21.6, 8.4, 1.75, 18.6, 0, 1.6],
  ]
  const ring = (q: typeof SEC[0]) => [H(q[0], q[2], q[1]), H(q[0], -q[2], q[1]), H(q[3], -q[5], q[4]), H(q[3], q[5], q[4])]
  for (let i = 0; i + 1 < SEC.length; i++) {
    const A = ring(SEC[i]), B = ring(SEC[i + 1])
    // The deck, weathered grey planks; the sides and the bottom of black timber.
    poly(i === 1 ? P.timber : P.roof, [A[0], A[1], B[1], B[0]], i === 1 ? dirU : [0, 0, 1])
    for (const [a, b, n] of [[1, 2, mul(dirV, -1)], [3, 0, dirV]] as [number, number, V3][]) {
      poly(P.timber, [A[a], A[b], B[b]], n, i === 3); poly(P.timber, [A[a], B[b], B[a]], n, i === 3) // the open bow shows its inside
    }
    if (i === 0) poly(P.timber, [A[2], A[3], B[3], B[2]], add(mul(dirU, -1), [0, 0, -1]))
  }
  {
    // The bow stands open where the train splashes out: planks across the top, the dark hold behind.
    const B = ring(SEC[4]), A = ring(SEC[3]), half = (a: V3, b: V3, k: number) => add(a, mul(sub(b, a), k))
    poly(P.timber, [B[0], B[1], half(B[1], B[2], 0.42), half(B[0], B[3], 0.42)], dirU)
    poly(P.steel, B.map((q, i) => half(A[i], q, 0.45)), dirU, true)
  }
  const st = ring(SEC[0]), aft = unit([-U[0] * 9.2, -U[1] * 9.2, 7])
  poly(P.timber, [st[0], st[1], st[2], st[3]], aft)
  // The step up to the after deck, the bulwarks and the broken rail along both sides.
  const wale = (u0: number, z0: number, w0: number, u1: number, z1: number, w1: number, h: number, posts: number) => {
    for (const sg of [1, -1]) {
      const a = H(u0, sg * w0, z0 - (fine ? 0 : 0.5)), b = H(u1, sg * w1, z1 - (fine ? 0 : 0.5)), o = mul(dirV, sg * 0.18), up: V3 = [0, 0, h + 0.4]
      if (!fine) { poly(P.timber, [add(a, o), add(b, o), add(add(b, o), up), add(add(a, o), up)], o); poly(P.timber, [sub(a, o), sub(b, o), add(sub(b, o), up), add(sub(a, o), up)], mul(o, -1)); poly(P.timber, [add(add(a, o), up), add(add(b, o), up), add(sub(b, o), up), add(sub(a, o), up)], [0, 0, 1]); continue }
      const d = sub(b, a)
      slab(P.timber, add(add(a, mul(d, 0.5)), [0, 0, 0.15]), mul(d, 0.5), o, [0, 0, 0.3])
      slab(P.timber, add(add(a, mul(d, 0.5)), [0, 0, h]), mul(d, 0.5), o, [0, 0, 0.12])
      for (let i = 0; i <= posts; i++) { const c = add(a, mul(d, i / posts)); slab(P.timber, add(c, [0, 0, h / 2 + (i % 3 === 1 ? 0.3 : 0)]), mul(unit(d), 0.14), o, [0, 0, h / 2 + (i % 3 === 1 ? 0.35 : 0)]) }
    }
  }
  wale(2.3, 15.3, 5.2, 8, 12.1, 6.6, 1, 7)
  wale(9, 7.6, 6.7, 15.5, 6.3, 5.3, 0.9, 8)
  wale(15.8, 6.3, 5.2, 21.3, 8.3, fine ? 2.35 : 1.75, 0.9, 6)

  // Windows of the stern gallery, and gun ports, on both sides of the hull.
  const side = (u: number, z: number, sg: number) => {
    // A point on the hull's side: between the sections, straight from top to bottom.
    for (let i = 0; i + 1 < SEC.length; i++) {
      const A = SEC[i], B = SEC[i + 1]
      for (let t = 0; t <= 1.0001; t += 0.02) {
        const top = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t], bot = [A[3] + (B[3] - A[3]) * t, A[4] + (B[4] - A[4]) * t, A[5] + (B[5] - A[5]) * t]
        const w = (top[1] - z) / (top[1] - bot[1])
        if (w < 0 || w > 1) continue
        if (Math.abs(top[0] + (bot[0] - top[0]) * w - u) < 0.12) return H(u, sg * (top[2] + (bot[2] - top[2]) * w), z)
      }
    }
    return H(u, sg * 6, z)
  }
  for (const sg of [1, -1]) {
    // Along the sloping stern: dark latticed lights, set flat on the hull's leaning side.
    const al0 = unit([U[0] * 6.2, U[1] * 6.2, -3.4])
    const frame = (u: number, z: number) => {
      const c = side(u, z, sg), a = sub(side(u + 0.6, z, sg), c), b = sub(side(u, z - 0.6, sg), c)
      let out = unit(cross(a, b))
      if (dot(out, mul(dirV, sg)) < 0) out = mul(out, -1)
      const al = unit(sub(al0, mul(out, dot(al0, out))))
      let upv = cross(out, al)
      if (upv[2] < 0) upv = mul(upv, -1)
      return { c, out, al, upv }
    }
    const win = (u: number, z: number, w: number, h: number) => {
      const { c, out, al, upv } = frame(u, z)
      slab(P.steel, c, mul(al, w), mul(out, 0.12), mul(upv, h))
      if (fine) {
        for (const e of [-1, 1]) { slab(P.timber, add(c, mul(al, e * w)), mul(al, 0.13), mul(out, 0.28), mul(upv, h + 0.13)); slab(P.timber, add(c, mul(upv, e * h)), mul(al, w + 0.13), mul(out, 0.28), mul(upv, 0.13)) }
        slab(P.timber, c, mul(al, 0.07), mul(out, 0.18), mul(upv, h)); slab(P.timber, c, mul(al, w), mul(out, 0.18), mul(upv, 0.07))
      }
    }
    win(1.2, 12.4, 0.8, 1.05); win(4.6, 10.6, 0.8, 1.05)
    // The carved beast's head between the lights, in pale grey.
    { const { c, out, al, upv } = frame(2.9, 11.9); slab(P.stone, c, mul(al, fine ? 0.4 : 0.5), mul(out, 0.5), mul(upv, 0.65)); if (fine) { slab(P.stone, add(add(c, mul(out, 0.6)), mul(upv, -0.15)), mul(al, 0.25), mul(out, 0.3), mul(upv, 0.3)); win(6.9, 10.2, 0.6, 0.8) } }
    // The row of small carvings under them.
    if (fine) for (let i = 0; i < 5; i++) { const { c, out, al, upv } = frame(0.4 + i * 1.35, 10.6 - i * 0.75); slab(P.stone, c, mul(al, 0.16), mul(out, 0.2), mul(upv, 0.42)) }
    const port = (u: number, z: number) => {
      const { c, out, al, upv } = frame(u, z)
      slab(P.stone, c, mul(al, 0.75), mul(out, 0.16), mul(upv, 0.75))
      if (fine) { slab(P.steel, add(c, mul(out, 0.1)), mul(al, 0.52), mul(out, 0.1), mul(upv, 0.52)); tube(P.steel, [c, add(c, mul(out, 1.0))], [0.32, 0.26], 8, true) }
    }
    for (const [u, z] of [[9.8, 4.6], [11.6, 3.4], [13.6, 4.9], [13.4, 2.4]]) port(u, z)
    // The rubbing strakes that show the hull is planked.
    if (fine) for (const w of [0.3, 0.55, 0.8]) for (let i = 1; i < SEC.length - 1; i++) {
      if (i === 1) continue
      const pt = (q: typeof SEC[0]) => H(q[0] + (q[3] - q[0]) * w, sg * (q[2] + (q[5] - q[2]) * w + 0.04), q[1] + (q[4] - q[1]) * w)
      const a = pt(SEC[i]), b = pt(SEC[i + 1]), d = mul(sub(b, a), 0.5)
      slab(P.timber, add(a, d), d, mul(dirV, sg * 0.12), [0, 0, 0.16])
    }
  }

  // The mouth: a pink lip round a dark throat, teeth standing up out of it.
  {
    const e1 = dirV, e2 = unit(sub(st[0], st[3]) as V3), e2f = unit(sub(e2, mul(dirV, dot(e2, dirV)))), c = add(H(-1.1, 0, 11.35), mul(e2f, fine ? 1.75 : 0.9))
    const N = fine ? 28 : 16
    // Lip profile: throat edge, crest, outer skirt hanging over the timber.
    const prof: [number, number][] = fine ? [[0.62, 0.2], [0.68, 1.0], [0.78, 1.35], [0.92, 1.1], [1.04, 0.1]] : [[0.63, 0.2], [0.76, 1.3], [1.04, 0.1]]
    const pt = (i: number, [r, h]: [number, number]) => {
      const a = (i / N) * 2 * Math.PI, wob = fine ? 1 + 0.025 * Math.sin(a * 9) : 1
      return add(c, add(add(mul(e1, Math.cos(a) * 4.9 * r * wob), mul(e2f, Math.sin(a) * 5.7 * r * wob)), mul(aft, h * (fine ? 1 + 0.12 * Math.sin(a * 13) : 1))))
    }
    for (let i = 0; i < N; i++) for (let j = 0; j + 1 < prof.length; j++) {
      const q = [pt(i, prof[j]), pt(i + 1, prof[j]), pt(i + 1, prof[j + 1]), pt(i, prof[j + 1])], mid = mul(add(add(q[0], q[1]), add(q[2], q[3])), 0.25)
      const radial = unit(sub(mid, c)), n = j === 0 ? add(mul(radial, -1), mul(aft, 0.3)) : add(mul(radial, 0.5 * j), aft)
      poly(P.flesh, [q[0], q[1], q[2]], n); poly(P.flesh, [q[0], q[2], q[3]], n)
    }
    poly(P.steel, Array.from({ length: N }, (_, i) => pt(i, [0.66, 0.25])), aft)
    poly(P.flesh, Array.from({ length: N }, (_, i) => pt(i, prof[prof.length - 1])), mul(aft, -1))
    const T = fine ? 30 : 16, way = clearOf(F, { ...(fine ? SEATS : { hw: 0.85, hi: 1.7 }), w: k.track.W, depth: D })
    for (let i = 0; i < T; i++) {
      const a = ((i + 0.5) / T) * 2 * Math.PI, big = fine ? (i % 3 === 1 ? 0.62 : 1) : 1, r = fine && i % 3 === 1 ? 0.7 : 0.8
      const b = add(c, add(add(mul(e1, Math.cos(a) * 4.9 * r), mul(e2f, Math.sin(a) * 5.7 * r)), mul(aft, 0.9)))
      const inw = unit(sub(c, b)), L = (fine ? 3.3 : 3.6) * big, w = (fine ? 0.36 : 0.52) * (big < 1 ? 0.8 : 1)
      // The tusks stand up out of the lip and curl in over the throat.
      const lean = unit(add(aft, [0, 0, 0.75])) as V3
      // Where the seats pass, the close-up model's stand straighter, or shorter.
      for (const [q, curl] of fine ? [[1, 0.16], [1, 0], [1, -0.16], [0.8, 0], [0.8, -0.16], [0.6, 0], [0.6, -0.2], [0.4, -0.2]] : [[1, 0.16]]) {
        const m1 = add(b, add(mul(lean, L * q * 0.5), mul(inw, L * q * (curl < 0 ? curl / 2 : -0.02)))), m2 = add(b, add(mul(lean, L * q * 0.95), mul(inw, L * q * curl)))
        if (!way([b, m1, m2], w, -1)) continue
        tube(P.bone, [b, m1, m2], [w, w * 0.72, 0.02], fine ? 6 : 4)
        break
      }
    }
  }

  if (fine) {
    // The throat, the stern and the bow stand open round the train, with a dark passage between them.
    const c = H(0, 0, 0), u = (f: TrackFrame) => dot(sub(f.p, c), dirU), low = F.filter((f) => f.p[2] < 18 && f.p[2] > 0 && Math.abs(dot(sub(f.p, c), dirV)) < 1 && u(f) < 22.2 && u(f) > -4 && f.t[2] < 0.05)
    const way = low.filter((_, i) => i % 5 === 0 || i === low.length - 1)
    const none = new Part(), sec: P2[] = [[-2.1, -1.45], [2.1, -1.45], [2.1, 2.7], [-2.1, 2.7]]
    bore(Object.values(hull), none, none, way, sec, 0, false, true)
    // Along the water nothing of the hull is left under the track.
    bore([hull.timber, hull.steel], none, none, way.filter((f) => u(f) > 13), sec.map(([l, h]): P2 => [l * 1.12, h < 0 ? -3 : h]), 0, false, true)
    // Lined from just inside the lip to the bow.
    const inner = way.filter((f) => dot(sub(f.p, st[0]), aft) < 0.9 && u(f) < 19.8)
    bore([], none, hull.steel, inner, sec, 0, false, true)
    for (const n of ['steel', 'timber', 'flesh', 'roof'] as const) { main[n].pos.push(...hull[n].pos); main[n].nrm.push(...hull[n].nrm); main[n].uv.push(...hull[n].uv) }
    P = main
  }

  // Tentacles, out of the water and over the hull.
  const TENT: { pts: V3[]; r: number }[] = [
    { pts: [M(43.9, 26.3, 0), M(43.9, 26.4, 3), M(44.2, 27.0, 6), M(44.8, 28.4, 8.4)], r: 1.15 },
    { pts: [M(37.2, 33.8, 6.4), M(36.2, 32.6, 5.4), M(35.2, 31.5, 3), M(33.6, 30.8, 1.2), M(32, 30.6, 0)], r: 0.95 },
    { pts: [M(52.4, 31.0, 0), M(52.4, 31.1, 4), M(52.0, 31.8, 8), M(51.2, 33.2, 11.2), M(49.6, 34.8, 12.4)], r: 1.35 },
    { pts: [M(58.0, 37.8, 0), M(58.0, 37.8, 4), M(57.2, 38.2, 7.2), M(55.4, 39.2, 8.2), M(53.4, 40.4, 7.4)], r: 1.2 },
    { pts: [M(61.4, 45.4, 0), M(60.8, 45.8, 3), M(59.4, 46.6, 6.6), M(57.4, 47.6, 8.6), M(55.4, 48.2, 8.0)], r: 1.0 },
    { pts: [M(44.4, 47.2, 0), M(44.6, 46.9, 4), M(45.2, 45.8, 7.6), M(46.6, 44.0, 9)], r: 1.1 },
  ]
  for (const t of TENT) {
    const n = t.pts.length
    if (!fine) { tube(P.flesh, t.pts, t.pts.map((_, i) => t.r * (1 - (i / (n - 1)) * 0.45)), 7, true); continue }
    // Finer: a smooth curve with the folds of the skin as rings.
    const pts: V3[] = [], rad: number[] = []
    const Q = 7
    for (let i = 0; i + 1 < n; i++) for (let j = 0; j < Q; j++) {
      const u = j / Q, p0 = t.pts[Math.max(0, i - 1)], p1 = t.pts[i], p2 = t.pts[i + 1], p3 = t.pts[Math.min(n - 1, i + 2)]
      pts.push([0, 1, 2].map((d) => 0.5 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u * u + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u ** 3)) as V3)
      const w = (i + u) / (n - 1)
      rad.push(t.r * (1 - w * 0.45) * (pts.length % 2 ? 1.07 : 0.9))
    }
    pts[0][2] = 0
    pts.push(t.pts[n - 1]); rad.push(t.r * 0.35)
    tube(P.flesh, pts, rad, 10, true)
  }

  // ---- the station: ruined walls, the round tower, the roof over the platforms.
  const Z = (abs: number) => abs - LAKE + k0
  const k0 = 0
  {
    const c = k.toModel([-38.4, 53.8]), n = fine ? 16 : 10, base = g(c[0], c[1]) - 1
    const circ = (r: number): P2[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i / n) * 2 * Math.PI), c[1] + r * Math.sin((i / n) * 2 * Math.PI)])
    const tops = Array.from({ length: n }, (_, i) => Z(87) + (fine ? [0.8, 0.8, 0, 0][i % 4] : [0.8, 0][i % 2]))
    const O = circ(4), I = circ(3)
    walls(P.stone, O, base, tops); walls(P.stone, I, Z(83.4), tops, false)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; poly(P.stone, [[...O[i], tops[i]] as V3, [...O[j], tops[j]] as V3, [...I[j], tops[j]] as V3, [...I[i], tops[i]] as V3], [0, 0, 1]) }
    poly(P.stone, I.map(([x, y]) => [x, y, Z(83.4)] as V3), [0, 0, 1])
    // Arrow slits.
    for (let i = 0; i < 4; i++) { const a = -2.6 + i * 0.75, d: V3 = [Math.cos(a), Math.sin(a), 0]; slab(P.steel, add([c[0], c[1], Z(82.6)], mul(d, 3.95)), mul(d, 0.12), [-d[1] * 0.35, d[0] * 0.35, 0], [0, 0, 0.9]) }
  }
  { const R = R2(STATION.map((q, i) => (fine && i === 5 ? [-38, 62.6] : q))), top = Math.min(...P.roof.pos.filter((_, i) => i % 3 === 1 && Math.abs(P.roof.pos[i - 1] - R[0][0]) < 0.01)); (fine ? driveThrough : openWalls)(P.stone, P.steel, R, Math.min(...R.map(([x, y]) => g(x, y))) - 1, Number.isFinite(top) ? top : Z(81.4), F, fine ? { half: 2.1, under: 1.5, over: 2.72 } : { half: 1.7, under: 1.5, over: 2.3 }) }
  // Ragged parapet over the station's outer walls, and the low wall by the lift.
  const ruin = (a: P2, b: P2, z: number, hs: number[]) => {
    const A = k.toModel(a), B = k.toModel(b), d: V3 = [B[0] - A[0], B[1] - A[1], 0], n = hs.length, o = mul(unit([d[1], -d[0], 0]), 0.35)
    hs.forEach((h, i) => { const c = add([A[0], A[1], 0], mul(d, (i + 0.5) / n))
      // Over a doorway of the close-up model a block starts above the seats; its top stays.
      const z0 = fine ? Math.max(z, ...F.filter((f) => Math.hypot(f.p[0] - c[0], f.p[1] - c[1]) < 2.4 + Math.hypot(...d) / n / 2 && f.p[2] < z).map((f) => f.p[2] + 2.72)) : z, e = z + h - z0
      if (e > 0.1) slab(P.stone, [c[0], c[1], z0 + e / 2], mul(d, 0.5 / n), o, [0, 0, e / 2])
    })
  }
  ruin([-46.6, 56.9], [-55.2, 66.5], Z(81.6), fine ? [1.6, 0.9, 1.9, 1.2, 0.7, 1.4, 1.0] : [1.6, 0.9, 1.6])
  ruin([-49.8, 71.4], [-55.4, 66.8], Z(81.6), fine ? [1.2, 2.0, 1.5, 1.8] : [1.6, 1.9])
  ruin([-39.3, 71.2], [-44.4, 66.4], Z(81.6), fine ? [1.4, 0.8, 1.5] : [1.4, 1])
  walls(P.stone, R2([[-37.9, 61.8], [-35.2, 59.2], [-33.2, 55.8], [-36.4, 58.2]]), Z(77), Z(80.4))
  poly(P.stone, R2([[-37.9, 61.8], [-35.2, 59.2], [-33.2, 55.8], [-36.4, 58.2]]).map(([x, y]) => [x, y, Z(80.4)] as V3), [0, 0, 1])

  // ---- the shop and queue hall under its shallow green roof (way/280441701).
  // Walls that follow the bank: each corner runs 0.9 m into its own ground.
  const footed = (p: Part, ring: P2[], top: number) => ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], area = ring.reduce((s, q, j) => { const r = ring[(j + 1) % ring.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0), low = (q: P2) => Math.min(top - 0.3, g(q[0], q[1]) - 0.9)
    poly(p, [[a[0], a[1], low(a)], [b[0], b[1], low(b)], [b[0], b[1], top], [a[0], a[1], top]], mul([b[1] - a[1], a[0] - b[0], 0], Math.sign(area)))
  })
  const HALL = R2([[-19.6, 50.8], [-1.4, 58.1], [0.5, 62], [-12.3, 87.4], [-22.9, 82.9], [-21.7, 78], [-21.5, 70.5], [-24.9, 62.8]])
  {
    const e = Z(82), lift: P2[] = HALL, cx = lift.reduce((s, q) => s + q[0], 0) / 8, cy = lift.reduce((s, q) => s + q[1], 0) / 8
    footed(P.timber, HALL, e)
    // Stone plinth round it.
    const grow = (r: P2[], d: number): P2[] => r.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy); return [cx + ((x - cx) * (l + d)) / l, cy + ((y - cy) * (l + d)) / l] })
    footed(P.stone, grow(HALL, 0.15), Z(78.9))
    const eave = grow(HALL, 0.7), ridge = HALL.map(([x, y]) => [cx + (x - cx) * 0.42, cy + (y - cy) * 0.5] as P2)
    walls(P.timber, eave, e - 0.4, e + 0.25)
    eave.forEach((a, i) => poly(P.timber, [[cx, cy, e - 0.4], [...a, e - 0.4], [...eave[(i + 1) % 8], e - 0.4]] as V3[], [0, 0, -1])) // from the middle: the plan has a hollow side
    eave.forEach((a, i) => { const j = (i + 1) % 8, b = eave[j], q: V3[] = [[a[0], a[1], e + 0.25], [b[0], b[1], e + 0.25], [...ridge[j], e + 1.9] as V3, [...ridge[i], e + 1.9] as V3]; poly(P.roof, [q[0], q[1], q[2]], [0, 0, 1]); poly(P.roof, [q[0], q[2], q[3]], [0, 0, 1]) })
    ridge.forEach((a, i) => poly(P.roof, [[cx, cy, e + 1.9], [...a, e + 1.9], [...ridge[(i + 1) % 8], e + 1.9]] as V3[], [0, 0, 1]))
    // Shop fronts along the path on the south, and the splintered prow boards over them.
    const a = HALL[0], b = HALL[1], d: V3 = [b[0] - a[0], b[1] - a[1], 0], o = unit([d[1], -d[0], 0]), n = 5
    for (let i = 0; i < n; i++) {
      const c = add([a[0], a[1], 0], add(mul(d, (i + 0.5) / n), mul(o, 0.2)))
      if (i === 2) { slab(P.steel, [c[0], c[1], Z(78.6)], mul(d, 0.34 / n), mul(o, 0.12), [0, 0, 1.4]); continue }
      slab(P.steel, [c[0], c[1], Z(79.6)], mul(d, 0.36 / n), mul(o, 0.12), [0, 0, 0.95])
    }
    const m = fine ? 14 : 6
    for (let i = 0; i < m; i++) { const c = add([a[0], a[1], 0], add(mul(d, (i + 0.5) / m), mul(o, 0.75))), h = [0.5, 0.95, 0.35, 0.75][i % 4]; slab(P.timber, [c[0], c[1], e + 0.2 + h / 2], mul(d, 0.46 / m), mul(o, 0.12), [0, 0, h / 2 + 0.2]) }
    // The lower wing on the north.
    const W = R2([[-12.3, 87.4], [-23.6, 93.6], [-28.2, 89], [-22.9, 82.9]])
    walls(P.stone, W, Z(76.5), Z(81.6)); poly(P.roof, W.map(([x, y]) => [x, y, Z(81.6)] as V3), [0, 0, 1])
  }
  // The white sail over the queue.
  {
    const q = R2([[-33.6, 90.0], [-30.8, 92.2], [-22.7, 78.2], [-25.0, 75.4]]), z = Z(80)
    poly(P.bone, q.map(([x, y]) => [x, y, z] as V3), [0, 0, 1]); poly(P.bone, q.map(([x, y]) => [x, y, z - 0.25] as V3), [0, 0, -1]); walls(P.bone, q, z - 0.25, z)
    for (const [x, y] of q) tube(P.steel, [[x, y, g(x, y) - 0.5], [x, y, z - 0.2]], [0.12, 0.12], 4)
  }
  // The flat-roofed shed beside the station.
  const shed = R2([[-58, 73], [-54.4, 76.4], [-51, 72.8], [-54.6, 69.4]])
  walls(P.stone, shed, Z(76.8), Z(80.6)); poly(P.bone, shed.map(([x, y]) => [x, y, Z(80.6)] as V3), [0, 0, 1])
}

/** The drawn track's length and its tightest bends, inversions included. */
export function report(F: TrackFrame[]) {
  let L = 0
  const bends: [number, TrackFrame][] = []
  F.forEach((f, i) => {
    const n = F[(i + 1) % F.length], d = Math.hypot(...sub(n.p, f.p))
    L += d
    bends.push([(Math.acos(Math.min(1, dot(f.t, n.t))) * 180) / Math.PI / (d || 1), f])
  })
  bends.sort((a, b) => b[0] - a[0])
  console.log(`drawn track ${L.toFixed(0)} m; tightest ${bends.slice(0, 6).map(([b, f]) => `${b.toFixed(0)}°/m at z ${f.p[2].toFixed(1)} s ${f.s.toFixed(0)}`).join(', ')}`)
}

const BLACK = finish('krake-seat', 0x24262a), BROWN = finish('krake-harness', 0x4a322a)
/** Metres from one car to the next. */
const PITCH = 2
/**
 * The train: three cars of one row of six, floorless, black seats under brown
 * shoulder bars, each row 0.3 m higher than the one before it; a brown board
 * across the front. x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  return [0, 1, 2].map((i) => {
    const black = new Part(), brown = new Part(), h = 0.78 + 0.3 * i
    slab(black, [-0.1, 0, 0.26], [0.85, 0, 0], [0, 0.55, 0], [0, 0, 0.12])
    slab(black, [-0.2, 0, (0.38 + h) / 2], [0.3, 0, 0], [0, 0.45, 0], [0, 0, (h - 0.38) / 2], 'dD')
    slab(black, [-0.2, 0, h], [0.22, 0, 0], [0, 1.9, 0], [0, 0, 0.07])
    for (const x of i ? [-0.6] : [0.5, -0.6]) for (const s of [1, -1]) slab(black, [x, s * 0.9, 0.02], [0.33, 0, 0], [0, 0.09, 0], [0, 0, 0.24], s > 0 ? 'b' : 'B')
    for (let k = 0; k < 6; k++) {
      const y = (k - 2.5) * 0.645
      slab(black, [0.08, y, h + 0.16], [0.26, 0, 0.03], [0, 0.23, 0], [0, 0, 0.1], 'da')
      slab(black, [-0.3, y, h + 0.7], [0.1, 0, 0], [0, 0.25, 0], [-0.1, 0, 0.5], 'd')
      slab(brown, [-0.02, y, h + 0.74], [0.09, 0, 0.02], [0, 0.18, 0], [-0.09, 0, 0.36], 'da')
    }
    if (!i) slab(brown, [0.62, 0, 0.56], [0.03, 0, 0.02], [0, 1.95, 0], [-0.08, 0, 0.13])
    return [{ part: black, material: BLACK }, { part: brown, material: BROWN }]
  })
}

const TRACK = { W: 2.1, RAIL: 0.35, DEPTH: 1.35, SPINE: 0.8 }
const ANCHOR: P2 = [12, 55]
const MATS: [string, Swatch][] = [['steel', STEEL], ['timber', TIMBER], ['flesh', FLESH], ['bone', BONE], ['stone', STONE], ['roof', ROOF]]

if (import.meta.main) {
  const inW = (n: string) => n
  await buildCoaster({
    name: 'Krake', out: '../models/heidepark-krake.glb', chain: CHAIN, anchor: ANCHOR, ground: GROUND, origin: ORIGIN,
    profile: EL.map((e) => ({ name: inW(e.name), s: e.s, z: rel(e.s, e.h), r: e.r, pitch: e.pitch })),
    lift: [1, S(5.5, 28.1, 0, 90)],
    brakes: [
      { from: sBrake - 14, to: sBrake, z: rel(sBrake, 40.5), head: 0.5 },
      { from: S(-24.0, 41, sValley), to: S(-36.6, 82, sValley), z: rel(S(-36.6, 82, sValley), 12.4), head: 1.5 },
      { from: S(-54.8, 84.4, sValley), to: line.total - 1, z: rel(0, 7.7), head: 0.6 },
    ],
    inversions: [{ kind: 'path', name: 'drop, splashdown, Immelmann', from: sBrake, to: sValley, points: POINTS.map(([x, y, h]) => [x, y, h + LAKE - gnd(x, y)]) }],
    // Every support is placed by hand (LEGS); this leaves the kit's own out.
    bents: [{ from: 0, to: line.total - 0.5, at: [] }],
    losses: [0.012, 0.0006], track: TRACK,
    station: { ring: STATION, posts: [], roofZ: 3.6 },
    colours: { deck: ['krake-steel', STEEL.color], spine: 'deck', supports: ['kraken-bone', BONE.color], station: ['ruin-stone', STONE.color], stationRoof: ['slate-green', ROOF.color] },
    supportR: [0.35, 0.5, 0.6], meta: { height: 41, trackLength: 476 },
    extras: (k) => {
      const { deck, supports, stone, roof } = k.parts
      const F = allFrames(k, line.total), W = TRACK
      // The roll through the drop and the Immelmann: none down to the water and up the loop, then the half roll out of the top.
      const i0 = F.findIndex((f) => f.s >= k.at(sBrake).s), i2 = F.findIndex((f) => f.s >= k.at(sValley).s)
      const top = F.slice(i0 + 160, i2).reduce((m, f, i, a) => (f.p[2] > a[m].p[2] ? i : m), 0) + i0 + 160
      const a1 = reroll(F, i0, top - 6, 0, cross(F[top - 6].t, F[i0].left)), a2 = reroll(F, top - 6, i2 - 10, 0, [0, 0, 1])
      console.log(`roll ${a1.toFixed(0)}° to the top of the Immelmann, ${a2.toFixed(0)}° out of it`)
      report(F)
      // The kit stands a column under each vertical stretch of a `path`; the real ones are in LEGS.
      clear(supports)
      const copy = (p: Part) => { const q = new Part(); q.pos = [...p.pos]; q.nrm = [...p.nrm]; q.uv = [...p.uv]; return q }
      // The soffit is 0.44 m higher over the last row's seats than in the low model.
      const lift = (p: Part) => { for (let i = 1; i < p.pos.length; i += 3) if (Math.abs(p.pos[i] - SOFFIT) < 0.02) p.pos[i] += 0.44; return p }, SOFFIT = Math.min(...stone.pos.filter((_, i) => i % 3 === 1))
      const fine = { steel: new Part(), timber: new Part(), flesh: new Part(), bone: new Part(), stone: lift(copy(stone)), roof: copy(roof) }
      fineTrack(fine.steel, fine.steel, F, { gauge: 1.7, r: 0.14, top: 0.42, depth: TRACK.DEPTH, width: 0.8, tie: 1.9 })
      theme(k, F, true, fine)
      cutAtDatum(Object.values(fine), 0.8)
      // The stand at the edge is the end of a crawl: the train slows to a halt with its first row over the drop and lets go.
      const L = measured(F), at = (x: number, y: number, z: number) => nearest(L, [x, y, z]).s, edge = at(27.1, -27.2, 40.3)
      const run = train(L, trainCars(), {
        start: 8.5, lift: at(-43.2, 3.8, 8.2), crest: at(-7.2, -26.4, 41.3), brake: at(-66.8, 29.4, 8.2), creep: 2.5, chain: 3, losses: [0.012, 0.0006], dwell: 10,
        drives: [{ from: at(7, -37.5, 40.6), to: edge - 1.2, speed: 0.5 }, { from: edge - 1.2, to: edge, speed: 0.05 }, { from: at(-36, -14, 16.3), to: at(-48.6, 27, 12.3), speed: 5.4 }],
      }, { pitch: PITCH, base: 1.1, off: 0.05, twist: 1.5, raise: 0.8 })
      console.log(run.report)
      const glb = writeGlb('Krake', MATS.map(([n, m]) => ({ part: fine[n as keyof typeof fine], material: m })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 41, trackLength: 476 }, run)
      const out = new URL('../models/heidepark-krake.detail.glb', import.meta.url).pathname
      Bun.write(out, glb)
      console.log(`detail: ${Object.values(fine).reduce((s, p) => s + p.triangles, 0)} triangles, ${glb.length} bytes`)
      const low = { steel: deck, timber: new Part(), flesh: new Part(), bone: supports, stone, roof }
      clear(deck)
      ribbon(deck, F, W)
      theme(k, F, false, low)
      cutAtDatum(Object.values(low), 0.8)
      return [{ part: low.timber, material: TIMBER }, { part: low.flesh, material: FLESH }]
    },
  })
  console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '))
}
