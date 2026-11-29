/**
 * Ontario Place Pods, Toronto (1971, Eberhard Zeidler with Craig, Zeidler
 * and Strong) — original procedural geometry, CC0-1.0.
 * bun generators/tor-ontario-place-pods.ts
 *
 * One model: the five pods are linked above the water by enclosed bridges
 * and by the access bridge, so they are one structure.
 *
 * Frame: x east, y north, z up, metres; origin at the anchor on the water;
 * bearing 0 (the pods sit turned about 37 degrees, as OSM draws them).
 * Anchor = area centroid of OSM way/149476928 (the outline of the pods and
 * the access bridge): -79.4179448, 43.6285432.
 *
 * Identity (from the photos):
 *  1. Five square pods with notched corners, held high over the water on a
 *     steel truss deck and a cluster of four columns.
 *  2. A twin-post mast on each pod's roof with cable stays to its corners.
 *  3. Walls mostly glass: two deep window bands wrapping every face in
 *     white-framed bays, white trim between (o1).
 *  4. The enclosed truss bridges between the pods and the long access
 *     bridge on columns.
 *
 * Plan: OSM, as given: pods way/1553285104 (Pod 1), 1553285103 (Pod 2),
 * 1553285106 (Pod 3), 1553285109 (Pod 4), 1553285110 (Pod 5); links
 * way/1553285105, 1553285107, 1553285108, 1553285111; access bridge
 * way/888802172 (min_height 6, 2 levels) and its north landing
 * way/1524024368 (2 levels); columns way/888735825-844
 * (four under each pod's centre, height 32 = column and mast).
 * Heights:
 *  - OSM: pods are levels 3-5 (building:min_level 3) and the columns 32 m:
 *    truss deck 7.5-10.5 m over the water, pod walls 10.5-21.5 (three
 *    storeys, 11 m as measured in o2 at 6.4 px/m), mast tops 32. The
 *    underside then stands about a pod's height over the water, as o1
 *    shows; o2's own scale gave a lower deck (5.5-8.5), not used.
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    one oblique-aerial polygon over the whole complex, average 18.4 m;
 *    consistent with the 19.5 m roofs.
 *  - access bridge 6-11.5 m (OSM min_height 6, two levels); its columns
 *    every 25 m or so (estimated; OSM maps none).
 *  - ground: Mapterhorn z15 0.4-0.6 m over the lagoon (lake level);
 *    elevation 0.
 *
 * Colours: walls white (a cool white, o2); steel deck, posts and bracing
 * a light grey; glazing the palette's window slate; the roofs white (o2, o3).
 * Night: the glazing glows (lit event space).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  o1 "OntarioPlacePods.JPG", Raysonho @ Open Grid Scheduler / Grid Engine,
 *     CC0 — two glazed pods and the link bridges from the lagoon.
 *     https://commons.wikimedia.org/wiki/File:OntarioPlacePods.JPG
 *  o2 "OntarioPlacePods3.jpg", Raysonho @ Open Grid Scheduler / Grid Engine,
 *     CC0 — the pods in a row from the marina, masts and stays.
 *     https://commons.wikimedia.org/wiki/File:OntarioPlacePods3.jpg
 *  o3 "Ontario Place.jpg", Maksim Sokolov (maxergon.com), CC BY-SA 4.0 —
 *     a pod and its mast beside the Cinesphere.
 *     https://commons.wikimedia.org/wiki/File:Ontario_Place.jpg
 * No look-only sources. No commercial imagery.
 *
 * Doubts: o2 shows some faces as white panels with diagonal bracing; all
 * pods are drawn glazed as o1 shows them; the external stair
 * towers, railings and the trusses' web are left out; the access bridge's
 * columns are estimated.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { capPoly, ccw, column, prism, save, wall, type XY } from './atl-flatiron-building'
import { onWall, rectShape } from './atl-tech-tower'

const white = new Part(), steel = new Part(), win = new Part()

const PODS: { ring: XY[]; c: XY; glazed?: boolean }[] = [
  { ring: [[-24.82, 32.31], [-36.63, 12.42], [-35.79, 8.76], [-16.62, -2.72], [-12.50, -1.75], [-1.57, 16.42], [2.37, 17.46], [1.24, 21.26], [-2.54, 20.25], [-20.71, 33.22]], c: [-18.5, 15.0], glazed: true },
  { ring: [[-68.15, 25.29], [-67.24, 21.56], [-78.46, 2.81], [-82.30, 1.94], [-81.48, -1.64], [-77.51, -0.65], [-59.16, -12.69], [-57.99, -16.21], [-54.31, -15.18], [-55.13, -11.85], [-43.93, 6.92], [-44.77, 10.57], [-62.98, 22.34], [-64.10, 26.22]], c: [-61.6, 5.0], glazed: true },
  { ring: [[-15.30, -9.20], [-11.19, -8.23], [6.64, -20.62], [7.57, -24.64], [-3.24, -43.18], [-2.40, -46.80], [-6.54, -47.68], [-7.37, -44.11], [-26.81, -32.52], [-30.75, -33.06], [-31.20, -31.21], [-31.66, -29.43], [-27.86, -28.55]], c: [-9.6, -25.8], glazed: false },
  { ring: [[13.99, -18.96], [14.91, -22.99], [33.92, -34.55], [34.75, -38.36], [36.56, -37.86], [38.73, -37.33], [37.82, -33.58], [49.11, -15.10], [48.24, -11.09], [29.77, 0.81], [28.77, 4.23], [25.13, 3.25], [25.91, -0.09]], c: [31.2, -16.0], glazed: false },
  { ring: [[67.36, 12.85], [71.01, 13.56], [71.83, 10.10], [90.39, -1.77], [94.07, -1.13], [94.61, -2.91], [95.09, -4.83], [91.41, -5.58], [79.48, -24.42], [80.32, -28.20], [78.24, -28.51], [76.38, -28.92], [75.64, -25.27], [56.28, -13.56], [55.40, -9.55], [68.07, 9.46]], c: [73.7, -7.6], glazed: false },
]
const LINKS: XY[][] = [
  [[-36.63, 12.42], [-35.79, 8.76], [-43.93, 6.92], [-44.77, 10.57]],
  [[-12.50, -1.75], [-11.19, -8.23], [-15.30, -9.20], [-16.62, -2.72]],
  [[6.64, -20.62], [7.57, -24.64], [14.91, -22.99], [13.99, -18.96]],
  [[55.40, -9.55], [56.28, -13.56], [49.11, -15.10], [48.24, -11.09]],
]
const BRIDGE: XY[] = [[1.93, -79.15], [6.06, -78.21], [-2.40, -46.80], [-3.24, -43.18], [-11.19, -8.23], [-12.50, -1.75], [-20.71, 33.22], [-41.36, 127.50], [-42.48, 132.33], [-46.56, 131.40], [-45.49, 126.77], [-45.43, 126.48], [-24.82, 32.31], [-16.62, -2.72], [-15.30, -9.20], [-7.37, -44.11], [-6.54, -47.68]]

const DECK0 = 7.5, DECK1 = 10.5, TOP = 21.5, MAST = 32

for (const { ring: r0, c } of PODS) {
  const ring = ccw(r0)
  // the truss deck under the pod, a little inside its walls
  const deck = ring.map(([x, y]) => [c[0] + (x - c[0]) * 0.9, c[1] + (y - c[1]) * 0.9] as XY)
  prism(steel, deck, DECK0, DECK1, null, 0)
  capPoly(steel, deck, DECK0, false)
  // the walls, a parapet band and the roof
  prism(white, ring, DECK1, TOP, white, 0.3)
  capPoly(white, ring, DECK1, false)
  // the four columns under the centre
  for (const [dx, dy] of [[-1.8, -1.8], [1.8, -1.8], [1.8, 1.8], [-1.8, 1.8]]) column(steel, [c[0] + dx, c[1] + dy], 0.6, 0, DECK0, 10)
  // facades: every long face
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 2.5) continue
    // two deep window bands wrapping every face, white-framed in bays (o1)
    const n = Math.max(1, Math.round(L / 5)), w = (L - 0.6) / n
    for (const [z0, z1] of [[DECK1 + 0.9, DECK1 + 4.7], [DECK1 + 5.7, TOP - 1.1]]) {
      for (let k = 0; k < n; k++) onWall(win, a, b, rectShape(0.3 + k * w + 0.17, 0.3 + (k + 1) * w - 0.17, z0, z1), 0.05)
    }
  }
  // the twin-post mast and its stays to the four outer corners
  for (const [dx, dy] of [[-1.8, -1.8], [1.8, -1.8], [1.8, 1.8], [-1.8, 1.8]]) column(white, [c[0] + dx, c[1] + dy], 0.45, TOP, MAST, 8)
  for (const z of [26.5, MAST - 1.2]) prism(white, [[c[0] - 2.4, c[1] - 2.4], [c[0] + 2.4, c[1] - 2.4], [c[0] + 2.4, c[1] + 2.4], [c[0] - 2.4, c[1] + 2.4]], z, z + 0.9, white, 0.15)
  const far = [...ring].sort((p, q) => Math.hypot(q[0] - c[0], q[1] - c[1]) - Math.hypot(p[0] - c[0], p[1] - c[1]))
  const corners: XY[] = []
  for (const p of far) if (corners.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 15)) corners.push(p)
  for (const p of corners.slice(0, 4)) {
    const top: V3 = [c[0] + Math.sign(p[0] - c[0]) * 1.8, c[1] + Math.sign(p[1] - c[1]) * 1.8, MAST - 1.5]
    const foot: V3 = [c[0] + (p[0] - c[0]) * 0.92, c[1] + (p[1] - c[1]) * 0.92, TOP]
    const d: V3 = [foot[0] - top[0], foot[1] - top[1], 0], l = Math.hypot(d[0], d[1]) || 1, s: V3 = [-d[1] / l * 0.2, d[0] / l * 0.2, 0]
    const q = (v: V3, k: number): V3 => [v[0] + s[0] * k, v[1] + s[1] * k, v[2]]
    const up: V3 = [0, 0, 0.2]
    steel.sweep([[q(top, -1), q(top, 1), [q(top, 1)[0], q(top, 1)[1], top[2] + 0.4], [q(top, -1)[0], q(top, -1)[1], top[2] + 0.4]], [q(foot, -1), q(foot, 1), [q(foot, 1)[0], q(foot, 1)[1], foot[2] + 0.4], [q(foot, -1)[0], q(foot, -1)[1], foot[2] + 0.4]]])
    void up
  }
}

// ── Enclosed links between the pods ──
for (const r of LINKS) {
  const ring = ccw(r)
  prism(steel, ring, DECK1, 15.5, white, 0.2)
  capPoly(steel, ring, DECK1, false)
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L > 6) onWall(win, a, b, rectShape(0.3, L - 0.3, DECK1 + 1.3, 14.5), 0.05)
  }
}

// ── The access bridge on columns ──
{
  const ring = ccw(BRIDGE)
  wall(steel, ring, 6, 11.5)
  capPoly(steel, ring, 6, false)
  capPoly(white, ring, 11.5, true)
  // its window band, on the long faces outside the pods
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 25) continue
    onWall(win, a, b, rectShape(0.5, L - 0.5, 7.6, 10.4), 0.05)
  }
  const legs: [XY, XY][] = [[[4.0, -78.7], [-4.8, -45.4]], [[-22.8, 32.8], [-43.9, 129.3]]]
  for (const [p, q] of legs) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 25)
    for (let k = 0; k <= n; k++) {
      const t = (k + (p[1] > 0 ? 0.3 : 0)) / n
      if (t > 1) continue
      const x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t
      column(steel, [x, y], 0.55, 0, 6, 10)
    }
  }
}

await save('tor-ontario-place-pods', 'Ontario Place Pods', [
  { part: white, material: finish('pods-white', 0xf2f2ef) },
  { part: steel, material: finish('pods-steel', 0xc4c9cd) },
  { part: win, material: PALETTE.window },
], { anchor: [43.6285432, -79.4179448], bearing: 0 }, 6500)
