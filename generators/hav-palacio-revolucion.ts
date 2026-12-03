/**
 * Palacio de la Revolución (built as the Palacio de Justicia, 1957–1965),
 * seat of the Council of State and of the Communist Party's Central
 * Committee, behind the José Martí Memorial, Havana — procedural, CC0-1.0,
 * no textures.
 *   bun generators/hav-palacio-revolucion.ts
 *
 * A square central block whose front is a tall loggia of sixteen stone
 * pillars under a solid attic, raised on a podium and reached by a broad
 * marble stair; two long five-storey wings splay forward from it at about
 * 45°; red tiled roofs round the edges of their ranges, flat roofs and
 * courts between (drawn as a 12 m red band round a pale flat roof).
 *
 * Map frame: x east, y north, z up, metres; bearing 20.2°, the central
 * block's axis (OSM edges at 20.2° and 110°). Anchor at the area centroid
 * of OSM way/23876176: -82.3871823, 23.1208208. The model's +y face
 * (facing 20°, toward the memorial) is the front.
 *
 * Evidence
 * - OSM (measured): multipolygon relation/2961543 (building=government,
 *   5 levels, "Palacio de la Revolución (Palacio de Justicia)", operator
 *   Consejo de Estado, roof:colour orange, wikidata Q6058329): outer
 *   way/23876176, split here into the central block and the two wings at
 *   their junctions (x -42.5 and 30); its two inner light wells
 *   (way/324185428, way/324185430) are not drawn (the roofs are capped
 *   whole).
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   - Comité Central PCC.jpg, Marco Zanferrari, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Comit%C3%A9_Central_PCC.jpg
 *     — square-on to the front: the loggia, attic, podium and stair.
 *   - PCC Headquarters, Havana (Cropped).jpg, Chris (Effervescing
 *     Elephant), CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:PCC_Headquarters,_Havana_(Cropped).jpg
 *   - Comité Central del PCC (panorama).jpg, Escla, CC BY-SA 3.0 (from the
 *     memorial: the wings, the stair's depth, the roofs)
 *     https://commons.wikimedia.org/wiki/File:Comit%C3%A9_Central_del_PCC_(panorama).jpg
 *   - Plaza de la Revolución (La Havana, Cuba) 20250829 009.jpg,
 *     Germanramos2, CC BY-SA 4.0 (from the memorial)
 *     https://commons.wikimedia.org/wiki/File:Plaza_de_la_Revoluci%C3%B3n_(La_Havana,_Cuba)_20250829_009.jpg
 *
 * Numbers (Zanferrari, 19.8 px/m on the 61.1 m OSM front)
 * - Front: the loggia floor 5.2 m above the forecourt; 16 pillars 1.1 m
 *   square on a 3.6 m pitch (15 openings), 12.6 m tall, broad end piers
 *   4.3 m; the loggia 3 m deep; the attic to 24.0. The rest of the
 *   central block 21.5 (aerial, a storey below the attic); the wings
 *   19.5 (photo: their roofline behind the front, five storeys).
 * - Stair: 54.5 m wide, eight broad flights (0.65 m each) over 24 m
 *   (aerial from the memorial, where it is about as deep as the loggia
 *   is tall plus its podium; estimated; outside OSM's outline).
 * - Windows: the wings and the block's sides two storeys to a panel per
 *   4.2 m bay (aerial: regular punched windows); the loggia's back wall
 *   glazed, its middle three openings bronze doors (photo).
 *
 * Doubts: the wings' courtyard sides and the back are seen only from the
 * memorial; the inner light wells are capped over.
 *
 * Terrain: Mapterhorn is only z12 here (about 38 m a pixel) and draws a
 * 16 m rise across the 290 m footprint, its crest east of the middle.
 * Placed rigidly on its lowest point, the stair, the podium and the
 * cheeks sit up to 8 m under that drawn ground (terrain check). The
 * photos show a level forecourt before the stair; the model is kept true
 * to them (evidence.md: terrain wrong for the site).
 *
 * Night: windows glow; the loggia's doors are lit.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { box, face, panel, prism, ccw, offsetRing, capRing, quad, type XY } from './hav-plaza-kit'

const stone = new Part(), win = new Part(), roof = new Part(), marble = new Part(), entrance = new Part(), flat = new Part()

const WEST: XY[] = [[-144.8, 30.5], [-78.8, -36.4], [-42.8, -35.4], [-42.1, 8.7], [-63.8, 8.7], [-115.4, 61.4]]
const EAST: XY[] = [[31.8, -33.2], [79.5, -31.6], [147.4, 35.1], [119.1, 65.6], [59.8, 9.4], [29.4, 10.2]]
const LF = 19.6 // the loggia's back wall
const CENTRAL: XY[] = [[-42.8, -35.4], [-42.9, -44.6], [-31.8, -44.6], [-31.9, -54.0], [17.7, -54.0], [28.7, -53.3], [28.9, -41.5], [31.8, -41.5], [31.8, -33.2], [29.4, 10.2], [29.4, 15.4], [24.3, 15.4], [24.3, LF], [-36.8, LF], [-36.8, 15.7], [-42.1, 15.7], [-42.1, 8.7]]
const WH = 19.5, CH = 21.5, AT = 24.0, PODIUM = 5.2, PL = 17.8

/** Walls, and a roof of red tile round its edge (12 m, the ranges) over a pale flat roof between them (aerial). */
function block(ring: XY[], H: number) {
  prism(stone, ring, 0, H, null)
  const r = ccw(ring), inner = offsetRing(r, -12)
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    quad(roof, [...r[i], H] as [number, number, number], [...r[j], H] as [number, number, number], [...inner[j], H] as [number, number, number], [...inner[i], H] as [number, number, number])
  }
  capRing(flat, inner, H)
}
block(WEST, WH)
block(EAST, WH)
prism(stone, CENTRAL, 0, CH, roof)
capRing(flat, [[-30.8, -42.0], [19.8, -42.0], [19.8, 7.6], [-30.8, 7.6]], CH + 0.04) // its flat middle, inside a 12 m tiled range
// The front block under the attic, 20 m deep, rising to 24 m.
box(stone, -36.8, 24.3, 0, LF, CH, AT, roof)

/** Window panels, two storeys to a panel, every 4.2 m, on one face. */
function windows(a: XY, b: XY, H: number) {
  const f = face(a, b)
  if (f.L < 5) return
  const n = Math.max(1, Math.round(f.L / 4.2)), bw = f.L / n
  for (let k = 0; k < n; k++) {
    const u0 = k * bw + 0.9, u1 = (k + 1) * bw - 0.9
    panel(win, f, u0, u1, 1.4, 3.4)
    for (let z = 4.6; z + 6.6 <= H - 0.8; z += 7.6) panel(win, f, u0, u1, z, z + 6.6)
  }
}
for (const [ring, H] of [[WEST, WH], [EAST, WH], [CENTRAL, CH]] as [XY[], number][]) {
  const r = ccw(ring)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (Math.abs(a[1] - LF) < 0.01 && Math.abs(b[1] - LF) < 0.01) continue // the loggia's wall, below
    if ((Math.abs(a[0] + 42.5) < 0.8 && Math.abs(b[0] + 42.5) < 0.8) || (Math.abs(a[0] - 30.6) < 1.5 && Math.abs(b[0] - 30.6) < 1.5)) continue // junctions
    windows(a, b, H)
  }
}

// The loggia: podium, back wall glazing and doors, pillars, end piers, attic.
const X0 = -36.8, X1 = 24.3, FY = 22.6
box(stone, X0, X1, LF, FY, 0, PODIUM, marble) // the podium, its top paved in marble
box(stone, X0, X1, LF, FY, PL, AT, roof) // the attic
box(stone, X0, X0 + 4.3, LF, FY, PODIUM, PL, null) // end piers
box(stone, X1 - 4.3, X1, LF, FY, PODIUM, PL, null)
{
  const g = face([X1 - 4.3, LF], [X0 + 4.3, LF]) // the loggia's back wall, walked east → west so it faces out (+y)
  const pitch = g.L / 15
  for (let k = 0; k < 15; k++) {
    const u0 = k * pitch + 0.55, u1 = (k + 1) * pitch - 0.55
    panel(k >= 6 && k <= 8 ? entrance : win, g, u0 + 0.2, u1 - 0.2, PODIUM + 0.2, PL - 1.2)
  }
  for (let k = 0; k <= 15; k++) {
    const x = X1 - 4.3 - k * pitch
    box(stone, x - 0.55, x + 0.55, FY - 1.1, FY, PODIUM, PL, null)
  }
}

// The stair: six broad flights down to the forecourt (outside OSM's outline).
for (let s = 0; s < 8; s++) {
  const z1 = PODIUM - s * (PODIUM / 8)
  box(marble, -33.5, 21.0, FY + s * 3, FY + (s + 1) * 3, 0, z1, marble)
}
// Stepped stone cheeks either side of the stair.
for (const x of [-35.5, 21.0]) box(stone, x, x + 2.0, FY, FY + 24, 0, 1.6, stone)

const parts = [
  { part: stone, material: finish('palacio-limestone', 0xd9d1bf) },
  { part: win, material: windowVariant(2, 0x6c7880) },
  { part: roof, material: finish('palacio-roof', 0xc99079) }, // red tile and membrane roofs (aerial), pulled light
  { part: marble, material: finish('palacio-marble', 0xe8e6e1) },
  { part: entrance, material: PALETTE.entrance },
  { part: flat, material: PALETTE.roof },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Palacio de la Revolución', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 20.2, osm: 'relation/2961543', height: AT,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-palacio-revolucion.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
void ([] as V3[])
