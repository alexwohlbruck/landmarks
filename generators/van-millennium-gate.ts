/**
 * Chinatown Millennium Gate, West Pender Street, Vancouver (2002; Joe Y. Wai
 * Architect) — procedural, CC0-1.0.
 * bun generators/van-millennium-gate.ts
 *
 * The paifang over Pender Street at the west entrance to Chinatown: four
 * pale concrete columns with carved capitals (the middle pair taller), a
 * wide central bay and two narrower side bays, each carrying a painted
 * beam of green and blue panels with lattice windows, a row of brackets and
 * a golden-tiled hipped roof with upturned eaves, red edges and dragon
 * finials on the ridge; the blue name board in the centre.
 *
 * Frame: x along the gate (toward 15.7°, north-north-east), y along Pender
 * Street (toward 285.7°, west), z up, metres; bearing 285.7. Origin at the
 * centre of the OSM outline; z = 0 the street (Mapterhorn: flat within
 * 0.3 m).
 *
 * Evidence
 *  - OSM: way/930764131 (man_made=ceremonial_gate, a closed outline 18.9 ×
 *    3.8 m) and its three roofs, way/1364594920, way/1364594921 and
 *    way/1364594922 (building=roof): the central roof 6.1 m, the side roofs
 *    4.5 and 5.3 m long, all 3.8 m deep. MEASURED (OSM).
 *  - Heights and the columns' places: ESTIMATED from photo 1, a square-on
 *    view along the street, scaled on the outer columns' 18 m spacing
 *    (28.75 px a metre): middle columns 14.5 m, outer 12.9, central ridge
 *    13.3 and eave 11.1, side ridges 11.8 and eaves 9.6, the central beam's
 *    soffit 7.3 and the side beams' 6.2. Photo 2 from the other side agrees.
 *    No published height was found; no City 2009 lidar footprint (it isn't
 *    a building).
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "Vancouver Chinatown Millennium Gate 2025.jpg", Canmenwalker,
 *       CC BY 4.0: the whole gate square on, from the west.
 *    2. "Millennium Gate.jpg", Bobanny, public domain: the gate from the
 *       east, roofs, finials and beams.
 *    3. "Millennium gate Vcr close-up.jpg", Shaundd, CC BY-SA 4.0: the
 *       brackets, the painted panels and the lattice windows (looked at,
 *       not kept).
 *  Elevation 0.
 *
 * Correction to the brief: the columns are pale concrete, not red; red is
 * only on the roofs' edges and the beams' frames.
 *
 * Doubts: the painted decoration is reduced to green panels, blue lattice
 * windows and the name board; the brackets are one band; the finials are
 * plain upturned blocks; the stone lions are left out.
 *
 * Night: the roofs, beams and columns are lightly floodlit (`_FLOODLIGHT`).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const stone = new Part(), tile = new Part(), red = new Part(), green = new Part(), blue = new Part()

/** A box, all six faces outward. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  p.quad(P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1))
  p.quad(P(x1, y1, z0), P(x0, y1, z0), P(x0, y1, z1), P(x1, y1, z1))
  p.quad(P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1))
  p.quad(P(x0, y1, z0), P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1))
  p.quad(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1))
  p.quad(P(x0, y1, z0), P(x1, y1, z0), P(x1, y0, z0), P(x0, y0, z0))
}

/** A round column with a plinth, a carved capital and a rounded top. */
function column(xc: number, r: number, top: number) {
  box(stone, xc - 0.58, xc + 0.58, -0.58, 0.58, 0, 1.1)
  const N = 12
  const ring = (rr: number, z: number): V3[] => Array.from({ length: N }, (_, i) => [xc + rr * Math.cos((2 * Math.PI * i) / N), rr * Math.sin((2 * Math.PI * i) / N), z])
  stone.loft([ring(r, 1.0), ring(r, top - 1.6), ring(r + 0.12, top - 1.4), ring(r + 0.12, top - 0.5), ring(r, top - 0.35), ring(r * 0.55, top - 0.05)])
  stone.cap(ring(r * 0.55, top - 0.05), true)
}

/**
 * A hipped roof over x0..x1 (depth ±d): a red fascia and a bracket band
 * under the eave, golden tiles curving up to the ridge, the eave's corners
 * turned up, a ridge with dragon finials.
 */
function roof(x0: number, x1: number, d: number, eave: number, ridge: number) {
  const xm = (x0 + x1) / 2, L = (x1 - x0) / 2
  // Brackets and fascia under the eave.
  box(red, xm - L + 0.35, xm + L - 0.35, -d + 0.35, d - 0.35, eave - 0.8, eave - 0.25)
  box(red, xm - L + 0.05, xm + L - 0.05, -d + 0.05, d - 0.05, eave - 0.25, eave)
  // The tiled slopes: rings of eight points (corners and two on each long side).
  const ring = (hx: number, hy: number, z: number, lift: number): V3[] => {
    const xs = [-hx, -hx / 2, hx / 2, hx]
    const front = xs.map((x, i) => [xm + x, -hy, z + (i === 0 || i === 3 ? lift : 0)] as V3)
    const back = [...xs].reverse().map((x, i) => [xm + x, hy, z + (i === 0 || i === 3 ? lift : 0)] as V3)
    return [...front, ...back]
  }
  const h = ridge - eave
  const rings = [
    ring(L + 0.55, d + 0.75, eave, 0.5),
    ring(L + 0.25, d + 0.2, eave + h * 0.22, 0.25),
    ring(L - 0.25, d * 0.55, eave + h * 0.55, 0.08),
    ring(L - 0.9, 0.2, ridge - 0.25, 0),
  ]
  tile.loft(rings)
  // Underside of the eave overhang.
  const e = rings[0], inner = ring(L + 0.05, d + 0.05, eave, 0)
  for (let i = 0; i < e.length; i++) { const j = (i + 1) % e.length; red.quad(inner[i], inner[j], e[j], e[i]) }
  // Red edge strips along the eave line.
  for (let i = 0; i < e.length; i++) {
    const j = (i + 1) % e.length, a = e[i], b = e[j]
    red.quad(a, b, [b[0], b[1], b[2] + 0.22], [a[0], a[1], a[2] + 0.22])
  }
  // The ridge and its finials.
  box(red, xm - L + 0.9, xm + L - 0.9, -0.3, 0.3, ridge - 0.3, ridge + 0.1)
  for (const s of [-1, 1]) {
    const xf = xm + s * (L - 0.9)
    box(tile, xf - 0.25, xf + 0.25, -0.22, 0.22, ridge + 0.1, ridge + 0.75)
    box(tile, s > 0 ? xf - 0.55 : xf - 0.25, s > 0 ? xf + 0.25 : xf + 0.55, -0.22, 0.22, ridge + 0.55, ridge + 0.85)
  }
  tile.cap(rings[3], true)
}

/** A painted beam spanning x0..x1 with lattice windows and an arched soffit corner each side. */
function beam(x0: number, x1: number, z0: number, z1: number, board: boolean) {
  const d = 0.45
  box(green, x0, x1, -d, d, z0, z1)
  box(red, x0, x1, -d - 0.04, d + 0.04, z0, z0 + 0.18)
  box(red, x0, x1, -d - 0.04, d + 0.04, z1 - 0.18, z1)
  // Corner brackets under the beam (the arch-like spandrels).
  for (const [xa, s] of [[x0, 1], [x1, -1]] as [number, number][]) {
    for (const y of [-d, d]) {
      const f = y < 0 ? -1 : 1
      const A: V3 = [xa, y, z0], B: V3 = [xa + s * 0.7, y, z0], C: V3 = [xa, y, z0 - 0.6]
      if ((s > 0) === (f < 0)) red.tri(A, C, B); else red.tri(A, B, C)
    }
  }
  // Lattice windows in the upper half of each face, and the name board.
  const W = x1 - x0, zm = (z0 + z1) / 2 + 0.15, zt = z1 - 0.3
  for (const y of [-d - 0.03, d + 0.03]) {
    const P = (x: number, z: number): V3 => [x, y, z]
    const face = (xa: number, xb: number, za: number, zb: number) => {
      if (y < 0) blue.quad(P(xa, za), P(xb, za), P(xb, zb), P(xa, zb))
      else blue.quad(P(xb, za), P(xa, za), P(xa, zb), P(xb, zb))
    }
    if (board) {
      face(x0 + W * 0.32, x0 + W * 0.68, zm - 0.15, zt)
      face(x0 + W * 0.08, x0 + W * 0.26, zm, zt)
      face(x0 + W * 0.74, x0 + W * 0.92, zm, zt)
    } else {
      face(x0 + W * 0.1, x0 + W * 0.45, zm, zt)
      face(x0 + W * 0.55, x0 + W * 0.9, zm, zt)
    }
  }
}

// Columns (photo 1): the middle pair at ±3.6, the outer pair at ±9.0.
for (const s of [-1, 1]) { column(s * 3.6, 0.42, 14.5); column(s * 9.0, 0.38, 12.9) }
// The central bay.
beam(-3.6 + 0.4, 3.6 - 0.4, 7.3, 10.1, true)
roof(-3.05, 3.05, 1.9 - 0.75, 11.1, 13.3)
// The side bays (OSM roofs 4.2..9.4 each side).
for (const s of [-1, 1]) {
  const [a, b] = s > 0 ? [3.6 + 0.4, 9.0 - 0.35] : [-9.0 + 0.35, -3.6 - 0.4]
  beam(a, b, 6.2, 8.9, false)
  const [ra, rb] = s > 0 ? [4.25, 9.4] : [-9.4, -4.25]
  roof(ra, rb, 1.9 - 0.75, 9.6, 11.8)
}

const fl = (k: number) => (p: V3, n: V3) => (n[2] < 0.8 ? k : 0.2 * k)
const parts = [
  { part: stone, material: { ...finish('gate-concrete', 0xe3ded4), floodlight: fl(0.6) } },
  { part: tile, material: { ...finish('gate-tile', 0xb5582c), floodlight: fl(0.7) } },
  { part: red, material: finish('gate-red', 0xb94a3c) },
  { part: green, material: { ...finish('gate-green', 0x4f8a6c), floodlight: fl(0.6) } },
  { part: blue, material: finish('gate-blue', 0x5b78b8) },
]
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
const glb = writeGlb('Chinatown Millennium Gate', parts, { license: 'CC0-1.0', bearing: 285.7, elevation: 0 })
await Bun.write(new URL('../models/van-millennium-gate.glb', import.meta.url), glb)
console.log(`van-millennium-gate.glb: ${tris} triangles, ${glb.length} bytes`)
