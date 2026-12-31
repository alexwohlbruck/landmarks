/**
 * Pulaski Skyway, Tonnelle Circle viaduct (1932; Sigvald Johannesson, engineer) - procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-pulaski-skyway-tonnelle.ts
 *
 * The low eastern end on concrete bents, its three through trusses over the railways, and the
 * first spans of the ramps at Tonnelle Circle. Its bents are estimated: no open photo shows them
 * well, and they are placed clear of the streets and tracks beneath.
 *
 * Built from the survey and the kit in nyc-pulaski-skyway.ts, whose header has the
 * sources, measurements, estimates and doubts.
 */
import { bent, deck, lamps, make, pier, railSpan, ramp, trussSpan } from './nyc-pulaski-skyway'

if (import.meta.main) await make('nyc-pulaski-skyway-tonnelle', 'Pulaski Skyway, Tonnelle Circle viaduct', { s0: 5000, bearing: 82.554, d0: 2.5, sink: -0.02 }, (k) => {
  pier(k, 4456, 9.4)
  trussSpan(k, 4456, 4512, undefined, 5.2)
  deck(k, 4456, 4512)
  deck(k, 4512, 5522, true)
  railSpan(k, 4513, 4576, 11.4, 8, 8.5)
  railSpan(k, 5007, 5041, 5.9, 5)
  railSpan(k, 5048, 5082, 5.9, 5)
  bent(k, 4511, [], -4)
  for (const s of [4586, 4640, 4658, 4670, 4709, 4727, 4745, 4763, 4781, 4799, 4812, 4858, 4876, 4894, 4912, 4930, 4948, 4966, 4984, 5004, 5044.5, 5084, 5102, 5117, 5175, 5190, 5206, 5224, 5246, 5276, 5294, 5312, 5330, 5348, 5366, 5393, 5414, 5501, 5516]) bent(k, s)
  bent(k, 5429, [2])
  bent(k, 5465, [2, 3])
  ramp(k, 'southeast', { from: 4, bents: [1, 3] })
  ramp(k, 'northwest', { from: 8, bents: [2, 4] })
  ramp(k, 'northeast', { from: 8, bents: [3, 6] })
  lamps(k, 4460, 5500)
})
