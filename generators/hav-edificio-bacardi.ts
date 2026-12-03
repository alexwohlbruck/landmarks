/**
 * Edificio Bacardí, Avenida de las Misiones (Monserrate), La Habana Vieja
 * (1929–1930; Esteban Rodríguez-Castells, Rafael Fernández Ruenes and José
 * Menéndez): the art deco office block with a red granite base, a shaft of
 * cream stone piers between ochre brick spandrels and red-framed windows,
 * and the stepped tower over the Monserrate front: a tall storey, an attic
 * with corner pinnacles, the banded belfry with arched balconies, the
 * stepped red-and-yellow pyramid, the globe and the bronze bat. Original
 * procedural geometry, CC0-1.0.
 *   bun generators/hav-edificio-bacardi.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 14 so the
 * Monserrate front runs along y; origin at the anchor on the lowest ground.
 * Anchor -82.357022, 23.13888 = area centroid of OSM way/40705994.
 *
 * Plan (OSM, exact as tagged): the E-shaped outline way/40705994 (7
 * levels: the front range on Monserrate and two wings round light courts);
 * the tower's parts way/1204411008 (8 levels, 11 x 11 m on the front),
 * way/1204411009 (9 levels, the 6 x 6 m belfry) and way/1204411010 (12
 * levels, the 1.4 m finial).
 *
 * Heights (no lidar or open aerials cover Cuba), estimated from the photos:
 *  - Knomrm's and Schubert's views of the front: the granite base 8.5 m
 *    (two storeys, the entrance doors and the lettered frieze), seven
 *    storeys of windows above it to the main cornice at 33.
 *  - Man-u's view from a nearby roof, scaled by the belfry (OSM 6 m wide):
 *    the tower storey to 40 (deep cornice), the attic with its balustrade
 *    and corner pinnacles to 46, the belfry to 54.5, the stepped pyramid
 *    to 58.5, the globe and the bat to 61.
 *  - Measured against the belfry, the tower reads about 28 m above the
 *    main cornice in that photo; the bat about 1.6 m tall, 2.4 m across
 *    (drawn bold).
 *
 * Ground: Mapterhorn here is only z12 and shows a 6 m fall across the
 * block that the flat street doesn't have; walls run down to y = 0.
 * Elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Edificio Bacardi ganz.jpg, Man-u, CC BY-SA 3.0 (the tower from a
 *    nearby roof)
 *    https://commons.wikimedia.org/wiki/File:Edificio_Bacardi_ganz.jpg
 *  - Edificio Bacardí.jpg, Knomrm, CC BY-SA 4.0 (the Monserrate front from
 *    below: granite base, piers, brick spandrels, cornice)
 *    https://commons.wikimedia.org/wiki/File:Edificio_Bacard%C3%AD.jpg
 *  - Torre Bacardi, La Habana - panoramio.jpg, F.J.OGALLAR, CC BY-SA 3.0
 *    (the corner and the tower from the street)
 *    https://commons.wikimedia.org/wiki/File:Torre_Bacardi,_La_Habana_-_panoramio.jpg
 *  - Edifício Bacardi - Havana (29248663228).jpg, Antonio Schubert,
 *    CC BY-SA 2.0 (the granite base and spandrels close up, for colour)
 *    https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Bacardi_-_Havana_(29248663228).jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the wings' and courts' faces have no photo and repeat the front's
 * treatment; the coloured terracotta panels (the nymphs) on the tower
 * storey and the fine pinnacles along the cornice are left out or drawn as
 * plain blocks; the published height (about 61 m in secondary sources) is
 * not from a citable source here, the 61 m is from the photo.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, cornice, offset, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'

const ANCHOR = { lng: -82.357022, lat: 23.13888 }, BEARING = 14
const F = (c: XY[]) => toFrame(c, ANCHOR, BEARING)
const OUT = F([[-82.357169, 23.1390695], [-82.3571954, 23.1389732], [-82.3572208, 23.1388806], [-82.3572625, 23.1387287], [-82.3572243, 23.1387158], [-82.3568075, 23.1388394], [-82.3568431, 23.1389302], [-82.3570948, 23.1388525], [-82.3570844, 23.1388984], [-82.3568583, 23.1389689], [-82.356888, 23.1390445], [-82.3570738, 23.1389821], [-82.3570567, 23.1390624]])
const TWR = F([[-82.3571954, 23.1389732], [-82.3572208, 23.1388806], [-82.3571124, 23.1388582], [-82.3570896, 23.1389514]])
const BELL = F([[-82.357185, 23.1389513], [-82.357197, 23.138896], [-82.3571431, 23.1388861], [-82.3571311, 23.1389414]])
const cen = (r: XY[]): XY => [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length]

const GRANITE = finish('bacardi-granite', 0xb98378)
const CREAM = { ...finish('bacardi-stone', 0xece2cf), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.85) }
const BRICK = finish('bacardi-brick', 0xd4baa2) // the buff, rose-tan brick of the spandrels (Schubert, Knomrm), pulled to the palette's lightness
const granite = new Part(), stone = new Part(), brick = new Part(), win = new Part(), tile = new Part(), metal = new Part()

const BASE = 8.5, MAIN = 33
// ── the granite base, the cream shaft, the main cornice ──
prism(granite, OUT, 0, BASE, null, 0)
granite.loft([at(OUT, BASE), at(offset(OUT, 0.35), BASE + 0.15), at(offset(OUT, 0.35), BASE + 0.6), at(OUT, BASE + 0.7)])
prism(stone, OUT, BASE, MAIN, null, 0)
cornice(stone, OUT, MAIN - 1.0, 1.0, 0.7, stone)

// ── the bays: a brick spandrel panel between cream piers, with grouped window panels;
// the entrances and big windows in the granite base ──
const facade = (ring: XY[], z0: number, z1: number, front: boolean) => {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4) continue
    const n = Math.max(1, Math.round(L / 3.6)), w = L / n
    for (let k = 0; k < n; k++) {
      const s = w * (k + 0.5)
      onWall(brick, a, b, rectShape(s - w * 0.32, s + w * 0.32, z0 + 0.6, z1 - 1.6), 0.04)
      for (let g = 0; g < 3; g++) {
        const zb = z0 + 1.2 + g * 7.0, zt = Math.min(zb + 5.4, z1 - 2.4)
        onWall(win, a, b, rectShape(s - w * 0.17, s + w * 0.17, zb, zt), 0.08)
      }
      if (front) onWall(win, a, b, archShape(s, w * 0.42, z1 - 2.2, z1 - 1.6, 6), 0.08)
      onWall(win, a, b, k % 2 ? rectShape(s - w * 0.28, s + w * 0.28, 0.8, BASE - 1.8) : archShape(s, w * 0.56, 0, BASE - 3.0, 6), 0.06)
    }
  }
}
facade(OUT, BASE, MAIN, true)
// small pinnacles along the main cornice, over every other pier of the front
{
  // the front's x and extent from the outline (its westmost edge)
  const xs = Math.min(...OUT.map((p) => p[0])), front = OUT.filter((p) => p[0] < xs + 0.5).map((p) => p[1])
  const y0 = Math.min(...front), y1 = Math.max(...front)
  for (let k = 0; k <= 6; k++) {
    const y = y0 + 1 + ((y1 - y0 - 2) * k) / 6
    if (k === 3) continue // the tower stands there
    box(stone, xs + 0.1, xs + 1.1, y - 0.5, y + 0.5, MAIN, MAIN + 1.8, stone, 0.15)
  }
}

// ── the tower: the tall storey with its deep cornice, the attic, the belfry, the pyramid ──
const T2 = 40, T3 = 46, T4 = 54.5, T5 = 58.5
prism(stone, TWR, MAIN, T2, null, 0)
for (let i = 0; i < 4; i++) {
  const a = TWR[i], b = TWR[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (let k = 0; k < 3; k++) onWall(win, a, b, archShape((L * (k + 0.5)) / 3, 1.7, MAIN + 1.3, T2 - 2.6, 8), 0.06)
}
cornice(stone, TWR, T2 - 1.2, 1.2, 1.3, stone)
const att = offset(TWR, -0.8)
prism(brick, att, T2, T3 - 0.6, null, 0)
for (let i = 0; i < 4; i++) {
  const a = att[i], b = att[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (let k = 0; k < 4; k++) onWall(win, a, b, rectShape((L * (k + 0.5)) / 4 - 0.6, (L * (k + 0.5)) / 4 + 0.6, T2 + 1.2, T3 - 2.0), 0.06)
}
cornice(stone, att, T3 - 0.6, 0.6, 0.5, stone)
for (const p of TWR) {
  const c = cen(TWR), q: XY = [p[0] + (c[0] - p[0]) * 0.12, p[1] + (c[1] - p[1]) * 0.12]
  box(stone, q[0] - 0.7, q[0] + 0.7, q[1] - 0.7, q[1] + 0.7, T2, T3 + 1.6, tile, 0.2)
}
// the belfry: banded brick with two arched balconied openings a face
prism(brick, BELL, T3, T4 - 1.0, null, 0)
for (let i = 0; i < 4; i++) {
  const a = BELL[i], b = BELL[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (const f of [0.3, 0.7]) {
    onWall(win, a, b, archShape(L * f, 1.2, T3 + 2.4, T4 - 3.4, 8), 0.06)
    onWall(stone, a, b, rectShape(L * f - 0.9, L * f + 0.9, T3 + 1.6, T3 + 2.4), 0.12) // balcony
  }
  for (const f of [0.0, 0.5, 1.0]) onWall(stone, a, b, rectShape(Math.max(0, L * f - 0.35), Math.min(L, L * f + 0.35), T3, T4 - 1.0), 0.1) // the pale bands
}
cornice(stone, BELL, T4 - 1.0, 1.0, 0.6, null)
// the stepped pyramid: three set-back courses and a spire, red and yellow
{
  const c = cen(BELL)
  let r = offset(BELL, 0.3), z = T4
  for (let k = 0; k < 4; k++) {
    const r2 = offset(r, -0.55)
    prism(k % 2 ? brick : tile, r, z, z + 0.45, null, 0)
    tile.loft([at(r, z + 0.45), at(r2, z + 1.0)])
    r = r2; z += 1.0
  }
  revolve(tile, c, [[1.0, z], [0, T5]], 4, Math.PI / 4, true, false)
  // the globe on a short stem, and the bat with spread wings
  revolve(metal, c, [[0.15, T5 - 0.1], [0.15, T5 + 0.2], [0.45, T5 + 0.3], [0.62, T5 + 0.65], [0.45, T5 + 1.0], [0, T5 + 1.1]], 10, 0, false, false)
  box(metal, c[0] - 0.3, c[0] + 0.3, c[1] - 0.25, c[1] + 0.25, T5 + 1.0, T5 + 2.1, metal, 0.08)
  for (const sg of [-1, 1]) {
    const x0 = c[0] + sg * 0.25, x1 = c[0] + sg * 1.25
    const A: V3 = [x0, c[1], T5 + 1.2], B: V3 = [x1, c[1], T5 + 2.5], C: V3 = [x1, c[1], T5 + 1.6], D: V3 = [x0, c[1], T5 + 2.1]
    metal.quad(A, B, C, D); metal.quad(A, D, C, B)
    metal.quad(A, C, B, D); metal.quad(A, D, B, C)
  }
}

await save('hav-edificio-bacardi', 'Edificio Bacardí', [
  { part: granite, material: GRANITE },
  { part: stone, material: CREAM },
  { part: brick, material: BRICK },
  { part: win, material: PALETTE.window },
  { part: tile, material: finish('bacardi-terracotta', 0x9e6152) }, // the pyramid's dark red-brown brick (Man-u)
  { part: metal, material: finish('bat-bronze', 0x4f4c45) },
], { height: 61.1, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 6000)
