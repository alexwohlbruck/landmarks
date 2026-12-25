/**
 * Leuchtturm Warnemünde, Seepromenade, Rostock-Warnemünde: original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/rostock-leuchtturm-warnemuende.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-leuchtturm-warnemuende.glb, the low model;
 * - models/rostock-leuchtturm-warnemuende.detail.glb: the green brick bands
 *   at twice the density, the two galleries' red sandstone brackets one by
 *   one, the iron railings as rails on posts, the base frieze's dark
 *   lozenges, the lantern's glazing bars, the weathervane, the windows'
 *   brick arches and the plaque's frame.
 *
 * Frame: x east, y north, z up, metres; bearing 0 (the tower is round).
 * Anchor lng 12.085822, lat 54.181417, the centroid of OSM way/34329207.
 *
 * One structure: the lighthouse of 1897-98, a tapering round brick tower
 * faced with white glazed brick, with dark green glazed bands on the base
 * and the lower shaft, a white frieze over the base, two galleries on red
 * sandstone brackets with iron railings, a lantern and a green copper dome
 * with a ball and weathervane. The Teepott 30 m to the north-north-west is
 * its own model (rostock-teepott).
 *
 * Identity, in order: the slender white shaft in two stages, the lower one
 * banded green; the two bracketed galleries with railings, the lower one
 * wider; the lantern and its green dome; the wider base under its white
 * frieze; the small arched stair windows; the 1897-1898 plaque.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34329207, man_made=
 *    lighthouse, height 30.13 m, building:material brick, wikidata
 *    Q1697562, and its building:parts 204906872 (base, to 4 m), 204906871
 *    (shaft, 4-15 m), 204906870 (gallery, 14.5-15 m), 204906873 (upper
 *    shaft, 15-25 m), 204906868 (dome, 25-30 m, roof colour #89C9B7). The
 *    parts' radii (3.3, 3.05, 3.75, 2.8 m) are 15-20 % wider than the photos
 *    and the orthophoto show; the photos are followed.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): the top 31.5 m over the
 *    flat promenade (the 1 m cell holds the dome and vane), the tower
 *    standing about 1 m north of the OSM outline, as elsewhere in this batch.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the lower gallery 6 m
 *    across, the green dome.
 *  - Photos (Wikimedia Commons), all daylight:
 *    An-d, "Leuchtturm Warnemünde 2012.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Leuchtturm_Warnem%C3%BCnde_2012.jpg
 *      (from the south-south-west, the whole tower square on: used to scale
 *      every stage, 18.4 px/m from the 31.1 m to the vane);
 *    Bahnfrend, "Warnemünde Leuchtturm, 2019 (03).jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Leuchtturm,_2019_(03).jpg
 *      (south-south-west, closer: the bands, the frieze, the plaque);
 *    Oberlausitzerin64, "Leuchtturm Warnemünde 1.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Leuchtturm_Warnem%C3%BCnde_1.jpg
 *      (from the Teepott side, north-north-east: the other stair windows);
 *    Harald Hoyer, "Leuchtturm Warnemünde (4002631750).jpg", CC BY-SA 2.0,
 *      https://commons.wikimedia.org/wiki/File:Leuchtturm_Warnem%C3%BCnde_(4002631750).jpg
 *      (the base: its taper, the frieze's pattern, the band spacing);
 *    Geoprofi Lars, "2011-07-05 Warnemünde 20.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:2011-07-05_Warnem%C3%BCnde_20.jpg
 *      (the upper shaft, the upper gallery, the lantern and dome);
 *    Oberlausitzerin64, "Leuchtturm Warnemünde 2.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Leuchtturm_Warnem%C3%BCnde_2.jpg
 *      (the lower gallery's brackets from below);
 *    Oberlausitzerin64, "Leuchtturm Warnemünde 3.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Leuchtturm_Warnem%C3%BCnde_3.jpg
 *      (the plaque, 1897-1898, in its brick arch).
 *  - Published: de.wikipedia.org/wiki/Leuchtturm_Warnemünde: built 1897-98,
 *    brick faced with white glazed brick, green glazed bands below the first
 *    gallery, the galleries' brackets of red sandstone; 36.90 m from mean sea
 *    level to the top, "knapp 31 m" over the ground; the light 34.25 m over
 *    mean sea level (28.4 m over the ground).
 *
 * Heights over the promenade, from the photos scaled to the published top:
 *  base 0-4.3 m (radius 2.95 to 2.85); frieze 4.3-5.3 (3.0); lower shaft
 *  5.3-12.6 (2.5 to 2.25); lower brackets 12.6-14.35, deck 14.35-14.6
 *  (3.2); upper shaft to 23.0 (1.85 to 1.65); upper brackets 23.0-24.4, deck
 *  24.4-24.65 (2.45); lantern 24.65-27.65 (glazing 1.36, glazed on the seaward half only); dome to
 *  29.1 (1.55 at its foot), ball 29.5, vane to 31.1. The bands: about every 0.45 m on the
 *  real tower, drawn every 1.0 m (low) and 0.55 m (detail) so they read
 *  without shimmering. Estimated: which faces carry the stair windows where
 *  no photo shows them square on.
 *
 * Colours: the shaft's aged white glazed brick reads warm cream in sunlit
 * photos (#e3d6b8); the frieze and the lantern are whiter. The green glazed
 * bands and the iron share one dark green-charcoal material.
 *
 * Doubts: no photo shows the east and west faces square on; the stair
 * windows there are left out. The door is not shown by any photo used and
 * is not drawn. No night photo was checked: the lantern glows (window); the
 * tower is not drawn floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }
type RZ = [number, number]
const D2R = Math.PI / 180

/** A smooth lathe through profile points (r, z), bottom to top, `n` around. Faces outward. */
function lathe(p: Part, prof: RZ[], n: number) {
  for (let i = 0; i + 1 < prof.length; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
    const dr = r1 - r0, dz = z1 - z0, l = Math.hypot(dr, dz) || 1
    const nr = dz / l, nz = -dr / l // outward normal in the profile plane
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * 2 * Math.PI, a1 = ((k + 1) / n) * 2 * Math.PI
      const P = (r: number, z: number, a: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
      const N = (a: number): V3 => [nr * Math.cos(a), nr * Math.sin(a), nz]
      if (r0 > 1e-6) p.tri(P(r0, z0, a0), P(r0, z0, a1), P(r1, z1, a1), undefined, undefined, undefined, [N(a0), N(a1), N(a1)])
      if (r1 > 1e-6) p.tri(P(r0, z0, a0), P(r1, z1, a1), P(r1, z1, a0), undefined, undefined, undefined, [N(a0), N(a1), N(a0)])
    }
  }
}

/** A tapering shaft z0..z1 (radius r0..r1) cut into bands: `band` thick every `period`, the rest plain. */
function banded(plain: Part, bands: Part, z0: number, z1: number, r0: number, r1: number, period: number, band: number, n: number, from = 0.3) {
  const r = (z: number) => r0 + ((r1 - r0) * (z - z0)) / (z1 - z0)
  let z = z0
  const cuts: [number, number, boolean][] = []
  for (let b = z0 + from; b < z1 - 0.05; b += period) {
    if (b > z) cuts.push([z, b, false])
    cuts.push([b, Math.min(b + band, z1), true])
    z = Math.min(b + band, z1)
  }
  if (z < z1) cuts.push([z, z1, false])
  for (const [a, b, isBand] of cuts) lathe(isBand ? bands : plain, [[r(a), a], [r(b), b]], n)
}

/** A flat panel on the tower facing azimuth az (compass), at radius r, given (s, z) outline. */
function onTower(p: Part, az: number, r: number, pts: [number, number][]) {
  const c: [number, number] = [Math.sin(az * D2R), Math.cos(az * D2R)], t: [number, number] = [c[1], -c[0]]
  const ring = pts.map(([s, z]) => [c[0] * r + t[0] * s, c[1] * r + t[1] * s, z] as V3)
  const n: V3 = [c[0], c[1], 0]
  for (let i = 1; i + 1 < ring.length; i++) p.tri(ring[0], ring[i], ring[i + 1], undefined, undefined, undefined, [n, n, n])
}
/** The same panel with a back, 5 mm behind it: a flat panel's ends stand off the round tower and show from the side. */
function onTower2(p: Part, az: number, r: number, pts: [number, number][]) {
  onTower(p, az, r, pts)
  onTower(p, az + 180, -(r - 0.005), pts.map(([s, z]) => [-s, z] as [number, number]).reverse())
}
/** The same panel as a plate, its edges closed back into the tower (`depth` deep). */
function onTowerPlate(p: Part, az: number, r: number, pts: [number, number][], depth = 0.2) {
  onTower(p, az, r, pts)
  const c = [Math.sin(az * D2R), Math.cos(az * D2R)], t = [c[1], -c[0]]
  const P = (d: number, [s, z]: [number, number]): V3 => [c[0] * d + t[0] * s, c[1] * d + t[1] * s, z]
  // the panel's front winds clockwise or counter-clockwise by its points: the edges follow it
  const turn = pts.reduce((q, a, i) => { const b = pts[(i + 1) % pts.length]; return q + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? 1 : -1
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (l < 1e-6) return
    const s = (turn * (b[1] - a[1])) / l, n: V3 = [t[0] * s, t[1] * s, (-turn * (b[0] - a[0])) / l]
    const q = [P(r, a), P(r - depth, a), P(r - depth, b), P(r, b)]
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 3]]) p.tri(q[i], q[j], q[k], undefined, undefined, undefined, [n, n, n])
  })
}
/** A round-headed opening outline, half-width w, sill z0, springing zs. */
function archPts(w: number, z0: number, zs: number, seg = 8): [number, number][] {
  const pts: [number, number][] = [[-w, z0], [w, z0]]
  for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI; pts.push([w * Math.cos(a), zs + w * Math.sin(a)]) }
  return pts
}
/** A box between two points' rings: a radial bracket at azimuth a (radians), r0..r1, with a sloped underside. */
function bracket(p: Part, a: number, rIn: number, rOut: number, zTop: number, zLow: number, zOutLow: number, w: number) {
  const c = [Math.cos(a), Math.sin(a)], t = [-Math.sin(a), Math.cos(a)]
  const P = (r: number, s: number, z: number): V3 => [c[0] * r + t[0] * s, c[1] * r + t[1] * s, z]
  const L = [P(rIn, -w, zLow), P(rOut, -w, zOutLow), P(rOut, -w, zTop), P(rIn, -w, zTop)]
  const R = [P(rIn, w, zLow), P(rOut, w, zOutLow), P(rOut, w, zTop), P(rIn, w, zTop)]
  const tn: V3 = [t[0], t[1], 0], cn: V3 = [c[0], c[1], 0]
  const f = (q: V3[], n: V3) => { for (let i = 1; i + 1 < q.length; i++) p.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, [n, n, n]) }
  f(L, [-tn[0], -tn[1], 0]); f(R, tn)
  f([L[1], R[1], R[2], L[2]], cn)
  f([R[0], L[0], L[3], R[3]], [-cn[0], -cn[1], 0]) // inner end
  f([L[3], L[2], R[2], R[3]], [0, 0, 1]) // top
  const dz = zOutLow - zLow, dr = rOut - rIn, l = Math.hypot(dz, dr)
  f([L[0], R[0], R[1], L[1]], [c[0] * dz / l, c[1] * dz / l, -dr / l])
}
/** A railing: posts and rails as thin rings/boxes, radius r, from z0 up h. */
function railing(p: Part, r: number, z0: number, h: number, posts: number, rails: number[], seg: number, w = 0.05) {
  for (const zr of rails) lathe(p, [[r - w, z0 + zr - w], [r + w, z0 + zr - w], [r + w, z0 + zr + w], [r - w, z0 + zr + w], [r - w, z0 + zr - w]], seg)
  for (let i = 0; i < posts; i++) {
    const a = (i / posts) * 2 * Math.PI
    bracket(p, a, r - w, r + w, z0 + h, z0, z0, w * 0.8)
  }
}

function build(detail: boolean): Layer[] {
  const brick = new Part(), white = new Part(), sand = new Part(), iron = new Part(), glass = new Part(), dome = new Part()
  // the green glazed bands and the iron share one dark material (six at most), green-charcoal
  const green = iron
  const N = detail ? 32 : 20
  const per = detail ? 0.55 : 1.0, bh = detail ? 0.14 : 0.24

  // ------------------------------------------------------------ base and frieze
  banded(brick, green, 0, 4.3, 2.95, 2.85, per, bh, N, 0.35)
  lathe(white, [[2.85, 4.3], [3.02, 4.3], [3.02, 4.45], [2.98, 4.45], [2.98, 5.15], [3.06, 5.15], [3.06, 5.3], [2.5, 5.3]], N)
  if (detail) {
    // the frieze's dark lozenges
    for (let i = 0; i < 28; i++) {
      const az = (i / 28) * 360
      onTower(iron, az, 3.04, [[0, 4.5], [0.2, 4.8], [0, 5.1], [-0.2, 4.8]])
    }
  } else lathe(green, [[2.98, 4.7], [3.04, 4.7], [3.04, 4.9], [2.98, 4.9]], N)

  // ------------------------------------------------------------ lower shaft
  banded(brick, green, 5.3, 12.3, 2.5, 2.27, per, bh, N)
  lathe(green, [[2.27, 12.3], [2.25, 12.6]], N) // the dark band under the brackets
  // gallery 1: brackets and deck
  const G1 = 14.35
  if (detail) {
    lathe(brick, [[2.25, 12.6], [2.22, G1]], N)
    for (let i = 0; i < 16; i++) bracket(sand, (i / 16) * 2 * Math.PI + 0.1, 2.15, 3.1, G1, 12.75, 14.0, 0.16)
    lathe(sand, [[2.22, 13.95], [3.12, 13.95], [3.12, G1]], N)
  } else {
    lathe(sand, [[2.25, 12.6], [2.6, 13.3], [3.12, 13.95], [3.12, G1]], N)
  }
  lathe(sand, [[3.12, G1], [3.22, G1], [3.22, G1 + 0.25], [1.85, G1 + 0.25]], N)
  railing(iron, 3.1, G1 + 0.25, 1.1, detail ? 32 : 12, detail ? [1.08, 0.55, 0.12] : [1.08], N)

  // ------------------------------------------------------------ upper shaft
  const U0 = G1 + 0.25, U1 = 23.0
  lathe(brick, [[1.85, U0], [1.65, U1]], N)
  const G2 = 24.4
  if (detail) {
    lathe(brick, [[1.65, U1], [1.62, G2]], N)
    lathe(green, [[1.64, U1 + 0.1], [1.71, U1 + 0.1], [1.71, U1 + 0.25], [1.64, U1 + 0.25]], N) // 6 cm proud of the brick
    for (let i = 0; i < 20; i++) bracket(sand, (i / 20) * 2 * Math.PI + 0.13, 1.55, 2.35, G2, U1 + 0.2, 24.05, 0.14)
    lathe(sand, [[1.62, 24.0], [2.37, 24.0], [2.37, G2]], N)
  } else {
    lathe(sand, [[1.65, U1], [1.65, U1 + 0.1], [1.9, 23.6], [2.37, 24.0], [2.37, G2]], N) // from the shaft's top, no gap
  }
  lathe(sand, [[2.37, G2], [2.47, G2], [2.47, G2 + 0.25], [1.45, G2 + 0.25]], N)
  railing(iron, 2.35, G2 + 0.25, 1.1, detail ? 24 : 10, detail ? [1.08, 0.55, 0.12] : [1.08], N)

  // ------------------------------------------------------------ lantern and dome
  const L0 = G2 + 0.25, LG0 = 25.3, LG1 = 27.5
  lathe(white, [[1.45, L0], [1.45, LG0], [1.3, LG0]], N) // with its top ring under the panes
  // 16 lantern panes: glazed toward the sea, over the light's arc (seen from compass
  // 242.6 round by north to 62.6), the landward half white panels (Geoprofi Lars)
  const hw = 1.36 * Math.tan(Math.PI / 16)
  for (let i = 0; i < 16; i++) {
    const az = (i + 0.5) * 22.5, seaward = az > 242.6 || az < 62.6
    onTower(seaward ? glass : white, az, 1.36, [[-hw, LG0], [hw, LG0], [hw, LG1], [-hw, LG1]])
  }
  // the lantern's bars (white), and the ring over the glazing
  for (let i = 0; i < 16; i += detail ? 1 : 2) bracket(white, (i / 16) * 2 * Math.PI, 1.3, 1.42, LG1, LG0, LG0, detail ? 0.05 : 0.08)
  if (detail) lathe(white, [[1.3, 26.35], [1.45, 26.35], [1.45, 26.45], [1.3, 26.45]], 16)
  lathe(white, [[1.36, LG1 - 0.05], [1.58, LG1 - 0.05], [1.58, LG1 + 0.15], [1.5, LG1 + 0.15]], N)
  const DOME: RZ[] = [[1.5, LG1 + 0.15], [1.55, 27.75], [1.45, 28.15], [1.15, 28.6], [0.7, 28.92], [0.25, 29.08], [0, 29.1]]
  lathe(dome, DOME, N)
  if (detail) {
    // the dome's ribs
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * 2 * Math.PI + Math.PI / 8
      for (let i = 0; i + 2 < DOME.length; i++) {
        const [r0, z0] = DOME[i], [r1, z1] = DOME[i + 1]
        bracket(dome, a, r0 - 0.02, r0 + 0.05, z0 + 0.02, z0, z0, 0.04)
        bracket(dome, a, r1 - 0.02, r1 + 0.05, z1 + 0.02, z0 + 0.02, z0 + 0.02, 0.04)
      }
    }
  }
  lathe(dome, [[0.12, 29.05], [0.09, 29.3]], 10)
  // the ball and the rod with its vane
  const ball: RZ[] = Array.from({ length: 7 }, (_, i) => { const t = -Math.PI / 2 + (i / 6) * Math.PI; return [0.24 * Math.cos(t), 29.52 + 0.24 * Math.sin(t)] as RZ })
  lathe(dome, ball, 10)
  lathe(iron, [[0.05, 29.7], [0.03, 31.1], [0, 31.12]], 6)
  // the vane: a flag on the rod
  onTower(iron, 90, 0.01, [[0.03, 30.35], [0.75, 30.45], [0.75, 30.75], [0.03, 30.85]])
  onTower(iron, 270, 0.01, [[-0.75, 30.45], [-0.03, 30.35], [-0.03, 30.85], [-0.75, 30.75]])
  if (detail) {
    // the cross arms of the compass under the vane
    for (const az of [0, 90]) {
      onTower(iron, az, 0.01, [[-0.45, 30.05], [0.45, 30.05], [0.45, 30.1], [-0.45, 30.1]])
      onTower(iron, az + 180, 0.01, [[-0.45, 30.05], [0.45, 30.05], [0.45, 30.1], [-0.45, 30.1]])
    }
  }

  // ------------------------------------------------------------ windows and plaque
  const rAt = (z: number) => (z < 4.3 ? 2.95 - (0.1 * z) / 4.3 : z < 12.6 ? 2.5 - (0.23 * (z - 5.3)) / 7.3 : z < U1 ? 1.85 - (0.2 * (z - U0)) / (U1 - U0) : 1.62)
  // [compass azimuth, sill]: south-south-west face (An-d), north-north-east face (Oberlausitzerin64)
  const wins: [number, number][] = [[200, 8.0], [200, 15.6], [200, 18.8], [200, 21.8], [355, 6.4], [45, 9.6], [10, 17.4]]
  for (const [az, z0] of wins) {
    const r = rAt(z0 + 0.6) + 0.06, w = z0 > 14 ? 0.32 : 0.38, zs = z0 + (z0 > 14 ? 0.75 : 0.85)
    onTowerPlate(iron, az, r, archPts(w, z0, zs))
    if (detail) {
      // the brick arch round the head (green on the banded shaft, white above)
      const ring = (z0 < 14 ? green : brick)
      const pts: [number, number][] = []
      for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI; pts.push([(w + 0.14) * Math.cos(a), zs + (w + 0.14) * Math.sin(a)]) }
      for (let i = 0; i < 8; i++) {
        const a0 = (i / 8) * Math.PI, a1 = ((i + 1) / 8) * Math.PI
        onTower2(ring, az, r + 0.01, [[w * Math.cos(a0), zs + w * Math.sin(a0)], [(w + 0.14) * Math.cos(a0), zs + (w + 0.14) * Math.sin(a0)], [(w + 0.14) * Math.cos(a1), zs + (w + 0.14) * Math.sin(a1)], [w * Math.cos(a1), zs + w * Math.sin(a1)]].reverse() as [number, number][])
      }
      onTowerPlate(sand, az, r + 0.02, [[-w - 0.08, z0 - 0.12], [w + 0.08, z0 - 0.12], [w + 0.08, z0], [-w - 0.08, z0]])
    }
  }
  // the plaque on the base, 1897-1898, in a green-brick round-headed frame (south-south-west)
  onTowerPlate(green, 200, 2.98, archPts(0.85, 1.35, 2.9))
  onTower2(iron, 200, 3.04, [[-0.62, 1.55], [0.62, 1.55], [0.62, 3.15], [-0.62, 3.15]])
  // the small cellar opening under it
  onTowerPlate(iron, 200, 3.01, archPts(0.3, 0.05, 0.35, 6))

  return [
    { part: brick, material: finish('leuchtturm-brick', 0xe3d6b8) },
    { part: white, material: finish('leuchtturm-white', 0xf3efe4) },
    { part: sand, material: finish('leuchtturm-sandstone', 0x9a6a58) },
    { part: iron, material: finish('leuchtturm-dark', 0x4c5853) },
    { part: glass, material: PALETTE.window },
    { part: dome, material: finish('leuchtturm-dome', 0x86b3a0) },
  ]
}

await saveLods('rostock-leuchtturm-warnemuende', 'Leuchtturm Warnemünde', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the promenade at the anchor',
  anchor: [54.181417, 12.085822],
  bearing: 0,
})
