/**
 * Apple Union Square, 300 Post Street, San Francisco (Foster + Partners with
 * Apple, opened May 2016), on the north-east corner of Union Square at Post
 * and Stockton: procedural, CC0-1.0, no textures.
 * bun generators/sf-apple-union-square.ts
 *
 * The model includes the annex: the narrow pale block on Post between the
 * store and Williams-Sonoma (OSM way/779012330), which carries the plaza's
 * green wall. Same lot, same project (see Identity below).
 *
 * Writes models/sf-apple-union-square.glb (low) and
 * models/sf-apple-union-square.detail.glb (detail: the stone panel joints,
 * the roof's panel seams, the glass frames and door leaves, every step of
 * the interior stairs, balustrades, the fountain's relief bands, tables on
 * the terrace).
 *
 * Map frame: x east, y north, z up, metres, turned to BEARING 351.5 (the
 * Union Square street grid; model +y is compass 351.5, so Post Street is
 * model south and Stockton Street model east). Anchor: the area centroid
 * of way/332223480, lng -122.4071632, lat 37.7886727. z = 0 is the Post
 * Street sidewalk at the Stockton corner (the store's south-east corner,
 * the lowest ground under the footprint). Plan coordinates are OSM's;
 * OSM sits about 2.3 m west of the 2023 lidar here (Tiffany, Apple and the
 * annex all show the same shift), so lidar was read 2.3 m east of each
 * OSM point.
 *
 * What makes it this store, and how each is drawn
 * - A two-storey glass box under a thin, flat, pale silver roof slab that
 *   overhangs on three sides with a knife-edge fascia (tapered soffit, the
 *   top in the walls' silver-grey).
 * - The Post Street front: glass from sidewalk to roof, in four huge
 *   panes; the middle two are the 42-ft sliding doors. A solid stone end
 *   2.3 m wide at the west (dllu photo).
 * - Light silver-grey stone panel walls: the whole Stockton side, the
 *   north-east end, the west end.
 * - The lit interior seen through the glass: the light-box ceiling, the
 *   upper floor across the back half with its glass balustrade, the two
 *   stairs up the side walls, the row of ficus trees in round planters
 *   behind the north glass (translucent `glass`, see STYLE.md
 *   "Translucent glass").
 * - The north (plaza) front: three big glass panes in heavy bronze frames
 *   and a recessed door bay, opening on to the raised terrace.
 * - The back plaza (Apple's public plaza, "Apple Mini Park" in OSM): the
 *   raised deck, the terrace, the long hedge boxes along Stockton, the
 *   15 steps down to Stockton with Ruth Asawa's 1973 San Francisco
 *   Fountain (relocated here in 2016) at their foot, and the twelve white
 *   white tree planters (in the interior's white `window` material, the
 *   sixth material being taken; they glow faintly at night). The trees themselves are mapped in OSM (natural=tree,
 *   twelve nodes) and are left to the map; the deck, terrace, steps and
 *   planter tops are `path`, so the map stands those trees on them.
 * - The annex: a plain pale box 6.5 m wide on Post, 18.8 m to its
 *   parapet (19.8 above this z = 0), 53 m deep; panels with horizontal
 *   reveals and a coping band; a lit loading opening on Post (4.4 x 4.4 m,
 *   Dllu photo); rooftop plant (lidar). Its east face over the plaza is
 *   the green wall: creeping fig from the deck to the coping, 17 m long,
 *   split near its north end by a dark waterfall slot, a door at its south
 *   end (Another Believer's photos; 50 ft tall per Architect Magazine).
 *
 * Identity of the annex. OSM way/779012330 has no name or address
 * (building=yes, levels 3). The city's parcels (data.sf.gov acdm-wktn) put
 * it in lot 0295018, 300 Post St, which shares its outline with 0295017,
 * 345 Stockton (an airspace split of 2018); 340 Post is the next lot west.
 * The green wall, with the store's "Boardroom" behind it, is part of the
 * Apple project (Architect Magazine; Dezeen 21 May 2016). In the city's
 * 2010 footprints (ynuv-fyni) the strip was part of the older corner
 * building. The annex is built in its own OSM frame and moved in (AN).
 *
 * Evidence
 * - OSM (ODbL): way/779012330 (the annex, 6.5 x 53.5 m). way/332223480 (building=retail, height 15, levels 2, "Apple
 *   Union Square", 300 Post Street): 34.0 x 25.3 m. Apple Mini Park
 *   (way/481885316, place=square), the fountain (way/288512968), the
 *   steps (way/481885312, step_count 15), the twelve tree nodes
 *   (4747825635-42, 7273599916-19): plaza plan and planter positions.
 * - SF parcels (data.sf.gov acdm-wktn): lot 0295018, 300 Post St, shares
 *   its outline with 0295017, 345 Stockton (the Grand Hyatt): an airspace
 *   split of one lot in 2018.
 * - Lidar: USGS 3DEP CA_SanFrancisco_1_B23 (2023 flight, after the store
 *   opened), 0.5 m grid: roof 14.2 m above the crop minimum, flat over
 *   the whole box (14.0 above z = 0); Post sidewalk 0.2 (east) to 0.9
 *   (west) above z = 0; plaza deck 4.2, terrace and hedge tops 5.0-5.4;
 *   the steps falling 4.2 -> 2.0 over about 5 m to the Stockton sidewalk;
 *   annex parapet 18.8 above its own sidewalk (1.0 above z = 0), roof
 *   17.7, plant to 19.8 along its west half.
 * - Mapterhorn terrain: a smooth slope down to the south-east, the plaza
 *   smeared as a ramp (it does not show the deck's edge or the steps).
 * - Photos (Wikimedia Commons, all evidence):
 *   "Union Square, San Francisco December 2016.jpg", Dllu, CC BY-SA 4.0:
 *     the Post front from Macy's: the four panes, the stone west end, the
 *     roof's thin edge, the lit interior, the annex and Williams-Sonoma
 *     https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_December_2016.jpg
 *   "Back entrance of Apple Store, San Francisco (2018).jpg" and
 *     "... (2018) zoomed.jpg", Another Believer, CC BY-SA 4.0: from across
 *     Stockton: the stone Stockton wall, the roof slab and its fascia, the
 *     north glass in bronze frames and the door bay, terrace, hedges,
 *     steps, planters, fountain, green wall
 *     https://commons.wikimedia.org/wiki/File:Back_entrance_of_Apple_Store,_San_Francisco_(2018).jpg
 *     https://commons.wikimedia.org/wiki/File:Back_entrance_of_Apple_Store,_San_Francisco_(2018)_zoomed.jpg
 *   "San Francisco (2018) - 003.jpg", Another Believer, CC BY-SA 4.0: the
 *     roof's corner, its dark panels and knife edge, the annex's grooves
 *     https://commons.wikimedia.org/wiki/File:San_Francisco_(2018)_-_003.jpg
 *   "Apple Store, San Francisco 2 2017-01-16.jpg" and "... 3 ...",
 *     FASTILY, CC BY-SA 4.0: the ficus grove in white and tan planters
 *     behind the north glass; the light-box ceiling
 *     https://commons.wikimedia.org/wiki/File:Apple_Store,_San_Francisco_2_2017-01-16.jpg
 *   "Apple Store, San Francisco 1 2017-01-16.jpg", FASTILY, and "Apple
 *     Union Square San Francisco 01.jpg"/"02.jpg", Stilfehler, CC BY-SA
 *     4.0: the interior, the stair up the side wall, the upper floor's
 *     glass edge
 *     https://commons.wikimedia.org/wiki/File:Apple_Store,_San_Francisco_1_2017-01-16.jpg
 *     https://commons.wikimedia.org/wiki/File:Apple_Union_Square_San_Francisco_02.jpg
 * - Published: Foster + Partners and Apple, 2016; the Post Street doors
 *   are 42 ft (12.8 m) tall; the plaza's green wall is 50 ft tall with a
 *   waterfall; the store bridges the Grand Hyatt's basement ballroom
 *   (Dezeen 21 May 2016; Architect Magazine; Metalocus).
 *   https://www.dezeen.com/2016/05/21/foster-partners-jonathan-ive-apple-union-square-store-san-francisco/
 * - Measured: plan (OSM), roof 14.0, sidewalk and plaza levels (lidar).
 * - Estimated from the photos: roof slab 0.7 m at the edge, overhang 1.0 m;
 *   Post panes 9.2 / 6.2 / 6.2 / 9.9 m; the north front's solid east end
 *   6.5 m, three panes of 6.7 m, door bay 4 m; upper floor at the
 *   terrace level (5.0), across the back 11.6 m; stairs 2 m wide; trees
 *   about 10 m tall; fountain 4.8 m across and 1.7 m above the sidewalk.
 * - Invented/simplified: the interior's tables, display walls and video
 *   wall are left out (the detail model has the terrace tables only); the
 *   fountain's relief (a cast of San Francisco scenes) is three bands.
 * - Look-only references: none.
 * - Doubts: the map's Mapterhorn terrain smears the plaza's 3.4 m
 *   retaining edge into a ramp that runs through the store, so inside the
 *   footprint it stands up to 2.9 m over the real, level ground floor
 *   (lidar: Post sidewalk level); the terrain check reports the interior
 *   floor as buried and the slope may show through the translucent glass.
 *   The model keeps the real floor. The annex's west face (against
 *   Williams-Sonoma) and north end (behind the Hyatt) are unseen and
 *   plain. The interior layout behind the glass is simplified; the
 *   north-front split between solid and glass is read from oblique
 *   photos; the west wall is hidden against the annex and not seen.
 *
 * Night: the light-box ceiling and floors glow (`window`), as does the
 * annex's loading bay; the glass stays dark; the map's lamps light the plaza.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { welded } from './berlin-kit'
import { mat } from './berlin-konzerthaus'
import { capPoly, wallsPoly, offsetPoly, type XY } from './dc-national-cathedral'

export const ID = 'sf-apple-union-square'
export const BEARING = 351.5

// Plan (OSM, model frame) and heights (lidar, above z = 0).
const X0 = -17.0, X1 = 17.0, YS = -12.7, YN = 12.6
const ZR = 14.0, ZS = 13.3, OV = 1.0 // roof top, soffit at the walls, overhang
const ZF = 5.0 // upper floor and terrace
const ZP = 4.2 // plaza deck

// ---------------------------------------------------------------------------
// Small kit.
// ---------------------------------------------------------------------------
const rect = (x0: number, y0: number, x1: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
/** A box: four walls and a top (and the bottom if asked). */
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, bottom = false, top = true) {
  p.loft([rect(x0, y0, x1, y1, z0), rect(x0, y0, x1, y1, z1)])
  if (top) p.cap(rect(x0, y0, x1, y1, z1), true)
  if (bottom) p.cap(rect(x0, y0, x1, y1, z0), false)
}
/** A box whose sides go to `side` and whose top goes to `topPart`. */
function box2(side: Part, topPart: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
  box(side, x0, y0, z0, x1, y1, z1, false, false)
  topPart.cap(rect(x0, y0, x1, y1, z1), true)
}
/** An octagon ring: a rectangle with its corners cut by c. */
const oct = (x0: number, y0: number, x1: number, y1: number, c: number, z: number): V3[] => [
  [x0 + c, y0, z], [x1 - c, y0, z], [x1, y0 + c, z], [x1, y1 - c, z], [x1 - c, y1, z], [x0 + c, y1, z], [x0, y1 - c, z], [x0, y0 + c, z],
]
/** A box with its vertical and top edges chamfered by c. */
function bbox(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c = 0.3) {
  c = Math.min(c, (x1 - x0) / 3, (y1 - y0) / 3, (z1 - z0) / 2)
  const t = oct(x0 + c, y0 + c, x1 - c, y1 - c, c * 0.4, z1)
  p.loft([oct(x0, y0, x1, y1, c, z0), oct(x0, y0, x1, y1, c, z1 - c), t])
  p.cap(t, true)
}
/** A flat panel on a face: 's' (y = at, facing -y), 'n', 'e' (x = at, facing +x), 'w'. */
function panel(p: Part, side: 's' | 'n' | 'e' | 'w', at: number, a0: number, a1: number, z0: number, z1: number, d = 0.03) {
  if (side === 's') p.quad([a0, at - d, z0], [a1, at - d, z0], [a1, at - d, z1], [a0, at - d, z1])
  if (side === 'n') p.quad([a1, at + d, z0], [a0, at + d, z0], [a0, at + d, z1], [a1, at + d, z1])
  if (side === 'e') p.quad([at + d, a0, z0], [at + d, a1, z0], [at + d, a1, z1], [at + d, a0, z1])
  if (side === 'w') p.quad([at - d, a1, z0], [at - d, a0, z0], [at - d, a0, z1], [at - d, a1, z1])
}
/** A vertical cylinder, n sides, with its top. */
function cyl(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, n = 12, top = true) {
  const ring = (z: number, rr = r): V3[] => Array.from({ length: n }, (_, i) => [cx + rr * Math.cos((2 * Math.PI * i) / n), cy + rr * Math.sin((2 * Math.PI * i) / n), z] as V3)
  p.loft([ring(z0), ring(z1)])
  if (top) p.cap(ring(z1), true)
}
/** A tree crown: a stretched octagonal double cone, bold rather than fine. */
function crown(p: Part, cx: number, cy: number, z: number, r: number, h: number, n = 8) {
  const mid = Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), cy + r * Math.sin((2 * Math.PI * (i + 0.5)) / n), z] as V3)
  const lo = mid.map(([x, y]) => [cx + (x - cx) * 0.55, cy + (y - cy) * 0.55, z - h * 0.45] as V3)
  const hi = mid.map(([x, y]) => [cx + (x - cx) * 0.6, cy + (y - cy) * 0.6, z + h * 0.4] as V3)
  p.loft([lo, mid, hi])
  p.cap(hi, true)
  p.cap(lo, false)
}

// The twelve plaza trees (OSM nodes), in the model frame: planters go under them.
const TREES: Array<[number, number]> = [
  [-3.92, 18.5], [-0.57, 18.43], [2.62, 18.4], [5.68, 18.39],
  [-3.77, 21.05], [-0.61, 21.16], [2.48, 21.28], [5.47, 21.38],
  [-3.89, 24.0], [-0.71, 24.11], [2.37, 24.22], [5.37, 24.33],
]

// ===========================================================================
// The annex (way/779012330): built in its own OSM frame (anchor its area
// centroid, lng -122.4074163, lat 37.7887699; z = 0 its Post sidewalk, 1.0 m
// above this model's z = 0), then moved into this frame by AN.
// ===========================================================================
const AN = { dx: -20.433, dy: 13.918, dz: 1.0 }
// Plan (OSM, annex frame), counter-clockwise from the front's west corner.
const APLAN: XY[] = [[-2.93, -26.75], [3.62, -26.75], [3.31, -1.47], [3.1, 15.9], [2.9, 26.73], [2.15, 26.72], [-3.69, 26.63], [-3.52, 16.68], [-3.45, 11.63]]
const AZT = 18.8, AZR = 17.7, AZP = 3.2 // parapet, roof, plaza deck (annex frame)
const AYF = -26.75

/** x of the east face at y (it leans 0.5 m over its length). */
const eastX = (y: number) => (y < -1.47 ? 3.62 + ((3.31 - 3.62) * (y + 26.7)) / 25.23 : 3.31 + ((3.1 - 3.31) * (y + 1.47)) / 17.37)
/** A panel on the east face between y0 and y1, d off the wall. */
function east(p: Part, y0: number, y1: number, z0: number, z1: number, d = 0.03) {
  const a: V3 = [eastX(y0) + d, y0, z0], b: V3 = [eastX(y1) + d, y1, z0]
  p.quad(a, b, [b[0], y1, z1], [a[0], y0, z1])
}
/** A box standing out from the east face (a slab of depth t). */
function eastSlab(p: Part, y0: number, y1: number, z0: number, z1: number, t: number) {
  const r = (z: number): V3[] => [[eastX(y0), y0, z], [eastX(y0) + t, y0, z], [eastX(y1) + t, y1, z], [eastX(y1), y1, z]]
  p.loft([r(z0), r(z1)])
  p.cap(r(z1), true)
  p.cap(r(z0), false)
}

/** The annex block and the plaza's green wall, appended to this model's parts. */
function annex(hi: boolean, wallP: Part, leafP: Part, darkP: Part, litP: Part) {
  const wall = new Part(), leaf = new Part(), dark = new Part(), lit = new Part()
  // ===== Body: walls to the coping, roof inside the parapet ==================
  // The front wall is cut for the loading opening.
  const O0 = -1.63, O1 = 2.77, OZ = 4.4
  wallsPoly(wall, APLAN, -1, AZT, (a, b) => a[1] < -26 && b[1] < -26)
  wall.quad([-2.93, AYF, -1], [O0, AYF, -1], [O0, AYF, AZT], [-2.93, AYF, AZT])
  wall.quad([O1, AYF, -1], [3.62, AYF, -1], [3.62, AYF, AZT], [O1, AYF, AZT])
  wall.quad([O0, AYF, OZ], [O1, AYF, OZ], [O1, AYF, AZT], [O0, AYF, AZT])
  const inner = offsetPoly(APLAN, -0.35)
  // Parapet top and inner face, and the roof.
  for (let i = 0; i < APLAN.length; i++) {
    const j = (i + 1) % APLAN.length
    wall.quad([APLAN[i][0], APLAN[i][1], AZT], [APLAN[j][0], APLAN[j][1], AZT], [inner[j][0], inner[j][1], AZT], [inner[i][0], inner[i][1], AZT])
  }
  // Inner face of the parapet, facing the roof (the ring is counter-clockwise).
  for (let i = 0; i < inner.length; i++) {
    const a = inner[i], b = inner[(i + 1) % inner.length]
    wall.quad([b[0], b[1], AZR], [a[0], a[1], AZR], [a[0], a[1], AZT], [b[0], b[1], AZT])
  }
  capPoly(dark, inner, AZR, true)
  // Coping band: a slight projection round the top on the two seen faces.
  box(wall, -2.98, AYF - 0.12, AZT - 1.5, 3.67, AYF + 0.2, AZT)
  if (hi) eastSlab(wall, AYF, -1.47, AZT - 1.5, AZT, 0.1)
  // The loading opening: a lit bay 3 m deep.
  const D = 3.0
  lit.quad([O0, AYF + D, 0], [O1, AYF + D, 0], [O1, AYF + D, OZ], [O0, AYF + D, OZ])
  lit.quad([O0, AYF, 0], [O0, AYF + D, 0], [O0, AYF + D, OZ], [O0, AYF, OZ])
  lit.quad([O1, AYF + D, 0], [O1, AYF, 0], [O1, AYF, OZ], [O1, AYF + D, OZ])
  lit.quad([O0, AYF, OZ], [O0, AYF + D, OZ], [O1, AYF + D, OZ], [O1, AYF, OZ])
  box(dark, O0 + 0.05, AYF - 0.1, OZ, O1 - 0.05, AYF + 0.05, OZ + 0.25) // the head
  if (hi) box(dark, -0.4, AYF + D - 0.06, 0, 1.6, AYF + D, 2.6) // the door at the back

  // ===== Reveals (detail) =====================================================
  if (hi) {
    for (let z = 6.3; z < AZT - 1.6; z += 2.18) {
      dark.quad([-2.93, AYF - 0.012, z], [3.62, AYF - 0.012, z], [3.62, AYF - 0.012, z + 0.06], [-2.93, AYF - 0.012, z + 0.06])
      east(dark, AYF + 0.05, -1.6, z, z + 0.06, 0.012)
    }
    for (const x of [O0 - 0.0, O1]) dark.quad([x - 0.03, AYF - 0.012, OZ + 0.25], [x + 0.03, AYF - 0.012, OZ + 0.25], [x + 0.03, AYF - 0.012, AZT - 1.5], [x - 0.03, AYF - 0.012, AZT - 1.5])
  }

  // ===== Green wall ===========================================================
  const G0 = -1.4, G1 = 15.8, GW0 = 11.6, GW1 = 12.2
  eastSlab(leaf, G0 + 1.3, GW0, AZP, AZT - 0.3, 0.25)
  eastSlab(leaf, GW1, G1, AZP, AZT - 0.3, 0.25)
  eastSlab(leaf, G0, G0 + 1.3, AZP + 2.9, AZT - 0.3, 0.25)
  // The waterfall slot and the door, dark.
  east(dark, GW0, GW1, AZP, AZT - 0.3, 0.08)
  east(dark, G0, G0 + 1.3, AZP, AZP + 2.9, 0.04)
  if (hi) {
    // Frame round the wall: a slim cap and gutter line.
    eastSlab(dark, G0, G1, AZT - 0.45, AZT - 0.3, 0.32)
    for (let k = 0; k < 6; k++) { const y = G0 + 2.0 + k * 2.4; if (y > GW0 - 0.5 && y < GW1 + 0.5) continue; east(dark, y, y + 0.35, AZT - 0.9, AZT - 0.7, 0.27) }
  }

  // ===== Rooftop plant (lidar) ================================================
  box(dark, -2.6, -20.5, AZR, 0.2, -7.0, 19.8)
  box(dark, -2.6, 1.0, AZR, 0.2, 10.0, 19.5)
  if (hi) {
    box(dark, 0.8, -16.0, AZR, 2.4, -14.0, 18.9)
    for (let y = -19.5; y < -7.5; y += 1.5) box(wall, -2.4, y, 19.8, -0.0, y + 0.9, 19.95)
  }

  for (const [src, dst] of [[wall, wallP], [leaf, leafP], [dark, darkP], [lit, litP]] as Array<[Part, Part]>) {
    // Part stores glTF (x, z, -y): move by (dx, dz, -dy).
    for (let i = 0; i < src.pos.length; i += 3) dst.pos.push(src.pos[i] + AN.dx, src.pos[i + 1] + AN.dz, src.pos[i + 2] - AN.dy)
    dst.nrm.push(...src.nrm); dst.uv.push(...src.uv)
  }
}

function build(hi: boolean) {
  const stone = new Part(), glass = new Part(), roof = new Part(), lit = new Part(), leaf = new Part(), path = new Part()

  // ===== The box's solid parts =============================================
  // West end on Post (2.3 m of stone) and the west wall against the annex.
  bbox(stone, X0, YS, 0, X0 + 2.3, YS + 1.0, ZS, 0.12)
  box(stone, X0, YS, 0, X0 + 0.4, YN, ZS)
  // Stockton wall, all stone.
  box(stone, X1 - 0.5, YS, 0, X1, YN, ZS)
  // North front: solid east end, the wall under the glass, solid west end.
  const NE0 = 10.5, NG0 = -9.5, ND0 = -13.5
  box(stone, NE0, YN - 0.5, 0, X1, YN, ZS)
  box(stone, X0, YN - 0.5, 0, ND0, YN, ZS)
  box(stone, ND0, YN - 0.5, 0, NE0, YN, ZF)
  if (hi) {
    // Panel joints: shallow grooves in `roof` grey, 2.4 m bays, one
    // horizontal joint at the panels' mid height (backz photo).
    for (let y = YS + 2.3; y < YN - 0.5; y += 2.42) panel(roof, 'e', X1, y - 0.03, y + 0.03, 0.05, ZS - 0.05, 0.012)
    panel(roof, 'e', X1, YS + 0.05, YN - 0.05, 6.55, 6.62, 0.012)
    for (let x = NE0 + 2.15; x < X1 - 0.2; x += 2.15) panel(roof, 'n', YN, x - 0.03, x + 0.03, ZF, ZS - 0.05, 0.012)
    panel(roof, 'n', YN, NE0 + 0.05, X1 - 0.05, 9.1, 9.17, 0.012)
    panel(roof, 's', YS, X0 + 1.15 - 0.03, X0 + 1.15 + 0.03, 0.05, ZS - 0.05, 0.012)
    panel(roof, 's', YS, X0 + 0.05, X0 + 2.25, 6.55, 6.62, 0.012)
  }

  // ===== Roof: a thin dark slab, knife-edged, overhanging S, E and N =========
  {
    const rx0 = X0, rx1 = X1 + OV, ry0 = YS - OV, ry1 = YN + OV
    const top = rect(rx0, ry0, rx1, ry1, ZR)
    const edge = rect(rx0, ry0, rx1, ry1, ZR - 0.25)
    const soff = rect(X0, YS, X1, YN, ZS)
    stone.loft([edge, top]) // the fascia
    stone.loft([soff, edge]) // the soffit, sloping up to the edge
    stone.cap(top, true) // pale silver, like the walls (photos)
    if (hi) for (let x = rx0 + 3; x < rx1 - 1; x += 3) box(roof, x - 0.06, ry0 + 0.4, ZR, x + 0.06, ry1 - 0.4, ZR + 0.05)
  }

  // ===== Glass ==============================================================
  // Post front: four panes from the stone end to the Stockton wall.
  const GY = YS + 0.25
  const posts = [X0 + 2.3, -5.5, 0.7, 6.9, X1 - 0.5]
  glass.quad([posts[0], GY, 0], [posts[4], GY, 0], [posts[4], GY, ZS], [posts[0], GY, ZS])
  for (const x of posts.slice(1, 4)) box(roof, x - 0.07, GY - 0.02, 0, x + 0.07, GY + 0.45, ZS)
  box(roof, posts[0], GY - 0.03, ZS - 0.3, posts[4], GY + 0.3, ZS) // head
  box(roof, posts[0], GY - 0.03, 0, posts[4], GY + 0.3, 0.12) // sill
  if (hi) {
    // The sliding doors' leaves: a slim frame round each of the middle panes.
    for (const [a, b] of [[-5.5, 0.7], [0.7, 6.9]]) {
      box(roof, a + 0.07, GY - 0.06, 0.12, b - 0.07, GY - 0.02, 0.3)
      box(roof, a + 0.07, GY - 0.06, ZS - 0.5, b - 0.07, GY - 0.02, ZS - 0.3)
    }
  }
  // North front: three panes in heavy bronze frames, and the recessed door bay.
  const NY = YN - 0.25
  glass.quad([NE0, NY, ZF], [NG0, NY, ZF], [NG0, NY, ZS], [NE0, NY, ZS])
  for (let k = 0; k <= 3; k++) {
    const x = NG0 + ((NE0 - NG0) * k) / 3
    box(roof, x - 0.16, NY - 0.3, ZF, x + 0.16, NY + 0.08, ZS)
  }
  box(roof, NG0, NY - 0.3, ZS - 0.35, NE0, NY + 0.08, ZS)
  box(roof, NG0, NY - 0.3, ZF, NE0, NY + 0.08, ZF + 0.2)
  // Door bay: set back 0.9 m, glass with a bronze door frame.
  const DY = YN - 1.15
  glass.quad([NG0, DY, ZF], [ND0, DY, ZF], [ND0, DY, ZS], [NG0, DY, ZS])
  box(stone, ND0, DY, ZF, ND0 + 0.25, YN - 0.5, ZS) // reveal
  box(roof, ND0, DY - 0.1, ZS - 0.35, NG0, YN - 0.5, ZS) // head
  box(roof, -12.6, DY + 0.0, ZF, -10.6, DY + 0.08, ZF + 3.2)
  if (hi) {
    box(roof, -11.62, DY + 0.08, ZF, -11.58, DY + 0.12, ZF + 3.1)
    for (const x of [-11.75, -11.45]) box(roof, x - 0.02, DY + 0.08, ZF + 1.1, x + 0.02, DY + 0.2, ZF + 2.0)
  }

  // ===== The lit interior ===================================================
  const IX0 = X0 + 0.4, IX1 = X1 - 0.5, IY0 = YS + 0.6, IY1 = YN - 0.5
  lit.quad([IX0, IY0, 0.75], [IX1, IY0, 0.75], [IX1, IY1, 0.75], [IX0, IY1, 0.75]) // floor
  // The light-box ceiling, seen from below.
  lit.quad([IX0, IY1, 12.9], [IX1, IY1, 12.9], [IX1, IY0, 12.9], [IX0, IY0, 12.9])
  if (hi) for (let y = IY0 + 2.4; y < IY1; y += 2.4) box(roof, IX0, y - 0.05, 12.85, IX1, y + 0.05, 12.9, true, false)
  // Upper floor across the back, with its glass balustrade.
  const UY = 1.0
  box(stone, IX0, UY, ZF - 0.45, IX1, IY1, ZF, true, false)
  lit.quad([IX0, UY, ZF], [IX1, UY, ZF], [IX1, IY1, ZF], [IX0, IY1, ZF])
  const SW = 2.0 // stair width
  glass.quad([IX0 + SW, UY, ZF], [IX1 - SW, UY, ZF], [IX1 - SW, UY, ZF + 1.1], [IX0 + SW, UY, ZF + 1.1])
  if (hi) box(roof, IX0 + SW, UY - 0.03, ZF + 1.05, IX1 - SW, UY + 0.03, ZF + 1.12)
  // Two stairs up the side walls, from the front half to the upper floor.
  const steps = hi ? 17 : 6, run = 8.5
  for (const [s0, s1] of [[IX0, IX0 + SW], [IX1 - SW, IX1]]) {
    for (let k = 0; k < steps; k++) {
      const y0 = UY - run + (run * k) / steps, z1 = 0.75 + ((ZF - 0.75) * (k + 1)) / steps
      box2(stone, lit, s0, y0, z1 - (ZF - 0.75) / steps - (k === 0 ? 0 : 0.2), s1, UY, z1)
    }
    if (hi) {
      const gx = s0 === IX0 ? s1 : s0
      glass.quad([gx, UY - run, 0.75], [gx, UY, ZF], [gx, UY, ZF + 1.1], [gx, UY - run, 1.85])
    }
  }
  // The ficus grove behind the north glass, in round planters.
  for (let k = 0; k < 5; k++) {
    const x = -8.0 + k * 4.0, y = 9.3
    cyl(lit, x, y, 0.85, ZF, ZF + 0.6, hi ? 14 : 10)
    box(stone, x - 0.12, y - 0.12, ZF + 0.6, x + 0.12, y + 0.12, ZF + 3.8)
    crown(leaf, x, y, ZF + 5.0, 1.9, 3.4, hi ? 10 : 8)
    if (hi) crown(leaf, x + 0.5, y - 0.4, ZF + 6.3, 1.2, 2.0, 8)
  }

  // ===== The back plaza ======================================================
  // The raised deck (path) from the annex's green wall to the steps.
  const PY0 = YN, PY1 = 29.9, PX0 = X0, PX1 = 7.5
  box2(stone, path, PX0, PY0, 0, PX1, PY1, ZP)
  // The terrace along the whole north front (tables in the photos), with
  // its steps down to the deck at the hedge's west end, and a glass railing.
  const TY1 = PY0 + 2.6, HX0 = -1.0, HY1 = TY1 + 2.4
  box2(stone, path, PX0, PY0, ZP, PX1, TY1, ZF)
  box2(stone, path, PX1, PY0, 0, X1 - 0.4, TY1, ZF) // over the steps' side: down to the sidewalk
  for (let k = 0; k < 4; k++) box2(stone, path, -5.0, TY1, ZP, HX0, TY1 + 1.0 - k * 0.25, ZP + (ZF - ZP) * (k + 1) / 5)
  glass.quad([PX0 + 0.3, TY1, ZF], [-5.0, TY1, ZF], [-5.0, TY1, ZF + 1.05], [PX0 + 0.3, TY1, ZF + 1.05])
  if (hi) box(roof, PX0 + 0.3, TY1 - 0.03, ZF + 1.02, -5.0, TY1 + 0.03, ZF + 1.08)
  // Hedge boxes: north of the terrace out to Stockton, and along the Hyatt.
  for (const [x0, y0, x1, y1] of [[HX0, TY1, X1 - 0.4, HY1], [4.0, 25.5, 15.0, PY1]]) {
    bbox(stone, x0, y0, 0, x1, y1, ZF - 0.1, 0.12)
    box(leaf, x0 + 0.25, y0 + 0.25, ZF - 0.1, x1 - 0.25, y1 - 0.25, ZF + 0.55)
  }
  // The 15 steps down to Stockton (OSM step_count 15).
  const SX0 = PX1, SX1 = 12.9, SN = 15, zLow = 1.95
  for (let k = 0; k < SN; k++) {
    const x0 = SX0 + ((SX1 - SX0) * k) / SN, x1 = SX0 + ((SX1 - SX0) * (k + 1)) / SN
    box2(stone, path, x0, PY0 + 5.0, 0, x1, 25.5, ZP - ((ZP - zLow) * (k + 1)) / SN)
  }
  // Ruth Asawa's fountain: a bronze drum with a raised rim and a pool.
  const FX = 11.0, FY = 21.6, FR = 2.4
  cyl(roof, FX, FY, FR, 1.0, 3.55, hi ? 20 : 14, false)
  cyl(roof, FX, FY, FR + 0.08, 3.55, 3.75, hi ? 20 : 14, false)
  cyl(roof, FX, FY, FR - 0.25, 3.45, 3.75, hi ? 20 : 14, false)
  {
    const n = hi ? 20 : 14
    const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [FX + r * Math.cos((2 * Math.PI * i) / n), FY + r * Math.sin((2 * Math.PI * i) / n), z] as V3)
    const o = ring(FR + 0.08, 3.75), m = ring(FR - 0.25, 3.75)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; roof.quad(m[i], o[i], o[j], m[j]) }
    glass.cap(ring(FR - 0.25, 3.5), true) // the pool
    if (hi) {
      for (const z of [1.9, 2.5, 3.1]) cyl(roof, FX, FY, FR + 0.06, z, z + 0.22, 20, false)
      box(glass, FX - 0.15, FY - 0.15, 3.5, FX + 0.15, FY + 0.15, 4.6) // the jet
    }
  }
  // The white planters under the mapped trees (tops are path: trees stand there).
  for (const [x, y] of TREES) {
    cyl(lit, x, y, 0.8, ZP, ZP + 0.8, hi ? 16 : 10, false) // white (shares the lit interior's material)
    const n = hi ? 16 : 10
    path.cap(Array.from({ length: n }, (_, i) => [x + 0.8 * Math.cos((2 * Math.PI * i) / n), y + 0.8 * Math.sin((2 * Math.PI * i) / n), ZP + 0.8] as V3), true)
  }
  if (hi) {
    // Café tables on the terrace (photos), as plain blocks.
    for (let k = 0; k < 5; k++) box(roof, -15.5 + k * 2.4, PY0 + 1.0, ZF, -14.7 + k * 2.4, PY0 + 1.8, ZF + 0.75)
  }

  annex(hi, stone, leaf, roof, lit)

  return [
    { part: welded(stone), material: mat('apple-stone', 0xd5d2cc) },
    { part: welded(glass), material: { ...mat('glass', 0x8fc4dc, 0.2), opacity: 0.3, doubleSided: true } },
    { part: welded(roof), material: mat('roof', 0x868c91, 0.6) },
    { part: welded(lit), material: mat('window', 0xf4f1ea, 0.6) },
    { part: welded(leaf), material: mat('foliage', 0x6e8f58) },
    { part: welded(path), material: mat('path', 0xcfc9bd) },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) {
  const extras = { landmark: 'Apple Union Square', bearing: BEARING, osm: ['way/332223480', 'way/779012330'] }
  writeModel('Apple Union Square', ID, build(false), extras, 5000)
  writeModel('Apple Union Square', ID, build(true), extras, 40000, `${ID}.detail`)
}
