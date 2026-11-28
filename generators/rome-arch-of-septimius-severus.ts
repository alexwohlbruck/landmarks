/**
 * Arch of Septimius Severus (Arco di Settimio Severo), Roman Forum, Rome:
 * procedural, CC0-1.0, no textures.
 *   bun generators/rome-arch-of-septimius-severus.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 126.2: +y points
 * south-east, out of the face toward the Forum; -y is the face toward the
 * Comitium and the Curia; x runs along the arch (x+ south-west). The bearing
 * is the direction of OSM's short edges. Origin: the centroid of the OSM
 * outline way/49824161 (building=triumphal_arch), 12.4847388, 41.8928337.
 * Symmetric about x = 0 and y = 0. y = 0 is the lowest ground the map draws
 * under it.
 *
 * Modelled, as in the companion rome-arch-of-constantine (same kit of
 * forms, simpler): the white marble body on OSM's 23.3 x 7.6 m plan with
 * the three openings as real passages (the central arch 7 m wide, the side
 * arches 3 m) with their jambs and coffered vaults in shade; on each face
 * four detached Composite columns on tall pedestals, the entablature
 * breaking forward over them, the main entablature band; the tall attic
 * with the dedicatory inscription as a darker band (the letters' bronze is
 * lost; only the sockets remain), its cornice.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: way/49824161 (building=triumphal_arch,
 *   "Arco di Settimio Severo"), 23.3 x 7.6 m, long sides at 36.3 deg.
 * - Published (Wikipedia en/it "Arch of Septimius Severus"): about 23 m wide
 *   and 11 m deep with the columns, about 21 m high; white marble; the
 *   central arch about 12 m high and 7 m wide, the side arches about 7.8 m
 *   high and 3 m wide; four Composite columns on pedestals on each face; a
 *   tall attic with the dedication.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Jebulon, "Arch of Septimius Severus Forum Romanum Rome.jpg", CC0 (the
 *     north-west face obliquely: columns, pedestals, ressauts, attic,
 *     vault coffers, colour);
 *     https://commons.wikimedia.org/wiki/File:Arch_of_Septimius_Severus_Forum_Romanum_Rome.jpg
 *   2 Tournasol7, "Arch of Septimius Severus in Rome (6).jpg", CC BY-SA 4.0
 *     (the south-east face nearly square on, from the Palatine: every height);
 *     https://commons.wikimedia.org/wiki/File:Arch_of_Septimius_Severus_in_Rome_(6).jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers
 * - From OSM: the body's plan.
 * - Measured on photo 2 (23.3 m = 425 px, 18.2 px/m): pedestals to 4.2 m,
 *   columns to 14.3 (shaft 8.5 m), entablature to 16.0, attic to 20.6,
 *   cornice to 21.2; the central arch springing at 9.0 m (crown 12.5), the
 *   side arches 2.7 m wide springing at 7.0 (crown 8.35, height/width 3 as
 *   photo 2 reads; reworked after review); relief panels over the side
 *   arches 3.9 x 4.3 m and the spandrel Victories, flush, darker; columns at x = ±5.1 and
 *   ±10.7, standing 1.1 m out from the face.
 * - Simplified: reliefs and Victories are flat panels, no cross
 *   passages between the openings, columns are round shafts with flared
 *   capitals, the inscription is a band, not letters.
 *
 * Night: floodlit all over, as in night photos of the Forum.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { earcut, extrude, prism, rect, save, smooth, type XY } from './dc-wwii-memorial'

const marble = new Part()
const trim = new Part()
const shade = new Part()
const relief = new Part() // the relief panels and spandrel Victories, flush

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

const W = 11.65, D = 3.79 // body half-width and half-depth (OSM)
const BODY = 16.0, ATTIC = 20.6, TOP = 21.2
// Openings: centre, half-width, springing (semicircular heads).
const OPEN: [number, number, number][] = [[-8.2, 1.35, 7.0], [0, 3.5, 9.0], [8.2, 1.35, 7.0]]
const SEG = 8

// The body's faces with the three openings cut from the ground up.
{
  const ring: XY[] = [[-W, 0]]
  for (const [c, w, h] of OPEN) {
    ring.push([c - w, 0], [c - w, h])
    for (let k = 1; k < SEG; k++) {
      const a = Math.PI - (Math.PI * k) / SEG
      ring.push([c + w * Math.cos(a), h + w * Math.sin(a)])
    }
    ring.push([c + w, h], [c + w, 0])
  }
  ring.push([W, 0], [W, BODY], [-W, BODY])
  for (const d of [1, -1] as const) face(marble, ring, (u, v) => [u, d * D, v], [0, d, 0])
  for (const s of [-1, 1] as const) quad(marble, [s * W, -D, 0], [s * W, D, 0], [s * W, D, BODY], [s * W, -D, BODY], [s, 0, 0])
  // The passages: jambs and vaults, in shade.
  for (const [c, w, h] of OPEN) {
    for (const s of [-1, 1] as const) quad(shade, [c + s * w, -D, 0], [c + s * w, D, 0], [c + s * w, D, h], [c + s * w, -D, h], [-s, 0, 0])
    for (let k = 0; k < SEG; k++) {
      const a0 = (Math.PI * k) / SEG, a1 = (Math.PI * (k + 1)) / SEG
      const p = (a: number, y: number): V3 => [c + w * Math.cos(a), y, h + w * Math.sin(a)]
      const am = (a0 + a1) / 2
      quad(shade, p(a0, -D), p(a1, -D), p(a1, D), p(a0, D), [-Math.cos(am), 0, -Math.sin(am)])
    }
  }
}

// The main entablature band on the faces and sides, the attic, its
// inscription band, the cornice.
box(trim, -W - 0.3, W + 0.3, -D - 0.3, D + 0.3, BODY - 1.7, BODY, 0.15)
box(marble, -W + 0.1, W - 0.1, -D + 0.1, D - 0.1, BODY, ATTIC)
for (const d of [1, -1] as const) quad(shade, [-9.2, d * (D - 0.06), 17.4], [9.2, d * (D - 0.06), 17.4], [9.2, d * (D - 0.06), 19.6], [-9.2, d * (D - 0.06), 19.6], [0, d, 0])
box(trim, -W - 0.15, W + 0.15, -D - 0.15, D + 0.15, ATTIC, TOP, 0.2)

// The columns on their pedestals, the entablature breaking forward over them.
for (const x of [-10.7, -5.1, 5.1, 10.7]) for (const d of [1, -1]) {
  const y = d * (D + 1.1)
  box(marble, x - 1.1, x + 1.1, Math.min(d * D, y + d * 1.1), Math.max(d * D, y + d * 1.1), 0, 4.2)
  box(trim, x - 1.25, x + 1.25, Math.min(d * D, y + d * 1.25), Math.max(d * D, y + d * 1.25), 3.6, 4.2)
  lathe(marble, x, y, [[0.75, 4.2], [0.62, 4.7], [0.6, 13.2], [0.52, 13.2], [0.85, 14.3]], 8)
  box(trim, x - 1.0, x + 1.0, Math.min(d * D, y + d * 1.0), Math.max(d * D, y + d * 1.0), BODY - 1.7, BODY, 0)
}

// The great relief panels over the side arches, and the Victories in the
// central arch's spandrels, as flush panels of a slightly darker marble.
for (const d of [1, -1] as const) {
  const at = (u: number, v: number): V3 => [u, d * (D + 0.03), v]
  for (const s of [-1, 1]) {
    face(relief, [[s * 6.0, 9.4], [s * 9.9, 9.4], [s * 9.9, 13.7], [s * 6.0, 13.7]], at, [0, d, 0])
    face(relief, [[s * 1.0, 13.8], [s * 4.3, 13.8], [s * 4.3, 9.7], [s * 3.9, 10.9], [s * 2.6, 12.4]], at, [0, d, 0])
  }
}

const up = (n: V3) => (n[2] > 0.7 ? 0.5 : 1)
const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
console.log({ marble: marble.triangles, trim: trim.triangles, shade: shade.triangles })
await save('rome-arch-of-septimius-severus', 'Arch of Septimius Severus', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: the
  // weathered warm white marble, its brighter mouldings, the grey of the
  // vaults and of the inscription band.
  { part: marble, material: { ...finish('severus-marble', 0xe6dfd2), floodlight: lit(1) } },
  { part: trim, material: { ...finish('severus-trim', 0xf2ece1), floodlight: lit(1) } },
  { part: relief, material: { ...finish('severus-relief', 0xd3c9b8), floodlight: lit(0.9) } },
  { part: shade, material: { ...finish('severus-shade', 0xc0b6a5), floodlight: lit(0.5) } },
], { bearing: 126.2, osm: 'way/49824161' })
