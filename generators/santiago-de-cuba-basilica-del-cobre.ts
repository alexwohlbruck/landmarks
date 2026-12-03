/**
 * Basílica Santuario Nacional de Nuestra Señora de la Caridad del Cobre,
 * El Cobre, Santiago de Cuba — procedural, CC0-1.0, no textures.
 * bun generators/santiago-de-cuba-basilica-del-cobre.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 47°, the outline's
 * axis. Anchor at the area centroid of OSM way/236331992: -75.9490847,
 * 20.0507276. The model's +y (47°) is the front with the central tower, -y
 * the round apse.
 *
 * Evidence
 * - OSM (measured): outline way/236331992 (building=church, height 15 m),
 *   x ±13.2, y -33.7…32.3 in this frame, with buttress piers along the
 *   sides; parts: nave way/236331993 (17.5 m), central tower way/243198025
 *   (onion, 30 m, at y 24…31), side towers way/1263233649 and
 *   way/1263233650 (onion, 20 m, at y 15.3…20.2, x ±11.7).
 * - Published: built 1926–1927, a minor basilica since 1977 (Wikipedia,
 *   "Basílica Santuario Nacional de Nuestra Señora de la Caridad del
 *   Cobre").
 * - Photos (Wikimedia Commons; looked at, not traced):
 *   front, Escla, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Iglesia_El_Cobre_Santiago_de_Cuba_2.jpg;
 *   front, side and the stair, Z thomas, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:El_cobre_nov2016_19.jpg,
 *     https://commons.wikimedia.org/wiki/File:El_cobre_nov2016_01.jpg,
 *     https://commons.wikimedia.org/wiki/File:El_cobre_nov2016_05.jpg.
 *
 * Numbers (OSM heights where tagged; the rest estimated from the photos)
 * - Nave walls 15 (OSM), parapet to 16, roof behind it; the front block
 *   to 17.5 with three arched doors and the rose window.
 * - Central tower, measured on Escla's front photo (it rises about 1.2
 *   times the front's height again above it): base with arched openings
 *   to 23.5, clock stage to 28, arched belfry to 32.5, drum to 35, the
 *   maroon-red dome to 39, lantern and cross to 41.5. OSM's 30 m tag is
 *   taken as low.
 * - Side towers: flush with the front corners as the photos show them
 *   (OSM maps them 11 m further back, at y 15–20); two stages over the
 *   front to 21.1, red cupolas to 24.1.
 * - Apse: a half-round end, r 10.2, walls to 13, its upper tier (r 6.2)
 *   to 17.5 with the raised clerestory over the nave (OSM part, 17.5 m).
 * Not modelled: the long stair and the plaza below the front (on the
 * map's ground, outside the outline).
 *
 * Night: floodlit cream walls (`_FLOODLIGHT`); windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const wall = new Part(), trim = new Part(), win = new Part(), red = new Part(), roof = new Part(), door = new Part()
function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) { p.tri(a, b, c, undefined, undefined, undefined, n) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
/** An arched panel on an axis-aligned face: face 0 -y, 1 +x, 2 +y, 3 -x; u along the face (seen from outside, left to right) from its centre. */
function arch(p: Part, b: [number, number, number, number], face: number, u: number, w: number, z0: number, z1: number, off = 0.05) {
  const [x0, x1, y0, y1] = b, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const fr: [[number, number], [number, number]][] = [[[cx, y0 - off], [1, 0]], [[x1 + off, cy], [0, 1]], [[cx, y1 + off], [-1, 0]], [[x0 - off, cy], [0, -1]]]
  const [o, t] = fr[face]
  const P = (s: number, z: number): V3 => [o[0] + t[0] * (u + s), o[1] + t[1] * (u + s), z]
  const r = w / 2, sp = z1 - r
  quad(p, P(-r, z0), P(r, z0), P(r, sp), P(-r, sp))
  for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
    tri(p, P(0, sp), P(r * Math.cos(a0), sp + r * Math.sin(a0)), P(r * Math.cos(a1), sp + r * Math.sin(a1)))
  }
}
/** Revolve (r, z) about (cx, cy), smooth. */
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], seg = 12) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const nr = z1 - z0, nz = r0 - r1, l = Math.hypot(nr, nz) || 1
    for (let i = 0; i < seg; i++) {
      const a0 = (i * 2 * Math.PI) / seg, a1 = ((i + 1) * 2 * Math.PI) / seg
      const n0: V3 = [(Math.cos(a0) * nr) / l, (Math.sin(a0) * nr) / l, nz / l], n1: V3 = [(Math.cos(a1) * nr) / l, (Math.sin(a1) * nr) / l, nz / l]
      const P = (r: number, z: number, a: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
      if (r1 < 1e-6) tri(p, P(r0, z0, a0), P(r0, z0, a1), P(0, z1, 0), [n0, n1, [0, 0, 1]])
      else { tri(p, P(r0, z0, a0), P(r0, z0, a1), P(r1, z1, a1), [n0, n1, n1]); tri(p, P(r0, z0, a0), P(r1, z1, a1), P(r1, z1, a0), [n0, n1, n0]) }
    }
  }
}

// ---------------------------------------------------------------------------
// Nave with buttress piers, the half-round apse, the front block.
const NX = 10.2, NY0 = -22, NY1 = 20, H = 15
box(wall, -NX, NX, NY0, NY1, 0, H, roof)
box(trim, -NX - 0.3, NX + 0.3, NY0, NY1, H - 0.6, H + 1.0, null) // cornice and parapet band
for (const y of [-21.9 + 3.2, -13.2, -2.8, 10.4]) for (const s of [-1, 1]) box(trim, s > 0 ? NX : -13.2, s > 0 ? 13.2 : -NX, y - 2.2, y + 2.2, 0, H - 1, trim) // buttress piers (OSM)
for (const s of [1, 3]) for (const y of [-17.6, -8, 2.5, 13]) arch(win, [-NX, NX, NY0, NY1], s, s === 1 ? y : -y, 1.6, 6.5, 11.5)
// Apse.
lathe(wall, 0, NY0, [[10.2, 0], [10.2, 13]], 16)
lathe(roof, 0, NY0, [[10.5, 13], [7, 14.6], [0, 15.4]], 16)
for (const a of [-0.9, -0.3, 0.3, 0.9]) {
  const ang = -Math.PI / 2 + a, c = Math.cos(ang), s = Math.sin(ang), o = 10.25
  const P = (u: number, z: number): V3 => [o * c - s * u, NY0 + o * s + c * u, z]
  quad(win, P(0.7, 6.5), P(-0.7, 6.5), P(-0.7, 10.6), P(0.7, 10.6))
}
// The raised clerestory over the nave (OSM part way/236331993, 17.5 m)
// and the upper tier of the apse, with its windows and balustrade.
{
  const B: [number, number, number, number] = [-6.2, 5.1, -22, 11.8]
  box(wall, B[0], B[1], B[2], B[3], H, 17.5, roof)
  box(trim, B[0] - 0.3, B[1] + 0.3, B[2], B[3] + 0.3, 17.0, 17.9, null)
  for (const u of [-14, -7, 0, 7, 14]) { arch(win, B, 1, u + 5, 1.1, 15.6, 16.8); arch(win, B, 3, -u - 5, 1.1, 15.6, 16.8) }
  lathe(wall, -0.55, -22, [[6.2, 13], [6.2, 17.5]], 12)
  lathe(trim, -0.55, -22, [[6.5, 17.0], [6.5, 17.9], [5.5, 17.9]], 12)
  lathe(roof, -0.55, -22, [[5.5, 17.9], [0, 18.3]], 12)
}
// Front block, with the side-tower bases at its corners.
const FY0 = 20, FY1 = 31, FX = 10.4, FH = 17.5
box(wall, -FX, FX, FY0, FY1, 0, FH, roof)
box(trim, -FX - 0.3, FX + 0.3, FY1 - 0.3, FY1 + 0.3, FH - 1.2, FH, null)
const FB: [number, number, number, number] = [-FX, FX, FY0, FY1]
arch(trim, FB, 2, 0, 4.4, 0, 7.6, 0.03); arch(door, FB, 2, 0, 3.4, 0, 6.8)
for (const u of [-6.2, 6.2]) { arch(trim, FB, 2, u, 3.2, 0, 6.2, 0.03); arch(door, FB, 2, u, 2.4, 0, 5.6) }
for (const u of [-6.2, 6.2]) arch(win, FB, 2, u, 1.6, 9.5, 13.6)
{ // rose window
  const c: [number, number] = [0, 11.6], pts: V3[] = Array.from({ length: 12 }, (_, k) => [c[0] - 1.6 * Math.cos((k * Math.PI) / 6), FY1 + 0.06, c[1] + 1.6 * Math.sin((k * Math.PI) / 6)])
  for (let k = 1; k < 11; k++) tri(win, pts[0], pts[k + 1], pts[k])
}

// ---------------------------------------------------------------------------
// Towers. Central: square shaft, arcaded belfry, red dome, lantern.
{
  const cx = 0.7, cy = 27.4
  // Measured on Escla's front photo: the tower rises about 1.2 times the
  // front's height again above it. A square base with arched openings and
  // a balustrade, the clock stage, the arched belfry with its balustrade,
  // a drum with arched openings, then the tall maroon-red dome and lantern.
  const stages: [number, number, number][] = [[3.1, FH, 23.5], [2.6, 24.0, 28.0], [2.3, 28.5, 32.5], [1.9, 33.0, 35.0]]
  stages.forEach(([h, z0, z1], i) => {
    const B: [number, number, number, number] = [cx - h, cx + h, cy - h, cy + h]
    box(wall, B[0], B[1], B[2], B[3], z0, z1, null)
    box(trim, B[0] - 0.35, B[1] + 0.35, B[2] - 0.35, B[3] + 0.35, z1, z1 + 0.5)
    for (let f = 0; f < 4; f++) {
      if (i === 0) for (const u of [-1.4, 0, 1.4]) arch(win, B, f, u, 0.9, 19.2, 22.6)
      if (i === 1) arch(trim, B, f, 0, 1.6, 25.4, 26.9) // the clock (a pale roundel)
      if (i === 2) for (const u of [-0.9, 0.9]) arch(win, B, f, u, 1.0, 29.0, 32.0)
      if (i === 3) arch(win, B, f, 0, 0.9, 33.3, 34.7)
    }
  })
  lathe(trim, cx, cy, [[2.3, 35.5], [2.45, 35.7], [2.2, 35.85]], 12)
  lathe(red, cx, cy, [[2.2, 35.85], [2.15, 37.0], [1.75, 38.1], [1.0, 38.8], [0.35, 39.0]], 12)
  lathe(trim, cx, cy, [[0.45, 38.9], [0.45, 39.8], [0.6, 39.95], [0, 40.15]], 8)
  box(trim, cx - 0.08, cx + 0.08, cy - 0.08, cy + 0.08, 40.15, 41.5)
  box(trim, cx - 0.4, cx + 0.4, cy - 0.08, cy + 0.08, 40.9, 41.05)
}
// Pediment over the centre bay, under the tower.
tri(trim, [4.2, FY1 + 0.08, FH - 2.2], [-4.2, FY1 + 0.08, FH - 2.2], [0, FY1 + 0.08, FH + 0.4])
// Side towers flush with the front corners (photos), each two stages and a
// red cupola.
for (const s of [-1, 1]) {
  const cx = s * (FX - 1.6), cy = FY1 - 1.6, h = 1.6
  const B: [number, number, number, number] = [cx - h, cx + h, cy - h, cy + h]
  box(trim, B[0] - 0.3, B[1] + 0.3, B[2] - 0.3, B[3] + 0.3, FH, FH + 0.5)
  box(wall, B[0], B[1], B[2], B[3], FH + 0.5, FH + 3.6, null)
  for (let f = 0; f < 4; f++) arch(win, B, f, 0, 1.2, FH + 0.9, FH + 3.2)
  box(trim, B[0] - 0.3, B[1] + 0.3, B[2] - 0.3, B[3] + 0.3, FH + 3.6, FH + 4.1)
  lathe(red, cx, cy, [[1.6, FH + 4.1], [1.45, FH + 5.0], [1.0, FH + 5.7], [0.3, FH + 6.0]], 10)
  lathe(trim, cx, cy, [[0.3, FH + 5.9], [0.3, FH + 6.4], [0, FH + 6.6]], 6)
}

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: wall, material: { ...finish('cobre-cream', 0xf6eed6), floodlight: flood } },
  { part: trim, material: { ...finish('cobre-trim', 0xfbf4e2), floodlight: flood } },
  { part: win, material: PALETTE.window },
  { part: red, material: { ...finish('cobre-red-dome', 0xae5a5e), floodlight: flood } },
  { part: roof, material: PALETTE.roof },
  { part: door, material: finish('door-oak', 0x7d5d48) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Basílica del Cobre', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 47, osm: 'way/236331992', height: 41.5,
})
const out = new URL('../models/santiago-de-cuba-basilica-del-cobre.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
