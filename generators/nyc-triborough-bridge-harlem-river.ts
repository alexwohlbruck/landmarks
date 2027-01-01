/**
 * Triborough Bridge, Harlem River lift bridge (1936) - procedural, CC0-1.0, no
 * textures. Low and detail models.
 * bun generators/nyc-triborough-bridge-harlem-river.ts
 *
 * The vertical-lift span between two towers and the truss span either side, pier
 * to pier. The Manhattan ramps and the toll plaza are models of their own. The
 * span is down, as it almost always is.
 *
 * What makes it itself: two towers of crossed lattice with a round steel arch
 * over the road, and a plated machinery house in steps on top, with portholes and
 * the hoods of the sheaves.
 *
 * Map frame: x across, y along it towards Randalls Island, origin midway between
 * the towers, bearing 119.12 (the line between the towers' tops in the lidar).
 * y = 0 is the river as the map draws it.
 *
 * Sources:
 * - OSM: way/576003316 (man_made=bridge), towers way/1016646456 and
 *   way/1016646459.
 * - Lidar (USGS 3DEP NY_NewYorkCity, flown March–April 2014), every return within 14 m of the OSM
 *   outline, heights in m NAVD88.
 *   Measured: the machinery house's steps, 57, 59.6, 63.8 and 67.2, and its
 *   plan; the lattice's levels; the arch's crown, about 50; the top chords and
 *   panel points of all three trusses; the road; the piers; the fenders' plan.
 * - Published (Wikipedia "Robert F. Kennedy Bridge", citing Rastorfer 2000):
 *   lift span 310 ft (94 m), towers 210 ft over high water.
 * - Photos (Wikimedia Commons), all evidence:
 *   - both towers from the river (Jag9889, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:RFK_Triboro_Lift_Bridge_20070902-jag9889.jpg
 *   - a tower and its pier (Acroterion, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Triboro_Bridge_lift_span_tower_NY1.jpg
 *   - under the bridge: the piers, the arched windows (Acroterion, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Triboro_Bridge_underneath_NY1.jpg
 *   - the whole bridge (Jim.henderson at English Wikipedia, CC BY-SA 3.0):
 *     https://commons.wikimedia.org/wiki/File:Harlem_River_Lift_Bridge_Triboro_jeh.jpg
 *   - a tower from Manhattan (Metropolitan Transportation Authority of the State of New York, CC BY 2.0):
 *     https://commons.wikimedia.org/wiki/File:RFK_Bridge_01_(6303545062).jpg
 * - Scaled from photos: member sizes, the arch's depth, the hoods, the ropes.
 * - The walk round the outside of each tower follows OSM and a photo of one side;
 *   the other side is drawn the same.
 *
 * Doubts: the side spans' inner columns are estimated; the control house, the
 * outside stair and the hoses are left out.
 */
import { type V3 } from './mesh'
import { add, beam, mul } from './nyc-manhattan-bridge'
import { chamferedRect, piecewise, rod, stations, strip } from './bridge-kit'
import {
  bar, block, floor, newKit, poly, save, sideWalks, solid, throughTruss, type Kit,
} from './nyc-triborough-bridge'

/** NAVD88 height of y = 0, where the map stands the model. */
const D0 = -1.93
const nav = (z: number) => z - D0

/** The road over the river, from the lidar: y along the bridge towards Randalls Island. */
const road = piecewise(([[-120, 16.96], [-104, 17.54], [-88, 18.13], [-72, 18.7], [-56, 19.21], [-40, 19.54], [-24, 19.76], [0, 19.87], [24, 19.82], [48, 19.7], [80, 19.55], [112, 19.38], [144, 19.21]] as [number, number][]).map(([y, z]) => [y, nav(z)]))

const X = 12                    // truss planes
const TY = 52.1                 // tower centres, |y|
const lift = (n: [number, number][]) => n.map(([y, z]) => [y, nav(z)] as [number, number])
const SPANS: { nodes: [number, number][]; feet: [number, number] }[] = [
  { nodes: lift([[-97, 25.3], [-80, 27.6], [-65, 28.3], [-57, 28.6]]), feet: [-103.5, -57] },
  { nodes: lift([[-47, 30.3], [-39, 31.2], [-23.3, 32.7], [-7.8, 33.4], [7.8, 33.4], [23.3, 32.7], [39, 31.2], [47, 30.3]]), feet: [-47, 47] },
  { nodes: lift([[57, 29.4], [64, 29.2], [79, 28.8], [94, 28.5], [109, 28.1], [125, 27.3]]), feet: [57, 131] },
]

/** A lift tower: two lattice legs, a pierced band and an arch between them over the road, and the stepped machinery house. */
function tower(k: Kit, s: number) {
  const yc = s * TY, det = k.detail, HY = 4, HX = 17.8, IN = 12.5
  const LEVELS = [20.6, 26.6, 32.7, 38.8, 44.9, 51, 57].map(nav)
  for (const e of [-1, 1]) {
    const x0 = e * IN, x1 = e * HX
    // The solid foot, the four corner posts, and the lattice between them on every face.
    solid(k.steel, chamferedRect(Math.min(x0, x1) - 0.4, Math.max(x0, x1) + 0.4, yc - HY - 0.4, yc + HY + 0.4, 0.3).map(([x, y]) => [x, y, nav(16)] as V3),
      chamferedRect(Math.min(x0, x1) - 0.4, Math.max(x0, x1) + 0.4, yc - HY - 0.4, yc + HY + 0.4, 0.3).map(([x, y]) => [x, y, nav(20.6)] as V3))
    for (const x of [x0, x1]) for (const y of [yc - HY, yc + HY]) block(k.steel, x, y, nav(20.6), nav(57), 0.5, 0.5, 0.5, 0.5, [1, 0], { top: false })
    for (let i = 0; i + 1 < LEVELS.length; i++) {
      const [a, b] = [LEVELS[i], LEVELS[i + 1]], w = det ? 0.5 : 0.75
      for (const y of [yc - HY, yc + HY]) {
        bar(k, k.steel, [x0, y, a], [x1, y, b], w, [0, 1, 0]); bar(k, k.steel, [x1, y, a], [x0, y, b], w, [0, 1, 0])
        bar(k, k.steel, [x0, y, b], [x1, y, b], w * 0.9, [0, 1, 0])
        if (det) poly(k.steel, [[(x0 + x1) / 2 - 0.9, y + Math.sign(y - yc) * 0.27, (a + b) / 2], [(x0 + x1) / 2, y + Math.sign(y - yc) * 0.27, (a + b) / 2 - 0.9], [(x0 + x1) / 2 + 0.9, y + Math.sign(y - yc) * 0.27, (a + b) / 2], [(x0 + x1) / 2, y + Math.sign(y - yc) * 0.27, (a + b) / 2 + 0.9]], [0, y - yc, 0])
      }
      for (const x of det ? [x0, x1] : [x1]) {
        bar(k, k.steel, [x, yc - HY, a], [x, yc + HY, b], w, [1, 0, 0]); bar(k, k.steel, [x, yc + HY, a], [x, yc - HY, b], w, [1, 0, 0])
        bar(k, k.steel, [x, yc - HY, b], [x, yc + HY, b], w * 0.9, [1, 0, 0])
      }
    }
  }
  // Between the legs: the band of crosses, and the arch hung under it with its struts.
  const z0 = nav(50.6), z1 = nav(57), R = IN - 0.4, spring = nav(37.6), n = det ? 16 : 8
  for (const y of [yc - HY, yc + HY]) {
    const N: V3 = [0, 1, 0], m = 6, step = (2 * IN) / m
    for (const z of [z0, z1 - 0.4]) bar(k, k.steel, [-IN, y, z], [IN, y, z], det ? 0.8 : 1.1, N)
    for (let i = 0; i < m; i++) {
      const [a, b] = [-IN + i * step, -IN + (i + 1) * step]
      if (i) bar(k, k.steel, [a, y, z0], [a, y, z1], det ? 0.5 : 0.7, N)
      bar(k, k.steel, [a, y, z0], [b, y, z1], det ? 0.55 : 0.75, N); bar(k, k.steel, [b, y, z0], [a, y, z1], det ? 0.55 : 0.75, N)
    }
    const arc = (r: number, t: number): V3 => [-r * Math.cos(t), y, spring + r * Math.sin(t)], T = det ? 0.35 : 0
    for (let i = 0; i < n; i++) {
      const [t0, t1] = [(Math.PI * i) / n, (Math.PI * (i + 1)) / n], q = [arc(R, t0), arc(R, t1), arc(R - 1.25, t1), arc(R - 1.25, t0)]
      if (det) solid(k.steel, q.map((v) => add(v, [0, -T, 0])), q.map((v) => add(v, [0, T, 0])), [true, true], [1, 3]); else poly(k.steel, q, N)
    }
    for (const t of [0.2, 0.36]) for (const e of [t, 1 - t]) { const a = arc(R, Math.PI * e); if (t < 0.3) bar(k, k.steel, a, [Math.sign(a[0]) * IN, y, a[2] + 2.6], det ? 0.45 : 0.7, N); else bar(k, k.steel, a, [a[0] * 1.25, y, z0], det ? 0.45 : 0.7, N) }
  }
  if (det) for (const f of [0.15, 0.3, 0.5, 0.7, 0.85]) { const t = Math.PI * f; beam(k.steel, [-(R - 0.6) * Math.cos(t), yc - HY, spring + (R - 0.6) * Math.sin(t)], [-(R - 0.6) * Math.cos(t), yc + HY, spring + (R - 0.6) * Math.sin(t)], 0.45, 0.45, [0, 0, 1]) }
  // The counterweight, up in the head while the span is down.
  solid(k.shade, chamferedRect(-11.6, 11.6, yc - 2.7, yc + 2.7, 0.2).map(([x, y]) => [x, y, nav(51.4)] as V3), chamferedRect(-11.6, 11.6, yc - 2.7, yc + 2.7, 0.2).map(([x, y]) => [x, y, nav(57)] as V3), [true, false])
  // The machinery house, in steps.
  const tier = (x0: number, x1: number, hy: number, a: number, b: number, under = false) => {
    const r = (z: number, c = 0): V3[] => chamferedRect(x0 + c, x1 - c, yc - hy + c, yc + hy - c, 0.35).map(([x, y]) => [x, y, nav(z)] as V3)
    solid(k.steel, r(a), r(b - 0.3), [under, false]); solid(k.steel, r(b - 0.3), r(b, 0.25), [false, true])
  }
  tier(-18.4, 18.4, 4.6, 57, 59.6, true)
  tier(-17.8, 17.8, 4.2, 59.6, 63.8)
  for (const e of [-1, 1]) {
    tier(Math.min(e * 4, e * 13), Math.max(e * 4, e * 13), 4.2, 63.8, 67.2)
    // The rounded hoods over the sheaves, on the river side, and the ropes that drop from them to the span.
    const river = -s, seg = det ? 8 : 4, prof: [number, number][] = [[4.1, 57.4], [6.2, 57.4], ...Array.from({ length: seg + 1 }, (_, i) => { const t = (i / seg) * (Math.PI / 2); return [4.1 + 2.1 * Math.cos(t), 61.6 + 3.8 * Math.sin(t)] as [number, number] })]
    const ring = (x: number) => prof.map(([d, z]) => [x, yc + river * d, nav(z)] as V3)
    const [a, b] = [e * 5, e * 11.6], A = ring(a), B = ring(b)
    poly(k.steel, A, [-e, 0, 0]); poly(k.steel, B, [e, 0, 0])
    for (let i = 1; i + 1 < prof.length; i++) { const d: V3 = [0, river * (prof[i][0] + prof[i + 1][0] - 8.2) / 2, (prof[i][1] + prof[i + 1][1]) / 2 - 60]; poly(k.steel, [A[i], A[i + 1], B[i + 1], B[i]], d) }
    poly(k.shade, [A[0], A[1], B[1], B[0]], [0, 0, -1])
    for (const x of det ? [6, 7.2, 9.4, 10.6] : [6.6, 10]) rod(k.shade, [e * x, yc + river * 5.4, nav(30.6)], [e * x, yc + river * 5.4, nav(57.5)], det ? 0.2 : 0.3, 3)
    // Portholes, two a side and four over the road.
    const hole = (c: V3, u: V3, d: V3) => { const g = det ? 12 : 6; poly(k.shade, Array.from({ length: g }, (_, i) => { const t = (2 * Math.PI * i) / g; return add(add(c, mul(d, 0.05)), add(mul(u, 0.75 * Math.cos(t)), [0, 0, 0.75 * Math.sin(t)])) }), d) }
    for (const d of [-1, 1]) for (const x of [1.6, 15.4]) hole([e * x, yc + d * 4.2, nav(61.9)], [1, 0, 0], [0, d, 0])
    for (const y of [-2.4, 0, 2.4]) hole([e * 17.8, yc + y, nav(61.9)], [0, 1, 0], [e, 0, 0])
    if (det) {
      // The ribs on the house, and the railings on its roofs.
      for (const d of [-1, 1]) for (const x of [5.2, 6.4, 7.6, 8.8, 10, 11.2, 12.4]) if (d === s) strip(k.shade, [e * x, yc + d * 4.24, nav(59.8)], [e * x, yc + d * 4.24, nav(66.6)], 0.16, [0, 1, 0])
      for (const [a0, a1, z] of [[4.2, 12.8, 67.2], [13.2, 17.6, 63.8]]) for (const d of [-1, 1]) {
        strip(k.steel, [e * a0, yc + d * 4, nav(z + 1)], [e * a1, yc + d * 4, nav(z + 1)], 0.12, [0, 1, 0])
        for (const x of stations(a0, a1, 1.5)) strip(k.steel, [e * x, yc + d * 4, nav(z)], [e * x, yc + d * 4, nav(z + 1)], 0.1, [0, 1, 0])
      }
    }
    // The pier under the leg, its buttresses, and the narrower one beside it under the trusses.
    const st = k.stone, r = (x0: number, x1: number, hy: number, z: number, c = 1.2): V3[] => chamferedRect(Math.min(e * x0, e * x1), Math.max(e * x0, e * x1), yc - hy, yc + hy, c).map(([x, y]) => [x, y, z] as V3)
    solid(st, r(11.6, 21, 6.4, 0), r(11.6, 21, 6.4, nav(3.4)), [false, true])
    solid(st, r(12.4, 20.4, 5.8, nav(3.4)), r(12.6, 19.4, 5.2, nav(15.4)), [false, false])
    solid(st, r(12.6, 19.4, 5.2, nav(15.4)), r(12.9, 19, 4.9, nav(16)), [false, true])
    for (const d of [-1, 1]) block(st, e * 11.4, yc + d * 3.3, 0, nav(16.4), 1.7, 1.9, 1.5, 1.7, [1, 0], { cut: 0.5 })
    if (det) for (const d of [-1, 1]) {
      const w = (u: number, z: number): V3 => [e * 15.6 + u, yc + d * (5.62 - (z - 7.5) * 0.045), nav(z)], arc = Array.from({ length: 7 }, (_, i) => { const t = (Math.PI * i) / 6; return w(0.85 * Math.cos(t), 11.4 + 0.85 * Math.sin(t)) })
      poly(k.shade, [w(-0.85, 7.6), w(0.85, 7.6), ...arc], [0, d, 0])
    }
    // The timber fender, pointed up and down the river.
    const f = (z: number): V3[] => ([[21, -6.6], [27, -5.4], [35, -1.2], [35, 1.2], [27, 5.4], [21, 6.6]] as [number, number][]).map(([x, y]) => [e * x, yc + y, z] as V3)
    solid(k.shade, f(0), f(nav(1.4)), [false, true])
  }
  solid(k.stone, chamferedRect(-11.8, 11.8, yc - 6, yc + 6, 0.2).map(([x, y]) => [x, y, 0] as V3), chamferedRect(-11.8, 11.8, yc - 6, yc + 6, 0.2).map(([x, y]) => [x, y, nav(1.7)] as V3), [false, true])
}

/** The pier where a side span ends on the bank: a pylon outside each truss, and a column under it. */
function endPier(k: Kit, y: number, top: number) {
  for (const e of [-1, 1]) {
    block(k.stone, e * 15.6, y, 0, top, 1.7, 2.2, 1.45, 1.95, [1, 0], { cut: k.detail ? 0.4 : 0 })
    block(k.stone, e * 11.8, y, 0, road(y) - 2.2, 2.1, 1.9, 2, 1.8, [1, 0], { cut: k.detail ? 0.4 : 0 })
  }
  for (const x of [-4, 4]) block(k.stone, x, y, 0, road(y) - 2.2, 1.2, 1.4)
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = newKit(detail)
  for (const { nodes, feet } of SPANS) { throughTruss(k, X, nodes, feet, road); floor(k, 11.4, feet[0], feet[1], road, 7.8) }
  for (const s of [-1, 1]) tower(k, s)
  floor(k, 11.4, -57, -47, road, 5); floor(k, 11.4, 47, 57, road, 5)
  for (const [a, b] of [[-104, -57], [-47, 47], [57, 132]]) sideWalks(k, 12.65, 14.9, a, b, road, -0.14, 4)
  for (const s of [-1, 1]) for (const e of [-1, 1]) {
    // At a tower the walk steps out round the leg on a balcony.
    const w = road(s * TY) - 0.14, at = (x: number, d: number, z: number): V3 => [e * x, s * TY + d, w + z]
    for (const [x0, x1, d0, d1] of [[12.65, 20.4, -6.6, -4.7], [12.65, 20.4, 4.7, 6.6], [18.4, 20.4, -4.7, 4.7]]) solid(k.steel, [at(x0, d0, -0.8), at(x1, d0, -0.8), at(x1, d1, -0.8), at(x0, d1, -0.8)], [at(x0, d0, 0), at(x1, d0, 0), at(x1, d1, 0), at(x0, d1, 0)])
    strip(k.steel, at(20.4, -6.6, 1.1), at(20.4, 6.6, 1.1), 0.18, [1, 0, 0])
    for (const d of [-6.6, 6.6]) strip(k.steel, at(14.9, d, 1.1), at(20.4, d, 1.1), 0.18, [0, 1, 0])
    if (detail) for (const d of stations(-6.6, 6.6, 2.2)) strip(k.steel, at(20.4, d, 0), at(20.4, d, 1.1), 0.14, [1, 0, 0])
  }
  endPier(k, -105, road(-105) + 2.2)
  endPier(k, 132, road(132) + 2.4)
  await save('nyc-triborough-bridge-harlem-river', 'Triborough Bridge, Harlem River lift bridge', k, {
    frame: 'Y up, -Z north, +X east, metres; origin midway between the lift towers, at the level of the river', bearing: 119.12, elevation: 0,
  })
}
