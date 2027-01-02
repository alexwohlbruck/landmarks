/**
 * Leuchtturm Hoernum, Sylt, 1907. Procedural, CC0-1.0.
 * bun generators/sylt-leuchtturm-hoernum.ts (uses the kit in sylt-leuchtturm-kampen.ts)
 *
 * Frame: x east, y north, z up, metres, true north. Origin = centroid of OSM way/198473719. The state survey (LoD2, surface
 * model, aerial) has the tower 4.1 m west and 1.3 m north of that: 8.292131, 54.754091. OSM's neighbours are off the same way
 * by 1 to 4 m, so the anchor follows OSM. z = 0 is the top of the dune, flat to 0.3 m under both positions.
 *
 * Identity: tapering red iron tower with one white band, rows of eight portholes, white concrete base, all-black head with two
 * galleries, glazed lantern, pointed roof and copper ball.
 *
 * Measured. State survey 2024: concrete base about 4.4 m high, 4 m in radius at its rim. The 1969 photo (whole tower from the
 *   village, nearly level) and "@20151229 08" (far off, level), scaled to the published 34 m: band 13.4 to 18.5 m, portholes
 *   every 3.4 m from 6.2 m, gallery deck 26.9 m, upper deck 29.1 m, lantern 30.25 to 31.55 m, ball 34 m; radii 3.46 to 2.2
 *   shaft, 3.0 and 2.5 galleries, 1.8 lantern. "2012 PD 1" and "2012 PD 3a" agree to about 0.4 m.
 * Published. Height 34 m, dune 16 m, focal plane 48 m above sea, bolted cast-iron plates, two galleries
 *   (de.wikipedia.org/wiki/Leuchtturm_H%C3%B6rnum); one-storey concrete base (ibiblio Lighthouse Directory).
 * Estimated. Compass directions of portholes and aerials, +-15 degrees. A sample of the aerials as in the 2026 photos.
 * Doubts. The base is hidden by bushes in every recent photo. Its tall windows, one under each line of portholes, are from the
 *   1969 photo, three of them seen, the rest assumed; which of the eight is the door is unknown. No night photo seen.
 *
 * Sources
 *  - OpenStreetMap contributors, ODbL
 *  - Hoernum Sylt Lighthouse 01.jpg, Unukorno, CC BY 4.0,
 *    https://commons.wikimedia.org/wiki/File:Hoernum_Sylt_Lighthouse_01.jpg
 *  - Hoernum Sylt Lighthouse 03.jpg, Unukorno, CC BY 4.0,
 *    https://commons.wikimedia.org/wiki/File:Hoernum_Sylt_Lighthouse_03.jpg
 *  - Leuchtturm Hörnum 2012 PD 1.JPG, Bin im Garten, CC BY-SA 3.0,
 *    https://commons.wikimedia.org/wiki/File:Leuchtturm_Hörnum_2012_PD_1.JPG
 *  - Leuchtturm Hörnum 2012 PD 3a.JPG, Bin im Garten, CC BY-SA 3.0,
 *    https://commons.wikimedia.org/wiki/File:Leuchtturm_Hörnum_2012_PD_3a.JPG
 *  - Leuchtturm Sylt-Hörnum.jpg, Optimist4343, CC BY-SA 3.0,
 *    https://commons.wikimedia.org/wiki/File:Leuchtturm_Sylt-Hörnum.jpg
 *  - Hoernum Leuchtturm.jpg, Oberlausitzerin64, CC BY-SA 4.0,
 *    https://commons.wikimedia.org/wiki/File:Hoernum_Leuchtturm.jpg
 *  - Sylt 2021-4.jpg, -jkb-, CC BY-SA 3.0,
 *    https://commons.wikimedia.org/wiki/File:Sylt_2021-4.jpg
 *  - bDOM20 surface model, DGM1, aerial photo and LoD2 buildings of Schleswig-Holstein, GeoBasis-DE/LVermGeo SH, CC BY 4.0,
 *    https://geodaten.schleswig-holstein.de
 *  - Leuchtturm Hörnum 1969.jpg, Bundesanstalt für Wasserbau, CC BY 4.0,
 *    https://commons.wikimedia.org/wiki/File:Leuchtturm_Hörnum_1969.jpg
 *  - Hörnum Sylt Leuchtturm@20151229 08.JPG, Hajotthu, CC BY-SA 3.0,
 *    https://commons.wikimedia.org/wiki/File:Hörnum_Sylt_Leuchtturm@20151229_08.JPG
 * Look-only references: none.
 */
import { Part } from './mesh'
import { finish } from './palette'
import { at, bar, block, dish, hoop, lattice, light, porthole, railing, turn, write, type Layer } from './sylt-leuchtturm-kampen'

/** The iron shaft's radius: a straight taper from the concrete base to the gallery. */
const BASE = 4.35, DECK = 26.9
const R = (z: number) => (z < BASE ? 3.8 : 3.46 - (z - BASE) * 0.0575)

export function build(detail: boolean): Layer[] {
  const white = new Part(), red = new Part(), black = new Part(), lamp = new Part(), glass = new Part(), copper = new Part()
  const n = detail ? 64 : 24
  turn(white, [[0, 0], [4.15, 0], [4.15, 0.48], [3.8, 0.56], [3.8, 3.9], [4.02, 3.98], [4.02, 4.24], [3.3, 4.42]], n)
  turn(red, [[R(4.36), 4.36], [R(13.4), 13.4]], n)
  turn(white, [[R(13.4), 13.4], [R(18.5), 18.5]], n)
  turn(red, [[R(18.5), 18.5], [R(26.8), 26.8]], n)
  // eight portholes a storey
  for (const z of [6.2, 9.6, 12.95, 16.3, 19.75, 23.2, 25.65]) for (let i = 0; i < 8; i++)
    porthole(z > 13.4 && z < 18.5 ? white : red, glass, 26 + 45 * i, R, z, detail ? 0.5 : 0.6, detail ? 14 : 6, detail ? 0.07 : 0.1)

  for (let i = 0; i < 8; i++) light(white, glass, 26 + 45 * i, R, 0.85, 2.6, 0.7, false, 0, 0.12)

  // lower gallery: red underneath on curved brackets, black above
  hoop(red, 1.95, 2.99, DECK - 0.12, DECK - 0.02, n)
  hoop(black, 1.9, 3.03, DECK - 0.03, DECK + 0.08, n)
  const nb = detail ? 16 : 8
  for (let i = 0; i < nb; i++) {
    const az = 3.5 + (360 * i) / nb, w = detail ? 0.05 : 0.1, z0 = DECK - 1.15, seg = detail ? 5 : 2
    // a quarter-round bracket, solid between its curve, the wall and the deck
    const curve = Array.from({ length: seg + 1 }, (_, k): [number, number] => { const t = (Math.PI / 2) * (k / seg); return [R(z0) + 0.02 + 0.78 * (1 - Math.cos(t)), z0 + 1.05 * Math.sin(t)] })
    const poly: [number, number][] = [...curve, [2.0, DECK - 0.1]]
    for (const s of [-1, 1]) for (let k = 0; k < poly.length - 2; k++) {
      const c = poly.length - 1, t = [poly[c], poly[k], poly[k + 1]].map(([r, z]) => at(az, r, s * w, z))
      if (s > 0) red.tri(t[0], t[2], t[1]); else red.tri(t[0], t[1], t[2])
    }
    for (let k = 0; k < seg; k++) red.quad(at(az, curve[k][0], -w, curve[k][1]), at(az, curve[k][0], w, curve[k][1]), at(az, curve[k + 1][0], w, curve[k + 1][1]), at(az, curve[k + 1][0], -w, curve[k + 1][1]))
  }
  // service room, upper gallery, lantern base
  const D2 = 29.1, G0 = 30.25, G1 = 31.55
  turn(black, [[2.03, DECK], [2.03, DECK + 1.0], [1.96, DECK + 1.05], [1.96, D2]], n)
  hoop(black, 1.8, 2.54, D2 - 0.1, D2 + 0.02, n)
  turn(black, [[1.92, D2], [1.92, G0], [1.7, G0 + 0.02]], n)
  if (detail) {
    for (let i = 0; i < 12; i++) block(black, i * 30 + 10, 1.9, 2.52, -0.04, 0.04, D2 - 0.3, D2 - 0.05)
    for (let i = 0; i < 8; i++) porthole(black, glass, 26 + 45 * i, () => 1.96, DECK + 1.55, 0.36, 12, 0.07)
  }
  // lantern
  turn(lamp, [[1.8, G0], [1.8, G1]], detail ? 32 : 16, false)
  const rows = [G0, G1]
  lattice(black, 1.86, rows, detail ? 8 : 6, detail ? 0.045 : 0.07)
  // eaves with their walk, the ribbed roof, the copper ball
  turn(black, [[1.74, G1 - 0.02], [1.95, G1 - 0.02], [2.02, G1 + 0.13], [2.23, G1 + 0.15], [2.23, G1 + 0.23], [1.86, G1 + 0.3], [0.3, 33.05], [0.24, 33.1]], n)
  turn(copper, [[0.24, 33.08], [0.2, 33.2], [0.24, 33.26], [0.16, 33.3], [0.16, 33.4], [0.24, 33.46], [0.31, 33.6], [0.31, 33.72], [0.22, 33.88], [0.08, 33.97], [0.05, 34.1], [0, 34.12]], detail ? 24 : 12)
  if (detail) {
    for (let i = 0; i < 8; i++) bar(black, at(i * 45, 1.84, 0, G1 + 0.33), at(i * 45, 0.32, 0, 33.07), 0.055)
    railing(black, 2.2, G1 + 0.2, [0.12, 0.26, 0.4, 0.54], 12, 0, 48, 0.02)
    for (let i = 0; i < 8; i++) bar(black, at(i * 45 + 10, 2.2, 0, G1 + 0.3), at(i * 45 + 10, 2.58, 0, G1 + 1.05), 0.02)
    bar(copper, [0, 0, 34.05], [0, 0, 35.3], 0.025)
    railing(black, 2.49, D2, [0.1, 0.85, 1.2], 16, 4, n, 0.03)
    railing(black, 2.97, DECK + 0.05, [0.1, 0.95, 1.25], 16, 5, n, 0.03)
  } else {
    railing(black, 2.49, D2, [1.15], 10, 0, n, 0.055)
    railing(black, 2.97, DECK + 0.05, [1.2], 12, 0, n, 0.055)
  }
  // aerials: red sector panels under the gallery, two dishes, the mast
  if (detail) {
    for (const az of [171, 137, 106, 42, 22, 5]) {
      block(red, az, 2.72, 2.89, -0.16, 0.16, DECK - 1.75, DECK - 0.2)
      block(black, az, 2.75, 2.86, -0.1, 0.1, DECK - 1.95, DECK - 1.74)
      block(red, az, 2.62, 2.74, -0.05, 0.05, DECK - 1.6, DECK - 0.05)
    }
    bar(red, at(228, 2.8, 0, DECK - 3.6), at(228, 2.8, 0, DECK - 0.1), 0.06, 6)
    block(red, 228, R(23.6) - 0.1, 2.8, -0.05, 0.05, 23.4, 23.5)
    for (const z of [25.4, 24.1]) dish(white, red, 228, 2.75, z, 0.36, 0.45)
    bar(black, at(75, 3.12, 0, DECK - 0.1), at(75, 3.12, 0, 32.3), 0.07, 6)
    block(black, 75, 2.45, 3.12, -0.05, 0.05, D2 - 0.08, D2 + 0.02)
    dish(black, black, 75, 3.07, 28.0, 0.32, 0.42)
    dish(black, black, 75, 3.07, 30.2, 0.32, 0.42)
  }
  return [
    { part: white, material: finish('white-paint', 0xf4f1ea) },
    { part: red, material: finish('red-paint', 0xd6524a) },
    { part: black, material: finish('black-paint', 0x46484e) },
    { part: lamp, material: { name: 'window', color: 0x8d9fac, roughness: 0.35 } },
    { part: glass, material: { name: 'glass', color: 0x64798a, roughness: 0.35 } },
    { part: copper, material: finish('copper-ball', 0x8f6f5c) },
  ]
}
if (import.meta.main) write('sylt-leuchtturm-hoernum', 'Leuchtturm Hörnum', build, { anchor: [54.754079, 8.292196], bearing: 0, height: 34.1 })
