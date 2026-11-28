/**
 * Fontana di Trevi and Palazzo Poli, Rome: procedural, CC0-1.0, no textures.
 *   bun generators/rome-trevi-fountain.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 340.5: the
 * model's x runs along the fountain's front (OSM edge at 70.5 degrees), -y
 * faces Piazza di Trevi (south-south-east). Origin: on the fountain's axis
 * (the front's middle) at the depth of Palazzo Poli's centroid,
 * 12.483191, 41.901185.
 *
 * Modelled (what the model covers): the whole of Palazzo Poli as OSM draws
 * it (way/131235596, the only building under the model), whose south front
 * is the fountain: Salvi's triumphal-arch centre standing 3 m forward, with
 * the great niche (half-cylinder and half-dome) and its archivolt, the four
 * giant Corinthian columns on pedestals, the broken-forward entablature, the
 * attic with its inscription panel and four statues, the balustrade and
 * Clement XII's arms (shield, tiara, two winged Fames); Oceanus on his shell
 * chariot in the niche, the restive and the placid sea-horses with their
 * tritons, Abundance and Salubrity in their niches with the relief panels
 * over them; the side wings with their giant pilasters, pedimented and
 * round-headed windows and attic windows; the main cornice and the attic
 * cornice round the palazzo; the scogliera of travertine rocks across the
 * front and into the basin, with the cascade's basin; the basin's rim
 * (way/25768135) and the east retaining wall (way/1003417119) as a low
 * curb. The palazzo's other fronts carry plain window panels; its roofs
 * are terracotta decks.
 *
 * Not modelled: the water (the map's: relation/13448560 is the fountain's
 * area), the piazza and its steps, fine sculpture, lettering.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: Palazzo Poli way/131235596
 *   (building=yes, no height), the fountain relation/13448560
 *   (amenity=fountain, Nicola Salvi and Giuseppe Pannini, 1735), its ways
 *   25768135, 1003417119 and 1003417121 (the front), the Oceano artwork
 *   node/6242722715 (on the axis, 3 m in front of the facade).
 * - Published (Wikipedia en/it "Trevi Fountain"/"Fontana di Trevi"): 26.3 m
 *   high, 49.15 m wide; built 1732-62 against Palazzo Poli's front;
 *   travertine with Carrara marble statues; Oceanus by Pietro Bracci.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Wilfredor, "Fontaine Trevi - Rome.jpg", CC0 (the front, square on:
 *     every height and position below, at 18.6 px/m over the 49.15 m front);
 *     https://commons.wikimedia.org/wiki/File:Fontaine_Trevi_-_Rome.jpg
 *   2 Diego Delso, "Fuente de Trevi, Roma, Italia, 2022-09-15, DD 02.jpg",
 *     CC BY-SA 4.0 (from the south-west: the centre's projection, the
 *     columns' depth, the rocks' spread, the west side);
 *     https://commons.wikimedia.org/wiki/File:Fuente_de_Trevi,_Roma,_Italia,_2022-09-15,_DD_02.jpg
 *   3 Livioandronico2013, "Panorama of Trevi fountain 2015.jpg", CC BY-SA
 *     4.0 (at night: the floodlit front and rocks).
 *     https://commons.wikimedia.org/wiki/File:Panorama_of_Trevi_fountain_2015.jpg
 * - Terrain: Mapterhorn z13 (the only zoom here) rises ~3.8 m from the west
 *   corner to the east one; the real piazza rises east too (the basin's east
 *   side is a retaining wall with steps up). The palazzo stands rigidly on
 *   the lowest ground (y = 0 at the west corner) and its east end sinks into
 *   the slope; the rocks and the rim are built to the drawn ground under
 *   each (the grid below), so they stand on it rather than in it.
 *   Elevation 0.
 *
 * Numbers
 * - From OSM: the palazzo's plan, the front's line and width (49.7 m), the
 *   basin's outline.
 * - Measured on photo 1: plinth 3.2; side pilasters at 14.9, 19.2 and 23.5
 *   m from the axis, capitals to 16.4; main cornice 18.4; side attic 20.3;
 *   the centre's columns at 5.0 and 10.4 m, ~2 m thick; the niche's arch
 *   3.55 m outer radius springing at 11.8 (crown 15.4); attic to 23.9 and
 *   balustrade to 25.1 (with the 1.2 m the basin floor lies below the piazza
 *   this is the published 26.3); the arms to 30.6; windows: main floor
 *   4.6-8.3, upper floor 11.2-14.7, attic 18.7-19.6.
 * - Estimated from photo 2: the centre's projection (3 m) and the columns'
 *   (1 m more); the rocks' spread (to ~11 m in front of the facade) and
 *   heights (0.8-4.4 m); the statues' sizes (Oceanus 5.8 m published).
 * - Invented: the palazzo's other fronts (no photo used; plain windows at
 *   4 m bays in three tiers), its roofs (low terracotta decks to 20.65, set back).
 *
 * Night: the fountain's front, its statues and rocks are floodlit (photo 3).
 */

// ---------------------------------------------------------------- data (OSM, model frame)

// Palazzo Poli, way/131235596, its front straightened onto the facade line.
const POLI: XY[] = [[-24.85, -14.4], [-24.8, -1.59], [-24.74, 8.48], [-24.72, 12.41], [-7.88, 12.29], [-7.9, 9.41], [-5.63, 9.4], [-5.71, -2.93], [1.75, -3.0], [1.86, 9.53], [1.88, 10.7], [7.77, 10.62], [8.14, 21.61], [18.91, 21.26], [21.99, 20.84], [19.13, 12.21], [27.86, 11.52], [27.31, 6.38], [25.37, 6.13], [24.85, -14.4]]
// each edge's outward normal, and the edges that get windows (not party walls, not the fountain's front)
const OUT: XY[] = [[-1.0, 0.004], [-1.0, 0.006], [-1.0, 0.005], [0.007, 1.0], [1.0, -0.007], [0.004, 1.0], [1.0, -0.006], [0.009, 1.0], [-1.0, 0.009], [-1.0, 0.017], [0.014, 1.0], [-0.999, 0.034], [0.032, 0.999], [0.135, 0.991], [0.949, -0.315], [0.079, 0.997], [0.994, -0.106], [0.128, -0.992], [1.0, -0.025], [-0.0, -1.0]]
const WINDOW_EDGES = new Set([0, 1, 6, 7, 8, 10, 11, 12, 16, 18])
// The basin's rim, way/25768135, and the east retaining wall, way/1003417119.
const RIM_WEST: XY[] = [[-22.14, -14.39], [-21.33, -18.99], [-20.68, -20.36], [-20.45, -20.99], [-20.04, -22.33], [-19.08, -35.06], [-18.93, -35.96], [-18.39, -37.43], [-17.94, -38.03], [-17.57, -38.53], [-16.48, -39.5], [-15.21, -40.39], [-13.85, -41.19], [-12.24, -41.93], [-10.7, -42.37], [-9.08, -42.64], [-5.67, -42.84], [1.82, -42.9], [8.95, -42.96], [13.1, -42.79], [14.8, -42.39], [16.41, -41.78], [17.42, -41.27], [18.33, -40.61], [18.91, -39.77]]
const RIM_EAST: XY[] = [[24.88, -14.38], [23.93, -21.15], [23.21, -23.82], [18.91, -39.77]]
// Mapterhorn z13 under the site (tools/terrain.ts grid, 4 m step): rows z = -y from -28 to 48, columns x from -32 to 32.
const GRID = [
  [1.3, 1.7, 2.0, 2.2, 2.5, 2.7, 2.9, 3.0, 3.1, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.6, 3.7],
  [1.3, 1.6, 1.9, 2.2, 2.6, 2.9, 3.1, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.7, 3.8, 3.9],
  [1.3, 1.6, 1.9, 2.2, 2.5, 2.8, 3.1, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.8, 3.9, 4.0, 4.1],
  [1.3, 1.7, 2.0, 2.3, 2.5, 2.8, 3.1, 3.3, 3.5, 3.7, 3.8, 3.8, 3.9, 4.0, 4.1, 4.2, 4.3],
  [1.4, 1.7, 2.1, 2.4, 2.6, 2.9, 3.2, 3.4, 3.7, 3.9, 3.9, 4.1, 4.2, 4.2, 4.3, 4.4, 4.5],
  [1.4, 1.7, 2.0, 2.3, 2.7, 3.0, 3.3, 3.5, 3.8, 4.0, 4.1, 4.3, 4.5, 4.5, 4.6, 4.6, 4.6],
  [1.4, 1.7, 2.0, 2.3, 2.6, 2.9, 3.2, 3.5, 3.9, 4.1, 4.3, 4.5, 4.7, 4.8, 4.9, 4.9, 5.0],
  [1.3, 1.6, 1.9, 2.3, 2.6, 2.9, 3.2, 3.5, 3.8, 4.1, 4.4, 4.6, 4.8, 5.0, 5.1, 5.2, 5.2],
  [1.3, 1.6, 1.9, 2.2, 2.5, 2.8, 3.2, 3.5, 3.8, 4.1, 4.4, 4.6, 4.9, 5.1, 5.3, 5.3, 5.4],
  [1.3, 1.6, 1.9, 2.3, 2.6, 2.9, 3.3, 3.6, 3.9, 4.2, 4.4, 4.7, 5.0, 5.2, 5.4, 5.5, 5.6],
  [1.4, 1.7, 2.0, 2.4, 2.7, 3.0, 3.3, 3.6, 4.0, 4.3, 4.5, 4.8, 5.1, 5.3, 5.6, 5.7, 5.8],
  [1.4, 1.7, 2.0, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.2, 4.5, 4.9, 5.2, 5.4, 5.7, 5.9, 6.0],
  [1.4, 1.7, 2.0, 2.3, 2.6, 2.9, 3.2, 3.6, 3.9, 4.2, 4.5, 4.8, 5.1, 5.4, 5.7, 6.0, 6.1],
  [1.3, 1.6, 2.0, 2.3, 2.6, 2.9, 3.2, 3.5, 3.8, 4.1, 4.5, 4.8, 5.1, 5.4, 5.7, 6.0, 6.2],
  [1.3, 1.6, 2.0, 2.3, 2.6, 2.9, 3.2, 3.5, 3.8, 4.1, 4.4, 4.8, 5.1, 5.5, 5.7, 6.0, 6.3],
  [1.4, 1.6, 2.0, 2.4, 2.7, 2.9, 3.2, 3.5, 3.9, 4.2, 4.5, 4.8, 5.2, 5.5, 5.8, 6.1, 6.3],
  [1.4, 1.7, 2.1, 2.4, 2.7, 3.0, 3.3, 3.6, 4.0, 4.3, 4.6, 4.9, 5.2, 5.5, 5.8, 6.2, 6.4],
  [1.4, 1.7, 2.1, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.2, 4.6, 4.9, 5.2, 5.5, 5.8, 6.1, 6.4],
  [1.4, 1.7, 2.0, 2.3, 2.6, 2.9, 3.3, 3.6, 3.9, 4.2, 4.5, 4.8, 5.1, 5.4, 5.8, 6.1, 6.4],
  [1.3, 1.7, 2.0, 2.3, 2.6, 2.9, 3.2, 3.5, 3.8, 4.2, 4.5, 4.8, 5.1, 5.4, 5.7, 6.0, 6.3],
]
const G0 = 1.84 // the lowest ground under the model
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, prism, rect, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2

const stone = new Part() // travertine facade and palazzo walls
const trim = new Part() // white marble: order, cornices, statues
const roof = new Part()
const glazing = new Part()
const rock = new Part() // the scogliera, the basin rim, the niche's shade

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) { tri(p, a, b, c, dir); tri(p, a, c, d, dir) }
function lathe(p: Part, cx: number, cy: number, prof: Array<[number, number]>, n: number, phase = 0, crease = 100) {
  smooth(p, m => m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
    const a = phase + (TAU * i) / n
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  }))), crease)
}
/** The ring pushed out by o along each corner's bisector (any winding). */
function offset(ring: XY[], o: number): XY[] {
  const s = area(ring) < 0 ? -1 : 1
  return ring.map((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length]
    const l0 = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, l1 = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1
    const n0 = [s * (p[1] - a[1]) / l0, -s * (p[0] - a[0]) / l0], n1 = [s * (b[1] - p[1]) / l1, -s * (b[0] - p[0]) / l1]
    const m = [n0[0] + n1[0], n0[1] + n1[1]], ml = Math.hypot(m[0], m[1]) || 1
    const k = o / Math.max(0.5, (m[0] * n0[0] + m[1] * n0[1]) / ml)
    return [p[0] + (m[0] / ml) * k, p[1] + (m[1] / ml) * k] as XY
  })
}
function area(r: XY[]) {
  let a = 0
  for (let i = 0; i < r.length; i++) { const [x0, y0] = r[i], [x1, y1] = r[(i + 1) % r.length]; a += x0 * y1 - x1 * y0 }
  return a / 2
}
/** The map's ground under (x, y), above the lowest ground under the model. */
function ground(x: number, y: number) {
  const fx = Math.min(15.999, Math.max(0, (x + 32) / 4)), fz = Math.min(18.999, Math.max(0, (-y + 28) / 4))
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j
  const g = (GRID[j][i] * (1 - u) + GRID[j][i + 1] * u) * (1 - v) + (GRID[j + 1][i] * (1 - u) + GRID[j + 1][i + 1] * u) * v
  return Math.max(0, g - G0 + 0.4) // 0.4 m spare: the map's own lowest point lies a little lower
}
/** A flat opening on the front (faces -y) at x, round-headed if `round`. */
function opening(p: Part, cx: number, y: number, w: number, z0: number, z1: number, round: boolean) {
  const h = w / 2, spring = round ? z1 - h : z1
  quad(p, [cx - h, y, z0], [cx + h, y, z0], [cx + h, y, spring], [cx - h, y, spring], [0, -1, 0])
  if (round) for (let k = 0; k < 6; k++) {
    const a0 = (Math.PI * k) / 6, a1 = (Math.PI * (k + 1)) / 6
    tri(p, [cx, y, spring], [cx + h * Math.cos(a0), y, spring + h * Math.sin(a0)], [cx + h * Math.cos(a1), y, spring + h * Math.sin(a1)], [0, -1, 0])
  }
}
/** A standing marble figure, h tall, r round. */
function figure(p: Part, x: number, y: number, z0: number, h: number, r: number, n = 6) {
  lathe(p, x, y, [[r * 0.95, z0], [r, z0 + 0.3 * h], [r * 0.85, z0 + 0.68 * h], [r * 0.62, z0 + 0.8 * h], [r * 0.42, z0 + 0.84 * h], [r * 0.45, z0 + 0.93 * h], [0.01, z0 + h]], n)
}
/** A flat vertical slab in the x-z plane (outline in (x, z)), between y0 and y1. */
function slab(p: Part, shape: XY[], y0: number, y1: number) {
  extrude(p, shape, y0, y1, (u, v, w) => [u, w, v])
}

const F = -14.4 // the facade's plane (OSM)
const LIT = -13.5 // everything in front of this is floodlit

// ---------------------------------------------------------------- Palazzo Poli

// Walls to the side attic's top (20.3), the main cornice at 18.4 and the
// attic's own cornice, a flat terracotta roof inside it.
extrude(stone, POLI, 0, 19.9, undefined, { caps: [false, false] })
const corn = offset(POLI, 0.6), corn2 = offset(POLI, 0.3)
extrude(trim, corn, 17.8, 18.5, undefined, { caps: [true, false] })
extrude(trim, corn2, 19.9, 20.3, undefined, { caps: [false, false] })
for (const [i, j, k] of earcut(corn2)) tri(roof, [...corn2[i], 20.3] as V3, [...corn2[j], 20.3] as V3, [...corn2[k], 20.3] as V3, [0, 0, 1])
// The low hipped roofs, as a raised tile deck over the main ranges.
// (photo 1: no roof shows over the front, so they sit well back and low)
for (const r of [rect(-17.6, 0.0, 5.6, 11.2), rect(-1.6, -8.9, 9.0, 3.2), rect(13.1, -8.9, 10.2, 3.2), rect(21.6, -1.5, 2.0, 4.0), rect(13.0, 15.7, 3.8, 4.8)])
  prism(roof, r, 20.3, 20.65, 0.3)

// Windows on the palazzo's other fronts (party walls left plain): three
// tiers, a panel per window.
for (let i = 0; i < POLI.length; i++) {
  if (!WINDOW_EDGES.has(i)) continue
  const a = POLI[i], b = POLI[(i + 1) % POLI.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, [nx, ny] = OUT[i]
  const n = Math.max(1, Math.floor((L - 1.5) / 4.0))
  for (let k = 0; k < n; k++) {
    const t = (L - (n - 1) * 4.0) / 2 + k * 4.0
    const cx = a[0] + ux * t + nx * 0.05, cy = a[1] + uy * t + ny * 0.05
    for (const [z0, z1, w] of [[4.6, 7.9, 1.4], [10.4, 13.9, 1.4], [18.7, 19.6, 1.0]]) {
      const P = (u: number, z: number): V3 => [cx + ux * u, cy + uy * u, z]
      quad(glazing, P(-w / 2, z0), P(w / 2, z0), P(w / 2, z1), P(-w / 2, z1), [nx, ny, 0])
    }
  }
}

// ---------------------------------------------------------------- the fountain's front

// The plinth under the whole front, and the frieze under the cornice.
// (raised with the drawn ground at the east end, which climbs over it)
for (const [x0, x1] of [[-24.85, 12], [12, 18], [18, 22], [22, 24.85]])
  prism(stone, rect((x0 + x1) / 2, F - 0.35, (x1 - x0) / 2, 0.35), 0, Math.max(3.2, ground(x1, F - 0.7) + 0.3), 0.15)
prism(trim, rect(0, F - 0.3, 24.85, 0.3), 16.4, 17.8, 0.1)

// The side wings: giant Corinthian pilasters, pedimented main-floor windows
// with balconies, round-headed windows above, small attic windows.
for (const s of [-1, 1]) {
  for (const x of [14.9, 19.2, 23.5]) {
    prism(trim, rect(s * x, F - 0.25, 0.65, 0.25), 3.2, 15.3, 0.08)
    prism(trim, rect(s * x, F - 0.4, 0.85, 0.4), 15.3, 16.4, 0.12)
  }
  for (const x of [17.05, 21.35]) {
    const cx = s * x
    prism(trim, rect(cx, F - 0.25, 1.25, 0.25), 3.7, 4.4, 0.08) // balcony
    prism(trim, rect(cx, F - 0.06, 1.15, 0.06), 4.4, 8.6, 0) // surround
    opening(glazing, cx, F - 0.13, 1.6, 4.6, 8.3, false)
    slab(trim, [[cx - 1.4, 8.7], [cx + 1.4, 8.7], [cx, 9.7]], F - 0.35, F) // pediment
    prism(trim, rect(cx, F - 0.2, 1.1, 0.2), 10.5, 11.1, 0.06) // sill
    prism(trim, rect(cx, F - 0.06, 1.0, 0.06), 11.1, 14.4, 0)
    opening(glazing, cx, F - 0.13, 1.5, 11.2, 14.7, true)
  }
  for (const x of [12.9, 17.05, 21.35]) opening(glazing, s * x, F - 0.05, 1.0, 18.7, 19.6, false)
}

// The central triumphal arch: the block standing 3 m forward with the
// great niche cut into it, four giant columns, the entablature, the
// attic with its inscription and statues, the balustrade, the papal arms.
const CF = F - 3.0 // the central block's face
const RI = 2.7, RO = 3.55, SPRING = 11.8 // the niche's arch (photo 1)
{
  const shape: XY[] = [[-11.7, 0], [-RI, 0], [-RI, SPRING]]
  for (let k = 1; k < 12; k++) { const a = Math.PI - (Math.PI * k) / 12; shape.push([RI * Math.cos(a), SPRING + RI * Math.sin(a)]) }
  shape.push([RI, SPRING], [RI, 0], [11.7, 0], [11.7, 18.6], [-11.7, 18.6])
  extrude(stone, shape, CF, F, (u, v, w) => [u, w, v], { caps: [true, false] })
  // the niche: a half-cylinder and its half-dome, facing out
  const N = 10
  for (let k = 0; k < N; k++) {
    const a0 = Math.PI + (Math.PI * k) / N, a1 = Math.PI + (Math.PI * (k + 1)) / N
    const P = (a: number, r: number, z: number): V3 => [-RI * Math.cos(a) * r, CF - RI * Math.sin(a) * r, z]
    const mid = (a0 + a1) / 2, dir: V3 = [Math.cos(mid), Math.sin(mid), 0]
    quad(rock, P(a0, 1, 0), P(a1, 1, 0), P(a1, 1, SPRING), P(a0, 1, SPRING), dir)
    for (let j = 0; j < 4; j++) {
      const b0 = (Math.PI / 2) * (j / 4), b1 = (Math.PI / 2) * ((j + 1) / 4)
      const A = P(a0, Math.cos(b0), SPRING + RI * Math.sin(b0)), B = P(a1, Math.cos(b0), SPRING + RI * Math.sin(b0))
      const C = P(a1, Math.cos(b1), SPRING + RI * Math.sin(b1)), D = P(a0, Math.cos(b1), SPRING + RI * Math.sin(b1))
      const dz: V3 = [dir[0], dir[1], -0.6]
      if (j === 3) tri(rock, A, B, C, dz)
      else quad(rock, A, B, C, D, dz)
    }
  }
  // the archivolt, standing proud of the block
  const arc: XY[] = []
  for (let k = 0; k <= 12; k++) { const a = (Math.PI * k) / 12; arc.push([RO * Math.cos(a), SPRING + RO * Math.sin(a)]) }
  for (let k = 12; k >= 0; k--) { const a = (Math.PI * k) / 12; arc.push([RI * Math.cos(a), SPRING + RI * Math.sin(a)]) }
  slab(trim, arc.reverse(), CF - 0.25, CF + 0.01)
  for (const s of [-1, 1]) prism(trim, rect(s * (RI + 0.42), CF - 0.12, 0.45, 0.12), 3.2, SPRING, 0.05) // the jambs
  // the niche's pairs of small columns either side of Oceanus
  for (const s of [-1, 1]) lathe(trim, s * 2.15, CF + 0.55, [[0.36, 3.2], [0.32, 11.0], [0.5, 11.8]], 8)

  // four giant columns on pedestals (photo 1: x 5.0 and 10.4, 2 m thick)
  for (const x of [-10.4, -5.0, 5.0, 10.4]) {
    prism(stone, rect(x, CF - 1.05, 1.3, 1.05), 0, 3.2, 0.15)
    prism(trim, rect(x, CF - 1.05, 1.35, 1.1), 2.8, 3.2, 0.1)
    lathe(trim, x, CF - 1.0, [[0.98, 3.2], [0.96, 9.0], [0.84, 15.2]], 12, 0, 40)
    prism(trim, rect(x, CF - 1.0, 1.15, 1.15), 15.2, 16.4, 0.2) // capital
  }
  // statue niches with Abundance and Salubrity, relief panels above
  for (const s of [-1, 1]) {
    quad(rock, [s * 7.7 - 1.25, CF - 0.02, 4.3], [s * 7.7 + 1.25, CF - 0.02, 4.3], [s * 7.7 + 1.25, CF - 0.02, 9.9], [s * 7.7 - 1.25, CF - 0.02, 9.9], [0, -1, 0])
    prism(trim, rect(s * 7.7, CF - 0.35, 1.35, 0.35), 3.6, 4.3, 0.08)
    figure(trim, s * 7.7, CF - 0.5, 4.3, 4.6, 0.62)
    prism(trim, rect(s * 7.7, CF - 0.08, 1.35, 0.08), 11.3, 14.9, 0.04)
  }

  // the entablature, broken forward over the columns, and its cornice
  prism(trim, rect(0, (CF - 2.2 + F) / 2, 11.7, (F - (CF - 2.2)) / 2), 16.4, 18.0, 0.1)
  prism(trim, rect(0, (CF - 2.5 + F) / 2, 12.0, (F - (CF - 2.5)) / 2), 18.0, 18.6, 0.2)
  // the attic, its inscription panel and the four statues over the columns
  const AF = CF + 0.4
  prism(stone, rect(0, (AF + F) / 2, 11.2, (F - AF) / 2), 18.6, 23.3, 0.1)
  prism(trim, rect(0, AF - 0.06, 4.1, 0.08), 19.5, 22.4, 0.04)
  for (const x of [-10.4, -5.0, 5.0, 10.4]) {
    prism(stone, rect(x, CF - 1.3, 0.75, 0.6), 18.6, 19.8, 0.1)
    figure(trim, x, CF - 1.3, 19.8, 3.8, 0.7)
  }
  prism(trim, rect(0, (AF - 0.35 + F) / 2, 11.5, (F - AF + 0.35) / 2), 23.2, 23.9, 0.2)
  // the balustrade over the attic's centre
  prism(trim, rect(0, AF + 0.3, 9.3, 0.25), 23.9, 24.9, 0.06)
  for (const x of [-9.3, -4.4, 4.4, 9.3]) prism(trim, rect(x, AF + 0.3, 0.5, 0.38), 23.9, 25.3, 0.1)

  // Clement XII's arms: the shield, the tiara and two Fames with wings
  const SY = AF + 0.5
  prism(trim, rect(0, SY, 3.8, 0.8), 23.9, 25.3, 0.3)
  const shield: XY[] = []
  for (let k = 0; k < 14; k++) { const a = (TAU * k) / 14; shield.push([1.45 * Math.cos(a), 27.0 + 1.9 * Math.sin(a)]) }
  slab(trim, shield, SY - 0.4, SY + 0.4)
  lathe(trim, 0, SY, [[0.7, 28.6], [0.78, 29.4], [0.55, 30.1], [0.2, 30.4], [0.01, 30.7]], 8)
  for (const s of [-1, 1]) {
    lathe(trim, s * 2.2, SY, [[0.75, 24.9], [0.7, 26.2], [0.5, 27.6], [0.32, 27.9], [0.36, 28.5], [0.01, 28.9]], 6)
    const wing: XY[] = [[s * 2.4, 26.9], [s * 4.0, 27.6], [s * 4.3, 29.6], [s * 3.0, 28.4]]
    slab(trim, s > 0 ? wing : [...wing].reverse(), SY - 0.15, SY + 0.15)
  }
}

// Oceanus on his shell chariot, the tritons and the two sea-horses.
{
  const OY = CF - 0.6
  lathe(trim, 0, OY - 1.3, [[1.6, 1.6], [2.4, 2.5], [2.0, 3.3], [0.01, 3.5]], 10) // the shell
  lathe(trim, 0, OY, [[1.05, 3.4], [1.2, 5.0], [1.0, 7.1], [1.25, 7.7], [0.55, 8.3], [0.55, 9.0], [0.01, 9.3]], 8)
  prism(trim, rect(0.6, OY - 0.6, 1.8, 0.4, 0.3), 5.4, 6.8, 0.2) // the drapery
  const HY = -22.0
  const horse = (x: number, rear: boolean, r: number) => {
    const fx = Math.sin(r), fy = -Math.cos(r), lift = rear ? 0.9 : 0
    prism(trim, rect(x, HY, 0.55, 1.7, r), 2.4, 3.7, 0.25) // body
    prism(trim, rect(x + fx * 1.9, HY + fy * 1.9, 0.38, 0.6, r), 3.3 + lift, 5.3 + lift, 0.15) // neck and head
    prism(trim, rect(x + fx * 1.6, HY + fy * 1.6, 0.42, 0.35, r), 1.6 + lift, 2.6 + lift, 0.05) // forelegs
  }
  horse(-6.6, true, -0.25) // the restive horse (west)
  horse(5.4, false, 0.25) // the placid horse (east)
  figure(trim, -4.3, HY + 0.3, 1.6, 3.0, 0.55)
  figure(trim, 7.5, HY + 0.3, 1.6, 3.0, 0.55)
}

// The scogliera: travertine rocks across the whole front and out into the
// basin, piled highest at the corners, with the cascade's basins at the
// centre; each block stands on the ground under it.
{
  // [x, y, half-x, half-y, turn, height over its ground]
  const ROCKS: number[][] = [
    [-22.3, -16.6, 2.4, 2.2, 0.2, 3.4], [-18.3, -17.2, 2.2, 2.6, -0.3, 2.6], [-14.2, -16.8, 2.3, 2.2, 0.4, 2.3], [-10.0, -17.6, 2.0, 2.0, -0.2, 1.9],
    [22.3, -16.6, 2.4, 2.2, -0.2, 4.4], [18.3, -17.4, 2.2, 2.6, 0.3, 3.0], [14.2, -16.8, 2.3, 2.2, -0.4, 2.5], [10.0, -17.6, 2.0, 2.0, 0.2, 1.9],
    [-20.4, -21.0, 2.6, 2.0, 0.5, 1.5], [-15.5, -21.4, 2.8, 2.2, -0.2, 1.8], [-10.6, -21.3, 2.4, 2.3, 0.3, 2.2], [-6.4, -23.3, 2.2, 2.0, -0.3, 1.6],
    [20.6, -21.4, 2.2, 2.0, -0.4, 1.9], [15.6, -21.6, 2.8, 2.2, 0.2, 1.6], [10.8, -21.5, 2.4, 2.3, -0.3, 2.3], [7.0, -23.6, 2.2, 2.0, 0.3, 1.5],
    [-16.4, -24.8, 2.6, 1.6, 0.2, 0.9], [-10.8, -25.4, 2.4, 1.7, -0.1, 1.2], [11.4, -25.6, 2.6, 1.7, 0.15, 1.1], [17.4, -24.9, 2.4, 1.6, -0.25, 0.8],
    [-5.0, -19.6, 1.6, 2.0, 0.2, 2.5], [5.2, -19.6, 1.6, 2.0, -0.2, 2.6],
  ]
  // each rock an irregular hexagon, with a smaller boulder heaped on the
  // taller ones
  const boulder = (x: number, y: number, hx: number, hy: number, r: number, z0: number, z1: number, seed: number) => {
    const ring: XY[] = []
    for (let k = 0; k < 6; k++) {
      const a = r + (TAU * k) / 6, f = 0.8 + 0.2 * Math.abs(Math.sin(seed * 12.9898 + k * 78.233))
      ring.push([x + hx * f * Math.cos(a), y + hy * f * Math.sin(a)])
    }
    prism(rock, ring, z0, z1, Math.min(0.8, (z1 - z0) * 0.4))
  }
  ROCKS.forEach(([x, y, hx, hy, r, h], i) => {
    const top = ground(x, y) + h
    boulder(x, y, hx * 1.15, hy * 1.15, r, 0, top, i + 1)
    if (h >= 1.8) boulder(x + 0.4 * Math.sin(i), y + 0.3, hx * 0.6, hy * 0.6, r + 0.5, top - 0.3, top + 0.9, i + 7)
  })
  // the cascade: the upper basin under Oceanus, its fall, the lower ledge
  const g = ground(0, -24)
  lathe(trim, 0, -21.3, [[2.9, 0], [2.9, g + 2.3], [3.2, g + 2.6], [0.01, g + 2.6]], 12, 0, 40)
  prism(rock, rect(0, -25.3, 4.6, 1.4, 0, 0.6), 0, g + 1.0, 0.4)
}

// The basin's rim (OSM) and the east side's retaining wall: a low rounded
// travertine curb on the ground.
{
  const strip = (pts: XY[], w: number, h: number) => {
    const L = pts.length
    const nrm = pts.map((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(L - 1, i + 1)]
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    })
    const inn = pts.map((p, i) => [p[0], p[1]]), out = pts.map((p, i) => [p[0] + nrm[i][0] * w, p[1] + nrm[i][1] * w])
    const top = pts.map((p, i) => ground(p[0] + nrm[i][0] * w / 2, p[1] + nrm[i][1] * w / 2) + h)
    for (let i = 0; i < L - 1; i++) {
      const I0: V3 = [inn[i][0], inn[i][1], top[i]], I1: V3 = [inn[i + 1][0], inn[i + 1][1], top[i + 1]]
      const O0: V3 = [out[i][0], out[i][1], top[i]], O1: V3 = [out[i + 1][0], out[i + 1][1], top[i + 1]]
      quad(rock, I0, I1, O1, O0, [0, 0, 1])
      const n: V3 = [nrm[i][0], nrm[i][1], 0], m: V3 = [-nrm[i][0], -nrm[i][1], 0]
      quad(rock, [out[i][0], out[i][1], 0], [out[i + 1][0], out[i + 1][1], 0], O1, O0, n)
      quad(rock, [inn[i][0], inn[i][1], 0], [inn[i + 1][0], inn[i + 1][1], 0], I1, I0, m)
    }
    for (const [i, d] of [[0, -1], [L - 1, 1]]) {
      const j = i - d
      const dir: V3 = [pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], 0]
      quad(rock, [inn[i][0], inn[i][1], 0], [out[i][0], out[i][1], 0], [out[i][0], out[i][1], top[i]], [inn[i][0], inn[i][1], top[i]], dir)
    }
  }
  strip(RIM_WEST, -0.9, 0.55)
  strip(RIM_EAST, 0.9, 0.55)
}

// ---------------------------------------------------------------- write

const lit = (k: number) => (p: V3, n: V3) => (p[1] < LIT ? 1 : k) * (n[2] > 0.7 ? 0.5 : 1)
const PARTS_OUT = [
  // Colours from photos 1 and 2, pulled to the palette's lightness: warm
  // travertine walls, whiter marble order and statues, the rocks' darker
  // weathered travertine, terracotta roofs.
  { part: stone, material: { ...finish('travertine', 0xe6dcc8), floodlight: lit(0.2) } },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit(0.2) } },
  { part: roof, material: PALETTE.terracotta },
  { part: glazing, material: PALETTE.window },
  { part: rock, material: { ...finish('scogliera-travertine', 0xddd0b4), floodlight: lit(0.2) } },
]
const triangles = PARTS_OUT.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Fontana di Trevi', PARTS_OUT, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 340.5, osm: 'relation/13448560',
})
console.log(PARTS_OUT.map(({ part, material }) => `${material.name}: ${part.triangles}t`).join(', '))
console.log(`${triangles} triangles, ${glb.length} bytes`)
if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-trevi-fountain.glb', import.meta.url).pathname, glb)
