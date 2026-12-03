/**
 * Edificio FOCSA, Vedado, La Habana (1954–1956; Ernesto Gómez-Sampera and
 * Martín Domínguez): the V-plan concrete apartment slab, two long wings
 * meeting in a curved knuckle, banded floor by floor with sea-green
 * balcony fronts, the short stem behind the knuckle rising above the roof
 * as the crown of La Torre restaurant with its mast, over a two-storey
 * podium whose roof holds the pool deck. Original procedural geometry,
 * CC0-1.0.
 *   bun generators/hav-focsa.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -82.384238,
 * 23.142966 = area centroid of OSM way/23866811.
 *
 * Plan (OSM, exact as tagged): the tower outline way/23866811 (height 121,
 * 32 levels tagged; the wings and the stem); the stem way/906964160 (height
 * 130, 37 levels); the podium, multipolygon relation/19346821 (2 levels;
 * outer way/349654555 wraps the tower; inner way/1414263832 is the pool,
 * drawn covered by the deck). The plan's V and stem match the published
 * floor plan (FOCSA BUILDING FLOOR PLAN.jpg, below).
 *
 * Heights: OSM 121 for the slab roof (published: 121 m, 39 floors,
 * Wikipedia "Edificio FOCSA") and 130 for the stem's crown; the podium 7 m
 * (estimated from RenaatPeeters's drone photo, two storeys); the mast to
 * 137 (estimated from the same photo; drawn as a slim box). The bands are
 * long horizontal ribbons grouped two storeys (3.1 m each) to a band,
 * with white balcony bands between and the wall left as a pier at each
 * end of every face (STYLE.md), rather than the real floor-by-floor
 * stripes; the recessed glazing is a pale grey-green (window-2 #bccbc5).
 *
 * Ground: Mapterhorn is only z12 here; walls to y = 0. Elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - DJI 0239 Focsa La Habana.jpg, RenaatPeeters, CC BY-SA 4.0 (drone view
 *    into the V from the east: wings, crown, mast, podium deck)
 *    https://commons.wikimedia.org/wiki/File:DJI_0239_Focsa_La_Habana.jpg
 *  - Edificio Focsa.jpg, Héctor Valdés Domínguez, CC BY-SA 3.0 (from the
 *    Malecón, north: the white walls and green bands)
 *    https://commons.wikimedia.org/wiki/File:Edificio_Focsa.jpg
 *  - Edificio FOCSA (3031740812).jpg, Martin Abegglen, CC BY-SA 2.0 (the
 *    curved knuckle and a wing end; HDR, colours exaggerated)
 *    https://commons.wikimedia.org/wiki/File:Edificio_FOCSA_(3031740812).jpg
 *  - FOCSA BUILDING FLOOR PLAN.jpg, Osvaldo valdes 165443, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:FOCSA_BUILDING_FLOOR_PLAN.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the knuckle's inside curve is drawn as OSM's straight corner; the
 * podium's street fronts and the deck's planting are plain; the pool is
 * not drawn (it is water).
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { at, box, capPoly, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { rectShape, onWall } from './atl-tech-tower'

const ANCHOR = { lng: -82.384238, lat: 23.142966 }
const F = (c: XY[]) => toFrame(c, ANCHOR, 0)
const TOWER = F([[-82.3841585, 23.1423881], [-82.3841448, 23.1423939], [-82.3841342, 23.1423726], [-82.3840012, 23.1424286], [-82.3842463, 23.1429206], [-82.3842406, 23.1429795], [-82.3838887, 23.1433826], [-82.3840368, 23.1434919], [-82.3844018, 23.1430738], [-82.3846352, 23.1430966], [-82.384651, 23.1429598], [-82.3846262, 23.142934], [-82.3844202, 23.1429139]])
const STEM = F([[-82.3846262, 23.142934], [-82.384651, 23.1429598], [-82.3846352, 23.1430966], [-82.3844018, 23.1430738], [-82.384411, 23.1429939], [-82.3844202, 23.1429139]])
const PODIUM = F([[-82.3840012, 23.1424286], [-82.3834319, 23.1428764], [-82.3840441, 23.1435726], [-82.384472, 23.143247], [-82.3847742, 23.1430058], [-82.3845795, 23.1428018], [-82.3841585, 23.1423881], [-82.3844202, 23.1429139], [-82.3846262, 23.142934], [-82.384651, 23.1429598], [-82.3846352, 23.1430966], [-82.3844018, 23.1430738], [-82.3840368, 23.1434919], [-82.3838887, 23.1433826], [-82.3842406, 23.1429795], [-82.3842463, 23.1429206]])

const WHITE = { ...finish('focsa-white', 0xf0ede4), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.35) }
const wall = new Part(), win = new Part(), roof = new Part(), pod = new Part(), metal = new Part()

const TOP = 121, CROWN = 130, POD = 7
prism(wall, TOWER, 0, TOP, roof, 0.4)
prism(wall, STEM, TOP - 0.4, CROWN, roof, 0.4)
// the podium: its walls, its deck (the pool covered), a parapet line
wall.loft([at(PODIUM, 0), at(PODIUM, POD)])
capPoly(pod, PODIUM, POD, true)

// ── the bands: sea-green balcony and window panels grouped three storeys, bays about 6 m ──
const bands = (ring: XY[], z0: number, z1: number, group: number) => {
  // long horizontal window ribbons, two storeys to a band, a white balcony band between,
  // the wall kept as a pier at each end of every face
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 5) continue
    const g = Math.round((z1 - z0) / group), gh = (z1 - z0) / g, m = Math.min(2.2, L * 0.15)
    for (let j = 0; j < g; j++) onWall(win, a, b, rectShape(m, L - m, z0 + j * gh + 2.3, z0 + (j + 1) * gh - 0.5), 0.05)
  }
}
bands(TOWER, POD + 1.5, TOP - 1.5, 6.2)
// the restaurant crown: a glazed band all round the stem's top
{
  for (let i = 0; i < STEM.length; i++) {
    const a = STEM[i], b = STEM[(i + 1) % STEM.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 3) continue
    onWall(win, a, b, rectShape(1.0, L - 1.0, TOP + 2.0, CROWN - 2.4), 0.05)
  }
}
// the mast on the crown
{
  const c: XY = [STEM.reduce((s, p) => s + p[0], 0) / STEM.length, STEM.reduce((s, p) => s + p[1], 0) / STEM.length]
  box(metal, c[0] - 1.2, c[0] + 1.2, c[1] - 1.2, c[1] + 1.2, CROWN, CROWN + 2.0, metal, 0.1)
  box(metal, c[0] - 0.35, c[0] + 0.35, c[1] - 0.35, c[1] + 0.35, CROWN + 2.0, CROWN + 7.0, null, 0)
}

await save('hav-focsa', 'Edificio FOCSA', [
  { part: wall, material: WHITE },
  { part: win, material: windowVariant(2, 0xbccbc5) },
  { part: roof, material: PALETTE.roof },
  { part: pod, material: finish('focsa-deck', 0xb8b0a0) },
  { part: metal, material: PALETTE.metal },
], { height: CROWN + 7, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: 0 }, 5000)
