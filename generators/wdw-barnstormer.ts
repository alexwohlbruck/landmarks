/**
 * The Barnstormer, Storybook Circus, Magic Kingdom, Florida: procedural, CC0-1.0.
 * bun generators/wdw-barnstormer.ts [low|detail]
 * Writes models/wdw-barnstormer.glb and .detail.glb.
 *
 * Goofy's stunt plane on a small Vekoma family coaster (1 October 1996, today's circus look since 12 March 2012): up the lift, out through the
 * wall of a chequered stunt tower, round two loops, through a hole in its own billboard, and home to a red barn of a station.
 * Frame: x east, y north, z up, metres about the catalog's anchor, 111,319.49 m to a degree of latitude; bearing 0. The data's heights are
 * NAVD88; DATUM is y = 0.
 *
 * MEASURED in USGS 3DEP lidar (public domain), FL_Peninsular_FDEM_Orange_2018, flown 7 February 2019, 14 returns per m2:
 * - both rails nearly all the way round, so plan, height and banking (up to about 60 degrees on the north loop) to about 0.1 m;
 * - the lift's stair and its handrail, on the south side; the tower's plan, turn and height; the billboard's line and top edge;
 * - the station's ridge, eaves, barrel vault and cupola; the maintenance barn's roof; the entrance sign's two poles and its height.
 * 245 m round and 8.6 m high over the ground at the tower. PUBLISHED: 794 ft (242 m), 30 ft (9.1 m), 25 mph (40 km/h), two trains of eight cars,
 * 16 riders (RCDB 274). Wikipedia gives 207 m, the maker's standard ride that this one mirrors and lengthens.
 * The old model followed OSM's line with guessed heights and little banking. Its tower was 14 m high and 6 x 7.5 m; it is 11.4 m and 4.9 m square.
 * Its blue station roof belongs to the neighbour in the foreground of a photo: the real one is weathered shingle with a pale corrugated vault.
 *
 * AERIAL: USGS NAIP (public domain): the roofs' colours. OSM: the station's and the barn's outlines, the track inside the station.
 *
 * ESTIMATED: the track under the station roof and the trees before the lift; where most columns stand (about every 6 m, as the photos show; the
 * lidar catches few); the way in for the lift on the tower's east side, which no photo shows; the billboard's height under its measured top; the
 * cannon's place; the maintenance barn's walls, plain because no photo shows them; the station's inside.
 *
 * PHOTOS: Wikimedia Commons (C), Flickr (F)
 *   C "The Barnstormer 2012.jpg", Martin Lewison, 2012, CC BY-SA 2.0: the tower, the hole, the train
 *   C "Goofy Rollercoaster - panoramio.jpg", Ivan Curra, CC BY-SA 3.0: the billboard, the whole train, the tower's north side
 *   C "Barnstormer (Magic Kingdom) 1.jpg", Wacky Windjammer, 28 July 2021, CC BY-SA 4.0: the station's end, the cannon
 *   C "WDW Magic Kingdom Storybook Circus.jpg", zannaland, 13 March 2012, CC BY-SA 2.0: the entrance sign
 *   C "The Barnstormer logo.svg", public domain: the letterforms
 *   F 8210458178, 8210457488, 8210458586, 8210458316, 8210457728, Jeremy Thompson, 11 November 2012, CC BY 2.0: track, columns, stair, billboard, train
 *   F 54163328142, Jeremy Thompson, 21 November 2024, CC BY 2.0: the entrance by night
 *   F 8107573734, happyskrappy, 2012, and F 22341526180, Theme Park Tourist, 2015, CC BY 2.0: the station's end and cupola, the sign
 *
 * STATE: as photographed from 2012 to November 2024. No source reports a change since (Wikipedia, RCDB, December 2026).
 * SIGNS (beyond STYLE.md "Famous signs", as the coaster rework asks): "The Barnstormer" in the logo's own shapes on the entrance sign and the
 * billboard, "Goofy ... Great Goofini" and "Storybook Circus" in plain strokes. Smaller print is left out.
 * The billboard's picture is a few flat shapes: the banner, Goofy and his monkey, the tower, two biplanes, the badge.
 * COLOURS: twelve for more real ones. The corrugated vault shares its cream with the wings and the white checks, the maintenance barn's roof the
 * pale blue-grey of the rails, the monkey's face the shingles.
 * NIGHT: the gooseneck lamps over the sign and the billboard glow, and wash what is under them.
 * NOTHING HERE is bare metal or glass: every surface is painted.
 * LEFT OUT: trees and hedges, fences, rock walls, the queue and its ramps, posters, the transfer track, Dumbo next door, the booth's portrait.
 *
 * The close-up model moves (STYLE.md, "Animation"): one empty train of eight, a propeller on its nose and wings on every other car. Its speed is
 * the energy check's; station, lift and brakes are paced by estimate. Frame 0 stands in the station.
 */
import { clip, cutout, measured, report } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, poly, reach, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { Pen, strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type GlbOptions, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

/** NAVD88 height of the model's y = 0, a little under the lowest ground the map draws here. */
const DATUM = 31.58
const Z = (navd: number) => navd - DATUM

/** The rails' tops every 1.5 m, from the station's north-west end: x, y, NAVD88 height, bank (degrees, positive leans left). */
const ROWS = [
  4.38,18.19,34.11,0, 5.53,17.22,34.08,0, 6.67,16.24,34.06,0, 7.81,15.26,34.04,0, 8.95,14.27,34.02,0, 10.09,13.29,34.01,0,
  11.22,12.3,33.99,0, 12.35,11.3,33.97,0, 13.42,10.25,33.95,0, 14.37,9.08,33.93,0, 15.09,7.77,33.91,0, 15.47,6.32,33.89,0,
  15.44,4.83,33.87,0, 14.98,3.41,33.85,0, 14.12,2.19,33.83,0, 12.96,1.23,33.82,0, 11.64,0.52,33.83,0, 10.24,-0.03,33.89,0,
  8.8,-0.48,34.1,0, 7.35,-0.87,34.5,0, 5.89,-1.23,35.07,0, 4.43,-1.57,35.73,0, 2.96,-1.9,36.42,0, 1.49,-2.23,37.11,0,
  0.02,-2.55,37.81,0, -1.45,-2.87,38.51,0, -2.92,-3.2,39.22,0, -4.39,-3.52,39.92,0, -5.85,-3.85,40.55,0, -7.32,-4.18,40.99,0,
  -8.79,-4.52,41.15,0, -10.25,-4.88,41.02,2, -11.7,-5.25,40.66,6, -13.17,-5.6,40.2,9, -14.63,-5.94,39.71,13, -16.08,-6.37,39.24,18,
  -17.4,-7.06,38.74,23, -18.5,-8.07,38.22,27, -19.32,-9.32,37.76,31, -19.83,-10.73,37.34,34, -19.96,-12.22,36.97,36, -19.71,-13.7,36.66,37,
  -19.1,-15.07,36.44,37, -18.19,-16.27,36.32,37, -17.03,-17.2,36.28,36, -15.66,-17.79,36.28,35, -14.18,-18,36.27,34, -12.66,-18.03,36.44,34,
  -11.16,-17.97,36.92,34, -9.72,-17.6,37.36,34, -8.47,-16.81,37.63,34, -7.39,-15.76,37.78,33, -6.38,-14.63,37.9,31, -5.48,-13.43,37.85,28,
  -4.79,-12.1,37.62,24, -4.22,-10.71,37.29,19, -3.69,-9.3,36.85,15, -3.19,-7.88,36.32,11, -2.74,-6.45,35.79,8, -2.3,-5.01,35.34,5,
  -1.98,-3.55,34.96,3, -1.82,-2.07,34.63,1, -1.56,-0.63,34.39,-2, -0.94,0.66,34.34,-7, 0.03,1.77,34.65,-13, 1.04,2.87,35.05,-20,
  1.99,4.04,35.37,-27, 3.06,5.08,35.82,-32, 4.36,5.77,36.26,-36, 5.8,6.06,36.59,-38, 7.26,5.98,36.81,-39, 8.6,5.52,36.97,-39,
  9.74,4.69,37.05,-39, 10.56,3.54,37,-38, 11.03,2.2,36.9,-36, 11.12,0.77,36.67,-32, 10.76,-0.61,36.23,-28, 10.05,-1.89,35.65,-23,
  9.31,-3.19,35.39,-18, 8.66,-4.54,35.38,-14, 7.86,-5.8,35.42,-11, 6.88,-6.94,35.53,-10, 5.86,-8.04,35.78,-11, 4.82,-9.13,36.12,-12,
  3.75,-10.19,36.44,-15, 2.66,-11.23,36.62,-18, 1.54,-12.24,36.69,-23, 0.35,-13.16,36.72,-28, -0.96,-13.87,36.63,-32, -2.4,-14.27,36.35,-36,
  -3.88,-14.26,35.99,-38, -5.27,-13.81,35.68,-39, -6.48,-12.97,35.45,-38, -7.39,-11.84,35.28,-35, -7.91,-10.48,35.16,-31, -8.01,-9.01,35.11,-27,
  -7.87,-7.52,35.2,-22, -7.63,-6.03,35.43,-16, -7.26,-4.58,35.63,-11, -6.66,-3.21,35.85,-5, -5.94,-1.89,36.08,0, -5.28,-0.53,36.24,6,
  -4.75,0.88,36.34,11, -4.38,2.33,36.37,16, -4.22,3.83,36.33,21, -4.35,5.32,36.17,25, -4.89,6.71,35.91,28, -5.81,7.88,35.59,31,
  -7.01,8.74,35.18,34, -8.41,9.19,34.76,36, -9.86,9.23,34.43,37, -11.25,8.88,34.21,38, -12.46,8.15,34.06,38, -13.39,7.07,33.98,39,
  -13.98,5.74,33.97,39, -14.2,4.28,33.97,40, -13.99,2.82,33.95,40, -13.35,1.49,33.94,40, -12.33,0.41,33.96,40, -11.03,-0.31,33.98,39,
  -9.59,-0.63,33.97,39, -8.12,-0.5,33.95,38, -6.75,0.06,33.92,36, -5.6,1,33.87,34, -4.66,2.17,33.87,31, -3.95,3.5,33.89,27,
  -3.5,4.93,33.92,21, -3.27,6.41,34.11,15, -3.25,7.91,34.4,8, -3.45,9.41,34.58,2, -3.84,10.86,34.53,-3, -4.5,12.19,34.48,-9,
  -5.5,13.3,34.54,-15, -6.67,14.25,34.48,-22, -7.86,15.17,34.35,-30, -9.1,16.01,34.28,-39, -10.39,16.8,34.27,-47, -11.61,17.66,34.24,-54,
  -12.72,18.68,34.22,-59, -13.63,19.87,34.22,-62, -14.26,21.23,34.24,-63, -14.55,22.7,34.28,-64, -14.52,24.2,34.29,-63, -14.17,25.66,34.29,-62,
  -13.49,27,34.29,-60, -12.49,28.11,34.28,-58, -11.25,28.96,34.26,-57, -9.86,29.53,34.2,-55, -8.38,29.79,34.16,-54, -6.89,29.69,34.14,-52,
  -5.46,29.23,34.15,-50, -4.21,28.41,34.17,-46, -3.23,27.29,34.21,-41, -2.46,25.99,34.26,-34, -1.77,24.66,34.28,-28, -1.01,23.35,34.28,-21,
  -0.14,22.13,34.26,-16, 0.88,21.04,34.24,-11, 2.02,20.05,34.2,-6, 3.2,19.12,34.16,-2,
]
const F = measured(ROWS, [0, 0, DATUM]), N = F.length, ROW = ROWS.length / 4, LAP = F[N - 1].s
/** The frame `s` metres along the track. */
const fr = (s: number) => F[F.reduce((b, f, i) => (Math.abs(f.s - s) < Math.abs(F[b].s - s) ? i : b), 0)]
const stretch = (a: number, b: number) => F.filter((f) => f.s >= a && f.s <= b)

// ------------------------------------------------------------- colours ----
type Key = 'rail' | 'green' | 'red' | 'check' | 'cream' | 'shingle' | 'brown' | 'sky' | 'blue' | 'wood' | 'dark' | 'lamp'
type Kit = Record<Key, Part> & { fine: boolean }
/** Lamps wash the billboard and the entrance sign. */
const lit = (p: V3) => {
  const board = p[0] > -10.6 && p[0] < -5.2 && p[1] > 2 && p[1] < 11.2 && p[2] > Z(35.8), sign = p[0] > -7.4 && p[0] < -3.4 && p[1] > 31.4 && p[1] < 38.6 && p[2] > Z(34.4)
  return board ? 0.75 : sign ? 0.7 : 0
}
const paint = (name: string, colour: number): MaterialSpec => ({ ...finish(`barnstormer-${name}`, colour), floodlight: lit })
const COLOUR: Record<Key, MaterialSpec> = {
  rail: finish('barnstormer-track', 0x93adb9),
  green: paint('green', 0x68805f),
  red: paint('red', 0xc03c33),
  check: finish('barnstormer-check', 0xb65a58),
  cream: paint('cream', 0xefe5d0),
  shingle: paint('shingle', 0xb7a194),
  brown: paint('brown', 0x74594a),
  sky: paint('sky', 0x4fa9d8),
  blue: paint('blue', 0x2f57a4),
  wood: paint('wood', 0xe2bd88),
  dark: paint('dark', 0x3d3a3a),
  lamp: finish('neon-lantern-barnstormer', 0xf6e6c0),
}
/** The low model has six colours and the lamps. */
const LOW: Partial<Record<Key, Key>> = { check: 'red', brown: 'shingle', wood: 'cream', dark: 'green', blue: 'sky' }
function kit(fine: boolean): Kit {
  const k = { fine } as Kit
  for (const c of Object.keys(COLOUR) as Key[]) if (fine || !LOW[c]) k[c] = new Part()
  if (!fine) for (const [a, b] of Object.entries(LOW) as [Key, Key][]) k[a] = k[b]
  return k
}

// --------------------------------------------------------------- forms ----
const UP: V3 = [0, 0, 1]
/** An upright frame: `u` runs along `deg` (counter-clockwise from east), `v` to its left; heights are NAVD88. */
interface At { x: number; y: number; deg: number }
const dirs = (a: At): [V3, V3] => { const r = (a.deg * Math.PI) / 180; return [[Math.cos(r), Math.sin(r), 0], [-Math.sin(r), Math.cos(r), 0]] }
const put = (a: At, u: number, v: number, z: number): V3 => { const [U, V] = dirs(a); return [a.x + U[0] * u + V[0] * v, a.y + U[1] * u + V[1] * v, Math.max(0, Z(z))] }
/** A box in frame `a`. */
function box(p: Part, a: At, [u0, u1]: P2, [v0, v1]: P2, [z0, z1]: P2, skip = '') {
  const [U, V] = dirs(a), lo = put(a, (u0 + u1) / 2, (v0 + v1) / 2, z0), hi = put(a, (u0 + u1) / 2, (v0 + v1) / 2, z1)
  slab(p, mul(add(lo, hi), 0.5), mul(U, (u1 - u0) / 2), mul(V, (v1 - v0) / 2), [0, 0, (hi[2] - lo[2]) / 2], skip)
}
/** The low model's posts have three sides. */
const round = (K: Kit, n: number) => (K.fine ? n : 3)
/** A gooseneck lamp hanging from `a` out to `b`; the shade is open below and holds the light. */
function lamp(K: Kit, p: Part, a: V3, b: V3, r: number) {
  const top = Math.max(a[2], b[2]) + 0.45, m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, top + 0.2]
  if (K.fine) tube(p, [a, [a[0], a[1], top], m, [b[0], b[1], top], b], [0.05, 0.05, 0.05, 0.05, 0.05], 3)
  tube(p, [b, [b[0], b[1], b[2] - 0.34]], [0.1, r], K.fine ? 9 : 4)
  tube(K.lamp, [[b[0], b[1], b[2] - 0.2], [b[0], b[1], b[2] - 0.36]], [r * 0.6, r * 0.8], K.fine ? 8 : 4, true)
}

// --------------------------------------------------------------- track ----
const GAUGE = 0.9, R = 0.085
const on = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u)))
const thin = (T: TrackFrame[], step: number, deg: number) => {
  const c = Math.cos((deg * Math.PI) / 180), keep = [T[0]]
  for (const f of T) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > step || dot(f.t, l.t) < c || dot(f.up, l.up) < c) keep.push(f) }
  return [...keep, T[0]]
}
/** Vekoma's light track: two round rails and flat bars between them, no spine. */
function fineTrack(K: Kit) {
  const keep = thin(F, 5, 7), n = 5, ring = Array.from({ length: n }, (_, k) => (k / n) * 2 * Math.PI + 0.3)
  for (let i = 0; i + 1 < keep.length; i++) for (const s of [1, -1]) ring.forEach((x, k) => {
    const y = ring[(k + 1) % n], a = keep[i], b = keep[i + 1], d = (f: TrackFrame, g: number) => add(mul(f.left, Math.cos(g)), mul(f.up, Math.sin(g))), q = (f: TrackFrame, g: number) => add(on(f, (s * GAUGE) / 2, -R), mul(d(f, g), R))
    K.rail.tri(q(a, x), q(a, y), q(b, y), undefined, undefined, undefined, [d(a, x), d(a, y), d(b, y)]); K.rail.tri(q(a, x), q(b, y), q(b, x), undefined, undefined, undefined, [d(a, x), d(b, y), d(b, x)])
  })
  let next = 0.5
  for (const f of F) if (f.s >= next) { next += 1.1; slab(K.rail, on(f, 0, -0.17), mul(f.t, 0.05), mul(f.left, GAUGE / 2), mul(f.up, 0.06), 'bB') }
}
function band(p: Part) {
  const keep = thin(F, 14, 15), sec = (f: TrackFrame) => [on(f, 0.58, 0), on(f, -0.58, 0), on(f, 0, -0.42)], nor = (f: TrackFrame): V3[] => [f.up, unit(add(mul(f.left, -1), mul(f.up, -1))), unit(add(f.left, mul(f.up, -1)))]
  for (let i = 0; i + 1 < keep.length; i++) { const A = sec(keep[i]), B = sec(keep[i + 1]), M = nor(keep[i]), O = nor(keep[i + 1]); for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; p.tri(A[k], A[j], B[j], undefined, undefined, undefined, [M[k], M[k], O[k]]); p.tri(A[k], B[j], B[k], undefined, undefined, undefined, [M[k], O[k], O[k]]) } }
}

/** What the wings, 2 m across and 1.57 m up, sweep. */
const free = clearOf(F, { hw: 1.05, hi: 1.85, w: 1.1, depth: 0.3 })
/** The lift, m along the track: its foot, the crest inside the tower. */
const FOOT = 27, TOP = 46.5
function supports(K: Kit) {
  const n = round(K, 8), r = K.fine ? 0.19 : 0.24, lost: number[] = []
  // Round the circuit from the tower to the brakes, but not where the barn is.
  for (let s = 56; s < LAP - 6; s += K.fine ? 5.7 : 8.6) {
    const f = fr(s), i = F.indexOf(f)
    let done = false
    // A column stands plumb beside or under the track, and an arm square to the rails reaches it.
    for (const ds of [0, 1, -1, 2, -2]) for (const arm of [0.75, 1.1, 0.5]) {
      if (done) continue
      const j = (i + Math.round((ds * N) / LAP) + N) % N, g = F[j], root = on(g, 0, -0.2), head = on(g, 0, -0.2 - arm), foot: V3 = [head[0], head[1], 0]
      if (head[2] < 0.5) continue
      if (!free([foot, head, on(g, 0, -0.3)], r, j, 5)) continue
      tube(K.green, [foot, head], [r, r], n, true)
      // The bracket: a flat plate from the column's cap to both rails.
      if (K.fine) { tube(K.green, [sub(head, [0, 0, 0.12]), add(head, [0, 0, 0.02])], [r * 1.25, r * 1.25], n, 'both'); slab(K.green, mul(add(head, root), 0.5), mul(g.t, 0.13), mul(g.left, 0.12), mul(g.up, arm / 2 + 0.04)); slab(K.green, on(g, 0, -0.3), mul(g.t, 0.1), mul(g.left, 0.42), mul(g.up, 0.07)) }
      else tube(K.green, [head, root], [r * 0.8, r * 0.8], 3)
      done = true
    }
    if (!done) lost.push(Math.round(s))
  }
  // The lift stands on pairs of posts; the stair climbs on its south side, its handrail outermost.
  const side = (f: TrackFrame): V3 => unit([f.left[0], f.left[1], 0]), at = (f: TrackFrame, l: number, z: number): V3 => add(f.p, add(mul(side(f), l), [0, 0, z]))
  for (let s = FOOT + 4; s < TOP - 1; s += K.fine ? 4.6 : 7) {
    const f = fr(s), i = F.indexOf(f)
    for (const l of [-0.45, 1.8]) { const top = at(f, l, -0.3), foot: V3 = [top[0], top[1], 0]; if (free([foot, top], r * 0.7, i, 4)) tube(K.green, [foot, top], [r * 0.75, r * 0.75], n) }
    if (K.fine) slab(K.green, at(f, 0.68, -0.34), mul(side(f), 1.25), mul(unit([f.t[0], f.t[1], 0]), 0.08), [0, 0, 0.1])
  }
  const L = [fr(FOOT + 1.2), ...thin(stretch(FOOT + 1.2, TOP + 1), 6, 6).slice(1, -1), fr(TOP + 1)]
  for (let i = 0; i + 1 < L.length; i++) {
    const a = L[i], b = L[i + 1]
    if (K.fine) {
      for (const l of [0.72, 1.86]) poly(K.green, [at(a, l, -0.02), at(b, l, -0.02), at(b, l, -0.26), at(a, l, -0.26)], mul(side(a), l > 1 ? 1 : -1), true)
      for (const z of [0.55, 1.05]) tube(K.green, [at(a, 1.92, z), at(b, 1.92, z)], [0.035, 0.035], 3)
      // The chain in its trough.
      poly(K.dark, [at(a, 0.16, -0.06), at(b, 0.16, -0.06), at(b, -0.16, -0.06), at(a, -0.16, -0.06)], a.up)
    } else poly(K.green, [at(a, 0.6, -0.05), at(b, 0.6, -0.05), at(b, 1.95, -0.05), at(a, 1.95, -0.05)], UP, true)
  }
  if (K.fine) for (let s = FOOT + 1.4; s < TOP + 1; s += 0.62) { const f = fr(s), t = unit([f.t[0], f.t[1], 0]); slab(K.green, at(f, 1.29, -0.08), mul(side(f), 0.57), mul(t, 0.15), [0, 0, 0.03]); if (Math.round((s - FOOT - 1.4) / 0.62) % 4 === 0) tube(K.green, [at(f, 1.92, -0.1), at(f, 1.92, 1.05)], [0.035, 0.035], 3) }
  if (lost.length) console.log('no clear column near', lost.join(' '))
}

// --------------------------------------------------------------- tower ----
/** The stunt tower: 4.9 m square, turned 12 degrees with the lift, open on top. */
const TOWER: At = { x: -13, y: -5.35, deg: 12.4 }, HALF = 2.45, RIM = 44, FLOOR = 31.58
/** The hole the train flies out of, in metres from the face's left edge and up from the rim, off the photo; Goofy's hands stick up over it. */
const HOLE: Pt[] = [[0.35, -3.3], [1, -2.65], [1.7, -2.8], [2.05, -2.45], [2, -2.05], [1.88, -1.95], [1.95, -1.72], [2.12, -1.86], [2.28, -1.66], [2.42, -1.86], [2.36, -2.2], [2.55, -2.45], [3.15, -2.5], [3.22, -2.2], [3.4, -2.35], [3.45, -2.05], [3.62, -2.35], [3.7, -2.55], [4.2, -2.75], [4.55, -3.15], [4.42, -3.75], [4.66, -4.4], [4.35, -5.3], [4.5, -5.9], [3.6, -5.75], [2.9, -6.2], [2.5, -5.65], [1.6, -5.5], [1.25, -4.75], [0.75, -4.6], [0.85, -4.1], [0.5, -3.95]]
function tower(K: Kit) {
  const H = RIM - FLOOR, W = HALF * 2, [U, V] = dirs(TOWER)
  // Faces in turn: west (the hole), south, east (the lift comes in), north. `right` is the reader's right.
  const faces: { n: V3; right: V3; hole?: Pt[] }[] = [
    { n: mul(U, -1), right: mul(V, -1), hole: HOLE }, { n: mul(V, -1), right: U },
    { n: U, right: V, hole: [[0.35, -5.15], [0.35, -1.1], [3.75, -1.1], [3.75, -5.15]] }, { n: V, right: mul(U, -1) },
  ]
  const c = put(TOWER, 0, 0, RIM)
  for (const { n, right, hole } of faces) {
    const P = (u: number, v: number, w: number): V3 => { const q = add(c, add(mul(right, u - HALF), mul(n, HALF + w))); return [q[0], q[1], Math.max(0, q[2] + v)] }
    // Two rows of small checks, then big ones, three to a side.
    const rows: [number, number, number][] = [[0, 0.54, 9], [0.54, 1.09, 9]]
    for (let t = 1.09; t < H - 0.05; t += 1.63) rows.push([t, Math.min(H, t + 1.63), 3])
    if (!K.fine) rows.splice(0, 2, [0, 1.09, 5])
    rows.forEach(([t0, t1, m], r) => {
      for (let k = 0; k < m; k++) {
        const part = (k + r + (n === faces[1].n || n === faces[3].n ? 1 : 0)) % 2 ? K.check : K.cream, u0 = (k * W) / m, u1 = ((k + 1) * W) / m
        const cell: Pt[] = [[u0, -t1], [u1, -t1], [u1, -t0], [u0, -t0]]
        for (const q of hole ? minus(cell, K.fine ? hole : coarse(hole)) : [cell]) poly(part, q.map(([u, v]) => P(u, v, 0)), n)
      }
    })
    // The wall's back, seen over the rim and through the holes.
    const back: Pt[] = [[0.12, -H], [W - 0.12, -H], [W - 0.12, 0], [0.12, 0]]
    for (const q of hole ? minus(back, K.fine ? hole : coarse(hole)) : [back]) poly(K.dark, q.map(([u, v]) => P(u, v, -0.14)), mul(n, -1))
    poly(K.cream, [P(0, 0, 0), P(W, 0, 0), P(W, 0, -0.14), P(0, 0, -0.14)], UP)
    if (hole && K.fine) hole.forEach((a, i) => { const b = hole[(i + 1) % hole.length]; poly(K.dark, [P(...a, 0), P(...b, 0), P(...b, -0.14), P(...a, -0.14)], cross(sub(P(...b, 0), P(...a, 0)), n), true) })
  }
  // Masts with red pennants hanging slack, a beacon on each.
  for (const [i, [a, b]] of ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).entries()) {
    const q = (z: number, d = 0) => add(put(TOWER, a * (HALF - 0.1), b * (HALF - 0.1), z), mul(U, d))
    tube(K.rail, [q(RIM - 0.2), q(RIM + 2.3)], [0.055, 0.055], round(K, 5))
    tube(K.red, [q(RIM + 2.3), q(RIM + 2.55)], [0.1, 0.08], round(K, 6), true)
    if (i < 3) poly(K.red, [q(RIM + 1.75, 0.05), q(RIM + 1.5, 0.3), q(RIM + 0.1, 0.26), q(RIM + 0.35, 0.1)], V, true)
  }
}
/** Every third point or so of a jagged outline, for the low model. */
const coarse = (q: Pt[]) => (q.length > 8 ? ([[0.35, -3.3], [2.1, -2.3], [3.4, -2.2], [4.55, -3.1], [4.5, -5.9], [2.6, -5.8], [0.8, -4.5]] as Pt[]) : q)
/** What is left of a convex cell outside a polygon, as triangles and quads: the polygon's own triangles are cut away one by one. */
function minus(cell: Pt[], hole: Pt[]): Pt[][] {
  let left = [cell]
  const size = (q: Pt[]) => Math.abs(q.reduce((s, [x, y], i) => s + x * q[(i + 1) % q.length][1] - q[(i + 1) % q.length][0] * y, 0))
  for (const t of clip(hole)) left = left.flatMap((q) => {
    const out: Pt[][] = []
    let rest = q
    for (let i = 0; i < 3 && rest.length > 2; i++) {
      const a = t[i], b = t[(i + 1) % 3], d = (p: Pt) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), cut = (sg: number) => {
        const o: Pt[] = []
        rest.forEach((p, k) => { const n = rest[(k + 1) % rest.length], x = d(p) * sg, y = d(n) * sg; if (x >= 0) o.push(p); if (x > 0 !== y > 0 && Math.abs(x - y) > 1e-9) o.push([p[0] + ((n[0] - p[0]) * x) / (x - y), p[1] + ((n[1] - p[1]) * x) / (x - y)]) })
        return o
      }
      const o = cut(-1)
      if (o.length > 2 && size(o) > 2e-3) out.push(o)
      rest = cut(1)
    }
    return size(rest) > 2e-3 && rest.length > 2 ? out : [q]
  })
  return left
}

// --------------------------------------------------------------- signs ----
/** "The BARNSTORMER", outlines traced from the ride's logo; 100 units wide, y up. */
const NAME = [
  [6.88, -4.84, 6.3, -5.68, 5.73, -6.04, 5.37, -6.15, 3.38, -6.09, 1.98, -6.62, 0.83, -7.66, 0.36, -8.65, 0.31, -10, 0.68, -10.99, 1.35, -11.51, 2.4, -11.46, 3.02, -11.09, 3.54, -10.52, 3.8, -9.95, 3.7, -9.17, 3.49, -9.01, 2.87, -9.12, 2.6, -9.38, 2.5, -9.84, 2.6, -10.05, 3.18, -9.95, 3.02, -10.52, 2.4, -10.99, 1.67, -11.09, 1.3, -10.94, 0.89, -10.42, 0.78, -10.05, 0.83, -9.06, 1.25, -8.33, 2.13, -7.6, 2.97, -7.24, 4.01, -7.08, 3.85, -14.9, 3.65, -17.08, 5.1, -15.99, 4.79, -15.68, 4.79, -15, 5.16, -7.19, 6.09, -6.98, 5.68, -14.74, 6.98, -14.27, 6.77, -13.59, 6.82, -9.38, 7.24, -8.96, 7.6, -9.06, 7.76, -9.32, 7.97, -13.33, 8.23, -14.12, 8.8, -14.48, 9.58, -13.54, 9.12, -13.18, 8.96, -12.81, 8.8, -9.32, 8.49, -8.18, 8.12, -7.92, 7.81, -7.92, 6.98, -8.44, 6.93, -6.46, 7.55, -6.04, 7.19, -5.73],
  [11.09, -6.77, 10.37, -7.08, 9.95, -7.6, 9.58, -8.44, 9.27, -9.88, 10.16, -9.88, 10.52, -8.38, 11.04, -7.76, 11.41, -7.76, 11.82, -8.12, 11.93, -8.7, 11.15, -9.12, 10.16, -10.02, 9.27, -10.02, 9.27, -11.15, 9.48, -11.88, 10.05, -12.71, 10.78, -13.02, 11.3, -12.97, 11.88, -12.66, 12.81, -11.51, 12.71, -11.15, 12.13, -10.57, 11.82, -11.25, 11.25, -11.93, 10.73, -12.03, 10.31, -11.62, 10.21, -11.15, 11.56, -9.95, 12.66, -9.38, 12.81, -9.01, 12.71, -8.02, 12.4, -7.45, 11.82, -6.93],
  [19.9, -3.33, 14.95, -4.38, 14.95, -5.31, 15.68, -5.21, 15.94, -5.42, 16.04, -5.78, 16.04, -7.92, 15.73, -8.65, 16.04, -9.43, 16.04, -11.62, 15.73, -12.34, 14.95, -12.55, 14.95, -13.54, 20.26, -12.45, 20.94, -11.93, 21.2, -11.46, 21.61, -9.74, 21.09, -8.54, 20.73, -8.33, 20.09, -8.39, 19.21, -8.96, 19.48, -9.32, 19.58, -9.74, 19.53, -10.83, 19.06, -11.67, 17.86, -11.93, 17.76, -11.77, 17.76, -9.27, 17.97, -8.96, 18.8, -8.8, 19.13, -8.85, 20.01, -8.27, 19.95, -7.81, 20.08, -7.62, 19.3, -7.31, 19.01, -7.55, 17.92, -7.81, 17.76, -7.6, 17.76, -5.1, 17.92, -4.84, 18.59, -4.69, 19.17, -4.74, 19.48, -5.16, 19.53, -6.67, 19.35, -7.17, 20.13, -7.49, 20.68, -7.4, 21.04, -7.03, 21.56, -5.42, 21.2, -4.12, 20.94, -3.65, 20.47, -3.33],
  [28.49, -2.08, 24.27, -2.71, 24.27, -3.65, 24.84, -3.59, 25.05, -3.7, 25.16, -4.69, 24.62, -6.87, 25.35, -7.28, 26.09, -4.43, 26.25, -4.43, 26.35, -4.63, 26.98, -7.29, 26.67, -7.6, 25.47, -7.76, 25.28, -7.4, 24.55, -6.99, 24.27, -7.29, 24.27, -8.18, 23.85, -10.16, 23.59, -10.73, 23.33, -10.99, 22.97, -11.04, 22.97, -12.03, 25.62, -11.67, 25.62, -10.68, 25.1, -10.73, 24.84, -10.42, 24.79, -9.84, 24.95, -9.06, 25.1, -8.91, 26.98, -8.65, 27.29, -8.7, 27.45, -9.63, 27.29, -10.26, 27.08, -10.47, 26.77, -10.52, 26.77, -11.51, 30.16, -11.04, 30.16, -10.05, 29.69, -10.05, 29.38, -9.58, 28.96, -7.71, 29.01, -6.72, 28.59, -6.2, 28.07, -4.27, 28.07, -3.65, 28.23, -3.28, 28.8, -3.02, 28.8, -2.08],
  [35.8, -1.32, 35.54, -2.51, 35.78, -2.92, 35.88, -3.33, 35.83, -4.53, 35.37, -5.37, 34.22, -5.57, 34.06, -5.31, 34.06, -2.81, 34.22, -2.5, 34.9, -2.4, 35.4, -2.49, 35.66, -1.29, 31.41, -1.77, 31.41, -2.71, 32.03, -2.71, 32.24, -2.97, 32.34, -3.54, 32.34, -5.21, 32.03, -6.09, 32.34, -7.13, 32.34, -8.91, 32.13, -9.63, 31.82, -9.9, 31.41, -9.95, 31.41, -10.88, 34.69, -10.57, 34.69, -9.63, 34.32, -9.58, 34.06, -9.06, 34.06, -7.08, 34.27, -6.82, 34.79, -6.77, 35.31, -6.82, 35.68, -7.29, 35.78, -9.32, 35.99, -10.1, 36.51, -10.42, 38.18, -10.26, 38.18, -9.27, 37.97, -9.27, 37.66, -8.75, 37.55, -6.93, 37.13, -6.41, 36.56, -6.2, 36.62, -5.62, 37.08, -5.42, 37.4, -5.05, 37.97, -3.54, 37.19, -1.77, 36.56, -1.35],
  [45.05, -0.73, 43.59, -0.83, 43.59, -1.77, 43.96, -1.82, 44.22, -2.24, 44.22, -7.03, 44.12, -7.19, 43.85, -7.03, 42.5, -0.89, 39.43, -1.09, 39.43, -2.03, 39.95, -2.08, 40.21, -2.71, 40.21, -4.74, 39.9, -5.47, 40.21, -6.3, 40.21, -8.44, 40, -9.06, 39.84, -9.22, 39.43, -9.27, 39.43, -10.21, 41.77, -10.1, 41.77, -9.12, 41.46, -9.17, 41.25, -9.01, 40.99, -8.07, 40.99, -3.65, 41.15, -3.33, 41.41, -3.49, 42.87, -10, 45, -9.9, 45, -6.04, 45.31, -5.26, 45, -4.53, 45, -2.5, 45.21, -1.93, 45.42, -1.72, 45.83, -1.67, 45.83, -0.73],
  [49.27, -0.47, 48.38, -0.83, 47.87, -1.35, 47.5, -1.98, 47.19, -3.23, 47.24, -4.79, 47.55, -5.62, 48.18, -6.2, 49.06, -6.41, 49.58, -7.03, 50, -6.72, 50.62, -6.82, 50.99, -7.45, 50.99, -8.18, 50.57, -8.85, 49.58, -8.96, 48.96, -8.54, 48.65, -7.55, 47.24, -7.55, 47.24, -9.95, 48.33, -9.95, 48.38, -9.32, 48.65, -9.22, 49.12, -9.74, 49.63, -10.05, 50.68, -10.16, 51.62, -9.74, 52.34, -8.75, 52.66, -7.34, 52.55, -5.83, 52.24, -5.1, 51.93, -4.74, 51.51, -4.48, 50.73, -4.27, 50.31, -3.7, 50, -3.96, 49.38, -3.91, 49.06, -3.59, 48.91, -3.18, 48.91, -2.45, 49.22, -1.77, 49.63, -1.56, 50.21, -1.56, 50.88, -2.03, 51.2, -3.28, 52.34, -3.23, 52.34, -0.78, 51.41, -0.78, 51.41, -1.15, 51.3, -1.35, 51.15, -1.35, 50.73, -0.89, 50.21, -0.57],
  [53.96, -0.83, 53.91, -4.12, 55.05, -4.17, 55.16, -2.29, 55.42, -1.93, 55.68, -1.88, 55.94, -2.03, 55.94, -4.63, 55.62, -5.31, 55.94, -6.04, 55.94, -8.38, 55.62, -9.01, 55, -9.06, 55, -10, 58.44, -10.16, 58.44, -9.17, 57.81, -9.12, 57.5, -8.38, 57.5, -6.3, 57.66, -5.62, 57.81, -5.52, 57.5, -4.69, 57.5, -2.24, 57.66, -1.98, 57.97, -1.98, 58.28, -2.34, 58.38, -4.27, 59.53, -4.32, 59.53, -1.04],
  [63.59, -1.04, 62.55, -1.41, 61.88, -2.19, 61.51, -3.07, 61.2, -4.84, 60.83, -5.57, 61.15, -6.09, 61.56, -8.38, 62.24, -9.84, 62.6, -10.26, 63.22, -10.64, 63.9, -9.65, 63.59, -9.43, 63.33, -9.01, 63.07, -7.97, 63.07, -6.88, 63.33, -5.99, 63.07, -4.79, 63.12, -3.59, 63.44, -2.71, 63.91, -2.29, 64.53, -2.34, 64.9, -2.66, 65.26, -3.44, 65.36, -4.32, 65.26, -5.26, 65.05, -5.73, 65.36, -7.13, 65.31, -8.44, 65, -9.32, 64.38, -9.74, 64.02, -9.73, 63.34, -10.72, 64.79, -10.88, 65.73, -10.57, 66.41, -9.79, 66.98, -8.33, 67.24, -6.98, 67.55, -6.15, 67.19, -5.37, 66.67, -3.18, 65.94, -1.88, 65.1, -1.25, 64.32, -1.04],
  [68.96, -1.88, 68.91, -2.81, 69.48, -2.92, 69.79, -3.54, 69.79, -5.62, 69.48, -6.3, 69.79, -7.13, 69.79, -9.32, 69.64, -9.79, 69.38, -10.05, 68.91, -10.05, 68.91, -10.99, 72.19, -11.35, 72.19, -10.42, 71.77, -10.31, 71.56, -9.95, 71.56, -7.71, 71.67, -7.55, 71.98, -7.55, 72.81, -7.76, 73.12, -8.18, 73.28, -8.85, 73.28, -10.62, 73.54, -11.3, 74.01, -11.62, 75.68, -11.77, 75.68, -10.83, 75.42, -10.78, 75.16, -10.42, 75, -8.33, 74.79, -7.97, 74.48, -7.66, 74.06, -7.5, 74.01, -7.34, 74.11, -6.82, 74.69, -6.67, 74.95, -6.35, 75.42, -5.21, 75.05, -3.96, 74.64, -3.12, 74.17, -2.66, 73.6, -2.44, 72.92, -3.42, 73.28, -4.06, 73.33, -5.42, 73.07, -6.09, 72.71, -6.35, 71.82, -6.3, 71.56, -6.15, 71.56, -3.38, 71.72, -3.18, 72.81, -3.35, 73.48, -2.36],
  [76.82, -2.92, 76.77, -3.85, 77.29, -4.06, 77.5, -4.74, 77.5, -6.62, 77.4, -7.13, 77.19, -7.4, 77.5, -8.33, 77.5, -10.31, 77.34, -10.88, 77.03, -11.15, 76.77, -11.09, 76.77, -12.08, 78.75, -12.4, 78.75, -11.46, 78.33, -11.25, 78.18, -10.73, 78.18, -5.68, 78.44, -5.42, 78.65, -5.99, 79.58, -12.55, 80.57, -12.76, 81.61, -6.51, 81.72, -6.2, 81.93, -6.15, 82.03, -6.3, 82.03, -11.25, 81.88, -11.77, 81.51, -11.93, 81.51, -12.92, 84.38, -13.38, 84.38, -12.45, 84.01, -12.4, 83.8, -12.19, 83.59, -11.35, 83.65, -9.22, 83.91, -8.75, 83.59, -7.71, 83.65, -5.68, 83.85, -5.26, 84.38, -5.21, 84.38, -4.27, 81.35, -3.75, 80.73, -8.65, 80.42, -8.85, 79.79, -3.44],
  [85.73, -4.53, 85.68, -5.52, 86.25, -5.68, 86.67, -6.41, 86.67, -8.54, 86.41, -9.06, 86.67, -9.9, 86.67, -12.19, 86.35, -12.81, 85.68, -12.76, 85.68, -13.7, 91.41, -15.05, 91.41, -11.93, 90.26, -11.67, 90.26, -12.76, 90.1, -13.28, 89.84, -13.59, 89.43, -13.65, 88.54, -13.44, 88.39, -13.12, 88.44, -10.62, 88.65, -10.47, 89.58, -10.73, 89.58, -9.48, 88.44, -9.17, 88.44, -6.41, 88.7, -6.25, 89.64, -6.56, 90.16, -7.34, 90.26, -8.8, 91.41, -9.06, 91.41, -5.88],
  [92.71, -6.15, 92.66, -7.08, 93.23, -7.24, 93.44, -7.45, 93.59, -8.07, 93.59, -10, 93.33, -10.68, 93.59, -11.67, 93.59, -13.65, 93.49, -14.06, 93.23, -14.38, 92.66, -14.38, 92.66, -15.26, 95.94, -16.2, 95.94, -15.26, 95.47, -15, 95.31, -14.38, 95.31, -12.6, 95.42, -12.34, 95.94, -12.4, 96.56, -12.66, 96.93, -13.18, 97.08, -13.96, 97.08, -15.68, 97.34, -16.35, 97.86, -16.77, 99.43, -17.19, 99.43, -16.25, 99.11, -16.09, 98.91, -15.57, 98.8, -13.7, 98.49, -13.12, 97.81, -12.55, 97.86, -12.08, 98.44, -11.93, 98.8, -11.56, 99.22, -10.57, 98.44, -8.38, 97.86, -7.76, 97.35, -7.49, 96.67, -8.33, 96.98, -8.75, 97.14, -9.27, 97.14, -10.37, 96.88, -11.04, 96.61, -11.25, 96.2, -11.25, 95.36, -10.94, 95.36, -8.12, 95.47, -7.97, 96.56, -8.24, 97.24, -7.4],
]
/** The same, coarser and without counters. */
const NAME_LOW = [
  [6.88, -4.84, 5.73, -6.04, 1.98, -6.62, 0.36, -8.65, 0.68, -10.99, 2.4, -11.46, 3.54, -10.52, 3.7, -9.17, 2.87, -9.12, 2.5, -9.84, 3.18, -9.95, 3.02, -10.52, 1.67, -11.09, 0.89, -10.42, 0.83, -9.06, 2.13, -7.6, 4.01, -7.08, 3.65, -17.08, 5.1, -15.99, 5.16, -7.19, 6.09, -6.98, 5.68, -14.74, 6.98, -14.27, 6.82, -9.38, 7.24, -8.96, 7.76, -9.32, 8.23, -14.12, 8.8, -14.48, 9.58, -13.54, 8.96, -12.81, 8.49, -8.18, 7.81, -7.92, 6.98, -8.44, 6.93, -6.46, 7.55, -6.04],
  [11.09, -6.77, 9.95, -7.6, 9.27, -9.95, 9.48, -11.88, 10.78, -13.02, 12.81, -11.51, 12.13, -10.57, 11.25, -11.93, 10.31, -11.62, 10.21, -11.15, 12.81, -9.01, 12.4, -7.45],
  [19.9, -3.33, 14.95, -4.38, 14.95, -5.31, 15.68, -5.21, 16.04, -5.78, 16.04, -11.62, 14.95, -12.55, 14.95, -13.54, 20.26, -12.45, 21.2, -11.46, 21.61, -9.74, 21.09, -8.54, 20.05, -8.33, 19.95, -7.81, 21.04, -7.03, 21.56, -5.42, 20.94, -3.65],
  [28.49, -2.08, 24.27, -2.71, 24.27, -3.65, 25.05, -3.7, 25.16, -4.69, 22.97, -12.03, 25.62, -11.67, 25.62, -10.68, 24.84, -10.42, 24.95, -9.06, 26.98, -8.65, 27.45, -9.63, 26.77, -11.51, 30.16, -11.04, 28.07, -4.27, 28.8, -3.02],
  [35.73, -1.3, 31.41, -1.77, 31.41, -2.71, 32.03, -2.71, 32.34, -3.54, 32.34, -8.91, 31.41, -9.95, 31.41, -10.88, 34.69, -10.57, 34.06, -7.08, 34.79, -6.77, 35.68, -7.29, 35.99, -10.1, 38.18, -10.26, 37.55, -6.93, 36.56, -6.2, 37.97, -3.54, 37.19, -1.77],
  [45.05, -0.73, 43.59, -0.83, 43.59, -1.77, 44.22, -2.24, 44.12, -7.19, 42.5, -0.89, 39.43, -1.09, 39.43, -2.03, 40.21, -2.71, 40.21, -8.44, 39.43, -9.27, 39.43, -10.21, 41.77, -10.1, 40.99, -8.07, 41.15, -3.33, 42.87, -10, 45, -9.9, 45, -2.5, 45.83, -1.67, 45.83, -0.73],
  [49.27, -0.47, 47.5, -1.98, 47.24, -4.79, 48.18, -6.2, 49.58, -7.03, 50.62, -6.82, 50.99, -8.18, 50.57, -8.85, 49.58, -8.96, 48.65, -7.55, 47.24, -7.55, 47.24, -9.95, 48.33, -9.95, 48.65, -9.22, 50.68, -10.16, 52.34, -8.75, 52.55, -5.83, 50.31, -3.7, 49.38, -3.91, 48.91, -2.45, 49.22, -1.77, 50.21, -1.56, 51.2, -3.28, 52.34, -3.23, 52.34, -0.78, 51.41, -0.78, 51.15, -1.35],
  [53.96, -0.83, 53.91, -4.12, 55.05, -4.17, 55.16, -2.29, 55.94, -2.03, 55.94, -8.38, 55, -9.06, 55, -10, 58.44, -10.16, 58.44, -9.17, 57.5, -8.38, 57.5, -2.24, 58.28, -2.34, 58.38, -4.27, 59.53, -4.32, 59.53, -1.04],
  [63.59, -1.04, 61.88, -2.19, 60.83, -5.57, 62.24, -9.84, 63.28, -10.68, 64.79, -10.88, 66.41, -9.79, 67.55, -6.15, 65.94, -1.88],
  [68.96, -1.88, 68.91, -2.81, 69.79, -3.54, 69.79, -9.32, 68.91, -10.05, 68.91, -10.99, 72.19, -11.35, 72.19, -10.42, 71.56, -9.95, 71.56, -7.71, 71.98, -7.55, 73.12, -8.18, 73.54, -11.3, 75.68, -11.77, 75, -8.33, 74.01, -7.34, 75.42, -5.21, 74.64, -3.12, 73.54, -2.4],
  [76.82, -2.92, 76.77, -3.85, 77.5, -4.74, 77.5, -10.31, 76.77, -11.09, 76.77, -12.08, 78.75, -12.4, 78.18, -10.73, 78.44, -5.42, 79.58, -12.55, 80.57, -12.76, 81.93, -6.15, 82.03, -11.25, 81.51, -12.92, 84.38, -13.38, 83.59, -11.35, 83.65, -5.68, 84.38, -5.21, 84.38, -4.27, 81.35, -3.75, 80.42, -8.85, 79.79, -3.44],
  [85.73, -4.53, 85.68, -5.52, 86.67, -6.41, 86.67, -12.19, 86.35, -12.81, 85.68, -12.76, 85.68, -13.7, 91.41, -15.05, 91.41, -11.93, 90.26, -11.67, 89.84, -13.59, 88.39, -13.12, 88.44, -10.62, 89.58, -10.73, 89.58, -9.48, 88.44, -9.17, 88.44, -6.41, 89.64, -6.56, 90.26, -8.8, 91.41, -9.06, 91.41, -5.88],
  [92.71, -6.15, 92.66, -7.08, 93.59, -8.07, 93.59, -13.65, 92.66, -14.38, 92.66, -15.26, 95.94, -16.2, 95.31, -14.38, 95.31, -12.6, 95.94, -12.4, 96.93, -13.18, 97.34, -16.35, 99.43, -17.19, 98.8, -13.7, 97.81, -12.55, 99.22, -10.57, 98.44, -8.38, 97.29, -7.45],
]
const pts = (a: number[]): Pt[] => a.reduce<Pt[]>((o, v, i) => (i % 2 ? (o[o.length - 1].push(v), o) : [...o, [v] as unknown as Pt]), [])
/** Plain capitals as strokes, a unit high; `w` is the advance. */
const ABC: Record<string, { w: number; d: (p: Pen) => void }> = {
  A: { w: 0.8, d: (p) => p.moveTo([0, 0]).lineTo([0.32, 1]).lineTo([0.64, 0]).moveTo([0.12, 0.32]).lineTo([0.52, 0.32]) },
  B: { w: 0.7, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).quadTo([0.52, 0.78], [0.3, 0.54], 3).lineTo([0, 0.54]).moveTo([0.3, 0.54]).quadTo([0.62, 0.27], [0.3, 0], 3).lineTo([0, 0]) },
  C: { w: 0.72, d: (p) => p.moveTo([0.56, 0.82]).quadTo([0.3, 1.14], [0.06, 0.75], 3).lineTo([0.06, 0.25]).quadTo([0.3, -0.14], [0.56, 0.18], 3) },
  E: { w: 0.62, d: (p) => p.moveTo([0.46, 0]).lineTo([0, 0]).lineTo([0, 1]).lineTo([0.46, 1]).moveTo([0, 0.52]).lineTo([0.38, 0.52]) },
  F: { w: 0.6, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.46, 1]).moveTo([0, 0.52]).lineTo([0.38, 0.52]) },
  G: { w: 0.78, d: (p) => p.moveTo([0.58, 0.82]).quadTo([0.3, 1.14], [0.06, 0.75], 3).lineTo([0.06, 0.25]).quadTo([0.3, -0.14], [0.58, 0.15], 3).lineTo([0.58, 0.45]).lineTo([0.34, 0.45]) },
  D: { w: 0.76, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.22, 1]).quadTo([0.56, 0.95], [0.56, 0.5], 3).quadTo([0.56, 0.05], [0.22, 0], 3).lineTo([0, 0]) },
  H: { w: 0.76, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.56, 0]).lineTo([0.56, 1]).moveTo([0, 0.5]).lineTo([0.56, 0.5]) },
  I: { w: 0.24, d: (p) => p.moveTo([0.04, 0]).lineTo([0.04, 1]) },
  K: { w: 0.72, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.54, 1]).lineTo([0, 0.42]).moveTo([0.18, 0.6]).lineTo([0.56, 0]) },
  N: { w: 0.76, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.56, 0]).lineTo([0.56, 1]) },
  O: { w: 0.8, d: (p) => p.circle([0.31, 0.5], 0.3, 0.5, 8) },
  R: { w: 0.72, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).quadTo([0.6, 0.75], [0.3, 0.48], 3).lineTo([0, 0.48]).moveTo([0.26, 0.48]).lineTo([0.56, 0]) },
  S: { w: 0.66, d: (p) => p.moveTo([0.48, 0.84]).quadTo([0.24, 1.12], [0.06, 0.78], 3).quadTo([0.05, 0.56], [0.28, 0.5], 2).quadTo([0.54, 0.4], [0.48, 0.2], 2).quadTo([0.24, -0.14], [0, 0.16], 3) },
  T: { w: 0.66, d: (p) => p.moveTo([0, 1]).lineTo([0.56, 1]).moveTo([0.28, 1]).lineTo([0.28, 0]) },
  U: { w: 0.76, d: (p) => p.moveTo([0, 1]).lineTo([0, 0.25]).quadTo([0.28, -0.22], [0.56, 0.25], 4).lineTo([0.56, 1]) },
  Y: { w: 0.7, d: (p) => p.moveTo([0, 1]).lineTo([0.28, 0.5]).lineTo([0.56, 1]).moveTo([0.28, 0.5]).lineTo([0.28, 0]) },
  ' ': { w: 0.4, d: () => {} },
}
type Place = (u: number, v: number, w: number) => V3
/** A line of capitals between u0 and u1, `h` high, its foot on `base(u)`. */
function line(p: Part, text: string, u0: number, u1: number, h: number, base: (u: number) => number, place: Place, w: number, weight = 0.2) {
  const wide = [...text].reduce((s, c) => s + ABC[c].w, 0) - 0.14, k = (u1 - u0) / wide, pen = new Pen()
  let x = 0
  for (const c of text) { const q = new Pen(); ABC[c].d(q); pen.add(q, x); x += ABC[c].w }
  strokes(p, pen.paths, { width: weight, depth: 0.001, flat: true, place: (u, v, e) => { const U = u0 + u * k; return place(U, base(U) + v * h, w + e) } })
}
/** The ride's name, `size` m wide from its left end at (u, v). */
function name(K: Kit, place: Place, u: number, v: number, size: number, w: number, bow = 0) {
  const s = size / 100
  for (const q of K.fine ? NAME : NAME_LOW) cutout(K.red, pts(q), (x, y, e) => place(u + x * s, v + y * s * 1.12 - bow * ((x - 57) / 50) ** 2, e), w)
}

/** The billboard, 8.7 m long, seen from the path to its west: `u` runs from its north end. The train crashes through a hole in it. */
const BOARD = { x: -5.9, y: 10.39, t: unit([-0.4657, -0.885, 0]) as V3, W: 8.7, H: 4.75, z: 35.87 }
const GAP: Pt[] = [[0.48, 0], [0.64, 0.24], [0.47, 0.61], [1.01, 1.28], [0.91, 1.54], [1.3, 1.81], [1.05, 2.13], [1.45, 2.05], [1.36, 2.4], [1.69, 2.58], [1.55, 2.79], [1.72, 2.95], [1.51, 3.29], [1.9, 3.1], [1.83, 2.97], [2.1, 2.78], [2.07, 2.64], [2.4, 2.45], [2.58, 2.2], [2.95, 1.95], [3.13, 2.18], [3.28, 2.05], [3.27, 1.6], [3.55, 1.38], [3.22, 1.27], [3.45, 0.99], [3.28, 0.88], [3.63, 0.78], [3.85, 0]]
const GAP_LOW: Pt[] = [[0.5, 0], [0.9, 1.3], [1.5, 3.1], [2.5, 2.25], [3.3, 1.9], [3.8, 0]]
function billboard(K: Kit) {
  const fine = K.fine, { t, W, H } = BOARD, n: V3 = unit([t[1], -t[0], 0]), P: Place = (u, v, w) => [BOARD.x + t[0] * u + n[0] * w, BOARD.y + t[1] * u + n[1] * w, Math.max(0, Z(BOARD.z) + v)]
  const gap = fine ? GAP : GAP_LOW
  cutout(K.sky, [[0, 0], ...gap, [W, 0], [W, H], [0, H]], P, 0, -0.2, K.brown)
  // The frame, its foot broken off where the train comes through.
  const bar = (u0: number, u1: number, v0: number, v1: number, w1 = 0.16, w0 = -0.24) => slab(K.brown, P((u0 + u1) / 2, (v0 + v1) / 2, (w0 + w1) / 2), mul(t, (u1 - u0) / 2), [0, 0, (v1 - v0) / 2], mul(n, (w1 - w0) / 2))
  bar(-0.1, W + 0.1, H - 0.4, H + 0.05); bar(-0.1, 0.36, -0.1, H - 0.4); bar(W - 0.4, W + 0.1, -0.1, H - 0.4); bar(3.95, W - 0.4, -0.1, 0.4)
  // Boards nailed under it and the posts it stands on.
  if (fine) { bar(-0.2, 0.7, -0.75, -0.25, 0.1); bar(4.05, W + 0.3, -0.7, -0.2, 0.1); bar(5, W + 0.2, -1.35, -0.95, 0.1) }
  for (const u of [0.15, 4.6, 6.6, W - 0.15]) { const q = P(u, -4, -0.12); if (free([[q[0], q[1], 0], P(u, 0, -0.12)], 0.15, 0, 0)) slab(K.brown, mul(add([q[0], q[1], 0], P(u, 0.1, -0.12)), 0.5), mul(t, 0.14), mul(n, 0.12), [0, 0, P(u, 0.1, 0)[2] / 2], 'dD') }
  // The picture.
  const art = (p: Part, q: Pt[], w = 0.02) => cutout(p, q, P, w)
  art(K.cream, [[0.85, 3.97], [1.54, 3.8], [2.71, 3.77], [4.19, 3.98], [5.24, 4.05], [6.02, 4], [5.81, 3.29], [4.48, 3.3], [3.22, 3.14], [2.27, 3.02], [1.53, 3.1], [0.69, 3.34]])
  art(K.green, [[4.34, 0.42], [5.11, 0.67], [6.83, 0.98], [8.29, 0.77], [8.29, 0.42]])
  art(K.cream, [[5.96, 3.58], [6.65, 3.63], [6.66, 1.14], [5.4, 1.33]], 0.03)
  { // The painted tower's checks lean with it.
    const rows = fine ? 11 : 5, cols = fine ? 6 : 3, q = (a: number, b: number): Pt => { const y0 = 1.33 + (3.58 - 1.33) * b, l = 5.4 + 0.56 * b, r = 6.66 - 0.01 * b, y1 = 1.14 + 2.49 * b; return [l + (r - l) * a, y0 + (y1 - y0) * a] }
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) if ((i + j) % 2) art(K.red, [q(j / cols, i / rows), q((j + 1) / cols, i / rows), q((j + 1) / cols, (i + 1) / rows), q(j / cols, (i + 1) / rows)], 0.05)
  }
  art(K.red, [[6.76, 1.98], [7.43, 2.2], [8.1, 2.04], [7.92, 0.84], [7.46, 0.58], [6.92, 0.79]], 0.03); art(K.cream, [[6.86, 1.9], [7.43, 2.1], [8, 1.94], [7.84, 0.9], [7.45, 0.68], [7, 0.86]], 0.05)
  // Goofy in his flying helmet, thumb up, and his monkey.
  art(K.brown, [[3.62, 1.05], [3.6, 1.6], [3.39, 1.83], [3.98, 1.95], [4.35, 1.56], [4.47, 1.05], [4.33, 0.84]], 0.03); art(K.dark, [[3.34, 2.4], [3.4, 2.68], [3.48, 3], [3.76, 2.95], [3.84, 2.64], [3.6, 2.35]], 0.03)
  art(K.blue, [[3.22, 2.8], [3.23, 3.09], [3.62, 3.25], [3.8, 3.07], [3.76, 2.94], [3.48, 3.0], [3.36, 2.5]], 0.05); art(K.wood, [[3.42, 2.66], [3.65, 2.5], [4.05, 2.58], [4.28, 2.46], [4.21, 2.26], [3.76, 2.14], [3.52, 2.18], [3.39, 2.35]], 0.06)
  if (fine) {
    art(K.cream, [[3.54, 2.84], [3.65, 3], [3.76, 2.88], [3.74, 2.6], [3.65, 2.55]], 0.07); art(K.dark, [[3.64, 2.78], [3.71, 2.8], [3.71, 2.64], [3.65, 2.63]], 0.08); art(K.dark, [[4.04, 2.68], [4.14, 2.84], [4.27, 2.78], [4.26, 2.6], [4.15, 2.52]], 0.08); art(K.cream, [[3.84, 2.16], [3.99, 2.19], [3.98, 2.08], [3.85, 2.06]], 0.07)
    art(K.wood, [[3.52, 2.08], [3.96, 2.14], [4.02, 2], [3.78, 1.8], [3.58, 1.85]], 0.05); art(K.dark, [[4.67, 1.79], [4.72, 2], [4.73, 2.33], [4.86, 2.3], [4.92, 1.98], [5.27, 1.93], [5.23, 1.56], [4.81, 1.59]], 0.05)
    art(K.green, [[4.33, 0.84], [4.83, 0.99], [5.46, 1.19], [5.68, 0.97], [5.11, 0.6], [5.01, 0.45], [4.39, 0.45]], 0.04); art(K.shingle, [[4.42, 1.35], [4.6, 1.6], [4.9, 1.62], [5.13, 1.5], [5.22, 1.17], [4.94, 1], [4.62, 1.12]], 0.06); art(K.blue, [[4.45, 1.55], [4.62, 1.8], [4.85, 1.75], [4.82, 1.62], [4.58, 1.55]], 0.07)
    art(K.blue, [[5.4, 1.33], [6.66, 1.14], [6.65, 0.95], [5.45, 1.15]], 0.04); for (const [a, b] of [[5.45, 5.95], [6.6, 6.6], [6.05, 6.55], [6.6, 6.1]]) strokes(K.cream, [[[a, 1.1], [b, 0.5]]], { figure: true, width: 0.05, depth: 0.05, flat: true, place: P })
    // The biplanes.
    for (const [x, y, k] of [[7.28, 3.2, 1], [7.55, 2.42, 0.6]]) { const q = (a: number, b: number): Pt => [x + (a * 0.56 - b * 0.83) * k, y + (a * 0.83 + b * 0.56) * k], wing = (d: number): Pt[] => [q(-0.62, d - 0.1), q(0.62, d - 0.1), q(0.62, d + 0.1), q(-0.62, d + 0.1)]; art(K.cream, wing(0.24), 0.04); art(K.cream, wing(-0.12), 0.04); art(K.red, [q(-0.16, 0.2), q(0.16, 0.2), q(0.06, -0.45), q(-0.06, -0.45)], 0.06); art(K.dark, Array.from({ length: 7 }, (_, i): Pt => q(0.14 * Math.cos((i / 7) * 2 * Math.PI), 0.2 + 0.14 * Math.sin((i / 7) * 2 * Math.PI))), 0.07) }
    line(K.dark, 'STORYBOOK CIRCUS', 1.45, 3.3, 0.19, () => 3.98, P, 0.03)
    for (const [i, y] of [1.72, 1.5, 1.22, 0.96].entries()) strokes(K.red, [[[7.16 + (i % 2) * 0.08, y], [7.72 - (i % 2) * 0.08, y]]], { width: 0.1, depth: 0.06, flat: true, place: P })
  }
  name(K, P, 1, 3.88, 4.85, 0.05)
  for (const u of [1.64, 3.19, 4.7, 6.31, 7.76]) lamp(K, K.brown, P(u, H, 0), P(u, H + 0.32, 0.75), 0.27)
}

/** The entrance sign between its two poles: `u` runs from the north pole, 6 m to the south one. It faces the plaza to the west. */
function entrance(K: Kit) {
  const fine = K.fine, t = unit([-2.1, -5.6, 0]), n: V3 = [t[1], -t[0], 0], P: Place = (u, v, w) => [-4.4 + t[0] * u + n[0] * w, 37.8 + t[1] * u + n[1] * w, Math.max(0, Z(35.15) + v)], W = 6
  for (const u of [0, W]) {
    const q = (v: number) => P(u, v, 0)
    tube(K.blue, [q(-5), q(-2.5)], [0.3, 0.2], fine ? 4 : 3); tube(K.red, [q(-2.5), q(1.55)], [0.15, 0.13], round(K, 9), true); tube(K.blue, [q(1.55), q(2.6)], [0.075, 0.07], round(K, 6)); if (fine) tube(K.wood, [q(2.6), q(2.75)], [0.1, 0.06], 6, true)
  }
  const top = (u: number) => 1.32 - 0.62 * ((u - W / 2) / (W / 2)) ** 2, m = fine ? 10 : 4, bow = Array.from({ length: m + 1 }, (_, i): Pt => { const u = W - 0.12 - ((W - 0.24) * i) / m; return [u, top(u)] })
  cutout(K.wood, [[0.12, 0], [W - 0.12, 0], ...bow], P, 0.08, -0.08)
  // The ribbon under the name.
  cutout(K.wood, [[1.2, -0.16], [4.85, -0.16], [4.85, 0.24], [1.2, 0.24]], P, 0.14, 0.06)
  name(K, P, 0.32, 1.12, 5.45, 0.1)
  if (fine) {
    for (const s of [-1, 1]) { const c = 3 + s * 1.83; cutout(K.wood, [[c, 0.12], [c + s * 0.75, 0.1], [c + s * 0.55, -0.04], [c + s * 0.8, -0.22], [c, -0.24]], P, 0.05, -0.02) }
    line(K.blue, 'GOOFY', 1.32, 2.25, 0.25, () => -0.08, P, 0.15, 0.24); line(K.red, 'AS THE', 2.36, 2.66, 0.1, () => 0, P, 0.15); line(K.blue, 'GREAT GOOFINI', 2.76, 4.74, 0.25, () => -0.08, P, 0.15, 0.24)
    // Scrolls along the top, and the roundel with its G and propeller.
    for (const s of [-1, 1]) { const S = Array.from({ length: 13 }, (_, i): Pt => { const u = 3 + s * (0.5 + i * 0.185); return [u, top(u) + 0.07 + 0.05 * Math.sin(i * 1.55)] }); strokes(K.wood, [S], { width: 0.17, depth: 0.14, back: true, place: (u, v, w) => P(u, v, w - 0.05) }) }
    line(K.red, 'FEATURING', 2.5, 3.6, 0.1, () => 0.3, P, 0.09)
  }
  { const disc = (r: number, k = fine ? 14 : 6): Pt[] => Array.from({ length: k }, (_, i): Pt => [3 + r * Math.cos((i / k) * 2 * Math.PI), 1.42 + r * Math.sin((i / k) * 2 * Math.PI)])
    cutout(K.red, disc(0.42), P, 0.18, -0.06); if (fine) { cutout(K.blue, disc(0.33), P, 0.2); line(K.wood, 'G', 2.86, 3.14, 0.42, () => 1.21, P, 0.22, 0.26); cutout(K.cream, [[2.62, 2.0], [2.72, 2.02], [2.98, 1.5], [3.28, 0.86], [3.38, 0.8], [3.36, 0.94], [3.05, 1.46]], P, 0.28, 0.24) } }
  // Hanging pennants, the lamps, his trousers and socks out to dry.
  for (const [a, b, s] of [[0.2, 2.15, 1], [3.85, 5.8, -1]]) cutout(K.blue, [[a, -0.95], [b, -0.8], [b - (s > 0 ? 0.25 : 0), -0.6], [b, -0.3], [a, -0.42], [a + (s < 0 ? 0.25 : 0), -0.66]], P, 0.05, -0.03)
  if (fine) { line(K.red, 'STAND BY', 0.55, 1.35, 0.17, () => -0.66, P, 0.07, 0.24); cutout(K.cream, Array.from({ length: 9 }, (_, i): Pt => [4.35 + 0.18 * Math.cos((i / 9) * 2 * Math.PI), -0.62 + 0.18 * Math.sin((i / 9) * 2 * Math.PI)]), P, 0.07); cutout(K.dark, [[1.45, -0.74], [1.85, -0.72], [1.85, -0.5], [1.45, -0.52]], P, 0.07) }
  for (const u of [0.85, 1.85, 4.15, 5.15]) lamp(K, K.red, P(u, top(u) - 0.1, -0.05), P(u, 1.95, 0.55), 0.25)
  if (fine) for (const u of [-0.75, W + 0.75]) lamp(K, K.red, P(u < 0 ? 0 : W, -0.45, 0.1), P(u, -0.35, 0.1), 0.24)
  if (fine) {
    for (const v of [0, 0.22]) tube(K.red, [P(0, 2.35, 0), P(-0.55, 2.3, v - 0.1), P(-1.05, 2.22, v - 0.1), P(-1.7, 2.15, v - 0.1)], [0.05, 0.16, 0.13, 0.14], 6, true)
    for (const v of [2.4, 2.1]) tube(K.sky, [P(W, v, 0), P(W - 0.5, v + 0.02, 0), P(W - 1, v - 0.02, 0), P(W - 1.35, v - 0.05, 0)], [0.02, 0.09, 0.08, 0.05], 5, true)
  } else poly(K.red, [P(0, 2.45, 0), P(0, 2.2, 0), P(-1.6, 2, 0), P(-1.6, 2.3, 0)], n, true)
  // The booth under it, with a striped awning either side.
  const B: At = { ...((): { x: number; y: number } => { const q = P(3, 0, -0.9); return { x: q[0], y: q[1] } })(), deg: (Math.atan2(t[1], t[0]) * 180) / Math.PI }
  box(K.red, B, [-0.75, 0.75], [-0.5, 0.5], [31.58, 33.9], 'd')
  if (fine) { cutout(K.red, [[-0.95, 0], [0.95, 0], [1, 0.5], [0.62, 0.75], [0.6, 1.25], [0.2, 1.5], [-0.2, 1.5], [-0.6, 1.25], [-0.62, 0.75], [-1, 0.5]], (u, v, w) => P(3 + u, v - 1.5, w - 0.38), 0.06, -0.06); cutout(K.sky, Array.from({ length: 10 }, (_, i): Pt => [0.38 * Math.cos((i / 10) * 2 * Math.PI), 0.85 + 0.5 * Math.sin((i / 10) * 2 * Math.PI)]), (u, v, w) => P(3 + u, v - 1.5, w - 0.38), 0.08) }
  const stripes = fine ? 7 : 2
  for (const s of [-1, 1]) for (let i = 0; i < stripes; i++) { const a = 3 + s * (0.75 + (1.75 * i) / stripes), b = 3 + s * (0.75 + (1.75 * (i + 1)) / stripes), p = i % 2 ? K.cream : K.blue; poly(p, [P(a, -1.35, -0.6), P(b, -1.42, -0.6), P(b, -1.72, 0.1), P(a, -1.65, 0.1)], add(UP, n), true); if (fine) poly(p, [P(a, -1.65, 0.1), P(b, -1.72, 0.1), P(b, -1.92, 0.1), P(a, -1.85, 0.1)], n, true) }
  if (fine) for (const u of [0.6, W - 0.6]) tube(K.brown, [P(u, -5, 0.05), P(u, -1.7, 0.05)], [0.05, 0.05], 4)
}

// ------------------------------------------------------------ buildings ----
/** The station: `u` runs with the train, south-east; the ridge lies half a metre right of the track. */
const STATION: At = { x: 9.55, y: 13.75, deg: -40.8 }
function station(K: Kit) {
  const fine = K.fine, A = STATION, [U, V] = dirs(A), E = 7.3, RIDGE = 39.7, EAVE = 36.7, m = -0.5, half = 5.1, q = (u: number, v: number, z: number) => put(A, u, v, z)
  // Shingles, with a thick edge and the boards under them.
  for (const s of [1, -1]) {
    const e = m + s * half, o = unit(add(mul(V, s * (RIDGE - EAVE)), mul(UP, half)))
    poly(K.shingle, [q(-E, m, RIDGE), q(E, m, RIDGE), q(E, e, EAVE), q(-E, e, EAVE)], o)
    poly(K.brown, [q(-E, m, RIDGE - 0.22), q(E, m, RIDGE - 0.22), q(E, e, EAVE - 0.22), q(-E, e, EAVE - 0.22)], mul(o, -1))
    poly(K.brown, [q(-E, e, EAVE), q(E, e, EAVE), q(E, e, EAVE - 0.22), q(-E, e, EAVE - 0.22)], mul(V, s))
    // Bargeboards.
    for (const g of [-1, 1]) { const a = q(g * E, m, RIDGE), b = q(g * E, e, EAVE), d = (p: V3, z: number, w: number) => add(add(p, mul(U, g * w)), [0, 0, z]); poly(K.cream, [d(a, 0.04, 0.05), d(b, 0.04, 0.05), d(b, -0.36, 0.05), d(a, -0.36, 0.05)], mul(U, g)); if (fine) poly(K.cream, [d(a, -0.36, 0.05), d(b, -0.36, 0.05), d(b, -0.36, -0.12), d(a, -0.36, -0.12)], mul(UP, -1)); poly(K.cream, [d(a, 0.04, 0.05), d(b, 0.04, 0.05), d(b, 0.04, -0.12), d(a, 0.04, -0.12)], UP) }
  }
  // Red gables over an arched way through for the train, trimmed in cream.
  const n = fine ? 10 : 4, arc = (r: number) => Array.from({ length: n + 1 }, (_, i): Pt => [-r * Math.cos((i / n) * Math.PI), 35.55 + r * 0.72 * Math.sin((i / n) * Math.PI)]), W = 4.5
  for (const g of [-1, 1]) {
    const place = (d: number): Place => (u, v, w) => q(g * (E - 0.55 + d + w), m + u, v)
    cutout(K.red, [[-W, 35.55], ...arc(2.75), [W, 35.55], [W, EAVE + 0.2], [0, RIDGE - 0.25], [-W, EAVE + 0.2]], place(0), 0, -0.12)
    const a = arc(2.95), b = arc(2.6); for (let i = 0; i < n; i++) { const pq = place(0.05); poly(K.cream, [pq(...a[i], 0), pq(...a[i + 1], 0), pq(...b[i + 1], 0), pq(...b[i], 0)], mul(U, g)); if (fine) poly(K.cream, [pq(...b[i], 0), pq(...b[i + 1], 0), pq(...b[i + 1], -0.2), pq(...b[i], -0.2)], sub(pq(0, 35.3, 0), pq(...b[i], 0))) }
    // Barn doors thrown open beside the way.
    if (fine) for (const s of [-1, 1]) { const door = (u: number, v: number, w: number) => add(place(0.08)(s * 2.8 + s * u * 0.92, v, 0), mul(U, g * (w + u * 0.35))); cutout(K.red, [[0, 34.3], [1.3, 34.3], [1.3, 36.2], [0, 35.8]], door, 0.04, -0.04); strokes(K.cream, [[[0.06, 34.36], [1.24, 34.36], [1.24, 36.1], [0.06, 35.72], [0.06, 34.36]], [[0.06, 35.72], [1.24, 34.36]]], { figure: true, width: 0.13, depth: 0.06, flat: true, place: door }) }
  }
  // Big cream posts and beams; the platform on either side of the track.
  const cols = fine ? [-6.6, -2.4, 2.9, 6.6] : [-6.6, 6.6]
  for (const v of [m - 4.35, m + 4.35]) { for (const u of cols) box(K.cream, A, [u - 0.18, u + 0.18], [v - 0.18, v + 0.18], [31.58, EAVE + 0.1], 'dD'); if (fine) box(K.cream, A, [-6.7, 6.7], [v - 0.14, v + 0.14], [36.2, 36.6]) }
  if (fine) for (const u of [-6.68, 6.68]) for (const v of [-2.95, 1.95]) box(K.cream, A, [u - 0.17, u + 0.17], [v - 0.17, v + 0.17], [31.58, 35.7], 'dD')
  box(K.brown, A, [-6.5, 6.3], [1.08, 4.3], [31.58, 34.22], 'd'); box(K.brown, A, [-6.5, 6.3], [-5.2, -1.08], [31.58, 34.22], 'd')
  // Board walls along part of both sides.
  for (const [v, u0, u1] of fine ? [[m + 4.3, -2.4, 0.9], [m - 4.3, -2.4, 2.9]] : [[m + 4.3, -2.4, 0.9]]) box(K.red, A, [u0, u1], [v - 0.07, v + 0.07], [34.2, 36.4], 'dD')
  // The corrugated barrel vault that crosses under the main roof.
  const c = 1.65, k = fine ? 8 : 4, vr = 2.15, vz = 36.55, V0 = -6.45, V1 = 6.6, P = (i: number, v: number, e = 0) => { const g = (i / k) * Math.PI; return q(c - (vr + e) * Math.cos(g), v, vz + (2.05 + e) * Math.sin(g)) }
  for (let i = 0; i < k; i++) {
    const out = sub(mul(add(P(i, 0), P(i + 1, 0)), 0.5), q(c, 0, vz))
    for (const [a, b] of [[V0, -1.6], [0.8, V1]]) { poly(K.cream, [P(i, a), P(i + 1, a), P(i + 1, b), P(i, b)], out); poly(K.brown, [P(i, a, -0.12), P(i + 1, a, -0.12), P(i + 1, b, -0.12), P(i, b, -0.12)], mul(out, -1)) }
    for (const [v, s] of [[V0, -1], [V1, 1]]) { poly(K.cream, [P(i, v), P(i + 1, v), P(i + 1, v, -0.35), P(i, v, -0.35)], mul(V, s)); poly(K.red, [P(i, v - s * 0.3, -0.12), P(i + 1, v - s * 0.3, -0.12), q(c, v - s * 0.3, vz)], mul(V, s)) }
  }
  for (const v of [V0 + 0.3, V1 - 0.3]) for (const u of [c - vr + 0.1, c + vr - 0.1]) box(K.cream, A, [u - 0.16, u + 0.16], [v - 0.16, v + 0.16], [31.58, vz], 'dD')
  // The eight-sided cupola on the ridge, a little narrower at its head.
  { const C = (z: number) => q(-0.7, -0.35, z), s = fine ? 8 : 4
    tube(K.red, [C(38.6), C(41.1)], [1.35, 1.02], s); tube(K.cream, [C(41.05), C(41.25)], [1.12, 1.12], s, 'both'); if (fine) tube(K.dark, [C(41.2), C(41.62)], [0.92, 0.92], s); else tube(K.shingle, [C(41.2), C(41.62)], [0.92, 0.92], s); tube(K.shingle, [C(41.6), C(42.45)], [1.55, 0.05], s); tube(K.brown, [C(41.62), C(41.58)], [1.55, 0.3], s) }
  if (fine) for (const u of [-5.4, 5.4]) lamp(K, K.brown, q(u, m, 38.8), q(u, m, 36.9), 0.26)
}
/** The Great Goofini's maintenance barn: plain walls under a pale standing-seam roof. */
function barn(K: Kit) {
  const A: At = { x: 14.75, y: -21.75, deg: -106.6 }, [U, V] = dirs(A), E = 9.9, half = 5.4, m = 0.1, q = (u: number, v: number, z: number) => put(A, u, v, z), RIDGE = 41.3, EAVE = 38.1
  const ring = ([[-E + 0.4, m - 5], [E - 0.4, m - 5], [E - 0.4, m + 5], [-E + 0.4, m + 5]] as P2[]).map(([u, v]): P2 => { const p = q(u, v, 0); return [p[0], p[1]] })
  walls(K.cream, ring, 0, Z(EAVE + 0.15))
  for (const s of [1, -1]) {
    const o = unit(add(mul(V, s * (RIDGE - EAVE)), mul(UP, half))), e = m + s * half
    poly(K.rail, [q(-E, m, RIDGE), q(E, m, RIDGE), q(E, e, EAVE), q(-E, e, EAVE)], o); poly(K.cream, [q(-E, m, RIDGE - 0.15), q(E, m, RIDGE - 0.15), q(E, e, EAVE - 0.15), q(-E, e, EAVE - 0.15)], mul(o, -1)); poly(K.rail, [q(-E, e, EAVE), q(E, e, EAVE), q(E, e, EAVE - 0.15), q(-E, e, EAVE - 0.15)], mul(V, s))
    if (K.fine) for (let u = -E + 1.1; u < E; u += 1.1) slab(K.rail, add(mul(add(q(u, m, RIDGE), q(u, e, EAVE)), 0.5), mul(o, 0.04)), mul(U, 0.05), mul(sub(q(u, e, EAVE), q(u, m, RIDGE)), 0.5), mul(o, 0.04), 'dbB')
  }
  for (const g of [-1, 1]) { poly(K.cream, [q(g * (E - 0.4), m - 5, EAVE + 0.1), q(g * (E - 0.4), m + 5, EAVE + 0.1), q(g * (E - 0.4), m, RIDGE - 0.1)], mul(U, g)); for (const s of [1, -1]) poly(K.rail, [q(g * E, m, RIDGE), q(g * E, m + s * half, EAVE), q(g * E, m + s * half, EAVE - 0.15), q(g * E, m, RIDGE - 0.15)], mul(U, g)) }
}
/** The Great Goofini's cannon on its wagon, between the entrance and the station. */
function cannon(K: Kit) {
  const A: At = { x: 3.4, y: 24.6, deg: 30 }, fine = K.fine, q = (u: number, v: number, z: number) => put(A, u, v, z), G = 32.7
  box(K.brown, A, [-1.7, 1.5], [-0.8, 0.8], [G + 0.35, G + 0.55], '')
  const a = q(-0.8, 0, G + 1.1), b = q(1.45, 0, G + 2.75), d = unit(sub(b, a)), n = round(K, 10) + (fine ? 0 : 2)
  tube(K.cream, [a, b], [0.42, 0.58], n); tube(K.red, [sub(b, mul(d, 0.16)), b], [0.62, 0.66], n); tube(K.dark, [b, sub(b, mul(d, 0.25))], [0.6, 0.5], n, true); poly(K.cream, Array.from({ length: 8 }, (_, i) => add(a, add(mul(cross(d, dirs(A)[1]), 0.42 * Math.cos((i / 8) * 2 * Math.PI)), mul(dirs(A)[1], 0.42 * Math.sin((i / 8) * 2 * Math.PI))))), mul(d, -1))
  for (const s of [1, -1]) { cutout(K.red, [[-1.2, 0.55], [0.9, 0.55], [0.35, 1.05], [0.2, 1.9], [-0.35, 1.95], [-0.5, 1.1]], (u, v, w) => q(u, s * (0.6 + w), G + v), 0.06, -0.06); for (const u of [-1.4, 1.2]) tube(fine ? K.dark : K.brown, [q(u, s * 0.7, G + 0.3), q(u, s * 0.84, G + 0.3)], [0.32, 0.32], round(K, 8) + (fine ? 0 : 2), true) }
  if (fine) { const ball = (p: Part, u: number, v: number, z: number) => tube(p, [q(u, v, z - 0.29), q(u, v, z - 0.18), q(u, v, z), q(u, v, z + 0.18), q(u, v, z + 0.29)], [0.05, 0.22, 0.29, 0.22, 0.05], 8); ball(K.dark, 0.1, -1.35, G + 0.25); ball(K.dark, 0.7, -1.35, G + 0.25); ball(K.red, 0.4, -1.3, G + 0.72) }
}

// --------------------------------------------------------------- train ----
const PITCH = 1.42
/** Goofy's homemade biplane: a radial engine and propeller in front, red tubs, wings over every other gap, a tail fin. */
function plane(): CarParts[] {
  const make = (draw: (k: Kit) => void): CarParts => { const k = kit(true); draw(k); return (Object.keys(COLOUR) as Key[]).filter((c) => k[c].triangles).map((c) => ({ part: k[c], material: { ...COLOUR[c], floodlight: undefined } })) }
  const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0]
  const tub = (k: Kit, x0 = -0.66, x1 = 0.6) => {
    // The side falls in a curve from the seat's back to the door.
    const side: Pt[] = [[x0, 0.3], [x1, 0.3], [x1, 0.92], [x1 - 0.18, 0.92], [x1 - 0.32, 0.72], [x0 + 0.42, 0.68], [x0 + 0.26, 0.9], [x0 + 0.16, 1.1], [x0, 1.1]]
    for (const s of [1, -1]) cutout(k.red, side, (u, v, w) => [u, s * (0.52 + w), v], 0.05, -0.02, k.brown)
    poly(k.red, [[x1, -0.55, 0.3], [x1, 0.55, 0.3], [x1, 0.55, 0.92], [x1, -0.55, 0.92]], X); poly(k.red, [[x1, -0.55, 0.92], [x1, 0.55, 0.92], [x1 - 0.18, 0.55, 0.92], [x1 - 0.18, -0.55, 0.92]], UP); poly(k.brown, [[x1 - 0.18, -0.5, 0.92], [x1 - 0.18, 0.5, 0.92], [x1 - 0.18, 0.5, 0.45], [x1 - 0.18, -0.5, 0.45]], mul(X, -1))
    slab(k.brown, [x0 + 0.08, 0, 0.8], mul(X, 0.08), mul(Y, 0.5), [0, 0, 0.42]); for (const v of [-0.33, 0, 0.33]) slab(k.brown, [x0 + 0.08, v, 1.25], mul(X, 0.075), mul(Y, 0.13), [0, 0, 0.05], 'd')
    slab(k.brown, [x0 + 0.38, 0, 0.55], mul(X, 0.24), mul(Y, 0.5), [0, 0, 0.09], 'd'); poly(k.dark, [[x0, -0.55, 0.3], [x1, -0.55, 0.3], [x1, 0.55, 0.3], [x0, 0.55, 0.3]], mul(UP, -1), true)
    slab(k.dark, [(x0 + x1) / 2, 0, 0.18], mul(X, 0.5), mul(Y, 0.4), [0, 0, 0.1], 'D'); for (const s of [1, -1]) tube(k.dark, [[-0.35, s * 0.38, 0.1], [-0.35, s * 0.52, 0.1]], [0.1, 0.1], 7, 'both')
  }
  /** The wing across the riders' heads on its four struts, and the stubs of the lower one. */
  const wings = (k: Kit, x: number) => {
    const edge = (y: number): [number, number] => { const e = 1 - 0.35 * (Math.abs(y) / 0.98) ** 4; return [x + 0.34 * e, x - 0.34 * e] }, L = [-0.98, -0.6, 0, 0.6, 0.98]
    for (let i = 0; i + 1 < L.length; i++) { const [a0, a1] = edge(L[i]), [b0, b1] = edge(L[i + 1]), z = (y: number) => 1.52 + 0.05 * (1 - (y / 0.98) ** 2)
      poly(k.cream, [[a0, L[i], z(L[i])], [b0, L[i + 1], z(L[i + 1])], [b1, L[i + 1], z(L[i + 1])], [a1, L[i], z(L[i])]], UP); poly(k.cream, [[a0, L[i], z(L[i]) - 0.12], [b0, L[i + 1], z(L[i + 1]) - 0.12], [b1, L[i + 1], z(L[i + 1]) - 0.12], [a1, L[i], z(L[i]) - 0.12]], mul(UP, -1)); poly(k.cream, [[a0, L[i], z(L[i])], [b0, L[i + 1], z(L[i + 1])], [b0, L[i + 1], z(L[i + 1]) - 0.12], [a0, L[i], z(L[i]) - 0.12]], X); poly(k.cream, [[a1, L[i], z(L[i])], [b1, L[i + 1], z(L[i + 1])], [b1, L[i + 1], z(L[i + 1]) - 0.12], [a1, L[i], z(L[i]) - 0.12]], mul(X, -1)) }
    for (const s of [1, -1]) { slab(k.cream, [x, s * 0.98, 1.46], mul(X, 0.22), mul(Y, 0.02), [0, 0, 0.05]); for (const e of [0.14, -0.14]) tube(k.dark, [[x + e * 0.8, s * 0.66, 0.42], [x + e, s * 0.82, 1.44]], [0.03, 0.03], 4); slab(k.cream, [x, s * 0.74, 0.4], mul(X, 0.24), mul(Y, 0.2), [0, 0, 0.05]) }
  }
  const car = make((k) => tub(k)), winged = make((k) => { tub(k); wings(k, 0.62) })
  const head = make((k) => {
    tub(k, -0.66, 0.35)
    const ring = (x: number, a: number, b: number): V3[] => Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * 2 * Math.PI, c = Math.cos(g), s = Math.sin(g), e = 1 / (Math.abs(c) ** 3 + Math.abs(s) ** 3) ** (1 / 3); return [x, a * c * e, 0.62 + b * s * e] })
    const S: [V3[], Part][] = [[ring(0.35, 0.55, 0.32), k.red], [ring(0.8, 0.55, 0.35), k.rail], [ring(1.02, 0.56, 0.37), k.rail], [ring(1.14, 0.46, 0.3), k.dark]]
    for (let j = 0; j + 1 < S.length; j++) for (let i = 0; i < 12; i++) { const a = S[j][0], b = S[j + 1][0], h = (i + 1) % 12; poly(S[j][1], [a[i], a[h], b[h], b[i]], [j === 2 ? 0.8 : 0.05, a[i][1] + a[h][1], a[i][2] + a[h][2] - 1.24]) }
    poly(k.dark, S[2][0].map(([, y, z]): V3 => [1.04, y * 0.84, 0.62 + (z - 0.62) * 0.84]), X); for (let i = 0; i < 7; i++) { const g = (i / 7) * 2 * Math.PI; tube(k.rail, [[1.07, 0, 0.62], [1.07, 0.4 * Math.cos(g), 0.62 + 0.27 * Math.sin(g)]], [0.03, 0.035], 3) }
    tube(k.dark, [[1.05, 0, 0.62], [1.22, 0, 0.62]], [0.09, 0.05], 7, true); for (const s of [1, -1]) poly(k.cream, [[1.18, s * 0.02, 0.62], [1.18, s * 0.24, 0.62 + s * 0.2], [1.19, s * 0.3, 0.62 + s * 0.44], [1.17, s * 0.16, 0.62 + s * 0.46], [1.17, -s * 0.03, 0.62 + s * 0.12]], X, true)
  })
  const tail = make((k) => { tub(k); cutout(k.red, [[-0.66, 0.7], [-0.66, 1.1], [-0.95, 1.55], [-1.12, 1.5], [-1.05, 0.8]], (u, v, w) => [u, w, v], 0.04, -0.04); for (const s of [1, -1]) slab(k.cream, [-0.92, s * 0.32, 0.85], mul(X, 0.15), mul(Y, 0.3), [0, 0, 0.04]) })
  return [head, winged, car, winged, car, winged, car, tail]
}
/** The energy check's friction: head lost per metre. */
const LOSS: P2 = [0.012, 0.002]
function run(): GlbOptions {
  const { report: text, ...rest } = train(F, plane(), { start: 8.6, lift: FOOT - 3, crest: TOP, brake: LAP - 17, creep: 1.6, chain: 1.5, losses: LOSS, dwell: 7 }, { pitch: PITCH, base: 0.9, off: 0.05, twist: 1.5, name: 'The Barnstormer' })
  console.log(text)
  return rest
}

// --------------------------------------------------------------- build ----
export function build(fine: boolean) {
  const K = kit(fine)
  if (fine) fineTrack(K); else band(K.rail)
  supports(K); tower(K); billboard(K); station(K); barn(K); entrance(K); cannon(K)
  return (Object.keys(COLOUR) as Key[]).filter((c) => (fine || !LOW[c]) && K[c].triangles).map((c) => ({ part: K[c], material: COLOUR[c] }))
}
if (import.meta.main) {
  const only = process.argv[2], idx = (s: number) => F.indexOf(fr(s))
  report(F, idx(TOP), idx(LAP - 17), LOSS)
  console.log(`rows ${ROW}, crest ${(Math.max(...F.map((f) => f.p[2])) + DATUM - 32.6).toFixed(1)} m over the ground at the tower`)
  for (const fine of [false, true]) {
    if (only && (only === 'detail') !== fine) continue
    const parts = build(fine), glb = writeGlb('The Barnstormer', parts, { height: 15, trackLength: 245, source: 'generators/wdw-barnstormer.ts' }, fine ? run() : undefined)
    const file = `../models/wdw-barnstormer${fine ? '.detail' : ''}.glb`
    await Bun.write(new URL(file, import.meta.url), glb)
    console.log(file, parts.reduce((s, q) => s + q.part.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB', parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', '))
  }
}
