/**
 * Truist Stadium (2010), 951 Ballpark Way, Winston-Salem, North Carolina: the
 * downtown ballpark of the Winston-Salem Dash. BB&T Ballpark until June 2020.
 * Architects 360 Architecture with CJMW. Original procedural geometry, CC0-1.0.
 * bun generators/wsnc-truist-stadium.ts writes models/wsnc-truist-stadium.glb
 * (low) and .detail.glb (detail) from one builder. Uses clt-stadium-kit.ts.
 *
 * Map frame: x east, y north, z up, metres. Anchor -80.25508 36.09192, bearing
 * 0. Home plate is at the south-west; stands run north and east from it.
 * z in this code = NAVD88 - 250; `writeLod` drops all but the feet by 9.5, so
 * y = 0 is the car park under the south-east corner, the lowest ground touched.
 *
 * Elevation 0: the field (261.2 m) is dug 5 m below the concourse (266.6), and
 * the map's terrain (Mapterhorn) already shows it at 261.2. No grass, dirt,
 * track, berm or paving is modelled.
 *
 * Identity, in order: the long shallow-V roof bent round home plate; the four
 * open steel light towers standing through it; the curved brick front with its
 * stone-striped piers under a dark band; the dark seating bowl; the brick
 * office block at the south-east; the scoreboard in right-centre.
 *
 * Evidence
 * - OSM: way/1084051622 (building=grandstand: stands, roof, office block and
 *   concourse). way/280374978 (leisure=stadium) is the whole site and
 *   way/280374979 the pitch: neither is a building, so neither is replaced.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 1 m and
 *   0.5 m, agrees with OSM within 1 m. MEASURED: roof 27.3 outer edge, 26.6
 *   valley, 27.0 inner edge; front row 12, concourse 16.6; light towers 45.6,
 *   their places and widths (12.6 m and 8 m); outfield poles 44.9; office
 *   block parapet 24.3, roof 22.4; scoreboard top 34.8, 21.5 m long; outfield
 *   walls 14.3 and 19.0; low flat roof beside the office block 17.8.
 * - NC OneMap latest orthophoto (services.nconemap.gov; terms: free and
 *   unrestricted use): roof edges, aisles, dugouts, terraces, roof plant.
 * - Photos (Wikimedia Commons; links in the catalog entry):
 *   Dougtone, CC BY-SA 2.0, "North Carolina - 6310869108" (2011), the curved
 *   front from the south-west; NCDOTcommunications, CC BY 2.0, "Biz40NC
 *   2018-06 01" (from the south-west) and "Biz40NC 2015-10 01" (from the
 *   south); DiscoA340, CC BY-SA 4.0, "Truist Stadium seen from US 421" (2023,
 *   from the south-east); Byronemerson, CC BY-SA 3.0, "BB&T Ballpark in
 *   Winston-Salem, NC" (2014), the inside from the third-base seats.
 *   https://commons.wikimedia.org/wiki/File:North_Carolina_-_6310869108.jpg
 *   https://commons.wikimedia.org/wiki/File:Biz40NC_2018-06_01.jpg
 *   https://commons.wikimedia.org/wiki/File:Biz40NC_2015-10_01.jpg
 *   https://commons.wikimedia.org/wiki/File:Truist_Stadium_seen_from_US_421.jpg
 *   https://commons.wikimedia.org/wiki/File:BB%26T_Ballpark_in_Winston-Salem,_NC_.jpg
 * - Lidar source: https://www.usgs.gov/3d-elevation-program
 * - Name and dates: https://en.wikipedia.org/wiki/Truist_Stadium_(Winston-Salem)
 *
 * PHOTO-SCALED: window, string-course, coping and pier heights, the club
 * level's floor, the towers' bracing.
 * ESTIMATED: the third-base wing's back, mirrored from the first-base wing; the
 * two northern bays of the front; the scoreboard's lower edge and posts.
 * TERRAIN: the hill stands 1 to 3 m above the concourse just outside the
 * north-west corner (lidar 18.3-20 against 16.6), so the map's ground covers
 * a strip of concourse and the last seat rows there, as it slopes in from
 * outside. The heights are the lidar's own; they are kept.
 * LEFT OUT: signs' lettering; the freestanding sign wall by the road, the team
 * store and the ticket office, which stand apart; the right-field party deck,
 * newer than the lidar and in no photo.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box } from './dc-nationals-park'
import { block, mix, panel, prism, quad, railing, rake, wall, writeLod, type Pair, type XY } from './clt-stadium-kit'

const SHIFT = -9.5, ROW1 = 12, DECK = 16.6, COPE = 22.8
const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
const v = (p: XY, z: number): V3 => [p[0], p[1], z]
const unit = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }

/** A cross-section of the stand: front row, roof's inner and outer edge, concourse's outer edge. */
type St = { f: XY; n: XY; o: XY; d: XY }
const lerpSt = (a: St, b: St, t: number): St => ({ f: mix(a.f, b.f, t), n: mix(a.n, b.n, t), o: mix(a.o, b.o, t), d: mix(a.d, b.d, t) })
const W0: St = { f: [-58.8, -7.6], n: [-69, -4], o: [-87.9, 2.6], d: [-87.9, 2.6] }
const W1: St = { f: [-44.4, 33.8], n: [-54.6, 37.4], o: [-73.2, 44.6], d: [-73.2, 44.6] }
const S0: St = { f: [-42.3, -39.7], n: [-45.1, -51.9], o: [-49.5, -70.6], d: [-50.6, -74.4] }
const S1: St = { f: [1.8, -50], n: [-1, -61.7], o: [-4.5, -80.6], d: [-4.8, -86.1] }
const c = (f: XY, n: XY, o: XY): St => ({ f, n, o, d: o })
/** The curve: one section at each brick pier, ten bays. */
const CURVE: St[] = [
  c([-58.8, -7.6], [-69, -4], [-95.4, 5]), c([-61.5, -14.5], [-72.4, -12], [-99, -5.3]), c([-63.9, -20.8], [-74.8, -18.5], [-101.7, -16.3]),
  c([-63.9, -26.4], [-74.8, -27.5], [-102.1, -27.4]), c([-62.8, -29.5], [-73, -34], [-100.2, -38.2]), c([-60.9, -32.7], [-69.6, -40.5], [-95.3, -49.4]),
  c([-58, -34.7], [-65.5, -44.8], [-90, -57.2]), c([-55, -36.7], [-60.5, -48.8], [-82, -64.8]), c([-51, -37.7], [-55, -50.2], [-72.2, -70.5]),
  c([-47, -38.6], [-50.2, -50.9], [-62.5, -73.9]), c([-42.3, -39.7], [-45.1, -51.9], [-51.3, -76.8]),
]
// the curve's end joints lie on the wings' own, so the two roofs share one seam
for (const [s, w] of [[CURVE[0], W0], [CURVE[10], S0]] as [St, St][]) { const k = Math.hypot(s.o[0] - s.n[0], s.o[1] - s.n[1]) / Math.hypot(w.o[0] - w.n[0], w.o[1] - w.n[1]); s.o = s.d = mix(w.n, w.o, k) }
const CUT = [0, 0.32, 0.64, 0.87, 1] // the club ends at 0.64 of each wing, its open deck at 0.87, the roof at 1
const WEST = CUT.map((t) => lerpSt(W0, W1, t)), SOUTH = CUT.map((t) => lerpSt(S0, S1, t))
const len = (s: St) => Math.hypot(s.o[0] - s.n[0], s.o[1] - s.n[1])
/** The point `r` metres outward of the roof's inner edge. */
const at = (s: St, r: number): XY => mix(s.n, s.o, r / len(s))
const back = (s: St): XY => mix(s.f, s.n, 1.4)
const VALLEY = 10
const roofZ = (_s: St, r: number) => (r < VALLEY ? 27 - (0.4 * r) / VALLEY : 26.6 + 0.039 * (r - VALLEY)) // the wings and the curve share one slope

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), dark = new Part(), roof = new Part(), glass = new Part(), lamp = new Part()
  /** A flush window with a shallow segmental head. */
  const win = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, rise: number, off = 0.05) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: V3 = [u[1], -u[0], 0]
    const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * off, a[1] + u[1] * s + n[1] * off, z]
    quad(p, [P(s0, z0), P(s1, z0), P(s1, z1 - rise), P(s0, z1 - rise)], n)
    const N = detail ? 6 : 4, h = (t: number) => z1 - rise + rise * (1 - (2 * t - 1) ** 2)
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N, A = s0 + (s1 - s0) * t0, B = s0 + (s1 - s0) * t1
      quad(p, [P(A, z1 - rise), P(B, z1 - rise), P(B, h(t1)), P(A, h(t0))], n)
    }
  }
  const beam = (p: Part, a: V3, b: V3, w: number, side: V3) => { // a square bar from a to b
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), u: V3 = [d[0] / l, d[1] / l, d[2] / l]
    const t: V3 = [u[1] * side[2] - u[2] * side[1], u[2] * side[0] - u[0] * side[2], u[0] * side[1] - u[1] * side[0]]
    box(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [u, side, t], [l / 2, w / 2, w / 2], true)
  }

  // --- the seating bowl --------------------------------------------------------
  const NW: Pair[] = [{ f: [-35.8, 44.3], b: [-49.4, 57.4] }, { f: [-43, 37.3], b: [-58.6, 45.4] }]
  const bowl: Pair[] = [...NW, ...[...WEST].reverse().map((s) => ({ f: s.f, b: back(s) })), ...CURVE.slice(1, -1).map((s) => ({ f: s.f, b: back(s) })), ...SOUTH.map((s) => ({ f: s.f, b: back(s) }))]
  const skip = new Set([2, 8, 10, 12, 14]) // sections too narrow at the front for a stair of their own
  rake(bowl, ROW1, () => DECK, () => dark, detail ? 13 : 0, stone, (i) => i > 0 && i < bowl.length - 1 && !skip.has(i), 1.2)
  const lip = bowl.map((p) => mix(p.f, p.b, -0.05))
  wall(stone, lip, 0, () => ROW1 + 0.4, -1) // the field lies to the left, walking north to south to east
  for (let i = 0; i < lip.length - 1; i++) quad(stone, [v(lip[i], ROW1 + 0.4), v(lip[i + 1], ROW1 + 0.4), v(bowl[i + 1].f, ROW1 + 0.4), v(bowl[i].f, ROW1 + 0.4)], UP)
  wall(stone, bowl.map((p) => p.f), ROW1, () => ROW1 + 0.4, 1)
  /** A stone kerb closing the stepped end of a stand. */
  const kerb = (f: XY, b: XY, z0: number, z1: number) => {
    const u = unit(f, b), n: XY = [-u[1] * 0.2, u[0] * 0.2], P = (p: XY, k: number, z: number): V3 => [p[0] + n[0] * k, p[1] + n[1] * k, z]
    for (const k of [-1, 1]) quad(stone, [P(f, k, 0), P(b, k, 0), P(b, k, z1 + 0.5), P(f, k, z0 + 0.5)], [n[0] * k, n[1] * k, 0])
    quad(stone, [P(f, -1, z0 + 0.5), P(f, 1, z0 + 0.5), P(b, 1, z1 + 0.5), P(b, -1, z1 + 0.5)], UP)
    quad(stone, [P(f, -1, 0), P(f, 1, 0), P(f, 1, z0 + 0.5), P(f, -1, z0 + 0.5)], [-u[0], -u[1], 0]); quad(stone, [P(b, -1, 0), P(b, 1, 0), P(b, 1, z1 + 0.5), P(b, -1, z1 + 0.5)], [u[0], u[1], 0])
  }
  kerb(NW[0].f, NW[0].b, ROW1, DECK); kerb(S1.f, back(S1), ROW1, DECK); kerb([16.5, -46], [21.5, -58.5], ROW1, DECK)
  // the dugouts, set into the front rows
  for (const [a, b] of [[[-53.4, 7.6], [-59, -8.1]], [[-39, -40.5], [-21.5, -44.5]]] as [XY, XY][]) {
    const u = unit(a, b), n: XY = [-u[1], u[0]], P = (p: XY, o: number): XY => [p[0] + n[0] * o, p[1] + n[1] * o] // n points to the field
    prism([P(a, 1), P(b, 1), P(b, -3), P(a, -3)], 0, 13.4, stone, roof)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); panel(dark, P(b, 1), P(a, 1), 0.5, L - 0.5, 11.4, 12.9)
  }

  // --- the concourse deck --------------------------------------------------------
  const deckSegs: [St, St, boolean][] = []
  for (const run of [WEST, CURVE, SOUTH]) for (let i = 0; i < run.length - 1; i++) deckSegs.push([run[i], run[i + 1], run === CURVE])
  for (const [A, B, curved] of deckSegs) {
    const a = curved ? at(A, len(A) - 1.8) : A.d, b = curved ? at(B, len(B) - 1.8) : B.d
    quad(stone, [v(back(A), DECK), v(back(B), DECK), v(b, DECK), v(a, DECK)], UP)
  }
  { // the low wall behind the bleachers past third base; the walk behind it is on the ground
    const b = [back(W1), NW[1].b, NW[0].b], o = b.map((p, i): XY => [p[0] - (i ? 0.25 : 0.1), p[1] + 0.3])
    for (let i = 0; i < 2; i++) prism([b[i], b[i + 1], o[i + 1], o[i]], 0, 17.6, stone, stone)
    quad(brick, [v(W1.d, 0), v(back(W1), 0), v(back(W1), DECK), v(W1.d, DECK)], [0.33, 0.94, 0])
  }
  wall(brick, [W0.d, W1.d], 0, () => DECK, -1)
  { // the picnic terrace past first base, and the concourse on round right field
    const f: XY[] = [[1.8, -50], [9.2, -48], [16.5, -46]], b: XY[] = [back(S1), [13, -63], [21.5, -58.5]]
    rake(f.map((p, i) => ({ f: p, b: b[i] })), ROW1, () => DECK, () => stone, 5, null, () => false)
    wall(stone, f, 0, () => ROW1, -1)
    if (detail) for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) { // four-seat tables
      const t = (r + 0.5) / 5, s = (k + 0.5) / 5, p = mix(mix(f[0], f[2], s), mix(b[0], b[2], s), t), z = ROW1 + ((DECK - ROW1) * (r + 1)) / 5
      block(dark, p[0] - 0.75, p[1] - 0.75, p[0] + 0.75, p[1] + 0.75, z + 0.3, z + 0.75, dark, true)
    }
    const E: XY[] = [back(S1), [13, -63], [21.5, -58.5], [27, -54.3], [41.4, -53.2], [64, -41.1], [63.8, -36.8], [63.4, -33.4], [63.1, -0.6], [62.9, 24.4], [73.7, 5.6], [74.6, -53], [68.1, -56.6], [64.7, -50.1], [54.4, -55.4], [14, -76.1], [-4.8, -86.1]]
    prism(E, 0, DECK, brick, stone)
    const rim = (line: XY[]) => { // a stone-capped kerb with a rail
      for (let i = 0; i < line.length - 1; i++) { const a = line[i], b = line[i + 1], u = unit(a, b), n: XY = [-u[1] * 0.35, u[0] * 0.35]; prism([a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], DECK, DECK + 0.35, stone, stone) }
      if (detail) railing(dark, line, () => DECK + 0.35, 3, 0.9)
    }
    rim([[56, -54.6], [64.7, -50.1]]); rim([[68.1, -56.6], [74.6, -53], [73.9, -12]]); rim([S0.d, S1.d])
    // right-field seats over the high wall
    rake([{ f: [58.8, -33.6], b: [63.4, -33.4] }, { f: [58.6, -18.5], b: [63.2, -18] }, { f: [58.4, -3.3], b: [63.1, -0.6] }], 14.9, () => DECK + 0.2, () => dark, detail ? 4 : 2, null, () => false)
    wall(dark, [[58.8, -33.6], [58.4, -3.3]], 0, () => 15.1, -1); quad(dark, [[58.8, -33.6, 0], [63.6, -36, 0], [63.6, -36, DECK], [58.8, -33.6, 15.1]], [0, -1, 0]); quad(dark, [[58.4, -3.3, 0], [63.1, -0.6, 0], [63.1, -0.6, DECK], [58.4, -3.3, 15.1]], [0, 1, 0])
    // the low flat roof along the outside of the concourse
    prism([[19.5, -76.6], [57, -58.2], [55.5, -55.2], [18, -73.8]], 0, 17.8, brick, roof)
  }
  { // the first-base wing's terrace wall, with its broad arches
    const L = Math.hypot(S1.d[0] - S0.d[0], S1.d[1] - S0.d[1])
    wall(brick, [S0.d, S1.d], 0, () => DECK, 1)
    for (let i = 0; i < 4; i++) { const m = 5.5 + i * 11; win(stone, S0.d, S1.d, m - 3.2, m + 3.2, 10.2, 13.6, 1, 0.05); win(dark, S0.d, S1.d, m - 2.6, m + 2.6, 10.2, 13.05, 0.9, 0.1) }
    if (detail) for (let i = 0; i < 3; i++) { const m = 11 + i * 11; panel(stone, S0.d, S1.d, m - 0.35, m + 0.35, 11.6, 14.2) }
    panel(stone, S0.d, S1.d, 0, L, DECK - 0.4, DECK, 0.08)
  }

  // --- the club level -------------------------------------------------------------
  const FLOOR = 21.9
  const club = (A: St, B: St, curved: boolean, west = false) => { // west runs the other way, so its panels turn round
    const out: V3 = [A.o[0] - A.n[0] + B.o[0] - B.n[0], A.o[1] - A.n[1] + B.o[1] - B.n[1], 0], inn: V3 = [-out[0], -out[1], 0]
    const face = (p: Part, r: (s: St) => number, z0: number, z1: (s: St) => number, h: V3) => { const a = at(A, r(A)), b = at(B, r(B)); quad(p, [v(a, z0), v(b, z0), v(b, z1(b === a ? A : B)), v(a, z1(A))], h) }
    const flat = (p: Part, r0: (s: St) => number, r1: (s: St) => number, z0: number, z1: number, h: V3) => quad(p, [v(at(A, r0(A)), z0), v(at(B, r0(B)), z0), v(at(B, r1(B)), z1), v(at(A, r1(A)), z1)], h)
    const k = (x: number) => () => x, rear = (s: St) => len(s) - (curved ? 1.8 : 2), under = (r: number) => (s: St) => roofZ(s, r) - 0.45
    // balcony: pale fascia, two banks of seats with a pale wall between, then glass to the roof
    face(stone, k(1.5), 20.2, k(21.1), inn); flat(dark, k(1.5), rear, 20.2, 20.2, DN)
    if (detail) for (let i = 0; i < 3; i++) { const r = 1.5 + i * 1.1, z = 21.1 + i * 0.3; flat(dark, k(r), k(r + 1.1), z, z, UP); face(dark, k(r + 1.1), z, k(z + 0.3), inn) }
    else flat(dark, k(1.5), k(4.8), 21, 21.9, [0, 0, 1])
    face(stone, k(4.8), 21.9, k(22.8), inn); flat(stone, k(4.8), k(5.3), 22.8, 22.8, UP)
    face(glass, k(5.3), 22.8, k(25.7), inn); face(dark, k(5.3), 25.7, under(5.3), inn)
    const L = Math.hypot(B.n[0] - A.n[0], B.n[1] - A.n[1]), m = Math.max(1, Math.round(L / (detail ? 4 : 8)))
    for (let i = 0; i < m; i++) { const w = 0.28, [g0, g1] = west ? [at(A, 5.3), at(B, 5.3)] : [at(B, 5.3), at(A, 5.3)], q = Math.hypot(g1[0] - g0[0], g1[1] - g0[1]), s = (q * (i + 0.5)) / m; panel(dark, g0, g1, s - w, s + w, 22.8, 25.7, 0.06) }
    if (curved) { // concessions wall round the back of the lower seats
      face(stone, k(5), DECK, k(20.2), inn)
      const g0 = at(B, 5), g1 = at(A, 5), q = Math.hypot(g1[0] - g0[0], g1[1] - g0[1]); if (q > 5) panel(dark, g0, g1, q * 0.15, q * 0.85, 17.4, 19.4)
      return
    }
    // the wing's dark back, with small windows and doors
    face(dark, rear, 20.2, (s) => under(len(s) - 2)(s), out)
  }
  /** Panels on a wing's back: outside lies to the right walking a to b. */
  const wing = (run: St[], flip: boolean) => {
    const a0 = at(run[0], len(run[0]) - 2), b0 = at(run[2], len(run[2]) - 2), [a, b] = flip ? [b0, a0] : [a0, b0], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    panel(stone, a, b, 0, L, 21.2, 21.6, 0.08)
    for (let i = 0; i < (detail ? 5 : 3); i++) { const s = (L * (i + 0.5)) / (detail ? 5 : 3); panel(glass, a, b, s - 0.5, s + 0.5, 23, 24.3) }
    for (const t of detail ? [0.22, 0.82] : []) panel(roof, a, b, L * t - 0.6, L * t + 0.6, 21.7, 24.6)
    // the end of the enclosed club, with its glass, and the open deck beyond it
    const E = run[2], F = run[3], u = unit(run[0].n, run[4].n), h: V3 = [u[0], u[1], 0], r1 = len(E) - 2
    const z = (r: number) => roofZ(E, r) - 0.45
    quad(dark, [v(at(E, 1.5), 20.2), v(at(E, r1), 20.2), v(at(E, r1), z(r1)), v(at(E, 5.3), z(5.3))], h)
    quad(dark, [v(at(E, 1.5), 20.2), v(at(E, 5.3), z(5.3)), v(at(E, 5.3), 21.9), v(at(E, 1.5), 21.1)], h)
    const g: [XY, XY] = flip ? [at(E, 6.2), at(E, r1 - 1)] : [at(E, r1 - 1), at(E, 6.2)], gl = Math.hypot(g[1][0] - g[0][0], g[1][1] - g[0][1])
    panel(glass, g[0], g[1], 0, gl, 22.2, 25.4)
    const P = (s: St, r: number) => at(s, r)
    prism([P(E, 3), P(F, 3), P(F, r1), P(E, r1)], FLOOR - 0.7, FLOOR, dark, stone)
    quad(dark, [P(E, 3), P(F, 3), P(F, r1), P(E, r1)].map((p) => v(p, FLOOR - 0.7)), DN)
    const rail = [P(E, 3), P(F, 3), P(F, r1), P(E, r1)]
    if (detail) railing(dark, rail, () => FLOOR, 2, 1.1)
    // the stair down from the deck's end
    const s0 = at(F, 5), run5 = Math.hypot(run[4].n[0] - F.n[0], run[4].n[1] - F.n[1]) - 0.4, s1: XY = [s0[0] + u[0] * run5, s0[1] + u[1] * run5], side: V3 = [-u[1], u[0], 0]
    const K = (p: XY, o: number, zz: number): V3 => [p[0] + side[0] * o, p[1] + side[1] * o, zz]
    for (const [d, hh] of [[0, UP], [-0.5, DN]] as [number, V3][]) quad(dark, [K(s0, -0.9, FLOOR + d), K(s0, 0.9, FLOOR + d), K(s1, 0.9, DECK + 0.4 + d), K(s1, -0.9, DECK + 0.4 + d)], hh)
    for (const o of [-0.9, 0.9]) quad(dark, [K(s0, o, FLOOR + (detail ? 0 : 0.5)), K(s1, o, DECK + 0.4 + (detail ? 0 : 0.5)), K(s1, o, DECK - 0.1), K(s0, o, FLOOR - 0.5)], [side[0] * o, side[1] * o, 0])
    if (!detail) for (const o of [-0.9, 0.9]) quad(dark, [K(s0, o, FLOOR + 0.5), K(s1, o, DECK + 0.9), K(s1, o, DECK), K(s0, o, FLOOR - 0.4)], [-side[0] * o, -side[1] * o, 0])
    // concession block under the club, on the outside
    const c0 = lerpSt(run[0], run[4], 0.42), c1 = lerpSt(run[0], run[4], 0.68), ro = len(c0) - 2.1
    prism([at(c0, ro - 5), at(c1, ro - 5), at(c1, ro), at(c0, ro)], DECK, FLOOR - 0.7, stone, null)
    const [ca, cb] = flip ? [at(c1, ro), at(c0, ro)] : [at(c0, ro), at(c1, ro)], cl = Math.hypot(cb[0] - ca[0], cb[1] - ca[1])
    panel(dark, ca, cb, cl * 0.12, cl * 0.75, 18.7, 19.3, 0.1); if (detail) { panel(roof, ca, cb, cl * 0.17, cl * 0.4, 17.4, 18.6); panel(roof, ca, cb, cl * 0.47, cl * 0.7, 17.4, 18.6) }
    // steel columns: under the club, and from the open deck to the roof with their raking struts
    const post = (s: St, r: number, z0: number, z1: number) => { const p = at(s, r); block(dark, p[0] - 0.22, p[1] - 0.22, p[0] + 0.22, p[1] + 0.22, z0, z1) }
    for (const s of detail ? [run[0], lerpSt(run[0], run[1], 0.5), run[1], lerpSt(run[1], run[2], 0.5), run[2], run[3]] : [run[1], run[2], run[3]]) for (const r of [3, r1 - 0.4]) post(s, r, DECK, FLOOR - 0.7)
    for (const r of [4, r1 - 1]) {
      post(F, r, FLOOR, roofZ(F, r) - 0.4)
      const p = at(F, r), q = at(run[4], r), e = mix(p, q, 0.75)
      beam(dark, [p[0], p[1], 24.3], [e[0], e[1], roofZ(F, r) - 0.6], 0.3, side)
    }
  }
  for (let i = 0; i < 10; i++) club(CURVE[i], CURVE[i + 1], true)
  for (const run of [WEST, SOUTH]) for (let i = 0; i < 2; i++) club(run[i], run[i + 1], false, run === WEST)
  wing(SOUTH, false); wing(WEST, true)

  // --- the brick front ---------------------------------------------------------------
  const w = CURVE.map((s) => at(s, len(s) - 1.8)), w2 = CURVE.map((s) => at(s, len(s) - 2.5))
  for (let i = 0; i < 10; i++) { // north to south, outside on the right
    const a = w[i], b = w[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), out: V3 = [b[1] - a[1], -(b[0] - a[0]), 0], o: V3 = out[0] * (CURVE[i].o[0] - a[0]) + out[1] * (CURVE[i].o[1] - a[1]) > 0 ? out : [-out[0], -out[1], 0]
    const [p, q] = o === out ? [a, b] : [b, a]
    const P = (s: number) => (o === out ? s : L - s) // s runs north to south
    const pan = (m: Part, s0: number, s1: number, z0: number, z1: number, off = 0.05) => panel(m, p, q, Math.min(P(s0), P(s1)), Math.max(P(s0), P(s1)), z0, z1, off)
    const arch = (m: Part, s0: number, s1: number, z0: number, z1: number, rise: number, off = 0.05) => win(m, p, q, Math.min(P(s0), P(s1)), Math.max(P(s0), P(s1)), z0, z1, rise, off)
    quad(brick, [v(a, 0), v(b, 0), v(b, COPE), v(a, COPE)], o)
    quad(stone, [v(a, COPE), v(b, COPE), v(w2[i + 1], COPE), v(w2[i], COPE)], UP)
    pan(stone, 0, L, COPE - 0.85, COPE, 0.12)
    const zr = (j: number) => roofZ(CURVE[j], len(CURVE[j]) - 2.5) - 0.45
    quad(dark, [v(w2[i], COPE), v(w2[i + 1], COPE), v(w2[i + 1], zr(i + 1)), v(w2[i], zr(i))], o)
    pan(stone, 0, L, 16.15, 16.55, 0.08)
    if (detail || i > 4) pan(stone, 0, L, 13.9, 14.25, 0.08)
    const m = L / 2
    if (i === 7) { // the club entrance under its sign
      pan(stone, m - 3, m + 3, 17.6, 20.1, 0.12); if (detail) { pan(dark, m - 2, m + 2, 18.5, 19.2, 0.18); pan(roof, m - 4.6, m + 4.6, 20.8, 21.5, 0.12) }
      arch(stone, m - 3.3, m + 3.3, 10.3, 13.7, 0.9); arch(glass, m - 2.9, m + 2.9, 10.3, 13.35, 0.8, 0.1)
      if (detail) { for (const s of [-1, 1]) pan(dark, m + s - 0.09, m + s + 0.09, 10.3, 13, 0.14); pan(dark, m - 2.9, m + 2.9, 12.35, 12.5, 0.14) }
    } else if (i === 3 || i === 4) { // two blind bays: sills only
      for (const s of [-2.4, 0, 2.4]) pan(stone, m + s - 0.6, m + s + 0.6, 17.5, detail ? 17.75 : 17.85)
    } else {
      for (const s of [-2.4, 0, 2.4]) { arch(glass, m + s - 0.65, m + s + 0.65, 17.8, 20.1, 0.25); if (detail) { pan(stone, m + s - 0.75, m + s + 0.75, 17.5, 17.78, 0.12); pan(dark, m + s - 0.65, m + s + 0.65, 18.95, 19.05, 0.08) } }
      if (i > 4) { arch(stone, m - 3.3, m + 3.3, 10.3, 13.2, 0.9); arch(dark, m - 2.7, m + 2.7, 10.3, 12.75, 0.8, 0.1) }
    }
  }
  CURVE.forEach((s, i) => { // piers: brick, a stone stripe, a stone cap over the coping
    const d = unit(s.n, s.o), t: XY = [-d[1], d[0]], e = w[i], P = (x: number, y: number): XY => [e[0] + t[0] * x + d[0] * y, e[1] + t[1] * x + d[1] * y]
    prism([P(-0.95, -0.9), P(0.95, -0.9), P(0.95, 0.6), P(-0.95, 0.6)], 0, 23.3, brick, null)
    prism([P(-1.1, -0.95), P(1.1, -0.95), P(1.1, 0.75), P(-1.1, 0.75)], 23.3, 24, stone, stone)
    quad(stone, [P(-1.1, -0.95), P(1.1, -0.95), P(1.1, 0.75), P(-1.1, 0.75)].map((p) => v(p, 23.3)), DN)
    const [a, b] = [P(0.95, 0.6), P(-0.95, 0.6)]
    panel(stone, ...((b[1] - a[1]) * d[0] - (b[0] - a[0]) * d[1] > 0 ? [a, b] : [b, a]) as [XY, XY], 0.6, 1.3, 10, 21.6, 0.06)
  })
  for (const [C, W, h] of [[CURVE[0], WEST[0], 1], [CURVE[10], SOUTH[0], -1]] as [St, St, number][]) { // the curve's ends, where the wings step back
    const u = unit(C.n, C.o), n: V3 = h > 0 ? [-u[1], u[0], 0] : [-u[1], u[0], 0], N: V3 = n[0] * (W1.n[0] - W0.n[0]) * (h > 0 ? 1 : 0) + n[1] * (h > 0 ? 1 : 0) > 0 || (h < 0 && n[0] > 0) ? n : [-n[0], -n[1], 0]
    const r0 = 5, rw = len(W) - 2, r1 = len(C) - 1.8, z = (r: number) => roofZ(C, r) - 0.45
    quad(stone, [v(at(C, r0), DECK), v(at(C, rw), DECK), v(at(C, rw), 20.2), v(at(C, r0), 20.2)], N)
    quad(brick, [v(at(C, rw), 0), v(at(C, r1), 0), v(at(C, r1), COPE), v(at(C, rw), COPE)], N)
    quad(dark, [v(at(C, rw), COPE), v(at(C, r1 - 0.7), COPE), v(at(C, r1 - 0.7), z(r1 - 0.7)), v(at(C, rw), z(rw))], N)
  }

  // --- the roof -----------------------------------------------------------------------
  const TH = 0.45
  const cover = (A: St, B: St) => {
    const out: V3 = [A.o[0] - A.n[0] + B.o[0] - B.n[0], A.o[1] - A.n[1] + B.o[1] - B.n[1], 0], z = (s: St, r: number, d = 0) => v(at(s, r), roofZ(s, r) + d)
    for (const [a0, a1, b0, b1] of [[0, VALLEY, 0, VALLEY], [VALLEY, len(A), VALLEY, len(B)]]) {
      quad(roof, [z(A, a0), z(B, b0), z(B, b1), z(A, a1)], UP); quad(dark, [z(A, a0, -TH), z(B, b0, -TH), z(B, b1, -TH), z(A, a1, -TH)], DN)
    }
    quad(dark, [z(A, 0), z(B, 0), z(B, 0, -TH), z(A, 0, -TH)], [-out[0], -out[1], 0]); quad(dark, [z(A, len(A)), z(B, len(B)), z(B, len(B), -TH), z(A, len(A), -TH)], out)
  }
  for (const run of [WEST, CURVE, SOUTH]) for (let i = 0; i < run.length - 1; i++) cover(run[i], run[i + 1])
  for (const [s, h, r0] of [[W1, [0.33, 0.94, 0], 0], [S1, [0.97, -0.23, 0], 0], [CURVE[0], [0.33, 0.94, 0], len(W0)], [CURVE[10], [0.97, -0.23, 0], len(S0)]] as [St, V3, number][]) { // end fascias
    const pts = r0 ? [r0, len(s)] : [0, VALLEY, len(s)]
    for (let i = 0; i < pts.length - 1; i++) { const a = at(s, pts[i]), b = at(s, pts[i + 1]), za = roofZ(s, pts[i]), zb = roofZ(s, pts[i + 1]); quad(dark, [v(a, za), v(b, zb), v(b, zb - TH), v(a, za - TH)], h) }
  }
  if (detail) { // ribs under the deep inner eave, and the plant on the roof
    const ribs = [...[...WEST].reverse(), ...CURVE.slice(1, -1), ...SOUTH]
    for (const s of ribs) { const u = unit(s.n, s.o), side: V3 = [-u[1], u[0], 0], a = at(s, 0.3), b = at(s, 5.3); beam(dark, v(a, 26.4), v(b, 26.1), 0.3, side) }
  }
  { // plant wells on the roof behind home plate
    for (const [p, a, b] of [[[-93.5, -22], 2, 1.4], [[-83, -52], 2.4, 1.3], [[-72.6, -61.6], 2, 1.5], [[-65.5, -65.6], 2.2, 1.4]] as [XY, number, number][]) block(stone, p[0] - a, p[1] - b, p[0] + a, p[1] + b, 26.6, 28.3)
  }

  // --- the light towers -----------------------------------------------------------------
  const tower = (m: XY, dir: XY, half: number, posts: number) => { // dir runs along the tower; the field is to its left
    const s: V3 = [dir[0], dir[1], 0], f: V3 = [-dir[1], dir[0], 0], P = (a: number, z: number, o = 0): V3 => [m[0] + s[0] * a + f[0] * o, m[1] + s[1] * a + f[1] * o, z]
    const xs = Array.from({ length: posts }, (_, i) => -half + (2 * half * i) / (posts - 1)), T = 45.4
    for (const x of xs) box(dark, P(x, (26.4 + T) / 2), [s, f, UP], [0.24, 0.24, (T - 26.4) / 2])
    for (const z of [31.4, 37.2, 43]) beam(dark, P(-half, z), P(half, z), 0.36, f)
    for (let i = 0; i < posts - 1; i++) { beam(dark, P(xs[i], 37.4), P(xs[i + 1], 42.8), 0.2, f); beam(dark, P(xs[i], 42.8), P(xs[i + 1], 37.4), 0.2, f) }
    if (detail) for (const z of [43.6, 44.9]) { // two rows of lamps
      beam(dark, P(-half, z - 0.35, 0.3), P(half, z - 0.35, 0.3), 0.14, f)
      const k = posts === 3 ? 13 : 8
      for (let i = 0; i < k; i++) { const a = -half + (2 * half * (i + 0.5)) / k; box(roof, P(a, z + 0.1, 0.55), [s, f, UP], [0.34, 0.25, 0.36], true); box(lamp, P(a, z + 0.1, 0.83), [s, f, UP], [0.27, 0.05, 0.29], true) }
    } else {
      box(roof, P(0, 44.4, 0.4), [s, f, UP], [half, 0.2, 1], true)
      for (const z of [43.9, 44.9]) box(lamp, P(0, z, 0.66), [s, f, UP], [half - 0.2, 0.08, 0.32], true)
    }
    if (detail) { const x = half + 0.5; box(dark, P(x, 35.6, 0), [s, f, UP], [0.06, 0.3, 9.2]); for (const z of [31.4, 37.2, 43]) box(dark, P(x, z), [s, f, UP], [0.55, 0.6, 0.08], true) }
  }
  tower([-66.2, 32.6], [-0.33, -0.944], 6.2, 3); tower([-77.4, -0.5], [-0.33, -0.944], 4, 2)
  tower([-45, -60.5], [0.973, -0.231], 4, 2); tower([-11.6, -68.6], [0.973, -0.231], 6.2, 3)
  for (const [p, z0] of [[[68.5, -5.5], DECK], [[69.6, -34.6], DECK]] as [XY, number][]) { // the two poles on the right-field concourse
    const n = detail ? 8 : 5, ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [p[0] + r * Math.cos(a), p[1] + r * Math.sin(a), z] })
    dark.loft([ring(0.45, z0), ring(0.25, 44.6)])
    for (const z of [43, 44.4]) { block(roof, p[0] - 0.7, p[1] - 3, p[0] - 0.2, p[1] + 3, z - 0.4, z + 0.4, roof, true); if (!detail) block(lamp, p[0] - 0.85, p[1] - 2.8, p[0] - 0.7, p[1] + 2.8, z - 0.3, z + 0.3, lamp, true); else for (let i = 0; i < 6; i++) block(lamp, p[0] - 0.85, p[1] - 2.8 + i * 0.98, p[0] - 0.7, p[1] - 2.1 + i * 0.98, z - 0.32, z + 0.32, lamp, true) }
  }

  // --- the office block --------------------------------------------------------------------
  {
    const A: XY = [-8.6, -88.1], B: XY = [-5, -95.3], C: XY = [17.7, -82.9], D: XY = [14, -76.1], ring = [A, B, C, D]
    prism(ring, 0, 24.3, brick, null)
    const m: XY = [4.5, -85.6], inner = ring.map((p) => mix(p, m, 0.05))
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, e = unit(ring[i], ring[j]), o: V3 = [e[1], -e[0], 0], L = Math.hypot(ring[j][0] - ring[i][0], ring[j][1] - ring[i][1])
      quad(stone, [v(ring[i], 24.3), v(ring[j], 24.3), v(inner[j], 24.3), v(inner[i], 24.3)], UP)
      quad(brick, [v(inner[i], 22.4), v(inner[j], 22.4), v(inner[j], 24.3), v(inner[i], 24.3)], [-o[0], -o[1], 0])
      panel(stone, ring[i], ring[j], 0, L, 23.95, 24.3, 0.08)
      if (i !== 2) for (const z of [16.6, 17.9]) panel(stone, ring[i], ring[j], 0, L, z, z + 0.3, 0.08)
    }
    quad(roof, inner.map((p) => v(p, 22.4)), UP); block(stone, 5, -85.8, 8.4, -83.4, 22.4, 23.6)
    const row = (a: XY, b: XY, xs: number[]) => { for (const x of xs) { win(glass, a, b, x - 0.6, x + 0.6, 18.9, 20.9, 0.22); if (detail) { panel(stone, a, b, x - 0.72, x + 0.72, 18.6, 18.88, 0.12); panel(dark, a, b, x - 0.6, x + 0.6, 19.85, 19.95, 0.08) } } }
    row(B, C, [2.6, 5.2, 7.8, 10.4, 17.6, 20.2, 22.8]); row(A, B, [2.3, 5.7])
    panel(dark, A, B, 4.6, 7, 10, 13.2) // the door on the car park
    panel(stone, A, B, 2.6, 5.4, 21.5, 23.5, 0.12) // the club's badge, plain
  }

  // --- the outfield ---------------------------------------------------------------------------
  const fence = (line: XY[], z1: number) => { for (let i = 0; i < line.length - 1; i++) { const a = line[i], b = line[i + 1], u = unit(a, b), n: XY = [-u[1] * 0.4, u[0] * 0.4]; prism([a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], 0, z1, dark, dark) } }
  fence([[-35.8, 44.3], [-30.8, 49], [-26.2, 64.8], [-18.7, 72], [-15.2, 71], [10.1, 64.2], [45.7, 54.7]], 14.3); fence([[45.7, 54.7], [62.6, 23.6]], 19)
  fence([[62.6, 23.6], [62.9, -1.4]], 17.4); fence([[41.4, -52.6], [60.5, -42.6], [63.4, -40.9]], 17.6)
  if (detail) { // the boards along the fence
    const boards = (a: XY, b: XY, k: number, z0: number, z1: number) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let i = 0; i < k; i++) panel([stone, roof, brick, stone, roof][i % 5], a, b, (L * i) / k + 0.3, (L * (i + 1)) / k - 0.3, z0, z1, 0.06) }
    boards([-15.2, 71], [10.1, 64.2], 4, 11.7, 13.9); boards([10.1, 64.2], [45.7, 54.7], 5, 11.7, 13.9); boards([45.7, 54.7], [62.6, 23.6], 6, 12, 18.4)
  }
  { // the scoreboard, on posts over the right-centre concourse
    const a: XY = [64.1, 23.9], b: XY = [70.9, 3.4], u = unit(a, b), s: V3 = [u[0], u[1], 0], f: V3 = [u[1], -u[0], 0], m = mix(a, b, 0.5), P = (x: number, z: number, o = 0): V3 => [m[0] + s[0] * x + f[0] * o, m[1] + s[1] * x + f[1] * o, z], H = 10.75
    box(dark, P(0, 27, 0), [s, f, UP], [H, 0.8, 6.2], true)
    for (const x of [-8.6, -2.9, 2.9, 8.6]) box(dark, P(x, 18.8), [s, f, UP], [0.35, 0.35, 2.2])
    const q0 = P(-H, 0, 0.8), q1 = P(H, 0, 0.8), A: XY = [q0[0], q0[1]], B: XY = [q1[0], q1[1]]
    const pan = (p: Part, x0: number, x1: number, z0: number, z1: number) => panel(p, A, B, x0, x1, z0, z1, 0.06)
    pan(roof, 5, 16.5, 24.6, 32.2); pan(stone, 0.6, 4.4, 24.6, 32.2); pan(stone, 17.1, 20.9, 24.6, 32.2); pan(stone, 0.6, 20.9, 21.5, 23.8)
    box(stone, P(0, 34, 0.2), [s, f, UP], [7.5, 0.15, 0.7], true) // the name along the top, as one bar
    for (const x of [-6, 0, 6]) box(dark, P(x, 33.3), [s, f, UP], [0.1, 0.1, 0.15])
  }

  return [
    { part: brick, material: finish('ballpark-brick', 0xa9735f) },
    { part: stone, material: finish('ballpark-stone', 0xe2dacb) },
    { part: dark, material: finish('ballpark-charcoal', 0x515a60) },
    { part: roof, material: finish('ballpark-roof', 0xa69e99) },
    { part: glass, material: PALETTE.window },
    { part: lamp, material: finish('lamp', 0xe8ecec) },
  ]
}

if (import.meta.main) for (const detail of [false, true])
  await writeLod('wsnc-truist-stadium', 'Truist Stadium', build(detail), { anchor: [36.09192, -80.25508], bearing: 0 }, detail, SHIFT)
