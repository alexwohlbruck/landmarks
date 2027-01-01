/**
 * Pulaski Skyway, Passaic River crossing (1932; Sigvald Johannesson, engineer) - procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-pulaski-skyway-passaic.ts
 *
 * The twin of the Hackensack crossing: 350, 550 and 350 ft of black cantilever truss that rises
 * through the road into two peaks.
 *
 * Built from the survey and the kit in nyc-pulaski-skyway.ts, whose header has the
 * sources, measurements, estimates and doubts.
 */
import { deck, make, river } from './nyc-pulaski-skyway'

if (import.meta.main) await make('nyc-pulaski-skyway-passaic', 'Pulaski Skyway, Passaic River crossing', { s0: 982.5, bearing: 92.935, d0: -1.78, sink: 0.17 }, (k) => {
  river(k, 0)
  deck(k, 792.5, 1172.7)
})
