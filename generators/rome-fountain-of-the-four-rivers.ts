/**
 * Fontana dei Quattro Fiumi, Piazza Navona, Rome: procedural, CC0-1.0, no
 * textures.
 *   bun generators/rome-fountain-of-the-four-rivers.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 266.2 (the
 * same frame as rome-sant-agnese-in-agone: x along the piazza, 356.2
 * degrees). Origin: the obelisk's centre (OSM way/525728185), 12.473084,
 * 41.898955.
 *
 * Modelled: Bernini's fountain (1648-51): the basin's broad travertine rim
 * along the OSM water outline (the water is the map's); the rock on four
 * rough piers, open both ways through the grotto; the four river gods (Danube,
 * Ganges, Nile, Rio de la Plata) reclining on its corners as bold marble
 * masses with a raised arm each; the palm, the horse breaking from the
 * rock, the Pamphilj arms; the pedestal and the Obelisco Agonale; the
 * Pamphilj dove on top.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the fountain way/52332687
 *   (amenity=fountain, natural=water: the basin's edge), the obelisk
 *   way/525728185 (building=yes, man_made=obelisk, 2 m square).
 * - Published: the obelisk 16.54 m, 30.17 m to the dove with the rock and
 *   base (it.wikipedia "Obelisco agonale"; romaonline.net).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Alvesgaspar, "Fontana dei Quattro Fiumi (Piazza Navona) September
 *     2015-1.jpg", CC BY-SA 4.0 (from the south, square on: at 47.5 px/m on
 *     the 16.54 m shaft, the rock 7.3 m, the pedestal 5.2 m in four stages
 *     2.8 m across, the shaft 1.37 m at its foot, the dove 1.3-2 m; total
 *     30.9 m, within 2.5% of the published 30.17);
 *     https://commons.wikimedia.org/wiki/File:Fontana_dei_Quattro_Fiumi_(Piazza_Navona)_September_2015-1.jpg
 *   2 Wolfgang Moroder, "Piazza Navona Danubio e Gange fontana dei Fiumi
 *     lato SO Roma.jpg", CC BY-SA 4.0 (the rock, the gods, the grotto and
 *     the rim from the south-west).
 *     https://commons.wikimedia.org/wiki/File:Piazza_Navona_Danubio_e_Gange_fontana_dei_Fiumi_lato_SO_Roma.jpg
 *
 * Numbers (lead review, 2026-11-28): the rock to 8.5 m (four piers on the
 * diagonals, 5.4-5.8 m, leave the grotto open both ways, 2 m wide and 4.9
 * m high; a cap with sloping shoulders spans them); the gods' ledges at
 * 3.2 m and the gods ~4.5 m long, reclining with a raised arm; the
 * pedestal 8.2-12.5 m in four stages, the shaft 12.5-29.0, the dove to
 * 30.5, 1% over the published 30.17. The rim 0.65 m high, 0.8 m wide.
 *
 * Simplified: the sculpture is bold masses, not figures; the lion, the
 * serpent, the dolphins and the water jets are left out.
 *
 * Night: the fountain is floodlit.
 */

// The basin's water outline (OSM way/52332687) in the model frame.
const BASIN: XY[] = [[7.92, -4.33], [8.56, -3.17], [9.05, -1.85], [9.17, -1.0], [9.22, -0.18], [9.16, 0.96], [9.0, 1.76], [8.74, 2.55], [8.1, 3.63], [7.45, 4.57], [6.62, 5.46], [5.26, 6.41], [3.35, 7.3], [1.38, 7.78], [-0.37, 7.95], [-1.92, 7.89], [-3.77, 7.49], [-5.75, 6.54], [-6.81, 5.66], [-7.8, 4.54], [-8.78, 3.15], [-9.4, 1.56], [-9.61, 0.53], [-9.58, -0.7], [-9.47, -2.08], [-9.07, -3.4], [-8.27, -4.72], [-7.51, -5.52], [-6.77, -6.21], [-5.74, -6.88], [-4.69, -7.32], [-3.13, -7.73], [-1.83, -7.93], [-0.17, -7.97], [0.97, -7.95], [2.2, -7.83], [3.93, -7.32], [5.61, -6.42], [6.81, -5.58]]
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { ellipsoid, prism, rect, smooth, tube, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2

const rock = new Part() // the travertine rock and the basin's rim
const marble = new Part() // the four river gods, the palm, the horse, the arms
const granite = new Part() // the obelisk and its pedestal
const bronze = new Part() // the Pamphilj dove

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
/** (unused) An irregular octagonal rock tier: vertex radius r (jittered), turned by `rot`. */
function tier(r: number, z0: number, z1: number, seed: number, rot = Math.PI / 8): XY[] {
  const ring: XY[] = []
  for (let k = 0; k < 8; k++) {
    const a = rot + (TAU * k) / 8, f = 0.88 + 0.12 * Math.abs(Math.sin(seed * 7.13 + k * 3.71))
    ring.push([r * f * Math.cos(a), r * f * Math.sin(a)])
  }
  prism(rock, ring, z0, z1, Math.min(0.6, (z1 - z0) * 0.3))
  return ring
}
/** A box turned by `rot` about z. */
const box = (p: Part, x: number, y: number, hx: number, hy: number, z0: number, z1: number, rot = 0, b = 0.2) => prism(p, rect(x, y, hx, hy, rot), z0, z1, b)

// ---------------------------------------------------------------- the basin's rim

// A broad rounded travertine curb along the water's edge (OSM), 0.65 m
// high (photo 2); the water inside is the map's.
{
  const P = BASIN, n = P.length, w = 0.8, h = 0.65
  const c = P.reduce((s, q) => [s[0] + q[0] / n, s[1] + q[1] / n], [0, 0])
  const out = P.map(q => { const dx = q[0] - c[0], dy = q[1] - c[1], l = Math.hypot(dx, dy); return [q[0] + (dx / l) * w, q[1] + (dy / l) * w] as XY })
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = P[i], b = P[j], A = out[i], B = out[j]
    const mo: V3 = [(A[0] + B[0]) / 2 - c[0], (A[1] + B[1]) / 2 - c[1], 0]
    quad(rock, [a[0], a[1], h], [b[0], b[1], h], [B[0], B[1], h - 0.1], [A[0], A[1], h - 0.1], [0, 0, 1])
    quad(rock, [A[0], A[1], 0], [B[0], B[1], 0], [B[0], B[1], h - 0.1], [A[0], A[1], h - 0.1], mo)
    quad(rock, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], h], [a[0], a[1], h], [-mo[0], -mo[1], 0])
  }
}

// ---------------------------------------------------------------- the rock

// Bernini's rock (1651), ~8.5 m high (a little under a third of the whole,
// photo 1): four rough piers on the diagonals leave the grotto open right
// through it both ways; a cap of rock with sloping shoulders spans them
// and carries the pedestal; at each corner a lower ledge at mid-height
// seats a river god.
const LEDGE = 3.2, T3 = 8.5
/** An irregular hexagon of rock, centred (x, y), radius r, from z0 to z1; `bottom` closes it below. */
function crag(x: number, y: number, r: number, z0: number, z1: number, seed: number, rot = 0, bottom = false) {
  const ring: XY[] = []
  for (let k = 0; k < 6; k++) {
    const a = rot + (TAU * k) / 6, f = 0.82 + 0.18 * Math.abs(Math.sin(seed * 7.13 + k * 3.71))
    ring.push([x + r * f * Math.cos(a), y + r * f * Math.sin(a)])
  }
  prism(rock, ring, z0, z1, Math.min(0.7, (z1 - z0) * 0.3), bottom)
}
for (let k = 0; k < 4; k++) {
  const a = Math.PI / 4 + (TAU * k) / 4, ca = Math.cos(a), sa = Math.sin(a)
  crag(3.3 * ca, 3.3 * sa, 1.45, 0, 5.4 + 0.4 * (k % 2), k + 1, a) // the pier
  crag(5.0 * ca, 5.0 * sa, 2.1, 0, LEDGE - 0.3 * (k % 2), k + 5, a + 0.4) // the ledge
  crag(4.2 * ca, 4.2 * sa, 1.5, LEDGE - 0.4, 4.6 + 0.5 * ((k + 1) % 2), k + 9, a + 0.8) // a shoulder
}
crag(0, 0, 4.6, 4.9, 6.9, 13, Math.PI / 6, true) // the cap over the grotto
crag(0.3, -0.2, 3.3, 6.6, 7.9, 14, 0.3)
crag(-0.2, 0.2, 2.2, 7.7, T3, 15, 0.9)

// The four river gods (Danube, Ganges, Nile, Rio de la Plata), each ~4.5 m
// long, reclining on the ledges: legs stretched along the rock, the torso
// leaning back against it, a raised arm, the head (photos 1 and 2).
for (let k = 0; k < 4; k++) {
  const a = Math.PI / 4 + (TAU * k) / 4, ca = Math.cos(a), sa = Math.sin(a)
  const s = k % 2 ? 1 : -1
  const at = (r: number, t: number, z: number): V3 => [ca * r - sa * t, sa * r + ca * t, z]
  const hip = at(5.3, -0.6 * s, LEDGE + 0.5)
  tube(marble, [hip, at(5.8, 1.2 * s, LEDGE + 0.4), at(6.3, 2.6 * s, LEDGE - 0.2)], [0.62, 0.5, 0.38], [0.5, 0.42, 0.34], 6) // legs
  const sh = at(4.6, -1.0 * s, LEDGE + 2.6)
  tube(marble, [hip, at(5.0, -0.8 * s, LEDGE + 1.6), sh], [0.8, 0.85, 0.75], [0.6, 0.62, 0.55], 7) // torso
  ellipsoid(marble, at(4.75, -1.15 * s, LEDGE + 3.25), [0.42, 0.42, 0.5], 7, 4) // head
  tube(marble, [at(4.9, -0.5 * s, LEDGE + 2.4), at(5.6, 0.1 * s, LEDGE + 3.4), at(5.9, 0.4 * s, LEDGE + 4.4)], [0.25, 0.22, 0.2], [0.25, 0.22, 0.2], 5) // raised arm
}
// the palm (over the Danube's side), the horse breaking from the grotto,
// the Pamphilj arms on the cap
{
  const px = -2.6, py = 2.4
  lathe(marble, px, py, [[0.3, 6.2], [0.22, T3 + 2.2]], 6)
  for (let k = 0; k < 6; k++) {
    const a = (TAU * k) / 6
    tri(marble, [px, py, T3 + 2.2], [px + 2.2 * Math.cos(a - 0.25), py + 2.2 * Math.sin(a - 0.25), T3 + 1.3], [px + 2.2 * Math.cos(a + 0.25), py + 2.2 * Math.sin(a + 0.25), T3 + 1.3], [0, 0, 1])
    tri(marble, [px, py, T3 + 2.15], [px + 2.2 * Math.cos(a + 0.25), py + 2.2 * Math.sin(a + 0.25), T3 + 1.25], [px + 2.2 * Math.cos(a - 0.25), py + 2.2 * Math.sin(a - 0.25), T3 + 1.25], [0, 0, -1])
  }
  box(marble, 0.4, -3.6, 0.55, 1.6, 1.2, 2.6, 0.3, 0.25) // the horse's body
  box(marble, 0.9, -5.1, 0.35, 0.6, 2.2, 3.9, 0.3, 0.15) // neck and head
}
for (const s of [-1, 1]) box(marble, 0, s * 3.4, 1.0, 0.35, 6.2, 8.2, 0, 0.2)

// ---------------------------------------------------------------- the obelisk

// The pedestal and the Obelisco Agonale (16.54 m, red granite), 30.17 m to
// the dove in all (it.wikipedia "Obelisco agonale"; romaonline.net).
box(granite, 0, 0, 1.35, 1.35, T3 - 0.3, T3 + 0.6, 0, 0.1)
box(granite, 0, 0, 1.25, 1.25, T3 + 0.6, T3 + 2.8, 0, 0.06)
box(granite, 0, 0, 1.42, 1.42, T3 + 2.8, T3 + 3.5, 0, 0.15)
box(granite, 0, 0, 0.95, 0.95, T3 + 3.5, T3 + 4.0, 0, 0.06)
const S0 = T3 + 4.0, S1 = S0 + 16.54
smooth(granite, m => {
  const sq = (hw: number, z: number): V3[] => rect(0, 0, hw, hw).map(([x, y]) => [x, y, z] as V3)
  m.loft([sq(0.69, S0), sq(0.48, S1 - 0.9)])
  const top = sq(0.48, S1 - 0.9), tip: V3 = [0, 0, S1]
  for (let k = 0; k < 4; k++) m.tri(top[k], top[(k + 1) % 4], tip)
}, 30)
// the dove with the olive branch, on a little star
lathe(bronze, 0, 0, [[0.06, S1 - 0.1], [0.06, S1 + 0.35]], 5)
lathe(bronze, 0, 0, [[0.01, S1 + 0.35], [0.3, S1 + 0.6], [0.22, S1 + 0.85], [0.01, S1 + 1.0]], 6)
box(bronze, 0, 0, 0.6, 0.06, S1 + 0.7, S1 + 1.43, 0, 0)

// ---------------------------------------------------------------- write

const lit = (k: number) => (_p: V3, n: V3) => k * (n[2] > 0.7 ? 0.5 : 1)
const PARTS_OUT = [
  // Colours from photos 1 and 2, pulled to the palette's lightness: the
  // cream travertine rock and rim, white marble statues, the obelisk's red
  // granite, the dark bronze dove.
  { part: rock, material: { ...finish('travertine', 0xe4d8c0), floodlight: lit(1) } },
  { part: marble, material: { ...PALETTE.trim, floodlight: lit(1) } },
  { part: granite, material: { ...finish('red-granite', 0xcab2a6), floodlight: lit(0.9) } },
  { part: bronze, material: finish('bronze', 0x7c8076) },
]
const triangles = PARTS_OUT.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Fontana dei Quattro Fiumi', PARTS_OUT, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 266.2, osm: 'way/52332687',
})
console.log(PARTS_OUT.map(({ part, material }) => `${material.name}: ${part.triangles}t`).join(', '))
console.log(`${triangles} triangles, ${glb.length} bytes`)
if (triangles > 5000) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-fountain-of-the-four-rivers.glb', import.meta.url).pathname, glb)
