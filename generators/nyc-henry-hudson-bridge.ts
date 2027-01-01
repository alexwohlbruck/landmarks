/**
 * Henry Hudson Bridge (1936, upper deck 1938; David B. Steinman), Spuyten Duyvil
 * Creek - procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-henry-hudson-bridge.ts
 *
 * One placement for all of OSM's man_made=bridge outline, way/393475101: the plate-
 * girder arch, the towers at its springings, both decks and the bents beyond, 503 m.
 * The outline stops where the lower deck meets the hillsides; the ramps and viaducts
 * past it have outlines of their own (ways 1302583940 and 1302647985) and stay the
 * map's, as do the road surfaces. The walk beside the lower road is the model's. The
 * Spuyten Duyvil railway bridge is not part of it.
 *
 * Map frame: x across, y along the bridge toward the Bronx, z up, metres; origin
 * under the crown on the axis. Bearing 48.87, from the ribs' and parapets' edges in the
 * map's mercator frame. At -73.9219522, 40.8779121. Heights are NAVD88 plus 0.86 m,
 * which puts y = 0 where the map stands it, just under the creek.
 *
 * Which survey shows today's bridge. Both decks were renewed between late 2017 and
 * late 2020 (Wikipedia). NOAA Digital Coast 9306 (GPS times here 4 to 16 May 2017) and
 * USGS NY_NewYorkCity (March-April 2014) are older. USGS NJ_NE6County_B23, flown 24
 * March 2025, reaches only the Manhattan end, but there its road surface lies within
 * 2 cm (median) of the 2017 one on 102 cells of the approach at y < -270. The upper
 * road is therefore taken from the 2017 survey, on the assumption that the renewed deck
 * keeps its grade over the arch as it does there.
 *
 * Measured (lidar 2017): the ribs' top, 47.67 m at the crown, and depth; the upper
 * road, 56.0 m at mid-span; the lower deck's surface, 49.3 m, read along its two edges
 * past the upper one; both decks' edges, and the upper one's swing at the Bronx end;
 * the towers, 7.9 to 10.6 m out, and their levels; piers; bents; lamps and gantries.
 * Published (Wikipedia): span 841 ft (256 m), 143 ft (43.6 m) clear below, 12 ft
 * (3.7 m) over the road.
 * Estimated: member sizes; the 30 ft bent spacing, from lidar peaks and photos; tower
 * bracing; the skewbacks, from the 1936 photo; the footings; lights between the decks.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...), evidence:
 * - Henry_Hudson_Bridge_20171010-jag9889.jpg, Jag9889, CC BY-SA 4.0: from the park;
 * - Henry_Hudson_Bridge_and_the_Spuyten_Duyvil_Train_Bridge_in_the_Background.jpg
 *   (2024), Ronavni, CC BY-SA 4.0: from the east;
 * - Henry_Hudson_Bridge_from_Spuyten_Duyvil_Station.jpg, RoySmith, CC BY-SA 4.0;
 *   Spuyten_Duyvil_Metro_North_station_under_Henry_Hudson_Bridge.jpg, Beyond My Ken,
 *   CC BY-SA 4.0: ribs, bracing, bents;
 * - HHudson_Bridge_se_jeh.JPG, Jim.henderson, public domain;
 *   Underside_of_Henry_Hudson_Bridge.jpg, Sixlocal, CC BY-SA 3.0: towers, underside;
 * - Henry_Hudson_Bridge_(7263772500).jpg and Henry_Hudson_Bridge_HH_RAS_6_19_1936.jpg,
 *   Metropolitan Transportation Authority of the State of New York, CC BY 2.0: the
 *   whole bridge; the towers and skewbacks bare in 1936;
 * - Spuyten_Duyvil_Creek_-_panoramio.jpg, qwesy qwesy, CC BY 3.0;
 *   Henry_Hudson_Bridge_NY1.jpg, Acroterion, CC BY-SA 4.0: from the west;
 * - Inwood_Hill_Park_May_2026_01.jpg and Henry_Hudson_Bridge_Walkway.jpg, Kidfly182,
 *   CC BY 4.0: the bridge and its walk today;
 * - Triborough_Bridge_and_Tunnel_Authority_police_during_interdiction_on_Henry_Hudson_Bridge.jpg,
 *   Metropolitan Transportation Authority, CC BY 2.0: the deck in 2024;
 * - Nighttime_repair_work_after_Spuyten_Duyvil_derailment.jpg, Patrick Cashin / MTA,
 *   CC BY 2.0: the only night photo found; it shows lit lamps, no floodlighting.
 *
 * Doubts:
 * - The lower road's middle is hidden under the upper deck in every survey; its height
 *   is that of the deck's edges, and no survey shows it over the arch since 2020.
 * - Trees hide the bents' feet; they stand on the map's terrain. The bents at y = -178.3 and
 *   -214.9 are drawn without footings: paths pass close beside, and none shows. The column at x = -8, y = -215
 *   is where the 2017 lidar has it (14 returns over 37 m): OSM's path (way/932513548),
 *   drawn straight between two nodes 25 m apart under the deck, runs through it.
 * - OSM's cycleway runs 0.5 to 1 m west of the walk's middle, along its rail.
 * - Latticed members are drawn solid. The red and green navigation lights under the arch
 *   that the night photo shows are left out: their places were not measured.
 */
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { bead, groundAt, piecewise, stations, type GroundGrid } from './bridge-kit'
import { poly, solid } from './nyc-triborough-bridge'

// ---- Members (shared with nyc-marine-parkway-bridge.ts) ------------------------------

export const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1], ACROSS: V3 = [1, 0, 0], ALONG: V3 = [0, 1, 0]
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

/** A straight member with a w x t section (t along `side`), its hidden ends left open. */
export function bar(p: Part, a: V3, b: V3, w: number, t: number, side: V3) {
  const d = unit(sub(b, a)), S = unit(sub(side, mul(d, side[0] * d[0] + side[1] * d[1] + side[2] * d[2]))), U = cross(S, d)
  const c: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]], at = (o: V3, u: number, v: number) => add(o, add(mul(U, (u * w) / 2), mul(S, (v * t) / 2)))
  c.forEach(([u, v], i) => { const [u2, v2] = c[(i + 1) % 4]; poly(p, [at(a, u, v), at(a, u2, v2), at(b, u2, v2), at(b, u, v)], add(mul(U, u + u2), mul(S, v + v2))) })
}
/** A thin rail or post: a flat plate facing `n`, for a double-sided material. */
export function plate(p: Part, a: V3, b: V3, w: number, n: V3) {
  const u = mul(unit(cross(n, sub(b, a))), w / 2)
  poly(p, [sub(a, u), add(a, u), add(b, u), sub(b, u)], n)
}
/** A lighter member: a bar in the detail model, a slightly wider plate in the low one. */
export function member(k: { detail: boolean }, p: Part, a: V3, b: V3, w: number, n: V3, t = w) {
  if (k.detail) bar(p, a, b, w, t, n)
  else plate(p, a, b, w * 1.24, n)
}
/** Writes one level of a bridge, checked against its budget. */
export async function writeLevel(id: string, name: string, detail: boolean, all: { part: Part; material: MaterialSpec }[], extras: Record<string, unknown>) {
  const parts = all.filter((p) => p.part.triangles), file = `${id}${detail ? '.detail' : ''}.glb`, triangles = parts.reduce((n, p) => n + p.part.triangles, 0)
  const lowest = Math.min(...parts.map(({ part }) => { let m = Infinity; for (let i = 1; i < part.pos.length; i += 3) m = Math.min(m, part.pos[i]); return m }))
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', ...extras })
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes, lowest ${lowest.toFixed(2)};`, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`${file} is over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
}

// ---- Heights -----------------------------------------------------------------------------

const STEEL = finish('steel', 0xb4c6cb), SHADE = finish('steel-shade', 0x82959c), CONCRETE = finish('concrete', 0xcfc6b4), PATH = finish('path', 0xc4c2ba), LAMP = { name: 'lamp', color: 0xa9b6ba }
type Kit = { steel: Part; shade: Part; stone: Part; path: Part; lamp: Part; detail: boolean }

/** The map stands y = 0 at -0.86 m NAVD88, just under the creek as its terrain draws it (-0.75). */
const W = 0.86
/** The upper roadway (NAVD88, lidar 2017), nearly the same both ways from mid-span. */
const UPPER = piecewise(([[-252, 51.79], [-239, 51.87], [-229, 51.97], [-219, 52.08], [-209, 52.2], [-199, 52.34], [-189, 52.49], [-179, 52.66], [-169, 52.85], [-159, 53.06], [-149, 53.26], [-139, 53.47], [-129, 53.73], [-119, 53.98],
  [-109, 54.23], [-99, 54.49], [-89, 54.74], [-79, 55], [-69, 55.24], [-59, 55.45], [-49, 55.63], [-39, 55.77], [-29, 55.89], [-19, 55.97], [-9, 56.02], [1, 56.03], [11, 56], [21, 55.94], [31, 55.83], [41, 55.72], [51, 55.56], [61, 55.38], [71, 55.16],
  [81, 54.92], [91, 54.66], [101, 54.41], [111, 54.16], [121, 53.91], [131, 53.67], [141, 53.45], [151, 53.22], [161, 53.01], [171, 52.82], [181, 52.66], [191, 52.5], [201, 52.34], [211, 52.2], [221, 52.08], [231, 51.96], [241, 51.88], [252, 51.8]] as [number, number][]).map(([y, z]) => [y, z + W]))
/** The lower roadway and the walk beside it, read at the deck's two edges. */
const LOWER = piecewise(([[-252, 45.05], [-239, 45.13], [-229, 45.22], [-219, 45.36], [-209, 45.5], [-199, 45.63], [-189, 45.78], [-179, 45.94], [-169, 46.11], [-159, 46.3], [-149, 46.53], [-139, 46.75], [-129, 46.99], [-119, 47.24], [-109, 47.46],
  [-99, 47.7], [-89, 47.97], [-79, 48.21], [-69, 48.47], [-59, 48.69], [-49, 48.87], [-39, 49.03], [-29, 49.14], [-19, 49.22], [1, 49.26], [21, 49.21], [31, 49.1], [41, 48.99], [51, 48.84], [61, 48.64], [71, 48.43], [81, 48.17], [91, 47.92], [101, 47.67],
  [111, 47.46], [121, 47.2], [131, 46.97], [141, 46.7], [151, 46.46], [161, 46.23], [171, 46.03], [181, 45.86], [191, 45.7], [201, 45.55], [211, 45.42], [221, 45.31], [231, 45.21], [252, 45.17]] as [number, number][]).map(([y, z]) => [y, z + W]))

const BENT = 9.144                // 30 ft between bents over the arch
const X = 8.05                    // column centres and rib centres, |x|
const TOWER = [130, 139.8]        // the two braced legs of each tower, |y|
const FAR = [160, 178.3, 196.6, 214.9]  // the bents beyond, on the hillsides
const BARE = [-178.3, -214.9]     // no footing drawn: paths pass close beside, and none shows
const S0 = -251.9, N0 = 251.2     // the ends of the outline
const WALL_S = -241, WALL_N = 232

// ---- The arch ----------------------------------------------------------------------------

/** Top of the ribs (lidar, fitted to 0.1 m), and their underside 12 ft in, square to the curve. */
const ribTop = (y: number) => 47.67 + W - 0.00233 * y * y - 1.1e-8 * y ** 4
const slope = (y: number) => -0.00466 * y - 4.4e-8 * y ** 3
const ribLow = (y: number) => ribTop(y) - 3.66 * Math.hypot(1, slope(y))
const SPRING = 123

function arch(k: Kit) {
  const ys = stations(-SPRING, SPRING, k.detail ? 4.6 : 13), st = k.steel, n = (y: number, up: number): V3 => unit([0, -slope(y) * up, up])
  const smooth = (p: Part, x0: number, x1: number, f: (y: number) => number, up: number) => {
    for (let i = 0; i + 1 < ys.length; i++) {
      const [a, b] = [ys[i], ys[i + 1]], A: V3 = [x0, a, f(a)], B: V3 = [x1, a, f(a)], C: V3 = [x1, b, f(b)], D: V3 = [x0, b, f(b)]
      p.tri(A, B, C, undefined, undefined, undefined, [n(a, up), n(a, up), n(b, up)]); p.tri(A, C, D, undefined, undefined, undefined, [n(a, up), n(b, up), n(b, up)])
    }
  }
  for (const e of [-1, 1]) {
    const [out, inn] = [e * (X + 0.68), e * (X - 0.6)], lip = k.detail ? 0.14 : 0
    for (const [x, d] of [[out, e], [inn, -e]]) for (let i = 0; i + 1 < ys.length; i++) { const [a, b] = [ys[i], ys[i + 1]]; poly(st, [[x, a, ribLow(a)], [x, b, ribLow(b)], [x, b, ribTop(b)], [x, a, ribTop(a)]], [d, 0, 0]) }
    smooth(st, inn - e * lip, out + e * lip, ribTop, 1); smooth(k.shade, inn - e * lip, out + e * lip, ribLow, -1)
    if (!k.detail) continue
    // The flanges stand out past the web, and stiffeners divide it into panels.
    for (let i = 0; i + 1 < ys.length; i++) { const [a, b] = [ys[i], ys[i + 1]]; for (const [f, s] of [[ribTop, -1], [ribLow, 1]] as [(y: number) => number, number][]) poly(st, [[out + e * lip, a, f(a)], [out + e * lip, b, f(b)], [out + e * lip, b, f(b) + s * 0.2], [out + e * lip, a, f(a) + s * 0.2]], [e, 0, 0]) }
    for (const y of stations(-SPRING, SPRING, 3.05)) { const t = slope(y), l = Math.hypot(1, t), q = (d: number): V3 => [out + e * 0.07, y + (t * d) / l, ribTop(y) - d / l]; plate(st, q(0.1), q(3.55), 0.2, ACROSS); plate(st, add(q(0.1), [0, 0.1, 0]), add(q(3.55), [0, 0.1, 0]), 0.14, ALONG) }
  }
  // Between the ribs: struts and chevrons along the undersides, crossed frames in the ribs' depth.
  for (let i = -13; i <= 13; i++) {
    const y = i * BENT, z = ribLow(y) + 0.3, x = X - 0.6
    if (k.detail || i % 2 === 0) member(k, k.shade, [-x, y, z], [x, y, z], 0.5, k.detail ? ALONG : UP, 0.5)
    if (i < 13) { const y2 = y + (k.detail ? BENT : 0), step = k.detail ? 1 : 2; if (k.detail || i % 2 === 0) for (const e of [-1, 1]) { const o = k.detail ? y2 : Math.min(13, i + step) * BENT; member(k, k.shade, [0, y, z], [e * x, o, ribLow(o) + 0.3], 0.45, UP, 0.4) } }
    if (!k.detail) continue
    const t = ribTop(y) - 0.4
    bar(k.shade, [-x, y, t], [x, y, t], 0.45, 0.45, ALONG)
    for (const e of [-1, 1]) { bar(k.shade, [e * x, y, z], [0, y, t], 0.32, 0.32, ALONG); bar(k.shade, [e * x * 0.5, y, (z + t) / 2], [e * x * 0.5, y, z], 0.25, 0.25, ALONG) }
  }
}

// ---- The two decks ---------------------------------------------------------------------------

/** The upper deck's kerb lines. Toward the Bronx it swings east, away from the west girder, and leaves a gap over the walk. */
const KERB_W = piecewise([[-252, -7.25], [170, -7.2], [186, -6.7], [202, -6], [218, -4.9], [234, -3.3], [252, -1.4]])
const KERB_E = piecewise([[-252, 7.4], [210, 7.4], [218, 7.8], [234, 9.3], [252, 11.2]])
const EDGE_W = -8.15, EDGE_E = (y: number) => KERB_E(y) + 1.35

function decks(k: Kit) {
  const st = k.steel, flat = (v: number) => () => v
  const cuts = (every: number, a: number, b: number) => [...new Set([...stations(a, b, every), ...(a < 170 && b > 170 ? [170, 202, 218, 234] : [])])].sort((p, q) => p - q)
  const run = (ys: number[]) => (road: (y: number) => number) => (p: Part, x0: (y: number) => number, z0: number, x1: (y: number) => number, z1: number, n: V3) => {
    for (let i = 0; i + 1 < ys.length; i++) { const [a, b] = [ys[i], ys[i + 1]]; poly(p, [[x0(a), a, road(a) + z0], [x1(a), a, road(a) + z1], [x1(b), b, road(b) + z1], [x0(b), b, road(b) + z0]], n) }
  }
  const ys = cuts(k.detail ? BENT : 23, S0, N0), sheet = run(ys), up = sheet(UPPER), low = sheet(LOWER), d = k.detail ? 0.95 : 1.9
  // Upper deck: the bed under the map's roadway, its underside, the fascias with their pipe rails, the concrete barriers.
  const bedW = (y: number) => KERB_W(y) - (y > 172 ? 0.9 : 0)
  up(k.shade, bedW, -0.4, KERB_E, -0.4, UP); up(k.shade, bedW, -d, EDGE_E, -d, DOWN)
  up(st, flat(EDGE_W), k.detail ? 0.45 : 0.95, flat(EDGE_W), -d - 0.15, [-1, 0, 0]); up(st, EDGE_E, k.detail ? 0.45 : 0.95, EDGE_E, -d - 0.15, ACROSS)
  up(k.stone, KERB_E, -0.4, KERB_E, 0.85, [-1, 0, 0]); up(k.stone, KERB_W, -0.4, KERB_W, 0.85, ACROSS)
  up(k.stone, KERB_E, 0.85, (y) => KERB_E(y) + 0.45, 0.85, UP); up(k.stone, (y) => KERB_W(y) - 0.45, 0.85, KERB_W, 0.85, UP)
  up(st, (y) => KERB_E(y) + 0.45, 0.4, EDGE_E, 0.4, UP)
  // Lower deck: the bed, the deep plate girders along its edges, the walk with its own surface.
  const WALK = -6.15, OUT = -8.6, OUTE = 8.6
  // Its bed ends where the hillside comes up under the road.
  run(ys.filter((y) => y <= 234))(LOWER)(k.shade, flat(WALK), -0.4, flat(7), -0.4, UP); low(k.shade, flat(OUT), k.detail ? -0.95 : -2.1, flat(OUTE), k.detail ? -0.95 : -2.1, DOWN)
  low(k.path, flat(-7.75), 0.02, flat(WALK), 0.02, UP)
  for (const [x, n] of [[OUT, -1], [OUTE, 1]]) {
    low(st, flat(x), k.detail ? 0.25 : 0.8, flat(x), -2.15, [n, 0, 0])
    if (k.detail) { low(st, flat(x), -2.15, flat(x - n * 0.55), -2.15, DOWN); low(st, flat(x), 0.25, flat(x - n * 0.7), 0.25, UP); low(st, flat(x - n * 0.7), -2.15, flat(x - n * 0.7), 0.25, [-n, 0, 0]) }
  }
  low(k.stone, flat(7), -0.4, flat(7), 0.8, [-1, 0, 0]); low(k.stone, flat(-5.8), -0.4, flat(-5.8), 0.85, ACROSS)
  if (!k.detail) return
  low(k.stone, flat(WALK), 0, flat(WALK), 0.85, [-1, 0, 0]); low(k.stone, flat(WALK), 0.85, flat(-5.8), 0.85, UP); low(k.stone, flat(7), 0.8, flat(7.4), 0.8, UP)
  // Rails: three pipes along each fascia, and the walk's taller fence.
  for (const h of [0.72, 0.98]) { up(st, flat(EDGE_W), h, flat(EDGE_W), h + 0.12, [-1, 0, 0]); up(st, EDGE_E, h, EDGE_E, h + 0.12, ACROSS) }
  for (const h of [0.6, 0.9]) low(st, flat(8.5), h, flat(8.5), h + 0.12, ACROSS)
  for (const h of [0.75, 1.3]) low(st, flat(-7.95), h, flat(-7.95), h + 0.12, [-1, 0, 0])
  for (const y of stations(S0, N0, BENT / 3)) {
    const [u, l] = [UPPER(y), LOWER(y)]
    plate(st, [EDGE_W, y, u + 0.4], [EDGE_W, y, u + 1.1], 0.13, ACROSS); plate(st, [EDGE_E(y), y, u + 0.4], [EDGE_E(y), y, u + 1.1], 0.13, ACROSS)
    plate(st, [-7.95, y, l], [-7.95, y, l + 1.4], 0.12, ACROSS); plate(st, [8.5, y, l + 0.2], [8.5, y, l + 1], 0.12, ACROSS)
    // Stiffeners on the lower girders.
    for (const e of [-1, 1]) plate(st, [e * 8.66, y, l + 0.2], [e * 8.66, y, l - 2.1], 0.16, ACROSS)
  }
  // Stringers under both decks.
  for (const x of [-5.4, -2.7, 0, 2.7, 5.4]) { low(k.shade, flat(x), -0.95, flat(x), -1.5, ACROSS); up(k.shade, flat(Math.max(x, -4)), -0.95, flat(Math.max(x, -4)), -1.4, ACROSS) }
}

/** A floor beam with the columns' curved knees at its ends: under the upper deck at every bent. */
function beamAt(k: Kit, y: number) {
  const u = UPPER(y), l = LOWER(y), [w, e] = [EDGE_W + 0.1, EDGE_E(y) - 0.1], knee = [[X - 0.3, 3.3], [7, 2.75], [6, 2.4], [4.6, 2.2]] as [number, number][]
  if (!k.detail) {
    // Seen from outside, only the knees tell.
    for (const s of [-1, 1]) poly(k.steel, [[s * X, y - 0.3, u - 1.9], [s * X, y - 1.5, u - 1.9], [s * X, y - 0.3, u - 3.1]], [s, 0, 0]), poly(k.steel, [[s * X, y + 0.3, u - 1.9], [s * X, y + 1.5, u - 1.9], [s * X, y + 0.3, u - 3.1]], [s, 0, 0])
    return
  }
  const line: [number, number][] = [[w, 1.3], [-X, 1.7], ...knee.map(([x, z]) => [-x, z] as [number, number]), ...[...knee].reverse(), [X, 1.7], [e, 1.3]]
  for (let i = 0; i + 1 < line.length; i++) {
    const [[a, za], [b, zb]] = [line[i], line[i + 1]]
    for (const o of [-0.2, 0.2]) poly(k.shade, [[a, y + o, u - 0.95], [b, y + o, u - 0.95], [b, y + o, u - zb], [a, y + o, u - za]], [0, o, 0])
    poly(k.steel, [[a, y - 0.2, u - za], [b, y - 0.2, u - zb], [b, y + 0.2, u - zb], [a, y + 0.2, u - za]], DOWN)
  }
  for (const s of [-1, 1]) for (const o of [-1, 1]) poly(k.steel, [[s * X, y + o * 0.3, u - 1.1], [s * X, y + o * 1.6, u - 1.1], [s * X, y + o * 0.9, u - 1.9], [s * X, y + o * 0.3, u - 3]], [s, 0, 0])
  for (const o of [-0.2, 0.2]) poly(k.shade, [[-X, y + o, l - 0.95], [X, y + o, l - 0.95], [X, y + o, l - 2.05], [-X, y + o, l - 2.05]], [0, o, 0])
  poly(k.shade, [[-X, y - 0.2, l - 2.05], [X, y - 0.2, l - 2.05], [X, y + 0.2, l - 2.05], [-X, y + 0.2, l - 2.05]], DOWN)
}

// ---- Columns ------------------------------------------------------------------------------------

function columns(k: Kit) {
  const st = k.steel
  const pair = (y: number, foot: (x: number) => number, w: number) => {
    const u = UPPER(y), l = LOWER(y), f = Math.max(foot(-X), foot(X)) + (y === -214.9 ? 3.2 : 0)  // braced clear of the path under this one
    for (const e of [-1, 1]) {
      const x = e * X
      // Between the decks, where the upper deck still rests on it, and below the lower one.
      if (k.detail) bar(st, [x, y, l + 0.2], [x, y, u - 1], 0.55, 0.55, ACROSS); else plate(st, [e * (X + 0.2), y, l], [e * (X + 0.2), y, u - 1.5], 0.75, ACROSS)
      if (foot(x) < l - 2.6) bar(st, [x, y, foot(x)], [x, y, l - 2.1], w, w, ACROSS)
    }
    // Crossed bracing between the two columns, a storey for every 13 m or so.
    const top = l - 2.4, n = Math.max(1, Math.round((top - f) / 13))
    if (top - f > 3) for (let i = 0; i < n; i++) {
      const [a, b] = [f + ((top - f) * i) / n, f + ((top - f) * (i + 1)) / n]
      for (const e of [-1, 1]) member(k, st, [-e * X, y, a + 0.2], [e * X, y, b - 0.2], 0.38, ALONG, 0.36)
      if (i) member(k, st, [-X, y, a], [X, y, a], 0.42, ALONG, 0.4)
    }
  }
  for (let i = -13; i <= 13; i++) { const y = i * BENT; beamAt(k, y); pair(y, () => ribTop(y) - 0.1, 0.72) }
  for (const s of [-1, 1]) {
    for (const v of FAR) { const y = s * v; beamAt(k, y); pair(y, (x) => ground(x, y), 0.85); for (const e of [-1, 1]) if (!BARE.includes(y)) pad(k, e * X, y, 1.3) }
    // Shorter posts carry the upper deck half way between.
    for (const v of [...FAR.map((q) => q + 9.15), 149.8, 233.2, 242.4]) { const y = s * v; beamAt(k, y); for (const e of [-1, 1]) if (k.detail) bar(st, [e * X, y, LOWER(y) + 0.2], [e * X, y, UPPER(y) - 1], 0.55, 0.55, ACROSS); else plate(st, [e * (X + 0.2), y, LOWER(y)], [e * (X + 0.2), y, UPPER(y) - 1.5], 0.75, ACROSS) }
  }
}
/** A concrete footing on the hillside. */
function pad(k: Kit, x: number, y: number, h: number) {
  const c: [number, number][] = [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]], top = Math.max(...c.map(([a, b]) => ground(a, b))) + 0.5
  solid(k.stone, c.map(([a, b]) => [a, b, ground(a, b)] as V3), c.map(([a, b]) => [a, b, top] as V3), [false, true])
}

// ---- The towers where the arch springs, their piers and skewbacks --------------------------------

function tower(k: Kit, s: number) {
  const st = k.steel, BASE = 11.8 + W, IN = 7.9, OUT = 10.6, HALF = 1.95
  const LEVELS = [11.8, 18.1, 23.5, 28.9, 34.4, 39.9, 45.3, 52.7].map((z) => z + W)
  for (const v of TOWER) for (const e of [-1, 1]) {
    const y = s * v, top = UPPER(y) + 1.35, P = (x: number, o: number, z: number): V3 => [e * x, y + o * HALF, z]
    for (const x of [IN, OUT]) for (const o of [-1, 1]) if (k.detail || x === OUT || o * s < 0 === (v === TOWER[0])) bar(st, P(x, o, BASE), P(x, o, x === IN ? UPPER(y) - 1 : top), 0.62, 0.62, ACROSS)
    LEVELS.forEach((z, i) => {
      const z1 = LEVELS[i + 1]
      for (const o of [-1, 1]) if (i) member(k, st, P(IN, o, z), P(OUT, o, z), 0.42, ALONG, 0.4)
      if (i) for (const x of k.detail ? [IN, OUT] : [OUT]) member(k, st, P(x, -1, z), P(x, 1, z), 0.45, ACROSS, 0.4)
      if (!z1) return
      const deck = i === 6
      // Crossed on the outside, single diagonals through the depth; clear of the decks on the inside.
      for (const o of [-1, 1]) member(k, st, P(OUT, -o, z), P(OUT, o, z1), 0.4, ACROSS, 0.36)
      if (k.detail && !deck) for (const o of [-1, 1]) member(k, st, P(IN, -o, z), P(IN, o, z1), 0.34, ACROSS, 0.3)
      for (const o of k.detail ? [-1, 1] : [v === TOWER[0] ? -s : s]) member(k, st, P(i % 2 ? IN : OUT, o, z), P(i % 2 ? OUT : IN, o, z1), 0.4, ALONG, 0.34)
    })
    // The balcony and pylon head at the upper parapet, with its mast.
    const head = UPPER(y) + 1.35, ring = (g: number, z: number): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [e * (IN + OUT + 0.7) / 2 + a * (1.35 - 0.35 + g), y + b * (HALF + g), z] as V3)
    solid(st, ring(0.35, head - 1.9), ring(0.35, head), [true, true])
    bar(st, [e * OUT, y, head], [e * OUT, y, head + 6.6], k.detail ? 0.2 : 0.3, k.detail ? 0.2 : 0.3, ACROSS)
  }
  const [y0, y1] = [s * (TOWER[0] + HALF), s * (TOWER[1] - HALF)]
  for (const e of [-1, 1]) {
    // The arch that joins the two legs under the lower deck, and the strut at mid-height.
    const x = e * OUT, zc = 41.2 + W, R = (y1 - y0) / 2, m = (y0 + y1) / 2, n = k.detail ? 8 : 4
    for (let i = 0; i < n; i++) {
      const p = (j: number, r: number): V3 => { const t = (Math.PI * j) / n; return [x, m - R * r * Math.cos(t), zc + Math.abs(R) * r * Math.sin(t)] }
      poly(st, [p(i, 1), p(i + 1, 1), [x, p(i + 1, 1)[1], 45.3 + W], [x, p(i, 1)[1], 45.3 + W]], ACROSS)
    }
    for (const [a, b] of [[45.3, 47.3], [52.4, 53.6]]) bar(st, [x, y0, (a + b) / 2 + W], [x, y1, (a + b) / 2 + W], b - a, 0.5, ACROSS)
    member(k, st, [x, y0, 28.9 + W], [x, y1, 28.9 + W], 0.5, ACROSS, 0.4)
  }
  // Great crosses between the two sides, under the road.
  for (const v of TOWER) { const y = s * v; for (const [a, b] of [[12.4, 23.5], [23.5, 34.4], [34.4, 44.4]]) { for (const e of [-1, 1]) member(k, st, [-e * IN, y, a + W], [e * IN, y, b + W], 0.5, ALONG, 0.45); member(k, st, [-IN, y, b + W], [IN, y, b + W], 0.5, ALONG, 0.45) } beamAt(k, y) }
  // The gantry over the upper roadway.
  const g = s * 135, z0 = UPPER(g) + 5.8, z1 = z0 + 2, [xa, xb] = [-8.9, 9.4]
  for (const o of [-1.6, 1.6]) {
    for (const x of [xa, xb]) member(k, st, [x, g + o, UPPER(g) + 0.4], [x, g + o, z1], 0.4, ALONG)
    for (const z of [z0, z1]) member(k, st, [xa, g + o, z], [xb, g + o, z], 0.3, ALONG)
    const n = k.detail ? 8 : 4
    for (let i = 0; i < n; i++) { const [a, b] = [xa + ((xb - xa) * i) / n, xa + ((xb - xa) * (i + 1)) / n]; member(k, st, [a, g + o, i % 2 ? z1 : z0], [b, g + o, i % 2 ? z0 : z1], 0.2, ALONG) }
  }
  if (k.detail) for (const x of stations(xa, xb, 2.4)) for (const z of [z0, z1]) plate(st, [x, g - 1.6, z], [x, g + 1.6, z], 0.18, UP)
  for (const e of [-1, 1]) {
    // One pier a side: a pedestal under each leg, drawn out to a point on the outside, a lower and narrower
    // wall between, and the nose the rib stands on. The plan is the lidar's.
    const [xa, xb] = [e * 5.2, e * 10.3], X0 = Math.min(xa, xb), X1 = Math.max(xa, xb), low = (x: number, y: number) => Math.min(ground(x, y), 11 + W)
    const mass = (plan: [number, number][], z: number, open: number[] = []) => {
      const q = plan.map(([x, v]) => [e * x, s * v] as [number, number]), c = [q.reduce((t, p) => t + p[0], 0) / q.length, q.reduce((t, p) => t + p[1], 0) / q.length]
      q.forEach((a, i) => {
        if (open.includes(i)) return
        const b = q[(i + 1) % q.length], n = unit([(b[1] - a[1]), -(b[0] - a[0]), 0]), out = n[0] * ((a[0] + b[0]) / 2 - c[0]) + n[1] * ((a[1] + b[1]) / 2 - c[1]) < 0 ? mul(n, -1) : n, ts = stations(0, 1, k.detail ? 0.5 : 1)
        const at = (t: number, up: boolean): V3 => { const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return [x, y, up ? z : low(x, y)] }
        for (let j = 0; j + 1 < ts.length; j++) poly(k.stone, [at(ts[j], false), at(ts[j + 1], false), at(ts[j + 1], true), at(ts[j], true)], out)
      })
      poly(k.stone, q.map(([x, y]) => [x, y, z] as V3), UP)
    }
    mass([[5.2, 127.2], [10.3, 127.2], [13, 130], [10.3, 132.9], [5.2, 132.9]], BASE, [0])
    mass([[5.2, 132.9], [8.8, 132.9], [8.8, 137], [5.2, 137]], BASE - 0.7, [0, 2])
    mass([[5.2, 137], [10.3, 137], [13, 139.9], [10.3, 142.8], [5.2, 142.8]], BASE)
    // The skewback: its face square to the rib, then down to the shore.
    const F: [number, number][] = [[127.2, BASE], [124.3, 13 + W], [120.6, 7.6 + W], [119, 6.6 + W]]
    for (let i = 0; i + 1 < F.length; i++) poly(k.stone, [[X0, s * F[i][0], F[i][1]], [X1, s * F[i][0], F[i][1]], [X1, s * F[i + 1][0], F[i + 1][1]], [X0, s * F[i + 1][0], F[i + 1][1]]], [0, -s, 1.2])
    const y3 = s * 116.4
    poly(k.stone, [[X0, s * 119, F[3][1]], [X1, s * 119, F[3][1]], [X1, y3, low(X1, y3)], [X0, y3, low(X0, y3)]], [0, -s, 0])
    for (const [x, d] of [[X0, -1], [X1, 1]]) for (let i = 0; i + 1 <= F.length; i++) { const [a, za] = F[i], [b, zb] = F[i + 1] ?? [116.4, low(x, y3)]; poly(k.stone, [[x, s * a, low(x, s * a)], [x, s * a, za], [x, s * b, zb], [x, s * b, low(x, s * b)]], [d, 0, 0]) }
  }
}

// ---- The landings ------------------------------------------------------------------------------------

/** The map's terrain on both banks, metres over y = 0. Columns are x = -16, -12, ... 16. */
const GROUND: Record<string, GroundGrid> = {
  south: { y0: -256, x0: -16, step: 4, z: [
    [40.2, 40.4, 40.3, 40.3, 40.3, 40.5, 40.6, 40.7, 40.8],
    [39.3, 39.6, 39.8, 39.9, 40.1, 40.4, 40.6, 40.6, 40.7],
    [38.5, 38.7, 39, 39.3, 39.7, 40.1, 40.5, 40.5, 40.7],
    [37.5, 37.8, 38.3, 38.9, 39.4, 40, 40.5, 40.4, 40.6],
    [36.5, 36.7, 37.1, 38, 38.9, 39.7, 40.4, 40.4, 40.6],
    [35.7, 36.1, 36.7, 37.7, 38.6, 39.6, 40.4, 40.6, 40.8],
    [35, 35.8, 36.5, 37.5, 38.5, 39.4, 40.2, 40.6, 40.8],
    [34.8, 35.7, 36.3, 37.3, 38.2, 39.2, 40, 40.5, 41.2],
    [35, 35.7, 36.1, 37, 38, 38.9, 39.7, 40.1, 40.2],
    [34.8, 35.6, 35.8, 36.7, 37.6, 38.4, 39, 39.2, 39.5],
    [33, 34.1, 35.1, 35.7, 36.4, 37, 37.4, 37.8, 38.2],
    [32.2, 32.9, 34, 34.5, 35, 35.5, 35.9, 36.2, 36.5],
    [31.9, 32.5, 33.3, 33.7, 34, 34.4, 34.7, 34.8, 35.1],
    [31.4, 31.7, 32.1, 32.6, 32.9, 33.3, 33.6, 33.9, 34],
    [30.7, 31, 31.1, 31.5, 31.9, 32.3, 32.6, 32.6, 32.7],
    [29.7, 30.2, 30.4, 30.7, 31, 31.3, 31.7, 31.6, 31.3],
    [28, 28.7, 29.3, 29.6, 29.8, 30, 30.2, 30.5, 30.6],
    [25.6, 26.4, 27.1, 27.6, 28.1, 28.5, 29.1, 29.4, 29.7],
    [24, 25, 25.4, 26, 26.7, 27.4, 28, 28.5, 28.6],
    [23.6, 23.6, 24, 24.6, 25.2, 25.9, 26.6, 27.2, 27.2],
    [22.7, 23.3, 23.3, 23.7, 24.1, 24.6, 25, 25.4, 25.1],
    [20.1, 22.1, 23.1, 22.9, 22.8, 22.6, 22.5, 22.9, 22.8],
    [18.1, 19.8, 20.8, 21.1, 21.3, 21.6, 21.8, 21.9, 22.1],
    [16.1, 17.3, 18.2, 19, 19.8, 20.5, 21.1, 20.8, 20.5],
    [14.3, 15.6, 16.5, 17.2, 17.9, 18.7, 19.3, 19.3, 19.7],
    [13.2, 14.4, 15.2, 15.7, 16.2, 16.7, 17.1, 17.4, 17.6],
    [11.8, 12.7, 13.4, 14, 14.6, 15.3, 15.9, 16.5, 16.5],
    [10.5, 11.3, 11.9, 12.6, 13.2, 13.8, 14.5, 15, 15.1],
    [8.2, 10, 10.6, 11, 11.4, 11.9, 12.3, 12.9, 13.2],
    [6.7, 8.2, 8.8, 9.3, 9.7, 10.2, 10.5, 10.7, 11.1],
    [5.3, 6.3, 6.9, 7.4, 7.9, 8.4, 8.8, 8.9, 8.7],
    [4.2, 4.9, 5.4, 5.8, 6.2, 6.5, 6.9, 7.8, 6.8],
    [2.5, 3, 3.4, 3.7, 4.1, 4.5, 4.8, 5.1, 4.8],
    [0.4, 2, 2, 1.9, 2.2, 2.6, 2.9, 2.7, 2],
    [0, 0.4, 0.9, 0.7, 0.5, 0.6, 0.4, 0.1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
  ] },
  north: { y0: 116, x0: -16, step: 4, z: [
    [6.8, 5.8, 5, 4.6, 4.5, 4.4, 4.4, 4.2, 4.2],
    [7.2, 6.6, 5.8, 5.3, 5.1, 5, 4.9, 4.8, 4.6],
    [7.6, 7.4, 6.8, 6.1, 5.9, 5.7, 5.5, 5.4, 5.2],
    [8, 7.7, 7.4, 7, 6.8, 6.5, 6.3, 6, 6],
    [8.1, 8, 8, 7.7, 7.4, 7.1, 6.8, 6.5, 6.4],
    [8.4, 8.1, 8.2, 8, 7.7, 7.4, 7.2, 7, 6.9],
    [8.5, 8.5, 8.4, 8.3, 8, 7.9, 7.7, 7.6, 7.4],
    [8.5, 8.5, 8.5, 8.5, 8.3, 8.2, 8, 7.8, 7.6],
    [9.1, 8.9, 8.8, 8.4, 8.3, 8.1, 8, 7.8, 7.7],
    [10, 9.6, 9.3, 8.6, 8.5, 8.4, 8.2, 8.1, 7.8],
    [11.2, 10.4, 10.2, 9.7, 9.6, 9.4, 9.3, 9.2, 8.9],
    [12.7, 11.5, 11, 10.7, 10.8, 10.9, 11, 11.1, 11.2],
    [14.5, 13.1, 12.3, 12.1, 12.2, 12.3, 12.5, 12.6, 12.8],
    [15.9, 15, 13.9, 13.5, 13.4, 13.3, 13.2, 13.2, 13],
    [16.8, 16.4, 15.4, 14.8, 14.6, 14.5, 14.4, 14.2, 13.8],
    [16.9, 17, 16.6, 16.2, 16.1, 16, 15.9, 15.8, 15.4],
    [17, 17.1, 17.4, 17.3, 17.3, 17.3, 17.4, 17.5, 17.5],
    [17.2, 17.3, 17.5, 17.7, 17.9, 18.1, 18.2, 18.4, 18.6],
    [18.7, 17.7, 17.6, 17.7, 18, 18.1, 18.3, 18.5, 18.7],
    [20.4, 19.3, 18.6, 18.5, 18.6, 18.7, 18.7, 18.8, 18.9],
    [22.1, 21.5, 21, 20.8, 20.7, 20.6, 20.5, 20.4, 20.2],
    [23.4, 23.4, 23, 22.6, 22.4, 22.2, 22.1, 21.9, 21.7],
    [23.6, 23.4, 23.1, 22.9, 22.7, 22.5, 22.3, 22, 21.8],
    [23.6, 23.4, 23.2, 23, 22.8, 22.6, 22.4, 22.1, 21.8],
    [23.7, 23.5, 23.3, 23, 22.8, 22.5, 22.3, 22, 21.9],
    [24.2, 23.7, 23.6, 23.4, 23.1, 23, 22.8, 22.6, 22.4],
    [27.7, 25.8, 24.9, 24.6, 24.4, 24, 23.7, 23.4, 23.2],
    [30.8, 29, 28.4, 28.2, 28.4, 28.4, 28.5, 28.2, 25.5],
    [33.7, 31.7, 31.3, 32.3, 32.8, 33.4, 33.7, 32.8, 30.9],
    [34.1, 33.4, 35.4, 41.5, 41.1, 40.3, 37.6, 34.9, 32.6],
    [34.2, 34.9, 38.3, 45.7, 44.4, 41.7, 39, 36.4, 34.4],
    [34.5, 36.5, 38.6, 45.7, 44.9, 42.5, 40.1, 37.9, 36],
    [37, 37.7, 40.5, 45.8, 45.1, 43, 40.8, 38.7, 38],
    [37.5, 38.7, 40.5, 45.6, 45.3, 43.5, 41.6, 39.9, 39.6],
    [37.7, 39.5, 41.1, 45.8, 45.7, 44.2, 42.6, 41.2, 41.1],
    [37.8, 39.5, 41.5, 45.9, 45.8, 44.8, 43.6, 42.5, 42.8],
  ] },
}
const hill = (x: number, y: number) => Math.max(0, groundAt(GROUND[y < 0 ? 'south' : 'north'], x, y))
const ground = hill

/** The concrete walls that carry the lower deck to the hillside at each end. */
function landings(k: Kit) {
  for (const [a, b, s] of [[WALL_S, S0, -1], [WALL_N, N0, 1]]) {
    const ys = stations(Math.min(a, b), Math.max(a, b), k.detail ? 3 : 7), xs = stations(-8.4, 8.4, k.detail ? 2.8 : 5.6), top = (y: number) => LOWER(y) - 2.12
    const ground = (x: number, y: number) => Math.min(...[-2, 0, 2].map((o) => hill(x + (Math.abs(x) > 8 ? o : 0), y)))
    const wall = (p: [number, number], q: [number, number], n: V3) => { if (top(p[1]) > ground(...p) || top(q[1]) > ground(...q)) poly(k.stone, [[...p, Math.min(ground(...p), top(p[1]))], [...q, Math.min(ground(...q), top(q[1]))], [...q, top(q[1])], [...p, top(p[1])]], n) }
    for (let i = 0; i + 1 < xs.length; i++) wall([xs[i], a], [xs[i + 1], a], [0, -s, 0])
    for (const e of [-1, 1]) {
      for (let i = 0; i + 1 < ys.length; i++) wall([e * 8.4, ys[i]], [e * 8.4, ys[i + 1]], [e, 0, 0])
      // Pilasters down the walls, every 15 ft.
      if (k.detail) for (const y of stations(Math.min(a, b) + 0.6, Math.max(a, b) - 0.6, 4.6)) if (top(y) > ground(e * 8.4, y) + 0.5) bar(k.stone, [e * 8.45, y, ground(e * 8.5, y)], [e * 8.45, y, top(y)], 0.9, 0.5, ACROSS)
    }
  }
}

// ---- Lamps ----------------------------------------------------------------------------------------------

/** Lamp posts on the upper deck, along each kerb (lidar): their arms reach in over the outer lanes. */
const EAST = [-237.8, -198.3, -153.9, -105.1, -51.4, 6, 50.6, 105.4, 155.6, 209.7], WEST = [-246, -182.1, -123.4, -77.8, -29.4, 25.3, 78, 124.5, 184, 237.2]
function lamps(k: Kit) {
  const post = (x: number, y: number, d: number) => {
    const z = UPPER(y), t: [V3, V3, number][] = [[[x, y, z + 0.8], [x, y, z + 8.4], 0.24], [[x, y, z + 8.4], [x + d * 1.2, y, z + 9], 0.17], [[x + d * 1.2, y, z + 9], [x + d * 2.3, y, z + 8.9], 0.17]]
    for (const [a, b, w] of t) if (k.detail) bar(k.shade, a, b, w, w, ALONG); else plate(k.shade, a, b, w * 1.6, ALONG)
    bead(k.lamp, [x + d * 2.4, y, z + 8.7], k.detail ? 0.36 : 0.5, !k.detail)
  }
  for (const y of EAST) post(KERB_E(y) + 0.65, y, -1)
  for (const y of WEST) post(KERB_W(y) - 0.45, y, 1)
  // Lights under the upper deck, for the lower road and the walk.
  const n = k.detail ? 1 : 3
  for (let i = -26; i <= 25; i += n) { const y = (i + 0.5) * BENT; bead(k.lamp, [i % 2 ? 6.2 : -5.6, y, UPPER(y) - (k.detail ? 1.15 : 2.1)], k.detail ? 0.26 : 0.4, !k.detail) }
}

// ---- Build ------------------------------------------------------------------------------------------------

if (import.meta.main) for (const detail of [false, true]) {
  const k: Kit = { steel: new Part(), shade: new Part(), stone: new Part(), path: new Part(), lamp: new Part(), detail }
  arch(k); decks(k); columns(k); landings(k); lamps(k)
  for (const s of [-1, 1]) tower(k, s)
  await writeLevel('nyc-henry-hudson-bridge', 'Henry Hudson Bridge', detail, [
    { part: k.steel, material: { ...STEEL, doubleSided: true } }, { part: k.shade, material: { ...SHADE, doubleSided: true } }, { part: k.stone, material: { ...CONCRETE, doubleSided: true } },
    { part: k.path, material: PATH }, { part: k.lamp, material: LAMP },
  ], { frame: 'Y up, -Z north, +X east, metres; origin under the crown of the arch, on its axis, at the level of the water', bearing: 48.87, elevation: 0 })
}
