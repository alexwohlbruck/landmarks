/**
 * Castillo de San Salvador de la Punta, La Habana (1589–1600, rebuilt after
 * 1762): the low bastioned fort at the end of the Malecón, on the west side
 * of the harbour mouth facing the Morro. Plain battered walls of pale coral
 * stone over a whitewashed foot, four bastions with cannon platforms, two
 * round garitas with white domes on the southern salients, and a low
 * tiled range inside. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-castillo-de-la-punta.ts
 * Uses the fort kit in hav-castillo-real-fuerza.ts (merge that first).
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -82.357576,
 * 23.146166 = area centroid of OSM way/23870781 (building=castle).
 *
 * Plan (OSM, exact as tagged): the outline way/23870781, with each garita's
 * round bulge (way/319670508, way/319670509, 4.4 m across) replaced by its
 * salient corner and drawn as a garita; the courtyard is the open quad
 * inside part way/319670510; the four bastions are parts 319670513 (SW),
 * 319670514 (SE), 319670515 (NW) and 319670516 (NE, "Baluarte Texeda").
 *
 * Heights:
 *  - OSM: bastions height 5, ranges 4, way/319670511 height 6 (hipped),
 *    way/317322297 height 6, way/319670512 height 4 (hipped), garitas 8
 *    (dome).
 *  - Drawn, from OSM checked against Highsmith's and Hughes's photos
 *    (scaled by the garita, about 3 m across): terreplein 4.6, parapet top
 *    5.4 (the walls stand a little over OSM's 5 m above the rock outside);
 *    the hipped range's eaves 6.4 and ridge 8.6 (its tiled hips and eaves
 *    show over the parapet in Highsmith's photo, so above OSM's 6); the
 *    small south block 6.0; the east range's eaves 6.0 and ridge 7.9.
 *  - Estimated from the photos: the whitewashed foot 0.6 m, the scarp's
 *    batter (about 1 in 12), the garita drum 3.9 m across (Hughes's close
 *    photo: 3.5–4 m) and 3.0 m tall on a corbel springing 2.6 m under the
 *    parapet top, white dome and finial to 11.3, about 6 m over the parapet
 *    (OSM's 8 is low against the photos).
 *
 * Ground: Mapterhorn z12 only (about 30 m a pixel); it shows the site as a
 * gentle 2–3.5 m rise from the Malecón, matching the photos (the fort stands
 * on low ground with no moat water). Walls down to y = 0; elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Castillo de San Salvador de la Punta DSC0781s.jpg, P. Hughes,
 *    CC BY-SA 4.0 (SE salient and its garita, the south front)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_San_Salvador_de_la_Punta_DSC0781s.jpg
 *  - Castillo de San Salvador de la Punta, Havana, Cuba LCCN2010638714.tiff,
 *    Carol M. Highsmith, public domain (the south front, both garitas, the
 *    tiled roof showing over the wall)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_San_Salvador_de_la_Punta,_Havana,_Cuba_LCCN2010638714.tiff
 *  - Castillo de San Salvador de la Punta DSC01708 (26560951259).jpg,
 *    Elizabeth K. Joseph, CC BY 2.0 (the north side from the seafront)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_San_Salvador_de_la_Punta_DSC01708_(26560951259).jpg
 *  - Castillo de la Punta.jpg, Angelo Lucia, CC BY-SA 3.0 (the whole fort
 *    from the Morro across the channel)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_la_Punta.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the courtyard's inner faces, the gate and the inside of the
 * ranges have no usable photo; the cannons on the platforms are left out;
 * OSM's ranges at height 4 sit under the 4.2 m terreplein and are drawn as
 * part of it.
 */
import { Part } from './mesh'
import { PALETTE } from './palette'
import { at, ccw, offset, prism, save, type XY } from './atl-flatiron-building'
import { capWithHole, coralStone, courtWalls, garita, hipQuad, OPENING, parapet, scarp } from './hav-castillo-real-fuerza'

const ANCHOR = { lng: -82.357576, lat: 23.146166 }

// the garita salients (centres of OSM's circles)
const GSE: XY = [27.5, -42.4], GSW: XY = [-36.2, -27.1]
const OUTLINE: XY[] = ccw([GSE, [12.83, -35.21], [15.6, -28.25], [5.2, -25.19], [-13.22, -23.25], [-16.61, -22.56], [-17.01, -26.89], GSW, [-32.25, -1.93], [-23.16, -1.77], [-24.79, 26.83], [-31.59, 26.84], [-39.19, 49.8], [-18.51, 43.96], [-17.06, 31.82], [27.46, 9.03], [34.64, 16.54], [54.98, 10.15], [38.66, -4.27], [32.1, 0.22], [27.65, -6.25], [26.64, -8.43], [22.45, -17.56], [30.6, -21.91]])
const COURT: XY[] = ccw([[19.02, -2.33], [-13.66, 13.01], [-12.49, -10.93], [-12.59, -12.7], [-12.68, -14.14], [11.65, -17.18], [13.05, -15.31]])
const R0511: XY[] = [[-13.22, -23.25], [5.2, -25.19], [5.9, -18.65], [-12.53, -16.7]]
const R7322: XY[] = ccw([[5.2, -25.19], [15.6, -28.25], [17.27, -22.55], [6.79, -19.52]])
const R0512: XY[] = [[22.45, -17.56], [27.65, -6.25], [19.02, -2.33], [13.05, -15.31]]

const STONE = coralStone('punta-stone', 0xdcd6c8)
const fort = new Part(), wash = new Part(), roof = new Part(), dark = new Part()

const TERR = 4.6, PTOP = 5.4, BAT = 0.08
// ── the scarp with its whitewashed foot ──
wash.loft([at(offset(OUTLINE, BAT * TERR + 0.03), 0), at(offset(OUTLINE, BAT * (TERR - 0.6) + 0.03), 0.6)])
scarp(fort, OUTLINE, 0.6, TERR, BAT)
// ── the parapet all round, the terreplein with the courtyard open ──
{
  const inner = parapet(fort, null, OUTLINE, TERR, PTOP, 1.4, 0.35, TERR)
  capWithHole(fort, inner, COURT, TERR)
  courtWalls(fort, COURT, 0, TERR)
}

// ── the tiled range on the south front, the small block beside it, the low east range ──
// walls up past the parapet so the tiled hips and their eaves show over it, as in the photos
prism(fort, ccw(R0511), TERR, 6.4, null, 0)
hipQuad(roof, R0511, 6.4, 8.6, 0.5)
prism(fort, R7322, TERR, 6.0, fort, 0.3)
prism(fort, ccw(R0512), TERR, 6.0, null, 0)
hipQuad(roof, R0512, 6.0, 7.9, 0.5)

// ── the two garitas on the southern salients ──
for (const g of [GSE, GSW]) {
  const ang = Math.atan2(g[1] - 2, g[0])
  // set the drum's axis a little in from the salient so it sits on the wall
  const c: XY = [g[0] - Math.cos(ang) * 1.3, g[1] - Math.sin(ang) * 1.3]
  garita(fort, wash, dark, c, 2.0, PTOP - 2.6, PTOP, 3.0, ang)
}

await save('hav-castillo-de-la-punta', 'Castillo de San Salvador de la Punta', [
  { part: fort, material: STONE },
  { part: wash, material: { ...PALETTE.trim, floodlight: () => 0.6 } },
  { part: roof, material: PALETTE.terracotta },
  { part: dark, material: OPENING },
], { height: 11.3, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: 0 }, 5000)
