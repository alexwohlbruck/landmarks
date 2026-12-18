/**
 * TAKRAF-Kran 2 (east), the second of the two historic TAKRAF level-luffing
 * portal cranes kept as monuments on the quay of the Stadthafen, Rostock:
 * original procedural geometry, CC0-1.0, no textures.
 *   bun generators/rostock-stadthafen-kran-2.ts
 *
 * The same type and the same parked pose as its twin 14.6 m to the west;
 * the builder, every source, measurement and doubt are in
 * rostock-stadthafen-kran-1.ts (merge that one first). Writes
 * models/rostock-stadthafen-kran-2.glb and .detail.glb.
 *
 * Frame: x along the quay, y across it, z up, metres; bearing 357.6 (the
 * quay runs east-west on the UTM 33 grid, 2.36 degrees off true); origin on the quay at
 * the slewing axis. Anchor lng 12.128774, lat 54.093091: the axis 14.6 m
 * east of the west crane's (DOM1 column peaks; orthophoto: where the three
 * legs meet), 2.4 m south of OSM node/363321690.
 *
 * This crane's own evidence: it is the right-hand crane in Bahnfrend's
 * 2019 photo and Rimshot's 2007 photos (CC BY-SA 4.0 and 3.0; see
 * rostock-stadthafen-kran-1.ts), which show it in the same pose as its
 * twin: slewed to the land side, the jib nearly upright. The DOM1 column
 * top reads 20.3 m over the quay here against 21.1 m for the west crane,
 * within a cell; both are built alike.
 */
import { buildCrane, PARKED } from './rostock-stadthafen-kran-1'
import { saveLods } from './rostock-rathaus'

await saveLods('rostock-stadthafen-kran-2', 'TAKRAF-Kran 2, Stadthafen Rostock', buildCrane(false, PARKED), buildCrane(true, PARKED), {
  frame: 'x along the quay (UTM 33 grid east), y grid north, z up; metres; bearing 357.6; origin on the quay at the slewing axis',
  anchor: [54.093091, 12.128774],
  bearing: 357.6,
})
