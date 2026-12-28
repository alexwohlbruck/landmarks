/**
 * George W. Watts Warehouse, the southern of the two tobacco warehouses of
 * Brightleaf Square, South Gregson and West Peabody Streets, Durham, North
 * Carolina, 1904. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-watts-warehouse.ts
 *
 * Writes the low model and, from the same massing, the detail model. It is
 * built with `warehouse` from dur-yuille-warehouse.ts, its twin across the
 * courtyard; that header gives the drawings, the heights and their errors.
 *
 * IDENTITY: OSM way/30284503, also tagged "Brightleaf Square". The Historic
 *   American Engineering Record drew this very building in 1977 as the Watts
 *   Warehouse, "northeast corner of Gregson and West Peabody Streets".
 * Frame: x towards South Gregson Street (128 degrees), y towards the courtyard
 *   (38 degrees), z up; placement bearing 37.56. z = 0 is the lowest ground, at
 *   the courtyard end of the Gregson Street front.
 *
 * SOURCES: HAER NC-5, Library of Congress, public domain,
 *   https://www.loc.gov/pictures/item/nc0024/; National Register nomination
 *   DH0087, https://files.nc.gov/ncdcr/nr/DH0087.pdf (also the architects).
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Brightleaf_Square,_Brightleaf,_Durham,_NC_(49140238351).jpg and
 *     (49140237961).jpg, Warren LeMay, CC0 (Gregson Street front)
 *   Brightleaf_Square_courtyard.jpg, Mx. Granger, CC0 (courtyard front)
 *   STRT011_Brightleaf_Square_DiscoverDurham.jpg, Discover Durham, CC BY 4.0 (courtyard)
 *   Aerial: NC OneMap, https://services.nconemap.gov, "free and unrestricted use".
 *
 * NOT SHOWN BY ANY PHOTO: the west end and the West Peabody Street front, which
 *   follow the 1977 drawing, with shutters as on the twin's street front. The
 *   drawing's doors open straight onto the ground there, so no docks are drawn.
 * SIGNS: this building carries no name sign; the EL RODEO board is a tenant's.
 *   Its red window awnings are drawn, as they mark the corner.
 */
import { warehouse } from './dur-yuille-warehouse'

if (import.meta.main) {
  for (const fine of [false, true]) {
    const { k } = warehouse(fine, {
      plinth: 1.4, court: 'north', shops: [5, 6], docks: [], awnings: [], shades: true,
      plant: [[-31.2, 5, 7, 2.4], [-19, 5.8, 2.1, 7], [3.5, 5.8, 2.1, 7], [26.3, 5.7, 2.2, 5.6]],
      vents: [-20, -14.8, -9, -3.7, 2.7, 8.3, 13.7, 25.3, 30.9],
    })
    delete k.swatches.gold; delete k.parts.gold
    console.log(Object.entries(k.parts).map(([n, p]) => `${n} ${p.triangles}`).join(', '))
    await k.write('dur-watts-warehouse', `dur-watts-warehouse${fine ? '.detail' : ''}.glb`, 0, 0)
  }
}
