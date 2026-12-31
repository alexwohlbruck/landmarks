/**
 * Pulaski Skyway, Tonnelle Circle viaduct (1932; Sigvald Johannesson, engineer) - procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-pulaski-skyway-tonnelle.ts
 *
 * The low eastern end on concrete bents, its three through trusses over the railways, and the
 * first spans of the ramps at Tonnelle Circle. Its bents are estimated: no open photo shows them
 * well, and they are placed clear of the streets, paths and tracks beneath, their caps too.
 * The decks over the Circle are 1.25 m deep, for the 14 ft 1 in signed there.
 *
 * Built from the survey and the kit in nyc-pulaski-skyway.ts, whose header has the
 * sources, measurements, estimates and doubts.
 */
import { bent, deck, lamps, make, pier, railSpan, ramp, trussSpan } from './nyc-pulaski-skyway'

if (import.meta.main) await make('nyc-pulaski-skyway-tonnelle', 'Pulaski Skyway, Tonnelle Circle viaduct', { s0: 5000, bearing: 82.554, d0: 2.5, sink: -0.06 }, (k) => {
  pier(k, 4456, 9.4)
  trussSpan(k, 4456, 4512, undefined, 5.2)
  deck(k, 4456, 4512)
  deck(k, 4512, 5522, true)
  railSpan(k, 4513, 4576, 11.4, 8, 8.5)
  railSpan(k, 5007, 5041, 5.9, 5)
  railSpan(k, 5048, 5082, 5.9, 5)
  bent(k, 4511, [], -4)
  for (const s of [4586, 4640, 4658, 4668, 4712, 4730, 4745, 4763, 4781, 4799, 4812, 4858, 4876, 4894, 4912, 4930, 4948, 4966, 4984, 5004, 5044.5, 5084, 5102, 5117, 5175, 5190, 5206, 5224, 5246, 5276, 5294, 5312, 5330, 5348, 5366, 5393, 5414, 5501, 5516]) bent(k, s)
  bent(k, 5428)
  bent(k, 5468, [2, 3])
  ramp(k, 'southeast', { from: 4, bents: [1, 3], deep: 1.25 })
  ramp(k, 'northwest', { from: 8, bents: [2, 4], deep: 1.25 })
  ramp(k, 'northeast', { from: 8, bents: [3, 6], deep: 1.25 })
  lamps(k, 4460, 5500)
})
