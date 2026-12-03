/**
 * Embassy of Russia (built as the Soviet embassy, 1978–1987; Aleksandr
 * Rochegov), 5ta Avenida, Miramar, La Habana: the constructivist tower that
 * reads as a sword standing on its point: a ribbed shaft of grey-beige
 * stone, the wider "hilt" stage corbelled out on all four sides with its
 * large glazed windows, and the narrow "grip" stage above with its slots.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/hav-russian-embassy.ts
 *
 * Identity: OSM way/82888146 is the compound (office=diplomatic); the
 * tower is three building ways at its centre, found with osm.py:
 * way/1226905485 (the shaft, height 50), way/1226905484 (the hilt, height
 * 80, min_height 50) and way/1076214381 (building:part, height 102, the
 * top stage). The low embassy blocks round it (ways 38552900–38552903) are
 * separate buildings and not drawn.
 *
 * Map frame: x and y along the shaft's sides (x toward compass 135, y toward
 * 45), z up, metres; bearing 45. Anchor -82.4352672, 23.1132661 = the
 * centre of the shaft, way/1226905485.
 *
 * Plan (OSM, exact as tagged): the shaft 16.2 x 20.1 m; the hilt a cross
 * over it, 28 x 30.3 m; the top stage 8.1 x 8.6 m.
 *
 * Heights: OSM 50 for the shaft's top and 102 for the top stage. OSM's 80
 * for the hilt's top disagrees with the photos: in Panther's distant view
 * (nearly level) the stages stand 185 : 85 : 150 px (shaft, hilt, top),
 * which puts the hilt at 50–70 m and the top stage at 70–102 with OSM's
 * shaft and total. Drawn so: shaft to 50 (corbels from 47), hilt to 70,
 * top stage to 102. The shaft's outer ribs are deep fins (2.6 m), so the
 * hilt's step over them is small, as in the photos. The ribs, slots and window bands are estimated from
 * Carol M. Highsmith's and Balaenicactus's views.
 *
 * Ground: Mapterhorn is z12 here and nearly flat (1 m). Elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Russian Embassy in Havana, Cuba LCCN2010639015.tif, Carol M.
 *    Highsmith, public domain (the tower close, from the south-west)
 *    https://commons.wikimedia.org/wiki/File:Russian_Embassy_in_Havana,_Cuba_LCCN2010639015.tif
 *  - Russian embassy in Havana.jpg, Panther, CC BY-SA 3.0 (the whole tower
 *    from afar, nearly level)
 *    https://commons.wikimedia.org/wiki/File:Russian_embassy_in_Havana.jpg
 *  - Embajada rusa en La Habana.jpg, Balaenicactus, CC0 (from 5ta Avenida)
 *    https://commons.wikimedia.org/wiki/File:Embajada_rusa_en_La_Habana.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: which hilt faces carry the big glazed windows (two at least are
 * glazed in the photos; all four are drawn); the top stage's relief is
 * simplified to slots and corner piers; the antennas are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { box, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { onWall, rectShape } from './atl-tech-tower'

const ANCHOR = { lng: -82.4352672, lat: 23.1132661 }, BEARING = 45
const SX = 8.1, SY = 10.05 // the shaft's half sizes
const HILT: XY[] = [[8.11, -9.96], [13.84, -9.9], [13.78, 10.17], [8.07, 10.12], [8.06, 14.21], [-8.12, 14.07], [-8.11, 9.95], [-14.17, 9.89], [-14.12, -10.18], [-8.07, -10.12], [-8.05, -16.24], [8.13, -16.1]]
void toFrame

const STONE = { ...finish('embassy-stone', 0xdcd5c6), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.6) }
const stone = new Part(), win = new Part(), glass = new Part(), roof = new Part()

const S1 = 50, H1 = 70, T1 = 102
// ── the shaft: a core with bold vertical ribs on every face, slit windows grouped between them ──
box(stone, -SX, SX, -SY, SY, 0, S1, null, 0)
const ribs = (along: 'x' | 'y', fixed: number, half: number, out: number) => {
  // the outer ribs stand out as deep fins (2.6 m), the inner ones 1 m (Highsmith)
  for (const f of [-0.7, -0.25, 0.25, 0.7]) {
    const c = f * half, d = Math.abs(f) > 0.5 ? 2.6 : 1.0
    if (along === 'x') box(stone, c - 0.9, c + 0.9, out > 0 ? fixed : fixed - d, out > 0 ? fixed + d : fixed, 0, S1 - 2, stone, 0.2)
    else box(stone, out > 0 ? fixed : fixed - d, out > 0 ? fixed + d : fixed, c - 0.9, c + 0.9, 0, S1 - 2, stone, 0.2)
  }
}
ribs('x', SY, SX, 1); ribs('x', -SY, SX, -1); ribs('y', SX, SY, 1); ribs('y', -SX, SY, -1)
// windows: a narrow panel in each bay between ribs, three storeys to a panel
const faces: [XY, XY, number][] = [[[-SX, -SY], [SX, -SY], SX], [[SX, -SY], [SX, SY], SY], [[SX, SY], [-SX, SY], SX], [[-SX, SY], [-SX, -SY], SY]]
for (const [a, b, half] of faces) {
  const L = 2 * half
  for (const f of [-0.475, 0, 0.475]) {
    const s = half + f * half
    for (let z = 6; z < S1 - 6; z += 10) onWall(win, a, b, rectShape(s - 0.55, s + 0.55, z, z + 8.6), 0.05)
  }
  void L
}

// ── the hilt: corbels under the overhang, the cross-shaped block, its big glazed windows ──
prism(stone, HILT, S1, H1, roof, 0.4, true)
for (const [x0, x1, y0, y1] of [[8.1, 13.8, -9.9, 10.1], [-14.1, -8.1, -10.1, 9.9], [-8.1, 8.1, 10.1, 14.1], [-8.1, 8.1, -16.2, -10.1]]) {
  // brackets stepping out under the overhang, every 3.4 m
  const alongX = x1 - x0 > y1 - y0
  const n = Math.max(2, Math.round((alongX ? x1 - x0 : y1 - y0) / 3.4))
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n
    if (alongX) { const c = x0 + (x1 - x0) * t; box(stone, c - 0.6, c + 0.6, y0, y1, S1 - 3, S1, null, 0.15) }
    else { const c = y0 + (y1 - y0) * t; box(stone, x0, x1, c - 0.6, c + 0.6, S1 - 3, S1, null, 0.15) }
  }
}
for (let i = 0; i < HILT.length; i++) {
  const a = HILT[i], b = HILT[(i + 1) % HILT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 12) continue
  onWall(glass, a, b, rectShape(L * 0.14, L * 0.86, S1 + 7.5, H1 - 2.5), 0.06)
  onWall(win, a, b, rectShape(L * 0.3, L * 0.7, S1 + 2.0, S1 + 5.0), 0.06)
}

// ── the top stage: the narrow grip with corner piers and slots, its crown ──
box(stone, -4.05, 4.0, -4.9, 3.65, H1, T1, roof, 0.4)
for (const [x, y] of [[-4.05, -4.9], [4.0, -4.9], [4.0, 3.65], [-4.05, 3.65]]) box(stone, x - 0.9, x + 0.9, y - 0.9, y + 0.9, H1, T1 + 1.2, stone, 0.25)
{
  const tf: [XY, XY, number][] = [[[-4.05, -4.9], [4.0, -4.9], 8.05], [[4.0, -4.9], [4.0, 3.65], 8.55], [[4.0, 3.65], [-4.05, 3.65], 8.05], [[-4.05, 3.65], [-4.05, -4.9], 8.55]]
  for (const [a, b, L] of tf) {
    onWall(win, a, b, rectShape(L / 2 - 0.6, L / 2 + 0.6, H1 + 3, H1 + 14), 0.06)
    onWall(win, a, b, rectShape(L / 2 - 1.6, L / 2 + 1.6, H1 + 20, H1 + 26), 0.06)
  }
}

await save('hav-russian-embassy', 'Embassy of Russia', [
  { part: stone, material: STONE },
  { part: win, material: PALETTE.window },
  { part: glass, material: windowVariant(2, 0x8fb3bf) },
  { part: roof, material: PALETTE.roof },
], { height: T1 + 1.2, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 5000)
