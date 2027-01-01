/**
 * Harlem River Lift Bridge, or Park Avenue Bridge (New York Central Railroad, opened 1956) - procedural, CC0-1.0, no
 * textures. Low and detail models.
 * bun generators/nyc-park-avenue-lift-bridge.ts
 *
 * The whole of its OSM outline as one placement: two lift spans side by side with two tracks each, their two double
 * towers and piers, and the approach decks behind the towers to the skewed ends of the outline, where the Park Avenue
 * Viaduct goes on in Manhattan and two more viaducts in the Bronx. It is a railway, so the model draws the tracks,
 * floor and walks.
 *
 * The spans are drawn DOWN, where they rest: this carries Metro-North's Hudson, Harlem and New Haven lines, and the
 * bridge opens only on four hours' notice and never in the rush hours
 * (https://en.wikipedia.org/wiki/Harlem_River_Lift_Bridge). They were down when the lidar was flown and in every photo
 * below.
 *
 * What makes it itself: two square towers of crossed steel, each a pair joined under one plated machinery house with
 * round hoods over the river; tan counterweights hung up inside them, a tan shaft up the back; low arched trusses
 * between; faded grey-blue paint against rust-brown viaducts.
 *
 * Frame: x across (+x downstream, south-east), y along it towards the Bronx, z up, metres; origin midway between the
 * towers, on the water. Bearing 62.95, the line of the four top chords in the lidar, in the map's own mercator frame.
 * The anchor is moved 0.33 m upstream of the lidar's middle, so that the tracks fall on OSM's.
 *
 * Heights: z = NAVD88 + 1.55 (`nav`), the river as the map lays it. Rails at 10.2 to 10.4 NAVD88 (lidar), level within
 * 0.1 m.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): trusses 11.82 and 1.72 m either side of the
 * middle; panels of 10.4 m, which makes the span 104 m; the top chord at each panel point; the towers' faces, their
 * levels at 21.1, 33.2, 45.3 and 57.5; the houses' plan and roofs, 67.1; hoods, 57.5 to 65; the control house's roof,
 * 28.7; the signal bridge; piers' plans and tops, 2.5 and 6.4. Published (the same article): spans 340 ft (103.6 m),
 * 25 ft clear closed, 135 ft open. Scaled from photos: members, counterweights, the shaft, windows, the control
 * house's floor, girders, the guards. From the aerial (USGS NAIP): the timber fenders' lines.
 *
 * OSM: outline way/576006513; piers way/1016647983 to 1016647986, lift piers way/834043279 and 834043283; the Oak
 * Point Link, way/46624266, which runs clear under the Bronx end.
 *
 * Night: no open photo shows it. Its windows light up; nothing is floodlit.
 *
 * Left out: the cable slung between the towers and its three marker balls, power conduits, ladders, the lattice inside
 * the members (drawn solid), signals' lamps. Doubts: the fenders are being rebuilt in the 2026 photo; the Manhattan
 * one is drawn as the stub seen there, the upstream one in the Bronx, which no recent photo shows, at the aerial's
 * length. The control house's far sides, and the bent on the Manhattan quay, are seen in one photo each.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence:
 * - "Park Avenue Bridge NY1.jpg", Acroterion, CC BY-SA 4.0 (2017-07-21): the downstream flank: colours, the control
 *   house, the shafts;
 * - "M8s on Park Avenue lift bridge, July 2014.JPG", Pi.1415926535, CC BY-SA 3.0 (12 July 2014): the Manhattan tower
 *   and its landward face, the approach, the signal bridge;
 * - "Park Avenue Bridge tower NY1.jpg", Acroterion, CC BY-SA 4.0 (2017-07-21): the Bronx tower: hoods, galleries,
 *   ropes, counterweights, piers;
 * - "Harlem River Lift bridge.jpg", Sashimi-b, CC BY-SA 4.0 (2026-05-21): the bridge as it is now: the repaired piers
 *   and new guards;
 * - "Park Avenue Bridge 20160917-jag9889.jpg", Jag9889, CC BY-SA 4.0 (2016-09-17): the whole bridge from a boat;
 * - "NYC Park Avenue Railroad Bridge.jpg", Arnoldius, CC BY-SA 3.0 (2008-04-02): from upstream, the blue deeper than
 *   now: the control house, the bent;
 * - "Interior of the Harlem River Lift Bridge, July 2019.JPG", Pi.1415926535, CC BY-SA 4.0 (31 July 2019): the tracks,
 *   walks and sway frames inside a span.
 * No look-only source was used.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, type Swatch } from './palette'
import { piecewise, rod, stations, strip } from './bridge-kit'
import { beam, countParts } from './nyc-manhattan-bridge'
import { block, poly, solid } from './nyc-triborough-bridge'

const ID = 'nyc-park-avenue-lift-bridge'
type P2 = [number, number]
const NAV = 1.55, nav = (h: number) => h + NAV
const X1: V3 = [1, 0, 0], Y1: V3 = [0, 1, 0], Z1: V3 = [0, 0, 1]
type Name = 'steel' | 'tan' | 'rust' | 'stone' | 'timber' | 'window'
type Kit = Record<Name, Part> & { detail: boolean }

// ---- Measured -------------------------------------------------------------------------------------------------

const PANEL = 10.4, OUTER = 11.82, INNER = 1.72
/** The top chord's top at each panel point from the middle out, NAVD88. */
const CHORD = [26, 25.64, 25.27, 24.18, 23.1, 21.65]
const top = (i: number) => nav(CHORD[Math.abs(i)]) - 0.4
const LOW = nav(8.75), DECK = nav(10.25), RAIL = 0.2
/** The legs, the machinery house and the piers, by their distance from mid-river. */
const FRONT = 53.9, BACK = 65.9, HOUSE0 = 53.25, HOUSE1 = 66.4
/** Levels of the towers' level struts; the crosses meet halfway between them. */
const LEVELS = [9.4, 21.1, 33.2, 45.3, 57.5]
const TRACKS = [4.7, 8.8]
/** The tracks swing aside where they leave the outline in Manhattan. */
const aside = piecewise([[-92, 0.75], [-78, 0.1], [-70, 0], [80, 0]])
/** Where the outline ends, on the skew, for a line x across the bridge. */
const endM = piecewise([[-12.2, -77.2], [11.9, -90.7]]), endB = piecewise([[-12.2, 79.1], [1.9, 73.5], [10.8, 69.9]])

/** A member: a strip facing `n` in the low model, a bar in the detail one. */
function bar(k: Kit, a: V3, b: V3, w: number, n: V3, d = w * 0.8, p = k.steel) {
  if (k.detail) beam(p, a, b, w, d, n)
  else strip(p, a, b, w * 1.2, n)
}
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, ends: [boolean, boolean] = [true, true]) => {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  solid(p, r(z0), r(z1), ends)
}

// ---- The two lift spans -----------------------------------------------------------------------------------------

function span(k: Kit, e: number) {
  const det = k.detail, xs = [e * INNER, e * OUTER]
  for (const x of xs) {
    const at = (i: number, up: boolean): V3 => [x, i * PANEL, up ? top(i) : LOW]
    for (let i = -5; i < 5; i++) {
      beam(k.steel, at(i, true), at(i + 1, true), 0.8, 0.62, X1)
      // Apexes at the ends of the inclined posts and every second panel point from there.
      const up = i % 2 === 0
      bar(k, at(i, up), at(i + 1, !up), Math.abs(i + 0.5) > 4 ? 0.95 : 0.78, X1, 0.55)
    }
    beam(k.steel, at(-5, false), at(5, false), 0.95, 0.62, X1)
    for (let i = -5; i <= 5; i++) {
      bar(k, at(i, true), at(i, false), Math.abs(i) === 5 ? 0.8 : 0.52, X1, 0.5)
      if (det) for (const [z, h] of [[top(i) - 0.45, 1], [LOW + 0.5, -1]]) if (Math.abs(i) < 5 && (h > 0) === (i % 2 === 0)) // the gusset plates
        poly(k.steel, ([[-1.05, 0.5], [1.05, 0.5], [0.75, -0.75], [-0.75, -0.75]] as P2[]).map(([y, z1]) => [x + Math.sign(x) * (Math.abs(x) > 5 ? 0.34 : -0.34), i * PANEL + y, z + z1 * h] as V3), [Math.abs(x) > 5 ? x : -x, 0, 0])
    }
  }
  // Struts, sway frames and the crosses between the top chords.
  const [a, b] = xs, m = (a + b) / 2, sway = nav(17.9)
  for (let i = -5; i <= 5; i++) {
    const y = i * PANEL, t = top(i)
    if (Math.abs(i) === 5) { // the girder that the ropes lift by
      box(k.steel, Math.min(a, b), Math.max(a, b), y - 0.45, y + 0.45, nav(19.3), nav(21.2)); bar(k, [a, y, sway], [b, y, sway], 0.6, det ? Z1 : Y1); continue
    }
    bar(k, [a, y, t], [b, y, t], 0.5, Z1, 0.5)
    bar(k, [a, y, sway], [b, y, sway], 0.45, det ? Z1 : Y1, 0.4)
    if (det) for (const s of [-1, 1]) { beam(k.steel, [m, y, sway + 0.2], [m + s * 5.05, y, t - 0.2], 0.28, 0.24, Y1); beam(k.steel, [m, y, t - 0.2], [m + s * 5.05, y, sway + 0.2], 0.28, 0.24, Y1) }
    else for (const s of [-1, 1]) strip(k.steel, [m, y, t], [m + s * 5.05, y, sway], 0.32, Y1)
  }
  for (let i = -5; i < 5; i++) for (const s of [-1, 1]) bar(k, [m - s * 5.05, i * PANEL, top(i)], [m + s * 5.05, (i + 1) * PANEL, top(i + 1)], 0.32, Z1, 0.28)
  floor(k, e, -52, 52)
  // The floor beams and stringers.
  for (const i of stations(-5, 5, 1)) box(k.timber, Math.min(a, b), Math.max(a, b), i * PANEL - 0.25, i * PANEL + 0.25, nav(8.5), nav(9.7), [true, false])
  if (det) for (const t of TRACKS) for (const o of [-0.9, 0.9]) box(k.timber, e * t + o - 0.2, e * t + o + 0.2, -52, 52, nav(8.9), nav(9.8), [true, false])
  if (det) for (const x of xs) { // the handrail along the top chord
    const out = x + (Math.abs(x) > 5 ? e : -e) * 0.25
    for (let i = -5; i < 5; i++) for (const h of [0.55, 1.1]) strip(k.steel, [out, i * PANEL, top(i) + 0.3 + h], [out, (i + 1) * PANEL, top(i + 1) + 0.3 + h], 0.09, X1)
    for (let j = -20; j <= 20; j++) { const i = Math.min(4, Math.floor(j / 4)), z = top(i) + (top(i + 1) - top(i)) * (j / 4 - i); strip(k.steel, [out, (j * PANEL) / 4, z + 0.3], [out, (j * PANEL) / 4, z + 1.4], 0.09, X1) }
  }
}

/** The open floor of ties with its two tracks and the walks beside them, over y0..y1. */
function floor(k: Kit, e: number, y0: number, y1: number, skewed = false) {
  const ys = stations(y0, y1, skewed ? 7 : 200), X = (x: number, y: number) => e * x + (skewed ? aside(y) : 0)
  // On the skewed ends each line stops where the outline does.
  const lines = (x: number) => {
    const at = X(x, 0), end = y0 < -66 ? endM(at) : y1 > 66 ? endB(at) : 0
    return ys.map((y) => (end < 0 ? y1 + ((y - y1) * (end - y1)) / (y0 - y1) : end > 0 ? y0 + ((y - y0) * (end - y0)) / (y1 - y0) : y))
  }
  const sheet = (p: Part, xa: number, xb: number, za: number, zb: number, n: V3) => {
    const [A, B] = [lines(xa), lines(xb)]
    for (let i = 0; i + 1 < A.length; i++) poly(p, [[X(xa, A[i]), A[i], za], [X(xa, A[i + 1]), A[i + 1], za], [X(xb, B[i + 1]), B[i + 1], zb], [X(xb, B[i]), B[i], zb]], n)
  }
  sheet(k.timber, 2.6, 10.9, DECK, DECK, Z1); sheet(k.timber, 2.6, 10.9, DECK - 0.5, DECK - 0.5, [0, 0, -1])
  for (const [x, d] of [[2.6, -1], [10.9, 1]]) sheet(k.timber, x, x, DECK, DECK - 0.5, [e * d, 0, 0])
  sheet(k.tan, 2.6, 3.35, DECK + 0.05, DECK + 0.05, Z1); sheet(k.tan, 10.15, 10.9, DECK + 0.05, DECK + 0.05, Z1)
  for (const t of TRACKS) {
    for (const g of [-0.76, 0.76]) {
      const w = k.detail ? 0.08 : 0.13
      sheet(k.rust, t + g - w, t + g + w, DECK + RAIL, DECK + RAIL, Z1)
      if (k.detail) for (const s of [-1, 1]) sheet(k.rust, t + g + s * w, t + g + s * w, DECK, DECK + RAIL, [s * e, 0, 0])
    }
    if (k.detail) sheet(k.timber, t + (t < 6 ? 1.55 : -1.55) - 0.1, t + (t < 6 ? 1.55 : -1.55) + 0.1, DECK + 0.35, DECK + 0.35, Z1) // the third rails
  }
  if (!k.detail) return
  for (const x of [2.6, 10.9]) {
    for (const h of [0.55, 1.1]) sheet(k.tan, x, x, DECK + h, DECK + h - 0.1, X1)
    const l = lines(x), [a, b] = [l[0], l[l.length - 1]]
    for (const y of stations(a, b, 2.6)) strip(k.tan, [X(x, y), y, DECK], [X(x, y), y, DECK + 1.1], 0.1, X1)
  }
}

// ---- The towers -------------------------------------------------------------------------------------------------

/** `s` is -1 in Manhattan. `a` runs away from the river. */
function tower(k: Kit, s: number) {
  const det = k.detail, at = (x: number, a: number, z: number): V3 => [x, s * a, nav(z)]
  const slab = (p: Part, x0: number, x1: number, a0: number, a1: number, z0: number, z1: number, ends: [boolean, boolean] = [true, true]) => box(p, x0, x1, Math.min(s * a0, s * a1), Math.max(s * a0, s * a1), nav(z0), nav(z1), ends)
  const xs = [-OUTER, -INNER, INNER, OUTER]
  for (const x of xs) for (const a of [FRONT, BACK]) {
    slab(k.steel, x - 0.42, x + 0.42, a - 0.5, a + 0.5, 7.2, 57.6, [false, false])
    slab(k.stone, x - 0.8, x + 0.8, a - 0.9, a + 0.9, 6.4, 7.2)
  }
  // The faces along the bridge, outside and in between, crossed in four stages with a half strut at the middle of each.
  const m = (FRONT + BACK) / 2, h = (BACK - FRONT) / 2
  for (const x of det ? xs : [-OUTER, OUTER]) {
    for (let i = 0; i < 4; i++) {
      const [z0, z1] = [LEVELS[i], LEVELS[i + 1]]
      for (const e of [-1, 1]) bar(k, at(x, m - e * h, z0 + 0.3), at(x, m + e * h, z1 - 0.3), 0.55, X1, 0.42)
      bar(k, at(x, m - h, z1), at(x, m + h, z1), 0.6, X1, 0.5)
      if (i) bar(k, at(x, m - h, (z0 + z1) / 2), at(x, m, (z0 + z1) / 2), 0.45, X1, 0.4)
      if (det && Math.abs(x) > 5) poly(k.steel, ([[-1, 0], [0, -1.1], [1, 0], [0, 1.1]] as P2[]).map(([u, v]) => at(x + Math.sign(x) * 0.25, m + u, (z0 + z1) / 2 + v)), [x, 0, 0])
    }
  }
  // The faces across it: a cross in each half over a portal.
  for (const a of [FRONT, BACK]) for (const e of [-1, 1]) {
    const [u, v] = [e * INNER, e * OUTER], c = (u + v) / 2
    for (let i = 1; i < 4; i++) {
      const [z0, z1] = [LEVELS[i], LEVELS[i + 1]]
      for (const [p, q] of [[u, v], [v, u]]) bar(k, at(p, a, z0 + 0.3), at(q, a, z1 - 0.3), 0.52, Y1, 0.42)
      bar(k, at(u, a, z0), at(v, a, z0), 0.6, Y1, 0.5)
      if (det || i < 3) bar(k, at(u, a, (z0 + z1) / 2), at(v, a, (z0 + z1) / 2), 0.4, Y1, 0.36)
    }
    bar(k, at(u, a, 17.8), at(v, a, 17.8), 0.6, Y1, 0.5)
    for (const d of [-1, 1]) bar(k, at(c, a, 21), at(c + d * 5.05, a, 17.8), 0.4, Y1, 0.36)
    for (const d of [-1, 1]) bar(k, at(c + d * 5.05, a, 15.6), at(c + d * 2.9, a, 17.7), 0.4, Y1, 0.36)
    slab(k.steel, Math.min(u, v), Math.max(u, v), a - 0.35, a + 0.35, 8.4, 9.6)
  }
  for (const a of [FRONT, BACK]) for (const z of LEVELS.slice(1, 4)) bar(k, at(-INNER, a, z), at(INNER, a, z), 0.6, Y1, 0.4)
  // The counterweights, up under the house while the spans are down.
  for (const e of [-1, 1]) {
    const c = e * (INNER + OUTER) / 2, r = (g: number, z: number): V3[] => [at(c - 3.75 + g, 55.4 + g, z), at(c + 3.75 - g, 55.4 + g, z), at(c + 3.75 - g, 61.6 - g, z), at(c - 3.75 + g, 61.6 - g, z)]
    solid(k.tan, r(0, 49), r(0, 57), [false, false]); solid(k.tan, r(0.9, 47.8), r(0, 49), [true, false])
    // Ropes, from the hood to the lifting girder and from the house to the counterweight.
    for (const o of det ? [-4.4, -3.9, -0.3, 0.3, 3.9, 4.4] : [-4.1, 0, 4.1]) rod(k.timber, at(c + o, 52, 21), at(c + o, 52, 60), det ? 0.11 : 0.17, 3)
  }
  // The sheeted shaft of the stair and lift, at the back between the two bays.
  slab(k.tan, -1.5, 1.5, 62.7, 66.35, 10.4, 57.6, [true, false])
  house(k, s)
  // Piers: a wall under each pair of legs on a wider base.
  for (const [a, w, b] of [[FRONT, 2.9, 3.7], [66.2, 1.95, 2.12]]) {
    slab(k.stone, -15.8, 15.8, a - b, a + b, -NAV, 2.5, [false, true])
    const r = (g: number, z: number): V3[] => [at(-14.4 + g, a - w + g, z), at(14.4 - g, a - w + g, z), at(14.4 - g, a + w - g, z), at(-14.4 + g, a + w - g, z)]
    solid(k.stone, r(-0.25, 2.5), r(0, 6.4), [false, true])
  }
  // The dark timber guards round the front pier.
  const g0 = FRONT - 4.7, g1 = FRONT + 3.2
  slab(k.timber, -17.2, 17.2, g0, g0 + 0.7, -NAV, 2.9); for (const e of [-1, 1]) slab(k.timber, e > 0 ? 16.5 : -17.2, e > 0 ? 17.2 : -16.5, g0, g1, -NAV, 2.9)
  if (!det) return
  slab(k.tan, -17.26, 17.26, g0 - 0.06, g0, 1.5, 1.8); for (const e of [-1, 1]) slab(k.tan, e > 0 ? 17.2 : -17.26, e > 0 ? 17.26 : -17.2, g0, g1, 1.5, 1.8)
  // The yellow gallery round the head of the front pier.
  slab(k.steel, -15.3, 15.3, 50.2, 57.6, 6.2, 6.42)
  for (const z of [6.95, 7.5]) { for (const a of [50.25, 57.55]) strip(k.tan, at(-15.25, a, z), at(15.25, a, z), 0.1, Y1); for (const x of [-15.25, 15.25]) strip(k.tan, at(x, 50.25, z), at(x, 57.55, z), 0.1, X1) }
  for (const x of stations(-15.25, 15.25, 2.6)) for (const a of [50.25, 57.55]) strip(k.tan, at(x, a, 6.4), at(x, a, 7.5), 0.1, Y1)
}

function house(k: Kit, s: number) {
  const det = k.detail, at = (x: number, a: number, z: number): V3 => [x, s * a, nav(z)]
  const slab = (p: Part, x0: number, x1: number, a0: number, a1: number, z0: number, z1: number, ends: [boolean, boolean] = [true, true]) => box(p, x0, x1, Math.min(s * a0, s * a1), Math.max(s * a0, s * a1), nav(z0), nav(z1), ends)
  const X = 12.1
  slab(k.steel, -X - 0.12, X + 0.12, HOUSE0 - 0.12, HOUSE1 + 0.12, 57.4, 59.7)
  slab(k.steel, -X, X, HOUSE0, HOUSE1, 59.7, 67.1, [false, true])
  // The plates' standing ribs, which rise a little over the roof.
  const rib = det ? 0.14 : 0.18, tall = 67.35
  for (const x of det ? [-12, -9.9, -7.2, -4.8, -2.2, 2.2, 4.8, 7.2, 9.9, 12] : [-12, -6, 0, 6, 12]) slab(k.steel, x - 0.18, x + 0.18, HOUSE1, HOUSE1 + rib, 59.7, tall)
  for (const e of [-1, 1]) for (const a of det ? [53.5, 55.9, 58.1, 60.4, 62.6, 64.7, 66.2] : [53.5, 58.1, 62.6, 66.2]) slab(k.steel, e > 0 ? X : -X - rib, e > 0 ? X + rib : -X, a - 0.18, a + 0.18, 59.7, tall)
  const w = det ? 0.42 : 0.55
  for (const e of [-1, 1]) for (const a of [57, 60.3, 63.6]) poly(k.window, [at(e * (X + 0.04), a - w, 62.3), at(e * (X + 0.04), a + w, 62.3), at(e * (X + 0.04), a + w, 64.5), at(e * (X + 0.04), a - w, 64.5)], [e, 0, 0])
  for (const x of [-8.6, -3.5, 3.5, 8.6]) poly(k.window, [at(x - w, HOUSE1 + 0.04, 62.3), at(x + w, HOUSE1 + 0.04, 62.3), at(x + w, HOUSE1 + 0.04, 64.5), at(x - w, HOUSE1 + 0.04, 64.5)], [0, s, 0])
  // A round hood over the sheaves of each span, and the gallery slung under it.
  const seg = det ? 8 : 5, prof: P2[] = [[HOUSE0, 59.8], [51.15, 59.8], ...Array.from({ length: seg + 1 }, (_, i) => { const t = (i / seg) * (Math.PI / 2); return [HOUSE0 - 2.1 * Math.cos(t), 62.4 + 2.5 * Math.sin(t)] as P2 })]
  for (const e of [-1, 1]) {
    const [x0, x1] = [Math.min(e * 1.95, e * 11.5), Math.max(e * 1.95, e * 11.5)], L = prof.map(([a, z]) => at(x0, a, z)), R = prof.map(([a, z]) => at(x1, a, z))
    poly(k.steel, L, [-1, 0, 0]); poly(k.steel, R, X1)
    for (let i = 0; i + 1 < prof.length; i++) { const da = prof[i + 1][0] - prof[i][0], dz = prof[i + 1][1] - prof[i][1]; poly(k.steel, [L[i], L[i + 1], R[i + 1], R[i]], i ? [0, -s * dz, da] : [0, 0, -1]) }
    slab(k.timber, x0 + 0.4, x1 - 0.4, 51.7, HOUSE0, 58, 59.8, [false, false])
    slab(k.steel, x0 - 0.2, x1 + 0.2, 51, HOUSE0, 57.4, 57.75)
    if (!det) continue
    for (const z of [58.3, 58.85]) strip(k.steel, at(x0 - 0.15, 51.05, z), at(x1 + 0.15, 51.05, z), 0.1, Y1)
    for (const x of stations(x0 - 0.15, x1 + 0.15, 1.6)) strip(k.steel, at(x, 51.05, 57.7), at(x, 51.05, 58.85), 0.1, Y1)
  }
}

/** The control house, inside the Manhattan tower over the two upstream tracks. */
function control(k: Kit) {
  const [x0, x1, y0, y1] = [-11.3, -1.9, -65.3, -56]
  box(k.tan, x0, x1, y0, y1, nav(18.4), nav(28.6)); box(k.steel, x0 - 0.15, x1 + 0.15, y0 - 0.15, y1 + 0.15, nav(28.4), nav(28.75))
  const pane = (p: (u: number, z: number) => V3, u: number, w: number, z0: number, z1: number, n: V3) => poly(k.window, [p(u - w, nav(z0)), p(u + w, nav(z0)), p(u + w, nav(z1)), p(u - w, nav(z1))], n)
  for (const [y, d] of [[y0 - 0.04, -1], [y1 + 0.04, 1]]) {
    const p = (u: number, z: number): V3 => [u, y, z]
    if (k.detail) for (const u of [-10, -8.3, -6.6, -4.9, -3.2]) pane(p, u, 0.68, 19.2, 20.8, [0, d, 0]); else pane(p, -6.6, 4.1, 19.2, 20.8, [0, d, 0])
    for (const u of [-9.2, -4]) pane(p, u, 0.5, 25.2, 26.6, [0, d, 0])
  }
  for (const [x, d] of [[x0 - 0.04, -1], [x1 + 0.04, 1]]) {
    const p = (u: number, z: number): V3 => [x, u, z]
    if (k.detail) for (const u of stations(-63.8, -57.5, 1.7)) pane(p, u, 0.62, 19.2, 20.8, [d, 0, 0]); else pane(p, -60.6, 3.8, 19.2, 20.8, [d, 0, 0])
    for (const u of [-62.9, -58.4]) pane(p, u, 0.5, 25.2, 26.6, [d, 0, 0])
  }
}

// ---- Either side of the towers ----------------------------------------------------------------------------------

function approaches(k: Kit) {
  for (const e of [-1, 1]) {
    for (const s of [-1, 1]) {
      floor(k, e, s < 0 ? -66.4 : 52, s < 0 ? -52 : 66.4)
      floor(k, e, s < 0 ? -80 : 66.4, s < 0 ? -66.4 : 75, true)
      // The floor in the tower hangs in grey girders, the approach beyond it in brown ones.
      for (const x of [e * 2.2, e * 11.75]) {
        box(k.steel, x - 0.25, x + 0.25, Math.min(s * 52.4, s * 66.4), Math.max(s * 52.4, s * 66.4), nav(8.6), nav(9.75))
        const end = s < 0 ? endM(x) : endB(x), n = Math.max(1, Math.ceil(Math.abs(end - s * 66.4) / 7))
        for (let i = 0; i < n; i++) {
          const [a, b] = [0, 1].map((j) => s * 66.4 + ((end - s * 66.4) * (i + j)) / n), z1 = Math.abs(x) > 5 ? nav(11) : nav(9.75)
          const r = (y: number): V3[] => [[x + aside(y) - 0.3, y, nav(8.5)], [x + aside(y) + 0.3, y, nav(8.5)], [x + aside(y) + 0.3, y, z1], [x + aside(y) - 0.3, y, z1]]
          solid(k.rust, r(a), r(b), [i === 0, i === n - 1])
        }
        if (k.detail && Math.abs(x) > 5) for (const y of stations(s * 67, end - s * 0.3, 1.8)) box(k.rust, x + aside(y) + e * 0.3 - 0.1, x + aside(y) + e * 0.3 + 0.1, y - 0.08, y + 0.08, nav(8.6), nav(10.9))
      }
      for (const a of stations(68, s < 0 ? 76 : 69.5, 2.7)) box(k.rust, Math.min(e * 2.4, e * 11.6), Math.max(e * 2.4, e * 11.6), s * a - 0.2, s * a + 0.2, nav(8.7), nav(9.75), [true, false])
    }
  }
  // The brown steel bent on the quay, along the outline's end in Manhattan.
  const y = (x: number) => endM(x) + 0.7, cols = [-11.4, -2.2, 2.6, 11.4]
  beam(k.rust, [-11.9, y(-11.9), nav(8.2)], [11.9, y(11.9), nav(8.2)], 0.7, 0.6, Z1)
  for (const x of cols) box(k.rust, x - 0.35, x + 0.35, y(x) - 0.35, y(x) + 0.35, QUAY(x), nav(8.1), [false, false])
  for (const [a, b] of [[0, 1], [2, 3]]) for (const [p, q] of [[a, b], [b, a]]) bar(k, [cols[p], y(cols[p]), nav(3.2)], [cols[q], y(cols[q]), nav(7.6)], 0.3, Y1, 0.3, k.rust)
  // The signal bridge over all four tracks.
  const g = -77, [gx, z0, z1] = [12.35, nav(15.6), nav(17.7)]
  for (const x of [-gx, gx]) for (const d of [-0.5, 0.5]) bar(k, [x, g + d, nav(9.6)], [x, g + d, z1], 0.24, det(k) ? Y1 : X1, 0.24, k.timber)
  for (const d of det(k) ? [-0.9, 0.9] : [0]) {
    for (const z of [z0, z1]) bar(k, [-gx, g + d, z], [gx, g + d, z], 0.26, Y1, 0.24, k.timber)
    const n = det(k) ? 12 : 8
    for (let i = 0; i < n; i++) { const [u, v] = [-gx + (2 * gx * i) / n, -gx + (2 * gx * (i + 1)) / n]; strip(k.timber, [u, g + d, i % 2 ? z0 : z1], [v, g + d, i % 2 ? z1 : z0], 0.2, Y1) }
  }
  if (det(k)) for (const e of [-1, 1]) for (const t of TRACKS) block(k.timber, e * t, g + 1.1, nav(16), nav(18.1), 0.35, 0.2)
}
const det = (k: Kit) => k.detail
/** The map's ground along the quay under the bent. */
const QUAY = piecewise([[-12, nav(0.2)], [-8, nav(-0.6)], [0, nav(1.1)], [12, nav(0.2)]])

/** The timber fenders that guide boats past the front piers: two rows of piles, tied. */
function fenders(k: Kit) {
  for (const [ax, ay, bx, by] of [[17, -53, 28, -59.5], [-17, 53, -48, 72]]) {
    const l = Math.hypot(bx - ax, by - ay), u: P2 = [(bx - ax) / l, (by - ay) / l], v: P2 = [-u[1], u[0]]
    for (const o of [-2.6, 2.6]) block(k.timber, (ax + bx) / 2 + v[0] * o, (ay + by) / 2 + v[1] * o, 0, nav(2.7), l / 2, 0.45, l / 2, 0.45, u)
    for (const t of stations(2, l - 0.5, k.detail ? 4.5 : 12)) block(k.timber, ax + u[0] * t, ay + u[1] * t, nav(1.9), nav(2.5), 0.3, 2.6, 0.3, 2.6, u, { bottom: true })
  }
}

if (import.meta.main) for (const detail of [false, true]) {
  const names: Name[] = ['steel', 'tan', 'rust', 'stone', 'timber', 'window']
  const k = { ...Object.fromEntries(names.map((n) => [n, new Part()])), detail } as Kit
  for (const e of [-1, 1]) { span(k, e); tower(k, e) }
  control(k); approaches(k); fenders(k)
  const swatch: Record<Name, Swatch> = {
    steel: finish('lift-bridge-blue', 0xb2c1cc), tan: finish('tan-sheeting', 0xd6bb8a), rust: finish('viaduct-brown', 0x8f6054), stone: finish('pier-concrete', 0xc6bcae),
    timber: finish('timber', 0x5f5a55), window: PALETTE.window,
  }
  const parts = names.filter((n) => k[n].triangles).map((n) => ({ part: k[n], material: { ...swatch[n], ...(n === 'stone' || n === 'window' ? {} : { doubleSided: true }) } }))
  const triangles = countParts(parts), [most, bytes] = detail ? [40000, 1_500_000] : [6500, 250_000]
  const glb = writeGlb('Harlem River Lift Bridge', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin midway between the lift towers, on the water', bearing: 62.95, elevation: 0, datum: `z = NAVD88 + ${NAV}`,
  })
  const file = `${ID}${detail ? '.detail' : ''}.glb`
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes;`, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  if (triangles > most || glb.length > bytes) throw new Error(`${file} is over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
}
