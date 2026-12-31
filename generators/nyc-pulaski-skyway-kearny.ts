/**
 * Pulaski Skyway, Kearny viaduct (1932; Sigvald Johannesson, engineer) - procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-pulaski-skyway-kearny.ts
 *
 * Seventeen arched deck-truss spans across South Kearny. The road parts at station 2072 for the ramp
 * that drops between the roadways and runs down through the piers to Second Street.
 *
 * Built from the survey and the kit in nyc-pulaski-skyway.ts, whose header has the
 * sources, measurements, estimates and doubts.
 */
import { deck, lamps, make, piers, ramp, spans, trussSpan } from './nyc-pulaski-skyway'

if (import.meta.main) await make('nyc-pulaski-skyway-kearny', 'Pulaski Skyway, Kearny viaduct', { s0: 1950, bearing: 89.812, d0: -1.43, sink: 0.33 }, (k) => {
  for (const [a, b] of spans(1172.7, 2731.5)) trussSpan(k, a, b)
  piers(k, 1173, 2731)
  deck(k, 1172.7, 2731.5)
  ramp(k, 'kearny', { to: 44, bents: [8, 10, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 39, 41, 43], stone: false })
  lamps(k, 1173, 2731)
})
