/**
 * Union Square kiosk, west (Park Wide Bike Rentals): procedural, CC0-1.0.
 *   bun generators/sf-union-square-kiosk-w.ts   (writes the low and the detail model)
 *
 * The plaza's west kiosk on Powell Street: OSM way/332499923 (the kiosk,
 * height=3) and way/616479967 (building=roof, the canopy east of it: a
 * slatted steel roof on posts over the steps up from Powell, its east edge
 * curved round the square; one structure with the kiosk). The kiosk is a
 * closed box of grey panels with doors, lower than the canopy. The shared
 * builder and its notes are in sf-union-square-cafe-ne.ts.
 *
 * Map frame as there: x east, y north, z up, metres, bearing 351; origin the
 * area centroid of the kiosk's OSM way. z = 0 is the lowest ground under the
 * model, at the foot of the steps to the south; the plaza under the canopy
 * stands 0.7 m up.
 *
 * Measured, USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight): the canopy
 * 3.4 m over z = 0 at the kiosk rising to 3.8 m at its east edge; the
 * kiosk's roof about 2.9 m.
 * Estimated from Dllu's panorama: posts 3 m apart, slats 0.45 m apart, the
 * kiosk's two doors.
 * Left out: the bike racks and signs, the steps and their rails (plaza).
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - "Union Square, San Francisco December 2016.jpg", Dllu, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_December_2016.jpg
 * - "Union Square and the Westin seen from Macy's, San Francisco.jpg", Dllu, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Union_Square_and_the_Westin_seen_from_Macy%27s,_San_Francisco.jpg
 * Also USGS NAIP (public domain). No commercial imagery.
 *
 * Doubts: the kiosk's walls are seen only at night; the canopy's height is
 * where the lidar catches the slats.
 */
import { type PavilionSpec, write } from './sf-union-square-cafe-ne'

export const SPEC: PavilionSpec = {
  id: 'sf-union-square-kiosk-w',
  name: 'Union Square kiosk (west)',
  anchor: [-122.408113, 37.787948],
  shop: [[-122.4081391, 37.7879768], [-122.4081294, 37.7879115], [-122.4080963, 37.7879236], [-122.4080759, 37.787931], [-122.4080783, 37.7879349], [-122.4080924, 37.787958], [-122.4081106, 37.787979], [-122.4081178, 37.7879874]],
  canopy: [[-122.4081294, 37.7879115], [-122.4081258, 37.7878872], [-122.4080007, 37.7879056], [-122.4080035, 37.7879188], [-122.4080052, 37.7879247], [-122.4080073, 37.7879316], [-122.4080096, 37.7879388], [-122.4080128, 37.7879463], [-122.4080157, 37.787953], [-122.4080187, 37.7879598], [-122.408022, 37.7879667], [-122.4080254, 37.7879731], [-122.4080287, 37.7879791], [-122.4080334, 37.7879859], [-122.4080372, 37.7879918], [-122.4080424, 37.7879992], [-122.4080488, 37.7880073], [-122.4080557, 37.7880154], [-122.4080635, 37.7880239], [-122.4080707, 37.7880315], [-122.4080789, 37.7880394], [-122.4081432, 37.7880044], [-122.4081391, 37.7879768], [-122.4081178, 37.7879874], [-122.4080924, 37.787958], [-122.4080759, 37.787931]],
  roof0: 3.44,
  roofSlope: 0.044,
  kiosk: { top: 2.9 },
  wall: 0x9d9a95,
}

if (import.meta.main) await write(SPEC)
