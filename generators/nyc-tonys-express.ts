/**
 * Tony's Express, Luna Park, Coney Island, New York: procedural, CC0-1.0.
 * bun generators/nyc-tonys-express.ts
 * Writes models/nyc-tonys-express.glb and models/nyc-tonys-express.detail.glb.
 *
 * Zamperla family coaster (Junior Coaster J2SK, 400 m "Combo") of 2023, built
 * together with the log flume Leti's Treasure, which has its own model. In ride
 * order: station on the upper storey, a tight right turn, the lift under seven
 * hoops of bulbs, through the white tower, round it to the right, up the west
 * run, over the south station roof, the south-east helix, the hill up the east
 * side, the north-east helix, the north turn under the flume, and home.
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the anchor
 * (40.5733721 N, 73.9825425 W). z = 0 here is the park's level; the written
 * model stands LOW higher, its bases run down to y = 0.
 *
 * How the track was measured. The only lidar (2014) is older than the ride. One
 * closed curve of 108 points was fitted at once to the track and its shadow in
 * two aerials (New York State ITS orthoimagery, 2022 and 2024, public), with
 * each year's sun and lean as unknowns, and to the track in four photos (*
 * below) with focal lengths from their EXIF data. It lies within 0.1 to 0.4 m
 * of the aerials and 1 to 3 pixels of 1920 in the photos. No published figure
 * went into it. Track drawn 404 m (published 1,312.3 ft, 400 m); lift top 15.3 m
 * at the middle of the track, 15.8 m at the rails (published 49.9 ft, 15.2 m);
 * 46 km/h at most (published 26.1 mph, 42).
 *
 * Against the old model: the station track is on the upper storey (3.3 m, not
 * 1.2); the south-west corner runs at 7 m and on over the station roof, not at
 * 2.5 m along the boardwalk; the north-east helix goes down and passes under
 * itself, not up; seven hoops over the lift, not ten; the station roof is
 * gabled; the show building is royal blue, with a gable, not a flat navy box.
 *
 * Measured from photos and aerials: the tower, the hoops, the roofs, the west
 * run's columns and the portal, about half the other feet (their plinths show in
 * the aerials). Estimated: the other supports, set where a train or the house
 * allows; heights on the north turn (hidden under the flume); platform edges;
 * the lean of the track in the bends.
 *
 * Night: bulbs line both sides of the track, the hoops, the tower's tracery and
 * the station's arches, as photo 53159273620 shows them lit. They are drawn
 * sparser than the real ones.
 * The rides' shared name sign ("LETI'S TREASURE & TONY'S EXPRESS") hangs on the
 * boardwalk gate, which is part of nyc-letis-treasure; no other sign is known.
 *
 * Published: rcdb.com/17674. Plan checked against OpenStreetMap (ODbL),
 * way/1483353311 to way/1483353316.
 * Photos, all evidence
 * - "Coney Island Brooklyn March 2025 016" *, "Coney Island Brooklyn July 2024
 *   035" *, "032" *, "031", "033", "041", Kidfly182, Wikimedia Commons, CC BY 4.0
 * - "Luna Park" (flickr 53159273620, 2023) *, Roller Coaster Philosophy, CC BY 2.0
 *
 * The close-up model moves (STYLE.md, "Animation"): one train of six cars runs the
 * measured track in a loop, empty. The energy check gives its speed; station,
 * lift and brakes are paced by estimate. Frame 0 stands in the station. Photo
 * 53159273620 shows the train there behind the fence: low red cars edged in gold,
 * about 11 m of them. The seats (two rows of two a car), the number of cars and
 * the plain rounded nose are guesses; the open tubs follow the maker's "Legoland
 * Dubai - 41589159212.jpg".
 *
 * Left out: the fences and lamp posts, the flume, the open deck north
 * of the roof. `pipe`, `report` and `Ride` are shared with nyc-sea-serpent.ts.
 */
import { train, type CarParts } from './coaster-train'
import { add, catwalk, clearOf, dot, mul, poly, reach, ribbon, slab, tube, unit, type P2 } from './heidepark-krake'
import { hang, loft, off, raise, save, sections, type Hang } from './nyc-soarin-eagle'
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

// ------------------------------------------------------------- upright track ----
// Shared with nyc-sea-serpent.ts. A place on the track is a `Hang` whose p is the rails' top; the train rides over it.
/** The train's way over the rails (half width, height) and the track's own half width and depth. */
export interface Ride { half: number; high: number; wide: number; deep: number }
/** Length, speeds, bend and roll rate, and the room between a train and the nearest other track. */
export function report(F: Hang[], c: Ride, lost: number, brake: number, most: number) {
  const top = F.reduce((m, f, i) => (f.p[2] > F[m].p[2] ? i : m), 0), N = F.length, ds = F[1].s, T = N * ds, ang = (a: V3, b: V3) => (Math.acos(Math.min(1, dot(a, b))) * 180) / Math.PI / ds
  let fast = 0, slow = 99, at = 0, bend = 0, bs = 0, twist = 0, ts = 0, room = 99, rs = ''
  for (let k = 0; top + k < N && F[top + k].s < brake; k++) { const f = F[top + k], v = Math.sqrt(Math.max(0, 19.62 * (F[top].p[2] + 0.3 - f.p[2] - k * ds * lost))); fast = Math.max(fast, v); if (k * ds > 6 && v < slow) { slow = v; at = f.s } }
  F.forEach((f, i) => { const g = F[(i + 1) % N], b = ang(f.t, g.t), r = ang(f.up, unit(sub(g.up, mul(f.t, dot(g.up, f.t))))); if (b > bend) { bend = b; bs = f.s } if (r > twist) { twist = r; ts = f.s } })
  for (const f of F) for (const g of F) { const d = Math.abs(f.s - g.s); if (Math.min(d, T - d) < 6) continue; const v = sub(g.p, f.p); if (Math.abs(dot(v, f.t)) > 0.3 || dot(v, f.up) < 0) continue; const l = Math.max(0, Math.abs(dot(v, f.left)) - c.half - c.wide), u = Math.max(0, dot(v, f.up) - c.deep - c.high), e = Math.hypot(l, u); if (e < room) { room = e; rs = `s ${f.s.toFixed(0)} under s ${g.s.toFixed(0)}` } }
  console.log(`track ${T.toFixed(0)} m, crest ${F[top].p[2].toFixed(1)} m at s ${F[top].s.toFixed(0)}, ${(fast * 3.6).toFixed(0)} km/h at most, slowest ${(slow * 3.6).toFixed(0)} at s ${at.toFixed(0)}; tightest bend ${bend.toFixed(0)} deg/m at s ${bs.toFixed(0)}, fastest roll ${twist.toFixed(0)} deg/m at s ${ts.toFixed(0)}; room over the train ${room.toFixed(2)} m, ${rs}`)
  if (slow < 0.8 || room < 0.1 || bend > most) throw new Error('stall, kink or no room for the train')
}
/** A pipe or box of `n` sides swept along the track at `l` to the left and `u` over the rails. */
export function pipe(p: Part, K: Hang[], l: number, u: number, rx: number, ry: number, n: number, turn = 0.5) {
  const q = (f: Hang, k: number): [V3, V3] => { const g = ((k + turn) / n) * 2 * Math.PI; return [off(f, l + rx * Math.cos(g), u + ry * Math.sin(g)), add(mul(f.left, Math.cos(g)), mul(f.up, Math.sin(g)))] }
  for (let i = 0; i + 1 < K.length; i++) for (let k = 0; k < n; k++) {
    const [A, a] = q(K[i], k), [B, b] = q(K[i], k + 1), [C, c] = q(K[i + 1], k + 1), [D, d] = q(K[i + 1], k)
    p.tri(A, B, C, undefined, undefined, undefined, [a, b, c]); p.tri(A, C, D, undefined, undefined, undefined, [a, c, d])
  }
}

// ------------------------------------------------------------------ ride ----
/** The park over the lowest map ground under the ride (tools/terrain.ts check). */
const LOW = 1.3
/** The rails' top about every 3.7 m in ride order: x, y and height over the park, from the fit described above. */
const KEYS: number[][] = [
  [-9, -1.1, 3.3], [-8.7, -4.6, 3.3], [-8.3, -8.1, 3.3], [-7.9, -11.6, 3.3], [-7.45, -15.2, 3.3], [-7, -18.8, 3.3], [-6.5, -22.9, 3.3],
  [-6.15, -26.6, 3.3], [-7.35, -29.1, 3.3], [-9.75, -29.5, 3.3], [-11.5, -27.6, 3.3], [-12.6, -24.4, 3.3], [-14.28, -20.32, 3.8], [-15.94, -15.78, 6.31],
  [-17.34, -11.7, 8.2], [-18.44, -8.1, 9.85], [-19.52, -4.7, 11.5], [-20.81, -1.29, 13.23], [-22.19, 2, 15.01], [-23.46, 5.28, 15.8], [-24.58, 8.78, 15.35],
  [-25.19, 12.35, 15.12], [-24.62, 15.64, 14.94], [-23.27, 18.26, 14.37], [-20.91, 19.55, 13.92], [-17.76, 19.21, 13.45], [-14.99, 17.14, 12.53], [-14.02, 13.57, 11.38],
  [-15.11, 10.04, 9.5], [-17.66, 7.01, 8.04], [-20.33, 4.27, 7.5], [-22.49, 1.62, 8], [-23.16, -1.66, 8.73], [-23.35, -5.29, 9.48], [-23.05, -8.87, 10.45],
  [-22.54, -12.42, 11.44], [-22.08, -16.01, 11.9], [-21.55, -19.64, 11.79], [-20.89, -23.21, 11.16], [-20.72, -26.79, 10.18], [-20.37, -30.37, 8.99], [-20.02, -34.11, 7.93],
  [-18.33, -37.79, 7.28], [-15.49, -40.62, 7.04], [-11.53, -41.83, 7.24], [-7.41, -41.3, 7.23], [-3.79, -39.33, 7.31], [-0.64, -36.99, 7.92], [2.53, -34.97, 8.32],
  [5.35, -32.76, 8.71], [8.19, -30.7, 9.18], [11.2, -29.05, 9.68], [14.17, -27.48, 9.97], [17.38, -26.8, 9.77], [20.79, -26.85, 9.04], [23.98, -28.24, 7.52],
  [26.26, -30.83, 5.57], [26.79, -34.53, 5.26], [24.89, -38.56, 5.89], [21.44, -40.96, 6.14], [17.21, -40.47, 5.46], [14.02, -38.07, 4.69], [12.53, -34.55, 4.7],
  [12.44, -30.94, 5.55], [12.96, -27.51, 6.73], [14.09, -24.24, 7.7], [15.56, -20.9, 8.18], [16.71, -17.28, 8.23], [17.06, -13.5, 8.04], [16.72, -9.85, 7.83],
  [15.09, -6.55, 7.06], [13.16, -3.25, 5.76], [11.24, -0, 4.57], [9.99, 3.18, 4.05], [9.79, 6.49, 4.31], [10.7, 9.9, 4.97], [11.83, 13.4, 5.7],
  [12.66, 17.02, 6.4], [13.18, 20.7, 6.55], [12.8, 24.34, 6.45], [11.11, 27.68, 5.95], [8.43, 30.22, 5.35], [5.1, 31.36, 4.83], [1.77, 30.78, 4.42],
  [-0.71, 28.53, 4.09], [-1.71, 25.03, 3.84], [-0.8, 21.31, 3.66], [1.98, 18.66, 3.52], [5.92, 18.14, 3.4], [9.56, 19.69, 3.05], [12.05, 22.86, 2.95],
  [13.13, 26.75, 3.15], [13.15, 30.65, 3.82], [11.94, 33.98, 4.02], [9.41, 36.31, 4.07], [6.14, 37.69, 4.06], [2.61, 38.01, 4.05], [-0.58, 36.96, 4.05],
  [-2.64, 34.47, 4.05], [-3.18, 30.99, 4.05], [-3.53, 27.29, 4.08], [-4.35, 23.7, 4.06], [-5.18, 20.15, 3.79], [-6.2, 16.6, 3.3], [-6.9, 13, 3.3],
  [-7.7, 9.5, 3.3], [-8.5, 5.9, 3.3], [-8.9, 2.4, 3.3],
]
const WAY: Ride = { half: 0.65, high: 1.4, wide: 0.5, deep: 0.95 }, LOST = 0.02
const S = KEYS.reduce((o, k, i) => { const n = KEYS[(i + 1) % KEYS.length]; o.push(o[i] + Math.hypot(n[0] - k[0], n[1] - k[1], n[2] - k[2])); return o }, [0])
/** Distance along the track of key `c`, fractions included. */
const sOf = (c: number) => { const i = Math.floor(c); return S[i] + (S[i + 1] - S[i]) * (c - i) }
const BRAKE = 100, CREST = 19.6
const place = (F: Hang[], c: number) => { const i = Math.floor(c), k = KEYS[i], n = KEYS[(i + 1) % KEYS.length], q = add(mul(k as V3, 1 - (c - i)), mul(n as V3, c - i)); return F.reduce((m, f, j) => (Math.hypot(...sub(f.p, q)) < Math.hypot(...sub(F[m].p, q)) ? j : m), 0) }
/** A frame turned level, its left flat. */
const level = (f: Hang): Hang => { const l = unit([f.left[0], f.left[1], 0]); return { ...f, left: l, up: unit(cross(f.t, l)) } }

interface Parts { green: Part; teal: Part; blue: Part; roof: Part; white: Part; gold: Part; maroon: Part; footing: Part }
const rod = (p: Part, a: V3, b: V3, r: number, n: number, cap: boolean | 'both' = false) => tube(p, [a, b], [r, r], n, cap)

/** Two rails over one round spine, a plate down to it from each rail, and the bulbs along both sides. */
function track(P: Parts, F: Hang[], fine: boolean) {
  if (!fine) ribbon(P.green, F, { W: 1.3, RAIL: 0.3, DEPTH: 1, SPINE: 0.5 }, 12)
  else {
    const K = sections(F, 11, 4)
    pipe(P.green, K, 0, -0.78, 0.2, 0.2, 6)
    for (const s of [1, -1]) pipe(P.green, K, s * 0.45, -0.07, 0.075, 0.075, 4)
    for (let i = 2; i < F.length; i += 3) for (const s of [1, -1]) {
      const f = F[i], q = [off(f, s * 0.45, -0.1), off(f, s * 0.12, -0.68)], a = mul(f.t, 0.2), b = mul(f.t, 0.42)
      poly(P.green, [add(q[0], b), sub(q[0], b), sub(q[1], a), add(q[1], a)], add(mul(f.left, s), mul(f.up, -0.4)), true)
    }
  }
  // Bulbs: small four-sided beads, sparser than the real ones.
  const step = fine ? 4 : 7, r = fine ? 0.13 : 0.22
  for (let i = 0; i < F.length; i += step) for (const s of fine ? [1, -1] : [i % 2 ? 1 : -1]) {
    const f = F[i], c = off(f, s * 0.56, -0.5), v = [add(c, mul(f.up, r * 1.3)), add(c, sub(mul(f.t, r), mul(f.up, r))), sub(c, add(mul(f.t, r), mul(f.up, r))), add(c, mul(f.left, s * r))]
    for (const t of [[0, 1, 3], [0, 3, 2], [1, 2, 3]]) { const g = mul(add(add(v[t[0]], v[t[1]]), v[t[2]]), 1 / 3); poly(P.gold, t.map((k) => v[k]), sub(g, sub(c, mul(f.left, s * r * 0.4)))) }
  }
}

/** Supports: the place on the track they hold (key number) and their feet. Starred feet are read off the aerials, the rest are set from the photos. */
const FEET: [number, P2[]][] = [
  // The lift's A-frames and the pair under its crest.
  [13.4, [[-15.2, -13.9], [-17.6, -14.6]]], [15.3, [[-17.2, -6.3], [-20.1, -7.2]]], [17.1, [[-19.2, -0.3], [-22, -1.2]]], [18.9, [[-21.4, 4.3], [-23.6, 3]]],
  // Round the tower.
  [22.3, [[-25.6, 16.3], [-27, 17]]], [24, [[-20.9, 22], [-20.7, 25.2]]], [25.6, [[-14.4, 20.7], [-12.3, 23.2]]], [27.1, [[-12.3, 13.4], [-9.6, 13.2]]], [30.9, [[-23.2, 1.2], [-20.9, 0.8]]],
  // The west run: an upright and a raked leg each, and the portal over the flume.
  [32.6, [[-23.3, -3.6], [-25.2, -2.4]]], [34.7, [[-22.6, -11.4], [-19.7, -11.7]]], [36.8, [[-21.6, -18.8], [-19, -17.6]]], [39, [[-20.8, -26.8], [-20.3, -23.6]]],
  [43.3, [[-14.4, -39.4], [-17.3, -38]]], [44.7, [[-9.1, -39.2], [-9.4, -36.4]]], [46, [[-5.4, -36.5]]],
  // The south-east helix.
  [50.7, [[10, -27.6], [9, -25.2]]], [52, [[13.2, -26.2], [13.4, -23.4]]], [53.4, [[16.3, -28.7], [20, -27]]], [55.4, [[26.3, -26.5], [24.1, -26.2]]], [56.7, [[28.6, -31.6], [27.3, -32.1]]],
  [58.4, [[27, -38.3], [25.6, -35.4]]], [59.7, [[18.8, -38.3], [20.6, -38.6]]], [61.2, [[13.7, -37.7]]], [62.9, [[11.9, -31.9], [13.3, -31.7]]],
  // Up the east side and down.
  [65.6, [[13.3, -21.9], [16.7, -21.9]]], [67.2, [[14.4, -16.7], [17.9, -16.5]]], [69.3, [[13.8, -8.5], [17.3, -9]]], [71.4, [[13.8, -1], [10.9, -2.6]]], [74, [[9, 6.8], [11.2, 6.2]]], [76.1, [[14.4, 14], [12.6, 12.6]]],
  // The north-east helix and the north turn.
  [79.4, [[13.5, 25.4]]], [81, [[10, 30.6], [8.1, 28.2]]], [89.5, [[11.2, 19.5]]],
]
/** The portal that carries the track at the south-west corner. */
const PORTAL = { c: 41.2, a: [-21.3, -33.4] as P2, b: [-17.9, -37.4] as P2 }
/** Feet move at most this far to keep clear; the top may slide a metre along the spine. */
const MOVES = (() => {
  const out: { cost: number; along: number; foot: P2; bend?: [number, number] }[] = []
  for (const along of [0, 1, -1, 2, -2]) for (const d of [0, 0.5, 1, 1.6]) for (let k = 0; k < (d ? 8 : 1); k++) {
    const foot: P2 = [d * Math.cos((k * Math.PI) / 4), d * Math.sin((k * Math.PI) / 4)], c = 0.4 * Math.abs(along) + d
    out.push({ cost: c, along, foot })
    for (const deg of [0, 40, -40, 75, -75]) out.push({ cost: c + 1.5 + Math.abs(deg) / 90, along, foot, bend: [(deg * Math.PI) / 180, 1.7] })
  }
  return out.sort((a, b) => a.cost - b.cost)
})()

function supports(P: Parts, F: Hang[], fine: boolean) {
  const free0 = clearOf(F, { hw: WAY.half + 0.1, hi: WAY.high, w: 1, depth: 0.98 }), n = fine ? 6 : 4, held: number[] = [], lost: string[] = [], T = F.length * F[1].s
  // The show building is in nobody's way but the supports'.
  const inHouse = (q: V3) => q[2] < RIDGE && HOUSE.every((a, i) => { const b = HOUSE[(i + 1) % 4]; return (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) < 0.35 * Math.hypot(b[0] - a[0], b[1] - a[1]) })
  const free: typeof free0 = (pts, r, own, skip) => {
    for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k <= 12; k++) if (inHouse(add(pts[i], mul(sub(pts[i + 1], pts[i]), k / 12)))) return false
    return free0(pts, r, own, skip)
  }
  const block = (q: V3) => { if (fine) slab(P.footing, [q[0], q[1], 0.4], [0.5, 0, 0], [0, 0.5, 0], [0, 0, 0.4], 'd') }
  const leg = (i: number, foot: P2) => {
    const tall = F[i].p[2] > 6.5, r = tall ? 0.27 : 0.2, pts = reach(free, F, i, [foot[0], foot[1], 0], 0.92, r, MOVES)
    if (!pts) { lost.push(`${foot}`); return false }
    if (Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) > 0.8 * pts[pts.length - 1][2]) return false
    block(pts[0])
    const d0 = unit(sub(pts[1], pts[0])); pts[0] = add(pts[0], mul(d0, -(LOW + 0.05) / d0[2]))
    tube(P.teal, pts, pts.map(() => r), n, true)
    // The bolted joint under the spine.
    if (fine) { const a = pts[pts.length - 1], d = unit(sub(pts[pts.length - 2], a)); rod(P.teal, add(a, mul(d, 0.45)), add(a, mul(d, 0.65)), r * 1.45, 7, 'both') }
    return true
  }
  for (const [c, feet] of FEET) { const i = place(F, c); if (feet.map((q) => leg(i, q)).some(Boolean)) held.push(F[i].s) }
  {
    const i = place(F, PORTAL.c), f = F[i], z = f.p[2] - 1.75, m: V3 = [f.p[0] - f.up[0], f.p[1] - f.up[1], z], a: V3 = [...PORTAL.a, 0], b: V3 = [...PORTAL.b, 0], A = add(a, [0, 0, z]), B = add(b, [0, 0, z]), inn = (p: V3, q: V3) => add(p, mul(unit(sub(q, p)), 0.5))
    if (!free([a, inn(A, B), inn(B, A), b], 0.27, i, 3)) lost.push('portal')
    tube(P.teal, [a, inn(A, B), inn(B, A), b], [0.27, 0.27, 0.27, 0.27], n); rod(P.teal, m, off(f, 0, -0.9), 0.22, n); block(a); block(b); held.push(f.s)
  }
  if (lost.length) console.log('no clear way for the feet at', lost.join(' | '))
  // Whatever nobody holds yet: a post straight under it, or beside it with an arm.
  let bare = 0
  F.forEach((f, i) => {
    if (held.some((s) => Math.min(Math.abs(s - f.s), T - Math.abs(s - f.s)) < 4.6)) { bare = 0; return }
    if ((bare += F[1].s) < 0.9) return
    const l = unit([f.left[0], f.left[1], 0])
    for (const d of [0, 1.2, -1.2, 2, -2, 2.8, -2.8]) { const q = add(f.p, mul(l, d)); if (leg(i, [q[0], q[1]])) { held.push(f.s); bare = 0; return } }
  })
  const H = [...held].sort((a, b) => a - b); console.log(`${H.length} places held, widest gap ${Math.max(...H.map((s, i) => (i ? s - H[i - 1] : s + T - H[H.length - 1]))).toFixed(1)} m`)
}

// ----------------------------------------------------------------- tower ----
const TOWER: P2 = [-24.4, 9.5], HALF = 2.1, TURN = (32 * Math.PI) / 180
const corner = (k: number, h: number): P2 => { const [i, j] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k % 4], c = Math.cos(TURN) * h, s = Math.sin(TURN) * h; return [TOWER[0] + i * c - j * s, TOWER[1] + i * s + j * c] }
/** A strip bent into an arch from a to b, `rise` high, `w` wide and deep. */
function arch(p: Part, a: V3, b: V3, rise: number, w: number, n: number, depth = w) {
  const side = unit(cross(sub(b, a), [0, 0, 1])), at = (k: number): V3 => { const t = Math.PI * (1 - k / n); return add(mul(add(a, b), 0.5), add(mul(sub(b, a), Math.cos(t) / 2), [0, 0, rise * Math.sin(t)])) }
  const S = Array.from({ length: n + 1 }, (_, k) => { const c = at(k), t = unit(sub(at(Math.min(n, k + 1)), at(Math.max(0, k - 1)))), u = cross(side, t); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(c, add(mul(side, (i * depth) / 2), mul(u, (j * w) / 2)))) })
  const m = S.map((s) => mul(add(add(s[0], s[1]), add(s[2], s[3])), 0.25))
  for (let k = 0; k < n; k++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(p, [S[k][i], S[k][j], S[k + 1][j], S[k + 1][i]], sub(mul(add(S[k][i], S[k][j]), 0.5), m[k])) }
}
function tower(P: Parts, fine: boolean) {
  const at = (k: number, z: number, h = HALF): V3 => [...corner(k, h), z], w = fine ? 0.13 : 0.18
  const U: V3 = [Math.cos(TURN) * w, Math.sin(TURN) * w, 0], V: V3 = [-U[1], U[0], 0]
  for (let k = 0; k < 4; k++) {
    slab(P.white, at(k, 9.2), U, V, [0, 0, 9.2], 'd')
    slab(P.white, mul(add(at(k, 10), at(k + 1, 10)), 0.5), mul(sub(at(k + 1, 10), at(k, 10)), 0.5 - w / (2 * HALF)), mul(k % 2 ? U : V, 0.8), [0, 0, 0.13], 'aA')
    for (const z of [7.6, 12.5, 17.6]) {
      arch(P.white, at(k, z), at(k + 1, z), 1.1, fine ? 0.22 : 0.3, fine ? 8 : 5)
      if (!fine) continue
      // The tracery over each arch: a gold hoop on short struts.
      const a = at(k, z + 0.35), b = at(k + 1, z + 0.35), e = (t: number, r: number): V3 => add(mul(add(a, b), 0.5), add(mul(sub(b, a), Math.cos(t) / 2), [0, 0, r * Math.sin(t)]))
      arch(P.gold, a, b, 1.35, 0.09, 6, 0.12)
      for (const t of [0.7, 1.15, 1.57, 1.99, 2.44]) rod(P.gold, add(e(t, 1.1), [0, 0, -0.3]), e(t, 1.35), 0.05, 3)
    }
  }
  // The roof stands on the arches: a flared maroon cornice, a teal pyramid, a gold finial and a pennant.
  const C = fine ? P.maroon : P.teal
  for (let k = 0; k < 4; k++) {
    const out = (z: number): V3 => { const a = at(k, 0), b = at(k + 1, 0); return [(a[0] + b[0]) / 2 - TOWER[0], (a[1] + b[1]) / 2 - TOWER[1], z] }
    rod(P.white, at(k, 18.2, 1.15), at(k, 19.2, 1.15), 0.09, 4)
    poly(C, [at(k, 19.1, 1.2), at(k + 1, 19.1, 1.2), at(k + 1, 19.8, 1.5), at(k, 19.8, 1.5)], out(-1))
    poly(P.roof, [at(k, 19.8, 1.55), at(k + 1, 19.8, 1.55), [...TOWER, 23.2]], out(1))
  }
  poly(C, [0, 1, 2, 3].map((k) => at(k, 19.1, 1.2)), [0, 0, -1]); poly(C, [0, 1, 2, 3].map((k) => at(k, 19.79, 1.55)), [0, 0, -1])
  tube(P.gold, [[...TOWER, 22.9], [...TOWER, 23.7]], [0.3, 0.04], fine ? 6 : 4); rod(P.gold, [...TOWER, 23.6], [...TOWER, 25], fine ? 0.05 : 0.09, 4, true)
  poly(P.gold, [[TOWER[0], TOWER[1], 25], [TOWER[0], TOWER[1], 24.3], [TOWER[0] + 1.3, TOWER[1] + 0.3, 24.55], [TOWER[0] + 1.3, TOWER[1] + 0.3, 24.95]], [0, 1, 0], true)
}

// ------------------------------------------------------- lift, house, station ----
/** Seven hoops lined with bulbs span the lift and its stair. */
const HOOPS = [12.45, 13.35, 14.3, 15.5, 16.55, 17.6, 18.65]
function lift(P: Parts, F: Hang[], fine: boolean) {
  for (const c of HOOPS) {
    const f = level(F[place(F, c)]), r = fine ? 0.12 : 0.2, a = add(f.p, mul(f.left, 1.9)), b = add(f.p, mul(f.left, -2.05)), z = f.p[2]
    const v = (q: V3, h: number): V3 => [q[0], q[1], z + h]
    for (const q of [a, b]) slab(P.gold, v(q, 0.65), [r / 2, 0, 0], [0, r / 2, 0], [0, 0, 1.5], 'dD')
    arch(P.gold, v(a, 2.15), v(b, 2.15), 0.95, r, fine ? 8 : 5)
    // The bracket under the track that carries both posts.
    if (fine) rod(P.teal, v(add(a, mul(f.left, 0.2)), -0.95), v(add(b, mul(f.left, -0.2)), -0.95), 0.1, 4, 'both')
  }
  const i0 = place(F, 11.7), i1 = place(F, 22)
  catwalk(P.teal, F.slice(i0, i1).filter((_, i) => i % 2 === 0).map(level), { off: 0.85, w: 1.1, dz: 0.2, sides: [-1], rail: fine ? P.teal : undefined })
}
/** The show building behind the tower, corners clockwise, its eaves and its ridge. */
const HOUSE: P2[] = [[-27.8, 18.6], [-24.1, 22.1], [-12.7, 8.8], [-16.3, 5.6]], EAVE = 6.4, RIDGE = 7.8
function house(P: Parts) {
  const [a, b, c, d] = HOUSE, v = (q: P2, z: number): V3 => [q[0], q[1], z], m = (p: P2, q: P2): P2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], e = unit([d[0] - a[0], d[1] - a[1], 0]), n: V3 = [e[1], -e[0], 0], R0 = m(a, b), R1 = m(d, c)
  poly(P.blue, [v(a, 0), v(d, 0), v(d, EAVE), v(a, EAVE)], n); poly(P.blue, [v(b, 0), v(c, 0), v(c, EAVE), v(b, EAVE)], mul(n, -1))
  poly(P.blue, [v(a, 0), v(b, 0), v(b, EAVE), v(R0, RIDGE), v(a, EAVE)], mul(e, -1)); poly(P.blue, [v(d, 0), v(c, 0), v(c, EAVE), v(R1, RIDGE), v(d, EAVE)], e)
  const o = 0.25, k = (q: V3, s: number, w: number) => add(add(q, mul(e, s * o)), add(mul(n, w * o), [0, 0, w ? -0.13 : 0]))
  for (const [p, q, w] of [[a, d, 1], [b, c, -1]] as [P2, P2, number][]) {
    const r = [k(v(p, EAVE), -1, w), k(v(q, EAVE), 1, w), k(v(R1, RIDGE), 1, 0), k(v(R0, RIDGE), -1, 0)].map((x) => add(x, [0, 0, 0.08]))
    poly(P.roof, r, add(mul(n, w), [0, 0, 2])); poly(P.roof, r.map((x) => add(x, [0, 0, -0.16])), add(mul(n, -w), [0, 0, -2])); poly(P.roof, [r[0], r[1], add(r[1], [0, 0, -0.16]), add(r[0], [0, 0, -0.16])], mul(n, w))
    for (const [x, y, s] of [[0, 3, -1], [1, 2, 1]]) poly(P.roof, [r[x], r[y], add(r[y], [0, 0, -0.16]), add(r[x], [0, 0, -0.16])], mul(e, s))
  }
}
/** The coaster's wing of the station: roof corners from the aerials, eaves, ridge and platform from the photos. */
const NW: P2 = [-11.2, -10.3], NE: P2 = [-5, -9.4], SE: P2 = [-3.1, -26.5], SW: P2 = [-8.5, -27.7], TOP = 7.8, LIP = 6.7, FLOOR = 3.6
function station(P: Parts, F: Hang[], fine: boolean) {
  const v = (q: P2, z: number): V3 => [q[0], q[1], z], mix = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], N = mix(NW, NE, 0.5), Z = mix(SW, SE, 0.5), M = fine ? P.maroon : P.teal
  for (const [a, b, w] of [[NW, SW, -1], [NE, SE, 1]] as [P2, P2, number][]) {
    const r = [v(a, LIP), v(b, LIP), v(Z, TOP), v(N, TOP)], d = r.map((q) => add(q, [0, 0, -0.18]))
    poly(P.roof, r, [w, 0, 3]); poly(M, d, [-w, 0, -3]); poly(P.roof, [r[0], r[1], d[1], d[0]], [w, 0, 0]); poly(P.roof, [r[0], r[3], d[3], d[0]], [0, 1, 0]); poly(P.roof, [r[1], r[2], d[2], d[1]], [0, -1, 0])
    // Posts from the ground, with an arch between each two on both storeys.
    const m = fine ? 5 : 4, at = (k: number) => mix(mix(a, N, 0.12), mix(b, Z, 0.12), 0.03 + (0.94 * k) / (m - 1)), R = fine ? 0.13 : 0.2
    const ok = (q: P2) => F.every((f) => f.p[2] > 7 || Math.hypot(f.p[0] - q[0], f.p[1] - q[1]) > 1)
    const posts = Array.from({ length: m }, (_, k) => at(k)).filter(ok)
    for (const q of posts) slab(M, v(q, LIP / 2), [R, 0, 0], [0, R, 0], [0, 0, LIP / 2], 'dD')
    if (fine) for (let k = 0; k + 1 < posts.length; k++) { arch(P.gold, v(posts[k], 5.2), v(posts[k + 1], 5.2), 1.2, 0.11, 6); if (ok(mix(posts[k], posts[k + 1], 0.5))) arch(P.gold, v(posts[k], 1.9), v(posts[k + 1], 1.9), 1.2, 0.11, 6) }
  }
  // The south gable's open truss.
  if (fine) { const a = mix(SW, Z, 0.12), b = mix(SE, Z, 0.12); rod(P.maroon, v(a, 6.45), v(b, 6.45), 0.09, 4); for (const k of [0.3, 0.5, 0.7]) { const q = mix(a, b, k); rod(P.maroon, v(q, 6.45), v(q, k === 0.5 ? 7.6 : 7.2), 0.06, 4) } }
  // Platforms either side of the train, from the eaves to the track.
  const I = F.map((f, i) => ({ f, i })).filter(({ f }) => f.p[1] < -5.4 && f.p[1] > -25.4 && f.p[0] > -9.5 && f.p[0] < -4 && f.p[2] < 4).map(({ f }) => f).filter((_, i, a) => i % 8 === 0 || i === a.length - 1)
  const edge = (y: number, w: number): number => { const [a, b] = w < 0 ? [NW, SW] : [NE, SE], k = (y - a[1]) / (b[1] - a[1]); return a[0] + (b[0] - a[0]) * k - w * 0.35 }
  for (const w of [-1, 1]) for (let k = 0; k + 1 < I.length; k++) {
    const q = (f: Hang, o: boolean, z: number): V3 => [o ? edge(f.p[1], w) : f.p[0] + w * 0.75, f.p[1], z], a = I[k], b = I[k + 1]
    if (Math.min(w * (edge(a.p[1], w) - a.p[0]), w * (edge(b.p[1], w) - b.p[0])) < 1) continue
    const A = [q(a, false, FLOOR), q(a, true, FLOOR), q(b, true, FLOOR), q(b, false, FLOOR)], D = A.map((x) => add(x, [0, 0, -0.35]))
    poly(M, A, [0, 0, 1]); poly(M, D, [0, 0, -1]); poly(P.teal, [A[1], A[2], D[2], D[1]], [w, 0, 0]); poly(P.teal, [A[0], A[3], D[3], D[0]], [-w, 0, 0])
    if (!k) poly(P.teal, [A[0], A[1], D[1], D[0]], [0, 1, 0]); if (k === I.length - 2) poly(P.teal, [A[2], A[3], D[3], D[2]], [0, -1, 0])
    if (fine) { for (const h of [0.6, 1.1]) rod(P.teal, add(A[1], [0, 0, h]), add(A[2], [0, 0, h]), 0.05, 3); rod(P.teal, A[1], add(A[1], [0, 0, 1.1]), 0.06, 3) }
  }
}

const COLOURS = { green: finish('tony-green', 0x327a75), teal: finish('tony-teal', 0x2c6470), blue: finish('tony-blue', 0x3d68b0), roof: finish('tony-teal-roof', 0x63b9ac), white: PALETTE.trim, gold: finish('neon-tony-bulbs', 0xd8b25c), maroon: finish('tony-maroon', 0x7d4247), footing: finish('concrete', 0xc9c5bb) }
const RED = finish('tony-red', 0xc23a34), GILT = finish('tony-gilt', 0xd9a441), BLACK = finish('tony-black', 0x33363b)
/** A car: an open red tub edged in gold, two benches; `lead` adds the rounded nose. x forward, y left, z up from the rails. */
function car(lead = false): CarParts {
  const red = new Part(), gilt = new Part(), black = new Part()
  for (const x of [0.55, -0.55]) for (const s of [1, -1]) slab(black, [x, s * 0.49, 0.08], [0.24, 0, 0], [0, 0.08, 0], [0, 0, 0.16], 'D')
  slab(black, [0, 0, 0.27], [0.86, 0, 0], [0, 0.4, 0], [0, 0, 0.07], 'D')
  slab(red, [0, 0, 0.4], [0.86, 0, 0], [0, 0.6, 0], [0, 0, 0.07])
  for (const s of [1, -1]) {
    slab(red, [0, s * 0.57, 0.68], [0.86, 0, 0], [0, 0.04, 0], [0, 0, 0.22], 'dD')
    slab(gilt, [0, s * 0.575, 0.93], [0.88, 0, 0], [0, 0.055, 0], [0, 0, 0.035]); slab(gilt, [0, s * 0.605, 0.42], [0.86, 0, 0], [0, 0.02, 0], [0, 0, 0.035], s > 0 ? 'b' : 'B')
    for (const x of [0.82, -0.82]) slab(gilt, [x, s * 0.61, 0.68], [0.045, 0, 0], [0, 0.02, 0], [0, 0, 0.23], s > 0 ? 'bdD' : 'BdD')
  }
  slab(red, [0.83, 0, 0.7], [0.03, 0, 0], [0, 0.55, 0], [0, 0, 0.26], 'd')
  for (const x of [0.42, -0.42]) {
    slab(black, [x - 0.05, 0, 0.56], [0.22, 0, 0], [0, 0.52, 0], [0, 0, 0.09], 'd'); slab(red, [x - 0.32, 0, 0.9], [0.06, 0, 0], [0, 0.52, 0], [-0.03, 0, 0.36], 'd')
    tube(black, [[x + 0.22, 0.45, 0.6], [x + 0.14, 0.4, 0.98], [x + 0.14, -0.4, 0.98], [x + 0.22, -0.45, 0.6]], [0.03, 0.03, 0.03, 0.03], 3)
  }
  if (lead) {
    const ring = (x: number, w: number, z0: number, z1: number): V3[] => [[x, w, z0], [x, w, (z0 + z1) / 2 + 0.08], [x, w * 0.6, z1], [x, -w * 0.6, z1], [x, -w, (z0 + z1) / 2 + 0.08], [x, -w, z0]]
    loft(red, [ring(0.86, 0.61, 0.33, 1), ring(1.12, 0.52, 0.34, 0.92), ring(1.32, 0.3, 0.4, 0.74)]); slab(gilt, [0.88, 0, 0.98], [0.04, 0, 0], [0, 0.42, 0], [0, 0, 0.05])
  } else slab(black, [1.0, 0, 0.27], [0.15, 0, 0], [0, 0.07, 0], [0, 0, 0.05], 'aA')
  return [{ part: red, material: RED }, { part: gilt, material: GILT }, { part: black, material: BLACK }]
}
async function build(file: string, fine: boolean, tris: number, bytes: number, F: Hang[]) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  track(P, F, fine); supports(P, F, fine); tower(P, fine); lift(P, F, fine); house(P); station(P, F, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).filter((k) => P[k].triangles).map((k) => ({ part: P[k], material: COLOURS[k] }))
  raise(parts.map((q) => q.part), LOW)
  for (const { part: p } of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i])
  const one = car(), run = fine ? train(F, [car(true), one, one, one, one, one], { start: 19, lift: sOf(11.7), crest: 72, brake: sOf(BRAKE), creep: 2.5, chain: 2, losses: [LOST, 0], dwell: 10 }, { pitch: 1.9, base: 1.1, off: 0.05, twist: 1.5, raise: LOW }) : undefined
  await save("Tony's Express", file, parts, tris, bytes, { height: 25 + LOW, trackLength: 400 }, run)
}
if (import.meta.main) {
  const F = hang(KEYS, { slow: [[sOf(BRAKE), sOf(CREST)]], ease: 0.8, most: 50, lost: LOST })
  if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F))
  report(F, WAY, LOST, sOf(BRAKE), 28)
  await build('nyc-tonys-express.glb', false, 5000, 250_000, F)
  await build('nyc-tonys-express.detail.glb', true, 40_000, 1_500_000, F)
}
