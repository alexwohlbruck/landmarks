/**
 * Toronto Pearson International Airport (YYZ): the NAV CANADA air traffic
 * control tower in the airfield's infield, south-west of Terminal 1 —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/tor-pearson-control-tower.ts
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centroid of
 * the OSM outline way/59429816 ("Nav Canada Control Tower",
 * building=control_tower, aeroway=tower, tower:type=aircraft_control)
 * (-79.6292701, 43.6752012). The shaft stands on the CanVec tower point
 * (node/558611648, "Toronto Pearson Control Tower", Natural Resources Canada
 * import), 12.7 m south and 1.7 m east of the anchor, inside the outline.
 *
 * Identity (photo): a tall plain round concrete shaft; a ringed balcony
 * under the head; an inverted dark funnel flaring out to the cab, the widest
 * part, dark glass lit inside at dusk; a sloping dark hat over the cab; a
 * smaller dark equipment drum on top with a white railing and masts. The
 * low operations building round its foot.
 *
 * Evidence
 * - OSM: way/59429816 (the base building's outline; no height or levels);
 *   node/558611648 (CanVec tower point).
 * - Published: 65.5 m architectural height, all-concrete (CTBUH Skyscraper
 *   Center, "Pearson International Airport Control Tower",
 *   https://www.skyscrapercenter.com/building/pearson-international-airport-control-tower/47340;
 *   it gives 2004 for completion where Aviation Today, "NAV CANADA: towers
 *   big and small" (2003), has the tower opening in 1998, so the date is in
 *   doubt but the concrete structure rules out the steel-cored 70 m apron
 *   tower on Terminal 1).
 * - Photo (Wikimedia Commons, EVIDENCE): D-AIVB_at_YYZ_20260701.jpg, VynedJ,
 *   CC BY 4.0 (the tower behind a taxiing A350, from the Terminal 1 apron
 *   to the south-west: every stage of the shaft and head).
 *   No open lidar in Canada (docs/evidence.md).
 * - Stages, photo-scaled in the VynedJ photo from the shaft's width taken as
 *   7 m and the published 65.5 m top: balcony 46.8-48.8 (10.2 m across),
 *   funnel 48.8-55.4 (8.7 to 17.8 m), cab 55.4-59 (17.8 m), hat 59-61.5,
 *   equipment drum 61.5-65.5 (13 m), masts to 70.
 * Estimated: the shaft's 7 m diameter; the base building's height (9 m,
 *   two storeys; no photo shows it, so it is plain, with glazed bands).
 * Doubts: the base building and the tower's foot are seen in no licensed
 *   photo; the CanVec point may be a few metres off the shaft's centre.
 *   Only one licensed photo of the tower exists; the other sides are
 *   assumed round and alike.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { clean, lathe, type XY } from './clt-terminal'
import { writeModel, newParts } from './la-lax-tom-bradley-terminal'
import { outlineBlock } from './tor-pearson-terminal-1'

export const ANCHOR = { lng: -79.6292701, lat: 43.6752012 }
export const BEARING = 0
const TOWER: XY = [1.65, -12.7]

export function build() {
  const P = newParts(), dark = new Part()
  // the operations building
  outlineBlock(P, clean(BASE, 0.3), 0, 9, { glass: [[2.4, 4.4], [5.6, 7.6]], detail: false, fascia: 0.7, minEdge: 6, bay: 7 })
  const [x, y] = TOWER, seg = 16
  // the shaft and its balcony
  lathe(P.wall, x, y, [[0.01, 9], [3.5, 9], [3.5, 46.8], [0.01, 46.8]], seg)
  lathe(P.trim, x, y, [[0.01, 46.8], [5.1, 46.8], [5.1, 47.4], [3.6, 47.6], [0.01, 47.6]], seg)
  lathe(P.wall, x, y, [[0.01, 47.6], [3.6, 47.6], [3.6, 48.8], [0.01, 48.8]], seg)
  // the inverted funnel up to the cab, the cab's glass, the hat, the equipment drum
  lathe(dark, x, y, [[0.01, 48.8], [4.35, 48.8], [8.9, 55.4], [0.01, 55.4]], seg)
  lathe(P.win, x, y, [[0.01, 55.4], [8.9, 55.4], [8.9, 59], [0.01, 59]], seg)
  lathe(dark, x, y, [[0.01, 59], [9.2, 59], [6.9, 61.5], [0.01, 61.5]], seg)
  lathe(dark, x, y, [[0.01, 61.5], [6.5, 61.5], [6.5, 65.3], [0.01, 65.3]], seg)
  lathe(P.trim, x, y, [[0.01, 65.3], [6.6, 65.3], [6.6, 65.8], [6.3, 65.8], [0.01, 65.8]], seg)
  for (const [dx, dy, h] of [[2, 1.5, 70], [-2.5, -1, 69], [1, -3, 68.5]] as [number, number, number][]) lathe(P.trim, x + dx, y + dy, [[0.01, 65.8], [0.15, 65.8], [0.1, h], [0.01, h]], 6)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: P.wall, material: { ...finish('yyz-tower-concrete', 0xcdc8bd), floodlight: (p: V3, n: V3) => (n[2] > 0.6 || p[2] < 12 ? 0 : 0.5) } },
    { part: P.win, material: { name: 'window', color: 0x5f7684, roughness: 0.35 } },
    { part: dark, material: finish('yyz-tower-head', 0x56606b, 0.6) },
    { part: P.flat, material: finish('yyz-tower-roof', 0xbfc3c4) },
    { part: P.trim, material: PALETTE.trim },
  ]
  return parts
}

// OSM geometry in the model frame
// way/59429816: 18 vertices
export const BASE: XY[] = [[17.3, -29.6], [44.6, -3.6], [28.9, 12.2], [22.2, 6.3], [-8.8, 37.6], [-28.9, 18.1], [-23.6, 13.0], [-39.8, -2.1], [-14.5, -28.3], [-6.4, -21.1], [-4.2, -23.3], [-1.3, -24.6], [-0.7, -23.5], [2.0, -23.6], [4.7, -23.0], [4.0, -21.0], [6.0, -20.3], [7.5, -19.1]]

if (import.meta.main) {
  await writeModel('tor-pearson-control-tower.glb', 'Toronto Pearson Control Tower', build(), { bearing: BEARING, height: 70, maxTris: 5000, maxBytes: 250_000 })
}
