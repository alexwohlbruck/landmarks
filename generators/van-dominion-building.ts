/**
 * Dominion Building, 207 West Hastings Street, Vancouver (1910; John Shaw
 * Helyer) — procedural, CC0-1.0.
 * bun generators/van-dominion-building.ts
 *
 * The 13-storey Second Empire / Beaux-Arts office block on its wedge-shaped
 * lot at Hastings and Cambie: the cream terracotta base of three storeys
 * with its arched openings, the red brick shaft with window panels, the
 * cream terracotta top storeys with round-headed windows, the cream cornice, and the tall bell-curved red mansard
 * with two rows of dormers (round-headed below, small above) and the
 * cresting round its flat top; the sharp prow at the Cambie corner; the low
 * annexes behind it.
 *
 * Frame: x east, y north, z up, metres (bearing 0). Origin at the area
 * centroid of the OSM outline way/264975353; z = 0 the lowest ground, at
 * the prow (Mapterhorn: the ground rises about 3–4 m to the north-west).
 *
 * Evidence
 *  - OSM: way/264975353 (building=commercial, 13 levels, Q650749, start 1910,
 *    architect J. S. Helyer) with parts way/363411857 (the main block, 45 m),
 *    way/363411858 (the low annex behind, 10 m) and the roof penthouse
 *    way/363411861. way/363411860 lies outside the Dominion outline, over
 *    the separate First Rogers Block (way/301836696), and is left to the map.
 *  - Heights: City of Vancouver building footprints 2009 (City 2009 lidar;
 *    Contains information licensed under the Open Government Licence –
 *    Vancouver), building 146774: the main roof's flat top 47.5 m over a
 *    base of 10.65 (top elevation 58.2), the central penthouse 49.4 over
 *    12.05 (top 61.5), the annexes 10.6 and 8.2. MEASURED. The mansard's
 *    foot at 38.5 and its profile ESTIMATED from photos 1–3 (the mansard is
 *    about two storeys and a half of the thirteen).
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "Dominion Building, Vancouver, southeast view 20240831 1.jpg", DXR,
 *       CC BY-SA 4.0: the prow and both street fronts.
 *    2. "Dominion Building Vancouver 06.JPG", Xicotencatl, CC BY-SA 4.0: the
 *       Cambie front from Victory Square: mansard, dormers, base arcade.
 *    3. "Dominion Building Vancouver 09.JPG", Xicotencatl, CC BY-SA 4.0: the
 *       north-west faces and the mansard's curve.
 *    4. "Dominion and Woodwards Buildings Vancouver.JPG", Xicotencatl, CC
 *       BY-SA 4.0.
 *  Elevation 0.
 *
 * Doubts: the light-well notch on the north-west face is drawn plain; the
 * window rhythm is simplified to grouped panels of three storeys; the
 * cresting is a low rail.
 *
 * Night: windows and dormers are `window`.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { prism } from './berlin-chancellery'
import { ccw, ringOffset, type XY } from './berlin-kit'
import { PALETTE, finish } from './palette'

const MAIN: XY[] = [[1.2, 14.2], [12.0, 4.2], [3.9, -25.1], [0.3, -25.6], [-18.7, -6.4], [-11.4, 1.2], [-9.0, -1.2], [-2.0, 5.9], [-4.4, 8.4], [-0.1, 12.8]]
const ANNEX_E: XY[] = [[-3.5, 30.0], [14.3, 12.5], [12.0, 4.2], [1.2, 14.2], [-8.7, 24.0]]
// The penthouse on the roof, way/363411861 (45–48 m in OSM; lidar 49.4).
const PENTHOUSE: XY[] = [[-2.5, -0.4], [1.5, -4.5], [-6.0, -12.4], [-10.1, -8.1]]

const brick = new Part(), cream = new Part(), mansard = new Part(), win = new Part(), roofP = new Part()
const BASE = 10.4, SHAFT = 30.8, CORN = 38.5, TOP = 47.5
const ring = ccw(MAIN)

/** Walls of the ring between z0 and z1 into p. */
const walls = (p: Part, r: XY[], z0: number, z1: number) => {
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]) }
}
walls(cream, ring, 0, BASE)
walls(brick, ring, BASE, SHAFT)
walls(cream, ring, SHAFT, CORN - 0.7)
{ const o = ringOffset(ring, 0.6); walls(cream, o, CORN - 0.7, CORN); for (let i = 0; i < ring.length; i++) { const j = (i + 1) % ring.length; cream.quad([ring[i][0], ring[i][1], CORN - 0.7], [ring[j][0], ring[j][1], CORN - 0.7], [o[j][0], o[j][1], CORN - 0.7], [o[i][0], o[i][1], CORN - 0.7]) } }
// Cream string courses on the shaft.
for (const z of [20.6]) { const o = ringOffset(ring, 0.12); walls(cream, o, z - 0.5, z) }

// The bell-curved mansard: rings inset as it rises, then the flat top.
const prof: [number, number][] = [[0.6, CORN], [0.2, CORN + 0.6], [-0.1, 41.5], [-0.6, 44.0], [-1.5, 46.0], [-2.6, 47.1]]
for (let k = 0; k + 1 < prof.length; k++) {
  const A = ringOffset(ring, prof[k][0]), B = ringOffset(ring, prof[k + 1][0])
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    mansard.quad([A[i][0], A[i][1], prof[k][1]], [A[j][0], A[j][1], prof[k][1]], [B[j][0], B[j][1], prof[k + 1][1]], [B[i][0], B[i][1], prof[k + 1][1]])
  }
}
prism(roofP, roofP, ringOffset(ring, -2.6), 47.1, TOP)
// Cresting: a low dark rail round the flat top, and the penthouse.
walls(brick, ringOffset(ring, -2.6), TOP, TOP + 0.7)
prism(brick, roofP, PENTHOUSE, TOP, 49.4)

// ---- Windows and dormers, per face ---------------------------------------------------------------
for (let i = 0; i < ring.length; i++) {
  const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 3.5) continue
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = uy, ny = -ux
  const P = (s: number, z: number, d = 0.05): V3 => [a[0] + ux * s + nx * d, a[1] + uy * s + ny * d, z]
  const n = Math.max(1, Math.round(L / 3.6)), w = L / n
  for (let k = 0; k < n; k++) {
    const s0 = k * w + 0.95, s1 = (k + 1) * w - 0.95, sm = (s0 + s1) / 2, r = (s1 - s0) / 2
    // The base arcade: round-headed openings two storeys high, a mezzanine above.
    const zs = 5.6, N = 6
    win.quad(P(s0, 0.8), P(s1, 0.8), P(s1, zs), P(s0, zs))
    for (let j = 0; j < N; j++) { const t0 = (Math.PI * j) / N, t1 = (Math.PI * (j + 1)) / N; win.tri(P(sm, zs), P(sm + r * Math.cos(t0), zs + r * Math.sin(t0)), P(sm + r * Math.cos(t1), zs + r * Math.sin(t1))) }
    win.quad(P(s0, 7.9), P(s1, 7.9), P(s1, 9.7), P(s0, 9.7))
    // The shaft: panels of three storeys between cream courses.
    for (const [z0, z1] of [[11.1, 19.8], [21.2, 29.8]]) win.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1))
    // The cream top storeys under the cornice: round-headed windows (photo 2).
    { const za = 34.4; win.quad(P(s0, 31.6), P(s1, 31.6), P(s1, za), P(s0, za)); for (let j = 0; j < N; j++) { const t0 = (Math.PI * j) / N, t1 = (Math.PI * (j + 1)) / N; win.tri(P(sm, za), P(sm + r * Math.cos(t0), za + r * Math.sin(t0)), P(sm + r * Math.cos(t1), za + r * Math.sin(t1))) } }
    // Dormers: round-headed in the mansard's lower curve, small square above.
    const d0 = 0.45, zd = 40.0, zh = 41.6, rd = 0.6
    win.quad(P(sm - rd, zd, d0), P(sm + rd, zd, d0), P(sm + rd, zh, d0), P(sm - rd, zh, d0))
    for (let j = 0; j < N; j++) { const t0 = (Math.PI * j) / N, t1 = (Math.PI * (j + 1)) / N; win.tri(P(sm, zh, d0), P(sm + rd * Math.cos(t0), zh + rd * Math.sin(t0), d0), P(sm + rd * Math.cos(t1), zh + rd * Math.sin(t1), d0)) }
    win.quad(P(sm - 0.5, 44.0, -0.45), P(sm + 0.5, 44.0, -0.45), P(sm + 0.5, 45.3, -0.9), P(sm - 0.5, 45.3, -0.9))
  }
}

// ---- The annexes ----------------------------------------------------------------------------------
prism(brick, roofP, ANNEX_E, 0, 10.6)

const parts = [
  { part: brick, material: finish('dominion-brick', 0xc27c6c) },
  { part: cream, material: finish('dominion-terracotta', 0xe8d7b4) },
  { part: mansard, material: finish('dominion-mansard', 0xc0766a) },
  { part: win, material: PALETTE.window },
  { part: roofP, material: PALETTE.roof },
]
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
const glb = writeGlb('Dominion Building', parts, { license: 'CC0-1.0', bearing: 0, elevation: 0 })
await Bun.write(new URL('../models/van-dominion-building.glb', import.meta.url), glb)
console.log(`van-dominion-building.glb: ${tris} triangles, ${glb.length} bytes`)
