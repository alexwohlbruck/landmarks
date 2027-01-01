/**
 * Pulaski Skyway, Newark viaduct (1932; Sigvald Johannesson, engineer) - procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-pulaski-skyway-newark.ts
 *
 * The low concrete approach from Newark, then arched deck trusses over Raymond Boulevard and
 * both spurs of the New Jersey Turnpike, whose roadways the piers stand between.
 *
 * Built from the survey and the kit in nyc-pulaski-skyway.ts, whose header has the
 * sources, measurements, estimates and doubts.
 */
import { bent, deck, lamps, make, piers, spans, trussSpan } from './nyc-pulaski-skyway'

if (import.meta.main) await make('nyc-pulaski-skyway-newark', 'Pulaski Skyway, Newark viaduct', { s0: 400, bearing: 77.205, d0: 1.72, sink: 0.02 }, (k) => {
  for (const [a, b] of spans(156, 792.5)) trussSpan(k, a, b)
  piers(k, 150, 792)
  deck(k, 156, 792.5)
  deck(k, -108, 156, true)
  for (const s of [-60, -42, -24, -6, 12, 30, 48, 66, 84, 102, 120, 138]) bent(k, s)
  lamps(k, -100, 792)
})
