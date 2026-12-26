/**
 * Inselsteg, the footbridge to the pond island of Heide Park, Soltau:
 * procedural, CC0-1.0.
 * bun generators/heidepark-inselsteg.ts
 * Writes models/heidepark-inselsteg.glb and
 * models/heidepark-inselsteg.detail.glb.
 *
 * A level timber deck, 21 m long and 3 m wide, on dark beams and two pairs
 * of slender piers, with a plain railing: posts and one handrail.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at the anchor. y = 0 is 74.8 m NHN, just under
 * the pond.
 *
 * Sources
 * - OpenStreetMap (ODbL): way/59298612, line and wooden surface.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : deck (78.0 m) and handrail
 *   (79.0 m), the railings' distance, pond and banks.
 * - LGLN (2026), DOP20 aerial of 2026-05-02, and the one of 2024-09-06, CC BY
 *   4.0: line, width, the splayed ends at the island, and that it still stands.
 *
 * Photos (Wikimedia Commons), all evidence
 * - "Heide Park Resort , Soltau. - panoramio (51).jpg" and "(52)", Sami The
 *   Jaguar, CC BY 3.0, 26 June 2011: the whole east side from the tower;
 *   posts, handrail, beams, piers, the reddish abutment on the island.
 *
 * Measured: line, length, width, deck and handrail heights.
 * Estimated from the photos: post spacing (2.1 m), place and width of the
 * piers, depth of the beams, size of the abutments. A poplar hides the last
 * 2 m at the south bank; drawn like the rest.
 * Left out: a narrow ledge about 1 m under the deck that the 2017 heights show
 * on both sides and no photo explains; the pond, boats, planting.
 */
import { add, mul, slab, toLonLat, tube, type P2 } from './heidepark-krake'
import { frame } from './heidepark-mountain-rafting'
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const DATUM = 74.8
const NORTH: P2 = [-211.2, -138.2], SOUTH: P2 = [-209.2, -159.3]
const ANCHOR: P2 = [(NORTH[0] + SOUTH[0]) / 2, (NORTH[1] + SOUTH[1]) / 2]
const L = Math.hypot(SOUTH[0] - NORTH[0], SOUTH[1] - NORTH[1]) / 2
const DECK = 78, RAIL = 79.02, W = 1.5

const PLANKS = finish('planks', 0xa1948b)
const DARK = finish('dark-timber', 0x51403b)
const BRICK = finish('abutment', 0x8d5f53)

function build(fine: boolean) {
  const planks = new Part(), dark = new Part(), brick = new Part()
  // u runs from the island (north) to the bank, v to the east.
  const f = frame([0, 0], [SOUTH[0] - NORTH[0], SOUTH[1] - NORTH[1]])
  const q = (u: number, v: number, z: number): V3 => f.q(u, v, z - DATUM)
  const bar = (p: Part, u0: number, u1: number, v: number, hv: number, z0: number, z1: number, skip = '') =>
    slab(p, q((u0 + u1) / 2, v, (z0 + z1) / 2), mul(f.u, (u1 - u0) / 2), mul(f.v, hv), [0, 0, (z1 - z0) / 2], skip)
  bar(planks, -L, L, 0, W, DECK - 0.12, DECK)
  for (const s of [1, -1]) {
    bar(dark, -L, L, s * (W - 0.13), 0.13, DECK - 0.5, DECK - 0.12)
    bar(dark, -L, L, s * (W - 0.04), fine ? 0.06 : 0.08, RAIL - (fine ? 0.1 : 0.14), RAIL)
    const bays = fine ? 10 : 5
    for (let i = 0; i <= bays; i++) {
      const u = -L + 0.15 + (i / bays) * (2 * L - 0.3), r = fine ? 0.055 : 0.08
      bar(dark, u - r, u + r, s * (W + 0.01), r, DECK - 0.42, RAIL - 0.08, 'dD')
      // The cross beams' ends, pale under every post.
      if (fine && i && i < bays) bar(planks, u - 0.09, u + 0.09, s * (W - 0.05), 0.16, DECK - 0.62, DECK - 0.46)
    }
  }
  if (fine) for (let i = 0; i <= 10; i++) { const u = -L + 0.15 + (i / 10) * (2 * L - 0.3); bar(dark, u - 0.08, u + 0.08, 0, W - 0.2, DECK - 0.4, DECK - 0.14, 'D') }
  // Two pairs of piers in the water, each under a crosshead.
  for (const u of [-L + 6, -L + 11]) {
    bar(dark, u - 0.16, u + 0.16, 0, W - 0.1, DECK - 0.76, DECK - 0.5)
    for (const s of [1, -1]) bar(dark, u - 0.17, u + 0.17, s * (W - 0.35), 0.17, DATUM, DECK - 0.7, 'dD')
  }
  // Abutments; the island's has splayed kerbs with a low rail.
  bar(brick, -L - 0.35, -L + 0.75, 0, W + 0.12, DATUM, DECK - 0.3)
  bar(brick, L - 0.75, L + 0.35, 0, W + 0.12, DATUM, DECK - 0.3)
  for (const s of [1, -1]) {
    const a = q(-L, s * (W + 0.05), 0), b = q(-L - 2.5, s * (W + 1.25), 0), at = (k: number, z: number): V3 => { const p = add(mul(a, 1 - k), mul(b, k)); return [p[0], p[1], z - DATUM] }
    const h = mul(add(b, mul(a, -1)), 0.5), n: V3 = mul([-h[1], h[0], 0], 0.12 / Math.hypot(h[0], h[1]))
    slab(brick, at(0.5, 76.7), h, n, [0, 0, 1.2])
    if (fine) { tube(dark, [at(0, 78.45), at(1, 78.45)], [0.06, 0.06], 4, true); for (const k of [0.04, 0.5, 0.96]) tube(dark, [at(k, 77.85), at(k, 78.45)], [0.05, 0.05], 4) }
  }
  const parts = [planks, dark, brick]
  let height = 0
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) { p.pos[i] = Math.max(0, p.pos[i]); height = Math.max(height, p.pos[i]) }
  const glb = writeGlb('Inselsteg', [{ part: planks, material: PLANKS }, { part: dark, material: DARK }, { part: brick, material: BRICK }],
    { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: +height.toFixed(1) })
  const file = `heidepark-inselsteg${fine ? '.detail' : ''}`, ll = toLonLat(ANCHOR)
  Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  console.log(`${file}: ${parts.reduce((s, p) => s + p.triangles, 0)} triangles, ${glb.length} bytes; height ${height.toFixed(2)} m; anchor ${ll[0].toFixed(7)}, ${ll[1].toFixed(7)}`)
}
if (import.meta.main) for (const fine of [false, true]) build(fine)
