/**
 * Union Square café pavilion, south-east: procedural, CC0-1.0.
 *   bun generators/sf-union-square-cafe-se.ts   (writes the low and the detail model)
 *
 * The plaza's south-east pavilion: OSM way/115921776 (the shop, height=5)
 * and way/616479964 (building=roof, its canopy: a fan of slats on posts
 * west and south-west of the shop, over the café tables; one structure
 * with it). It stands on the plaza's east edge near Post Street, its back
 * to Stockton. The shared builder and its notes are in
 * sf-union-square-cafe-ne.ts.
 *
 * Map frame as there: x east, y north, z up, metres, bearing 351; origin the
 * area centroid of the shop's OSM way. z = 0 is the lowest ground under the
 * model, on the Stockton side; the plaza stands 2.0 m up.
 *
 * Measured, USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight): the roof
 * 6.1 m over z = 0 at the west falling to 5.5 m at the back (3.9-4.1 m over
 * the plaza), and the canopy at the same level where the lidar catches it.
 * Estimated from Dllu's panorama (the slatted canopy over the tables, its
 * posts): posts 3 m apart, slats 0.45 m apart; the glass faces those toward
 * the square, the back closed.
 * Left out: tables, umbrellas, planters, signs.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - "Union Square, San Francisco December 2016.jpg", Dllu, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_December_2016.jpg
 * Also USGS NAIP (public domain). No commercial imagery.
 *
 * Doubts: the shop is seen only at night and from above; Stilfehler's
 * "Bancarella Caffe" photos show the south-west pavilion, not this one.
 */
import { type PavilionSpec, write } from './sf-union-square-cafe-ne'

export const SPEC: PavilionSpec = {
  id: 'sf-union-square-cafe-se',
  name: 'Union Square café pavilion (south-east)',
  anchor: [-122.4069153, 37.7879212],
  shop: [[-122.406966, 37.7879344], [-122.4069094, 37.7879522], [-122.4068855, 37.7879598], [-122.4068775, 37.7879132], [-122.4069003, 37.7879024], [-122.4068971, 37.7878846], [-122.4069151, 37.787875]],
  canopy: [[-122.4069133, 37.7879734], [-122.4070333, 37.787944], [-122.4070175, 37.7879112], [-122.4069984, 37.787882], [-122.4069763, 37.7878558], [-122.4069505, 37.7878295], [-122.4068942, 37.7878685], [-122.4068971, 37.7878846], [-122.4069151, 37.787875], [-122.406966, 37.7879344], [-122.4069094, 37.7879522]],
  roof0: 5.63,
  roofSlope: -0.067,
  wall: 0xd6d7d3,
}

if (import.meta.main) await write(SPEC)
