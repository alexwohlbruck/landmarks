/**
 * Museo de la Revolución (the former Palacio Presidencial, 1913–1920;
 * Carlos Maruri and Paul Belau), Refugio and Avenida de las Misiones, La
 * Habana: the eclectic palace of pale stone over an arcade, two tall
 * storeys of windows and balconies under a balustrade, a recessed attic
 * storey, corner turrets, and the ribbed dome on its columned drum (the
 * Tiffany glass dome is its inside). Original procedural geometry, CC0-1.0.
 *   bun generators/hav-museo-revolucion.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 7.6 so the
 * fronts run along the axes; origin at the anchor on the lowest ground.
 * Anchor -82.356695, 23.141586 = area centroid of OSM way/23872614.
 *
 * Plan (OSM, exact as tagged): the outline way/23872614 (4 levels); the
 * dome's square base way/1204413796 (6 levels, 15 m), its drum
 * way/1204413797 (8 levels, 9.2 m across), the lantern way/1204413798 (9
 * levels, 4.6 m) and the finial way/1204413799 (10 levels, 2.3 m).
 *
 * Heights (no lidar or open aerials cover Cuba), estimated from the photos,
 * scaled by OSM's 9.2 m drum (about 11–12 px a metre in the Jordi
 * postcard): the arcade 6.5 m, the two main storeys to the balustrade at
 * 19.5, the recessed attic storey to 23.5; the dome's square base stage to
 * 25, the drum (columns and windows) to 30.5, the ribbed dome to 36, the
 * lantern to 38.5 and its finial to 39.8.
 *
 * Ground: Mapterhorn is only z12 here (a 4 m rise across the site that
 * the flat Misiones side doesn't show); walls to y = 0. Elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Edicion Jordi - Palacio Presidencial.jpg, Edicion Jordi, public
 *    domain (postcard: the two fronts, corner turrets, attic and dome)
 *    https://commons.wikimedia.org/wiki/File:Edicion_Jordi_-_Palacio_Presidencial.jpg
 *  - Aerial view of Presidential Palace and Zayas Square in Havana.jpg,
 *    public domain (1930s oblique from the south-west: plan, dome)
 *    https://commons.wikimedia.org/wiki/File:Aerial_view_of_Presidential_Palace_and_Zayas_Square_in_Havana.jpg
 *  - Exterior del Museo de la Revolución en La Habana 01.jpg and 03.jpg,
 *    Luis Alvaz, CC BY-SA 4.0 (the arcade, corner pavilion and windows
 *    today; the dome's colour)
 *    https://commons.wikimedia.org/wiki/File:Exterior_del_Museo_de_la_Revoluci%C3%B3n_en_La_Habana_01.jpg
 *    https://commons.wikimedia.org/wiki/File:Exterior_del_Museo_de_la_Revoluci%C3%B3n_en_La_Habana_03.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the dome's outside is drawn pale like the stone (Alvaz's photo;
 * its glazed tiles' colour is not clear in any open photo); the north
 * (rear) fronts and the courtyard have no photo; the Granma memorial and
 * the tank outside are other features and not drawn.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, capPoly, offset, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'
import { parapet } from './hav-castillo-real-fuerza'

const ANCHOR = { lng: -82.356695, lat: 23.141586 }, BEARING = 7.6
const F = (c: XY[]) => toFrame(c, ANCHOR, BEARING)
const OUT = F([[-82.3569729, 23.1414067], [-82.356459, 23.1413433], [-82.356402, 23.1417139], [-82.3565096, 23.1417224], [-82.3564972, 23.1417989], [-82.3568146, 23.1418381], [-82.356827, 23.1417531], [-82.3569206, 23.1417647]])
const BASE = F([[-82.3567542, 23.1417501], [-82.3567682, 23.1416143], [-82.3565797, 23.1415979], [-82.3565657, 23.1417337]])
const cen = (r: XY[]): XY => [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length]
const DC = cen(BASE)

const STONE = { ...finish('palacio-stone', 0xe8e1d3), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.9) }
const stone = new Part(), win = new Part(), roof = new Part(), dome = new Part(), dark = new Part()

const ARC = 6.5, BAL = 19.5, ATT = 23.5
prism(stone, OUT, 0, BAL - 0.6, null, 0)
stone.loft([at(OUT, ARC - 0.3), at(offset(OUT, 0.5), ARC), at(offset(OUT, 0.5), ARC + 0.4), at(OUT, ARC + 0.5)])
stone.loft([at(OUT, BAL - 1.6), at(offset(OUT, 0.7), BAL - 0.8), at(offset(OUT, 0.7), BAL - 0.6), at(OUT, BAL - 0.6)])
parapet(stone, null, OUT, BAL - 0.6, BAL + 0.6, 0.5, 0.05, BAL - 0.6)
// the recessed attic storey behind the balustrade, its flat roof
const ATTR = offset(OUT, -2.6)
prism(stone, ATTR, BAL - 0.7, ATT, roof, 0.3)

// ── the fronts: the arcade, the two main storeys (square windows over arched ones with
// balconies, a bay per 5 m between piers), the attic's windows ──
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 5) continue
  const n = Math.max(1, Math.round(L / 4.8))
  for (let k = 0; k < n; k++) {
    const s = (L * (k + 0.5)) / n
    onWall(dark, a, b, archShape(s, 3.0, 0, 4.2, 8), 0.06)
    onWall(win, a, b, rectShape(s - 0.8, s + 0.8, ARC + 1.2, ARC + 5.0), 0.06)
    onWall(win, a, b, archShape(s, 1.6, ARC + 7.0, ARC + 10.4, 6), 0.06)
    onWall(stone, a, b, rectShape(s - 1.2, s + 1.2, ARC + 6.4, ARC + 6.8), 0.35) // balcony
  }
}
for (let i = 0; i < ATTR.length; i++) {
  const a = ATTR[i], b = ATTR[(i + 1) % ATTR.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 5) continue
  const n = Math.max(1, Math.round(L / 4.8))
  for (let k = 0; k < n; k++) onWall(win, a, b, rectShape((L * (k + 0.5)) / n - 0.7, (L * (k + 0.5)) / n + 0.7, BAL + 0.8, ATT - 1.0), 0.06)
}

// ── the corner turrets (pinnacled pavilions on the four outer corners, Jordi) ──
{
  const xs = OUT.map((p) => p[0]), ys = OUT.map((p) => p[1])
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys)
  const corners: XY[] = [[x0 + 1.6, y0 + 1.6], [x1 - 1.6, y0 + 1.6], [x1 - 1.6, 9.6], [x0 + 1.6, 9.0]]
  for (const c of corners) {
    box(stone, c[0] - 1.6, c[0] + 1.6, c[1] - 1.6, c[1] + 1.6, BAL - 1, BAL + 3.2, stone, 0.25)
    revolve(stone, c, [[1.1, BAL + 3.2], [1.1, BAL + 4.4], [0.5, BAL + 5.6], [0.15, BAL + 6.6], [0, BAL + 7.0]], 8, Math.PI / 8, true, false)
  }
}

// ── the dome: square base stage, the columned drum, the ribbed dome, the lantern ──
prism(stone, BASE, ATT - 0.5, 25.0, roof, 0.3)
revolve(stone, DC, [[4.9, 25.0], [4.9, 25.6], [4.6, 25.7], [4.6, 30.0], [5.0, 30.2], [5.0, 30.6], [4.6, 30.65]], 16, 0, false, true)
for (let k = 0; k < 12; k++) {
  const ang = (k * Math.PI) / 6 + Math.PI / 12, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
  const q = archShape(0, 1.3, 26.4, 28.8, 6).map(([s, z]): V3 => [DC[0] + u[0] * 4.62 + t[0] * s, DC[1] + u[1] * 4.62 + t[1] * s, z])
  for (let m = 1; m < q.length - 1; m++) win.tri(q[0], q[m], q[m + 1])
}
revolve(dome, DC, [[4.6, 30.6], [4.45, 31.9], [4.0, 33.1], [3.2, 34.2], [2.1, 35.2], [1.2, 35.8], [1.2, 36.0]], 16, 0, false, false)
// the ribs: eight bold bands over the dome
for (let k = 0; k < 8; k++) {
  const ang = (k * Math.PI) / 4, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
  const prof: [number, number][] = [[4.65, 30.6], [4.5, 31.9], [4.05, 33.1], [3.25, 34.2], [2.15, 35.2], [1.25, 35.8]]
  for (let m = 0; m < prof.length - 1; m++) {
    const [r0, z0] = prof[m], [r1, z1] = prof[m + 1], w = 0.25
    const P = (r: number, z: number, s: number, o: number): V3 => [DC[0] + u[0] * (r + o) + t[0] * s, DC[1] + u[1] * (r + o) + t[1] * s, z]
    stone.quad(P(r0, z0, -w, 0.12), P(r0, z0, w, 0.12), P(r1, z1, w, 0.12), P(r1, z1, -w, 0.12))
  }
}
revolve(stone, DC, [[1.3, 35.9], [1.3, 37.6], [1.55, 37.8], [1.2, 38.1], [0.6, 38.5], [0.25, 38.6], [0.25, 39.2], [0, 39.8]], 12, 0, false, true)
for (let k = 0; k < 6; k++) {
  const ang = (k * Math.PI) / 3, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
  const q = rectShape(-0.3, 0.3, 36.3, 37.3).map(([s, z]): V3 => [DC[0] + u[0] * 1.33 + t[0] * s, DC[1] + u[1] * 1.33 + t[1] * s, z])
  win.tri(q[0], q[1], q[2]); win.tri(q[0], q[2], q[3])
}
void capPoly

await save('hav-museo-revolucion', 'Museo de la Revolución', [
  { part: stone, material: STONE },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: dome, material: finish('palacio-dome', 0xf2eadb) },
  { part: dark, material: finish('palacio-arcade', 0x6f6a62) },
], { height: 39.8, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 5000)
