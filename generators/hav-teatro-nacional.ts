/**
 * Teatro Nacional de Cuba, Plaza de la Revolución, Havana — procedural,
 * CC0-1.0, no textures.
 *   bun generators/hav-teatro-nacional.ts
 *
 * Begun 1952, completed 1979: two fan-shaped halls back to back about a
 * concrete fly tower, the large Sala Avellaneda facing the plaza and the
 * Sala Covarrubias the other way. Each hall's curved front is a white
 * cantilevered band with a ribbon of windows, over a recessed glazed
 * ground level and under a set-back parapet; a yellow angled frame marks
 * a side entrance.
 *
 * Map frame: x east, y north, z up, metres; bearing 28.6°, the fly
 * tower's axis (OSM part edges at 28.6° and 118.3°). Anchor at the area
 * centroid of OSM way/328266465: -82.3880544, 23.125724. The big hall's
 * front faces +x (118.6°, toward the plaza).
 *
 * Evidence
 * - OSM (measured): way/328266465 (building, amenity=theatre, 4 levels,
 *   roof skillion, wikidata Q6978918): split here at the fly tower into
 *   the big hall (x -1.3…58.4), the small hall (x -66…-26) and the
 *   annex to the south (x -36.9…-25.1, y -39.5…-10.3); way/755777808
 *   (part, 9 levels): the fly tower x -26…-1.3, y -17.8…22.9.
 * - Published: two halls, Avellaneda and Covarrubias, 3,500 seats in all;
 *   begun 1952, finished 1979 (Wikipedia, "Plaza de la Revolución").
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   - Teatre Nacional de Cuba 2.JPG, Mmoyaq, CC BY-SA 3.0 (the big hall
 *     square-on: band, ribbon windows, parapet, glazed ground level)
 *     https://commons.wikimedia.org/wiki/File:Teatre_Nacional_de_Cuba_2.JPG
 *   - Teatre Nacional de Cuba 1.JPG, Mmoyaq, CC BY-SA 3.0 (a curved front
 *     close: the cantilever and its soffit)
 *     https://commons.wikimedia.org/wiki/File:Teatre_Nacional_de_Cuba_1.JPG
 *   - TeatroNacional de Cuba.JPG, Lezumbalaberenjena, public domain
 *     https://commons.wikimedia.org/wiki/File:TeatroNacional_de_Cuba.JPG
 *   - Lateral Teatro Nacional de Cuba.JPG, Mmoyaq, CC BY-SA 3.0 (the
 *     yellow frame and the fly tower behind)
 *     https://commons.wikimedia.org/wiki/File:Lateral_Teatro_Nacional_de_Cuba.JPG
 *
 * Numbers (estimated: the big hall's front photo scaled to OSM's 64.8 m
 * chord, about 8.9 px/m at the middle of the curve)
 * - Big hall: glazed ground level to 15.5 m, set 3.5 m back under the
 *   band; the band 15.5–24.5 with its ribbon windows 17.5–22; the
 *   parapet set back 2.5 m, to 29.
 * - Small hall: the same parts lower, to 11, 18 and 22 (photo 1,
 *   estimated). Fly tower 36 m (9 levels): it rises above the small hall in
 *   the side photo but does not show over the big hall's parapet in the
 *   square-on photo from the plaza, which caps it at about 38 m. Annex 12 m.
 * - The roofs are drawn flat at the parapet (OSM says skillion; their
 *   slope is not seen in any photo).
 *
 * Doubts: the yellow frame's exact place (drawn on the annex's south
 * face, where the side photo seems to stand); the small hall's heights.
 *
 * Night: the glazing glows.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { box, face, panel, prism, offsetRing, ccw, quad, type XY } from './hav-plaza-kit'

const concrete = new Part(), white = new Part(), win = new Part(), roof = new Part(), yellow = new Part(), shade = new Part()

const BIG: XY[] = [[-1.3, 13.5], [4.9, 13.5], [49.1, 32.7], [55.0, 20.2], [58.0, 7.8], [58.4, -7.1], [55.7, -21.9], [52.7, -27.4], [49.2, -32.1], [3.5, -9.4], [-1.3, -9.6]]
const SMALL: XY[] = [[-26.0, -10.3], [-26.0, 14.5], [-34.1, 14.4], [-59.4, 25.3], [-63.5, 17.8], [-65.3, 9.9], [-66.0, 1.0], [-65.2, -7.1], [-62.7, -16.7], [-36.9, -10.3]]
const ANNEX: XY[] = [[-36.6, -39.5], [-25.1, -39.3], [-26.0, -17.8], [-26.0, -10.3], [-36.9, -10.3]]

/** A hall: recessed glazed ground level, the cantilevered band, the set-back parapet. */
function hall(ring: XY[], g: number, b: number, p: number, front: (a: XY, b: XY) => boolean) {
  const r = ccw(ring), inner = offsetRing(r, -3.5), par = offsetRing(r, -2.5)
  prism(concrete, inner, 0, g, null)
  prism(white, r, g, b, null)
  prism(concrete, par, b, p, roof)
  // The band's top between its edge and the parapet, and its soffit over the recess.
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    quad(roof, [...r[i], b] as V3, [...r[j], b] as V3, [...par[j], b] as V3, [...par[i], b] as V3)
    quad(shade, [...r[j], g] as V3, [...r[i], g] as V3, [...inner[i], g] as V3, [...inner[j], g] as V3)
  }
  for (let i = 0; i < r.length; i++) {
    const a = r[i], c = r[(i + 1) % r.length]
    if (!front(a, c)) continue
    const f = face(a, c)
    panel(win, f, 0.3, f.L - 0.3, g + 2, b - 2.5) // ribbon windows
    const ia = inner[i], ic = inner[(i + 1) % r.length], fi = face(ia, ic)
    if (fi.L > 1) panel(win, fi, 0.2, fi.L - 0.2, 0.6, g - 0.6) // glazed ground level
  }
}
hall(BIG, 15.5, 24.5, 29, (a, b) => a[0] > 4 && b[0] > 4)
hall(SMALL, 11, 18, 22, (a, b) => a[0] < -30 && b[0] < -30)

// Fly tower and annex.
box(concrete, -26.0, -1.3, -17.8, 22.9, 0, 36, roof)
prism(concrete, ANNEX, 0, 12, roof)
// The yellow angled frame on the annex's south face: a leaning pylon and its strut.
{
  const f = face([-36.6, -39.5], [-25.1, -39.3]), D = 1.2
  const leg = (u0: number, z0: number, u1: number, z1: number, w: number) => {
    const P = (u: number, z: number, o: number): V3 => f.at(u, z, o)
    const n = Math.hypot(u1 - u0, z1 - z0), du = (-(z1 - z0) / n) * w / 2, dz = ((u1 - u0) / n) * w / 2
    const A = [u0 - du, z0 - dz], B = [u0 + du, z0 + dz], C = [u1 + du, z1 + dz], E = [u1 - du, z1 - dz]
    quad(yellow, P(A[0], A[1], D), P(E[0], E[1], D), P(C[0], C[1], D), P(B[0], B[1], D))
    quad(yellow, P(A[0], A[1], 0), P(A[0], A[1], D), P(B[0], B[1], D), P(B[0], B[1], 0))
    quad(yellow, P(E[0], E[1], D), P(E[0], E[1], 0), P(C[0], C[1], 0), P(C[0], C[1], D))
    quad(yellow, P(B[0], B[1], D), P(C[0], C[1], D), P(C[0], C[1], 0), P(B[0], B[1], 0))
  }
  leg(1.0, 0, 4.0, 14, 1.2) // the leaning pylon
  leg(4.0, 14, 11.0, 6, 0.9) // the strut down to the canopy
  box(yellow, -36.0, -26.0, -41.5, -39.5, 5.6, 6.4, yellow) // the canopy slab over the doors
  panel(win, f, 1.5, f.L - 1.0, 0.3, 5.4)
}

const parts = [
  { part: concrete, material: finish('teatro-concrete', 0xdcd6cb) },
  { part: white, material: PALETTE.trim },
  { part: win, material: windowVariant(2, 0x7c919c) },
  { part: roof, material: PALETTE.roof },
  { part: yellow, material: finish('teatro-yellow', 0xe8c35a) },
  { part: shade, material: finish('ground-shade', 0x8a857e) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Teatro Nacional de Cuba', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 28.6, osm: 'way/328266465', height: 36,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-teatro-nacional.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
