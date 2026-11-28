/**
 * Institut du monde arabe (Jean Nouvel with Architecture-Studio, 1981–87) —
 * procedural, CC0-1.0, no textures. bun generators/paris-institut-du-monde-arabe.ts
 *
 * Frame: bearing 46°. +y points north-east to the Seine (the curved glass
 * wing), −y south-west to the parvis (the moucharabieh face), +x along the
 * 77 m south face toward the south-east. Anchor: the area centroid of
 * way/22870791, lng 2.3572519, lat 48.8489491.
 *
 * Covers and replaces: way/22870791 only (building=yes, height 32, 12
 * levels). OSM maps no parts; its outline already carries the slot between
 * the wings and the square patio as a notch. The five skylight parts
 * (way/1304720198–202) lie in the parvis, clear of the building.
 *
 * Evidence
 * - OSM (measured): the outline in this frame — the south block y −15…−2.7,
 *   x −43.3…33.8; the slot 3.5 m wide from the north wing's tip (x −33) to
 *   the patio; the patio 15.3 × 15.3 m; the north wing from y 2 to 19.7 with
 *   its curved river face; the east part full depth. Height 32 (OSM).
 * - Plan check: "Paris - Orthophotographie - 2018 - Campus de Jussieu 01.jpg",
 *   IGN BD ORTHO via Wikimedia Commons, Licence Ouverte (2D orthophoto, used
 *   for the plan only): the knife-edge tip of the north wing, the slot, the
 *   dark open patio and the pale paved roof terrace round it.
 *   https://commons.wikimedia.org/wiki/File:Paris_-_Orthophotographie_-_2018_-_Campus_de_Jussieu_01.jpg
 * - Photos:
 *   · "Institut du Monde Arabe" (Flickr 207540716), sheilaellen, CC BY 2.0 —
 *     the south face from the west across the parvis: a full-height grid of
 *     square silver panels, each a dark square cell with its iris.
 *     https://www.flickr.com/photos/66691654@N00/207540716
 *   · "Institut du Monde Arabe" (Flickr 2822799318), Lauren Manning, CC BY
 *     2.0 — the curved glass wing and the glazed, framed end block.
 *     https://www.flickr.com/photos/28541331@N00/2822799318
 *   · "Institut du Monde Arabe au bord de la Seine.jpg", Guilhem Vellut,
 *     CC BY 2.0 — the Seine face from the tip of the Île Saint-Louis.
 *     https://commons.wikimedia.org/wiki/File:Institut_du_Monde_Arabe_au_bord_de_la_Seine.jpg
 *   · "Institut du monde arabe at Paris (27935870172).jpg", Guilhem Vellut,
 *     CC BY 2.0 — from the Pont de Sully, the curved glass face.
 *     https://commons.wikimedia.org/wiki/File:Institut_du_monde_arabe_at_Paris_(27935870172).jpg
 *   · "Paris Pont de Sully IMA dsc04039.jpg", David Monniaux, CC BY-SA 3.0 —
 *     the river face: light reflective glass in horizontal bands.
 *     https://commons.wikimedia.org/wiki/File:Paris_Pont_de_Sully_IMA_dsc04039.jpg
 * - Estimated: the body 30.2 m with the rooftop pavilion to 33.3 m and the
 *   west end box to 33.8 m (OSM height 32; the end box a little higher in
 *   the Pont de Sully photo); the moucharabieh grid as 21 × 8 panels of about
 *   3.6 m (photo: about 8–9 rows from the parvis to the top), each a 2.8 m
 *   grey cell (window, pulled lighter to #7b8b99: the panels read silver-grey)
 *   with a 1.2 m pale square for its central diaphragm; glass bands every three storeys.
 * - Ground: Mapterhorn 4.9–6.5 m over the footprint (the Seine side lower);
 *   y = 0 at the lowest; the parvis side sinks about 1.5 m.
 * - Simplified: the 240 moucharabiehs' fine diaphragms (each panel's many
 *   small irises) are drawn as one bold square cell and one central square per panel;
 *   the river face's printed glass and mullions as light glass with a few
 *   pale bands; the west stair tower and the parvis entrance kiosks are
 *   left out.
 * - Night: the moucharabieh cells (`window`) and the glass (`window-2`)
 *   glow, as the building does after dark.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { save } from './dc-white-house'
import { type XY, capPoly } from './nyc-570-lexington'
import { box } from './paris-sacre-coeur'

const alu = new Part(), cell = new Part(), glass = new Part(), white = new Part(), roof = new Part()

const H = 30.2

// The outline (OSM way/22870791 in this frame, the long faces straightened),
// counter-clockwise from the south-west corner.
const OUT: XY[] = [
  [-43.3, -15.0], [33.8, -15.0], [32.2, 19.7], [28.5, 19.7], [18.7, 19.5], [11.3, 19.3], [4.9, 18.7], [-1.5, 17.6],
  [-5.9, 16.8], [-13.0, 14.7], [-15.3, 13.6], [-19.0, 11.6], [-21.3, 9.8], [-33.1, 1.2],
  // the slot, east to the patio, round the patio, and back west
  [5.7, 2.2], [5.7, 8.0], [21.0, 8.0], [21.0, -7.3], [5.7, -7.3], [5.7, -1.4], [-32.8, -2.6], [-43.2, -2.7],
]

/** A point `s` along a→b at height z, `d` out from the wall (outward = right of a→b, ring counter-clockwise). */
function wallFrame(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  const n: V3 = [uy, -ux, 0]
  const at = (s: number, z: number, d = 0): V3 => [a[0] + ux * s + n[0] * d, a[1] + uy * s + n[1] * d, z]
  const rect = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => p.quad(at(s0, z0, d), at(s1, z0, d), at(s1, z1, d), at(s0, z1, d))
  return { L, n, at, rect }
}

for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length]
  const w = wallFrame(a, b)
  if (i === 0) {
    // ---- The south face: the moucharabieh grid. Silver wall, a dark square
    // cell per panel, and the panel's central iris.
    w.rect(alu, 0, w.L, 0, H, 0)
    const NC = 21, NR = 8, cw = w.L / NC, z0 = 1.4, rh = (H - 0.9 - z0) / NR
    const c = 2.8, ir = 0.6
    for (let k = 0; k < NC; k++) for (let r = 0; r < NR; r++) {
      const sm = cw * (k + 0.5), zm = z0 + rh * (r + 0.5)
      w.rect(cell, sm - c / 2, sm + c / 2, zm - c / 2, zm + c / 2, 0.05)
      // the central diaphragm: a bold pale square in the cell
      w.rect(white, sm - ir, sm + ir, zm - ir, zm + ir, 0.1)
    }
    // the pale frame lines that group the panels in threes
    for (let k = 0; k <= NC; k += 3) { const s = Math.min(w.L - 0.25, Math.max(0.25, cw * k)); w.rect(white, s - 0.25, s + 0.25, 0, H, 0.08) }
    for (const z of [z0 - 0.4, H - 0.5]) w.rect(white, 0, w.L, z - 0.3, z + 0.3, 0.08)
    continue
  }
  // ---- Every other face: light glass, with pale bands every three storeys
  // and a mullion every ~7 m on the long faces.
  w.rect(glass, 0, w.L, 0, H, 0)
  const outside = i <= 12 || i >= 20 // the river face and the ends (not the slot or the patio)
  if (!outside) continue
  for (const z of [7.6, 15.1, 22.6]) w.rect(white, 0, w.L, z - 0.3, z + 0.3, 0.06)
  w.rect(white, 0, w.L, H - 1.0, H, 0.06)
  if (w.L > 9) { const k = Math.round(w.L / 7.2); for (let j = 1; j < k; j++) { const s = (w.L * j) / k; w.rect(white, s - 0.22, s + 0.22, 0, H - 1.0, 0.06) } }
}
capPoly(roof, OUT, H)

// ---- The roof terrace: pale paving round the patio's north and east sides
// and over the east part, with the glazed rooftop pavilion (the restaurant)
// on the river side and a low parapet along the river face.
const TER: XY[] = [[5.7, 8.0], [21.0, 8.0], [21.0, -7.3], [21.0, -14.6], [33.4, -14.6], [31.9, 19.3], [5.7, 18.4]]
capPoly(white, TER, H + 0.15)
{
  // terrace slab edge
  for (let i = 0; i < TER.length; i++) {
    const a = TER[i], b = TER[(i + 1) % TER.length]
    const w = wallFrame(a, b)
    if (i === 2) continue
    w.rect(white, 0, w.L, H, H + 0.15, 0)
  }
}
box(glass, 23.0, 31.0, 10.0, 18.6, H + 0.15, H + 2.8, roof)
box(white, 22.8, 31.2, 9.8, 18.8, H + 2.8, H + 3.1, roof)
// The west end of the south block rises above the rest as a framed glass box
// with a solid top band (photo from the Pont de Sully: a few metres higher).
box(glass, -43.3, -38.6, -15.0, -2.7, H, H + 2.2, false)
box(alu, -43.3, -38.6, -15.0, -2.7, H + 2.2, H + 3.6, roof)

console.log({ alu: alu.triangles, cell: cell.triangles, glass: glass.triangles, white: white.triangles, roof: roof.triangles })
if (import.meta.main) await save('paris-institut-du-monde-arabe', 'Institut du monde arabe', [
  { part: alu, material: finish('ima-aluminium', 0xbfc5ca) },
  { part: cell, material: { ...PALETTE.window, color: 0x7b8b99 } },
  { part: glass, material: windowVariant(2, 0xa9bfd1) },
  { part: white, material: finish('ima-white', 0xeef0f0) },
  { part: roof, material: PALETTE.roof },
], { bearing: 46, osm: 'way/22870791', footprint: [77.2, 34.8], height: H + 3.6 })
