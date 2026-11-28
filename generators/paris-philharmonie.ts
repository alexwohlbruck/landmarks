/**
 * Philharmonie de Paris (Jean Nouvel, 2007–15), Parc de la Villette —
 * procedural, CC0-1.0, no textures. bun generators/paris-philharmonie.ts
 *
 * Frame: bearing 351.7° (the outline's long axis); +y runs north-north-west
 * along the building, +x east-north-east toward the boulevard périphérique.
 * Anchor: the area centroid of way/21502894, lng 2.3941783, lat 48.8918468.
 *
 * Covers and replaces: way/21502894 only (building=yes, layer 1, no height,
 * no parts). The Cité de la musique (way/63971254) stands apart to the
 * south-west and is not touched; the folies and the Trabendo are separate.
 *
 * Evidence
 * - OSM (measured): the outline, 101 × 164 m in this frame, with its pointed
 *   north-east end.
 * - Published (fr.wikipedia, "Philharmonie de Paris"): "une colline en
 *   aluminium couverte de pavés superposés horizontalement coupés d'un
 *   aileron", a hill of aluminium with stacked tilted slabs and a blade,
 *   whose roof path climbs to a belvedere.
 * - Photos:
 *   · "Jean Nouvel - Philharmonie de Paris - Photo 07" (Flickr 16120533680),
 *     Forgemind ArchiMedia, CC BY 2.0 — the front from the raised terrace:
 *     tilted strata rising toward the périphérique, the dark recessed lobby
 *     with the steel-clad hall, and the great top volume cantilevered far
 *     out at its high end.
 *     https://www.flickr.com/photos/44343967@N00/16120533680
 *   · "La Philharmonie de Paris" (Flickr 20192922398), Mustang Joe, CC0 —
 *     the top volume's edge and the tiles in light, mid and dark grey.
 *     https://www.flickr.com/photos/63234672@N04/20192922398
 *   · "Belvédère @ Philharmonie de Paris @ La Villette @ Paris
 *     (33090584494).jpg" and "Chemin du Belvédère @ Philharmonie de Paris @
 *     La Villette @ Paris (33776454232).jpg", Guilhem Vellut, CC BY 2.0
 *     (Commons) — the sloping roof with its path to the belvedere and the
 *     bird tiles in three tones.
 *     https://commons.wikimedia.org/wiki/File:Belv%C3%A9d%C3%A8re_@_Philharmonie_de_Paris_@_La_Villette_@_Paris_(33090584494).jpg
 *     https://commons.wikimedia.org/wiki/File:Chemin_du_Belv%C3%A9d%C3%A8re_@_Philharmonie_de_Paris_@_La_Villette_@_Paris_(33776454232).jpg
 * - Estimated (no published height found in the sources above): the
 *   terrace plinth 8 m; the strata, the hall and the top volume from the
 *   front photo against the 101 m width; the top volume 9 m thick at its low end and 13 m at its high end, about 53 m up
 *   (the figure usually quoted, not confirmed here) and the belvedere about
 *   37 m; the top volume's cantilever over the outline's pointed north-east
 *   end (the photo shows it high at the périphérique end; the plan
 *   placement is an estimate).
 * - Ground: Mapterhorn 3–5 m over the footprint; y = 0 at the lowest.
 * - Simplified: the bird tessellation (thousands of aluminium birds in
 *   several greys) is drawn as large triangular panels in three tones; the
 *   hall's stainless belt as one steel drum in the lobby; railings, the
 *   red underside lights and the escalators are left out.
 * - Night: the lobby glazing glows (`window`); the skin is unlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { save } from './dc-white-house'
import { type XY, capPoly } from './nyc-570-lexington'
import { revolve } from './paris-sacre-coeur'

const light = new Part(), mid = new Part(), dark = new Part(), win = new Part(), steel = new Part()
const PALE = [light, light, light, light, mid, mid, dark], DEEP = [light, mid, mid, mid, dark, dark]
let TONES = PALE

/** A steady pseudo-random number in [0, 1) for a panel. */
const hash = (a: number, b: number, c: number) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s) }
let face = 0

/** A quad (counter-clockwise from outside) split into nu × nv cells, each cut into two panels of the three tones. */
function tiled(a: V3, b: V3, c: V3, d: V3, cell = 9) {
  const L = (p: V3, q: V3) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
  const nu = Math.max(1, Math.round(L(a, b) / cell)), nv = Math.max(1, Math.round(L(a, d) / cell))
  const P = (u: number, v: number): V3 => {
    const ab = [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * u), dc = [0, 1, 2].map((k) => d[k] + (c[k] - d[k]) * u)
    return [0, 1, 2].map((k) => ab[k] + (dc[k] - ab[k]) * v) as V3
  }
  face++
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const p0 = P(i / nu, j / nv), p1 = P((i + 1) / nu, j / nv), p2 = P((i + 1) / nu, (j + 1) / nv), p3 = P(i / nu, (j + 1) / nv)
    const flip = hash(i, j, face + 7) > 0.5
    const t1 = TONES[Math.floor(hash(i, j, face) * TONES.length)], t2 = TONES[Math.floor(hash(j, i, face + 3) * TONES.length)]
    if (flip) { t1.tri(p0, p1, p2); t2.tri(p0, p2, p3) } else { t1.tri(p0, p1, p3); t2.tri(p1, p2, p3) }
  }
}

/**
 * A block over a convex quadrilateral `q` (counter-clockwise) with bottom
 * and top heights linear in x and y (zb, zt as [z at the origin, dz/dx,
 * dz/dy]); tiled walls and top, a dark soffit. Walls under 0.1 m are skipped.
 */
type Lin = [number, number, number]
function quadBlock(q: XY[], zb: Lin, zt: Lin, o: { soffit?: boolean; top?: boolean; wall?: Part } = {}) {
  const B = ([x, y]: XY): V3 => [x, y, zb[0] + zb[1] * x + zb[2] * y]
  const T = ([x, y]: XY): V3 => [x, y, zt[0] + zt[1] * x + zt[2] * y]
  for (let i = 0; i < 4; i++) {
    const a = q[i], b = q[(i + 1) % 4]
    if (T(a)[2] - B(a)[2] < 0.1 && T(b)[2] - B(b)[2] < 0.1) continue
    if (o.wall) o.wall.quad(B(a), B(b), T(b), T(a))
    else tiled(B(a), B(b), T(b), T(a), 8)
  }
  if (o.top !== false) tiled(T(q[0]), T(q[1]), T(q[2]), T(q[3]), 10)
  if (o.soffit) dark.quad(B(q[3]), B(q[2]), B(q[1]), B(q[0]))
}
/** The same over the rectangle x0…x1, y0…y1, heights given at (x0, y0). */
function block(x0: number, x1: number, y0: number, y1: number, zb: Lin, zt: Lin, o: { soffit?: boolean; top?: boolean; wall?: Part } = {}) {
  const at = (z: Lin): Lin => [z[0] - z[1] * x0 - z[2] * y0, z[1], z[2]]
  quadBlock([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], at(zb), at(zt), o)
}

// ---- The plinth: the raised terrace over the whole outline (OSM, this
// frame), its walls in the tiles and its deck paved with light birds.
const OUT: XY[] = [
  [-51.0, 37.9], [-51.0, -42.8], [-47.8, -74.6], [-32.9, -74.4], [-27.8, -73.9], [-13.0, -70.8], [2.0, -67.5], [37.6, -59.7],
  [49.8, -57.1], [41.2, -52.4], [45.7, -26.8], [46.9, -15.2], [48.4, 17.9], [48.6, 35.1], [44.7, 29.6], [44.0, 56.8], [49.8, 60.4],
  [47.5, 89.7], [17.5, 76.6],
]
const PL = 8
// The terrace stops short of the outline's pointed north-east end: the top
// volume cantilevers over it.
const PLINTH: XY[] = [...OUT.slice(0, 15), [44.0, 56.8], [-17.2, 57.0]]
{
  const ring = PLINTH // counter-clockwise
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    tiled([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], PL], [a[0], a[1], PL], 8)
  }
  capPoly(light, ring, PL)
}

// ---- The hall: dark glazed walls under the strata, with the steel belt
// bulging out at the lobby.
block(-38, 38, -54, 50, [PL, 0, 0], [32, 0, 0], { top: false, wall: win })
revolve(steel, -16, -32, [[22, PL], [26.5, PL + 3], [27.5, PL + 6], [26, PL + 9], [22, 18]], 16, false)

// ---- The strata: thin tilted slabs rising toward the north-east, stacked
// and offset, with dark soffits; the west slope of the hill up toward the
// belvedere; and the great top volume, its high end cantilevered over the
// outline's pointed north-east end.
block(-47, 46, -66, 56, [9, 0.02, 0.12], [12.5, 0.02, 0.12], { soffit: true }) // lower stratum
block(-44, 44, -60, 56, [20, 0.015, 0.12], [23.5, 0.015, 0.12], { soffit: true }) // upper stratum
block(-51, -38, -42, 36, [PL, 0, 0], [PL, 1.6, 0]) // the west slope of the hill, from the terrace up
TONES = DEEP // the top volume reads darker, silver birds on grey
quadBlock([[-30, -48], [42, -48], [47, 88], [-30, 40]], [29 + 0.03 * 30 + 0.07 * 48, 0.03, 0.07], [38 + 0.03 * 30 + 0.1 * 48, 0.03, 0.1], { soffit: true })
TONES = PALE

console.log({ light: light.triangles, mid: mid.triangles, dark: dark.triangles, win: win.triangles, steel: steel.triangles })
if (import.meta.main) await save('paris-philharmonie', 'Philharmonie de Paris', [
  { part: light, material: finish('phil-alu-light', 0xcdd1d4) },
  { part: mid, material: finish('phil-alu-mid', 0xa2a8ad) },
  { part: dark, material: finish('phil-alu-dark', 0x80878d) },
  { part: win, material: PALETTE.window },
  { part: steel, material: finish('phil-steel', 0xe2e6e9, 0.3) },
], { bearing: 351.7, osm: 'way/21502894', footprint: [100.9, 164.3], height: 52 })
