/**
 * Palazzo di Giustizia ("Palazzaccio", seat of the Corte di Cassazione),
 * Rome: procedural, CC0-1.0, no textures.
 *   bun generators/rome-palazzo-di-giustizia.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 336.3: the
 * model's x runs along the long fronts (OSM edges at 66.3 degrees), its -y
 * faces the Tiber (south-east), +y Piazza Cavour. Origin: the middle of the
 * OSM outline relation/325578 in that frame, 12.470437, 41.904158.
 *
 * Modelled: Calderini's travertine block as its 29 OSM building:parts (the
 * courts are the gaps between them): the tall central block on the river
 * and Piazza Cavour fronts with its pavilions and segmental pediments; the
 * lower outer wings and their square end pavilions; the inner ranges round
 * the courts; heavy cornices and a string course over the rusticated base
 * on every block; grouped window bays in three tiers; the attic over the
 * river front's centre with Ettore Ximenes' bronze quadriga on top; the
 * smaller attic and sculpture group on the Piazza Cavour front.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: relation/325578 (building=public, the
 *   outer ring and eleven courts, no height) and its 29 building:parts with
 *   building:levels 2-5 (used for the plan and to rank the heights).
 * - Published (it.wikipedia "Palazzo di Giustizia (Roma)"): Guglielmo
 *   Calderini, 1889-1911; travertine; the bronze quadriga by Ettore Ximenes
 *   on the river front.
 * - Images (Wikimedia Commons):
 *   1 "Roma nuovo Palazzo di Giustizia Prospetti anteriore e posteriore.jpg",
 *     engraving, public domain (the river and Piazza Cavour elevations: at
 *     10.3 px/m over the 170 m front, the central block 100 m wide and
 *     39 m to its balustrade, its pavilions' pediments to ~43, the centre
 *     attic to 45 and the quadriga to 51.5; the wings 26 m, the end
 *     pavilions 29.5; the rusticated base to 11.6);
 *     https://commons.wikimedia.org/wiki/File:Roma_nuovo_Palazzo_di_Giustizia_Prospetti_anteriore_e_posteriore.jpg
 *   2 MrPanyGoff, "Palace of Justice - Rome.jpg", CC BY-SA 4.0 (the river
 *     front's centre: attic, quadriga, cornice, window bays, colour);
 *     https://commons.wikimedia.org/wiki/File:Palace_of_Justice_-_Rome.jpg
 *   3 Mister No, "Piazza Cavour - Palazzo di Giustizia - panoramio.jpg",
 *     CC BY 3.0 (the Piazza Cavour front).
 *     https://commons.wikimedia.org/wiki/File:Piazza_Cavour_-_Palazzo_di_Giustizia_-_panoramio.jpg
 * - Terrain: Mapterhorn z13, nearly flat here (0.9 m over the footprint).
 *   Elevation 0.
 *
 * Numbers
 * - From OSM: the plan of every block and court.
 * - Measured on image 1: the heights above. Levels map to heights: the
 *   4- and 5-level front blocks 39 m, inner 4-level ranges 36, 3-level
 *   end pavilions 29.5 and inner ranges 30, 2-level wings 26 and inner
 *   blocks 24.
 * - Estimated: window bays 6.5 m apart in three tiers (4.5-9, 13.5-20.5,
 *   24.5-30.5); the quadriga's size (photo 2: ~13 m wide, 6.5 m high);
 *   the inner ranges' heights (no photo of the courts).
 * - Rework after lead review (2026-11-28), from image 1 and photo 2: the
 *   rusticated base as its own warmer band with the round-headed arcade;
 *   the great arched entrance bay; tall round-headed main-floor windows;
 *   paired giant pilasters; the balustrade (1.8 m) with pedestals and ball
 *   finials over the pilaster pairs (every other one on Piazza Cavour,
 *   for the file budget); segmental pediments (5.6 m rise) on
 *   the four pavilions; the two-stage attic (28 m and 19 m wide, photo 2).
 *   The court faces carry no windows, to pay for it.
 * - Simplified: no free-standing columns or figure sculpture on the
 *   fronts; the rustication is a band, not drawn blocks.
 *
 * Night: the river front is floodlit.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, prism, rect, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2
// OSM building:parts of relation/325578 (ODbL, 2026-11-28) in the model frame: [id, levels, ring].
const PARTS: Array<[string, number, XY[]]> = [
  ['way/562599355', 2, [[-50.3, -74.7], [-50.4, -64.3], [-51.9, -57.9], [-66.2, -58.0], [-66.4, -40.9], [-55.1, -40.9], [-55.2, -25.6], [-64.8, -25.5], [-64.7, -11.1], [-51.9, -11.0], [-52.2, 10.3], [-64.7, 10.9], [-64.7, 25.1], [-54.5, 25.3], [-54.4, 44.0], [-64.9, 44.2], [-64.8, 56.4], [-51.3, 56.3], [-51.3, 64.9], [-51.7, 76.0], [-72.4, 75.9], [-72.9, 47.9], [-85.2, 47.7], [-84.0, 46.2], [-83.8, 20.9], [-85.0, 19.3], [-80.7, 19.3], [-80.7, 17.6], [-74.3, 17.6], [-74.2, 5.8], [-71.6, 5.8], [-71.7, -6.1], [-74.3, -6.2], [-74.2, -17.9], [-80.8, -17.9], [-80.8, -19.5], [-85.0, -19.7], [-83.8, -21.0], [-83.8, -46.4], [-84.8, -48.1], [-71.7, -47.9], [-71.6, -57.8], [-72.0, -57.8], [-72.1, -77.1], [-70.8, -75.8], [-70.8, -74.7]]],
  ['way/562599356', 2, [[-16.0, -14.8], [-14.4, -18.1], [-12.3, -20.8], [-9.6, -23.0], [-4.6, -25.3], [-0.6, -25.7], [3.4, -25.2], [6.1, -24.3], [8.6, -22.9], [10.8, -21.1], [12.7, -18.9], [14.7, -15.0], [15.6, -10.7], [4.4, -10.6], [4.4, -4.8], [4.4, 4.4], [4.4, 12.2], [8.4, 12.2], [8.2, 20.7], [5.9, 20.7], [-6.7, 20.4], [-9.1, 20.4], [-9.1, 12.0], [-4.9, 12.0], [-4.9, 4.6], [-5.4, -5.0], [-5.4, -10.8], [-17.0, -10.8]]],
  ['way/562599357', 4, [[-4.9, 4.6], [-32.9, 4.7], [-32.7, -4.9], [-5.4, -5.0]]],
  ['way/562599358', 4, [[4.4, -4.8], [32.3, -5.0], [32.3, 4.2], [4.4, 4.4]]],
  ['way/562599359', 5, [[-8.8, -63.8], [-8.6, -79.4], [9.2, -79.4], [9.3, -63.8]]],
  ['way/562599360', 5, [[49.2, -79.4], [50.8, -77.7], [50.8, -75.1], [50.7, -64.1], [34.5, -64.1], [34.5, -68.0], [32.3, -68.0], [32.1, -78.2], [32.2, -78.8], [32.9, -78.7], [32.9, -79.3]]],
  ['way/562599361', 5, [[-49.1, -79.3], [-32.1, -79.3], [-32.1, -78.8], [-31.5, -78.8], [-31.5, -78.2], [-31.6, -68.7], [-33.9, -68.7], [-33.9, -64.3], [-50.4, -64.3], [-50.3, -74.7], [-50.4, -77.8]]],
  ['way/562599362', 4, [[-8.8, -63.8], [-32.0, -65.0], [-32.6, -10.8], [-51.9, -11.0], [-52.3, -25.7], [-55.2, -25.6], [-55.1, -40.9], [-52.1, -40.9], [-51.9, -57.9], [-50.4, -64.3], [-33.9, -64.3], [-33.9, -68.7], [-31.6, -68.7], [-31.5, -78.2], [-15.5, -78.0], [-15.5, -78.7], [-14.5, -78.7], [-14.5, -79.4], [-8.6, -79.4]]],
  ['way/562599363', 4, [[9.2, -79.4], [14.7, -79.4], [14.7, -78.8], [15.4, -78.8], [15.4, -78.3], [32.1, -78.2], [32.3, -68.0], [34.5, -68.0], [34.5, -64.1], [50.7, -64.1], [50.6, -57.7], [50.8, -41.5], [54.8, -41.5], [54.6, -25.7], [50.9, -25.7], [50.8, -11.1], [32.3, -11.1], [32.0, -65.2], [9.3, -63.8]]],
  ['way/562599364', 3, [[-71.7, -47.9], [-84.8, -48.1], [-84.7, -75.4], [-84.2, -76.5], [-83.6, -76.5], [-83.6, -77.2], [-72.1, -77.1], [-72.0, -57.8], [-71.6, -57.8]]],
  ['way/562599365', 3, [[-74.3, 17.6], [-80.7, 17.6], [-80.7, 19.3], [-85.0, 19.3], [-85.0, 8.0], [-84.3, 6.9], [-84.4, -6.7], [-85.1, -8.2], [-85.0, -19.7], [-80.8, -19.5], [-80.8, -17.9], [-74.2, -17.9], [-74.3, -6.2], [-71.7, -6.1], [-71.6, 5.8], [-74.2, 5.8]]],
  ['way/562599366', 3, [[-72.4, 75.9], [-72.4, 77.0], [-84.0, 77.0], [-85.3, 75.7], [-85.2, 47.7], [-72.9, 47.9]]],
  ['way/562599367', 3, [[84.1, -77.3], [84.1, -76.9], [85.3, -76.9], [85.3, -47.7], [84.7, -47.7], [83.5, -47.8], [83.5, -48.2], [72.5, -48.2], [72.5, -77.3]]],
  ['way/562599368', 3, [[84.4, -20.4], [85.1, -19.3], [85.1, -9.3], [84.5, -7.8], [84.5, 7.0], [85.0, 8.2], [85.1, 19.1], [80.6, 19.1], [80.6, 17.5], [74.4, 17.5], [74.1, 5.2], [71.3, 5.2], [71.4, -6.8], [74.0, -6.8], [74.1, -18.5], [80.9, -18.5], [80.9, -20.5], [84.1, -20.5]]],
  ['way/562599369', 3, [[83.5, 76.7], [71.2, 76.7], [71.2, 75.8], [71.6, 47.9], [84.9, 47.8], [84.8, 75.4]]],
  ['way/562599370', 2, [[50.9, 77.0], [51.0, 63.9], [51.0, 57.4], [63.9, 57.4], [64.0, 43.6], [54.2, 43.6], [54.1, 26.9], [64.2, 26.9], [64.2, 10.1], [50.8, 10.5], [50.8, -11.1], [64.8, -10.8], [65.0, -25.7], [54.6, -25.7], [54.8, -41.5], [64.0, -41.5], [64.1, -58.0], [50.6, -57.7], [50.7, -64.1], [50.8, -75.1], [71.3, -74.9], [71.3, -76.3], [72.5, -77.3], [72.5, -48.2], [83.5, -48.2], [83.5, -47.8], [84.7, -47.7], [84.7, -47.1], [84.0, -47.1], [84.1, -20.5], [80.9, -20.5], [80.9, -18.5], [74.1, -18.5], [74.0, -6.8], [71.4, -6.8], [71.3, 5.2], [74.1, 5.2], [74.4, 17.5], [80.6, 17.5], [80.6, 19.1], [85.1, 19.1], [84.3, 20.4], [84.0, 20.4], [83.9, 46.7], [84.3, 46.7], [84.9, 47.8], [71.6, 47.9], [71.2, 75.8], [51.5, 75.8], [51.5, 77.0]]],
  ['way/562599371', 2, [[-9.2, 47.8], [-6.8, 47.8], [5.8, 48.0], [7.9, 48.0], [7.8, 57.0], [-9.4, 56.9]]],
  ['way/562599372', 3, [[-6.8, 47.8], [-6.7, 20.4], [5.9, 20.7], [5.8, 48.0]]],
  ['way/562599373', 2, [[5.9, 20.7], [8.2, 20.7], [10.9, 20.7], [10.5, 48.0], [7.9, 48.0], [5.8, 48.0]]],
  ['way/562599374', 2, [[-6.8, 47.8], [-9.2, 47.8], [-11.5, 47.8], [-11.3, 20.4], [-9.1, 20.4], [-6.7, 20.4]]],
  ['way/562602880', 5, [[-50.5, 79.4], [-50.5, 78.8], [-51.2, 78.8], [-51.2, 76.7], [-51.7, 76.7], [-51.7, 76.0], [-51.3, 64.9], [-32.8, 64.7], [-32.0, 78.8], [-32.0, 79.4]]],
  ['way/562602881', 5, [[50.0, 78.7], [50.0, 79.4], [31.2, 79.3], [31.2, 78.8], [32.5, 64.2], [51.0, 63.9], [50.9, 77.0], [50.9, 78.7]]],
  ['way/562602882', 4, [[-51.3, 64.9], [-51.3, 56.3], [-51.3, 44.0], [-54.4, 44.0], [-54.5, 25.3], [-52.5, 25.2], [-52.2, 10.3], [-33.0, 10.5], [-32.8, 64.7]]],
  ['way/562602883', 4, [[-32.8, 64.7], [32.5, 64.2], [31.2, 78.8], [30.7, 78.8], [30.7, 78.2], [15.9, 78.2], [15.9, 78.8], [15.1, 78.8], [15.1, 79.3], [-15.8, 79.4], [-15.8, 78.8], [-16.4, 78.8], [-16.3, 78.2], [-31.2, 78.2], [-31.2, 78.8], [-32.0, 78.8]]],
  ['way/562602884', 4, [[32.5, 64.2], [32.3, 10.5], [50.8, 10.5], [51.0, 26.9], [54.1, 26.9], [54.2, 43.6], [51.1, 43.6], [51.0, 57.4], [51.0, 63.9]]],
  ['way/562602885', 2, [[32.3, 10.5], [32.3, 4.2], [32.3, -11.1], [50.8, -11.1], [50.8, 10.5]]],
  ['way/562602886', 2, [[-52.2, 10.3], [-51.9, -11.0], [-32.6, -10.8], [-32.7, -4.9], [-32.9, 4.7], [-33.0, 10.5]]],
  ['way/562602887', 3, [[-32.7, -4.9], [-32.6, -10.8], [-32.0, -65.0], [-8.8, -63.8], [9.3, -63.8], [32.0, -65.2], [32.3, -11.1], [32.3, -5.0], [4.4, -4.8], [4.4, -10.6], [15.6, -10.7], [24.2, -10.7], [24.2, -58.5], [-25.6, -58.2], [-25.6, -10.7], [-17.0, -10.8], [-5.4, -10.8], [-5.4, -5.0]]],
  ['way/562602888', 3, [[-4.9, 4.6], [-4.9, 12.0], [-9.1, 12.0], [-25.2, 12.0], [-25.5, 56.9], [-9.4, 56.9], [7.8, 57.0], [23.2, 57.1], [23.8, 12.3], [8.4, 12.2], [4.4, 12.2], [4.4, 4.4], [32.3, 4.2], [32.3, 10.5], [32.5, 64.2], [-32.8, 64.7], [-33.0, 10.5], [-32.9, 4.7]]],
]

const stone = new Part()
const trim = new Part()
const roof = new Part()
const glazing = new Part()
const bronze = new Part()
const rustic = new Part() // the rusticated ground storey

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
/** The ring pushed out by o along each corner's bisector. */
function offset(ring: XY[], o: number): XY[] {
  return ring.map((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length]
    const l0 = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, l1 = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1
    const n0 = [(p[1] - a[1]) / l0, -(p[0] - a[0]) / l0], n1 = [(b[1] - p[1]) / l1, -(b[0] - p[0]) / l1]
    const m = [n0[0] + n1[0], n0[1] + n1[1]], ml = Math.hypot(m[0], m[1]) || 1
    const k = o / Math.max(0.5, (m[0] * n0[0] + m[1] * n0[1]) / ml)
    return [p[0] + (m[0] / ml) * k, p[1] + (m[1] / ml) * k] as XY
  })
}
const inside = (x: number, y: number, r: XY[]) => {
  let k = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j]
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) k = !k
  }
  return k
}

// Heights by block (see the header).
const FRONT = new Set(['way/562599362', 'way/562599363', 'way/562602883', 'way/562599359', 'way/562599360', 'way/562599361', 'way/562602880', 'way/562602881'])
const PAVILION = new Set(['way/562599360', 'way/562599361', 'way/562602880', 'way/562602881'])
const WING = new Set(['way/562599355', 'way/562599370'])
const height = (id: string, levels: number) =>
  FRONT.has(id) ? 39 : WING.has(id) ? 26 : levels >= 4 ? 36 : levels === 3 ? (Math.abs(PARTS.find(p => p[0] === id)![2][0][0]) > 70 ? 29.5 : 30) : 24

// ---------------------------------------------------------------- blocks

for (const [id, levels, ring] of PARTS) {
  const h = height(id, levels)
  if (FRONT.has(id) || WING.has(id) || h === 29.5) {
    extrude(rustic, ring, 0, 11.6, undefined, { caps: [false, false] })
    extrude(stone, ring, 11.6, h - 1.2, undefined, { caps: [false, false] })
  } else extrude(stone, ring, 0, h - 1.2, undefined, { caps: [false, false] })
  // the main cornice, standing out 0.7 m, and the roof inside it
  const corn = offset(ring, 0.7)
  extrude(trim, corn, h - 1.2, h, undefined, { caps: [false, false] })
  for (const [i, j, k] of earcut(corn)) tri(roof, [...corn[i], h] as V3, [...corn[j], h] as V3, [...corn[k], h] as V3, [0, 0, 1])
  // the string course over the rusticated base
  if (FRONT.has(id) || WING.has(id) || h === 29.5) extrude(trim, offset(ring, 0.35), 11.6, 12.4, undefined, { caps: [false, false] })
}

/** A flat opening on a wall: centre (cx, cy), along (ux, uy), facing (nx, ny); round-headed if `round`. */
function opening(p: Part, cx: number, cy: number, ux: number, uy: number, nx: number, ny: number, w: number, z0: number, z1: number, round: boolean) {
  const P = (u: number, z: number): V3 => [cx + ux * u, cy + uy * u, z]
  const h = w / 2, spring = round ? z1 - h : z1
  quad(p, P(-h, z0), P(h, z0), P(h, spring), P(-h, spring), [nx, ny, 0])
  if (round) for (let k = 0; k < 4; k++) {
    const a0 = (Math.PI * k) / 4, a1 = (Math.PI * (k + 1)) / 4
    tri(p, P(0, spring), P(h * Math.cos(a0), spring + h * Math.sin(a0)), P(h * Math.cos(a1), spring + h * Math.sin(a1)), [nx, ny, 0])
  }
}

// Window bays on the outer fronts (the inner court ranges are left plain):
// on the central block and pavilions' river and Piazza Cavour fronts, the
// base's round-headed arcade, tall round-headed windows on the main floor,
// square ones above, and paired giant pilasters between the bays; on the
// wings and end pavilions, grouped square windows in three tiers.
{
  const rings = PARTS.map(p => p[2])
  const outside = (x: number, y: number) => !rings.some(r => inside(x, y, r))
  for (const [id, levels, ring] of PARTS) {
    const h = height(id, levels)
    const front = FRONT.has(id)
    if (!front && !WING.has(id) && h !== 29.5) continue
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 7) continue
      const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = uy, ny = -ux
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
      if (!outside(mx + nx * 1.5, my + ny * 1.5)) continue
      // only the outer fronts; faces onto the courts stay plain
      if (Math.abs(my + ny * 3) < 76 && Math.abs(mx + nx * 3) < 83) continue
      const grand = front && Math.abs(ny) > 0.9
      const n = Math.floor((L - 2) / 6.5)
      for (let k = 0; k < n; k++) {
        const t = (L - (n - 1) * 6.5) / 2 + k * 6.5
        const cx = a[0] + ux * t + nx * 0.05, cy = a[1] + uy * t + ny * 0.05
        // the great entrance bay at the river front's centre has its own arch
        if (id === 'way/562599359' && ny < 0 && Math.abs(cx) < 6) continue
        if (grand) {
          opening(glazing, cx, cy, ux, uy, nx, ny, 3.4, 1.0, 9.0, true)
          opening(glazing, cx, cy, ux, uy, nx, ny, 3.0, 13.6, 21.4, true)
          opening(glazing, cx, cy, ux, uy, nx, ny, 2.6, 25.0, 30.5, false)
        } else {
          for (const [z0, z1, w] of [[4.5, 9.0, 2.2], [13.5, 20.5, 3.0], ...(h >= 29.5 && !WING.has(id) ? [[24.5, 30.5, 2.8]] : [])] as number[][]) {
            opening(glazing, cx, cy, ux, uy, nx, ny, w, z0, z1, false)
          }
        }
      }
      if (!grand) continue
      // paired giant pilasters at every bay edge, and the balustrade with
      // statue stubs over them
      for (let k = 0; k <= n; k++) {
        const t = (L - (n - 1) * 6.5) / 2 + (k - 0.5) * 6.5
        if (t < 0.5 || t > L - 0.5) continue
        for (const d of [-0.75, 0.75]) {
          const cx = a[0] + ux * (t + d) + nx * 0.12, cy = a[1] + uy * (t + d) + ny * 0.12
          opening(trim, cx, cy, ux, uy, nx, ny, 0.9, 12.4, 37.8, false)
        }
        const sx = a[0] + ux * t - nx * 0.4, sy = a[1] + uy * t - ny * 0.4
        if (ny < 0 || k % 2 === 0) lathe(trim, sx, sy, [[0.72, h], [0.72, h + 2.4], [0.01, h + 3.1]], 4, Math.PI / 4, 30)
      }
      const P = (u: number, z: number, o: number): V3 => [a[0] + ux * u + nx * o, a[1] + uy * u + ny * o, z]
      quad(trim, P(0, h, -0.3), P(L, h, -0.3), P(L, h + 1.8, -0.3), P(0, h + 1.8, -0.3), [nx, ny, 0])
    }
  }
  // the great arched entrance bay on the river front's centre
  const cy = -79.4
  opening(trim, 0.25, cy - 0.05, 1, 0, 0, -1, 11.0, 0.5, 19.5, true)
  opening(glazing, 0.25, cy - 0.1, 1, 0, 0, -1, 8.6, 0.5, 18.2, true)
}

// Segmental pediments on the four pavilions, on the river and Piazza
// Cavour fronts.
for (const [id, , ring] of PARTS) {
  if (!PAVILION.has(id)) continue
  const xs = ring.map(p => p[0]), ys = ring.map(p => p[1])
  const x0 = Math.min(...xs) + 0.5, x1 = Math.max(...xs) - 0.5, front = ys[0] < 0 ? Math.min(...ys) : Math.max(...ys)
  const s = front < 0 ? -1 : 1
  const w = (x1 - x0) / 2, m = (x0 + x1) / 2, rise = 5.6
  const R = (w * w + rise * rise) / (2 * rise), a0 = Math.asin(w / R)
  const arc: XY[] = []
  for (let k = 0; k <= 8; k++) {
    const a = -a0 + (2 * a0 * k) / 8
    arc.push([m + R * Math.sin(a), 39 + R * Math.cos(a) - (R - rise)])
  }
  const shape: XY[] = [[x0, 39], ...arc.reverse(), [x1, 39]]
  extrude(trim, shape.reverse(), front - s * 1.5, front + s * 0.5, (u, v, w2) => [u, w2, v])
}

// The river front's centre: the attic and the quadriga; the Piazza Cavour
// front's lower attic with its sculpture group.
{
  // two-stage attic (photo 2: the inscribed lower stage ~28 m wide, the
  // stepped upper stage ~19 m; image 1: top at 45)
  prism(stone, rect(0.4, -74.6, 14.0, 4.4), 39, 43.0, 0.2)
  prism(trim, rect(0.4, -74.6, 14.3, 4.6), 43.0, 43.6, 0.2)
  prism(stone, rect(0.4, -74.2, 9.5, 3.6), 43.6, 44.5, 0.2)
  prism(trim, rect(0.4, -74.2, 9.8, 3.8), 44.5, 45.0, 0.2)
  const Z = 45, S = 1.4, X0 = 0.4, Y0 = -74.0
  const at = (x: number, y: number): [number, number] => [X0 + (x - X0) * S, Y0 + (y - Y0) * S]
  const box = (x: number, y: number, hx: number, hy: number, z0: number, z1: number, bv = 0, rot = 0) => {
    const [px, py] = at(x, y)
    prism(bronze, rect(px, py, hx * S, hy * S, rot), Z + (z0 - Z) * S, Z + (z1 - Z) * S, bv)
  }
  // four horses, splayed outward and rearing toward the river (photo 2)
  const horses: Array<[number, number]> = [[-3.6, -0.55], [-1.2, -0.2], [2.0, 0.2], [4.4, 0.55]]
  for (const [x, r] of horses) {
    const fx = Math.sin(r), fy = -Math.cos(r), y = -75.0
    box(x, y, 0.5, 1.6, Z + 1.9, Z + 3.3, 0.15, r)
    box(x + fx * 2.0, y + fy * 2.0, 0.32, 0.55, Z + 2.8, Z + 5.4, 0.1, r) // neck and head, raised
    box(x - fx * 1.0, y - fy * 1.0, 0.4, 0.3, Z, Z + 2.0, 0, r) // hind legs
    box(x + fx * 1.7, y + fy * 1.7, 0.3, 0.5, Z + 2.2, Z + 3.0, 0, r) // forelegs, raised
  }
  box(0.4, -72.6, 1.7, 1.2, Z, Z + 2.4, 0.2)
  const [vx, vy] = at(0.4, -72.6)
  lathe(bronze, vx, vy, [[0.7 * S, Z + 2.4 * S], [0.55 * S, Z + 4.6 * S], [0.35 * S, Z + 5.1 * S], [0.01, Z + 5.9 * S]], 5)
  box(0.4, -71.9, 3.2, 0.18, Z + 4.4, Z + 6.6) // Victory's spread wings
  prism(stone, rect(0.4, 76.0, 8.0, 3.0), 39, 42.5, 0.2)
  lathe(trim, 0.4, 77.5, [[1.6, 42.5], [1.2, 45.0], [0.01, 46.5]], 5)
}

// ---------------------------------------------------------------- write

const up = (n: V3) => (n[2] > 0.7 ? 0.4 : 1)
const PARTS_OUT = [
  // Colours from photos 2 and 3, pulled to the palette's lightness:
  // travertine, whiter cornices, grey roofs, the quadriga's green bronze.
  { part: stone, material: { ...finish('travertine', 0xe5d9c3), floodlight: (p: V3, n: V3) => (p[1] < -60 ? 1 : 0.35) * up(n) } },
  { part: trim, material: { ...PALETTE.trim, floodlight: (p: V3, n: V3) => (p[1] < -60 ? 1 : 0.35) * up(n) } },
  { part: roof, material: PALETTE.roof },
  { part: glazing, material: PALETTE.window },
  { part: bronze, material: finish('verdigris-bronze', 0x7f9283) },
  { part: rustic, material: { ...finish('rusticated-travertine', 0xd3c2a4), floodlight: (p: V3, n: V3) => (p[1] < -60 ? 1 : 0.35) * up(n) } },
]
const triangles = PARTS_OUT.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Palazzo di Giustizia', PARTS_OUT, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 336.3, osm: 'relation/325578',
})
const json = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + new DataView(glb.buffer, glb.byteOffset).getUint32(12, true))))
console.log(PARTS_OUT.filter(p => p.part.triangles).map(({ part, material }, i) => `${material.name}: ${part.triangles}t ${json.accessors[json.meshes[0].primitives[i].attributes.POSITION].count}v`).join(', '))
console.log(`${triangles} triangles, ${glb.length} bytes`)
if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-palazzo-di-giustizia.glb', import.meta.url).pathname, glb)
