/**
 * Severinsbrücke, Köln (1956-59, Gerd Lohmer, Fritz Leonhardt, Gutehoffnungshütte) - procedural, CC0-1.0, no textures.
 * bun generators/cologne-severinsbruecke.ts   (FAST=1 skips the search for open backs)
 *
 * One A-shaped steel pylon near the Deutz bank, three stays a side and direction, a slender steel deck on two box
 * girders, round columns, stone abutments with spiral stairs, and the concrete ramp bridges at both ends with the
 * fork east of the river. Writes the low model and models/cologne-severinsbruecke.detail.glb.
 *
 * Frame: x along the bridge (toward Deutz), y across (north), z up, metres. Anchor 6.9676031, 50.9307444, bearing
 * -11.25: the measured deck centre, 0.4 m south of the OSM outline's axis. z = 0 is the drawn Rhine (39.25 m a.s.l.);
 * every foot runs straight down to it, so the map's terrain closes round them.
 * Roadway for the map: 18.9 mid-river, 18.75 at the pylon, 16.1 at both abutments, 10.95 at the west end, 10.2 at the
 *   ends of both east branches (ROAD, SOUTHR, NORTHR). The model draws the bed 0.3 m below it, footways and tram tracks, no road surface.
 *
 * Published (de.wikipedia.org/wiki/Severinsbrücke): 691 m, spans 49.11 / 89.13 / 47.81 / 301.67 / 150.68 / 52.46 m,
 *   deck 29.5 m between railings, boxes 3.20 m wide and 4.57 to 3.00 m deep, pylon 77.2 m above its foundation, legs 42.12 m apart
 *   at the base, 4.17 to 3.36 m deep and 3.72 to 4.60 m wide, cycleways 2.25 and footways 3.00 m.
 * Measured, Geobasis NRW (dl-de/zero-2-0), DOM https://www.wcs.nrw.de/geobasis/wcs_nw_dom, bare earth
 *   https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, orthophoto https://www.wms.nrw.de/geobasis/wms_nw_dop: every road height, the
 *   pylon's outer slope and top, axes of piers and abutments, stay ends at the deck, footway and track edges, lamp spacing of 31 m.
 * OSM (ODbL): outline way/375981247, river pier way/823881795, ramp edges, tracks, footpath ramp, stairs.
 * Photos (Wikimedia Commons):
 *   Severinsbrücke 2013-05-28-01 (Rolf Heinrich, Köln, CC BY 3.0): pylon, stays and west side of the deck
 *   Severinsbrücke Köln, Rhein - Luftaufnahme-0109 (Raimond Spekking, CC BY-SA 4.0): from above
 *   Severinsbrücke - Blick unter die Brücke in Richtung Rheinauhafen-4110 (Raimond Spekking, CC BY-SA 4.0): underside, frames, pylon foot
 *   Severinsbrücke - Blick unter die Brücke in Richtung linksrheinischem Ufer-49302 (Raimond Spekking, CC BY-SA 4.0): underside, columns, west abutment
 *   Severinsbrücke Köln in West-Ost-Richtung-9521 (Raimond Spekking, CC BY-SA 4.0): roadway, lamps, pylon head
 *   Severinsbrücke, Köln-1061 (Raimond Spekking, CC BY-SA 4.0): whole side
 *   Severinsbrücke, Köln-Deutz-8742 (Raimond Spekking, CC BY-SA 4.0): from the Deutz bank
 *   Ballonfahrt über Köln - Deutz, Severinsbrücke, Blick Richtung Altstadt-RS-4084 (Raimond Spekking, CC BY-SA 4.0): from above, south-east
 *   Ballonfahrt über Köln - Deutz, Auermühle, Severinsbrücke, Blick Richtung Altstadt-RS-4088 (Raimond Spekking, CC BY-SA 3.0): east ramps
 *   Severinsbrücke über den Rhein in Köln, Deutschland (48988164816) (dronepicr, CC BY 2.0): from above
 *   Köln, Severinsbrücke -- 2014 -- 1839 (Dietmar Rabich, CC BY-SA 4.0): pylon
 *   Severinsbruecke-msu-2024-0213- (Matthias Süßen, CC BY-SA 4.0): pylon and stays
 *   Severinsbrücke at night 01 (Leonhard Lenz, CC BY-SA 4.0): floodlight
 *   Köln- Severinsbrücke, Wendeltreppe - LABW - Staatsarchiv Freiburg W 134 Nr. 063692 (Willy Pragher, CC BY 4.0): spiral stair
 *   Köln- Severinsbrücke, Brückenrampe - LABW - Staatsarchiv Freiburg W 134 Nr. 063693 (Willy Pragher, CC BY 4.0): ramp
 *   Severinsbrückenrampe - panoramio (Rembert Satow, CC BY-SA 3.0): under the ramp
 *
 * Estimated: stay ends at the head (from photos), stay thickness, spacing of cross frames and stiffeners, ramp piers
 *   (about 18.5 m apart, from two photos), depth of the ramp beams, stone courses, plinths of the pylon.
 *   No ramp pier stands at 441 to 466 m, where the link road of way/375986797 passes under the south branch.
 * Doubt: OSM maps straight steps at the south-west abutment; a photo shows a spiral stair there, which is followed.
 * Simplified: cross ribs every 3 m (really about 1.5), railings are three rails on posts, stays are single bars and not
 *   bundles of ropes. The low model drops ribs, railings, rails, stair flights and every second lamp.
 * Left out: overhead wires and their masts, road signs, inspection ladders, trees, the car park and street below.
 */
import { Part, cross, len, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { bead, face, piecewise, stations } from './bridge-kit'
import { closeUp, roomFor } from './close-backs'

export const plus = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const times = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const unit = (a: V3): V3 => times(a, 1 / (len(a) || 1))
const UP: V3 = [0, 0, 1]
export type P2 = [number, number]

// ---- Closed solids (also used by cologne-rodenkirchener-bruecke.ts) -----------------
/**
 * A closed solid through rings with the same number of corners: convex ends, wound outward by its own volume. `smooth`
 * shades each side evenly along the rings (corners stay sharp), which also lets neighbours share their vertices.
 */
export function solid(p: Part, rings: V3[][], smooth = false) {
  const n = rings[0].length, m = rings.length, T: [V3, V3, V3, V3[]?][] = [], q = rings.map((r) => r.map(() => [0, 0, 0] as V3))
  for (let k = 0; k + 1 < m; k++) for (let i = 0; i < n; i++) q[k][i] = unit(cross(sub(rings[k][(i + 1) % n], rings[k + 1][i]), sub(rings[k + 1][(i + 1) % n], rings[k][i])))
  for (let k = 0; k + 1 < m; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, [a, b, c, d] = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
    if (!smooth) { T.push([a, b, c], [a, c, d]); continue }
    const u = k ? unit(plus(q[k - 1][i], q[k][i])) : q[k][i], v = k + 2 < m ? unit(plus(q[k][i], q[k + 1][i])) : q[k][i]
    T.push([a, b, c, [u, u, v]], [a, c, d, [u, v, v]])
  }
  const [f, l] = [rings[0], rings[m - 1]]
  for (let i = 1; i + 1 < n; i++) T.push([f[0], f[i + 1], f[i]], [l[0], l[i], l[i + 1]])
  const o = f[0]
  let v = 0
  for (const [a, b, c] of T) { const g = cross(sub(b, o), sub(c, o)), e = sub(a, o); v += e[0] * g[0] + e[1] * g[1] + e[2] * g[2] }
  for (const [a, b, c, w] of T) {
    const g = cross(sub(b, a), sub(c, a))
    if (len(g) < 1e-6) continue
    if (!w) { v > 0 ? p.tri(a, b, c) : p.tri(a, c, b); continue }
    const s = (v > 0 ? 1 : -1) * Math.sign(g[0] * w[0][0] + g[1] * w[0][1] + g[2] * w[0][2]); p.tri(a, b, c, undefined, undefined, undefined, w.map((x) => times(x, s)))
  }
}
export const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
  solid(p, [z0, z1].map((z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]] as V3[]))
/** A straight closed bar, `w` across and `h` along `up`. */
export function bar(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = UP) {
  const t = unit(sub(b, a)), s = unit(cross(t, up)), u = cross(s, t)
  solid(p, [a, b].map((c) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([i, j]) => plus(c, plus(times(s, (i * w) / 2), times(u, (j * h) / 2))))))
}
/** A slim three-sided member whose ends sit inside other parts, so they stay open. */
export function slim(p: Part, a: V3, b: V3, r0: number, r1 = r0) {
  const t = unit(sub(b, a)), s = unit(cross(t, Math.abs(t[2]) > 0.9 ? [1, 0, 0] : UP)), u = cross(s, t)
  const n = [0, 1, 2].map((k) => { const g = (k * 2 * Math.PI) / 3 + Math.PI / 6; return plus(times(s, Math.cos(g)), times(u, Math.sin(g))) })
  for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, [c, d, e, f] = [plus(a, times(n[i], r0)), plus(b, times(n[i], r1)), plus(b, times(n[j], r1)), plus(a, times(n[j], r0))]
    p.tri(c, d, e, undefined, undefined, undefined, [n[i], n[i], n[j]]); p.tri(c, e, f, undefined, undefined, undefined, [n[i], n[j], n[j]]) }
}
export const post = (p: Part, x: number, y: number, z0: number, z1: number, r: number, r1 = r) => slim(p, [x, y, z0], [x, y, z1], r, r1)
/** A round upright, smooth-shaded: rings of [radius, height], closed at both ends. */
export function round(p: Part, x: number, y: number, prof: P2[], n: number) {
  const at = (k: number, r: number, z: number): V3 => { const g = (k * 2 * Math.PI) / n; return [x + r * Math.cos(g), y + r * Math.sin(g), z] }
  for (let i = 0; i + 1 < prof.length; i++) {
    const [[r0, z0], [r1, z1]] = [prof[i], prof[i + 1]], l = Math.hypot(r1 - r0, z1 - z0), m = (k: number): V3 => { const g = (k * 2 * Math.PI) / n, c = (z1 - z0) / l; return [Math.cos(g) * c, Math.sin(g) * c, (r0 - r1) / l] }
    for (let k = 0; k < n; k++) {
      const [a, b, c, d] = [at(k, r0, z0), at(k + 1, r0, z0), at(k + 1, r1, z1), at(k, r1, z1)], [s, t] = [m(k), m(k + 1)]
      p.tri(a, b, c, undefined, undefined, undefined, [s, t, t]); p.tri(a, c, d, undefined, undefined, undefined, [s, t, s])
    }
  }
  p.cap(Array.from({ length: n }, (_, k) => at(k, ...prof[0])), false); p.cap(Array.from({ length: n }, (_, k) => at(k, ...prof[prof.length - 1])), true)
}

// ---- Heights and lines, metres above the drawn Rhine (39.25 m a.s.l.) -----------------
const ROAD = piecewise([[-552, 10.95], [-531, 11.5], [-507, 12.16], [-483, 12.87], [-459, 13.59], [-434, 14.35], [-410, 15.1], [-386, 15.73], [-370, 16.05], [-344, 16.42], [-319, 16.81],
  [-293, 17.13], [-267, 17.49], [-241, 17.82], [-216, 18.07], [-190, 18.3], [-164, 18.49], [-113, 18.65], [-62, 18.77], [-10, 18.85], [41, 18.91], [67, 18.88], [93, 18.81], [118, 18.75],
  [144, 18.59], [170, 18.41], [195, 18.15], [221, 17.79], [247, 17.43], [273, 16.97], [298, 16.48], [320, 16.1]])
const SOUTHR = piecewise([[320, 16.1], [333, 15.8], [345, 15.47], [358, 15.1], [370, 14.75], [383, 14.42], [408, 14.05], [432, 13.79], [459, 13.46], [473, 13.25], [503, 12.45], [530, 11.67], [553, 10.96], [573, 10.2]])
const NORTHR = piecewise([[320, 16.1], [333, 15.8], [346, 15.4], [360, 14.95], [374, 14.6], [389, 14.14], [405, 13.65], [420, 13.2], [432, 12.81], [457, 12.08], [482, 11.26], [506, 10.51]])
const HALF = 15.05, W0 = -369.9, E0 = 320.9, PYLON = 117.8
const PIERS = [-320.8, -231.7, -183.9, 268.5]

/** One cross-section: its north and south edge in plan, the road's height at both. Offsets `w` run from the north edge. */
export type St = { n: P2; s: P2; zn: number; zs: number }
const width = (t: St) => Math.hypot(t.s[0] - t.n[0], t.s[1] - t.n[1])
const at = (t: St, w: number, dz: number): V3 => { const k = w / width(t); return [t.n[0] + (t.s[0] - t.n[0]) * k, t.n[1] + (t.s[1] - t.n[1]) * k, t.zn + (t.zs - t.zn) * k + dz] }
/** A solid swept along the stations, its section given as [offset, height above the road]. */
export const sweep = (p: Part, sts: St[], sec: (t: St, i: number) => P2[]) => solid(p, sts.map((t, i) => sec(t, i).map(([w, dz]) => at(t, w, dz))), true)
/** The same stations with both ends pushed out by `d` (the first by `d0`), so that end faces of stacked layers never share a plane. */
export function grow(sts: St[], d: number, d0 = d): St[] {
  const push = (u: P2, v: P2): P2 => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [v[0] + ((v[0] - u[0]) / l) * d, v[1] + ((v[1] - u[1]) / l) * d] }, k = sts.length - 1, e = (a: St, b: St): St => ({ ...b, n: push(a.n, b.n), s: push(a.s, b.s) })
  return [d0 === d ? e(sts[1], sts[0]) : ((q) => ({ ...sts[0], n: q(sts[1].n, sts[0].n), s: q(sts[1].s, sts[0].s) }))((u: P2, v: P2): P2 => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [v[0] + ((v[0] - u[0]) / l) * d0, v[1] + ((v[1] - u[1]) / l) * d0] }), ...sts.slice(1, k), e(sts[k - 1], sts[k])]
}
export const rect = (w0: number, w1: number, z0: number, z1: number): P2[] => [[w0, z0], [w1, z0], [w1, z1], [w0, z1]]
/** Stations between two edge lines given as polylines, sampled at the same share of their length. */
function between(n: P2[], s: P2[], ts: number[], zn: (x: number) => number, zs = zn): St[] {
  const along = (l: P2[], t: number): P2 => {
    const L = [0]; for (let i = 1; i < l.length; i++) L.push(L[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]))
    const d = t * L[L.length - 1]; let i = 1; while (i < l.length - 1 && L[i] < d) i++
    const k = (d - L[i - 1]) / (L[i] - L[i - 1]); return [l[i - 1][0] + (l[i][0] - l[i - 1][0]) * k, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * k]
  }
  return ts.map((t) => { const a = along(n, t), b = along(s, t), x = (a[0] + b[0]) / 2; return { n: a, s: b, zn: zn(x), zs: zs(x) } })
}

export type Layer = { steel: Part; stone: Part; concrete: Part; path: Part; deck: Part; lamp: Part }
export const layer = (): Layer => ({ steel: new Part(), stone: new Part(), concrete: new Part(), path: new Part(), deck: new Part(), lamp: new Part() })

// What every deck carries: footways at an edge, the bed under the map's road, tram tracks, railings, lamps.
const PAN = -0.3
/** How far a layer that grows by `d` is pushed out at its start: `after` lets it begin exactly where the deck before ends its own. */
type Start = (d: number) => number
const free: Start = (d) => d, after: Start = (d) => -d, joint: Start = (d) => 0.3 - d
function pan(L: Layer, sts: St[], i0 = 0.2, i1 = 0.2, from = free) { sweep(L.deck, grow(sts, 0.07, from(0.07)), (t) => rect(i0, width(t) - i1, PAN - 0.35, PAN)) }
/** A footway along the north (side 0) or south (1) edge. */
function footway(L: Layer, sts: St[], side: 0 | 1, wide: (t: St) => number, from = free) {
  sweep(L.path, grow(sts, 0.14, from(0.14)), (t, i) => { const W = width(t), w = wide(sts[i]); return side ? rect(W - w, W - 0.3, PAN - 0.1, 0.22) : rect(0.3, w, PAN - 0.1, 0.22) })
}
/** Two tram tracks on their bed, `c` the offset of the bed's middle. */
function tram(L: Layer, sts: St[], c: (t: St) => number, fine: boolean, from = free) {
  const g = grow(sts, 0.21, from(0.21)), h = grow(sts, 0.28, from(0.28))
  sweep(L.deck, g, (_, i) => rect(c(sts[i]) - 3.05, c(sts[i]) + 3.05, PAN - 0.1, 0.1))
  if (fine) for (const o of [-1.65, 1.65]) for (const r of [-0.72, 0.72]) sweep(L.steel, h, (_, i) => rect(c(sts[i]) + o + r - 0.07, c(sts[i]) + o + r + 0.07, 0.02, 0.2))
}
/** Steps `gap` metres apart along an edge, as points of the plan with the road's height. */
export function walk(sts: St[], w: (t: St) => number, gap: number, first = gap / 2): V3[] {
  const l = sts.map((t) => at(t, w(t), 0)), out: V3[] = []; let next = first, d = 0
  for (let i = 1; i < l.length; i++) { const s = len(sub(l[i], l[i - 1])); while (next <= d + s) { const k = (next - d) / s; out.push([0, 1, 2].map((q) => l[i - 1][q] + (l[i][q] - l[i - 1][q]) * k) as V3); next += gap } d += s }
  return out
}
export function railing(L: Layer, sts: St[], side: 0 | 1, base = 0.2) {
  const w = (t: St, a: number) => (side ? width(t) - a : a)
  for (const [z, h, d] of [[0.16, 0.1, 0.05], [0.6, 0.09, 0.04], [1.08, 0.12, 0.08]]) sweep(L.steel, sts, (t) => rect(w(t, 0.16) - d, w(t, 0.16) + d, base + z - h / 2, base + z + h / 2))
  for (const [x, y, z] of walk(sts, (t) => w(t, 0.16), 3.6)) post(L.steel, x, y, z + base - 0.04, z + base + 1.06, 0.07)
}
/** Street lamps: a tapered pole on the kerb, a short arm over the road, a lamp head. */
function lamps(L: Layer, sts: St[], w: (t: St) => number, over: 1 | -1, gap: number, first: number, fine: boolean, skip: (x: number) => boolean = () => false) {
  for (const [i, [x, y, z]] of walk(sts, w, gap, first).entries()) {
    if (skip(x) || (!fine && i % 2)) continue
    const top = z + 9.6, e: V3 = [x, y + over * 1.9, top + 0.25]
    if (fine) { post(L.steel, x, y, z - 0.2, top + 0.06, 0.2, 0.1); slim(L.steel, [x, y - over * 0.05, top - 0.02], [x, y + over * 1.6, top + 0.2], 0.09); box(L.steel, x - 0.2, x + 0.2, Math.min(e[1] - 0.45, e[1] + 0.35), Math.max(e[1] - 0.45, e[1] + 0.35), top + 0.12, top + 0.32); bead(L.lamp, [x, e[1], top + 0.06], 0.26) }
    else { post(L.steel, x, y, z - 0.2, top, 0.18); bead(L.lamp, [x, y + over * 0.3, top], 0.55, true) }
  }
}

// ---- The steel bridge -------------------------------------------------------------------
const mainSt = (x: number): St => ({ n: [x, HALF], s: [x, -HALF], zn: ROAD(x), zs: ROAD(x) })
/** Depth of the box girders below the road: 4.57 m over the river, 3.00 m at the abutments (published). */
const DEPTH = piecewise([[W0, 3.0], [-183.9, 4.57], [268.5, 4.57], [E0, 3.0]])
function deck(L: Layer, fine: boolean) {
  const p = L.steel, xs = fine ? stations(W0 + 0.4, E0 - 0.4, 27) : [W0 + 0.4, -320, -267, -216, -164, -62, 41, 118, 170, 221, 273, E0 - 0.4], sts = xs.map(mainSt), W = 2 * HALF
  pan(L, sts); footway(L, sts, 0, () => 5.7); footway(L, sts, 1, () => 5.7); tram(L, sts, () => HALF, fine)
  sweep(p, sts, () => rect(0.1, W - 0.1, -1.0, PAN - 0.3)) // the deck plate
  for (const s of [0, 1]) {
    const m = (a: number, b: number, z0: number, z1: number) => (s ? rect(W - b, W - a, z0, z1) : rect(a, b, z0, z1))
    sweep(p, sts, () => m(0, 0.32, -1.05, 0.3)) // edge beam
    sweep(p, sts, (_, i) => m(1.35, 4.55, -DEPTH(xs[i]), -0.95)) // box girder, 3.20 m wide
    if (!fine) continue
    sweep(p, sts, (_, i) => m(1.22, 4.68, -DEPTH(xs[i]) - 0.05, -DEPTH(xs[i]) + 0.1)) // its bottom flange
    railing(L, sts, s as 0 | 1, 0.28)
    const y = (s ? -1 : 1) * 9.95, tube = xs.map((x): V3[] => Array.from({ length: 6 }, (_, k) => [x, y + 0.24 * Math.cos((k * Math.PI) / 3), ROAD(x) - 1.75 + 0.24 * Math.sin((k * Math.PI) / 3)]))
    solid(p, tube, true) // drain pipe
  }
  if (fine) {
    for (const x of stations(W0 + 5, E0 - 5, 9.6)) for (const s of [-1, 1]) { // the outer webs' stiffeners
      if (Math.abs(x - PYLON) < 3) continue
      const z = ROAD(x), y = [s * (HALF - 1.45), s * (HALF - 1.05)].sort((a, b) => a - b)
      box(p, x - 0.07, x + 0.07, y[0], y[1], z - DEPTH(x) + 0.05, z - 0.95)
    }
    for (const x of stations(W0 + 3, E0 - 3, 3.05)) { // cross ribs, their ends inside the boxes and their tops against the plate
      const [z0, z1, y] = [ROAD(x) - 1.5, ROAD(x) - 0.95, 10.55]
      face(p, [x - 0.09, -y, z0], [x + 0.09, -y, z0], [x + 0.09, y, z0], [x - 0.09, y, z0], [0, 0, -1])
      for (const d of [-1, 1]) face(p, [x + d * 0.09, -y, z0], [x + d * 0.09, y, z0], [x + d * 0.09, y, z1], [x + d * 0.09, -y, z1], [d, 0, 0])
    }
    sweep(p, sts, () => rect(HALF - 0.12, HALF + 0.12, -1.7, -0.95))
    for (const x of [...stations(W0 + 24, -190, 42), ...stations(-168.7, 253, 15.2), 291]) { // deep cross frames
      const z = ROAD(x) - DEPTH(x)
      box(p, x - 0.1, x + 0.1, -10.6, 10.6, z + 0.9, ROAD(x) - 0.95); box(p, x - 0.3, x + 0.3, -10.6, 10.6, z + 0.8, z + 0.95)
    }
  } else for (const x of stations(-300, 290, 30)) box(p, x - 0.3, x + 0.3, -10.6, 10.6, ROAD(x) - DEPTH(x) + 0.9, ROAD(x) - 0.9)
  for (const x of PIERS) for (const s of [-1, 1]) { // round steel columns under the box girders
    const t = ROAD(x) - DEPTH(x) + 0.02, y = s * 12.1
    round(p, x, y, fine ? [[0.66, 0], [0.66, t - 0.9], [1.0, t - 0.35], [1.0, t]] : [[0.75, 0], [0.75, t]], fine ? 14 : 8)
  }
  for (const [s, o] of [[0, -1], [1, 1]] as [number, 1 | -1][]) lamps(L, sts, () => (s ? W - 2.95 : 2.95), o, 30.9, 29.2, fine, (x) => Math.abs(x - PYLON) < 3)
}

// ---- Pylon and stays ----------------------------------------------------------------------
const FOOT = 7.05, TOP = 81.65, LINTEL = 68.25
const outer = (z: number) => 22.98 - (z - 4.45) * 0.2519, inner = (z: number) => outer(z) - 3.84 - (z - 4.45) * 0.0197, deep = (z: number) => 2.085 - ((z - 4.45) / 77.2) * 0.405
type Stay = { x: number; z: number; y: number; w: number; h: number }
const STAYS: Stay[] = [
  { x: -55.6, z: 78.05, y: 1.12, w: 0.5, h: 0.62 }, { x: 16, z: 74.65, y: 1.55, w: 0.42, h: 0.5 }, { x: 68, z: 71.45, y: 2.05, w: 0.3, h: 0.36 },
  { x: 159.5, z: 71.45, y: 2.05, w: 0.3, h: 0.36 }, { x: 203, z: 74.65, y: 1.55, w: 0.42, h: 0.5 }, { x: 264.5, z: 78.05, y: 1.12, w: 0.5, h: 0.62 },
]
function pylon(L: Layer, fine: boolean) {
  const p = L.steel, X = PYLON
  // leg section at height z on side s: x half depth a, from y0 (inner) to y1 (outer)
  const ring = (z: number, s: number, y0: number, y1: number, a: number): V3[] => [[X - a, s * y0, z], [X + a, s * y0, z], [X + a, s * y1, z], [X - a, s * y1, z]]
  for (const s of [-1, 1]) {
    if (fine) { // recessed webs between raised frames, as the riveted posts are edged
      const zs = [FOOT, LINTEL]
      solid(p, zs.map((z) => ring(z, s, inner(z) + 0.3, outer(z) - 0.3, deep(z) - 0.16)))
      solid(p, zs.map((z) => ring(z, s, outer(z) - 0.75, outer(z), deep(z)))); solid(p, zs.map((z) => ring(z, s, inner(z), inner(z) + 0.75, deep(z))))
      solid(p, [FOOT, FOOT + 0.35].map((z) => ring(z, s, inner(z) - 0.18, outer(z) + 0.18, deep(z) + 0.18)))
      for (const f of stations(0.06, 0.94, 0.1)) for (const e of [-1, 1]) { const y = s * (inner(FOOT) + f * 3.9); box(p, X + Math.min(e * 1.9, e * 2.2), X + Math.max(e * 1.9, e * 2.2), y - 0.06, y + 0.06, FOOT + 0.3, FOOT + 1.0) }
    } else solid(p, [FOOT, LINTEL].map((z) => ring(z, s, inner(z), outer(z), deep(z))))
    const q = (z: number, g: number): V3[] => ring(z, s, inner(z) - g, outer(z) + g, 2.3 + g)
    solid(L.concrete, [q(3.9, 0.35), q(FOOT + 0.02, 0.1)]) // concrete plinths
  }
  const head = (z: number, i: number, a: number): V3[] => [[X - a, -outer(z) + i, z], [X + a, -outer(z) + i, z], [X + a, outer(z) - i, z], [X - a, outer(z) - i, z]]
  if (fine) {
    solid(p, [head(LINTEL, 0.3, deep(LINTEL) - 0.16), head(TOP - 0.55, 0.3, deep(TOP) - 0.16)])
    for (const s of [-1, 1]) solid(p, [LINTEL, TOP - 0.55].map((z) => ring(z, s, outer(z) - 0.75, outer(z), deep(z))))
    solid(p, [head(TOP - 1.75, 0.7, deep(TOP)), head(TOP - 0.55, 0.7, deep(TOP))]) // the frame closes under the cap and round the opening
    const g = inner(LINTEL)
    solid(p, [LINTEL, LINTEL + 0.75].map((z) => [[X - deep(z), -g - 0.75, z], [X + deep(z), -g - 0.75, z], [X + deep(z), g + 0.75, z], [X - deep(z), g + 0.75, z]]))
  } else solid(p, [head(LINTEL, 0, deep(LINTEL)), head(TOP - 0.5, 0, deep(TOP))])
  box(p, X - 2.05, X + 2.05, -3.78, 3.78, TOP - 0.55, TOP)
  for (const t of STAYS) for (const s of [-1, 1]) {
    const e = Math.sign(t.x - X), fx = X + e * (deep(t.z) - 0.2), a: V3 = [X + e * 2.75, s * t.y, t.z], z1 = ROAD(t.x) + 0.1, b: V3 = [t.x, s * 12.15, z1], d = unit(sub(b, a))
    const k = fine ? 1 : 1.25
    bar(p, a, plus(b, times(d, 1.2)), t.w * k, t.h * k)
    if (!fine) { box(p, Math.min(fx, a[0]), Math.max(fx, a[0]), s * t.y - 0.45, s * t.y + 0.45, t.z - 0.5, t.z + 1.0); continue }
    // the funnel the stay leaves the head by, wide at the wall, and its casing at the deck
    const c = plus(a, times(d, 0.35)), r = t.w * 1.05 + 0.05, u = t.h * 0.75, wide = 0.55 + t.w
    solid(p, [[[fx, s * t.y - wide, t.z - 1.5], [fx, s * t.y + wide, t.z - 1.5], [fx, s * t.y + wide, t.z + 0.9], [fx, s * t.y - wide, t.z + 0.9]],
      [[c[0], c[1] - r, c[2] - u], [c[0], c[1] + r, c[2] - u], [c[0], c[1] + r, c[2] + u], [c[0], c[1] - r, c[2] + u]]])
    const f = plus(b, times(d, -1.6)); bar(p, f, plus(b, times(d, 0.8)), t.w + 0.22, t.h + 0.22)
  }
  // the river pier: a long stone island with pointed-round heads, courses, and the radar booms on both ends
  const S = L.stone, plan = (g: number): P2[] => { const c = 0.8, h = 3.95 + g, m = fine ? 5 : 3, o: P2[] = []
    for (const s of [1, -1]) for (let i = 0; i <= m; i++) { const f = ((i / m) * Math.PI) / 1; o.push([X + s * h * Math.cos(f), c * 0 + s * (25.2 + (4.1 + g) * Math.sin(f)) * 1 + 0]) }
    return o }
  const lv = (g: number, z: number): V3[] => plan(g).map(([x, y]) => [x, y, z])
  const rings = [lv(0.1, 0)]
  if (fine) for (const z of [0.95, 1.9, 2.85]) rings.push(lv(0.1, z - 0.12), lv(0, z - 0.06), lv(0, z), lv(0.1, z + 0.06))
  rings.push(lv(0.1, 3.5), lv(0.28, 3.55), lv(0.28, 4.25), lv(0.1, 4.35)); solid(S, rings)
  if (fine) for (const s of [-1, 1]) {
    round(p, X, s * 26.6, [[0.14, 4.3], [0.14, 8.4]], 6); bar(p, [X, s * 24.6, 8.5], [X, s * 34, 8.5], 0.3, 0.34); box(p, X - 0.25, X + 0.25, Math.min(s * 33.9, s * 34.6), Math.max(s * 33.9, s * 34.6), 8.1, 8.9)
  }
}

// ---- Abutments with their spiral stairs ----------------------------------------------------
function spiral(L: Layer, x: number, y: number, z0: number, z1: number, from: number, turn: number, fine: boolean) {
  const C = L.concrete, R = 2.15
  round(C, x, y, [[0.36, 0], [0.36, z1 - 0.1]], fine ? 8 : 5)
  if (!fine) return
  const N = Math.round((z1 - z0) / 0.21), da = 0.25 * turn, h = (z1 - z0) / N, pt = (a: number, r: number, z: number): V3 => [x + r * Math.cos(a), y + r * Math.sin(a), z], a0 = from - N * da
  for (let i = 0; i < N; i++) { const [a, b] = [a0 + i * da, a0 + (i + 1.06) * da], z = z0 + (i + 1) * h
    solid(C, [z - 0.3, z].map((q) => [pt(a, 0.3, q), pt(a, R, q), pt(b, R, q), pt(b, 0.3, q)])) }
  const sq = (a: number, z: number): V3[] => [pt(a, R - 0.13, z), pt(a, R - 0.03, z), pt(a, R - 0.03, z + 0.1), pt(a, R - 0.13, z + 0.1)]
  for (const dz of [1.0]) solid(L.steel, Array.from({ length: Math.ceil(N / 1.5) + 1 }, (_, i) => { const k = Math.min(N, i * 1.5); return sq(a0 + k * da, z0 + k * h + dz) }), true)
  for (let i = 1; i < N; i += 3) { const a = a0 + (i + 0.5) * da, [u, v] = pt(a, R - 0.08, 0); post(L.steel, u, v, z0 + (i + 1) * h - 0.05, z0 + (i + 0.5) * h + 1.05, 0.05) }
}
function abutment(L: Layer, side: -1 | 1, fine: boolean) {
  const S = L.stone, x0 = side < 0 ? -374.3 : 320.4, x1 = side < 0 ? -369.4 : 325.3, xf = side < 0 ? x1 : x0, out = side < 0 ? 1 : -1, z = ROAD(side < 0 ? W0 : E0), yN = 16.7, yS = -17.0
  const seat = z - 3.0 - 0.45, back = xf - out * 1.7
  // the wall under the girders, the back wall behind them, and the two flanking piers with the stair landings
  box(S, Math.min(back, x0 === xf ? x1 : x0), Math.max(back, x0 === xf ? x1 : x0), -13.9, 13.9, 0, z + PAN - 0.55)
  box(S, Math.min(xf, back), Math.max(xf, back), -13.9, 13.9, 0, seat)
  for (const s of [-1, 1]) { const y = s > 0 ? yN : -yS, a = 13.9
    box(S, x0, x1, Math.min(s * a, s * y), Math.max(s * a, s * y), 0, z - 0.1)
    box(L.path, x0 + 0.24, x1 - 0.24, Math.min(s * 13.4, s * (y - 0.1)), Math.max(s * 13.4, s * (y - 0.1)), z - 0.45, z + 0.12)
    const mid = (x0 + x1) / 2, ends: [V3, V3][] = [[[x0 + 0.2, s * HALF, 0], [x0 + 0.2, s * (y - 0.2), 0]], [[x1 - 0.2, s * HALF, 0], [x1 - 0.2, s * (y - 0.2), 0]], [[x0 + 0.2, s * (y - 0.2), 0], [mid - 1.2, s * (y - 0.2), 0]], [[mid + 1.2, s * (y - 0.2), 0], [x1 - 0.2, s * (y - 0.2), 0]]]
    if (fine) for (const [u, v] of ends) { for (const h of [0.55, 1.25]) bar(L.steel, plus(u, [0, 0, z + h]), plus(v, [0, 0, z + h]), 0.1, 0.1); for (const e of [u, v]) post(L.steel, e[0], e[1], z + 0.15, z + 1.28, 0.08) }
    if (fine) { // rough courses on the face over the street, set 7 cm proud
      for (let h = 7.6; h < seat - 0.9; h += 1.0) { box(S, Math.min(xf, xf + out * 0.07), Math.max(xf, xf + out * 0.07), Math.min(s * 0.05, s * (y - 0.1)), Math.max(s * 0.05, s * (y - 0.1)), h, h + 0.86) }
      for (let h = 7.6; h < z - 1.2; h += 1.0) box(S, x0 + 0.1, x1 - 0.1, Math.min(s * y, s * (y + 0.07)), Math.max(s * y, s * (y + 0.07)), h, h + 0.86)
    }
  }
  for (const s of [-1, 1]) if (fine) box(L.steel, Math.min(xf - out * 1.2, xf - out * 0.3), Math.max(xf - out * 1.2, xf - out * 0.3), s * 12.1 - 0.8, s * 12.1 + 0.8, seat - 0.02, seat + 0.44) // bearings
  const g = side < 0 ? 5.75 : 6.9, mid = (x0 + x1) / 2
  for (const s of [-1, 1]) spiral(L, mid, s * ((s > 0 ? yN : -yS) + 2.2), g, z + 0.2, s > 0 ? -Math.PI / 2 : Math.PI / 2, side < 0 ? s : -s, fine)
}

// ---- The concrete ramp bridges ----------------------------------------------------------------
type Ramp = { sts: St[]; first: boolean; last: boolean; beam: number; bare?: number[] }
/** Slab, edge beams on pairs of piers, fish-bellied cross ribs: one bay per station. */
function ramp(L: Layer, { sts, first, last, beam, bare = [] }: Ramp, fine: boolean) {
  const C = L.concrete, B = 1.5
  sweep(C, sts, (t) => rect(0.04, width(t) - 0.04, -0.97, PAN - 0.3))
  for (const s of [0, 1]) {
    const m = (t: St, a: number, b: number, z0: number, z1: number) => { const W = width(t); return s ? rect(W - b, W - a, z0, z1) : rect(a, b, z0, z1) }
    for (const q of s && bare.length ? [sts.slice(0, 2), sts.slice(2)] : [sts]) sweep(C, q, (t) => m(t, 0, 0.32, -0.9, 0.3)) // open where the slip path leaves
    sweep(C, sts, (t) => m(t, beam, beam + B, -1.95, -0.9))
    if (fine && s && bare.length) { railing(L, sts.slice(0, 2), 1, 0.24); railing(L, sts.slice(2), 1, 0.24) } else if (fine) railing(L, sts, s as 0 | 1, 0.24)
    for (const [i, t] of sts.entries()) {
      if (bare.includes(i) || (i === 0 && !first) || (i === sts.length - 1 && !last)) continue
      const W = width(t), w = s ? W - beam - B / 2 : beam + B / 2, c = at(t, w, 0), d = unit([t.s[0] - t.n[0], t.s[1] - t.n[1], 0]), n: V3 = [-d[1], d[0], 0]
      const q = (a: number, b: number, z: number): V3[] => { const k = fine ? 0.28 : 0; const o: P2[] = k ? [[-a + k, -b], [a - k, -b], [a, -b + k], [a, b - k], [a - k, b], [-a + k, b], [-a, b - k], [-a, -b + k]] : [[-a, -b], [a, -b], [a, b], [-a, b]]; return o.map(([u, v]) => [c[0] + d[0] * u + n[0] * v, c[1] + d[1] * u + n[1] * v, z]) }
      solid(C, fine ? [q(1.35, 0.75, 0), q(1.22, 0.68, c[2] - 2.6), q(1.22, 0.68, c[2] - 1.9)] : [q(1.1, 0.72, 0), q(1.1, 0.72, c[2] - 1.9)])
      if (fine) solid(C, [q(0.8, 0.8, c[2] - 2.35), q(0.8, 2.2, c[2] - 1.9)]) // the beam's haunch over the pier
    }
  }
  if (!fine) return
  for (let i = 0; i + 1 < sts.length; i++) for (const f of bare[0] === i + 1 || bare[1] === i ? [0.5] : bare.includes(i) ? [] : [1 / 6, 1 / 2, 5 / 6]) { // ribs, deepest in the middle
    const l = (u: number, v: number) => u + (v - u) * f, a = sts[i], b = sts[i + 1], t: St = { n: [l(a.n[0], b.n[0]), l(a.n[1], b.n[1])], s: [l(a.s[0], b.s[0]), l(a.s[1], b.s[1])], zn: l(a.zn, b.zn), zs: l(a.zs, b.zs) }
    const W = width(t), d = unit([t.s[0] - t.n[0], t.s[1] - t.n[1], 0]), n: V3 = [-d[1] * 0.2, d[0] * 0.2, 0], sec: P2[] = [[beam + B - 0.1, -0.9], [beam + B - 0.1, -1.5], [W / 2, -1.85], [W - beam - B + 0.1, -1.5], [W - beam - B + 0.1, -0.9]]
    solid(C, [-1, 1].map((k) => sec.map(([w, z]) => plus(at(t, w, z), times(n, k)))))
  }
}
/** The end of a ramp bridge: a block down to y = 0 between two stations, its top under the map's road. */
const endBlock = (L: Layer, a: St, b: St) => sweep(L.concrete, [a, b], (t) => [[0.05, -t.zn], [width(t) - 0.05, -t.zs], [width(t) - 0.05, PAN - 0.1], [0.05, PAN - 0.1]])

const y4 = (l: P2[]): P2[] => l.map(([x, y]) => [x, y + 0.4]) // OSM's axis lies 0.4 m north of the measured deck centre
const WN = y4([[-374.3, 13.6], [-491.4, 13.4], [-519.2, 14.1], [-531.4, 15.4], [-540.9, 17.0]]), WS = y4([[-374.3, -14.7], [-472.3, -14.7], [-489.4, -15], [-505.7, -15.8], [-518.6, -17.3], [-529, -19.5], [-540.9, -23.6]])
const EN = y4([[325.3, 13.6], [343.9, 13.8], [372.1, 15.2], [389.5, 16.2], [401.2, 17.4], [416.8, 19.3]]), ES = y4([[325.3, -14.4], [416.8, -14.4]])
const NN = y4([[416.8, 19.3], [443.2, 23.6], [463.6, 28.1], [477.2, 31.6], [487.5, 35.4]]), NS = y4([[416.8, 1.0], [440.1, 5.5], [452.3, 7.7], [476.5, 13.2], [500, 20.2]])
const SN = y4([[416.8, 0.6], [498.9, 0.9], [516.2, 0.3], [531.4, -1.7], [546.8, -5.7], [561.6, -12.6], [572.5, -19.3]]), SS = y4([[416.8, -14.4], [430.6, -14.4], [431.6, -11.1], [457, -11], [504.1, -11.2], [521.3, -13.1], [536.7, -16.7], [549.8, -21.3], [564.5, -29.6]])
function ramps(L: Layer, fine: boolean) {
  const n = (k: number) => stations(0, 1, 1 / k + 1e-9)
  const west = between(WN, WS, n(9), ROAD), east = between(EN, ES, n(5), NORTHR, SOUTHR), north = between(NN, NS, n(4), NORTHR)
  // the south branch's edge steps back where the footpath leaves it: hold the stations to x = const there
  const sN = piecewise(SN), sS = piecewise([[416.8, -14.0], [430.6, -14.0], [431.6, -10.7], [457, -10.6], [504.1, -10.8]])
  // no piers between 441 and 466: the link road on way/375986797 passes under there
  const S0 = [416.8, 430.6, 431.6, 440, 467, 485], tail = between(y4([[500, 0.9], [516.2, 0.3], [531.4, -1.7], [546.8, -5.7], [561.6, -12.6], [572.5, -19.3]]), y4([[500, -11.2], [504.1, -11.2], [521.3, -13.1], [536.7, -16.7], [549.8, -21.3], [564.5, -29.6]]), n(4), SOUTHR)
  const flat = S0.map((x): St => ({ n: [x, sN(x)], s: [x, sS(x)], zn: SOUTHR(x), zs: SOUTHR(x) })), S = [...flat, ...tail]
  // at the fork the common deck still tilts from the south road down to the north one: both branches start on that slope and level out by their next station
  const last = east[east.length - 1], tilt = (y: number) => last.zn + ((last.zs - last.zn) * (last.n[1] - y)) / (last.n[1] - last.s[1])
  for (const t of [north[0], S[0]]) { t.zn = tilt(t.n[1]); t.zs = tilt(t.s[1]) }
  ramp(L, { sts: west, first: false, last: false, beam: 2.4 }, fine); const wx = [mainSt(W0 + 0.1), ...west]; pan(L, wx, 0.2, 0.2, joint)
  footway(L, wx, 0, (t) => (t === wx[0] ? 5.7 : 4.7), joint); footway(L, wx, 1, (t) => (t === wx[0] ? 5.7 : 4.7), joint)
  tram(L, wx, (t) => (t.n[1] + 0.1 * +(t !== wx[0])) * (width(t) / (t.n[1] - t.s[1])), fine, joint)
  ramp(L, { sts: east, first: false, last: false, beam: 2.4 }, fine); const ex = [mainSt(E0 - 0.1), ...east]; pan(L, ex, 0.2, 0.2, joint)
  const rail = piecewise([[320, 0], [345, 0.4], [370, 1.4], [398, 4.3], [416.8, 6.5], [425, 7.65], [440, 10.15], [460, 14.15], [480, 19.05], [500, 24.65]])
  footway(L, ex, 0, (t) => (t === ex[0] ? 5.7 : 4.9), joint); footway(L, ex, 1, (t) => (t === ex[0] ? 5.7 : 5.2), joint); tram(L, ex, (t) => t.n[1] - rail(t.n[0]), fine, joint)
  ramp(L, { sts: north, first: true, last: false, beam: 1.6 }, fine); pan(L, north, 0.2, 0.2, after)
  footway(L, north, 0, (t) => 4.9 - Math.max(0, (t.n[0] - 417) / 90), after)
  const onRail = (t: St) => { let k = 0.5; for (let i = 0; i < 40; i++) k += (t.n[1] + (t.s[1] - t.n[1]) * k - rail(t.n[0] + (t.s[0] - t.n[0]) * k)) / 60; return k * width(t) } // where the slanted section meets the tracks (OSM)
  tram(L, north, onRail, fine, after)
  // the south branch bends at stations of its own: beams and slab follow all of them, piers stand at every third bay
  ramp(L, { sts: S, first: true, last: false, beam: 1.3, bare: [1, 2] }, fine); pan(L, S, 0.2, 0.24, after); footway(L, S.slice(0, 2), 1, (t) => (t === S[0] ? 5.2 : 3.2), after)
  // slip path down to the bank at the south edge
  const slip = ([[430.3, -13.05, 13.98], [450, -17.0, 12.2], [469.5, -20.6, 10.85], [475, -20.6, 10.5]] as V3[]).map(([x, y, z], i, a): St => { const [u, v] = [a[Math.max(0, i - 1)], a[Math.min(a.length - 1, i + 1)]], k = Math.hypot(v[0] - u[0], v[1] - u[1]), m: P2 = [-(v[1] - u[1]) / k, (v[0] - u[0]) / k]; return { n: [x + m[0] * 1.5, y + m[1] * 1.5 + 0.4], s: [x - m[0] * 1.5, y - m[1] * 1.5 + 0.4], zn: z, zs: z } })
  slip[0] = { n: [430.81, -10.6], s: [430.81, -14.0], zn: SOUTHR(430.6), zs: SOUTHR(430.6) } // flush with the end of the branch's footway
  sweep(L.concrete, slip, (t) => rect(0, width(t), -0.75, 0.05)); sweep(L.path, grow(slip, 0.07), (t) => rect(0.2, width(t) - 0.2, -0.1, 0.22))
  if (fine) { railing(L, slip, 0, 0.12); railing(L, slip, 1, 0.12) }
  for (const t of slip.slice(1, 3)) { const c = at(t, 1.5, 0); box(L.concrete, c[0] - 0.45, c[0] + 0.45, c[1] - 0.8, c[1] + 0.8, 0, c[2] - 0.7) }
  sweep(L.concrete, [slip[3], { ...slip[3], n: [476.2, slip[3].n[1]], s: [476.2, slip[3].s[1]] }], () => rect(0.02, 2.98, -10.5, 0.12))
  // the ends on the embankments
  const beyond = (a: St, b: St, d: number): St => { const e = (u: P2, v: P2): P2 => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [v[0] + ((v[0] - u[0]) / l) * d, v[1] + ((v[1] - u[1]) / l) * d] }; return { ...b, n: e(a.n, b.n), s: e(a.s, b.s) } }
  for (const r of [west, north, S]) { const k = r.length - 1; endBlock(L, r[k], beyond(r[k - 1], r[k], 2.2)) }
  for (const [r, w, o, f] of [[west, 0, -1, 10], [west, 1, 1, 10], [east, 0, -1, 14], [east, 1, 1, 14], [north, 0, -1, 12]] as [St[], number, 1 | -1, number][]) lamps(L, r, (t) => (w ? width(t) - 3.0 : 3.0), o, 30.9, f, fine)
  lamps(L, S, (t) => width(t) - 0.7, 1, 30.9, 22, fine)
}

// ---- Night: the pylon stands in floodlight from its pier, strongest low down; the stays catch a little -----------
const steelLit = (q: V3, n: V3) => (Math.abs(q[0] - PYLON) < 3.2 && Math.abs(q[1]) > 0 && (q[2] > 22 || (Math.abs(q[1]) > 15.3 && q[2] > 7)) ? (n[2] > 0.7 ? 0.1 : 0.85 - 0.45 * Math.min(1, q[2] / 82)) : q[2] > 30 ? 0.15 : 0)

if (import.meta.main) for (const fine of [false, true]) {
  const L = layer()
  deck(L, fine); pylon(L, fine); abutment(L, -1, fine); abutment(L, 1, fine); ramps(L, fine)
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: L.steel, material: { name: 'bridge-green', color: 0xaad4b4, floodlight: steelLit } },
    { part: L.stone, material: { name: 'stone', color: 0xb3a799 } },
    { part: L.concrete, material: { name: 'concrete', color: 0xc9c5ba } },
    { part: L.path, material: { name: 'path', color: 0xb9b4b0 } },
    { part: L.deck, material: { name: 'track-bed', color: 0x9a918b } },
    { part: L.lamp, material: { name: 'lamp', color: 0xaad4b4 } },
  ]
  const file = `cologne-severinsbruecke${fine ? '.detail' : ''}.glb`, [maxT, maxB] = fine ? [38000, 1460 * 1024] : [6400, 243 * 1024]
  const count = () => list.reduce((n, { part }) => n + part.triangles, 0), own = count(), size = writeGlb('Severinsbrücke', list).length
  const room = roomFor(own, maxT, size, maxB), added = process.env.FAST ? 0 : closeUp(list, { tris: Math.max(0, Math.min(room.tris, 300)), bytes: Math.max(0, room.bytes) })
  const glb = writeGlb('Severinsbrücke', list, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at mid-bridge on the water', bearing: -11.25 })
  console.log(`${file}: ${own} + ${added} triangles, ${(glb.length / 1024).toFixed(0)} KB;`, Object.entries(L).map(([k, v]) => `${k} ${v.triangles}`).join(', '))
  if (count() > (fine ? 40000 : 6500) || glb.length > (fine ? 1536 : 250) * 1024) throw new Error(`${file} is over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}
