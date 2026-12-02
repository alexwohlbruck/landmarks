/**
 * Vancouver International Airport (YVR): the NAV CANADA air traffic control
 * tower on the landside edge of the international terminal —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/van-yvr-control-tower.ts
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centroid of
 * the OSM outline way/923959235 (aeroway=tower, man_made=tower,
 * tower:type=air_traffic_control, height=140), a circle 14.8 m across
 * (radius 7.37-7.43 m): the head's plan (-123.1783329, 49.1949296).
 *
 * Identity (photos): a plain round mid-grey concrete shaft; a white
 * balcony ring; a dark skirt flaring out from the shaft to a tall
 * many-sided head of dark green-teal glass in tiers between dark spandrel
 * bands; the
 * cab's glass tier at the top under a dark overhanging roof, a
 * smaller drum and masts on top.
 *
 * Evidence
 * - OSM: way/923959235 (the head's plan; its height=140 is taken as feet,
 *   42.7 m, the cab's level, not metres).
 * - Published: the cab is 142 ft (43 m) above the airport surface (AIN,
 *   "Vancouver Harbour ATC cab towers high over all rest", 2008-05-21,
 *   https://www.ainonline.com/aviation-news/air-transport/2008-05-21/vancouver-harbour-atc-cab-towers-high-over-all-rest).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Control_Tower_at_Vancouver_International_Airport_(50729598021).jpg,
 *     formulanone, CC BY-SA 2.0 (the head close up: facets, tiers, spandrel
 *     bands, skirt, roof, balcony);
 *   Vancouver's_Control_Tower.jpg, FLYER19, CC BY-SA 3.0 (from the
 *     airside over the terminal);
 *   Vancouver_Airport_Tower.jpg, Sikander Iqbal, public domain (from the
 *     landside road: shaft, balcony, head).
 *   No open lidar in Canada (docs/evidence.md).
 * - Proportions photo-scaled (Iqbal, formulanone) from the head's OSM
 *   width, 14.8 m: shaft 7.8 m across; balcony 20.5-21.3 (11.2 m across);
 *   head 22.2-47 (a dark skirt sloping out from the collar 22.2-26.6, three
 *   glass tiers slightly bulging between two spandrel bands), the cab tier 43-47 on the published cab
 *   level; roof 47-48; top drum 48-50; masts to 55.
 * Estimated: the head's twelve facets (the photos show about that many);
 *   the tier heights inside the head. The shaft's foot is inside the
 *   terminal's courtyard edge; the model draws it from the ground.
 * Doubts: the overall height rests on one published cab level and photo
 *   ratios; the lead's brief gave about 60 m, which no source here
 *   supports.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe } from './clt-terminal'
import { writeModel } from './la-lax-tom-bradley-terminal'

export const ANCHOR = { lng: -123.1783329, lat: 49.1949296 }
export const BEARING = 0

export function build() {
  const concrete = new Part(), glass = new Part(), cab = new Part(), dark = new Part(), white = new Part()
  const F = 12, a0 = Math.PI / F, R = 7.4 / Math.cos(Math.PI / F) // facets: the OSM circle is the head's mid-face width
  lathe(concrete, 0, 0, [[0.01, 0], [3.9, 0], [3.9, 25.2], [0.01, 25.2]], 16)
  lathe(white, 0, 0, [[0.01, 20.5], [5.6, 20.5], [5.6, 21.3], [0.01, 21.3]], 16) // the balcony
  lathe(concrete, 0, 0, [[0.01, 21.3], [3.9, 21.3], [5.3, 22.2], [0.01, 22.2]], 16) // the collar's foot
  // the head: a dark skirt sloping out from the collar to the head's full width,
  // then dark green-teal glass in three tiers between two dark spandrel bands
  lathe(dark, 0, 0, [[0.01, 22.2], [5.4, 22.2], [R * 1.02, 26.6], [0.01, 26.6]], F, a0)
  const bulge = (z: number) => R * (1.0 + 0.025 * Math.sin((Math.PI * (z - 26.6)) / 16))
  const tiers: [number, number][] = [[26.6, 31.4], [32.6, 37.4], [38.6, 42.4]]
  let z = 26.6
  for (const [g0, g1] of tiers) {
    if (g0 > z) lathe(dark, 0, 0, [[bulge(z), z], [bulge(g0), g0]], F, a0)
    lathe(glass, 0, 0, [[bulge(g0), g0], [bulge(g1), g1]], F, a0)
    z = g1
  }
  lathe(dark, 0, 0, [[bulge(z), z], [R, 42.6]], F, a0)
  lathe(cab, 0, 0, [[R, 42.6], [R * 1.04, 47]], F, a0) // the cab, leaning out
  lathe(dark, 0, 0, [[0.01, 47], [R * 1.1, 47], [R * 1.1, 47.6], [R * 0.75, 48.1], [0.01, 48.1]], F, a0)
  lathe(dark, 0, 0, [[0.01, 48.1], [3.6, 48.1], [3.6, 50], [0.01, 50]], 12)
  lathe(white, 0, 0, [[0.01, 50], [3.7, 50], [3.7, 50.3], [0.01, 50.3]], 12)
  for (const [dx, dy, h] of [[1.5, 1, 55], [-2, -0.5, 54], [0.5, -2.4, 53]] as [number, number, number][]) lathe(white, dx, dy, [[0.01, 50.3], [0.14, 50.3], [0.09, h], [0.01, h]], 6)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: concrete, material: { ...finish('yvr-tower-concrete', 0xb4b4b0), floodlight: (p: V3, n: V3) => (n[2] > 0.6 ? 0 : 0.4) } },
    { part: glass, material: { name: 'window', color: 0x3f6a6e, roughness: 0.35 } },
    { part: cab, material: { name: 'window-2', color: 0x4d7f84, roughness: 0.35 } },
    { part: dark, material: finish('yvr-tower-head', 0x4b5559, 0.6) },
    { part: white, material: PALETTE.trim },
  ]
  return parts
}

if (import.meta.main) {
  await writeModel('van-yvr-control-tower.glb', 'Vancouver International Airport Control Tower', build(), { bearing: BEARING, height: 55, maxTris: 5000, maxBytes: 250_000 })
}
