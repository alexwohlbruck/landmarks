/**
 * Hotel Habana Libre (the Havana Hilton, 1958; Welton Becket), Calle 23 and
 * L, Vedado, La Habana: the 25-storey slab, its long faces banded with
 * blue-green glass either side of a tiled central panel, balconies
 * stepping down the narrow ends, the dark crown box with its lit "habana
 * libre" sign, over a low podium whose street wall carries Amelia Peláez's
 * blue tile mural. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-habana-libre.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -82.382454,
 * 23.139468 = area centroid of OSM way/289803271 (building=hotel, the
 * whole site, 2 levels).
 *
 * Plan (OSM, as tagged): the slab way/350171200 (height 120, 25 levels;
 * drawn as its 88 x 21 m rectangle), its middle way/1203477387 (height
 * 127, 27 levels: the crown) and the end stair parts way/1204103569 and
 * way/1204103570 (height 115); the podium way/1203477386 (3 levels) and
 * the site's low block way/289803271 (2 levels).
 *
 * Heights: OSM 115 for the slab's roof at its ends (and the facade top in
 * the photos) and 127 for the crown box, drawn 115 and 125 (the crown's
 * top as photographed, OSM's 127 taken to include the plant on it); the
 * podium 12.5 m and the low block 9.5 m over y = 0 (3 and 2 levels over
 * their streets, which rise toward the east: the z12 ground rises about
 * 8 m across the site and would bury a 7 m roof), estimated.
 *
 * Colours: cream walls; the windows a blue-green glass (Lezumbalaberenjena's
 * photo); the central spine on each long face the warm cream-salmon stucco
 * of the photos (libre-spine; the 1958 rendering showed it blue);
 * the crown dark grey; the mural's blues pulled to the palette's
 * lightness. The sign is drawn as a lit teal band on the crown (neon), not
 * lettered.
 *
 * Ground: Mapterhorn is only z12 here (a 10 m swell under the site); walls
 * to y = 0. Elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Hotel Habana Libre.jpg, CC BY 2.5 (no machine-readable author; the
 *    slab's long face, crown sign and the mural from Calle L)
 *    https://commons.wikimedia.org/wiki/File:Hotel_Habana_Libre.jpg
 *  - Hotel Habana Libre 1 (l'Havana).JPG, Mmoyaq, CC BY-SA 3.0 (the
 *    podium, the mural and the entrance canopy)
 *    https://commons.wikimedia.org/wiki/File:Hotel_Habana_Libre_1_(l%27Havana).JPG
 *  - Hotels Habana Libre Torre K from Malecon.jpg, Escla, CC BY 4.0 (the
 *    slab and crown from the north, 2020s)
 *    https://commons.wikimedia.org/wiki/File:Hotels_Habana_Libre_Torre_K_from_Malecon.jpg
 *  - Havana - Habana Hilton architectural rendering.jpg, Hilton Hotels,
 *    public domain (the layout: tiled panels, ends, podium and mural)
 *    https://commons.wikimedia.org/wiki/File:Havana_-_Habana_Hilton_architectural_rendering.jpg
 *  - Kilátás a FOCSA épületből, középen a Hotel Habana Libre. Fortepan
 *    61453.jpg, Fortepan, CC BY-SA 3.0 (the slab from the FOCSA)
 *    https://commons.wikimedia.org/wiki/File:Kil%C3%A1t%C3%A1s_a_FOCSA_%C3%A9p%C3%BCletb%C5%91l,_k%C3%B6z%C3%A9pen_a_Hotel_Habana_Libre._Fortepan_61453.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the mural's wall and extent are placed from the rendering and
 * Mmoyaq's photo (the SW front of the podium), not measured; the podium's
 * roof garden and pool are drawn as a plain pale roof; the slab's small
 * end bumps in OSM are drawn as the plain rectangle.
 */
import { Part, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { at, capPoly, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { onWall, rectShape } from './atl-tech-tower'

const ANCHOR = { lng: -82.382454, lat: 23.139468 }
const F = (c: XY[]) => toFrame(c, ANCHOR, 0)
// the slab's rectangle: NW end, SW face, SE end, NE face (from way/350171200)
const SLAB = F([[-82.3825934, 23.1398561], [-82.3820551, 23.1392359], [-82.3818928, 23.139355], [-82.382431, 23.1399753]])
const CROWN = F([[-82.3824804, 23.1397258], [-82.3823184, 23.1398456], [-82.382085, 23.1395765], [-82.3822469, 23.1394568]])
const PODIUM = F([[-82.3830448, 23.1395989], [-82.3826106, 23.1391231], [-82.3824276, 23.1392539], [-82.3822613, 23.1390789], [-82.3820551, 23.1392359], [-82.3822469, 23.1394568], [-82.3824804, 23.1397258], [-82.3825369, 23.139791], [-82.3825934, 23.1398561], [-82.382431, 23.1399753], [-82.3824732, 23.1400302], [-82.3826338, 23.1399097]])
const SITE = F([[-82.3824755, 23.1401346], [-82.3816816, 23.1392596], [-82.3825998, 23.1388421], [-82.382837, 23.139121], [-82.3826707, 23.1392451], [-82.3828677, 23.1394668], [-82.3830327, 23.1393531], [-82.3832106, 23.1395623]])

const CREAM = { ...finish('libre-cream', 0xeee7da), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.3) }
const wall = new Part(), win = new Part(), tile = new Part(), dark = new Part(), mural = new Part(), neon = new Part()

const TOP = 115, CTOP = 125, POD = 12.5, LOW = 9.5
// ── the low block, the podium, the slab, the crown ──
prism(wall, SITE, 0, LOW, wall, 0.3)
prism(wall, PODIUM, 0, POD, wall, 0.3)
prism(wall, SLAB, 0, TOP, dark, 0.4)
{
  // the crown box, set 1.5 m in from the long faces
  const c = CROWN.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0])
  const inset = CROWN.map((p) => [p[0] + (c[0] - p[0]) * 0.12, p[1] + (c[1] - p[1]) * 0.12] as XY)
  prism(dark, inset, TOP - 0.3, CTOP, dark, 0.3)
  // the lit sign: a teal band on each long face of the crown
  for (let i = 0; i < 4; i++) {
    const a = inset[i], b = inset[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 25) continue
    onWall(neon, a, b, rectShape(L * 0.15, L * 0.85, TOP + 3.6, TOP + 6.2), 0.08)
  }
}

// ── the long faces: blue-green glass bands, three storeys to a band, either side of the
// tiled central panel; the ends: balcony bands with the wall between ──
for (let i = 0; i < 4; i++) {
  const a = SLAB[i], b = SLAB[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const long = L > 50
  const bands = 12, z0 = POD + 0.8, gh = (TOP - 2 - z0) / bands
  for (let j = 0; j < bands; j++) {
    const za = z0 + j * gh + 0.55, zb = z0 + (j + 1) * gh - 0.55
    if (long) {
      onWall(win, a, b, rectShape(1.2, L * 0.41, za, zb), 0.05)
      onWall(win, a, b, rectShape(L * 0.59, L - 1.2, za, zb), 0.05)
    } else {
      onWall(win, a, b, rectShape(1.4, L - 1.4, za + 0.6, zb - 0.2), 0.05)
    }
  }
  if (long) onWall(tile, a, b, rectShape(L * 0.43, L * 0.57, POD, TOP - 0.6), 0.08)
  // the top storey's band of windows over the facade (the restaurant floor)
  onWall(win, a, b, rectShape(1.2, L - 1.2, TOP - 1.6, TOP - 0.5), 0.05)
}

// ── the podium: the Peláez mural on its south-west street wall; a glazed ground storey ──
{
  // PODIUM's west corner (-40, 15) to its south corner (4, -37): the SW front
  const ring = PODIUM, idx = ring.reduce((best, p, k) => (p[0] < ring[best][0] ? k : best), 0)
  const a = ring[idx], b = ring[(idx + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  onWall(mural, a, b, rectShape(L * 0.1, L * 0.62, 3.6, POD - 0.7), 0.06)
  for (let i = 0; i < SITE.length; i++) {
    const p = SITE[i], q = SITE[(i + 1) % SITE.length], M = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (M > 12) onWall(win, p, q, rectShape(1.5, M - 1.5, 0.6, 3.6), 0.05)
  }
}
void at; void capPoly

await save('hav-habana-libre', 'Hotel Habana Libre', [
  { part: wall, material: CREAM },
  { part: win, material: windowVariant(2, 0x8fbabb) },
  { part: tile, material: finish('libre-spine', 0xefdccb) },
  { part: dark, material: finish('libre-crown', 0x6b7077) },
  { part: mural, material: finish('pelaez-mural', 0x7d9bcc) },
  { part: neon, material: finish('neon-libre-sign', 0x52b8c6) },
], { height: CTOP, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: 0 }, 5000)
