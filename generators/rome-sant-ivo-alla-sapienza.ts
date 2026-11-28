/**
 * Sant'Ivo alla Sapienza, Rome: procedural, CC0-1.0, no textures.
 *   bun generators/rome-sant-ivo-alla-sapienza.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 355.9 (the
 * Sapienza's edges). Origin: the centroid of the OSM outline
 * way/128740194, 12.474869, 41.898189.
 *
 * Modelled: Borromini's church (1642-60) as OSM draws it: the courtyard's
 * concave exedra on the west (it lies inside the church's outline) with its
 * two storeys of arched windows, string course, cornice and the attic with oval
 * windows, the two small "pine-cone" turrets on the attic's ends; the white
 * drum, 20 m across, with paired pilasters and six windows; the stepped
 * dome in six grey steps with six white buttress ribs and ball finials; the
 * lantern with paired columns round six bays and candelabra; the spiral,
 * three turns tapering from 4.8 to 1.5 m; the crown of flames, the iron
 * crown, ball and cross; the drum's white cornice and balustrade. The rest of
 * the Palazzo della Sapienza (way/25610565) is not part of the model.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the church way/128740194
 *   (building=church, no height or parts).
 * - Published (it.wikipedia "Chiesa di Sant'Ivo alla Sapienza"):
 *   Borromini, 1642-60, in the courtyard of the Palazzo della Sapienza;
 *   no heights found, so every height is measured on the photos.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Hugo DK, "Sant'ivo alla Sapienza 1.jpg", CC BY-SA 4.0 (the courtyard
 *     front: the exedra, attic, turrets, drum, ribs, lantern and spiral;
 *     ~33 px/m on the 20 m drum);
 *     https://commons.wikimedia.org/wiki/File:Sant%27ivo_alla_Sapienza_1.jpg
 *   2 Wolfgang Moroder, "Sant Ivo alla Sapienza lanterna lato Sud Roma.jpg",
 *     CC BY-SA 4.0 (the stepped dome, ribs, lantern and spiral from the
 *     south at roof level; 46 px/m on the 6.2 m lantern);
 *     https://commons.wikimedia.org/wiki/File:Sant_Ivo_alla_Sapienza_lanterna_lato_Sud_Roma.jpg
 *   3 Nhartmannphotos, "Rome skyline and Sant'Ivo.jpg", CC BY-SA 4.0 (the
 *     lantern and spiral against the sky).
 *     https://commons.wikimedia.org/wiki/File:Rome_skyline_and_Sant%27Ivo.jpg
 *
 * Numbers (estimated from the photos): the exedra's cornice 17.5 m (two
 * arcade storeys), the attic to 21; the drum to 28.7; the stepped dome
 * 5.2 m; the lantern 5.9; the spiral 8.3; crown, ball and cross ~5, so
 * ~54 m in all. Doubt: no published height to check against; the drum's
 * width is taken from the exedra's 20 m chord in photo 1.
 *
 * Night: the courtyard front, drum, lantern and spiral are floodlit.
 */

// The church's outline (OSM way/128740194) in the model frame, and its
// concave west side: the exedra closing the Sapienza's courtyard.
const RING: XY[] = [[14.0, -12.85], [15.19, 6.32], [15.53, 12.47], [-17.09, 12.85], [-17.09, 8.18], [-14.6, 7.68], [-12.85, 4.76], [-12.22, 1.75], [-12.02, 0.11], [-12.18, -1.65], [-12.76, -4.44], [-14.05, -6.77], [-15.61, -7.78], [-17.09, -7.85], [-17.09, -12.86]]
const EXEDRA: XY[] = [[-15.61, -7.78], [-14.05, -6.77], [-12.76, -4.44], [-12.18, -1.65], [-12.02, 0.11], [-12.22, 1.75], [-12.85, 4.76], [-14.6, 7.68]]
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, rect, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2

const stone = new Part() // travertine and white stucco
const trim = new Part() // pilasters, cornices, the lantern, the spiral, the buttresses
const lead = new Part() // the iron crown, the ball and cross
const steps = new Part() // the stepped dome's pale grey tiers
const glazing = new Part() // windows and the exedra's arcades

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) { tri(p, a, b, c, dir); tri(p, a, c, d, dir) }
function lathe(p: Part, cx: number, cy: number, prof: Array<[number, number]>, n: number, phase = 0, crease = 100) {
  smooth(p, m => m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
    const a = phase + (TAU * i) / n
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  }))), crease)
}
/** A flat opening on a vertical plane at(u, z) facing dir; round-headed if `round`. */
function opening(p: Part, at: (u: number, z: number) => V3, dir: V3, cu: number, w: number, z0: number, z1: number, round: boolean) {
  const h = w / 2, spring = round ? z1 - h : z1
  quad(p, at(cu - h, z0), at(cu + h, z0), at(cu + h, spring), at(cu - h, spring), dir)
  if (round) for (let k = 0; k < 6; k++) {
    const a0 = (Math.PI * k) / 6, a1 = (Math.PI * (k + 1)) / 6
    tri(p, at(cu, spring), at(cu + h * Math.cos(a0), spring + h * Math.sin(a0)), at(cu + h * Math.cos(a1), spring + h * Math.sin(a1)), dir)
  }
}
/** A plane tangent to a circle (centre c, radius r) at angle a. */
const tangent = (c: XY, r: number, a: number) => (u: number, z: number): V3 => [c[0] + r * Math.cos(a) - u * Math.sin(a), c[1] + r * Math.sin(a) + u * Math.cos(a), z]

// ---------------------------------------------------------------- levels (header)

const CORN = 17.5, ATTIC = 21.0, DRUM1 = 28.7
const DC: XY = [1.5, 0.0], DR = 10.0 // the drum
const DOME1 = DRUM1 + 5.2, LANT1 = DOME1 + 5.9, SPIR1 = LANT1 + 8.3

// ---------------------------------------------------------------- the church and the exedra

// The church within the Sapienza's courtyard end (OSM): its walls to the
// attic, a terracotta roof round the drum.
extrude(stone, RING, 0, ATTIC, undefined, { caps: [false, true] })
extrude(trim, RING.map(([x, y]) => [x * 1.006, y * 1.01] as XY), CORN - 0.8, CORN, undefined, { caps: [false, false] })
// the exedra: the courtyard's concave end, two storeys of arcades and the
// attic with oval windows (photo 1)
for (let i = 0; i < EXEDRA.length - 1; i++) {
  const a = EXEDRA[i], b = EXEDRA[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = -uy, ny = ux // facing the courtyard (-x)
  const dir: V3 = nx < 0 ? [nx, ny, 0] : [-nx, -ny, 0]
  const m: XY = [(a[0] + b[0]) / 2 + dir[0] * 0.06, (a[1] + b[1]) / 2 + dir[1] * 0.06]
  const at = (u: number, z: number): V3 => [m[0] + ux * u, m[1] + uy * u, z]
  opening(glazing, at, dir, 0, Math.min(1.4, L * 0.4), 2.4, 5.8, true)
  opening(glazing, at, dir, 0, Math.min(1.2, L * 0.35), 10.2, 13.6, true)
  for (let k = 0; k < 10; k++) {
    const a0 = (TAU * k) / 10, a1 = (TAU * (k + 1)) / 10
    tri(glazing, at(0, 19.2), at(0.55 * Math.cos(a0), 19.2 + 0.45 * Math.sin(a0)), at(0.55 * Math.cos(a1), 19.2 + 0.45 * Math.sin(a1)), dir)
  }
  // pilasters at the bay's ends and string courses
  for (const p of [a]) {
    prism(trim, rect(p[0] + dir[0] * 0.2, p[1] + dir[1] * 0.2, 0.25, 0.45, Math.atan2(uy, ux) + Math.PI / 2), 0, CORN - 0.8, 0.04)
  }
  quad(trim, [a[0] + dir[0] * 0.25, a[1] + dir[1] * 0.25, 8.3], [b[0] + dir[0] * 0.25, b[1] + dir[1] * 0.25, 8.3], [b[0] + dir[0] * 0.25, b[1] + dir[1] * 0.25, 8.9], [a[0] + dir[0] * 0.25, a[1] + dir[1] * 0.25, 8.9], dir)
}
// the small "pine-cone" turrets on the attic's ends (photo 1)
for (const y of [-11.0, 11.0]) {
  lathe(stone, -14.2, y, [[1.2, ATTIC], [1.2, ATTIC + 1.5], [1.35, ATTIC + 1.7]], 10)
  lathe(trim, -14.2, y, [[1.1, ATTIC + 1.7], [0.95, ATTIC + 2.4], [0.7, ATTIC + 3.0], [0.4, ATTIC + 3.5], [0.01, ATTIC + 3.8]], 8)
}

// ---------------------------------------------------------------- the drum

// A white drum 20 m across (photo 1) with paired pilasters, six windows
// under carved heads, and the cornice.
lathe(stone, DC[0], DC[1], [[DR, ATTIC - 0.5], [DR, DRUM1 - 0.9]], 24)
for (let k = 0; k < 6; k++) {
  const a = (TAU * k) / 6, ca = Math.cos(a), sa = Math.sin(a)
  opening(glazing, tangent(DC, DR + 0.05, a), [ca, sa, 0], 0, 2.0, ATTIC + 1.0, ATTIC + 5.4, true)
  prism(trim, rect(DC[0] + (DR + 0.12) * ca, DC[1] + (DR + 0.12) * sa, 0.15, 1.5, a), ATTIC + 5.6, ATTIC + 6.6, 0.03)
  for (const s of [-1, 1]) {
    const b = a + Math.PI / 6 + s * 0.06, cb = Math.cos(b), sb = Math.sin(b)
    prism(trim, rect(DC[0] + (DR + 0.15) * cb, DC[1] + (DR + 0.15) * sb, 0.25, 0.45, b), ATTIC - 0.5, DRUM1 - 0.9, 0.04)
  }
}
lathe(trim, DC[0], DC[1], [[DR + 0.2, DRUM1 - 0.9], [DR + 0.6, DRUM1 - 0.2], [DR + 0.6, DRUM1], [DR + 0.3, DRUM1 + 0.1], [DR + 0.3, DRUM1 + 1.0], [DR + 0.45, DRUM1 + 1.15], [DR - 0.2, DRUM1 + 1.2]], 24)
// (the cornice and the white balustrade crowning the drum, photo 1)

// ---------------------------------------------------------------- the stepped dome

// Six grey steps rising to the lantern (photo 2), and six white buttress
// ribs climbing it with ball finials at their feet.
{
  const NS = 6
  for (let s = 0; s < NS; s++) {
    const r = DR - 0.6 - s * ((DR - 0.6 - 3.4) / NS), z0 = DRUM1 + (s * (DOME1 - DRUM1)) / NS, z1 = DRUM1 + ((s + 1) * (DOME1 - DRUM1)) / NS
    lathe(steps, DC[0], DC[1], [[r, z0], [r, z1 - 0.15], [r - 0.35, z1]], 20, 0, 40)
  }
  for (let k = 0; k < 6; k++) {
    const a = (TAU * k) / 6 + Math.PI / 6, ca = Math.cos(a), sa = Math.sin(a)
    const P = (r: number, z: number, s: number): V3 => [DC[0] + r * ca - s * sa, DC[1] + r * sa + s * ca, z]
    // the rib: a solid curved fin, 0.9 m thick
    const prof: Array<[number, number]> = [[DR + 0.4, DRUM1], [DR - 0.5, DRUM1 + 1.6], [7.0, DRUM1 + 2.6], [5.0, DRUM1 + 3.8], [3.6, DOME1 + 0.4]]
    for (let j = 0; j < prof.length - 1; j++) {
      const [r0, z0] = prof[j], [r1, z1] = prof[j + 1]
      quad(trim, P(r0, z0 + 1.0, -0.65), P(r0, z0 + 1.0, 0.65), P(r1, z1 + 1.0, 0.65), P(r1, z1 + 1.0, -0.65), [ca, sa, 1])
      for (const s of [-1, 1]) quad(trim, P(r0, DRUM1, s * 0.65), P(r1, DRUM1, s * 0.65), P(r1, z1 + 1.0, s * 0.65), P(r0, z0 + 1.0, s * 0.65), [-sa * s, ca * s, 0])
    }
    quad(trim, P(DR + 0.4, DRUM1, -0.65), P(DR + 0.4, DRUM1, 0.65), P(DR + 0.4, DRUM1 + 1.0, 0.65), P(DR + 0.4, DRUM1 + 1.0, -0.65), [ca, sa, 0])
    const [bx, by] = [DC[0] + (DR - 0.1) * ca, DC[1] + (DR - 0.1) * sa]
    lathe(trim, bx, by, [[0.4, DRUM1 + 1.0], [0.3, DRUM1 + 1.6], [0.5, DRUM1 + 2.0], [0.5, DRUM1 + 2.5], [0.01, DRUM1 + 2.9]], 8)
  }
}

// ---------------------------------------------------------------- the lantern and the spiral

// The lantern (6.2 m across, photo 2): a base ring, paired columns round
// six concave bays with windows, the entablature with candelabra; then
// Borromini's spiral, three turns tapering from 4.8 to 1.5 m, the iron
// crown of flames, the ball and the cross.
lathe(trim, DC[0], DC[1], [[3.6, DOME1], [3.6, DOME1 + 0.7], [3.1, DOME1 + 0.8]], 12)
lathe(stone, DC[0], DC[1], [[2.7, DOME1 + 0.8], [2.7, LANT1 - 0.8]], 12)
for (let k = 0; k < 6; k++) {
  const a = (TAU * k) / 6, ca = Math.cos(a), sa = Math.sin(a)
  opening(glazing, tangent(DC, 2.75, a + Math.PI / 6), [Math.cos(a + Math.PI / 6), Math.sin(a + Math.PI / 6), 0], 0, 0.9, DOME1 + 1.6, LANT1 - 1.6, false)
  for (const s of [-1, 1]) {
    const b = a + s * 0.13
    lathe(trim, DC[0] + 3.0 * Math.cos(b), DC[1] + 3.0 * Math.sin(b), [[0.28, DOME1 + 0.8], [0.25, LANT1 - 1.0]], 6)
  }
  lathe(trim, DC[0] + 3.2 * ca, DC[1] + 3.2 * sa, [[0.25, LANT1], [0.2, LANT1 + 1.4], [0.01, LANT1 + 1.9]], 5)
}
lathe(trim, DC[0], DC[1], [[3.4, LANT1 - 1.0], [3.4, LANT1], [2.4, LANT1 + 0.1]], 12)
{
  const N = 72, turns = 3
  const rr = (t: number) => 2.4 - t * (2.4 - 0.75), zz = (t: number) => LANT1 + 0.1 + t * (SPIR1 - LANT1 - 0.1)
  lathe(stone, DC[0], DC[1], [[2.0, LANT1 + 0.1], [0.55, SPIR1]], 12)
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N
    const a0 = TAU * turns * t0, a1 = TAU * turns * t1
    const P = (t: number, a: number, dr: number, dz: number): V3 => [DC[0] + (rr(t) + dr) * Math.cos(a), DC[1] + (rr(t) + dr) * Math.sin(a), zz(t) + dz]
    const h = 0.55 * (1 - 0.5 * t0)
    // the ridge: its top, outer face and underside
    quad(trim, P(t0, a0, -0.5, 0), P(t1, a1, -0.5, 0), P(t1, a1, 0.5, 0), P(t0, a0, 0.5, 0), [0, 0, 1])
    const o: V3 = [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0]
    quad(trim, P(t0, a0, 0.5, -h), P(t1, a1, 0.5, -h), P(t1, a1, 0.5, 0), P(t0, a0, 0.5, 0), o)
    quad(trim, P(t0, a0, -0.5, -h), P(t1, a1, -0.5, -h), P(t1, a1, 0.5, -h), P(t0, a0, 0.5, -h), [0, 0, -1])
  }
}
lathe(trim, DC[0], DC[1], [[0.9, SPIR1], [1.1, SPIR1 + 0.9], [0.6, SPIR1 + 1.0]], 8) // the crown of flames
for (let k = 0; k < 4; k++) { // the iron crown's ribs
  const a = (TAU * k) / 4
  prism(lead, rect(DC[0] + 0.55 * Math.cos(a), DC[1] + 0.55 * Math.sin(a), 0.07, 0.07), SPIR1 + 1.0, SPIR1 + 2.5, 0)
}
lathe(lead, DC[0], DC[1], [[0.01, SPIR1 + 2.4], [0.5, SPIR1 + 2.9], [0.01, SPIR1 + 3.4]], 8) // the ball
prism(lead, rect(DC[0], DC[1], 0.08, 0.08), SPIR1 + 3.3, SPIR1 + 5.0, 0)
prism(lead, rect(DC[0], DC[1], 0.5, 0.08), SPIR1 + 4.3, SPIR1 + 4.5, 0)


// ---------------------------------------------------------------- write

const lit = (k: number) => (p: V3, n: V3) => (p[2] > ATTIC || p[0] < -10 ? 1 : k) * (n[2] > 0.7 ? 0.4 : 1)
const PARTS_OUT = [
  // Colours from photos 1 and 2, pulled to the palette's lightness: cream
  // travertine below, the drum's and lantern's white, the grey stepped dome.
  { part: stone, material: { ...finish('travertine', 0xece5d8), floodlight: lit(0.3) } },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit(0.3) } },
  { part: steps, material: { ...finish('dome-steps', 0xd3d3cd), floodlight: lit(0.7) } },
  { part: lead, material: finish('iron', 0x6f7470) },
  { part: glazing, material: PALETTE.window },
]
const triangles = PARTS_OUT.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb("Sant'Ivo alla Sapienza", PARTS_OUT, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 355.9, osm: 'way/128740194',
})
console.log(PARTS_OUT.map(({ part, material }) => `${material.name}: ${part.triangles}t`).join(', '))
console.log(`${triangles} triangles, ${glb.length} bytes`)
if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-sant-ivo-alla-sapienza.glb', import.meta.url).pathname, glb)
