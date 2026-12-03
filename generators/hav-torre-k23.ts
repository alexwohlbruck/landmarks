/**
 * Gran Torre K23 (Torre K; Iberostar Selection La Habana, opened 2024–2025),
 * Calle 23 and K, Vedado, La Habana: the tallest building in Cuba, a blue
 * glass slab whose top eleven storeys shift sideways over a white
 * cantilevered ledge, the long faces gridded with pale mullions over a
 * lighter central field, a pale vertical fin at the ends, on a three-storey
 * podium. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-torre-k23.ts
 *
 * Map frame: x along the slab (toward the south-east), y across it (toward
 * the north-east), z up, metres; turned to bearing 50.5 so the slab's long
 * faces run along x. Anchor -82.384202, 23.138422 = area centroid of OSM
 * way/1107738384.
 *
 * Plan and heights: the tower way/1107738384 (OSM height 154, 42 levels,
 * 57 x 26 m; published 154 m, 42 floors, Wikipedia "Torre K23"); the
 * podium way/1203812751 (3 levels, drawn 8 m, a glazed base). OSM's two
 * thin parts (way/1207327403, 1207327404, levels 30–31 and 31–42, heights
 * swapped) are the terrace and upper tower; the terrace is drawn from the
 * photos instead.
 *
 * Measured from Germanramos2's and Escla's photos, against the tower's 26 m
 * end: the sky terrace at about 2/3 height (102–109 m, two storeys) as a
 * white slab projecting 8 m over the street (south-west) face and 5 m past
 * the north-west end, with a dark recessed underside; the upper tower set
 * 1.5 m back from the street face above it; the lighter gridded field on
 * the long faces (about 60% of the length) and the pale fin at the ends
 * (1.5 m); the dark solid panel on the south-east end.
 *
 * Ground: Mapterhorn is only z12 here; walls to y = 0. Elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE; all 2022–2025):
 *  - Torre K 20250829 01.jpg and 02.jpg, Germanramos2, CC BY-SA 4.0 (the
 *    street face, the sky terrace)
 *    https://commons.wikimedia.org/wiki/File:Torre_K_20250829_01.jpg
 *    https://commons.wikimedia.org/wiki/File:Torre_K_20250829_02.jpg
 *  - Hotel Torre K Havana from Coppelia.jpg, Escla, CC BY 3.0 (the
 *    south-east end with its fin and solid panel)
 *    https://commons.wikimedia.org/wiki/File:Hotel_Torre_K_Havana_from_Coppelia.jpg
 *  - Havana Libre y Torre K.jpg, Escla, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:Havana_Libre_y_Torre_K.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: which long face the ledge cantilevers from is read from two
 * photos whose camera sides are estimated; the south-west face and the
 * north-west end are only seen
 * obliquely; the rooftop plant and crane are left out; the neighbouring
 * five-storey block way/1203812752 is a separate building and not drawn.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { box, prism, save, toFrame, type XY } from './atl-flatiron-building'

const ANCHOR = { lng: -82.384202, lat: 23.138422 }, BEARING = 50.5
const F = (c: XY[]) => toFrame(c, ANCHOR, BEARING)
const T = F([[-82.3844536, 23.1385385], [-82.3842582, 23.1386857], [-82.3841924, 23.1386119], [-82.3839096, 23.1382946], [-82.384105, 23.1381473]])
const POD = F([[-82.3845727, 23.1384913], [-82.3842122, 23.1387648], [-82.38382, 23.1383277], [-82.3840252, 23.138172], [-82.3841805, 23.1380541]])
const xs = T.map((p) => p[0]), ys = T.map((p) => p[1])
const X0 = Math.min(...xs), X1 = Math.max(...xs), Y0 = Math.min(...ys), Y1 = Math.max(...ys)
// which side is north-east: the ledge side. In this frame +y points to compass 320.5 - ... check by the strip
const NE = F([[-82.3842582, 23.1386857], [-82.3842271, 23.1387091], [-82.3838784, 23.1383181], [-82.3839096, 23.1382946]])
const neSign = NE.reduce((s, p) => s + p[1], 0) / 4 > (Y0 + Y1) / 2 ? 1 : -1

const glass = new Part(), field = new Part(), white = new Part(), roof = new Part(), pod = new Part(), under = roof
const LOW = 102, LEDGE = 109, TOP = 154, PODH = 8, SH = 1.5

// ── the podium ──
prism(pod, POD, 0, PODH, roof, 0.3)
for (let i = 0; i < POD.length; i++) {
  const a = POD[i], b = POD[(i + 1) % POD.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L > 6) { const t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [t[1], -t[0]], P = (s: number, z: number): V3 => [a[0] + t[0] * s + n[0] * 0.05, a[1] + t[1] * s + n[1] * 0.05, z]; field.quad(P(1, 0.4), P(L - 1, 0.4), P(L - 1, PODH - 1.4), P(1, PODH - 1.4)) }
}
// ── the lower body, the ledge, the shifted upper body ──
box(glass, X0, X1, Y0, Y1, 0, LOW, null, 0)
const ly0 = neSign > 0 ? Y0 : Y0 - 0.0, ly1 = neSign > 0 ? Y1 + SH : Y1
// the upper tower stands 1.5 m back from the street (south-west) face over the ledge
const uy0 = neSign > 0 ? Y0 + SH : Y0, uy1 = neSign > 0 ? Y1 : Y1 - SH
// the ledge: a deep white slab, projecting about 5 m off the south-west face and 3 m past
// the north-west end (the photos show it deeper than OSM's 3 m strip)
{
  // the sky terrace: a two-storey white slab, 8 m out over the street face and 5 m past the
  // north-west end, with a dark recessed underside
  const lx0 = X0 - 5, lx1 = X1 + 0.6, ly0 = neSign > 0 ? Y0 - 8 : Y0 - 0.6, ly1 = neSign > 0 ? Y1 + 0.6 : Y1 + 8
  box(white, lx0, lx1, ly0, ly1, LOW + 1.2, LEDGE, white, 0.3, false)
  box(under, lx0 + 0.5, lx1 - 0.5, ly0 + 0.5, ly1 - 0.5, LOW, LOW + 1.2, null, 0, true)
}
box(glass, X0, X1, uy0, uy1, LEDGE, TOP, roof, 0.4)
void ly0; void ly1

// ── the long faces: a lighter central field with pale mullion lines; the ends: a fin and a solid panel ──
const out = 0.06
const faceX = (y: number, sgn: number, z0: number, z1: number) => {
  // a long face at y, outward sgn (+1 north side): the lighter field and its mullions
  const fx0 = X0 + (X1 - X0) * 0.2, fx1 = X1 - (X1 - X0) * 0.2, yy = y + sgn * out
  const q = (a: V3, b: V3, c: V3, d: V3) => (sgn > 0 ? field.quad(d, c, b, a) : field.quad(a, b, c, d))
  q([fx0, yy, z0], [fx1, yy, z0], [fx1, yy, z1], [fx0, yy, z1])
  const n = 8
  for (let k = 0; k <= n; k++) {
    const x = fx0 + ((fx1 - fx0) * k) / n, y2 = y + sgn * (out + 0.04)
    const r = (a: V3, b: V3, c: V3, d: V3) => (sgn > 0 ? white.quad(d, c, b, a) : white.quad(a, b, c, d))
    r([x - 0.2, y2, z0], [x + 0.2, y2, z0], [x + 0.2, y2, z1], [x - 0.2, y2, z1])
  }
  // floor-group lines every three storeys (about 11 m)
  for (let z = z0 + 11; z < z1 - 2; z += 11) {
    const y2 = y + sgn * (out + 0.04)
    const r = (a: V3, b: V3, c: V3, d: V3) => (sgn > 0 ? white.quad(d, c, b, a) : white.quad(a, b, c, d))
    r([fx0, y2, z - 0.25], [fx1, y2, z - 0.25], [fx1, y2, z + 0.25], [fx0, y2, z + 0.25])
  }
}
faceX(Y1, 1, PODH + 1, LOW - 1)
faceX(Y0, -1, PODH + 1, LOW - 1)
faceX(uy1, 1, LEDGE + 1, TOP - 1.5)
faceX(uy0, -1, LEDGE + 1, TOP - 1.5)
// the pale fin down each end, and the solid grey panel on the south-east (+x) end
for (const [x, sg] of [[X1, 1], [X0, -1]] as [number, number][]) {
  const xx = x + sg * 0.08, yc = (Y0 + Y1) / 2
  const r = (a: V3, b: V3, c: V3, d: V3) => (sg > 0 ? white.quad(a, b, c, d) : white.quad(d, c, b, a))
  r([xx, yc - 0.75, PODH], [xx, yc + 0.75, PODH], [xx, yc + 0.75, TOP - 0.5], [xx, yc - 0.75, TOP - 0.5])
}
{
  const xx = X1 + 0.06, yc = (Y0 + Y1) / 2
  roof.quad([xx, yc + 1.0, PODH + 2], [xx, Y1 - 1.0, PODH + 2], [xx, Y1 - 1.0, LOW - 2], [xx, yc + 1.0, LOW - 2])
}

await save('hav-torre-k23', 'Gran Torre K23', [
  { part: glass, material: windowVariant(2, 0x5f86b5) },
  { part: field, material: windowVariant(3, 0x9cb5cf) },
  { part: white, material: { ...PALETTE.trim, floodlight: () => 0.6 } },
  { part: roof, material: finish('k23-panel', 0x6c7686) },
  { part: pod, material: PALETTE.stone },
], { height: TOP, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 5000)
