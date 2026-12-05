/**
 * Union Square pavilion, south-west (b patisserie, formerly Bancarella
 * Caffe, with the TIX booth): procedural, CC0-1.0.
 *   bun generators/sf-union-square-kiosk-sw.ts   (writes the low and the detail model)
 *
 * The plaza's south-west pavilion on Powell Street near Geary: OSM
 * way/332500661 (the shop, height=4) and way/616479966 (building=roof, its
 * canopy: a 2 m band along the curved east front; one structure with it).
 * The TIX ticket booth (OSM node 3396453579) falls inside the same outline at
 * its north end: it is the closed north bay of this pavilion, drawn as such.
 * A glass shopfront in steel frames with a frosted sign band faces the
 * square under the canopy, which rises towards the front on round posts
 * (Stilfehler's "Bancarella Caffe Union Square" photos, taken from the east
 * with the Westin behind). The shared builder and its notes are in
 * sf-union-square-cafe-ne.ts.
 *
 * Map frame as there: x east, y north, z up, metres, bearing 351; origin the
 * area centroid of the shop's OSM way. z = 0 is the lowest ground under the
 * model; the plaza is level here (within 0.2 m).
 *
 * Measured, USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight): the roof
 * 3.5 m over the ground at the back rising to 4.2 m at the canopy's edge.
 * Estimated from Stilfehler's photos: mullions 2.4 m apart, the sign band
 * 0.7 m, the TIX bay 3.5 m at the north end, posts 3 m apart.
 * Left out: the lettering, the glass wind screens and tables in front.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - "Bancarella Caffe Union Square 01.jpg" and "02.jpg", Stilfehler, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Bancarella_Caffe_Union_Square_01.jpg
 *   https://commons.wikimedia.org/wiki/File:Bancarella_Caffe_Union_Square_02.jpg
 * - "Union Square, San Francisco December 2016.jpg", Dllu, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_December_2016.jpg
 * Also USGS NAIP (public domain). No commercial imagery.
 *
 * Doubts: Stilfehler's photos show the canopy glazed, Dllu's from above
 * read as slats; drawn slatted in the detail model. The back to Powell is
 * not photographed.
 */
import { type PavilionSpec, write } from './sf-union-square-cafe-ne'

export const SPEC: PavilionSpec = {
  id: 'sf-union-square-kiosk-sw',
  name: 'Union Square pavilion (south-west) and TIX booth',
  anchor: [-122.4080548, 37.7877733],
  shop: [[-122.4080038, 37.7878277], [-122.4080042, 37.7877911], [-122.4080057, 37.7877844], [-122.4080112, 37.7877603], [-122.4080228, 37.7877316], [-122.4080365, 37.7876981], [-122.4080861, 37.7877129], [-122.4081106, 37.7878273]],
  canopy: [[-122.4080031, 37.7877126], [-122.4080149, 37.7876917], [-122.4080365, 37.7876981], [-122.4080228, 37.7877316], [-122.4080112, 37.7877603], [-122.4080042, 37.7877911], [-122.4080038, 37.7878277], [-122.4079781, 37.7878277], [-122.4079781, 37.7878226], [-122.4079781, 37.7878181], [-122.4079785, 37.7878135], [-122.4079788, 37.7878093], [-122.407979, 37.7878041], [-122.4079797, 37.787798], [-122.4079805, 37.787792], [-122.4079813, 37.7877852], [-122.4079828, 37.7877774], [-122.4079841, 37.7877695], [-122.4079857, 37.7877633], [-122.407988, 37.7877548], [-122.4079964, 37.7877292], [-122.4079993, 37.7877211]],
  roof0: 3.73,
  roofSlope: 0.078,
  closedNorthOf: 3.5,
  wall: 0xe2e2de,
}

if (import.meta.main) await write(SPEC)
