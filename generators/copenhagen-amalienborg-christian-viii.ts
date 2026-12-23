/**
 * Christian VIII's Palace (Levetzau's Palace), Amalienborg, Copenhagen:
 * the north-west one of Eigtved's four palaces (1750-60).
 *
 * Its own: ochre sandstone; dark glazed doors and gates; four broad chimneys
 * of dark brick; no clock; links with a white-plastered upper storey under
 * bright copper roofs; cellar windows only under the right-hand pavilion; a
 * back of brown-grey plaster without dormers.
 *
 * Unphotographed and so left plain: the ground floor of the back, the yard
 * sides of both links and pavilions, the low block behind the right link, and
 * the lower floors of the left side. The upper windows on the right side are
 * read from the two that show over the wing.
 *
 * Frame: y = azimuth 160.35, out of the front to the square; x = the viewer's left.
 *
 * Photos measured or compared:
 *  - Kopenhagen - Palais Levetzau - panoramio.jpg, giggel, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:Kopenhagen_-_Palais_Levetzau_-_panoramio.jpg
 *  - Amalienborg slott detalj 5.jpg, Trond Arild Ydersbond, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_slott_detalj_5.jpg
 *  - Amalienborg Palace (cropped).jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_(cropped).jpg
 *  - Amalienborg Palace 6.jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_6.jpg
 *  - Amalienborg Palace - aerial view.jpg, Rob Deutscher from Melbourne, Australia, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_-_aerial_view.jpg
 *  - Amalienborg seen from Marmorkirken.JPG, SantaC, PD
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_seen_from_Marmorkirken.JPG
 *  - Amaliegade cph.jpg, 芳蘭 徐芳蘭, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amaliegade_cph.jpg
 *  - Amalienborg slott 2.jpg, Trond Arild Ydersbond, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_slott_2.jpg
 * Names, architect and dates: https://en.wikipedia.org/wiki/Amalienborg, CC BY-SA 4.0
 *
 * Measured: plan, wings, chimney and vase places from OpenStreetMap (ODbL),
 * way/25524645 and its building:parts. Heights and bays from camera fits on
 * the frontal photos of Christian VII's Palace, checked on the others; the
 * four fronts share Eigtved's design and these heights. OSM's 19.7 m for the
 * corner pavilions is wrong: the photos give 12.1 m to the cornice and about
 * 16.3 m to the roof's peak.
 * Estimated: cornice projections, relief depth, side bays (within 0.4 m).
 * Simplified: rusticated joints, glazing bars, tiles and the carving of the
 * arms, putti, vases and reliefs. Lamps, sentry boxes, drainpipes and the
 * equestrian statue are separate things or street furniture: left out.
 */
import { PALETTE, finish } from './palette'
import { ship } from './copenhagen-rosenborg'
import { BACK, SIDE, palace, stand, type Palace } from './copenhagen-amalienborg-christian-vii'

const ID = 'copenhagen-amalienborg-christian-viii'
const M = -0.53
const dark = finish('amalienborg-tile', 0x4e5158), old = finish('amalienborg-weathered', 0xa3957c)
const spec: Palace = {
  main: { l: -24.09, r: 23.03, f: 6, b: -13.8 },
  porch: { l: -8.61, r: 7.22, f: 7.54 },
  roof: { l: -22.59, r: 21.54, f: 4.5, b: -12.3 },
  coat: {
    stone: finish('amalienborg-ochre', 0xd6c39c), render: old, old,
    white: finish('amalienborg-white', 0xeae5d9), tile: dark, door: dark, glass: PALETTE.window, sheet: PALETTE.copper, dormer: dark,
  },
  chimneys: [13.59, 7.33, -7.6, -14].map((u) => ({ u, v: -4.15, w: 1.25, d: 2.27 })),
  rendered: [false, true, false],
  faces: [
    { a: [23.03, -13.8], b: [-24.09, -13.8], attic: BACK.map((x) => 23.03 - M + x), upper: BACK.map((x) => 23.03 - M + x), trim: 'old' },
    { a: [23.02, -13.8], b: [23.03, 6], attic: SIDE, upper: SIDE.slice(0, 4) },
    { a: [-24.09, -13.8], b: [-24.09, 6], attic: SIDE },
  ],
  wings: {
    left: {
      link: [[-24.09, 5.29], [-27.3, 8.59], [-30.87, 12.25], [-36.84, 6.36], [-33.39, 2.86], [-31.66, 1.11], [-24.09, 1.12]],
      front: [[-24.09, 5.29], [-30.87, 12.25]],
      pavilion: [[-30.69, 12.42], [-36.98, 18.79], [-45.58, 10.31], [-39.29, 3.93]],
      chimney: [-39.57, 9.83],
      linkCellar: [1.5], pavilionCellar: false, street: true, faces: [], gates: [],
      skin: { front: ['stone', 'white'] },
    },
    right: {
      link: [[23.03, 5.33], [26.24, 8.41], [30.01, 12.21], [35.73, 6.43], [31.69, 2.79], [29.84, 1.21], [23.03, 1.11]],
      front: [[23.03, 5.33], [30.01, 12.21]],
      pavilion: [[29.63, 12.6], [35.68, 18.57], [45.22, 8.91], [39.17, 2.95]],
      chimney: [37.45, 10.77],
      annex: [[32.96, -1.03], [35.95, 1.92], [33.58, 4.31], [31.69, 2.79], [30.31, 1.66]],
      linkCellar: [1.5, 8.35], pavilionCellar: true, street: true, faces: [], gates: [],
      skin: { front: ['stone', 'white'] },
    },
  },
}

if (import.meta.main) {
  const extras = { landmark: "Christian VIII's Palace, Amalienborg, Copenhagen", height: 35.9 }
  ship(ID, ID, stand(palace(spec, false).parts), extras, 8000, 250_000)
  ship(ID, `${ID}.detail`, stand(palace(spec, true).parts), extras, 40000, 1_500_000)
}
