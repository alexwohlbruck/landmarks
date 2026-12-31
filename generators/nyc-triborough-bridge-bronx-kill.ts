/**
 * Triborough Bridge, Bronx Kill crossing (1936) - procedural, CC0-1.0, no
 * textures. Low and detail models.
 * bun generators/nyc-triborough-bridge-bronx-kill.ts
 *
 * Seven through-truss spans from Randalls Island over the Bronx Kill to the
 * Bronx. The long arched one stands between four concrete pylons, each an open
 * kiosk with a fluted band, which is what this end of the bridge is known by.
 *
 * Map frame: x across, y along it towards the Bronx, bearing 28.99 (the top
 * chords in the lidar). y = 0 is the water as the map draws it.
 *
 * Sources:
 * - OSM: inside relation/5891266; the walks, way/46627097 and way/46627101.
 * - Lidar (USGS 3DEP NY_NewYorkCity, flown March–April 2014), every return within 14 m of the OSM
 *   outline, heights in m NAVD88.
 *   Measured: every span's portals, panel points and top chord; the trusses
 *   28.7 m apart; the road; the pylons' plan and tops, 32.7 and 32.2; the end
 *   piers; the ramps beside the trusses, down to 14 m.
 * - Published (Wikipedia, citing Rastorfer 2000): truss span 383 ft over the
 *   Bronx Kill, 1,600 ft in all.
 * - Photos (Wikimedia Commons), all evidence:
 *   - a pylon and the arched span (Jim.henderson, Public domain):
 *     https://commons.wikimedia.org/wiki/File:Triboro_Bronx_Kill_jeh.JPG
 *   - the crossing from the west (Jim.henderson at English Wikipedia, Public domain):
 *     https://commons.wikimedia.org/wiki/File:Bx_Kill_middle_at_high_tide_jeh.jpg
 *   - the first span and its piers (Tdorante10, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Randall%27s_Island_td_(2021-06-07)_10_-_Triborough_Bridge_Bronx_Kill_Span.jpg
 *   - the portals and laterals from the road (Dblessed91, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Triborough_Bridge_NY.jpg
 * - Estimated: the flight of the ramp under the deck, which the lidar can't see
 *   (OSM way/46627098 gives its line), and the piers between the approach spans,
 *   seen only from far off.
 * - OSM draws the cycleway 1287205186 along the west truss, through the inner pier
 *   beside a pylon, which a photo shows there; the pier stays.
 *
 * Doubts: OSM shows a newer ramp on the west side, way/1287205187, that the 2014
 * lidar doesn't; it isn't drawn.
 */
import { type V3 } from './mesh'
import { chamferedRect, piecewise, stations } from './bridge-kit'
import { block, floor, newKit, poly, save, sideWalks, solid, streetLamps, throughTruss, type Kit } from './nyc-triborough-bridge'

/** NAVD88 height of y = 0, where the map stands the model. */
const D0 = -1.93
const nav = (z: number) => z - D0
/** Places along are measured as in the lidar, whose zero is 150 m south of the model's origin. */
const S = 150

const profile: [number, number][] = [[-108, 19.97], [-60, 19.74], [0, 19.43], [60, 19.12], [124, 18.8], [204, 18.38], [260, 18.12], [300, 17.9], [308, 17.83], [316, 17.69], [324, 17.49], [332, 17.22], [348, 16.66], [380, 15.49], [404, 14.65]]
const road = piecewise(profile.map(([y, z]) => [y - S, nav(z)]))
const X = 14.35

const at = (n: [number, number][]) => n.map(([y, z]) => [y - S, nav(z)] as [number, number])
/** The spans from Randalls Island to the Bronx: the flanking span, the arched one over the Bronx Kill, then five more. */
const SPANS: { nodes: [number, number][]; feet: [number, number] }[] = [
  { nodes: at([[-90.5, 28.4], [-76, 28.5], [-69.5, 28.6]]), feet: [-97, -69.5] },
  { nodes: at([[-59.5, 29.1], [-51, 30.2], [-33, 32.2], [-15, 33.3], [3, 33.2], [20.5, 31.7], [38, 29.7], [47, 28.7]]), feet: [-59.5, 47] },
  { nodes: at([[57.5, 28.2], [64, 28.1], [79, 27.7]]), feet: [57.5, 85] },
  { nodes: at([[94.5, 27.6], [111, 27.6], [128, 27.5], [144.6, 27.4], [161, 27.4]]), feet: [88, 167] },
  { nodes: at([[178.5, 27.3], [195.5, 27.2], [212, 27.1], [229, 27], [246, 27]]), feet: [172, 252] },
  { nodes: at([[263, 26.9], [280, 26.8], [296.5, 26.7], [313.5, 26.6], [331, 26.5]]), feet: [257, 337] },
  { nodes: at([[346, 26.1], [359.5, 25.7], [371.5, 25.2], [385, 24.6]]), feet: [341.5, 389] },
]

/** A pylon of the main span: a battered pier, and on it a concrete kiosk open on all four sides under a segmental arch. */
function pylon(k: Kit, s: number, top: number) {
  const y = s - S, st = k.stone, det = k.detail
  for (const e of [-1, 1]) {
    const r = (x0: number, x1: number, hy: number, z: number, c = 0.9): V3[] => chamferedRect(Math.min(e * x0, e * x1), Math.max(e * x0, e * x1), y - hy, y + hy, c).map(([a, b]) => [a, b, z] as V3)
    solid(st, r(13.2, 23, 5.6, 0), r(13.6, 22.2, 5.2, nav(14.6)), [false, false])
    solid(st, r(13.6, 22.2, 5.2, nav(14.6)), r(14, 21.6, 4.7, nav(15.2)), [false, false])
    solid(st, r(14, 21.6, 4.7, nav(15.2)), r(14, 21.6, 4.7, nav(19.4)), [false, true])
    // The narrower piers inside, under the trusses' feet.
    for (const d of [-1, 1]) block(st, e * 12.6, y + d * 3, 0, road(y) - 2.7, 1.9, 1.7, 1.7, 1.5, [1, 0], { cut: 0.4 })
    // Four corner posts, the arches between them, and the plain attic.
    const [x0, x1, hy, lo, spring, crown, hi] = [14, 21.6, 4.7, nav(19.4), nav(27.3), nav(28.5), nav(top)], cx = e * 17.8, hw = 3.8, pw = 1.75
    for (const u of [-1, 1]) for (const v of [-1, 1]) block(st, cx + u * (hw - pw / 2), y + v * (hy - pw / 2), lo, spring, pw / 2, pw / 2, pw / 2, pw / 2, [1, 0], { top: false })
    const head = (w: number, t: number, P: (u: number, n: number, z: number) => V3) => {
      const o = w - pw, n = det ? 8 : 4, z = (u: number) => spring + (crown - spring) * Math.sqrt(Math.max(0, 1 - (u / o) ** 2)) * 1, mid = P(0, 0, spring), out: V3 = [P(0, 1, 0)[0] - mid[0], P(0, 1, 0)[1] - mid[1], 0]
      for (const d of [-1, 1]) {
        const q = (u: number, h: number) => P(u, d < 0 ? -pw : 0, h), hint = [out[0] * d, out[1] * d, 0] as V3
        for (const g of [-1, 1]) poly(st, [q(g * w, spring), q(g * o, spring), q(g * o, hi - 0.4), q(g * w, hi - 0.4)], hint)
        for (let i = 0; i < n; i++) { const [a, b] = [-o + (2 * o * i) / n, -o + (2 * o * (i + 1)) / n]; poly(st, [q(a, z(a)), q(b, z(b)), q(b, hi - 0.4), q(a, hi - 0.4)], hint) }
      }
      for (let i = 0; i < n; i++) { const [a, b] = [-o + (2 * o * i) / n, -o + (2 * o * (i + 1)) / n]; poly(st, [P(a, -pw, z(a)), P(a, 0, z(a)), P(b, 0, z(b)), P(b, -pw, z(b))], [0, 0, -1]) }
    }
    for (const d of [-1, 1]) {
      head(hw, d, (u, n, z) => [cx + u, y + d * (hy + n), z])
      head(hy, d, (u, n, z) => [cx + d * (hw + n), y + u, z])
    }
    solid(st, r(x0, x1, hy, hi - 0.4, 0.05), r(x0 + 0.35, x1 - 0.35, hy - 0.35, hi, 0.05), [false, true])
    poly(st, [[cx - hw, y - hy, spring + 1.4], [cx + hw, y - hy, spring + 1.4], [cx + hw, y + hy, spring + 1.4], [cx - hw, y + hy, spring + 1.4]], [0, 0, -1])
    // The fluted band round the attic, and the steel balcony that carries the walk round outside.
    if (det) for (const d of [-1, 1]) {
      for (let i = 0; i < 9; i++) { const u = -3 + i * 0.75; block(st, cx + u, y + d * (hy + 0.04), hi - 2, hi - 0.6, 0.16, 0.08) }
      for (let i = 0; i < 11; i++) { const u = -3.75 + i * 0.75; if (d === e) block(st, cx + d * (hw + 0.04), y + u, hi - 2, hi - 0.6, 0.08, 0.16) }
    }
    solid(k.steel, r(21.6, 22.3, 2.6, nav(18.1), 0.05), r(21.6, 22.9, 3, nav(19.7), 0.05))
    solid(k.steel, r(14.9, 20, 5.9, nav(18.2), 0.05), r(14.9, 20.6, 6.2, nav(19.7), 0.05), [true, true])
  }
}

/** The pier between two spans; the ones by the main span rise beside the trusses as plain pylons. */
function pier(k: Kit, s: number, top?: number) {
  const y = s - S
  for (const e of [-1, 1]) {
    if (top) block(k.stone, e * 16.8, y, 0, nav(top), 2.3, 2.6, 1.95, 2.25, [1, 0], { cut: k.detail ? 0.4 : 0 })
    block(k.stone, e * 12.6, y, 0, road(y) - 2.7, top ? 2 : 2.6, 2.3, top ? 1.9 : 2.4, 2.1, [1, 0], { cut: k.detail ? 0.4 : 0 })
    // A bracket out to the walk.
    if (!top) poly(k.steel, [[e * 14.6, y, road(y) - 1.3], [e * 17.4, y, road(y) - 1.3], [e * 14.6, y, road(y) - 2.8]], [0, 1, 0])
  }
  for (const x of [-4.2, 4.2]) block(k.stone, x, y, 0, road(y) - 2.7, 1.2, 1.5)
}

/** The ramps to Randalls Island: a flight beside each truss, then one under the bridge. */
function ramps(k: Kit) {
  const flight = (x0: number, x1: number, pts: [number, number][]) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [[a, za], [b, zb]] = [pts[i], pts[i + 1]], q = (x: number, y: number, z: number): V3 => [x, y - S, nav(z)]
      poly(k.walk, [q(x0, a, za), q(x1, a, za), q(x1, b, zb), q(x0, b, zb)], [0, 0, 1])
      poly(k.shade, [q(x0, a, za - 0.9), q(x1, a, za - 0.9), q(x1, b, zb - 0.9), q(x0, b, zb - 0.9)], [0, 0, -1])
      for (const x of [x0, x1]) poly(k.steel, [q(x, a, za + 0.9), q(x, b, zb + 0.9), q(x, b, zb - 0.9), q(x, a, za - 0.9)], [x === x0 ? x0 - x1 : x1 - x0, 0, 0])
    }
  }
  for (const e of [-1, 1]) {
    flight(e * 17.4, e * 20, [[-3, 13.9], [47, 18.95]])
    for (const [y, z] of [[-2, 14], [15, 15.7], [31, 17.3]]) block(k.stone, e * 18.7, y - S, 0, nav(z - 0.95), 0.7, 0.7)
  }
  flight(-20, 20, [[-6, 13.85], [-3, 13.85]])
  flight(-1.4, 1.4, [[-64, 4.2], [-6, 13.85]])
  for (const [y, z] of [[-8, 13.4], [-24, 10.8], [-40, 8.1]]) block(k.stone, 0, y - S, 0, nav(z - 0.95), 0.8, 0.6)
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = newKit(detail)
  for (const { nodes, feet } of SPANS) throughTruss(k, X, nodes, [feet[0] - S, feet[1] - S], road)
  floor(k, 13.8, -99 - S, 397 - S, road, 8.4)
  for (const [a, b] of [[-99, -70], [-59, 47], [58, 397]]) sideWalks(k, 15, 17.35, a - S, b - S, road, -0.25, 4.2)
  pylon(k, -64.8, 32.7)
  pylon(k, 52.4, 32.2)
  pier(k, -97.5, 22.1); pier(k, 86.5, 21.3)
  for (const s of [169.5, 254.5, 339.3, 394]) pier(k, s)
  ramps(k)
  await save('nyc-triborough-bridge-bronx-kill', 'Triborough Bridge, Bronx Kill crossing', k, {
    frame: 'Y up, -Z north, +X east, metres; origin on the centre line, 150 m into the Bronx approach', bearing: 28.99, elevation: 0,
  })
}
