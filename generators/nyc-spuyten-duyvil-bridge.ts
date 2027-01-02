/**
 * Spuyten Duyvil Bridge (1900, Robert Giles), Amtrak's low railway swing bridge
 * where the Harlem River meets the Hudson - procedural, CC0-1.0, no textures. Low
 * and detail models.
 * bun generators/nyc-spuyten-duyvil-bridge.ts
 *
 * The whole of its OSM outline as one placement: two fixed truss spans from the
 * Manhattan bank, the swing span on its pivot pier, one fixed span to the Bronx, the
 * four piers, both abutments' faces and the long timber fender the span swings over,
 * which lies across the bridge at 65 degrees. It is a railway, so the track is drawn. The helpers at the
 * top are shared with nyc-university-heights-bridge.ts and nyc-broadway-bridge.ts, so
 * merge this one first.
 *
 * What makes it itself: a string of four trusses lying just over the water; the flat
 * top chord that lifts to a peak in the middle of the swing span, with a plated
 * machinery house hung in it; half-length struts in every panel; latticed portals on
 * round brackets; one track down the east side only, the west half an open frame; grey.
 *
 * The span is drawn CLOSED, for trains. Sources disagree on how it waits:
 * - 33 CFR 117.789(a) and (d) (https://www.law.cornell.edu/cfr/text/33/117.789): it
 *   opens on signal at all times, but may stay closed from five minutes before a train
 *   until the train is over: an opening is the event, made when a boat asks;
 * - Wikipedia (https://en.wikipedia.org/wiki/Spuyten_Duyvil_Bridge): opened over 1,000
 *   times a year, mostly in summer, against about 30 trains a day;
 * - it was closed when the lidar was flown in spring 2014, and OSM's track runs through;
 * - against this, a boaters' guide (waterwayguide.com, seen only in a search result) and
 *   a reader's note at forgotten-ny.com say that it stands open until a train comes. Of the
 *   photos below about half show it open.
 *
 * Frame: x across (+x south-east), y along it towards the Bronx, z up, metres; origin
 * over the pivot, midway between the trusses, on the water. Bearing 39.69, the line of
 * all four pairs of top chords in the lidar, in the map's own mercator frame.
 *
 * Heights: z = NAVD88 + 1.05 (`nav`), the river as the map lays it. Rails at 3.35
 * NAVD88 from end to end, level.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): the trusses'
 * planes, 4.4 either side; every panel point of the top chords, 12.95 and 16.6 at the
 * peak; the bottom chords' tops, 2.95; the track, the plate walk beside it; the house's
 * roof; piers' and fender's heights. From the aerial (USGS NAIP): the fender's plan, the
 * mooring clusters. Published: 5 ft clear at mean high water when closed (81 FR 76512,
 * https://www.govinfo.gov/content/pkg/FR-2016-11-03/pdf/2016-26531.pdf), which gives the
 * bottom chords' undersides, 2.2; swing section 290 ft, swivel nearly 65 degrees
 * (Wikipedia). Scaled from photos: members, lattice, portals, the drum. Estimated: the
 * house's floor. The spans were lifted out and put back in 2018, after the lidar.
 *
 * OSM: outline way/393475105; piers way/1016659378 to 1016659380, pivot way/1016659383,
 * clusters way/1016659371 to 1016659373, 1016659381 and 1016659382.
 *
 * Night: "...from Hudson (1996)" shows warm lamps in a row under the top struts, lit at
 * dusk; they are drawn as lamps. Nothing is floodlit.
 *
 * Left out: the white shed on the Bronx bank (outside the outline), cables, signals,
 * graffiti, the tide board.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence, seen from the title's own page:
 * - "Spuyten Duyvil Bridge 20120706-jag9889.jpg", Jag9889, CC BY-SA 4.0: closed, from
 *   the river; the house, the fender's end;
 * - "Spuyten Duyvil Bridge from HHB jeh.jpg", Jim.henderson, CC BY 3.0: closed, from above;
 * - "View from the Henry Hudson Bridge 04.jpg", Kidfly182, CC BY 4.0: a fixed span;
 * - "Turning rail bridge (7433334182).jpg", KimonBerlin, CC BY-SA 2.0: the portal, the
 *   track and the open west half;
 * - "Spuyten Duyvil Bridge NY2.jpg", Acroterion, CC BY-SA 4.0: open, the fender;
 * - "Spuyten Duyvil Bridge north fixed span from gap jeh.jpg", Jim.henderson, CC BY-SA
 *   3.0: a pier and portal;
 * - "Circle Line crossing open Spuyten Duyvil Bridge.jpg", TheTurducken, CC BY 2.0;
 * - "New-York-City,-Harlem-River,-Spuyten-Duyvil-Bridge,-Hudson-(1996).jpg", Earnest B,
 *   CC BY-SA 3.0: dusk.
 * No look-only source was used.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { beam } from './nyc-manhattan-bridge'
import { bead, stations, strip } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { member, save, type Kit } from './nyc-roosevelt-island-bridge'
import { drum, UP, type P2 } from './nyc-madison-avenue-bridge'

export const EAST: V3 = [1, 0, 0], NORTH: V3 = [0, 1, 0]

// ---- Shared with nyc-university-heights-bridge and nyc-broadway-bridge ----------------------------------------

export const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
export const rect = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
/** A plain box. */
export const slab = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, ends: [boolean, boolean] = [true, true]) => solid(p, rect(x0, x1, y0, y1, z0), rect(x0, x1, y0, y1, z1), ends)

/** Zigzag lattice between two lines, crossed in the detail model. */
export function lattice(p: Part, a0: V3, a1: V3, b0: V3, b1: V3, n: number, w: number, face: V3, crossed = true) {
  for (let i = 0; i < n; i++) {
    const [s, t] = [i / n, (i + 1) / n]
    if (crossed || i % 2 === 0) strip(p, mix(a0, a1, s), mix(b0, b1, t), w, face)
    if (crossed || i % 2) strip(p, mix(b0, b1, s), mix(a0, a1, t), w, face)
  }
}

/** A timber or concrete wall round a ring of corners (counter-clockwise), open inside. */
export function fender(k: Kit, p: Part, ring: P2[], w: number, top: number, { closed = true, rails = false } = {}) {
  const n = ring.length, norm = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
  const inner = ring.map((q, i): P2 => {
    const u = !closed && i === 0 ? norm(q, ring[1]) : norm(ring[(i + n - 1) % n], q), v = !closed && i === n - 1 ? u : norm(q, ring[(i + 1) % n]), m = 1 + u[0] * v[0] + u[1] * v[1]
    return [q[0] + ((u[0] + v[0]) / m) * w, q[1] + ((u[1] + v[1]) / m) * w]
  })
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, [a, b, c, d] = [ring[i], ring[j], inner[j], inner[i]], u = norm(a, b)
    solid(p, [[...a, 0], [...b, 0], [...c, 0], [...d, 0]], [[...a, top], [...b, top], [...c, top], [...d, top]], [false, true], closed ? [1, 3] : [])
    if (!k.detail) continue
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), at = (t: number, z: number, o = 0.3): V3 => [a[0] + u[0] * o + (b[0] - a[0]) * t, a[1] + u[1] * o + (b[1] - a[1]) * t, z]
    // Piles down the face, and rails where there are any.
    for (const t of stations(0, 1, 2.4 / l)) strip(k.shade, at(t, 0.05, -0.05), at(t, top - 0.1, -0.05), 0.3, [u[0], u[1], 0])
    if (!rails) continue
    for (const z of [0.55, 1.05]) strip(k.shade, at(0, top + z), at(1, top + z), 0.14, [u[0], u[1], 0])
    for (const t of stations(0, 1, 3 / l)) strip(k.shade, at(t, top), at(t, top + 1.1), 0.14, [u[0], u[1], 0])
  }
}

/** Two rails on a bed of ties from a to b, `z` the rails' tops; in the detail model the ties stand apart. */
export function track(k: Kit, ties: Part, a: V3, b: V3, half = 1.4, rails = k.shade) {
  const at = (t: number, x: number, dz: number): V3 => { const q = mix(a, b, t); return [q[0] + x, q[1], q[2] + dz] }
  const box = (p: Part, x0: number, x1: number, z0: number, z1: number, t0 = 0, t1 = 1) =>
    solid(p, [at(t0, x0, z0), at(t0, x1, z0), at(t0, x1, z1), at(t0, x0, z1)], [at(t1, x0, z0), at(t1, x1, z0), at(t1, x1, z1), at(t1, x0, z1)])
  box(ties, -half, half, -0.42, -0.2)
  if (!k.detail) { for (const x of [-0.76, 0.76]) poly(rails, [at(0, x - 0.12, -0.17), at(0, x + 0.12, -0.17), at(1, x + 0.12, -0.17), at(1, x - 0.12, -0.17)], UP); return }
  for (const x of [-0.76, 0.76]) box(rails, x - 0.07, x + 0.07, -0.2, 0)
  const n = Math.round(Math.abs(b[1] - a[1]) / 1.5)
  for (let i = 0; i < n; i++) poly(rails, [at((i + 0.3) / n, -half, -0.18), at((i + 0.3) / n, half, -0.18), at((i + 0.55) / n, half, -0.18), at((i + 0.55) / n, -half, -0.18)], UP)
}

/** A light handrail along y at x: rails on posts. */
export function handrail(k: Kit, p: Part, x: number, ya: number, yb: number, z: (y: number) => number, h = 1.1, post = 2.5, step = 200) {
  const ys = stations(ya, yb, step)
  for (const d of k.detail ? [0.55, h] : [h]) for (let i = 0; i + 1 < ys.length; i++) strip(p, [x, ys[i], z(ys[i]) + d - 0.05], [x, ys[i + 1], z(ys[i + 1]) + d - 0.05], k.detail ? 0.1 : 0.22, EAST)
  for (const y of stations(ya, yb, k.detail ? post : post * 3)) strip(p, [x, y, z(y)], [x, y, z(y) + h], k.detail ? 0.1 : 0.2, EAST)
}

// ---- Measured ----------------------------------------------------------------------------------------------------

const NAV = 1.05, nav = (h: number) => h + NAV
const X = 4.4, TOP = nav(12.95), PEAK = nav(16.6), LOW = nav(2.2), CHORD = nav(2.95), RAIL = nav(3.35), TRACK = 1.45
const FIXED = [-94.8, -61.5, 61.05], HALF = 16.2, HIP = 8.15
const FOOT = 44.35
/** The swing span's top chord from the middle out: y, height. */
const SWING: P2[] = [[3.8, PEAK], [13.4, TOP], [23.6, TOP], [33.7, TOP]]

// ---- Trusses -------------------------------------------------------------------------------------------------------

const C = 0.55
/** A member between a top and a bottom chord in the plane of a truss, latticed flat in reality, so a bar with a pale edge here. */
const web = (k: Kit, a: V3, b: V3, w: number) => member(k, k.steel, a, b, w, EAST, 0.5)
const bot = (x: number, y: number): V3 => [x, y, CHORD - 0.3]
const top = (x: number, y: number, z: number): V3 => [x, y, z - C / 2]

/** A main diagonal or end post, from its head to its foot, and the half-length strut and post that hold its middle. */
function subdivided(k: Kit, x: number, y0: number, z0: number, y1: number, w: number, sub = true) {
  const a = top(x, y0, z0), b = bot(x, y1), m = mix(a, b, 0.5)
  web(k, a, b, w)
  if (!sub) return
  web(k, m, bot(x, m[1]), 0.32)
  web(k, m, bot(x, y0), 0.32)
}

function chordRun(k: Kit, x: number, y0: number, y1: number) { slab(k.steel, x - 0.3, x + 0.3, y0, y1, LOW, CHORD) }

/** Bracing across the bridge at y: the strut, a lattice frame under it, and round brackets at a portal. */
function sway(k: Kit, y: number, z: number, deep: number, portal = 0) {
  const a: V3 = [-X, y, z - 0.25], b: V3 = [X, y, z - 0.25], c: V3 = [-X, y, z - deep], d: V3 = [X, y, z - deep]
  member(k, k.steel, a, b, 0.4, k.detail ? UP : NORTH, 0.4); member(k, k.steel, c, d, 0.34, k.detail ? UP : NORTH, 0.3)
  lattice(k.steel, a, b, c, d, k.detail ? 7 : 4, k.detail ? 0.16 : 0.26, NORTH, k.detail)
  if (!portal) { for (const e of [-1, 1]) strip(k.steel, [e * X, y, z - deep - 1.3], [e * (X - 1.3), y, z - deep], k.detail ? 0.22 : 0.3, NORTH); return }
  const n = k.detail ? 5 : 2, R = 2
  for (const e of [-1, 1]) for (let i = 0; i < n; i++) {
    const q = (t: number, r: number): V3 => { const g = (t * Math.PI) / 2; return [e * (X - R + r * Math.cos(g)), y, z - deep - R + r * Math.sin(g)] }
    strip(k.steel, q(i / n, R - 0.15), q((i + 1) / n, R - 0.15), 0.42, NORTH)
  }
}

/** A portal lies in the slope of the end posts: two struts and lattice between them. */
function portal(k: Kit, y: number, s: number, z: number, foot: number) {
  const at = (t: number, x: number): V3 => { const q = mix([0, y, z - 0.3], [0, foot, CHORD - 0.3], t); return [x, q[1], q[2]] }, n: V3 = [0, s, 0.6], t = 0.23
  for (const u of [0, t]) member(k, k.steel, at(u, -X), at(u, X), 0.42, k.detail ? UP : n, 0.36)
  lattice(k.steel, at(0, -X), at(0, X), at(t, -X), at(t, X), k.detail ? 8 : 4, k.detail ? 0.16 : 0.26, n, k.detail)
  const m = k.detail ? 5 : 2, R = 1.9
  for (const e of [-1, 1]) for (let i = 0; i < m; i++) {
    const q = (v: number): V3 => { const g = (v * Math.PI) / 2; return at(t + (0.18 * (1 - Math.sin(g))), e * (X - R + R * Math.cos(g))) }
    strip(k.steel, q(i / m), q((i + 1) / m), 0.42, n)
  }
}

function laterals(k: Kit, ps: V3[]) {
  for (let i = 0; i + 1 < ps.length; i++) for (const e of k.detail ? [-1, 1] : [i % 2 ? 1 : -1]) {
    const [a, b] = [ps[i], ps[i + 1]]
    member(k, k.steel, [-e * X, a[1], a[2] - 0.3], [e * X, b[1], b[2] - 0.3], 0.26, UP, 0.22)
  }
}

function fixedSpan(k: Kit, m: number) {
  for (const x of [-X, X]) {
    beam(k.steel, top(x, m - HIP - 0.2, TOP), top(x, m + HIP + 0.2, TOP), 0.6, C, UP)
    chordRun(k, x, m - HALF, m + HALF)
    web(k, top(x, m, TOP), bot(x, m), 0.42)
    for (const s of [-1, 1]) {
      subdivided(k, x, m + s * HIP, TOP, m + s * HALF, 0.62)
      subdivided(k, x, m + s * HIP, TOP, m, 0.46)
      web(k, top(x, m + s * HIP, TOP), bot(x, m + s * HIP), 0.42)
    }
  }
  sway(k, m, TOP, 1.5)
  for (const s of [-1, 1]) portal(k, m + s * HIP, s, TOP, m + s * HALF)
  laterals(k, [-1, 0, 1].map((i) => [0, m + i * HIP, TOP] as V3))
  deck(k, m - HALF, m + HALF, stations(m - HALF + 0.4, m + HALF - 0.4, k.detail ? 4.05 : 8.1))
  bead(k.lamp, [0.6, m, TOP - 1.95], 0.24, !k.detail)
}

function swingSpan(k: Kit) {
  for (const x of [-X, X]) {
    beam(k.steel, top(x, -3.8, PEAK), top(x, 3.8, PEAK), 0.6, C, UP)
    chordRun(k, x, -FOOT, FOOT)
    for (const s of [-1, 1]) {
      const at = (i: number) => top(x, s * SWING[i][0], SWING[i][1])
      for (let i = 0; i < 3; i++) beam(k.steel, at(i), at(i + 1), 0.6, C, UP)
      for (let i = 0; i < 4; i++) web(k, at(i), bot(x, s * SWING[i][0]), i === 0 ? 0.6 : 0.42)
      subdivided(k, x, s * SWING[3][0], TOP, s * FOOT, 0.66)
      subdivided(k, x, s * SWING[3][0], TOP, s * SWING[2][0], 0.46)
      subdivided(k, x, s * SWING[1][0], TOP, s * SWING[2][0], 0.46)
      subdivided(k, x, s * SWING[1][0], TOP, s * SWING[0][0], 0.46)
    }
    // Between the tower's posts: a strut under the house and a cross below it.
    web(k, [x, -3.8, nav(10.55)], [x, 3.8, nav(10.55)], 0.45)
    for (const e of [-1, 1]) web(k, [x, -e * 3.8, nav(10.4)], [x, e * 3.8, CHORD - 0.2], 0.26)
  }
  for (const s of [-1, 1]) {
    sway(k, s * SWING[1][0], TOP, 1.7); sway(k, s * SWING[2][0], TOP, 1.5)
    member(k, k.steel, [-X, s * 3.8, PEAK - 0.3], [X, s * 3.8, PEAK - 0.3], 0.42, k.detail ? UP : NORTH, 0.4)
    member(k, k.steel, [-X, s * 3.8, nav(10.5)], [X, s * 3.8, nav(10.5)], 0.42, k.detail ? UP : NORTH, 0.4)
    portal(k, s * SWING[3][0], s, TOP, s * FOOT)
    laterals(k, SWING.map(([y, z]) => [0, s * y, z] as V3))
    for (const y of [7.5, 23.6]) bead(k.lamp, [0.6, s * y, y < 10 ? nav(10.2) : TOP - 1.95], 0.24, !k.detail)
    // The railed platforms over the ends.
    slab(k.shade, -X, X, s * 33.4 - 0.8, s * 33.4 + 0.8, TOP, TOP + 0.12)
    if (k.detail) {
      for (const y of [-0.8, 0.8]) for (const h of [0.6, 1.1]) strip(k.shade, [-X, s * 33.4 + y, TOP + h], [X, s * 33.4 + y, TOP + h], 0.09, NORTH)
      for (const y of [-0.8, 0.8]) for (const x of stations(-X, X, 1.76)) strip(k.shade, [x, s * 33.4 + y, TOP + 0.1], [x, s * 33.4 + y, TOP + 1.1], 0.09, NORTH)
      beam(k.shade, [0, s * 33.4, TOP], [0, s * 33.4, TOP + 1.6], 0.12, 0.12); bead(k.lamp, [0, s * 33.4, TOP + 1.7], 0.2)
    }
  }
  deck(k, -FOOT, FOOT, stations(-FOOT + 0.4, FOOT - 0.4, k.detail ? 4.9 : 9.8))
  // The machinery house, hung over the track in the peak.
  const [z0, z1, z2] = [nav(10.75), nav(14.2), nav(15.6)], end = (x: number): V3[] => [[x, -2.75, z0], [x, 2.95, z0], [x, 2.95, z1], [x, 0.1, z2], [x, -2.75, z1]]
  solid(k.second, end(-3.7), end(3.7))
  for (const [y, z] of [[-3, z1 - 0.12], [3.2, z1 - 0.12]]) poly(k.steel, [[-4, y, z], [4, y, z], [4, 0.1, z2 + 0.06], [-4, 0.1, z2 + 0.06]], [0, y, 6])
  if (k.detail) {
    for (const [y, e] of [[-2.78, -1], [2.98, 1]]) for (const x of [-2.4, 0, 2.4]) poly(k.shade, [[x - 0.7, y, nav(12)], [x + 0.7, y, nav(12)], [x + 0.7, y, nav(13.5)], [x - 0.7, y, nav(13.5)]], [0, e, 0])
    for (const x of [-3.73, 3.73]) for (const y of [-1.4, 0.1, 1.6]) poly(k.shade, [[x, y - 0.5, nav(11.8)], [x, y + 0.5, nav(11.8)], [x, y + 0.5, nav(13.5)], [x, y - 0.5, nav(13.5)]], [x, 0, 0])
    for (const e of [-1, 1]) for (const h of [0.55, 1.1]) strip(k.shade, [e * 4.2, -3.8, nav(10.8) + h], [e * 4.2, 3.8, nav(10.8) + h], 0.09, EAST)
  }
  beam(k.shade, [0, 0.1, z2 - 0.2], [0, 0.1, PEAK + 1.6], 0.14, 0.14)
}

/** The floor: cross-beams, stringers, the one track, the plate walk beside it with its rail; the west half is open. */
function deck(k: Kit, y0: number, y1: number, beams: number[]) {
  for (const y of beams) slab(k.shade, -X, X, y - 0.2, y + 0.2, LOW + 0.05, CHORD - 0.05)
  for (const x of k.detail ? [TRACK - 0.8, TRACK + 0.8, -2.9, -1.5] : [TRACK, -2.2]) slab(k.shade, x - 0.17, x + 0.17, y0, y1, LOW + 0.15, CHORD - 0.02)
  track(k, k.second, [TRACK, y0, RAIL], [TRACK, y1, RAIL])
  slab(k.shade, -1.05, TRACK - 1.42, y0, y1, RAIL - 0.35, RAIL - 0.06)
  if (k.detail) { handrail(k, k.steel, -1.05, y0, y1, () => RAIL - 0.06); handrail(k, k.steel, 3.5, y0, y1, () => RAIL - 0.3) }
}

// ---- Piers, abutments and fender -----------------------------------------------------------------------------------

function piers(k: Kit) {
  // Rounded concrete caps over sheeted shafts.
  for (const [y, h] of [[-78.15, 1.35], [-44.85, 1.6], [44.7, 1.6]]) {
    const ring = (g: number, z: number): V3[] => ([[-6.4, -h * 0.5], [-5.7, -h], [5.7, -h], [6.4, -h * 0.5], [6.4, h * 0.5], [5.7, h], [-5.7, h], [-6.4, h * 0.5]] as P2[]).map(([u, v]) => [u + Math.sign(u) * g, y + v + Math.sign(v) * g, z])
    solid(k.second, ring(0.25, 0), ring(0.25, nav(0.75)), [false, true]); solid(k.stone, ring(0, nav(0.75)), ring(0, nav(1.6)), [false, true])
    for (const x of [-X, X]) for (const d of [-0.75, 0.75]) slab(k.shade, x - 0.4, x + 0.4, y + d - 0.4, y + d + 0.4, nav(1.6), LOW, [false, false])
  }
  // The faces of the abutments, down into the banks.
  for (const [y0, y1, s] of [[-112.2, -110.2, 1], [76.4, 78.7, -1]]) {
    slab(k.stone, -5.2, 5.2, y0, y1, 0, LOW)
    slab(k.stone, -5.2, 5.2, s > 0 ? y0 : 77.4, s > 0 ? -111.05 : y1, LOW, RAIL - 0.42, [false, true])
  }
  const n = k.detail ? 28 : 14
  drum(k.stone, 5, 4.9, 0, nav(0.9), n, [false, true], 0, 0.6)
  drum(k.shade, 4, 4, nav(0.9), LOW, n, [false, false], 0, 0.6)
  if (k.detail) for (let i = 0; i < 28; i++) { const a = (i * Math.PI) / 14; strip(k.steel, [4.06 * Math.cos(a), 0.6 + 4.06 * Math.sin(a), nav(1)], [4.06 * Math.cos(a), 0.6 + 4.06 * Math.sin(a), LOW - 0.1], 0.16, [Math.cos(a), Math.sin(a), 0]) }

  // The fender, along the line the span takes when it is open.
  const ring: P2[] = [[-39.65, -24.1], [-6.6, -7.3], [13.25, 0.9], [41.75, 14.9], [48.95, 24.2], [39.65, 24.9], [11.05, 11.9], [-8.95, 2.7], [-45.35, -14.4], [-49.65, -21.6]]
  fender(k, k.second, ring, 0.9, nav(1.7))
  // Cribs of beams inside it, solid decks at its two ends.
  const along: P2 = [0.907, 0.421], over: P2 = [-0.421, 0.907], q = (s: number, o: number, z: number): V3 => [along[0] * s + over[0] * o, 0.3 + along[1] * s + over[1] * o, z]
  for (const s of stations(-41, 41, k.detail ? 2.9 : 8.2)) if (Math.abs(s) > 8) beam(k.second, q(s, -4.6, nav(1.45)), q(s, 4.6, nav(1.45)), 0.4, 0.35, UP)
  for (const [a, b] of [[-47, -33], [38, 48]]) solid(k.second, [q(a, -4, nav(1.4)), q(b, -4, nav(1.4)), q(b, 4, nav(1.4)), q(a, 4, nav(1.4))], [q(a, -4, nav(1.66)), q(b, -4, nav(1.66)), q(b, 4, nav(1.66)), q(a, 4, nav(1.66))])
  for (const [a, b] of [[-34, -8], [8, 39]]) solid(k.stone, [q(a, 2.2, nav(1.6)), q(b, 2.2, nav(1.6)), q(b, 3.4, nav(1.6)), q(a, 3.4, nav(1.6))], [q(a, 2.2, nav(1.85)), q(b, 2.2, nav(1.85)), q(b, 3.4, nav(1.85)), q(a, 3.4, nav(1.85))])
  // Clusters of mooring piles.
  for (const [x, y] of [[8.55, -44.8], [-11.15, -45], [14.6, 45.8], [-11.15, 47], [-22, 53.3], [-31.2, 58.4], [-41.2, 66.9]]) drum(k.second, 1.15, 0.95, 0, nav(2.8), k.detail ? 9 : 6, [false, true], x, y)
}

function make(k: Kit) {
  for (const m of FIXED) fixedSpan(k, m)
  swingSpan(k)
  piers(k)
}

if (import.meta.main) await save('nyc-spuyten-duyvil-bridge', 'Spuyten Duyvil Bridge',
  { steel: finish('spuyten-duyvil-steel', 0x9da5a9), second: finish('timber', 0x82776a), shade: finish('steel-shade', 0x68666a), stone: finish('pier-concrete', 0xbdb2a0), lamp: { name: 'lamp', color: 0xc9c4b8 } }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin over the pivot, on the water', bearing: 39.69, elevation: 0, datum: `z = NAVD88 + ${NAV}`, rails: RAIL,
  })
