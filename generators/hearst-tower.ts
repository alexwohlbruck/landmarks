/**
 * Hearst Tower — original procedural geometry, CC0-1.0.
 * bun generators/hearst-tower.ts
 *
 * Frame: x along 57th Street (+x toward 8th Avenue), y along 8th Avenue (+y
 * toward 57th Street, bearing 29°), z up, metres. z = 0 is the pavement at the
 * 8th Avenue and 56th Street corner, the lowest ground; 57th Street is up to
 * 1.3 m higher. The anchor is the centroid of the base outline (way/265151748).
 *
 * CORRECTED in 2026 against USGS lidar (NY_NewYorkCity, flown March 2014) and
 * photos; the older model had these wrong:
 *  - the 1928 base stands 22.5 m high, not 30 m (published: 70 ft, 21 m);
 *  - the diagrid starts at 33.5 m, not 42 m (published: the office floors begin
 *    110 ft up), in nine tiers of 16.46 m (published: 54 ft for four storeys);
 *  - it was upside down. The plan is a full rectangle at the bottom and has its
 *    corners cut at the roof (H1, H2; the lidar roof is an octagon), so the
 *    recessed corners fall on the 14th, 22nd, 30th and 38th floors as published;
 *  - the roof is a well 7 m deep behind the top frame, with plant in it;
 *  - the six pylons stand on 8th Avenue and 57th Street and at the two corners.
 *    There is no pair on 56th Street, and their urns top out at 29 m, not 40.6 m;
 *  - the dark louvred storeys on both sides of the fifth node line.
 *
 * SIGN. The building's only name sign is a small dark plate, HEARST, left of the
 * 8th Avenue arch (H3): 1.4 by 0.6 m with letters 0.10 m high. It is in the
 * detail model, with the letters drawn 0.17 m high so that they can be read
 * at all. "HEARST" in the corner windows is on video screens and is left out,
 * as are the tenants' names.
 *
 * Evidence (commons.wikimedia.org, links in the catalog):
 *  H1 Hearst Tower (August 2024).jpg, Dreamword, CC BY 4.0 (from above, south-east)
 *  H2 Hearst Tower (Manhattan) May 2023.JPG, Benoît Prieur, CC0
 *  H3 Hearst Magazine Building (55283758148).jpg (2026), Ajay Suresh, CC BY 4.0
 *     (8th Avenue front, square on: every size on the base is read from it)
 *  H4 Hearst Tower (55283846959).jpg (2026), Ajay Suresh, CC BY 4.0 (from the north-east)
 *  H5 W 57th St Nov 2020 155, 157 and 160.jpg, Epicgenius, CC BY-SA 4.0 (57th Street)
 *  H6 Hearst Tower from 56th Street.jpg (2011), Beyond My Ken, CC BY-SA 4.0
 * Published: Wikipedia, "Hearst Tower (Manhattan)".
 *
 * Estimated: the west pavilion's windows on 57th Street and the ground floor on
 * 56th Street. The tower's west face, over the neighbour, is drawn like the
 * others; no open photo shows it whole. The statues are posed as plain masses.
 */
import { Part, writeGlb, type V3, cross, sub } from './mesh'
import { finish, windowVariant } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { outlines, arc } from './outline-letters'

type XY = [number, number]
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const at = (ring: XY[], z: number): V3[] => ring.map(([x, y]) => [x, y, z])

function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb: V3, nc = nb, nd = na) {
  p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
  p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
}
function fan(p: Part, poly: V3[]) {
  for (let i = 1; i < poly.length - 1; i++) p.tri(poly[0], poly[i], poly[i + 1])
}

/** Move each edge of a counter-clockwise ring inward by its own distance. */
function inset(ring: XY[], d: number | number[]): XY[] {
  const n = ring.length, by = (i: number) => (typeof d === 'number' ? d : d[i])
  return ring.map((b, i) => {
    const h = (i + n - 1) % n, a = ring[h], c = ring[(i + 1) % n]
    const u = unit([b[1] - a[1], a[0] - b[0], 0]), v = unit([c[1] - b[1], b[0] - c[0], 0])   // outward normals
    const det = u[0] * v[1] - u[1] * v[0], p = -by(h), q = -by(i)
    return [b[0] + (p * v[1] - q * u[1]) / det, b[1] + (q * u[0] - p * v[0]) / det]
  })
}

/** Keep the part of a polygon where f ≥ 0. */
function clip<P extends number[]>(poly: P[], f: (p: P) => number): P[] {
  const out: P[] = []
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q)
    if (fp >= 0) out.push(p)
    if ((fp >= 0) !== (fq >= 0)) out.push(p.map((v, k) => v + (q[k] - v) * fp / (fp - fq)) as P)
  }
  return out
}

// The OSM outline, squared to the grid: a 1.4 m step on 56th Street and the two
// cut corners on 8th Avenue. The west side is a party wall.
const BASE: XY[] = [
  [-29.3, -30.45], [4.47, -30.45], [4.47, -29.06], [26.26, -29.06],
  [29.85, -25.77], [29.85, 25.49], [26.42, 29.9], [-29.3, 29.9],
]
const SETBACK = [0.3, 0.3, 0.9, 1.1, 1.1, 1.1, 1.1, 0]   // the upper storeys stand back behind the balustrade
const PARAPET = 22.5, LEDGE = 8.9, RAIL = 10.15, CORNICE = 19.4

const TX = -1.92, TY = .07       // centre of way/147448071 in this frame
const W = 25.6, H = 19.65        // half the long (57th Street) and short sides
const TIERS = 9, TIER = 16.46, TOP = 181.7, Z0 = TOP - TIERS * TIER
const NL = 4, NS = 3             // bays on the long and short faces
const DEPTH = .8, WELL = 174.8

type Face = { o: V3; u: V3; n: V3; L: number; bays: number }
// Counter-clockwise from above: south, east, north, west.
const faces: Face[] = [
  { o: [TX - W, TY - H, 0], u: [1, 0, 0], n: [0, -1, 0], L: 2 * W, bays: NL },
  { o: [TX + W, TY - H, 0], u: [0, 1, 0], n: [1, 0, 0], L: 2 * H, bays: NS },
  { o: [TX + W, TY + H, 0], u: [-1, 0, 0], n: [0, 1, 0], L: 2 * W, bays: NL },
  { o: [TX - W, TY + H, 0], u: [0, -1, 0], n: [-1, 0, 0], L: 2 * H, bays: NS },
]
const P = (f: Face, s: number, z: number, d = 0): V3 => [f.o[0] + f.u[0] * s - f.n[0] * d, f.o[1] + f.u[1] * s - f.n[1] * d, z]
/** Even node levels are the full rectangle; odd ones, the roof among them, have the corners cut by half a bay. */
const cut = (i: number) => i % 2 === 1
const levelZ = (i: number) => Z0 + TIER * i
const LOUVRE = [levelZ(5) - 3.4, levelZ(5) + 3.2]

function build(fine: boolean) {
  const EDGE = fine ? .52 : .8     // half a diagrid beam: 1 m over all, bolder from afar
  const stone = new Part(), windows = new Part(), pane = new Part(), silver = new Part(), dark = new Part(), skylight = new Part()
  const bronze = new Part(), granite = new Part(), white = new Part()

  // ---- The 1928 base ---------------------------------------------------------
  const upper = inset(BASE, SETBACK)
  type Wall = { p: (s: number, z: number, out?: number) => V3; n: V3; length: number }
  /** A wall of a ring; s runs along it counter-clockwise, to the reader's right. */
  const wall = (ring: XY[], i: number): Wall => {
    const a = ring[i], b = ring[(i + 1) % ring.length], length = Math.hypot(b[0] - a[0], b[1] - a[1])
    const ux = (b[0] - a[0]) / length, uy = (b[1] - a[1]) / length
    return { p: (s, z, out = 0) => [a[0] + ux * s + uy * out, a[1] + uy * s - ux * out, z], n: [uy, -ux, 0], length }
  }
  const lowWall = BASE.map((_, i) => wall(BASE, i)), highWall = BASE.map((_, i) => wall(upper, i))
  const panel = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, out = .05) => p.quad(w.p(s0, z0, out), w.p(s1, z0, out), w.p(s1, z1, out), w.p(s0, z1, out))
  /** A block standing out of a wall: front, top and ends, and its underside if that shows. */
  const block = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, out: number, foot = false, back = 0, top = 1) => {
    const c = (s0 + s1) / 2, t0 = c + (s0 - c) * top, t1 = c + (s1 - c) * top, o1 = back + (out - back) * (1 + top) / 2
    p.quad(w.p(s0, z0, out), w.p(s1, z0, out), w.p(t1, z1, o1), w.p(t0, z1, o1))
    p.quad(w.p(t0, z1, o1), w.p(t1, z1, o1), w.p(t1, z1, back), w.p(t0, z1, back))
    p.quad(w.p(s0, z0, back), w.p(s0, z0, out), w.p(t0, z1, o1), w.p(t0, z1, back))
    p.quad(w.p(s1, z0, out), w.p(s1, z0, back), w.p(t1, z1, back), w.p(t1, z1, o1))
    if (foot) p.quad(w.p(s0, z0, back), w.p(s1, z0, back), w.p(s1, z0, out), w.p(s0, z0, out))
  }

  stone.loft([at(BASE, 0), at(BASE, LEDGE)])
  stone.loft([at(upper, LEDGE), at(upper, PARAPET - .35), at(inset(upper, .3), PARAPET), at(inset(upper, .8), PARAPET - .3)])
  // The ledge at the third storey, and the balustrade on its edge.
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    stone.quad([...BASE[i], LEDGE], [...BASE[j], LEDGE], [...upper[j], LEDGE], [...upper[i], LEDGE])
  }

  /** Where a front's middle falls along its wall. */
  const middle = { E: 25.63, N: 26.42 + 1.4 }
  const flank = [7.3, 10, 12.7, 15.4, 18.1, 20.8, 23.5]
  const both = (m: number, list: number[]) => list.flatMap((d) => [m - d, m + d])
  const pairs = Array.from({ length: 6 }, (_, k) => 2.8 + 5.63 * k).flatMap((c) => [c - 1.15, c + 1.15])
  const eastPart = Array.from({ length: 7 }, (_, k) => 2.75 + 2.72 * k)
  const third = [-1.45, 0, 1.45]
  // Upper storeys: window centres on each wall, measured on the outline.
  const rows: [number, number[]][] = [
    [0, pairs], [2, eastPart],
    [4, [...both(middle.E, flank), ...third.map((d) => middle.E + d)]],
    [6, [...both(middle.N, flank), ...third.map((d) => middle.N + d), 53.4, 54.9]],
  ]
  const shift = (i: number) => { const a = highWall[i].p(0, 0), b = lowWall[i].p(0, 0); const e = sub(lowWall[i].p(1, 0), b); return dot(sub(a, b), e) }
  const storeys: XY[] = fine ? [[9.4, 11.1], [12.4, 14.3], [15.6, 17.6], [19.95, 21.1]] : [[10.4, 17.6], [19.95, 21.2]]
  const wide = fine ? 1.12 : 1.3
  for (const [i, list] of rows) for (const c of list) for (const [z0, z1] of storeys) panel(windows, highWall[i], c - shift(i) - wide / 2, c - shift(i) + wide / 2, z0, z1)
  // Second storey.
  const second = [7.45, 10.2, 12.8, 15.5, 18.3, 21, 23.7]
  for (const [i, list] of [[0, pairs], [2, eastPart], [4, both(middle.E, second)], [6, [...both(middle.N, second), ...third.map((d) => middle.N + d), middle.N - 4.4, middle.N + 4.4]]] as [number, number[]][])
    for (const c of list) if (c < lowWall[i].length - .8) panel(windows, lowWall[i], c - wide / 2, c + wide / 2, 6.2, 8.2)
  for (const i of [3, 5]) { const m = lowWall[i].length / 2; panel(windows, lowWall[i], m - .65, m + .65, 6.1, 8.2); if (fine) for (const d of [-1.15, 1.15]) panel(windows, lowWall[i], m + d - .25, m + d + .25, 6.1, 8.2) }

  // Cornice over the fifth storey, broken by the pylons; none on the plain western part of 56th Street.
  const cornice = (i: number, s0: number, s1: number) => {
    const w = highWall[i], z = CORNICE
    stone.quad(w.p(s0, z - .55, 0), w.p(s1, z - .55, 0), w.p(s1, z + .05, .95), w.p(s0, z + .05, .95))
    stone.quad(w.p(s0, z + .05, .95), w.p(s1, z + .05, .95), w.p(s1, z + .3, .95), w.p(s0, z + .3, .95))
    stone.quad(w.p(s0, z + .3, .95), w.p(s1, z + .3, .95), w.p(s1, z + .45, 0), w.p(s0, z + .45, 0))
    for (const [s, d] of [[s0, -1], [s1, 1]]) {
      const q = [w.p(s, z - .55, 0), w.p(s, z + .05, .95), w.p(s, z + .3, .95), w.p(s, z + .45, 0)]
      fan(stone, d < 0 ? q : q.reverse())
    }
  }
  const lenE = highWall[4].length, lenN = highWall[6].length, mE = middle.E - shift(4), mN = middle.N - shift(6)
  cornice(2, 0, highWall[2].length)
  cornice(4, 0, mE - 5.6); cornice(4, mE + 5.6, lenE)
  cornice(6, 0, mN - 5.6); cornice(6, mN + 5.6, mN + 24.8)

  // The balustrade: a solid parapet in the low model, a rail on short piers in the detail one.
  const rail = (i: number, s0: number, s1: number) => {
    const w = lowWall[i]
    block(stone, w, s0, s1, LEDGE - .45, fine ? LEDGE + .3 : RAIL, .3, true, -.25)
    const back = (z0: number, z1: number, a = s0, b = s1) => stone.quad(w.p(b, z0, -.25), w.p(a, z0, -.25), w.p(a, z1, -.25), w.p(b, z1, -.25))
    if (!fine) { back(LEDGE, RAIL); return }
    block(stone, w, s0, s1, RAIL - .25, RAIL, .3, true, -.25); back(RAIL - .25, RAIL)
    const n = Math.max(1, Math.round((s1 - s0) / 2.85)), step = (s1 - s0) / n
    for (let k = 0; k <= n; k++) { const c = Math.min(s1 - .3, Math.max(s0 + .3, s0 + step * k)); block(stone, w, c - .3, c + .3, LEDGE + .3, RAIL - .25, .24, false, -.2); back(LEDGE + .3, RAIL - .25, c - .3, c + .3) }
    // Balusters, a few to each bay.
    for (let k = 0; k < n; k++) for (let j = 1; j < 5; j++) { const c = s0 + step * (k + j / 5); block(stone, w, c - .09, c + .09, LEDGE + .3, RAIL - .25, .1, false, -.08) }
  }
  rail(2, 0, lowWall[2].length)
  rail(4, 0, middle.E - 5.9); rail(4, middle.E - 2.9, middle.E + 2.9); rail(4, middle.E + 5.9, lowWall[4].length)
  rail(6, 0, middle.N - 5.9); rail(6, middle.N - 2.9, middle.N + 2.9); rail(6, middle.N + 5.9, middle.N + 25)

  /** A pylon: pedestal with two statues, a fluted shaft between buttresses, an urn. */
  const pylon = (w: Wall, c: number, out: number) => {
    block(stone, w, c - 1.45, c + 1.45, 8, 11.9, out + .35, true)
    block(stone, w, c - 1.15, c + 1.15, 11.9, 23.2, out - .75, false, -.4)
    if (!fine) { block(stone, w, c - .85, c + .85, 11.9, 26.3, out, false, -.4); shaftBack(w, c, .85, PARAPET - .4, 26.3); urn(w, c, out, 4) ; return }
    block(stone, w, c - .95, c + .95, 11.9, 26.2, out - .3, false, -.4)
    shaftBack(w, c, .95, PARAPET - .4, 26.2)
    // Fluting: five narrow ribs on the shaft's face.
    for (let k = -2; k <= 2; k++) block(stone, w, c + k * .34 - .12, c + k * .34 + .12, 11.9, 26.3, out, false, out - .4)
    urn(w, c, out, 8)
    for (const d of [-1, 1]) {     // a robed figure on each side of the shaft
      const u = c + d * 1.02
      block(stone, w, u - .34, u + .34, 11.9, 13.9, out + .22, false, out - .5, .8)
      block(stone, w, u - .17, u + .17, 13.9, 14.35, out + .1, false, out - .3)
      block(stone, w, u - d * .3 - .12, u - d * .3 + .12, 12.9, 13.7, out + .34, true, out)
    }
  }
  const shaftBack = (w: Wall, c: number, h: number, z0: number, z1: number) => stone.quad(w.p(c + h, z0, -.4), w.p(c - h, z0, -.4), w.p(c - h, z1, -.4), w.p(c + h, z1, -.4))
  const urn = (w: Wall, c: number, out: number, n: number) => {
    const mid = (out - .4) / 2, ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, k) => { const a = (k + .5) / n * 2 * Math.PI; return w.p(c + r * Math.cos(a), z, mid - r * Math.sin(a)) })
    const levels = fine ? [[.75, 25.9], [.7, 26.6], [1.02, 27.5], [.95, 28.1], [.5, 28.5], [.12, 29]] : [[.8, 26.2], [1.15, 27.5], [.15, 29]]
    stone.loft(levels.map(([r, z]) => ring(r, z)))
    stone.cap(ring(levels.at(-1)![0], levels.at(-1)![1]), true)
  }
  for (const [i, m] of [[4, mE], [6, mN]] as XY[]) for (const d of [-4.2, 4.2]) pylon(highWall[i], m + d, 1.25)
  for (const i of [3, 5]) pylon(highWall[i], highWall[i].length / 2, 1.1)

  // Ground floor: shop windows under a dark lintel, the corner doors and the 8th Avenue arch.
  const g = (i: number) => (i === 6 ? 1 : .4)
  for (const [i, s0, s1] of [[4, .6, middle.E - 6.6], [4, middle.E + 6.6, lowWall[4].length - .6], [6, .6, middle.N - 6.6], [6, middle.N + 6.6, 53], [6, middle.N - 2.1, middle.N + 2.1], [2, 1.2, 20.6], [3, .8, lowWall[3].length - .8], [5, .9, lowWall[5].length - .9]] as [number, number, number][]) {
    panel(windows, lowWall[i], s0, s1, g(i) + .4, 4.5)
    if (fine) { panel(dark, lowWall[i], s0, s1, 4.5, 5.1, .1); panel(dark, lowWall[i], s0, s1, 0, g(i) + .4, .07) }
  }
  if (fine) for (let k = 0; k < 6; k++) panel(dark, lowWall[0], 1.3 + 5.63 * k, 4.3 + 5.63 * k, .3, 3.8)   // delivery doors, sizes estimated
  {
    const w = lowWall[4], m = middle.E, place = (u: number, v: number, o: number) => w.p(m + u, v, o)
    const arch = (r: number, foot: number): Pt[] => [[-r, foot], [r, foot], ...arc([0, 5.5], r, r, 0, 180, fine ? 14 : 8)]
    if (!fine) outlines(windows, [{ ring: arch(2.15, .4) }], { depth: .06, place, flat: true })
    else {
      // A stone reveal, the bronze frame, and the glass in it.
      outlines(stone, [{ ring: arch(2.42, .4), holes: [arch(2.15, .5)] }], { depth: .14, place })
      outlines(granite, [{ ring: arch(2.15, .4) }], { depth: .04, place, flat: true })
      outlines(bronze, [{ ring: arch(1.65, .5) }], { depth: .08, place, flat: true })
      for (const [v0, v1] of [[.6, 2.5], [2.65, 4]]) for (const u of [-1.12, -.38, .38, 1.12]) panel(windows, w, m + u - .32, m + u + .32, v0, v1, .12)
      for (const d of [-1, 1]) {
        outlines(windows, [{ ring: [[d * .06, 4.85], [d * 1.48, 4.85], ...arc([0, 5.5], 1.5, 1.5, d > 0 ? 6 : 174, d > 0 ? 87 : 93, 5)] }], { depth: .12, place, flat: true })
        panel(dark, w, m + d * 4.55 - .57, m + d * 4.55 + .57, .4, 3.6, .06)              // side doors
        block(stone, w, m + d * 1.1 - .12, m + d * 1.1 + .12, 7.95, 8.5, .24)             // voussoirs over the arch
        panel(dark, w, m + d * 3.26 - .71, m + d * 3.26 + .71, 2.45, 3.08, .08)           // name plate, and the address
      }
      block(stone, w, m - .5, m + .5, 7.6, RAIL + .15, .5, true)
      granite.quad(w.p(m - 4, 0, .09), w.p(m - 2.75, 0, .09), w.p(m - 2.75, 1.3, .09), w.p(m - 4, 1.3, .09))
      granite.quad(w.p(m + 2.75, 0, .09), w.p(m + 4, 0, .09), w.p(m + 4, 1.3, .09), w.p(m + 2.75, 1.3, .09))
      // HEARST, bold and widely spaced, traced from H3.
      const pen = new Pen(), D = Math.PI
      const letters: [number, (p: Pen) => void][] = [
        [0, (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([.75, 0]).lineTo([.75, 1]); p.moveTo([0, .5]).lineTo([.75, .5]) }],
        [1.35, (p) => { p.moveTo([.62, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([.62, 0]); p.moveTo([0, .5]).lineTo([.56, .5]) }],
        [2.45, (p) => { p.moveTo([0, 0]).lineTo([.45, 1]).lineTo([.9, 0]); p.moveTo([.2, .3]).lineTo([.7, .3]) }],
        [3.85, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([.4, 1]).arc([.4, .74], -D, 4).lineTo([0, .48]); p.moveTo([.36, .48]).lineTo([.68, 0]) }],
        [4.95, (p) => { p.moveTo([.66, .84]).quadTo([.5, 1.02], [.3, 1], 3).quadTo([.02, .95], [.06, .72], 3).quadTo([.12, .56], [.38, .5], 3).quadTo([.72, .42], [.68, .22], 3).quadTo([.6, 0], [.32, 0], 3).quadTo([.1, .01], [0, .18], 3) }],
        [6, (p) => { p.moveTo([0, 1]).lineTo([.8, 1]); p.moveTo([.4, 1]).lineTo([.4, 0]) }],
      ]
      for (const [x, draw] of letters) { const q = new Pen(); draw(q); pen.add(q, x) }
      const k = .135, c = m - 3.26
      strokes(white, pen.paths, { width: .3, depth: .11, place: (u, v, o) => w.p(c + (u - 3.4) * k, 2.58 + v * k, o), flat: true })
    }
  }

  // ---- The 2006 tower --------------------------------------------------------
  const centre: V3 = [TX, TY, 0]
  /**
   * One diagrid triangle: a broad steel frame on the face plane, with the glass
   * set back behind it, louvred beside the fifth node line. The frame's inner
   * edge rolls into the recess, so it catches light like a bevelled pier.
   */
  function framed(a: V3, b: V3, c: V3) {
    let n = unit(cross(sub(b, a), sub(c, a)))
    const m = add(add(a, b), c).map(x => x / 3) as V3
    if (dot(n, sub(m, [centre[0], centre[1], m[2]])) < 0) { [b, c] = [c, b]; n = n.map(x => -x) as V3 }
    // Incentre and inradius: a uniform inset is a scale about the incentre.
    const la = Math.hypot(...sub(b, c)), lb = Math.hypot(...sub(c, a)), lc = Math.hypot(...sub(a, b)), per = la + lb + lc
    const I = [0, 1, 2].map(k => (a[k] * la + b[k] * lb + c[k] * lc) / per) as V3
    const r = Math.hypot(...cross(sub(b, a), sub(c, a))) / per
    const outer = [a, b, c], inner = outer.map(p => add(I, sub(p, I), Math.max(.2, (r - EDGE) / r)))
    const back = inner.map(p => add(p, n, -DEPTH))
    const slice = (z0: number, z1: number, out = 0) => clip(clip(back, p => p[2] - z0), p => z1 - p[2]).map(p => add(p, n, out))
    const [lo, hi] = [Math.min(a[2], b[2], c[2]), Math.max(a[2], b[2], c[2])]
    if (lo < LOUVRE[1] && hi > LOUVRE[0]) {
      const below = lo < LOUVRE[0]
      fan(pane, below ? slice(lo, LOUVRE[0]) : slice(LOUVRE[1], hi))
      fan(dark, below ? slice(LOUVRE[0], hi) : slice(lo, LOUVRE[1]))
    } else fan(pane, back)
    // Floor lines, four storeys to a tier.
    if (fine) for (let k = 1; k < 4; k++) { const z = lo + (hi - lo) * k / 4, strip = slice(z - .16, z + .16, .05); if (strip.length > 2) fan(dark, strip) }
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3
      silver.quad(outer[i], outer[j], inner[j], inner[i])
      // The return faces the pane's centre; at its lip it shares the face normal.
      const toward = unit(sub(I, add(inner[i], sub(inner[j], inner[i]), .5))), ret = unit(add(toward, n, .45)), lip = unit(add(n, toward, .5))
      quadN(silver, inner[i], inner[j], back[j], back[i], lip, lip, ret, ret)
    }
  }
  for (let t = 0; t < TIERS; t++) {
    const z0 = levelZ(t), z1 = levelZ(t + 1), bottomCut = cut(t)
    for (const f of faces) {
      const b = f.L / f.bays
      for (let k = 0; k < f.bays; k++) {
        if (!bottomCut) {
          // Full bottom: upright triangles on the bays, inverted between them.
          framed(P(f, k * b, z0), P(f, (k + 1) * b, z0), P(f, (k + .5) * b, z1))
          if (k > 0) framed(P(f, k * b, z0), P(f, (k + .5) * b, z1), P(f, (k - .5) * b, z1))
        } else {
          framed(P(f, (k + .5) * b, z0), P(f, (k + 1) * b, z1), P(f, k * b, z1))
          if (k > 0) framed(P(f, (k - .5) * b, z0), P(f, (k + .5) * b, z0), P(f, k * b, z1))
        }
      }
    }
    // The bird's mouths: a tilted triangle at every corner.
    for (let i = 0; i < 4; i++) {
      const A = faces[i], B = faces[(i + 1) % 4], zFull = bottomCut ? z1 : z0, zCut = bottomCut ? z0 : z1
      framed(P(A, A.L, zFull), P(A, A.L - A.L / A.bays / 2, zCut), P(B, B.L / B.bays / 2, zCut))
    }
  }

  // Below the diagrid: glass set back between steel columns under the nodes, louvres and a beam at the top.
  {
    const ZL = PARAPET - .3, SET = 1.5, COL = .75
    const ring = (d: number, z: number) => faces.map((f): V3 => { const p = P(f, d, z, d); return p })
    pane.loft([ring(SET, ZL), ring(SET, Z0 - 3.2)])
    dark.loft([ring(SET, Z0 - 3.2), ring(SET, Z0)])
    silver.loft([ring(.15, Z0 - .9), ring(0, Z0)])
    const under = ring(.15, Z0 - .9), back = ring(SET, Z0 - .9)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, f = faces[i], b = f.L / f.bays
      silver.quad(back[i], back[j], under[j], under[i])
      for (let k = 0; k <= f.bays; k++) {
        const s0 = Math.max(0.05, k * b - COL), s1 = Math.min(f.L - 0.05, k * b + COL)
        const lo = [P(f, s0, ZL, .1), P(f, s1, ZL, .1), P(f, s1, ZL, SET), P(f, s0, ZL, SET)], hi = lo.map(p => [p[0], p[1], Z0 - .9] as V3)
        silver.quad(lo[0], lo[1], hi[1], hi[0])
        if (k < f.bays) silver.quad(lo[1], lo[2], hi[2], hi[1])
        if (k > 0) silver.quad(lo[3], lo[0], hi[0], hi[3])
      }
    }
  }

  // The roof: a coping on the cut plan, and the well behind it with its plant.
  {
    const ring: XY[] = faces.flatMap((f) => { const h = f.L / f.bays / 2, a = P(f, h, 0), b = P(f, f.L - h, 0); return [[a[0], a[1]], [b[0], b[1]]] as XY[] })
    const lip = at(inset(ring, 1.1), TOP + .1), floor = at(inset(ring, 1.1), WELL)
    silver.loft([at(ring, TOP), at(inset(ring, .4), TOP + .35), lip])
    dark.loft([lip, floor])
    dark.cap(floor, true)
    for (const [x0, x1, y0, y1, z] of [[-25.2, -6.4, -5.5, 8.4, 183], [.5, 9.8, -4.8, 14.6, 182.8]]) {
      const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
      dark.loft([at(r, WELL), at(r, z)]); dark.cap(at(r, z), true)
    }
  }

  // The atrium's glass roof fills the base inside its parapet, cut in two at the 56th Street step to keep each half convex.
  const inner = inset(upper, .8)
  for (const half of [clip(inner, ([x]) => inner[1][0] - x), clip(inner, ([x]) => x - inner[1][0])]) fan(skylight, at(half, PARAPET - .3))

  const low = [
    { part: stone, material: finish('cast-stone', 0xd6c4a5) },
    { part: windows, material: finish('window', 0x59636b, .4) },
    { part: pane, material: { ...windowVariant(2, 0x3f6186), roughness: .3 } },
    { part: silver, material: finish('stainless-steel', 0xd9dee2, .42, 1) },
    { part: dark, material: finish('louvres', 0x4f555b) },
    { part: skylight, material: finish('glass', 0xa3b9ba, .4) },
  ]
  return fine ? [...low,
    { part: bronze, material: finish('bronze', 0x9a6b45) },
    { part: granite, material: finish('granite', 0x77777a) },
    { part: white, material: finish('sign-white', 0xf1f1ee) },
  ] : low
}

for (const fine of [false, true]) {
  const parts = build(fine), triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  const glb = writeGlb('Hearst Tower', parts, {
    license: 'CC0-1.0', bearing: 29, elevation: 0, anchor: [40.7665639, -73.9836231], height: 183,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    note: '1928 cast-stone base with six pylons; nine-tier stainless diagrid with its corners cut at the roof',
  })
  const out = new URL(`../models/hearst-tower${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${(glb.length / 1024).toFixed(1)} KiB  ` + parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  if (triangles > (fine ? 40000 : 6500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
  if (glb.length > (fine ? 1.5e6 : 250e3)) throw new Error(`File budget exceeded: ${glb.length}`)
}
