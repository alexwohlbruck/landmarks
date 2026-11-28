/**
 * Arch of Titus (Arco di Tito), on the Via Sacra, Roman Forum, Rome:
 * procedural, CC0-1.0, no textures. In the style of rome-arch-of-constantine
 * and rome-arch-of-septimius-severus.
 *   bun generators/rome-arch-of-titus.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 112.4: +y points
 * east-south-east, out of the face toward the Colosseum; -y faces the
 * Forum; x runs across the arch. The bearing is the direction of OSM's short
 * edges. Origin: the centroid of the OSM outline way/23913953
 * (building=triumphal_arch, height 15.4) at 12.4885842, 41.8906722.
 * Symmetric about x = 0 and y = 0. y = 0 is the lowest ground the map draws.
 *
 * Modelled: the single arch (5.36 m wide, 8.3 m to the crown) as a real
 * passage with its coffered vault and the relief panels on its jambs (the
 * Triumph and the Spoils of Jerusalem) as darker flush panels; the high
 * plinth and pedestal course; on each face four engaged Composite columns,
 * the two beside the arch in the original Pentelic marble and the outer
 * two in Valadier's travertine (1821), the travertine taking the whole
 * outer bays and attic ends; the spandrel Victories as flush panels; the
 * entablature with its frieze and cornice; the tall attic with the
 * dedicatory inscription panel (on the Forum face; Valadier's on the other)
 * as a darker band, its cornice.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: way/23913953, 14.3 x 6.7 m, height 15.4.
 * - Published (Wikipedia en "Arch of Titus"): 15.4 m high, 13.5 m wide,
 *   4.75 m deep; the passage 8.3 m high and 5.36 m wide; Pentelic marble,
 *   restored by Valadier in travertine (1817-21); engaged Composite columns.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Jebulon, "Arch Titus, Forum Romanum, Rome, Italy.jpg", CC0 (the
 *     Colosseum face obliquely: every height, the marble/travertine split,
 *     the coffers, the relief panel, the inscription);
 *     https://commons.wikimedia.org/wiki/File:Arch_Titus,_Forum_Romanum,_Rome,_Italy.jpg
 *   2 Carole Raddato, "The Arch of Titus, Upper Via Sacra, Rome
 *     (31605340150).jpg", CC BY-SA 2.0 (the Forum face);
 *     https://commons.wikimedia.org/wiki/File:The_Arch_of_Titus,_Upper_Via_Sacra,_Rome_(31605340150).jpg
 * - Terrain: Mapterhorn z13 only; it rises 1.2 m across the plan, so the
 *   arch is lifted 1.2 m with its base stretched down (terrain check ok).
 *   Elevation 0.
 *
 * Numbers
 * - From OSM: the plan; the height 15.4 (= published).
 * - Published: the passage, the depth.
 * - Measured on photo 1 (15.4 m = 1010 px): plinth to 1.0 m, pedestal course
 *   to 2.6, columns to 9.6, entablature to 11.3, attic to 14.7, cornice to
 *   15.4; columns at x = +-3.6 and +-6.15.
 *
 * Night: floodlit.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { earcut, extrude, prism, rect, save, smooth, type XY } from './dc-wwii-memorial'

const marble = new Part()
const trav = new Part()
const shade = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) {
  tri(p, a, b, c, dir)
  tri(p, a, c, d, dir)
}
function face(p: Part, ring: XY[], at: (u: number, v: number) => V3, dir: V3) {
  for (const [i, j, k] of earcut(ring)) tri(p, at(...ring[i]), at(...ring[j]), at(...ring[k]), dir)
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0) {
  prism(p, rect((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2), z0, z1, b)
}
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], n: number) {
  smooth(p, m => {
    m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
      const a = ((i + 0.5) / n) * Math.PI * 2
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
    })))
  }, 50)
}

const W = 6.75, D = 2.375, IN = 3.6 // half-width, half-depth, the marble centre's half-width
const ENT0 = 9.6, ATT0 = 11.3, ATT1 = 14.7, TOP = 15.4
const OW = 2.68, SPRING = 5.62 // the passage: half-width, springing (crown 8.3)
const SEG = 10

// The faces: the marble centre with the arch, the travertine outer bays.
{
  const mid: XY[] = [[-IN, 0], [-OW, 0], [-OW, SPRING]]
  for (let k = 1; k < SEG; k++) { const a = Math.PI - (Math.PI * k) / SEG; mid.push([OW * Math.cos(a), SPRING + OW * Math.sin(a)]) }
  mid.push([OW, SPRING], [OW, 0], [IN, 0], [IN, ATT0], [-IN, ATT0])
  for (const d of [1, -1] as const) {
    face(marble, mid, (u, v) => [u, d * D, v], [0, d, 0])
    for (const s of [-1, 1]) face(trav, [[s * IN, 0], [s * W, 0], [s * W, ATT0], [s * IN, ATT0]], (u, v) => [u, d * D, v], [0, d, 0])
  }
  for (const s of [-1, 1] as const) quad(trav, [s * W, -D, 0], [s * W, D, 0], [s * W, D, ATT0], [s * W, -D, ATT0], [s, 0, 0])
  // The passage: jambs with their relief panels, the coffered vault.
  for (const s of [-1, 1] as const) {
    quad(marble, [s * OW, -D, 0], [s * OW, D, 0], [s * OW, D, SPRING], [s * OW, -D, SPRING], [-s, 0, 0])
    quad(shade, [s * (OW - 0.03), -1.9, 2.4], [s * (OW - 0.03), 1.9, 2.4], [s * (OW - 0.03), 1.9, 4.8], [s * (OW - 0.03), -1.9, 4.8], [-s, 0, 0])
  }
  for (let k = 0; k < SEG; k++) {
    const a0 = (Math.PI * k) / SEG, a1 = (Math.PI * (k + 1)) / SEG, am = (a0 + a1) / 2
    const p = (a: number, y: number): V3 => [OW * Math.cos(a), y, SPRING + OW * Math.sin(a)]
    quad(shade, p(a0, -D), p(a1, -D), p(a1, D), p(a0, D), [-Math.cos(am), 0, -Math.sin(am)])
  }
}
// Plinth and pedestal course, carried round.
for (const s of [-1, 1]) box(marble, s > 0 ? OW : -W - 0.35, s > 0 ? W + 0.35 : -OW, -D - 0.95, D + 0.95, 0, 1.0)
for (const s of [-1, 1]) box(trav, s > 0 ? OW : -W - 0.2, s > 0 ? W + 0.2 : -OW, -D - 0.75, D + 0.75, 1.0, 2.6, 0.1)
// The engaged columns: marble beside the arch, travertine outside.
for (const d of [1, -1]) for (const x of [-6.15, -3.6, 3.6, 6.15]) {
  const y = d * (D + 0.1), p = Math.abs(x) < 5 ? marble : trav
  lathe(p, x, y, [[0.55, 2.6], [0.48, 3.0], [0.44, 8.7], [0.62, ENT0 - 0.1], [0.62, ENT0]], 8)
}
// The spandrel Victories, flush darker panels over the arch.
for (const d of [1, -1] as const) for (const s of [-1, 1]) {
  face(shade, [[s * 1.1, 9.0], [s * 3.0, 9.0], [s * 3.0, 7.3], [s * 2.1, 8.3]], (u, v) => [u, d * (D + 0.03), v], [0, d, 0])
}
// Entablature: frieze band (marble at the centre), cornice; attic; inscription.
box(trav, -W - 0.35, W + 0.35, -D - 0.45, D + 0.45, ENT0, ATT0 - 0.6)
box(marble, -IN, IN, -D - 0.5, D + 0.5, ENT0, ATT0 - 0.6)
box(trav, -W - 0.75, W + 0.75, -D - 0.85, D + 0.85, ATT0 - 0.6, ATT0, 0.15)
box(trav, -W + 0.1, W - 0.1, -D + 0.05, D - 0.05, ATT0, ATT1)
box(marble, -3.9, 3.9, -D - 0.12, D + 0.12, ATT0, ATT1)
for (const d of [1, -1] as const) face(shade, [[-3.2, ATT0 + 0.7], [3.2, ATT0 + 0.7], [3.2, ATT1 - 0.6], [-3.2, ATT1 - 0.6]], (u, v) => [u, d * (D + 0.15), v], [0, d, 0])
box(trav, -W - 0.35, W + 0.35, -D - 0.45, D + 0.45, ATT1, TOP, 0.15)

// The map's z13 ground rises 1.2 m across the plan (the Velia's slope), so
// everything above y = 0 is lifted by LIFT and the base stretches down to 0.
const LIFT = 1.2
for (const p of [marble, trav, shade]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += LIFT

const up = (n: V3) => (n[2] > 0.7 ? 0.5 : 1)
const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
console.log({ marble: marble.triangles, trav: trav.triangles, shade: shade.triangles })
await save('rome-arch-of-titus', 'Arch of Titus', [
  // Colours from photo 1, pulled to the palette's lightness: the white
  // Pentelic marble centre, Valadier's warmer travertine, the grey of the
  // coffers, reliefs and inscription.
  { part: marble, material: { ...finish('titus-marble', 0xebe4d7), floodlight: lit(1) } },
  { part: trav, material: { ...finish('titus-travertine', 0xdccdb3), floodlight: lit(1) } },
  { part: shade, material: { ...finish('titus-shade', 0xc2b6a5), floodlight: lit(0.6) } },
], { bearing: 112.4, osm: 'way/23913953' })
