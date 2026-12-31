/**
 * Pulaski Skyway, Jersey City viaduct (1932; Sigvald Johannesson, engineer) - procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-pulaski-skyway-jersey-city.ts
 *
 * Arched deck trusses falling from the Hackensack towards the railways, with the ramp from Broadway
 * climbing between the roadways at station 3792.
 *
 * Built from the survey and the kit in nyc-pulaski-skyway.ts, whose header has the
 * sources, measurements, estimates and doubts.
 */
import { deck, lamps, make, piers, ramp, spans, trussSpan } from './nyc-pulaski-skyway'

if (import.meta.main) await make('nyc-pulaski-skyway-jersey-city', 'Pulaski Skyway, Jersey City viaduct', { s0: 3800, bearing: 77.184, d0: 1.55, sink: -0.03 }, (k) => {
  for (const [a, b] of spans(3112.5, 4456)) trussSpan(k, a, b)
  piers(k, 3113, 4455)
  deck(k, 3112.5, 4456)
  ramp(k, 'broadway', { from: 1, bents: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], stone: false })
  lamps(k, 3113, 4456)
})
