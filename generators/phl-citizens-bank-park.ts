/**
 * Citizens Bank Park (2004), Philadelphia: the Phillies' ballpark. Navy seats
 * in an open octagon under pale green roofs, dark red-brown steel frames and
 * lattice light towers, long brick fronts with vaulted green roofs along the
 * streets, the left-field video board with the red "Phillies" script, Ashburn
 * Alley behind centre field and the neon Liberty Bell on its tower. Original
 * procedural geometry, CC0-1.0.
 *   bun generators/phl-citizens-bank-park.ts   (writes the low and the detail model)
 *
 * Stadium rule (STYLE.md "Ground"): stands, roofs, walls, towers and boards
 * only; the field, the bullpens' grass and the plazas are the map's.
 *
 * Frame: BEARING 9 (the bisector of the foul lines), x towards first base, y
 * from home plate to centre field, z up, metres. Origin = area centroid of the
 * OSM outline relation/1348884 (-75.166491, 39.905950). z = 0 is the field,
 * 6.4 m below the street (lidar). The map's own terrain already has the dig,
 * so `elevation` is 0; lowering the model would count the depth twice.
 *
 * Evidence
 * - OSM: relation/1348884 (building=stadium), ways 92483436, 92483440,
 *   255596565, 255596566 and 255596569 inside its outline. No other building
 *   lies under the fronts, ramps and offices modelled here. No heights in OSM.
 * - USGS 3DEP lidar (flown 2015 or before; it shows the old board), raw points
 *   cut into sections, metres over the field: main roof 40.6 to 39.8, 11.1 m
 *   deep, right-field roof 35.7 to 35; light-tower frames 48.6 to 54.3, 16 m
 *   wide, masts to 59.5, the one in left field 14.3 m higher; roof signs 40.3 to
 *   43.7; vaults 28.8, 31.1, 29.8; brick towers 33.6 and 26.7; decks 24.7 west
 *   and south, 18.5 east; the offices' roof 11.8 behind a 17.2 wall; ramps 18.5
 *   to 21.7 and 22.4; Ashburn Alley's roof deck 11.9, bleachers to 14.4, the
 *   block at its end 21; the bell's top 38.2.
 * - NAIP (USDA, public domain): plan of the field wall and the roofs.
 * - Published: opened 2004, EwingCole with HOK Sport; video board of 2023, 152
 *   by 86 ft (club). It stands where the lidar has the old one.
 * - Photos (Wikimedia Commons, authors and licences in the pull request):
 *   "Pennsylvania National Guard Soldiers ... fly over Citizens Bank Park.jpg"
 *   (17 May 2025: roofs pale green, the wings, the board from the air);
 *   "Cbp2023.jpg" (23 April 2023) and "Citizens Bank Park - Wide View.jpg"
 *   (19 April 2024): board, script, name; "Philadelphia Phillies versus Arizona
 *   Diamondbacks at Citizens Bank Park 5-3-2025.jpeg" and "20250928PHICBP2026ASG
 *   .jpg" (28 September 2025): stands, batter's eye; "Citizens Bank Park
 *   (20878675372).jpg" (2 June 2015): the bowl; "Phillies vs Dodgers 2017
 *   23.jpg" and "Phillies vs. Red Sox 5-18-12.JPG": the bell by day and night;
 *   "South Philadelphia East ... panoramio" (7), (20) and (51), "Citizensbank
 *   parkside.jpg", "CitizensBankSkyline.JPG": the street fronts; "Northwest
 *   Gate- Citizens Bank Park.jpeg": the back of left field; "Center Field at
 *   Citizens Bank Park (2372061626).jpg": the alley.
 *
 * Lettering (detail): "Citizens Bank Park" with its flower on the roof's back
 * edge behind third and first base (panoramio 7 and 51, April 2014), under the board (April
 * 2023) and on the bell's tower (2017); "Phillies" in script over the board
 * (April 2023). Letters traced head-on as strokes. No seats spell anything:
 * plain navy in 2015, 2020, 2021, 2023, 2024 and 2025.
 *
 * Estimated: row counts (a step is several real rows) and aisles, inside of the
 * suites, bracing in frames and towers, lamp counts, window grids on the east and
 * north-east fronts, the back of the video board and its depth, everything under
 * the concourse decks, the stalls in the alley, the ramps' decks.
 * Left out: the field, dugouts, bullpens, nets, railings, flags, the clock and
 * the changing signs in the alley, gate pergolas, the ivy, the suite level's
 * lettering, adverts and sponsors' boards, trees, people. The script is brick
 * red here, the outfield wall steel rather than green (six materials).
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { add, box, earclip, mix, mul, post, quad, tri, unit } from './stadium-kit'
import { UP, bar, course, facade, lid, mass, ringWalls, strokes, v3, type Op, type XY } from './nyc-citi-field'

type Mat = 'brick' | 'mint' | 'steel' | 'navy' | 'win' | 'lamp' | 'neon'
type P = Record<Mat, Part>

// ---------------------------------------------------------------------------
// The stand's plan: six straight sides of an octagon, mitred where they meet.
// n points away from the field, D is the distance of the roof's front edge from
// the origin along it; d runs from that edge outward, s along the side.

type Side = { n: XY, D: number, u: XY }
const R2 = Math.SQRT1_2
const side = (nx: number, ny: number, D: number): Side => ({ n: [nx, ny], D, u: [-ny, nx] })
const W = side(-1, 0, 96.5), SW = side(-R2, -R2, 90.65), S = side(0, -1, 100.2), SE = side(R2, -R2, 88.07), E = side(1, 0, 93), NE = side(R2, R2, 93.76)
/** What cuts a side off: its neighbour (a mitre), or a line a x + b y = c. */
type Cut = Side | [number, number, number]
const cutS = (q: Side, d: number, c: Cut) => {
  const [a, b, k] = Array.isArray(c) ? c : [c.n[0], c.n[1], c.D + d]
  const f = q.D + d
  return (k - f * (a * q.n[0] + b * q.n[1])) / (a * q.u[0] + b * q.u[1])
}
const on = (q: Side, s: number, d: number, z: number): V3 => [q.u[0] * s + q.n[0] * (q.D + d), q.u[1] * s + q.n[1] * (q.D + d), z]
const N3 = (q: Side): V3 => [q.n[0], q.n[1], 0], U3 = (q: Side): V3 => [q.u[0], q.u[1], 0]
const face = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => {
  for (const [x, y, z] of [[a, b, c], [a, c, d]]) if (Math.hypot(...cross(sub(y, x), sub(z, x))) > 1e-4) tri(p, x, y, z, n)
}
type Q = { d: number, z: number, m: Part | null, seat?: boolean }
const AISLE = 0.62
/**
 * A side of the stand: a section (from the field side up, over the top and down
 * the back) drawn along it between two cuts; `m` is the face that starts at a point.
 */
function prism(q: Side, c0: Cut, c1: Cut, sec: Q[], o: { caps?: [boolean, boolean], cap: Part, aisle?: Part, pitch?: number }) {
  const a = (d: number) => cutS(q, d, c0), b = (d: number) => cutS(q, d, c1), n = N3(q)
  const cuts: number[] = []
  if (o.aisle) { const m = (a(-6) + b(-6)) / 2, w = o.pitch ?? 10.4; for (let i = -9; i <= 9; i++) cuts.push(m + (i + 0.5) * w) }
  sec.forEach((g, i) => {
    const h = sec[(i + 1) % sec.length]
    if (!g.m || (g.z === 0 && h.z === 0)) return
    const nn: V3 = add(mul(n, -(h.z - g.z)), [0, 0, h.d - g.d])
    const put = (m: Part, x0: number, x1: number) => {
      const f = (s: number, d: number) => Math.min(b(d), Math.max(a(d), s))
      face(m, on(q, f(x0, g.d), g.d, g.z), on(q, f(x1, g.d), g.d, g.z), on(q, f(x1, h.d), h.d, h.z), on(q, f(x0, h.d), h.d, h.z), nn)
    }
    if (!g.seat || !o.aisle) { put(g.m, -999, 999); return }
    let x = -999
    for (const c of cuts) { if (c + AISLE < Math.min(a(g.d), a(h.d)) || c - AISLE > Math.max(b(g.d), b(h.d))) continue; put(g.m, x, c - AISLE); put(o.aisle, c - AISLE, c + AISLE); x = c + AISLE }
    put(g.m, x, 999)
  })
  const poly = sec.map(g => [g.d, g.z] as XY)
  for (const [k, f, dir] of [[0, a, -1], [1, b, 1]] as [number, (d: number) => number, number][]) if (o.caps?.[k]) for (const [x, y, z] of earclip(poly)) {
    tri(o.cap, on(q, f(poly[x][0]), poly[x][0], poly[x][1]), on(q, f(poly[y][0]), poly[y][0], poly[y][1]), on(q, f(poly[z][0]), poly[z][0], poly[z][1]), mul(U3(q), dir))
  }
}
/** Rows from (d0, z0) back to (d1, z1): steps in the detail, one slope in the low model. */
const rows = (d0: number, z0: number, d1: number, z1: number, n: number, m: Part, detail: boolean): Q[] => {
  if (!detail) return [{ d: d0, z: z0, m, seat: true }]
  return Array.from({ length: n }, (_, i) => [{ d: mix(d0, d1, i / n), z: mix(z0, z1, i / n), m, seat: true }, { d: mix(d0, d1, i / n), z: mix(z0, z1, (i + 1) / n), m, seat: true }]).flat()
}

/** The ends of the stand (lidar): left field, first base, right field's two. */
const WEND: Cut = [-R2, R2, 113 * R2], SEND: Cut = [R2, R2, 45 * R2], EEND: Cut = [0, 1, -20], NEND: Cut = [0, 1, 79]
/** Left field's stand under the board, and its ends. */
const LF: Side = { n: [-R2, R2], D: 0, u: [-R2, -R2] }
const LFL: Cut = (() => { const a: XY = [-81, 44], b: XY = [-88, 50.5], x = b[1] - a[1], y = a[0] - b[0]; return [x, y, x * a[0] + y * a[1]] as Cut })()
const LFR: Cut = (() => { const a: XY = [-44, 82], b: XY = [-60, 86.5], x = b[1] - a[1], y = a[0] - b[0]; return [x, y, x * a[0] + y * a[1]] as Cut })()

function stands(p: P, detail: boolean) {
  const { mint, steel, navy, win, brick } = p, o = { cap: steel, aisle: detail ? mint : undefined }
  // the lower bowl: pairs of points on the field wall and on the concourse above its last row
  const bowl = (g: [XY, XY, number, number][], ends: [boolean, boolean], back: boolean) => {
    const at = (k: number, t: number, r: number, z?: number): V3 => {
      const [f0, b0, a0, c0] = g[k], [f1, b1, a1, c1] = g[k + 1], f = [mix(f0[0], f1[0], t), mix(f0[1], f1[1], t)], b = [mix(b0[0], b1[0], t), mix(b0[1], b1[1], t)]
      return [mix(f[0], b[0], r), mix(f[1], b[1], r), z ?? mix(mix(a0, a1, t), mix(c0, c1, t), r)]
    }
    const M = detail ? 7 : 1
    for (let k = 0; k < g.length - 1; k++) {
      const [f0, b0] = g[k], [f1, b1] = g[k + 1], L = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]), bays = detail ? Math.max(1, Math.round(L / 9.5)) : 1, h = AISLE / L
      const front: V3 = [-(f1[1] - f0[1]), f1[0] - f0[0], 0], up: V3 = [-(b1[1] - b0[1]), b1[0] - b0[0], 0]
      face(steel, at(k, 0, 0, 0), at(k, 1, 0, 0), at(k, 1, 0), at(k, 0, 0), front)
      const cuts = [0, ...Array.from({ length: bays }, (_, i) => (i + 0.5) / bays).flatMap(t => [t - h, t + h]), 1]
      for (let i = 0; i < M; i++) {
        const lo = (t: number) => at(k, t, i / M), hi = (t: number) => at(k, t, (i + 1) / M), ed = (t: number): V3 => { const q = lo(t); return [q[0], q[1], hi(t)[2]] }
        for (let j = 1; j < cuts.length; j++) {
          const [s, e] = [cuts[j - 1], cuts[j]]
          if (!detail) { if (j === 1) face(navy, lo(0), lo(1), hi(1), hi(0), UP); continue }
          const m = j % 2 ? navy : mint
          face(m, lo(s), lo(e), ed(e), ed(s), up); face(m, ed(s), ed(e), hi(e), hi(s), UP)
        }
      }
      if (back) face(steel, at(k, 0, 1, 0), at(k, 1, 1, 0), at(k, 1, 1), at(k, 0, 1), mul(up, -1))
    }
    for (const [k, t, on] of [[0, 0, ends[0]], [g.length - 2, 1, ends[1]]] as [number, number, boolean][]) if (on) {
      const n = sub(at(k, t, 0, 0), at(k, 1 - t, 0, 0))
      for (let i = 0; i < M; i++) { const z = at(k, t, (i + 1) / M)[2], zl = detail ? z : at(k, t, i / M)[2]; face(steel, at(k, t, i / M, 0), at(k, t, (i + 1) / M, 0), at(k, t, (i + 1) / M, z), at(k, t, i / M, zl), n) }
    }
  }
  bowl([[[-70, 32], [-80.7, 32.3], 1.2, 5.2], [[-53.5, 10], [-80.7, 10], 1, 5.2], [[-50.5, -8], [-80.7, -10], 1, 5.2], [[-45, -20], [-80.7, -25.15], 1, 5.2], [[-13.5, -54.5], [-21.45, -84.4], 1, 5.2], [[9.5, -54.5], [17.8, -84.4], 1, 5.2],
    [[45, -20], [77.2, -25], 1, 5.2], [[48.5, 0], [77.2, 0], 1, 5.2], [[68, 23.5], [77.2, 33.05], 1.2, 5.2]], [true, false], false)
  bowl([[[68, 23.5], [77.2, 33.05], 3.3, 5.2], [[23, 77], [31.25, 79], 3.3, 5.2]], [true, true], false)
  bowl([[[-14.5, 79], [-15.5, 86.5], 2.6, 6], [[-21, 70.5], [-25, 83.5], 2.6, 6], [[-33.5, 68], [-43.2, 81.8], 2.6, 6]], [true, false], true)
  bowl([[[-33.5, 68], [-43.2, 81.8], 2.6, 6], [[-56.5, 47], [-62.5, 62.5], 2.6, 6], [[-70, 32], [-81, 44], 2.6, 6]], [false, true], true)
  // the fence before the bullpens and the batter's eye
  { const a: V3 = [-14.5, 79, 0], b: V3 = [23, 77, 0], u = unit(sub(b, a)), c = mul(add(a, b), 0.5); box(steel, [c[0], c[1], 1.25], [u, [-u[1], u[0], 0], UP], [18.7, 0.2, 1.25], '-2') }

  // the club level, the terrace deck and the concourse behind them in one body, from left field round home plate to first base
  const club = (zb: number, db: number): Q[] => [{ d: -15.8, z: 0, m: null }, { d: -15.8, z: 5.2, m: mint }, { d: -14, z: 5.2, m: steel }, ...(detail ? [{ d: -14, z: 9.4, m: win }] : []), { d: -14, z: 12.9, m: steel }, { d: -17, z: 12.9, m: mint }, { d: -17, z: 14, m: mint },
    ...(detail ? [{ d: -16.7, z: 14, m: steel }, { d: -16.7, z: 13.5, m: steel }] : [{ d: -16.7, z: 14, m: steel }]), ...rows(-16.3, 13.5, db, zb, db > -10 ? 4 : 3, navy, detail)]
  const main: Q[] = [...club(15.3, -12), { d: -12, z: 15.3, m: win }, { d: -12, z: 20.4, m: steel }, { d: -14.9, z: 20.4, m: mint }, { d: -14.9, z: 21.8, m: mint },
    ...(detail ? [{ d: -14.6, z: 21.8, m: steel }, { d: -14.6, z: 21.3, m: steel }] : [{ d: -14.6, z: 21.8, m: steel }]), ...rows(-14.2, 21.3, -8.6, 24.7, 4, navy, detail),
    { d: -8.6, z: 24.7, m: mint }, { d: 10.6, z: 24.7, m: mint }, { d: 10.6, z: 23.9, m: mint }, { d: 7.6, z: 23.9, m: steel }, { d: 7.6, z: 0, m: null }]
  const deck: Q[] = [{ d: -5.7, z: 26.6, m: mint }, { d: -5.7, z: 27.9, m: mint }, ...(detail ? [{ d: -5.4, z: 27.9, m: steel }, { d: -5.4, z: 27.3, m: steel }] : [{ d: -5.4, z: 27.9, m: steel }]), ...rows(-5, 27.3, 2.7, 31.7, 6, navy, detail),
    { d: 2.7, z: 31.7, m: mint }, { d: 2.7, z: 32.9, m: mint }, { d: 3.1, z: 32.9, m: mint }, { d: 3.1, z: 30.6, m: steel }]
  const roof = (z: number): Q[] => [{ d: 0, z: z - 0.9, m: steel }, { d: 0, z, m: mint }, { d: 11.1, z: z - 0.8, m: steel }, { d: 11.1, z: z - 1.5, m: steel }]
  const ring: [Side, Cut, Cut, [boolean, boolean]][] = [[W, WEND, SW, [true, false]], [SW, W, S, [false, false]], [S, SW, SE, [false, false]], [SE, S, SEND, [false, true]]]
  for (const [q, a, b, caps] of ring) { prism(q, a, b, main, { ...o, caps }); prism(q, a, b, deck, { ...o, caps }); prism(q, a, b, roof(40.6), { cap: steel, caps }) }
  // the corner at first base carries the club level alone, a deck behind it
  const low: Q[] = [...club(15.3, -12), { d: -12, z: 15.3, m: mint }, { d: -12, z: 18.5, m: mint }, { d: 10.6, z: 18.5, m: steel }, { d: 10.6, z: 0, m: null }]
  prism(SE, SEND, E, low, { ...o, caps: [true, false] }); prism(E, SE, EEND, low, { ...o, caps: [false, true] })
  // right field: one deck behind the club level, a lower roof
  const right: Q[] = [...club(16.8, -9.2), { d: -9.2, z: 16.8, m: win }, { d: -9.2, z: 20.2, m: steel }, { d: -10, z: 20.2, m: mint }, { d: -10, z: 21.9, m: mint },
    ...(detail ? [{ d: -9.7, z: 21.9, m: steel }, { d: -9.7, z: 21.3, m: steel }] : [{ d: -9.7, z: 21.9, m: steel }]), ...rows(-9.3, 21.3, 2.7, 27.8, 8, navy, detail),
    { d: 2.7, z: 27.8, m: mint }, { d: 2.7, z: 29, m: mint }, { d: 3.1, z: 29, m: steel }, { d: 3.1, z: 18.5, m: mint }, { d: 10.6, z: 18.5, m: steel }, { d: 10.6, z: 0, m: null }]
  for (const [q, a, b, caps] of [[E, EEND, NE, [true, false]], [NE, E, NEND, [false, true]]] as typeof ring) { prism(q, a, b, right, { ...o, caps }); prism(q, a, b, roof(35.8), { cap: steel, caps }) }

  // left field: the upper seats over the concourse, the brick terraces behind them
  const lf: Q[] = [{ d: 125 * R2, z: 0, m: null }, { d: 125 * R2, z: 6, m: mint }, { d: 91, z: 6, m: steel }, { d: 91, z: 11, m: steel }, { d: 86.8, z: 11, m: mint }, { d: 86.8, z: 12.3, m: mint },
    ...(detail ? [{ d: 87.1, z: 12.3, m: steel }, { d: 87.1, z: 11.7, m: steel }] : [{ d: 87.1, z: 12.3, m: steel }]), ...rows(87.5, 11.7, 96.4, 15.3, 5, navy, detail), { d: 96.4, z: 15.3, m: mint }, { d: 100.6, z: 15.3, m: brick }, { d: 100.6, z: 0, m: null }]
  prism(LF, LFR, LFL, lf, { ...o, caps: [true, true] })
}

/** The steel that carries the upper deck and the roof: a column and a raker at each bent, trusses between them. */
function frame(p: P, detail: boolean) {
  const { steel } = p
  const run = (q: Side, a: Cut, b: Cut, roofZ: number, floor: number, main: boolean) => {
    const s0 = cutS(q, 9, a) + 1.2, s1 = cutS(q, 9, b) - 1.2, n = Math.max(1, Math.round((s1 - s0) / 13)), ax: [V3, V3, V3] = [U3(q), N3(q), UP]
    const all = Array.from({ length: n + 1 }, (_, i) => mix(s0, s1, i / n)), ss = detail ? all : all.filter((_, i) => i % 2 === 0)
    const zr = roofZ - 1.55
    for (const s of ss) {
      const c0 = Math.max(s, cutS(q, 0.6, a) + 0.4), c = Math.min(c0, cutS(q, 0.6, b) - 0.4)
      box(steel, on(q, s, 9.6, (floor + zr + 0.2) / 2), ax, [0.32, 0.45, (zr + 0.2 - floor) / 2], '-2+2')
      if (main) box(steel, on(q, s, 9.6, 12), ax, [0.32, 0.45, 12], '-2+2')
      if (!detail) { if (main) bar(steel, on(q, s, 9.6, 26.5), on(q, c, -1, 28.6), 0.4, 0.5); continue }
      // the beam under the roof, the strut and the raker under the deck
      bar(steel, on(q, s, 10.8, zr - 0.15), on(q, c, 0.5, zr + 0.5), 0.2, 0.3)
      if (main) {
        const e = Math.min(Math.max(s, cutS(q, -5, a) + 0.4), cutS(q, -5, b) - 0.4)
        bar(steel, on(q, s, 9.6, 29.8), on(q, c, 2.6, 30), 0.2, 0.28, '-0+0'); bar(steel, on(q, c, 3, 30.2), on(q, e, -5.3, 26.4), 0.2, 0.3)
        bar(steel, on(q, s, 9.6, 25), on(q, c, -1.2, 28.2), 0.2, 0.3, '-0'); bar(steel, on(q, e, -4.8, 24.7), on(q, e, -4.8, 26.7), 0.2, 0.3, '-0+0')
      }
      bar(steel, on(q, s, 9.6, zr - 3.4), on(q, c, 3.4, zr + 0.1), 0.14, 0.2, '-0')
    }
    if (!detail) return
    for (let i = 1; i < ss.length; i++) {
      const A = ss[i - 1], B = ss[i], M = 5
      bar(steel, on(q, A, 9.8, zr - 2.9), on(q, B, 9.8, zr - 2.9), 0.15, 0.18, '-0+0')
      for (let k = 0; k < M; k++) bar(steel, on(q, mix(A, B, k / M), 9.8, k % 2 ? zr + 0.3 : zr - 2.9), on(q, mix(A, B, (k + 1) / M), 9.8, k % 2 ? zr - 2.9 : zr + 0.3), 0.09, 0.09, '-0+0')
      if (!main) continue
      for (const z of [27, 30]) bar(steel, on(q, A, 9.8, z), on(q, B, 9.8, z), 0.17, 0.22, '-0+0')
      for (let k = 0; k < M; k++) bar(steel, on(q, mix(A, B, k / M), 9.8, k % 2 ? 29.9 : 27.1), on(q, mix(A, B, (k + 1) / M), 9.8, k % 2 ? 27.1 : 29.9), 0.11, 0.11, '-0+0')
    }
  }
  run(W, WEND, SW, 40.6, 24.7, true); run(SW, W, S, 40.6, 24.7, true); run(S, SW, SE, 40.6, 24.7, true); run(SE, S, SEND, 40.6, 24.7, true)
  run(E, EEND, NE, 35.8, 18.5, false); run(NE, E, NEND, 35.8, 18.5, false)
}

/** The two open sides behind third and first base: decks, a glass hall between the light towers, stair towers, brick towers. */
function backs(p: P, detail: boolean) {
  const { mint, steel, win, brick } = p
  for (const [q, a, b, g0, g1, st, bt] of [[SW, W, S, -24.2, 7.6, [-27.6, 11], [-40.9, 26.6]], [SE, S, SEND, -11.7, 20.5, [-15.1], [-30.4]]] as [Side, Cut, Cut, number, number, number[], number[]][]) {
    const ax: [V3, V3, V3] = [U3(q), N3(q), UP], s0 = cutS(q, 10, a), s1 = cutS(q, 10, b), m = (s0 + s1) / 2, B = (part: Part, s: number, d: number, z: number, h: [number, number, number], skip = '') => box(part, on(q, s, d, z), ax, h, skip)
    if (detail) for (const z of [12.3, 18.4]) B(mint, m, 9, z, [(s1 - s0) / 2 - 0.4, 1.6, 0.45], '-1')
    const gm = (g0 + g1) / 2, gw = (g1 - g0) / 2
    B(win, gm, 10, 15.4, [gw, 2.4, 2.9], '-1'); B(mint, gm, 10, 18.9, [gw + 0.15, 2.6, 0.6], '-1'); B(mint, gm, 10, 12.2, [gw + 0.15, 2.6, 0.35], '-1')
    if (detail) { for (let i = 0; i <= 10; i++) B(steel, gm + mix(-gw, gw, i / 10), 12.4, 15.4, [0.09, 0.14, 2.9], '-1-2+2'); B(steel, gm, 12.4, 14.4, [gw, 0.14, 0.09], '-1-0+0') }
    // stair towers: concrete landings in a steel frame, a flat roof
    for (const t of st) {
      const s = t
      if (!detail) { B(steel, s, 17.2, 14.2, [3, 6.7, 14.2], '-2'); continue }
      B(steel, s, 17.2, 13.9, [1.8, 5.2, 13.9], '-2'); B(steel, s, 17.2, 28.1, [3.2, 6.9, 0.35])
      for (const x of [-2.7, 2.7]) for (const y of [-6.4, 6.4]) B(steel, s + x, 17.2 + y, 14, [0.25, 0.25, 14], '-2+2')
      for (const z of [11.8, 16, 20.2, 24.4]) { B(mint, s, 17.2, z, [2.85, 6.55, 0.55]) }
    }
    for (const t of bt) { const s = t, c = (x: number, y: number) => on(q, s + x, 15.9 + y, 0).slice(0, 2) as XY; mass(brick, mint, [c(-4.8, -5), c(4.8, -5), c(4.8, 5), c(-4.8, 5)], 0, 33.2, { par: 0.8 }) }
  }
}

/** The lattice light towers: two legs, a trussed head, the bank of lamps before it. */
type Tower = { c: XY, f: XY, z0: number, dz: number, lead: number }
const TOWERS: Tower[] = [
  { c: [-88.9, -50.2], f: [R2, R2], z0: 39.6, dz: 0, lead: 3 }, { c: [-62.6, -79], f: [R2, R2], z0: 39.6, dz: 0, lead: 3 },
  { c: [58.2, -78.8], f: [-R2, R2], z0: 39.6, dz: 0, lead: 3 }, { c: [84.85, -51.95], f: [-R2, R2], z0: 39.6, dz: 0, lead: 3 },
  { c: [70.6, 71.2], f: [-R2, -R2], z0: 34.8, dz: 0, lead: 3 }, { c: [-70.87, 82.5], f: [0.676, -0.737], z0: 20.8, dz: 14.3, lead: 2.6 },
]
function lights(p: P, detail: boolean) {
  const { steel, neon } = p, lamp = detail ? p.lamp : neon // the low model's lenses share the bell sign's white neon
  for (const t of TOWERS) {
    const F: V3 = [t.f[0], t.f[1], 0], U: V3 = [-t.f[1], t.f[0], 0], X = (u: number, k: number, z: number): V3 => add([t.c[0], t.c[1], 0], add(mul(U, u), add(mul(F, k), [0, 0, z]))), ax: [V3, V3, V3] = [U, F, UP], h0 = 48.6 + t.dz, h1 = 54.2 + t.dz
    if (!detail) {
      for (const s of [-1, 1]) box(steel, X(s * 6.8, 0, (t.z0 + h1) / 2), ax, [1, 0.8, (h1 - t.z0) / 2], '-2')
      box(steel, X(0, 0, (h0 + h1) / 2), ax, [5.8, 0.5, (h1 - h0) / 2], '-0+0'); box(steel, X(0, 1.4, 54 + t.dz), ax, [5.2, 0.5, 3]); box(lamp, X(0, 1.96, 54 + t.dz), ax, [4.9, 0.08, 2.7], '-1')
      continue
    }
    const N = Math.max(3, Math.round((h1 - 2.4 - t.z0) / 3))
    for (const s of [-1, 1]) {
      for (const u of [5.6, 8]) for (const k of [-0.9, 0.9]) bar(steel, X(s * u, k, t.z0 - 0.2), X(s * u, k, u > 6 ? h1 - 2.2 : h1), 0.18, 0.18, '-0')
      for (let i = 0; i <= N; i++) { const z = mix(t.z0 + 0.6, h1 - 2.4, i / N); for (const k of [-0.9, 0.9]) bar(steel, X(s * 5.6, k, z), X(s * 8, k, z), 0.12, 0.14, '-0+0'); for (const u of [5.6, 8]) if (i % 2 === 0) bar(steel, X(s * u, -0.9, z), X(s * u, 0.9, z), 0.1, 0.1, '-0+0') }
      for (const k of [-0.9, 0.9]) bar(steel, X(s * 8, k, h1 - 2.3), X(s * 6.4, k, h1), 0.16, 0.16)
    }
    for (const k of [-0.9, 0.9]) {
      for (const z of [h0, h0 + 2.8, h1]) bar(steel, X(z > h0 + 3 ? -6.4 : -8, k, z), X(z > h0 + 3 ? 6.4 : 8, k, z), 0.15, 0.17)
      for (let i = 0; i < 8; i++) bar(steel, X(mix(-5.6, 5.6, i / 8), k, i % 2 ? h0 + 2.7 : h0), X(mix(-5.6, 5.6, (i + 1) / 8), k, i % 2 ? h0 : h0 + 2.7), 0.09, 0.09, '-0+0')
    }
    // the lamps: five rows on rails, the bank leaning over the field
    const y = (z: number) => mix(0.9, t.lead, (z - h0 - 2.6) / 5.4)
    for (const u of [-5.2, -1.75, 1.75, 5.2]) bar(steel, X(u, y(h0 + 2.6), h0 + 2.6), X(u, y(h0 + 8.4), h0 + 8.4), 0.12, 0.14)
    for (let r = 0; r < 4; r++) {
      const z = h0 + 3.4 + r * 1.45
      box(steel, X(0, y(z), z), ax, [5.3, 0.16, 0.12])
      for (let i = 0; i < 7; i++) box(lamp, X(mix(-4.6, 4.6, i / 6), y(z) + 0.42, z + 0.1), ax, [0.5, 0.27, 0.45])
    }
    bar(steel, X(0, 0.9, h1), X(0, 0.9, 59.5 + t.dz), 0.07, 0.07, '-0')
  }
}

// ---------------------------------------------------------------------------
// Lettering, in cap heights from the baseline, as centre-lines.

const arcOf = (cx: number, cy: number, rx: number, ry: number, a: number, b: number, n = 8): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] })
/** "Citizens Bank Park" (the roof signs seen head-on): each letter's strokes and its advance. */
const LETTERS: Record<string, [number, XY[][]]> = {
  C: [0.78, [arcOf(0.48, 0.5, 0.4, 0.42, 52, 308)]],
  i: [0.27, [[[0.1, 0], [0.1, 0.7]], [[0.1, 0.86], [0.1, 1.02]]]],
  t: [0.44, [[[0.17, 0.92], [0.17, 0.2], [0.24, 0.08], [0.4, 0.08]], [[0.02, 0.64], [0.4, 0.64]]]],
  z: [0.52, [[[0.05, 0.64], [0.42, 0.64], [0.06, 0.08], [0.46, 0.08]]]],
  e: [0.6, [[[0.12, 0.36], [0.5, 0.36], ...arcOf(0.31, 0.36, 0.21, 0.28, 20, 310, 7)]]],
  n: [0.61, [[[0.1, 0], [0.1, 0.7]], [[0.1, 0.5], [0.2, 0.63], [0.36, 0.63], [0.47, 0.5], [0.47, 0]]]],
  s: [0.47, [[[0.39, 0.62], [0.2, 0.64], [0.09, 0.53], [0.15, 0.4], [0.32, 0.32], [0.38, 0.2], [0.27, 0.08], [0.06, 0.09]]]],
  B: [0.7, [[[0.1, 0.08], [0.1, 0.92], [0.4, 0.92], [0.52, 0.8], [0.5, 0.62], [0.36, 0.52], [0.52, 0.42], [0.57, 0.24], [0.44, 0.08], [0.1, 0.08]], [[0.1, 0.52], [0.36, 0.52]]]],
  a: [0.58, [[[0.1, 0.62], [0.34, 0.64], [0.45, 0.52], [0.45, 0]], [[0.45, 0.4], [0.2, 0.36], [0.09, 0.22], [0.16, 0.08], [0.32, 0.08], [0.45, 0.2]]]],
  k: [0.56, [[[0.1, 0], [0.1, 1.05]], [[0.46, 0.7], [0.14, 0.36], [0.49, 0]]]],
  P: [0.65, [[[0.1, 0], [0.1, 0.92], [0.38, 0.92], [0.53, 0.78], [0.53, 0.58], [0.38, 0.44], [0.1, 0.44]]]],
  r: [0.42, [[[0.1, 0], [0.1, 0.7]], [[0.1, 0.46], [0.22, 0.62], [0.39, 0.62]]]],
  ' ': [0.24, []],
}
const textWidth = (t: string) => [...t].reduce((s, c) => s + LETTERS[c][0], 0)
/** `at` maps along the wall, up and out. The low model has one plate a word. */
function letters(m: Part, t: string, at: (u: number, v: number, w: number) => V3, H: number, depth: number, detail: boolean) {
  let u = -textWidth(t) / 2
  if (!detail) { for (const w of t.split(' ')) { const l = textWidth(w); plate(m, at, (u + 0.04) * H, (u + l - 0.05) * H, 0.02 * H, 0.86 * H, depth); u += l + LETTERS[' '][0] } return }
  for (const c of t) { const [adv, g] = LETTERS[c]; strokes(m, g.map(q => q.map(([x, y]): XY => [(x + u) * H, y * H])), { width: 0.17 * H, depth, back: true, place: at }); u += adv }
}
function plate(m: Part, at: (u: number, v: number, w: number) => V3, a: number, b: number, v0: number, v1: number, depth: number) {
  const q = (w: number) => [at(a, v0, w), at(b, v0, w), at(b, v1, w), at(a, v1, w)], F = q(depth), B = q(0), c = mul(add(F[0], F[2]), 0.5), o = sub(c, mul(add(B[0], B[2]), 0.5))
  quad(m, F[0], F[1], F[2], F[3], o); quad(m, B[0], B[1], B[2], B[3], mul(o, -1)); F.forEach((x, i) => { const j = (i + 1) % 4; quad(m, B[i], B[j], F[j], x, sub(mul(add(x, F[j]), 0.5), c)) })
}
/** The eight-petalled flower beside the name. */
const flower = (r: number): XY[][] => Array.from({ length: 4 }, (_, i) => { const a = (i * Math.PI) / 2, R = ([x, y]: XY): XY => [r * (x * Math.cos(a) - y * Math.sin(a)), r * (x * Math.sin(a) + y * Math.cos(a))]; return [R([0.9, 0.2]), R([0.5, 0.2]), R([0.2, 0.5]), R([0.2, 0.9])] as XY[] }).concat(Array.from({ length: 4 }, (_, i) => { const a = (i * Math.PI) / 2 + Math.PI / 4; return [[r * 0.45 * Math.cos(a), r * 0.45 * Math.sin(a)], [r * 1.12 * Math.cos(a), r * 1.12 * Math.sin(a)]] as XY[] }))
/** "Phillies" in script with its underline (seen head-on), in units of the capital's height. */
const PHILLIES: XY[][] = [
  [[0.17, 0.66], [0.1, 0.72], [0.09, 0.86], [0.2, 0.98], [0.42, 1.02], [0.62, 0.98], [0.72, 0.84], [0.7, 0.66], [0.58, 0.55], [0.42, 0.55]], [[0.4, 0.97], [0.42, 0.55], [0.38, 0.08]],
  [[0.85, 0.78], [0.86, 0.06]], [[0.87, 0.3], [0.98, 0.45], [1.1, 0.4], [1.12, 0.12], [1.24, 0.06], [1.32, 0.2], [1.33, 0.44]], [[1.32, 0.16], [1.41, 0.06], [1.5, 0.15], [1.58, 0.74]], [[1.51, 0.16], [1.62, 0.06], [1.73, 0.15], [1.82, 0.74]], [[1.74, 0.16], [1.85, 0.06], [1.97, 0.16], [2.04, 0.46]],
  [[2.03, 0.16], [2.14, 0.06], [2.3, 0.2], [2.46, 0.3], [2.44, 0.45], [2.32, 0.45], [2.26, 0.28], [2.33, 0.08], [2.5, 0.06], [2.64, 0.2], [2.76, 0.46], [2.9, 0.22], [2.84, 0.04], [2.66, 0.04]],
  [[0.45, -0.12], [2.82, -0.14]],
]
const STARS: XY[] = [[1.34, 0.66], [2.04, 0.68]]

/** Left field: the brick terraces, the video board of 2023, the name under it and the script over it. */
function board(p: P, detail: boolean) {
  const { brick, mint, steel, win, navy } = p
  mass(brick, mint, [[-88, 50.5], [-103, 52], [-104, 68], [-95, 77], [-82, 87], [-74, 96], [-60, 96], [-59.2, 86.5], [-64.2, 77], [-79.6, 62.8]], 0, 15.3)
  const L = (d: number, t: number): XY => [-R2 * d + R2 * t, R2 * d + R2 * t]
  mass(brick, mint, [L(107, -24), L(107, 17), L(119.5, 17), L(119.5, -21.5)], 15.3, 20.8, { par: 0.9, under: true })
  mass(brick, mint, [L(118.8, -13), L(118.8, 3.4), L(123.4, 3.4), L(123.4, -13)], 0, 24.7)
  // the board's plane: u from its left end, k towards home plate
  const U: V3 = unit([0.737, 0.676, 0]), N: V3 = [U[1], -U[0], 0], X = (u: number, k: number, z: number): V3 => add([-95.63, 58.18, 0], add(mul(U, u), add(mul(N, k), [0, 0, z]))), ax: [V3, V3, V3] = [U, N, UP]
  box(steel, X(23, 4.4, 35.2), ax, [23.2, 1.1, 13.3])
  if (!detail) box(win, X(23, 5.55, 35.2), ax, [22.6, 0.06, 12.7], '-1')
  else {
    // the picture between two side panels, a strip over and under it (seen April 2023 and April 2024)
    for (const [a, b, z0, z1] of [[0.4, 45.6, 45.6, 48], [0.4, 45.6, 22.4, 25.6], [0.4, 9, 26.1, 45.1], [9.6, 37.6, 26.1, 45.1], [38.2, 45.6, 26.1, 45.1]]) box(win, X((a + b) / 2, 5.55, (z0 + z1) / 2), ax, [(b - a) / 2, 0.06, (z1 - z0) / 2], '-1')
    for (const u of [5, 17, 29, 41]) { for (const k of [2.6, -1.2]) bar(steel, X(u, k, 20.6), X(u, k, k > 0 ? 48 : 40), 0.3, 0.3); for (const z of [26, 33, 40]) bar(steel, X(u, -1.2, z), X(u, 3.3, z + (z < 40 ? 3 : 0)), 0.14, 0.14, '-0+0') }
    for (const z of [26, 33, 39.8]) bar(steel, X(3, -1.2, z), X(42, -1.2, z), 0.16, 0.2)
  }
  for (const u of detail ? [2.5, 11, 19.5, 28, 36.5, 43.5] : [6, 23, 40]) box(steel, X(u, 4, 18.6), ax, [detail ? 0.45 : 0.8, 0.5, 3.4], '-2+2')
  // the bar under it: windows, an awning, the name over them
  const o: Side = LF
  { const s = -2.5, M = N3(o), T = U3(o), at = (u: number, v: number, w: number): V3 => add(on(o, s, 106.9, 0), add(mul(T, -u), add(mul(M, -w), [0, 0, v]))), nm = (u: number, v: number, w: number) => X(22 + u, 4.9 + w, v)
    letters(mint, 'Citizens Bank Park', (u, v, w) => nm(u + 1.3, 19.4 + v, w), 2, 0.35, detail)
    box(win, at(0, 16.9, 0.02), [T, M, UP], [14, 0.12, 1], '+1')
    if (detail) { strokes(mint, flower(1.25), { width: 0.42, depth: 0.35, back: true, place: (u, v, w) => nm(u - 9.7, 20.3 + v, w) }); bar(steel, nm(-11, 19.9, -0.3), nm(11, 19.9, -0.3), 0.1, 0.12); box(navy, at(0, 18.5, 0.9), [T, M, UP], [14.4, 1, 0.14]) } }
  // the script and its steel
  const H = 8.4, sx = (u: number, v: number, w: number): V3 => X(0.4 + u * H, 4 + w, 50.2 + v * H)
  if (detail) {
    strokes(brick, PHILLIES, { width: 0.125, depth: 0.7, back: true, place: sx })
    for (const [x, y] of STARS) { const g = Array.from({ length: 10 }, (_, i): XY => { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.42 : 1.05; return [x * H + r * Math.cos(a), y * H + r * Math.sin(a)] }), pt = (q: XY, w: number) => sx(q[0] / H, q[1] / H, w)
      for (let i = 0; i < 10; i++) { const a = g[i], b = g[(i + 1) % 10], c: XY = [x * H, y * H]; tri(navy, pt(c, 1.3), pt(a, 1.3), pt(b, 1.3), N); tri(navy, pt(c, 0.8), pt(a, 0.8), pt(b, 0.8), mul(N, -1)); quad(navy, pt(a, 0.8), pt(b, 0.8), pt(b, 1.3), pt(a, 1.3), sub(pt([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 0), pt(c, 0))) }
      bar(steel, pt([x * H, y * H - 0.4], 0.3), pt([x * H, 0.6], 0.3), 0.07, 0.07, '-0+0') }
    for (const z of [50.6, 53.2]) bar(steel, X(-0.1, 3.6, z), X(24.7, 3.6, z), 0.15, 0.18); for (let i = 0; i <= 8; i++) { const u = 0.1 + i * 3.05; bar(steel, X(u, 3.6, 48.4), X(u, 3.6, 53.2), 0.13, 0.15, '-0'); if (i < 8) bar(steel, X(u, 3.6, i % 2 ? 53.1 : 48.6), X(u + 3.05, 3.6, i % 2 ? 48.6 : 53.1), 0.09, 0.09, '-0+0') }
  } else {
    plate(brick, (u, v, w) => sx(u, v, w), 0.1, 0.72, 0.03, 1.05, 0.7); plate(brick, (u, v, w) => sx(u, v, w), 0.8, 2.86, 0.03, 0.62, 0.7); plate(brick, (u, v, w) => sx(u, v, w), 0.42, 2.84, -0.19, -0.08, 0.7)
    box(steel, X(12.2, 3.6, 49.9), ax, [10.4, 0.2, 1.5], '-2')
  }
}

/** The name on the roof's back edge behind third base and first base. */
function roofSigns(p: P, detail: boolean) {
  for (const [q, s0] of [[SW, 0], [SE, 0]] as [Side, number][]) {
    const m = (cutS(q, 10, q === SW ? W : S) + cutS(q, 10, q === SW ? S : SEND)) / 2 + s0 + (q === SW ? -7.5 : 7.5)
    // read from outside: along the wall is against u
    const at = (u: number, v: number, w: number): V3 => on(q, m + u, 9.9 + w, v)
    letters(p.mint, 'Citizens Bank Park', (u, v, w) => at(u + 1.8, 40.7 + v, w), 3, 0.5, detail)
    if (detail) { strokes(p.mint, flower(1.7), { width: 0.55, depth: 0.5, back: true, place: (u, v, w) => at(u - 14.6, 42.1 + v, w) }); for (const z of [41, 42.6]) bar(p.steel, at(-16, z, -0.35), at(17, z, -0.35), 0.1, 0.1); for (let i = 0; i <= 11; i++) bar(p.steel, at(-16 + i * 3, 39.7, -0.35), at(-16 + i * 3, 42.7, -0.35), 0.1, 0.1, '-0') } else plate(p.mint, at, -16.2, -13, 40.6, 43.7, 0.5)
  }
}

/** The Liberty Bell of neon on its tower over Ashburn Alley. */
function bell(p: P, detail: boolean) {
  const { steel, neon, mint } = p, c: XY = [30.8, 111.4], X = (u: number, k: number, z: number): V3 => [c[0] + u, c[1] - k, z], top = 36.4
  if (!detail) for (const u of [-3.6, 3.6]) box(steel, X(u, -1.5, top / 2), [[1, 0, 0], [0, 1, 0], UP], [0.35, 2.1, top / 2], '-2')
  else {
    const zs = Array.from({ length: 9 }, (_, i) => mix(11, top, i / 8))
    for (const u of [-3.6, 3.6]) for (const k of [0, -3.8]) bar(steel, X(u, k, k ? 0 : 11), X(u, k, k ? 33.5 : top), 0.2, 0.22, '-0')
    for (let i = 1; i < 9; i++) {
      for (const k of i > 7 ? [0] : [0, -3.8]) bar(steel, X(-3.6, k, zs[i]), X(3.6, k, zs[i]), 0.12, 0.14, '-0+0')
      if (i < 8) for (const u of [-3.6, 3.6]) { bar(steel, X(u, 0, zs[i]), X(u, -3.8, zs[i]), 0.1, 0.12, '-0+0'); bar(steel, X(u, i % 2 ? 0 : -3.8, zs[i - 1]), X(u, i % 2 ? -3.8 : 0, zs[i]), 0.08, 0.08, '-0+0') }
      if (i < 8) bar(steel, X(i % 2 ? -3.6 : 3.6, -3.8, zs[i - 1]), X(i % 2 ? 3.6 : -3.6, -3.8, zs[i]), 0.08, 0.08, '-0+0')
    }
  }
  // traced from the photo of 2017: the yoke, the bell with its crack, the clapper
  const yoke: XY[] = [[-5, 11.6], [-5, 13], [-4.6, 13], [-4.6, 15.5], [-1.6, 15.4], [-0.8, 16], [0.9, 16], [1.8, 15.3], [4.6, 15.2], [4.6, 12.8], [5, 12.8], [5, 11.4], [3.4, 11.4], [2.7, 13], [-2.6, 13.1], [-3.3, 11.6], [-5, 11.6]]
  const skirt: XY[] = [[-4.9, 3.6], [-4.2, 5], [-3.1, 6.2], [-2.8, 7.8], [-2.7, 10.2], [-2.2, 11.2], [-1, 11.8], [1, 11.8], [2.2, 11.1], [2.7, 10], [2.8, 7.6], [3.2, 6], [4.4, 4.8], [5, 3.4], [-4.9, 3.6]]
  const crack: XY[] = [[-1.4, 8.3], [-1.5, 6.6], [-0.8, 5.4], [-0.5, 3.9]], clap = arcOf(0, 2.6, 0.55, 0.6, 0, 360, 8), pl = (u: number, v: number, w: number): V3 => X(u, 0.45 + w, 22.2 + v)
  const g = detail ? 0.5 : 0.6
  strokes(neon, detail ? [yoke, skirt, crack, clap, [[0, 2], [0, 1.4]]] : [yoke, skirt, crack.slice(1), [[0, 3.2], [0, 1.4]]], { width: g, depth: 0.5, back: true, place: pl })
  if (detail) {
    for (const [z, a, b] of [[5.2, -3.6, 3.8], [6.8, -2.8, 2.9], [8.4, -2.6, 2.7], [10, -2.6, 2.6], [14, -4.4, 4.4]]) bar(steel, pl(a, z, -0.15), pl(b, z, -0.15), 0.07, 0.07)
    letters(mint, 'Citizens Bank', (u, v, w) => X(u, 0.5 + w, 17 + v), 1.75, 0.35, true); letters(mint, 'Park', (u, v, w) => X(u, 0.5 + w, 14.7 + v), 1.75, 0.35, true); strokes(mint, flower(1.2), { width: 0.4, depth: 0.35, back: true, place: (u, v, w) => X(u, 0.5 + w, 20.6 + v) })
  } else { letters(mint, 'Citizens Bank', (u, v, w) => X(u, 0.5 + w, 17 + v), 1.75, 0.35, false); letters(mint, 'Park', (u, v, w) => X(u, 0.5 + w, 14.7 + v), 1.75, 0.35, false) }
}

/** A pavilion on the upper concourse: brick or glass walls under a shallow vault across k, its ends closed. */
function pavilion(p: P, g: [XY, XY, XY, XY], z0: number, z1: number, zc: number, z2: number, wall: Part, detail: boolean) {
  // g: front left, front right, back right, back left; the vault runs from the back (z2) over the crown to the front (z1)
  const n = detail ? 7 : 4, P2 = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)], ht = (t: number) => { const c = 0.45; return t < c ? zc - (zc - z1) * ((c - t) / c) ** 2 : zc - (zc - z2) * ((t - c) / (1 - c)) ** 2 }
  ringWalls(wall, g, z0, Math.min(z1, z2) - 0.5)
  const cen: V3 = [(g[0][0] + g[2][0]) / 2, (g[0][1] + g[2][1]) / 2, 0], along = unit(sub(v3(g[1], 0), v3(g[0], 0))), out = unit(sub(v3(g[0], 0), v3(g[3], 0))), ov = 0.7
  const pt = (s: number, t: number, z: number): V3 => { const a = P2(g[0], g[3], t), b = P2(g[1], g[2], t); return add(v3(s ? b : a, z), add(mul(along, s ? ov : -ov), mul(out, t === 0 ? ov : t === 1 ? -ov : 0))) }
  const zu = Math.min(z1, z2) - 0.5
  for (let i = 0; i < n; i++) {
    const t = i / n, e = (i + 1) / n
    face(p.mint, pt(0, t, ht(t)), pt(1, t, ht(t)), pt(1, e, ht(e)), pt(0, e, ht(e)), UP)
    for (const s of [0, 1]) face(wall === p.win ? p.mint : wall, pt(s, t, zu), pt(s, e, zu), pt(s, e, ht(e)), pt(s, t, ht(t)), mul(along, s ? 1 : -1))
  }
  for (const [t, s] of [[0, 1], [1, -1]]) face(p.mint, pt(0, t, zu), pt(1, t, zu), pt(1, t, ht(t)), pt(0, t, ht(t)), mul(out, s))
  const lo = [pt(0, 0, zu), pt(1, 0, zu), pt(1, 1, zu), pt(0, 1, zu)]; quad(p.mint, lo[0], lo[1], lo[2], lo[3], [0, 0, -1])
  if (detail) { // the smoke vent along the crown
    const w = Math.hypot(...sub(v3(g[1], 0), v3(g[0], 0))); box(p.steel, [cen[0] - out[0] * -0.6, cen[1] - out[1] * -0.6, zc + 0.02], [along, out, UP], [w / 2 - 3.4, 1.2, 0.14], '-2')
  }
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** The buildings round the stand, joined to its concourses. */
function wings(p: P, detail: boolean) {
  const { brick, mint, steel, win } = p
  /** A brick front of tall bays: a loggia between piers with glass behind it, paired windows over it (seen on the south side). */
  const front = (a: XY, b: XY, out: XY, top: number, bays: number, lo: [number, number], hi: [number, number], plain = false) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = L / bays, ops: Op[] = [], U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [out[0], out[1], 0], F = (u: number, k: number, z: number): V3 => [a[0] + U[0] * u + O[0] * k, a[1] + U[1] * u + O[1] * k, z]
    if (!detail) { quad(brick, F(0, 0, 0), F(L, 0, 0), F(L, 0, top), F(0, 0, top), O); for (const [z0, z1] of [lo, hi]) for (let i = 0; i < bays; i++) quad(win, F((i + 0.2) * w, 0.1, z0), F((i + 0.8) * w, 0.1, z0), F((i + 0.8) * w, 0.1, z1), F((i + 0.2) * w, 0.1, z1), O); return }
    for (let i = 0; i < bays; i++) {
      const m = (i + 0.5) * w, h = Math.min(3.1, w / 2 - 0.9)
      ops.push({ u0: m - h, u1: m + h, z0: lo[0], z1: lo[1], depth: plain ? 0.4 : 1.7, back: win, bar: steel, v: plain ? 1 : 2, h: plain ? [] : [mix(lo[0], lo[1], 0.62)], r: 0.08 })
      if (plain) { ops.push({ u0: m - h, u1: m + h, z0: hi[0], z1: hi[1], depth: 0.4, back: win, bar: mint, v: 1, r: 0.08 }); continue }
      for (const s of [-1, 1]) ops.push({ u0: m + s * 1.6 - 1.1, u1: m + s * 1.6 + 1.1, z0: hi[0], z1: hi[1], depth: 0.35, back: win, bar: mint, v: 1, h: [mix(hi[0], hi[1], 0.62)], r: 0.06 })
    }
    facade(brick, a, b, out, 0, top, ops)
    course(mint, a, b, out, top - 1, top + 0.08, 0.24, -0.08, '')
    for (let i = 0; i <= bays; i++) { const u = Math.min(L - 0.75, Math.max(0.75, i * w)); box(mint, F(u, 0.1, 5.35), [U, O, UP], [1.05, 0.2, 5.35], i && i < bays ? '-1-2' : '-2') }
  }
  // --- south: the long front on Pattison Avenue
  const S0: XY[] = [[-57, -132], [50, -132], [50, -110], [28, -110.4], [-32, -110.4], [-57, -104]]
  mass(brick, mint, S0, 0, 24.7, { par: 1.3, skip: [0] })
  front([-57, -132], [-12.6, -132], [0, -1], 26, 5, [6.6, 15.6], [17.9, 23.2]); front([5.6, -132], [50, -132], [0, -1], 26, 5, [6.6, 15.6], [17.9, 23.2]); front([-12.6, -132], [5.6, -132], [0, -1], 26, 2, [6.6, 15.6], [17.9, 23.2])
  for (const [a, b] of [[-51, -33], [-30, -12], [5.6, 23], [27, 45]]) pavilion(p, [[a, -129.4], [b, -129.4], [b, -112], [a, -112]], 24.7, 29.8, 31.1, 29, brick, detail)
  // the tall glass lounge in the middle under a jutting flat roof
  mass(win, mint, rect(-10, -128.6, 4, -114), 24.7, 32.8); box(mint, [-3, -121.4, 33.2], [[1, 0, 0], [0, 1, 0], UP], [8.4, 9.2, 0.4])
  if (detail) for (const y of [-128.75, -113.85]) { for (let i = 0; i <= 7; i++) box(steel, [-10 + i * 2, y, 28.7], [[1, 0, 0], [0, 1, 0], UP], [0.08, 0.1, 4.05], '-2+2'); for (const z of [27.4, 30]) box(steel, [-3, y, z], [[1, 0, 0], [0, 1, 0], UP], [7, 0.1, 0.08], '-0+0') }
  for (const [a, b, c, d] of [[-75, -57, -66, -53], [50, 70, 48, 61]]) {
    // the ends: a glass front under a canopy, a brick block with a vault behind it
    mass(win, mint, rect(a, -130, b, -103), 0, 16.6); box(mint, [a < 0 ? -64.45 : 59.45, -116.6, 17], [[1, 0, 0], [0, 1, 0], UP], [11.85, 14.6, 0.42])
    if (detail) { const n = 7; for (let i = 0; i <= n; i++) box(steel, [mix(a, b, i / n), -130.05, 8.25], [[1, 0, 0], [0, 1, 0], UP], [0.09, 0.12, 8.25], '-2'); for (const z of [9.4, 12.4]) box(steel, [(a + b) / 2, -130.05, z], [[1, 0, 0], [0, 1, 0], UP], [(b - a) / 2 - 0.05, 0.12, 0.09], '-0+0'); for (const x of [a < 0 ? a : b]) for (let i = 0; i <= 5; i++) box(steel, [x, -130 + i * 5.3, 8.25], [[1, 0, 0], [0, 1, 0], UP], [0.12, 0.09, 8.25], '-2') }
    pavilion(p, [[a < 0 ? c : d, -121.5], [a < 0 ? c : d, -105], [a < 0 ? d : c, -105], [a < 0 ? d : c, -121.5]], 16.6, 29, 31, 29, brick, detail)
  }
  // --- west: the front on Citizens Bank Way, the ramp to the left-field gate
  const W0: XY[] = [[-130, 17], [-130, -50], [-108.5, -50], [-106.8, -36], [-106.8, 8], [-114.6, 8], [-114.6, 17]]
  mass(brick, mint, W0, 0, 24.7, { par: 1.3, skip: [0] }); front([-130, 17], [-130, -50], [-1, 0], 26, 7, [6.6, 15.6], [17.9, 23.2])
  mass(win, mint, rect(-129.6, -64, -112, -50), 0, 16.6); box(mint, [-120.8, -57.4, 17], [[1, 0, 0], [0, 1, 0], UP], [9.9, 7.6, 0.42])
  if (detail) for (let i = 0; i <= 5; i++) for (const x of [-129.65, -111.95]) box(steel, [x, -64 + i * 2.8, 8.25], [[1, 0, 0], [0, 1, 0], UP], [0.12, 0.09, 8.25], '-2')
  if (detail) for (let i = 0; i <= 6; i++) box(steel, [-129.6 + i * 2.93, -64.05, 8.25], [[1, 0, 0], [0, 1, 0], UP], [0.09, 0.12, 8.25], '-2')
  for (const [a, b] of [[-44, -30], [-27, -13]]) pavilion(p, [[-127.6, b], [-127.6, a], [-109.4, a], [-109.4, b]], 24.7, 29.8, 31.1, 28.8, brick, detail)
  mass(win, mint, rect(-126.4, -11.4, -113.6, 1.4), 24.7, 32.8); box(mint, [-120.4, -5, 33.2], [[1, 0, 0], [0, 1, 0], UP], [7.8, 8.2, 0.4])
  if (detail) for (const x of [-126.5, -113.5]) { for (let i = 0; i <= 6; i++) box(steel, [x, -11.4 + (i * 12.8) / 6, 28.7], [[1, 0, 0], [0, 1, 0], UP], [0.1, 0.08, 4.05], '-2+2'); box(steel, [x, -5, 29.2], [[1, 0, 0], [0, 1, 0], UP], [0.1, 6.4, 0.08], '-1+1') }
  mass(brick, mint, rect(-120.8, 7, -115, 16.6), 24.7, 28.4)
  ramp(p, [-129.6, 17], [-129.6, 63.5], [1, 0], [[0, 4.8, 18.6, 21.7], [4.8, 9.6, 18.6, 15.2]], detail)
  // --- east: three vaulted roofs, the offices on the corner
  mass(brick, mint, [[103.4, -20.1], [121, -20.1], [121, -18.8], [135, -18.8], [135, 50.6], [130, 50.6], [130, 75], [98.6, 75], [98.6, 52], [103.4, 47]], 0, 18.5, { par: 1.1, skip: [3, 5] })
  front([135, -18.8], [135, 50.6], [1, 0], 19.6, 8, [6.6, 10.6], [12.8, 16.6], true); front([130, 50.6], [130, 75], [1, 0], 19.6, 3, [6.6, 10.6], [12.8, 16.6], true)
  for (const [a, b] of [[-19.6, 2], [9, 35], [54.6, 74]]) pavilion(p, [[120.8, a], [120.8, b], [104.4, b], [104.4, a]], 18.5, 23.6, 25, 22.7, brick, detail)
  mass(brick, mint, rect(105, 41.4, 115.6, 50.4), 18.5, 28.2); mass(brick, mint, [[81, 67.4], [92, 75], [98.4, 75], [98.4, 55], [96, 53]], 0, 23)
  mass(brick, mint, rect(120, -33, 134, -18.9), 0, 26.7); if (detail) for (const [x, y, nx, ny] of [[127, -33, 0, -1], [134, -26, 1, 0]]) box(win, [x, y, 21], [[ny ? 1 : 0, nx ? 1 : 0, 0], [nx, ny, 0], UP], [4.6, 0.12, 2.6], nx ? '-1' : '-1')
  mass(brick, mint, rect(94.5, 75.1, 130.5, 109.4), 0, 11.8, { par: 5.4, skip: [1, 2] }); mass(steel, mint, rect(98, 85, 116.5, 97), 11.8, 14.3); mass(steel, mint, rect(100, 87, 114.5, 94), 14.3, 17.6)
  front([130.5, 75.1], [130.5, 109.4], [1, 0], 17.2, 4, [6.6, 10.4], [12.2, 15.4], true); front([130.5, 109.4], [94.5, 109.4], [0, 1], 17.2, 4, [6.6, 10.4], [12.2, 15.4], true)
  // --- first base: the deck, the brick tower, the ramps
  mass(steel, mint, [[103.5, -36], [120.2, -33.4], [120.2, -19.4], [103.5, -19.4]], 0, 18.5)
  mass(brick, mint, [[91.6, -42.4], [100.2, -51], [108.4, -42.8], [99.8, -34.2]], 0, 28.4, { par: 0.8 })
  ramp(p, [122.4, -34], [122.4, -89], [-1, 0], [[0, 5.4, 18.5, 22.4], [5.4, 10.8, 18.5, 15]], detail)
  mass(steel, mint, rect(111.6, -97, 122.4, -89), 0, 22.4, { par: 1 })
  if (detail) for (const z of [10.4, 14.4, 18.4]) box(mint, [117, -93.15, z], [[1, 0, 0], [0, 1, 0], UP], [5.6, 4.05, 0.5])
  { const g: XY[] = [[111.6, -80.4], [111.6, -73.4], [90.6, -52.6], [86.4, -56.4]]; mass(steel, mint, g, detail ? 20.6 : 20.6, 22.4, { par: 1, under: true }); for (const [x, y] of [[104, -70], [96.6, -62.6]]) box(steel, [x, y, 10.4], [[R2, R2, 0], [-R2, R2, 0], UP], [2, 0.6, 10.4], '-2+2') }
}
/** Two sloping walks side by side: `f` runs from the start to the end, each lane [from, to, height at the start, at the end]. */
function ramp(p: P, a: XY, b: XY, out: XY, lanes: [number, number, number, number][], detail: boolean) {
  const { mint, steel } = p, L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [out[0], out[1], 0], X = (u: number, k: number, z: number): V3 => [a[0] + U[0] * u + O[0] * k, a[1] + U[1] * u + O[1] * k, z]
  for (const [k0, k1, z0, z1] of lanes) {
    quad(mint, X(0, k0, z0), X(L, k0, z1), X(L, k1, z1), X(0, k1, z0), UP)
    for (const [k, s] of [[k0, -1], [k1, 1]]) quad(steel, X(0, k, 0), X(L, k, 0), X(L, k, z1), X(0, k, z0), mul(O, s))
    quad(steel, X(L, k0, 0), X(L, k1, 0), X(L, k1, z1), X(L, k0, z1), U); quad(steel, X(0, k0, 0), X(0, k1, 0), X(0, k1, z0), X(0, k0, z0), mul(U, -1))
  }
  if (!detail) return
  // concrete walls along the walks on the open side, posts between them
  const [k0, , z0, z1] = lanes[0], n = Math.round(L / 6)
  for (const dz of [0.5, -5.4, -10.6]) bar(mint, X(0.12, k0 - 0.1, z0 + dz), X(L - 0.12, k0 - 0.1, z1 + dz), 0.26, 0.55)
  { const [, k1, y0, y1] = lanes[lanes.length - 1]; for (const dz of [0.5, -5.4]) bar(mint, X(0.12, k1 + 0.1, y0 + dz), X(L - 0.12, k1 + 0.1, y1 + dz), 0.26, 0.55) }
  for (let i = 0; i <= n; i++) { const u = Math.min(L - 0.6, Math.max(0.6, (i * L) / n)), z = mix(z0, z1, u / L) + 0.2; box(steel, X(u, k0 - 0.35, z / 2), [U, O, UP], [0.22, 0.32, z / 2], '-2') }
}

/** Ashburn Alley: the batter's eye, the long building behind the walk with its roof seats, the block at its end. */
function alley(p: P, detail: boolean) {
  const { brick, mint, steel, navy, win } = p
  mass(brick, brick, [[-14.5, 86.8], [12.6, 86.8], [12.6, 97], [-14.5, 97]], 0, 9.7, { par: 0 })
  // the front follows the walk, the back the street
  const A: XY[] = [[-55, 101.6], [-20, 103.4], [0, 105.6], [22, 103.4], [55.4, 98.4], [55.4, 113.4], [40, 113.6], [-34, 113.6], [-55, 112.4]]
  if (!detail) mass(brick, mint, A, 0, 11.9, { par: 1.1 })
  else {
    ringWalls(brick, A, 0, 11.9, false, [0, 1, 2, 3]); lid(mint, A, 11.9)
    // stalls between brick piers under the deck's steel edge
    for (let i = 0; i < 4; i++) {
      const a = A[i], b = A[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), out: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], n = Math.max(2, Math.round(L / 7)), w = L / n
      facade(brick, a, b, out, 0, 11.9, Array.from({ length: n }, (_, k): Op => ({ u0: k * w + 0.7, u1: (k + 1) * w - 0.7, z0: 6.9, z1: 10.6, depth: 1.4, back: k % 3 ? win : steel })))
      const U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [out[0], out[1], 0], c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]
      box(steel, add(c, add(mul(O, 0.3), [0, 0, 11.55])), [U, O, UP], [L / 2 + 0.05, 0.4, 0.45])
      bar(steel, add(v3(a, 13), mul(O, 0.2)), add(v3(b, 13), mul(O, 0.2)), 0.06, 0.06); for (let k = 0; k <= n; k++) bar(steel, add(v3([mix(a[0], b[0], k / n), mix(a[1], b[1], k / n)], 11.8), mul(O, 0.2)), add(v3([mix(a[0], b[0], k / n), mix(a[1], b[1], k / n)], 13), mul(O, 0.2)), 0.05, 0.05, '-0+0')
    }
  }
  for (const [x0, y0, x1, y1, z] of [[-54.6, 102.6, -41, 110, 16.6], [-33.4, 110.2, -24, 113.5, 16], [-21, 110.6, -8, 113.5, 14.9], [-6, 110.2, 2, 113.5, 16.2], [17.4, 110.4, 25.6, 113.5, 16.2]]) mass(brick, mint, rect(x0, y0, x1, y1), 11.9, z)
  // the rooftop bleachers
  { const a: XY = [23, 103.6], b: XY = [39, 101.2], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], q: Side = { n, D: n[0] * a[0] + n[1] * a[1], u: [n[1], -n[0]] }
    const s = (x: XY) => q.u[0] * x[0] + q.u[1] * x[1], e = [s(a), s(b)].sort((x, y) => x - y), line = (v: number): Cut => [q.u[0], q.u[1], v]
    prism(q, line(e[0]), line(e[1]), [{ d: 0.9, z: 11.9, m: navy }, ...rows(0.9, 12.4, 7, 14.6, 5, navy, detail), { d: 7, z: 14.6, m: steel }, { d: 7, z: 11.9, m: null }], { cap: steel, caps: [true, true], aisle: detail ? mint : undefined, pitch: 6 }) }
  mass(brick, mint, rect(55.5, 98.2, 66, 114), 0, 21.2, { par: 1 }); mass(steel, mint, rect(66.1, 100, 70, 107), 0, 24.6)
  mass(steel, mint, rect(60.4, 78.2, 65, 98.1), 19.4, 21.4, { par: 0.9, under: true })
  if (detail) { for (const x of [-37, -19.6, -4]) bar(mint, [x, 100, 0], [x, 100, 26], 0.13, 0.13, '-0'); for (const y of [84, 92]) box(steel, [62.7, y, 9.75], [[1, 0, 0], [0, 1, 0], UP], [1.6, 0.4, 9.75], '-2+2') }
}

/** The foul poles. */
function poles(p: P, detail: boolean) { for (const [x, y] of [[-69.6, 32.6], [67.8, 24]] as XY[]) post(p.mint, x, y, 0, 27, detail ? 0.18 : 0.24) }

export function build(detail: boolean) {
  const p = Object.fromEntries((['brick', 'mint', 'steel', 'navy', 'win', 'lamp', 'neon'] as Mat[]).map(m => [m, new Part()])) as P, took: string[] = []
  let last = 0
  for (const f of [stands, frame, backs, lights, board, roofSigns, bell, wings, alley, poles]) { f(p, detail); const t = Object.values(p).reduce((s, q) => s + q.triangles, 0); took.push(`${f.name} ${t - last}`); last = t }
  if (import.meta.main) console.log(took.join(', '))
  return [
    { part: p.brick, material: finish('cbp-brick', 0xac5a45) },
    { part: p.mint, material: finish('cbp-roof-green', 0xb9d2c5) },
    { part: p.steel, material: finish('cbp-steel', 0x6a4448) },
    { part: p.navy, material: finish('cbp-navy', 0x48577c) },
    { part: p.win, material: PALETTE.window },
    { part: p.lamp, material: FLOODLIGHT },
    { part: p.neon, material: finish('neon-liberty-bell', 0xf2f3f0) },
  ]
}

const REPLACES = ['relation/1348884', 'way/92483436', 'way/92483440', 'way/255596565', 'way/255596566', 'way/255596569']
if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Citizens Bank Park', parts, {
      license: 'CC0-1.0', bearing: 9, elevation: 0, anchor: [39.90595, -75.166491], height: 74,
      frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', replaces: REPLACES,
    })
    const out = new URL(`../models/phl-citizens-bank-park${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 5000) || glb.length > (detail ? 1_532_864 : 250_000)) console.log('BUDGET EXCEEDED')
  }
}
