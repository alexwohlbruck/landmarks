/**
 * High Bridge (1848, John B. Jervis; steel arch 1927-28), Harlem River - procedural,
 * CC0-1.0, no textures. Low and detail models. bun generators/nyc-high-bridge.ts
 * Also holds the masonry and arch helpers that nyc-washington-bridge.ts and
 * nyc-alexander-hamilton-bridge.ts import: merge it first.
 *
 * All of OSM's man_made=bridge outline, way/393767161. Going from Manhattan: ONE
 * masonry arch of 50 ft over the expressway ramps; the STEEL arch over the river and
 * the drive, on 24 pairs of columns; then NINE masonry arches, three of 80 ft and six of
 * 50 ft. That is eleven spans, as published; five stone arches went when the steel
 * one was built. The High Bridge Water Tower and the gatehouse are separate and left out.
 *
 * The bridge carries a footway and cycleway only, so the model draws its whole brick
 * surface. Frame: x across (south positive), y along toward the Bronx, z up, metres;
 * origin on the axis, y = 0 at the river. Bearing 96.93, fitted to the deck's lidar edges
 * in the map's mercator frame (rms 0.05 m). OSM's outline and path lie about 1 m north of the
 * lidar deck; the model follows the lidar and still covers both paths. Heights NAVD88 + 1.1 m.
 *
 * Measured, NOAA Digital Coast survey 9306 (2017 NYC Topobathy Lidar, GPS times here 4 to 16
 * May 2017; https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/entwine/geoid18/9306/),
 * read against USGS NY_NewYorkCity (flown March-April 2014), which agrees within 0.13 m:
 * - deck 37.1 to 37.6 m, its camber, 9.6 m wide; coping, string course (32.5 m), imposts
 *   (18.8 m under the large arches, 23.7 m under the small), every pier's faces, the river
 *   pier's plinths; the arch's upper edge and depth; column spacing 5.5 m; lamps 33.3 m apart.
 * Published (Wikipedia): 1450 ft in all, steel span 450 ft, arches of 80 and 50 ft, 11 spans.
 * Estimated: girder and column widths, bracing, brackets, railing and fence spacing (photos).
 * Drawn sparser than real: balusters. Left out: the fence's mesh, the pipes under the deck.
 * Night: published accounts say the walk and arches are lit; no openly licensed night photo
 * was found, so only the lanterns and the round lights seen by day on the steel glow.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...), evidence:
 * - High_Bridge_20160917-jag9889.jpg,
 *   Jag9889, CC BY-SA 4.0: from the river, camera solved and compared;
 * - NYC_High_Bridge_%26_Alexander_Hamilton_%26_Washington_Bridges.jpg,
 *   Arnoldius, CC BY-SA 3.0: steel arch from the south, camera solved and compared;
 * - HB_south_side_zoom_opening_day_jeh.jpg,
 *   Jim.henderson, CC BY 3.0: cornice, pier, girder and columns;
 * - High_Bridge_big_small_Bronx_arches_jeh.jpg,
 *   Jim.henderson, CC0: the Bronx arches;
 * - High_Bridge_Deegan_jeh.jpg,
 *   Jim.henderson, CC0: the Bronx arches from the north-east;
 * - High_Bridge_jeh.JPG,
 *   Jim.henderson, Public domain: from the water tower;
 * - The_9_Arches_that_Remained_in_the_Eastern_(the_Bronx)_Side.jpg,
 *   Ronavni, CC BY-SA 4.0: the abutment and masonry colour;
 * - High_Bridge_-_panoramio.jpg,
 *   kajikawa, CC BY 3.0: river pier;
 * - Hi_Bridge_%26_tower_from_Wash_Br_ramp_in_Bronx_jeh.jpg,
 *   Jim.henderson, Public domain: from the north-east, 2009;
 * - AERIAL_VIEW_LOOKING_SOUTH_SHOWING_HIGH_BRIDGE_IN_THE_CENTER_OF_THE_PHOTOGRAPH._-_Old_Croton_Aqueduct,_Harlem_River_Crossing,_Spanning_Harlem_River,_Br,
 *   Historic American Engineering Record, Public domain: aerial;
 * - AERIAL_VIEW_OF_HIGH_BRIDGE_SHOWING_ORIGINAL_MASONRY_ARCHES_THAT_PREVIOUS_TO_1923_SPANNED_THE_ENTIRE_WIDTH_OF_THE_HARLEM_RIVER._-_Old_Croton_Aqueduct,_,
 *   Historic American Engineering Record, Public domain: aerial;
 * - Photocopied_December_1977,_from_loose_drawing_in_Jervis_Library._ELEVATION_OF_ORIGINAL_DESIGN_FOR_HIGH_BRIDGE._-_Old_Croton_Aqueduct,_Harlem_River_Cro,
 *   Historic American Engineering Record, Public domain: Jervis's elevation of the arches;
 * Look-only: none.
 * The walk beside the drive (way/683973333) and that beside Sedgwick Avenue (way/1015147633) are
 * drawn in OSM 0.5 m from the Manhattan pier's shoes and from the corner of the Bronx abutment. Both
 * stand where the lidar has them; the pavement it shows lies in front.
 * Doubts: the Manhattan abutment is hidden by trees, and its foot follows the map's terrain.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { finish } from './palette'
import { bead, groundAt, piecewise, stations, type GroundGrid } from './bridge-kit'
import { poly, solid } from './nyc-triborough-bridge'
import { ACROSS, ALONG, DOWN, UP, add, bar, mul, plate, unit, writeLevel } from './nyc-henry-hudson-bridge'

// ---- Shared with nyc-washington-bridge.ts and nyc-alexander-hamilton-bridge.ts -------------

/** An upright box that stands on the ground (or at a height): its four walls, split so the foot follows the hill, and its top. */
export function pier(p: Part, [x0, x1]: [number, number], [y0, y1]: [number, number], foot: number | ((x: number, y: number) => number), top: number | ((x: number, y: number) => number), { grow = 0, step = 5, cap = true, soffit = false } = {}) {
  const f = typeof foot === 'number' ? () => foot : foot, t = typeof top === 'number' ? () => top : top
  // `grow` is the batter: how far each side stands out at the foot.
  const wall = (a: [number, number], b: [number, number], n: V3) => {
    const ts = stations(0, 1, step / Math.hypot(b[0] - a[0], b[1] - a[1]))
    for (let i = 0; i + 1 < ts.length; i++) {
      const at = (s: number, low: boolean): V3 => { const x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s; const gx = low ? grow * Math.sign(x - (x0 + x1) / 2) * Math.min(1, Math.abs(x - (x0 + x1) / 2) / ((x1 - x0) / 2)) : 0, gy = low ? grow * Math.sign(y - (y0 + y1) / 2) * Math.min(1, Math.abs(y - (y0 + y1) / 2) / ((y1 - y0) / 2)) : 0; return [x + gx, y + gy, low ? Math.min(f(x + gx, y + gy), t(x, y)) : t(x, y)] }
      poly(p, [at(ts[i], true), at(ts[i + 1], true), at(ts[i + 1], false), at(ts[i], false)], n)
    }
  }
  wall([x0, y0], [x1, y0], [0, -1, 0]); wall([x1, y0], [x1, y1], [1, 0, 0]); wall([x1, y1], [x0, y1], [0, 1, 0]); wall([x0, y1], [x0, y0], [-1, 0, 0])
  if (cap) poly(p, [[x0, y0, t(x0, y0)], [x1, y0, t(x1, y0)], [x1, y1, t(x1, y1)], [x0, y1, t(x0, y1)]], UP)
  if (soffit) poly(p, [[x0, y0, f(x0, y0)], [x1, y0, f(x1, y0)], [x1, y1, f(x1, y1)], [x0, y1, f(x0, y1)]], DOWN)
}

/** The top of a ledge on a slope, split so that it follows `top`. */
export function ledgeTop(p: Part, [x0, x1]: [number, number], [y0, y1]: [number, number], top: (x: number, y: number) => number, step: number) {
  const xs = stations(x0, x1, step), ys = stations(y0, y1, step)
  for (let i = 0; i + 1 < xs.length; i++) for (let j = 0; j + 1 < ys.length; j++) { const [a, b, c, d] = [[xs[i], ys[j]], [xs[i + 1], ys[j]], [xs[i + 1], ys[j + 1]], [xs[i], ys[j + 1]]].map(([x, y]) => [x, y, top(x, y)] as V3); for (const t of [[a, b, c], [a, c, d]]) poly(p, t, UP) }
}

/** A masonry arch: its middle, its half span, the height it springs from, and its rise where that is less than the half span. */
export type Opening = { c: number; r: number; spring: number; rise?: number }
/**
 * The spandrel walls of a masonry viaduct at x = +-X from y0 to y1, with the round
 * openings cut out of them: walls, vaults, jambs and a ring of voussoirs that stands proud.
 */
export function arcade(wall: Part, vault: Part, ringPart: Part, { X, y0, y1, arches, top, foot, ring = 0.8, seg = 10, proud = 0.12, jambs = true, across = 3 }: {
  X: number; y0: number; y1: number; arches: Opening[]; top: (x: number, y: number) => number; foot: (x: number, y: number) => number; ring?: number; seg?: number; proud?: number; jambs?: boolean; across?: number
}) {
  const on = (o: Opening, k: number, g = 0): [number, number, number, number] => {
    // An ellipse only where the rise says so; its normal points at the opening.
    const t = Math.PI * (1 - k / seg), a = o.r, b = o.rise ?? o.r, y = o.c + a * Math.cos(t), z = o.spring + b * Math.sin(t), n = unit([0, Math.cos(t) / a, Math.sin(t) / b])
    return [y + n[1] * g, z + n[2] * g, -n[1], -n[2]]
  }
  for (const e of [-1, 1]) {
    const x = e * X, n: V3 = [e, 0, 0]
    let at = y0
    for (const o of [...arches, null]) {
      const to = o ? o.c - o.r : y1
      const ys = stations(at, to, 5)
      for (let i = 0; i + 1 < ys.length; i++) poly(wall, [[x, ys[i], foot(x, ys[i])], [x, ys[i + 1], foot(x, ys[i + 1])], [x, ys[i + 1], top(x, ys[i + 1])], [x, ys[i], top(x, ys[i])]], n)
      if (!o) break
      for (let k = 0; k < seg; k++) {
        const [a, za] = on(o, k), [b, zb] = on(o, k + 1), low = (y: number, z: number) => Math.max(z, foot(x, y))
        poly(wall, [[x, a, low(a, za)], [x, b, low(b, zb)], [x, b, top(x, b)], [x, a, top(x, a)]], n)
        const [a2, za2] = on(o, k, ring), [b2, zb2] = on(o, k + 1, ring), g = x + e * proud
        if (za2 > foot(x, a2) || zb2 > foot(x, b2)) { poly(ringPart, [[g, a, za], [g, b, zb], [g, b2, zb2], [g, a2, za2]], n); if (proud > 0.1) poly(ringPart, [[g, a2, za2], [g, b2, zb2], [x, b2, zb2], [x, a2, za2]], [0, a2 - o.c, 1]) }
      }
      at = o.c + o.r
    }
  }
  for (const o of arches) {
    const w = X + proud
    for (let k = 0; k < seg; k++) {
      const [a, za, na, ma] = on(o, k), [b, zb, nb, mb] = on(o, k + 1), A: V3 = [0, na, ma], B: V3 = [0, nb, mb]
      vault.tri([-w, a, za], [w, a, za], [w, b, zb], undefined, undefined, undefined, [A, A, B]); vault.tri([-w, a, za], [w, b, zb], [-w, b, zb], undefined, undefined, undefined, [A, B, B])
    }
    if (jambs) for (const s of [-1, 1]) {
      const y = o.c + s * o.r, xs = stations(-w, w, (2 * w) / across)
      for (let i = 0; i + 1 < xs.length; i++) poly(vault, [[xs[i], y, Math.min(foot(xs[i], y), o.spring)], [xs[i + 1], y, Math.min(foot(xs[i + 1], y), o.spring)], [xs[i + 1], y, o.spring], [xs[i], y, o.spring]], [0, -s, 0])
    }
  }
}

/** A steel arch rib whose top edge is an arc: crown height h, radius R, middle c, out to `half` either side; depth square to the arc. */
export class Arc {
  T: number
  constructor(public c: number, public h: number, public R: number, public half: number, public depth: (u: number) => number) { this.T = Math.asin(half / R) }
  top = (y: number) => this.h - this.R + Math.sqrt(this.R ** 2 - (y - this.c) ** 2)
  low = (y: number) => this.top(y) - this.depth(Math.abs(y - this.c)) / Math.sqrt(1 - ((y - this.c) / this.R) ** 2)
  /** A point at angle t, d metres in from the top edge. */
  at = (x: number, t: number, d = 0): V3 => [x, this.c + (this.R - d) * Math.sin(t), this.h - this.R + (this.R - d) * Math.cos(t)]
  d = (t: number) => this.depth(Math.abs(this.R * Math.sin(t)))
  angle = (y: number) => Math.asin((y - this.c) / this.R)
}
/** One rib between x0 and x1 (x1 the outer side): webs, flanges that stand `lip` past them, and its ends. */
export function rib(web: Part, under: Part, a: Arc, x0: number, x1: number, n: number, { lip = 0, inner = true, upper = true } = {}) {
  const ts = stations(-a.T, a.T, (2 * a.T) / n), e = Math.sign(x1 - x0), nn = (t: number, s: number): V3 => [0, s * Math.sin(t), s * Math.cos(t)]
  for (let i = 0; i + 1 < ts.length; i++) {
    const [t, u] = [ts[i], ts[i + 1]]
    for (const [x, s] of [[x1, e], ...(inner ? [[x0, -e]] : [])]) poly(web, [a.at(x, t), a.at(x, u), a.at(x, u, a.d(u)), a.at(x, t, a.d(t))], [s, 0, 0])
    for (const [d, s, p] of [...(upper ? [[() => 0, 1, web]] : []), [a.d, -1, under]] as [(t: number) => number, number, Part][]) {
      const q = [a.at(x0 - e * lip, t, d(t)), a.at(x1 + e * lip, t, d(t)), a.at(x1 + e * lip, u, d(u)), a.at(x0 - e * lip, u, d(u))], [A, B] = [nn(t, s), nn(u, s)]
      p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [A, A, B]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [A, B, B])
      if (lip) for (const [x, o] of [[x1 + e * lip, e]]) poly(p, [a.at(x, t, d(t)), a.at(x, u, d(u)), a.at(x, u, d(u) + s * 0.2), a.at(x, t, d(t) + s * 0.2)], [o, 0, 0])
    }
  }
  for (const s of [-1, 1]) { const t = s * a.T; poly(web, [a.at(x0, t), a.at(x1, t), a.at(x1, t, a.d(t)), a.at(x0, t, a.d(t))], [0, s, 0]) }
}
/** A strip of deck between two lines across it, heights from z(x, y) plus d0 and d1. */
export function run(p: Part, ys: number[], x0: number | ((y: number) => number), d0: number, x1: number | ((y: number) => number), d1: number, z: (x: number, y: number) => number, n: V3) {
  const f = (v: number | ((y: number) => number)) => (typeof v === 'number' ? () => v : v), [a, b] = [f(x0), f(x1)]
  for (let i = 0; i + 1 < ys.length; i++) { const [s, t] = [ys[i], ys[i + 1]]; poly(p, [[a(s), s, z(a(s), s) + d0], [b(s), s, z(b(s), s) + d1], [b(t), t, z(b(t), t) + d1], [a(t), t, z(a(t), t) + d0]], n) }
}

// ---- High Bridge: heights ------------------------------------------------------------------------

/** The map's water in the Harlem River is at -1.1 m NAVD88, and stands at y = 0. */
export const W = 1.1
const STONE = finish('granite', 0xcfc2aa), TRIM = finish('granite-light', 0xe2d8c5), STEEL = finish('steel', 0xb7cdca), IRON = finish('iron', 0x59636b), BRICK = finish('path', 0xb58a7a), LAMP = finish('neon-lantern', 0xe9e8df, 0.6)
type Kit = { stone: Part; trim: Part; steel: Part; iron: Part; path: Part; lamp: Part; detail: boolean }

const MID = piecewise(([[-181, 37.7], [-178, 37.64], [-173, 37.48], [-166, 37.2], [-145, 37.21], [-126, 37.27], [-106, 37.33], [-86, 37.36], [-67, 37.31], [-47, 37.26], [-27, 37.23], [12, 37.2], [51, 37.17], [90, 37.14], [110, 37.14], [129, 37.16], [168, 37.18], [184, 37.19]] as [number, number][]).map(([y, z]) => [y, z + W]))
/** The deck is cambered: 0.35 m lower at its edges than in the middle (lidar). */
const deck = (x: number, y: number) => MID(y) - 0.016 * Math.min(Math.abs(x), 4.7) ** 2
const PATH = 3.15, WALL = 3.65, EDGE = 4.8
const S0 = -181, N0 = 182.6

/** The map's terrain on both banks, metres over y = 0. Columns are x = -10, -8, ... 10. */
const GROUND: Record<string, GroundGrid> = {
  west: { y0: -186, x0: -10, step: 2, z: [
    [23.1, 23.6, 23.9, 24.2, 24.5, 24.8, 25, 25.2, 25.3, 25.3, 25.3],
    [21.3, 21.7, 22.1, 22.6, 23, 23.3, 23.7, 24.1, 24.3, 24.2, 24.2],
    [19.6, 20.2, 20.6, 21.1, 21.5, 22, 22.4, 22.8, 23.2, 23.3, 23.2],
    [18.5, 18.9, 19.3, 19.8, 20.3, 20.8, 21.2, 21.7, 22.1, 22.3, 22.3],
    [17.4, 17.7, 18.1, 18.5, 18.9, 19.4, 19.9, 20.3, 20.8, 21.1, 21],
    [16.3, 16.6, 16.8, 17.1, 17.5, 18, 18.4, 18.9, 19.4, 19.7, 19.6],
    [15.2, 15.5, 15.7, 15.8, 16.1, 16.6, 17, 17.5, 17.9, 18.2, 18.2],
    [14, 14.4, 14.5, 14.7, 14.8, 15.1, 15.6, 16, 16.5, 16.8, 16.7],
    [12.9, 13.2, 13.4, 13.5, 13.7, 13.8, 14.1, 14.6, 15.1, 15.4, 15.3],
    [11.8, 12.1, 12.2, 12.4, 12.5, 12.7, 12.8, 13.2, 13.6, 13.9, 13.9],
    [10.7, 11, 11.1, 11.2, 11.4, 11.5, 11.6, 11.8, 12.2, 12.5, 12.4],
    [9.6, 9.8, 10, 10.1, 10.3, 10.4, 10.5, 10.7, 10.9, 11.1, 11],
    [8.7, 8.8, 9, 9.1, 9.3, 9.4, 9.5, 9.6, 9.8, 9.9, 9.8],
    [8.2, 8.3, 8.5, 8.6, 8.7, 8.8, 9, 9.1, 9.2, 9.2, 9],
    [7.9, 8, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.7, 8.7, 8.5],
    [7.7, 7.8, 7.9, 8, 8, 8.1, 8.2, 8.3, 8.3, 8.2, 8],
    [7.5, 7.5, 7.6, 7.6, 7.7, 7.7, 7.8, 7.9, 7.8, 7.6, 7.5],
    [7.4, 7.4, 7.3, 7.3, 7.3, 7.3, 7.4, 7.4, 7.4, 7.2, 7.1],
    [7.5, 7.4, 7.3, 7.2, 7.1, 7.1, 7.1, 7.1, 7, 6.9, 6.8],
    [7.5, 7.4, 7.4, 7.3, 7.2, 7.1, 7, 6.9, 6.8, 6.7, 6.7],
  ] },
  east: { y0: -26, x0: -10, step: 2, z: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0.1, 0.1, 0.1, 0.1, 0.1, 0, 0, 0],
    [0, 0, 0.2, 0.3, 0.4, 0.4, 0.4, 0.5, 0.4, 0.2, 0],
    [0.2, 0.3, 0.6, 0.8, 0.9, 1, 1.1, 1, 0.8, 0.4, 0.1],
    [0.6, 1, 1.2, 1.4, 1.5, 1.6, 1.6, 1.5, 1.2, 0.9, 0.6],
    [1.3, 1.5, 1.7, 1.9, 2, 2.1, 2, 1.9, 1.6, 1.3, 1.1],
    [1.6, 1.7, 2, 2.2, 2.3, 2.5, 2.4, 2.4, 2, 1.6, 1.5],
    [1.7, 1.9, 2.1, 2.4, 2.6, 2.7, 2.7, 2.6, 2.3, 2, 1.9],
    [1.9, 2.2, 2.5, 2.6, 2.8, 2.9, 3, 3, 2.8, 2.6, 2.5],
    [2.4, 2.8, 3.1, 3.2, 3.2, 3.3, 3.3, 3.3, 3.2, 3.1, 3.1],
    [3.1, 3.3, 3.4, 3.4, 3.5, 3.5, 3.4, 3.3, 3.2, 3.2, 3.3],
    [3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.3, 3.2, 3.2, 3.2, 3.2],
    [3.2, 3.2, 3.3, 3.3, 3.3, 3.3, 3.2, 3.2, 3.2, 3.2, 3.2],
    [3.2, 3.2, 3.3, 3.3, 3.3, 3.2, 3.2, 3.2, 3.2, 3.3, 3.3],
    [3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.3, 3.3, 3.3, 3.4, 3.4],
    [3.3, 3.3, 3.3, 3.3, 3.3, 3.4, 3.4, 3.5, 3.5, 3.4, 3.4],
    [3.5, 3.6, 3.6, 3.6, 3.6, 3.5, 3.5, 3.7, 3.7, 3.5, 3.4],
    [3.6, 3.7, 3.8, 3.7, 3.7, 3.6, 3.6, 3.7, 3.7, 3.6, 3.5],
    [3.6, 3.6, 3.7, 3.7, 3.8, 3.7, 3.7, 3.7, 3.7, 3.7, 3.6],
    [3.6, 3.6, 3.6, 3.6, 3.6, 3.7, 3.7, 3.7, 3.7, 3.7, 3.6],
    [3.7, 3.6, 3.6, 3.6, 3.6, 3.6, 3.6, 3.5, 3.6, 3.6, 3.5],
    [3.7, 3.7, 3.6, 3.6, 3.6, 3.6, 3.5, 3.5, 3.5, 3.6, 3.6],
    [3.6, 3.6, 3.7, 3.7, 3.6, 3.6, 3.6, 3.6, 3.7, 3.6, 3.6],
    [3.6, 3.7, 3.8, 3.7, 3.7, 3.7, 3.7, 3.7, 3.7, 3.6, 3.6],
    [3.7, 3.7, 3.7, 3.7, 3.7, 3.6, 3.6, 3.6, 3.5, 3.5, 3.5],
    [3.7, 3.7, 3.7, 3.7, 3.6, 3.5, 3.5, 3.4, 3.4, 3.5, 3.5],
    [3.6, 3.6, 3.5, 3.5, 3.5, 3.5, 3.5, 3.4, 3.5, 3.5, 3.5],
    [3.5, 3.5, 3.5, 3.5, 3.5, 3.5, 3.5, 3.4, 3.4, 3.4, 3.4],
    [3.5, 3.4, 3.5, 3.5, 3.4, 3.4, 3.3, 3.3, 3.5, 3.6, 3.6],
    [3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.6, 3.7, 3.7],
    [3.3, 3.4, 3.5, 3.4, 3.4, 3.4, 3.4, 3.6, 3.6, 3.6, 3.5],
    [3.4, 3.5, 3.5, 3.5, 3.5, 3.5, 3.5, 3.7, 3.6, 3.6, 3.5],
    [3.4, 3.5, 3.5, 3.5, 3.5, 3.5, 3.5, 3.6, 3.6, 3.5, 3.5],
    [3.4, 3.5, 3.5, 3.5, 3.5, 3.5, 3.5, 3.6, 3.6, 3.6, 3.6],
    [3.6, 3.6, 3.7, 3.7, 3.6, 3.6, 3.6, 3.7, 3.7, 3.7, 3.7],
    [3.7, 3.7, 3.7, 3.7, 3.7, 3.7, 3.7, 3.8, 3.8, 3.8, 3.8],
    [3.7, 3.7, 3.8, 3.8, 3.8, 3.8, 3.8, 3.9, 3.9, 3.8, 3.9],
    [3.8, 3.9, 3.9, 4, 4, 4, 4, 4, 3.9, 4, 4],
    [3.9, 3.9, 4, 4.1, 4, 4, 4, 4.1, 4.1, 4.1, 4.1],
    [3.9, 4, 4.1, 4.2, 4.1, 4.2, 4.2, 4.2, 4.1, 4.2, 4.2],
    [4.1, 4.2, 4.3, 4.3, 4.2, 4.2, 4.2, 4.2, 4.2, 4.2, 4.3],
    [4.2, 4.3, 4.4, 4.3, 4.3, 4.3, 4.3, 4.3, 4.3, 4.3, 4.3],
    [4.3, 4.3, 4.3, 4.3, 4.3, 4.2, 4.2, 4.2, 4.3, 4.3, 4.4],
    [4.7, 4.3, 4.2, 4.2, 4.2, 4.2, 4.2, 4.2, 4.2, 4.5, 4.7],
    [5.3, 4.3, 4, 4.1, 4.1, 4.2, 4.2, 4.1, 4.1, 4.3, 4.7],
    [5.7, 4.5, 4.1, 4.1, 4.2, 4.3, 4.4, 4.1, 4, 4.2, 4.6],
    [5.8, 4.8, 4.3, 4.3, 4.4, 4.6, 4.6, 4.3, 4.3, 4.4, 4.7],
    [5.6, 5.2, 4.9, 4.8, 4.8, 4.8, 4.9, 4.8, 4.8, 4.8, 4.8],
    [5.5, 5.4, 5.3, 5.3, 5.2, 5.2, 5.1, 5.1, 5, 5, 4.9],
    [5.6, 5.6, 5.5, 5.4, 5.4, 5.3, 5.2, 5.2, 5.1, 5.1, 5],
    [5.5, 5.5, 5.5, 5.4, 5.4, 5.4, 5.3, 5.2, 5.1, 5.1, 5.1],
    [5.4, 5.4, 5.4, 5.3, 5.3, 5.3, 5.2, 5.2, 5, 5, 5],
    [5.3, 5.3, 5.3, 5.3, 5.2, 5.1, 5.1, 5, 5, 5, 5],
    [5.3, 5.3, 5.4, 5.3, 5.3, 5.2, 5.1, 5, 5, 5, 4.9],
    [5.5, 5.5, 5.5, 5.5, 5.4, 5.3, 5.3, 5.3, 5.2, 5.2, 5.2],
    [5.8, 5.7, 5.7, 5.6, 5.6, 5.5, 5.5, 5.5, 5.5, 5.4, 5.4],
    [5.9, 5.8, 5.8, 5.8, 5.7, 5.6, 5.6, 5.6, 5.5, 5.5, 5.4],
    [5.9, 5.8, 5.8, 5.8, 5.7, 5.6, 5.6, 5.6, 5.5, 5.4, 5.4],
    [5.9, 5.8, 5.8, 5.8, 5.7, 5.7, 5.6, 5.6, 5.5, 5.5, 5.5],
    [5.9, 5.9, 5.9, 5.8, 5.8, 5.7, 5.7, 5.6, 5.5, 5.5, 5.5],
    [5.9, 5.9, 5.9, 5.9, 5.8, 5.7, 5.7, 5.6, 5.5, 5.5, 5.5],
    [5.9, 5.9, 5.9, 5.8, 5.8, 5.7, 5.7, 5.6, 5.5, 5.5, 5.4],
    [5.9, 5.8, 5.8, 5.8, 5.8, 5.8, 5.7, 5.6, 5.6, 5.5, 5.5],
    [5.9, 5.9, 6, 5.9, 5.9, 5.9, 5.8, 5.7, 5.7, 5.7, 5.6],
    [6, 6, 6, 6, 6, 6, 5.9, 5.8, 5.7, 5.7, 5.7],
    [6, 6, 6, 6, 6, 5.9, 5.8, 5.8, 5.7, 5.6, 5.5],
    [6, 6, 6, 6, 5.9, 5.9, 5.8, 5.8, 5.7, 5.6, 5.6],
    [6.1, 6, 6, 6, 6, 5.9, 5.9, 5.8, 5.7, 5.7, 5.6],
    [6.1, 6.1, 6.1, 6, 6, 5.9, 5.8, 5.8, 5.7, 5.7, 5.6],
    [6, 6, 6, 6, 6, 5.9, 5.8, 5.8, 5.7, 5.6, 5.6],
    [6, 6, 6, 6, 5.9, 5.9, 5.8, 5.8, 5.7, 5.7, 5.6],
    [6, 6, 6.1, 6.1, 6, 6, 5.9, 5.8, 5.9, 5.9, 5.9],
    [6.2, 6.2, 6.3, 6.4, 6.4, 6.4, 6.4, 6.5, 6.5, 6.3, 6.5],
    [6.4, 6.4, 6.5, 6.7, 6.9, 6.9, 6.9, 6.9, 6.8, 6.7, 7],
    [7.1, 7.2, 7.2, 7.4, 7.4, 7.4, 7.4, 7.4, 7.5, 7.5, 7.4],
    [8.2, 8.2, 8.2, 8.2, 7.9, 7.8, 7.7, 7.7, 7.6, 7.5, 7.3],
    [8.7, 8.6, 8.4, 8.2, 8, 7.9, 7.8, 7.7, 7.6, 7.5, 7.4],
    [8.6, 8.5, 8.4, 8.2, 8.1, 8, 7.9, 7.8, 7.7, 7.6, 7.5],
    [8.6, 8.5, 8.4, 8.3, 8.2, 8.1, 7.9, 7.8, 7.7, 7.7, 7.6],
    [8.6, 8.5, 8.4, 8.3, 8.2, 8.2, 8.1, 8, 8, 8, 7.9],
    [8.7, 8.6, 8.6, 8.5, 8.4, 8.4, 8.4, 8.4, 8.4, 8.4, 8.5],
    [8.9, 8.8, 8.9, 8.9, 8.9, 9.1, 9.5, 9.1, 8.9, 9, 9.7],
    [9.3, 9.3, 9.3, 9.7, 10.2, 10.9, 11.8, 11.8, 11.7, 12, 12.4],
    [10.2, 10.6, 11.6, 12.3, 12.8, 13.2, 13.7, 14, 14, 13.8, 13.7],
    [12.9, 13.7, 14.3, 14.3, 14.3, 14.3, 14.2, 14.1, 14, 13.9, 13.8],
    [14.7, 14.7, 14.6, 14.6, 14.5, 14.3, 14.3, 14.1, 14, 13.9, 13.8],
    [14.8, 14.7, 14.6, 14.6, 14.5, 14.4, 14.2, 14.1, 14, 13.9, 13.8],
    [14.8, 14.7, 14.6, 14.5, 14.5, 14.4, 14.3, 14.2, 14.1, 14, 13.9],
    [14.8, 14.7, 14.6, 14.5, 14.5, 14.4, 14.3, 14.3, 14.2, 14, 13.9],
    [14.8, 14.8, 14.7, 14.6, 14.5, 14.4, 14.4, 14.5, 14.4, 14.2, 14],
    [14.9, 14.8, 14.8, 14.7, 14.6, 14.5, 14.4, 14.6, 14.5, 14.3, 14.1],
    [15, 14.9, 14.9, 14.8, 14.6, 14.5, 14.4, 14.3, 14.3, 14.2, 14.1],
    [15, 15, 14.9, 14.8, 14.6, 14.5, 14.5, 14.4, 14.3, 14.2, 14.1],
    [15, 14.9, 14.8, 14.7, 14.7, 14.6, 14.5, 14.5, 14.3, 14.2, 14.1],
    [15.1, 15, 14.9, 14.8, 14.7, 14.7, 14.6, 14.5, 14.4, 14.3, 14.2],
    [15.1, 15, 14.9, 14.8, 14.8, 14.7, 14.6, 14.5, 14.5, 14.4, 14.3],
    [15.1, 15, 14.9, 14.9, 14.8, 14.7, 14.7, 14.6, 14.6, 14.5, 14.6],
    [15.2, 15.1, 15, 15, 14.9, 14.8, 14.9, 14.9, 14.9, 15.1, 15.5],
    [15.3, 15.3, 15.5, 15.5, 15.6, 15.8, 15.8, 16, 16, 16.4, 17],
    [15.6, 16.2, 17, 17.4, 17.6, 17.5, 17.4, 17.5, 17.7, 17.9, 18.2],
    [16.8, 18, 19, 19.1, 19.1, 19, 18.9, 18.8, 18.8, 18.9, 19.1],
    [18.9, 19.7, 20, 20.1, 20.1, 20.1, 20.1, 20.1, 19.9, 19.9, 20],
    [20.2, 20.5, 20.8, 21, 21.1, 21.1, 21.2, 21.1, 20.9, 20.9, 21],
    [21, 21.3, 21.6, 21.8, 21.9, 22, 22.1, 22, 21.8, 21.9, 22],
  ] },
}
const ground = (x: number, y: number) => Math.max(0, groundAt(GROUND[y < -100 + 15 ? 'west' : 'east'], x, y))


// ---- Masonry --------------------------------------------------------------------------------------

const BIG = 18.8 + W, SMALL = 23.7 + W          // the two impost courses
/** Shafts between arches: base from, base to, impost, pilaster from, to. The fourth stands between a large arch and a small one. */
const SHAFTS: [number, number, number, number, number][] = [[12.4, 17.2, BIG, 13.1, 16.5], [41, 45.8, BIG, 41.8, 45], [69.7, 76.2, BIG, 70.7, 75.5], [90.8, 93.8, SMALL, 91.4, 93.2], [107.9, 111, SMALL, 108.6, 110.4], [125.4, 128.3, SMALL, 126, 127.8], [142.7, 145.5, SMALL, 143.2, 145], [160, 162.8, SMALL, 160.5, 162.3]]
const ARCHES: Opening[] = [
  ...([[0.6, 12], [29.1, 11.9], [57.75, 11.95]] as [number, number][]).map(([c, r]) => ({ c, r, spring: BIG + 0.25 })),
  ...[83.5, 100.85, 118.2, 135.5, 152.75, 170.05].map((c) => ({ c, r: 7.3, spring: SMALL + 0.25 })),
]
const WEST: Opening[] = [{ c: -169.8, r: 7.3, spring: SMALL + 0.25 }]

function masonry(k: Kit) {
  const d = k.detail, st = k.stone, tr = k.trim, seg = d ? 14 : 9
  const top = (x: number, y: number) => deck(EDGE, y) - 0.6
  const upper = (o: Opening[], y0: number, y1: number) => arcade(st, st, tr, { X: WALL, y0, y1, arches: o, top, foot: (_, y) => (y < 0 ? SMALL : y < 73 ? BIG : SMALL), ring: 0.85, seg, jambs: false })
  upper(ARCHES, -13.4, N0 - 0.2); upper(WEST, S0, -161.4)
  for (const [a, b, z, p0, p1] of SHAFTS) {
    pier(st, [-4.5, 4.5], [a, b], ground, z, { grow: 0.22, step: d ? 3 : 5, cap: false }); pier(tr, [-4.85, 4.85], [a - 0.28, b + 0.28], z - 0.3, z + 0.25, { soffit: true, step: 20 })
    // On the shaft between the two kinds of arch the small one springs from its own, higher block.
    if (a === 69.7) { pier(st, [-4.4, 4.4], [71, 76.2], z + 0.25, SMALL, { cap: false, step: 20 }); pier(tr, [-4.7, 4.7], [70.8, 76.45], SMALL - 0.3, SMALL + 0.25, { soffit: true, step: 20 }) }
    for (const e of [-1, 1]) pilaster(k, e, p0, p1, z)
  }
  // The abutments, whose walls run on into the hillsides past the outline.
  pier(st, [-4.4, 4.4], [177.3, N0], ground, SMALL, { cap: false, step: 3 }); pier(tr, [-4.7, 4.7], [177.05, N0], SMALL - 0.3, SMALL + 0.25, { soffit: true, step: 20 })
  pier(st, [-4.4, 4.4], [S0, -177.1], ground, SMALL, { cap: false, step: 3 }); pier(tr, [-4.7, 4.7], [S0, -176.85], SMALL - 0.3, SMALL + 0.25, { soffit: true, step: 20 })
  for (const e of [-1, 1]) { pilaster(k, e, 178, N0 - 0.05, SMALL); pilaster(k, e, S0 + 0.05, -177.7, SMALL) }
  // Their ends, above the hill.
  for (const [y, n] of [[S0, -1], [N0 - 0.2, 1]]) poly(st, [[-WALL, y, SMALL], [WALL, y, SMALL], [WALL, y, top(WALL, y)], [0, y, deck(0, y) - 0.05], [-WALL, y, top(-WALL, y)]], [0, n, 0])
  for (const [y, n] of [[S0, -1], [N0, 1]]) poly(tr, [...[-EDGE, EDGE].map((x) => [x, y, deck(EDGE, y) - 0.6] as V3), [EDGE, y, deck(EDGE, y)], [0, y, deck(0, y)], [-EDGE, y, deck(EDGE, y)]], [0, n, 0])
  // String course, cornice and its brackets.
  for (const [a, b] of [[-11.6, N0], [S0, -163.2]]) {
    const ys = [...new Set([a, ...stations(Math.ceil(a / 20) * 20, Math.floor(b / 20) * 20, 20), b])].filter((y) => y >= a && y <= b).sort((p, q) => p - q), flat = (z: number) => () => z, S = 32.35 + W
    for (const e of [-1, 1]) {
      const n: V3 = [e, 0, 0]
      run(tr, ys, e * (WALL + 0.35), 0, e * (WALL + 0.35), 0.45, flat(S), n); run(tr, ys, e * WALL, 0.5, e * (WALL + 0.35), 0.45, flat(S), UP); if (d) run(tr, ys, e * WALL, 0, e * (WALL + 0.35), 0, flat(S), DOWN)
      run(tr, ys, e * EDGE, -0.6, e * EDGE, 0, deck, n); run(tr, ys, e * WALL, -0.6, e * EDGE, -0.6, (_, y) => deck(EDGE, y), DOWN); run(tr, ys, e * PATH, 0.02, e * EDGE, 0, deck, UP)
      if (d) for (const y of stations(a + 0.6, b - 0.6, 1.5)) { const z = deck(EDGE, y) - 0.6, x0 = e * WALL, x1 = e * (EDGE - 0.3), w = 0.24, q = (yy: number): V3[] => [[x0, yy, z], [x1, yy, z], [x1, yy, z - 0.4], [e * (WALL + 0.3), yy, z - 0.95], [x0, yy, z - 0.95]]; for (const o of [-1, 1]) poly(st, q(y + o * w), [0, o, 0]); poly(st, [[x1, y - w, z], [x1, y + w, z], [x1, y + w, z - 0.4], [x1, y - w, z - 0.4]], n); poly(st, [[x1, y - w, z - 0.4], [x1, y + w, z - 0.4], [e * (WALL + 0.3), y + w, z - 0.95], [e * (WALL + 0.3), y - w, z - 0.95]], [e, 0, -1]) }
      else run(st, ys, e * (WALL + 0.4), -1.3, e * (EDGE - 0.35), -0.6, (_, y) => deck(EDGE, y), [e, 0, -0.3])
    }
  }
  // The two great piers the steel arch springs from.
  for (const [a, b, inner, base, foot0, foot1] of [[-20.3, -13.4, -11.4, 7.2 + W, -23.2, -9.7], [-161.4, -154.7, -162.5, 7.5 + W, -162.6, -152.1]] as number[][]) {
    const wide = 5.5, plinth = a > -100 ? 6.4 : 6, [ia, ib] = inner > b ? [b, inner] : [inner, a], river = a > -100
    const ledge = (x: number, y: number) => Math.max(base, ground(x, y) + 0.05)
    pier(tr, [-plinth, plinth], [foot0, foot1], ground, ledge, { step: 3.4, cap: false }); ledgeTop(tr, [-plinth, plinth], [foot0, foot1], ledge, 3.4)
    if (river) pier(st, [-7.6, 7.6], [-24.3, -9], ground, 2 + W, { step: 4 })
    pier(st, [-wide, wide], [a, b], river ? base : ground, deck(EDGE, a) - 0.55, { grow: 0.3, cap: false, step: river ? 30 : 4 })
    pier(st, [-4.5, 4.5], [ia, ib], river ? base : ground, deck(EDGE, a) - 0.55, { cap: false, step: river ? 30 : 4 })
    pier(tr, [-wide - 0.5, wide + 0.5], [a - 0.35, b + 0.35], deck(EDGE, a) - 0.6, deck(EDGE, a), { soffit: true, step: 30 })
    pier(tr, [-4.8, 4.8], [ia - 0.1, ib + 0.1], deck(EDGE, a) - 0.6, deck(EDGE, a), { soffit: true, step: 30 })
    for (const [z, g] of [[32.35 + W, 0.4], [35 + W, 0.22], [SMALL - 0.1, 0.3], [BIG - 0.1, 0.35]]) if ((z !== SMALL - 0.1 || !river) && (z !== BIG - 0.1 || river)) { pier(tr, [-wide - g, wide + g], [a - g, b + g], z, z + 0.5, { soffit: d, step: 30 }); pier(tr, [-4.5 - g, 4.5 + g], [ia - (inner > b ? 0 : g), ib + (inner > b ? g : 0)], z, z + 0.5, { soffit: d, step: 30 }) }
    // The block the ribs thrust against.
    const [s, f] = river ? [-1, a] : [1, b]
    for (const e of [-1, 1]) solid(tr, [[e * 2.9, f, base], [e * 4.6, f, base], [e * 4.6, f + s * 2.6, base], [e * 2.9, f + s * 2.6, base]], [[e * 2.9, f, base + 2.2], [e * 4.6, f, base + 2.2], [e * 4.6, f + s * 0.9, base + 1.9], [e * 2.9, f + s * 0.9, base + 1.9]], [false, true])
  }
}
/** A flat buttress on the face of a pier from the impost to the cornice, with the string course and a block carried round it. */
function pilaster(k: Kit, e: number, a: number, b: number, z: number) {
  const x0 = e * WALL, x1 = e * 4.35, box = (p: Part, g: number, z0: number, z1: (y: number) => number, caps: boolean) => {
    const X = x1 + e * g, [ya, yb] = [a - g, b + g]
    poly(p, [[X, ya, z0], [X, yb, z0], [X, yb, z1(yb)], [X, ya, z1(ya)]], [e, 0, 0])
    for (const [y, s] of [[ya, -1], [yb, 1]]) poly(p, [[x0, y, z0], [X, y, z0], [X, y, z1(y)], [x0, y, z1(y)]], [0, s, 0])
    if (caps) { poly(p, [[x0, ya, z1(ya)], [X, ya, z1(ya)], [X, yb, z1(yb)], [x0, yb, z1(yb)]], UP); if (k.detail) poly(p, [[x0, ya, z0], [X, ya, z0], [X, yb, z0], [x0, yb, z0]], DOWN) }
  }
  box(k.stone, 0, z + 0.25, (y) => deck(EDGE, y) - 0.6, false)
  box(k.trim, 0.35, 32.35 + W, () => 32.85 + W, true)
  if (k.detail) box(k.trim, 0.3, 35 + W, () => 35.45 + W, true)
}

// ---- The steel arch ----------------------------------------------------------------------------------

const ARC = new Arc(-87.4, 32.7 + W, 107.5, 66.6, () => 2.2)
const COLS = Array.from({ length: 24 }, (_, i) => -87.4 + (i - 11.5) * 5.5)
const RIB: [number, number] = [3.2, 4.25], GIRD = 33.5 + W, STEEL_S = -154.7, STEEL_N = -20.3

function steel(k: Kit) {
  const d = k.detail, st = k.steel, sh = k.steel, X = 3.72
  for (const e of [-1, 1]) {
    rib(st, sh, ARC, e * RIB[0], e * RIB[1], d ? 36 : 18, { lip: d ? 0.12 : 0 })
    const n: V3 = [e, 0, 0], ys = [STEEL_S, ...stations(-140, -40, 20), STEEL_N]
    // The plate girder under the walk's edge, its coping, and the light latticed chord below it.
    for (let i = 0; i + 1 < ys.length; i++) {
      const [a, b] = [ys[i], ys[i + 1]], T = (y: number) => deck(EDGE, y) - 0.25
      poly(st, [[e * 4.3, a, GIRD], [e * 4.3, b, GIRD], [e * 4.3, b, T(b)], [e * 4.3, a, T(a)]], n)
      if (d) poly(st, [[e * 3.4, a, GIRD], [e * 3.4, b, GIRD], [e * 3.4, b, T(b)], [e * 3.4, a, T(a)]], [-e, 0, 0])
      poly(st, [[e * 3.4, a, GIRD], [e * 4.42, a, GIRD], [e * 4.42, b, GIRD], [e * 3.4, b, GIRD]], DOWN)
    }
    run(st, ys, e * EDGE, -0.25, e * EDGE, 0, deck, n); run(st, ys, e * 4.3, -0.25, e * EDGE, -0.25, (_, y) => deck(EDGE, y), DOWN); run(st, ys, e * PATH, 0.02, e * EDGE, 0, deck, UP)
    for (const y of COLS) {
      const f = ARC.top(y) - 0.05, t = GIRD - (d ? 0.55 : 0)
      if (d) {
        plate(st, [e * 4.36, y, GIRD], [e * 4.36, y, deck(EDGE, y) - 0.25], 0.55, n); plate(st, [e * 4.34, y + 2.75, GIRD], [e * 4.34, y + 2.75, deck(EDGE, y) - 0.25], 0.14, n)
        if (t - f > 0.6) {
          // Two plates, and the lacing between them.
          for (const x of [4.1, 3.34]) bar(st, [e * x, y, f], [e * x, y, t], 0.78, 0.14, ACROSS)
          const m = Math.round((t - f) / 1)
          if (m > 1) for (const o of [-0.3, 0.3]) for (let i = 0; i < m; i++) { const [p, q] = [f + ((t - f) * i) / m, f + ((t - f) * (i + 1)) / m]; plate(st, [e * (i % 2 ? 4.05 : 3.4), y + o, p], [e * (i % 2 ? 3.4 : 4.05), y + o, q], 0.17, ALONG) }
        }
      } else if (t - f > 0.6) bar(st, [e * X, y, f], [e * X, y, t], 0.8, 0.85, ACROSS)
    }
    if (d) {
      for (const z of [GIRD - 0.1, GIRD - 0.6]) bar(st, [e * 3.72, STEEL_S, z], [e * 3.72, STEEL_N, z], 0.14, 0.9, ACROSS)
      const m = 122
      for (let i = 0; i < m; i++) { const [a, b] = [STEEL_S + ((STEEL_N - STEEL_S) * i) / m, STEEL_S + ((STEEL_N - STEEL_S) * (i + 1)) / m]; plate(st, [e * 4.15, a, i % 2 ? GIRD - 0.55 : GIRD - 0.15], [e * 4.15, b, i % 2 ? GIRD - 0.15 : GIRD - 0.55], 0.1, n) }
      // Stiffeners divide the ribs' webs, every 6 ft.
      for (const t of stations(-ARC.T + 0.01, ARC.T - 0.01, 1.83 / ARC.R)) for (const w of [0]) plate(st, ARC.at(e * (RIB[1] + 0.06), t, 0.1 + w), ARC.at(e * (RIB[1] + 0.06), t, 2.1), 0.16, ACROSS)
    }
  }
  // Between the ribs: struts and crossed laterals at the ribs' top and bottom, crossed frames between tall columns.
  const w = RIB[0], n = COLS.length
  for (let i = 0; i < n; i++) {
    const y = COLS[i], t = ARC.angle(y), t2 = i + 1 < n ? ARC.angle(COLS[i + 1]) : t
    if (!d && i % 2) continue
    const t3 = d ? t2 : ARC.angle(COLS[Math.min(n - 1, i + 2)])
    for (const dep of d ? [0.2, 2] : [2]) {
      if (d) bar(st, ARC.at(-w, t, dep), ARC.at(w, t, dep), 0.32, 0.32, ALONG); else plate(st, ARC.at(-w, t, dep), ARC.at(w, t, dep), 0.5, UP)
      if (t3 !== t) for (const e of [-1, 1]) plate(st, ARC.at(-e * w, t, dep), ARC.at(e * w, t3, dep), d ? 0.3 : 0.4, UP)
    }
    if (!d) continue
    for (const e of [-1, 1]) plate(st, ARC.at(-e * w, t, 0.2), ARC.at(e * w, t, 2), 0.26, ALONG)
    const [f, g] = [ARC.top(y), GIRD - 0.6], m = Math.floor((g - f) / 4.6)
    bar(st, [-w, y, g], [w, y, g], 0.45, 0.35, ALONG)
    for (let j = 0; j < m; j++) { const [a, b] = [f + ((g - f) * j) / m, f + ((g - f) * (j + 1)) / m]; for (const e of [-1, 1]) plate(st, [-e * w, y, a], [e * w, y, b], 0.24, ALONG); if (j) bar(st, [-w, y, a], [w, y, a], 0.28, 0.28, ALONG) }
  }
  // The deck's underside.
  poly(k.iron, [[-3.4, STEEL_S, GIRD + 0.9], [3.4, STEEL_S, GIRD + 0.9], [3.4, STEEL_N, GIRD + 0.9], [-3.4, STEEL_N, GIRD + 0.9]], DOWN)
}

// ---- The walk ---------------------------------------------------------------------------------------------

/** Lamp posts, 33.3 m apart on each side and staggered (lidar, and a photo from the river). */
const LAMPS: [number, number][] = [...[-156, -122.7, -89.5, -56.3, -23, 10.3, 43.6, 76.8, 110, 143.3, 176.7].map((y) => [-1, y] as [number, number]), ...[-169.6, -136.4, -103, -69.8, -36.5, -3.2, 30, 63.4, 96.7, 130, 163.3].map((y) => [1, y] as [number, number])]
function walk(k: Kit) {
  const d = k.detail, ys = [S0, -178, -173, -166, ...stations(-150, 170, 20), N0], xs = d ? [-PATH, -1.6, 0, 1.6, PATH] : [-PATH, 0, PATH]
  for (let i = 0; i + 1 < xs.length; i++) run(k.path, ys, xs[i], 0.03, xs[i + 1], 0.03, deck, UP)
  const ir = k.iron
  for (const e of [-1, 1]) {
    const x = e * 3.3, n: V3 = [e, 0, 0]
    if (!d) { run(ir, ys, x, 0.75, x, 1.12, deck, n); continue }
    // The iron railing, and the posts of the steel-mesh fence outside it.
    run(ir, ys, x, 1, x, 1.13, deck, n); run(ir, ys, x - e * 0.05, 1.13, x + e * 0.05, 1.13, deck, UP); run(ir, ys, x, 0.12, x, 0.22, deck, n)
    for (const y of stations(S0 + 0.3, N0 - 0.3, 0.62)) plate(ir, [x, y, deck(x, y) + 0.15], [x, y, deck(x, y) + 1.05], 0.08, n)
    const px = e * 3.62, posts = stations(S0 + 0.6, N0 - 0.6, 2.44)
    for (const y of posts) { bar(ir, [px, y, deck(px, y)], [px, y, deck(px, y) + 2.55], 0.13, 0.13, ACROSS); plate(ir, [x, y, deck(x, y)], [x, y, deck(x, y) + 1.25], 0.16, n) }
    for (let i = 0; i + 1 < posts.length; i++) { const [a, b] = [posts[i], posts[i + 1]], m = (a + b) / 2, z = (y: number, h: number): V3 => [px, y, deck(px, y) + h]; plate(ir, z(a, 2.5), z(m, 2.22), 0.05, n); plate(ir, z(m, 2.22), z(b, 2.5), 0.05, n) }
  }
  for (const [e, y] of LAMPS) {
    const x = e * 3.25, z = deck(x, y)
    if (d) {
      solid(ir, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + a * 0.24, y + b * 0.24, z] as V3), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + a * 0.13, y + b * 0.13, z + 0.9] as V3), [false, true])
      bar(ir, [x, y, z + 0.9], [x, y, z + 3.35], 0.15, 0.15, ACROSS)
      const q = (r: number, h: number) => Array.from({ length: 6 }, (_, i) => [x + r * Math.cos((i * Math.PI) / 3), y + r * Math.sin((i * Math.PI) / 3), z + h] as V3)
      solid(k.lamp, q(0.15, 3.35), q(0.27, 3.9), [true, false]); solid(ir, q(0.31, 3.9), q(0.05, 4.25), [true, true])
    } else { plate(ir, [x, y, z + 1], [x, y, z + 3.7], 0.24, ACROSS); bead(k.lamp, [x, y, z + 3.8], 0.36, true) }
  }
  // Round lights on the girders and the ribs, one at each column.
  COLS.forEach((y, i) => { if (!d && i % 3 !== 1) return; for (const e of [-1, 1]) { bead(k.lamp, [e * 4.6, y, GIRD + 1.1], d ? 0.24 : 0.36, !d); if (d) bead(k.lamp, add(ARC.at(e * 4.55, ARC.angle(y), 0.5), [0, 0, 0]), 0.22) } })
}

if (import.meta.main) for (const detail of [false, true]) {
  const k: Kit = { stone: new Part(), trim: new Part(), steel: new Part(), iron: new Part(), path: new Part(), lamp: new Part(), detail }
  masonry(k); steel(k); walk(k)
  await writeLevel('nyc-high-bridge', 'High Bridge', detail, [
    { part: k.stone, material: STONE }, { part: k.trim, material: TRIM }, { part: k.steel, material: { ...STEEL, doubleSided: true } },
    { part: k.iron, material: { ...IRON, doubleSided: true } }, { part: k.path, material: BRICK }, { part: k.lamp, material: LAMP },
  ], { frame: 'Y up, -Z north, +X east, metres; origin on the bridge\'s axis near its middle, at the level of the river', bearing: 96.93, elevation: 0 })
}
