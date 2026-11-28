/**
 * Domus Severiana, the "Arcate severiane": the Palatine's brick
 * substructures and arcades over the Circus Maximus, Rome: procedural,
 * CC0-1.0, no textures. The ruin as it stands.
 *   bun generators/rome-domus-severiana.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 37: x runs along the
 * arcades (bearing 127), +y points north-north-east into the hill, -y
 * south-south-west to the Circus Maximus. Origin: the centroid of the OSM
 * outline relation/1861910 ("Arcate severiane") at 12.4878793, 41.8863719.
 * y = 0 is the lowest ground the map draws under it (the east end).
 *
 * Modelled: the substructure block on OSM's plan (simplified 1.2 m) up to
 * the terrace at 17 m; on the front toward the Circus the lower arcade of
 * great round arches, its crowns on one level at 13 m and their feet on the
 * ground, which rises to the west, so the western arches stand shorter (as
 * the hillside buries them); the buttress walls running out toward the
 * Circus (OSM's spurs at x 12-22); on the terrace the upper ruins stepped
 * back and up in brick with ragged stepped tops, the tall ruined hall at the
 * west the tallest mass (to 36.5 m) with its tall arched niches.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: relation/1861910 (building=yes, ruins,
 *   historic=archaeological_site, "Arcate severiane"), relation/1862169 (the
 *   same block, ruins), relation/1861937 (the strip behind, layer 1). The
 *   Terme Severiane (relation/1805359) are an archaeological-site area, not a
 *   building; the baths' remains north of the block (relation/1862173) and
 *   the "Terme di Massenzio" (relation/1861912) are separate and left out.
 * - Published (Wikipedia it "Domus Severiana"; "Palatino"): the platform
 *   built out over the slope on arcaded substructures by Septimius Severus,
 *   brick-faced concrete.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Jebulon, "Palatine Hill from Circus Maximus Rome.jpg", CC0 (the front
 *     from the Circus: the lower arcade's arches, the terrace, the stepped
 *     upper ruins);
 *     https://commons.wikimedia.org/wiki/File:Palatine_Hill_from_Circus_Maximus_Rome.jpg
 *   2 Jean-Pol Grandmont, "0 Domus Severiana - Mt Palatin - Rome.jpg", CC BY
 *     4.0 (close: the arches' brick rings, the concrete core above);
 *     https://commons.wikimedia.org/wiki/File:0_Domus_Severiana_-_Mt_Palatin_-_Rome.jpg
 * - Terrain: Mapterhorn z13 only; under the block it rises about 8 m from
 *   the east end to the west. Elevation 0.
 *
 * Numbers
 * - From OSM: the plan.
 * - Estimated from photo 1 (arch span ~7 m against the bay rhythm): the
 *   arches 6.6 m wide, 9.5 m apart, crowns at 13 m; the terrace 17 m; the
 *   upper ruins 5-19.5 m above it
 *   (reworked after review: no bare concrete caps, the west hall tallest). No published heights were found; these are
 *   photo-scaled and the least certain of the batch.
 *
 * Night: floodlit from the Circus (the front faces).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { earcut, extrude, prism, rect, save, type XY } from './dc-wwii-memorial'

const brick = new Part()
const dark = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function face(p: Part, ring: XY[], at: (u: number, v: number) => V3, dir: V3) {
  for (const [i, j, k] of earcut(ring)) tri(p, at(...ring[i]), at(...ring[j]), at(...ring[k]), dir)
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0) {
  prism(p, rect((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2), z0, z1, b)
}
const arch = (u: number, w: number, v0: number, v1: number, n = 6): XY[] => {
  const pts: XY[] = [[u - w, v0], [u + w, v0]]
  for (let k = 0; k <= n; k++) pts.push([u + w * Math.cos((Math.PI * k) / n), v1 + w * Math.sin((Math.PI * k) / n)])
  return pts
}

// The map's ground along the front, rising to the west (z13 grid).
const ground = (x: number) => Math.max(0, (30 - x) * 0.082)
const TERRACE = 17, CROWN = 13, HW = 3.3

// The substructure block on OSM's plan, to the terrace.
const PLAN: XY[] = [[-1.7, 13.2], [28.0, 13.5], [28.4, 12.4], [28.8, 5.1], [32.4, 1.6], [31.3, -3.4], [28.0, -2.3], [27.8, -12.0], [21.6, -12.6], [20.9, -11.7], [15.2, -11.3], [13.9, -12.0], [-14.0, -10.1], [-14.2, -11.7], [-19.0, -11.4], [-18.9, -10.0], [-31.1, -9.3], [-32.0, 3.2], [-46.1, 3.6], [-47.1, 8.3], [-42.1, 6.4], [-32.3, 7.2], [-32.2, 13.2], [-4.2, 12.6]]
extrude(brick, PLAN, 0, TERRACE, undefined, { caps: [false, true] })
// The spurs toward the Circus.
box(brick, 11.9, 14.7, -25.0, -11.5, 0, 11.0)
box(brick, 19.8, 21.9, -16.0, -11.8, 0, 12.0)

/** The block's front (lowest y) on OSM's plan at x, within ±HW. */
function frontY(x: number) {
  let best = Infinity
  for (const xx of [x - HW, x, x + HW]) for (let i = 0; i < PLAN.length; i++) {
    const [ax, ay] = PLAN[i], [bx, by] = PLAN[(i + 1) % PLAN.length]
    if ((ax - xx) * (bx - xx) <= 0 && ax !== bx) best = Math.min(best, ay + ((by - ay) * (xx - ax)) / (bx - ax))
  }
  return best
}
// The lower arcade on the front: dark openings framed by brick rings,
// crowns level, feet on the rising ground.
for (let x = -26.5; x <= 24; x += 9.5) {
  const g = ground(x), spring = CROWN - HW
  if (spring - g < 1.0) continue
  const y = frontY(x) - 0.06
  face(dark, arch(x, HW, g, spring), (u, v) => [u, y, v], [0, -1, 0])
  const ring: XY[] = []
  for (let k = 0; k <= 8; k++) ring.push([x + (HW + 0.8) * Math.cos((Math.PI * k) / 8), spring + (HW + 0.8) * Math.sin((Math.PI * k) / 8)])
  for (let k = 8; k >= 0; k--) ring.push([x + HW * Math.cos((Math.PI * k) / 8), spring + HW * Math.sin((Math.PI * k) / 8)])
  face(brick, ring, (u, v) => [u, y - 0.15, v], [0, -1, 0])
}

// The upper ruins on the terrace, stepped back and up; bare concrete tops.
// The tall ruined hall at the west (photo 1, upper left): the tallest mass,
// its walls broken to ragged steps, its tall arched niches.
box(brick, -31.0, -12.0, -7.5, 10.0, TERRACE, TERRACE + 12.0)
box(brick, -31.0, -25.0, -7.5, 10.0, TERRACE + 12.0, TERRACE + 18.0)
box(brick, -25.0, -18.5, -5.0, 10.0, TERRACE + 12.0, TERRACE + 15.5)
box(brick, -18.5, -12.0, -7.5, 8.0, TERRACE + 12.0, TERRACE + 17.0)
box(brick, -29.5, -26.5, -3.0, 8.0, TERRACE + 18.0, TERRACE + 19.5)
// Lower ruins stepping east, with ragged tops.
box(brick, -12.0, 4.0, -2.0, 12.0, TERRACE, TERRACE + 7.0)
box(brick, -12.0, -5.0, 1.0, 12.0, TERRACE + 7.0, TERRACE + 10.0)
box(brick, 4.0, 27.0, 0.0, 12.5, TERRACE, TERRACE + 5.0)
box(brick, 8.0, 18.0, 4.0, 12.5, TERRACE + 5.0, TERRACE + 8.0)
box(brick, 21.5, 27.0, 2.0, 12.5, TERRACE + 5.0, TERRACE + 13.0)
box(brick, 23.0, 27.0, 5.0, 12.5, TERRACE + 13.0, TERRACE + 15.0)
// Arched openings in the upper ruins' fronts.
for (const [x, y, z0, z1] of [[-27.5, -7.5, TERRACE + 1.0, TERRACE + 10.0], [-21.5, -7.5, TERRACE + 1.0, TERRACE + 9.0], [-15.5, -7.5, TERRACE + 1.0, TERRACE + 10.0], [-4.0, -2.0, TERRACE + 0.8, TERRACE + 4.0], [24.2, 2.0, TERRACE + 7.0, TERRACE + 9.5]] as [number, number, number, number][]) {
  face(dark, arch(x, 1.3, z0, z1), (u, v) => [u, y - 0.04, v], [0, -1, 0])
}

const up = (n: V3) => (n[2] > 0.7 ? 0.4 : 1)
const lit = (k: number) => (_p: V3, n: V3) => (n[1] < -0.5 ? 1 : 0.4) * k * up(n)
console.log({ brick: brick.triangles, dark: dark.triangles })
await save('rome-domus-severiana', 'Domus Severiana', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: the
  // warm Roman brick and the dark arches.
  { part: brick, material: { ...finish('severiana-brick', 0xc79b7d), floodlight: lit(1) } },
  { part: dark, material: finish('severiana-dark', 0x6d5c50) },
], { bearing: 37, osm: 'relation/1861910' })
