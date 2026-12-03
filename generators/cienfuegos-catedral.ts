/**
 * Catedral de Nuestra Señora de la Purísima Concepción, Parque Martí,
 * Cienfuegos (1833–1869): the cream neoclassical front facing the park, a
 * three-arched columned portico with small pediments, an upper storey with
 * a round-headed window under a semicircular gable, and the two unequal
 * towers: the tall north tower with its clock stage and belfry, the lower
 * south one, both capped with red half-domes and lanterns. Original
 * procedural geometry, CC0-1.0.
 *   bun generators/cienfuegos-catedral.ts
 *
 * Map frame: x east (the front faces west, -x, onto the park), y north, z
 * up, metres; bearing 7. Anchor -80.451772, 22.146035 = area centroid of
 * OSM way/324152966.
 *
 * Plan (OSM, exact as tagged): way/324152966, 31 m across the front and
 * 50 m deep, with the sacristy's notch at the north-east.
 *
 * Heights (no lidar), estimated from Anagoria's and Dudva's front views,
 * scaled by the portico's three bays (about 17 m): the portico to 9 m, the
 * front's cornice at 14 and its raised centre to 17 with the semicircular
 * gable to 21; the nave and aisles behind at 14 with a flat roof (no photo
 * shows them); the north tower (6 m square) to its clock stage's cornice
 * at 27, the belfry to 34, the red dome and lantern to 39.6; the south
 * tower to 18 and its belfry to 25, dome and lantern to 30.6. G = 1: the
 * z12 ground tilts 3 m across the site. *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - 2012-unbefleckte Empfaengnis in Cienfuegos Kuba anagoria.JPG, Anagoria,
 *    CC BY 3.0 (the front from the park)
 *    https://commons.wikimedia.org/wiki/File:2012-unbefleckte_Empfaengnis_in_Cienfuegos_Kuba_anagoria.JPG
 *  - Cienfuegos cathedral.jpg, Dudva, CC0 (the front and north side, the
 *    tall tower close)
 *    https://commons.wikimedia.org/wiki/File:Cienfuegos_cathedral.jpg
 *  - Cathédrale de Purisima Concepcion, parque Jose Marti.jpg, Colsu, CC BY-SA
 *    4.0 (the towers over the town from the bay)
 *    https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_Purisima_Concepcion,_parque_Jose_Marti.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Night: the front and towers are floodlit (_FLOODLIGHT).
 *
 * Doubts: the nave's roofs and the back have no photo; the clock faces are
 * flat discs; the cornice ornaments and statues are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, offset, prism, save, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'
import { parapet } from './hav-castillo-real-fuerza'

const OUT: XY[] = [[8.12, 20.83], [8.16, 13.7], [-25.25, 13.49], [-25.1, -17.45], [20.92, -17.16], [20.87, -8.16], [23.43, -6.1], [25.28, -1.16], [25.19, 20.93]]
const CREAM = { ...finish('catedral-cream', 0xeedfb7), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.95) }
const wall = new Part(), trim = new Part(), win = new Part(), dome = new Part(), roof = new Part(), door = new Part()

const G = 1, FX = -25.2, YC = -2.0
const BODY = 14
// ── the body: nave and aisles to 14 m, flat roof behind a low parapet ──
prism(wall, OUT, 0, BODY, null, 0)
const inner = parapet(trim, null, OUT, BODY, BODY + 0.8, 0.4, 0.05, BODY)
prism(roof, inner, BODY - 0.5, BODY - 0.1, roof, 0)
trim.loft([at(OUT, BODY - 0.8), at(offset(OUT, 0.5), BODY - 0.3), at(offset(OUT, 0.5), BODY), at(OUT, BODY)])
// side windows: round-headed, a bay every 6 m
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 12 || Math.abs(a[0] - FX) < 0.5) continue
  const n = Math.round(L / 6)
  for (let k = 0; k < n; k++) onWall(win, a, b, archShape((L * (k + 0.5)) / n, 1.4, G + 4.5, G + 8.0, 6), 0.06)
}

// ── the front: the upper centre with the gable and window, the portico ──
const yz = (y0: number, y1: number, z0: number, z1: number, x: number, p: Part) => box(p, x - 0.8, x, y0, y1, z0, z1, null, 0)
// the raised centre (between the towers), its cornice and the semicircular gable
yz(YC - 6.5, YC + 6.5, BODY, 17.0, FX + 0.6, wall)
{
  const r = 4.2, zs = 17.0, x = FX - 0.25
  const shape = archShape(0, 2 * r, zs - 0.1, zs, 10)
  const f = shape.map(([s, z]): V3 => [x, YC + s, z]), bk = shape.map(([s, z]): V3 => [x + 1.2, YC + s, z])
  // front faces -x: (s, z) counter-clockwise seen from -x means y runs right-to-left there, so flip
  for (let k = 1; k < f.length - 1; k++) { wall.tri(f[0], f[k + 1], f[k]); wall.tri(bk[0], bk[k], bk[k + 1]) }
  for (let k = 0; k < f.length; k++) { const j = (k + 1) % f.length; wall.quad(f[j], bk[j], bk[k], f[k]) }
}
// pilasters on the front, the upper window
const FA: XY = [FX, 13.49], FB: XY = [FX, -17.45] // the front edge, outside (-x) to the right of FA→FB
const sOf = (y: number) => 13.49 - y // position along FA→FB
onWall(win, FA, FB, archShape(sOf(YC), 2.0, 10.6, 13.6, 8), 0.06)
for (const y of [YC - 6.5, YC - 3.2, YC + 3.2, YC + 6.5]) box(trim, FX - 0.5, FX, y - 0.45, y + 0.45, 9, BODY, null, 0)
// the portico: three arches between paired columns, a pediment over each side arch
box(wall, FX - 1.8, FX, YC - 8.6, YC + 8.6, 0, 9.0, trim, 0.2)
for (const [y, main] of [[YC - 5.5, false], [YC, true], [YC + 5.5, false]] as [number, boolean][]) {
  const s = sOf(y), w = main ? 3.0 : 2.6
  onWall(trim, [FX - 1.8, 13.49], [FX - 1.8, -17.45], archShape(s, w + 0.9, G, G + 4.6, 10), 0.05)
  onWall(door, [FX - 1.8, 13.49], [FX - 1.8, -17.45], archShape(s, w, G, G + 4.4, 10), 0.1)
  for (const dy of [-(w / 2 + 0.9), w / 2 + 0.9]) revolve(trim, [FX - 2.3, y + dy], [[0.4, 0], [0.4, 8.3], [0.55, 8.4], [0.55, 8.8]], 10, 0, true, true)
  if (!main) {
    // the pediment: a low triangle on the portico's top
    const x = FX - 1.85, h = 1.6, hw = 2.6
    trim.tri([x, y + hw, 9.0], [x, y - hw, 9.0], [x, y, 9.0 + h])
    trim.quad([x, y - hw, 9.0], [x, y + hw, 9.0], [x + 1.6, y + hw, 9.0], [x + 1.6, y - hw, 9.0])
    trim.quad([x, y, 9.0 + h], [x, y - hw, 9.0], [x + 1.6, y - hw, 9.0], [x + 1.6, y, 9.0 + h])
    trim.quad([x, y + hw, 9.0], [x, y, 9.0 + h], [x + 1.6, y, 9.0 + h], [x + 1.6, y + hw, 9.0])
  }
}
// side doors in the wings either side of the portico
for (const y of [YC - 12.0, YC + 11.5]) onWall(win, FA, FB, archShape(sOf(y), 1.4, G + 1.0, G + 3.4, 6), 0.06)

// ── the towers ──
function tower(c: XY, top: number, clock: boolean) {
  const h = 3.0, sq = (k: number): XY[] => [[c[0] - k, c[1] - k], [c[0] + k, c[1] - k], [c[0] + k, c[1] + k], [c[0] - k, c[1] + k]]
  const bell = top - 7.0
  prism(wall, sq(h), BODY - 1, bell, null, 0)
  trim.loft([at(sq(h), bell - 0.6), at(sq(h + 0.45), bell - 0.2), at(sq(h + 0.45), bell + 0.2), at(sq(h - 0.2), bell + 0.25)])
  if (clock) {
    for (let i = 0; i < 4; i++) {
      const q = sq(h), a = q[i], b = q[(i + 1) % 4], L = 2 * h
      const disc: [number, number][] = Array.from({ length: 12 }, (_, k) => [L / 2 + 0.85 * Math.cos((k / 12) * Math.PI * 2), bell - 3.0 + 0.85 * Math.sin((k / 12) * Math.PI * 2)])
      onWall(trim, a, b, disc, 0.06)
      for (const f of [0.15, 0.85]) onWall(trim, a, b, rectShape(L * f - 0.3, L * f + 0.3, BODY, bell - 0.6), 0.1)
    }
  }
  // the belfry: narrower, an arched opening on each face, its cornice
  const bq = sq(h - 0.25)
  prism(wall, bq, bell, top, null, 0)
  for (let i = 0; i < 4; i++) onWall(win, bq[i], bq[(i + 1) % 4], archShape(h - 0.25, 1.8, bell + 1.0, top - 2.4, 8), 0.06)
  trim.loft([at(bq, top - 0.6), at(offset(bq, 0.4), top - 0.2), at(offset(bq, 0.4), top + 0.2), at(offset(bq, -0.1), top + 0.25)])
  // the red half-dome, the lantern and the finial
  revolve(dome, c, [[2.6, top + 0.2], [2.5, top + 1.3], [2.1, top + 2.4], [1.4, top + 3.2], [0.6, top + 3.6], [0, top + 3.7]], 14, 0, false, false)
  revolve(trim, c, [[0.55, top + 3.5], [0.55, top + 4.4], [0.7, top + 4.5], [0.3, top + 4.8], [0.12, top + 4.9], [0, top + 5.6]], 10, 0, false, true)
}
tower([FX + 3.3, YC + 9.6], G + 33.0, true) // north: the tall tower
tower([FX + 3.3, YC - 9.6], G + 24.0, false) // south

await save('cienfuegos-catedral', 'Catedral de la Purísima Concepción', [
  { part: wall, material: CREAM },
  { part: trim, material: { ...PALETTE.trim, floodlight: () => 0.9 } },
  { part: win, material: PALETTE.window },
  { part: dome, material: finish('catedral-dome', 0xb9574d) },
  { part: roof, material: PALETTE.roof },
  { part: door, material: finish('catedral-door', 0x8a5a3c) },
], { height: G + 38.6, anchor: [22.146035, -80.451772], bearing: 7 }, 5000)
