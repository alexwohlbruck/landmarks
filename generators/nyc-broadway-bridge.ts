/**
 * Broadway Bridge (1962) - procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-broadway-bridge.ts
 *
 * The whole of its OSM outline as one placement: the double-deck lift span over the
 * Harlem River Ship Canal, its two towers with their sloping back legs, both flanking
 * spans to their abutments, and the first 9 to 11 m of the elevated subway beyond each,
 * with the ends of the 225th Street station's platforms, where the outline stops. Broadway below is
 * the map's; the 1 train's deck and tracks and the footways are the model's. It uses
 * helpers of nyc-spuyten-duyvil-bridge.ts and nyc-madison-avenue-bridge.ts, so merge
 * those first.
 *
 * The span is drawn DOWN: 33 CFR 117.789(b)(1) has it open on signal with four hours'
 * notice and not at rush hours (https://www.law.cornell.edu/cfr/text/33/117.789), and it
 * opened 434 times in 2000 to 2014, about 30 a year (Wikipedia). Down in the lidar and
 * in every photo.
 *
 * What makes it itself: two broad towers as wide as the road, each under one plated head
 * like a loaf, flat to the river and round to the land, with two round hoods over the
 * sheaves; back legs that kick out into long sloping struts down to the abutments; a
 * low, dead level truss joined on to them, trains running through it over the traffic;
 * the grey cabin on the north tower.
 *
 * Frame: x across (+x south-east), y along it towards the Bronx, z up, metres; origin
 * midway between the towers, on the water. Bearing 44.17, the line of both top chords
 * in the lidar, in the map's own mercator frame.
 *
 * Heights: z = NAVD88 + 0.88 (`nav`), the river as the map lays it. Feet on land run down
 * to the map's terrain (`ground`). Built to (NAVD88): the lower road at 10.0, the
 * footways at 10.36, the subway's rails at 15.65.
 * The lower road is under the subway but not hidden from the air: the open track deck
 * and the gaps either side of it let the lidar through, and both carriageways read
 * within 0.02 m. The east track's own reading was a train's roof (19.4) over the span;
 * the profile there comes from the longer line it belongs to, which reads the rails.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): the trusses, 12.2
 * either side, chord 23.1; cross-frames every 11.6; the heads' curve, 68.6 at the top;
 * the back legs; struts at 47, 35.4 and 27.4 and the Vs between them; hoods; the cabin's
 * roof, 27.4; both decks' edges; fender, 3.9; ground. Published (Wikipedia,
 * https://en.wikipedia.org/wiki/Broadway_Bridge_(Manhattan)): lift span 304 ft (92.7 m;
 * the frames give 92.8), 25 ft clear when down, which with the tide gives the girders'
 * undersides, 8.3; towers 160 ft (above the span). Scaled from photos: members, the
 * counterweights, the cabin, the lift shaft's place, piers, cross-beams' depth.
 * Estimated: the columns of the elevated subway past the abutments.
 *
 * OSM: outline way/393475098; piers way/1016658464 and way/1016658466; fenders
 * way/1016658465 and way/1016658467. The Hudson Line's two tracks pass between the north
 * pier and its abutment.
 *
 * Night: no open photo shows it after dark, so only the
 * cabin's windows light up; nothing is floodlit.
 *
 * Left out: traffic gates, stairs and cable runs in the towers, scaffolding, signs,
 * graffiti. Doubts: OSM draws the west footway straight, up to 1 m inside the real one
 * at its south end, where it runs along the truss.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence, seen from the title's own page:
 * - "Broadway Bridge tower NY1.jpg", Acroterion, CC BY-SA 4.0: the north tower and flank;
 * - "Broadway Bridge 20070902-jag9889.jpg", Jag9889, CC BY-SA 4.0: the east side;
 * - "Broadway Bridge seen from Marble Hill Station.jpg", Beyond My Ken, CC BY-SA 4.0:
 *   the west side;
 * - "Broadway Bridge vc.jpg", The All-Nite Images, CC BY-SA 2.0: the landward face, the
 *   sloping leg, the subway's end;
 * - "Broadway Bridge 2023 jeh.jpg", Jim.henderson, CC BY 4.0: a pier, the undersides;
 * - "Broadway Bridge 225 IRT jeh.JPG", Jim.henderson, public domain: the head's back,
 *   the station;
 * - "Marble Hill's Famous Line.jpg", MTAEnthusiast10, CC BY-SA 4.0: the track deck;
 * - "Bwaybridge.jpg", Satyadasa, CC BY-SA 2.5: the span from the south bank.
 * No look-only source was used.
 */
import { type V3 } from './mesh'
import { finish } from './palette'
import { beam } from './nyc-manhattan-bridge'
import { groundAt, piecewise, stations, strip, type GroundGrid } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { member, save, type Kit } from './nyc-roosevelt-island-bridge'
import { crossBeams, floor, footway, rail, rib, straightWay, UP, DOWN, type P2 } from './nyc-madison-avenue-bridge'
import { EAST, handrail, lattice, mix, NORTH, slab, track } from './nyc-spuyten-duyvil-bridge'

// ---- Measured --------------------------------------------------------------------------------------------------

const NAV = 0.88, nav = (h: number) => h + NAV
const road = piecewise(([[-90, 9.95], [-60, 10.02], [0, 10.03], [40, 9.99], [76, 9.9], [88, 9.75]] as P2[]).map(([y, z]) => [y, nav(z)]))
const way = straightWay(road)
const X = 12.2, PANEL = 11.6, END = 46.4, TOP = nav(23.1), FOOT = nav(9.4), RAIL = nav(15.7)
/** Where each track's middle runs: y, then x of the west, middle and east one. */
const TRACKS: [number, number, number, number][] = [[-88, -4.6, -0.5, 2.8], [-77, -4.2, -0.6, 2.65], [-59, -3.4, 0, 3.3], [-50, -3.1, 0.3, 3.7], [40, -2.4, 1, 4.4], [59, -3.2, 0.45, 4], [78, -3.9, -0.1, 3.5], [87, -3.7, 0.1, 3.75]]
/** The towers' back legs: height, distance from midspan. */
const back = piecewise(([[10, 77], [14.5, 73.2], [20, 67.2], [21.8, 65.6], [23.5, 64.6], [27.4, 63.2], [35.4, 61.1], [40, 60.1], [47, 58.9], [53, 58.1], [58, 57.8]] as P2[]).map(([z, y]) => [nav(z), y]))
const FRONT = 48.15, OUT = 76.9
const HEAD: P2[] = [[47.4, 56.6], [57.75, 57.6], [57.7, 60], [57.4, 62.7], [56.6, 64.5], [55.4, 66], [53.9, 67.15], [52, 68.05], [50, 68.55], [47.4, 68.55]]
const HOOD: P2[] = [[47.4, 60.3], [45.5, 60.3], [45.5, 62.4], [45.8, 63.6], [46.5, 64.5], [47.4, 65]]
/** The map's terrain (Mapterhorn) at both landings, NAVD88, every 4 m. */
const BANKS: GroundGrid[] = [
  { x0: -16, y0: -92, step: 4, z: [[9.8, 9.7, 9.5, 9.5, 9.5, 9.5, 9.3, 9.1, 9.1], [9.6, 9.7, 9.5, 9.6, 9.7, 9.6, 9.3, 9.2, 9.2], [8.7, 9, 9.1, 9.2, 9.5, 9.2, 9.2, 9.2, 9.2], [7.2, 7.6, 7.8, 8.1, 8.2, 8.1, 7.7, 7.7, 7.8], [6.1, 6.2, 6.6, 6.9, 7, 6.9, 6.4, 6, 6.1]] },
  { x0: -16, y0: 72, step: 4, z: [[3.2, 3.3, 3.5, 3.5, 3.4, 3.3, 3.1, 2.9, 2.9], [4.6, 4.6, 4.3, 4, 3.8, 3.6, 3.3, 3.2, 3], [8.3, 8.5, 8.3, 8, 7.6, 7.5, 7.3, 7.5, 5.3], [9.9, 9.9, 9.9, 9.9, 10, 9.8, 9.7, 9.9, 7.5], [9.9, 9.7, 9.7, 9.7, 9.8, 9.7, 9.6, 9.6, 7.6]] },
]
const ground = (x: number, y: number) => nav(groundAt(BANKS[y < 0 ? 0 : 1], x, y))

// ---- The lift span -------------------------------------------------------------------------------------------------

function span(k: Kit) {
  const up = k.detail ? UP : NORTH, J = Array.from({ length: 9 }, (_, i) => i - 4)
  for (const x of [-X, X]) {
    const t = (i: number): V3 => [x, i * PANEL, TOP - 0.4], b = (i: number): V3 => [x, i * PANEL, FOOT]
    slab(k.steel, x - 0.36, x + 0.36, -END, END, TOP - 0.8, TOP)
    slab(k.steel, x - 0.36, x + 0.36, -END, END, nav(8.75), nav(10.1))
    // The strut at the height of the trains' floor.
    slab(k.steel, x - 0.25, x + 0.25, -END, END, nav(14.95), nav(15.45))
    for (const i of J) member(k, k.steel, t(i), b(i), i % 2 ? 0.5 : 0.62, EAST, 0.5)
    for (const i of J.filter((j) => j % 2)) for (const s of [-1, 1]) {
      // From each odd joint the diagonals fall both ways; a short strut from the middle goes back to the post's foot.
      const m = mix(t(i), b(i + s), 0.55)
      member(k, k.steel, t(i), b(i + s), 0.72, EAST, 0.55)
      member(k, k.steel, m, b(i), 0.42, EAST, 0.4)
    }
    if (k.detail) for (const i of J) { const e = Math.sign(x); for (const z of [TOP - 0.4]) poly(k.steel, ([[-1.3, 0.35], [1.3, 0.35], [0.8, -1.3], [-0.8, -1.3]] as P2[]).map(([y, h]) => [x + e * 0.4, Math.max(-END, Math.min(END, i * PANEL + y)), z + h] as V3), [e, 0, 0]) }
  }
  for (const i of J) {
    // Cross-frames: a strut, a shallow lattice and long knees at the trusses.
    const y = i * PANEL, z = TOP - 0.4
    member(k, k.steel, [-X, y, z], [X, y, z], 0.5, up, 0.45)
    if (Math.abs(i) === 4) continue
    member(k, k.steel, [-X, y, nav(20.95)], [X, y, nav(20.95)], 0.4, up, 0.36)
    lattice(k.steel, [-X, y, z - 0.2], [X, y, z - 0.2], [-X, y, nav(21.1)], [X, y, nav(21.1)], k.detail ? 12 : 6, k.detail ? 0.2 : 0.32, NORTH, k.detail)
    for (const e of [-1, 1]) member(k, k.steel, [e * X, y, nav(17.9)], [e * (X - 2.9), y, nav(20.9)], 0.36, NORTH, 0.32)
  }
  for (let i = -4; i < 4; i++) for (const e of [-1, 1]) {
    // Top laterals, a V to each side of the middle.
    const [a, b] = [i * PANEL, (i + 1) * PANEL]
    member(k, k.steel, [0, a, TOP - 0.35], [e * X, b, TOP - 0.35], 0.34, UP, 0.28)
    if (k.detail) member(k, k.steel, [e * X, a, TOP - 0.35], [0, b, TOP - 0.35], 0.34, UP, 0.28)
  }
  // The lifting girder at each end, which the ropes hold.
  for (const s of [-1, 1]) slab(k.steel, -X, X, s * END - 0.45, s * END + 0.45, nav(20.4), TOP)
}

// ---- Decks -------------------------------------------------------------------------------------------------------------

/** The trains' deck: beams across from truss to truss, stringers, ties and walks. `beams` are where it is held. */
function trains(k: Kit, y0: number, y1: number, beams: number[], half: number, p = k.steel) {
  const at = (y: number, i: number) => piecewise(TRACKS.map((t) => [t[0], t[i + 1]] as P2))(y)
  const cuts = [y0, ...TRACKS.map((t) => t[0]).filter((y) => y > y0 + 1 && y < y1 - 1), y1]
  for (const y of beams) slab(p, -half, half, y - 0.22, y + 0.22, nav(14.55), nav(15.2))
  for (let c = 0; c + 1 < cuts.length; c++) {
    const [a, b] = [cuts[c], cuts[c + 1]], line = (i: number, dx: number, z0: number, z1: number, w: number, q = k.shade) => {
      const e = (y: number): V3[] => [[at(y, i) + dx - w, y, z0], [at(y, i) + dx + w, y, z0], [at(y, i) + dx + w, y, z1], [at(y, i) + dx - w, y, z1]]
      solid(q, e(a), e(b), [c === 0, c === cuts.length - 2])
    }
    for (const i of [0, 1, 2]) {
      track(k, k.shade, [at(a, i), a, RAIL], [at(b, i), b, RAIL], 1.35, k.steel)
      for (const dx of k.detail ? [-0.8, 0.8] : [0]) line(i, dx, nav(14.75), RAIL - 0.42, k.detail ? 0.18 : 0.3)
    }
    // The walks outside the tracks, with their rails.
    for (const [i, dx, e] of [[0, -2.1, -1], [2, 1.95, 1]] as [number, number, number][]) {
      line(i, dx, RAIL - 0.4, RAIL - 0.2, 0.55, p)
      if (!k.detail) continue
      for (const h of [0.5, 1]) strip(p, [at(a, i) + dx + e * 0.5, a, RAIL - 0.2 + h], [at(b, i) + dx + e * 0.5, b, RAIL - 0.2 + h], 0.1, EAST)
      for (const y of stations(a, b, 2.9)) strip(p, [at(y, i) + dx + e * 0.5, y, RAIL - 0.2], [at(y, i) + dx + e * 0.5, y, RAIL + 0.8], 0.1, EAST)
    }
  }
}

/** Broadway's deck between the trusses, under the map's road, and the footways outside them. */
function street(k: Kit, y0: number, y1: number, mesh: boolean) {
  const ys = stations(y0, y1, k.detail ? 11.6 : 24)
  floor(k, way, ys, -X, X, k.detail ? [-8, -4, 0, 4, 8] : [-6, 6], 1.55)
  for (const e of [-1, 1]) {
    // The girder outside, deep and in shadow under the footway.
    rib(k.steel, way, ys, [e * (X + 0.38), 0.05], [e * (X + 0.38), -1.7], [e, 0])
    rib(k.shade, way, ys, [e * (X - 0.4), -0.45], [e * (X - 0.4), -1.7], [-e, 0]); rib(k.shade, way, ys, [e * (X - 0.4), -1.7], [e * (X + 0.38), -1.7], [0, -1])
    footway(k, way, ys, e * (X + 0.45), e * 14.7, 0.36, k.steel, 0.35)
    // The barrier between road and truss.
    rib(k.steel, way, ys, [e * 11.75, -0.1], [e * 11.75, 0.75], [-e, 0]); rib(k.steel, way, ys, [e * 11.75, 0.75], [e * 11.95, 0.75], [0, 1])
    rail(k, k.steel, way, y0, y1, e * 14.62, { base: 0.36, h: 1.15, post: 2.32, screen: mesh ? 2.95 : 0, step: k.detail ? 11.6 : 24 })
    for (const s of stations(y0 + 1, y1 - 1, k.detail ? 5.8 : 11.6)) poly(k.shade, ([[X + 0.38, 0], [14.6, 0], [14.6, -0.2], [X + 0.38, -1.4]] as P2[]).map(([o, z]) => way.q(s, e * o, z)), NORTH)
  }
  // The kerb in the middle of the road.
  for (const e of [-1, 1]) rib(k.stone, way, ys, [0.7 + e * 0.35, -0.2], [0.7 + e * 0.35, 0.3], [e, 0])
  rib(k.stone, way, ys, [0.35, 0.3], [1.05, 0.3], [0, 1])
  if (k.detail) crossBeams(k.shade, way, stations(y0 + 0.6, y1 - 0.6, 5.8), -X, X, -0.85, -1.65)
}

// ---- Towers ------------------------------------------------------------------------------------------------------------

/** One tower: `s` is -1 in Inwood, 1 at Marble Hill; `Y` runs from midspan to the land. */
function tower(k: Kit, s: number) {
  const det = k.detail, p = (x: number, Y: number, h: number): V3 => [x, s * Y, nav(h)], land: V3 = [0, s, 0], river: V3 = [0, -s, 0]
  const L = (h: number) => back(nav(h))
  for (const e of [-1, 1]) {
    const x = e * X, side: V3 = [e, 0, 0]
    solid(k.steel, [p(x - 0.5, 47.55, 8.3), p(x + 0.5, 47.55, 8.3), p(x + 0.5, 48.75, 8.3), p(x - 0.5, 48.75, 8.3)], [p(x - 0.5, 47.55, 57), p(x + 0.5, 47.55, 57), p(x + 0.5, 48.75, 57), p(x - 0.5, 48.75, 57)], [false, false])
    // The back leg: nearly upright, then kicked out from the knee to the abutment.
    const hs = [57.6, 47, 35.4, 27.4, 21.8, 10]
    for (let i = 0; i + 1 < hs.length; i++) beam(k.steel, p(x, L(hs[i]), hs[i]), p(x, L(hs[i + 1]), hs[i + 1]), i > 3 ? 1.05 : 0.8, 0.85, side)
    // The flank: struts, and one diagonal a storey down towards the river.
    const g = (a: V3, b: V3, w: number) => member(k, k.steel, a, b, w, side, 0.5)
    for (const [h, w] of [[47, 0.62], [35.4, 0.62], [22.5, 0.95]]) g(p(x, FRONT, h), p(x, L(h), h), w)
    for (const [a, b] of [[56.6, 47.4], [46.6, 35.8], [35, 23]]) g(p(x, L(a), a), p(x, FRONT, b), 0.62)
    // Under the knee: posts, a W of diagonals and the strut at the trains' floor.
    g(p(x, FRONT, 15.2), p(x, L(15.2), 15.2), 0.5)
    slab(k.steel, x - 0.36, x + 0.36, Math.min(s * 47.5, s * OUT), Math.max(s * 47.5, s * OUT), nav(8.75), nav(10.05))
    for (const Y of [56.8, 65.5]) g(p(x, Y, Y > 60 ? 21.8 : 22.4), p(x, Y, 9.6), 0.5)
    for (const [a, h, b] of [[FRONT + 0.3, 22, 56.8], [65.3, 21.6, 56.8], [65.6, 21.6, 73.6]]) if (b < 70) g(p(x, a, h), p(x, b, 9.7), 0.66)
    for (const [a, b] of [[FRONT + 4.8, FRONT + 0.4], [60.7, 65.4], [71, 65.7]]) g(p(x, a, 15.2), p(x, b, 9.7), 0.42)
    g(p(x, 71, 16.8), p(x, 71, 9.7), 0.4)
  }
  // Across the bridge: struts and a V in every storey, both faces.
  for (const back of [false, true]) {
    const Y = (h: number) => (back ? L(h) : FRONT), n = back ? land : river, m = (a: V3, b: V3, w: number) => member(k, k.steel, a, b, w, n, 0.5)
    for (const h of [47, 35.4]) m(p(-X, Y(h), h), p(X, Y(h), h), 0.62)
    m(p(-X, Y(22.8), 22.8), p(X, Y(22.8), 22.8), 1)
    for (const e of [-1, 1]) for (const [a, b] of [[56.8, 47.3], [46.7, 35.7], [35, 23.4]]) m(p(e * X, Y(a), a), p(e * 0.3, Y(b), b), 0.62)
    if (!back) m(p(0, FRONT, 57), p(0, FRONT, 47), 0.5)
    // Over the trains: a deep cross-beam on both faces.
    slab(k.steel, -X, X, s * Y(21.6) - 0.3, s * Y(21.6) + 0.3, nav(20.6), nav(22.6))
    for (const e of [-1, 1]) member(k, k.steel, p(e * X, Y(17.2), 17.2), p(e * 9, Y(20.6), 20.6), 0.42, NORTH, 0.4)
  }
  head(k, s, p)
  // The lift shaft on the east side, a lattice of four posts.
  const zs = stations(15.2, 57, det ? 2.4 : 7), c: P2[] = [[7.2, 53.4], [9, 53.4], [9, 55.2], [7.2, 55.2]]
  c.forEach(([x, Y], i) => {
    const [x2, Y2] = c[(i + 1) % 4], n: V3 = i % 2 ? EAST : NORTH
    strip(k.shade, p(x, Y, 15.2), p(x, Y, 57), det ? 0.2 : 0.42, n)
    for (let j = 0; j + 1 < zs.length; j++) strip(k.shade, p(x, Y, zs[j]), p(x2, Y2, zs[j + 1]), det ? 0.14 : 0.3, n)
  })
  if (det) for (const h of [47.35, 35.75]) {
    // Railed walks round the struts.
    for (const d of [0.55, 1.05]) { for (const e of [-1, 1]) strip(k.steel, p(e * X, FRONT, h + d), p(e * X, L(h), h + d), 0.1, EAST); strip(k.steel, p(-X, L(h), h + d), p(X, L(h), h + d), 0.1, NORTH) }
    for (const x of stations(-X, X, 2.4)) strip(k.steel, p(x, L(h), h), p(x, L(h), h + 1.05), 0.1, NORTH)
  }
  if (s > 0) cabin(k)
  // The trains' deck through the tower, the street under it.
  const [y0, y1] = s > 0 ? [47, OUT] : [-OUT, -47]
  trains(k, y0, y1, [49.3, 53, 56.8, 61.2, 65.5, 71].map((Y) => s * Y), X)
  street(k, y0, y1, false)
  pier(k, s)
}

/** The plated head: flat to the river, round to the land, a counterweight hung under it and the ropes to the span. */
function head(k: Kit, s: number, p: (x: number, Y: number, h: number) => V3) {
  const W = 12.65, det = k.detail
  for (const e of [-1, 1]) poly(k.second, HEAD.map(([Y, h]) => p(e * W, Y, h)), [e, 0, 0])
  // The round back, smooth-shaded.
  const c = HEAD.slice(1, 9), n = c.map((_, i): V3 => { const [a, b] = [c[Math.max(0, i - 1)], c[Math.min(c.length - 1, i + 1)]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [0, (s * (b[1] - a[1])) / l, (a[0] - b[0]) / l] })
  for (let i = 0; i + 1 < c.length; i++) {
    const q = [p(-W, ...c[i]), p(W, ...c[i]), p(W, ...c[i + 1]), p(-W, ...c[i + 1])]
    k.second.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[i], n[i], n[i + 1]]); k.second.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[i], n[i + 1], n[i + 1]])
  }
  poly(k.second, [p(-W, 50, 68.55), p(W, 50, 68.55), p(W, 47.4, 68.55), p(-W, 47.4, 68.55)], UP)
  poly(k.second, [p(-W, 47.4, 56.6), p(W, 47.4, 56.6), p(W, 47.4, 68.55), p(-W, 47.4, 68.55)], [0, -s, 0])
  poly(k.shade, [p(-W, 47.4, 56.6), p(W, 47.4, 56.6), p(W, 57.75, 57.6), p(-W, 57.75, 57.6)], DOWN)
  // Louvres high on both faces, and the standing seams of the plates.
  for (const x of det ? [-3.75, -1.25, 1.25, 3.75] : [-2.6, 2.6]) {
    const h = det ? 0.55 : 1.4
    poly(k.shade, [p(x - h, 47.34, 64.3), p(x + h, 47.34, 64.3), p(x + h, 47.34, 65.9), p(x - h, 47.34, 65.9)], [0, -s, 0])
    poly(k.shade, [p(x - h, 56.05, 65.32), p(x + h, 56.05, 65.32), p(x + h, 55.0, 66.4), p(x - h, 55.0, 66.4)], [0, s, 1])
  }
  if (det) {
    for (const x of stations(-W + 1.8, W - 1.8, 1.8)) if (Math.abs(x) < 6.7) strip(k.shade, p(x, 47.36, 57), p(x, 47.36, x > -5 && x < 5 ? 64 : 68.4), 0.07, [0, -s, 0])
    for (const e of [-1, 1]) for (const Y of [49, 50.7, 52.4, 54.1, 55.8]) strip(k.shade, p(e * (W + 0.03), Y, 57.4), p(e * (W + 0.03), Y, piecewise([[47.4, 68.4], [50, 68.4], [52, 67.9], [54, 66.9], [55.4, 65.8], [57, 63.4]])(Y)), 0.07, EAST)
  }
  for (const e of [-1, 1]) {
    // Hoods over the sheaves, and the ropes.
    const [x0, x1] = [e * 7.1, e * 11.6]
    for (const x of [x0, x1]) poly(k.second, HOOD.map(([Y, h]) => p(x, Y, h)), [x === x1 ? e : -e, 0, 0])
    for (let i = 1; i + 1 < HOOD.length; i++) poly(k.second, [p(x0, ...HOOD[i]), p(x1, ...HOOD[i]), p(x1, ...HOOD[i + 1]), p(x0, ...HOOD[i + 1])], [0, -s, i - 1])
    poly(k.shade, [p(x0, ...HOOD[0]), p(x1, ...HOOD[0]), p(x1, ...HOOD[1]), p(x0, ...HOOD[1])], DOWN)
    for (const x of det ? [7.8, 8.4, 9, 9.9, 10.5, 11.1] : [8.4, 10.5]) strip(k.shade, p(e * x, 46.6, 23), p(e * x, 46.6, 60.4), det ? 0.12 : 0.4, NORTH)
    for (const x of det ? [8.4, 10.5] : []) strip(k.shade, p(e * x, 51, 57), p(e * x, 51, 57.6), 0.3, NORTH)
  }
  // The counterweight.
  slab(k.second, -10, 10, s * 52 - 2.7, s * 52 + 2.7, nav(50.4), nav(57), [true, false])
}

/** The grey cabin across the north tower, over the trains. */
function cabin(k: Kit) {
  const [y0, y1, z0, z1] = [54.2, 63.2, nav(23.2), nav(27.35)]
  slab(k.second, -11.6, 11.6, y0, y1, z0, z1)
  slab(k.steel, -X, X, 48.7, 64.4, nav(22.7), nav(23.2))
  for (const x of [-11.64, 11.64]) for (const y of k.detail ? [55.9, 58.7, 61.5] : [56.4, 60.8]) { const w = k.detail ? 0.75 : 1.2; poly(k.window, [[x, y - w, nav(24.7)], [x, y + w, nav(24.7)], [x, y + w, nav(26.3)], [x, y - w, nav(26.3)]], [x, 0, 0]) }
  for (const [y, d] of [[y0 - 0.04, -1], [y1 + 0.04, 1]]) for (const x of k.detail ? [-8.5, -5, 5, 8.5] : [-7, 7]) poly(k.window, [[x - 0.9, y, nav(24.7)], [x + 0.9, y, nav(24.7)], [x + 0.9, y, nav(26.3)], [x - 0.9, y, nav(26.3)]], [0, d, 0])
  if (k.detail) for (const e of [-1, 1]) handrail(k, k.steel, e * 12.1, 48.8, 64.3, () => nav(23.2))
}

/** A pier: a recessed wall between two broad blocks of dressed stone, and the timber fender round it. */
function pier(k: Kit, s: number) {
  const y = s * 47.3
  block(k.stone, 0, y, 0, nav(6.4), 13.2, 2.5)
  for (const e of [-1, 1]) {
    block(k.stone, e * 13.9, y, 0, nav(7.5), 2.2, 3.2, 2.1, 3.05, [1, 0], { cut: 0.9 })
    block(k.shade, e * X, s * 48.15, nav(6.4), nav(8.4), 0.8, 0.8, 0.6, 0.7, [1, 0], { top: false }); block(k.shade, e * X, s * 46, nav(6.4), nav(8.75), 0.6, 0.5, 0.5, 0.5, [1, 0], { top: false })
    // The fender's wings, out from the pier along the channel and turned back at the end.
    const line: P2[] = [[14.8, 43.9], [29.2, 43.9], [30, 45.6], [28.4, 48.7], [21, 49.6]], w = 0.7
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [(-(b[1] - a[1]) / l) * w, ((b[0] - a[0]) / l) * w]
      const ring = (z: number): V3[] => ([[a[0], a[1]], [b[0], b[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]] as P2[]).map(([u, v]) => [e * u, s * v, z])
      solid(k.stone, ring(0), ring(nav(3.7)), [false, true])
      if (k.detail) for (const t of stations(0, 1, 2 / l)) strip(k.shade, [e * (a[0] + (b[0] - a[0]) * t - n[0] * 0.06), s * (a[1] + (b[1] - a[1]) * t - n[1] * 0.06), 0.05], [e * (a[0] + (b[0] - a[0]) * t - n[0] * 0.06), s * (a[1] + (b[1] - a[1]) * t - n[1] * 0.06), nav(4.6)], 0.2, [n[0] * e, n[1] * s, 0])
    }
  }
  slab(k.stone, -14.8, 14.8, s * 44.25 - 0.35, s * 44.25 + 0.35, 0, nav(3.7), [false, true])
}

/** The abutment at each end and the start of the elevated subway behind it. */
function landing(k: Kit, s: number) {
  const a = s * OUT, b = s * (s > 0 ? 86.6 : 88), [y0, y1] = [Math.min(a, b), Math.max(a, b)]
  // Solid masonry from the abutment's face to where the street has reached the ground, its flanks carrying the railings.
  const c = s * (s > 0 ? 80.9 : 82.6), ys = stations(Math.min(a, c), Math.max(a, c), 2.4), xs = stations(-14.7, 14.7, 4.2)
  for (const x of [-14.7, 14.7]) for (let i = 0; i + 1 < ys.length; i++) poly(k.stone, [[x, ys[i], ground(x, ys[i])], [x, ys[i + 1], ground(x, ys[i + 1])], [x, ys[i + 1], road(ys[i + 1]) + 0.4], [x, ys[i], road(ys[i]) + 0.4]], [x, 0, 0])
  for (let i = 0; i + 1 < xs.length; i++) poly(k.stone, [[xs[i], a, ground(xs[i], a) - 0.6], [xs[i + 1], a, ground(xs[i + 1], a) - 0.6], [xs[i + 1], a, road(a) - 0.45], [xs[i], a, road(a) - 0.45]], [0, -s, 0])
  rib(k.stone, way, ys, [-14.7, -0.45], [14.7, -0.45], [0, 1])
  for (const e of [-1, 1]) {
    rib(k.walk, way, ys, [e * 12.65, 0.2], [e * 14.6, 0.2], [0, 1]); rib(k.stone, way, ys, [e * 12.65, 0.2], [e * 12.65, -1.4], [-e, 0])
    rail(k, k.steel, way, ys[0], ys[ys.length - 1], e * 14.62, { base: 0.3, h: 1.15, post: 2.4 })
  }
  // The elevated subway: two lines of columns at the kerbs, a cross-girder on each pair, plate girders and the deck.
  const at = s > 0 ? [79.6, 85.4] : [-85.4, -79.6]
  for (const y of at) for (const e of [-1, 1]) {
    slab(k.shade, e * 12.05 - 0.28, e * 12.05 + 0.28, y - 0.28, y + 0.28, Math.min(ground(e * 11.8, y), ground(e * 12.3, y)), nav(14.6), [false, false])
    strip(k.shade, [e * 12, y, nav(12.6)], [e * 10, y, nav(14.6)], 0.4, NORTH)
  }
  for (const e of [-1, 1]) slab(k.shade, e * 6.6 - 0.2, e * 6.6 + 0.2, y0, y1, nav(14.6), nav(15.5))
  trains(k, y0, y1, at, 12.3, k.shade)
  if (s < 0) return
  // The ends of the 225th Street station's platforms, with their back walls and roofs.
  for (const [x0, x1, e] of [[-10, -5.5, -1], [5.4, 10.4, 1]]) {
    slab(k.stone, x0, x1, 77.2, y1, nav(16.35), nav(16.75))
    slab(k.shade, x0 - 0.3, x1 + 0.3, 77, y1, nav(19.3), nav(19.55))
    const x = e < 0 ? x0 : x1
    slab(k.second, x - 0.1, x + 0.1, 77.2, y1, nav(16.75), nav(19.3), [false, false])
    for (const y of k.detail ? [77.4, 80.4, 83.4, 86.4] : [77.4, 86.4]) slab(k.shade, e * 6.3 - 0.12, e * 6.3 + 0.12, y - 0.12, y + 0.12, nav(16.75), nav(19.3), [false, false])
  }
}

function make(k: Kit) {
  span(k)
  trains(k, -47, 47, stations(-END + 0.6, END - 0.6, k.detail ? 5.7 : 11.4), X)
  street(k, -47, 47, true)
  for (const s of [-1, 1]) { tower(k, s); landing(k, s) }
}

if (import.meta.main) await save('nyc-broadway-bridge', 'Broadway Bridge',
  { steel: finish('broadway-steel', 0xa0abb3), second: finish('head-plates', 0xb6c1c6), shade: finish('steel-shade', 0x5c6a6a), stone: finish('pier-stone', 0xbbad9b) }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin midway between the lift towers, on the water', bearing: 44.17, elevation: 0, datum: `z = NAVD88 + ${NAV}`, roadMidspan: road(0), rails: RAIL,
  })
