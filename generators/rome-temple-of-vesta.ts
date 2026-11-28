/**
 * Temple of Vesta (Tempio di Vesta), Roman Forum, Rome: procedural,
 * CC0-1.0, no textures. The ruin as it stands, with the 1930 partial
 * reconstruction.
 *   bun generators/rome-temple-of-vesta.ts
 *
 * Map frame: x east, y north, z up, metres (bearing 0: a round building).
 * Origin: the centre of the OSM site relation/1842062 at 12.4862036,
 * 41.8917018. y = 0 is the lowest ground the map draws under it.
 *
 * Modelled: the reconstructed segment on the north-west of the circle: its
 * podium (brick core, a marble slab course on top), the four Corinthian
 * columns on their arc, engaged in the solid pale marble cella wall, the
 * curved entablature over both with a broken cornice; the
 * rest of the round podium as the low concrete and brick remains OSM maps
 * (relation/1842097, the inner core; relation/1842098 and 1842103, arcs of
 * the outer ring). The House of the Vestals beside it is ground-level ruin
 * and left to the map.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the site relation/1842062 ("Tempio di
 *   Vesta", historic=archaeological_site, wikidata Q753791), a circle of
 *   radius 6.6 m; the reconstruction relation/1842088 and its columns
 *   way/131358888, 131358881, 131358899, 131358906 (on a circle of radius
 *   6.06 about (-0.03, -1.55), 13 degrees apart); the remains
 *   relation/1842097, 1842098, 1842103 (all building=yes, ruins).
 * - Published (Wikipedia en/it "Temple of Vesta"): a round temple of 20
 *   Corinthian columns on a podium about 15 m across, burnt and rebuilt
 *   last under Septimius Severus; partly reconstructed in 1930 from
 *   surviving pieces.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Tournasol7, "Temple of Vesta in Rome (3).jpg", CC BY-SA 4.0 (the
 *     reconstruction from outside, nearly square on: the podium's brick and
 *     slab course, the columns, the wall, the entablature; every height);
 *     https://commons.wikimedia.org/wiki/File:Temple_of_Vesta_in_Rome_(3).jpg
 *   2 Palickap, "Roma, Tempio di Vesta.jpg", CC BY-SA 4.0 (obliquely from
 *     below: the curve, the column stubs on the low podium beside it);
 *     https://commons.wikimedia.org/wiki/File:Roma,_Tempio_di_Vesta.jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers
 * - From OSM: the column centres and their circle, the remains.
 * - Measured on photo 1 (column height = 10 lower diameters, the shafts
 *   0.74 m): the podium 3.0 m (brick 2.5, slabs 0.5), the columns 6.2 m
 *   with their capitals, the entablature 1.25 m (a fifth of the columns)
 *   with a two-step broken top; the cella wall solid between the columns.
 * - The column rhythm follows the photo, not OSM: photo 1 puts the columns
 *   0.30 of their height apart (~1.9 m, the published 20-column ring); OSM's
 *   four circles sit 1.37 m (13 degrees) apart. The four are centred on
 *   OSM's arc.
 * - Estimated: the low remains' height (2.1-2.3 m over the lowest ground:
 *   the map's ground slopes 1.2 m across them); the reconstruction's extent
 *   along the circle (102 to 174 degrees, inside OSM's relation/1842088).
 *
 * Night: floodlit.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { extrude, prism, rect, save, smooth, type XY } from './dc-wwii-memorial'

const marble = new Part()
const trav = new Part()
const brick = new Part()

function lathe(p: Part, cx: number, cy: number, prof: [number, number][], n: number) {
  smooth(p, m => {
    m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
      const a = ((i + 0.5) / n) * Math.PI * 2
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
    })))
  }, 50)
}
const CX = -0.03, CY = -1.55, RC = 6.06
/** An annular sector between radii r0 and r1, angles a0..a1 (degrees), as a plan ring. */
function sector(r0: number, r1: number, a0: number, a1: number, n = 8): XY[] {
  const pts: XY[] = []
  for (let i = 0; i <= n; i++) { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; pts.push([CX + r1 * Math.cos(a), CY + r1 * Math.sin(a)]) }
  for (let i = n; i >= 0; i--) { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; pts.push([CX + r0 * Math.cos(a), CY + r0 * Math.sin(a)]) }
  return pts
}

// The low remains of the round podium (OSM).
const CORE: XY[] = [[5.4, 0.8], [4.3, -0.1], [4.3, -0.7], [4.0, -1.4], [3.4, -2.2], [2.6, -2.7], [1.5, -3.0], [0.5, -3.0], [0.5, -2.0], [-0.4, -1.6], [-0.9, -2.0], [-1.0, -2.8], [-3.5, -2.8], [-4.1, -2.2], [-4.5, -2.6], [-4.3, -3.2], [-4.0, -4.2], [-3.4, -4.9], [-2.6, -5.3], [-1.8, -5.6], [-0.4, -5.7], [0.6, -5.6], [1.7, -5.3], [2.4, -5.0], [3.4, -4.4], [4.3, -3.7], [5.0, -3.1], [5.3, -2.3], [5.5, -1.0]]
const ARC_E: XY[] = [[5.0, -3.1], [5.3, -2.3], [5.5, -1.0], [5.4, 0.8], [5.0, 2.0], [4.5, 2.6], [4.1, 3.1], [4.7, 3.5], [5.5, 2.6], [5.9, 1.9], [6.2, 1.0], [6.4, -0.4], [6.3, -1.8], [6.0, -2.9], [5.2, -3.9]]
const ARC_N: XY[] = [[1.5, 4.6], [0.3, 4.9], [-0.7, 4.9], [-1.6, 4.8], [-1.7, 5.4], [-0.8, 5.5], [0.2, 5.5], [1.2, 5.3], [2.0, 5.0], [2.7, 4.8]]
extrude(brick, CORE, 0, 2.1, undefined, { caps: [false, true] })
extrude(brick, ARC_E, 0, 2.3, undefined, { caps: [false, true] })
extrude(brick, ARC_N, 0, 2.3, undefined, { caps: [false, true] })

// The reconstructed segment.
const A0 = 102, A1 = 174, P = 3.0, COL = P + 6.2, ENT = COL + 1.25
extrude(brick, sector(4.6, 7.0, A0, A1), 0, P - 0.5, undefined, { caps: [false, true] })
extrude(trav, sector(4.5, 7.15, A0 - 1, A1 + 1), P - 0.5, P, undefined, { caps: [false, true] })
// The cella wall: solid pale marble right up to the column line, so the
// columns are engaged in it (photo 1).
extrude(marble, sector(5.45, 6.06, A0 + 3, A1 - 3), P, COL, undefined, { caps: [false, false] })
// The columns on OSM's places.
// The columns at the photo's rhythm (18 degrees, ~1.9 m, the 20-column
// ring), centred on OSM's four column circles (which sit 13 degrees apart).
for (const [x, y] of [111, 129, 147, 165].map(a => [CX + RC * Math.cos((a * Math.PI) / 180), CY + RC * Math.sin((a * Math.PI) / 180)]) as [number, number][]) {
  lathe(marble, x, y, [[0.48, P], [0.42, P + 0.4], [0.37, P + 0.4], [0.31, COL - 0.75], [0.42, COL - 0.15], [0.52, COL]], 8)
}
// The curved entablature and its broken cornice.
extrude(marble, sector(5.2, 6.6, A0 + 4, A1 - 4), COL, ENT, undefined, { caps: [true, true] })
extrude(marble, sector(5.2, 6.75, A0 + 10, A1 - 8, 6), ENT, ENT + 0.35, undefined, { caps: [true, true] })
extrude(marble, sector(5.3, 6.5, A0 + 20, A1 - 18, 4), ENT + 0.35, ENT + 0.65, undefined, { caps: [true, true] })

const up = (n: V3) => (n[2] > 0.7 ? 0.5 : 1)
console.log({ marble: marble.triangles, trav: trav.triangles, brick: brick.triangles })
void prism; void rect
await save('rome-temple-of-vesta', 'Temple of Vesta', [
  // Colours from photos 1 and 2, pulled to the palette's lightness.
  { part: marble, material: { ...finish('vesta-marble', 0xebe4d8), floodlight: (_p: V3, n: V3) => up(n) } },
  { part: trav, material: { ...finish('vesta-travertine', 0xd8ccb7), floodlight: (_p: V3, n: V3) => 0.9 * up(n) } },
  { part: brick, material: finish('vesta-brick', 0xc6a27f) },
], { bearing: 0, osm: 'relation/1842088' })
