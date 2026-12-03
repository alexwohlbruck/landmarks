/**
 * Castillo de los Tres Reyes del Morro, La Habana (1589–1630, Juan Bautista
 * Antonelli), with the Faro del Morro (1844–1845): the fort on the rock at
 * the east side of the harbour mouth, its walls of warm coral stone rising
 * from the cliff in terraces, the high central body with the signal house,
 * and the round stone lighthouse at its western point, the landmark seen
 * from the whole Malecón. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-castillo-del-morro.ts
 * Uses the fort kit in hav-castillo-real-fuerza.ts (merge that first).
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -82.356673,
 * 23.150504 = area centroid of OSM way/23918434. y = 0 is sea level, the
 * lowest ground under the footprint (the rock at the point).
 *
 * Plan (OSM, as tagged): the fort's outline way/23918434 (historic=castle,
 * height 15); the high central body way/23918435 (height 25 m, 6 levels);
 * the signal house (Casa del Vigía) way/279647380; the lighthouse
 * way/242669481 (height 25, 5.2 m across). Not covered: way/237730056 (a
 * small building on the rocks below the channel wall, outside the
 * outline), way/509365612 (the Batería de los Doce Apóstoles down by the
 * water) and the buildings of the Morro-Cabaña park to the east.
 *
 * Heights above the sea (no lidar or open aerials cover Cuba):
 *  - Published: the lighthouse's light about 45 m above the sea (Faro del
 *    Morro, Wikipedia es/en; the lead's brief), its tower about 25 m (OSM
 *    height 25 agrees). Drawn: platform 21.0, tower foot 21, gallery 41.6,
 *    lantern to 44.3, dome top 45.5, vane 46.3. The shaft (pale, as in
 *    Gorupdebesanez's and Huybrechts's photos, in trim) is drawn 6.6 m
 *    across at its foot (OSM 5.2 m) so it holds at phone size.
 *  - OSM: central body height 25 (drawn 26.0 to its parapet, from the
 *    photo); castle height 15 is read as the low battery at the point.
 *  - Estimated from Caproni's photo from La Punta, scaled by the lighthouse
 *    (about 4 px a metre): the rock under the walls to about 12 m, the low
 *    battery at the point 17.5, the long channel wall and main terraces
 *    23.5, the Casa del Vigía two storeys over the channel wall (roof ridge
 *    30.5), the casemate openings 4.6–3.0 m under the parapet. The north
 *    bastion (19.5) has no photo; it is set just over the z12 ground there.
 *  - Mapterhorn's z12 ground peaks at 23.8 m over the fort, which agrees
 *    with the main terraces.
 *
 * Ground: Mapterhorn here is only z12 (about 30 m a pixel). It smears the
 * cliff at the point into a slope from 0 to 24 m and has no trace of the
 * deep moat on the land front. The model is built from the sea up: rock
 * faces (morro-rock) to about 8 m under the walls, the walls to their real
 * heights above the sea, down to y = 0 everywhere; elevation 0. Where the
 * terrain stands higher (the land front, the hilltop) it hides the lower
 * walls, as the real moat's counterscarp does not; see the report.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Castillo de San Salvador de la Punta - Cuba.jpg, Alessandro Caproni,
 *    CC BY 2.0 (the Morro from La Punta, south-west, across the channel)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_San_Salvador_de_la_Punta_-_Cuba.jpg
 *  - Castillo de los Tres Santos Reyes Magnos del Morro 01.jpg,
 *    Gorupdebesanez, CC BY-SA 3.0 (the point and lighthouse from the
 *    Malecón, west-south-west)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_los_Tres_Santos_Reyes_Magnos_del_Morro_01.jpg
 *  - Castillo de los Tres Reyes del Morro, Cuba (5982087446).jpg, Emmanuel
 *    Huybrechts, CC BY 2.0 (lighthouse, high wall, garita and cliff close up
 *    from the channel side)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_los_Tres_Reyes_del_Morro,_Cuba_(5982087446).jpg
 *  - Castillo del Morro - Havana, Cuba.jpg, Kate Perez, CC BY-SA 4.0 (dusk,
 *    from the Malecón: the lit lantern)
 *    https://commons.wikimedia.org/wiki/File:Castillo_del_Morro_-_Havana,_Cuba.jpg
 *  - Panoramica Castillo de los Tres Reyes Magos del Morro.jpg, Knomrm,
 *    CC BY-SA 4.0 (the whole fort from the sea, west)
 *    https://commons.wikimedia.org/wiki/File:Panoramica_Castillo_de_los_Tres_Reyes_Magos_del_Morro.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the terrace levels are three broad steps (point battery, main
 * terraces, north bastion) where the real fort has many; the land front,
 * the moat and the north bastion have no usable photo; the big flag mast
 * by the Vigía house and the cannons are left out (too thin).
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, capPoly, ccw, offset, prism, save, smoothWall, circle, type XY } from './atl-flatiron-building'
import { revolve } from './atl-tech-tower'
import { clip, coralStone, garita, hipQuad, OPENING, onScarp, parapet } from './hav-castillo-real-fuerza'

const ANCHOR = { lng: -82.356673, lat: 23.150504 }

const OUTLINE: XY[] = ccw([[-41.29, -38.14], [-37.1, -43.6], [-26.95, -51.07], [-22.41, -53.92], [-16.55, -56.3], [-13.2, -57.71], [-11.66, -60.44], [-5.92, -55.58], [0.53, -54.99], [9.73, -56.65], [20.88, -60.22], [21.17, -55.28], [20.83, -50.2], [30.79, -46.11], [41.35, -43.02], [75.77, -41.0], [99.95, -39.43], [91.35, -31.49], [57.89, -2.95], [50.02, -4.71], [50.6, -16.44], [48.05, -14.29], [42.73, -16.25], [12.62, 47.68], [21.47, 51.19], [27.97, 43.18], [35.85, 46.69], [29.3, 87.21], [-14.7, 78.26], [-16.1, 76.17], [-14.04, 62.37], [-0.78, 62.61], [1.01, 53.11], [-9.03, 48.6], [-10.34, 51.69], [-47.27, 34.96], [-46.55, 25.35], [-60.18, 17.52], [-60.05, -0.17], [-68.06, -10.01], [-62.56, -24.97], [-67.82, -28.29], [-73.19, -23.19], [-78.22, -30.48], [-79.77, -35.88], [-65.91, -36.36], [-57.06, -37.78], [-49.29, -39.92], [-47.86, -37.66]])
const CENTRAL: XY[] = ccw([[-1.85, 31.24], [18.99, -9.59], [-22.35, -30.4], [-28.67, -18.03], [-43.78, -25.63], [-51.4, -10.7], [-43.19, -6.57], [-46.08, -0.91], [-39.53, 2.39], [-43.54, 10.26]])
const VIGIA: XY[] = [[-15.62, -39.08], [-10.71, -38.29], [-8.62, -51.14], [-13.54, -51.92]]
const LIGHT: XY = [-54.22, -30.43]

const STONE = coralStone('morro-stone', 0xe6d8bb, 0.6)
const ROCKF = { ...finish('morro-rock', 0xc2b9a6), floodlight: () => 0 }
const stone = new Part(), rock = new Part(), white = new Part(), roof = new Part(), lantern = new Part(), dark = new Part()

const ROCK = 12.0, BAT = 0.06
const Z_WEST = 17.5, Z_MAIN = 23.5, Z_NORTH = 19.5, Z_CENTRAL = 26.0, Z_LIGHT = 21.0
/** A walled terrace: rock from the sea to ROCK, battered wall to the parapet, terreplein inside. */
function terrace(ring: XY[], top: number) {
  const rIn = offset(ring, -1.0)
  rock.loft([at(ring, 0), at(offset(ring, -0.5), ROCK * 0.6), at(rIn, ROCK)])
  stone.loft([at(rIn, ROCK), at(offset(rIn, -BAT * (top - 1.2 - ROCK)), top - 1.2)])
  const wTop = offset(rIn, -BAT * (top - 1.2 - ROCK))
  stone.loft([at(wTop, top - 1.2), at(offset(wTop, 0.18), top - 1.0), at(wTop, top - 0.8)]) // cordon
  parapet(stone, stone, wTop, top - 0.8, top, 1.8, 0.5, top - 0.8)
  return wTop
}

// ── the terraces: the low battery at the point, the main terraces, the north bastion ──
const WEST = clip(OUTLINE, (p) => -40 - p[0])
const MAIN = clip(clip(OUTLINE, (p) => p[0] + 40), (p) => 55 - p[1])
const NORTH = clip(clip(OUTLINE, (p) => p[0] + 40), (p) => p[1] - 55)
terrace(WEST, Z_WEST)
const mainTop = terrace(MAIN, Z_MAIN)
terrace(NORTH, Z_NORTH)
// the high central body
const cTop = terrace(CENTRAL, Z_CENTRAL)

// casemate windows in the central body's south and west faces
for (const [ring, zTop] of [[cTop, Z_CENTRAL], [mainTop, Z_MAIN]] as [XY[], number][]) for (let i = 0; i < ring.length; i++) {
  const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L // outward normal
  if (L < 10 || ny > 0.5) continue
  const n = Math.floor((L - 4) / 5)
  for (let k = 0; k < n; k++) {
    const s = 2 + ((L - 4) * (k + 0.5)) / n
    onScarp(dark, a, b, [[s - 0.55, zTop - 4.6], [s + 0.55, zTop - 4.6], [s + 0.55, zTop - 3.0], [s - 0.55, zTop - 3.0]], zTop - 1.2, BAT, 0.08)
  }
  void nx
}

// ── the Casa del Vigía, the signal house on the channel side ──
prism(stone, ccw(VIGIA), Z_MAIN - 1, Z_MAIN + 5.6, null, 0)
hipQuad(roof, VIGIA, Z_MAIN + 5.6, Z_MAIN + 7.0, 0.35)
{
  const q = ccw(VIGIA)
  for (let i = 0; i < 4; i++) {
    const a = q[i], b = q[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.max(1, Math.round(L / 3.2))
    for (let k = 0; k < n; k++) {
      const s = (L * (k + 0.5)) / n
      for (const z of [Z_MAIN + 0.7, Z_MAIN + 3.4]) onScarp(lantern, a, b, [[s - 0.5, z], [s + 0.5, z], [s + 0.5, z + 1.6], [s - 0.5, z + 1.6]], 30, 0, 0.05)
    }
  }
}

// ── garitas on the salients ──
const centroid = (r: XY[]): XY => [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length]
for (const [g, z, ref] of [[[-43.78, -25.63], Z_CENTRAL, CENTRAL], [[-22.35, -30.4], Z_CENTRAL, CENTRAL], [[-11.66, -60.44], Z_MAIN, MAIN], [[99.95, -39.43], Z_MAIN, MAIN], [[29.3, 87.21], Z_NORTH, NORTH]] as [XY, number, XY[]][]) {
  const c0 = centroid(ref), ang = Math.atan2(g[1] - c0[1], g[0] - c0[0])
  const c: XY = [g[0] - Math.cos(ang) * 2.6, g[1] - Math.sin(ang) * 2.6]
  garita(stone, white, dark, c, 1.5, z - 2.2, z, 2.6, ang)
}

// ── the lighthouse on its platform at the point ──
{
  const [cx, cy] = LIGHT
  const PL: XY[] = [[cx - 6.5, cy - 6.5], [cx + 6.5, cy - 6.5], [cx + 6.5, cy + 6.5], [cx - 6.5, cy + 6.5]]
  terrace(PL, Z_LIGHT)
  // the tower: a slightly tapered stone shaft with a moulded foot, the gallery, the lantern and its dome
  revolve(white, LIGHT, [[3.3, Z_LIGHT - 0.8], [3.3, 21.6], [3.05, 22.0], [2.8, 40.6], [3.1, 40.9], [3.45, 41.2], [3.45, 41.6], [2.1, 41.65]], 16, 0, false, true)
  smoothWall(white, circle(LIGHT, 2.1, 16), 41.6, 42.3)
  smoothWall(lantern, circle(LIGHT, 1.95, 16), 42.3, 44.3)
  revolve(white, LIGHT, [[2.15, 44.3], [2.15, 44.55], [1.85, 44.9], [1.3, 45.3], [0.5, 45.5], [0.15, 45.55], [0.15, 46.0], [0, 46.3]], 16, 0, false, true)
  // the door and two windows up the shaft, toward the channel
  for (const [z0, z1] of [[21.2, 23.6], [28.0, 29.4], [34.0, 35.4]]) {
    const ang = -Math.PI * 0.6, r = 3.1 - (z0 - 21) * 0.0127
    const u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]], w = z0 < 21 ? 0.6 : 0.4
    const P = (s: number, z: number): V3 => [LIGHT[0] + u[0] * (r + 0.05) + t[0] * s, LIGHT[1] + u[1] * (r + 0.05) + t[1] * s, z]
    dark.quad(P(-w, z0), P(w, z0), P(w, z1), P(-w, z1))
  }
}
void box; void capPoly; void PALETTE; void mainTop

await save('hav-castillo-del-morro', 'Castillo de los Tres Reyes del Morro', [
  { part: stone, material: STONE },
  { part: rock, material: ROCKF },
  { part: white, material: { ...PALETTE.trim, floodlight: () => 0.5 } },
  { part: roof, material: PALETTE.terracotta },
  { part: lantern, material: PALETTE.window },
  { part: dark, material: OPENING },
], { height: 46.3, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: 0 }, 6500)
