/**
 * Bloedel Conservatory, Queen Elizabeth Park, Vancouver (1969; Underwood,
 * McKinley, Cameron, Wilson & Smith) — procedural, CC0-1.0.
 * bun generators/van-bloedel-conservatory.ts
 *
 * The triodetic dome on the park's summit plaza: a low spherical cap of
 * triangular plexiglass bubbles on an aluminium frame, rows of triangles
 * pointing alternately up and down, resting on a short dark drum with the
 * glazed entrance on its east side.
 *
 * Frame: x east, y north, z up, metres (bearing 0). Origin at the area
 * centroid of the OSM outline, z = 0 the lowest map ground under the
 * footprint (Mapterhorn: 5.7 m against 6.4–7.1 over most of it), so the
 * drum carries a plinth G = 1.0 m.
 *
 * Evidence
 *  - OSM: way/388316869 (building=conservatory, roof:shape=dome,
 *    roof:height 12 m), a near-circle 43.6 m across, drawn here as a circle
 *    of radius 21.8; its main entrance node/436642057 on the east side
 *    (azimuth 79°).
 *  - Heights: City of Vancouver building footprints 2009 (City 2009 lidar;
 *    Contains information licensed under the Open Government Licence –
 *    Vancouver), building 72827: maximum 15.1 m. MEASURED. With OSM's 12 m
 *    roof height the drum is 3.1 m and the cap 12 m (the published "21 m"
 *    is to the sunken floor inside, and isn't used). Photo 3's profile
 *    confirms it: the cap rises about 0.28 of its width.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "The Bloedel Conservatory.jpg", Sporkist/Taz, CC BY 2.0: the
 *       entrance front at dusk, the drum, the rows of triangular bubbles.
 *    2. "Bloedel Conservatory.jpg", Alejandro Mejia, CC BY-SA 3.0: the
 *       bubbles and the frame close up, in daylight.
 *    3. "Bloedel Conservatory (177719045).jpeg", Beej Nodora, CC BY-SA 3.0:
 *       the whole dome in profile across the plaza fountain, at night.
 *  Elevation 0.
 *
 * Doubts: the number of triangle rows (9) and panels a row (32) are counted
 * roughly from photo 1 and simplified; the bubbles are drawn as shallow
 * pyramids; the mast on top and the sign over the doors are left out; no
 * clear daylight photo of the whole exterior exists, so the drum's colour
 * comes from photo 1 at dusk.
 *
 * Night: the plexiglass is `glass` and stays dark; the doors are
 * `entrance` and glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const G = 1.0, DRUM = 3.1 + G, CAP = 12.0, A = 21.8
const RS = (A * A + CAP * CAP) / (2 * CAP)          // the sphere's radius, 25.8
const ZC = DRUM + CAP - RS                           // the sphere's centre height
const TMAX = Math.asin(A / RS)
const glass = new Part(), frame = new Part(), drum = new Part(), door = new Part()

const ROWS = 9, N = 32
const sph = (t: number, p: number, r = RS): V3 => [r * Math.sin(t) * Math.cos(p), r * Math.sin(t) * Math.sin(p), ZC + r * Math.cos(t)]
// Rings from the foot (k = 0) to the top, each turned half a panel from the last.
const ring = (k: number): V3[] => {
  const t = TMAX * (1 - k / ROWS), off = (k % 2) * Math.PI / N
  return Array.from({ length: N }, (_, i) => sph(t, off + (2 * Math.PI * i) / N))
}
const out = (p: V3, d: number): V3 => { const v: V3 = [p[0], p[1], p[2] - ZC], l = Math.hypot(...v); return [p[0] + v[0] / l * d, p[1] + v[1] / l * d, p[2] + v[2] / l * d] }
/** A bubble: a shallow pyramid over a triangle (a, b, c counter-clockwise from outside). */
function bubble(a: V3, b: V3, c: V3) {
  const m: V3 = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3]
  const top = out(m, 0.3)
  glass.tri(a, b, top); glass.tri(b, c, top); glass.tri(c, a, top)
}
/** A frame member: a flat strip along an edge, a little proud of the sphere. */
function bar(a: V3, b: V3, w = 0.42) {
  const A2 = out(a, 0.2), B2 = out(b, 0.2)
  const d: V3 = [B2[0] - A2[0], B2[1] - A2[1], B2[2] - A2[2]]
  const n: V3 = [A2[0] + B2[0] - 0, A2[1] + B2[1], A2[2] + B2[2] - 2 * ZC]
  // side = d × n, normalised to w/2
  const s: V3 = [d[1] * n[2] - d[2] * n[1], d[2] * n[0] - d[0] * n[2], d[0] * n[1] - d[1] * n[0]]
  const l = Math.hypot(...s), h: V3 = [s[0] / l * w / 2, s[1] / l * w / 2, s[2] / l * w / 2]
  frame.quad([A2[0] + h[0], A2[1] + h[1], A2[2] + h[2]], [B2[0] + h[0], B2[1] + h[1], B2[2] + h[2]], [B2[0] - h[0], B2[1] - h[1], B2[2] - h[2]], [A2[0] - h[0], A2[1] - h[1], A2[2] - h[2]])
}

const rings = Array.from({ length: ROWS }, (_, k) => ring(k))
const apex: V3 = [0, 0, DRUM + CAP]
for (let k = 0; k < ROWS; k++) {
  const lo = rings[k], hi = k + 1 < ROWS ? rings[k + 1] : null
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    bar(lo[i], lo[j])
    if (!hi) { bubble(lo[i], lo[j], apex); bar(lo[i], apex); continue }
    // Even rings: the ring above sits half a step ahead; odd rings: half a step behind.
    if (k % 2 === 0) {
      bubble(lo[i], lo[j], hi[i]); bubble(lo[j], hi[j], hi[i])
      bar(lo[i], hi[i]); bar(lo[j], hi[i])
    } else {
      bubble(lo[i], lo[j], hi[j]); bubble(lo[i], hi[j], hi[i])
      bar(lo[i], hi[i]); bar(lo[i], hi[j])
    }
  }
}

// ---- The drum: a dark ring wall with a fascia lip, the doors on the east ------------------------
const M = 48
const circ = (r: number, z: number): V3[] => Array.from({ length: M }, (_, i) => [r * Math.cos((2 * Math.PI * i) / M), r * Math.sin((2 * Math.PI * i) / M), z])
drum.loft([circ(A + 0.3, 0), circ(A + 0.3, DRUM - 0.6), circ(A + 0.6, DRUM - 0.6), circ(A + 0.6, DRUM), circ(A - 0.1, DRUM)])
// The doors: a glazed bay 12 m wide facing the entrance node (azimuth 79° = 11° above east).
{
  const az = (11 * Math.PI) / 180, R = A + 0.36, half = 6.0 / R
  for (let k = 0; k < 6; k++) {
    const a0 = az - half + (2 * half * k) / 6, a1 = az - half + (2 * half * (k + 1)) / 6
    const P = (a: number, z: number): V3 => [R * Math.cos(a), R * Math.sin(a), z]
    door.quad(P(a0, G), P(a1, G), P(a1, G + 2.6), P(a0, G + 2.6))
  }
}

const parts = [
  { part: glass, material: finish('glass', 0x7f95a5, 0.24) },
  { part: frame, material: finish('aluminium', 0xd9dcdc) },
  { part: drum, material: finish('bloedel-drum', 0x7d6d61) },
  { part: door, material: PALETTE.entrance },
]
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
const glb = writeGlb('Bloedel Conservatory', parts, { license: 'CC0-1.0', bearing: 0, elevation: 0 })
await Bun.write(new URL('../models/van-bloedel-conservatory.glb', import.meta.url), glb)
console.log(`van-bloedel-conservatory.glb: ${tris} triangles, ${glb.length} bytes`)
