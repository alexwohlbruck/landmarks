/**
 * Aura at College Park, Toronto (2008-2014, Graziani + Corazza Architects;
 * 78 storeys, Canada's tallest residential tower) — original procedural
 * geometry, CC0-1.0.  bun generators/tor-aura.ts
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin at
 * the anchor on the ground. Bearing 343.3 (the Toronto street grid; the
 * outline's west edge runs on it, its east edge follows Yonge Street a few
 * degrees off). Anchor = area centroid of OSM way/261802899:
 * -79.3827984, 43.6593466. Yonge Street is to the east (+x), Gerrard Street
 * to the south (-y).
 *
 * Identity (from the photos):
 *  1. The tall dark blue-green glass tower with rounded ends.
 *  2. Its crown: the top sloping down in a convex curve from the high east
 *     end, about 24 m over the tower's width (a2), lit at night.
 *  3. The two lower shoulders either side of it: a 45-storey west block
 *     with bold white balcony bands, and a darker 54-storey wing on Yonge.
 *  4. The nine-level glass base on the Gerrard side, banded in white.
 *
 * Not modelled: the four-storey glass retail podium at 384 Yonge Street
 * (way/303565465, with the rust-red canopy of a3 and the corner of a5) is
 * its own OSM building, 5490 m² reaching 40 m west of the tower; the tower
 * stands inside it and the map keeps drawing it, so it is left out of
 * `replaces` and out of the model.
 *
 * Plan and heights: OSM parts turned into this frame (plans as given):
 *  podium way/1384835601 (9 levels) y -30.9..-12.8;
 *  45-storey block way/303565461 (mapped as the whole outline north of
 *    y -12.9; drawn as the west strip the massing and photos show);
 *  54-storey wing way/303565464, the wedge on Yonge;
 *  tower way/303565462 (78 levels, height 252) x -15.2..15.7, y -12.9..31.4;
 *  crown way/979296998 (252-264) and way/979296999 (252-272), skillion.
 *  - published: 272 m, 78 storeys (Wikipedia; CTBUH).
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    54-storey wing 174.7 m, 45-storey block 143.1 m, tower tier averages
 *    259.4 (east) and 251.4 (west), consistent with a top sloping from 272
 *    down to the west; the nine-level south part 49.2 m.
 *  - crown: the roof line from a2 (24 m drop over the 31 m width, flat for
 *    the first few metres at the east end, then curving down); OSM's crown
 *    split and roof:height are not used beyond the 252 m base and 272 top.
 *  - floor-band rhythm: 252 m / 78 storeys = 3.23 m; the tower glass is
 *    banded every three storeys, the 45-storey block every two (its white
 *    balcony slabs), the Yonge wing every three.
 *  - ground: Mapterhorn z15 0.6-2.0 m across the footprint, falling to the
 *    south-east; elevation 0.
 *
 * Colours: the glass is a mid blue-teal window variant #6f97ab (lead review: the photos show
 * blue-green reflective glass, lighter than the slate); the balcony slabs and podium bands pale
 * trim.
 * Night: the residential glass glows; the crown's rim is a lit band
 * (`neon`; the top is lit in changing colours, drawn in a pale blue; no
 * night photo was found, so its extent is estimated). The street doors are
 * all in the retail podium the map draws, so the model has none.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  a1 "Aura skyscraper in Toronto.jpg", Maksim Sokolov (maxergon.com),
 *     CC BY-SA 4.0 — from the park to the north-west.
 *     https://commons.wikimedia.org/wiki/File:Aura_skyscraper_in_Toronto.jpg
 *  a2 "Aura College Park 2025-05-18.jpg", JK Liu, CC BY-SA 4.0 — the whole
 *     tower and crown, the Yonge wing at the left.
 *     https://commons.wikimedia.org/wiki/File:Aura_College_Park_2025-05-18.jpg
 *  a3 "Aura Condo at College Park.JPG", Howard64NH, CC BY-SA 3.0 — the
 *     retail podium's canopy and the tower over it from Yonge Street.
 *     https://commons.wikimedia.org/wiki/File:Aura_Condo_at_College_Park.JPG
 *  a5 "Toronto s Aura building, on the NW corner of Yonge and Gerrard,
 *     2017 07 31 (44158560600).jpg", booledozer, CC0 — the podium corner.
 *     https://commons.wikimedia.org/wiki/File:Toronto_s_Aura_building,_on_the_NW_corner_of_Yonge_and_Gerrard,_2017_07_31_(44158560600).jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the nine-level base's facade (no clear photo; drawn as banded
 * glass); which of the crown's ends is high is
 * read from two photos taken from the north side; the stepped terraces at
 * the 45-storey block's foot and the balconies' exact rhythm are
 * simplified; the north and west faces are seen only obliquely.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { capPoly, ccw, offset, wall, save, type XY } from './atl-flatiron-building'

const glass = new Part(), trim = new Part(), roof = new Part(), neon = new Part()

// ── Plans (OSM, in the frame) ──
const PODIUM = ccw([[-16.82, -12.91], [-7.71, -12.89], [5.28, -12.85], [14.12, -12.83], [11.42, -30.86], [-17.01, -29.85]])
// The 45-storey part: OSM maps it as the whole outline under the tower
// (way/303565461), but the massing's 143 m tier is only the west strip
// (x -19..-8.5) and the photos show the tower's glass running down between
// the two shoulders, so it is that strip.
const BLOCK = ccw([[-16.82, -12.91], [-8.5, -12.9], [-8.5, 26.8], [-15.74, 26.66]])
const WING = ccw([[5.28, -12.85], [14.12, -12.83], [20.90, 28.54], [12.15, 27.54], [9.50, 27.24]])
const TOWER_OSM: XY[] = [[-7.71, -12.89], [-7.64, -10.74], [-11.05, -10.22], [-12.34, -9.83], [-13.02, -8.78], [-13.68, -7.10], [-14.42, -3.95], [-14.99, -1.29], [-15.16, 2.40], [-14.85, 5.69], [-14.31, 8.67], [-13.25, 12.44], [-12.15, 15.72], [-11.01, 18.54], [-9.28, 21.67], [-7.48, 24.36], [-5.54, 26.87], [-3.74, 28.75], [-2.70, 29.80], [-1.74, 30.37], [0.22, 31.37], [1.58, 31.32], [2.63, 30.29], [3.26, 28.88], [3.64, 26.87], [9.50, 27.24], [12.15, 27.54], [13.17, 25.11], [14.49, 21.49], [14.94, 19.07], [15.42, 16.93], [15.72, 13.20], [15.71, 10.04], [15.50, 6.06], [14.59, 1.90], [13.51, -1.04], [12.22, -4.01], [11.56, -5.42], [10.72, -7.07], [9.44, -9.21], [7.98, -10.82], [6.65, -11.98], [5.28, -12.85]]

/** Resample a closed ring to n points evenly along its length. */
function resample(ring: XY[], n: number): XY[] {
  const segs = ring.map((a, i) => { const b = ring[(i + 1) % ring.length]; return { a, b, l: Math.hypot(b[0] - a[0], b[1] - a[1]) } })
  const total = segs.reduce((s, g) => s + g.l, 0)
  const out: XY[] = []
  let k = 0, acc = 0
  for (let i = 0; i < n; i++) {
    const d = (total * i) / n
    while (acc + segs[k].l < d) { acc += segs[k].l; k++ }
    const t = (d - acc) / segs[k].l
    out.push([segs[k].a[0] + (segs[k].b[0] - segs[k].a[0]) * t, segs[k].a[1] + (segs[k].b[1] - segs[k].a[1]) * t])
  }
  return out
}
const TOWER = ccw(resample(TOWER_OSM, 32))

/** A floor band: the outer face only, `out` off the wall, from z to z+h. */
function bandOut(p: Part, ring: XY[], z: number, h: number, out: number) {
  wall(p, offset(ring, out), z, z + h)
  // its top, so it reads as a slab edge from above
  const o = offset(ring, out)
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    p.quad([ring[i][0], ring[i][1], z + h], [o[i][0], o[i][1], z + h], [o[j][0], o[j][1], z + h], [ring[j][0], ring[j][1], z + h])
  }
}

// ── Heights ──
const FL = 252 / 78
const RETAIL = 16 // the 4-storey retail podium round the base (map-drawn; estimated)
const POD = 49.2, BLK = 143.1, WNG = 174.7, TOP0 = 252, TOP1 = 272, DROP = 24

// ── The nine-level base on the Gerrard side: glass banded in white ──
wall(glass, PODIUM, 0, POD)
for (let z = 2 * 5.47; z < POD - 3; z += 2 * 5.47) bandOut(trim, PODIUM, z - 1.2, 1.2, 0.3)
bandOut(trim, PODIUM, POD - 1.6, 1.6, 0.3)
capPoly(roof, PODIUM, POD, true)

// ── The 45-storey west block with its white balcony bands ──
wall(glass, BLOCK, 0, BLK)
for (let z = RETAIL + 2 * FL; z < BLK - 1; z += 2 * FL) bandOut(trim, BLOCK, z - 1.0, 1.0, 0.6)
bandOut(trim, BLOCK, BLK - 1.2, 1.2, 0.45)
capPoly(roof, BLOCK, BLK, true)

// ── The 54-storey wing on Yonge: darker grid, bands every three storeys ──
wall(glass, WING, 0, WNG)
for (let z = RETAIL + 3 * FL; z < WNG - 1; z += 3 * FL) bandOut(trim, WING, z - 0.3, 0.3, 0.15)
bandOut(trim, WING, WNG - 1.0, 1.0, 0.25)
capPoly(roof, WING, WNG, true)

// ── The tower: glass with a pale line every three storeys ──
wall(glass, TOWER, 0, TOP0)
for (let z = RETAIL + 3 * FL; z < TOP0 - 1; z += 3 * FL) bandOut(trim, TOWER, z - 0.3, 0.3, 0.15)

// ── The crown: the glass carries on up to a roof line falling from the east ──
{
  const xs = TOWER.map(([x]) => x), xE = Math.max(...xs), xW = Math.min(...xs)
  const flat = 3 // metres level at the east end (a2)
  const zTop = (x: number) => {
    const t = Math.max(0, (xE - flat - x) / (xE - flat - xW))
    return TOP1 - DROP * t * t
  }
  const n = TOWER.length
  for (let i = 0; i < n; i++) {
    const a = TOWER[i], b = TOWER[(i + 1) % n], za = zTop(a[0]), zb = zTop(b[0])
    glass.quad([a[0], a[1], TOP0], [b[0], b[1], TOP0], [b[0], b[1], zb - 1.6], [a[0], a[1], za - 1.6])
    // the lit rim, just proud of the glass
    const o = offset(TOWER, 0.12), ao = o[i], bo = o[(i + 1) % n]
    neon.quad([ao[0], ao[1], za - 1.6], [bo[0], bo[1], zb - 1.6], [bo[0], bo[1], zb], [ao[0], ao[1], za])
    neon.quad([a[0], a[1], za], [ao[0], ao[1], za], [bo[0], bo[1], zb], [b[0], b[1], zb])
  }
  // the sloping roof: a fan from the plan's centre
  const cx = TOWER.reduce((s, p) => s + p[0], 0) / n, cy = TOWER.reduce((s, p) => s + p[1], 0) / n
  const c: V3 = [cx, cy, zTop(cx) - 0.3]
  for (let i = 0; i < n; i++) {
    const a = TOWER[i], b = TOWER[(i + 1) % n]
    roof.tri(c, [a[0], a[1], zTop(a[0])], [b[0], b[1], zTop(b[0])])
  }
}

await save('tor-aura', 'Aura', [
  { part: glass, material: windowVariant(2, 0x6f97ab) }, // mid blue-teal reflective glass (photos)
  { part: trim, material: PALETTE.trim },
  { part: roof, material: PALETTE.roof },
  { part: neon, material: finish('neon-aura-crown', 0xa9d4ea) },
], { anchor: [43.6593466, -79.3827984], bearing: 343.3 }, 5000)
