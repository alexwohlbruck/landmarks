/**
 * Molenfeuer Ostmole (Ostmolenfeuer), the red and white pier-head light at
 * the head of the Warnemünde east pier, at the mouth of the Warnow, Rostock:
 * original procedural geometry, CC0-1.0, no textures. The counterpart of
 * rostock-westmole-leuchtfeuer across the harbour entrance.
 *   bun generators/rostock-ostmole-leuchtfeuer.ts
 *
 * The shapes come from `molenfeuer()` in rostock-westmole-leuchtfeuer.ts
 * (merge that first); this file holds the red tower's own measures. Writes
 * - models/rostock-ostmole-leuchtfeuer.glb, the low model;
 * - models/rostock-ostmole-leuchtfeuer.detail.glb: the middle rails, every
 *   mullion, plate seams, the three doors' cut corners, hinges and locks,
 *   the maker's plate, the cabinets at the foot of each stage, ladder rungs
 *   and the rungs over the dome, deflector plates over the panes, the lamp
 *   arms' struts and the third arm, the camera post, the anemometer.
 *
 * Frame: y toward the model's north, z up, metres. The door and stair face
 * the model's south; bearing 292, so they face 112 degrees true, down the
 * pier. Anchor lng 12.0911054, lat 54.1870675, the centre of OSM
 * way/710730223. z = 0 is the lowest ground under the plinth, on its seaward
 * side; the walkway at the stair's foot lies 0.6 m higher (the map's terrain
 * draws the mole as ground, rising from the rocks to 2.4 m over the sea at
 * the walkway, so elevation is 0). The pier and its rocks are not modelled.
 *
 * Which side: entering from the sea (IALA A) red is to port, the east side.
 * OSM tags this one port, red, Iso.R.4s; de.wikipedia lists Iso.R.4s for the
 * Ostmole (C 1405.1) and calls it nearly identical to the Westmole's. It
 * differs: a square plinth of 1.2 m (not a 1.65 m drum), an open steel stair
 * of seven treads, a narrower first gallery, a taller red lantern base, two
 * portholes on the back, an anemometer mast and a camera.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/710730223 (building=tower,
 *    man_made=lighthouse, "Molenfeuer Ostmole", height 14, a circle 4.2 m
 *    across), node/9400597410 (the seamark), steps way/710730224 (7 steps).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): walkway 2.5 m, dome cells
 *    15.6 m, so the dome 13.1 m or a little more over the walkway.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plinth's two southern
 *    corners give its axis, 114 degrees from grid north, 112 true.
 *  - Published: de.wikipedia.org/wiki/Molenfeuer_Warnemünde: structure
 *    12.1 m, light 14 m over the sea, range 6 nm, built 1998.
 *  - Photos (Wikimedia Commons; licences from the Commons API):
 *    Federal Waterways Engineering and Research Institute, "Rostock Ostsee
 *      (49833373957).jpg", CC BY 2.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Ostsee_(49833373957).jpg
 *      (from the Westmole, far off and level: every stage is scaled from it,
 *      63.5 px/m from the plinth top to the dome top = 12.1 m; the portholes,
 *      arms, mast, camera);
 *    Gerd Eichmann, "Warnemuende-42-Molenfeuer Ost-2023-gje.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Warnemuende-42-Molenfeuer_Ost-2023-gje.jpg
 *      (level, from the south-west: a second scale, the plinth's two faces
 *      give a 3.95 m square, the stair's reach);
 *    Lukas Beck, "Molenfeuer Ost.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Molenfeuer_Ost.jpg
 *      (2022, straight at the door: stair, plate, doors, ladders; the red);
 *    WSee, "Leuchtturm Ostmole Warnemünde 2022.JPG", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Leuchtturm_Ostmole_Warnem%C3%BCnde_2022.JPG
 *    Oberlausitzerin64, "Molenfeuer Ost Warnemünde.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Molenfeuer_Ost_Warnem%C3%BCnde.jpg
 *    Susanne Nilsson, "The red Lighthouse in Warnemünde (23324224044).jpg",
 *      CC BY-SA 2.0,
 *      https://commons.wikimedia.org/wiki/File:The_red_Lighthouse_in_Warnem%C3%BCnde_(23324224044).jpg
 *      (from the sea, north-west and above: the back, dome plates, portholes);
 *    Radomianin, "Ship light trails, Rostock.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Ship_light_trails,_Rostock.jpg
 *      (night: the red lantern, the white shaft lit by the arms).
 *  No commercial imagery. No look-only sources.
 *
 * Colours: the red of the 2022 repaint, pulled to the palette's lightness
 * (older photos show it faded to orange). The panes are `neon-ostmole-light`
 * so they glow red at night; by day they read red-grey, lighter and redder
 * than the real dark glazing, the same trade-off as the Westmole's green.
 *
 * Doubts: heights are scaled from one photo against the published 12.1 m and
 * agree with the DOM within 0.2 m. The azimuths of mast, camera and third arm
 * are from two photos, good to about 10 degrees. The railings, vane and mast
 * are thicker than they are; the year plate's figures (1998) are left out.
 */
import { saveLods } from './rostock-rathaus'
import { molenfeuer, type Molenfeuer } from './rostock-westmole-leuchtfeuer'

// heights over z = 0; the walkway is G above it (see the header)
const G = 0.6
const OST: Molenfeuer = {
  name: 'ostmole', main: 0xc9382f, light: 0x96403c,
  base: 'square', ground: G, plinth: G + 1.2, ring: [G + 1.42, 1.76], shaft: [1.68, 1.4],
  g1: [G + 6.18, G + 6.3, 2.11], g2: [G + 9.41, G + 9.53, 1.88], white: 1.4,
  lantern: [1.17, G + 11.4, G + 12.32, G + 12.5, G + 13.3, 1.22], vane: 1.0, arms: [90, 270, 350],
  portholes: [G + 4.9, G + 8.66], mast: [72, 1.38, G + 14.75], camera: 45, plates: true,
}

await saveLods('rostock-ostmole-leuchtfeuer', 'Molenfeuer Ostmole', molenfeuer(OST, false), molenfeuer(OST, true), {
  frame: 'door side south, y north, z up; metres; bearing 292; origin on the pier head at the anchor',
  anchor: [54.1870675, 12.0911054],
  bearing: 292,
})
