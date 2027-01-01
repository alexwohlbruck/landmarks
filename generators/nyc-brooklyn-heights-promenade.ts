/**
 * Brooklyn Heights Promenade, Brooklyn, New York: procedural, CC0-1.0.
 * bun generators/nyc-brooklyn-heights-promenade.ts
 *
 * A public walk of 1,826 ft (557 m) on the top slab of the "Triple
 * Cantilever" of the Brooklyn-Queens Expressway (Andrews & Clark, engineers;
 * opened in two halves, October 1950 and December 1951). The model is the
 * walk: its slab, the curved soffit over the upper roadway, the back wall
 * that carries it, the railings, paving, benches, lamps and garden edge. Both
 * roadways, their barriers, Furman Street and the ground are the map's.
 *
 * Frame: x runs across the walk (+ to the gardens, compass 110), y along it
 * (+ to the Brooklyn Bridge, compass 20.0), z up, metres; the placement's
 * bearing is 20. Below, `s` and `t` are true metres along and across from
 * -73.9975, 40.6970, as the heights were surveyed; `at` takes them to the
 * model's frame round the anchor (ANCHOR), in the map's mercator metres
 * (0.24 % longer along, or the ends would be 0.7 m out).
 *
 * Heights, all NAVD88, which is also the datum of the map's terrain:
 *   MEASURED, USGS 3DEP lidar NY_NewYorkCity, GPS times March-April 2014:
 *     deck 19.677 - 0.002512 s (rms 0.014 m; 20.15 at the south end, 18.8 at
 *     the north); upper roadway 14.387 - 0.002487 s, so the walk falls with
 *     the road, 5.29 m over it from end to end; lower roadway 9.4 to 8.2.
 *   The `ele` pins OSM had on the roads on 1 January 2027 are those NAVD88
 *     values, though OSM's ele is EGM96, 0.92 m higher here (GEOID18 -31.857,
 *     EGM96 -32.777). catalog/roadways/ holds the roads in NAVD88.
 *   OSM node 357618758 (ele 24) is a church at 102 Willow Street with a GNIS
 *     elevation: nothing to do with the walk, not used.
 *   y = 0 is ZERO below, the foot of the back wall at the low, north end, 11.98.
 *
 * Standing on the map's terrain: the terrain has the walk itself as solid
 *   ground, with the two roadways as steps below, so "the lowest ground under
 *   the model" is somewhere on a cliff and jumps by metres with any change.
 *   The wall's foot, which nobody sees, therefore runs along under the walk, and
 *   the map reads the model as built on its terrain: one offset, taken from
 *   the raw DEM, that no road cut can move. (It tilts by 0.8 m against the
 *   walk so that its feet can't be read as one flat floor.) That sets the foot
 *   on the DEM, at the gardens' level, so the placement's elevation is minus
 *   the depth of the base under it. Checked with `bun tools/terrain.ts check` and
 *   `bun tools/roadways.ts`, in both models.
 *
 * Plan: OSM way/230757260, its outer edge checked against the lidar's (0.3 m).
 *   MEASURED in the lidar where OSM differs: the walk's garden edge, 9.4 m in
 *   from the railing (OSM 7.9); the rows of benches, 1.75-2.5 m in from the
 *   railing and against the garden fence, and where each group of them starts
 *   and ends (HARBOUR, GARDEN); the slopes of the Remsen Street and Pineapple
 *   Street ends.
 *   The entrances are OSM's: Remsen, Montague, Pierrepont, Clark, Pineapple
 *   and Orange Streets.
 *
 * ESTIMATED from photos: the slab's edge 0.40 m deep and the railing 1.3 m
 *   high with posts 1.74 m apart (camera of Famartin's 16:31:23 solved on the
 *   three surveyed decks); the soffit's curve, 3.0 m under the deck where it
 *   meets the wall (+/- 0.5), which leaves 4.3 m over the lanes against the
 *   signed 12'9" (3.89 m); the wall's face 1.5 m west of the survey line
 *   (+/- 0.7), carried on from the open stretch just south, where the lidar
 *   shows it; joints in the soffit 17 m apart; lamps 3.6 m high, 33 m apart
 *   (spacing and height from Acroterion's photo, their start from Beyond My
 *   Ken's lamp at the Pierrepont Street entrance); planting 0.5-1.4 m high.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *   Famartin, 19 June 2024, CC BY-SA 4.0, from Brooklyn Bridge Park and Furman
 *     Street, "2024-06-19 16 21 10", "16 22 15", "16 22 53", "16 29 07",
 *     "16 31 21", "16 31 23", "16 32 07 View ... Interstate 278
 *     (Brooklyn-Queens Expressway) and the Brooklyn Heights Promenade": the
 *     edge, soffit, wall and both ends
 *   "BQE triple cantilever, May 2023.jpg", Cobbunt, CC BY-SA 4.0 (north)
 *   "Brooklyn Heights Promenade (55268460453).jpg", ajay_suresh, CC BY 4.0,
 *     April 2026; "Brooklyn Heights Promenade NY1.jpg", Acroterion, CC BY-SA
 *     4.0; "The Promenade in Brooklyn Heights.jpg", Aaron Barlow, CC BY-SA
 *     4.0; "Brooklyn Heights Promenade (1)" and "(13678381963)", Daniel, CC BY
 *     2.0 (railing, benches, paving)
 *   "Brooklyn Heights Promenade looking north 1.jpg" and "2.jpg", Beyond My
 *     Ken, CC BY-SA 4.0; "BHpromenade5985.JPG", "BHpromenade6012.JPG" and
 *     "PromenadeSEats.JPG", GK tramrunner229, CC BY-SA 3.0 (garden fence,
 *     lamps, benches against it)
 *   "Brooklyn Heights Promenade December 2021 008.jpg", Kidfly182, CC BY-SA
 *     4.0 (the south end's flagstones and curved railing)
 *   "Brooklyn, New York City (1).jpg", BriYYZ, CC BY-SA 2.0 (the north bend)
 * No look-only source was used.
 *
 * Left to the map: the flag by Montague Street (node/12179156076), the trees,
 * benches, lamps and sundial OSM has on the Orange Street terrace, and the
 * garden fence it has north of Pineapple Street. The big trees of the gardens
 * are in neither: OSM has none south of Pineapple Street.
 *
 * Style: the walk is `path`, so it meets the map's paths without a seam, with
 * its flagstone border in bluestone. Pickets are drawn at five a bay for the
 * real eight or so, a little stout. The low model keeps the railing as rails
 * on every second post, since it is what edges the walk from the harbour.
 * Night: the lanterns are lit; nothing else is.
 */
import { join } from 'node:path'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { face, stations } from './bridge-kit'
import { finish } from './palette'

const ID = 'nyc-brooklyn-heights-promenade'
/** How far under the walk the back wall's foot runs: 6 m at the south end, 6.8 at the north, always under the upper roadway (5.29 m). */
const footAt = (s: number) => 6.4 + (0.4 * (s - 79)) / 278
/** NAVD88 height of the model's y = 0, the wall's foot at the low north end. The catalog's elevation puts it there. */
const ZERO = 11.98
const ANCHOR = { s: 79, t: -5 }
type ST = [number, number]

// ---------------------------------------------------------------- frame ----
const B = (20 * Math.PI) / 180
/** Mercator metres to a true metre, east and north, at this latitude. */
const EAST = 0.998575, NORTH = 1.002435
function at(s: number, t: number, z: number): V3 {
  const [ds, dt] = [s - ANCHOR.s, t - ANCHOR.t]
  const e = (ds * Math.sin(B) + dt * Math.cos(B)) * EAST, n = (ds * Math.cos(B) - dt * Math.sin(B)) * NORTH
  return [e * Math.cos(B) - n * Math.sin(B), e * Math.sin(B) + n * Math.cos(B), z]
}
const deckAt = (s: number) => 19.677 - 0.002512 * s - ZERO
/** The paved surface: the deck, easing down to the streets at its ends. */
function paved(s: number, t: number) {
  // A slight fall to the harbour: the lidar has the garden edge up to 0.1 m over the line.
  if (t <= 0) return deckAt(s) + 0.03 + (t > -3 ? 0.03 * (t + 3) : 0)
  if (s < -183) return deckAt(s) + 0.12 - 0.035 * t * t
  return deckAt(s) + 0.12 - (s > 300 ? 0.02 * t : 0)
}

// ----------------------------------------------------------------- plan ----
/** The slab's outer edge, and the point of the back wall behind each. */
const PAIRS: [ST, ST][] = [
  [[-199.3, -1.5], [-199.3, -1.5]], [[-199.2, -3.2], [-198.6, -1.5]], [[-198.5, -4.9], [-197.6, -1.5]], [[-196.9, -6.5], [-196.3, -1.5]],
  [[-193.9, -8.5], [-194, -1.5]], [[-190, -9.1], [-190, -1.5]], [[-157, -9.2], [-157, -1.5]], [[0, -9.45], [0, -1.5]], [[163, -9.7], [163, -1.5]],
  [[276, -9.85], [276, -1.6]], [[284, -9.7], [284, -1.6]], [[292, -9.3], [293, -1.2]], [[300, -8.6], [301.5, -0.8]], [[307, -7.9], [309, -0.1]],
  [[315, -6.8], [318, 1.2]], [[322, -5.9], [326, 2.6]], [[329, -4.7], [334, 4.2]], [[339, -2.6], [342, 6.2]], [[344, -1], [346, 7.2]],
  [[347, 0.2], [349, 8.1]], [[351, 2.2], [352.5, 9.1]], [[353.5, 4.6], [354.5, 9.7]], [[355.5, 7.2], [356, 10.2]], [[357, 10.5], [357, 10.5]],
]
const mixed = (a: ST, b: ST, k: number): ST => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
/** PAIRS with the long straights cut at the soffit's joints. */
const SECTIONS: [ST, ST][] = PAIRS.flatMap(([a, b], i) => {
  if (!i) return [[a, b] as [ST, ST]]
  const [p, q] = PAIRS[i - 1], n = Math.max(1, Math.round((a[0] - p[0]) / 17))
  return Array.from({ length: n }, (_, k) => [mixed(p, a, (k + 1) / n), mixed(q, b, (k + 1) / n)] as [ST, ST])
})
const EDGE = SECTIONS.map(([e]) => e)
/** The edge moved `d` metres in from itself, at right angles to its run. */
function inner(line: ST[], d: number): ST[] {
  return line.map((p, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [p[0] - ((b[1] - a[1]) / l) * d, p[1] + ((b[0] - a[0]) / l) * d]
  })
}
/** How far along a line of points each lies, and the point and run at a distance. */
function walkAlong(line: ST[]) {
  const d = [0]
  for (let i = 1; i < line.length; i++) d.push(d[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]))
  return { length: d[d.length - 1], at(x: number): { p: ST; run: ST } {
    let i = 1
    while (i < d.length - 1 && d[i] < x) i++
    const a = line[i - 1], b = line[i], l = d[i] - d[i - 1]
    return { p: mixed(a, b, (x - d[i - 1]) / l), run: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  } }
}

/** Garden edge of the walk; OSM's survey of the garden takes over from Pineapple Street north. */
const BACK = 0
/** 160 Columbia Heights stands right on the walk here (OSM way/241823684), 1.1 m further out than the gardens' edge. */
const HOUSE = { s: [148.5, 169.5], t: -1.15 }
/** Groups of benches, by where the lidar has them: facing the harbour near the railing, and against the garden fence. */
const HARBOUR: ST[] = [[-189, -179], [-161, -151], [-127, -65], [-57, -23], [13, 45], [67, 99], [139, 153], [157, 171], [181, 201], [227, 249], [259, 277], [299, 319]]
const GARDEN: ST[] = [[-181, -157], [-119, -67], [-51, -29], [-23, 19], [45, 71], [97, 139], [201, 239], [279, 297]]
/** Stretches of garden fence between the entrances; `true` where it turns in beside one. */
const FENCES: [number, number, boolean, boolean][] = [[-183, -152, false, true], [-131, -67, true, true], [-55, 147.5, true, false], [170.5, 174.5, false, true], [179.5, 251.2, true, false]]
/** Full-width flagstones at the entrances. */
const FLAGS: ST[] = [[-151, -132], [-66, -56], [174.5, 179.5], [251, 256]]

// ------------------------------------------------------------ materials ----
const M = {
  path: finish('path', 0xc9c6bf, 0.9),
  flags: finish('bluestone', 0x9aa09f, 0.9),
  concrete: finish('concrete', 0xa3a29d, 0.9),
  soffit: finish('sooty-concrete', 0x6d6a66, 0.95),
  fascia: finish('rusted-steel', 0x86594e, 0.85),
  iron: finish('iron', 0x4a4b4e, 0.7),
  wood: finish('bench-wood', 0x8d8071, 0.9),
  foliage: finish('foliage-beds', 0x6f8a57, 0.95),
  lamp: finish('neon-lantern', 0xe8e6da, 0.5),
}
type Kit = Record<keyof typeof M, Part> & { detail: boolean }

// -------------------------------------------------------------- helpers ----
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
/** A quad facing the side `n` roughly points to. */
const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => {
  let m = cross(sub(c, a), sub(d, b))
  if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] < 0) m = [-m[0], -m[1], -m[2]]
  face(p, a, b, c, d, unit(m))
}
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** A direction in plan, from metres along and across. */
const dir = (s: number, t: number): V3 => { const a = at(ANCHOR.s, ANCHOR.t, 0), b = at(ANCHOR.s + s, ANCHOR.t + t, 0); return unit(sub(b, a)) }
/** A box on a run in plan: from `a` to `b`, `w` wide, between two heights over `floor`; its ends are left off unless asked for. */
function beam(p: Part, a: ST, b: ST, w: number, z0: number, z1: number, floor: (s: number, t: number) => number, { ends = false, under = true } = {}) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, side: ST = [(-(b[1] - a[1]) / l) * (w / 2), ((b[0] - a[0]) / l) * (w / 2)]
  const c = (q: ST, k: number, z: number) => at(q[0] + side[0] * k, q[1] + side[1] * k, floor(...q) + z)
  const out = dir(...side), back: V3 = [-out[0], -out[1], 0], along = dir(b[0] - a[0], b[1] - a[1])
  quad(p, c(a, 1, z0), c(b, 1, z0), c(b, 1, z1), c(a, 1, z1), out)
  quad(p, c(a, -1, z0), c(b, -1, z0), c(b, -1, z1), c(a, -1, z1), back)
  quad(p, c(a, -1, z1), c(a, 1, z1), c(b, 1, z1), c(b, -1, z1), UP)
  if (under) quad(p, c(a, -1, z0), c(a, 1, z0), c(b, 1, z0), c(b, -1, z0), DOWN)
  if (ends) for (const [q, n] of [[a, [-along[0], -along[1], 0]], [b, along]] as [ST, V3][]) quad(p, c(q, -1, z0), c(q, 1, z0), c(q, 1, z1), c(q, -1, z1), n)
}
/** An upright flat bar standing in the fence's own plane, to a point for a spear head; seen from both sides. */
function picket(p: Part, [s, t]: ST, run: ST, w: number, z0: number, z1: number, floor: number, point = 0) {
  const c = (k: number, z: number) => at(s + run[0] * w * k, t + run[1] * w * k, floor + z), n = dir(-run[1], run[0])
  quad(p, c(-1, z0), c(1, z0), c(1, z1), c(-1, z1), n)
  if (point) p.tri(c(-1, z1), c(1, z1), c(0, z1 + point), undefined, undefined, undefined, [n, n, n])
}
/** Ear clipping for a simple ring. */
function triangles(ring: ST[]): [ST, ST, ST][] {
  const turn = (a: ST, b: ST, c: ST) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let r = ring.slice()
  if (r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) < 0) r.reverse()
  const out: [ST, ST, ST][] = []
  while (r.length > 3) {
    let best = -1, size = -Infinity
    for (let i = 0; i < r.length; i++) {
      const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length], area = turn(a, b, c)
      if (area <= 1e-9 || r.some((q) => q !== a && q !== b && q !== c && turn(a, b, q) >= 0 && turn(b, c, q) >= 0 && turn(c, a, q) >= 0)) continue
      const shape = area / (Math.hypot(a[0] - c[0], a[1] - c[1]) ** 2)
      if (shape > size) { size = shape; best = i }
    }
    if (best < 0) throw new Error('ring cannot be cut up')
    out.push([r[(best + r.length - 1) % r.length], r[best], r[(best + 1) % r.length]])
    r.splice(best, 1)
  }
  return [...out, [r[0], r[1], r[2]]]
}
/** A paved patch. */
function patch(p: Part, ring: ST[], z: (s: number, t: number) => number) {
  for (const [a, b, c] of triangles(ring)) {
    const [u, v, w] = [a, b, c].map((q) => at(q[0], q[1], z(...q)))
    if (cross(sub(v, u), sub(w, u))[2] > 0) p.tri(u, v, w); else p.tri(u, w, v)
  }
}

// ----------------------------------------------------- slab, soffit, wall ----
/** Depth of the soffit under the deck, by the share of the way from edge to wall. */
const SOFFIT: ST[] = [[0, 0.4], [0.33, 0.62], [0.57, 0.85], [0.71, 1.1], [0.82, 1.5], [0.9, 2.05], [0.965, 2.6], [1, 3]]
const SOFFIT_LOW: ST[] = [[0, 0.4], [0.57, 0.85], [0.82, 1.5], [1, 3]]
function structure(k: Kit) {
  const shape = k.detail ? SOFFIT : SOFFIT_LOW
  // Where the slab runs out at the ends, the curve shrinks with it.
  const line = ([e, w]: [ST, ST], drop = 0) => {
    const span = Math.min(1, Math.hypot(e[0] - w[0], e[1] - w[1]) / 7.5)
    return shape.map(([u, d]) => { const q = mixed(e, w, u); return at(q[0], q[1], deckAt(e[0]) - 0.4 - (d - 0.4) * Math.sqrt(span) - drop) })
  }
  const secs = k.detail ? SECTIONS : PAIRS
  for (let i = 1; i < secs.length; i++) {
    const [a, b] = [line(secs[i - 1]), line(secs[i])]
    const [[e0, w0], [e1, w1]] = [secs[i - 1], secs[i]]
    const out = dir(-(w0[0] + w1[0] - e0[0] - e1[0]) || 0, -(w0[1] + w1[1] - e0[1] - e1[1]) || -1)
    const seaward: V3 = [out[0], out[1], 0]
    for (let j = 1; j < shape.length; j++) quad(k.soffit, a[j - 1], b[j - 1], b[j], a[j], [seaward[0], seaward[1], -1.2])
    // The back wall, from the curve down to the base.
    const [n0, n1] = [a[a.length - 1], b[b.length - 1]]
    for (let j = 0, m = Math.ceil((w1[0] - w0[0]) / 9); j < m; j++) {
      const g = (x: number): [V3, V3] => { const q = mixed(w0, w1, x); return [at(q[0], q[1], Math.max(0, deckAt(q[0]) - footAt(q[0]))), at(q[0], q[1], n0[2] + (n1[2] - n0[2]) * x)] }
      const [[f0, t0], [f1, t1]] = [g(j / m), g((j + 1) / m)]
      quad(k.concrete, f0, f1, t1, t0, seaward)
    }
    // The steel edge, its upper plate a little proud of the lower.
    const f = (q: ST, z: number, o = 0): V3 => { const p = at(q[0], q[1], deckAt(q[0]) + z); return [p[0] + out[0] * o, p[1] + out[1] * o, p[2]] }
    if (k.detail) {
      quad(k.fascia, f(e0, -0.16, 0.06), f(e1, -0.16, 0.06), f(e1, 0.06, 0.06), f(e0, 0.06, 0.06), seaward)
      quad(k.fascia, f(e0, -0.16), f(e1, -0.16), f(e1, -0.16, 0.06), f(e0, -0.16, 0.06), DOWN)
      quad(k.fascia, f(e0, -0.4), f(e1, -0.4), f(e1, -0.16), f(e0, -0.16), seaward)
    } else quad(k.fascia, f(e0, -0.4), f(e1, -0.4), f(e1, 0.06), f(e0, 0.06), seaward)
  }
  // The wall's south end, where the stone wall of the open stretch meets it.
  const z = deckAt(-199.3)
  quad(k.concrete, at(-199.3, -1.5, z - footAt(-199.3)), at(-199.3, 0, z - footAt(-199.3)), at(-199.3, 0, z), at(-199.3, -1.5, z), dir(-1, 0))
  if (!k.detail) return
  // A shallow band down the soffit at each joint.
  for (const [e, w] of SECTIONS.filter(([e, w]) => e[0] > -192 && e[0] < 340 && Math.hypot(e[0] - w[0], e[1] - w[1]) > 7)) {
    const [l, r] = [-0.2, 0.2].map((o) => line([[e[0] + o, e[1]], [w[0] + o, w[1]]], 0.07))
    for (let j = 2; j < shape.length; j++) quad(k.soffit, l[j - 1], r[j - 1], r[j], l[j], [-1, 0, -1.2])
  }
}

// ---------------------------------------------------------------- paving ----
const KERB = 0.34, BORDER = 2.55
/** Entrances from Montague, Pierrepont and Clark Streets, and how the ground beyond lies to the walk 4 m on. */
const APRONS: [number, number, number][] = [[-148.5, -132, -0.36], [-66.5, -55.5, 0], [175, 179, 0.42]]
/** Pineapple Street's path up from the walk, [t, NAVD88 height] (lidar). */
const SPUR: ST[] = [[0, 19.16], [3, 19.0], [6, 19.14], [9, 19.42], [12, 19.77], [18, 20.45], [24, 21.05], [30, 21.58], [35.2, 21.95]]
function paving(k: Kit) {
  const secs = (k.detail ? SECTIONS : PAIRS).map(([e]) => e), kerb = inner(secs, KERB), border = inner(secs, BORDER)
  const top = (q: ST, dz = 0) => at(q[0], q[1], deckAt(q[0]) + dz)
  // The strips along the edge; round the tight south end the flagstones fill the whole turn.
  const first = secs.findIndex(([s]) => s >= -190.5), north = secs.findIndex(([s]) => s >= 314)
  for (let i = 1; i < secs.length; i++) {
    quad(k.concrete, top(secs[i - 1], 0.06), top(secs[i], 0.06), top(kerb[i], 0.06), top(kerb[i - 1], 0.06), UP)
    if (k.detail) quad(k.concrete, top(kerb[i - 1], 0.06), top(kerb[i], 0.06), top(kerb[i]), top(kerb[i - 1]), dir(0, 1))
    if (i > first && i < secs.length - 3) quad(k.flags, top(kerb[i - 1], 0.03), top(kerb[i], 0.03), top(border[i], 0.03), top(border[i - 1], 0.03), UP)
  }
  const last = secs.length - 4
  // The south end, all flagstones, falling to Remsen Street.
  const southRing: ST[] = [...kerb.slice(0, first + 1), [-190, BACK], [-188, 0.8], [-190, 2.8], [-192, 3.8], [-195, 3.6], [-197.2, 2.3], [-199.3, 0]]
  patch(k.flags, southRing, paved)
  // The walk, cut where the flagstones cross it and where the edge bends.
  const cuts = [...new Set([-190, ...FLAGS.flat(), ...HOUSE.s, ...secs.slice(first, north + 1).map(([s]) => s)])].sort((a, b) => a - b)
  const inAt = (s: number) => { let i = first + 1; while (i < north && border[i][0] < s) i++; const [a, b] = [border[i - 1], border[i]]; return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]) }
  const end = border[north][0]
  const ss = [...new Set([...cuts.filter((s) => s < end - 0.5), end])]
  for (let i = 1; i < ss.length; i++) {
    const [a, b] = [ss[i - 1], ss[i]], m = (a + b) / 2, flag = FLAGS.some(([u, v]) => m > u && m < v)
    const back = (s: number) => (s > 300 ? (s - 300) / 19 : m > HOUSE.s[0] && m < HOUSE.s[1] ? HOUSE.t : BACK)
    // Flat out to 3 m from the garden edge, then up the slight fall to it.
    const p = flag ? k.flags : k.path, q = (s: number, t: number) => at(s, t, paved(s, Math.min(t, 0)))
    quad(p, q(a, inAt(a)), q(b, inAt(b)), q(b, -3), q(a, -3), UP)
    quad(p, q(a, -3), q(b, -3), q(b, back(b)), q(a, back(a)), UP)
  }
  // The Orange Street terrace round the sundial, OSM's outline.
  patch(k.path, [...border.slice(north, last + 1), ...kerb.slice(last, secs.length), [357.3, 15], [357, 18.3], [355, 20.8], [353, 22.4], [351, 23.8], [349, 24.6], [346, 24.7], [344, 24.3], [341, 23.3], [339, 21.7],
    [338, 20.2], [337, 18.5], [336, 15.3], [336, 12.4], [337, 9.1], [337.6, 7.2], [337, 5.5], [334, 4.4], [331, 3.2], [326, 2.1], [322, 1.5], [end, ((end - 300) / 19)]], (s, t) => paved(s, t) + (t > 4 ? 0.05 : 0))
  // Where the walk meets the paths to the streets, paved on over the top of the wall at the ground's height (lidar).
  for (const [a, b, rise] of APRONS) {
    const z = (s: number, t: number) => paved(s, 0) + (rise * Math.min(t, 4)) / 4
    quad(k.path, at(a, 0, z(a, 0)), at(b, 0, z(b, 0)), at(b, 4.5, z(b, 4)), at(a, 4.5, z(a, 4)), UP)
    for (const [s, n] of [[a, -1], [b, 1]]) quad(k.concrete, at(s, 0, z(s, 0) - 1.2), at(s, 4.5, z(s, 4) - 1.2), at(s, 4.5, z(s, 4)), at(s, 0, z(s, 0)), dir(n, 0))
  }
  // Pineapple Street's path.
  for (let i = 1; i < SPUR.length; i++) {
    const [[a, za], [b, zb]] = [SPUR[i - 1], SPUR[i]], z0 = za - ZERO + (i > 1 ? 0.06 : 0), z1 = zb - ZERO + 0.06
    quad(k.path, at(251.6, a, z0), at(255.6, a, z0), at(255.6, b, z1), at(251.6, b, z1), UP)
    for (const [s, n] of [[251.6, -1], [255.6, 1]]) quad(k.concrete, at(s, a, z0 - 0.5), at(s, b, z1 - 0.5), at(s, b, z1), at(s, a, z0), dir(n, 0))
  }
}

// -------------------------------------------------------------- railings ----
/** The harbour railing: round-headed flat posts, a top rail, two low rails and spear-pointed pickets. */
function railing(k: Kit) {
  const line = inner(EDGE, 0.16).slice(1, -1), way = walkAlong(line), bay = k.detail ? 1.74 : 3.48
  const n = Math.round(way.length / bay), step = way.length / n, floor = (s: number) => deckAt(s) + 0.06
  // Rails run from bend to bend, not from post to post.
  for (const [z0, z1, w] of (k.detail ? [[1.08, 1.13, 0.06], [0.1, 0.14, 0.045], [0.3, 0.34, 0.045]] : [[0.98, 1.16, 0.12], [0.12, 0.3, 0.1]]))
    for (let i = 1; i < line.length; i++) beam(k.iron, line[i - 1], line[i], w, z0, z1, floor, { under: k.detail && z0 > 1 })
  for (let i = 0; i <= n; i++) {
    const { p: [s, t], run } = way.at(Math.min(way.length, i * step)), w = k.detail ? 0.075 : 0.12, d = k.detail ? 0.05 : 0.1
    // Upright posts whose rounded heads show along the railing: flat-topped from the harbour. x runs across the rail, e along it.
    const q = (x: number, z: number, e: number) => at(s - run[1] * x + run[0] * d * e, t + run[0] * x + run[1] * d * e, floor(s) + z)
    const rim: ST[] = k.detail ? [[w, -0.06], [w, 1.23], [w * 0.55, 1.3], [-w * 0.55, 1.3], [-w, 1.23], [-w, -0.06]] : [[w, -0.06], [w, 1.28], [-w, 1.28], [-w, -0.06]]
    for (let j = 1; j < rim.length; j++) {
      const [[x0, z0], [x1, z1]] = [rim[j - 1], rim[j]], m = dir(-run[1], run[0]), side = x0 + x1, tilt = Math.abs(x1 - x0) / w
      quad(k.iron, q(x0, z0, -1), q(x0, z0, 1), q(x1, z1, 1), q(x1, z1, -1), [m[0] * side, m[1] * side, tilt])
    }
    for (const e of [-1, 1]) {
      const m = dir(run[0] * e, run[1] * e), top = k.detail ? 1.23 : 1.28
      quad(k.iron, q(w, -0.06, e), q(w, top, e), q(-w, top, e), q(-w, -0.06, e), m)
      if (k.detail) quad(k.iron, q(w, 1.23, e), q(w * 0.55, 1.3, e), q(-w * 0.55, 1.3, e), q(-w, 1.23, e), m)
    }
    if (k.detail && i < n) for (let j = 1; j <= 5; j++) { const { p: o, run: r } = way.at((i + j / 6) * step); picket(k.iron, o, r, 0.024, 0.1, 1.14, floor(o[0]), 0.13) }
  }
}
/** The garden fence on its kerb, lower and lighter, with three pickets drawn between posts, turning in beside the entrances. */
function gardenEdge(k: Kit) {
  const floor = (s: number) => deckAt(s) + 0.1, T = BACK + 0.12
  for (const [a, b, turnA, turnB] of FENCES) {
    const line: ST[] = [...(turnA ? [[a + 0.6, T + 2.8] as ST] : []), [a, T], [b, T], ...(turnB ? [[b - 0.6, T + 2.8] as ST] : [])]
    for (let i = 1; i < line.length; i++) {
      beam(k.concrete, line[i - 1], line[i], 0.24, -0.5, 0.17, floor, { ends: true, under: false })
      for (const [z0, z1] of k.detail ? [[0.92, 0.96], [0.3, 0.34]] : [[0.86, 1]]) beam(k.iron, line[i - 1], line[i], k.detail ? 0.05 : 0.1, z0, z1, floor, { under: false })
    }
    const way = walkAlong(line), n = Math.round(way.length / (k.detail ? 2.3 : 9.2))
    for (let i = 0; i <= n; i++) {
      const x = (i * way.length) / n, { p, run } = way.at(x)
      picket(k.iron, p, run, k.detail ? 0.04 : 0.08, 0.17, 1.06, floor(p[0]), k.detail ? 0.12 : 0)
      if (k.detail && i < n) for (let j = 1; j <= 3; j++) { const { p: q, run: r } = way.at(x + (j * way.length) / n / 4); picket(k.iron, q, r, 0.02, 0.3, 0.98, floor(q[0]), 0.1) }
    }
  }
}

// ---------------------------------------------------- benches and lamps ----
/** A row of 1939 World's Fair benches: slats on iron frames with hoop arms. `t` is the line of their backs; all face the harbour. */
function benches(k: Kit, [a, b]: ST, t: (s: number) => number, up: number) {
  const UNIT = 2.45, n = Math.max(1, Math.round((b - a) / UNIT)), step = (b - a) / n
  const floor = (s: number) => deckAt(s) + up
  if (!k.detail) {
    // One long seat and back for the whole group, cut where the edge bends.
    const ss = stations(a, b, 12)
    for (let i = 1; i < ss.length; i++) {
      beam(k.iron, [ss[i - 1], t(ss[i - 1]) - 0.3], [ss[i], t(ss[i]) - 0.3], 0.5, 0.34, 0.46, floor, { ends: true, under: false })
      beam(k.iron, [ss[i - 1], t(ss[i - 1])], [ss[i], t(ss[i])], 0.1, 0.46, 0.86, floor, { ends: true, under: false })
    }
    return
  }
  for (let i = 0; i < n; i++) {
    const [s0, s1] = [a + i * step + 0.06, a + (i + 1) * step - 0.06], t0 = t(s0), t1 = t(s1)
    beam(k.wood, [s0, t0 - 0.28], [s1, t1 - 0.28], 0.46, 0.4, 0.45, floor, { under: false })
    // Two back slats, leaning.
    for (const [z0, z1, o0, o1] of [[0.54, 0.64, 0, 0.03], [0.72, 0.84, 0.05, 0.08]]) 
      quad(k.wood, at(s0, t0 + o0, floor(s0) + z0), at(s1, t1 + o0, floor(s1) + z0), at(s1, t1 + o1, floor(s1) + z1), at(s0, t0 + o1, floor(s0) + z1), dir(0, -1))
    // One frame between every two benches, where the real ones have one each, and a hoop half way along each.
    for (const [s, legs] of [...(i ? [] : [[a + 0.09, true]]), [(s0 + s1) / 2, false], [i === n - 1 ? b - 0.09 : a + (i + 1) * step, true]] as [number, boolean][]) {
      const at0 = t(s), zf = floor(s), side = dir(1, 0), HALF = 0.024
      // A flat iron strap in the plane of the frame, its pieces mitred.
      const strap = (pts: ST[]) => {
        const two = pts.map((_, j) => {
          const [a, b] = [pts[Math.max(0, j - 1)], pts[Math.min(pts.length - 1, j + 1)]], l = Math.hypot(b[0] - a[0], b[1] - a[1])
          const o: ST = [(-(b[1] - a[1]) / l) * HALF, ((b[0] - a[0]) / l) * HALF]
          return [-1, 1].map((e) => at(s, at0 + pts[j][0] + o[0] * e, zf + pts[j][1] + o[1] * e))
        })
        for (let j = 1; j < two.length; j++) quad(k.iron, two[j - 1][0], two[j][0], two[j][1], two[j - 1][1], side)
      }
      strap([0, 1, 2, 3, 4, 5, 6, 7].map((j) => { const g = (-0.25 + (j * 1.5) / 7) * Math.PI; return [-0.28 + 0.235 * Math.cos(g), 0.6 + 0.2 * Math.sin(g)] as ST }))
      if (legs) { strap([[-0.56, 0], [-0.44, 0.24], [-0.26, 0.39]]); strap([[0.12, 0], [-0.03, 0.3], [0.08, 0.86]]) }
    }
  }
}
const edgeAt = (s: number) => { let i = 1; while (i < EDGE.length - 1 && EDGE[i][0] < s) i++; const [a, b] = [EDGE[i - 1], EDGE[i]]; return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]) }
/** Park lamps just inside the garden fence, 33 m apart. */
const LAMPS = Array.from({ length: 13 }, (_, i) => (i ? (i === 11 ? 181.5 : -187 + 33 * i) : -181.5))
function lamps(k: Kit) {
  const turn = (p: Part, c: V3, rings: ST[], sides: number) => {
    for (let i = 1; i < rings.length; i++) for (let j = 0; j < sides; j++) {
      const q = ([r, z]: ST, m: number): V3 => [c[0] + r * Math.cos((m * 2 * Math.PI) / sides), c[1] + r * Math.sin((m * 2 * Math.PI) / sides), c[2] + z]
      const [u, v] = [rings[i - 1], rings[i]], g = ((j + 0.5) * 2 * Math.PI) / sides, n: V3 = [Math.cos(g), Math.sin(g), v[0] < u[0] ? 0.5 : v[0] > u[0] ? -0.5 : 0]
      if (u[0] < 1e-6 || v[0] < 1e-6) { const [a, b, d] = u[0] < 1e-6 ? [q(u, 0), q(v, j), q(v, j + 1)] : [q(v, 0), q(u, j), q(u, j + 1)], f = cross(sub(b, a), sub(d, a)); if (f[0] * n[0] + f[1] * n[1] > 0) p.tri(a, b, d); else p.tri(a, d, b) }
      else quad(p, q(u, j), q(u, j + 1), q(v, j + 1), q(v, j), n)
    }
  }
  for (const s of LAMPS) {
    const c = at(s, BACK + 0.75, deckAt(s)), d = k.detail
    turn(k.iron, c, d ? [[0.17, -0.4], [0.17, 0.35], [0.11, 0.75], [0.065, 0.85], [0.05, 2.85], [0.13, 2.95]] : [[0.13, -0.4], [0.1, 2.9]], d ? 8 : 4)
    turn(k.lamp, c, d ? [[0.13, 2.95], [0.23, 3.38]] : [[0.16, 2.9], [0.3, 3.4]], d ? 8 : 4)
    turn(k.iron, c, d ? [[0.26, 3.38], [0.17, 3.52], [0.05, 3.6], [0, 3.72]] : [[0.32, 3.4], [0, 3.7]], d ? 8 : 4)
  }
}
/** The garden beds right behind the fence: shrubs of uneven height, drawn in the map's tree greens. Behind the fence only, so the entrances stay open. */
function beds(k: Kit) {
  const noise = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v) }
  for (const [a, b] of FENCES) {
    const ss = stations(a + 1.2, b - 1.2, k.detail ? 2.8 : 8.4)
    const ring = (s: number, last: boolean): V3[] => {
      const key = Math.round(s / 2.8), h = last ? 0.15 : 0.5 + 0.85 * noise(key) * (0.6 + 0.4 * Math.sin(s / 19)), o = 0.25 * noise(key + 500), z = deckAt(s)
      return [at(s, BACK + 0.42, z - 0.9), at(s, BACK + 0.38 + o * 0.5, z + h * 0.7), at(s, BACK + 0.85 + o, z + h), at(s, BACK + 1.9 + o, z + h * 0.85), at(s, BACK + 2.7, z - 1.3)]
    }
    const rings = ss.map((s, i) => ring(s, i === 0 || i === ss.length - 1)), N: V3[] = [dir(0, -1), [dir(0, -1)[0], dir(0, -1)[1], 1], UP, dir(0, 1)]
    for (let i = 1; i < rings.length; i++) for (let j = 1; j < 5; j++) {
      // Two flat triangles: a lumpy bed has no flat quads.
      for (const t of [[rings[i - 1][j - 1], rings[i][j - 1], rings[i][j]], [rings[i - 1][j - 1], rings[i][j], rings[i - 1][j]]] as [V3, V3, V3][]) {
        const g = cross(sub(t[1], t[0]), sub(t[2], t[0])), n = N[j - 1]
        if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] > 0) k.foliage.tri(...t); else k.foliage.tri(t[0], t[2], t[1])
      }
    }
  }
}

// ---------------------------------------------------------------- write ----
export function build(detail: boolean) {
  const k = { detail, ...Object.fromEntries(Object.keys(M).map((n) => [n, new Part()])) } as Kit
  if (!detail) k.flags = k.concrete // six materials and the light
  structure(k); paving(k); railing(k); gardenEdge(k); beds(k); lamps(k)
  for (const g of HARBOUR) benches(k, g, (s) => edgeAt(s) + 2.42, 0.03)
  for (const g of GARDEN) benches(k, g, () => BACK - 0.16, 0.1)
  return (Object.keys(M) as (keyof typeof M)[]).filter((n) => k[n].triangles && (detail || n !== 'flags')).map((n) => ({ part: k[n], material: { ...M[n], doubleSided: n === 'iron' || n === 'wood' } as MaterialSpec }))
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail), glb = writeGlb(ID, parts, { name: 'Brooklyn Heights Promenade', license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; turned 20 degrees by its placement', zero: `${ZERO} m NAVD88` })
  const file = join(import.meta.dir, '../models', `${ID}${detail ? '.detail' : ''}.glb`)
  await Bun.write(file, glb)
  console.log(file.split('/').pop(), parts.reduce((n, p) => n + p.part.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
