/**
 * Torre Manaca Iznaga, Valle de los Ingenios, Trinidad — procedural,
 * CC0-1.0, no textures.
 * bun generators/trinidad-torre-manaca-iznaga.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the tower is
 * square; OSM's outline is within 1° of north). Anchor at the centroid of
 * OSM way/272530921: -79.8665251, 21.8423442.
 *
 * Evidence
 * - OSM: way/272530921 ("Torre de Iznaga", 6.6 m square) and the stacked
 *   parts way/396493695 (5.2 m) and way/396493696 (3.8 m).
 * - Published: 45 m, built 1816 for the Iznaga family, seven stages
 *   (Wikipedia, "Manaca Iznaga").
 * - Photos (Wikimedia Commons; measured, not traced):
 *   front, Ivan2010, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Parte_frontal_de_la_Torre_Iznaga.jpg
 *     (10.9 px/m from the published 45 m);
 *   with the slave bell, Hardscarf, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Torre_Manaca_Iznaga_with_slave_bell.jpg;
 *   from the path, Baldo Simone, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Manaca_Iznaga_Tower.jpg.
 *
 * Numbers (measured on the front photo)
 * - Stage tops: 8.1, 16.3, 23.6, 28.9, 35.6, 38.5, 41.3; the red-tiled
 *   pyramid cap to 45 (published).
 * - Width: both photos give height : base width about 4.3 : 1, so the
 *   base is drawn 9 m square, tapering by stages to 5.2 m. OSM's 6.6 m
 *   outline (and its parts) would make the tower far slimmer than every
 *   photo; the base therefore reaches 1.2 m past the OSM outline on each
 *   side, onto open grass. Doubt: worth re-checking against an aerial.
 * - Openings: a door in the base; two storeys of single great arches
 *   (with the stairs seen through them) on stages 2 and 3; small windows
 *   on stage 4; arched pairs above.
 *
 * Night: floodlit (`_FLOODLIGHT`).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const wall = new Part(), trim = new Part(), dark = new Part(), tile = new Part()
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { p.tri(a, b, c); p.tri(a, c, d) }
function sq(h: number, z: number): V3[] { return [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]] }
function loft(p: Part, a: V3[], b: V3[]) { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(p, a[i], a[j], b[j], b[i]) } }
function cap(p: Part, a: V3[]) { quad(p, a[0], a[1], a[2], a[3]) }
/** An arched (or square) opening on all four faces of a square of half-width h. */
function openings(h: number, us: number[], w: number, z0: number, z1: number, arch: boolean) {
  for (let f = 0; f < 4; f++) {
    const ang = (f * Math.PI) / 2, c = Math.cos(ang), s = Math.sin(ang)
    // face normal (c, s) rotated: face 0 = +x... use outward n and along t
    const n: [number, number] = [c, s], t: [number, number] = [-s, c]
    const P = (u: number, z: number): V3 => [n[0] * (h + 0.04) + t[0] * u, n[1] * (h + 0.04) + t[1] * u, z]
    for (const u0 of us) {
      const r = w / 2, sp = arch ? z1 - r : z1
      quad(dark, P(u0 - r, z0), P(u0 + r, z0), P(u0 + r, sp), P(u0 - r, sp))
      if (arch) for (let k = 0; k < 8; k++) {
        const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
        dark.tri(P(u0, sp), P(u0 + r * Math.cos(a0), sp + r * Math.sin(a0)), P(u0 + r * Math.cos(a1), sp + r * Math.sin(a1)))
      }
    }
  }
}

// [top, half-width] per stage, from the base up.
const ST: [number, number][] = [[8.1, 4.5], [16.3, 4.3], [23.6, 4.1], [28.9, 3.8], [35.6, 3.5], [38.5, 3.2], [41.3, 2.6]]
let z0 = 0
ST.forEach(([z1, h], i) => {
  loft(wall, sq(h, z0), sq(h, z1 - 0.5))
  // the cornice: out 0.3, back to the next stage
  const c = sq(h + 0.3, z1 - 0.25), top = sq(h + 0.3, z1)
  loft(trim, sq(h, z1 - 0.5), c); loft(trim, c, top)
  cap(trim, top)
  z0 = z1
  if (i === 0) openings(h, [0], 2.2, 0, 4.0, true)
  if (i === 1 || i === 2) openings(h, [0], 2.8, z1 - (i === 1 ? 7.2 : 6.6), z1 - 1.0, true)
  if (i === 3) openings(h, [-1.2, 1.2], 0.9, z1 - 3.8, z1 - 2.0, false)
  if (i === 4) openings(h, [-1.1, 1.1], 1.3, z1 - 5.6, z1 - 1.0, true)
  if (i === 5) openings(h, [0], 1.0, z1 - 2.4, z1 - 0.8, false)
  if (i === 6) openings(h, [-0.8, 0.8], 0.9, z1 - 2.4, z1 - 0.7, true)
})
// The red-tiled pyramid cap and its finial.
{
  const b = sq(2.4, 41.3)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; tile.tri(b[i], b[j], [0, 0, 44.6]) }
  loft(trim, sq(0.12, 44.6), sq(0.12, 45))
  cap(trim, sq(0.12, 45))
}

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: wall, material: { ...finish('iznaga-stone', 0xd9bd97), floodlight: flood } },
  { part: trim, material: { ...finish('iznaga-trim', 0xb39a7e), floodlight: flood } },
  { part: dark, material: finish('arch-shade', 0x6b5a4c) },
  { part: tile, material: finish('roof-tile', 0xc0715a) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Torre Manaca Iznaga', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 0, osm: 'way/272530921', height: 45,
})
const out = new URL('../models/trinidad-torre-manaca-iznaga.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
