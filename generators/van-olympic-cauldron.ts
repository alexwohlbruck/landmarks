/**
 * Vancouver 2010 Olympic Cauldron, Jack Poole Plaza, Coal Harbour,
 * Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-olympic-cauldron.ts
 *
 * The permanent outdoor cauldron of the 2010 Winter Games: four straight
 * glass-clad legs of rounded-square section that lean in and cross, each
 * ending in a level silver burner ring. Two long shallow legs rise from the
 * outer feet and cross low in an X; two steep legs rise from the inner
 * feet and cross near the top, the tallest nearly upright. There is no
 * central bowl: each leg carries its own flame. The reflecting pool it
 * stands in is the map's (water and paving are not modelled).
 *
 * Frame: x right, y away from the camera of the drone photo below, z up,
 * metres, turned to bearing 20 (that photo looks north-north-east, with
 * the North Shore mountains behind and Digital Orca at the right edge).
 * Anchor: OSM node/648735254 (historic=monument, "2010 Olympic Cauldron",
 * height=10, Q28034447), lng -123.11766, lat 49.289361. Elevation 0.
 * replaces is empty: no OSM building is under it (the nearest, Cactus Club
 * Cafe way/89118744, is 23 m away).
 *
 * Evidence
 *  - OSM node/648735254: height=10.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - drone: dronepicr, "Olympic Cauldron Vancouver Canada
 *      (29787321297).jpg", CC BY 2.0: from the south-south-west, level;
 *      every foot and top is scaled from it (below).
 *      https://commons.wikimedia.org/wiki/File:Olympic_Cauldron_Vancouver_Canada_(29787321297).jpg
 *    - dp: dronepicr, "Olympic Cauldron Vancouver (30853488088).jpg",
 *      CC BY 2.0: the same side, closer.
 *      https://commons.wikimedia.org/wiki/File:Olympic_Cauldron_Vancouver_(30853488088).jpg
 *    - dr: Dietmar Rabich, "Vancouver (BC, Canada), Olympic Cauldron --
 *      2022 -- 2136.jpg", CC BY-SA 4.0: from the south-south-east; the tall
 *      leg reads upright from there.
 *      https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_Olympic_Cauldron_--_2022_--_2136.jpg
 *    - ab7: Another Believer, "Olympic Cauldron, Vancouver, BC (2013) -
 *      7.JPG", CC BY-SA 3.0: from above at dusk, the legs lit from below.
 *      https://commons.wikimedia.org/wiki/File:Olympic_Cauldron,_Vancouver,_BC_(2013)_-_7.JPG
 *
 * Numbers
 *  - Published: 10 m (OSM height tag), taken as the top of the tallest
 *    leg's burner ring (the leg itself 9.7 m).
 *  - Estimated from the drone photo at 0.0168 m/px (10 m over 595 px):
 *    tops at 9.7, 9.1, 7.9 and 7.6 m; legs 1.4 m across (1:11.6 of
 *    their length, as in the photo); the outer feet
 *    about 19 m apart and the inner feet 9 m. The depths (y) of the feet
 *    and tops are estimated so that the legs cross where the photos show
 *    them crossing without touching; no photo from above settles them.
 *
 * Doubts
 *  - The feet's depth positions and the exact lean of each leg are
 *    estimates; the real legs are faceted glass panels on a steel frame,
 *    drawn here as plain octagonal tubes.
 *  - Night: the legs are lit from below (ab7), drawn as `neon-cauldron` so
 *    they glow in their own pale glass colour; the real lighting is often
 *    blue or changes for events.
 */
import { Part, writeGlb, type MaterialSpec, type V3, sub, cross, len } from './mesh'
import { finish } from './palette'
import { lathe } from './chi-aon-center'

export const BEARING = 20
export const ANCHOR = { lng: -123.11766, lat: 49.289361 }

const legs = new Part(), steel = new Part()

const norm = (a: V3): V3 => { const l = len(a); return [a[0] / l, a[1] / l, a[2] / l] }

/**
 * A straight tube of rounded-square (octagonal) section, half-width r, along
 * the line from foot (z = 0) to top, cut level at both ends.
 */
function leg(foot: V3, top: V3, r = 0.7) {
  const d = norm(sub(top, foot))
  const u = norm(cross(d, [0, 0, 1])), w = cross(u, d) // section axes
  const c = r * 0.42 // the chamfer
  const sec: [number, number][] = [[r, -r + c], [r, r - c], [r - c, r], [-r + c, r], [-r, r - c], [-r, -r + c], [-r + c, -r], [r - c, -r]]
  // Each corner line: where it meets z = 0 and z = top.
  const at = (s: [number, number], z: number): V3 => {
    const o: V3 = [foot[0] + u[0] * s[0] + w[0] * s[1], foot[1] + u[1] * s[0] + w[1] * s[1], foot[2] + u[2] * s[0] + w[2] * s[1]]
    const t = (z - o[2]) / d[2]
    return [o[0] + d[0] * t, o[1] + d[1] * t, z]
  }
  const bot = sec.map((s) => at(s, 0)), tp = sec.map((s) => at(s, top[2]))
  // sec runs clockwise about d seen from the top; reverse so faces wind outward
  legs.loft([[...bot].reverse(), [...tp].reverse()])
  legs.cap([...tp].reverse(), true)
  // the burner: a low silver ring on the level cut
  lathe(steel, top[0], top[1], [[0, top[2] + 0.02], [0.6, top[2] + 0.02], [0.65, top[2] + 0.1], [0.65, top[2] + 0.32], [0.5, top[2] + 0.32], [0.5, top[2] + 0.24], [0, top[2] + 0.22]], 14)
}

// Feet and tops (x right, y away, z up), scaled from the drone photo.
leg([-9.5, -2.0, 0], [5.5, -1.0, 7.6]) // the front shallow leg, outer left foot to the right
leg([9.5, -2.0, 0], [-5.5, 5.5, 7.9]) // the other shallow leg, outer right foot to the left, behind it
leg([-4.0, 3.5, 0], [1.2, -2.5, 9.1]) // the steep leg from the inner left foot
leg([5.0, -2.5, 0], [0.3, 3.15, 9.7]) // the tallest, from the inner right foot

const parts = [
  { part: legs, material: finish('neon-cauldron', 0xa9c2c0, 0.3) as MaterialSpec },
  { part: steel, material: finish('cauldron-steel', 0xbdbdb8, 0.4) as MaterialSpec },
].filter((x) => x.part.triangles > 0)

if (import.meta.main) {
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Vancouver 2010 Olympic Cauldron', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-olympic-cauldron.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
