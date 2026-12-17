/**
 * Birkerød Gymnasium, the slab building south-west of the main building
 * (Søndervangen, Birkerød): original procedural geometry, CC0-1.0.
 * bun generators/birkerod-gymnasium-slab.ts
 *
 * A freestanding building between the main building
 * (birkerod-gymnasium) and the boarding-school block
 * (birkerod-gymnasium-kostskole). OSM maps all three as one multipolygon,
 * relation/9231304; this is its outer way/162562085. Its use isn't
 * recorded in any open source found; the photos show a workshop-like
 * shed with a boiler chimney, so it is named for its shape.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor 55.837883, 12.438511 (the outline's centroid). Built square to the
 * school's grid and placed with bearing 43, like the main building: model
 * +y runs along the slab towards the main building.
 *
 * Identity: a long low shed in pale yellow brick whose mono-pitch roof
 * rises to a clerestory band over a flat-roofed strip along its north-west
 * side (model -x); the square brick chimney stack at its south-west end,
 * beside the annex.
 *
 * Evidence (no commercial imagery):
 *  - plan: OSM way/162562085 (ODbL); the split between the shed and the
 *    flat strip, and the chimney's place, traced from the skråfoto nadir
 *    image 2025_84_40_1_0041_00004311_100mm.
 *  - heights: projected into the obliques with their camera models
 *    (looking south 2023_84_40_3_0130_00081613, north
 *    2025_84_40_2_0041_00004303_100mm): the flat strip and the south annex
 *    4.0 m, the shed's low eave 4.0 m and its high eave 7.0 m, the chimney
 *    10.5 m, each about ±0.5 m. Ground 43.6 m DVR90 (Mapterhorn).
 *  - Skråfoto: Klimadatastyrelsen, CC BY 4.0, Skraafoto STAC API.
 *  - windows: a ribbon under the low eave on the south-east, the
 *    clerestory over the strip, punched windows along the strip's
 *    north-west face; the window sizes are estimated from the same photos.
 *  - the chimney stands just outside the OSM outline, at its south-west
 *    corner, where both obliques put it.
 *
 * Ground: the heights above are measured from the ground at the walls,
 * 43.6 m DVR90. The map stands the model on the lowest ground under its
 * footprint (41.8 m on Mapterhorn) less 0.3 m, so everything is raised by
 * lift = 2.1 m and the walls run down to y = 0; the uphill walls sink into
 * the slope (`bun tools/terrain.ts check birkerod-gymnasium-slab`).
 *
 * Doubts: the shed's split line is read from the roof's change of tone; the
 * doors along the strip's face are too small in the photos to place, so none
 * is drawn.
 */
import { box, writeBuilding, type Building } from './birkerod-gymnasium-kit'

const building: Building = {
  id: 'birkerod-gymnasium-slab',
  name: 'Birkerød Gymnasium, slab building',
  anchor: [12.438511, 55.837883],
  bearing: 43,
  // Heights are above 43.6 m; the map's y = 0 is 0.3 m under the lowest ground under the footprint (41.8 m).
  lift: 2.1,
  masses: [
    // The shed: its high eave over the flat strip, with the clerestory; its low eave to the south-east.
    { name: 'shed', r: [-2.7, -23.4, 7.2, 18.0], h: 7.0, roof: { kind: 'mono', low: 'e', drop: 3.0 },
      bands: [{ z: [1.0, 2.9], sides: ['e'], kind: 'ribbon' }, { z: [4.6, 6.4], sides: ['w'], kind: 'ribbon', pitch: 1.2 }, { z: [1.1, 2.5], sides: ['n', 's'], kind: 'punched', width: 1.2, pitch: 3 }] },
    { name: 'strip', r: [-8.9, -23.4, -2.7, 24.1], h: 4.0, bands: [{ z: [1.1, 2.6], sides: ['w', 'n'], kind: 'punched', width: 1.4, pitch: 4.2 }] },
    { name: 'north-end', r: [-2.7, 18.0, 3.2, 24.1], h: 4.0, bands: [{ z: [1.1, 2.6], sides: ['n', 'e'], kind: 'punched', width: 1.4, pitch: 3.2 }] },
    { name: 'south-annex', r: [-8.7, -30.8, 2.7, -23.4], h: 4.0, bands: [{ z: [1.1, 2.6], sides: ['s', 'w'], kind: 'punched', width: 1.4, pitch: 3.2 }] },
  ],
  extras(P, detail) {
    // The chimney stack at the south-west corner, by the annex, with a pale coping.
    box(P.brick, 2.9, -25.4, 0, 4.7, -23.6, 10.2, P.trim)
    box(P.trim, 2.8, -25.5, 10.2, 4.8, -23.5, 10.5)
    if (!detail) return
    // Rooflights along the flat strip.
    for (let y = -20; y <= 20; y += 5) box(P.trim, -6.4, y, 4.0, -5.2, y + 1.2, 4.35, P.glass)
  },
}

await writeBuilding(building)
