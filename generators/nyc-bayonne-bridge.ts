/**
 * Bayonne Bridge (1931; Othmar Ammann, with Cass Gilbert), Kill Van Kull, as
 * rebuilt in 2013-2019 with its roadway raised inside the arch - procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-bayonne-bridge.ts
 *
 * One placement for everything inside OSM's man_made=bridge outline: the arch,
 * its two steel towers, and both approach viaducts, 2.2 km in all.
 *
 * Map frame: x across the bridge, y along it toward New Jersey, z up, metres;
 * origin at mid-span on the arch's axis, on the water. Bearing 17.284, fitted
 * to the outer edges of both trusses' top chords in the map's mercator frame
 * (the two agree to 0.0004 degrees). Placed at -74.142235745, 40.641843109.
 *
 * Which survey shows today's bridge. Traffic moved to the first raised roadway
 * on 20 February 2017, the old deck came out of the channel by June 2017 and
 * the second roadway opened in 2019 (Wikipedia; ASPIRE; nj.com). The 3DEP
 * point clouds in the usual public store are older: NY_NewYorkCity's returns
 * here carry GPS times of March and April 2014, and the other is from 2014 by
 * its name. Neither is used for the bridge. NJ_NE6County_B23, published in
 * September 2026, was flown here on 24 March 2025 (GPS time) and everything
 * measured below comes from its tiles K7C5 and K7C1. It stops at 40.6347 N.
 * The last 180 m on Staten Island are read from NOAA Digital Coast 9306, the
 * 2017 NYC topobathy lidar, flown here on 3 May 2017 (GPS time), when the
 * northbound roadway stood and the southbound one did not; where the two
 * surveys overlap they agree on it to about 0.05 m.
 *
 * Heights are NAVD88 plus 1.25 m, which puts y = 0 on the water the map's
 * terrain draws.
 *
 * Measured (lidar 2025):
 * - the arch: top chord 99.9 - 0.001131 y^2 and bottom chord 89.0 - 0.00128 y^2
 *   (their tops), 1.3 to 1.5 and 2.1 m deep; trusses 22.56 m apart; 40 panels
 *   of 12.59 m, each diagonal falling toward mid-span;
 * - the roadways: 68.93 m at the crest, both the same, a 4.93-4.97 % grade to
 *   Staten Island and 4.85 % to New Jersey; read every 10 to 20 m into SOUTH
 *   and NORTH with the decks' edges, banking and curves;
 * - the piers, one column under each box: at -343, -426.5, -508.5, -582.5 and
 *   -632 and at 334 to 870, 994 and 1060 from returns off their caps and columns;
 *   the second arch of the tall piers;
 *   the sign gantries; the stepped bases under the arch and its towers.
 * Published: 1,652 ft from pin to pin (ASPIRE), which with 40 panels sets the
 *   springings; 12 and 14 approach spans of 2,377 and 2,929 ft, the longest 272
 *   and 250 ft, boxes 10 and 14 ft deep (ASPIRE, ASBI); 215 ft clearance.
 *   The measured piers fit those spans and lengths.
 * Estimated from photos: the steel towers' legs and bracing, members' widths,
 *   the pier columns' section and heads, hanger sockets, the walkway's fence,
 *   lamps every 52 m (the lidar catches only some of them).
 * Measured in orthophotos (New York State 2014 to 2024, New Jersey 2015 to
 *   2020; both public), straightened along the deck: the footings and first
 *   segments of the northbound piers at -680.4, -751.3, -826.5, -884.5, -922.2
 *   and -971 (2014, 2015), those at 411 and 925.5 (2015, 2017), the joint and
 *   gantry at -884, and the closure pours in the finished decks (2020, 2022,
 *   2024). A pier stands midway between two closures, which finds five known
 *   New Jersey piers to within 2 m; so are placed 1123.7 and the southbound
 *   columns at -691, -768.4 and -833.9, not beside the northbound ones.
 *   They make the published 12 and 14 spans.
 * Estimated: whether the boxes of 70 m spans past the arched piers are haunched;
 *   the southbound road on those last 180 m, laid in the northbound one's plane.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...), all evidence:
 * - High_BB_from_Bayonne_jeh.jpg, New_Bayonne_Bridge_from_Trantor_Pl_jeh.jpg,
 *   Beneath_BB_Bayonne_approach_jeh.jpg, New_Bayonne_Br_southern_walkway_jeh.jpg
 *   (2019), Jim.henderson, CC BY-SA 4.0: the whole bridge, the arch and
 *   deck from the south, the piers and boxes, the fence;
 * - North_pier_BB_and_tower_jeh.jpg, North_arch_meets_decks_BB_uncut_jeh.jpg
 *   (2016, with the old deck still there), Jim.henderson, CC BY 4.0: tower, base
 *   and the framing over the top chord;
 * - Bayonne_Bridge_nb_approaching_arch,_Oct._2024.jpg, ..._nb_exiting_arch,...,
 *   Mr. Matté, CC BY-SA 4.0: portals and laterals;
 * - July_2026_-_View_of_the_Bayonne_Bridge_1.jpg and _2.jpg, Salmonsquared, CC0:
 *   hangers, sockets, walkway;
 * - Bayonne_Bridge_from_the_Dennis_P_Collins_Park.jpg (2023), Antonio Martinez,
 *   CC BY-SA 4.0; Bayonne_Bridge_under_construction_roadbed-raising_2017.jpg,
 *   Worldwidewebb77, CC BY 4.0: the haunched boxes;
 *   Bayonne_Bridge_new_column_detail.agr.jpg, ArnoldReinhold, CC BY-SA 3.0.
 *
 * Doubts:
 * - OSM's cycleway runs 1 to 2 m west of the real walkway on the arch, along
 *   its inner rail and barrier; the model follows the lidar.
 * - No licensed photo shows the bridge at night, so only the lamps are lit.
 * - The latticed members are drawn solid.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { finish } from './palette'
import { bead, stations } from './bridge-kit'
import { poly, save } from './nyc-hell-gate-bridge'

// ---- Helpers ------------------------------------------------------------------

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

/** A straight member with a w x t section (t along `side`), its hidden ends left open. */
export function bar(p: Part, a: V3, b: V3, w: number, t: number, side: V3) {
  const d = unit(sub(b, a)), k = side[0] * d[0] + side[1] * d[1] + side[2] * d[2]
  const S = unit(sub(side, mul(d, k))), U = cross(S, d)
  const at = (o: V3, u: number, v: number) => add(o, add(mul(U, (u * w) / 2), mul(S, (v * t) / 2)))
  const c: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  c.forEach(([u, v], i) => {
    const [u2, v2] = c[(i + 1) % 4]
    poly(p, [at(a, u, v), at(a, u2, v2), at(b, u2, v2), at(b, u, v)], add(mul(U, u + u2), mul(S, v + v2)))
  })
}

/** A member of the low model: one flat double-sided plate. */
export function plate(p: Part, a: V3, b: V3, w: number, n: V3) {
  const u = mul(unit(cross(n, sub(b, a))), w / 2)
  poly(p, [sub(a, u), add(a, u), add(b, u), sub(b, u)], n)
}

/** An upright block between two heights. */
export function block(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  const c: [number, number][] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  c.forEach(([x, y], i) => { const [u, v] = c[(i + 1) % 4]; poly(p, [[x, y, z0], [u, v, z0], [u, v, z1], [x, y, z1]], n[i]) })
  poly(p, c.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) poly(p, c.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}

type Kit = { steel: Part; dark: Part; stone: Part; path: Part; lamp: Part; detail: boolean }

// ---- Levels -------------------------------------------------------------------

/** y = 0 is the Kill Van Kull as the map's terrain draws it, -1.25 m NAVD88. */
const W = 1.25
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** The roadways over the arch (both the same, both halves the same), NAVD88: lidar. */
const ARCH_ROAD: [number, number][] = [
  [0, 68.93], [25, 68.84], [50, 68.57], [75, 68.12], [100, 67.49], [125, 66.68], [150, 65.68], [165, 65.0], [180, 64.32], [195, 63.6], [210, 62.86], [225, 62.13], [240, 61.4], [255, 60.67], [270, 59.96], [282, 59.4],
]
function archRoad(y: number) {
  const a = Math.min(Math.abs(y), 282), i = Math.max(1, ARCH_ROAD.findIndex(([b]) => b >= a)), [p, q] = [ARCH_ROAD[i - 1], ARCH_ROAD[i]]
  return p[1] + ((q[1] - p[1]) * (a - p[0])) / (q[0] - p[0]) + W
}

// ---- The arch -----------------------------------------------------------------

const TRUSS = 11.28               // truss planes, |x|
const PANELS = 40, PW = 503.5 / PANELS
const SPRING = 20 * PW            // the pins, |y|
const topOf = (y: number) => 99.9 + W - 0.001131 * y * y     // top of the top chord
const lowOf = (y: number) => 89.0 + W - 0.00128 * y * y      // top of the bottom chord
const TOP_D = 1.5, LOW_D = 2.1
/** The arch deck's edges, and the walkway's inner one. */
const DECK_W = -14.4, DECK_E = 17.3, WALK = 12.6

function chord(p: Part, x: number, z: (y: number) => number, d: number, w: number, n: number) {
  const ys = stations(-SPRING, SPRING, (2 * SPRING) / n + 1e-6)
  for (let i = 0; i + 1 < ys.length; i++) {
    const [a, b] = [ys[i], ys[i + 1]], up: V3 = unit([0, z(a) - z(b), b - a])
    // The section stands square to the chord.
    const at = (y: number, u: number, v: number): V3 => { const s = (z(y + 0.5) - z(y - 0.5)), l = Math.hypot(1, s); return [x + (u * w) / 2, y + (v * d * s) / l, z(y) - (v * d) / l] }
    poly(p, [at(a, -1, 0), at(a, 1, 0), at(b, 1, 0), at(b, -1, 0)], up)
    poly(p, [at(a, -1, 1), at(a, 1, 1), at(b, 1, 1), at(b, -1, 1)], mul(up, -1))
    for (const u of [-1, 1]) poly(p, [at(a, u, 0), at(b, u, 0), at(b, u, 1), at(a, u, 1)], [u, 0, 0])
  }
}

function arch(k: Kit) {
  const { steel, detail } = k, X: V3 = [1, 0, 0]
  const member = (a: V3, b: V3, w: number, t: number, n: V3) => detail ? bar(steel, a, b, w, t, n) : plate(steel, a, b, w * 1.25, n)
  const mid = (y: number, z: (y: number) => number, d: number) => z(y) - d / 2
  for (const x of [-TRUSS, TRUSS]) {
    chord(steel, x, topOf, TOP_D, 1.5, detail ? 40 : 20)
    chord(steel, x, lowOf, LOW_D, 1.5, detail ? 40 : 20)
    for (let i = -20; i <= 20; i++) {
      const y = i * PW, lo = mid(y, lowOf, LOW_D), hi = mid(y, topOf, TOP_D), end = Math.abs(i) === 20
      member([x, y, lo], [x, y, hi], end ? 1.5 : 0.95, end ? 1.3 : 0.9, X)
      // One diagonal a panel, falling toward mid-span.
      if (i < 20) {
        const [a, b] = i < 0 ? [y, y + PW] : [y + PW, y]
        member([x, a, hiAt(a)], [x, b, mid(b, lowOf, LOW_D)], 0.9, 0.8, X)
      }
      const under = archRoad(y) - 2.6
      // Hangers where the arch is over the deck, posts where it is under it.
      if (lowOf(y) - LOW_D > archRoad(y) + 1) {
        const foot = archRoad(y) - 0.6, sock = Math.min(archRoad(y) + 4.6, lowOf(y) - LOW_D - 0.3)
        if (detail) {
          for (const d of [-0.28, 0.28]) { bar(k.dark, [x, y + d, foot], [x, y + d, sock], 0.5, 0.5, X); bar(steel, [x, y + d, sock], [x, y + d, lowOf(y) - LOW_D], 0.24, 0.24, X) }
        } else plate(steel, [x, y, foot], [x, y, lowOf(y) - LOW_D], 0.55, X)
      } else if (topOf(y) < under) {
        member([x, y, topOf(y) - 0.3], [x, y, under + 0.2], end ? 1.3 : 0.95, 0.9, X)
      }
    }
    // The bracing between the posts on the top chord.
    for (const s of [-1, 1]) for (let i = 16; i < 20; i++) {
      const [a, b] = [s * i * PW, s * (i + 1) * PW], za = topOf(a), zb = archRoad(b) - 3
      if (archRoad(a) - 2.6 - za < 3) continue
      member([x, a, za], [x, b, zb], 0.7, 0.7, X)
      if (detail) member([x, a, archRoad(a) - 3], [x, (a + b) / 2, (za + zb) / 2], 0.6, 0.6, X)
    }
  }

  // Between the trusses: a strut at every panel point and a K to the next,
  // left out where it would cross the traffic or the deck.
  const free = (z: number, y: number, d: number) => z - d > archRoad(y) + 5.4 || z < archRoad(y) - 2.8
  for (let i = -20; i <= 20; i++) {
    const y = i * PW, s = i <= 0 ? 1 : -1, y2 = y + s * PW
    for (const [f, d] of [[topOf, TOP_D], [lowOf, LOW_D]] as [(y: number) => number, number][]) {
      if (f === lowOf && !detail && Math.abs(i) % 2) continue
      if (!free(f(y), y, d + 0.6)) continue
      const z = f(y) - d / 2, n: V3 = [0, 0, 1]
      member([-TRUSS + 0.7, y, z], [TRUSS - 0.7, y, z], 0.85, 0.9, n)
      if (i === 0 || !free(f(y2), y2, d + 0.6) || (f === lowOf && !detail)) continue
      for (const e of [-1, 1]) member([0, y, z], [e * (TRUSS - 0.7), y2, f(y2) - d / 2], 0.7, 0.6, n)
    }
    // Sway frames between the trusses under the deck.
    if (detail && Math.abs(i) >= 13) for (const e of [-1, 1]) {
      const lo = lowOf(y) - LOW_D / 2, hi = Math.min(topOf(y) - TOP_D / 2, archRoad(y) - 3)
      if (hi - lo > 5) bar(steel, [-e * (TRUSS - 0.6), y, lo], [e * (TRUSS - 0.6), y, hi], 0.6, 0.5, [0, 1, 0])
      if (archRoad(y) - 3 - topOf(y) > 6) bar(steel, [-e * (TRUSS - 0.6), y, topOf(y)], [e * (TRUSS - 0.6), y, archRoad(y) - 3], 0.6, 0.5, [0, 1, 0])
    }
  }
  // The portals where the roads pass in: a deeper frame.
  for (const s of [-1, 1]) {
    const y = s * 11 * PW, z = topOf(y) - 3.2
    bar(steel, [-TRUSS + 0.7, y, z], [TRUSS - 0.7, y, z], 1.3, 0.8, [0, 1, 0])
  }

  function hiAt(y: number) { return mid(y, topOf, TOP_D) }
}

/** The new floor inside the arch: dark girders along its edges, floor beams, the slab the map's roadways lie on, the walkway. */
function archDeck(k: Kit) {
  const { dark, stone, path, steel, detail } = k, end = 281
  const ys = [...new Set([...stations(-end, end, detail ? PW : 40)])]
  const seg = (f: (a: number, b: number) => void) => { for (let i = 0; i + 1 < ys.length; i++) f(ys[i], ys[i + 1]) }
  const strip = (p: Part, x0: number, x1: number, d0: number, d1: number, n: V3) => seg((a, b) =>
    poly(p, [[x0, a, archRoad(a) + d0], [x1, a, archRoad(a) + d1], [x1, b, archRoad(b) + d1], [x0, b, archRoad(b) + d0]], n))
  strip(stone, DECK_W, WALK, -0.3, -0.3, UP)
  strip(path, WALK, DECK_E - 0.3, 0.02, 0.02, UP)
  strip(dark, DECK_W, DECK_E, detail ? -0.9 : -2.3, detail ? -0.9 : -2.3, DOWN)
  for (const [x, s] of [[DECK_W, -1], [DECK_E, 1]] as [number, number][]) {
    strip(dark, x, x, -2.3, -0.25, [s, 0, 0])
    // The concrete kerb on the girder.
    strip(stone, x, x, -0.25, 0.75, [s, 0, 0])
    if (detail) {
      strip(stone, x - s * 0.35, x - s * 0.35, -0.3, 0.75, [-s, 0, 0]); strip(stone, x, x - s * 0.35, 0.75, 0.75, UP)
      strip(dark, x - s * 0.5, x - s * 0.5, -2.3, -0.9, [-s, 0, 0]); strip(dark, x, x - s * 0.5, -2.3, -2.3, DOWN)
    }
  }
  // Barriers: outside each roadway, in front of the trusses, and down the middle.
  for (const [x, w] of [[-9.9, 0.45], [-0.15, 0.7], [9.7, 0.45]]) barrier(stone, ys.map((y) => (t: number, z: number): V3 => [x + t, y, archRoad(y) + z]), w, detail)
  if (detail) {
    for (let i = -44; i <= 44; i++) { const y = (i * PW) / 2; if (Math.abs(y) < end - 0.5) bar(dark, [DECK_W + 0.5, y, archRoad(y) - 1.75], [DECK_E - 0.5, y, archRoad(y) - 1.75], 1.5, 0.5, [0, 1, 0]) }
    for (const x of [-7, 0, 7]) seg((a, b) => bar(dark, [x, a, archRoad(a) - 1.5], [x, b, archRoad(b) - 1.5], 1.1, 0.4, [1, 0, 0]))
    seg((a, b) => bar(steel, [WALK, a, archRoad(a) + 1.1], [WALK, b, archRoad(b) + 1.1], 0.14, 0.14, UP))
    for (const y of stations(-end, end, 6.3)) plate(steel, [WALK, y, archRoad(y)], [WALK, y, archRoad(y) + 1.1], 0.14, [1, 0, 0])
    // The tall fence outside the walkway.
    const out = DECK_E - 0.2
    for (const h of [1.25, 2.6]) seg((a, b) => bar(steel, [out, a, archRoad(a) + h], [out, b, archRoad(b) + h], 0.15, 0.15, UP))
    for (const y of stations(-end, end, 5)) plate(steel, [out, y, archRoad(y) + 0.7], [out, y, archRoad(y) + 2.65], 0.15, [1, 0, 0])
  }
}

/** A concrete barrier along a run of cross-sections. */
export function barrier(p: Part, at: ((t: number, z: number) => V3)[], w: number, detail: boolean, h = 1.05) {
  for (let i = 0; i + 1 < at.length; i++) {
    const [a, b] = [at[i], at[i + 1]], n = sub(a(1, 0), a(0, 0))
    if (!detail) { poly(p, [a(0, -0.3), b(0, -0.3), b(0, h), a(0, h)], n); continue }
    poly(p, [a(-w / 2, h), a(w / 2, h), b(w / 2, h), b(-w / 2, h)], UP)
    for (const s of [-1, 1]) poly(p, [a((s * w) / 2, -0.3), b((s * w) / 2, -0.3), b((s * w) / 2, h), a((s * w) / 2, h)], mul(n, s))
  }
}

// ---- The steel towers at the ends of the arch, on their piers --------------------

function towers(k: Kit) {
  const { steel, stone, dark, detail } = k, X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0]
  const member = (a: V3, b: V3, w: number, n: V3) => detail ? bar(steel, a, b, w, w, n) : plate(steel, a, b, w * 1.3, n)
  for (const s of [-1, 1]) {
    const y = (v: number) => s * v
    // The New Jersey pier stands on higher ground than the Staten Island one: lidar.
    const FLOOR = (s < 0 ? 1.75 : 3.3) + W, PLINTH = (s < 0 ? 6.15 : 8.25) + W
    const slab = (x: number, a: number, b: number, z0: number, z1: number) => block(stone, -x, x, Math.min(y(a), y(b)), Math.max(y(a), y(b)), z0, z1)
    // Pier: a stepped base, the block under the tower, the skewback under the pins.
    slab(20, 253, 283, 0, FLOOR); slab(17.4, 259.5, 281.5, FLOOR, PLINTH)
    for (const x of [-TRUSS, TRUSS]) {
      const [x0, x1] = [x - 3, x + 3], Q = (x: number, v: number, z: number): V3 => [x, y(v), z]
      const sec: [number, number][] = [[263, FLOOR], [263, 8.4 + W], [254.5, 8.4 + W], [250.6, 5.4 + W], [250.6, 0]]
      for (const [xx, n] of [[x0, -1], [x1, 1]]) poly(stone, [...sec.map(([v, z]) => Q(xx, v, z)), Q(xx, 263, 0)], [n, 0, 0])
      for (let i = 0; i + 1 < sec.length; i++) poly(stone, [Q(x0, ...sec[i]), Q(x1, ...sec[i]), Q(x1, ...sec[i + 1]), Q(x0, ...sec[i + 1])], i === 0 ? [0, s, 0] : i === 1 ? UP : [0, -s, 0.5])
    }
    // Two bents of three legs, four braced storeys.
    const base = PLINTH, V = [259.5, 280.3], XS = [-13.4, 0, 13.4], head = (v: number) => archRoad(v) - 4.3
    const floors = (v: number) => [0, 1, 2, 3, 4].map((i) => base + ((head(v) - base) * i) / 4)
    for (const v of V) {
      const F = floors(v)
      for (const x of XS) bar(steel, [x, y(v), base], [x, y(v), head(v) + 0.3], 1, 1, Y)
      for (let i = 1; i <= 4; i++) {
        if (i < 4) member([XS[0], y(v), F[i]], [XS[2], y(v), F[i]], 0.75, Y)
        if (v === V[1] || detail) for (const e of [-1, 1]) member([e * 13.4, y(v), F[i - 1]], [0, y(v), F[i]], 0.7, Y)
      }
      bar(steel, [-15.4, y(v), head(v) + 1], [16, y(v), head(v) + 1], 2.2, v === V[1] ? 2.6 : 1.4, Y)
    }
    const [A, B] = V.map(floors)
    for (const x of detail ? XS : [XS[0], XS[2]]) for (let i = 1; i <= 4; i++) {
      member([x, y(V[0]), A[i]], [x, y(V[1]), B[i]], 0.7, X)
      member([x, y(V[0]), A[i - 1]], [x, y(V[1]), B[i]], 0.7, X)
    }
    // Longitudinal girders from the arch's end posts over the tower.
    for (const x of [-13.4, 0, 13.4]) bar(dark, [x, y(SPRING - 1), archRoad(SPRING) - 3.1], [x, y(281), archRoad(281) - 3.1], 1.7, 0.7, X)
  }
}

// ---- The approaches: twin concrete box girders on arched piers ---------------------

/**
 * Station along the median barrier (metres from mid-span), its x and y, the
 * deck's left and right edges as offsets from it, and the road's height at the
 * left, by the barrier and at the right (NAVD88).
 */
type Row = [number, number, number, number, number, number, number, number]
const SOUTH: Row[] = [
  [-1005.3, 29.32, -1003.43, -15.07, 20.4, 24, 23.65, 23.17], [-991.95, 27.67, -990.18, -15.31, 20.4, 24.63, 24.32, 23.89],
  [-978.6, 25.95, -976.95, -15.54, 20.4, 25.28, 24.99, 24.59], [-965.25, 24, -963.74, -15.53, 20.4, 25.93, 25.66, 25.28],
  [-951.9, 22.05, -950.53, -15.53, 20.4, 26.6, 26.32, 25.95], [-938.55, 20.11, -937.32, -15.52, 20.4, 27.27, 26.99, 26.61],
  [-925.2, 18.17, -924.12, -15.44, 20.4, 27.96, 27.66, 27.26], [-911.85, 16.21, -910.91, -15.33, 20.4, 28.65, 28.33, 27.9],
  [-898.5, 14.26, -897.7, -15.21, 20.4, 29.34, 29, 28.53], [-885.15, 12.32, -884.49, -14.84, 20.4, 30.03, 29.67, 29.16],
  [-871.8, 10.44, -871.28, -14.2, 20.4, 30.71, 30.34, 29.78], [-858.45, 8.63, -858.05, -13.6, 20.4, 31.39, 31.01, 30.41],
  [-845.1, 6.96, -844.81, -13.1, 20.4, 32.08, 31.69, 31.04], [-831.75, 5.45, -831.54, -12.72, 20.4, 32.76, 32.36, 31.67],
  [-818.4, 4.05, -818.27, -12.3, 19.97, 33.17, 32.81, 32.15], [-805.05, 2.91, -804.96, -12.28, 19.91, 33.84, 33.47, 32.84],
  [-791.7, 1.91, -791.65, -12.29, 20.06, 34.51, 34.16, 33.53], [-778.35, 1.04, -778.33, -12.14, 20.17, 35.17, 34.81, 34.18],
  [-765, 0.5, -764.99, -12.13, 20.11, 35.83, 35.47, 34.82], [-751.65, 0.16, -751.65, -12.3, 20.08, 36.5, 36.13, 35.48],
  [-738.3, -0.05, -738.3, -12.31, 19.98, 37.1, 36.78, 36.24], [-724.97, -0.11, -724.97, -12.23, 20.02, 37.66, 37.43, 37.02],
  [-711.65, -0.14, -711.65, -12.28, 20.08, 38.25, 38.08, 37.73], [-698.33, -0.15, -698.32, -12.18, 19.95, 38.84, 38.75, 38.41],
  [-685, -0.16, -685, -12.18, 20.04, 39.44, 39.43, 39.1], [-671.75, -0.16, -671.75, -12.15, 20.03, 40.02, 40.08, 39.78],
  [-658.5, -0.16, -658.5, -12.27, 19.54, 40.63, 40.74, 40.44], [-645.25, -0.16, -645.25, -12.28, 19.06, 41.3, 41.41, 41.09],
  [-632, -0.16, -632, -12.14, 18.48, 41.95, 42.07, 41.78], [-619.62, -0.16, -619.62, -12.16, 17.92, 42.57, 42.7, 42.42],
  [-607.25, -0.16, -607.25, -12.19, 17.56, 43.18, 43.31, 43.01], [-594.88, -0.16, -594.87, -12.25, 17.11, 43.77, 43.92, 43.64],
  [-582.5, -0.16, -582.5, -12.2, 17.07, 44.37, 44.53, 44.3], [-564, -0.16, -564, -12.29, 16.31, 45.33, 45.5, 45.27],
  [-545.5, -0.16, -545.5, -12.13, 16.43, 46.29, 46.44, 46.22], [-527, -0.16, -527, -12.17, 16.41, 47.17, 47.34, 47.12],
  [-508.5, -0.16, -508.5, -12.15, 16.48, 48.09, 48.26, 48.03], [-488, -0.16, -488, -12.21, 16.48, 49.12, 49.28, 49.01],
  [-467.5, -0.15, -467.5, -12.27, 16.59, 50.16, 50.28, 50.01], [-447, -0.15, -447, -12.21, 16.55, 51.14, 51.29, 51.05],
  [-426.5, -0.15, -426.5, -12.21, 16.48, 52.17, 52.34, 52.12], [-405.62, -0.15, -405.62, -12.02, 16.44, 53.24, 53.43, 53.23],
  [-384.75, -0.15, -384.75, -12.13, 16.45, 54.34, 54.52, 54.31], [-363.88, -0.15, -363.87, -12.19, 16.52, 55.33, 55.52, 55.31],
  [-343, -0.15, -343, -12.2, 16.42, 56.38, 56.55, 56.31], [-327.5, -0.15, -327.5, -12.17, 16.43, 57.13, 57.27, 57],
  [-312, -0.15, -312, -12.12, 16.47, 57.87, 57.99, 57.7], [-296.5, -0.15, -296.5, -12.13, 16.42, 58.63, 58.73, 58.46],
  [-281, -0.15, -281, -12.2, 16.47, 59.36, 59.5, 59.28],
]
const NORTH: Row[] = [
  [282, -0.17, 282, -12.2, 16.52, 59.32, 59.48, 59.26], [295, -0.17, 295, -12.22, 16.57, 58.78, 58.88, 58.63],
  [308, -0.17, 308, -12.2, 16.35, 58.13, 58.24, 57.99], [321, -0.17, 321, -12.18, 16.48, 57.46, 57.59, 57.36],
  [334, -0.18, 334, -12.1, 16.95, 56.81, 56.95, 56.72], [353.25, -0.18, 353.25, -12.18, 16.41, 55.87, 56.02, 55.8],
  [372.5, -0.18, 372.5, -12.05, 16.32, 54.95, 55.08, 54.87], [391.75, -0.18, 391.75, -12.15, 16.41, 54, 54.14, 53.92],
  [411, -0.19, 411, -12.23, 16.44, 53.07, 53.23, 53.02], [430.25, -0.19, 430.25, -12.14, 16.45, 52.16, 52.31, 52.1],
  [449.5, -0.19, 449.5, -12.13, 16.44, 51.26, 51.41, 51.19], [468.75, -0.19, 468.75, -12.25, 16.29, 50.28, 50.44, 50.26],
  [488, -0.19, 488, -12.21, 16.4, 49.36, 49.49, 49.3], [505.5, -0.2, 505.5, -12.15, 16.42, 48.54, 48.62, 48.38],
  [523, -0.2, 523, -12.26, 16.35, 47.89, 47.78, 47.46], [540.5, -0.18, 540.5, -12.29, 16.38, 47.21, 46.97, 46.63],
  [558, -0.12, 558, -12.18, 16.43, 46.46, 46.14, 45.74], [577.38, 0.13, 577.37, -12.25, 16.42, 45.55, 45.19, 44.78],
  [596.75, 0.69, 596.74, -12.1, 16.55, 44.61, 44.25, 43.85], [616.12, 1.6, 616.09, -12.14, 16.51, 43.68, 43.32, 42.91],
  [635.5, 2.87, 635.42, -12.26, 16.26, 42.75, 42.38, 41.96], [649.5, 3.81, 649.39, -12.16, 16.5, 42.07, 41.71, 41.27],
  [663.5, 5.08, 663.34, -12.27, 16.45, 41.39, 41.02, 40.59], [677.5, 6.48, 677.26, -12.26, 16.39, 40.72, 40.36, 39.93],
  [691.5, 8, 691.18, -12.2, 16.82, 40.09, 39.69, 39.25], [705.62, 9.68, 705.21, -12.19, 16.48, 39.38, 39, 38.56],
  [719.75, 11.49, 719.21, -12.08, 16.41, 38.71, 38.32, 37.86], [733.88, 13.46, 733.2, -12.14, 16.46, 38, 37.63, 37.2],
  [748, 15.69, 747.15, -12.15, 16.35, 37.29, 36.94, 36.52], [765.5, 18.63, 764.4, -12.32, 16.35, 36.44, 36.09, 35.67],
  [783, 21.75, 781.62, -12.33, 16.43, 35.59, 35.26, 34.86], [800.5, 25.06, 798.8, -12.22, 16.41, 34.71, 34.42, 34.04],
  [818, 28.59, 815.94, -12.18, 16.4, 33.73, 33.54, 33.3], [831, 31.36, 828.65, -12.18, 16.43, 32.97, 32.9, 32.63],
  [844, 34.06, 841.36, -12.2, 16.42, 32.24, 32.26, 32], [857, 36.76, 854.08, -12.2, 16.33, 31.52, 31.62, 31.38],
  [870, 39.43, 866.8, -12.17, 16.33, 30.92, 31.01, 30.77], [886, 42.75, 882.45, -12.19, 16.25, 30.11, 30.24, 30.02],
  [902, 46.07, 898.1, -12.77, 16.36, 29.32, 29.45, 29.23], [918, 49.4, 913.75, -13.29, 16.26, 28.52, 28.66, 28.43],
  [934, 52.71, 929.41, -13.77, 16.43, 27.72, 27.89, 27.63], [948.88, 55.81, 943.95, -14.34, 16.39, 26.99, 27.17, 26.92],
  [963.75, 58.89, 958.51, -14.86, 16.41, 26.27, 26.46, 26.23], [978.62, 61.96, 973.06, -15.22, 16.46, 25.52, 25.72, 25.5],
  [993.5, 65.09, 987.61, -15.24, 16.44, 24.8, 25, 24.76], [1010.12, 68.51, 1003.87, -15.27, 16.4, 24, 24.18, 23.94],
  [1026.75, 71.95, 1020.14, -15.27, 16.39, 23.22, 23.4, 23.13], [1043.38, 75.4, 1036.4, -15.31, 16.42, 22.4, 22.6, 22.34],
  [1060, 78.83, 1052.67, -15.3, 16.75, 21.58, 21.79, 21.54], [1074.25, 81.78, 1066.61, -15.29, 16.33, 20.89, 21.1, 20.87],
  [1088.5, 84.77, 1080.54, -15.29, 16.79, 20.23, 20.43, 20.19], [1102.75, 87.75, 1094.48, -15.34, 17.54, 19.53, 19.72, 19.45],
  [1117, 90.71, 1108.42, -15.37, 18.19, 18.82, 19.01, 18.73], [1131.58, 93.74, 1122.67, -15.21, 18.74, 18.1, 18.29, 18],
  [1146.15, 96.76, 1136.93, -15.34, 19.46, 17.4, 17.58, 17.28], [1160.72, 99.75, 1151.2, -15.26, 20.12, 16.7, 16.89, 16.57],
  [1175.3, 102.69, 1165.47, -15.31, 20.33, 15.99, 16.19, 15.87],
]

/** Piers: the stations of the left and the right column, and the ground under each (NAVD88, the map's terrain). */
type Pier = [number, number, number, number]
const PIERS_S: Pier[] = [
  [-971, -971, 16.19, 16], [-922.2, -922.2, 16.62, 15.28], [-884.5, -884.5, 17.32, 15.57], [-833.9, -826.5, 10.22, 10.08], [-768.4, -751.3, 9.49, 8.95], [-691, -680.4, 9.26, 8.32], [-632, -632, 7.59, 7.11],
  [-582.5, -582.5, 5.35, 4.92], [-508.5, -508.5, 4.75, 4.07], [-426.5, -426.5, 3.42, 3.35], [-343, -343, 1.97, 2],
]
const PIERS_N: Pier[] = [
  [334, 334, 2.33, 2.28], [411, 411, 2.17, 2.33], [488, 488, 2.25, 2.41], [558, 558, 2.03, 2.12], [635.5, 635.5, 2.25, 2.43], [691.5, 691.5, 2.78, 2.88], [748, 748, 4, 4],
  [818, 818, 6.29, 5.85], [870, 870, 5.98, 5.89], [925.5, 925.5, 6.56, 6.38], [994, 994, 6.73, 7.19], [1060, 1060, 5.82, 6.25], [1123.7, 1123.7, 5.47, 5.45],
]
const GAP = 0.35                 // half the slot between the two boxes

class Approach {
  constructor(readonly rows: Row[], readonly piers: Pier[]) {}
  private find(s: number) { const R = this.rows; let i = 0; while (i < R.length - 2 && R[i + 1][0] < s) i++; return { i, u: (s - R[i][0]) / (R[i + 1][0] - R[i][0]) } }
  value(s: number, c: number) { const { i, u } = this.find(s), R = this.rows; return R[i][c] + (R[i + 1][c] - R[i][c]) * u }
  along(s: number): V3 {
    const R = this.rows, { i, u } = this.find(s)
    const d = (j: number) => { const a = R[Math.max(j - 1, 0)], b = R[Math.min(j + 1, R.length - 1)]; return unit([b[1] - a[1], b[2] - a[2], 0]) }
    const [a, b] = [d(i), d(i + 1)]
    return unit([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 0])
  }
  /** The road's height at an offset from the barrier. */
  road(s: number, t: number) {
    const [l, r, zl, zm, zr] = [3, 4, 5, 6, 7].map((c) => this.value(s, c))
    return W + (t < 0 ? zm + ((zl - zm) * t) / l : zm + ((zr - zm) * t) / r)
  }
  at(s: number, t: number, z: number, along = 0): V3 {
    const a = this.along(s)
    return [this.value(s, 1) + a[1] * t + a[0] * along, this.value(s, 2) - a[0] * t + a[1] * along, z]
  }
  /** Depth of the boxes: 14 ft over the piers of the long spans, 10 ft between and elsewhere. */
  depth(s: number, box = 0) {
    const P = [this.rows[0][0], ...this.piers.map((p) => p[box]), this.rows[this.rows.length - 1][0]]
    let i = 0
    while (i < P.length - 2 && P[i + 1] < s) i++
    const span = P[i + 1] - P[i], d = Math.min(s - P[i], P[i + 1] - s), near = s - P[i] < span / 2 ? i : i + 1
    const longest = Math.max(near > 0 ? P[near] - P[near - 1] : 0, near < P.length - 1 ? P[near + 1] - P[near] : 0)
    return near === 0 || near === P.length - 1 || longest < 69 ? 3.05 : 3.05 + 1.22 * Math.max(0, 1 - d / (span * 0.36))
  }
  /**
   * Stations to draw: every row in the detail model, enough of them to hold the
   * line in the low one, and with either the piers and middles of the haunched spans.
   */
  cut(detail: boolean) {
    const R = this.rows, extra: number[] = []
    for (const box of [0, 1]) {
      const P = [R[0][0], ...this.piers.map((p) => p[box]), R[R.length - 1][0]]
      for (let i = 0; i + 1 < P.length; i++) if (P[i + 1] - P[i] > 69) {
        extra.push(P[i], P[i + 1])
        for (const u of detail ? [0.36, 0.64] : [0.5]) extra.push(P[i] + (P[i + 1] - P[i]) * u)
      }
    }
    const keep = (a: number, b: number): number[] => {
      let worst = 0, k = -1
      for (let i = a + 1; i < b; i++) {
        const u = (R[i][0] - R[a][0]) / (R[b][0] - R[a][0]), e = (c: number) => Math.abs(R[i][c] - R[a][c] - (R[b][c] - R[a][c]) * u)
        const off = Math.max(e(1), e(2), e(4) * 0.6, e(6) * 2.9, e(5) * 2.9)
        if (off > worst) { worst = off; k = i }
      }
      return worst > 1 ? [...keep(a, k), ...keep(k, b)] : [a]
    }
    const base = detail ? R.map((r) => r[0]) : [...keep(0, R.length - 1), R.length - 1].map((i) => R[i][0])
    // A station of the line close by one of the piers' is left out for it.
    const out = [...new Set(extra)].filter((s, i, a) => !a.slice(0, i).some((t) => Math.abs(t - s) < 3))
    return [...base.filter((s, i) => i === 0 || i === base.length - 1 || !out.some((t) => Math.abs(t - s) < (detail ? 2.5 : 20))), ...out].sort((a, b) => a - b).filter((s, i, a) => !i || s - a[i - 1] > 0.01)
  }
}

function approach(k: Kit, v: Approach) {
  const { stone, path, steel, lamp, detail } = k, ss = v.cut(detail)
  const L = (s: number) => v.value(s, 3), R = (s: number) => v.value(s, 4)
  const walk = (s: number) => R(s) - 4.4
  type F = (s: number) => number
  const sheet = (p: Part, t0: F, z0: F, t1: F, z1: F, n: (s: number) => V3) => {
    for (let i = 0; i + 1 < ss.length; i++) {
      const [a, b] = [ss[i], ss[i + 1]], q = (s: number, t: F, z: F) => v.at(s, t(s), v.road(s, t(s)) + z(s))
      poly(p, [q(a, t0, z0), q(a, t1, z1), q(b, t1, z1), q(b, t0, z0)], n((a + b) / 2))
    }
  }
  const side = (d: number) => (s: number): V3 => { const a = v.along(s); return [a[1] * d, -a[0] * d, 0] }
  const c = (z: number): F => () => z
  // The slabs under the roadways, and the walkway.
  sheet(stone, L, c(-0.3), c(-GAP), c(-0.3), () => UP)
  sheet(stone, c(GAP), c(-0.3), walk, c(-0.3), () => UP)
  sheet(path, walk, c(0.02), (s) => R(s) - 0.3, c(0.02), () => UP)
  // Each box: its wings, sloping webs and bottom.
  for (const [box, [a, b]] of ([[L, c(-GAP)], [c(GAP), R]] as [F, F][]).entries()) {
    const mid: F = (s) => (a(s) + b(s)) / 2, w: F = (s) => b(s) - a(s)
    const web = (d: number): F => (s) => mid(s) + d * w(s) * 0.29, foot = (d: number): F => (s) => mid(s) + d * w(s) * 0.235
    const down: F = (s) => -v.depth(s, box)
    if (!detail) {
      // Wing and web as one slope.
      const n = (d: number) => (s: number) => add(side(d)(s), [0, 0, -1])
      sheet(stone, a, c(-0.65), foot(-1), down, n(-1)); sheet(stone, foot(1), down, b, c(-0.65), n(1)); sheet(stone, foot(-1), down, foot(1), down, () => DOWN)
      continue
    }
    sheet(stone, a, c(-0.65), web(-1), c(-1), () => DOWN)
    sheet(stone, web(1), c(-1), b, c(-0.65), () => DOWN)
    sheet(stone, web(-1), c(-1), foot(-1), down, side(-1))
    sheet(stone, web(1), c(-1), foot(1), down, side(1))
    sheet(stone, foot(-1), down, foot(1), down, () => DOWN)
  }
  // Fascias and parapets.
  for (const [e, d, h] of [[L, -1, 1.1], [R, 1, 0.6]] as [F, number, number][]) {
    const inner: F = (s) => e(s) - d * 0.4
    sheet(stone, e, c(-0.65), e, c(h), side(d))
    if (detail) { sheet(stone, e, c(h), inner, c(h), () => UP); sheet(stone, inner, c(-0.3), inner, c(h), side(-d)) }
  }
  if (detail) for (const d of [-1, 1]) sheet(stone, c(d * GAP), c(-0.65), c(d * GAP), c(-0.3), side(-d))
  barrier(stone, ss.map((s) => (t: number, z: number) => v.at(s, t, v.road(s, 0) + z)), 0.8, detail)
  barrier(stone, ss.map((s) => (t: number, z: number) => v.at(s, walk(s) - 0.25 + t, v.road(s, walk(s)) + z)), 0.45, detail)

  for (const [sl, sr, gl, gr] of v.piers) {
    if (sl === sr) pier(k, v, sl, [gl, gr])
    else { pier(k, v, sl, [gl, gr], 0); pier(k, v, sr, [gl, gr], 1) }
  }
  // Abutments.
  for (const s of [v.rows[0][0], v.rows[v.rows.length - 1][0]]) {
    if (Math.abs(s) < 300) continue
    const g = (s < 0 ? 15.9 : 6.5) + W, out = Math.sign(s), q = (t: number, z: number, a: number) => v.at(s, t, z, a)
    const [l, r] = [L(s), R(s)], top = (t: number) => v.road(s, t) - 0.35, n = mul(v.along(s), -out)
    poly(stone, [q(l, g, -out), q(r, g, -out), q(r, top(r), -out), q(0, top(0), -out), q(l, top(l), -out)], n)
    for (const [t, d] of [[l, -1], [r, 1]]) poly(stone, [q(t, g, -out), q(t, g, 0), q(t, top(t), 0), q(t, top(t), -out)], side(d)(s))
    poly(stone, [q(l, g, 0), q(r, g, 0), q(r, top(r), 0), q(0, top(0), 0), q(l, top(l), 0)], mul(n, -1))
  }

  // Sign gantries, bolted to the piers they stand beside.
  for (const s of GANTRIES.filter((g) => (g < 0) === (v.rows[0][0] < 0))) {
    const [l, r] = [L(s) - 0.9, R(s) + 0.9], z = v.road(s, 0) + 7.4, n: V3 = v.along(s)
    for (const [t, d] of [[l, 1], [r, -1]]) {
      bar(steel, v.at(s, t, v.road(s, 0) - v.depth(s) - 1.2), v.at(s, t, z + 2.4), 0.6, 0.6, n)
      if (detail) bar(k.dark, v.at(s, t - d * 0.3, v.road(s, 0) - v.depth(s) - 1.4), v.at(s, t + d * 5, v.road(s, 0) - v.depth(s) - 1.4), 1, 1, n)
    }
    if (!detail) { plate(steel, v.at(s, l, z + 1.2), v.at(s, r, z + 1.2), 1.7, n); continue }
    for (const a of [-0.8, 0.8]) for (const h of [0, 2.2]) bar(steel, v.at(s, l, z + h, a), v.at(s, r, z + h, a), 0.28, 0.28, UP)
    const ts = stations(l, r, 2.6)
    ts.forEach((t, i) => { if (i) for (const a of [-0.8, 0.8]) bar(steel, v.at(s, ts[i - 1], z + (i % 2 ? 0 : 2.2), a), v.at(s, t, z + (i % 2 ? 2.2 : 0), a), 0.18, 0.18, n) })
  }

  if (!detail) return
  // The walkway's railing: a low one on the barrier's side, a tall fence outside.
  const S0 = v.rows[0][0], S1 = v.rows[v.rows.length - 1][0]
  for (const h of [1.25, 2.6]) for (let i = 0; i + 1 < ss.length; i++) {
    const q = (s: number) => v.at(s, R(s) - 0.2, v.road(s, R(s)) + h)
    bar(steel, q(ss[i]), q(ss[i + 1]), 0.15, 0.15, UP)
  }
  for (const s of stations(S0, S1, 5)) plate(steel, v.at(s, R(s) - 0.2, v.road(s, R(s)) + 0.55), v.at(s, R(s) - 0.2, v.road(s, R(s)) + 2.65), 0.15, side(1)(s))
  for (const s of stations(S0 + 24, S1 - 24, 52)) for (const [t, d] of [[L(s) + 0.2, 1], [walk(s) - 0.25, -1]]) lampPost(steel, lamp, (a, z) => v.at(s, t + d * a, v.road(s, t) + z), v.along(s))
}

/** A lamp on its pole, reaching over the road. */
export function lampPost(steel: Part, lamp: Part, at: (a: number, z: number) => V3, n: V3) {
  bar(steel, at(0, 1), at(0, 10.1), 0.24, 0.24, n)
  bar(steel, at(0, 10), at(1.9, 10.1), 0.16, 0.24, n)
  bead(lamp, at(1.7, 9.85), 0.4, true)
}

/** Sign gantries over the approaches: lidar, and the southernmost from the 2020 orthophoto. */
const GANTRIES = [-883, -582.4, -342.6, 334.3, 692, 1060.3]
/** Inside these the two columns of a pier are joined by an arched cap; the outer, wider spans stand on single ones. */
const JOINED = [-660, 950]

/** A pier: a column with a flared head under each box, joined over a round arch where the bridge is at its usual width. */
function pier(k: Kit, v: Approach, s: number, ground: [number, number], only?: 0 | 1) {
  const p = k.stone, th = 1.35, half = 2.05, joined = only === undefined && s > JOINED[0] && s < JOINED[1], n = v.along(s)
  const cs = [(v.value(s, 3) - GAP) / 2, (v.value(s, 4) + GAP) / 2], own = cs.filter((_, i) => only === undefined || i === only), top = Math.min(...own.map((t) => v.road(s, t))) - v.depth(s, only ?? 0) - 0.15
  const right: V3 = [n[1], -n[0], 0]
  const Q = (t: number, z: number, d: number) => v.at(s, t, z, d * th)
  /** A flat outline in the pier's plane, front and back, and the edges between them that show. */
  const extrude = (pts: [number, number][], skip: number[]) => {
    const mt = pts.reduce((a, q) => a + q[0], 0) / pts.length, mz = pts.reduce((a, q) => a + q[1], 0) / pts.length
    pts.forEach(([t, z], i) => {
      if (skip.includes(i)) return
      const [t2, z2] = pts[(i + 1) % pts.length]
      // Out of the outline, which runs clockwise seen from behind.
      let [a, b] = [z2 - z, t - t2]
      if (a * ((t + t2) / 2 - mt) + b * ((z + z2) / 2 - mz) < 0) [a, b] = [-a, -b]
      poly(p, [Q(t, z, -1), Q(t2, z2, -1), Q(t2, z2, 1), Q(t, z, 1)], add(mul(right, a), [0, 0, b]))
    })
  }
  const face = (pts: [number, number][]) => { for (const d of [-1, 1]) poly(p, pts.map(([t, z]) => Q(t, z, d)), mul(n, d)) }
  const headH = 1.15
  cs.forEach((t, i) => {
    if (only !== undefined && i !== only) return
    if (process.env.DUMP) console.log('COL', only === undefined ? s : `${s}`, i, ...v.at(s, t, 0).slice(0, 2).map((q) => q.toFixed(2)))
    const out = i ? 1 : -1, g = ground[i] + W, r = joined ? Math.abs(cs[1 - i] - t) / 2 - half : 1.9, rise = joined ? r : 1.9
    const z1 = top - headH, z0 = z1 - rise
    // The shaft.
    face([[t - half, g], [t + half, g], [t + half, z0], [t - half, z0]])
    for (const e of [-1, 1]) poly(p, [Q(t + e * half, g, -1), Q(t + e * half, g, 1), Q(t + e * half, z0, 1), Q(t + e * half, z0, -1)], mul(right, e))
    // The head: a small flare outside; inside, the same or half the arch.
    for (const e of [-1, 1]) {
      const inside = e !== out, seg = k.detail ? (inside && joined ? 5 : 4) : inside && joined ? 3 : 1, [w, h] = inside ? [r, rise] : [1.6, 1.9], zb = z1 - h
      const arc = Array.from({ length: seg + 1 }, (_, j) => { const a = (Math.PI / 2) * (j / seg); return [t + e * (half + w * (1 - Math.cos(a))), zb + h * Math.sin(a)] as [number, number] })
      for (let j = 0; j < seg; j++) {
        const [a, b] = [arc[j], arc[j + 1]]
        face([a, [t + e * half, a[1]], [t + e * half, b[1]], b])
        poly(p, [Q(a[0], a[1], -1), Q(b[0], b[1], -1), Q(b[0], b[1], 1), Q(a[0], a[1], 1)], add(mul(right, e * 0.6 * (b[1] - a[1])), [0, 0, -Math.abs(b[0] - a[0]) - 0.01]))
      }
      if (zb > z0 + 0.01) { face([[t, z0], [t + e * half, z0], [t + e * half, zb], [t, zb]]); poly(p, [Q(t + e * half, z0, -1), Q(t + e * half, z0, 1), Q(t + e * half, zb, 1), Q(t + e * half, zb, -1)], mul(right, e)) }
      face([[t, zb], [t + e * half, zb], [t + e * half, z1], [t, z1]])
    }
    if (k.detail) for (const e of [-1, 1]) {
      // The grooves down the column's faces, as on the 1931 piers.
      for (const d of [-1, 1]) poly(p, [Q(t + e * 1.35 - 0.12, g + 3, d * 1.05), Q(t + e * 1.35 + 0.12, g + 3, d * 1.05), Q(t + e * 1.35 + 0.12, z0 + 1, d * 1.05), Q(t + e * 1.35 - 0.12, z0 + 1, d * 1.05)], mul(n, d))
    }
  })
  const tall = top - ground[0] - W
  if (joined && tall > 35) {
    // The tall piers have a second arch partway up: lidar catches its top at about 0.6 of the height.
    const z1 = ground[0] + W + tall * 0.59, [a, b] = [cs[0] + half, cs[1] - half], m = (a + b) / 2, rr = (b - a) / 2, zc = z1 - 1.2 - rr, seg = k.detail ? 6 : 2
    const arc = Array.from({ length: 2 * seg + 1 }, (_, j) => { const u = Math.PI * (1 - j / (2 * seg)); return [m + rr * Math.cos(u), zc + rr * Math.sin(u)] as [number, number] })
    for (let j = 0; j < 2 * seg; j++) {
      const [q0, q1] = [arc[j], arc[j + 1]]
      face([q0, q1, [q1[0], z1], [q0[0], z1]])
      poly(p, [Q(q0[0], q0[1], -1), Q(q1[0], q1[1], -1), Q(q1[0], q1[1], 1), Q(q0[0], q0[1], 1)], add(mul(right, m - (q0[0] + q1[0]) / 2), [0, 0, -1]))
    }
    poly(p, [Q(a, z1, -1), Q(b, z1, -1), Q(b, z1, 1), Q(a, z1, 1)], UP)
  }
  const w = half + 1.6
  if (joined) extrude([[cs[0] - w, top - headH], [cs[1] + w, top - headH], [cs[1] + w, top], [cs[0] - w, top]], [0])
  else for (const t of own) extrude([[t - half - 1.9, top - headH], [t + half + 1.9, top - headH], [t + half + 1.9, top], [t - half - 1.9, top]], [0])
  if (joined) face([[cs[0] - w, top - headH], [cs[1] + w, top - headH], [cs[1] + w, top], [cs[0] - w, top]])
  else for (const t of own) face([[t - half - 1.9, top - headH], [t + half + 1.9, top - headH], [t + half + 1.9, top], [t - half - 1.9, top]])
}

if (import.meta.main) for (const detail of [false, true]) {
  const k: Kit = { steel: new Part(), dark: new Part(), stone: new Part(), path: new Part(), lamp: new Part(), detail }
  arch(k); archDeck(k); towers(k)
  approach(k, new Approach(SOUTH, PIERS_S)); approach(k, new Approach(NORTH, PIERS_N))
  if (detail) for (const y of stations(-260, 260, 52)) for (const [x, d] of [[-9.9, 1], [9.7, -1]]) lampPost(k.steel, k.lamp, (a, z) => [x + d * a, y, archRoad(y) + z], [0, 1, 0])
  if (process.env.COUNT) console.log(Object.entries(k).filter(([, p]) => p instanceof Part).map(([n, p]) => `${n} ${(p as Part).triangles}`).join(', '))
  await save('nyc-bayonne-bridge', 'Bayonne Bridge', [
    { part: k.steel, material: { ...finish('bayonne-steel', 0xb4bcc0, 0.7), doubleSided: true } },
    { part: k.dark, material: { ...finish('floor-steel', 0x6c7780, 0.7), doubleSided: true } },
    { part: k.stone, material: { ...finish('concrete', 0xd2ccc0), doubleSided: !detail } },
    { part: k.path, material: { name: 'path', color: 0xd9d4c8, roughness: 0.9 } },
    ...(detail ? [{ part: k.lamp, material: { name: 'lamp', color: 0xc3c8cb, roughness: 0.7 } }] : []),
  ], detail, { frame: 'Y up, -Z north, +X east, metres; origin at mid-span, on the water', bearing: 17.284, elevation: 0 })
}
