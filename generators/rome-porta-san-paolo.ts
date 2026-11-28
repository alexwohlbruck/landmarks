/**
 * Porta San Paolo (Porta Ostiensis), Aurelian Wall, Rome: procedural,
 * CC0-1.0, no textures.
 *   bun generators/rome-porta-san-paolo.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 23.3: -y is the outer
 * face (south-south-west, Piazzale Ostiense) with the two great round
 * towers, +y the inner face toward the city. Origin: the centroid of the
 * OSM outline relation/13475201 (building=city_gate, height 19) at
 * 12.4814718, 41.8767120. y = 0 is the lowest ground the map draws.
 *
 * Modelled: the gate block between the towers with its crenellated
 * parapet; the travertine-faced lower front with the single arched passage;
 * the two round brick towers on the outer face (the west one taller), each
 * with a battered lower half, a string course, a ring of round-headed
 * windows and the crenellated top; the inner face's small turrets as OSM
 * maps them. The pyramid (rome-pyramid-of-cestius) stands 50 m west; the
 * wall stubs (relation/13475199, 13475200) are separate buildings in OSM,
 * the small one at the east tower drawn over and replaced.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: relation/13475201 (building=city_gate,
 *   height 19), relation/13475199 (building=city_wall, 3 x 3 m against the
 *   east tower); node/6861495871 (historic=city_gate, "Porta San Paolo",
 *   wikidata Q1636207).
 * - Published (Wikipedia it "Porta San Paolo"): the Aurelian gate with two
 *   semicircular towers, rebuilt by Honorius; the Museo della Via Ostiense
 *   inside.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Dietmar Rabich, "Rome (IT), Porta San Paolo -- 2013 -- 4064.jpg",
 *     CC BY-SA 4.0 (the outer face: towers, windows, crenels, the arch);
 *     https://commons.wikimedia.org/wiki/File:Rome_(IT),_Porta_San_Paolo_--_2013_--_4064.jpg
 * - Terrain: Mapterhorn z13, about 1 m of slope. Elevation 0.
 *
 * Numbers
 * - From OSM: the plan, the towers' radii (4.2-4.6 m), the height 19.
 * - Measured on photo 1 (the right tower 9 m wide): the right tower 19.3 m to
 *   its crenels, the left 16.3; the curtain 12.0; the string course 9.5-10;
 *   the windows 1.1 m wide at 12.2-14.3; the arch 2.6 m wide, 6.0 high; the
 *   travertine facing to 8.2 m.
 *
 * Night: floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, prism, rect, save, type XY } from './dc-wwii-memorial'

const brick = new Part()
const trav = new Part()
const dark = new Part()
const win = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function face(p: Part, ring: XY[], at: (u: number, v: number) => V3, dir: V3) {
  for (const [i, j, k] of earcut(ring)) tri(p, at(...ring[i]), at(...ring[j]), at(...ring[k]), dir)
}
const circle = (cx: number, cy: number, r: number, n = 14): XY[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cy + r * Math.sin((i / n) * Math.PI * 2)] as XY)
const arch = (u: number, w: number, v0: number, v1: number): XY[] => {
  const pts: XY[] = [[u - w, v0], [u + w, v0]]
  for (let k = 0; k <= 6; k++) pts.push([u + w * Math.cos((Math.PI * k) / 6), v1 + w * Math.sin((Math.PI * k) / 6)])
  return pts
}

const YF = -7.7, YB = 12.4, CUR = 12.0
// The gate block, curtain height, with its crenellated parapet.
prism(brick, [[-12.5, YF], [11.6, YF], [11.6, YB], [-8.0, YB], [-10.7, 6.7], [-12.5, -3.1]], 0, CUR, 0)
for (let x = -7.2; x <= 6.4; x += 1.6) prism(brick, rect(x, YF + 0.4, 0.45, 0.4), CUR, CUR + 1.1, 0)
// The inner face's turrets (OSM's curved ends at the back corners).
prism(brick, circle(9.0, 7.0, 3.3, 10), 0, CUR + 1.0, 0)
prism(brick, circle(-9.6, 7.2, 2.4, 10), 0, CUR + 0.5, 0)

// The outer towers: battered lower half, string course, the drum, the
// crenels; round-headed windows round the upper drum.
for (const [cx, cy, r, top] of [[12.1, -6.3, 4.4, 19.3], [-12.2, -8.2, 4.2, 16.3]] as [number, number, number, number][]) {
  const shaft = top - 1.1
  const n = 14
  extrude(brick, circle(cx, cy, r + 0.35, n), 0, 0.01, undefined, { caps: [false, false] })
  // Battered base: a frustum from r+0.35 to r.
  {
    const lo = circle(cx, cy, r + 0.35, n), hi = circle(cx, cy, r, n)
    brick.loft([lo.map(([x, y]) => [x, y, 0] as V3), hi.map(([x, y]) => [x, y, 9.5] as V3)])
  }
  prism(trav, circle(cx, cy, r + 0.2, n), 9.5, 10.0, 0)
  prism(brick, circle(cx, cy, r, n), 10.0, shaft, 0)
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2
    prism(brick, rect(cx + (r - 0.4) * Math.cos(a), cy + (r - 0.4) * Math.sin(a), 0.45, 0.4, a), shaft, top, 0)
  }
  // Windows on the outer half of the drum.
  for (const deg of [-150, -120, -90, -60, -30, 0, 180]) {
    const a = (deg * Math.PI) / 180, tx = -Math.sin(a), ty = Math.cos(a), R = r + 0.03
    face(win, arch(0, 0.55, shaft - 4.3, shaft - 2.8), (u, v) => [cx + R * Math.cos(a) + tx * u, cy + R * Math.sin(a) + ty * u, v], [Math.cos(a), Math.sin(a), 0])
  }
}

// The front between the towers: travertine facing low, the arched passage.
{
  const Y = YF - 0.05
  face(trav, [[-7.9, 0], [7.6, 0], [7.6, 8.2], [-7.9, 8.2]], (u, v) => [u, Y, v], [0, -1, 0])
  face(dark, arch(-1.0, 1.3, 0, 4.7), (u, v) => [u, Y - 0.03, v], [0, -1, 0])
  for (const x of [-5.6, -3.6, 1.8, 3.8]) face(win, arch(x, 0.3, 9.2, 10.2), (u, v) => [u, Y, v], [0, -1, 0])
}

const up = (n: V3) => (n[2] > 0.7 ? 0.45 : 1)
const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
console.log({ brick: brick.triangles, trav: trav.triangles, dark: dark.triangles, win: win.triangles })
await save('rome-porta-san-paolo', 'Porta San Paolo', [
  // Colours from photo 1, pulled to the palette's lightness.
  { part: brick, material: { ...finish('ostiense-brick', 0xbf9478), floodlight: lit(1) } },
  { part: trav, material: { ...finish('ostiense-travertine', 0xe2d8c6), floodlight: lit(1) } },
  { part: dark, material: finish('ostiense-dark', 0x5b4e45) },
  { part: win, material: PALETTE.window },
], { bearing: 23.3, osm: 'relation/13475201' })
