/**
 * Blue Ridge Parkway bridge over the French Broad River, Asheville, NC
 * (National Park Service, 1967) — procedural, CC0-1.0, no textures.
 * bun generators/avl-parkway-french-broad-bridge.ts
 *
 * A ten-span concrete box girder on nine tall blade piers, over the river and
 * NC 191: one slim continuous box with wide cantilevered deck slabs, curving
 * at its south-west end and straight across the river, with a low concrete
 * edge and a two-pipe metal rail on curved posts.
 *
 * Frame: x east, y north, z up, metres; origin at the catalog anchor
 * (-82.59181, 35.50013), over the river. z = 0 is the river as the map's
 * terrain draws it (610.19 m). `s` runs along OSM way/84512474 from its
 * south-west node, and `o` to the left (north) of it.
 *
 * Sources:
 * - OSM way/84512474 (API, 2026-12-26; bridge=yes, highway=secondary, 281 m):
 *   the centre line, since the map draws its roadway there. No
 *   man_made=bridge outline exists, so `replaces` is empty.
 * - HAER NC-42 (Library of Congress, public domain), photos 180 and 181 by
 *   the Historic American Engineering Record: "10-span, 925 [ft] concrete box
 *   girder bridge, built in 1967, also crosses North Carolina route 191";
 *   "straight except for two small curves at its southern approach".
 *   https://www.loc.gov/pictures/collection/hh/item/nc0478.photos.345880p/
 *   https://www.loc.gov/pictures/collection/hh/item/nc0478.photos.345881p/
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (tools/bridge_ele.py measure and
 *   the raw returns).
 * - USGS NAIP (public domain): the piers' shadows on the river; colours.
 * - Map terrain (Mapterhorn z15): every foot.
 *
 * Measured (lidar): roadway heights (`ROAD`, NAVD88), its cross-fall, the
 * deck's ends at s = 2 and 284 (282 m = 925 ft, as published), the 11.6 m
 * deck, 8.7 m between kerbs, the rail 0.97 m over the road, two river piers
 * at s = 103.6 and 133.9, and the overhang of the deck past the piers.
 * Estimated: the other seven piers, by repeating the 30.3 m between those two
 * (which gives exactly ten spans between the measured ends); pier thickness;
 * the girder's depth and web slope, scaled from HAER photo 180; rail post
 * spacing, from photo 181.
 * Doubts: the lidar deck lies up to 1.7 m north of OSM's line mid-river; the
 * model keeps to OSM. The bridge's north face is not in any photo and is
 * taken as the mirror of the south one. No photo shows the abutments' faces.
 *
 * Night: unlit (OSM lit=no on the parkway).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { chamferedRect, face, piecewise, stations, tube } from './bridge-kit'

const LAT = 35.50013, LNG = -82.59181, WATER = 610.19
/** OSM way/84512474, south-west to north-east. */
const NODES: [number, number][] = [
  [35.4996517, -82.5932304], [35.499796, -82.5930286], [35.4998976, -82.5928484], [35.4999904, -82.5926358],
  [35.5000606, -82.5924093], [35.5002525, -82.5916883], [35.5006011, -82.5903835],
]
const LINE = NODES.map(([lat, lng]) => [(lng - LNG) * Math.cos((LAT * Math.PI) / 180) * 111320, (lat - LAT) * 110574])
const RUN = LINE.reduce<number[]>((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - LINE[i - 1][0], p[1] - LINE[i - 1][1]) : 0], [])
const raw = (s: number): [number, number] => {
  let i = 1
  while (i < RUN.length - 1 && s > RUN[i]) i++
  const t = (s - RUN[i - 1]) / (RUN[i] - RUN[i - 1])
  return [0, 1].map((k) => LINE[i - 1][k] + (LINE[i][k] - LINE[i - 1][k]) * t) as [number, number]
}
/** The centre line with its corners eased over ±9 m, as the deck really curves. */
const centre = (s: number): [number, number] => {
  const p = [0, 0], n = 18
  for (let i = 0; i <= n; i++) { const q = raw(s - 9 + (18 * i) / n); p[0] += q[0] / (n + 1); p[1] += q[1] / (n + 1) }
  return p as [number, number]
}
const dir = (s: number) => {
  const a = centre(s - 1), b = centre(s + 1), l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
}
/** Plan point at `s` along the bridge and `o` to its left. */
export const plan = (s: number, o: number): [number, number] => {
  const c = centre(s), d = dir(s)
  return [c[0] - d[1] * o, c[1] + d[0] * o]
}

/** Lidar roadway heights, NAVD88 metres: a steady 0.65 % fall to the north-east. */
const ROAD = piecewise([
  [0, 632.62], [24, 632.43], [44, 632.29], [66, 632.12], [88, 631.95], [118, 631.78], [157, 631.53],
  [197, 631.27], [237, 630.97], [281, 630.72], [290, 630.66],
])
/** The curved end is banked: metres of rise per metre to the left. */
const BANK = piecewise([[0, 0.05], [40, 0.05], [80, 0.03], [130, 0.012], [180, 0], [290, 0]])
const at = (s: number, o: number, dz: number): V3 => [...plan(s, o), ROAD(s) - WATER + BANK(s) * o + dz]

const START = 2, END = 284
const PIERS = [12.7, 43, 73.3, 103.6, 133.9, 164.2, 194.5, 224.8, 255.1]
/** Left of this offset the map's ground stands over the deck's lid at the south-west landing. */
const LANDED = 1.2
const HALF = 5.8, KERB = 4.35, SOFFIT = 2.45, DEPTH = 2.8, PIER_T = 1.3

/** Corners of each foot, in the order of `GROUND`: piers, then the abutments. */
const FEET: [number, number, number][] = [...PIERS.map((s) => [s - PIER_T / 2, s + PIER_T / 2, SOFFIT] as [number, number, number]),
  [START - 0.5, START + 1.2, HALF], [END - 1.2, END + 0.5, HALF]]
export const footCorners = FEET.map(([a, b, h]) => [plan(a, -h), plan(b, -h), plan(b, h), plan(a, h)])
/** Map terrain under those corners, metres above WATER. */
const GROUND: number[][] = [
  [11.76, 11.02, 12.74, 13.55],
  [5.86, 5.83, 4.95, 4.96],
  [1.16, 0.98, 0.71, 0.9],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0.35, 0.7, 0.1, 0],
  [2.7, 2.68, 2.54, 2.56],
  [2.46, 2.44, 2.36, 2.44],
  [7.26, 7.57, 6.91, 6.6],
  [17.69, 16.15, 21.61, 22.09],
  [17.81, 18.82, 18.84, 17.82],
]

export function build(detail: boolean) {
  const concrete = new Part(), soffit = new Part(), rail = new Part()
  const ss = [START, ...stations(START + 2, END - 2, detail ? 5 : 9.5), END]
  // Cross-section, right edge under the deck to the left edge, then the top.
  const under: [number, number][] = [
    [-HALF, 0.42], [-HALF, -0.2], [-3.0, -0.75], [-SOFFIT, -DEPTH], [SOFFIT, -DEPTH], [3.0, -0.75], [HALF, -0.2], [HALF, 0.42],
  ]
  const top: [number, number][] = [[HALF, 0.42], [5.3, 0.42], [5.3, 0.2], [KERB, 0.2], [KERB, -0.3], [-KERB, -0.3], [-KERB, 0.2], [-5.3, 0.2], [-5.3, 0.42], [-HALF, 0.42]]
  const ring = [...under, ...top.slice(1, -1)], LID = 11
  for (let i = 0; i < ss.length - 1; i++)
    for (let k = 0; k < ring.length; k++) {
      const [p, q] = [ring[k], ring[(k + 1) % ring.length]]
      // At the south-west landing the hill has reached the road left of LANDED: no lid to draw there.
      if (k === LID && i === 0) {
        concrete.quad(at(ss[0], -KERB, -0.3), at(ss[1], -KERB, -0.3), at(ss[1], LANDED, -0.3), at(ss[0], LANDED, -0.3))
        continue
      }
      const shade = k >= 1 && k <= 5 ? soffit : concrete
      shade.quad(at(ss[i], ...q), at(ss[i + 1], ...q), at(ss[i + 1], ...p), at(ss[i], ...p))
    }
  // The girder's ends, drawn as the convex strips that make up the section.
  for (const [s, flip] of [[START, false], [END, true]] as [number, boolean][]) {
    const strips = [
      [[-SOFFIT, -DEPTH], [SOFFIT, -DEPTH], [3, -0.75], [-3, -0.75]],
      [[-3, -0.75], [3, -0.75], [KERB, -0.48], [KERB, -0.3], [-KERB, -0.3], [-KERB, -0.48]],
      [[KERB, -0.48], [HALF, -0.2], [HALF, 0.42], [5.3, 0.42], [5.3, 0.2], [KERB, 0.2]],
      [[-HALF, -0.2], [-KERB, -0.48], [-KERB, 0.2], [-5.3, 0.2], [-5.3, 0.42], [-HALF, 0.42]],
    ] as [number, number][][]
    strips.forEach((poly, n) => {
      // Fan from a corner that sees the whole polygon.
      const from = n === 2 ? 1 : 0, r = [...poly.slice(from), ...poly.slice(0, from)].map((p) => at(s, ...p))
      for (let k = 1; k < r.length - 1; k++) flip ? concrete.tri(r[0], r[k], r[k + 1]) : concrete.tri(r[0], r[k + 1], r[k])
    })
  }

  // Piers and abutments, each foot on the terrain under its own corner.
  FEET.forEach(([a, b, h], f) => {
    const g = GROUND[f] ?? [0, 0, 0, 0], pier = f < PIERS.length
    const foot = (s: number, o: number) => {
      const u = (s - a) / (b - a), v = (o + h) / (2 * h)
      return (g[0] * (1 - u) + g[1] * u) * (1 - v) + (g[3] * (1 - u) + g[2] * u) * v
    }
    const ringOf = pier ? chamferedRect(a, b, -h, h, detail ? 0.18 : 0) : chamferedRect(a, b, -h, h, 0)
    const pts = (pier && detail ? ringOf : [[a, -h], [b, -h], [b, h], [a, h]] as [number, number][])
    // An abutment ends in the ground, under the road's landing; a pier runs just into the box.
    const head = (s: number, o: number): V3 => pier ? at(s, o, -DEPTH + 0.05) : at(s, o, -0.35)
    pts.forEach(([s, o], k) => {
      const [t, p] = pts[(k + 1) % pts.length]
      concrete.quad([...plan(s, o), foot(s, o)], [...plan(t, p), foot(t, p)], head(t, p), head(s, o))
    })
    if (!pier) {
      const left = f === PIERS.length ? LANDED : h
      concrete.quad(head(a, -h), head(b, -h), head(b, left), head(a, left))
    }
  })

  if (detail)
    for (const side of [-1, 1]) {
      const o = 5.55 * side
      const run = stations(START + 0.3, END - 0.3, 5)
      tube(rail, run.map((s) => at(s, o, 0.98)), 0.1, 6)
      tube(rail, run.map((s) => at(s, o - 0.06 * side, 0.68)), 0.07, 4)
      // Curved posts, as plates leaning in from the edge to carry both pipes.
      for (const s of stations(START + 0.6, END - 0.6, 2.9)) {
        const q = (ds: number, d: number, z: number) => at(s + ds, o + d * side, z)
        for (const ds of [-0.07, 0.07]) {
          const v = [q(ds, -0.2, 0.42), q(ds, 0.2, 0.42), q(ds, 0.14, 1.0), q(ds, -0.1, 0.96)] as V3[]
          const d = dir(s), n: V3 = [d[0] * Math.sign(ds), d[1] * Math.sign(ds), 0]
          face(rail, v[0], v[1], v[2], v[3], n)
        }
        for (const [d0, z0, d1, z1, out] of [[-0.2, 0.42, -0.1, 0.96, -1], [0.2, 0.42, 0.14, 1.0, 1]]) {
          const d = dir(s), n: V3 = [-d[1] * side * out, d[0] * side * out, 0]
          face(rail, q(-0.07, d0, z0), q(0.07, d0, z0), q(0.07, d1, z1), q(-0.07, d1, z1), n)
        }
      }
    }

  return writeGlb('Blue Ridge Parkway French Broad River Bridge', [
    { part: concrete, material: finish('parkway-concrete', 0xd9d1c2) },
    { part: soffit, material: finish('parkway-concrete-soffit', 0xc6beb0) },
    ...(detail ? [{ part: rail, material: finish('parkway-rail', 0xb9bcba, 0.6) }] : []),
  ])
}

if (import.meta.main) {
  const out = new URL('../models/', import.meta.url).pathname
  await Bun.write(`${out}avl-parkway-french-broad-bridge.glb`, build(false))
  await Bun.write(`${out}avl-parkway-french-broad-bridge.detail.glb`, build(true))
}
