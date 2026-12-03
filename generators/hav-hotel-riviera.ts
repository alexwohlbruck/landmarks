/**
 * Hotel Habana Riviera, Malecón and Paseo, Vedado, La Habana (1957; Igor
 * Polevitzky with Irving Feldman): the Y-plan slab of sea-green spandrel
 * panels between white floor slabs and balcony ends, the tall "Riviera"
 * sign box on its roof over the core, the low lobby and casino wing
 * wrapping its foot, and the egg-shaped tiled dome of the Salón (the former
 * Copa Room) between the tower and the Malecón. Original procedural
 * geometry, CC0-1.0.
 *   bun generators/hav-hotel-riviera.ts
 *
 * Identity: the lead's way/263306582 (22 levels, near -82.4027 23.1396) is
 * the Hotel Meliá Cohiba, 130 m east. The Riviera is OSM way/279927646
 * ("Hotel Habana Riviera", wikidata Q4886470: the low wing and dome) with
 * its tower way/279927642 (17 levels), matching the en.wikipedia coordinate
 * (23.1397, -82.404).
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -82.404178,
 * 23.139627 = area centroid of the tower, OSM way/279927642.
 *
 * Plan (OSM, exact as tagged): the tower's Y way/279927642; the low wing
 * way/279927646 (its round north corner is the dome's drum); the porte
 * cochère canopy way/279927647 (building=roof). The low wing's long
 * south-east block is drawn at the same height.
 *
 * Heights: published 21 floors (Wikipedia, "Hotel Habana Riviera"); drawn
 * 2.95 m a floor over a one-storey lobby: the low wing 5.5 m, the slab's
 * roof at 62.5 m, the sign box (13 x 7 m, a quarter of the tower's height
 * in the Happypepe and Fortepan photos) to 74.5 m. The Salón's dome is a
 * low wide egg 26 m across on a drum inside the wing's round corner, its
 * crown at 10.5 m (Fortepan: about 5 m over the wing). A bold white
 * balcony slab edge at every floor, as the photos show it; the windows
 * behind are grouped three floors to a panel.
 *
 * Ground: Mapterhorn is only z12 here and rises 8 m from the Malecón
 * southward across the footprint; the real site is flat. The map fills the
 * terrain under the model's plan, so the low wing is drawn at its real
 * height; walls run to y = 0. Elevation 0.
 *
 * Colours: the sea-green panels of the photos (Happypepe, Fortepan), pulled
 * to the palette's lightness; white slabs and frames; the dome's blue
 * tiles (its gold and orange swirls are left out).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Hotel Habana Riviera.jpg, Happypepe, CC BY-SA 4.0 (from the Malecón:
 *    the slab, sign box, lobby canopy and dome)
 *    https://commons.wikimedia.org/wiki/File:Hotel_Habana_Riviera.jpg
 *  - Malecón, Hotel Riviéra. Előtérben Florencio Gelabert alkotása.
 *    Fortepan 100588.jpg, Fortepan, CC BY-SA 3.0 (the same front, 1970s)
 *    https://commons.wikimedia.org/wiki/File:Malec%C3%B3n,_Hotel_Rivi%C3%A9ra._El%C5%91t%C3%A9rben_Florencio_Gelabert_alkot%C3%A1sa._Fortepan_100588.jpg
 *  - Havana - Hotel Habana Riviera.jpg, Artes Graficas, public domain
 *    (1950s postcard)
 *    https://commons.wikimedia.org/wiki/File:Havana_-_Hotel_Habana_Riviera.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the sign box's position on the roof (over the Y's core) and the
 * dome's (on the low wing's round corner) are read from the photos and the
 * OSM outline, not measured; the "Riviera" script is not lettered; the
 * sculpture in front is left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, capPoly, offset, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { onWall, rectShape, revolve } from './atl-tech-tower'

const ANCHOR = { lng: -82.404178, lat: 23.139627 }
const F = (c: XY[]) => toFrame(c, ANCHOR, 0)
const TOWER = F([[-82.4042718, 23.1395738], [-82.4042902, 23.1396062], [-82.4044246, 23.1397469], [-82.4044556, 23.1397794], [-82.4043208, 23.1398837], [-82.4042892, 23.139854], [-82.4041553, 23.1397203], [-82.404117, 23.1396991], [-82.4040787, 23.1396879], [-82.4038627, 23.1396259], [-82.4038949, 23.1395512], [-82.4039761, 23.139554], [-82.4041431, 23.139416], [-82.4041308, 23.1393667], [-82.4042059, 23.1393512], [-82.4042626, 23.1395456]])
const WING = F([[-82.404356, 23.1391574], [-82.4033762, 23.1398947], [-82.4036353, 23.1400513], [-82.4035793, 23.1400893], [-82.4035559, 23.1401052], [-82.4035805, 23.1401295], [-82.4036618, 23.1402095], [-82.4036813, 23.1401971], [-82.4037053, 23.1401817], [-82.4037602, 23.1402374], [-82.403832, 23.1402513], [-82.4038982, 23.1402356], [-82.4040992, 23.1400996], [-82.4042892, 23.139854], [-82.4041553, 23.1397203], [-82.404117, 23.1396991], [-82.4040787, 23.1396879], [-82.4038627, 23.1396259], [-82.4038949, 23.1395512], [-82.4039761, 23.139554], [-82.4041431, 23.139416], [-82.4041308, 23.1393667], [-82.4042059, 23.1393512], [-82.4042626, 23.1395456], [-82.4042718, 23.1395738], [-82.404527, 23.1393547]])
const CANOPY = F([[-82.4036618, 23.1402095], [-82.4036289, 23.1402341], [-82.4035959, 23.1402588], [-82.403572, 23.1402766], [-82.4034967, 23.1401953], [-82.4034705, 23.140167], [-82.4034819, 23.1401587], [-82.4035325, 23.1401221], [-82.4035559, 23.1401052], [-82.4035805, 23.1401295]])
// the dome's centre, at the low wing's round north corner
const DOME: XY = (() => { const p = F([[-82.403832, 23.1402513], [-82.4038982, 23.1402356], [-82.4037602, 23.1402374]]); return [p.reduce((s, q) => s + q[0], 0) / 3, p.reduce((s, q) => s + q[1], 0) / 3 - 12] as XY })()

const WHITE = { ...finish('riviera-white', 0xf2efe6), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.4) }
const white = new Part(), green = new Part(), win = new Part(), roof = new Part(), dome = new Part(), neon = new Part()
const dark = win

const G = 0.5, WINGTOP = 5.5, TOP = G + 62, SIGN = G + 74
// ── the low wing, its flat roof and fascia; the canopy ──
prism(white, WING, 0, WINGTOP, roof, 0.3)
for (let i = 0; i < WING.length; i++) {
  const a = WING[i], b = WING[(i + 1) % WING.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L > 8) onWall(dark, a, b, rectShape(1.2, L - 1.2, G + 0.2, G + 3.6), 0.05)
}
prism(white, ccw2(CANOPY), WINGTOP - 1.2, WINGTOP, white, 0.2, true)

// ── the tower: sea-green panels between white slab bands, grouped two storeys, the windows ──
prism(green, TOWER, 0, TOP, roof, 0.3)
// a bold white balcony slab edge at every floor, 2.95 m apart
for (let z = WINGTOP + 0.4; z < TOP - 1.5; z += 2.95) white.loft([at(TOWER, z), at(offset(TOWER, 0.9), z + 0.05), at(offset(TOWER, 0.9), z + 0.5), at(TOWER, z + 0.55)])
white.loft([at(TOWER, TOP - 1.0), at(offset(TOWER, 0.7), TOP - 0.8), at(offset(TOWER, 0.7), TOP), at(TOWER, TOP)])
for (let i = 0; i < TOWER.length; i++) {
  const a = TOWER[i], b = TOWER[(i + 1) % TOWER.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 6) continue
  const n = Math.max(1, Math.round(L / 4.5)), w = L / n
  // window panels grouped three floors to a panel, behind the balcony slabs
  for (let k = 0; k < n; k++) for (let z = WINGTOP + 0.95; z < TOP - 8; z += 8.85) {
    const s = w * (k + 0.5)
    onWall(win, a, b, rectShape(s - w * 0.36, s + w * 0.36, z + 0.3, z + 8.2), 0.05)
  }
}
// ── the sign box over the Y's core: louvred, with the lit name ──
{
  const c: XY = [-2.0, 3.0], hx = 6.5, hy = 3.4
  box(white, c[0] - hx, c[0] + hx, c[1] - hy, c[1] + hy, TOP, SIGN, roof, 0.3)
  for (let z = TOP + 1.5; z < SIGN - 0.5; z += 1.4) white.loft([at([[c[0] - hx, c[1] - hy], [c[0] + hx, c[1] - hy], [c[0] + hx, c[1] + hy], [c[0] - hx, c[1] + hy]], z), at(offset([[c[0] - hx, c[1] - hy], [c[0] + hx, c[1] - hy], [c[0] + hx, c[1] + hy], [c[0] - hx, c[1] + hy]], 0.25), z + 0.3)])
  const facePts: [XY, XY][] = [[[c[0] - hx, c[1] - hy], [c[0] + hx, c[1] - hy]], [[c[0] + hx, c[1] + hy], [c[0] - hx, c[1] + hy]]]
  for (const [a, b] of facePts) onWall(neon, a, b, rectShape(1.2, 2 * hx - 1.2, TOP + 1.2, TOP + 6.0), 0.4)
}

// ── the egg dome of the Salón on its drum ──
// it rises out of the low wing's round corner: the drum to just over the wing's roof, then the egg
revolve(white, DOME, [[13.2, 0], [13.2, 3.6], [13.4, 3.8]], 16, 0, true, false)
// a low, wide egg: 26 m across, its crown 10.5 m up, 5 m over the wing (Fortepan)
revolve(dome, DOME, [[13.1, 3.8], [12.8, 5.6], [11.6, 7.4], [9.4, 8.9], [6.0, 10.0], [0, 10.5]], 16, 0, false, false)
void capPoly

function ccw2(r: XY[]): XY[] { const a = r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0); return a < 0 ? [...r].reverse() : r }

await save('hav-hotel-riviera', 'Hotel Habana Riviera', [
  { part: white, material: WHITE },
  { part: green, material: finish('riviera-green', 0x8fc4b6) },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: dome, material: finish('riviera-dome', 0x7fa6c4) },
  { part: neon, material: finish('neon-riviera', 0x5fc3b6) },
], { height: SIGN, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: 0 }, 5000)
