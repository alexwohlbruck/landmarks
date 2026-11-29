/**
 * Museum of Anthropology at UBC (Arthur Erickson, 1976), Point Grey,
 * Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-museum-of-anthropology.ts
 *
 * Erickson's concrete post-and-beam museum. The landmark is the Great Hall:
 * a tall central bay under a deep transverse beam, flanked on each side by
 * five lower bays whose deep beams cantilever out and step down, so the
 * glass front reads as a stepped stack of beam ends over glass. The beams
 * also project past the glass, as their channel-section ends do on the
 * real building. Behind the hall sit low flat-roofed concrete galleries
 * (the ramp, the Visible Storage / Multiversity, Koerner and Audain
 * galleries), stepping up the slope to the east.
 *
 * Frame: x east', y north', z up, metres, turned to bearing 22.4 (every long
 * OSM edge runs at 22.4° / 112.4°). Anchor: area centroid of OSM
 * way/33176178, lng -123.259379, lat 49.269494. Elevation 0. replaces:
 * way/33176178 only; Haida House (way/99573605) and Mortuary House
 * (way/99573607) stand 50 m away and are not drawn.
 *
 * Orientation: the Yosef Wosk Reflecting Pool (OSM way/107760226) lies
 * west' of the building, and the Great Hall's glass faces the pool, so the
 * hall is the outline's stepped west' edge (bearing 292°). The brief
 * expected it to face the cliff; the pool and the photos settle it.
 *
 * Evidence
 *  - OSM way/33176178 (plan; no height tags). Its stepped west' edge is
 *    the hall's beam ends as seen from above: a flat centre 19.2 m wide
 *    (x' = -53.3) and steps of about 3.7 m sideways and 3.3 m back.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - tz-pond: Travis Zhang, "Museum of Anthropology at UBC - Great Hall
 *      facade across the pond.jpg", CC BY-SA 4.0. Front-on: every height
 *      and post position is scaled from it (below).
 *      https://commons.wikimedia.org/wiki/File:Museum_of_Anthropology_at_UBC_-_Great_Hall_facade_across_the_pond.jpg
 *    - tz-steps: Travis Zhang, "Museum of Anthropology at UBC - stepped
 *      beams and path.jpg", CC BY-SA 4.0: the stepping bays from the
 *      south-west', beam ends projecting past the glass.
 *      https://commons.wikimedia.org/wiki/File:Museum_of_Anthropology_at_UBC_-_stepped_beams_and_path.jpg
 *    - p03: Xicotencatl, "UBC Museum of Anthropology 03.jpg", CC BY-SA 4.0:
 *      the hall across the pond from the north-west', people for scale.
 *      https://commons.wikimedia.org/wiki/File:UBC_Museum_of_Anthropology_03.jpg
 *    - p01: Xicotencatl, "Museum of Anthropology UBC 01.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Museum_of_Anthropology_UBC_01.jpg
 *    - p04: Xicotencatl, "UBC Museum of Anthropology 04.jpg", CC BY-SA 4.0:
 *      the hall's side with the Haida village beyond.
 *      https://commons.wikimedia.org/wiki/File:UBC_Museum_of_Anthropology_04.jpg
 *    - p12: Xicotencatl, "UBC Museum of Anthropology 12.jpg", CC BY-SA 4.0:
 *      inside the hall, the beams stepping down over skylights.
 *      https://commons.wikimedia.org/wiki/File:UBC_Museum_of_Anthropology_12.jpg
 *  - Terrain: Mapterhorn grid (bun tools/terrain.ts grid -123.259379
 *    49.269494 80 10 --bearing 22.4): the ground under the hall is the
 *    lowest; it rises 3–5 m to the galleries east', as the real ramp down
 *    into the hall does.
 *
 * Numbers
 *  - Estimated from tz-pond, scaled so the transverse top beam spans
 *    OSM's 19.2 m centre (0.028 m/px): top of the centre beam 16.8 m, its
 *    depth 2.2 m; beam tops of the five side bays 13.3, 10.7, 8.7, 7.1,
 *    5.7 m, each 1.8 m deep. Glass 14.4 m tall in the centre bay. People
 *    in p03 give a centre glass wall of about 15–16 m, so these may be 10%
 *    low. No height is published (Wikipedia gives none).
 *  - Estimated: the hall runs 31 m back (east') from its glass; the
 *    galleries are 6 m tall (8 m for the glazed bays north' of the hall)
 *    over their own ground, which is read from the terrain grid.
 *  - Posts: 0.9 m square, each side bay's posts 3.6 m inside its beam end
 *    (tz-pond); the beams project 2.2 m past the glass.
 *
 * Doubts
 *  - No licensed photo shows the east' and south' gallery walls or the
 *    entrance with its carved doors, so those are plain concrete with no
 *    doors drawn.
 *  - The galleries' roofs are drawn flat; their real clerestories and the
 *    2010 Audain gallery's details are left out.
 *  - Night: the brief asks for dark glass, so the hall's glass is `glass`
 *    (unlit). In reality the hall is lit inside after dark.
 */
import { Part, writeGlb, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'

export const BEARING = 22.4
export const ANCHOR = { lng: -123.259379, lat: 49.269494 }

const concrete = new Part(), roof = new Part(), glass = new Part()

/** An axis-aligned box; `bottom` adds the underside (for beams in the air). */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  p.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  p.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  p.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  p.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  p.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
  if (bottom) p.quad([x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0])
}
/** A box with a bevelled top edge all round, the parapet look of the galleries. */
function bevelBox(p: Part, top: Part, x0: number, x1: number, y0: number, y1: number, z1: number, b = 0.4) {
  const ring = (d: number, z: number) => [[x0 + d, y0 + d, z], [x1 - d, y0 + d, z], [x1 - d, y1 - d, z], [x0 + d, y1 - d, z]] as [number, number, number][]
  p.loft([ring(0, 0), ring(0, z1 - b), ring(b, z1)])
  top.cap(ring(b, z1), true)
}

// ---- the Great Hall ----------------------------------------------------------------------------
const YC = -36.55 // the hall's axis (y')
const BACK = -22 // where the hall meets the galleries (x')
const POST = 0.45 // half a post
// Beam-end offsets from the axis (OSM steps), the beam ends' x' (OSM), beam tops and depths (tz-pond).
const O = [0, 9.6, 13.3, 17.0, 20.7, 24.4, 26.7]
const XF = [-53.3, -50.45, -47.1, -43.6, -40.0, -36.5]
const H = [16.8, 13.3, 10.7, 8.7, 7.1, 5.7]
const D = [2.2, 1.8, 1.8, 1.8, 1.8, 1.8]
const PROJ = 2.2 // beams project past the glass
// Post lines: the centre bay's at 6.2 m, each side bay's 3.6 m inside its beam end.
const P = [6.2, ...O.slice(2).map((o) => o - 3.6)]

for (const s of [1, -1]) {
  const Y = (o: number) => YC + s * o
  for (let i = 0; i < H.length; i++) {
    const glassX = XF[i] + PROJ, under = H[i] - D[i]
    // the deep beam block of this bay: from the axis side to its cantilevered end
    const yin = Y(i === 0 ? 0 : O[i]), yout = Y(O[i + 1])
    box(concrete, XF[i], BACK, Math.min(yin, yout), Math.max(yin, yout), under, H[i], true)
    // glass under it, between this bay's posts and the previous line
    const g0 = Y(i === 0 ? 0 : P[i - 1]), g1 = Y(P[i])
    box(glass, glassX, BACK, Math.min(g0, g1), Math.max(g0, g1), 0, under)
    // the longitudinal beam on the post line, under the bay's beam, its end standing out (tz-pond)
    box(concrete, XF[i] + 0.6, BACK, Y(P[i]) - 0.5, Y(P[i]) + 0.5, under - 1.0, under, true)
    // the posts at the front and back of the hall, and one between
    for (const x of [glassX - POST, (glassX + BACK) / 2, BACK - 2 * POST]) {
      box(concrete, x, x + 2 * POST, Y(P[i]) - POST, Y(P[i]) + POST, 0, under)
    }
  }
}
// The transom across the centre bay's glass, about 3 m up (tz-pond, p03).
box(concrete, XF[0] + PROJ - 0.15, XF[0] + PROJ + 0.25, YC - P[0], YC + P[0], 2.7, 3.2)

// ---- the galleries -----------------------------------------------------------------------------
// (x0, x1, y0, y1, top): rectangles of the OSM outline behind the hall; top = own ground + height.
const GALLERIES: [number, number, number, number, number][] = [
  [-41.5, -22, -9.6, 22, 1.2 + 8], // the glazed bays north' of the hall (p03, p01 right)
  [-34.4, -22, 22, 38.4, 1.2 + 6],
  [-22, -18.9, -39.9, 29.8, 2.5 + 6],
  [-22, -17, -63.2, -39.9, 2.5 + 6],
  [-17, 11.5, -66.8, -39.9, 3.6 + 6],
  [-18.9, 20.8, -39.9, 46.2, 3.6 + 6],
  [2.9, 20.8, 46.2, 63.3, 4.0 + 6],
  [20.8, 44.3, -13.6, 74.9, 4.5 + 6],
]
for (const [x0, x1, y0, y1, z] of GALLERIES) bevelBox(concrete, roof, x0, x1, y0, y1, z)
// The north' bays' glass between posts on their west' face, like the hall's (p03).
{
  const [x0, , y0, y1, z] = GALLERIES[0]
  const n = 5, w = (y1 - y0) / n
  for (let k = 0; k < n; k++) {
    const a = y0 + k * w + 0.6, b = y0 + (k + 1) * w - 0.6
    glass.quad([x0 - 0.04, b, 1.2], [x0 - 0.04, a, 1.2], [x0 - 0.04, a, z - 1.8], [x0 - 0.04, b, z - 1.8])
  }
}

const parts = [
  { part: concrete, material: finish('moa-concrete', 0xd6d1c6) as MaterialSpec },
  { part: roof, material: PALETTE.roof as MaterialSpec },
  { part: glass, material: finish('glass', 0x8ea7b8, 0.24) as MaterialSpec },
].filter((x) => x.part.triangles > 0)

if (import.meta.main) {
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Museum of Anthropology at UBC', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-museum-of-anthropology.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
