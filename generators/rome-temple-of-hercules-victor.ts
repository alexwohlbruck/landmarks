/**
 * Temple of Hercules Victor (Tempio di Ercole Vincitore), Forum Boarium,
 * Rome: procedural, CC0-1.0, no textures.
 *   bun generators/rome-temple-of-hercules-victor.ts
 *
 * Map frame: x east, y north, z up, metres (bearing 0: a round building).
 * Origin: the centroid of the OSM outline way/251342364 at 12.4807660,
 * 41.8887404; the temple's centre is at (-0.33, 0.03). y = 0 is the lowest
 * ground the map draws.
 *
 * Modelled: the stepped round platform with the steps on the east; the ring
 * of 20 white marble Corinthian columns (fluted shafts drawn smooth, bold
 * leafy bells) carrying the roof directly, with no entablature (as now);
 * the cella of stone and grey tufa with its door and the window beside it;
 * the low conical terracotta roof with its broad overhanging dark eave.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: way/251342364 (building=temple, wikidata
 *   Q576929) and its parts: the platform way/251342394 (0.8 m, radius 7.6),
 *   the roof way/251342395 (8-10 m pyramidal, radius 9.2), the cella
 *   way/251342401 (8.5 m, radius 4.35), the east steps relation/3373040-
 *   3373043 (0.2-0.8 m).
 * - Published (Wikipedia en/it "Temple of Hercules Victor"): 20 Corinthian
 *   columns of Pentelic marble, 10.66 m tall, on a ring 14.8 m across; the
 *   entablature and the original roof lost, a later tiled roof.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 ChromosomeGun, "Temple of Hercules Victor Rome April 2019.jpg",
 *     CC BY-SA 4.0 (the columns, the cella, the door, the roof's eave);
 *     https://commons.wikimedia.org/wiki/File:Temple_of_Hercules_Victor_Rome_April_2019.jpg
 * - Terrain: Mapterhorn z13 only; it rises 1 m across the platform, so the
 *   temple is lifted 1.1 m with its base stretched down. Elevation 0.
 *
 * Numbers
 * - From OSM: the radii, the platform's 0.8 m, the steps.
 * - Published: the columns 10.66 m (OSM's 8 m roof is too low against photo
 *   1, where the columns stand 0.75 of the ring's width; the published
 *   figure is used).
 * - Estimated from photo 1: the eave 1.0 m deep, the roof's rise 1.3 m.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, save, smooth, type XY } from './dc-wwii-memorial'

const marble = new Part()
const cella = new Part()
const tile = new Part()
const dark = new Part()

const CX = -0.33, CY = 0.03, N = 20
const circle = (r: number, n = 20, off = 0): XY[] => Array.from({ length: n }, (_, i) => [CX + r * Math.cos(((i + off) / n) * Math.PI * 2), CY + r * Math.sin(((i + off) / n) * Math.PI * 2)] as XY)
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], n: number) {
  smooth(p, m => {
    m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
      const a = ((i + 0.5) / n) * Math.PI * 2
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
    })))
  }, 50)
}

const PL = 0.8, COL = PL + 10.66, RC = 6.75
// The platform in two steps, and the east steps.
prism(marble, circle(7.6), 0, 0.4, 0)
prism(marble, circle(7.25), 0.4, PL, 0)
for (const [r, z] of [[9.6, 0.2], [9.0, 0.4], [8.3, 0.6]] as [number, number][]) {
  // An annular sector from the platform out to r, 0.55 rad each side of east.
  const ring: XY[] = []
  for (let k = -5; k <= 5; k++) { const a = (k / 5) * 0.55; ring.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]) }
  for (let k = 5; k >= -5; k--) { const a = (k / 5) * 0.55; ring.push([CX + 7.0 * Math.cos(a), CY + 7.0 * Math.sin(a)]) }
  extrude(marble, ring, 0, z, undefined, { caps: [false, true] })
}
// The cella.
prism(cella, circle(4.35, 16), PL, COL, 0)
// The door on the east, and the grilled window beside it (photo 1).
for (const [a, w, z0, z1] of [[0, 1.2, PL, PL + 7.6], [-0.55, 0.45, PL + 3.0, PL + 5.8]] as number[][]) {
  const r = 4.35 + 0.04, cx = CX + r * Math.cos(a), cy = CY + r * Math.sin(a), tx = -Math.sin(a), ty = Math.cos(a)
  const A: V3 = [cx - tx * w, cy - ty * w, z0], B: V3 = [cx + tx * w, cy + ty * w, z0], C: V3 = [cx + tx * w, cy + ty * w, z1], D: V3 = [cx - tx * w, cy - ty * w, z1]
  dark.quad(A, B, C, D)
}
// The twenty columns.
for (let i = 0; i < N; i++) {
  const a = ((i + 0.5) / N) * Math.PI * 2, x = CX + RC * Math.cos(a), y = CY + RC * Math.sin(a)
  lathe(marble, x, y, [[0.6, PL], [0.52, PL + 0.4], [0.47, PL + 9.3], [0.62, COL - 0.2], [0.72, COL]], 8)
}
// The roof: the dark eave soffit, the overhang's edge, the low cone.
{
  const eave = circle(9.2, 24), z = COL
  const ring = eave.map(([x, y]) => [x, y, z] as V3), ring2 = eave.map(([x, y]) => [x, y, z + 0.45] as V3)
  for (let i = 0; i < 24; i++) {
    const j = (i + 1) % 24
    dark.tri([CX, CY, z], ring[j], ring[i])
    tile.quad(ring[i], ring[j], ring2[j], ring2[i])
    tile.tri(ring2[i], ring2[j], [CX, CY, z + 0.45 + 1.3])
  }
}

// The map's z13 ground rises 1.0 m across the platform: lift everything
// above y = 0 by 1.1 m, stretching the base down to it.
for (const p of [marble, cella, tile, dark]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += 1.1

const up = (n: V3) => (n[2] > 0.7 ? 0.45 : 1)
await save('rome-temple-of-hercules-victor', 'Temple of Hercules Victor', [
  // Colours from photo 1: white marble, the grey tufa cella, terracotta.
  { part: marble, material: { ...finish('hercules-marble', 0xebe6dc), floodlight: (_p: V3, n: V3) => up(n) } },
  { part: cella, material: { ...finish('hercules-cella', 0x9b8f80), floodlight: (_p: V3, n: V3) => 0.6 * up(n) } },
  { part: tile, material: PALETTE.terracotta },
  { part: dark, material: finish('hercules-dark', 0x4f4842) },
], { bearing: 0, osm: 'way/251342364' })
