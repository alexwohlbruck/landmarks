/**
 * The Inukshuk at English Bay (Alvin Kanak, 1986), English Bay Beach,
 * West End, Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-inukshuk.ts
 *
 * A granite inukshuk built for Expo 86: a human figure of stacked stones.
 * Two legs of two stones each, with a narrow gap between them; a wide hip
 * slab across both; a wedge-shaped torso stone; the long arms slab; and a
 * tall block for the head. Each stone is a chunky bevelled block with a
 * little irregularity, so the stack reads as stones, not boxes.
 *
 * Frame: x along the arms (north at +x), y through the figure (west at
 * +y), z up, metres, turned to bearing 270, so the face drawn in cc (seen
 * from the east, looking out to sea) is the model's -y face. Anchor: OSM
 * node/648527819 (tourism=artwork, "Inukshuk", height=6, Q30599460),
 * lng -123.143728, lat 49.284306. The brief's -123.1428 49.2868 is 280 m
 * off; the OSM node and the photos agree on the spot by the beach.
 * Elevation 0. replaces is empty: no OSM building within 25 m.
 *
 * Evidence
 *  - OSM node/648527819: height=6.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - cc: Christina Chan, "Sunset on the inuksuk at English Bay.jpg",
 *      CC BY 2.0: face-on from the east; every stone is scaled from it at
 *      0.0099 m/px (6 m over 605 px). Uplit at dusk.
 *      https://commons.wikimedia.org/wiki/File:Sunset_on_the_inuksuk_at_English_Bay.jpg
 *    - te: Teles, "Inukshuk at English Bay.JPG", CC BY-SA 3.0: from the
 *      west-south-west (looking toward Burrard Bridge), the back face, the
 *      stones' depth and colour in daylight.
 *      https://commons.wikimedia.org/wiki/File:Inukshuk_at_English_Bay.JPG
 *
 * Numbers
 *  - Published (OSM tag): 6 m.
 *  - Estimated from cc: every stone's width and height (table below).
 *  - Estimated from te: the stones' depths, 0.7–1.2 m.
 *
 * Doubts
 *  - The stones' depths and the north and south ends are estimates; no
 *    photo here shows the figure side-on.
 *  - The stones' real shapes are rough; their facets are invented.
 *  - The bed of plants and the stone ring around it are ground, left to
 *    the map.
 *  - Night: uplit from the bed at its foot (cc), via `_FLOODLIGHT`,
 *    brightest low down.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

export const BEARING = 270
export const ANCHOR = { lng: -123.143728, lat: 49.284306 }

const granite = new Part()

/**
 * A stone: a block from x0..x1, z0..z1, depth d about y = yc, its top
 * narrowed by `taper` each side, its edges bevelled by b, and its corners
 * nudged by `jig` (fixed per stone) so it looks hewn rather than sawn.
 */
function stone(x0: number, x1: number, z0: number, z1: number, d: number, yc = 0, taper = 0, b = 0.12, jig: number[] = [0, 0, 0, 0]) {
  const ring = (inset: number, z: number, t: number): V3[] => {
    const xa = x0 + inset + t, xb = x1 - inset - t, ya = yc - d / 2 + inset, yb = yc + d / 2 - inset
    const zj = z > 0.01 ? jig[1] : 0 // a stone on the ground sits flat
    return [[xa + jig[0], ya, z + zj], [xb, ya + jig[2], z], [xb + jig[3], yb, z - zj], [xa, yb - jig[2], z]]
  }
  const rings = [ring(b, z0, 0), ring(0, z0 + b, (taper * b) / (z1 - z0)), ring(0, z1 - b, taper * (1 - b / (z1 - z0))), ring(b, z1, taper)]
  granite.loft(rings)
  granite.cap(rings[3], true)
  if (z0 > 0.01) granite.cap(rings[0], false)
}

// (x0, x1, z0, z1, depth, y-centre, taper, bevel, jig), from cc and te.
stone(-1.14, -0.15, 0.0, 0.85, 1.0, 0.0, 0.0, 0.15, [0.05, 0.03, -0.04, 0.03]) // left leg, lower
stone(-1.30, -0.10, 0.85, 2.48, 0.95, 0.03, 0.1, 0.15, [-0.04, 0.0, 0.05, -0.03]) // left leg, upper
stone(-0.15, 1.29, 0.0, 1.15, 1.2, -0.02, 0.12, 0.18, [0.03, -0.03, 0.04, 0.05]) // right leg, the lower boulder
stone(0.02, 1.02, 1.15, 2.48, 0.95, 0.02, -0.04, 0.15, [0.03, 0.02, -0.03, -0.04]) // right leg, upper
stone(-0.99, 1.11, 2.48, 3.12, 1.15, 0.0, 0.03, 0.12, [-0.05, 0.03, 0.03, 0.04]) // the hip slab
stone(-0.66, 0.42, 3.12, 4.12, 0.85, 0.02, 0.2, 0.12, [0.04, -0.02, 0.03, -0.05]) // the torso wedge, narrowing up
stone(-0.91, 0.97, 4.12, 4.80, 0.95, -0.02, 0.0, 0.12, [-0.04, 0.03, -0.03, 0.04]) // the arms
stone(-0.54, 0.35, 4.80, 6.0, 0.7, 0.0, -0.03, 0.12, [0.04, 0.04, 0.03, -0.03]) // the head

// Uplit from the bed at its foot (cc): brightest low, still lit at the head.
const uplight = (p: V3, n: V3) => Math.max(0.35, 1 - p[2] / 9) * (n[2] > 0.7 ? 0.4 : 1)
const parts = [
  { part: granite, material: { ...finish('inukshuk-granite', 0xcdc6b8, 0.9), floodlight: uplight } as MaterialSpec },
]

if (import.meta.main) {
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Inukshuk at English Bay', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-inukshuk.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
